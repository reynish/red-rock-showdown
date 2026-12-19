import assert from 'node:assert/strict';
import test from 'node:test';
import { SoundFX } from '../src/audio/sound-fx';
import { createAbility, legalPowerSlots, rollPowerDraftChoices } from '../src/data/abilities';
import { BOUNTY_REWARDS, rollBountyChoices } from '../src/data/bounties';
import { getEncounterWave, makeEnemy } from '../src/data/enemies';
import { calculateSkullDamage, dealDamageToEnemy, dealDamageToHero } from '../src/engine/actions';
import {
  applyGravityAndRefill,
  findAllValidMoves,
  findMatches,
  initBoard,
  swapCells,
} from '../src/engine/board';
import { encodeCheckpoint } from '../src/engine/checkpoint';
import { findLivingEnemy, transitionMatch } from '../src/engine/match';
import {
  attemptSwap,
  chargeMatchedCards,
  chooseBounty,
  choosePower,
  fireReadyAbilities,
  startEncounter,
  startNewGame,
} from '../src/engine/combat';
import {
  applyDuelBoost,
  clearDuelBoosts,
  createPowerBonuses,
  getTargetEnemy,
  saveBestEncounter,
  state,
  wait,
} from '../src/engine/state';
import { readSave, writeSave } from '../src/engine/storage';
import {
  computeBountyHeal,
  computeFractionHeal,
  defaultPowerSlot,
  deriveStage,
  effectiveLevelCap,
  isStageFinalLevel,
  stageForEncounter,
  transitionStage,
  type MatchOutcome,
  type StageTransition,
  type StageWrite,
} from '../src/engine/stage';
import { playMatch } from '../src/ui/match';
import {
  COLS,
  GAME_LEVEL_CAP,
  ROWS,
  TILE_TYPES,
  type Enemy,
  type GamePhase,
  type HeroAbility,
  type TileType,
} from '../src/types';

const RUN_KEY = 'deadeye_current_run';
const storage = new Map<string, string>();
const trace: string[] = [];

function resetHarness(seed = 42): void {
  let s = seed;
  test.mock.method(Math, 'random', () => (s = (s * 16807) % 2147483647) / 2147483647);
  storage.clear();
  trace.length = 0;
  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    value: {
      localStorage: {
        getItem: (key: string) => storage.get(key) ?? null,
        setItem: (key: string, value: string) => {
          trace.push(`save:${key}`);
          storage.set(key, value);
        },
        removeItem: (key: string) => {
          trace.push(`delete:${key}`);
          storage.delete(key);
        },
      },
    },
  });
  for (const name of ['victory', 'defeat', 'heal', 'extraTurn', 'swap', 'invalid', 'gunshot'] as const) {
    test.mock.method(SoundFX, name, () => { trace.push(`sound:${name}`); });
  }
  state.instantMode = true;
  state.speedMult = 1;
  state.maxLevelCap = null;
  state.bestEncounter = 1;
  state.enemyPowerBonuses = createPowerBonuses();
}

test.beforeEach(() => resetHarness());
test.afterEach(() => {
  test.mock.restoreAll();
  Reflect.deleteProperty(globalThis, 'window');
});

function snapshotGame() {
  return {
    encounter: state.encounter,
    stage: state.stage,
    phase: state.phase,
    lv: state.hero.lv,
    hp: state.hero.hp,
    maxHp: state.hero.maxHp,
    atk: state.hero.atk,
    shield: state.hero.shield,
    provisionalHp: state.hero.provisionalHp,
    boosted: state.hero.boostedCards.size,
    powerBonuses: { ...state.hero.powerBonuses },
    enemyPowerBonuses: { ...state.enemyPowerBonuses },
    abilities: state.hero.abilities.map(c => ({ id: c.id, current: c.current })),
    enemies: state.enemies.map(e => ({ id: e.id, hp: e.hp, atk: e.atk })),
    offers: [...state.pendingBounties, ...state.pendingPowers].map(o => o.id),
    isBusy: state.isBusy,
    save: readSave(RUN_KEY),
  };
}

