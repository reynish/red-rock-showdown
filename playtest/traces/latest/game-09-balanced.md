# Game 09 · DEPUTY (Balanced) — DEFEAT @ LV 8

- **Agent:** `DEPUTY` (Balanced persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 8** (`defeat`, Level `8/15`, Stage `2`)
- **Final Hero:** LV `8` | HP `0/180` | SHD `0` | ATK `34` | Mult `1.6x`
- **Final Powers (2/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] DYNAMITE TOSS` (T2 dynamite, 11g)
- **Bounties Picked (6):** `bandolier_charge`, `bandolier_charge`, `iron_sights`, `bandolier_charge`, `bandolier_charge`, `iron_sights`
- **Combat Telemetry:** `111` swaps | `31` extra turns | `1389` dmg dealt | `435` dmg taken
- **LLM Usage & Timing:** `118` decisions (`0` fallbacks) | Prompt `100,165` tok (Cached `45,312` tok, `45.2%`) | Completion `870` tok | Total `101,035` tok | `59.73s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 5` — (3,4-3,5) 3X ~18dmg | Dealt 18 dmg |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `tmove 0 2` — (2,4-2,5) 3X ~18dmg | Dealt 18 dmg; Took 12 dmg |
| 3 | 1 | `combat` | 168/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 32/68hp | `move 5` — (3,0-3,1) 4C +TURN | +1 EXTRA TURN |
| 4 | 1 | `combat` | 168/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 32/68hp | `move 2` — (1,3-1,4) 3X ~18dmg | Dealt 18 dmg |
| 5 | 1 | `combat` | 168/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 14/68hp | `tmove 0 0` — (1,1-2,1) 3C | (1,1-2,1) 3C |
| 6 | 1 | `combat` | 168/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 14/68hp | `tmove 0 0` — (1,4-1,5) 3T | (1,4-1,5) 3T |
| 7 | 1 | `combat` | 168/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 14/68hp | `tmove 0 1` — (2,0-2,1) 3X ~18dmg | Dealt 14 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 8 | 1 | `bounty_draft` | 168/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 2 (HP 168->180) |
| 9 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 0` — (0,3-0,4) 3T | Took 11 dmg |
| 10 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 4` — (3,4-4,4) 3D+3S | Took 13 dmg |
| 11 | 2 | `combat` | 156/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 0` — (0,5-0,6) 3T | (0,5-0,6) 3T |
| 12 | 2 | `combat` | 156/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 5` — (4,5-5,5) 4D +TURN | +1 EXTRA TURN |
| 13 | 2 | `combat` | 156/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 87/87hp | `move 3` — (3,3-3,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; Took 27 dmg |
| 14 | 2 | `combat` | 129/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 49/87hp | `move 0` — (0,5-1,5) 3C | Took 11 dmg |
| 15 | 2 | `combat` | 118/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 49/87hp | `move 0` — (0,5-1,5) 3T | (0,5-1,5) 3T |
| 16 | 2 | `combat` | 118/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 49/87hp | `move 0` — (0,5-1,5) 3D | (0,5-1,5) 3D |
| 17 | 2 | `combat` | 118/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 49/87hp | `move 2` — (2,3-2,4) 4S +TURN | +1 EXTRA TURN |
| 18 | 2 | `combat` | 118/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 49/87hp | `move 5` — (3,1-4,1) 4D +TURN | +1 EXTRA TURN |
| 19 | 2 | `combat` | 118/180hp 20atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 49/87hp | `tmove 0 4` — (5,2-5,3) 3X ~20dmg | Dealt 20 dmg; Took 11 dmg |
| 20 | 2 | `combat` | 107/180hp 20atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 29/87hp | `tmove 0 11` — (5,2-5,3) 3D+3S | Cast SNAP SHOT; Dealt 29 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 21 | 2 | `bounty_draft` | 107/180hp 20atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 3 (HP 107->152) |
| 22 | 3 | `combat` | 152/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 11` — (3,0-3,1) 4X ~32dmg +TURN | Dealt 32 dmg; +1 EXTRA TURN |
| 23 | 3 | `combat` | 152/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 45/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 16` — (5,3-5,4) 4X ~32dmg +TURN | Dealt 32 dmg; +1 EXTRA TURN |
| 24 | 3 | `combat` | 152/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 13/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 8` — (3,4-4,4) 3S | Took 11 dmg |
| 25 | 3 | `combat` | 141/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 13/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 2` — (2,5-3,5) 3X ~22dmg | Dealt 13 dmg; KO'd DUST DRIFTER |
| 26 | 3 | `combat` | 141/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (0,1-0,2) 3X ~22dmg | Dealt 22 dmg |
| 27 | 3 | `combat` | 141/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 55/77hp | `tmove 1 1` — (2,5-2,6) 3S | (2,5-2,6) 3S |
| 28 | 3 | `combat` | 141/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 55/77hp | `tmove 1 1` — (2,3-2,4) 3D | Took 11 dmg |
| 29 | 3 | `combat` | 130/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 55/77hp | `tmove 1 1` — (1,6-1,7) 4C +TURN | +1 EXTRA TURN |
| 30 | 3 | `combat` | 130/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 55/77hp | `tmove 1 0` — (1,5-1,6) 3S | (1,5-1,6) 3S |
| 31 | 3 | `combat` | 130/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 55/77hp | `tmove 1 1` — (2,6-3,6) 3S | (2,6-3,6) 3S |
| 32 | 3 | `combat` | 130/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 55/77hp | `tmove 1 0` — (0,5-1,5) 3S | Took 11 dmg |
| 33 | 3 | `combat` | 119/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 55/77hp | `tmove 1 4` — (1,6-2,6) 3D | Took 13 dmg |
| 34 | 3 | `combat` | 106/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 55/77hp | `tmove 1 5` — (3,3-3,4) 3T | (3,3-3,4) 3T |
| 35 | 3 | `combat` | 106/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 55/77hp | `move 6` — (3,1-3,2) 3S | Took 11 dmg |
| 36 | 3 | `combat` | 95/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 55/77hp | `move 0` — (0,3-0,4) 3X ~22dmg | Dealt 22 dmg |
| 37 | 3 | `combat` | 95/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 33/77hp | `move 9` — (2,3-2,4) 3G+3C +3gold | (2,3-2,4) 3G+3C +3gold |
| 38 | 3 | `combat` | 95/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 33/77hp | `tmove 1 0` — (0,3-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 33 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 39 | 3 | `bounty_draft` | 95/180hp 22atk · [0]SNAP SHOT(T1 5/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 4 (HP 95->131) |
| 40 | 4 | `combat` | 131/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `move 11` — (4,3-5,3) 4C +TURN | Dealt 31 dmg; +1 EXTRA TURN |
| 41 | 4 | `combat` | 131/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 67/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 6` — (4,3-5,3) 4G +TURN +4gold | Dealt 31 dmg; +1 EXTRA TURN |
| 42 | 4 | `combat` | 131/180hp 26atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 36/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 7` — (3,6-4,6) 4C +TURN | +1 EXTRA TURN |
| 43 | 4 | `combat` | 131/180hp 26atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 36/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 5` — (4,2-4,3) 4T +TURN | +1 EXTRA TURN |
| 44 | 4 | `combat` | 131/180hp 26atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 36/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 10` — (4,5-5,5) 4S +TURN | +1 EXTRA TURN |
| 45 | 4 | `combat` | 131/180hp 26atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 36/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 12` — (5,1-6,1) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 36 dmg; KO'd CATTLE RUSTLER; +1 EXTRA TURN |
| 46 | 4 | `combat` | 131/180hp 26atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 81/81hp | `move 5` — (2,4-2,5) 3G +3gold | Took 11 dmg |
| 47 | 4 | `combat` | 120/180hp 26atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 81/81hp | `move 5` — (2,5-2,6) 3S | Dealt 42 dmg; +1 EXTRA TURN |
| 48 | 4 | `combat` | 120/180hp 26atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 39/81hp | `move 10` — (5,2-6,2) 3G+3S FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 39 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 49 | 4 | `bounty_draft` | 120/180hp 26atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 5 (HP 120->165) |
| 50 | 5 | `combat` | 165/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 0` — (1,1-1,2) 3D+3S | (1,1-1,2) 3D+3S |
| 51 | 5 | `combat` | 165/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 11` — (6,0-6,1) 3D | (6,0-6,1) 3D |
| 52 | 5 | `combat` | 165/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 0` — [target 1] (0,4-1,4) 3C | Targeted [1] CATTLE RUSTLER; (0,4-1,4) 3C |
| 53 | 5 | `combat` | 165/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 103/103hp | `tmove 1 1` — (0,5-1,5) 3X ~28dmg | Dealt 28 dmg; Took 17 dmg |
| 54 | 5 | `combat` | 148/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 75/103hp | `tmove 1 3` — (2,3-2,4) 4T +TURN | +1 EXTRA TURN |
| 55 | 5 | `combat` | 148/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 75/103hp | `tmove 1 0` — (0,4-0,5) 3S | (0,4-0,5) 3S |
| 56 | 5 | `combat` | 148/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 75/103hp | `tmove 1 4` — (5,1-5,2) 3X ~28dmg | Dealt 28 dmg |
| 57 | 5 | `combat` | 148/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 47/103hp | `tmove 1 0` — (2,4-2,5) 3C | (2,4-2,5) 3C |
| 58 | 5 | `combat` | 148/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 47/103hp | `tmove 1 3` — (2,1-3,1) 3X ~28dmg | Dealt 28 dmg |
| 59 | 5 | `combat` | 148/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 19/103hp | `tmove 1 5` — (3,2-3,3) 3S | Dealt 19 dmg; KO'd CATTLE RUSTLER |
| 60 | 5 | `combat` | 148/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 3` — (3,2-4,2) 3X ~28dmg | Dealt 28 dmg |
| 61 | 5 | `combat` | 148/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 113/141hp | `move 0` — (1,0-1,1) 3T | Took 18 dmg |
| 62 | 5 | `combat` | 130/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 113/141hp | `move 1` — (1,1-2,1) 3S | (1,1-2,1) 3S |
| 63 | 5 | `combat` | 130/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 113/141hp | `move 2` — (1,2-1,3) 4D +TURN | +1 EXTRA TURN |
| 64 | 5 | `combat` | 130/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 113/141hp | `tmove 0 0` — (1,2-2,2) 3T | (1,2-2,2) 3T |
| 65 | 5 | `combat` | 130/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 113/141hp | `move 0` — (0,3-1,3) 3X ~28dmg | Dealt 28 dmg; Took 15 dmg |
| 66 | 5 | `combat` | 115/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 85/141hp | `tmove 0 5` — (2,6-2,7) 3D | Took 18 dmg |
| 67 | 5 | `combat` | 97/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 85/141hp | `move 4` — (2,3-3,3) 3S | (2,3-3,3) 3S |
| 68 | 5 | `combat` | 97/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 85/141hp | `tmove 0 0` — (0,2-0,3) 3D | (0,2-0,3) 3D |
| 69 | 5 | `combat` | 97/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 85/141hp | `move 1` — (1,4-1,5) 3C | (1,4-1,5) 3C |
| 70 | 5 | `combat` | 97/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 85/141hp | `move 4` — (3,5-4,5) 3X ~28dmg | Dealt 28 dmg |
| 71 | 5 | `combat` | 97/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 57/141hp | `tmove 0 8` — (6,5-6,6) 3S | (6,5-6,6) 3S |
| 72 | 5 | `combat` | 97/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 57/141hp | `move 3` — (2,4-3,4) 3S | (2,4-3,4) 3S |
| 73 | 5 | `combat` | 97/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 57/141hp | `tmove 0 1` — (0,4-1,4) 4X ~41dmg +TURN | Dealt 41 dmg; +1 EXTRA TURN |
| 74 | 5 | `combat` | 97/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 16/141hp | `tmove 0 0` — (1,1-1,2) 3C | (1,1-1,2) 3C |
| 75 | 5 | `combat` | 97/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 16/141hp | `tmove 0 4` — (4,4-5,4) 3X ~28dmg | Dealt 16 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 76 | 5 | `power_draft` | 97/180hp 28atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Drafted DYNAMITE TOSS (T2 dynamite) | Drafted DYNAMITE TOSS (T2 dynamite); Started Lv 6 (HP 97->133) |
| 77 | 6 | `combat` | 133/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 4` — (1,2-2,2) 5D +TURN +5dynamite | +1 EXTRA TURN |
| 78 | 6 | `combat` | 133/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 5/11) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 1 9` — [target 1] (4,4-5,4) 3X ~28dmg | Targeted [1] DUST DRIFTER; Dealt 28 dmg; Took 14 dmg |
| 79 | 6 | `combat` | 119/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 5/11) | [0]DUST OUTLAW 113/113hp (0/9) · [1]*DUST DRIFTER 62/90hp | `tmove 1 5` — (3,3-3,4) 3G+3S +3gold | Cast SNAP SHOT; Dealt 62 dmg; KO'd DUST DRIFTER; Took 15 dmg |
| 80 | 6 | `combat` | 104/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 5/11) | [0]*DUST OUTLAW 113/113hp (0/9) | `tmove 0 3` — (1,0-2,0) 3D +3dynamite | (1,0-2,0) 3D +3dynamite |
| 81 | 6 | `combat` | 104/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 8/11) | [0]*DUST OUTLAW 113/113hp (3/9) | `move 0` — (0,2-1,2) 3T | (0,2-1,2) 3T |
| 82 | 6 | `combat` | 104/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 8/11) | [0]*DUST OUTLAW 113/113hp (3/9) | `move 7` — (5,6-5,7) 3G +3gold | (5,6-5,7) 3G +3gold |
| 83 | 6 | `combat` | 104/180hp 28atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 8/11) | [0]*DUST OUTLAW 113/113hp (3/9) | `tmove 0 2` — (2,3-3,3) 3D FIRE:DYNAMITE_TOSS | Cast DYNAMITE TOSS; Dealt 79 dmg |
| 84 | 6 | `combat` | 104/180hp 28atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DUST OUTLAW 34/113hp (3/9) | `tmove 0 0` — (0,3-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 34 dmg; KO'd DUST OUTLAW; Cleared Lv 6 -> bounty_draft |
| 85 | 6 | `bounty_draft` | 104/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 7 (HP 104->149) |
| 86 | 7 | `combat` | 149/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 4` — (1,6-2,6) 5X ~57dmg +TURN | Dealt 57 dmg; +1 EXTRA TURN |
| 87 | 7 | `combat` | 149/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*RATTLER BANDIT 71/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 6` — (2,3-2,4) 3X ~30dmg | Dealt 30 dmg; +1 EXTRA TURN |
| 88 | 7 | `combat` | 149/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 4/11) | [0]*RATTLER BANDIT 41/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 7` — (2,5-2,6) 5C +TURN | +1 EXTRA TURN |
| 89 | 7 | `combat` | 149/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 4/11) | [0]*RATTLER BANDIT 41/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 1` — (2,7-3,7) 3X ~30dmg | Dealt 30 dmg |
| 90 | 7 | `combat` | 149/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 4/11) | [0]*RATTLER BANDIT 11/128hp (6/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 0` — (0,2-0,3) 3C | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 91 | 7 | `combat` | 131/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 4/11) | [0]*RATTLER BANDIT 11/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `move 8` — (2,5-2,6) 5T +TURN | +1 EXTRA TURN |
| 92 | 7 | `combat` | 131/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 4/11) | [0]*RATTLER BANDIT 11/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 1` — (2,3-2,4) 3G +3gold | (2,3-2,4) 3G +3gold |
| 93 | 7 | `combat` | 131/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 4/11) | [0]*RATTLER BANDIT 11/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 0` — (2,4-3,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 11 dmg; KO'd RATTLER BANDIT |
| 94 | 7 | `combat` | 131/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 4/11) | [1]*DUST OUTLAW 118/118hp (3/9) | `tmove 1 3` — (3,5-3,6) 3X ~30dmg | Dealt 30 dmg; Took 15 dmg |
| 95 | 7 | `combat` | 116/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 4/11) | [1]*DUST OUTLAW 88/118hp (7/9) | `tmove 1 7` — (3,4-4,4) 3D +3dynamite | (3,4-4,4) 3D +3dynamite |
| 96 | 7 | `combat` | 116/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 7/11) | [1]*DUST OUTLAW 88/118hp (7/9) | `tmove 1 5` — (2,5-3,5) 4C +TURN | +1 EXTRA TURN |
| 97 | 7 | `combat` | 116/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 7/11) | [1]*DUST OUTLAW 88/118hp (7/9) | `move 6` — (2,3-3,3) 4T +TURN | +1 EXTRA TURN |
| 98 | 7 | `combat` | 116/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 7/11) | [1]*DUST OUTLAW 88/118hp (7/9) | `tmove 1 9` — (2,6-2,7) 5G +TURN +5gold | +1 EXTRA TURN |
| 99 | 7 | `combat` | 116/180hp 30atk · [0]SNAP SHOT(T1 5/6), [1]DYNAMITE TOSS(T2 7/11) | [1]*DUST OUTLAW 88/118hp (7/9) | `tmove 1 1` — (1,1-2,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 88 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 100 | 7 | `bounty_draft` | 116/180hp 30atk · [0]SNAP SHOT(T1 2/6), [1]DYNAMITE TOSS(T2 7/11) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 8 (HP 116->152) |
| 101 | 8 | `combat` | 152/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 4` — (2,1-3,1) 3D +3dynamite | Took 17 dmg |
| 102 | 8 | `combat` | 135/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 5` — (2,3-3,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 103 | 8 | `combat` | 135/180hp 34atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 5` — (2,0-2,1) 5S +TURN | +1 EXTRA TURN |
| 104 | 8 | `combat` | 135/180hp 34atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 5` — (2,3-3,3) 4T +TURN | +1 EXTRA TURN |
| 105 | 8 | `combat` | 135/180hp 34atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 4` — (3,4-3,5) 4S +TURN | +1 EXTRA TURN |
| 106 | 8 | `combat` | 135/180hp 34atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 14` — (5,5-5,6) 5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 90 dmg; +1 EXTRA TURN |
| 107 | 8 | `combat` | 135/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 50/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 3` — (5,4-5,5) 3X ~34dmg+3S | Dealt 34 dmg; Took 17 dmg |
| 108 | 8 | `combat` | 118/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 16/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (0,0-0,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 16 dmg; KO'd DYNAMITE KID |
| 109 | 8 | `combat` | 118/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [1]*DUST OUTLAW 124/124hp (3/9) | `move 5` — (4,4-4,5) 3D +3dynamite | Took 37 dmg |
| 110 | 8 | `combat` | 81/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 6/11) | [1]*DUST OUTLAW 124/124hp (6/9) | `tmove 1 0` — (1,2-1,3) 3T | (1,2-1,3) 3T |
| 111 | 8 | `combat` | 81/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 6/11) | [1]*DUST OUTLAW 124/124hp (6/9) | `tmove 1 0` — (1,3-1,4) 3X ~34dmg+3C | Dealt 34 dmg; Took 16 dmg |
| 112 | 8 | `combat` | 65/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 6/11) | [1]*DUST OUTLAW 90/124hp (6/9) | `tmove 1 0` — (0,3-1,3) 3S | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 113 | 8 | `combat` | 45/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 6/11) | [1]*DUST OUTLAW 90/124hp (0/9) | `tmove 1 0` — (0,6-0,7) 3T | (0,6-0,7) 3T |
| 114 | 8 | `combat` | 45/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 6/11) | [1]*DUST OUTLAW 90/124hp (0/9) | `tmove 1 0` — (1,7-2,7) 3S | (1,7-2,7) 3S |
| 115 | 8 | `combat` | 45/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 6/11) | [1]*DUST OUTLAW 90/124hp (3/9) | `tmove 1 0` — (3,3-3,4) 3C | Took 16 dmg |
| 116 | 8 | `combat` | 29/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 6/11) | [1]*DUST OUTLAW 90/124hp (6/9) | `move 4` — (3,7-4,7) 3T | Took 16 dmg |
| 117 | 8 | `combat` | 13/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 9/11) | [1]*DUST OUTLAW 90/124hp (6/9) | `tmove 1 1` — (0,5-1,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 118 | 8 | `combat` | 13/180hp 34atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 9/11) | [1]*DUST OUTLAW 90/124hp (6/9) | `move 1` — (0,5-1,5) 3X ~34dmg | Dealt 34 dmg; Took 13 dmg; Defeated on Lv 8 |

