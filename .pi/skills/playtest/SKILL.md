---
name: playtest
description: Playtest Red Rock Redemption headlessly, run Monte Carlo balance simulations, and evaluate endless/15-level difficulty pacing and Tier I/II/III power balance. Use when asked to playtest the game, test balance changes, compare hero abilities or bounties, or simulate combat encounters without opening a browser.
---

# Red Rock Redemption Headless Playtest Skill

Playtest **Red Rock Redemption** directly in Node without browser rendering or DOM/screenshot token overhead.

## Native Pi Extension Tools (`deadeye_*`)

When `.pi/extensions/playtest.ts` is active (auto-discovered in project `.pi/extensions/` or loaded via `-e ./.pi/extensions/playtest.ts`), use these three tools:

1. **`deadeye_new_run`**
   - Starts or resets a playtest run at Level 1 (`maxLevel: 15` default, or `0` for uncapped endless; `SNAP SHOT` starter power, 180 HP, 18 ATK).
   - Compact 1-line `8x7` board (`includeBoard: true`) adds only ~40 tokens if spatial geometry is needed.
2. **`deadeye_act`**
   - `action: "move"`, `index: <n>`, optional `targetIndex: <enemyIdx>` — optionally switch focus fire and execute legal move `<n>` (board scan order) in a single step.
   - `action: "tmove"`, `targetIndex: <enemyIdx>`, `index: <n>` — focus `<enemyIdx>` then execute legal move `<n>`.
   - `action: "pick"`, `index: 0 | 1 | 2 | -1`, optional `replaceSlot: 0 | 1 | 2` — pick a Bounty (`0..2`) or Power (`0..2`, with `replaceSlot` when `3/3` full, or `-1` to skip for `+35% HP, +3 ATK`).
   - `action: "target"`, `index: <enemyIdx>` — switch focus target without moving.
   - `action: "swap"`, `swap: [r1, c1, r2, c2]` — perform raw coordinate swap on the `8x7` board.
   - `action: "state"` — inspect current state without advancing a turn.
3. **`deadeye_batch_sim`**
   - Runs `100–1000` full runs in under a second (`maxLevel: 15` default or `0` uncapped, `policy: "heuristic" | "random"`, `tierPreference: "any" | "tier1" | "tier2" | "tier3"`).
   - Returns survival curves by level, death hotspots, and per-power pick/win rates.
   - **Note:** Running `deadeye_batch_sim` (or `/playtest-sim`) resets any active playtest run; call it only after finishing a manual `deadeye_new_run` / `deadeye_act` playthrough.
