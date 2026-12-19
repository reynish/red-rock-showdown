import assert from 'node:assert/strict';
import test from 'node:test';
import { SoundFX } from '../src/audio/sound-fx';
import { createAbility } from '../src/data/abilities';
import { BOUNTY_REWARDS } from '../src/data/bounties';
import {
  attemptSwap,
  bootGame,
  chooseBounty,
  choosePower,
  fireReadyAbilities,
  playAgain,
  resetGame,
  selectTargetEnemy,
  startEncounter,
  startNewGame,
} from '../src/engine/combat';
import { decodeCheckpoint } from '../src/engine/checkpoint';
import { loadHighScores } from '../src/engine/scores';
import { applyDuelBoost, createPowerBonuses, state } from '../src/engine/state';
import { renderEnemies } from '../src/ui/hud';
import { showPowerDraftModal } from '../src/ui/modals';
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

function findFirstLegalSwap(): [number, number, number, number] | null {
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      for (const [dr, dc] of [[0, 1], [1, 0]] as const) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= ROWS || nc >= COLS) continue;
        const board = state.board.map(row => [...row]);
        [board[r][c], board[nr][nc]] = [board[nr][nc], board[r][c]];
        const matched = new Set<string>();
        for (let rr = 0; rr < ROWS; rr++) {
          for (let cc = 0; cc < COLS; cc++) {
            const t = board[rr][cc];
            if (cc + 2 < COLS && board[rr][cc + 1] === t && board[rr][cc + 2] === t) matched.add(`${rr},${cc}`);
            if (rr + 2 < ROWS && board[rr + 1][cc] === t && board[rr + 2][cc] === t) matched.add(`${rr},${cc}`);
          }
        }
        if (matched.size > 0) return [r, c, nr, nc];
      }
    }
  }
  return null;
}

