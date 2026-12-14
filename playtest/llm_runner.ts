/**
 * Zero-runtime-dependency TypeScript stateless LLM playtest runner for Deadeye Duel.
 *
 * Features:
 * - Stateless single-turn decisions (`[system, state] -> compact json action`), zero chat history accumulation.
 * - DeepSeek V4.1 `deepseek-flash` non-thinking optimization (`"thinking": {"type": "disabled"}`,
 *   `"temperature": 0.2`, `"max_tokens": 40`, `"response_format": {"type": "json_object"}`),
 *   with automatic HTTP 400/422 field fallback for third-party OpenAI-compatible endpoints.
 * - Parallel N-game execution (default 15 games across 5 workers), each driving an isolated
 *   `tsx playtest/cli.ts repl --json --board --max-level <N>` subprocess with per-game fault isolation.
 * - Multi-persona agent splits (`--agents dps,tank,balanced`): games are divided equally round-robin across
 *   GUNSLINGER (DPS), BULWARK (Tank), and DEPUTY (Balanced) personas, each with its own playstyle system-prompt
 *   suffix and persona-weighted heuristic fallback. 15 games -> 5 games per persona.
 * - Complete per-game Markdown traces (`game-01-dps.md` .. `game-15-balanced.md` + `README.md` + `report.json`).
 *
 * Run: `npm run playtest:agents -- --games 15 --agents dps,tank,balanced` (auto-loads repo-root `.env`).
 */

import { spawn, type ChildProcess } from 'node:child_process';
import { once } from 'node:events';
import { existsSync } from 'node:fs';
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface PowerInfo {
  slot?: number;
  id?: string;
  name?: string;
  tier?: number;
  color?: string;
  current?: number;
  max?: number;
}

interface EnemyAbilityInfo {
  name?: string;
  color?: string;
  current?: number;
  max?: number;
}

interface EnemyInfo {
  index?: number;
  name?: string;
  hp?: number;
  maxHp?: number;
  atk?: number;
  isTarget?: boolean;
  abilities?: EnemyAbilityInfo[];
}

interface HeroInfo {
  lv?: number;
  hp?: number;
  maxHp?: number;
  shield?: number;
  atk?: number;
  abilityMult?: number;
  powers?: PowerInfo[];
}

interface Snapshot {
  level?: number;
  stage?: number;
  hero?: HeroInfo;
  enemies?: EnemyInfo[];
  targetEnemyIndex?: number | null;
  boardRows?: string[];
}

interface LegalMove {
  index?: number;
  r1?: number;
  c1?: number;
  r2?: number;
  c2?: number;
  matchedCount?: number;
  hasExtraTurn?: boolean;
  countsByType?: Record<string, number>;
  estimatedSkullDamage?: number;
}

interface DraftOption {
  index?: number;
  id?: string;
  tier?: number;
  color?: string;
}

interface Telemetry {
  outcome?: string;
  levelReached?: number;
  stageReached?: number;
  totalPlayerSwaps?: number;
  extraTurnsEarned?: number;
  totalDamageDealt?: number;
  totalDamageTaken?: number;
  equippedPowers?: PowerInfo[];
  powersDrafted?: string[];
  bountiesPicked?: string[];
  [key: string]: unknown;
}

interface ReplPacket {
  ok?: boolean;
  error?: string;
  phase?: string;
  observation?: string;
  snapshot?: Snapshot;
  telemetry?: Telemetry;
  legalMoves?: LegalMove[];
  draftOptions?: DraftOption[];
  encounter?: number;
  turnNumber?: number;
  actionSummary?: string;
  events?: string[];
}

interface Decision {
  p?: number;
  r?: number;
  s?: number[];
  t?: number;
  m?: number;
}

interface PersonaHeur {
  damage?: number;
  offense_power?: number;
  defense?: number;
  extra_turn?: number;
  denial?: number;
  power_dmg?: number;
  power_def?: number;
  bounty_affinity?: Record<string, number>;
}

interface AgentPersona {
  id: string;
  label: string;
  role: string;
  directive: string;
  heur: PersonaHeur;
  systemPrompt: string;
}

interface StepLogEntry {
  step_num: number;
  level: number;
  stage: number;
  turn_in_level: number;
  phase: string;
  hero_hp: number;
  hero_max_hp: number;
  hero_shield: number;
  hero_atk: number;
  hero_mult: number;
  powers_summary: string;
  enemies_summary: string;
  board_compact: string;
  agent_raw_reply: string;
  resolved_command: string;
  action_label: string;
  used_fallback: boolean;
  fallback_reason: string;
  events: string[];
  prompt_tokens: number;
  cached_tokens: number;
  completion_tokens: number;
  latency_ms: number;
}

interface GameUsage {
  prompt_tokens: number;
  cached_tokens: number;
  cache_hit_pct: number;
  completion_tokens: number;
  total_tokens: number;
}

type GameOutcome = 'victory' | 'defeat' | 'stopped' | 'error';

interface GameResult {
  game_id: number;
  persona: { id: string; label: string; role: string };
  trace_file: string;
  outcome: GameOutcome;
  outcome_badge: string;
  level_reached: number;
  stage_reached: number;
  steps: number;
  max_steps: number;
  llm_calls: number;
  fallbacks: number;
  elapsed_sec: number;
  usage: GameUsage;
  final_hero: HeroInfo;
  telemetry: Telemetry;
  step_log: StepLogEntry[];
  error?: string;
}

interface CliArgs {
  games: number;
  agents: string;
  maxLevel: number;
  concurrency: number;
  model: string | null;
  baseUrl: string | null;
  apiKey: string | null;
  maxSteps: number;
  maxTokens: number;
  traceDir: string;
  out: string | null;
  board: boolean;
  dryRun: boolean;
  quiet: boolean;
}

// ---------------------------------------------------------------------------
// System prompt & agent personas
// ---------------------------------------------------------------------------

// Shared rules/mechanics prefix. Persona playstyle directives are appended AFTER this block so the common
// prefix stays byte-identical across personas and continues to hit provider-side prefix KV-caching.
const BASE_SYSTEM_PROMPT =
  'You are an expert tactical player for Deadeye Duel, a Wild West Match-3 roguelike RPG on an 8x7 shared board ' +
  '(rows r0..r6 top-to-bottom, cols c0..c7 left-to-right). Reply ONLY with a single compact json object.\n' +
  'Tile Legend: X=skull(ATK) D=dynamite G=gold S=star T=tonic C=cactus.\n' +
  'Core Mechanics:\n' +
  '- Matching 3+ X deals Hero ATK damage to the focused *target outlaw (4-match=1.45x, 5+=1.9x).\n' +
  '- Matching 4+ tiles or L/T shapes grants +1 EXTRA TURN (+TURN); otherwise outlaws take a turn on the shared board.\n' +
  '- Matching colored tiles charges Hero Powers of that color; Powers auto-fire when full. Outlaws also charge powers by matching.\n' +
  '- Legal moves are listed in board scan order (index 0 is NOT pre-ranked); inspect all listed moves and board rows.\n' +
  'Tactics: prioritize +TURN chains, FIRE/charging high-impact Powers, lethal X kills, denying charged outlaw colors, ' +
  'and focusing low-HP or high-threat outlaws before attacking.\n' +
  'JSON Schema by Phase:\n' +
  '- combat: {"m":<moveIdx>} or {"t":<enemyIdx>,"m":<moveIdx>} (switch *target to living outlaw t BEFORE move m) ' +
  'or {"s":[r1,c1,r2,c2]}\n' +
  '- bounty_draft: {"p":0..2} (stat/heal/cost upgrade)\n' +
  '- power_draft: {"p":0..2} when <3/3 slots (+20%HP); when 3/3 FULL use {"p":0..2,"r":0..2} to replace slot r (+20%HP) ' +
  'or {"p":-1} to skip (+35%HP,+3ATK)';

function makePersona(
  id: string,
  label: string,
  role: string,
  directive: string,
  heur: PersonaHeur,
): AgentPersona {
  return { id, label, role, directive, heur, systemPrompt: BASE_SYSTEM_PROMPT + directive };
}

// Playtest agent personas. Games are split across these round-robin via --agents (default: all three, so a
// 15-game suite runs 5 games per persona). Each persona carries:
//   - directive: playstyle system-prompt suffix (appended after the shared prefix for KV-cache reuse)
//   - heur: scoring weights for the local heuristic policy (--dry-run and invalid-reply fallback)
const AGENT_PERSONAS: Record<string, AgentPersona> = {
  dps: makePersona(
    'dps',
    'GUNSLINGER',
    'DPS',
    '\nPlaystyle Directive - GUNSLINGER (DPS): Maximize damage output above all else. ' +
      'Prioritize skull (X) matches and 4/5-match damage multipliers, fire damage Powers the turn they charge, ' +
      'and focus-fire one outlaw at a time for fast kills. Accept incoming damage to end fights quickly. ' +
      'Bounty drafts: prefer ATK/damage bounties (iron_sights, hollow_points). ' +
      'Power drafts: prefer direct-damage and board-clear powers ' +
      '(quickdraw, desperado, spur_jab, buckshot, sawed_off, gatling_volley, high_noon) over defensive ones.',
    {
      damage: 2.0,
      offense_power: 1.7,
      defense: 0.45,
      extra_turn: 0.9,
      denial: 0.75,
      power_dmg: 1.7,
      power_def: 0.45,
      bounty_affinity: {
        iron_sights: 1.5,
        hollow_points: 1.5,
        quick_holster: 1.1,
        bandolier_charge: 0.8,
        saloon_tonic: 0.55,
      },
    },
  ),
  tank: makePersona(
    'tank',
    'BULWARK',
    'Tank',
    '\nPlaystyle Directive - BULWARK (Tank): Maximize survivability and damage mitigation above all else. ' +
      'Prioritize +TURN chains (they deny outlaw turns entirely), keep defensive Powers ' +
      '(dust_cloak, cover, ironclad_grit) charging and firing for heal/shield uptime, deny colors that charge ' +
      'outlaw abilities, and take skull matches only when safe or lethal. ' +
      'Bounty drafts: prefer HP/sustain bounties (saloon_tonic, bandolier_charge, quick_holster). ' +
      'Power drafts: prefer defensive/sustain powers; when 3/3 full, replace only for a clear defensive ' +
      'upgrade, otherwise skip for the +35%HP,+3ATK bonus.',
    {
      damage: 0.7,
      offense_power: 0.55,
      defense: 2.3,
      extra_turn: 1.5,
      denial: 1.5,
      power_dmg: 0.6,
      power_def: 1.8,
      bounty_affinity: {
        saloon_tonic: 1.6,
        bandolier_charge: 1.35,
        quick_holster: 1.2,
        iron_sights: 0.8,
        hollow_points: 0.7,
      },
    },
  ),
  balanced: makePersona(
    'balanced',
    'DEPUTY',
    'Balanced',
    '\nPlaystyle Directive - DEPUTY (Balanced): Balance offense and defense based on current HP. ' +
      'While HP is high, lean aggressive with skull matches and damage Powers; when HP drops below half, ' +
      'pivot to +TURN chains, defensive Powers, and sustain until stabilized. ' +
      'Bounty drafts: mix ATK (iron_sights) and sustain (saloon_tonic, bandolier_charge) based on HP ratio. ' +
      'Power drafts: keep a mix of at least one defensive and one damage power where possible.',
    {},
  ),
};

