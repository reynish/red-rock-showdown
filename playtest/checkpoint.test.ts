import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility } from '../src/data/abilities';
import { BOUNTY_REWARDS } from '../src/data/bounties';
import { decodeCheckpoint, encodeCheckpoint } from '../src/engine/checkpoint';
import { startEncounter, startNewGame } from '../src/engine/combat';
import { applyDuelBoost, clearDuelBoosts, state } from '../src/engine/state';

test.beforeEach(() => {
  let seed = 42;
  test.mock.method(Math, 'random', () => (seed = seed * 16807 % 2147483647) / 2147483647);
  state.instantMode = true;
  state.speedMult = 1;
  startNewGame();
});

test.afterEach(() => test.mock.restoreAll());

function reload() {
  const raw = encodeCheckpoint(state);
  startNewGame();
  state.speedMult = 1;
  const restored = decodeCheckpoint(raw);
  assert.ok(restored);
  Object.assign(state, restored);
}

test('restored powers retain charge, execute against the saved target and apply boosts only once', async () => {
  startEncounter(66);
  state.hero.lv = 66;
  state.hero.abilities.push(createAbility('dust_cloak_boost_maxHp'));
  state.hero.abilities[0].current = 4;
  state.hero.powerBonuses.gold = 0.25;
  state.hero.bountyHealPct = 35;
  state.hero.shield = 80;
  applyDuelBoost(state.hero.abilities[1]);
  const hunter = state.enemies[1];
  const baseAtk = hunter.atk;
  hunter.abilities[0].current = 3;
  applyDuelBoost(hunter.abilities[0], hunter);
  const boostedAtk = hunter.atk;
  state.enemyPowerBonuses.gold = 0.22;
  state.targetEnemyId = hunter.id;
  state.ap = 2;
  state.speedMult = 2;
  const board = structuredClone(state.board);
  reload();

  assert.deepEqual(state.board, board);
  assert.equal(state.ap, 2);
  assert.equal(state.speedMult, 2);
  assert.equal(state.hero.bountyHealPct, 35);
  assert.equal(state.hero.shield, 80);
  assert.equal(state.targetEnemyId, hunter.id);
  assert.equal(state.hero.abilities[0].current, 4);
  const restored = state.enemies[1];
  assert.equal(restored.abilities[0].current, 3);
  assert.equal(state.enemyPowerBonuses.gold, 0.22);
  await state.hero.abilities[0].execute();
  assert.equal(restored.hp, hunter.hp - Math.round(18 * 1.65 * 1.25));
  await state.hero.abilities[1].execute();
  await restored.abilities[0].execute({ caster: restored });
  assert.equal(restored.atk, boostedAtk);
  assert.equal(state.hero.shield, 80 - Math.round(boostedAtk * 2.35));
  assert.equal(state.hero.maxHp, 210);
  assert.equal(state.hero.provisionalHp, 30);
  clearDuelBoosts();
  assert.equal(state.hero.maxHp, 180);
  assert.equal(state.hero.hp, 180);
  assert.equal(restored.atk, baseAtk);
});

test('bounty drafts preserve the exact offer order and working reward effects', () => {
  state.phase = 'bounty_draft';
  state.isBusy = true;
  state.enemies[0].hp = 0;
  // A lethal refill can leave matches on a board that will be discarded after the draft.
  state.board[0].fill('skull');
  state.targetEnemyId = null;
  state.pendingBounties = [BOUNTY_REWARDS[2], BOUNTY_REWARDS[0], BOUNTY_REWARDS[1]];
  reload();
  assert.equal(state.phase, 'bounty_draft');
  assert.deepEqual(state.pendingBounties.map(b => b.id), ['saloon_tonic', 'iron_sights', 'iron_constitution']);
  state.pendingBounties[1].apply();
  assert.equal(state.hero.atk, 22);
});

test('power drafts preserve the exact offer order and working card effects', async () => {
  startEncounter(5);
  state.hero.lv = 5;
  state.phase = 'power_draft';
  state.isBusy = true;
  state.enemies.forEach(enemy => { enemy.hp = 0; });
  state.targetEnemyId = null;
  const ids = ['dust_cloak', 'sawed_off_gold', 'spur_jab'];
  state.pendingPowers = ids.map(createAbility);
  reload();
  assert.equal(state.phase, 'power_draft');
  assert.deepEqual(state.pendingPowers.map(p => p.id), ids);
  await state.pendingPowers[1].execute();
  assert.equal(state.hero.powerBonuses.gold, 0.10);
});

test('corrupt, incompatible or incomplete checkpoints are rejected without changing the game', () => {
  const raw = encodeCheckpoint(state);
  const saved = JSON.parse(raw);
  for (const invalid of [
    '{', 'null', '{}',
    JSON.stringify({ ...saved, version: 999 }),
    JSON.stringify({ ...saved, board: [] }),
    JSON.stringify({ ...saved, enemies: [] }),
    JSON.stringify({ ...saved, phase: 'bounty_draft' }),
    JSON.stringify({ ...saved, hero: { ...saved.hero, hp: -1 } }),
    JSON.stringify({ ...saved, hero: { ...saved.hero, abilities: [{ id: 'unknown', current: 0 }] } }),
  ]) {
    assert.equal(decodeCheckpoint(invalid), null);
  }
  assert.equal(encodeCheckpoint(state), raw);
});
