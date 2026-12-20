import { showPowerDraftModal } from '../src/ui/modals';
import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility, isValidDraftScreen, productivePowerSlots, rollPowerDraftChoices } from '../src/data/abilities';
import {
  attemptSwap,
  bootGame,
  choosePower,
  rerollPowerDraft,
  startEncounter,
  startNewGame,
} from '../src/engine/combat';
import { encodeCheckpoint } from '../src/engine/checkpoint';
import { transitionStage } from '../src/engine/stage';
import { state } from '../src/engine/state';
import { powerRerollPrice, COLS, ROWS, TILE_TYPES, type TileType } from '../src/types';

const RUN_KEY = 'deadeye_current_run';
let storage: Map<string, string>;
let runWrites: number;

function calmBoard(): TileType[][] {
  return Array.from({ length: ROWS }, (_, r) =>
    Array.from({ length: COLS }, (_, c) => TILE_TYPES[(r * 3 + c * 2) % TILE_TYPES.length]));
}

test.beforeEach(() => {
  let seed = 42;
  test.mock.method(Math, 'random', () => (seed = (seed * 16807) % 2147483647) / 2147483647);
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
  startNewGame();
});

test.afterEach(() => {
  test.mock.restoreAll();
  Reflect.deleteProperty(globalThis, 'window');
});

test('gold income counts player matches, cascades and captures up to 25 per encounter and resets next level', async () => {
  startEncounter(1);
  state.board = calmBoard();
  // 3 gold tiles matched by the player.
  state.board[0].splice(0, 4, 'gold', 'gold', 'star', 'gold');
  await attemptSwap(0, 2, 0, 3);
  assert.equal(state.goldEarnedThisEncounter, 3);
  assert.equal(state.gold, 3);

  // Player Red blast captures 4 gold tiles.
  state.turn = 'player';
  state.board = Array.from({ length: ROWS }, () => Array.from({ length: COLS }, () => 'gold' as TileType));
  state.hero.abilities = [createAbility('firecracker')];
  state.hero.abilities[0].current = 7;
  const { fireReadyAbilities } = await import('../src/engine/combat');
  await fireReadyAbilities();
  assert.equal(state.gold, 7);

  // Cap at 25 per encounter: clearing 30 more gold tiles awards only 18 and strands 12.
  state.board = calmBoard();
  for (let r = 0; r < 5; r++) state.board[r].splice(0, 7, 'gold', 'gold', 'star', 'gold', 'gold', 'star', 'gold');
  state.board[5][0] = 'star';
  state.board[5][1] = 'star';
  state.board[5][2] = 'star';
  await attemptSwap(0, 2, 0, 3);
  assert.equal(state.goldEarnedThisEncounter, 25);
  assert.equal(state.gold, 25);

  // Enemy-cleared gold tiles grant zero gold.
  state.turn = 'enemy';
  state.board = calmBoard();
  state.board[0].splice(0, 4, 'gold', 'gold', 'star', 'gold');
  await attemptSwap(0, 2, 0, 3);
  assert.equal(state.gold, 25);

  // Encounter entry resets the per-encounter counter while keeping the wallet.
  startEncounter(2);
  assert.equal(state.goldEarnedThisEncounter, 0);
  assert.equal(state.gold, 25);
});

test('reroll prices escalate 30 -> 50 -> 70 -> 90 -> 90 and reset on the next draft', () => {
  assert.deepEqual([0, 1, 2, 3, 4, 9].map(powerRerollPrice), [30, 50, 70, 90, 90, 90]);
  startEncounter(5);
  state.enemies.forEach(enemy => { enemy.hp = 0; });
  state.phase = 'power_draft';
  state.isBusy = true;
  state.gold = 400;
  state.pendingPowers = rollPowerDraftChoices(state.hero.abilities);

  for (const price of [30, 50, 70, 90, 90]) {
    const before = state.gold;
    const writesBefore = runWrites;
    assert.equal(rerollPowerDraft(), true);
    assert.equal(state.gold, before - price);
    assert.equal(runWrites, writesBefore + 1, 'debit, counter and offers persist in one atomic save');
  }
  assert.equal(state.powerDraftRerolls, 5);
  choosePower(0);
  assert.equal(state.powerDraftRerolls, 0);

  startEncounter(10);
  state.enemies.forEach(enemy => { enemy.hp = 0; });
  state.phase = 'power_draft';
  state.isBusy = true;
  state.pendingPowers = rollPowerDraftChoices(state.hero.abilities);
  const before = state.gold;
  assert.equal(rerollPowerDraft(), true);
  assert.equal(state.gold, before - 30, 'new draft resets price to 30');
});

