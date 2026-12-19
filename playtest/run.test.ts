import assert from 'node:assert/strict';
import test from 'node:test';
import { createStarterAbilities } from '../src/data/abilities';
import { bootGame, fireReadyAbilities, playAgain, resetGame, startEncounter, startNewGame } from '../src/engine/combat';
import { decodeCheckpoint, encodeCheckpoint } from '../src/engine/checkpoint';
import { loadHighScores, recordHighScore } from '../src/engine/scores';
import { createHero, saveBestEncounter, state } from '../src/engine/state';
import { readSave, writeSave } from '../src/engine/storage';
import {
  classifyRunEnd,
  deriveRun,
  isRunWonAt,
  planRunEnd,
  transitionRun,
  type ResumeEffect,
  type RunEffect,
  type RunTransition,
} from '../src/engine/run';
import { initWebAnalytics, reportRunEnd } from '../src/ui/analytics';
import { hideModal, showEndModal } from '../src/ui/modals';
import type { GamePhase } from '../src/types';

const RUN_KEY = 'deadeye_current_run';
const BEST_KEY = 'deadeye_best_level';
const SCORES_KEY = 'deadeye_high_scores';
const storage = new Map<string, string>();
const trace: string[] = [];

// Frozen pre-change version-1 checkpoints produced by encodeCheckpoint on main.
const V1_COMBAT = '{"version":1,"encounter":7,"phase":"combat","ap":2,"speedMult":2,"board":[["gold","tonic","dynamite","tonic","tonic","skull","skull","star"],["gold","dynamite","star","star","skull","cactus","gold","tonic"],["dynamite","star","cactus","gold","gold","cactus","gold","cactus"],["dynamite","tonic","cactus","tonic","star","tonic","star","dynamite"],["gold","dynamite","gold","star","star","skull","gold","gold"],["skull","tonic","gold","gold","cactus","skull","gold","dynamite"],["gold","dynamite","tonic","cactus","skull","gold","tonic","star"]],"enemyPowerBonuses":{"gold":0,"star":0,"cactus":0,"tonic":0.1,"dynamite":0},"targetEnemyId":"enemy-7-omsy","hero":{"lv":7,"hp":210,"maxHp":210,"atk":18,"shield":12,"abilityMult":1,"defense":0,"provisionalHp":30,"abilities":[{"id":"snap_shot","current":4},{"id":"dust_cloak_boost_maxHp","current":0}],"boostedCards":["dust_cloak_boost_maxHp"],"bountyHealPct":20,"powerBonuses":{"gold":0.1,"star":0,"cactus":0,"tonic":0,"dynamite":0}},"enemies":[{"lv":7,"hp":75,"maxHp":75,"atk":12,"shield":0,"abilityMult":1,"defense":0,"provisionalHp":0,"abilities":[{"id":"snap_shot_boost_atk","current":3}],"boostedCards":["snap_shot_boost_atk"],"id":"enemy-7-omsy"},{"lv":7,"hp":69,"maxHp":69,"atk":8,"shield":0,"abilityMult":1,"defense":0,"provisionalHp":0,"abilities":[{"id":"sawed_off","current":0}],"boostedCards":[],"id":"enemy-7-edlm"}],"pendingBounties":[],"pendingPowers":[]}';
const V1_BOUNTY = '{"version":1,"encounter":4,"phase":"bounty_draft","ap":1,"speedMult":2,"board":[["tonic","dynamite","dynamite","gold","tonic","gold","cactus","star"],["gold","star","cactus","gold","gold","skull","tonic","skull"],["star","star","gold","dynamite","tonic","gold","star","star"],["skull","tonic","skull","tonic","dynamite","skull","gold","tonic"],["cactus","star","skull","star","gold","gold","cactus","cactus"],["cactus","star","tonic","dynamite","star","skull","gold","star"],["gold","cactus","cactus","gold","gold","cactus","skull","skull"]],"enemyPowerBonuses":{"gold":0,"star":0,"cactus":0,"tonic":0,"dynamite":0},"targetEnemyId":null,"hero":{"lv":4,"hp":180,"maxHp":180,"atk":18,"shield":0,"abilityMult":1,"defense":0,"provisionalHp":0,"abilities":[{"id":"snap_shot","current":0}],"boostedCards":[],"bountyHealPct":15,"powerBonuses":{"gold":0,"star":0,"cactus":0,"tonic":0,"dynamite":0}},"enemies":[{"lv":4,"hp":0,"maxHp":64,"atk":7,"shield":0,"abilityMult":1,"defense":0,"provisionalHp":0,"abilities":[],"boostedCards":[],"id":"enemy-4-i6u3"},{"lv":4,"hp":0,"maxHp":53,"atk":7,"shield":0,"abilityMult":1,"defense":0,"provisionalHp":0,"abilities":[],"boostedCards":[],"id":"enemy-4-5mbm"}],"pendingBounties":["saloon_tonic","iron_sights","iron_constitution"],"pendingPowers":[]}';
const V1_POWER = '{"version":1,"encounter":5,"phase":"power_draft","ap":1,"speedMult":2,"board":[["cactus","star","skull","tonic","gold","skull","skull","gold"],["skull","dynamite","tonic","dynamite","skull","tonic","tonic","skull"],["cactus","star","star","tonic","cactus","dynamite","tonic","dynamite"],["star","star","dynamite","gold","star","star","dynamite","tonic"],["gold","gold","star","gold","tonic","tonic","cactus","gold"],["gold","dynamite","skull","tonic","cactus","tonic","star","star"],["skull","cactus","star","dynamite","tonic","gold","gold","skull"]],"enemyPowerBonuses":{"gold":0,"star":0,"cactus":0,"tonic":0,"dynamite":0},"targetEnemyId":null,"hero":{"lv":5,"hp":180,"maxHp":180,"atk":18,"shield":0,"abilityMult":1,"defense":0,"provisionalHp":0,"abilities":[{"id":"snap_shot","current":0}],"boostedCards":[],"bountyHealPct":15,"powerBonuses":{"gold":0,"star":0,"cactus":0,"tonic":0,"dynamite":0}},"enemies":[{"lv":5,"hp":0,"maxHp":89,"atk":9,"shield":0,"abilityMult":1,"defense":0,"provisionalHp":0,"abilities":[],"boostedCards":[],"id":"enemy-5-9ii3"},{"lv":5,"hp":0,"maxHp":65,"atk":7,"shield":0,"abilityMult":1,"defense":0,"provisionalHp":0,"abilities":[],"boostedCards":[],"id":"enemy-5-p1eu"}],"pendingBounties":[],"pendingPowers":["dust_cloak","sawed_off_gold","spur_jab"]}';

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
  state.instantMode = true;
  state.speedMult = 1;
  state.maxLevelCap = null;
  state.bestEncounter = 1;
  startNewGame();
  trace.length = 0;
}