// For the time being we run every game with the balanced DEPUTY persona only; the GUNSLINGER/BULWARK
// personas stay defined above and can be re-enabled anytime via `--agents dps,tank,balanced`.
const DEFAULT_AGENTS = 'balanced';

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------

const JSON_OBJ_RE = /\{[^{}]*\}/s;
const BARE_INT_RE = /^[+-]?\d+$/;
const UNSUPPORTED_PAYLOAD_FIELDS = new Set<string>();

const sleep = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));
const fmtInt = (n: number): string => Math.round(n).toLocaleString('en-US');
const roundTo = (x: number, digits: number): number => {
  const f = 10 ** digits;
  return Math.round(x * f) / f;
};
const toInt = (v: unknown, dflt = 0): number => {
  const n = Number(v);
  return Number.isFinite(n) ? Math.trunc(n) : dflt;
};
const toFloat = (v: unknown, dflt = 0): number => {
  const n = Number(v);
  return Number.isFinite(n) ? n : dflt;
};

function logLine(msg: string, quiet = false): void {
  if (!quiet) console.log(msg);
}

function median(values: number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

function errText(err: unknown): string {
  if (err instanceof Error) return `${err.name}: ${err.message}`;
  return String(err);
}

// ---------------------------------------------------------------------------
// .env loader & endpoint resolution
// ---------------------------------------------------------------------------

/** Stdlib-only `.env` loader: sets repo-root `.env` KEY=VALUE pairs as env defaults
 *  (real environment variables always take precedence). Lets local runs keep
 *  `DEEPSEEK_API_KEY` in a gitignored `.env` file instead of exporting it manually. */
async function loadDotenv(repoRoot: string): Promise<void> {
  const envPath = path.join(repoRoot, '.env');
  if (!existsSync(envPath)) return;
  try {
    const content = await readFile(envPath, 'utf-8');
    for (const line of content.split(/\r?\n/)) {
      const stripped = line.trim();
      if (!stripped || stripped.startsWith('#') || !stripped.includes('=')) continue;
      const eq = stripped.indexOf('=');
      const key = stripped.slice(0, eq).trim();
      const value = stripped.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
      if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(key) && process.env[key] === undefined) {
        process.env[key] = value;
      }
    }
  } catch {
    // unreadable .env is non-fatal
  }
}

/**
 * Return [baseUrl, apiKey, model] with priority:
 * 1. DEEPSEEK_API_KEY -> https://api.deepseek.com/v1, deepseek-flash
 * 2. OPENROUTER_API_KEY -> https://openrouter.ai/api/v1, deepseek/deepseek-chat
 * 3. OPENAI_API_KEY -> https://api.openai.com/v1, gpt-4o-mini
 */
function resolveEndpoint(args: CliArgs): [string, string, string] {
  const deepseekKey = (process.env.DEEPSEEK_API_KEY ?? '').trim();
  const openrouterKey = (process.env.OPENROUTER_API_KEY ?? '').trim();
  const openaiKey = (process.env.OPENAI_API_KEY ?? '').trim();

  const explicitBase = (args.baseUrl ?? '').trim().replace(/\/+$/, '');
  const explicitBaseLower = explicitBase.toLowerCase();

  let apiKey: string;
  let provider: string;
  if (args.apiKey) {
    apiKey = args.apiKey.trim();
    provider = 'custom';
  } else if (explicitBaseLower.includes('deepseek.com') && deepseekKey) {
    apiKey = deepseekKey;
    provider = 'deepseek';
  } else if (explicitBaseLower.includes('openrouter.ai') && openrouterKey) {
    apiKey = openrouterKey;
    provider = 'openrouter';
  } else if (explicitBaseLower.includes('openai.com') && openaiKey) {
    apiKey = openaiKey;
    provider = 'openai';
  } else if (deepseekKey) {
    apiKey = deepseekKey;
    provider = 'deepseek';
  } else if (openrouterKey) {
    apiKey = openrouterKey;
    provider = 'openrouter';
  } else if (openaiKey) {
    apiKey = openaiKey;
    provider = 'openai';
  } else {
    apiKey = '';
    provider = 'deepseek';
  }

  let baseUrl: string;
  if (explicitBase) {
    baseUrl = explicitBase;
  } else if (provider === 'deepseek' || (args.model ?? '').toLowerCase().startsWith('deepseek-')) {
    baseUrl = 'https://api.deepseek.com/v1';
  } else if (provider === 'openrouter') {
    baseUrl = 'https://openrouter.ai/api/v1';
  } else {
    baseUrl = 'https://api.openai.com/v1';
  }

  const baseLower = baseUrl.toLowerCase();
  let model: string;
  if (args.model) {
    model = args.model.trim();
  } else if (baseLower.includes('deepseek.com')) {
    model = 'deepseek-flash';
  } else if (baseLower.includes('openrouter.ai')) {
    model = 'deepseek/deepseek-chat';
  } else {
    model = 'gpt-4o-mini';
  }

  const isLocal = baseLower.includes('localhost') || baseLower.includes('127.0.0.1');
  if (!args.dryRun && !apiKey && !isLocal) {
    console.error(
      'Missing API key. Set DEEPSEEK_API_KEY, OPENROUTER_API_KEY, or OPENAI_API_KEY (or add one to .env), ' +
        'pass --api-key, point --base-url to localhost, or run with --dry-run.',
    );
    process.exit(1);
  }

  return [baseUrl, apiKey || 'local', model];
}

function isDeepseekRequest(baseUrl: string, model: string): boolean {
  return model.toLowerCase().startsWith('deepseek') || baseUrl.toLowerCase().includes('deepseek.com');
}

// ---------------------------------------------------------------------------
// Headless REPL subprocess client
// ---------------------------------------------------------------------------

interface PendingReply {
  resolve: (pkt: ReplPacket) => void;
  reject: (err: Error) => void;
}

/** Persistent line-delimited JSONL client over `tsx playtest/cli.ts repl --json`. */
class HeadlessReplClient {
  private proc: ChildProcess;
  private buffer = '';
  private pending: PendingReply[] = [];
  private stderrTail: string[] = [];

  constructor(repoRoot: string, includeBoard = true, maxLevel = 15) {
    const localTsx = path.join(repoRoot, 'node_modules', '.bin', 'tsx');
    const useLocal = existsSync(localTsx);
    const cmd = useLocal ? localTsx : 'npx';
    const cliArgs = useLocal
      ? ['playtest/cli.ts', 'repl', '--json']
      : ['tsx', 'playtest/cli.ts', 'repl', '--json'];
    if (includeBoard) cliArgs.push('--board');
    cliArgs.push('--max-level', String(maxLevel));

    this.proc = spawn(cmd, cliArgs, { cwd: repoRoot, stdio: ['pipe', 'pipe', 'pipe'] });

    this.proc.stdout?.setEncoding('utf8');
    this.proc.stdout?.on('data', (chunk: string) => this.onData(chunk));
    this.proc.stderr?.setEncoding('utf8');
    this.proc.stderr?.on('data', (chunk: string) => {
      for (const line of chunk.split(/\r?\n/)) {
        if (line.trim()) {
          this.stderrTail.push(line);
          if (this.stderrTail.length > 20) this.stderrTail.shift();
        }
      }
    });
    this.proc.on('exit', (code) => {
      const err = new Error(
        `Headless REPL exited unexpectedly (code=${code}). ${this.getRecentStderr()}`,
      );
      for (const p of this.pending.splice(0)) p.reject(err);
    });
    this.proc.on('error', (err) => {
      for (const p of this.pending.splice(0)) p.reject(err);
    });
  }

  private onData(chunk: string): void {
    this.buffer += chunk;
    let idx: number;
    while ((idx = this.buffer.indexOf('\n')) >= 0) {
      const line = this.buffer.slice(0, idx).trim();
      this.buffer = this.buffer.slice(idx + 1);
      if (!line.startsWith('{')) continue;
      const pending = this.pending.shift();
      if (!pending) continue;
      try {
        pending.resolve(JSON.parse(line) as ReplPacket);
      } catch (err) {
        pending.reject(err instanceof Error ? err : new Error(String(err)));
      }
    }
  }

  getRecentStderr(): string {
    return this.stderrTail.join('\n').trim();
  }

  send(command: string): Promise<ReplPacket> {
    return new Promise((resolve, reject) => {
      if (!this.proc.stdin || this.proc.exitCode !== null) {
        reject(new Error('Headless REPL stdin is closed.'));
        return;
      }
      this.pending.push({ resolve, reject });
      this.proc.stdin.write(command.trim() + '\n');
    });
  }

  async close(): Promise<void> {
    if (this.proc.exitCode === null && !this.proc.killed) {
      try {
        this.proc.stdin?.write('quit\n');
      } catch {
        // stdin may already be closed
      }
      const exited = await Promise.race([
        once(this.proc, 'exit').then(() => true),
        sleep(2000).then(() => false),
      ]);
      if (!exited) {
        this.proc.kill('SIGTERM');
        const terminated = await Promise.race([
          once(this.proc, 'exit').then(() => true),
          sleep(1000).then(() => false),
        ]);
        if (!terminated) this.proc.kill('SIGKILL');
      }
    }
    this.proc.stdin?.destroy();
    this.proc.stdout?.destroy();
    this.proc.stderr?.destroy();
  }
}

// ---------------------------------------------------------------------------
// Chat completions (OpenAI-compatible, stateless)
// ---------------------------------------------------------------------------

class FatalHttpError extends Error {}

/**
 * Stateless OpenAI-compatible /chat/completions call.
 * Returns [content, promptTokens, cachedTokens, completionTokens].
 */
