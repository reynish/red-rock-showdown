# Headless Agent Playtest Harness — Deadeye Duel

Stateless agent playtest and Monte Carlo simulation harness for **Red Rock Showdown (`Deadeye Duel`)**. Every DOM renderer (`src/ui/*`) and Web Audio synthesizer (`src/audio/*`) is guarded for headless execution, allowing LLM agents (`deepseek-flash`, OpenRouter, OpenAI, Pi) and batch bots to drive the real endless TypeScript combat, cascade, and 3-slot draft engine directly in Node—zero browser, Playwright, or screenshot loops required.

---

## Stateless Single-Turn `deepseek-flash` Design (~98% Token Savings)

Match-3 tactical decisions are **Markovian**: given the current hero HP/shield/ATK, 3 power slots & charges, outlaw HP/powers, `8×7` board, and legal moves (board scan order, not pre-ranked), prior turn chat history adds zero signal while inflating prompt tokens `O(T²)`.

Our v2 harness sends **strictly stateless single-turn requests** (`[system_prompt, compact_state] -> {"m":0}`), disables reasoning chain-of-thought (`"thinking": {"type": "disabled"}`), caps output to `max_tokens: 40`, and hits automatic prefix KV-caching on `SYSTEM_PROMPT` across all parallel workers:

| Playtest Method | Input / Decision | 80-Step Game Input | Output / Step | 15-Game Suite (`deepseek-flash`) |
| :--- | :---: | :---: | :---: | :---: |
| Browser DOM + Screenshots | ~8,000–15,000 tok | ~750k–1.2M tok | ~250 tok | **$2.25 – $9.00+** (~45+ min) |
| Full Transcript Chat Agent | ~350 -> 1,200 tok | ~55k tok | ~35 tok | **~$0.08 – $0.15** (~4 min) |
| **Stateless `deepseek-flash` (with `8×7` board!)** | **~250 tok (~40% KV-cached)** | **~18k–22k tok** | **~6–10 tok** | **<$0.01 total for 15 games** (~20–35s @ 5 workers) |
| Monte Carlo Batch Sim (`500` runs) | 0 LLM tok | 0 LLM tok | 0 LLM tok | **$0.00** (<1 second in Node) |

### Ultra-Compact Observation (~145–175 tokens *including* the 56-tile `8×7` board)

```text
LV 4/15 Stg1 T3 combat | Hero LV4 HP:152/180 SHD:0 ATK:22 Mult:1.0x
Powers(1/3): [0]SNAP_SHOT(T1 gold 4/6: 1.65xATK)
Outlaws: [0]*DUST_DRIFTER 34/81hp 11atk | [1]CATTLE_RUSTLER 98/98hp 12atk
Board(r0..r6, X=skull D=dyn G=gold S=star T=tonic C=cactus): r0:GDXSTCGD r1:STCGGDXS r2:DXSTCGDX r3:TCGDXSTC r4:CGDXSTCG r5:GDXSTCGD r6:XSTCGDXS
Moves(10/14): 0:(4,1-5,1) 4G +TURN FIRE:SNAP_SHOT | 1:(2,3-2,4) 3X ~22dmg | ...
```

### Single-Turn Compact JSON Action Schema
- **`combat`**:
  - `{"m":0}` — play legal move `0` (board scan order)
  - `{"t":1,"m":0}` — focus outlaw `1` **and** play move `0` in **one single turn** (`tmove 1 0`)
  - `{"s":[r1,c1,r2,c2]}` — raw adjacent board coordinate swap
- **`bounty_draft`**:
  - `{"p":0}` — pick bounty reward `0..2`
- **`power_draft`** (every 5 levels in endless progression):
  - `{"p":0}` — draft power `0..2` (adds to open slot when `<3/3`, `+20% HP`)
  - `{"p":1,"r":0}` — replace equipped slot `0..2` when `3/3` full (`+20% HP`)
  - `{"p":-1}` — skip replacement when `3/3` full (`+35% HP, +3 ATK`)

---

## Option A: 15-Game Parallel `deepseek-flash` Runner + Full Markdown Traces

