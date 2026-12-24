# Balance charts and enemy-curve tuning guide

Static, offline, GitHub-rendered SVG charts for tuning the level 1–100 enemy progression curve. They combine two sources without mirroring either:

- **Engine tables (live):** each level's lineup comes from `getEncounterWave(level).map(key => makeEnemy(key, level))` in [`src/data/enemies.ts`](../../src/data/enemies.ts), so group HP, group ATK and strongest single ATK always reflect the committed `ENEMY_HP_MULTIPLIERS` / `ENEMY_ATK_MULTIPLIERS` tables and encounter compositions.
- **Playtest measurements (mutable snapshot):** per-level medians and counts in [`playtest/curve-measurements.json`](../../playtest/curve-measurements.json), committed alongside the charts and [`playtest/curve-manifest.json`](../../playtest/curve-manifest.json).

The generator is pure and deterministic: `renderBalanceCharts` formats every coordinate and number through one fixed formatter, uses a seeded random scope for enemy ID generation, reads no clock or network, and renders a provenance footer on every SVG.

## Calibration input vs mutable evidence (physical separation)

- **Frozen tuning input:** [`playtest/curve-calibration.json`](../../playtest/curve-calibration.json) is read by the `playtest/enemy-curve.ts` CLI and by `playtest/enemy-curve.test.ts` (which pins `generateEnemyCurve(calibration)` to the shipped multiplier tables). Tuning parameters in `playtest/enemy-curve.ts` and the retired anchors are likewise frozen calibration constants.
- **Mutable latest evidence:** `playtest/curve-measurements.json` is read by `playtest/balance-charts.ts` and its test (`balance-charts.test.ts`).
- Refreshing evidence (`measure-traces.py` → README/anchors → charts → manifest `--update`) **never edits `curve-calibration.json`**, so regenerating charts and refreshing the manifest cannot silently retune the shipped tables. Retuning the curve edits `curve-calibration.json` (and/or generator parameters) **deliberately, in a reviewed change**, regenerates `src/data/enemies.ts` and updates `src/data/enemies.ts` provenance comments.
- `playtest/evidence-freshness.test.ts` enforces this end to end: it pins `curve-calibration.json` by SHA-256 (`68e860df6136adbfbe9eae29daff65b1a1e001195aa1c89d2b69544278bb7497`), confirms the refreshed `curve-measurements.json` differs from the calibration file, and confirms a modified copy of measurements changes chart output while `generateEnemyCurve(calibration)` still matches the shipped tables. `playtest/enemy-curve.test.ts` independently pins `generateEnemyCurve(calibration)` to `ENEMY_HP_MULTIPLIERS` / `ENEMY_ATK_MULTIPLIERS`.

## Current observed evidence (refreshed 2026-12-24)

The current observed evidence in `playtest/curve-measurements.json` is the **dbb4022 free Decisions replay** (`testedSha` `dbb402214a6b9510671faa2928d72e497ab176a5`, `runDate` `2026-12-24` from trace UTC timestamps, source directory `/home/alex/playtest-dbb4022/free`, decision model `perplexity/pplx-decider-flash-v1.3:free` on OpenRouter Decisions with Perplexity-only routing at $0 spend, seeds `24230001–24230040`): **40 campaigns, 1 win (95% Wilson 0.4–12.9%), median level 45, 1,988 encounters** (`run.encounters`, reconciled with zero failures or truncations). Settings: `maxLevel 100, maxMoves 100, includeBoard true, seeded RNG, normal free drafts, 858ff48 rules` (rules prefix `cb8f0758…`, unchanged from `858ff48`). Full level coverage 1–100 with **n=1 at levels 86–100**: only seed `24230026` reached 86–100 and supplies every observation there. Provenance labels are `["free-decisions", "full-campaign"]`, `stale: false`, and the prior `6140398` baseline record is preserved in `manifest.predecessors` with its data living on in `curve-calibration.json`.

| Build | Wins / campaigns | Median level reached | Win rate (95% Wilson where reported) | Notes |
|---|---:|---:|---:|---|
| `6140398` | 19/40 | 97 | 47.5% (32.9%–62.5%) | Frozen calibration baseline |
| `858ff48` | 0/40 | 44.5 | 0.0% (0.0%–8.8%) | Pre-softening curve |
| `dbb4022` | 1/40 | 45 | 2.5% (0.4%–12.9%) | Current curve (8% midgame ATK softening active) |

**Balance framing (owner decision required):** the stored Decisions batches went **19/40 wins, median L97 (`6140398`) → 0/40 wins, median L44.5 (`858ff48`) → 1/40 wins, median L45 (`dbb4022`)**; the current 95% Wilson win interval is **0.4–12.9% versus 32.9–62.5%** for the `6140398` baseline. ALL results are at the tested model skill (`perplexity/pplx-decider-flash-v1.3:free`) with no assumed human win target. The difficulty increase from the retired curve is not owner-approved balance: it awaits an explicit owner decision. These numbers describe one model's play, not human outcomes. Against `858ff48`, matched-seed reached levels improved on 15 seeds, fell on 23 and tied on 2 (median paired delta −1.5) — descriptive only; seeds do not control Decisions divergence.

**Comparison caveat:** shared seeds, diverging decisions — these comparisons are descriptive, not causal. Wilson intervals describe sampling uncertainty under independent comparable campaigns; survivor mix and conditioning on fight clears also shift across ranges and builds.

In `858ff48` then `dbb4022` order, stage 6–7 deaths were 6/39 on 858ff48, then 7/40 on dbb4022 (`6/39` then `7/40`; 0/37 on `6140398`). In that same `858ff48` then `dbb4022` order, the L41–50 conditional death rate fell from 55.6% to 46.2% and mean bounty shortfall narrowed from 17.0 to 12.4 HP (conditional on 155 and 159 bounty clears respectively). **Open uncertainty for the next tuning review:** at L56–61 mean bounty shortfall was 2.1 HP (`858ff48`) then 29.3 HP (`dbb4022`), with deaths 2/8 on 858ff48 vs 2/10 on dbb4022 (on 8 then 10 entrants). Small samples do not establish that deaths shifted later; this is flagged for the next tuning review. Full conditional-death and recovery detail lives in the replay report `/home/alex/playtest-dbb4022/REPORT.md` (outside the repo).