async function callChatCompletions(
  baseUrl: string,
  apiKey: string,
  model: string,
  messages: { role: string; content: string }[],
  maxTokens = 40,
  timeoutSec = 35,
): Promise<[string, number, number, number]> {
  const url = `${baseUrl}/chat/completions`;
  const deepseekMode = isDeepseekRequest(baseUrl, model);

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${apiKey}`,
    'User-Agent': 'DeadeyeDuel-PlaytestRunner/3.0',
  };
  if (baseUrl.toLowerCase().includes('openrouter.ai')) {
    headers['HTTP-Referer'] = 'https://github.com/reynish/red-rock-showdown';
    headers['X-Title'] = 'Deadeye Duel Playtest Harness';
  }

  const localDisabled = new Set<string>();
  let lastErr: unknown = null;
  let attempt = 0;

  while (attempt < 4) {
    const disabled = new Set<string>([...UNSUPPORTED_PAYLOAD_FIELDS, ...localDisabled]);

    // If thinking-disable was rejected and stripped, bump max_tokens >= 512 so reasoning tokens cannot starve content
    const effectiveMaxTokens =
      deepseekMode && disabled.has('thinking') ? Math.max(maxTokens, 512) : maxTokens;

    const payload: Record<string, unknown> = {
      model,
      messages,
      max_tokens: effectiveMaxTokens,
    };
    if (deepseekMode && !disabled.has('thinking')) payload.thinking = { type: 'disabled' };
    if (!disabled.has('temperature')) payload.temperature = 0.2;
    if (!disabled.has('response_format')) payload.response_format = { type: 'json_object' };

    try {
      const resp = await fetch(url, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(timeoutSec * 1000),
      });
      const rawBody = await resp.text();

      if (resp.ok) {
        const body = JSON.parse(rawBody) as {
          choices?: { message?: { content?: unknown } }[];
          usage?: {
            prompt_tokens?: number;
            completion_tokens?: number;
            prompt_cache_hit_tokens?: number;
            prompt_tokens_details?: { cached_tokens?: number };
          };
        };
        const msg = body.choices?.[0]?.message ?? {};
        let content = msg.content ?? '';
        if (Array.isArray(content)) {
          content = (content as { text?: string }[])
            .map((part) => (typeof part?.text === 'string' ? part.text : ''))
            .join('');
        }

        const usage = body.usage ?? {};
        const pTok = toInt(usage.prompt_tokens);
        const cTok = toInt(usage.completion_tokens);
        const cachedTok = toInt(
          usage.prompt_cache_hit_tokens ?? usage.prompt_tokens_details?.cached_tokens ?? 0,
        );

        return [String(content).trim(), pTok, cachedTok, cTok];
      }

      const status = resp.status;
      const errBody = rawBody.slice(0, 500);

      if ([401, 402, 403, 404].includes(status)) {
        throw new FatalHttpError(`HTTP ${status} from ${url}: ${errBody}`);
      }

      if (status === 400 || status === 422) {
        const lowered = errBody.toLowerCase();
        let strippedField: string | null = null;
        if ('thinking' in payload && lowered.includes('thinking')) {
          strippedField = 'thinking';
        } else if (
          'response_format' in payload &&
          (lowered.includes('response_format') || lowered.includes('json_object'))
        ) {
          strippedField = 'response_format';
        } else if ('temperature' in payload && lowered.includes('temperature')) {
          strippedField = 'temperature';
        }

        if (strippedField !== null) {
          localDisabled.add(strippedField);
          UNSUPPORTED_PAYLOAD_FIELDS.add(strippedField);
          continue;
        }

        throw new FatalHttpError(`HTTP ${status} from ${url}: ${errBody}`);
      }

      // Transient 429 / 5xx backoff
      lastErr = new Error(`HTTP ${status} from ${url}: ${errBody}`);
      attempt += 1;
      await sleep(800 * 2 ** (attempt - 1) + Math.random() * 350);
    } catch (err) {
      if (err instanceof FatalHttpError) throw err;
      lastErr = err;
      attempt += 1;
      await sleep(800 * 2 ** (attempt - 1) + Math.random() * 350);
    }
  }

  const lastMsg = lastErr instanceof Error ? lastErr.message : String(lastErr);
  throw new Error(`Chat completion failed after ${attempt} attempts: ${lastMsg}`);
}

// ---------------------------------------------------------------------------
// Persona-weighted heuristic policy (--dry-run & invalid-reply fallback)
// ---------------------------------------------------------------------------

/** Fast local tactical decision (compact schema) used in --dry-run and invalid-output fallback.
 *
 * Persona scoring weights (`persona.heur`) skew the policy so --dry-run exercises the same
 * GUNSLINGER/BULWARK/DEPUTY playstyle split as the LLM prompts. */
function heuristicDecision(statePkt: ReplPacket, persona?: AgentPersona): Decision {
  const phase = statePkt.phase ?? 'combat';
  const snap = statePkt.snapshot ?? {};
  const hero = snap.hero ?? {};
  const powers = hero.powers ?? [];

  const heur = persona?.heur ?? {};
  const dmgW = heur.damage ?? 1.0;
  const offW = heur.offense_power ?? 1.0;
  const defW = heur.defense ?? 1.0;
  const turnW = heur.extra_turn ?? 1.0;
  const denyW = heur.denial ?? 1.0;
  const powDmgW = heur.power_dmg ?? 1.0;
  const powDefW = heur.power_def ?? 1.0;
  const bountyAff = heur.bounty_affinity ?? {};

  if (phase === 'power_draft') {
    const options = statePkt.draftOptions ?? [];
    if (powers.length >= 3) {
      // Find lowest-tier equipped power slot
      let lowestSlot = 0;
      let lowestTier = toInt(powers[0]?.tier, 1);
      powers.forEach((p, idx) => {
        const t = toInt(p.tier, 1);
        if (t < lowestTier) {
          lowestTier = t;
          lowestSlot = idx;
        }
      });

      const higher = options.filter((o) => toInt(o.tier, 1) > lowestTier);
      if (higher.length === 0) return { p: -1 };

      const best = higher.reduce((a, b) => (powerUpgradeScore(b) > powerUpgradeScore(a) ? b : a));
      return { p: toInt(best.index), r: lowestSlot };
    }

    let bestIdx = 0;
    let bestScore = -1.0;
    const ownedColors = new Set(powers.map((p) => String(p.color ?? '')));
    const hasHeal = powers.some((p) =>
      ['dust_cloak', 'cover', 'ironclad_grit'].includes(String(p.id ?? '')),
    );
    for (const opt of options) {
      const idx = toInt(opt.index);
      const tier = toInt(opt.tier, 1);
      const oid = String(opt.id ?? '');
      const color = String(opt.color ?? '');
      let score = 1.0;
      if (color && !ownedColors.has(color)) score += 2.5;
      if (['dust_cloak', 'cover', 'ironclad_grit'].includes(oid) && !hasHeal) {
        score += 2.4 * powDefW;
      } else if (
        ['quickdraw', 'spur_jab', 'desperado', 'buckshot', 'sawed_off', 'gatling_volley'].includes(
          oid,
        )
      ) {
        score += 1.8 * powDmgW;
      }
      if (tier === 2) score += 1.4;
      else if (tier === 1) score += 1.2;
      else score += 1.0;
      if (score > bestScore) {
        bestScore = score;
        bestIdx = idx;
      }
    }
    return { p: bestIdx };
  }

  if (phase === 'bounty_draft') {
    const options = statePkt.draftOptions ?? [];
    const hpRatio = toFloat(hero.hp, 180) / Math.max(1.0, toFloat(hero.maxHp, 180));
    let bestIdx = 0;
    let bestScore = -1.0;
    for (const opt of options) {
      const idx = toInt(opt.index);
      const oid = String(opt.id ?? '');
      let score = 1.0;
      if (oid === 'saloon_tonic') score = hpRatio < 0.55 ? 4.0 : 2.2;
      else if (oid === 'iron_sights') score = 3.4;
      else if (oid === 'bandolier_charge') score = 3.1;
      else if (oid === 'quick_holster') score = powers.length >= 2 ? 3.3 : 2.0;
      else if (oid === 'hollow_points') score = powers.length >= 2 ? 2.8 : 1.8;
      score *= bountyAff[oid] ?? 1.0;
      if (score > bestScore) {
        bestScore = score;
        bestIdx = idx;
      }
    }
    return { p: bestIdx };
  }

  // Combat phase (legalMoves are in board scan order, so score moves tactically)
  const moves = statePkt.legalMoves ?? [];
  const bestSkullDmg = Math.max(0, ...moves.map((mv) => toInt(mv.estimatedSkullDamage)));

  const enemies = snap.enemies ?? [];
  const living = enemies.filter((e) => toInt(e.hp) > 0);
  const currentTarget = typeof snap.targetEnemyIndex === 'number' ? snap.targetEnemyIndex : null;
  let desiredTargetIdx: number | null = currentTarget;
  let targetEnemy: EnemyInfo | null = null;

  if (living.length > 1) {
    const enemyKey = (e: EnemyInfo): [number, number] => [
      bestSkullDmg >= toInt(e.hp, 999) ? 0 : 1,
      toInt(e.hp, 999) - (e.abilities?.length ?? 0) * 18,
    ];
    const sorted = [...living].sort((a, b) => {
      const [a0, a1] = enemyKey(a);
      const [b0, b1] = enemyKey(b);
      return a0 - b0 || a1 - b1;
    });
    const bestEnemy = sorted[0];
    desiredTargetIdx = toInt(bestEnemy.index);
    targetEnemy = bestEnemy;
  } else if (living.length === 1) {
    targetEnemy = living[0];
  }

  let moveIdx = 0;
  if (moves.length > 0) {
    const hpRatio = toFloat(hero.hp, 180) / Math.max(1.0, toFloat(hero.maxHp, 180));
    const heroShield = toInt(hero.shield);
    const targetHp = targetEnemy ? toInt(targetEnemy.hp, 999) : 999;
    let bestMvScore = -1e9;
    for (const mv of moves) {
      const counts = mv.countsByType ?? {};
      const estDmg = toInt(mv.estimatedSkullDamage);
      const skulls = toInt(counts.skull);
      let sc = 0.0;
      if (living.length === 1 && targetEnemy && estDmg >= targetHp) sc += 2500.0;
      if (mv.hasExtraTurn) sc += 1100.0 * turnW;
      if (targetEnemy && estDmg >= targetHp) sc += 360.0;
      for (const p of powers) {
        const color = String(p.color ?? '');
        const gain = toInt(counts[color]);
        if (gain <= 0) continue;
        const cur = toInt(p.current);
        const mx = Math.max(1, toInt(p.max, 6));
        const pid = String(p.id ?? '');
        sc += Math.min(gain, Math.max(1, mx - cur) + 1) * 24.0;
        if (cur + gain >= mx) {
          if (['spur_jab', 'quickdraw', 'desperado'].includes(pid)) {
            sc += 680.0 * offW;
          } else if (['dust_cloak', 'cover', 'ironclad_grit'].includes(pid)) {
            sc +=
              (hpRatio < 0.7
                ? 200.0 + (1.0 - hpRatio) * 220.0
                : heroShield === 0
                  ? 95.0
                  : 35.0) * defW;
          } else if (['sawed_off', 'buckshot', 'gatling_volley'].includes(pid)) {
            sc += 95.0 * Math.max(1, living.length) * offW;
          } else {
            sc += 145.0;
          }
        }
      }
      sc += (estDmg * 3.4 + skulls * 8.0) * dmgW;
      for (const en of living) {
        for (const eab of en.abilities ?? []) {
          const eg = toInt(counts[String(eab.color ?? '')]);
          if (eg > 0) {
            sc +=
              (toInt(eab.current) + eg >= toInt(eab.max, 6) ? 38.0 : eg * 4.0) * denyW;
          }
        }
      }
      sc += toInt(mv.matchedCount, 3) * 4.0 + (toInt(mv.r1) + toInt(mv.r2)) * 0.4;
      if (sc > bestMvScore) {
        bestMvScore = sc;
        moveIdx = toInt(mv.index);
      }
    }
  }

  if (living.length > 1 && desiredTargetIdx !== null && currentTarget !== desiredTargetIdx) {
    return { t: desiredTargetIdx, m: moveIdx };
  }

  return { m: moveIdx };

  function powerUpgradeScore(o: DraftOption): number {
    const oid = String(o.id ?? '');
    return (
      toInt(o.tier, 1) * 10 +
      (['quickdraw', 'desperado', 'high_noon', 'gatling_volley'].includes(oid)
        ? 4.0 * powDmgW
        : 0.0) +
      (oid === 'ironclad_grit' ? 4.0 * powDefW : 0.0)
    );
  }
}

// ---------------------------------------------------------------------------
// Model reply parsing
// ---------------------------------------------------------------------------

function toIntOrNull(val: unknown): number | null {
  if (typeof val === 'boolean') return null;
  if (typeof val === 'number' && Number.isInteger(val)) return val;
  if (typeof val === 'string' && BARE_INT_RE.test(val.trim())) {
    return Number.parseInt(val.trim(), 10);
  }
  return null;
}

/**
 * Parse compact JSON (`{"m":0}`, `{"t":1,"m":0}`, `{"s":[r1,c1,r2,c2]}`, `{"p":1,"r":0}`)
 * as well as legacy `{"act":...}` or bare integer fallback.
 * Returns [normalizedCompactDecision, usedFallback].
 */
function parseModelAction(
  rawText: string,
  statePkt: ReplPacket,
  persona?: AgentPersona,
): [Decision, boolean] {
  const phase = statePkt.phase ?? 'combat';
  const options = statePkt.draftOptions ?? [];
  const validDraft = new Set(
    options.length > 0 ? options.map((o, i) => toInt(o.index, i)) : [0, 1, 2],
  );
  if (phase === 'power_draft') validDraft.add(-1);

  const moves = statePkt.legalMoves ?? [];
  const validMoves = new Set(moves.map((m, i) => toInt(m.index, i)));

  let cleaned = rawText.trim();
  if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
  }

  // Bare integer fallback
  if (BARE_INT_RE.test(cleaned)) {
    const num = Number.parseInt(cleaned, 10);
    if ((phase === 'bounty_draft' || phase === 'power_draft') && validDraft.has(num)) {
      return [{ p: num }, false];
    }
    if (phase === 'combat' && (validMoves.size === 0 || validMoves.has(num))) {
      return [{ m: num }, false];
    }
  }

  let obj: Record<string, unknown> | null = null;
  try {
    const parsed: unknown = JSON.parse(cleaned);
    if (parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed)) {
      obj = parsed as Record<string, unknown>;
    }
  } catch {
    const match = cleaned.match(JSON_OBJ_RE);
    if (match) {
      try {
        const parsed: unknown = JSON.parse(match[0]);
        if (parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed)) {
          obj = parsed as Record<string, unknown>;
        }
      } catch {
        obj = null;
      }
    }
  }

  if (obj === null) return [heuristicDecision(statePkt, persona), true];

  if (phase === 'bounty_draft' || phase === 'power_draft') {
    const pVal = toIntOrNull(obj.p ?? obj.pick ?? obj.idx ?? obj.choice);
    const rVal = toIntOrNull(obj.r ?? obj.replace ?? obj.replaceSlot ?? obj.slot);
    if (pVal !== null && validDraft.has(pVal)) {
      if (phase === 'power_draft' && pVal >= 0 && rVal !== null && rVal >= 0 && rVal < 3) {
        return [{ p: pVal, r: rVal }, false];
      }
      return [{ p: pVal }, false];
    }
    return [heuristicDecision(statePkt, persona), true];
  }

  // Combat phase
  const coords = obj.s ?? obj.swap;
  if (
    Array.isArray(coords) &&
    coords.length === 4 &&
    coords.every((v) => toIntOrNull(v) !== null)
  ) {
    return [{ s: coords.map((v) => toIntOrNull(v) ?? 0) }, false];
  }

  const act = String(obj.act ?? '').trim().toLowerCase();
  let tVal = toIntOrNull(obj.t ?? obj.target);
  let mVal = toIntOrNull(obj.m ?? obj.move);

  if (act === 'target' && tVal === null) {
    tVal = toIntOrNull(obj.idx);
  } else if (act === 'move' && mVal === null) {
    mVal = toIntOrNull(obj.idx);
  } else if (!act && mVal === null && 'idx' in obj) {
    mVal = toIntOrNull(obj.idx);
  }

  if (mVal !== null && (validMoves.size === 0 || validMoves.has(mVal))) {
    if (tVal !== null && tVal >= 0 && tVal < 6) return [{ t: tVal, m: mVal }, false];
    return [{ m: mVal }, false];
  }

  if (tVal !== null && tVal >= 0 && tVal < 6 && mVal === null) {
    // Target-only reply: combine with tactical heuristic move so every turn advances board state cleanly
    let heurMove = toInt(heuristicDecision(statePkt, persona).m);
    if (validMoves.size > 0 && !validMoves.has(heurMove)) {
      heurMove = Math.min(...validMoves);
    }
    return [{ t: tVal, m: heurMove }, false];
  }

  return [heuristicDecision(statePkt, persona), true];
}

function decisionToCliCmd(decision: Decision): string {
  if (decision.p !== undefined) {
    if (decision.r !== undefined) return `pick ${decision.p} ${decision.r}`;
    return `pick ${decision.p}`;
  }
  if (decision.s) {
    const [r1, c1, r2, c2] = decision.s;
    return `swap ${r1} ${c1} ${r2} ${c2}`;
  }
  if (decision.t !== undefined && decision.m !== undefined) {
    return `tmove ${decision.t} ${decision.m}`;
  }
  if (decision.t !== undefined) return `target ${decision.t}`;
  return `move ${decision.m ?? 0}`;
}

// ---------------------------------------------------------------------------
// Snapshot formatting
// ---------------------------------------------------------------------------

/** Return [powersSummary, enemiesSummary, boardCompact] from structured snapshot. */
function formatSnapshotFields(snap: Snapshot, phase: string): [string, string, string] {
  const hero = snap.hero ?? {};
  const powers = hero.powers ?? [];
  const powersSummary =
    powers.length === 0
      ? 'none'
      : powers
          .map(
            (p, i) =>
              `[${p.slot ?? i}]${p.name}(T${p.tier} ${p.current}/${p.max})`,
          )
          .join(', ');

  let enemiesSummary: string;
  if (phase !== 'combat') {
    enemiesSummary = '(wave cleared)';
  } else {
    const enemies = snap.enemies ?? [];
    const parts: string[] = [];
    for (const e of enemies) {
      const idx = e.index ?? 0;
      const hp = toInt(e.hp);
      if (hp <= 0) continue;
      const star = e.isTarget ? '*' : '';
      const abList = e.abilities ?? [];
      const abStr =
        abList.length > 0 ? ` (${abList.map((a) => `${a.current}/${a.max}`).join(',')})` : '';
      parts.push(`[${idx}]${star}${e.name} ${hp}/${e.maxHp}hp${abStr}`);
    }
    enemiesSummary = parts.length > 0 ? parts.join(' · ') : '(all defeated)';
  }

  const boardRows = snap.boardRows ?? [];
  const boardCompact =
    phase === 'combat' && boardRows.length > 0
      ? boardRows.map((row, idx) => `r${idx}:${row}`).join(' ')
      : '';
  return [powersSummary, enemiesSummary, boardCompact];
}

// ---------------------------------------------------------------------------
// Single game runner
// ---------------------------------------------------------------------------

interface RunGameOptions {
  gameId: number;
  totalGames: number;
  repoRoot: string;
  baseUrl: string;
  apiKey: string;
  model: string;
  maxLevel: number;
  maxSteps: number;
  maxTokens: number;
  includeBoard: boolean;
  dryRun: boolean;
  quiet: boolean;
  persona: AgentPersona;
}

async function runSingleGame(opts: RunGameOptions): Promise<GameResult> {
  const {
    gameId,
    totalGames,
    repoRoot,
    baseUrl,
    apiKey,
    model,
    maxLevel,
    maxSteps,
    maxTokens,
    includeBoard,
    dryRun,
    quiet,
    persona,
  } = opts;

  const t0 = Date.now();
  const stepLog: StepLogEntry[] = [];
  let promptTokensTotal = 0;
  let cachedTokensTotal = 0;
  let completionTokensTotal = 0;
  let llmCalls = 0;
  let fallbackCount = 0;
  let statePkt: ReplPacket = {};
  let errorMessage: string | null = null;
  let client: HeadlessReplClient | null = null;

  try {
    client = new HeadlessReplClient(repoRoot, includeBoard, maxLevel);
    statePkt = await client.send('new');

    for (let stepNum = 1; stepNum <= maxSteps; stepNum++) {
      const phase = String(statePkt.phase ?? 'combat');
      const telemetry = statePkt.telemetry ?? {};
      const rawOut = String(telemetry.outcome ?? 'in_progress');
      if (phase === 'victory' || phase === 'defeat' || rawOut === 'victory' || rawOut === 'defeat') {
        break;
      }

      const obs = String(statePkt.observation ?? '').trim();
      const snap = statePkt.snapshot ?? {};
      const hero = snap.hero ?? {};
      const [powersSummary, enemiesSummary, boardCompact] = formatSnapshotFields(snap, phase);

      let stepPTok = 0;
      let stepCachedTok = 0;
      let stepCTok = 0;
      let usedFallback = false;
      let fallbackReason = '';
      const callT0 = Date.now();

      let decision: Decision;
      let rawReply: string;
      let latencyMs: number;

      if (dryRun) {
        decision = heuristicDecision(statePkt, persona);
        rawReply = JSON.stringify(decision);
        latencyMs = roundTo(Date.now() - callT0, 1);
      } else {
        // Strictly stateless single-turn prompt: [system (shared prefix + persona directive), current observation]
        const messages = [
          { role: 'system', content: persona.systemPrompt },
          { role: 'user', content: obs },
        ];
        [rawReply, stepPTok, stepCachedTok, stepCTok] = await callChatCompletions(
          baseUrl,
          apiKey,
          model,
          messages,
          maxTokens,
        );
        latencyMs = roundTo(Date.now() - callT0, 1);
        promptTokensTotal += stepPTok;
        cachedTokensTotal += stepCachedTok;
        completionTokensTotal += stepCTok;
        llmCalls += 1;

        [decision, usedFallback] = parseModelAction(rawReply, statePkt, persona);
        if (usedFallback) {
          fallbackCount += 1;
          const rawPreview = rawReply.replace(/\s+/g, ' ').trim().slice(0, 80);
          fallbackReason = `invalid/out-of-range reply; raw=${rawPreview || '<empty>'}`;
        }
      }

      let cmd = decisionToCliCmd(decision);
      let nextPkt = await client.send(cmd);

      // Engine-side validation fallback so an invalid raw coordinate swap never stalls a game
      if (nextPkt.ok === false) {
        const errDetail = String(nextPkt.error ?? 'rejected action').trim();
        const rawPreview = rawReply.replace(/\s+/g, ' ').trim().slice(0, 80);
        const fallbackDecision = heuristicDecision(statePkt, persona);
        cmd = decisionToCliCmd(fallbackDecision);
        nextPkt = await client.send(cmd);
        decision = fallbackDecision;
        if (!usedFallback) fallbackCount += 1;
        usedFallback = true;
        fallbackReason = `${errDetail}; raw=${rawPreview || '<empty>'}`;
      }

      const events = nextPkt.events ?? [];
      const actionLabel = String(nextPkt.actionSummary ?? cmd);
      const lv = toInt(snap.level ?? statePkt.encounter, 1);
      const stg = toInt(snap.stage, 1);

      stepLog.push({
        step_num: stepNum,
        level: lv,
        stage: stg,
        turn_in_level: toInt(statePkt.turnNumber, 1),
        phase,
        hero_hp: toInt(hero.hp),
        hero_max_hp: toInt(hero.maxHp),
        hero_shield: toInt(hero.shield),
        hero_atk: toInt(hero.atk),
        hero_mult: toFloat(hero.abilityMult, 1.0),
        powers_summary: powersSummary,
        enemies_summary: enemiesSummary,
        board_compact: boardCompact,
        agent_raw_reply: rawReply.replace(/\n/g, ' ').trim(),
        resolved_command: cmd,
        action_label: actionLabel,
        used_fallback: usedFallback,
        fallback_reason: fallbackReason,
        events,
        prompt_tokens: stepPTok,
        cached_tokens: stepCachedTok,
        completion_tokens: stepCTok,
        latency_ms: latencyMs,
      });

      statePkt = nextPkt;
    }
  } catch (err) {
    errorMessage = errText(err);
  } finally {
    if (client !== null) await client.close();
  }

  const finalTelemetry = statePkt.telemetry ?? {};
  const finalSnap = statePkt.snapshot ?? {};
  const elapsed = roundTo((Date.now() - t0) / 1000, 2);

  const rawOutcome = String(finalTelemetry.outcome ?? statePkt.phase ?? 'in_progress');
  const phaseEnd = String(statePkt.phase ?? 'in_progress');
  const lvReached = toInt(
    finalTelemetry.levelReached ?? statePkt.encounter ?? stepLog[stepLog.length - 1]?.level,
    1,
  );
  const stgReached = toInt(
    finalTelemetry.stageReached ??
      stepLog[stepLog.length - 1]?.stage ??
      Math.floor((Math.max(1, lvReached) - 1) / 5) + 1,
    1,
  );
  const capDisplay = maxLevel > 0 ? String(maxLevel) : 'inf';

  let outcome: GameOutcome;
  let outcomeBadge: string;
  if (errorMessage !== null) {
    outcome = 'error';
    outcomeBadge = `ERROR @ LV ${lvReached}`;
  } else if (rawOutcome === 'victory' || phaseEnd === 'victory') {
    outcome = 'victory';
    outcomeBadge = `CLEARED LV ${lvReached}`;
  } else if (rawOutcome === 'defeat' || phaseEnd === 'defeat') {
    outcome = 'defeat';
    outcomeBadge = `DEFEAT @ LV ${lvReached}`;
  } else {
    outcome = 'stopped';
    outcomeBadge = `STOPPED @ LV ${lvReached} (CAP ${maxSteps})`;
  }

  const cachePct =
    promptTokensTotal > 0 ? roundTo((cachedTokensTotal / promptTokensTotal) * 100.0, 1) : 0.0;
  const tokMsg = dryRun
    ? 'dry-run'
    : `${fmtInt(promptTokensTotal + completionTokensTotal)} tok (${cachePct.toFixed(0)}% cache)`;
  const errSuffix = errorMessage ? ` | ${errorMessage}` : '';
  logLine(
    `  [Game ${String(gameId).padStart(2, '0')}/${String(totalGames).padStart(2, '0')} · ${persona.label}] ${outcomeBadge.padEnd(24)} | ` +
      `Lv ${lvReached}/${capDisplay} | ${String(toInt(finalTelemetry.totalPlayerSwaps)).padStart(2)} swaps | ` +
      `${String(stepLog.length).padStart(3)} steps | ${tokMsg} | ${elapsed.toFixed(2)}s${errSuffix}`,
    quiet,
  );

  const resultEntry: GameResult = {
    game_id: gameId,
    persona: { id: persona.id, label: persona.label, role: persona.role },
    trace_file: `game-${String(gameId).padStart(2, '0')}-${persona.id}.md`,
    outcome,
    outcome_badge: outcomeBadge,
    level_reached: lvReached,
    stage_reached: stgReached,
    steps: stepLog.length,
    max_steps: maxSteps,
    llm_calls: llmCalls,
    fallbacks: fallbackCount,
    elapsed_sec: elapsed,
    usage: {
      prompt_tokens: promptTokensTotal,
      cached_tokens: cachedTokensTotal,
      cache_hit_pct: cachePct,
      completion_tokens: completionTokensTotal,
      total_tokens: promptTokensTotal + completionTokensTotal,
    },
    final_hero: finalSnap.hero ?? {},
    telemetry: finalTelemetry,
    step_log: stepLog,
  };
  if (errorMessage !== null) resultEntry.error = errorMessage;
  return resultEntry;
}

// ---------------------------------------------------------------------------
// Markdown trace writers
// ---------------------------------------------------------------------------

function mdCell(val: unknown): string {
  return String(val).replace(/\r/g, ' ').replace(/\n/g, ' ').replace(/\|/g, '/').replace(/\s+/g, ' ').trim();
}

async function writeGameTraceMd(
  traceDir: string,
  game: GameResult,
  modelLabel: string,
  maxLevel: number,
): Promise<string> {
  const gid = game.game_id;
  const filepath = path.join(traceDir, game.trace_file);

  const tel = game.telemetry;
  const usage = game.usage;
  const hero = game.final_hero;
  const personaLabel = game.persona.label;
  const personaRole = game.persona.role;
  const capStr = maxLevel > 0 ? String(maxLevel) : 'inf';

  const equipped = tel.equippedPowers ?? [];
  const powersFmt =
    equipped.map((p, idx) => `\`[${idx}] ${p.name}\` (T${p.tier} ${p.color}, ${p.max}g)`).join(' · ') ||
    '`[0] SNAP SHOT` (T1 gold, 6g)';
  const bounties = tel.bountiesPicked ?? [];
  const bountiesFmt = bounties.length > 0 ? bounties.map((b) => `\`${b}\``).join(', ') : '_none_';

  const lines: string[] = [];
  lines.push(`# Game ${String(gid).padStart(2, '0')} · ${personaLabel} (${personaRole}) — ${game.outcome_badge}`);
  lines.push('');
  lines.push(`- **Agent:** \`${personaLabel}\` (${personaRole} persona)`);
  lines.push(`- **Model:** \`${modelLabel}\` (stateless single-turn)`);
  let outcomeDetail = '';
  if (game.outcome === 'stopped') {
    outcomeDetail = ` — step cap \`${game.max_steps}\` reached while \`in_progress\` (not a hero defeat)`;
  } else if (game.outcome === 'error') {
    outcomeDetail = ' — aborted due to runtime/API error (partial trace preserved)';
  }
  lines.push(
    `- **Outcome:** **${game.outcome_badge}** (\`${game.outcome}\`, Level \`${game.level_reached}/${capStr}\`, Stage \`${game.stage_reached}\`)${outcomeDetail}`,
  );
  if (game.error) {
    lines.push(`- **Error Diagnostic:** \`${mdCell(game.error)}\``);
  }
  lines.push(
    `- **Final Hero:** LV \`${hero.lv ?? 1}\` | HP \`${hero.hp ?? 0}/${hero.maxHp ?? 180}\` | ` +
      `SHD \`${hero.shield ?? 0}\` | ATK \`${hero.atk ?? 18}\` | Mult \`${hero.abilityMult ?? 1}x\``,
  );
  lines.push(`- **Final Powers (${equipped.length}/3):** ${powersFmt}`);
  lines.push(`- **Bounties Picked (${bounties.length}):** ${bountiesFmt}`);
  lines.push(
    `- **Combat Telemetry:** \`${tel.totalPlayerSwaps ?? 0}\` swaps | ` +
      `\`${tel.extraTurnsEarned ?? 0}\` extra turns | ` +
      `\`${tel.totalDamageDealt ?? 0}\` dmg dealt | \`${tel.totalDamageTaken ?? 0}\` dmg taken`,
  );
  lines.push(
    `- **LLM Usage & Timing:** \`${game.steps}\` decisions (\`${game.fallbacks}\` fallbacks) | ` +
      `Prompt \`${fmtInt(usage.prompt_tokens)}\` tok (Cached \`${fmtInt(usage.cached_tokens)}\` tok, \`${usage.cache_hit_pct.toFixed(1)}%\`) | ` +
      `Completion \`${fmtInt(usage.completion_tokens)}\` tok | Total \`${fmtInt(usage.total_tokens)}\` tok | \`${game.elapsed_sec.toFixed(2)}s\``,
  );
  lines.push('');
  lines.push('## Turn-by-Turn Decision Trace');
  lines.push('');
  lines.push('| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |');
  lines.push('|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|');

  for (const s of game.step_log) {
    const shdPart = s.hero_shield > 0 ? ` +${s.hero_shield}shd` : '';
    let heroCell = `${s.hero_hp}/${s.hero_max_hp}hp${shdPart} ${s.hero_atk}atk`;
    if (s.powers_summary && s.powers_summary !== 'none') {
      heroCell += ` · ${s.powers_summary}`;
    }

    const fbTag = s.used_fallback
      ? ` [fallback: ${s.fallback_reason || `raw=${s.agent_raw_reply}`}]`
      : '';
    const chosenCell = `\`${s.resolved_command}\` — ${s.action_label}${fbTag}`;
    const eventsCell = s.events.length > 0 ? s.events.join('; ') : '—';

    lines.push(
      `| ${s.step_num} | ${s.level} | \`${mdCell(s.phase)}\` | ` +
        `${mdCell(heroCell)} | ${mdCell(s.enemies_summary)} | ` +
        `${mdCell(chosenCell)} | ${mdCell(eventsCell)} |`,
    );
  }

  lines.push('');
  lines.push(
    `<details>\n<summary>Board States & Raw JSON Replies by Turn (${game.step_log.length} steps)</summary>\n`,
  );
  lines.push('```text');
  for (const s of game.step_log) {
    const tokPart =
      s.prompt_tokens || s.completion_tokens
        ? `tok=${s.prompt_tokens}p(${s.cached_tokens}c)+${s.completion_tokens}o`
        : 'dry-run';
    lines.push(
      `#${String(s.step_num).padStart(3, '0')} Lv${String(s.level).padStart(2, '0')} T${String(s.turn_in_level).padStart(2, '0')} [${s.phase}] ` +
        `reply=${s.agent_raw_reply} -> ${s.resolved_command} | ${tokPart} ${s.latency_ms.toFixed(0)}ms`,
    );
    if (s.board_compact) {
      lines.push(`  ${s.board_compact}`);
    }
  }
  lines.push('```');
  lines.push('\n</details>');
  lines.push('');

  await writeFile(filepath, lines.join('\n'), 'utf-8');
  return filepath;
}

