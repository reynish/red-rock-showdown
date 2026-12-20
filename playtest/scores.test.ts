import { GAME_VERSION } from '../src/version';
import assert from 'node:assert/strict';
import test from 'node:test';
import { attemptSwap, startEncounter, startNewGame } from '../src/engine/combat';
import { loadHighScores, recordHighScore } from '../src/engine/scores';
import { saveBestEncounter, state } from '../src/engine/state';

const storage = new Map<string, string>();
const key = 'deadeye_high_scores';
const date = '2026-09-10T11:12:13.000Z';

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
  state.maxLevelCap = null;
  startNewGame();
});

test.afterEach(() => {
  test.mock.restoreAll();
  Reflect.deleteProperty(globalThis, 'window');
});

async function finishDuel(level: number, win: boolean) {
  startEncounter(level);
  if (win) {
    state.enemies.forEach((enemy, i) => { enemy.hp = i === 0 ? 1 : 0; });
  } else {
    state.hero.hp = 0;
  }
  state.board[0].splice(0, 4, 'skull', 'skull', 'star', 'skull');
  await attemptSwap(0, 2, 0, 3);
}

test('defeat and campaign victory each save the level reached and end date across restarts', async t => {
  t.mock.timers.enable({ apis: ['Date'], now: Date.parse(date) });
  await finishDuel(8, false);
  assert.equal(state.phase, 'defeat');
  startNewGame();
  assert.deepEqual(loadHighScores(), [{ level: 8, date, gameVersion: GAME_VERSION }]);
  t.mock.timers.tick(86400000);
  await finishDuel(100, true);
  assert.equal(state.phase, 'victory');
  startNewGame();
  assert.deepEqual(loadHighScores(), [
    { level: 100, gameVersion: GAME_VERSION, date: '2026-09-11T11:12:13.000Z' },
    { level: 8, date, gameVersion: GAME_VERSION },
  ]);
});

test('restarts, reward drafts and capped runs do not count as previous scores', async () => {
  startEncounter(19);
  startNewGame();
  await finishDuel(5, true);
  assert.equal(state.phase, 'power_draft');
  startNewGame();
  state.maxLevelCap = 15;
  await finishDuel(15, true);
  assert.equal(state.phase, 'victory');
  startNewGame();
  await finishDuel(4, false);
  assert.equal(state.phase, 'defeat');
  assert.deepEqual(loadHighScores(), []);
});

test('stores ten highest levels, including repeat scores with the newest first', t => {
  t.mock.timers.enable({ apis: ['Date'], now: Date.parse(date) });
  for (const level of [2, 10, 8, 9, 5, 4, 1, 6, 7, 3]) recordHighScore(level);
  t.mock.timers.tick(1000);
  recordHighScore(8);
  recordHighScore(1);
  const scores = loadHighScores();
  assert.deepEqual(scores.map(score => score.level), [10, 9, 8, 8, 7, 6, 5, 4, 3, 2]);
  assert.equal(scores[2].date, '2026-09-10T11:12:14.000Z');
  assert.equal(scores[3].date, date);
  assert.deepEqual(JSON.parse(storage.get(key)!), scores);
});

test('invalid records are skipped, and unavailable storage does not prevent finishing', async () => {
  storage.set(key, '{');
  assert.deepEqual(loadHighScores(), []);
  storage.set(key, JSON.stringify([null, { level: 101, date }, { level: 4, date: 'bad' }, { level: 3, date }]));
  assert.deepEqual(loadHighScores(), [{ level: 3, date, gameVersion: 'unknown' }]);
  Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } });
  await finishDuel(8, false);
  assert.equal(state.phase, 'defeat');
  assert.deepEqual(loadHighScores(), []);
});

test('saving a new score preserves earlier releases and leaves missing or malformed origins unknown', () => {
  storage.set(key, JSON.stringify([
    { level: 40, date, gameVersion: '0.1.123' },
    { level: 30, date },
    { level: 25, date, gameVersion: '<img onerror=alert(1)>' },
  ]));
  recordHighScore(20);
  assert.deepEqual(loadHighScores().map(score => score.gameVersion), ['0.1.123', 'unknown', 'unknown', GAME_VERSION]);
  assert.deepEqual(JSON.parse(storage.get(key)!), loadHighScores());
});

test('BEST only acquires a new origin on an improvement', () => {
  const origin = 'deadeye_best_level_origin';
  state.bestEncounter = 40;
  saveBestEncounter(40);
  assert.equal(storage.has(origin), false);
  const previous = JSON.stringify({ level: 40, gameVersion: '0.1.42' });
  storage.set(origin, previous);
  saveBestEncounter(25);
  assert.equal(storage.get(origin), previous);
  saveBestEncounter(41);
  assert.deepEqual(JSON.parse(storage.get(origin)!), { level: 41, gameVersion: GAME_VERSION });
});
