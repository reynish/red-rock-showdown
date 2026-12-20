import assert from 'node:assert/strict';
import test from 'node:test';
import { SoundFX } from '../src/audio/sound-fx';
import { createAbility, productivePowerSlots } from '../src/data/abilities';
import { BOUNTY_REWARDS } from '../src/data/bounties';
import {
  attemptSwap,
  chooseBounty,
  choosePower,
  fireReadyAbilities,
  startEncounter,
  startNewGame,
} from '../src/engine/combat';
import { loadHighScores } from '../src/engine/scores';
import { applyDuelBoost, createPowerBonuses, state } from '../src/engine/state';
import { readSave } from '../src/engine/storage';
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
} from '../src/engine/stage';
import {
  COLS,
  GAME_LEVEL_CAP,
  ROWS,
  TILE_TYPES,
  type GamePhase,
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

async function winCurrentEncounter(): Promise<void> {
  state.enemies.forEach((enemy, index) => { enemy.hp = index === 0 ? 1 : 0; });
  state.hero.abilities[0].current = state.hero.abilities[0].max;
  await fireReadyAbilities();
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
  const snap = createAbility('firecracker');
  const cloak = createAbility('dust_cloak');
  const jab = createAbility('spur_jab');
  const off = createAbility('sawed_off');
  const offers = [createAbility('sawed_off_dynamite'), createAbility('cover_dynamite'), createAbility('dynamite_toss_star')];
  const base = {
    ...state,
    encounter: 5,
    stage: 1,
    phase: 'power_draft' as GamePhase,
    pendingPowers: offers,
  };
  const resolverCalls: string[] = [];
  const countingResolver = (cards: Parameters<typeof productivePowerSlots>[0], card: Parameters<typeof productivePowerSlots>[1]) => {
    resolverCalls.push(card.color);
    return productivePowerSlots(cards, card);
  };

  for (const bad of [-2, 3, 99, NaN, 1.5]) {
    const step = transitionStage({ ...base, hero: { ...state.hero, abilities: [snap] } }, {
      type: 'PICK_POWER', choiceIndex: bad, legalPowerSlots: countingResolver,
    });
    assert.equal(step.kind, 'ignored');
    if (step.kind === 'ignored') assert.equal(step.reason, 'invalid_choice');
  }
  assert.deepEqual(resolverCalls, [], 'invalid choice indices never consult slot rules');

  for (const count of [1, 2]) {
    const cards = [snap, cloak, jab].slice(0, count);
    const step = transitionStage({ ...base, hero: { ...state.hero, abilities: cards } }, {
      type: 'PICK_POWER', choiceIndex: -1, legalPowerSlots: productivePowerSlots,
    });
    assert.equal(step.kind, 'ignored');
    if (step.kind === 'ignored') assert.equal(step.reason, 'keep_requires_full_loadout');
  }

  const full = [snap, cloak, jab];
  const keep = transitionStage({ ...base, hero: { ...state.hero, abilities: full } }, {
    type: 'PICK_POWER', choiceIndex: -1, replaceSlotIndex: 2, legalPowerSlots: productivePowerSlots,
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
  const matchingOffers = [createAbility('dynamite_toss_tonic'), createAbility('cover_dynamite'), createAbility('dynamite_toss_star')];
  for (const cards of [[snap, cloak], full]) {
    const game = { ...base, hero: { ...state.hero, abilities: cards }, pendingPowers: matchingOffers };
    const auto = transitionStage(game, { type: 'PICK_POWER', choiceIndex: 0, legalPowerSlots: productivePowerSlots });
    assert.equal(auto.kind, 'advanced');
    if (auto.kind === 'advanced') assert.equal(auto.slot, 0);
    for (const badSlot of [1, 2, 3, -1, NaN, 0.5]) {
      const step = transitionStage(game, {
        type: 'PICK_POWER', choiceIndex: 0, replaceSlotIndex: badSlot, legalPowerSlots: productivePowerSlots,
      });
      assert.equal(step.kind, 'ignored', `matching slot ${badSlot}`);
      if (step.kind === 'ignored') assert.equal(step.reason, 'invalid_slot');
    }
  }

  // New color fills the next open slot and rejects replacing an occupied slot while space remains.
  const openGame = { ...base, hero: { ...state.hero, abilities: [snap, cloak] } };
  const append = transitionStage(openGame, { type: 'PICK_POWER', choiceIndex: 0, legalPowerSlots: productivePowerSlots });
  assert.equal(append.kind, 'advanced');
  if (append.kind === 'advanced') assert.equal(append.slot, 2);
  const badAppend = transitionStage(openGame, {
    type: 'PICK_POWER', choiceIndex: 0, replaceSlotIndex: 0, legalPowerSlots: productivePowerSlots,
  });
  assert.equal(badAppend.kind, 'ignored');
  if (badAppend.kind === 'ignored') assert.equal(badAppend.reason, 'invalid_slot');

  // Full tray with a new color (cactus offer, no cactus equipped) defaults to lowest tier or explicit slot.
  const fullNewColor = {
    ...base,
    hero: {
      ...state.hero,
      abilities: [createAbility('dynamite_toss_tonic'), jab, off],
    },
  };
  const defaultPick = transitionStage(fullNewColor, { type: 'PICK_POWER', choiceIndex: 1, legalPowerSlots: productivePowerSlots });
  assert.equal(defaultPick.kind, 'advanced');
  if (defaultPick.kind === 'advanced') assert.equal(defaultPick.slot, 1);
  const tiePick = transitionStage(
    {
      ...fullNewColor,
      hero: {
        ...state.hero,
        abilities: [createAbility('dynamite_toss_tonic'), off, jab],
      },
    },
    { type: 'PICK_POWER', choiceIndex: 1, legalPowerSlots: productivePowerSlots },
  );
  assert.equal(tiePick.kind, 'advanced');
  if (tiePick.kind === 'advanced') assert.equal(tiePick.slot, 1);
  const explicit = transitionStage(fullNewColor, {
    type: 'PICK_POWER', choiceIndex: 1, replaceSlotIndex: 2, legalPowerSlots: productivePowerSlots,
  });
  assert.equal(explicit.kind, 'advanced');
  if (explicit.kind === 'advanced') assert.equal(explicit.slot, 2);
  for (const badSlot of [-1, 3, NaN, 2.5]) {
    const step = transitionStage(fullNewColor, {
      type: 'PICK_POWER', choiceIndex: 1, replaceSlotIndex: badSlot, legalPowerSlots: productivePowerSlots,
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

test('live combat entry points cover 4->5->6 bounty and power progression, support reset and provisional HP', async () => {
  // 1. Level 4 bounty with iron_constitution heals using updated max HP.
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
  assert.equal(state.stage, 1);

  // 2. Level 5 win with banked stage support, active duel boosts and provisional HP.
  startEncounter(5);
  state.hero.lv = 5;
  state.hero.abilities = [
    createAbility('firecracker'),
    createAbility('firecracker_boost_maxHp'),
    createAbility('sawed_off_dynamite'),
  ];
  state.hero.powerBonuses.cactus = 0.2;
  applyDuelBoost(state.hero.abilities[1]);
  assert.equal(state.hero.maxHp, 240);
  state.hero.hp = 240;
  state.hero.shield = 18;
  state.enemies.forEach((e, i) => { e.hp = i === 0 ? 1 : 0; });
  state.hero.abilities.forEach(a => { a.current = a.max; });
  trace.length = 0;
  await fireReadyAbilities();
  assert.equal(state.phase, 'power_draft');
  assert.deepEqual(state.hero.powerBonuses, createPowerBonuses());
  assert.equal(state.hero.maxHp, 210);
  assert.equal(state.hero.hp, 210);
  assert.equal(state.hero.provisionalHp, 0);
  assert.equal(JSON.parse(readSave(RUN_KEY)!).hero.shield, 0);
  assert.equal(trace.filter(t => t === `save:${RUN_KEY}`).length, 1, 'power draft saves offers exactly once');

  const redIdx = state.pendingPowers.findIndex(p => p.color === 'dynamite');
  const pickIdx = redIdx >= 0 ? redIdx : 0;
  const pickedColor = state.pendingPowers[pickIdx].color;
  const offersBefore = state.pendingPowers.map(p => p.id);
  const saveBefore = readSave(RUN_KEY);
  choosePower(0, 99);
  assert.equal(state.phase, 'power_draft');
  assert.deepEqual(state.pendingPowers.map(p => p.id), offersBefore);
  assert.equal(readSave(RUN_KEY), saveBefore);
  assert.equal(transitionStage(state, { type: 'CANCEL_REPLACEMENT' }).kind, 'ignored');
  assert.deepEqual(state.pendingPowers.map(p => p.id), offersBefore);

  choosePower(pickIdx);
  assert.equal(state.encounter, 6);
  assert.equal(state.stage, 2);
  assert.equal(state.phase, 'combat');
  assert.equal(state.hero.lv, 6);
  assert.ok(state.hero.abilities.some(c => c.color === pickedColor));
});

test('live combat entry points cover 95->96, 99->100, cap 3, cap 5 and loss on a fifth level', async () => {
  // 95 -> 96: power draft clears stage 19 support, then entering 96 opens stage 20.
  startNewGame();
  startEncounter(95);
  state.hero.powerBonuses.tonic = 0.3;
  await winCurrentEncounter();
  assert.equal(state.phase, 'power_draft');
  assert.equal(state.hero.powerBonuses.tonic, 0, 'stage 19 support reset on fifth win');
  assert.equal(state.encounter, 95);
  assert.equal(state.stage, 19);
  choosePower(0);
  assert.equal(state.encounter, 96);
  assert.equal(state.stage, 20);
  assert.equal(state.phase, 'combat');

  // 99 -> 100: bounty draft then level 100 campaign victory.
  startEncounter(99);
  state.hero.abilities = [createAbility('firecracker')];
  await winCurrentEncounter();
  assert.equal(state.phase, 'bounty_draft');
  chooseBounty(0);
  assert.equal(state.encounter, 100);
  assert.equal(state.stage, 20);
  state.hero.powerBonuses.dynamite = 0.1;
  await winCurrentEncounter();
  assert.equal(state.phase, 'victory');
  assert.equal(state.hero.powerBonuses.dynamite, 0, 'level 100 win resets stage 20 support even at cap');
  assert.equal(readSave(RUN_KEY), null);
  assert.deepEqual(loadHighScores().map(s => s.level), [100]);

  // Cap 3: mid-stage win ends the run immediately without a draft or stage-support reset.
  resetHarness();
  startNewGame();
  state.maxLevelCap = 3;
  startEncounter(3);
  state.hero.powerBonuses.dynamite = 0.2;
  await winCurrentEncounter();
  assert.equal(state.phase, 'victory');
  assert.equal(state.hero.powerBonuses.dynamite, 0.2);
  assert.equal(state.pendingBounties.length, 0);
  assert.equal(readSave(RUN_KEY), null);
  assert.deepEqual(loadHighScores(), []);

  // Cap 5: fifth-level win ends the run immediately AND resets stage support.
  resetHarness();
  startNewGame();
  state.maxLevelCap = 5;
  startEncounter(5);
  state.hero.powerBonuses.dynamite = 0.3;
  await winCurrentEncounter();
  assert.equal(state.phase, 'victory');
  assert.deepEqual(state.hero.powerBonuses, createPowerBonuses());
  assert.equal(state.pendingPowers.length, 0);
  assert.equal(readSave(RUN_KEY), null);
  assert.deepEqual(loadHighScores(), []);

  // Loss on a fifth level aborts without resetting stage support or opening a draft.
  resetHarness();
  startNewGame();
  startEncounter(5);
  state.hero.powerBonuses.star = 0.15;
  state.hero.hp = 1;
  state.turn = 'enemy';
  const enemyShot = createAbility('firecracker');
  enemyShot.current = enemyShot.max;
  state.enemies[0].abilities = [enemyShot];
  state.board = Array.from({ length: ROWS }, (_, r) =>
    Array.from({ length: COLS }, (_, c) => TILE_TYPES[(r * 3 + c * 2) % TILE_TYPES.length]));
  await fireReadyAbilities();
  assert.equal(state.phase, 'defeat');
  assert.equal(state.hero.powerBonuses.star, 0.15);
  assert.equal(state.pendingPowers.length, 0);
  assert.equal(readSave(RUN_KEY), null);
  assert.deepEqual(loadHighScores().map(s => s.level), [5]);

  // attemptSwap defeat at level 5 through combat.ts.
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

test('live fireReadyAbilities expires support at the 19->20 stage boundary', async () => {
  for (const [level, expectedPhase, expectedRed] of [
    [19, 'bounty_draft', 0.2],
    [20, 'power_draft', 0],
  ] as const) {
    resetHarness();
    startNewGame();
    state.hero.abilities = [createAbility('firecracker'), createAbility('sawed_off_dynamite')];
    startEncounter(level);
    state.hero.powerBonuses.dynamite = 0.1;
    state.enemies.forEach((e, i) => { e.hp = i === 0 ? 1 : 0; });
    state.hero.abilities[0].current = 7;
    state.hero.abilities[1].current = 7;
    await fireReadyAbilities();
    assert.equal(state.phase, expectedPhase);
    assert.equal(state.hero.powerBonuses.dynamite, expectedRed, `level ${level}`);
  }
});
