import { GAME_LEVEL_CAP, MAX_HERO_POWERS } from '../src/types';
import {
  createPlaytestToolController,
  type ActParams,
  type PlaytestControllerObservation,
  type PlaytestToolController,
} from './pi-controller';
import type { RunTelemetry } from './types';

export interface ClassifierChoiceQuestion {
  type: 'choice';
  instructions: string;
  criteria: Record<string, string>;
}

export interface ClassifierRequest {
  state: Record<string, unknown>;
  questions: Record<string, ClassifierChoiceQuestion>;
}

export interface ClassifierUsage {
  input: number;
  output: number;
  totalTokens: number;
  cost: { total: number; totalFromProvider?: boolean };
}

export interface ClassifierResult {
  provider: string;
  model: string;
  answers: Record<string, { type: string; choice?: string; confidence?: number }>;
  usage?: ClassifierUsage;
  stopReason: string;
  errorMessage?: string;
  responseId?: string;
}

export interface ClassifierAction {
  key: string;
  description: string;
  action: ActParams;
}

export interface ClassifierCostCheckpoint {
  decision: number;
  level: number;
  elapsedMs: number;
  input: number;
  output: number;
  totalTokens: number;
  cost: number;
}

export interface ClassifierDecisionRecord extends ClassifierCostCheckpoint {
  request: number;
  phase: string;
  choice: string;
  confidence?: number;
  action: ActParams;
  responseId?: string;
}

export interface ClassifierPlaytestReport {
  modelId: string;
  maxLevel: number;
  maxDecisions: number;
  stopReason: 'completed' | 'decision_limit' | 'model_stop' | 'error';
  error?: string;
  requests: number;
  decisions: number;
  durationMs: number;
  telemetry: RunTelemetry;
  input: number;
  output: number;
  totalTokens: number;
  cost: number;
  providerReportedCost: boolean;
  checkpoints: ClassifierCostCheckpoint[];
  steps: ClassifierDecisionRecord[];
}

export interface ClassifierPlaytestOptions {
  modelId: string;
  maxLevel: number;
  maxDecisions?: number;
  rules?: string;
  separateCombatQuestions?: boolean;
  allowModelStop?: boolean;
  controller?: PlaytestToolController;
  checkpoints?: number[];
  classify: (request: ClassifierRequest) => Promise<ClassifierResult>;
  onCheckpoint?: (checkpoint: ClassifierCostCheckpoint) => void;
}

const DEFAULT_RULES = `Red Rock Redemption is an 8x7 match-3 tactical RPG. X is skull, D dynamite, G gold, S star, T tonic and C cactus. Matching 3+ skulls attacks; any 4+ match or L/T intersection grants an extra turn. Colored matches charge powers, which fire automatically when full. Support bonuses stack for the run, first-cast boosts last for the duel, and temporary HP absorbs damage before regular HP. Choose bounty upgrades after ordinary levels and powers at stage milestones. Maximize the chance of clearing the requested level cap.`;

export function enumerateClassifierActions(observation: PlaytestControllerObservation): ClassifierAction[] {
  const { snapshot } = observation;
  if (snapshot.phase === 'combat') {
    return observation.legalMoves.flatMap((move) =>
      snapshot.enemies
        .filter((enemy) => enemy.hp > 0)
        .map((enemy) => ({
          key: `move_${move.index}_target_${enemy.index}`,
          description: `${move.label}; target [${enemy.index}] ${enemy.name} (${enemy.hp}/${enemy.maxHp} HP, ${enemy.shield} shield, ${enemy.atk} ATK)`,
          action: { action: 'move' as const, index: move.index, targetIndex: enemy.index },
        })),
    );
  }

  if (snapshot.phase === 'bounty_draft') {
    return observation.draftOptions.map((option) => ({
      key: `bounty_${option.index}`,
      description: `${option.title}: ${option.desc}`,
      action: { action: 'pick' as const, index: option.index },
    }));
  }

  if (snapshot.phase === 'power_draft') {
    const actions: ClassifierAction[] = [];
    const full = snapshot.hero.powers.length >= MAX_HERO_POWERS;
    for (const option of observation.draftOptions) {
      const matchingSlot = snapshot.hero.powers.findIndex((power) => power.color === option.color);
      const slots = full
        ? matchingSlot >= 0
          ? [matchingSlot]
          : snapshot.hero.powers.map((_, index) => index)
        : matchingSlot >= 0
          ? []
          : [snapshot.hero.powers.length];
      for (const slot of slots) {
        const replaced = full ? snapshot.hero.powers[slot] : undefined;
        actions.push({
          key: `power_${option.index}_slot_${slot}`,
          description: `${option.title} (T${option.tier} ${option.color}, ${option.maxGems} charge): ${option.desc}; ${replaced ? `replace [${slot}] ${replaced.name}` : `equip in slot ${slot}`}`,
          action: {
            action: 'pick' as const,
            index: option.index,
            ...(full ? { replaceSlot: slot } : {}),
          },
        });
      }
    }
    if (full) {
      actions.push({
        key: 'keep_powers',
        description: 'Keep all four equipped powers (+35% healing and +3 ATK)',
        action: { action: 'pick', index: -1 },
      });
    }
    return actions;
  }

  return [];
}

