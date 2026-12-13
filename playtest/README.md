# Headless Agent Playtest Harness — Deadeye Duel

Open-source agent playtest harness for **Red Rock Showdown (`Deadeye Duel`)**. Because every DOM renderer (`src/ui/*`) and Web Audio synthesizer (`src/audio/*`) is guarded for headless execution, LLM agents and Monte Carlo bots drive the real TypeScript combat, cascade, and draft engine directly in Node—no browser, Playwright, or screenshot loops required.

---

## Why Headless Legal-Move Observations? (~95% Token Savings)

Browser/vision playtesting burns thousands of tokens per turn on DOM trees or 1080p screenshots and frequently hallucinates illegal Match-3 tile coordinates.

Our headless harness pre-computes **ranked legal moves** (with match counts, `4+` / `L/T` extra-turn flags, skull damage estimates, and gem-charge breakdown) and omits the raw `8×7` ASCII grid by default (`includeBoard: false`):

| Playtest Method | Input / Turn | 80-Turn Run Input | Output / Turn | Est. Cost / Full 15-Lv Run (`gemini-2.5-flash-lite` / `gpt-4o-mini` / `deepseek-chat`) |
| :--- | :---: | :---: | :---: | :---: |
| Browser DOM + Screenshots | ~8,000–15,000 tok | ~750k–1.2M tok | ~250 tok | **$0.15 – $0.60+** (slow, ~3–6 min) |
| Full Transcript Chat Agent (Pi) | ~350 -> 1,100 tok | ~40k–55k tok | ~35 tok | **~$0.004 – $0.008** (~20–35s) |
| Sliding-Window Python Runner (`--window 4`) | **~350 tok (flat `O(1)`)** | **~28k–35k tok** | **~20 tok** | **<$0.003 – $0.005** (~12–25s) |
| Monte Carlo Batch Sim (`500` runs) | 0 LLM tok | 0 LLM tok | 0 LLM tok | **$0.00** (<1 second in Node) |

---

## Architecture: Agent <-> Headless Engine Loop

```mermaid
sequenceDiagram
  participant Agent as Cheap LLM Agent (Pi or Python Runner)
  participant Harness as Playtest Harness (Extension or JSONL Pipe)
  participant Engine as Headless Deadeye Engine (src/engine/*)

  Agent->>Harness: Start run (deadeye_new_run / "new")
  Harness->>Engine: Reset Hero (Lv 1, SNAP SHOT) & 8x7 Board
  Engine-->>Harness: Compact Observation + Ranked Legal Moves
  Harness-->>Agent: ~100-token state + moves [0..7]

  loop Until Victory (Lv 15 El Diablo) or Defeat
    Agent->>Harness: Pick move / target / draft choice (~20 tokens)
    Harness->>Engine: Resolve swap -> cascades -> auto-fire powers -> enemy AI turn
    Engine-->>Harness: Turn events + updated telemetry + next legal moves / 3-choice draft
    Harness-->>Agent: Events + compact state (sliding window or tool result)
  end

  opt Quantitative Cross-Check
    Agent->>Harness: deadeye_batch_sim(runs=300)
    Harness->>Engine: Simulate 300 full runs across Tier I/II/III
    Engine-->>Agent: Win rate, survival curve Lv 1-15, power win rates
  end

  Agent-->>Agent: Emit Structured Balance Report
```

---

## Option A: Native Pi (`pi`) Coding Agent Harness

