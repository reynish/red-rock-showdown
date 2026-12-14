# Game 12 — DEFEAT @ LV 12

- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 12** (`defeat`, Level `12/15`, Stage `3`)
- **Final Hero:** LV `12` | HP `0/210` | SHD `0` | ATK `36` | Mult `2x`
- **Final Powers (3/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] SPUR JAB` (T1 star, 7g) · `[2] BUCKSHOT` (T2 tonic, 11g)
- **Bounties Picked (9):** `bandolier_charge`, `bandolier_charge`, `iron_sights`, `hollow_points`, `bandolier_charge`, `bandolier_charge`, `bandolier_charge`, `iron_sights`, `saloon_tonic`
- **Combat Telemetry:** `131` swaps | `36` extra turns | `2798` dmg dealt | `549` dmg taken
- **LLM Usage & Timing:** `142` decisions (`0` fallbacks) | Prompt `107,964` tok (Cached `36,864` tok, `34.1%`) | Completion `1,162` tok | Total `109,126` tok | `103.81s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `tmove 0 0` — (1,1-1,2) 3T | Took 10 dmg |
| 2 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `tmove 0 4` — (4,0-4,1) 3X ~18dmg | Dealt 18 dmg |
| 3 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 50/68hp | `tmove 0 7` — (5,1-5,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg |
| 4 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 20/68hp | `tmove 0 5` — (2,4-3,4) 3X ~18dmg | Dealt 18 dmg; Took 10 dmg |
| 5 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/68hp | `tmove 0 10` — (2,5-2,6) 3G +3gold | (2,5-2,6) 3G +3gold |
| 6 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 2/68hp | `move 0` — (0,7-1,7) 3C | (0,7-1,7) 3C |
| 7 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 2/68hp | `tmove 0 2` — (2,2-2,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 2 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 8 | 1 | `bounty_draft` | 160/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 2 (HP 160->180) |
| 9 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `tmove 0 6` — (4,3-5,3) 3X ~20dmg | Dealt 20 dmg; Took 11 dmg |
| 10 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 67/87hp | `tmove 0 11` — (5,5-6,5) 3S | Took 11 dmg |
| 11 | 2 | `combat` | 158/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 67/87hp | `move 1` — (0,5-1,5) 3D | (0,5-1,5) 3D |
| 12 | 2 | `combat` | 158/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 67/87hp | `tmove 0 0` — (0,1-1,1) 3S | (0,1-1,1) 3S |
| 13 | 2 | `combat` | 158/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 67/87hp | `tmove 0 0` — (0,4-1,4) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; +1 EXTRA TURN |
| 14 | 2 | `combat` | 158/180hp 20atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 29/87hp | `tmove 0 0` — (0,2-0,3) 3T | (0,2-0,3) 3T |
| 15 | 2 | `combat` | 158/180hp 20atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 29/87hp | `move 5` — (2,6-2,7) 3S | Took 11 dmg |
| 16 | 2 | `combat` | 147/180hp 20atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 29/87hp | `move 5` — (3,5-3,6) 4D +TURN | +1 EXTRA TURN |
| 17 | 2 | `combat` | 147/180hp 20atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 29/87hp | `tmove 0 5` — (2,6-3,6) 3G +3gold | Took 16 dmg |
| 18 | 2 | `combat` | 131/180hp 20atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 29/87hp | `tmove 0 0` — (0,6-1,6) 3X ~20dmg | Dealt 20 dmg |
| 19 | 2 | `combat` | 131/180hp 20atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 9/87hp | `tmove 0 1` — (2,2-2,3) 3X ~20dmg | Dealt 9 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 20 | 2 | `bounty_draft` | 131/180hp 20atk · [0]SNAP SHOT(T1 4/6) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 3 (HP 131->176) |
| 21 | 3 | `combat` | 176/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 10` — (5,1-5,2) 3G +3gold | Took 11 dmg |
| 22 | 3 | `combat` | 165/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 4` — (4,4-4,5) 3S | (4,4-4,5) 3S |
| 23 | 3 | `combat` | 165/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 1` — (2,4-2,5) 3X ~22dmg+3D | Dealt 22 dmg |
| 24 | 3 | `combat` | 165/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 55/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 6` — (6,3-6,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 47 dmg |
| 25 | 3 | `combat` | 165/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 8/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (1,2-1,3) 3S | Dealt 8 dmg; KO'd DUST DRIFTER |
| 26 | 3 | `combat` | 165/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (0,4-1,4) 3X ~22dmg+3G +3gold | Dealt 22 dmg; +1 EXTRA TURN |
| 27 | 3 | `combat` | 165/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 55/77hp | `tmove 1 0` — (0,1-0,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 47 dmg |
| 28 | 3 | `combat` | 165/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 8/77hp | `tmove 1 2` — (2,4-3,4) 3S | (2,4-3,4) 3S |
| 29 | 3 | `combat` | 165/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 8/77hp | `tmove 1 0` — (0,5-1,5) 3C | Took 11 dmg |
| 30 | 3 | `combat` | 154/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 8/77hp | `tmove 1 0` — (0,3-0,4) 3C | (0,3-0,4) 3C |
| 31 | 3 | `combat` | 154/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 8/77hp | `tmove 1 5` — (5,4-6,4) 3X ~22dmg | Dealt 8 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 32 | 3 | `bounty_draft` | 154/180hp 22atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 4 (HP 154->180) |
| 33 | 4 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `move 14` — (5,5-6,5) 3X ~26dmg+3T | Dealt 26 dmg; Took 48 dmg |
| 34 | 4 | `combat` | 132/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 72/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 10` — (2,3-3,3) 3S | (2,3-3,3) 3S |
| 35 | 4 | `combat` | 132/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 72/98hp · [1]DUST DRIFTER 81/81hp | `move 13` — (4,2-4,3) 3D | +1 EXTRA TURN |
| 36 | 4 | `combat` | 132/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 72/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 4` — (2,3-3,3) 5D +TURN | Cast SNAP SHOT; Dealt 72 dmg; KO'd CATTLE RUSTLER; +1 EXTRA TURN |
| 37 | 4 | `combat` | 132/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 5` — (3,2-4,2) 3X ~26dmg | Dealt 26 dmg; Took 11 dmg |
| 38 | 4 | `combat` | 121/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 55/81hp | `tmove 1 1` — (1,1-2,1) 3G +3gold | (1,1-2,1) 3G +3gold |
| 39 | 4 | `combat` | 121/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 55/81hp | `tmove 1 0` — (2,2-3,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 55 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 40 | 4 | `bounty_draft` | 121/180hp 26atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty HOLLOW POINTS | Picked bounty HOLLOW POINTS; Started Lv 5 (HP 121->121) |
| 41 | 5 | `combat` | 121/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 1` — [target 1] (0,3-1,3) 3S | Targeted [1] CATTLE RUSTLER; (0,3-1,3) 3S |
| 42 | 5 | `combat` | 121/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 103/103hp | `tmove 1 0` — (0,1-1,1) 3T | (0,1-1,1) 3T |
| 43 | 5 | `combat` | 121/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 103/103hp | `tmove 1 3` — (2,6-2,7) 3S | (2,6-2,7) 3S |
| 44 | 5 | `combat` | 121/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 103/103hp | `tmove 1 2` — (2,1-3,1) 3D | (2,1-3,1) 3D |
| 45 | 5 | `combat` | 121/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 103/103hp | `tmove 1 1` — (1,1-2,1) 3X ~26dmg | Dealt 26 dmg |
| 46 | 5 | `combat` | 121/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 77/103hp | `tmove 1 0` — (1,2-2,2) 3S | (1,2-2,2) 3S |
| 47 | 5 | `combat` | 121/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 77/103hp | `tmove 1 5` — (3,6-3,7) 3X ~26dmg+3D | Dealt 26 dmg; Took 14 dmg |
| 48 | 5 | `combat` | 107/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 51/103hp | `tmove 1 0` — (0,3-0,4) 3D | (0,3-0,4) 3D |
| 49 | 5 | `combat` | 107/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 51/103hp | `tmove 1 9` — (6,3-6,4) 3X ~26dmg | Dealt 26 dmg |
| 50 | 5 | `combat` | 107/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 25/103hp | `tmove 1 0` — (0,3-1,3) 3S | (0,3-1,3) 3S |
| 51 | 5 | `combat` | 107/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 25/103hp | `tmove 1 7` — (5,4-6,4) 3S | (5,4-6,4) 3S |
| 52 | 5 | `combat` | 107/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 25/103hp | `tmove 1 0` — (3,1-3,2) 3G +3gold | (3,1-3,2) 3G +3gold |
| 53 | 5 | `combat` | 107/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 25/103hp | `tmove 1 6` — (5,3-6,3) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 91 dmg; KO'd CATTLE RUSTLER; +1 EXTRA TURN |
| 54 | 5 | `combat` | 107/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 75/141hp | `move 2` — (1,3-2,3) 4S +TURN | +1 EXTRA TURN |
| 55 | 5 | `combat` | 107/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 75/141hp | `tmove 0 0` — (1,3-1,4) 3X ~26dmg | Dealt 26 dmg |
| 56 | 5 | `combat` | 107/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 49/141hp | `tmove 0 0` — (0,2-1,2) 3G +3gold | (0,2-1,2) 3G +3gold |
| 57 | 5 | `combat` | 107/180hp 26atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 49/141hp | `tmove 0 4` — (5,5-6,5) 4S +TURN | +1 EXTRA TURN |
| 58 | 5 | `combat` | 107/180hp 26atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 49/141hp | `move 0` — (0,3-0,4) 3D | (0,3-0,4) 3D |
| 59 | 5 | `combat` | 107/180hp 26atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 49/141hp | `tmove 0 3` — (1,3-2,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 49 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 60 | 5 | `power_draft` | 107/180hp 26atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 1` — Drafted SPUR JAB (T1 star) | Drafted SPUR JAB (T1 star); Started Lv 6 (HP 107->143) |
| 61 | 6 | `combat` | 143/180hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 5` — (3,3-3,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 62 | 6 | `combat` | 143/180hp 26atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 0/7) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 4` — (1,3-2,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 66 dmg; +1 EXTRA TURN |
| 63 | 6 | `combat` | 143/180hp 26atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 0/7) | [0]*DUST OUTLAW 47/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 4` — (3,2-3,3) 3S+3C +3star | Took 14 dmg |
| 64 | 6 | `combat` | 129/180hp 26atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 6/7) | [0]*DUST OUTLAW 47/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 2` — (4,2-4,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 47 dmg; KO'd DUST OUTLAW |
| 65 | 6 | `combat` | 129/180hp 26atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 6/7) | [1]*DUST DRIFTER 90/90hp | `tmove 1 1` — (2,3-3,3) 3X ~26dmg | Dealt 26 dmg |
| 66 | 6 | `combat` | 129/180hp 26atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 6/7) | [1]*DUST DRIFTER 64/90hp | `tmove 1 5` — (3,6-4,6) 5D +TURN | +1 EXTRA TURN |
| 67 | 6 | `combat` | 129/180hp 26atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 6/7) | [1]*DUST DRIFTER 64/90hp | `tmove 1 3` — (3,5-4,5) 4X ~38dmg +TURN | Dealt 64 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 68 | 6 | `bounty_draft` | 129/180hp 26atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 6/7) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 7 (HP 129->174) |
| 69 | 7 | `combat` | 174/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 6` — (2,2-2,3) 3X ~28dmg+3G +3gold | Dealt 28 dmg; Took 15 dmg |
| 70 | 7 | `combat` | 159/180hp 28atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 6/7) | [0]*RATTLER BANDIT 100/128hp (6/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 5` — (2,5-3,5) 3G+3T FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 79 dmg; Took 15 dmg |
| 71 | 7 | `combat` | 144/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 6/7) | [0]*RATTLER BANDIT 21/128hp (6/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 4` — (3,4-3,5) 3X ~28dmg+3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 64 dmg; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 72 | 7 | `combat` | 144/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 2/7) | [1]*DUST OUTLAW 75/118hp (3/9) | `tmove 1 6` — (5,7-6,7) 3S +3star | (5,7-6,7) 3S +3star |
| 73 | 7 | `combat` | 144/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 5/7) | [1]*DUST OUTLAW 75/118hp (3/9) | `tmove 1 0` — (0,5-1,5) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 43 dmg; +1 EXTRA TURN |
| 74 | 7 | `combat` | 144/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 1/7) | [1]*DUST OUTLAW 32/118hp (3/9) | `tmove 1 0` — (1,2-2,2) 3T | (1,2-2,2) 3T |
| 75 | 7 | `combat` | 144/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 1/7) | [1]*DUST OUTLAW 32/118hp (6/9) | `tmove 1 6` — (6,3-6,4) 3G +3gold | Took 15 dmg |
| 76 | 7 | `combat` | 129/180hp 28atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 1/7) | [1]*DUST OUTLAW 32/118hp (6/9) | `tmove 1 0` — (1,0-1,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 32 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 77 | 7 | `bounty_draft` | 129/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 1/7) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 8 (HP 129->174) |
| 78 | 8 | `combat` | 174/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (0,3-1,3) 3X ~30dmg | Dealt 30 dmg |
| 79 | 8 | `combat` | 174/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 110/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 5` — (3,4-4,4) 3X ~30dmg | Dealt 66 dmg |
| 80 | 8 | `combat` | 174/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 44/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 2` — (2,4-2,5) 5S +TURN +5star | +1 EXTRA TURN |
| 81 | 8 | `combat` | 174/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 5/7) | [0]*DYNAMITE KID 44/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 0` — (0,2-0,3) 3X ~30dmg | Dealt 30 dmg |
| 82 | 8 | `combat` | 174/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 5/7) | [0]*DYNAMITE KID 14/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 7` — (5,2-6,2) 5G +TURN +5gold | Cast SPUR JAB; Dealt 64 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 83 | 8 | `combat` | 174/180hp 30atk · [0]SNAP SHOT(T1 5/6), [1]SPUR JAB(T1 1/7) | [1]*DUST OUTLAW 74/124hp (6/9) | `tmove 1 1` — (1,2-2,2) 3X ~30dmg | Cast SNAP SHOT; Dealt 74 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 84 | 8 | `bounty_draft` | 174/180hp 30atk · [0]SNAP SHOT(T1 2/6), [1]SPUR JAB(T1 1/7) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 9 (HP 174->180) |
| 85 | 9 | `combat` | 180/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 13` — (5,4-6,4) 4T +TURN | +1 EXTRA TURN |
| 86 | 9 | `combat` | 180/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 1` — (2,2-3,2) 3D | Took 17 dmg |
| 87 | 9 | `combat` | 163/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 0` — (0,2-1,2) 3G +3gold | (0,2-1,2) 3G +3gold |
| 88 | 9 | `combat` | 163/180hp 32atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 5` — (5,0-6,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 106 dmg |
| 89 | 9 | `combat` | 163/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 40/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 0` — (0,3-1,3) 3S +3star | +1 EXTRA TURN |
| 90 | 9 | `combat` | 163/180hp 32atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 3/7) | [0]*DYNAMITE KID 40/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 8` — (6,2-6,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 146 dmg; KO'd DYNAMITE KID; Took 15 dmg |
| 91 | 9 | `combat` | 148/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [1]*RATTLER BANDIT 34/140hp (6/8) | `tmove 1 6` — (5,2-6,2) 4D +TURN | +1 EXTRA TURN |
| 92 | 9 | `combat` | 148/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [1]*RATTLER BANDIT 34/140hp (6/8) | `tmove 1 7` — (2,5-3,5) 3X ~32dmg | Dealt 32 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 93 | 9 | `combat` | 130/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [1]*RATTLER BANDIT 2/140hp (0/8) | `tmove 1 4` — (1,4-1,5) 3G+3T +3gold | (1,4-1,5) 3G+3T +3gold |
| 94 | 9 | `combat` | 130/180hp 32atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 3/7) | [1]*RATTLER BANDIT 2/140hp (0/8) | `tmove 1 8` — (5,5-6,5) 3S +3star | Took 15 dmg |
| 95 | 9 | `combat` | 115/180hp 32atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 6/7) | [1]*RATTLER BANDIT 2/140hp (0/8) | `tmove 1 2` — (2,3-3,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 2 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 96 | 9 | `bounty_draft` | 115/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 6/7) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 10 (HP 115->151) |
| 97 | 10 | `combat` | 151/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 1 3` — [target 1] (0,2-1,2) 5C +TURN | Targeted [1] RATTLER BANDIT; +1 EXTRA TURN |
| 98 | 10 | `combat` | 151/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 146/146hp (0/8) | `tmove 1 1` — (0,4-0,5) 3S +3star | (0,4-0,5) 3S +3star |
| 99 | 10 | `combat` | 151/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 146/146hp (0/8) | `tmove 1 2` — (2,4-2,5) 4C +TURN | +1 EXTRA TURN |
| 100 | 10 | `combat` | 151/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 146/146hp (0/8) | `move 4` — (0,5-1,5) 4S +TURN FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 65 dmg; +1 EXTRA TURN |
| 101 | 10 | `combat` | 151/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 81/146hp (0/8) | `tmove 1 0` — (0,0-1,0) 3T | (0,0-1,0) 3T |
| 102 | 10 | `combat` | 151/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 81/146hp (3/8) | `tmove 1 0` — (0,0-0,1) 3X ~36dmg+3D | Dealt 36 dmg |
| 103 | 10 | `combat` | 151/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]CANYON BRUTE 219/219hp (6/10) · [1]*RATTLER BANDIT 45/146hp (3/8) | `tmove 1 0` — (0,4-1,4) 3X ~36dmg | Dealt 36 dmg |
| 104 | 10 | `combat` | 151/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]CANYON BRUTE 219/219hp (9/10) · [1]*RATTLER BANDIT 9/146hp (3/8) | `tmove 1 8` — (4,4-4,5) 3D | Took 18 dmg |
| 105 | 10 | `combat` | 133/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]CANYON BRUTE 219/219hp (9/10) · [1]*RATTLER BANDIT 9/146hp (3/8) | `tmove 1 9` — (4,5-5,5) 3S +3star | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 36 dmg |
| 106 | 10 | `combat` | 97/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [0]CANYON BRUTE 219/219hp (9/10) · [1]*RATTLER BANDIT 9/146hp (0/8) | `tmove 1 7` — (2,3-3,3) 3X ~36dmg | Dealt 9 dmg; KO'd RATTLER BANDIT; Enemy cast CANYON BRUTE: HEAVY BLAST; Took 48 dmg |
| 107 | 10 | `combat` | 49/180hp 36atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 1/7) | [0]*CANYON BRUTE 219/219hp (0/10) | `tmove 0 1` — (1,1-1,2) 3S +3star | +1 EXTRA TURN |
| 108 | 10 | `combat` | 49/180hp 36atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 4/7) | [0]*CANYON BRUTE 219/219hp (0/10) | `tmove 0 1` — (1,4-1,5) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 65 dmg; +1 EXTRA TURN |
| 109 | 10 | `combat` | 49/180hp 36atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 0/7) | [0]*CANYON BRUTE 154/219hp (0/10) | `move 6` — (2,0-2,1) 3S +3star | (2,0-2,1) 3S +3star |
| 110 | 10 | `combat` | 49/180hp 36atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 3/7) | [0]*CANYON BRUTE 154/219hp (3/10) | `tmove 0 5` — (4,3-4,4) 4C +TURN | +1 EXTRA TURN |
| 111 | 10 | `combat` | 49/180hp 36atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 3/7) | [0]*CANYON BRUTE 154/219hp (3/10) | `tmove 0 4` — (4,5-5,5) 4T +TURN | +1 EXTRA TURN |
| 112 | 10 | `combat` | 49/180hp 36atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 3/7) | [0]*CANYON BRUTE 154/219hp (3/10) | `tmove 0 0` — (1,4-2,4) 3X ~36dmg | Dealt 36 dmg |
| 113 | 10 | `combat` | 49/180hp 36atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 3/7) | [0]*CANYON BRUTE 118/219hp (3/10) | `tmove 0 0` — (0,5-0,6) 3D | (0,5-0,6) 3D |
| 114 | 10 | `combat` | 49/180hp 36atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 3/7) | [0]*CANYON BRUTE 118/219hp (6/10) | `tmove 0 2` — (0,4-0,5) 3S +3star | (0,4-0,5) 3S +3star |
| 115 | 10 | `combat` | 49/180hp 36atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 6/7) | [0]*CANYON BRUTE 118/219hp (6/10) | `tmove 0 0` — (0,1-1,1) 3D | (0,1-1,1) 3D |
| 116 | 10 | `combat` | 49/180hp 36atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 6/7) | [0]*CANYON BRUTE 118/219hp (6/10) | `tmove 0 3` — (4,2-4,3) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 65 dmg; +1 EXTRA TURN |
| 117 | 10 | `combat` | 49/180hp 36atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 2/7) | [0]*CANYON BRUTE 53/219hp (6/10) | `tmove 0 0` — (0,0-0,1) 3X ~36dmg | Dealt 36 dmg; Took 20 dmg |
| 118 | 10 | `combat` | 29/180hp 36atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 2/7) | [0]*CANYON BRUTE 17/219hp (9/10) | `move 0` — (1,0-1,1) 3S +3star | (1,0-1,1) 3S +3star |
| 119 | 10 | `combat` | 29/180hp 36atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 5/7) | [0]*CANYON BRUTE 17/219hp (9/10) | `tmove 0 6` — (4,6-4,7) 5C +TURN | +1 EXTRA TURN |
| 120 | 10 | `combat` | 29/180hp 36atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 5/7) | [0]*CANYON BRUTE 17/219hp (9/10) | `tmove 0 8` — (4,6-4,7) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 17 dmg; KO'd CANYON BRUTE; Cleared Lv 10 -> power_draft |
| 121 | 10 | `power_draft` | 29/180hp 36atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 1/7) | (wave cleared) | `pick 0 0` — Drafted BUCKSHOT (T2 tonic) | Drafted BUCKSHOT (T2 tonic); Started Lv 11 (HP 29->65) |
| 122 | 11 | `combat` | 65/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7), [2]BUCKSHOT(T2 0/11) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 14` — (5,4-6,4) 4X ~52dmg+3G +TURN +3gold | Dealt 52 dmg; +1 EXTRA TURN |
| 123 | 11 | `combat` | 65/180hp 36atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 3/7), [2]BUCKSHOT(T2 0/11) | [0]*BOUNTY HUNTER 136/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 9` — (4,3-5,3) 4S +TURN FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 65 dmg; +1 EXTRA TURN |
| 124 | 11 | `combat` | 65/180hp 36atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 0/7), [2]BUCKSHOT(T2 0/11) | [0]*BOUNTY HUNTER 71/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 3` — (3,2-3,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 71 dmg; KO'd BOUNTY HUNTER; Took 17 dmg |
| 125 | 11 | `combat` | 48/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7), [2]BUCKSHOT(T2 0/11) | [1]*DUST OUTLAW 140/140hp (0/9) | `tmove 1 2` — (2,4-2,5) 3X ~36dmg | Dealt 36 dmg |
| 126 | 11 | `combat` | 48/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7), [2]BUCKSHOT(T2 0/11) | [1]*DUST OUTLAW 104/140hp (6/9) | `tmove 1 0` — (0,2-1,2) 3X ~36dmg | Dealt 36 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 127 | 11 | `combat` | 28/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7), [2]BUCKSHOT(T2 0/11) | [1]*DUST OUTLAW 68/140hp (0/9) | `tmove 1 2` — (3,3-4,3) 3S +3star | Took 17 dmg |
| 128 | 11 | `combat` | 11/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7), [2]BUCKSHOT(T2 0/11) | [1]*DUST OUTLAW 68/140hp (0/9) | `tmove 1 3` — (2,2-2,3) 3S +3star | (2,2-2,3) 3S +3star |
| 129 | 11 | `combat` | 11/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 6/7), [2]BUCKSHOT(T2 0/11) | [1]*DUST OUTLAW 68/140hp (3/9) | `tmove 1 4` — (3,4-4,4) 3D+4C +TURN | +1 EXTRA TURN |
| 130 | 11 | `combat` | 11/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 6/7), [2]BUCKSHOT(T2 3/11) | [1]*DUST OUTLAW 68/140hp (3/9) | `tmove 1 3` — (2,1-2,2) 4T +TURN +4tonic | +1 EXTRA TURN |
| 131 | 11 | `combat` | 11/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 6/7), [2]BUCKSHOT(T2 7/11) | [1]*DUST OUTLAW 68/140hp (3/9) | `move 8` — (2,3-2,4) 3S FIRE:SPUR_JAB | Dealt 68 dmg; KO'd DUST OUTLAW; Cleared Lv 11 -> bounty_draft |
| 132 | 11 | `bounty_draft` | 11/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 9/7), [2]BUCKSHOT(T2 7/11) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 12 (HP 11->85) |
| 133 | 12 | `combat` | 85/210hp 36atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7), [2]BUCKSHOT(T2 0/11) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `tmove 1 6` — [target 1] (4,0-4,1) 4D +TURN | Targeted [1] DYNAMITE KID; +1 EXTRA TURN |
| 134 | 12 | `combat` | 85/210hp 36atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7), [2]BUCKSHOT(T2 0/11) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 165/165hp (0/8) | `tmove 1 3` — (4,6-4,7) 3X ~36dmg | Dealt 36 dmg; Took 20 dmg |
| 135 | 12 | `combat` | 65/210hp 36atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 3/7), [2]BUCKSHOT(T2 0/11) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 129/165hp (4/8) | `tmove 1 5` — (5,0-6,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 119 dmg; Took 20 dmg |
| 136 | 12 | `combat` | 45/210hp 36atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7), [2]BUCKSHOT(T2 0/11) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 10/165hp (4/8) | `tmove 1 2` — (1,6-1,7) 3X ~36dmg | Dealt 10 dmg; KO'd DYNAMITE KID |
| 137 | 12 | `combat` | 45/210hp 36atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7), [2]BUCKSHOT(T2 0/11) | [0]*CANYON BRUTE 237/237hp (3/10) | `move 6` — (1,3-1,4) 4T +TURN +4tonic | +1 EXTRA TURN |
| 138 | 12 | `combat` | 45/210hp 36atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 6/7), [2]BUCKSHOT(T2 4/11) | [0]*CANYON BRUTE 237/237hp (3/10) | `tmove 0 11` — (5,3-5,4) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 65 dmg; +1 EXTRA TURN |
| 139 | 12 | `combat` | 45/210hp 36atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 2/7), [2]BUCKSHOT(T2 4/11) | [0]*CANYON BRUTE 172/237hp (3/10) | `move 9` — (4,2-5,2) 4T +TURN +4tonic | +1 EXTRA TURN |
| 140 | 12 | `combat` | 45/210hp 36atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 2/7), [2]BUCKSHOT(T2 8/11) | [0]*CANYON BRUTE 172/237hp (3/10) | `tmove 0 1` — (1,5-2,5) 3T FIRE:BUCKSHOT | Cast BUCKSHOT; Dealt 108 dmg |
| 141 | 12 | `combat` | 45/210hp 36atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 2/7), [2]BUCKSHOT(T2 0/11) | [0]*CANYON BRUTE 64/237hp (6/10) | `tmove 0 12` — (4,3-5,3) 4C +TURN | +1 EXTRA TURN |
| 142 | 12 | `combat` | 45/210hp 36atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 2/7), [2]BUCKSHOT(T2 0/11) | [0]*CANYON BRUTE 64/237hp (6/10) | `tmove 0 4` — (3,2-4,2) 3X ~36dmg | Dealt 36 dmg; Enemy cast CANYON BRUTE: HEAVY BLAST; Took 45 dmg; Defeated on Lv 12 |