function checkpointValues(
  decision: number,
  level: number,
  elapsedMs: number,
  totals: { input: number; output: number; totalTokens: number; cost: number },
): ClassifierCostCheckpoint {
  return { decision, level, elapsedMs, ...totals };
}

function readChoice(result: ClassifierResult, key: string): string | undefined {
  const answer = result.answers[key];
  return answer?.type === 'choice' ? answer.choice : undefined;
}

export async function runClassifierPlaytest(options: ClassifierPlaytestOptions): Promise<ClassifierPlaytestReport> {
  const maxDecisions = options.maxDecisions ?? 200;
  if (!Number.isInteger(options.maxLevel) || options.maxLevel < 1 || options.maxLevel > GAME_LEVEL_CAP) {
    throw new Error(`maxLevel must be an integer from 1 to ${GAME_LEVEL_CAP}.`);
  }
  if (!Number.isInteger(maxDecisions) || maxDecisions < 1) {
    throw new Error('maxDecisions must be a positive integer.');
  }

  const controller = options.controller ?? createPlaytestToolController({
    isSingleCampaign: () => true,
    maxDecisions,
  });
  const startedAt = Date.now();
  const started = await controller.newRun({ maxLevel: options.maxLevel, includeBoard: true, maxMoves: 100 });
  let telemetry = started.details;

  const totals = { input: 0, output: 0, totalTokens: 0, cost: 0 };
  const checkpoints: ClassifierCostCheckpoint[] = [];
  const steps: ClassifierDecisionRecord[] = [];
  const checkpointTurns = new Set(options.checkpoints ?? [10, 100, 200]);
  let requests = 0;
  let decisions = 0;
  let providerReportedCost = true;
  let stopReason: ClassifierPlaytestReport['stopReason'] = 'completed';
  let error: string | undefined;

  while (decisions < maxDecisions) {
    const observation = controller.observe();
    if (observation.snapshot.phase === 'victory' || observation.snapshot.phase === 'defeat') break;
    const actions = enumerateClassifierActions(observation);
    if (actions.length === 0) {
      stopReason = 'error';
      error = `No legal actions available in phase ${observation.snapshot.phase}.`;
      break;
    }

    const byKey = new Map(actions.map((choice) => [choice.key, choice]));
    const livingEnemies = observation.snapshot.enemies.filter((enemy) => enemy.hp > 0);
    const separateCombat = options.separateCombatQuestions && observation.snapshot.phase === 'combat' && actions.length > 1;
    const singleActionStop = options.allowModelStop && actions.length === 1;
    const questions: ClassifierRequest['questions'] = {};
    if (separateCombat) {
      if (observation.legalMoves.length > 1) {
        questions.move = {
          type: 'choice',
          instructions: 'Choose the legal swap that maximizes the chance of clearing the campaign cap.',
          criteria: Object.fromEntries(observation.legalMoves.map((move) => [String(move.index), move.label])),
        };
      }
      if (livingEnemies.length > 1) {
        questions.target = {
          type: 'choice',
          instructions: 'Choose the living enemy to target with the selected swap.',
          criteria: Object.fromEntries(livingEnemies.map((enemy) => [String(enemy.index), `${enemy.name} (${enemy.hp}/${enemy.maxHp} HP, ${enemy.shield} shield, ${enemy.atk} ATK)`])),
        };
      }
    } else {
      questions.decision = {
        type: 'choice',
        instructions: 'Choose the single legal action that maximizes the chance of clearing the campaign cap. Consider survival, damage, extra turns, charge, target selection and long-term draft value.',
        criteria: singleActionStop
          ? {
              execute_only_action: actions[0].description,
              end_campaign: 'End the campaign now instead of executing the only legal action.',
            }
          : Object.fromEntries(actions.map((choice) => [choice.key, choice.description])),
      };
    }

    requests += 1;
    const result = await options.classify({
      state: {
        rules: options.rules ?? DEFAULT_RULES,
        objective: `Clear level ${options.maxLevel}; every move, target, bounty, power and replacement is your choice.`,
        snapshot: observation.snapshot,
        legalMoves: observation.legalMoves,
        draftOptions: observation.draftOptions,
      },
      questions,
    });

    if (result.usage) {
      totals.input += result.usage.input;
      totals.output += result.usage.output;
      totals.totalTokens += result.usage.totalTokens;
      totals.cost += result.usage.cost.total;
      providerReportedCost = providerReportedCost && result.usage.cost.totalFromProvider === true;
    } else {
      providerReportedCost = false;
    }

    if (result.stopReason !== 'stop') {
      stopReason = 'error';
      error = `Classifier request ${requests} ${result.stopReason}: ${result.errorMessage ?? 'unknown error'}`;
      break;
    }
    let selected: ClassifierAction | undefined;
    let invalidChoice: string | undefined;
    if (separateCombat) {
      const moveChoice = observation.legalMoves.length === 1
        ? String(observation.legalMoves[0].index)
        : readChoice(result, 'move');
      const targetChoice = livingEnemies.length === 1
        ? String(livingEnemies[0].index)
        : readChoice(result, 'target');
      if (moveChoice && targetChoice) {
        selected = byKey.get(`move_${moveChoice}_target_${targetChoice}`);
        if (!selected) invalidChoice = `move ${moveChoice}, target ${targetChoice}`;
      } else {
        invalidChoice = `move ${moveChoice ?? '<missing>'}, target ${targetChoice ?? '<missing>'}`;
      }
    } else {
      const choice = readChoice(result, 'decision');
      if (singleActionStop && choice === 'end_campaign') {
        stopReason = 'model_stop';
        break;
      }
      selected = singleActionStop && choice === 'execute_only_action'
        ? actions[0]
        : choice
          ? byKey.get(choice)
          : undefined;
      invalidChoice = choice;
    }
    if (!selected) {
      stopReason = 'error';
      error = `Classifier request ${requests} returned an invalid choice: ${invalidChoice ?? '<missing>'}.`;
      break;
    }

    const confidence = result.answers.decision?.confidence
      ?? result.answers.move?.confidence
      ?? result.answers.target?.confidence;
    const actionResult = await controller.act(selected.action);
    telemetry = actionResult.details ?? telemetry;
    const resultText = actionResult.content[0]?.text ?? '';
    if (resultText.startsWith('Error:')) {
      stopReason = 'error';
      error = `Controller rejected classifier request ${requests}: ${resultText.split('\n')[0]}`;
      break;
    }

    decisions += 1;
    const checkpoint = checkpointValues(decisions, observation.snapshot.level, Date.now() - startedAt, totals);
    steps.push({
      ...checkpoint,
      request: requests,
      phase: observation.snapshot.phase,
      choice: selected.key,
      confidence,
      action: selected.action,
      responseId: result.responseId,
    });
    if (checkpointTurns.has(decisions)) {
      checkpoints.push(checkpoint);
      options.onCheckpoint?.(checkpoint);
    }
  }

  if (stopReason === 'completed' && telemetry.outcome === 'in_progress' && decisions >= maxDecisions) {
    stopReason = 'decision_limit';
  }

  return {
    modelId: options.modelId,
    maxLevel: options.maxLevel,
    maxDecisions,
    stopReason,
    error,
    requests,
    decisions,
    durationMs: Date.now() - startedAt,
    telemetry,
    ...totals,
    providerReportedCost,
    checkpoints,
    steps,
  };
}

export function formatClassifierPlaytestReport(report: ClassifierPlaytestReport): string {
  const telemetry = report.telemetry;
  const lines = [
    `Classifier playtest: ${report.modelId}`,
    `Status: ${report.stopReason}; game outcome: ${telemetry.outcome}; level reached: ${telemetry.levelReached}/${report.maxLevel}`,
    `Decisions: ${report.decisions}; requests: ${report.requests}; swaps: ${telemetry.totalPlayerSwaps}; duration: ${(report.durationMs / 1000).toFixed(3)}s`,
    `Usage: ${report.totalTokens} total tokens (${report.input} input, ${report.output} output)`,
    `Cost: $${report.cost.toFixed(9)} (${report.providerReportedCost ? 'provider reported' : 'catalog or incomplete'})`,
  ];
  if (report.checkpoints.length) {
    lines.push(`Checkpoints: ${report.checkpoints.map((point) => `${point.decision}=$${point.cost.toFixed(9)} / ${(point.elapsedMs / 1000).toFixed(3)}s`).join(', ')}`);
  }
  if (report.error) lines.push(`Error: ${report.error}`);
  return lines.join('\n');
}
