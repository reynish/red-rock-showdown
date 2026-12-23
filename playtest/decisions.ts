import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { legalPowerSlots } from '../src/data/abilities';
import { GAME_LEVEL_CAP, MAX_HERO_POWERS } from '../src/types';
import { createPlaytestToolController, type ActParams, type PlaytestToolController } from './pi-controller';

const MODEL = 'perplexity/pplx-decider-flash-v1.3:free';
const CANONICAL_MODEL = 'perplexity/pplx-decider-flash-v1.3-20261112';
const ROUTE = 'perplexity';
const PROVIDER = 'Perplexity';
const API = 'https://openrouter.ai/api/v1';
const PRICING_URL = `${API}/models/${MODEL}/endpoints`;
const DECISIONS_URL = `${API}/decisions`;
const STOP = 'stop_campaign';

type Observation = NonNullable<ReturnType<PlaytestToolController['observe']>>;
type CampaignController = Pick<PlaytestToolController, 'newRun' | 'act' | 'observe' | 'clearSession'>;
type Event = Record<string, unknown>;
type Choice = { description: string; action: ActParams };

export function legalDecisions({ snapshot, legalMoves, draftOptions }: Observation): Map<string, Choice> {
  const choices = new Map<string, Choice>();
  if (snapshot.phase === 'combat') {
    for (const move of legalMoves) {
      for (const enemy of snapshot.enemies.filter(({ hp }) => hp > 0)) {
        choices.set(`move_${move.index}_target_${enemy.index}`, {
          description: `${move.label}; target [${enemy.index}] ${enemy.name} (${enemy.hp}/${enemy.maxHp} HP, ${enemy.shield} shield, ${enemy.atk} ATK)`,
          action: { action: 'move', index: move.index, targetIndex: enemy.index },
        });
      }
    }
  }
  if (snapshot.phase === 'bounty_draft') {
    for (const option of draftOptions) {
      choices.set(`bounty_${option.index}`, {
        description: `${option.title}: ${option.desc}`,
        action: { action: 'pick', index: option.index },
      });
    }
  }
  if (snapshot.phase === 'power_draft') {
    for (const option of draftOptions) {
      if (!option.color) continue;
      for (const slot of legalPowerSlots(snapshot.hero.powers, option.color)) {
        const replaced = snapshot.hero.powers[slot];
        choices.set(`power_${option.index}_slot_${slot}`, {
          description: `${option.title} (T${option.tier} ${option.color}, ${option.maxGems} charge): ${option.desc}; ${replaced ? `replace [${slot}] ${replaced.name}` : `equip in slot ${slot}`}`,
          action: { action: 'pick', index: option.index, ...(replaced ? { replaceSlot: slot } : {}) },
        });
      }
    }
    if (snapshot.hero.powers.length === MAX_HERO_POWERS) {
      choices.set('keep_powers', {
        description: 'Keep all three equipped powers (heal 35% of max HP and gain +3 ATK)',
        action: { action: 'pick', index: -1 },
      });
    }
    if (snapshot.gold >= snapshot.rerollPrice) {
      choices.set('reroll', {
        description: `Reroll all offers for ${snapshot.rerollPrice} gold`,
        action: { action: 'reroll' },
      });
    }
  }
  return choices;
}

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? value as Record<string, unknown>
    : {};
}

function zeroPrice(value: unknown): boolean {
  return value === 0 || (typeof value === 'string' && /^0+(?:\.0+)?(?:e[+-]?\d+)?$/i.test(value));
}

function tokenCount(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
}

export function parseDecisionsUsage(value: unknown) {
  const { input_tokens, output_tokens, cost } = record(value);
  return {
    inputTokens: tokenCount(input_tokens) ? input_tokens : null,
    outputTokens: tokenCount(output_tokens) ? output_tokens : null,
    cost: typeof cost === 'number' && Number.isFinite(cost) && cost >= 0 ? cost : null,
  };
}

class DecisionsStop extends Error {}

