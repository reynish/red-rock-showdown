import assert from 'node:assert/strict';
import test from 'node:test';
import { SoundFX } from '../src/audio/sound-fx';
import { createAbility, rollPowerDraftChoices } from '../src/data/abilities';
import { rollBountyChoices } from '../src/data/bounties';
import { calculateSkullDamage, dealDamageToEnemy, dealDamageToHero } from '../src/engine/actions';
import { pickBestEnemyMove } from '../src/engine/ai';
import { applyGravityAndRefill, findAllValidMoves, findMatches, initBoard, swapCells } from '../src/engine/board';
import { encodeCheckpoint } from '../src/engine/checkpoint';
import { attemptSwap, chargeMatchedCards, fireReadyAbilities, startNewGame } from '../src/engine/combat';
import { recordHighScore } from '../src/engine/scores';
import { readSave, writeSave } from '../src/engine/storage';
import { clearDuelBoosts, getTargetEnemy, state, wait } from '../src/engine/state';
import {
  createTurnState,
  MAX_TURN_AP,
  transitionTurn,
  type TurnEvent,
  type TurnOperation,
  type TurnState,
  type TurnStep,
} from '../src/engine/turn';
import { renderBoard, renderSwap } from '../src/ui/board-view';
import { showCallout } from '../src/ui/fx';
import { renderAbilityTray, renderEnemies, updateTurnBadges } from '../src/ui/hud';
import { playMatch } from '../src/ui/match';
import { GAME_LEVEL_CAP, ROWS, COLS, TILE_TYPES, type GamePhase, type TileType, type TurnSide } from '../src/types';
import { HeadlessPlaytestSession } from './headless';

const RUN_KEY = 'deadeye_current_run';
const ALL_STEPS: readonly TurnStep[] = [
  'player_ready',
  'swap_animating',
  'clearing',
  'casting',
  'handoff',
  'enemy_thinking',
  'stopped',
];
const NON_COMBAT_PHASES: readonly GamePhase[] = ['bounty_draft', 'power_draft', 'victory', 'defeat'];
const SWAP = { r1: 0, c1: 2, r2: 1, c2: 2 };

let storage: Map<string, string>;

test.beforeEach(() => {
  let seed = 42;
  test.mock.method(Math, 'random', () => (seed = seed * 16807 % 2147483647) / 2147483647);
  storage = new Map();
  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    value: {
      localStorage: {
        getItem: (key: string) => storage.get(key) ?? null,
        setItem: (key: string, value: string) => storage.set(key, value),
        removeItem: (key: string) => storage.delete(key),
      },
    },
  });
  state.instantMode = true;
  state.speedMult = 1;
  state.maxLevelCap = null;
  startNewGame();
});

test.afterEach(() => {
  test.mock.restoreAll();
  Reflect.deleteProperty(globalThis, 'window');
});

function inStep(step: TurnStep, side: TurnSide = 'player'): TurnState {
  return {
    step,
    side,
    combo: 0,
    earnedExtraTurn: false,
    swap: step === 'swap_animating' ? { ...SWAP } : null,
  };
}

function swapEvent(overrides: Partial<Extract<TurnEvent, { type: 'SWAP' }>> = {}): Extract<TurnEvent, { type: 'SWAP' }> {
  return { type: 'SWAP', phase: 'combat', side: 'player', busy: false, ...SWAP, ...overrides };
}

function baseBoard(): TileType[][] {
  return Array.from({ length: ROWS }, (_, r) =>
    Array.from({ length: COLS }, (_, c) => TILE_TYPES[(r + c) % TILE_TYPES.length]));
}

function safeRefillRandom(): () => number {
  const cycle: TileType[] = ['tonic', 'gold', 'dynamite', 'cactus'];
  let step = 0;
  return () => TILE_TYPES.indexOf(cycle[step++ % cycle.length]) / TILE_TYPES.length;
}

test('SWAP admits only an idle player in combat, locking and clearing selection synchronously', () => {
  const decision = transitionTurn(createTurnState(), swapEvent());
  assert.equal(decision.accepted, true);
  assert.deepEqual(decision.next, { step: 'swap_animating', side: 'player', combo: 0, earnedExtraTurn: false, swap: SWAP });
  assert.deepEqual(decision.operations, [
    { kind: 'write', type: 'busy', value: true },
    { kind: 'write', type: 'clearSelection' },
    { kind: 'effect', type: 'swap', ...SWAP },
  ]);
});

