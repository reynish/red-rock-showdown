# Game 06 · DEPUTY (Balanced) — DEFEAT @ LV 9

- **Agent:** `DEPUTY` (Balanced persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 9** (`defeat`, Level `9/15`, Stage `2`)
- **Final Hero:** LV `9` | HP `0/240` | SHD `0` | ATK `32` | Mult `1.45x`
- **Final Powers (2/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] SPUR JAB` (T1 star, 7g)
- **Bounties Picked (7):** `bandolier_charge`, `saloon_tonic`, `iron_sights`, `bandolier_charge`, `bandolier_charge`, `saloon_tonic`, `iron_sights`
- **Combat Telemetry:** `120` swaps | `28` extra turns | `1707` dmg dealt | `621` dmg taken
- **LLM Usage & Timing:** `128` decisions (`0` fallbacks) | Prompt `108,540` tok (Cached `49,152` tok, `45.3%`) | Completion `984` tok | Total `109,524` tok | `59.26s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 10` — (5,0-5,1) 4S +TURN | Dealt 25 dmg; +1 EXTRA TURN |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 43/68hp | `move 3` — (1,6-1,7) 4C +TURN | +1 EXTRA TURN |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 43/68hp | `move 6` — (2,2-2,3) 3X ~18dmg | Dealt 18 dmg |
| 4 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 25/68hp | `tmove 0 3` — (3,3-4,3) 3D+3S | Took 15 dmg |
| 5 | 1 | `combat` | 165/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 25/68hp | `tmove 0 0` — (0,3-1,3) 3C | Took 10 dmg |
| 6 | 1 | `combat` | 155/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 25/68hp | `tmove 0 0` — (1,2-2,2) 3T | Took 14 dmg |
| 7 | 1 | `combat` | 141/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 25/68hp | `move 2` — (1,5-2,5) 3D | Took 12 dmg |
| 8 | 1 | `combat` | 129/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 25/68hp | `move 8` — (4,3-5,3) 3S | Took 27 dmg |
| 9 | 1 | `combat` | 102/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 25/68hp | `tmove 0 7` — (3,3-3,4) 3G+3S +3gold | (3,3-3,4) 3G+3S +3gold |
| 10 | 1 | `combat` | 102/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 25/68hp | `tmove 0 0` — (1,0-2,0) 3S | Cast SNAP SHOT; Dealt 25 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 11 | 1 | `bounty_draft` | 102/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 2 (HP 102->147) |
| 12 | 2 | `combat` | 147/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 7` — (3,5-3,6) 4T +TURN | +1 EXTRA TURN |
| 13 | 2 | `combat` | 147/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 8` — (3,4-4,4) 3T+3C | Took 21 dmg |
| 14 | 2 | `combat` | 126/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 1` — (0,5-1,5) 3X ~20dmg+3S | Dealt 20 dmg |
| 15 | 2 | `combat` | 126/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 67/87hp | `move 6` — (4,4-4,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 16 | 2 | `combat` | 126/180hp 20atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 67/87hp | `tmove 0 3` — (2,5-2,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; Took 11 dmg |
| 17 | 2 | `combat` | 115/180hp 20atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 29/87hp | `move 6` — (4,5-4,6) 3S | Took 11 dmg |
| 18 | 2 | `combat` | 104/180hp 20atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 29/87hp | `move 5` — (4,5-4,6) 4C +TURN | +1 EXTRA TURN |
| 19 | 2 | `combat` | 104/180hp 20atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 29/87hp | `move 1` — (1,1-2,1) 3S | (1,1-2,1) 3S |
| 20 | 2 | `combat` | 104/180hp 20atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 29/87hp | `tmove 0 0` — (1,6-1,7) 3C | (1,6-1,7) 3C |
| 21 | 2 | `combat` | 104/180hp 20atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 29/87hp | `move 0` — (0,3-0,4) 3T | +1 EXTRA TURN |
| 22 | 2 | `combat` | 104/180hp 20atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 29/87hp | `tmove 0 5` — (1,5-1,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 29 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 23 | 2 | `bounty_draft` | 104/180hp 20atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 3 (HP 104->178) |
| 24 | 3 | `combat` | 178/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (1,2-1,3) 3T | Took 16 dmg |
| 25 | 3 | `combat` | 162/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 4` — (2,2-3,2) 5G +TURN +5gold | +1 EXTRA TURN |
| 26 | 3 | `combat` | 162/210hp 20atk · [0]SNAP SHOT(T1 5/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 5` — (3,4-3,5) 3G+3C FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg |
| 27 | 3 | `combat` | 162/210hp 20atk · [0]SNAP SHOT(T1 2/6) | [0]*DUST DRIFTER 39/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 3` — (6,4-6,5) 3S | Took 11 dmg |
| 28 | 3 | `combat` | 151/210hp 20atk · [0]SNAP SHOT(T1 2/6) | [0]*DUST DRIFTER 39/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (1,4-2,4) 3T | (1,4-2,4) 3T |
| 29 | 3 | `combat` | 151/210hp 20atk · [0]SNAP SHOT(T1 2/6) | [0]*DUST DRIFTER 39/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,6-1,6) 3S | (0,6-1,6) 3S |
| 30 | 3 | `combat` | 151/210hp 20atk · [0]SNAP SHOT(T1 2/6) | [0]*DUST DRIFTER 39/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (3,4-3,5) 3D | Took 24 dmg |
| 31 | 3 | `combat` | 127/210hp 20atk · [0]SNAP SHOT(T1 2/6) | [0]*DUST DRIFTER 39/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 3` — (3,3-3,4) 3X ~20dmg | Dealt 20 dmg; Took 16 dmg |
| 32 | 3 | `combat` | 111/210hp 20atk · [0]SNAP SHOT(T1 2/6) | [0]*DUST DRIFTER 19/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 1` — (2,1-3,1) 3S | Took 11 dmg |
| 33 | 3 | `combat` | 100/210hp 20atk · [0]SNAP SHOT(T1 2/6) | [0]*DUST DRIFTER 19/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,1-1,1) 3X ~20dmg | Dealt 19 dmg; KO'd DUST DRIFTER |
| 34 | 3 | `combat` | 100/210hp 20atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 77/77hp | `move 0` — (2,1-2,2) 3G +3gold | Took 11 dmg |
| 35 | 3 | `combat` | 89/210hp 20atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 77/77hp | `move 9` — (5,4-6,4) 3T | (5,4-6,4) 3T |
| 36 | 3 | `combat` | 89/210hp 20atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 2` — (0,5-1,5) 3X ~20dmg | Dealt 20 dmg |
| 37 | 3 | `combat` | 89/210hp 20atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 57/77hp | `tmove 1 0` — (0,4-1,4) 3D | (0,4-1,4) 3D |
| 38 | 3 | `combat` | 89/210hp 20atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 57/77hp | `tmove 1 3` — (3,3-3,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg |
| 39 | 3 | `combat` | 89/210hp 20atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 19/77hp | `tmove 1 4` — (3,5-3,6) 3S | Took 15 dmg |
| 40 | 3 | `combat` | 74/210hp 20atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 19/77hp | `tmove 1 0` — (0,3-1,3) 3C | Took 11 dmg |
| 41 | 3 | `combat` | 63/210hp 20atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 19/77hp | `tmove 1 0` — (1,2-1,3) 3T | (1,2-1,3) 3T |
| 42 | 3 | `combat` | 63/210hp 20atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 19/77hp | `tmove 1 0` — (0,5-1,5) 3D | (0,5-1,5) 3D |
| 43 | 3 | `combat` | 63/210hp 20atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 19/77hp | `tmove 1 0` — (0,2-1,2) 3X ~20dmg | Dealt 19 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 44 | 3 | `bounty_draft` | 63/210hp 20atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 4 (HP 63->105) |
| 45 | 4 | `combat` | 105/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,5-0,6) 3D | (0,5-0,6) 3D |
| 46 | 4 | `combat` | 105/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `move 3` — (1,4-2,4) 3D | (1,4-2,4) 3D |
| 47 | 4 | `combat` | 105/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (1,4-2,4) 3X ~24dmg | Dealt 24 dmg |
| 48 | 4 | `combat` | 105/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 74/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,2-1,2) 3C | Took 12 dmg |
| 49 | 4 | `combat` | 93/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 74/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 2` — (2,2-2,3) 3S | Dealt 72 dmg |
| 50 | 4 | `combat` | 93/210hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 2/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (0,4-1,4) 3S+3C | (0,4-1,4) 3S+3C |
| 51 | 4 | `combat` | 93/210hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 2/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 9` — (5,2-5,3) 3X ~24dmg | Dealt 2 dmg; KO'd CATTLE RUSTLER |
| 52 | 4 | `combat` | 93/210hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 1` — (1,6-1,7) 3X ~24dmg | Dealt 24 dmg |
| 53 | 4 | `combat` | 93/210hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 57/81hp | `tmove 1 0` — (0,0-0,1) 3S | (0,0-0,1) 3S |
| 54 | 4 | `combat` | 93/210hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 57/81hp | `tmove 1 2` — (3,2-3,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; Took 11 dmg |
| 55 | 4 | `combat` | 82/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 11/81hp | `tmove 1 0` — (1,0-1,1) 3D | (1,0-1,1) 3D |
| 56 | 4 | `combat` | 82/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 11/81hp | `tmove 1 0` — (0,3-1,3) 3D | (0,3-1,3) 3D |
| 57 | 4 | `combat` | 82/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 11/81hp | `tmove 1 0` — (0,3-0,4) 3T | (0,3-0,4) 3T |
| 58 | 4 | `combat` | 82/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 11/81hp | `move 4` — (4,0-5,0) 3X ~24dmg | Dealt 11 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 59 | 4 | `bounty_draft` | 82/210hp 24atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 5 (HP 82->135) |
| 60 | 5 | `combat` | 135/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 9` — [target 1] (3,5-4,5) 4X ~38dmg +TURN | Targeted [1] CATTLE RUSTLER; Dealt 38 dmg; +1 EXTRA TURN |
| 61 | 5 | `combat` | 135/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 65/103hp | `tmove 1 10` — (4,2-4,3) 3D+4T +TURN | +1 EXTRA TURN |
| 62 | 5 | `combat` | 135/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 65/103hp | `tmove 1 7` — (2,3-2,4) 5S +TURN | +1 EXTRA TURN |
| 63 | 5 | `combat` | 135/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 65/103hp | `move 7` — (3,6-4,6) 3G +3gold | (3,6-4,6) 3G +3gold |
| 64 | 5 | `combat` | 135/210hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 65/103hp | `tmove 1 12` — (5,3-6,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; +1 EXTRA TURN |
| 65 | 5 | `combat` | 135/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 9/103hp | `tmove 1 11` — (4,3-5,3) 3X ~26dmg | Dealt 40 dmg; KO'd CATTLE RUSTLER; Took 15 dmg |
| 66 | 5 | `combat` | 120/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 110/141hp | `move 5` — (3,6-3,7) 3D | +1 EXTRA TURN |
| 67 | 5 | `combat` | 120/210hp 26atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 110/141hp | `tmove 0 0` — (0,0-1,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg |
| 68 | 5 | `combat` | 120/210hp 26atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 54/141hp | `move 0` — (0,0-1,0) 3T | (0,0-1,0) 3T |
| 69 | 5 | `combat` | 120/210hp 26atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 54/141hp | `tmove 0 2` — (2,6-3,6) 3S | Dealt 31 dmg; Took 15 dmg |
| 70 | 5 | `combat` | 105/210hp 26atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 23/141hp | `move 0` — (0,6-1,6) 3D | (0,6-1,6) 3D |
| 71 | 5 | `combat` | 105/210hp 26atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 23/141hp | `tmove 0 2` — (1,0-2,0) 3S | (1,0-2,0) 3S |
| 72 | 5 | `combat` | 105/210hp 26atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 23/141hp | `tmove 0 0` — (0,5-1,5) 3C | (0,5-1,5) 3C |
| 73 | 5 | `combat` | 105/210hp 26atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 23/141hp | `move 0` — (0,2-1,2) 3X ~26dmg | Dealt 23 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 74 | 5 | `power_draft` | 105/210hp 26atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 0` — Drafted SPUR JAB (T1 star) | Drafted SPUR JAB (T1 star); Started Lv 6 (HP 105->147) |
| 75 | 6 | `combat` | 147/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 16` — (4,2-5,2) 5S +TURN +5star | Cast SPUR JAB; Dealt 30 dmg; +1 EXTRA TURN |
| 76 | 6 | `combat` | 147/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 1/7) | [0]*DUST OUTLAW 83/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 13` — (4,6-5,6) 3X ~26dmg | Dealt 26 dmg |
| 77 | 6 | `combat` | 147/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 1/7) | [0]*DUST OUTLAW 57/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (0,4-0,5) 3C | (0,4-0,5) 3C |
| 78 | 6 | `combat` | 147/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 1/7) | [0]*DUST OUTLAW 57/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 1` — (3,2-3,3) 3S +3star | Cast SPUR JAB; Dealt 30 dmg; +1 EXTRA TURN |
| 79 | 6 | `combat` | 147/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DUST OUTLAW 27/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 1` — (1,2-1,3) 4X ~38dmg +TURN | Dealt 27 dmg; KO'd DUST OUTLAW; +1 EXTRA TURN |
| 80 | 6 | `combat` | 147/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [1]*DUST DRIFTER 90/90hp | `move 1` — (2,2-3,2) 3D+3G +3gold | +1 EXTRA TURN |
| 81 | 6 | `combat` | 147/210hp 26atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 4/7) | [1]*DUST DRIFTER 90/90hp | `move 3` — (3,7-4,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg |
| 82 | 6 | `combat` | 147/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 4/7) | [1]*DUST DRIFTER 34/90hp | `tmove 1 0` — (0,7-1,7) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 30 dmg; +1 EXTRA TURN |
| 83 | 6 | `combat` | 147/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [1]*DUST DRIFTER 4/90hp | `tmove 1 0` — (3,2-3,3) 3G +3gold | Took 39 dmg |
| 84 | 6 | `combat` | 108/210hp 26atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 0/7) | [1]*DUST DRIFTER 4/90hp | `tmove 1 0` — (0,2-0,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 4 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 85 | 6 | `bounty_draft` | 108/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 7 (HP 108->161) |
| 86 | 7 | `combat` | 161/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 9` — (4,1-5,1) 4C +TURN | Dealt 34 dmg; +1 EXTRA TURN |
| 87 | 7 | `combat` | 161/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*RATTLER BANDIT 94/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 7` — (3,3-3,4) 3S +3star | (3,3-3,4) 3S +3star |
| 88 | 7 | `combat` | 161/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [0]*RATTLER BANDIT 94/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 0` — (1,3-2,3) 4T +TURN | +1 EXTRA TURN |
| 89 | 7 | `combat` | 161/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [0]*RATTLER BANDIT 94/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 2` — (2,3-3,3) 3X ~28dmg | Dealt 28 dmg |
| 90 | 7 | `combat` | 161/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [0]*RATTLER BANDIT 66/128hp (3/8) · [1]DUST OUTLAW 118/118hp (6/9) | `tmove 0 1` — (0,3-0,4) 3X ~28dmg | Dealt 28 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 91 | 7 | `combat` | 141/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [0]*RATTLER BANDIT 38/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 1` — (1,5-2,5) 3T | Took 32 dmg |
| 92 | 7 | `combat` | 109/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [0]*RATTLER BANDIT 38/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 5` — (3,6-3,7) 3X ~28dmg | Dealt 28 dmg; Took 15 dmg |
| 93 | 7 | `combat` | 94/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [0]*RATTLER BANDIT 10/128hp (3/8) · [1]DUST OUTLAW 118/118hp (4/9) | `tmove 0 0` — (1,1-1,2) 3C | (1,1-1,2) 3C |
| 94 | 7 | `combat` | 94/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [0]*RATTLER BANDIT 10/128hp (6/8) · [1]DUST OUTLAW 118/118hp (7/9) | `tmove 0 1` — (0,4-0,5) 3D+3T | Enemy cast RATTLER BANDIT: VENOM SHOT, DUST OUTLAW: SIX-SHOOTER; Took 38 dmg |
| 95 | 7 | `combat` | 56/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [0]*RATTLER BANDIT 10/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 6` — (3,2-4,2) 3X ~28dmg | Dealt 10 dmg; KO'd RATTLER BANDIT |
| 96 | 7 | `combat` | 56/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 6/7) | [1]*DUST OUTLAW 118/118hp (3/9) | `move 10` — (5,4-6,4) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 37 dmg; +1 EXTRA TURN |
| 97 | 7 | `combat` | 56/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 2/7) | [1]*DUST OUTLAW 81/118hp (3/9) | `tmove 1 4` — (3,3-3,4) 3S +3star | Took 15 dmg |
| 98 | 7 | `combat` | 41/210hp 28atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 5/7) | [1]*DUST OUTLAW 81/118hp (3/9) | `tmove 1 0` — (2,6-2,7) 3T | (2,6-2,7) 3T |
| 99 | 7 | `combat` | 41/210hp 28atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 5/7) | [1]*DUST OUTLAW 81/118hp (6/9) | `tmove 1 3` — (3,4-4,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 35 dmg |
| 100 | 7 | `combat` | 6/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 5/7) | [1]*DUST OUTLAW 14/118hp (0/9) | `tmove 1 8` — (5,2-5,3) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 14 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 101 | 7 | `bounty_draft` | 6/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 1/7) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 8 (HP 6->90) |
| 102 | 8 | `combat` | 90/240hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 10` — (4,5-4,6) 4G +TURN +4gold | +1 EXTRA TURN |
| 103 | 8 | `combat` | 90/240hp 28atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 3` — (3,0-3,1) 3X ~28dmg | Dealt 28 dmg |
| 104 | 8 | `combat` | 90/240hp 28atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 112/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 1` — (2,4-2,5) 3X ~28dmg | Dealt 28 dmg |
| 105 | 8 | `combat` | 90/240hp 28atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 3/7) | [0]*DYNAMITE KID 84/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 2` — (3,2-3,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg; Enemy cast DYNAMITE KID: TNT TOSS, DUST OUTLAW: SIX-SHOOTER; Took 45 dmg |
| 106 | 8 | `combat` | 45/240hp 28atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 3/7) | [0]*DYNAMITE KID 17/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 6` — (3,4-4,4) 4T +TURN | +1 EXTRA TURN |
| 107 | 8 | `combat` | 45/240hp 28atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 3/7) | [0]*DYNAMITE KID 17/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 3` — (1,3-1,4) 4X ~41dmg +TURN | Dealt 17 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 108 | 8 | `combat` | 45/240hp 28atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 3/7) | [1]*DUST OUTLAW 124/124hp (0/9) | `move 5` — (2,6-2,7) 3X ~28dmg | Dealt 28 dmg |
| 109 | 8 | `combat` | 45/240hp 28atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 3/7) | [1]*DUST OUTLAW 96/124hp (0/9) | `move 2` — (1,2-2,2) 3X ~28dmg | Cast SPUR JAB; Dealt 65 dmg; +1 EXTRA TURN |
| 110 | 8 | `combat` | 45/240hp 28atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 2/7) | [1]*DUST OUTLAW 31/124hp (0/9) | `tmove 1 6` — (2,4-3,4) 4T +TURN | Cast SNAP SHOT; Dealt 31 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 111 | 8 | `bounty_draft` | 45/240hp 28atk · [0]SNAP SHOT(T1 2/6), [1]SPUR JAB(T1 14/7) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 9 (HP 45->93) |
| 112 | 9 | `combat` | 93/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 8` — (2,0-2,1) 4G +TURN +4gold | +1 EXTRA TURN |
| 113 | 9 | `combat` | 93/240hp 32atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 9` — (3,5-3,6) 3X ~32dmg | Dealt 32 dmg |
| 114 | 9 | `combat` | 93/240hp 32atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 114/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 1` — (2,5-2,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 77 dmg |
| 115 | 9 | `combat` | 93/240hp 32atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 37/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 7` — (2,4-3,4) 3X ~32dmg | Dealt 32 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 116 | 9 | `combat` | 75/240hp 32atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 5/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 1` — (1,4-1,5) 3S+3T +3star | (1,4-1,5) 3S+3T +3star |
| 117 | 9 | `combat` | 75/240hp 32atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 3/7) | [0]*DYNAMITE KID 5/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 0` — (1,7-2,7) 3S +3star | (1,7-2,7) 3S +3star |
| 118 | 9 | `combat` | 75/240hp 32atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 6/7) | [0]*DYNAMITE KID 5/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 0` — (1,5-1,6) 3D | (1,5-1,6) 3D |
| 119 | 9 | `combat` | 75/240hp 32atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 6/7) | [0]*DYNAMITE KID 5/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 0` — (0,6-1,6) 3X ~32dmg | Dealt 5 dmg; KO'd DYNAMITE KID |
| 120 | 9 | `combat` | 75/240hp 32atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 6/7) | [1]*RATTLER BANDIT 140/140hp (6/8) | `tmove 1 0` — (0,2-0,3) 3C | (0,2-0,3) 3C |
| 121 | 9 | `combat` | 75/240hp 32atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 6/7) | [1]*RATTLER BANDIT 140/140hp (6/8) | `tmove 1 1` — (1,2-1,3) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 42 dmg; +1 EXTRA TURN |
| 122 | 9 | `combat` | 75/240hp 32atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 2/7) | [1]*RATTLER BANDIT 98/140hp (6/8) | `tmove 1 5` — (2,6-2,7) 3S +3star | (2,6-2,7) 3S +3star |
| 123 | 9 | `combat` | 75/240hp 32atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 5/7) | [1]*RATTLER BANDIT 98/140hp (6/8) | `tmove 1 0` — (1,5-1,6) 3T | Took 15 dmg |
| 124 | 9 | `combat` | 60/240hp 32atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 5/7) | [1]*RATTLER BANDIT 98/140hp (6/8) | `tmove 1 2` — (2,4-3,4) 3D+3T | Took 15 dmg |
| 125 | 9 | `combat` | 45/240hp 32atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 5/7) | [1]*RATTLER BANDIT 98/140hp (6/8) | `tmove 1 0` — (0,5-1,5) 3D | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 33 dmg |
| 126 | 9 | `combat` | 12/240hp 32atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 5/7) | [1]*RATTLER BANDIT 98/140hp (0/8) | `tmove 1 5` — (5,4-5,5) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 42 dmg; +1 EXTRA TURN |
| 127 | 9 | `combat` | 12/240hp 32atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 1/7) | [1]*RATTLER BANDIT 56/140hp (0/8) | `tmove 1 4` — (5,5-6,5) 4T +TURN | +1 EXTRA TURN |
| 128 | 9 | `combat` | 12/240hp 32atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 1/7) | [1]*RATTLER BANDIT 56/140hp (0/8) | `move 2` — (2,2-3,2) 3X ~32dmg | Dealt 32 dmg; Took 12 dmg; Defeated on Lv 9 |

