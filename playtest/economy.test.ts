import { showPowerDraftModal } from '../src/ui/modals';
import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility, getAllAbilities, isValidDraftScreen, legalPowerSlots, rollPowerDraftChoices } from '../src/data/abilities';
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
  state.board[0].splice(0, 4, 'gold', 'gold', 'star', 'gold');
  await attemptSwap(0, 2, 0, 3);
  assert.equal(state.goldEarnedThisEncounter, 3);
  assert.equal(state.gold, 3);

  state.turn = 'player';
  state.board = Array.from({ length: ROWS }, () => Array.from({ length: COLS }, () => 'gold' as TileType));
  state.hero.abilities = [createAbility('dynamite_t1')];
  state.hero.abilities[0].current = 7;
  const { fireReadyAbilities } = await import('../src/engine/combat');
  await fireReadyAbilities();
  assert.equal(state.gold, 7);

  state.board = calmBoard();
  for (let r = 0; r < 5; r++) state.board[r].splice(0, 7, 'gold', 'gold', 'star', 'gold', 'gold', 'star', 'gold');
  state.board[5][0] = 'star';
  state.board[5][1] = 'star';
  state.board[5][2] = 'star';
  await attemptSwap(0, 2, 0, 3);
  assert.equal(state.goldEarnedThisEncounter, 25);
  assert.equal(state.gold, 25);

  state.turn = 'enemy';
  state.board = calmBoard();
  state.board[0].splice(0, 4, 'gold', 'gold', 'star', 'gold');
  await attemptSwap(0, 2, 0, 3);
  assert.equal(state.gold, 25);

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

  state.gold = 100;
  const unchanged = transitionStage(state, {
    type: 'REROLL_POWER',
    rollOffers: (owned) => rollPowerDraftChoices(owned),
  });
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

test('42-card pools produce legal distinct-colour offers and repeated rerolls never hang or mischarge', () => {
  const tray = ['dynamite_t1', 'heal_t1', 'strength_t1'].map(createAbility);
  assert.deepEqual(legalPowerSlots(tray, 'dynamite'), [0]);
  assert.deepEqual(legalPowerSlots(tray, 'tonic'), [0, 1, 2]);
  assert.deepEqual(legalPowerSlots(tray.slice(0, 2), 'tonic'), [2]);

  for (let i = 0; i < 30; i++) {
    const offers = rollPowerDraftChoices(tray, { excludeIds: ['snap_shot_t1', 'snap_shot_t2'] });
    assert.equal(isValidDraftScreen(offers, tray), true);
    assert.equal(new Set(offers.map(card => card.color)).size, 3);
    assert.ok(offers.every(card => !tray.some(owned => owned.id === card.id)));
  }

  // Full tray with two colours exhausted by ownership: the two unowned colours plus Purple always fill 3 slots.
  state.phase = 'power_draft';
  state.isBusy = true;
  state.encounter = 15;
  state.hero.lv = 15;
  state.hero.abilities = ['dynamite_t3', 'shield_t3', 'heal_t3'].map(createAbility);
  state.enemies.forEach(enemy => { enemy.hp = 0; });
  state.gold = 2000;
  const colorsSeen = new Set<string>();
  for (let i = 0; i < 20; i++) {
    state.pendingPowers = rollPowerDraftChoices(state.hero.abilities);
    assert.equal(isValidDraftScreen(state.pendingPowers, state.hero.abilities), true);
    for (const card of state.pendingPowers) colorsSeen.add(card.color);
  }
  assert.deepEqual([...colorsSeen].sort(), ['cactus', 'dynamite', 'star', 'tonic'], 'all four colours still appear from a full tray');
  state.pendingPowers = rollPowerDraftChoices(state.hero.abilities);

  let expectedGold = 2000;
  let previousIds = state.pendingPowers.map(card => card.id);
  for (let roll = 0; roll < 8; roll++) {
    const price = powerRerollPrice(roll);
    const writesBefore = runWrites;
    assert.equal(rerollPowerDraft(), true, `reroll ${roll + 1} succeeds on a reduced pool`);
    expectedGold -= price;
    assert.equal(state.gold, expectedGold);
    assert.equal(runWrites, writesBefore + 1);
    const ids = state.pendingPowers.map(card => card.id);
    assert.equal(isValidDraftScreen(state.pendingPowers, state.hero.abilities), true);
    assert.equal(new Set(ids).size, 3);
    assert.notDeepEqual(ids, previousIds);
    previousIds = ids;
  }

  // Every single card in the catalog can be offered when unowned and fits a legal slot.
  for (const card of getAllAbilities()) {
    assert.ok(legalPowerSlots([], card.color).length > 0, card.id);
  }
});

test('valid draft screens reject duplicate colours, equipped IDs and short screens', () => {
  const owned = [createAbility('dynamite_t1')];
  assert.equal(isValidDraftScreen([
    createAbility('snap_shot_t1'),
    createAbility('deadeye_t1'),
    createAbility('strength_t1'),
  ], owned), false, 'two Blue offers on one screen are invalid');
  assert.equal(isValidDraftScreen([
    createAbility('dynamite_t1'),
    createAbility('snap_shot_t1'),
    createAbility('strength_t1'),
  ], owned), false, 'equipped ID cannot be offered');
  assert.equal(isValidDraftScreen([
    createAbility('snap_shot_t1'),
    createAbility('heal_t1'),
  ], owned), false, 'short screen is invalid');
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
    state.hero.abilities = [createAbility('dynamite_t1')];
    function render() {
      showPowerDraftModal([createAbility('snap_shot_t1')], index => { picked = index; }, () => {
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
