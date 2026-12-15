import { StringEnum, Type } from "@earendil-works/pi-ai";
import { defineTool, type ExtensionAPI } from "@earendil-works/pi-coding-agent";
import {
  DEFAULT_MAX_LEVEL,
  HeadlessPlaytestSession,
  runBatchSimulation,
} from "../../playtest/headless";
import type {
  BaselinePolicyName,
  BatchSimReport,
  RunTelemetry,
  TierPreference,
  TurnActionResult,
} from "../../playtest/types";

let session: HeadlessPlaytestSession | null = null;

function getOrCreateSession(opts?: {
  includeBoard?: boolean;
  maxMoves?: number;
  maxLevel?: number | null;
}): HeadlessPlaytestSession {
  if (!session) {
    session = new HeadlessPlaytestSession(opts);
  }
  return session;
}

function formatTurnResult(res: TurnActionResult, observationOverride?: string): string {
  const obs = observationOverride ?? res.observation;
  const headerParts: string[] = [];
  if (!res.ok && res.error) {
    headerParts.push(`Error: ${res.error}`);
  }
  if (res.events.length > 0) {
    headerParts.push(`Events: ${res.events.join(" | ")}`);
  } else if (res.actionSummary) {
    headerParts.push(`Events: ${res.actionSummary}`);
  }
  return headerParts.length > 0 ? `${headerParts.join("\n")}\n${obs}` : obs;
}

const newRunTool = defineTool({
  name: "deadeye_new_run",
  label: "Deadeye New Run",
  description:
    "Start or reset a headless Deadeye Duel playtest run (default cap: 15 levels, or 0 for uncapped endless). Returns compact state observation and legal moves (board scan order, not pre-ranked).",
  promptSnippet: "Start/reset a headless Deadeye Duel playtest run",
  executionMode: "sequential",
  parameters: Type.Object({
    includeBoard: Type.Optional(
      Type.Boolean({
        description: "Include compact 1-line 8x7 board grid in observations (default false)",
      }),
    ),
    maxMoves: Type.Optional(
      Type.Number({
        description: "Max legal moves listed per turn (default 24)",
      }),
    ),
    maxLevel: Type.Optional(
      Type.Number({
        description: "Max encounter level cap before victory (default 15; pass 0 for uncapped endless)",
      }),
    ),
  }),
  async execute(_toolCallId, params): Promise<{ content: { type: "text"; text: string }[]; details: RunTelemetry }> {
    const maxLevel =
      params.maxLevel === undefined
        ? DEFAULT_MAX_LEVEL
        : params.maxLevel <= 0
          ? null
          : Math.floor(params.maxLevel);
    const opts = {
      includeBoard: params.includeBoard,
      maxMoves: params.maxMoves,
      maxLevel,
    };
    const active = getOrCreateSession(opts);
    const res = active.reset(opts);

    return {
      content: [{ type: "text", text: formatTurnResult(res) }],
      details: active.getTelemetry(),
    };
  },
});

