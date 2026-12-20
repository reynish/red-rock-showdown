import { readFileSync } from "node:fs";
import { StringEnum, Type, type ClassifierContext } from "@earendil-works/pi-ai";
import { defineTool, type ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { formatClassifierPlaytestReport, runClassifierPlaytest } from "../../playtest/classifier";
import { DEFAULT_MAX_LEVEL } from "../../playtest/headless";
import { createPlaytestToolController } from "../../playtest/pi-controller";
import type { BatchSimReport, RunTelemetry } from "../../playtest/types";
import { GAME_LEVEL_CAP } from "../../src/types";

const controller = createPlaytestToolController();

const newRunTool = defineTool({
  name: "deadeye_new_run",
  label: "Deadeye New Run",
  description:
    "Start a headless Red Rock Redemption playtest run (default cap: 15 levels, or 0 for the full campaign to level 100). Returns compact state observation and legal moves (board scan order, not pre-ranked).",
  promptSnippet: "Start/reset a headless Red Rock Redemption playtest run",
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
        description: "Max encounter level cap before victory (default 15; pass 0 for the full campaign to level 100)",
      }),
    ),
  }),
  async execute(_toolCallId, params): Promise<{ content: { type: "text"; text: string }[]; details: RunTelemetry }> {
    return controller.newRun(params);
  },
});

const actTool = defineTool({
  name: "deadeye_act",
  label: "Deadeye Act",
  description:
    "Execute a turn or draft action in Red Rock Redemption: 'move' (by legal move index, with optional targetIndex to switch target in same step), 'tmove' (focus targetIndex then play move index), 'pick' (bounty 0..2, or power draft 0..2 / -1 keep with replaceSlot 0..3 for a matching color or a full tray), 'target' (focus enemy index), 'swap' ([r1,c1,r2,c2]), or 'state' (inspect current state, including shields, powers, first-cast stat boosts and color bonuses on both sides).",
  promptSnippet: "Take a combat move, draft pick, or target switch in Red Rock Redemption",
  executionMode: "sequential",
  parameters: Type.Object({
    action: StringEnum(["move", "tmove", "target", "pick", "swap", "state"] as const, {
      description: "Action type to perform",
    }),
    index: Type.Optional(
      Type.Number({
        description:
          "Move index (required for 'move'/'tmove'), enemy index for 'target', or draft choice 0..2 (required for 'pick', or -1 to keep all four equipped powers)",
      }),
    ),
    targetIndex: Type.Optional(
      Type.Number({
        description: "Optional enemy index to focus before executing 'move' or 'tmove'",
      }),
    ),
    replaceSlot: Type.Optional(
      Type.Number({
        description: "Equipped power slot 0..3 to replace for a matching color or a full tray during 'pick' in power_draft",
      }),
    ),
    swap: Type.Optional(
      Type.Array(Type.Number(), {
        description: "[r1, c1, r2, c2] board coordinates for 'swap'",
      }),
    ),
    includeBoard: Type.Optional(
      Type.Boolean({
        description: "Include compact 8x7 board grid in returned observation",
      }),
    ),
  }),
  async execute(
    _toolCallId,
    params,
  ): Promise<{ content: { type: "text"; text: string }[]; details: RunTelemetry | null }> {
    return controller.act(params);
  },
});

