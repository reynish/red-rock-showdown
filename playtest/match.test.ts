import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility } from '../src/data/abilities';
import { BOUNTY_REWARDS } from '../src/data/bounties';
import { dealDamageToEnemy } from '../src/engine/actions';
import { decodeCheckpoint, encodeCheckpoint } from '../src/engine/checkpoint';
import {
  attemptSwap,
  chooseBounty,
  choosePower,
  fireReadyAbilities,
  selectTargetEnemy,
  startEncounter,
  startNewGame,
} from '../src/engine/combat';
import { applyDuelBoost, clearDuelBoosts, createPowerBonuses, getTargetEnemy, state } from '../src/engine/state';
import {
  createMatchState,
  evaluateMatchOutcome,
  findLivingEnemy,
  isStageFinalLevel,
  stageForEncounter,
  transitionMatch,
  type MatchEvent,
  type MatchOperation,
  type MatchState,
} from '../src/engine/match';
import { findAllValidMoves, findMatches } from '../src/engine/board';
import { GAME_LEVEL_CAP, POWER_UNLOCK_INTERVAL, type GamePhase } from '../src/types';
import { loadHighScores } from '../src/engine/scores';

const RUN_KEY = 'deadeye_current_run';
const BEST_KEY = 'deadeye_best_level';
const NON_COMBAT_PHASES: readonly GamePhase[] = ['bounty_draft', 'power_draft', 'victory', 'defeat'];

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
  state.bestEncounter = 1;
});

test.afterEach(() => {
  test.mock.restoreAll();
  Reflect.deleteProperty(globalThis, 'window');
});

function fighting(encounter = 1): MatchState {
  return { status: 'fighting', encounter, stage: stageForEncounter(encounter) };
}

function checkEvent(overrides: Partial<Extract<MatchEvent, { type: 'CHECK' }>> = {}): Extract<MatchEvent, { type: 'CHECK' }> {
  return { type: 'CHECK', phase: 'combat', heroHp: 100, enemies: [{ hp: 50 }], bestEncounter: 1, ...overrides };
}

test('evaluateMatchOutcome returns continue, won, or lost with hero death taking priority on simultaneous KO', () => {
  assert.equal(evaluateMatchOutcome({ heroHp: 1, enemies: [{ hp: 1 }, { hp: 0 }] }), 'continue');
  assert.equal(evaluateMatchOutcome({ heroHp: 180, enemies: [{ hp: 0 }, { hp: 0 }] }), 'won');
  assert.equal(evaluateMatchOutcome({ heroHp: 1, enemies: [{ hp: 0 }, { hp: -5 }] }), 'won');
  assert.equal(evaluateMatchOutcome({ heroHp: 0, enemies: [{ hp: 10 }] }), 'lost');
  assert.equal(evaluateMatchOutcome({ heroHp: -3, enemies: [{ hp: 0 }, { hp: 0 }] }), 'lost');
  assert.equal(evaluateMatchOutcome({ heroHp: 0, enemies: [{ hp: 0 }] }), 'lost');
});

test('stage derivation and stage-final detection follow POWER_UNLOCK_INTERVAL across the campaign', () => {
  assert.equal(POWER_UNLOCK_INTERVAL, 5);
  for (const [encounter, stage, final] of [
    [1, 1, false],
    [4, 1, false],
    [5, 1, true],
    [6, 2, false],
    [10, 2, true],
    [95, 19, true],
    [96, 20, false],
    [99, 20, false],
    [100, 20, true],
  ] as const) {
    assert.equal(stageForEncounter(encounter), stage, `stage ${encounter}`);
    assert.equal(isStageFinalLevel(encounter), final, `final ${encounter}`);
  }
});

test('findLivingEnemy prefers the requested living target and falls back to the first living enemy', () => {
  const enemies = [
    { id: 'a', hp: 0 },
    { id: 'b', hp: 20 },
    { id: 'c', hp: 30 },
  ];
  assert.equal(findLivingEnemy(enemies, 'c')?.id, 'c');
  assert.equal(findLivingEnemy(enemies, 'a')?.id, 'b');
  assert.equal(findLivingEnemy(enemies, 'missing')?.id, 'b');
  assert.equal(findLivingEnemy(enemies, null)?.id, 'b');
  assert.equal(findLivingEnemy([{ id: 'a', hp: 0 }], 'a'), null);
  assert.equal(findLivingEnemy([], null), null);
});