const actTool = defineTool({
  name: "deadeye_act",
  label: "Deadeye Act",
  description:
    "Execute a turn or draft action in Deadeye Duel: 'move' (by legal move index, with optional targetIndex to switch target in same step), 'tmove' (focus targetIndex then play move index), 'pick' (bounty 0..2, or power draft 0..2 / -1 skip with optional replaceSlot 0..2 when 3/3 full), 'target' (focus enemy index), 'swap' ([r1,c1,r2,c2]), 'auto' (fast-forward steps), or 'state' (inspect current state).",
  promptSnippet: "Take a combat move, draft pick, target switch, or auto-step in Deadeye Duel",
  executionMode: "sequential",
  parameters: Type.Object({
    action: StringEnum(["move", "tmove", "target", "pick", "swap", "auto", "state"] as const, {
      description: "Action type to perform",
    }),
    index: Type.Optional(
      Type.Number({
        description:
          "Move index for 'move'/'tmove', enemy index for 'target', or draft choice 0..2 (or -1 skip in 3/3 power_draft) for 'pick'",
      }),
    ),
    targetIndex: Type.Optional(
      Type.Number({
        description: "Optional enemy index to focus before executing 'move' or 'tmove'",
      }),
    ),
    replaceSlot: Type.Optional(
      Type.Number({
        description: "Equipped power slot 0..2 to replace when 3/3 full during 'pick' in power_draft",
      }),
    ),
    swap: Type.Optional(
      Type.Array(Type.Number(), {
        description: "[r1, c1, r2, c2] board coordinates for 'swap'",
      }),
    ),
    steps: Type.Optional(
      Type.Number({
        description: "Number of decisions to auto-play for 'auto' (default 1)",
      }),
    ),
    policy: Type.Optional(
      StringEnum(["heuristic", "random"] as const, {
        description: "Auto-play policy for 'auto' (default 'heuristic')",
      }),
    ),
    includeBoard: Type.Optional(
      Type.Boolean({
        description: "Include compact 8x7 board grid in returned observation",
      }),
    ),
  }),
  async execute(_toolCallId, params): Promise<{ content: { type: "text"; text: string }[]; details: RunTelemetry }> {
    const active = getOrCreateSession({ includeBoard: params.includeBoard });
    let res: TurnActionResult;

    switch (params.action) {
      case "move":
      case "tmove": {
        const idx = params.index ?? 0;
        if (params.targetIndex !== undefined) {
          res = await active.stepTargetAndMove(params.targetIndex, idx);
        } else {
          res = await active.stepMove(idx);
        }
        break;
      }
      case "target": {
        const idx = params.index ?? params.targetIndex ?? 0;
        res = active.stepTarget(idx);
        break;
      }
      case "pick": {
        const idx = params.index ?? 0;
        res = active.stepDraftChoice(idx, params.replaceSlot);
        break;
      }
      case "swap": {
        const coords = params.swap ?? [];
        if (coords.length !== 4) {
          res = {
            ok: false,
            error: "swap requires [r1, c1, r2, c2] (4 integers).",
            actionSummary: "Invalid swap arguments",
            events: [],
            phase: "combat",
            encounter: active.getTelemetry().levelReached,
            turnNumber: active.getTelemetry().totalPlayerSwaps,
            observation: active.formatObservation({ includeBoard: params.includeBoard }),
          };
        } else {
          res = await active.stepSwap(coords[0], coords[1], coords[2], coords[3]);
        }
        break;
      }
      case "auto": {
        const steps = Math.max(1, params.steps ?? 1);
        const policy: BaselinePolicyName = params.policy ?? "heuristic";
        res = await active.stepAuto(steps, policy);
        break;
      }
      case "state":
      default: {
        const obs = active.formatObservation({ includeBoard: params.includeBoard });
        const snap = active.getSnapshot();
        res = {
          ok: true,
          actionSummary: "Current state snapshot",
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
      content: [{ type: "text", text: formatTurnResult(res, obsOverride) }],
      details: active.getTelemetry(),
    };
  },
});

const batchSimTool = defineTool({
  name: "deadeye_batch_sim",
  label: "Deadeye Batch Sim",
  description:
    "Run fast headless Monte Carlo simulations (e.g. 100-500 runs in <1s) to measure survival rates by level, win rate at maxLevel cap (default 15), and Tier I/II/III power performance.",
  promptSnippet: "Run Monte Carlo batch balance simulations of Deadeye Duel",
  parameters: Type.Object({
    runs: Type.Optional(
      Type.Number({
        description: "Number of runs to simulate (default 100, max 1000)",
      }),
    ),
    maxLevel: Type.Optional(
      Type.Number({
        description: "Max encounter level cap per run (default 15; pass 0 for uncapped endless)",
      }),
    ),
    policy: Type.Optional(
      StringEnum(["heuristic", "random"] as const, {
        description: "Bot move policy (default 'heuristic')",
      }),
    ),
    tierPreference: Type.Optional(
      StringEnum(["any", "tier1", "tier2", "tier3"] as const, {
        description: "Power draft tier preference at stage milestones (default 'any')",
      }),
    ),
  }),
  async execute(_toolCallId, params): Promise<{ content: { type: "text"; text: string }[]; details: BatchSimReport }> {
    const runs = Math.min(1000, Math.max(1, Math.round(params.runs ?? 100)));
    const maxLevel =
      params.maxLevel === undefined
        ? DEFAULT_MAX_LEVEL
        : params.maxLevel <= 0
          ? null
          : Math.floor(params.maxLevel);
    const policy: BaselinePolicyName = params.policy ?? "heuristic";
    const tierPreference: TierPreference = params.tierPreference ?? "any";

    const report = await runBatchSimulation({
      runs,
      maxLevel,
      policy,
      tierPreference,
    });

    return {
      content: [{ type: "text", text: report.summaryText }],
      details: report,
    };
  },
});

export default function playtestExtension(pi: ExtensionAPI): void {
  pi.registerTool(newRunTool);
  pi.registerTool(actTool);
  pi.registerTool(batchSimTool);

  pi.registerCommand("playtest-sim", {
    description: "Run a quick 100-run heuristic Monte Carlo balance simulation of Deadeye Duel (Lv 15 cap)",
    handler: async (args, ctx) => {
      const parsedRuns = Number.parseInt(args.trim(), 10);
      const runs = Number.isFinite(parsedRuns) && parsedRuns > 0 ? Math.min(1000, parsedRuns) : 100;
      const report = await runBatchSimulation({
        runs,
        maxLevel: DEFAULT_MAX_LEVEL,
        policy: "heuristic",
        tierPreference: "any",
      });
      const pct = (report.winRate * 100).toFixed(1);
      const msg = `Deadeye Sim (${report.runs} runs, Lv ${DEFAULT_MAX_LEVEL} cap, heuristic): ${pct}% win rate (${report.wins}/${report.runs}), avg Lv ${report.avgLevelReached.toFixed(1)}, avg ${report.avgTurnsPerRun.toFixed(1)} turns`;
      if (ctx.hasUI) {
        ctx.ui.notify(msg, "info");
      }
      pi.sendMessage({
        customType: "deadeye-sim",
        content: report.summaryText,
        display: true,
        details: report,
      });
    },
  });
}