## Measurement JSON schema and trace format

`measure-traces.py` writes an envelope object (legacy bare arrays of 100 rows are still accepted by `extractCurveRows`, but ingest emits the envelope):

```text
{
  "levels": [ { level, n, wave, n_enemies, baseHp, baseAtk, turns_med, hero_atk_med, hero_maxhp_med,
                hero_mult_med, bounty_pct_med, pdmg_per_turn_med, incoming_per_turn_med, kappa,
                enemy_heal_per_fight_med, enemy_shield_per_fight_med, hero_heal_per_fight_med,
                hero_shield_per_fight_med, shield_expiry_per_fight_med,
                enemy_heal_per_fight_mean, enemy_shield_per_fight_mean,
                hero_heal_per_fight_mean, hero_shield_per_fight_mean,
                shield_expiry_per_fight_mean, avg_atk_old_curve,
                maxSpriteBaseAtk, maxSpriteBaseHp }, ... 100 rows ... ],
  "run": { campaigns, victories, capClears, medianLevel, encounters, perLevelReach: { "1": n, ..., "100": n } },
  "coverageGaps": [ { level, snapshotN, reachN, missingTraces: [traceNumber, ...] } ]
}
```

- Per-level **`n` is snapshot coverage**: the number of campaigns with at least one ingested snapshot at that level. The field name `n` is kept for compatibility (no `snapshot_n` duplicate field); it is **not** terminal reach and **never** a death-rate denominator.
- `run` aggregates **terminal telemetry** from each trace's final `details` line: `campaigns` (trace count), `victories` (cap-100 victories only: `outcome == "victory"` with terminal cap `maxLevel == 100`), `capClears` (lower-cap clears: `outcome == "victory"` with terminal cap `< 100`), `medianLevel` (median of `levelReached`, unchanged), `encounters` (sum of `Object.keys(details.turnsPerLevel).length` across traces — 1,988 on the dbb4022 replay) and `perLevelReach[level]` (count of campaigns whose terminal `levelReached >= level`). Terminal cap comes from `details.maxLevel` (falling back to the last snapshot's `maxLevel`, then 100).
- `coverageGaps` lists every level where snapshot `n` < terminal reach, with the exact `missingTraces` numbers. Snapshot `n > reach` is invalid and fails verification.
- **Unreached tail rows (`n = 0`):** every level with `reach > 0` (equivalently `level <= max(levelReached)`) must have at least one ingested snapshot; an interior or reached level with `reach > 0` and `n = 0` fails ingest. Levels above terminal reach (`reach == 0`) may have zero observations and emit `n=0` rows with zero-valued medians so all 100 level rows remain present; charts omit their observed points as gaps.

**Normalized trace format and adapter:** numbered integer files `<n>.jsonl` (positive integer stems, no duplicates). Each non-empty JSONL line is either `{ "snapshot": ... }` (`level`, `phase`, `hero { hp, maxHp, shield, atk, abilityMult, bountyHealPct }`, `enemies [{ index, hp, shield }]`) or `{ "details": ... }`, matching `HeadlessPlaytestSession.getSnapshot()` and `getTelemetry()` in [`playtest/pi-controller.ts`](../../playtest/pi-controller.ts) / [`playtest/decisions.ts`](../../playtest/decisions.ts) (the adapter writes per-action `details` records and `snapshot` records; the final `details` line must be terminal). The last `details` line must carry `outcome` equal to `"victory"` or `"defeat"` (anything else — `"in_progress"`, `"error"`, etc. — is rejected), integer `levelReached >= 1`, and a `turnsPerLevel` object with **positive** numeric turns for every level that has snapshots (missing, zero or non-numeric turns on an observed level fail ingest — entry-only snapshots at a level with positive telemetry turns are valid and simply produce 0 observed delta/turn). Ingest also fails if the `.jsonl` count differs from `--expected-traces` (default 40) or any level with `reach > 0` has zero snapshot observations. **Capped-trace scoping (AGENTS.md):** traces with terminal cap `< 100` are **rejected on the default full ingest** (`--max-level` 100) unless `--allow-capped` is passed; with `--allow-capped` they ingest with `run.capClears` set and `run.victories` counting only cap-100 clears, and their evidence must verify under a non-current (`partial`) footer status. Failed ingests exit non-zero **before** touching the output path (writes go to `<output>.tmp` and `os.replace` atomically).

**Zero-late-reach and capped refresh workflow (allowed with non-current scope, never replaces calibration):** full-length terminal campaigns that all die below level 100 (such as `858ff48`: 0/40 wins, median level 44.5, or a batch of 40 defeats peaking at level 85) ingest with default flags — the unreached tail above `maxReached` gets `n=0` rows and `perLevelReach` `0`. Set manifest `victories` (may be `0`), `medianLevel` (integer or `.5`, e.g. `44.5`), `nMin` (`0` when tail levels have `n=0`) and `nMax` to match `measurements.run` and row `n`. All-defeat runs with zero L100 reach (`perLevelReach["100"] == 0` and no `capClears`) are allowed **only with an explicit non-current label** (`"partial"`, `"smoke"`, `"incompatible"`, or `historical`/`historical:<sha>`, or stale status) and matching non-current footer — never `current` (`"partial"` also drives a truthful `partial` footer status and excuses documented/undocumented `n < reach` gaps). Capped runs ingested with `--allow-capped` carry `capClears > 0`: `statusFor` then derives non-current `partial` footer status and CLI status even if inherited labels omit `"partial"`, and `verifyEvidence` refuses `current` footers. Verify with `evidence-freshness.ts --update` then `evidence-freshness.ts` (which prints `Evidence fresh (partial)` or `Evidence historical` rather than bare `Evidence fresh:` for non-current status). Such runs describe where those runs ended; they **never** replace the full baseline as calibration — `curve-calibration.json` stays frozen and prior baselines stay under `predecessors`.

