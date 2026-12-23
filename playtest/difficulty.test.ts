import assert from 'node:assert/strict';
import test from 'node:test';
import { getAllAbilities } from '../src/data/abilities';
import { getEncounterWave, makeEnemy } from '../src/data/enemies';
import { GAME_LEVEL_CAP } from '../src/types';

test('introductory enemies use reduced stats and standard power costs', () => {
  const brawler = makeEnemy('brawler', 5);
  assert.deepEqual([brawler.hp, brawler.atk], [56, 5]);
  const brute = makeEnemy('brute', 10);
  assert.deepEqual([brute.maxHp, brute.atk, brute.abilities[0].max], [94, 10, 7]);
});

test('boss stats come from the measured per-level multiplier tables', () => {
  for (const [level, hp, atk] of [
    [20, 176, 12],
    [50, 405, 14],
    [60, 480, 17],
    [100, 974, 31],
  ]) {
    const boss = makeEnemy('boss', level);
    assert.deepEqual([boss.hp, boss.atk], [hp, atk]);
  }
});

test('group HP and ATK stay step-limited across consecutive encounter compositions', () => {
  let prevHp = getEncounterWave(1).reduce((sum, key) => sum + makeEnemy(key, 1).hp, 0);
  let prevAtk = getEncounterWave(1).reduce((sum, key) => sum + makeEnemy(key, 1).atk, 0);
  for (let level = 2; level <= GAME_LEVEL_CAP; level++) {
    const wave = getEncounterWave(level).map(key => makeEnemy(key, level));
    const hp = wave.reduce((sum, enemy) => sum + enemy.hp, 0);
    const atk = wave.reduce((sum, enemy) => sum + enemy.atk, 0);
    assert.ok(hp / prevHp >= 0.87 && hp / prevHp <= 1.21, `Level ${level} HP ratio ${hp / prevHp}`);
    assert.ok(atk / prevAtk >= 0.84 && atk / prevAtk <= 1.19, `Level ${level} ATK ratio ${atk / prevAtk}`);
    prevHp = hp;
    prevAtk = atk;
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
