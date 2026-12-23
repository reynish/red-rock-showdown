import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { installSeededRandom } from '../src/engine/random';
import { ROWS } from '../src/types';
import { legalDecisions, runDecisionsCampaign } from './decisions';
import { createPlaytestToolController, type PlaytestToolController } from './pi-controller';

const pricingUrl = 'https://openrouter.ai/api/v1/models/perplexity/pplx-decider-flash-v1.3:free/endpoints';
const decisionsUrl = 'https://openrouter.ai/api/v1/decisions';
const pricing = {
  data: {
    id: 'perplexity/pplx-decider-flash-v1.3:free',
    endpoints: [{ tag: 'perplexity', pricing: { prompt: '0', completion: '0', request: '0' } }],
  },
};
const validAnswer = {
  model: 'perplexity/pplx-decider-flash-v1.3-20261112',
  provider: 'Perplexity',
  truncated: false,
  usage: { prompt_tokens: 30, completion_tokens: 2, cost: 0 },
};

async function fixture(
  options: {
    cap?: number;
    terminal?: 'victory' | 'defeat';
    signal?: AbortSignal;
    missingKey?: boolean;
    prices?: unknown;
    response?: Record<string, unknown>;
    status?: number;
    invalidChoice?: boolean;
  } = {},
) {
  const cap = options.cap ?? 15;
  const events: Record<string, unknown>[] = [];
  const urls: string[] = [];
  const calls: unknown[] = [];
  const base = createPlaytestToolController({ isSingleCampaign: () => true });
  const controller: PlaytestToolController = {
    ...base,
    async newRun(params) {
      calls.push(params);
      return base.newRun(params);
    },
    async act(params) {
      calls.push(params);
      // Complete the synthetic campaign after applying one legal action.
      const result = await base.act(params);
      assert.ok(result.details);
      assert.ok(!result.content[0].text.startsWith('Error:'));
      return {
        ...result,
        details: { ...result.details, outcome: options.terminal ?? 'victory', levelReached: cap },
      };
    },
  };
  const restore = installSeededRandom(100);
  const success = await runDecisionsCampaign({
    cap,
    key: options.missingKey ? undefined : 'dummy-key',
    signal: options.signal,
    rules: 'dummy instructions',
    emit: (event) => events.push(event),
    controller,
    fetcher: async (url, init) => {
      urls.push(String(url));
      assert.equal(init?.redirect, 'error');
      if (url === pricingUrl) {
        assert.equal(init.headers, undefined);
        return Response.json(options.prices ?? pricing);
      }
      assert.equal(url, decisionsUrl);
      assert.equal(init.method, 'POST');
      assert.equal(new Headers(init.headers).get('authorization'), 'Bearer dummy-key');
      const body = JSON.parse(String(init.body));
      assert.equal(body.model, 'perplexity/pplx-decider-flash-v1.3:free');
      assert.deepEqual(body.provider, {
        only: ['perplexity'], allow_fallbacks: false, max_price: { prompt: 0, completion: 0, request: 0 },
      });
      assert.equal(body.state.snapshot.maxLevel, cap);
      assert.equal(body.state.snapshot.boardRows.length, ROWS);
      const choice = options.invalidChoice ? 'bad_choice' : Object.keys(body.questions.decision.criteria)[0];
      const response = { ...validAnswer, answers: { decision: { type: 'choice', choice } }, ...options.response };
      return Response.json(response, { status: options.status ?? 200 });
    },
  }).finally(restore);
  assert.ok(!JSON.stringify(events).includes('dummy-key'));
  return { success, events, urls, calls };
}

test('default route verifies pricing, infers one legal move and records a lower cap clear', async () => {
  const { success, events, urls, calls } = await fixture();
  assert.equal(success, true);
  assert.deepEqual(urls, [pricingUrl, decisionsUrl]);
  assert.deepEqual(calls[0], { maxLevel: 15, includeBoard: true, maxMoves: 100 });
  assert.deepEqual(calls[1], { action: 'move', index: 0, targetIndex: 0 });
  assert.deepEqual(events.at(-2), { event: 'outcome', outcome: 'cap_clear', levelReached: 15 });
  assert.deepEqual(events.at(-1), {
    event: 'usage_total', requests: 1, meteredRequests: 1, promptTokens: 30, completionTokens: 2, meteredCost: 0,
  });
});