// ---------------------------------------------------------------------------
// Aggregate report + README summary
// ---------------------------------------------------------------------------

interface AgentStats {
  label: string;
  games: number;
  clears: number;
  defeats: number;
  stopped: number;
  errors: number;
  levels: number[];
  damageDealt: number[];
  damageTaken: number[];
  totalTokens: number;
}

async function buildAggregateAndWriteSummary(
  games: GameResult[],
  traceDir: string | null,
  modelLabel: string,
  baseUrl: string | null,
  dryRun: boolean,
  maxLevel: number,
  concurrency: number,
  maxSteps: number,
  elapsedWallSec: number,
): Promise<Record<string, unknown>> {
  const numGames = games.length;
  const clears = games.filter((g) => g.outcome === 'victory').length;
  const defeats = games.filter((g) => g.outcome === 'defeat').length;
  const stoppedGames = games.filter((g) => g.outcome === 'stopped').length;
  const errorGames = games.filter((g) => g.outcome === 'error').length;
  const winRate = clears / Math.max(1, numGames);

  const levels = games.map((g) => g.level_reached);
  const avgLevel = levels.reduce((a, b) => a + b, 0) / Math.max(1, numGames);
  const medianLevel = median(levels);
  const bestLevel = levels.length > 0 ? Math.max(...levels) : 0;

  const swapsList = games.map((g) => toInt(g.telemetry.totalPlayerSwaps));
  const extraList = games.map((g) => toInt(g.telemetry.extraTurnsEarned));
  const dealtList = games.map((g) => toInt(g.telemetry.totalDamageDealt));
  const takenList = games.map((g) => toInt(g.telemetry.totalDamageTaken));
  const sum = (xs: number[]): number => xs.reduce((a, b) => a + b, 0);

  const totalDecisions = games.reduce((a, g) => a + g.steps, 0);
  const totalLlmCalls = games.reduce((a, g) => a + g.llm_calls, 0);
  const totalFallbacks = games.reduce((a, g) => a + g.fallbacks, 0);
  const totalPrompt = games.reduce((a, g) => a + g.usage.prompt_tokens, 0);
  const totalCached = games.reduce((a, g) => a + g.usage.cached_tokens, 0);
  const totalCompletion = games.reduce((a, g) => a + g.usage.completion_tokens, 0);
  const totalTokens = totalPrompt + totalCompletion;
  const cacheHitPct = totalPrompt > 0 ? (totalCached / totalPrompt) * 100.0 : 0.0;
  const avgPromptPerCall = totalLlmCalls > 0 ? totalPrompt / totalLlmCalls : 0.0;
  const avgCompPerCall = totalLlmCalls > 0 ? totalCompletion / totalLlmCalls : 0.0;

  const tableMaxLv = maxLevel > 0 ? maxLevel : Math.max(15, bestLevel);
  const deathsByLevel: Record<number, number> = {};
  const stoppedByLevel: Record<number, number> = {};
  const reachedByLevel: Record<number, number> = {};
  const clearedByLevel: Record<number, number> = {};
  for (let lv = 1; lv <= tableMaxLv; lv++) {
    deathsByLevel[lv] = 0;
    stoppedByLevel[lv] = 0;
    reachedByLevel[lv] = 0;
    clearedByLevel[lv] = 0;
  }

  const powerPicks: Record<string, number> = {};
  const powerClears: Record<string, number> = {};
  const bountyPicks: Record<string, number> = {};
  const bountyClears: Record<string, number> = {};

  for (const g of games) {
    const won = g.outcome === 'victory';
    const finLv = g.level_reached;
    if (g.outcome === 'defeat' && finLv >= 1) {
      deathsByLevel[finLv] = (deathsByLevel[finLv] ?? 0) + 1;
    } else if (g.outcome === 'stopped' && finLv >= 1) {
      stoppedByLevel[finLv] = (stoppedByLevel[finLv] ?? 0) + 1;
    }
    if (finLv >= 1) {
      for (let lv = 1; lv <= tableMaxLv; lv++) {
        if (finLv >= lv) reachedByLevel[lv] += 1;
        if (won || finLv > lv) clearedByLevel[lv] += 1;
      }
    }

    const tel = g.telemetry;
    let drafted = new Set(tel.powersDrafted ?? []);
    if (drafted.size === 0) {
      drafted = new Set(
        (tel.equippedPowers ?? [])
          .slice(1)
          .filter((p) => p.id)
          .map((p) => String(p.id)),
      );
    }
    for (const pid of drafted) {
      powerPicks[pid] = (powerPicks[pid] ?? 0) + 1;
      if (won) powerClears[pid] = (powerClears[pid] ?? 0) + 1;
    }

    for (const bid of tel.bountiesPicked ?? []) {
      bountyPicks[bid] = (bountyPicks[bid] ?? 0) + 1;
      if (won) bountyClears[bid] = (bountyClears[bid] ?? 0) + 1;
    }
  }

  // Per-agent persona aggregates (order of first appearance = round-robin assignment order)
  const agentOrder: string[] = [];
  const agentStats: Record<string, AgentStats> = {};
  for (const g of games) {
    const pid = g.persona.id;
    if (!agentStats[pid]) {
      agentOrder.push(pid);
      agentStats[pid] = {
        label: g.persona.label,
        games: 0,
        clears: 0,
        defeats: 0,
        stopped: 0,
        errors: 0,
        levels: [],
        damageDealt: [],
        damageTaken: [],
        totalTokens: 0,
      };
    }
    const st = agentStats[pid];
    st.games += 1;
    if (g.outcome === 'victory') st.clears += 1;
    else if (g.outcome === 'defeat') st.defeats += 1;
    else if (g.outcome === 'stopped') st.stopped += 1;
    else st.errors += 1;
    st.levels.push(g.level_reached);
    st.damageDealt.push(toInt(g.telemetry.totalDamageDealt));
    st.damageTaken.push(toInt(g.telemetry.totalDamageTaken));
    st.totalTokens += g.usage.total_tokens;
  }

  const capLabel = maxLevel > 0 ? String(maxLevel) : 'Endless';
  const generatedAt = new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');

  const byAgent: Record<string, unknown> = {};
  for (const pid of agentOrder) {
    const st = agentStats[pid];
    byAgent[pid] = {
      label: st.label,
      games: st.games,
      clears: st.clears,
      defeats: st.defeats,
      stopped: st.stopped,
      errors: st.errors,
      winRate: roundTo(st.clears / Math.max(1, st.games), 4),
      avgLevelReached: roundTo(sum(st.levels) / Math.max(1, st.levels.length), 2),
      maxLevelReached: st.levels.length > 0 ? Math.max(...st.levels) : 0,
      avgDamageDealt: roundTo(sum(st.damageDealt) / Math.max(1, st.damageDealt.length), 1),
      avgDamageTaken: roundTo(sum(st.damageTaken) / Math.max(1, st.damageTaken.length), 1),
      totalTokens: st.totalTokens,
    };
  }

  const report: Record<string, unknown> = {
    generatedAt,
    config: {
      model: modelLabel,
      baseUrl: dryRun ? null : baseUrl,
      dryRun,
      games: numGames,
      agents: agentOrder,
      maxLevel: maxLevel > 0 ? maxLevel : null,
      concurrency,
      maxSteps,
      statelessSingleTurn: true,
      thinkingDisabled: true,
    },
    aggregate: {
      games: numGames,
      clears,
      defeats,
      stopped: stoppedGames,
      errors: errorGames,
      winRate: roundTo(winRate, 4),
      avgLevelReached: roundTo(avgLevel, 2),
      medianLevelReached: roundTo(medianLevel, 2),
      maxLevelReached: bestLevel,
      avgSwapsPerGame: roundTo(sum(swapsList) / Math.max(1, numGames), 2),
      avgExtraTurnsPerGame: roundTo(sum(extraList) / Math.max(1, numGames), 2),
      avgDamageDealt: roundTo(sum(dealtList) / Math.max(1, numGames), 1),
      avgDamageTaken: roundTo(sum(takenList) / Math.max(1, numGames), 1),
      totalDecisions,
      totalLlmCalls,
      totalFallbacks,
      usage: {
        promptTokens: totalPrompt,
        cachedTokens: totalCached,
        cacheHitPct: roundTo(cacheHitPct, 2),
        completionTokens: totalCompletion,
        totalTokens,
        avgPromptTokensPerDecision: roundTo(avgPromptPerCall, 1),
        avgCompletionTokensPerDecision: roundTo(avgCompPerCall, 1),
      },
      deathsByLevel,
      stoppedByLevel,
      survivalRateByLevel: Object.fromEntries(
        Array.from({ length: tableMaxLv }, (_, i) => i + 1).map((lv) => [
          String(lv),
          roundTo(clearedByLevel[lv] / Math.max(1, numGames), 4),
        ]),
      ),
      powerPickCounts: powerPicks,
      powerClearCounts: powerClears,
      bountyPickCounts: bountyPicks,
      byAgent,
      elapsedWallSeconds: roundTo(elapsedWallSec, 2),
    },
    games: games.map((g) => ({
      gameId: g.game_id,
      persona: g.persona,
      traceFile: g.trace_file,
      outcome: g.outcome,
      outcomeBadge: g.outcome_badge,
      levelReached: g.level_reached,
      stageReached: g.stage_reached,
      steps: g.steps,
      fallbacks: g.fallbacks,
      elapsedSeconds: g.elapsed_sec,
      usage: g.usage,
      telemetry: g.telemetry,
      ...(g.error !== undefined ? { error: g.error } : {}),
    })),
  };

  if (traceDir) {
    await mkdir(traceDir, { recursive: true });
    // Remove any stale game-*.md files from larger prior runs in the same directory
    for (const existing of await readdir(traceDir)) {
      if (/^game-\d+(?:-[a-z0-9_+-]+)?\.md$/.test(existing)) {
        await rm(path.join(traceDir, existing), { force: true });
      }
    }

    for (const g of games) {
      await writeGameTraceMd(traceDir, g, modelLabel, maxLevel);
    }

    const md: string[] = [];
    md.push(`# Deadeye Duel — ${numGames}-Game Stateless Agent Playtest`);
    md.push('');
    md.push(
      `- **Model:** \`${modelLabel}\` | **Prompting:** Stateless Single-Turn (\`state -> move\`, non-thinking JSON) | ` +
        `**Level Cap:** \`${capLabel}\` | **Concurrency:** \`${concurrency}\` | **Wall Time:** \`${elapsedWallSec.toFixed(2)}s\``,
    );
    md.push(
      '- **Agents:** ' +
        agentOrder
          .map((pid) => `**${agentStats[pid].label}** (\`${pid}\`) x${agentStats[pid].games}`)
          .join(' + ') +
        ' (games split round-robin across personas)',
    );
    md.push('');
    md.push('## Aggregate Summary Metrics');
    md.push('');
    md.push('| Metric | Value |');
    md.push('|:-------|------:|');
    md.push(
      `| **Clears / Win Rate (Lv ${capLabel} cap)** | **${clears}/${numGames} (${(winRate * 100.0).toFixed(1)}%)** |`,
    );
    let outcomeBreakdown = `${clears} cleared · ${defeats} defeated · ${stoppedGames} stopped (step cap ${maxSteps})`;
    if (errorGames > 0) outcomeBreakdown += ` · ${errorGames} error`;
    md.push(`| **Outcome Breakdown** | ${outcomeBreakdown} |`);
    md.push(
      `| **Level Reached (Avg / Median / Best)** | **${avgLevel.toFixed(2)}** / **${medianLevel.toFixed(1)}** / **${bestLevel}** |`,
    );
    const agg = report.aggregate as Record<string, number>;
    md.push(
      `| **Avg Swaps / Extra Turns per Game** | ${agg.avgSwapsPerGame.toFixed(1)} swaps / ${agg.avgExtraTurnsPerGame.toFixed(1)} extra |`,
    );
    md.push(
      `| **Avg Damage Dealt / Taken per Game** | ${agg.avgDamageDealt.toFixed(0)} dealt / ${agg.avgDamageTaken.toFixed(0)} taken |`,
    );
    md.push(`| **Total Decisions (Fallbacks)** | ${fmtInt(totalDecisions)} (${totalFallbacks} fallbacks) |`);
    if (dryRun) {
      md.push('| **Token Usage** | `0` (`--dry-run` local heuristic) |');
    } else {
      md.push(
        `| **Total Tokens (Prompt + Completion)** | **${fmtInt(totalTokens)}** (\`${fmtInt(totalPrompt)}\` prompt + \`${fmtInt(totalCompletion)}\` completion) |`,
      );
      md.push(
        `| **Prompt KV-Cache Hit Rate** | **${cacheHitPct.toFixed(1)}%** (\`${fmtInt(totalCached)}\` / \`${fmtInt(totalPrompt)}\` prompt tok) |`,
      );
      md.push(
        `| **Avg Tokens per Decision** | \`${avgPromptPerCall.toFixed(1)}\` prompt + \`${avgCompPerCall.toFixed(1)}\` completion |`,
      );
    }

    md.push('');
    md.push('## Per-Agent Persona Breakdown');
    md.push('');
    md.push(
      '| Agent Persona | Games | Clears (Win Rate) | Lv Reached (Avg / Best) | Avg Dmg Dealt / Taken | Tokens |',
    );
    md.push(
      '|:--------------|------:|------------------:|------------------------:|----------------------:|-------:|',
    );
    for (const pid of agentOrder) {
      const st = agentStats[pid];
      const aGames = Math.max(1, st.games);
      const aAvgLv = sum(st.levels) / aGames;
      const tokCell = dryRun ? 'dry-run' : fmtInt(st.totalTokens);
      md.push(
        `| **${st.label}** (\`${pid}\`) | ${st.games} | ` +
          `**${st.clears}/${st.games} (${((st.clears / aGames) * 100.0).toFixed(1)}%)** | ` +
          `${aAvgLv.toFixed(1)} / ${st.levels.length > 0 ? Math.max(...st.levels) : 0} | ` +
          `${(sum(st.damageDealt) / aGames).toFixed(0)} / ${(sum(st.damageTaken) / aGames).toFixed(0)} | ${tokCell} |`,
      );
    }

    md.push('');
    md.push(`## ${numGames}-Game Trace Index`);
    md.push('');
    md.push(
      '| Game | Agent | Outcome | Lv | Swaps (+Extra) | Dmg Dealt / Taken | Final Powers (3 Slots) | Tokens (Cache%) | Time |',
    );
    md.push(
      '|:-----|:------|:--------|---:|---------------:|------------------:|:-----------------------|----------------:|-----:|',
    );
    for (const g of games) {
      const gid = String(g.game_id).padStart(2, '0');
      const tel = g.telemetry;
      const u = g.usage;
      const powersShort =
        (tel.equippedPowers ?? []).map((p) => `${p.name} (T${p.tier})`).join(', ') ||
        'SNAP SHOT (T1)';
      const tokCell = dryRun
        ? 'dry-run'
        : `${fmtInt(u.total_tokens)} (${u.cache_hit_pct.toFixed(0)}%)`;
      md.push(
        `| [Game ${gid}](./${g.trace_file}) | ${g.persona.label} | **${g.outcome_badge}** | ` +
          `${g.level_reached}/${capLabel} | ` +
          `${tel.totalPlayerSwaps ?? 0} (+${tel.extraTurnsEarned ?? 0}) | ` +
          `${tel.totalDamageDealt ?? 0} / ${tel.totalDamageTaken ?? 0} | ` +
          `${mdCell(powersShort)} | ${tokCell} | ${g.elapsed_sec.toFixed(1)}s |`,
      );
    }

    md.push('');
    md.push('## Level Survival & Death Distribution');
    md.push('');
    md.push('| Lv | Stage | Reached | Cleared | Survival % | Defeats | Stopped (Cap) |');
    md.push('|---:|------:|--------:|--------:|-----------:|--------:|--------------:|');
    for (let lv = 1; lv <= tableMaxLv; lv++) {
      const stg = Math.floor((lv - 1) / 5) + 1;
      const survPct = (clearedByLevel[lv] / Math.max(1, numGames)) * 100.0;
      md.push(
        `| ${lv} | ${stg} | ${reachedByLevel[lv]} | ${clearedByLevel[lv]} | ` +
          `${survPct.toFixed(1)}% | ${deathsByLevel[lv] ?? 0} | ${stoppedByLevel[lv] ?? 0} |`,
      );
    }

    md.push('');
    md.push('## Drafted Power & Bounty Frequencies');
    md.push('');
    const sortedPowers = Object.entries(powerPicks).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    if (sortedPowers.length > 0) {
      md.push('| Drafted Power ID | Games Picked | Games Cleared | Clear % |');
      md.push('|:-----------------|-------------:|--------------:|--------:|');
      for (const [pid, cnt] of sortedPowers) {
        const pClr = powerClears[pid] ?? 0;
        md.push(`| \`${pid}\` | ${cnt} | ${pClr} | ${((pClr / Math.max(1, cnt)) * 100.0).toFixed(1)}% |`);
      }
    } else {
      md.push('_No powers drafted across these games._');
    }

    md.push('');
    const sortedBounties = Object.entries(bountyPicks).sort(
      (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]),
    );
    if (sortedBounties.length > 0) {
      md.push('| Bounty ID | Total Picks | Picks in Cleared Runs |');
      md.push('|:----------|------------:|----------------------:|');
      for (const [bid, cnt] of sortedBounties) {
        md.push(`| \`${bid}\` | ${cnt} | ${bountyClears[bid] ?? 0} |`);
      }
    }

    md.push('');
    await writeFile(path.join(traceDir, 'README.md'), md.join('\n'), 'utf-8');
    await writeFile(path.join(traceDir, 'report.json'), JSON.stringify(report, null, 2), 'utf-8');
  }

  return report;
}