test.beforeEach(() => resetHarness());
test.afterEach(() => {
  test.mock.restoreAll();
  Reflect.deleteProperty(globalThis, 'window');
});

function applyResumeEffects(effects: readonly ResumeEffect[]): void {
  for (const e of effects) {
    trace.push(`resume:${e.type}`);
    switch (e.type) {
      case 'ASSIGN_RESTORED':
        Object.assign(state, e.restored);
        break;
      case 'SAVE_BEST':
        saveBestEncounter(e.encounter);
        break;
      case 'RENDER_GAME':
        break;
      case 'SHOW_REWARD':
        trace.push(`reward:${state.phase}`);
        break;
    }
  }
}

function applyFreshEffects(effects: readonly { type: string; encounter?: number }[]): void {
  for (const e of effects) {
    trace.push(`fresh:${e.type}`);
    switch (e.type) {
      case 'DELETE_RUN_SAVE':
        writeSave(RUN_KEY, null);
        break;
      case 'CREATE_FRESH_HERO':
        state.hero = createHero(createStarterAbilities());
        break;
      case 'CLEAR_OFFERS':
        state.pendingBounties = [];
        state.pendingPowers = [];
        break;
      case 'ENTER_ENCOUNTER':
        startEncounter(e.encounter!);
        break;
    }
  }
}

function applyRunEffects(effects: readonly RunEffect[]): void {
  for (const e of effects) {
    trace.push(`end:${e.type}`);
    switch (e.type) {
      case 'SET_PHASE':
        state.phase = e.phase;
        break;
      case 'DELETE_RUN_SAVE':
        writeSave(RUN_KEY, null);
        break;
      case 'RECORD_HIGH_SCORE':
        recordHighScore(e.level);
        break;
      case 'REPORT_RUN_END':
        reportRunEnd(state);
        break;
      case 'SOUND':
        break;
      case 'SHOW_END_MODAL':
        showEndModal(e.victory, () => applyFreshEffects(transitionRun(state, { type: 'PLAY_AGAIN' }).kind === 'fresh'
          ? (transitionRun(state, { type: 'PLAY_AGAIN' }) as Extract<RunTransition, { kind: 'fresh' }>).effects
          : []));
        break;
    }
  }
}

function machineBoot(): RunTransition {
  const raw = readSave(RUN_KEY);
  const restored = raw ? decodeCheckpoint(raw) : null;
  const step = transitionRun(state, { type: 'BOOT', restored });
  if (step.kind === 'resumed') applyResumeEffects(step.effects);
  else if (step.kind === 'fresh') applyFreshEffects(step.effects);
  return step;
}