## Regeneration and the single evidence refresh recipe

Regenerating charts alone from existing measurements/manifest:

```sh
npx tsx playtest/balance-charts.ts
```

`balance-charts.ts` reads `playtest/curve-measurements.json` for observed overlays, `playtest/curve-manifest.json` (`measurements.testedSha`, `runDate`, `labels`, `stale`) for the SVG provenance footer, and `playtest/curve-calibration.json` `kappa` values passed explicitly as the fourth argument `renderBalanceCharts(measurements, provenance, perLevelReach, frozenKappa)`. It never edits `src/data/`, `playtest/enemy-curve.ts` or `playtest/curve-calibration.json` (it only reads frozen calibration `kappa`).

**Consolidated refresh recipe (in this exact order, committing everything together):**

```sh
# 1. Ingest new numbered traces into MUTABLE evidence (never touches curve-calibration.json)
python3 scripts/measure-traces.py <trace-dir> playtest/curve-measurements.json --expected-traces 40

# 2. Edit playtest/curve-manifest.json measurements provenance fields for the new run:
#    source (trace dir), runDate (YYYY-MM-DD), baseSha, testedSha, decisionModel, seeds, settings,
#    campaigns/victories/medianLevel (must match measurements.run), capClears (when run.capClears is set),
#    sampleSizes, scope, labels (explicit non-current label for zero-L100-reach runs without capClears).
#    When SHA or totals change, ALSO update BEFORE --update (in this step, before charts):
#      - root README.md `current observed evidence` sentence (must name the new 7-char testedSha prefix)
#      - manifest `readmeAnchors` full phrases (must include testedSha 7-char prefix and current totals phrases)
#      - manifest `measurements.encounters` (matching measurements.run.encounters)

# 3. Regenerate the four SVGs with live engine tables, new measurements and manifest provenance footer
#    (footer status comes from shared statusFor: labels, stale, capClears and L100 reach)
npx tsx playtest/balance-charts.ts

# 4. Validate record and update manifest hashes, nMin/nMax, capClears and engine tablesSha256 (refuses engine
#    table or wave-composition drift unless --acknowledge-gameplay-change is passed; validates BEFORE writing)
npx tsx playtest/evidence-freshness.ts --update

# 5. Verify freshness (prints Evidence fresh: only for status current; otherwise Evidence fresh (partial),
#    Evidence historical, or Evidence consistent but stale) and run regression checks
npx tsx playtest/evidence-freshness.ts
npm test
npm run build

# 6. Commit curve-measurements.json, curve-manifest.json, the four regenerated SVGs and README updates together
```

**Walkthrough exercised:** this recipe was exercised end-to-end on **2026-12-24** against `/home/alex/playtest-dbb4022` (numbered traces in `/home/alex/playtest-dbb4022/free`) for tested SHA `dbb402214a6b9510671faa2928d72e497ab176a5`, run date `2026-12-24` — producing the committed dbb4022 measurements (`run.encounters` 1,988), four SVGs with `| current` footers, and manifest with `predecessors` holding the prior `6140398` record. The evidence review re-ingested those **same existing traces** offline (no new campaigns, no gameplay/calibration edits) after fixing boundary shield-expiry accounting and frozen-kappa projection: 10 level incoming medians shifted (L46 4.55 → 2.21 per turn) and L49 orange projection moved from 79.82% to 28.82%. Engine `tablesSha256` formula was extended at that review to cover base HP/ATK as well as multipliers (and subsequently extended to cover all 100 resolved wave lists), so its manifest hash was updated to the new formula's value (engine base stats, waves and multipliers themselves unchanged) and `--update` ran without `--acknowledge-gameplay-change`.

Rules enforced by `evidence-freshness.ts`:

- **Manifest record validation:** `campaigns` positive integer; `victories` non-negative integer `0 <= victories <= campaigns` (zero-victory runs allowed); `medianLevel` any integer or half-level (`.5`) in `1..100` (e.g. `44.5` or `45`); strict `YYYY-MM-DD` calendar `runDate` (rejects `"?"`); 40-hex `baseSha` and `testedSha`; non-empty `seeds` and `scope`; non-empty string `labels` array; integer `nMin >= 0`, integer `nMax >= nMin` with `nMax <= campaigns`; boolean `stale`.
- **Cross-checks and reach integrity:** `manifest.measurements.{campaigns,victories,medianLevel}` must equal `measurements.run` values; every per-level `n` must be a non-negative integer lying in `[nMin, nMax]` with `nMin`/`nMax` equal to observed min/max `n`; `measurements.sha256` must match file bytes. `measurements.run.perLevelReach` must be an object containing **all 100 keys `"1".."100"`** (each a non-negative integer); a missing key fails. At every level **snapshot `n <= reach n`** — violations fail even with a `"partial"` label or `coverageGaps` entry.
- **Engine drift and `--update`:** `engine.tablesSha256` hashes `ENEMY_HP_MULTIPLIERS`, `ENEMY_ATK_MULTIPLIERS`, `ENEMY_DEFS` base HP/ATK per sprite **and all 100 resolved `getEncounterWave(level)` wave lists** (sprite keys joined per level), so base-stat drift (e.g. drifter ATK 10 → 20) and wave-composition swaps (e.g. L1 `drifter` → `rustler`) are detected even when multipliers and other base stats are untouched. When live `engine.tablesSha256` differs from the recorded one, `--update` **refuses** unless `--acknowledge-gameplay-change` is passed. The flag sets `stale = true` and appends `"stale"` to `labels` (regenerate charts with matching provenance before `--update` validation passes). Even with `stale=true` and a `historical`/`stale` label, `verifyEvidence` reports a staleness problem whenever live tables differ from `manifest.engine.tablesSha256`, so drifted tables or waves never yield a clean "Evidence fresh" result.
- **Charts, ratio guards, non-finite scan and truthful footers:** all four committed SVGs must byte-match `renderBalanceCharts(measurements, manifestProvenance, reach, frozenKappa)` (with `provenance` built from manifest `testedSha`, `runDate`, `labels`, `stale`, `capClears` and L100 reach) **and** carry the matching footer. Every chart series omits points whose `n` is 0 or whose computed ratio/coordinate is non-finite or non-positive where required (rendered as line gaps, never non-finite coordinates). Verification scans both generated and committed SVG text and **fails on `"Infinity"`, `"Inf"` or `"NaN"` substrings**. Footer status is derived by one shared `statusFor(manifest)` function used by **both** the chart renderer (`chartProvenanceFooter`) and the freshness CLI: `historical` if a `historical`/`historical:<sha>` label is present; else `stale` if `stale === true` or `"stale"` label; else `partial`, `smoke` or `incompatible` for those labels; else `partial` if `capClears > 0` or L100 reach is `0`; otherwise `current`. Committed footers must end with that derived `| <status></text>` and match the manifest-provenance render — `stale=true`, `capClears > 0`, zero L100 reach or a qualifying label with a `current` footer fails. All-defeat runs with zero L100 reach (and no `capClears`) additionally require an explicit non-current label in `labels`. The verify CLI prints bare `Evidence fresh:` only for `status === 'current'`, otherwise `Evidence fresh (partial)`, `Evidence historical`, or the stale message. `victories` must also be `<= perLevelReach["100"]` (and `run.victories` likewise).
- **Coverage vs reach:** if `measurements.run.perLevelReach` exceeds snapshot `n` at any level (`n < reach`) and the gap is neither listed in `measurements.coverageGaps` nor covered by a `"partial"` label in `manifest.measurements.labels`, verification reports a problem naming the level and counts. Conversely `n > reach` always fails.
- **Predecessors and encounters (optional fields):** `manifest.predecessors` (when present) holds prior provenance records with the same required fields, validated loosely for record shape only (never checksum- or `measurements.run`-cross-checked against the current measurement file). Optional `encounters` on a record must be a non-negative integer and, when both manifest and `measurements.run.encounters` are present, must match.
- **README anchors and tested SHA consistency:** full-phrase anchors in `manifest.readmeAnchors` (currently `"dbb4022"`, `"current observed evidence: the dbb4022 free replay"`, `"median level 45, 1,988 encounters"`, `"docs/balance"`) are checked verbatim in root `README.md`. In addition `manifest.measurements.testedSha` must be 40-hex and its 7-character prefix must appear in the README `current observed evidence` sentence, elsewhere in README, and in at least one `readmeAnchors` entry — refreshing `testedSha` without updating the README evidence sentence and anchors fails.

## Reading the charts

### 1. Enemy ATK vs player ATK

![Enemy ATK — base hit strength, not damage per turn — plotted against player ATK median from level 1 to 100, showing enemy group ATK sum, strongest single enemy ATK and stage finale ticks](enemy-atk-vs-player.svg)

