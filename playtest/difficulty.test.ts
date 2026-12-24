import assert from 'node:assert/strict';
import test from 'node:test';
import { getAllAbilities } from '../src/data/abilities';
import { enemyDifficulty, getEncounterWave, makeEnemy } from '../src/data/enemies';
import { GAME_LEVEL_CAP } from '../src/types';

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

test('introductory enemies use reduced stats and standard power costs', () => {
  const brawler = makeEnemy('brawler', 5);
  assert.deepEqual([brawler.hp, brawler.atk], [51, 9]);
  const brute = makeEnemy('brute', 10);
  assert.deepEqual([brute.maxHp, brute.atk, brute.abilities[0].max], [95, 10, 7]);
});

test('boss stats come from the measured per-level multiplier tables', () => {
  for (const [level, hp, atk] of [
    [20, 227, 13],
    [50, 474, 30],
    [60, 598, 30],
    [100, 1173, 36],
  ]) {
    const boss = makeEnemy('boss', level);
    assert.deepEqual([boss.hp, boss.atk], [hp, atk]);
  }
});

test('group HP and ATK stay step-limited across consecutive encounter compositions', () => {
  let prevHp = getEncounterWave(1).reduce((sum, key) => sum + makeEnemy(key, 1).hp, 0);
  let prevAtk = getEncounterWave(1).reduce((sum, key) => sum + makeEnemy(key, 1).atk, 0);
  for (let level = 2; level <= GAME_LEVEL_CAP; level++) {
    const boss = level >= 15 && level % 5 === 0;
    const wave = getEncounterWave(level).map(key => makeEnemy(key, level));
    const hp = wave.reduce((sum, enemy) => sum + enemy.hp, 0);
    const atk = wave.reduce((sum, enemy) => sum + enemy.atk, 0);
    if (boss) {
      assert.ok(hp > prevHp, `Boss level ${level} HP ${hp} exceeds prior level ${prevHp}`);
    } else {
      assert.ok(hp / prevHp >= 0.87 && hp / prevHp <= 1.21, `Level ${level} HP ratio ${hp / prevHp}`);
    }
    if (level >= 21) {
      assert.ok(atk / prevAtk >= 0.84 && atk / prevAtk <= 1.19, `Level ${level} ATK ratio ${atk / prevAtk}`);
    } else {
      assert.equal(enemyDifficulty(level).atk, Number(retiredAtk(level).toFixed(3)), `Level ${level} retired ATK`);
    }
    prevHp = hp;
    prevAtk = atk;
  }
});

test('pinned group stats match the measured curve at checkpoint levels', () => {
  for (const [level, hp, atk] of [
    [28, 401, 39],
    [30, 581, 49],
    [33, 501, 52],
    [35, 634, 55],
    [40, 765, 63],
    [50, 925, 76],
    [60, 1167, 78],
    [100, 2289, 92],
  ] as const) {
    const wave = getEncounterWave(level).map(key => makeEnemy(key, level));
    assert.deepEqual(
      [wave.reduce((sum, enemy) => sum + enemy.hp, 0), wave.reduce((sum, enemy) => sum + enemy.atk, 0)],
      [hp, atk],
      `Group stats at level ${level}`,
    );
  }
});

test('midgame softening and taper group ATK pins match rounded engine values', () => {
  // Per-enemy rounding after softening gives L36 55->53 and L60 79->78 (L60 pinned above); L61 sits outside the band at 77.
  for (const [level, atk] of [
    [36, 53],
    [45, 72],
    [55, 65],
    [61, 77],
  ] as const) {
    const groupAtk = getEncounterWave(level)
      .map(key => makeEnemy(key, level))
      .reduce((sum, enemy) => sum + enemy.atk, 0);
    assert.equal(groupAtk, atk, `Level ${level} group ATK`);
  }
});