// Reference adapter showing how combat.ts applies StageWrite operations in order.
function applyStageWrites(writes: readonly StageWrite[]): void {
  for (const w of writes) {
    trace.push(`write:${w.type}`);
    switch (w.type) {
      case 'CLEAR_DUEL_BOOSTS':
        clearDuelBoosts();
        break;
      case 'SET_BUSY':
        state.isBusy = w.isBusy;
        break;
      case 'SET_PHASE':
        state.phase = w.phase;
        break;
      case 'RESET_STAGE_SUPPORT':
        state.hero.powerBonuses = createPowerBonuses();
        break;
      case 'SAVE_BEST':
        saveBestEncounter(w.encounter);
        break;
      case 'ROLL_OFFERS':
        if (w.draft === 'power') state.pendingPowers = rollPowerDraftChoices(state.hero.abilities);
        else state.pendingBounties = rollBountyChoices(3);
        break;
      case 'CLEAR_OFFERS':
        state.pendingBounties = [];
        state.pendingPowers = [];
        break;
      case 'APPLY_BOUNTY':
        w.bounty.apply();
        break;
      case 'HEAL_FROM_BOUNTY':
        state.hero.hp = computeBountyHeal(state.hero);
        break;
      case 'HEAL_FRACTION':
        state.hero.hp = computeFractionHeal(state.hero, w.fraction);
        break;
      case 'EQUIP_POWER':
        state.hero.abilities[w.slot] = w.card;
        break;
      case 'ADD_ATK':
        state.hero.atk += w.amount;
        break;
      case 'INCREMENT_LV':
        state.hero.lv++;
        break;
      case 'SET_ENCOUNTER':
        state.encounter = w.encounter;
        state.stage = w.stage;
        break;
      case 'RENDER_HUD':
        break;
      case 'SET_TURN':
        state.turn = w.turn;
        break;
      case 'SET_AP':
        state.ap = w.ap;
        break;
      case 'SET_PENDING_EXTRA_TURN':
        state.pendingExtraTurn = w.value;
        break;
      case 'CLEAR_SELECTION':
        state.selected = null;
        break;
      case 'RESET_ENEMY_SUPPORT':
        state.enemyPowerBonuses = createPowerBonuses();
        break;
      case 'RESET_HERO_SHIELD_AND_CHARGE':
        state.hero.shield = 0;
        state.hero.abilities.forEach(a => { a.current = 0; });
        break;
      case 'SPAWN_WAVE':
        state.enemies = getEncounterWave(w.encounter).map(k => makeEnemy(k, w.encounter));
        break;
      case 'FOCUS_FIRST_ENEMY':
        state.targetEnemyId = findLivingEnemy(state.enemies, null)?.id ?? null;
        break;
      case 'INIT_BOARD':
        initBoard();
        break;
      case 'SET_TARGET':
        state.targetEnemyId = w.enemyId;
        break;
      case 'RENDER_ENEMIES':
        break;
      case 'SAVE_RUN':
        writeSave(RUN_KEY, encodeCheckpoint(state));
        break;
      case 'RENDER_GAME':
      case 'HIDE_MODAL':
        break;
      case 'SHOW_REWARD':
        trace.push(`reward:${state.phase}`);
        break;
      case 'SOUND':
        trace.push(`sound:${w.sound}`);
        break;
    }
  }
}

function applyMachineTerminal(terminal: 'victory' | 'defeat'): void {
  state.phase = terminal;
  writeSave(RUN_KEY, null);
  if (state.maxLevelCap === null) trace.push(`score:${state.encounter}`);
  trace.push(`analytics:${state.phase}`);
  trace.push(`endModal:${terminal}`);
}

function machineCheckEncounterEnd(): boolean {
  const matchStep = transitionMatch(state, { type: 'CHECK' });
  if (matchStep.kind === 'ignored') return matchStep.stop;
  if (matchStep.kind !== 'checked' || matchStep.outcome === 'continue') return false;
  const step = transitionStage(state, { type: 'CHECK', outcome: matchStep.outcome });
  if (step.kind === 'ignored') return step.stop;
  if (step.kind !== 'settled') return false;
  applyStageWrites(step.writes);
  if (step.terminal) applyMachineTerminal(step.terminal);
  return true;
}

function machineEnter(encounter: number): void {
  const step = transitionStage(state, { type: 'ENTER', encounter });
  if (step.kind !== 'entered') throw new Error(`Unexpected ${step.kind}`);
  applyStageWrites(step.writes);
}

function machineChooseBounty(index: number): StageTransition {
  const step = transitionStage(state, { type: 'PICK_BOUNTY', index });
  if (step.kind === 'advanced') applyStageWrites(step.writes);
  return step;
}

function machineChoosePower(choiceIndex: number, replaceSlotIndex?: number): StageTransition {
  const step = transitionStage(state, {
    type: 'PICK_POWER',
    choiceIndex,
    replaceSlotIndex,
    legalPowerSlots,
  });
  if (step.kind === 'advanced') applyStageWrites(step.writes);
  return step;
}

async function machineFireReadyAbilities(): Promise<void> {
  let pending: { card: HeroAbility; caster?: Enemy }[] = state.turn === 'player'
    ? state.hero.abilities.map(card => ({ card }))
    : state.enemies.filter(e => e.hp > 0).flatMap(caster => caster.abilities.map(card => ({ card, caster })));
  while (pending.length) {
    const ready = pending.filter(({ card }) => card.current >= card.max);
    if (!ready.length) break;
    pending = pending.filter(({ card }) => card.current < card.max);
    for (const { card, caster } of ready) {
      card.current = Math.min(card.max - 1, card.current - card.max);
      if (card.support) {
        const bonuses = caster ? state.enemyPowerBonuses : state.hero.powerBonuses;
        bonuses[card.support.target] = +(bonuses[card.support.target] + card.support.amount).toFixed(2);
      }
      applyDuelBoost(card, caster);
    }
    for (const { card, caster } of ready) {
      await card.execute({ caster, supportAlreadyApplied: true });
      await wait(220);
      if (machineCheckEncounterEnd()) return;
    }
  }
}

