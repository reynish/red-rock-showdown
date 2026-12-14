---
name: playtest
description: Playtest Deadeye Duel headlessly, run Monte Carlo balance simulations, and evaluate endless/15-level difficulty pacing and Tier I/II/III power balance. Use when asked to playtest the game, test balance changes, compare hero abilities or bounties, or simulate combat encounters without opening a browser.
---

# Deadeye Duel Headless Playtest Skill

Playtest **Deadeye Duel** directly in Node without browser rendering or DOM/screenshot token overhead.

## 1. Preferred Path: Native Pi Extension Tools (`deadeye_*`)

When `.pi/extensions/playtest.ts` is active (auto-discovered in project `.pi/extensions/` or loaded via `-e ./.pi/extensions/playtest.ts`), prefer these three tools over shell commands:

1. **`deadeye_new_run`**
   - Starts or resets a playtest run at Level 1 (`maxLevel: 15` default, or `0` for uncapped endless; `SNAP SHOT` starter power, 180 HP, 18 ATK).
   - Compact 1-line `8x7` board (`includeBoard: true`) adds only ~40 tokens if spatial geometry is needed.
2. **`deadeye_act`**
   - `action: "move"`, `index: <n>`, optional `targetIndex: <enemyIdx>` — optionally switch focus fire and execute legal move `<n>` (board scan order) in a single step.
   - `action: "pick"`, `index: 0 | 1 | 2 | -1`, optional `replaceSlot: 0 | 1 | 2` — pick a Bounty (`0..2`) or Power (`0..2`, with `replaceSlot` when `3/3` full, or `-1` to skip for `+35% HP, +3 ATK`).
   - `action: "target"`, `index: <enemyIdx>` — switch focus target without moving.
   - `action: "swap"`, `swap: [r1, c1, r2, c2]` — perform raw coordinate swap on the `8x7` board.
   - `action: "auto"`, `steps: <n>`, `policy: "heuristic" | "random"` — fast-forward `<n>` decisions.
   - `action: "state"` — inspect current state without advancing a turn.
3. **`deadeye_batch_sim`**
   - Runs `100–1000` full runs in under a second (`maxLevel: 15` default or `0` uncapped, `policy: "heuristic" | "random"`, `tierPreference: "any" | "tier1" | "tier2" | "tier3"`).
   - Returns survival curves by level, death hotspots, and per-power pick/win rates.

---

## 2. CLI & Stateless Parallel `deepseek-flash` TypeScript Runner

If running via `bash` or running multi-game automated playtests:

- **Monte Carlo Batch Simulator**:
  ```bash
  npm run playtest:sim -- --runs 500 --max-level 15 --policy heuristic --tier any
  ```
- **JSONL REPL (Scriptable Single-Line Protocol)**:
  ```bash
  npx tsx playtest/cli.ts repl --json --board --max-level 15
  ```
  Commands on stdin: `new`, `state`, `move <idx>`, `tmove <targetIdx> <moveIdx>`, `target <idx>`, `pick <idx|-1> [replaceSlot]`, `swap <r1> <c1> <r2> <c2>`, `auto <steps> <policy> <tier>`, `quit`.
- **15-Game Parallel Stateless `deepseek-flash` Runner + Markdown Traces**:
  ```bash
  npm run playtest:agents -- --dry-run --games 3 --max-level 15 --trace-dir /tmp/test-traces
  DEEPSEEK_API_KEY=... npm run playtest:agents -- --games 15 --max-level 15 --concurrency 5 --model deepseek-flash --trace-dir playtest/traces/latest
  ```