test('enemyDifficulty clamps and floors level lookups at the table bounds', () => {
  for (const level of [0, -5]) {
    const enemy = makeEnemy('drifter', level);
    assert.equal(enemy.hp, makeEnemy('drifter', 1).hp);
    assert.equal(enemy.atk, makeEnemy('drifter', 1).atk);
    assert.equal(enemy.hp, enemy.maxHp);
    assert.equal(enemy.shield, 0);
    assert.equal(enemy.lv, level);
    assert.equal(enemy.abilities.length, 0);
  }
  const fractional = makeEnemy('drifter', 3.7);
  assert.equal(fractional.hp, makeEnemy('drifter', 3).hp);
  assert.equal(fractional.atk, makeEnemy('drifter', 3).atk);
  assert.equal(fractional.hp, fractional.maxHp);
  assert.equal(fractional.shield, 0);
  const aboveCap = makeEnemy('drifter', GAME_LEVEL_CAP + 1);
  assert.equal(aboveCap.hp, makeEnemy('drifter', GAME_LEVEL_CAP).hp);
  assert.equal(aboveCap.atk, makeEnemy('drifter', GAME_LEVEL_CAP).atk);
  assert.equal(aboveCap.hp, aboveCap.maxHp);
  assert.equal(aboveCap.shield, 0);
  assert.deepEqual(enemyDifficulty(Number.NaN), enemyDifficulty(GAME_LEVEL_CAP));
  const nanEnemy = makeEnemy('drifter', Number.NaN);
  assert.equal(nanEnemy.hp, makeEnemy('drifter', GAME_LEVEL_CAP).hp);
  assert.equal(nanEnemy.atk, makeEnemy('drifter', GAME_LEVEL_CAP).atk);
  assert.deepEqual(enemyDifficulty(Number.POSITIVE_INFINITY), enemyDifficulty(GAME_LEVEL_CAP));
  for (let level = 1; level <= 5; level++) {
    for (const key of getEncounterWave(level)) {
      assert.equal(makeEnemy(key, level).abilities.length, 0);
    }
  }
});

test('Canyon Brute keeps its Tier II defensive powers from levels 21 through 60', () => {
  for (const [level, expected] of [
    [20, ['dynamite_t1']],
    [21, ['dynamite_t2', 'shield_t2']],
    [60, ['dynamite_t2', 'shield_t2']],
    [61, ['dynamite_t3', 'shield_t3']],
  ] as const) {
    assert.deepEqual(makeEnemy('brute', level).abilities.map(card => card.id), expected);
  }
});

test('outlaw, dynamite kid and rattler loadouts upgrade at their exact gate levels', () => {
  for (const [key, rows] of [
    ['dynakid', [[25, ['dynamite_t1']], [26, ['dynamite_t2']]]],
    ['outlaw', [[30, ['shield_t1']], [31, ['shield_t2']]]],
    ['rattler', [[35, ['heal_t1']], [36, ['heal_t2']]]],
  ] as const) {
    for (const [level, expected] of rows) {
      assert.deepEqual(makeEnemy(key, level).abilities.map(card => card.id), [...expected]);
    }
  }
});

test('every wave uses unmodified 42-card core catalog powers with distinct colours per outlaw', () => {
  const catalog = new Map(getAllAbilities().map(card => [card.id, card]));
  assert.equal(catalog.size, 42);
  for (let level = 1; level <= GAME_LEVEL_CAP; level++) {
    const enemies = getEncounterWave(level).map(key => makeEnemy(key, level));
    const cards = enemies.flatMap(enemy => enemy.abilities);
    assert.equal(cards.length === 0, level <= 5);
    for (const card of cards) {
      const base = catalog.get(card.id);
      assert.ok(base, `Level ${level} uses core card ${card.id}`);
      assert.equal(card.current, 0);
      assert.equal(card.max, base.max);
      assert.equal(card.color, base.color);
      assert.deepEqual(card.scaling, base.scaling);
    }
    for (const enemy of enemies) {
      assert.equal(new Set(enemy.abilities.map(c => c.color)).size, enemy.abilities.length);
      assert.equal(enemy.hp, enemy.maxHp);
      assert.equal(enemy.shield, 0);
    }
  }
});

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

