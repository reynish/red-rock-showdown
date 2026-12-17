import assert from 'node:assert/strict';
import test from 'node:test';
import { getAllAbilities } from '../src/data/abilities';
import { getEncounterWave, makeEnemy } from '../src/data/enemies';
import { GAME_LEVEL_CAP } from '../src/types';

test('introductory enemies use reduced stats and standard power costs', () => {
  const brawler = makeEnemy('brawler', 5);
  assert.deepEqual([brawler.hp, brawler.atk], [89, 9]);
  const brute = makeEnemy('brute', 10);
  assert.deepEqual([brute.maxHp, brute.atk, brute.abilities[0].max], [117, 10, 6]);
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

test('every wave uses unmodified catalog powers and has a direct partner for every support', () => {
  const catalog = new Map(getAllAbilities().map(card => [card.id, card]));
  for (let level = 1; level <= GAME_LEVEL_CAP; level++) {
    const enemies = getEncounterWave(level).map(key => makeEnemy(key, level));
    const cards = enemies.flatMap(enemy => enemy.abilities);
    assert.equal(cards.length === 0, level <= 5);
    for (const card of cards) {
      const base = catalog.get(card.id)!;
      assert.equal(card.current, 0);
      assert.equal(card.max, base.max);
      assert.equal(card.color, base.color);
      assert.deepEqual(card.support, base.support);
      if (card.support) {
        assert.ok(cards.some(other => other.hasDirectEffect && other.color === card.support?.target),
          `Level ${level} has no partner for ${card.id}`);
      }
    }
    for (const enemy of enemies) {
      const prev = makeEnemy(enemy.sprite, Math.max(1, level - 1));
      assert.ok(enemy.hp >= prev.hp && enemy.atk >= prev.atk);
      assert.equal(enemy.hp, enemy.maxHp);
      assert.equal(enemy.shield, 0);
    }
  }
});
