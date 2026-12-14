# Game 04 · DEPUTY (Balanced) — DEFEAT @ LV 15

- **Agent:** `DEPUTY` (Balanced persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 15** (`defeat`, Level `15/15`, Stage `3`)
- **Final Hero:** LV `15` | HP `0/270` | SHD `0` | ATK `42` | Mult `1.9x`
- **Final Powers (3/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] TAKE COVER` (T2 cactus, 10g) · `[2] SPUR JAB` (T1 star, 7g)
- **Bounties Picked (12):** `bandolier_charge`, `bandolier_charge`, `iron_sights`, `saloon_tonic`, `iron_sights`, `saloon_tonic`, `saloon_tonic`, `iron_sights`, `bandolier_charge`, `bandolier_charge`, `bandolier_charge`, `bandolier_charge`
- **Combat Telemetry:** `261` swaps | `76` extra turns | `4455` dmg dealt | `1472` dmg taken
- **LLM Usage & Timing:** `275` decisions (`0` fallbacks) | Prompt `239,466` tok (Cached `105,728` tok, `44.2%`) | Completion `2,099` tok | Total `241,565` tok | `128.60s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 10` — (4,6-5,6) 4C +TURN | +1 EXTRA TURN |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 3` — (2,2-3,2) 3S | (2,2-3,2) 3S |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 1` — (1,6-1,7) 3S | (1,6-1,7) 3S |
| 4 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `tmove 0 5` — (3,6-4,6) 3D | Took 10 dmg |
| 5 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `tmove 0 2` — (1,3-1,4) 4G+3C +TURN +4gold | +1 EXTRA TURN |
| 6 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 68/68hp | `move 0` — (0,2-1,2) 4C +TURN | +1 EXTRA TURN |
| 7 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 68/68hp | `move 5` — (2,3-2,4) 4T +TURN | +1 EXTRA TURN |
| 8 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 68/68hp | `move 4` — (2,3-2,4) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; +1 EXTRA TURN |
| 9 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 2/6) | [0]*DUST DRIFTER 38/68hp | `move 5` — (1,5-2,5) 4D +TURN | +1 EXTRA TURN |
| 10 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 2/6) | [0]*DUST DRIFTER 38/68hp | `tmove 0 9` — (3,5-4,5) 5S +TURN | +1 EXTRA TURN |
| 11 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 2/6) | [0]*DUST DRIFTER 38/68hp | `tmove 0 2` — (0,2-1,2) 4D +TURN | +1 EXTRA TURN |
| 12 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 2/6) | [0]*DUST DRIFTER 38/68hp | `tmove 0 0` — (3,0-3,1) 3D | Took 10 dmg |
| 13 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 2/6) | [0]*DUST DRIFTER 38/68hp | `move 3` — (2,3-2,4) 3X ~18dmg | Dealt 18 dmg |
| 14 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 2/6) | [0]*DUST DRIFTER 20/68hp | `tmove 0 3` — (3,5-3,6) 3X ~18dmg | Dealt 18 dmg; Took 10 dmg |
| 15 | 1 | `combat` | 150/180hp 18atk · [0]SNAP SHOT(T1 5/6) | [0]*DUST DRIFTER 2/68hp | `move 0` — (1,1-1,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 2 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 16 | 1 | `bounty_draft` | 150/180hp 18atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 2 (HP 150->180) |
| 17 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 2` — (2,2-3,2) 4S +TURN | +1 EXTRA TURN |
| 18 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `tmove 0 3` — (2,0-2,1) 3X ~20dmg | Dealt 20 dmg |
| 19 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 67/87hp | `tmove 0 0` — (0,5-1,5) 3C | (0,5-1,5) 3C |
| 20 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 67/87hp | `move 10` — (3,4-4,4) 4D +TURN | +1 EXTRA TURN |
| 21 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 67/87hp | `move 2` — (3,3-3,4) 3X ~20dmg | Dealt 20 dmg; Took 36 dmg |
| 22 | 2 | `combat` | 144/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 47/87hp | `move 6` — (4,2-4,3) 3S | (4,2-4,3) 3S |
| 23 | 2 | `combat` | 144/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 47/87hp | `move 1` — (2,3-3,3) 4D +TURN | +1 EXTRA TURN |
| 24 | 2 | `combat` | 144/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 47/87hp | `tmove 0 2` — (4,5-5,5) 3X ~20dmg | Dealt 20 dmg |
| 25 | 2 | `combat` | 144/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 27/87hp | `tmove 0 2` — (3,2-3,3) 4C +TURN | +1 EXTRA TURN |
| 26 | 2 | `combat` | 144/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 27/87hp | `tmove 0 3` — (2,3-3,3) 3X ~20dmg | Dealt 20 dmg |
| 27 | 2 | `combat` | 144/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 7/87hp | `tmove 0 4` — (1,4-2,4) 5T +TURN | +1 EXTRA TURN |
| 28 | 2 | `combat` | 144/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 7/87hp | `tmove 0 0` — (3,3-3,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 7 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 29 | 2 | `bounty_draft` | 144/180hp 20atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 3 (HP 144->180) |
| 30 | 3 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 6` — (4,4-5,4) 4X ~32dmg+3C +TURN | Dealt 32 dmg; +1 EXTRA TURN |
| 31 | 3 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 45/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 2` — (3,2-3,3) 3S | (3,2-3,3) 3S |
| 32 | 3 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 45/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,1-1,1) 3T | (0,1-1,1) 3T |
| 33 | 3 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 45/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 2` — (1,3-2,3) 3X ~22dmg | Dealt 22 dmg |
| 34 | 3 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 23/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 1` — (1,3-1,4) 3X ~22dmg+3T | Dealt 22 dmg; Took 11 dmg |
| 35 | 3 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 1/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 4` — (2,5-3,5) 3G+3S FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 1 dmg; KO'd DUST DRIFTER |
| 36 | 3 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `move 2` — (1,0-1,1) 3S | (1,0-1,1) 3S |
| 37 | 3 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (0,3-1,3) 3D | (0,3-1,3) 3D |
| 38 | 3 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `move 0` — (1,0-2,0) 3D | Took 27 dmg |
| 39 | 3 | `combat` | 142/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `move 8` — (3,2-4,2) 3G +3gold | (3,2-4,2) 3G +3gold |
| 40 | 3 | `combat` | 142/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 77/77hp | `move 5` — (2,3-2,4) 3S | Took 37 dmg |
| 41 | 3 | `combat` | 105/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 77/77hp | `move 10` — (6,5-6,6) 3S | (6,5-6,6) 3S |
| 42 | 3 | `combat` | 105/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 77/77hp | `move 4` — (5,1-5,2) 4X ~32dmg+3T +TURN | Dealt 63 dmg; +1 EXTRA TURN |
| 43 | 3 | `combat` | 105/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 14/77hp | `tmove 1 0` — (0,3-0,4) 3D+3T | (0,3-0,4) 3D+3T |
| 44 | 3 | `combat` | 105/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 14/77hp | `tmove 1 0` — (1,4-2,4) 3T | Cast SNAP SHOT; Dealt 14 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 45 | 3 | `bounty_draft` | 105/180hp 22atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 4 (HP 105->141) |
| 46 | 4 | `combat` | 141/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 6` — (2,7-3,7) 3S+3T | (2,7-3,7) 3S+3T |
| 47 | 4 | `combat` | 141/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 2` — (2,2-2,3) 3X ~26dmg | Dealt 26 dmg |
| 48 | 4 | `combat` | 141/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 72/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,7-1,7) 3S | (0,7-1,7) 3S |
| 49 | 4 | `combat` | 141/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 72/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,6-1,6) 3T | Took 12 dmg |
| 50 | 4 | `combat` | 129/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 72/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (1,2-2,2) 3T | Took 14 dmg |
| 51 | 4 | `combat` | 115/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 72/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,3-1,3) 3D | (0,3-1,3) 3D |
| 52 | 4 | `combat` | 115/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 72/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (0,2-0,3) 3X ~26dmg | Dealt 26 dmg |
| 53 | 4 | `combat` | 115/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 46/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 10` — (4,3-5,3) 3S | +1 EXTRA TURN |
| 54 | 4 | `combat` | 115/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 46/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 4` — (2,3-2,4) 4S +TURN | +1 EXTRA TURN |
| 55 | 4 | `combat` | 115/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 46/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (1,2-2,2) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; KO'd CATTLE RUSTLER; +1 EXTRA TURN |
| 56 | 4 | `combat` | 115/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 81/81hp | `move 0` — (1,3-1,4) 3X ~26dmg | Dealt 26 dmg |
| 57 | 4 | `combat` | 115/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 55/81hp | `move 1` — (0,2-1,2) 4C +TURN | +1 EXTRA TURN |
| 58 | 4 | `combat` | 115/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 55/81hp | `tmove 1 3` — (2,1-3,1) 4T +TURN | +1 EXTRA TURN |
| 59 | 4 | `combat` | 115/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 55/81hp | `tmove 1 0` — (0,0-0,1) 3X ~26dmg | Dealt 26 dmg |
| 60 | 4 | `combat` | 115/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 29/81hp | `tmove 1 0` — (0,3-1,3) 3S | (0,3-1,3) 3S |
| 61 | 4 | `combat` | 115/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 29/81hp | `move 8` — (5,1-5,2) 3T | Took 11 dmg |
| 62 | 4 | `combat` | 104/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 29/81hp | `tmove 1 3` — (1,4-2,4) 4C +TURN | +1 EXTRA TURN |
| 63 | 4 | `combat` | 104/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 29/81hp | `tmove 1 0` — (0,3-1,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 64 | 4 | `combat` | 104/180hp 26atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 29/81hp | `tmove 1 0` — (1,1-1,2) 3D | (1,1-1,2) 3D |
| 65 | 4 | `combat` | 104/180hp 26atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 29/81hp | `tmove 1 0` — (0,3-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 29 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 66 | 4 | `bounty_draft` | 104/180hp 26atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 5 (HP 104->178) |
| 67 | 5 | `combat` | 178/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 1` — [target 1] (1,3-2,3) 3X ~26dmg | Targeted [1] CATTLE RUSTLER; Dealt 26 dmg |
| 68 | 5 | `combat` | 178/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 77/103hp | `tmove 1 5` — (3,5-3,6) 3D | (3,5-3,6) 3D |
| 69 | 5 | `combat` | 178/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 77/103hp | `tmove 1 0` — (0,7-1,7) 3D | (0,7-1,7) 3D |
| 70 | 5 | `combat` | 178/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 77/103hp | `tmove 1 0` — (0,4-1,4) 3S | (0,4-1,4) 3S |
| 71 | 5 | `combat` | 178/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 77/103hp | `tmove 1 3` — (2,5-3,5) 3X ~26dmg | Dealt 26 dmg; Took 14 dmg |
| 72 | 5 | `combat` | 164/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 51/103hp | `tmove 1 3` — (3,6-4,6) 3D | (3,6-4,6) 3D |
| 73 | 5 | `combat` | 164/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 51/103hp | `tmove 1 0` — (1,5-2,5) 3C | (1,5-2,5) 3C |
| 74 | 5 | `combat` | 164/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 51/103hp | `tmove 1 4` — (2,5-2,6) 3D | (2,5-2,6) 3D |
| 75 | 5 | `combat` | 164/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 51/103hp | `tmove 1 0` — (0,3-0,4) 3T | (0,3-0,4) 3T |
| 76 | 5 | `combat` | 164/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 51/103hp | `tmove 1 10` — (5,3-5,4) 3X ~26dmg | Dealt 26 dmg; Took 14 dmg |
| 77 | 5 | `combat` | 150/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 25/103hp | `tmove 1 7` — (2,2-3,2) 4T +TURN | +1 EXTRA TURN |
| 78 | 5 | `combat` | 150/210hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 25/103hp | `tmove 1 1` — (2,0-2,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 25 dmg; KO'd CATTLE RUSTLER |
| 79 | 5 | `combat` | 150/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 7` — (6,6-6,7) 3S | Took 15 dmg |
| 80 | 5 | `combat` | 135/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 2` — (1,6-2,6) 4C +TURN | Dealt 31 dmg; +1 EXTRA TURN |
| 81 | 5 | `combat` | 135/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 110/141hp | `move 9` — (5,6-6,6) 3G +3gold | Took 15 dmg |
| 82 | 5 | `combat` | 120/210hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 110/141hp | `move 0` — (2,1-2,2) 3S | (2,1-2,2) 3S |
| 83 | 5 | `combat` | 120/210hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 110/141hp | `tmove 0 0` — (1,1-2,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg |
| 84 | 5 | `combat` | 120/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 54/141hp | `tmove 0 5` — (4,4-5,4) 3S | (4,4-5,4) 3S |
| 85 | 5 | `combat` | 120/210hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 54/141hp | `tmove 0 3` — (4,3-5,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 54 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 86 | 5 | `power_draft` | 120/210hp 26atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Drafted TAKE COVER (T2 cactus) | Drafted TAKE COVER (T2 cactus); Started Lv 6 (HP 120->162) |
| 87 | 6 | `combat` | 162/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 4` — (2,3-3,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 88 | 6 | `combat` | 162/210hp 26atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 3/10) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 6` — (3,5-3,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; Took 14 dmg |
| 89 | 6 | `combat` | 148/210hp 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10) | [0]*DUST OUTLAW 57/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (1,6-2,6) 3S | (1,6-2,6) 3S |
| 90 | 6 | `combat` | 148/210hp 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10) | [0]*DUST OUTLAW 57/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 6` — (5,1-5,2) 4C +TURN +4cactus | +1 EXTRA TURN |
| 91 | 6 | `combat` | 148/210hp 26atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 7/10) | [0]*DUST OUTLAW 57/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 6` — (3,3-4,3) 5X ~49dmg +TURN | Dealt 49 dmg; +1 EXTRA TURN |
| 92 | 6 | `combat` | 148/210hp 26atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 7/10) | [0]*DUST OUTLAW 8/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (0,1-0,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 8 dmg; KO'd DUST OUTLAW |
| 93 | 6 | `combat` | 148/210hp 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 7/10) | [1]*DUST DRIFTER 90/90hp | `move 3` — (2,3-2,4) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 60 HP |
| 94 | 6 | `combat` | 208/210hp +46shd 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | [1]*DUST DRIFTER 90/90hp | `tmove 1 0` — (3,3-4,3) 3G +3gold | Blocked 12 dmg |
| 95 | 6 | `combat` | 208/210hp +34shd 26atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10) | [1]*DUST DRIFTER 90/90hp | `move 1` — (2,0-2,1) 3C +3cactus | (2,0-2,1) 3C +3cactus |
| 96 | 6 | `combat` | 208/210hp +34shd 26atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 3/10) | [1]*DUST DRIFTER 90/90hp | `tmove 1 6` — (3,3-4,3) 3S | Blocked 12 dmg |
| 97 | 6 | `combat` | 208/210hp +22shd 26atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 3/10) | [1]*DUST DRIFTER 90/90hp | `move 5` — (3,5-3,6) 4D +TURN | +1 EXTRA TURN |
| 98 | 6 | `combat` | 208/210hp +22shd 26atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 3/10) | [1]*DUST DRIFTER 90/90hp | `tmove 1 0` — (0,4-1,4) 3T | (0,4-1,4) 3T |
| 99 | 6 | `combat` | 208/210hp +22shd 26atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 3/10) | [1]*DUST DRIFTER 90/90hp | `move 7` — (4,3-4,4) 5D +TURN | +1 EXTRA TURN |
| 100 | 6 | `combat` | 208/210hp +22shd 26atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 3/10) | [1]*DUST DRIFTER 90/90hp | `move 1` — (2,2-3,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg |
| 101 | 6 | `combat` | 208/210hp +22shd 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10) | [1]*DUST DRIFTER 34/90hp | `tmove 1 0` — (2,5-2,6) 3C +3cactus | (2,5-2,6) 3C +3cactus |
| 102 | 6 | `combat` | 208/210hp +22shd 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10) | [1]*DUST DRIFTER 34/90hp | `tmove 1 0` — (3,3-4,3) 3C +3cactus | Blocked 12 dmg |
| 103 | 6 | `combat` | 208/210hp +10shd 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 9/10) | [1]*DUST DRIFTER 34/90hp | `move 0` — (0,1-1,1) 3X ~26dmg+3C FIRE:TAKE_COVER | Cast TAKE COVER; Dealt 26 dmg; Healed 2 HP |
| 104 | 6 | `combat` | 210/210hp +56shd 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 2/10) | [1]*DUST DRIFTER 8/90hp | `tmove 1 4` — (2,5-3,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 105 | 6 | `combat` | 210/210hp +56shd 26atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 2/10) | [1]*DUST DRIFTER 8/90hp | `move 4` — (3,4-3,5) 3X ~26dmg+4T +TURN | Dealt 8 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 106 | 6 | `bounty_draft` | 210/210hp +56shd 26atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 2/10) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 7 (HP 210->210) |
| 107 | 7 | `combat` | 210/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 5` — (3,6-3,7) 4D+3T +TURN | +1 EXTRA TURN |
| 108 | 7 | `combat` | 210/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 0` — (1,5-2,5) 3T | Took 21 dmg |
| 109 | 7 | `combat` | 189/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*RATTLER BANDIT 128/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `move 3` — (4,4-5,4) 3C +3cactus | (4,4-5,4) 3C +3cactus |
| 110 | 7 | `combat` | 189/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*RATTLER BANDIT 128/128hp (3/8) · [1]DUST OUTLAW 118/118hp (6/9) | `tmove 0 12` — (5,3-5,4) 3X ~30dmg | Dealt 30 dmg |
| 111 | 7 | `combat` | 189/210hp 30atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10) | [0]*RATTLER BANDIT 98/128hp (6/8) · [1]DUST OUTLAW 118/118hp (6/9) | `tmove 0 8` — (2,2-3,2) 3X ~30dmg | Cast SNAP SHOT; Dealt 94 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 112 | 7 | `combat` | 171/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*RATTLER BANDIT 4/128hp (0/8) · [1]DUST OUTLAW 118/118hp (6/9) | `tmove 0 3` — (2,3-3,3) 3D | (2,3-3,3) 3D |
| 113 | 7 | `combat` | 171/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*RATTLER BANDIT 4/128hp (0/8) · [1]DUST OUTLAW 118/118hp (6/9) | `tmove 0 5` — (3,5-4,5) 3G+3T +3gold | Took 30 dmg |
| 114 | 7 | `combat` | 141/210hp 30atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10) | [0]*RATTLER BANDIT 4/128hp (3/8) · [1]DUST OUTLAW 118/118hp (6/9) | `tmove 0 10` — (4,2-4,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 4 dmg; KO'd RATTLER BANDIT; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 115 | 7 | `combat` | 121/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [1]*DUST OUTLAW 118/118hp (0/9) | `move 5` — (4,4-4,5) 5T +TURN | +1 EXTRA TURN |
| 116 | 7 | `combat` | 121/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [1]*DUST OUTLAW 118/118hp (0/9) | `move 7` — (5,5-6,5) 4C +TURN +4cactus | +1 EXTRA TURN |
| 117 | 7 | `combat` | 121/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10) | [1]*DUST OUTLAW 118/118hp (0/9) | `move 4` — (3,1-4,1) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 60 HP |
| 118 | 7 | `combat` | 181/210hp +46shd 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [1]*DUST OUTLAW 118/118hp (3/9) | `move 17` — (6,2-6,3) 3D | (6,2-6,3) 3D |
| 119 | 7 | `combat` | 181/210hp +46shd 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [1]*DUST OUTLAW 118/118hp (3/9) | `move 6` — (4,2-5,2) 3S | Took 8 dmg (46 blocked) |
| 120 | 7 | `combat` | 173/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [1]*DUST OUTLAW 118/118hp (3/9) | `tmove 1 5` — (5,3-6,3) 5S +TURN | Dealt 36 dmg; +1 EXTRA TURN |
| 121 | 7 | `combat` | 173/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [1]*DUST OUTLAW 82/118hp (3/9) | `tmove 1 0` — (0,3-1,3) 3D | (0,3-1,3) 3D |
| 122 | 7 | `combat` | 173/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [1]*DUST OUTLAW 82/118hp (3/9) | `move 0` — (1,5-2,5) 3D | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 49 dmg |
| 123 | 7 | `combat` | 124/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [1]*DUST OUTLAW 82/118hp (0/9) | `tmove 1 0` — (2,5-3,5) 3G +3gold | Took 15 dmg |
| 124 | 7 | `combat` | 109/210hp 30atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10) | [1]*DUST OUTLAW 82/118hp (0/9) | `tmove 1 2` — (0,5-1,5) 3D+3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 64 dmg |
| 125 | 7 | `combat` | 109/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [1]*DUST OUTLAW 18/118hp (0/9) | `tmove 1 1` — (1,3-2,3) 4S +TURN | Cast SNAP SHOT; Dealt 18 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 126 | 7 | `bounty_draft` | 109/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 8 (HP 109->193) |
| 127 | 8 | `combat` | 193/240hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 8` — (4,5-4,6) 3X ~30dmg | Dealt 30 dmg; Took 17 dmg |
| 128 | 8 | `combat` | 176/240hp 30atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 110/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 3` — (2,0-2,1) 4S +TURN | +1 EXTRA TURN |
| 129 | 8 | `combat` | 176/240hp 30atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 110/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 1` — (1,6-2,6) 3C +3cactus | (1,6-2,6) 3C +3cactus |
| 130 | 8 | `combat` | 176/240hp 30atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10) | [0]*DYNAMITE KID 110/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 5` — (4,5-5,5) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 64 dmg; +1 EXTRA TURN |
| 131 | 8 | `combat` | 176/240hp 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10) | [0]*DYNAMITE KID 46/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 5` — (4,6-4,7) 4X ~44dmg +TURN | Dealt 44 dmg; +1 EXTRA TURN |
| 132 | 8 | `combat` | 176/240hp 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10) | [0]*DYNAMITE KID 2/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 2` — (3,5-3,6) 4S +TURN | +1 EXTRA TURN |
| 133 | 8 | `combat` | 176/240hp 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10) | [0]*DYNAMITE KID 2/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 15` — (6,3-6,4) 3D+3C +3cactus | Cast TAKE COVER; Healed 64 HP; +1 EXTRA TURN |
| 134 | 8 | `combat` | 240/240hp +46shd 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 2/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 1` — (2,4-3,4) 4D +TURN | +1 EXTRA TURN |
| 135 | 8 | `combat` | 240/240hp +46shd 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 2/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 8` — (3,3-3,4) 5T +TURN | +1 EXTRA TURN |
| 136 | 8 | `combat` | 240/240hp +46shd 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 2/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 7` — (3,4-4,4) 4G +TURN +4gold | Dealt 2 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 137 | 8 | `combat` | 240/240hp +46shd 30atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 0/10) | [1]*DUST OUTLAW 124/124hp (3/9) | `tmove 1 2` — (1,6-2,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 64 dmg; Blocked 16 dmg |
| 138 | 8 | `combat` | 240/240hp +30shd 30atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10) | [1]*DUST OUTLAW 60/124hp (3/9) | `move 13` — (5,5-6,5) 4C +TURN +4cactus | +1 EXTRA TURN |
| 139 | 8 | `combat` | 240/240hp +30shd 30atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 4/10) | [1]*DUST OUTLAW 60/124hp (3/9) | `move 8` — (3,5-4,5) 3S+3C +3cactus | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 22 dmg (30 blocked) |
| 140 | 8 | `combat` | 218/240hp 30atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 7/10) | [1]*DUST OUTLAW 60/124hp (0/9) | `tmove 1 1` — (1,2-2,2) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 22 HP |
| 141 | 8 | `combat` | 240/240hp +46shd 30atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10) | [1]*DUST OUTLAW 60/124hp (3/9) | `tmove 1 0` — (2,2-2,3) 3D | (2,2-2,3) 3D |
| 142 | 8 | `combat` | 240/240hp +46shd 30atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10) | [1]*DUST OUTLAW 60/124hp (3/9) | `tmove 1 2` — (2,4-3,4) 3S | Blocked 19 dmg |
| 143 | 8 | `combat` | 240/240hp +27shd 30atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10) | [1]*DUST OUTLAW 60/124hp (6/9) | `tmove 1 0` — (1,3-1,4) 3C +3cactus | Blocked 16 dmg |
| 144 | 8 | `combat` | 240/240hp +11shd 30atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 3/10) | [1]*DUST OUTLAW 60/124hp (6/9) | `tmove 1 0` — (2,5-2,6) 3S | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 9 dmg (11 blocked) |
| 145 | 8 | `combat` | 231/240hp 30atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 3/10) | [1]*DUST OUTLAW 60/124hp (0/9) | `move 10` — (4,6-4,7) 3T | Took 16 dmg |
| 146 | 8 | `combat` | 215/240hp 30atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 3/10) | [1]*DUST OUTLAW 60/124hp (0/9) | `tmove 1 0` — (0,1-0,2) 3T | Took 16 dmg |
| 147 | 8 | `combat` | 199/240hp 30atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 3/10) | [1]*DUST OUTLAW 60/124hp (0/9) | `tmove 1 0` — (0,3-1,3) 3T | (0,3-1,3) 3T |
| 148 | 8 | `combat` | 199/240hp 30atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 3/10) | [1]*DUST OUTLAW 60/124hp (3/9) | `tmove 1 4` — (3,0-3,1) 3X ~30dmg | Dealt 30 dmg |
| 149 | 8 | `combat` | 199/240hp 30atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 3/10) | [1]*DUST OUTLAW 30/124hp (6/9) | `move 1` — (1,4-2,4) 3G+4C +TURN +3gold +4cactus | +1 EXTRA TURN |
| 150 | 8 | `combat` | 199/240hp 30atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 7/10) | [1]*DUST OUTLAW 30/124hp (6/9) | `tmove 1 4` — (2,3-2,4) 3X ~30dmg | Dealt 30 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 151 | 8 | `bounty_draft` | 199/240hp 30atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 7/10) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 9 (HP 199->270) |
| 152 | 9 | `combat` | 270/270hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 6` — (3,2-3,3) 3X ~30dmg+3T | Dealt 30 dmg |
| 153 | 9 | `combat` | 270/270hp 30atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 116/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 4` — (4,3-5,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 100 dmg; Took 24 dmg |
| 154 | 9 | `combat` | 246/270hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 16/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 2` — (4,4-4,5) 4S +TURN | Cast SNAP SHOT; Dealt 16 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 155 | 9 | `combat` | 246/270hp 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | [1]*RATTLER BANDIT 140/140hp (6/8) | `move 1` — (0,4-1,4) 4S +TURN | +1 EXTRA TURN |
| 156 | 9 | `combat` | 246/270hp 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | [1]*RATTLER BANDIT 140/140hp (6/8) | `move 4` — (2,1-3,1) 4D +TURN | +1 EXTRA TURN |
| 157 | 9 | `combat` | 246/270hp 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | [1]*RATTLER BANDIT 140/140hp (6/8) | `move 2` — (2,2-2,3) 3X ~30dmg+4C +TURN +4cactus | Dealt 30 dmg; +1 EXTRA TURN |
| 158 | 9 | `combat` | 246/270hp 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 4/10) | [1]*RATTLER BANDIT 110/140hp (6/8) | `move 3` — (3,1-3,2) 4S +TURN | +1 EXTRA TURN |
| 159 | 9 | `combat` | 246/270hp 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 4/10) | [1]*RATTLER BANDIT 110/140hp (6/8) | `move 9` — (4,1-4,2) 4T +TURN | +1 EXTRA TURN |
| 160 | 9 | `combat` | 246/270hp 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 4/10) | [1]*RATTLER BANDIT 110/140hp (6/8) | `tmove 1 8` — (4,3-5,3) 3X ~30dmg+3D | Dealt 30 dmg; Took 15 dmg |
| 161 | 9 | `combat` | 231/270hp 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 4/10) | [1]*RATTLER BANDIT 80/140hp (6/8) | `tmove 1 6` — (3,6-3,7) 3C +3cactus | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 162 | 9 | `combat` | 213/270hp 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 7/10) | [1]*RATTLER BANDIT 80/140hp (0/8) | `tmove 1 2` — (1,4-1,5) 3S+3T | Cast TAKE COVER; Healed 57 HP |
| 163 | 9 | `combat` | 270/270hp +46shd 30atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10) | [1]*RATTLER BANDIT 80/140hp (0/8) | `tmove 1 1` — (3,1-4,1) 3X ~30dmg+3T | Dealt 30 dmg |
| 164 | 9 | `combat` | 270/270hp +46shd 30atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10) | [1]*RATTLER BANDIT 50/140hp (0/8) | `tmove 1 10` — (4,4-5,4) 4T +TURN | Cast SNAP SHOT; Dealt 50 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 165 | 9 | `bounty_draft` | 270/270hp +46shd 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 10 (HP 270->270) |
| 166 | 10 | `combat` | 270/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 1 10` — [target 1] (4,3-4,4) 3X ~34dmg | Targeted [1] RATTLER BANDIT; Dealt 34 dmg; Took 18 dmg |
| 167 | 10 | `combat` | 252/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 112/146hp (0/8) | `tmove 1 0` — (0,5-1,5) 3X ~34dmg | Dealt 34 dmg; Took 18 dmg |
| 168 | 10 | `combat` | 234/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]CANYON BRUTE 219/219hp (6/10) · [1]*RATTLER BANDIT 78/146hp (7/8) | `tmove 1 4` — (2,5-2,6) 3S | Took 18 dmg |
| 169 | 10 | `combat` | 216/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]CANYON BRUTE 219/219hp (6/10) · [1]*RATTLER BANDIT 78/146hp (7/8) | `tmove 1 8` — (4,6-4,7) 3X ~34dmg | Dealt 34 dmg |
| 170 | 10 | `combat` | 216/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]CANYON BRUTE 219/219hp (9/10) · [1]*RATTLER BANDIT 44/146hp (7/8) | `tmove 1 9` — (4,3-4,4) 3S+3C +3cactus | +1 EXTRA TURN |
| 171 | 10 | `combat` | 216/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [0]CANYON BRUTE 219/219hp (9/10) · [1]*RATTLER BANDIT 44/146hp (7/8) | `tmove 1 16` — (5,6-6,6) 5T +TURN | +1 EXTRA TURN |
| 172 | 10 | `combat` | 216/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [0]CANYON BRUTE 219/219hp (9/10) · [1]*RATTLER BANDIT 44/146hp (7/8) | `tmove 1 3` — (2,1-2,2) 3D+3S | Enemy cast RATTLER BANDIT: VENOM SHOT, CANYON BRUTE: HEAVY BLAST; Took 46 dmg |
| 173 | 10 | `combat` | 170/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 44/146hp (5/8) | `tmove 1 1` — (1,3-2,3) 3X ~34dmg | Dealt 34 dmg |
| 174 | 10 | `combat` | 170/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 10/146hp (5/8) | `tmove 1 0` — (0,4-1,4) 3C +3cactus | (0,4-1,4) 3C +3cactus |
| 175 | 10 | `combat` | 170/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 10/146hp (5/8) | `tmove 1 3` — (2,4-2,5) 3D+3G +3gold | Dealt 10 dmg; KO'd RATTLER BANDIT; Took 29 dmg |
| 176 | 10 | `combat` | 141/270hp 34atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 7/10) | [0]*CANYON BRUTE 219/219hp (3/10) | `move 1` — (1,7-2,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 73 dmg |
| 177 | 10 | `combat` | 141/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10) | [0]*CANYON BRUTE 146/219hp (3/10) | `tmove 0 0` — (1,5-2,5) 3T | Took 24 dmg |
| 178 | 10 | `combat` | 117/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10) | [0]*CANYON BRUTE 146/219hp (6/10) | `tmove 0 0` — (0,3-0,4) 3D | (0,3-0,4) 3D |
| 179 | 10 | `combat` | 117/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10) | [0]*CANYON BRUTE 146/219hp (6/10) | `move 0` — (0,3-0,4) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Dealt 48 dmg; Healed 77 HP; +1 EXTRA TURN |
| 180 | 10 | `combat` | 194/270hp +46shd 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 98/219hp (6/10) | `move 2` — (2,1-2,2) 3S | Blocked 44 dmg |
| 181 | 10 | `combat` | 194/270hp +2shd 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 98/219hp (6/10) | `tmove 0 6` — (3,3-4,3) 3S | (3,3-4,3) 3S |
| 182 | 10 | `combat` | 194/270hp +2shd 34atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 98/219hp (9/10) | `move 0` — (0,1-0,2) 3T+3C +3cactus | (0,1-0,2) 3T+3C +3cactus |
| 183 | 10 | `combat` | 194/270hp +2shd 34atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10) | [0]*CANYON BRUTE 98/219hp (9/10) | `tmove 0 3` — (2,3-2,4) 3C +3cactus | Cast SNAP SHOT; Dealt 98 dmg; KO'd CANYON BRUTE; Cleared Lv 10 -> power_draft |
| 184 | 10 | `power_draft` | 194/270hp +2shd 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10) | (wave cleared) | `pick 1` — Drafted SPUR JAB (T1 star) | Drafted SPUR JAB (T1 star); Started Lv 11 (HP 194->248) |
| 185 | 11 | `combat` | 248/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 0/7) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 0` — (2,4-3,4) 3D | (2,4-3,4) 3D |
| 186 | 11 | `combat` | 248/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 0/7) | [0]*BOUNTY HUNTER 188/188hp (3/9,3/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 7` — (5,3-5,4) 5X ~65dmg +TURN | Dealt 65 dmg; +1 EXTRA TURN |
| 187 | 11 | `combat` | 248/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 0/7) | [0]*BOUNTY HUNTER 123/188hp (3/9,3/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 3` — (5,2-5,3) 3X ~34dmg | Dealt 34 dmg |
| 188 | 11 | `combat` | 248/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 0/7) | [0]*BOUNTY HUNTER 89/188hp (3/9,3/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 5` — (4,2-5,2) 4G +TURN +4gold | +1 EXTRA TURN |
| 189 | 11 | `combat` | 248/270hp 34atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 0/7) | [0]*BOUNTY HUNTER 89/188hp (3/9,3/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 2` — (3,4-3,5) 3X ~34dmg | Dealt 34 dmg |
| 190 | 11 | `combat` | 248/270hp 34atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 3/10), [2]SPUR JAB(T1 0/7) | [0]*BOUNTY HUNTER 55/188hp (3/9,6/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 0` — (0,7-1,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 55 dmg; KO'd BOUNTY HUNTER |
| 191 | 11 | `combat` | 248/270hp 34atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10), [2]SPUR JAB(T1 0/7) | [1]*DUST OUTLAW 140/140hp (3/9) | `tmove 1 5` — (5,5-5,6) 3S +3star | Took 17 dmg |
| 192 | 11 | `combat` | 231/270hp 34atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 3/10), [2]SPUR JAB(T1 3/7) | [1]*DUST OUTLAW 140/140hp (6/9) | `tmove 1 1` — (2,6-2,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 73 dmg; Took 17 dmg |
| 193 | 11 | `combat` | 214/270hp 34atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10), [2]SPUR JAB(T1 3/7) | [1]*DUST OUTLAW 67/140hp (6/9) | `move 2` — (3,4-3,5) 3D+3G +3gold | (3,4-3,5) 3D+3G +3gold |
| 194 | 11 | `combat` | 214/270hp 34atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 6/10), [2]SPUR JAB(T1 6/7) | [1]*DUST OUTLAW 67/140hp (6/9) | `tmove 1 0` — (1,4-2,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg; KO'd DUST OUTLAW; Cleared Lv 11 -> bounty_draft |
| 195 | 11 | `bounty_draft` | 214/270hp 34atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10), [2]SPUR JAB(T1 6/7) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 12 (HP 214->270) |
| 196 | 12 | `combat` | 270/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 0/7) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `tmove 1 4` — [target 1] (5,5-5,6) 3X ~36dmg | Targeted [1] DYNAMITE KID; Dealt 36 dmg |
| 197 | 12 | `combat` | 270/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 0/7) | [0]CANYON BRUTE 237/237hp (4/10) · [1]*DYNAMITE KID 129/165hp (3/8) | `tmove 1 3` — (3,3-4,3) 3S +3star | (3,3-4,3) 3S +3star |
| 198 | 12 | `combat` | 270/270hp 36atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 3/7) | [0]CANYON BRUTE 237/237hp (7/10) · [1]*DYNAMITE KID 129/165hp (3/8) | `tmove 1 9` — (4,4-5,4) 3X ~36dmg | Dealt 36 dmg; +1 EXTRA TURN |
| 199 | 12 | `combat` | 270/270hp 36atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 3/7) | [0]CANYON BRUTE 237/237hp (7/10) · [1]*DYNAMITE KID 93/165hp (3/8) | `tmove 1 2` — (2,4-3,4) 4T +TURN | +1 EXTRA TURN |
| 200 | 12 | `combat` | 270/270hp 36atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 3/7) | [0]CANYON BRUTE 237/237hp (7/10) · [1]*DYNAMITE KID 93/165hp (3/8) | `tmove 1 2` — (2,3-2,4) 3X ~36dmg | Dealt 36 dmg; Enemy cast CANYON BRUTE: HEAVY BLAST; Took 28 dmg |
| 201 | 12 | `combat` | 242/270hp 36atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 1/7) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 57/165hp (3/8) | `tmove 1 1` — (1,2-2,2) 3X ~36dmg | Dealt 36 dmg |
| 202 | 12 | `combat` | 242/270hp 36atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 1/7) | [0]CANYON BRUTE 237/237hp (3/10) · [1]*DYNAMITE KID 21/165hp (6/8) | `tmove 1 3` — (2,4-3,4) 3X ~36dmg | Dealt 21 dmg; KO'd DYNAMITE KID; Took 21 dmg |
| 203 | 12 | `combat` | 221/270hp 36atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 1/7) | [0]*CANYON BRUTE 237/237hp (3/10) | `tmove 0 0` — (2,1-2,2) 3T | (2,1-2,2) 3T |
| 204 | 12 | `combat` | 221/270hp 36atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10), [2]SPUR JAB(T1 1/7) | [0]*CANYON BRUTE 237/237hp (3/10) | `tmove 0 2` — (2,1-2,2) 3X ~36dmg | Dealt 36 dmg |
| 205 | 12 | `combat` | 221/270hp 36atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10), [2]SPUR JAB(T1 1/7) | [0]*CANYON BRUTE 201/237hp (7/10) | `tmove 0 6` — (4,2-4,3) 3S +3star | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 28 dmg |
| 206 | 12 | `combat` | 193/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10), [2]SPUR JAB(T1 2/7) | [0]*CANYON BRUTE 201/237hp (0/10) | `tmove 0 10` — (5,3-6,3) 3X ~36dmg | Dealt 36 dmg; Enemy cast CANYON BRUTE: HEAVY BLAST; Took 58 dmg |
| 207 | 12 | `combat` | 135/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 0/7) | [0]*CANYON BRUTE 165/237hp (0/10) | `move 1` — (1,3-1,4) 3S +3star | +1 EXTRA TURN |
| 208 | 12 | `combat` | 135/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]SPUR JAB(T1 3/7) | [0]*CANYON BRUTE 165/237hp (0/10) | `tmove 0 1` — (1,5-1,6) 5D +TURN | Dealt 43 dmg; +1 EXTRA TURN |
| 209 | 12 | `combat` | 135/270hp 36atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 7/10), [2]SPUR JAB(T1 3/7) | [0]*CANYON BRUTE 122/237hp (0/10) | `move 0` — (0,2-1,2) 4T +TURN | Cast TAKE COVER; Healed 86 HP; +1 EXTRA TURN |
| 210 | 12 | `combat` | 221/270hp +51shd 36atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 3/7) | [0]*CANYON BRUTE 122/237hp (0/10) | `tmove 0 1` — (1,3-1,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 86 dmg; Blocked 21 dmg |
| 211 | 12 | `combat` | 221/270hp +30shd 36atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 3/7) | [0]*CANYON BRUTE 36/237hp (0/10) | `move 2` — (0,4-1,4) 4G +TURN +4gold | Dealt 36 dmg; KO'd CANYON BRUTE; Cleared Lv 12 -> bounty_draft |
| 212 | 12 | `bounty_draft` | 221/270hp +30shd 36atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 3/7) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 13 (HP 221->270) |
| 213 | 13 | `combat` | 270/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 0/7) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 6` — (5,3-6,3) 3X ~38dmg | Dealt 38 dmg |
| 214 | 13 | `combat` | 270/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 0/7) | [0]*BOUNTY HUNTER 165/203hp (3/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 1` — (1,5-2,5) 3D | (1,5-2,5) 3D |
| 215 | 13 | `combat` | 270/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 0/7) | [0]*BOUNTY HUNTER 165/203hp (6/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 3` — (2,6-3,6) 4C +TURN +4cactus | +1 EXTRA TURN |
| 216 | 13 | `combat` | 270/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]SPUR JAB(T1 3/7) | [0]*BOUNTY HUNTER 165/203hp (6/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 3` — (3,2-4,2) 3D | Enemy cast BOUNTY HUNTER: SNIPE; Took 26 dmg |
| 217 | 13 | `combat` | 244/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]SPUR JAB(T1 3/7) | [0]*BOUNTY HUNTER 165/203hp (0/9,4/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 0 3` — (3,6-3,7) 3X ~38dmg | Dealt 38 dmg |
| 218 | 13 | `combat` | 244/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]SPUR JAB(T1 3/7) | [0]*BOUNTY HUNTER 127/203hp (3/9,4/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 0 0` — (1,6-1,7) 3S +3star | Enemy cast RATTLER BANDIT: VENOM SHOT, DUST OUTLAW: SIX-SHOOTER; Took 38 dmg |
| 219 | 13 | `combat` | 206/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]SPUR JAB(T1 6/7) | [0]*BOUNTY HUNTER 127/203hp (3/9,4/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 3` — (2,2-2,3) 3X ~38dmg | Dealt 38 dmg |
| 220 | 13 | `combat` | 206/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]SPUR JAB(T1 6/7) | [0]*BOUNTY HUNTER 89/203hp (3/9,4/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 1` — (3,2-3,3) 4S +TURN FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 89 dmg; KO'd BOUNTY HUNTER; +1 EXTRA TURN |
| 221 | 13 | `combat` | 206/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]SPUR JAB(T1 3/7) | [1]*RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 1 7` — (3,3-4,3) 6T +TURN | +1 EXTRA TURN |
| 222 | 13 | `combat` | 206/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]SPUR JAB(T1 3/7) | [1]*RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 1 0` — (0,3-1,3) 3D+3S +3star | Took 21 dmg |
| 223 | 13 | `combat` | 185/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]SPUR JAB(T1 6/7) | [1]*RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 3` — (3,1-4,1) 5S +TURN FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 55 dmg; +1 EXTRA TURN |
| 224 | 13 | `combat` | 185/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]SPUR JAB(T1 4/7) | [1]*RATTLER BANDIT 109/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 7` — (4,2-4,3) 3X ~38dmg+3G +3gold | Cast SNAP SHOT; Dealt 109 dmg; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 225 | 13 | `combat` | 185/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10), [2]SPUR JAB(T1 4/7) | [2]*DUST OUTLAW 151/151hp (3/9) | `tmove 2 1` — (2,2-3,2) 3D+3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 55 dmg; +1 EXTRA TURN |
| 226 | 13 | `combat` | 185/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10), [2]SPUR JAB(T1 0/7) | [2]*DUST OUTLAW 96/151hp (3/9) | `move 3` — (2,1-3,1) 4X ~55dmg +TURN | Dealt 55 dmg; +1 EXTRA TURN |
| 227 | 13 | `combat` | 185/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10), [2]SPUR JAB(T1 0/7) | [2]*DUST OUTLAW 41/151hp (3/9) | `move 3` — (2,0-2,1) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 85 HP; Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 228 | 13 | `combat` | 270/270hp +36shd 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 0/7) | [2]*DUST OUTLAW 41/151hp (0/9) | `tmove 2 0` — (0,4-1,4) 3S +3star | (0,4-1,4) 3S +3star |
| 229 | 13 | `combat` | 270/270hp +36shd 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 3/7) | [2]*DUST OUTLAW 41/151hp (3/9) | `move 0` — (0,1-1,1) 3X ~38dmg | Dealt 38 dmg |
| 230 | 13 | `combat` | 270/270hp +36shd 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 3/7) | [2]*DUST OUTLAW 3/151hp (3/9) | `move 1` — (1,5-2,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 231 | 13 | `combat` | 270/270hp +36shd 38atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 3/7) | [2]*DUST OUTLAW 3/151hp (3/9) | `move 5` — (5,2-5,3) 3S +3star | Cast SNAP SHOT; Dealt 3 dmg; KO'd DUST OUTLAW; Cleared Lv 13 -> bounty_draft |
| 232 | 13 | `bounty_draft` | 270/270hp +36shd 38atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 6/7) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 14 (HP 270->270) |
| 233 | 14 | `combat` | 270/270hp 40atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 0/7) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 0` — (0,2-0,3) 3T | Took 22 dmg |
| 234 | 14 | `combat` | 248/270hp 40atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]SPUR JAB(T1 0/7) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (4/8) | `tmove 2 5` — [target 2] (4,4-4,5) 3D | Targeted [2] DYNAMITE KID; (4,4-4,5) 3D |
| 235 | 14 | `combat` | 248/270hp 40atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]SPUR JAB(T1 0/7) | [0]CANYON BRUTE 255/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) · [2]*DYNAMITE KID 177/177hp (4/8) | `tmove 2 1` — (3,4-4,4) 3D | Took 22 dmg |
| 236 | 14 | `combat` | 226/270hp 40atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]SPUR JAB(T1 3/7) | [0]CANYON BRUTE 255/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) · [2]*DYNAMITE KID 177/177hp (4/8) | `tmove 2 0` — (1,6-2,6) 3C +3cactus | (1,6-2,6) 3C +3cactus |
| 237 | 14 | `combat` | 226/270hp 40atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10), [2]SPUR JAB(T1 6/7) | [0]CANYON BRUTE 255/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) · [2]*DYNAMITE KID 177/177hp (7/8) | `move 1` — (3,6-3,7) 4G +TURN +4gold | +1 EXTRA TURN |
| 238 | 14 | `combat` | 226/270hp 40atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 6/10), [2]SPUR JAB(T1 6/7) | [0]CANYON BRUTE 255/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) · [2]*DYNAMITE KID 177/177hp (7/8) | `tmove 2 0` — (2,6-3,6) 3X ~40dmg | Dealt 40 dmg; Took 26 dmg |
| 239 | 14 | `combat` | 200/270hp 40atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 6/10), [2]SPUR JAB(T1 6/7) | [0]CANYON BRUTE 255/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (3/9,6/9) · [2]*DYNAMITE KID 137/177hp (7/8) | `tmove 2 3` — (1,5-2,5) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT, SPUR JAB; Dealt 137 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 240 | 14 | `combat` | 200/270hp 40atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 9/10), [2]SPUR JAB(T1 2/7) | [0]*CANYON BRUTE 255/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (3/9,6/9) | `tmove 0 1` — (3,6-3,7) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 70 HP |
| 241 | 14 | `combat` | 270/270hp +61shd 40atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 2/10), [2]SPUR JAB(T1 2/7) | [0]*CANYON BRUTE 255/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (3/9,6/9) | `move 0` — (5,3-6,3) 3C +3cactus | (5,3-6,3) 3C +3cactus |
| 242 | 14 | `combat` | 270/270hp +61shd 40atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 5/10), [2]SPUR JAB(T1 2/7) | [0]*CANYON BRUTE 255/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (6/9,6/9) | `tmove 0 0` — (2,2-2,3) 3X ~40dmg | Dealt 40 dmg; Blocked 22 dmg |
| 243 | 14 | `combat` | 270/270hp +39shd 40atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 5/10), [2]SPUR JAB(T1 5/7) | [0]*CANYON BRUTE 215/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (6/9,6/9) | `move 7` — (2,4-2,5) 3G +3gold | (2,4-2,5) 3G +3gold |
| 244 | 14 | `combat` | 270/270hp +39shd 40atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 5/10), [2]SPUR JAB(T1 5/7) | [0]*CANYON BRUTE 215/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (6/9,6/9) | `tmove 0 0` — (2,0-3,0) 3C +3cactus | Enemy cast BOUNTY HUNTER: TONIC SWIG; Blocked 22 dmg |
| 245 | 14 | `combat` | 270/270hp +17shd 40atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 8/10), [2]SPUR JAB(T1 5/7) | [0]*CANYON BRUTE 215/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (6/9,0/9) | `tmove 0 0` — (2,3-2,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 116 dmg; Took 5 dmg (17 blocked) |
| 246 | 14 | `combat` | 265/270hp 40atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 8/10), [2]SPUR JAB(T1 5/7) | [0]*CANYON BRUTE 99/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (6/9,0/9) | `move 2` — (2,6-3,6) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 5 HP; Enemy cast CANYON BRUTE: HEAVY BLAST, BOUNTY HUNTER: SNIPE; Blocked 54 dmg |
| 247 | 14 | `combat` | 270/270hp +7shd 40atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 3/7) | [0]*CANYON BRUTE 99/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) | `tmove 0 4` — (2,6-3,6) 3D+3T | Enemy cast CANYON BRUTE: HEAVY BLAST, BOUNTY HUNTER: SNIPE, BOUNTY HUNTER: TONIC SWIG; Took 110 dmg (7 blocked) |
| 248 | 14 | `combat` | 160/270hp 40atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 1/7) | [0]*CANYON BRUTE 99/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) | `tmove 0 7` — (3,5-4,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 249 | 14 | `combat` | 160/270hp 40atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 1/7) | [0]*CANYON BRUTE 99/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) | `tmove 0 0` — (0,1-1,1) 3S +3star | (0,1-1,1) 3S +3star |
| 250 | 14 | `combat` | 160/270hp 40atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 4/7) | [0]*CANYON BRUTE 99/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) | `tmove 0 1` — (1,2-2,2) 3D | Cast SPUR JAB; Dealt 63 dmg; +1 EXTRA TURN |
| 251 | 14 | `combat` | 160/270hp 40atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 0/7) | [0]*CANYON BRUTE 36/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) | `tmove 0 4` — (4,1-4,2) 4C +TURN +4cactus | +1 EXTRA TURN |
| 252 | 14 | `combat` | 160/270hp 40atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 4/10), [2]SPUR JAB(T1 0/7) | [0]*CANYON BRUTE 36/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) | `tmove 0 4` — (2,1-2,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 36 dmg; KO'd CANYON BRUTE; Took 22 dmg |
| 253 | 14 | `combat` | 138/270hp 40atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 4/10), [2]SPUR JAB(T1 0/7) | [1]*BOUNTY HUNTER 210/210hp (0/9,3/9) | `tmove 1 8` — (5,1-5,2) 3X ~40dmg | Dealt 40 dmg |
| 254 | 14 | `combat` | 138/270hp 40atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 4/10), [2]SPUR JAB(T1 0/7) | [1]*BOUNTY HUNTER 170/210hp (0/9,6/9) | `tmove 1 3` — (3,3-3,4) 3S +3star | (3,3-3,4) 3S +3star |
| 255 | 14 | `combat` | 138/270hp 40atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 4/10), [2]SPUR JAB(T1 3/7) | [1]*BOUNTY HUNTER 170/210hp (3/9,6/9) | `tmove 1 2` — (5,0-5,1) 3D | Enemy cast BOUNTY HUNTER: TONIC SWIG; Took 22 dmg; Enemy healed 28 HP |
| 256 | 14 | `combat` | 116/270hp 40atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 4/10), [2]SPUR JAB(T1 3/7) | [1]*BOUNTY HUNTER 198/210hp (3/9,0/9) | `tmove 1 1` — (5,1-5,2) 3D | Enemy cast BOUNTY HUNTER: TONIC SWIG; Enemy healed 12 HP |
| 257 | 14 | `combat` | 116/270hp 40atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 4/10), [2]SPUR JAB(T1 3/7) | [1]*BOUNTY HUNTER 210/210hp (6/9,0/9) | `tmove 1 2` — (3,4-3,5) 3X ~40dmg+3G +3gold | Dealt 40 dmg; Enemy cast BOUNTY HUNTER: SNIPE; Took 48 dmg |
| 258 | 14 | `combat` | 68/270hp 40atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 4/10), [2]SPUR JAB(T1 3/7) | [1]*BOUNTY HUNTER 170/210hp (0/9,3/9) | `tmove 1 0` — (2,4-2,5) 3T | Took 22 dmg |
| 259 | 14 | `combat` | 46/270hp 40atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 7/10), [2]SPUR JAB(T1 3/7) | [1]*BOUNTY HUNTER 170/210hp (0/9,3/9) | `tmove 1 2` — (1,4-2,4) 4D+3C +TURN FIRE:TAKE_COVER | Cast TAKE COVER; Healed 104 HP; +1 EXTRA TURN |
| 260 | 14 | `combat` | 150/270hp +61shd 40atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 3/7) | [1]*BOUNTY HUNTER 170/210hp (0/9,3/9) | `tmove 1 2` — (2,4-2,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 116 dmg; Blocked 22 dmg |
| 261 | 14 | `combat` | 150/270hp +39shd 40atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 3/7) | [1]*BOUNTY HUNTER 54/210hp (0/9,3/9) | `tmove 1 7` — (5,5-6,5) 3S +3star | (5,5-6,5) 3S +3star |
| 262 | 14 | `combat` | 150/270hp +39shd 40atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 6/7) | [1]*BOUNTY HUNTER 54/210hp (0/9,6/9) | `tmove 1 2` — (1,7-2,7) 3X ~40dmg | Dealt 40 dmg; Enemy cast BOUNTY HUNTER: TONIC SWIG; Enemy healed 28 HP |
| 263 | 14 | `combat` | 150/270hp +39shd 40atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 6/7) | [1]*BOUNTY HUNTER 42/210hp (0/9,0/9) | `tmove 1 1` — (1,3-1,4) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 42 dmg; KO'd BOUNTY HUNTER; Cleared Lv 14 -> bounty_draft |
| 264 | 14 | `bounty_draft` | 150/270hp +39shd 40atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 2/7) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 15 (HP 150->218) |
| 265 | 15 | `combat` | 218/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 0/7) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 2` — (2,1-2,2) 4G +TURN +4gold | +1 EXTRA TURN |
| 266 | 15 | `combat` | 218/270hp 42atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 0/7) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 4` — [target 1] (3,3-4,3) 3G FIRE:SNAP_SHOT | Targeted [1] DYNAMITE KID; Cast SNAP SHOT; Dealt 132 dmg |
| 267 | 15 | `combat` | 218/270hp 42atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 0/7) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,3/10) · [1]*DYNAMITE KID 51/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 0` — (1,1-1,2) 3S +3star | Took 23 dmg |
| 268 | 15 | `combat` | 195/270hp 42atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 3/7) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,3/10) · [1]*DYNAMITE KID 51/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 4` — (5,3-6,3) 3T | Took 23 dmg |
| 269 | 15 | `combat` | 172/270hp 42atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10), [2]SPUR JAB(T1 3/7) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,3/10) · [1]*DYNAMITE KID 51/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 4` — (5,3-6,3) 3S +3star | Took 33 dmg |
| 270 | 15 | `combat` | 139/270hp 42atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 3/10), [2]SPUR JAB(T1 6/7) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,6/10) · [1]*DYNAMITE KID 51/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 1 2` — (0,3-1,3) 4S +TURN FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 51 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 271 | 15 | `combat` | 139/270hp 42atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 3/10), [2]SPUR JAB(T1 3/7) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,6/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 2 2` — [target 2] (3,0-3,1) 3X ~42dmg | Targeted [2] RATTLER BANDIT; Dealt 42 dmg |
| 272 | 15 | `combat` | 139/270hp 42atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 3/10), [2]SPUR JAB(T1 3/7) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,6/10) · [2]*RATTLER BANDIT 134/176hp (6/8) | `tmove 2 2` — (1,4-1,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 132 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 273 | 15 | `combat` | 121/270hp 42atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10), [2]SPUR JAB(T1 3/7) | [0]EL DIABLO - BANDIT BOSS 506/506hp (6/9,9/10) · [2]*RATTLER BANDIT 2/176hp (0/8) | `tmove 2 0` — (0,3-0,4) 3X ~42dmg | Dealt 2 dmg; KO'd RATTLER BANDIT; Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY; Took 104 dmg |
| 274 | 15 | `combat` | 17/270hp 42atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10), [2]SPUR JAB(T1 3/7) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,9/10) | `tmove 0 9` — (3,7-4,7) 3S +3star | (3,7-4,7) 3S +3star |
| 275 | 15 | `combat` | 17/270hp 42atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10), [2]SPUR JAB(T1 6/7) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,9/10) | `tmove 0 1` — (2,3-3,3) 3X ~42dmg | Dealt 42 dmg; Took 17 dmg; Defeated on Lv 15 |

