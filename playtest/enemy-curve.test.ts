import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { ENEMY_ATK_MULTIPLIERS, ENEMY_HP_MULTIPLIERS, getEncounterWave, makeEnemy } from '../src/data/enemies';
import { extractCurveRows, generateEnemyCurve, MIDGAME, midgameAtkReduction } from './enemy-curve';

const measurements = extractCurveRows(
  JSON.parse(readFileSync(new URL('./curve-calibration.json', import.meta.url), 'utf8')),
);

const RETIRED_HP_ANCHORS: [number, number][] = [
  [1, 0.75],
  [10, 0.85],
  [20, 0.95],
  [35, 1.18],
  [50, 1.48],
  [65, 2.1],
  [80, 3.0],
  [100, 4.0],
];

function oldHpMult(level: number): number {
  for (let i = 1; i < RETIRED_HP_ANCHORS.length; i++) {
    const [x1, y1] = RETIRED_HP_ANCHORS[i];
    if (level <= x1) {
      const [x0, y0] = RETIRED_HP_ANCHORS[i - 1];
      return y0 + ((y1 - y0) * (level - x0)) / (x1 - x0);
    }
  }
  return RETIRED_HP_ANCHORS[RETIRED_HP_ANCHORS.length - 1][1];
}

test('generateEnemyCurve reproduces the shipped multiplier tables element for element', () => {
  const curve = generateEnemyCurve(measurements);
  assert.equal(curve.hp.length, 100);
  assert.equal(curve.atk.length, 100);
  assert.deepEqual(curve.hp, ENEMY_HP_MULTIPLIERS);
  assert.deepEqual(curve.atk, ENEMY_ATK_MULTIPLIERS);
});

test('enemy stat pins computed from the shipped tables match makeEnemy', () => {
  for (const [key, level, hp, atk] of [
    ['brawler', 5, 51, 9],
    ['brute', 10, 95, 10],
    ['boss', 30, 298, 19],
    ['boss', 35, 354, 22],
    ['brute', 33, 209, 18],
    ['boss', 100, 1173, 36],
  ] as const) {
    const enemy = makeEnemy(key, level);
    assert.deepEqual([enemy.hp, enemy.atk], [hp, atk], `${key} at level ${level}`);
  }
});

test('stage 6 and 7 owner encounters never drop below the validated curve', () => {
  assert.deepEqual(getEncounterWave(28), ['hunter', 'brute', 'rattler']);
  const wave28 = getEncounterWave(28).map(key => makeEnemy(key, 28));
  const hp28 = wave28.reduce((sum, enemy) => sum + enemy.hp, 0);
  const atk28 = wave28.reduce((sum, enemy) => sum + enemy.atk, 0);
  assert.ok(hp28 >= 401 - 1 && atk28 >= 39 - 1, `L28 group ${hp28}/${atk28}`);
  assert.deepEqual([hp28, atk28], [401, 39]);

  assert.deepEqual(getEncounterWave(33), ['brute', 'dynakid', 'dynakid']);
  const wave33 = getEncounterWave(33).map(key => makeEnemy(key, 33));
  const hp33 = wave33.reduce((sum, enemy) => sum + enemy.hp, 0);
  const atk33 = wave33.reduce((sum, enemy) => sum + enemy.atk, 0);
  assert.ok(hp33 >= 501 - 1 && atk33 >= 52 - 1, `L33 group ${hp33}/${atk33}`);
  assert.deepEqual([hp33, atk33], [501, 52]);

  const brute33 = makeEnemy('brute', 33);
  assert.deepEqual([brute33.hp, brute33.atk], [209, 18]);
  const rattler28 = makeEnemy('rattler', 28);
  assert.deepEqual([rattler28.hp, rattler28.atk], [107, 11]);
});

test('boss finale group HP is never nerfed below 0.9x the retired curve', () => {
  for (const level of [30, 35, 60, 75, 100]) {
    const waveHp = getEncounterWave(level)
      .map(key => makeEnemy(key, level))
      .reduce((sum, enemy) => sum + enemy.hp, 0);
    const oldGroupHp = measurements[level - 1].baseHp * oldHpMult(level);
    assert.ok(waveHp >= 0.9 * oldGroupHp, `Level ${level} finale HP ${waveHp} >= ${0.9 * oldGroupHp}`);
  }
});

const RETIRED_ATK_ANCHORS: [number, number][] = [
  [1, 0.65],
  [10, 0.7],
  [20, 0.72],
  [35, 0.79],
  [50, 0.89],
  [65, 1.15],
  [80, 1.6],
  [100, 2.0],
];

function retiredAtk(level: number): number {
  for (let i = 1; i < RETIRED_ATK_ANCHORS.length; i++) {
    const [x1, y1] = RETIRED_ATK_ANCHORS[i];
    if (level <= x1) {
      const [x0, y0] = RETIRED_ATK_ANCHORS[i - 1];
      return y0 + ((y1 - y0) * (level - x0)) / (x1 - x0);
    }
  }
  return RETIRED_ATK_ANCHORS[RETIRED_ATK_ANCHORS.length - 1][1];
}

test('midgame ATK softening envelope matches the bounded trapezoid specification', () => {
  assert.equal(MIDGAME.maxReduction, 0.08);
  assert.deepEqual(
    { ...MIDGAME },
    { startLevel: 35, fullLevel: 41, holdUntilLevel: 55, endLevel: 61, maxReduction: 0.08 },
  );
  for (let level = 1; level <= 100; level++) {
    const r = midgameAtkReduction(level);
    assert.ok(r >= 0 && r <= 0.08, `reduction r(${level}) = ${r} within [0, 0.08]`);
    if (level <= 35 || level >= 61) {
      assert.equal(r, 0, `r(${level}) is zero outside 36-60`);
    } else if (level < 41) {
      assert.ok(Math.abs(r - (0.08 * (level - 35)) / 6) < 1e-12, `linear ramp up at ${level}`);
    } else if (level <= 55) {
      assert.equal(r, 0.08, `full 0.08 reduction at ${level}`);
    } else {
      assert.ok(Math.abs(r - (0.08 * (61 - level)) / 6) < 1e-12, `linear taper down at ${level}`);
    }
  }
  assert.deepEqual(
    [35, 36, 40, 41, 55, 56, 60, 61].map(l => ENEMY_ATK_MULTIPLIERS[l - 1]),
    [1.245, 1.378, 1.372, 1.524, 1.443, 1.64, 1.687, 1.915],
  );
});

test('final ATK multipliers respect the retired ATK floor within 0.001 at every level', () => {
  const curve = generateEnemyCurve(measurements);
  for (let level = 1; level <= 100; level++) {
    assert.ok(
      curve.atk[level - 1] >= retiredAtk(level) - 0.001,
      `L${level} atkMult ${curve.atk[level - 1]} >= retired ${retiredAtk(level)} - 0.001`,
    );
    assert.ok(ENEMY_ATK_MULTIPLIERS[level - 1] >= retiredAtk(level) - 0.001);
  }
});
