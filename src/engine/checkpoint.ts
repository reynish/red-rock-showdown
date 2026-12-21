import { GAME_VERSION } from '../version';
import { createAbility, isValidDraftScreen } from '../data/abilities';
import { BOUNTY_REWARDS } from '../data/bounties';
import { enemyIdentity, getEncounterWave } from '../data/enemies';
import {
  COLS, POWER_UNLOCK_INTERVAL, GAME_LEVEL_CAP, GOLD_PER_ENCOUNTER_CAP, MAX_HERO_POWERS, ROWS, TILE_TYPES,
  type GameState,
  type Hero,
  type Enemy,
  type StatusEffects,
  type TileType,
} from '../types';
import { findAllValidMoves, findMatches } from './board';
import { createStatusEffects } from './effects';
import type { RestoredRun } from './run';
import { isStageFinalLevel, stageForEncounter } from './stage';

const SCHEMA_VERSION = 4;
type RestoredGame = RestoredRun;

type SavedStatus = StatusEffects;

interface SavedActor {
  lv: number;
  hp: number;
  maxHp: number;
  atk: number;
  shield: number;
  abilityMult: number;
  abilities: { id: string; current: number }[];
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
  targetEnemyId: string | null;
  gold: number;
  goldEarnedThisEncounter: number;
  powerDraftRerolls: number;
  hero: SavedActor & { bountyHealPct: number };
  enemies: (SavedActor & { id: string })[];
  pendingBounties: string[];
  pendingPowers: string[];
}

function saveActor(actor: Hero | Enemy) {
  const { lv, hp, maxHp, atk, shield, abilityMult, status } = actor;
  return {
    lv, hp, maxHp, atk, shield, abilityMult,
    abilities: actor.abilities.map(({ id, current }) => ({ id, current })),
    status: { ...status },
  };
}

function snapshot(game: GameState) {
  const {
    encounter, phase, ap, speedMult, board, hero, enemies, targetEnemyId,
    gold, goldEarnedThisEncounter, powerDraftRerolls,
  } = game;
  return {
    version: SCHEMA_VERSION, gameVersion: GAME_VERSION, encounter, phase, ap, speedMult, board,
    targetEnemyId: phase === 'combat' ? targetEnemyId : null,
    gold, goldEarnedThisEncounter, powerDraftRerolls,
    hero: { ...saveActor(hero), bountyHealPct: hero.bountyHealPct },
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

function readStatus(saved: SavedStatus | undefined, power: number, opposingPower: number): StatusEffects {
  if (saved === undefined) return createStatusEffects();
  // A buff belongs to its bearer, while a debuff scales with the other side.
  // Check the actual source and multiplier, including late-game Hollow Points.
  function scaled(source: string | null, key: 'strength' | 'doubleAttack' | 'bleedFraction' |
    'weakFraction' | 'guard' | 'regenFraction', mult: number) {
    if (source === null) return 0;
    check(typeof source === 'string');
    const fraction = createAbility(source).scaling[key];
    check(fraction !== undefined);
    return fraction * mult;
  }
  check(saved.strength === scaled(saved.strengthSource, 'strength', power));
  check(saved.doubleAttack === scaled(saved.doubleAttackSource, 'doubleAttack', power));
  check(integer(saved.guardHits, 0, 2) && Boolean(saved.guardHits) === Boolean(saved.guardSource));
  check(saved.guard === scaled(saved.guardSource, 'guard', 1));
  check(integer(saved.regenTurns, 0, 3) && Boolean(saved.regenTurns) === Boolean(saved.regenSource));
  check(saved.regenFraction === scaled(saved.regenSource, 'regenFraction', power));
  check(integer(saved.bleedAttacks, 0, 3) && Boolean(saved.bleedAttacks) === Boolean(saved.bleedSource));
  // Earlier v4 saves retain the previous fraction after the third Bleed hit.
  const bleed = scaled(saved.bleedSource, 'bleedFraction', opposingPower);
  check(saved.bleedFraction === bleed || (!saved.bleedAttacks && [1, 2, 3].some(tier =>
    saved.bleedFraction === scaled('bleed_t' + tier, 'bleedFraction', opposingPower))));
  check(integer(saved.weakTurns, 0, 2) && Boolean(saved.weakTurns) === Boolean(saved.weakSource));
  const weak = scaled(saved.weakSource, 'weakFraction', opposingPower);
  // Preserve uncapped same-release saves but restore only effective prevention.
  check(saved.weakFraction === weak || saved.weakFraction === Math.min(1, weak));
  check(saved.shieldSource === null || !!createAbility(saved.shieldSource).scaling.shieldFraction);
  return { ...saved, bleedFraction: bleed, weakFraction: Math.min(1, weak) };
}

function readActor(saved: SavedActor, maxPowers: number, maxPower: number, opposingPower: number) {
  const { lv, hp, maxHp, atk, shield, abilityMult } = saved;
  check(integer(lv, 1, GAME_LEVEL_CAP) && integer(maxHp, 1) && integer(hp, 0, maxHp));
  check(integer(atk, 1) && integer(shield));
  check(Number.isFinite(abilityMult) && integer(abilityMult * 4, 4, maxPower * 4));
  check(Array.isArray(saved.abilities) && saved.abilities.length <= maxPowers);

  const abilities = saved.abilities.map(({ id, current }) => {
    const card = createAbility(id);
    check(integer(current));
    card.current = current;
    return card;
  });
  check(new Set(abilities.map(card => card.color)).size === abilities.length);

  const status = readStatus(saved.status, abilityMult, opposingPower);
  return { lv, hp, maxHp, atk, shield, abilityMult, abilities, status };
}

function decodeV4(saved: SavedGame): RestoredGame {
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

  const bounties = encounter - 1 - Math.floor((encounter - 1) / POWER_UNLOCK_INTERVAL);
  const hero = {
    ...readActor(saved.hero, MAX_HERO_POWERS, 1 + bounties * 0.25, 1),
    bountyHealPct: saved.hero.bountyHealPct,
  };
  check(hero.hp > 0 && integer(hero.bountyHealPct, 0, 100) && hero.abilities.length > 0);
  const wave = getEncounterWave(encounter);
  check(Array.isArray(saved.enemies) && saved.enemies.length === wave.length);
  const enemies = saved.enemies.map((enemy, i) => {
    check(typeof enemy.id === 'string' && /^[a-zA-Z0-9_-]+$/.test(enemy.id) && enemy.lv === encounter);
    return { ...enemyIdentity(wave[i]), ...readActor(enemy, MAX_HERO_POWERS, 1, hero.abilityMult), id: enemy.id };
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
    hero, enemies, targetEnemyId,
    gold, goldEarnedThisEncounter, powerDraftRerolls,
    pendingBounties: pendingBounties.map(id => BOUNTY_REWARDS.find(reward => reward.id === id)!),
    pendingPowers: restoredPowers,
    playtest: null,
  };
}

// Construct a complete candidate before changing live state. Never merge raw
// localStorage fields into the store or use saved text for rendered labels.
export function decodeCheckpoint(raw: string): RestoredGame | null {
  try {
    const saved: SavedGame = JSON.parse(raw);
    if (saved?.version !== SCHEMA_VERSION || saved.gameVersion !== GAME_VERSION) return null;
    return decodeV4(saved);
  } catch (error) {
    if (typeof process !== 'undefined' && process.env?.DEBUG_SAVE) console.error(error);
    return null;
  }
}