test('SWAP is ignored while busy, on enemy turn, outside combat, and in every non-ready step', () => {
  for (const step of ALL_STEPS) {
    if (step === 'player_ready') continue;
    const current = inStep(step, step === 'enemy_thinking' ? 'enemy' : 'player');
    const decision = transitionTurn(current, swapEvent());
    assert.equal(decision.accepted, false, step);
    assert.equal(decision.next, current);
    assert.deepEqual(decision.operations, []);
  }
  for (const busy of [true, false]) {
    for (const phase of NON_COMBAT_PHASES) {
      assert.equal(transitionTurn(createTurnState(), swapEvent({ busy, phase })).accepted, false);
    }
  }
  assert.equal(transitionTurn(createTurnState(), swapEvent({ busy: true })).accepted, false);
  assert.equal(transitionTurn(createTurnState(), swapEvent({ side: 'enemy' })).accepted, false);
});

test('VALIDATED(false) reverses the swap and unlocks without spending a turn, AI, or save', () => {
  const decision = transitionTurn(inStep('swap_animating'), { type: 'VALIDATED', valid: false });
  assert.equal(decision.accepted, true);
  assert.deepEqual(decision.next, createTurnState('player'));
  assert.deepEqual(decision.operations, [
    { kind: 'effect', type: 'invalidSwap', ...SWAP },
    { kind: 'effect', type: 'reverseSwap', ...SWAP },
    { kind: 'write', type: 'busy', value: false },
  ]);
});

test('VALIDATED(true), CLEAR and EMPTY track combo and latch extra-turn eligibility into Casting', () => {
  const validated = transitionTurn(inStep('swap_animating'), { type: 'VALIDATED', valid: true });
  assert.equal(validated.accepted, true);
  assert.deepEqual(validated.next, { step: 'clearing', side: 'player', combo: 0, earnedExtraTurn: false, swap: null });

  const first = transitionTurn(validated.next, { type: 'CLEAR', hasExtraTurn: false });
  assert.equal(first.next.combo, 1);
  assert.equal(first.next.earnedExtraTurn, false);

  const second = transitionTurn(first.next, { type: 'CLEAR', hasExtraTurn: true });
  assert.equal(second.next.combo, 2);
  assert.equal(second.next.earnedExtraTurn, true);

  const third = transitionTurn(second.next, { type: 'CLEAR', hasExtraTurn: false });
  assert.equal(third.next.combo, 3);
  assert.equal(third.next.earnedExtraTurn, true);

  const casting = transitionTurn(third.next, { type: 'EMPTY' });
  assert.equal(casting.accepted, true);
  assert.deepEqual(casting.next, { step: 'casting', side: 'player', combo: 0, earnedExtraTurn: true, swap: null });
  assert.deepEqual(casting.operations, []);
});

test('NEW_MATCHES from Casting re-enters Clearing with fresh combo and local extra while retaining pendingExtraTurn', () => {
  const casting: TurnState = { step: 'casting', side: 'player', combo: 0, earnedExtraTurn: true, swap: null };
  const decision = transitionTurn(casting, { type: 'NEW_MATCHES' });
  assert.equal(decision.accepted, true);
  assert.deepEqual(decision.next, { step: 'clearing', side: 'player', combo: 0, earnedExtraTurn: false, swap: null });
  assert.deepEqual(decision.operations, []);
});

test('SETTLED consumes either extra source, keeps the side, and writes AP even at the cap of 4', () => {
  for (const [earned, pending] of [[true, false], [false, true], [true, true]] as const) {
    const casting: TurnState = { step: 'casting', side: 'player', combo: 0, earnedExtraTurn: earned, swap: null };
    const decision = transitionTurn(casting, { type: 'SETTLED', side: 'player', ap: 1, pendingExtraTurn: pending });
    assert.equal(decision.accepted, true);
    assert.equal(decision.next.step, 'handoff');
    assert.equal(decision.next.side, 'player');
    assert.deepEqual(decision.operations, [
      { kind: 'write', type: 'pendingExtraTurn', value: false },
      { kind: 'write', type: 'ap', value: 2 },
      { kind: 'effect', type: 'extraTurn' },
    ]);
  }

  const saturated = transitionTurn(
    { step: 'casting', side: 'enemy', combo: 0, earnedExtraTurn: true, swap: null },
    { type: 'SETTLED', side: 'enemy', ap: MAX_TURN_AP, pendingExtraTurn: false },
  );
  assert.equal(saturated.next.side, 'enemy');
  assert.deepEqual(saturated.operations, [
    { kind: 'write', type: 'pendingExtraTurn', value: false },
    { kind: 'write', type: 'ap', value: MAX_TURN_AP },
    { kind: 'effect', type: 'extraTurn' },
  ]);
});

