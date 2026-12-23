# Historical ability redesign assumptions for #28 and #29

The catalogs, mechanics, v3 save format and results below describe the historical #28 and #29 revisions. The [main README](../README.md#shared-powers) documents the 42-card catalog and [v4 checkpoints](../README.md#resuming-a-run).

This document records the decisions and starting tuning hypotheses for the four-role, three-slot, gold-reroll redesign (#28) and the playtest follow-up simplification (#29). Economy and scoring rules come from #28 milestones 6 and 7; catalog and blast simplifications come from post-#28 playtest feedback in #29.

All combat numbers and prices below are **configurable starting hypotheses**, not validated balance targets. Heuristic batch runs and paired diagnostics are CI/design diagnostics, not model-driven Pi playtests.

## Scope

- No shop is built. Gold is a run wallet spent only to reroll power-draft offers.
- No new board tile is added (no diamond tile) and bounties cannot be rerolled.
- The board keeps six tile types: `skull`, `dynamite`, `gold`, `star`, `tonic`, `cactus`.
- The shared hero/enemy catalog stays single-source: **12 core cards**, one per colour per tier.

## Playtest follow-up (#29): what changed and why

Playtest feedback on #28 found the 76-card pool too complicated, noted that first-cast boosts (from unmerged #26) and unrequested colour support were still present, asked for Dynamite to deal 3 damage per captured skull and 1 per other captured tile with ordinary capture behaviour, and flagged that Blue tonic cards still used shotgun names and artwork.

- **Removed:** all first-cast stat boosts (`PowerBoost`, `boostedCards`, provisional HP, boost-only `defense`), all directional colour support (`PowerSupport`, `powerBonuses`, `enemyPowerBonuses`, stage/team support resets), all hybrid variants and all Gold/Cactus blast-focus variants.
- **Preserved without retuning:** Purple Strength/Repeat/Bleed/Weak values, Blue shield/Guard values, Green healing percentages, charge costs, 60/30/10% tier odds, three distinct-colour offers, three slots (one per colour), 20% pick heal, Keep (+35% HP, +3 ATK from level 15), bounties, gold income/cap, reroll prices and enemy waves/scaling.
- **Blue rename and art:** `sawed_off` → `tonic_shield` (**Tonic Shield**), `buckshot` → `barrier_tonic` (**Barrier Tonic**), `gatling_volley` → `bulwark_tonic` (**Bulwark Tonic**), with new shield/tonic WebP artwork.
- **Enemy tier mapping:** each previous loadout maps to the same base card and tier. Canyon Brute retains Tier II Blue for levels 21–60 (Buckshot → Barrier Tonic). Variant removal changes effects even at the same tier. For example, the early Hunter gains actual shielding where Sawed Off's Purple support variant provided support.

## Colors and slots

- Four ability colors map to the four non-skull, non-gold tiles:
  - **Red (`dynamite`)** — skull-focused area capture damage.
  - **Blue (`tonic`)** — prevention (shield plus next-hit Guard).
  - **Green (`cactus`)** — healing.
  - **Purple (`star`)** — status effects (Strength, Repeat, Bleed and Weak).
- `gold` is run currency. Matching `gold` tiles never charges a power.
- `MAX_HERO_POWERS` is 3, with at most one equipped card per ability color.
- Unowned colors do not charge the player (or grant fallback effects).
- Starter: Red Tier I `firecracker` (7 `dynamite` gems, most-skull 2×2 blast).
- Draft rewards: taking a card heals 20% of max HP; Keep requires a full three-card tray and grants +3 permanent ATK and 35% max-HP healing. With one starter and drafts at levels 5 and 10, Keep first becomes available after level 15.

## Gold economy

- Income: +1 gold per player-cleared `gold` tile, including match cascades and player Red-blast captures.
- Enemy-cleared or enemy-captured `gold` tiles grant 0 gold.
- Gold income from tiles is capped at **25 per encounter** (`goldEarnedThisEncounter` resets on encounter entry).
- Reroll prices within a power draft escalate **30 → 50 → 70 → 90**, then stay at **90**. The reroll counter resets each time a new power draft opens.
- Rerolls are atomic and synchronous: validate phase, affordability and a changed valid offer set; then debit gold, increment the draft reroll counter, store the exact new offers and write the checkpoint together. Double input or reload cannot duplicate a roll or charge for an unchanged/invalid draft.
- Checkpoints persist the exact pending offers, wallet, encounter gold counter and draft reroll counter.

## Offer filtering

Each power screen offers **three unowned cards of three distinct colors**, rolling tier independently per offer at 60% / 30% / 10% before picking a card.

- Structural exclusions: already-equipped card IDs, duplicate IDs or colors on the same screen, and cards with no legal slot (`legalPowerSlots`: matching colour slot, next open slot, or any slot on a full tray).
- After the tier draw, unavailable tiers fall back to the remaining tiers in ascending order. Ownership and the previous screen determine the effective odds. If Firecracker is equipped, a Red offer is 90% Tier II and 10% Tier III on the first screen. If that screen offered Dynamite Toss, a rerolled Red is guaranteed Fan Hammer, conditional on Red appearing (three of four colours are drawn).
- Rerolls exclude only the immediately preceding offer IDs. At most one ID per colour is equipped and one is excluded by that screen, so at least one legal card remains. The defensive fallback that relaxes prior exclusions has no effect on valid screens. A further reroll can discard a Tier III offer. The selective policy buys one reroll when it can afford the price and no Tier III card is visible.

## Historical release compatibility (v3)

Checkpoints use **schema v3** plus the current `gameVersion`. Schema v2 checkpoints (which stored boosts and colour support), older schemas, unversioned saves and different releases start fresh at level 1. BEST and completed scores survive release changes, with unknown provenance for unversioned records.

## Historical #29 catalog (12 shared cards)

Each of the four colors has exactly three cards (Tier I, Tier II, Tier III). There are no support, boost, hybrid or focus variants.

## Four roles — starting tuning hypotheses

Direct amounts scale through `powerAmount(base, caster.abilityMult)` and round once per target.

### Red (`dynamite`) — skull-focused capture damage

- Every Red card picks the `size × size` window with the **most skulls**, scanning row-major with a strict `>` improvement check (stable top-left tie-break, including all-zero ties on boards with no skulls).
- Damage per living opponent before modifiers = **`3 × captured skulls + 1 × captured other tiles`**, scaled by `caster.abilityMult` and rounded once per opponent.
- Captured tiles act like an ordinary clear for the **active side**:
  - Eligible colours (`dynamite`, `tonic`, `cactus`, `star`) charge equipped cards once via `chargeMatchedCards`. Each ready card fires once per pass and leaves the pass's pending list before executing, so Red self-charge is bounded to one cast per pass; powers newly readied by captures fire in the next pass.
  - Player-captured `gold` tiles pay the wallet once through `awardGoldForPlayerTiles` (25/encounter cap).
- Captures grant **no bonus skull attack**, **no duplicate credit per opponent** and **no extra turns**. Refill cascades resolve through the normal `NEW_MATCHES → CLEAR` turn loop.
- Tier I `firecracker` (cost 7): 2×2 blast (4–12 base per opponent).
- Tier II `dynamite_toss` (cost 11): 3×3 blast (9–27 base per opponent).
- Tier III `fan_hammer` (cost 16): 4×4 blast (16–48 base per opponent).

### Blue (`tonic`) — prevention

- Grants a shield pool for the encounter plus **Guard** (damage reduction on the next incoming hit). Guard applies before shield; the hit consumes Guard even if fully absorbed.
- Recasting Guard takes the maximum active fraction rather than multiplying, and both shield and Guard reset on encounter entry.
- Tier I `tonic_shield` (cost 7): **18** shield and **50%** Guard on the next hit.
- Tier II `barrier_tonic` (cost 11): **35** shield and **60%** Guard on the next hit.
- Tier III `bulwark_tonic` (cost 15): **60** shield and **70%** Guard on the next hit.

### Green (`cactus`) — healing

- Healing only; shield belongs to Blue.
- Tier I `dust_cloak` (cost 6): heal **12%** max HP.
- Tier II `cover` (cost 10): heal **22%** max HP.
- Tier III `ironclad_grit` (cost 14): heal **38%** max HP.

### Purple (`star`) — status effects

- Tier I `spur_jab` (cost 7): **Strength** on the caster, **+8** damage on the next damage-dealing attack, consumed once.
- Tier II `quickdraw` (cost 10): **Repeat** on the caster; the next damage-dealing attack deals its damage twice. Repeat duplicates damage only — never charge, extra turns, healing, shields, blasts or statuses — and never recursively triggers another status or repeat.
- Tier III `desperado` (cost 15): applies **Bleed** and **Weak** to the focused opponent.
  - **Bleed**: +**5** damage on each of the next **3** attacks received by the target.
  - **Weak**: −**5** outgoing damage for the next **2** turns of the target's side (decremented when that side's turn settles).

