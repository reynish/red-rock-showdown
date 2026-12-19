import assert from 'node:assert/strict';
import test from 'node:test';
import { attemptSwap, chooseBounty, choosePower, restoreGame, startEncounter, startNewGame } from '../src/engine/combat';
import { state } from '../src/engine/state';
import { COLS, ROWS, TILE_TYPES } from '../src/types';

const storage = new Map<string, string>();
const runKey = 'deadeye_current_run';

test.beforeEach(() => {
  let seed = 42;
  test.mock.method(Math, 'random', () => (seed = seed * 16807 % 2147483647) / 2147483647);
  storage.clear();
  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    value: { localStorage: {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => storage.set(key, value),
      removeItem: (key: string) => storage.delete(key),
    } },
  });
  state.instantMode = true;
  startNewGame();
});
test.afterEach(() => {
  test.mock.restoreAll();
  Reflect.deleteProperty(globalThis, 'window');
});

test('opening turn survives reload and restart replaces it without resetting BEST', () => {
  startEncounter(6);
  const board = structuredClone(state.board);
  state.board = [];
  state.isBusy = true;
  state.bestEncounter = 12;
  assert.ok(restoreGame());
  assert.deepEqual(state.board, board);
  assert.equal(state.isBusy, false);
  assert.equal(state.bestEncounter, 12);
  startNewGame();
  assert.ok(restoreGame());
  assert.equal(state.encounter, 1);
  assert.equal(state.bestEncounter, 12);
});

test('the next ordinary turn includes the enemy response and no intermediate saves', async t => {
  const writes = t.mock.method(window.localStorage, 'setItem');
  state.board = Array.from({ length: ROWS }, (_, r) =>
    Array.from({ length: COLS }, (_, c) => TILE_TYPES[(r + c) % TILE_TYPES.length]));
  state.board[0].splice(0, 4, 'gold', 'gold', 'star', 'gold');
  state.board[6].splice(0, 4, 'skull', 'skull', 'star', 'skull');
  await attemptSwap(0, 2, 0, 3);
  assert.ok(state.hero.hp < state.hero.maxHp);
  assert.equal(writes.mock.callCount(), 1);
  const hp = state.hero.hp;
  const board = state.board;
  state.hero.hp = 1;
  state.board = [];
  assert.ok(restoreGame());
  assert.deepEqual(state.board, board);
  assert.equal(state.hero.hp, hp);
  assert.equal(state.turn, 'player');
  assert.equal(state.isBusy, false);
});

test('an extra turn replaces the checkpoint only after the board settles', async () => {
  const initial = storage.get(runKey);
  state.board = Array.from({ length: ROWS }, (_, r) =>
    Array.from({ length: COLS }, (_, c) => TILE_TYPES[(r + c) % TILE_TYPES.length]));
  state.board[0].splice(0, 4, 'gold', 'gold', 'star', 'gold');
  state.board[1][2] = 'gold';
  const action = attemptSwap(0, 2, 1, 2);
  assert.equal(storage.get(runKey), initial);
  await action;
  assert.equal(state.ap, 2);
  const board = state.board;
  state.board = [];
  state.ap = 1;
  assert.ok(restoreGame());
  assert.equal(state.ap, 2);
  assert.deepEqual(state.board, board);
  assert.equal(state.turn, 'player');
});

async function clearDuel(level: number) {
  state.hero.lv = level;
  startEncounter(level);
  state.enemies.forEach((enemy, i) => { enemy.hp = i === 0 ? 1 : 0; });
  state.board[0].splice(0, 4, 'skull', 'skull', 'star', 'skull');
  await attemptSwap(0, 2, 0, 3);
}

for (const level of [1, 5]) {
  test(`reload keeps the same level ${level} rewards and saves the next encounter after picking`, async () => {
    await clearDuel(level);
    const offers = () => [...state.pendingBounties, ...state.pendingPowers].map(item => item.id);
    const expected = offers();
    assert.equal(expected.length, 3);
    state.pendingBounties = [];
    state.pendingPowers = [];
    assert.ok(restoreGame());
    assert.deepEqual(offers(), expected);
    if (level === 1) chooseBounty(0);
    else choosePower(0);
    assert.ok(restoreGame());
    assert.equal(state.encounter, level + 1);
    assert.equal(state.phase, 'combat');
    assert.equal(state.isBusy, false);
  });
}

test('victory and defeat remove the run', async () => {
  await clearDuel(100);
  assert.equal(state.phase, 'victory');
  assert.equal(restoreGame(), false);
  startNewGame();
  state.hero.hp = 0;
  state.board[0].splice(0, 4, 'gold', 'gold', 'star', 'gold');
  await attemptSwap(0, 2, 0, 3);
  assert.equal(state.phase, 'defeat');
  assert.equal(restoreGame(), false);
});

test('broken or blocked storage leaves the game playable', () => {
  storage.set(runKey, '{');
  assert.equal(restoreGame(), false);
  Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } });
  startNewGame();
  startEncounter(2);
  assert.equal(restoreGame(), false);
  assert.equal(state.board.length, ROWS);
});
