# Four-build experiment

Follow the [local launch instructions](../../README.md#try-the-four-builds-locally). Screenshots below show the same Tier II Demolitionist pack, seed 30030, in Chromium.

| Viewport | Selector | Encounter |
|---|---|---|
| 1366 × 820 | [Desktop](desktop-choose.png) | [Desktop](desktop-play.png) |
| 390 × 844 | [Mobile](mobile-choose.png) | [Mobile](mobile-play.png) |
| 320 × 568 | [Compact](small-choose.png) | [Compact](small-play.png) |

## What the offline diagnostics suggest

The experimental catalog cleared 25 in **104 of 120** campaigns. The remaining 16 ended in defeat, including five at level 20 and three at level 25. All 120 cleared level 15. On merged #29, 36 cleared 25, 38 died and **46 were incomplete** at the per-encounter limit. No runs targeted level 100. These are deterministic engine diagnostics. There were no paid campaigns, player interviews or production analytics.

- **Stalls deserve a separate measure.** All 46 incomplete runs used survival-first play, 44 on level 23 and two on level 21. Baseline S+ index 16 went 434 consecutive player swaps without HP loss. The new maximum was 10. Fights still lasted up to 98 swaps on S+ and 92 on S. Combined shield peaked at 200 on the branch versus 4,241 on baseline. Lower grants look promising, but role, AI and damage changes prevent attributing this difference to shield alone.
- **Each build can win.** In the Tier II boss wave Gunslinger cleared 25/30 L and 27/30 S without Green. Tactician cleared 21 and 18 respectively and took longest under S, averaging 58.1 swaps. Survivor cleared 28 and 30. Demolitionist cleared 25 and 24. Ask testers whether the longer control fights feel worthwhile before tuning.
- **Healing versus protection.** With 63 missing HP, survival-first Survivor III cleared 29 with Heal, 28 with Regeneration, 23 with Shield and 15 with Guard. Guard III scores 118 in theory but cannot recover missing HP. That starting condition favors healing. Full-health Tier II comparisons are closer.
- **Red versus Blue.** Chain III scores 196 versus Snap Shot III at 120. In solo boss trials it shortened L fights from 28.2 to 23.6 swaps, with only one additional clear. S cleared 28 with either. On a shielded boss wave Deadeye III and Snap Shot III also had similar clear counts. The L policy seeks Red, so the speed comparison is policy-sensitive. At 60 ATK on a level 60 wave all three Red choices cleared every trial. Skull Explosion had more overkill and combined waste than Chain. Its guaranteed base addresses low-skull boards, but the capped score of 120 across tiers does not establish an upgrade preference.
- **Separate cost sensitivity.** The ordinary game keeps Chain at 6/8/11. Only the slow diagnostic arm changes it to 11/15/18, scoring 98/108/120. In Gunslinger III under S it fired 40 times versus 68 and the first cast moved from 15.1 to 23 swaps among users. Clear counts stayed at 27. Under L clears fell from 26 to 20. Retain the proposal pending human feedback and larger comparisons.

## Reproduce

From this checkout after npm ci under Node 22, run the following in Bash. Each output line is one trial with per-level lengths, offers, picks, cast counts and accounting. The baseline export uses the identical decision policy and driver with its own unmodified engine, drafts, AI and tracker.

```bash
for mode in campaign presets solo fixtures; do
  node --import tsx playtest/four-build-diagnostics.ts "$mode" 30 > "/tmp/four-$mode.jsonl"
done
base=$(mktemp -d)
git archive fb54c89 | tar -x -C "$base"
ln -s "$PWD/node_modules" "$base/node_modules"
cp playtest/{diagnostic-policy,four-build-diagnostics}.ts "$base/playtest/"
(cd "$base" && node --import tsx playtest/four-build-diagnostics.ts campaign 30) > /tmp/four-baseline.jsonl
```

Campaigns use seed 30030, indices 0–29, independent source streams per level, ordinary drafts, cap 25 and a 480-player-swap limit per encounter. **L** prioritizes lethal moves and Red charge. **S** prioritizes extra turns and sustain against the strongest threat. **+** rerolls once per draft when affordable, regardless of offer quality. Build counts are campaigns ever holding the three colors, so they can overlap. Baseline build names describe color combinations only. Different catalogs change draft pools and outcomes even under the same policy.

Preset seeds are 30030–30059 per row. The default trios are Tier II. Survivor substitutions and Chain cost trials use the boss wave. ATK60 changes only hero attack at level 15. Late uses the actual level 60 lineup, 600 HP, 60 ATK and 1× power. Wounded starts at 117/180 HP. Shielded gives El Diablo 40 opening shield. Solo removes his two allies and holds the two other slots constant. The Tier II Gunslinger boss and Chain II base rows deliberately repeat the same inputs. No preset trial timed out, so deaths equal 30 minus clears per row. Reused seeds and repeated controls are not independent samples.

### Reading the tables

- Clear counts show 95% Wilson intervals for observed clears per 30 attempts. A limit is an unresolved outcome. The paired table separately excludes unresolved pairs using [conservative paired bounds](../../playtest/paired-stats.ts). Small samples, multiple comparisons and heavy baseline censoring make defensive level 25 comparisons inconclusive. Intervals cover seed variation only.
- Useful/10 is pooled hero card HP dealt, restored or prevented per ten player swaps, excluding ordinary skull damage and crediting modifier increments once. First is the mean first hero cast swap among trials with casts. Used counts trials firing the named card, Casts counts activations and First focus conditions on use. The engine records ready waves when charged, so later cards interrupted by a lethal cast can count as activations.
- Waste averages hero card overkill plus overheal per trial. Unused averages untriggered status expiries or replacements. Length averages player swaps per encounter, including incomplete ones. Max is the longest encounter. Dry is the longest consecutive stretch in one encounter with zero HP lost by either side, including enemy responses. Healing does not mask a loss.
- Shield totals cover both sides. Net equals grants less actual absorption and expiry, leaving shield stranded at cutoff. Peak measures the maximum combined outstanding balance. Skulls / tiles measures actual hero blast density. Charge counts raw eligible captured gems before overflow. Cascade HP measures player skull damage following a blast in the same player swap, a proxy that cannot isolate causal refill value. No bonus is added to designer scores.
- Low-skull, lethal mid-chain, multi-hit, Guard, shield bypass, status timing and cleanup cases also have deterministic [effect tests](../../playtest/four-build.test.ts) and [shared card tests](../../playtest/shared-cards.test.ts). Human readability and preference remain open. Confirm how extra turns should count for Weak versus Regeneration, and whether the first survivor is the preferred area repeat target.

### Paired clear differences

| Comparison | Policy | Resolved pairs | First only | Second only | Difference pp | 95% interval pp |
|---|---|---|---|---|---|---|
| #30 vs #29 hold L15 | lethal-first | 30 | 4 | 0 | 13.33 | -10.55 to 33.26 |
| #30 vs #29 hold L25 | lethal-first | 30 | 12 | 0 | 40 | 7.11 to 61.85 |
| #30 vs #29 reroll L15 | lethal-first | 30 | 12 | 0 | 40 | 7.11 to 61.85 |
| #30 vs #29 reroll L25 | lethal-first | 30 | 14 | 0 | 46.67 | 12.59 to 68 |
| Chain base vs slow T1 | lethal-first | 30 | 8 | 2 | 20 | -13.61 to 47.92 |
| Chain base vs slow T2 | lethal-first | 30 | 6 | 4 | 6.67 | -26.65 to 38.12 |
| Chain base vs slow T3 | lethal-first | 30 | 9 | 3 | 20 | -15.85 to 50.35 |
| Solo Chain vs Snap III | lethal-first | 30 | 1 | 0 | 3.33 | -13.55 to 19.46 |
| #30 vs #29 hold L15 | survival-first | 30 | 0 | 0 | 0 | -13.6 to 13.6 |
| #30 vs #29 hold L25 | survival-first | 6 | 0 | 1 | -16.67 | -69.13 to 51.62 |
| #30 vs #29 reroll L15 | survival-first | 30 | 0 | 0 | 0 | -13.6 to 13.6 |
| #30 vs #29 reroll L25 | survival-first | 8 | 3 | 1 | 25 | -50.95 to 79 |
| Chain base vs slow T1 | survival-first | 30 | 7 | 6 | 3.33 | -32.51 to 38.28 |
| Chain base vs slow T2 | survival-first | 30 | 7 | 2 | 16.67 | -15.8 to 44.33 |
| Chain base vs slow T3 | survival-first | 30 | 2 | 2 | 0 | -23.89 to 23.89 |
| Solo Chain vs Snap III | survival-first | 30 | 2 | 2 | 0 | -23.89 to 23.89 |

### Campaigns

| Arm | Mean level | Reach 15 | Clear 15 | Reach 25 | Clear 25 | Deaths | Limit | Useful/10 | First | Waste | Unused | Length | Max | Dry |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| #29 L | 20.9 | 27 | 26 (70–95%) | 16 | 15 (33–67%) | 15 | 0 | 37.2 | 8.5 | 560.9 | 4.6 | 16.7 | 57 | 17 |
| #29 L+ | 19 | 23 | 18 (42–75%) | 13 | 11 (22–54%) | 19 | 0 | 35.1 | 8.5 | 530.6 | 3.2 | 16.2 | 56 | 22 |
| #29 S | 23.2 | 30 | 30 (89–100%) | 5 | 5 (7–34%) | 1 | 24 | 45.2 | 7.8 | 7976.8 | 27.6 | 74.1 | 480 | 274 |
| #29 S+ | 23.2 | 30 | 30 (89–100%) | 5 | 5 (7–34%) | 3 | 22 | 45.9 | 7.8 | 8035.9 | 20.7 | 71.4 | 480 | 434 |
| #30 L | 24.8 | 30 | 30 (89–100%) | 29 | 27 (74–97%) | 3 | 0 | 78.7 | 8.5 | 956.0 | 6.5 | 11.1 | 29 | 8 |
| #30 L+ | 24.4 | 30 | 30 (89–100%) | 26 | 25 (66–93%) | 5 | 0 | 73.7 | 8.5 | 902.1 | 9 | 11.3 | 26 | 8 |
| #30 S | 23.7 | 30 | 30 (89–100%) | 24 | 24 (63–90%) | 6 | 0 | 42.7 | 7.8 | 450.9 | 16.2 | 30.9 | 92 | 10 |
| #30 S+ | 24.7 | 30 | 30 (89–100%) | 28 | 28 (79–98%) | 2 | 0 | 43.4 | 7.8 | 554.9 | 23.2 | 31.9 | 98 | 10 |

### Shield and blast accounting

| Arm | Granted | Absorbed | Expired | Net | Peak | 100+ swaps | Skulls / tiles | Charge | Cascade HP |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| #29 L | 31328 | 20846 | 10482 | 0 | 237 | 0 | 2839 / 6072 | 1527 | 1158 |
| #29 L+ | 24894 | 17638 | 7256 | 0 | 383 | 0 | 2307 / 5412 | 1432 | 1165 |
| #29 S | 332090 | 259970 | 24174 | 47946 | 4241 | 121 | 10335 / 25496 | 7946 | 1640 |
| #29 S+ | 335856 | 257172 | 32795 | 45889 | 3924 | 114 | 10971 / 33165 | 11479 | 1902 |
| #30 L | 3574 | 2900 | 674 | 0 | 76 | 0 | 1757 / 3485 | 737 | 917 |
| #30 L+ | 3276 | 2726 | 550 | 0 | 52 | 0 | 1736 / 3436 | 712 | 664 |
| #30 S | 19969 | 17719 | 2250 | 0 | 115 | 0 | 4063 / 8248 | 1864 | 1015 |
| #30 S+ | 26568 | 23113 | 3455 | 0 | 200 | 0 | 4145 / 8657 | 2063 | 1072 |

### Ordinary drafts

| Arm | Screens | Rerolls | Picks | Keeps | Gunslinger | Survivor | Tactician | Demolitionist |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| #29 L | 101 | 0 | 95 | 6 | 15 | 10 | 0 | 6 |
| #29 L+ | 175 | 86 | 87 | 2 | 12 | 7 | 2 | 7 |
| #29 S | 120 | 0 | 113 | 7 | 10 | 16 | 12 | 10 |
| #29 S+ | 237 | 118 | 114 | 5 | 10 | 17 | 5 | 4 |
| #30 L | 119 | 0 | 104 | 15 | 18 | 13 | 6 | 9 |
| #30 L+ | 228 | 111 | 97 | 20 | 15 | 8 | 5 | 14 |
| #30 S | 116 | 0 | 102 | 14 | 9 | 16 | 13 | 10 |
| #30 S+ | 240 | 120 | 101 | 19 | 6 | 22 | 11 | 5 |

Each cell below counts offers / picks / offers passed over, including discarded reroll screens. A Keep is counted once above.

| Card | #30 L | #30 L+ | #30 S | #30 S+ |
| --- | --- | --- | --- | --- |
| bleed_t1 | 14/3/11 | 28/3/25 | 12/1/11 | 32/0/32 |
| bleed_t2 | 9/6/3 | 10/3/7 | 8/5/3 | 11/1/10 |
| bleed_t3 | 4/3/1 | 6/3/3 | 3/3/0 | 6/2/4 |
| chain_reaction_t1 | 32/0/32 | 48/0/48 | 32/0/32 | 49/0/49 |
| chain_reaction_t2 | 9/5/4 | 14/1/13 | 8/2/6 | 15/1/14 |
| chain_reaction_t3 | 3/1/2 | 6/2/4 | 3/1/2 | 6/2/4 |
| deadeye_t1 | 17/2/15 | 38/1/37 | 18/1/17 | 38/4/34 |
| deadeye_t2 | 7/4/3 | 16/3/13 | 7/5/2 | 17/5/12 |
| deadeye_t3 | 5/4/1 | 11/4/7 | 5/4/1 | 11/4/7 |
| double_attack_t1 | 17/1/16 | 26/5/21 | 17/0/17 | 33/2/31 |
| double_attack_t2 | 6/2/4 | 7/1/6 | 5/3/2 | 7/0/7 |
| double_attack_t3 | 3/1/2 | 6/2/4 | 3/2/1 | 7/2/5 |
| dynamite_t1 | 1/0/1 | 2/0/2 | 1/0/1 | 2/0/2 |
| dynamite_t2 | 7/3/4 | 20/4/16 | 6/3/3 | 22/4/18 |
| dynamite_t3 | 3/2/1 | 5/2/3 | 3/2/1 | 5/2/3 |
| guard_t1 | 17/1/16 | 25/0/25 | 17/3/14 | 27/2/25 |
| guard_t2 | 7/4/3 | 14/3/11 | 8/4/4 | 15/4/11 |
| guard_t3 | 4/3/1 | 5/2/3 | 4/3/1 | 6/1/5 |
| heal_t1 | 15/1/14 | 23/2/21 | 14/3/11 | 26/1/25 |
| heal_t2 | 3/2/1 | 9/3/6 | 4/3/1 | 13/4/9 |
| heal_t3 | 2/0/2 | 4/3/1 | 2/0/2 | 4/3/1 |
| high_noon_t1 | 17/4/13 | 30/4/26 | 17/2/15 | 35/4/31 |
| high_noon_t2 | 14/6/8 | 18/3/15 | 14/6/8 | 20/2/18 |
| high_noon_t3 | 2/2/0 | 6/4/2 | 2/2/0 | 6/3/3 |
| regeneration_t1 | 13/2/11 | 28/1/27 | 13/1/12 | 24/4/20 |
| regeneration_t2 | 7/2/5 | 12/3/9 | 8/5/3 | 10/2/8 |
| regeneration_t3 | 4/3/1 | 6/2/4 | 4/2/2 | 6/2/4 |
| shield_t1 | 5/1/4 | 15/1/14 | 5/2/3 | 19/5/14 |
| shield_t2 | 6/3/3 | 14/1/13 | 4/3/1 | 14/4/10 |
| shield_t3 | 4/3/1 | 10/3/7 | 4/3/1 | 9/3/6 |
| skull_explosion_t1 | 17/0/17 | 47/0/47 | 18/0/18 | 50/0/50 |
| skull_explosion_t2 | 12/6/6 | 21/2/19 | 11/4/7 | 22/3/19 |
| skull_explosion_t3 | 0/0/0 | 5/1/4 | 0/0/0 | 5/1/4 |
| snap_shot_t1 | 19/2/17 | 36/3/33 | 16/8/8 | 36/3/33 |
| snap_shot_t2 | 15/8/7 | 21/2/19 | 13/9/4 | 21/6/15 |
| snap_shot_t3 | 1/0/1 | 3/1/2 | 1/0/1 | 4/1/3 |
| strength_t1 | 11/1/10 | 27/3/24 | 10/0/10 | 25/4/21 |
| strength_t2 | 8/5/3 | 18/5/13 | 10/4/6 | 19/3/16 |
| strength_t3 | 1/1/0 | 1/0/1 | 1/1/0 | 1/0/1 |
| weak_t1 | 11/4/7 | 31/5/26 | 12/0/12 | 29/1/28 |
| weak_t2 | 4/2/2 | 10/4/6 | 4/1/3 | 11/4/7 |
| weak_t3 | 1/1/0 | 2/2/0 | 1/1/0 | 2/2/0 |

### Presets and one-card changes

| Loadout | Policy | Clears | Focus card | Used | Casts | First focus | Useful/10 | First | Waste | Unused | Length | Max | Dry |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| gunslinger short | L | 30 (89–100%) | chain_reaction_t2 | 21 | 25 | 6.2 | 33.8 | 5.2 | 3.4 | 0.0 | 8.0 | 14 | 6 |
| gunslinger pack | L | 30 (89–100%) | chain_reaction_t2 | 30 | 95 | 7.3 | 58.2 | 6.0 | 10.1 | 0.1 | 21.6 | 29 | 6 |
| gunslinger boss | L | 25 (66–93%) | chain_reaction_t2 | 30 | 114 | 8.4 | 55.2 | 6.5 | 11.6 | 0.1 | 34.5 | 43 | 6 |
| survivor short | L | 30 (89–100%) | heal_t2 | 4 | 4 | 7.5 | 20.0 | 6.6 | 4.5 | 0 | 9.3 | 17 | 5 |
| survivor pack | L | 30 (89–100%) | heal_t2 | 28 | 44 | 15.1 | 47.0 | 7.2 | 15.0 | 0 | 26.7 | 36 | 5 |
| survivor boss | L | 28 (79–98%) | heal_t2 | 30 | 116 | 12.3 | 58.9 | 7.2 | 15.2 | 0 | 43.0 | 59 | 8 |
| tactician short | L | 30 (89–100%) | guard_t2 | 5 | 5 | 9.4 | 13.5 | 5.5 | 2.2 | 0.9 | 10.9 | 21 | 6 |
| tactician pack | L | 30 (89–100%) | guard_t2 | 29 | 69 | 15.4 | 20.5 | 6.3 | 4.7 | 3.4 | 39.5 | 58 | 7 |
| tactician boss | L | 21 (52–83%) | guard_t2 | 30 | 162 | 11.2 | 26.6 | 6.1 | 6.4 | 4.1 | 51.4 | 71 | 8 |
| demolitionist short | L | 30 (89–100%) | shield_t2 | 7 | 7 | 8.6 | 16.3 | 6.2 | 1.8 | 0.2 | 10.1 | 20 | 7 |
| demolitionist pack | L | 30 (89–100%) | shield_t2 | 29 | 53 | 15.1 | 35.2 | 7.1 | 3.8 | 0.3 | 29.2 | 37 | 7 |
| demolitionist boss | L | 25 (66–93%) | shield_t2 | 30 | 130 | 12.8 | 40.4 | 7.4 | 4.2 | 0.8 | 47.6 | 64 | 8 |
| Survivor shield_t2 | L | 28 (79–98%) | shield_t2 | 30 | 116 | 12.3 | 50.3 | 7.2 | 5.4 | 0 | 43.0 | 59 | 8 |
| Survivor guard_t2 | L | 28 (79–98%) | guard_t2 | 30 | 149 | 10.7 | 50.3 | 7 | 5.4 | 0.8 | 42.9 | 59 | 8 |
| Survivor regeneration_t2 | L | 29 (83–99%) | regeneration_t2 | 30 | 151 | 10.7 | 64.7 | 7 | 21.4 | 0.1 | 43.2 | 59 | 8 |
| Chain 1 base | L | 24 (63–90%) | chain_reaction_t1 | 30 | 168 | 5.8 | 54.1 | 3.4 | 7.6 | 0.7 | 35.9 | 47 | 4 |
| Chain 1 slow | L | 18 (42–75%) | chain_reaction_t1 | 30 | 98 | 10.7 | 37.9 | 4.4 | 8.3 | 0.7 | 39.8 | 52 | 6 |
| Chain 2 base | L | 25 (66–93%) | chain_reaction_t2 | 30 | 114 | 8.4 | 55.2 | 6.5 | 11.6 | 0.1 | 34.5 | 43 | 6 |
| Chain 2 slow | L | 23 (59–88%) | chain_reaction_t2 | 30 | 65 | 13.6 | 38.4 | 8.7 | 10.6 | 0.3 | 37.6 | 50 | 6 |
| Chain 3 base | L | 26 (70–95%) | chain_reaction_t3 | 30 | 85 | 10.6 | 52.7 | 8.3 | 12 | 0.1 | 36.2 | 46 | 6 |
| Chain 3 slow | L | 20 (49–81%) | chain_reaction_t3 | 30 | 52 | 17.2 | 39.7 | 10.7 | 10.6 | 0.2 | 38.0 | 47 | 7 |
| Survivor chain_reaction_t3 | L | 30 (89–100%) | chain_reaction_t3 | 30 | 89 | 10.7 | 65.1 | 8.3 | 15.9 | 0 | 38.3 | 52 | 6 |
| Survivor skull_explosion_t3 | L | 29 (83–99%) | skull_explosion_t3 | 30 | 111 | 10.7 | 60.2 | 8.3 | 27.5 | 0 | 43.4 | 56 | 6 |
| Survivor dynamite_t3 | L | 28 (79–98%) | dynamite_t3 | 30 | 82 | 16.9 | 64.6 | 10 | 20.2 | 0 | 40.4 | 54 | 6 |
| Survivor chain_reaction_t3 ATK60 | L | 30 (89–100%) | chain_reaction_t3 | 24 | 25 | 9.9 | 106.0 | 7.9 | 26.9 | 0 | 13.8 | 23 | 6 |
| Survivor skull_explosion_t3 ATK60 | L | 29 (83–99%) | skull_explosion_t3 | 24 | 31 | 9.9 | 98.5 | 7.9 | 47.5 | 0 | 15.2 | 25 | 6 |
| Survivor dynamite_t3 ATK60 | L | 30 (89–100%) | dynamite_t3 | 17 | 18 | 14.6 | 76.9 | 9.1 | 22.6 | 0 | 16.1 | 27 | 7 |
| gunslinger short | S | 30 (89–100%) | chain_reaction_t2 | 17 | 18 | 7.4 | 30.0 | 5.3 | 6.2 | 0.2 | 7.9 | 12 | 5 |
| gunslinger pack | S | 30 (89–100%) | chain_reaction_t2 | 30 | 77 | 10.3 | 51.7 | 5.4 | 15.6 | 0.4 | 24.4 | 38 | 6 |
| gunslinger boss | S | 27 (74–97%) | chain_reaction_t2 | 30 | 97 | 12 | 58.9 | 5.3 | 12.0 | 1 | 35.6 | 49 | 5 |
| survivor short | S | 30 (89–100%) | heal_t2 | 6 | 6 | 8.7 | 22.2 | 6.3 | 4.8 | 0 | 9.3 | 14 | 5 |
| survivor pack | S | 30 (89–100%) | heal_t2 | 30 | 59 | 13.5 | 51.0 | 7.5 | 18.2 | 0 | 27.8 | 42 | 4 |
| survivor boss | S | 30 (89–100%) | heal_t2 | 30 | 153 | 10.9 | 67.0 | 6.5 | 16.7 | 0 | 47.1 | 69 | 5 |
| tactician short | S | 30 (89–100%) | guard_t2 | 23 | 38 | 6.8 | 20.7 | 5.0 | 4.2 | 1 | 13.1 | 30 | 5 |
| tactician pack | S | 30 (89–100%) | guard_t2 | 30 | 147 | 6.8 | 26.3 | 4.3 | 7.7 | 5.5 | 41.6 | 60 | 7 |
| tactician boss | S | 18 (42–75%) | guard_t2 | 30 | 266 | 6.0 | 31.1 | 4.4 | 5.8 | 4.9 | 58.1 | 83 | 7 |
| demolitionist short | S | 30 (89–100%) | shield_t2 | 23 | 32 | 7.8 | 22.1 | 5.0 | 0.6 | 0.7 | 13.2 | 28 | 8 |
| demolitionist pack | S | 30 (89–100%) | shield_t2 | 30 | 90 | 9.7 | 43.9 | 5.3 | 6.0 | 1.5 | 34.1 | 50 | 8 |
| demolitionist boss | S | 24 (63–90%) | shield_t2 | 30 | 203 | 7.5 | 50.8 | 5.1 | 5.1 | 2.6 | 52.6 | 75 | 8 |
| Survivor shield_t2 | S | 27 (74–97%) | shield_t2 | 30 | 178 | 7.8 | 60.2 | 5.5 | 9.3 | 0 | 46.7 | 68 | 11 |
| Survivor guard_t2 | S | 25 (66–93%) | guard_t2 | 30 | 237 | 6.1 | 52.9 | 5.0 | 7.8 | 1.2 | 45.9 | 57 | 7 |
| Survivor regeneration_t2 | S | 30 (89–100%) | regeneration_t2 | 30 | 184 | 9.4 | 72.0 | 6.2 | 25.5 | 0.0 | 46.6 | 62 | 4 |
| Chain 1 base | S | 22 (56–86%) | chain_reaction_t1 | 30 | 146 | 7.5 | 56.7 | 3.0 | 8.0 | 3.1 | 37.4 | 50 | 5 |
| Chain 1 slow | S | 21 (52–83%) | chain_reaction_t1 | 30 | 82 | 15.1 | 41.4 | 3.2 | 8.6 | 3.4 | 42.0 | 54 | 6 |
| Chain 2 base | S | 27 (74–97%) | chain_reaction_t2 | 30 | 97 | 12 | 58.9 | 5.3 | 12.0 | 1 | 35.6 | 49 | 5 |
| Chain 2 slow | S | 22 (56–86%) | chain_reaction_t2 | 30 | 53 | 19.8 | 42.6 | 5.6 | 15.9 | 1.3 | 42.2 | 52 | 6 |
| Chain 3 base | S | 27 (74–97%) | chain_reaction_t3 | 30 | 68 | 15.1 | 57.6 | 6.9 | 29.5 | 0.4 | 36.8 | 55 | 7 |
| Chain 3 slow | S | 27 (74–97%) | chain_reaction_t3 | 29 | 40 | 23.0 | 44.9 | 7.5 | 20.1 | 0.4 | 40.2 | 58 | 7 |
| Survivor chain_reaction_t3 | S | 28 (79–98%) | chain_reaction_t3 | 30 | 79 | 17.3 | 68.6 | 7.9 | 23.1 | 0 | 43.2 | 64 | 5 |
| Survivor skull_explosion_t3 | S | 28 (79–98%) | skull_explosion_t3 | 30 | 80 | 17.9 | 60.8 | 7.9 | 26.4 | 0 | 48.0 | 69 | 6 |
| Survivor dynamite_t3 | S | 29 (83–99%) | dynamite_t3 | 30 | 54 | 24.7 | 69.6 | 8.2 | 26.3 | 0 | 44.8 | 60 | 6 |
| Survivor chain_reaction_t3 ATK60 | S | 30 (89–100%) | chain_reaction_t3 | 21 | 21 | 13.4 | 109.9 | 7.8 | 43.1 | 0 | 15.0 | 24 | 5 |
| Survivor skull_explosion_t3 ATK60 | S | 30 (89–100%) | skull_explosion_t3 | 21 | 21 | 13.4 | 89.9 | 7.8 | 58.1 | 0 | 16.6 | 30 | 5 |
| Survivor dynamite_t3 ATK60 | S | 30 (89–100%) | dynamite_t3 | 11 | 11 | 16.6 | 80.5 | 8.2 | 49.2 | 0 | 17.6 | 33 | 5 |

### Solo El Diablo with Shield III and Strength III

| Loadout | Policy | Clears | Focus card | Used | Casts | First focus | Useful/10 | First | Waste | Unused | Length | Max | Dry |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| snap_shot_t3 | L | 29 (83–99%) | snap_shot_t3 | 30 | 67 | 10.8 | 33.5 | 8.6 | 3.7 | 0.2 | 28.2 | 44 | 10 |
| chain_reaction_t3 | L | 30 (89–100%) | chain_reaction_t3 | 30 | 58 | 10.2 | 45.4 | 8.3 | 2.7 | 0 | 23.6 | 36 | 9 |
| chain_reaction_t3 slow | L | 26 (70–95%) | chain_reaction_t3 | 30 | 37 | 16.9 | 31.9 | 12.0 | 1.4 | 0.0 | 26.2 | 37 | 6 |
| dynamite_t3 | L | 28 (79–98%) | dynamite_t3 | 30 | 54 | 15.6 | 31.2 | 11.8 | 3.9 | 0.1 | 29.3 | 51 | 8 |
| skull_explosion_t3 | L | 28 (79–98%) | skull_explosion_t3 | 30 | 69 | 10.3 | 38.0 | 8.4 | 3.6 | 0.1 | 27.1 | 39 | 8 |
| snap_shot_t3 | S | 28 (79–98%) | snap_shot_t3 | 30 | 88 | 9.9 | 48.0 | 6 | 8.6 | 0.1 | 29.1 | 44 | 10 |
| chain_reaction_t3 | S | 28 (79–98%) | chain_reaction_t3 | 30 | 50 | 16.0 | 52.1 | 6.5 | 2.9 | 0.1 | 28.9 | 39 | 10 |
| chain_reaction_t3 slow | S | 26 (70–95%) | chain_reaction_t3 | 25 | 27 | 22.8 | 40.7 | 6.9 | 0.9 | 0.1 | 31.6 | 46 | 12 |
| dynamite_t3 | S | 29 (83–99%) | dynamite_t3 | 27 | 42 | 20.1 | 40.1 | 6.8 | 3.3 | 0.2 | 33.0 | 43 | 12 |
| skull_explosion_t3 | S | 30 (89–100%) | skull_explosion_t3 | 30 | 49 | 16.2 | 44.1 | 6.5 | 4.9 | 0.2 | 31.3 | 50 | 10 |

### Tier III Survivor stress cases

| Loadout | Policy | Clears | Focus card | Used | Casts | First focus | Useful/10 | First | Waste | Unused | Length | Max | Dry |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| late chain_reaction_t3 | L | 30 (89–100%) | chain_reaction_t3 | 30 | 57 | 12.3 | 164.9 | 8.8 | 46.0 | 0 | 28.3 | 44 | 5 |
| late skull_explosion_t3 | L | 30 (89–100%) | skull_explosion_t3 | 30 | 69 | 12.5 | 147.1 | 8.9 | 94.8 | 0 | 34.6 | 51 | 7 |
| late dynamite_t3 | L | 30 (89–100%) | dynamite_t3 | 29 | 51 | 17.1 | 154.7 | 10.3 | 81 | 0 | 32.7 | 45 | 9 |
| wounded heal_t3 | L | 22 (56–86%) | heal_t3 | 29 | 78 | 15.9 | 66.9 | 10 | 11.0 | 0 | 38.1 | 51 | 6 |
| wounded shield_t3 | L | 20 (49–81%) | shield_t3 | 30 | 83 | 15.2 | 56.0 | 9.8 | 10.1 | 0 | 36.4 | 48 | 7 |
| wounded regeneration_t3 | L | 25 (66–93%) | regeneration_t3 | 30 | 91 | 15.2 | 72.4 | 9.8 | 11.5 | 0.0 | 39.3 | 54 | 6 |
| wounded guard_t3 | L | 16 (36–70%) | guard_t3 | 30 | 96 | 13.8 | 54.9 | 9.3 | 10.4 | 0.5 | 35.3 | 48 | 6 |
| shielded snap_shot_t3 | L | 28 (79–98%) | snap_shot_t3 | 30 | 153 | 11.3 | 61.3 | 10 | 19 | 0 | 43.5 | 55 | 7 |
| shielded deadeye_t3 | L | 29 (83–99%) | deadeye_t3 | 30 | 138 | 12.3 | 58.9 | 10.9 | 19.3 | 0 | 45.0 | 57 | 6 |
| shielded high_noon_t3 | L | 29 (83–99%) | high_noon_t3 | 30 | 100 | 14.7 | 58.7 | 12.2 | 27.8 | 0 | 44.5 | 59 | 7 |
| late chain_reaction_t3 | S | 30 (89–100%) | chain_reaction_t3 | 30 | 60 | 15.2 | 154.4 | 8.1 | 74.0 | 0 | 30.7 | 42 | 6 |
| late skull_explosion_t3 | S | 30 (89–100%) | skull_explosion_t3 | 30 | 71 | 15.6 | 139.3 | 8.1 | 135.1 | 0 | 35.4 | 43 | 6 |
| late dynamite_t3 | S | 30 (89–100%) | dynamite_t3 | 29 | 36 | 20.3 | 147.9 | 8.6 | 115.3 | 0 | 31.4 | 51 | 6 |
| wounded heal_t3 | S | 29 (83–99%) | heal_t3 | 30 | 128 | 10.1 | 74.9 | 7.6 | 13.9 | 0 | 45.9 | 62 | 7 |
| wounded shield_t3 | S | 23 (59–88%) | shield_t3 | 30 | 138 | 8.3 | 60.3 | 6.7 | 13.1 | 0 | 43.7 | 62 | 9 |
| wounded regeneration_t3 | S | 28 (79–98%) | regeneration_t3 | 30 | 130 | 8.3 | 81.6 | 6.7 | 16.0 | 0.0 | 43.3 | 62 | 5 |
| wounded guard_t3 | S | 15 (33–67%) | guard_t3 | 30 | 147 | 7.7 | 53.7 | 6.2 | 9.3 | 0.5 | 39.4 | 55 | 5 |
| shielded snap_shot_t3 | S | 29 (83–99%) | snap_shot_t3 | 30 | 175 | 9.3 | 68.8 | 8.2 | 24.7 | 0 | 49.8 | 62 | 7 |
| shielded deadeye_t3 | S | 29 (83–99%) | deadeye_t3 | 30 | 161 | 10.5 | 65.5 | 9.1 | 28.4 | 0 | 50.9 | 66 | 7 |
| shielded high_noon_t3 | S | 29 (83–99%) | high_noon_t3 | 30 | 123 | 13.1 | 67.3 | 10.8 | 33.1 | 0 | 51.1 | 66 | 7 |

## Verification

Node 22.24.0 with npm ci, 176 passing tests, both TypeScript projects and the Vite production build. The final local unseeded smoke batches used a 15-level cap, unrestricted tiers, no rerolls and 120 swaps per encounter. The 25-run batch reached 15 in 24 runs, cleared it in 22 and lost three, mean level 14.88. The 100-run batch reached 15 in 99 runs, cleared it in 98 and lost two, mean 14.94. Neither had a timeout or error. These are separate from the seeded data above.

Chromium desktop and emulated touch viewports exercised Settings, selection, a legal swap, switching trios with identical starting boards, a forced terminal fixture, replay and exit. Normal local storage and board contents matched after exit. External network requests were blocked. Physical phone and Safari behavior remain unverified.

Mermaid 11.17.2 rendered all four README diagrams in Chromium. Checked the SVG text and edge label bounds against the transition modules and adapter. Moving competing self-loop labels into notes preserved both rules. Final renders have no overlapping edge labels.

| Render | Runtime behavior checked |
|---|---|
| [Run](run.png) | Boot can restore either draft directly. Idle preset entry suspends the run. Result replay re-enters a preset. Exit restores the campaign and random source. |
| [Stage](stage.png) | Only campaign outcomes advance to rewards or cap settlement. Valid rerolls debit and save once. Invalid choices preserve offers. |
| [Match](match.png) | Living targets can change during resolution. Hero death wins ties. Preset settlement clears duel effects locally. |
| [Turn](turn.png) | Clear and cast loops precede handoff. Weak ticks on side change. Regeneration ticks on both extra and switched turns. Player-ready saves skip presets. |