function snapshotRun() {
  return {
    encounter: state.encounter,
    stage: state.stage,
    phase: state.phase,
    bestEncounter: state.bestEncounter,
    maxLevelCap: state.maxLevelCap,
    instantMode: state.instantMode,
    speedMult: state.speedMult,
    isBusy: state.isBusy,
    turn: state.turn,
    ap: state.ap,
    pendingExtraTurn: state.pendingExtraTurn,
    selected: state.selected,
    hero: {
      lv: state.hero.lv,
      hp: state.hero.hp,
      maxHp: state.hero.maxHp,
      atk: state.hero.atk,
      shield: state.hero.shield,
      provisionalHp: state.hero.provisionalHp,
      boosted: [...state.hero.boostedCards.keys()],
      abilities: state.hero.abilities.map(c => ({ id: c.id, current: c.current })),
    },
    enemies: state.enemies.map(e => ({ id: e.id, hp: e.hp, maxHp: e.maxHp, atk: e.atk })),
    offers: [...state.pendingBounties, ...state.pendingPowers].map(o => o.id),
    saved: readSave(RUN_KEY),
    best: readSave(BEST_KEY),
    scores: readSave(SCORES_KEY),
  };
}

test('run derivation, cap checks and end classification distinguish campaign, cap clear and defeat', () => {
  const phases: [GamePhase, string][] = [
    ['combat', 'active'],
    ['bounty_draft', 'active'],
    ['power_draft', 'active'],
    ['victory', 'victory'],
    ['defeat', 'defeat'],
  ];
  for (const [phase, status] of phases) {
    const view = deriveRun({ encounter: 12, stage: 3, phase, bestEncounter: 9, maxLevelCap: 20 });
    assert.equal(view.status, status);
    assert.equal(view.stage, 3);
    assert.equal(view.bestEncounter, 12);
    assert.equal(view.effectiveCap, 20);
    assert.equal(view.stageView.status, phase === 'combat' ? 'playing' : phase === 'bounty_draft' ? 'await_bounty' : phase === 'power_draft' ? 'await_power' : 'ended');
  }

  assert.equal(isRunWonAt(99, null), false);
  assert.equal(isRunWonAt(100, null), true);
  assert.equal(isRunWonAt(100, 100), true);
  assert.equal(isRunWonAt(100, 250), true);
  assert.equal(isRunWonAt(2, 3), false);
  assert.equal(isRunWonAt(3, 3), true);
  assert.equal(isRunWonAt(4, 5), false);
  assert.equal(isRunWonAt(5, 5), true);

  assert.equal(classifyRunEnd('lost', 5), 'defeat');
  assert.equal(classifyRunEnd('lost', 100), 'defeat');
  assert.equal(classifyRunEnd('won', 3), 'cap_clear');
  assert.equal(classifyRunEnd('won', 5), 'cap_clear');
  assert.equal(classifyRunEnd('won', 100), 'campaign_victory');
});

test('BOOT resumes valid checkpoints and starts fresh on missing save or NEW/REPLAY/RESET preserving settings', () => {
  state.bestEncounter = 12;
  state.maxLevelCap = 15;
  state.instantMode = false;
  state.speedMult = 2;
  const preserved = {
    bestEncounter: 12,
    maxLevelCap: 15,
    instantMode: false,
    speedMult: 2,
  };

  for (const [game, event] of [
    [state, { type: 'BOOT', restored: null }],
    [state, { type: 'NEW_RUN' }],
    [{ ...state, phase: 'victory' as GamePhase }, { type: 'PLAY_AGAIN' }],
    [{ ...state, phase: 'defeat' as GamePhase }, { type: 'PLAY_AGAIN' }],
    [state, { type: 'CONFIRM_RESET' }],
  ] as const) {
    const step = transitionRun(game, event);
    assert.equal(step.kind, 'fresh', `${event.type} from ${game.phase}`);
    if (step.kind !== 'fresh') continue;
    assert.equal(step.encounter, 1);
    assert.equal(step.stage, 1);
    assert.equal(step.phase, 'combat');
    assert.deepEqual(step.preserved, preserved);
    const effectTypes: string[] = step.effects.map(e => e.type);
    assert.deepEqual(effectTypes, [
      'DELETE_RUN_SAVE', 'CREATE_FRESH_HERO', 'CLEAR_OFFERS', 'ENTER_ENCOUNTER',
    ]);
    assert.ok(!effectTypes.includes('RECORD_HIGH_SCORE') && !effectTypes.includes('REPORT_RUN_END'));
  }

  for (const [raw, resumeAt, showReward] of [
    [V1_COMBAT, 'player_ready', false],
    [V1_BOUNTY, 'await_bounty', true],
    [V1_POWER, 'await_power', true],
  ] as const) {
    const restored = decodeCheckpoint(raw);
    assert.ok(restored);
    const step = transitionRun(state, { type: 'BOOT', restored });
    assert.equal(step.kind, 'resumed');
    if (step.kind !== 'resumed') continue;
    assert.equal(step.resumeAt, resumeAt);
    assert.equal(step.saveBest, null, 'BEST 12 is not lowered by level 7/4/5 restore');
    assert.deepEqual(step.effects.map(e => e.type), showReward
      ? ['ASSIGN_RESTORED', 'RENDER_GAME', 'SHOW_REWARD']
      : ['ASSIGN_RESTORED', 'RENDER_GAME']);

    const lowerBest = transitionRun({ ...state, bestEncounter: 1 }, { type: 'BOOT', restored });
    assert.equal(lowerBest.kind, 'resumed');
    if (lowerBest.kind === 'resumed') {
      assert.equal(lowerBest.saveBest, restored.encounter);
      assert.deepEqual(lowerBest.effects.map(e => e.type), showReward
        ? ['ASSIGN_RESTORED', 'SAVE_BEST', 'RENDER_GAME', 'SHOW_REWARD']
        : ['ASSIGN_RESTORED', 'SAVE_BEST', 'RENDER_GAME']);
    }
  }
});