test('SETTLED without extras switches sides and assigns AP 1', () => {
  for (const [side, expected] of [['player', 'enemy'], ['enemy', 'player']] as const) {
    const decision = transitionTurn(
      { step: 'casting', side, combo: 0, earnedExtraTurn: false, swap: null },
      { type: 'SETTLED', side, ap: 3, pendingExtraTurn: false },
    );
    assert.equal(decision.accepted, true);
    assert.equal(decision.next.step, 'handoff');
    assert.equal(decision.next.side, expected);
    assert.deepEqual(decision.operations, [
      { kind: 'write', type: 'turn', value: expected },
      { kind: 'write', type: 'ap', value: 1 },
      { kind: 'effect', type: 'switchTurn' },
    ]);
  }
});

test('handoff regenerates a dead board without changing sides before player checkpoint or enemy turn', () => {
  for (const side of ['player', 'enemy'] as const) {
    const handoff = inStep('handoff', side);
    const dead = transitionTurn(handoff, { type: 'MOVES_CHECKED', hasMoves: false });
    assert.equal(dead.accepted, true);
    assert.equal(dead.next.step, 'handoff');
    assert.equal(dead.next.side, side);
    assert.deepEqual(dead.operations, [{ kind: 'effect', type: 'reshuffle' }]);

    const alive = transitionTurn(dead.next, { type: 'MOVES_CHECKED', hasMoves: true });
    assert.equal(alive.accepted, true);
    if (side === 'player') {
      assert.equal(alive.next.step, 'player_ready');
      assert.deepEqual(alive.operations, [
        { kind: 'write', type: 'busy', value: false },
        { kind: 'effect', type: 'save' },
      ]);
    } else {
      assert.equal(alive.next.step, 'enemy_thinking');
      assert.deepEqual(alive.operations, [{ kind: 'effect', type: 'enemyTurn' }]);
    }
  }
});

test('EnemyThinking retries a dead board while busy and MOVE enters Clearing for the enemy', () => {
  const thinking = inStep('enemy_thinking', 'enemy');
  const dead = transitionTurn(thinking, { type: 'MOVES_CHECKED', hasMoves: false });
  assert.equal(dead.accepted, true);
  assert.equal(dead.next.step, 'enemy_thinking');
  assert.deepEqual(dead.operations, [
    { kind: 'effect', type: 'retryEnemyBoard' },
    { kind: 'effect', type: 'enemyTurn' },
  ]);

  const alive = transitionTurn(dead.next, { type: 'MOVES_CHECKED', hasMoves: true });
  assert.equal(alive.accepted, true);
  assert.deepEqual(alive.operations, []);

  const moved = transitionTurn(alive.next, { type: 'MOVE', ...SWAP });
  assert.equal(moved.accepted, true);
  assert.deepEqual(moved.next, { step: 'clearing', side: 'enemy', combo: 0, earnedExtraTurn: false, swap: null });
  assert.deepEqual(moved.operations, [{ kind: 'effect', type: 'swap', ...SWAP }]);
});