export async function runDecisionsCampaign({
  cap, key, rules, signal, fetcher = fetch, emit, controller = createPlaytestToolController({ isSingleCampaign: () => true }),
}: {
  cap: number;
  key: string | undefined;
  rules: string;
  signal?: AbortSignal;
  fetcher?: typeof fetch;
  emit: (event: Event) => void;
  controller?: CampaignController;
}): Promise<boolean> {
  let requests = 0;
  let meteredRequests = 0;
  const usageTotals = { inputTokens: 0, outputTokens: 0, cost: 0 };
  const usageCoverage = { inputTokens: 0, outputTokens: 0, cost: 0 };
  let latest: Awaited<ReturnType<CampaignController['act']>>['details'] = null;
  function checkStop() {
    if (signal?.aborted) throw new DecisionsStop('operator_stop');
  }
  async function request(url: string, body?: unknown) {
    checkStop();
    const timeout = AbortSignal.timeout(40_000);
    const response = await fetcher(url, {
      redirect: 'error',
      signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
      ...(body === undefined ? {} : {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      }),
    });
    const payload = await response.json().then(record, () => null);
    return { response, payload };
  }
  function checkResponse({ response, payload }: Awaited<ReturnType<typeof request>>, stage: 'pricing' | 'decision') {
    if (!response.ok) {
      emit({ event: 'http_error', status: response.status, stage });
      throw new DecisionsStop(`${stage}_http_error`);
    }
    if (!payload || payload.error != null) {
      throw new DecisionsStop(`${stage}_response_error`);
    }
    return payload;
  }
  try {
    if (!Number.isInteger(cap) || cap < 1 || cap > GAME_LEVEL_CAP) throw new DecisionsStop('invalid_cap');
    if (!key?.trim()) throw new DecisionsStop('missing_openrouter_key');
    emit({
      event: 'settings', cap, model: MODEL, canonicalModel: CANONICAL_MODEL, provider: PROVIDER,
      url: DECISIONS_URL, pricingUrl: PRICING_URL, requestedCampaigns: 1, ceiling: 0,
      rulesHash: createHash('sha256').update(rules).digest('hex'),
    });
    const catalog = record(checkResponse(await request(PRICING_URL), 'pricing').data);
    const endpoints = catalog.endpoints;
    const endpoint = record(Array.isArray(endpoints) ? endpoints[0] : null);
    const pricing = record(endpoint.pricing);
    if (catalog.id !== MODEL || !Array.isArray(endpoints) || endpoints.length !== 1 || endpoint.tag !== ROUTE
      || !zeroPrice(pricing.prompt) || !zeroPrice(pricing.completion) || !Object.values(pricing).every(zeroPrice)) {
      throw new DecisionsStop('unverified_zero_pricing');
    }
    emit({ event: 'pricing_verified', provider: PROVIDER, zeroPrice: true });
    checkStop();
    const params = { maxLevel: cap, maxMoves: 100, includeBoard: true };
    latest = (await controller.newRun(params)).details;
    emit({ event: 'tool', tool: 'deadeye_new_run', args: params, details: latest });

    while (latest?.outcome === 'in_progress') {
      checkStop();
      const observation = controller.observe();
      if (!observation || observation.snapshot.maxLevel !== cap) throw new DecisionsStop('observation_mismatch');
      const choices = legalDecisions(observation);
      if (!choices.size) throw new DecisionsStop('no_legal_action');
      const criteria = Object.fromEntries([...choices].map(([id, choice]) => [id, choice.description]));
      if (choices.size === 1) criteria[STOP] = 'Stop the campaign if the sole legal action cannot be selected.';

      requests++;
      emit({ event: 'decision_request', request: requests });
      const result = await request(DECISIONS_URL, {
        model: MODEL,
        provider: { only: [ROUTE], allow_fallbacks: false, max_price: { prompt: 0, completion: 0, request: 0 } },
        state: { rules, objective: `Clear level ${cap}.`, ...observation },
        questions: { decision: {
          type: 'choice',
          instructions: 'Choose one legal action that maximizes the chance of clearing the campaign cap.',
          criteria,
        } },
      });
      const usage = parseDecisionsUsage(result.payload?.usage);
      const matchesRoute = result.payload?.model === CANONICAL_MODEL && result.payload?.provider === PROVIDER;
      for (const field of ['inputTokens', 'outputTokens', 'cost'] as const) {
        const value = usage[field];
        if (value === null) continue;
        usageCoverage[field]++;
        usageTotals[field] += value;
      }
      const fullyMetered = usage.inputTokens !== null && usage.outputTokens !== null && usage.cost !== null;
      if (fullyMetered) meteredRequests++;
      emit({ event: 'usage', request: requests, matchesRoute, ...usage });
      const response = checkResponse(result, 'decision');
      if (!fullyMetered) throw new DecisionsStop('unverified_usage');
      if (!matchesRoute || usage.cost !== 0 || (response.truncated !== undefined && response.truncated !== false)) {
        throw new DecisionsStop('response_mismatch');
      }
      checkStop();
      const answer = record(record(response.answers).decision);
      if (answer.type !== 'choice' || typeof answer.choice !== 'string') throw new DecisionsStop('invalid_choice');
      if (answer.choice === STOP && choices.size === 1) throw new DecisionsStop('model_stop');
      const choice = choices.get(answer.choice);
      if (!choice) throw new DecisionsStop('invalid_choice');
      const actionResult = await controller.act(choice.action);
      latest = actionResult.details;
      emit({ event: 'tool', tool: 'deadeye_act', args: choice.action, details: latest });
      if (!latest || actionResult.content.some(({ text }) => text.startsWith('Error:'))) {
        throw new DecisionsStop('action_rejected');
      }
    }
    if (!latest || latest.maxLevel !== cap || (latest.outcome !== 'defeat' && latest.outcome !== 'victory')
      || latest.levelReached < 1 || latest.levelReached > cap
      || (latest.outcome === 'victory' && latest.levelReached !== cap)) {
      throw new DecisionsStop('outcome_mismatch');
    }
    const outcome = latest.outcome === 'defeat' ? 'death' : cap === GAME_LEVEL_CAP ? 'victory' : 'cap_clear';
    emit({ event: 'outcome', outcome, levelReached: latest.levelReached });
    return true;
  } catch (error) {
    const reason = signal?.aborted ? 'operator_stop' : error instanceof DecisionsStop ? error.message : 'campaign_error';
    emit({
      event: 'stopped', reason, levelReached: latest?.levelReached,
      outcome: reason === 'operator_stop' || reason === 'model_stop' ? 'truncation' : 'error',
    });
    return false;
  } finally {
    controller.clearSession();
    emit({
      event: 'usage_total', requests, meteredRequests, usageCoverage,
      inputTokens: usageCoverage.inputTokens ? usageTotals.inputTokens : null,
      outputTokens: usageCoverage.outputTokens ? usageTotals.outputTokens : null,
      meteredCost: usageCoverage.cost ? usageTotals.cost : null,
    });
  }
}

async function main() {
  const [cap, ...extra] = process.argv.slice(2);
  if (!cap || !/^[1-9]\d{0,2}$/.test(cap) || Number(cap) > GAME_LEVEL_CAP || extra.length) {
    console.error('Usage: npm run playtest:decisions -- <cap 1–100>');
    process.exitCode = 1;
    return;
  }
  const abort = new AbortController();
  process.once('SIGINT', () => abort.abort());
  process.once('SIGTERM', () => abort.abort());
  const rules = readFileSync(new URL('./prompts/playtester-system.md', import.meta.url), 'utf8')
    .split('## Tool Protocol')[0]!;
  const success = await runDecisionsCampaign({
    cap: Number(cap), key: process.env.OPENROUTER_API_KEY, rules, signal: abort.signal,
    emit: (event) => console.log(JSON.stringify(event)),
  });
  if (!success) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  void main().catch(() => {
    console.error('Could not initialize Decisions playtest.');
    process.exitCode = 1;
  });
}