test('reset, replay and pageshow guards ignore invalid events without touching the run', () => {
  for (const phase of ['bounty_draft', 'power_draft', 'victory', 'defeat'] as const) {
    const step = transitionRun({ ...state, phase }, { type: 'REQUEST_RESET' });
    assert.equal(step.kind, 'ignored');
    if (step.kind === 'ignored') assert.equal(step.reason, 'wrong_phase');
  }
  const busy = transitionRun({ ...state, phase: 'combat', isBusy: true }, { type: 'REQUEST_RESET' });
  assert.equal(busy.kind, 'ignored');
  if (busy.kind === 'ignored') assert.equal(busy.reason, 'busy');

  for (const phase of ['bounty_draft', 'power_draft', 'victory', 'defeat'] as const) {
    assert.equal(transitionRun({ ...state, phase, isBusy: false }, { type: 'CONFIRM_RESET' }).kind, 'ignored', `CONFIRM_RESET in ${phase}`);
    assert.equal(transitionRun({ ...state, phase, isBusy: true }, { type: 'CONFIRM_RESET' }).kind, 'ignored');
  }
  assert.equal(transitionRun({ ...state, phase: 'combat', isBusy: true }, { type: 'CONFIRM_RESET' }).kind, 'ignored');
  for (const phase of ['combat', 'bounty_draft', 'power_draft'] as const) {
    const replay = transitionRun({ ...state, phase }, { type: 'PLAY_AGAIN' });
    assert.equal(replay.kind, 'ignored', `PLAY_AGAIN in ${phase}`);
    if (replay.kind === 'ignored') assert.equal(replay.reason, 'wrong_phase');
  }

  const idle = transitionRun({ ...state, phase: 'combat', isBusy: false }, { type: 'REQUEST_RESET' });
  assert.equal(idle.kind, 'confirm_reset');
  if (idle.kind === 'confirm_reset') assert.deepEqual(idle.effects, [{ type: 'SHOW_RESET_CONFIRM' }]);

  const cancel = transitionRun(state, { type: 'CANCEL_RESET' });
  assert.equal(cancel.kind, 'ignored');
  if (cancel.kind === 'ignored') assert.equal(cancel.reason, 'cancelled');

  const notPersisted = transitionRun(state, { type: 'PAGE_SHOW', persisted: false });
  assert.equal(notPersisted.kind, 'ignored');
  for (const phase of ['victory', 'defeat'] as const) {
    const ended = transitionRun({ ...state, phase, encounter: 8 }, { type: 'PAGE_SHOW', persisted: true });
    assert.equal(ended.kind, 'ignored');
    if (ended.kind === 'ignored') assert.equal(ended.reason, 'run_ended');
  }
  for (const phase of ['combat', 'bounty_draft', 'power_draft'] as const) {
    const live = transitionRun({ ...state, phase, encounter: 6 }, { type: 'PAGE_SHOW', persisted: true });
    assert.equal(live.kind, 'announce');
    if (live.kind === 'announce') {
      assert.equal(live.encounter, 6);
      assert.deepEqual(live.effects, [{ type: 'ANNOUNCE_RESTORE', encounter: 6 }]);
    }
  }
});