## Ability diagnostics

To reproduce the historical results, run `node --import tsx playtest/redesign-diagnostics.ts` on the corresponding tested revision with Node 22. The command on the current tree uses the current catalog and rules. An optional final argument selects `solo`, `pack`, `progression` or `economy`. The CLI prints the direct-card table followed by JSON records. These are heuristic experiments. No Pi campaigns contributed to these results. The separate `npm run smoke` command runs unseeded 25- and 100-campaign CI checks at cap 15.

### What counts as useful HP

- `scoreAbility` models a fresh cast, one ordinary outgoing hit and one incoming hit. The direct-card table assumes an 18-damage skull hit, 16 incoming damage, 180 max HP with 35% missing, 80 HP per opponent and no pre-existing bonuses or defenses. Pack damage weights a full blast by 2.5 targets. Guard applies before shield. Prevention compares HP lost with and without mitigation, capped at the HP available for that hit. Each Blue card can prevent only 16 here. Desperado gets one Bleed and one Weak opportunity. Red blasts assume a configurable `blastSkullFraction` (default **1/3** of captured tiles are skulls in a most-skull window — a starting hypothesis, not a measured constant). Further turns, board changes and capture-charge tempo fall outside this one-cast estimate.
- Realized totals include player cards only. Enemy records use caster ID, then card ID. For damage, apply defenses throughout and credit the direct hit, Strength and Bleed in that order. A skull contributes only the incremental bonus. Repeat owns its separate hit. For prevention, hold offense fixed and add Weak, Guard and shield in order, computing the difference in HP lost at each step. This handles rounding and lethal caps. Physical absorption can exceed the HP saved. A used Weak expiring naturally adds no unused expiry. Repeat counts as unused immediately if every target dies to the initial damage. A repeat hit on any blast target consumes the effect once for the entire attack.
- Charge, healing and direct damage belong to the casting card. The tracker follows statuses by recipient and trigger back to the caster, including an ally triggering Bleed. Batch useful HP per ten swaps is ten times total player card damage, prevention and healing divided by total player swaps.