test('ENTER initializes Fighting with ordered resets, stage-boundary support reset, and single save', () => {
  const crossing = transitionMatch(createMatchState(4), {
    type: 'ENTER',
    encounter: 5,
    currentStage: 1,
    bestEncounter: 4,
  });
  assert.equal(crossing.accepted, true);
  assert.equal(crossing.stop, false);
  assert.deepEqual(crossing.next, { status: 'fighting', encounter: 5, stage: 1 });

  const crossBoundary = transitionMatch(fighting(4), {
    type: 'ENTER',
    encounter: 6,
    currentStage: 1,
    bestEncounter: 5,
  });
  assert.deepEqual(crossBoundary.next, { status: 'fighting', encounter: 6, stage: 2 });
  assert.deepEqual(crossBoundary.operations, [
    { kind: 'effect', type: 'clearDuelBoosts' },
    { kind: 'write', type: 'encounter', value: 6 },
    { kind: 'effect', type: 'recordBest', encounter: 6 },
    { kind: 'effect', type: 'resetHeroPowerBonuses' },
    { kind: 'write', type: 'stage', value: 2 },
    { kind: 'write', type: 'phase', value: 'combat' },
    { kind: 'write', type: 'turn', value: 'player' },
    { kind: 'write', type: 'ap', value: 1 },
    { kind: 'write', type: 'pendingExtraTurn', value: false },
    { kind: 'write', type: 'busy', value: false },
    { kind: 'write', type: 'clearSelection' },
    { kind: 'effect', type: 'clearPendingChoices' },
    { kind: 'effect', type: 'resetEnemyPowerBonuses' },
    { kind: 'effect', type: 'resetHeroShieldAndCharge' },
    { kind: 'effect', type: 'spawnEncounter', encounter: 6 },
    { kind: 'effect', type: 'focusFirstEnemy' },
    { kind: 'effect', type: 'initBoard' },
    { kind: 'effect', type: 'save' },
    { kind: 'effect', type: 'render' },
  ]);

  for (const [from, to] of [[1, 2], [4, 5], [5, 5], [5, 6], [95, 96], [99, 100]] as const) {
    const decision = transitionMatch(fighting(from), {
      type: 'ENTER',
      encounter: to,
      currentStage: stageForEncounter(from),
      bestEncounter: to,
    });
    assert.equal(decision.accepted, true);
    assert.equal(decision.next.stage, stageForEncounter(to));
    assert.equal(
      decision.operations.some(op => op.type === 'resetHeroPowerBonuses'),
      stageForEncounter(from) !== stageForEncounter(to),
      `${from} -> ${to} stage support reset`,
    );
    assert.equal(decision.operations.some(op => op.type === 'recordBest'), false, `${from} -> ${to} best already recorded`);
    assert.equal(decision.operations.filter(op => op.type === 'save').length, 1);
  }
});

test('CHECK returns continue, won, or lost and stops immediately outside combat or after an outcome', () => {
  const current = fighting(3);
  const cont = transitionMatch(current, checkEvent());
  assert.deepEqual(cont, {
    accepted: true,
    stop: false,
    outcome: 'continue',
    stageCleared: false,
    next: current,
    operations: [],
  });

  for (const phase of NON_COMBAT_PHASES) {
    const stopped = transitionMatch(current, checkEvent({ phase, enemies: [{ hp: 0 }] }));
    assert.equal(stopped.accepted, false, phase);
    assert.equal(stopped.stop, true, phase);
    assert.equal(stopped.outcome, null, phase);
    assert.deepEqual(stopped.operations, [], phase);
  }

  for (const status of ['won', 'lost'] as const) {
    const repeated = transitionMatch({ ...current, status }, checkEvent({ heroHp: 0, enemies: [{ hp: 0 }] }));
    assert.equal(repeated.accepted, false, status);
    assert.equal(repeated.stop, true, status);
    assert.equal(repeated.outcome, null, status);
    assert.deepEqual(repeated.operations, [], status);
  }
  assert.equal(transitionMatch(createMatchState(1), checkEvent()).stop, true);
});

