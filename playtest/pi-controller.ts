import {
  DEFAULT_MAX_LEVEL,
  HeadlessPlaytestSession,
  runBatchSimulation,
} from './headless';
import type {
  BaselinePolicyName,
  BatchSimReport,
  DraftOptionSummary,
  LegalMoveSummary,
  RunTelemetry,
  StateSnapshot,
  TierPreference,
  TurnActionResult,
} from './types';

export type PlaytestAction = 'move' | 'tmove' | 'target' | 'pick' | 'swap' | 'state';

export interface NewRunParams {
  includeBoard?: boolean;
  maxMoves?: number;
  maxLevel?: number;
}

export interface ActParams {
  action: PlaytestAction;
  index?: number;
  targetIndex?: number;
  replaceSlot?: number;
  swap?: number[];
  includeBoard?: boolean;
}

export interface BatchSimParams {
  seed?: number;
  runs?: number;
  maxLevel?: number;
  policy?: BaselinePolicyName;
  tierPreference?: TierPreference;
}

export interface ToolTextResult<TDetails> {
  content: { type: 'text'; text: string }[];
  details: TDetails;
}

export interface PlaytestToolControllerOptions {
  isSingleCampaign?: () => boolean;
  maxDecisions?: number | null;
}

export interface PlaytestControllerObservation {
  snapshot: StateSnapshot;
  legalMoves: LegalMoveSummary[];
  draftOptions: DraftOptionSummary[];
}

export interface PlaytestToolController {
  newRun: (params: NewRunParams) => Promise<ToolTextResult<RunTelemetry>>;
  act: (params: ActParams) => Promise<ToolTextResult<RunTelemetry | null>>;
  batchSim: (params: BatchSimParams) => Promise<ToolTextResult<BatchSimReport>>;
  runPlaytestSim: (runs?: number) => Promise<BatchSimReport>;
  observe: () => PlaytestControllerObservation;
  beginObservation: () => void;
  clearSession: () => void;
}

function resolveMaxLevel(maxLevel: number | undefined): number | null {
  if (maxLevel === undefined) return DEFAULT_MAX_LEVEL;
  return maxLevel <= 0 ? null : Math.floor(maxLevel);
}

function formatTurnResult(res: TurnActionResult, observationOverride?: string): string {
  const obs = observationOverride ?? res.observation;
  const headerParts: string[] = [];
  if (!res.ok && res.error) {
    headerParts.push(`Error: ${res.error}`);
  }
  if (res.events.length > 0) {
    headerParts.push(`Events: ${res.events.join(' | ')}`);
  } else if (res.actionSummary) {
    headerParts.push(`Events: ${res.actionSummary}`);
  }
  return headerParts.length > 0 ? `${headerParts.join('\n')}\n${obs}` : obs;
}

function controllerError(active: HeadlessPlaytestSession, error: string): ToolTextResult<RunTelemetry> {
  const snapshot = active.getSnapshot();
  const res: TurnActionResult = {
    ok: false,
    error,
    actionSummary: error,
    events: [],
    phase: snapshot.phase,
    encounter: snapshot.level,
    turnNumber: snapshot.turnNumber,
    observation: active.formatObservation({ includeBoard: true }),
  };
  return {
    content: [{ type: 'text', text: formatTurnResult(res) }],
    details: active.getTelemetry(),
  };
}

