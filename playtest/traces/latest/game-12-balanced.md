# Game 12 · DEPUTY (Balanced) — CLEARED LV 15

- **Agent:** `DEPUTY` (Balanced persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **CLEARED LV 15** (`victory`, Level `15/15`, Stage `3`)
- **Final Hero:** LV `15` | HP `186/270` | SHD `0` | ATK `42` | Mult `1.9x`
- **Final Powers (3/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] DUST CLOAK` (T1 cactus, 6g) · `[2] QUICK DRAW` (T2 star, 10g)
- **Bounties Picked (12):** `saloon_tonic`, `saloon_tonic`, `iron_sights`, `bandolier_charge`, `bandolier_charge`, `iron_sights`, `iron_sights`, `bandolier_charge`, `bandolier_charge`, `bandolier_charge`, `saloon_tonic`, `bandolier_charge`
- **Combat Telemetry:** `237` swaps | `67` extra turns | `4995` dmg dealt | `1369` dmg taken
- **LLM Usage & Timing:** `251` decisions (`0` fallbacks) | Prompt `219,608` tok (Cached `96,512` tok, `43.9%`) | Completion `1,927` tok | Total `221,535` tok | `127.48s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `tmove 0 8` — (5,5-6,5) 3X ~18dmg | Dealt 18 dmg; Took 10 dmg |
| 2 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 0` — (0,4-1,4) 3C | Took 10 dmg |
| 3 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 0` — (0,4-0,5) 3S | Took 10 dmg |
| 4 | 1 | `combat` | 150/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 0` — (2,3-2,4) 3D | (2,3-2,4) 3D |
| 5 | 1 | `combat` | 150/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 0` — (0,2-1,2) 3X ~18dmg | Dealt 18 dmg |
| 6 | 1 | `combat` | 150/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 32/68hp | `move 1` — (0,4-1,4) 4S +TURN | +1 EXTRA TURN |
| 7 | 1 | `combat` | 150/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 32/68hp | `tmove 0 3` — (1,3-2,3) 3G +3gold | Took 10 dmg |
| 8 | 1 | `combat` | 140/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 32/68hp | `move 0` — (1,0-1,1) 3D | (1,0-1,1) 3D |
| 9 | 1 | `combat` | 140/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 32/68hp | `tmove 0 9` — (3,6-4,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; Took 25 dmg |
| 10 | 1 | `combat` | 115/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/68hp | `tmove 0 8` — (5,5-5,6) 4T +TURN | +1 EXTRA TURN |
| 11 | 1 | `combat` | 115/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 2/68hp | `tmove 0 4` — (6,1-6,2) 3X ~18dmg | Dealt 2 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 12 | 1 | `bounty_draft` | 115/180hp 18atk · [0]SNAP SHOT(T1 3/6) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 2 (HP 115->189) |
| 13 | 2 | `combat` | 189/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `tmove 0 9` — (2,5-3,5) 3X ~18dmg | Dealt 18 dmg |
| 14 | 2 | `combat` | 189/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 69/87hp | `move 6` — (1,3-1,4) 4G +TURN +4gold | Dealt 22 dmg; +1 EXTRA TURN |
| 15 | 2 | `combat` | 189/210hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 47/87hp | `tmove 0 8` — (3,4-3,5) 3X ~18dmg | Dealt 18 dmg |
| 16 | 2 | `combat` | 189/210hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 29/87hp | `move 2` — (0,3-1,3) 3X ~18dmg | Dealt 18 dmg |
| 17 | 2 | `combat` | 189/210hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 11/87hp | `move 2` — (2,3-2,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 11 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 18 | 2 | `bounty_draft` | 189/210hp 18atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 3 (HP 189->240) |
| 19 | 3 | `combat` | 240/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 3` — (3,5-4,5) 3X ~18dmg | Dealt 18 dmg |
| 20 | 3 | `combat` | 240/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 59/77hp · [1]DUST DRIFTER 77/77hp | `move 4` — (3,5-3,6) 3D+3S | (3,5-3,6) 3D+3S |
| 21 | 3 | `combat` | 240/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 59/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,1-1,1) 3C | (0,1-1,1) 3C |
| 22 | 3 | `combat` | 240/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 59/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,6-1,6) 3X ~18dmg | Dealt 18 dmg |
| 23 | 3 | `combat` | 240/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 41/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 1` — (3,2-3,3) 3X ~18dmg | Dealt 18 dmg |
| 24 | 3 | `combat` | 240/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 23/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,1-0,2) 3X ~18dmg | Dealt 18 dmg |
| 25 | 3 | `combat` | 240/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 5/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 4` — (5,2-6,2) 3X ~18dmg | Dealt 5 dmg; KO'd DUST DRIFTER |
| 26 | 3 | `combat` | 240/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (0,4-0,5) 3T | (0,4-0,5) 3T |
| 27 | 3 | `combat` | 240/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `move 2` — (1,2-2,2) 4S +TURN | +1 EXTRA TURN |
| 28 | 3 | `combat` | 240/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 3` — (2,3-2,4) 3D | Took 11 dmg |
| 29 | 3 | `combat` | 229/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `move 1` — (0,1-1,1) 4G +TURN +4gold | +1 EXTRA TURN |
| 30 | 3 | `combat` | 229/240hp 18atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 77/77hp | `move 0` — (0,3-0,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg |
| 31 | 3 | `combat` | 229/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 47/77hp | `tmove 1 0` — (3,2-3,3) 3D | (3,2-3,3) 3D |
| 32 | 3 | `combat` | 229/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 47/77hp | `tmove 1 0` — (1,0-1,1) 3D | Took 11 dmg |
| 33 | 3 | `combat` | 218/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 47/77hp | `tmove 1 0` — (0,1-0,2) 3X ~18dmg | Dealt 18 dmg; Took 11 dmg |
| 34 | 3 | `combat` | 207/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 29/77hp | `tmove 1 0` — (0,3-1,3) 3D | Took 11 dmg |
| 35 | 3 | `combat` | 196/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 29/77hp | `tmove 1 4` — (2,5-3,5) 3G +3gold | Cast SNAP SHOT; Dealt 29 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 36 | 3 | `bounty_draft` | 196/240hp 18atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 4 (HP 196->240) |
| 37 | 4 | `combat` | 240/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 14` — (4,2-5,2) 4X ~32dmg +TURN | Dealt 32 dmg; +1 EXTRA TURN |
| 38 | 4 | `combat` | 240/240hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 66/98hp · [1]DUST DRIFTER 81/81hp | `move 12` — (4,4-5,4) 4C +TURN | +1 EXTRA TURN |
| 39 | 4 | `combat` | 240/240hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 66/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 5` — (4,6-5,6) 3S | Took 12 dmg |
| 40 | 4 | `combat` | 228/240hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 66/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 2` — (2,6-3,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 36 dmg |
| 41 | 4 | `combat` | 228/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 30/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,7-1,7) 3T | (0,7-1,7) 3T |
| 42 | 4 | `combat` | 228/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 30/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,4-1,4) 3D | (0,4-1,4) 3D |
| 43 | 4 | `combat` | 228/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 30/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 2` — (1,6-2,6) 3X ~22dmg | Dealt 22 dmg |
| 44 | 4 | `combat` | 228/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 8/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (1,2-1,3) 3T | +1 EXTRA TURN |
| 45 | 4 | `combat` | 228/240hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 8/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 2` — (1,0-2,0) 3X ~22dmg | Dealt 8 dmg; KO'd CATTLE RUSTLER |
| 46 | 4 | `combat` | 228/240hp 22atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 7` — (3,2-4,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 36 dmg |
| 47 | 4 | `combat` | 228/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 45/81hp | `move 1` — (0,2-1,2) 4S +TURN | +1 EXTRA TURN |
| 48 | 4 | `combat` | 228/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 45/81hp | `tmove 1 0` — (1,4-2,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 49 | 4 | `combat` | 228/240hp 22atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 45/81hp | `move 3` — (2,3-2,4) 4S +TURN | +1 EXTRA TURN |
| 50 | 4 | `combat` | 228/240hp 22atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 45/81hp | `tmove 1 3` — (2,1-2,2) 3X ~22dmg | Dealt 22 dmg; Took 11 dmg |
| 51 | 4 | `combat` | 217/240hp 22atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 23/81hp | `tmove 1 0` — (1,2-1,3) 3T | Cast SNAP SHOT; Dealt 23 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 52 | 4 | `bounty_draft` | 217/240hp 22atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 5 (HP 217->240) |
| 53 | 5 | `combat` | 240/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 0` — [target 1] (2,0-2,1) 3T | Targeted [1] CATTLE RUSTLER; Took 14 dmg |
| 54 | 5 | `combat` | 226/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 103/103hp | `tmove 1 6` — (3,3-4,3) 4T +TURN | +1 EXTRA TURN |
| 55 | 5 | `combat` | 226/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 103/103hp | `tmove 1 0` — (1,0-1,1) 3X ~24dmg+3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 70 dmg; Took 34 dmg |
| 56 | 5 | `combat` | 192/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 33/103hp | `tmove 1 7` — (3,2-4,2) 5S +TURN | +1 EXTRA TURN |
| 57 | 5 | `combat` | 192/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 33/103hp | `tmove 1 1` — (2,0-2,1) 4X ~35dmg +TURN | Dealt 33 dmg; KO'd CATTLE RUSTLER; +1 EXTRA TURN |
| 58 | 5 | `combat` | 192/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 0` — (1,5-2,5) 3S | Took 15 dmg |
| 59 | 5 | `combat` | 177/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 5` — (6,2-6,3) 3G +3gold | +1 EXTRA TURN |
| 60 | 5 | `combat` | 177/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 141/141hp | `move 4` — (5,2-5,3) 3D+3C | Took 15 dmg |
| 61 | 5 | `combat` | 162/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 141/141hp | `move 0` — (0,3-1,3) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; +1 EXTRA TURN |
| 62 | 5 | `combat` | 162/240hp 24atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 95/141hp | `move 5` — (3,1-3,2) 4C +TURN | +1 EXTRA TURN |
| 63 | 5 | `combat` | 162/240hp 24atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 95/141hp | `move 2` — (1,0-1,1) 3D+3T | (1,0-1,1) 3D+3T |
| 64 | 5 | `combat` | 162/240hp 24atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 95/141hp | `tmove 0 0` — (0,0-1,0) 3X ~24dmg+3G +3gold | Dealt 24 dmg |
| 65 | 5 | `combat` | 162/240hp 24atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 71/141hp | `tmove 0 0` — (0,4-1,4) 3S | +1 EXTRA TURN |
| 66 | 5 | `combat` | 162/240hp 24atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 71/141hp | `tmove 0 0` — (2,2-3,2) 3T | Took 15 dmg |
| 67 | 5 | `combat` | 147/240hp 24atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 71/141hp | `tmove 0 1` — (1,3-1,4) 4D +TURN | +1 EXTRA TURN |
| 68 | 5 | `combat` | 147/240hp 24atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 71/141hp | `tmove 0 2` — (2,4-3,4) 3S | Took 15 dmg |
| 69 | 5 | `combat` | 132/240hp 24atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 71/141hp | `tmove 0 0` — (0,2-1,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg |
| 70 | 5 | `combat` | 132/240hp 24atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 25/141hp | `tmove 0 0` — (0,3-1,3) 4S +TURN | +1 EXTRA TURN |
| 71 | 5 | `combat` | 132/240hp 24atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 25/141hp | `tmove 0 2` — (0,2-1,2) 3X ~24dmg | Dealt 24 dmg |
| 72 | 5 | `combat` | 132/240hp 24atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 1/141hp | `tmove 0 2` — (2,2-2,3) 3X ~24dmg | Dealt 1 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 73 | 5 | `power_draft` | 132/240hp 24atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 0` — Drafted DUST CLOAK (T1 cactus) | Drafted DUST CLOAK (T1 cactus); Started Lv 6 (HP 132->180) |
| 74 | 6 | `combat` | 180/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 10` — (4,3-4,4) 5C +TURN +5cactus | Dealt 29 dmg; +1 EXTRA TURN |
| 75 | 6 | `combat` | 180/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6) | [0]*DUST OUTLAW 84/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 4` — (3,1-3,2) 3X ~24dmg | Dealt 24 dmg; Took 14 dmg |
| 76 | 6 | `combat` | 166/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6) | [0]*DUST OUTLAW 60/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (1,6-2,6) 3D | (1,6-2,6) 3D |
| 77 | 6 | `combat` | 166/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6) | [0]*DUST OUTLAW 60/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 3` — (3,6-3,7) 3T | Took 14 dmg |
| 78 | 6 | `combat` | 152/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6) | [0]*DUST OUTLAW 60/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 1` — (1,5-1,6) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 33 HP |
| 79 | 6 | `combat` | 185/240hp +21shd 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [0]*DUST OUTLAW 60/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (0,6-1,6) 3D | (0,6-1,6) 3D |
| 80 | 6 | `combat` | 185/240hp +21shd 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [0]*DUST OUTLAW 60/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 1` — (1,2-2,2) 3X ~24dmg | Dealt 24 dmg |
| 81 | 6 | `combat` | 185/240hp +21shd 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [0]*DUST OUTLAW 36/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 10` — (5,7-6,7) 3D | (5,7-6,7) 3D |
| 82 | 6 | `combat` | 185/240hp +21shd 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [0]*DUST OUTLAW 36/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 9` — (5,4-5,5) 3S | Cast DUST CLOAK; Healed 33 HP |
| 83 | 6 | `combat` | 218/240hp +42shd 24atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 2/6) | [0]*DUST OUTLAW 36/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (1,5-1,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 36 dmg; KO'd DUST OUTLAW; Blocked 12 dmg |
| 84 | 6 | `combat` | 218/240hp +30shd 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST DRIFTER 90/90hp | `tmove 1 5` — (4,2-4,3) 3G +3gold | Dealt 29 dmg |
| 85 | 6 | `combat` | 218/240hp +30shd 24atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST DRIFTER 61/90hp | `move 7` — (5,2-5,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg |
| 86 | 6 | `combat` | 218/240hp +30shd 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST DRIFTER 15/90hp | `move 6` — (3,3-3,4) 5C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 22 HP; +1 EXTRA TURN |
| 87 | 6 | `combat` | 240/240hp +51shd 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST DRIFTER 15/90hp | `move 3` — (3,5-4,5) 3X ~24dmg | Dealt 15 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 88 | 6 | `bounty_draft` | 240/240hp +51shd 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 7 (HP 240->240) |
| 89 | 7 | `combat` | 240/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 4` — (4,5-4,6) 4S +TURN | +1 EXTRA TURN |
| 90 | 7 | `combat` | 240/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 1` — (0,5-1,5) 3X ~26dmg | Dealt 26 dmg |
| 91 | 7 | `combat` | 240/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 102/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `move 0` — (1,4-1,5) 3D | Took 15 dmg |
| 92 | 7 | `combat` | 225/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 102/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `move 0` — (3,2-3,3) 3S+4T +TURN | +1 EXTRA TURN |
| 93 | 7 | `combat` | 225/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 102/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 0` — (0,4-1,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 15 HP; Blocked 15 dmg |
| 94 | 7 | `combat` | 240/240hp +8shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 102/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 0` — (0,2-1,2) 3S | Took 7 dmg (8 blocked) |
| 95 | 7 | `combat` | 233/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 102/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 0` — (1,5-1,6) 3T | (1,5-1,6) 3T |
| 96 | 7 | `combat` | 233/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 102/128hp (3/8) · [1]DUST OUTLAW 118/118hp (6/9) | `move 6` — (2,2-3,2) 4G +TURN +4gold | +1 EXTRA TURN |
| 97 | 7 | `combat` | 233/240hp 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 102/128hp (3/8) · [1]DUST OUTLAW 118/118hp (6/9) | `tmove 0 5` — (2,3-2,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg |
| 98 | 7 | `combat` | 233/240hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 46/128hp (3/8) · [1]DUST OUTLAW 118/118hp (6/9) | `tmove 0 0` — (0,3-1,3) 3T | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 99 | 7 | `combat` | 215/240hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 46/128hp (0/8) · [1]DUST OUTLAW 118/118hp (6/9) | `tmove 0 8` — (2,4-3,4) 3X ~26dmg | Dealt 46 dmg; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 100 | 7 | `combat` | 215/240hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 118/118hp (6/9) | `tmove 1 6` — (4,1-5,1) 3C +3cactus | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 101 | 7 | `combat` | 195/240hp 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 118/118hp (0/9) | `move 7` — (3,0-3,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg |
| 102 | 7 | `combat` | 195/240hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 62/118hp (3/9) | `tmove 1 13` — (4,2-4,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 37 HP; Blocked 15 dmg |
| 103 | 7 | `combat` | 232/240hp +8shd 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 62/118hp (3/9) | `move 6` — (1,2-1,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 104 | 7 | `combat` | 232/240hp +8shd 26atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 62/118hp (3/9) | `tmove 1 16` — (5,7-6,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; Took 7 dmg (8 blocked) |
| 105 | 7 | `combat` | 225/240hp 26atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 6/118hp (3/9) | `move 3` — (2,3-2,4) 3C +3cactus | (2,3-2,4) 3C +3cactus |
| 106 | 7 | `combat` | 225/240hp 26atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 6/118hp (3/9) | `tmove 1 2` — (2,0-2,1) 3G +3gold | (2,0-2,1) 3G +3gold |
| 107 | 7 | `combat` | 225/240hp 26atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 6/118hp (3/9) | `tmove 1 0` — (1,7-2,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 6 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 108 | 7 | `bounty_draft` | 225/240hp 26atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 8 (HP 225->240) |
| 109 | 8 | `combat` | 240/240hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 4` — (3,0-3,1) 3X ~30dmg | Dealt 30 dmg; Took 17 dmg |
| 110 | 8 | `combat` | 223/240hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 110/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 5` — (3,4-3,5) 3D | (3,4-3,5) 3D |
| 111 | 8 | `combat` | 223/240hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 110/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 13` — (6,3-6,4) 3C +3cactus | Cast SNAP SHOT, DUST CLOAK; Dealt 64 dmg; Healed 17 HP |
| 112 | 8 | `combat` | 240/240hp +23shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 46/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 4` — (4,6-4,7) 3T | Blocked 17 dmg |
| 113 | 8 | `combat` | 240/240hp +6shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 46/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 2` — (2,6-2,7) 3X ~30dmg | Dealt 30 dmg |
| 114 | 8 | `combat` | 240/240hp +6shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 16/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 7` — (4,2-5,2) 4S +TURN | +1 EXTRA TURN |
| 115 | 8 | `combat` | 240/240hp +6shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 16/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 1` — (1,0-2,0) 3X ~30dmg | Dealt 16 dmg; KO'd DYNAMITE KID |
| 116 | 8 | `combat` | 240/240hp +6shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 124/124hp (6/9) | `move 1` — (2,4-2,5) 3C +3cactus | (2,4-2,5) 3C +3cactus |
| 117 | 8 | `combat` | 240/240hp +6shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 124/124hp (6/9) | `move 1` — (0,2-1,2) 4T +TURN | +1 EXTRA TURN |
| 118 | 8 | `combat` | 240/240hp +6shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 124/124hp (6/9) | `move 8` — (6,4-6,5) 3G +3gold | (6,4-6,5) 3G +3gold |
| 119 | 8 | `combat` | 240/240hp +6shd 30atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 124/124hp (6/9) | `tmove 1 5` — (5,2-5,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK |
| 120 | 8 | `combat` | 240/240hp +29shd 30atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 124/124hp (6/9) | `tmove 1 4` — (3,5-3,6) 3G+3C FIRE:SNAP_SHOT FIRE:DUST_CLOAK | Cast SNAP SHOT, DUST CLOAK; Dealt 64 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 121 | 8 | `combat` | 240/240hp +32shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 60/124hp (0/9) | `tmove 1 6` — (4,5-4,6) 3X ~30dmg | Dealt 30 dmg |
| 122 | 8 | `combat` | 240/240hp +32shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 30/124hp (3/9) | `move 6` — (4,4-5,4) 4S +TURN | Cast DUST CLOAK; +1 EXTRA TURN |
| 123 | 8 | `combat` | 240/240hp +55shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 30/124hp (3/9) | `move 7` — (2,5-3,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 124 | 8 | `combat` | 240/240hp +55shd 30atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 30/124hp (3/9) | `tmove 1 1` — (2,0-2,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 125 | 8 | `bounty_draft` | 240/240hp +55shd 30atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 9 (HP 240->240) |
| 126 | 9 | `combat` | 240/240hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 3` — (2,6-2,7) 3X ~34dmg | Dealt 34 dmg |
| 127 | 9 | `combat` | 240/240hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 112/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 1` — (1,5-2,5) 3G +3gold | (1,5-2,5) 3G +3gold |
| 128 | 9 | `combat` | 240/240hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 112/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 0` — (0,2-1,2) 3D | Took 17 dmg |
| 129 | 9 | `combat` | 223/240hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 112/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `move 4` — (2,6-3,6) 4D+3G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 73 dmg; +1 EXTRA TURN |
| 130 | 9 | `combat` | 223/240hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 39/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 5` — (4,5-4,6) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 17 HP; Blocked 17 dmg |
| 131 | 9 | `combat` | 240/240hp +6shd 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 39/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 2` — (1,4-2,4) 4T +TURN | +1 EXTRA TURN |
| 132 | 9 | `combat` | 240/240hp +6shd 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 39/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 0` — (0,1-0,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 39 dmg; KO'd DYNAMITE KID |
| 133 | 9 | `combat` | 240/240hp +6shd 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 140/140hp (6/8) | `move 7` — (4,4-5,4) 4T +TURN | +1 EXTRA TURN |
| 134 | 9 | `combat` | 240/240hp +6shd 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 140/140hp (6/8) | `move 5` — (2,2-2,3) 4D +TURN | Cast SNAP SHOT; Dealt 73 dmg; +1 EXTRA TURN |
| 135 | 9 | `combat` | 240/240hp +6shd 34atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 67/140hp (6/8) | `tmove 1 1` — (0,4-0,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 136 | 9 | `bounty_draft` | 240/240hp +6shd 34atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 10 (HP 240->240) |
| 137 | 10 | `combat` | 240/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 6` — (3,1-3,2) 4S +TURN | +1 EXTRA TURN |
| 138 | 10 | `combat` | 240/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 1 0` — [target 1] (0,2-1,2) 3T | Targeted [1] RATTLER BANDIT; Took 18 dmg |
| 139 | 10 | `combat` | 222/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 146/146hp (0/8) | `move 2` — (2,1-2,2) 3D+3G +3gold | (2,1-2,2) 3D+3G +3gold |
| 140 | 10 | `combat` | 222/240hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 146/146hp (3/8) | `tmove 1 4` — (4,3-5,3) 4D +TURN | +1 EXTRA TURN |
| 141 | 10 | `combat` | 222/240hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 146/146hp (3/8) | `tmove 1 4` — (3,2-4,2) 3X ~36dmg | Dealt 36 dmg |
| 142 | 10 | `combat` | 222/240hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 110/146hp (6/8) | `tmove 1 13` — (5,2-5,3) 3X ~36dmg | Dealt 36 dmg |
| 143 | 10 | `combat` | 222/240hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 74/146hp (6/8) | `tmove 1 5` — (4,4-4,5) 3S | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 36 dmg |
| 144 | 10 | `combat` | 186/240hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 74/146hp (0/8) | `tmove 1 3` — (6,3-6,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 74 dmg; KO'd RATTLER BANDIT |
| 145 | 10 | `combat` | 186/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 219/219hp (0/10) | `tmove 0 0` — (2,6-2,7) 3T | (2,6-2,7) 3T |
| 146 | 10 | `combat` | 186/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 219/219hp (0/10) | `tmove 0 0` — (4,1-5,1) 3D | (4,1-5,1) 3D |
| 147 | 10 | `combat` | 186/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 219/219hp (0/10) | `move 3` — (4,4-5,4) 4S +TURN | +1 EXTRA TURN |
| 148 | 10 | `combat` | 186/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 219/219hp (0/10) | `tmove 0 1` — (2,1-3,1) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 42 HP |
| 149 | 10 | `combat` | 228/240hp +26shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 219/219hp (3/10) | `move 2` — (1,1-1,2) 4T +TURN | +1 EXTRA TURN |
| 150 | 10 | `combat` | 228/240hp +26shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 219/219hp (3/10) | `move 0` — (0,2-0,3) 3X ~36dmg | Dealt 36 dmg |
| 151 | 10 | `combat` | 228/240hp +26shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 183/219hp (6/10) | `tmove 0 0` — (0,2-0,3) 3S | (0,2-0,3) 3S |
| 152 | 10 | `combat` | 228/240hp +26shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 183/219hp (9/10) | `tmove 0 5` — (4,3-5,3) 3X ~36dmg | Dealt 36 dmg |
| 153 | 10 | `combat` | 228/240hp +26shd 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 147/219hp (9/10) | `tmove 0 5` — (2,4-3,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 129 dmg; Blocked 20 dmg |
| 154 | 10 | `combat` | 228/240hp +6shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 18/219hp (9/10) | `tmove 0 2` — (2,6-2,7) 3X ~36dmg | Dealt 18 dmg; KO'd CANYON BRUTE; Cleared Lv 10 -> power_draft |
| 155 | 10 | `power_draft` | 228/240hp +6shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | (wave cleared) | `pick 2` — Drafted QUICK DRAW (T2 star) | Drafted QUICK DRAW (T2 star); Started Lv 11 (HP 228->240) |
| 156 | 11 | `combat` | 240/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 6` — (5,3-5,4) 4C +TURN +4cactus | Cast DUST CLOAK; +1 EXTRA TURN |
| 157 | 11 | `combat` | 240/240hp +26shd 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 4` — (3,5-3,6) 3X ~36dmg | Dealt 36 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER, BOUNTY HUNTER: TONIC SWIG, BOUNTY HUNTER: SNIPE; Took 88 dmg (26 blocked); Enemy healed 28 HP |
| 158 | 11 | `combat` | 152/240hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 180/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 0` — (0,7-1,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 86 dmg; Took 41 dmg |
| 159 | 11 | `combat` | 111/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 94/188hp (5/9,3/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 7` — (5,6-6,6) 3T+4C +TURN +4cactus | +1 EXTRA TURN |
| 160 | 11 | `combat` | 111/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 94/188hp (5/9,3/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 0` — (0,0-0,1) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 42 HP; Enemy cast BOUNTY HUNTER: SNIPE, BOUNTY HUNTER: TONIC SWIG; Took 68 dmg (26 blocked); Enemy healed 28 HP |
| 161 | 11 | `combat` | 85/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 122/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 1` — (4,4-4,5) 3S +3star | Cast DUST CLOAK; Healed 42 HP; Took 31 dmg (26 blocked) |
| 162 | 11 | `combat` | 96/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 122/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (6/9) | `move 3` — (1,5-2,5) 3S +3star | Took 41 dmg |
| 163 | 11 | `combat` | 55/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 6/10) | [0]*BOUNTY HUNTER 122/188hp (0/9,5/9) · [1]DUST OUTLAW 140/140hp (6/9) | `move 1` — (0,2-1,2) 4C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 42 HP; +1 EXTRA TURN |
| 164 | 11 | `combat` | 97/240hp +26shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 6/10) | [0]*BOUNTY HUNTER 122/188hp (0/9,5/9) · [1]DUST OUTLAW 140/140hp (6/9) | `tmove 0 2` — (3,2-3,3) 3X ~36dmg | Dealt 36 dmg |
| 165 | 11 | `combat` | 97/240hp +26shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 6/10) | [0]*BOUNTY HUNTER 86/188hp (0/9,8/9) · [1]DUST OUTLAW 140/140hp (6/9) | `tmove 0 4` — (4,5-5,5) 3T | Blocked 19 dmg |
| 166 | 11 | `combat` | 97/240hp +7shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 6/10) | [0]*BOUNTY HUNTER 86/188hp (0/9,8/9) · [1]DUST OUTLAW 140/140hp (6/9) | `tmove 0 7` — (4,6-4,7) 4S +TURN FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 76 dmg; +1 EXTRA TURN |
| 167 | 11 | `combat` | 97/240hp +7shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 10/188hp (0/9,8/9) · [1]DUST OUTLAW 140/140hp (6/9) | `tmove 0 2` — (1,5-2,5) 4D +TURN | +1 EXTRA TURN |
| 168 | 11 | `combat` | 97/240hp +7shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 10/188hp (0/9,8/9) · [1]DUST OUTLAW 140/140hp (6/9) | `tmove 0 6` — (4,6-4,7) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 42 HP; Blocked 19 dmg |
| 169 | 11 | `combat` | 139/240hp +14shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 10/188hp (0/9,8/9) · [1]DUST OUTLAW 140/140hp (6/9) | `move 7` — (5,5-5,6) 3D | Enemy cast BOUNTY HUNTER: TONIC SWIG; Enemy healed 28 HP |
| 170 | 11 | `combat` | 139/240hp +14shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 38/188hp (3/9,3/9) · [1]DUST OUTLAW 140/140hp (6/9) | `tmove 0 6` — (5,5-6,5) 3S +3star | (5,5-6,5) 3S +3star |
| 171 | 11 | `combat` | 139/240hp +14shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 38/188hp (3/9,6/9) · [1]DUST OUTLAW 140/140hp (6/9) | `tmove 0 2` — (1,2-2,2) 4D +TURN | +1 EXTRA TURN |
| 172 | 11 | `combat` | 139/240hp +14shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 38/188hp (3/9,6/9) · [1]DUST OUTLAW 140/140hp (6/9) | `tmove 0 0` — (0,1-1,1) 3T | (0,1-1,1) 3T |
| 173 | 11 | `combat` | 139/240hp +14shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 38/188hp (3/9,6/9) · [1]DUST OUTLAW 140/140hp (6/9) | `tmove 0 2` — (2,2-2,3) 3X ~36dmg | Dealt 36 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 6 dmg (14 blocked) |
| 174 | 11 | `combat` | 133/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 2/188hp (3/9,6/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 0` — (2,4-2,5) 3C +3cactus | Took 19 dmg |
| 175 | 11 | `combat` | 114/240hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 2/188hp (3/9,6/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 0` — (2,4-2,5) 3X ~36dmg | Dealt 2 dmg; KO'd BOUNTY HUNTER |
| 176 | 11 | `combat` | 114/240hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 3/10) | [1]*DUST OUTLAW 140/140hp (3/9) | `tmove 1 1` — (2,6-2,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 86 dmg |
| 177 | 11 | `combat` | 114/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 3/10) | [1]*DUST OUTLAW 54/140hp (3/9) | `tmove 1 0` — (1,1-1,2) 3T | (1,1-1,2) 3T |
| 178 | 11 | `combat` | 114/240hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 3/10) | [1]*DUST OUTLAW 54/140hp (6/9) | `tmove 1 0` — (3,3-3,4) 3S +3star | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 44 dmg |
| 179 | 11 | `combat` | 70/240hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 6/10) | [1]*DUST OUTLAW 54/140hp (0/9) | `move 6` — (2,4-3,4) 3G+6C +TURN FIRE:SNAP_SHOT FIRE:DUST_CLOAK | Cast SNAP SHOT; Dealt 54 dmg; KO'd DUST OUTLAW; Cleared Lv 11 -> bounty_draft |
| 180 | 11 | `bounty_draft` | 70/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 9/6), [2]QUICK DRAW(T2 6/10) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 12 (HP 70->130) |
| 181 | 12 | `combat` | 130/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `move 1` — (0,2-1,2) 4D +TURN | +1 EXTRA TURN |
| 182 | 12 | `combat` | 130/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `tmove 1 7` — [target 1] (5,3-6,3) 3S +3star | Targeted [1] DYNAMITE KID; Took 20 dmg |
| 183 | 12 | `combat` | 110/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 165/165hp (0/8) | `move 8` — (6,4-6,5) 3D | Took 20 dmg |
| 184 | 12 | `combat` | 90/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 165/165hp (0/8) | `tmove 1 0` — (2,5-2,6) 3C +3cactus | (2,5-2,6) 3C +3cactus |
| 185 | 12 | `combat` | 90/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 3/10) | [0]CANYON BRUTE 237/237hp (3/10) · [1]*DYNAMITE KID 165/165hp (0/8) | `tmove 1 5` — (4,4-4,5) 4T +TURN | Cast SNAP SHOT; Dealt 153 dmg; +1 EXTRA TURN |
| 186 | 12 | `combat` | 90/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 3/10) | [0]CANYON BRUTE 237/237hp (3/10) · [1]*DYNAMITE KID 12/165hp (0/8) | `tmove 1 1` — (1,2-1,3) 3X ~38dmg | Cast DUST CLOAK; Dealt 12 dmg; Healed 46 HP; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 187 | 12 | `combat` | 136/240hp +29shd 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 237/237hp (3/10) | `move 9` — (5,3-6,3) 4G+3S +TURN +4gold +3star | Cast DUST CLOAK, QUICK DRAW; Dealt 88 dmg; Healed 46 HP; +1 EXTRA TURN |
| 188 | 12 | `combat` | 182/240hp +58shd 38atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 2/10) | [0]*CANYON BRUTE 149/237hp (3/10) | `move 1` — (1,2-1,3) 4X ~55dmg +TURN | Dealt 55 dmg; +1 EXTRA TURN |
| 189 | 12 | `combat` | 182/240hp +58shd 38atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 2/10) | [0]*CANYON BRUTE 94/237hp (3/10) | `tmove 0 1` — (3,6-4,6) 3X ~38dmg+3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 94 dmg; KO'd CANYON BRUTE; Cleared Lv 12 -> bounty_draft |
| 190 | 12 | `bounty_draft` | 182/240hp +58shd 38atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 2/10) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 13 (HP 182->240) |
| 191 | 13 | `combat` | 240/240hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 3` — (3,5-4,5) 4D +TURN | +1 EXTRA TURN |
| 192 | 13 | `combat` | 240/240hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 0` — (0,3-0,4) 3X ~40dmg | Dealt 40 dmg |
| 193 | 13 | `combat` | 240/240hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 163/203hp (0/9,3/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 2` — (2,1-3,1) 3X ~40dmg | Dealt 40 dmg |
| 194 | 13 | `combat` | 240/240hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 123/203hp (3/9,3/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 2` — (4,5-4,6) 3S +3star | Cast SNAP SHOT; Dealt 116 dmg; Took 36 dmg |
| 195 | 13 | `combat` | 204/240hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 7/203hp (3/9,3/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 7` — (4,2-4,3) 3S+3T +3star | Took 46 dmg |
| 196 | 13 | `combat` | 158/240hp 40atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 6/10) | [0]*BOUNTY HUNTER 7/203hp (7/9,7/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (8/9) | `move 3` — (3,5-3,6) 5C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 50 HP; +1 EXTRA TURN |
| 197 | 13 | `combat` | 208/240hp +32shd 40atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 6/10) | [0]*BOUNTY HUNTER 7/203hp (7/9,7/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (8/9) | `tmove 0 1` — (3,6-3,7) 3X ~40dmg | Dealt 7 dmg; KO'd BOUNTY HUNTER; Enemy cast RATTLER BANDIT: VENOM SHOT, DUST OUTLAW: SIX-SHOOTER; Took 6 dmg (32 blocked) |
| 198 | 13 | `combat` | 202/240hp 40atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 6/10) | [1]*RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 1 0` — (0,1-0,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 116 dmg; Took 25 dmg |
| 199 | 13 | `combat` | 177/240hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 6/10) | [1]*RATTLER BANDIT 48/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 11` — (2,3-3,3) 3S +3star | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 58 dmg |
| 200 | 13 | `combat` | 119/240hp 40atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 9/10) | [1]*RATTLER BANDIT 48/164hp (0/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 1 1` — (2,3-3,3) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 48 dmg; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 201 | 13 | `combat` | 119/240hp 40atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 2/10) | [2]*DUST OUTLAW 151/151hp (6/9) | `move 3` — (3,4-4,4) 5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 116 dmg; +1 EXTRA TURN |
| 202 | 13 | `combat` | 119/240hp 40atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 2/10) | [2]*DUST OUTLAW 35/151hp (6/9) | `tmove 2 1` — (0,5-1,5) 3X ~40dmg | Dealt 35 dmg; KO'd DUST OUTLAW; Cleared Lv 13 -> bounty_draft |
| 203 | 13 | `bounty_draft` | 119/240hp 40atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 2/10) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 14 (HP 119->214) |
| 204 | 14 | `combat` | 214/270hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 10` — (4,6-5,6) 3S +3star | Dealt 48 dmg; Took 57 dmg |
| 205 | 14 | `combat` | 157/270hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 207/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 0 2` — (2,2-2,3) 3S+3T +3star | (2,2-2,3) 3S+3T +3star |
| 206 | 14 | `combat` | 157/270hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 207/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 0` — (1,4-1,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 57 HP; Blocked 22 dmg |
| 207 | 14 | `combat` | 214/270hp +10shd 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 207/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 0 4` — (2,3-3,3) 3G+3S +3gold +3star | (2,3-3,3) 3G+3S +3gold +3star |
| 208 | 14 | `combat` | 214/270hp +10shd 40atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 9/10) | [0]*CANYON BRUTE 207/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (4/9,6/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 1` — (1,3-2,3) 3X ~40dmg | Dealt 40 dmg; Enemy cast BOUNTY HUNTER: SNIPE; Took 16 dmg (10 blocked) |
| 209 | 14 | `combat` | 198/270hp 40atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 9/10) | [0]*CANYON BRUTE 167/255hp (7/10) · [1]BOUNTY HUNTER 210/210hp (0/9,6/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 2` — (3,2-4,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 116 dmg; Took 22 dmg |
| 210 | 14 | `combat` | 176/270hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 9/10) | [0]*CANYON BRUTE 51/255hp (7/10) · [1]BOUNTY HUNTER 210/210hp (0/9,6/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 0 1` — (1,7-2,7) 3D+3C +3cactus | (1,7-2,7) 3D+3C +3cactus |
| 211 | 14 | `combat` | 176/270hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 9/10) | [0]*CANYON BRUTE 51/255hp (7/10) · [1]BOUNTY HUNTER 210/210hp (0/9,6/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 0 9` — (2,5-3,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Dealt 48 dmg; Healed 57 HP; Enemy cast CANYON BRUTE: HEAVY BLAST, BOUNTY HUNTER: TONIC SWIG; Took 18 dmg (32 blocked) |
| 212 | 14 | `combat` | 215/270hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 7/10) | [0]*CANYON BRUTE 3/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 0 0` — (0,6-1,6) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 3 dmg; KO'd CANYON BRUTE; +1 EXTRA TURN |
| 213 | 14 | `combat` | 215/270hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [1]*BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 2 0` — [target 2] (1,1-2,1) 3D | Targeted [2] DYNAMITE KID; Took 26 dmg |
| 214 | 14 | `combat` | 189/270hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]*DYNAMITE KID 177/177hp (6/8) | `tmove 2 2` — (2,4-3,4) 3X ~40dmg+3C +3cactus | Dealt 40 dmg; Enemy cast DYNAMITE KID: TNT TOSS; Took 25 dmg |
| 215 | 14 | `combat` | 164/270hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 0/10) | [1]BOUNTY HUNTER 210/210hp (3/9,3/9) · [2]*DYNAMITE KID 137/177hp (0/8) | `tmove 2 6` — (5,5-6,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 57 HP; Blocked 22 dmg |
| 216 | 14 | `combat` | 221/270hp +10shd 40atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [1]BOUNTY HUNTER 210/210hp (3/9,3/9) · [2]*DYNAMITE KID 137/177hp (0/8) | `tmove 2 6` — (5,4-5,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 116 dmg |
| 217 | 14 | `combat` | 221/270hp +10shd 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [1]BOUNTY HUNTER 210/210hp (6/9,3/9) · [2]*DYNAMITE KID 21/177hp (3/8) | `tmove 2 7` — (4,2-4,3) 4T +TURN | +1 EXTRA TURN |
| 218 | 14 | `combat` | 221/270hp +10shd 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [1]BOUNTY HUNTER 210/210hp (6/9,3/9) · [2]*DYNAMITE KID 21/177hp (3/8) | `tmove 2 1` — (1,5-2,5) 3X ~40dmg | Dealt 21 dmg; KO'd DYNAMITE KID; Took 12 dmg (10 blocked) |
| 219 | 14 | `combat` | 209/270hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [1]*BOUNTY HUNTER 210/210hp (6/9,6/9) | `tmove 1 1` — (1,4-2,4) 3S +3star | Enemy cast BOUNTY HUNTER: SNIPE; Took 26 dmg |
| 220 | 14 | `combat` | 183/270hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [1]*BOUNTY HUNTER 210/210hp (0/9,6/9) | `tmove 1 6` — (2,4-2,5) 3X ~40dmg | Dealt 40 dmg; Enemy cast BOUNTY HUNTER: TONIC SWIG; Enemy healed 28 HP |
| 221 | 14 | `combat` | 183/270hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [1]*BOUNTY HUNTER 198/210hp (3/9,0/9) | `tmove 1 8` — (2,4-3,4) 3G+4C +TURN +3gold +4cactus | Cast SNAP SHOT; Dealt 116 dmg; +1 EXTRA TURN |
| 222 | 14 | `combat` | 183/270hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 6/10) | [1]*BOUNTY HUNTER 82/210hp (3/9,0/9) | `move 3` — (1,3-2,3) 5D +TURN | +1 EXTRA TURN |
| 223 | 14 | `combat` | 183/270hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 6/10) | [1]*BOUNTY HUNTER 82/210hp (3/9,0/9) | `move 2` — (1,3-2,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 57 HP; Blocked 22 dmg |
| 224 | 14 | `combat` | 240/270hp +10shd 40atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 6/10) | [1]*BOUNTY HUNTER 82/210hp (3/9,0/9) | `move 12` — (4,2-5,2) 4S +TURN FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 82 dmg; KO'd BOUNTY HUNTER; Cleared Lv 14 -> bounty_draft |
| 225 | 14 | `bounty_draft` | 240/270hp +10shd 40atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 0/10) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 15 (HP 240->270) |
| 226 | 15 | `combat` | 270/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 13` — (5,6-6,6) 4S +TURN +4star | +1 EXTRA TURN |
| 227 | 15 | `combat` | 270/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 4/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 0` — (0,7-1,7) 3S +3star | (0,7-1,7) 3S +3star |
| 228 | 15 | `combat` | 270/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 7/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (3/9,0/10) · [1]DYNAMITE KID 183/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 0` — [target 1] (0,4-1,4) 3X ~42dmg | Targeted [1] DYNAMITE KID; Dealt 42 dmg |
| 229 | 15 | `combat` | 270/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 7/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,3/10) · [1]*DYNAMITE KID 141/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 0` — (2,3-3,3) 3T | Took 23 dmg |
| 230 | 15 | `combat` | 247/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 7/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,3/10) · [1]*DYNAMITE KID 141/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 1` — (2,3-2,4) 4G +TURN +4gold | Cast QUICK DRAW; Dealt 116 dmg; +1 EXTRA TURN |
| 231 | 15 | `combat` | 247/270hp 42atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,3/10) · [1]*DYNAMITE KID 25/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 2` — (3,3-4,3) 3G+3S FIRE:SNAP_SHOT +3star | Cast SNAP SHOT; Dealt 25 dmg; KO'd DYNAMITE KID |
| 232 | 15 | `combat` | 247/270hp 42atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (3/9,6/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 0 2` — (1,4-2,4) 3S +3star | Took 24 dmg |
| 233 | 15 | `combat` | 223/270hp 42atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 6/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (3/9,6/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 2 0` — [target 2] (0,5-1,5) 3T | Targeted [2] RATTLER BANDIT; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 234 | 15 | `combat` | 205/270hp 42atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 6/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (7/9,9/10) · [2]*RATTLER BANDIT 176/176hp (0/8) | `tmove 2 6` — (3,2-3,3) 3C +3cactus | Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY; Took 34 dmg |
| 235 | 15 | `combat` | 171/270hp 42atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 6/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,9/10) · [2]*RATTLER BANDIT 176/176hp (0/8) | `tmove 0 6` — [target 0] (3,2-3,3) 5G +TURN FIRE:SNAP_SHOT | Targeted [0] EL DIABLO - BANDIT BOSS; Cast SNAP SHOT; Dealt 132 dmg; +1 EXTRA TURN |
| 236 | 15 | `combat` | 171/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 6/10) | [0]*EL DIABLO - BANDIT BOSS 374/506hp (0/9,9/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 0` — (0,5-1,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 62 HP |
| 237 | 15 | `combat` | 233/270hp +34shd 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 6/10) | [0]*EL DIABLO - BANDIT BOSS 374/506hp (3/9,9/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 1` — (2,2-2,3) 3S +3star | Enemy cast EL DIABLO - BANDIT BOSS: DIABLO CURSE; Blocked 22 dmg; Enemy healed 32 HP |
| 238 | 15 | `combat` | 233/270hp +12shd 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 9/10) | [0]*EL DIABLO - BANDIT BOSS 406/506hp (3/9,0/10) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 0 0` — (1,3-2,3) 3C +3cactus | Took 12 dmg (12 blocked) |
| 239 | 15 | `combat` | 221/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 9/10) | [0]*EL DIABLO - BANDIT BOSS 406/506hp (3/9,0/10) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 0 0` — (0,3-1,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 49 HP |
| 240 | 15 | `combat` | 270/270hp +34shd 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 9/10) | [0]*EL DIABLO - BANDIT BOSS 406/506hp (6/9,0/10) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 0 0` — (1,2-1,3) 3G +3gold | Blocked 24 dmg |
| 241 | 15 | `combat` | 270/270hp +10shd 42atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 9/10) | [0]*EL DIABLO - BANDIT BOSS 406/506hp (6/9,0/10) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 0 3` — (2,3-2,4) 5S +TURN FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 116 dmg; +1 EXTRA TURN |
| 242 | 15 | `combat` | 270/270hp +10shd 42atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 4/10) | [0]*EL DIABLO - BANDIT BOSS 290/506hp (6/9,0/10) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 0 1` — (2,2-2,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 132 dmg; Took 14 dmg (10 blocked) |
| 243 | 15 | `combat` | 256/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 4/10) | [0]*EL DIABLO - BANDIT BOSS 158/506hp (6/9,0/10) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 0 1` — (0,3-1,3) 4T +TURN | +1 EXTRA TURN |
| 244 | 15 | `combat` | 256/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 4/10) | [0]*EL DIABLO - BANDIT BOSS 158/506hp (6/9,0/10) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 0 0` — (1,4-2,4) 3D | Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY; Took 34 dmg |
| 245 | 15 | `combat` | 222/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 4/10) | [0]*EL DIABLO - BANDIT BOSS 158/506hp (0/9,0/10) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 0 3` — (2,5-2,6) 3X ~42dmg | Dealt 92 dmg |
| 246 | 15 | `combat` | 222/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 4/10) | [0]*EL DIABLO - BANDIT BOSS 66/506hp (0/9,4/10) · [2]RATTLER BANDIT 176/176hp (7/8) | `tmove 0 6` — (3,2-3,3) 4T +TURN | +1 EXTRA TURN |
| 247 | 15 | `combat` | 222/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 4/10) | [0]*EL DIABLO - BANDIT BOSS 66/506hp (0/9,4/10) · [2]RATTLER BANDIT 176/176hp (7/8) | `tmove 0 5` — (2,1-2,2) 5D +TURN | +1 EXTRA TURN |
| 248 | 15 | `combat` | 222/270hp 42atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 4/10) | [0]*EL DIABLO - BANDIT BOSS 66/506hp (0/9,4/10) · [2]RATTLER BANDIT 176/176hp (7/8) | `tmove 0 2` — (1,5-2,5) 3S +3star | Cast SNAP SHOT; Dealt 66 dmg; KO'd EL DIABLO - BANDIT BOSS; +1 EXTRA TURN |
| 249 | 15 | `combat` | 222/270hp 42atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 7/10) | [2]*RATTLER BANDIT 176/176hp (7/8) | `tmove 2 3` — (4,2-5,2) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 116 dmg; +1 EXTRA TURN |
| 250 | 15 | `combat` | 222/270hp 42atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 0/10) | [2]*RATTLER BANDIT 60/176hp (7/8) | `tmove 2 2` — (3,4-4,4) 3X ~42dmg | Dealt 42 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 36 dmg |
| 251 | 15 | `combat` | 186/270hp 42atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 0/10) | [2]*RATTLER BANDIT 18/176hp (0/8) | `tmove 2 3` — (2,4-2,5) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 18 dmg; KO'd RATTLER BANDIT; Cleared Lv 15 -> VICTORY! |

<details>
<summary>Board States & Raw JSON Replies by Turn (251 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=818p(384c)+9o 484ms
  r0:TXXCTCXC r1:STXSXCDC r2:DGGDSTDT r3:DGDXTCXC r4:CSCDDTDS r5:XXSGGXGD r6:SXCGCDXX
#002 Lv01 T02 [combat] reply={"m":0} -> move 0 | tok=798p(384c)+5o 483ms
  r0:TXXCTCTC r1:STXSCDXT r2:DGGDSCDG r3:DGDXTTDT r4:CSCDDCXC r5:XXSGGTDS r6:SXCGCDGD
#003 Lv01 T03 [combat] reply={"m":0} -> move 0 | tok=768p(384c)+5o 482ms
  r0:TXXGSXSS r1:STXSSTGC r2:DGGDTDDT r3:DGDXSCXG r4:CSCDDCTC r5:XXSGGTDS r6:SXCGCDGD
#004 Lv01 T04 [combat] reply={"m":0} -> move 0 | tok=738p(384c)+5o 403ms
  r0:TDCXGCDC r1:STXSSTGC r2:DGGDTDDT r3:DGDXSCXG r4:CSCDDCTC r5:XXSGGTDS r6:SXCGCDGD
#005 Lv01 T05 [combat] reply={"m":0} -> move 0 | tok=806p(384c)+5o 498ms
  r0:TDCXXGCC r1:STXGSCDC r2:DGGTDTGT r3:DGDXTCXG r4:CSCDDCTC r5:XXSGGTDS r6:SXCGCDGD
#006 Lv01 T06 [combat] reply={"m":1} -> move 1 | tok=833p(384c)+5o 490ms
  r0:TDCSTSSD r1:STCGSGCC r2:DGGTDCDC r3:DGDXTTGT r4:CSCDDCXG r5:XXSGGCTC r6:SXCGCTGS
#007 Lv01 T07 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=863p(384c)+9o 511ms
  r0:TDCDDTDD r1:STCGTGCC r2:DGGTDCDC r3:DGDXTTGT r4:CSCDDCXG r5:XXSGGCTC r6:SXCGCTGS
#008 Lv01 T08 [combat] reply={"m":0} -> move 0 | tok=782p(384c)+5o 458ms
  r0:TSGCTTDD r1:SDGCDGCC r2:DTSSGCDC r3:DGCDSTGT r4:CSCDXCXG r5:XXSGGCTC r6:SXCGCTGS
#009 Lv01 T09 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=872p(384c)+9o 710ms
  r0:DSGCTCDD r1:SSGCDTCC r2:TTSSGCDC r3:TGCDSTGT r4:CSCDXGXG r5:XXSGGTTC r6:SXCGCTGS
#010 Lv01 T10 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=832p(384c)+9o 497ms
  r0:DSXGTDGS r1:SSDCCSST r2:TTDCTGSD r3:TGGDTTCC r4:CSCDGTDT r5:XXCSXCTC r6:SXSXGTGS
#011 Lv01 T11 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=763p(384c)+9o 492ms
  r0:DSXGGCSC r1:SSDCTXCS r2:TTDCCXGT r3:TGGDTGSD r4:CSCDTCST r5:XXCSGDDC r6:SXSXXSCS
#012 Lv01 T11 [bounty_draft] reply={"p":2} -> pick 2 | tok=655p(384c)+5o 503ms
#013 Lv02 T01 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=931p(384c)+9o 514ms
  r0:XDGXTXTS r1:DXDGCXGG r2:STDGGDGX r3:TDGSGXCD r4:TDCTXTSX r5:SSTXSSGC r6:GCCTDTGS
#014 Lv02 T02 [combat] reply={"m":6} -> move 6 | tok=970p(384c)+5o 472ms
  r0:XDGXGTSX r1:DXDGCXGS r2:STDGGXGX r3:TDGSGDCD r4:TDCTXTSX r5:SSTXSSGC r6:GCCTDTGS
#015 Lv02 T03 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=879p(384c)+9o 494ms
  r0:XDGXDTSX r1:DXDCDXGS r2:STDGGXGX r3:TDGSXDCD r4:TDCTSTSX r5:SSTXSSGC r6:GCCTDTGS
#016 Lv02 T04 [combat] reply={"m":2} -> move 2 | tok=865p(384c)+5o 401ms
  r0:XDGXDDSX r1:DXDSDXGS r2:STDXGSGX r3:TDGXDTCD r4:TDCCSTSX r5:SSXGSSGC r6:GCCSDTGS
#017 Lv02 T05 [combat] reply={"m":2} -> move 2 | tok=868p(384c)+5o 401ms
  r0:CDGGDCSX r1:XXDGDXGS r2:CSDSGSGX r3:XDGSDTCD r4:DDCCSTSX r5:SSXGSSGC r6:GCCSDTGS
#018 Lv02 T05 [bounty_draft] reply={"p":2} -> pick 2 | tok=655p(384c)+5o 500ms
#019 Lv03 T01 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=791p(384c)+9o 481ms
  r0:SCTDGDDS r1:CSCGXCDC r2:DGXTTCSC r3:TSDGXSXS r4:XGXCGXTT r5:STSXDSCX r6:DXTDSDSX
#020 Lv03 T02 [combat] reply={"m":4} -> move 4 | tok=857p(384c)+5o 515ms
  r0:SCTXGDGX r1:CSCSGGDC r2:DGXTXCDC r3:TSDGTDSS r4:XGXCGSTT r5:STSXDSCX r6:DXTDSDSX
#021 Lv03 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=763p(384c)+9o 500ms
  r0:SCTXCCTX r1:CSCSGCXC r2:DGXTSXTC r3:TSDGTDGS r4:XGXCGGTT r5:STSXDCCX r6:DXTDSDSX
#022 Lv03 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=777p(384c)+9o 517ms
  r0:GXCGDXTX r1:STSDCCXC r2:DGXXGCTC r3:TSDTSXGS r4:XGXCTDTT r5:STSXDCCX r6:DXTDSDSX
#023 Lv03 T05 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=747p(384c)+9o 464ms
  r0:GXCGCXDS r1:STSGDTTC r2:DGXDCCTC r3:TSDXGCGS r4:XGXTSXTT r5:STSCTDCX r6:DXTXSCSX
#024 Lv03 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=822p(384c)+9o 580ms
  r0:GXTXXSTT r1:STGGDGGS r2:DGXGCXDC r3:TSCDGCGS r4:XGSTSXTT r5:STSCTDCX r6:DXTXSCSX
#025 Lv03 T07 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=787p(384c)+9o 422ms
  r0:GTGXTSTT r1:STSGDGGS r2:DGDGCXDC r3:TCCDGCGS r4:XGGTSXTT r5:STXCTDCX r6:DXTXSCSX
#026 Lv03 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=745p(384c)+9o 505ms
  r0:GCGDTDTT r1:STGSTSGS r2:DTSXDGDC r3:TGDGCXCS r4:XCCDSXTT r5:SGGTTDCX r6:DTTCSCSX
#027 Lv03 T09 [combat] reply={"m":2} -> move 2 | tok=796p(384c)+5o 480ms
  r0:GXGDDXGD r1:SSGSTSGS r2:DSSXDGDC r3:GCDGCXCS r4:XCCDSXTT r5:SGGTTDCX r6:DTTCSCSX
#028 Lv03 T10 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=820p(384c)+9o 523ms
  r0:CGCDDXGD r1:GXGDTSGS r2:DSGXDGDC r3:GCDGCXCS r4:XCCDSXTT r5:SGGTTDCX r6:DTTCSCSX
#029 Lv03 T11 [combat] reply={"m":1} -> move 1 | tok=826p(384c)+5o 483ms
  r0:CGCSDGGD r1:GXGGDXGS r2:DSGDTSDC r3:GCDGCGCS r4:XCCDSXTT r5:SGGTTDCX r6:DTTCSCSX
#030 Lv03 T12 [combat] reply={"m":0} -> move 0 | tok=790p(384c)+5o 489ms
  r0:DDGGDGGD r1:CXCSDXGS r2:DSGDTSDC r3:GCDGCGCS r4:XCCDSXTT r5:SGGTTDCX r6:DTTCSCSX
#031 Lv03 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=730p(384c)+9o 514ms
  r0:DDTGTSTD r1:CXCSDXGS r2:DSGDTSDC r3:GCDGCGCS r4:XCCDSXTT r5:SGGTTDCX r6:DTTCSCSX
#032 Lv03 T14 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=777p(384c)+9o 482ms
  r0:DCGGTSTD r1:CDTCDXGS r2:DXCCTSDC r3:CSGTCGCS r4:XCCXSXTT r5:SGGTTDCX r6:DTTCSCSX
#033 Lv03 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=865p(384c)+9o 582ms
  r0:GTXCTSTD r1:CXDCTXGS r2:CXGDDSDC r3:XDSCCGCS r4:SSGCSXTT r5:SGGTTDCX r6:DTTCSCSX
#034 Lv03 T16 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=808p(384c)+9o 488ms
  r0:TDSDSGTD r1:SGCXGSGS r2:GSSDTSDC r3:CXCDDGCS r4:CCXSCXTT r5:XTCXTDCX r6:SGSCSCSX
#035 Lv03 T17 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=774p(384c)+9o 548ms
  r0:DDSGCGTD r1:TGGTDSGS r2:SCCGGSDC r3:GDDSTGCS r4:CGTSDXTT r5:XTCXTDCX r6:SGSCSCSX
#036 Lv03 T17 [bounty_draft] reply={"p":1} -> pick 1 | tok=661p(384c)+5o 460ms
#037 Lv04 T01 [combat] reply={"t":0,"m":14} -> tmove 0 14 | tok=1009p(384c)+9o 510ms
  r0:DCTCDXDC r1:DDCCTXGG r2:XCDXCSTS r3:XGCGCGTT r4:DCXCGGSS r5:XXSXDCCG r6:TTDDGGCS
#038 Lv04 T02 [combat] reply={"m":12} -> move 12 | tok=927p(384c)+5o 584ms
  r0:XDSCSCDC r1:TCTSXXGG r2:DDTTDXTS r3:XCDCTSTT r4:XGCXCGSS r5:DCSCDCCG r6:TTDDGGCS
#039 Lv04 T03 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=817p(384c)+9o 606ms
  r0:XDSXDTDC r1:TCTCSCDG r2:DDTSXXGS r3:XCDTDXTT r4:XGCCTSTS r5:DCSXDGSG r6:TTDDGGCS
#040 Lv04 T04 [combat] reply={"m":2,"t":0} -> tmove 0 2 | tok=908p(384c)+9o 474ms
  r0:XDCXCXCT r1:TCSXCDDX r2:DDTSTTGC r3:XCTSSGDG r4:XGDTTXGS r5:DCSXSTTG r6:TTDDGDCS
#041 Lv04 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=833p(384c)+9o 397ms
  r0:XDCGDTTD r1:TCSXCDCT r2:DDTXCXDX r3:XCTSTDDC r4:XGDSSXGS r5:DCSXSTTG r6:TTDDGDCS
#042 Lv04 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=787p(384c)+9o 508ms
  r0:XDCTDTXS r1:TCSDCDCD r2:DDTCCXDX r3:XCTGTDDC r4:XGDXSXGS r5:DCXXSTTG r6:TTDDGDCS
#043 Lv04 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=761p(384c)+9o 585ms
  r0:XDCSDGGS r1:TCSTDTXD r2:DDTCCXDX r3:XCTGTDDC r4:XGDXSXGS r5:DCXXSTTG r6:TTDDGDCS
#044 Lv04 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=757p(384c)+9o 407ms
  r0:XDCSDCTD r1:TCSTDGXS r2:DDTCCTDD r3:XCTGTDDC r4:XGDXSXGS r5:DCXXSTTG r6:TTDDGDCS
#045 Lv04 T09 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=828p(384c)+9o 549ms
  r0:XDGTSCTD r1:XCTSTGXS r2:TDGSXTDD r3:XCCGTDDC r4:XGDXSXGS r5:DCXXSTTG r6:TTDDGDCS
#046 Lv04 T10 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=845p(384c)+9o 553ms
  r0:CDDGCCTD r1:DCGTSGXS r2:TDTSTTDD r3:XCGSXDDC r4:TGCGTXGS r5:DCDXSTTG r6:TTXXSGCS
#047 Lv04 T11 [combat] reply={"m":1} -> move 1 | tok=861p(384c)+5o 480ms
  r0:XSTSSTTD r1:CDSTGCXS r2:TCGGSGDD r3:XDTSXDDC r4:TCCSTXGS r5:DCDXSTTG r6:TTXXSGCS
#048 Lv04 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=847p(384c)+9o 411ms
  r0:XXTSCTTD r1:CDTTGCXS r2:TCGGSGDD r3:XDTSXDDC r4:TCCSTXGS r5:DCDXSTTG r6:TTXXSGCS
#049 Lv04 T13 [combat] reply={"m":3} -> move 3 | tok=844p(384c)+5o 488ms
  r0:XXTCGGTD r1:CDXSCTXS r2:TCGTSCDD r3:XDSSXDDC r4:TCCSTXGS r5:DCDXSTTG r6:TTXXSGCS
#050 Lv04 T14 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=827p(384c)+9o 504ms
  r0:XXCTGGTD r1:CXTDCTXS r2:TDXTTCDD r3:XCGCXDDC r4:TDSTTXGS r5:DCDXSTTG r6:TTXXSGCS
#051 Lv04 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=804p(384c)+9o 483ms
  r0:CXCTGGTD r1:CXTDCTXS r2:TSDTTCDD r3:XCGCXDDC r4:TDSTTXGS r5:DCDXSTTG r6:TTXXSGCS
#052 Lv04 T15 [bounty_draft] reply={"p":2} -> pick 2 | tok=661p(384c)+5o 508ms
#053 Lv05 T01 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=747p(512c)+9o 498ms
  r0:CSGGCXDD r1:XXSTSCTC r2:TGTTDDTC r3:SCXXGGSX r4:XCSDTTDD r5:DDSSXTDD r6:GTGDGGTS
#054 Lv05 T02 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=869p(384c)+9o 518ms
  r0:GDTXCXDD r1:XGCDSCTC r2:GSSGDDTC r3:SCGTGGSX r4:XCTDTTDD r5:DDGSXTDD r6:GTGDGGTS
#055 Lv05 T03 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=915p(384c)+9o 490ms
  r0:GGCDGCDD r1:XGXXCXTC r2:GSXDSCTC r3:SCCGDDSX r4:XCSDGGDD r5:DDCSXTDD r6:GTSDGGTS
#056 Lv05 T04 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=901p(384c)+9o 501ms
  r0:TXCTXSDD r1:XDDTXSTC r2:DXCSSCTC r3:TSSDGXSX r4:SSGDCCDD r5:XCSSXTDD r6:GTSDGGTS
#057 Lv05 T05 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=867p(384c)+9o 471ms
  r0:CXSTXSDD r1:TXCTXSTC r2:XDDSSCTC r3:DXCDGXSX r4:TSDDCCDD r5:XCCSXTDD r6:GTGDGGTS
#058 Lv05 T06 [combat] reply={"m":0} -> move 0 | tok=783p(384c)+5o 507ms
  r0:CDSTXSDD r1:TGCTXSTC r2:DTDSSCTC r3:DCCDGXSX r4:TSDDCCDD r5:XCCSXTDD r6:GTGDGGTS
#059 Lv05 T07 [combat] reply={"m":5} -> move 5 | tok=779p(384c)+5o 495ms
  r0:CDSDXSDD r1:TGCTSSTC r2:DTDTTCTC r3:DCCDGXSX r4:TSDDCCDD r5:XCCSXTDD r6:GTGDGGTS
#060 Lv05 T08 [combat] reply={"m":4} -> move 4 | tok=800p(384c)+5o 486ms
  r0:CDSTTXSD r1:TGCDXSTC r2:DTDTSSTC r3:DCCTTCSX r4:TSDDGXDD r5:XCCDCCDD r6:GTDSXTTS
#061 Lv05 T09 [combat] reply={"m":0} -> move 0 | tok=857p(384c)+5o 393ms
  r0:CDCGDXTD r1:TGGCGSSC r2:DTCTCGTC r3:DCSSDGTX r4:TSCXTCDD r5:XCDTGXDD r6:GTCSXTTS
#062 Lv05 T10 [combat] reply={"m":5} -> move 5 | tok=846p(384c)+5o 514ms
  r0:CTXDSXTD r1:TDCCDSSC r2:DTCTCGTC r3:DCSSDGTX r4:TSCXTCDD r5:XCDTGXDD r6:GTCSXTTS
#063 Lv05 T11 [combat] reply={"m":2} -> move 2 | tok=799p(384c)+5o 500ms
  r0:CTXDSXTD r1:TDSCDSSC r2:DTSTCGTC r3:DSDSDGTX r4:TSXXTCDD r5:XCDTGXDD r6:GTCSXTTS
#064 Lv05 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=757p(384c)+9o 646ms
  r0:XGGDSXTD r1:GXXCDSSC r2:STSTCGTC r3:CDDSDGTX r4:TSXXTCDD r5:XCDTGXDD r6:GTCSXTTS
#065 Lv05 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=746p(384c)+9o 430ms
  r0:XDSDSXTD r1:GCGDDSSC r2:SXTCCGTC r3:CTSTSGTX r4:TSXXTCDD r5:XCDTGXDD r6:GTCSXTTS
#066 Lv05 T14 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=750p(384c)+9o 506ms
  r0:XDSDCSDD r1:GCGDDXXC r2:SXTCCGCC r3:CTSTSGSX r4:TSXXTCDD r5:XCDTGXDD r6:GTCSXTTS
#067 Lv05 T15 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=735p(384c)+9o 403ms
  r0:XDSDCSDD r1:GCGTDXXC r2:SDSDCGCC r3:CCGDSGSX r4:TSSCTCDD r5:XCDTGXDD r6:GTCSXTTS
#068 Lv05 T16 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=750p(384c)+9o 510ms
  r0:XDSCCSDD r1:GCGTTXXC r2:SDSSCGCC r3:CCGTSGSX r4:TSSCTCDD r5:XCDTGXDD r6:GTCSXTTS
#069 Lv05 T17 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=819p(384c)+9o 490ms
  r0:DDGXDSDD r1:GCSCCXXC r2:SDGGTGCC r3:CCGXCGSX r4:TSSDCCDD r5:XCDCGXDD r6:GTCSXTTS
#070 Lv05 T18 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=751p(384c)+9o 503ms
  r0:DDXSTGDD r1:GCSXSSXC r2:SDTCGXCC r3:CCSXDGSX r4:TSSDTCDD r5:XCDCGXDD r6:GTCSXTTS
#071 Lv05 T19 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=776p(384c)+9o 482ms
  r0:XXCGCCDD r1:GCXXTGXC r2:SDTCGXCC r3:CCSXDGSX r4:TSSDTCDD r5:XCDCGXDD r6:GTCSXTTS
#072 Lv05 T20 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=777p(384c)+9o 509ms
  r0:CDXDCCDD r1:GSXGTGXC r2:SDTXGXCC r3:CCSXDGSX r4:TSSDTCDD r5:XCDCGXDD r6:GTCSXTTS
#073 Lv05 T20 [power_draft] reply={"p":0} -> pick 0 | tok=694p(384c)+5o 474ms
#074 Lv06 T01 [combat] reply={"m":10} -> move 10 | tok=1001p(384c)+5o 506ms
  r0:GXDTXCXT r1:TXGCXXDT r2:CDXGSDGD r3:DGSTXSTX r4:GCCTCDGG r5:GGCCGTGC r6:CTSCSTXD
#075 Lv06 T02 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=897p(384c)+9o 616ms
  r0:GCXTSCXT r1:TXDDXXDT r2:CXGGSDGD r3:DDXTXSTX r4:GGSCTDGG r5:GGCGGTGC r6:CTSTSTXD
#076 Lv06 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=851p(384c)+9o 465ms
  r0:XGTSSCXT r1:GXTGTXDT r2:CTGGSDGD r3:DCDTXSTX r4:GGSCTDGG r5:GGCGGTGC r6:CTSTSTXD
#077 Lv06 T04 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=873p(384c)+9o 517ms
  r0:XGCSSDGC r1:GXDGTCXT r2:CGXGSXGT r3:DCDTXSTX r4:GGSCTDGG r5:GGCGGTGC r6:CTSTSTXD
#078 Lv06 T05 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=860p(384c)+9o 510ms
  r0:XGCSSDGX r1:GXDGTCSD r2:CGXGSGCT r3:DCDTXSCC r4:GGSCTDDG r5:GGCGGTTC r6:CTSTSTXD
#079 Lv06 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=888p(384c)+9o 493ms
  r0:XGCSCGDX r1:GXDGTDGD r2:CGXGSGCT r3:DCDTXSGC r4:GGSCTDDG r5:GGCGGTTC r6:CTSTSTXD
#080 Lv06 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=894p(384c)+9o 474ms
  r0:XCCSCTDS r1:XXDGTGGX r2:CSXGSGCT r3:DCDTXSGC r4:GGSCTDDG r5:GGCGGTTC r6:CTSTSTXD
#081 Lv06 T08 [combat] reply={"m":10} -> move 10 | tok=933p(384c)+5o 508ms
  r0:XTCSGXCS r1:XCCGCTDX r2:CSDGTGGT r3:DCDTSGCC r4:GGSCXSGG r5:GGCGGDDC r6:CTSTSTXD
#082 Lv06 T09 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=895p(384c)+9o 510ms
  r0:XTCDGTGC r1:XDCSGCGD r2:SDDGCXCS r3:DTDGTTDX r4:GGSTSGGT r5:GGCCXSCC r6:CTSTSTXC
#083 Lv06 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=878p(384c)+9o 477ms
  r0:XTSXTGGD r1:XDTXDGXD r2:SCCDCTGS r3:DTTSSCCX r4:GGCGTXDT r5:GGSGDTCC r6:CTSTGXXC
#084 Lv06 T11 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=847p(384c)+9o 637ms
  r0:XTSXDDGD r1:XDTDTGGD r2:SCCDCTXS r3:DTTSSCCX r4:GGCGTXDT r5:GGSGDTCC r6:CTSTGXXC
#085 Lv06 T12 [combat] reply={"m":7} -> move 7 | tok=852p(384c)+5o 449ms
  r0:GDCCDDGD r1:SXTXTGGD r2:GTSDCTXS r3:SDTDSCCX r4:DCCSCXDT r5:GGSGDTCC r6:CTSTGXXC
#086 Lv06 T13 [combat] reply={"m":6} -> move 6 | tok=914p(384c)+5o 509ms
  r0:GTCSDDGD r1:GDCCTGGD r2:SXTDCTXS r3:GTSCDCCX r4:SDTXCXDT r5:DCCDDTCC r6:CTSTGXXC
#087 Lv06 T14 [combat] reply={"m":3} -> move 3 | tok=844p(384c)+5o 502ms
  r0:GTGCGSSD r1:GDCSCDGD r2:SXTDXGGS r3:GTSDDTXX r4:SDTXTXDT r5:DCCDDTCC r6:CTSTGXXC
#088 Lv06 T14 [bounty_draft] reply={"p":2} -> pick 2 | tok=690p(384c)+5o 491ms
#089 Lv07 T01 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=851p(384c)+9o 496ms
  r0:TTCXXTGS r1:SGDTGDDC r2:CGDTXSCG r3:SXGSTSDG r4:GCTSTDSS r5:GCCDDSCD r6:SXTXSGXG
#090 Lv07 T02 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=909p(384c)+9o 496ms
  r0:TTCDGXGS r1:SGDXXDDC r2:CGDTGSCG r3:SXGTXDDG r4:GCTSTGDS r5:GCCSTTCD r6:SXTXSGXG
#091 Lv07 T03 [combat] reply={"m":0} -> move 0 | tok=856p(384c)+5o 497ms
  r0:TTCXGTTS r1:SGDDCDSC r2:CGDTGSTG r3:SXGTXDCG r4:GCTSTGDS r5:GCCSTTCD r6:SXTXSGXG
#092 Lv07 T04 [combat] reply={"m":0} -> move 0 | tok=829p(384c)+5o 502ms
  r0:GCSSCTTS r1:SGTSGCSC r2:CDTCGSTG r3:SXSTXDCG r4:GCTSTGDS r5:GCCSTTCD r6:SXTXSGXG
#093 Lv07 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=804p(384c)+9o 488ms
  r0:GXXDCTTS r1:SCSCGCSC r2:CGXTGSTG r3:SDTCXDCG r4:GXXSTGDS r5:GCSSTTCD r6:SXTXSGXG
#094 Lv07 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=809p(384c)+9o 494ms
  r0:GTXSSDTS r1:SCSDGTSC r2:CGXTGSTG r3:SDTCXDCG r4:GXXSTGDS r5:GCSSTTCD r6:SXTXSGXG
#095 Lv07 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=808p(384c)+9o 427ms
  r0:GTTDCDTS r1:SCXDGTSC r2:CGDTGSTG r3:SDGCXDCG r4:GXTSTGDS r5:GCSSTTCD r6:SXTXSGXG
#096 Lv07 T08 [combat] reply={"m":6} -> move 6 | tok=915p(384c)+5o 498ms
  r0:GTTGCDSS r1:SCXSGSSC r2:CGTGGSXG r3:SDGCXDCG r4:GXTSTGDS r5:GCSSTTCD r6:SXTXSGXG
#097 Lv07 T09 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=928p(384c)+9o 483ms
  r0:GGXGCDSS r1:STTGCSSC r2:CCXSGSXG r3:SDTCXDCG r4:GXTSTGDS r5:GCSSTTCD r6:SXTXSGXG
#098 Lv07 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=921p(384c)+9o 549ms
  r0:GGXTCDSS r1:STTGCSSC r2:CCXCSSXG r3:SDTGXDCG r4:GXTCTGDS r5:GCSGTTCD r6:SXTCXGXG
#099 Lv07 T11 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=920p(384c)+9o 471ms
  r0:GCTDCDSS r1:GTTGCSSC r2:SGXXSSXG r3:SDTGXDCG r4:GXTCTGDS r5:GCSGTTCD r6:SXTCXGXG
#100 Lv07 T12 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=874p(384c)+9o 487ms
  r0:GCXDXDSS r1:GTXDCSSC r2:SGTGCSXG r3:SDCGSDCG r4:GXCCTGDS r5:GCSGTTCD r6:SXTCXGXG
#101 Lv07 T13 [combat] reply={"m":7} -> move 7 | tok=908p(384c)+5o 466ms
  r0:GCGDXSTS r1:GCXSXGSS r2:STXDCDSC r3:SGTDCSXG r4:GDCXSSCG r5:GXSCTGCS r6:SXTCXGXG
#102 Lv07 T14 [combat] reply={"t":1,"m":13} -> tmove 1 13 | tok=971p(384c)+9o 511ms
  r0:XCGTXSTS r1:DCXTXGSS r2:TTXXCDSC r3:GSTSCSXG r4:GDCXSSCG r5:SXSCTGCS r6:SXTCXGXG
#103 Lv07 T15 [combat] reply={"m":6} -> move 6 | tok=1044p(384c)+5o 493ms
  r0:XGDGXSTS r1:DCGCXGSS r2:TCXGCDSC r3:GTXGCSXG r4:GSTTSSCG r5:SDSTTGCS r6:SXTSXGXG
#104 Lv07 T16 [combat] reply={"t":1,"m":16} -> tmove 1 16 | tok=1011p(384c)+9o 524ms
  r0:XGDTXSTS r1:DCCXXGSS r2:TCXGCDSC r3:GTXGCSXG r4:GSTTSSCG r5:SDSTTGCS r6:SXTSXGXG
#105 Lv07 T17 [combat] reply={"m":3} -> move 3 | tok=1014p(384c)+5o 477ms
  r0:XGXGSSTD r1:DCDTXGSC r2:TCCGCDSG r3:GTXGCSXS r4:GSTTSSCS r5:SDSTTGCC r6:SXTSXGXS
#106 Lv07 T18 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=907p(384c)+9o 489ms
  r0:XDTTSSTD r1:DCSCXGSC r2:TGXGTDSG r3:GCDGCSXS r4:GSXCSSCS r5:SDSXTGCC r6:SXTSXGXS
#107 Lv07 T19 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=811p(384c)+9o 500ms
  r0:DDTTSSGD r1:SCSCXGGC r2:STXGTDDG r3:XCDGCSTX r4:DSXCSSCS r5:SDSXTGCC r6:SXTSXGXS
#108 Lv07 T19 [bounty_draft] reply={"p":0} -> pick 0 | tok=682p(384c)+5o 491ms
#109 Lv08 T01 [combat] reply={"m":4} -> move 4 | tok=966p(384c)+5o 506ms
  r0:TXDDCTSC r1:GGXDSCTC r2:XTSGGCGD r3:SXGTXDXC r4:XGDCDDCT r5:DDCCDGTG r6:DDXXCGTX
#110 Lv08 T02 [combat] reply={"m":5} -> move 5 | tok=965p(384c)+5o 481ms
  r0:XCGDCTSC r1:SGDDSCTC r2:GTSGGCGD r3:TSGTXDXC r4:GGDCDDCT r5:DDCCDGTG r6:DDXXCGTX
#111 Lv08 T03 [combat] reply={"m":13} -> move 13 | tok=995p(384c)+5o 504ms
  r0:GSDDXTSC r1:XCGDGCTC r2:SGDGCCGD r3:GTSTCXXC r4:TSGCSDCT r5:GGCCGGTG r6:DDXXCGTX
#112 Lv08 T04 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=830p(384c)+9o 534ms
  r0:DXXGCSSC r1:GSGSXXTC r2:XCTSXTGD r3:SGDTGCXC r4:GTSDCXCT r5:TSCDSDTG r6:DDXTXGTX
#113 Lv08 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=859p(384c)+9o 540ms
  r0:DXXGCSST r1:GSGSXSCC r2:XCTSXXSX r3:SGDTGTTD r4:GTSDCCSC r5:TSCDSXTC r6:DDXTGDGG
#114 Lv08 T06 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=939p(384c)+9o 514ms
  r0:DXXTDGGT r1:GSGGCSSC r2:XCTSXSCS r3:SGTGGTTD r4:GTSSCCSC r5:TSCSSXTC r6:DDXTGDGG
#115 Lv08 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=895p(384c)+9o 495ms
  r0:DTDTTGGT r1:GXXTDSSC r2:XSGGCSCS r3:SCTSXTTD r4:GGTGGCSC r5:TTCSCXTC r6:DDXTGDGG
#116 Lv08 T08 [combat] reply={"m":1} -> move 1 | tok=861p(384c)+5o 507ms
  r0:CSDTTCSD r1:DTDTDGGT r2:GSGGCSCC r3:SCTSXTTD r4:GGTGGCSC r5:TTCSCXTC r6:DDXTGDGG
#117 Lv08 T09 [combat] reply={"m":1} -> move 1 | tok=897p(384c)+5o 502ms
  r0:CSTXGDTS r1:DTDTTCSD r2:GSDTDSGT r3:SCTSXTTD r4:GGTGGCSC r5:TTCSCXTC r6:DDXTGDGG
#118 Lv08 T10 [combat] reply={"m":8} -> move 8 | tok=867p(384c)+5o 490ms
  r0:CGSGCDTS r1:DSCXGCSD r2:GSDTDSGT r3:SCTSXTTD r4:GGTGGCSC r5:TTCSCXTC r6:DDXTGDGG
#119 Lv08 T11 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=844p(384c)+9o 504ms
  r0:CGXTSSXG r1:DSSGCDTS r2:GSCXGCSD r3:SCDTDSGT r4:GTTSXTTD r5:TTCSCCSC r6:DDXTDXTC
#120 Lv08 T12 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=839p(384c)+9o 502ms
  r0:CTXGGXDT r1:DGXCSDCG r2:GSSTCDCD r3:SSCGGCGT r4:GCDXDSXD r5:TTSSXSTC r6:DDXTDXGC
#121 Lv08 T13 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=859p(384c)+9o 608ms
  r0:CTXTGCCS r1:DGXGGTGX r2:GSSCSXDT r3:SSCTCXCG r4:GCDXDSXT r5:TTSSXSTC r6:DDXTDXGC
#122 Lv08 T14 [combat] reply={"m":6} -> move 6 | tok=888p(384c)+5o 469ms
  r0:CTXTXDSS r1:DGXGTGCX r2:GSSCGSCT r3:SSCTGXGG r4:GCDXSTST r5:TTSSXSTC r6:DDXTDXGC
#123 Lv08 T15 [combat] reply={"m":7} -> move 7 | tok=1006p(384c)+5o 486ms
  r0:CXGTTGSD r1:CTCTXDGX r2:DGXGTGXT r3:GSXCGSGG r4:GCCTGXST r5:TTDXXTTC r6:DDXTDXGC
#124 Lv08 T16 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=891p(384c)+9o 529ms
  r0:CXGTDDST r1:CTCTTGSD r2:DGXGXDGX r3:GSXCTSXT r4:GCCTGXST r5:TTDXXTTC r6:DDXTDXGC
#125 Lv08 T16 [bounty_draft] reply={"p":2} -> pick 2 | tok=679p(384c)+5o 463ms
#126 Lv09 T01 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=893p(384c)+9o 517ms
  r0:CCTDGXST r1:SCDCGDGS r2:TXXSDSXC r3:TCTSCDTX r4:DCDGXCGX r5:CTDTCGXS r6:TXCXSCTD
#127 Lv09 T02 [combat] reply={"m":1} -> move 1 | tok=836p(384c)+5o 497ms
  r0:CCTDGXSC r1:SCDCGDGS r2:TXXSDGCC r3:TCTSCXTT r4:DCDGXDGS r5:CTDTGSXS r6:TXCXSDTD
#128 Lv09 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=774p(384c)+9o 481ms
  r0:CDTDGTSC r1:SDDCGXSS r2:TXXSDDCC r3:TCTSCXTT r4:DXDGXDGS r5:CTDTGSXS r6:TXCXSDTD
#129 Lv09 T04 [combat] reply={"m":4} -> move 4 | tok=930p(384c)+5o 506ms
  r0:XSXTSTCS r1:XSGGXGCT r2:DGDSGGDT r3:CTSTDDGD r4:GGDCCSCS r5:DCXTTGXD r6:XCCDTSSD
#130 Lv09 T05 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=871p(384c)+9o 516ms
  r0:XSXTCDGD r1:XSGGDTDC r2:DGDSSGXS r3:CTSTXTXT r4:GGDCCGCT r5:DCXTTGXD r6:XCCDTSSD
#131 Lv09 T06 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=989p(384c)+9o 491ms
  r0:XSDSCSSD r1:XSXGTDGC r2:DGGTCTTS r3:CTDGDGGT r4:GGDTXTDT r5:DCXTTGGD r6:XCCDTSSD
#132 Lv09 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=975p(384c)+9o 474ms
  r0:XGXGGTGD r1:XSDDCSSC r2:DSXSCDGS r3:CTDGDGGT r4:GGDTXTDT r5:DCXTTGGD r6:XCCDTSSD
#133 Lv09 T08 [combat] reply={"m":7} -> move 7 | tok=924p(384c)+5o 497ms
  r0:XXGDGTGD r1:XSDDCSSG r2:DSXSCDGD r3:CTDGDGGD r4:GGDTXTTC r5:DCXTTGGS r6:XCCDTSST
#134 Lv09 T09 [combat] reply={"m":5} -> move 5 | tok=931p(384c)+5o 510ms
  r0:XXGGSXGG r1:XSDDGGDD r2:DSXDCTCG r3:CTDSCSDD r4:GGDGDGGC r5:DCXTXGSS r6:XCCDTSST
#135 Lv09 T10 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=825p(384c)+9o 510ms
  r0:SGDCGTGG r1:XXCDSXDD r2:XSTDCTCG r3:DSTXCSDD r4:CTDSDGGC r5:DCXTXGSS r6:XCCDTSST
#136 Lv09 T10 [bounty_draft] reply={"p":2} -> pick 2 | tok=687p(384c)+5o 487ms
#137 Lv10 T01 [combat] reply={"m":6} -> move 6 | tok=938p(384c)+5o 486ms
  r0:TXDTTGXT r1:CGXCDDSS r2:XDSDDXCC r3:TSCXSCGD r4:CXSCDCSX r5:STSDGSXS r6:TSCTSXTS
#138 Lv10 T02 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=907p(384c)+9o 510ms
  r0:TXXTTGXT r1:CGTCDDSS r2:XDGDDXCC r3:TCTXSCGD r4:CXDCDCSX r5:STXDGSXS r6:TSCTSXTS
#139 Lv10 T03 [combat] reply={"m":2} -> move 2 | tok=896p(384c)+5o 479ms
  r0:TGDGTGXT r1:CGXCDDSS r2:XDGDDXCC r3:TCTXSCGD r4:CXDCDCSX r5:STXDGSXS r6:TSCTSXTS
#140 Lv10 T04 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=859p(384c)+9o 517ms
  r0:TDCSSTXT r1:CGDGTXSS r2:XDXCDSXC r3:TGTXSGGD r4:CXDCDDSX r5:STXDGSXS r6:TSCTSXTS
#141 Lv10 T05 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=990p(384c)+9o 500ms
  r0:TDSXSDXT r1:CGCSSTSS r2:XDDGTXXC r3:TGXCDSGD r4:CXTXSGSX r5:STXCGSXS r6:TSCTSXTS
#142 Lv10 T06 [combat] reply={"t":1,"m":13} -> tmove 1 13 | tok=1005p(384c)+9o 483ms
  r0:TDGXSDXT r1:CDSTSTSS r2:XGCCTXXC r3:TDDXDSGD r4:CGTXSGSX r5:STXSGSXS r6:TSTGSXTS
#143 Lv10 T07 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=910p(384c)+9o 594ms
  r0:GXTTSDXT r1:TCDCSTSS r2:TDGSTXXC r3:CDSXDSGD r4:XGCTSGSX r5:TDDCGSXS r6:CGTGSXTS
#144 Lv10 T08 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=813p(384c)+9o 509ms
  r0:GXTTDSTC r1:TCDCSDTG r2:TDGSTCXT r3:CDSXDSXC r4:XGCTGDGD r5:TDDCGTSS r6:CGTGSXTS
#145 Lv10 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=782p(384c)+9o 504ms
  r0:GXTGSTTC r1:TCCTXSTG r2:TDGSCCXT r3:CDSXDSXC r4:XGCTSDGD r5:TDDCTTSS r6:CGTSDXTS
#146 Lv10 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=769p(384c)+9o 465ms
  r0:GXTGXGXC r1:TCCTXTSG r2:TDGSCCTX r3:CDSXDSXC r4:XGCTSDGD r5:TDDCTTSS r6:CGTSDXTS
#147 Lv10 T11 [combat] reply={"m":3} -> move 3 | tok=853p(384c)+5o 500ms
  r0:GGTSDSXC r1:TDTSXGSG r2:TCCGXTTX r3:CDGTCCXC r4:XXSSDSGD r5:TGDXSDSS r6:CGTSDXTS
#148 Lv10 T12 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=795p(384c)+9o 532ms
  r0:GGXXTSXC r1:TDTSDSSG r2:TCTSXGTX r3:CDCGXTXC r4:XXGTCCGD r5:TGDXDDSS r6:CGTSDXTS
#149 Lv10 T13 [combat] reply={"m":2} -> move 2 | tok=861p(384c)+5o 568ms
  r0:GCTXTSXC r1:GTXSDSSG r2:TXTSXGTX r3:TGTGXTXC r4:XGXTCCGD r5:TDDXDDSS r6:CDTSDXTS
#150 Lv10 T14 [combat] reply={"m":0} -> move 0 | tok=862p(384c)+5o 749ms
  r0:GCGXTSXC r1:GXXSDSSG r2:TXXSXGTX r3:TGTGXTXC r4:XGXTCCGD r5:TDDXDDSS r6:CDTSDXTS
#151 Lv10 T15 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=816p(384c)+9o 461ms
  r0:CCSGTSXC r1:DXDSDSSG r2:GXTSXGTX r3:TGTGXTXC r4:SGXTCCGD r5:XDDXDDSS r6:CDTSDXTS
#152 Lv10 T16 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=850p(384c)+9o 479ms
  r0:CTGSTXXC r1:DCGGTSSG r2:XDTTXGTX r3:TCTGXTXC r4:SXXTCCGD r5:XDDXDDSS r6:CDTSDXTS
#153 Lv10 T17 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=924p(384c)+9o 507ms
  r0:CTGSSDSC r1:DTTGTDXG r2:XCXDGXSX r3:TDXGXGXC r4:SCCTXTGD r5:XDTGCCSS r6:CDSSDXTS
#154 Lv10 T18 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=808p(384c)+9o 481ms
  r0:CTGXDSXC r1:DTTCGGXG r2:XCXGSDCX r3:TDXDTDSC r4:SCCTXTGD r5:XDTGCCSS r6:CDSSDXTS
#155 Lv10 T18 [power_draft] reply={"p":2} -> pick 2 | tok=717p(384c)+5o 514ms
#156 Lv11 T01 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=969p(384c)+9o 488ms
  r0:TTDCDCTX r1:XTGTTXDX r2:DCCTSGSG r3:SSGCXGXT r4:GDGCSSTG r5:SCXTCSDC r6:SXGCSDCX
#157 Lv11 T02 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=907p(384c)+9o 494ms
  r0:TTSTDCTX r1:XTGTTXDX r2:DXSGSGSG r3:SSDXXGXT r4:GDDCSSTG r5:SCXTTSDC r6:SXGTSDCX
#158 Lv11 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=1075p(384c)+9o 506ms
  r0:CDXTSGGS r1:GCTXSTCG r2:DTDSCCGT r3:STSSXDCT r4:CXSDSCXG r5:TGDXCXTC r6:DCGCTTCX
#159 Lv11 T04 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=933p(384c)+9o 505ms
  r0:CXCCDTDT r1:GDDTCGXS r2:DCXSCSCT r3:STDXGTGT r4:CXSSGDXG r5:TGDDCCTC r6:DCGCTTCX
#160 Lv11 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=927p(384c)+9o 514ms
  r0:CXCCSSXS r1:GDDTSTXT r2:DCXSDTDS r3:STDXCGXT r4:CXSSCSCT r5:TGDDGTGG r6:DCGCGDXX
#161 Lv11 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=831p(384c)+9o 475ms
  r0:TTCCTSTX r1:GDDTSDCC r2:DCXSDXST r3:STDXCGDX r4:CXSSCSCS r5:TGDDGTGG r6:DCGCGDXX
#162 Lv11 T07 [combat] reply={"m":3} -> move 3 | tok=891p(384c)+5o 819ms
  r0:TDTXDCDS r1:GTCSSTGX r2:DTGDXSTC r3:SCXSGDCT r4:CTDTTXSX r5:TGDSSTDS r6:DCGCGDXX
#163 Lv11 T08 [combat] reply={"m":1} -> move 1 | tok=944p(384c)+5o 445ms
  r0:DCTCCSDS r1:GTCXDCGX r2:DTGXDTTC r3:SCXSGDCT r4:CTDTTXSX r5:TGDSSTDS r6:DCGCGDXX
#164 Lv11 T09 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=880p(384c)+9o 410ms
  r0:DSGCTSDS r1:GTTXDCGX r2:DTGXDTTC r3:SCXSGDCT r4:CTDTTXSX r5:TGDSSTDS r6:DCGCGDXX
#165 Lv11 T10 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=863p(384c)+9o 535ms
  r0:DSGXTGXC r1:GTTSDSDS r2:DTGXDCGX r3:SCSCGDCC r4:CTDTTXSX r5:TGDSSTDS r6:DCGCGDXX
#166 Lv11 T11 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=945p(384c)+9o 470ms
  r0:DSGDTGTS r1:GTTXTDXC r2:DTGSDGDC r3:SCSXDSGS r4:CTDCGDSC r5:TGDSSXDS r6:DCGCGDXS
#167 Lv11 T12 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=917p(384c)+9o 501ms
  r0:DSGDTGTX r1:GTTXTDXX r2:DTGSDGDD r3:SCSXDSGT r4:CTDCGDCS r5:TGDSSXDC r6:DCGCGDXC
#168 Lv11 T13 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=916p(384c)+9o 479ms
  r0:DSGDCTDT r1:GTTXTGTX r2:DTGSTGXX r3:SCSXDSGT r4:CTDCGDCS r5:TGDSSXDC r6:DCGCGDXC
#169 Lv11 T14 [combat] reply={"m":7} -> move 7 | tok=908p(384c)+5o 577ms
  r0:DSGDCTDT r1:GTTXTGTG r2:DTGSTGXD r3:SCSXDSGG r4:CTDCGDSC r5:TGDSSXDT r6:DCGCGDTT
#170 Lv11 T15 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=898p(384c)+9o 534ms
  r0:TGTDGCTC r1:DTGXCXGT r2:GDTSTCDG r3:DTGXDTXD r4:CCDCGCSC r5:TGDSSDXT r6:DCGCGSTT
#171 Lv11 T16 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=910p(384c)+9o 586ms
  r0:TDTDDXTC r1:DDGDGCGT r2:GSDXCXDG r3:DGGSTCXD r4:CCDXDTSC r5:TGDCGCXT r6:DCGCGDTT
#172 Lv11 T17 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=855p(384c)+9o 488ms
  r0:XTXCDXTC r1:TDTDGCGT r2:GSGXCXDG r3:DGGSTCXD r4:CCDXDTSC r5:TGDCGCXT r6:DCGCGDTT
#173 Lv11 T18 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=856p(384c)+9o 491ms
  r0:GTXTDXTC r1:XDXDGCGT r2:GSGXCXDG r3:DGGSTCXD r4:CCDXDTSC r5:TGDCGCXT r6:DCGCGDTT
#174 Lv11 T19 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=801p(384c)+9o 535ms
  r0:GGXDGXTC r1:GTSTGCGT r2:XDCDCXDG r3:DSGSTCXD r4:CCDXDTSC r5:TGDCGCXT r6:DCGCGDTT
#175 Lv11 T20 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=818p(384c)+9o 663ms
  r0:GGXDGXCC r1:GTSTGXTT r2:XDCDXCDG r3:DSGSTDXD r4:CCDXDTSC r5:TGDCGCXT r6:DCGCGDTT
#176 Lv11 T21 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=792p(384c)+9o 564ms
  r0:GGXDSTSC r1:GTSTGCCT r2:XDCCGGTG r3:DSGSTDXD r4:CCDXDTSC r5:TGDCGCXT r6:DCGCGDTT
#177 Lv11 T22 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=810p(384c)+9o 449ms
  r0:GGXDDXXC r1:GTSTTCDT r2:XDCGSTST r3:DSGSTDXD r4:CCDXDTSC r5:TGDCGCXT r6:DCGCGDTT
#178 Lv11 T23 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=782p(384c)+9o 505ms
  r0:TCXDTTXC r1:GSXCSXCT r2:XDCGSTST r3:DSGSTDXD r4:CCDXDTSC r5:TGDCGCXT r6:DCGCGDTT
#179 Lv11 T24 [combat] reply={"m":6} -> move 6 | tok=974p(384c)+5o 477ms
  r0:TCXCCXXC r1:GSXDCGCT r2:XDCCGCST r3:DSGGCDXD r4:CCDTGTSC r5:TGDCXCXT r6:DCGCSDTT
#180 Lv11 T24 [bounty_draft] reply={"p":2} -> pick 2 | tok=714p(384c)+5o 493ms
#181 Lv12 T01 [combat] reply={"m":1} -> move 1 | tok=1060p(384c)+5o 514ms
  r0:XSDGGDGG r1:CDCDDTGS r2:DXCDTXCX r3:DDGGXCSX r4:CTGSDCDT r5:TSSTDXCC r6:SXXSGDDT
#182 Lv12 T02 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=970p(384c)+9o 508ms
  r0:XXDGCDGG r1:CSCGGTGS r2:DXCDTXCX r3:DDGGXCSX r4:CTGSDCDT r5:TSSTDXCC r6:SXXSGDDT
#183 Lv12 T03 [combat] reply={"m":8} -> move 8 | tok=927p(384c)+5o 461ms
  r0:GGXDCDGG r1:CTDGGTGS r2:DSCGTXCX r3:DXCDXCSX r4:CDGGDCDT r5:TTGSDXCC r6:SXXTGDDT
#184 Lv12 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=868p(384c)+9o 512ms
  r0:GTTSSDGG r1:CGXSGTGS r2:DTXDTXCX r3:DSDGGCSX r4:CXCGCCDT r5:TDCDTXCC r6:STGSTGDT
#185 Lv12 T05 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=889p(384c)+9o 514ms
  r0:GTTXDTGG r1:CGXSSXGS r2:DTXSGDXX r3:DSDDTDSX r4:CXCGCTDT r5:TDCDTXCC r6:STGSTGDT
#186 Lv12 T06 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=978p(384c)+9o 528ms
  r0:GTCXCGTT r1:CGTXGXXC r2:DTXSSTGS r3:DSXSSDSX r4:CXCGDCDT r5:TDCDSXCC r6:STGSGGDT
#187 Lv12 T07 [combat] reply={"m":9} -> move 9 | tok=966p(384c)+5o 546ms
  r0:GSXCCGTT r1:CTXXGXXC r2:DGGTSTGS r3:DTCSSDSX r4:CSCSDCDT r5:TXXGSXCC r6:STGSGGDT
#188 Lv12 T08 [combat] reply={"m":1} -> move 1 | tok=956p(384c)+5o 526ms
  r0:GSXDSXTS r1:CTCXSSXT r2:DGXDXGTC r3:DTXCGGXS r4:CSGXSXGX r5:TXCXCTST r6:STXTGXDT
#189 Lv12 T09 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=875p(384c)+9o 495ms
  r0:GSTDSXTS r1:CTXCSSXT r2:DGSDXGTC r3:DTSCGGXS r4:CSGXSXGX r5:TXCXCTST r6:STXTGXDT
#190 Lv12 T09 [bounty_draft] reply={"p":2} -> pick 2 | tok=714p(384c)+5o 472ms
#191 Lv13 T01 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=991p(384c)+9o 502ms
  r0:CXSXDDGT r1:GTTSXDSX r2:XTXCCTSG r3:DCGCCDGG r4:TTSSDSDD r5:DSSTGGCD r6:TSDTDXGS
#192 Lv13 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=1087p(384c)+9o 493ms
  r0:CXSXGXXG r1:GTTSDDGT r2:XTXCXDSX r3:DCGCCTSG r4:TTSSCSGG r5:DSSTGGCD r6:TSDTDXGS
#193 Lv13 T03 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=1086p(384c)+9o 486ms
  r0:CXSGSGCG r1:GGTSDDGT r2:XCXCXDSX r3:DXGCCTSG r4:TCSSCSGG r5:DSSTGGCD r6:TSDTDXGS
#194 Lv13 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=940p(384c)+9o 522ms
  r0:TGCSSGCG r1:CXCGDDGT r2:GXSSXDSX r3:DGTCCTSG r4:TCGCCSGG r5:DCSTGGCD r6:TSDTDXGS
#195 Lv13 T05 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=995p(384c)+9o 483ms
  r0:TGGXGGCD r1:CXCDGXDX r2:GXCSSXSX r3:DGSGDDST r4:TGTSSTCG r5:DCSTGGCD r6:TSDTDXGS
#196 Lv13 T06 [combat] reply={"m":3} -> move 3 | tok=1010p(384c)+5o 528ms
  r0:TCTCSTDD r1:CGSCXDCX r2:GXDTGGCX r3:DXGDSCST r4:TGCGSTCG r5:DCCSGGCD r6:TSDGDXGS
#197 Lv13 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=945p(384c)+9o 462ms
  r0:TCTCSTGD r1:CGSCXDSX r2:GXDTGGCX r3:DXGDSSXT r4:TGCGSTCG r5:DCCSGGDD r6:TSDGDXGS
#198 Lv13 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=916p(384c)+9o 488ms
  r0:DSGXXTCC r1:TGGTCDGT r2:GGTSTDGS r3:DXSXDSTD r4:TXDTSTCG r5:DGGCXGDD r6:TSCTGXGS
#199 Lv13 T09 [combat] reply={"t":1,"m":11} -> tmove 1 11 | tok=1040p(384c)+9o 502ms
  r0:TGTCCGCC r1:DSCTGTGT r2:TGSSCGGS r3:DXSXSXTD r4:TXDTSCCG r5:DGGCXGDD r6:TSCTGXGS
#200 Lv13 T10 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=948p(384c)+9o 510ms
  r0:TGXCGTXS r1:DSTGXDCC r2:TGCSGTGT r3:DXSCSCCS r4:TXDTDGGD r5:DGGCGSCG r6:TSCTGXGS
#201 Lv13 T11 [combat] reply={"m":3} -> move 3 | tok=951p(384c)+5o 573ms
  r0:TGDDXTXS r1:DSXCGDCC r2:TGTGXTGT r3:DXCCGCCS r4:TXDTDGGD r5:DGGCGSCG r6:TSCTGXGS
#202 Lv13 T12 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=832p(384c)+9o 518ms
  r0:TGDDSXSS r1:DSXCXTXC r2:TGTGGDCT r3:DXCCXTGS r4:TXDTGCCD r5:DGGCXSCG r6:TSCTDXGS
#203 Lv13 T12 [bounty_draft] reply={"p":1} -> pick 1 | tok=708p(384c)+5o 486ms
#204 Lv14 T01 [combat] reply={"m":10} -> move 10 | tok=1066p(384c)+5o 498ms
  r0:TXXGCGTC r1:XCTXCSDD r2:XXSTGSSC r3:CSSDCXCC r4:GGCCDXSG r5:XXTCSSXX r6:GDDGDDCX
#205 Lv14 T02 [combat] reply={"m":2,"t":0} -> tmove 0 2 | tok=986p(384c)+9o 532ms
  r0:TDCXGTTS r1:TXDTXCSC r2:XCTSCGGD r3:CSSTCSDC r4:GGSDGSSC r5:XXTCDXCG r6:GDDGDDCX
#206 Lv14 T03 [combat] reply={"m":0} -> move 0 | tok=1053p(384c)+5o 467ms
  r0:TDSGGCTS r1:TXTGXCSC r2:XCCSCGGD r3:CSCXCSDC r4:GGDDGSSC r5:XXTCDXCG r6:GDDGDDCX
#207 Lv14 T04 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=1043p(384c)+9o 489ms
  r0:TDSGGCTS r1:TXTGXXSC r2:XCCSCGGD r3:CSCGSSDC r4:GGDDGSSC r5:XXTCDXCG r6:GDDGDDCX
#208 Lv14 T05 [combat] reply={"m":1} -> move 1 | tok=1018p(384c)+5o 498ms
  r0:TCCSGXDX r1:XDSXGCTC r2:XCCTXXGD r3:CSCDCGDC r4:GGDDGSSC r5:XXTCDXCG r6:GDDGDDCX
#209 Lv14 T06 [combat] reply={"m":2} -> move 2 | tok=1060p(384c)+5o 485ms
  r0:TCDDXCTX r1:XDGXGDDC r2:XCXTSXTD r3:CSGDCCGC r4:GGDDXCDC r5:XXTCDXCG r6:GDDGDDCX
#210 Lv14 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=1038p(384c)+9o 535ms
  r0:XXCDXCTX r1:GCDXGDDC r2:DDGTSXTD r3:TCXDCCGC r4:TSDDXCDC r5:CXTCDXCG r6:GDDGDDCX
#211 Lv14 T08 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=1119p(384c)+9o 489ms
  r0:XXCXXGGS r1:GCDDXGTG r2:DDGXGCTD r3:TCXTSXGT r4:TSDDCCDX r5:CXTDXCCG r6:GDGCDXCX
#212 Lv14 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=959p(384c)+9o 480ms
  r0:XXCDXSST r1:GCDDCSGS r2:DDGXTCTD r3:TCXTSSGT r4:TSDDCCDX r5:CXTDXXCG r6:GDGCDXCX
#213 Lv14 T10 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=886p(384c)+9o 504ms
  r0:XXCDXDSC r1:GCDDCSGT r2:DDGXTCTD r3:TCXTSSGT r4:TSDDCCDX r5:CXTDXXCG r6:GDGCDXCX
#214 Lv14 T11 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=850p(384c)+9o 542ms
  r0:XGSSCSXC r1:GXCDCDST r2:DCGSXDGD r3:TCXXCSTT r4:TSDDTCGX r5:CXTDSSDG r6:GDGTCXCX
#215 Lv14 T12 [combat] reply={"t":2,"m":6} -> tmove 2 6 | tok=904p(384c)+9o 449ms
  r0:XGDSGXXC r1:GGDXGSST r2:DXTDCDGD r3:TCSSCDTT r4:TSDTGSGX r5:CXTSTCDG r6:GDGTCXCX
#216 Lv14 T13 [combat] reply={"t":2,"m":6} -> tmove 2 6 | tok=908p(384c)+9o 491ms
  r0:XGDSXCXC r1:GGDCSXGT r2:DXTDTSSD r3:TCSSCDGT r4:TSDTCDTX r5:CXTSGSGG r6:GDGTTXDX
#217 Lv14 T14 [combat] reply={"t":2,"m":7} -> tmove 2 7 | tok=990p(384c)+9o 508ms
  r0:XDTCXSCD r1:XGXSXCXC r2:DXTCSXGT r3:TCTDTCSD r4:TSDTCDGT r5:CXTSSDTX r6:GDGTTXDX
#218 Lv14 T15 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=895p(384c)+9o 491ms
  r0:XDXCXSCD r1:XGGSXCXC r2:DXDCSXGT r3:TCSDTCSD r4:TSTDCDGT r5:CXXSSDTX r6:GDGTTXDX
#219 Lv14 T16 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=951p(384c)+9o 496ms
  r0:CDXCCGCD r1:TGGSXSCC r2:SDDCSCGT r3:DCSDTCSD r4:DSTDCDGT r5:CXXSSDTX r6:GDGTTXDX
#220 Lv14 T17 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=894p(384c)+9o 506ms
  r0:CDXDGSGG r1:TGGCGXCD r2:SDDCXCGT r3:DCSDTXSD r4:DSTDCDGT r5:CXXSSDTX r6:GDGTTXDX
#221 Lv14 T18 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=998p(384c)+9o 466ms
  r0:CDXDSSGG r1:TGGCGSGD r2:SDDCGCCT r3:DCSDCGGD r4:DSTDCDGT r5:CXXSSDTX r6:GDGTTXDX
#222 Lv14 T19 [combat] reply={"m":3} -> move 3 | tok=1011p(384c)+5o 466ms
  r0:CDXCGGDG r1:TGGDCTDD r2:SDDCGDGT r3:DCSDGSXD r4:DSTDCDDT r5:CXXSSDTX r6:GDGTTXDX
#223 Lv14 T20 [combat] reply={"m":2} -> move 2 | tok=933p(384c)+5o 428ms
  r0:CDSTGGDG r1:TDXCCTDD r2:SGGXGDGT r3:DCSCGSXD r4:DSTCCDDT r5:CXXSSDTX r6:GDGTTXDX
#224 Lv14 T21 [combat] reply={"m":12} -> move 12 | tok=1057p(384c)+5o 521ms
  r0:CTGSGDDG r1:TXGTCTDD r2:SDSCCDGT r3:DDXSGSXD r4:DCSTCDDT r5:CSTSSDTX r6:GDGTTXDX
#225 Lv14 T21 [bounty_draft] reply={"p":0} -> pick 0 | tok=714p(384c)+5o 486ms
#226 Lv15 T01 [combat] reply={"m":13} -> move 13 | tok=1093p(384c)+5o 490ms
  r0:SCSGTSSG r1:TDTSXCCS r2:GGXTTGDG r3:CCGGXCDS r4:CTSTTDCX r5:GDTTDSSD r6:GTCGSSCS
#227 Lv15 T02 [combat] reply={"m":0} -> move 0 | tok=960p(384c)+5o 516ms
  r0:SCDTXXTS r1:TDSGDSSG r2:GGTSTCCS r3:CCXTXGDG r4:CTGGTCDS r5:GDSTXDCX r6:GTCGDSCD
#228 Lv15 T03 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=943p(384c)+9o 465ms
  r0:SCDTXSCC r1:TDSGDXXG r2:GGTSTCSS r3:CCXTXGDG r4:CTGGTCTS r5:GDSTXCCX r6:GTCGDSCD
#229 Lv15 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=868p(384c)+9o 449ms
  r0:SCDTDSTT r1:TDSGDDSC r2:GGTSTXCG r3:CCXTXGDG r4:CTGGTSTS r5:GDSTXGCX r6:GTCGDSCD
#230 Lv15 T05 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=1000p(384c)+9o 482ms
  r0:SCGSGSTT r1:TDDTGDSC r2:GGSGCXCG r3:CCXSGGDG r4:CTGGSSTS r5:GDSTTGCX r6:GTCGDSCD
#231 Lv15 T06 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=947p(384c)+9o 465ms
  r0:SCGSXCTT r1:TDDTGDSC r2:GGSCSXCG r3:CCXSGGDG r4:CTGGSSTS r5:GDSTTGCX r6:GTCGDSCD
#232 Lv15 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=848p(384c)+9o 498ms
  r0:SCGCDTXT r1:TDDXSDTT r2:GGSSXGSG r3:CCXTGDDG r4:CTGCSXTS r5:GDSTTGCX r6:GTCGDSCD
#233 Lv15 T08 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=908p(384c)+9o 515ms
  r0:XDDTXTXT r1:SCCTDDTT r2:TDGCDGSG r3:CCDTGDDG r4:CTGCSXTS r5:GDSTTGCX r6:GTCGDSCD
#234 Lv15 T09 [combat] reply={"t":2,"m":6} -> tmove 2 6 | tok=942p(384c)+9o 504ms
  r0:XSTGXTDC r1:SDDGDCXT r2:TDGXGCSG r3:CCDCGGDG r4:CTGCSXTS r5:GDSTTGCX r6:GTCGDSCD
#235 Lv15 T10 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=969p(384c)+9o 479ms
  r0:TCGDXTDC r1:XCTGDCXT r2:SSTGGCSG r3:TDGXGGDG r4:CTGCSXTS r5:GDSTTGCX r6:GTCGDSCD
#236 Lv15 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=839p(384c)+9o 512ms
  r0:TCGCXCDC r1:XCTDXTXT r2:SSTGDCSG r3:TDXDGCDG r4:CTGCSXTS r5:GDSTTGCX r6:GTCGDSCD
#237 Lv15 T12 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=850p(384c)+9o 493ms
  r0:TCGSXCDC r1:XCTCXSXT r2:SSTSGTSG r3:TDXCGTDG r4:CTGCSXTS r5:GDSTTGCX r6:GTCGDSCD
#238 Lv15 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=847p(384c)+9o 471ms
  r0:DCDSXCDC r1:TSGCXSXT r2:XCTTGTSG r3:TDXCGTDG r4:CTGCSXTS r5:GDSTTGCX r6:GTCGDSCD
#239 Lv15 T14 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=874p(384c)+9o 510ms
  r0:DCDTCCDC r1:TSGCDSXT r2:XCTGTTSG r3:TDXSGTDG r4:CTGTSXTS r5:GDSTTGCX r6:GTCGDSCD
#240 Lv15 T15 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=835p(384c)+9o 485ms
  r0:CDTSXGDC r1:TSGTGGXT r2:XCGXDSSG r3:TDXSGTDG r4:CTGTSXTS r5:GDSTTGCX r6:GTCGDSCD
#241 Lv15 T16 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=936p(384c)+9o 733ms
  r0:CDTXSSDC r1:TSTXSGXT r2:XCGSDSSG r3:TDXSGTDG r4:CTGTSXTS r5:GDSTTGCX r6:GTCGDSCD
#242 Lv15 T17 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=860p(384c)+9o 477ms
  r0:CDTXXDGC r1:TSTXDSDT r2:XCGDGGXG r3:TDXSGTDG r4:CTGTSXTS r5:GDSTTGCX r6:GTCGDSCD
#243 Lv15 T18 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=907p(384c)+9o 487ms
  r0:CDTXTTGC r1:TSTTXDDT r2:XCDGDSXG r3:TDSDGTDG r4:CTGTSXTS r5:GDSTTGCX r6:GTCGDSCD
#244 Lv15 T19 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=847p(384c)+9o 527ms
  r0:CDCSGCGC r1:TSTXXDDT r2:XCDGDSXG r3:TDSDGTDG r4:CTGTSXTS r5:GDSTTGCX r6:GTCGDSCD
#245 Lv15 T20 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=892p(384c)+9o 567ms
  r0:CDCCDGXC r1:TDCSGCGT r2:XSTXXSXG r3:TCSGGTDG r4:CTGTSXTS r5:GDSTTGCX r6:GTCGDSCD
#246 Lv15 T21 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=927p(384c)+9o 512ms
  r0:CCDSGSXC r1:TDDSSGDT r2:XDCTDCSG r3:TCTGDTDG r4:CTGTSXTS r5:GDSTTGCX r6:GTCGDSCD
#247 Lv15 T22 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=972p(384c)+9o 589ms
  r0:CCDGGSXC r1:TDDGSGDT r2:XDCDDCSG r3:TCGGDTDG r4:CTGSSXTS r5:GDSSTGCX r6:GTCGDSCD
#248 Lv15 T23 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=907p(384c)+9o 486ms
  r0:CCSGXCXC r1:TDDCTSDT r2:XCTTSCSG r3:TCGXDTDG r4:CTGSSXTS r5:GDSSTGCX r6:GTCGDSCD
#249 Lv15 T24 [combat] reply={"t":2,"m":3} -> tmove 2 3 | tok=885p(384c)+9o 488ms
  r0:CCSTCDTD r1:TDSCGGXT r2:XCDCXTDG r3:TCGXDTDG r4:CTGSSXTS r5:GDSSTGCX r6:GTCGDSCD
#250 Lv15 T25 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=878p(384c)+9o 424ms
  r0:CCTXXDTD r1:TDSTCGXT r2:XCSCGTDG r3:TCDCXTDG r4:CTGXDXTS r5:GDGSTGCX r6:GTCGDSCD
#251 Lv15 T26 [combat] reply={"t":2,"m":3} -> tmove 2 3 | tok=948p(384c)+9o 485ms
  r0:CCTDGXXD r1:TDSSGDDT r2:XCSTCGSG r3:TCDCGTSG r4:CTGCDTDS r5:GDGSTGCX r6:GTCGDSDD
```

</details>