test('CHECK won locks, clears duel boosts before HUD refresh, records BEST, and resets stage support only on fifth wins', () => {
  for (const encounter of [1, 4, 5, 6, 95, 96, 99, 100]) {
    const decision = transitionMatch(fighting(encounter), checkEvent({ enemies: [{ hp: 0 }, { hp: 0 }] }));
    const stageCleared = encounter % POWER_UNLOCK_INTERVAL === 0;
    assert.equal(decision.accepted, true, `level ${encounter}`);
    assert.equal(decision.stop, true);
    assert.equal(decision.outcome, 'won');
    assert.equal(decision.stageCleared, stageCleared);
    assert.equal(decision.next.status, 'won');
    assert.deepEqual(
      decision.operations,
      [
        { kind: 'write', type: 'busy', value: true },
        ...(stageCleared ? [{ kind: 'effect', type: 'resetHeroPowerBonuses' } as const] : []),
        { kind: 'effect', type: 'clearDuelBoosts' },
        { kind: 'effect', type: 'renderHud' },
        { kind: 'effect', type: 'recordBest', encounter },
      ],
      `level ${encounter} cleanup order`,
    );
  }
});

test('CHECK lost locks and strips boosts without stage support reset or retry, even on a fifth level', () => {
  for (const encounter of [1, 5, 10, 100]) {
    const decision = transitionMatch(fighting(encounter), checkEvent({ heroHp: 0, enemies: [{ hp: 0 }] }));
    assert.equal(decision.accepted, true);
    assert.equal(decision.stop, true);
    assert.equal(decision.outcome, 'lost', 'simultaneous KO prioritizes defeat');
    assert.equal(decision.stageCleared, false);
    assert.equal(decision.next.status, 'lost');
    assert.deepEqual(decision.operations, [
      { kind: 'effect', type: 'clearDuelBoosts' },
      { kind: 'effect', type: 'renderHud' },
      { kind: 'write', type: 'busy', value: true },
    ]);
  }
});

test('TARGET accepts living enemies even while busy without changing turn, AP, or checkpoint', () => {
  const enemies = [{ id: 'e0', hp: 0 }, { id: 'e1', hp: 25 }];
  const current = fighting(2);
  const decision = transitionMatch(current, { type: 'TARGET', phase: 'combat', enemyId: 'e1', enemies });
  assert.equal(decision.accepted, true);
  assert.equal(decision.stop, false);
  assert.equal(decision.next, current);
  assert.deepEqual(decision.operations, [
    { kind: 'write', type: 'targetEnemyId', value: 'e1' },
    { kind: 'effect', type: 'renderEnemies' },
  ]);
  assert.equal(decision.operations.some(op => op.type === 'save' || op.type === 'turn' || op.type === 'ap' || op.type === 'busy'), false);

  for (const enemyId of ['e0', 'unknown']) {
    const rejected = transitionMatch(current, { type: 'TARGET', phase: 'combat', enemyId, enemies });
    assert.equal(rejected.accepted, false);
    assert.equal(rejected.stop, false);
    assert.deepEqual(rejected.operations, []);
  }
  for (const phase of NON_COMBAT_PHASES) {
    assert.equal(transitionMatch(current, { type: 'TARGET', phase, enemyId: 'e1', enemies }).accepted, false);
  }
});

function applyMatchOperationForTest(op: MatchOperation): void {
  if (op.kind === 'write') {
    switch (op.type) {
      case 'encounter': state.encounter = op.value; return;
      case 'stage': state.stage = op.value; return;
      case 'phase': state.phase = op.value; return;
      case 'turn': state.turn = op.value; return;
      case 'ap': state.ap = op.value; return;
      case 'pendingExtraTurn': state.pendingExtraTurn = op.value; return;
      case 'busy': state.isBusy = op.value; return;
      case 'clearSelection': state.selected = null; return;
      case 'targetEnemyId': state.targetEnemyId = op.value; return;
    }
  }
  switch (op.type) {
    case 'clearDuelBoosts': clearDuelBoosts(); return;
    case 'recordBest':
      if (op.encounter > state.bestEncounter) state.bestEncounter = op.encounter;
      storage.set(BEST_KEY, String(state.bestEncounter));
      return;
    case 'resetHeroPowerBonuses': state.hero.powerBonuses = createPowerBonuses(); return;
    case 'resetEnemyPowerBonuses': state.enemyPowerBonuses = createPowerBonuses(); return;
    case 'resetHeroShieldAndCharge':
      state.hero.shield = 0;
      state.hero.abilities.forEach(card => { card.current = 0; });
      return;
    case 'clearPendingChoices':
      state.pendingBounties = [];
      state.pendingPowers = [];
      return;
    case 'focusFirstEnemy':
      state.targetEnemyId = findLivingEnemy(state.enemies, null)?.id ?? null;
      return;
    case 'save':
      storage.set(RUN_KEY, encodeCheckpoint(state));
      return;
    case 'spawnEncounter':
    case 'initBoard':
    case 'render':
    case 'renderHud':
    case 'renderEnemies':
      return;
  }
}

