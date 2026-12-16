import assert from 'node:assert/strict';
import test from 'node:test';
import { BOUNTY_REWARDS, rollBountyChoices } from '../src/data/bounties';
import { chooseBounty, startNewGame } from '../src/engine/combat';
import { state } from '../src/engine/state';

function pick(id: string) {
  state.phase = 'bounty_draft';
  state.pendingBounties = BOUNTY_REWARDS.filter((reward) => reward.id === id);
  assert.equal(state.pendingBounties.length, 1);
  chooseBounty(0);
  assert.equal(state.phase, 'combat');
}

test('bounties stack independently and heal using updated stats', () => {
  startNewGame();
  const h = state.hero;
  h.hp = 1;
  pick('iron_constitution');
  assert.equal(h.hp, 64);
  pick('iron_constitution');
  assert.equal(h.hp, 136);
  pick('saloon_tonic');
  assert.equal(h.hp, 220);
  pick('saloon_tonic');
  assert.equal(h.hp, 240);
  for (const id of ['iron_sights', 'hollow_points']) {
    pick(id);
    pick(id);
  }
  assert.deepEqual([h.hp, h.maxHp, h.atk, h.bountyHealPct, h.abilityMult], [240, 240, 26, 40, 1.5]);
  startNewGame();
  assert.equal(state.hero.bountyHealPct, 30);
});

test('capped healing leaves three distinct usable choices', () => {
  startNewGame();
  assert.equal(BOUNTY_REWARDS.length, 4);
  assert.equal(new Set(rollBountyChoices().map((r) => r.id)).size, 3);
  state.hero.bountyHealPct = 95;
  pick('saloon_tonic');
  assert.equal(state.hero.bountyHealPct, 100);
  assert.equal(state.hero.abilities[0].max, 6);
  assert.deepEqual(rollBountyChoices().map((r) => r.id).sort(),
    ['hollow_points', 'iron_constitution', 'iron_sights']);
});