test('defeat at level 100 counts as a completed death', async () => {
  const { success, events } = await fixture({ cap: 100, terminal: 'defeat' });
  assert.equal(success, true);
  assert.deepEqual(events.at(-2), { event: 'outcome', outcome: 'death', levelReached: 100 });
});

test('invalid cap, missing key and operator stop prevent all network and controller calls', async () => {
  for (const options of [{ cap: 0 }, { cap: 101 }, { missingKey: true }, { signal: AbortSignal.abort() }]) {
    const { success, urls, calls } = await fixture(options);
    assert.equal(success, false);
    assert.deepEqual(urls, []);
    assert.deepEqual(calls, []);
  }
});

test('unverified pricing or endpoint blocks inference and campaign start', async () => {
  for (const endpoints of [
    [],
    [{ tag: 'other', pricing: { prompt: '0', completion: '0' } }],
    [{ tag: 'perplexity', pricing: { prompt: '0', completion: '0', request: '0.1' } }],
    [{ tag: 'perplexity', pricing: { prompt: '0' } }],
    [...pricing.data.endpoints, ...pricing.data.endpoints],
  ]) {
    const { success, urls, calls } = await fixture({ prices: { data: { ...pricing.data, endpoints } } });
    assert.equal(success, false);
    assert.deepEqual(urls, [pricingUrl]);
    assert.deepEqual(calls, []);
  }
});

test('quota failure, model mismatch, paid response, missing usage and invalid choices stop without retry or action', async () => {
  for (const options of [
    { status: 429 },
    { response: { error: { message: 'synthetic provider error' } } },
    { response: { model: 'different' } },
    { response: { provider: 'different' } },
    { response: { usage: { ...validAnswer.usage, cost: 1 } } },
    { response: { usage: undefined } },
    { response: { usage: { cost: 0 } } },
    { response: { truncated: true } },
    { invalidChoice: true },
  ]) {
    const { success, urls, calls, events } = await fixture(options);
    assert.equal(success, false);
    assert.deepEqual(urls, [pricingUrl, decisionsUrl]);
    assert.equal(calls.length, 1);
    assert.equal(events.at(-2)?.outcome, 'error');
    assert.notEqual(events.at(-2)?.reason, 'campaign_error');
  }
});