<details>
<summary>Board States & Raw JSON Replies by Turn (128 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":10} -> move 10 | tok=893p(384c)+5o 447ms
  r0:SDGSTGGC r1:GCXSDGCS r2:XDDTXXGC r3:SXCDTXSC r4:SDDSCDSG r5:CSDXSSCT r6:SCCTGDXC
#002 Lv01 T02 [combat] reply={"m":3} -> move 3 | tok=880p(384c)+5o 405ms
  r0:STGSTGGC r1:TDGSDGCS r2:TCXTXXGC r3:XXCDTXSC r4:SDDSCDSG r5:GCDXSSCT r6:XCCTGDXC
#003 Lv01 T03 [combat] reply={"m":6} -> move 6 | tok=922p(384c)+5o 511ms
  r0:STGSTGGC r1:TDGSDGSG r2:TCXTXXGD r3:XXCDTXSS r4:SDDSCDSG r5:GCDXSSCT r6:XCCTGDXC
#004 Lv01 T04 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=760p(384c)+9o 490ms
  r0:STGTGDGC r1:TDGSTCGC r2:TCTSDGSD r3:XXCDTXSS r4:SDDSCDGG r5:GCDXSSCT r6:XCCTGDXC
#005 Lv01 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=786p(384c)+9o 481ms
  r0:GXTCGDGC r1:SCTXTCGC r2:TTGCXGSD r3:TGGCTXSS r4:SXTTCDGG r5:GTDXSSCT r6:XDCTGDXC
#006 Lv01 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=824p(384c)+9o 486ms
  r0:GXTTDCGC r1:SCTXGDGC r2:TTGGTCSD r3:TGGSTGSS r4:SXTTCDGG r5:GTDXSSCT r6:XDCTGDXC
#007 Lv01 T07 [combat] reply={"m":2} -> move 2 | tok=843p(384c)+5o 491ms
  r0:SCCGGSCD r1:GXDSDCDC r2:STDTGDXC r3:TSTXTCSD r4:SXGSCDSS r5:GTDXSSCT r6:XDCTGDXC
#008 Lv01 T08 [combat] reply={"m":8} -> move 8 | tok=862p(384c)+5o 401ms
  r0:SCCGTTDS r1:GXDSGTXD r2:STDTGSDC r3:TSTXTCSD r4:SXGSCDSS r5:GTDXSSCT r6:XDCTGDXC
#009 Lv01 T09 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=868p(384c)+9o 409ms
  r0:GDDCSGDS r1:SCCGTTXD r2:GXDGGTDC r3:SSDSGSSD r4:SXGXTCSS r5:GTDXCDCT r6:XDCTGDXC
#010 Lv01 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=755p(384c)+9o 411ms
  r0:GDSTTCDS r1:SCSXSGDD r2:GXDGTTXC r3:SSDCGTDD r4:SXCXTCSS r5:GTGXCDCT r6:XDCTGDXC
#011 Lv01 T10 [bounty_draft] reply={"p":1} -> pick 1 | tok=661p(384c)+5o 460ms
#012 Lv02 T01 [combat] reply={"m":7} -> move 7 | tok=920p(384c)+5o 424ms
  r0:SSDTGXSS r1:DCGSTXXC r2:DSCDCGTC r3:TSCCTTXX r4:TGGDCXTT r5:CDDSTGTG r6:TCGXTTSC
#013 Lv02 T02 [combat] reply={"m":8} -> move 8 | tok=894p(384c)+5o 508ms
  r0:SSDTGXCS r1:DCGSTXSC r2:DSCDCGGC r3:TSCCTXCX r4:TGGDCXST r5:CDDSTGXG r6:TCGXTTSC
#014 Lv02 T03 [combat] reply={"m":1} -> move 1 | tok=835p(384c)+5o 472ms
  r0:SDGXXSDC r1:DSTTGXSS r2:DCDTDGGC r3:TSGSXGCX r4:TSCDTXST r5:CGGSTGXG r6:TCGXCTSC
#015 Lv02 T04 [combat] reply={"m":6} -> move 6 | tok=826p(384c)+5o 519ms
  r0:SDGSXDXS r1:DSTTDCDC r2:DCDTXGGC r3:TSGSTGCX r4:TSCDGXST r5:CGGSDGXG r6:TCGXXCSC
#016 Lv02 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=828p(384c)+9o 480ms
  r0:SDGSXSXS r1:DSTTDGDC r2:DCDTXDGC r3:TSGSTGCX r4:TSCDXDST r5:CGGSDCXG r6:TCGXXCSC
#017 Lv02 T06 [combat] reply={"m":6} -> move 6 | tok=802p(384c)+5o 496ms
  r0:SDGSCGXS r1:DSTTDXDC r2:DCDTXSDC r3:TSGSTSCX r4:TSCDXDST r5:CGGSDCXG r6:TCGXXCSC
#018 Lv02 T07 [combat] reply={"m":5} -> move 5 | tok=805p(384c)+5o 390ms
  r0:SDGSGSGS r1:DSTTCCXC r2:DCDTDGDC r3:TSGSXCDX r4:TSCDTGCT r5:CGGSDCDG r6:TCGXXCSC
#019 Lv02 T08 [combat] reply={"m":1} -> move 1 | tok=776p(384c)+5o 409ms
  r0:SDGSGXGS r1:DSTTCCXC r2:DCDTDGDC r3:TSGSXCDX r4:TSCDTSGT r5:CGGSDCDG r6:TCGXXGSC
#020 Lv02 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=772p(384c)+9o 473ms
  r0:XCSSGXGS r1:SGGTCCXC r2:DSTTDGDC r3:TDGSXCDX r4:TCCDTSGT r5:CGGSDCDG r6:TCGXXGSC
#021 Lv02 T10 [combat] reply={"m":0} -> move 0 | tok=780p(384c)+5o 387ms
  r0:TCSSTSCS r1:CGGTGXGX r2:XSTTDGDC r3:XDGSXCDX r4:SCCDTSGT r5:DGGSDCDG r6:CCGXXGSC
#022 Lv02 T11 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=819p(384c)+9o 521ms
  r0:TCCDCGCS r1:CCDSDXGX r2:XSTTXGDC r3:XDGSXCDX r4:SCCDTSGT r5:DGGSDCDG r6:CCGXXGSC
#023 Lv02 T11 [bounty_draft] reply={"p":0} -> pick 0 | tok=655p(384c)+5o 469ms
#024 Lv03 T01 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=872p(384c)+9o 404ms
  r0:DDCSXXTG r1:TTXTDGTS r2:XCGDGGDX r3:GCTCGCDT r4:CGCXSCCX r5:DDGXSDTC r6:CXTCDSTC
#025 Lv03 T02 [combat] reply={"m":4} -> move 4 | tok=894p(384c)+5o 366ms
  r0:XDCGXCTG r1:DXCSDGTS r2:XDGDGGDX r3:GGTCGCDT r4:CDGXSCCX r5:DDGXSDTC r6:CXTCDSTC
#026 Lv03 T03 [combat] reply={"m":5} -> move 5 | tok=854p(384c)+5o 423ms
  r0:TXTGXCTG r1:XCXSDGTS r2:DCSDGGDX r3:XGCCGCDT r4:CDCXSCCX r5:DXTXSDTC r6:CXTCDSTC
#027 Lv03 T04 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=756p(384c)+9o 799ms
  r0:TXTDXTSG r1:XCTGXCTS r2:DCXSDSDX r3:XGSDGCDT r4:CDCXSCCX r5:DXTXSDTC r6:CXTCDSTC
#028 Lv03 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=774p(384c)+9o 496ms
  r0:TXTSGTSG r1:XCTTXCTS r2:DCXGTSDX r3:XGSDDCDT r4:CDCGXCCX r5:DXTSDDTC r6:CXTCGDTC
#029 Lv03 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=759p(384c)+9o 488ms
  r0:TXGTXSSG r1:XCTSGSTS r2:DCXGXCDX r3:XGSDDTDT r4:CDCGXSCX r5:DXTSDDTC r6:CXTCGDTC
#030 Lv03 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=728p(384c)+9o 399ms
  r0:TXGTXDCC r1:XCTSGSTS r2:DCXGXCDG r3:XGSDDTDD r4:CDCGXSXG r5:DXTSDDTX r6:CXTCGDTT
#031 Lv03 T08 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=871p(384c)+9o 396ms
  r0:CGGDSCST r1:TXGDGGDG r2:XSDTXSST r3:DCCXTGDX r4:SSTSXTCT r5:TXXDDTTS r6:CCXGTDCC
#032 Lv03 T09 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=824p(384c)+9o 422ms
  r0:TSGTGSCT r1:CSSDDTSG r2:TXGTTCDT r3:XSDDCGDX r4:DCCSDGCT r5:TXXGGTTS r6:CCXGTTCC
#033 Lv03 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=863p(384c)+9o 482ms
  r0:TDXXGSCT r1:CXGTDTSG r2:TGSDTCDT r3:XTGTCGDX r4:DDCSDGCT r5:TCXGGTTS r6:CCXGTTCC
#034 Lv03 T11 [combat] reply={"m":0} -> move 0 | tok=810p(384c)+5o 391ms
  r0:TTDCGDCT r1:CDGXGSSG r2:TGSTDTDT r3:XTGDTCDX r4:DDCTCGCT r5:TCXSDTTS r6:CCXGTTCC
#035 Lv03 T12 [combat] reply={"m":9} -> move 9 | tok=851p(384c)+5o 395ms
  r0:GDTXGDCT r1:CTTCGSSG r2:TSGTDTDT r3:XTGDTCDX r4:DDCTCGCT r5:TCXSDTTS r6:CCXGTTCC
#036 Lv03 T13 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=840p(384c)+9o 517ms
  r0:GDTTDXDT r1:CTTXXSCG r2:TSGCGDST r3:XTGTGSTX r4:DDCTTCDT r5:TCXSCGCS r6:CCXGDTCC
#037 Lv03 T14 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=778p(384c)+9o 374ms
  r0:GDSSXDDC r1:CDTCDSCG r2:TSGCGDSD r3:XTGTGSXT r4:DDCTTCDG r5:TCXSCGCS r6:CCXGDTCC
#038 Lv03 T15 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=784p(384c)+9o 399ms
  r0:SXTSTXSC r1:GGSCXSCG r2:CDTCGDSD r3:TGGTGSXT r4:XDGTTCDG r5:TSXSCGCS r6:CTXGDTCC
#039 Lv03 T16 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=792p(384c)+9o 512ms
  r0:SXXCTXCC r1:GXTSXCSG r2:CGSCGDSD r3:TDTCTSXT r4:XDGTTCDG r5:TSXSCGCS r6:CTXGDTCC
#040 Lv03 T17 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=791p(384c)+9o 595ms
  r0:SXXCDSGX r1:GXTSTTSG r2:CGSCGCXS r3:TDTCTXTD r4:XDGTTDTC r5:TSXSCGGS r6:CTXGDTTC
#041 Lv03 T18 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=807p(384c)+9o 477ms
  r0:SSTDDSGX r1:GXTCTTSG r2:CGSSGCXS r3:TDTSTXTD r4:XDGTTDTC r5:TSXSCGGS r6:CTXGDTTC
#042 Lv03 T19 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=747p(384c)+9o 388ms
  r0:SSGCXDSX r1:GXCDDSTG r2:CGSSGCXS r3:TDTSTXGD r4:XDGTTDSC r5:TSXSCGXS r6:CTXGDTGC
#043 Lv03 T20 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=814p(384c)+9o 410ms
  r0:SSXGDTSX r1:GXGXTSTG r2:CGCTXCXS r3:TDSGGXGD r4:XDGXTDSC r5:TSXCCGXS r6:CTXGDTGC
#044 Lv03 T20 [bounty_draft] reply={"p":0} -> pick 0 | tok=653p(384c)+5o 486ms
#045 Lv04 T01 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=894p(384c)+9o 429ms
  r0:XXCDDCDS r1:CSCGCCXD r2:CDTDXDGS r3:SGXTGCDS r4:SCSCXCSG r5:GDSTDSCC r6:STTSSTXS
#046 Lv04 T02 [combat] reply={"m":3} -> move 3 | tok=881p(384c)+5o 483ms
  r0:XXCSGGSS r1:CSCGDSXD r2:CDTDXDGS r3:SGXTGCDS r4:SCSCXCSG r5:GDSTDSCC r6:STTSSTXS
#047 Lv04 T03 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=938p(384c)+9o 492ms
  r0:XXCSDDSS r1:CSCSGXXD r2:CDTGXCGS r3:SGXTGXDS r4:SCSCXGSG r5:GDSTDSSC r6:STTSSTXS
#048 Lv04 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=788p(384c)+9o 477ms
  r0:GXCGCTSC r1:TXGXSTCX r2:CSCDCXGS r3:XDCSCCDX r4:CGTSGXSG r5:CCXTXSSC r6:GDSCDTXS
#049 Lv04 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=772p(384c)+9o 416ms
  r0:GCSGCTSC r1:TTCXSTCX r2:CDSDCXGS r3:XDGSCCDX r4:CGTSGXSG r5:CCXTXSSC r6:GDSCDTXS
#050 Lv04 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=820p(384c)+9o 386ms
  r0:GDSSCTSC r1:TCSGSTCX r2:CTCTCXGS r3:XDDSCCDX r4:CDTTGXSG r5:CCXTXSSC r6:GDSCDTXS
#051 Lv04 T07 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=869p(384c)+9o 504ms
  r0:GDSTSSCD r1:TCSGSTSC r2:CTCTCTCX r3:XDDSCXGS r4:CDTTGCDX r5:CCXTXXSG r6:GDSCDTXC
#052 Lv04 T08 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=812p(384c)+9o 391ms
  r0:GDSSTCXX r1:TCSTGDXD r2:CTCGSTCX r3:XDDTCTGS r4:CDTSCXDX r5:CCTTGCSG r6:GDSCDTXC
#053 Lv04 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=759p(384c)+9o 495ms
  r0:SDSSTCXS r1:DCSTGDDX r2:GTCGSTCT r3:GDDTCTGS r4:TDTSCXDX r5:XCTTGCSG r6:GDSCDTXC
#054 Lv04 T10 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=765p(384c)+9o 397ms
  r0:TXDXTCXS r1:DCGDGDDX r2:GCGTSTCT r3:GTCGCTGS r4:TDSSCXDX r5:XCCTGCSG r6:GDSCDTXC
#055 Lv04 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=788p(384c)+9o 400ms
  r0:TGSDTCXS r1:DCDDGDDX r2:GCCTSTCT r3:GTDCCTGS r4:TDSSCXDX r5:XCCTGCSG r6:GDSCDTXC
#056 Lv04 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=818p(384c)+9o 391ms
  r0:TDDTTCXS r1:CGGDGDDX r2:GCCTSTCT r3:GTDCCTGS r4:TDSSCXDX r5:XCCTGCSG r6:GDSCDTXC
#057 Lv04 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=773p(384c)+9o 401ms
  r0:XCGDTCXS r1:GDDTGDDX r2:TXCTSTCT r3:GTDCCTGS r4:TDSSCXDX r5:XCCTGCSG r6:GDSCDTXC
#058 Lv04 T14 [combat] reply={"m":4} -> move 4 | tok=793p(384c)+5o 408ms
  r0:DSCSDCXS r1:SCGSGDDX r2:XXCDSTCT r3:XGDCCTGS r4:GDSSCXDX r5:XCCTGCSG r6:GDSCDTXC
#059 Lv04 T14 [bounty_draft] reply={"p":2} -> pick 2 | tok=661p(384c)+5o 398ms
#060 Lv05 T01 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=1023p(384c)+9o 487ms
  r0:TCCSDXCD r1:STXGSXTT r2:GSTTGGCS r3:TDDTDXGT r4:DCTDXCXX r5:CDDTXCCD r6:SGGDCSXG
#061 Lv05 T02 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=986p(384c)+9o 422ms
  r0:TCCSSCGC r1:STXGDXCD r2:GSTTSXTT r3:TDDTGGCS r4:DCTDDCGT r5:CDDTXCCD r6:SGGDCSXG
#062 Lv05 T03 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=958p(384c)+9o 473ms
  r0:TCTSSCGC r1:STTSDXCD r2:GSSGSXTT r3:TDCXGGCS r4:DCXSDCGT r5:CDTGXCCD r6:SGGDCSXG
#063 Lv05 T04 [combat] reply={"m":7} -> move 7 | tok=906p(384c)+5o 505ms
  r0:TTSGSCGC r1:SCTCDXCD r2:GTTCGXTT r3:TDCXGGCS r4:DCXSDCGT r5:CDTGXCCD r6:SGGDCSXG
#064 Lv05 T05 [combat] reply={"t":1,"m":12} -> tmove 1 12 | tok=935p(384c)+9o 530ms
  r0:TTSGSSTG r1:SCTCSCGG r2:GTTCDXCC r3:TDCXGXSC r4:DCXSDCCD r5:CDTGXCCD r6:SGGDCSXG
#065 Lv05 T06 [combat] reply={"t":1,"m":11} -> tmove 1 11 | tok=937p(384c)+9o 461ms
  r0:TGSTCSTG r1:TDTGSCGG r2:STSCDXCC r3:GCTCGXSC r4:DDCXDCCD r5:CCXSXCCD r6:SDTDCSXG
#066 Lv05 T07 [combat] reply={"m":5} -> move 5 | tok=799p(384c)+5o 494ms
  r0:GXSXCCSG r1:TGGTCCSG r2:TDSGSXXC r3:STTCDXDS r4:GCSCGCTD r5:DDTSDCGD r6:SDTDCSXG
#067 Lv05 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=807p(384c)+9o 399ms
  r0:GXSXCCSS r1:TGGTCCSD r2:TDSGSXXG r3:STTCDXSC r4:GCSCGCTX r5:DDTSDCGC r6:SDTDCSXG
#068 Lv05 T09 [combat] reply={"m":0} -> move 0 | tok=806p(384c)+5o 391ms
  r0:TDTXCCSS r1:SGDTCCSD r2:TXDGSXXG r3:TDGCDXSC r4:STSCGCTX r5:GCDSDCGC r6:SDGDCSXG
#069 Lv05 T10 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=791p(384c)+9o 499ms
  r0:SGGXCCSS r1:SGTTCCSD r2:CXDGSXXG r3:SDGCDXSC r4:STSCGCTX r5:GCDSDCGC r6:SDGDCSXG
#070 Lv05 T11 [combat] reply={"m":0} -> move 0 | tok=882p(384c)+5o 391ms
  r0:SGGXCTDS r1:SGTTCDCD r2:CXDGSCDG r3:SDGCDTTC r4:STSCGCTX r5:GCDSDCGC r6:SDGDCSXG
#071 Lv05 T12 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=806p(384c)+9o 471ms
  r0:SGGXCCTG r1:SGTTCGCS r2:CXDGSSDG r3:SDGCDDTC r4:STSCGTTX r5:GCDSDSGC r6:SDGDCSXG
#072 Lv05 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=777p(384c)+9o 421ms
  r0:GGXXCCTG r1:CGTTCGCS r2:DXDGSSDG r3:SDGCDDTC r4:CTSCGTTX r5:GCDSDSGC r6:SDGDCSXG
#073 Lv05 T14 [combat] reply={"m":0} -> move 0 | tok=819p(384c)+5o 396ms
  r0:GGCXXDDG r1:CGXXCGTS r2:DXDGSSDG r3:SDGCDDTC r4:CTSCGTTX r5:GCDSDSGC r6:SDGDCSXG
#074 Lv05 T14 [power_draft] reply={"p":0} -> pick 0 | tok=694p(384c)+5o 405ms
#075 Lv06 T01 [combat] reply={"t":0,"m":16} -> tmove 0 16 | tok=1086p(384c)+9o 416ms
  r0:CDDGCTCX r1:XDTSGCDG r2:GSSXCCXT r3:TCSSTTXG r4:SSGTXSTS r5:TCSCSDXG r6:XDCSCTCG
#076 Lv06 T02 [combat] reply={"t":0,"m":13} -> tmove 0 13 | tok=1004p(384c)+9o 499ms
  r0:STDXCTCX r1:CGSGGCDG r2:XDCSCCXT r3:GDCXTTXG r4:TCTTXSTS r5:TCGCSDXG r6:XDCSCTCG
#077 Lv06 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=893p(384c)+9o 480ms
  r0:STXXCTSX r1:CGCGGCXG r2:XDSSCCST r3:GDDXTTCG r4:TTSTXSDS r5:TCGCSDTG r6:XDCSCTCG
#078 Lv06 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=821p(384c)+9o 406ms
  r0:STXGGSSX r1:CGCXTDXG r2:XDSGGDST r3:GDDSCGCG r4:TTSXXSDS r5:TCGCSDTG r6:XDCSCTCG
#079 Lv06 T05 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=932p(384c)+9o 487ms
  r0:STXGGSSX r1:CGCXTDXG r2:XDXGGDST r3:GDXDCGCG r4:TTCXXSDS r5:TCGCSDTG r6:XDCSCTCG
#080 Lv06 T06 [combat] reply={"m":1} -> move 1 | tok=908p(384c)+5o 401ms
  r0:STXGGSSX r1:CGDCTDXG r2:XDDGGDST r3:GDGDCGCG r4:TTCXXSDS r5:TCGCSDTG r6:XDCSCTCG
#081 Lv06 T07 [combat] reply={"m":3} -> move 3 | tok=878p(384c)+5o 402ms
  r0:DGCSTSSX r1:CTCXGDXG r2:XGXGTDST r3:GDDCCGCG r4:TTCXXSDS r5:TCGCSDTG r6:XDCSCTCG
#082 Lv06 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=788p(384c)+9o 391ms
  r0:DDTXTSST r1:CGCSGDXS r2:XTCXTDSG r3:GGXGCGCX r4:TDDCXSDG r5:TTCXSDTT r6:XDGSCTCS
#083 Lv06 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=747p(384c)+9o 491ms
  r0:DDTXTCCT r1:CGCSGDXT r2:XTCXTDSG r3:GGXGCGCX r4:TDDCXSDG r5:TTCXSDTT r6:XDGSCTCS
#084 Lv06 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=817p(384c)+9o 502ms
  r0:TCDGSCCT r1:XCGSTDXT r2:STGXTDSG r3:DDTGCGCX r4:XTCXCSDG r5:TGCSSDTT r6:XDGSCTCS
#085 Lv06 T10 [bounty_draft] reply={"p":2} -> pick 2 | tok=691p(384c)+5o 808ms
#086 Lv07 T01 [combat] reply={"m":9} -> move 9 | tok=920p(384c)+5o 495ms
  r0:DSTXXGDD r1:GTGDGDDS r2:XXGSCDCT r3:DTSXDXGX r4:CTCCSTDS r5:SCTXSDXC r6:TGSXGGTS
#087 Lv07 T02 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=990p(384c)+9o 395ms
  r0:DCCXXGDD r1:DSTGGDDS r2:GTGCCDCT r3:XXGSDXGX r4:DTSXSTDS r5:STTDSDXC r6:TGSSGGTS
#088 Lv07 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=902p(384c)+9o 493ms
  r0:DCXSDTXD r1:DSCTCGXS r2:GTTXTDCT r3:XXGDXXGX r4:DTSXGTDS r5:STTDCDXC r6:TGSSGGTS
#089 Lv07 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=887p(384c)+9o 416ms
  r0:DSDDGTXD r1:DCXSDGXS r2:GSCXCDCT r3:XXGDXXGX r4:DTSXGTDS r5:STTDCDXC r6:TGSSGGTS
#090 Lv07 T05 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=882p(384c)+9o 498ms
  r0:DSDDXTXD r1:DCXXGTXS r2:GSCXSGCT r3:XXGGCDGX r4:DTSXGTDS r5:STTDCDXC r6:TGSSGGTS
#091 Lv07 T06 [combat] reply={"m":1} -> move 1 | tok=882p(384c)+5o 506ms
  r0:DSDTDGXD r1:DCXXGTXS r2:GSCGSDCT r3:XXGGCTGX r4:DTSXGTTS r5:STTDCGXC r6:TGSSGGTS
#092 Lv07 T07 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=877p(384c)+9o 470ms
  r0:DCSXDDSD r1:DSCGDGXS r2:GCDTGCXT r3:XSCGSTCX r4:DTSXCDTS r5:STTDCGXC r6:TGSSGGTS
#093 Lv07 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=912p(384c)+9o 417ms
  r0:DCSDXDTT r1:DSCDCDTS r2:GCDTDCGT r3:XSCGSTSC r4:DTSXCDTS r5:STTDCGXC r6:TGSSGGTS
#094 Lv07 T09 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=869p(384c)+9o 500ms
  r0:DXDDTDTT r1:DGCDXDTS r2:GTXTCCGT r3:XSGGSTSC r4:DTSXCDTS r5:STTDCGXC r6:TGSSGGTS
#095 Lv07 T10 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=906p(384c)+9o 483ms
  r0:DXSGDSTX r1:DGDCCSTS r2:GTCTCCGT r3:XSXTGTSC r4:DTSXXDTS r5:STTDSGXC r6:TGSSGGTS
#096 Lv07 T11 [combat] reply={"m":10} -> move 10 | tok=926p(384c)+5o 480ms
  r0:DXGTSCTX r1:DGTGDXTS r2:GTSDSXGT r3:XSCTCTSC r4:DTSTGDTS r5:STTDSGXC r6:TGSSGGTS
#097 Lv07 T12 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=886p(384c)+9o 396ms
  r0:DXDCGCTX r1:DGGTSXTS r2:GTTGDXGT r3:XSSDSTSC r4:DTCTCDTS r5:STSTGGXC r6:TGTDGGTS
#098 Lv07 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=829p(384c)+9o 406ms
  r0:GTDTGCTX r1:DTXSSXTS r2:DCDXDXGT r3:CXGSDTSC r4:DTCDCDTS r5:SCSCGGXC r6:TGTDGGTS
#099 Lv07 T14 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=841p(384c)+9o 406ms
  r0:GTDTTCSX r1:DTXSCXCS r2:DCDXGXDG r3:CXGSGTSC r4:DTCCSDTS r5:SCSCGGXC r6:TGTDGGTS
#100 Lv07 T15 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=870p(384c)+9o 400ms
  r0:GGXXTCSX r1:DTXCCXCS r2:DTGTTXDG r3:CCDSGTSC r4:DTGSTDTS r5:SCSCGGXC r6:TGTDSGTS
#101 Lv07 T15 [bounty_draft] reply={"p":2} -> pick 2 | tok=682p(384c)+5o 490ms
#102 Lv08 T01 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=994p(384c)+9o 431ms
  r0:STDGDXXC r1:CXTGCSGC r2:DXSTXGSS r3:XDGTDGTC r4:STSDSTGT r5:SSDCXGCG r6:DSCSTDCX
#103 Lv08 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=947p(384c)+9o 466ms
  r0:STDGDTXC r1:CXTGCTGC r2:DXSTXXSS r3:XDGTDTTC r4:STSDSXTT r5:SSDCXSCG r6:DSCSTDCX
#104 Lv08 T03 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=919p(384c)+9o 516ms
  r0:SXDGDSGX r1:CGTGCTXC r2:DCSTXTGC r3:DTGTDXSS r4:STSDSXTC r5:SSDCXSCG r6:DSCSTDCX
#105 Lv08 T04 [combat] reply={"m":2} -> move 2 | tok=901p(384c)+5o 469ms
  r0:SXDTDTXC r1:CGTGTSGG r2:DCSGCCXX r3:DTGTDDGS r4:STSDSTTX r5:SSDCXSCG r6:DSCSTDCX
#106 Lv08 T05 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=1012p(384c)+9o 408ms
  r0:SGXTXSXC r1:CXCXSSGG r2:DGTXGTXX r3:DCSCTSGS r4:STSTSTTX r5:SSDCXSCG r6:DSCSTDCX
#107 Lv08 T06 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=1063p(384c)+9o 483ms
  r0:SGXXGCGC r1:CXCTXSXG r2:DGTXSSGX r3:DCSXGTXS r4:STSCSSGX r5:SSDCXSCG r6:DSCSTDCX
#108 Lv08 T07 [combat] reply={"m":5} -> move 5 | tok=1016p(384c)+5o 394ms
  r0:SGXGGCGC r1:CXCGTSXG r2:DGTXSSGX r3:DCSGGTXS r4:STSCSSGX r5:SSDCXSCG r6:DSCSTDCX
#109 Lv08 T08 [combat] reply={"m":2} -> move 2 | tok=969p(384c)+5o 510ms
  r0:GSSGGCXC r1:SGXGTSCG r2:CXCXSSXG r3:DGTGGTGS r4:DCSCSSGX r5:STDCXSCG r6:DSCSTDCX
#110 Lv08 T09 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=998p(384c)+9o 494ms
  r0:TXSSTTXC r1:GSDTGCCG r2:CGCGTSXG r3:DGTTGTGS r4:DCSCSSGX r5:STDCXSCG r6:DSCSTDCX
#111 Lv08 T09 [bounty_draft] reply={"p":0} -> pick 0 | tok=680p(384c)+5o 520ms
#112 Lv09 T01 [combat] reply={"m":8} -> move 8 | tok=1058p(384c)+5o 485ms
  r0:SCCSGDGS r1:GSXTXGGD r2:DGCDGGTC r3:GSTXXDXC r4:GCSGSSXG r5:DSCTSGGC r6:TGCTTDTG
#113 Lv09 T02 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=1110p(384c)+9o 393ms
  r0:SCCSGDGS r1:TSXTXGGD r2:CDCDGGTC r3:XSTXXDXC r4:SCSGSSXG r5:DSCTSGGC r6:TGCTTDTG
#114 Lv09 T03 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=977p(384c)+9o 534ms
  r0:SCCDXTDS r1:TSXSGSGS r2:CDCTXDGX r3:XSTDGGTS r4:SCSGSGDS r5:DSCTSSXD r6:TGCTTDTG
#115 Lv09 T04 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=961p(384c)+9o 445ms
  r0:SCSCXSDS r1:TCCDXTGS r2:CGTSGGDX r3:XCTTXTTS r4:SSCDGSDS r5:DDXGSSXD r6:TGCTSDTG
#116 Lv09 T05 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=919p(384c)+9o 522ms
  r0:SXCGSXGS r1:TCSDTSDS r2:CGTSSTGX r3:XCTTCTTS r4:SSCDCSDS r5:DDXGSSXD r6:TGCTSDTG
#117 Lv09 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=818p(384c)+9o 526ms
  r0:SGCGCXGS r1:TCSDXSDS r2:GGTSDGGX r3:XXTTCXTS r4:SSCDCSDS r5:DDXGSSXD r6:TGCTSDTG
#118 Lv09 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=797p(384c)+9o 472ms
  r0:SGCGXXGC r1:TCSDDSDG r2:GGTSDGGT r3:XXTTCXTS r4:SSCDXCDX r5:DDXGDSXD r6:TGCTCDTG
#119 Lv09 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=764p(384c)+9o 565ms
  r0:SGCDGCXC r1:TCSGXXSS r2:GGTSDGCT r3:XXTTCXTS r4:SSCDXCDX r5:DDXGDSXD r6:TGCTCDTG
#120 Lv09 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=789p(384c)+9o 414ms
  r0:SGCDCCXC r1:TCSGGDSS r2:GGTSDGGT r3:XXTTCXTS r4:SSCDXCDX r5:DDXGDSXD r6:TGCTCDTG
#121 Lv09 T10 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=782p(384c)+9o 493ms
  r0:SGDSDDXC r1:TCSGTTXS r2:GGTSDDST r3:XXTTCXTS r4:SSCDXCDX r5:DDXGDSXD r6:TGCTCDTG
#122 Lv09 T11 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=831p(384c)+9o 396ms
  r0:SGDSDDXC r1:TCGGTTXS r2:GGTXDDST r3:XXTTCXTS r4:SSCDXCDX r5:DDXGDSXD r6:TGCTCDTG
#123 Lv09 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=755p(384c)+9o 387ms
  r0:DGXSDDXS r1:SGDGTTXG r2:TCTXDDTS r3:XXTTCXTC r4:SSCDXCDX r5:DDXGDSXD r6:TGCTCDTG
#124 Lv09 T13 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=849p(384c)+9o 398ms
  r0:DGXSDCGS r1:SGDGDDGG r2:TCTXTXTS r3:XXTTDDGC r4:SSCDCCDX r5:DDXGDSXD r6:TGCTCDTG
#125 Lv09 T14 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=801p(384c)+9o 459ms
  r0:DGXDSDGS r1:SGXXTCGG r2:TCDSSDTS r3:XXTGCDGC r4:SSCDCCDX r5:DDXGDSXD r6:TGCTCDTG
#126 Lv09 T15 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=833p(384c)+9o 442ms
  r0:DGTTCSCG r1:SGGDDGDS r2:TCXDDTGS r3:XXTSTDTC r4:SSCGSXGX r5:DDXGTSXD r6:TGCTSDTG
#127 Lv09 T16 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=843p(384c)+9o 519ms
  r0:DGTTCSCG r1:SGGDDGDS r2:TCXDXTGS r3:XXTSCDTC r4:SSCGDXGX r5:DDXGDTXD r6:TGCTTDTG
#128 Lv09 T17 [combat] reply={"m":2} -> move 2 | tok=843p(384c)+5o 466ms
  r0:DGTXTXXG r1:SGGTCSCS r2:TCXDDGDS r3:XXTDXTGC r4:SSCSCDTX r5:DDXGDXGD r6:TGCGDDXG
```

</details>