<details>
<summary>Board States & Raw JSON Replies by Turn (118 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":5} -> move 5 | tok=816p(384c)+5o 484ms
  r0:XCDCTSSX r1:GDXXCCGX r2:TTXTCXGT r3:CCGGXDTC r4:XGSGSXXS r5:SCTXGDCD r6:TSCSCSXD
#002 Lv01 T02 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=780p(384c)+9o 506ms
  r0:DGDCTSSX r1:XCDXCTGX r2:GDXXCXGT r3:CCGGDSTC r4:XGSGSCXS r5:SCTXGDCD r6:TSCSCSXD
#003 Lv01 T03 [combat] reply={"m":5} -> move 5 | tok=855p(384c)+5o 495ms
  r0:DCXCTCSX r1:XDGSXTGX r2:GCDXSSGT r3:CDDXDSTC r4:XCSGSCXS r5:SCTXGDCD r6:TSCSCSXD
#004 Lv01 T04 [combat] reply={"m":2} -> move 2 | tok=855p(384c)+5o 571ms
  r0:DCXCTCSX r1:XDGSXTGX r2:GDDXSSGT r3:DGDXDSTC r4:XCSGSCXS r5:SDTXGDCD r6:TSCSCSXD
#005 Lv01 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=768p(384c)+9o 403ms
  r0:XCGXDTSX r1:SCSGTCGX r2:DTSDSTGT r3:XCXCDSTC r4:XCSGSCXS r5:SDTXGDCD r6:TSCSCSXD
#006 Lv01 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=738p(384c)+9o 498ms
  r0:XCDXDTSX r1:SCCGTCGX r2:DTTDSTGT r3:XCGCDSTC r4:XTXGSCXS r5:SDTXGDCD r6:TSCSCSXD
#007 Lv01 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=776p(384c)+9o 398ms
  r0:XTDXDGSX r1:SDCGCDGX r2:DXTDSSGT r3:XTGCDSTC r4:XTXGSCXS r5:SDTXGDCD r6:TSCSCSXD
#008 Lv01 T07 [bounty_draft] reply={"p":1} -> pick 1 | tok=664p(384c)+5o 513ms
#009 Lv02 T01 [combat] reply={"m":0} -> move 0 | tok=802p(384c)+5o 466ms
  r0:CXXTGSTC r1:TTDSTTDC r2:GGTXTTSX r3:DGSSCDCG r4:XTDDXXCT r5:GSGGXCDD r6:XTSDCGDC
#010 Lv02 T02 [combat] reply={"m":4} -> move 4 | tok=819p(384c)+5o 498ms
  r0:CXXGDSTC r1:TTDSGTDC r2:GGTXDTSX r3:DGSSDDCG r4:XTDDSXCT r5:GSGGCCDD r6:XTSDCGDC
#011 Lv02 T03 [combat] reply={"m":0} -> move 0 | tok=788p(384c)+5o 486ms
  r0:CXDDCSTC r1:CXXCGTDC r2:TTGDDTSX r3:DGDCGDCG r4:XTTXDXCT r5:GSGGCCDD r6:XTSDCGDC
#012 Lv02 T04 [combat] reply={"m":5} -> move 5 | tok=836p(384c)+5o 505ms
  r0:CXDTGXCC r1:CXXDGXSC r2:TTGCCTDX r3:DGDCGXSG r4:XTTXGDCT r5:GSGGDXDD r6:XTSDCGDC
#013 Lv02 T05 [combat] reply={"m":3} -> move 3 | tok=815p(384c)+5o 509ms
  r0:CXTSXDGD r1:CXDTSXCC r2:TTXDGXSC r3:DGGCGTDX r4:XTDCCXSG r5:GSTXGXCT r6:XTSDCGDC
#014 Lv02 T06 [combat] reply={"m":0} -> move 0 | tok=769p(384c)+5o 494ms
  r0:CDXGXCGD r1:CCTSSTCC r2:TGDTGDSC r3:DTXDCDDX r4:CCDCCTSG r5:GSSXGXCT r6:XGSDCGDC
#015 Lv02 T07 [combat] reply={"m":0} -> move 0 | tok=769p(384c)+5o 479ms
  r0:CDXGXGTT r1:CCTSSTGD r2:TGDTGDSC r3:DTXDCDDX r4:CCDCCTSG r5:GSSXGXCT r6:XGSDCGDC
#016 Lv02 T08 [combat] reply={"m":0} -> move 0 | tok=808p(384c)+5o 477ms
  r0:CDGSTDSG r1:CCXGXGGD r2:TGTSSDSC r3:DTDTGDDX r4:CDXDCTSG r5:GSSXGXCT r6:XGSDCGDC
#017 Lv02 T09 [combat] reply={"m":2} -> move 2 | tok=779p(384c)+5o 532ms
  r0:CXDSTSSG r1:CDGSXCGD r2:TCXGSDSC r3:DGDSGGDX r4:CDXDCTSG r5:GSSXGXCT r6:XGSDCGDC
#018 Lv02 T10 [combat] reply={"m":5} -> move 5 | tok=833p(384c)+5o 486ms
  r0:CXDGTSSG r1:CDGGXCGD r2:TCXCGDSC r3:DGDDGGDX r4:CDXDCTSG r5:GSSXGXCT r6:XGSDCGDC
#019 Lv02 T11 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=767p(384c)+9o 478ms
  r0:GDGDCSSG r1:DXSXTCGD r2:GDDCXDSC r3:TCXCGGDX r4:CGXDCTSG r5:GSSXGXCT r6:XGSDCGDC
#020 Lv02 T12 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=889p(384c)+9o 520ms
  r0:GDGDCSSG r1:DXDTTCGD r2:GDTCXDSC r3:TCGCGGDX r4:CGSDCTSG r5:GSDSGXCT r6:XGSDCGDC
#021 Lv02 T12 [bounty_draft] reply={"p":1} -> pick 1 | tok=664p(384c)+5o 471ms
#022 Lv03 T01 [combat] reply={"m":11} -> move 11 | tok=1051p(384c)+5o 509ms
  r0:XCCTDTSC r1:TXDCXDCT r2:GXDXDDGD r3:XCSDXCDS r4:DXSSXXDS r5:CDGXGTGX r6:STSGXTGG
#023 Lv03 T02 [combat] reply={"t":0,"m":16} -> tmove 0 16 | tok=1028p(384c)+9o 501ms
  r0:XGCTDTSC r1:TGDCXDCT r2:GSDXDDGD r3:CXSDXCDS r4:DCSSXXDS r5:CDGXGTGX r6:STSGXTGG
#024 Lv03 T03 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=883p(384c)+9o 521ms
  r0:XGCTDTSC r1:TGDCGDCT r2:GSDXXDGD r3:CXSDSCDS r4:DCSSDXDS r5:CDGGXTGX r6:STSGDTGG
#025 Lv03 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=848p(384c)+9o 460ms
  r0:XGCSCDCC r1:TGSDGGST r2:GSCXXCCD r3:CXDTSXGS r4:DCDCSDCS r5:CDSXCGGX r6:STSGDDGG
#026 Lv03 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=789p(384c)+9o 502ms
  r0:TXGXXSCC r1:XDCSCDST r2:TTSDGGCD r3:GSCTSCGS r4:CXDCSDCS r5:CCSXCGGX r6:STSGDDGG
#027 Lv03 T06 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=759p(384c)+9o 527ms
  r0:TGGDDSGC r1:XDCSCSCC r2:TTSDGDST r3:GSCTSGCD r4:CXDCSCGS r5:CCSXCDCS r6:STSGDDGX
#028 Lv03 T07 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=775p(384c)+9o 482ms
  r0:TGGDDSGC r1:XDCSCTCC r2:TTSDTDDT r3:GSCTSSCD r4:CXDCSCGS r5:CCSXCDCS r6:STSGDDGX
#029 Lv03 T08 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=807p(384c)+9o 476ms
  r0:TGCCDXCC r1:XDCGGSXC r2:TTSTCTCT r3:GSCTSSCD r4:CXDCSGDS r5:CCSXCDCS r6:STSGDDCX
#030 Lv03 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=777p(384c)+9o 485ms
  r0:TGCCDXSC r1:XDCGGSDX r2:TTSTCTST r3:GSCTSSXD r4:CXDCSGDS r5:CCSXCDCS r6:STSGDDCX
#031 Lv03 T10 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=745p(384c)+9o 496ms
  r0:CGGXSXCC r1:TGDSDDSX r2:XDTGGTST r3:GSXTSSXD r4:CXDCSGDS r5:CCSXCDCS r6:STSGDDCX
#032 Lv03 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=714p(384c)+9o 497ms
  r0:CCTGXSDC r1:TGDSSXCX r2:XDTGDDST r3:GSXTGTXD r4:CXDCSGDS r5:CCSXCDCS r6:STSGDDCX
#033 Lv03 T12 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=815p(384c)+9o 534ms
  r0:CCTCTGSC r1:TGDGGDDC r2:XDTGDDST r3:GSXTGTXD r4:CXDCSGDS r5:CCSXCDCS r6:STSGDDCX
#034 Lv03 T13 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=802p(384c)+9o 575ms
  r0:CCTCSCTC r1:TGDGTTSC r2:XDTGTDST r3:GSXTSTXD r4:CXDCSGDS r5:CCSXCDCS r6:STSGDDCX
#035 Lv03 T14 [combat] reply={"m":6} -> move 6 | tok=809p(384c)+5o 483ms
  r0:CCTCGSDC r1:TGDGCCSC r2:XDTGGDST r3:GSXSSTXD r4:CXDCSGDS r5:CCSXCDCS r6:STSGDDCX
#036 Lv03 T15 [combat] reply={"m":0} -> move 0 | tok=848p(384c)+5o 520ms
  r0:CXXDXSDC r1:TDTCGCSC r2:DSDGCDST r3:GCTGGTXD r4:CGDCSGDS r5:CCSXCDCS r6:STSGDDCX
#037 Lv03 T16 [combat] reply={"m":9} -> move 9 | tok=907p(384c)+5o 524ms
  r0:CCSCSTCS r1:TDTCGCSC r2:DSDGCDCT r3:GCTGGTXD r4:CGDCSGDS r5:CCSXCDCS r6:STSGDDCX
#038 Lv03 T17 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=824p(384c)+9o 444ms
  r0:CCDGTTCS r1:CGSCSCSC r2:TXTGDDCT r3:GCTGSTXD r4:GDDCSGDS r5:CSSXCDCS r6:STSGDDCX
#039 Lv03 T17 [bounty_draft] reply={"p":1} -> pick 1 | tok=656p(384c)+5o 508ms
#040 Lv04 T01 [combat] reply={"m":11} -> move 11 | tok=905p(384c)+5o 495ms
  r0:STGSDCGD r1:DTTGXCDG r2:CSGTCTST r3:CSGSGXCC r4:GCCGCGTC r5:DDTCSXSD r6:XGTSXXTD
#041 Lv04 T02 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=862p(384c)+9o 501ms
  r0:SCDTDCGD r1:DTGSDCDG r2:CTTGXTST r3:CSGTCXCC r4:GSGSGGTC r5:DDTGSXSD r6:XGTSXXTD
#042 Lv04 T03 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=879p(384c)+9o 595ms
  r0:SCGXGXGD r1:DTDTDCDG r2:CTGSDDST r3:CSTGXSCC r4:GSGTCCTC r5:DDTSSCSD r6:XGTSXTTD
#043 Lv04 T04 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=850p(384c)+9o 451ms
  r0:SCGXSTSC r1:DTDTGXGD r2:CTGSDCDG r3:CSTGDDST r4:GSGTXSTC r5:DDTSSCSD r6:XGTSXTTD
#044 Lv04 T05 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=975p(384c)+9o 447ms
  r0:SSTXSTSC r1:SCTTGXGD r2:DTDSDCDG r3:CTDGDDST r4:CSSGXSTC r5:GSGSSCSD r6:XGGSXTTD
#045 Lv04 T06 [combat] reply={"t":0,"m":12} -> tmove 0 12 | tok=973p(384c)+9o 508ms
  r0:SSTSTXDC r1:SCTXSTSD r2:DTDTGXGG r3:CTDSDCDT r4:CSSGDDSC r5:GSGGXCTD r6:XGGSXTTD
#046 Lv04 T07 [combat] reply={"m":5} -> move 5 | tok=917p(384c)+5o 488ms
  r0:DDGGTXDC r1:SSTSSTSD r2:SCTXGXGG r3:DTDTDCDT r4:CTDSDDSC r5:CSSGXCTD r6:XSGSXTTD
#047 Lv04 T08 [combat] reply={"m":5} -> move 5 | tok=926p(384c)+5o 518ms
  r0:DDGDDXCX r1:SSTGTTDC r2:SCTSSTSD r3:DTDTDCDT r4:CTDSDDSC r5:CSSGXCTD r6:XSGSXTTD
#048 Lv04 T09 [combat] reply={"m":10} -> move 10 | tok=876p(384c)+5o 461ms
  r0:DDGTCGDX r1:SSTDXSCC r2:SCTGCXDD r3:DTDTCCDT r4:CTDSXDSC r5:CSSGGCTD r6:XSGSCTTD
#049 Lv04 T09 [bounty_draft] reply={"p":2} -> pick 2 | tok=661p(384c)+5o 438ms
#050 Lv05 T01 [combat] reply={"m":0} -> move 0 | tok=834p(384c)+5o 462ms
  r0:SXXDTTDS r1:TSDSSGGS r2:DDCTDDGD r3:CDGGCDXG r4:SGSXXTSD r5:GXTSGGSC r6:DTDDTGGX
#051 Lv05 T02 [combat] reply={"m":11} -> move 11 | tok=888p(384c)+5o 504ms
  r0:SSDTGDDS r1:TDXDTTDS r2:DDCTTGGD r3:CXGGDDGG r4:SGSXCDXD r5:GXTSXTSC r6:DTDDTGSX
#052 Lv05 T03 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=820p(384c)+9o 509ms
  r0:TXDSGCCS r1:SDDTCTDS r2:TSXGTGGD r3:CDCSDDGG r4:SXGGCDXD r5:GGSXXTSC r6:TXTSTGSX
#053 Lv05 T04 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=784p(384c)+9o 481ms
  r0:TDSSXCXS r1:SXDGTXSS r2:TSXSDGDD r3:CDCSTSCG r4:SXGGCDXD r5:GGSXXTSC r6:TXTSTGSX
#054 Lv05 T05 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=842p(384c)+9o 506ms
  r0:TDSCTTSS r1:SXDTTCSS r2:TSXTDGDD r3:CDCGTSCG r4:SXGGCDXD r5:GGSXXTSC r6:TXTSTGSX
#055 Lv05 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=768p(384c)+9o 577ms
  r0:TDSCSTSS r1:SXDTTCSS r2:TSXDSGDD r3:CDCGCSCG r4:SXGGCDXD r5:GGSXXTSC r6:TXTSTGSX
#056 Lv05 T07 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=777p(384c)+9o 504ms
  r0:TXDTTDTS r1:SDSCTCSS r2:TXDTSGDD r3:CSXDCSCG r4:SDCGCDXD r5:GXSXXTSC r6:TXTSTGSX
#057 Lv05 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=774p(384c)+9o 492ms
  r0:TXSCGCTS r1:SDDXTCSS r2:TXSTCGDD r3:CSDDSSCG r4:SDXDCDXD r5:GSCGCTSC r6:TXTSTGSX
#058 Lv05 T09 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=817p(384c)+9o 495ms
  r0:TXDGCGDS r1:SXSCGXTS r2:TDDXGCDD r3:CXSTSSCG r4:SSXDCDXD r5:GSCGCTSC r6:TXTSTGSX
#059 Lv05 T10 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=804p(384c)+9o 419ms
  r0:TXDTCXDS r1:SCSCCXTS r2:TCDXGCDD r3:CDSTSSCG r4:SSXDCDXD r5:GSCGCTSC r6:TXTSTGSX
#060 Lv05 T11 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=795p(384c)+9o 558ms
  r0:TXDCXCTS r1:SCSTSTDS r2:TCDCSCTD r3:CDTXXSDG r4:SSXDGDXD r5:GSCGCTSC r6:TXTSTGSX
#061 Lv05 T12 [combat] reply={"m":0} -> move 0 | tok=774p(384c)+5o 411ms
  r0:TXXCDCTS r1:STDCXTDS r2:TGSTSCTD r3:DXDCSSDG r4:SSTDGDXD r5:GSCGCTSC r6:TXTSTGSX
#062 Lv05 T13 [combat] reply={"m":1} -> move 1 | tok=789p(384c)+5o 495ms
  r0:SCGCDCTS r1:GSDCXTDS r2:SXSTSCTD r3:TXDCSSDG r4:SSTDGDXD r5:GSCGCTSC r6:TXTSTGSX
#063 Lv05 T14 [combat] reply={"m":2} -> move 2 | tok=808p(384c)+5o 494ms
  r0:STDXDCTS r1:SCGDXTDS r2:GXDGSCTD r3:TXDTSSDG r4:SSTDGDXD r5:GSCGCTSC r6:TXTSTGSX
#064 Lv05 T15 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=810p(384c)+9o 505ms
  r0:STSXDCTS r1:SCTGXTDS r2:GXGGSCTD r3:TXTTSSDG r4:SSTDGDXD r5:GSCGCTSC r6:TXTSTGSX
#065 Lv05 T16 [combat] reply={"m":0} -> move 0 | tok=784p(384c)+5o 477ms
  r0:DGCXDCTS r1:STXGXTDS r2:SCGGSCTD r3:GXXTSSDG r4:TXCDGDXD r5:GSCGCTSC r6:TXTSTGSX
#066 Lv05 T17 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=820p(384c)+9o 418ms
  r0:DXDXCXCS r1:SXTSDCDS r2:SGCGSCTD r3:GDXTSSDG r4:TTCDGDXD r5:GCCGCTSC r6:TSTSTGSX
#067 Lv05 T18 [combat] reply={"m":4} -> move 4 | tok=876p(384c)+5o 486ms
  r0:DGDSCXCS r1:SGDXDCSS r2:SXTSSCTT r3:GGCGSSCG r4:TDXTGDXD r5:GTCDGTSC r6:TSTSTGSX
#068 Lv05 T19 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=769p(384c)+9o 520ms
  r0:TTCDGXCS r1:DGDSCXSS r2:SGDXDCTT r3:SXTGSCCG r4:GGCTGDXD r5:TDXDGTSC r6:GSCSTGSX
#069 Lv05 T20 [combat] reply={"m":1} -> move 1 | tok=772p(384c)+5o 473ms
  r0:XCGCGXCS r1:DGTSCXSS r2:SGDXDCTT r3:SXDGSCCG r4:GGCTGDXD r5:TDXDGTSC r6:GSCSTGSX
#070 Lv05 T21 [combat] reply={"m":4} -> move 4 | tok=834p(384c)+5o 492ms
  r0:XCGCTSDT r1:DGTSSCCS r2:SGDXDGTT r3:SXDGGXCG r4:GGCTXDXD r5:TDXDDTSC r6:GSCSSTSX
#071 Lv05 T22 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=825p(384c)+9o 506ms
  r0:XGCCXGTT r1:DDTSTSDS r2:SCDXSCCT r3:SXDGDGTG r4:GGCTGDCD r5:TDXDDTSC r6:GSCSSTSX
#072 Lv05 T23 [combat] reply={"m":3} -> move 3 | tok=827p(384c)+5o 493ms
  r0:XGCDDCGG r1:DDTCXGDS r2:SCDSTSCT r3:SXDXSCTG r4:GGCGDGCD r5:TDXTGDSC r6:GSCDDTTX
#073 Lv05 T24 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=790p(384c)+9o 494ms
  r0:DCCXDXXS r1:XGCSXTDS r2:SCTSGSGT r3:SXDCXDTG r4:GGCXTSCD r5:TDXGDGSC r6:GSCTGTTX
#074 Lv05 T25 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=752p(384c)+9o 482ms
  r0:DCCTGGSS r1:XGCSDTDS r2:SCTSGSGT r3:SXDCXDTG r4:GGCXTSCD r5:TDXGDGSC r6:GSCTGTTX
#075 Lv05 T26 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=806p(384c)+9o 528ms
  r0:DSGXSXSS r1:XXGTGGDS r2:SDTSDTGT r3:SXDSGSTG r4:GGCCXDCD r5:TDXXTSSC r6:GSCTDTTX
#076 Lv05 T26 [power_draft] reply={"p":1} -> pick 1 | tok=690p(384c)+5o 471ms
#077 Lv06 T01 [combat] reply={"m":4} -> move 4 | tok=984p(384c)+5o 499ms
  r0:DGTXXTDX r1:GDDSSGTG r2:DDTGCTCT r3:SGDGTDCC r4:TCDTXSTG r5:CXSXDXSC r6:XGGCSGSS
#078 Lv06 T02 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=946p(384c)+9o 540ms
  r0:CSTXXTDX r1:DGGSSGTG r2:GDDGCTCT r3:SGTGTDCC r4:TCTTXSTG r5:CXSXDXSC r6:XGGCSGSS
#079 Lv06 T03 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=951p(384c)+9o 573ms
  r0:CCTCDTXS r1:DSDTGGCS r2:GDDCSDGX r3:SGTSGSDG r4:TCTGSGCC r5:CXSGCDCG r6:XGGCDGSC
#080 Lv06 T04 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=950p(384c)+9o 464ms
  r0:CCTGSSGS r1:DSDSSTCS r2:GDDTCDGX r3:SGTCDSDG r4:TCTTGGCC r5:CXSCCDCG r6:XGGCDGSC
#081 Lv06 T05 [combat] reply={"m":0} -> move 0 | tok=946p(384c)+5o 498ms
  r0:GDTGGCGS r1:CCDGSSCS r2:GSTSSTGX r3:SGTCCSDG r4:TCGTGGCC r5:CXSCCDCG r6:XGGCDGSC
#082 Lv06 T06 [combat] reply={"m":7} -> move 7 | tok=855p(384c)+5o 518ms
  r0:GDDTXCGS r1:CCXGGCCS r2:GSTGSSGX r3:SGDSSTDG r4:TCGCCSCC r5:CXSTGGDG r6:XGGCDGSC
#083 Lv06 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=835p(384c)+9o 487ms
  r0:GTGGCXTS r1:CTCTTDGS r2:GDDSTCCX r3:SCXDXCGG r4:TSTXSTDC r5:CCDSTSCD r6:XXSTDGSC
#084 Lv06 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=889p(384c)+9o 535ms
  r0:GSGDGSTS r1:CTGGSTTS r2:GTCTSXSX r3:SCXSCXTG r4:TSTXTDGC r5:CCDSTCCD r6:XXSTDGSC
#085 Lv06 T08 [bounty_draft] reply={"p":0} -> pick 0 | tok=694p(384c)+5o 482ms
#086 Lv07 T01 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=1146p(384c)+9o 470ms
  r0:DCTCDXSS r1:CDDCGGXS r2:CDCXTXCX r3:GTDDXDXX r4:DSXDXSXC r5:TGCTTCDG r6:TGDCCXGG
#087 Lv07 T02 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=1001p(384c)+9o 502ms
  r0:DCTCDCXT r1:CDDCGXCS r2:CDCXTGCS r3:GTDDXDSX r4:DSXDXSCC r5:TGCTTCDG r6:TGDCCXGG
#088 Lv07 T03 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=997p(384c)+9o 488ms
  r0:DCSGTCXT r1:CDTCTCCS r2:CDDCCXCS r3:GTCTSGSX r4:DSXDGSCC r5:TGCTTCDG r6:TGDCCXGG
#089 Lv07 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=887p(384c)+9o 521ms
  r0:DCSCXCXT r1:CDTGTSCS r2:CDDCTXXS r3:GTCTSGSX r4:DSXDGSCC r5:TGCTTCDG r6:TGDCCXGG
#090 Lv07 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=921p(384c)+9o 484ms
  r0:CCSCXGGC r1:GGTGTCTD r2:TDDCTCCG r3:GTCTGTXT r4:DSXDGTCS r5:TGCTTCDG r6:TGDCCXGG
#091 Lv07 T06 [combat] reply={"m":8} -> move 8 | tok=1009p(384c)+5o 486ms
  r0:DXCSCCSC r1:GGTGXGGD r2:TDDTTCTG r3:GTCTGTXT r4:DSXDGTCS r5:TGCTTCDG r6:TGDCCXGG
#092 Lv07 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=848p(384c)+9o 510ms
  r0:DXCCSTSC r1:GGTSCDGD r2:TDDGXSCG r3:GTCTGCXT r4:DSXDGGCS r5:TGCTTCDG r6:TGDCCXGG
#093 Lv07 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=832p(384c)+9o 470ms
  r0:DXCCGTSC r1:GGTSGDGD r2:TDDXCSCG r3:GTCTGCXT r4:DSXDCGCS r5:TGCTDTDG r6:TGDCSXGG
#094 Lv07 T09 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=798p(384c)+9o 528ms
  r0:DXCGDXSC r1:GGTCGTGD r2:TDDSGDCG r3:GTTXXSXT r4:DSXDCGCS r5:TGCTDTDG r6:TGDCSXGG
#095 Lv07 T10 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=873p(384c)+9o 485ms
  r0:DXGTXTGC r1:GGCSTTSD r2:TDDCCDGG r3:GTTSDTCT r4:DSXDSDSS r5:TGCTGTDG r6:TGDCSXGG
#096 Lv07 T11 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=891p(384c)+9o 507ms
  r0:DXGDGSGC r1:GGCTXGSD r2:TDDSTCGG r3:GTTCCDCT r4:DSXSSTSS r5:TGCTGTDG r6:TGDCSXGG
#097 Lv07 T12 [combat] reply={"m":6} -> move 6 | tok=1006p(384c)+5o 484ms
  r0:DXGDGSDC r1:GGCDGSGD r2:TDDTXGSG r3:GTTSTDGT r4:DSXSSTSS r5:TGCTGTDG r6:TGDCSXGG
#098 Lv07 T13 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=1029p(384c)+9o 491ms
  r0:DXDGXSDC r1:GXGDGSGD r2:TGCDGGSG r3:GDDSXDGT r4:DSXSSTSS r5:TGCTGTDG r6:TGDCSXGG
#099 Lv07 T14 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=915p(384c)+9o 514ms
  r0:DXDGXDGC r1:GXGDXSXD r2:TGCDGSTS r3:GDDSXDDT r4:DSXSSTSS r5:TGCTGTDG r6:TGDCSXGG
#100 Lv07 T14 [bounty_draft] reply={"p":2} -> pick 2 | tok=684p(384c)+5o 469ms
#101 Lv08 T01 [combat] reply={"m":4} -> move 4 | tok=945p(384c)+5o 506ms
  r0:XXTSCXCC r1:SCSTTDCT r2:CDSGGXDS r3:XCDDCSGS r4:TTSXCGXT r5:GSXGSSGS r6:DTTGTGCG
#102 Lv08 T02 [combat] reply={"m":5} -> move 5 | tok=987p(384c)+5o 538ms
  r0:GSTCCXCC r1:TXSSTDCT r2:SGGTGXDS r3:CCGGCSGS r4:XCDXCGXT r5:GSXGSSGS r6:DTTGTGCG
#103 Lv08 T03 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=972p(384c)+9o 571ms
  r0:GSSXSXCC r1:TSTCCDCT r2:SXSSTXDS r3:CCGTCSGS r4:XCDXCGXT r5:GSXGSSGS r6:DTTGTGCG
#104 Lv08 T04 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=961p(384c)+9o 523ms
  r0:GTGSSXCC r1:TDSXCDCT r2:XTTCTXDS r3:CCGTCSGS r4:XCDXCGXT r5:GSXGSSGS r6:DTTGTGCG
#105 Lv08 T05 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=953p(384c)+9o 446ms
  r0:GDDXSXCC r1:TTGSGDCT r2:XDSXSXDS r3:CCGCDSGS r4:XCDXSGXT r5:GSXGSSGS r6:DTTGTGCG
#106 Lv08 T06 [combat] reply={"m":14,"t":0} -> tmove 0 14 | tok=1115p(384c)+9o 526ms
  r0:GDDXDXCC r1:TTGSGDCT r2:XDSXDXDS r3:CCGCGDGS r4:XCDXSGXT r5:GSXGGSGS r6:DTTGTGCG
#107 Lv08 T07 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=844p(384c)+9o 572ms
  r0:GDDXSGCC r1:TTGXDTCT r2:XDSSGTDS r3:CCGXDXGS r4:XCDCGDXT r5:GSXXSXSS r6:DTTGTDCG
#108 Lv08 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=913p(384c)+9o 492ms
  r0:GDGGSCXT r1:TTDGSGCC r2:XDGXDTCT r3:CCSCGTDS r4:XCGSDXGS r5:GSDCGDXT r6:DTTGTDCG
#109 Lv08 T09 [combat] reply={"m":5} -> move 5 | tok=841p(384c)+5o 506ms
  r0:DXDDSCXT r1:TTDGSGCC r2:XGSXDTCT r3:CCSCGTDS r4:XCGSDXGS r5:GSDCGDXT r6:DTTGTDCG
#110 Lv08 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=790p(384c)+9o 509ms
  r0:DXGGCXGC r1:TTDTSSXT r2:XGSGSGCT r3:CCSXDGDS r4:XCGSXTGS r5:GSDCGSXT r6:DTTGTXCG
#111 Lv08 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=796p(384c)+9o 467ms
  r0:DGDCDTGC r1:DXDXCXXT r2:XGSCSGCT r3:CCSXDGDS r4:XCGSXTGS r5:GSDCGSXT r6:DTTGTXCG
#112 Lv08 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=822p(384c)+9o 516ms
  r0:DGSTSDTC r1:DXDSCTGT r2:XGDXDGCT r3:CCSXDGDS r4:XCGCSTGS r5:GSDCGSXT r6:DTTGTXCG
#113 Lv08 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=873p(384c)+9o 482ms
  r0:DGXTXDTC r1:DXDTGTGT r2:XGDXCGCT r3:CCSXCGDS r4:XCGCSTGS r5:GSDCGSXT r6:DTTGTXCG
#114 Lv08 T14 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=816p(384c)+9o 513ms
  r0:DGXTXDCT r1:DXDTGTGS r2:XGDXCXCC r3:CCSXCDDS r4:XCGCSTTS r5:GSDCGSXT r6:DTTGTXCG
#115 Lv08 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=816p(384c)+9o 506ms
  r0:DGXTXDGS r1:DXDTGDCS r2:XGDXCTGG r3:CCSXCXCT r4:XCGCSTTC r5:GSDCGSXT r6:DTTGTXCG
#116 Lv08 T16 [combat] reply={"m":4} -> move 4 | tok=899p(384c)+5o 492ms
  r0:DGSSXDGS r1:DXTXGDCS r2:XGCGCTGG r3:CCGSXXCT r4:XCGGSTTC r5:GSDXGSXT r6:DTTGTXCG
#117 Lv08 T17 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=1045p(384c)+9o 524ms
  r0:DGSSXGDG r1:DXTXGCGG r2:XGCGCSGS r3:CCGSXTCS r4:XCGGSSGG r5:GSDXGTST r6:DTTGTTCG
#118 Lv08 T18 [combat] reply={"m":1} -> move 1 | tok=1010p(384c)+5o 744ms
  r0:DGDGGXDS r1:DXTXXCDG r2:XGCGCSGS r3:CCGSXTCS r4:XCGGSSGG r5:GSDXGTST r6:DTTGTTCG
```

</details>
