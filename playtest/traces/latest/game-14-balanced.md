# Game 14 · DEPUTY (Balanced) — DEFEAT @ LV 15

- **Agent:** `DEPUTY` (Balanced persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 15** (`defeat`, Level `15/15`, Stage `3`)
- **Final Hero:** LV `15` | HP `0/270` | SHD `0` | ATK `44` | Mult `1.75x`
- **Final Powers (3/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] DUST CLOAK` (T1 cactus, 6g) · `[2] DESPERADO` (T3 star, 15g)
- **Bounties Picked (12):** `saloon_tonic`, `iron_sights`, `saloon_tonic`, `bandolier_charge`, `bandolier_charge`, `bandolier_charge`, `iron_sights`, `iron_sights`, `bandolier_charge`, `bandolier_charge`, `iron_sights`, `saloon_tonic`
- **Combat Telemetry:** `283` swaps | `73` extra turns | `4627` dmg dealt | `1657` dmg taken
- **LLM Usage & Timing:** `297` decisions (`0` fallbacks) | Prompt `256,963` tok (Cached `114,560` tok, `44.6%`) | Completion `2,325` tok | Total `259,288` tok | `138.32s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 2` — (2,3-3,3) 5T +TURN | +1 EXTRA TURN |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 2` — (2,5-3,5) 3X ~18dmg | Dealt 18 dmg; Took 10 dmg |
| 3 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 2` — (2,3-2,4) 3X ~18dmg | Dealt 18 dmg |
| 4 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 32/68hp | `move 5` — (3,5-3,6) 3C | (3,5-3,6) 3C |
| 5 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 32/68hp | `tmove 0 0` — (0,6-0,7) 3C | (0,6-0,7) 3C |
| 6 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 32/68hp | `tmove 0 0` — (0,6-0,7) 3G +3gold | (0,6-0,7) 3G +3gold |
| 7 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 32/68hp | `tmove 0 7` — (5,6-6,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; Took 10 dmg |
| 8 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/68hp | `tmove 0 3` — (4,2-4,3) 3S | (4,2-4,3) 3S |
| 9 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/68hp | `tmove 0 0` — (1,2-1,3) 3T | (1,2-1,3) 3T |
| 10 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/68hp | `tmove 0 8` — (6,1-6,2) 3D | (6,1-6,2) 3D |
| 11 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/68hp | `tmove 0 1` — (2,2-3,2) 3S | Took 19 dmg |
| 12 | 1 | `combat` | 141/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/68hp | `tmove 0 0` — (1,0-1,1) 3S | (1,0-1,1) 3S |
| 13 | 1 | `combat` | 141/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/68hp | `tmove 0 5` — (2,3-2,4) 3D+4G +TURN +4gold | +1 EXTRA TURN |
| 14 | 1 | `combat` | 141/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 2/68hp | `move 4` — (1,4-2,4) 3X ~18dmg | Dealt 2 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 15 | 1 | `bounty_draft` | 141/180hp 18atk · [0]SNAP SHOT(T1 4/6) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 2 (HP 141->210) |
| 16 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 9` — (5,2-5,3) 3D+4T +TURN | +1 EXTRA TURN |
| 17 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 5` — (5,0-5,1) 4D +TURN | +1 EXTRA TURN |
| 18 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 8` — (5,6-5,7) 4C +TURN | +1 EXTRA TURN |
| 19 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 9` — (5,5-6,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 20 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 87/87hp | `move 2` — (0,6-1,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; Took 11 dmg |
| 21 | 2 | `combat` | 199/210hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 57/87hp | `move 0` — (1,6-1,7) 3S | (1,6-1,7) 3S |
| 22 | 2 | `combat` | 199/210hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 57/87hp | `tmove 0 0` — (1,2-1,3) 3X ~18dmg | Dealt 18 dmg; Took 11 dmg |
| 23 | 2 | `combat` | 188/210hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 39/87hp | `move 2` — (1,2-2,2) 4S +TURN | Dealt 31 dmg; +1 EXTRA TURN |
| 24 | 2 | `combat` | 188/210hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 8/87hp | `move 6` — (4,2-5,2) 4S +TURN | +1 EXTRA TURN |
| 25 | 2 | `combat` | 188/210hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 8/87hp | `tmove 0 0` — (1,3-1,4) 3C | (1,3-1,4) 3C |
| 26 | 2 | `combat` | 188/210hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 8/87hp | `move 6` — (3,3-4,3) 5T +TURN | +1 EXTRA TURN |
| 27 | 2 | `combat` | 188/210hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 8/87hp | `move 1` — (0,3-1,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 28 | 2 | `combat` | 188/210hp 18atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 8/87hp | `tmove 0 3` — (3,1-4,1) 3X ~18dmg | Dealt 8 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 29 | 2 | `bounty_draft` | 188/210hp 18atk · [0]SNAP SHOT(T1 5/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 3 (HP 188->210) |
| 30 | 3 | `combat` | 210/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,6-0,7) 3C | Dealt 31 dmg |
| 31 | 3 | `combat` | 210/210hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 46/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (1,5-2,5) 3D | Took 11 dmg |
| 32 | 3 | `combat` | 199/210hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 46/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (1,5-1,6) 3T | (1,5-1,6) 3T |
| 33 | 3 | `combat` | 199/210hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 46/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (1,5-2,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 36 dmg |
| 34 | 3 | `combat` | 199/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 10/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 4` — (4,4-4,5) 4D +TURN | +1 EXTRA TURN |
| 35 | 3 | `combat` | 199/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 10/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 1` — (0,3-1,3) 3X ~22dmg | Dealt 10 dmg; KO'd DUST DRIFTER |
| 36 | 3 | `combat` | 199/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (1,7-2,7) 3S | (1,7-2,7) 3S |
| 37 | 3 | `combat` | 199/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (0,3-0,4) 3C | (0,3-0,4) 3C |
| 38 | 3 | `combat` | 199/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (1,3-2,3) 3G+3S +3gold | Took 11 dmg |
| 39 | 3 | `combat` | 188/210hp 22atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (0,2-1,2) 5C +TURN | +1 EXTRA TURN |
| 40 | 3 | `combat` | 188/210hp 22atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (1,2-1,3) 3D | Took 11 dmg |
| 41 | 3 | `combat` | 177/210hp 22atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 77/77hp | `move 6` — (4,6-4,7) 3G+3T FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 36 dmg |
| 42 | 3 | `combat` | 177/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 41/77hp | `move 2` — (0,4-1,4) 4S +TURN | +1 EXTRA TURN |
| 43 | 3 | `combat` | 177/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 41/77hp | `tmove 1 7` — (5,3-6,3) 3S | Took 15 dmg |
| 44 | 3 | `combat` | 162/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 41/77hp | `tmove 1 3` — (1,2-1,3) 3X ~22dmg | Dealt 22 dmg |
| 45 | 3 | `combat` | 162/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 19/77hp | `tmove 1 0` — (0,2-0,3) 3T | (0,2-0,3) 3T |
| 46 | 3 | `combat` | 162/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 19/77hp | `tmove 1 0` — (1,2-1,3) 3S | (1,2-1,3) 3S |
| 47 | 3 | `combat` | 162/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 19/77hp | `tmove 1 3` — (2,2-3,2) 3X ~22dmg | Dealt 19 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 48 | 3 | `bounty_draft` | 162/210hp 22atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 4 (HP 162->240) |
| 49 | 4 | `combat` | 240/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 6` — (3,3-3,4) 4T +TURN | +1 EXTRA TURN |
| 50 | 4 | `combat` | 240/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,3-0,4) 3X ~22dmg | Dealt 22 dmg; Took 12 dmg |
| 51 | 4 | `combat` | 228/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 76/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 4` — (4,2-4,3) 3X ~22dmg | Dealt 22 dmg |
| 52 | 4 | `combat` | 228/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 54/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,4-1,4) 3S | (0,4-1,4) 3S |
| 53 | 4 | `combat` | 228/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 54/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 2` — (1,5-1,6) 4D +TURN | +1 EXTRA TURN |
| 54 | 4 | `combat` | 228/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 54/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 2` — (1,7-2,7) 3T | Took 12 dmg |
| 55 | 4 | `combat` | 216/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 54/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 5` — (5,5-5,6) 3T | (5,5-5,6) 3T |
| 56 | 4 | `combat` | 216/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 54/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 2` — (2,3-3,3) 3X ~22dmg | Dealt 48 dmg; Took 14 dmg |
| 57 | 4 | `combat` | 202/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 6/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,2-0,3) 3S | (0,2-0,3) 3S |
| 58 | 4 | `combat` | 202/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 6/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,2-0,3) 3D | Took 14 dmg |
| 59 | 4 | `combat` | 188/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 6/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,1-1,1) 3S | Took 12 dmg |
| 60 | 4 | `combat` | 176/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 6/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,5-1,5) 3S | (0,5-1,5) 3S |
| 61 | 4 | `combat` | 176/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 6/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 7` — (4,0-4,1) 4G +TURN +4gold | Cast SNAP SHOT; Dealt 6 dmg; KO'd CATTLE RUSTLER; +1 EXTRA TURN |
| 62 | 4 | `combat` | 176/240hp 22atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 2` — (1,3-2,3) 3D | Took 11 dmg |
| 63 | 4 | `combat` | 165/240hp 22atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 81/81hp | `move 1` — (3,0-4,0) 3X ~22dmg | Dealt 22 dmg |
| 64 | 4 | `combat` | 165/240hp 22atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 59/81hp | `tmove 1 10` — (4,5-4,6) 3X ~22dmg | Dealt 22 dmg; +1 EXTRA TURN |
| 65 | 4 | `combat` | 165/240hp 22atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 37/81hp | `tmove 1 1` — (2,5-2,6) 3X ~22dmg | Dealt 22 dmg |
| 66 | 4 | `combat` | 165/240hp 22atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 15/81hp | `tmove 1 10` — (4,4-5,4) 3S+3C | (4,4-5,4) 3S+3C |
| 67 | 4 | `combat` | 165/240hp 22atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 15/81hp | `tmove 1 0` — (1,5-2,5) 3S | Took 11 dmg |
| 68 | 4 | `combat` | 154/240hp 22atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 15/81hp | `move 7` — (4,6-4,7) 4G +TURN +4gold | +1 EXTRA TURN |
| 69 | 4 | `combat` | 154/240hp 22atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 15/81hp | `tmove 1 2` — (1,5-2,5) 4S +TURN | +1 EXTRA TURN |
| 70 | 4 | `combat` | 154/240hp 22atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 15/81hp | `tmove 1 0` — (2,2-3,2) 3S | Took 11 dmg |
| 71 | 4 | `combat` | 143/240hp 22atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 15/81hp | `move 5` — (3,5-4,5) 4T +TURN | +1 EXTRA TURN |
| 72 | 4 | `combat` | 143/240hp 22atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 15/81hp | `tmove 1 0` — (0,1-1,1) 3T | (0,1-1,1) 3T |
| 73 | 4 | `combat` | 143/240hp 22atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 15/81hp | `tmove 1 0` — (4,0-4,1) 3D | (4,0-4,1) 3D |
| 74 | 4 | `combat` | 143/240hp 22atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 15/81hp | `tmove 1 1` — (1,2-2,2) 3X ~22dmg+3T | Dealt 15 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 75 | 4 | `bounty_draft` | 143/240hp 22atk · [0]SNAP SHOT(T1 5/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 5 (HP 143->203) |
| 76 | 5 | `combat` | 203/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 8` — [target 1] (2,3-3,3) 6G +TURN FIRE:SNAP_SHOT | Targeted [1] CATTLE RUSTLER; Cast SNAP SHOT; Dealt 46 dmg; +1 EXTRA TURN |
| 77 | 5 | `combat` | 203/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 57/103hp | `tmove 1 2` — (0,2-1,2) 4D +TURN | +1 EXTRA TURN |
| 78 | 5 | `combat` | 203/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 57/103hp | `tmove 1 3` — (5,5-6,5) 3X ~24dmg | Dealt 24 dmg |
| 79 | 5 | `combat` | 203/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 33/103hp | `tmove 1 0` — (1,6-2,6) 3T | (1,6-2,6) 3T |
| 80 | 5 | `combat` | 203/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 33/103hp | `tmove 1 0` — (0,1-1,1) 3C | Took 14 dmg |
| 81 | 5 | `combat` | 189/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 33/103hp | `tmove 1 0` — (0,2-1,2) 3C | Took 14 dmg |
| 82 | 5 | `combat` | 175/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 33/103hp | `tmove 1 1` — (1,0-1,1) 3T | Took 14 dmg |
| 83 | 5 | `combat` | 161/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 33/103hp | `tmove 1 1` — (3,0-4,0) 3S | (3,0-4,0) 3S |
| 84 | 5 | `combat` | 161/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 33/103hp | `tmove 1 0` — (4,6-4,7) 3G +3gold | +1 EXTRA TURN |
| 85 | 5 | `combat` | 161/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 33/103hp | `tmove 1 0` — (0,5-0,6) 3S | Dealt 33 dmg; KO'd CATTLE RUSTLER; +1 EXTRA TURN |
| 86 | 5 | `combat` | 161/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 141/141hp | `move 1` — (1,3-1,4) 3X ~24dmg | Dealt 24 dmg; +1 EXTRA TURN |
| 87 | 5 | `combat` | 161/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 117/141hp | `tmove 0 1` — (3,3-3,4) 3X ~24dmg | Dealt 24 dmg |
| 88 | 5 | `combat` | 161/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 93/141hp | `tmove 0 2` — (3,4-4,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; Took 33 dmg |
| 89 | 5 | `combat` | 128/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 47/141hp | `tmove 0 1` — (3,1-3,2) 3D | +1 EXTRA TURN |
| 90 | 5 | `combat` | 128/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 47/141hp | `move 5` — (3,3-4,3) 3X ~24dmg | Dealt 24 dmg; Took 15 dmg |
| 91 | 5 | `combat` | 113/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 23/141hp | `move 4` — (4,3-5,3) 3S+3T | Took 15 dmg |
| 92 | 5 | `combat` | 98/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 23/141hp | `tmove 0 8` — (5,6-6,6) 3S | Took 18 dmg |
| 93 | 5 | `combat` | 80/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 23/141hp | `move 2` — (2,4-2,5) 3S | Took 18 dmg |
| 94 | 5 | `combat` | 62/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 23/141hp | `tmove 0 0` — (0,3-1,3) 4D +TURN | +1 EXTRA TURN |
| 95 | 5 | `combat` | 62/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 23/141hp | `tmove 0 2` — (2,5-3,5) 3X ~24dmg | Dealt 23 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 96 | 5 | `power_draft` | 62/240hp 24atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Drafted DUST CLOAK (T1 cactus) | Drafted DUST CLOAK (T1 cactus); Started Lv 6 (HP 62->110) |
| 97 | 6 | `combat` | 110/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 1` — (0,6-1,6) 4X ~35dmg +TURN | Dealt 35 dmg; +1 EXTRA TURN |
| 98 | 6 | `combat` | 110/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 78/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 1` — (1,5-2,5) 4T +TURN | Dealt 29 dmg; +1 EXTRA TURN |
| 99 | 6 | `combat` | 110/240hp 24atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 49/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 4` — (2,1-2,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; +1 EXTRA TURN |
| 100 | 6 | `combat` | 110/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6) | [0]*DUST OUTLAW 3/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 7` — (4,6-5,6) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 33 HP |
| 101 | 6 | `combat` | 143/240hp +21shd 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [0]*DUST OUTLAW 3/113hp (7/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (0,7-1,7) 3X ~24dmg | Dealt 3 dmg; KO'd DUST OUTLAW |
| 102 | 6 | `combat` | 143/240hp +21shd 24atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST DRIFTER 90/90hp | `move 6` — (6,4-6,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; Blocked 17 dmg |
| 103 | 6 | `combat` | 143/240hp +4shd 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST DRIFTER 44/90hp | `tmove 1 2` — (2,3-3,3) 3G +3gold | (2,3-3,3) 3G +3gold |
| 104 | 6 | `combat` | 143/240hp +4shd 24atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST DRIFTER 44/90hp | `tmove 1 4` — (5,2-5,3) 3X ~24dmg+3C +3cactus | Dealt 24 dmg |
| 105 | 6 | `combat` | 143/240hp +4shd 24atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 5/6) | [1]*DUST DRIFTER 20/90hp | `tmove 1 3` — (2,4-3,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 33 HP |
| 106 | 6 | `combat` | 176/240hp +25shd 24atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST DRIFTER 20/90hp | `move 5` — (2,5-3,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 20 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 107 | 6 | `bounty_draft` | 176/240hp +25shd 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 7 (HP 176->236) |
| 108 | 7 | `combat` | 236/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 8` — (3,7-4,7) 3X ~26dmg | Dealt 26 dmg; Took 15 dmg |
| 109 | 7 | `combat` | 221/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 102/128hp (4/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 8` — (2,4-2,5) 3S+3C +3cactus | (2,4-2,5) 3S+3C +3cactus |
| 110 | 7 | `combat` | 221/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 102/128hp (4/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 0` — (0,2-1,2) 3X ~26dmg | Dealt 26 dmg |
| 111 | 7 | `combat` | 221/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 76/128hp (7/8) · [1]DUST OUTLAW 118/118hp (3/9) | `move 10` — (5,4-5,5) 5G +TURN +5gold | +1 EXTRA TURN |
| 112 | 7 | `combat` | 221/240hp 26atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 76/128hp (7/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 0` — (1,0-2,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; Took 15 dmg |
| 113 | 7 | `combat` | 206/240hp 26atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 20/128hp (7/8) · [1]DUST OUTLAW 118/118hp (3/9) | `move 6` — (4,1-4,2) 4C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 34 HP; +1 EXTRA TURN |
| 114 | 7 | `combat` | 240/240hp +23shd 26atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6) | [0]*RATTLER BANDIT 20/128hp (7/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 5` — (3,3-3,4) 3S | (3,3-3,4) 3S |
| 115 | 7 | `combat` | 240/240hp +23shd 26atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6) | [0]*RATTLER BANDIT 20/128hp (7/8) · [1]DUST OUTLAW 118/118hp (6/9) | `tmove 0 2` — (3,0-3,1) 3C +3cactus | Dealt 20 dmg; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 116 | 7 | `combat` | 240/240hp +23shd 26atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST OUTLAW 118/118hp (6/9) | `tmove 1 3` — (2,4-2,5) 3S | Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 117 | 7 | `combat` | 240/240hp +3shd 26atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST OUTLAW 118/118hp (0/9) | `move 1` — (2,1-2,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK |
| 118 | 7 | `combat` | 240/240hp +26shd 26atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST OUTLAW 118/118hp (0/9) | `tmove 1 0` — (1,1-2,1) 3D | Blocked 15 dmg |
| 119 | 7 | `combat` | 240/240hp +11shd 26atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST OUTLAW 118/118hp (0/9) | `move 1` — (2,2-2,3) 4S +TURN | +1 EXTRA TURN |
| 120 | 7 | `combat` | 240/240hp +11shd 26atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST OUTLAW 118/118hp (0/9) | `tmove 1 2` — (1,4-2,4) 3D | Took 22 dmg (11 blocked) |
| 121 | 7 | `combat` | 218/240hp 26atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST OUTLAW 118/118hp (4/9) | `move 1` — (3,3-3,4) 3G +3gold | (3,3-3,4) 3G +3gold |
| 122 | 7 | `combat` | 218/240hp 26atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST OUTLAW 118/118hp (7/9) | `move 1` — (1,4-2,4) 3C +3cactus | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 35 dmg |
| 123 | 7 | `combat` | 183/240hp 26atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST OUTLAW 118/118hp (0/9) | `move 3` — (3,5-3,6) 4C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 37 HP; +1 EXTRA TURN |
| 124 | 7 | `combat` | 220/240hp +23shd 26atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST OUTLAW 118/118hp (0/9) | `move 0` — (0,3-0,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; Blocked 15 dmg |
| 125 | 7 | `combat` | 220/240hp +8shd 26atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST OUTLAW 62/118hp (0/9) | `tmove 1 4` — (4,0-4,1) 4S +TURN | +1 EXTRA TURN |
| 126 | 7 | `combat` | 220/240hp +8shd 26atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST OUTLAW 62/118hp (0/9) | `tmove 1 1` — (3,1-4,1) 3X ~26dmg | Dealt 26 dmg |
| 127 | 7 | `combat` | 220/240hp +8shd 26atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST OUTLAW 36/118hp (3/9) | `tmove 1 10` — (5,4-6,4) 3D | (5,4-6,4) 3D |
| 128 | 7 | `combat` | 220/240hp +8shd 26atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST OUTLAW 36/118hp (3/9) | `move 9` — (3,5-4,5) 4G+3T +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 36 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 129 | 7 | `bounty_draft` | 220/240hp +8shd 26atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 10/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 8 (HP 220->240) |
| 130 | 8 | `combat` | 240/240hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 10` — (4,4-5,4) 3X ~28dmg | Dealt 28 dmg; Took 17 dmg |
| 131 | 8 | `combat` | 223/240hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 112/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 5` — (3,0-3,1) 3C +3cactus | Took 17 dmg |
| 132 | 8 | `combat` | 206/240hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 112/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 0` — (0,2-1,2) 3T | Enemy cast DYNAMITE KID: TNT TOSS, DUST OUTLAW: SIX-SHOOTER; Took 99 dmg |
| 133 | 8 | `combat` | 107/240hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 112/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 3` — (2,5-3,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 42 HP; Blocked 17 dmg |
| 134 | 8 | `combat` | 149/240hp +9shd 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 112/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 4` — (2,4-2,5) 4T +TURN | +1 EXTRA TURN |
| 135 | 8 | `combat` | 149/240hp +9shd 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 112/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 4` — (3,3-3,4) 4D +TURN | +1 EXTRA TURN |
| 136 | 8 | `combat` | 149/240hp +9shd 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 112/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 1` — (1,4-1,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 137 | 8 | `combat` | 149/240hp +9shd 28atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 112/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 12` — (5,3-6,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 101 dmg; +1 EXTRA TURN |
| 138 | 8 | `combat` | 149/240hp +9shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 11/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 4` — (4,1-4,2) 3X ~28dmg | Dealt 11 dmg; KO'd DYNAMITE KID |
| 139 | 8 | `combat` | 149/240hp +9shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 124/124hp (3/9) | `tmove 1 2` — (1,5-2,5) 3X ~28dmg | Dealt 28 dmg |
| 140 | 8 | `combat` | 149/240hp +9shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 96/124hp (6/9) | `tmove 1 3` — (2,0-3,0) 3S | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 11 dmg (9 blocked) |
| 141 | 8 | `combat` | 138/240hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 96/124hp (0/9) | `move 14` — (5,4-5,5) 3T+5C +TURN +5cactus | +1 EXTRA TURN |
| 142 | 8 | `combat` | 138/240hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 5/6) | [1]*DUST OUTLAW 96/124hp (0/9) | `move 2` — (0,4-1,4) 3D+4C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 42 HP; +1 EXTRA TURN |
| 143 | 8 | `combat` | 180/240hp +26shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 96/124hp (0/9) | `tmove 1 1` — (1,3-2,3) 3G+3C +3gold FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 42 HP; Blocked 16 dmg |
| 144 | 8 | `combat` | 222/240hp +36shd 28atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 96/124hp (0/9) | `tmove 1 12` — (4,2-4,3) 3X ~28dmg+3S | Dealt 28 dmg |
| 145 | 8 | `combat` | 222/240hp +36shd 28atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 68/124hp (7/9) | `move 4` — (2,6-3,6) 3X ~28dmg | Cast SNAP SHOT; Dealt 68 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 146 | 8 | `bounty_draft` | 222/240hp +36shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 9 (HP 222->240) |
| 147 | 9 | `combat` | 240/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 10` — (5,6-6,6) 3X ~32dmg | Dealt 32 dmg |
| 148 | 9 | `combat` | 240/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 114/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (7/8) | `tmove 0 3` — (2,5-2,6) 3D | (2,5-2,6) 3D |
| 149 | 9 | `combat` | 240/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 114/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (7/8) | `tmove 0 1` — (1,2-1,3) 3X ~32dmg | Dealt 32 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 150 | 9 | `combat` | 222/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 82/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 0` — (0,3-0,4) 3D | (0,3-0,4) 3D |
| 151 | 9 | `combat` | 222/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 82/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 6` — (3,5-4,5) 3S | (3,5-4,5) 3S |
| 152 | 9 | `combat` | 222/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 82/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 0` — (0,3-0,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 18 HP |
| 153 | 9 | `combat` | 240/240hp +26shd 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 82/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 0` — (0,0-0,1) 3X ~32dmg | Dealt 32 dmg |
| 154 | 9 | `combat` | 240/240hp +26shd 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 50/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 0` — (2,0-3,0) 3S | Enemy cast DYNAMITE KID: TNT TOSS; Took 49 dmg (26 blocked) |
| 155 | 9 | `combat` | 191/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 50/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 0` — (2,0-3,0) 3T | (2,0-3,0) 3T |
| 156 | 9 | `combat` | 191/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 50/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 0` — (1,1-2,1) 3D | (1,1-2,1) 3D |
| 157 | 9 | `combat` | 191/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 50/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 0` — (4,0-5,0) 3S | Took 17 dmg |
| 158 | 9 | `combat` | 174/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 50/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 1` — (1,3-1,4) 3X ~32dmg | Dealt 32 dmg |
| 159 | 9 | `combat` | 174/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 18/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 0` — (1,1-2,1) 3T | (1,1-2,1) 3T |
| 160 | 9 | `combat` | 174/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 18/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 2` — (2,6-3,6) 3X ~32dmg | Dealt 18 dmg; KO'd DYNAMITE KID; Took 15 dmg |
| 161 | 9 | `combat` | 159/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 140/140hp (6/8) | `move 9` — (5,4-5,5) 3S | Cast DUST CLOAK; Healed 42 HP; +1 EXTRA TURN |
| 162 | 9 | `combat` | 201/240hp +26shd 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [1]*RATTLER BANDIT 140/140hp (6/8) | `tmove 1 6` — (5,7-6,7) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 39 HP; Blocked 15 dmg |
| 163 | 9 | `combat` | 240/240hp +37shd 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 140/140hp (6/8) | `move 0` — (1,2-1,3) 3D | (1,2-1,3) 3D |
| 164 | 9 | `combat` | 240/240hp +37shd 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 140/140hp (6/8) | `tmove 1 0` — (3,7-4,7) 3G +3gold | Blocked 15 dmg |
| 165 | 9 | `combat` | 240/240hp +22shd 32atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 140/140hp (6/8) | `tmove 1 2` — (2,4-2,5) 3D | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 32 dmg (22 blocked) |
| 166 | 9 | `combat` | 208/240hp 32atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 140/140hp (0/8) | `move 4` — (3,2-4,2) 3G+3C FIRE:SNAP_SHOT +3cactus | Cast SNAP SHOT; Dealt 77 dmg; Took 15 dmg |
| 167 | 9 | `combat` | 193/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [1]*RATTLER BANDIT 63/140hp (0/8) | `tmove 1 2` — (2,6-2,7) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 42 HP |
| 168 | 9 | `combat` | 235/240hp +26shd 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 63/140hp (0/8) | `tmove 1 0` — (0,0-1,0) 3D | (0,0-1,0) 3D |
| 169 | 9 | `combat` | 235/240hp +26shd 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 63/140hp (0/8) | `tmove 1 0` — (0,1-0,2) 3T | (0,1-0,2) 3T |
| 170 | 9 | `combat` | 235/240hp +26shd 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 63/140hp (3/8) | `tmove 1 0` — (2,2-3,2) 3S | Blocked 15 dmg |
| 171 | 9 | `combat` | 235/240hp +11shd 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 63/140hp (3/8) | `tmove 1 2` — (4,1-4,2) 3D | (4,1-4,2) 3D |
| 172 | 9 | `combat` | 235/240hp +11shd 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 63/140hp (6/8) | `tmove 1 0` — (2,0-2,1) 3X ~32dmg | Dealt 32 dmg |
| 173 | 9 | `combat` | 235/240hp +11shd 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 31/140hp (6/8) | `tmove 1 0` — (3,2-3,3) 3S | (3,2-3,3) 3S |
| 174 | 9 | `combat` | 235/240hp +11shd 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 31/140hp (6/8) | `tmove 1 0` — (0,4-0,5) 3X ~32dmg+3C +3cactus | Dealt 31 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 175 | 9 | `bounty_draft` | 235/240hp +11shd 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 10 (HP 235->240) |
| 176 | 10 | `combat` | 240/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 4` — (2,5-2,6) 5G +TURN +5gold | +1 EXTRA TURN |
| 177 | 10 | `combat` | 240/240hp 36atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 1 0` — [target 1] (0,2-1,2) 3T | Targeted [1] RATTLER BANDIT; (0,2-1,2) 3T |
| 178 | 10 | `combat` | 240/240hp 36atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 146/146hp (3/8) | `tmove 1 0` — (0,3-1,3) 3D | (0,3-1,3) 3D |
| 179 | 10 | `combat` | 240/240hp 36atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 146/146hp (6/8) | `tmove 1 1` — (2,3-2,4) 4S +TURN | Cast SNAP SHOT; Dealt 129 dmg; +1 EXTRA TURN |
| 180 | 10 | `combat` | 240/240hp 36atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 17/146hp (6/8) | `tmove 1 0` — (2,2-3,2) 3X ~36dmg | Dealt 17 dmg; KO'd RATTLER BANDIT |
| 181 | 10 | `combat` | 240/240hp 36atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 219/219hp (3/10) | `tmove 0 5` — (4,1-4,2) 3X ~36dmg | Dealt 36 dmg |
| 182 | 10 | `combat` | 240/240hp 36atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 183/219hp (6/10) | `move 0` — (0,1-1,1) 3T | (0,1-1,1) 3T |
| 183 | 10 | `combat` | 240/240hp 36atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 183/219hp (9/10) | `move 4` — (2,3-2,4) 4C +TURN +4cactus | +1 EXTRA TURN |
| 184 | 10 | `combat` | 240/240hp 36atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6) | [0]*CANYON BRUTE 183/219hp (9/10) | `move 0` — (1,2-1,3) 3S | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 28 dmg |
| 185 | 10 | `combat` | 212/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [0]*CANYON BRUTE 183/219hp (0/10) | `tmove 0 2` — (0,2-0,3) 3X ~36dmg | Dealt 36 dmg |
| 186 | 10 | `combat` | 212/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [0]*CANYON BRUTE 147/219hp (3/10) | `tmove 0 0` — (0,3-1,3) 3C +3cactus | (0,3-1,3) 3C +3cactus |
| 187 | 10 | `combat` | 212/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6) | [0]*CANYON BRUTE 147/219hp (3/10) | `tmove 0 3` — (5,3-6,3) 3X ~36dmg | Dealt 36 dmg |
| 188 | 10 | `combat` | 212/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6) | [0]*CANYON BRUTE 111/219hp (3/10) | `move 7` — (4,1-5,1) 4D +TURN | +1 EXTRA TURN |
| 189 | 10 | `combat` | 212/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6) | [0]*CANYON BRUTE 111/219hp (3/10) | `move 1` — (1,0-1,1) 3X ~36dmg | Dealt 36 dmg; Took 20 dmg |
| 190 | 10 | `combat` | 192/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6) | [0]*CANYON BRUTE 75/219hp (3/10) | `tmove 0 7` — (5,0-5,1) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 42 HP |
| 191 | 10 | `combat` | 234/240hp +26shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [0]*CANYON BRUTE 75/219hp (6/10) | `tmove 0 5` — (3,2-4,2) 3C +3cactus | Blocked 20 dmg |
| 192 | 10 | `combat` | 234/240hp +6shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6) | [0]*CANYON BRUTE 75/219hp (6/10) | `tmove 0 8` — (4,3-4,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 6 HP |
| 193 | 10 | `combat` | 240/240hp +32shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [0]*CANYON BRUTE 75/219hp (9/10) | `tmove 0 6` — (5,4-6,4) 3S+3T | Dealt 50 dmg; Blocked 20 dmg |
| 194 | 10 | `combat` | 240/240hp +12shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [0]*CANYON BRUTE 25/219hp (9/10) | `tmove 0 0` — (2,2-2,3) 3T | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 16 dmg (12 blocked) |
| 195 | 10 | `combat` | 224/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 25/219hp (0/10) | `move 1` — (1,1-1,2) 3G +3gold | Took 20 dmg |
| 196 | 10 | `combat` | 204/240hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 25/219hp (0/10) | `tmove 0 0` — (0,2-1,2) 3T | Took 44 dmg |
| 197 | 10 | `combat` | 160/240hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 25/219hp (3/10) | `tmove 0 0` — (0,2-0,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 25 dmg; KO'd CANYON BRUTE; Cleared Lv 10 -> power_draft |
| 198 | 10 | `power_draft` | 160/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | (wave cleared) | `pick 1 0` — Drafted DESPERADO (T3 star) | Drafted DESPERADO (T3 star); Started Lv 11 (HP 160->208) |
| 199 | 11 | `combat` | 208/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 10` — (4,2-4,3) 5S +TURN +5star | +1 EXTRA TURN |
| 200 | 11 | `combat` | 208/240hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 5/15) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 3` — (1,3-2,3) 4X ~52dmg +TURN | Dealt 52 dmg; +1 EXTRA TURN |
| 201 | 11 | `combat` | 208/240hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 5/15) | [0]*BOUNTY HUNTER 136/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 4` — (2,2-3,2) 4T +TURN | +1 EXTRA TURN |
| 202 | 11 | `combat` | 208/240hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 5/15) | [0]*BOUNTY HUNTER 136/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 5` — (2,6-3,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 86 dmg; Took 19 dmg |
| 203 | 11 | `combat` | 189/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 5/15) | [0]*BOUNTY HUNTER 50/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (4/9) | `tmove 0 7` — (5,5-6,5) 3D | (5,5-6,5) 3D |
| 204 | 11 | `combat` | 189/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 5/15) | [0]*BOUNTY HUNTER 50/188hp (0/9,3/9) · [1]DUST OUTLAW 140/140hp (4/9) | `tmove 0 0` — (0,4-1,4) 3D | Took 19 dmg |
| 205 | 11 | `combat` | 170/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 5/15) | [0]*BOUNTY HUNTER 50/188hp (0/9,3/9) · [1]DUST OUTLAW 140/140hp (4/9) | `move 2` — (0,3-1,3) 4C +TURN +4cactus | Cast DUST CLOAK; Healed 42 HP; +1 EXTRA TURN |
| 206 | 11 | `combat` | 212/240hp +26shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]DESPERADO(T3 8/15) | [0]*BOUNTY HUNTER 50/188hp (0/9,3/9) · [1]DUST OUTLAW 140/140hp (4/9) | `tmove 0 2` — (1,4-2,4) 3D | (1,4-2,4) 3D |
| 207 | 11 | `combat` | 212/240hp +26shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]DESPERADO(T3 8/15) | [0]*BOUNTY HUNTER 50/188hp (0/9,3/9) · [1]DUST OUTLAW 140/140hp (4/9) | `tmove 0 2` — (3,5-3,6) 3S +3star | (3,5-3,6) 3S +3star |
| 208 | 11 | `combat` | 212/240hp +26shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]DESPERADO(T3 11/15) | [0]*BOUNTY HUNTER 50/188hp (0/9,6/9) · [1]DUST OUTLAW 140/140hp (7/9) | `tmove 0 2` — (1,4-1,5) 3X ~36dmg | Dealt 36 dmg |
| 209 | 11 | `combat` | 212/240hp +26shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]DESPERADO(T3 11/15) | [0]*BOUNTY HUNTER 14/188hp (0/9,6/9) · [1]DUST OUTLAW 140/140hp (7/9) | `tmove 0 2` — (4,2-4,3) 3C +3cactus | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 51 dmg (26 blocked) |
| 210 | 11 | `combat` | 161/240hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 4/6), [2]DESPERADO(T3 11/15) | [0]*BOUNTY HUNTER 14/188hp (0/9,6/9) · [1]DUST OUTLAW 140/140hp (6/9) | `tmove 0 1` — (1,7-2,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 14 dmg; KO'd BOUNTY HUNTER; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 211 | 11 | `combat` | 141/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]DESPERADO(T3 11/15) | [1]*DUST OUTLAW 140/140hp (0/9) | `move 5` — (2,3-3,3) 3S +3star | Took 17 dmg |
| 212 | 11 | `combat` | 124/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]DESPERADO(T3 14/15) | [1]*DUST OUTLAW 140/140hp (0/9) | `move 4` — (5,4-5,5) 3S FIRE:DESPERADO | Cast DESPERADO; Dealt 115 dmg; +1 EXTRA TURN |
| 213 | 11 | `combat` | 124/240hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 6/6), [2]DESPERADO(T3 2/15) | [1]*DUST OUTLAW 25/140hp (0/9) | `tmove 1 0` — (4,3-5,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 25 dmg; KO'd DUST OUTLAW; Cleared Lv 11 -> bounty_draft |
| 214 | 11 | `bounty_draft` | 124/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 6/6), [2]DESPERADO(T3 2/15) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 12 (HP 124->184) |
| 215 | 12 | `combat` | 184/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `tmove 1 2` — [target 1] (2,6-3,6) 3X ~38dmg | Targeted [1] DYNAMITE KID; Dealt 38 dmg; Took 20 dmg |
| 216 | 12 | `combat` | 164/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 127/165hp (0/8) | `tmove 1 7` — (5,5-5,6) 3X ~38dmg | Dealt 84 dmg |
| 217 | 12 | `combat` | 164/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 3/15) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 43/165hp (3/8) | `tmove 1 4` — (4,4-4,5) 3S +3star | (4,4-4,5) 3S +3star |
| 218 | 12 | `combat` | 164/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 6/15) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 43/165hp (6/8) | `tmove 1 2` — (2,2-3,2) 3X ~38dmg | Dealt 38 dmg; Took 20 dmg |
| 219 | 12 | `combat` | 144/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 6/15) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 5/165hp (6/8) | `tmove 1 2` — (1,2-1,3) 4S +TURN +4star | +1 EXTRA TURN |
| 220 | 12 | `combat` | 144/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 10/15) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 5/165hp (6/8) | `tmove 1 1` — (1,1-2,1) 3X ~38dmg | Dealt 5 dmg; KO'd DYNAMITE KID |
| 221 | 12 | `combat` | 144/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 10/15) | [0]*CANYON BRUTE 237/237hp (3/10) | `move 10` — (2,4-3,4) 3T | Took 21 dmg |
| 222 | 12 | `combat` | 123/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 10/15) | [0]*CANYON BRUTE 237/237hp (3/10) | `tmove 0 4` — (2,2-3,2) 3S +3star | Dealt 53 dmg |
| 223 | 12 | `combat` | 123/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 13/15) | [0]*CANYON BRUTE 184/237hp (6/10) | `tmove 0 1` — (1,5-2,5) 3S FIRE:DESPERADO | Cast DESPERADO; Dealt 134 dmg; +1 EXTRA TURN |
| 224 | 12 | `combat` | 123/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 6/6), [2]DESPERADO(T3 1/15) | [0]*CANYON BRUTE 50/237hp (6/10) | `tmove 0 3` — (3,0-4,0) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 46 HP; Blocked 21 dmg |
| 225 | 12 | `combat` | 169/240hp +8shd 38atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 1/15) | [0]*CANYON BRUTE 50/237hp (6/10) | `move 4` — (4,6-4,7) 3T+3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 46 HP |
| 226 | 12 | `combat` | 215/240hp +37shd 38atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 1/15) | [0]*CANYON BRUTE 50/237hp (6/10) | `tmove 0 1` — (3,2-3,3) 3X ~38dmg | Dealt 38 dmg |
| 227 | 12 | `combat` | 215/240hp +37shd 38atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 1/15) | [0]*CANYON BRUTE 12/237hp (6/10) | `tmove 0 2` — (3,2-4,2) 3S +3star | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 37 dmg (37 blocked) |
| 228 | 12 | `combat` | 178/240hp 38atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 2/15) | [0]*CANYON BRUTE 12/237hp (4/10) | `move 3` — (2,0-2,1) 3S +3star | (2,0-2,1) 3S +3star |
| 229 | 12 | `combat` | 178/240hp 38atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 5/15) | [0]*CANYON BRUTE 12/237hp (4/10) | `tmove 0 11` — (5,5-6,5) 4S +TURN +4star | +1 EXTRA TURN |
| 230 | 12 | `combat` | 178/240hp 38atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 12/15) | [0]*CANYON BRUTE 12/237hp (4/10) | `move 3` — (1,3-1,4) 5T +TURN | Cast DUST CLOAK; Healed 46 HP; +1 EXTRA TURN |
| 231 | 12 | `combat` | 224/240hp +29shd 38atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 12/15) | [0]*CANYON BRUTE 12/237hp (4/10) | `tmove 0 1` — (4,1-5,1) 3D | Blocked 21 dmg |
| 232 | 12 | `combat` | 224/240hp +8shd 38atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 12/15) | [0]*CANYON BRUTE 12/237hp (4/10) | `tmove 0 11` — (5,3-5,4) 4D +TURN | +1 EXTRA TURN |
| 233 | 12 | `combat` | 224/240hp +8shd 38atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 12/15) | [0]*CANYON BRUTE 12/237hp (4/10) | `move 1` — (3,4-3,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 234 | 12 | `combat` | 224/240hp +8shd 38atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 12/15) | [0]*CANYON BRUTE 12/237hp (4/10) | `tmove 0 0` — (2,4-2,5) 4T +TURN | +1 EXTRA TURN |
| 235 | 12 | `combat` | 224/240hp +8shd 38atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 12/15) | [0]*CANYON BRUTE 12/237hp (4/10) | `move 5` — (5,2-6,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 12 dmg; KO'd CANYON BRUTE; Cleared Lv 12 -> bounty_draft |
| 236 | 12 | `bounty_draft` | 224/240hp +8shd 38atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 12/15) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 13 (HP 224->240) |
| 237 | 13 | `combat` | 240/240hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 1` — (3,2-3,3) 3X ~40dmg | Dealt 40 dmg |
| 238 | 13 | `combat` | 240/240hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]*BOUNTY HUNTER 163/203hp (3/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 2` — (1,2-2,2) 4D +TURN | +1 EXTRA TURN |
| 239 | 13 | `combat` | 240/240hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]*BOUNTY HUNTER 163/203hp (3/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 2` — (1,3-2,3) 3X ~40dmg | Dealt 40 dmg; Took 23 dmg |
| 240 | 13 | `combat` | 217/240hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]*BOUNTY HUNTER 123/203hp (3/9,0/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (5/9) | `tmove 0 0` — (0,4-0,5) 3X ~40dmg | Dealt 40 dmg; Took 23 dmg |
| 241 | 13 | `combat` | 194/240hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]*BOUNTY HUNTER 83/203hp (3/9,3/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (5/9) | `tmove 0 0` — (0,2-0,3) 3S +3star | Took 19 dmg |
| 242 | 13 | `combat` | 175/240hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 3/15) | [0]*BOUNTY HUNTER 83/203hp (3/9,3/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (5/9) | `move 8` — (5,5-5,6) 3D | (5,5-5,6) 3D |
| 243 | 13 | `combat` | 175/240hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 3/15) | [0]*BOUNTY HUNTER 83/203hp (3/9,3/9) · [1]RATTLER BANDIT 164/164hp (6/8) · [2]DUST OUTLAW 151/151hp (5/9) | `tmove 0 10` — (5,6-6,6) 3T | Dealt 56 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 244 | 13 | `combat` | 157/240hp 40atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 3/15) | [0]*BOUNTY HUNTER 27/203hp (3/9,8/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (5/9) | `tmove 0 3` — (2,5-3,5) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 27 dmg; KO'd BOUNTY HUNTER; +1 EXTRA TURN |
| 245 | 13 | `combat` | 157/240hp 40atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 3/15) | [1]*RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (5/9) | `tmove 1 0` — (1,4-1,5) 3D | (1,4-1,5) 3D |
| 246 | 13 | `combat` | 157/240hp 40atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 3/15) | [1]*RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (5/9) | `move 1` — (2,2-2,3) 3G +3gold | (2,2-2,3) 3G +3gold |
| 247 | 13 | `combat` | 157/240hp 40atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 3/15) | [1]*RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (8/9) | `tmove 1 5` — (3,2-4,2) 4T +TURN | +1 EXTRA TURN |
| 248 | 13 | `combat` | 157/240hp 40atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 3/15) | [1]*RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (8/9) | `tmove 1 6` — (4,2-5,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 116 dmg; +1 EXTRA TURN |
| 249 | 13 | `combat` | 157/240hp 40atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 3/15) | [1]*RATTLER BANDIT 48/164hp (3/8) · [2]DUST OUTLAW 151/151hp (8/9) | `tmove 1 1` — (1,3-1,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 50 HP; Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 250 | 13 | `combat` | 207/240hp +12shd 40atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 3/15) | [1]*RATTLER BANDIT 48/164hp (3/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 1 0` — (0,5-1,5) 3T | Took 6 dmg (12 blocked) |
| 251 | 13 | `combat` | 201/240hp 40atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 3/15) | [1]*RATTLER BANDIT 48/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 4` — (3,5-3,6) 5C +TURN +5cactus | +1 EXTRA TURN |
| 252 | 13 | `combat` | 201/240hp 40atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 5/6), [2]DESPERADO(T3 3/15) | [1]*RATTLER BANDIT 48/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 4` — (3,3-4,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 164 dmg; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 253 | 13 | `combat` | 201/240hp 40atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 5/6), [2]DESPERADO(T3 3/15) | [2]*DUST OUTLAW 35/151hp (3/9) | `tmove 2 1` — (0,5-0,6) 3S +3star | (0,5-0,6) 3S +3star |
| 254 | 13 | `combat` | 201/240hp 40atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 5/6), [2]DESPERADO(T3 6/15) | [2]*DUST OUTLAW 35/151hp (6/9) | `move 4` — (5,4-5,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 39 HP |
| 255 | 13 | `combat` | 240/240hp +32shd 40atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 5/6), [2]DESPERADO(T3 6/15) | [2]*DUST OUTLAW 35/151hp (6/9) | `tmove 2 6` — (3,6-4,6) 3X ~40dmg | Dealt 35 dmg; KO'd DUST OUTLAW; Cleared Lv 13 -> bounty_draft |
| 256 | 13 | `bounty_draft` | 240/240hp +32shd 40atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 5/6), [2]DESPERADO(T3 6/15) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 14 (HP 240->240) |
| 257 | 14 | `combat` | 240/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 2 3` — [target 2] (2,3-3,3) 3X ~44dmg+3T | Targeted [2] DYNAMITE KID; Dealt 44 dmg |
| 258 | 14 | `combat` | 240/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]*DYNAMITE KID 133/177hp (3/8) | `tmove 2 8` — (4,3-4,4) 4T +TURN | +1 EXTRA TURN |
| 259 | 14 | `combat` | 240/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]*DYNAMITE KID 133/177hp (3/8) | `tmove 2 1` — (0,4-1,4) 3X ~44dmg | Dealt 44 dmg |
| 260 | 14 | `combat` | 240/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 3/15) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]*DYNAMITE KID 89/177hp (3/8) | `tmove 2 8` — (4,4-4,5) 3S +3star | Took 22 dmg |
| 261 | 14 | `combat` | 218/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 9/15) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]*DYNAMITE KID 89/177hp (3/8) | `tmove 2 2` — (3,3-3,4) 3X ~44dmg | Dealt 44 dmg |
| 262 | 14 | `combat` | 218/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 9/15) | [0]CANYON BRUTE 255/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]*DYNAMITE KID 45/177hp (6/8) | `tmove 2 5` — (3,1-3,2) 3S +3star | Enemy cast CANYON BRUTE: HEAVY BLAST, BOUNTY HUNTER: TONIC SWIG, DYNAMITE KID: TNT TOSS; Took 174 dmg |
| 263 | 14 | `combat` | 44/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 10/15) | [0]CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (4/9,3/9) · [2]*DYNAMITE KID 45/177hp (0/8) | `tmove 2 0` — (0,5-1,5) 3S +3star | Dealt 45 dmg; KO'd DYNAMITE KID |
| 264 | 14 | `combat` | 44/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 13/15) | [0]*CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (4/9,6/9) | `tmove 0 1` — (3,5-4,5) 3S FIRE:DESPERADO | Cast DESPERADO; Dealt 169 dmg; +1 EXTRA TURN |
| 265 | 14 | `combat` | 44/240hp 44atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 1/15) | [0]*CANYON BRUTE 86/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (4/9,6/9) | `tmove 0 3` — (5,2-6,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 86 dmg; KO'd CANYON BRUTE |
| 266 | 14 | `combat` | 44/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 1/15) | [1]*BOUNTY HUNTER 210/210hp (7/9,6/9) | `tmove 1 0` — (1,1-1,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 50 HP; Enemy cast BOUNTY HUNTER: TONIC SWIG; Blocked 22 dmg |
| 267 | 14 | `combat` | 94/240hp +10shd 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 1/15) | [1]*BOUNTY HUNTER 210/210hp (7/9,0/9) | `tmove 1 2` — (3,3-3,4) 3G +3gold | Enemy cast BOUNTY HUNTER: SNIPE; Took 16 dmg (10 blocked) |
| 268 | 14 | `combat` | 78/240hp 44atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 1/15) | [1]*BOUNTY HUNTER 210/210hp (0/9,0/9) | `tmove 1 0` — (1,2-2,2) 3D | (1,2-2,2) 3D |
| 269 | 14 | `combat` | 78/240hp 44atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 1/15) | [1]*BOUNTY HUNTER 210/210hp (3/9,3/9) | `tmove 1 0` — (3,4-4,4) 3D | (3,4-4,4) 3D |
| 270 | 14 | `combat` | 78/240hp 44atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 1/15) | [1]*BOUNTY HUNTER 210/210hp (6/9,3/9) | `tmove 1 1` — (1,3-1,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 127 dmg; Took 22 dmg |
| 271 | 14 | `combat` | 56/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 1/15) | [1]*BOUNTY HUNTER 83/210hp (6/9,6/9) | `tmove 1 1` — (1,6-1,7) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 50 HP; Enemy cast BOUNTY HUNTER: SNIPE; Blocked 26 dmg |
| 272 | 14 | `combat` | 106/240hp +6shd 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 1/15) | [1]*BOUNTY HUNTER 83/210hp (0/9,6/9) | `tmove 1 0` — (1,2-1,3) 3T | (1,2-1,3) 3T |
| 273 | 14 | `combat` | 106/240hp +6shd 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 1/15) | [1]*BOUNTY HUNTER 83/210hp (0/9,6/9) | `tmove 1 1` — (1,6-1,7) 3S +3star | Took 16 dmg (6 blocked) |
| 274 | 14 | `combat` | 90/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 4/15) | [1]*BOUNTY HUNTER 83/210hp (0/9,6/9) | `tmove 1 0` — (0,4-1,4) 3D | Took 48 dmg |
| 275 | 14 | `combat` | 42/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 4/15) | [1]*BOUNTY HUNTER 83/210hp (0/9,6/9) | `move 2` — (1,5-1,6) 4S +TURN +4star | +1 EXTRA TURN |
| 276 | 14 | `combat` | 42/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 8/15) | [1]*BOUNTY HUNTER 83/210hp (0/9,6/9) | `tmove 1 11` — (5,5-5,6) 3D | Enemy cast BOUNTY HUNTER: TONIC SWIG; Enemy healed 28 HP |
| 277 | 14 | `combat` | 42/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 8/15) | [1]*BOUNTY HUNTER 111/210hp (0/9,3/9) | `tmove 1 0` — (4,2-4,3) 3G +3gold | Took 22 dmg |
| 278 | 14 | `combat` | 20/240hp 44atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 8/15) | [1]*BOUNTY HUNTER 111/210hp (0/9,3/9) | `tmove 1 2` — (2,3-3,3) 3S +3star | (2,3-3,3) 3S +3star |
| 279 | 14 | `combat` | 20/240hp 44atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 11/15) | [1]*BOUNTY HUNTER 111/210hp (3/9,3/9) | `tmove 1 4` — (3,2-3,3) 3C +3cactus | (3,2-3,3) 3C +3cactus |
| 280 | 14 | `combat` | 20/240hp 44atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 11/15) | [1]*BOUNTY HUNTER 111/210hp (3/9,6/9) | `tmove 1 0` — (1,2-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 111 dmg; KO'd BOUNTY HUNTER; Cleared Lv 14 -> bounty_draft |
| 281 | 14 | `bounty_draft` | 20/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 11/15) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 15 (HP 20->115) |
| 282 | 15 | `combat` | 115/270hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 7` — [target 1] (2,0-2,1) 4X ~64dmg +TURN | Targeted [1] DYNAMITE KID; Dealt 64 dmg; +1 EXTRA TURN |
| 283 | 15 | `combat` | 115/270hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]*DYNAMITE KID 119/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 2` — (0,3-1,3) 3X ~44dmg | Dealt 44 dmg |
| 284 | 15 | `combat` | 115/270hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,3/10) · [1]*DYNAMITE KID 75/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 4` — (1,3-2,3) 3S +3star | (1,3-2,3) 3S +3star |
| 285 | 15 | `combat` | 115/270hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 3/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,3/10) · [1]*DYNAMITE KID 75/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 4` — (0,3-0,4) 3X ~44dmg | Dealt 44 dmg |
| 286 | 15 | `combat` | 115/270hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 3/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,3/10) · [1]*DYNAMITE KID 31/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 6` — (4,4-5,4) 4T +TURN | Dealt 31 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 287 | 15 | `combat` | 115/270hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 6/15) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (3/9,3/10) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 2 1` — [target 2] (2,1-2,2) 4T +TURN | Targeted [2] RATTLER BANDIT; +1 EXTRA TURN |
| 288 | 15 | `combat` | 115/270hp 44atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 6/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,3/10) · [2]*RATTLER BANDIT 176/176hp (3/8) | `tmove 2 1` — (2,1-3,1) 3X ~44dmg | Cast SNAP SHOT, DUST CLOAK; Dealt 171 dmg; Healed 57 HP |
| 289 | 15 | `combat` | 172/270hp +32shd 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 6/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (6/9,3/10) · [2]*RATTLER BANDIT 5/176hp (3/8) | `tmove 2 2` — (2,5-2,6) 4T +TURN | +1 EXTRA TURN |
| 290 | 15 | `combat` | 172/270hp +32shd 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 6/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (6/9,3/10) · [2]*RATTLER BANDIT 5/176hp (3/8) | `tmove 2 4` — (2,5-3,5) 3X ~44dmg | Dealt 5 dmg; KO'd RATTLER BANDIT; Took 9 dmg (32 blocked) |
| 291 | 15 | `combat` | 163/270hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 6/15) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (6/9,6/10) | `tmove 0 2` — (3,6-3,7) 3G+3T +3gold | Took 29 dmg |
| 292 | 15 | `combat` | 134/270hp 44atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 6/15) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (6/9,6/10) | `move 0` — (0,3-1,3) 4D +TURN | +1 EXTRA TURN |
| 293 | 15 | `combat` | 134/270hp 44atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 6/15) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (6/9,6/10) | `move 0` — (0,4-1,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 127 dmg; Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY; Took 34 dmg |
| 294 | 15 | `combat` | 100/270hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 6/15) | [0]*EL DIABLO - BANDIT BOSS 379/506hp (0/9,6/10) | `tmove 0 2` — (2,5-2,6) 3S +3star | (2,5-2,6) 3S +3star |
| 295 | 15 | `combat` | 100/270hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 9/15) | [0]*EL DIABLO - BANDIT BOSS 379/506hp (3/9,9/10) | `tmove 0 0` — (0,2-1,2) 3T | Enemy cast EL DIABLO - BANDIT BOSS: DIABLO CURSE; Took 22 dmg; Enemy healed 32 HP |
| 296 | 15 | `combat` | 78/270hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 9/15) | [0]*EL DIABLO - BANDIT BOSS 411/506hp (6/9,6/10) | `tmove 0 2` — (4,1-4,2) 3T | Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY; Took 63 dmg |
| 297 | 15 | `combat` | 15/270hp 44atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 12/15) | [0]*EL DIABLO - BANDIT BOSS 411/506hp (0/9,6/10) | `tmove 0 1` — (0,7-1,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 127 dmg; Took 15 dmg; Defeated on Lv 15 |

<details>
<summary>Board States & Raw JSON Replies by Turn (297 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":2} -> move 2 | tok=907p(384c)+5o 426ms
  r0:DGTCCSGT r1:CXSCXTGC r2:STDTGXXC r3:GTTDTTCX r4:DSDXSGSD r5:DDXCXCCT r6:XDGSDXGD
#002 Lv01 T02 [combat] reply={"m":2} -> move 2 | tok=892p(384c)+5o 424ms
  r0:DXGGXCGT r1:CGTCCSGC r2:SXSCXTXC r3:GTDDGXCX r4:DSDXSGSD r5:DDXCXCCT r6:XDGSDXGD
#003 Lv01 T03 [combat] reply={"m":2} -> move 2 | tok=802p(384c)+5o 391ms
  r0:SCXGTDCT r1:DTGTXCGC r2:CXXCXSGC r3:SXTCCTCX r4:GTSDGGSD r5:DSDCSCCT r6:XDGSDXGD
#004 Lv01 T04 [combat] reply={"m":5} -> move 5 | tok=815p(384c)+5o 502ms
  r0:SDCTTDCT r1:DCXGXCGC r2:CCGTCSGC r3:STXCCTCX r4:GCSDGGSD r5:DSDCSCCT r6:XDGSDXGD
#005 Lv01 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=738p(384c)+9o 475ms
  r0:SGCDSDCT r1:DTXTTDGC r2:CCGGXCGC r3:SDXTCSTX r4:GTSDGGSD r5:DSDCSCCT r6:XDGSDXGD
#006 Lv01 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=760p(384c)+9o 511ms
  r0:SGTSCDTG r1:DXCDSDGX r2:CCGGXCGG r3:SDXTCSTX r4:GTSDGGSD r5:DSDCSCCT r6:XDGSDXGD
#007 Lv01 T07 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=805p(384c)+9o 489ms
  r0:SGTSTTCT r1:DXCDCDXX r2:CCGGSDCG r3:SDXTXCDX r4:GTSDCSTD r5:DSDSGGST r6:XDGSDXGD
#008 Lv01 T08 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=785p(384c)+9o 488ms
  r0:SGTSDSCG r1:DXCDTTCS r2:CCGGCDGG r3:SDXTSDCT r4:GTSDXCDD r5:DSDSCSTT r6:XDGSDXSD
#009 Lv01 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=800p(384c)+9o 394ms
  r0:DXDXDSCG r1:SGTCTTCS r2:DXGDCDGG r3:SDXSSDCT r4:GTDDXCDD r5:DSDGCSTT r6:XDGTDXSD
#010 Lv01 T10 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=816p(384c)+9o 512ms
  r0:XDXTGCCG r1:SGCXDSCS r2:DXGDCDGG r3:SDXSSDCT r4:GTDDXCDD r5:DSDGCSTT r6:XDGTDXSD
#011 Lv01 T11 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=792p(384c)+9o 475ms
  r0:XDTTGGCG r1:SGTXSDCS r2:DXSDCTGG r3:SDXSSCCT r4:GTCDXCDD r5:DSGGCSTT r6:XGXTDXSD
#012 Lv01 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=724p(384c)+9o 486ms
  r0:XCDSDSTG r1:SGSSDGCS r2:DDXXGDCG r3:SGCCSTGT r4:GDTDXCDD r5:DTCDCSTT r6:XSXTDXSD
#013 Lv01 T13 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=836p(384c)+9o 428ms
  r0:XDCGDSTG r1:GCDGDGCS r2:DDXDGDCG r3:SGCGSTGT r4:GDTSXCDD r5:DTCXCSTT r6:XSXCTXSD
#014 Lv01 T14 [combat] reply={"m":4} -> move 4 | tok=810p(384c)+5o 470ms
  r0:XDCXSSTG r1:GCDDXGCS r2:DDXGCDCG r3:SGCCXTGT r4:GDTSXCDD r5:DTCXCSTT r6:XSXCTXSD
#015 Lv01 T14 [bounty_draft] reply={"p":1} -> pick 1 | tok=664p(384c)+5o 421ms
#016 Lv02 T01 [combat] reply={"m":9} -> move 9 | tok=903p(384c)+5o 464ms
  r0:SDXTTGSS r1:GSGSXSCX r2:DXDDCTGT r3:DXTTDGCT r4:GDSTXSCX r5:DDTDGGTC r6:DGXTGDCG
#017 Lv02 T02 [combat] reply={"m":5} -> move 5 | tok=824p(384c)+5o 410ms
  r0:SXDTTGSS r1:SDXDXSCX r2:GSGSCTGT r3:DXDSDGCT r4:DXTTXSCX r5:GDSSGGTC r6:DGXDGDCG
#018 Lv02 T03 [combat] reply={"m":8} -> move 8 | tok=840p(384c)+5o 387ms
  r0:SXDTTGSS r1:XDXDXSCX r2:SSGSCTGT r3:XXDSDGCT r4:SXTTXSCX r5:SGSSGGTC r6:GGXDGDCG
#019 Lv02 T04 [combat] reply={"m":9} -> move 9 | tok=878p(384c)+5o 398ms
  r0:SXDTTGGS r1:XDXDXSSX r2:SSGSCTCT r3:XXDSDGCT r4:SXTTXSSX r5:SGSSGGCT r6:GGXDGDGG
#020 Lv02 T05 [combat] reply={"m":2} -> move 2 | tok=910p(384c)+5o 437ms
  r0:SXDTXGDG r1:XDXDTGGS r2:SSGSXSSX r3:XXDSCTCT r4:SXTTDGCT r5:SGSSXSSX r6:GGXDGDCT
#021 Lv02 T06 [combat] reply={"m":0} -> move 0 | tok=860p(384c)+5o 462ms
  r0:TXSCXXSC r1:SCXTTGDS r2:SSGSXSSX r3:XXDSCTCT r4:SXTTDGCT r5:SGSSXSSX r6:GGXDGDCT
#022 Lv02 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=818p(384c)+9o 433ms
  r0:TXSGDDTC r1:SCXCXXGD r2:SSGSXSDX r3:XXDSCTCT r4:SXTTDGDT r5:SGSSXSSX r6:GGXDGDCT
#023 Lv02 T08 [combat] reply={"m":2} -> move 2 | tok=874p(384c)+5o 455ms
  r0:TXDGTCDX r1:SXSTXSTC r2:SSGSCSGX r3:XXDSCTCT r4:SXTTDGDT r5:SGSSXSSX r6:GGXDGDCT
#024 Lv02 T09 [combat] reply={"m":6} -> move 6 | tok=855p(384c)+5o 399ms
  r0:SGXCTCDX r1:TDCDXSTC r2:SXDGCSGX r3:XDGTCTCT r4:SSDSDGDT r5:SGSSXSSX r6:GGXDGDCT
#025 Lv02 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=795p(384c)+9o 414ms
  r0:DTGDTCDX r1:SGXCXSTC r2:TDCDCSGX r3:SXDGCTCT r4:XDGTDGDT r5:SGDSXSSX r6:GGXDGDCT
#026 Lv02 T11 [combat] reply={"m":6} -> move 6 | tok=839p(384c)+5o 498ms
  r0:DGGDGCDX r1:SCTXDSTC r2:TXGDGSGX r3:STTGTTCT r4:XGXTDGDT r5:SDCSXSSX r6:GXXDGDCT
#027 Lv02 T12 [combat] reply={"m":1} -> move 1 | tok=903p(384c)+5o 471ms
  r0:DGXGTTDX r1:SGGDGCTC r2:TCTXDSGX r3:SXGDGSCT r4:XGXGDGDT r5:SDCSXSSX r6:GXXDGDCT
#028 Lv02 T13 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=870p(384c)+9o 403ms
  r0:DTCCDTDX r1:SGXDTCTC r2:TCTXDSGX r3:SXGDGSCT r4:XGXGDGDT r5:SDCSXSSX r6:GXXDGDCT
#029 Lv02 T13 [bounty_draft] reply={"p":2} -> pick 2 | tok=653p(384c)+5o 406ms
#030 Lv03 T01 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=836p(512c)+9o 391ms
  r0:XSSXXGCG r1:CDGTSDSC r2:XSCXSCDC r3:CXGTXCTX r4:GGSSCGSD r5:STCDSSXC r6:SSDSCGGS
#031 Lv03 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=836p(384c)+9o 524ms
  r0:CTGDGXTS r1:XSSTGDSG r2:CDGXXCDD r3:XSCTXCTX r4:CXSSCGSD r5:STCDSSXC r6:SSDSCGGS
#032 Lv03 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=863p(384c)+9o 604ms
  r0:CTGDTGTS r1:XSSTTGTS r2:CDGXSCSG r3:XSCTGCTX r4:CXSSCGSD r5:STCDSSXC r6:SSDSCGGS
#033 Lv03 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=809p(384c)+9o 549ms
  r0:CTGCDCTS r1:XSSXGDGS r2:CDGDTGSG r3:XSCXSCTX r4:CXSTGCSD r5:STCDCGXC r6:SSDSCGGS
#034 Lv03 T05 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=836p(384c)+9o 434ms
  r0:CTGCXCDS r1:XSSXCTTS r2:CDGDCDSG r3:XSCXXDTX r4:CXSTDCSD r5:STCDTDXC r6:SSDSSCGS
#035 Lv03 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=824p(384c)+9o 483ms
  r0:CTGCXXDS r1:XSSXCDTS r2:CDGDCSSG r3:XSCXXDTX r4:CXSTCCSD r5:STCDTTXC r6:SSDSSCGS
#036 Lv03 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=745p(384c)+9o 501ms
  r0:XXTCCGDS r1:CTGCXDTS r2:XSSDGSSG r3:CDGXXDTX r4:XSCTCCSD r5:CXSDTTXC r6:STCDSCGS
#037 Lv03 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=731p(384c)+9o 388ms
  r0:XXTGCSXG r1:CTGCCSDS r2:XSSCXGTG r3:CDGDGDTX r4:XSTXXDSD r5:CXSDTTXC r6:STCDSCGS
#038 Lv03 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=739p(384c)+9o 403ms
  r0:XXTDCTXG r1:CTGSGSDS r2:XSSGCSTG r3:CDGDXDTX r4:XSTXXDSD r5:CXSDTTXC r6:STCDSCGS
#039 Lv03 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=768p(384c)+9o 524ms
  r0:GXCXGTXG r1:CCDCCSDS r2:STTDCSTG r3:CDGDXDTX r4:XSTXXDSD r5:CXSDTTXC r6:STCDSCGS
#040 Lv03 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=734p(384c)+9o 486ms
  r0:TXCGDTXG r1:GXDXGSDS r2:STTDCSTG r3:CDGDXDTX r4:XSTXXDSD r5:CXSDTTXC r6:STCDSCGS
#041 Lv03 T12 [combat] reply={"m":6} -> move 6 | tok=858p(384c)+5o 476ms
  r0:XGGSTSDC r1:DCDCSGDC r2:SCDDCGGT r3:DTXGCDGD r4:TTXGXCTG r5:CDTSTGCT r6:TGSCSXTT
#042 Lv03 T13 [combat] reply={"m":2} -> move 2 | tok=858p(384c)+5o 398ms
  r0:XGGSTSSD r1:DCDCSSDG r2:SCDDCGCD r3:DTXGCGTG r4:TTXGXDDC r5:CDTSTGDT r6:TGSCSXTD
#043 Lv03 T14 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=829p(384c)+9o 513ms
  r0:XGGCSDXD r1:DCDCTSDG r2:SCDDCGCD r3:DTXGCGTG r4:TTXGXDDC r5:CDTSTGDT r6:TGSCSXTD
#044 Lv03 T15 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=844p(384c)+9o 517ms
  r0:DTTXTTXD r1:DGXSSDDG r2:SGDXTGCD r3:DTDDCGTG r4:TTXGCDDC r5:CDXGXGDT r6:TGTCTXTD
#045 Lv03 T16 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=856p(384c)+9o 518ms
  r0:STTCTTXD r1:SGSXSDDG r2:TGDGTGCD r3:STDDCGTG r4:TTXGCDDC r5:CDXGXGDT r6:TGTCTXTD
#046 Lv03 T17 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=797p(384c)+9o 447ms
  r0:STCDDSTT r1:SGSXSSXD r2:TGDGTGCG r3:STDDCGTG r4:TTXGCDDC r5:CDXGXGDT r6:TGTCTXTD
#047 Lv03 T18 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=817p(384c)+9o 506ms
  r0:STDSSCTT r1:SGCXDSXD r2:TGXGTGCG r3:STDDCGTG r4:TTXGCDDC r5:CDXGXGDT r6:TGTCTXTD
#048 Lv03 T18 [bounty_draft] reply={"p":1} -> pick 1 | tok=664p(384c)+5o 399ms
#049 Lv04 T01 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=828p(512c)+9o 378ms
  r0:SSTSXGXC r1:TCXCGCXD r2:GSTGTXGG r3:DTDTGCCG r4:TGXSTXSX r5:DDSTTSCC r6:GGCDXXDC
#050 Lv04 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=846p(512c)+9o 409ms
  r0:SSTXGXXC r1:TCXSTGXD r2:GSTGSXGG r3:DTDGSCCG r4:TGXSXXSX r5:DDSTGSCC r6:GGCDXXDC
#051 Lv04 T03 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=815p(384c)+9o 398ms
  r0:SSTGTXDC r1:TCXSTCDD r2:GSTGSTTG r3:DTDGSCCG r4:TGXSXXSX r5:DDSTGSCC r6:GGCDXXDC
#052 Lv04 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=812p(384c)+9o 514ms
  r0:SSTGCSST r1:TCXGSTCC r2:GSTSTTDD r3:DTDGTXDG r4:TGSGSCTG r5:DDSTGTCX r6:GGCDXXDC
#053 Lv04 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=798p(384c)+9o 505ms
  r0:SSTGCXDC r1:TCXGGDST r2:GSTSXTDD r3:DTDGDXDG r4:TGSGSCTG r5:DDSTGTCX r6:GGCDXXDC
#054 Lv04 T06 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=788p(384c)+9o 491ms
  r0:SSTGCXXC r1:TCXGGSGT r2:GSTSXTTD r3:DTDGDXSG r4:TGSGSCTG r5:DDSTGTCX r6:GGCDXXDC
#055 Lv04 T07 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=803p(384c)+9o 477ms
  r0:SSTGCGCX r1:TCXGGSXC r2:GSTSXSDD r3:DTDGDXTG r4:TGSGSCTG r5:DDSTGTCX r6:GGCDXXDC
#056 Lv04 T08 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=848p(384c)+9o 410ms
  r0:SSXDTGXX r1:TCTTCSXC r2:GSXXGSGD r3:DTTSXXCG r4:TGDGDCXG r5:DDSTGCDX r6:GGCDXXDC
#057 Lv04 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=795p(384c)+9o 404ms
  r0:SSGSTCDS r1:TCCDTGXC r2:GSCDCSGD r3:DTTSGSCG r4:TGDGDCXG r5:DDSTGCDX r6:GGCDXXDC
#058 Lv04 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=839p(384c)+9o 495ms
  r0:DSDGTCDS r1:XSDDTGXC r2:TCCDCSGD r3:GSCSGSCG r4:DGDGDCXG r5:DDSTGCDX r6:GGCDXXDC
#059 Lv04 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=845p(384c)+9o 388ms
  r0:GSCXCCDS r1:DCSSTGXC r2:TGGDTSGD r3:GXCSGSCG r4:DGDGDCXG r5:DDSTGCDX r6:GGCDXXDC
#060 Lv04 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=830p(384c)+9o 393ms
  r0:GCDGDSDS r1:DCCTTGXC r2:TGGDTSGD r3:GXCSGSCG r4:DGDGDCXG r5:DDSTGCDX r6:GGCDXXDC
#061 Lv04 T13 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=850p(384c)+9o 486ms
  r0:SGTGCTCC r1:GCDTDGDS r2:DCCDTXXC r3:TGGSTDCD r4:GXCGDCXG r5:DGSTGCDX r6:GGCDXXDC
#062 Lv04 T14 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=779p(384c)+9o 406ms
  r0:SXTGCTCC r1:GCDTDGDS r2:DTCDTXXC r3:TXGSTDCD r4:XDCGDCXG r5:DCSTGCDX r6:GCCDXXDC
#063 Lv04 T15 [combat] reply={"m":1} -> move 1 | tok=764p(384c)+5o 409ms
  r0:SGSCSTCC r1:GGXTSGDS r2:DCTCCXXC r3:TXXSTDCD r4:XDCGDCXG r5:DCSTGCDX r6:GCCDXXDC
#064 Lv04 T16 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=877p(384c)+9o 757ms
  r0:CXCCSSTC r1:STSTSSDS r2:GGXCCTXC r3:DCTSTTDD r4:TDDGDGXG r5:DGSTGXDX r6:GGCDXXDC
#065 Lv04 T17 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=875p(384c)+9o 445ms
  r0:CXCCSXTC r1:STSTSXDS r2:GGXCCGXC r3:DCTSTGDD r4:TDDGDDGG r5:DGSTGTDX r6:GGCDXTDC
#066 Lv04 T18 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=905p(384c)+9o 488ms
  r0:CXCTXGTC r1:STSSGXGS r2:GGXCDGGC r3:DCTTSSTD r4:TDDCSCDG r5:DGSSCDGX r6:GGCDXTGC
#067 Lv04 T19 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=792p(384c)+9o 501ms
  r0:CXTGXTTC r1:STCDSSGS r2:GGSTXDXC r3:DCXSGSTD r4:TDTCDSDG r5:DGDTSDGX r6:GGCDXTGC
#068 Lv04 T20 [combat] reply={"m":7} -> move 7 | tok=816p(384c)+5o 391ms
  r0:CXTGXGCC r1:STCDSCGS r2:GGSTXSTC r3:DCXSSDGD r4:TDTCGTTG r5:DGDTSDGX r6:GGCDXTGC
#069 Lv04 T21 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=863p(384c)+9o 510ms
  r0:CXTGXGGC r1:STCDSCSS r2:GGSTXSTC r3:DCXSSDTD r4:TDTCGTCT r5:DGDTSDGX r6:GGCDXTTC
#070 Lv04 T22 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=779p(384c)+9o 487ms
  r0:CXTGSSGX r1:STCDXGGC r2:GGSTXCTC r3:DCXSSDTD r4:TDTCGTCT r5:DGDTSDGX r6:GGCDXTTC
#071 Lv04 T23 [combat] reply={"m":5} -> move 5 | tok=868p(384c)+5o 503ms
  r0:CXTSXCDX r1:STTSTSGC r2:GGCDSCTC r3:DCXTTDTD r4:TDTCGTCT r5:DGDTSDGX r6:GGCDXTTC
#072 Lv04 T24 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=777p(384c)+9o 480ms
  r0:CXTTGSDX r1:STTSXCDC r2:GGCSTSGC r3:DCXDSCTD r4:TDTCGDCT r5:DGDTSDGX r6:GGCDXTTC
#073 Lv04 T25 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=715p(384c)+9o 413ms
  r0:CTXCGSDX r1:SXTGXCDC r2:GGCXTSGC r3:DCXDSCTD r4:TDTCGDCT r5:DGDTSDGX r6:GGCDXTTC
#074 Lv04 T26 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=851p(384c)+9o 489ms
  r0:CCDCGSDX r1:TTXGXCDC r2:DXTXTSGC r3:TGXDSCTD r4:STTCGDCT r5:GGDTSDGX r6:GGCDXTTC
#075 Lv04 T26 [bounty_draft] reply={"p":2} -> pick 2 | tok=661p(384c)+5o 484ms
#076 Lv05 T01 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=1040p(384c)+9o 425ms
  r0:TTDGTSCD r1:CGXGDSTD r2:SGGCGXST r3:GXGGTGDG r4:SDSTGDSC r5:XDXSCSXX r6:TCTDCXCG
#077 Lv05 T02 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=883p(384c)+9o 506ms
  r0:TDSDDSCD r1:CTDDTSTD r2:SGXGDXST r3:GXGCTGDG r4:SDSTGDSC r5:XDXSCSXX r6:TCTDCXCG
#078 Lv05 T03 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=776p(384c)+9o 472ms
  r0:TSSXGSCD r1:CTSDTSTD r2:SGXGDXST r3:GXGCTGDG r4:SDSTGDSC r5:XDXSCSXX r6:TCTDCXCG
#079 Lv05 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=771p(384c)+9o 393ms
  r0:TSSXGSCG r1:CTSDTTCD r2:SGXGDXTD r3:GXGCTXXT r4:SDSTGGDG r5:XDXSCDSC r6:TCTDCSCG
#080 Lv05 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=736p(384c)+9o 423ms
  r0:TCXGTSXG r1:CSCXGSCD r2:STGDDXCD r3:GXXCTXXT r4:SDSTGGDG r5:XDXSCDSC r6:TCTDCSCG
#081 Lv05 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=788p(384c)+9o 479ms
  r0:GTXCCSXG r1:TSCGTSCD r2:STGXGXCD r3:GXGCTXXT r4:SDSTGGDG r5:XDXSCDSC r6:TCTDCSCG
#082 Lv05 T07 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=767p(384c)+9o 503ms
  r0:GTGCDSXG r1:TSDGTSCD r2:STTGGXCD r3:GXCCTXXT r4:SDSTGGDG r5:XDXSCDSC r6:TCTDCSCG
#083 Lv05 T08 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=753p(384c)+9o 503ms
  r0:GCGCDSXG r1:SSDGTSCD r2:STTGGXCD r3:GTCCTXXT r4:SDSTGGDG r5:XDXSCDSC r6:TCTDCSCG
#084 Lv05 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=719p(384c)+9o 497ms
  r0:DCCTDSXG r1:XSDSTSCD r2:STTXGXCD r3:GTCCTXXT r4:GDSTGGDG r5:XDXSCDSC r6:TCTDCSCG
#085 Lv05 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=750p(384c)+9o 495ms
  r0:DCCXTCSG r1:XSDSDSXD r2:STTXTSCD r3:GTCCGXCT r4:GDSTTXXD r5:XDXSCDSC r6:TCTDCSCG
#086 Lv05 T11 [combat] reply={"m":1} -> move 1 | tok=798p(384c)+5o 486ms
  r0:DCCGTTCG r1:XSDXTXXD r2:STTSDDCD r3:GTCXTXCT r4:GDSCGDXD r5:XDXSCDSC r6:TCTDCSCG
#087 Lv05 T12 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=740p(384c)+9o 580ms
  r0:DCSTTDSG r1:XSDGTXSG r2:STTSSGDD r3:GTCXTXXT r4:GDSCGDXD r5:XDXSCDSC r6:TCTDCSCG
#088 Lv05 T13 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=818p(384c)+9o 421ms
  r0:XTDGSCCG r1:DCSXGDSG r2:XCGTXXSD r3:GTDGTGDT r4:GDCCGDXD r5:XDXSCDSC r6:TCTDCSCG
#089 Lv05 T14 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=734p(384c)+9o 406ms
  r0:XTDXXSGC r1:DCSTCDTG r2:XCGXDXCG r3:GTDTSTSD r4:GDCCGGST r5:XDXSTTXD r6:TCTDCSSG
#090 Lv05 T15 [combat] reply={"m":5} -> move 5 | tok=864p(384c)+5o 494ms
  r0:XTGCXSGC r1:XGCXCDTG r2:DTCXDXCG r3:XDDTSTSD r4:GSSXGGST r5:GDGSTTXD r6:XGXDCSSG
#091 Lv05 T16 [combat] reply={"m":4} -> move 4 | tok=819p(384c)+5o 474ms
  r0:GTTXXSGC r1:XTGXCDTG r2:DGCCDXCG r3:XTCCSTSD r4:GSSTGGST r5:GDGSTTXD r6:XGXDCSSG
#092 Lv05 T17 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=876p(384c)+9o 410ms
  r0:GDTGGTGC r1:XXTCSSTG r2:DSGTCDCG r3:XGCGDXSD r4:GTCCSTST r5:GDGCGGXD r6:XGXDCSSG
#093 Lv05 T18 [combat] reply={"m":2} -> move 2 | tok=847p(384c)+5o 593ms
  r0:XTCDXTTG r1:GDCGGSCC r2:DSDCSTTC r3:XGTTCSSX r4:GTTGDDGD r5:GDGCSXCD r6:XGXDCSXG
#094 Lv05 T19 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=815p(384c)+9o 406ms
  r0:CGDDGCTG r1:CXDSDDCC r2:STTXXTTC r3:SSCGGXSX r4:XGDGDDGD r5:GTTCSXCD r6:DDGDCSXG
#095 Lv05 T20 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=791p(384c)+9o 490ms
  r0:CGCGTCXX r1:CXDSGGTG r2:STTXXTTC r3:SSCGGXSX r4:XGDGDDGD r5:GTTCSXCD r6:DDGDCSXG
#096 Lv05 T20 [power_draft] reply={"p":2} -> pick 2 | tok=687p(384c)+5o 500ms
#097 Lv06 T01 [combat] reply={"m":1} -> move 1 | tok=1055p(384c)+5o 493ms
  r0:XCGGTXXT r1:XCDSXXTX r2:GGDCDTGD r3:STGXDGDX r4:DDGCGCDC r5:TCTCSGCT r6:SCCXGCXC
#098 Lv06 T02 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=1026p(384c)+9o 479ms
  r0:XCGGTXGD r1:XCDSTXTT r2:GGDCDTGD r3:STGXDGDX r4:DDGCGCDC r5:TCTCSGCT r6:SCCXGCXC
#099 Lv06 T03 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=1065p(384c)+9o 492ms
  r0:XCGGDDGS r1:XCDSTSSD r2:GGDCDCSD r3:STGXDGDX r4:DDGCGCDC r5:TCTCSGCT r6:SCCXGCXC
#100 Lv06 T04 [combat] reply={"m":7} -> move 7 | tok=1025p(384c)+5o 500ms
  r0:SGXTDDGS r1:XGSGTSSD r2:XCCSDCSD r3:GDXXDGDX r4:STGCGCDC r5:TCTCSGCT r6:SCCXGCXC
#101 Lv06 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=909p(384c)+9o 407ms
  r0:SGXDSSGX r1:XGSTSXXD r2:XCCGTTGS r3:GDXXSCSG r4:STGCCGXS r5:TCTCSGDT r6:SCCXGCXC
#102 Lv06 T06 [combat] reply={"m":6} -> move 6 | tok=838p(384c)+5o 391ms
  r0:SGXSGDTX r1:XGTDSDXD r2:XCCGTTGS r3:GDXXSCSG r4:STGCCGXS r5:TCTCSGDT r6:SCCXGCXC
#103 Lv06 T07 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=832p(384c)+9o 411ms
  r0:TDCXTGGS r1:TGXDCSTX r2:XTCDGGXD r3:GGCGTCGG r4:SDXXSDXS r5:TTGCCDDT r6:SCTXSTXC
#104 Lv06 T08 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=805p(384c)+9o 499ms
  r0:GXTCSSGS r1:TDCXTGTX r2:TGXDCSXD r3:XTCDTCGG r4:GGCXSDXS r5:SDXCCDDT r6:SCGXSTXC
#105 Lv06 T09 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=824p(384c)+9o 507ms
  r0:XCTDSSGS r1:TDDSTGTX r2:TGSGCSXD r3:XTTCTCGG r4:GGCXSDXS r5:SDXDCDDT r6:SCGDSTXC
#106 Lv06 T10 [combat] reply={"m":5} -> move 5 | tok=835p(384c)+5o 471ms
  r0:GDSXDGGS r1:XSCGSSTX r2:TGSSTGXD r3:XTTGTSGG r4:GGCXSDXS r5:SDXDCDDT r6:SCGDSTXC
#107 Lv06 T10 [bounty_draft] reply={"p":1} -> pick 1 | tok=690p(384c)+5o 409ms
#108 Lv07 T01 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=954p(384c)+9o 499ms
  r0:SCDXCSCX r1:GSSTSSCC r2:XSDTCXGC r3:GDCDSXXT r4:GXCXGCCX r5:SSGTCTGG r6:TCGXDGTG
#109 Lv07 T02 [combat] reply={"m":8} -> move 8 | tok=960p(384c)+5o 491ms
  r0:SCDXCGST r1:GSSTSSCX r2:XSDTCSCC r3:GDCDSDTG r4:GXCXGCST r5:SSGTCTGG r6:TCGXDGTG
#110 Lv07 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=910p(384c)+9o 390ms
  r0:SDXCDTGG r1:GCDXXGST r2:XSSTGSCX r3:GSCTCDTG r4:GXCXGCST r5:SSGTCTGG r6:TCGXDGTG
#111 Lv07 T04 [combat] reply={"m":10} -> move 10 | tok=989p(384c)+5o 496ms
  r0:SDTGSTGG r1:GCDCDGST r2:XSSTSSCX r3:GSCTSDTG r4:GXCXDGST r5:SSGTGTGG r6:TCGXDGTG
#112 Lv07 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=859p(384c)+9o 503ms
  r0:SDTGTCCS r1:GCDCSDGG r2:XSSTDGGT r3:GSCTSTCX r4:GXCXDGTG r5:SSGTTSST r6:TCGXDDTG
#113 Lv07 T06 [combat] reply={"m":6} -> move 6 | tok=950p(384c)+5o 408ms
  r0:GCSGTCCS r1:GCTCSDGG r2:TXDTDGGT r3:CCSTSTCX r4:SDCCDGTG r5:SCGTTSST r6:TCGXDDTG
#114 Lv07 T07 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=884p(384c)+9o 496ms
  r0:GCSGTCCS r1:GSTCSDGG r2:TXDTDGGT r3:CSSTSTCX r4:SCDCDGTG r5:SCGTTSST r6:TXGXDDTG
#115 Lv07 T08 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=833p(384c)+9o 483ms
  r0:GXDXGTCS r1:GCSTSCGG r2:TSTGXSGT r3:CXDCSGCX r4:SCDCTGTG r5:SCGTTSST r6:TXGXDDTG
#116 Lv07 T09 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=838p(384c)+9o 403ms
  r0:SSDSGTCS r1:GTDTSCGG r2:GCSGXSGT r3:XXDCSGCX r4:SCDCTGTG r5:SSGTTSST r6:TXGXDDTG
#117 Lv07 T10 [combat] reply={"m":1} -> move 1 | tok=805p(384c)+5o 482ms
  r0:SSCDXCCS r1:GTCSXCGG r2:GCSTDSXT r3:XXSCGTCX r4:SCDCTCTG r5:SSGTTSST r6:TXGXDDTG
#118 Lv07 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=828p(384c)+9o 409ms
  r0:XDXDXCCS r1:CDTSXCGG r2:DTDTDSXT r3:XXSCGTCX r4:SCDCTCTG r5:SSGTTSST r6:TXGXDDTG
#119 Lv07 T12 [combat] reply={"m":1} -> move 1 | tok=831p(384c)+5o 387ms
  r0:CSSGXCCS r1:DGSDXCGG r2:XGDSDSXT r3:CDSCGTCX r4:SCDCTCTG r5:SSGTTSST r6:TXGXDDTG
#120 Lv07 T13 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=816p(384c)+9o 419ms
  r0:CSSGXCCS r1:DGDDXCGG r2:XGSDDSXT r3:CDXCGTCX r4:SCDCTCTG r5:SSGTTSST r6:TXGXDDTG
#121 Lv07 T14 [combat] reply={"m":1} -> move 1 | tok=822p(384c)+5o 524ms
  r0:DXXTTCCS r1:DSDGTCGG r2:GSTGCSXT r3:CGXDGTCX r4:SXCCTCTG r5:SSGTTSST r6:TXGXDDTG
#122 Lv07 T15 [combat] reply={"m":1} -> move 1 | tok=882p(384c)+5o 455ms
  r0:DCDDTCCS r1:SXXCTCGG r2:GSTSCSXT r3:CGXTDTCX r4:SXCCTCTG r5:SSGTTSST r6:TXGXDDTG
#123 Lv07 T16 [combat] reply={"m":3} -> move 3 | tok=869p(384c)+5o 660ms
  r0:DSCGSTGS r1:SCDXSCGG r2:GSTSTCXT r3:CGXSDSCX r4:SXCCDCTG r5:SSGTTSST r6:TXGXDDTG
#124 Lv07 T17 [combat] reply={"m":0} -> move 0 | tok=983p(384c)+5o 534ms
  r0:DSCGSGGS r1:SCDXSSGG r2:GSTSTSXT r3:CGXSDGSX r4:SXCCDTTG r5:SSGTTSST r6:TXGXDDTG
#125 Lv07 T18 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=916p(384c)+9o 407ms
  r0:DSGCTTDS r1:SXCDGXGG r2:GSTGCSXT r3:CSDTDGSX r4:SGCCDTTG r5:SSGTTSST r6:TXGXDDTG
#126 Lv07 T19 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=837p(384c)+9o 398ms
  r0:DGGCTTDS r1:STCDGXGG r2:GCTGCSXT r3:CXDTDGSX r4:GSCCDTTG r5:SXGTTSST r6:TXGXDDTG
#127 Lv07 T20 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=924p(384c)+9o 552ms
  r0:DTGCTTDS r1:SDCDGXGG r2:GCTGCSXT r3:CGGTDGSX r4:GTCCDTTG r5:SCGTTSST r6:TSGXDDTG
#128 Lv07 T21 [combat] reply={"m":9} -> move 9 | tok=977p(384c)+5o 447ms
  r0:DTGCSTDS r1:SDCDCXCG r2:GCTGCSDT r3:CGGTTGDX r4:GTCCGTGG r5:SCGTCSXS r6:TSGXTDSG
#129 Lv07 T21 [bounty_draft] reply={"p":2} -> pick 2 | tok=687p(384c)+5o 513ms
#130 Lv08 T01 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=955p(384c)+9o 463ms
  r0:GGCDCCST r1:DDGGCSSX r2:CTTCXDDT r3:SCSCXTGD r4:CXTTGSXD r5:TTCSXGTC r6:SDSGDDGG
#131 Lv08 T02 [combat] reply={"m":5} -> move 5 | tok=946p(384c)+5o 512ms
  r0:SXSCSTXS r1:DDCDGGDT r2:CTTGCCDT r3:SCSCGTGD r4:CXTTDSXD r5:TTCSGGTC r6:SDSGDDGG
#132 Lv08 T03 [combat] reply={"m":0} -> move 0 | tok=978p(384c)+5o 476ms
  r0:SDXTTDDS r1:SGTGSXXT r2:CDSCSTDT r3:STTDGTDD r4:DXTTDSXD r5:TTCSGGTC r6:SDSGDDGG
#133 Lv08 T04 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=995p(384c)+9o 386ms
  r0:STTXXCDS r1:SGXGGTXX r2:CDSDTCDT r3:STTDCGCD r4:DXTTDSTD r5:TTCSGGTC r6:SDSGDDGG
#134 Lv08 T05 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=931p(384c)+9o 422ms
  r0:SCTCTGXS r1:STTSTCDX r2:CGXGGTXT r3:SDSDTGDD r4:DXTDDSTD r5:TTCSGGTC r6:SDSGDDGG
#135 Lv08 T06 [combat] reply={"m":4} -> move 4 | tok=934p(384c)+5o 472ms
  r0:SCTCSGXS r1:STTSDCDX r2:CGXGDGXT r3:SDSDXGDD r4:DXTDDSTD r5:TTCSGGTC r6:SDSGDDGG
#136 Lv08 T07 [combat] reply={"m":1} -> move 1 | tok=959p(384c)+5o 393ms
  r0:SCTCSGXS r1:STTSGCDX r2:CGXGDGXT r3:SDSXXGDD r4:DXTDSSTD r5:TTCSGGTC r6:SDSGDDGG
#137 Lv08 T08 [combat] reply={"t":0,"m":12} -> tmove 0 12 | tok=998p(384c)+9o 413ms
  r0:SCTCSSXS r1:STTSCGDX r2:CGXGDDXT r3:SDSXXTDD r4:DXTDSSTD r5:TTCSGGTC r6:SDSGDDGG
#138 Lv08 T09 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=891p(384c)+9o 487ms
  r0:SCTSCXGT r1:STTSTCDS r2:CGXCTDDX r3:SDSGCGXT r4:DXTXXTTD r5:TTCDSSTC r6:SDSSDDGG
#139 Lv08 T10 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=918p(384c)+9o 417ms
  r0:SCDTDTGT r1:STTXXTDS r2:CGTGTXDX r3:SDXSCCXT r4:DTSSTDTD r5:TTCCTGTC r6:SDSGCTGG
#140 Lv08 T11 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=903p(384c)+9o 493ms
  r0:SGDDXXGT r1:SCGCGTDS r2:CGTGTTDX r3:SDXSCCXT r4:DTSSTDTD r5:TTCCTGTC r6:SDSGCTGG
#141 Lv08 T12 [combat] reply={"m":14} -> move 14 | tok=1045p(384c)+5o 476ms
  r0:SGDDXXCD r1:CCGCXCXT r2:DGTGGXGS r3:DCXSTTDX r4:CTSSCTDT r5:TTCCTCXD r6:SDSGCDTC
#142 Lv08 T13 [combat] reply={"m":2} -> move 2 | tok=1041p(384c)+5o 418ms
  r0:SGSCDCCD r1:CCDDCCXT r2:DGGCDGGS r3:DCTGXXDX r4:CTXSXCDT r5:TTSSGXXD r6:SDSGTDTC
#143 Lv08 T14 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=948p(384c)+9o 394ms
  r0:SGTDSDCD r1:CCSGCCXT r2:DGGCDGGS r3:DCTGXXDX r4:CTXSXCDT r5:TTSSGXXD r6:SDSGTDTC
#144 Lv08 T15 [combat] reply={"t":1,"m":12} -> tmove 1 12 | tok=976p(384c)+9o 400ms
  r0:SSTTSDTD r1:GDTTDTCT r2:DDSDSDXS r3:DSTGDGGX r4:CTXSXXDT r5:TTSSGCDD r6:SDSGTDTC
#145 Lv08 T16 [combat] reply={"m":4} -> move 4 | tok=1041p(384c)+5o 490ms
  r0:SGSCCXTD r1:DDTCXDCT r2:SSCGSGXS r3:GDCXGXGX r4:DSTGDGDT r5:CTXSGCDD r6:SDSGTDTC
#146 Lv08 T16 [bounty_draft] reply={"p":1} -> pick 1 | tok=688p(384c)+5o 396ms
#147 Lv09 T01 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=929p(384c)+9o 489ms
  r0:TCXTCXSS r1:GDTGGCDC r2:GTXSTCCX r3:STTCGSGT r4:TGSXCTTC r5:SXGCSSXS r6:CXCDXXTC
#148 Lv09 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=899p(384c)+9o 512ms
  r0:TCGXDDGS r1:GDXTTDSC r2:GTTGXGDX r3:STXSGTCT r4:TGTCTSGC r5:SXSXGTTS r6:CXGDSSTC
#149 Lv09 T03 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=859p(384c)+9o 496ms
  r0:TTDSDCGS r1:GCGXTSSC r2:GDXGXSGX r3:STXSGTCT r4:TGTCTSGC r5:SXSXGTTS r6:CXGDSSTC
#150 Lv09 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=852p(384c)+9o 504ms
  r0:SDDSDCGS r1:GCCGTSSC r2:GDCGXSGX r3:STDSGTCT r4:TGTCTSGC r5:SXSXGTTS r6:CXGDSSTC
#151 Lv09 T05 [combat] reply={"m":6} -> move 6 | tok=906p(384c)+5o 487ms
  r0:DCCXSCGS r1:SXTGTSSC r2:GCGGXSGX r3:GDDSGTCT r4:SGDCTSGC r5:SXSXGTTS r6:CXGDSSTC
#152 Lv09 T06 [combat] reply={"m":0} -> move 0 | tok=872p(384c)+5o 414ms
  r0:DCCXCGDD r1:SXTGTSSC r2:GCGGXXDC r3:GDDSGCSX r4:SGDCTGCT r5:SXSXGDTS r6:CXGDSSTC
#153 Lv09 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=934p(384c)+9o 463ms
  r0:XSGSXGDD r1:XXDGTSSC r2:SXTGXXDC r3:TCGSGCSX r4:SSDCTGCT r5:SXSXGDTS r6:CXGDSSTC
#154 Lv09 T08 [combat] reply={"m":0} -> move 0 | tok=842p(384c)+5o 411ms
  r0:TXCDXGDD r1:XGDDTSSC r2:SGTSXXDC r3:TCGSGCSX r4:SSDCTGCT r5:SXSXGDTS r6:CXGDSSTC
#155 Lv09 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=844p(384c)+9o 431ms
  r0:CGDCXGDD r1:CTCDTSSC r2:STTSXXDC r3:TXGSGCSX r4:SGDCTGCT r5:TGSXGDTS r6:CCGDSSTC
#156 Lv09 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=829p(384c)+9o 451ms
  r0:XXGCXGDD r1:CSDDTSSC r2:CDCSXXDC r3:SXGSGCSX r4:SGDCTGCT r5:TGSXGDTS r6:CCGDSSTC
#157 Lv09 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=806p(384c)+9o 414ms
  r0:XGTXXGDD r1:CTGCTSSC r2:CDCSXXDC r3:STXSGCSX r4:SXDCTGCT r5:TSSXGDTS r6:CCGDSSTC
#158 Lv09 T12 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=852p(384c)+9o 513ms
  r0:CXGDXGDD r1:XTCXTSSC r2:CGTCXXDC r3:CTGSGCSX r4:SDCSTGCT r5:TTDCGDTS r6:CCGDSSTC
#159 Lv09 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=912p(384c)+9o 642ms
  r0:DXGDXGDD r1:STCTGSSC r2:TGTCSXDC r3:XTGSXCSX r4:SDCSSTCT r5:TTDCXDTS r6:CCGDSSTC
#160 Lv09 T14 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=874p(384c)+9o 516ms
  r0:GTDDSXTD r1:DXGTXGSC r2:SGCCGSXC r3:XTGSSXDX r4:SDCSXCDT r5:TTDCSCSS r6:CCGDXDDC
#161 Lv09 T15 [combat] reply={"m":9} -> move 9 | tok=931p(384c)+5o 430ms
  r0:GTDDSGXG r1:DXGDTDTD r2:SGCTDXSC r3:XTGCCGDC r4:SDCSGCDT r5:TTDCSCSS r6:CCGDXDDC
#162 Lv09 T16 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=841p(384c)+9o 508ms
  r0:GTGSSGXT r1:DXDSCXDG r2:SGGDSGGD r3:XTCDTDTC r4:SDGTDXXC r5:TTDSGGTT r6:CCGDXDSC
#163 Lv09 T17 [combat] reply={"m":0} -> move 0 | tok=812p(384c)+5o 467ms
  r0:GTGSSDXG r1:DXDSCGDC r2:SGGDSGGD r3:XTCDTDTT r4:SDGTDXXG r5:TTDSGGTD r6:CCGDXDST
#164 Lv09 T18 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=758p(384c)+9o 402ms
  r0:GTGXSSCC r1:DXSCCDXG r2:SGGXSGDC r3:XTCSDGGD r4:SDGTDXXG r5:TTDSGGTD r6:CCGDXDST
#165 Lv09 T19 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=806p(384c)+9o 522ms
  r0:GTGSTXDT r1:DXSCCSCC r2:SGGXSDXG r3:XTCSDGDC r4:SDGTDXXD r5:TTDSGGTD r6:CCGDXDST
#166 Lv09 T20 [combat] reply={"m":4} -> move 4 | tok=828p(384c)+5o 456ms
  r0:GTDGSXGT r1:DXGXDTDC r2:SGGTXXCG r3:XTCSTSXC r4:SDGCCGDD r5:TTDSGGTD r6:CCGDXDST
#167 Lv09 T21 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=792p(384c)+9o 414ms
  r0:GTCDCXGT r1:DXGTCXDC r2:SGDGSTCG r3:XTCTDSXC r4:SDDSTGDD r5:TTDSGGTD r6:CCGDXDST
#168 Lv09 T22 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=812p(384c)+9o 490ms
  r0:GDDSCXGX r1:DTCDCXDC r2:SXDTSTGX r3:XTCTDSXT r4:SDDSTGDD r5:TTDSGGTD r6:CCGDXDST
#169 Lv09 T23 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=821p(384c)+9o 385ms
  r0:XSTXCXGX r1:GTCSCXDC r2:STDDSTGX r3:XXDTDSXT r4:SDCSTGDD r5:TTCSGGTD r6:CCGDXDST
#170 Lv09 T24 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=783p(384c)+9o 419ms
  r0:XCGXCXGX r1:GTXSCXDC r2:SSCDSTGX r3:XXSTDSXT r4:SDCSTGDD r5:TTDSGGTD r6:CGDDXDST
#171 Lv09 T25 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=791p(384c)+9o 497ms
  r0:GCSXCXGX r1:CTDSCXDC r2:XCGDSTGX r3:GTCTDSXT r4:SDCSTGDD r5:TTDSGGTD r6:CGDDXDST
#172 Lv09 T26 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=803p(384c)+9o 493ms
  r0:GXDXCXGX r1:TXDSCXDC r2:XSTDSTGX r3:GTSTDSXT r4:SCDSTGDD r5:TTGSGGTD r6:CGCDXDST
#173 Lv09 T27 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=771p(384c)+9o 392ms
  r0:GDGXCXGX r1:TXDSCXDC r2:SGXTSTGX r3:GTSTDSXT r4:SCDSTGDD r5:TTGSGGTD r6:CGCDXDST
#174 Lv09 T28 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=851p(384c)+9o 404ms
  r0:SXGTXCGX r1:GDGSCXDC r2:TXDDCXGX r3:SGXSSTXT r4:GTTXDSDD r5:SCDSTGTD r6:CGCDXDST
#175 Lv09 T28 [bounty_draft] reply={"p":1} -> pick 1 | tok=682p(384c)+5o 383ms
#176 Lv10 T01 [combat] reply={"m":4} -> move 4 | tok=925p(512c)+5o 415ms
  r0:TGXTTGGC r1:CDTTDGXT r2:GXGSXDGC r3:GSDDCGCT r4:TTGSXGSC r5:CCTCCDDX r6:DDGXSTTX
#177 Lv10 T02 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=882p(384c)+9o 408ms
  r0:TGXTTSGC r1:CDTTDDXT r2:GXGSXGDC r3:GSDDCGCT r4:TTGSXSSC r5:CCTCCDDX r6:DDGXSTTX
#178 Lv10 T03 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=845p(384c)+9o 462ms
  r0:TGCDSSGT r1:CDXTDDXT r2:GXGSXGDS r3:GSDDCGTC r4:TTGSXSST r5:CCTCCDDX r6:DDGXSTTX
#179 Lv10 T04 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=816p(384c)+9o 419ms
  r0:TGXSXDGT r1:CDCSTSXT r2:GXXGSGDS r3:GSGSXGTC r4:TTDDCSST r5:CTGSXDDX r6:DDGXSTTX
#180 Lv10 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=837p(384c)+9o 392ms
  r0:TGCCSDGT r1:CDCDSDXT r2:GXXTTSDS r3:GSGXXGTC r4:TTDDCSST r5:CTGSXDDX r6:DDGXSTTX
#181 Lv10 T06 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=850p(384c)+9o 495ms
  r0:GTTCCDGT r1:STDDGDXT r2:TGXCGSDS r3:CDXDXGTC r4:GXGDCSST r5:GSDSXDDX r6:CTDXSTTX
#182 Lv10 T07 [combat] reply={"m":0} -> move 0 | tok=848p(384c)+5o 431ms
  r0:GTGSCDGT r1:GDXSGDXT r2:STSCGSDS r3:GTSDXGTC r4:SGXDCSST r5:TSTSXDDX r6:CTTXSTTX
#183 Lv10 T08 [combat] reply={"m":4} -> move 4 | tok=857p(384c)+5o 480ms
  r0:GXGSTDGT r1:GTXSCDXT r2:STSCXSDS r3:GDSDCXTC r4:SGXDCSST r5:TSTSXDDX r6:CTTXSTTX
#184 Lv10 T09 [combat] reply={"m":0} -> move 0 | tok=818p(384c)+5o 485ms
  r0:GXGSGDGT r1:GTXSCDXT r2:STSXGSDS r3:GDSDCXTC r4:SGXDTSST r5:TSTSXDDX r6:CTTXSTTX
#185 Lv10 T10 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=872p(384c)+9o 509ms
  r0:XGXSGDGT r1:GXCXCDXT r2:GTDXGSDS r3:STGDCXTC r4:SDXDTSST r5:TSTSXDDX r6:CTTXSTTX
#186 Lv10 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=834p(384c)+9o 394ms
  r0:DXSCGDGT r1:SXCTCDXT r2:TTDTGSDS r3:STGDCXTC r4:SDXDTSST r5:TSTSXDDX r6:CTTXSTTX
#187 Lv10 T12 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=801p(384c)+9o 453ms
  r0:CSCSCDGT r1:DXXSGDXT r2:SXSCGSDS r3:TTDDCXTC r4:STGDTSST r5:SDXSXDDX r6:CSTXSTTX
#188 Lv10 T13 [combat] reply={"m":7} -> move 7 | tok=937p(384c)+5o 396ms
  r0:XSGGDDGT r1:XXCSCDXT r2:DXXSGSDS r3:CTSCGXTC r4:DTDDCSST r5:TDGDTDDX r6:CSTSSTTX
#189 Lv10 T14 [combat] reply={"m":1} -> move 1 | tok=944p(384c)+5o 529ms
  r0:CTDXDDGT r1:XSGGCDXT r2:XXCSGSDS r3:DXXSGXTC r4:CTSCCSST r5:TTGDTDDX r6:CSTSSTTX
#190 Lv10 T15 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=904p(384c)+9o 499ms
  r0:CGDXDDGT r1:STGGCDXT r2:SDCSGSDS r3:DDXSGXTC r4:CSSCCSST r5:TCGDTDDX r6:CSTSSTTX
#191 Lv10 T16 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=863p(384c)+9o 482ms
  r0:TDDXDDGT r1:XGDCSDXT r2:TTGSCSDS r3:SDCSDXTC r4:CDXCCSST r5:STGDTDDX r6:DSTSSTTX
#192 Lv10 T17 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=887p(384c)+9o 499ms
  r0:TDCXXCDT r1:XGDGDTGT r2:TTDXDCXS r3:SDGDSSDC r4:CDSGCXTT r5:STGCTSSX r6:DSTCSTTX
#193 Lv10 T18 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=830p(384c)+9o 491ms
  r0:TDGSXCDT r1:XGGCSTGT r2:TTCTXCXS r3:SDDTDSDC r4:CDGXSXTT r5:STSXTSSX r6:DSTDSTTX
#194 Lv10 T19 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=782p(384c)+9o 490ms
  r0:TDGSTXSS r1:XGGCDGTC r2:TTCTSCDX r3:SDDTSTGT r4:CDGXXCTT r5:STSXDSDS r6:DSTDSXTC
#195 Lv10 T20 [combat] reply={"m":1} -> move 1 | tok=856p(384c)+5o 501ms
  r0:SGCSTXSS r1:TDGCDGTC r2:XGCCSCDX r3:SDDTSTGT r4:CDDXXCTT r5:STSXDSDS r6:DSTDSXTC
#196 Lv10 T21 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=796p(384c)+9o 431ms
  r0:SSTCTXSS r1:TTGSDGTC r2:XGGCSCDX r3:SDSTSTGT r4:CDCXXCTT r5:STSXDSDS r6:DSTDSXTC
#197 Lv10 T22 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=828p(384c)+9o 563ms
  r0:CSTGGTSS r1:SSGCDGTC r2:GCGCSCDX r3:SDSTSTGT r4:CDCXXCTT r5:STSXDSDS r6:DSTDSXTC
#198 Lv10 T22 [power_draft] reply={"p":1,"r":0} -> pick 1 0 | tok=721p(384c)+9o 423ms
#199 Lv11 T01 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=1002p(384c)+9o 467ms
  r0:SXTTXTGD r1:TTCGGCGG r2:XXSXGCCX r3:XDSSDTGG r4:SSTSDXSS r5:SXDGGCDD r6:CTSGXDGG
#200 Lv11 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=976p(384c)+9o 429ms
  r0:XSXDDTGD r1:SXXTXCGG r2:TTGXGCCX r3:XXTSDTGG r4:XDCTDXSS r5:SXDGGCDD r6:CTSGXDGG
#201 Lv11 T03 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=963p(384c)+9o 483ms
  r0:XCCSCTGD r1:SSXDDCGG r2:TTGTGCCX r3:XXTSDTGG r4:XDCTDXSS r5:SXDGGCDD r6:CTSGXDGG
#202 Lv11 T04 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=953p(384c)+9o 408ms
  r0:TCSXCTGD r1:XCCSDCGG r2:SSXDGCCX r3:XXGSDTGG r4:XDCTDXSS r5:SXDGGCDD r6:CTSGXDGG
#203 Lv11 T05 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=930p(384c)+9o 479ms
  r0:TCSXCTXD r1:DCCSDCSG r2:CSXGCCDX r3:TXGSTTCG r4:SDCTCXSS r5:SXDGGCDD r6:CTSGXDGG
#204 Lv11 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=894p(384c)+9o 387ms
  r0:TCSDCDGG r1:DCCXDGTD r2:CSXSCSXG r3:TXGGDTSX r4:SDCSCCDG r5:SXDGGXSS r6:CTSGXCGG
#205 Lv11 T07 [combat] reply={"m":2} -> move 2 | tok=976p(384c)+5o 396ms
  r0:TCSCDSGG r1:DCCXCGTD r2:CSSDCSXG r3:TXGGDTSX r4:SDCSCCDG r5:SXDGGXSS r6:CTSGXCGG
#206 Lv11 T08 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=907p(384c)+9o 422ms
  r0:TGDTXSGG r1:DCCXDGTD r2:CSDDCSXG r3:TXGGDTSX r4:SDCSCCDG r5:SXDGGXSS r6:CTSGXCGG
#207 Lv11 T09 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=859p(384c)+9o 392ms
  r0:TGGCDTDC r1:DCDTXSTD r2:CSCXCSXG r3:TXGGDTSX r4:SDCSCCDG r5:SXDGGXSS r6:CTSGXCGG
#208 Lv11 T10 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=897p(384c)+9o 477ms
  r0:TGGCDXXC r1:DCDTXSGD r2:CSCXCXTG r3:TXGGDTDX r4:SDCSCCXG r5:SXDGGXSS r6:CTSGXCGG
#209 Lv11 T11 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=838p(384c)+9o 507ms
  r0:GCDCDTXC r1:TGGTSDGD r2:DSDXCCTG r3:TXGGDTDX r4:SDCSCCXG r5:SXDGGXSS r6:CTSGXCGG
#210 Lv11 T12 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=946p(384c)+9o 531ms
  r0:GCXSDDXC r1:TGDSSGGD r2:DSDTXSTG r3:TXGSCTDX r4:SDGXGDXG r5:SXSGSTSS r6:CTSTGCGG
#211 Lv11 T13 [combat] reply={"m":5} -> move 5 | tok=956p(384c)+5o 473ms
  r0:GCXSXDSX r1:TGDSSXXC r2:DSDTXSTD r3:TXGSCTDX r4:SDGXGDXG r5:SXSGSTSS r6:CTSTGCGG
#212 Lv11 T14 [combat] reply={"m":4} -> move 4 | tok=866p(384c)+5o 482ms
  r0:GCXSGGDX r1:TGDTSDSC r2:DSDCXSTD r3:TXGTCTDX r4:SDGXGDXG r5:SXSGSTSS r6:CTSTGCGG
#213 Lv11 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=840p(384c)+9o 435ms
  r0:GCXSGXTX r1:TGDTSGDX r2:DSDCXDSC r3:TXGTCSTD r4:SDGXGTDX r5:SXSGTDXG r6:CTSTGCGG
#214 Lv11 T15 [bounty_draft] reply={"p":0} -> pick 0 | tok=717p(384c)+5o 461ms
#215 Lv12 T01 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=991p(384c)+9o 418ms
  r0:TCCSTGSS r1:DTDDXSCD r2:TXSSCTXT r3:CCTTXXSG r4:DSTCTDXC r5:XSXXSXDT r6:SGDDSSXT
#216 Lv12 T02 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=914p(384c)+9o 488ms
  r0:TTSXDDXS r1:DCDCDDSD r2:TTCSTGCT r3:CXDDXSSG r4:DCSSCDXC r5:SSTCSXDT r6:SGDDSSXT
#217 Lv12 T03 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=891p(384c)+9o 488ms
  r0:DDXCGCTS r1:DCSXSDCD r2:TTDCDDST r3:CXCSTGCG r4:DCSSXSTC r5:SSTCCDST r6:SGDDSDCT
#218 Lv12 T04 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=940p(384c)+9o 409ms
  r0:DDXXCCTS r1:DCTDGDCD r2:TTXCGDST r3:CXSXSGCG r4:DCDCDXTC r5:SSCSTDST r6:SGTCCSCT
#219 Lv12 T05 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=937p(384c)+9o 485ms
  r0:GDDSCCTS r1:TXSDGDCD r2:DSXSGDST r3:DDTSSGCG r4:CCSGDXTC r5:DCDXTDST r6:SGTDCSCT
#220 Lv12 T06 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=863p(384c)+9o 480ms
  r0:GDDXCCTS r1:TXDSGDCD r2:DSXXGDST r3:DDTTSGCG r4:CCSGDXTC r5:DCDXTDST r6:SGTDCSCT
#221 Lv12 T07 [combat] reply={"m":10} -> move 10 | tok=962p(384c)+5o 391ms
  r0:GTXXSCTS r1:TDDXDDCD r2:DSDSTDST r3:DDTTCSCG r4:CCSGDXTC r5:DCDXTDST r6:SGTDCSCT
#222 Lv12 T08 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=905p(384c)+9o 429ms
  r0:CCGGCCTS r1:GTXDSDCD r2:TDSXDDST r3:DSDSCSCG r4:CCSGDXTC r5:DCDXTDST r6:SGTDCSCT
#223 Lv12 T09 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=891p(384c)+9o 493ms
  r0:STDSDGTS r1:CSGXXSCD r2:CTCTSDST r3:TTXXCSCG r4:CCSGDXTC r5:DCDXTDST r6:SGTDCSCT
#224 Lv12 T10 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=859p(384c)+9o 479ms
  r0:STDSSTXS r1:CSGXDGTD r2:CTCTXDCT r3:TTXXCSCG r4:CCSGDXTC r5:DCDXTDST r6:SGTDCSCT
#225 Lv12 T11 [combat] reply={"m":4} -> move 4 | tok=855p(384c)+5o 401ms
  r0:XTDGSTXS r1:DSGCDGTD r2:GTCCTDCT r3:STXSCSCG r4:TCSGDXTC r5:DCDXTDST r6:SGTDCSCT
#226 Lv12 T12 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=822p(384c)+9o 475ms
  r0:XTDCSTXG r1:DSGXDGSC r2:GTCXTDTG r3:STXGSSXS r4:TCSGDXTD r5:DCDXTDST r6:SGTDCSCG
#227 Lv12 T13 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=838p(384c)+9o 410ms
  r0:XCDTSTXG r1:DDGXDGSC r2:GSCDTDTG r3:SSGCSSXS r4:TCSGDXTD r5:DCDXTDST r6:SGTDCSCG
#228 Lv12 T14 [combat] reply={"m":3} -> move 3 | tok=944p(384c)+5o 489ms
  r0:TCSTGCXG r1:XSCDDTSC r2:SCGCSGTG r3:GSCXDDXS r4:TDGCDXTD r5:DSDSTDST r6:SGTDCSCG
#229 Lv12 T15 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=969p(384c)+9o 513ms
  r0:TTSTSCXG r1:XSCDCTSC r2:CTGCXGTG r3:GCCXGDXS r4:TDGCDXTD r5:DSDSSTST r6:SGTDCSCG
#230 Lv12 T16 [combat] reply={"m":3} -> move 3 | tok=902p(384c)+5o 472ms
  r0:TGXTGXSG r1:XTTDTCXC r2:CSCTCTSG r3:GTGDXGTS r4:TDGXGDXD r5:DSDCDXTT r6:SGTDCTCG
#231 Lv12 T17 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=821p(384c)+9o 402ms
  r0:TCDCGXSG r1:XGTGGCXC r2:CSXDDTSG r3:GTGDXGTS r4:TDGXGDXD r5:DSDCDXTT r6:SGTDCTCG
#232 Lv12 T18 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=1004p(384c)+9o 421ms
  r0:GSCTDXSG r1:TXCCGCXC r2:XGDGGTSG r3:CSTDDGTS r4:GTGDGDXD r5:TSGCDXTT r6:SGTDCTCG
#233 Lv12 T19 [combat] reply={"m":1} -> move 1 | tok=879p(384c)+5o 468ms
  r0:GSCSDXSG r1:TXCGGCXC r2:XGDXGTSG r3:CSTSDGTS r4:GTGTGDXD r5:TSGCCXTT r6:SGTGCTCG
#234 Lv12 T20 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=926p(384c)+9o 416ms
  r0:GSCSTXSG r1:TXCGTCXC r2:XGDXCTSG r3:CSTSTDTS r4:GTGTDDXD r5:TSGCCXTT r6:SGTGCTCG
#235 Lv12 T21 [combat] reply={"m":5} -> move 5 | tok=916p(384c)+5o 501ms
  r0:GSCSCXSG r1:TXCGDCXC r2:XGDXCCSG r3:CSTSDDTS r4:GTGTDDXD r5:TSGCCXTT r6:SGTGCTCG
#236 Lv12 T21 [bounty_draft] reply={"p":2} -> pick 2 | tok=717p(384c)+5o 410ms
#237 Lv13 T01 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=886p(384c)+9o 483ms
  r0:SDCSDXGT r1:DDTSXSTC r2:CGGDTGXG r3:TDTXCXXC r4:TGXGCGDT r5:CSXSXDCG r6:GTCSTTDX
#238 Lv13 T02 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=947p(384c)+9o 403ms
  r0:SDXDDXGT r1:DDCDXSTC r2:CGDXTGXG r3:TDCTCXXC r4:TGTGCGDT r5:CSGSXDCG r6:GTCSTTDX
#239 Lv13 T03 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=902p(384c)+9o 404ms
  r0:XGDTDXGT r1:SDXDXSTC r2:CGCXTGXG r3:TDCTCXXC r4:TGTGCGDT r5:CSGSXDCG r6:GTCSTTDX
#240 Lv13 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=884p(384c)+9o 481ms
  r0:TDXXCXGT r1:SCSGTSTC r2:GGSXTGXG r3:TDCTCXXC r4:TGTGCGDT r5:CSGSXDCG r6:GTCSTTDX
#241 Lv13 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=959p(384c)+9o 482ms
  r0:TDCSSCXT r1:SCSGXCGC r2:GGSXCSTG r3:TDCCTGXC r4:TGTGCGDT r5:CSGSXDCG r6:GTCSTTDX
#242 Lv13 T06 [combat] reply={"m":8} -> move 8 | tok=980p(384c)+5o 421ms
  r0:TDXTDCXT r1:SCDCSCGC r2:GGTGCSTG r3:TDCCTGXC r4:TGTGCGDT r5:CSGSXDCG r6:GTCSTTDX
#243 Lv13 T07 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=1001p(384c)+9o 503ms
  r0:TDXGDCTT r1:SCDCSCDC r2:GGTGGSXG r3:TDCTTGXC r4:TGTGCGGT r5:CSGSXCTG r6:GTCSTTXX
#244 Lv13 T08 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=1020p(384c)+9o 474ms
  r0:TDXGSDTT r1:SCDCDXCX r2:GGTGSGDD r3:TDCTGXGG r4:TGTGTSGC r5:CSGSCGTT r6:GTCSXCDX
#245 Lv13 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=885p(384c)+9o 509ms
  r0:TDXGDDTG r1:SCDCSDTT r2:GGTGDXCX r3:TDCTSXDD r4:TGTGTSGC r5:CSGSCGTT r6:GTCSXCDX
#246 Lv13 T10 [combat] reply={"m":1} -> move 1 | tok=871p(384c)+5o 420ms
  r0:TDXGGTSS r1:SCDCCDTG r2:GGTGDXCX r3:TDCTCXDD r4:TGTGTSGC r5:CSGSCGTT r6:GTCSXCDX
#247 Lv13 T11 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=953p(384c)+9o 502ms
  r0:GDXGGTSS r1:TDXCCDTG r2:SGCTDXCX r3:TTCTCXDD r4:TGTGTSGC r5:CSGSCGTT r6:GTCSXCDX
#248 Lv13 T12 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=950p(384c)+9o 446ms
  r0:DGDTGTSS r1:GDXGCDTG r2:TDXCDXCX r3:SGCTCXDD r4:TGCGTSGC r5:CSGSCGTT r6:GTCSXCDX
#249 Lv13 T13 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=856p(384c)+9o 406ms
  r0:XGCXGTSS r1:DCCTCDTG r2:TDXGDXCX r3:SDTCCXDD r4:TGDTTSGC r5:CSXSCGTT r6:GTXSXCDX
#250 Lv13 T14 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=814p(384c)+9o 596ms
  r0:XXDDGTSS r1:DSCXTDTG r2:TCXGDXCX r3:SXTCCXDD r4:TGGTTSGC r5:CSXSCGTT r6:GTXSXCDX
#251 Lv13 T15 [combat] reply={"m":4} -> move 4 | tok=962p(384c)+5o 404ms
  r0:XXDDTCXT r1:DSCXGGSS r2:TCXGDCSG r3:SXTCCXCX r4:TGGTTCGC r5:CSXSCGTT r6:GTXSXCDX
#252 Lv13 T16 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=878p(384c)+9o 428ms
  r0:XXDDTSXT r1:DSCDTTSS r2:TCXXGDSG r3:SXTGDCXX r4:TGGTTGGC r5:CSXSCGTT r6:GTXSXCDX
#253 Lv13 T17 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=914p(384c)+9o 497ms
  r0:XGTCDSXT r1:DSGGTTSS r2:TXTXTDSG r3:SSDDGCXX r4:TCTDDGGC r5:CSDSCGTT r6:GTCSXCDX
#254 Lv13 T18 [combat] reply={"m":4} -> move 4 | tok=849p(384c)+5o 482ms
  r0:XGDSDSDT r1:DSTCSTGS r2:TXGGCXCG r3:SSTXDDGX r4:TCTDTCXC r5:CSDSCGTT r6:GTCSXCDX
#255 Lv13 T19 [combat] reply={"t":2,"m":6} -> tmove 2 6 | tok=930p(384c)+9o 509ms
  r0:XGDSCDGT r1:DSTSCCDS r2:TXGCDCGG r3:SSTGSXGX r4:TCDXDSXC r5:CSDSGXTT r6:GTCSXDDX
#256 Lv13 T19 [bounty_draft] reply={"p":1} -> pick 1 | tok=709p(384c)+5o 464ms
#257 Lv14 T01 [combat] reply={"t":2,"m":3} -> tmove 2 3 | tok=991p(384c)+9o 419ms
  r0:TSDTXXGX r1:DCDSCSSD r2:GSTXTSTT r3:DXXTTCCG r4:GCGDGGDD r5:XGGTSGDX r6:XCTCGSTS
#258 Lv14 T02 [combat] reply={"t":2,"m":8} -> tmove 2 8 | tok=987p(384c)+9o 468ms
  r0:TDTXXGGX r1:DSSCTXSD r2:GCCTXSTT r3:DSTTCSCG r4:GCCSTCDD r5:XGGTSGDX r6:XCTCGSTS
#259 Lv14 T03 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=1057p(384c)+9o 419ms
  r0:TDTSXGGX r1:DSSXTXSD r2:GCCTXSTT r3:DSTGCSCG r4:GCCXSCDD r5:XGGCSGDX r6:XCTCGSTS
#260 Lv14 T04 [combat] reply={"t":2,"m":8} -> tmove 2 8 | tok=992p(384c)+9o 417ms
  r0:TXTSSDGX r1:DXCDGGSD r2:GDGCXSTT r3:DSTGCSCG r4:GCCXSCDD r5:XGGCSGDX r6:XCTCGSTS
#261 Lv14 T05 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=1025p(384c)+9o 457ms
  r0:TTSCTSGX r1:DGTDGCSD r2:GSCDXCTT r3:DDGXCDCG r4:GSTDXGDD r5:XGGCSGDX r6:XCTGGSTS
#262 Lv14 T06 [combat] reply={"t":2,"m":5} -> tmove 2 5 | tok=1035p(384c)+9o 422ms
  r0:SXCTGDGX r1:TTSSCSSD r2:DGSCTCTT r3:GSTXTDCG r4:DDGCGGDD r5:XSTCSGDX r6:XCTGGSTS
#263 Lv14 T07 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=902p(384c)+9o 413ms
  r0:GCTSSGXX r1:SCXXTSTX r2:DDCXGXGD r3:GSGDGDST r4:DTTCTSTG r5:XDGDTGDX r6:XCSGGSTS
#264 Lv14 T08 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=904p(384c)+9o 480ms
  r0:GCTSDXSD r1:SCXXGTCX r2:DDCXSXGD r3:GSGDSDST r4:DTTCTSTG r5:XDGDTGDX r6:XCSGGSTS
#265 Lv14 T09 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=893p(384c)+9o 499ms
  r0:GCTSSGCD r1:SCXXDXSX r2:DDCXGTCD r3:GSGDSXGT r4:DTTCTDTG r5:XDGDTGDX r6:XCSGGSTS
#266 Lv14 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=789p(384c)+9o 489ms
  r0:GCXDSTCD r1:SCTCCGXX r2:DDXXDTCD r3:GSCXGXGT r4:DTGDSDTG r5:XDTCTGDX r6:XCSDTSTS
#267 Lv14 T11 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=830p(384c)+9o 401ms
  r0:GCSXCTCD r1:STDGSGXX r2:DDXGDTCD r3:GSCDGXGT r4:DTGDSDTG r5:XDTCTGDX r6:XCSDTSTS
#268 Lv14 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=827p(384c)+9o 385ms
  r0:GCSGCTCD r1:STDSCGXX r2:DDXGDTCD r3:GSCXDXGT r4:DTGDSDTG r5:XDTCTGDX r6:XCSDTSTS
#269 Lv14 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=811p(384c)+9o 512ms
  r0:XGSXCTCD r1:GCTGCGXX r2:STXGDTCD r3:GSCXDXGT r4:DTGDSDTG r5:XDTCTGDX r6:XCSDTSTS
#270 Lv14 T14 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=862p(384c)+9o 512ms
  r0:XGXTSDCD r1:GCTXGTXX r2:STXGDGCD r3:GSCGDTGT r4:DTGXSXTG r5:XDTCTGDX r6:XCSDTSTS
#271 Lv14 T15 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=875p(384c)+9o 538ms
  r0:XGXGSTGT r1:GCTSTDSC r2:STXGDDCS r3:GSCTDGCX r4:DTGXSXGG r5:XDTCTGDX r6:XCSDTSTS
#272 Lv14 T16 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=816p(384c)+9o 436ms
  r0:XGXGXCSC r1:GCTSTTGT r2:STXGDDGS r3:GSCTDDTS r4:DTGXSXGX r5:XDTCTGDX r6:XCSDTSTS
#273 Lv14 T17 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=818p(384c)+9o 517ms
  r0:XGXCDSXC r1:GCSGXCST r2:STXGDDCS r3:GSCTDDSS r4:DTGXSXTX r5:XDTCTGDX r6:XCSDTSTS
#274 Lv14 T18 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=798p(384c)+9o 466ms
  r0:XGXCDSXX r1:GCSGXCTD r2:STXGDDST r3:GSCTDDSD r4:DTGXSXTC r5:XDTCTGDC r6:XCSDTSTS
#275 Lv14 T19 [combat] reply={"m":2} -> move 2 | tok=936p(384c)+5o 494ms
  r0:XGXSDTSS r1:GCSCDSTD r2:STXGSCST r3:GSCGGDSD r4:DTGTSDTC r5:XDTCTGDC r6:XCSDTSTS
#276 Lv14 T20 [combat] reply={"t":1,"m":11} -> tmove 1 11 | tok=958p(384c)+9o 437ms
  r0:XGXSDTSS r1:GCSCDTTD r2:STXGSCTT r3:GSCGGDCD r4:DTGTSDTC r5:XDTCTGDC r6:XCSDTSTS
#277 Lv14 T21 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=785p(384c)+9o 467ms
  r0:XGXSTDSS r1:GCSCXDXD r2:STXGSSCT r3:GSCGDGTD r4:DTGSDCSC r5:XDTCSCGC r6:XCSDGSTS
#278 Lv14 T22 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=864p(384c)+9o 489ms
  r0:XGDTTDSS r1:GCSDTDXD r2:STXDSSCT r3:GSCSDGTD r4:DTSCDCSC r5:XDTCSCGC r6:XCSDGSTS
#279 Lv14 T23 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=875p(384c)+9o 453ms
  r0:XGDXCCXG r1:GCSTTDXD r2:STXDTDCT r3:GSCDDGTD r4:DTSCDCSC r5:XDTCSCGC r6:XCSDGSTS
#280 Lv14 T24 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=926p(384c)+9o 450ms
  r0:XTXDCCXG r1:GGDGTDXD r2:SCSTTDCT r3:GTXXDGTD r4:DSDXDCSC r5:XDSDSCGC r6:XCSDGSTS
#281 Lv14 T24 [bounty_draft] reply={"p":2} -> pick 2 | tok=712p(384c)+5o 439ms
#282 Lv15 T01 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=986p(384c)+9o 469ms
  r0:XSCGXXSC r1:XTTXSSGT r2:TXSSGTTC r3:XCGDGXGC r4:SSTXCTSG r5:XDCDTDCD r6:TCCXSSGT
#283 Lv15 T02 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=979p(384c)+9o 407ms
  r0:TSCGXXSC r1:DTTXSSGT r2:XTSSGTTC r3:TCGDGXGC r4:SSTXCTSG r5:XDCDTDCD r6:TCCXSSGT
#284 Lv15 T03 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=957p(384c)+9o 489ms
  r0:TSCDXDSD r1:DTTGSSGG r2:XTSSGTTX r3:TCGDGXGT r4:SSTXCTSG r5:XDCDTDCD r6:TCCXSSGT
#285 Lv15 T04 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=1113p(384c)+9o 502ms
  r0:TSTXTXSD r1:DTCTXDGG r2:XTTDXTTX r3:TCSDGXGT r4:SSTXCTSG r5:XDCDTDCD r6:TCCXSSGT
#286 Lv15 T05 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=943p(384c)+9o 481ms
  r0:SDTSDXSD r1:DTCCSDGG r2:XGTGGTTX r3:TCSXGXGT r4:SSTTCTSG r5:XDCXTDCD r6:TCCXSSGT
#287 Lv15 T06 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=962p(384c)+9o 384ms
  r0:XDTDGTSD r1:SDTCSXGG r2:DTGGDDTX r3:XGTGSTGT r4:TCCDGXSG r5:XDTSGDCD r6:TCCGSSGT
#288 Lv15 T07 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=968p(384c)+9o 513ms
  r0:XXCGGTSD r1:SCCDSXGG r2:DXGCDDTX r3:XGXGSTGT r4:TCCDGXSG r5:XDTSGDCD r6:TCCGSSGT
#289 Lv15 T08 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=977p(384c)+9o 492ms
  r0:CDCXDTSD r1:XTTDGTGG r2:SCSXSXTX r3:DXCGSTGT r4:TCCDGXSG r5:XDTSGDCD r6:TCCGSSGT
#290 Lv15 T09 [combat] reply={"t":2,"m":4} -> tmove 2 4 | tok=998p(384c)+9o 417ms
  r0:CDCXDCSD r1:XTTDGTGG r2:SCSXSGXX r3:DXCGSXGT r4:TCCDGXSG r5:XDTSGDCD r6:TCCGSSGT
#291 Lv15 T10 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=876p(384c)+9o 591ms
  r0:CGCDSSXD r1:XDDCTXXD r2:STXXDCSG r3:DCCDTTGT r4:TCCSDXSG r5:XDTDGDCD r6:TCTGSSGT
#292 Lv15 T11 [combat] reply={"m":0} -> move 0 | tok=999p(384c)+5o 462ms
  r0:CGCDGGDG r1:XDDCDTTD r2:STXTSSXG r3:DCCDDCSG r4:TCCSDXST r5:XDTDGDCS r6:TCTGSSGT
#293 Lv15 T12 [combat] reply={"m":0} -> move 0 | tok=975p(384c)+5o 504ms
  r0:CTDGDGDG r1:XGCCGTTD r2:STXTSSXG r3:DCCDDCSG r4:TCCSDXST r5:XDTDGDCS r6:TCTGSSGT
#294 Lv15 T13 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=887p(384c)+9o 408ms
  r0:CTDGGTDG r1:XGCCGTTD r2:STXTDSXG r3:DCCDDCSG r4:TCCSSXST r5:XDTDGDCS r6:TCTGSSGT
#295 Lv15 T14 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=888p(384c)+9o 537ms
  r0:CTTCDTXG r1:XTSTGTSD r2:SGCGGXSG r3:DCXCDCDG r4:TCXSSXTT r5:XDTDGDCS r6:TCTGSSGT
#296 Lv15 T15 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=846p(384c)+9o 486ms
  r0:SGGDXTXG r1:XDSXGTSD r2:SGGSGXSG r3:DSXTDCDG r4:TTXSSXTT r5:XGTDGDCS r6:TDTGSSGT
#297 Lv15 T16 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=892p(384c)+9o 470ms
  r0:SGDTDDXG r1:XDCTXTSD r2:SGXDXTSG r3:DSGXDGDG r4:TXDSSCTT r5:XGXTTXCS r6:TDXGSSGT
```

</details>