test('boot, swap validation, awaited enemy turn and mid-resolution checkpoint boundary through real entry points', async () => {
  assert.equal(bootGame(), false);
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
  const afterBountyBoard = structuredClone(state.board);
  const afterBountySwap = findFirstLegalSwap();
  assert.ok(afterBountySwap);
  await attemptSwap(...afterBountySwap);
  assert.notDeepEqual(state.board, afterBountyBoard, 'turn authority resets to player_ready after bounty pick');

  state.turn = 'player';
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
  const afterPowerBoard = structuredClone(state.board);
  const afterPowerSwap = findFirstLegalSwap();
  assert.ok(afterPowerSwap);
  await attemptSwap(...afterPowerSwap);
  assert.notDeepEqual(state.board, afterPowerBoard, 'turn authority resets to player_ready after power pick');

  state.maxLevelCap = 6;
  state.turn = 'player';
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


interface EnemyButtonStub {
  id: string;
  dataset: { enemyId: string };
  focused: number;
  addEventListener: (type: string, fn: () => void) => void;
  focus: (opts?: { preventScroll?: boolean }) => void;
  click: () => void;
}

function installEnemyStageDom(enemyIds: string[]) {
  const buttons = new Map<string, EnemyButtonStub>();
  const listeners = new Map<string, () => void>();
  for (const id of enemyIds) {
    const stub: EnemyButtonStub = {
      id: `enemy-wrap-${id}`,
      dataset: { enemyId: id },
      focused: 0,
      addEventListener: (type, fn) => { if (type === 'click') listeners.set(id, fn); },
      focus: () => { stub.focused++; },
      click: () => listeners.get(id)?.(),
    };
    buttons.set(id, stub);
  }
  const stage = {
    innerHTML: '',
    querySelectorAll: (sel: string) => (sel === '[data-enemy-id]' ? [...buttons.values()] : []),
  };
  let activeElement: EnemyButtonStub | null = null;
  Object.defineProperty(globalThis, 'document', {
    configurable: true,
    value: {
      getElementById: (id: string) => {
        if (id === 'enemy-stage') return stage;
        if (id.startsWith('enemy-wrap-')) return buttons.get(id.slice('enemy-wrap-'.length)) ?? null;
        return { innerHTML: '', textContent: '', hidden: false, style: {}, setAttribute() {}, contains: () => false };
      },
      get activeElement() { return activeElement; },
    },
  });
  return {
    buttons,
    focusOn: (id: string) => { activeElement = buttons.get(id) ?? null; },
  };
}

test('HUD enemy clicks use transitionMatch in combat including busy turns and ignore non-combat phases', () => {
  startEncounter(3);
  const [first, second] = state.enemies;
  const dom = installEnemyStageDom(state.enemies.map(enemy => enemy.id));
  const selectSounds = test.mock.method(SoundFX, 'select', () => {});

  renderEnemies();
  dom.focusOn(second.id);
  dom.buttons.get(second.id)!.click();
  assert.equal(state.targetEnemyId, second.id);
  assert.equal(selectSounds.mock.callCount(), 1);
  assert.equal(dom.buttons.get(second.id)!.focused, 1, 'keyboard focus preserved after HUD re-render');

  state.isBusy = true;
  dom.buttons.get(first.id)!.click();
  assert.equal(state.targetEnemyId, first.id, 'in-combat targeting stays available while busy');
  assert.equal(selectSounds.mock.callCount(), 2);

  second.hp = 0;
  renderEnemies();
  dom.buttons.get(second.id)!.click();
  assert.equal(state.targetEnemyId, first.id);
  assert.equal(selectSounds.mock.callCount(), 2, 'dead enemies cannot be focused');

  for (const phase of ['bounty_draft', 'power_draft', 'victory', 'defeat'] as const) {
    state.phase = phase;
    state.targetEnemyId = first.id;
    dom.buttons.get(first.id)!.click();
    assert.equal(state.targetEnemyId, first.id, `HUD click ignored in ${phase}`);
    assert.equal(selectTargetEnemy(first.id), false, `selectTargetEnemy ignored in ${phase}`);
  }
  assert.equal(selectSounds.mock.callCount(), 2);
});

test('live attemptSwap ignores out-of-bounds, non-integer and non-adjacent coordinates without wedging isBusy', async () => {
  startNewGame();
  state.board = calmBoard();
  state.board[0].splice(0, 5, 'gold', 'star', 'gold', 'gold', 'gold');
  const boardBefore = structuredClone(state.board);
  const saveBefore = storage.get(RUN_KEY);
  const writesBefore = runWrites;

  const invalidSwaps: [number, number, number, number][] = [
    [-1, 0, 0, 1],
    [0, 0, ROWS, 0],
    [0, 0, 0, COLS],
    [0.5, 0, 1, 0],
    [0, 0, NaN, 1],
    [0, 0, 0, 2],
    [0, 2, 0, 4],
    [1, 1, 2, 2],
  ];
  for (const [r1, c1, r2, c2] of invalidSwaps) {
    await attemptSwap(r1, c1, r2, c2);
    assert.equal(state.isBusy, false, `${r1},${c1}-${r2},${c2} must not lock`);
    assert.deepEqual(state.board, boardBefore);
    assert.equal(state.ap, 1);
    assert.equal(state.turn, 'player');
  }
  assert.equal(runWrites, writesBefore);
  assert.equal(storage.get(RUN_KEY), saveBefore);
});

test('power replacement dialog cancel dispatches CANCEL_REPLACEMENT and keeps the draft open', () => {
  startEncounter(5);
  state.phase = 'power_draft';
  state.isBusy = true;
  state.enemies.forEach(enemy => { enemy.hp = 0; });
  state.hero.abilities = ['snap_shot', 'dust_cloak'].map(createAbility);
  state.pendingPowers = [createAbility('snap_shot_star'), createAbility('sawed_off'), createAbility('spur_jab')];

  const dialog = Object.assign(new EventTarget(), {
    returnValue: '', setAttribute() {}, showModal() {}, remove() {},
  });
  let pickListener: (() => void) | undefined;
  const pickButton = {
    dataset: { replaceSlot: '0' },
    classList: { add() {}, remove() {}, toggle() {} },
    setAttribute() {},
    addEventListener: (_: string, fn: () => void) => { pickListener = fn; },
  };
  const content = {
    innerHTML: '',
    parentElement: { scrollTop: 0, setAttribute() {} },
    querySelector: (sel: string) => {
      if (sel === '.power-draft-pick') return pickButton;
      return { addEventListener() {}, focus() {}, disabled: false, textContent: '' };
    },
    querySelectorAll: (sel: string) => (sel === '.power-draft-pick' ? [pickButton] : []),
    append: () => {},
  };
  Object.defineProperty(globalThis, 'document', {
    configurable: true,
    value: {
      getElementById: (id: string) => {
        if (id === 'modal-content') return content;
        if (id === 'modal-overlay') return { classList: { add() {}, remove() {} }, onclick: null, onkeydown: null };
        return null;
      },
      querySelectorAll: () => [],
      createElement: () => dialog,
      activeElement: null,
    },
  });

  let picked = -1;
  showPowerDraftModal(state.pendingPowers, (index) => { picked = index; });
  assert.ok(pickListener);
  pickListener!();
  dialog.returnValue = 'cancel';
  dialog.dispatchEvent(new Event('close'));
  assert.equal(picked, -1);
  assert.equal(state.phase, 'power_draft');
  assert.deepEqual(state.pendingPowers.map(card => card.id), ['snap_shot_star', 'sawed_off', 'spur_jab']);
});

test('power replacement confirmation compares the chosen slot and preserves it across cancel and confirm', () => {
  startEncounter(5);
  state.phase = 'power_draft';
  state.isBusy = true;
  state.enemies.forEach(enemy => { enemy.hp = 0; });
  state.hero.abilities = ['snap_shot', 'deadeye_boost_atk', 'sawed_off', 'spur_jab'].map(createAbility);
  state.pendingPowers = [createAbility('dust_cloak'), createAbility('firecracker'), createAbility('cover_tonic')];

  const dialogs: Array<EventTarget & { innerHTML: string; returnValue: string }> = [];
  const slotListeners = new Map<number, () => void>();
  const slotButtons = [0, 1, 2, 3].map(index => ({
    dataset: { replaceSlot: String(index) },
    setAttribute() {},
    addEventListener: (_: string, fn: () => void) => { slotListeners.set(index, fn); },
  }));
  const actionLabel = { textContent: '' };
  let pickListener: (() => void) | undefined;
  const pickButton = {
    dataset: { draft: '0' },
    querySelector: () => actionLabel,
    addEventListener: (_: string, fn: () => void) => { pickListener = fn; },
  };
  const content = {
    innerHTML: '',
    parentElement: { scrollTop: 0, setAttribute() {} },
    querySelector: (sel: string) => {
      if (sel === '.power-draft-pick') return pickButton;
      return { addEventListener() {}, focus() {}, disabled: false, textContent: '' };
    },
    querySelectorAll: (sel: string) => {
      if (sel === '.replace-slot-btn') return slotButtons;
      if (sel === '.power-draft-pick') return [pickButton];
      return [];
    },
    append: (dialog: EventTarget & { innerHTML: string; returnValue: string }) => { dialogs.push(dialog); },
  };
  Object.defineProperty(globalThis, 'document', {
    configurable: true,
    value: {
      getElementById: (id: string) => {
        if (id === 'modal-content') return content;
        if (id === 'modal-overlay') return { classList: { add() {}, remove() {} }, onclick: null, onkeydown: null };
        return null;
      },
      querySelectorAll: () => [],
      createElement: () => Object.assign(new EventTarget(), {
        innerHTML: '', returnValue: '', setAttribute() {}, showModal() {}, remove() {},
      }),
      activeElement: null,
    },
  });

  showPowerDraftModal(state.pendingPowers, choosePower);
  assert.match(actionLabel.textContent, /REPLACE SNAP SHOT · SLOT 1/);
  slotListeners.get(2)!();
  assert.match(actionLabel.textContent, /REPLACE SAWED-OFF · SLOT 3/);

  pickListener!();
  assert.equal(dialogs.length, 1);
  assert.match(dialogs[0].innerHTML, /REMOVE · SLOT 3/);
  assert.match(dialogs[0].innerHTML, /ADD · SLOT 3/);
  assert.ok(dialogs[0].innerHTML.includes('SAWED-OFF'));
  assert.ok(dialogs[0].innerHTML.includes('DUST CLOAK'));
  dialogs[0].returnValue = 'cancel';
  dialogs[0].dispatchEvent(new Event('close'));
  assert.equal(state.phase, 'power_draft');
  assert.equal(state.encounter, 5);
  assert.deepEqual(state.pendingPowers.map(card => card.id), ['dust_cloak', 'firecracker', 'cover_tonic']);
  assert.deepEqual(state.hero.abilities.map(card => card.id), ['snap_shot', 'deadeye_boost_atk', 'sawed_off', 'spur_jab']);

  pickListener!();
  assert.equal(dialogs.length, 2);
  assert.match(dialogs[1].innerHTML, /REMOVE · SLOT 3/);
  dialogs[1].returnValue = 'replace';
  dialogs[1].dispatchEvent(new Event('close'));
  assert.equal(state.encounter, 6);
  assert.equal(state.phase, 'combat');
  assert.deepEqual(state.hero.abilities.map(card => card.id), ['snap_shot', 'deadeye_boost_atk', 'dust_cloak', 'spur_jab']);
});

function installControlledTimers(t: test.TestContext) {
  const timers: { id: number; ms: number; fn: () => void }[] = [];
  let nextId = 1;
  const realSetTimeout = globalThis.setTimeout;
  t.mock.method(globalThis, 'setTimeout', ((fn: () => void, ms = 0) => {
    const id = nextId++;
    timers.push({ id, ms, fn });
    return id;
  }) as typeof setTimeout);
  t.mock.method(globalThis, 'clearTimeout', ((id: number) => {
    const index = timers.findIndex(timer => timer.id === id);
    if (index >= 0) timers.splice(index, 1);
  }) as typeof clearTimeout);

  const flushMicrotasks = () => new Promise<void>(resolve => realSetTimeout(resolve, 0));
  const tick = async () => {
    const next = timers.shift();
    assert.ok(next, 'expected a pending wait timer');
    next.fn();
    await flushMicrotasks();
  };
  const drain = async (budget = 200) => {
    let count = 0;
    while (timers.length > 0) {
      assert.ok(count++ < budget, 'timer drain budget exceeded');
      await tick();
    }
  };
  const drainUntil = async (predicate: () => boolean, budget = 50) => {
    let count = 0;
    while (!predicate()) {
      assert.ok(count++ < budget, 'condition budget exceeded');
      await tick();
    }
  };
  return { timers, tick, drain, drainUntil };
}

function snapshotRunState() {
  return {
    encounter: state.encounter,
    stage: state.stage,
    phase: state.phase,
    turn: state.turn,
    ap: state.ap,
    isBusy: state.isBusy,
    heroHp: state.hero.hp,
    enemyHps: state.enemies.map(enemy => enemy.hp),
    board: structuredClone(state.board),
    save: storage.get(RUN_KEY),
  };
}

test('controlled non-instant turn awaits timers, rejects overlapping swaps and completes on drain', async t => {
  const clock = installControlledTimers(t);
  startNewGame();
  state.instantMode = false;
  state.enemies[0].hp = state.enemies[0].maxHp = 5000;
  state.board = calmBoard();
  state.board[0].splice(0, 4, 'skull', 'skull', 'star', 'skull');
  const writesBefore = runWrites;

  const swap = attemptSwap(0, 2, 0, 3);
  assert.equal(state.isBusy, true);
  assert.equal(clock.timers.length, 1);
  assert.equal(clock.timers[0].ms, 160);

  await attemptSwap(0, 2, 0, 3);
  assert.equal(clock.timers.length, 1, 'overlapping swap while swap_animating is ignored');

  await clock.tick();
  assert.equal(clock.timers.at(-1)?.ms, 300, 'match animation wait follows swap validation');
  await clock.tick();
  assert.ok(state.enemies[0].hp < 5000);
  assert.equal(clock.timers.at(-1)?.ms, 240, 'refill wait follows skull damage and clear');

  await clock.drainUntil(() => state.turn === 'enemy');
  assert.equal(clock.timers.at(-1)?.ms, 380, 'enemy thinking wait starts after handoff');

  await clock.drain();
  await swap;
  assert.equal(state.turn, 'player');
  assert.equal(state.isBusy, false);
  assert.equal(state.ap, 1);
  assert.equal(clock.timers.length, 0);
  assert.equal(runWrites, writesBefore + 1);
});

test('stale async chain cannot mutate a fresh run after startNewGame mid-clear or mid-blast', async t => {
  const clock = installControlledTimers(t);
  startNewGame();
  state.instantMode = false;
  state.enemies[0].hp = state.enemies[0].maxHp = 5000;
  state.board = calmBoard();
  state.board[0].splice(0, 4, 'skull', 'skull', 'star', 'skull');

  const swap = attemptSwap(0, 2, 0, 3);
  await clock.tick();
  await clock.tick();
  assert.equal(clock.timers.length, 1, 'suspended at refill wait');

  startNewGame();
  state.instantMode = false;
  const fresh = snapshotRunState();
  await clock.drain();
  await swap;
  assert.deepEqual(snapshotRunState(), fresh, 'stale cascade must not touch the new run');

  startNewGame();
  state.instantMode = false;
  state.enemies[0].hp = state.enemies[0].maxHp = 5000;
  state.hero.abilities = [createAbility('firecracker')];
  state.hero.abilities[0].current = 7;
  state.board = calmBoard();
  state.board[0].splice(0, 4, 'gold', 'gold', 'star', 'gold');
  const blastSwap = attemptSwap(0, 2, 0, 3);
  await clock.tick();
  await clock.tick();
  await clock.tick();
  assert.equal(clock.timers.at(-1)?.ms, 240, 'Firecracker 2x2 blast wait pending');

  startNewGame();
  state.instantMode = false;
  const afterBlastReset = snapshotRunState();
  await clock.drain();
  await blastSwap;
  assert.deepEqual(snapshotRunState(), afterBlastReset, 'stale power blast must not clear tiles on the new board');
});

test('stale async chain cannot mutate a new encounter after invalid reversal or enemy wait', async t => {
  const clock = installControlledTimers(t);
  startNewGame();
  state.instantMode = false;
  state.board = calmBoard();
  const invalidSwap = attemptSwap(0, 0, 0, 1);
  await clock.tick();
  assert.equal(state.isBusy, true, 'reversal still locked before its second wait');

  startEncounter(2);
  const level2 = snapshotRunState();
  await clock.drain();
  await invalidSwap;
  assert.deepEqual(snapshotRunState(), level2);

  startNewGame();
  state.instantMode = false;
  state.enemies[0].hp = state.enemies[0].maxHp = 5000;
  state.board = calmBoard();
  state.board[0].splice(0, 4, 'skull', 'skull', 'star', 'skull');
  const playerSwap = attemptSwap(0, 2, 0, 3);
  await clock.drainUntil(() => state.turn === 'enemy' && clock.timers.some(timer => timer.ms === 380));
  assert.equal(clock.timers.at(-1)?.ms, 380);

  startEncounter(4);
  const level4 = snapshotRunState();
  await clock.drain();
  await playerSwap;
  assert.deepEqual(snapshotRunState(), level4);
});