async function machineResolveCascades(): Promise<void> {
  let combo = 0;
  let earnedExtraTurn = false;
  while (true) {
    const res = findMatches(state.board);
    if (res.matchedList.length === 0) break;
    combo++;
    if (res.hasExtraTurn) earnedExtraTurn = true;
    const matchMs = playMatch(res, combo);
    const counts: Partial<Record<TileType, number>> = {};
    res.matchedList.forEach(({ type }) => { counts[type] = (counts[type] ?? 0) + 1; });
    await wait(matchMs);
    if (counts.skull) {
      if (state.turn === 'player') {
        dealDamageToEnemy(getTargetEnemy(), calculateSkullDamage(state.hero.atk, counts.skull, combo));
      } else {
        const living = state.enemies.filter(e => e.hp > 0);
        const avgAtk = living.reduce((s, e) => s + e.atk, 0) / Math.max(1, living.length);
        dealDamageToHero(calculateSkullDamage(avgAtk, counts.skull, combo));
      }
    }
    chargeMatchedCards(counts);
    res.matchedList.forEach(({ r, c }) => { state.board[r][c] = null; });
    applyGravityAndRefill();
    await wait(240);
    if (machineCheckEncounterEnd()) return;
  }
  await machineFireReadyAbilities();
  if (machineCheckEncounterEnd()) return;
  if (findMatches(state.board).matchedList.length > 0) {
    await machineResolveCascades();
    return;
  }
  if (earnedExtraTurn || state.pendingExtraTurn) {
    state.pendingExtraTurn = false;
    state.ap = Math.min(4, state.ap + 1);
  } else {
    state.turn = state.turn === 'player' ? 'enemy' : 'player';
    state.ap = 1;
  }
  if (findAllValidMoves().length === 0) initBoard();
  if (state.turn === 'player') {
    state.isBusy = false;
    writeSave(RUN_KEY, encodeCheckpoint(state));
  }
}

async function machineAttemptSwap(r1: number, c1: number, r2: number, c2: number): Promise<void> {
  if (state.isBusy || state.turn !== 'player' || state.phase !== 'combat') return;
  state.isBusy = true;
  state.selected = null;
  swapCells(state.board, r1, c1, r2, c2);
  await wait(160);
  if (findMatches(state.board).matchedList.length === 0) {
    await wait(160);
    swapCells(state.board, r1, c1, r2, c2);
    await wait(160);
    state.isBusy = false;
    return;
  }
  await machineResolveCascades();
}

test('stage derivation covers boundaries 1..100 and phase views', () => {
  const expectedStages: [number, number][] = [
    [1, 1], [4, 1], [5, 1], [6, 2], [9, 2], [10, 2], [11, 3],
    [94, 19], [95, 19], [96, 20], [99, 20], [100, 20],
  ];
  for (const [encounter, stage] of expectedStages) {
    assert.equal(stageForEncounter(encounter), stage, `stage for ${encounter}`);
    assert.equal(isStageFinalLevel(encounter), encounter % 5 === 0);
  }
  assert.deepEqual([null, 1, 3, 5, 15, 100, 250].map(effectiveLevelCap), [100, 1, 3, 5, 15, 100, 100]);

  const phases: [GamePhase, string][] = [
    ['combat', 'playing'],
    ['bounty_draft', 'await_bounty'],
    ['power_draft', 'await_power'],
    ['victory', 'ended'],
    ['defeat', 'ended'],
  ];
  for (const [phase, status] of phases) {
    const view = deriveStage({ encounter: 21, stage: 99, phase, maxLevelCap: 30 });
    assert.deepEqual(view, {
      encounter: 21,
      stage: 5,
      status,
      isFinalLevel: false,
      effectiveCap: 30,
    });
  }
});