test('STOP halts every active resolution step with no operations and ignores all subsequent events', () => {
  const activeSteps: readonly TurnStep[] = ['swap_animating', 'clearing', 'casting', 'handoff', 'enemy_thinking'];
  const events: readonly TurnEvent[] = [
    swapEvent(),
    { type: 'VALIDATED', valid: true },
    { type: 'VALIDATED', valid: false },
    { type: 'CLEAR', hasExtraTurn: true },
    { type: 'EMPTY' },
    { type: 'NEW_MATCHES' },
    { type: 'SETTLED', side: 'player', ap: 1, pendingExtraTurn: true },
    { type: 'MOVES_CHECKED', hasMoves: true },
    { type: 'MOVES_CHECKED', hasMoves: false },
    { type: 'MOVE', ...SWAP },
    { type: 'STOP' },
  ];

  for (const step of activeSteps) {
    const stopped = transitionTurn(inStep(step), { type: 'STOP' });
    assert.equal(stopped.accepted, true, step);
    assert.equal(stopped.next.step, 'stopped');
    assert.deepEqual(stopped.operations, []);
    for (const event of events) {
      const after = transitionTurn(stopped.next, event);
      assert.equal(after.accepted, false, `${step} -> stopped -> ${event.type}`);
      assert.equal(after.next.step, 'stopped');
      assert.deepEqual(after.operations, []);
    }
  }
  assert.equal(transitionTurn(createTurnState(), { type: 'STOP' }).accepted, false);
});

test('events outside their owning steps are explicitly ignored without mutation', () => {
  const foreignEvents: Record<TurnStep, readonly TurnEvent[]> = {
    player_ready: [
      { type: 'VALIDATED', valid: true },
      { type: 'CLEAR', hasExtraTurn: true },
      { type: 'EMPTY' },
      { type: 'NEW_MATCHES' },
      { type: 'SETTLED', side: 'player', ap: 1, pendingExtraTurn: false },
      { type: 'MOVES_CHECKED', hasMoves: true },
      { type: 'MOVE', ...SWAP },
    ],
    swap_animating: [
      { type: 'CLEAR', hasExtraTurn: true },
      { type: 'EMPTY' },
      { type: 'NEW_MATCHES' },
      { type: 'SETTLED', side: 'player', ap: 1, pendingExtraTurn: false },
      { type: 'MOVES_CHECKED', hasMoves: true },
      { type: 'MOVE', ...SWAP },
    ],
    clearing: [
      { type: 'VALIDATED', valid: true },
      { type: 'NEW_MATCHES' },
      { type: 'SETTLED', side: 'player', ap: 1, pendingExtraTurn: false },
      { type: 'MOVES_CHECKED', hasMoves: true },
      { type: 'MOVE', ...SWAP },
    ],
    casting: [
      { type: 'VALIDATED', valid: true },
      { type: 'CLEAR', hasExtraTurn: true },
      { type: 'EMPTY' },
      { type: 'MOVES_CHECKED', hasMoves: true },
      { type: 'MOVE', ...SWAP },
    ],
    handoff: [
      { type: 'VALIDATED', valid: true },
      { type: 'CLEAR', hasExtraTurn: true },
      { type: 'EMPTY' },
      { type: 'NEW_MATCHES' },
      { type: 'SETTLED', side: 'player', ap: 1, pendingExtraTurn: false },
      { type: 'MOVE', ...SWAP },
    ],
    enemy_thinking: [
      { type: 'VALIDATED', valid: true },
      { type: 'CLEAR', hasExtraTurn: true },
      { type: 'EMPTY' },
      { type: 'NEW_MATCHES' },
      { type: 'SETTLED', side: 'enemy', ap: 1, pendingExtraTurn: false },
    ],
    stopped: [],
  };

  for (const step of ALL_STEPS) {
    const current = inStep(step);
    for (const event of foreignEvents[step]) {
      const decision = transitionTurn(current, event);
      assert.equal(decision.accepted, false, `${step} + ${event.type}`);
      assert.equal(decision.next, current);
      assert.deepEqual(decision.operations, []);
    }
  }
});

function applyMatchCleanupForTest(outcome: 'won' | 'lost', stageCleared: boolean): void {
  if (outcome === 'lost') {
    state.phase = 'defeat';
    writeSave(RUN_KEY, null);
    if (state.maxLevelCap === null) recordHighScore(state.encounter);
    return;
  }
  if (state.encounter >= Math.min(GAME_LEVEL_CAP, state.maxLevelCap ?? GAME_LEVEL_CAP)) {
    state.phase = 'victory';
    writeSave(RUN_KEY, null);
    if (state.maxLevelCap === null) recordHighScore(state.encounter);
  } else if (stageCleared) {
    state.phase = 'power_draft';
    state.pendingPowers = rollPowerDraftChoices(state.hero.abilities);
    writeSave(RUN_KEY, encodeCheckpoint(state));
  } else {
    state.phase = 'bounty_draft';
    state.pendingBounties = rollBountyChoices(3);
    writeSave(RUN_KEY, encodeCheckpoint(state));
  }
}

