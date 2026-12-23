# Balance charts and enemy-curve tuning guide

Static, offline, GitHub-rendered SVG charts for tuning the level 1–100 enemy progression curve. They combine two sources without mirroring either:

- **Engine tables (live):** each level's lineup comes from `getEncounterWave(level).map(key => makeEnemy(key, level))` in [`src/data/enemies.ts`](../../src/data/enemies.ts), so group HP, group ATK and strongest single ATK always reflect the committed `ENEMY_HP_MULTIPLIERS` / `ENEMY_ATK_MULTIPLIERS` tables and encounter compositions.
- **Playtest measurements (snapshot):** per-level medians and counts in [`playtest/curve-measurements.json`](../../playtest/curve-measurements.json), committed alongside the charts.

The generator is pure and deterministic: `renderBalanceCharts` formats every coordinate and number through one fixed 2-decimal formatter, uses a seeded random scope for enemy ID generation, and reads no clock or network.

## Overview, regeneration and the 40-run replay refresh

To regenerate after updating the measurements (or after editing the enemy multiplier tables):

```sh
npx tsx playtest/balance-charts.ts
```

This reads `playtest/curve-measurements.json` and writes (or overwrites) the four SVGs in `docs/balance/`, printing the written paths. It never edits `src/data/` or `playtest/enemy-curve.ts`.

**Refresh workflow for the upcoming 40-run replay:**

1. Run the 40-campaign replay and produce the trace-analyzer output using the **same JSON schema** as `playtest/curve-measurements.json` (an array of 100 rows, `level` 1–100, with `n`, `wave`, `n_enemies`, `baseHp`, `baseAtk`, `maxSpriteBaseAtk`, `maxSpriteBaseHp`, `turns_med`, `hero_atk_med`, `hero_maxhp_med`, `hero_mult_med`, `bounty_pct_med`, `pdmg_per_turn_med`, `incoming_per_turn_med`, `kappa`, the heal/shield medians and means, and `avg_atk_old_curve`).
2. Replace `playtest/curve-measurements.json` with that file.
3. Run `npx tsx playtest/balance-charts.ts` and `npm test` (the byte-compare test verifies the committed SVGs match the new JSON and current engine tables).
4. Commit `playtest/curve-measurements.json` and the four regenerated SVGs together.

