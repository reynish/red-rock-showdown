import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility } from '../src/data/abilities';
import { BOUNTY_REWARDS } from '../src/data/bounties';
import {
  attemptSwap,
  chooseBounty,
  choosePower,
  fireReadyAbilities,
  playAgain,
  resetGame,
  restoreGame,
  startEncounter,
  startNewGame,
} from '../src/engine/combat';
import { decodeCheckpoint } from '../src/engine/checkpoint';
import { loadHighScores } from '../src/engine/scores';
import { applyDuelBoost, createPowerBonuses, state } from '../src/engine/state';
import { initSettings } from '../src/ui/settings';
import { COLS, ROWS, TILE_TYPES, type TileType } from '../src/types';

const RUN_KEY = 'deadeye_current_run';
let storage: Map<string, string>;
let runWrites: number;

test.beforeEach(() => {
  let seed = 42;
  test.mock.method(Math, 'random', () => (seed = seed * 16807 % 2147483647) / 2147483647);
  storage = new Map();
  runWrites = 0;
  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    value: {
      localStorage: {
        getItem: (key: string) => storage.get(key) ?? null,
        setItem: (key: string, value: string) => {
          if (key === RUN_KEY) runWrites++;
          storage.set(key, value);
        },
        removeItem: (key: string) => storage.delete(key),
      },
    },
  });
  state.instantMode = true;
  state.speedMult = 1;
  state.maxLevelCap = null;
  state.bestEncounter = 1;
});

test.afterEach(() => {
  test.mock.restoreAll();
  Reflect.deleteProperty(globalThis, 'window');
  Reflect.deleteProperty(globalThis, 'document');
});

function calmBoard(): TileType[][] {
  return Array.from({ length: ROWS }, (_, r) =>
    Array.from({ length: COLS }, (_, c) => TILE_TYPES[(r + c) % TILE_TYPES.length]));
}

test('boot, swap validation, awaited enemy turn and mid-resolution checkpoint boundary through real entry points', async () => {
  assert.equal(restoreGame(), false);
  startNewGame();
  assert.equal(runWrites, 1);
  const opening = decodeCheckpoint(storage.get(RUN_KEY)!);
  assert.ok(opening);
  assert.equal(opening.encounter, 1);
  assert.equal(opening.phase, 'combat');
  assert.equal(opening.turn, 'player');

  state.board = calmBoard();
  const settledSave = storage.get(RUN_KEY);
  const writesBeforeInvalid = runWrites;
  const boardBefore = structuredClone(state.board);
  const invalid = attemptSwap(0, 0, 0, 1);
  assert.equal(state.isBusy, true);
  await attemptSwap(0, 2, 0, 3);
  await invalid;
  assert.deepEqual(state.board, boardBefore);
  assert.equal(state.turn, 'player');
  assert.equal(state.ap, 1);
  assert.equal(runWrites, writesBeforeInvalid);
  assert.equal(storage.get(RUN_KEY), settledSave);

  state.board = calmBoard();
  state.board[0].splice(0, 4, 'skull', 'skull', 'star', 'skull');
  state.enemies[0].hp = state.enemies[0].maxHp = 5000;
  const beforeSwapSave = storage.get(RUN_KEY);
  const writesBeforeTurn = runWrites;
  const turn = attemptSwap(0, 2, 0, 3);
  assert.equal(state.isBusy, true);
  assert.equal(storage.get(RUN_KEY), beforeSwapSave, 'mid-resolution reload stays on the last settled turn');
  await turn;
  assert.equal(state.turn, 'player');
  assert.equal(state.isBusy, false);
  assert.equal(runWrites, writesBeforeTurn + 1, 'player plus awaited enemy response writes one settled checkpoint');
  assert.ok(state.enemies[0].hp < 5000);
});