function applyTurnOperationForTest(op: TurnOperation): Promise<void> | void {
  if (op.kind === 'write') {
    switch (op.type) {
      case 'busy': state.isBusy = op.value; return;
      case 'clearSelection': state.selected = null; return;
      case 'turn': state.turn = op.value; return;
      case 'ap': state.ap = op.value; return;
      case 'pendingExtraTurn': state.pendingExtraTurn = op.value; return;
    }
  }
  switch (op.type) {
    case 'swap':
      SoundFX.swap();
      swapCells(state.board, op.r1, op.c1, op.r2, op.c2);
      renderSwap(op.r1, op.c1, op.r2, op.c2);
      return wait(160);
    case 'invalidSwap':
      SoundFX.invalid();
      return wait(160);
    case 'reverseSwap':
      swapCells(state.board, op.r1, op.c1, op.r2, op.c2);
      renderSwap(op.r1, op.c1, op.r2, op.c2);
      return wait(160);
    case 'extraTurn':
      SoundFX.extraTurn();
      showCallout('+1 EXTRA TURN!', 'text-amber-300');
      updateTurnBadges();
      return wait(550);
    case 'switchTurn':
      updateTurnBadges();
      return;
    case 'reshuffle':
      showCallout('RESHUFFLING!', 'text-sky-300');
      return wait(550).then(() => {
        initBoard();
        renderBoard();
      });
    case 'retryEnemyBoard':
      initBoard();
      renderBoard();
      return;
    case 'save':
      writeSave(RUN_KEY, encodeCheckpoint(state));
      return;
  }
}

async function driveMachineSwap(r1: number, c1: number, r2: number, c2: number): Promise<TurnOperation[]> {
  const trace: TurnOperation[] = [];
  const checkMatch = (): boolean => {
    if (state.phase !== 'combat') return true;
    if (state.hero.hp <= 0) {
      state.isBusy = true;
      applyMatchCleanupForTest('lost', false);
      return true;
    }
    if (state.enemies.every(enemy => enemy.hp <= 0)) {
      state.isBusy = true;
      const stageCleared = state.encounter % 5 === 0;
      if (stageCleared) state.hero.powerBonuses = { gold: 0, star: 0, cactus: 0, tonic: 0, dynamite: 0 };
      clearDuelBoosts();
      if (state.encounter > state.bestEncounter) state.bestEncounter = state.encounter;
      applyMatchCleanupForTest('won', stageCleared);
      return true;
    }
    return false;
  };

  let turnState = createTurnState(state.turn);
  const dispatch = async (event: TurnEvent): Promise<boolean> => {
    const decision = transitionTurn(turnState, event);
    if (!decision.accepted) return false;
    turnState = decision.next;
    trace.push(...decision.operations);
    for (const op of decision.operations) await applyTurnOperationForTest(op);
    return true;
  };

  if (!await dispatch({ type: 'SWAP', phase: state.phase, side: state.turn, busy: state.isBusy, r1, c1, r2, c2 })) {
    return trace;
  }

  while (turnState.step !== 'player_ready' && turnState.step !== 'stopped') {
    if (turnState.step === 'swap_animating') {
      await dispatch({ type: 'VALIDATED', valid: findMatches(state.board).matchedList.length > 0 });
    } else if (turnState.step === 'clearing') {
      const res = findMatches(state.board);
      if (res.matchedList.length === 0) {
        await dispatch({ type: 'EMPTY' });
        continue;
      }
      await dispatch({ type: 'CLEAR', hasExtraTurn: res.hasExtraTurn });
      const matchMs = playMatch(res, turnState.combo);
      const counts: Partial<Record<TileType, number>> = {};
      res.matchedList.forEach(({ type }) => {
        counts[type] = (counts[type] ?? 0) + 1;
      });
      await wait(matchMs);
      if (counts.skull) {
        if (state.turn === 'player') {
          dealDamageToEnemy(getTargetEnemy(), calculateSkullDamage(state.hero.atk, counts.skull, turnState.combo));
        } else {
          const living = state.enemies.filter(enemy => enemy.hp > 0);
          const avgAtk = living.reduce((sum, enemy) => sum + enemy.atk, 0) / Math.max(1, living.length);
          dealDamageToHero(calculateSkullDamage(avgAtk, counts.skull, turnState.combo));
        }
      }
      chargeMatchedCards(counts);
      renderAbilityTray();
      renderEnemies();
      res.matchedList.forEach(({ r, c }) => {
        state.board[r][c] = null;
      });
      const spawned = applyGravityAndRefill();
      renderBoard(spawned);
      await wait(240);
      if (checkMatch()) await dispatch({ type: 'STOP' });
    } else if (turnState.step === 'casting') {
      await fireReadyAbilities();
      if (checkMatch()) {
        await dispatch({ type: 'STOP' });
      } else if (findMatches(state.board).matchedList.length > 0) {
        await dispatch({ type: 'NEW_MATCHES' });
      } else {
        await dispatch({
          type: 'SETTLED',
          side: state.turn,
          ap: state.ap,
          pendingExtraTurn: state.pendingExtraTurn,
        });
      }
    } else if (turnState.step === 'handoff') {
      await dispatch({ type: 'MOVES_CHECKED', hasMoves: findAllValidMoves().length > 0 });
    } else if (turnState.step === 'enemy_thinking') {
      await wait(380);
      const moves = findAllValidMoves();
      if (moves.length === 0) {
        await dispatch({ type: 'MOVES_CHECKED', hasMoves: false });
        continue;
      }
      await dispatch({ type: 'MOVES_CHECKED', hasMoves: true });
      const best = pickBestEnemyMove(moves);
      await wait(520);
      await dispatch({ type: 'MOVE', r1: best.r1, c1: best.c1, r2: best.r2, c2: best.c2 });
    }
  }
  return trace;
}