const batchSimTool = defineTool({
  name: "deadeye_batch_sim",
  label: "Deadeye Batch Sim",
  description:
    "Run fast headless Monte Carlo simulations (e.g. 100-500 runs in <1s) to measure survival rates by level, level 100 victories, clears at the requested simulation cap (default 15), and Tier I/II/III power performance. Note: running a batch simulation resets any active playtest run.",
  promptSnippet: "Run Monte Carlo batch balance simulations of Red Rock Redemption",
  parameters: Type.Object({
    seed: Type.Optional(Type.Number({ description: "Optional unsigned 32-bit seed for repeatable batches" })),
    runs: Type.Optional(
      Type.Number({
        description: "Number of runs to simulate (default 100, max 1000)",
      }),
    ),
    maxLevel: Type.Optional(
      Type.Number({
        description: "Max encounter level cap per run (default 15; pass 0 for the full campaign to level 100)",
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
    return controller.batchSim(params);
  },
});

const PRUNE_MAX_TURNS = 32;
const PRUNE_KEEP_TURNS = 2;
const PRUNE_STRIDE = PRUNE_MAX_TURNS - PRUNE_KEEP_TURNS;

function prunePlaytestMessages<T extends { role?: string }>(messages: readonly T[]): T[] | undefined {
  if (messages.length === 0) return undefined;
  const firstUserIdx = messages.findIndex((m) => m.role === "user");
  if (firstUserIdx < 0) return undefined;

  const groups: T[][] = [];
  let current: T[] | null = null;
  for (let i = firstUserIdx + 1; i < messages.length; i++) {
    const msg = messages[i];
    if (msg.role === "assistant") {
      current = [msg];
      groups.push(current);
    } else if (current && msg.role === "toolResult") {
      current.push(msg);
    } else {
      // Preserve any unexpected mid-run user/system marker in its own group boundary.
      current = null;
      groups.push([msg]);
    }
  }

  if (groups.length <= PRUNE_MAX_TURNS) return undefined;
  const drop = Math.floor((groups.length - PRUNE_KEEP_TURNS - 1) / PRUNE_STRIDE) * PRUNE_STRIDE;
  if (drop <= 0) return undefined;

  const kept: T[] = [messages[firstUserIdx]];
  for (let i = drop; i < groups.length; i++) {
    kept.push(...groups[i]);
  }
  return kept;
}

export default function playtestExtension(pi: ExtensionAPI): void {
  pi.on("message_start", (event) => {
    if (event.message.role === "assistant") controller.beginObservation();
  });

  pi.registerTool(newRunTool);
  pi.registerTool(actTool);
  pi.registerTool(batchSimTool);

  if (process.env.DEADEYE_SINGLE_CAMPAIGN === "1" && process.env.DEADEYE_PRUNE_CONTEXT !== "0") {
    pi.on("context", async (event) => {
      const pruned = prunePlaytestMessages(event.messages);
      if (pruned) return { messages: pruned };
    });
  }

  pi.registerCommand("playtest-classifier", {
    description: "Play with an OpenRouter decision model: /playtest-classifier [model-id] [level-cap] [max-decisions]",
    handler: async (args, ctx) => {
      const parts = args.trim() ? args.trim().split(/\s+/) : [];
      if (parts.length > 3) throw new Error("Usage: /playtest-classifier [model-id] [level-cap] [max-decisions]");
      const modelId = parts[0] ?? "~typesafe/jev-latest";
      const maxLevel = Number(parts[1] ?? GAME_LEVEL_CAP);
      const maxDecisions = Number(parts[2] ?? 200);
      if (!Number.isInteger(maxLevel) || maxLevel < 1 || maxLevel > GAME_LEVEL_CAP) {
        throw new Error(`Level cap must be an integer from 1 to ${GAME_LEVEL_CAP}.`);
      }
      if (!Number.isInteger(maxDecisions) || maxDecisions < 1) {
        throw new Error("Max decisions must be a positive integer.");
      }
      const model = ctx.modelRegistry.findOfType("classifier", "openrouter", modelId);
      if (!model) throw new Error(`OpenRouter classifier not found: ${modelId}`);
      const rules = readFileSync(new URL("../../playtest/prompts/playtester-system.md", import.meta.url), "utf8")
        .split("## Tool Protocol")[0]
        .trim();

      pi.sendMessage({
        customType: "deadeye-classifier-start",
        content: `Starting ${modelId} at level cap ${maxLevel} for at most ${maxDecisions} decisions.`,
        display: true,
        details: { modelId, maxLevel, maxDecisions },
      });
      const report = await runClassifierPlaytest({
        modelId,
        maxLevel,
        maxDecisions,
        rules,
        separateCombatQuestions: modelId.includes("gemini-decision"),
        allowModelStop: modelId.includes("gemini-decision"),
        classify: (request) => ctx.modelRegistry.classify(model, request as unknown as ClassifierContext),
        onCheckpoint: (checkpoint) => {
          pi.sendMessage({
            customType: "deadeye-classifier-checkpoint",
            content: `${modelId} decision ${checkpoint.decision}: $${checkpoint.cost.toFixed(9)} (${checkpoint.totalTokens} tokens, ${(checkpoint.elapsedMs / 1000).toFixed(3)}s)`,
            display: true,
            details: { modelId, ...checkpoint },
          });
        },
      });
      pi.sendMessage({
        customType: "deadeye-classifier-playtest",
        content: formatClassifierPlaytestReport(report),
        display: true,
        details: report,
      });
    },
  });

  pi.registerCommand("playtest-sim", {
    description: "Run a quick 100-run heuristic Monte Carlo balance simulation of Red Rock Redemption (Lv 15 cap)",
    handler: async (args, ctx) => {
      const parsedRuns = Number.parseInt(args.trim(), 10);
      const runs = Number.isFinite(parsedRuns) && parsedRuns > 0 ? Math.min(1000, parsedRuns) : 100;
      const report = await controller.runPlaytestSim(runs);
      const pct = (report.capClearRate * 100).toFixed(1);
      const msg = `Deadeye Sim (${report.runs} runs, Lv ${DEFAULT_MAX_LEVEL} cap, heuristic): ${pct}% cap clear rate (${report.capClears}/${report.runs}), avg Lv ${report.avgLevelReached.toFixed(1)}, avg ${report.avgTurnsPerRun.toFixed(1)} turns`;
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
