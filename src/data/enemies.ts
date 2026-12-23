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

// Derived from the 40-campaign Pi baseline at 6140398 (seeds 24230001–24230040,
// median level 97, 19 wins). Fixed per-level tables, independent of run state:
// target group HP = measured median player damage/turn x target encounter length
// (8 + 0.045*level turns, capped at 15, x1.18 at boss finales); target group ATK =
// measured median realized hero damage/turn / smoothed ATK conversion ratio.
// Forward/backward step limiters (HP x[0.88,1.20], ATK x[0.90,1.12] per level)
// bound jumps. Multipliers are intentionally non-monotone: each level's value
// cancels encounter-composition base-stat steps so group stats grow smoothly.

export const ENEMY_HP_MULTIPLIERS = [
  1.053, 0.883, 0.538, 0.567, 0.500, 0.665, 0.676, 0.688, 0.742, 0.680,
  0.794, 0.693, 0.628, 0.590, 0.544, 0.664, 0.722, 0.816, 0.733, 0.664,
  0.924, 1.112, 0.899, 1.074, 0.923, 1.232, 0.966, 1.101, 1.156, 0.881,
  1.028, 1.328, 1.443, 1.528, 1.194, 1.451, 1.526, 1.616, 1.341, 1.199,
  1.653, 1.728, 1.569, 1.787, 1.534, 2.049, 1.696, 1.932, 2.022, 1.530,
  1.785, 1.966, 2.058, 2.326, 1.816, 2.207, 2.267, 2.400, 2.027, 1.812,
  2.559, 2.713, 2.231, 2.758, 2.367, 3.161, 2.562, 3.090, 3.234, 2.446,
  2.853, 3.267, 3.420, 3.620, 2.826, 3.434, 3.474, 3.703, 3.194, 2.854,
  4.090, 4.329, 3.590, 4.085, 3.505, 4.680, 3.755, 4.273, 4.471, 3.380,
  3.994, 4.545, 4.756, 5.033, 3.928, 4.772, 4.826, 5.107, 4.113, 3.675,
];

export const ENEMY_ATK_MULTIPLIERS = [
  0.650, 0.656, 0.404, 0.431, 0.422, 0.516, 0.553, 0.569, 0.664, 0.695,
  0.673, 0.726, 0.593, 0.600, 0.656, 0.732, 0.714, 0.716, 0.682, 0.650,
  0.750, 0.716, 0.734, 0.777, 0.703, 0.795, 0.757, 0.782, 0.801, 0.643,
  0.777, 0.764, 0.781, 0.757, 0.673, 0.831, 0.898, 0.830, 0.790, 0.674,
  0.830, 0.792, 0.845, 0.946, 0.781, 0.878, 0.855, 0.884, 0.888, 0.768,
  0.942, 0.994, 0.999, 0.969, 0.861, 1.006, 1.011, 1.029, 1.025, 0.922,
  1.171, 1.076, 1.115, 1.176, 0.995, 1.209, 1.185, 1.303, 1.392, 1.104,
  1.324, 1.364, 1.397, 1.443, 1.255, 1.516, 1.540, 1.587, 1.562, 1.424,
  1.674, 1.648, 1.605, 1.728, 1.489, 1.720, 1.740, 1.836, 1.790, 1.548,
  1.728, 1.892, 2.067, 1.860, 1.773, 2.115, 1.976, 2.062, 1.882, 1.704,
];

export function enemyDifficulty(level: number) {
  const lv = Math.min(GAME_LEVEL_CAP, Math.max(1, Math.floor(level)));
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