<details>
<summary>Board States & Raw JSON Replies by Turn (142 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=620p(384c)+9o 572ms
  r0:STCXTXSX r1:SGTDCGGC r2:XTDSSDXS r3:GSXCTXGS r4:DXSDTCST r5:TCSSGDCD r6:DXCTXTSG
#002 Lv01 T02 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=703p(384c)+9o 632ms
  r0:GGSTTXSX r1:SSCXCGGC r2:SDGDSDXS r3:XDDSTXGS r4:GXSGTCST r5:XGSSGDCD r6:DXCTXTSG
#003 Lv01 T03 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=722p(256c)+9o 562ms
  r0:XSXCTXSX r1:SGSTCGGC r2:GSCXSDXS r3:TDGDTXGS r4:SDDSTCST r5:GGSGGDCD r6:DXCTXTSG
#004 Lv01 T04 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=787p(256c)+9o 753ms
  r0:XSSXGXSX r1:SGXGTGGC r2:GSSCXDXS r3:TDCXSXGS r4:SDGDTCST r5:GSDSTDCD r6:DXCTXTSG
#005 Lv01 T05 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=850p(256c)+9o 807ms
  r0:XSXSXCSX r1:SGSTSGGC r2:GSSGTGXS r3:TDCCSDGS r4:SDGDTCST r5:GSDSTDCD r6:DXCTXTSG
#006 Lv01 T06 [combat] reply={"m":0} -> move 0 | tok=754p(256c)+5o 838ms
  r0:XCTDXCCX r1:SGXTSGGC r2:GSSGTXDS r3:TDCCSDSS r4:SDGDTCST r5:GSDSTDCD r6:DXCTXTSG
#007 Lv01 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=775p(256c)+9o 722ms
  r0:GSGDXTXS r1:XCTTSGGX r2:GGXGTXDS r3:TDCCSDSS r4:SDGDTCST r5:GSDSTDCD r6:DXCTXTSG
#008 Lv01 T07 [bounty_draft] reply={"p":1} -> pick 1 | tok=559p(256c)+5o 822ms
#009 Lv02 T01 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=751p(384c)+9o 582ms
  r0:TSDTCDGT r1:SXXCTXSS r2:DCCGTGTX r3:STSSXTGX r4:XGXTXDTG r5:XTCXTSGD r6:CCDSSGTT
#010 Lv02 T02 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=760p(256c)+9o 951ms
  r0:TSCTSDGT r1:SDGTCXSS r2:DCXCTGTX r3:STCGTTGX r4:XGSSXDTG r5:XTCTTSGD r6:CCDSSGTT
#011 Lv02 T03 [combat] reply={"m":1} -> move 1 | tok=710p(256c)+5o 534ms
  r0:TSSCDDSC r1:SDCCDGDT r2:DCGTTXGS r3:STXTSDSX r4:XGSGTXTX r5:XTCSXDGD r6:CCDTTGTT
#012 Lv02 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=680p(256c)+9o 526ms
  r0:TSGCGDXC r1:SDSCDGST r2:DCGTTXGS r3:STXTSDSX r4:XGSGTXTX r5:XTCSXDGD r6:CCDTTGTT
#013 Lv02 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=696p(256c)+9o 772ms
  r0:GSSTGDXC r1:TDGGDGST r2:DCGTTXGS r3:STXCSDSX r4:XGSCGXTX r5:XTCSXDGD r6:CCDTTGTT
#014 Lv02 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=684p(256c)+9o 698ms
  r0:GSTDSCXC r1:TDSTDDST r2:DCGTTXGS r3:STXCSDSX r4:XGSCGXTX r5:XTCSXDGD r6:CCDTTGTT
#015 Lv02 T07 [combat] reply={"m":5} -> move 5 | tok=725p(256c)+5o 758ms
  r0:GDXSSCXC r1:TDDCDDST r2:DCGXTXGS r3:STXCSDSX r4:XGSCGXTX r5:XTCSXDGD r6:CCDTTGTT
#016 Lv02 T08 [combat] reply={"m":5} -> move 5 | tok=746p(256c)+5o 556ms
  r0:GDXTSTXC r1:TDDCDCGC r2:DCGXTDGT r3:STXCSXDG r4:XGSCGDTX r5:XTCSXDGD r6:CCDTTGTT
#017 Lv02 T09 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=770p(256c)+9o 571ms
  r0:GDXTSSXC r1:TDDCDXGC r2:DCGXTTGT r3:STXCSGXG r4:XGSCGTTX r5:XTCSXCGD r6:CCDTTGTT
#018 Lv02 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=734p(256c)+9o 557ms
  r0:GDXTSXSX r1:TDDCDXXD r2:DCGXTSGC r3:STXCSGCC r4:XGSCGTST r5:XTCSXTTX r6:CCDTGCGD
#019 Lv02 T11 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=670p(256c)+9o 808ms
  r0:TDDTSCGG r1:GDXCDXSD r2:TCGXTSGC r3:STXCSGCC r4:XGSCGTST r5:XTCSXTTX r6:CCDTGCGD
#020 Lv02 T11 [bounty_draft] reply={"p":0} -> pick 0 | tok=556p(256c)+5o 1152ms
#021 Lv03 T01 [combat] reply={"m":10} -> move 10 | tok=791p(256c)+5o 708ms
  r0:DDXXGCGC r1:TSTTDXTC r2:CCSSTDGX r3:DGCXTDST r4:CGTCCSGT r5:DCGCSXXD r6:CSSGSTGT
#022 Lv03 T02 [combat] reply={"m":4} -> move 4 | tok=697p(256c)+5o 520ms
  r0:DCXTGCGC r1:TGSSGXTC r2:CGXXDDGX r3:DCSSTDST r4:CDCXCSGT r5:DSTCSXXD r6:CSSGSTGT
#023 Lv03 T03 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=725p(256c)+9o 1020ms
  r0:DCXTXCSC r1:TGSSCCGC r2:CGXXDXTX r3:DCSSDDGT r4:CDCXGDST r5:DSTCGCGD r6:CSSGDXXG
#024 Lv03 T04 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=703p(256c)+9o 1398ms
  r0:DCSSDXGC r1:TGXTXSDC r2:CGSSCCDX r3:DCSSDCST r4:CDCXGSGT r5:DSTCGDTD r6:CSSGDXXG
#025 Lv03 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=696p(256c)+9o 538ms
  r0:DCTCSXGC r1:TGSXSSDC r2:CGXTCCDX r3:DCSSTCST r4:CDCXXSGT r5:DSTCCDTD r6:CSSDDXXG
#026 Lv03 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=709p(256c)+9o 1048ms
  r0:DCDCXGGC r1:TGXXGDDC r2:CGGCSXDX r3:DCSSTCST r4:CDCXXSGT r5:DSTCCDTD r6:CSSDDXXG
#027 Lv03 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=758p(256c)+9o 904ms
  r0:DCGCDTCC r1:TGDCTDDC r2:CGGTSXDX r3:DCSSTCST r4:CDCXXSGT r5:DSTCCDTD r6:CSSDDXXG
#028 Lv03 T08 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=669p(256c)+9o 824ms
  r0:XSCCDTCC r1:CTDCTDDC r2:XTGTSXDX r3:DDSSTCST r4:TGCXXSGT r5:CSTCCDTD r6:CSSDDXXG
#029 Lv03 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=700p(256c)+9o 802ms
  r0:XSXTDCXC r1:CTCCGXCC r2:XTDCXTDX r3:DDGTTCST r4:TGCXXSGT r5:CSTCCDTD r6:CSSDDXXG
#030 Lv03 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=698p(256c)+9o 676ms
  r0:XSXTCTSD r1:CTCCDSGC r2:XTDCGTDX r3:DDGTTCST r4:TGCXXSGT r5:CSTCCDTD r6:CSSDDXXG
#031 Lv03 T11 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=710p(256c)+9o 958ms
  r0:XSXGGTSD r1:CTCSTTGC r2:XTDGDSDX r3:DDGXGTST r4:TGCTTCGT r5:CSTXXSTD r6:CSSCCXXG
#032 Lv03 T11 [bounty_draft] reply={"p":0} -> pick 0 | tok=550p(256c)+5o 514ms
#033 Lv04 T01 [combat] reply={"m":14} -> move 14 | tok=914p(384c)+5o 627ms
  r0:GGXCDXXT r1:DGCTTGXS r2:GDCXCCGT r3:XCSCXSDG r4:GGCDXXTT r5:SXCDCXTT r6:DCXXTTXX
#034 Lv04 T02 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=817p(256c)+9o 603ms
  r0:GGSSGGXD r1:DGCGSCGS r2:GDDSSCGX r3:XSSGDDCT r4:GGDXTGXS r5:SXSDDCGT r6:DCXDCSDG
#035 Lv04 T03 [combat] reply={"m":13} -> move 13 | tok=856p(256c)+5o 555ms
  r0:GDSTGGXD r1:DGDSTCGS r2:GGCGGCGX r3:XDDGDDCT r4:GGDXTGXS r5:SXSDDCGT r6:DCXDCSDG
#036 Lv04 T04 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=757p(256c)+9o 643ms
  r0:GDSCCSXD r1:DGDSTTGS r2:GGCDGCGX r3:XDDTDDCT r4:GGXSTGXS r5:SXSGDCGT r6:DCXGCSDG
#037 Lv04 T05 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=736p(256c)+9o 537ms
  r0:GDSTCTTD r1:DGSCCSGS r2:GGDSTTGX r3:XXCTGCCT r4:GDXSTGXS r5:SXSGDCGT r6:DCXGCSDG
#038 Lv04 T06 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=681p(256c)+9o 650ms
  r0:XDGDCTTD r1:TGGCCSGS r2:DTSCTTGX r3:XGGTGCCT r4:SGCSTGXS r5:SXSGDCGT r6:DCXGCSDG
#039 Lv04 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=660p(256c)+9o 606ms
  r0:XDGDXXGD r1:TSGCSDGS r2:DCSCGSDX r3:XDGGXTST r4:STCSCGXS r5:SXSGDCGT r6:DCXGCSDG
#040 Lv04 T07 [bounty_draft] reply={"p":1} -> pick 1 | tok=550p(256c)+5o 739ms
#041 Lv05 T01 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=685p(256c)+9o 679ms
  r0:DGSSTXDS r1:CTSGSTDG r2:GXCXSCXS r3:CDGXCXSD r4:CXSGTDSX r5:GTTCSCCD r6:XDSCXTGG
#042 Lv05 T02 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=655p(256c)+9o 529ms
  r0:TGTCTXDS r1:TTSGTTDG r2:CXCXSCXS r3:DDGXCXSD r4:GXSGTDSX r5:GTTCSCCD r6:XDSCXTGG
#043 Lv05 T03 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=672p(256c)+9o 866ms
  r0:TDGCTXDS r1:TCSCTTDG r2:CXCXSCXS r3:DDGXCXSD r4:GXSGTDSX r5:GTTCSCCD r6:XDSCXTGG
#044 Lv05 T04 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=739p(256c)+9o 1008ms
  r0:TDCDXGGS r1:TDGCTXTG r2:CXSXSCGX r3:DDGXCXDD r4:GXSGTDDX r5:GTTCSCCD r6:XDSCXTGG
#045 Lv05 T05 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=761p(256c)+9o 1027ms
  r0:TCSDXGGS r1:TXGDTXTG r2:CGSXSCGX r3:DXGXCXDD r4:GXSGTDDX r5:GTTCSCCD r6:XDSCXTGG
#046 Lv05 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=660p(256c)+9o 519ms
  r0:SGGSXGDS r1:TCSDTXST r2:TGGDSCTX r3:CDSXCXGD r4:DCSXTDGX r5:GTTCSCCD r6:XDSCXTGG
#047 Lv05 T07 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=789p(256c)+9o 640ms
  r0:SGTSDXTS r1:TCSDXGCT r2:TGCDTXDX r3:CDGXSCXD r4:DCGXCXDX r5:GTTSTDSD r6:XDSCXTTG
#048 Lv05 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=689p(256c)+9o 534ms
  r0:SGTSDSTC r1:TCSDGXCT r2:TGCDTSXC r3:CDGXSCTS r4:DCGXCXCT r5:GTTSTDSD r6:XDSCXTTG
#049 Lv05 T09 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=754p(256c)+9o 813ms
  r0:SXDTSTTC r1:TGTTGXCT r2:TCSDTSXC r3:CGCDSCTS r4:DDGXCXCT r5:GCGXSDSD r6:XDSCXTTG
#050 Lv05 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=703p(256c)+9o 818ms
  r0:SXDDSSGS r1:TGTSGXCC r2:TCSCTSXC r3:CGCTSCTS r4:DDGTCXCT r5:GCGDSDSD r6:XDSDCTTG
#051 Lv05 T11 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=721p(256c)+9o 664ms
  r0:SXDCDTGS r1:TGTXGXCC r2:TCSGCSXC r3:CGCTSCTS r4:DDGSCXCT r5:GCGGSDSD r6:XDSSCTTG
#052 Lv05 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=648p(256c)+9o 594ms
  r0:SXDSTDGS r1:TGDCGXCC r2:TCTXDSXC r3:CGSGGCTS r4:DDCTDXCT r5:GCGSGDSD r6:XDGGSTTG
#053 Lv05 T13 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=737p(256c)+9o 734ms
  r0:SXSDGDGS r1:TGDSXXCC r2:TCDCDSXC r3:CSTXCCTS r4:DDCTTXCT r5:GCGSGGSD r6:XDGGSTTG
#054 Lv05 T14 [combat] reply={"m":2} -> move 2 | tok=758p(256c)+5o 885ms
  r0:SXCXGXXS r1:TGSDSSXC r2:TCDSTSGC r3:CSDCGDCS r4:DDTXDSTT r5:GCCTTXSD r6:XDGSSTTG
#055 Lv05 T15 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=693p(256c)+9o 881ms
  r0:SXTTSXXS r1:TGCXGXXC r2:TCDDTSGC r3:CSDCGDCS r4:DDTXDSTT r5:GCCTTXSD r6:XDGSSTTG
#056 Lv05 T16 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=673p(256c)+9o 1007ms
  r0:SXGTDTTS r1:TGSGSXXC r2:TCDDTSGC r3:CSTCGDCS r4:DTCXDSTT r5:GCCTTXSD r6:XDGSSTTG
#057 Lv05 T17 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=673p(256c)+9o 609ms
  r0:SDGGSTCS r1:TXSTDTTC r2:TCDDSXXC r3:CSTCTSGS r4:DTCXGDCT r5:GCCTDSTD r6:XDGSSXSG
#058 Lv05 T18 [combat] reply={"m":0} -> move 0 | tok=657p(256c)+5o 488ms
  r0:SDGDCDDS r1:TXSGSTCC r2:TCDTDTTC r3:CSTDSXXS r4:DTCCTSGT r5:GCCXGDCD r6:XDGTDXTG
#059 Lv05 T19 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=720p(256c)+9o 627ms
  r0:SDDXSCSS r1:TXGCGTCC r2:TCSGSTTC r3:CSTTSXXS r4:DTCCTSGT r5:GCCXGDCD r6:XDGTDXTG
#060 Lv05 T19 [power_draft] reply={"p":1} -> pick 1 | tok=587p(256c)+5o 590ms
#061 Lv06 T01 [combat] reply={"m":5} -> move 5 | tok=923p(256c)+5o 695ms
  r0:CDCGGTDG r1:CSSCTXTC r2:SGCGSDXD r3:SDSXGCGX r4:CXXGDGTT r5:GCTGTDGC r6:CGGCCDCC
#062 Lv06 T02 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=823p(256c)+9o 566ms
  r0:CDCCGTDG r1:CSSGTXTC r2:SGCCSDXD r3:SDSGXCGX r4:CXXGDGTT r5:GCTCTDGC r6:CGGCCDCC
#063 Lv06 T03 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=845p(256c)+9o 925ms
  r0:CDXGSTDG r1:CSCCGXTC r2:SGSCTDXD r3:SDCSSCGX r4:CXSGXGTT r5:GCXCDDGC r6:CGGDCDCC
#064 Lv06 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=842p(256c)+9o 769ms
  r0:CGCCSTDG r1:CDTXGXTC r2:SGCCTDXD r3:SDTGSCGX r4:CCTGXGTT r5:GCGCDDGC r6:CGGDCDCC
#065 Lv06 T05 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=724p(256c)+9o 549ms
  r0:SCDDSTDG r1:CGXDGXTC r2:CXXCTDXD r3:SGSXSCGX r4:SDCCXGTT r5:GDTTDDGC r6:CGTDCDCC
#066 Lv06 T06 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=818p(256c)+9o 678ms
  r0:STXCSTSX r1:CCDDGTDG r2:CGXDTXDC r3:SGSCSDXD r4:SDCCXCDX r5:GDTTDDXC r6:CGTDCDCC
#067 Lv06 T07 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=765p(256c)+9o 681ms
  r0:STXCSCSX r1:CCDDGTTX r2:CGXDTTCG r3:SGSCSXSC r4:SDCCXCXX r5:GDTTDDXC r6:CGTDCDCC
#068 Lv06 T07 [bounty_draft] reply={"p":2} -> pick 2 | tok=585p(256c)+5o 954ms
#069 Lv07 T01 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=867p(256c)+9o 741ms
  r0:CSCSXSTS r1:TTXSCSSG r2:CGGXGGXS r3:GGXTCSTT r4:TTDSTXCX r5:XCXSCTDS r6:SGGCGSSD
#070 Lv07 T02 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=855p(256c)+9o 714ms
  r0:DDXCXSTS r1:CSTGXCSG r2:TTDGGTXS r3:CGGTSGTT r4:TTDSTXCX r5:XCXSCTDS r6:SGGCGSSD
#071 Lv07 T03 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=818p(256c)+9o 808ms
  r0:DDXGTCDX r1:CSTCXSGS r2:TTDGXSGS r3:CGGTSXTG r4:TTDSTCCG r5:XCXSCTDS r6:SGGCGSSD
#072 Lv07 T04 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=756p(256c)+9o 895ms
  r0:DDXGSSDX r1:CSTCXTGS r2:TTDGSCGS r3:CGGTTDTG r4:TTDSTGCG r5:XCXSCTDS r6:SGGCGSSD
#073 Lv07 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=743p(256c)+9o 511ms
  r0:DDXGSGSC r1:CSTCXSTX r2:TTDGSTCS r3:CGGTTCDS r4:TTDSTDTG r5:XCXSCGCG r6:SGGCGTDD
#074 Lv07 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=717p(256c)+9o 605ms
  r0:DDXGCXTC r1:CSTCXGTX r2:TTDGSTCS r3:CGGTTCDS r4:TTDSTDTG r5:XCXSCGCG r6:SGGCGTDD
#075 Lv07 T07 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=734p(256c)+9o 656ms
  r0:GXGGCXTC r1:GCSCXGTX r2:CSXGSTCS r3:CGGTTCDS r4:TTDSTDTG r5:XCXSCGCG r6:SGGCGTDD
#076 Lv07 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=742p(256c)+9o 691ms
  r0:GTCDXSTC r1:GXGGCGTX r2:CCSCSTCS r3:CSXGTCDS r4:TGGTTDTG r5:XTDSCGCG r6:SCXSCTDD
#077 Lv07 T08 [bounty_draft] reply={"p":1} -> pick 1 | tok=583p(256c)+5o 1101ms
#078 Lv08 T01 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=762p(256c)+9o 838ms
  r0:DTCXTSXT r1:SXXGTGTC r2:TCDCGDDS r3:GTTCCXST r4:CXGSXSDC r5:GGDXDTCC r6:TCGCCSGD
#079 Lv08 T02 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=824p(256c)+9o 990ms
  r0:DXDTTSXT r1:STGXTGTC r2:TCDTGDDS r3:GTTXCXST r4:CXGSXSDC r5:GGDXDTCC r6:TCGCCSGD
#080 Lv08 T03 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=835p(256c)+9o 768ms
  r0:DGXDXSCT r1:SXDTXSCC r2:TTGTSGGS r3:GCDXGSTT r4:CXGSCSTC r5:GGDXDTCC r6:TCGCCSGD
#081 Lv08 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=807p(256c)+9o 805ms
  r0:DGXDXXCT r1:SXDTXDCC r2:TTGTGSGS r3:GCDXGXTT r4:CXGSCTTC r5:GGDXDTCC r6:TCGCCSGD
#082 Lv08 T05 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=810p(256c)+9o 631ms
  r0:DGCXGSCT r1:SXDTXDCC r2:TTXTGSGS r3:GCGXGXTT r4:CXGSCTTC r5:GGDXDTCC r6:TCGCCSGD
#083 Lv08 T06 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=784p(256c)+9o 1100ms
  r0:GXCXGSCT r1:DSCXXDCC r2:SGXTGSGS r3:TXSTGXTT r4:GTCXCTTC r5:CCDSDTCC r6:TCDCCSGD
#084 Lv08 T06 [bounty_draft] reply={"p":2} -> pick 2 | tok=583p(256c)+5o 775ms
#085 Lv09 T01 [combat] reply={"m":13} -> move 13 | tok=866p(256c)+5o 855ms
  r0:TSXDDGTD r1:TSXDCDCG r2:CDDSCTXX r3:GCGTXTCT r4:GCXCSCTT r5:CSTTDTDS r6:GSCGTTGX
#086 Lv09 T02 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=724p(256c)+9o 771ms
  r0:TSGCTXXS r1:TSXDDSTD r2:CDXDCGCG r3:GCDSCDXX r4:GCGTXTCT r5:CSXCSCDS r6:GSCGDTGX
#087 Lv09 T03 [combat] reply={"m":0} -> move 0 | tok=770p(256c)+5o 571ms
  r0:TGCGTXXS r1:TSGCDSTD r2:CSXDCGCG r3:GCCSCDXX r4:GCGTXTCT r5:CSGCSCDS r6:GSCGDTGX
#088 Lv09 T04 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=759p(256c)+9o 643ms
  r0:TDDCGXXS r1:TSXSTSTD r2:CSXDDGCG r3:GCCSCDXX r4:GCGTXTCT r5:CSGCSCDS r6:GSCGDTGX
#089 Lv09 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=723p(256c)+9o 638ms
  r0:CDDSCTXS r1:TSXCGXTD r2:TSXSTSCG r3:XCCSCGXX r4:GCGTXTCT r5:CSGCSCDS r6:CSCGDTGX
#090 Lv09 T06 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=802p(256c)+9o 673ms
  r0:CGDDCTXS r1:TDDTCXTD r2:TSXCGSCG r3:XSXXTGXX r4:GCGTXTCT r5:CSGCSCDS r6:CSCGDTGX
#091 Lv09 T07 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=756p(256c)+9o 569ms
  r0:DXGGCTXS r1:CGSSDTTD r2:TDXDCXCG r3:XDGSCSXX r4:GGCDGGCT r5:CGDSSCDS r6:CDCDDTGX
#092 Lv09 T08 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=841p(256c)+9o 744ms
  r0:DGDGTTXS r1:CXGGCTTD r2:TGSSDXCG r3:XDXDCSXX r4:GDGSCGCT r5:CGCDGCDS r6:CGCSSTGX
#093 Lv09 T09 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=814p(256c)+9o 1117ms
  r0:DGDGCGCG r1:CXGGTGCS r2:TGSSCTXD r3:XDXDDTTG r4:GDGSCSCT r5:CGCDGGDS r6:CGCSSTGX
#094 Lv09 T10 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=775p(256c)+9o 899ms
  r0:DGSDDTSG r1:CXCGTDCS r2:TGDDTTCD r3:XDXGSXXG r4:GDGSDGTT r5:CGCDCSCS r6:CGCSSTDX
#095 Lv09 T11 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=775p(256c)+9o 720ms
  r0:XSSGXGSG r1:DXCGDTCS r2:CDSDTDCD r3:TXCGTTXG r4:DGDDSXTT r5:CGCSDGCS r6:CDCDCTDX
#096 Lv09 T11 [bounty_draft] reply={"p":1} -> pick 1 | tok=575p(256c)+5o 535ms
#097 Lv10 T01 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=912p(256c)+9o 787ms
  r0:CCSCCSSD r1:TCCDSGDG r2:CXDTSTGT r3:TGSCGCXG r4:DCGXDXDD r5:SDSXCTDS r6:XTDGCDCD
#098 Lv10 T02 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=808p(256c)+9o 724ms
  r0:XTCCTSSD r1:TCSDSGDG r2:CXDTSTGT r3:TGSCGCXG r4:DCGXDXDD r5:SDSXCTDS r6:XTDGCDCD
#099 Lv10 T03 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=836p(256c)+9o 479ms
  r0:XTCCSCSS r1:TCSDXCSD r2:CXDTCXDT r3:TGSCGCXG r4:DCGXDXDD r5:SDSXCTDS r6:XTDGCDCD
#100 Lv10 T04 [combat] reply={"m":4} -> move 4 | tok=892p(256c)+5o 725ms
  r0:XTCCSGSS r1:TCSDXSSD r2:CXDTXSDT r3:TGSCGGXG r4:DCGXDXDD r5:SDSXCTDS r6:XTDGCDCD
#101 Lv10 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=832p(256c)+9o 599ms
  r0:XTTCTGDD r1:TCSDXGSD r2:CXDTXSDT r3:TGSCGGXG r4:DCGXDXDD r5:SDSXCTDS r6:XTDGCDCD
#102 Lv10 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=881p(256c)+9o 920ms
  r0:XDDCTGDD r1:DXSDXGSD r2:DXDTXSDT r3:TGSCGGXG r4:DCGXDXDD r5:SDSXCTDS r6:XTDGCDCD
#103 Lv10 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=828p(256c)+9o 809ms
  r0:DSDCXSSD r1:XCSDTGCD r2:SSDTXGTT r3:TGSCXSCX r4:DCGXDXDD r5:SDSXCTSS r6:XTDGCDCD
#104 Lv10 T08 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=789p(256c)+9o 713ms
  r0:DSDCSCSD r1:XCSDTCCD r2:SSDTCXTT r3:TGSCTSCX r4:DCGXDXDD r5:SDSXCTSS r6:XTDGCDCD
#105 Lv10 T09 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=813p(256c)+9o 705ms
  r0:DSDCTSCX r1:XCSDSCSD r2:SSDTTGSD r3:TGSCTCTT r4:DCGXXSCX r5:SDSXCTSS r6:XTDGCDCD
#106 Lv10 T10 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=861p(256c)+9o 586ms
  r0:DSDGXSGS r1:XCSDGCXX r2:SSDXGGTD r3:TGSCXXGD r4:DCGCXDTT r5:SDSDCTCX r6:XTDGCDCD
#107 Lv10 T11 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=812p(256c)+9o 517ms
  r0:DSDDTSXT r1:XCSGSGTS r2:SSDDXSGD r3:TGSCGCTD r4:DCGCXDTT r5:SDSDCTCX r6:XTDGCDCD
#108 Lv10 T12 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=805p(256c)+9o 1039ms
  r0:DSGTTSXT r1:XSDGSGTS r2:SXCGXSGD r3:TGSCGCTD r4:DCGCXDTT r5:SDSDCTCX r6:XTDGCDCD
#109 Lv10 T13 [combat] reply={"m":6} -> move 6 | tok=862p(256c)+5o 543ms
  r0:DSGTTXXT r1:XSDGGTTS r2:SXCGXCGD r3:TGSCGCTD r4:DCGCXDTT r5:SDSDCTCX r6:XTDGCDCD
#110 Lv10 T14 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=755p(256c)+9o 632ms
  r0:DGGSTXXT r1:XCDDGTTS r2:XSCXXCGD r3:TGSTCCTD r4:DCGCXDTT r5:SDSDCTCX r6:XTDGCDCD
#111 Lv10 T15 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=733p(256c)+9o 634ms
  r0:DGGSCXXT r1:XCDDXTTS r2:XSCXSCGD r3:TGSTSCTD r4:DCGXTDTT r5:SDSDGTCX r6:XTDGXDCD
#112 Lv10 T16 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=734p(256c)+9o 760ms
  r0:DGGSCSXS r1:XCDDCXXT r2:XSCXXTTS r3:TGSTSCGD r4:DCGXSCTD r5:SDSDGDCX r6:XTDGXDCD
#113 Lv10 T17 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=678p(256c)+9o 866ms
  r0:DGGSXSDS r1:XCDDCDXT r2:XSCXTDTS r3:TGSTSCGD r4:DCGXSSTD r5:SDSDGDCX r6:XTDGXDCD
#114 Lv10 T18 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=747p(256c)+9o 546ms
  r0:DDCGSCSS r1:XCDDXTST r2:XSCXCGXS r3:TGSTSCGD r4:DCGXSSTD r5:SDSDGDCX r6:XTDGXDCD
#115 Lv10 T19 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=708p(256c)+9o 900ms
  r0:DDCGCDTT r1:XCDDXTSC r2:XSCXCGXS r3:TGSTSCGD r4:DCGXSSTD r5:SDSDGDCX r6:XTDGXDCD
#116 Lv10 T20 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=723p(256c)+9o 496ms
  r0:DXTTCDTT r1:XSDGXTSC r2:XCCGCGXS r3:TSCXSCGD r4:DGSTSSTD r5:SCGXGDCX r6:XTSGXDCD
#117 Lv10 T21 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=726p(256c)+9o 617ms
  r0:DXTXDDTT r1:XSDTCDSC r2:XCCGXTXS r3:TSCGCGGD r4:DGTXSCTD r5:SCGXGDCX r6:XTSGXDCD
#118 Lv10 T22 [combat] reply={"m":0} -> move 0 | tok=789p(256c)+5o 655ms
  r0:SDDGSGTT r1:CSTGXDSC r2:SCDCSTXS r3:TSCXXGGD r4:DGCXCCTD r5:SCTTSDCX r6:XTSGGDCD
#119 Lv10 T23 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=770p(256c)+9o 517ms
  r0:GDDGSGTT r1:XCTGXDSC r2:SCDCSTXS r3:TSCXXGGT r4:DGCXCCTC r5:SCTTSDCS r6:XTSGGDCX
#120 Lv10 T24 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=826p(256c)+9o 828ms
  r0:GDDGCDGC r1:XCTGSGDT r2:SCDCXGCC r3:TSCXSDXS r4:DGCXXGST r5:SCTTSDXS r6:XTSGGDGX
#121 Lv10 T24 [power_draft] reply={"p":0,"r":0} -> pick 0 0 | tok=613p(256c)+9o 778ms
#122 Lv11 T01 [combat] reply={"t":0,"m":14} -> tmove 0 14 | tok=1003p(256c)+9o 593ms
  r0:CCXDGSSC r1:DDGDGGCS r2:XDXXSCTX r3:DTSSDSCS r4:XTGSGXTX r5:DCSXGXXG r6:CTGGXCGT
#123 Lv11 T02 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=896p(256c)+9o 1145ms
  r0:CCDCDXST r1:DDXSXDSC r2:XDGDGGCX r3:DTXDGCTS r4:XTSXSSCX r5:DCGSDXTG r6:CTSSGCGT
#124 Lv11 T03 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=826p(256c)+9o 749ms
  r0:DDTDXGST r1:CCXCDXSC r2:XDXSXDCX r3:DTGDGGTS r4:XTXDGCCX r5:DCGXDXTG r6:CTSSGCGT
#125 Lv11 T04 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=728p(256c)+9o 707ms
  r0:DDSTDDST r1:CCXDXGSC r2:XDXCDXCX r3:DTTSXDTS r4:XTDDGCCX r5:DCGXDXTG r6:CTSSGCGT
#126 Lv11 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=728p(256c)+9o 479ms
  r0:DDXXCTST r1:CCSTDGSC r2:XDXDTDCX r3:DTXCSDTS r4:XTTSDCCX r5:DCGXGXTG r6:CTSSGCGT
#127 Lv11 T06 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=726p(256c)+9o 958ms
  r0:XTDXCTST r1:GCSTDGSC r2:XDXDTDCX r3:DTSCSDTS r4:XTTSDCCX r5:DCGXGXTG r6:CTSSGCGT
#128 Lv11 T07 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=842p(256c)+9o 576ms
  r0:XTTSTTST r1:GCDSCGSC r2:XDSTDDCX r3:DTXDTDTS r4:XTTCDCCX r5:DCGXGXTG r6:CTSSGCGT
#129 Lv11 T08 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=769p(256c)+9o 629ms
  r0:XTXDSTST r1:GCTSDTSC r2:XDDSTGCX r3:DTXDCDTS r4:XTTCDCCX r5:DCGXGXTG r6:CTSSGCGT
#130 Lv11 T09 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=887p(256c)+9o 636ms
  r0:XCCXXGTT r1:GTXDGXSC r2:XCTCSCSX r3:DTXSDDCS r4:XTTSTGTX r5:DCGXGXTG r6:CTSSGCGT
#131 Lv11 T10 [combat] reply={"m":8} -> move 8 | tok=970p(256c)+5o 989ms
  r0:XTCXXGTT r1:GXXDGXSC r2:XGCCSCSX r3:DXXSDDCS r4:XCTSTGTX r5:DCGXGXTG r6:CTSSGCGT
#132 Lv11 T10 [bounty_draft] reply={"p":1} -> pick 1 | tok=610p(256c)+5o 543ms
#133 Lv12 T01 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=918p(256c)+9o 1052ms
  r0:XGDDCSDX r1:DGCSGXSX r2:DDSCSGTG r3:TDSCCGXT r4:DTGTXSSX r5:XDCXXTXS r6:GXXDGDCC
#134 Lv12 T02 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=859p(256c)+9o 867ms
  r0:XTDDCSDX r1:DCCSGXSX r2:DDSCSGTG r3:TSSCCGXT r4:TGGTXSSX r5:XGCXXTXS r6:GXXDGDCC
#135 Lv12 T03 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=805p(256c)+9o 483ms
  r0:CCDTTDXD r1:GCSGCCXT r2:XDTSGTDX r3:DTGCCXGX r4:TSSTXGDT r5:TGGXXTTS r6:GGCDGDCC
#136 Lv12 T04 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=897p(256c)+9o 1037ms
  r0:CXGTSDXD r1:CCDGSCXT r2:GCSSTTDX r3:XDTCTCGX r4:DTGTCGDT r5:TSSXGTTS r6:TGCDGDCC
#137 Lv12 T05 [combat] reply={"m":6} -> move 6 | tok=1017p(256c)+5o 633ms
  r0:CXCTTDXX r1:CCGTSTXC r2:GCDGTDDG r3:XDTCTSGD r4:DTGTGDDT r5:TSSXSTTS r6:TGCDTDCC
#138 Lv12 T06 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=864p(256c)+9o 522ms
  r0:CXCTSDXX r1:CCGSCTXC r2:GCDGTDDG r3:XDTCCSGD r4:DTGTGDDT r5:TSSXSTTS r6:TGCDTDCC
#139 Lv12 T07 [combat] reply={"m":9} -> move 9 | tok=888p(256c)+5o 808ms
  r0:CGXGSDXX r1:CXCTCTXC r2:GCGSTDDG r3:XCDGCSGD r4:DDTCGDDT r5:TTGTXTTS r6:TGCDTDCC
#140 Lv12 T08 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=887p(256c)+9o 657ms
  r0:SCDTSDXX r1:CGXGCTXC r2:CXCTTDDG r3:GCGSCSGD r4:XCDGGDDT r5:DDGCXTTS r6:TGCDTDCC
#141 Lv12 T09 [combat] reply={"t":0,"m":12} -> tmove 0 12 | tok=957p(256c)+9o 568ms
  r0:GSXXGCXX r1:SCXXGDXC r2:CGCTSDDG r3:CXXGCSGD r4:GCCSCDDT r5:XCGCXTTS r6:TGCDTDCC
#142 Lv12 T10 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=826p(256c)+9o 698ms
  r0:GSCSCCXX r1:SSXXGDXC r2:CCXXGDDG r3:CGCTSSGD r4:GXXGCDDT r5:XCGSXTTS r6:TGCDTDCC
```

</details>
