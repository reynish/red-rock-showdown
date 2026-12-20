import assert from 'node:assert/strict';
import test from 'node:test';
import { state } from '../src/engine/state';
import {
  enumerateClassifierActions,
  runClassifierPlaytest,
  type ClassifierRequest,
  type ClassifierResult,
} from './classifier';
import { createPlaytestToolController } from './pi-controller';

function choiceResult(_request: ClassifierRequest, choice: string, cost = 0.0015): ClassifierResult {
  return {
    provider: 'openrouter',
    model: 'test-classifier',
    answers: { decision: { type: 'choice', choice, confidence: 0.75 } },
    usage: {
      input: 100,
      output: 5,
      totalTokens: 105,
      cost: { total: cost, totalFromProvider: true },
    },
    stopReason: 'stop',
  };
}

test('classifier combat actions enumerate every legal move and living target', async () => {
  const controller = createPlaytestToolController({ isSingleCampaign: () => true });
  await controller.newRun({ maxLevel: 100, includeBoard: true, maxMoves: 100 });
  const observation = controller.observe();
  const livingEnemies = observation.snapshot.enemies.filter((enemy) => enemy.hp > 0);
  const actions = enumerateClassifierActions(observation);

  assert.equal(actions.length, observation.legalMoves.length * livingEnemies.length);
  assert.equal(new Set(actions.map((choice) => choice.key)).size, actions.length);
  for (const choice of actions) {
    assert.equal(choice.action.action, 'move');
    assert.equal(typeof choice.action.index, 'number');
    assert.equal(typeof choice.action.targetIndex, 'number');
  }
});

test('classifier power draft enumerates legal slots and offers keep only when full', async () => {
  const controller = createPlaytestToolController({ isSingleCampaign: () => true });
  await controller.newRun({ maxLevel: 100, includeBoard: true, maxMoves: 100 });
  const observation = controller.observe();
  const originalPower = observation.snapshot.hero.powers[0];
  const colors = ['gold', 'star', 'cactus', 'tonic'] as const;
  observation.snapshot.phase = 'power_draft';
  observation.snapshot.hero.powers = colors.map((color, slot) => ({
    ...originalPower,
    id: `power_${slot}`,
    name: `Power ${slot}`,
    color,
    slot,
  }));
  observation.draftOptions = [
    { index: 0, id: 'new_dynamite', title: 'New Dynamite', tier: 1, color: 'dynamite', maxGems: 5, desc: 'New color' },
    { index: 1, id: 'new_gold', title: 'New Gold', tier: 1, color: 'gold', maxGems: 6, desc: 'Matching color' },
  ];

  const actions = enumerateClassifierActions(observation);
  const dynamiteSlots = actions.filter((choice) => choice.key.startsWith('power_0_')).map((choice) => choice.action.replaceSlot);
  const goldActions = actions.filter((choice) => choice.key.startsWith('power_1_'));
  assert.deepEqual(dynamiteSlots, [0, 1, 2, 3]);
  assert.equal(goldActions.length, 1);
  assert.equal(goldActions[0].action.replaceSlot, 0);
  assert.equal(actions.at(-1)?.action.index, -1);

  observation.snapshot.hero.powers = [originalPower];
  assert.deepEqual(enumerateClassifierActions(observation).map(({ key, action }) => [key, action]), [
    ['power_0_slot_1', { action: 'pick', index: 0 }],
    ['power_1_slot_0', { action: 'pick', index: 1, replaceSlot: 0 }],
  ]);
});

test('classifier runner records cumulative costs at completed gameplay decisions', async () => {
  const checkpoints: number[] = [];
  const requests: ClassifierRequest[] = [];
  const report = await runClassifierPlaytest({
    modelId: 'test-classifier',
    maxLevel: 100,
    maxDecisions: 2,
    checkpoints: [1, 2],
    onCheckpoint: (checkpoint) => checkpoints.push(checkpoint.decision),
    classify: async (request) => {
      requests.push(request);
      return choiceResult(request, Object.keys(request.questions.decision.criteria)[0]);
    },
  });

  assert.equal(report.stopReason, 'decision_limit', report.error);
  assert.equal(report.requests, 2);
  assert.equal(report.decisions, 2);
  assert.equal(report.cost, 0.003);
  assert.equal(report.totalTokens, 210);
  assert.equal(report.providerReportedCost, true);
  assert.deepEqual(checkpoints, [1, 2]);
  assert.deepEqual(report.checkpoints.map((checkpoint) => checkpoint.cost), [0.0015, 0.003]);
  assert.equal(requests[0].questions.decision.type, 'choice');
  assert.ok(report.telemetry.totalPlayerSwaps >= 1);
});

