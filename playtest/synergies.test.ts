import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility } from '../src/data/abilities';
import { makeEnemy } from '../src/data/enemies';
import { choosePower, startEncounter, startNewGame } from '../src/engine/combat';
import { state } from '../src/engine/state';
import {
  activeSynergy, availableSynergies, beforeAttack, finishPlayerMove,
  recordAttack, resetSynergy, skullAttack, SYNERGIES,
} from '../src/engine/synergies';

test('one choice per qualifying draft, retained between fights and removed with the pair', () => {
  startNewGame();
  const cards = ['spur_jab', 'sawed_off', 'firecracker'].map(createAbility);
  assert.equal(availableSynergies(cards.slice(1)).length, 0);
  assert.equal(availableSynergies(cards.slice(0, 2)).length, 5);
  assert.equal(availableSynergies(cards).length, 10);
  state.hero.abilities = cards.slice(0, 2);
  state.phase = 'power_draft';
  state.pendingPowers = [cards[2]];
  choosePower(0, undefined, choices => choices[9]);
  assert.equal(activeSynergy, SYNERGIES[9]);
  startEncounter(13);
  assert.equal(activeSynergy, SYNERGIES[9]);
  state.phase = 'power_draft';
  state.pendingPowers = [createAbility('deadeye')];
  choosePower(0, 0);
  assert.equal(activeSynergy, undefined);
});

for (const choice of SYNERGIES) for (const starFirst of [true, false]) {
  test(choice.name + (starFirst ? ' star first' : ' partner first'), async () => {
    state.instantMode = true;
    startNewGame();
    resetSynergy(choice);
    state.hero.hp = 50;
    state.enemies = Array.from({ length: 3 }, () => makeEnemy('hunter', 13));
    const enemies = state.enemies;
    const hp = () => enemies.reduce((sum, e) => sum + e.hp, 0);
    enemies.forEach(e => e.abilities.forEach(a => a.current = 8));
    if (choice.name === 'Chain Reaction') {
      skullAttack(999);
      skullAttack(999);
    }
    const star = createAbility('spur_jab');
    const partner = createAbility(choice.color === 'tonic' ? 'sawed_off' : 'firecracker');
    const order = starFirst ? [star, partner] : [partner, star];
    if (choice.name === 'Snake Oil') order.push(partner);
    let bonus = 0;
    let free = 0;
    const settle = (extra: boolean) => {
      const initial = hp();
      const next = finishPlayerMove(extra);
      if (next && !extra) free++;
      state.ap = next ? 2 : 1;
      bonus += initial - hp();
    };
    for (const card of order) {
      const before = beforeAttack();
      await card.execute();
      recordAttack(before, card.color);
      settle(state.pendingExtraTurn);
      state.pendingExtraTurn = false;
    }
    if (choice.name === 'Time Bomb' && !starFirst) skullAttack(22);
    settle(false);
    switch (choice.name) {
      case 'Echo Chamber': assert.equal(bonus, 3 * 7); break;
      case 'Mirage': assert.equal(state.hero.hp, 65); break;
      case 'Snake Oil':
      case 'Chain Reaction': assert.equal(free, 1); break;
      case 'Time Thief': assert.ok(enemies.every(e => e.abilities.every(a => a.current === 2))); break;
      case 'Double Trouble': {
        const initial = hp();
        skullAttack(10);
        skullAttack(10);
        assert.equal(initial - hp(), 40);
        break;
      }
      case 'Long Fuse': assert.equal(bonus, 3 * 9); break;
      case 'Borrowed Time': assert.equal(bonus, 6); break;
      case 'Déjà Boom': assert.equal(bonus, 22); break;
      case 'Time Bomb': assert.equal(bonus, 9); break;
    }
    const after = hp();
    assert.equal(finishPlayerMove(false), false);
    assert.equal(hp(), after);
  });
}

test('all ten choices activate through a level 10 draft and real board swaps', async () => {
  const { attemptSwap } = await import('../src/engine/combat');
  const { findAllValidMoves } = await import('../src/engine/board');
  const synergies = await import('../src/engine/synergies');
  // Repeatable board generation and refills. Restore the RNG even on assertion failure.
  const random = Math.random;
  let seed = 73;
  Math.random = () => ((seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 2 ** 32);
  try {
    for (const choice of SYNERGIES) {
      for (const starFirst of [true, false]) {
        state.instantMode = true;
        startNewGame();
        startEncounter(10);
        const partner = choice.color === 'tonic' ? 'sawed_off' : 'firecracker';
        state.hero.abilities.push(createAbility(starFirst ? 'spur_jab' : partner));
        state.pendingPowers = [createAbility(starFirst ? partner : 'spur_jab')];
        state.phase = 'power_draft';
        choosePower(0, undefined, options => {
          assert.ok(options.includes(choice));
          return choice;
        });
        assert.equal(state.encounter, 11);
        state.enemies = Array.from({ length: 3 }, () => makeEnemy('hunter', 13));
        for (const [i, enemy] of state.enemies.entries()) {
          enemy.hp = enemy.maxHp = choice.name === 'Chain Reaction' && i < 2 ? 1 : 5000;
          enemy.abilities.forEach(a => a.current = 7);
        }
        state.hero.hp = 90;
        for (let turn = 0; turn < 15 && !synergies.synergyTriggers; turn++) {
          // Guarantee the opening pair, then feed the meters without forcing extra turns.
          for (const a of state.hero.abilities) {
            if (!turn || a.color === 'tonic' || a.color === 'gold') a.current = a.max;
          }
          const moves = findAllValidMoves();
          const m = moves.find(x => !x.res.hasExtraTurn) ?? moves[0];
          await attemptSwap(m.r1, m.c1, m.r2, m.c2);
        }
        assert.equal(synergies.synergyTriggers, 1, choice.name + ' star first: ' + starFirst);
      }
    }
  } finally {
    Math.random = random;
  }
});
