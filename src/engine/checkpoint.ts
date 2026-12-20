import { createAbility, isValidDraftScreen, migrateLegacyCardId, productivePowerSlots } from '../data/abilities';
import { BOUNTY_REWARDS } from '../data/bounties';
import { enemyIdentity, getEncounterWave } from '../data/enemies';
import {
  ABILITY_COLORS,
  COLS, GAME_LEVEL_CAP, GOLD_PER_ENCOUNTER_CAP, MAX_HERO_POWERS, ROWS, TILE_TYPES,
  type AbilityColor,
  type Enemy,
  type GameState,
  type Hero,
  type HeroAbility,
  type PowerBoost,
  type StatusEffects,
  type TileType,
} from '../types';
import { findAllValidMoves, findMatches } from './board';
import { createStatusEffects } from './effects';
import type { RestoredRun } from './run';
import { isStageFinalLevel, stageForEncounter } from './stage';
import { createPowerBonuses } from './state';

const VERSION = 2;
const LEGACY_VERSION = 1;
const LEGACY_MAX_HERO_POWERS = 4;
type RestoredGame = RestoredRun;

type SavedStatus = StatusEffects;

interface SavedActor {
  lv: number;
  hp: number;
  maxHp: number;
  atk: number;
  shield: number;
  abilityMult: number;
  defense: number;
  provisionalHp: number;
  abilities: { id: string; current: number }[];
  boostedCards: string[];
  status?: SavedStatus;
}

interface SavedGame {
  version: number;
  encounter: number;
  phase: GameState['phase'];
  ap: number;
  speedMult: 1 | 2;
  board: TileType[][];
  enemyPowerBonuses: Record<string, number>;
  targetEnemyId: string | null;
  gold?: number;
  goldEarnedThisEncounter?: number;
  powerDraftRerolls?: number;
  hero: SavedActor & { bountyHealPct: number; powerBonuses: Record<string, number> };
  enemies: (SavedActor & { id: string })[];
  pendingBounties: string[];
  pendingPowers: string[];
}

// Only persist mutable stats and catalog references. In particular, a boosted
// card's effect is already included in the stats and must not be applied twice.
function saveActor(actor: Hero | Enemy) {
  const { lv, hp, maxHp, atk, shield, abilityMult, defense, provisionalHp, status } = actor;
  return {
    lv, hp, maxHp, atk, shield, abilityMult, defense, provisionalHp,
    abilities: actor.abilities.map(({ id, current }) => ({ id, current })),
    boostedCards: [...actor.boostedCards.keys()],
    status: { ...status },
  };
}

function snapshot(game: GameState) {
  const {
    encounter, phase, ap, speedMult, board, hero, enemies, enemyPowerBonuses, targetEnemyId,
    gold, goldEarnedThisEncounter, powerDraftRerolls,
  } = game;
  return {
    version: VERSION, encounter, phase, ap, speedMult, board, enemyPowerBonuses,
    targetEnemyId: phase === 'combat' ? targetEnemyId : null,
    gold, goldEarnedThisEncounter, powerDraftRerolls,
    hero: { ...saveActor(hero), bountyHealPct: hero.bountyHealPct, powerBonuses: hero.powerBonuses },
    enemies: enemies.map(enemy => ({ ...saveActor(enemy), id: enemy.id })),
    pendingBounties: game.pendingBounties.map(bounty => bounty.id),
    pendingPowers: game.pendingPowers.map(card => card.id),
  };
}

export function encodeCheckpoint(game: GameState): string {
  return JSON.stringify(snapshot(game));
}

function check(valid: unknown): asserts valid {
  if (!valid) throw new Error('Invalid checkpoint');
}

function integer(n: number, min = 0, max = Number.MAX_SAFE_INTEGER): boolean {
  return Number.isSafeInteger(n) && n >= min && n <= max;
}

function readBonuses(saved: Record<string, number>, legacyGoldTarget?: AbilityColor): Record<AbilityColor, number> {
  const bonuses = createPowerBonuses();
  for (const color of ABILITY_COLORS) {
    check(Number.isFinite(saved[color]) && saved[color] >= 0);
    bonuses[color] = saved[color];
  }
  if (saved.gold !== undefined) {
    check(Number.isFinite(saved.gold) && saved.gold >= 0);
    if (legacyGoldTarget && saved.gold > 0) {
      bonuses[legacyGoldTarget] = +(bonuses[legacyGoldTarget] + saved.gold).toFixed(2);
    }
  }
  return bonuses;
}