test('MATCH_ENDED and planRunEnd route terminal outcomes, cap clears and score suppression', () => {
  for (const phase of ['bounty_draft', 'power_draft', 'victory', 'defeat'] as const) {
    const step = transitionRun({ ...state, phase }, { type: 'MATCH_ENDED', outcome: 'lost' });
    assert.equal(step.kind, 'ignored');
    if (step.kind === 'ignored') assert.equal(step.reason, 'not_combat');
  }
  const cont = transitionRun(state, { type: 'MATCH_ENDED', outcome: 'continue' });
  assert.equal(cont.kind, 'ignored');
  if (cont.kind === 'ignored') assert.equal(cont.reason, 'not_terminal');

  for (const [encounter, cap] of [[1, null], [4, null], [99, null], [2, 3], [4, 5], [99, 100]] as const) {
    const step = transitionRun({ ...state, encounter, stage: Math.ceil(encounter / 5), maxLevelCap: cap }, {
      type: 'MATCH_ENDED', outcome: 'won',
    });
    assert.equal(step.kind, 'ignored', `level ${encounter} below cap ${cap} is not terminal`);
  }

  const cases = [
    { encounter: 8, cap: null, outcome: 'lost', reason: 'defeat', score: 8, campaign: false, capped: false },
    { encounter: 5, cap: null, outcome: 'lost', reason: 'defeat', score: 5, campaign: false, capped: false },
    { encounter: 100, cap: null, outcome: 'lost', reason: 'defeat', score: 100, campaign: false, capped: false },
    { encounter: 8, cap: 15, outcome: 'lost', reason: 'defeat', score: null, campaign: false, capped: false },
    { encounter: 3, cap: 3, outcome: 'won', reason: 'cap_clear', score: null, campaign: false, capped: true },
    { encounter: 5, cap: 5, outcome: 'won', reason: 'cap_clear', score: null, campaign: false, capped: true },
    { encounter: 15, cap: 15, outcome: 'won', reason: 'cap_clear', score: null, campaign: false, capped: true },
    { encounter: 100, cap: null, outcome: 'won', reason: 'campaign_victory', score: 100, campaign: true, capped: false },
    { encounter: 100, cap: 100, outcome: 'won', reason: 'campaign_victory', score: null, campaign: true, capped: false },
  ] as const;

  for (const c of cases) {
    const game = {
      ...state,
      phase: 'combat' as GamePhase,
      encounter: c.encounter,
      stage: Math.ceil(c.encounter / 5),
      maxLevelCap: c.cap,
    };
    const step = transitionRun(game, { type: 'MATCH_ENDED', outcome: c.outcome });
    assert.equal(step.kind, 'terminal');
    if (step.kind !== 'terminal') continue;
    assert.equal(step.outcome, c.outcome === 'won' ? 'victory' : 'defeat');
    assert.equal(step.reason, c.reason);
    assert.equal(step.scoreLevel, c.score);
    assert.equal(step.campaignVictory, c.campaign);
    assert.equal(step.cappedClear, c.capped);
    assert.deepEqual(step.effects, planRunEnd(game, c.outcome === 'won' ? 'victory' : 'defeat').effects);
    assert.equal(step.effects[0].type, 'SET_PHASE');
    assert.equal(step.effects[1].type, 'DELETE_RUN_SAVE');
    assert.equal(step.effects.some(e => e.type === 'RECORD_HIGH_SCORE'), c.score !== null);
    assert.equal(step.effects.filter(e => e.type === 'REPORT_RUN_END').length, 1);
    assert.deepEqual(step.effects.at(-1), { type: 'SHOW_END_MODAL', victory: c.outcome === 'won' });

    startNewGame();
    state.maxLevelCap = c.cap;
    startEncounter(c.encounter);
    state.phase = 'combat';
    storage.delete(SCORES_KEY);
    trace.length = 0;
    applyRunEffects(step.effects);
    assert.equal(state.phase, c.outcome === 'won' ? 'victory' : 'defeat');
    assert.equal(readSave(RUN_KEY), null);
    assert.deepEqual(loadHighScores().map(s => s.level), c.score === null ? [] : [c.score]);
  }
});

