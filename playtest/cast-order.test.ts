import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility } from '../src/data/abilities';
import { fireReadyAbilities, startNewGame } from '../src/engine/combat';
import { state } from '../src/engine/state';

test('Desperado can charge a support in an earlier slot without a second cast', async () => {
  startNewGame();
  state.instantMode = true;
  state.enemies[0].hp = 500;
  const support = createAbility('sawed_off_gold');
  const star = createAbility('desperado_tonic');
  const shot = createAbility('snap_shot');
  state.hero.abilities = [support, star, shot];
  support.current = support.max - 3;
  star.current = star.max;
  shot.current = shot.max - 3;
  await fireReadyAbilities();
  assert.deepEqual(state.hero.abilities.map(a => a.current), [0, 0, 0]);
  assert.equal(state.hero.powerBonuses.gold, 0.10);
  assert.equal(state.hero.powerBonuses.tonic, 0.22);
  assert.equal(state.enemies[0].hp, 500 - Math.round(18 * 2.2 * 1.2) - Math.round(18 * 1.65 * 1.2 * 1.10));
});

test('a lethal first slot still receives and banks simultaneous support', async () => {
  startNewGame();
  state.instantMode = true;
  state.enemies = [state.enemies[0]];
  state.enemies[0].hp = 32;
  const shot = state.hero.abilities[0];
  const support = createAbility('sawed_off_gold');
  state.hero.abilities.push(support);
  shot.current = shot.max;
  support.current = support.max;
  await fireReadyAbilities();
  assert.equal(state.phase, 'bounty_draft');
  assert.equal(state.hero.powerBonuses.gold, 0.10);
  assert.equal(support.current, 0);
});