test('CHECK routing table separates draft, cap terminal and stage support reset', () => {
  const cases: {
    level: number;
    cap: number | null;
    outcome: MatchOutcome;
    kind: string;
    draft: 'bounty' | 'power' | null;
    terminal: 'victory' | 'defeat' | null;
    stageCleared: boolean;
    resetStageSupport: boolean;
  }[] = [
    { level: 1, cap: null, outcome: 'continue', kind: 'continue', draft: null, terminal: null, stageCleared: false, resetStageSupport: false },
    { level: 1, cap: null, outcome: 'won', kind: 'settled', draft: 'bounty', terminal: null, stageCleared: false, resetStageSupport: false },
    { level: 4, cap: null, outcome: 'won', kind: 'settled', draft: 'bounty', terminal: null, stageCleared: false, resetStageSupport: false },
    { level: 5, cap: null, outcome: 'won', kind: 'settled', draft: 'power', terminal: null, stageCleared: true, resetStageSupport: true },
    { level: 6, cap: null, outcome: 'won', kind: 'settled', draft: 'bounty', terminal: null, stageCleared: false, resetStageSupport: false },
    { level: 95, cap: null, outcome: 'won', kind: 'settled', draft: 'power', terminal: null, stageCleared: true, resetStageSupport: true },
    { level: 99, cap: null, outcome: 'won', kind: 'settled', draft: 'bounty', terminal: null, stageCleared: false, resetStageSupport: false },
    { level: 100, cap: null, outcome: 'won', kind: 'settled', draft: null, terminal: 'victory', stageCleared: true, resetStageSupport: true },
    { level: 100, cap: 100, outcome: 'won', kind: 'settled', draft: null, terminal: 'victory', stageCleared: true, resetStageSupport: true },
    { level: 100, cap: null, outcome: 'lost', kind: 'settled', draft: null, terminal: 'defeat', stageCleared: false, resetStageSupport: false },
    { level: 3, cap: 3, outcome: 'won', kind: 'settled', draft: null, terminal: 'victory', stageCleared: false, resetStageSupport: false },
    { level: 4, cap: 3, outcome: 'won', kind: 'settled', draft: null, terminal: 'victory', stageCleared: false, resetStageSupport: false },
    { level: 5, cap: 5, outcome: 'won', kind: 'settled', draft: null, terminal: 'victory', stageCleared: true, resetStageSupport: true },
    { level: 10, cap: 10, outcome: 'won', kind: 'settled', draft: null, terminal: 'victory', stageCleared: true, resetStageSupport: true },
    { level: 5, cap: 5, outcome: 'lost', kind: 'settled', draft: null, terminal: 'defeat', stageCleared: false, resetStageSupport: false },
    { level: 5, cap: null, outcome: 'lost', kind: 'settled', draft: null, terminal: 'defeat', stageCleared: false, resetStageSupport: false },
  ];

  for (const c of cases) {
    const game = {
      ...state,
      encounter: c.level,
      stage: stageForEncounter(c.level),
      phase: 'combat' as GamePhase,
      maxLevelCap: c.cap,
    };
    const step = transitionStage(game, { type: 'CHECK', outcome: c.outcome });
    assert.equal(step.kind, c.kind, `level ${c.level} cap ${c.cap} ${c.outcome}`);
    if (step.kind === 'continue') continue;
    if (step.kind !== 'settled') throw new Error('expected settled');
    assert.equal(step.draft, c.draft);
    assert.equal(step.terminal, c.terminal);
    assert.equal(step.stageCleared, c.stageCleared);
    assert.equal(step.resetStageSupport, c.resetStageSupport, `resetStageSupport at ${c.level}/${c.cap}`);
    assert.equal(step.stop, true);
    if (c.terminal) {
      assert.ok(!step.writes.some(w => w.type === 'ROLL_OFFERS'), 'terminal wins never roll offers');
    }
    if (c.resetStageSupport) {
      const resetIdx = step.writes.findIndex(w => w.type === 'RESET_STAGE_SUPPORT');
      const clearIdx = step.writes.findIndex(w => w.type === 'CLEAR_DUEL_BOOSTS');
      assert.ok(resetIdx >= 0 && resetIdx < clearIdx, 'stage support resets before duel cleanup');
    }
  }

  for (const phase of ['bounty_draft', 'power_draft', 'victory', 'defeat'] as const) {
    const step = transitionStage({ ...state, phase }, { type: 'CHECK', outcome: 'won' });
    assert.deepEqual(step, {
      kind: 'ignored',
      reason: 'not_combat',
      stop: true,
      view: deriveStage({ ...state, phase }),
      writes: [],
    });
  }
});

test('ENTER crosses stage boundaries 4->5->6, 95->96 and 99->100 with BEST tracking', () => {
  const base = { ...state, bestEncounter: 10 };
  const cases = [
    { from: 4, to: 5, fromStage: 1, toStage: 1, crossed: false, saveBest: true },
    { from: 5, to: 6, fromStage: 1, toStage: 2, crossed: true, saveBest: false },
    { from: 95, to: 96, fromStage: 19, toStage: 20, crossed: true, saveBest: true },
    { from: 99, to: 100, fromStage: 20, toStage: 20, crossed: false, saveBest: true },
    { from: 1, to: 20, fromStage: 1, toStage: 4, crossed: true, saveBest: true },
  ];
  for (const c of cases) {
    const step = transitionStage(
      { ...base, encounter: c.from, stage: c.fromStage, bestEncounter: c.to === 6 ? 10 : 10 },
      { type: 'ENTER', encounter: c.to },
    );
    assert.equal(step.kind, 'entered');
    if (step.kind !== 'entered') continue;
    assert.equal(step.crossedStage, c.crossed, `${c.from}->${c.to}`);
    assert.equal(step.resetStageSupport, c.crossed);
    assert.equal(step.view.stage, c.toStage);
    assert.equal(step.writes.some(w => w.type === 'SAVE_BEST'), c.to > 10);
    assert.equal(step.writes.some(w => w.type === 'RESET_STAGE_SUPPORT'), c.crossed);
  }
  for (const bad of [0, -1, 1.5, NaN, Infinity, GAME_LEVEL_CAP + 1]) {
    const step = transitionStage(base, { type: 'ENTER', encounter: bad });
    assert.equal(step.kind, 'ignored');
    if (step.kind === 'ignored') assert.equal(step.reason, 'invalid_encounter');
  }
});