function readStatus(saved: SavedStatus | undefined): StatusEffects {
  const status = createStatusEffects();
  if (!saved) return status;
  check(integer(saved.strength) && (saved.strengthSource === null || typeof saved.strengthSource === 'string'));
  check(typeof saved.repeat === 'boolean' && (saved.repeatSource === null || typeof saved.repeatSource === 'string'));
  check(integer(saved.bleedDamage) && integer(saved.bleedAttacks) && (saved.bleedSource === null || typeof saved.bleedSource === 'string'));
  check(integer(saved.weakAmount) && integer(saved.weakTurns) && (saved.weakSource === null || typeof saved.weakSource === 'string'));
  check(Number.isFinite(saved.guard) && saved.guard >= 0 && saved.guard < 1 && (saved.guardSource === null || typeof saved.guardSource === 'string'));
  check(saved.shieldSource === null || typeof saved.shieldSource === 'string');
  return { ...saved };
}

function readActor(
  saved: SavedActor,
  maxPowers: number,
  mapCard?: (id: string, used: ReadonlySet<AbilityColor>) => { id: string; color: AbilityColor },
) {
  const { lv, hp, maxHp, atk, shield, abilityMult, defense, provisionalHp } = saved;
  check(integer(lv, 1, GAME_LEVEL_CAP) && integer(maxHp, 1) && integer(hp, 0, maxHp));
  check(integer(atk, 1) && integer(shield) && integer(provisionalHp, 0, hp));
  check(Number.isFinite(abilityMult) && abilityMult >= 1 && Number.isFinite(defense) && defense >= 0);
  check(Array.isArray(saved.abilities) && saved.abilities.length <= maxPowers);

  const used = new Set<AbilityColor>();
  for (const { id } of saved.abilities) {
    if (!mapCard || !isGoldCardId(id)) {
      const card = createAbility(mapCard ? migrateLegacyCardId(id, used).id : id);
      check(!used.has(card.color));
      used.add(card.color);
    }
  }
  const abilities = saved.abilities.map(({ id, current }) => {
    const mapped = mapCard ? mapCard(id, used) : { id, color: createAbility(id).color };
    if (mapCard && isGoldCardId(id)) check(!used.has(mapped.color));
    used.add(mapped.color);
    const card = createAbility(mapped.id);
    check(integer(current));
    card.current = current;
    return card;
  });
  check(new Set(abilities.map(card => card.color)).size === abilities.length);

  check(Array.isArray(saved.boostedCards) && saved.boostedCards.length <= saved.abilities.length);
  const boostedCards = new Map<string, PowerBoost>();
  for (const rawId of saved.boostedCards) {
    const mappedId = mapCard
      ? saved.abilities.find((entry, index) => entry.id === rawId && abilities[index].id !== rawId)
        ? abilities[saved.abilities.findIndex((entry) => entry.id === rawId)].id
        : rawId
      : rawId;
    const boost = abilities.find(card => card.id === mappedId)?.boost;
    check(boost && !boostedCards.has(mappedId));
    boostedCards.set(mappedId, boost);
  }
  const status = readStatus(saved.status);
  return { lv, hp, maxHp, atk, shield, abilityMult, defense, provisionalHp, abilities, boostedCards, status };
}

function isGoldCardId(id: string): boolean {
  return /^(snap_shot|deadeye|high_noon)(_|$)/.test(id);
}

function reconcilePendingOffers(savedIds: string[], owned: HeroAbility[], legacy: boolean): HeroAbility[] {
  if (!legacy) return savedIds.map(createAbility);
  const offers: HeroAbility[] = [];
  const offerColors = new Set<AbilityColor>();
  const preferredTargets = new Set<AbilityColor>(owned.map((card) => card.color));
  for (const rawId of savedIds) {
    const mapped = migrateLegacyCardId(rawId, preferredTargets);
    let card = createAbility(mapped.id);
    if (offerColors.has(card.color) || owned.some((c) => c.id === card.id) || productivePowerSlots(owned, card).length === 0) {
      const fallback = createAbility(
        card.tier === 1 ? `${card.baseId}_boost_atk` : card.hasDirectEffect ? card.id : `${card.baseId}`,
      );
      if (!offerColors.has(fallback.color) && !owned.some((c) => c.id === fallback.id) && productivePowerSlots(owned, fallback).length > 0) {
        card = fallback;
      }
    }
    offerColors.add(card.color);
    preferredTargets.add(card.color);
    offers.push(card);
  }
  return offers;
}