test('fixed v1 combat and draft fixtures resume without rerolls, double boosts or extra saves and round-trip', () => {
  for (const [raw, phase, resumeAt] of [
    [V1_COMBAT, 'combat', 'player_ready'],
    [V1_BOUNTY, 'bounty_draft', 'await_bounty'],
    [V1_POWER, 'power_draft', 'await_power'],
  ] as const) {
    state.bestEncounter = 3;
    state.maxLevelCap = 15;
    state.instantMode = true;
    state.speedMult = 1;
    storage.set(RUN_KEY, raw);
    trace.length = 0;

    const step = machineBoot();
    assert.equal(step.kind, 'resumed');
    if (step.kind !== 'resumed') continue;
    assert.equal(step.resumeAt, resumeAt);
    assert.equal(state.encounter, JSON.parse(raw).encounter);
    assert.equal(state.phase, phase);
    assert.equal(state.maxLevelCap, 15, 'runtime cap stays external');
    assert.equal(state.instantMode, true, 'instant mode stays external');
    assert.equal(state.bestEncounter, JSON.parse(raw).encounter);
    assert.equal(state.isBusy, phase !== 'combat');
    assert.equal(state.turn, 'player');
    assert.equal(state.pendingExtraTurn, false);
    assert.equal(state.selected, null);
    assert.equal(readSave(RUN_KEY), raw, 'resume does not rewrite or reroll the checkpoint');
    assert.equal(trace.filter(t => t === `save:${RUN_KEY}`).length, 0);

    if (phase === 'combat') {
      const saved = JSON.parse(raw);
      assert.equal(state.hero.maxHp, 210);
      assert.equal(state.hero.hp, 210);
      assert.equal(state.hero.provisionalHp, 30);
      assert.deepEqual([...state.hero.boostedCards.keys()], ['dust_cloak_boost_maxHp']);
      assert.equal(state.enemies[0].atk, 8, 'legacy enemy +4 ATK boost unwound once on resume');
      assert.deepEqual(state.enemies[0].pendingHitBoosts.attack, { cardId: 'snap_shot_boost_atk', amount: 0.5 });
      assert.equal(state.targetEnemyId, saved.targetEnemyId);
      assert.ok(state.enemies.some(e => e.id === state.targetEnemyId && e.hp > 0));
    } else {
      assert.ok(state.enemies.every(e => e.hp === 0));
      assert.equal(state.targetEnemyId, null);
      assert.ok(trace.includes(`reward:${phase}`));
    }

    // Round-trip the resumed state through encode -> decode -> encode with identical v1 data,
    // migrating pre-#22 combat saves to permanent stats plus source-attributed pending charges.
    const encoded = encodeCheckpoint(state);
    const decodedAgain = decodeCheckpoint(encoded);
    assert.ok(decodedAgain);
    const saved = JSON.parse(raw);
    const migrated = {
      ...saved,
      hero: { ...saved.hero, pendingHitBoosts: { attack: null, defense: null } },
      enemies: saved.enemies.map((enemy: { boostedCards: string[]; atk: number }) => {
        const legacyAtkId = phase === 'combat'
          ? enemy.boostedCards.find(id => id === 'snap_shot_boost_atk')
          : undefined;
        return {
          ...enemy,
          atk: legacyAtkId ? enemy.atk - 4 : enemy.atk,
          pendingHitBoosts: {
            attack: legacyAtkId ? { cardId: legacyAtkId, amount: 0.5 } : null,
            defense: null,
          },
        };
      }),
    };
    assert.deepEqual(JSON.parse(encodeCheckpoint({ ...state, ...decodedAgain })), migrated);
  }
});

test('machine boot matches real bootGame across saves, corrupt data and blocked storage', () => {
  for (const raw of [V1_COMBAT, V1_BOUNTY, V1_POWER]) {
    startNewGame();
    storage.set(RUN_KEY, raw);
    state.bestEncounter = 2;
    const realOk = bootGame();
    assert.equal(realOk, true);
    const realSnap = snapshotRun();

    resetHarness();
    storage.set(RUN_KEY, raw);
    state.bestEncounter = 2;
    const step = machineBoot();
    assert.equal(step.kind, 'resumed');
    assert.deepEqual(snapshotRun(), realSnap);
  }

  // Missing save runs BOOT(null) and starts a fresh run in both real and machine paths.
  resetHarness();
  state.bestEncounter = 9;
  state.maxLevelCap = 15;
  state.speedMult = 2;
  writeSave(RUN_KEY, null);
  assert.equal(bootGame(), false);
  const realFresh = snapshotRun();

  resetHarness();
  writeSave(RUN_KEY, null);
  state.bestEncounter = 9;
  state.maxLevelCap = 15;
  state.speedMult = 2;
  assert.equal(machineBoot().kind, 'fresh');
  assert.deepEqual(snapshotRun(), realFresh);

  // Corrupt save is rejected by decodeCheckpoint and BOOT(null) starts fresh.
  resetHarness();
  storage.set(RUN_KEY, '{');
  assert.equal(bootGame(), false);
  assert.equal(state.encounter, 1);
  assert.equal(state.phase, 'combat');
  assert.equal(transitionRun(state, { type: 'BOOT', restored: decodeCheckpoint('{') }).kind, 'fresh');

  // Blocked storage remains playable in both paths.
  Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } });
  assert.equal(bootGame(), false);
  assert.equal(state.encounter, 1);
  assert.equal(state.phase, 'combat');
  assert.equal(state.board.length, 7);
});

