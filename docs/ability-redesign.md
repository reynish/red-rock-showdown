# Four ability colors, three slots and gold rerolls

> **Historical proposal (pre-#28).** Implemented in #28 and subsequently simplified in #29 after playtest: first-cast boosts, directional colour support and Gold/Cactus blast-focus variants were removed, leaving 12 core cards (four colours × three tiers). See [Shared Powers](../README.md#shared-powers) for the current rules and the [historical assumptions](ability-redesign-assumptions.md) for matched before/after diagnostics.

**Original proposal for discussion.** This proposal changes no gameplay. All worked numbers below illustrate the method. They are neither balance targets nor playtest results.

## Starting point and proposed change

Today [the catalog](../src/data/abilities.ts) starts the hero with Gold Snap Shot. Every fifth clear through 95 offers three distinct unequipped cards, rolling tier first at 60/30/10%. A matching color replaces its current card. [Keeping a full tray](../README.md#power-drafts) gives +3 permanent ATK and 35% healing, compared with 20% healing on a pick.

Move Gold to a run wallet and spend it only to reroll ability offers. Keep one shared hero and enemy catalog with four colors and three hero slots. Assuming one starter and unchanged rewards, adding colors at 5 and 10 makes Keep available at 15 instead of 20. Measure that earlier ATK gain separately. A run capped at 15 ends before this choice.

Start by comparing no reroll with one paid replacement of all three offers. Preserve the option to keep a full tray. Save the debit and replacement offers together so reload and double input cannot duplicate a roll. Decide the new starter, income sources, price, repeat offers, tier exhaustion, enemy charge ownership and old-save handling before implementation.

## What the designer score answers

**How much does choosing this card change the chance of clearing the next boss?** From the same draft state, compare it with a preselected legal same-tier alternative. Hold the other slots and pick reward fixed where possible. Let each side choose subsequent actions afresh under the same policy. Report 100 times the mean paired difference in boss-clear indicators, in percentage points (pp). Set weights for stage, starting HP, loadout and policy before testing. Report enemy win lift separately.

For example, 62 vs 58 clears in 100 pairs gives +4 pp. If 12 pairs favor the card and 8 favor the alternative, an approximate 95% interval spans −4.7 to +12.7 pp. That evidence would be inconclusive. Resample whole campaign seeds together for uncertainty. Show sample sizes, stage breakdowns and truncations.

Also compare the actual choice against Keep or replacement through the run, including rewards and future offers. For interactions, compare both cards, each alone and neither with neutral slots in diagnostic runs. Clear rates of 70%, 56%, 54% and 50% imply **70 − 56 − 54 + 50 = +10 pp** beyond separate effects. Check both slot orders and three-card combinations.

Keep this score out of [draft policy](../playtest/personas.ts), enemy move ranking and tier odds. A bot trained to prefer the score would bias its validation.

## Explain the result with realized effects

Track incremental HP lost, restored or preserved relative to the same event without the effect. Apply defense, rounding, shields, remaining HP and expiry. Keep channels separate. Timing, lethal saves and follow-up board changes can make equal HP totals play differently.

| Proposed role | Example | Realized change |
| --- | --- | --- |
| Red area damage | 2×2 captures four gems at 2 damage each per enemy with 5 and 12 HP | 5 + 8 = 13 damage, or 8 against the second alone |
| Blue mitigation | Grant 15 shield before 9 damage, then expire | 9 absorbed, 6 wasted |
| Blue next-hit reduction | Halve a 20 hit against 6 existing shield | HP loss falls from 14 to 4, saving 10 |
| Green healing | Restore 18 while missing 7 | 7 restored, 11 wasted |
| Purple Strength or repeat | Base hit 10, +6 against 14 HP or repeat against 16 HP | +4 or +6 damage |
| Purple Bleed or Weak | +3 damage on two of three triggers or −4 on two unshielded hits | +6 damage or 8 prevented |

Report first-cast delay, zero-cast duels, waste and **10 × total realized effect / own swaps**. Ten duels earning seven gems each at cost six yield ten casts if each fires and charge resets, despite 70 pooled gems suggesting eleven. Over 100 swaps, six red casts averaging 13 yield 7.8 damage per ten swaps. Ten green casts averaging 7 restore 7. A repeat worth 6 used only five times adds 3.

Test 2×2, 3×3 and 4×4 blasts against solo and grouped enemies. Compare random placement with preferred-tile targeting. Count captures once and track refill cascades separately. Decide whether captured gold pays out and which attacks consume statuses. Guard against self-charging blasts, recursive repeats, target death and indefinitely renewable defense.

## Price rerolls by opportunity

Compare spending with saving from the same wallet over a common horizon. Suppose a roll costs 10 gold and the current best choice gives a 56% next-boss clear chance. A replacement screen gives a 68% chance 40% of the time and a 52% Keep fallback otherwise. The expected chance is 58.4%, a 2.4 pp gain before future spending opportunities. Measure the longer-run difference directly. Track affordability, stranded gold, repeated offers, farming and early leads. With independent tier draws and enough cards, seeing Tier III rises from 27.1% on one screen to 46.9% across two. Rerolling forfeits the first screen.

## Validation sequence

1. **Instrument first.** [Current telemetry](../playtest/types.ts) covers swaps, aggregate damage, shield use, picks and outcomes. [Batch counts](../playtest/headless.ts) credit a drafted card once per run regardless of exposure. Add offer history, wallet changes, charge losses, cast origins, trigger consumption, expiry and linked hit/refill events. Test both sides, order, overflow, persistence and duplicate input.
2. **Pair diagnostics.** Verify identical builds agree first. Separate randomness for boards, refills, enemies, blasts, offers and policy. Compare four vs three slots on a common starter, then roles, interactions and reroll prices. Use independent lethal-first and survival-first policies plus save/spend variants on held-out seeds. Existing personas share a heuristic and random stream.
3. **Check progression.** Keep the separate 25 and 100 smoke batches capped at 15. Extend diagnostics past the first Keep and through level 100. Report clears separately from reaching a level, deaths, errors and truncations.
4. **Validate play separately.** Follow the [current model-driven playtest guide](../playtest/README.md) for requested campaigns. The default is `npm run playtest:decisions -- <cap>` with verified $0 OpenRouter Decisions pricing and the Perplexity provider lock. Verify the first campaign and count it toward the requested total. A paid route requires separate explicit approval. The model chooses every action. Report usage, cost and outcomes separately from diagnostics.