test('bounty picks guard phase and index and order apply before heal and progression', () => {
  const offers = [BOUNTY_REWARDS[1], BOUNTY_REWARDS[0], BOUNTY_REWARDS[2]];
  const draftState = {
    ...state,
    encounter: 4,
    stage: 1,
    phase: 'bounty_draft' as GamePhase,
    pendingBounties: offers,
  };
  for (const phase of ['combat', 'power_draft', 'victory', 'defeat'] as const) {
    const step = transitionStage({ ...draftState, phase }, { type: 'PICK_BOUNTY', index: 0 });
    assert.equal(step.kind, 'ignored');
    if (step.kind === 'ignored') assert.equal(step.reason, 'wrong_phase');
  }
  for (const index of [-1, -2, 3, 99, NaN, 0.5, Infinity]) {
    const before = structuredClone({ hp: state.hero.hp, lv: state.hero.lv });
    const step = transitionStage(draftState, { type: 'PICK_BOUNTY', index });
    assert.equal(step.kind, 'ignored', `index ${index}`);
    if (step.kind === 'ignored') assert.equal(step.reason, 'invalid_choice');
    assert.deepEqual({ hp: state.hero.hp, lv: state.hero.lv }, before);
  }
  const pastCap = transitionStage(
    { ...draftState, encounter: GAME_LEVEL_CAP, stage: 20 },
    { type: 'PICK_BOUNTY', index: 0 },
  );
  assert.equal(pastCap.kind, 'ignored');
  if (pastCap.kind === 'ignored') assert.equal(pastCap.reason, 'invalid_encounter');

  const step = transitionStage(draftState, { type: 'PICK_BOUNTY', index: 0 });
  assert.equal(step.kind, 'advanced');
  if (step.kind !== 'advanced') return;
  assert.equal(step.nextEncounter, 5);
  assert.equal(step.nextStage, 1);
  assert.equal(step.crossedStage, false);
  assert.equal(step.resetStageSupport, false);
  const types = step.writes.map(w => w.type);
  assert.deepEqual(types.slice(0, 6), [
    'APPLY_BOUNTY', 'HEAL_FROM_BOUNTY', 'INCREMENT_LV', 'SOUND', 'CLEAR_OFFERS', 'HIDE_MODAL',
  ]);
  assert.equal(types.filter(t => t === 'INCREMENT_LV').length, 1);

  const cross = transitionStage(
    { ...draftState, encounter: 9, stage: 2, bestEncounter: 9 },
    { type: 'PICK_BOUNTY', index: 1 },
  );
  assert.equal(cross.kind, 'advanced');
  if (cross.kind !== 'advanced') return;
  assert.equal(cross.nextEncounter, 10);
  assert.equal(cross.nextStage, 2);
  assert.equal(cross.crossedStage, false);
  const crossStage = transitionStage(
    { ...draftState, encounter: 15, stage: 3, bestEncounter: 15 },
    { type: 'PICK_BOUNTY', index: 1 },
  );
  assert.equal(crossStage.kind, 'advanced');
  if (crossStage.kind !== 'advanced') return;
  assert.equal(crossStage.nextEncounter, 16);
  assert.equal(crossStage.nextStage, 4);
  assert.equal(crossStage.crossedStage, true);
  assert.equal(crossStage.resetStageSupport, true);
});

