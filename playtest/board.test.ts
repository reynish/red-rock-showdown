import assert from 'node:assert/strict';
import test from 'node:test';
import { COLS, ROWS, TILE_TYPES } from '../src/types';
import { applyGravityAndRefill, findMatches } from '../src/engine/board';
import { attemptSwap, choosePower, startEncounter, startNewGame } from '../src/engine/combat';
import { state } from '../src/engine/state';

test.beforeEach(() => {
  let seed = 42;
  test.mock.method(Math, 'random', () => (seed = seed * 16807 % 2147483647) / 2147483647);
  state.instantMode = true;
  startNewGame();
  state.board = Array.from({ length: ROWS }, (_, r) =>
    Array.from({ length: COLS }, (_, c) => TILE_TYPES[(r + c) % TILE_TYPES.length]));
});

test('intersecting triples count their center once and grant an extra turn', () => {
  for (const i of [1, 2, 3]) state.board[2][i] = state.board[i][2] = 'star';
  const result = findMatches();
  assert.equal(result.runs.length, 2);
  assert.equal(result.matchedList.length, 5);
  assert.ok(result.hasExtraTurn);
});

test('a nonmatching swap rolls back without spending the turn', async () => {
  const before = structuredClone(state.board);
  await attemptSwap(0, 0, 0, 1);
  assert.deepEqual(state.board, before);
  assert.equal(state.turn, 'player');
  assert.equal(state.ap, 1);
  assert.equal(state.isBusy, false);
});

test('gravity preserves order and refills both gaps', () => {
  state.board[2][0] = state.board[4][0] = null;
  const drops = applyGravityAndRefill();
  assert.deepEqual(state.board.slice(2).map(row => row[0]),
    ['skull', 'dynamite', 'star', 'cactus', 'skull']);
  assert.equal(drops.get('3,0'), 2);
  assert.equal(drops.get('4,0'), 1);
  assert.ok(state.board.flat().every(Boolean));
});

test('a four-match keeps the turn through a refill cascade', async t => {
  state.board[0].splice(0, 4, 'gold', 'gold', 'star', 'gold');
  state.board[1][2] = 'gold';
  state.board[6].splice(0, 4, 'gold', 'gold', 'star', 'gold');
  const draws = [5, 5, 5, 1, 0, 1, 2];
  t.mock.method(Math, 'random', () => (draws.shift() ?? assert.fail('unexpected refill')) / 6);
  await attemptSwap(0, 2, 1, 2);
  assert.equal(draws.length, 0);
  assert.equal(findMatches().matchedList.length, 0);
  assert.equal(state.turn, 'player');
  assert.equal(state.ap, 2);
});

test('clearing level five offers three powers and advances after selection', async () => {
  startEncounter(5);
  state.enemies.forEach((enemy, i) => { enemy.hp = i === 0 ? 1 : 0; });
  state.board[0].splice(0, 4, 'skull', 'skull', 'star', 'skull');
  await attemptSwap(0, 2, 0, 3);
  assert.equal(state.phase, 'power_draft');
  assert.equal(new Set(state.pendingPowers.map(a => a.id)).size, 3);
  const selected = state.pendingPowers[0];
  const slot = selected.color === 'dynamite' ? 0 : 1;
  choosePower(0);
  assert.equal(state.hero.abilities[slot], selected);
  assert.equal(state.encounter, 6);
});
test.afterEach(() => test.mock.restoreAll());