function retiredHp(level: number): number {
  for (let i = 1; i < RETIRED_HP_ANCHORS.length; i++) {
    const [x1, y1] = RETIRED_HP_ANCHORS[i];
    if (level <= x1) {
      const [x0, y0] = RETIRED_HP_ANCHORS[i - 1];
      return Number((y0 + ((y1 - y0) * (level - x0)) / (x1 - x0)).toFixed(4));
    }
  }
  return 4.0;
}

const SPRITE_BASE_HP: Record<string, number> = {
  drifter: 68,
  rustler: 82,
  brawler: 112,
  outlaw: 85,
  rattler: 92,
  dynakid: 96,
  brute: 138,
  hunter: 114,
  boss: 265,
};

test('early boss finales L15/L20/L25 match exact engine group HP and ATK pins', () => {
  // Verified via getEncounterWave(level).map(makeEnemy): L25 group ATK is 16+12+12=40 (ATK mult 0.885).
  for (const [level, hp, atk] of [
    [15, 368, 30],
    [20, 442, 33],
    [25, 450, 40],
  ] as const) {
    const wave = getEncounterWave(level).map(key => makeEnemy(key, level));
    const group = [wave.reduce((s, e) => s + e.hp, 0), wave.reduce((s, e) => s + e.atk, 0)];
    assert.deepEqual(group, [hp, atk], `Level ${level} group HP/ATK`);
  }
});

test('all 18 boss finale levels keep group HP within [0.9x, 1.6x] of retired group HP and above predecessor', () => {
  // ATK floor is pre-limiter by design (applied before stepLimit and the u ramp, not as a final post-limiter clamp).
  // Upper 1.6x bound is an explicit pacing bound with headroom for local boss steps (e.g. L19->20 +47.3%).
  let prevBossGroupHp = 0;
  for (let level = 15; level <= 100; level += 5) {
    const keys = getEncounterWave(level);
    assert.ok(keys.includes('boss'), `level ${level} is a boss finale`);
    const newGroupHp = keys.reduce((sum, key) => sum + makeEnemy(key, level).hp, 0);
    const retiredGroupHp = keys.reduce((sum, key) => sum + Math.round(SPRITE_BASE_HP[key] * retiredHp(level)), 0);
    assert.ok(
      newGroupHp >= 0.9 * retiredGroupHp,
      `Level ${level} boss HP ${newGroupHp} >= 0.9x retired ${retiredGroupHp}`,
    );
    assert.ok(
      newGroupHp <= 1.6 * retiredGroupHp,
      `Level ${level} boss HP ${newGroupHp} <= 1.6x retired ${retiredGroupHp}`,
    );
    assert.ok(newGroupHp > prevBossGroupHp, `Level ${level} boss HP ${newGroupHp} exceeds prior boss HP ${prevBossGroupHp}`);
    prevBossGroupHp = newGroupHp;
  }
});

test('early boss HP cadence jumps L14->15 and L19->20 are pinned and accepted', () => {
  // largest boss cadence jumps, pinned and accepted per Sol review (0 deaths at L15/L20 in the dbb4022 replay)
  // All 18 boss steps' [0.9x, 1.6x] retired same-level bounds and boss-over-predecessor HP growth are asserted in the all-18 test above.
  const groupHp = (level: number) =>
    getEncounterWave(level)
      .map(key => makeEnemy(key, level))
      .reduce((sum, enemy) => sum + enemy.hp, 0);
  for (const [fromLevel, toLevel, fromHp, toHp, stepPct] of [
    [14, 15, 209, 368, 76.1],
    [19, 20, 300, 442, 47.3],
  ] as const) {
    const before = groupHp(fromLevel);
    const after = groupHp(toLevel);
    assert.deepEqual([before, after], [fromHp, toHp], `L${fromLevel}->L${toLevel} group HP`);
    assert.equal(Number(((after / before - 1) * 100).toFixed(1)), stepPct, `L${fromLevel}->L${toLevel} group HP step %`);
  }
});