function decodeV1(saved: SavedGame, raw: string): RestoredGame {
  const { encounter, phase, ap, speedMult, board, pendingBounties, pendingPowers } = saved;
  check(integer(encounter, 1, GAME_LEVEL_CAP));
  check(integer(ap, 1, 4) && (speedMult === 1 || speedMult === 2));
  const combat = phase === 'combat';
  const draft = isStageFinalLevel(encounter) ? 'power_draft' : 'bounty_draft';
  check(combat || (encounter < GAME_LEVEL_CAP && phase === draft));
  check(Array.isArray(board) && board.length === ROWS && board.every(row =>
    Array.isArray(row) && row.length === COLS && row.every(tile => tile && TILE_TYPES.includes(tile))));
  if (combat) check(!findMatches(board).matchedList.length && findAllValidMoves(board).length);
  check(saved.hero.abilities.length > 0);

  const hasGold = saved.hero.abilities.some(({ id }) => isGoldCardId(id));
  const trimFourNonGold = saved.hero.abilities.length === LEGACY_MAX_HERO_POWERS && !hasGold;

  // For a four-card loadout containing Gold, retire Gold and retain the three non-Gold cards.
  const heroEntries = saved.hero.abilities.length === LEGACY_MAX_HERO_POWERS && hasGold
    ? saved.hero.abilities.filter(({ id }) => !isGoldCardId(id))
    : saved.hero.abilities;
  const heroGoldMapped = heroEntries.some(({ id }) => isGoldCardId(id)) ? 'dynamite' : undefined;

  const heroActor = readActor(
    { ...saved.hero, abilities: heroEntries },
    trimFourNonGold ? LEGACY_MAX_HERO_POWERS : MAX_HERO_POWERS,
    migrateLegacyCardId,
  );
  check(heroActor.hp > 0 && integer(saved.hero.bountyHealPct, 0, 100) && heroActor.abilities.length > 0);
  const hero = {
    ...heroActor,
    bountyHealPct: saved.hero.bountyHealPct,
    powerBonuses: readBonuses(saved.hero.powerBonuses, heroGoldMapped),
  };

  const wave = getEncounterWave(encounter);
  check(Array.isArray(saved.enemies) && saved.enemies.length === wave.length);
  let enemyGoldMapped: AbilityColor | undefined;
  const enemies = saved.enemies.map((enemy, i) => {
    check(typeof enemy.id === 'string' && /^[a-zA-Z0-9_-]+$/.test(enemy.id) && enemy.lv === encounter);
    if (enemy.abilities.some(({ id }) => isGoldCardId(id))) enemyGoldMapped = 'dynamite';
    return { ...enemyIdentity(wave[i]), ...readActor(enemy, LEGACY_MAX_HERO_POWERS, migrateLegacyCardId), id: enemy.id };
  });
  check(new Set(enemies.map(enemy => enemy.id)).size === enemies.length);
  const targetEnemyId = combat ? saved.targetEnemyId : null;
  if (combat) check(enemies.some(enemy => enemy.id === targetEnemyId && enemy.hp > 0));
  else check(enemies.every(enemy => enemy.hp === 0));

  check(Array.isArray(pendingBounties) && pendingBounties.length === (phase === 'bounty_draft' ? 3 : 0));
  check(Array.isArray(pendingPowers) && pendingPowers.length === (phase === 'power_draft' ? 3 : 0));
  check(new Set(pendingBounties).size === pendingBounties.length && new Set(pendingPowers).size === pendingPowers.length);
  const restoredPowers = reconcilePendingOffers(pendingPowers, hero.abilities, true);
  if (phase === 'power_draft') check(isValidDraftScreen(restoredPowers, hero.abilities));

  const candidate: RestoredGame = {
    encounter, stage: stageForEncounter(encounter), phase, ap, speedMult, board,
    turn: 'player', isBusy: !combat || trimFourNonGold, selected: null, dragStart: null, pendingExtraTurn: false,
    hero, enemies, targetEnemyId, enemyPowerBonuses: readBonuses(saved.enemyPowerBonuses, enemyGoldMapped),
    gold: 0, goldEarnedThisEncounter: 0, powerDraftRerolls: 0,
    pendingMigration: trimFourNonGold ? { backupRaw: raw, cards: hero.abilities, resumePhase: phase } : null,
    pendingBounties: pendingBounties.map(id => {
      const bounty = BOUNTY_REWARDS.find(reward => reward.id === id);
      check(bounty);
      return bounty;
    }),
    pendingPowers: restoredPowers,
  };
  if (candidate.pendingMigration) {
    // Validate the post-trim loadout as well so confirming cannot produce an invalid state.
    for (let retire = 0; retire < MAX_HERO_POWERS + 1; retire++) {
      const kept = candidate.pendingMigration.cards.filter((_, index) => index !== retire);
      check(kept.length === MAX_HERO_POWERS && new Set(kept.map((card) => card.color)).size === MAX_HERO_POWERS);
    }
  }
  return candidate;
}

