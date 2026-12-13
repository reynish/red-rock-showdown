---
name: playtest
description: Playtest Deadeye Duel headlessly, run Monte Carlo balance simulations, and evaluate 15-level difficulty pacing and Tier I/II/III power balance. Use when asked to playtest the game, test balance changes, compare hero abilities or bounties, or simulate combat encounters without opening a browser.
---

# Deadeye Duel Headless Playtest Skill

Playtest **Deadeye Duel** directly in Node without browser rendering or DOM/screenshot token overhead.

## 1. Preferred Path: Native Pi Extension Tools (`deadeye_*`)

When `.pi/extensions/playtest.ts` is active (auto-discovered in project `.pi/extensions/` or loaded via `-e ./.pi/extensions/playtest.ts`), prefer these three tools over shell commands:

1. **`deadeye_new_run`**
   - Starts or resets a 15-level run at Level 1 (`SNAP SHOT` starter power, 120 HP, 12 ATK).
   - Leave `includeBoard: false` (default) to receive ranked legal moves in ~80–120 tokens/turn; pass `includeBoard: true` only when inspecting spatial board layouts or blast geometry.
2. **`deadeye_act`**
   - `action: "move"`, `index: <n>` — execute ranked legal move `<n>` (prioritize `4+` / `L/T` extra-turn moves, lethal skull shots, and gem colors matching equipped powers).
   - `action: "target"`, `index: <enemyIdx>` — switch focus fire in multi-outlaw waves before shooting skulls or single-target powers.
   - `action: "pick"`, `index: 0 | 1 | 2` — pick a Bounty upgrade (standard clears) or Tier I/II/III Power (after Levels 5 and 10).
   - `action: "swap"`, `swap: [r1, c1, r2, c2]` — perform raw coordinate swap on the `8x7` board.
   - `action: "auto"`, `steps: <n>`, `policy: "heuristic" | "random"` — fast-forward `<n>` decisions to test mid/late-game stages quickly.
   - `action: "state"` — inspect current state without advancing a turn.
3. **`deadeye_batch_sim`**
   - Runs `100–1000` full runs in under a second (`policy: "heuristic" | "random"`, `tierPreference: "any" | "tier1" | "tier2" | "tier3"`).
   - Returns survival curves across Levels 1–15, death hotspots, and per-power pick/win rates.

### Recommended Balance Audit Workflow
1. Run `deadeye_batch_sim({ runs: 300, policy: "heuristic", tierPreference: "any" })` (and optionally compare `tier1`, `tier2`, `tier3` preferences) for statistical ground truth.
2. Play 1 full manual run with `deadeye_new_run` + `deadeye_act` (avoiding verbose prose between moves) to experience turn economy, enemy power pressure in Stages 2–3, and draft trade-offs firsthand.
3. Synthesize both qualitative feel and batch survival metrics into concrete tuning recommendations (`src/data/abilities.ts`, `src/data/enemies.ts`, `src/data/bounties.ts`).

---

## 2. CLI & Python Fallbacks (When Extension Tools Are Inactive)

If running with built-in `bash` only:

- **Monte Carlo Batch Simulator**:
  ```bash
  npm run playtest:sim -- --runs 500 --policy heuristic --tier any
  ```
- **JSONL REPL (Scriptable Single-Line Protocol)**:
  ```bash
  npx tsx playtest/cli.ts repl --json
  ```
  Commands on stdin: `new`, `state`, `move <idx>`, `target <idx>`, `pick <idx>`, `swap <r1> <c1> <r2> <c2>`, `auto <steps> <policy> <tier>`, `quit`.
- **Cheap-Model OpenAI / OpenRouter Python Runner**:
  ```bash
  python3 playtest/llm_runner.py --dry-run
  OPENROUTER_API_KEY=... python3 playtest/llm_runner.py --model google/gemini-2.5-flash-lite --out playtest-report.json
  ```