test('live resetGame and playAgain enforce phase and busy guards and abandon without scoring', () => {
  startEncounter(12);
  state.bestEncounter = 12;
  state.hero.atk = 30;
  state.maxLevelCap = 15;
  state.speedMult = 2;

  playAgain();
  assert.equal(state.encounter, 12, 'PLAY_AGAIN cannot wipe an active combat run');
  state.isBusy = true;
  resetGame();
  assert.equal(state.encounter, 12, 'CONFIRM_RESET cannot interrupt a busy turn');
  state.isBusy = false;
  state.phase = 'bounty_draft';
  resetGame();
  playAgain();
  assert.equal(state.encounter, 12, 'drafts reject both CONFIRM_RESET and PLAY_AGAIN');
  state.phase = 'combat';
  assert.equal(loadHighScores().length, 0);

  resetGame();
  assert.equal(state.encounter, 1);
  assert.equal(state.stage, 1);
  assert.equal(state.hero.lv, 1);
  assert.equal(state.hero.hp, 180);
  assert.equal(state.hero.maxHp, 180);
  assert.equal(state.hero.atk, 18);
  assert.equal(state.hero.bountyHealPct, 15);
  assert.equal(state.hero.abilityMult, 1);
  assert.deepEqual(state.hero.abilities.map(c => c.id), ['snap_shot']);
  assert.equal(state.bestEncounter, 12);
  assert.equal(state.maxLevelCap, 15);
  assert.equal(state.speedMult, 2);
  assert.deepEqual(loadHighScores(), [], 'abandoning via reset records no score');
  assert.equal(readSave(RUN_KEY), encodeCheckpoint(state));

  // PLAY_AGAIN from victory and defeat starts a fresh run while preserving BEST and prior scores.
  for (const outcome of ['victory', 'defeat'] as const) {
    state.phase = outcome;
    state.encounter = outcome === 'victory' ? 100 : 8;
    state.bestEncounter = 100;
    recordHighScore(state.encounter);
    const scoresBefore = readSave(SCORES_KEY);
    playAgain();
    assert.equal(state.encounter, 1);
    assert.equal(state.phase, 'combat');
    assert.deepEqual(state.hero.abilities.map(c => c.id), ['snap_shot']);
    assert.equal(state.bestEncounter, 100);
    assert.equal(readSave(SCORES_KEY), scoresBefore);
  }
});

test('real settings confirmation dialog drives REQUEST_RESET and CONFIRM_RESET only when idle', async () => {
  const { initSettings } = await import('../src/ui/settings');
  const listeners = new Map<string, () => void>();
  const status = { textContent: '' };
  const dialog = Object.assign(new EventTarget(), {
    returnValue: '', setAttribute() {}, showModal() {}, remove() {},
  });
  let prompts = 0;
  const settingsBtn = { addEventListener: (_: string, fn: () => void) => listeners.set('settings', fn) };
  const restartBtn = { addEventListener: (_: string, fn: () => void) => listeners.set('restart', fn) };
  const classList = { add() {}, remove() {} };
  const content = {
    innerHTML: '',
    parentElement: { scrollTop: 0, setAttribute() {} },
    querySelector: (sel: string) => {
      if (sel === '#btn-restart') return restartBtn;
      if (sel === '#reset-status') return status;
      if (sel === 'h2') return null;
      return { addEventListener() {}, focus() {} };
    },
    querySelectorAll: () => [],
    append: () => { prompts++; },
  };
  const overlay = { classList, onclick: null, onkeydown: null };
  const prevDoc = Object.getOwnPropertyDescriptor(globalThis, 'document');
  Object.defineProperty(globalThis, 'document', {
    configurable: true,
    value: {
      getElementById: (id: string) => {
        if (id === 'btn-settings') return settingsBtn;
        if (id === 'modal-content') return content;
        if (id === 'modal-overlay') return overlay;
        return null;
      },
      querySelectorAll: () => [],
      createElement: () => dialog,
      activeElement: null,
    },
  });
  try {
    state.phase = 'combat';
    state.isBusy = true;
    let resets = 0;
    initSettings(() => {
      resets++;
      resetGame();
    });
    listeners.get('settings')!();
    listeners.get('restart')!();
    assert.equal(transitionRun(state, { type: 'REQUEST_RESET' }).kind, 'ignored');
    assert.equal(prompts, 0);

    state.isBusy = false;
    assert.equal(transitionRun(state, { type: 'REQUEST_RESET' }).kind, 'confirm_reset');
    listeners.get('restart')!();
    assert.equal(prompts, 1);
    assert.equal(resets, 0);
    dialog.returnValue = 'reset';
    dialog.dispatchEvent(new Event('close'));
    assert.equal(resets, 1);
    assert.equal(state.encounter, 1);
  } finally {
    if (prevDoc) Object.defineProperty(globalThis, 'document', prevDoc);
    else Reflect.deleteProperty(globalThis, 'document');
  }
});

