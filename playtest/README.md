# Headless Agent Playtest Harness — Deadeye Duel

Native **Pi (`pi`)** playtest and Monte Carlo simulation harness for **Red Rock Showdown (`Deadeye Duel`)**. Every DOM renderer (`src/ui/*`) and Web Audio synthesizer (`src/audio/*`) is guarded for headless execution, allowing Pi agents and batch simulations to drive the real TypeScript combat, cascade, and 3-slot draft engine directly in Node—no browser, Playwright, or screenshot loops required.

---

## Architecture & Files

- **`.pi/extensions/playtest.ts`** — Native Pi extension registering `deadeye_new_run`, `deadeye_act`, `deadeye_batch_sim`, and the `/playtest-sim [runs]` slash command.
- **`.pi/skills/playtest/SKILL.md`** — Project Pi skill documenting the `deadeye_*` tools and balance evaluation workflow.
- **`playtest/prompts/playtester-system.md`** — Concise system prompt for low-token autonomous runs and structured balance reports.
- **`playtest/headless.ts`** — `HeadlessPlaytestSession` wrapper and `runBatchSimulation(...)` Monte Carlo runner over `src/engine/*`.
- **`playtest/types.ts`** — Shared snapshot, turn result, telemetry, and batch report types (`npm run playtest:check` typechecks `tsconfig.playtest.json`).

---

## Compact State Observation

Each turn returns an ultra-compact text observation (~110–175 tokens depending on `includeBoard`) with legal moves listed in board scan order (unranked):

```text
LV 4/15 Stg1 T3 combat | Hero LV4 HP:152/180 SHD:0 ATK:22 Mult:1.0x
Powers(1/3): [0]SNAP_SHOT(T1 gold 4/6: 1.65xATK)
Outlaws: [0]*DUST_DRIFTER 34/81hp 11atk | [1]CATTLE_RUSTLER 98/98hp 12atk
Board(r0..r6, X=skull D=dyn G=gold S=star T=tonic C=cactus): r0:GDXSTCGD r1:STCGGDXS r2:DXSTCGDX r3:TCGDXSTC r4:CGDXSTCG r5:GDXSTCGD r6:XSTCGDXS
Moves(10/14): 0:(4,1-5,1) 4G +TURN FIRE:SNAP_SHOT | 1:(2,3-2,4) 3X ~22dmg | ...
```

---

## Running with Pi (`pi`)

### Autonomous Agent Playtest + Balance Report

Run a full headless playthrough with Pi tools only (`--no-builtin-tools`) and thinking disabled for fast, low-token turn loops:

```bash
pi --no-builtin-tools \
  -e ./.pi/extensions/playtest.ts \
  --system-prompt "$(cat playtest/prompts/playtester-system.md)" \
  --model deepseek/deepseek-flash \
  --thinking off \
  -p "Play 1 run capped at Level 15, then run a 200-run batch sim and write a concise Balance Report."
```

### Registered Tools & Slash Command

- **`deadeye_new_run`** (`maxLevel?: number`, `includeBoard?: boolean`, `maxMoves?: number`)
  - Starts or resets a headless run (`maxLevel: 15` default; pass `0` for uncapped endless).
- **`deadeye_act`** (`action`: `"move" | "tmove" | "target" | "pick" | "swap" | "state"`)
  - `"move"` / `"tmove"`: play legal move `index` (with optional `targetIndex` to switch focus fire in the same step).
  - `"pick"`: choose Bounty (`0..2`) or Power (`0..2`, with `replaceSlot` `0..2` when `3/3` full, or `-1` to skip for `+35% HP, +3 ATK`).
  - `"target"`: focus living enemy `index` without spending a move.
  - `"swap"`: raw `[r1, c1, r2, c2]` board swap.
  - `"state"`: inspect current observation and telemetry snapshot.
- **`deadeye_batch_sim`** (`runs?: number`, `maxLevel?: number`, `policy?: "heuristic" | "random"`, `tierPreference?: "any" | "tier1" | "tier2" | "tier3"`)
  - Simulates `100–1000` headless runs in `<1s` and returns survival rates by level, death hotspots, and per-power pick/win rates.
  - **Note:** `deadeye_batch_sim` drives the shared engine singleton and resets any active playtest run—call it after finishing a manual playthrough.
- **`/playtest-sim [runs]`**
  - Interactive Pi slash command that runs a `100`-run (or `[runs]`, up to `1000`) heuristic Monte Carlo simulation capped at Level 15 (also resets any active playtest run).
