# Ability redesign implementation assumptions

This document records the decisions and starting tuning hypotheses for the four-role, three-slot, gold-reroll redesign on PR #28. Economy and scoring rules come from PR #28 milestones 6 and 7. Productive-offer filtering and starting combat numbers were confirmed with the coordinator before implementation.

All combat numbers and prices below are **configurable starting hypotheses**, not validated balance targets. Heuristic batch runs and paired diagnostics are CI/design diagnostics, not model-driven Pi playtests.

## Scope

- No shop is built. Gold is a run wallet spent only to reroll power-draft offers.
- No new board tile is added (no diamond tile) and bounties cannot be rerolled.
- The board keeps six tile types: `skull`, `dynamite`, `gold`, `star`, `tonic`, `cactus`.
- The shared hero/enemy catalog stays single-source; enemies use the same cards, costs, overflow, support and boost rules.

## Colors and slots

- Four ability colors map to the four non-skull, non-gold tiles:
  - **Red (`dynamite`)** — multi-target area damage from board captures.
  - **Blue (`tonic`)** — prevention (shield plus next-hit Guard).
  - **Green (`cactus`)** — healing.
  - **Purple (`star`)** — status effects (Strength, Repeat, Bleed and Weak).
- `gold` is removed as an ability color and becomes run currency. Matching `gold` tiles never charges a power.
- `MAX_HERO_POWERS` changes from 4 to 3, with at most one equipped card per ability color.
- Unowned colors do not charge the player (or grant fallback effects).
- Starter: Red Tier I `firecracker` (7 `dynamite` gems, random 2×2 blast).
- Existing draft rewards are kept: taking a card heals 20% of max HP; Keep requires a full three-card tray and grants +3 permanent ATK and 35% max-HP healing. With one starter and drafts at levels 5 and 10, Keep first becomes available after level 15 (previously level 20).

## Gold economy (Milestone 6)

- Income: +1 gold per player-cleared `gold` tile, including match cascades and player Red-blast captures.
- Enemy-cleared or enemy-captured `gold` tiles grant 0 gold.
- Gold income from tiles is capped at **25 per encounter** (`goldEarnedThisEncounter` resets on encounter entry).
- Reroll prices within a power draft escalate **30 → 50 → 70 → 90**, then stay at **90**. The reroll counter resets each time a new power draft opens.
- Rerolls are atomic and synchronous: validate phase, affordability and a changed valid offer set; then debit gold, increment the draft reroll counter, store the exact new offers and write the checkpoint together. Double input or reload cannot duplicate a roll or charge for an unchanged/invalid draft.
- Checkpoints persist the exact pending offers, wallet, encounter gold counter and draft reroll counter.

## Offer filtering

Each power screen offers **three cards of three distinct colors**, rolling tier independently per offer at 60% / 30% / 10% before picking a card.

An offer/slot pair is usable only if it is productive on the **post-pick tray** (including same-color replacements):

- Structural exclusions: already-equipped card IDs, duplicate IDs or colors on the same screen, and cards with no legal slot.
- Direct-effect cards are productive in any legal slot.
- Boost-only cards are productive unless their boost cannot benefit the post-pick tray (for example, `abilityMult` with no direct-effect card in the tray).
- Support-only cards are productive only in slots where the post-pick tray still contains another direct-effect card of the support target color. Only those productive replacement slots are offered and accepted.
- On reroll, IDs from the discarded screen are excluded when possible. If a color/tier pool would be empty, generation falls back to other eligible tiers, then eligible direct cards, then relaxes prior-screen ID exclusion rather than charging for an invalid screen.

## Release compatibility

Only checkpoints with the current schema and game version can resume. Older or unversioned runs start fresh. BEST and completed scores survive release changes, with unknown provenance for unversioned records.

## Catalog structure (76 shared cards)

Each of the four colors has 18 standard cards: eight Tier I (1 direct, 3 directional support, 4 duel boosts), six Tier II (1 standalone direct, 3 direct+support, 1 direct+boost, 1 support+boost) and four Tier III (1 standalone direct, 3 direct+support+boost). Red Tier II and Tier III each add two standalone blast-focus variants (`*_gold_focus`, `*_cactus_focus`), giving 22 Red cards and 18 cards in each other color (76 total).

## Four roles — starting tuning hypotheses

Direct amounts scale through `powerAmount(base, caster.abilityMult, colorBonus)` and round once per target after summing.

### Red (`dynamite`) — capture damage

- Captured tiles deal damage once per capture to every living opponent. Captures grant **no** power charge and **no** extra turns (player-captured `gold` tiles still pay wallet gold).
- Tier I `firecracker` (cost 7): random 2×2 blast, **4** damage per captured gem (16 base per enemy).
- Tier II `dynamite_toss` (cost 11): 3×3 blast favoring the area with the most `skull` tiles (deterministic tie-break), **3** damage per gem (27 base per enemy).
- Tier III `fan_hammer` (cost 16): 4×4 blast favoring the most `skull` tiles (deterministic tie-break), **2.5** damage per gem (40 base per enemy).
- Gold-focused and Cactus-focused variants of Tier II and Tier III prefer `gold` or `cactus` tiles respectively, letting diagnostics compare focus choices.

