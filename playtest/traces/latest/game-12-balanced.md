# Game 12 · DEPUTY (Balanced) — DEFEAT @ LV 9

- **Agent:** `DEPUTY` (Balanced persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 9** (`defeat`, Level `9/15`, Stage `2`)
- **Final Hero:** LV `9` | HP `0/210` | SHD `0` | ATK `30` | Mult `1.9x`
- **Final Powers (2/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] SPUR JAB` (T1 star, 7g)
- **Bounties Picked (7):** `bandolier_charge`, `bandolier_charge`, `bandolier_charge`, `bandolier_charge`, `saloon_tonic`, `bandolier_charge`, `bandolier_charge`
- **Combat Telemetry:** `121` swaps | `39` extra turns | `1591` dmg dealt | `514` dmg taken
- **LLM Usage & Timing:** `129` decisions (`0` fallbacks) | Prompt `109,035` tok (Cached `49,536` tok, `45.4%`) | Completion `981` tok | Total `110,016` tok | `60.47s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `tmove 0 0` — (0,4-1,4) 3X ~18dmg+3S | Dealt 18 dmg; Took 10 dmg |
| 2 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `tmove 0 7` — (3,1-3,2) 3X ~18dmg | Dealt 18 dmg; Took 10 dmg |
| 3 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 32/68hp | `move 9` — (3,3-3,4) 4C +TURN | +1 EXTRA TURN |
| 4 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 32/68hp | `move 9` — (5,3-6,3) 4D +TURN | +1 EXTRA TURN |
| 5 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 32/68hp | `move 7` — (4,2-4,3) 3S | Took 10 dmg |
| 6 | 1 | `combat` | 150/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 32/68hp | `move 0` — (0,1-0,2) 3X ~18dmg | Dealt 18 dmg |
| 7 | 1 | `combat` | 150/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 14/68hp | `tmove 0 0` — (1,4-1,5) 3D | (1,4-1,5) 3D |
| 8 | 1 | `combat` | 150/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 14/68hp | `move 1` — (2,4-2,5) 3S | (2,4-2,5) 3S |
| 9 | 1 | `combat` | 150/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 14/68hp | `tmove 0 0` — (0,4-0,5) 3D | (0,4-0,5) 3D |
| 10 | 1 | `combat` | 150/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 14/68hp | `tmove 0 0` — (1,2-2,2) 3C | Took 10 dmg |
| 11 | 1 | `combat` | 140/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 14/68hp | `move 4` — (2,5-3,5) 3G +3gold | (2,5-3,5) 3G +3gold |
| 12 | 1 | `combat` | 140/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 14/68hp | `tmove 0 4` — (3,3-3,4) 3D+3S | Cast SNAP SHOT; Dealt 14 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 13 | 1 | `bounty_draft` | 140/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 2 (HP 140->180) |
| 14 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 9` — (4,3-4,4) 3X ~20dmg+4G +TURN +4gold | Dealt 20 dmg; +1 EXTRA TURN |
| 15 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 67/87hp | `tmove 0 0` — (0,1-1,1) 3D+3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg |
| 16 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 29/87hp | `tmove 0 5` — (3,0-3,1) 3X ~20dmg | Dealt 20 dmg |
| 17 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 9/87hp | `tmove 0 4` — (2,5-3,5) 4S +TURN | +1 EXTRA TURN |
| 18 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 9/87hp | `move 0` — (0,1-0,2) 3T | (0,1-0,2) 3T |
| 19 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 9/87hp | `tmove 0 8` — (5,3-5,4) 3D | (5,3-5,4) 3D |
| 20 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 9/87hp | `tmove 0 0` — (2,0-2,1) 3D | (2,0-2,1) 3D |
| 21 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 9/87hp | `tmove 0 0` — (2,0-3,0) 3C | (2,0-3,0) 3C |
| 22 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 9/87hp | `tmove 0 0` — (2,0-2,1) 3D | (2,0-2,1) 3D |
| 23 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 9/87hp | `tmove 0 1` — (2,7-3,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 9 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 24 | 2 | `bounty_draft` | 180/180hp 20atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 3 (HP 180->180) |
| 25 | 3 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 0` — (0,2-1,2) 3X ~22dmg+3C | Cast SNAP SHOT; Dealt 77 dmg; KO'd DUST DRIFTER; Took 11 dmg |
| 26 | 3 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `move 5` — (2,4-2,5) 3D | (2,4-2,5) 3D |
| 27 | 3 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `move 0` — (0,4-0,5) 3C | (0,4-0,5) 3C |
| 28 | 3 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `move 3` — (2,0-2,1) 3X ~22dmg | Dealt 22 dmg |
| 29 | 3 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 55/77hp | `tmove 1 0` — (0,5-0,6) 3T | Took 11 dmg |
| 30 | 3 | `combat` | 158/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 55/77hp | `tmove 1 1` — (2,2-3,2) 3S | Took 11 dmg |
| 31 | 3 | `combat` | 147/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 55/77hp | `move 1` — (0,3-0,4) 3D | (0,3-0,4) 3D |
| 32 | 3 | `combat` | 147/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 55/77hp | `tmove 1 0` — (0,1-0,2) 3C | (0,1-0,2) 3C |
| 33 | 3 | `combat` | 147/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 55/77hp | `tmove 1 0` — (0,5-1,5) 3X ~22dmg | Dealt 22 dmg |
| 34 | 3 | `combat` | 147/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 33/77hp | `tmove 1 0` — (0,2-1,2) 3D | (0,2-1,2) 3D |
| 35 | 3 | `combat` | 147/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 33/77hp | `move 4` — (2,7-3,7) 3S | (2,7-3,7) 3S |
| 36 | 3 | `combat` | 147/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 33/77hp | `tmove 1 0` — (2,2-2,3) 3D | Took 11 dmg |
| 37 | 3 | `combat` | 136/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 33/77hp | `move 2` — (2,3-3,3) 4S +TURN | +1 EXTRA TURN |
| 38 | 3 | `combat` | 136/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 33/77hp | `tmove 1 6` — (4,3-4,4) 4C +TURN | +1 EXTRA TURN |
| 39 | 3 | `combat` | 136/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 33/77hp | `tmove 1 0` — (2,4-3,4) 3D | (2,4-3,4) 3D |
| 40 | 3 | `combat` | 136/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 33/77hp | `tmove 1 0` — (1,4-1,5) 3X ~22dmg | Dealt 22 dmg |
| 41 | 3 | `combat` | 136/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 11/77hp | `tmove 1 2` — (2,3-2,4) 3G +3gold | Dealt 11 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 42 | 3 | `bounty_draft` | 136/180hp 22atk · [0]SNAP SHOT(T1 3/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 4 (HP 136->180) |
| 43 | 4 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 9` — (5,1-5,2) 4C +TURN | +1 EXTRA TURN |
| 44 | 4 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 5` — (3,2-4,2) 3X ~24dmg+3T | Dealt 24 dmg; Took 12 dmg |
| 45 | 4 | `combat` | 168/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 74/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 5` — (5,3-6,3) 4T +TURN | +1 EXTRA TURN |
| 46 | 4 | `combat` | 168/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 74/98hp · [1]DUST DRIFTER 81/81hp | `move 0` — (0,3-1,3) 4X ~35dmg +TURN | Dealt 35 dmg; +1 EXTRA TURN |
| 47 | 4 | `combat` | 168/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 39/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 2` — (3,3-3,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 39 dmg; KO'd CATTLE RUSTLER; Took 11 dmg |
| 48 | 4 | `combat` | 157/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 2` — (3,2-3,3) 3X ~24dmg | Dealt 24 dmg |
| 49 | 4 | `combat` | 157/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 57/81hp | `move 2` — (2,1-2,2) 3S+3C | +1 EXTRA TURN |
| 50 | 4 | `combat` | 157/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 57/81hp | `tmove 1 2` — (2,4-2,5) 3X ~24dmg | Dealt 24 dmg |
| 51 | 4 | `combat` | 157/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 33/81hp | `move 3` — (2,3-3,3) 4D +TURN | +1 EXTRA TURN |
| 52 | 4 | `combat` | 157/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 33/81hp | `tmove 1 8` — (3,4-3,5) 3S | (3,4-3,5) 3S |
| 53 | 4 | `combat` | 157/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 33/81hp | `tmove 1 0` — (1,2-2,2) 3C | Took 11 dmg |
| 54 | 4 | `combat` | 146/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 33/81hp | `tmove 1 8` — (3,3-3,4) 3S | +1 EXTRA TURN |
| 55 | 4 | `combat` | 146/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 33/81hp | `tmove 1 6` — (2,3-2,4) 3X ~24dmg | Dealt 24 dmg |
| 56 | 4 | `combat` | 146/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 9/81hp | `tmove 1 3` — (2,4-3,4) 4S +TURN | +1 EXTRA TURN |
| 57 | 4 | `combat` | 146/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 9/81hp | `move 4` — (2,1-3,1) 4T +TURN | +1 EXTRA TURN |
| 58 | 4 | `combat` | 146/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 9/81hp | `tmove 1 5` — (4,2-5,2) 3X ~24dmg | Dealt 9 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 59 | 4 | `bounty_draft` | 146/180hp 24atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 5 (HP 146->180) |
| 60 | 5 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 8` — [target 1] (2,0-2,1) 4T +TURN | Targeted [1] CATTLE RUSTLER; Dealt 31 dmg; +1 EXTRA TURN |
| 61 | 5 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 72/103hp | `tmove 1 3` — (1,3-2,3) 4X ~38dmg +TURN | Dealt 38 dmg; +1 EXTRA TURN |
| 62 | 5 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 34/103hp | `tmove 1 0` — (0,2-0,3) 3X ~26dmg | Dealt 26 dmg |
| 63 | 5 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 8/103hp | `tmove 1 0` — (0,4-1,4) 3D | Dealt 8 dmg; KO'd CATTLE RUSTLER |
| 64 | 5 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 0` — (3,3-3,4) 3C | Took 15 dmg |
| 65 | 5 | `combat` | 165/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 1` — (1,4-2,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 66 | 5 | `combat` | 165/180hp 26atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 141/141hp | `move 4` — (2,4-3,4) 3S+3T | (2,4-3,4) 3S+3T |
| 67 | 5 | `combat` | 165/180hp 26atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 141/141hp | `move 8` — (3,5-3,6) 3T | Took 15 dmg |
| 68 | 5 | `combat` | 150/180hp 26atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 141/141hp | `move 6` — (3,2-4,2) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 69 dmg; +1 EXTRA TURN |
| 69 | 5 | `combat` | 150/180hp 26atk · [0]SNAP SHOT(T1 2/6) | [0]*SALOON BRAWLER 72/141hp | `move 4` — (3,1-3,2) 4C +TURN | +1 EXTRA TURN |
| 70 | 5 | `combat` | 150/180hp 26atk · [0]SNAP SHOT(T1 2/6) | [0]*SALOON BRAWLER 72/141hp | `move 9` — (4,4-4,5) 3T | (4,4-4,5) 3T |
| 71 | 5 | `combat` | 150/180hp 26atk · [0]SNAP SHOT(T1 2/6) | [0]*SALOON BRAWLER 72/141hp | `tmove 0 0` — (2,0-2,1) 3S | (2,0-2,1) 3S |
| 72 | 5 | `combat` | 150/180hp 26atk · [0]SNAP SHOT(T1 2/6) | [0]*SALOON BRAWLER 72/141hp | `tmove 0 0` — (1,0-2,0) 3D | (1,0-2,0) 3D |
| 73 | 5 | `combat` | 150/180hp 26atk · [0]SNAP SHOT(T1 2/6) | [0]*SALOON BRAWLER 72/141hp | `tmove 0 1` — (0,4-1,4) 3S | Cast SNAP SHOT; Dealt 69 dmg; Took 15 dmg |
| 74 | 5 | `combat` | 135/180hp 26atk · [0]SNAP SHOT(T1 2/6) | [0]*SALOON BRAWLER 3/141hp | `tmove 0 1` — (3,0-3,1) 3X ~26dmg | Dealt 3 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 75 | 5 | `power_draft` | 135/180hp 26atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 2` — Drafted SPUR JAB (T1 star) | Drafted SPUR JAB (T1 star); Started Lv 6 (HP 135->171) |
| 76 | 6 | `combat` | 171/180hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 11` — (5,3-5,4) 5X ~49dmg +TURN | Dealt 49 dmg; +1 EXTRA TURN |
| 77 | 6 | `combat` | 171/180hp 26atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 0/7) | [0]*DUST OUTLAW 64/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 1` — (0,7-1,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 64 dmg; KO'd DUST OUTLAW; Took 26 dmg |
| 78 | 6 | `combat` | 145/180hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [1]*DUST DRIFTER 90/90hp | `tmove 1 8` — (3,5-3,6) 3X ~26dmg | Dealt 26 dmg; Took 17 dmg |
| 79 | 6 | `combat` | 128/180hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [1]*DUST DRIFTER 64/90hp | `tmove 1 5` — (2,2-2,3) 3X ~26dmg | Dealt 26 dmg; Took 12 dmg |
| 80 | 6 | `combat` | 116/180hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [1]*DUST DRIFTER 38/90hp | `tmove 1 8` — (5,3-5,4) 3S +3star | +1 EXTRA TURN |
| 81 | 6 | `combat` | 116/180hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [1]*DUST DRIFTER 38/90hp | `tmove 1 5` — (2,5-2,6) 4G +TURN +4gold | +1 EXTRA TURN |
| 82 | 6 | `combat` | 116/180hp 26atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 3/7) | [1]*DUST DRIFTER 38/90hp | `move 2` — (1,4-1,5) 3X ~26dmg | Dealt 26 dmg |
| 83 | 6 | `combat` | 116/180hp 26atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 3/7) | [1]*DUST DRIFTER 12/90hp | `tmove 1 4` — (2,2-3,2) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 12 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 84 | 6 | `bounty_draft` | 116/180hp 26atk · [0]SNAP SHOT(T1 2/6), [1]SPUR JAB(T1 3/7) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 7 (HP 116->190) |
| 85 | 7 | `combat` | 190/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 3` — (0,4-1,4) 4S +TURN +4star | +1 EXTRA TURN |
| 86 | 7 | `combat` | 190/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 4/7) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 12` — (4,5-5,5) 3S+3T FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 37 dmg; +1 EXTRA TURN |
| 87 | 7 | `combat` | 190/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*RATTLER BANDIT 91/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 15` — (4,0-4,1) 4T +TURN | +1 EXTRA TURN |
| 88 | 7 | `combat` | 190/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*RATTLER BANDIT 91/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 13` — (5,2-6,2) 4G +TURN +4gold | Dealt 31 dmg; +1 EXTRA TURN |
| 89 | 7 | `combat` | 190/210hp 26atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 0/7) | [0]*RATTLER BANDIT 60/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 9` — (5,4-5,5) 3X ~26dmg+3T | Cast SNAP SHOT; Dealt 60 dmg; KO'd RATTLER BANDIT |
| 90 | 7 | `combat` | 190/210hp 26atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 3/7) | [1]*DUST OUTLAW 118/118hp (0/9) | `move 8` — (5,1-6,1) 4D +TURN | +1 EXTRA TURN |
| 91 | 7 | `combat` | 190/210hp 26atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 3/7) | [1]*DUST OUTLAW 118/118hp (0/9) | `tmove 1 4` — (5,5-6,5) 3S +3star | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 35 dmg |
| 92 | 7 | `combat` | 155/210hp 26atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 6/7) | [1]*DUST OUTLAW 118/118hp (0/9) | `move 7` — (5,0-5,1) 4C +TURN | +1 EXTRA TURN |
| 93 | 7 | `combat` | 155/210hp 26atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 6/7) | [1]*DUST OUTLAW 118/118hp (0/9) | `move 7` — (5,1-6,1) 4S +TURN FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 37 dmg; +1 EXTRA TURN |
| 94 | 7 | `combat` | 155/210hp 26atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 6/7) | [1]*DUST OUTLAW 81/118hp (0/9) | `tmove 1 3` — (3,5-4,5) 3G +3gold | Took 15 dmg |
| 95 | 7 | `combat` | 140/210hp 26atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 6/7) | [1]*DUST OUTLAW 81/118hp (0/9) | `move 3` — (5,5-6,5) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 37 dmg; +1 EXTRA TURN |
| 96 | 7 | `combat` | 140/210hp 26atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 2/7) | [1]*DUST OUTLAW 44/118hp (0/9) | `tmove 1 0` — (0,1-1,1) 3T | Took 15 dmg |
| 97 | 7 | `combat` | 125/210hp 26atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 2/7) | [1]*DUST OUTLAW 44/118hp (3/9) | `tmove 1 6` — (2,2-2,3) 4C +TURN | +1 EXTRA TURN |
| 98 | 7 | `combat` | 125/210hp 26atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 2/7) | [1]*DUST OUTLAW 44/118hp (3/9) | `tmove 1 4` — (2,5-3,5) 3X ~26dmg | Dealt 26 dmg |
| 99 | 7 | `combat` | 125/210hp 26atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 2/7) | [1]*DUST OUTLAW 18/118hp (3/9) | `move 2` — (2,6-2,7) 4T +TURN | +1 EXTRA TURN |
| 100 | 7 | `combat` | 125/210hp 26atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 2/7) | [1]*DUST OUTLAW 18/118hp (3/9) | `tmove 1 4` — (2,6-2,7) 3S +3star | Took 18 dmg |
| 101 | 7 | `combat` | 107/210hp 26atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 5/7) | [1]*DUST OUTLAW 18/118hp (6/9) | `tmove 1 2` — (2,2-2,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 18 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 102 | 7 | `bounty_draft` | 107/210hp 26atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 5/7) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 8 (HP 107->160) |
| 103 | 8 | `combat` | 160/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 1` — (0,4-1,4) 3S +3star | (0,4-1,4) 3S +3star |
| 104 | 8 | `combat` | 160/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [0]*DYNAMITE KID 140/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 5` — (3,2-3,3) 3S +3star | (3,2-3,3) 3S +3star |
| 105 | 8 | `combat` | 160/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 6/7) | [0]*DYNAMITE KID 140/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 8` — (5,4-5,5) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 44 dmg; +1 EXTRA TURN |
| 106 | 8 | `combat` | 160/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 2/7) | [0]*DYNAMITE KID 96/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 0` — (0,3-1,3) 3X ~28dmg | Dealt 28 dmg |
| 107 | 8 | `combat` | 160/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 2/7) | [0]*DYNAMITE KID 68/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 0` — (0,1-1,1) 4C +TURN | +1 EXTRA TURN |
| 108 | 8 | `combat` | 160/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 2/7) | [0]*DYNAMITE KID 68/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 0` — (2,6-2,7) 3T | Took 17 dmg |
| 109 | 8 | `combat` | 143/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 2/7) | [0]*DYNAMITE KID 68/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 0` — (3,6-4,6) 5C +TURN | +1 EXTRA TURN |
| 110 | 8 | `combat` | 143/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 2/7) | [0]*DYNAMITE KID 68/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 3` — (2,6-2,7) 4D +TURN | +1 EXTRA TURN |
| 111 | 8 | `combat` | 143/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 2/7) | [0]*DYNAMITE KID 68/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 0` — (1,4-2,4) 3X ~28dmg | Dealt 28 dmg |
| 112 | 8 | `combat` | 143/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 2/7) | [0]*DYNAMITE KID 40/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 6` — (5,3-6,3) 3T | Took 17 dmg |
| 113 | 8 | `combat` | 126/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 2/7) | [0]*DYNAMITE KID 40/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 0` — (1,2-1,3) 3X ~28dmg | Dealt 28 dmg; Enemy cast DYNAMITE KID: TNT TOSS, DUST OUTLAW: SIX-SHOOTER; Took 88 dmg |
| 114 | 8 | `combat` | 38/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 2/7) | [0]*DYNAMITE KID 12/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 0` — (0,5-1,5) 3X ~28dmg | Dealt 12 dmg; KO'd DYNAMITE KID |
| 115 | 8 | `combat` | 38/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 2/7) | [1]*DUST OUTLAW 124/124hp (6/9) | `tmove 1 2` — (3,1-3,2) 3S +3star | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 116 | 8 | `combat` | 18/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 5/7) | [1]*DUST OUTLAW 124/124hp (0/9) | `tmove 1 3` — (3,4-4,4) 3D | (3,4-4,4) 3D |
| 117 | 8 | `combat` | 18/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 5/7) | [1]*DUST OUTLAW 124/124hp (0/9) | `tmove 1 2` — (1,4-1,5) 3D | (1,4-1,5) 3D |
| 118 | 8 | `combat` | 18/210hp 28atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 5/7) | [1]*DUST OUTLAW 124/124hp (3/9) | `move 0` — (1,2-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 81 dmg; Took 16 dmg |
| 119 | 8 | `combat` | 2/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 5/7) | [1]*DUST OUTLAW 43/124hp (3/9) | `tmove 1 1` — (1,3-2,3) 5T +TURN | +1 EXTRA TURN |
| 120 | 8 | `combat` | 2/210hp 28atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 5/7) | [1]*DUST OUTLAW 43/124hp (3/9) | `tmove 1 5` — (2,4-2,5) 4S +TURN FIRE:SPUR_JAB | Cast SNAP SHOT; Dealt 43 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 121 | 8 | `bounty_draft` | 2/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 9/7) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 9 (HP 2->55) |
| 122 | 9 | `combat` | 55/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 5` — (2,0-2,1) 4T +TURN | +1 EXTRA TURN |
| 123 | 9 | `combat` | 55/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 9` — (5,0-5,1) 3X ~30dmg | Dealt 30 dmg |
| 124 | 9 | `combat` | 55/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 116/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 5` — (1,5-1,6) 3X ~30dmg | Dealt 30 dmg |
| 125 | 9 | `combat` | 55/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 86/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 0` — (0,4-0,5) 3S +3star | Took 31 dmg |
| 126 | 9 | `combat` | 24/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [0]*DYNAMITE KID 86/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 5` — (4,3-4,4) 3T | (4,3-4,4) 3T |
| 127 | 9 | `combat` | 24/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [0]*DYNAMITE KID 86/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 1` — (1,2-2,2) 4G +TURN +4gold | +1 EXTRA TURN |
| 128 | 9 | `combat` | 24/210hp 30atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 3/7) | [0]*DYNAMITE KID 86/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 11` — (6,6-6,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 86 dmg; KO'd DYNAMITE KID; Took 15 dmg |
| 129 | 9 | `combat` | 9/210hp 30atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 3/7) | [1]*RATTLER BANDIT 140/140hp (7/8) | `tmove 1 0` — (1,2-1,3) 3T | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 9 dmg; Defeated on Lv 9 |

<details>
<summary>Board States & Raw JSON Replies by Turn (129 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=827p(384c)+9o 404ms
  r0:CCSSXTTD r1:DTDXSXCC r2:SXTGXTTG r3:CSXDGTTG r4:DXTCXSXS r5:TSDXCDGC r6:XDTXGDCS
#002 Lv01 T02 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=864p(384c)+9o 387ms
  r0:CCTCTDTD r1:DTDSDTGD r2:SXTGCTCG r3:CSXDGGSG r4:DXTCXGXS r5:TSDXCDGC r6:XDTXGDCS
#003 Lv01 T03 [combat] reply={"m":9} -> move 9 | tok=898p(384c)+5o 446ms
  r0:CXTGTDTD r1:DTDSDTGD r2:SCTTCTCG r3:CCSCGGSG r4:DTTSCGXS r5:TSDGCDGC r6:XDTDGDCS
#004 Lv01 T04 [combat] reply={"m":9} -> move 9 | tok=883p(384c)+5o 441ms
  r0:CXSCTXTD r1:DTTGDDGD r2:SCDSGTCG r3:CCSGDGSG r4:DTTSTGXS r5:TSDGDDGC r6:XDTDGDCS
#005 Lv01 T05 [combat] reply={"m":7} -> move 7 | tok=881p(384c)+5o 427ms
  r0:CXSTDDTD r1:DTSCTXGD r2:SCTGDDCG r3:CCDSGTSG r4:DTSGDGXS r5:TSTSTGGC r6:XDTGGDCS
#006 Lv01 T06 [combat] reply={"m":0} -> move 0 | tok=837p(384c)+5o 443ms
  r0:CCXTTGXD r1:DXXGSDTD r2:SXSCDCGG r3:CDDSDCCG r4:DTGTGTSS r5:TSTCDGXC r6:XDTGTDCS
#007 Lv01 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=754p(384c)+9o 506ms
  r0:GGXTTGXD r1:CSCGSDTD r2:DGXCDCGG r3:SCSSDCCG r4:CDDTGTSS r5:DSGCDGXC r6:XDTGTDCS
#008 Lv01 T08 [combat] reply={"m":1} -> move 1 | tok=758p(384c)+5o 399ms
  r0:GGXTSXXD r1:CSCTSGTD r2:DGXGXSGG r3:SCSCXCCG r4:CDDSGCSS r5:DSGCDGXC r6:XDTGTDCS
#009 Lv01 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=797p(384c)+9o 508ms
  r0:GGXTDGDD r1:CSCTGXXD r2:DGXGCGTG r3:SCSXTXGG r4:CDDSGCSS r5:DSGCDGXC r6:XDTGTDCS
#010 Lv01 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=761p(384c)+9o 389ms
  r0:GGXTDTDC r1:CSCTDXXD r2:DGXCCGTG r3:SCSXTXGG r4:CDDSGCSS r5:DSGCDGXC r6:XDTGTDCS
#011 Lv01 T11 [combat] reply={"m":4} -> move 4 | tok=835p(384c)+5o 680ms
  r0:GGTDGTDC r1:CSCTDXXD r2:DGTTDGTG r3:SCCSTXGG r4:CDDSGCSS r5:DSGCDGXC r6:XDTGTDCS
#012 Lv01 T12 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=801p(384c)+9o 402ms
  r0:GGTTGTGX r1:CSCDDTDC r2:DGTSDXXD r3:SCCDSXTG r4:CDDSGCSS r5:DSGCDGXC r6:XDTGTDCS
#013 Lv01 T12 [bounty_draft] reply={"p":2} -> pick 2 | tok=664p(384c)+5o 411ms
#014 Lv02 T01 [combat] reply={"m":9} -> move 9 | tok=895p(384c)+5o 399ms
  r0:GDGTCGCS r1:DGTGDSCC r2:CDDTXDSG r3:XDCGXCSS r4:SCXXGCDX r5:CXDGSXTT r6:TCSGSSGT
#015 Lv02 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=829p(384c)+9o 509ms
  r0:GDGXDGCS r1:DGTDTSCC r2:CDDXSDSG r3:XDCGCCSS r4:SCXTDCDX r5:CXDGSXTT r6:TCSTSSGT
#016 Lv02 T03 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=820p(384c)+9o 591ms
  r0:TTCXDGCS r1:DSTDTSCC r2:CDDXSDSG r3:XTTGCCSS r4:SXXTDCDX r5:CXDGSXTT r6:TCSTSSGT
#017 Lv02 T04 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=801p(384c)+9o 483ms
  r0:GTSSCTCS r1:TGCXDGCC r2:DTTDTSSG r3:CGDXSDSS r4:SSXGCCDX r5:CDDTDCTT r6:TCTGSXGT
#018 Lv02 T05 [combat] reply={"m":0} -> move 0 | tok=817p(384c)+5o 393ms
  r0:GTCTTXXC r1:TGCXCTCS r2:DTTDDGCC r3:CGDXTDSG r4:SSXGCCDX r5:CDDTDCTT r6:TCTGSXGT
#019 Lv02 T06 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=815p(384c)+9o 427ms
  r0:CCGDCXXC r1:TCCXCTCS r2:DTTDDGCC r3:CGDXTDSG r4:SSXGCCDX r5:CDDTDCTT r6:TCTGSXGT
#020 Lv02 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=771p(384c)+9o 480ms
  r0:CDSGCXSX r1:TDGDCTCS r2:DXCXDGGC r3:CTTDTDTG r4:SGDXCCDX r5:CSXGTCTT r6:TCTGSXGT
#021 Lv02 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=771p(384c)+9o 397ms
  r0:CTGGCXSX r1:CDSDCTCS r2:XGGXDGGC r3:CDTDTDTG r4:SGDXCCDX r5:CSXGTCTT r6:TCTGSXGT
#022 Lv02 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=762p(384c)+9o 506ms
  r0:TTGGCXSX r1:CDSDCTCS r2:DGGXXGGC r3:XDTGTDTG r4:SGDXCCDX r5:CSXGTCTT r6:TCTGSXGT
#023 Lv02 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=764p(384c)+9o 517ms
  r0:GDTGCXSX r1:TXGDCTCS r2:CSTXXGGC r3:XTTGTDTG r4:SGDXCCDX r5:CSXGTCTT r6:TCTGSXGT
#024 Lv02 T10 [bounty_draft] reply={"p":1} -> pick 1 | tok=663p(384c)+5o 457ms
#025 Lv03 T01 [combat] reply={"m":0} -> move 0 | tok=910p(384c)+5o 414ms
  r0:SCXCXDGX r1:GDCDGDCG r2:GTXTGXGD r3:CCXDDTDS r4:GGSSGTCD r5:DSSCXGGS r6:CGGCGCTX
#026 Lv03 T02 [combat] reply={"m":5} -> move 5 | tok=878p(384c)+5o 470ms
  r0:GSGCDCDS r1:CGSGDGGX r2:CDDGCDCG r3:XDSTCXGS r4:XTGDDTCD r5:DGSCSGGS r6:CGGCGCTX
#027 Lv03 T03 [combat] reply={"m":0} -> move 0 | tok=841p(384c)+5o 398ms
  r0:TXCCXCDS r1:GSSGDGGX r2:GDDGXCCG r3:XDSTCXGS r4:XTGDDTCD r5:DGSCSGGS r6:CGGCGCTX
#028 Lv03 T04 [combat] reply={"m":3} -> move 3 | tok=844p(384c)+5o 401ms
  r0:TGXTTXDS r1:GTSGDGGX r2:GXDGXCCG r3:XXSTCXGS r4:XSTDDTCD r5:DDSCSGGS r6:CDGCGCTX
#029 Lv03 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=751p(384c)+9o 509ms
  r0:XGXTTXTS r1:TTSGDGDX r2:GGDGXCGC r3:TXSTCXDS r4:GSTDDTCD r5:DDSCSGGS r6:CDGCGCTX
#030 Lv03 T06 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=750p(384c)+9o 515ms
  r0:GTSXDCXS r1:TTSGDGDX r2:GGDGXCGC r3:TXSTCXDS r4:GSTDDTCD r5:DDSCSGGS r6:CDGCGCTX
#031 Lv03 T07 [combat] reply={"m":1} -> move 1 | tok=780p(384c)+5o 578ms
  r0:TXGDCCXS r1:DCDGDGDX r2:GCCGDCGC r3:TXDTCXDS r4:GSTDDTCD r5:DDSCSGGS r6:CDGCGCTX
#032 Lv03 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=762p(384c)+9o 423ms
  r0:TXCSTCXS r1:DCDGDGDX r2:GCCTXCGC r3:TXDTCXDS r4:GSTDDTCD r5:DDSCSGGS r6:CDGCGCTX
#033 Lv03 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=750p(384c)+9o 453ms
  r0:TCXSDXDS r1:DTDGTCXX r2:GSCTDGDC r3:TXDTXCGS r4:GSTDCXDD r5:DDSCDTCS r6:CDGCSCTX
#034 Lv03 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=808p(384c)+9o 402ms
  r0:TCXDDSTS r1:DTDGTCGS r2:GSCTDGTC r3:TXDSXCGS r4:GSDGCXDD r5:DDSCDTCS r6:CDGCSCTX
#035 Lv03 T11 [combat] reply={"m":4} -> move 4 | tok=826p(384c)+5o 446ms
  r0:TCXTDSTS r1:DTXSGCGS r2:GSCDDGTC r3:TXDSXCGS r4:GSDGCXDD r5:DDSCDTCS r6:CDGCSCTX
#036 Lv03 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=777p(384c)+9o 482ms
  r0:TCXTDSCG r1:DTXSGCGX r2:GSCDDTTS r3:TXDSXCTC r4:GSDGCXDD r5:DDSCDTCS r6:CDGCSCTX
#037 Lv03 T13 [combat] reply={"m":2} -> move 2 | tok=862p(384c)+5o 473ms
  r0:TCXDDSCG r1:DCCTGCGX r2:GTSSDTTS r3:TSSCSCTC r4:GSXGCXDD r5:DDSCDTCS r6:CDGCSCTX
#038 Lv03 T14 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=798p(384c)+9o 492ms
  r0:TGTCDSCG r1:DCXDDCGX r2:GCCTGTTS r3:TTSCDCTC r4:GSXGCXDD r5:DDSCDTCS r6:CDGCSCTX
#039 Lv03 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=748p(384c)+9o 515ms
  r0:TGTCDSCG r1:DCXXDCGX r2:GCCGGTTS r3:TTSXDCTC r4:GSXCGXDD r5:DDSDDTCS r6:CDGTSCTX
#040 Lv03 T16 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=768p(384c)+9o 471ms
  r0:TGTSCDCG r1:DCXXSXCX r2:GCCGDSGS r3:TTSXGCTC r4:GSXCGXDD r5:DDSDDTCS r6:CDGTSCTX
#041 Lv03 T17 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=764p(384c)+9o 521ms
  r0:DDSSXDCG r1:TGCSCSCX r2:DCTGDSGS r3:GCCXGCTC r4:TTSCGXDD r5:GSXSDTCS r6:CDGTSCTX
#042 Lv03 T17 [bounty_draft] reply={"p":2} -> pick 2 | tok=661p(384c)+5o 380ms
#043 Lv04 T01 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=905p(384c)+9o 391ms
  r0:TDTGDXDS r1:CGXGGDDC r2:XGTSCGCX r3:TTCXSSTD r4:CDCXXGXS r5:XCGGTTDD r6:CSCTDSXX
#044 Lv04 T02 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=931p(384c)+9o 387ms
  r0:TDTGDXDS r1:CGXGGDDC r2:XGCSCGCX r3:TTXXSSTD r4:CDTXXGXS r5:XGXGTTDD r6:CSTTDSXX
#045 Lv04 T03 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=813p(384c)+9o 511ms
  r0:XCXCXXTS r1:TSTSGDDC r2:CCTGXXCX r3:XTXSCSTD r4:CDXCSGXS r5:XGTGTTDD r6:CSTTDSXX
#046 Lv04 T04 [combat] reply={"m":0} -> move 0 | tok=830p(384c)+5o 472ms
  r0:XCDXGXTS r1:TSXCXXDC r2:CCTSGDCX r3:XTTGXXTD r4:CDXSCSXS r5:XGXCSGDD r6:CSTGDSXX
#047 Lv04 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=806p(384c)+9o 388ms
  r0:XCXXCDTS r1:TSDCGXDC r2:CCTSGDCX r3:XTTGXXTD r4:CDXSCSXS r5:XGXCSGDD r6:CSTGDSXX
#048 Lv04 T06 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=763p(384c)+9o 534ms
  r0:CSDGSDTS r1:TSDCCXDC r2:CCTSDDCX r3:XTTXCXTD r4:CDXSGSXS r5:XGXCSGDD r6:CSTGDSXX
#049 Lv04 T07 [combat] reply={"m":2} -> move 2 | tok=827p(384c)+5o 455ms
  r0:CSTDDTTS r1:TSXGSDDC r2:CCSCCXCX r3:XTDSDDTD r4:CDDTCXXS r5:XGTCGGDD r6:CSTGDSXX
#050 Lv04 T08 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=801p(384c)+9o 432ms
  r0:CSDXXDCS r1:TCTDXTTC r2:CGXGSXCX r3:XTDSDDTD r4:CDDTCXXS r5:XGTCGGDD r6:CSTGDSXX
#051 Lv04 T09 [combat] reply={"m":3} -> move 3 | tok=847p(384c)+5o 470ms
  r0:CXDSSDCS r1:TSTXDTTC r2:CCSDTSCX r3:XTDSDDTD r4:CDTDCXXS r5:XGXCGGDD r6:CSDGDSXX
#052 Lv04 T10 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=840p(384c)+9o 404ms
  r0:CXCDDGCS r1:TSDSSDTC r2:CCTXDTCX r3:XTSSTSTD r4:CDTDCXXS r5:XGXCGGDD r6:CSDGDSXX
#053 Lv04 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=823p(384c)+9o 396ms
  r0:CXTXCDCS r1:TSCSXGTC r2:CCDSTTCX r3:XTTXSTTD r4:CDTDCXXS r5:XGXCGGDD r6:CSDGDSXX
#054 Lv04 T12 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=837p(384c)+9o 409ms
  r0:DGCDCDCS r1:CDTSXGTC r2:TSDSTTCX r3:XTTXSTTD r4:CDTDCXXS r5:XGXCGGDD r6:CSDGDSXX
#055 Lv04 T13 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=879p(384c)+9o 506ms
  r0:DGCDCDCS r1:CDTCXGTC r2:TSDXTTCX r3:XTTSXTTD r4:CDTSCXXS r5:XGXCGGDD r6:CSDGDSXX
#056 Lv04 T14 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=811p(384c)+9o 382ms
  r0:DGXGCDCS r1:CDTTGXTC r2:TSXDSTCX r3:XTSSGSTD r4:CDCSCXXS r5:XGXCGGDD r6:CSDGDSXX
#057 Lv04 T15 [combat] reply={"m":4} -> move 4 | tok=822p(384c)+5o 515ms
  r0:DGGCDXCS r1:CDXGCDTC r2:TSTTGXCX r3:XTXDGTTD r4:CDCSCXXS r5:XGXCGGDD r6:CSDGDSXX
#058 Lv04 T16 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=839p(384c)+9o 485ms
  r0:DTTDDXCS r1:DGGCCDTC r2:CDXGGXCX r3:XSXDGTTD r4:CDCSCXXS r5:XGXCGGDD r6:CSDGDSXX
#059 Lv04 T16 [bounty_draft] reply={"p":2} -> pick 2 | tok=664p(384c)+5o 483ms
#060 Lv05 T01 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=931p(384c)+9o 448ms
  r0:DTXCSXTG r1:GTGXXGGD r2:TSXXDCGS r3:STSCDCCT r4:GXDSTSTD r5:CSCCSDCX r6:CSSXTXGT
#061 Lv05 T02 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=824p(384c)+9o 450ms
  r0:DDSGSXTG r1:GXXCXGGD r2:STGXDCGS r3:SGSCDCCT r4:GXDSTSTD r5:CSCCSDCX r6:CSSXTXGT
#062 Lv05 T03 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=849p(384c)+9o 410ms
  r0:DDXSXXTG r1:GDSGSGGD r2:STGCDCGS r3:SGSCDCCT r4:GXDSTSTD r5:CSCCSDCX r6:CSSXTXGT
#063 Lv05 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=819p(384c)+9o 490ms
  r0:DDCTSDDG r1:GDSXDGTD r2:STGTSTGS r3:SGSCDCCT r4:GXDTDCTD r5:CSCGTDCX r6:CSSXTXGT
#064 Lv05 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=746p(384c)+9o 412ms
  r0:DDCTGCDG r1:GDSXXGTD r2:STGTSTGS r3:SGSCXCCT r4:GXDTDCTD r5:CSCGTDCX r6:CSSXTXGT
#065 Lv05 T06 [combat] reply={"m":1} -> move 1 | tok=893p(384c)+5o 465ms
  r0:DDCDSTDG r1:GDSCGCDD r2:STGGTGTS r3:SGSTSTGT r4:GXDTDCTD r5:CSCGTDCX r6:CSSXTXGT
#066 Lv05 T07 [combat] reply={"m":4} -> move 4 | tok=886p(384c)+5o 430ms
  r0:DDGDSCDG r1:GDCDSTDD r2:STSCTCTS r3:SGSTSTGT r4:GXDTDCTD r5:CSCGTDCX r6:CSSXTXGT
#067 Lv05 T08 [combat] reply={"m":8} -> move 8 | tok=880p(384c)+5o 468ms
  r0:DDGCDDTG r1:GDCSSXDD r2:STSGTCTS r3:SGSTXTGT r4:GXDTDCTD r5:CSCGTDCX r6:CSSXTXGT
#068 Lv05 T09 [combat] reply={"m":6} -> move 6 | tok=885p(384c)+5o 407ms
  r0:DTCCSXGG r1:DTCCXSGG r2:SCDXDDXD r3:STGDTXCS r4:GGCGTCTT r5:CXDTDGCX r6:CSCGDCGT
#069 Lv05 T10 [combat] reply={"m":4} -> move 4 | tok=888p(384c)+5o 935ms
  r0:TGDDSXGG r1:DDCCXSGG r2:DGCCDDXD r3:SCDXTXCS r4:STCDTCTT r5:CXDTDGCX r6:CSCGDCGT
#070 Lv05 T11 [combat] reply={"m":9} -> move 9 | tok=906p(384c)+5o 541ms
  r0:TGTDSXGG r1:DDGCXSGG r2:DGCCDDXD r3:SDGXTXCS r4:STDDTCTT r5:CXDTDGCX r6:CSCGDCGT
#071 Lv05 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=807p(384c)+9o 410ms
  r0:CTDDSTTS r1:DTDCXXGG r2:DSCCDSGG r3:SDGXTDXD r4:STDDCXCS r5:CXDTDGCX r6:CSCGDCGT
#072 Lv05 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=763p(384c)+9o 397ms
  r0:XSGGSTTS r1:DTGGXXGG r2:SSCDDSGG r3:DTDCTDXD r4:DTGXCXCS r5:XXDTDGCX r6:SSCGDCGT
#073 Lv05 T14 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=777p(384c)+9o 422ms
  r0:CGSSCTTS r1:GXDCSXGG r2:SDDCXSGG r3:XSGGTDXD r4:SSGXCXCS r5:XXDTDGCX r6:SSCGDCGT
#074 Lv05 T15 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=754p(384c)+9o 568ms
  r0:CXCDGTTS r1:GSTGCXGG r2:DTDTXSGG r3:XGSDTDXD r4:SXTXCXCS r5:XXDTDGCX r6:SSCGDCGT
#075 Lv05 T15 [power_draft] reply={"p":2} -> pick 2 | tok=694p(384c)+5o 523ms
#076 Lv06 T01 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=1041p(384c)+9o 382ms
  r0:XSTCTSXD r1:CSXDDXSG r2:SXXSSCSC r3:CXGCDXGS r4:TCDDXTGG r5:CXCXTXXS r6:SGTDXTGX
#077 Lv06 T02 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=930p(384c)+9o 391ms
  r0:XSCXDGGD r1:CSTCSSDG r2:SXXDGXDC r3:CXXSSCXS r4:TCGCTXXG r5:CXCTSTSS r6:SGTDDTSX
#078 Lv06 T03 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=932p(384c)+9o 523ms
  r0:GXGXDDGS r1:XGCCSSDD r2:CGTDGXDC r3:SDXSSCXS r4:CSXCTXXG r5:TSGTSTSS r6:SGTDDTSX
#079 Lv06 T04 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=929p(384c)+9o 474ms
  r0:GXGGTSGG r1:XGCDCDGS r2:CGTXCGDD r3:SDXCDGDC r4:CSXDSCCS r5:TSGSGDXG r6:SGTCSTSX
#080 Lv06 T05 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=885p(384c)+9o 517ms
  r0:GTSGTSGG r1:XGCDCDGS r2:CGXTCGDD r3:SDGCDGDC r4:CSCDSCCS r5:TSGSGDXG r6:SGTCSTSX
#081 Lv06 T06 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=962p(384c)+9o 494ms
  r0:GTSSXTDG r1:XGCGDGGS r2:CGXTXSGD r3:SDGCCGDC r4:CSCDTGDS r5:TSGGCDXG r6:SGTCDTSX
#082 Lv06 T07 [combat] reply={"m":2} -> move 2 | tok=940p(384c)+5o 378ms
  r0:GTSSXDDG r1:XGCGDXGS r2:CGXTXCSD r3:SDGCCDDC r4:CSCDTTDS r5:TSGGCDXG r6:SGTCDTSX
#083 Lv06 T08 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=1003p(384c)+9o 507ms
  r0:GTSDDGDG r1:XGCSTCGS r2:CGXGGCSD r3:SDGTGGDC r4:CSCDTTDS r5:TSGGCDXG r6:SGTCDTSX
#084 Lv06 T08 [bounty_draft] reply={"p":0} -> pick 0 | tok=682p(384c)+5o 501ms
#085 Lv07 T01 [combat] reply={"m":3} -> move 3 | tok=1093p(384c)+5o 478ms
  r0:XDDSXSST r1:DCDSSTGX r2:CTSCTTST r3:TXXGGXTX r4:CTSTTSSD r5:TGXSSTCS r6:TDGTXSCG
#086 Lv07 T02 [combat] reply={"m":12} -> move 12 | tok=1045p(384c)+5o 382ms
  r0:XDDTGGDT r1:DCDSXTGX r2:CTSCTTST r3:TXXGGXTX r4:CTSTTSSD r5:TGXSSTCS r6:TDGTXSCG
#087 Lv07 T03 [combat] reply={"t":0,"m":15} -> tmove 0 15 | tok=1062p(384c)+9o 431ms
  r0:XDDCSGDT r1:DCDTGTGX r2:CTSTGGST r3:TXXSXTTX r4:CTSCTTSD r5:TGXGGXCS r6:TDGTXSCG
#088 Lv07 T04 [combat] reply={"t":0,"m":13} -> tmove 0 13 | tok=1003p(384c)+9o 490ms
  r0:XDDCSGDT r1:CCDTGTGX r2:GTSTGGST r3:TXXSXTTX r4:XCSCTTSD r5:DGXGGXCS r6:CDGTXSCG
#089 Lv07 T05 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=932p(384c)+9o 480ms
  r0:CSSCGGDT r1:XCGCSTGX r2:CSDTGGST r3:GCDTGTTX r4:TTSSXTSD r5:DCSCTXCS r6:CDXTXSCG
#090 Lv07 T06 [combat] reply={"m":8} -> move 8 | tok=888p(384c)+5o 497ms
  r0:CSTXCDDT r1:XCDGTGGX r2:CSSDSDST r3:GCGGTGTX r4:TTDSCTSD r5:DSDDSGCS r6:CDXCTSCG
#091 Lv07 T07 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=808p(384c)+9o 425ms
  r0:SXGSCDDT r1:CSTXTGGX r2:XCDGSDST r3:CSSDTGTX r4:GCGGCTSD r5:TTDSSGCS r6:CSXCTSCG
#092 Lv07 T08 [combat] reply={"m":7} -> move 7 | tok=951p(384c)+5o 479ms
  r0:DSXSTDCT r1:STTSXTDX r2:STXCCDGT r3:CSGSDGSX r4:CCDTTDTD r5:GCSSTGSS r6:CSXXSGCG
#093 Lv07 T09 [combat] reply={"m":7} -> move 7 | tok=927p(384c)+5o 399ms
  r0:SSXSTDCT r1:XTTSXTDX r2:GTXCCDGT r3:DSGSDGSX r4:DCDTTDTD r5:SGSSTGSS r6:SSXXSGCG
#094 Lv07 T10 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=791p(384c)+9o 442ms
  r0:XTDGTDCT r1:SSXDXTDX r2:XTTCCDGT r3:GTXCDGSX r4:DSGSTDTD r5:DCDTTGSS r6:SGXXSGCG
#095 Lv07 T11 [combat] reply={"m":3} -> move 3 | tok=812p(384c)+5o 438ms
  r0:XTCCTSCT r1:SSDGSXCX r2:XTXDTTDT r3:GTTCXDGX r4:DSXCCXSD r5:DCGSDCSS r6:SGDTTSCG
#096 Lv07 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=801p(384c)+9o 420ms
  r0:XTCCTCTC r1:SSDGSSCT r2:XTXDTXCX r3:GTTCXTDT r4:DSXCCDGX r5:DCGSDXSD r6:SGDTTCCG
#097 Lv07 T13 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=835p(384c)+9o 490ms
  r0:TGDSTCTC r1:XDDCSSCT r2:SXCGTXCX r3:GSTCXTDT r4:DSXCCDGX r5:DCGSDXSD r6:SGDTTCCG
#098 Lv07 T14 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=828p(384c)+9o 402ms
  r0:TTXXTCTC r1:XGDCSSCT r2:SXGDTXCX r3:GSTXXTDT r4:DSXSCDGX r5:DCGSDXSD r6:SGDTTCCG
#099 Lv07 T15 [combat] reply={"m":2} -> move 2 | tok=838p(384c)+5o 475ms
  r0:TTXTSCXT r1:XGDXTCCT r2:SXGCSSTX r3:GSTDTTDT r4:DSXSCDGX r5:DCGSDXSD r6:SGDTTCCG
#100 Lv07 T16 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=837p(384c)+9o 508ms
  r0:TTXTSCXC r1:XGDXTCCD r2:SXGCSSXS r3:GSTDTTDT r4:DSXSCDGX r5:DCGSDXSD r6:SGDTTCCG
#101 Lv07 T17 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=796p(384c)+9o 736ms
  r0:TTXTSCTC r1:XGDXDCXD r2:SXGCGGCX r3:GSTDTXDT r4:DSXSCTGX r5:DCGSDXSD r6:SGDTTCCG
#102 Lv07 T17 [bounty_draft] reply={"p":1} -> pick 1 | tok=688p(384c)+5o 435ms
#103 Lv08 T01 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=887p(384c)+9o 493ms
  r0:TTXTXSST r1:GCDTSGTX r2:CCSCTCGT r3:GDDSDSXC r4:XSXGDXCT r5:CTTXSGSS r6:DXCTDGCX
#104 Lv08 T02 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=876p(384c)+9o 399ms
  r0:TCTCDDTT r1:GTXTXGTX r2:CCDTTCGT r3:GCSCSSXC r4:XSXGDXCT r5:CTTXSGSS r6:DXCTDGCX
#105 Lv08 T03 [combat] reply={"m":8} -> move 8 | tok=892p(384c)+5o 429ms
  r0:CTGXTCTT r1:GXXCDDTX r2:CCDTXGGT r3:GCCTTCXC r4:XSXGDXCT r5:CTTXSGSS r6:DXCTDGCX
#106 Lv08 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=934p(384c)+9o 464ms
  r0:CTGXTTCX r1:GXXCDCTT r2:CCDTXDTX r3:GCCTTGGT r4:XSXGDCXC r5:CTTXGXCT r6:DXCTDGCX
#107 Lv08 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=947p(384c)+9o 424ms
  r0:CCXGTTCX r1:CDCCDCTT r2:GTGTXDTX r3:GCDTTGGT r4:XSXGDCXC r5:CTTXGXCT r6:DXCTDGCX
#108 Lv08 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=842p(384c)+9o 470ms
  r0:DSXCTXCX r1:CDXGDCTT r2:GTGTXDTX r3:GCDTTGGT r4:XSXGDCXC r5:CTTXGXCT r6:DXCTDGCX
#109 Lv08 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=833p(384c)+9o 500ms
  r0:DSXCTXDD r1:CDXGDCXD r2:GTGTXDSG r3:GCDTTGCG r4:XSXGDCTC r5:CTTXGXCT r6:DXCTDGCX
#110 Lv08 T08 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=930p(384c)+9o 421ms
  r0:DSXCTTDC r1:CDXGDXDD r2:GTGTXCXD r3:GCDTTDDG r4:XSXGDGXG r5:CTTXGXST r6:DXCTDGTX
#111 Lv08 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=842p(384c)+9o 489ms
  r0:DSXCTTCC r1:CDXGDXXD r2:GTGTXCTX r3:GCDTTDSG r4:XSXGDGXG r5:CTTXGXST r6:DXCTDGTX
#112 Lv08 T10 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=880p(384c)+9o 374ms
  r0:DSXCDGTC r1:CDXGDTCD r2:GTGTGCTX r3:GCDTSTSG r4:XSXGTGXG r5:CTTXGXST r6:DXCTDGTX
#113 Lv08 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=879p(384c)+9o 500ms
  r0:DCTSDGTC r1:CDGXDTCD r2:GSXCGCTX r3:GDXGSTSG r4:XTGTTGXG r5:CCDTGXST r6:DSCGDGTX
#114 Lv08 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=910p(384c)+9o 503ms
  r0:XDCGTXDC r1:DDTXXGTD r2:CCSCCGCX r3:GDSGDTTG r4:GSXTGCSG r5:XDGGDTXT r6:DSDTDSST
#115 Lv08 T13 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=853p(384c)+9o 525ms
  r0:XGCXDCDC r1:DCTGTGTD r2:CSSCCGCX r3:GCSGDTTG r4:GSXTGCSG r5:XDGGDTXT r6:DSDTDSST
#116 Lv08 T14 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=802p(384c)+9o 497ms
  r0:GCGXDCDC r1:XCCGTGTD r2:DDTCCGCX r3:CDSGDTTG r4:GGCTGCSG r5:GCXGDTXT r6:XSGTDSST
#117 Lv08 T15 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=795p(384c)+9o 453ms
  r0:GCGXSGCC r1:XCCGDCDD r2:DDTCTGTX r3:CDSGXGCG r4:GGCTDCSG r5:GCXGCTXT r6:XSGTGSST
#118 Lv08 T16 [combat] reply={"m":0} -> move 0 | tok=818p(384c)+5o 495ms
  r0:GSDTTGGD r1:XSGXSSCC r2:DDTGTXTX r3:CCSGXSCG r4:GGCTDCSG r5:GCXGCTXT r6:XSGTGSST
#119 Lv08 T17 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=860p(384c)+9o 491ms
  r0:GSDCTGGD r1:XSCTSSCC r2:DDTGTXTX r3:CCSTXSCG r4:GGCTDCSG r5:GCXGCTXT r6:XSGTGSST
#120 Lv08 T18 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=1033p(384c)+9o 425ms
  r0:GSTSGSCD r1:XSDSTSCC r2:DDCCSXTX r3:CCSCXSCG r4:GGCGDCSG r5:GCXGCTXT r6:XSGTGSST
#121 Lv08 T18 [bounty_draft] reply={"p":1} -> pick 1 | tok=688p(384c)+5o 461ms
#122 Lv09 T01 [combat] reply={"m":5} -> move 5 | tok=1012p(384c)+5o 415ms
  r0:DCTDCCDD r1:TSGGXDXC r2:STSTGSTX r3:TCSSTGSS r4:TXTDTCST r5:XTTDGDXX r6:CXGTDGCG
#123 Lv09 T02 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=985p(384c)+9o 397ms
  r0:TCTDCCDD r1:TSGGXDXC r2:CSSTGSTX r3:CCSSTGSS r4:DXTDTCST r5:XTTDGDXX r6:CXGTDGCG
#124 Lv09 T03 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=1048p(384c)+9o 632ms
  r0:TCTTDDXS r1:TSGDCXDD r2:CXSGXCXC r3:CCSTGDTX r4:DSTSTGST r5:TSTDTCXX r6:CCGTGGCG
#125 Lv09 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=794p(384c)+9o 441ms
  r0:TCSCSXTT r1:TGXTXSTS r2:CXGDCSXD r3:CCTGXDTX r4:DSXTGDST r5:TSGSTGXX r6:CCTDTCCG
#126 Lv09 T05 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=841p(384c)+9o 411ms
  r0:TCSGDTXT r1:TGXTSDDS r2:CXGDGTGD r3:CCTGCDGX r4:DSXTGDST r5:TSGSTGXX r6:CCTDTCCG
#127 Lv09 T06 [combat] reply={"m":1} -> move 1 | tok=973p(384c)+5o 508ms
  r0:TCSTXTST r1:TGXGGDSS r2:CXGTGGXD r3:CCTDDTTX r4:DSXGDDGT r5:TSGSSDSX r6:CCTDGGXG
#128 Lv09 T07 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=945p(384c)+9o 396ms
  r0:TCXDCTST r1:TCSTXDSS r2:CXXTGGXD r3:CCTDDTTX r4:DSXGDDGT r5:TSGSSDSX r6:CCTDGGXG
#129 Lv09 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=811p(384c)+9o 371ms
  r0:SGDGCDCG r1:TXTDTDCX r2:TSSTCSSC r3:CGXTXSSX r4:DSTDGTXT r5:TCXSDXGS r6:CCTDSTSD
```

</details>
