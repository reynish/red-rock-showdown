import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility } from '../src/data/abilities';
import { getEncounterWave, makeEnemy } from '../src/data/enemies';
import { BOUNTY_REWARDS } from '../src/data/bounties';
import { dealDamageToEnemy } from '../src/engine/actions';
import { initBoard, findAllValidMoves, findMatches } from '../src/engine/board';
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
import {
  evaluateMatchOutcome,
  findLivingEnemy,
  transitionMatch,
  type MatchWrite,
} from '../src/engine/match';
import { stageForEncounter, transitionStage } from '../src/engine/stage';
import { applyDuelBoost, clearDuelBoosts, createPowerBonuses, getTargetEnemy, state } from '../src/engine/state';
import { loadHighScores } from '../src/engine/scores';
import { writeSave } from '../src/engine/storage';
import { GAME_LEVEL_CAP, type GamePhase } from '../src/types';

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

function gameView(overrides: Partial<Pick<typeof state, 'phase' | 'hero' | 'enemies'>> = {}) {
  return {
    phase: overrides.phase ?? 'combat',
    hero: overrides.hero ?? { ...state.hero, hp: 100 },
    enemies: overrides.enemies ?? [{ ...state.enemies[0], hp: 50 }],
  };
}

test('evaluateMatchOutcome returns continue, won, or lost with hero death taking priority on simultaneous KO', () => {
  assert.equal(evaluateMatchOutcome({ heroHp: 1, enemies: [{ hp: 1 }, { hp: 0 }] }), 'continue');
  assert.equal(evaluateMatchOutcome({ heroHp: 180, enemies: [{ hp: 0 }, { hp: 0 }] }), 'won');
  assert.equal(evaluateMatchOutcome({ heroHp: 1, enemies: [{ hp: 0 }, { hp: -5 }] }), 'won');
  assert.equal(evaluateMatchOutcome({ heroHp: 0, enemies: [{ hp: 10 }] }), 'lost');
  assert.equal(evaluateMatchOutcome({ heroHp: -3, enemies: [{ hp: 0 }, { hp: 0 }] }), 'lost');
  assert.equal(evaluateMatchOutcome({ heroHp: 0, enemies: [{ hp: 0 }] }), 'lost');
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

test('ENTER emits ordered match-entry resets without owning stage derivation or persistence', () => {
  const decision = transitionMatch(gameView(), { type: 'ENTER', encounter: 6 });
  assert.equal(decision.kind, 'entered');
  if (decision.kind !== 'entered') return;
  assert.equal(decision.encounter, 6);
  assert.deepEqual(decision.writes, [
    { type: 'SET_PHASE', phase: 'combat' },
    { type: 'SET_TURN', turn: 'player' },
    { type: 'SET_AP', ap: 1 },
    { type: 'SET_PENDING_EXTRA_TURN', value: false },
    { type: 'SET_BUSY', isBusy: false },
    { type: 'CLEAR_SELECTION' },
    { type: 'CLEAR_OFFERS' },
    { type: 'RESET_ENEMY_SUPPORT' },
    { type: 'RESET_HERO_SHIELD_AND_CHARGE' },
    { type: 'RESET_ENCOUNTER_GOLD' },
    { type: 'SPAWN_WAVE', encounter: 6 },
    { type: 'FOCUS_FIRST_ENEMY' },
    { type: 'INIT_BOARD' },
  ]);
  assert.equal(decision.writes.some(write => write.type === 'SAVE_RUN' || write.type === 'CLEAR_DUEL_BOOSTS'), false);
});

test('CHECK derives outcome from GameState and stops separately when phase is not combat', () => {
  const fighting = transitionMatch(gameView(), { type: 'CHECK' });
  assert.deepEqual(fighting, { kind: 'checked', stop: false, outcome: 'continue', writes: [] });

  const won = transitionMatch(gameView({ enemies: [{ ...state.enemies[0], hp: 0 }] }), { type: 'CHECK' });
  assert.deepEqual(won, { kind: 'checked', stop: false, outcome: 'won', writes: [] });

  const simultaneousKo = transitionMatch(
    gameView({ hero: { ...state.hero, hp: 0 }, enemies: [{ ...state.enemies[0], hp: 0 }] }),
    { type: 'CHECK' },
  );
  assert.deepEqual(simultaneousKo, { kind: 'checked', stop: false, outcome: 'lost', writes: [] });

  for (const phase of NON_COMBAT_PHASES) {
    assert.deepEqual(
      transitionMatch(gameView({ phase, enemies: [{ ...state.enemies[0], hp: 0 }] }), { type: 'CHECK' }),
      { kind: 'ignored', stop: true, writes: [] },
      phase,
    );
  }
});

test('TARGET accepts only living enemies in combat and emits no turn, AP, busy, or save writes', () => {
  const enemies = [{ ...state.enemies[0], id: 'e0', hp: 0 }, { ...state.enemies[0], id: 'e1', hp: 25 }];
  const decision = transitionMatch(gameView({ enemies }), { type: 'TARGET', enemyId: 'e1' });
  assert.deepEqual(decision, {
    kind: 'targeted',
    enemyId: 'e1',
    writes: [
      { type: 'SET_TARGET', enemyId: 'e1' },
      { type: 'RENDER_ENEMIES' },
    ],
  });

  for (const enemyId of ['e0', 'missing']) {
    assert.deepEqual(
      transitionMatch(gameView({ enemies }), { type: 'TARGET', enemyId }),
      { kind: 'ignored', stop: false, writes: [] },
    );
  }
  for (const phase of NON_COMBAT_PHASES) {
    assert.equal(transitionMatch(gameView({ phase, enemies }), { type: 'TARGET', enemyId: 'e1' }).kind, 'ignored');
  }
});

function applyMatchWriteForTest(write: MatchWrite): void {
  switch (write.type) {
    case 'CLEAR_DUEL_BOOSTS': clearDuelBoosts(); return;
    case 'RENDER_HUD':
    case 'RENDER_ENEMIES':
    case 'RENDER_GAME': return;
    case 'SET_PHASE': state.phase = write.phase; return;
    case 'SET_TURN': state.turn = write.turn; return;
    case 'SET_AP': state.ap = write.ap; return;
    case 'SET_PENDING_EXTRA_TURN': state.pendingExtraTurn = write.value; return;
    case 'SET_BUSY': state.isBusy = write.isBusy; return;
    case 'CLEAR_SELECTION': state.selected = null; return;
    case 'CLEAR_OFFERS':
      state.pendingBounties = [];
      state.pendingPowers = [];
      return;
    case 'RESET_ENEMY_SUPPORT': state.enemyPowerBonuses = createPowerBonuses(); return;
    case 'RESET_HERO_SHIELD_AND_CHARGE':
      state.hero.shield = 0;
      state.hero.abilities.forEach(card => { card.current = 0; });
      return;
    case 'SPAWN_WAVE':
      state.enemies = getEncounterWave(write.encounter).map(key => makeEnemy(key, write.encounter));
      return;
    case 'FOCUS_FIRST_ENEMY':
      state.targetEnemyId = findLivingEnemy(state.enemies, null)?.id ?? null;
      return;
    case 'INIT_BOARD': initBoard(); return;
    case 'SAVE_RUN': writeSave(RUN_KEY, encodeCheckpoint(state)); return;
    case 'SET_TARGET': state.targetEnemyId = write.enemyId; return;
  }
}

test('match ENTER writes combined with stage entry match live startEncounter resets and single save', () => {
  startEncounter(7);
  state.hero.lv = 6;
  state.hero.atk = 26;
  state.hero.abilityMult = 1.25;
  state.hero.bountyHealPct = 25;
  state.hero.hp = 95;
  state.hero.shield = 40;
  state.hero.powerBonuses.dynamite = 0.15;
  state.hero.abilities = ['firecracker', 'dust_cloak', 'sawed_off'].map(createAbility);
  state.hero.abilities[0].current = 4;
  state.hero.abilities[1].current = 6;
  applyDuelBoost(createAbility('dust_cloak_boost_maxHp'));
  state.enemyPowerBonuses.star = 0.15;
  state.pendingExtraTurn = true;
  state.turn = 'enemy';
  state.ap = 3;
  state.selected = { r: 2, c: 2 };

  const writes = test.mock.method(window.localStorage, 'setItem');
  startEncounter(11);
  const runWrites = writes.mock.calls.filter(call => call.arguments[0] === RUN_KEY).length;
  assert.equal(runWrites, 1);
  assert.equal(state.encounter, 11);
  assert.equal(state.stage, stageForEncounter(11));
  assert.equal(state.hero.hp, 95);
  assert.equal(state.hero.maxHp, 180);
  assert.equal(state.hero.atk, 26);
  assert.equal(state.hero.lv, 6);
  assert.equal(state.hero.shield, 0);
  assert.equal(state.hero.provisionalHp, 0);
  assert.deepEqual(state.hero.powerBonuses, createPowerBonuses());
  assert.deepEqual(state.enemyPowerBonuses, createPowerBonuses());
  assert.deepEqual(state.hero.abilities.map(card => card.current), [0, 0, 0]);
  assert.deepEqual(state.hero.abilities.map(card => card.id), ['firecracker', 'dust_cloak', 'sawed_off']);

  clearDuelBoosts();
  applyDuelBoost(createAbility('dust_cloak_boost_maxHp'));
  state.hero.shield = 40;
  state.hero.abilities[0].current = 4;
  state.turn = 'enemy';
  state.ap = 3;
  state.pendingExtraTurn = true;
  state.selected = { r: 1, c: 1 };
  const entry = transitionMatch(state, { type: 'ENTER', encounter: 11 });
  assert.equal(entry.kind, 'entered');
  if (entry.kind !== 'entered') return;
  applyMatchWriteForTest({ type: 'CLEAR_DUEL_BOOSTS' });
  for (const write of entry.writes) applyMatchWriteForTest(write);
  assert.equal(state.turn, 'player');
  assert.equal(state.ap, 1);
  assert.equal(state.pendingExtraTurn, false);
  assert.equal(state.selected, null);
  assert.equal(state.hero.shield, 0);
  assert.equal(state.hero.provisionalHp, 0);
  assert.deepEqual(state.hero.abilities.map(card => card.current), [0, 0, 0]);
});

test('live stage boundaries 4->5->6, 95->96, and 99->100 reset stage support only when the stage changes', () => {
  for (const [from, to, resets] of [
    [4, 5, false],
    [5, 6, true],
    [95, 96, true],
    [99, 100, false],
  ] as const) {
    startEncounter(from);
    state.hero.powerBonuses.dynamite = 0.22;
    startEncounter(to);
    assert.equal(state.stage, stageForEncounter(to), `${from}->${to} stage`);
    assert.equal(state.hero.powerBonuses.dynamite, resets ? 0 : 0.22, `${from}->${to} support`);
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
  state.hero.shield = 18;
  assert.equal(state.hero.provisionalHp, 30);
  state.enemies[0].hp = 1;
  state.hero.abilities[0].current = state.hero.abilities[0].max;

  await fireReadyAbilities();
  assert.equal(state.phase, 'bounty_draft');
  assert.equal(state.isBusy, true);
  assert.equal(state.hero.provisionalHp, 0);
  assert.equal(state.hero.maxHp, 180);
  assert.equal(state.hero.boostedCards.size, 0);
  assert.equal(state.hero.shield, 0);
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
  state.hero.powerBonuses.dynamite = 0.15;
  const enemyCard = createAbility('firecracker');
  state.enemies[0].abilities = [enemyCard];
  enemyCard.current = enemyCard.max;
  state.turn = 'enemy';
  state.hero.hp = 1;
  state.board = Array.from({ length: 7 }, (_, r) =>
    Array.from({ length: 8 }, (_, c) => (['skull', 'gold', 'cactus', 'star', 'tonic', 'dynamite'] as const)[(r * 3 + c * 2) % 6]));

  await fireReadyAbilities();
  assert.equal(state.phase, 'defeat');
  assert.equal(state.isBusy, true);
  assert.equal(state.pendingPowers.length, 0);
  assert.equal(storage.has(RUN_KEY), false);

  const savedAfterDefeat = storage.get(BEST_KEY);
  await fireReadyAbilities();
  assert.equal(storage.get(BEST_KEY), savedAfterDefeat, 'lost match cannot retry or re-emit terminal effects');

  startNewGame();
  state.hero.hp = 0;
  state.enemies.forEach(enemy => { enemy.hp = 0; });
  state.hero.abilities[0].current = state.hero.abilities[0].max;
  await fireReadyAbilities();
  assert.equal(state.phase, 'defeat', 'simultaneous KO resolves as defeat even with a ready lethal hero card');
});

test('fifth-level win resets stage support before draft while permanent upgrades persist, and BEST tracks entry', async () => {
  startEncounter(5);
  state.hero.lv = 5;
  state.hero.atk = 30;
  state.hero.hp = 80;
  state.hero.powerBonuses.dynamite = 0.22;
  applyDuelBoost(createAbility('firecracker_boost_atk'));
  assert.equal(state.hero.atk, 34);
  state.enemies.forEach((enemy, index) => { enemy.hp = index === 0 ? 1 : 0; });
  state.hero.abilities[0].current = state.hero.abilities[0].max;

  await fireReadyAbilities();
  assert.equal(state.phase, 'power_draft');
  assert.equal(state.hero.powerBonuses.dynamite, 0, 'stage support cleared on fifth win');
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
  assert.equal(state.hero.powerBonuses.dynamite, 0);
});

test('v2 combat and draft checkpoints round-trip with derived stage and authoritative player side', () => {
  startEncounter(6);
  state.hero.lv = 6;
  state.hero.hp = 120;
  state.hero.powerBonuses.dynamite = 0.10;
  state.gold = 45;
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
  state.pendingPowers = ['dust_cloak', 'sawed_off_dynamite', 'spur_jab'].map(createAbility);
  state.powerDraftRerolls = 1;
  const powerRaw = encodeCheckpoint(state);
  const power = decodeCheckpoint(powerRaw);
  assert.ok(power);
  assert.equal(power.stage, 1);
  assert.equal(power.phase, 'power_draft');
  assert.equal(power.isBusy, true);
  assert.equal(power.gold, 45);
  assert.equal(power.powerDraftRerolls, 1);
  assert.deepEqual(power.pendingPowers.map(card => card.id), ['dust_cloak', 'sawed_off_dynamite', 'spur_jab']);
  assert.equal(encodeCheckpoint({ ...state, ...power }), powerRaw);
});

test('terminal win and cap clear emit at most one uncapped score and remove the run', async () => {
  state.maxLevelCap = null;
  startEncounter(GAME_LEVEL_CAP);
  state.enemies.forEach(enemy => { enemy.hp = 0; });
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

test('stage entry records BEST only when the entered encounter exceeds the stored best', () => {
  state.bestEncounter = 9;
  const lower = transitionStage(state, { type: 'ENTER', encounter: 6 });
  assert.equal(lower.kind, 'entered');
  if (lower.kind === 'entered') {
    assert.equal(lower.writes.some(write => write.type === 'SAVE_BEST'), false);
  }
  const higher = transitionStage(state, { type: 'ENTER', encounter: 10 });
  assert.equal(higher.kind, 'entered');
  if (higher.kind === 'entered') {
    assert.ok(higher.writes.some(write => write.type === 'SAVE_BEST' && write.encounter === 10));
  }
});