<details>
<summary>Board States & Raw JSON Replies by Turn (275 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":10} -> move 10 | tok=876p(384c)+5o 480ms
  r0:CTDTDTTS r1:TCXGGTCT r2:SSDCGDGD r3:DTSCCSST r4:XXSTCCSC r5:CTCDXXCG r6:GCTDSDSG
#002 Lv01 T02 [combat] reply={"m":3} -> move 3 | tok=852p(384c)+5o 501ms
  r0:CTDTCSTG r1:TCXGDTDS r2:SSDCGTST r3:DTSCGDTD r4:XXSTCSTT r5:CTCDXXCG r6:GCTDSDGG
#003 Lv01 T03 [combat] reply={"m":1} -> move 1 | tok=788p(384c)+5o 408ms
  r0:DGCTCXSG r1:CTDGDTDS r2:TCXCGXST r3:DTDCGDTD r4:XXSTCSTT r5:CTCDXXCG r6:GCTDSDGG
#004 Lv01 T04 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=817p(384c)+9o 481ms
  r0:DSCTCXDG r1:CCDGDTSD r2:CTXCGXTT r3:DGDCGDTD r4:XXSTCSDT r5:CTCDXXCG r6:GCTDSDGG
#005 Lv01 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=798p(384c)+9o 471ms
  r0:DSCTGSDS r1:CCDGCDGX r2:CTXCGSDG r3:DGDCGXSD r4:XXSTCSTT r5:CTCDXXCG r6:GCTDSDGG
#006 Lv01 T06 [combat] reply={"m":0} -> move 0 | tok=851p(384c)+5o 492ms
  r0:DSCTTSDS r1:CCDCSDGX r2:CTXGTSDG r3:DGDTSXSD r4:XXSTCSTT r5:CTCDXXCG r6:GCTDSDGG
#007 Lv01 T07 [combat] reply={"m":5} -> move 5 | tok=866p(384c)+5o 422ms
  r0:GDXCTSDS r1:DSDTSDGX r2:CTXGTSDG r3:DGDTSXSD r4:XXSTCSTT r5:CTCDXXCG r6:GCTDSDGG
#008 Lv01 T08 [combat] reply={"m":4} -> move 4 | tok=894p(384c)+5o 468ms
  r0:GDXGTSDS r1:DSDGSDGX r2:CTXDGSDG r3:DGDGSXSD r4:XXSCCSTT r5:CTCDXXCG r6:GCTDSDGG
#009 Lv01 T09 [combat] reply={"m":5} -> move 5 | tok=986p(384c)+5o 493ms
  r0:GDXGTSDS r1:DSDCSDGX r2:CTXDDSDG r3:DGDDSXSD r4:XXSCCSTT r5:CTCDXXCG r6:GCTDSDGG
#010 Lv01 T10 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=886p(384c)+9o 409ms
  r0:GDXDXTCS r1:DSDGTSDX r2:CTXCSSGG r3:DGDDSXSD r4:XXSCCSTT r5:CTCDXXCG r6:GCTDSDGG
#011 Lv01 T11 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=822p(384c)+9o 463ms
  r0:GDXDDGCS r1:DSDGXSCX r2:CTXCTSDG r3:DGDDSTGD r4:XXSCCXTT r5:CTCDXXCG r6:GCTDSDGG
#012 Lv01 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=774p(384c)+9o 899ms
  r0:GDSGCGCS r1:DSXGXSCX r2:CTXCTSDG r3:DGDDSTGD r4:XXSCCXTT r5:CTCDXXCG r6:GCTDSDGG
#013 Lv01 T13 [combat] reply={"m":3} -> move 3 | tok=819p(384c)+5o 395ms
  r0:DGSGXTGS r1:GGTDXSCX r2:CSGXTDDG r3:GTGCTGGD r4:XSSCCXTT r5:CTCDXXCG r6:GCTDSDGG
#014 Lv01 T14 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=796p(384c)+9o 508ms
  r0:DGSGXDXS r1:GGTDGTGX r2:CSGTDSDC r3:GTGCTGXD r4:XSSCCXTT r5:CTCDXXCG r6:GCTDSDGG
#015 Lv01 T15 [combat] reply={"m":0} -> move 0 | tok=873p(384c)+5o 477ms
  r0:DGSGTCTC r1:GGTDXDXT r2:CSGTDGTS r3:GTGCTSDC r4:XSSCCDGD r5:CTCDXSCG r6:GCTDSDGG
#016 Lv01 T15 [bounty_draft] reply={"p":1} -> pick 1 | tok=662p(384c)+5o 408ms
#017 Lv02 T01 [combat] reply={"m":2} -> move 2 | tok=820p(384c)+5o 416ms
  r0:GXTXTCCX r1:GCTXDSDS r2:XTSDGCXS r3:TSGSSCDT r4:CSGGXDGT r5:SDCDXSSC r6:GXGSSCTT
#018 Lv02 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=873p(384c)+9o 704ms
  r0:GXCTGCCX r1:GXTXTSDS r2:XCTXDCXS r3:TTGDGCDT r4:CSGGXDGT r5:SDCDXSSC r6:GXGSSCTT
#019 Lv02 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=789p(384c)+9o 582ms
  r0:GGDTGCCX r1:GSSXTSDS r2:CTCXDCXS r3:TGCDGCDT r4:CSGGXDGT r5:SDCDXSSC r6:GXGSSCTT
#020 Lv02 T04 [combat] reply={"m":10} -> move 10 | tok=1017p(384c)+5o 483ms
  r0:XSDDTXGX r1:GSTTGXDS r2:CTTXTTXS r3:TGSXDSDT r4:CSDDXDGT r5:SDSDXSSC r6:GXGSSCTT
#021 Lv02 T05 [combat] reply={"m":2} -> move 2 | tok=885p(384c)+5o 389ms
  r0:XXDCSDGX r1:GSSCTXDS r2:CSDDGXXS r3:TGTXTTDT r4:CSSXXSGT r5:SDSDXSSC r6:GXGSSCTT
#022 Lv02 T06 [combat] reply={"m":6} -> move 6 | tok=932p(384c)+5o 444ms
  r0:GTCSDDCX r1:GDTDSXTS r2:CSDCTGGS r3:TGCDCXDT r4:CSSXSSGT r5:SDSDGSSC r6:GXGSSCTT
#023 Lv02 T07 [combat] reply={"m":1} -> move 1 | tok=788p(384c)+5o 451ms
  r0:GTCCXSCX r1:GDTGDXTS r2:CSDSDDGS r3:TGCDSXDT r4:CSXCTGGT r5:SDSDCXSC r6:GXGDGCTT
#024 Lv02 T08 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=750p(384c)+9o 414ms
  r0:GTTCGGCX r1:GDCCXSTS r2:CSTGDXGS r3:TGCSSXDT r4:CSXCTGGT r5:SDSDCXSC r6:GXGDGCTT
#025 Lv02 T09 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=789p(384c)+9o 485ms
  r0:GTTSDGDX r1:GDCCGCTS r2:CSTCXXGS r3:TGCGDXDT r4:CSXCTGGT r5:SDSDCGSC r6:GXGDGCTT
#026 Lv02 T10 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=826p(384c)+9o 519ms
  r0:GTTCDGDX r1:GDCTGCTS r2:CSTTXXGS r3:TGGXDXDT r4:CSXSTGGT r5:SDSDCGSC r6:GXGDGCTT
#027 Lv02 T11 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=915p(384c)+9o 511ms
  r0:GTSGTCGX r1:GDTXTGDS r2:CSTTGCTS r3:TGGTTXDT r4:CSXSTGGT r5:SDSDCGSC r6:GXGDGCTT
#028 Lv02 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=746p(384c)+9o 483ms
  r0:GTCXTXDX r1:GDSGTCGS r2:CSTXDGDS r3:TGGTGCTT r4:CSXSTXDT r5:SDSDCGSC r6:GXGDGCTT
#029 Lv02 T12 [bounty_draft] reply={"p":1} -> pick 1 | tok=661p(384c)+5o 473ms
#030 Lv03 T01 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=858p(512c)+9o 406ms
  r0:SGTTSGSS r1:GTXCSSTC r2:CSDTDCGC r3:XSSGTDXT r4:XCGXCXXC r5:TTSCXCDX r6:GGXSTTSD
#031 Lv03 T02 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=821p(384c)+9o 407ms
  r0:SGTTGCXS r1:GTXCCXSC r2:CSDTSGTC r3:XSSCSSGT r4:XCGTDCXC r5:TTSGTDDX r6:GGXSTTSD
#032 Lv03 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=836p(384c)+9o 589ms
  r0:SGTTXGXS r1:GTXTCCSC r2:CSDXGXTC r3:XSCDSGGT r4:XCGDDCXC r5:TTSGTDDX r6:GGXSTTSD
#033 Lv03 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=839p(384c)+9o 395ms
  r0:SXGTCTTS r1:GGXTXGXC r2:CSDXCCSC r3:XSCDSXTT r4:XCGDDCXC r5:TTSGTDDX r6:GGXSTTSD
#034 Lv03 T05 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=829p(384c)+9o 400ms
  r0:SDGCCSGS r1:SXXTXTTC r2:CSDTCGXS r3:XSCDSXTT r4:XCGDDCXC r5:TTSGTDDX r6:GGXSTTSD
#035 Lv03 T06 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=812p(384c)+9o 403ms
  r0:STTDXDGS r1:SDGCSCTC r2:CSDTGSGS r3:XSCSSGXT r4:XCGDSCTC r5:TTSGTDDX r6:GGXSTTSD
#036 Lv03 T07 [combat] reply={"m":2} -> move 2 | tok=797p(384c)+5o 375ms
  r0:SXXTGTGS r1:SDGDTGGC r2:CSDCXDTS r3:XSCTSCXT r4:XCGDSCTC r5:TTSGTDDX r6:GGXSTTSD
#037 Lv03 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=758p(384c)+9o 504ms
  r0:SGXSDDTS r1:DXGDCSGC r2:CDDCXDTS r3:XXCTSCXT r4:XCGDSCTC r5:TTSGTDDX r6:GGXSTTSD
#038 Lv03 T09 [combat] reply={"m":0} -> move 0 | tok=745p(384c)+5o 395ms
  r0:SGXSTDDS r1:DXGSCSDC r2:CDDCXDTS r3:XXCTSCTX r4:XCGDSCGC r5:TTSGTDDX r6:GGXSTTSD
#039 Lv03 T10 [combat] reply={"m":8} -> move 8 | tok=838p(384c)+5o 392ms
  r0:TTXDTDDS r1:TSGSCSDC r2:SCGCXDTS r3:CXCTSCTX r4:SCGDSCGC r5:TTSGTDDX r6:GGXSTTSD
#040 Lv03 T11 [combat] reply={"m":5} -> move 5 | tok=803p(384c)+5o 424ms
  r0:CDSDTDDS r1:TSXDCSDC r2:TTDSXDTS r3:SSTTSCTX r4:SXXDSCGC r5:TTSGTDDX r6:GGXSTTSD
#041 Lv03 T12 [combat] reply={"m":10} -> move 10 | tok=848p(384c)+5o 576ms
  r0:SSTDCCDS r1:SGCGSDDC r2:CDDTTSTS r3:SXDSCDTX r4:SXXDDCGC r5:TTCGGDDX r6:GGXSSTSD
#042 Lv03 T13 [combat] reply={"m":4} -> move 4 | tok=807p(384c)+5o 389ms
  r0:SDXTGDDS r1:SSCXTGDC r2:CGCXCXTS r3:SXTGDSTX r4:SXDGSCGC r5:TTXTTDCX r6:GXCSCSTD
#043 Lv03 T14 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=795p(384c)+9o 507ms
  r0:TSDDTDDS r1:DSDTGGDC r2:SCXTTXTS r3:DGCXCSTX r4:TDTGDCGC r5:TSDGSDCX r6:GGCSCSTD
#044 Lv03 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=775p(384c)+9o 486ms
  r0:TSDSXSGS r1:DSDTGTXS r2:SCXSTGDC r3:DGCXCXTS r4:TDTGDSTX r5:TSDGSDGX r6:GGCSCSTD
#045 Lv03 T15 [bounty_draft] reply={"p":1} -> pick 1 | tok=661p(384c)+5o 462ms
#046 Lv04 T01 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=929p(384c)+9o 436ms
  r0:SSDXDDTS r1:STXTGCDS r2:XCTTSSTT r3:TGSXGTTS r4:CSCGGXSD r5:GCDTCGGX r6:TCGTCGGD
#047 Lv04 T02 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=868p(384c)+9o 376ms
  r0:STGCDXCS r1:SSDXGDTG r2:XCXTSCDD r3:TGSXGSTC r4:CSCGGXST r5:GCDTCGGX r6:TCGTCGGD
#048 Lv04 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=809p(384c)+9o 402ms
  r0:STGXDSSC r1:SSDTGXCS r2:XCTCSGTG r3:TGSCGXTC r4:CSCGXDST r5:GCDTCCGX r6:TCGTCSGD
#049 Lv04 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=825p(384c)+9o 404ms
  r0:SGGXDDTC r1:STDTGXCC r2:XCTCSGTG r3:TTSCGXTC r4:CSSGXDST r5:GCDTCCGX r6:TGGTCSGD
#050 Lv04 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=794p(384c)+9o 483ms
  r0:SGGXSDCC r1:STDTGXCC r2:XCTCSGDG r3:TTSCGCSC r4:CSSGXDST r5:GCDTCCGX r6:TGGTCSGD
#051 Lv04 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=743p(384c)+9o 395ms
  r0:SGSDXXCC r1:SCTTSDCC r2:XCDDSGDG r3:TTSDGCSC r4:CSSGXDST r5:GCDTCCGX r6:TGGTCSGD
#052 Lv04 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=821p(384c)+9o 431ms
  r0:SSXDXXCC r1:SGSGSDCC r2:XCTTSGDG r3:TCDDGCSC r4:CTSSXDST r5:GSSDCCGX r6:TCDDCSGD
#053 Lv04 T08 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=870p(384c)+9o 497ms
  r0:STDXSCTS r1:SGDGDDCC r2:XCTTGGDG r3:TCDDGCSC r4:CTSSXDST r5:GSSDCCGX r6:TCDDCSGD
#054 Lv04 T09 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=840p(384c)+9o 472ms
  r0:SXCTSCGG r1:STGSXDGS r2:XGDGSTTG r3:TCTSGCSC r4:CCDSXDST r5:GTSXCCGX r6:TCDTCSGD
#055 Lv04 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=801p(384c)+9o 425ms
  r0:SXCXSCGG r1:STGTXDGS r2:XGDGGTTG r3:TCTCGCSC r4:CCDTXDST r5:GTSXCCGX r6:TCDTCSGD
#056 Lv04 T11 [combat] reply={"m":0} -> move 0 | tok=817p(384c)+5o 462ms
  r0:SCDSXCGG r1:SXCXSDGS r2:XTDTXTTG r3:TCTCGCSC r4:CCDTXDST r5:GTSXCCGX r6:TCDTCSGD
#057 Lv04 T12 [combat] reply={"m":1} -> move 1 | tok=846p(384c)+5o 392ms
  r0:SCDCCXGG r1:SXCSGCGS r2:XTDSSDTG r3:TCTTGTSC r4:CCDTXDST r5:GTSXCCGX r6:TCDTCSGD
#058 Lv04 T13 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=879p(384c)+9o 444ms
  r0:SXXDCXGG r1:SXGSGCGS r2:XTTSSDTG r3:TCTTGTSC r4:CCDTXDST r5:GTSXCCGX r6:TCDTCSGD
#059 Lv04 T14 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=868p(384c)+9o 482ms
  r0:XCXSCXGG r1:SXXDGCGS r2:SXGSSDTG r3:XCTSGTSC r4:CCDTXDST r5:GTSXCCGX r6:TCDTCSGD
#060 Lv04 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=714p(384c)+9o 484ms
  r0:CCXSCXSG r1:SDXDGCDS r2:SGGSSDCT r3:XCTSGTSC r4:CCDTXDST r5:GTSXCCGX r6:TCDTCSGD
#061 Lv04 T16 [combat] reply={"m":8} -> move 8 | tok=841p(384c)+5o 405ms
  r0:CCXCCXSG r1:SDXGGCDS r2:SGGSSDCT r3:XCTDGTSC r4:CCTCXDST r5:GTSXCCGX r6:TCDTCSGD
#062 Lv04 T17 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=824p(384c)+9o 426ms
  r0:XDXCGSSG r1:SDGTCXDS r2:SGDCSCCT r3:XCDGGDSC r4:CCXSSTST r5:GSGDGDGX r6:TCDTCSGD
#063 Lv04 T18 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=820p(384c)+9o 458ms
  r0:XDXGDTCX r1:SDGCGGDG r2:SGDTSXDT r3:XCDGGDSC r4:CCXSSTST r5:GSGDGDGX r6:TCDTCSGD
#064 Lv04 T19 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=763p(384c)+9o 494ms
  r0:XDSGDTCX r1:SDXCDTDG r2:SGDTSXDT r3:XCDGGDSC r4:CCXSSTST r5:GSGDGDGX r6:TCDTCSGD
#065 Lv04 T20 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=765p(384c)+9o 382ms
  r0:XDGXGCCX r1:SXSGDTDG r2:SGDCDTDT r3:XCSTSXSC r4:CCXGGDTT r5:GSGDGDGX r6:TCDTCSGD
#066 Lv04 T20 [bounty_draft] reply={"p":2} -> pick 2 | tok=655p(384c)+5o 412ms
#067 Lv05 T01 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=779p(384c)+9o 397ms
  r0:CXTCTXDT r1:XDTXCTSD r2:STCSXXSC r3:GTXDDGDX r4:GXGSSCTT r5:SCDXDGDC r6:STTCXSDS
#068 Lv05 T02 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=808p(384c)+9o 412ms
  r0:CXCTXGDT r1:XDTCSXSD r2:STTSTTSC r3:GTXDDGDX r4:GXGSSCTT r5:SCDXDGDC r6:STTCXSDS
#069 Lv05 T03 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=805p(384c)+9o 477ms
  r0:CXSTSDDT r1:XDDTXGSD r2:STSCSXSC r3:GXCSTTGX r4:GXGSSCTT r5:SCDXDGDC r6:STTCXSDS
#070 Lv05 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=776p(384c)+9o 402ms
  r0:CXSSGDDX r1:XDDTSTGT r2:STCGXGTC r3:GXCTSXDX r4:GXGTSCGT r5:SCDXDGDC r6:STTCXSDS
#071 Lv05 T05 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=785p(384c)+9o 493ms
  r0:CCGDTCDX r1:XXGDGDGT r2:STCXXTTC r3:GXCDSXDX r4:GXGSSCGT r5:SCDXDGDC r6:STTCXSDS
#072 Lv05 T06 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=758p(384c)+9o 410ms
  r0:GCTSSTDX r1:CCGDTCGT r2:STCXGDTC r3:GXCCSTDX r4:GXGSSCGT r5:SCDXDGDC r6:STTCXSDS
#073 Lv05 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=748p(384c)+9o 479ms
  r0:GCSCXTDX r1:CGTDTCST r2:STDXGDCC r3:GXTCSTDX r4:GXGSSCGT r5:SCDXDGTC r6:STTCXSGS
#074 Lv05 T08 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=808p(384c)+9o 385ms
  r0:GCSCCTCC r1:CGDCXTDX r2:STDXGDST r3:GXTCSTDX r4:GXGSSCGT r5:SCDXDGTC r6:STTCXSGS
#075 Lv05 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=823p(384c)+9o 411ms
  r0:GCSTCTTC r1:CGDGXTTX r2:STDTGSCT r3:GXTXSTCX r4:GXGSSCGT r5:SCDXDGTC r6:STTCXSGS
#076 Lv05 T10 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=901p(384c)+9o 496ms
  r0:GCSCXTTC r1:CGDGXTTX r2:STDTTGCT r3:GXTXSTCX r4:GXGSXCGT r5:SCDXDGTC r6:STTCXSGS
#077 Lv05 T11 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=941p(384c)+9o 405ms
  r0:GCSCTXSC r1:CGDGGTTX r2:STDTTGCT r3:GXTXDTCX r4:GXGSDCGT r5:SCDDTGTC r6:STTCSSGS
#078 Lv05 T12 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=850p(384c)+9o 493ms
  r0:GTCTGSGD r1:CCSGXTSX r2:SGDCTXCT r3:GXDXDTCX r4:GXGSDCGT r5:SCDDTGTC r6:STTCSSGS
#079 Lv05 T13 [combat] reply={"m":7} -> move 7 | tok=813p(384c)+5o 395ms
  r0:XDGTGSGD r1:GTSGXTSX r2:TSDCTXCT r3:GXDXDTCX r4:CXGSDCGT r5:SCDDTGTC r6:STTCSSGS
#080 Lv05 T14 [combat] reply={"m":2} -> move 2 | tok=784p(384c)+5o 476ms
  r0:XDSTSXSD r1:GTGTCCSC r2:TSSGSXCD r3:GXDCXSGD r4:CXDXGTSX r5:SCGSDCGT r6:STTCTGTG
#081 Lv05 T15 [combat] reply={"m":9} -> move 9 | tok=860p(384c)+5o 563ms
  r0:XDSTXDDT r1:GTGTTDDS r2:TSSGSTSX r3:GXDCXSGS r4:CXDXGTSX r5:SCGSDCGT r6:STTCTGTG
#082 Lv05 T16 [combat] reply={"m":0} -> move 0 | tok=837p(384c)+5o 457ms
  r0:XDDSGTTC r1:GTSTGCTC r2:TSGTXDDT r3:GXSGTDDS r4:CDDCSTSX r5:SCGSGSGS r6:STTCDCSX
#083 Lv05 T17 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=810p(384c)+9o 496ms
  r0:XDGSGTTC r1:GTGTGCTD r2:TGCTXDDS r3:GXDGTDDC r4:CDDCSTXC r5:SCGSGSGT r6:STTCDCSX
#084 Lv05 T18 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=776p(384c)+9o 400ms
  r0:TSTSGSCD r1:XDGTGTTC r2:TTCTXCTS r3:GXDGTDDC r4:CDDCSTXC r5:SCGSGSGT r6:STTCDCSX
#085 Lv05 T19 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=752p(384c)+9o 484ms
  r0:TSTDXTCD r1:XDGSGTCC r2:TTCDCSTS r3:GXDTXCDC r4:CDDGTDXC r5:SCGCGTGT r6:STTCDCSX
#086 Lv05 T19 [power_draft] reply={"p":2} -> pick 2 | tok=693p(384c)+5o 405ms
#087 Lv06 T01 [combat] reply={"m":4} -> move 4 | tok=1036p(384c)+5o 562ms
  r0:SGTGDSCG r1:TCSDDXCS r2:TGGXGSST r3:DGCGTGCS r4:TDCCXXGC r5:SDTXCCGG r6:DSCDDSCD
#088 Lv06 T02 [combat] reply={"m":6} -> move 6 | tok=990p(384c)+5o 421ms
  r0:SXXGSGDG r1:TGTGXSTS r2:TCSDTXDT r3:DGCXCGDS r4:TDCCXXGC r5:SDTXCCGG r6:DSCDDSCD
#089 Lv06 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=869p(384c)+9o 500ms
  r0:SXGSDGXG r1:TGXSCSCS r2:TCTXGXST r3:DGCGSDDS r4:TDCGXXTC r5:SDTDTCDG r6:DSCDDSCD
#090 Lv06 T04 [combat] reply={"m":6} -> move 6 | tok=884p(384c)+5o 498ms
  r0:SCGSDGGC r1:TDXSCGXG r2:TCTXGXCT r3:GXCGSDDS r4:TGCGXXTC r5:SCTDTCDG r6:DSCDDSCD
#091 Lv06 T05 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=912p(384c)+9o 403ms
  r0:SSGTDGGC r1:TCGSCGXG r2:TDDSGXCT r3:GCDXSDDS r4:TXXGXXTC r5:STXDTCDG r6:DSTDDSCD
#092 Lv06 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=956p(384c)+9o 462ms
  r0:SGCSGDGC r1:TSGTDGXG r2:TCGSCGCT r3:GDDSGXDS r4:TCDGSDTC r5:STXDTCDG r6:DSTDDSCD
#093 Lv06 T07 [combat] reply={"m":3} -> move 3 | tok=852p(384c)+5o 407ms
  r0:SCTSGDCC r1:TSDTDDXG r2:TCCSCGCT r3:GDDSGXDS r4:TCDGSDTC r5:STXDTCDG r6:DSTDDSCD
#094 Lv06 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=744p(384c)+9o 427ms
  r0:XCTTGDCC r1:SDGSDDXG r2:CCSTTGCT r3:SDGXGXDS r4:GCSGSDTC r5:SXXDTCDG r6:DSXDDSCD
#095 Lv06 T09 [combat] reply={"m":1} -> move 1 | tok=881p(384c)+5o 558ms
  r0:XDGCXDCC r1:SCDXGDXG r2:CDTTDGCT r3:SCGSTXDS r4:GDSTSDTC r5:SCSDTCDG r6:DSXDDSCD
#096 Lv06 T10 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=885p(384c)+9o 423ms
  r0:XTSCCDCC r1:SXGCXDXG r2:DCDXGGCT r3:SDGSDXDS r4:GDSTSDTC r5:SCSDTCDG r6:DSXDDSCD
#097 Lv06 T11 [combat] reply={"m":5} -> move 5 | tok=937p(384c)+5o 490ms
  r0:XTGDTXCC r1:SXSTXDXG r2:DCGCCDCT r3:SDDCGGDS r4:GDGTDDTC r5:SCSDTCDG r6:DSXDDSCD
#098 Lv06 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=843p(384c)+9o 483ms
  r0:XTGDTSCC r1:SXSTXTXG r2:DCGCCDCT r3:SDDCGTGS r4:GDGTDXTC r5:SCSDTCDG r6:DSXDDSCD
#099 Lv06 T13 [combat] reply={"m":7} -> move 7 | tok=895p(384c)+5o 377ms
  r0:CCXCDGCC r1:XTGDXSXG r2:SXSCCDCT r3:DCGCGTGS r4:SDDTDXTC r5:GDGDTCDG r6:DCXDDSCD
#100 Lv06 T14 [combat] reply={"m":1} -> move 1 | tok=839p(384c)+5o 413ms
  r0:CSSDDGCC r1:XCXSXSXG r2:STGCCDCT r3:DXSCGTGS r4:SCGDTXTC r5:GDGCTCDG r6:DCXCDSCD
#101 Lv06 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=799p(384c)+9o 402ms
  r0:CXTSDGCC r1:XCSDXSXG r2:STTCCDCT r3:DXSCGTGS r4:SCXDTXTC r5:GDSCTCDG r6:DCXCDSCD
#102 Lv06 T16 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=761p(384c)+9o 398ms
  r0:CXTGTXCC r1:XCSDSGXG r2:STTXXSDT r3:DXSCGTGS r4:SCXDTXTC r5:GDSCTCDG r6:DCXCDSCD
#103 Lv06 T17 [combat] reply={"m":0} -> move 0 | tok=836p(384c)+5o 376ms
  r0:CXCGTXCC r1:XCXDSGXG r2:STGSXSDT r3:DXTGGTGS r4:SCSDTXTC r5:GDTSTCDG r6:DCSDDSCD
#104 Lv06 T18 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=878p(384c)+9o 509ms
  r0:DDTXSGSC r1:CTCGTXXG r2:STGDXGDT r3:DXTGGTGS r4:SCSDTXTC r5:GDTSTCDG r6:DCSDDSCD
#105 Lv06 T19 [combat] reply={"m":4} -> move 4 | tok=850p(384c)+5o 515ms
  r0:DDTCXSXC r1:CTCXSGSG r2:STGGTXXT r3:DXTDXTDS r4:SCSDTXTC r5:GDTSTCDG r6:DCSDDSCD
#106 Lv06 T19 [bounty_draft] reply={"p":2} -> pick 2 | tok=678p(384c)+5o 374ms
#107 Lv07 T01 [combat] reply={"m":5} -> move 5 | tok=913p(384c)+5o 416ms
  r0:GSSTCXTG r1:XSGCGTSD r2:CGXXDCXD r3:GCTDTTDT r4:GGTCXCDD r5:DTSDCTGT r6:TGDXTTCT
#108 Lv07 T02 [combat] reply={"m":0} -> move 0 | tok=884p(384c)+5o 479ms
  r0:GSSTCGXC r1:XSGCCXTT r2:CGXXGTSC r3:GCTDDCXG r4:GGTCXCDG r5:DTSDCTGT r6:TGDXTTCT
#109 Lv07 T03 [combat] reply={"m":3} -> move 3 | tok=881p(384c)+5o 405ms
  r0:GSSTCTGX r1:XSGCCGXC r2:CGXXGSTS r3:GCTDDCGT r4:GGTCXCDG r5:DTSDCTGT r6:TGDXTTCT
#110 Lv07 T04 [combat] reply={"t":0,"m":12} -> tmove 0 12 | tok=988p(384c)+9o 387ms
  r0:GSSXCDGX r1:XSGGXSXC r2:CGXTCTTS r3:GCTCCGGT r4:GGTXGSCG r5:DTSDXTGT r6:TGDXTTCT
#111 Lv07 T05 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=1174p(384c)+9o 438ms
  r0:TGGSSDGX r1:XSGGTSXC r2:CGXDCTTS r3:GCTXXGGT r4:GGTGGSCG r5:DTSTDTGT r6:TGDCTTCT
#112 Lv07 T06 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=1074p(384c)+9o 465ms
  r0:TDSDGTXX r1:XGCDSGGC r2:CSGXGSXS r3:GCTDSGGT r4:GGTGGSCG r5:DTSTDTGT r6:TGDCTTCT
#113 Lv07 T07 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=1045p(384c)+9o 516ms
  r0:TDSSGCXX r1:XGCDCCGC r2:CSGTDDXS r3:GCTXGTGT r4:GGTGSGCG r5:DTSTDTGT r6:TGDCTTCT
#114 Lv07 T08 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=1027p(384c)+9o 481ms
  r0:TDTSTTXD r1:XGCDTTCC r2:CSGTGCCS r3:GCTDCTGT r4:GGTGSDCG r5:DTSTDTGT r6:TGDCTDCT
#115 Lv07 T09 [combat] reply={"m":5} -> move 5 | tok=977p(384c)+5o 393ms
  r0:XDGSGTXD r1:TDTSTGXD r2:XGCDGSCS r3:CSGDCXGT r4:GCTTSTCG r5:DTSTTCGT r6:TGDCTTCT
#116 Lv07 T10 [combat] reply={"m":7} -> move 7 | tok=881p(384c)+5o 389ms
  r0:XDSGSTXD r1:TDGSTGXD r2:XGTSCSCS r3:CSCDGXGT r4:GCGDTSCG r5:DTSTGCGT r6:TGDCCTCT
#117 Lv07 T11 [combat] reply={"m":4} -> move 4 | tok=874p(384c)+5o 603ms
  r0:XDSSXCDD r1:TDGGSTXD r2:XGTSTGXS r3:CSCSCSCT r4:GCGDGXGG r5:DTSDTSCT r6:TGDTGTGT
#118 Lv07 T12 [combat] reply={"m":17} -> move 17 | tok=1023p(384c)+5o 401ms
  r0:CTSTTCDD r1:XTCSXTXD r2:TDGGTGXS r3:XGTGCSCT r4:GSGDGXGG r5:DTSDTSCT r6:TGDTGTGT
#119 Lv07 T13 [combat] reply={"m":6} -> move 6 | tok=958p(384c)+5o 388ms
  r0:CTSXTCDD r1:XTCGXTXD r2:DSGSTGXS r3:XGTTCSCT r4:GSGSGXGG r5:DTSGTSCT r6:TGTGGTGT
#120 Lv07 T14 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=836p(384c)+9o 411ms
  r0:SXSCXCSX r1:TXTDCGDD r2:CGGDDSXC r3:DTCSXCXS r4:XTTDGTCD r5:GSSGSSCD r6:DGCSCSGS
#121 Lv07 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=792p(384c)+9o 498ms
  r0:SGCDTCSX r1:TXSCXCDD r2:CCTDCGXC r3:DGGDDSXS r4:XTCSXCCD r5:GTTDGTCD r6:DGCGCSGS
#122 Lv07 T16 [combat] reply={"m":0} -> move 0 | tok=736p(384c)+5o 497ms
  r0:SGCTTXSX r1:TXSCXSDD r2:CCTSGDXC r3:DGGCDSXS r4:XTCSXCCD r5:GTTDGTCD r6:DGCGCSGS
#123 Lv07 T17 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=739p(384c)+9o 494ms
  r0:SGCTTGDC r1:TXSCDXXG r2:CCTSTXGG r3:DGGCDGSD r4:XTCSXTCS r5:GTTDGTCC r6:DGCGCSGS
#124 Lv07 T18 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=841p(384c)+9o 402ms
  r0:SGCCGDGT r1:TXSCDGDC r2:CCTSTGXG r3:DGGCDSSD r4:XTCSTGCS r5:GTTDGTCC r6:DGCGCSGS
#125 Lv07 T19 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=870p(384c)+9o 441ms
  r0:SGCCDDCT r1:TXSCSSCT r2:CCTSTCGC r3:DGGCDGXG r4:XTCSTGCD r5:GTTDGTCC r6:DGCGCSGS
#126 Lv07 T19 [bounty_draft] reply={"p":2} -> pick 2 | tok=680p(384c)+5o 930ms
#127 Lv08 T01 [combat] reply={"m":8} -> move 8 | tok=977p(384c)+5o 411ms
  r0:SDCXDCGS r1:TGGXTGCX r2:XXSTTXTC r3:SGCDGXDC r4:SGSGGCXG r5:XSSDDGDX r6:DDGCDCDX
#128 Lv08 T02 [combat] reply={"m":3} -> move 3 | tok=971p(384c)+5o 413ms
  r0:GXDSCSGS r1:SSCXDGCX r2:TSGSTCTC r3:SCCTTSDC r4:SDSDGCCG r5:XSSDDGDX r6:DDGCDCDX
#129 Lv08 T03 [combat] reply={"m":1} -> move 1 | tok=880p(384c)+5o 482ms
  r0:DXDSCSGS r1:CSCXDGCX r2:XTGSTCTC r3:TCCTTSDC r4:GDSDGCCG r5:XSSDDGDX r6:DDGCDCDX
#130 Lv08 T04 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=872p(384c)+9o 426ms
  r0:DXDSCSGC r1:CSCXDSTS r2:XTGSTGSX r3:TCCTTSXC r4:GDSDGCGG r5:XSSDDGTX r6:DDGCDCCX
#131 Lv08 T05 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=870p(384c)+9o 477ms
  r0:DXDSGDXT r1:CSCXCSGC r2:XTGSDSTS r3:TCCTTGSX r4:GDSDTSXC r5:XSSDDCTX r6:DDGCDCCX
#132 Lv08 T06 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=957p(384c)+9o 481ms
  r0:DXDSGDXD r1:CSCXCSGD r2:XTGSDSTS r3:TCCTTGSD r4:GDSDTSCT r5:XSSDDCTC r6:DDGCDCCS
#133 Lv08 T07 [combat] reply={"m":15} -> move 15 | tok=1022p(384c)+5o 414ms
  r0:DXDSGDXD r1:CSCXCCGD r2:XTGSDGTS r3:TCCTTDGD r4:GDSDTDCT r5:XSSDDCTC r6:DDGCDCCS
#134 Lv08 T08 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=930p(384c)+9o 492ms
  r0:DTCSTSCD r1:CXTGTCXD r2:XSDDGDGS r3:TTGTDGTD r4:GCCSTDGT r5:XDSXTDCC r6:DDGTDCTS
#135 Lv08 T09 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=1007p(384c)+9o 502ms
  r0:DTDDXXCD r1:CXCSTSXD r2:XSTGTCGS r3:TTGTGGTD r4:GCCSTDGT r5:XDSXTDCC r6:DDGTDCTS
#136 Lv08 T10 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=975p(384c)+9o 467ms
  r0:DTDDXXCD r1:CXCSXSXD r2:XSTGCCGS r3:TTGGXGTD r4:GCCSGDGT r5:XDSXXDCC r6:DDGTDCTS
#137 Lv08 T11 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=864p(384c)+9o 419ms
  r0:DGDSTCSD r1:DTCDGGCD r2:CXDSXSGS r3:XSCGCCTD r4:GCCSXDGT r5:XDSXXDCC r6:DDGTDCTS
#138 Lv08 T12 [combat] reply={"m":13} -> move 13 | tok=979p(384c)+5o 385ms
  r0:DGDSGDXD r1:DTCDDCSD r2:CXDSCSCS r3:XSCGSCTD r4:GCCSTDGT r5:XDSXCDCC r6:DDGTDCTS
#139 Lv08 T13 [combat] reply={"m":8} -> move 8 | tok=925p(384c)+5o 503ms
  r0:DGDSSXGT r1:DTCDGDXD r2:CXDSDCSD r3:XSCGCSCS r4:GCCSSCTD r5:XDSXTDGT r6:DDGTDDTS
#140 Lv08 T14 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=826p(384c)+9o 500ms
  r0:DGDCGSXX r1:DTCSTDSC r2:CXDDSXSD r3:XSCSGCGC r4:GCCGCDTG r5:XDSXTDGX r6:DDGTDCTS
#141 Lv08 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=844p(384c)+9o 384ms
  r0:DGTCGDXX r1:DTXSTDSC r2:CXCDSXSD r3:XSDSGSGC r4:GCDGCDTG r5:XDSXTXGX r6:DDGTCCTS
#142 Lv08 T16 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=849p(384c)+9o 522ms
  r0:DGDTGDXX r1:DGGCSDSC r2:CXGCSXSD r3:XSTSGSGC r4:GCXGCDTG r5:XDSXTXGX r6:DDGTCCTS
#143 Lv08 T17 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=816p(384c)+9o 465ms
  r0:DTXTCXCG r1:DGDXCDSC r2:CXGCSGSD r3:XSTCGTGC r4:GCXGCXTG r5:XDSXTXGX r6:DDGTCCTS
#144 Lv08 T18 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=789p(384c)+9o 514ms
  r0:DTXDGDCG r1:DGDTCDSC r2:CXGSSGSD r3:XSTTGTGC r4:GCXGCXTG r5:XDSXTXGX r6:DDGTCCTS
#145 Lv08 T19 [combat] reply={"m":10} -> move 10 | tok=887p(384c)+5o 400ms
  r0:DTXTTSXG r1:DGDDGDDC r2:CXGTCTTD r3:XSTTGTTC r4:GCXGCXCT r5:XDSXTXSX r6:DDGTCCTS
#146 Lv08 T20 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=868p(384c)+9o 503ms
  r0:DTXTTSXD r1:DGDDGCXG r2:CXGTCGGD r3:XSTTGSTC r4:GCXGCDDC r5:XDSXTTSX r6:DDGTCCTS
#147 Lv08 T21 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=853p(384c)+9o 481ms
  r0:DXDTTXSD r1:DGDDGCXG r2:CXGTCGGD r3:XSTTGSTC r4:GCXGCDDC r5:XDSXTTSX r6:DDGTCCTS
#148 Lv08 T22 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=842p(384c)+9o 433ms
  r0:DSCCTXSD r1:GXDDGCXG r2:CXGXCGGD r3:XSTDGSTC r4:GCXGCDDC r5:XDSXTTSX r6:DDGTCCTS
#149 Lv08 T23 [combat] reply={"m":1} -> move 1 | tok=866p(384c)+5o 457ms
  r0:DGSSTXSD r1:GTCCGCXG r2:CTGXCGGD r3:SSTDGSTC r4:GCXGCDDC r5:XDSXTTSX r6:DDGTCCTS
#150 Lv08 T24 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=847p(384c)+9o 489ms
  r0:DGTTGDSD r1:GTSSCSSG r2:CTGXTXXD r3:SSTDGSTC r4:GCXGCDDC r5:XDSXTTSX r6:DDGTCCTS
#151 Lv08 T24 [bounty_draft] reply={"p":0} -> pick 0 | tok=680p(384c)+5o 417ms
#152 Lv09 T01 [combat] reply={"m":6,"t":0} -> tmove 0 6 | tok=948p(384c)+9o 517ms
  r0:GCDCSXCD r1:SDTXGCGD r2:CXTXGGDT r3:TXXTSDDC r4:TTCGTSCD r5:XGGXSSGX r6:XXSCGXDC
#153 Lv09 T02 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=842p(384c)+9o 457ms
  r0:GCTCSGCS r1:SDGSSXGX r2:CXSDGCTT r3:TXDCSDDC r4:TTCGTSCD r5:XGGXSSGX r6:XXSCGXDC
#154 Lv09 T03 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=809p(384c)+9o 411ms
  r0:CTSDTSDS r1:XXDGDTCX r2:DSTCSGGT r3:DDGGSXTC r4:GXSCTSCD r5:STDXSSGX r6:XDSCGXDC
#155 Lv09 T04 [combat] reply={"m":1} -> move 1 | tok=972p(384c)+5o 494ms
  r0:CTCXSSGS r1:XXSSCSDX r2:DSDDCTCT r3:DDTCSXTC r4:GXSCTTCD r5:STDXDSGX r6:XDSCGXDC
#156 Lv09 T05 [combat] reply={"m":4} -> move 4 | tok=950p(384c)+5o 506ms
  r0:CTSCTDGS r1:XXCXCSDX r2:DSDDCTCT r3:DDTCSXTC r4:GXSCTTCD r5:STDXDSGX r6:XDSCGXDC
#157 Lv09 T06 [combat] reply={"m":2} -> move 2 | tok=936p(384c)+5o 398ms
  r0:GCSDTDGS r1:CTSCCSDX r2:XXCXCTCT r3:DSTCSXTC r4:GXSCTTCD r5:STDXDSGX r6:XDSCGXDC
#158 Lv09 T07 [combat] reply={"m":3} -> move 3 | tok=900p(384c)+5o 487ms
  r0:TXTCTDGS r1:GCSGCSDX r2:CTSGCTCT r3:DSTTSXTC r4:GXSDTTCD r5:STDXDSGX r6:XDSCGXDC
#159 Lv09 T08 [combat] reply={"m":9} -> move 9 | tok=944p(384c)+5o 421ms
  r0:TXTCTDGS r1:GCGGCSDX r2:CTCGCTCT r3:DTDTSXTC r4:GXTDTTCD r5:STDXDSGX r6:XDSCGXDC
#160 Lv09 T09 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=878p(384c)+9o 465ms
  r0:XXDCTDGS r1:GXGGCSDX r2:CTCGCTCT r3:DGDTSXTC r4:GXXDTTCD r5:SCDXDSGX r6:XDSCGXDC
#161 Lv09 T10 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=869p(384c)+9o 504ms
  r0:SCSXSTGS r1:STGGTSDX r2:GDTGCTCT r3:CDDCCXTC r4:DXCGSTCD r5:SCDTTSGX r6:XDSCGXDC
#162 Lv09 T11 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=943p(384c)+9o 400ms
  r0:SCSXTSGT r1:STSTSTCS r2:GDGGTSSX r3:CDTTCXGT r4:DXDXSTDD r5:SCDTTSGX r6:XDSCGXDC
#163 Lv09 T12 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=813p(384c)+9o 484ms
  r0:SXGGSSGT r1:SCSXSXCS r2:GXSTCDSX r3:CXTTCXGT r4:DTXXSTDD r5:SCDTTSGX r6:XDSCGXDC
#164 Lv09 T13 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=955p(384c)+9o 409ms
  r0:SXXTSSGT r1:SCXXSXCS r2:GXCGCDSX r3:CCTXCXGT r4:DXTTSTDD r5:SCGTTSGX r6:XDDCGXDC
#165 Lv09 T13 [bounty_draft] reply={"p":1} -> pick 1 | tok=687p(384c)+5o 403ms
#166 Lv10 T01 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=1036p(384c)+9o 489ms
  r0:CXTDSXSD r1:XGGXXGCS r2:XDXXDGSG r3:GSCCGSXG r4:TGSXCTTX r5:SDCSXTDT r6:SDGSXCTC
#167 Lv10 T02 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=1018p(384c)+9o 416ms
  r0:DCTDDXSD r1:CGGXXGCS r2:GDXXDGSG r3:GSCCSSXG r4:TGSCXTTX r5:SDCSDTDT r6:SDGSGCTC
#168 Lv10 T03 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=1026p(384c)+9o 485ms
  r0:DCCSCTTD r1:CGXXGTSS r2:GDGSSXSG r3:GSTXDGXG r4:TGTSCSTX r5:SDGCCTDT r6:SDGCSCTC
#169 Lv10 T04 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=1043p(384c)+9o 431ms
  r0:DSCCDDTD r1:CGTSCTSS r2:GDSGGTXG r3:GSTXDGXG r4:TGDSCSTX r5:SDGCCTDT r6:SDGCSCTC
#170 Lv10 T05 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=1061p(384c)+9o 457ms
  r0:DDSCDDSD r1:CDSSCTXS r2:GSDGGTTG r3:GSCXDGTG r4:TGTSCSST r5:SDSCCTDT r6:SSTCSCTC
#171 Lv10 T06 [combat] reply={"t":1,"m":16} -> tmove 1 16 | tok=1044p(384c)+9o 399ms
  r0:DDSDXCDS r1:CDSXSGCD r2:GSDTCTXG r3:GSCCGTTG r4:TGTSDGTT r5:SDSGCTDT r6:SSTXSCTC
#172 Lv10 T07 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=877p(384c)+9o 424ms
  r0:DDSDXDSG r1:CDSXSCTS r2:GSDTCGSD r3:GSCCGTDG r4:TGTSDTCG r5:SDSGCGXT r6:SSTXSCDC
#173 Lv10 T08 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=794p(384c)+9o 449ms
  r0:GTSSDDSG r1:TCXDXCTS r2:DSCXSGSD r3:TXDTGTDG r4:GSCSDTCG r5:TGTGCGXT r6:SDTXSCDC
#174 Lv10 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=808p(384c)+9o 389ms
  r0:GTSXCDTG r1:TCSSDCCT r2:DSCDSGXD r3:TXDTGTDG r4:GSCSDTCG r5:TGTGCGXT r6:SDTXSCDC
#175 Lv10 T10 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=810p(384c)+9o 434ms
  r0:GTSGCDTG r1:TCSXGDTT r2:DSCDDGXD r3:TXDTGTDG r4:GSCSDTCG r5:TGTGCGXT r6:SDTXSCDC
#176 Lv10 T11 [combat] reply={"m":1} -> move 1 | tok=801p(384c)+5o 462ms
  r0:GTSCDTTS r1:TCSGCTDG r2:DSCDGDCT r3:TXDTCTDG r4:GSCSDTCG r5:TGTGCGXT r6:SDTXSCDC
#177 Lv10 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=766p(384c)+9o 515ms
  r0:GTSCDSCX r1:TCSGCTDX r2:DSCDGDCC r3:TXDTCTDS r4:GSCSDTCT r5:TGTGCGXT r6:SDTXSCDC
#178 Lv10 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=780p(384c)+9o 471ms
  r0:GTSDCTTC r1:TCSTDGDX r2:DSCXDTCC r3:TXDTCSDS r4:GSCSDDCT r5:TGTGCGXT r6:SDTXSCDC
#179 Lv10 T14 [combat] reply={"m":0} -> move 0 | tok=862p(384c)+5o 404ms
  r0:GTSCXGTC r1:TCSTCTTX r2:DSCXCGDC r3:TXDTXTCS r4:GSCSCSCT r5:TGTGCGXT r6:SDTXSCDC
#180 Lv10 T15 [combat] reply={"m":2} -> move 2 | tok=810p(384c)+5o 405ms
  r0:GTSSCCTC r1:TCSSGGTX r2:DSCXXGDC r3:TXDTXTCS r4:GSCSCSCT r5:TGTGCGXT r6:SDTXSCDC
#181 Lv10 T16 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=866p(384c)+9o 485ms
  r0:GTCGGCTC r1:TCSSCGTX r2:DCCSGGDC r3:TXDTXTCS r4:GSCSCSCT r5:TGTGCGXT r6:SDTXSCDC
#182 Lv10 T17 [combat] reply={"m":0} -> move 0 | tok=918p(384c)+5o 503ms
  r0:GTCTTDTC r1:TCSSCGTX r2:DCCSCTDC r3:TXDGXTCS r4:GSCTCSCT r5:TGTGCGXT r6:SDTXSCDC
#183 Lv10 T18 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=877p(384c)+9o 402ms
  r0:GGSTXDTC r1:TXSSCGDX r2:DCCSCDSC r3:TXDGXTCS r4:GSCTCSCT r5:TGTGCGXT r6:SDTXSCDC
#184 Lv10 T18 [power_draft] reply={"p":1} -> pick 1 | tok=719p(384c)+5o 436ms
#185 Lv11 T01 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=817p(384c)+9o 440ms
  r0:DDSCDDGX r1:GCTXDDTG r2:GGXSSXCX r3:DCDSDGCS r4:TTXCGXSG r5:DXCDXTGX r6:XGCXCTSX
#186 Lv11 T02 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=965p(384c)+9o 419ms
  r0:CXXGTDGX r1:DDSCGDTG r2:GCXXCXCX r3:GGDSCGCS r4:DCDXGXSG r5:DXXDXTGX r6:XGDXCTSX
#187 Lv11 T03 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=860p(384c)+9o 480ms
  r0:CSXCTDGX r1:DXXSGDTG r2:GDGTCXCX r3:GCSGCGCS r4:DGXCGXSG r5:DCSXDTGX r6:XGXSCTSX
#188 Lv11 T04 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=932p(384c)+9o 523ms
  r0:CSXCCDGX r1:DXGSDDTG r2:GDSTXXCX r3:GCXGTGCS r4:DGXGGXSG r5:DCGSDTGX r6:XGSSCTSX
#189 Lv11 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=852p(384c)+9o 529ms
  r0:CGSDCDGX r1:DSXCCDTG r2:GXGSDXCX r3:GDSTXGCS r4:DCXGTXSG r5:DCXSDTGX r6:XGSSCTSX
#190 Lv11 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=925p(384c)+9o 458ms
  r0:CGSCCGGX r1:DSXDCXTG r2:GXGSDDCX r3:GDSTGXCS r4:DCXGDGSG r5:DCXSDSGX r6:XGSSCDSX
#191 Lv11 T07 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=869p(384c)+9o 393ms
  r0:TGSCCGDG r1:DSXDCXTX r2:TXGSDDCX r3:CGSTGXCS r4:DCXGDGSG r5:GCXSDSGX r6:XGSSCDSX
#192 Lv11 T08 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=868p(384c)+9o 394ms
  r0:TGSCSGDG r1:DSXDCTXG r2:TXGSCDGX r3:CGSTGXDS r4:DCXGDGTG r5:GCXSDGCX r6:XGSSCDCX
#193 Lv11 T09 [combat] reply={"m":2} -> move 2 | tok=859p(384c)+5o 496ms
  r0:TGSCSGCT r1:DSXDCTGT r2:TXGSCDSC r3:CGSTGDDS r4:DCXGDGTG r5:GCXSDGCX r6:XGSSCDCX
#194 Lv11 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=836p(384c)+9o 491ms
  r0:TGXCXDGT r1:DSSCGSCT r2:TXXDTGGC r3:CGGSTCSS r4:DCSXCGDG r5:GCXGDDCX r6:XGXSSDCX
#195 Lv11 T10 [bounty_draft] reply={"p":2} -> pick 2 | tok=713p(384c)+5o 400ms
#196 Lv12 T01 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=878p(384c)+9o 398ms
  r0:CXCXSGTC r1:XCDTSDCX r2:GDXGDTTG r3:DCTSGGSD r4:STDTDXSS r5:SGXSGGXG r6:TCSSTXDC
#197 Lv12 T02 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=872p(384c)+9o 519ms
  r0:CXCXSGSX r1:XCDTGXTC r2:GDXGSCTX r3:DCTSSCCG r4:STDTDTTD r5:SGXSGGSS r6:TCSSTTSC
#198 Lv12 T03 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=953p(384c)+9o 493ms
  r0:CXCXGDSX r1:XCDTGTTC r2:GDXCXTTX r3:DCTTDXCG r4:STDTXCTD r5:SGXXDCSS r6:TCSTDTSC
#199 Lv12 T04 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=913p(384c)+9o 496ms
  r0:CTTSCDSX r1:CDGGXTTC r2:XXCTDTTX r3:GCCXTXCG r4:SCXXGCTD r5:SGDTGCSS r6:TCSCXTSC
#200 Lv12 T05 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=904p(384c)+9o 504ms
  r0:CTTSTDSX r1:CDGSCDSC r2:XXCGXTTX r3:GCCXDXCG r4:SCXXGCTD r5:SGDTGCSS r6:TCSCXTSC
#201 Lv12 T06 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=914p(384c)+9o 496ms
  r0:CTTGTCTX r1:CDXGSDSC r2:XXTCSDSX r3:GCCSDXCG r4:SCXSGCTD r5:SGDTGCSS r6:TCSCXTSC
#202 Lv12 T07 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=841p(384c)+9o 483ms
  r0:GXDGTSTX r1:CSTDTDSC r2:CTCXSXSX r3:GDTSXDCG r4:SCXSGGTD r5:SGDTGGSS r6:TCSCXTSC
#203 Lv12 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=763p(384c)+9o 385ms
  r0:GXDGDGDT r1:CSTGTSSC r2:CTCDTDSX r3:GDTSSDCG r4:SCXSGGTD r5:SGDTGGSS r6:TCSCXTSC
#204 Lv12 T09 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=837p(384c)+9o 417ms
  r0:DDTXDGDT r1:GGDGTSSC r2:CXTGTDSX r3:GSXSSDCG r4:SCXSGGTD r5:SGDTGGSS r6:TCSCXTSC
#205 Lv12 T10 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=891p(384c)+9o 503ms
  r0:DTDCXGDT r1:DGCGDSSC r2:CTGXTDSX r3:GCXGTDCG r4:SCTSGGTD r5:SGSTGGSS r6:TCSCXTSC
#206 Lv12 T11 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=949p(384c)+9o 484ms
  r0:DTDCGGDT r1:DGSXXSSC r2:CTGXSDSX r3:GCDCXDCG r4:SCCGDGTD r5:SGGXTGSS r6:TCXCXTSC
#207 Lv12 T12 [combat] reply={"m":1} -> move 1 | tok=823p(384c)+5o 479ms
  r0:DDCDCCDT r1:DTCSCSSC r2:CXXGGDSX r3:GTDTCDCG r4:SCSXSXTD r5:STDCDGSS r6:TTGCTTSC
#208 Lv12 T13 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=834p(384c)+9o 490ms
  r0:DDTXXGDT r1:DTCDDCDC r2:CXXGGDSX r3:GTDTCDCG r4:SCSXSXTD r5:STDCDGSS r6:TTGCTTSC
#209 Lv12 T14 [combat] reply={"m":0} -> move 0 | tok=817p(384c)+5o 874ms
  r0:DDTSGDGX r1:DTCTTSDT r2:CXXGCDSX r3:GTDTCGCG r4:SCSXSXTD r5:STDCDGSS r6:TTGCTTSC
#210 Lv12 T15 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=821p(384c)+9o 466ms
  r0:DTCGDDGX r1:DDCSGSDT r2:CXXGCDSX r3:GTDTCGCG r4:SCSXSXTD r5:STDCDGSS r6:TTGCTTSC
#211 Lv12 T16 [combat] reply={"m":2} -> move 2 | tok=856p(384c)+5o 473ms
  r0:DCDGDGGX r1:DTCGGTDT r2:CDCSCDSX r3:GTDTCGCG r4:SCSXSXTD r5:STDCDGSS r6:TTGCTTSC
#212 Lv12 T16 [bounty_draft] reply={"p":1} -> pick 1 | tok=716p(384c)+5o 378ms
#213 Lv13 T01 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=952p(384c)+9o 513ms
  r0:DGGDXSXC r1:XGXSTSSX r2:SDGDCDCS r3:TDSXXDGD r4:STDTSCSC r5:GCGTXXGD r6:GDSXGXCD
#214 Lv13 T02 [combat] reply={"m":1} -> move 1 | tok=912p(384c)+5o 483ms
  r0:DGGTSSCX r1:XGXDXDXT r2:SDGSTSCC r3:TDSDCDGC r4:STDXXDSX r5:GCGTSCGS r6:GDSTGXCC
#215 Lv13 T03 [combat] reply={"m":3} -> move 3 | tok=957p(384c)+5o 455ms
  r0:DGGTSSCX r1:XGXDXSXT r2:SDGSTDCC r3:TDSDCCGC r4:STDXXGSX r5:GCGTCTGS r6:GDSTGXCC
#216 Lv13 T04 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=936p(384c)+9o 444ms
  r0:DGGTGSGS r1:XGXDSTCX r2:SDGSXGXT r3:TDSDTDGC r4:STDXXGSX r5:GCGTCTGS r6:GDSTGXCC
#217 Lv13 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=887p(384c)+9o 406ms
  r0:DTXCGCGX r1:XGGTSSGS r2:SGXDXCCX r3:TDGSTGXT r4:STSXXDSX r5:GCGTCDGS r6:GDSTGXCC
#218 Lv13 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=868p(384c)+9o 518ms
  r0:DTXCGCGX r1:XGGTSSGS r2:SGXDXCCT r3:TDGSTGTS r4:STSXXDSG r5:GCGTCDGX r6:GDSTGXCC
#219 Lv13 T07 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=905p(384c)+9o 471ms
  r0:DTXXSDGX r1:XGGTGSGG r2:SGXDXXCT r3:TDGSTGTS r4:STSXXDSG r5:GCGTCDGX r6:GDSTGXCC
#220 Lv13 T08 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=886p(384c)+9o 497ms
  r0:DTXGGTGX r1:XGSXSDGG r2:SDSTGSCT r3:TDXSTGTS r4:STSXXDSG r5:GCGTCDGX r6:GDSTGXCC
#221 Lv13 T09 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=1008p(384c)+9o 547ms
  r0:DTGCDTGX r1:XGSGGDGG r2:SDXXSSCT r3:TDTTGGTS r4:STTXTDSG r5:GCGTCDGX r6:GDSTGXCC
#222 Lv13 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=924p(384c)+9o 432ms
  r0:DXSDSTGX r1:XTGSDDGG r2:SGSDGSCT r3:TDXCSGTS r4:SDTGGDSG r5:GCGXCDGX r6:GDSXGXCC
#223 Lv13 T11 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=969p(384c)+9o 519ms
  r0:GCTCGSGX r1:DSGDTTGG r2:XSGDGSCT r3:SDSCSGTS r4:TSXGGDSG r5:STTXCDGX r6:GCSXGXCC
#224 Lv13 T12 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=929p(384c)+9o 494ms
  r0:DDCCGSGX r1:GGTDTTGG r2:DTGDGSCT r3:XCGCSGTS r4:TDXGGDSG r5:STTXCDGX r6:GCSXGXCC
#225 Lv13 T13 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=953p(384c)+9o 417ms
  r0:CGSCGSGX r1:DXXDTTGG r2:DDSXGSCT r3:XTDSSGTS r4:TDTGGDSG r5:STTSCDGX r6:GCSCGXCC
#226 Lv13 T14 [combat] reply={"m":3} -> move 3 | tok=1004p(384c)+5o 458ms
  r0:CTDGTSGX r1:CGCCGTGG r2:DXSDTSCT r3:XTXXGGTS r4:TDTGGDSG r5:STTSCDGX r6:GCSCGXCC
#227 Lv13 T15 [combat] reply={"m":3} -> move 3 | tok=980p(384c)+5o 516ms
  r0:SGTGTSGX r1:CTDGGTGG r2:CGCCTSCT r3:DTSDGGTS r4:TDTGGDSG r5:STTSCDGX r6:GCSCGXCC
#228 Lv13 T16 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=888p(384c)+9o 488ms
  r0:CCXDSDGX r1:XSDSTSGG r2:CXTCGTCT r3:GGTDTSTS r4:DGSCGDSG r5:SDTSCDGX r6:GCSCGXCC
#229 Lv13 T17 [combat] reply={"m":0} -> move 0 | tok=1070p(384c)+5o 386ms
  r0:TXGXTGGX r1:XSXCXTGG r2:CXTCGTCT r3:GGTDTSTS r4:DGSCGDSG r5:SDTSCDGX r6:GCSCGXCC
#230 Lv13 T18 [combat] reply={"m":1} -> move 1 | tok=921p(384c)+5o 431ms
  r0:XSGXTTDC r1:TSGCXGGX r2:CXTCGTGG r3:GGTDTSCS r4:DGSCGDSG r5:SDTSCDGX r6:GCSCGXCC
#231 Lv13 T19 [combat] reply={"m":5} -> move 5 | tok=879p(384c)+5o 457ms
  r0:XSGXXCGG r1:TSGCTTDC r2:CXTCXTGX r3:GGTDTSCS r4:DGSCGDSG r5:SDTSCDGX r6:GCSCGXCC
#232 Lv13 T19 [bounty_draft] reply={"p":2} -> pick 2 | tok=715p(384c)+5o 589ms
#233 Lv14 T01 [combat] reply={"m":0} -> move 0 | tok=988p(384c)+5o 512ms
  r0:TCTSTTXS r1:TSDXDCGG r2:GGXCGCDC r3:CGGTDGCX r4:XTXTXDCG r5:DCCGDCTG r6:TDSCGSSC
#234 Lv14 T02 [combat] reply={"t":2,"m":5} -> tmove 2 5 | tok=952p(384c)+9o 512ms
  r0:TCSGGCXS r1:TSSGTXGG r2:GGCXGTDC r3:CGGTDGCX r4:XTXTXDCG r5:DCCGDCTG r6:TDSCGSSC
#235 Lv14 T03 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=881p(384c)+9o 483ms
  r0:TXXCSCXS r1:TCXGDXGG r2:GSSGTTDC r3:CGCXDGCX r4:XTXTSXCG r5:DCCGDCTG r6:TDSCDSSC
#236 Lv14 T04 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=904p(384c)+9o 517ms
  r0:TXXCSXDS r1:TCXGGTCG r2:GSSGDCGC r3:CGCXCTDX r4:XTXTSGCG r5:DCCGDXCG r6:TDSCTCTC
#237 Lv14 T05 [combat] reply={"m":1} -> move 1 | tok=942p(384c)+5o 495ms
  r0:TXXCDXXT r1:TCXGGXXS r2:GSSGDTTG r3:CGCXCTGX r4:XTXTSGCG r5:DCCGDXCG r6:TDSCTCTC
#238 Lv14 T06 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=907p(384c)+9o 470ms
  r0:TXXCDXXD r1:TCXGGXXS r2:GSSGDTTC r3:CGCXCTXX r4:XTXTSGCT r5:DCCGDXCS r6:TDSCTCTC
#239 Lv14 T07 [combat] reply={"t":2,"m":3} -> tmove 2 3 | tok=992p(384c)+9o 523ms
  r0:TXXCDXSX r1:TCXGGXGD r2:GSSGDGSS r3:CGCXCTSC r4:XTXTSGCX r5:DCCGDXCS r6:TDSCTCTC
#240 Lv14 T08 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=919p(384c)+9o 516ms
  r0:TXXTGSCX r1:TCXCDXGD r2:GSSGDXGS r3:CGCXCTXC r4:XTXTSGCX r5:DCCGDXCS r6:TDSCTCTC
#241 Lv14 T09 [combat] reply={"m":0} -> move 0 | tok=863p(384c)+5o 456ms
  r0:TXXTGSDX r1:TCXCDXCD r2:GSSGDXGS r3:CGCXCTDX r4:XTXTSGCX r5:DCCGDXCS r6:TDSCTCTC
#242 Lv14 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=862p(384c)+9o 400ms
  r0:TTSCCGDX r1:TXXTGXCD r2:GCXCXXGS r3:CSSGCTDX r4:XGCXSGCX r5:DTXTDXCS r6:TDSGTCTC
#243 Lv14 T11 [combat] reply={"m":7} -> move 7 | tok=1012p(384c)+5o 429ms
  r0:TXCGXGDX r1:TTXCCGCD r2:GCCTGXGS r3:CSSGCTDX r4:XGCXSGCX r5:DTXTDXCS r6:TDSGTCTC
#244 Lv14 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=863p(384c)+9o 496ms
  r0:TXDDTTDX r1:TTXGXGCD r2:GCCTXXGS r3:CSSGCTDX r4:XGCXSGCX r5:DTXTDXCS r6:TDSGTCTC
#245 Lv14 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=875p(384c)+9o 492ms
  r0:GGTSSGDX r1:STXDTTCD r2:TXDGXGGS r3:GSSGCTDX r4:XGCXSGCX r5:DTXTDXCS r6:TDSGTCTC
#246 Lv14 T14 [combat] reply={"m":2} -> move 2 | tok=905p(384c)+5o 477ms
  r0:GSCGTDTX r1:SGTSSGDD r2:TTDDTTCS r3:GSSGCTDX r4:XGCXSGCX r5:DTXTDXCS r6:TDSGTCTC
#247 Lv14 T15 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=879p(384c)+9o 518ms
  r0:GSCXDCTX r1:SGTGTDSD r2:TTDDTTDS r3:GSSGCTTX r4:XGCXSGDX r5:DTXTDXDS r6:TDSGTCTC
#248 Lv14 T16 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=970p(384c)+9o 485ms
  r0:SDSDSTSX r1:TSCSXCCD r2:TCDTGCDS r3:GTCGGTGX r4:SCXDCGTX r5:DTCTDXSS r6:TDSGTCTC
#249 Lv14 T17 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=917p(384c)+9o 484ms
  r0:SDSXTCGX r1:TSCDSTSD r2:TCDSXCCS r3:GTCTGCDX r4:SCXDCTTX r5:DTCTDXSS r6:TDSGTCTC
#250 Lv14 T18 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=897p(384c)+9o 401ms
  r0:TGXXTCGX r1:TDCDSTSD r2:SCDSXCCS r3:GGCTGCDX r4:SCXDCTTX r5:DTCTDXSS r6:TDSGTCTC
#251 Lv14 T19 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=925p(384c)+9o 453ms
  r0:TXDCTCGX r1:TGXXSTSD r2:SCCSXCCS r3:GGCTGCDX r4:SCXDCTTX r5:DTCTDXSS r6:TDSGTCTC
#252 Lv14 T20 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=942p(384c)+9o 455ms
  r0:TXXCTCGX r1:TGXXSTSD r2:SCGSXCCS r3:GGCTGCDX r4:SXDDCTTX r5:DTXTDXSS r6:TDSGTCTC
#253 Lv14 T21 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=925p(384c)+9o 483ms
  r0:TDGSCCGX r1:TCXCTTSD r2:STCSSCCS r3:GXCTGCDX r4:SXDDCTTX r5:DTXTDXSS r6:TDSGTCTC
#254 Lv14 T22 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=871p(384c)+9o 404ms
  r0:TTGSGTGX r1:TDCXDCSD r2:SSGSTGCS r3:GGXCSXDX r4:SDCSGTTX r5:DCCTCXSS r6:TDSGTCTC
#255 Lv14 T23 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=835p(384c)+9o 495ms
  r0:XXDCGTGX r1:TTGCDCSD r2:TDCGTGCS r3:GGXSCXDX r4:SDCXGTTX r5:DCCTCXSS r6:TDSGTCTC
#256 Lv14 T24 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=815p(384c)+9o 483ms
  r0:DTGDXTGX r1:XDTCDCSD r2:TCSCTGCS r3:GXDGCXDX r4:STDSGTTX r5:CDGTCXSS r6:TGSGTCTC
#257 Lv14 T25 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=863p(384c)+9o 378ms
  r0:SCTDXSTX r1:TSDCGTGD r2:XXTSGCSS r3:GCGCXGCX r4:SXXCCXDX r5:CGSSCXSS r6:TGXGTCTC
#258 Lv14 T26 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=815p(384c)+9o 510ms
  r0:SCDXGSDT r1:TSDDXCTC r2:XXTCTDGG r3:GCGSXTCT r4:SXXDCTDD r5:CGSSCCSS r6:TGXGTCTC
#259 Lv14 T27 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=912p(384c)+9o 427ms
  r0:SCDXGTDT r1:TSDDCDTC r2:XXTCDCGG r3:GCGSXDCT r4:SXXDCCDD r5:CGSSCXSS r6:TGXGTSTC
#260 Lv14 T28 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=875p(384c)+9o 587ms
  r0:SCTDSGDT r1:TSDSSXTC r2:XXTXGTGG r3:GCGSXDCT r4:SXXDCCDD r5:CGSSCXSS r6:TGXGTSTC
#261 Lv14 T29 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=900p(384c)+9o 488ms
  r0:SCTDTTXX r1:TSDDSCDT r2:XXTSSGTC r3:GCGSTDCT r4:SXXDCCDD r5:CGSSCXSS r6:TGXGTSTC
#262 Lv14 T30 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=942p(384c)+9o 499ms
  r0:SCTDTTGG r1:TSDDSTXX r2:XXTSSCDD r3:GCGSTGCX r4:SXXDCDCX r5:CGSSCCDD r6:TGXGTXTC
#263 Lv14 T31 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=929p(384c)+9o 501ms
  r0:SCTDCCDG r1:TSDDSTXT r2:XXTSSCDG r3:GCGSTGCG r4:SXXDCDCD r5:CGSSCCDD r6:TGXGTXTC
#264 Lv14 T31 [bounty_draft] reply={"p":2} -> pick 2 | tok=715p(384c)+5o 491ms
#265 Lv15 T01 [combat] reply={"m":2} -> move 2 | tok=1045p(384c)+5o 393ms
  r0:CDSSTGCT r1:CGSXGSCX r2:SDGTCCXX r3:GGCGXDSC r4:DGCTGGXS r5:XTGXDSGG r6:XXSTTGCD
#266 Lv15 T02 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=1004p(384c)+9o 423ms
  r0:CTSSTGCT r1:CXSXGSCX r2:SCDTCCXX r3:GSCGXDSC r4:DDCTGGXS r5:XTGXDSGG r6:XXSTTGCD
#267 Lv15 T03 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=963p(384c)+9o 390ms
  r0:XTSSDGCT r1:XXSSTGCX r2:CSDXGSXX r3:GSCTCCSC r4:DDCTXDXS r5:XTGXDSGG r6:XXSTTGCD
#268 Lv15 T04 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=928p(384c)+9o 502ms
  r0:DTSSDGCT r1:TGXSTGCX r2:XCDXGSXX r3:GTCTCCSC r4:DDCTXDXS r5:XTGXDSGG r6:XXSTTGCD
#269 Lv15 T05 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=929p(384c)+9o 490ms
  r0:CDXCDGCT r1:DTSGTGCX r2:TGXXGSXX r3:XCDSCCSC r4:GTCSXDXS r5:DDCXDSGG r6:XTGSTGCD
#270 Lv15 T06 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=1007p(384c)+9o 482ms
  r0:CDSTSSCT r1:DTDSDGCX r2:TGGXTGXX r3:XDXXGSSC r4:GTSTGDXS r5:DDXSDSGG r6:XTGGTGCD
#271 Lv15 T07 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=936p(384c)+9o 403ms
  r0:CDSGCDCT r1:DTDTDGCX r2:TGGXTGXX r3:XDXXGSSC r4:GTSTGDXS r5:DDXSDSGG r6:XTGGTGCD
#272 Lv15 T08 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=1029p(384c)+9o 498ms
  r0:DXSCCDCT r1:CSGGDGCX r2:TTSTTGXX r3:DGGXGSSC r4:GTSTGDXS r5:DDXSDSGG r6:XTGGTGCD
#273 Lv15 T09 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=1141p(384c)+9o 380ms
  r0:DXCXDXXT r1:CSSGSXCX r2:TTSTTGXX r3:DGGXGSSC r4:GTSTGDXS r5:DDXSDSGG r6:XTGGTGCD
#274 Lv15 T10 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=981p(384c)+9o 420ms
  r0:DXCDXGSC r1:CSSGSTST r2:TTSTTGCX r3:DGGXGSSC r4:GTSTGDXS r5:DDXSDSGG r6:XTGGTGCD
#275 Lv15 T11 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=842p(384c)+9o 487ms
  r0:DCTXCSTD r1:CXGTCDGD r2:TSCDXXSC r3:DTSXSDST r4:GTCTGGCX r5:DDXSDDXC r6:XTGGTSCD
```

</details>