test('machine-driven ENTER and CHECK cleanup match live startEncounter and checkEncounterEnd state', () => {
  const prepareUpgrades = () => {
    state.hero.lv = 6;
    state.hero.atk = 26;
    state.hero.abilityMult = 1.25;
    state.hero.bountyHealPct = 25;
    state.hero.hp = 95;
    state.hero.shield = 40;
    state.hero.powerBonuses.gold = 0.15;
    state.hero.powerBonuses.tonic = 0.22;
    state.hero.abilities = ['snap_shot', 'dust_cloak', 'sawed_off', 'spur_jab'].map(createAbility);
    state.hero.abilities[0].current = 4;
    state.hero.abilities[1].current = 6;
    applyDuelBoost(createAbility('dust_cloak_boost_maxHp'));
    state.enemyPowerBonuses.star = 0.15;
    state.pendingExtraTurn = true;
    state.turn = 'enemy';
    state.ap = 3;
    state.selected = { r: 2, c: 2 };
  };

  startEncounter(7);
  prepareUpgrades();
  const writes = test.mock.method(window.localStorage, 'setItem');
  startEncounter(11);
  const runWrites = writes.mock.calls.filter(call => call.arguments[0] === RUN_KEY).length;
  const live = {
    encounter: state.encounter,
    stage: state.stage,
    phase: state.phase,
    turn: state.turn,
    ap: state.ap,
    busy: state.isBusy,
    pendingExtraTurn: state.pendingExtraTurn,
    selected: state.selected,
    heroHp: state.hero.hp,
    heroMaxHp: state.hero.maxHp,
    heroAtk: state.hero.atk,
    heroLv: state.hero.lv,
    heroShield: state.hero.shield,
    provisionalHp: state.hero.provisionalHp,
    heroBonuses: { ...state.hero.powerBonuses },
    enemyBonuses: { ...state.enemyPowerBonuses },
    charges: state.hero.abilities.map(card => card.current),
    loadout: state.hero.abilities.map(card => card.id),
  };
  assert.equal(runWrites, 1);
  assert.deepEqual(live, {
    encounter: 11,
    stage: 3,
    phase: 'combat',
    turn: 'player',
    ap: 1,
    busy: false,
    pendingExtraTurn: false,
    selected: null,
    heroHp: 95,
    heroMaxHp: 180,
    heroAtk: 26,
    heroLv: 6,
    heroShield: 0,
    provisionalHp: 0,
    heroBonuses: createPowerBonuses(),
    enemyBonuses: createPowerBonuses(),
    charges: [0, 0, 0, 0],
    loadout: ['snap_shot', 'dust_cloak', 'sawed_off', 'spur_jab'],
  });

  startEncounter(7);
  prepareUpgrades();
  const decision = transitionMatch(fighting(7), {
    type: 'ENTER',
    encounter: 11,
    currentStage: state.stage,
    bestEncounter: state.bestEncounter,
  });
  decision.next = { ...decision.next };
  for (const op of decision.operations) {
    if (op.type === 'spawnEncounter') {
      state.enemies = state.enemies.map(enemy => ({ ...enemy, shield: 0 }));
    } else {
      applyMatchOperationForTest(op);
    }
  }
  assert.equal(state.encounter, live.encounter);
  assert.equal(state.stage, live.stage);
  assert.equal(state.hero.hp, live.heroHp);
  assert.equal(state.hero.maxHp, live.heroMaxHp);
  assert.equal(state.hero.shield, live.heroShield);
  assert.deepEqual(state.hero.powerBonuses, live.heroBonuses);
  assert.deepEqual(state.enemyPowerBonuses, live.enemyBonuses);
  assert.deepEqual(state.hero.abilities.map(card => card.current), live.charges);
});

test('live stage boundaries 4->5->6, 95->96, and 99->100 reset stage support only when the stage changes', () => {
  for (const [from, to, resets] of [
    [4, 5, false],
    [5, 6, true],
    [95, 96, true],
    [99, 100, false],
  ] as const) {
    startEncounter(from);
    state.hero.powerBonuses.gold = 0.22;
    startEncounter(to);
    assert.equal(state.stage, stageForEncounter(to), `${from}->${to} stage`);
    assert.equal(state.hero.powerBonuses.gold, resets ? 0 : 0.22, `${from}->${to} support`);
    assert.ok(findMatches().matchedList.length === 0 && findAllValidMoves().length > 0);
  }
});

