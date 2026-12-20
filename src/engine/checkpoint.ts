import { GAME_VERSION } from '../version';
import { createAbility, isValidDraftScreen } from '../data/abilities';
import { BOUNTY_REWARDS } from '../data/bounties';
import { enemyIdentity, getEncounterWave } from '../data/enemies';
import {
  ABILITY_COLORS,
  COLS, GAME_LEVEL_CAP, GOLD_PER_ENCOUNTER_CAP, MAX_HERO_POWERS, ROWS, TILE_TYPES,
  type AbilityColor,
  type Enemy,
  type GameState,
  type Hero,
  type PowerBoost,
  type StatusEffects,
  type TileType,
} from '../types';
import { findAllValidMoves, findMatches } from './board';
import { createStatusEffects } from './effects';
import type { RestoredRun } from './run';
import { isStageFinalLevel, stageForEncounter } from './stage';
import { createPowerBonuses } from './state';

const SCHEMA_VERSION = 2;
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
  gameVersion: string;
  encounter: number;
  phase: GameState['phase'];
  ap: number;
  speedMult: 1 | 2;
  board: TileType[][];
  enemyPowerBonuses: Record<string, number>;
  targetEnemyId: string | null;
  gold: number;
  goldEarnedThisEncounter: number;
  powerDraftRerolls: number;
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
    version: SCHEMA_VERSION, gameVersion: GAME_VERSION, encounter, phase, ap, speedMult, board, enemyPowerBonuses,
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

function readBonuses(saved: Record<string, number>): Record<AbilityColor, number> {
  const bonuses = createPowerBonuses();
  for (const color of ABILITY_COLORS) {
    check(Number.isFinite(saved[color]) && saved[color] >= 0);
    bonuses[color] = saved[color];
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

function readActor(saved: SavedActor, maxPowers: number) {
  const { lv, hp, maxHp, atk, shield, abilityMult, defense, provisionalHp } = saved;
  check(integer(lv, 1, GAME_LEVEL_CAP) && integer(maxHp, 1) && integer(hp, 0, maxHp));
  check(integer(atk, 1) && integer(shield) && integer(provisionalHp, 0, hp));
  check(Number.isFinite(abilityMult) && abilityMult >= 1 && Number.isFinite(defense) && defense >= 0);
  check(Array.isArray(saved.abilities) && saved.abilities.length <= maxPowers);

  const abilities = saved.abilities.map(({ id, current }) => {
    const card = createAbility(id);
    check(integer(current));
    card.current = current;
    return card;
  });
  check(new Set(abilities.map(card => card.color)).size === abilities.length);

  check(Array.isArray(saved.boostedCards) && saved.boostedCards.length <= saved.abilities.length);
  const boostedCards = new Map<string, PowerBoost>();
  for (const id of saved.boostedCards) {
    const boost = abilities.find(card => card.id === id)?.boost;
    check(boost && !boostedCards.has(id));
    boostedCards.set(id, boost);
  }
  const status = readStatus(saved.status);
  return { lv, hp, maxHp, atk, shield, abilityMult, defense, provisionalHp, abilities, boostedCards, status };
}

function decodeV2(saved: SavedGame): RestoredGame {
  const { encounter, phase, ap, speedMult, board, pendingBounties, pendingPowers } = saved;
  check(integer(encounter, 1, GAME_LEVEL_CAP));
  check(integer(ap, 1, 4) && (speedMult === 1 || speedMult === 2));
  const combat = phase === 'combat';
  const draft = isStageFinalLevel(encounter) ? 'power_draft' : 'bounty_draft';
  check(combat || (encounter < GAME_LEVEL_CAP && phase === draft));
  const { gold, goldEarnedThisEncounter, powerDraftRerolls } = saved;
  check(integer(gold) && integer(goldEarnedThisEncounter, 0, GOLD_PER_ENCOUNTER_CAP));
  check(integer(powerDraftRerolls, 0, 1000));
  if (phase !== 'power_draft') check(powerDraftRerolls === 0);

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
    gold, goldEarnedThisEncounter, powerDraftRerolls,
    pendingBounties: pendingBounties.map(id => BOUNTY_REWARDS.find(reward => reward.id === id)!),
    pendingPowers: restoredPowers,
  };
}

// Construct a complete candidate before changing live state. Never merge raw
// localStorage fields into the store or use saved text for rendered labels.
export function decodeCheckpoint(raw: string): RestoredGame | null {
  try {
    const saved: SavedGame = JSON.parse(raw);
    if (saved?.version !== SCHEMA_VERSION || saved.gameVersion !== GAME_VERSION) return null;
    return decodeV2(saved);
  } catch (error) {
    if (typeof process !== 'undefined' && process.env?.DEBUG_SAVE) console.error(error);
    return null;
  }
}