function snapshotGame() {
  return {
    phase: state.phase,
    turn: state.turn,
    ap: state.ap,
    isBusy: state.isBusy,
    pendingExtraTurn: state.pendingExtraTurn,
    heroHp: state.hero.hp,
    enemyHps: state.enemies.map(enemy => enemy.hp),
    board: structuredClone(state.board),
  };
}

test('machine-driven adapter matches live attemptSwap for invalid reversal, ordinary turn, and lethal skull', async () => {
  const scenario = () => {
    state.enemies[0].id = 'enemy-fixed';
    state.targetEnemyId = 'enemy-fixed';
    state.board = baseBoard();
    state.board[0].splice(0, 4, 'skull', 'skull', 'star', 'skull');
    state.board[6].splice(0, 4, 'gold', 'gold', 'star', 'gold');
  };

  scenario();
  const openingSave = readSave(RUN_KEY);
  const beforeInvalid = snapshotGame();
  await attemptSwap(0, 0, 0, 1);
  const liveInvalid = snapshotGame();
  assert.deepEqual(liveInvalid.board, beforeInvalid.board);
  assert.equal(liveInvalid.turn, 'player');
  assert.equal(liveInvalid.ap, 1);
  assert.equal(readSave(RUN_KEY), openingSave);

  scenario();
  const trace = await driveMachineSwap(0, 0, 0, 1);
  assert.deepEqual(trace.map(op => op.type), ['busy', 'clearSelection', 'swap', 'invalidSwap', 'reverseSwap', 'busy']);
  assert.deepEqual(snapshotGame(), liveInvalid);

  startNewGame();
  Math.random = safeRefillRandom();
  scenario();
  await attemptSwap(0, 2, 0, 3);
  const liveTurn = snapshotGame();
  const savedAfterLive = readSave(RUN_KEY);
  assert.ok(liveTurn.enemyHps[0] < state.enemies[0].maxHp);

  startNewGame();
  Math.random = safeRefillRandom();
  scenario();
  const machineTrace = await driveMachineSwap(0, 2, 0, 3);
  assert.deepEqual(snapshotGame(), liveTurn);
  assert.equal(readSave(RUN_KEY), savedAfterLive);
  assert.ok(machineTrace.some(op => op.type === 'turn' && op.kind === 'write' && op.value === 'enemy'));
  assert.equal(machineTrace.at(-1)?.type, 'save');

  startNewGame();
  Math.random = safeRefillRandom();
  state.enemies.forEach((enemy, index) => {
    enemy.hp = index === 0 ? 1 : 0;
  });
  const shot = state.hero.abilities[0];
  shot.current = shot.max;
  scenario();
  await attemptSwap(0, 2, 0, 3);
  assert.equal(state.phase, 'bounty_draft');
  assert.equal(shot.current, shot.max, 'lethal skull ends combat before ready cards fire');
});

