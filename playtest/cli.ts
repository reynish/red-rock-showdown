import * as readline from 'node:readline';
import {
  HeadlessPlaytestSession,
  runBatchSimulation,
  type BaselinePolicyName,
  type TierPreference,
  type TurnActionResult,
} from './headless';
import { state } from '../src/engine/state';

const VALID_POLICIES = new Set<BaselinePolicyName>(['heuristic', 'random']);
const VALID_TIERS = new Set<TierPreference>(['any', 'tier1', 'tier2', 'tier3']);

function parseFlags(argv: string[]): {
  subcommand: string;
  runs: number;
  policy: BaselinePolicyName;
  tier: TierPreference;
  maxTurnsPerLevel: number;
  json: boolean;
  board: boolean;
} {
  const subcommand = argv[0] ?? 'sim';
  let runs = 100;
  let policy: BaselinePolicyName = 'heuristic';
  let tier: TierPreference = 'any';
  let maxTurnsPerLevel = 120;
  let json = false;
  let board = false;

  for (let i = 1; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--json') {
      json = true;
    } else if (arg === '--board') {
      board = true;
    } else if (arg === '--runs' && argv[i + 1]) {
      const parsed = Number.parseInt(argv[++i], 10);
      if (Number.isFinite(parsed) && parsed > 0) runs = parsed;
    } else if (arg === '--policy' && argv[i + 1]) {
      const val = argv[++i] as BaselinePolicyName;
      if (VALID_POLICIES.has(val)) policy = val;
    } else if (arg === '--tier' && argv[i + 1]) {
      const val = argv[++i] as TierPreference;
      if (VALID_TIERS.has(val)) tier = val;
    } else if (arg === '--max-turns' && argv[i + 1]) {
      const parsed = Number.parseInt(argv[++i], 10);
      if (Number.isFinite(parsed) && parsed > 0) maxTurnsPerLevel = parsed;
    }
  }

  return { subcommand, runs, policy, tier, maxTurnsPerLevel, json, board };
}

function makeSnapshotResult(
  session: HeadlessPlaytestSession,
  ok: boolean,
  actionSummary: string,
  error?: string,
): TurnActionResult {
  const tel = session.getTelemetry();
  const swaps = tel.turnsPerLevel[state.encounter] ?? 0;
  const turnNumber = state.phase === 'combat' ? swaps + 1 : Math.max(1, swaps);
  return {
    ok,
    ...(error !== undefined ? { error } : {}),
    actionSummary,
    events: [],
    phase: state.phase,
    encounter: state.encounter,
    turnNumber,
    observation: session.formatObservation(),
  };
}

async function runSimCli(opts: ReturnType<typeof parseFlags>): Promise<void> {
  const report = await runBatchSimulation({
    runs: opts.runs,
    policy: opts.policy,
    tierPreference: opts.tier,
    maxTurnsPerLevel: opts.maxTurnsPerLevel,
  });

  if (opts.json) {
    console.log(JSON.stringify(report));
  } else {
    console.log(report.summaryText);
  }
}

