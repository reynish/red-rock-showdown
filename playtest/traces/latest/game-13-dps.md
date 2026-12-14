# Game 13 · GUNSLINGER (DPS) — DEFEAT @ LV 9

- **Agent:** `GUNSLINGER` (DPS persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 9** (`defeat`, Level `9/15`, Stage `2`)
- **Final Hero:** LV `9` | HP `0/180` | SHD `0` | ATK `42` | Mult `1.25x`
- **Final Powers (2/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] QUICK DRAW` (T2 star, 10g)
- **Bounties Picked (7):** `iron_sights`, `iron_sights`, `iron_sights`, `iron_sights`, `iron_sights`, `iron_sights`, `hollow_points`
- **Combat Telemetry:** `99` swaps | `27` extra turns | `1591` dmg dealt | `428` dmg taken
- **LLM Usage & Timing:** `107` decisions (`0` fallbacks) | Prompt `93,084` tok (Cached `41,344` tok, `44.4%`) | Completion `739` tok | Total `93,823` tok | `57.39s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 1` — (0,3-1,3) 5T +TURN | +1 EXTRA TURN |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 7` — (5,5-6,5) 4T +TURN | +1 EXTRA TURN |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 1` — (0,5-1,5) 4X ~26dmg +TURN | Dealt 26 dmg; +1 EXTRA TURN |
| 4 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 42/68hp | `move 4` — (3,6-3,7) 3S | (3,6-3,7) 3S |
| 5 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 42/68hp | `move 1` — (2,4-2,5) 3T | Took 10 dmg |
| 6 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 42/68hp | `move 7` — (5,0-5,1) 3D | (5,0-5,1) 3D |
| 7 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 42/68hp | `tmove 0 3` — (3,6-3,7) 3X ~18dmg | Dealt 18 dmg |
| 8 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 24/68hp | `tmove 0 1` — (2,0-2,1) 3X ~18dmg | Dealt 18 dmg; Took 12 dmg |
| 9 | 1 | `combat` | 158/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 6/68hp | `tmove 0 0` — (3,3-3,4) 3D | (3,3-3,4) 3D |
| 10 | 1 | `combat` | 158/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 6/68hp | `tmove 0 0` — (0,4-1,4) 3C | Took 10 dmg |
| 11 | 1 | `combat` | 148/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 6/68hp | `move 0` — (0,2-0,3) 3X ~18dmg | Dealt 6 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 12 | 1 | `bounty_draft` | 148/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 2 (HP 148->180) |
| 13 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 0` — (0,0-0,1) 3D | Took 13 dmg |
| 14 | 2 | `combat` | 167/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 2` — (4,3-4,4) 3C | (4,3-4,4) 3C |
| 15 | 2 | `combat` | 167/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 0` — (0,4-1,4) 4D+3T +TURN | +1 EXTRA TURN |
| 16 | 2 | `combat` | 167/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 0` — (0,4-1,4) 3D | Took 15 dmg |
| 17 | 2 | `combat` | 152/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 3` — (3,1-3,2) 4S +TURN | +1 EXTRA TURN |
| 18 | 2 | `combat` | 152/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 0` — (1,4-2,4) 3C | (1,4-2,4) 3C |
| 19 | 2 | `combat` | 152/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 4` — (4,2-5,2) 3X ~22dmg | Dealt 22 dmg |
| 20 | 2 | `combat` | 152/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 65/87hp | `move 6` — (4,3-4,4) 3S+3C | Took 13 dmg |
| 21 | 2 | `combat` | 139/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 65/87hp | `move 2` — (3,0-3,1) 3D | (3,0-3,1) 3D |
| 22 | 2 | `combat` | 139/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 65/87hp | `tmove 0 0` — (2,2-3,2) 3X ~22dmg | Dealt 22 dmg |
| 23 | 2 | `combat` | 139/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 43/87hp | `move 1` — (5,0-6,0) 3D | (5,0-6,0) 3D |
| 24 | 2 | `combat` | 139/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 43/87hp | `move 2` — (2,3-3,3) 4S +TURN | +1 EXTRA TURN |
| 25 | 2 | `combat` | 139/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 43/87hp | `tmove 0 0` — (2,3-2,4) 3C | Dealt 35 dmg |
| 26 | 2 | `combat` | 139/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 8/87hp | `move 0` — (1,2-1,3) 3T | Took 13 dmg |
| 27 | 2 | `combat` | 126/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 8/87hp | `tmove 0 8` — (6,1-6,2) 3S | Took 11 dmg |
| 28 | 2 | `combat` | 115/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 8/87hp | `move 3` — (2,2-3,2) 4G +TURN +4gold | +1 EXTRA TURN |
| 29 | 2 | `combat` | 115/180hp 22atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 8/87hp | `tmove 0 1` — (0,5-1,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 8 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 30 | 2 | `bounty_draft` | 115/180hp 22atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 3 (HP 115->151) |
| 31 | 3 | `combat` | 151/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 3` — (3,5-4,5) 3T+4C +TURN | +1 EXTRA TURN |
| 32 | 3 | `combat` | 151/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 4` — (3,4-4,4) 3S | (3,4-4,4) 3S |
| 33 | 3 | `combat` | 151/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 1` — (2,6-2,7) 3S | Took 15 dmg |
| 34 | 3 | `combat` | 136/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (1,3-1,4) 3D | (1,3-1,4) 3D |
| 35 | 3 | `combat` | 136/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 7` — (5,5-5,6) 3X ~26dmg | Dealt 62 dmg |
| 36 | 3 | `combat` | 136/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 15/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (1,4-1,5) 3T | (1,4-1,5) 3T |
| 37 | 3 | `combat` | 136/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 15/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,1-1,1) 3T | (0,1-1,1) 3T |
| 38 | 3 | `combat` | 136/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 15/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,4-0,5) 3D+3S | (0,4-0,5) 3D+3S |
| 39 | 3 | `combat` | 136/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 15/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 2` — (2,2-3,2) 3X ~26dmg | Dealt 15 dmg; KO'd DUST DRIFTER |
| 40 | 3 | `combat` | 136/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `move 0` — (2,0-2,1) 3X ~26dmg | Dealt 26 dmg |
| 41 | 3 | `combat` | 136/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 51/77hp | `move 8` — (6,6-6,7) 3S | Took 13 dmg |
| 42 | 3 | `combat` | 123/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 51/77hp | `tmove 1 2` — (2,5-2,6) 3X ~26dmg | Dealt 26 dmg |
| 43 | 3 | `combat` | 123/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 25/77hp | `tmove 1 0` — (0,2-0,3) 3T | (0,2-0,3) 3T |
| 44 | 3 | `combat` | 123/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 25/77hp | `tmove 1 2` — (2,5-2,6) 3D | Took 11 dmg |
| 45 | 3 | `combat` | 112/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 25/77hp | `tmove 1 0` — (0,2-1,2) 3D | (0,2-1,2) 3D |
| 46 | 3 | `combat` | 112/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 25/77hp | `tmove 1 5` — (3,3-3,4) 3G +3gold | (3,3-3,4) 3G +3gold |
| 47 | 3 | `combat` | 112/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 25/77hp | `tmove 1 0` — (0,4-0,5) 3D | (0,4-0,5) 3D |
| 48 | 3 | `combat` | 112/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 25/77hp | `tmove 1 0` — (2,4-2,5) 3T | Took 13 dmg |
| 49 | 3 | `combat` | 99/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 25/77hp | `move 6` — (3,1-3,2) 5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 25 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 50 | 3 | `bounty_draft` | 99/180hp 26atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 4 (HP 99->135) |
| 51 | 4 | `combat` | 135/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 12` — (4,4-5,4) 4X ~44dmg +TURN | Dealt 80 dmg; +1 EXTRA TURN |
| 52 | 4 | `combat` | 135/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 18/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (3,4-4,4) 5D +TURN | +1 EXTRA TURN |
| 53 | 4 | `combat` | 135/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 18/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (5,1-6,1) 4T +TURN | +1 EXTRA TURN |
| 54 | 4 | `combat` | 135/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 18/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,5-1,5) 3S | Dealt 18 dmg; KO'd CATTLE RUSTLER; Took 11 dmg |
| 55 | 4 | `combat` | 124/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 0` — (0,6-1,6) 3T | (0,6-1,6) 3T |
| 56 | 4 | `combat` | 124/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 1` — (0,4-1,4) 3S | Dealt 36 dmg |
| 57 | 4 | `combat` | 124/180hp 30atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 45/81hp | `tmove 1 2` — (2,4-3,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 45 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 58 | 4 | `bounty_draft` | 124/180hp 30atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 5 (HP 124->160) |
| 59 | 5 | `combat` | 160/180hp 34atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 4` — (0,5-1,5) 5G +TURN +5gold | +1 EXTRA TURN |
| 60 | 5 | `combat` | 160/180hp 34atk · [0]SNAP SHOT(T1 5/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 8` — [target 1] (2,4-2,5) 5X ~65dmg +TURN | Targeted [1] CATTLE RUSTLER; Dealt 65 dmg; +1 EXTRA TURN |
| 61 | 5 | `combat` | 160/180hp 34atk · [0]SNAP SHOT(T1 5/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 38/103hp | `tmove 1 11` — (3,5-3,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; KO'd CATTLE RUSTLER; Took 15 dmg |
| 62 | 5 | `combat` | 145/180hp 34atk · [0]SNAP SHOT(T1 2/6) | [0]*SALOON BRAWLER 141/141hp | `move 1` — (1,2-2,2) 3G+3S +3gold | (1,2-2,2) 3G+3S +3gold |
| 63 | 5 | `combat` | 145/180hp 34atk · [0]SNAP SHOT(T1 5/6) | [0]*SALOON BRAWLER 141/141hp | `move 2` — (2,1-2,2) 3X ~34dmg | Dealt 34 dmg |
| 64 | 5 | `combat` | 145/180hp 34atk · [0]SNAP SHOT(T1 5/6) | [0]*SALOON BRAWLER 107/141hp | `move 7` — (3,5-4,5) 4S +TURN | +1 EXTRA TURN |
| 65 | 5 | `combat` | 145/180hp 34atk · [0]SNAP SHOT(T1 5/6) | [0]*SALOON BRAWLER 107/141hp | `move 2` — (2,0-2,1) 4S +TURN | +1 EXTRA TURN |
| 66 | 5 | `combat` | 145/180hp 34atk · [0]SNAP SHOT(T1 5/6) | [0]*SALOON BRAWLER 107/141hp | `move 1` — (1,2-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; Took 18 dmg |
| 67 | 5 | `combat` | 127/180hp 34atk · [0]SNAP SHOT(T1 2/6) | [0]*SALOON BRAWLER 51/141hp | `move 1` — (0,2-1,2) 4C +TURN | +1 EXTRA TURN |
| 68 | 5 | `combat` | 127/180hp 34atk · [0]SNAP SHOT(T1 2/6) | [0]*SALOON BRAWLER 51/141hp | `move 0` — (0,3-0,4) 3X ~34dmg+3C | Dealt 34 dmg |
| 69 | 5 | `combat` | 127/180hp 34atk · [0]SNAP SHOT(T1 2/6) | [0]*SALOON BRAWLER 17/141hp | `tmove 0 0` — (0,5-1,5) 3X ~34dmg | Dealt 17 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 70 | 5 | `power_draft` | 127/180hp 34atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 0` — Drafted QUICK DRAW (T2 star) | Drafted QUICK DRAW (T2 star); Started Lv 6 (HP 127->163) |
| 71 | 6 | `combat` | 163/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 6` — (4,4-4,5) 3X ~34dmg | Dealt 34 dmg |
| 72 | 6 | `combat` | 163/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 0/10) | [0]*DUST OUTLAW 79/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 15` — (6,0-6,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg |
| 73 | 6 | `combat` | 163/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DUST OUTLAW 23/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (0,2-1,2) 3S +3star | +1 EXTRA TURN |
| 74 | 6 | `combat` | 163/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 3/10) | [0]*DUST OUTLAW 23/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 1` — (2,1-2,2) 4D +TURN | +1 EXTRA TURN |
| 75 | 6 | `combat` | 163/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 3/10) | [0]*DUST OUTLAW 23/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 1` — (1,5-2,5) 3X ~34dmg | Dealt 23 dmg; KO'd DUST OUTLAW; Took 29 dmg |
| 76 | 6 | `combat` | 134/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 3/10) | [1]*DUST DRIFTER 90/90hp | `move 5` — (3,4-3,5) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 90 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 77 | 6 | `bounty_draft` | 134/180hp 34atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 9/10) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 7 (HP 134->170) |
| 78 | 7 | `combat` | 170/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 7` — (5,4-5,5) 5D +TURN | +1 EXTRA TURN |
| 79 | 7 | `combat` | 170/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 2` — (3,5-4,5) 3X ~38dmg | Dealt 91 dmg; Took 15 dmg |
| 80 | 7 | `combat` | 155/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | [0]*RATTLER BANDIT 37/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 2` — (2,2-3,2) 3S +3star | (2,2-3,2) 3S +3star |
| 81 | 7 | `combat` | 155/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 6/10) | [0]*RATTLER BANDIT 37/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 5` — (2,6-3,6) 3D | Took 15 dmg |
| 82 | 7 | `combat` | 140/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 6/10) | [0]*RATTLER BANDIT 37/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 9` — (3,3-4,3) 5D +TURN | +1 EXTRA TURN |
| 83 | 7 | `combat` | 140/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 6/10) | [0]*RATTLER BANDIT 37/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 4` — (2,4-2,5) 4T +TURN | +1 EXTRA TURN |
| 84 | 7 | `combat` | 140/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 9/10) | [0]*RATTLER BANDIT 37/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 9` — (5,3-5,4) 3G +3gold | Took 15 dmg |
| 85 | 7 | `combat` | 125/180hp 38atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 9/10) | [0]*RATTLER BANDIT 37/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 8` — (4,3-4,4) 3D+3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 92 dmg; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 86 | 7 | `combat` | 125/180hp 38atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 2/10) | [1]*DUST OUTLAW 63/118hp (3/9) | `tmove 1 7` — (5,2-6,2) 3D+3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 63 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 87 | 7 | `bounty_draft` | 125/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 2/10) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 8 (HP 125->161) |
| 88 | 8 | `combat` | 161/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (0,3-1,3) 3X ~42dmg | Dealt 42 dmg; +1 EXTRA TURN |
| 89 | 8 | `combat` | 161/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DYNAMITE KID 98/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 20` — (4,6-5,6) 3X ~42dmg | Dealt 42 dmg; Took 17 dmg |
| 90 | 8 | `combat` | 144/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DYNAMITE KID 56/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 8` — (3,2-4,2) 3S +3star | (3,2-4,2) 3S +3star |
| 91 | 8 | `combat` | 144/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | [0]*DYNAMITE KID 56/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 2` — (0,6-1,6) 3G +3gold | Took 17 dmg |
| 92 | 8 | `combat` | 127/180hp 42atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 3/10) | [0]*DYNAMITE KID 56/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 0` — (0,1-0,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; KO'd DYNAMITE KID |
| 93 | 8 | `combat` | 127/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | [1]*DUST OUTLAW 124/124hp (6/9) | `move 2` — (1,2-1,3) 4X ~61dmg +TURN | Dealt 61 dmg; +1 EXTRA TURN |
| 94 | 8 | `combat` | 127/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | [1]*DUST OUTLAW 63/124hp (6/9) | `move 2` — (2,4-2,5) 3X ~42dmg | Dealt 42 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 95 | 8 | `combat` | 107/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | [1]*DUST OUTLAW 21/124hp (0/9) | `move 7` — (5,3-6,3) 3S +3star | Took 16 dmg |
| 96 | 8 | `combat` | 91/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 6/10) | [1]*DUST OUTLAW 21/124hp (0/9) | `move 5` — (3,3-3,4) 4D +TURN | +1 EXTRA TURN |
| 97 | 8 | `combat` | 91/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 6/10) | [1]*DUST OUTLAW 21/124hp (0/9) | `tmove 1 4` — (2,2-3,2) 4T +TURN | +1 EXTRA TURN |
| 98 | 8 | `combat` | 91/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 6/10) | [1]*DUST OUTLAW 21/124hp (0/9) | `tmove 1 5` — (4,5-4,6) 3S +3star | Took 16 dmg |
| 99 | 8 | `combat` | 75/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 9/10) | [1]*DUST OUTLAW 21/124hp (3/9) | `move 7` — (3,2-3,3) 4C +TURN | Dealt 21 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 100 | 8 | `bounty_draft` | 75/180hp 42atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 9/10) | (wave cleared) | `pick 2` — Picked bounty HOLLOW POINTS | Picked bounty HOLLOW POINTS; Started Lv 9 (HP 75->75) |
| 101 | 9 | `combat` | 75/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 0` — (0,0-0,1) 3X ~42dmg | Dealt 42 dmg; Took 17 dmg |
| 102 | 9 | `combat` | 58/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DYNAMITE KID 104/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 0` — (1,4-1,5) 3S +3star | (1,4-1,5) 3S +3star |
| 103 | 9 | `combat` | 58/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | [0]*DYNAMITE KID 104/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 10` — (4,6-4,7) 3S +3star | Took 17 dmg |
| 104 | 9 | `combat` | 41/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 6/10) | [0]*DYNAMITE KID 104/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 7` — (4,2-5,2) 3S +3star | (4,2-5,2) 3S +3star |
| 105 | 9 | `combat` | 41/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 9/10) | [0]*DYNAMITE KID 104/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 3` — (2,6-2,7) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 76 dmg; +1 EXTRA TURN |
| 106 | 9 | `combat` | 41/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 2/10) | [0]*DYNAMITE KID 28/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 0` — (1,4-1,5) 3G +3gold | Enemy cast DYNAMITE KID: TNT TOSS; Took 25 dmg |
| 107 | 9 | `combat` | 16/180hp 42atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 2/10) | [0]*DYNAMITE KID 28/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 2` — (5,2-5,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 28 dmg; KO'd DYNAMITE KID; Took 16 dmg; Defeated on Lv 9 |

<details>
<summary>Board States & Raw JSON Replies by Turn (107 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":1} -> move 1 | tok=919p(512c)+5o 526ms
  r0:TXSTTDXT r1:DGTCTGCT r2:CDCTGTSG r3:CXSTXGXS r4:DSCGSCTD r5:XDGSTGTT r6:DDTCDTSS
#002 Lv01 T02 [combat] reply={"m":7} -> move 7 | tok=858p(384c)+5o 459ms
  r0:TXGTXDXT r1:DGSGTGCT r2:CDCDGTSG r3:CXSCXGXS r4:DSCGSCTD r5:XDGSTGTT r6:DDTCDTSS
#003 Lv01 T03 [combat] reply={"m":1} -> move 1 | tok=885p(384c)+5o 486ms
  r0:TXGTXXGT r1:DGSGXDXX r2:CDCDTGCS r3:CXSCGTSG r4:DSCGXGXS r5:XDGSSCTD r6:DDTCDGSS
#004 Lv01 T04 [combat] reply={"m":4} -> move 4 | tok=825p(384c)+5o 500ms
  r0:TXGTSDXD r1:DGSGXDGT r2:CDCDTGCS r3:CXSCGTSG r4:DSCGXGXS r5:XDGSSCTD r6:DDTCDGSS
#005 Lv01 T05 [combat] reply={"m":1} -> move 1 | tok=816p(384c)+5o 484ms
  r0:TXGTSTXC r1:DGSGXTGC r2:CDCDTXCX r3:CXSCGDTD r4:DSCGXDXT r5:XDGSSCTD r6:DDTCDGSS
#006 Lv01 T06 [combat] reply={"m":7} -> move 7 | tok=833p(384c)+5o 515ms
  r0:TXGTXCXC r1:DGSGXTGC r2:CDCDGTCX r3:CXSCSDTD r4:DSCGGDXT r5:XDGSSCTD r6:DDTCDGSS
#007 Lv01 T07 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=813p(384c)+9o 480ms
  r0:GXGTXCXC r1:CGSGXTGC r2:XDCDGTSX r3:TXSCSDXD r4:DSCGGDGX r5:CXGSSCCD r6:CDTCDGSS
#008 Lv01 T08 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=810p(384c)+9o 498ms
  r0:XCSTXCXS r1:CXSGXTGD r2:XDCDGTST r3:TXSCSDDG r4:DSCGGDGX r5:CXGSSCCD r6:CDTCDGSS
#009 Lv01 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=774p(384c)+9o 499ms
  r0:XSXGDCXS r1:CTSTXTGD r2:DXCGGTST r3:TTDDSDDG r4:DSCGGDGX r5:CXGSSCCD r6:CDTCDGSS
#010 Lv01 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=777p(384c)+9o 490ms
  r0:XSXGCGXS r1:CTSTDCCD r2:DXCGXTST r3:TTDSGTXS r4:DSCGGDXX r5:CXGSSCCD r6:CDTCDGSS
#011 Lv01 T11 [combat] reply={"m":0} -> move 0 | tok=851p(384c)+5o 475ms
  r0:XSXGXXGS r1:CTSTDTGX r2:DXCGXGSD r3:TTDSGTTS r4:DSCGGDSX r5:CXGSSCCD r6:CDTCDGSS
#012 Lv01 T11 [bounty_draft] reply={"p":2} -> pick 2 | tok=683p(384c)+5o 424ms
#013 Lv02 T01 [combat] reply={"m":0} -> move 0 | tok=864p(512c)+5o 497ms
  r0:DGDDTTGX r1:CGTDXSDX r2:DDCCGGCS r3:XTSCDTDD r4:XCGSCGTG r5:DGCXTXTX r6:SGGTGTCC
#014 Lv02 T02 [combat] reply={"m":2} -> move 2 | tok=836p(384c)+5o 492ms
  r0:GSDSCDGS r1:CGTDXSGD r2:DDCCGSDT r3:XTSCTGCS r4:XCGSCGTG r5:DGCXTXTX r6:SGGTGTCC
#015 Lv02 T03 [combat] reply={"m":0} -> move 0 | tok=997p(384c)+5o 497ms
  r0:GSTTDSGS r1:CGDDTDGD r2:DDTTCSDT r3:XTCCXSCS r4:XCGDTGTG r5:DGCXTXTX r6:SGGTGTCC
#016 Lv02 T04 [combat] reply={"m":0} -> move 0 | tok=888p(384c)+5o 499ms
  r0:GSXDGDGS r1:CGSGDCGD r2:DDTTCSDT r3:XTCCXDCS r4:XCGDTGTG r5:DGCXTXTX r6:SGGTGTCC
#017 Lv02 T05 [combat] reply={"m":3} -> move 3 | tok=890p(384c)+5o 766ms
  r0:GXGSDTGS r1:CTSCDCGD r2:DGSTCSDT r3:XSXCXDCS r4:XGSDTGTG r5:DDTXTXTX r6:STGTGTCC
#018 Lv02 T06 [combat] reply={"m":0} -> move 0 | tok=886p(384c)+5o 514ms
  r0:GXCSDTGS r1:CTXCDCGD r2:DGDTCSDT r3:XXGCXDCS r4:XGGDTGTG r5:DDTXTXTX r6:STGTGTCC
#019 Lv02 T07 [combat] reply={"m":4} -> move 4 | tok=860p(384c)+5o 498ms
  r0:GDCCTTGS r1:CXGSDTGD r2:DTTSDSDT r3:XGCTXDCS r4:XXCCTGTG r5:DGXDTXTX r6:SDDXGTCC
#020 Lv02 T08 [combat] reply={"m":6} -> move 6 | tok=895p(384c)+5o 509ms
  r0:GXTGSTGS r1:GDGCGTGD r2:CDCSTSDT r3:DXGSCXCS r4:XGCCSGTG r5:DGCDCXTX r6:SDDXGTCC
#021 Lv02 T09 [combat] reply={"m":2} -> move 2 | tok=847p(384c)+5o 538ms
  r0:GTDDGTGS r1:GDTGCTGD r2:CDSCCSDT r3:DXGSXXCS r4:XGTCSGTG r5:DGGDTXTX r6:SDDXGTCC
#022 Lv02 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=785p(384c)+9o 480ms
  r0:GXCDGTGS r1:GSTGCTGD r2:CDXCCSDT r3:XXDSXXCS r4:XSTCSGTG r5:DGSDTXTX r6:SDDXGTCC
#023 Lv02 T11 [combat] reply={"m":1} -> move 1 | tok=783p(384c)+5o 488ms
  r0:SXDDGTGS r1:GXSDGTGD r2:GSTGCSDT r3:CDDSXXCS r4:XSTCSGTG r5:DGSDTXTX r6:SDDXGTCC
#024 Lv02 T12 [combat] reply={"m":2} -> move 2 | tok=827p(384c)+5o 488ms
  r0:TSCDTTGS r1:SXDDCTGD r2:GXSCSSDT r3:GSTSXXCS r4:CDDCSGTG r5:XSTDTXTX r6:SGSXGTCC
#025 Lv02 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=783p(384c)+9o 608ms
  r0:TSCGXCGS r1:SXCDTTGD r2:GXDDCTDT r3:GSTCXXCS r4:CDDCSGTG r5:XSTDTXTX r6:SGSXGTCC
#026 Lv02 T14 [combat] reply={"m":0} -> move 0 | tok=830p(384c)+5o 469ms
  r0:TCCXXCGS r1:SDTSTTGD r2:GSGCDTDT r3:GXTDXXCS r4:CSGGSGTG r5:XSXDTXTX r6:SGSXGTCC
#027 Lv02 T15 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=849p(384c)+9o 533ms
  r0:TCCTGXGX r1:SDSGDGSD r2:GSGCDTTS r3:GXTDXCGD r4:CSGGSTCT r5:XSXDTXCS r6:SGSXGXDX
#028 Lv02 T16 [combat] reply={"m":3} -> move 3 | tok=852p(384c)+5o 469ms
  r0:TDGXGXGX r1:STCTDGSD r2:GGSGDTTS r3:GDGCXCGD r4:CCTDSTCT r5:XDGGTXCS r6:SSGDGXDX
#029 Lv02 T17 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=819p(384c)+9o 574ms
  r0:XSGDGXGX r1:TDGXDGSD r2:STCTDTTS r3:GDSCXCGD r4:CCTDSTCT r5:XDGGTXCS r6:SSGDGXDX
#030 Lv02 T17 [bounty_draft] reply={"p":0} -> pick 0 | tok=691p(384c)+5o 513ms
#031 Lv03 T01 [combat] reply={"m":3} -> move 3 | tok=820p(384c)+5o 396ms
  r0:XGSTCCTS r1:CDDXGDXS r2:SDDCSDST r3:CTTGCTCC r4:SGXDGCCX r5:DGSDDTSD r6:CTTSCTCX
#032 Lv03 T02 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=870p(384c)+9o 508ms
  r0:XGSSGCSG r1:CDDTGCTS r2:SDDXCDXS r3:CTTCGSST r4:SGXGSTCX r5:DGSDGCSD r6:CTTSCDCX
#033 Lv03 T03 [combat] reply={"m":1} -> move 1 | tok=831p(384c)+5o 507ms
  r0:XGSSDGSG r1:CDDTGCSS r2:SDDXXCTS r3:CTTCTDXT r4:SGXGCTCX r5:DGSDGCSD r6:CTTSCDCX
#034 Lv03 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=755p(384c)+9o 471ms
  r0:XGSSDDXG r1:CDDTDGCS r2:SDDXGCXT r3:CTTCXCTT r4:SGXGTDXX r5:DGSDGTSD r6:CTTSCDCX
#035 Lv03 T05 [combat] reply={"m":7} -> move 7 | tok=878p(384c)+5o 505ms
  r0:TDXCCGDS r1:CDCSSTDD r2:XTCSSDCC r3:XTSGGXSX r4:SDDTCCSC r5:TDTXXGXS r6:SGSXDSDD
#036 Lv03 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=814p(384c)+9o 504ms
  r0:TDDCSTCD r1:CDXXTGDS r2:XTTSCTCC r3:XTCSSDSX r4:SDDGGXSC r5:TDTTCCGS r6:SGSXDSDD
#037 Lv03 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=816p(384c)+9o 518ms
  r0:CTCDSSCD r1:TXTCGSDS r2:CDDXCGCC r3:XDXSSDSX r4:XTTSGXSC r5:STCGCCGS r6:SGSXDSDD
#038 Lv03 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=849p(384c)+9o 476ms
  r0:SGDDSDST r1:CXCCGSCD r2:CDDXCSDS r3:XDXSSGCC r4:XTTSGDSX r5:STCGCXSC r6:SGSXSCGS
#039 Lv03 T09 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=807p(384c)+9o 503ms
  r0:SGGCGTGT r1:CXGDSTSD r2:CDDXXGCS r3:XDXSGSCC r4:XTTSDDSX r5:STCGCXSC r6:SGSXSCGS
#040 Lv03 T10 [combat] reply={"m":0} -> move 0 | tok=858p(384c)+5o 476ms
  r0:SSDDCTGT r1:CXDDGTSD r2:CXGCSGCS r3:XDTSGSCC r4:XTTSDDSX r5:STCGCXSC r6:SGSXSCGS
#041 Lv03 T11 [combat] reply={"m":8} -> move 8 | tok=849p(384c)+5o 729ms
  r0:TTGCCTGT r1:XSDDGTSD r2:CCGCSGCS r3:SDTSGSCC r4:CTTSDDSX r5:STCGCXSC r6:SGSXSCGS
#042 Lv03 T12 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=839p(384c)+9o 797ms
  r0:TTGTGDCG r1:XSDCDDXG r2:CCGXGXCT r3:SDTCDTXD r4:CTTDGTCC r5:STCGDDSX r6:SGSXSXCG
#043 Lv03 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=849p(384c)+9o 490ms
  r0:TTGTGDCG r1:XSDCDDTG r2:CCGXGSDT r3:SDTCDTSD r4:CTTDGTXC r5:STCGDDSX r6:SGSXSXCG
#044 Lv03 T14 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=837p(384c)+9o 513ms
  r0:DSCGCDCG r1:XSDCCDTG r2:CCGXXSDT r3:SDTCGTSD r4:CTTGDTXC r5:STCGGDSX r6:SGSXSXCG
#045 Lv03 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=897p(384c)+9o 1499ms
  r0:DSCDDCXG r1:XSDGSCTG r2:CCGCCSST r3:SDTCGTSD r4:CTTGDTXC r5:STCGGDSX r6:SGSXSXCG
#046 Lv03 T16 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=876p(384c)+9o 472ms
  r0:TGGTTDCG r1:DSTDSDXG r2:XDSCSCTT r3:SDDCGTSD r4:CTGGDTXC r5:STTGGDSX r6:SGSXSXCG
#047 Lv03 T17 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=817p(384c)+9o 986ms
  r0:TGTSDTCG r1:DSGDCDXG r2:XDTSTDTT r3:SDDXSCSD r4:CTGTCTXC r5:STTCGTSX r6:SGSXSXCG
#048 Lv03 T18 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=804p(384c)+9o 511ms
  r0:TGTSTGCG r1:CSGDCGXG r2:SDTSTDTT r3:TDDXSCSD r4:DTGTCTXC r5:XTTCGTSX r6:CGSXSXCG
#049 Lv03 T19 [combat] reply={"m":6} -> move 6 | tok=927p(384c)+5o 491ms
  r0:GXDXXCSC r1:XDGTGGCG r2:TXGSCGXG r3:CGTSSCSD r4:SSGXCTXC r5:XDGCGTSX r6:CGSXSXCG
#050 Lv03 T19 [bounty_draft] reply={"p":2} -> pick 2 | tok=683p(384c)+5o 478ms
#051 Lv04 T01 [combat] reply={"t":0,"m":12} -> tmove 0 12 | tok=1001p(384c)+9o 512ms
  r0:XDCTCXXD r1:TTGCDXGX r2:XXCSDDCS r3:DSSDGGTC r4:SSDXDXXT r5:TGTTXXSS r6:XTDSDTSC
#052 Lv04 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=858p(384c)+9o 507ms
  r0:XGGTXTTC r1:TDCDCSGD r2:XTGTDXGS r3:DXCCDDCC r4:SSDDGGTT r5:TGTTDXSS r6:XTDSDTSC
#053 Lv04 T03 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=794p(384c)+9o 516ms
  r0:XSTXSTTC r1:TGCXCSGD r2:XTGTGXGS r3:DXCDGDCC r4:SSGTXGTT r5:TGTTDXSS r6:XTDSGTSC
#054 Lv04 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=761p(384c)+9o 491ms
  r0:DCGSSTTC r1:XSTXCSGD r2:TGCXGXGS r3:XTGTGDCC r4:DXCDXGTT r5:SSGTDXSS r6:XGDSGTSC
#055 Lv04 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=756p(384c)+9o 488ms
  r0:DTSCSDTC r1:XCGGTTGD r2:TSTXCXGS r3:XTCTGDCC r4:DXCDXGTT r5:SSGTDXSS r6:XGDSGTSC
#056 Lv04 T06 [combat] reply={"m":1} -> move 1 | tok=775p(384c)+5o 477ms
  r0:DCSSTXXC r1:XTSCSDGD r2:TCGGCXGS r3:XSCXGDCC r4:DXCDXGTT r5:SSGTDXSS r6:XGDSGTSC
#057 Lv04 T07 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=763p(384c)+9o 490ms
  r0:DCDDSTGX r1:XTSCTDXD r2:TCGGCXCS r3:XSCXGDCC r4:DXCDXGTT r5:SSGTDXSS r6:XGDSGTSC
#058 Lv04 T07 [bounty_draft] reply={"p":2} -> pick 2 | tok=688p(384c)+5o 510ms
#059 Lv05 T01 [combat] reply={"m":4} -> move 4 | tok=1135p(384c)+5o 533ms
  r0:GDGSSGSS r1:DSDGGTXS r2:CDXXGGSX r3:TCXGSGTT r4:STGCTSSC r5:CTSCDGSG r6:DDXXGSXC
#060 Lv05 T02 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=956p(384c)+9o 575ms
  r0:GDGDXSSD r1:DSDDXTCC r2:CDXXTXDS r3:TCXGGXGX r4:STGCTSDC r5:CTSCDGXG r6:DDXXGSXC
#061 Lv05 T03 [combat] reply={"t":1,"m":11} -> tmove 1 11 | tok=942p(384c)+9o 512ms
  r0:CSSTCSSD r1:GGSSDTCC r2:CSGDSTDS r3:TCXGGXGX r4:STGCTSDC r5:CTSCDGXG r6:DDXXGSXC
#062 Lv05 T04 [combat] reply={"m":1} -> move 1 | tok=827p(384c)+5o 499ms
  r0:CSSDCXGD r1:GGSTCSXC r2:CSGSDTCS r3:TCXDSTSX r4:STGCTSCC r5:CTSCDGDG r6:DDXXGSDC
#063 Lv05 T05 [combat] reply={"m":2} -> move 2 | tok=859p(384c)+5o 466ms
  r0:SGCSCXGD r1:DSXDCSXC r2:SXSTDTCS r3:DDXDSTSX r4:SXGCTSCC r5:CSSCDGDG r6:DDXXGSDC
#064 Lv05 T06 [combat] reply={"m":7} -> move 7 | tok=918p(384c)+5o 496ms
  r0:TGDGCXGD r1:SGTDCSXC r2:DSTTDTCS r3:SSCSSTSX r4:SXGDTSCC r5:CSSTDGDG r6:DDXXGSDC
#065 Lv05 T07 [combat] reply={"m":2} -> move 2 | tok=923p(384c)+5o 506ms
  r0:TGDDXSDD r1:SGTGCXGC r2:DSTDCSXS r3:SSCTDTCX r4:SXGDTTCC r5:CSSTDGDG r6:DDXXGSDC
#066 Lv05 T08 [combat] reply={"m":1} -> move 1 | tok=849p(384c)+5o 476ms
  r0:DGDDXSDD r1:GGTGCXGC r2:XDTDCSXS r3:GSCTDTCX r4:TXGDTTCC r5:CSSTDGDG r6:DDXXGSDC
#067 Lv05 T09 [combat] reply={"m":1} -> move 1 | tok=912p(384c)+5o 518ms
  r0:CCSCXSDD r1:DGCXCXGC r2:XDGXCSXS r3:GSCDDTCX r4:TXGDGTCC r5:CSSGDGDG r6:DDXXGSDC
#068 Lv05 T10 [combat] reply={"m":0} -> move 0 | tok=867p(384c)+5o 488ms
  r0:XTDCXSDD r1:DGSXCXGC r2:XDGXCSXS r3:GSCDDTCX r4:TXGDGTCC r5:CSSGDGDG r6:DDXXGSDC
#069 Lv05 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=823p(384c)+9o 499ms
  r0:XTDXXSDD r1:DGSCTXGC r2:XDGTXSXS r3:GSCGGTCX r4:TXGTDTCC r5:CSSXCGDG r6:DDXXDSDC
#070 Lv05 T11 [power_draft] reply={"p":0} -> pick 0 | tok=721p(384c)+5o 492ms
#071 Lv06 T01 [combat] reply={"m":6} -> move 6 | tok=971p(384c)+5o 515ms
  r0:TTDTGSCS r1:GGSXGCDT r2:TXSDSXTT r3:DXDTTSDS r4:DDGSCXDC r5:CDCXXCCT r6:GCGGXSGD
#072 Lv06 T02 [combat] reply={"m":15} -> move 15 | tok=1015p(384c)+5o 470ms
  r0:TTDTXSDS r1:GGSXTCXT r2:TXSDSXST r3:DXDTTSCS r4:DDGSXCTC r5:CDCXSCCT r6:GCGGTSGD
#073 Lv06 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=940p(384c)+9o 511ms
  r0:TDSCXSDS r1:GGDTTCXT r2:TCSXSXST r3:DDSDTSCS r4:DTXTXCTC r5:CGGSSCCT r6:CXCXTSGD
#074 Lv06 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=1015p(384c)+9o 485ms
  r0:SXDSGSDS r1:SCDCXCXT r2:TDXCSXST r3:TCDXTSCS r4:DTXTXCTC r5:CGGSSCCT r6:CXCXTSGD
#075 Lv06 T05 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=1006p(384c)+9o 550ms
  r0:SXGSGSDS r1:SCSCXCXT r2:TXGCSXST r3:TCGXTSCS r4:DTXTXCTC r5:CGGSSCCT r6:CXCXTSGD
#076 Lv06 T06 [combat] reply={"m":5} -> move 5 | tok=927p(384c)+5o 564ms
  r0:SGXSCSCX r1:SXGDTGDT r2:TXSSGCDT r3:TCDCDGSC r4:DTXDGCCS r5:CGGTGCCS r6:CXCXTSGD
#077 Lv06 T06 [bounty_draft] reply={"p":1} -> pick 1 | tok=715p(384c)+5o 582ms
#078 Lv07 T01 [combat] reply={"m":7} -> move 7 | tok=904p(384c)+5o 526ms
  r0:CXSDDTCX r1:DCCGGXDT r2:DTSGCTSS r3:TXCDDXDS r4:CGGXDTXX r5:TSDDGDCC r6:STDSGDCS
#079 Lv07 T02 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=872p(384c)+9o 475ms
  r0:CXSDSTCX r1:DCSDXXDT r2:DTCGGTSS r3:TXSGDXDS r4:CGCDGTXX r5:TSGXCGCC r6:STDSGDCS
#080 Lv07 T03 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=897p(384c)+9o 493ms
  r0:CXSDDGDD r1:DCSDTXCX r2:DTCGGXDT r3:TXSGDTSS r4:CGCDGTDS r5:TSGXCGCC r6:STDSGDCS
#081 Lv07 T04 [combat] reply={"m":5} -> move 5 | tok=916p(384c)+5o 510ms
  r0:CXTDGTDC r1:DCCDTGDT r2:DTTGGXCG r3:TXCGDXDG r4:CGCDTTSD r5:TSGXGTDX r6:STDSDDCT
#082 Lv07 T05 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=932p(384c)+9o 476ms
  r0:CXTGTDXC r1:DCCDXTCT r2:DTTDTCDG r3:TXCGDDCG r4:CGCDTSSD r5:TSGXGXDX r6:STDSDCCT
#083 Lv07 T06 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=929p(384c)+9o 527ms
  r0:CXTGSXXC r1:DCCDTDCT r2:DTTSXTDG r3:TXCGTCCG r4:CGCGTSSD r5:TSGXGXDX r6:STDSDCCT
#084 Lv07 T07 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=943p(384c)+9o 477ms
  r0:CXTGTCTC r1:DCCDDXXT r2:DTTSGDCG r3:TXCGSXDG r4:CGCGDCCD r5:TSGXGXDX r6:STDSDCCT
#085 Lv07 T08 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=919p(384c)+9o 515ms
  r0:CXTCDGTC r1:DCCSTCTT r2:DTTDDXXG r3:TXCGGDCG r4:CGCDSXDD r5:TSGSDCCD r6:STDSDCCT
#086 Lv07 T09 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=895p(384c)+9o 482ms
  r0:CXTDDXGC r1:DCCGSGTT r2:DTTGGCTG r3:TXCCDDCG r4:CGCSTXDD r5:TSGDDCCD r6:STDGGCCT
#087 Lv07 T09 [bounty_draft] reply={"p":1} -> pick 1 | tok=716p(384c)+5o 493ms
#088 Lv08 T01 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=1050p(384c)+9o 504ms
  r0:TSGXCCXD r1:TDSTCTDS r2:DGCXDCCT r3:DSTXTTCX r4:XCSDTXTX r5:CDDXSTXD r6:TCTSDXCG
#089 Lv08 T02 [combat] reply={"t":0,"m":20} -> tmove 0 20 | tok=1170p(384c)+9o 504ms
  r0:TSSXGDXD r1:TDGGCCDS r2:DGSGCTCT r3:DSCSDCCX r4:XCSDTXTX r5:CDDXSTXD r6:TCTSDXCG
#090 Lv08 T03 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=1028p(384c)+9o 496ms
  r0:TTDXGDSD r1:TDGXCDXD r2:DGSDCCDS r3:DSCSDTCT r4:XCSDTCCX r5:CDDXSTTD r6:TCTSDXCG
#091 Lv08 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=940p(384c)+9o 492ms
  r0:TGTSGGXC r1:TTDXCCGD r2:DDGXCXTD r3:DGSDDTST r4:XCCDTCXX r5:CDDXSTTD r6:TCTSDXCG
#092 Lv08 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=964p(384c)+9o 544ms
  r0:TGTGGTCC r1:TTDXSGXD r2:DDGXCXTD r3:DGSDDTST r4:XCCDTCXX r5:CDDXSTTD r6:TCTSDXCG
#093 Lv08 T06 [combat] reply={"m":2} -> move 2 | tok=952p(384c)+5o 1544ms
  r0:SCXSGTCC r1:TTCXSGXD r2:TTXXCXTD r3:DGXDDTST r4:XCCDTCXX r5:CDDXSTTD r6:TCTSDXCG
#094 Lv08 T07 [combat] reply={"m":2} -> move 2 | tok=912p(384c)+5o 487ms
  r0:SCSSGTCC r1:TTDCSGXD r2:TTXXCXTD r3:DGSDDTST r4:XCCDTCXX r5:CDDXSTTD r6:TCTSDXCG
#095 Lv08 T08 [combat] reply={"m":7} -> move 7 | tok=876p(384c)+5o 406ms
  r0:XCTCXTCC r1:SDXSDGXD r2:TCXXGCTD r3:TTDCDTST r4:DTDDTCXX r5:XGSXSTTD r6:TCTSDXCG
#096 Lv08 T09 [combat] reply={"m":5} -> move 5 | tok=906p(384c)+5o 491ms
  r0:XTSXSDTC r1:SCGXDTCD r2:TDTCDGXD r3:TTCDTCTT r4:DTXSDTSX r5:XGDCGCXD r6:TCTXDXCG
#097 Lv08 T10 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=893p(384c)+9o 519ms
  r0:XTSXTDTC r1:SCGXXTCD r2:TDTCGGXD r3:TTCTDCTT r4:DTXSSTSX r5:XGDCGCXD r6:TCTXDXCG
#098 Lv08 T11 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=848p(384c)+9o 484ms
  r0:DCDCTDTC r1:XTSXXTCD r2:SCGXGGXD r3:TDCCDCTT r4:DTXSSTSX r5:XGDCGCXD r6:TCTXDXCG
#099 Lv08 T12 [combat] reply={"m":7} -> move 7 | tok=918p(384c)+5o 479ms
  r0:DCSTSXXD r1:XTSXTTGC r2:SCGCTXTD r3:TDCXGGTT r4:DTXCDCCX r5:XGDCGCXD r6:TCTXDXCG
#100 Lv08 T12 [bounty_draft] reply={"p":2} -> pick 2 | tok=709p(384c)+5o 432ms
#101 Lv09 T01 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=933p(384c)+9o 475ms
  r0:SXXCSGSX r1:XDDTXGTS r2:XCSTDXDG r3:DDXGCXCT r4:CSSTDCSD r5:SSGCGGXS r6:TDCTTCXS
#102 Lv09 T02 [combat] reply={"m":0} -> move 0 | tok=981p(384c)+5o 500ms
  r0:TSXCGTSX r1:CDDTSTSS r2:TCSTGGTG r3:DDXGCGCT r4:CSSTDCSD r5:SSGCGGXS r6:TDCTTCXS
#103 Lv09 T03 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=987p(384c)+9o 519ms
  r0:TSXSXDXD r1:CDDCGDSX r2:TCSTGGTG r3:DDXGCGCT r4:CSSTDCSD r5:SSGCGGXS r6:TDCTTCXS
#104 Lv09 T04 [combat] reply={"m":7} -> move 7 | tok=970p(384c)+5o 502ms
  r0:TSXSXDSG r1:CDDCGDSD r2:TCSTGGTC r3:DDXGCGXD r4:CSSTDCSD r5:SSGCGGTG r6:TDCTTCCT
#105 Lv09 T05 [combat] reply={"m":3} -> move 3 | tok=940p(384c)+5o 471ms
  r0:XTDSXDST r1:TSXCGDSG r2:CDDTGGTS r3:TCSGCGXG r4:DDXTDCSC r5:CSGCGGTG r6:TDCTTCCT
#106 Lv09 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=921p(384c)+9o 537ms
  r0:XTDSXDCT r1:TSXCGDSG r2:CDDTGGCT r3:TCSGCGXG r4:DDXTDCSC r5:CSGCGGTG r6:TDCTTCCT
#107 Lv09 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=844p(384c)+9o 467ms
  r0:XTDSXXCT r1:TSXCSTSG r2:CDDTGCCT r3:TCSGCSXG r4:DDXTDCSC r5:CSGCGGTG r6:TDCTTCCT
```

</details>