test('double input while locked or reversing is ignored without spending an extra turn or save', async () => {
  state.board = baseBoard();
  state.board[0].splice(0, 4, 'gold', 'gold', 'star', 'gold');
  state.board[1][2] = 'gold';
  const writes = test.mock.method(window.localStorage, 'setItem');
  const first = attemptSwap(0, 2, 1, 2);
  assert.equal(state.isBusy, true);
  const duplicate = attemptSwap(0, 2, 1, 2);
  await Promise.all([first, duplicate]);
  assert.equal(state.turn, 'player');
  assert.equal(state.ap, 2);
  assert.equal(state.isBusy, false);
  assert.equal(writes.mock.callCount(), 1);

  state.board = baseBoard();
  const before = structuredClone(state.board);
  const invalidFirst = attemptSwap(0, 0, 0, 1);
  assert.equal(state.isBusy, true);
  const invalidDuplicate = attemptSwap(0, 0, 0, 1);
  await Promise.all([invalidFirst, invalidDuplicate]);
  assert.deepEqual(state.board, before);
  assert.equal(state.ap, 2);
  assert.equal(state.isBusy, false);
  assert.equal(writes.mock.callCount(), 1);
});

test('both player and enemy chain extra turns through AP 4 and saturate while still writing AP', async () => {
  const session = new HeadlessPlaytestSession({ maxLevel: 15 });
  state.enemies[0].hp = state.enemies[0].maxHp = 50000;
  state.board = Array.from({ length: ROWS }, (_, r) =>
    Array.from({ length: COLS }, (_, c) => TILE_TYPES[(r * 2 + c) % TILE_TYPES.length]));
  const refill = [2, 2, 3, 2].map(index => index / TILE_TYPES.length);
  let draw = 0;
  Math.random = () => refill[draw++ % refill.length];

  const apWrites: number[] = [];
  let apValue = state.ap;
  Object.defineProperty(state, 'ap', {
    configurable: true,
    enumerable: true,
    get: () => apValue,
    set: (value: number) => {
      apWrites.push(value);
      apValue = value;
    },
  });

  const seedPlayerFourMatch = () => {
    state.board[0].splice(0, 4, 'gold', 'gold', 'star', 'gold');
    state.board[1].splice(0, 4, 'gold', 'star', 'gold', 'gold');
  };

  seedPlayerFourMatch();
  for (let expectedAp = 2; expectedAp <= MAX_TURN_AP; expectedAp++) {
    await attemptSwap(0, 2, 1, 2);
    assert.equal(state.turn, 'player');
    assert.equal(state.ap, expectedAp);
    if (expectedAp < MAX_TURN_AP) seedPlayerFourMatch();
  }

  seedPlayerFourMatch();
  await attemptSwap(0, 2, 1, 2);
  assert.equal(state.turn, 'player');
  assert.equal(state.ap, MAX_TURN_AP);
  assert.deepEqual(apWrites, [2, 3, 4, 4]);

  state.ap = 1;
  state.hero.hp = state.hero.maxHp = 50000;
  const spur = createAbility('spur_jab');
  spur.max = 3;
  state.enemies[0].abilities = [spur];
  const offsets = [0, 2, 1, 0, 2, 1, 0];
  const fillers: TileType[] = ['tonic', 'gold', 'dynamite', 'cactus'];
  state.board = Array.from({ length: ROWS }, () => Array<TileType | null>(COLS).fill(null));
  for (let r = 0; r < ROWS; r++) {
    state.board[r].splice(offsets[r], 4, 'star', 'star', 'tonic', 'star');
    for (let c = 0; c < COLS; c++) {
      if (state.board[r][c]) continue;
      const tile = fillers.find(candidate =>
        !(c >= 2 && state.board[r][c - 1] === candidate && state.board[r][c - 2] === candidate) &&
        !(r >= 2 && state.board[r - 1][c] === candidate && state.board[r - 2][c] === candidate));
      assert.ok(tile);
      state.board[r][c] = tile;
    }
  }
  state.board[4][7] = 'gold';
  state.board[5][7] = 'skull';
  state.board[6].splice(4, 4, 'skull', 'skull', 'gold', 'skull');
  assert.equal(findMatches().matchedList.length, 0);
  Math.random = safeRefillRandom();
  const result = await session.stepSwap(6, 6, 6, 7);
  assert.equal(result.ok, true);
  assert.ok(
    session.getTelemetry().enemyExtraTurnsEarned >= 4,
    'four enemy extras from AP 1 require 1->2->3->4->4 saturation writes',
  );
  assert.equal(state.turn, 'player');
  assert.equal(state.ap, 1);
});