test('power picks guard keep, matching colors, open slots, full-tray defaults and cancel', () => {
  const snap = createAbility('snap_shot');
  const cloak = createAbility('dust_cloak');
  const jab = createAbility('spur_jab');
  const off = createAbility('sawed_off');
  const offers = [createAbility('sawed_off_gold'), createAbility('cover_gold'), createAbility('deadeye_star')];
  const base = {
    ...state,
    encounter: 5,
    stage: 1,
    phase: 'power_draft' as GamePhase,
    pendingPowers: offers,
  };
  const resolverCalls: string[] = [];
  const countingResolver = (cards: Parameters<typeof legalPowerSlots>[0], color: Parameters<typeof legalPowerSlots>[1]) => {
    resolverCalls.push(color);
    return legalPowerSlots(cards, color);
  };

  for (const bad of [-2, 3, 99, NaN, 1.5]) {
    const step = transitionStage({ ...base, hero: { ...state.hero, abilities: [snap] } }, {
      type: 'PICK_POWER', choiceIndex: bad, legalPowerSlots: countingResolver,
    });
    assert.equal(step.kind, 'ignored');
    if (step.kind === 'ignored') assert.equal(step.reason, 'invalid_choice');
  }
  assert.deepEqual(resolverCalls, [], 'invalid choice indices never consult slot rules');

  for (const count of [1, 2, 3]) {
    const cards = [snap, cloak, jab, off].slice(0, count);
    const step = transitionStage({ ...base, hero: { ...state.hero, abilities: cards } }, {
      type: 'PICK_POWER', choiceIndex: -1, legalPowerSlots,
    });
    assert.equal(step.kind, 'ignored');
    if (step.kind === 'ignored') assert.equal(step.reason, 'keep_requires_full_loadout');
  }

  const full = [snap, cloak, jab, off];
  const keep = transitionStage({ ...base, hero: { ...state.hero, abilities: full } }, {
    type: 'PICK_POWER', choiceIndex: -1, replaceSlotIndex: 2, legalPowerSlots,
  });
  assert.equal(keep.kind, 'advanced');
  if (keep.kind === 'advanced') {
    assert.equal(keep.slot, null);
    assert.deepEqual(keep.writes.slice(0, 5).map(w => w.type), [
      'HEAL_FRACTION', 'ADD_ATK', 'INCREMENT_LV', 'SOUND', 'CLEAR_OFFERS',
    ]);
    assert.deepEqual(keep.writes[0], { type: 'HEAL_FRACTION', fraction: 0.35 });
    assert.deepEqual(keep.writes[1], { type: 'ADD_ATK', amount: 3 });
  }

  // Matching color forces the matching slot even with open slots or a full tray.
  const matchingOffers = [createAbility('snap_shot_star'), createAbility('cover_gold'), createAbility('deadeye_star')];
  for (const cards of [[snap, cloak], full]) {
    const game = { ...base, hero: { ...state.hero, abilities: cards }, pendingPowers: matchingOffers };
    const auto = transitionStage(game, { type: 'PICK_POWER', choiceIndex: 0, legalPowerSlots });
    assert.equal(auto.kind, 'advanced');
    if (auto.kind === 'advanced') assert.equal(auto.slot, 0);
    for (const badSlot of [1, 2, 3, -1, NaN, 0.5]) {
      const step = transitionStage(game, {
        type: 'PICK_POWER', choiceIndex: 0, replaceSlotIndex: badSlot, legalPowerSlots,
      });
      assert.equal(step.kind, 'ignored', `matching slot ${badSlot}`);
      if (step.kind === 'ignored') assert.equal(step.reason, 'invalid_slot');
    }
  }

  // New color fills the next open slot and rejects replacing an occupied slot while space remains.
  const openGame = { ...base, hero: { ...state.hero, abilities: [snap, cloak] } };
  const append = transitionStage(openGame, { type: 'PICK_POWER', choiceIndex: 0, legalPowerSlots });
  assert.equal(append.kind, 'advanced');
  if (append.kind === 'advanced') assert.equal(append.slot, 2);
  const badAppend = transitionStage(openGame, {
    type: 'PICK_POWER', choiceIndex: 0, replaceSlotIndex: 0, legalPowerSlots,
  });
  assert.equal(badAppend.kind, 'ignored');
  if (badAppend.kind === 'ignored') assert.equal(badAppend.reason, 'invalid_slot');

  // Full tray with a new color (cactus offer, no cactus equipped) defaults to lowest tier or explicit slot.
  const fullNewColor = {
    ...base,
    hero: {
      ...state.hero,
      abilities: [createAbility('deadeye_star'), jab, off, createAbility('firecracker')],
    },
  };
  const defaultPick = transitionStage(fullNewColor, { type: 'PICK_POWER', choiceIndex: 1, legalPowerSlots });
  assert.equal(defaultPick.kind, 'advanced');
  if (defaultPick.kind === 'advanced') assert.equal(defaultPick.slot, 1);
  const tiePick = transitionStage(
    {
      ...fullNewColor,
      hero: {
        ...state.hero,
        abilities: [createAbility('deadeye_star'), off, createAbility('firecracker'), snap],
      },
    },
    { type: 'PICK_POWER', choiceIndex: 1, legalPowerSlots },
  );
  assert.equal(tiePick.kind, 'advanced');
  if (tiePick.kind === 'advanced') assert.equal(tiePick.slot, 1);
  const explicit = transitionStage(fullNewColor, {
    type: 'PICK_POWER', choiceIndex: 1, replaceSlotIndex: 3, legalPowerSlots,
  });
  assert.equal(explicit.kind, 'advanced');
  if (explicit.kind === 'advanced') assert.equal(explicit.slot, 3);
  for (const badSlot of [-1, 4, NaN, 2.5]) {
    const step = transitionStage(fullNewColor, {
      type: 'PICK_POWER', choiceIndex: 1, replaceSlotIndex: badSlot, legalPowerSlots,
    });
    assert.equal(step.kind, 'ignored');
  }

  assert.equal(defaultPowerSlot([], []), null);
  const cancel = transitionStage(base, { type: 'CANCEL_REPLACEMENT' });
  assert.equal(cancel.kind, 'ignored');
  if (cancel.kind === 'ignored') {
    assert.equal(cancel.reason, 'cancelled');
    assert.deepEqual(cancel.writes, []);
  }
});

test('heal helpers round and clamp power and bounty heals', () => {
  assert.equal(computeFractionHeal({ hp: 100, maxHp: 180 }, 0.2), 136);
  assert.equal(computeFractionHeal({ hp: 100, maxHp: 185 }, 0.2), 137);
  assert.equal(computeFractionHeal({ hp: 100, maxHp: 185 }, 0.35), 165);
  assert.equal(computeFractionHeal({ hp: 170, maxHp: 180 }, 0.35), 180);
  assert.equal(computeBountyHeal({ hp: 10, maxHp: 210, bountyHealPct: 15 }), 10 + Math.round(210 * 0.15));
  assert.equal(computeBountyHeal({ hp: 200, maxHp: 210, bountyHealPct: 25 }), 210);
});