### Blue (`tonic`) — prevention

- Grants a shield pool for the encounter plus **Guard** (damage reduction on the next incoming hit). Guard applies before shield; the hit consumes Guard even if fully absorbed.
- Recasting Guard takes the maximum active fraction rather than multiplying, and both shield and Guard reset on encounter entry.
- Tier I `sawed_off` (cost 7): **18** shield and **50%** Guard on the next hit.
- Tier II `buckshot` (cost 11): **35** shield and **60%** Guard on the next hit.
- Tier III `gatling_volley` (cost 15): **60** shield and **70%** Guard on the next hit.

### Green (`cactus`) — healing

- Healing only; shield moves to Blue.
- Tier I `dust_cloak` (cost 6): heal **12%** max HP.
- Tier II `cover` (cost 10): heal **22%** max HP.
- Tier III `ironclad_grit` (cost 14): heal **38%** max HP.

### Purple (`star`) — status effects

- Tier I `spur_jab` (cost 7): **Strength** on the caster, **+8** ATK on the next damage-dealing attack, consumed once.
- Tier II `quickdraw` (cost 10): **Repeat** on the caster; the next damage-dealing attack deals its damage twice. Repeat duplicates damage only — never charge, extra turns, healing, shields, blasts or statuses — and never recursively triggers another status or repeat.
- Tier III `desperado` (cost 15): applies **Bleed** and **Weak** to the focused opponent.
  - **Bleed**: +**5** damage on each of the next **3** attacks received by the target.
  - **Weak**: −**5** outgoing damage for the next **2** turns of the target's side (decremented when that side's turn settles).

## Ability diagnostics

Run `node --import tsx playtest/redesign-diagnostics.ts` with Node 22. An optional final argument selects `solo`, `pack`, `progression` or `economy`. The CLI prints the direct-card table followed by JSON records. These are heuristic experiments. No Pi campaigns contributed to these results. The separate `npm run smoke` command runs unseeded 25- and 100-campaign CI checks at cap 15.

### What counts as useful HP

- `scoreAbility` models a fresh cast, one ordinary outgoing hit and one incoming hit. The direct-card table assumes an 18-damage skull hit, 16 incoming damage, 180 max HP with 35% missing, 80 HP per opponent and no pre-existing bonuses or defenses. Pack damage weights a full blast by 2.5 targets. Guard applies before shield. Prevention compares HP lost with and without mitigation, capped at the HP available for that hit. Each Blue card can prevent only 16 here. Desperado gets one Bleed and one Weak opportunity. Provisional HP is reported separately. An optional direct partner estimates the marginal gain from support and power multiplier on a separate cast with fresh targets. Further turns, board changes, partner interactions and future boost value fall outside this estimate.
- Realized totals include player cards only. Enemy records use caster ID, then card ID. For damage, apply defenses throughout and credit the direct hit, Strength and Bleed in that order. A skull contributes only the incremental bonus. Repeat owns its separate hit. For prevention, hold offense fixed and add Weak, Guard and shield in order, computing the difference in HP lost at each step. This handles rounding and lethal caps. Physical absorption can exceed the HP saved. A used Weak expiring naturally adds no unused expiry. Repeat counts as unused immediately if every target dies to the initial damage. A repeat hit on any blast target consumes the effect once for the entire attack.
- Charge, healing and direct damage belong to the casting card. The tracker follows statuses by recipient and trigger back to the caster, including an ally triggering Bleed. Support and stat modifiers stay embedded in the affected hit or heal. The report makes no separate causal estimate of their realized contribution. Batch useful HP per ten swaps is ten times total player card damage, prevention and healing divided by total player swaps.

### Pairing and interpretation

The seed is 28028 with 100 campaign indices per row and a limit of 240 player swaps per encounter. Campaign, encounter and source independently key board, blast, enemy AI, enemy ID, bounty, power offer and random policy streams. Extra rerolls cannot shift the next encounter or campaign. Different actions can still consume different numbers of board draws within a fight.

Lethal-first attacks the lowest combined HP and shield, prioritizing finishing hits and Red charge. Survival-first targets threat from attack and charge, chains extra turns, seeks defensive casts and denies enemy power matches. They use separate combat selectors with distinct reward preferences. Neither reads the diagnostic score. The economy comparison uses Generalist throughout.

A pair contributes to a clear comparison only if both arms have a known outcome at that endpoint. A clear requires winning the requested encounter, including a confirmed advance beyond an intermediate endpoint. Invalid choices, stalls and turn limits are separate from deaths. The CLI reports discordant pairs, two-sided exact McNemar p-values and conservative 95% intervals for percentage point differences. The intervals subtract simultaneous 97.5% Clopper–Pearson bounds on each discordant probability. With no complete pairs the estimate is null. Comparisons are exploratory with no adjustment across matchups.

### Isolated fight stress tests