`playtest/llm_runner.ts` is a **pure TypeScript / Node.js runner** (`node:child_process`, `node:fs`, global `fetch`, executed via `tsx`)—zero runtime dependencies and no Python required, just like the rest of the harness.

It runs `--games 15` episodes across `--concurrency 5` parallel workers (each driving an isolated `tsx playtest/cli.ts repl --json --board --max-level 15` process) and writes inspectable turn-by-turn Markdown traces:

- `<trace-dir>/README.md` — 15-game aggregate win rate, **per-agent persona breakdown**, survival/death distribution, power & bounty pick frequencies, KV-cache token telemetry, and linked index table to all 15 games.
- `<trace-dir>/game-01-dps.md` .. `<trace-dir>/game-15-balanced.md` — Full decision-by-decision Markdown table (`Hero`, `Outlaws`, `Move / Pick Chosen`, `Outcome Events`) + collapsible `8×7` board & raw JSON reply snapshots for every turn.
- `<trace-dir>/report.json` — Machine-readable aggregate + per-game telemetry (including `aggregate.byAgent` per-persona stats).

### Multi-Agent Personas (`--agents`, default `balanced`)

Three playstyle personas are defined, but **for the time being every game runs the balanced DEPUTY persona** (default `--agents balanced`). Pass `--agents dps,tank,balanced` to split games **equally round-robin** across all three (15 games -> **5 games each**). Each persona appends its own playstyle directive *after* the shared system-prompt prefix (so provider prefix KV-caching still hits the common prefix), and the local `--dry-run` heuristic policy is weighted by the same persona affinities:

| Agent | Persona | Playstyle |
|:------|:--------|:----------|
| **GUNSLINGER** (`dps`) | Damage | Maximize damage: skull matches & 4/5-match multipliers, fire damage Powers on charge, focus-fire kills, ATK bounties (`iron_sights`, `hollow_points`), damage powers (`quickdraw`, `desperado`, `gatling_volley`). |
| **BULWARK** (`tank`) | Sustain | Maximize survivability: +TURN chains to deny outlaw turns, defensive Powers (`dust_cloak`, `cover`, `ironclad_grit`), outlaw color denial, sustain bounties (`saloon_tonic`, `bandolier_charge`), skip weak 3/3 replacements for `+35% HP`. |
| **DEPUTY** (`balanced`) | Hybrid | HP-aware mix of both: aggressive while healthy, pivots to +TURN/defense/sustain when HP drops below half. |

```bash
# Default: all 15 games run the balanced DEPUTY persona
npm run playtest:agents -- --games 15

# Full 3-persona split: 15 games split 5/5/5 across dps,tank,balanced
npm run playtest:agents -- --games 15 --agents dps,tank,balanced

# Subsets or custom mixes (round-robin; non-multiples split as evenly as possible)
npm run playtest:agents -- --games 10 --agents dps,tank        # 5 DPS + 5 Tank
npm run playtest:agents -- --games 6  --agents dps            # 6 DPS only
```

### 1. Run 15 Games with `deepseek-flash` (`DEEPSEEK_API_KEY`)

The runner auto-loads a gitignored repo-root `.env` file (stdlib-only, real env vars take precedence), so for local runs you can drop the key in once:
```bash
echo 'DEEPSEEK_API_KEY=sk-...' > .env
npm run playtest:agents -- \
  --games 15 \
  --max-level 15 \
  --concurrency 5 \
  --model deepseek-flash \
  --agents balanced \
  --trace-dir playtest/traces/latest
```
(exporting `DEEPSEEK_API_KEY` directly also works, e.g. in CI.)

### 2. Local Dry-Run Smoke Test (Zero API Keys)
```bash
npm run playtest:agents -- \
  --dry-run \
  --games 3 \
  --max-level 15 \
  --concurrency 3 \
  --trace-dir /tmp/test-traces
```

### 3. OpenRouter / OpenAI / Local Ollama Endpoints
API key auto-detection priority: `DEEPSEEK_API_KEY` (`deepseek-flash`) -> `OPENROUTER_API_KEY` (`deepseek/deepseek-chat`) -> `OPENAI_API_KEY` (`gpt-4o-mini`).
```bash
# OpenRouter
OPENROUTER_API_KEY="sk-or-..." npm run playtest:agents -- --games 15 --model google/gemini-2.5-flash-lite

# OpenAI
OPENAI_API_KEY="sk-..." npm run playtest:agents -- --games 15 --model gpt-4o-mini

# Local Ollama
npm run playtest:agents -- --games 5 --base-url http://localhost:11434/v1 --model qwen2.5:7b
```