test('living target selection works while busy without saving and death retargets the first living enemy', () => {
  startEncounter(3);
  const [first, second] = state.enemies;
  const writes = test.mock.method(window.localStorage, 'setItem');
  state.isBusy = true;
  state.turn = 'enemy';
  state.ap = 2;

  assert.equal(selectTargetEnemy(second.id), true);
  assert.equal(state.targetEnemyId, second.id);
  assert.equal(state.turn, 'enemy');
  assert.equal(state.ap, 2);
  assert.equal(selectTargetEnemy('missing'), false);
  dealDamageToEnemy(second, 9999);
  assert.equal(second.hp, 0);
  assert.equal(selectTargetEnemy(second.id), false);
  assert.equal(state.targetEnemyId, first.id, 'death retargets first living enemy');
  assert.equal(writes.mock.callCount(), 0, 'target changes and death retargets do not checkpoint');

  dealDamageToEnemy(first, 9999);
  assert.equal(getTargetEnemy(), null);
  assert.equal(state.targetEnemyId, null);
});

test('standalone fireReadyAbilities ends combat on a win, stripping provisional HP before the draft and saving once', async () => {
  startEncounter(1);
  const writes = test.mock.method(window.localStorage, 'setItem');
  applyDuelBoost(createAbility('dust_cloak_boost_maxHp'));
  assert.equal(state.hero.provisionalHp, 30);
  state.enemies[0].hp = 1;
  state.hero.abilities[0].current = state.hero.abilities[0].max;

  await fireReadyAbilities();
  assert.equal(state.phase, 'bounty_draft');
  assert.equal(state.isBusy, true);
  assert.equal(state.hero.provisionalHp, 0);
  assert.equal(state.hero.maxHp, 180);
  assert.equal(state.hero.boostedCards.size, 0);
  assert.equal(state.pendingBounties.length, 3);
  const runWrites = () => writes.mock.calls.filter(call => call.arguments[0] === RUN_KEY).length;
  assert.equal(runWrites(), 1);

  const offers = state.pendingBounties.map(bounty => bounty.id);
  await fireReadyAbilities();
  await attemptSwap(0, 0, 0, 1);
  assert.deepEqual(state.pendingBounties.map(bounty => bounty.id), offers, 'repeated checks never reroll offers');
  assert.equal(runWrites(), 1, 'noncombat checks never save again');
});

test('standalone fireReadyAbilities ends combat on a loss, including simultaneous KO and fifth-level defeat', async () => {
  startEncounter(5);
  state.hero.powerBonuses.gold = 0.15;
  const writes = test.mock.method(window.localStorage, 'setItem');
  const enemyCard = createAbility('snap_shot');
  state.enemies[0].abilities = [enemyCard];
  enemyCard.current = enemyCard.max;
  state.turn = 'enemy';
  state.hero.hp = 1;

  await fireReadyAbilities();
  assert.equal(state.phase, 'defeat');
  assert.equal(state.isBusy, true);
  assert.equal(state.pendingPowers.length, 0);
  assert.equal(storage.has(RUN_KEY), false);
  assert.ok(writes.mock.callCount() >= 1);
  const callsAfterDefeat = writes.mock.callCount();

  await fireReadyAbilities();
  assert.equal(writes.mock.callCount(), callsAfterDefeat, 'lost match cannot retry or re-emit terminal effects');

  startNewGame();
  state.hero.hp = 0;
  state.enemies.forEach(enemy => { enemy.hp = 0; });
  state.hero.abilities[0].current = state.hero.abilities[0].max;
  await fireReadyAbilities();
  assert.equal(state.phase, 'defeat', 'simultaneous KO resolves as defeat even with a ready lethal hero card');
});