// ---------------------------------------------------------------------------
// CLI
// ---------------------------------------------------------------------------

function parseArgs(argv: string[]): CliArgs {
  const args: CliArgs = {
    games: 15,
    agents: DEFAULT_AGENTS,
    maxLevel: 15,
    concurrency: 5,
    model: null,
    baseUrl: null,
    apiKey: null,
    maxSteps: 400,
    maxTokens: 40,
    traceDir: 'playtest/traces/latest',
    out: null,
    board: true,
    dryRun: false,
    quiet: false,
  };

  for (let i = 0; i < argv.length; i++) {
    let arg = argv[i];
    let inlineVal: string | undefined;
    const eq = arg.indexOf('=');
    if (arg.startsWith('--') && eq > 0) {
      inlineVal = arg.slice(eq + 1);
      arg = arg.slice(0, eq);
    }
    const nextVal = (): string => {
      if (inlineVal !== undefined) return inlineVal;
      const v = argv[++i];
      if (v === undefined) {
        console.error(`Missing value for ${arg}`);
        process.exit(2);
      }
      return v;
    };
    const intVal = (dflt: number): number => {
      const n = Number.parseInt(nextVal(), 10);
      return Number.isFinite(n) ? n : dflt;
    };

    switch (arg) {
      case '--games':
        args.games = Math.max(1, intVal(15));
        break;
      case '--agents':
        args.agents = nextVal();
        break;
      case '--max-level':
        args.maxLevel = intVal(15);
        break;
      case '--concurrency':
        args.concurrency = Math.max(1, intVal(5));
        break;
      case '--model':
        args.model = nextVal();
        break;
      case '--base-url':
        args.baseUrl = nextVal();
        break;
      case '--api-key':
        args.apiKey = nextVal();
        break;
      case '--max-steps':
        args.maxSteps = Math.max(1, intVal(400));
        break;
      case '--max-tokens':
        args.maxTokens = Math.max(1, intVal(40));
        break;
      case '--trace-dir':
        args.traceDir = nextVal();
        break;
      case '--out':
        args.out = nextVal();
        break;
      case '--board':
        args.board = true;
        break;
      case '--no-board':
        args.board = false;
        break;
      case '--dry-run':
        args.dryRun = true;
        break;
      case '--quiet':
        args.quiet = true;
        break;
      case '--help':
      case '-h':
        console.log(
          'Usage: npm run playtest:agents -- [--games 15] [--agents balanced|dps,tank,balanced] [--max-level 15] ' +
            '[--concurrency 5] [--model deepseek-flash] [--base-url URL] [--api-key KEY] [--max-steps 400] ' +
            '[--max-tokens 40] [--trace-dir DIR|none] [--out FILE] [--board|--no-board] [--dry-run] [--quiet]',
        );
        process.exit(0);
        break;
      default:
        console.error(`Unknown argument: ${arg}`);
        process.exit(2);
    }
  }
  return args;
}

