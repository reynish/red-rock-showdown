import assert from 'node:assert/strict';
import test from 'node:test';
import { getAllAbilities } from '../src/data/abilities';
import { getEncounterWave, makeEnemy } from '../src/data/enemies';
import { GAME_LEVEL_CAP } from '../src/types';

test('introductory enemies use reduced stats and standard power costs', () => {
  const brawler = makeEnemy('brawler', 5);
  assert.deepEqual([brawler.hp, brawler.atk], [89, 9]);
  const brute = makeEnemy('brute', 10);
  assert.deepEqual([brute.maxHp, brute.atk, brute.abilities[0].max], [117, 10, 7]);
});

test('boss stats interpolate before rounding and accelerate in the second half', () => {
  for (const [level, hp, atk] of [
    [20, 252, 13],
    [50, 392, 16],
    [60, 502, 19],
    [100, 1060, 36],
  ]) {
    const boss = makeEnemy('boss', level);
    assert.deepEqual([boss.hp, boss.atk], [hp, atk]);
  }
});

test('Canyon Brute keeps its Tier II defensive power from levels 21 through 60', () => {
  for (const [level, expected] of [
    [20, ['firecracker']],
    [21, ['dynamite_toss', 'barrier_tonic']],
    [60, ['dynamite_toss', 'barrier_tonic']],
    [61, ['fan_hammer', 'bulwark_tonic']],
  ] as const) {
    assert.deepEqual(makeEnemy('brute', level).abilities.map(card => card.id), expected);
  }
});

test('every wave uses unmodified 12-card core catalog powers with distinct colours per outlaw', () => {
  const catalog = new Map(getAllAbilities().map(card => [card.id, card]));
  assert.equal(catalog.size, 12);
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
      const prev = makeEnemy(enemy.sprite, Math.max(1, level - 1));
      assert.ok(enemy.hp >= prev.hp && enemy.atk >= prev.atk);
      assert.equal(enemy.hp, enemy.maxHp);
      assert.equal(enemy.shield, 0);
    }
  }
});
