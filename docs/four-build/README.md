# Four-build presets and historical #30 diagnostics

Follow the [local launch and preset instructions](../../README.md#try-the-four-builds-locally). Screenshots below show the same Tier II Demolitionist pack, seed 30030, in Chromium.

| Viewport | Selector | Encounter |
|---|---|---|
| 1366 × 820 | [Desktop](desktop-choose.png) | [Desktop](desktop-play.png) |
| 390 × 844 | [Mobile](mobile-choose.png) | [Mobile](mobile-play.png) |
| 320 × 568 | [Compact](small-choose.png) | [Compact](small-play.png) |

## #30 evidence from 2026-12-21

The gameplay and balance reviewers checked commit `0fed87c` on 2026-12-21. They reproduced the save cutoff and identified premature damage rounding, Weak duration and prevention mismatches, lifecycle diagram issues and measurement gaps. The corrected #30 evidence was recorded in `6fa0e15` that day. All four branch suites were rerun with the corrected mechanics and telemetry. The unchanged merged #29 control data was retained after independent reproduction. These records describe the tested revisions.

| Branch suite | Attempts | Clears | Deaths | Limits / errors |
|---|---:|---:|---:|---:|
| Campaign to level 25 | 120 | 104 | 16 | 0 / 0 |
| Presets and variants | 1,620 | 1,472 | 148 | 0 / 0 |
| Solo boss | 300 | 282 | 18 | 0 / 0 |
| Stress fixtures | 600 | 531 | 69 | 0 / 0 |

Campaigns reached a mean level of 24.39. Of 107 that reached 25, 104 cleared it. The baseline mean was 21.59, with 39 reaching 25 and 36 clearing it. Only six and eight defensive pairs resolved at 25 in the two reroll conditions. If all unresolved baseline games would eventually win or lose, the branch advantage ranges from −5 to +19 clears for S and +1 to +23 for S+ before sampling uncertainty. Each policy reuses the same 30 indices. Lengths and HP rates are descriptive, without confidence intervals.

## What the offline diagnostics suggest

The experimental catalog cleared 25 in **104 of 120** campaigns. The remaining 16 ended in defeat, including five at level 20 and three at level 25. All 120 cleared level 15. On merged #29, 36 cleared 25, 38 died and **46 were incomplete** at the per-encounter limit. No runs targeted level 100. The recorded evidence here comes from deterministic engine diagnostics.

- **Stalls deserve a separate measure.** All 46 incomplete runs used survival-first play, 44 on level 23 and two on level 21. Baseline S+ index 16 went 434 consecutive player swaps without HP loss. The new maximum was 10. Fights still lasted up to 98 swaps on S+ and 92 on S. Combined shield peaked at 202 on the branch versus 4,241 on baseline. Lower grants look promising, but role, AI and damage changes prevent attributing this difference to shield alone. Exposure differs across arms, and cap 25 misses later shield upgrades.
- **Each build can win.** In the Tier II boss wave Gunslinger cleared 25/30 L and 27/30 S without Green. Tactician cleared 19 and 17 respectively and took longest under S, averaging 56.9 swaps. Survivor cleared 28 and 30. Demolitionist cleared 25 and 24. Ask testers whether the longer control fights feel worthwhile before tuning.
- **Healing versus protection.** With 63 missing HP, survival-first Survivor III cleared 29 with Heal, 28 with Regeneration, 23 with Shield and 15 with Guard. Guard III scores 118 in theory but cannot recover missing HP. That starting condition favors healing. Full-health Tier II comparisons are closer. The tier change prevents isolating the starting deficit.
- **Red versus Blue.** Chain III scores 196 versus Snap Shot III at 120. In solo boss trials it shortened L fights from 28.4 to 23.6 swaps, with only one additional clear. S cleared 28 with either. On a shielded boss wave Deadeye III and Snap Shot III also had similar clear counts, but only 16/138 L and 6/161 S Deadeye executions encountered shield, in 13 and four trials respectively. The fixture cannot establish equivalence. The L policy seeks Red, so the speed comparison is policy-sensitive. At 60 ATK on a level 60 wave all three Red choices cleared every trial. Skull Explosion had more combined waste than Chain. Its guaranteed base addresses low-skull boards, but the capped score of 120 across tiers does not establish an upgrade preference.
- **Separate cost sensitivity.** The ordinary game keeps Chain at 6/8/11. Only the slow diagnostic arm changes it to 11/15/18, scoring 98/108/120. In Gunslinger III under S it fired 40 times versus 68 and the first cast moved from 15.1 to 23 swaps among users. Clear counts stayed at 27. Under L clears fell from 26 to 20. All six paired intervals include zero. Retain the proposal pending human feedback and larger comparisons.

## Reproduce the offline diagnostics

From the recorded #30 revision after `npm ci` under Node 22, run the following in Bash. Each output line is one trial with per-level lengths, offers, picks, cast counts and accounting. The baseline export uses the identical decision policy and driver with its own unmodified engine, drafts, AI and tracker.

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

Campaigns use seed 30030, indices 0–29, independent source streams per level, ordinary drafts, cap 25 and a 480-player-swap limit per encounter. **L** prioritizes lethal moves and Red charge. **S** prioritizes extra turns and sustain against the strongest threat. **+** rerolls once per draft when affordable, regardless of offer quality. Build counts are campaigns ever holding the three colors, so they can overlap. The counts measure colors actually equipped, not exact trios or all attainable offers. Baseline Blue served defense, so identical policies can favor different roles. Different catalogs change draft pools and outcomes even under the same policy.

Preset seeds are 30030–30059 per row. The default trios are Tier II. Survivor substitutions and Chain cost trials use the boss wave. ATK60 changes only hero attack at level 15. Late uses the actual level 60 lineup, 600 HP, 60 ATK and 1× power. Wounded starts at 117/180 HP. Shielded gives El Diablo 40 opening shield. Solo removes his two allies and holds the two other slots constant. The Tier II Gunslinger boss and Chain II base rows deliberately repeat the same inputs. No preset trial timed out, so deaths equal 30 minus clears per row. Reused seeds and repeated controls are not independent samples. Presets share one stream across targets, refills and enemy choices. Chain draws can change later boards. The level 60 fixture holds power at 1×. High-power behavior is checked separately by regressions.

### Reading the tables

- Clear counts show 95% Wilson intervals for observed clears per 30 attempts. A limit is an unresolved outcome. The paired table separately excludes unresolved pairs using [conservative paired bounds](../../playtest/paired-stats.ts). Small samples, multiple comparisons and heavy baseline censoring make defensive level 25 comparisons inconclusive. Intervals cover seed variation only.
- Useful/10 is pooled hero card HP dealt, restored or prevented per ten player swaps, excluding ordinary skull damage and crediting modifier increments once. First is the mean first hero cast swap among trials with casts. Used counts trials executing the named card. Ready counts charges spent at wave start. Executed counts calls that actually begin, and First focus conditions on execution. For example, wounded Guard III was ready 96/147 times L/S and executed 93/144 times. A lethal earlier card cancels later calls. The older baseline exposes only ready events, but the first card in each wave executes. Useful/10 combines the whole tray and does not estimate individual efficiency.
- Waste averages hero card overkill plus overheal per trial. Unused averages untriggered status expiries or replacements. Length averages player swaps per encounter, including incomplete ones. Max is the longest encounter. Dry is the longest consecutive stretch in one encounter with zero HP lost by either side, including enemy responses. Healing does not mask a loss.
- Shield totals cover both sides. Net equals opening balance plus grants less actual absorption and expiry, leaving shield stranded at cutoff. Peak includes the opening balance. The driver checks final net against both sides after each trial. The 30 Deadeye trials per policy opened with 1,200 shield total, absorbed 1,200, granted and expired zero, peaked at 40 per fight and ended at zero. Skulls / tiles measures actual hero blast density. Charge counts raw eligible captured gems before overflow. Cascade HP measures player skull damage following a blast in the same player swap, a proxy that cannot isolate causal refill value. No bonus is added to designer scores.
- Low-skull, lethal mid-chain, multi-hit, Guard, shield bypass, status timing and cleanup cases also have deterministic [effect tests](../../playtest/four-build.test.ts) and [shared card tests](../../playtest/shared-cards.test.ts). Human readability and preference remain open. Weak now spends one turn per affected-side action, including extras. The first-survivor area repeat rule remains a question for testers.

### Paired clear differences

| Comparison | Policy | Resolved pairs | First only | Second only | Difference pp | 95% interval pp |
|---|---|---|---|---|---|---|
| #30 vs #29 hold L15 | lethal-first | 30 | 4 | 0 | 13.33 | -10.55 to 33.26 |
| #30 vs #29 hold L25 | lethal-first | 30 | 12 | 0 | 40 | 7.11 to 61.85 |
| #30 vs #29 reroll L15 | lethal-first | 30 | 12 | 0 | 40 | 7.11 to 61.85 |
| #30 vs #29 reroll L25 | lethal-first | 30 | 14 | 0 | 46.67 | 12.59 to 68 |
| Chain base vs slow T1 | lethal-first | 30 | 8 | 3 | 16.67 | -18.16 to 46.87 |
| Chain base vs slow T2 | lethal-first | 30 | 6 | 4 | 6.67 | -26.65 to 38.12 |
| Chain base vs slow T3 | lethal-first | 30 | 9 | 3 | 20 | -15.85 to 50.35 |
| Solo Chain vs Snap III | lethal-first | 30 | 1 | 0 | 3.33 | -13.55 to 19.46 |
| #30 vs #29 hold L15 | survival-first | 30 | 0 | 0 | 0 | -13.6 to 13.6 |
| #30 vs #29 hold L25 | survival-first | 6 | 0 | 1 | -16.67 | -69.13 to 51.62 |
| #30 vs #29 reroll L15 | survival-first | 30 | 0 | 0 | 0 | -13.6 to 13.6 |
| #30 vs #29 reroll L25 | survival-first | 8 | 3 | 1 | 25 | -50.95 to 79 |
| Chain base vs slow T1 | survival-first | 30 | 9 | 8 | 3.33 | -35.33 to 41.13 |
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
| #30 L | 24.8 | 30 | 30 (89–100%) | 29 | 27 (74–97%) | 3 | 0 | 78.7 | 8.5 | 956.0 | 6.9 | 11.1 | 29 | 8 |
| #30 L+ | 24.4 | 30 | 30 (89–100%) | 26 | 25 (66–93%) | 5 | 0 | 73.7 | 8.5 | 900.4 | 9.2 | 11.3 | 26 | 8 |
| #30 S | 23.7 | 30 | 30 (89–100%) | 24 | 24 (63–90%) | 6 | 0 | 42.7 | 7.8 | 451.5 | 16.4 | 30.9 | 92 | 10 |
| #30 S+ | 24.7 | 30 | 30 (89–100%) | 28 | 28 (79–98%) | 2 | 0 | 43.3 | 7.8 | 551.7 | 24.1 | 31.8 | 98 | 10 |

### Shield and blast accounting

| Arm | Granted | Absorbed | Expired | Net | Peak | 100+ swaps | Skulls / tiles | Charge | Cascade HP |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| #29 L | 31328 | 20846 | 10482 | 0 | 237 | 0 | 2839 / 6072 | 1527 | 1158 |
| #29 L+ | 24894 | 17638 | 7256 | 0 | 383 | 0 | 2307 / 5412 | 1432 | 1165 |
| #29 S | 332090 | 259970 | 24174 | 47946 | 4241 | 121 | 10335 / 25496 | 7946 | 1640 |
| #29 S+ | 335856 | 257172 | 32795 | 45889 | 3924 | 114 | 10971 / 33165 | 11479 | 1902 |
| #30 L | 3574 | 2900 | 674 | 0 | 76 | 0 | 1757 / 3485 | 737 | 917 |
| #30 L+ | 3276 | 2729 | 547 | 0 | 51 | 0 | 1736 / 3436 | 712 | 664 |
| #30 S | 19901 | 17690 | 2211 | 0 | 117 | 0 | 4055 / 8236 | 1863 | 1015 |
| #30 S+ | 26027 | 22611 | 3416 | 0 | 202 | 0 | 4095 / 8548 | 2020 | 1072 |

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
| #30 S+ | 238 | 119 | 100 | 19 | 6 | 21 | 11 | 5 |

Each cell below counts offers / picks / offers passed over, including discarded reroll screens. A Keep is counted once above.

| Card | #30 L | #30 L+ | #30 S | #30 S+ |
| --- | --- | --- | --- | --- |
| bleed_t1 | 14/3/11 | 28/3/25 | 12/1/11 | 31/0/31 |
| bleed_t2 | 9/6/3 | 10/3/7 | 8/5/3 | 11/1/10 |
| bleed_t3 | 4/3/1 | 6/3/3 | 3/3/0 | 6/2/4 |
| chain_reaction_t1 | 32/0/32 | 48/0/48 | 32/0/32 | 49/0/49 |
| chain_reaction_t2 | 9/5/4 | 14/1/13 | 8/2/6 | 15/1/14 |
| chain_reaction_t3 | 3/1/2 | 6/2/4 | 3/1/2 | 6/2/4 |
| deadeye_t1 | 17/2/15 | 38/1/37 | 18/1/17 | 38/4/34 |
| deadeye_t2 | 7/4/3 | 16/3/13 | 7/5/2 | 17/5/12 |
| deadeye_t3 | 5/4/1 | 11/4/7 | 5/4/1 | 11/4/7 |
| double_attack_t1 | 17/1/16 | 26/5/21 | 17/0/17 | 32/2/30 |
| double_attack_t2 | 6/2/4 | 7/1/6 | 5/3/2 | 7/0/7 |
| double_attack_t3 | 3/1/2 | 6/2/4 | 3/2/1 | 7/2/5 |
| dynamite_t1 | 1/0/1 | 2/0/2 | 1/0/1 | 2/0/2 |
| dynamite_t2 | 7/3/4 | 20/4/16 | 6/3/3 | 21/4/17 |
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
| shield_t1 | 5/1/4 | 15/1/14 | 5/2/3 | 18/4/14 |
| shield_t2 | 6/3/3 | 14/1/13 | 4/3/1 | 14/4/10 |
| shield_t3 | 4/3/1 | 10/3/7 | 4/3/1 | 9/3/6 |
| skull_explosion_t1 | 17/0/17 | 47/0/47 | 18/0/18 | 49/0/49 |
| skull_explosion_t2 | 12/6/6 | 21/2/19 | 11/4/7 | 22/3/19 |
| skull_explosion_t3 | 0/0/0 | 5/1/4 | 0/0/0 | 5/1/4 |
| snap_shot_t1 | 19/2/17 | 36/3/33 | 16/8/8 | 36/3/33 |
| snap_shot_t2 | 15/8/7 | 21/2/19 | 13/9/4 | 20/6/14 |
| snap_shot_t3 | 1/0/1 | 3/1/2 | 1/0/1 | 4/1/3 |
| strength_t1 | 11/1/10 | 27/3/24 | 10/0/10 | 25/4/21 |
| strength_t2 | 8/5/3 | 18/5/13 | 10/4/6 | 19/3/16 |
| strength_t3 | 1/1/0 | 1/0/1 | 1/1/0 | 1/0/1 |
| weak_t1 | 11/4/7 | 31/5/26 | 12/0/12 | 29/1/28 |
| weak_t2 | 4/2/2 | 10/4/6 | 4/1/3 | 11/4/7 |
| weak_t3 | 1/1/0 | 2/2/0 | 1/1/0 | 2/2/0 |

### Presets and one-card changes

| Loadout | Policy | Clears | Focus card | Used | Ready | Executed | First focus | Useful/10 | First | Waste | Unused | Length | Max | Dry |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| gunslinger short | L | 30 (89–100%) | chain_reaction_t2 | 21 | 25 | 25 | 6.2 | 33.7 | 5.2 | 3.2 | 0.0 | 8.0 | 14 | 6 |
| gunslinger pack | L | 30 (89–100%) | chain_reaction_t2 | 30 | 95 | 95 | 7.3 | 57.7 | 6.0 | 9.9 | 0.1 | 21.7 | 29 | 6 |
| gunslinger boss | L | 25 (66–93%) | chain_reaction_t2 | 30 | 114 | 114 | 8.4 | 53.7 | 6.5 | 11.3 | 0.1 | 35.2 | 51 | 6 |
| survivor short | L | 30 (89–100%) | heal_t2 | 4 | 4 | 4 | 7.5 | 20.0 | 6.6 | 4.5 | 0 | 9.3 | 17 | 5 |
| survivor pack | L | 30 (89–100%) | heal_t2 | 28 | 44 | 43 | 15.1 | 47.0 | 7.2 | 15.0 | 0 | 26.7 | 36 | 5 |
| survivor boss | L | 28 (79–98%) | heal_t2 | 30 | 116 | 114 | 12.3 | 58.9 | 7.2 | 15.2 | 0 | 43.0 | 59 | 8 |
| tactician short | L | 30 (89–100%) | guard_t2 | 5 | 5 | 5 | 9.4 | 13.4 | 5.5 | 2.2 | 1.0 | 10.9 | 21 | 6 |
| tactician pack | L | 30 (89–100%) | guard_t2 | 29 | 69 | 69 | 15.4 | 20.2 | 6.3 | 4.7 | 3.6 | 39.5 | 58 | 7 |
| tactician boss | L | 19 (46–78%) | guard_t2 | 30 | 161 | 159 | 11.2 | 26.3 | 6.1 | 6.3 | 4.5 | 51.0 | 71 | 8 |
| demolitionist short | L | 30 (89–100%) | shield_t2 | 7 | 7 | 7 | 8.6 | 16.2 | 6.2 | 1.9 | 0.2 | 10.1 | 20 | 7 |
| demolitionist pack | L | 30 (89–100%) | shield_t2 | 29 | 53 | 53 | 15.1 | 35.1 | 7.1 | 3.4 | 0.3 | 29.2 | 37 | 7 |
| demolitionist boss | L | 25 (66–93%) | shield_t2 | 30 | 129 | 129 | 12.8 | 40.0 | 7.4 | 3.8 | 0.8 | 47.7 | 64 | 8 |
| Survivor shield_t2 | L | 28 (79–98%) | shield_t2 | 30 | 116 | 114 | 12.3 | 50.3 | 7.2 | 5.4 | 0 | 43.0 | 59 | 8 |
| Survivor guard_t2 | L | 28 (79–98%) | guard_t2 | 30 | 149 | 146 | 10.7 | 50.3 | 7 | 5.4 | 0.8 | 42.9 | 59 | 8 |
| Survivor regeneration_t2 | L | 29 (83–99%) | regeneration_t2 | 30 | 151 | 148 | 10.7 | 64.7 | 7 | 21.4 | 0.1 | 43.2 | 59 | 8 |
| Chain 1 base | L | 23 (59–88%) | chain_reaction_t1 | 30 | 171 | 171 | 5.8 | 53.4 | 3.4 | 6.1 | 0.7 | 36.5 | 47 | 4 |
| Chain 1 slow | L | 18 (42–75%) | chain_reaction_t1 | 30 | 98 | 98 | 10.7 | 37.5 | 4.4 | 6.9 | 0.7 | 40.0 | 52 | 6 |
| Chain 2 base | L | 25 (66–93%) | chain_reaction_t2 | 30 | 114 | 114 | 8.4 | 53.7 | 6.5 | 11.3 | 0.1 | 35.2 | 51 | 6 |
| Chain 2 slow | L | 23 (59–88%) | chain_reaction_t2 | 30 | 66 | 66 | 13.6 | 38.2 | 8.7 | 10.4 | 0.3 | 37.7 | 50 | 6 |
| Chain 3 base | L | 26 (70–95%) | chain_reaction_t3 | 30 | 85 | 85 | 10.6 | 52.7 | 8.3 | 12.1 | 0.1 | 36.2 | 46 | 6 |
| Chain 3 slow | L | 20 (49–81%) | chain_reaction_t3 | 30 | 52 | 52 | 17.2 | 39.8 | 10.7 | 10.7 | 0.2 | 38.0 | 47 | 7 |
| Survivor chain_reaction_t3 | L | 30 (89–100%) | chain_reaction_t3 | 30 | 89 | 89 | 10.7 | 65.1 | 8.3 | 15.9 | 0 | 38.3 | 52 | 6 |
| Survivor skull_explosion_t3 | L | 29 (83–99%) | skull_explosion_t3 | 30 | 111 | 111 | 10.7 | 60.2 | 8.3 | 27.5 | 0 | 43.4 | 56 | 6 |
| Survivor dynamite_t3 | L | 28 (79–98%) | dynamite_t3 | 30 | 82 | 82 | 16.9 | 64.6 | 10 | 20.2 | 0 | 40.4 | 54 | 6 |
| Survivor chain_reaction_t3 ATK60 | L | 30 (89–100%) | chain_reaction_t3 | 24 | 25 | 25 | 9.9 | 106.0 | 7.9 | 26.9 | 0 | 13.8 | 23 | 6 |
| Survivor skull_explosion_t3 ATK60 | L | 29 (83–99%) | skull_explosion_t3 | 24 | 31 | 31 | 9.9 | 98.5 | 7.9 | 47.5 | 0 | 15.2 | 25 | 6 |
| Survivor dynamite_t3 ATK60 | L | 30 (89–100%) | dynamite_t3 | 17 | 18 | 18 | 14.6 | 76.9 | 9.1 | 22.6 | 0 | 16.1 | 27 | 7 |
| gunslinger short | S | 30 (89–100%) | chain_reaction_t2 | 17 | 18 | 18 | 7.4 | 28.8 | 5.3 | 7.5 | 0.2 | 8.2 | 14 | 5 |
| gunslinger pack | S | 30 (89–100%) | chain_reaction_t2 | 30 | 77 | 77 | 10.3 | 51.0 | 5.4 | 16.5 | 0.4 | 24.5 | 38 | 6 |
| gunslinger boss | S | 27 (74–97%) | chain_reaction_t2 | 30 | 99 | 99 | 12 | 58.2 | 5.3 | 11.2 | 1 | 35.7 | 49 | 5 |
| survivor short | S | 30 (89–100%) | heal_t2 | 5 | 6 | 5 | 8.8 | 22.2 | 6.3 | 4.8 | 0 | 9.3 | 14 | 5 |
| survivor pack | S | 30 (89–100%) | heal_t2 | 30 | 59 | 59 | 13.5 | 51.0 | 7.5 | 18.2 | 0 | 27.8 | 42 | 4 |
| survivor boss | S | 30 (89–100%) | heal_t2 | 30 | 153 | 151 | 10.9 | 67.0 | 6.5 | 16.7 | 0 | 47.1 | 69 | 5 |
| tactician short | S | 30 (89–100%) | guard_t2 | 23 | 38 | 37 | 6.8 | 20.1 | 5.0 | 4.2 | 1.2 | 13.1 | 30 | 5 |
| tactician pack | S | 30 (89–100%) | guard_t2 | 30 | 147 | 147 | 6.8 | 25.9 | 4.3 | 7.7 | 5.7 | 41.6 | 60 | 7 |
| tactician boss | S | 17 (39–73%) | guard_t2 | 30 | 263 | 262 | 6.0 | 30.3 | 4.4 | 5.5 | 5.3 | 56.9 | 81 | 7 |
| demolitionist short | S | 30 (89–100%) | shield_t2 | 23 | 32 | 32 | 7.8 | 22.0 | 5.0 | 0.5 | 0.7 | 13.2 | 28 | 8 |
| demolitionist pack | S | 30 (89–100%) | shield_t2 | 30 | 91 | 91 | 9.7 | 43.9 | 5.3 | 5.5 | 1.5 | 34.1 | 50 | 8 |
| demolitionist boss | S | 24 (63–90%) | shield_t2 | 30 | 205 | 205 | 7.5 | 50.5 | 5.1 | 4.1 | 2.6 | 52.9 | 75 | 8 |
| Survivor shield_t2 | S | 27 (74–97%) | shield_t2 | 30 | 178 | 177 | 7.8 | 60.2 | 5.5 | 9.3 | 0 | 46.7 | 68 | 11 |
| Survivor guard_t2 | S | 25 (66–93%) | guard_t2 | 30 | 237 | 237 | 6.1 | 52.9 | 5.0 | 7.8 | 1.2 | 45.9 | 57 | 7 |
| Survivor regeneration_t2 | S | 30 (89–100%) | regeneration_t2 | 30 | 184 | 184 | 9.4 | 72.0 | 6.2 | 25.5 | 0.0 | 46.6 | 62 | 4 |
| Chain 1 base | S | 21 (52–83%) | chain_reaction_t1 | 30 | 146 | 146 | 7.5 | 55.7 | 3.0 | 6.5 | 3.0 | 37.3 | 49 | 5 |
| Chain 1 slow | S | 20 (49–81%) | chain_reaction_t1 | 30 | 83 | 83 | 15.1 | 40.3 | 3.2 | 8.1 | 3.2 | 42.4 | 54 | 6 |
| Chain 2 base | S | 27 (74–97%) | chain_reaction_t2 | 30 | 99 | 99 | 12 | 58.2 | 5.3 | 11.2 | 1 | 35.7 | 49 | 5 |
| Chain 2 slow | S | 22 (56–86%) | chain_reaction_t2 | 30 | 53 | 53 | 19.8 | 42.3 | 5.6 | 15.4 | 1.3 | 42.2 | 52 | 6 |
| Chain 3 base | S | 27 (74–97%) | chain_reaction_t3 | 30 | 68 | 68 | 15.1 | 57.8 | 6.9 | 30.2 | 0.4 | 36.7 | 55 | 7 |
| Chain 3 slow | S | 27 (74–97%) | chain_reaction_t3 | 29 | 40 | 40 | 23.0 | 45.0 | 7.5 | 20.4 | 0.4 | 40.2 | 58 | 7 |
| Survivor chain_reaction_t3 | S | 28 (79–98%) | chain_reaction_t3 | 30 | 79 | 79 | 17.3 | 68.6 | 7.9 | 23.1 | 0 | 43.2 | 64 | 5 |
| Survivor skull_explosion_t3 | S | 28 (79–98%) | skull_explosion_t3 | 30 | 80 | 80 | 17.9 | 60.8 | 7.9 | 26.4 | 0 | 48.0 | 69 | 6 |
| Survivor dynamite_t3 | S | 29 (83–99%) | dynamite_t3 | 30 | 54 | 54 | 24.7 | 69.6 | 8.2 | 26.3 | 0 | 44.8 | 60 | 6 |
| Survivor chain_reaction_t3 ATK60 | S | 30 (89–100%) | chain_reaction_t3 | 21 | 21 | 21 | 13.4 | 109.9 | 7.8 | 43.1 | 0 | 15.0 | 24 | 5 |
| Survivor skull_explosion_t3 ATK60 | S | 30 (89–100%) | skull_explosion_t3 | 21 | 21 | 21 | 13.4 | 89.9 | 7.8 | 58.1 | 0 | 16.6 | 30 | 5 |
| Survivor dynamite_t3 ATK60 | S | 30 (89–100%) | dynamite_t3 | 11 | 11 | 11 | 16.6 | 80.5 | 8.2 | 49.2 | 0 | 17.6 | 33 | 5 |

### Solo El Diablo with Shield III and Strength III

| Loadout | Policy | Clears | Focus card | Used | Ready | Executed | First focus | Useful/10 | First | Waste | Unused | Length | Max | Dry |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| snap_shot_t3 | L | 29 (83–99%) | snap_shot_t3 | 30 | 67 | 67 | 10.8 | 33.2 | 8.6 | 3.5 | 0.2 | 28.4 | 44 | 10 |
| chain_reaction_t3 | L | 30 (89–100%) | chain_reaction_t3 | 30 | 58 | 58 | 10.2 | 45.4 | 8.3 | 2.7 | 0 | 23.6 | 36 | 9 |
| chain_reaction_t3 slow | L | 26 (70–95%) | chain_reaction_t3 | 30 | 37 | 37 | 16.9 | 31.9 | 12.0 | 1.4 | 0.0 | 26.2 | 37 | 6 |
| dynamite_t3 | L | 28 (79–98%) | dynamite_t3 | 30 | 54 | 54 | 15.6 | 31.2 | 11.8 | 3.9 | 0.1 | 29.3 | 51 | 8 |
| skull_explosion_t3 | L | 28 (79–98%) | skull_explosion_t3 | 30 | 69 | 69 | 10.3 | 38.0 | 8.4 | 3.6 | 0.1 | 27.2 | 40 | 8 |
| snap_shot_t3 | S | 28 (79–98%) | snap_shot_t3 | 30 | 88 | 88 | 9.9 | 47.9 | 6 | 8.1 | 0.1 | 29.1 | 44 | 10 |
| chain_reaction_t3 | S | 28 (79–98%) | chain_reaction_t3 | 30 | 50 | 50 | 16.0 | 52.1 | 6.5 | 2.9 | 0.1 | 28.9 | 39 | 10 |
| chain_reaction_t3 slow | S | 26 (70–95%) | chain_reaction_t3 | 25 | 27 | 27 | 22.8 | 40.7 | 6.9 | 0.9 | 0.1 | 31.6 | 46 | 12 |
| dynamite_t3 | S | 29 (83–99%) | dynamite_t3 | 27 | 42 | 42 | 20.1 | 40.1 | 6.8 | 3.2 | 0.2 | 33.0 | 43 | 12 |
| skull_explosion_t3 | S | 30 (89–100%) | skull_explosion_t3 | 30 | 49 | 49 | 16.2 | 44.0 | 6.5 | 4.8 | 0.2 | 31.4 | 50 | 10 |

### Tier III Survivor stress cases

| Loadout | Policy | Clears | Focus card | Used | Ready | Executed | First focus | Useful/10 | First | Waste | Unused | Length | Max | Dry |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| late chain_reaction_t3 | L | 30 (89–100%) | chain_reaction_t3 | 30 | 57 | 57 | 12.3 | 164.9 | 8.8 | 46.0 | 0 | 28.3 | 44 | 5 |
| late skull_explosion_t3 | L | 30 (89–100%) | skull_explosion_t3 | 30 | 69 | 69 | 12.5 | 147.1 | 8.9 | 94.9 | 0 | 34.6 | 51 | 7 |
| late dynamite_t3 | L | 30 (89–100%) | dynamite_t3 | 29 | 51 | 51 | 17.1 | 154.7 | 10.3 | 81.1 | 0 | 32.7 | 45 | 9 |
| wounded heal_t3 | L | 22 (56–86%) | heal_t3 | 29 | 78 | 76 | 15.9 | 66.9 | 10 | 11.0 | 0 | 38.1 | 51 | 6 |
| wounded shield_t3 | L | 20 (49–81%) | shield_t3 | 30 | 83 | 82 | 15.2 | 56.0 | 9.8 | 10.1 | 0 | 36.4 | 48 | 7 |
| wounded regeneration_t3 | L | 25 (66–93%) | regeneration_t3 | 30 | 91 | 89 | 15.2 | 72.4 | 9.8 | 11.5 | 0.0 | 39.3 | 54 | 6 |
| wounded guard_t3 | L | 16 (36–70%) | guard_t3 | 30 | 96 | 93 | 13.8 | 54.9 | 9.3 | 10.4 | 0.5 | 35.3 | 48 | 6 |
| shielded snap_shot_t3 | L | 28 (79–98%) | snap_shot_t3 | 30 | 153 | 153 | 11.3 | 61.3 | 10 | 19 | 0 | 43.5 | 55 | 7 |
| shielded deadeye_t3 | L | 29 (83–99%) | deadeye_t3 | 30 | 138 | 138 | 12.3 | 58.9 | 10.9 | 19.3 | 0 | 45.0 | 57 | 6 |
| shielded high_noon_t3 | L | 29 (83–99%) | high_noon_t3 | 30 | 100 | 100 | 14.7 | 58.7 | 12.2 | 27.8 | 0 | 44.5 | 59 | 7 |
| late chain_reaction_t3 | S | 30 (89–100%) | chain_reaction_t3 | 30 | 60 | 60 | 15.2 | 154.4 | 8.1 | 74.1 | 0 | 30.7 | 42 | 6 |
| late skull_explosion_t3 | S | 30 (89–100%) | skull_explosion_t3 | 30 | 71 | 71 | 15.6 | 139.2 | 8.1 | 135.2 | 0 | 35.4 | 43 | 6 |
| late dynamite_t3 | S | 30 (89–100%) | dynamite_t3 | 29 | 36 | 36 | 20.3 | 147.9 | 8.6 | 115.4 | 0 | 31.4 | 51 | 6 |
| wounded heal_t3 | S | 29 (83–99%) | heal_t3 | 30 | 128 | 127 | 10.1 | 74.9 | 7.6 | 13.9 | 0 | 45.9 | 62 | 7 |
| wounded shield_t3 | S | 23 (59–88%) | shield_t3 | 30 | 138 | 137 | 8.3 | 60.3 | 6.7 | 13.1 | 0 | 43.7 | 62 | 9 |
| wounded regeneration_t3 | S | 28 (79–98%) | regeneration_t3 | 30 | 130 | 128 | 8.3 | 81.6 | 6.7 | 16.0 | 0.0 | 43.3 | 62 | 5 |
| wounded guard_t3 | S | 15 (33–67%) | guard_t3 | 30 | 147 | 144 | 7.7 | 53.7 | 6.2 | 9.3 | 0.5 | 39.4 | 55 | 5 |
| shielded snap_shot_t3 | S | 29 (83–99%) | snap_shot_t3 | 30 | 175 | 175 | 9.3 | 68.8 | 8.2 | 24.7 | 0 | 49.8 | 62 | 7 |
| shielded deadeye_t3 | S | 29 (83–99%) | deadeye_t3 | 30 | 161 | 161 | 10.5 | 65.5 | 9.1 | 28.4 | 0 | 50.9 | 66 | 7 |
| shielded high_noon_t3 | S | 29 (83–99%) | high_noon_t3 | 30 | 123 | 123 | 13.1 | 67.3 | 10.8 | 33.1 | 0 | 51.1 | 66 | 7 |

## Verification recorded for #30

Node 22.24.0 with npm ci, 186 passing tests, both TypeScript projects and the Vite production build. The final local unseeded smoke batches used a 15-level cap, unrestricted tiers, no rerolls and 120 swaps per encounter. The 25-run batch reached 15 in 22 runs, cleared it in 22 and lost three, mean level 14.44. The 100-run batch reached 15 in 98 runs, cleared it in 97 and lost three, mean 14.92. Neither had a timeout or error. These are separate from the seeded data above.

Chromium desktop and emulated touch viewports exercised Settings, selection, all four trios with identical opening boards, terminal fixtures through legal swaps, replay, interrupted exit, reload, reset, drafts and a reroll. At each viewport real reloads retained armed Double Attack III at 4.25× and Strength III at 4.75×. A guarded 3.6-point blast displayed and cost 2 HP on either side. Weak III at 2.25× displayed 100%. Normal local storage and board contents matched after exit. External network requests were blocked. Physical phone and Safari behavior remain unverified.

Mermaid 11.17.2 rendered all four README diagrams in Chromium. Checked the SVG text and edge label bounds against the transition modules and adapter. Moving competing self-loop labels into notes preserved both rules. Final renders have no overlapping edge labels.

| Render | Runtime behavior checked |
|---|---|
| [Run](run.png) | Boot can restore either draft directly. Reset is a dialog over combat. Presets and results combine phase and setup. Idle entry suspends the run and idle replacement keeps it suspended. Result replay re-enters a preset. Exit restores the campaign and random source. |
| [Stage](stage.png) | Only campaign outcomes advance to rewards or cap settlement. Valid rerolls debit and save once. Invalid choices preserve offers. |
| [Match](match.png) | Living targets can change during resolution. Hero death wins ties. CHECK only reports outcomes. Stage or the preset adapter clears effects on both outcomes. |
| [Turn](turn.png) | Clear and cast loops precede handoff. Only Clearing and Casting dispatch STOP. Preset exit resets directly to PlayerReady. Weak ticks on every settled action. Regeneration ticks on both extra and switched turns. Player-ready saves skip presets. |
