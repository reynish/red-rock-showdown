# Ability redesign implementation assumptions

This document records the decisions and starting tuning hypotheses for the four-role, three-slot, gold-reroll redesign on PR #28. Economy and scoring rules come from PR #28 milestones 6 and 7; legacy-save migration, productive-offer filtering and starting combat numbers were confirmed with the coordinator before implementation.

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

## Legacy save migration

Valid version-1 checkpoints are migrated rather than silently reset:

1. Before a migrated save is first written, the original raw v1 payload is backed up under a separate storage key. BEST level and high scores are preserved.
2. Four powers including a Gold card: retain the three non-Gold cards.
3. Otherwise, Gold cards on heroes, enemies and pending offers map to an unused ability color of the same tier and variant shape, preferring Red (`dynamite`), then Blue, Green, Purple. Gold support bonuses map to the same chosen color without double-granting.
4. Four non-Gold powers cannot be trimmed losslessly by rule: boot pauses on a loadout-choice modal asking the player to choose three powers to keep. The original v1 save remains intact until the player confirms.
5. Charges, active duel modifiers, provisional HP, enemy state and pending draft offers are reconciled deterministically and validated before committing.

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

## Ability scoring (Milestone 7)

- Initial tuning compares **expected useful effect per charge gem** (realized HP damage, prevention or healing divided by charge cost, excluding overkill, overheal, unused casts and wasted charge).
- Runtime diagnostics log **realized damage, prevention and healing per 10 own swaps** separately, attributed to the casting card and status trigger.
- Paired next-boss clear comparisons run from identical draft states against legal alternatives under independent play policies (solo and pack encounters, different partners), keeping the score out of draft policy, enemy AI and tier odds.

## Observed heuristic diagnostics (not validated balance)

Generated with `node --import tsx playtest/redesign-diagnostics.ts` (seed `28028`, 100 runs/pairs per arm):

- **Smoke batches (cap 15, no reroll):** 25-run cap clear 20/25 (avg level 14.80, 0 truncations); 100-run cap clear 76/100 (avg level 14.59, 0 truncations). Average gold earned ~177/run; average capped gold ~4.2/run; 100/100 runs afforded the 30g first reroll by level 15.
- **Blind reroll policies (100 runs, seed 28028):**
  - Cap 15: `never` 74 clears (avg 14.74), `once` 77 clears (avg 14.77, 190 rolls, 5700g), `always` 86 clears (avg 14.83, 249 rolls, 8590g).
  - Cap 25 (past first Keep at 15): `never` 62 clears (avg 21.69), `once` 61 clears (avg 21.21, 329 rolls, 9870g), `always` 57 clears (avg 21.02, 489 rolls, 18070g). Blindly rerolling good screens without checking loadout improvement wastes gold and slightly lowers progression past level 15; a selective reroll policy is needed for further economy tuning.
- **Paired next-boss clears (100 pairs, identical-build control `sawed_off` vs `sawed_off` = 100/100 both arms, 0.00 pp, 0 discordant):**
  - Level 5 and Level 10 alternatives cleared 96–100% in both policies (near ceiling).
  - Level 15 three-enemy boss pack (`firecracker` + `sawed_off` base):
    - `fan_hammer` vs `gatling_volley`: −13 pp lethal-first (47 vs 60, CI [−27.11, +1.11]); −20 pp survival-first (36 vs 56, CI [−33.36, −6.64]).
    - `desperado` vs `ironclad_grit`: −34 pp lethal-first (55 vs 89, CI [−44.51, −23.49]); −50 pp survival-first (28 vs 78, CI [−61.32, −38.68]).
  - Single-target Purple T3 (`desperado`) and Red T3 (`fan_hammer`) trailed sustain (Green heal / Blue prevention) against the three-enemy stage boss under both heuristic policies. These are heuristic diagnostics only; no paid Pi simulations were run.
