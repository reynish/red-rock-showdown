import { draw } from '../engine/random';
import { createDuelStats } from '../engine/state';
import { createAbility } from './abilities';
import { GAME_LEVEL_CAP, type Enemy, type EnemySpriteType } from '../types';

interface EnemyDef {
  name: string;
  hp: number;
  atk: number;
  // Each row replaces the previous loadout at the indicated level.
  loadouts: [fromLevel: number, ...cards: string[]][];
}

const ENEMY_DEFS: Record<EnemySpriteType, EnemyDef> = {
  drifter: { name: 'DUST DRIFTER', hp: 68, atk: 10, loadouts: [] },
  rustler: { name: 'CATTLE RUSTLER', hp: 82, atk: 11, loadouts: [] },
  brawler: { name: 'SALOON BRAWLER', hp: 112, atk: 13, loadouts: [] },
  outlaw: {
    name: 'DUST OUTLAW', hp: 85, atk: 12,
    loadouts: [[1, 'shield_t1'], [31, 'shield_t2'], [71, 'shield_t3']],
  },
  rattler: {
    name: 'RATTLER BANDIT', hp: 92, atk: 11,
    loadouts: [[1, 'heal_t1'], [36, 'heal_t2'], [76, 'heal_t3']],
  },
  dynakid: {
    name: 'DYNAMITE KID', hp: 96, atk: 13,
    loadouts: [[1, 'dynamite_t1'], [26, 'dynamite_t2'], [66, 'dynamite_t3']],
  },
  brute: {
    name: 'CANYON BRUTE', hp: 138, atk: 14,
    loadouts: [[1, 'dynamite_t1'], [21, 'dynamite_t2', 'shield_t2'], [61, 'dynamite_t3', 'shield_t3']],
  },
  hunter: {
    name: 'BOUNTY HUNTER', hp: 114, atk: 14,
    loadouts: [
      [1, 'strength_t1', 'shield_t1'],
      [21, 'strength_t2', 'shield_t2'],
      [61, 'strength_t3', 'shield_t3'],
    ],
  },
  boss: {
    name: 'EL DIABLO - BANDIT BOSS', hp: 265, atk: 18,
    loadouts: [
      [1, 'dynamite_t1', 'strength_t1'],
      [20, 'dynamite_t2', 'strength_t2'],
      [60, 'dynamite_t3', 'strength_t3'],
    ],
  },
};

export const ENCOUNTERS: EnemySpriteType[][] = [
  // Stage 1 (Levels 1–5): Basic outlaws without special powers
  ['drifter'],
  ['rustler'],
  ['drifter', 'drifter'],
  ['rustler', 'drifter'],
  ['brawler', 'rustler'],

  // Stage 2 (Levels 6–10): Outlaws introduce 1 special power
  ['outlaw', 'drifter'],
  ['rattler', 'outlaw'],
  ['dynakid', 'outlaw'],
  ['dynakid', 'rattler'],
  ['brute', 'rattler'],

  // Stage 3 (Levels 11–15): Multi-power elites & Boss showdown
  ['hunter', 'outlaw'],
  ['brute', 'dynakid'],
  ['hunter', 'rattler', 'outlaw'],
  ['brute', 'hunter', 'dynakid'],
  ['boss', 'dynakid', 'rattler'],
];

const ELITE_SQUADS: EnemySpriteType[][] = [
  ['hunter', 'brute', 'rattler'],
  ['brute', 'dynakid', 'dynakid'],
  ['hunter', 'hunter', 'outlaw'],
  ['brute', 'brute', 'hunter'],
];

const BOSS_WAVES: EnemySpriteType[][] = [
  ['boss', 'brute', 'hunter'],
  ['boss', 'hunter', 'dynakid'],
];

export function getEncounterWave(level: number): EnemySpriteType[] {
  const lv = Math.max(1, Math.floor(level));
  if (lv <= ENCOUNTERS.length) {
    return [...ENCOUNTERS[lv - 1]];
  }
  if (lv % 5 === 0) {
    const stage = Math.floor(lv / 5);
    return [...BOSS_WAVES[stage % BOSS_WAVES.length]];
  }
  return [...ELITE_SQUADS[(lv - 16) % ELITE_SQUADS.length]];
}

// Give new builds time to fill their slots. After the midpoint, raise
// durability and skull pressure faster as run-long bonuses accumulate.
const DIFFICULTY = [
  { level: 1,  hp: 0.75, atk: 0.65 },
  { level: 10, hp: 0.85, atk: 0.70 },
  { level: 20, hp: 0.95, atk: 0.72 },
  { level: 35, hp: 1.18, atk: 0.79 },
  { level: 50, hp: 1.48, atk: 0.89 },
  { level: 65, hp: 2.10, atk: 1.15 },
  { level: 80, hp: 3.00, atk: 1.60 },
  { level: GAME_LEVEL_CAP, hp: 4.00, atk: 2.00 },
];

function enemyDifficulty(level: number) {
  const next = DIFFICULTY.findIndex(point => point.level >= level);
  if (next < 0) return DIFFICULTY[DIFFICULTY.length - 1];
  if (next === 0) return DIFFICULTY[0];
  const a = DIFFICULTY[next - 1];
  const b = DIFFICULTY[next];
  const interpolate = (low: number, high: number) =>
    (low * (b.level - level) + high * (level - a.level)) / (b.level - a.level);
  return {
    hp: interpolate(a.hp, b.hp),
    atk: interpolate(a.atk, b.atk),
  };
}

export function enemyIdentity(sprite: EnemySpriteType) {
  return { sprite, name: ENEMY_DEFS[sprite].name, isBoss: sprite === 'boss' };
}

export function makeEnemy(key: EnemySpriteType, level: number): Enemy {
  const id = `enemy-${level}-${draw('identity').toString(36).slice(2, 6)}`;
  const d = ENEMY_DEFS[key];
  const scale = enemyDifficulty(level);
  const scaledHp = Math.round(d.hp * scale.hp);
  const loadout = d.loadouts.filter(([from]) => level >= from).pop();
  const [, ...cards] = loadout ?? [1];
  return {
    id,
    ...enemyIdentity(key),
    lv: level,
    hp: scaledHp,
    maxHp: scaledHp,
    atk: Math.round(d.atk * scale.atk),
    shield: 0,
    ...createDuelStats(),
    abilities: cards.map(card => createAbility(card)),
  };
}