function decodeV2(saved: SavedGame): RestoredGame {
  const { encounter, phase, ap, speedMult, board, pendingBounties, pendingPowers } = saved;
  check(integer(encounter, 1, GAME_LEVEL_CAP));
  check(integer(ap, 1, 4) && (speedMult === 1 || speedMult === 2));
  const combat = phase === 'combat';
  const draft = isStageFinalLevel(encounter) ? 'power_draft' : 'bounty_draft';
  check(combat || (encounter < GAME_LEVEL_CAP && phase === draft));
  check(integer(saved.gold ?? -1) && integer(saved.goldEarnedThisEncounter ?? -1, 0, GOLD_PER_ENCOUNTER_CAP));
  check(integer(saved.powerDraftRerolls ?? -1, 0, 1000));
  const gold = saved.gold!;
  const goldEarnedThisEncounter = saved.goldEarnedThisEncounter!;
  const powerDraftRerolls = saved.powerDraftRerolls!;
  if (phase === 'power_draft') check(powerDraftRerolls === 0 || gold >= 0);
  else check(powerDraftRerolls === 0);

  check(Array.isArray(board) && board.length === ROWS && board.every(row =>
    Array.isArray(row) && row.length === COLS && row.every(tile => tile && TILE_TYPES.includes(tile))));
  if (combat) check(!findMatches(board).matchedList.length && findAllValidMoves(board).length);

  const hero = {
    ...readActor(saved.hero, MAX_HERO_POWERS),
    bountyHealPct: saved.hero.bountyHealPct,
    powerBonuses: readBonuses(saved.hero.powerBonuses),
  };
  check(hero.hp > 0 && integer(hero.bountyHealPct, 0, 100) && hero.abilities.length > 0);
  const wave = getEncounterWave(encounter);
  check(Array.isArray(saved.enemies) && saved.enemies.length === wave.length);
  const enemies = saved.enemies.map((enemy, i) => {
    check(typeof enemy.id === 'string' && /^[a-zA-Z0-9_-]+$/.test(enemy.id) && enemy.lv === encounter);
    return { ...enemyIdentity(wave[i]), ...readActor(enemy, MAX_HERO_POWERS), id: enemy.id };
  });
  check(new Set(enemies.map(enemy => enemy.id)).size === enemies.length);
  const targetEnemyId = combat ? saved.targetEnemyId : null;
  if (combat) check(enemies.some(enemy => enemy.id === targetEnemyId && enemy.hp > 0));
  else check(enemies.every(enemy => enemy.hp === 0));

  check(Array.isArray(pendingBounties) && pendingBounties.length === (phase === 'bounty_draft' ? 3 : 0));
  check(Array.isArray(pendingPowers) && pendingPowers.length === (phase === 'power_draft' ? 3 : 0));
  check(new Set(pendingBounties).size === pendingBounties.length && new Set(pendingPowers).size === pendingPowers.length);
  const restoredPowers = pendingPowers.map(createAbility);
  if (phase === 'power_draft') check(isValidDraftScreen(restoredPowers, hero.abilities));
  else check(restoredPowers.length === 0);
  check(pendingBounties.every(id => BOUNTY_REWARDS.some(reward => reward.id === id)));

  return {
    encounter, stage: stageForEncounter(encounter), phase, ap, speedMult, board,
    turn: 'player', isBusy: !combat, selected: null, dragStart: null, pendingExtraTurn: false,
    hero, enemies, targetEnemyId, enemyPowerBonuses: readBonuses(saved.enemyPowerBonuses),
    gold, goldEarnedThisEncounter, powerDraftRerolls, pendingMigration: null,
    pendingBounties: pendingBounties.map(id => BOUNTY_REWARDS.find(reward => reward.id === id)!),
    pendingPowers: restoredPowers,
  };
}

// Construct a complete candidate before changing live state. Never merge raw
// localStorage fields into the store or use saved text for rendered labels.
export function decodeCheckpoint(raw: string): RestoredGame | null {
  try {
    const saved: SavedGame = JSON.parse(raw);
    if (saved?.version === LEGACY_VERSION) return decodeV1(saved, raw);
    if (saved?.version === VERSION) return decodeV2(saved);
    return null;
  } catch (error) {
    if (typeof process !== 'undefined' && process.env?.DEBUG_SAVE) console.error(error);
    return null;
  }
}
