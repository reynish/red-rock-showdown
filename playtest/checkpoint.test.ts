import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility } from '../src/data/abilities';
import { BOUNTY_REWARDS } from '../src/data/bounties';
import { decodeCheckpoint, encodeCheckpoint } from '../src/engine/checkpoint';
import { startEncounter, startNewGame } from '../src/engine/combat';
import { clearDuelEffects, state } from '../src/engine/state';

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

test('v4 checkpoints retain charge, target, statuses and both sides’ core powers across reload', async () => {
  startEncounter(66);
  state.hero.lv = 66;
  state.hero.abilities.push(createAbility('snap_shot_t1'), createAbility('shield_t1'));
  state.hero.abilities[0].current = 4;
  state.hero.abilities[2].current = 7;
  state.hero.bountyHealPct = 35;
  state.hero.shield = 80;
  state.hero.status.guardHits = 2;
  state.hero.status.guard = 0.35;
  state.hero.status.guardSource = 'guard_t1';
  state.hero.status.strength = 0.55;
  state.hero.status.strengthSource = 'strength_t2';
  state.gold = 65;
  state.goldEarnedThisEncounter = 12;
  const hunter = state.enemies[1];
  hunter.abilities = [createAbility('shield_t3'), createAbility('bleed_t1')];
  hunter.abilities[0].current = 3;
  hunter.abilities[1].current = 15;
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
  assert.equal(state.hero.status.guard, 0.35);
  assert.equal(state.hero.status.strength, 0.55);
  assert.equal(state.gold, 65);
  assert.equal(state.goldEarnedThisEncounter, 12);
  assert.equal(state.targetEnemyId, hunter.id);
  assert.equal(state.hero.abilities[0].current, 4);
  assert.equal(state.hero.abilities[2].current, 7);
  const restored = state.enemies[1];
  assert.equal(restored.abilities[0].current, 3);
  assert.equal(restored.abilities[1].current, 15);
  restored.hp = restored.maxHp = 500;
  state.board = Array.from({ length: 7 }, (_, r) =>
    Array.from({ length: 8 }, (_, c) => (['skull', 'gold', 'cactus', 'star', 'tonic', 'dynamite'] as const)[(r * 3 + c * 2) % 6]));
  await state.hero.abilities[0].execute();
  assert.equal(state.enemies[0].hp, state.enemies[0].maxHp - 8, 'first target takes 5.4 blast -> 8 with restored 55% Strength');
  assert.equal(restored.hp, 500 - 8, 'Strength applies to all targets of the same attack');
  clearDuelEffects();
  assert.equal(state.hero.shield, 0);
  assert.equal(state.hero.status.strength, 0);
  assert.equal(restored.shield, 0);
  startEncounter(67);
  assert.equal(state.hero.shield, 0);
});

test('bounty drafts preserve the exact offer order and working reward effects', () => {
  state.phase = 'bounty_draft';
  state.isBusy = true;
  state.enemies[0].hp = 0;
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
  const ids = ['snap_shot_t1', 'shield_t1', 'strength_t1'];
  state.pendingPowers = ids.map(createAbility);
  state.gold = 80;
  state.powerDraftRerolls = 1;
  reload();
  assert.equal(state.phase, 'power_draft');
  assert.deepEqual(state.pendingPowers.map(p => p.id), ids);
  assert.equal(state.gold, 80);
  assert.equal(state.powerDraftRerolls, 1);
  await state.pendingPowers[1].execute();
  assert.equal(state.hero.shield, Math.round(180 * 0.05));
  assert.equal(state.hero.status.guard, 0);
});

test('schema v2 saves, legacy boost/shotgun IDs, corrupt or incompatible checkpoints are rejected intact', () => {
  const raw = encodeCheckpoint(state);
  const saved = JSON.parse(raw);
  assert.equal(saved.version, 4);
  for (const invalid of [
    '{', 'null', '{}',
    JSON.stringify({ ...saved, version: 2, hero: { ...saved.hero, boostedCards: [], powerBonuses: {} } }),
    JSON.stringify({ ...saved, version: 999 }),
    JSON.stringify({ ...saved, board: [] }),
    JSON.stringify({ ...saved, enemies: [] }),
    JSON.stringify({ ...saved, phase: 'bounty_draft' }),
    JSON.stringify({ ...saved, hero: { ...saved.hero, hp: -1 } }),
    JSON.stringify({ ...saved, hero: { ...saved.hero, abilities: [{ id: 'sawed_off', current: 0 }] } }),
    JSON.stringify({ ...saved, hero: { ...saved.hero, abilities: [{ id: 'firecracker_boost_atk', current: 0 }] } }),
    JSON.stringify({ ...saved, hero: { ...saved.hero, abilities: [{ id: 'fan_hammer_gold_focus', current: 0 }] } }),
    JSON.stringify({ ...saved, hero: { ...saved.hero, abilities: [{ id: 'unknown', current: 0 }] } }),
  ]) {
    assert.equal(decodeCheckpoint(invalid), null);
  }
  assert.equal(encodeCheckpoint(state), raw);
});

test('v4 debuffs validate against opposing power and normalize previously uncapped Weak', async () => {
  startEncounter(25);
  state.hero.abilityMult = 6;
  await createAbility('weak_t3').execute();
  const saved = JSON.parse(encodeCheckpoint(state));
  const status = saved.enemies[0].status;
  assert.equal(status.weakFraction, 1);
  status.weakFraction = 3;
  assert.equal(decodeCheckpoint(JSON.stringify(saved))?.enemies[0].status.weakFraction, 1);
  status.weakFraction = 2.5;
  assert.equal(decodeCheckpoint(JSON.stringify(saved)), null);
  startEncounter(100);
  state.hero.abilityMult = 21;
  await createAbility('bleed_t3').execute();
  reload();
  assert.equal(state.enemies[0].status.bleedFraction, 8.4);
});