---

## Option B: GitHub Actions CI Playtest (`.github/workflows/agent-playtest.yml`)

Runs automatically on PRs to `main` touching `src/**` or `playtest/**` (ignoring `playtest/README.md` to prevent recursive triggers) and supports manual `workflow_dispatch` (`games`, `max_level`, `model`, `agents`, `concurrency`).

- **Pull requests** run a fast, free **3-game `--dry-run` smoke test** (<5s, no API key) that exercises the engine + REPL + runner wiring.
- **Manual `workflow_dispatch`** runs the full live 15-game `deepseek-flash` suite.

1. Add `DEEPSEEK_API_KEY` under **Repository Settings -> Secrets and variables -> Actions** (only needed for live dispatch runs).
2. Each dispatch run executes 15 parallel `deepseek-flash` games capped at Level 15 with the balanced **DEPUTY** persona (`--agents balanced` by default; pass `agents: dps,tank,balanced` on manual dispatch for a 5/5/5 GUNSLINGER/BULWARK/DEPUTY split), publishes `playtest/traces/latest/README.md` directly to the GitHub Actions **Job Summary**, and uploads `deepseek-flash-playtest-traces` (`game-01-balanced.md`..`game-15-balanced.md` + `report.json`) as a downloadable workflow artifact.

> **Note:** `playtest/traces/` is **gitignored** — generated traces are CI artifacts, not committed files. Local runs writing to the default `--trace-dir playtest/traces/latest` never dirty `git status`.

---

## Option C: Monte Carlo Batch Simulator & Interactive / JSONL REPL

```bash
# 500-run Monte Carlo simulation capped at Level 15 (default)
npm run playtest:sim -- --runs 500 --max-level 15 --policy heuristic --tier any

# Endless deeper-stage simulation (e.g. Level 25 cap testing 3-slot power replacement, or 0 for uncapped)
npm run playtest:sim -- --runs 200 --max-level 25
npm run playtest:sim -- --runs 100 --max-level 0

# Interactive human terminal REPL
npm run playtest:repl -- --board --max-level 15

# Machine-readable single-line JSONL protocol
npx tsx playtest/cli.ts repl --json --board --max-level 15
```

### JSONL REPL Commands (`stdin` -> single-line JSON `stdout`)
- `new [maxLevel]` — Start a fresh run at Level 1 (`15` default, `0`/`none` for uncapped endless)
- `state` — Return current observation, structured `snapshot`, telemetry, and legal moves
- `move <idx>` — Execute legal move `<idx>` (board scan order)
- `tmove <targetIdx> <moveIdx>` — Focus living enemy `<targetIdx>` and execute `<moveIdx>` in one turn
- `swap <r1> <c1> <r2> <c2>` — Swap two adjacent board coordinates
- `target <idx>` — Focus enemy `<idx>`
- `pick <choiceIdx|-1> [replaceSlotIdx]` — Pick Bounty (`0..2`) or Power (`0..2` with optional `replaceSlotIdx` `0..2` when `3/3` full, or `-1` to skip & heal `+35% HP, +3 ATK`)
- `auto [steps] [policy] [tier]` — Fast-forward `<steps>` using `heuristic` or `random`
- `quit` — Exit REPL cleanly

---

## Option D: Native Pi (`pi`) Coding Agent Extension

`.pi/extensions/playtest.ts` registers three native Pi tools (`deadeye_new_run`, `deadeye_act`, `deadeye_batch_sim`) and `/playtest-sim [runs]`:

```bash
pi --no-builtin-tools \
  -e ./.pi/extensions/playtest.ts \
  --system-prompt @playtest/prompts/playtester-system.md \
  --model openrouter/google/gemini-2.5-flash-lite \
  -p "Play 1 run capped at Level 15, run a 200-run batch sim, and write a concise Balance Report."
```