test('real entry-point traces match machine-driven adapter for 4->5->6, support reset and provisional HP', async () => {
  // 1. Level 4 bounty with iron_constitution heals using updated max HP in both paths.
  startNewGame();
  startEncounter(4);
  state.hero.hp = 1;
  state.enemies.forEach((e, i) => { e.hp = i === 0 ? 1 : 0; });
  state.board[0].splice(0, 4, 'skull', 'skull', 'star', 'skull');
  await attemptSwap(0, 2, 0, 3);
  assert.equal(state.phase, 'bounty_draft');
  const conIdx = state.pendingBounties.findIndex(b => b.id === 'iron_constitution');
  assert.ok(conIdx >= 0);
  chooseBounty(conIdx);
  assert.equal(state.hero.hp, 33);
  assert.equal(state.encounter, 5);
  const combatTrace = snapshotGame();

  resetHarness();
  startNewGame();
  machineEnter(4);
  state.hero.hp = 1;
  state.enemies.forEach((e, i) => { e.hp = i === 0 ? 1 : 0; });
  state.board[0].splice(0, 4, 'skull', 'skull', 'star', 'skull');
  await machineAttemptSwap(0, 2, 0, 3);
  assert.equal(state.phase, 'bounty_draft');
  const machineConIdx = state.pendingBounties.findIndex(b => b.id === 'iron_constitution');
  assert.equal(machineConIdx, conIdx);
  const adv = machineChooseBounty(machineConIdx);
  assert.equal(adv.kind, 'advanced');
  assert.deepEqual(snapshotGame(), combatTrace);

  // 2. Level 5 win with banked stage support, active duel boosts and provisional HP.
  resetHarness();
  startNewGame();
  startEncounter(5);
  state.hero.lv = 5;
  state.hero.abilities = [
    createAbility('snap_shot'),
    createAbility('snap_shot_boost_maxHp'),
    createAbility('sawed_off_gold'),
  ];
  state.hero.powerBonuses.cactus = 0.2;
  applyDuelBoost(state.hero.abilities[1]);
  assert.equal(state.hero.maxHp, 210);
  state.hero.hp = 210;
  state.enemies.forEach((e, i) => { e.hp = i === 0 ? 1 : 0; });
  state.hero.abilities.forEach(a => { a.current = a.max; });
  trace.length = 0;
  await fireReadyAbilities();
  assert.equal(state.phase, 'power_draft');
  assert.deepEqual(state.hero.powerBonuses, createPowerBonuses());
  assert.equal(state.hero.maxHp, 180);
  assert.equal(state.hero.hp, 180);
  assert.equal(state.hero.provisionalHp, 0);
  const draftSaveCount = trace.filter(t => t === `save:${RUN_KEY}`).length;
  assert.equal(draftSaveCount, 1, 'the power draft transition saves the offers exactly once');

  // Pick a gold power replacing Snap Shot (or first offer) via the real combat.ts choosePower.
  const goldIdx = state.pendingPowers.findIndex(p => p.color === 'gold');
  const pickIdx = goldIdx >= 0 ? goldIdx : 0;
  const pickedColor = state.pendingPowers[pickIdx].color;
  choosePower(pickIdx);
  assert.equal(state.encounter, 6);
  assert.equal(state.stage, 2);
  assert.equal(state.phase, 'combat');
  assert.equal(state.hero.lv, 6);
  assert.ok(state.hero.abilities.some(c => c.color === pickedColor));
  const combatPowerTrace = snapshotGame();

  // Duplicate/invalid picks leave offers and state untouched in the machine adapter.
  resetHarness();
  startNewGame();
  machineEnter(5);
  state.hero.lv = 5;
  state.hero.abilities = [
    createAbility('snap_shot'),
    createAbility('snap_shot_boost_maxHp'),
    createAbility('sawed_off_gold'),
  ];
  state.hero.powerBonuses.cactus = 0.2;
  applyDuelBoost(state.hero.abilities[1]);
  state.hero.hp = 210;
  state.enemies.forEach((e, i) => { e.hp = i === 0 ? 1 : 0; });
  state.hero.abilities.forEach(a => { a.current = a.max; });
  await machineFireReadyAbilities();
  assert.equal(state.phase, 'power_draft');
  assert.deepEqual(state.hero.powerBonuses, createPowerBonuses());
  assert.equal(state.hero.maxHp, 180);
  assert.equal(state.hero.hp, 180);
  assert.equal(state.hero.provisionalHp, 0);

  const offersBefore = state.pendingPowers.map(p => p.id);
  const saveBefore = readSave(RUN_KEY);
  const invalid = machineChoosePower(0, 99);
  assert.equal(invalid.kind, 'ignored');
  const cancel = transitionStage(state, { type: 'CANCEL_REPLACEMENT' });
  assert.equal(cancel.kind, 'ignored');
  assert.deepEqual(state.pendingPowers.map(p => p.id), offersBefore);
  assert.equal(readSave(RUN_KEY), saveBefore);

  machineChoosePower(pickIdx);
  assert.deepEqual(snapshotGame(), combatPowerTrace);
});