- **Player ATK median** (black solid) is `hero_atk_med` from the measurements; **enemy group ATK sum** (red solid) and **strongest single enemy ATK** (red dashed) come from `makeEnemy`. L28 and L33 are highlighted reference levels; thin grey ticks mark stage finales (every 5th level).
- **Group ATK sum vs skull damage:** summed group ATK drives total ability output (each outlaw's power scales by its own ATK), but enemy **skull hits use the average ATK of living enemies** (`avgAtk` in `src/engine/combat.ts`), not the sum. Summed group ATK is not additive skull damage.

### 2. Enemy HP vs player damage potential

![Log-scale chart of engine enemy group HP versus representative High Noon t2 single-target hit damage and observed median player damage per turn](enemy-hp-vs-player-damage.svg)

- **Enemy group HP** (red solid, left log10 scale) versus the **representative HIGH NOON t2 hit** (blue dashed, `hero_atk_med × hero_mult_med × 1.0`) and **observed median player damage per turn** (`pdmg_per_turn_med`, green dotted). The High Noon series is single-cast potential on one target, whereas the green line is realized damage per turn across whole fights — read the gap between them as charge, targeting and multi-turn uptime overhead, not as a damage-per-turn forecast.

### Glossary of stats

- **ATK (base hit strength) vs damage per turn:** ATK is the base strength of one hit, not damage dealt per turn. Skull-match damage in `calculateSkullHit` (`src/engine/actions.ts`) multiplies ATK by the skull-size multiplier — **×1** for 3 skulls, **×1.45** for 4 skulls, **×1.9** for 5+ skulls — and by the combo multiplier `1 + 0.2 × (combo − 1)` (+0.2 per combo step; e.g. combo 3 → ×1.4). The `2.66` curve constant is `1.9 × 1.4` (a 5-skull × combo-3 skull hit); it is a design constant, **not** the worst legal hit (see [Burst and attrition targets](#burst-and-attrition-design-targets)).
- **`kappa` and kappa-basis scoping:** a measurement row's `kappa` field is `incoming_per_turn_med ÷ avg_atk_old_curve`, where `avg_atk_old_curve` is the **retired-curve** average ATK per enemy at that level. Dividing new-curve replay incoming by the retired denominator inflates row `kappa` (on dbb4022 L49 row `kappa` is `0.8491` vs frozen calibration row `kappa` `0.3066`), so row `kappa` is retained only as a retired-basis comparison field (`manifest.kappaBasis`) and **is never used by chart 3**. Chart 3's projection loads `frozenKappa` explicitly from `playtest/curve-calibration.json` `levels[i].kappa` (passed as the 4th parameter to `renderBalanceCharts`). In `playtest/enemy-curve.ts`, tuning `kappa` comes from the frozen calibration rows averaged over a ±5-level window and clamped to `[0.12, 0.4]` (`kappaSmooth`; generator math unchanged).
- **Incoming proxy definition:** `incoming_per_turn_med` is a **net effective-HP loss proxy**, not pure HP loss and not post-shield damage in the mitigation sense. Between consecutive **in-combat** snapshots of the same level it sums decreases in combined `hp + shield` (`-(Δhp + Δshield)` whenever negative). **Duel-boundary shield expiry is excluded:** on a hero interval whose END snapshot is in a non-combat phase (`bounty_draft`, `power_draft`, etc.) or in the next level, the pure-shield drop `max(0, -Δshield)` is subtracted from the boundary EHP drop with the result floored at zero — so a pure shield drop at unchanged HP counts **0** incoming (the earlier analyzer counted a 50-point expiry over 2 turns as 25 incoming/turn). Expired shield on those boundaries is tracked separately in `shield_expiry_per_fight_med` and `shield_expiry_per_fight_mean` (medians of expiry are often 0 because expiry affects a minority of campaigns per level — at L46 median expiry is 0 while mean expiry is 3.8 — so means and boundary accounting together show the excluded amount). Positive healing within a snapshot interval still nets against damage in that interval (gross gains are tracked separately in `hero_heal_per_fight_*` and `hero_shield_per_fight_*`). **Limits:** this is a snapshot-interval net proxy, so last-action changes after a campaign's final recorded snapshot can be lost — all 40 dbb4022 final encounters end observations at a combat decision, including the sole L100 clear; it also differs from HP-only engine `totalDamageTaken` and CSV `damage`. On the current dbb4022 re-ingest (same traces, new boundary rule), 10 level incoming medians changed (L17 2.93→2.92, L30 3.96→3.88, L41 6.46→5.96, **L46 4.55→2.21**, L47 7.79→7.26, L53 7.07→6.04, L57 12.57→11.13, L58 3.85→2.64, L61 10.93→9.79, L73 10.36→8.47); 29 of the 30 CSV-recorded expiries (`expire > 0`, sum 1,632 HP) occur with positive prior shield at the draft transition. Manifest `incomingProxy` states: *excludes shield expiry at duel boundaries; net proxy; last-action changes can be lost — see limits*.
- **Hero `maxHp` (base durability) vs shield and heal (sustain):** `hero_maxhp_med` is median maximum HP entering the encounter. The curve's threat budget multiplies it by a `1.10` sustain allowance (`pool = hero_maxhp_med * 1.1` — **only in threat**, not in burst or attrition); burst and attrition divide by/use raw `hero_maxhp_med`.
- **`bountyHealPct`:** post-fight bounty heal percent (`computeBountyHeal` in `src/engine/stage.ts`). Base is 15%; Saloon Tonic adds 5 points. Every baseline row has `bounty_pct_med = 15`, so attrition simplifies to `1.35 × 0.15 = 20.25%` of median `maxHp`.

## Burst and attrition design targets

Burst and attrition in `playtest/enemy-curve.ts` are **pre-floor, pre-limiter design targets**, not realized engine invariants. `2.66` is a design constant (5-skull ×1.9 × combo-3 ×1.4), not the worst legal hit:

- `dynamite_t3` captures a 4×4 window dealing **15% ATK per captured skull + 5% ATK per other tile** to each living opponent. With `strength_t3` (`×1.85` next attack), a plausible **8-skull / 8-other** window is `(8×0.15 + 8×0.05) × 1.85 = 1.6 × 1.85 = 2.96× ATK` — already above 2.66. The theoretical 16-skull maximum is `2.4 × 1.85 = 4.44× ATK`.
- At level 100 (boss ATK `36`), those blasts deal **≈107** and **≈160** damage respectively against a **450** median hero pool — **≈23.7%** and **≈35.5%**, not a guaranteed ≤25% worst case.
- The burst term scales the cap to the **median** hero pool (`0.25 × hero_maxhp_med`). It is median-scoped: it makes no promise for an under-invested 300-HP pool (where ≈107–160 is ≈36–53%), and per-enemy `Math.round`, three-decimal multipliers and pre-floor placement further relax any exact realized bound.
- The attrition term targets `1.35 × bounty heal` per fight (`= 20.25%` of median HP at 15% bounty), but the retired ATK floor, six-pass step limiter and `u` ramp can all push realized targets above it (see L100 below).

## Control law: pipeline, worked examples and knobs

Exact ATK pipeline per level (`playtest/enemy-curve.ts`):

1. `rawTarget = min(threat, burst, attr)` where `T = (8 + 0.045 × l) × (boss ? 1.18 : 1)`, `threat = phi × pool / (T × kappa)`, `burst = (0.25 × maxHp / 2.66 / maxSpriteBaseAtk) × avgBaseAtk`, `attr = (1.35 × maxHp × bountyPct/100) / (T × kappa)`.
2. **Pre-limiter retired floor:** `targetRatio = round3(max(retiredAtk(l), rawTarget / avgBaseAtk))`. The floor applies **before** the limiter, so a retired value above the attrition cap overrides that cap.
3. **Six-pass step limiter:** `stepLimit(targetRatio, 0.9, 1.12, 6)` — forward and backward clamps each pass propagate values across neighboring levels.
4. **Ramp blend:** `u(l) = 0` for `l <= 20`, `(l - 20)/25` for `20 < l < 45`, `1` for `l >= 45`; pre-softening `atkMult = round3(oldAtk + u × (limitedRatio − oldAtk))`.
5. **Midgame ATK softening (post-pipeline):** `atkMult' = round3(atkMult × (1 − r(l)))` with `r(l) = 0` for `l ≤ 35` and `l ≥ 61`, linear `0 → 8%` on `36–40`, flat `8%` on `41–55`, and linear `8% → 0%` on `56–60` (`MIDGAME` constants in `playtest/enemy-curve.ts`). This band was adopted from the `858ff48` free Decisions replay (**0/40 wins**, median level 44.5, **15/27** entrants dying at L41–50 — a concentration associated with attrition, with a 17.0 HP mean bounty shortfall conditional on 155 bounty clears and 4/15 fatalities crossing the prior report's one-third-max-HP resolution threshold; see the offline report at `/home/alex/playtest-858ff48/offline/REPORT.md`). Levels 1–35 and 62–100 multipliers (and `r(61)` itself) are unchanged, and HP is untouched.
6. **Engine rounding:** `makeEnemy` applies `Math.round(spriteBaseAtk × atkMult)` per outlaw.

Worked examples:

- **L33 (non-boss, `u = 0.52`):** `T = 9.485`, `kappaSmooth ≈ 0.2481`, `maxHp = 270`, `phi = 0.364`. Threat budget incoming is `0.364 × 270 × 1.1 ≈ 108.1` per fight; attrition budget is `1.35 × 270 × 0.15 = 54.675` (attr ratio ≈1.743 vs burst ratio ≈1.813 vs threat ratio ≈3.44). Attrition wins the raw `min`; after floor/limiter and `u = 0.52` blend, shipped ATK mult is **1.281** (group ATK **52**). Raising `phi` cannot tighten L33 while threat stays above attrition.
- **L55 (boss, `u = 1`):** raw attrition ratio is ≈1.35, yet pre-softening ratio is **1.569** — raised by the step limiter's backward lower bound from pre-softening L56 (`1.757 / 1.12 = 1.56875`). After the 8% midgame softening, shipped L55 ATK mult is **1.443** (`round3(1.569 × 0.92)`). Local `Math.min` binding alone does not determine the final value once the limiter and softening run.
- **L100 (boss, `u = 1`):** attrition budget is `1.35 × 450 × 0.15 = 91.125` (raw attr ratio ≈1.685), but retired ATK floor **2.0** overrides it before limiting. With `kappaSmooth ≈ 0.23917` and boss `T = 14.75`, floor average ATK `46/3 × 2.0 = 30.667` implies **≈108.2** incoming per fight — about **18.7% above** the raw attrition budget. Boss ATK group sum is 92 (boss ATK 36).

| Knob | Location / formula | What it actually does |
|---|---|---|
| `phi` (threat share) | `phi = (0.1 + 0.8 × l/100) × (boss ? 1.15 : 1)` | Ineffective for **tightening** stage 6+ output while attrition or burst binds the raw `min` (raising `phi` only raises the non-selected `threat` term). Lowering `phi` loosens only once threat falls below the other terms; early changes can still propagate through the 6-pass limiter. |
| `u` ramp timing | `l <= 20 ? 0 : min(1, (l - 20)/25)` | Blends from retired ATK into the limited ratio between levels 21 and 45 (`u = 0` through L20, full weight from L45). Shifts when computed targets phase in, but does not move retired-floored levels (`limitedRatio` at retired). |
| `MIDGAME` softening | `startLevel 35`, `fullLevel 41`, `holdUntilLevel 55`, `endLevel 61`, `maxReduction 0.08` | Post-pipeline multiplier cut `round3(atkMult × (1 − r))` over levels 36–60 (band 36–61 with `r(61) = 0`); applied after limiter and ramp so pre-floor limiter bounds stay intact, leaving L≤35 and L≥61 values unchanged. |
| `T` target fight length | `T = (8 + 0.045 × l) × (boss ? 1.18 : 1)` | Higher `T` raises the HP target (`pdmgSmooth × T − enemyHealMean`) and lowers allowed per-turn ATK in `threat`/`attr` (per-fight budgets stay fixed in their formulas). Boss `×1.18` makes finales spongier per unit of time while scaling HP up. |
| Retired ATK floor | `max(retiredAtk, min(...))` before limiter | Prevents raw targets from cutting below retired ATK at that pre-limiter step, and can override the attrition cap (L100). Not a post-limiter/post-rounding guarantee. |
| Burst / attrition constants | `0.25`, `2.66`, `1.35` | Pre-floor/pre-limiter design targets only (see above). Changing them reshapes `rawTarget` where that term wins `min`, subject to floor and limiter. |
| `kappa` smoothing/clamp | ±5-level mean, clamp `[0.12, 0.4]` | Converts ATK to per-turn damage proxy using historical baseline kappa; clamp inactive on current rows. |
| HP target controls | `T`, running `pdmgSmooth` peak, non-boss `[0.88, 1.20]`, boss `0.9×` floor, boss HP step-limiter exemption | Non-boss HP is clamped step-to-step; boss HP is exempt from the HP step limiter (`hp > prevHp` enforced in tests) and floored at `0.9×` retired group HP (`playtest/difficulty.test.ts` tests all 18 finales within `[0.9×, 1.6×]`). ATK is not boss-step-exempt (its floor is pre-limiter by design). |

## Pressure panel: definitions and explicit assumptions

![Estimated turns to clear on the left axis and observed versus frozen-kappa projected hero HP pool at risk estimates on the right axis, with L28 and L33 markers](pressure-turns-risk.svg)

1. **Estimated turns to clear** (black line, left axis) = `group HP ÷ max(pdmg_per_turn_med, 1)`. Uses live engine group HP and observed median damage per turn (floored at 1), not measured `turns_med`. Levels with `n = 0` or non-positive/non-finite `pdmg_per_turn_med` are omitted as gaps, and the two shares below are omitted wherever turns or `hero_maxhp_med` are missing or non-positive.
2. **Observed at-risk share (net effective-HP proxy — estimate)** (green, right axis, %) = `incoming_per_turn_med × turns ÷ hero_maxhp_med × 100` — multiplies the observed net effective-HP loss proxy per turn (which excludes boundary shield expiry) by estimated turns to clear. It is an **estimate**, not a measurement of HP lost per fight: it assumes the per-turn net proxy rate stays unchanged as fight length changes.
3. **Projected at-risk share (frozen-baseline kappa x current avg ATK) — estimate** (orange dashed, right axis, %) = `frozenKappa[level] × (current group ATK sum ÷ n_enemies) × turns ÷ hero_maxhp_med × 100`. `frozenKappa` is loaded explicitly from frozen `playtest/curve-calibration.json` `kappa` values and passed to `renderBalanceCharts(..., frozenKappa)` — **not** from mutable measurement row `kappa` (which is on the retired ATK denominator). This is a baseline modeling projection, not a measurement, and is valid as a projection only insofar as frozen baseline kappa transfers to the current curve. Both shares divide by base `hero_maxhp_med` alone (no sustain or 1.10 pool factor) on a right y axis scaled to the finite risk estimates: `axisMax` is the smallest multiple of 20 `>= max(100, ceil(maxEstimate))`, so estimates ≤100% keep the 0–100% axis while larger future estimates expand the axis and render inside plot bounds (never non-finite coordinates).

Both per-fight at-risk quantities (green and orange) model encounter time via the estimated turns to clear `turns` from item 1 rather than measured fight durations — each multiplies a per-turn rate by that modeled encounter length. Their source damage and incoming inputs (`pdmg_per_turn_med`, player damage per turn, used to form `turns` for both shares, and `incoming_per_turn_med`, the net effective-HP loss proxy per turn driving green) are **current-replay statistics** taken from the current `playtest/curve-measurements.json` rows (the dbb4022 replay); orange replaces current incoming per turn with frozen calibration kappa times current live-engine average ATK.

**Worked L49 comparison (current dbb4022 evidence, `n = 17`):** live engine group HP is `683` and `pdmg_per_turn_med` is `54.31`, so estimated turns to clear = **12.58** (`12.57595`), versus **10** measured median turns (`turns_med`, 10 median swaps). `hero_maxhp_med` is `330` and group ATK sum is `74` (avg `74/3`).
- **Green observed proxy:** unchanged by the L46-style expiry shift at L49 (`incoming_per_turn_med` stays `10.0`): `10.0 × 12.57595 ÷ 330 × 100` = **38.11%** estimate (uses 12.58 estimated turns, not 10 median turns).
- **Orange frozen-kappa projection:** frozen L49 calibration `kappa` is **`0.3066`** (versus replay row `kappa` `0.8491`), giving `0.3066 × (74/3) × 12.57595 ÷ 330 × 100` = **28.82% (≈28.8%)**. The pre-fix chart used replay row `kappa` `0.8491` here and produced **79.82% (≈79.8%)** — applying new-curve ATK through replay incoming and multiplying by current ATK again (double-applied ATK basis).
- **Actual per-encounter metric (separate verified observation):** in `/home/alex/playtest-dbb4022/free/dbb4022.csv`, L49 median actual HP damage / max HP cap (`damage ÷ cap` per encounter, engine HP-only damage) is **42.78%** (`42.7778%`, over `n = 17` entrants). That is a **different verified metric** from both at-risk proxies above: it measures realized HP damage per encounter relative to max HP cap directly rather than net EHP loss per turn × estimated turns (or frozen kappa × current avg ATK × estimated turns), and it includes no extrapolation of fight length.

**No-causal caveat and low-n labels:** all cross-build and cross-curve comparisons remain descriptive, not causal (shared seeds, diverging decisions; survivor mix and conditioning on snapshot presence change with level). Both chart 3 at-risk series are labeled as estimates, and charts 1–3 (all charts with observed measurement overlays) carry the footer note `levels with 0<n<5 rest on 1-4 campaigns` above the provenance footer; chart 4 has its own coverage/`n=1` header note. Chart 2's High Noon legend shows the formula only; its screenshot check lives in `<desc>` and below.

**Representative High Noon hit (chart 2, blue dashed)** = `hero_atk_med × hero_mult_med × 1.0` (`high_noon_t2`, `hitFraction: 1.0`, `max: 10` charge, finisher +50% below 50% HP). Screenshot check: at `ATK = 60` and `abilityMult = 2.25`, normal hit = `60 × 2.25 = 135`, finisher = `202.5` (`×1.5`). Plotted line is the non-finisher hit; it requires full charge and excludes skull hits and other powers.

## Sample sizes, coverage vs reach, and bias

![Grey bars of snapshot sample coverage n from 40 declining to 1 with a blue dashed terminal reach line from run.perLevelReach overlaid with median hero max HP rising across levels](reach-sample-bias.svg)

- **Snapshot coverage `n` vs terminal reach (`run.perLevelReach`):** in the current observed evidence (`dbb4022` free replay, 40 campaigns, median level 45, 1 win), ingested snapshot `n` is **40 through level 28** (hence also n=40 through level 24), then declines to **39 at L29, 28 at L40, 26 at L41, 15 at L50, 10 at L56, 5 at L73, 2 at L83–85 and n=1 at levels 86–100**. Exact contiguous sample-size cutoffs recomputed from the data are recorded in `manifest.measurements.sampleSizes`: `n=40` L1–28, `39` L29, `38` L30–32, `37` L33, `35` L34, `34` L35, `33` L36–37, `31` L38–39, `28` L40, `26` L41, `24` L42–43, `22` L44, `21` L45, `19` L46, `18` L47–48, `17` L49, `15` L50, `14` L51–52, `12` L53, `11` L54–55, `10` L56–57, `9` L58, `8` L59–63, `6` L64–72, `5` L73–78, `4` L79, `3` L80–82, `2` L83–85, `1` L86–100 (levels with `0 < n < 5` are L79 `n=4`, L80–82 `n=3` and L83–85 `n=2`, with L86–100 at `n=1` — the footer note `levels with 0<n<5 rest on 1-4 campaigns` explicitly excludes `n=0` unreached rows). Here `run.perLevelReach` (terminal `levelReached >= level` count) **equals** snapshot `n` at every level from 1 to 100 and `coverageGaps` is empty, because every reached level recorded a snapshot. On chart 4 (`reach-sample-bias.svg`), grey bars show snapshot `n` and the blue dashed line shows `run.perLevelReach` on the same left count axis so reach and snapshot observations are visually distinct series even when equal; medians use snapshot `n`, never reach.
- **n=1 note:** levels 86–100 have **n=1** — a single campaign, seed `24230026` (the sole level-100 victory in this batch). Every median at levels 86–100 describes that one run's build and luck; snapshot `n` equals reach there, but reach of 1 is itself tiny. Earlier coverage declines have their own survivor mix (e.g. 2 campaigns reached level 83, 10 entered L56).
- **Historical L1–8 pilot gap (`6140398` predecessor/calibration only):** the frozen `curve-calibration.json` baseline (`6140398`) had snapshot `n` 39 at L1–8 versus terminal reach 40 because campaign 1 resumed a pilot (`1.checkpoint`/`1.pre` excluded from ingest); its eight `coverageGaps` entries live in `curve-calibration.json` and its provenance record is retained under `manifest.predecessors`. That pilot gap does **not** apply to the current dbb4022 measurements.
- **Never use `n` as a death-rate denominator:** `n` counts campaigns with an ingested snapshot at a level. For reach-conditioned death rates, divide level-`L` deaths from terminal outcomes by `run.perLevelReach[L]` (campaigns that reached level `L` per terminal telemetry), keeping failed/interrupted requests out of death counts and reporting reaching vs clearing a level separately.
- **Survivor bias:** every median (`hero_atk_med`, `hero_maxhp_med`, `pdmg_per_turn_med`, `incoming_per_turn_med`, etc.) is conditioned on campaigns with an ingested snapshot at that level (snapshot `n`). As coverage falls from 40 to 1, high-level medians over-represent stronger surviving builds — at n=1 they are a single run, not a typical new-run outcome.

## Spotting cliffs

- **Consecutive-level group-stat step ratios:** `groupStat(l) / groupStat(l − 1)` on charts 1–2. Enforced realized bounds in `playtest/difficulty.test.ts`: non-boss group HP `×[0.87, 1.21]`; boss levels are exempt from HP step limiting (`hp > prevHp`, cadence) and additionally bounded `≤ 1.6×` retired group HP and `≥ 0.9×` retired group HP across all 18 finales; group ATK `×[0.84, 1.19]` from L21 up (L1–20 equal retired ATK multipliers). Wave-composition swaps (e.g. L28/L33 or boss substitutions) can still cause local steps. The L19→20 HP step is a local `+47.3%` (`300→442`, vs old `367→491` `+33.8%`), but other boss steps improved (`L29→30 +43.5%` vs old `+59.2%`; `L34→35 +26.3%` vs old `+53.7%`), so L20's spike is local pacing rather than a global regression.
- **Sudden at-risk-share or turns-to-clear jumps:** check whether `group HP`, `pdmg_per_turn_med`, `group ATK` or `kappa` drove it, keeping historical-kappa projection caveats in mind.

## Retuning HP vs ATK (deliberate reviewed retune only)

Multipliers live in `src/data/enemies.ts` and are generated, not hand-edited. A retune deliberately updates `playtest/curve-calibration.json` (only if replacing the calibration measurement set — evidence refreshes never do) and/or parameters in `playtest/enemy-curve.ts`, then runs `npx tsx playtest/enemy-curve.ts` (which reads `curve-calibration.json`) and pastes the printed arrays into `src/data/enemies.ts`. Run `npm test`, `npm run build` and `npm run smoke`, then run prescribed model-driven Pi playtests per `AGENTS.md` to validate at target skill before claiming balance. Never repin `curve-calibration.json` just to make an evidence refresh pass.

## Evidence limits and unrecorded replays

- **What byte comparison and hashes prove:** `balance-charts.test.ts` pins deterministic regeneration and byte equality between committed SVGs and `renderBalanceCharts(curve-measurements, manifest provenance)`; `evidence-freshness.ts` pins manifest↔measurement consistency, footers, README anchors and engine-table staleness labeling.
- **What they cannot prove (unrecorded-replay limit):** hashes and byte comparison check only committed artifacts' internal consistency. They cannot prove a trace set was genuinely played by the named model/SHA, and runs that were never ingested or committed (unrecorded external replays, pilot side-artifacts) are invisible to them. Every manifest must name its trace source directory (`measurements.source`) and tested SHA (`testedSha`); unrecorded external runs stay outside verified evidence until ingested with full provenance.
- **Stale flag and non-current status behavior:** with `measurements.stale = true` (and `statusFor` status `stale`) and consistent hashes/charts, the CLI reports `Evidence consistent but stale (measurements.stale=true)` rather than `Evidence fresh`; with `historical` status it prints `Evidence historical`; with `partial`/`smoke`/`incompatible` status (from labels, `capClears > 0` or zero L100 reach) it prints `Evidence fresh (<status>)`. Bare `Evidence fresh:` is printed only when `statusFor` is `current`. With drifted engine tables, base stats or wave lists (`engine.tablesSha256` mismatch), `verifyEvidence` always returns a staleness problem.

## Incoming per-fight diagnostic (reproducing the ×1.6–2.4 figures)

The `REVISION_REPORT.md` incoming-per-fight figures (including the ×1.6–2.4 increases at L33 and L35: L33 29 → 70 = 2.41×, L35 45 → 74 = 1.64×; also L40 51 → 87, L60 73 → 118; smaller at L26 35 → 40 and L100 99 → 120) are reproducible from the committed headless heuristic runner [`playtest/diagnostics/incoming-per-level.ts`](../../playtest/diagnostics/incoming-per-level.ts):

```sh
# New-curve side: run in this checkout
npx tsx playtest/diagnostics/incoming-per-level.ts 777001 50

# Base side: run the same command from a checkout at commit 6140398 (with node_modules available)
# Optional comparison: save base output to base.json, then in this checkout run:
npx tsx playtest/diagnostics/incoming-per-level.ts 777001 50 --base-json base.json
```

It plays full-100-level heuristic campaigns (`seedCampaign(seed, r)`, `HeadlessPlaytestSession`, `onCombatEffect` accumulation per encounter) and prints JSON `{ seed, runs, wins, deaths, perLevel: { level: { incoming_med, shield_med, heal_med, samples } } }` (`deaths` maps death level → count; `--base-json` adds `ratios` of new/base `incoming_med` for matching levels). `incoming_med` is per-fight HP lost plus absorbed hero damage from engine damage events, which differs slightly from snapshot-interval net EHP deltas.

## Accessibility

Every SVG root uses `role="img"` with `xmlns="http://www.w3.org/2000/svg"` and ships `<title>` and `<desc>` children describing the chart and its formulas, a 10px provenance footer line (`Observed overlays: ... | tested ... | run ... | <status>`) whose `<status>` is derived by shared `statusFor` from manifest `stale`, `labels`, `capClears` and L100 reach, and on charts 1–3 a separate 10px `levels with 0<n<5 rest on 1-4 campaigns` note line above the footer. All text labels are ≥ 10px on a white background with high-contrast line colors and distinct dash patterns. The README image embeds carry descriptive `alt` text.
