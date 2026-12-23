import {
  DEFAULT_MAX_LEVEL,
  HeadlessPlaytestSession,
  runBatchSimulation,
} from './headless';
import type {
  BaselinePolicyName,
  BatchSimReport,
  RunTelemetry,
  TierPreference,
  TurnActionResult,
} from './types';

export type PlaytestAction = 'move' | 'tmove' | 'target' | 'pick' | 'reroll' | 'swap' | 'state';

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
}

export interface PlaytestToolController {
  observe: () => {
    snapshot: ReturnType<HeadlessPlaytestSession['getSnapshot']>;
    legalMoves: ReturnType<HeadlessPlaytestSession['getLegalMoves']>;
    draftOptions: ReturnType<HeadlessPlaytestSession['getDraftOptions']>;
  } | null;
  newRun: (params: NewRunParams) => Promise<ToolTextResult<RunTelemetry>>;
  act: (params: ActParams) => Promise<ToolTextResult<RunTelemetry | null>>;
  batchSim: (params: BatchSimParams) => Promise<ToolTextResult<BatchSimReport>>;
  runPlaytestSim: (runs?: number) => Promise<BatchSimReport>;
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

export function createPlaytestToolController(
  opts?: PlaytestToolControllerOptions,
): PlaytestToolController {
  const isSingleCampaign =
    opts?.isSingleCampaign ?? (() => process.env.DEADEYE_SINGLE_CAMPAIGN === '1');
  let session: HeadlessPlaytestSession | null = null;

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
    observe() {
      if (!session) return null;
      return {
        snapshot: session.getSnapshot(),
        legalMoves: session.getLegalMoves(),
        draftOptions: session.getDraftOptions(),
      };
    },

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
        case 'reroll': {
          res = active.stepReroll();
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

      const obsOverride =
        params.includeBoard !== undefined
          ? active.formatObservation({ includeBoard: params.includeBoard })
          : undefined;

      return {
        content: [{ type: 'text', text: formatTurnResult(res, obsOverride) }],
        details: active.getTelemetry(),
      };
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
      }
    },

    clearSession(): void {
      session?.dispose();
      session = null;
    },
  };
}