test('real combat traces cover 95->96, 99->100, cap 3, cap 5 and loss on a fifth level', async () => {
  // 95 -> 96: power draft clears stage 19 support, then entering 96 opens stage 20.
  startNewGame();
  startEncounter(95);
  state.hero.powerBonuses.tonic = 0.3;
  state.enemies.forEach((e, i) => { e.hp = i === 0 ? 1 : 0; });
  state.hero.abilities[0].current = 6;
  await fireReadyAbilities();
  assert.equal(state.phase, 'power_draft');
  assert.equal(state.hero.powerBonuses.tonic, 0, 'stage 19 support reset on fifth win');
  assert.equal(state.encounter, 95);
  assert.equal(state.stage, 19);
  machineChoosePower(0);
  assert.equal(state.encounter, 96);
  assert.equal(state.stage, 20);
  assert.equal(state.phase, 'combat');

  // 99 -> 100: bounty draft then level 100 campaign victory.
  machineEnter(99);
  state.hero.abilities = [createAbility('snap_shot')];
  state.enemies.forEach((e, i) => { e.hp = i === 0 ? 1 : 0; });
  state.hero.abilities[0].current = 6;
  await machineFireReadyAbilities();
  assert.equal(state.phase, 'bounty_draft');
  machineChooseBounty(0);
  assert.equal(state.encounter, 100);
  assert.equal(state.stage, 20);
  state.hero.powerBonuses.gold = 0.1;
  state.enemies.forEach(e => { e.hp = 0; });
  machineCheckEncounterEnd();
  assert.equal(state.phase, 'victory');
  assert.equal(state.hero.powerBonuses.gold, 0, 'level 100 win resets stage 20 support even at cap');
  assert.equal(readSave(RUN_KEY), null);
  assert.ok(trace.includes('score:100'));

  // Cap 3: mid-stage win ends the run immediately without a draft or stage-support reset.
  resetHarness();
  startNewGame();
  state.maxLevelCap = 3;
  machineEnter(3);
  state.hero.powerBonuses.gold = 0.2;
  state.enemies.forEach(e => { e.hp = 0; });
  machineCheckEncounterEnd();
  assert.equal(state.phase, 'victory');
  assert.equal(state.hero.powerBonuses.gold, 0.2);
  assert.equal(state.pendingBounties.length, 0);
  assert.ok(!trace.some(t => t.startsWith('score:')));

  // Cap 5: fifth-level win ends the run immediately AND resets stage support.
  resetHarness();
  startNewGame();
  state.maxLevelCap = 5;
  machineEnter(5);
  state.hero.powerBonuses.gold = 0.3;
  state.enemies.forEach(e => { e.hp = 0; });
  machineCheckEncounterEnd();
  assert.equal(state.phase, 'victory');
  assert.deepEqual(state.hero.powerBonuses, createPowerBonuses());
  assert.equal(state.pendingPowers.length, 0);
  assert.equal(readSave(RUN_KEY), null);
  assert.ok(!trace.some(t => t.startsWith('score:')));

  // Loss on a fifth level aborts without resetting stage support or clearing offers via draft.
  resetHarness();
  startNewGame();
  machineEnter(5);
  state.hero.powerBonuses.star = 0.15;
  state.hero.hp = 0;
  machineCheckEncounterEnd();
  assert.equal(state.phase, 'defeat');
  assert.equal(state.hero.powerBonuses.star, 0.15);
  assert.equal(state.pendingPowers.length, 0);
  assert.equal(readSave(RUN_KEY), null);
  assert.ok(trace.includes('score:5'));

  // Real attemptSwap defeat at level 5 through combat.ts.
  resetHarness();
  startNewGame();
  startEncounter(5);
  state.hero.powerBonuses.star = 0.15;
  state.hero.hp = 1;
  state.board = Array.from({ length: ROWS }, (_, r) =>
    Array.from({ length: COLS }, (_, c) => TILE_TYPES[(r + c) % TILE_TYPES.length]));
  state.board[0].splice(0, 4, 'gold', 'gold', 'star', 'gold');
  state.board[6].splice(0, 4, 'skull', 'skull', 'star', 'skull');
  await attemptSwap(0, 2, 0, 3);
  assert.equal(state.phase, 'defeat');
  assert.equal(state.hero.powerBonuses.star, 0.15);
  assert.equal(state.isBusy, true);
});

test('real fireReadyAbilities matches machineFireReadyAbilities across 20-level stage boundary', async () => {
  for (const level of [19, 20]) {
    const runOnce = async (machine: boolean) => {
      resetHarness();
      startNewGame();
      state.hero.abilities = [createAbility('snap_shot'), createAbility('sawed_off_gold')];
      if (machine) machineEnter(level);
      else startEncounter(level);
      state.hero.powerBonuses.gold = 0.1;
      state.enemies.forEach((e, i) => { e.hp = i === 0 ? 1 : 0; });
      state.hero.abilities[0].current = 6;
      state.hero.abilities[1].current = 7;
      if (machine) await machineFireReadyAbilities();
      else await fireReadyAbilities();
      return snapshotGame();
    };
    const real = await runOnce(false);
    const machine = await runOnce(true);
    assert.deepEqual(machine, real, `level ${level} fireReadyAbilities equivalence`);
    if (level === 20) {
      assert.equal(real.phase, 'power_draft');
      assert.deepEqual(real.powerBonuses, createPowerBonuses());
    } else {
      assert.equal(real.phase, 'bounty_draft');
      assert.equal(real.powerBonuses.gold, 0.2);
    }
  }
});