test('classifier runner stops on an invalid answer without executing it', async () => {
  const report = await runClassifierPlaytest({
    modelId: 'test-classifier',
    maxLevel: 100,
    maxDecisions: 2,
    classify: async (request) => choiceResult(request, 'not_a_legal_choice'),
  });

  assert.equal(report.stopReason, 'error');
  assert.match(report.error ?? '', /invalid choice/);
  assert.equal(report.requests, 1);
  assert.equal(report.decisions, 0);
  assert.equal(report.telemetry.totalPlayerSwaps, 0);
  assert.equal(report.cost, 0.0015);
});

test('controller rejects missing indices, stale actions and actions beyond the decision limit', async () => {
  const controller = createPlaytestToolController({ isSingleCampaign: () => true, maxDecisions: 1 });
  await controller.newRun({ maxLevel: 100, includeBoard: true, maxMoves: 100 });

  const missing = await controller.act({ action: 'move' });
  assert.match(missing.content[0].text, /requires an explicit index/);

  controller.beginObservation();
  const first = await controller.act({ action: 'move', index: 0, targetIndex: 0 });
  assert.doesNotMatch(first.content[0].text, /^Error:/);

  const stale = await controller.act({ action: 'move', index: 0, targetIndex: 0 });
  assert.match(stale.content[0].text, /Multiple game actions/);

  controller.beginObservation();
  const limited = await controller.act({ action: 'move', index: 0, targetIndex: 0 });
  assert.match(limited.content[0].text, /Decision limit \(1\) reached/);
});


test('Gemini combat uses separate move and target questions', async () => {
  const base = createPlaytestToolController({ isSingleCampaign: () => true, maxDecisions: 1 });
  const controller = {
    ...base,
    observe: () => {
      const observation = base.observe();
      const secondEnemy = { ...observation.snapshot.enemies[0], index: 1, name: 'Second Enemy' };
      state.enemies = [state.enemies[0], { ...state.enemies[0], id: 'second-enemy', name: 'Second Enemy' }];
      observation.snapshot.enemies = [observation.snapshot.enemies[0], secondEnemy];
      return observation;
    },
  };
  const report = await runClassifierPlaytest({
    modelId: '~google/gemini-decision-latest',
    maxLevel: 100,
    maxDecisions: 1,
    separateCombatQuestions: true,
    allowModelStop: true,
    controller,
    classify: async (request) => {
      assert.ok(request.questions.move);
      assert.ok(request.questions.target);
      assert.equal(request.questions.decision, undefined);
      const result = choiceResult(request, 'unused');
      result.answers = {
        move: { type: 'choice', choice: Object.keys(request.questions.move.criteria)[0], confidence: 0.8 },
        target: { type: 'choice', choice: '1', confidence: 0.7 },
      };
      return result;
    },
  });

  assert.equal(report.stopReason, 'decision_limit', report.error);
  assert.equal(report.decisions, 1);
  assert.equal(report.steps[0].action.targetIndex, 1);
});

test('Gemini single legal action includes execute and stop choices', async () => {
  const base = createPlaytestToolController({ isSingleCampaign: () => true, maxDecisions: 1 });
  const controller = {
    ...base,
    observe: () => {
      const observation = base.observe();
      observation.legalMoves = observation.legalMoves.slice(0, 1);
      observation.snapshot.enemies = observation.snapshot.enemies.slice(0, 1);
      return observation;
    },
  };
  const report = await runClassifierPlaytest({
    modelId: '~google/gemini-decision-latest',
    maxLevel: 100,
    maxDecisions: 1,
    separateCombatQuestions: true,
    allowModelStop: true,
    controller,
    classify: async (request) => {
      assert.deepEqual(Object.keys(request.questions.decision.criteria), ['execute_only_action', 'end_campaign']);
      return choiceResult(request, 'execute_only_action');
    },
  });

  assert.equal(report.stopReason, 'decision_limit', report.error);
  assert.equal(report.decisions, 1);
  assert.equal(report.error, undefined);
});
