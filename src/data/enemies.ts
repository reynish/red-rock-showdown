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

export const ENEMY_DEFS: Record<EnemySpriteType, EnemyDef> = {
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

// Derived from the 40-campaign measured baseline at 6140398 (seeds 24230001–24230040,
// decision model perplexity/pplx-decider-flash-v1.3:free, median level 97, 19 wins)
// via playtest/enemy-curve.ts from playtest/curve-calibration.json (frozen tuning
// input; curve-measurements.json is mutable evidence only). Fixed per-level tables,
// independent of run state. HP target: measured player damage/turn x target encounter
// length (8 + 0.045*level turns, x1.18 at boss finales); non-boss levels are
// step-limited (x[0.88,1.20]), while boss cadence is exempt from the HP step limiter
// with a 0.9x-old group HP floor. ATK target: min(threat/burst/attrition) floored at
// retired ATK BEFORE the six-pass [0.90,1.12] limiter and the L21-45 u ramp (the floor
// is pre-limiter by design). Burst and attrition are pre-floor design targets, not
// realized engine caps: 2.66 is a design constant while a buffed 4x4 blast reaches
// ~2.96x ATK plausibly (4.44x theoretical), and the retired floor/step limiter can push
// per-fight incoming above the attrition target. Multipliers cancel wave base-HP steps.

export const ENEMY_HP_MULTIPLIERS = [
  0.862, 0.858, 0.530, 0.491, 0.455, 0.681, 0.706, 0.734, 0.723, 0.689,
  0.840, 0.718, 0.641, 0.599, 0.810, 0.939, 0.861, 0.923, 0.768, 0.855,
  1.179, 1.199, 0.967, 1.095, 0.946, 1.264, 1.028, 1.168, 1.227, 1.125,
  1.313, 1.446, 1.516, 1.605, 1.334, 1.621, 1.643, 1.740, 1.403, 1.481,
  2.041, 2.092, 1.704, 1.940, 1.666, 2.224, 1.735, 1.975, 2.068, 1.790,
  2.088, 2.298, 2.407, 2.549, 2.084, 2.533, 2.564, 2.715, 2.307, 2.258,
  3.113, 3.187, 2.568, 2.922, 2.605, 3.479, 2.727, 3.100, 3.250, 2.709,
  3.437, 3.910, 4.095, 4.335, 3.384, 4.112, 4.160, 4.404, 4.069, 3.636,
  5.013, 5.129, 4.132, 4.695, 4.034, 5.387, 4.215, 4.796, 5.018, 4.268,
  4.979, 5.451, 5.730, 6.064, 4.732, 5.750, 5.815, 6.153, 4.956, 4.428,
];

export const ENEMY_ATK_MULTIPLIERS = [
  0.650, 0.656, 0.661, 0.667, 0.672, 0.678, 0.683, 0.689, 0.694, 0.700,
  0.702, 0.704, 0.706, 0.708, 0.710, 0.712, 0.714, 0.716, 0.718, 0.720,
  0.759, 0.800, 0.839, 0.878, 0.885, 0.955, 0.991, 1.031, 1.065, 1.037,
  1.105, 1.225, 1.281, 1.309, 1.245, 1.378, 1.450, 1.471, 1.490, 1.372,
  1.524, 1.560, 1.681, 1.720, 1.584, 1.744, 1.722, 1.853, 1.834, 1.650,
  1.659, 1.655, 1.639, 1.604, 1.443, 1.640, 1.769, 1.852, 1.849, 1.687,
  1.915, 1.919, 1.874, 1.947, 1.752, 1.896, 1.798, 1.816, 1.788, 1.609,
  1.798, 1.849, 1.813, 1.946, 1.751, 1.962, 1.946, 1.979, 1.955, 1.760,
  1.971, 2.207, 2.333, 2.422, 2.180, 2.352, 2.270, 2.385, 2.270, 2.043,
  2.131, 2.251, 2.175, 2.150, 1.935, 2.167, 2.192, 2.176, 2.074, 2.000,
];

export function enemyDifficulty(level: number) {
  const lv = Number.isFinite(level) ? Math.min(GAME_LEVEL_CAP, Math.max(1, Math.floor(level))) : GAME_LEVEL_CAP;
  return { hp: ENEMY_HP_MULTIPLIERS[lv - 1], atk: ENEMY_ATK_MULTIPLIERS[lv - 1] };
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