The synthetic draft immediately precedes the selected encounter. The hero starts with 18 ATK, 1× powers and 65% of 180 HP before the standard 20% pick heal. Solo retains the lead opponent. Pack uses the shipped wave. Fan Hammer and Gatling Volley each add to Spur Jab. Desperado and Ironclad Grit each add to Firecracker.

| Level 15 wave | Policy | Fan Hammer / Gatling Volley clears | Desperado / Ironclad Grit clears | Desperado zero casts | Bleed / Weak triggers |
|---|---|---:|---:|---:|---:|
| Solo | Lethal | 36 / 57 | 34 / 70 | 63 | 95 / 44 |
| Solo | Survival | 34 / 61 | 43 / 70 | 23 | 198 / 75 |
| Pack | Lethal | 1 / 17 | 5 / 39 | 55 | 102 / 34 |
| Pack | Survival | 10 / 37 | 8 / 43 | 19 | 216 / 115 |

All isolated comparisons completed 100 pairs. Level 5 identical Sawed Off controls had zero discordances under both policies, with a conservative interval of [−4.29, +4.29] pp. Other level 5 comparisons were also at ceiling. Level 10 arms cleared 87–99 times. At level 15 both sustain options led in these stress tests, with exact p below .005 in each row for both matchups. The frequency of a zero-cast Desperado depends strongly on move selection.

### Campaign progression

Each policy plays from level 1 without rolls. At the real level 10 power draft, the harness saves the checkpoint and restores it independently for each arm. It forces one unowned, productive, same-tier alternative onto a valid screen and applies the normal choice, preserving stats, wallet, charge, partners and healing rules. The policy plays through levels 11–25 including later replacements and Keep. This estimates the initial decision conditional on eligibility, including any same-color replacement. Natural offer frequency and isolated card strength cannot be inferred.

Nine lethal-first and four survival-first campaigns died before the pick. The table excludes pairs where either alternative was already owned. The level 25 column additionally excludes pairs without both level 25 outcomes. Truncations are counts per arm among all attempted arms. The CLI also reports individual deaths and clear counts independently of pair eligibility.

| Policy | Picks A / B | Invalid A / B | Clear 15 A / B (pairs) | Truncated A / B | Clear 25 A / B (pairs) | A only / B only at 25 | Difference at 25, pp (95% interval) | Exact p |
|---|---|---:|---:|---:|---:|---:|---|---:|
| Lethal | Fan Hammer / Gatling Volley | 1 / 0 | 30 / 41 (90) | 0 / 0 | 5 / 6 (90) | 2 / 3 | −1.11 [−10.24, +8.20] | 1 |
| Lethal | Desperado / Ironclad Grit | 4 / 1 | 30 / 50 (86) | 0 / 0 | 7 / 17 (86) | 5 / 15 | −11.63 [−26.95, +4.90] | .041 |
| Survival | Fan Hammer / Gatling Volley | 1 / 2 | 51 / 74 (93) | 3 / 12 | 17 / 30 (78) | 4 / 17 | −16.67 [−33.00, +1.54] | .007 |
| Survival | Desperado / Ironclad Grit | 3 / 1 | 52 / 81 (92) | 9 / 18 | 19 / 30 (67) | 9 / 20 | −16.42 [−38.38, +7.52] | .061 |

No arms stalled. The survival policy has substantial censoring after level 15. As a conservative sensitivity check, discard even the known arm of each incomplete pair and assign every missing pair to either extreme. Fan Hammer versus Gatling Volley then ranges from −28 to +2 net clears across 93 eligible pairs. Desperado versus Ironclad Grit ranges from −36 to +14 across 92. These are bounds on this sample, separate from sampling uncertainty.

The starter occupies Red, so Red versus Blue never retained identical partners in progression. Among complete pairs retaining identical partners, Desperado versus Ironclad Grit cleared 25 in 1 versus 7 of 33 lethal pairs and 4 versus 10 of 21 survival pairs. These small subsets and the policy differences limit conclusions about individual cards. No ability values were changed.

### Reroll economy

Generalist played the same 100 indices per strategy from fresh starts with natural offers. Each campaign supplied both endpoints. All 100 reached the first power draft and 92 could afford 30 gold on entry, before deciding. Once rolls once per affordable draft. Always rolls while affordable. Selective rolls at most once and only on a screen without Tier III.

| Strategy | Cleared 15 | Cleared 25 | Mean level reached | Rerolls | Spent | Mean earned / capped | Useful HP per 10 swaps | Clear 25 difference vs never, pp (95% interval) |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| Never | 87 | 69 | 22.34 | 0 | 0 | 302.88 / 15.67 | 68.99 | reference |
| Once | 76 | 58 | 21.18 | 329 | 9,870 | 282.62 / 12.20 | 67.32 | −11 [−29.18, +8.06] |
| Always | 79 | 61 | 21.48 | 509 | 18,930 | 289.63 / 13.85 | 65.22 | −8 [−26.25, +10.90] |
| Selective | 83 | 59 | 21.48 | 236 | 7,080 | 285.45 / 12.03 | 67.92 | −10 [−27.38, +8.19] |

No economy runs truncated. Each level 25 interval includes gains and losses. These data do not establish that rerolling hurts progression or justify a price change.