export function createPlaytestToolController(
  opts?: PlaytestToolControllerOptions,
): PlaytestToolController {
  const isSingleCampaign =
    opts?.isSingleCampaign ?? (() => process.env.DEADEYE_SINGLE_CAMPAIGN === '1');
  const envMaxDecisions = Number.parseInt(process.env.DEADEYE_MAX_DECISIONS ?? '', 10);
  const maxDecisions = opts?.maxDecisions !== undefined
    ? opts.maxDecisions
    : Number.isFinite(envMaxDecisions) && envMaxDecisions > 0 ? envMaxDecisions : null;
  let session: HeadlessPlaytestSession | null = null;
  let actionsSinceObservation = 0;
  let decisionCount = 0;

  function getOrCreateSession(sessionOpts?: {
    includeBoard?: boolean;
    maxMoves?: number;
    maxLevel?: number | null;
  }): HeadlessPlaytestSession {
    if (!session) {
      session = new HeadlessPlaytestSession(sessionOpts);
    }
    return session;
  }

  return {
    async newRun(params: NewRunParams): Promise<ToolTextResult<RunTelemetry>> {
      const maxLevel = resolveMaxLevel(params.maxLevel);
      const sessionOpts = {
        includeBoard: params.includeBoard,
        maxMoves: params.maxMoves,
        maxLevel,
      };
      // Keep a model retry from silently discarding a paid campaign.
      if (session && isSingleCampaign()) {
        return {
          content: [
            {
              type: 'text',
              text:
                'Campaign already started. Continue with deadeye_act or stop if finished.\n' +
                session.formatObservation({ includeBoard: true }),
            },
          ],
          details: session.getTelemetry(),
        };
      }
      const active = getOrCreateSession(sessionOpts);
      const res = active.reset(sessionOpts);
      actionsSinceObservation = 1;
      decisionCount = 0;

      return {
        content: [{ type: 'text', text: formatTurnResult(res) }],
        details: active.getTelemetry(),
      };
    },

    async act(params: ActParams): Promise<ToolTextResult<RunTelemetry | null>> {
      if (!session && isSingleCampaign()) {
        return {
          content: [
            {
              type: 'text',
              text: 'No active campaign. Call deadeye_new_run with the requested maxLevel to start.',
            },
          ],
          details: null,
        };
      }

      const active = getOrCreateSession({ includeBoard: params.includeBoard });
      if ((params.action === 'move' || params.action === 'tmove' || params.action === 'pick') && params.index === undefined) {
        return controllerError(active, `${params.action} requires an explicit index.`);
      }
      const isGameAction = params.action !== 'state';
      if (isGameAction && actionsSinceObservation > 0) {
        return controllerError(active, 'Multiple game actions in one observation are not allowed. Wait for the next assistant observation.');
      }
      if (isGameAction && maxDecisions !== null && decisionCount >= maxDecisions) {
        return controllerError(active, `Decision limit (${maxDecisions}) reached. Stop and report the decision-limit result.`);
      }
      if (isGameAction) actionsSinceObservation += 1;

      let res: TurnActionResult;

      switch (params.action) {
        case 'move':
        case 'tmove': {
          const idx = params.index ?? 0;
          if (params.targetIndex !== undefined) {
            res = await active.stepTargetAndMove(params.targetIndex, idx);
          } else {
            res = await active.stepMove(idx);
          }
          break;
        }
        case 'target': {
          const idx = params.index ?? params.targetIndex ?? 0;
          res = active.stepTarget(idx);
          break;
        }
        case 'pick': {
          const idx = params.index ?? 0;
          res = active.stepDraftChoice(idx, params.replaceSlot);
          break;
        }
        case 'swap': {
          const coords = params.swap ?? [];
          if (coords.length !== 4) {
            res = {
              ok: false,
              error: 'swap requires [r1, c1, r2, c2] (4 integers).',
              actionSummary: 'Invalid swap arguments',
              events: [],
              phase: 'combat',
              encounter: active.getTelemetry().levelReached,
              turnNumber: active.getTelemetry().totalPlayerSwaps,
              observation: active.formatObservation({ includeBoard: params.includeBoard }),
            };
          } else {
            res = await active.stepSwap(coords[0], coords[1], coords[2], coords[3]);
          }
          break;
        }
        case 'state':
        default: {
          const obs = active.formatObservation({ includeBoard: params.includeBoard });
          const snap = active.getSnapshot();
          res = {
            ok: true,
            actionSummary: 'Current state snapshot',
            events: [],
            phase: snap.phase,
            encounter: snap.level,
            turnNumber: snap.turnNumber,
            observation: obs,
          };
          break;
        }
      }

      if (isGameAction && res.ok) decisionCount += 1;

      const obsOverride =
        params.includeBoard !== undefined
          ? active.formatObservation({ includeBoard: params.includeBoard })
          : undefined;

      return {
        content: [{ type: 'text', text: formatTurnResult(res, obsOverride) }],
        details: active.getTelemetry(),
      };
    },

    observe(): PlaytestControllerObservation {
      if (!session && isSingleCampaign()) {
        throw new Error('No active campaign. Call newRun with the requested maxLevel first.');
      }
      actionsSinceObservation = 0;
      const active = getOrCreateSession({ includeBoard: true });
      return {
        snapshot: active.getSnapshot(),
        legalMoves: active.getLegalMoves(),
        draftOptions: active.getDraftOptions(),
      };
    },

    beginObservation(): void {
      actionsSinceObservation = 0;
    },

    async batchSim(params: BatchSimParams): Promise<ToolTextResult<BatchSimReport>> {
      const runs = Math.min(1000, Math.max(1, Math.round(params.runs ?? 100)));
      const maxLevel = resolveMaxLevel(params.maxLevel);
      const policy: BaselinePolicyName = params.policy ?? 'heuristic';
      const tierPreference: TierPreference = params.tierPreference ?? 'any';

      let report: BatchSimReport;
      try {
        report = await runBatchSimulation({
          runs,
          maxLevel,
          policy,
          tierPreference,
          seed: params.seed,
        });
      } finally {
        session = null;
        actionsSinceObservation = 0;
        decisionCount = 0;
      }

      return {
        content: [{ type: 'text', text: report.summaryText }],
        details: report,
      };
    },

    async runPlaytestSim(runs = 100): Promise<BatchSimReport> {
      const clampedRuns = Number.isFinite(runs) && runs > 0 ? Math.min(1000, Math.floor(runs)) : 100;
      try {
        return await runBatchSimulation({
          runs: clampedRuns,
          maxLevel: DEFAULT_MAX_LEVEL,
          policy: 'heuristic',
          tierPreference: 'any',
        });
      } finally {
        session = null;
        actionsSinceObservation = 0;
        decisionCount = 0;
      }
    },

    clearSession(): void {
      session = null;
      actionsSinceObservation = 0;
      decisionCount = 0;
    },
  };
}