test('fifth-level win resets stage support before draft while permanent upgrades persist, and BEST tracks entry', () => {
  startEncounter(5);
  state.hero.lv = 5;
  state.hero.atk = 30;
  state.hero.hp = 80;
  state.hero.powerBonuses.gold = 0.22;
  applyDuelBoost(createAbility('snap_shot_boost_atk'));
  assert.equal(state.hero.atk, 34);
  state.enemies.forEach((enemy, index) => { enemy.hp = index === 0 ? 1 : 0; });
  state.hero.abilities[0].current = state.hero.abilities[0].max;

  return fireReadyAbilities().then(() => {
    assert.equal(state.phase, 'power_draft');
    assert.equal(state.hero.powerBonuses.gold, 0, 'stage support cleared on fifth win');
    assert.equal(state.hero.atk, 30, 'duel ATK boost removed');
    assert.equal(state.hero.hp, 80);
    assert.equal(state.pendingPowers.length, 3);
    assert.equal(state.bestEncounter, 5);
    assert.equal(storage.get(BEST_KEY), '5');

    const draftSave = storage.get(RUN_KEY);
    assert.ok(draftSave);
    const restored = decodeCheckpoint(draftSave);
    assert.ok(restored);
    assert.equal(restored.stage, stageForEncounter(restored.encounter));
    assert.equal(restored.turn, 'player');
    assert.equal(restored.isBusy, true);

    state.pendingPowers = [createAbility('sawed_off')];
    choosePower(0);
    assert.equal(state.encounter, 6);
    assert.equal(state.hero.lv, 6);
    assert.equal(state.hero.atk, 30);
    assert.equal(state.hero.powerBonuses.gold, 0);
  });
});

test('pre-change v1 combat and draft checkpoints round-trip with derived stage and authoritative player side', () => {
  startEncounter(6);
  state.hero.lv = 6;
  state.hero.hp = 120;
  state.hero.powerBonuses.gold = 0.10;
  state.ap = 2;
  const combatRaw = encodeCheckpoint(state);
  const combat = decodeCheckpoint(combatRaw);
  assert.ok(combat);
  assert.equal(combat.stage, stageForEncounter(6));
  assert.equal(combat.phase, 'combat');
  assert.equal(combat.turn, 'player');
  assert.equal(combat.isBusy, false);
  assert.equal(combat.pendingExtraTurn, false);
  assert.equal(encodeCheckpoint({ ...state, ...combat }), combatRaw);

  state.phase = 'bounty_draft';
  state.isBusy = true;
  state.enemies.forEach(enemy => { enemy.hp = 0; });
  state.targetEnemyId = null;
  state.pendingBounties = BOUNTY_REWARDS.slice(0, 3);
  const bountyRaw = encodeCheckpoint(state);
  const bounty = decodeCheckpoint(bountyRaw);
  assert.ok(bounty);
  assert.equal(bounty.stage, 2);
  assert.equal(bounty.phase, 'bounty_draft');
  assert.equal(bounty.isBusy, true);
  assert.deepEqual(bounty.pendingBounties.map(bounty => bounty.id), BOUNTY_REWARDS.slice(0, 3).map(bounty => bounty.id));
  assert.equal(encodeCheckpoint({ ...state, ...bounty }), bountyRaw);

  startEncounter(5);
  state.enemies.forEach(enemy => { enemy.hp = 0; });
  state.targetEnemyId = null;
  state.phase = 'power_draft';
  state.isBusy = true;
  state.pendingPowers = ['dust_cloak', 'sawed_off_gold', 'spur_jab'].map(createAbility);
  const powerRaw = encodeCheckpoint(state);
  const power = decodeCheckpoint(powerRaw);
  assert.ok(power);
  assert.equal(power.stage, 1);
  assert.equal(power.phase, 'power_draft');
  assert.equal(power.isBusy, true);
  assert.deepEqual(power.pendingPowers.map(card => card.id), ['dust_cloak', 'sawed_off_gold', 'spur_jab']);
  assert.equal(encodeCheckpoint({ ...state, ...power }), powerRaw);
});

test('terminal win and defeat emit one score and remove the run without recording capped clears', async () => {
  state.maxLevelCap = null;
  startEncounter(GAME_LEVEL_CAP);
  state.enemies.forEach(enemy => { enemy.hp = 0; });
  state.hero.abilities[0].current = 0;
  const shot = state.hero.abilities[0];
  state.enemies[0].hp = 1;
  shot.current = shot.max;
  await fireReadyAbilities();
  assert.equal(state.phase, 'victory');
  assert.equal(loadHighScores().length, 1);
  assert.equal(storage.has(RUN_KEY), false);

  startNewGame();
  chooseBounty(0);
  choosePower(0);
  state.maxLevelCap = 3;
  startEncounter(3);
  state.enemies.forEach((enemy, index) => { enemy.hp = index === 0 ? 1 : 0; });
  const cappedShot = state.hero.abilities[0];
  cappedShot.current = cappedShot.max;
  await fireReadyAbilities();
  assert.equal(state.phase, 'victory');
  assert.equal(loadHighScores().length, 1, 'capped clear does not record a high score');
});