A refresh only replaces the measurement snapshot and re-renders the plots. It does **not** alter tuning inputs: parameters in [`playtest/enemy-curve.ts`](../../playtest/enemy-curve.ts) and the tables in `src/data/enemies.ts` are untouched by regenerating charts. Changing the curve itself is a separate step (see [Adjusting HP vs ATK](#adjusting-hp-vs-atk)).

## Reading the charts

### 1. Enemy ATK vs player ATK

![Enemy ATK — base hit strength, not damage per turn — plotted against player ATK median from level 1 to 100, showing enemy group ATK sum, strongest single enemy ATK and stage finale ticks](enemy-atk-vs-player.svg)

- **Player ATK median** (black solid) is `hero_atk_med` from the measurements; **enemy group ATK sum** (red solid) and **strongest single enemy ATK** (red dashed) come from `makeEnemy`. L28 and L33 are highlighted reference levels at squad-composition transitions; thin grey ticks mark stage finales (every 5th level).

### 2. Enemy HP vs player damage potential

![Log-scale chart of engine enemy group HP versus representative High Noon t2 single-target hit damage and observed median player damage per turn](enemy-hp-vs-player-damage.svg)

- **Enemy group HP** (red solid, left log10 scale) versus the **representative HIGH NOON t2 hit** (blue dashed, `hero_atk_med × hero_mult_med × 1.0`) and **observed median player damage per turn** (`pdmg_per_turn_med`, green dotted). The High Noon series is single-cast potential on one target, whereas the green line is realized damage per turn across whole fights — read the gap between them as charge, targeting and multi-turn uptime overhead, not as a damage-per-turn forecast.

### Glossary of stats

- **ATK (base hit strength) vs damage per turn:** ATK is the base strength of one hit, not damage dealt per turn. Skull-match damage in `calculateSkullHit` (`src/engine/actions.ts`) multiplies ATK by the skull-size multiplier — **×1** for 3 skulls, **×1.45** for 4 skulls, **×1.9** for 5+ skulls — and by the combo multiplier `1 + 0.2 × (combo − 1)` (+0.2 per combo step; e.g. combo 3 → ×1.4). The worst observed single-hit multiplier is about **1.9 × 1.4 ≈ 2.66**, and cascades, extra turns, power casts and enemy turn handoffs move realized damage per turn further away from ATK. Conversely, a group's ATK sum overstates simultaneous pressure because not every outlaw attacks on every handoff; `kappa` captures realized incoming damage per unit of ATK.
- **Group vs strongest single:** group HP and group ATK are sums over all outlaws in the wave (`n_enemies`); strongest single enemy ATK is the largest single outlaw's ATK and governs worst-single-hit burst. Average ATK per outlaw in the current wave is `group ATK sum ÷ n_enemies`.
- **Hero `maxHp` (base durability) vs shield and heal (sustain):** `hero_maxhp_med` is the median maximum HP pool entering the encounter. **The default defence reading on these charts is base durability (`maxHp`)** — unmitigated by in-fight shield or healing — and **the curve itself banks a 1.10 sustain allowance**: `playtest/enemy-curve.ts` budgets threats against `hero_maxhp_med × 1.1`. Shield absorbs damage before HP during a fight, and heals restore HP during or after a fight; measured sustain per fight is also recorded in the measurements JSON (`enemy_heal_per_fight_*`, `enemy_shield_per_fight_*`, `hero_heal_per_fight_*`, `hero_shield_per_fight_*` medians and means), which feeds the HP target (enemy heal mean) and attrition cap (`bounty_pct_med`) even where `maxHp` alone omits it.
- **`abilityMult`:** the caster's power multiplier (`createDuelStats` starts it at 1; Hollow Points adds +0.25 per upgrade). Direct power effects scale by `abilityMult` (`const mult = actor.abilityMult` in `src/data/abilities.ts`), so a direct hit's base damage is `ATK × abilityMult × hitFraction` before target mitigation. Skull hits do not use `abilityMult`.
- **`bountyHealPct`:** percentage of `maxHp` restored by the post-fight bounty heal (`HEAL_FROM_BOUNTY` → `computeBountyHeal` in `src/engine/stage.ts`: `min(maxHp, hp + round(maxHp × bountyHealPct / 100))`). Base is 15%; Saloon Tonic adds 5 percentage points up to 100%. `bounty_pct_med` is its per-level median and drives the curve's attrition cap.
- **`kappa`:** measured post-shield incoming damage per turn divided by old-curve average ATK per enemy (`incoming_per_turn_med ÷ avg_atk_old_curve`), i.e. how much damage per turn one point of enemy ATK actually produced in the baseline playtest. In `playtest/enemy-curve.ts` it is averaged over a ±5-level window and clamped to `[0.12, 0.4]` (`kappaSmooth`).

## Pressure panel: definitions and explicit assumptions

![Estimated turns to clear on the left axis and observed versus kappa-projected hero HP pool at risk per fight on the right axis, with L28 and L33 markers](pressure-turns-risk.svg)

All three series share the same estimated turns-to-clear value per level, computed from current engine group HP and baseline observed damage per turn:

1. **Estimated turns to clear** (black line and small circles, left axis) = `group HP ÷ max(pdmg_per_turn_med, 1)`.
   - Uses engine group HP, so it moves when HP tables change; uses **observed** `pdmg_per_turn_med`, not the High Noon single-cast hit.
   - **Floor:** `max(pdmg_per_turn_med, 1)` clamps damage per turn to at least 1 so zero/near-zero damage samples cannot divide by zero or produce near-infinite turns.
   - This is an estimate from medians, not `turns_med` (the measured median fight length), because median-of-ratios and ratio-of-medians differ and engine HP differs from the old-curve HP those fights were played against.
2. **Observed at-risk share** (green, right axis, %) = `incoming_per_turn_med × turns ÷ hero_maxhp_med × 100`.
   - Share of the base HP pool that would be lost over `turns` at the *measured* baseline post-shield incoming rate `incoming_per_turn_med`. Because it multiplies a baseline incoming rate by *current-curve* estimated turns, it already assumes incoming rate per turn stays unchanged while fight length changes.
3. **Projected at-risk share** (orange dashed, right axis, %) = `kappa × (current group ATK sum ÷ n_enemies) × turns ÷ hero_maxhp_med × 100`.
   - This **projection extrapolates baseline kappa to the current curve — a modeling assumption, not a measurement**. It assumes damage taken per turn scales linearly with average enemy ATK per outlaw (`current group ATK sum ÷ n_enemies`), that `kappa` measured against old-curve lineups stays constant on new lineups, and that longer fights do not change per-turn damage mix (fewer/more enemy power casts, shields or heals).
   - Both at-risk shares divide by `hero_maxhp_med` alone (default base-durability reading, no in-fight sustain or 1.10 allowance), and neither caps at 100% mathematically (the axis is fixed at 0–100%; current values stay below ~43%). Compare observed and projected lines to spot where the current curve's ATK outpaces the baseline damage rate per turn.

**Representative High Noon hit (chart 2, blue dashed)** = `hero_atk_med × hero_mult_med × 1.0`.

- Card: `high_noon_t2` in `src/data/abilities.ts` (`hitFraction: 1.0`, `max: 10` charge, `finisherBonusFraction: 0.5`, `finisherBelowFraction: 0.5`).
- Damage rule for a direct Blue hit: `ATK × abilityMult × hitFraction`, with `abilityMult` represented by `hero_mult_med` and `hitFraction = 1.0`.
- **Verified arithmetic:** at `ATK = 60` and `abilityMult = 2.25`, normal hit = `60 × 2.25 × 1.0 = 135` (screenshot check: **60 × 2.25 = 135**). Below 50% target HP the finisher adds 50% more damage (`amount *= 1 + finisherBonusFraction`), giving `135 × 1.5 = 202.5`.
- The chart plots the **normal (non-finisher)** hit as representative potential single-target ability damage. It is distinct from observed damage per turn: the card must charge to 10, hits one outlaw once per cast pass, ignores other powers and skull hits, and omits the ×1.5 finisher upside.

## Sample sizes and bias

![Bars of campaigns reaching each level out of 40 from n=39 down to n=20, overlaid with median hero max HP rising across levels](reach-sample-bias.svg)

- `n` per level is the number of campaigns reaching that level, out of the **40 baseline campaigns run at commit `6140398`** (seeds `24230001–24230040`, decision model `perplexity/pplx-decider-flash-v1.3:free`; median level 97, 19 wins). In this snapshot `n` starts at **39** at level 1, fluctuates narrowly around 37–40 in the early levels, and trends down to **20** at level 100 (`n` is the traced count of campaigns with a sample at each specific level, so it can tick up by 1 locally).
- **Medians are conditioned on reaching the level.** Every `hero_atk_med`, `hero_maxhp_med`, `hero_mult_med`, `bounty_pct_med`, `pdmg_per_turn_med` and `incoming_per_turn_med` value describes only the subset of runs that survived to that level. As `n` falls from ~39 to ~20, **survivor bias grows**: high-level medians over-represent stronger builds, better bounty rolls and luckier runs.
- Consequence for tuning: rising `hero_atk_med` / `hero_maxhp_med` late in the run partly reflects *selection* of strong runs, not pure power growth of an average run. **Do not read late-level medians as typical new-run outcomes**, and do not treat a higher median HP pool or higher median damage/turn as proof that weaker builds can afford the same incoming pressure.

## Spotting cliffs

- **Consecutive-level group-stat step ratios:** compute `groupStat(l) / groupStat(l − 1)` on the group series in charts 1 and 2. Flag steps beyond **HP ×1.20 / ATK ×1.19** (and sharp downward steps too — drops in group HP/ATK make difficulty oscillate even when peaks stay under the ceiling).
  - Enforced bounds: `playtest/enemy-curve.ts` limits non-boss HP to ×0.88–1.20 and ATK ratios to ×0.90–1.12 above a retired-curve floor. `playtest/difficulty.test.ts` asserts non-boss group HP ratio `≥ 0.87` and `≤ 1.21` (×1.20 target plus rounding tolerance; **boss levels are exempt from the HP step limiter by design — cadence** — and must instead satisfy `hp > prevHp`), and ATK ratio `≥ 0.84` and **`≤ 1.19`** from level 21 onward (levels 1–20 stay on the retired ATK curve).
  - Because multipliers cancel wave base-stat changes, a wave-composition swap (e.g. rotating into three-outlaw squads at L28 or L33, or boss substitution at multiples of 5) can still cause visible local steps even when the underlying multiplier is smooth.
- **Sudden at-risk-share jumps:** a level where observed or projected HP-at-risk share in chart 3 jumps well above neighboring levels indicates a fight that got longer, deadlier, or both relative to `hero_maxhp_med` — check which of `group HP`, `pdmg_per_turn_med`, `group ATK` or `kappa` caused it.
- **Sudden turns-to-clear jumps:** boss spikes in chart 3 that sit far above the surrounding trend (beyond the intended cadence) mean group HP grew faster than observed damage/turn supports.
- **Conditional death-rate spikes in fresh playtests:** in replay telemetry, compute deaths at level `L` divided by campaigns *reaching* level `L` (conditioned on reach, matching `n`). Spikes in that conditional death rate — especially adjacent to non-boss HP or ATK steps or boss introductions — are the strongest confirmation of a real difficulty cliff. Keep failed requests and interrupted games out of death counts, and report reaching versus clearing a level separately.

## Adjusting HP vs ATK

**Which panels move when you change a table:**

| Change | Immediate effect in charts (before any new measurements) | Downstream effect after a fresh replay |
|---|---|---|
| **HP multipliers / HP target** | **Chart 2:** red enemy group HP line moves on the log axis. **Chart 3:** estimated turns to clear rises/falls (group HP is in the numerator), which also moves both at-risk shares through `turns` and moves observed at-risk share even though `incoming_per_turn_med` itself is unchanged. | New `pdmg_per_turn_med`, `incoming_per_turn_med`, `n` and hero medians; only then do observed damage and observed risk respond to longer/shorter fights. |
| **ATK multipliers / ATK target** | **Chart 1:** red group ATK sum and red dashed strongest single ATK move; player ATK median stays fixed. **Chart 3:** orange projected at-risk share moves directly (proportional to `group ATK sum ÷ n_enemies`); green observed at-risk share does **not** move until measurements are re-run (it uses baseline `incoming_per_turn_med`), though it shifts if turns changed. | New measured `incoming_per_turn_med` and `kappa`, updating green observed at-risk share and the smoothed kappa fed back into the ATK target. |

**Where the multipliers live:** `ENEMY_HP_MULTIPLIERS` and `ENEMY_ATK_MULTIPLIERS` in [`src/data/enemies.ts`](../../src/data/enemies.ts). They are per-level arrays (indexed by level clamped to 1–100) applied to each outlaw's base HP and ATK inside `enemyDifficulty` and rounded in `makeEnemy`. They are generated, not hand-tuned entry by entry.

**Parameters in `playtest/enemy-curve.ts` that control the next retune** (generate tables with `npx tsx playtest/enemy-curve.ts`, which prints both TypeScript arrays to stdout for updating `src/data/enemies.ts`):

- **Phi range (threat budget share of hero pool):** `phi = (0.1 + 0.8 * (l / 100)) * (boss ? 1.15 : 1)` — target post-mitigation incoming damage per fight as a fraction of pool, rising from 0.10 at level 1 to 0.90 at level 100 (×1.15 at bosses). Raise/lower `phi` to scale direct HP pressure.
- **Burst cap:** `burst = ((0.25 * m.hero_maxhp_med) / 2.66 / m.maxSpriteBaseAtk) * avgBaseAtk` — caps the ATK target so a worst-case single hit (2.66 multiplier, scaled by sprite base ATK relative to average ATK) stays ≤ **25%** of median `hero_maxhp_med`. Lower `0.25` (or revisit `2.66`) to tighten worst-hit burst.
- **Attrition cap:** `attr = (1.35 * m.hero_maxhp_med * (m.bounty_pct_med / 100)) / (T * kappa)` — caps total per-fight incoming at **1.35×** the expected bounty heal (`1.35 × maxHp × bountyHealPct/100`). Adjust `1.35` to tighten or loosen sustain-relative attrition; `threat`, `burst` and `attr` combine by `Math.min`.
- **Ramp start / length:** `u = l <= 20 ? 0 : Math.min(1, (l - 20) / 25)` — blends from the retired ATK curve (`oldAtk`) into the computed target ratio: no ramp through level 20, ramp starts at level 21 and reaches full weight over 25 levels (level 45). Change the start offset `20` and span `25` to shift where new ATK pressure phases in.
- **Related HP and smoothing controls:** target turns `T = (8 + 0.045 * l) * (boss ? 1.18 : 1)` and the HP heal deduction (`pdmgSmooth` uses a running peak of `pdmg_per_turn_med`), non-boss HP step limits `0.88`–`1.20`, boss HP floor `0.9 * retiredMult`, ATK `stepLimit` `[0.9, 1.12]`, sustain allowance `1.1` in `pool`, and kappa smoothing/clamp `[0.12, 0.4]`.

After changing parameters and updating `src/data/enemies.ts` tables, run `npm test`, `npm run build` and `npm run smoke` (CI heuristic batches), then run a fresh model-driven Pi playtest per `AGENTS.md` (real `deadeye_new_run` / `deadeye_act` decisions, `DEADEYE_SINGLE_CAMPAIGN=1`, default `deepseek/deepseek-flash` unless specified) to measure actual survival and damage before trusting a retune. Update measurements and regenerate charts when you want the snapshot refreshed.

## Stale charts and reproducibility

[`playtest/balance-charts.test.ts`](../../playtest/balance-charts.test.ts) runs under `npm test` and enforces:

- Exactly the four expected file names, and two consecutive `renderBalanceCharts` calls producing identical strings.
- **Byte-for-byte equality** between each committed `docs/balance/<name>.svg` and a fresh `renderBalanceCharts` of the committed `playtest/curve-measurements.json` (read from disk via `fs`).
- Required `<title>`/`<desc>` structure, `viewBox="0 0 900 440"`, font sizes ≥ 10px, axis labels, L28/L33 markers, and absence of `NaN` or `undefined`.

Because chart 1 and chart 2/3 series read `getEncounterWave` and `makeEnemy` live, **the byte-compare test fails whenever measurements or engine tables change until you re-run `npx tsx playtest/balance-charts.ts` and commit the regenerated SVGs.** Do not loosen the assertion or delete SVGs to silence it; regenerate and commit them in the same change as the table or measurement update. Malformed inputs (wrong length, out-of-order `level`, non-finite or negative numeric fields, non-positive `hero_maxhp_med` or `n_enemies`) throw rather than emitting broken SVG.

## Evidence manifest and staleness

[`playtest/curve-manifest.json`](../../playtest/curve-manifest.json) records the provenance, calibration freeze, sample-size range, checksums and staleness state of the measurement snapshot behind these charts, and [`playtest/evidence-freshness.ts`](../../playtest/evidence-freshness.ts) verifies that manifest, measurements, live engine multiplier tables, committed SVGs and root README anchors all agree (including explicit `stale` labeling when engine tables change without new measurements). After any new trace ingest (`python3 scripts/measure-traces.py <trace-dir> playtest/curve-measurements.json`), regenerate the SVGs and update the manifest hashes/n-range with the two commands below, then run `npx tsx playtest/evidence-freshness.ts` and `npm test` to confirm freshness before committing.

```sh
npx tsx playtest/balance-charts.ts
npx tsx playtest/evidence-freshness.ts --update
```

## Accessibility

Every SVG root uses `role="img"` with `xmlns="http://www.w3.org/2000/svg"` and ships `<title>` and `<desc>` children describing the chart and its formulas; text labels are ≥ 10px on a white background with high-contrast line colors plus distinct dash patterns (solid, dashed, dotted). The four README image embeds above carry descriptive `alt` text for screen readers and for any viewer that cannot render SVG.