test('real end modal PLAY AGAIN button restarts via run machine with one score and one analytics event', async () => {
  const scripts: { src: string }[] = [];
  const queue: unknown[] = [];
  const browser = {
    location: new URL('https://reynish.github.io/red-rock-showdown/') as unknown as Location,
    navigator: { webdriver: false, userAgent: 'Browser' } as Navigator,
    document: {
      querySelector: (selector: string) => scripts.find(s => selector.includes(s.src)),
      createElement: () => ({}),
      head: { appendChild: (s: { src: string }) => scripts.push(s) },
    } as unknown as Document,
    dataLayer: queue,
  };
  initWebAnalytics(browser, true);
  const baseEvents = queue.length;
  state.instantMode = false;

  let restart: (() => void) | undefined;
  const prevDoc = Object.getOwnPropertyDescriptor(globalThis, 'document');
  Object.defineProperty(globalThis, 'document', {
    configurable: true,
    value: {
      getElementById: (id: string) => id === 'btn-modal-restart'
        ? { addEventListener: (_: string, fn: () => void) => { restart = fn; } }
        : null,
      querySelectorAll: () => [],
      activeElement: null,
    },
  });
  try {
    startEncounter(8);
    state.enemies.forEach((e, i) => { e.hp = i === 0 ? 1 : 0; });
    state.hero.abilities[0].execute = async () => { state.hero.hp = 0; };
    state.hero.abilities[0].current = 6;
    await fireReadyAbilities();
    assert.equal(state.phase, 'defeat');
    assert.equal(queue.length, baseEvents + 1);
    assert.equal(readSave(RUN_KEY), null);

    // Duplicate terminal checks and analytics calls never double-publish.
    assert.equal(transitionRun(state, { type: 'MATCH_ENDED', outcome: 'lost' }).kind, 'ignored');
    reportRunEnd(state);
    assert.equal(queue.length, baseEvents + 1);
    assert.equal(loadHighScores().length, 1);

    assert.ok(restart);
    restart!();
    assert.equal(state.phase, 'combat');
    assert.equal(state.encounter, 1);
    assert.equal(state.bestEncounter, 8);
    assert.equal(queue.length, baseEvents + 1);
  } finally {
    hideModal();
    if (prevDoc) Object.defineProperty(globalThis, 'document', prevDoc);
    else Reflect.deleteProperty(globalThis, 'document');
  }
});

test('real terminal runs record scores and analytics once for uncapped endings and never for cap clears', async () => {
  const scripts: { src: string }[] = [];
  const queue: unknown[] = [];
  const browser = {
    location: new URL('https://reynish.github.io/red-rock-showdown/') as unknown as Location,
    navigator: { webdriver: false, userAgent: 'Browser' } as Navigator,
    document: {
      querySelector: (selector: string) => scripts.find(s => selector.includes(s.src)),
      createElement: () => ({}),
      head: { appendChild: (s: { src: string }) => scripts.push(s) },
    } as unknown as Document,
    dataLayer: queue,
  };
  initWebAnalytics(browser, true);
  const baseEvents = queue.length;
  const expectedScores: number[] = [];

  for (const [level, cap, lost] of [
    [5, null, true],
    [3, 3, false],
    [5, 5, false],
    [8, 15, true],
    [100, null, false],
  ] as const) {
    startNewGame();
    state.instantMode = false;
    state.maxLevelCap = cap;
    startEncounter(level);
    state.enemies.forEach(e => { e.hp = 1; });
    state.hero.abilities[0].execute = async () => {
      if (lost) state.hero.hp = 0;
      else state.enemies.forEach(e => { e.hp = 0; });
    };
    state.hero.abilities[0].current = 6;
    const beforeEvents = queue.length;
    await fireReadyAbilities();
    const terminal = level === 100 || lost;
    const publishes = terminal && cap === null;
    if (publishes) expectedScores.unshift(level);
    assert.equal(queue.length, beforeEvents + Number(publishes));
    if (terminal) assert.equal(readSave(RUN_KEY), null);
    assert.deepEqual(loadHighScores().map(s => s.level), expectedScores);
    if (terminal) {
      reportRunEnd(state);
      assert.equal(queue.length, baseEvents + expectedScores.length);
    }
  }
  assert.ok(baseEvents >= 0);
  assert.deepEqual(expectedScores, [100, 5]);
});

test('turn-limit truncation is neither a death nor a cap clear and keeps the checkpoint', () => {
  startEncounter(7);
  state.maxLevelCap = 15;
  const saveBefore = readSave(RUN_KEY);
  const step = transitionRun(state, { type: 'MATCH_ENDED', outcome: 'continue' });
  assert.equal(step.kind, 'ignored');
  assert.equal(state.phase, 'combat');
  assert.equal(readSave(RUN_KEY), saveBefore);
  assert.deepEqual(loadHighScores(), []);
});