test('draft routing, constrained power replacement, stage crossing and cap clear replay through real entry points', async () => {
  startNewGame();
  startEncounter(4);
  state.hero.hp = 1;
  state.enemies.forEach((enemy, index) => { enemy.hp = index === 0 ? 1 : 0; });
  state.hero.abilities[0].current = state.hero.abilities[0].max;
  await fireReadyAbilities();
  assert.equal(state.phase, 'bounty_draft');

  state.pendingBounties = [BOUNTY_REWARDS[1], BOUNTY_REWARDS[0], BOUNTY_REWARDS[2]];
  chooseBounty(0);
  assert.equal(state.encounter, 5);
  assert.equal(state.hero.maxHp, 210);
  assert.equal(state.hero.hp, 1 + Math.round(210 * 0.15));

  state.hero.powerBonuses.gold = 0.22;
  applyDuelBoost(createAbility('dust_cloak_boost_maxHp'));
  state.hero.abilities = ['snap_shot', 'dust_cloak'].map(createAbility);
  state.hero.abilities[0].current = state.hero.abilities[0].max;
  state.enemies.forEach(enemy => { enemy.hp = 0; });
  await fireReadyAbilities();
  assert.equal(state.phase, 'power_draft');
  assert.deepEqual(state.hero.powerBonuses, createPowerBonuses());
  assert.equal(state.hero.provisionalHp, 0);

  state.pendingPowers = [createAbility('snap_shot_star'), createAbility('sawed_off'), createAbility('spur_jab')];
  const offers = state.pendingPowers.map(card => card.id);
  choosePower(0, 1);
  assert.equal(state.phase, 'power_draft');
  assert.deepEqual(state.pendingPowers.map(card => card.id), offers);
  choosePower(0);
  assert.equal(state.encounter, 6);
  assert.equal(state.stage, 2);
  assert.deepEqual(state.hero.abilities.map(card => card.id), ['snap_shot_star', 'dust_cloak']);

  state.maxLevelCap = 6;
  state.enemies.forEach(enemy => { enemy.hp = 0; });
  state.phase = 'combat';
  state.hero.abilities[0].current = state.hero.abilities[0].max;
  await fireReadyAbilities();
  assert.equal(state.phase, 'victory');
  assert.equal(storage.has(RUN_KEY), false);
  assert.deepEqual(loadHighScores(), []);

  const best = state.bestEncounter;
  playAgain();
  assert.equal(state.encounter, 1);
  assert.equal(state.phase, 'combat');
  assert.equal(state.maxLevelCap, 6);
  assert.equal(state.bestEncounter, best);
  assert.deepEqual(state.hero.abilities.map(card => card.id), ['snap_shot']);
});

test('uncapped defeat records one score and settings confirmation resets without scoring', async () => {
  startNewGame();
  startEncounter(8);
  state.maxLevelCap = null;
  state.speedMult = 2;
  state.enemies.forEach(enemy => { enemy.hp = 500; });
  state.hero.hp = 1;
  const enemyShot = createAbility('snap_shot');
  enemyShot.current = enemyShot.max;
  state.enemies[0].abilities = [enemyShot];
  state.turn = 'enemy';
  await fireReadyAbilities();
  assert.equal(state.phase, 'defeat');
  assert.equal(storage.has(RUN_KEY), false);
  assert.deepEqual(loadHighScores().map(score => score.level), [8]);

  playAgain();
  assert.equal(state.encounter, 1);
  assert.equal(state.speedMult, 2);
  assert.deepEqual(loadHighScores().map(score => score.level), [8]);

  const listeners = new Map<string, () => void>();
  const status = { textContent: '' };
  const dialog = Object.assign(new EventTarget(), {
    returnValue: '', setAttribute() {}, showModal() {}, remove() {},
  });
  let prompts = 0;
  const content = {
    innerHTML: '',
    parentElement: { scrollTop: 0, setAttribute() {} },
    querySelector: (sel: string) => {
      if (sel === '#btn-restart') return { addEventListener: (_: string, fn: () => void) => listeners.set('restart', fn) };
      if (sel === '#reset-status') return status;
      if (sel === 'h2') return null;
      return { addEventListener() {}, focus() {} };
    },
    querySelectorAll: () => [],
    append: () => { prompts++; },
  };
  Object.defineProperty(globalThis, 'document', {
    configurable: true,
    value: {
      getElementById: (id: string) => {
        if (id === 'btn-settings') return { addEventListener: (_: string, fn: () => void) => listeners.set('settings', fn) };
        if (id === 'modal-content') return content;
        if (id === 'modal-overlay') return { classList: { add() {}, remove() {} }, onclick: null, onkeydown: null };
        return null;
      },
      querySelectorAll: () => [],
      createElement: () => dialog,
      activeElement: null,
    },
  });

  startEncounter(8);
  initSettings(resetGame);
  listeners.get('settings')!();
  state.isBusy = true;
  listeners.get('restart')!();
  assert.equal(prompts, 0);
  assert.equal(status.textContent, 'Try again when your turn starts.');

  state.isBusy = false;
  listeners.get('restart')!();
  assert.equal(prompts, 1);
  dialog.returnValue = 'cancel';
  dialog.dispatchEvent(new Event('close'));
  assert.equal(state.encounter, 8);

  listeners.get('restart')!();
  dialog.returnValue = 'reset';
  dialog.dispatchEvent(new Event('close'));
  assert.equal(state.encounter, 1);
  assert.equal(state.hero.lv, 1);
  assert.equal(state.bestEncounter, 8);
  assert.deepEqual(loadHighScores().map(score => score.level), [8]);
});