test('reroll rejects insufficient gold, wrong phase and unchanged screens without charging or saving', () => {
  state.phase = 'combat';
  state.gold = 100;
  const combatSave = encodeCheckpoint(state);
  assert.equal(rerollPowerDraft(), false);
  assert.equal(encodeCheckpoint(state), combatSave);

  state.phase = 'power_draft';
  state.isBusy = true;
  state.encounter = 5;
  state.enemies.forEach(enemy => { enemy.hp = 0; });
  state.pendingPowers = rollPowerDraftChoices(state.hero.abilities);
  state.gold = 29;
  const draftSave = encodeCheckpoint(state);
  const writesBefore = runWrites;
  assert.equal(rerollPowerDraft(), false, '29 gold cannot pay 30');
  assert.equal(encodeCheckpoint(state), draftSave);
  assert.equal(runWrites, writesBefore);

  // Unchanged offer screen is rejected atomically even with plenty of gold.
  state.gold = 100;
  const unchanged = transitionStage(state, {
    type: 'REROLL_POWER',
    rollOffers: (owned) => rollPowerDraftChoices(owned),
  });
  // Force identical offers through the roller to verify the unchanged guard.
  const same = transitionStage(state, {
    type: 'REROLL_POWER',
    rollOffers: () => state.pendingPowers.map(card => createAbility(card.id)),
  });
  assert.equal(same.kind, 'ignored');
  if (same.kind === 'ignored') assert.equal(same.reason, 'unchanged_offers');
  if (unchanged.kind === 'rerolled') {
    assert.notDeepEqual(unchanged.offerIds, unchanged.previousIds);
  }
});

test('reload during a rerolled power draft restores exact offers, wallet and reroll counter', () => {
  startEncounter(5);
  state.enemies.forEach(enemy => { enemy.hp = 0; });
  state.phase = 'power_draft';
  state.isBusy = true;
  state.gold = 95;
  state.pendingPowers = rollPowerDraftChoices(state.hero.abilities);
  assert.equal(rerollPowerDraft(), true);
  assert.equal(state.gold, 65);
  assert.equal(state.powerDraftRerolls, 1);
  const expectedIds = state.pendingPowers.map(card => card.id);
  const saved = storage.get(RUN_KEY);
  assert.ok(saved);

  state.pendingPowers = [];
  state.gold = 0;
  state.powerDraftRerolls = 0;
  assert.equal(bootGame(), true);
  assert.equal(state.phase, 'power_draft');
  assert.deepEqual(state.pendingPowers.map(card => card.id), expectedIds);
  assert.equal(state.gold, 65);
  assert.equal(state.powerDraftRerolls, 1);
  assert.equal(encodeCheckpoint(state), saved);
});

test('productive offer filtering checks the post-pick tray, same-colour swaps and boost-only utility', () => {
  // Support-only card targeting Green is productive only while a Green direct card survives the pick.
  const tray = ['firecracker', 'dust_cloak', 'spur_jab'].map(createAbility);
  const greenSupport = createAbility('sawed_off_cactus');
  assert.deepEqual(productivePowerSlots(tray, greenSupport), [0, 2], 'replacing Green dust_cloak leaves no Green direct target');

  // Same-colour swap: replacing Red firecracker with Red support-only targeting Blue is unproductive
  // when no Blue direct card exists, even though Blue is a legal colour.
  const redSupportToBlue = createAbility('firecracker_tonic');
  assert.deepEqual(productivePowerSlots(tray, redSupportToBlue), []);

  // abilityMult boost-only is unproductive when the post-pick tray has no direct card.
  const allSupport = ['firecracker_tonic', 'dust_cloak_star', 'spur_jab_tonic'].map(createAbility);
  const multBoost = createAbility('firecracker_boost_abilityMult');
  assert.deepEqual(productivePowerSlots(allSupport, multBoost), []);
  assert.ok(productivePowerSlots(tray, multBoost).length > 0);

  // Rolled screens always contain three distinct, productive colours.
  for (let i = 0; i < 25; i++) {
    const offers = rollPowerDraftChoices(tray, { excludeIds: ['sawed_off'] });
    assert.equal(isValidDraftScreen(offers, tray), true);
    assert.equal(new Set(offers.map(card => card.color)).size, 3);
  }

  // Exhausting prior IDs still falls back to eligible direct cards rather than failing.
  const allIds = ['firecracker', 'dust_cloak', 'spur_jab', 'sawed_off', 'dynamite_toss', 'buckshot', 'cover', 'quickdraw'];
  const fallbackOffers = rollPowerDraftChoices([createAbility('firecracker')], { excludeIds: allIds });
  assert.equal(fallbackOffers.length, 3);
});

