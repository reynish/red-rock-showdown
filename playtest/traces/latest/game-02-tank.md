# Game 02 · BULWARK (Tank) — DEFEAT @ LV 10

- **Agent:** `BULWARK` (Tank persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 10** (`defeat`, Level `10/15`, Stage `2`)
- **Final Hero:** LV `10` | HP `0/420` | SHD `0` | ATK `18` | Mult `1x`
- **Final Powers (2/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] DUST CLOAK` (T1 cactus, 6g)
- **Bounties Picked (8):** `saloon_tonic`, `saloon_tonic`, `saloon_tonic`, `saloon_tonic`, `saloon_tonic`, `saloon_tonic`, `saloon_tonic`, `saloon_tonic`
- **Combat Telemetry:** `241` swaps | `64` extra turns | `2020` dmg dealt | `1456` dmg taken
- **LLM Usage & Timing:** `250` decisions (`0` fallbacks) | Prompt `223,819` tok (Cached `97,280` tok, `43.5%`) | Completion `1,578` tok | Total `225,397` tok | `114.50s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 9` — (4,1-4,2) 4D +TURN | +1 EXTRA TURN |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 4` — (3,4-3,5) 3X ~18dmg | Dealt 18 dmg; +1 EXTRA TURN |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 50/68hp | `move 7` — (5,4-6,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg |
| 4 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 20/68hp | `move 0` — (0,1-1,1) 3X ~18dmg | Dealt 18 dmg |
| 5 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/68hp | `move 3` — (4,3-4,4) 3S | Took 10 dmg |
| 6 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/68hp | `move 0` — (0,0-0,1) 3T | (0,0-0,1) 3T |
| 7 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/68hp | `move 4` — (2,4-3,4) 4T +TURN | +1 EXTRA TURN |
| 8 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/68hp | `tmove 0 4` — (5,6-5,7) 3X ~18dmg | Dealt 2 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 9 | 1 | `bounty_draft` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 2 (HP 170->210) |
| 10 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 0` — (1,1-1,2) 3T | Took 11 dmg |
| 11 | 2 | `combat` | 199/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 0` — (2,3-3,3) 3T | Took 11 dmg |
| 12 | 2 | `combat` | 188/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 2` — (1,2-1,3) 3G+4T +TURN +3gold | +1 EXTRA TURN |
| 13 | 2 | `combat` | 188/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 87/87hp | `move 5` — (1,2-2,2) 5D +TURN | +1 EXTRA TURN |
| 14 | 2 | `combat` | 188/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 87/87hp | `move 2` — (3,2-4,2) 3X ~18dmg | Dealt 18 dmg |
| 15 | 2 | `combat` | 188/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 69/87hp | `move 2` — (2,3-2,4) 3X ~18dmg | Cast SNAP SHOT; Dealt 48 dmg; +1 EXTRA TURN |
| 16 | 2 | `combat` | 188/210hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 21/87hp | `tmove 0 0` — (0,5-0,6) 3X ~18dmg | Dealt 18 dmg |
| 17 | 2 | `combat` | 188/210hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 3/87hp | `move 1` — (2,6-2,7) 4G +TURN +4gold | +1 EXTRA TURN |
| 18 | 2 | `combat` | 188/210hp 18atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 3/87hp | `move 4` — (5,6-5,7) 4S +TURN | +1 EXTRA TURN |
| 19 | 2 | `combat` | 188/210hp 18atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 3/87hp | `move 4` — (5,6-6,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 3 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 20 | 2 | `bounty_draft` | 188/210hp 18atk · [0]SNAP SHOT(T1 5/6) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 3 (HP 188->240) |
| 21 | 3 | `combat` | 240/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 0` — (0,4-0,5) 3S | (0,4-0,5) 3S |
| 22 | 3 | `combat` | 240/240hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 6` — (2,5-3,5) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; +1 EXTRA TURN |
| 23 | 3 | `combat` | 240/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 47/77hp · [1]DUST DRIFTER 77/77hp | `move 5` — (3,5-4,5) 3T | Took 11 dmg |
| 24 | 3 | `combat` | 229/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 47/77hp · [1]DUST DRIFTER 77/77hp | `move 5` — (2,4-3,4) 5T +TURN | +1 EXTRA TURN |
| 25 | 3 | `combat` | 229/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 47/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (1,0-1,1) 5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; +1 EXTRA TURN |
| 26 | 3 | `combat` | 229/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 17/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 3` — (1,3-1,4) 5D +TURN | Dealt 17 dmg; KO'd DUST DRIFTER; +1 EXTRA TURN |
| 27 | 3 | `combat` | 229/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `move 7` — (5,4-5,5) 4C +TURN | +1 EXTRA TURN |
| 28 | 3 | `combat` | 229/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `move 8` — (5,4-6,4) 3X ~18dmg | Dealt 18 dmg; Took 22 dmg |
| 29 | 3 | `combat` | 207/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 59/77hp | `move 0` — (0,0-1,0) 3X ~18dmg | Dealt 18 dmg |
| 30 | 3 | `combat` | 207/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 41/77hp | `tmove 1 5` — (2,5-3,5) 3T | (2,5-3,5) 3T |
| 31 | 3 | `combat` | 207/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 41/77hp | `tmove 1 0` — (0,4-1,4) 3C | (0,4-1,4) 3C |
| 32 | 3 | `combat` | 207/240hp 18atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 41/77hp | `move 0` — (2,1-2,2) 3X ~18dmg | Dealt 18 dmg; +1 EXTRA TURN |
| 33 | 3 | `combat` | 207/240hp 18atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 23/77hp | `tmove 1 4` — (2,3-3,3) 3X ~18dmg | Dealt 18 dmg; Took 11 dmg |
| 34 | 3 | `combat` | 196/240hp 18atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 5/77hp | `move 3` — (0,3-1,3) 4S +TURN | +1 EXTRA TURN |
| 35 | 3 | `combat` | 196/240hp 18atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 5/77hp | `tmove 1 5` — (3,4-3,5) 3X ~18dmg | Dealt 5 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 36 | 3 | `bounty_draft` | 196/240hp 18atk · [0]SNAP SHOT(T1 3/6) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 4 (HP 196->270) |
| 37 | 4 | `combat` | 270/270hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `move 5` — (2,3-3,3) 4S +TURN | +1 EXTRA TURN |
| 38 | 4 | `combat` | 270/270hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 4` — (2,4-2,5) 3X ~18dmg | Dealt 18 dmg; Took 12 dmg |
| 39 | 4 | `combat` | 258/270hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 80/98hp · [1]DUST DRIFTER 81/81hp | `move 1` — (4,3-4,4) 3T | (4,3-4,4) 3T |
| 40 | 4 | `combat` | 258/270hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 80/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,0-1,0) 3X ~18dmg | Dealt 18 dmg; Took 12 dmg |
| 41 | 4 | `combat` | 246/270hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 62/98hp · [1]DUST DRIFTER 81/81hp | `move 7` — (2,6-3,6) 4C +TURN | Dealt 22 dmg; +1 EXTRA TURN |
| 42 | 4 | `combat` | 246/270hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 40/98hp · [1]DUST DRIFTER 81/81hp | `move 13` — (4,5-5,5) 5G +TURN +5gold | +1 EXTRA TURN |
| 43 | 4 | `combat` | 246/270hp 18atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 40/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 4` — (2,2-3,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; Took 72 dmg |
| 44 | 4 | `combat` | 174/270hp 18atk · [0]SNAP SHOT(T1 2/6) | [0]*CATTLE RUSTLER 10/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (2,3-2,4) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 10 dmg; KO'd CATTLE RUSTLER; +1 EXTRA TURN |
| 45 | 4 | `combat` | 174/270hp 18atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 5` — (3,3-4,3) 3S | (3,3-4,3) 3S |
| 46 | 4 | `combat` | 174/270hp 18atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 6` — (2,4-2,5) 4X ~26dmg +TURN | Dealt 26 dmg; +1 EXTRA TURN |
| 47 | 4 | `combat` | 174/270hp 18atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 55/81hp | `move 1` — (0,3-0,4) 3S | (0,3-0,4) 3S |
| 48 | 4 | `combat` | 174/270hp 18atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 55/81hp | `move 7` — (4,7-5,7) 3S | (4,7-5,7) 3S |
| 49 | 4 | `combat` | 174/270hp 18atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 55/81hp | `move 2` — (1,5-2,5) 4D +TURN | Dealt 31 dmg; +1 EXTRA TURN |
| 50 | 4 | `combat` | 174/270hp 18atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 24/81hp | `tmove 1 4` — (2,3-3,3) 5S +TURN | +1 EXTRA TURN |
| 51 | 4 | `combat` | 174/270hp 18atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 24/81hp | `tmove 1 0` — (1,4-1,5) 3X ~18dmg | Dealt 18 dmg |
| 52 | 4 | `combat` | 174/270hp 18atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 6/81hp | `tmove 1 0` — (0,4-1,4) 3T | Took 13 dmg |
| 53 | 4 | `combat` | 161/270hp 18atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 6/81hp | `tmove 1 1` — (0,4-1,4) 4D +TURN | +1 EXTRA TURN |
| 54 | 4 | `combat` | 161/270hp 18atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 6/81hp | `tmove 1 4` — (2,6-2,7) 5G +TURN +5gold | +1 EXTRA TURN |
| 55 | 4 | `combat` | 161/270hp 18atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 6/81hp | `move 2` — (1,2-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 6 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 56 | 4 | `bounty_draft` | 161/270hp 18atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 5 (HP 161->266) |
| 57 | 5 | `combat` | 266/300hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 3` — (1,4-2,4) 3S+3T | (1,4-2,4) 3S+3T |
| 58 | 5 | `combat` | 266/300hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 0` — (2,0-3,0) 3T | (2,0-3,0) 3T |
| 59 | 5 | `combat` | 266/300hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 1` — (2,4-3,4) 3D | (2,4-3,4) 3D |
| 60 | 5 | `combat` | 266/300hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 0` — (1,2-2,2) 3T | Took 14 dmg |
| 61 | 5 | `combat` | 252/300hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 0` — (1,3-2,3) 3G +3gold | Took 14 dmg |
| 62 | 5 | `combat` | 238/300hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 3` — (5,4-6,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; Took 14 dmg |
| 63 | 5 | `combat` | 224/300hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 111/141hp · [1]CATTLE RUSTLER 103/103hp | `move 9` — (6,2-6,3) 3S | Took 14 dmg |
| 64 | 5 | `combat` | 210/300hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 111/141hp · [1]CATTLE RUSTLER 103/103hp | `move 7` — (3,4-4,4) 3S | (3,4-4,4) 3S |
| 65 | 5 | `combat` | 210/300hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 111/141hp · [1]CATTLE RUSTLER 103/103hp | `move 1` — (1,3-2,3) 4D +TURN | +1 EXTRA TURN |
| 66 | 5 | `combat` | 210/300hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 111/141hp · [1]CATTLE RUSTLER 103/103hp | `move 10` — (5,5-6,5) 4C +TURN | +1 EXTRA TURN |
| 67 | 5 | `combat` | 210/300hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 111/141hp · [1]CATTLE RUSTLER 103/103hp | `move 1` — (4,2-5,2) 4T +TURN | +1 EXTRA TURN |
| 68 | 5 | `combat` | 210/300hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 111/141hp · [1]CATTLE RUSTLER 103/103hp | `move 2` — (1,0-2,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; Took 14 dmg |
| 69 | 5 | `combat` | 196/300hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 81/141hp · [1]CATTLE RUSTLER 103/103hp | `move 0` — (0,2-0,3) 3X ~18dmg | Dealt 18 dmg |
| 70 | 5 | `combat` | 196/300hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 63/141hp · [1]CATTLE RUSTLER 103/103hp | `move 2` — (2,5-3,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 71 | 5 | `combat` | 196/300hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 63/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 0` — (0,4-1,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg |
| 72 | 5 | `combat` | 196/300hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 33/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 4` — (2,5-2,6) 3X ~18dmg | Dealt 18 dmg |
| 73 | 5 | `combat` | 196/300hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 15/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 0` — (1,4-2,4) 3C | (1,4-2,4) 3C |
| 74 | 5 | `combat` | 196/300hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 15/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 6` — (5,1-5,2) 3X ~18dmg+3T | Dealt 15 dmg; KO'd SALOON BRAWLER; Took 13 dmg |
| 75 | 5 | `combat` | 183/300hp 18atk · [0]SNAP SHOT(T1 1/6) | [1]*CATTLE RUSTLER 103/103hp | `move 1` — (3,2-4,2) 3G+3S +3gold | (3,2-4,2) 3G+3S +3gold |
| 76 | 5 | `combat` | 183/300hp 18atk · [0]SNAP SHOT(T1 4/6) | [1]*CATTLE RUSTLER 103/103hp | `move 0` — (0,4-0,5) 3S | (0,4-0,5) 3S |
| 77 | 5 | `combat` | 183/300hp 18atk · [0]SNAP SHOT(T1 4/6) | [1]*CATTLE RUSTLER 103/103hp | `move 3` — (3,5-4,5) 4C +TURN | +1 EXTRA TURN |
| 78 | 5 | `combat` | 183/300hp 18atk · [0]SNAP SHOT(T1 4/6) | [1]*CATTLE RUSTLER 103/103hp | `move 6` — (3,2-4,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; Took 39 dmg |
| 79 | 5 | `combat` | 144/300hp 18atk · [0]SNAP SHOT(T1 1/6) | [1]*CATTLE RUSTLER 73/103hp | `move 12` — (3,5-3,6) 4G +TURN +4gold | Dealt 22 dmg; +1 EXTRA TURN |
| 80 | 5 | `combat` | 144/300hp 18atk · [0]SNAP SHOT(T1 5/6) | [1]*CATTLE RUSTLER 51/103hp | `move 2` — (1,0-1,1) 5X ~34dmg +TURN | Cast SNAP SHOT; Dealt 51 dmg; KO'd CATTLE RUSTLER; Cleared Lv 5 -> power_draft |
| 81 | 5 | `power_draft` | 144/300hp 18atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 0` — Drafted DUST CLOAK (T1 cactus) | Drafted DUST CLOAK (T1 cactus); Started Lv 6 (HP 144->204) |
| 82 | 6 | `combat` | 204/300hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 6` — (4,2-4,3) 4X ~26dmg +TURN | Dealt 26 dmg; +1 EXTRA TURN |
| 83 | 6 | `combat` | 204/300hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 87/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 5` — (2,2-2,3) 3X ~18dmg | Dealt 18 dmg; Took 19 dmg |
| 84 | 6 | `combat` | 185/300hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 69/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `move 5` — (1,5-2,5) 3S+4C +TURN +4cactus | +1 EXTRA TURN |
| 85 | 6 | `combat` | 185/300hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [0]*DUST OUTLAW 69/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `move 1` — (1,0-1,1) 3G+3C +3gold FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 36 HP; Blocked 14 dmg |
| 86 | 6 | `combat` | 221/300hp +4shd 18atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6) | [0]*DUST OUTLAW 69/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `move 6` — (2,0-2,1) 3C +3cactus | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 16 dmg (4 blocked) |
| 87 | 6 | `combat` | 205/300hp 18atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 4/6) | [0]*DUST OUTLAW 69/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 6` — (6,4-6,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 52 dmg |
| 88 | 6 | `combat` | 205/300hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [0]*DUST OUTLAW 17/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 3` — (2,1-2,2) 3X ~18dmg | Dealt 17 dmg; KO'd DUST OUTLAW; Took 14 dmg |
| 89 | 6 | `combat` | 191/300hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST DRIFTER 90/90hp | `move 8` — (3,6-3,7) 5T +TURN | +1 EXTRA TURN |
| 90 | 6 | `combat` | 191/300hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST DRIFTER 90/90hp | `move 3` — (1,5-2,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 36 HP |
| 91 | 6 | `combat` | 227/300hp +18shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST DRIFTER 90/90hp | `move 4` — (5,3-6,3) 3T | (5,3-6,3) 3T |
| 92 | 6 | `combat` | 227/300hp +18shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST DRIFTER 90/90hp | `move 3` — (4,3-5,3) 3C +3cactus | Blocked 12 dmg |
| 93 | 6 | `combat` | 227/300hp +6shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST DRIFTER 90/90hp | `move 1` — (0,2-0,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 36 HP |
| 94 | 6 | `combat` | 263/300hp +24shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST DRIFTER 90/90hp | `move 1` — (1,2-2,2) 3X ~18dmg | Dealt 18 dmg |
| 95 | 6 | `combat` | 263/300hp +24shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST DRIFTER 72/90hp | `move 3` — (2,7-3,7) 3C +3cactus | (2,7-3,7) 3C +3cactus |
| 96 | 6 | `combat` | 263/300hp +24shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST DRIFTER 72/90hp | `tmove 1 6` — (5,3-6,3) 3T | Blocked 12 dmg |
| 97 | 6 | `combat` | 263/300hp +12shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST DRIFTER 72/90hp | `move 0` — (0,5-1,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 36 HP |
| 98 | 6 | `combat` | 299/300hp +30shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST DRIFTER 72/90hp | `move 0` — (0,2-1,2) 3T | (0,2-1,2) 3T |
| 99 | 6 | `combat` | 299/300hp +30shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST DRIFTER 72/90hp | `tmove 1 0` — (2,5-3,5) 3X ~18dmg | Dealt 18 dmg |
| 100 | 6 | `combat` | 299/300hp +30shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST DRIFTER 54/90hp | `tmove 1 0` — (0,2-0,3) 3X ~18dmg | Dealt 18 dmg; Blocked 12 dmg |
| 101 | 6 | `combat` | 299/300hp +18shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST DRIFTER 36/90hp | `tmove 1 2` — (2,4-3,4) 3S | Blocked 14 dmg |
| 102 | 6 | `combat` | 299/300hp +4shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST DRIFTER 36/90hp | `move 2` — (2,5-2,6) 3C +3cactus | Cast DUST CLOAK; Healed 1 HP; Blocked 12 dmg |
| 103 | 6 | `combat` | 300/300hp +10shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST DRIFTER 36/90hp | `move 7` — (3,5-3,6) 4T +TURN | +1 EXTRA TURN |
| 104 | 6 | `combat` | 300/300hp +10shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST DRIFTER 36/90hp | `move 0` — (0,1-1,1) 3X ~18dmg | Dealt 18 dmg |
| 105 | 6 | `combat` | 300/300hp +10shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST DRIFTER 18/90hp | `move 3` — (1,1-2,1) 4C +TURN +4cactus | +1 EXTRA TURN |
| 106 | 6 | `combat` | 300/300hp +10shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6) | [1]*DUST DRIFTER 18/90hp | `move 7` — (5,5-6,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK |
| 107 | 6 | `combat` | 300/300hp +28shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST DRIFTER 18/90hp | `move 0` — (0,4-1,4) 3D | (0,4-1,4) 3D |
| 108 | 6 | `combat` | 300/300hp +28shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST DRIFTER 18/90hp | `tmove 1 2` — (2,3-2,4) 3X ~18dmg | Dealt 18 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 109 | 6 | `bounty_draft` | 300/300hp +28shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 7 (HP 300->330) |
| 110 | 7 | `combat` | 330/330hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 10` — (4,3-5,3) 3C +3cactus | Took 21 dmg |
| 111 | 7 | `combat` | 309/330hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `move 3` — (2,4-2,5) 3X ~18dmg+3G +3gold | Dealt 18 dmg; +1 EXTRA TURN |
| 112 | 7 | `combat` | 309/330hp 18atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 110/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `move 8` — (4,5-4,6) 5S +TURN | +1 EXTRA TURN |
| 113 | 7 | `combat` | 309/330hp 18atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 110/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `move 2` — (1,2-2,2) 4X ~26dmg +TURN | Dealt 26 dmg; +1 EXTRA TURN |
| 114 | 7 | `combat` | 309/330hp 18atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 84/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `move 14` — (4,2-4,3) 3D | (4,2-4,3) 3D |
| 115 | 7 | `combat` | 309/330hp 18atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 84/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `move 5` — (2,4-3,4) 3S | (2,4-3,4) 3S |
| 116 | 7 | `combat` | 309/330hp 18atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 84/128hp (0/8) · [1]DUST OUTLAW 118/118hp (6/9) | `tmove 0 10` — (3,4-4,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; Took 15 dmg |
| 117 | 7 | `combat` | 294/330hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 54/128hp (0/8) · [1]DUST OUTLAW 118/118hp (6/9) | `move 6` — (2,4-2,5) 3D | (2,4-2,5) 3D |
| 118 | 7 | `combat` | 294/330hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 54/128hp (0/8) · [1]DUST OUTLAW 118/118hp (6/9) | `move 2` — (2,1-3,1) 3T | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 119 | 7 | `combat` | 274/330hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 54/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 0` — (1,3-2,3) 4T +TURN | +1 EXTRA TURN |
| 120 | 7 | `combat` | 274/330hp 18atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 54/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 0` — (0,0-1,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; Took 15 dmg |
| 121 | 7 | `combat` | 259/330hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 24/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `move 4` — (3,6-3,7) 4G +TURN +4gold | +1 EXTRA TURN |
| 122 | 7 | `combat` | 259/330hp 18atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 24/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 1` — (2,1-2,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 40 HP; Blocked 15 dmg |
| 123 | 7 | `combat` | 299/330hp +3shd 18atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 24/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 5` — (3,4-4,4) 4D+3S +TURN | +1 EXTRA TURN |
| 124 | 7 | `combat` | 299/330hp +3shd 18atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 24/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 4` — (1,6-2,6) 3G+3C FIRE:SNAP_SHOT +3cactus | Cast SNAP SHOT; Dealt 24 dmg; KO'd RATTLER BANDIT; Took 36 dmg (3 blocked) |
| 125 | 7 | `combat` | 263/330hp 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 118/118hp (6/9) | `move 3` — (1,2-2,2) 3S | Took 21 dmg |
| 126 | 7 | `combat` | 242/330hp 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 118/118hp (6/9) | `move 1` — (0,2-1,2) 3S+3T | Cast DUST CLOAK; Healed 40 HP; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 2 dmg (18 blocked) |
| 127 | 7 | `combat` | 280/330hp 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 118/118hp (0/9) | `tmove 1 0` — (2,1-3,1) 3X ~18dmg | Dealt 18 dmg |
| 128 | 7 | `combat` | 280/330hp 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 100/118hp (0/9) | `tmove 1 1` — (3,2-3,3) 3S | (3,2-3,3) 3S |
| 129 | 7 | `combat` | 280/330hp 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 100/118hp (0/9) | `move 2` — (1,3-1,4) 3C +3cactus | Took 15 dmg |
| 130 | 7 | `combat` | 265/330hp 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 100/118hp (0/9) | `move 1` — (2,3-2,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 40 HP; Blocked 18 dmg |
| 131 | 7 | `combat` | 305/330hp 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 100/118hp (3/9) | `tmove 1 1` — (2,4-3,4) 3D | (2,4-3,4) 3D |
| 132 | 7 | `combat` | 305/330hp 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 100/118hp (6/9) | `move 0` — (1,2-1,3) 3X ~18dmg | Dealt 18 dmg |
| 133 | 7 | `combat` | 305/330hp 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 82/118hp (6/9) | `tmove 1 1` — (0,4-1,4) 3D+3S | (0,4-1,4) 3D+3S |
| 134 | 7 | `combat` | 305/330hp 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 82/118hp (6/9) | `tmove 1 1` — (2,1-3,1) 3C +3cactus | (2,1-3,1) 3C +3cactus |
| 135 | 7 | `combat` | 305/330hp 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 82/118hp (6/9) | `tmove 1 0` — (2,3-3,3) 3S | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 53 dmg |
| 136 | 7 | `combat` | 252/330hp 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 82/118hp (0/9) | `move 4` — (3,2-3,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Dealt 41 dmg; Healed 40 HP; +1 EXTRA TURN |
| 137 | 7 | `combat` | 292/330hp +18shd 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 41/118hp (0/9) | `tmove 1 0` — (0,2-0,3) 3D | Took 12 dmg (18 blocked) |
| 138 | 7 | `combat` | 280/330hp 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 41/118hp (3/9) | `tmove 1 2` — (2,1-2,2) 3S | Took 15 dmg |
| 139 | 7 | `combat` | 265/330hp 18atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 41/118hp (3/9) | `move 2` — (1,2-2,2) 3C +3cactus | (1,2-2,2) 3C +3cactus |
| 140 | 7 | `combat` | 265/330hp 18atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 41/118hp (6/9) | `move 6` — (2,2-3,2) 4T +TURN | +1 EXTRA TURN |
| 141 | 7 | `combat` | 265/330hp 18atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 41/118hp (6/9) | `tmove 1 2` — (2,3-2,4) 5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; +1 EXTRA TURN |
| 142 | 7 | `combat` | 265/330hp 18atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 11/118hp (6/9) | `move 0` — (0,5-1,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 40 HP |
| 143 | 7 | `combat` | 305/330hp +18shd 18atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 11/118hp (6/9) | `tmove 1 0` — (3,3-3,4) 3X ~18dmg | Dealt 11 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 144 | 7 | `bounty_draft` | 305/330hp +18shd 18atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 8 (HP 305->360) |
| 145 | 8 | `combat` | 360/360hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 0` — (1,2-2,2) 3X ~18dmg+3S | Dealt 18 dmg |
| 146 | 8 | `combat` | 360/360hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 122/140hp (4/8) · [1]DUST OUTLAW 124/124hp (4/9) | `move 0` — (1,5-2,5) 3C +3cactus | Enemy cast DYNAMITE KID: TNT TOSS; Took 42 dmg |
| 147 | 8 | `combat` | 318/360hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 122/140hp (0/8) · [1]DUST OUTLAW 124/124hp (8/9) | `move 0` — (1,0-1,1) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 42 HP; Blocked 17 dmg |
| 148 | 8 | `combat` | 360/360hp +1shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 122/140hp (0/8) · [1]DUST OUTLAW 124/124hp (8/9) | `move 7` — (4,3-4,4) 3G+3C +3gold +3cactus | Cast SNAP SHOT; Dealt 30 dmg; Took 16 dmg (1 blocked) |
| 149 | 8 | `combat` | 344/360hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 92/140hp (0/8) · [1]DUST OUTLAW 124/124hp (8/9) | `move 1` — (1,3-1,4) 3T | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 150 | 8 | `combat` | 324/360hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 92/140hp (3/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 9` — (2,4-3,4) 3G+3S +3gold | +1 EXTRA TURN |
| 151 | 8 | `combat` | 324/360hp 18atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 92/140hp (3/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 1` — (0,3-1,3) 4S +TURN | +1 EXTRA TURN |
| 152 | 8 | `combat` | 324/360hp 18atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 92/140hp (3/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (0,3-1,3) 3D | Cast SNAP SHOT, DUST CLOAK; Dealt 30 dmg; Healed 36 HP; +1 EXTRA TURN |
| 153 | 8 | `combat` | 360/360hp +18shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 62/140hp (3/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 3` — (3,2-4,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK |
| 154 | 8 | `combat` | 360/360hp +36shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 62/140hp (6/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 1` — (4,6-5,6) 3C +3cactus | Blocked 17 dmg |
| 155 | 8 | `combat` | 360/360hp +19shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 62/140hp (6/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 8` — (6,3-6,4) 3T | Enemy cast DYNAMITE KID: TNT TOSS; Took 23 dmg (19 blocked) |
| 156 | 8 | `combat` | 337/360hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 62/140hp (0/8) · [1]DUST OUTLAW 124/124hp (7/9) | `move 9` — (3,2-3,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 23 HP; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 2 dmg (18 blocked) |
| 157 | 8 | `combat` | 358/360hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 62/140hp (7/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 7` — (6,1-6,2) 3C +3cactus | (6,1-6,2) 3C +3cactus |
| 158 | 8 | `combat` | 358/360hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 62/140hp (7/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 0` — (1,2-1,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 2 HP; Blocked 17 dmg |
| 159 | 8 | `combat` | 360/360hp +1shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 62/140hp (7/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 0` — (0,1-1,1) 3D | Took 16 dmg (1 blocked) |
| 160 | 8 | `combat` | 344/360hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 62/140hp (7/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 0` — (0,0-0,1) 3C +3cactus | Enemy cast DYNAMITE KID: TNT TOSS; Took 42 dmg |
| 161 | 8 | `combat` | 302/360hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 62/140hp (0/8) · [1]DUST OUTLAW 124/124hp (7/9) | `move 0` — (2,0-3,0) 3T | (2,0-3,0) 3T |
| 162 | 8 | `combat` | 302/360hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 62/140hp (0/8) · [1]DUST OUTLAW 124/124hp (7/9) | `tmove 0 0` — (0,3-0,4) 3X ~18dmg | Dealt 18 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 163 | 8 | `combat` | 282/360hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 44/140hp (3/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 2` — (2,4-2,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 43 HP; Blocked 17 dmg |
| 164 | 8 | `combat` | 325/360hp +1shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 44/140hp (3/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (0,5-1,5) 3T | (0,5-1,5) 3T |
| 165 | 8 | `combat` | 325/360hp +1shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 44/140hp (6/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 0` — (0,1-0,2) 3X ~18dmg | Dealt 18 dmg; Took 16 dmg (1 blocked) |
| 166 | 8 | `combat` | 309/360hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 26/140hp (6/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 6` — (5,3-6,3) 3G+3S +3gold | Cast SNAP SHOT; Dealt 26 dmg; KO'd DYNAMITE KID; Took 16 dmg |
| 167 | 8 | `combat` | 293/360hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 124/124hp (6/9) | `move 3` — (2,7-3,7) 3X ~18dmg | Dealt 18 dmg; Took 16 dmg |
| 168 | 8 | `combat` | 277/360hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 106/124hp (6/9) | `tmove 1 5` — (3,3-4,3) 3S | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 169 | 8 | `combat` | 257/360hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 106/124hp (3/9) | `move 1` — (2,3-3,3) 3T+3C +3cactus | (2,3-3,3) 3T+3C +3cactus |
| 170 | 8 | `combat` | 257/360hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 106/124hp (6/9) | `move 9` — (6,4-6,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 43 HP; Blocked 16 dmg |
| 171 | 8 | `combat` | 300/360hp +2shd 18atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 106/124hp (6/9) | `tmove 1 0` — (0,3-0,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 18 dmg (2 blocked) |
| 172 | 8 | `combat` | 282/360hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 76/124hp (0/9) | `move 1` — (2,7-3,7) 3S | (2,7-3,7) 3S |
| 173 | 8 | `combat` | 282/360hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 76/124hp (0/9) | `move 1` — (1,1-1,2) 4C +TURN +4cactus | +1 EXTRA TURN |
| 174 | 8 | `combat` | 282/360hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST OUTLAW 76/124hp (0/9) | `move 2` — (4,3-4,4) 3T | Took 16 dmg |
| 175 | 8 | `combat` | 266/360hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST OUTLAW 76/124hp (0/9) | `move 4` — (3,3-4,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 43 HP; Blocked 16 dmg |
| 176 | 8 | `combat` | 309/360hp +2shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST OUTLAW 76/124hp (0/9) | `move 6` — (3,5-3,6) 3S | (3,5-3,6) 3S |
| 177 | 8 | `combat` | 309/360hp +2shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST OUTLAW 76/124hp (3/9) | `move 4` — (4,3-4,4) 3C +3cactus | (4,3-4,4) 3C +3cactus |
| 178 | 8 | `combat` | 309/360hp +2shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST OUTLAW 76/124hp (6/9) | `move 0` — (0,0-0,1) 3S | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 18 dmg (2 blocked) |
| 179 | 8 | `combat` | 291/360hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST OUTLAW 76/124hp (0/9) | `move 7` — (4,4-4,5) 3T | Took 16 dmg |
| 180 | 8 | `combat` | 275/360hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST OUTLAW 76/124hp (0/9) | `move 1` — (1,4-2,4) 4C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 43 HP; +1 EXTRA TURN |
| 181 | 8 | `combat` | 318/360hp +18shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST OUTLAW 76/124hp (0/9) | `move 0` — (0,4-1,4) 3D+3T | (0,4-1,4) 3D+3T |
| 182 | 8 | `combat` | 318/360hp +18shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST OUTLAW 76/124hp (0/9) | `move 0` — (0,2-1,2) 3X ~18dmg | Dealt 18 dmg |
| 183 | 8 | `combat` | 318/360hp +18shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST OUTLAW 58/124hp (0/9) | `move 6` — (4,6-5,6) 3S | (4,6-5,6) 3S |
| 184 | 8 | `combat` | 318/360hp +18shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST OUTLAW 58/124hp (0/9) | `move 6` — (3,6-4,6) 3C +3cactus | (3,6-4,6) 3C +3cactus |
| 185 | 8 | `combat` | 318/360hp +18shd 18atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 5/6) | [1]*DUST OUTLAW 58/124hp (3/9) | `tmove 1 6` — (4,4-4,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; Blocked 16 dmg |
| 186 | 8 | `combat` | 318/360hp +2shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6) | [1]*DUST OUTLAW 28/124hp (6/9) | `move 4` — (2,3-2,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 42 HP; Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 187 | 8 | `combat` | 360/360hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST OUTLAW 28/124hp (0/9) | `tmove 1 6` — (5,6-6,6) 4T +TURN | +1 EXTRA TURN |
| 188 | 8 | `combat` | 360/360hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST OUTLAW 28/124hp (0/9) | `tmove 1 1` — (2,2-2,3) 3X ~18dmg+3S | Dealt 18 dmg |
| 189 | 8 | `combat` | 360/360hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST OUTLAW 10/124hp (3/9) | `move 0` — (0,3-1,3) 4C +TURN FIRE:DUST_CLOAK | Dealt 10 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 190 | 8 | `bounty_draft` | 360/360hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 6/6) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 9 (HP 360->390) |
| 191 | 9 | `combat` | 390/390hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 2` — (3,0-4,0) 3C +3cactus | Took 17 dmg |
| 192 | 9 | `combat` | 373/390hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 8` — (4,3-4,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 17 HP |
| 193 | 9 | `combat` | 390/390hp +18shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 146/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 1` — (2,2-2,3) 3X ~18dmg | Dealt 18 dmg; +1 EXTRA TURN |
| 194 | 9 | `combat` | 390/390hp +18shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [0]*DYNAMITE KID 128/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 1` — (3,5-4,5) 3T | Enemy cast DYNAMITE KID: TNT TOSS; Took 24 dmg (18 blocked) |
| 195 | 9 | `combat` | 366/390hp 18atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 4/6) | [0]*DYNAMITE KID 128/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `move 0` — (2,1-3,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; Took 17 dmg |
| 196 | 9 | `combat` | 349/390hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [0]*DYNAMITE KID 98/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `move 0` — (0,2-0,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 41 HP; +1 EXTRA TURN |
| 197 | 9 | `combat` | 390/390hp +18shd 18atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 4/6) | [0]*DYNAMITE KID 98/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `move 6` — (3,2-4,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; Took 5 dmg (18 blocked) |
| 198 | 9 | `combat` | 385/390hp 18atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6) | [0]*DYNAMITE KID 68/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 2` — (2,1-2,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Dealt 22 dmg; Healed 5 HP; Blocked 17 dmg |
| 199 | 9 | `combat` | 390/390hp +1shd 18atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6) | [0]*DYNAMITE KID 46/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 0` — (0,5-1,5) 3S | Enemy cast DYNAMITE KID: TNT TOSS; Took 24 dmg (1 blocked) |
| 200 | 9 | `combat` | 366/390hp 18atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6) | [0]*DYNAMITE KID 46/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 2` — (1,1-1,2) 4T +TURN | +1 EXTRA TURN |
| 201 | 9 | `combat` | 366/390hp 18atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6) | [0]*DYNAMITE KID 46/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 5` — (2,2-2,3) 3X ~18dmg | Dealt 18 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 202 | 9 | `combat` | 348/390hp 18atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6) | [0]*DYNAMITE KID 28/146hp (7/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 0` — (1,1-2,1) 3S | (1,1-2,1) 3S |
| 203 | 9 | `combat` | 348/390hp 18atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6) | [0]*DYNAMITE KID 28/146hp (7/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 8` — (3,1-4,1) 5X ~34dmg +TURN | Dealt 28 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 204 | 9 | `combat` | 348/390hp 18atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6) | [1]*RATTLER BANDIT 140/140hp (0/8) | `move 0` — (0,3-1,3) 3X ~18dmg | Dealt 18 dmg |
| 205 | 9 | `combat` | 348/390hp 18atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6) | [1]*RATTLER BANDIT 122/140hp (3/8) | `move 0` — (2,0-2,1) 3S | (2,0-2,1) 3S |
| 206 | 9 | `combat` | 348/390hp 18atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6) | [1]*RATTLER BANDIT 122/140hp (3/8) | `move 4` — (5,0-6,0) 3D | Took 18 dmg |
| 207 | 9 | `combat` | 330/390hp 18atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6) | [1]*RATTLER BANDIT 122/140hp (3/8) | `move 0` — (0,2-0,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 47 HP |
| 208 | 9 | `combat` | 377/390hp +18shd 18atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 122/140hp (3/8) | `move 5` — (2,5-2,6) 3C +3cactus | Blocked 15 dmg |
| 209 | 9 | `combat` | 377/390hp +3shd 18atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6) | [1]*RATTLER BANDIT 122/140hp (3/8) | `move 7` — (5,4-6,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 13 HP; Blocked 18 dmg |
| 210 | 9 | `combat` | 390/390hp +3shd 18atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 122/140hp (6/8) | `move 5` — (2,3-3,3) 5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 52 dmg; +1 EXTRA TURN |
| 211 | 9 | `combat` | 390/390hp +3shd 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 70/140hp (6/8) | `move 0` — (0,5-1,5) 3S | (0,5-1,5) 3S |
| 212 | 9 | `combat` | 390/390hp +3shd 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 70/140hp (6/8) | `tmove 1 2` — (1,3-2,3) 3X ~18dmg | Dealt 18 dmg |
| 213 | 9 | `combat` | 390/390hp +3shd 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 52/140hp (6/8) | `tmove 1 1` — (1,6-2,6) 3D | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 15 dmg (3 blocked) |
| 214 | 9 | `combat` | 375/390hp 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 52/140hp (0/8) | `tmove 1 3` — (2,2-3,2) 4D +TURN | +1 EXTRA TURN |
| 215 | 9 | `combat` | 375/390hp 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 52/140hp (0/8) | `move 2` — (1,3-1,4) 4S +TURN | +1 EXTRA TURN |
| 216 | 9 | `combat` | 375/390hp 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 52/140hp (0/8) | `tmove 1 1` — (1,6-1,7) 3X ~18dmg | Dealt 18 dmg |
| 217 | 9 | `combat` | 375/390hp 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 34/140hp (0/8) | `tmove 1 0` — (2,3-2,4) 3S | (2,3-2,4) 3S |
| 218 | 9 | `combat` | 375/390hp 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 34/140hp (0/8) | `tmove 1 1` — (0,6-1,6) 3S | (0,6-1,6) 3S |
| 219 | 9 | `combat` | 375/390hp 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 34/140hp (0/8) | `tmove 1 0` — (1,3-2,3) 3G +3gold | (1,3-2,3) 3G +3gold |
| 220 | 9 | `combat` | 375/390hp 18atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 34/140hp (3/8) | `move 2` — (1,2-1,3) 3C +3cactus | +1 EXTRA TURN |
| 221 | 9 | `combat` | 375/390hp 18atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 4/6) | [1]*RATTLER BANDIT 34/140hp (3/8) | `move 4` — (1,4-1,5) 4X ~26dmg +TURN | Dealt 26 dmg; +1 EXTRA TURN |
| 222 | 9 | `combat` | 375/390hp 18atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 4/6) | [1]*RATTLER BANDIT 8/140hp (3/8) | `tmove 1 0` — (2,6-3,6) 3X ~18dmg | Dealt 8 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 223 | 9 | `bounty_draft` | 375/390hp 18atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 4/6) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 10 (HP 375->420) |
| 224 | 10 | `combat` | 420/420hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 10` — (5,3-6,3) 4C +TURN +4cactus | +1 EXTRA TURN |
| 225 | 10 | `combat` | 420/420hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 2` — (2,5-2,6) 4X ~26dmg +TURN | Dealt 26 dmg; +1 EXTRA TURN |
| 226 | 10 | `combat` | 420/420hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [0]*CANYON BRUTE 193/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 0` — (2,4-2,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK |
| 227 | 10 | `combat` | 420/420hp +18shd 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 193/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (3/8) | `move 2` — (3,4-3,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 228 | 10 | `combat` | 420/420hp +18shd 18atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 193/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (3/8) | `move 0` — (1,5-2,5) 3D+3T | +1 EXTRA TURN |
| 229 | 10 | `combat` | 420/420hp +18shd 18atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 5/6) | [0]*CANYON BRUTE 193/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (3/8) | `tmove 0 1` — (0,5-1,5) 3X ~18dmg+3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Dealt 18 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 88 dmg (36 blocked) |
| 230 | 10 | `combat` | 332/420hp 18atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 2/6) | [0]*CANYON BRUTE 175/219hp (7/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 0 2` — (1,3-1,4) 3C +3cactus | Cast SNAP SHOT; Dealt 30 dmg |
| 231 | 10 | `combat` | 332/420hp 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 5/6) | [0]*CANYON BRUTE 145/219hp (7/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 3` — (2,3-3,3) 5T +TURN | +1 EXTRA TURN |
| 232 | 10 | `combat` | 332/420hp 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 5/6) | [0]*CANYON BRUTE 145/219hp (7/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 0 2` — (1,3-2,3) 3X ~18dmg+3G +3gold | Dealt 18 dmg; Enemy cast CANYON BRUTE: HEAVY BLAST; Took 64 dmg |
| 233 | 10 | `combat` | 268/420hp 18atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 127/219hp (4/10) · [1]RATTLER BANDIT 146/146hp (7/8) | `tmove 0 2` — (2,4-2,5) 3X ~18dmg | Dealt 18 dmg; Enemy cast CANYON BRUTE: HEAVY BLAST, RATTLER BANDIT: VENOM SHOT; Took 46 dmg |
| 234 | 10 | `combat` | 222/420hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 109/219hp (3/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 9` — (5,2-6,2) 3S | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 117 dmg |
| 235 | 10 | `combat` | 105/420hp 18atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 109/219hp (9/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 4` — (5,0-6,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg |
| 236 | 10 | `combat` | 105/420hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 79/219hp (9/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 0 0` — (1,4-2,4) 3X ~18dmg | Dealt 18 dmg |
| 237 | 10 | `combat` | 105/420hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 61/219hp (9/10) · [1]RATTLER BANDIT 146/146hp (5/8) | `move 0` — (0,3-0,4) 3T | (0,3-0,4) 3T |
| 238 | 10 | `combat` | 105/420hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 61/219hp (9/10) · [1]RATTLER BANDIT 146/146hp (5/8) | `tmove 0 6` — (3,2-3,3) 3D | (3,2-3,3) 3D |
| 239 | 10 | `combat` | 105/420hp 18atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 61/219hp (9/10) · [1]RATTLER BANDIT 146/146hp (5/8) | `move 1` — (3,4-4,4) 3G +3gold | (3,4-4,4) 3G +3gold |
| 240 | 10 | `combat` | 105/420hp 18atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 61/219hp (9/10) · [1]RATTLER BANDIT 146/146hp (5/8) | `move 2` — (1,3-1,4) 3X ~18dmg | Dealt 18 dmg; Enemy cast CANYON BRUTE: HEAVY BLAST; Took 28 dmg |
| 241 | 10 | `combat` | 77/420hp 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 43/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (5/8) | `tmove 0 0` — (2,2-2,3) 3T | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 43 dmg |
| 242 | 10 | `combat` | 34/420hp 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 43/219hp (4/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 0 5` — (3,5-4,5) 3X ~18dmg | Dealt 40 dmg |
| 243 | 10 | `combat` | 34/420hp 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 3/219hp (4/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 0` — (1,0-1,1) 3S | (1,0-1,1) 3S |
| 244 | 10 | `combat` | 34/420hp 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 3/219hp (4/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 0 0` — (3,1-3,2) 3G +3gold | (3,1-3,2) 3G +3gold |
| 245 | 10 | `combat` | 34/420hp 18atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 3/219hp (4/10) · [1]RATTLER BANDIT 146/146hp (3/8) | `tmove 0 2` — (4,1-5,1) 3X ~18dmg | Dealt 3 dmg; KO'd CANYON BRUTE |
| 246 | 10 | `combat` | 34/420hp 18atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 146/146hp (3/8) | `tmove 1 2` — (4,0-4,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; Took 18 dmg |
| 247 | 10 | `combat` | 16/420hp 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 116/146hp (6/8) | `move 1` — (1,1-1,2) 3C +3cactus | (1,1-1,2) 3C +3cactus |
| 248 | 10 | `combat` | 16/420hp 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*RATTLER BANDIT 116/146hp (6/8) | `move 0` — (1,2-2,2) 3X ~18dmg | Dealt 18 dmg |
| 249 | 10 | `combat` | 16/420hp 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*RATTLER BANDIT 98/146hp (6/8) | `move 1` — (1,3-1,4) 3S+3T | Dealt 22 dmg; Took 15 dmg |
| 250 | 10 | `combat` | 1/420hp 18atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*RATTLER BANDIT 76/146hp (6/8) | `move 2` — (3,3-4,3) 3T | Took 1 dmg; Defeated on Lv 10 |

<details>
<summary>Board States & Raw JSON Replies by Turn (250 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":9} -> move 9 | tok=997p(512c)+5o 480ms
  r0:SDCTTCTT r1:GGXDGXSG r2:TXCSGXGD r3:CDTDXSCS r4:CTDDCCST r5:TDDTGXGX r6:CDXGSGCC
#002 Lv01 T02 [combat] reply={"m":4} -> move 4 | tok=906p(512c)+5o 376ms
  r0:SXCTTCTT r1:GTXDGXSG r2:TDCSGXGD r3:CCTDXSCS r4:CDTDCCST r5:TGDTGXGX r6:CXXGSGCC
#003 Lv01 T03 [combat] reply={"m":7} -> move 7 | tok=876p(512c)+5o 412ms
  r0:SXCDSCTG r1:GTXDTCXG r2:TDCSGDSD r3:CCTDSDCS r4:CDTDCTST r5:TGDTGXGX r6:CXXGSGCC
#004 Lv01 T04 [combat] reply={"m":0} -> move 0 | tok=843p(512c)+5o 496ms
  r0:SXCDSTTG r1:GTXXSCXG r2:TDCGTCSD r3:CCTSGDCS r4:CDTDSDST r5:TGDSCTGX r6:CXXTSXCC
#005 Lv01 T05 [combat] reply={"m":3} -> move 3 | tok=809p(512c)+5o 409ms
  r0:SSDXSTTG r1:GTCDSCDG r2:TDCGTCXD r3:CCTSGDTC r4:CDTDSDXT r5:TGDSCTGX r6:CXXTSXCC
#006 Lv01 T06 [combat] reply={"m":0} -> move 0 | tok=823p(512c)+5o 383ms
  r0:TSTTDTTG r1:DSGGCTDG r2:GTDSSCXD r3:TDCTSCTC r4:CDTTGDXT r5:TGDGCTGX r6:CXXTSXCC
#007 Lv01 T07 [combat] reply={"m":4} -> move 4 | tok=892p(384c)+5o 490ms
  r0:SCGTCGTG r1:DSGXDGDG r2:GTDGTTXD r3:TDCTSTTC r4:CDTTGDXT r5:TGDGCTGX r6:CXXTSXCC
#008 Lv01 T08 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=807p(384c)+9o 401ms
  r0:SCGTXCXG r1:DSGTCGTG r2:GTDXDGDD r3:TDCGSTXC r4:CDTTGDXT r5:TGDGCTGX r6:CXXTSXCC
#009 Lv01 T08 [bounty_draft] reply={"p":0} -> pick 0 | tok=697p(384c)+5o 497ms
#010 Lv02 T01 [combat] reply={"m":0} -> move 0 | tok=860p(512c)+5o 372ms
  r0:DXCXCXSG r1:CTCDTDDT r2:CXTCGTDG r3:XCTXCTSS r4:SDDGDGSG r5:TTXCDGXT r6:GDSTGTTS
#011 Lv02 T02 [combat] reply={"m":0} -> move 0 | tok=851p(512c)+5o 411ms
  r0:XCTTCXSG r1:GDGXCDDT r2:DSGDTTDG r3:CXCTGTSS r4:SDDGDGSG r5:TTXCDGXT r6:GDSTGTTS
#012 Lv02 T03 [combat] reply={"m":2} -> move 2 | tok=883p(384c)+5o 595ms
  r0:DDXTCDSG r1:GCTGSCDT r2:DDGTDXDG r3:CSGTCDSS r4:SXCXCTSG r5:TTXCDGXT r6:GDSTGTTS
#013 Lv02 T04 [combat] reply={"m":5} -> move 5 | tok=1046p(384c)+5o 496ms
  r0:DDTXCDSG r1:GCDDSCDT r2:DDGDDXDG r3:CSXGCDSS r4:SXCXCTSG r5:TTXCDGXT r6:GDSTGTTS
#014 Lv02 T05 [combat] reply={"m":2} -> move 2 | tok=905p(384c)+5o 497ms
  r0:TXCTSDSG r1:DDTXCCDT r2:GCGDSXDG r3:CSXGCDSS r4:SXCXCTSG r5:TTXCDGXT r6:GDSTGTTS
#015 Lv02 T06 [combat] reply={"m":2} -> move 2 | tok=844p(384c)+5o 398ms
  r0:TSCXSSGG r1:DXCTCCDT r2:GDTXSXXG r3:CCGDCDSS r4:SSCGCTSG r5:TTXCDGXT r6:GDSTGTTS
#016 Lv02 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=787p(384c)+9o 386ms
  r0:TSCXXSXS r1:DXCTDSGT r2:GDTSCCDG r3:CCGDXDSS r4:SSCGSTSG r5:TTXCDGXT r6:GDSTGTTS
#017 Lv02 T08 [combat] reply={"m":1} -> move 1 | tok=839p(512c)+5o 498ms
  r0:TSCGCSTG r1:DXCTDGCG r2:GDTSCSGT r3:CCGDXCDG r4:SSCGSDSS r5:TTXCDTSG r6:GDSTGGXS
#018 Lv02 T09 [combat] reply={"m":4} -> move 4 | tok=832p(384c)+5o 509ms
  r0:TSCGCSTC r1:DXCTDGCT r2:GDTSCSTD r3:CCGDXCDS r4:SSCGSDSS r5:TTXCDTSG r6:GDSTGGXS
#019 Lv02 T10 [combat] reply={"m":4} -> move 4 | tok=805p(384c)+5o 417ms
  r0:TSCGCSTT r1:DXCTDGCT r2:GDTSCSTX r3:CCGDXCDD r4:SSCGSDSC r5:TTXCDTGT r6:GDSTGGXD
#020 Lv02 T10 [bounty_draft] reply={"p":1} -> pick 1 | tok=697p(384c)+5o 366ms
#021 Lv03 T01 [combat] reply={"m":0} -> move 0 | tok=886p(512c)+5o 398ms
  r0:XSCDCSGC r1:GDSXSGTS r2:TGDTSSXT r3:XGDGGTGG r4:SXSDGSDS r5:GTSTDCTX r6:CTCXCXCX
#022 Lv03 T02 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=922p(384c)+9o 418ms
  r0:XSDDTDGC r1:GDGDXCTS r2:TGCXTGXT r3:XGCTGSGG r4:SXSGCTDS r5:GTSTDCTX r6:CTCXCXCX
#023 Lv03 T03 [combat] reply={"m":5} -> move 5 | tok=871p(384c)+5o 497ms
  r0:XSDDCTGS r1:GDGDTDGC r2:TGCXXCTS r3:XGCTTSXT r4:SXSGCTDS r5:GTSTDCTX r6:CTCXCXCX
#024 Lv03 T04 [combat] reply={"m":5} -> move 5 | tok=897p(384c)+5o 474ms
  r0:XSDXTCGS r1:GDGGTSGC r2:TGCDCTTS r3:XGCDTDCT r4:SXSGCSDS r5:GTSTDCTX r6:CTCXCXCX
#025 Lv03 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=867p(384c)+9o 400ms
  r0:XSDXCXTS r1:GDGGDCGC r2:TGCDTSGS r3:XGCDCDCT r4:SXSGCSDS r5:GTSTDCTX r6:CTCXCXCX
#026 Lv03 T06 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=909p(384c)+9o 409ms
  r0:SXXGCXTS r1:XDDXDCGC r2:TTCDTSGS r3:XSCDCDCT r4:SXSGCSDS r5:GTSTDCTX r6:CTCXCXCX
#027 Lv03 T07 [combat] reply={"m":7} -> move 7 | tok=889p(384c)+5o 410ms
  r0:XSTGCXTS r1:SXXTXCGC r2:TTCTTSGS r3:XSCGCDCT r4:SXSGCSDS r5:GTSTDCTX r6:CTCXCXCX
#028 Lv03 T08 [combat] reply={"m":8} -> move 8 | tok=880p(384c)+5o 475ms
  r0:XSTGXXTS r1:SXXTXCGC r2:TTCTDSGS r3:XSCGXDCT r4:SXSGCSDS r5:GTSTXDTX r6:CTCXTXCX
#029 Lv03 T09 [combat] reply={"m":0} -> move 0 | tok=939p(384c)+5o 479ms
  r0:XSTTDTSS r1:SXXGCTTC r2:TTCTTXGS r3:XSCTTCGT r4:SXSGCSCS r5:GTSGCSTX r6:CTCTTDCX
#030 Lv03 T10 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=834p(384c)+9o 433ms
  r0:GTXXTTDS r1:CDDCDTSC r2:CSCGCXGS r3:DXCTXTGT r4:GXSGGSCS r5:GTSGDSTX r6:CTCTTDCX
#031 Lv03 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=785p(384c)+9o 486ms
  r0:GTSCSCTS r1:CDXXCTDC r2:CSDDTCSS r3:DXCTXXGT r4:GXSGGSCS r5:GTSGDSTX r6:CTCTTDCX
#032 Lv03 T12 [combat] reply={"m":0} -> move 0 | tok=817p(384c)+5o 377ms
  r0:GTDGSXTS r1:CTSCSTDC r2:CSXXTCSS r3:DXCTXXGT r4:GXSGGSCS r5:GTSGDSTX r6:CTCTTDCX
#033 Lv03 T13 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=852p(384c)+9o 501ms
  r0:GSDGSXTS r1:CTSCSTDC r2:CSSXTCSS r3:DCCTXXGT r4:GTSGGSCS r5:GCSGDSTX r6:CXCTTDCX
#034 Lv03 T14 [combat] reply={"m":3} -> move 3 | tok=939p(384c)+5o 382ms
  r0:GSDSTXTS r1:CTSGSSDC r2:CSSCGXSS r3:DCCTXCGT r4:GTSGGSCS r5:GCSGDSTX r6:CXCTTDCX
#035 Lv03 T15 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=838p(384c)+9o 516ms
  r0:GSDDSTTS r1:CTDGTXDC r2:CSSCGXSS r3:DCCTXCGT r4:GTSGGSCS r5:GCSGDSTX r6:CXCTTDCX
#036 Lv03 T15 [bounty_draft] reply={"p":2} -> pick 2 | tok=706p(384c)+5o 484ms
#037 Lv04 T01 [combat] reply={"m":5} -> move 5 | tok=927p(384c)+5o 405ms
  r0:XGSCCGGC r1:XCGCCXCS r2:TTDSSTTC r3:CSSXSDGC r4:SXDTDTTS r5:DSCGGXGC r6:TCCTDXSG
#038 Lv04 T02 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=882p(384c)+9o 540ms
  r0:XXGXXTTC r1:XGSCXGGS r2:TCGCSXCC r3:CTDXSDGC r4:SXDTDTTS r5:DSCGGXGC r6:TCCTDXSG
#039 Lv04 T03 [combat] reply={"m":1} -> move 1 | tok=801p(384c)+5o 472ms
  r0:CXDGDTTC r1:XGSCDGGS r2:TCGCXSCC r3:CTDXSDGC r4:SXDTDTTS r5:DSCGGXGC r6:TCCTDXSG
#040 Lv04 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=912p(384c)+9o 526ms
  r0:CXXCTGSC r1:XGDGXTSS r2:TCSCDGGC r3:CTGCDSCC r4:SXDXXSGS r5:DSCGGXGC r6:TCCTDXSG
#041 Lv04 T05 [combat] reply={"m":7} -> move 7 | tok=1048p(384c)+5o 442ms
  r0:GCSXGDSD r1:CGDCCGXS r2:TCSGCCDC r3:CTGCXGCT r4:SXDCGTGC r5:DSCXTGCS r6:TCCTXTXG
#042 Lv04 T06 [combat] reply={"m":13} -> move 13 | tok=1037p(384c)+5o 394ms
  r0:GCSGXXDX r1:CGDCGDSD r2:TCSGCGXS r3:CTGCXGDT r4:SXDCGTGC r5:DSCXTGCS r6:TCCTXTXG
#043 Lv04 T07 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=948p(384c)+9o 547ms
  r0:GCSGXXDX r1:CGDCXXDD r2:TCSGGCSS r3:CTGCCXXT r4:SXDCXDDC r5:DSCXTTCS r6:TCCTXTXG
#044 Lv04 T08 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=977p(384c)+9o 458ms
  r0:GCCGTDDX r1:CGXGCXCT r2:TCSXGSDS r3:CTSGSDST r4:SXDSCGDC r5:DSCXGCCS r6:TCCGCDTG
#045 Lv04 T09 [combat] reply={"m":5} -> move 5 | tok=924p(384c)+5o 490ms
  r0:GCCSTDDX r1:CGXGCXCT r2:TCSTXSDS r3:CTSGSDST r4:SXDSCGDC r5:DSCXGCCS r6:TCCGCDTG
#046 Lv04 T10 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=916p(384c)+9o 512ms
  r0:GCDXSXCX r1:CGCSGXDT r2:TCXSXDCS r3:CTSGTXDT r4:SXDTCSSC r5:DSCXXDDS r6:TCCGCDTG
#047 Lv04 T11 [combat] reply={"m":1} -> move 1 | tok=953p(384c)+5o 471ms
  r0:GCDXSSCX r1:CGCSGGDT r2:TCXSDDCS r3:CTSGTTDT r4:SXDTCSSC r5:DSCXXDDS r6:TCCGCDTG
#048 Lv04 T12 [combat] reply={"m":7} -> move 7 | tok=859p(384c)+5o 400ms
  r0:GTCSXSCX r1:GDDGCGDT r2:TXXCDDCS r3:CTSCTTDT r4:SXDTCSSC r5:DSCXXDDS r6:TCCGCDTG
#049 Lv04 T13 [combat] reply={"m":2} -> move 2 | tok=817p(384c)+5o 405ms
  r0:GTCCSTXT r1:GDDXXDCX r2:TXXDDSDT r3:CTSSTXCS r4:SXDTCGTT r5:DSCXXSDC r6:TCCGCGTG
#050 Lv04 T14 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=841p(384c)+9o 499ms
  r0:GGCSTCST r1:GTCSTTXX r2:TDDCSSCT r3:CTSSTXCS r4:SXDTCGTT r5:DSCXXSDC r6:TCCGCGTG
#051 Lv04 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=777p(384c)+9o 487ms
  r0:GGCDCGST r1:GTCSXTXX r2:TDDTGCCT r3:CTSCDXCS r4:SXDTCGTT r5:DSCXXSDC r6:TCCGCGTG
#052 Lv04 T16 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=789p(384c)+9o 496ms
  r0:GTDTCTDX r1:GGCDTGST r2:TTCSGCCT r3:CDDTDXCS r4:STSCCGTT r5:DXDTXSDC r6:TSCXGGTG
#053 Lv04 T17 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=825p(384c)+9o 412ms
  r0:GTDGDTGS r1:GGCDSDDT r2:TTCSGGSG r3:CDDTDXCS r4:STSCCGTT r5:DXDTXSDC r6:TSCXGGTG
#054 Lv04 T18 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=858p(384c)+9o 718ms
  r0:GTDTDXGS r1:GGCGSTGT r2:TTCSGGSG r3:CDDTDXCS r4:STSCCGTT r5:DXDTXSDC r6:TSCXGGTG
#055 Lv04 T19 [combat] reply={"m":2} -> move 2 | tok=850p(384c)+5o 467ms
  r0:GTDTSSGS r1:GGCGDXTT r2:TTCSSTXS r3:CDDTDXCS r4:STSCCGTT r5:DXDTXSDC r6:TSCXGGTG
#056 Lv04 T19 [bounty_draft] reply={"p":2} -> pick 2 | tok=697p(384c)+5o 376ms
#057 Lv05 T01 [combat] reply={"m":3} -> move 3 | tok=945p(384c)+5o 409ms
  r0:TXTCGGSC r1:TCTTSGGS r2:XCDSTSCD r3:TTGCXXTS r4:STSDCTDS r5:GSCSCCXG r6:SSCGTGXC
#058 Lv05 T02 [combat] reply={"m":0} -> move 0 | tok=901p(384c)+5o 402ms
  r0:TXSSDTCD r1:TCTGDXSD r2:XCDCSGCX r3:TTGXDXTC r4:STSDGTDD r5:GSCSGCXG r6:SSCGTGXC
#059 Lv05 T03 [combat] reply={"m":1} -> move 1 | tok=840p(384c)+5o 518ms
  r0:SXTSDTCD r1:CXSGDXSD r2:TCTCSGCX r3:XCDXDXTC r4:XTGDGTDD r5:GTCSGCXG r6:SSCGTGXC
#060 Lv05 T04 [combat] reply={"m":0} -> move 0 | tok=825p(384c)+5o 671ms
  r0:SXGTDTCD r1:CXTSXXSD r2:TTSGCGCX r3:XCDXSXTC r4:XTGDGTDD r5:GTCSGCXG r6:SSCGTGXC
#061 Lv05 T05 [combat] reply={"m":0} -> move 0 | tok=816p(384c)+5o 504ms
  r0:STXCDTCD r1:SGGSXXSD r2:CCSGCGCX r3:CTDXSXTC r4:XTGDGTDD r5:GDCSGCXG r6:SSCGTGXC
#062 Lv05 T06 [combat] reply={"m":3} -> move 3 | tok=852p(384c)+5o 581ms
  r0:SDXDSCCD r1:STCDDTSD r2:CCSSCGCX r3:CTDXSXTC r4:XTGDGTDD r5:GDCSGCXG r6:SSCGTGXC
#063 Lv05 T07 [combat] reply={"m":9} -> move 9 | tok=892p(384c)+5o 447ms
  r0:SDXTDTCD r1:STCDSCSD r2:CCSDDTGX r3:CTDSCGCC r4:XTGXSDSD r5:GDCDGTCG r6:SSCSTCTC
#064 Lv05 T08 [combat] reply={"m":7} -> move 7 | tok=908p(384c)+5o 465ms
  r0:GDTTDTCD r1:CDSDSCSD r2:GTCDDTGX r3:CCSSCGCC r4:CTDXSDSD r5:XTGDGTCG r6:GDCCTCTC
#065 Lv05 T09 [combat] reply={"m":1} -> move 1 | tok=905p(384c)+5o 484ms
  r0:CSDCTDCD r1:GTGDCTSD r2:CDDGDCGX r3:GTSGSTCC r4:CXTSDGSD r5:XSSCCDCG r6:GTGXGCTC
#066 Lv05 T10 [combat] reply={"m":10} -> move 10 | tok=931p(384c)+5o 391ms
  r0:CGXGDDCD r1:GSDCTTSD r2:CTGGCCGX r3:GTSGSTCC r4:CXTSDGSD r5:XSSCCDCG r6:GTGXGCTC
#067 Lv05 T11 [combat] reply={"m":1} -> move 1 | tok=827p(384c)+5o 475ms
  r0:CSTSTXSD r1:GGTDGGCD r2:CSXXTSSX r3:GTDXCSGC r4:CTGTTDCD r5:XXTCDGSG r6:GTGXGDTC
#068 Lv05 T12 [combat] reply={"m":2} -> move 2 | tok=899p(384c)+5o 434ms
  r0:CXXGXXSD r1:GDTCTGCD r2:CGGDGSSX r3:GSXXTSGC r4:CTDXCDCD r5:XXGCDGSG r6:GTGXGDTC
#069 Lv05 T13 [combat] reply={"m":0} -> move 0 | tok=908p(384c)+5o 441ms
  r0:TXXSXXSD r1:CXXDTGCD r2:CDTGGSSX r3:GSXGTSGC r4:CTDCCDCD r5:XXGDDGSG r6:GTGCGDTC
#070 Lv05 T14 [combat] reply={"m":2} -> move 2 | tok=880p(384c)+5o 465ms
  r0:TXSGDGSD r1:CXXCDXCD r2:CDTDTGSX r3:GSXGGSGC r4:CTDGTSCD r5:XXGCCGSG r6:GTGCGDTC
#071 Lv05 T15 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=885p(384c)+9o 494ms
  r0:TXSGGCTD r1:CXXGDGSD r2:CDTCDXCX r3:GSXDTSSC r4:CTDGTSCD r5:XXGCCGSG r6:GTGCGDTC
#072 Lv05 T16 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=969p(384c)+9o 511ms
  r0:TXSDCDXD r1:CXXGDCXD r2:CDTCDXGX r3:GSXDTSTS r4:CTDGTSSD r5:XXGCCGSG r6:GTGCGDTC
#073 Lv05 T17 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=793p(384c)+9o 482ms
  r0:TXSDSDGS r1:CXXGCSXC r2:CDTCDCGD r3:GSXDTGCX r4:CTDGTSTD r5:XXGCCGSG r6:GTGCGDTC
#074 Lv05 T18 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=885p(384c)+9o 394ms
  r0:TXSGTCGS r1:CXGDSDXC r2:CDCGDSGD r3:GSSDTGCX r4:CTXDTSTD r5:XXTCCGSG r6:GTXCGDTC
#075 Lv05 T19 [combat] reply={"m":1} -> move 1 | tok=807p(384c)+5o 384ms
  r0:CCGDCSGS r1:TXSGCCXC r2:CXTDXDGD r3:GGSXTSCX r4:CDGCSGTD r5:DTSGTSSG r6:GSSCTDTC
#076 Lv05 T20 [combat] reply={"m":0} -> move 0 | tok=817p(384c)+5o 401ms
  r0:XCDDTSGS r1:CCDGSCXC r2:TXTDSDGD r3:CXSXCSCX r4:CDGCCGTD r5:DTSGXSSG r6:GSTCSDTC
#077 Lv05 T21 [combat] reply={"m":3} -> move 3 | tok=838p(384c)+5o 407ms
  r0:XCDCDXXS r1:CCDTDCGC r2:TXTGGTXD r3:CXSXXCGX r4:CDGCCSCD r5:DTSGCGTG r6:GSTCXDTC
#078 Lv05 T22 [combat] reply={"m":6} -> move 6 | tok=883p(384c)+5o 482ms
  r0:XCDDTSDS r1:CCDCDXXC r2:TXTTDCGD r3:CXSGGTXX r4:CDGXXSGD r5:DTSGCGTG r6:GSTCXDTC
#079 Lv05 T23 [combat] reply={"m":12} -> move 12 | tok=1039p(384c)+5o 494ms
  r0:DSGXGXDS r1:XCXGSSCS r2:TXSSTGDC r3:CXDCCDGD r4:CDSXXGGD r5:DTSGCGTG r6:GSTCXDTC
#080 Lv05 T24 [combat] reply={"m":2} -> move 2 | tok=1040p(384c)+5o 508ms
  r0:DSGGTSDS r1:XCXXGSCS r2:TXSGSGDC r3:CXDSTCDD r4:CDSCCSGD r5:DTSGCSTG r6:GSTCXDTC
#081 Lv05 T24 [power_draft] reply={"p":0} -> pick 0 | tok=732p(384c)+5o 403ms
#082 Lv06 T01 [combat] reply={"m":6} -> move 6 | tok=1004p(384c)+5o 501ms
  r0:CCXSCTDD r1:CGXCDTDD r2:GCSXSXXG r3:GTTXCXST r4:CCXGGDGG r5:DTSXDCXC r6:DXDCGDGG
#083 Lv06 T02 [combat] reply={"m":5} -> move 5 | tok=984p(384c)+5o 473ms
  r0:CCXCCTDD r1:CGXTDTDD r2:GCSXSXXG r3:GTTCCXST r4:CCGSGDGG r5:DTSCDCXC r6:DXDCGDGG
#084 Lv06 T03 [combat] reply={"m":5} -> move 5 | tok=1085p(384c)+5o 407ms
  r0:CCDCTDSX r1:CGGCCSCX r2:GCGSSCXG r3:GTTCCTST r4:CCGSGDGG r5:DTSCDCXC r6:DXDCGDGG
#085 Lv06 T04 [combat] reply={"m":1} -> move 1 | tok=1051p(384c)+5o 471ms
  r0:CCDDTDXX r1:CGGSSGSX r2:GCGCTDXG r3:GTTCCTST r4:CCGSGDGG r5:DTSCDCXC r6:DXDCGDGG
#086 Lv06 T05 [combat] reply={"m":6} -> move 6 | tok=1055p(384c)+5o 423ms
  r0:GGDDTDXD r1:GXGSSGSS r2:TCGCTDGT r3:CTTCCTST r4:CCGSGDGG r5:DTSCDCXC r6:DXDCGDGG
#087 Lv06 T06 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=887p(384c)+9o 397ms
  r0:XTXTDCXT r1:SGDCTGXD r2:CXGDTTSS r3:GTDCSTGT r4:GCXGSXST r5:DTSTCTXC r6:DXDSGTGG
#088 Lv06 T07 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=961p(384c)+9o 390ms
  r0:XTSTDGCT r1:SGGCTCST r2:CXGGTGTD r3:GTXCSTSS r4:GCXGSTGT r5:DTSTCXST r6:DXDSTTXC
#089 Lv06 T08 [combat] reply={"m":8} -> move 8 | tok=960p(384c)+5o 388ms
  r0:XTDTSSTD r1:SGTCXGCT r2:CGTGTCST r3:GTSCDGTD r4:GCGGSTGT r5:DTSTCXST r6:DXDSTTXC
#090 Lv06 T09 [combat] reply={"m":3} -> move 3 | tok=908p(384c)+5o 410ms
  r0:XTDTSSTC r1:SGTCXGCC r2:CGTGTCSX r3:GTSCDGDT r4:GCGGSTGT r5:DTSTCXSD r6:DXDSTTXC
#091 Lv06 T10 [combat] reply={"m":4} -> move 4 | tok=839p(384c)+5o 423ms
  r0:XTDTSTCG r1:SGDCXSTC r2:CGTGTGSX r3:GTSCDGDT r4:GCGGSTGT r5:DTSTCXSD r6:DXDSTTXC
#092 Lv06 T11 [combat] reply={"m":3} -> move 3 | tok=838p(384c)+5o 467ms
  r0:XTDGXGCG r1:SGDCSTTC r2:CGTXXSSX r3:GTSXTGDT r4:GCCTDGGT r5:DTSCSTSD r6:DXDSCXXC
#093 Lv06 T12 [combat] reply={"m":1} -> move 1 | tok=920p(384c)+5o 425ms
  r0:XDCSXGCG r1:STDCSTTC r2:CGDCCSSX r3:GGTDTGDT r4:GTSGDGGT r5:DTSTSTSD r6:DXDSCXXC
#094 Lv06 T13 [combat] reply={"m":1} -> move 1 | tok=978p(384c)+5o 457ms
  r0:XDSSGGXG r1:STDXXGCC r2:CGXGSTTX r3:GGTTCSST r4:GTSXTGDT r5:DTSTSTSD r6:DXDSCXXC
#095 Lv06 T14 [combat] reply={"m":3} -> move 3 | tok=894p(384c)+5o 397ms
  r0:XXTCSTDS r1:SDCXGGDG r2:CTTGDTXC r3:GGSSGCCX r4:GGDGCSDT r5:DTSXTTSD r6:DXDTCXXC
#096 Lv06 T15 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=875p(384c)+9o 418ms
  r0:XXTCSXSD r1:SDCXGTDS r2:CTTGDGCG r3:GGSSGTCX r4:GGDGCSXT r5:DTSXTTSD r6:DXDTCXXC
#097 Lv06 T16 [combat] reply={"m":0} -> move 0 | tok=895p(384c)+5o 383ms
  r0:XXSGSCDD r1:SDTCCGSS r2:CTTXTXDG r3:GGSGGTCX r4:GGDSDGCT r5:DTSGGTXD r6:DXDCCSSC
#098 Lv06 T17 [combat] reply={"m":0} -> move 0 | tok=845p(384c)+5o 503ms
  r0:XXTSCXDD r1:SDSSDGSS r2:CTTGSXDG r3:GSTXTTCX r4:GGDSDGCT r5:DTSGGTXD r6:DXDCCSSC
#099 Lv06 T18 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=786p(384c)+9o 481ms
  r0:XXDCXXDD r1:SDTSCXSS r2:CTTXDGDG r3:GSCGSXCX r4:GGDXTTCT r5:DTSSDTXD r6:DXDCCSSC
#100 Lv06 T19 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=862p(384c)+9o 447ms
  r0:XXDXCXSG r1:SDTSXXDD r2:CTTXDSDG r3:GSCGSGCX r4:GGDXTTCT r5:DTSSDTXD r6:DXDCCSSC
#101 Lv06 T20 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=813p(384c)+9o 457ms
  r0:XXCTDTSG r1:SDTDCXDD r2:CTTSDSDG r3:GSCGSGCX r4:GGDXTTCT r5:DTSSDTXD r6:DXDCCSSC
#102 Lv06 T21 [combat] reply={"m":2} -> move 2 | tok=834p(384c)+5o 474ms
  r0:XXGSGSCC r1:SDCDDGSG r2:CTTDTCDG r3:GSCGDGCX r4:GGDXTTCT r5:DTSSDTXD r6:DXDCCSSC
#103 Lv06 T22 [combat] reply={"m":7} -> move 7 | tok=916p(384c)+5o 402ms
  r0:XCXGSCDS r1:SXGCSCTC r2:CDCSTTDG r3:GSCDGSTG r4:GGDXTTST r5:DTSSDTXD r6:DXDCCSSC
#104 Lv06 T23 [combat] reply={"m":0} -> move 0 | tok=970p(384c)+5o 372ms
  r0:XCXGSDDS r1:SXGCSSTC r2:CDCSTSDG r3:GSCDGGSG r4:GGDXTCST r5:DTSSDCXD r6:DXDCCSSC
#105 Lv06 T24 [combat] reply={"m":3} -> move 3 | tok=964p(384c)+5o 466ms
  r0:CGSCSTDS r1:SCGGSDTC r2:CDCCTSDG r3:GSCDGGSG r4:GGDXTCST r5:DTSSDCXD r6:DXDCCSSC
#106 Lv06 T25 [combat] reply={"m":7} -> move 7 | tok=932p(384c)+5o 467ms
  r0:DTXXSTDS r1:CGSCSDTC r2:SDGGTSDG r3:GSCDGGSG r4:GGDXTCST r5:DTSSDCXD r6:DXDCCSSC
#107 Lv06 T26 [combat] reply={"m":0} -> move 0 | tok=843p(384c)+5o 469ms
  r0:DTXSGDDS r1:CGSTDGTC r2:SDGXSTDG r3:GSCCSDSG r4:GGDDTSST r5:DTSXTCXD r6:DXDSDSSC
#108 Lv06 T27 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=886p(384c)+9o 519ms
  r0:DTXSXCSS r1:CGSTXTCC r2:SDGXGGTG r3:GSCCSTDG r4:GGDDTDST r5:DTSXTCXD r6:DXDSDSSC
#109 Lv06 T27 [bounty_draft] reply={"p":1} -> pick 1 | tok=723p(384c)+5o 482ms
#110 Lv07 T01 [combat] reply={"m":10} -> move 10 | tok=1066p(384c)+5o 500ms
  r0:STGDSTTG r1:CXXSGSTC r2:TXGXDXGG r3:DTDXDTTG r4:TSCTCGTT r5:CGCCXSSD r6:XTXXGTTD
#111 Lv07 T02 [combat] reply={"m":3} -> move 3 | tok=1017p(384c)+5o 399ms
  r0:STGDTDSG r1:CXTDXSTC r2:TXXTGXGG r3:DTGTXTTG r4:TSDSSGTT r5:CGCTGSSD r6:XTXSGTTD
#112 Lv07 T03 [combat] reply={"m":8} -> move 8 | tok=990p(384c)+5o 494ms
  r0:STGXXSXD r1:CXTDSXSG r2:TXXDTDTC r3:DTGTCSTG r4:TSDSSGST r5:CGCTGSSD r6:XTXSGTTD
#113 Lv07 T04 [combat] reply={"m":2} -> move 2 | tok=976p(384c)+5o 566ms
  r0:STGXSSXD r1:CXTXXDSG r2:TXXDSTTC r3:DTGDTSTG r4:TSDTCXGT r5:CGCTGDSD r6:XTXSGTTD
#114 Lv07 T05 [combat] reply={"m":14} -> move 14 | tok=1031p(384c)+5o 646ms
  r0:SCTSGSXD r1:CTGXSDSG r2:TXTDSTTC r3:DTGDTSTG r4:TSDTCXGT r5:CGCTGDSD r6:XTXSGTTD
#115 Lv07 T06 [combat] reply={"m":5} -> move 5 | tok=925p(384c)+5o 469ms
  r0:SCTDXCGD r1:CTGCGDXG r2:TXTXGSSC r3:DTGDSDTG r4:TSTXCXGT r5:CGCTGDSD r6:XTXSGTTD
#116 Lv07 T07 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=981p(384c)+9o 413ms
  r0:SCTDDTGD r1:CTGCXDGG r2:TXTXGDXC r3:DTGDGSTG r4:TSTXCCGT r5:CGCTGXSD r6:XTXSGTTD
#117 Lv07 T08 [combat] reply={"m":6} -> move 6 | tok=983p(384c)+5o 475ms
  r0:SCTTSXGD r1:CTGDXTGG r2:TXTCTDXC r3:DTGXDDTG r4:TSTDDSGT r5:CGCTGCSD r6:XTXSCTTD
#118 Lv07 T09 [combat] reply={"m":2} -> move 2 | tok=865p(384c)+5o 503ms
  r0:GGSTGXGD r1:SCTDGTGG r2:CTGCTTXC r3:TXTXSDTG r4:DSGDXSGT r5:CGCTGCSD r6:XTXSCTTD
#119 Lv07 T10 [combat] reply={"m":0} -> move 0 | tok=902p(384c)+5o 501ms
  r0:TGDXGXGD r1:GGSTGTGG r2:SCTCTTXC r3:CXGXSDTG r4:DSGDXSGT r5:CGCTGCSD r6:XTXSCTTD
#120 Lv07 T11 [combat] reply={"m":0} -> move 0 | tok=973p(384c)+5o 505ms
  r0:TGGDGTGD r1:GGDXGXGG r2:SCSCXTXC r3:CXGXSDTG r4:DSGDXSGT r5:CGCTGCSD r6:XTXSCTTD
#121 Lv07 T12 [combat] reply={"m":4} -> move 4 | tok=916p(384c)+5o 390ms
  r0:STSSGCDD r1:TGDXTTGG r2:SCSCCTGC r3:CXGXSDTG r4:DSGDXSGT r5:CGCTGCSD r6:XTXSCTTD
#122 Lv07 T13 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=882p(384c)+9o 413ms
  r0:STSSGCCD r1:TGDXTTGG r2:SCSCCTSC r3:CXGXSDDT r4:DSGDXSDT r5:CGCTGCSD r6:XTXSCTTD
#123 Lv07 T14 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=957p(384c)+9o 503ms
  r0:STXXGCCD r1:TGSTGTGG r2:SSDXTTSC r3:CXGDSDDT r4:DSGSDSDT r5:CGCTGCSD r6:XTXSCTTD
#124 Lv07 T15 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=1031p(384c)+9o 504ms
  r0:STXXTXDD r1:TGSTDGCG r2:SSDXGCGC r3:CXGTGTST r4:DSGXTTDT r5:CGCTGCSD r6:XTXSCTTD
#125 Lv07 T16 [combat] reply={"m":3} -> move 3 | tok=897p(384c)+5o 466ms
  r0:STSGGXSS r1:TGSTXGGT r2:SSDXSGSD r3:CXGTDCTS r4:DSGXTXDT r5:CGCTDTSG r6:XTXSCCSD
#126 Lv07 T17 [combat] reply={"m":1} -> move 1 | tok=907p(384c)+5o 403ms
  r0:TCTSSCSS r1:STSTCDGT r2:TGDXSGCD r3:CXGTDCTS r4:DSGXTXDT r5:CGCTDTSG r6:XTXSCCSD
#127 Lv07 T18 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=813p(384c)+9o 387ms
  r0:TXXSCDSS r1:SCSGCDGT r2:TGXXSGCD r3:CXGTDCTS r4:DSDXTXDT r5:CCDTDTSG r6:XTXSCCSD
#128 Lv07 T19 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=823p(384c)+9o 408ms
  r0:TCDGCDSS r1:SXGSCDGT r2:TXXSSGCD r3:CCSTDCTS r4:DSDXTXDT r5:CCDTDTSG r6:XTXSCCSD
#129 Lv07 T20 [combat] reply={"m":2} -> move 2 | tok=913p(384c)+5o 398ms
  r0:TCDXDGSS r1:SXGXCDGT r2:TXXCCDCD r3:CCTCSGTS r4:DSDGDCDT r5:CCDXDXSG r6:XTXSCCSD
#130 Lv07 T21 [combat] reply={"m":1} -> move 1 | tok=826p(384c)+5o 533ms
  r0:TGXSDGSS r1:SCDCXDGT r2:TXGDCDCD r3:CCTCSGTS r4:DSDGDCDT r5:CCDXDXSG r6:XTXSCCSD
#131 Lv07 T22 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=832p(384c)+9o 470ms
  r0:TGSDXGSS r1:SCXGCGGT r2:TXGCDDCD r3:CCTSSGTS r4:DSDGDCDT r5:CCDXDXSG r6:XTXSCCSD
#132 Lv07 T23 [combat] reply={"m":0} -> move 0 | tok=802p(384c)+5o 462ms
  r0:TGSDSTDS r1:SCXGXXST r2:TXGCTDGC r3:CCTSXCTS r4:DSDGCCDT r5:CCDXSXSG r6:XTXSCCSD
#133 Lv07 T24 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=829p(384c)+9o 429ms
  r0:TGSSDXDS r1:SCGDSDST r2:TXGCTCGC r3:CCTSXXTS r4:DSDGCTDT r5:CCDXSDSG r6:XTXSCXSD
#134 Lv07 T25 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=831p(384c)+9o 400ms
  r0:TCDSDGDS r1:SCCSXXST r2:TXGCTCGC r3:CCTSXXTS r4:DSDGCTDT r5:CCDXSDSG r6:XTXSCXSD
#135 Lv07 T26 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=809p(384c)+9o 386ms
  r0:TTDSDGDS r1:XSCSXXST r2:TSGCTCGC r3:CXTSXXTS r4:DSDGCTDT r5:CCDXSDSG r6:XTXSCXSD
#136 Lv07 T27 [combat] reply={"m":4} -> move 4 | tok=908p(384c)+5o 370ms
  r0:TTGXXCDS r1:XSCDXXST r2:TSCDDGGC r3:CXGCDCTS r4:DSDGCTDT r5:CCDXSDSG r6:XTXSCXSD
#137 Lv07 T28 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=859p(384c)+9o 419ms
  r0:TTDCXCDS r1:XSTDXXST r2:TSXDDGGC r3:CXGGDCTS r4:DSDGCTDT r5:CCDXSDSG r6:XTXSCXSD
#138 Lv07 T29 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=846p(384c)+9o 393ms
  r0:SGDTGGDS r1:XCCGXCST r2:TSXSSGGC r3:CXGGSCTS r4:DSDGCTDT r5:CCDXSDSG r6:XTXSCXSD
#139 Lv07 T30 [combat] reply={"m":2} -> move 2 | tok=939p(384c)+5o 501ms
  r0:SDDXGGDS r1:CCDGGCST r2:TTCTXGGC r3:CGGSSCTS r4:DSDTCTDT r5:CCDXSDSG r6:XTXSCXSD
#140 Lv07 T31 [combat] reply={"m":6} -> move 6 | tok=954p(384c)+5o 411ms
  r0:SCSXGGDS r1:SDDGGCST r2:TTCTXGGC r3:CGTSSCTS r4:DSGTCTDT r5:CCDXSDSG r6:XTXSCXSD
#141 Lv07 T32 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=872p(384c)+9o 571ms
  r0:GTTCGGDS r1:GCSXGCST r2:SDDGXGGC r3:CGCSSCTS r4:DSGTCTDT r5:CCDXSDSG r6:XTXSCXSD
#142 Lv07 T33 [combat] reply={"m":0} -> move 0 | tok=828p(384c)+5o 407ms
  r0:GTTCGCXS r1:GCSXTGDT r2:SDDXXCSC r3:CGCSSCTS r4:DSGTCTDT r5:CCDXSDSG r6:XTXSCXSD
#143 Lv07 T34 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=785p(384c)+9o 486ms
  r0:GTTCGSXS r1:GCSXGSXT r2:SDDXTDDC r3:CGCSXGGS r4:DSGTCCDT r5:CCDXSDSG r6:XTXSCXSD
#144 Lv07 T34 [bounty_draft] reply={"p":1} -> pick 1 | tok=731p(384c)+5o 399ms
#145 Lv08 T01 [combat] reply={"m":0} -> move 0 | tok=907p(384c)+5o 410ms
  r0:DXTTCCXG r1:XXSDXDSG r2:CCXSSTTX r3:CTDDSSGX r4:DXDGCGGT r5:GCCTSDCT r6:DXCDTDTC
#146 Lv08 T02 [combat] reply={"m":0} -> move 0 | tok=916p(384c)+5o 408ms
  r0:XGCSTCXG r1:DXSSDCSG r2:CCDCCDTX r3:CTXDXTGX r4:DXGGCGGT r5:GCCTSDCT r6:DXCDTDTC
#147 Lv08 T03 [combat] reply={"m":0} -> move 0 | tok=936p(384c)+5o 519ms
  r0:XGTCGCXG r1:DCGCSGSG r2:CCSXTCTX r3:CTXTXTGX r4:DXGGCGGT r5:GCCTSDCT r6:DXCDTDTC
#148 Lv08 T04 [combat] reply={"m":7} -> move 7 | tok=974p(384c)+5o 458ms
  r0:DGSTDSXG r1:SDGXTCSG r2:TCGCGGTX r3:XTSCSCGX r4:DXGGCGGT r5:GCCTSDCT r6:DXCDTDTC
#149 Lv08 T05 [combat] reply={"m":1} -> move 1 | tok=937p(384c)+5o 490ms
  r0:DGSDTSST r1:SDGTDSGT r2:TCGGTCSX r3:XTSTGGTD r4:DXGXSCGT r5:GCCTSDCS r6:DXCDTDTC
#150 Lv08 T06 [combat] reply={"m":9} -> move 9 | tok=991p(384c)+5o 392ms
  r0:DGSDDSST r1:SGSDGSGT r2:TCGGSCSX r3:XTSTGGTD r4:DXGXSCGT r5:GCCTSDCS r6:DXCDTDTC
#151 Lv08 T07 [combat] reply={"m":1} -> move 1 | tok=946p(384c)+5o 420ms
  r0:DTCSGSST r1:SGSTSSGT r2:TGGDCCSX r3:XCTDXGTD r4:DXGXDCGT r5:GCCTGDCS r6:DXCDTDTC
#152 Lv08 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=865p(384c)+9o 489ms
  r0:DTCDSCST r1:SGCTGSGT r2:TGGDCCSX r3:XCTDXGTD r4:DXGXDCGT r5:GCCTGDCS r6:DXCDTDTC
#153 Lv08 T09 [combat] reply={"m":3} -> move 3 | tok=901p(384c)+5o 382ms
  r0:DSTSTDST r1:STDGSCGT r2:TGCGGSSX r3:XCCTXGTD r4:DXGXDCGT r5:GCCTGDCS r6:DXCDTDTC
#154 Lv08 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=825p(384c)+9o 441ms
  r0:DSTSTCST r1:STCGSXGT r2:TGXGGDSX r3:XCTTXDTD r4:DXDXCCGT r5:GCCTGSCS r6:DXGDTGTC
#155 Lv08 T11 [combat] reply={"m":8} -> move 8 | tok=951p(384c)+5o 456ms
  r0:DSGTTXST r1:STTSSCST r2:TGCGTXGX r3:XCXGSDSD r4:DDTTGDTT r5:GCCTGSGS r6:DXGDTGTC
#156 Lv08 T12 [combat] reply={"m":9} -> move 9 | tok=1012p(384c)+5o 455ms
  r0:DTXGSTST r1:STGSGCST r2:TGTGXDGX r3:XCCDCCSD r4:DDXDCDTT r5:GCTSTSGS r6:DXCGSDTC
#157 Lv08 T13 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=918p(384c)+9o 472ms
  r0:CDSTXDGX r1:DTCDCCGT r2:STXTSCST r3:TGTSXGGX r4:XCXGCDSD r5:GCTSTCGS r6:DXCGSSTC
#158 Lv08 T14 [combat] reply={"m":0} -> move 0 | tok=900p(384c)+5o 462ms
  r0:CDSTXDGX r1:DXCDCCGT r2:SSXTSCST r3:TDDSXGGX r4:XGXGCDSD r5:GXTSTCGS r6:DGXGSSTC
#159 Lv08 T15 [combat] reply={"m":0} -> move 0 | tok=914p(384c)+5o 400ms
  r0:CDXGTSGX r1:DXDTXDGT r2:SSCTSCST r3:TDSSXGGX r4:XGDGCDSD r5:GTXSTCGS r6:DGDGSSTC
#160 Lv08 T16 [combat] reply={"m":0} -> move 0 | tok=931p(384c)+5o 404ms
  r0:DCSSTSGX r1:CXDGTDGT r2:CDXTSCST r3:TDSSXGGX r4:XGDGCDSD r5:GTXSTCGS r6:DGDGSSTC
#161 Lv08 T17 [combat] reply={"m":0} -> move 0 | tok=884p(384c)+5o 493ms
  r0:TXTDTSGX r1:TCSGTDGT r2:CDXTSCST r3:TTSSXGGX r4:XGDGCDSD r5:GTXSTCGS r6:DGDGSSTC
#162 Lv08 T18 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=871p(384c)+9o 478ms
  r0:SXXCXSGX r1:TCTDTDGT r2:DDSGTCST r3:CTXTXGGX r4:XGDGCDSD r5:GTXSTCGS r6:DGDGSSTC
#163 Lv08 T19 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=950p(384c)+9o 506ms
  r0:STXTDXGX r1:TCTSDSGT r2:DDSGGCST r3:CTXXCGGX r4:XGDGCDSD r5:GTXSTCGS r6:DGDGSSTC
#164 Lv08 T20 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=865p(384c)+9o 471ms
  r0:SXDXCTGX r1:TCSTSXTT r2:DDSGXSDT r3:CTTXDGXX r4:XGDGDDSD r5:GTXSTCGS r6:DGDGSSTC
#165 Lv08 T21 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=858p(384c)+9o 426ms
  r0:SXDXXSGS r1:TCSTCCTX r2:DDSGSXGT r3:CTTXXSDX r4:XGDGDGXS r5:GTXSTCGS r6:DGDGSSTC
#166 Lv08 T22 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=905p(384c)+9o 398ms
  r0:SDGDDTGS r1:TCSTGSTX r2:DDGTCCGT r3:CTDGSSDX r4:XGDGDGXS r5:GTXSTCGS r6:DGDGSSTC
#167 Lv08 T23 [combat] reply={"m":3} -> move 3 | tok=940p(384c)+5o 504ms
  r0:STDCCDXX r1:TDGTDTGX r2:DSXCCDGT r3:CTTSDSDX r4:XGGDSSXS r5:GTXTDGGS r6:DGDTTCTC
#168 Lv08 T24 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=965p(384c)+9o 436ms
  r0:STDCCDDC r1:TDGTDTGS r2:DSXCCDGS r3:CTTSDSDT r4:XGGDSSXS r5:GTXTDGGS r6:DGDTTCTC
#169 Lv08 T25 [combat] reply={"m":1} -> move 1 | tok=933p(384c)+5o 450ms
  r0:STDCTTGC r1:TDGCTGGS r2:DSXTSCSS r3:CTTCGTXT r4:XGGDCSXS r5:GTXTCGGS r6:DGDTTCTC
#170 Lv08 T26 [combat] reply={"m":9} -> move 9 | tok=946p(384c)+5o 397ms
  r0:SGDCTTGC r1:SDGCTGGS r2:TTGTSCSS r3:CSXDGTXT r4:XGGDCSXS r5:GTXTCGGS r6:DGDTTCTC
#171 Lv08 T27 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=978p(384c)+9o 438ms
  r0:XTCGXGGC r1:SDSTCTGS r2:SDXGXCSS r3:CSSDTTXT r4:XGXDTSXS r5:GTDTSGGS r6:DGDTGTTC
#172 Lv08 T28 [combat] reply={"m":1} -> move 1 | tok=923p(384c)+5o 447ms
  r0:XTCXSSDC r1:SDGTCTGS r2:SDCGXCSS r3:CSCDTTXT r4:XGSXTSXS r5:GTXTSGGS r6:DGSTGTTC
#173 Lv08 T29 [combat] reply={"m":1} -> move 1 | tok=897p(384c)+5o 419ms
  r0:XTCXSSDG r1:SCGTCTGG r2:SXCGXCST r3:CTCDTTXC r4:XDSXTSXS r5:TDXTSGGT r6:DSSTGTTC
#174 Lv08 T30 [combat] reply={"m":2} -> move 2 | tok=889p(384c)+5o 483ms
  r0:XTGXSSDG r1:SGDTCTGG r2:SXCGXCST r3:CTDDTTXC r4:XDSXTSXS r5:TDXTSGGT r6:DSSTGTTC
#175 Lv08 T31 [combat] reply={"m":4} -> move 4 | tok=960p(384c)+5o 514ms
  r0:XTDTCSCG r1:SGGCCTDG r2:SXDGXSGT r3:CTCCSTSC r4:XDDSCCXS r5:TDSXXSXT r6:DSSDSTTC
#176 Lv08 T32 [combat] reply={"m":6} -> move 6 | tok=1052p(384c)+5o 576ms
  r0:XTDXXDCG r1:SGCCDGDG r2:SXDDXSGT r3:CTGCTTSC r4:XDDTCSXS r5:TDDGXTST r6:DSSDSTTC
#177 Lv08 T33 [combat] reply={"m":4} -> move 4 | tok=948p(384c)+5o 399ms
  r0:XTGDDCCG r1:SGDXXSDG r2:SXCCXTGT r3:CTGCTDTC r4:XDDTCGXS r5:TDDGXTST r6:DSSDSTTC
#178 Lv08 T34 [combat] reply={"m":0} -> move 0 | tok=950p(384c)+5o 384ms
  r0:XSGGDCCG r1:SDDCXSDG r2:SGCSXTGT r3:CTGDTDTC r4:XGDXTGXS r5:TXDGXTST r6:STSDSTTC
#179 Lv08 T35 [combat] reply={"m":7} -> move 7 | tok=940p(384c)+5o 401ms
  r0:CXSGDCCG r1:XDCCXSDG r2:DGTSXTGT r3:CTGGTDTC r4:XGDXTGXS r5:TXCGXTST r6:STSDSTTC
#180 Lv08 T36 [combat] reply={"m":1} -> move 1 | tok=1002p(384c)+5o 502ms
  r0:CXSGTDCG r1:XDCCGCDG r2:DGTSCTGT r3:CTGGTCTC r4:XGDXGSXS r5:TXCGXTST r6:STSDSDTC
#181 Lv08 T37 [combat] reply={"m":0} -> move 0 | tok=1035p(384c)+5o 502ms
  r0:CXTTDDCG r1:XDSGTDDG r2:DGTSGTGT r3:CTGGTCTC r4:XGDXGSXS r5:TXCGXTST r6:STSDSDTC
#182 Lv08 T38 [combat] reply={"m":0} -> move 0 | tok=923p(384c)+5o 412ms
  r0:CCXDTGSG r1:XXTSSDCG r2:DDSGGTGT r3:CTTSTCTC r4:XGDXGSXS r5:TXCGXTST r6:STSDSDTC
#183 Lv08 T39 [combat] reply={"m":6} -> move 6 | tok=896p(384c)+5o 484ms
  r0:DCGDTGSG r1:SCGSSDCG r2:DDXGGTGT r3:CTSSTCTC r4:XGDXGSXS r5:TXCGXTST r6:STSDSDTC
#184 Lv08 T40 [combat] reply={"m":6} -> move 6 | tok=907p(384c)+5o 381ms
  r0:DTXSGGSX r1:SCSCDGCX r2:DDSDDXSG r3:CTXSTDCG r4:XGDXGCGC r5:TXCGXTXT r6:STSDSDTC
#185 Lv08 T41 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=892p(384c)+9o 525ms
  r0:DTXXSSCG r1:SCSSGDSX r2:DDSCDTCX r3:CTXSTXSG r4:XGDXGDGG r5:TXCGXTXT r6:STSDSDTC
#186 Lv08 T42 [combat] reply={"m":4} -> move 4 | tok=906p(384c)+5o 370ms
  r0:DGDGTGCC r1:SCXXGSXG r2:DDSCGCCX r3:CTXSDDSX r4:XGDXTTCG r5:TXCGDTST r6:STSDSDTC
#187 Lv08 T43 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=898p(384c)+9o 410ms
  r0:DGDXSDXC r1:SCXGSSCG r2:DDSXTGXX r3:CTXGGSSX r4:XGDSDDCG r5:TXCXTTST r6:STSGSTTC
#188 Lv08 T44 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=842p(384c)+9o 506ms
  r0:DGDXCTTG r1:SCXGSDXC r2:DDSXSSCG r3:CTXGTGXX r4:XGDSGSSX r5:TXCXDDCG r6:STSGSTSC
#189 Lv08 T45 [combat] reply={"m":0} -> move 0 | tok=916p(384c)+5o 462ms
  r0:DGTCTXTG r1:SCCXCTXC r2:DXTGSDCG r3:CTGGTGXX r4:XGTSGSSX r5:TXCXDDCG r6:STSGSTSC
#190 Lv08 T45 [bounty_draft] reply={"p":0} -> pick 0 | tok=723p(384c)+5o 434ms
#191 Lv09 T01 [combat] reply={"m":2} -> move 2 | tok=894p(384c)+5o 482ms
  r0:XCSCGSGD r1:STXDTGCX r2:TDXSTDDS r3:CGCXDTTX r4:XTGSCGGC r5:CXSCTSGD r6:CTGGCXSX
#192 Lv09 T02 [combat] reply={"m":8} -> move 8 | tok=986p(384c)+5o 500ms
  r0:CCSCGSGD r1:GTTDTGCX r2:GDXSTDDS r3:XGSCDTTX r4:STGSCGGC r5:TXSCTSGD r6:XTGGCXSX
#193 Lv09 T03 [combat] reply={"m":1} -> move 1 | tok=889p(384c)+5o 494ms
  r0:TXDCDTGD r1:CCXCTSCX r2:GCSXGGDS r3:XGXGTDTX r4:STSCDTGC r5:TXGDTGGD r6:XTGGCXSX
#194 Lv09 T04 [combat] reply={"m":1} -> move 1 | tok=853p(384c)+5o 381ms
  r0:STGGDTGD r1:TXGCTSCX r2:GCXSGGDS r3:XGDGTDTX r4:STSCDTGC r5:TXGDTGGD r6:XTGGCXSX
#195 Lv09 T05 [combat] reply={"m":0} -> move 0 | tok=905p(384c)+5o 489ms
  r0:STDCDSSG r1:TXGCGXCD r2:GCGXSTDD r3:XGXGTGXS r4:STDCTDCC r5:TXGDXGTD r6:XTGGCXSX
#196 Lv09 T06 [combat] reply={"m":0} -> move 0 | tok=924p(384c)+5o 475ms
  r0:SDCTDSSG r1:SCGCGXCD r2:TTDCSTDD r3:XCGGTGXS r4:STDCTDCC r5:TXGDXGTD r6:XTGGCXSX
#197 Lv09 T07 [combat] reply={"m":6} -> move 6 | tok=947p(384c)+5o 439ms
  r0:SDTTGSSG r1:SCTXDXCD r2:TTDDSTDD r3:XCGDTGXS r4:STDCTDCC r5:TXGTXGTD r6:XTGGCXSX
#198 Lv09 T08 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=904p(384c)+9o 408ms
  r0:SCDXXSSG r1:SDXGCXCD r2:TCSCCTDD r3:XTGGDGXS r4:SCSTSDCC r5:TXCXXGTD r6:XTDGCXSX
#199 Lv09 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=869p(384c)+9o 399ms
  r0:SCDXSDSG r1:SDTGTSCD r2:TSDSTTDD r3:XTXGCGXS r4:SCGGDDCC r5:TCSTSGTD r6:XTDGCXSX
#200 Lv09 T10 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=951p(384c)+9o 492ms
  r0:STDSCTSG r1:SCTGTDCD r2:TTXDTTDD r3:XTXXCGXS r4:SCGXDDCC r5:TCSTSGTD r6:XTDGCXSX
#201 Lv09 T11 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=936p(384c)+9o 412ms
  r0:SXDSCTSG r1:SGCGTDCD r2:TSXDTTDD r3:XDXXCGXS r4:STGXDDCC r5:TDSTSGTD r6:XTDGCXSX
#202 Lv09 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=847p(384c)+9o 485ms
  r0:SXSXCTDX r1:SGSDXSSG r2:TSDGTTCD r3:XDXSCGXS r4:STGGDDCC r5:TDSTSGTD r6:XTDGCXSX
#203 Lv09 T13 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=1000p(384c)+9o 393ms
  r0:SCXXCTDX r1:XXGDXSSG r2:TXDGTTCD r3:XTXSCGXS r4:SXGGDDCC r5:DGSTSGTD r6:XDDGCXSX
#204 Lv09 T14 [combat] reply={"m":0} -> move 0 | tok=818p(384c)+5o 487ms
  r0:STCXCTDX r1:STXDXSSG r2:XCGGTTCD r3:TCDSCGXS r4:STGGDDCC r5:DGSTSGTD r6:XDDGCXSX
#205 Lv09 T15 [combat] reply={"m":0} -> move 0 | tok=812p(384c)+5o 392ms
  r0:SDGSXTDX r1:SXTDCSSG r2:XSGGTTCD r3:TTDSCGXS r4:STGGDDCC r5:DGSTSGTD r6:XDDGCXSX
#206 Lv09 T16 [combat] reply={"m":4} -> move 4 | tok=850p(384c)+5o 418ms
  r0:GSGSXTDX r1:SGTDCSSG r2:XXGGTTCD r3:TDDSCGXS r4:SXGGDDCC r5:DGSTSGTD r6:XDDGCXSX
#207 Lv09 T17 [combat] reply={"m":0} -> move 0 | tok=934p(384c)+5o 361ms
  r0:TGCSCCDX r1:DTDSXTSG r2:GSXDCSCD r3:SGGSCGXS r4:TDDGDDCC r5:SXGTSGTD r6:XGSGCXSX
#208 Lv09 T18 [combat] reply={"m":5} -> move 5 | tok=949p(384c)+5o 427ms
  r0:TGDTTCDX r1:DTSTDCSG r2:GSTSXTCD r3:SGSDCSXS r4:TDDSCGCC r5:SXXTSGTD r6:XGSGCXSX
#209 Lv09 T19 [combat] reply={"m":7} -> move 7 | tok=904p(384c)+5o 392ms
  r0:TGXTTGDX r1:TGDTDGSG r2:DTSSXTTD r3:GSTDCSXS r4:SGSSCGCC r5:TDDTSGTD r6:SGSGCXSX
#210 Lv09 T20 [combat] reply={"m":5} -> move 5 | tok=975p(384c)+5o 505ms
  r0:DTSGCTXX r1:TGGXTSDG r2:TGGDGGSD r3:DTSGXSXS r4:GGTTDGCC r5:TDDTXGTD r6:SGSGSXSX
#211 Lv09 T21 [combat] reply={"m":0} -> move 0 | tok=891p(384c)+5o 480ms
  r0:DXXGSSGX r1:TTSGCTDG r2:TGGXTSSD r3:DTSDXSXS r4:GGTTDGCC r5:TDDTXGTD r6:SGSGSXSX
#212 Lv09 T22 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=875p(384c)+9o 521ms
  r0:DXGCSXGX r1:TXXGCGDG r2:TTSXTDSD r3:DTSDXTXS r4:GGTTDGCC r5:TDDTXGTD r6:SGSGSXSX
#213 Lv09 T23 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=831p(384c)+9o 483ms
  r0:CXGSSXGX r1:DXGCCGDG r2:STSGTDSD r3:DDSDXTXS r4:GGTTDGCC r5:TDDTXGTD r6:SGSGSXSX
#214 Lv09 T24 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=883p(384c)+9o 600ms
  r0:CXDXSGDT r1:DXCSSXGX r2:STDSTGSG r3:DDSDXTXS r4:GGTTDGCC r5:TDDTXGTD r6:SGSGSXSX
#215 Lv09 T25 [combat] reply={"m":2} -> move 2 | tok=914p(384c)+5o 404ms
  r0:GSGSSGDT r1:CXDXSXGX r2:DXCSTGSG r3:STSSXTXS r4:GGTTDGCC r5:TDDTXGTD r6:SGSGSXSX
#216 Lv09 T26 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=855p(384c)+9o 392ms
  r0:GSGTSGDT r1:CXDGXXGX r2:DXCSTGSG r3:STSDXTXS r4:GGTTDGCC r5:TDDTXGTD r6:SGSGSXSX
#217 Lv09 T27 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=811p(384c)+9o 395ms
  r0:GSGTSSTG r1:CXDGSCCT r2:DXCSTGSG r3:STSDXTXS r4:GGTTDGCC r5:TDDTXGTD r6:SGSGSXSX
#218 Lv09 T28 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=826p(384c)+9o 425ms
  r0:GSGCGXSG r1:CXDGSSTT r2:DXCTSCCS r3:STSDXTXS r4:GGTTDGCC r5:TDDTXGTD r6:SGSGSXSX
#219 Lv09 T29 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=811p(384c)+9o 467ms
  r0:GSCSXXGG r1:CSGCGXTT r2:DXDGSCCS r3:SXCTXTXS r4:GGSDDGCC r5:TDDTXGTD r6:SGSGSXSX
#220 Lv09 T30 [combat] reply={"m":2} -> move 2 | tok=978p(384c)+5o 394ms
  r0:GSDCDDXG r1:CSCGSXGT r2:DXDCXXTS r3:SXCTXTXS r4:GGSDDGCC r5:TDDTXGTD r6:SGSGSXSX
#221 Lv09 T31 [combat] reply={"m":4} -> move 4 | tok=992p(384c)+5o 548ms
  r0:GSTSXSXG r1:CSGDSXGT r2:DXDGXXTS r3:SXCTXTXS r4:GGSDDGCC r5:TDDTXGTD r6:SGSGSXSX
#222 Lv09 T32 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=814p(384c)+9o 461ms
  r0:GSTSTSXG r1:CSGDCSGT r2:DXDGXXTS r3:SXCTSTXS r4:GGSDDGCC r5:TDDTXGTD r6:SGSGSXSX
#223 Lv09 T32 [bounty_draft] reply={"p":1} -> pick 1 | tok=724p(384c)+5o 478ms
#224 Lv10 T01 [combat] reply={"m":10} -> move 10 | tok=1034p(384c)+5o 383ms
  r0:XCGCCGSC r1:CDGDCXXD r2:XTTDGCTS r3:SXXGTCXX r4:DTSDSXXS r5:CDXCTTDX r6:TGCDCCGS
#225 Lv10 T02 [combat] reply={"m":2} -> move 2 | tok=1020p(384c)+5o 407ms
  r0:XCDXXSSC r1:CDGCCGXD r2:XTGDCXTS r3:SXTDGCXX r4:DTXGTCXS r5:CDSDSXDX r6:TGXDTTGS
#226 Lv10 T03 [combat] reply={"m":0} -> move 0 | tok=908p(384c)+5o 434ms
  r0:XCDXXSCC r1:CDGCCGDD r2:XTGDCTTS r3:SXTDGCCX r4:DTXGTCSS r5:CDSDSXDX r6:TGXDTTGS
#227 Lv10 T04 [combat] reply={"m":2} -> move 2 | tok=896p(384c)+5o 460ms
  r0:XCDCDTCC r1:CDGXXGDD r2:XTGDTGTS r3:SXTDGSCX r4:DTXGTGSS r5:CDSDSXDX r6:TGXDTTGS
#228 Lv10 T05 [combat] reply={"m":0} -> move 0 | tok=916p(384c)+5o 407ms
  r0:XCDCDTCC r1:CDGXXTDD r2:XTGDTDTS r3:SXTDSSCX r4:DTXGTTSS r5:CDSDSXDX r6:TGXDTTGS
#229 Lv10 T06 [combat] reply={"m":1,"t":0} -> tmove 0 1 | tok=976p(384c)+9o 398ms
  r0:XCDCXCXD r1:CDGXDXCC r2:XTGDXTTS r3:SXTDSSDX r4:DTXGTTSS r5:CDSDSXDX r6:TGXDTTGS
#230 Lv10 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=883p(384c)+9o 478ms
  r0:XCDTCSTS r1:CDTCDXSG r2:XTDSCDGD r3:SXGTSDDX r4:DTXCXTSS r5:CDSGSXDX r6:TGXDTTGS
#231 Lv10 T08 [combat] reply={"m":3} -> move 3 | tok=884p(384c)+5o 404ms
  r0:XCDTDSTS r1:CDGTXXSG r2:XTTSGDGD r3:SXGTSDDX r4:DTXCXTSS r5:CDSGSXDX r6:TGXDTTGS
#232 Lv10 T09 [combat] reply={"m":2,"t":0} -> tmove 0 2 | tok=880p(384c)+9o 417ms
  r0:XSTTDSTS r1:CCDGXXSG r2:XDGXGDGD r3:SXGSSDDX r4:DTXCXTSS r5:CDSGSXDX r6:TGXDTTGS
#233 Lv10 T10 [combat] reply={"m":2,"t":0} -> tmove 0 2 | tok=919p(384c)+9o 462ms
  r0:XSCTSSXT r1:STCCXGCS r2:CTSGDXTT r3:TSGDXTDX r4:TGTDSGGD r5:CSCSTDGG r6:GGSTGCTT
#234 Lv10 T11 [combat] reply={"m":9} -> move 9 | tok=938p(384c)+5o 506ms
  r0:XSXSCTDC r1:STTXSTXT r2:CTSTDSCS r3:TSGDXDTT r4:TGTDXTDX r5:CSCSTDGD r6:GGSTGCTT
#235 Lv10 T12 [combat] reply={"m":4} -> move 4 | tok=910p(384c)+5o 536ms
  r0:DSCSCXXC r1:TGCDTCDT r2:DSGCXGDS r3:XTDTSSTT r4:TSDDSTDX r5:CGGSXDGD r6:GGCXGCTT
#236 Lv10 T13 [combat] reply={"m":0,"t":0} -> tmove 0 0 | tok=904p(384c)+9o 449ms
  r0:STDSCDXD r1:DSCDTXXC r2:TGCCXCDT r3:DSGTSGDS r4:XTDDSSTT r5:TSDSXTGX r6:CGCXGCTT
#237 Lv10 T14 [combat] reply={"m":0} -> move 0 | tok=970p(384c)+5o 406ms
  r0:STTDTGGD r1:DSDSDSXC r2:TGCSXDDT r3:DSGDTTDS r4:XTDTSGTT r5:TSDDXTGX r6:CGCXGCTT
#238 Lv10 T15 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=1015p(384c)+9o 405ms
  r0:STSTSGGD r1:DSDSCSXC r2:TGCSGXDT r3:DSGDTTDS r4:XTDTSGTT r5:TSDDXTGX r6:CGCXGCTT
#239 Lv10 T16 [combat] reply={"m":1} -> move 1 | tok=866p(384c)+5o 489ms
  r0:SGGSDXGD r1:DXSTSGXC r2:TTCXCSDT r3:DGXTGXDS r4:XTDGSGTT r5:TSCDXTGX r6:CGCXGCTT
#240 Lv10 T17 [combat] reply={"m":2} -> move 2 | tok=897p(384c)+5o 485ms
  r0:SGDDTSGD r1:DXGXDXXC r2:TTCTDGDT r3:DGXXCSDS r4:XTDTSXTT r5:TSCDXTGX r6:CGCXGCTT
#241 Lv10 T18 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=865p(384c)+9o 434ms
  r0:SGDDCXXD r1:DXGDTXSC r2:TTCTDCDT r3:DGXXCSDS r4:XTDTSXTT r5:TSCDXTGX r6:CGCXGCTT
#242 Lv10 T19 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=955p(384c)+9o 462ms
  r0:TSXSXGXD r1:SGDCCXSC r2:DSSDTXDT r3:DTGXDSDS r4:XTDTSXTT r5:TSCDXTGX r6:CGCXGCTT
#243 Lv10 T20 [combat] reply={"m":0} -> move 0 | tok=833p(384c)+5o 498ms
  r0:TSXSTDGX r1:SGDCCSSD r2:DSSDTSSC r3:DTGXDTDT r4:XTDTSGDS r5:TSCDXSGX r6:CGCXGCTT
#244 Lv10 T21 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=807p(384c)+9o 509ms
  r0:TDXSTDGX r1:GSDCCSSD r2:DGSDTSSC r3:DCGXDTDT r4:XGDTSGDS r5:SXCDXSGX r6:CGCXGCTT
#245 Lv10 T22 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=848p(384c)+9o 458ms
  r0:DTXSTDGX r1:TDSCCSSD r2:GSCDTSSC r3:DGGXDTDT r4:XSXTSGDS r5:SXDDXSGX r6:CGSXGCTT
#246 Lv10 T23 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=835p(384c)+9o 404ms
  r0:XTXSTDGX r1:CDTCCSSD r2:DTXDTSSC r3:TDSXDTDT r4:GSCTSGDS r5:DGGDXSGX r6:CGDXGCTT
#247 Lv10 T24 [combat] reply={"m":1} -> move 1 | tok=877p(384c)+5o 382ms
  r0:CSCSTDGX r1:XCXTCSSD r2:DSCDTSSC r3:TTDXDTDT r4:SDCTSGDS r5:DTGDXSGX r6:CDDXGCTT
#248 Lv10 T25 [combat] reply={"m":0} -> move 0 | tok=957p(384c)+5o 509ms
  r0:SDDTXDGX r1:CSXSTSSD r2:XXGTCSSC r3:DSGXTTDT r4:SDCTSGDS r5:DTGDXSGX r6:CDDXGCTT
#249 Lv10 T26 [combat] reply={"m":1} -> move 1 | tok=905p(384c)+5o 411ms
  r0:TGXTXDGX r1:SSDSTSSD r2:XCGTCSSC r3:XTGXTTDT r4:SDCTSGDS r5:CTGDXSGX r6:CDDXGCTT
#250 Lv10 T27 [combat] reply={"m":2} -> move 2 | tok=859p(384c)+5o 440ms
  r0:TGGXTDSX r1:SSDSXDGD r2:XCGDCSSC r3:XTGGTTDT r4:SDCTSGDS r5:CTGDXSGX r6:CDDXGCTT
```

</details>
