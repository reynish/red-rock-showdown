# Ability redesign implementation assumptions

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
- Because each colour has three cards and at most one can be equipped, every colour always has at least two unowned cards. Excluding prior-screen IDs on reroll still leaves at least one candidate per colour, with fallback to relaxing prior-screen exclusions rather than hanging or returning an invalid screen.

## Release compatibility

Checkpoints use **schema v3** plus the current `gameVersion`. Schema v2 checkpoints (which stored boosts and colour support), older schemas, unversioned saves and different releases start fresh at level 1. BEST and completed scores survive release changes, with unknown provenance for unversioned records.

## Catalog structure (12 shared cards)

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

Run `node --import tsx playtest/redesign-diagnostics.ts` with Node 22. An optional final argument selects `solo`, `pack`, `progression` or `economy`. The CLI prints the direct-card table followed by JSON records. These are heuristic experiments. No Pi campaigns contributed to these results. The separate `npm run smoke` command runs unseeded 25- and 100-campaign CI checks at cap 15.

### What counts as useful HP

- `scoreAbility` models a fresh cast, one ordinary outgoing hit and one incoming hit. The direct-card table assumes an 18-damage skull hit, 16 incoming damage, 180 max HP with 35% missing, 80 HP per opponent and no pre-existing bonuses or defenses. Pack damage weights a full blast by 2.5 targets. Guard applies before shield. Prevention compares HP lost with and without mitigation, capped at the HP available for that hit. Each Blue card can prevent only 16 here. Desperado gets one Bleed and one Weak opportunity. Red blasts assume a configurable `blastSkullFraction` (default **1/3** of captured tiles are skulls in a most-skull window — a starting hypothesis, not a measured constant). Further turns, board changes and capture-charge tempo fall outside this one-cast estimate.
- Realized totals include player cards only. Enemy records use caster ID, then card ID. For damage, apply defenses throughout and credit the direct hit, Strength and Bleed in that order. A skull contributes only the incremental bonus. Repeat owns its separate hit. For prevention, hold offense fixed and add Weak, Guard and shield in order, computing the difference in HP lost at each step. This handles rounding and lethal caps. Physical absorption can exceed the HP saved. A used Weak expiring naturally adds no unused expiry. Repeat counts as unused immediately if every target dies to the initial damage. A repeat hit on any blast target consumes the effect once for the entire attack.
- Charge, healing and direct damage belong to the casting card. The tracker follows statuses by recipient and trigger back to the caster, including an ally triggering Bleed. Batch useful HP per ten swaps is ten times total player card damage, prevention and healing divided by total player swaps.

### Pairing and interpretation

The seed is 28028 with 100 campaign indices per row and a limit of 240 player swaps per encounter. Campaign, encounter and source independently key board, blast, enemy AI, enemy ID, bounty, power offer and random policy streams. Extra rerolls cannot shift the next encounter or campaign. Different actions can still consume different numbers of board draws within a fight.

Lethal-first attacks the lowest combined HP and shield, prioritizing finishing hits and Red charge. Survival-first targets threat from attack and charge, chains extra turns, seeks defensive casts and denies enemy power matches. They use separate combat selectors with distinct reward preferences. Neither reads the diagnostic score. The economy comparison uses Generalist throughout.

A pair contributes to a clear comparison only if both arms have a known outcome at that endpoint. A clear requires winning the requested encounter, including a confirmed advance beyond an intermediate endpoint. Invalid choices, stalls and turn limits are separate from deaths. The CLI reports discordant pairs, two-sided exact McNemar p-values and conservative 95% intervals for percentage point differences. With no complete pairs the estimate is null. Comparisons are exploratory with no adjustment across matchups.

### Matched before/after campaign diagnostics (#28 vs #29)

Both arms use seed **28028**, **100 campaigns** per reroll strategy (`never`, `once`, `always`, `selective`) capped at level **25** with a 240-swap turn limit. The "before" arm ran in a clean `origin/main` worktree at `e193bc3` (#28, 76 cards); the "after" arm ran on the #29 branch (12 core cards). These are heuristic bot diagnostics, not model playtests.

<!-- MATCHED_DIAGNOSTICS -->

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