test('unproductive replacement slots are rejected by PICK_POWER without advancing or healing', () => {
  state.phase = 'power_draft';
  state.isBusy = true;
  state.encounter = 15;
  state.hero.lv = 15;
  state.hero.hp = 50;
  state.hero.abilities = ['firecracker', 'dust_cloak', 'spur_jab'].map(createAbility);
  state.enemies.forEach(enemy => { enemy.hp = 0; });
  const support = createAbility('sawed_off_cactus');
  state.pendingPowers = [support];
  choosePower(0, 1);
  assert.equal(state.encounter, 15);
  assert.equal(state.hero.hp, 50);
  assert.equal(state.hero.abilities[1].id, 'dust_cloak');
  choosePower(0, 2);
  assert.equal(state.encounter, 16);
  assert.equal(state.hero.abilities[2].id, 'sawed_off_cactus');
});

test('valid draft screens reject duplicate colours, equipped IDs and unproductive offers', () => {
  const owned = [createAbility('firecracker')];
  assert.equal(isValidDraftScreen([
    createAbility('sawed_off'),
    createAbility('buckshot'),
    createAbility('spur_jab'),
  ], owned), false, 'two Blue offers on one screen are invalid');
  assert.equal(isValidDraftScreen([
    createAbility('firecracker'),
    createAbility('sawed_off'),
    createAbility('spur_jab'),
  ], owned), false, 'equipped ID cannot be offered');
  assert.equal(isValidDraftScreen([
    createAbility('sawed_off_cactus'),
    createAbility('dust_cloak'),
    createAbility('spur_jab'),
  ], owned), false, 'support-only with no post-pick Green target is invalid');
});

test('reroll anchors the footer, ignores repeat keys and guards the second tap across draft controls', () => {
  const listeners = new Map<string, (event: Partial<MouseEvent & KeyboardEvent>) => void>();
  let focused = '';
  let picked: number | undefined;
  function control(id: string) {
    return {
      focus() { focused = id; },
      addEventListener(type: string, handler: (event: Partial<MouseEvent & KeyboardEvent>) => void) {
        listeners.set(id + ':' + type, handler);
      },
    };
  }
  const panel = {
    scrollTop: 0, scrollHeight: 500,
    querySelector: () => listeners.has('#btn-reroll-powers:click') ? control('previous') : null,
  };
  const content = {
    parentElement: panel,
    onmousedown: null as null | ((event: Partial<MouseEvent>) => void),
    set innerHTML(_html: string) { panel.scrollHeight += 50; },
    querySelector: (id: string) => id === 'h2' ? null : control(id),
    querySelectorAll: () => [control('offer')],
  };
  const overlay = { classList: { add() {}, remove() {} } };
  Object.defineProperty(globalThis, 'document', { configurable: true, value: {
    getElementById: (id: string) => id === 'modal-card' ? panel : id === 'modal-content' ? content : overlay,
    querySelectorAll: () => [],
  } });
  try {
    state.gold = 81;
    state.hero.abilities = [createAbility('firecracker')];
    function render() {
      showPowerDraftModal([createAbility('sawed_off')], index => { picked = index; }, () => {
        state.gold -= powerRerollPrice(state.powerDraftRerolls++);
        render();
        return true;
      });
    }
    const tap = (id: string, timeStamp: number, clientY = 200) =>
      listeners.get(id + ':click')!({ timeStamp, detail: 1, clientX: 100, clientY });
    const reroll = '#btn-reroll-powers';
    render();
    panel.scrollTop = 250;
    tap(reroll, 1000);
    assert.equal(focused, reroll);
    assert.equal(panel.scrollTop, 300);
    let focusBlocked = false;
    content.onmousedown!({
      detail: 1, timeStamp: 1100, clientX: 100, clientY: 200, preventDefault() { focusBlocked = true; },
    });
    assert.equal(focusBlocked, true);
    tap(reroll, 1100, 260);
    tap('offer', 1200, 202);
    tap('#btn-keep-loadout', 1300);
    assert.equal(picked, undefined);
    assert.equal(state.gold, 51);
    for (const repeat of [true, false]) {
      let prevented = false;
      listeners.get(reroll + ':keydown')!({
        timeStamp: 1800, key: 'Enter', repeat, preventDefault() { prevented = true; },
      });
      assert.equal(prevented, repeat);
    }
    tap(reroll, 2000);
    assert.equal(state.gold, 1);
    assert.equal(focused, '#reroll-status');
    tap(reroll, 2600);
    assert.equal(state.gold, 1);
    tap('offer', 2700);
    assert.equal(picked, 0);
  } finally {
    Reflect.deleteProperty(globalThis, 'document');
  }
});