async function runReplCli(opts: ReturnType<typeof parseFlags>): Promise<void> {
  const session = new HeadlessPlaytestSession({
    includeBoard: opts.board,
    maxMoves: 12,
  });

  if (!opts.json) {
    const initial = session.reset({ includeBoard: opts.board });
    console.log('=== Deadeye Duel Headless REPL ===');
    console.log(
      'Commands: new | state | move <idx> | swap <r1> <c1> <r2> <c2> | target <enemyIdx> | pick <choiceIdx> | auto [steps] [policy] [tier] | telemetry | quit\n',
    );
    console.log(initial.observation);
  }

  const isTTY = !opts.json && Boolean(process.stdin.isTTY);
  const rl = readline.createInterface({
    input: process.stdin,
    output: isTTY ? process.stdout : undefined,
    terminal: isTTY,
    prompt: isTTY ? '\ndeadeye> ' : '',
  });

  if (isTTY) {
    rl.prompt();
  }

  const emitJson = (res: TurnActionResult): void => {
    console.log(
      JSON.stringify({
        ...res,
        telemetry: session.getTelemetry(),
        legalMoves: session.getLegalMoves(),
        draftOptions: session.getDraftOptions(),
      }),
    );
  };

  const emitText = (res: TurnActionResult, showTelemetry = false): void => {
    if (!res.ok && res.error) {
      console.log(`ERROR: ${res.error}`);
    }
    if (res.events.length > 0) {
      console.log(`\n>> ${res.events.join(' | ')}`);
    }
    if (showTelemetry) {
      console.log(JSON.stringify(session.getTelemetry(), null, 2));
    } else {
      console.log(res.observation);
    }
  };

  for await (const rawLine of rl) {
    const trimmed = rawLine.trim();

    if (trimmed === '') {
      if (opts.json) {
        emitJson(makeSnapshotResult(session, false, 'Empty command', 'Empty command.'));
      } else if (isTTY) {
        rl.prompt();
      }
      continue;
    }

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    if (cmd === 'quit' || cmd === 'exit') {
      rl.close();
      process.exit(0);
    }

    let res: TurnActionResult;
    let telemetryOnly = false;

    switch (cmd) {
      case 'new': {
        res = session.reset({ includeBoard: opts.board });
        break;
      }
      case 'state': {
        res = makeSnapshotResult(session, true, 'Current state');
        if (!opts.json) {
          console.log(res.observation);
          console.log('TELEMETRY:', JSON.stringify(session.getTelemetry()));
          if (isTTY) rl.prompt();
          continue;
        }
        break;
      }
      case 'telemetry': {
        res = makeSnapshotResult(session, true, 'Telemetry snapshot');
        telemetryOnly = true;
        break;
      }
      case 'move': {
        const idx = Number.parseInt(args[0] ?? '', 10);
        if (Number.isNaN(idx)) {
          res = makeSnapshotResult(session, false, 'move', 'Usage: move <idx>');
        } else {
          res = await session.stepMove(idx);
        }
        break;
      }
      case 'swap': {
        const coords = args.slice(0, 4).map((x) => Number.parseInt(x, 10));
        if (coords.length < 4 || coords.some((n) => Number.isNaN(n))) {
          res = makeSnapshotResult(
            session,
            false,
            'swap',
            'Usage: swap <r1> <c1> <r2> <c2>',
          );
        } else {
          res = await session.stepSwap(coords[0], coords[1], coords[2], coords[3]);
        }
        break;
      }
      case 'target': {
        const enemyIdx = Number.parseInt(args[0] ?? '', 10);
        if (Number.isNaN(enemyIdx)) {
          res = makeSnapshotResult(session, false, 'target', 'Usage: target <enemyIdx>');
        } else {
          res = session.stepTarget(enemyIdx);
        }
        break;
      }
      case 'pick': {
        const choiceIdx = Number.parseInt(args[0] ?? '', 10);
        if (Number.isNaN(choiceIdx)) {
          res = makeSnapshotResult(session, false, 'pick', 'Usage: pick <choiceIdx>');
        } else {
          res = session.stepDraftChoice(choiceIdx);
        }
        break;
      }
      case 'auto': {
        const steps = args[0] !== undefined ? Number.parseInt(args[0], 10) : 1;
        const policyArg = (args[1] ?? 'heuristic') as BaselinePolicyName;
        const tierArg = (args[2] ?? 'any') as TierPreference;
        if (Number.isNaN(steps) || steps < 1) {
          res = makeSnapshotResult(
            session,
            false,
            'auto',
            'Usage: auto [steps>=1] [heuristic|random] [any|tier1|tier2|tier3]',
          );
        } else if (!VALID_POLICIES.has(policyArg)) {
          res = makeSnapshotResult(
            session,
            false,
            'auto',
            `Invalid policy '${policyArg}'. Expected heuristic or random.`,
          );
        } else if (!VALID_TIERS.has(tierArg)) {
          res = makeSnapshotResult(
            session,
            false,
            'auto',
            `Invalid tier '${tierArg}'. Expected any, tier1, tier2, or tier3.`,
          );
        } else {
          res = await session.stepAuto(steps, policyArg, tierArg);
        }
        break;
      }
      default: {
        res = makeSnapshotResult(
          session,
          false,
          cmd,
          `Unknown command '${cmd}'. Valid: new, state, move, swap, target, pick, auto, telemetry, quit`,
        );
        break;
      }
    }

    if (opts.json) {
      emitJson(res);
    } else {
      emitText(res, telemetryOnly);
      if (isTTY) rl.prompt();
    }
  }
}

async function main(): Promise<void> {
  const opts = parseFlags(process.argv.slice(2));
  if (opts.subcommand === 'sim') {
    await runSimCli(opts);
  } else if (opts.subcommand === 'repl') {
    await runReplCli(opts);
  } else {
    console.error(
      `Unknown subcommand '${opts.subcommand}'. Usage:\n  npx tsx playtest/cli.ts sim [--runs 200] [--policy heuristic|random] [--tier any|tier1|tier2|tier3] [--json]\n  npx tsx playtest/cli.ts repl [--board] [--json]`,
    );
    process.exit(1);
  }
}

void main();