This repo ships a native [Pi](https://github.com/earendil-works/pi) extension (`.pi/extensions/playtest.ts`), a project skill (`.pi/skills/playtest/SKILL.md`), and an ultra-compact system prompt (`playtest/prompts/playtester-system.md`).

### Registered Tools & Commands
- `deadeye_new_run` — Starts/resets a 15-level run (`includeBoard?: boolean`, `maxMoves?: number`).
- `deadeye_act` — Unified low-schema-overhead action tool (`action: 'move' | 'target' | 'pick' | 'swap' | 'auto' | 'state'`).
- `deadeye_batch_sim` — Runs `100–1000` Monte Carlo runs in `<1s` to ground qualitative impressions in hard win-rate data.
- `/playtest-sim [runs]` — Interactive slash command for an instant heuristic balance check.

### One-Shot Cheap-Model Balance Audit
Disable Pi's built-in file/bash tools (`--no-builtin-tools`) so the model sees **only** the 3 tiny `deadeye_*` tool schemas:

```bash
pi --no-builtin-tools \
  -e ./.pi/extensions/playtest.ts \
  --system-prompt @playtest/prompts/playtester-system.md \
  --model openrouter/google/gemini-2.5-flash-lite \
  -p "Play 1 full run through Deadeye Duel, run a 200-run batch sim to compare Tier I/II/III win rates, and write a Balance Report."
```

Or launch Pi interactively inside the repository (where `.pi/extensions/` and `.pi/skills/` load automatically) and run `/playtest-sim` or `/skill:playtest`.

---

## Option B: Zero-Dependency Python OpenAI / OpenRouter Harness

`playtest/llm_runner.py` uses **only the Python 3 standard library** (`urllib.request`, `subprocess`, `json`)—zero `pip install` required. It spawns `npx tsx playtest/cli.ts repl --json` over persistent stdin/stdout pipes and keeps context **constant (`O(1)`, ~350 prompt tokens/turn)** via a 4-turn sliding window plus a compact `RunMemory` header.

### 1. Test Locally with Zero API Keys (`--dry-run`)
```bash
python3 playtest/llm_runner.py --dry-run --out /tmp/deadeye-dry-run.json
```

### 2. Run with OpenRouter (`OPENROUTER_API_KEY`)
```bash
export OPENROUTER_API_KEY="sk-or-..."
python3 playtest/llm_runner.py \
  --model google/gemini-2.5-flash-lite \
  --review \
  --out playtest-report.json
```

### 3. Run with OpenAI (`OPENAI_API_KEY`)
```bash
export OPENAI_API_KEY="sk-..."
python3 playtest/llm_runner.py --model gpt-4o-mini --review
```

### 4. Run with Local Ollama / Groq / DeepSeek / Any OpenAI-Compatible Endpoint
```bash
# Local Ollama (no API key needed)
python3 playtest/llm_runner.py \
  --base-url http://localhost:11434/v1 \
  --model qwen2.5:7b

# DeepSeek API
python3 playtest/llm_runner.py \
  --base-url https://api.deepseek.com/v1 \
  --api-key "$DEEPSEEK_API_KEY" \
  --model deepseek-chat \
  --review
```

---

## Option C: Monte Carlo Batch Simulator & Interactive / JSONL REPL

Run hundreds of automated runs or play manually in the terminal without any LLM:

```bash
# 500-run Monte Carlo simulation (survival curve + power pick/win table)
npm run playtest:sim -- --runs 500 --policy heuristic --tier any

# Compare Tier I vs Tier II vs Tier III draft bias
npm run playtest:sim -- --runs 300 --tier tier1
npm run playtest:sim -- --runs 300 --tier tier2
npm run playtest:sim -- --runs 300 --tier tier3

# Interactive human terminal REPL
npm run playtest:repl

# Machine-readable single-line JSONL protocol (for custom scripts in any language)
npx tsx playtest/cli.ts repl --json
```

### JSONL REPL Commands (`stdin` -> single-line JSON `stdout`)
- `new` — Start a fresh run at Level 1
- `state` — Return current observation, telemetry, and legal moves
- `move <idx>` — Execute ranked legal move `<idx>`
- `swap <r1> <c1> <r2> <c2>` — Swap two adjacent board coordinates
- `target <idx>` — Focus enemy `<idx>`
- `pick <idx>` — Choose Bounty or Power draft card `0..2`
- `auto <steps> <policy> <tier>` — Fast-forward `<steps>` using `heuristic` or `random`
- `quit` — Exit REPL cleanly