async function main(): Promise<number> {
  const args = parseArgs(process.argv.slice(2));

  const numGames = Math.max(1, args.games);

  const agentIds = args.agents
    .split(',')
    .map((a) => a.trim().toLowerCase())
    .filter((a) => a.length > 0);
  const unknownAgents = agentIds.filter((a) => !(a in AGENT_PERSONAS));
  if (unknownAgents.length > 0) {
    console.error(
      `Unknown agent persona(s): ${unknownAgents.join(', ')}. Available: ${Object.keys(AGENT_PERSONAS).join(', ')}`,
    );
    return 1;
  }
  if (agentIds.length === 0) agentIds.push(DEFAULT_AGENTS);

  const concurrency = Math.max(1, Math.min(args.concurrency, numGames));
  const includeBoard = args.board;

  const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  await loadDotenv(repoRoot);
  const [baseUrl, apiKey, model] = resolveEndpoint(args);
  const modelLabel = args.dryRun ? 'dry-run-heuristic' : model;
  const modeDesc = args.dryRun ? 'dry-run (local heuristic)' : `${model} @ ${baseUrl}`;

  const traceDirArg = args.traceDir.trim();
  const traceDir = ['', 'none', 'null', 'false'].includes(traceDirArg.toLowerCase())
    ? null
    : path.isAbsolute(traceDirArg)
      ? traceDirArg
      : path.resolve(repoRoot, traceDirArg);

  const capStr = args.maxLevel > 0 ? String(args.maxLevel) : 'endless';
  const agentCounts = new Map<string, number>();
  for (let gid = 1; gid <= numGames; gid++) {
    const pid = agentIds[(gid - 1) % agentIds.length];
    agentCounts.set(pid, (agentCounts.get(pid) ?? 0) + 1);
  }
  const agentSplit = [...agentCounts.entries()]
    .map(([pid, cnt]) => `${AGENT_PERSONAS[pid].label} x${cnt}`)
    .join(' + ');
  console.log(
    `[Deadeye Runner] ${numGames} game(s) | cap: Lv ${capStr} | workers: ${concurrency} | ` +
      `mode: ${modeDesc} | stateless single-turn | agents: ${agentSplit}`,
  );

  const t0 = Date.now();
  const results: GameResult[] = [];

  // Promise-pool: `concurrency` workers pull game ids until exhausted (per-game fault isolation)
  let nextGameId = 1;
  const worker = async (): Promise<void> => {
    while (nextGameId <= numGames) {
      const gid = nextGameId++;
      const persona = AGENT_PERSONAS[agentIds[(gid - 1) % agentIds.length]];
      try {
        results.push(
          await runSingleGame({
            gameId: gid,
            totalGames: numGames,
            repoRoot,
            baseUrl,
            apiKey,
            model,
            maxLevel: args.maxLevel,
            maxSteps: args.maxSteps,
            maxTokens: args.maxTokens,
            includeBoard,
            dryRun: args.dryRun,
            quiet: args.quiet,
            persona,
          }),
        );
      } catch (err) {
        const text = errText(err);
        logLine(
          `  [Game ${String(gid).padStart(2, '0')}/${String(numGames).padStart(2, '0')} · ${persona.label}] ${'ERROR (UNHANDLED)'.padEnd(24)} | ${text}`,
          args.quiet,
        );
        results.push({
          game_id: gid,
          persona: { id: persona.id, label: persona.label, role: persona.role },
          trace_file: `game-${String(gid).padStart(2, '0')}-${persona.id}.md`,
          outcome: 'error',
          outcome_badge: 'ERROR @ LV 0',
          level_reached: 0,
          stage_reached: 1,
          steps: 0,
          max_steps: args.maxSteps,
          llm_calls: 0,
          fallbacks: 0,
          elapsed_sec: 0.0,
          usage: {
            prompt_tokens: 0,
            cached_tokens: 0,
            cache_hit_pct: 0.0,
            completion_tokens: 0,
            total_tokens: 0,
          },
          final_hero: {},
          telemetry: {},
          step_log: [],
          error: text,
        });
      }
    }
  };
  await Promise.all(Array.from({ length: concurrency }, () => worker()));

  results.sort((a, b) => a.game_id - b.game_id);
  const elapsedWall = (Date.now() - t0) / 1000;

  const report = await buildAggregateAndWriteSummary(
    results,
    traceDir,
    modelLabel,
    baseUrl,
    args.dryRun,
    args.maxLevel,
    concurrency,
    args.maxSteps,
    elapsedWall,
  );

  if (args.out) {
    const outPath = path.resolve(args.out);
    await mkdir(path.dirname(outPath) || '.', { recursive: true });
    await writeFile(outPath, JSON.stringify(report, null, 2), 'utf-8');
  }

  const agg = report.aggregate as {
    clears: number;
    winRate: number;
    defeats: number;
    stopped: number;
    errors: number;
    avgLevelReached: number;
    medianLevelReached: number;
    maxLevelReached: number;
    totalDecisions: number;
    totalFallbacks: number;
    usage: {
      promptTokens: number;
      cachedTokens: number;
      cacheHitPct: number;
      completionTokens: number;
      totalTokens: number;
      avgPromptTokensPerDecision: number;
      avgCompletionTokensPerDecision: number;
    };
    byAgent: Record<
      string,
      {
        label: string;
        games: number;
        clears: number;
        winRate: number;
        avgLevelReached: number;
        avgDamageDealt: number;
        avgDamageTaken: number;
      }
    >;
  };
  const usage = agg.usage;
  const errPart = agg.errors > 0 ? ` | errors: ${agg.errors}` : '';
  console.log(
    `\n=== Deadeye ${numGames}-Game Summary (${modelLabel}) ===\n` +
      `Clears / Win Rate : ${agg.clears}/${numGames} (${(agg.winRate * 100.0).toFixed(1)}%) at Lv ${capStr} cap ` +
      `(defeats: ${agg.defeats} | stopped: ${agg.stopped}${errPart})\n` +
      `Level Reached     : avg ${agg.avgLevelReached.toFixed(2)} | median ${agg.medianLevelReached.toFixed(1)} | max ${agg.maxLevelReached}\n` +
      `Decisions / Time  : ${fmtInt(agg.totalDecisions)} steps (fallbacks: ${agg.totalFallbacks}) in ${elapsedWall.toFixed(2)}s`,
  );
  for (const [pid, ast] of Object.entries(agg.byAgent)) {
    console.log(
      `  ${ast.label.padEnd(10)} (${pid.padEnd(8)}): ${ast.clears}/${ast.games} clears ` +
        `(${(ast.winRate * 100.0).toFixed(1)}%) | avg Lv ${ast.avgLevelReached.toFixed(2)} | ` +
        `avg dmg ${ast.avgDamageDealt.toFixed(0)} dealt / ${ast.avgDamageTaken.toFixed(0)} taken`,
    );
  }
  if (!args.dryRun) {
    console.log(
      `Token Usage       : ${fmtInt(usage.promptTokens)} prompt (${fmtInt(usage.cachedTokens)} cached, ` +
        `${usage.cacheHitPct.toFixed(1)}%) + ${fmtInt(usage.completionTokens)} completion = ${fmtInt(usage.totalTokens)} total ` +
        `(${usage.avgPromptTokensPerDecision.toFixed(1)}p + ${usage.avgCompletionTokensPerDecision.toFixed(1)}c tok/step)`,
    );
  }
  if (traceDir) {
    console.log(
      `Traces Written    : ${traceDir} (README.md, report.json, game-01-<agent>.md..game-${String(numGames).padStart(2, '0')}-<agent>.md)`,
    );
  }
  if (args.out) {
    console.log(`Extra JSON Report : ${path.resolve(args.out)}`);
  }

  return 0;
}

void main().then((code) => {
  process.exit(code);
});
