import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility } from '../src/data/abilities';
import { PLAYTEST_BUILD_ORDER } from '../src/data/playtest-builds';
import { tickRegen } from '../src/engine/actions';
import { encodeCheckpoint } from '../src/engine/checkpoint';
import { exitPlaytest, fireReadyAbilities, resetGame, startNewGame, startPlaytest } from '../src/engine/combat';
import { onCombatEffect } from '../src/engine/effects';
import { draw, installRandom } from '../src/engine/random';
import { transitionRun } from '../src/engine/run';
import { clearDuelEffects, state } from '../src/engine/state';

const setup = { build: 'gunslinger', tier: 2, seed: 30030, kind: 'pack' } as const;

test.beforeEach(() => {
  state.instantMode = true;
  startNewGame();
  assert.ok(startPlaytest(setup));
});
test.afterEach(exitPlaytest);

test('same board, stats and opponents across trios, retries and end screens without campaign writes', async () => {
  exitPlaytest();
  const normal = encodeCheckpoint(state);
  const best = state.bestEncounter;
  const restore = installRandom(() => 0.12345);
  try {
    for (const kind of ['short', 'pack', 'boss'] as const) {
      let snapshot;
      for (const build of PLAYTEST_BUILD_ORDER) {
        assert.ok(startPlaytest({ ...setup, build, kind }));
        const { hero, board, enemies } = state;
        assert.equal(hero.atk, 18);
        assert.equal(hero.hp, 180);
        assert.equal(new Set(hero.abilities.map(c => c.color)).size, 3);
        assert.ok(hero.abilities.every(c => c.tier === 2 && !c.current));
        const view = JSON.stringify({ board, enemies });
        snapshot ??= view;
        assert.equal(view, snapshot);
        resetGame();
        assert.ok(state.playtest);
        assert.equal(transitionRun(state, { type: 'REQUEST_RESET' }).kind, 'ignored');
        hero.shield = 12;
        hero.abilities = [createAbility('dynamite_t3')];
        hero.abilities[0].current = 16;
        enemies.forEach(e => { e.hp = 1; });
        await fireReadyAbilities();
        assert.equal(state.phase, 'victory');
        assert.equal(hero.shield, 0);
        assert.equal(state.bestEncounter, best);
        assert.equal(state.pendingPowers.length, 0);
      }
    }
    exitPlaytest();
    assert.equal(draw('board'), 0.12345);
    assert.equal(encodeCheckpoint(state), normal);
  } finally { restore(); }
});

test('Skull Explosion always hits, consumes only available skulls up to cap and never adds skull shots', async () => {
  for (const tier of [1, 2, 3]) {
    for (let count = 0; count <= tier + 2; count++) {
      const foe = state.enemies[0];
      foe.hp = 200;
      state.hero.atk = 20;
      state.board.forEach(row => row.fill('gold'));
      state.board[0].fill('skull', 0, count);
      const events: number[] = [];
      const off = onCombatEffect(e => { if (e.type === 'detonate') events.push(e.skulls); });
      await createAbility('skull_explosion_t' + tier).execute();
      off();
      const used = Math.min(count, tier + 1);
      assert.deepEqual(events, [used]);
      assert.equal(foe.hp, 200 - 4 * (tier + 1 + used));
      assert.equal(state.gold, 0);
    }
  }
});

test('Chain Reaction redraws among survivors with repeats, stops on wipe and applies Strength to the full attack', async () => {
  const [a,b,c] = state.enemies;
  state.hero.atk = 20;
  a.hp = 1;
  b.hp = 1;
  c.hp = 100;
  const draws = [0.4, 0, 0.8, 0.2, 0];
  const restore = installRandom(source => {
    assert.equal(source, 'chain');
    return draws.shift()!;
  });
  const targets: string[] = [];
  const off = onCombatEffect(e => { if (e.type === 'damage') targets.push(e.targetId); });
  try {
    await createAbility('strength_t1').execute();
    await createAbility('chain_reaction_t3').execute();
    assert.deepEqual(targets, [b.id, a.id, c.id, c.id]);
    assert.equal(c.hp, 68);
    assert.equal(state.hero.status.strength, 0);
    c.hp = 1;
    await createAbility('chain_reaction_t3').execute();
    assert.equal(targets.length, 5);
    assert.equal(draws.length, 0);
  } finally { off(); restore(); }
});

test('Deadeye bypasses stacked shield, High Noon checks strictly below half before damage', async () => {
  const foe = state.enemies[0];
  foe.hp = foe.maxHp = 200;
  state.hero.atk = 60;
  const shield = createAbility('shield_t3');
  await shield.execute({ caster: foe });
  await shield.execute({ caster: foe });
  await createAbility('deadeye_t3').execute();
  assert.equal(foe.hp, 128);
  assert.equal(foe.shield, 48);
  foe.hp = 100;
  const noon = createAbility('high_noon_t2');
  await noon.execute();
  assert.equal(foe.hp, 88);
  await noon.execute();
  assert.equal(foe.hp, 0);
});

test('Regeneration heals only on own turns, refreshes, caps and expires on cleanup', async () => {
  const hero = state.hero;
  hero.hp = 150;
  const regen = createAbility('regeneration_t2');
  await regen.execute();
  tickRegen('enemy');
  assert.equal(hero.hp, 150);
  tickRegen('player');
  assert.equal(hero.hp, 159);
  await regen.execute();
  assert.equal(hero.status.regenTurns, 3);
  for (let i = 0; i < 3; i++) tickRegen('player');
  assert.equal(hero.hp, 180);
  assert.equal(hero.status.regenTurns, 0);
  await regen.execute();
  clearDuelEffects();
  assert.equal(hero.status.regenSource, null);
  assert.equal(hero.status.regenTurns, 0);
});