### Pairing and interpretation

The seed is 28028 with 100 campaign indices per row and a limit of 240 player swaps per encounter. Campaign, encounter and source independently key board, blast, enemy AI, enemy ID, bounty, power offer and random policy streams. Extra rerolls cannot shift the next encounter or campaign. Different actions can still consume different numbers of board draws within a fight.

Lethal-first attacks the lowest combined HP and shield, prioritizing finishing hits and Red charge. Survival-first targets threat from attack and charge, chains extra turns, seeks defensive casts and denies enemy power matches. They use separate combat selectors with distinct reward preferences. Neither reads the diagnostic score. The economy comparison uses Generalist throughout.

A pair contributes to a clear comparison only if both arms have a known outcome at that endpoint. A clear requires winning the requested encounter, including a confirmed advance beyond an intermediate endpoint. Invalid choices, stalls and turn limits are separate from deaths. The CLI reports discordant pairs, two-sided exact McNemar p-values and conservative 95% intervals for percentage point differences. With no complete pairs the estimate is null. Comparisons are exploratory with no adjustment across matchups.

### Matched before/after campaign diagnostics (#28 vs #29)

Both arms use seed **28028**, **100 campaigns** per reroll strategy (`never`, `once`, `always`, `selective`) capped at level **25** with a 240-swap turn limit. In the historical tables below, “before” is `e193bc3` (#28, 76 cards) and “after” is `fe1e6d4` (the initial #29 ruleset with the lower-tier Canyon Brute). See the corrected comparison below for the Barrier Tonic restoration. Tier III fractions use actual card selections, excluding Keep and the starter. The earlier unique-ID counts happened to agree with the actual selections in these rows.

#### Campaign clears, charge and reroll economy (seed 28028, 100 campaigns/arm, cap 25)

| Reroll policy | Arm | Clear Lv 15 | Clear Lv 25 | Mean lv | Hero casts (/run) | Gems spent | Useful HP / 10 swaps | Avg gold earned / capped | Tier III picks | Lv 25 diff vs never, pp (95% CI) | Exact p |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| never | #28 before | 87 | 69 | 22.34 | 7,304 (73.0) | 62,541 | 68.99 | 302.88 / 15.67 | 83/314 (26.4%) | reference | 1 |
| never | #29 after | 98 | 95 | 24.70 | 14,227 (142.3) | 121,928 | 61.29 | 420.80 / 66.00 | 77/378 (20.4%) | reference | 1 |
| once | #28 before | 76 | 58 | 21.18 | 6,620 (66.2) | 55,608 | 67.32 | 282.62 / 12.20 | 76/297 (25.6%) | −11 [−29.18, +8.06] | .117 |
| once | #29 after | 97 | 94 | 24.61 | 12,821 (128.2) | 117,569 | 59.37 | 421.47 / 67.26 | 175/389 (45.0%) | −1 [−12.27, +10.38] | 1 |
| always | #28 before | 79 | 61 | 21.48 | 6,699 (67.0) | 56,731 | 65.22 | 289.63 / 13.85 | 86/306 (28.1%) | −8 [−26.25, +10.90] | .268 |
| always | #29 after | 100 | 94 | 24.78 | 13,770 (137.7) | 122,694 | 61.07 | 422.21 / 69.22 | 123/384 (32.0%) | −1 [−11.39, +9.51] | 1 |
| selective | #28 before | 83 | 59 | 21.48 | 6,346 (63.5) | 55,536 | 67.92 | 285.45 / 12.03 | 122/311 (39.2%) | −10 [−27.38, +8.19] | .133 |
| selective | #29 after | 98 | 96 | 24.74 | 12,723 (127.2) | 119,297 | 59.67 | 427.45 / 66.31 | 203/389 (52.2%) | +1 [−9.51, +11.39] | 1 |

#### Isolated Lv 15 pack boss picks (100 pairs per cell)

| Policy | Pick A vs Pick B | #28 clears A / B | #29 clears A / B | #29 diff, pp (95% CI) | #29 casts A / B | Exact p |
|---|---|---:|---:|---:|---:|---:|
| lethal-first | fan_hammer vs bulwark_tonic | 1 / 17 (Gatling Volley) | 8 / 49 | −41 [−55.20, −23.37] | 140 / 296 | 2.46e-10 |
| lethal-first | desperado vs ironclad_grit | 5 / 39 | 6 / 65 | −59 [−70.00, −43.02] | 99 / 311 | 3.47e-18 |
| survival-first | fan_hammer vs bulwark_tonic | 10 / 37 (Gatling Volley) | 21 / 89 | −68 [−80.68, −49.86] | 133 / 551 | 3.59e-17 |
| survival-first | desperado vs ironclad_grit | 8 / 43 | 10 / 91 | −81 [−89.76, −65.53] | 191 / 531 | 1.74e-23 |

#### Level 10 → 25 campaign progression forks (100 pairs attempted)

| Policy | Pick A vs Pick B | #28 clears A / B (pairs) | #29 clears A / B (pairs) | #29 diff, pp (95% CI) | #29 casts A / B | Exact p |
|---|---|---:|---:|---:|---:|---:|
| lethal-first | fan_hammer vs bulwark_tonic | 5 / 6 (90, Gatling Volley) | 23 / 20 (79) | +3.8 [−9.39, +16.47] | 597 / 345 | .508 |
| lethal-first | desperado vs ironclad_grit | 7 / 17 (86) | 15 / 52 (76) | −48.68 [−64.26, −27.75] | 349 / 884 | 7.84e-10 |
| survival-first | fan_hammer vs bulwark_tonic | 17 / 30 (78, Gatling Volley) | 11 / 13 (16) | −12.5 [−49.14, +30.68] | 1,991 / 1,272 | .625 |
| survival-first | desperado vs ironclad_grit | 19 / 30 (67) | 5 / 11 (12) | −50 [−81.74, +12.33] | 1,186 / 1,395 | .0312 |

**Interpretation and limitations (heuristic only):**

- The initial #29 ruleset cleared Level 25 more often than #28 with no rerolls (69 → 95). Hero casts per campaign rose from 73.04 to 142.27 as swaps rose from 330.35 to 515.92. The rate rose from 2.211 to 2.758 casts per ten swaps. The differences combine changes to both sides' powers, AI and draft choices, loadouts and time in combat. The effect of capture charge alone and balance through Level 100 remain open questions.
- Selective rerolls raised the observed Tier III share from 77/378 to 203/389 in the initial #29 runs. Compared to never rerolling, the paired Level 25 clear difference was +1 percentage point with a conservative 95% interval from −9.51 to +11.39. These data leave room for a penalty or benefit. Capped gold measures gold denied by the cap.
- Both sustain alternatives led in the isolated Level 15 packs for these particular starting trays. In initial #29 lethal-first progression, Ironclad Grit led Desperado (52 vs 15 clears in 76 complete pairs), while Bulwark Tonic had 20 clears to Fan Hammer's 23 in 79 complete pairs. Same-slot matching only approximates equal partners. Later rewards and replacements depend on policy. Survival-first prioritizes defensive casts and had only 12–16 complete Level 25 pairs. Cast columns pool individually resolved arms and use a different denominator from paired clears.
- **CI smoke batches (unseeded, cap 15):** local 25/100 runs cleared 24/25 and 99/100 (vs 22/25 and 84/100 at `e193bc3`); GitHub Actions on `d39c7b6` cleared 25/25 and 99/100 with zero truncations or errors.

### Corrected #29 with Canyon Brute Barrier Tonic

The Generalist rerun pairs the same 100 campaign indices per policy with `fe1e6d4`, seed 28028, cap 25, and 240 player swaps per encounter. The only gameplay difference is the Canyon Brute's Blue tier at levels 21–60. At this cap the affected waves are 21, 23 (two Brutes) and 24. All 400 corrected attempts resolved with no truncations or errors. Level 15 outcomes match index for index.

| Policy | Clear 15 | Clear 25 | Deaths | Mean level | Casts / 10 swaps | Gold / 10 swaps | Useful HP / 10 swaps | Tier III / picks | Clear 25 vs initial #29 (corrected only / initial only, out of 100 pairs) |
|---|---:|---:|---:|---:|---:|---:|---:|---|---|
| Never | 98 | 95 | 5 | 24.70 | 2.760 | 8.103 | 60.93 | 77/378 | 0 / 0 |
| Once | 97 | 93 | 7 | 24.62 | 2.506 | 8.199 | 59.22 | 175/389 | 1 / 2 |
| Always | 100 | 94 | 6 | 24.77 | 2.638 | 8.079 | 60.65 | 123/384 | 1 / 1 |
| Selective | 98 | 97 | 3 | 24.79 | 2.461 | 8.211 | 59.61 | 203/389 | 2 / 1 |

The Brute restoration moved observed clear rates by at most one percentage point per policy. By Level 25, selective had five index-matched clears where never did not and three losses where never cleared. The +2-point difference has a conservative 95% interval of −8.05 to +11.80 points. The four Tier III fractions are unchanged because all the counted drafts precede the first affected encounter. The new counts come from draft events and catalog tiers.

In corrected lethal-first progression, Fan Hammer cleared 23 versus 20 for Bulwark Tonic in 79 complete pairs (six Fan-only, three Bulwark-only, zero same-slot pairs). Desperado cleared 13 versus 52 for Ironclad Grit in 76 complete pairs (zero Desperado-only, 39 Ironclad-only). The corresponding 32 same-slot pairs cleared 4 versus 23. The 95% intervals for A minus B were −9.39 to +16.47 and −64.48 to −32.41 percentage points, respectively. Both comparisons excluded 11 pre-draft deaths. Invalid choices in the two matchups were 6/4 and 7/6, and neither lethal-first matchup truncated.

In survival-first progression, the corrected Fan Hammer and Bulwark Tonic arms truncated 73 and 81 times, up from 55 and 74 in the initial #29 rerun. Most corrected truncations in this comparison were at Level 23 (65 and 56). Only five complete Level 25 pairs remained (3 vs 3 clears), so they cannot characterize the 99 campaigns that reached the fork. Of eight early truncated indices sampled per pick, six Fan arms and four Bulwark arms were still fighting at swap 480. The other six sampled encounters cleared. In the corrected Bulwark arm at index 0, both sides lost zero HP during the 240-swap extension while the hero gained 840 shield and the enemies gained 1,960. That observation is bounded and describes one fight between sustain-heavy trays.

The corrected Desperado and Ironclad Grit survival arms truncated 72 and 87 times, up from 65 and 78 in the initial #29 rerun. Invalid picks were 7/6. Three complete Level 25 pairs remained (0 vs 3 clears). Some fights had already truncated by Level 18, before the Brute change. Of 16 sampled Green-matchup encounters, seven cleared, one hero died, and eight were still in combat at swap 480. The extensions describe the sampled encounters only and leave the standard 240-swap results intact.

### Historical #28 isolated stress tests and progression (superseded rules)

The tables below were recorded on #28 with the 76-card catalog (support, first-cast boosts and Gold/Cactus focus variants) and are retained for provenance only; they do not describe #29 behaviour.

#### Isolated fight stress tests (#28)

The synthetic draft immediately precedes the selected encounter. The hero starts with 18 ATK, 1× powers and 65% of 180 HP before the standard 20% pick heal. Solo retains the lead opponent. Pack uses the shipped wave. Fan Hammer and Gatling Volley each add to Spur Jab. Desperado and Ironclad Grit each add to Firecracker.

| Level 15 wave | Policy | Fan Hammer / Gatling Volley clears | Desperado / Ironclad Grit clears | Desperado zero casts | Bleed / Weak triggers |
|---|---|---:|---:|---:|---:|
| Solo | Lethal | 36 / 57 | 34 / 70 | 63 | 95 / 44 |
| Solo | Survival | 34 / 61 | 43 / 70 | 23 | 198 / 75 |
| Pack | Lethal | 1 / 17 | 5 / 39 | 55 | 102 / 34 |
| Pack | Survival | 10 / 37 | 8 / 43 | 19 | 216 / 115 |

All isolated comparisons completed 100 pairs. Level 5 identical Sawed Off controls had zero discordances under both policies, with a conservative interval of [−4.29, +4.29] pp. Other level 5 comparisons were also at ceiling. Level 10 arms cleared 87–99 times. At level 15 both sustain options led in these stress tests, with exact p below .005 in each row for both matchups.

#### Campaign progression (#28)

Each policy plays from level 1 without rolls. At the real level 10 power draft, the harness saves the checkpoint and restores it independently for each arm. It forces one unowned, productive, same-tier alternative onto a valid screen and applies the normal choice, preserving stats, wallet, charge, partners and healing rules. The policy plays through levels 11–25 including later replacements and Keep.

Nine lethal-first and four survival-first campaigns died before the pick. The table excludes pairs where either alternative was already owned. The level 25 column additionally excludes pairs without both level 25 outcomes. Truncations are counts per arm among all attempted arms.

| Policy | Picks A / B | Invalid A / B | Clear 15 A / B (pairs) | Truncated A / B | Clear 25 A / B (pairs) | A only / B only at 25 | Difference at 25, pp (95% interval) | Exact p |
|---|---|---:|---:|---:|---:|---:|---|---:|
| Lethal | Fan Hammer / Gatling Volley | 1 / 0 | 30 / 41 (90) | 0 / 0 | 5 / 6 (90) | 2 / 3 | −1.11 [−10.24, +8.20] | 1 |
| Lethal | Desperado / Ironclad Grit | 4 / 1 | 30 / 50 (86) | 0 / 0 | 7 / 17 (86) | 5 / 15 | −11.63 [−26.95, +4.90] | .041 |
| Survival | Fan Hammer / Gatling Volley | 1 / 2 | 51 / 74 (93) | 3 / 12 | 17 / 30 (78) | 4 / 17 | −16.67 [−33.00, +1.54] | .007 |
| Survival | Desperado / Ironclad Grit | 3 / 1 | 52 / 81 (92) | 9 / 18 | 19 / 30 (67) | 9 / 20 | −16.42 [−38.38, +7.52] | .061 |

#### Reroll economy (#28)

Generalist played the same 100 indices per strategy from fresh starts with natural offers. All 100 reached the first power draft and 92 could afford 30 gold on entry.

| Strategy | Cleared 15 | Cleared 25 | Mean level reached | Rerolls | Spent | Mean earned / capped | Useful HP per 10 swaps | Clear 25 difference vs never, pp (95% interval) |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| Never | 87 | 69 | 22.34 | 0 | 0 | 302.88 / 15.67 | 68.99 | reference |
| Once | 76 | 58 | 21.18 | 329 | 9,870 | 282.62 / 12.20 | 67.32 | −11 [−29.18, +8.06] |
| Always | 79 | 61 | 21.48 | 509 | 18,930 | 289.63 / 13.85 | 65.22 | −8 [−26.25, +10.90] |
| Selective | 83 | 59 | 21.48 | 236 | 7,080 | 285.45 / 12.03 | 67.92 | −10 [−27.38, +8.19] |
