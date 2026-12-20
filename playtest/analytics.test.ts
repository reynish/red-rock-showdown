import { GAME_VERSION } from '../src/version';
import assert from 'node:assert/strict';
import test from 'node:test';
import { fireReadyAbilities, startEncounter, startNewGame } from '../src/engine/combat';
import { state } from '../src/engine/state';
import { initWebAnalytics, reportGameOpen, reportRunEnd } from '../src/ui/analytics';

type Page = Parameters<typeof initWebAnalytics>[0];

function fixture() {
  // This document never creates a real script or connects to Google.
  const scripts: { src: string }[] = [];
  const queue: unknown[] = [];
  const browser: Page = {
    location: new URL('https://reynish.github.io/red-rock-showdown/') as unknown as Location,
    navigator: { webdriver: false, userAgent: 'Browser' } as Navigator,
    document: {
      querySelector: (selector: string) => scripts.find(script => selector.includes(script.src)),
      createElement: () => ({}),
      head: { appendChild: (script: { src: string }) => scripts.push(script) },
    } as unknown as Document,
    dataLayer: queue,
  };
  return { browser, scripts, queue };
}

test('only the production web game initializes the existing GTM container', () => {
  const { browser, scripts, queue } = fixture();
  initWebAnalytics(browser, false);
  for (const change of [
    { location: new URL('http://localhost:4173/red-rock-showdown/') },
    { location: new URL('https://reynish.github.io/another-game/') },
    { location: new URL('file:///red-rock-showdown/index.html') },
    { navigator: { webdriver: true } },
    { Capacitor: { isNativePlatform: () => true } },
    { cordova: {} }, { ReactNativeWebView: {} }, { electron: {} },
  ]) {
    initWebAnalytics({ ...browser, ...change } as Page, true);
    reportGameOpen(state, false);
    reportRunEnd({ ...state, phase: 'defeat' });
  }
  assert.equal(scripts.length, 0);
  assert.equal(queue.length, 0);
  initWebAnalytics(browser, true);
  initWebAnalytics(browser, true);
  assert.equal(scripts.length, 1);
  assert.equal(scripts[0].src, 'https://www.googletagmanager.com/gtm.js?id=GTM-TRRKX62P');
  assert.equal(queue.length, 1);
});

test('one score per terminal run, including separate deaths and wins at 100', async () => {
  const { browser, queue, scripts } = fixture();
  scripts.push({ src: 'https://www.googletagmanager.com/gtm.js?id=GTM-TRRKX62P' });
  initWebAnalytics(browser, true);
  state.bestEncounter = 100;
  for (const [level, lost] of [[4, false], [5, false], [8, true], [8, true], [100, true], [100, false]] as const) {
    startNewGame();
    startEncounter(level);
    state.hero.hp = lost ? 0 : 180;
    state.enemies.forEach(enemy => enemy.hp = 1);
    state.hero.abilities[0].current = state.hero.abilities[0].max;
    state.hero.abilities[0].execute = async () => { state.enemies.forEach(enemy => enemy.hp = 0); };
    const before = queue.length;
    await fireReadyAbilities();
    const expected = before + Number(lost || level === 100);
    assert.equal(queue.length, expected, 'the combat transition must publish the event');
    reportRunEnd(state);
    assert.equal(queue.length, expected, 'repeat notifications must not duplicate it');
  }
  assert.deepEqual(queue.map(entry => Array.from(entry as IArguments)), [
    ['event', 'post_score', { send_to: 'G-80ZRS73GD6', game_version: GAME_VERSION, score: 8, run_outcome: 'defeat' }],
    ['event', 'post_score', { send_to: 'G-80ZRS73GD6', game_version: GAME_VERSION, score: 8, run_outcome: 'defeat' }],
    ['event', 'post_score', { send_to: 'G-80ZRS73GD6', game_version: GAME_VERSION, score: 100, run_outcome: 'defeat' }],
    ['event', 'post_score', { send_to: 'G-80ZRS73GD6', game_version: GAME_VERSION, score: 100, run_outcome: 'victory' }],
  ]);
});

test('suppress playtest outcomes and tolerate a blocked or broken tag', () => {
  const { browser, queue } = fixture();
  initWebAnalytics(browser, true);
  startNewGame();
  reportRunEnd({ ...state, phase: 'defeat', instantMode: true });
  reportRunEnd({ ...state, phase: 'victory', encounter: 15, maxLevelCap: 15 });
  reportRunEnd({ ...state, phase: 'defeat', maxLevelCap: 100 });
  assert.equal(queue.length, 1);
  queue.push = () => { throw new Error('blocked'); };
  assert.doesNotThrow(() => reportRunEnd({ ...state, phase: 'defeat' }));
  const blocked = fixture().browser;
  blocked.document.createElement = () => { throw new Error('blocked'); };
  assert.doesNotThrow(() => initWebAnalytics(blocked, true));
});

test('gameplay and score events distinguish current release from stored high score without raw records', () => {
  const { browser, queue } = fixture();
  initWebAnalytics(browser, true);
  const score = { level: 80, gameVersion: '0.1.42', date: '2026-01-10' };
  Object.defineProperty(globalThis, 'window', { configurable: true, value: {
    localStorage: { getItem: () => JSON.stringify([score]) },
  } });
  try {
    const run = { ...state, hero: { ...state.hero }, instantMode: false, maxLevelCap: null, encounter: 12 };
    reportGameOpen({ ...run, instantMode: true }, true);
    reportGameOpen({ ...run, maxLevelCap: 15 }, false);
    reportGameOpen(run, true);
    score.gameVersion = '';
    reportRunEnd({ ...run, phase: 'defeat' });
    const common = { send_to: 'G-80ZRS73GD6', game_version: GAME_VERSION, high_score: 80 };
    assert.deepEqual(queue.slice(1).map(entry => Array.from(entry as IArguments)), [
      ['event', 'game_open', { ...common, run_start: 'resumed', high_score_game_version: '0.1.42' }],
      ['event', 'post_score', { ...common, score: 12, run_outcome: 'defeat', high_score_game_version: 'unknown' }],
    ]);
  } finally {
    Reflect.deleteProperty(globalThis, 'window');
  }
});
