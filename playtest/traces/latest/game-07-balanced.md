# Game 07 · DEPUTY (Balanced) — DEFEAT @ LV 6

- **Agent:** `DEPUTY` (Balanced persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 6** (`defeat`, Level `6/15`, Stage `2`)
- **Final Hero:** LV `6` | HP `0/180` | SHD `0` | ATK `26` | Mult `1.6x`
- **Final Powers (2/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] SPUR JAB` (T1 star, 7g)
- **Bounties Picked (4):** `bandolier_charge`, `bandolier_charge`, `bandolier_charge`, `bandolier_charge`
- **Combat Telemetry:** `72` swaps | `13` extra turns | `891` dmg dealt | `351` dmg taken
- **LLM Usage & Timing:** `77` decisions (`0` fallbacks) | Prompt `63,392` tok (Cached `29,568` tok, `46.6%`) | Completion `585` tok | Total `63,977` tok | `35.53s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 8` — (5,4-6,4) 4D +TURN | +1 EXTRA TURN |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 3` — (3,3-4,3) 3D | (3,3-4,3) 3D |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 7` — (3,5-3,6) 5S +TURN | +1 EXTRA TURN |
| 4 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 2` — (2,2-2,3) 3X ~18dmg | Dealt 18 dmg |
| 5 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `tmove 0 0` — (1,3-1,4) 3S | (1,3-1,4) 3S |
| 6 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 2` — (2,1-3,1) 4G +TURN +4gold | +1 EXTRA TURN |
| 7 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 50/68hp | `move 2` — (2,0-3,0) 3X ~18dmg+3T | Dealt 18 dmg |
| 8 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 32/68hp | `tmove 0 3` — (2,6-2,7) 3X ~18dmg+3T | Dealt 18 dmg |
| 9 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 14/68hp | `move 0` — (2,1-2,2) 3X ~18dmg+3G FIRE:SNAP_SHOT | Dealt 14 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 10 | 1 | `bounty_draft` | 180/180hp 18atk · [0]SNAP SHOT(T1 7/6) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 2 (HP 180->180) |
| 11 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 14` — (3,4-4,4) 4T +TURN | +1 EXTRA TURN |
| 12 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `tmove 0 8` — (2,4-3,4) 3X ~20dmg | Dealt 20 dmg; Took 11 dmg |
| 13 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 67/87hp | `move 10` — (5,1-6,1) 3S | (5,1-6,1) 3S |
| 14 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 67/87hp | `tmove 0 9` — (3,6-3,7) 3S+3C | Took 24 dmg |
| 15 | 2 | `combat` | 145/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 67/87hp | `tmove 0 0` — (0,5-0,6) 3S | Took 11 dmg |
| 16 | 2 | `combat` | 134/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 67/87hp | `move 6` — (4,3-5,3) 3G +3gold | (4,3-5,3) 3G +3gold |
| 17 | 2 | `combat` | 134/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 67/87hp | `move 7` — (4,4-4,5) 4D +TURN | +1 EXTRA TURN |
| 18 | 2 | `combat` | 134/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 67/87hp | `tmove 0 7` — (3,5-3,6) 3X ~20dmg+3D | Cast SNAP SHOT; Dealt 58 dmg; Took 11 dmg |
| 19 | 2 | `combat` | 123/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 9/87hp | `tmove 0 0` — (0,3-0,4) 3D+3T | Took 11 dmg |
| 20 | 2 | `combat` | 112/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 9/87hp | `move 12` — (4,5-4,6) 3G +3gold | Took 11 dmg |
| 21 | 2 | `combat` | 101/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 9/87hp | `move 4` — (1,3-2,3) 3X ~20dmg | Dealt 9 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 22 | 2 | `bounty_draft` | 101/180hp 20atk · [0]SNAP SHOT(T1 3/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 3 (HP 101->146) |
| 23 | 3 | `combat` | 146/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 4` — (3,0-3,1) 4D+3S +TURN | +1 EXTRA TURN |
| 24 | 3 | `combat` | 146/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 14` — (5,1-5,2) 3X ~22dmg | Dealt 22 dmg; Took 18 dmg |
| 25 | 3 | `combat` | 128/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 55/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 2` — (1,5-1,6) 3X ~22dmg | Dealt 22 dmg |
| 26 | 3 | `combat` | 128/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 33/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 3` — (1,3-1,4) 3C | (1,3-1,4) 3C |
| 27 | 3 | `combat` | 128/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 33/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 4` — (2,3-2,4) 3X ~22dmg | Dealt 22 dmg; Took 13 dmg |
| 28 | 3 | `combat` | 115/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 11/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 1` — (0,3-1,3) 3X ~22dmg | Dealt 11 dmg; KO'd DUST DRIFTER; +1 EXTRA TURN |
| 29 | 3 | `combat` | 115/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `move 5` — (3,3-3,4) 3G+3C +3gold | +1 EXTRA TURN |
| 30 | 3 | `combat` | 115/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 1` — (1,3-1,4) 3S | Cast SNAP SHOT; Dealt 77 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 31 | 3 | `bounty_draft` | 115/180hp 22atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 4 (HP 115->160) |
| 32 | 4 | `combat` | 160/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 7` — (5,0-6,0) 5S +TURN | +1 EXTRA TURN |
| 33 | 4 | `combat` | 160/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 7` — (5,3-5,4) 3X ~24dmg | Dealt 24 dmg; Took 12 dmg |
| 34 | 4 | `combat` | 148/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 74/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,2-1,2) 3T | (0,2-1,2) 3T |
| 35 | 4 | `combat` | 148/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 74/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 4` — (2,3-2,4) 3S | Took 12 dmg |
| 36 | 4 | `combat` | 136/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 74/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (4,3-4,4) 3S | Took 12 dmg |
| 37 | 4 | `combat` | 124/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 74/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 2` — (2,2-2,3) 3S+3C | Took 43 dmg |
| 38 | 4 | `combat` | 81/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 74/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (1,4-2,4) 3X ~24dmg | Dealt 24 dmg |
| 39 | 4 | `combat` | 81/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 50/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,7-1,7) 3T | (0,7-1,7) 3T |
| 40 | 4 | `combat` | 81/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 50/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 4` — (4,6-4,7) 4D +TURN | +1 EXTRA TURN |
| 41 | 4 | `combat` | 81/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 50/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (1,2-1,3) 3D | Took 12 dmg |
| 42 | 4 | `combat` | 69/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 50/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 4` — (5,6-5,7) 3D | (5,6-5,7) 3D |
| 43 | 4 | `combat` | 69/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 50/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 5` — (4,6-4,7) 3X ~24dmg | Dealt 24 dmg |
| 44 | 4 | `combat` | 69/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 26/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 6` — (2,4-2,5) 3G +3gold | Cast SNAP SHOT; Dealt 83 dmg; KO'd CATTLE RUSTLER; Took 11 dmg |
| 45 | 4 | `combat` | 58/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 24/81hp | `tmove 1 0` — (0,4-1,4) 3D | Took 11 dmg |
| 46 | 4 | `combat` | 47/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 24/81hp | `move 5` — (4,4-4,5) 3X ~24dmg | Dealt 24 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 47 | 4 | `bounty_draft` | 47/180hp 24atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 5 (HP 47->92) |
| 48 | 5 | `combat` | 92/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 2` — [target 1] (1,4-1,5) 4T +TURN | Targeted [1] CATTLE RUSTLER; Dealt 31 dmg; +1 EXTRA TURN |
| 49 | 5 | `combat` | 92/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 72/103hp | `tmove 1 2` — (3,6-3,7) 3G +3gold | (3,6-3,7) 3G +3gold |
| 50 | 5 | `combat` | 92/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 72/103hp | `tmove 1 1` — (3,0-4,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 69 dmg; Took 14 dmg |
| 51 | 5 | `combat` | 78/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 3/103hp | `tmove 1 0` — (2,0-3,0) 3C | (2,0-3,0) 3C |
| 52 | 5 | `combat` | 78/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 3/103hp | `tmove 1 1` — (1,2-1,3) 3X ~26dmg | Dealt 3 dmg; KO'd CATTLE RUSTLER |
| 53 | 5 | `combat` | 78/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 7` — (4,6-4,7) 3G +3gold | (4,6-4,7) 3G +3gold |
| 54 | 5 | `combat` | 78/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 3` — (2,4-3,4) 3S | Took 15 dmg |
| 55 | 5 | `combat` | 63/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 7` — (4,4-4,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 69 dmg |
| 56 | 5 | `combat` | 63/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 72/141hp | `tmove 0 0` — (0,1-1,1) 4D +TURN | +1 EXTRA TURN |
| 57 | 5 | `combat` | 63/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 72/141hp | `move 1` — (1,2-1,3) 3S | Dealt 36 dmg |
| 58 | 5 | `combat` | 63/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 36/141hp | `tmove 0 0` — (1,3-1,4) 3G +3gold | Took 15 dmg |
| 59 | 5 | `combat` | 48/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 36/141hp | `tmove 0 3` — (2,4-3,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 36 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 60 | 5 | `power_draft` | 48/180hp 26atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Drafted SPUR JAB (T1 star) | Drafted SPUR JAB (T1 star); Started Lv 6 (HP 48->84) |
| 61 | 6 | `combat` | 84/180hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 4` — (3,1-3,2) 3S +3star | (3,1-3,2) 3S +3star |
| 62 | 6 | `combat` | 84/180hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [0]*DUST OUTLAW 113/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (1,2-2,2) 3S +3star | Took 14 dmg |
| 63 | 6 | `combat` | 70/180hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 6/7) | [0]*DUST OUTLAW 113/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 1` — (2,0-2,1) 3D | (2,0-2,1) 3D |
| 64 | 6 | `combat` | 70/180hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 6/7) | [0]*DUST OUTLAW 113/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 5` — (2,5-3,5) 3T | (2,5-3,5) 3T |
| 65 | 6 | `combat` | 70/180hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 6/7) | [0]*DUST OUTLAW 113/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 3` — (3,0-3,1) 3C | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 66 | 6 | `combat` | 50/180hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 6/7) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 1 0` — [target 1] (0,4-1,4) 3X ~26dmg | Targeted [1] DUST DRIFTER; Dealt 26 dmg |
| 67 | 6 | `combat` | 50/180hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 6/7) | [0]DUST OUTLAW 113/113hp (0/9) · [1]*DUST DRIFTER 64/90hp | `tmove 1 0` — (0,3-1,3) 3C | Took 14 dmg |
| 68 | 6 | `combat` | 36/180hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 6/7) | [0]DUST OUTLAW 113/113hp (0/9) · [1]*DUST DRIFTER 64/90hp | `tmove 1 1` — (1,7-2,7) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 37 dmg; +1 EXTRA TURN |
| 69 | 6 | `combat` | 36/180hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 2/7) | [0]DUST OUTLAW 113/113hp (0/9) · [1]*DUST DRIFTER 27/90hp | `tmove 1 0` — (1,5-1,6) 3D | (1,5-1,6) 3D |
| 70 | 6 | `combat` | 36/180hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 5/7) | [0]DUST OUTLAW 113/113hp (3/9) · [1]*DUST DRIFTER 27/90hp | `tmove 1 0` — (0,5-0,6) 3X ~26dmg | Dealt 26 dmg |
| 71 | 6 | `combat` | 36/180hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 5/7) | [0]DUST OUTLAW 113/113hp (3/9) · [1]*DUST DRIFTER 1/90hp | `tmove 1 0` — (2,3-2,4) 3T | Took 16 dmg |
| 72 | 6 | `combat` | 20/180hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 5/7) | [0]DUST OUTLAW 113/113hp (3/9) · [1]*DUST DRIFTER 1/90hp | `tmove 1 0` — (0,2-1,2) 3D | (0,2-1,2) 3D |
| 73 | 6 | `combat` | 20/180hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 5/7) | [0]DUST OUTLAW 113/113hp (3/9) · [1]*DUST DRIFTER 1/90hp | `tmove 1 2` — (3,2-4,2) 3X ~26dmg | Dealt 1 dmg; KO'd DUST DRIFTER |
| 74 | 6 | `combat` | 20/180hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 5/7) | [0]*DUST OUTLAW 113/113hp (3/9) | `move 1` — (2,6-3,6) 3C | (2,6-3,6) 3C |
| 75 | 6 | `combat` | 20/180hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 5/7) | [0]*DUST OUTLAW 113/113hp (3/9) | `move 8` — (4,4-5,4) 3C | (4,4-5,4) 3C |
| 76 | 6 | `combat` | 20/180hp 26atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 5/7) | [0]*DUST OUTLAW 113/113hp (6/9) | `tmove 0 0` — (0,4-1,4) 3T | (0,4-1,4) 3T |
| 77 | 6 | `combat` | 20/180hp 26atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 5/7) | [0]*DUST OUTLAW 113/113hp (6/9) | `tmove 0 5` — (4,3-4,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 69 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg; Defeated on Lv 6 |

<details>
<summary>Board States & Raw JSON Replies by Turn (77 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":8} -> move 8 | tok=842p(384c)+5o 472ms
  r0:STCGDGST r1:DCDGSCCX r2:GSXDTSCG r3:SSGXDDGG r4:GTSCCTGC r5:CCDDXDTS r6:GGSTDDGX
#002 Lv01 T02 [combat] reply={"m":3} -> move 3 | tok=811p(384c)+5o 469ms
  r0:STSXSCST r1:DCCGDGCX r2:GSDGSCCG r3:SSXDTSGG r4:GTGXDDGC r5:CCSCCTTS r6:GGSTXDGX
#003 Lv01 T03 [combat] reply={"m":7} -> move 7 | tok=882p(384c)+5o 479ms
  r0:STSCCGXT r1:DCCXSTCX r2:GSDGDSDG r3:SSXSSTSG r4:GTXXTSCC r5:CCSCCTTS r6:GGSTXDGX
#004 Lv01 T04 [combat] reply={"m":2} -> move 2 | tok=855p(384c)+5o 516ms
  r0:SDTTCDXT r1:DTSGSTCX r2:GSDXSCDG r3:SSXGDGTG r4:GTXXTTCC r5:CCSCCTTS r6:GGSTXDGX
#005 Lv01 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=793p(384c)+9o 384ms
  r0:TCXTCGDG r1:XSSTSDTT r2:TGCGSTGX r3:GXCGDCDG r4:SCTXTGXG r5:GTXSCTDS r6:GGTTXDGX
#006 Lv01 T06 [combat] reply={"m":2} -> move 2 | tok=853p(384c)+5o 399ms
  r0:TGSSDXCT r1:XXCTCGDC r2:TGXGSDXX r3:GXGGDCDT r4:SCTXTGXT r5:GTXSCTDS r6:GGTTXDGX
#007 Lv01 T07 [combat] reply={"m":2} -> move 2 | tok=854p(384c)+5o 400ms
  r0:TXDCDXCT r1:TGSSCGDC r2:XXCTSDXX r3:TXXGDCDT r4:SCTXTGXT r5:GTXSCTDS r6:GGTTXDGX
#008 Lv01 T08 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=819p(384c)+9o 483ms
  r0:XTDCDXTT r1:CXDSCGCC r2:CGSTSXTX r3:GXCGDCXT r4:SCTXTGXT r5:GTXSCTDS r6:GGTTXDGX
#009 Lv01 T09 [combat] reply={"m":0} -> move 0 | tok=744p(384c)+5o 428ms
  r0:XTGCDXCS r1:CXGSCGGX r2:CGXTSXDT r3:GXDGDCTT r4:SCGXTGCC r5:GXSSCTDS r6:GGCTXDGX
#010 Lv01 T09 [bounty_draft] reply={"p":0} -> pick 0 | tok=664p(384c)+5o 472ms
#011 Lv02 T01 [combat] reply={"m":14} -> move 14 | tok=982p(384c)+5o 489ms
  r0:TCCGCCDS r1:TTXDXGGS r2:XTTSGXTC r3:CSGTTDXT r4:XXTTDTXC r5:XSDGCDCD r6:CGSSGXCD
#012 Lv02 T02 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=872p(384c)+9o 419ms
  r0:TCTSTGDS r1:TTCGCCGS r2:XTXDXGTC r3:CSTSGXXT r4:XXGTDDXC r5:XSDGCDCD r6:CGSSGXCD
#013 Lv02 T03 [combat] reply={"m":10} -> move 10 | tok=847p(384c)+5o 769ms
  r0:CCTSDSDS r1:DTCGTGDS r2:DTXDCCGC r3:TSTSGGTT r4:TXGTDDXC r5:CSDGCDCD r6:CGSSGXCD
#014 Lv02 T04 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=906p(384c)+9o 399ms
  r0:CDTXDSXS r1:CGXGXCDC r2:DCTXDCTS r3:TTCGSSCS r4:TTXDTDDC r5:CSTSGGXC r6:CXDTCXCD
#015 Lv02 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=757p(384c)+9o 396ms
  r0:GDXDXTSC r1:CDGTGSXT r2:CGTXSSXD r3:DCXGDCDS r4:TTCGTCTC r5:CSTSGGXS r6:CXDTCXCD
#016 Lv02 T06 [combat] reply={"m":6} -> move 6 | tok=803p(384c)+5o 503ms
  r0:GDXDTGTC r1:CDGTGDXT r2:CGTXSDXD r3:DCXGDCDS r4:TTCGTCTC r5:CSTSGGXS r6:CXDTCXCD
#017 Lv02 T07 [combat] reply={"m":7} -> move 7 | tok=816p(384c)+5o 377ms
  r0:GDXCDCTC r1:CDGDTDXT r2:CGTTGSXD r3:DCXXSDDS r4:TTCGDGTC r5:CSTSTDXS r6:CXDTXDCD
#018 Lv02 T08 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=848p(384c)+9o 634ms
  r0:GDXCDXTC r1:CDGDTDXT r2:CGTTGDXD r3:DCXXSXDS r4:TTCGGCTC r5:CSTSTDXS r6:CXDTXSCD
#019 Lv02 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=808p(384c)+9o 492ms
  r0:GDDTDGCX r1:CDXCTCST r2:CGXCTSGD r3:DCGDDSCS r4:TTCGGCGC r5:CSTSTDXS r6:CXDTXSCD
#020 Lv02 T10 [combat] reply={"m":12} -> move 12 | tok=892p(384c)+5o 390ms
  r0:GSCCXGCX r1:CCSDTCST r2:CDSTXSGD r3:DCCTCSCS r4:TTCGGCGC r5:CSTSTDXS r6:CXDTXSCD
#021 Lv02 T11 [combat] reply={"m":4} -> move 4 | tok=940p(384c)+5o 478ms
  r0:XSTGSSCX r1:GSGGXXST r2:CDGXSGGD r3:DCDTSSCS r4:TTCCTSCC r5:CSCDCDXS r6:CXDSXSCD
#022 Lv02 T11 [bounty_draft] reply={"p":1} -> pick 1 | tok=662p(384c)+5o 427ms
#023 Lv03 T01 [combat] reply={"m":4} -> move 4 | tok=936p(384c)+5o 488ms
  r0:SSCXTTDD r1:CXCTCSCC r2:DDGGSDTX r3:SDCSSXGX r4:DSXCCSCT r5:DSXCGSST r6:SXCDXDGG
#024 Lv03 T02 [combat] reply={"t":0,"m":14} -> tmove 0 14 | tok=969p(384c)+9o 411ms
  r0:CSCXTTDD r1:DGCTCSCC r2:SSGGSDTX r3:DSCSSXGX r4:SXXCCSCT r5:CDXCGSST r6:SXCDXDGG
#025 Lv03 T03 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=839p(384c)+9o 472ms
  r0:CSCCXSSG r1:DDCXXTXG r2:STGGCDTX r3:DDCSTXGC r4:GDXCCSCT r5:CGDCGSST r6:STCDXDGG
#026 Lv03 T04 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=804p(384c)+9o 498ms
  r0:CSCSCGSG r1:DDSCXSTG r2:STGGCDTX r3:DDGSTXGC r4:GDXCCSCT r5:CGDCGSST r6:STCDXDGG
#027 Lv03 T05 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=831p(384c)+9o 393ms
  r0:CSCCXTSG r1:DDSSXGTG r2:STGXGSTX r3:DDGGSDGC r4:GDXSTXST r5:CGDCGSST r6:STCDXDGG
#028 Lv03 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=862p(384c)+9o 494ms
  r0:GDSXSSCG r1:CSXCXTSG r2:STDCSSTX r3:DDGGCDGC r4:GDXSGXST r5:CGDCGSST r6:STCDXDGG
#029 Lv03 T07 [combat] reply={"m":5} -> move 5 | tok=819p(384c)+5o 503ms
  r0:GDXSCXCG r1:CSSCGTSG r2:STDCDSTX r3:DDGGCDGC r4:GDXSGXST r5:CGDCGSST r6:STCDXDGG
#030 Lv03 T08 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=824p(384c)+9o 486ms
  r0:GDXXTDCG r1:CSSXSXSG r2:STDCSTTX r3:DDGTGDGC r4:GDXCGXST r5:CGDCDSST r6:STCDXDGG
#031 Lv03 T08 [bounty_draft] reply={"p":2} -> pick 2 | tok=661p(384c)+5o 408ms
#032 Lv04 T01 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=843p(384c)+9o 408ms
  r0:GTTSXCDG r1:CCGGDXTD r2:CCDSGTCC r3:SXXCSGDX r4:SDDSXTSD r5:TSSDXSTS r6:SXSCGCXT
#033 Lv04 T02 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=833p(384c)+9o 401ms
  r0:TSXGXCDG r1:DSTSDXTD r2:STTGGTCC r3:GCGSSGDX r4:CCDCXTSD r5:CXXSXSTS r6:TXSCGCXT
#034 Lv04 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=879p(384c)+9o 479ms
  r0:TGTSSTXT r1:DSXGDCDG r2:SSTSGDTD r3:GTTGGTCC r4:CCGSSGDX r5:CCDCXTTD r6:TXSCGCXT
#035 Lv04 T04 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=819p(384c)+9o 408ms
  r0:TGCSDTXT r1:DSDDGCDG r2:SSTSXDTD r3:GTXGSTCC r4:CCGSSGDX r5:CCDCXTTD r6:TXSCGCXT
#036 Lv04 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=789p(384c)+9o 400ms
  r0:TGCDXSCT r1:DSCSCTDG r2:SSDDSCTD r3:GTTXSDCC r4:CCXSDTDX r5:CCDCXTTD r6:TXSCGCXT
#037 Lv04 T06 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=856p(384c)+9o 514ms
  r0:TGTXGSCT r1:DSCDTTDG r2:SSCSCCTD r3:GTDDTDCC r4:CCTDCTDX r5:CCDCXTTD r6:TXSCGCXT
#038 Lv04 T07 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=799p(384c)+9o 465ms
  r0:XTGTGGTG r1:XGGSXTCG r2:DTDCGXXD r3:TGDSDSDC r4:DXXSCSCX r5:GCDDXTDD r6:TXSSTCXT
#039 Lv04 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=772p(384c)+9o 397ms
  r0:XTGXGCDT r1:XGGDXTTG r2:DTDTGTCD r3:TGDTDSDC r4:DXXCCSCX r5:GCDDXTDD r6:TXSSTCXT
#040 Lv04 T09 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=791p(384c)+9o 422ms
  r0:XTGXGSCD r1:XGGDXCSG r2:DTDTGTGD r3:TGDTDSTD r4:DXXCCSDX r5:GCDDXTDD r6:TXSSTCXT
#041 Lv04 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=764p(384c)+9o 467ms
  r0:XTGXGSCX r1:XGGDXCST r2:DTDTGTGG r3:TGDTDSTD r4:DXXCCSXD r5:GCDDXTDG r6:TXSSTCXT
#042 Lv04 T11 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=784p(384c)+9o 523ms
  r0:XTTGDSCX r1:XGCGGCST r2:DTCTGTGG r3:TGGTDSTD r4:DXXCCSXD r5:GCDDXTDG r6:TXSSTCXT
#043 Lv04 T12 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=804p(384c)+9o 471ms
  r0:XTTGDXGD r1:XGCGGSSG r2:DTCTGTGX r3:TGGTDSTX r4:DXXCCSXT r5:GCDDXTGG r6:TXSSTCXT
#044 Lv04 T13 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=853p(384c)+9o 413ms
  r0:XTTCXXGG r1:XCTGDSSD r2:DTCTGTGG r3:TGGTDSTD r4:DXXCCSTG r5:GCDDXTGG r6:TXSSTCXT
#045 Lv04 T14 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=792p(384c)+9o 385ms
  r0:CSGTDDXT r1:XCTCXSCG r2:DTCGDDSD r3:TGGTDDTD r4:DXXCCXTG r5:GCDDXTGG r6:TXSSTCXT
#046 Lv04 T15 [combat] reply={"m":5} -> move 5 | tok=806p(384c)+5o 400ms
  r0:CDXXGDXT r1:XTCGTSCG r2:DXSDGDSD r3:TXSGXDTD r4:DSGCCXTG r5:GCDDXTGG r6:TXSSTCXT
#047 Lv04 T15 [bounty_draft] reply={"p":1} -> pick 1 | tok=664p(384c)+5o 509ms
#048 Lv05 T01 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=876p(384c)+9o 402ms
  r0:XGXSGTSG r1:SGDCTXSD r2:CDCSDTDT r3:TDGXCTGT r4:GTDTSXGG r5:CGSXSXXG r6:GSXCDGXC
#049 Lv05 T02 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=805p(384c)+9o 403ms
  r0:XGXSGXSG r1:SGDCXGSD r2:CDCSDTDT r3:TDGXCTGT r4:GTDTSCGG r5:CGSXSCXG r6:GSXCDGXC
#050 Lv05 T03 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=794p(384c)+9o 395ms
  r0:XSXSGXSC r1:STGCXGSG r2:CXCSDTDD r3:TGGXCTTG r4:GTDTSCGD r5:CGSXSCXT r6:GSXCDGXC
#051 Lv05 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=762p(384c)+9o 488ms
  r0:CDDSGXSC r1:CSXCXGSG r2:STGSDTDD r3:CXCXCTTG r4:TTDTSCGD r5:CGSXSCXT r6:GSXCDGXC
#052 Lv05 T05 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=797p(384c)+9o 427ms
  r0:SDDSGGTT r1:DSXCXXSC r2:TTGSTGSG r3:SXCXCTTG r4:TTDTSCGD r5:CGSXSCXT r6:GSXCDGXC
#053 Lv05 T06 [combat] reply={"m":7} -> move 7 | tok=813p(384c)+5o 447ms
  r0:SDDTGDTT r1:DSCSTGSC r2:TTGSTTSG r3:SXCXCTTG r4:TTDTSCGD r5:CGSXSCXT r6:GSXCDGXC
#054 Lv05 T07 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=777p(384c)+9o 397ms
  r0:SDDTXXGD r1:DSCSGCTX r2:TTGSSTST r3:SXCXGTSS r4:TTDTSDDC r5:CGSXSGXT r6:GSXCDGXC
#055 Lv05 T08 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=835p(384c)+9o 608ms
  r0:SDCDXXGD r1:DSDTSCTX r2:TTCSCTST r3:SCGSCTSS r4:TTDTGDDC r5:CGSXGGXT r6:GSXCDGXC
#056 Lv05 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=797p(384c)+9o 522ms
  r0:SDCSCSGD r1:DSDDXTTX r2:TTCTCGST r3:SCGSCXSS r4:TTDTDCDC r5:CGSXGTXT r6:GSXCDTXC
#057 Lv05 T10 [combat] reply={"m":1} -> move 1 | tok=782p(384c)+5o 471ms
  r0:TDDXCSGD r1:SSDSXTTX r2:TTXTCGST r3:SCGSCXSS r4:TTDTDCDC r5:CGSXGTXT r6:GSXCDTXC
#058 Lv05 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=753p(384c)+9o 411ms
  r0:CSGXDXTD r1:TDXGCGGX r2:TTSTXGST r3:SCXGCXSS r4:TTGSSCDC r5:CGSXGTXT r6:GSXCDTXC
#059 Lv05 T12 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=800p(384c)+9o 422ms
  r0:CSGXTSCD r1:TDXCDSTX r2:TTSTGTST r3:SCXGCGSS r4:TTGSSCDC r5:CGSXGTXT r6:GSXCDTXC
#060 Lv05 T12 [power_draft] reply={"p":2} -> pick 2 | tok=692p(384c)+5o 480ms
#061 Lv06 T01 [combat] reply={"m":4} -> move 4 | tok=886p(384c)+5o 478ms
  r0:SXGSDDXS r1:DSSCCSCS r2:DXCDTGGC r3:CSDSSDGT r4:SXCXDDSD r5:TTGXDCTX r6:GTGGCSGX
#062 Lv06 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=849p(384c)+9o 400ms
  r0:SXGDXDXS r1:DSGSXSCS r2:DXSCDGGC r3:CDCTTDGT r4:SXCXDDSD r5:TTGXCCTX r6:GTGGCSGX
#063 Lv06 T03 [combat] reply={"m":1} -> move 1 | tok=910p(384c)+5o 390ms
  r0:SGSCXDXS r1:DXGDXSCS r2:DCGCDGGC r3:CDCTTDGT r4:SDCXDDSD r5:TTGXCCTX r6:GTGGCSGX
#064 Lv06 T04 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=877p(384c)+9o 526ms
  r0:SCSCXGXS r1:DXGDXGCS r2:CSGCGTGC r3:CGCTTDGT r4:SXCXDSSD r5:TTGXCCTX r6:GTGGCSGX
#065 Lv06 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=863p(384c)+9o 490ms
  r0:SCDSSDXS r1:DXTCXGCS r2:CSGDXGGC r3:CGCCGDGT r4:SXCXDSSD r5:TTGXCCTX r6:GTGGCSGX
#066 Lv06 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=899p(384c)+9o 398ms
  r0:SCXCXCXS r1:DCDCSDCS r2:CXTSXGGC r3:GSGCXGGT r4:SXCXGSSD r5:TTGXCCTX r6:GTGGCSGX
#067 Lv06 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=833p(384c)+9o 401ms
  r0:SCXGCCSS r1:DCDCCDXS r2:CXTSTSXC r3:GSGCTDCT r4:SXCXSGGD r5:TTGXCCTX r6:GTGGCSGX
#068 Lv06 T08 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=868p(384c)+9o 489ms
  r0:SCXTDSDS r1:DCDGCDGS r2:CXTSTSSC r3:GSGCTDCT r4:SXCXSGGD r5:TTGXCCTX r6:GTGGCSGX
#069 Lv06 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=808p(384c)+9o 396ms
  r0:SCXTDGTT r1:DCDGCSDS r2:CXTSTDGC r3:GSGCTDCT r4:SXCXSGGD r5:TTGXCCTX r6:GTGGCSGX
#070 Lv06 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=844p(384c)+9o 475ms
  r0:SCXTDCXG r1:DCDGCXTT r2:CXTSTXGC r3:GSGCTGCT r4:SXCXSGGD r5:TTGXCCTX r6:GTGGCSGX
#071 Lv06 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=802p(384c)+9o 405ms
  r0:STXTDSCG r1:DCDGCDTT r2:XTTSTCDC r3:GSGCTGCT r4:SXCXSGGD r5:TTGXCCTX r6:GTGGCSGX
#072 Lv06 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=815p(384c)+9o 487ms
  r0:SSDTDSCG r1:DDGSCDTT r2:XTXDSCDC r3:GCCGTGCT r4:SSXCSGGD r5:TTDXCCTX r6:GTCGCSGX
#073 Lv06 T13 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=835p(384c)+9o 412ms
  r0:DGGTDSCG r1:CTXGCDTT r2:XTXDSCDC r3:GCCGTGCT r4:SSXCSGGD r5:TTDXCCTX r6:GTCGCSGX
#074 Lv06 T14 [combat] reply={"m":1} -> move 1 | tok=852p(384c)+5o 394ms
  r0:DCCTDSCG r1:CGXGCDTT r2:XTXDSCDC r3:GCGGTGCT r4:SSCCSGGD r5:TTDXCCTX r6:GTCGCSGX
#075 Lv06 T15 [combat] reply={"m":8} -> move 8 | tok=868p(384c)+5o 399ms
  r0:CDDTDGCT r1:DGXGCSCG r2:XTXDSDTT r3:GCGGTGDT r4:SSCCSGGD r5:TTDXCCTX r6:GTCGCSGX
#076 Lv06 T16 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=807p(384c)+9o 510ms
  r0:GGSSTGCT r1:CCTTDSCG r2:XTXGCDTT r3:GCXDSGDT r4:SSGGTGGD r5:TTDXSCTX r6:GTCGCSGX
#077 Lv06 T17 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=850p(384c)+9o 485ms
  r0:TSSCSGCT r1:TTSDXDCG r2:XTXGCDTT r3:GCXDSGDT r4:SSGGTGGD r5:TTDXSCTX r6:GTCGCSGX
```

</details>