test('power-created rematch re-enters Clearing with fresh local extra, matching live recursion', async () => {
  const setup = () => {
    state.hero.abilities = [createAbility('firecracker')];
    state.hero.abilities[0].current = 7;
    state.enemies[0].hp = state.enemies[0].maxHp = 50000;
    state.board = baseBoard();
    state.board[0].splice(0, 4, 'gold', 'gold', 'star', 'gold');
    state.board[1][2] = 'gold';
  };
  const idx = (tile: TileType) => TILE_TYPES.indexOf(tile) / TILE_TYPES.length;
  const draws = [
    idx('skull'), idx('skull'), idx('tonic'), idx('gold'),
    0, 0,
    idx('cactus'), idx('tonic'), idx('cactus'), idx('tonic'),
    idx('gold'), idx('skull'), idx('dynamite'),
  ];
  const scriptedRandom = (drawBudget = 500) => {
    let i = 0;
    let seed = 99;
    return () => {
      assert.ok(i < drawBudget, `refill exceeded ${drawBudget} draws`);
      if (i < draws.length) return draws[i++];
      i++;
      seed = seed * 16807 % 2147483647;
      return seed / 2147483647;
    };
  };

  Math.random = scriptedRandom();
  setup();
  const writes: string[] = [];
  let turnValue = state.turn;
  Object.defineProperty(state, 'turn', {
    configurable: true,
    enumerable: true,
    get: () => turnValue,
    set: (value: TurnSide) => {
      writes.push(`turn:${value}`);
      turnValue = value;
    },
  });
  await attemptSwap(0, 2, 1, 2);
  assert.equal(writes[0], 'turn:enemy', 'earlier 4-match extra is lost when Firecracker creates a rematch');
  assert.equal(writes.filter(write => write === 'turn:enemy').length, 1);

  Math.random = scriptedRandom();
  setup();
  writes.length = 0;
  turnValue = 'player';
  const trace = await driveMachineSwap(0, 2, 1, 2);
  assert.equal(writes[0], 'turn:enemy');
  assert.ok(trace.some(op => op.kind === 'write' && op.type === 'turn' && op.value === 'enemy'));
});

test('dead board after player handoff reshuffles without changing sides before enemy retry', async () => {
  state.board = Array.from({ length: ROWS }, (_, r) =>
    Array.from({ length: COLS }, (_, c) => TILE_TYPES[(2 * r + c) % TILE_TYPES.length]));
  state.board[2][1] = 'skull';
  assert.equal(findMatches().matchedList.length, 0);
  assert.deepEqual(findAllValidMoves().map(move => [move.r1, move.c1, move.r2, move.c2]), [[2, 0, 3, 0]]);

  const refillDraws = [3, 4, 1];
  let refillIndex = 0;
  const fallback = safeRefillRandom();
  Math.random = () => refillIndex < refillDraws.length
    ? refillDraws[refillIndex++] / TILE_TYPES.length
    : fallback();

  const trace = await driveMachineSwap(2, 0, 3, 0);
  const reshuffleIndex = trace.findIndex(op => op.type === 'reshuffle');
  assert.ok(reshuffleIndex > 0, 'handoff reshuffled the dead board');
  const handoffIndex = trace.findIndex(op => op.kind === 'write' && op.type === 'turn');
  assert.deepEqual(trace[handoffIndex], { kind: 'write', type: 'turn', value: 'enemy' });
  assert.ok(handoffIndex < reshuffleIndex, 'side switched once before dead-board regeneration');
  assert.equal(trace.slice(handoffIndex + 1, reshuffleIndex).some(op => op.type === 'swap'), false);
  assert.equal(state.isBusy, false);
  assert.equal(state.turn, 'player');
  assert.ok(findAllValidMoves().length > 0);
});