test('npm Decisions CLI completes a campaign with offline provider-shaped responses and stops on quota failure', () => {
  // The preload replaces fetch entirely and makes board generation deterministic.
  // Only this transport fixture makes scripted choices, and its result is not balance evidence.
  const preload = `
    import assert from 'node:assert/strict';
    let random = 100;
    Math.random = () => ((random = (Math.imul(1664525, random) + 1013904223) >>> 0) / 2 ** 32);
    let calls = 0;
    globalThis.fetch = async (url, init) => {
      assert.equal(init.redirect, 'error');
      if (++calls === 1) {
        assert.equal(url, ${JSON.stringify(pricingUrl)});
        assert.equal(init.headers, undefined);
        return Response.json(${JSON.stringify(pricing)});
      }
      assert.ok(calls < 100);
      assert.equal(url, ${JSON.stringify(decisionsUrl)});
      assert.equal(init.method, 'POST');
      assert.equal(new Headers(init.headers).get('authorization'), 'Bearer offline-fixture-key');
      const body = JSON.parse(init.body);
      assert.equal(body.model, 'perplexity/pplx-decider-flash-v1.3:free');
      assert.deepEqual(body.provider, {
        only: ['perplexity'], allow_fallbacks: false, max_price: { prompt: 0, completion: 0, request: 0 },
      });
      assert.equal(body.state.snapshot.maxLevel, 1);
      assert.equal(body.state.snapshot.boardRows.length, 7);
      assert.match(body.state.rules, /Core Rules/);
      if (process.env.DECISIONS_FIXTURE_QUOTA === '1') {
        return Response.json({ error: { code: 429, message: 'Fixture quota reached' } }, { status: 429 });
      }
      const choice = Object.keys(body.questions.decision.criteria)[0];
      assert.match(choice, /^move_\\d+_target_\\d+$/);
      return Response.json({
        id: 'decision-fixture-' + calls,
        ...${JSON.stringify(validAnswer)},
        answers: { decision: { type: 'choice', choice } },
      });
    };
  `;
  const mock = 'data:text/javascript;base64,' + Buffer.from(preload).toString('base64');
  for (const quota of [false, true]) {
    const result = spawnSync('npm', ['run', 'playtest:decisions', '--', '1'], {
      cwd: new URL('../', import.meta.url),
      encoding: 'utf8',
      timeout: 15_000,
      env: {
        PATH: process.env.PATH,
        NODE_OPTIONS: `--import=${mock}`,
        OPENROUTER_API_KEY: 'offline-fixture-key',
        DECISIONS_FIXTURE_QUOTA: quota ? '1' : '0',
      },
    });
    assert.ifError(result.error);
    assert.doesNotMatch(result.stdout + result.stderr, /offline-fixture-key/);
    const events = result.stdout.split('\n').filter((line) => line.startsWith('{')).map((line) => JSON.parse(line));
    assert.equal(result.status, quota ? 1 : 0, result.stdout + result.stderr);
    assert.equal(events.filter(({ tool }) => tool === 'deadeye_new_run').length, 1);
    const actions = events.filter(({ tool }) => tool === 'deadeye_act');
    if (quota) {
      assert.equal(actions.length, 0);
      assert.deepEqual(events.at(-2), {
        event: 'stopped', reason: 'decision_http_error', levelReached: 1, outcome: 'error',
      });
      assert.equal(events.at(-1).requests, 1);
      assert.equal(events.at(-1).meteredRequests, 0);
    } else {
      assert.ok(actions.length > 1);
      assert.deepEqual(events.at(-2), { event: 'outcome', outcome: 'cap_clear', levelReached: 1 });
      assert.equal(events.at(-1).requests, actions.length);
      assert.equal(events.at(-1).meteredRequests, actions.length);
      assert.equal(events.at(-1).meteredCost, 0);
    }
  }
});

test('draft choices expose matching slots, full-tray replacements, Keep and affordable rerolls', async () => {
  const controller = createPlaytestToolController();
  await controller.newRun({ maxLevel: 100 });
  const observation = controller.observe()!;
  try {
    const { snapshot } = observation;
    snapshot.phase = 'power_draft';
    snapshot.hero.powers = [{ id: 'red', name: 'Red', tier: 1, color: 'dynamite', current: 0, max: 7, slot: 0 }];
    observation.draftOptions = [
      { index: 0, id: 'other-red', title: 'Red 2', desc: '', color: 'dynamite' },
      { index: 1, id: 'purple', title: 'Purple', desc: '', color: 'star' },
    ];
    snapshot.gold = 29;
    snapshot.rerollPrice = 30;
    const partial = legalDecisions(observation);
    assert.deepEqual(partial.get('power_0_slot_0')?.action, { action: 'pick', index: 0, replaceSlot: 0 });
    assert.deepEqual(partial.get('power_1_slot_1')?.action, { action: 'pick', index: 1 });
    assert.equal(partial.has('keep_powers'), false);
    assert.equal(partial.has('reroll'), false);

    const [red] = snapshot.hero.powers;
    snapshot.hero.powers.push(
      { ...red, id: 'blue', color: 'tonic', slot: 1 },
      { ...red, id: 'green', color: 'cactus', slot: 2 },
    );
    snapshot.gold = 30;
    const full = legalDecisions(observation);
    assert.deepEqual([...full.keys()], [
      'power_0_slot_0', 'power_1_slot_0', 'power_1_slot_1', 'power_1_slot_2', 'keep_powers', 'reroll',
    ]);
    assert.deepEqual(full.get('keep_powers')?.action, { action: 'pick', index: -1 });
    assert.deepEqual(full.get('reroll')?.action, { action: 'reroll' });

    snapshot.phase = 'bounty_draft';
    assert.deepEqual([...legalDecisions(observation).values()].map(({ action }) => action), [
      { action: 'pick', index: 0 }, { action: 'pick', index: 1 },
    ]);
  } finally {
    controller.clearSession();
  }
});
