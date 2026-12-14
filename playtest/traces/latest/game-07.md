# Game 07 — DEFEAT @ LV 13

- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 13** (`defeat`, Level `13/15`, Stage `3`)
- **Final Hero:** LV `13` | HP `0/240` | SHD `0` | ATK `44` | Mult `1.45x`
- **Final Powers (3/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] QUICK DRAW` (T2 star, 10g) · `[2] DYNAMITE TOSS` (T2 dynamite, 11g)
- **Bounties Picked (10):** `bandolier_charge`, `saloon_tonic`, `iron_sights`, `bandolier_charge`, `iron_sights`, `saloon_tonic`, `iron_sights`, `iron_sights`, `iron_sights`, `bandolier_charge`
- **Combat Telemetry:** `175` swaps | `46` extra turns | `3005` dmg dealt | `727` dmg taken
- **LLM Usage & Timing:** `187` decisions (`0` fallbacks) | Prompt `139,904` tok (Cached `48,128` tok, `34.4%`) | Completion `1,559` tok | Total `141,463` tok | `137.46s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `tmove 0 0` — (0,5-1,5) 3C | Took 10 dmg |
| 2 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `tmove 0 0` — (1,2-1,3) 3C | (1,2-1,3) 3C |
| 3 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `tmove 0 0` — (1,4-1,5) 3T | (1,4-1,5) 3T |
| 4 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `tmove 0 0` — (2,2-2,3) 3D | Took 15 dmg |
| 5 | 1 | `combat` | 155/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 1` — (1,3-1,4) 3S | +1 EXTRA TURN |
| 6 | 1 | `combat` | 155/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `tmove 0 0` — (0,2-1,2) 3T | (0,2-1,2) 3T |
| 7 | 1 | `combat` | 155/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 0` — (1,3-1,4) 3T | (1,3-1,4) 3T |
| 8 | 1 | `combat` | 155/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `tmove 0 3` — (2,4-2,5) 3X ~18dmg | Dealt 18 dmg |
| 9 | 1 | `combat` | 155/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `tmove 0 0` — (2,3-2,4) 3D | Took 10 dmg |
| 10 | 1 | `combat` | 145/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `tmove 0 0` — (2,3-3,3) 3S | Dealt 50 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 11 | 1 | `bounty_draft` | 145/180hp 18atk · [0]SNAP SHOT(T1 3/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 2 (HP 145->180) |
| 12 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `tmove 0 0` — (1,6-2,6) 3X ~20dmg | Dealt 20 dmg |
| 13 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 67/87hp | `tmove 0 1` — (2,2-2,3) 3X ~20dmg | Dealt 20 dmg |
| 14 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 47/87hp | `tmove 0 0` — (0,4-1,4) 3S | (0,4-1,4) 3S |
| 15 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 47/87hp | `tmove 0 0` — (1,1-2,1) 3T | (1,1-2,1) 3T |
| 16 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 47/87hp | `tmove 0 3` — (3,3-3,4) 3X ~20dmg | Dealt 20 dmg; Took 11 dmg |
| 17 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 27/87hp | `tmove 0 0` — (3,1-4,1) 3C | (3,1-4,1) 3C |
| 18 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 27/87hp | `tmove 0 1` — (4,0-5,0) 3D | (4,0-5,0) 3D |
| 19 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 27/87hp | `tmove 0 0` — (1,1-1,2) 3D | Took 11 dmg |
| 20 | 2 | `combat` | 158/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 27/87hp | `move 1` — (1,2-2,2) 3D | (1,2-2,2) 3D |
| 21 | 2 | `combat` | 158/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 27/87hp | `tmove 0 3` — (4,2-5,2) 4S +TURN | +1 EXTRA TURN |
| 22 | 2 | `combat` | 158/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 27/87hp | `tmove 0 5` — (5,0-6,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 27 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 23 | 2 | `bounty_draft` | 158/180hp 20atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 3 (HP 158->210) |
| 24 | 3 | `combat` | 210/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 3` — (1,5-2,5) 4C +TURN | +1 EXTRA TURN |
| 25 | 3 | `combat` | 210/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (1,0-2,0) 3X ~20dmg | Dealt 44 dmg; Took 11 dmg |
| 26 | 3 | `combat` | 199/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 33/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 9` — (5,1-6,1) 3X ~20dmg | Dealt 20 dmg |
| 27 | 3 | `combat` | 199/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 13/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 2` — (1,4-1,5) 3S | (1,4-1,5) 3S |
| 28 | 3 | `combat` | 199/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 13/77hp · [1]DUST DRIFTER 77/77hp | `move 0` — (2,0-2,1) 3D | (2,0-2,1) 3D |
| 29 | 3 | `combat` | 199/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 13/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 8` — (4,5-5,5) 4T +TURN | +1 EXTRA TURN |
| 30 | 3 | `combat` | 199/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 13/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (1,0-1,1) 3X ~20dmg | Dealt 13 dmg; KO'd DUST DRIFTER; Took 24 dmg |
| 31 | 3 | `combat` | 175/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 9` — (4,5-4,6) 4S +TURN | +1 EXTRA TURN |
| 32 | 3 | `combat` | 175/210hp 20atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 77/77hp | `move 2` — (2,1-3,1) 3G+3T FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg |
| 33 | 3 | `combat` | 175/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 39/77hp | `tmove 1 7` — (4,6-4,7) 3X ~20dmg | Dealt 20 dmg; Took 11 dmg |
| 34 | 3 | `combat` | 164/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 19/77hp | `move 5` — (2,3-2,4) 3T+5C +TURN | +1 EXTRA TURN |
| 35 | 3 | `combat` | 164/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 19/77hp | `move 9` — (3,3-3,4) 4T +TURN | +1 EXTRA TURN |
| 36 | 3 | `combat` | 164/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 19/77hp | `tmove 1 0` — (1,1-2,1) 3S | (1,1-2,1) 3S |
| 37 | 3 | `combat` | 164/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 19/77hp | `tmove 1 1` — (0,5-1,5) 4X ~29dmg +TURN | Dealt 19 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 38 | 3 | `bounty_draft` | 164/210hp 20atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 4 (HP 164->206) |
| 39 | 4 | `combat` | 206/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 5` — (1,1-2,1) 3X ~24dmg | Dealt 24 dmg; Took 12 dmg |
| 40 | 4 | `combat` | 194/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 74/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,5-0,6) 3X ~24dmg | Dealt 24 dmg |
| 41 | 4 | `combat` | 194/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 50/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (1,5-2,5) 3S | (1,5-2,5) 3S |
| 42 | 4 | `combat` | 194/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 50/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,0-0,1) 3X ~24dmg | Dealt 24 dmg; Took 12 dmg |
| 43 | 4 | `combat` | 182/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 26/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 13` — (6,0-6,1) 3G +3gold | (6,0-6,1) 3G +3gold |
| 44 | 4 | `combat` | 182/210hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 26/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,5-0,6) 3S+3T | Took 12 dmg |
| 45 | 4 | `combat` | 170/210hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 26/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,5-0,6) 3S | Dealt 26 dmg; KO'd CATTLE RUSTLER |
| 46 | 4 | `combat` | 170/210hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 0` — (1,0-2,0) 3T | (1,0-2,0) 3T |
| 47 | 4 | `combat` | 170/210hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 5` — (4,0-4,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 75 dmg |
| 48 | 4 | `combat` | 170/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 6/81hp | `tmove 1 0` — (1,4-1,5) 3T | Took 11 dmg |
| 49 | 4 | `combat` | 159/210hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 6/81hp | `tmove 1 1` — (2,6-2,7) 3D+3S | Took 11 dmg |
| 50 | 4 | `combat` | 148/210hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 6/81hp | `tmove 1 1` — (2,7-3,7) 3X ~24dmg | Dealt 6 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 51 | 4 | `bounty_draft` | 148/210hp 24atk · [0]SNAP SHOT(T1 3/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 5 (HP 148->201) |
| 52 | 5 | `combat` | 201/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 4` — [target 1] (3,3-4,3) 3X ~26dmg+3S | Targeted [1] CATTLE RUSTLER; Dealt 26 dmg |
| 53 | 5 | `combat` | 201/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 77/103hp | `tmove 1 0` — (1,2-2,2) 3X ~26dmg | Dealt 26 dmg; +1 EXTRA TURN |
| 54 | 5 | `combat` | 201/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 51/103hp | `tmove 1 3` — (1,5-2,5) 4C +TURN | +1 EXTRA TURN |
| 55 | 5 | `combat` | 201/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 51/103hp | `tmove 1 0` — (2,0-3,0) 3T | (2,0-3,0) 3T |
| 56 | 5 | `combat` | 201/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 51/103hp | `tmove 1 2` — (3,1-3,2) 3S | (3,1-3,2) 3S |
| 57 | 5 | `combat` | 201/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 51/103hp | `tmove 1 1` — (0,4-1,4) 3X ~26dmg | Dealt 26 dmg |
| 58 | 5 | `combat` | 201/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 25/103hp | `tmove 1 6` — (1,4-1,5) 4S +TURN | +1 EXTRA TURN |
| 59 | 5 | `combat` | 201/210hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 25/103hp | `tmove 1 0` — (0,0-0,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 25 dmg; KO'd CATTLE RUSTLER |
| 60 | 5 | `combat` | 201/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 5` — (4,6-4,7) 3S | Took 15 dmg |
| 61 | 5 | `combat` | 186/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 6` — (4,5-5,5) 3X ~26dmg | Dealt 26 dmg |
| 62 | 5 | `combat` | 186/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 115/141hp | `move 5` — (1,3-1,4) 3G +3gold | (1,3-1,4) 3G +3gold |
| 63 | 5 | `combat` | 186/210hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 115/141hp | `tmove 0 1` — (0,2-0,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg |
| 64 | 5 | `combat` | 186/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 59/141hp | `tmove 0 11` — (3,4-4,4) 3C | (3,4-4,4) 3C |
| 65 | 5 | `combat` | 186/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 59/141hp | `tmove 0 1` — (2,3-3,3) 3D | (2,3-3,3) 3D |
| 66 | 5 | `combat` | 186/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 59/141hp | `tmove 0 0` — (2,3-2,4) 3T | (2,3-2,4) 3T |
| 67 | 5 | `combat` | 186/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 59/141hp | `tmove 0 2` — (2,2-2,3) 3X ~26dmg | Dealt 26 dmg |
| 68 | 5 | `combat` | 186/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 33/141hp | `move 9` — (4,5-4,6) 3D | (4,5-4,6) 3D |
| 69 | 5 | `combat` | 186/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 33/141hp | `tmove 0 0` — (0,2-1,2) 3G +3gold | (0,2-1,2) 3G +3gold |
| 70 | 5 | `combat` | 186/210hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 33/141hp | `tmove 0 3` — (2,6-3,6) 5S +TURN | Dealt 31 dmg; +1 EXTRA TURN |
| 71 | 5 | `combat` | 186/210hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 2/141hp | `tmove 0 0` — (2,5-3,5) 3C | (2,5-3,5) 3C |
| 72 | 5 | `combat` | 186/210hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 2/141hp | `tmove 0 6` — (4,4-4,5) 4X ~38dmg +TURN | Dealt 2 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 73 | 5 | `power_draft` | 186/210hp 26atk · [0]SNAP SHOT(T1 3/6) | (wave cleared) | `pick 1` — Drafted QUICK DRAW (T2 star) | Drafted QUICK DRAW (T2 star); Started Lv 6 (HP 186->210) |
| 74 | 6 | `combat` | 210/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 19` — (4,3-4,4) 4X ~38dmg +TURN | Dealt 38 dmg; +1 EXTRA TURN |
| 75 | 6 | `combat` | 210/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DUST OUTLAW 75/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 8` — (2,1-2,2) 5D+3T +TURN | +1 EXTRA TURN |
| 76 | 6 | `combat` | 210/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DUST OUTLAW 75/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 1` — (1,1-2,1) 5X ~49dmg +TURN | Dealt 49 dmg; +1 EXTRA TURN |
| 77 | 6 | `combat` | 210/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DUST OUTLAW 26/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 5` — (3,6-3,7) 3X ~26dmg | Dealt 26 dmg; KO'd DUST OUTLAW |
| 78 | 6 | `combat` | 210/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [1]*DUST DRIFTER 90/90hp | `tmove 1 1` — (3,0-3,1) 3S +3star | (3,0-3,1) 3S +3star |
| 79 | 6 | `combat` | 210/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | [1]*DUST DRIFTER 90/90hp | `move 1` — (3,5-3,6) 3T | (3,5-3,6) 3T |
| 80 | 6 | `combat` | 210/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | [1]*DUST DRIFTER 90/90hp | `tmove 1 0` — (2,1-2,2) 3T | (2,1-2,2) 3T |
| 81 | 6 | `combat` | 210/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | [1]*DUST DRIFTER 90/90hp | `tmove 1 0` — (2,3-2,4) 3D | (2,3-2,4) 3D |
| 82 | 6 | `combat` | 210/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | [1]*DUST DRIFTER 90/90hp | `tmove 1 4` — (5,4-6,4) 4C +TURN | +1 EXTRA TURN |
| 83 | 6 | `combat` | 210/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | [1]*DUST DRIFTER 90/90hp | `tmove 1 3` — (3,4-4,4) 3C | Took 12 dmg |
| 84 | 6 | `combat` | 198/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | [1]*DUST DRIFTER 90/90hp | `tmove 1 7` — (3,5-3,6) 3T | (3,5-3,6) 3T |
| 85 | 6 | `combat` | 198/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | [1]*DUST DRIFTER 90/90hp | `tmove 1 1` — (0,3-1,3) 4D +TURN | +1 EXTRA TURN |
| 86 | 6 | `combat` | 198/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | [1]*DUST DRIFTER 90/90hp | `tmove 1 1` — (3,4-3,5) 3S +3star | (3,4-3,5) 3S +3star |
| 87 | 6 | `combat` | 198/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 6/10) | [1]*DUST DRIFTER 90/90hp | `tmove 1 6` — (3,4-4,4) 4T+3C +TURN | +1 EXTRA TURN |
| 88 | 6 | `combat` | 198/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 6/10) | [1]*DUST DRIFTER 90/90hp | `tmove 1 7` — (4,4-5,4) 3X ~26dmg | Dealt 26 dmg; Took 12 dmg |
| 89 | 6 | `combat` | 186/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 6/10) | [1]*DUST DRIFTER 64/90hp | `tmove 1 8` — (4,6-5,6) 3S +3star | (4,6-5,6) 3S +3star |
| 90 | 6 | `combat` | 186/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 9/10) | [1]*DUST DRIFTER 64/90hp | `tmove 1 4` — (2,5-3,5) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 49 dmg; +1 EXTRA TURN |
| 91 | 6 | `combat` | 186/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 2/10) | [1]*DUST DRIFTER 15/90hp | `tmove 1 3` — (2,6-2,7) 3X ~26dmg | Dealt 15 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 92 | 6 | `bounty_draft` | 186/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 2/10) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 7 (HP 186->210) |
| 93 | 7 | `combat` | 210/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 4` — (3,3-3,4) 3X ~30dmg | Dealt 30 dmg |
| 94 | 7 | `combat` | 210/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*RATTLER BANDIT 98/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `move 1` — (1,4-2,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 95 | 7 | `combat` | 210/210hp 30atk · [0]SNAP SHOT(T1 4/6), [1]QUICK DRAW(T2 0/10) | [0]*RATTLER BANDIT 98/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 0` — (1,4-1,5) 3T | Took 15 dmg |
| 96 | 7 | `combat` | 195/210hp 30atk · [0]SNAP SHOT(T1 4/6), [1]QUICK DRAW(T2 0/10) | [0]*RATTLER BANDIT 98/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 4` — (2,5-3,5) 3X ~30dmg | Dealt 30 dmg; Took 15 dmg |
| 97 | 7 | `combat` | 180/210hp 30atk · [0]SNAP SHOT(T1 4/6), [1]QUICK DRAW(T2 0/10) | [0]*RATTLER BANDIT 68/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 4` — (3,3-4,3) 3S +3star | (3,3-4,3) 3S +3star |
| 98 | 7 | `combat` | 180/210hp 30atk · [0]SNAP SHOT(T1 4/6), [1]QUICK DRAW(T2 3/10) | [0]*RATTLER BANDIT 68/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `move 5` — (2,3-3,3) 4D +TURN | +1 EXTRA TURN |
| 99 | 7 | `combat` | 180/210hp 30atk · [0]SNAP SHOT(T1 4/6), [1]QUICK DRAW(T2 3/10) | [0]*RATTLER BANDIT 68/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 3` — (2,1-2,2) 3X ~30dmg | Dealt 30 dmg |
| 100 | 7 | `combat` | 180/210hp 30atk · [0]SNAP SHOT(T1 4/6), [1]QUICK DRAW(T2 3/10) | [0]*RATTLER BANDIT 38/128hp (6/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 4` — (2,5-3,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; KO'd RATTLER BANDIT |
| 101 | 7 | `combat` | 180/210hp 30atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 3/10) | [1]*DUST OUTLAW 118/118hp (6/9) | `move 1` — (1,2-1,3) 3X ~30dmg | Dealt 30 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 102 | 7 | `combat` | 160/210hp 30atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 3/10) | [1]*DUST OUTLAW 88/118hp (0/9) | `tmove 1 1` — (1,1-1,2) 4T +TURN | +1 EXTRA TURN |
| 103 | 7 | `combat` | 160/210hp 30atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 3/10) | [1]*DUST OUTLAW 88/118hp (0/9) | `tmove 1 4` — (4,1-4,2) 3X ~30dmg | Dealt 30 dmg |
| 104 | 7 | `combat` | 160/210hp 30atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 3/10) | [1]*DUST OUTLAW 58/118hp (3/9) | `tmove 1 6` — (4,3-4,4) 3S +3star | Took 15 dmg |
| 105 | 7 | `combat` | 145/210hp 30atk · [0]SNAP SHOT(T1 4/6), [1]QUICK DRAW(T2 6/10) | [1]*DUST OUTLAW 58/118hp (3/9) | `tmove 1 1` — (2,4-3,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 58 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 106 | 7 | `bounty_draft` | 145/210hp 30atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 6/10) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 8 (HP 145->229) |
| 107 | 8 | `combat` | 229/240hp 30atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 5` — (3,1-3,2) 3S +3star | Took 31 dmg |
| 108 | 8 | `combat` | 198/240hp 30atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | [0]*DYNAMITE KID 140/140hp (4/8) · [1]DUST OUTLAW 124/124hp (4/9) | `move 5` — (3,3-4,3) 4T +TURN | +1 EXTRA TURN |
| 109 | 8 | `combat` | 198/240hp 30atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 6/10) | [0]*DYNAMITE KID 140/140hp (4/8) · [1]DUST OUTLAW 124/124hp (4/9) | `tmove 0 0` — (1,2-2,2) 4X ~44dmg +TURN | Cast SNAP SHOT; Dealt 108 dmg; +1 EXTRA TURN |
| 110 | 8 | `combat` | 198/240hp 30atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 6/10) | [0]*DYNAMITE KID 32/140hp (4/8) · [1]DUST OUTLAW 124/124hp (4/9) | `tmove 0 6` — (3,3-3,4) 3X ~30dmg | Cast QUICK DRAW; Dealt 32 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 111 | 8 | `combat` | 198/240hp 30atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 1/10) | [1]*DUST OUTLAW 124/124hp (4/9) | `tmove 1 9` — (5,2-6,2) 4G +TURN +4gold | +1 EXTRA TURN |
| 112 | 8 | `combat` | 198/240hp 30atk · [0]SNAP SHOT(T1 4/6), [1]QUICK DRAW(T2 1/10) | [1]*DUST OUTLAW 124/124hp (4/9) | `tmove 1 2` — (1,5-2,5) 4X ~44dmg +TURN | Dealt 44 dmg; +1 EXTRA TURN |
| 113 | 8 | `combat` | 198/240hp 30atk · [0]SNAP SHOT(T1 4/6), [1]QUICK DRAW(T2 4/10) | [1]*DUST OUTLAW 80/124hp (4/9) | `tmove 1 2` — (1,6-1,7) 4C +TURN | +1 EXTRA TURN |
| 114 | 8 | `combat` | 198/240hp 30atk · [0]SNAP SHOT(T1 4/6), [1]QUICK DRAW(T2 4/10) | [1]*DUST OUTLAW 80/124hp (4/9) | `tmove 1 2` — (4,1-5,1) 4C +TURN | Dealt 80 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 115 | 8 | `bounty_draft` | 198/240hp 30atk · [0]SNAP SHOT(T1 7/6), [1]QUICK DRAW(T2 4/10) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 9 (HP 198->240) |
| 116 | 9 | `combat` | 240/240hp 34atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 4` — (2,6-2,7) 5D+3S +TURN +3star | Dealt 59 dmg; +1 EXTRA TURN |
| 117 | 9 | `combat` | 240/240hp 34atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | [0]*DYNAMITE KID 87/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 1` — (0,7-1,7) 3X ~34dmg | Dealt 34 dmg |
| 118 | 9 | `combat` | 240/240hp 34atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | [0]*DYNAMITE KID 53/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 1` — (1,6-1,7) 3S +3star | (1,6-1,7) 3S +3star |
| 119 | 9 | `combat` | 240/240hp 34atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 6/10) | [0]*DYNAMITE KID 53/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 0` — (2,0-2,1) 3T | Took 17 dmg |
| 120 | 9 | `combat` | 223/240hp 34atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 6/10) | [0]*DYNAMITE KID 53/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 0` — (0,2-1,2) 3G +3gold | (0,2-1,2) 3G +3gold |
| 121 | 9 | `combat` | 223/240hp 34atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 6/10) | [0]*DYNAMITE KID 53/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 3` — (3,0-4,0) 3S +3star | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 122 | 9 | `combat` | 205/240hp 34atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 9/10) | [0]*DYNAMITE KID 53/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 4` — (2,3-2,4) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 53 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 123 | 9 | `combat` | 205/240hp 34atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 2/10) | [1]*RATTLER BANDIT 140/140hp (0/8) | `tmove 1 2` — (2,2-2,3) 3S +3star | +1 EXTRA TURN |
| 124 | 9 | `combat` | 205/240hp 34atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 5/10) | [1]*RATTLER BANDIT 140/140hp (0/8) | `tmove 1 6` — (3,1-4,1) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 73 dmg; +1 EXTRA TURN |
| 125 | 9 | `combat` | 205/240hp 34atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 5/10) | [1]*RATTLER BANDIT 67/140hp (0/8) | `tmove 1 0` — (1,4-1,5) 3D | (1,4-1,5) 3D |
| 126 | 9 | `combat` | 205/240hp 34atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 5/10) | [1]*RATTLER BANDIT 67/140hp (3/8) | `tmove 1 1` — (0,3-1,3) 4S+3T +TURN +4star | Dealt 54 dmg; +1 EXTRA TURN |
| 127 | 9 | `combat` | 205/240hp 34atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 9/10) | [1]*RATTLER BANDIT 13/140hp (3/8) | `tmove 1 2` — (2,4-3,4) 3X ~34dmg | Dealt 13 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 128 | 9 | `bounty_draft` | 205/240hp 34atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 9/10) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 10 (HP 205->240) |
| 129 | 10 | `combat` | 240/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 1 3` — [target 1] (3,2-4,2) 4C +TURN | Targeted [1] RATTLER BANDIT; +1 EXTRA TURN |
| 130 | 10 | `combat` | 240/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 7/10) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 146/146hp (0/8) | `tmove 1 0` — (2,2-3,2) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 72 dmg; +1 EXTRA TURN |
| 131 | 10 | `combat` | 240/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 74/146hp (0/8) | `tmove 1 3` — (3,2-3,3) 4D +TURN | +1 EXTRA TURN |
| 132 | 10 | `combat` | 240/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 0/10) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 74/146hp (0/8) | `tmove 1 0` — (0,2-1,2) 3X ~38dmg+3T | Dealt 38 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 64 dmg |
| 133 | 10 | `combat` | 176/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 0/10) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 36/146hp (3/8) | `tmove 1 0` — (0,2-1,2) 3X ~38dmg | Dealt 36 dmg; KO'd RATTLER BANDIT |
| 134 | 10 | `combat` | 176/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 219/219hp (3/10) | `tmove 0 0` — (0,4-0,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 82 dmg |
| 135 | 10 | `combat` | 176/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 137/219hp (3/10) | `tmove 0 7` — (3,6-3,7) 3S+3C +3star | +1 EXTRA TURN |
| 136 | 10 | `combat` | 176/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 137/219hp (3/10) | `tmove 0 6` — (5,1-5,2) 3S +3star | Took 20 dmg |
| 137 | 10 | `combat` | 156/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 137/219hp (6/10) | `tmove 0 0` — (0,1-0,2) 3S +3star | (0,1-0,2) 3S +3star |
| 138 | 10 | `combat` | 156/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 9/10) | [0]*CANYON BRUTE 137/219hp (9/10) | `tmove 0 0` — (0,3-1,3) 3T | (0,3-1,3) 3T |
| 139 | 10 | `combat` | 156/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 9/10) | [0]*CANYON BRUTE 137/219hp (9/10) | `tmove 0 0` — (2,3-3,3) 3C | Took 20 dmg |
| 140 | 10 | `combat` | 136/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 9/10) | [0]*CANYON BRUTE 137/219hp (9/10) | `tmove 0 1` — (2,4-2,5) 3D+3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 72 dmg; +1 EXTRA TURN |
| 141 | 10 | `combat` | 136/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 2/10) | [0]*CANYON BRUTE 65/219hp (9/10) | `tmove 0 6` — (3,4-3,5) 4T +TURN | +1 EXTRA TURN |
| 142 | 10 | `combat` | 136/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 2/10) | [0]*CANYON BRUTE 65/219hp (9/10) | `tmove 0 8` — (4,5-4,6) 4S +TURN +4star | +1 EXTRA TURN |
| 143 | 10 | `combat` | 136/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 65/219hp (9/10) | `tmove 0 2` — (2,2-3,2) 3D | (2,2-3,2) 3D |
| 144 | 10 | `combat` | 136/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 65/219hp (9/10) | `tmove 0 0` — (1,0-1,1) 3D | (1,0-1,1) 3D |
| 145 | 10 | `combat` | 136/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 65/219hp (9/10) | `tmove 0 0` — (2,2-3,2) 3X ~38dmg | Dealt 38 dmg; Enemy cast CANYON BRUTE: HEAVY BLAST; Took 56 dmg |
| 146 | 10 | `combat` | 80/240hp 38atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 4/10) | [0]*CANYON BRUTE 27/219hp (0/10) | `tmove 0 2` — (2,3-3,3) 3S +3star | Took 20 dmg |
| 147 | 10 | `combat` | 60/240hp 38atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 7/10) | [0]*CANYON BRUTE 27/219hp (4/10) | `tmove 0 4` — (2,6-2,7) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 27 dmg; KO'd CANYON BRUTE; Cleared Lv 10 -> power_draft |
| 148 | 10 | `power_draft` | 60/240hp 38atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 0/10) | (wave cleared) | `pick 1 0` — Drafted DYNAMITE TOSS (T2 dynamite) | Drafted DYNAMITE TOSS (T2 dynamite); Started Lv 11 (HP 60->108) |
| 149 | 11 | `combat` | 108/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10), [2]DYNAMITE TOSS(T2 0/11) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 5` — (2,5-3,5) 3X ~38dmg | Dealt 38 dmg |
| 150 | 11 | `combat` | 108/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10), [2]DYNAMITE TOSS(T2 0/11) | [0]*BOUNTY HUNTER 150/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 1` — (1,1-1,2) 3X ~38dmg | Dealt 38 dmg |
| 151 | 11 | `combat` | 108/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10), [2]DYNAMITE TOSS(T2 0/11) | [0]*BOUNTY HUNTER 112/188hp (3/9,3/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 0` — (0,3-1,3) 3D +3dynamite | (0,3-1,3) 3D +3dynamite |
| 152 | 11 | `combat` | 108/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10), [2]DYNAMITE TOSS(T2 3/11) | [0]*BOUNTY HUNTER 112/188hp (3/9,6/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 9` — (3,4-4,4) 3X ~38dmg | Dealt 84 dmg |
| 153 | 11 | `combat` | 108/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 0/10), [2]DYNAMITE TOSS(T2 3/11) | [0]*BOUNTY HUNTER 28/188hp (6/9,6/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 0` — (0,4-0,5) 3S +3star | Enemy cast BOUNTY HUNTER: TONIC SWIG; Enemy healed 28 HP |
| 154 | 11 | `combat` | 108/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 3/10), [2]DYNAMITE TOSS(T2 3/11) | [0]*BOUNTY HUNTER 56/188hp (6/9,0/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 0` — (0,6-1,6) 3X ~38dmg | Dealt 38 dmg |
| 155 | 11 | `combat` | 108/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 3/10), [2]DYNAMITE TOSS(T2 3/11) | [0]*BOUNTY HUNTER 18/188hp (6/9,4/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 0` — (0,3-0,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 18 dmg; KO'd BOUNTY HUNTER |
| 156 | 11 | `combat` | 108/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10), [2]DYNAMITE TOSS(T2 3/11) | [1]*DUST OUTLAW 140/140hp (6/9) | `tmove 1 1` — (3,2-4,2) 3S +3star | (3,2-4,2) 3S +3star |
| 157 | 11 | `combat` | 108/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 6/10), [2]DYNAMITE TOSS(T2 3/11) | [1]*DUST OUTLAW 140/140hp (6/9) | `tmove 1 3` — (0,4-1,4) 4T +TURN | +1 EXTRA TURN |
| 158 | 11 | `combat` | 108/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 6/10), [2]DYNAMITE TOSS(T2 3/11) | [1]*DUST OUTLAW 140/140hp (6/9) | `tmove 1 1` — (1,4-2,4) 3S +3star | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 159 | 11 | `combat` | 88/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 9/10), [2]DYNAMITE TOSS(T2 3/11) | [1]*DUST OUTLAW 140/140hp (0/9) | `move 1` — (0,6-1,6) 5G+3T +TURN +5gold | +1 EXTRA TURN |
| 160 | 11 | `combat` | 88/240hp 38atk · [0]SNAP SHOT(T1 5/6), [1]QUICK DRAW(T2 9/10), [2]DYNAMITE TOSS(T2 3/11) | [1]*DUST OUTLAW 140/140hp (0/9) | `tmove 1 3` — (3,5-3,6) 3D +3dynamite | +1 EXTRA TURN |
| 161 | 11 | `combat` | 88/240hp 38atk · [0]SNAP SHOT(T1 5/6), [1]QUICK DRAW(T2 9/10), [2]DYNAMITE TOSS(T2 6/11) | [1]*DUST OUTLAW 140/140hp (0/9) | `tmove 1 6` — (4,5-4,6) 4S +TURN FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 72 dmg; +1 EXTRA TURN |
| 162 | 11 | `combat` | 88/240hp 38atk · [0]SNAP SHOT(T1 5/6), [1]QUICK DRAW(T2 3/10), [2]DYNAMITE TOSS(T2 6/11) | [1]*DUST OUTLAW 68/140hp (0/9) | `tmove 1 0` — (0,3-0,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 68 dmg; KO'd DUST OUTLAW; Cleared Lv 11 -> bounty_draft |
| 163 | 11 | `bounty_draft` | 88/240hp 38atk · [0]SNAP SHOT(T1 2/6), [1]QUICK DRAW(T2 3/10), [2]DYNAMITE TOSS(T2 6/11) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 12 (HP 88->136) |
| 164 | 12 | `combat` | 136/240hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10), [2]DYNAMITE TOSS(T2 0/11) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `tmove 1 4` — [target 1] (2,2-3,2) 4X ~61dmg +TURN | Targeted [1] DYNAMITE KID; Dealt 61 dmg; +1 EXTRA TURN |
| 165 | 12 | `combat` | 136/240hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10), [2]DYNAMITE TOSS(T2 0/11) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 104/165hp (0/8) | `tmove 1 8` — (4,0-5,0) 3X ~42dmg | Dealt 42 dmg |
| 166 | 12 | `combat` | 136/240hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10), [2]DYNAMITE TOSS(T2 0/11) | [0]CANYON BRUTE 237/237hp (3/10) · [1]*DYNAMITE KID 62/165hp (0/8) | `tmove 1 0` — (0,4-1,4) 4D +TURN +4dynamite | +1 EXTRA TURN |
| 167 | 12 | `combat` | 136/240hp 42atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 0/10), [2]DYNAMITE TOSS(T2 4/11) | [0]CANYON BRUTE 237/237hp (3/10) · [1]*DYNAMITE KID 62/165hp (0/8) | `move 4` — (3,4-4,4) 3D +3dynamite | (3,4-4,4) 3D +3dynamite |
| 168 | 12 | `combat` | 136/240hp 42atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 0/10), [2]DYNAMITE TOSS(T2 7/11) | [0]CANYON BRUTE 237/237hp (3/10) · [1]*DYNAMITE KID 62/165hp (0/8) | `tmove 1 0` — (2,4-2,5) 3S +3star | (2,4-2,5) 3S +3star |
| 169 | 12 | `combat` | 136/240hp 42atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 3/10), [2]DYNAMITE TOSS(T2 7/11) | [0]CANYON BRUTE 237/237hp (6/10) · [1]*DYNAMITE KID 62/165hp (0/8) | `tmove 1 1` — (1,4-2,4) 3D +3dynamite | (1,4-2,4) 3D +3dynamite |
| 170 | 12 | `combat` | 136/240hp 42atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 3/10), [2]DYNAMITE TOSS(T2 10/11) | [0]CANYON BRUTE 237/237hp (6/10) · [1]*DYNAMITE KID 62/165hp (0/8) | `tmove 1 5` — (4,2-5,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 62 dmg; KO'd DYNAMITE KID |
| 171 | 12 | `combat` | 136/240hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10), [2]DYNAMITE TOSS(T2 10/11) | [0]*CANYON BRUTE 237/237hp (6/10) | `tmove 0 3` — (2,3-2,4) 5S +TURN +5star | +1 EXTRA TURN |
| 172 | 12 | `combat` | 136/240hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 8/10), [2]DYNAMITE TOSS(T2 10/11) | [0]*CANYON BRUTE 237/237hp (6/10) | `tmove 0 8` — (4,4-4,5) 4D +TURN FIRE:DYNAMITE_TOSS | Cast DYNAMITE TOSS; Dealt 106 dmg; Took 21 dmg |
| 173 | 12 | `combat` | 115/240hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 8/10), [2]DYNAMITE TOSS(T2 3/11) | [0]*CANYON BRUTE 131/237hp (6/10) | `tmove 0 1` — (0,4-1,4) 3X ~42dmg | Dealt 42 dmg |
| 174 | 12 | `combat` | 115/240hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 8/10), [2]DYNAMITE TOSS(T2 3/11) | [0]*CANYON BRUTE 89/237hp (9/10) | `tmove 0 5` — (3,5-4,5) 3X ~42dmg | Dealt 42 dmg |
| 175 | 12 | `combat` | 115/240hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 8/10), [2]DYNAMITE TOSS(T2 3/11) | [0]*CANYON BRUTE 47/237hp (9/10) | `tmove 0 0` — (1,1-2,1) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 47 dmg; KO'd CANYON BRUTE; Cleared Lv 12 -> bounty_draft |
| 176 | 12 | `bounty_draft` | 115/240hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 1/10), [2]DYNAMITE TOSS(T2 3/11) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 13 (HP 115->175) |
| 177 | 13 | `combat` | 175/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10), [2]DYNAMITE TOSS(T2 0/11) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 2 8` — [target 2] (4,3-5,3) 3X ~44dmg | Targeted [2] DUST OUTLAW; Dealt 44 dmg; Took 19 dmg |
| 178 | 13 | `combat` | 156/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10), [2]DYNAMITE TOSS(T2 0/11) | [0]BOUNTY HUNTER 203/203hp (3/9,5/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]*DUST OUTLAW 107/151hp (0/9) | `tmove 2 0` — (0,1-1,1) 3X ~44dmg | Dealt 44 dmg |
| 179 | 13 | `combat` | 156/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10), [2]DYNAMITE TOSS(T2 0/11) | [0]BOUNTY HUNTER 203/203hp (3/9,8/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]*DUST OUTLAW 63/151hp (0/9) | `tmove 2 2` — (4,7-5,7) 3D +3dynamite | (4,7-5,7) 3D +3dynamite |
| 180 | 13 | `combat` | 156/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10), [2]DYNAMITE TOSS(T2 3/11) | [0]BOUNTY HUNTER 203/203hp (6/9,8/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]*DUST OUTLAW 63/151hp (0/9) | `tmove 2 0` — (0,1-1,1) 3D +3dynamite | Enemy cast BOUNTY HUNTER: SNIPE; Took 26 dmg |
| 181 | 13 | `combat` | 130/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10), [2]DYNAMITE TOSS(T2 6/11) | [0]BOUNTY HUNTER 203/203hp (0/9,8/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]*DUST OUTLAW 63/151hp (0/9) | `tmove 2 2` — (5,3-5,4) 3D +3dynamite | (5,3-5,4) 3D +3dynamite |
| 182 | 13 | `combat` | 130/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10), [2]DYNAMITE TOSS(T2 9/11) | [0]BOUNTY HUNTER 203/203hp (0/9,8/9) · [1]RATTLER BANDIT 164/164hp (6/8) · [2]*DUST OUTLAW 63/151hp (0/9) | `tmove 2 0` — (0,3-1,3) 3D FIRE:DYNAMITE_TOSS | Cast DYNAMITE TOSS; Dealt 63 dmg; KO'd DUST OUTLAW |
| 183 | 13 | `combat` | 130/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10), [2]DYNAMITE TOSS(T2 1/11) | [0]*BOUNTY HUNTER 203/203hp (3/9,8/9) · [1]RATTLER BANDIT 164/164hp (6/8) | `move 2` — (2,4-2,5) 3D +3dynamite | Took 20 dmg |
| 184 | 13 | `combat` | 110/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10), [2]DYNAMITE TOSS(T2 4/11) | [0]*BOUNTY HUNTER 203/203hp (3/9,8/9) · [1]RATTLER BANDIT 164/164hp (6/8) | `tmove 0 0` — (0,0-0,1) 3D +3dynamite | (0,0-0,1) 3D +3dynamite |
| 185 | 13 | `combat` | 110/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10), [2]DYNAMITE TOSS(T2 7/11) | [0]*BOUNTY HUNTER 203/203hp (6/9,8/9) · [1]RATTLER BANDIT 164/164hp (6/8) | `tmove 0 0` — (1,1-1,2) 3T | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 38 dmg |
| 186 | 13 | `combat` | 72/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10), [2]DYNAMITE TOSS(T2 7/11) | [0]*BOUNTY HUNTER 203/203hp (6/9,8/9) · [1]RATTLER BANDIT 164/164hp (0/8) | `tmove 0 0` — (0,4-0,5) 3S +3star | (0,4-0,5) 3S +3star |
| 187 | 13 | `combat` | 72/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10), [2]DYNAMITE TOSS(T2 7/11) | [0]*BOUNTY HUNTER 203/203hp (6/9,8/9) · [1]RATTLER BANDIT 164/164hp (3/8) | `tmove 0 1` — (3,1-3,2) 3D +3dynamite | Took 72 dmg; Defeated on Lv 13 |

<details>
<summary>Board States & Raw JSON Replies by Turn (187 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=663p(384c)+9o 906ms
  r0:CSTSTGCC r1:GSCXXCDT r2:SGDCGTDT r3:DCTDXTXS r4:GTCDDGDS r5:DXGTCGGD r6:TCCXSTTS
#002 Lv01 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=677p(256c)+9o 566ms
  r0:CSTCSCTS r1:GSCSTGDG r2:SGDCGTDG r3:DCTDXTXS r4:GTCDDGDS r5:DXGTCGGD r6:TCCXSTTS
#003 Lv01 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=635p(256c)+9o 752ms
  r0:CTGSDCTS r1:GSTGTGCG r2:SGDSGTDG r3:DCTDXTTS r4:GTCDDGXS r5:DXGTCGGD r6:TCCXSTTS
#004 Lv01 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=617p(256c)+9o 662ms
  r0:CTGSSDTS r1:GSTGTDCG r2:SGDSXXDG r3:DCTDXCTS r4:GTCDDGXS r5:DXGTCGGD r6:TCCXSTTS
#005 Lv01 T05 [combat] reply={"m":1} -> move 1 | tok=729p(256c)+5o 728ms
  r0:XSDDSDTS r1:CCXSCDCG r2:CGTDSXDG r3:DCTSGCTS r4:GTCGDGXS r5:DXGTCGGD r6:TCCXSTTS
#006 Lv01 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=702p(256c)+9o 858ms
  r0:XSTCXXTS r1:CCXCTDCG r2:CGTDSXDG r3:DCTSGCTS r4:GTCGDGXS r5:DXGTCGGD r6:TCCXSTTS
#007 Lv01 T07 [combat] reply={"m":0} -> move 0 | tok=640p(256c)+5o 1040ms
  r0:XCSCXXTS r1:CTTCTDCG r2:GDXDSXDG r3:DSXSGCTS r4:GTCGDGXS r5:DXGTCGGD r6:TCCXSTTS
#008 Lv01 T08 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=692p(256c)+9o 516ms
  r0:XXDDXSTS r1:CCSSXXDG r2:GDXDSXDG r3:DSXSGCTS r4:GTCGDGXS r5:DXGTCGGD r6:TCCXSTTS
#009 Lv01 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=635p(256c)+9o 1372ms
  r0:XXDSCSTS r1:CCSSDXDG r2:GDXDGSDG r3:DSXSDCTS r4:GTCDXGXS r5:DXGTCGGD r6:TCCXSTTS
#010 Lv01 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=620p(256c)+9o 480ms
  r0:XXDSXSTS r1:CCSSXDDG r2:GDXGCSDG r3:DSXSCCTS r4:GTCDXGXS r5:DXGTCGGD r6:TCCXSTTS
#011 Lv01 T10 [bounty_draft] reply={"p":1} -> pick 1 | tok=558p(256c)+5o 715ms
#012 Lv02 T01 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=725p(384c)+9o 528ms
  r0:STDTDSSC r1:DXXGGXCX r2:CTSGSXXG r3:DDXSGDTD r4:GTCDSCTS r5:DGCTCSDT r6:XSDDSSGS
#013 Lv02 T02 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=685p(256c)+9o 696ms
  r0:STDGXTTC r1:DXXGCSSC r2:CTSXTXCG r3:DDXTDDTD r4:GTCDGCTS r5:DGCTCSDT r6:XSDDSSGS
#014 Lv02 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=679p(256c)+9o 732ms
  r0:DXCSXSDC r1:STCCSDSC r2:DXSGXTSG r3:CTXSCSCD r4:GTCTTXTS r5:DGCTGCTT r6:XSDDCSDG
#015 Lv02 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=634p(256c)+9o 635ms
  r0:DXCSDTCC r1:STCCXGSC r2:DXSGXTSG r3:CTXSCSCD r4:GTCTTXTS r5:DGCTGCTT r6:XSDDCSDG
#016 Lv02 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=651p(256c)+9o 843ms
  r0:DGSCSGCC r1:SDXSDTSC r2:DGCDXGSG r3:CXXGXTCD r4:GXCSCSXS r5:DGCTGCTT r6:XSDDCSDG
#017 Lv02 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=602p(256c)+9o 1028ms
  r0:SGGSSGCC r1:DGDCDTSC r2:DXDCXGSG r3:SCTSGTCD r4:CGCDCSXS r5:DTSTGCTT r6:XSDDCSDG
#018 Lv02 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=652p(256c)+9o 941ms
  r0:GDXSSGCC r1:SGGCDTSC r2:DSDCXGSG r3:DXDSGTCD r4:SGTDCSXS r5:DTSTGCTT r6:XSDDCSDG
#019 Lv02 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=665p(256c)+9o 568ms
  r0:DDXSSGCC r1:SDXCDTSC r2:TSDCXGSG r3:SXDSGTCD r4:XGTDCSXS r5:DTSTGCTT r6:GXDDCSDG
#020 Lv02 T09 [combat] reply={"m":1} -> move 1 | tok=663p(256c)+5o 921ms
  r0:GDCSSGCC r1:DDGCDTSC r2:SXDCXGSG r3:TSGSGTCD r4:SGTDCSXS r5:DTSTGCTT r6:GXDDCSDG
#021 Lv02 T10 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=689p(256c)+9o 619ms
  r0:XGSTSGCC r1:GCXSDTSC r2:SDCCXGSG r3:TXGCGTCD r4:SSGSCSXS r5:DGSDGCTT r6:GXDDCSDG
#022 Lv02 T11 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=708p(256c)+9o 1240ms
  r0:XTSDSGCC r1:XGSTDTSC r2:GCXSXGSG r3:SDCCGTCD r4:TXGCCSXS r5:DGGDGCTT r6:GXDDCSDG
#023 Lv02 T11 [bounty_draft] reply={"p":2} -> pick 2 | tok=550p(256c)+5o 1038ms
#024 Lv03 T01 [combat] reply={"m":3} -> move 3 | tok=827p(256c)+5o 578ms
  r0:GXDGXDDG r1:DXXTXCGS r2:XGSCCSCX r3:TDXTTSTX r4:GGDTXDTD r5:GDXXCTDC r6:TXDGGSSD
#025 Lv03 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=805p(256c)+9o 868ms
  r0:GXDTGCSG r1:DXXGXDDS r2:XGSTXSGX r3:TDXCTSTX r4:GGDGXDTD r5:GDXXCTDC r6:TXDGGSSD
#026 Lv03 T03 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=787p(256c)+9o 916ms
  r0:GGSTSCSG r1:GXDGSDDS r2:DGSTCSGX r3:TDXCGSTX r4:GGDGTDTD r5:GDXXCTDC r6:TXDGGSSD
#027 Lv03 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=787p(256c)+9o 999ms
  r0:DSCGSCSG r1:TDTTSDDS r2:GDSGCSGX r3:DXDTGSTX r4:TGSCTDTD r5:GDXDCTDC r6:TDDGGSSD
#028 Lv03 T05 [combat] reply={"m":0} -> move 0 | tok=745p(256c)+5o 904ms
  r0:DTSGCXDG r1:DSCTDGDS r2:TDTGCTGX r3:GXSTGCTX r4:TGSCTDTD r5:GDXDCTDC r6:TDDGGSSD
#029 Lv03 T06 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=777p(256c)+9o 1076ms
  r0:GSXCCXDG r1:XTSGDGDS r2:DSCTCTGX r3:GTTGGCTX r4:TXSTTDTD r5:GGSCCTDC r6:TDXGGSSD
#030 Lv03 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=839p(256c)+9o 671ms
  r0:GGSDCXSG r1:XSXXCXDS r2:DTSCDGDX r3:GSCGCTGX r4:TXSGGCTD r5:GGSCCDDC r6:TDXGGSSD
#031 Lv03 T08 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=784p(256c)+9o 858ms
  r0:GTSSCCXX r1:STDCCGSX r2:DGSTXGSS r3:GTGTGSDG r4:TXCSGDSX r5:GGCDTSGT r6:TDXGGSSD
#032 Lv03 T09 [combat] reply={"m":2} -> move 2 | tok=762p(256c)+5o 793ms
  r0:GTSDTCXX r1:STDSCGSX r2:DGSCCTSS r3:GTGTXXDG r4:TXCTGGDX r5:GGCSGCGT r6:TDXDTGSD
#033 Lv03 T10 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=718p(256c)+9o 630ms
  r0:TSDSGCDX r1:GTSDTCXX r2:SCDCCGSS r3:DSSTCTSG r4:TXCTXXDX r5:GGCSGCDT r6:TDXDTGSD
#034 Lv03 T11 [combat] reply={"m":5} -> move 5 | tok=869p(256c)+5o 770ms
  r0:TSTSTSTX r1:GTSSGSDC r2:SCDCTCCD r3:DSSTCCSC r4:TXCTCTDD r5:GGCSGCDT r6:TDXDTGSD
#035 Lv03 T12 [combat] reply={"m":9} -> move 9 | tok=813p(256c)+5o 798ms
  r0:TSCXDGXX r1:GSTDXGTC r2:STSTDSDD r3:DCDXTCSC r4:TXCTGTDD r5:GGCTGCDT r6:TDXDTGSD
#036 Lv03 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=780p(256c)+9o 510ms
  r0:TSCTDGXX r1:GSTSXGTC r2:STSGDSDD r3:DCDDXCSC r4:TXCXGTDD r5:GGCDGCDT r6:TDXDTGSD
#037 Lv03 T14 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=780p(256c)+9o 690ms
  r0:CXXTDXXS r1:TSCSXDXX r2:GTTGSCTC r3:DCDDXCSC r4:TXCXGTDD r5:GGCDGCDT r6:TDXDTGSD
#038 Lv03 T14 [bounty_draft] reply={"p":1} -> pick 1 | tok=550p(256c)+5o 741ms
#039 Lv04 T01 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=805p(256c)+9o 709ms
  r0:TTSTTGCC r1:SXSTCCGX r2:CDDCXXGX r3:TXGGTSDG r4:GXTTDSSC r5:GSSCGCTS r6:DGTSDDXX
#040 Lv04 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=782p(256c)+9o 729ms
  r0:XGSSTTXC r1:TGSDTXGC r2:CXDTDXCX r3:TTGGTSDG r4:GDTTDSSC r5:GSSCGCTS r6:DGTSDDXX
#041 Lv04 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=685p(256c)+9o 679ms
  r0:XGTDCTTC r1:TGSXXSTC r2:CXDSTCGX r3:TTGDXSDG r4:GDTTDSSC r5:GSSCGCTS r6:DGTSDDXX
#042 Lv04 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=797p(256c)+9o 647ms
  r0:XTXXCSTC r1:TGTDXDTC r2:CGSXDTGX r3:TXDSXXDG r4:GTGDDCSC r5:GDTTGCTS r6:DGTCDDXX
#043 Lv04 T05 [combat] reply={"t":0,"m":13} -> tmove 0 13 | tok=807p(256c)+9o 589ms
  r0:TXDDGSTC r1:TGTCCSTC r2:CGSDXDGX r3:TXDSDTDG r4:GTGDDCSC r5:GDTTGCTS r6:DGTCDDXX
#044 Lv04 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=747p(256c)+9o 592ms
  r0:XXDDTTSC r1:TGTCGSTC r2:GGSDCSTX r3:TXDSXTGG r4:TTGDDCSC r5:CDTTGCTS r6:TDTCDDXX
#045 Lv04 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=742p(256c)+9o 590ms
  r0:XXDDTSGC r1:TGTCGCSC r2:GGSDCTSX r3:TXDSXTGG r4:TTGDDCSC r5:CDTTGCTS r6:TDTCDDXX
#046 Lv04 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=743p(256c)+9o 705ms
  r0:XCSSTGTC r1:TXDDGCXC r2:GGTCCTTX r3:TGSDXTGG r4:TXDSDCSC r5:CDGDGCTS r6:TDTCDDXX
#047 Lv04 T09 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=679p(256c)+9o 1096ms
  r0:CCXXDGTC r1:DXSSTCXC r2:CGDDGTTX r3:XGTCCTGG r4:GXSDXCSC r5:CDGSGCTS r6:TDTCDDXX
#048 Lv04 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=668p(256c)+9o 571ms
  r0:CXCXTGTC r1:DXSSTCXC r2:CCDDGTTX r3:XCTCCTGG r4:XXSDXCSC r5:CDGSGCTS r6:TDTCDDXX
#049 Lv04 T11 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=670p(256c)+9o 1062ms
  r0:CXCXCXSX r1:DXSSCCSD r2:CCDDGGDS r3:XCTCCTTD r4:XXSDXCSS r5:CDGSGCTS r6:TDTCDDXX
#050 Lv04 T12 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=658p(256c)+9o 841ms
  r0:CXCXCDGX r1:DXSSCCSX r2:CCDDGGDD r3:XCTCCTTX r4:XXSDXCSS r5:CDGSGCTS r6:TDTCDDXX
#051 Lv04 T12 [bounty_draft] reply={"p":1} -> pick 1 | tok=558p(256c)+5o 971ms
#052 Lv05 T01 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=767p(256c)+9o 702ms
  r0:DTCTXCCX r1:TXGCTDCS r2:CSTGXCTX r3:GSCXSSCT r4:TDSSTTDC r5:TSGXCGSC r6:CSGXDXCD
#053 Lv05 T02 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=694p(256c)+9o 853ms
  r0:DSDCTXGX r1:DGXSTGCS r2:TGTXXCSX r3:GSCSTDDT r4:TTDXXCDC r5:TTGCCGSC r6:CXGGDXCD
#054 Lv05 T03 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=755p(256c)+9o 608ms
  r0:DSCCDXGX r1:DGDCCGCS r2:TGTSSCSX r3:GSCSSDDT r4:TTDXXCDC r5:TTGCCGSC r6:CXGGDXCD
#055 Lv05 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=690p(256c)+9o 552ms
  r0:DSCTTCDX r1:DGDCDXGS r2:TGTSSGSX r3:GSCSSDDT r4:TTDXXCDC r5:TTGCCGSC r6:CXGGDXCD
#056 Lv05 T05 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=672p(256c)+9o 459ms
  r0:SSCTTCDC r1:SGDCDXGS r2:TGTSSGSG r3:DSCSSDDX r4:DTDXXCDS r5:GTGCCGSX r6:CXGGDXDT
#057 Lv05 T06 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=728p(256c)+9o 676ms
  r0:GTCDXGTT r1:SGCTTXXS r2:TGDCDGXG r3:DCTSSDDX r4:DTDXXCGS r5:GTGCCGSX r6:CXGGDXST
#058 Lv05 T07 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=775p(256c)+9o 490ms
  r0:GTSDSSCT r1:SGGDCSCS r2:TGCGSGXG r3:DCTSSDDX r4:DTDXXCGS r5:GTGCCGSX r6:CXGGDXST
#059 Lv05 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=736p(256c)+9o 794ms
  r0:GTSGCDCT r1:SGGDDSCS r2:TGCDSCXG r3:DCTSTDDX r4:DTDXXCGS r5:GTGCCGSX r6:CXGGDXST
#060 Lv05 T09 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=673p(256c)+9o 670ms
  r0:TTSGXDCT r1:SGSGCSCS r2:TDCDSCXG r3:DCTSTDDX r4:DTDXXCGS r5:GTGCCGSX r6:CXGGDXST
#061 Lv05 T10 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=738p(256c)+9o 782ms
  r0:TTSTCTCC r1:SGSGXDDT r2:TDCGCDCS r3:DCTDSSGG r4:DTDSTXSX r5:GTGXXDDG r6:CXGGDGDT
#062 Lv05 T11 [combat] reply={"m":5} -> move 5 | tok=846p(256c)+5o 486ms
  r0:TTSTCTTC r1:SGSTGCTT r2:TDCGCCDS r3:DCTGXSCG r4:DTDDCDGX r5:GTGSTTDG r6:CXGGDGDT
#063 Lv05 T12 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=856p(256c)+9o 754ms
  r0:CSSGDSDG r1:SDGDSDTC r2:TDGDCCDS r3:DCTTXSCG r4:DTDDCDGX r5:GTGSTTDG r6:CXGGDGDT
#064 Lv05 T13 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=859p(256c)+9o 835ms
  r0:CSXDTCDG r1:SDGCCTTC r2:TDTDCCDS r3:DCTTXSCG r4:DTDDCDGX r5:GTGSTTDG r6:CXGGDGDT
#065 Lv05 T14 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=666p(256c)+9o 550ms
  r0:CTGXDCDG r1:SCSGGTTC r2:TGXDSCDS r3:DCGCSSCG r4:DTTDCDGX r5:GTDDXTDG r6:CXGSTDDT
#066 Lv05 T15 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=646p(256c)+9o 552ms
  r0:CTGXTXDG r1:SCSGDCSC r2:TGXTSTTS r3:DCGXSSCG r4:DTTGCDGX r5:GTDCXTDG r6:CXGSTDDT
#067 Lv05 T16 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=734p(256c)+9o 605ms
  r0:CTGSGXSG r1:SCSXCSDC r2:TGXGTXSS r3:DCGXDCCG r4:DTTGCDGX r5:GTDCXTDG r6:CXGSTDDT
#068 Lv05 T17 [combat] reply={"m":9} -> move 9 | tok=754p(256c)+5o 906ms
  r0:CTGSGXSG r1:SCSCCSDS r2:TGGTTXST r3:DCGSDCCG r4:DTTGCDXC r5:GTDCXTDS r6:CXGSTDDT
#069 Lv05 T18 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=679p(256c)+9o 912ms
  r0:CTGSXDSD r1:SCSCCSTS r2:TGGTTXTT r3:DCGSDCSG r4:DTTGCXDC r5:GTDCXTSS r6:CXGSTDCT
#070 Lv05 T19 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=652p(256c)+9o 867ms
  r0:CDCTTCSC r1:STXSXDSD r2:TGDTXSTS r3:DCSSDCSG r4:DTTGCXDC r5:GTDCXTSS r6:CXGSTDCT
#071 Lv05 T20 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=600p(256c)+9o 554ms
  r0:CDCTTCDD r1:STXSXCXC r2:TGDTXDSD r3:DCSSDCTG r4:DTTGCXDC r5:GTDCXTSS r6:CXGSTDCT
#072 Lv05 T21 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=713p(256c)+9o 760ms
  r0:CDCTSSGD r1:STXSTCDC r2:TGDTXSXD r3:DCSSXSSG r4:DTTGCXTC r5:GTDCXTSS r6:CXGSTDCT
#073 Lv05 T21 [power_draft] reply={"p":1} -> pick 1 | tok=583p(256c)+5o 731ms
#074 Lv06 T01 [combat] reply={"m":19} -> move 19 | tok=1026p(256c)+5o 732ms
  r0:TTDCDDGX r1:DTDDTDDG r2:XDTDTTGS r3:SXDGXXDX r4:TXDXTGTG r5:XSSCXCTC r6:GCXDXDCG
#075 Lv06 T02 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=909p(256c)+9o 564ms
  r0:TTDCGDGX r1:DTDDTDDG r2:XDTDCTGS r3:SXDGXXDX r4:TXDTDGTG r5:XSSCTCTC r6:GCXDTDCG
#076 Lv06 T03 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=946p(256c)+9o 1120ms
  r0:TCTCGDGX r1:DXGDTDDG r2:XSXDCTGS r3:SXXGXXDX r4:TXTTDGTG r5:XSSCTCTC r6:GCXDTDCG
#077 Lv06 T04 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=799p(256c)+9o 680ms
  r0:GDTCGDGX r1:TSTDTDDG r2:DDGDCTGS r3:SCXGXXDX r4:TSTTDGTG r5:XSSCTCTC r6:GCXDTDCG
#078 Lv06 T05 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=786p(256c)+9o 561ms
  r0:GDTCTSST r1:TSTDGXTX r2:DDGDTDGG r3:SCXGCTGS r4:TSTTDGTG r5:XSSCTCTC r6:GCXDTDCG
#079 Lv06 T06 [combat] reply={"m":1} -> move 1 | tok=768p(256c)+5o 706ms
  r0:XGTCTSST r1:GDTDGXTX r2:DSGDTDGG r3:CDXGCTGS r4:TSTTDGTG r5:XDSCTCTC r6:GCXDTDCG
#080 Lv06 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=768p(256c)+9o 692ms
  r0:XGTCTSCT r1:GSTDGXTX r2:STGDTDDG r3:CGXGCGSS r4:TSTTDGTG r5:XDSCTCGC r6:GCXDTDCG
#081 Lv06 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=698p(256c)+9o 510ms
  r0:XXTCTSCC r1:SCDDGXTC r2:SXDDTDDS r3:CCXGCGSX r4:TSTTDGTX r5:XDSCTCCG r6:GCXDTDCS
#082 Lv06 T09 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=704p(256c)+9o 824ms
  r0:XXTCCGDC r1:SCDDCSCC r2:SXDTSXTS r3:CCXGCGSX r4:TSTDTGTX r5:XDSCGCCG r6:GCXDCDCS
#083 Lv06 T10 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=690p(256c)+9o 697ms
  r0:XXTGTDCC r1:SCDCCGDC r2:SXDDCSCS r3:CCXTSXTX r4:TSTGCGSX r5:XDSDTGTG r6:GCXDGDCS
#084 Lv06 T11 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=748p(256c)+9o 980ms
  r0:CXDCDDCC r1:SCTGCGDC r2:SXDCGSCS r3:CCXTTXTX r4:TSTGSGSX r5:XDSDTGTG r6:GCXDGDCS
#085 Lv06 T12 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=688p(256c)+9o 765ms
  r0:CXGDCXSD r1:SCDTDDTC r2:SXDCXDGS r3:CCXGGSDX r4:TSTGSTXX r5:XDSDSCSG r6:GCXDGDCS
#086 Lv06 T13 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=643p(256c)+9o 760ms
  r0:CXCDTCSD r1:SCGTCXTC r2:SXDCXDGS r3:CCXGGSDX r4:TSTGSTXX r5:XDSDSCSG r6:GCXDGDCS
#087 Lv06 T14 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=751p(256c)+9o 553ms
  r0:CXCDTCSD r1:SCGDCXTC r2:SXDTCDGS r3:CCXDTGDX r4:TSTTCTXX r5:XDSDXCSG r6:GCXDGDCS
#088 Lv06 T15 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=751p(256c)+9o 599ms
  r0:CXGGDTSD r1:SCCGGCTC r2:SXGSXXGS r3:CCDCXDDX r4:TSXDTGXX r5:XDSDXCSG r6:GCXTGDCS
#089 Lv06 T16 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=781p(256c)+9o 731ms
  r0:CXGGTDSS r1:SCCGXTGX r2:SXGSDSSC r3:CCDCGTSS r4:TSXDSCTX r5:XDSDTCSG r6:GCXTGDCS
#090 Lv06 T17 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=776p(256c)+9o 603ms
  r0:GTSGCDXS r1:CXGDTTGX r2:SCGGXSTC r3:SXCDDTSS r4:TSXGSCGX r5:XDSSTCTG r6:GCXTGDCS
#091 Lv06 T18 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=750p(256c)+9o 1003ms
  r0:GTSGCGXS r1:CXGDTDXS r2:SCGGXTGX r3:SXCDDTTC r4:TSXGSCGX r5:XDSSTCTG r6:GCXTGDCS
#092 Lv06 T18 [bounty_draft] reply={"p":2} -> pick 2 | tok=577p(256c)+5o 588ms
#093 Lv07 T01 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=791p(256c)+9o 779ms
  r0:CXDTDTDG r1:SDTSXCDG r2:TCSGSGTD r3:SGSXSCXX r4:CXCTXTCC r5:SCCSXDTC r6:TXTSDTXX
#094 Lv07 T02 [combat] reply={"m":1} -> move 1 | tok=867p(256c)+5o 681ms
  r0:CXDTXTGG r1:SDTSGCXG r2:TCSGDGGT r3:SGSSDCXX r4:CXCTXTCC r5:SCCSSDTC r6:TXTSDTXX
#095 Lv07 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=787p(256c)+9o 550ms
  r0:CXDGXXTG r1:SDTTXTGG r2:TCSSDCXT r3:SGSSDCXX r4:CXCTXTCC r5:SCCSSDTC r6:TXTSDTXX
#096 Lv07 T04 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=853p(256c)+9o 831ms
  r0:CXDDXTTG r1:SDDGXCGG r2:TCSSDXCT r3:SGSSDCXX r4:CXCTXTCC r5:SCCSSDTC r6:TXTSDTXX
#097 Lv07 T05 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=860p(256c)+9o 509ms
  r0:CXDDSGXS r1:SDDGXTTG r2:TCSSDCGG r3:SGSSDCCT r4:CXCTXTCC r5:SCCSSDTC r6:TXTSDTXX
#098 Lv07 T06 [combat] reply={"m":5} -> move 5 | tok=927p(256c)+5o 608ms
  r0:XSCDSGXS r1:CXDXXTTG r2:SDDXDCGG r3:TCSDDCCT r4:SGSGXTCC r5:SXCSSDTC r6:TXTTDTXX
#099 Lv07 T07 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=920p(256c)+9o 1015ms
  r0:XDDTSGXS r1:CSCDSTTG r2:SXDXXCGG r3:TCSXDCCT r4:SGSGXTCC r5:SXCSSDTC r6:TXTTDTXX
#100 Lv07 T08 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=848p(256c)+9o 828ms
  r0:XDXSDXSC r1:CSDXSTDS r2:SDCDSGXG r3:TCSXDCGG r4:SGSGXTCT r5:SXCSSDTC r6:TXTTDTXX
#101 Lv07 T09 [combat] reply={"m":1} -> move 1 | tok=899p(256c)+5o 529ms
  r0:XDXSDCGS r1:CDXSSXSC r2:SSCXSTDS r3:TCSXDCXG r4:SGSGXTCT r5:SXCSSDTC r6:TXTTDTXX
#102 Lv07 T10 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=771p(256c)+9o 524ms
  r0:GDTSDCGS r1:XTGTXXSC r2:CDTCSTDS r3:TCTGSCXG r4:SGXSDTCT r5:SXCGXDTC r6:TXCSSDXX
#103 Lv07 T11 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=752p(256c)+9o 538ms
  r0:GDXSDCGS r1:XGSTXXSC r2:CDDCSTDS r3:TCCGSCXG r4:SGXSDTCT r5:SXCGXDTC r6:TXCSSDXX
#104 Lv07 T12 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=790p(256c)+9o 556ms
  r0:GSXSDGGS r1:XSSTXDSC r2:CTDCSGDS r3:TDCGSCXG r4:SGGSTXCT r5:SDCGXTTC r6:TCCSSCXX
#105 Lv07 T13 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=763p(256c)+9o 665ms
  r0:GGCSSCGS r1:XSXTSTXC r2:CTDCGDSS r3:TDCGDGDG r4:SGGTDCCT r5:SDCGXTTC r6:TCCSSCXX
#106 Lv07 T13 [bounty_draft] reply={"p":0} -> pick 0 | tok=577p(256c)+5o 697ms
#107 Lv08 T01 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=775p(256c)+9o 743ms
  r0:GCCXTDDC r1:DSGCSCXT r2:DXTXCSDX r3:GSDSSTCS r4:DXCTCGXD r5:GGTXGTSG r6:XSGSGDGT
#108 Lv08 T02 [combat] reply={"m":5} -> move 5 | tok=853p(256c)+5o 527ms
  r0:TCXGGSCC r1:CSCXGCXT r2:TXGSXSDX r3:SCTXTTCS r4:DDCTTGXD r5:CGTXGTSG r6:SSGSGDGT
#109 Lv08 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=799p(256c)+9o 543ms
  r0:TCTGDDCC r1:CSXGCSXT r2:TXCXXCDX r3:SCGSXSCS r4:DDCXTGXD r5:CGTXGTSG r6:SSGSGDGT
#110 Lv08 T04 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=789p(256c)+9o 590ms
  r0:TSCTDGCC r1:CCXDCDXT r2:TSTGDSDX r3:SCGSXSCS r4:DDCXTGXD r5:CGTXGTSG r6:SSGSGDGT
#111 Lv08 T05 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=826p(256c)+9o 1102ms
  r0:TSDTXXCC r1:CCXGDGXT r2:TSTTCDDX r3:SCGSDSCS r4:DDCCTGXD r5:CGTGGTSG r6:SSGSGDGT
#112 Lv08 T06 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=744p(256c)+9o 1091ms
  r0:TCDSTTDC r1:CSDTSXCT r2:TCXGXGXX r3:SSTTCSCS r4:DCGSDGXD r5:CDCCTTSG r6:SSTSGDGT
#113 Lv08 T07 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=720p(256c)+9o 555ms
  r0:TCDXGTCX r1:CSDSXTDC r2:TCXGSGCT r3:SSTTCSCS r4:DCGSDGXD r5:CDCCTTSG r6:SSTSGDGT
#114 Lv08 T08 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=703p(256c)+9o 1033ms
  r0:TCDXGTSX r1:CSDSXTTD r2:TCXGSGXT r3:SSTTCSCS r4:DCGSDGXD r5:CDCCTTSG r6:SSTSGDGT
#115 Lv08 T08 [bounty_draft] reply={"p":1} -> pick 1 | tok=575p(256c)+5o 478ms
#116 Lv09 T01 [combat] reply={"m":4} -> move 4 | tok=836p(256c)+5o 793ms
  r0:SCTDXXCD r1:DTGXCXTD r2:TXDSTDDS r3:CTGTTCSD r4:SGCSDCSD r5:DSCTGGTG r6:TTGXCCSD
#117 Lv09 T02 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=760p(256c)+9o 749ms
  r0:SCTDTSSX r1:DTGXCXXT r2:TXDSTDSS r3:CTGTTCCS r4:SGCSDCTT r5:DSCTGGTG r6:TTGXCCSD
#118 Lv09 T03 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=721p(256c)+9o 1168ms
  r0:SCTGSTGX r1:DTGDTCST r2:TXDXCTSS r3:CTGSTXCS r4:SGCSDSTT r5:DSCTGDTG r6:TTGXCGSD
#119 Lv09 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=669p(256c)+9o 615ms
  r0:SCTGCDCD r1:DTGDSTGS r2:TXDXCCSG r3:CTGSTXCX r4:SGCSDSTT r5:DSCTGDTG r6:TTGXCGSD
#120 Lv09 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=724p(256c)+9o 627ms
  r0:SSGGCDCD r1:SSTDSTGS r2:DCGDCCSG r3:CCGSTXCX r4:SGCSDSTT r5:DSCTGDTG r6:TTGXCGSD
#121 Lv09 T06 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=716p(256c)+9o 878ms
  r0:GDTGCDCD r1:SSTDSTGS r2:SSDDCCSG r3:DCTSTXCX r4:SGTSDSTT r5:DSCTGDTG r6:TTGXCGSD
#122 Lv09 T07 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=737p(256c)+9o 947ms
  r0:TDTGDSTD r1:GSTDCDCS r2:SSDDSTGG r3:GCTSTXSX r4:DGTSDSTT r5:DSCTGDTG r6:TTGXCGSD
#123 Lv09 T08 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=713p(256c)+9o 658ms
  r0:TDTSDSTD r1:GSTTCDCS r2:SSDSDTGG r3:GCTGTXSX r4:DGTDDSTT r5:DSCTGDTG r6:TTGXCGSD
#124 Lv09 T09 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=831p(256c)+9o 839ms
  r0:TDDSDSTD r1:TDGTCDCS r2:GSSDDTGG r3:GCGGTXSX r4:DGGDDSTT r5:DSCTGDTG r6:TTGXCGSD
#125 Lv09 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=696p(256c)+9o 575ms
  r0:XGSTDSTD r1:TDDSCDCS r2:TXGTDTGG r3:GSSDTXSX r4:DCGDDSTT r5:DSCTGDTG r6:TTGXCGSD
#126 Lv09 T11 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=745p(256c)+9o 669ms
  r0:XGSTSSTD r1:TDDSTCCS r2:TXGTXTGG r3:GSSTGXSX r4:DCGDGSTT r5:DSCTSDTG r6:TTGXGGSD
#127 Lv09 T12 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=708p(256c)+9o 924ms
  r0:XTTGXCTD r1:TGDSSCCS r2:TXGTXTGG r3:GSSXGXSX r4:DCGDGSTT r5:DSCTSDTG r6:TTGXGGSD
#128 Lv09 T12 [bounty_draft] reply={"p":2} -> pick 2 | tok=577p(256c)+5o 710ms
#129 Lv10 T01 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=800p(256c)+9o 944ms
  r0:TCCTXGSG r1:XSSTSCCG r2:DSSDXGXD r3:TXCDCTDS r4:TCDCCTDC r5:DSDGGCST r6:XTTCSSGT
#130 Lv10 T02 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=735p(256c)+9o 502ms
  r0:TDSTTGSG r1:XCSGDCCG r2:DXCTXGXD r3:TSSDXTDS r4:TXDDCTDC r5:DSDGGCST r6:XTTCSSGT
#131 Lv10 T03 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=742p(256c)+9o 482ms
  r0:TDCTTGSG r1:XCGGDCCG r2:DXDTXGXD r3:TSCDXTDS r4:TXDDCTDC r5:DSDGGCST r6:XTTCSSGT
#132 Lv10 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=826p(256c)+9o 697ms
  r0:TDTXXGSG r1:XCXTTCCG r2:DXSGDGXD r3:TSXTXTDS r4:TXDCXTDC r5:DSCDCCST r6:XTTCSSGT
#133 Lv10 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=827p(256c)+9o 550ms
  r0:TDXGSXGG r1:XDDXXDSG r2:DCTCTXCD r3:TXGXDCDS r4:TSSDDTDC r5:DXDCXTST r6:XSDGSSGT
#134 Lv10 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=736p(256c)+9o 833ms
  r0:TDDCGXGG r1:XDGTDDSG r2:DCCGSXCD r3:TXTCTCDS r4:TSGXDTDC r5:DXSCXTST r6:XSDGSSGT
#135 Lv10 T07 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=814p(256c)+9o 509ms
  r0:TDDCXDGG r1:XDGTDDSG r2:DCCGSXDC r3:TXTCTCCS r4:TSGXDTSC r5:DXSCXTST r6:XSDGSSGT
#136 Lv10 T08 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=728p(256c)+9o 651ms
  r0:TDDCXDXT r1:XDGTDDSS r2:DCCGSXGT r3:TXTCTCGT r4:TSGXDTSS r5:DXSCXTDT r6:XSDGSSGT
#137 Lv10 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=791p(256c)+9o 716ms
  r0:CTSTXDXT r1:TSXCDDSS r2:XSDTSXGT r3:CTCCTCGT r4:TGTXDTSS r5:TTGCXTDT r6:DCDGSSGT
#138 Lv10 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=752p(256c)+9o 1001ms
  r0:DDSTXDXT r1:CTTCDDSS r2:TCXTSXGT r3:XDDCTCGT r4:CSCXDTSS r5:TTGCXTDT r6:DCDGSSGT
#139 Lv10 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=663p(256c)+9o 523ms
  r0:DTXCXDXC r1:CDSCDDSX r2:TCXTSXGT r3:XDDCTCGS r4:CSCXDTSS r5:TTGCXTDT r6:DCDGSSGT
#140 Lv10 T12 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=688p(256c)+9o 530ms
  r0:DTDSGDXC r1:CDXCXDSX r2:TCSSDSGT r3:XDDTTCGS r4:CSCXDTSS r5:TTGCXTDT r6:DCDGSSGT
#141 Lv10 T13 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=755p(256c)+9o 938ms
  r0:DTDSGXXC r1:CDDSGSSX r2:TCXCXTGT r3:XDDTTCGS r4:CSCXDTSS r5:TTGCXTDT r6:DCDGSSGT
#142 Lv10 T14 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=794p(256c)+9o 569ms
  r0:DTDSGSXC r1:CDDSGCSX r2:TCXCXCGT r3:XDDTCSGS r4:CSCXDXSS r5:TTGCXSDT r6:DCDGSSGT
#143 Lv10 T15 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=682p(256c)+9o 776ms
  r0:DTDSGTXC r1:CDDSGTSX r2:TCXCXCGT r3:XDDTCGGS r4:CSCXDSXS r5:TTGCXCDT r6:DCDGSCGT
#144 Lv10 T16 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=651p(256c)+9o 994ms
  r0:DTSTGTXC r1:DCGXGTSX r2:CDTSXCGT r3:XDXTCGGS r4:CSCXDSXS r5:TTGCXCDT r6:DCDGSCGT
#145 Lv10 T17 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=674p(256c)+9o 648ms
  r0:DTCCGTXC r1:CGSTGTSX r2:CSGXXCGT r3:XDXSCGGS r4:CSCXDSXS r5:TTGCXCDT r6:DCDGSCGT
#146 Lv10 T18 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=715p(256c)+9o 585ms
  r0:DTGXGSGS r1:CGCCTXDC r2:CSSTGTST r3:XDGSCCGS r4:CSCXDSXS r5:TTGCXCDT r6:DCDGSCGT
#147 Lv10 T19 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=729p(256c)+9o 489ms
  r0:DXGSTSGS r1:CTSSGTDC r2:CCTCGTST r3:XDTTCCGS r4:CSCXDSXS r5:TTGCXCDT r6:DCDGSCGT
#148 Lv10 T19 [power_draft] reply={"p":1,"r":0} -> pick 1 0 | tok=613p(256c)+9o 764ms
#149 Lv11 T01 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=876p(256c)+9o 591ms
  r0:TCDXDXDT r1:XXTCCSGD r2:SSDGTXTD r3:DSSCTSTC r4:TXSCXXCX r5:SCXTGXTT r6:SGSDGGTD
#150 Lv11 T02 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=862p(256c)+9o 525ms
  r0:TCDDGDXT r1:XXTXXSGD r2:SSDGTGTD r3:DSSCTXTC r4:TXSCXSCX r5:SCXTGSTT r6:SGSDGGTD
#151 Lv11 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=789p(256c)+9o 615ms
  r0:GXTSDDXT r1:TCCDGSGD r2:XTDGTGTD r3:DSDCTXTC r4:TXSCXSCX r5:SCXTGSTT r6:SGSDGGTD
#152 Lv11 T04 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=905p(256c)+9o 546ms
  r0:GXTGXGST r1:TCCSGSGD r2:XTDGTGGD r3:DSDCTXXC r4:TXSCXSGX r5:SCXTGSTT r6:SGSDGGCD
#153 Lv11 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=766p(256c)+9o 644ms
  r0:GXTGSCGT r1:TCCGCSXD r2:XTDSXSSD r3:DSDCTTGC r4:TXSCTSSX r5:SCXTGGTT r6:SGSDGGCD
#154 Lv11 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=774p(256c)+9o 1050ms
  r0:GXTGXXGT r1:TCCGCTXD r2:XTDSXGSD r3:DSDCCTGC r4:TXSCCSSX r5:SCXGXGTT r6:SGSDGGCD
#155 Lv11 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=766p(256c)+9o 710ms
  r0:GXTDGTTG r1:TCCGDSGD r2:XTDGCDSD r3:DSDSXGGC r4:TXSCCTSX r5:SCXCCSTT r6:SGSDXGCD
#156 Lv11 T08 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=712p(256c)+9o 502ms
  r0:GXTTCDTG r1:TCCTDTGD r2:XTDXCSSD r3:DSDSXGGC r4:TXSCCTSX r5:SCXCCSTT r6:SGSDXGCD
#157 Lv11 T09 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=837p(256c)+9o 555ms
  r0:GSTXTDTG r1:TXTTSTGD r2:XCCTGSSD r3:DTDXCGGC r4:TXDCDTSX r5:SCXCXSTT r6:SGSDXGCD
#158 Lv11 T10 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=735p(256c)+9o 732ms
  r0:GSSCTGTG r1:TXTXSDGD r2:XCCTGSSD r3:DTDXCGGC r4:TXDCDTSX r5:SCXCXSTT r6:SGSDXGCD
#159 Lv11 T11 [combat] reply={"m":1} -> move 1 | tok=882p(256c)+5o 1030ms
  r0:GSSCCTGT r1:TXTXTGTG r2:XCCTGDGS r3:DTDXCGGC r4:TXDCDTSX r5:SCXCXSTT r6:SGSDXGCD
#160 Lv11 T12 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=731p(256c)+9o 524ms
  r0:GSSCCTCG r1:TXTXTDCX r2:XCCTGDTS r3:DTDXCGDC r4:TXDCDTSX r5:SCXCXSTT r6:SGSDXGCD
#161 Lv11 T13 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=790p(256c)+9o 521ms
  r0:GSSGDTDG r1:TXTXTTCX r2:XCCTGSTS r3:DTDXCSGC r4:TXDCDCSX r5:SCXCXSTT r6:SGSDXGCD
#162 Lv11 T14 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=758p(256c)+9o 992ms
  r0:GSSGDGGT r1:TXTXTCDG r2:XCCTGGCX r3:DTDXCDTS r4:TXDCDDGC r5:SCXCXTCX r6:SGSDXGCD
#163 Lv11 T14 [bounty_draft] reply={"p":1} -> pick 1 | tok=615p(256c)+5o 562ms
#164 Lv12 T01 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=877p(256c)+9o 870ms
  r0:XTSDDGSX r1:CCGTSDGT r2:XXDXTGGC r3:CCXCDSCC r4:XTGDGSGX r5:GXXSTCGD r6:DTXSDCSG
#165 Lv12 T02 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=862p(256c)+9o 792ms
  r0:SGXDDGSX r1:XTSDSDGT r2:CCGTTGGC r3:CCDCDSCC r4:XTGDGSGX r5:GXXSTCGD r6:DTXSDCSG
#166 Lv12 T03 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=877p(256c)+9o 565ms
  r0:GTSDDGTX r1:SGXDSDDT r2:XTSTTGTC r3:CCGCDSCC r4:CCDDGSCX r5:GTGSTCGD r6:DTXSDCSG
#167 Lv12 T04 [combat] reply={"m":4} -> move 4 | tok=802p(256c)+5o 656ms
  r0:GTSGSDGX r1:SGXDSCTT r2:XTSTTGTC r3:CCGCDSCC r4:CCDDGSCX r5:GTGSTCGD r6:DTXSDCSG
#168 Lv12 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=724p(256c)+9o 1031ms
  r0:GTCXDDGG r1:SGSGSCTT r2:XTXDSGTC r3:CCSTTSCX r4:CCGCGSXT r5:GTGSTCGD r6:DTXSDCSG
#169 Lv12 T06 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=745p(256c)+9o 905ms
  r0:GTCXTCCX r1:SGSGDDXG r2:XTXDSDTC r3:CCSTTCCX r4:CCGCGCXT r5:GTGSTDGD r6:DTXSDDSG
#170 Lv12 T07 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=774p(256c)+9o 847ms
  r0:TSDDGGCX r1:GTCXTCXG r2:SGSGSDTC r3:XTXTTCCX r4:CCSGGCXT r5:GTGSTDGD r6:DTXSDDSG
#171 Lv12 T08 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=805p(256c)+9o 653ms
  r0:TSGDSXCX r1:GTTCSGXG r2:SGDSCDTC r3:XTCXSCCX r4:CCSGSCXT r5:GTXTGDGD r6:DTXSDDSG
#172 Lv12 T09 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=837p(256c)+9o 983ms
  r0:TSGDXCGX r1:GTTCCXCG r2:SGDCGGXC r3:XTCXTDTX r4:CCSGDCXT r5:GTXTGDGD r6:DTXSDDSG
#173 Lv12 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=801p(256c)+9o 828ms
  r0:TSGXGXCD r1:GTTDXDXD r2:SGDCGCSS r3:XTCXTXGG r4:CCSGCTGX r5:GTXTGTCG r6:DTXSDSTC
#174 Lv12 T11 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=764p(256c)+9o 553ms
  r0:TSGDTXGD r1:GTTDGDTD r2:SGDCGCGS r3:XTCXTXCG r4:CCSGCTXX r5:GTXTGTSC r6:DTXSDSTC
#175 Lv12 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=799p(256c)+9o 742ms
  r0:GSCDTTCG r1:TSGDGXGD r2:GDTCGDTD r3:SSDXTCGS r4:XSSGCTCG r5:GTXTGTSC r6:DGXSDSTC
#176 Lv12 T12 [bounty_draft] reply={"p":0} -> pick 0 | tok=617p(256c)+5o 579ms
#177 Lv13 T01 [combat] reply={"t":2,"m":8} -> tmove 2 8 | tok=901p(256c)+9o 934ms
  r0:XCCXGGCG r1:DGSSTTCT r2:GSTDCXDD r3:SDTTCCSD r4:TXXCDGXC r5:XTSXXTDD r6:TTGSDCGC
#178 Lv13 T02 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=821p(256c)+9o 524ms
  r0:GSXXGGCG r1:DXSDTTCT r2:GTCXCXDD r3:SXSSCCSD r4:DCTDDGXC r5:XGSCXTDD r6:TSGSDCGC
#179 Lv13 T03 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=782p(256c)+9o 555ms
  r0:GCDCTCTG r1:DSSDGGCC r2:GTCXCXDD r3:SXSSCCSD r4:DCTDDGXC r5:XGSCXTDD r6:TSGSDCGC
#180 Lv13 T04 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=814p(256c)+9o 688ms
  r0:GDSSTCTS r1:DCDCGGCG r2:GSSDCXDD r3:STCXCCSS r4:DXSSDGXC r5:XCTDXTDS r6:TGGCDCGG
#181 Lv13 T05 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=763p(256c)+9o 913ms
  r0:DXGCTCTS r1:GXSDGGCG r2:GSTDCXDD r3:STCXCCSS r4:DXSSDGXC r5:XCTDXTDS r6:TGGCDCGG
#182 Lv13 T06 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=815p(256c)+9o 828ms
  r0:DXGDXCTS r1:GXSGTGTG r2:GSTDDGDD r3:STCDDXSS r4:DXSXTCXC r5:XCTSGGDS r6:TGGXCTGG
#183 Lv13 T07 [combat] reply={"m":2} -> move 2 | tok=828p(256c)+5o 854ms
  r0:DTDXXCTS r1:SSGTTGTG r2:CDCXDGDD r3:DCSDDXSS r4:GXGGTCXC r5:GXTXGGDS r6:STCXCTGG
#184 Lv13 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=846p(256c)+9o 785ms
  r0:DTDDGSDG r1:SSGTTCTS r2:CDCXGGTG r3:DCSDDXSS r4:GXGGTCXC r5:GXTXGGDS r6:STCXCTGG
#185 Lv13 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=841p(256c)+9o 720ms
  r0:TCCXGSDG r1:STGTTCTS r2:CDCXGGTG r3:DCSDDXSS r4:GXGGTCXC r5:GXTXGGDS r6:STCXCTGG
#186 Lv13 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=829p(256c)+9o 864ms
  r0:TXSSCSDG r1:SGTXGCTS r2:CDCSGGTG r3:DCSDDXSS r4:GXGGTCXC r5:GXTXGGDS r6:STCXCTGG
#187 Lv13 T11 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=835p(256c)+9o 713ms
  r0:XDTXSCDG r1:TXCXGCTS r2:SGTSGGTG r3:DDSDDXSS r4:GXGGTCXC r5:GXTXGGDS r6:STCXCTGG
```

</details>
