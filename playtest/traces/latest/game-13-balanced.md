# Game 13 · DEPUTY (Balanced) — DEFEAT @ LV 7

- **Agent:** `DEPUTY` (Balanced persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 7** (`defeat`, Level `7/15`, Stage `2`)
- **Final Hero:** LV `7` | HP `0/240` | SHD `0` | ATK `26` | Mult `1.3x`
- **Final Powers (2/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] QUICK DRAW` (T2 star, 10g)
- **Bounties Picked (5):** `saloon_tonic`, `bandolier_charge`, `iron_sights`, `saloon_tonic`, `bandolier_charge`
- **Combat Telemetry:** `99` swaps | `25` extra turns | `1089` dmg dealt | `537` dmg taken
- **LLM Usage & Timing:** `105` decisions (`0` fallbacks) | Prompt `88,017` tok (Cached `40,320` tok, `45.8%`) | Completion `797` tok | Total `88,814` tok | `51.01s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 6` — (5,3-5,4) 5G +TURN +5gold | +1 EXTRA TURN |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 5/6) | [0]*DUST DRIFTER 68/68hp | `tmove 0 3` — (2,4-2,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; Took 30 dmg |
| 3 | 1 | `combat` | 150/180hp 18atk · [0]SNAP SHOT(T1 2/6) | [0]*DUST DRIFTER 38/68hp | `tmove 0 0` — (2,1-3,1) 3S | (2,1-3,1) 3S |
| 4 | 1 | `combat` | 150/180hp 18atk · [0]SNAP SHOT(T1 2/6) | [0]*DUST DRIFTER 38/68hp | `tmove 0 0` — (2,6-2,7) 3D | Dealt 22 dmg |
| 5 | 1 | `combat` | 150/180hp 18atk · [0]SNAP SHOT(T1 2/6) | [0]*DUST DRIFTER 16/68hp | `tmove 0 0` — (0,5-0,6) 3D | (0,5-0,6) 3D |
| 6 | 1 | `combat` | 150/180hp 18atk · [0]SNAP SHOT(T1 2/6) | [0]*DUST DRIFTER 16/68hp | `tmove 0 0` — (0,3-1,3) 3D | Took 10 dmg |
| 7 | 1 | `combat` | 140/180hp 18atk · [0]SNAP SHOT(T1 5/6) | [0]*DUST DRIFTER 16/68hp | `tmove 0 5` — (6,3-6,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 16 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 8 | 1 | `bounty_draft` | 140/180hp 18atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 2 (HP 140->210) |
| 9 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 10` — (3,4-4,4) 4S +TURN | +1 EXTRA TURN |
| 10 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 1` — (1,1-1,2) 4D+3G +TURN +3gold | +1 EXTRA TURN |
| 11 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 87/87hp | `move 1` — (2,2-3,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; Took 27 dmg |
| 12 | 2 | `combat` | 183/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 57/87hp | `tmove 0 0` — (2,4-2,5) 3S | Took 11 dmg |
| 13 | 2 | `combat` | 172/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 57/87hp | `move 0` — (0,3-1,3) 3C | (0,3-1,3) 3C |
| 14 | 2 | `combat` | 172/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 57/87hp | `move 0` — (2,6-3,6) 3D | (2,6-3,6) 3D |
| 15 | 2 | `combat` | 172/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 57/87hp | `move 4` — (4,5-4,6) 3S | (4,5-4,6) 3S |
| 16 | 2 | `combat` | 172/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 57/87hp | `move 0` — (3,6-3,7) 3C | Took 13 dmg |
| 17 | 2 | `combat` | 159/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 57/87hp | `move 16` — (4,5-5,5) 4D +TURN | +1 EXTRA TURN |
| 18 | 2 | `combat` | 159/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 57/87hp | `move 4` — (2,4-3,4) 4C +TURN | +1 EXTRA TURN |
| 19 | 2 | `combat` | 159/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 57/87hp | `move 9` — (4,2-5,2) 3S+3T | Cast SNAP SHOT; Dealt 30 dmg; Took 21 dmg |
| 20 | 2 | `combat` | 138/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 27/87hp | `tmove 0 12` — (5,7-6,7) 3T+3C | Took 27 dmg |
| 21 | 2 | `combat` | 111/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 27/87hp | `tmove 0 1` — (2,2-3,2) 3G +3gold | (2,2-3,2) 3G +3gold |
| 22 | 2 | `combat` | 111/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 27/87hp | `tmove 0 0` — (1,3-1,4) 3D | Took 11 dmg |
| 23 | 2 | `combat` | 100/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 27/87hp | `move 8` — (3,6-4,6) 3D | Took 11 dmg |
| 24 | 2 | `combat` | 89/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 27/87hp | `move 11` — (3,4-4,4) 3G+3T FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 27 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 25 | 2 | `bounty_draft` | 89/210hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 3 (HP 89->142) |
| 26 | 3 | `combat` | 142/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 7` — (2,1-3,1) 5C +TURN | +1 EXTRA TURN |
| 27 | 3 | `combat` | 142/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,0-0,1) 3X ~20dmg | Dealt 20 dmg; Took 11 dmg |
| 28 | 3 | `combat` | 131/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 57/77hp · [1]DUST DRIFTER 77/77hp | `move 6` — (1,4-1,5) 5D +TURN | Dealt 24 dmg; +1 EXTRA TURN |
| 29 | 3 | `combat` | 131/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 33/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (2,5-2,6) 3D | (2,5-2,6) 3D |
| 30 | 3 | `combat` | 131/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 33/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,2-1,2) 3X ~20dmg | Dealt 20 dmg |
| 31 | 3 | `combat` | 131/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 13/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (1,2-2,2) 3S | (1,2-2,2) 3S |
| 32 | 3 | `combat` | 131/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 13/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (4,2-5,2) 3G +3gold | Took 11 dmg |
| 33 | 3 | `combat` | 120/210hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 13/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (2,3-3,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 13 dmg; KO'd DUST DRIFTER |
| 34 | 3 | `combat` | 120/210hp 20atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 77/77hp | `move 1` — (1,2-2,2) 3X ~20dmg+3T | Dealt 20 dmg; Took 11 dmg |
| 35 | 3 | `combat` | 109/210hp 20atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 57/77hp | `tmove 1 11` — (5,3-6,3) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; +1 EXTRA TURN |
| 36 | 3 | `combat` | 109/210hp 20atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 19/77hp | `move 7` — (4,3-5,3) 5T +TURN | +1 EXTRA TURN |
| 37 | 3 | `combat` | 109/210hp 20atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 19/77hp | `tmove 1 2` — (1,2-1,3) 4T +TURN | Dealt 19 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 38 | 3 | `bounty_draft` | 109/210hp 20atk · [0]SNAP SHOT(T1 4/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 4 (HP 109->151) |
| 39 | 4 | `combat` | 151/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 4` — (2,3-2,4) 3G+3S +3gold | (2,3-2,4) 3G+3S +3gold |
| 40 | 4 | `combat` | 151/210hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (1,2-1,3) 3X ~24dmg | Dealt 24 dmg |
| 41 | 4 | `combat` | 151/210hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 74/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,4-1,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg |
| 42 | 4 | `combat` | 151/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 28/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 10` — (3,2-3,3) 4D +TURN | +1 EXTRA TURN |
| 43 | 4 | `combat` | 151/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 28/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 6` — (2,4-2,5) 3T+3C | Took 12 dmg |
| 44 | 4 | `combat` | 139/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 28/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (1,0-2,0) 3S+3T | (1,0-2,0) 3S+3T |
| 45 | 4 | `combat` | 139/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 28/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 6` — (2,4-3,4) 4S +TURN | +1 EXTRA TURN |
| 46 | 4 | `combat` | 139/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 28/98hp · [1]DUST DRIFTER 81/81hp | `move 0` — (0,6-0,7) 3T | (0,6-0,7) 3T |
| 47 | 4 | `combat` | 139/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 28/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 8` — (2,4-2,5) 5G +TURN +5gold | +1 EXTRA TURN |
| 48 | 4 | `combat` | 139/210hp 24atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 28/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (1,1-1,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 28 dmg; KO'd CATTLE RUSTLER; Took 11 dmg |
| 49 | 4 | `combat` | 128/210hp 24atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 81/81hp | `move 2` — (2,0-3,0) 3S | Took 11 dmg |
| 50 | 4 | `combat` | 117/210hp 24atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 0` — (1,3-2,3) 3G +3gold | (1,3-2,3) 3G +3gold |
| 51 | 4 | `combat` | 117/210hp 24atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 0` — (1,6-2,6) 3D | Took 11 dmg |
| 52 | 4 | `combat` | 106/210hp 24atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 81/81hp | `move 0` — (0,3-0,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg |
| 53 | 4 | `combat` | 106/210hp 24atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 35/81hp | `tmove 1 2` — (1,5-2,5) 3S | (1,5-2,5) 3S |
| 54 | 4 | `combat` | 106/210hp 24atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 35/81hp | `tmove 1 4` — (2,3-2,4) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 35 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 55 | 4 | `bounty_draft` | 106/210hp 24atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 5 (HP 106->190) |
| 56 | 5 | `combat` | 190/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 12` — [target 1] (5,2-6,2) 4X ~35dmg +TURN | Targeted [1] CATTLE RUSTLER; Dealt 35 dmg; +1 EXTRA TURN |
| 57 | 5 | `combat` | 190/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 68/103hp | `tmove 1 11` — (4,3-4,4) 5S +TURN | +1 EXTRA TURN |
| 58 | 5 | `combat` | 190/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 68/103hp | `tmove 1 7` — (3,5-3,6) 3X ~24dmg | Dealt 24 dmg |
| 59 | 5 | `combat` | 190/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 44/103hp | `tmove 1 0` — (0,4-1,4) 3X ~24dmg+3T | Dealt 24 dmg; Took 17 dmg |
| 60 | 5 | `combat` | 173/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 20/103hp | `tmove 1 1` — (1,2-2,2) 3T | (1,2-2,2) 3T |
| 61 | 5 | `combat` | 173/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 20/103hp | `tmove 1 0` — (0,1-0,2) 3T | (0,1-0,2) 3T |
| 62 | 5 | `combat` | 173/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 20/103hp | `tmove 1 0` — (0,5-1,5) 3C | (0,5-1,5) 3C |
| 63 | 5 | `combat` | 173/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 20/103hp | `tmove 1 0` — (0,0-1,0) 3G+3C +3gold | Took 39 dmg |
| 64 | 5 | `combat` | 134/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 20/103hp | `tmove 1 1` — (1,5-2,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 20 dmg; KO'd CATTLE RUSTLER |
| 65 | 5 | `combat` | 134/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 3` — (3,4-3,5) 3X ~24dmg+3T | Dealt 24 dmg |
| 66 | 5 | `combat` | 134/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 117/141hp | `tmove 0 0` — (2,7-3,7) 3C | (2,7-3,7) 3C |
| 67 | 5 | `combat` | 134/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 117/141hp | `move 4` — (2,6-3,6) 3G+3T +3gold | (2,6-3,6) 3G+3T +3gold |
| 68 | 5 | `combat` | 134/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 117/141hp | `tmove 0 5` — (5,2-5,3) 3X ~24dmg | Dealt 24 dmg |
| 69 | 5 | `combat` | 134/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 93/141hp | `tmove 0 3` — (3,3-4,3) 3X ~24dmg | Dealt 24 dmg |
| 70 | 5 | `combat` | 134/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 69/141hp | `move 4` — (1,4-2,4) 3D | Took 15 dmg |
| 71 | 5 | `combat` | 119/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 69/141hp | `tmove 0 4` — (1,4-2,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; Took 15 dmg |
| 72 | 5 | `combat` | 104/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 23/141hp | `move 7` — (3,6-3,7) 3S | Took 15 dmg |
| 73 | 5 | `combat` | 89/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 23/141hp | `tmove 0 0` — (0,1-0,2) 3X ~24dmg | Dealt 23 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 74 | 5 | `power_draft` | 89/240hp 24atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Drafted QUICK DRAW (T2 star) | Drafted QUICK DRAW (T2 star); Started Lv 6 (HP 89->137) |
| 75 | 6 | `combat` | 137/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 3` — (0,4-1,4) 3D+4S +TURN +4star | +1 EXTRA TURN |
| 76 | 6 | `combat` | 137/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 4/10) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 5` — (3,4-3,5) 4S +TURN +4star | +1 EXTRA TURN |
| 77 | 6 | `combat` | 137/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 8/10) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 8` — (5,5-6,5) 3X ~24dmg | Dealt 24 dmg |
| 78 | 6 | `combat` | 137/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 8/10) | [0]*DUST OUTLAW 89/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 8` — (3,6-4,6) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 40 dmg; +1 EXTRA TURN |
| 79 | 6 | `combat` | 137/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 1/10) | [0]*DUST OUTLAW 49/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 8` — (3,4-4,4) 4D+3C +TURN | +1 EXTRA TURN |
| 80 | 6 | `combat` | 137/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 1/10) | [0]*DUST OUTLAW 49/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 15` — (6,5-6,6) 5C +TURN | Dealt 29 dmg; +1 EXTRA TURN |
| 81 | 6 | `combat` | 137/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 4/10) | [0]*DUST OUTLAW 20/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 15` — (5,5-6,5) 3D | (5,5-6,5) 3D |
| 82 | 6 | `combat` | 137/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 4/10) | [0]*DUST OUTLAW 20/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 11` — (5,2-6,2) 3S +3star | Cast QUICK DRAW; Dealt 20 dmg; KO'd DUST OUTLAW; +1 EXTRA TURN |
| 83 | 6 | `combat` | 137/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 2/10) | [1]*DUST DRIFTER 90/90hp | `move 11` — (5,5-6,5) 3X ~24dmg | Dealt 24 dmg |
| 84 | 6 | `combat` | 137/240hp 24atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 2/10) | [1]*DUST DRIFTER 66/90hp | `move 0` — (0,3-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg |
| 85 | 6 | `combat` | 137/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 2/10) | [1]*DUST DRIFTER 20/90hp | `tmove 1 1` — (2,4-2,5) 3X ~24dmg | Dealt 20 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 86 | 6 | `bounty_draft` | 137/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 2/10) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 7 (HP 137->197) |
| 87 | 7 | `combat` | 197/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 2` — (0,4-1,4) 3X ~26dmg | Dealt 26 dmg; Took 20 dmg |
| 88 | 7 | `combat` | 177/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*RATTLER BANDIT 102/128hp (3/8) · [1]DUST OUTLAW 118/118hp (7/9) | `tmove 0 8` — (4,5-4,6) 4S +TURN +4star | +1 EXTRA TURN |
| 89 | 7 | `combat` | 177/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 4/10) | [0]*RATTLER BANDIT 102/128hp (3/8) · [1]DUST OUTLAW 118/118hp (7/9) | `tmove 0 5` — (5,1-6,1) 3X ~26dmg | Dealt 26 dmg |
| 90 | 7 | `combat` | 177/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 4/10) | [0]*RATTLER BANDIT 76/128hp (6/8) · [1]DUST OUTLAW 118/118hp (7/9) | `tmove 0 0` — (1,0-2,0) 3C | Took 15 dmg |
| 91 | 7 | `combat` | 162/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 4/10) | [0]*RATTLER BANDIT 76/128hp (6/8) · [1]DUST OUTLAW 118/118hp (7/9) | `tmove 0 2` — (5,5-5,6) 3T | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 92 | 7 | `combat` | 142/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 4/10) | [0]*RATTLER BANDIT 76/128hp (6/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 2` — (1,5-1,6) 3S +3star | Took 15 dmg |
| 93 | 7 | `combat` | 127/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 7/10) | [0]*RATTLER BANDIT 76/128hp (6/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 0` — (0,2-0,3) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 49 dmg; +1 EXTRA TURN |
| 94 | 7 | `combat` | 127/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*RATTLER BANDIT 27/128hp (6/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 0` — (0,2-1,2) 3D | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 95 | 7 | `combat` | 109/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*RATTLER BANDIT 27/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 0` — (2,1-2,2) 3T | (2,1-2,2) 3T |
| 96 | 7 | `combat` | 109/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*RATTLER BANDIT 27/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 1` — (2,3-2,4) 3C | Took 43 dmg |
| 97 | 7 | `combat` | 66/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*RATTLER BANDIT 27/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 3` — (2,5-2,6) 4C +TURN | +1 EXTRA TURN |
| 98 | 7 | `combat` | 66/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*RATTLER BANDIT 27/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 6` — (5,5-6,5) 3S +3star | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 35 dmg |
| 99 | 7 | `combat` | 31/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | [0]*RATTLER BANDIT 27/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 3` — (2,3-3,3) 3S +3star | (2,3-3,3) 3S +3star |
| 100 | 7 | `combat` | 31/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 6/10) | [0]*RATTLER BANDIT 27/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `move 6` — (5,2-6,2) 4G +TURN +4gold | +1 EXTRA TURN |
| 101 | 7 | `combat` | 31/240hp 26atk · [0]SNAP SHOT(T1 4/6), [1]QUICK DRAW(T2 6/10) | [0]*RATTLER BANDIT 27/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 1` — (0,3-1,3) 4D +TURN | +1 EXTRA TURN |
| 102 | 7 | `combat` | 31/240hp 26atk · [0]SNAP SHOT(T1 4/6), [1]QUICK DRAW(T2 6/10) | [0]*RATTLER BANDIT 27/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 4` — (5,3-6,3) 3X ~26dmg | Dealt 26 dmg |
| 103 | 7 | `combat` | 31/240hp 26atk · [0]SNAP SHOT(T1 4/6), [1]QUICK DRAW(T2 6/10) | [0]*RATTLER BANDIT 1/128hp (6/8) · [1]DUST OUTLAW 118/118hp (6/9) | `tmove 0 0` — (0,1-0,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 1 dmg; KO'd RATTLER BANDIT |
| 104 | 7 | `combat` | 31/240hp 26atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 6/10) | [1]*DUST OUTLAW 118/118hp (6/9) | `tmove 1 0` — (3,2-4,2) 3X ~26dmg | Dealt 26 dmg; Took 15 dmg |
| 105 | 7 | `combat` | 16/240hp 26atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 6/10) | [1]*DUST OUTLAW 92/118hp (6/9) | `tmove 1 4` — (5,5-5,6) 3T+3C | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 16 dmg; Defeated on Lv 7 |

<details>
<summary>Board States & Raw JSON Replies by Turn (105 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":6} -> move 6 | tok=827p(384c)+5o 429ms
  r0:XCCTTCSX r1:DCCSXCCD r2:SSXTSGTC r3:GSXSGTTD r4:DDTSGXSX r5:CDCGDGGX r6:XSTTXGGT
#002 Lv01 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=814p(384c)+9o 461ms
  r0:XCCTDSCC r1:DCCSCGTX r2:SSXTGSSD r3:GSXSTGTD r4:DDTSXTTX r5:CDCDSXSX r6:XSTTXGGT
#003 Lv01 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=710p(384c)+9o 492ms
  r0:XDGTXSXT r1:DCCGDDCG r2:STSTDSGD r3:GSXGCCTD r4:DDXTTSSX r5:CDCDSCTX r6:XSTTXGGT
#004 Lv01 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=742p(384c)+9o 402ms
  r0:GCGXCGST r1:XDGGXSXG r2:DCCTDDCD r3:GTXGDSGD r4:DDXTCCTX r5:CDCDTCTX r6:XSTTXGGT
#005 Lv01 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=770p(384c)+9o 476ms
  r0:GCGDXXDT r1:XDGGCDGG r2:DCCTXDXC r3:GTXGDTGD r4:DDXTCCTX r5:CDCDTCTX r6:XSTTXGGT
#006 Lv01 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=745p(384c)+9o 409ms
  r0:GCGDXTXT r1:XDGSCSGG r2:DCCDXSXC r3:GTXDDTGD r4:DDXGCCTX r5:CDCTDCTX r6:XSTGXGGT
#007 Lv01 T07 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=791p(384c)+9o 482ms
  r0:GXDSTCTT r1:XCGSCSGG r2:DDGDXSXC r3:GTXSDTGD r4:DDXGCCTX r5:CDCTDCTX r6:XSTGXGGT
#008 Lv01 T07 [bounty_draft] reply={"p":1} -> pick 1 | tok=664p(384c)+5o 399ms
#009 Lv02 T01 [combat] reply={"m":10} -> move 10 | tok=925p(384c)+5o 500ms
  r0:GXDGCTCX r1:XDGTDSCX r2:GGDSXCDC r3:TGDGSSGG r4:DTXSGSSX r5:TSTCGDDC r6:DSXXSCST
#010 Lv02 T02 [combat] reply={"m":1} -> move 1 | tok=836p(384c)+5o 489ms
  r0:GXDTSGDX r1:XDGGCTCX r2:GGDTDSCC r3:TGDSXCDG r4:DTXGGSGX r5:TSTCGDDC r6:DSXXSCST
#011 Lv02 T03 [combat] reply={"m":1} -> move 1 | tok=845p(384c)+5o 398ms
  r0:GTGTSGDX r1:XCGGCTCX r2:GXDTDSCC r3:TXGSXCDG r4:DTXGGSGX r5:TSTCGDDC r6:DSXXSCST
#012 Lv02 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=753p(384c)+9o 408ms
  r0:GTSXDSSD r1:XCCTXGDD r2:GXDGSTCC r3:TDSTDSDD r4:DTXSXSGG r5:TSTCGDDC r6:DSXXSCST
#013 Lv02 T05 [combat] reply={"m":0} -> move 0 | tok=800p(384c)+5o 433ms
  r0:GTSCSXSG r1:XCCTDCSD r2:GXDGTXDD r3:TDSTDGCC r4:DTXSXSDD r5:TSTCGDDC r6:DSXXSCST
#014 Lv02 T06 [combat] reply={"m":0} -> move 0 | tok=784p(384c)+5o 451ms
  r0:GSCTGXSG r1:XCGXDCSD r2:GXDCGXDD r3:TDSCDGCC r4:DTXSXSDD r5:TSTCGDDC r6:DSXXSCST
#015 Lv02 T07 [combat] reply={"m":4} -> move 4 | tok=784p(384c)+5o 393ms
  r0:GSCTGXXG r1:XCGXDCCD r2:GXDCGXSD r3:TDSCDGSC r4:DTXSXSTD r5:TSTCGDTC r6:DSXXSCCT
#016 Lv02 T08 [combat] reply={"m":0} -> move 0 | tok=784p(384c)+5o 1004ms
  r0:GSCTGXGX r1:XCGXDCDS r2:GXDCGXCD r3:TDSCDGXC r4:DTXSXTCD r5:TSTCGDTC r6:DSXXSCCT
#017 Lv02 T09 [combat] reply={"m":16} -> move 16 | tok=996p(384c)+5o 996ms
  r0:GSXGDDTX r1:XCCTCXDS r2:GXGCGCCD r3:TDDCDXDX r4:DTSTDTDD r5:TSTSGDTC r6:DSXXSCCT
#018 Lv02 T10 [combat] reply={"m":4} -> move 4 | tok=916p(384c)+5o 423ms
  r0:GSXGXDGD r1:XCCTDDTX r2:GXGCCXDS r3:TDDCGCCD r4:DTSTDXDX r5:TSTSGTTC r6:DSXXSCCT
#019 Lv02 T11 [combat] reply={"m":9} -> move 9 | tok=853p(384c)+5o 474ms
  r0:GSXCXTTD r1:XCCGXDGX r2:GXGTDDTS r3:TDDCGXDD r4:DTSTDXDX r5:TSTSGTTC r6:DSXXSCCT
#020 Lv02 T12 [combat] reply={"t":0,"m":12} -> tmove 0 12 | tok=877p(384c)+9o 507ms
  r0:XCTDGTTD r1:SCCSXDGX r2:GSGTDDTS r3:TCDDGXDD r4:DXTTDXDX r5:TDDCGTTC r6:DSXXSCCT
#021 Lv02 T13 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=727p(384c)+9o 478ms
  r0:XGGTDSCX r1:SXDCTGXX r2:GGTDXGGC r3:TCGDXDCD r4:XXTTGSDX r5:TGDCGTCS r6:DSXXSCGD
#022 Lv02 T14 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=726p(384c)+9o 492ms
  r0:TSXCTSCX r1:XGGCDGXX r2:SXDDXGGC r3:TCTDXDCD r4:XXTTGSDX r5:TGDCGTCS r6:DSXXSCGD
#023 Lv02 T15 [combat] reply={"m":8} -> move 8 | tok=817p(384c)+5o 381ms
  r0:TSXTSSCX r1:XGGCTGXX r2:SXDTCGGC r3:TCTCTDCD r4:XXTTGSDX r5:TGDCGTCS r6:DSXXSCGD
#024 Lv02 T16 [combat] reply={"m":11} -> move 11 | tok=930p(384c)+5o 526ms
  r0:TSXTSGCD r1:XGGCTSCX r2:SXDTCGXG r3:TCTCTGGS r4:XXTTGSCC r5:TGDCGTCS r6:DSXXSCGD
#025 Lv02 T16 [bounty_draft] reply={"p":1} -> pick 1 | tok=661p(384c)+5o 473ms
#026 Lv03 T01 [combat] reply={"m":7} -> move 7 | tok=906p(384c)+5o 526ms
  r0:XCDSDDXT r1:CCSSTXDG r2:XXCCDSXX r3:CCGGXCCT r4:SDCDXDDS r5:TDGTGTSS r6:XGTTCSXX
#027 Lv03 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=816p(384c)+9o 489ms
  r0:XDXXDDXT r1:CCDSTXDG r2:XTSSDSXX r3:CXGGXCCT r4:SDCDXDDS r5:TDGTGTSS r6:XGTTCSXX
#028 Lv03 T03 [combat] reply={"m":6} -> move 6 | tok=902p(384c)+5o 399ms
  r0:DDXXDCGD r1:CCDDTDXT r2:XTSDDSDG r3:CXGGXCCT r4:SDCDXDDS r5:TDGTGTSS r6:XGTTCSXX
#029 Lv03 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=743p(384c)+9o 399ms
  r0:DDXCSCGD r1:CCSTDTXT r2:XTSDDSDG r3:CXGGXCCT r4:SDCDXDDS r5:TDGTGTSS r6:XGTTCSXX
#030 Lv03 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=777p(384c)+9o 403ms
  r0:TXGXDCGD r1:DDXSSCXT r2:XTSTDTSG r3:CXGGXCCT r4:SDCDXDDS r5:TDGTGTSS r6:XGTTCSXX
#031 Lv03 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=757p(384c)+9o 490ms
  r0:TXCSDTDG r1:DDGSSCGD r2:XTSTDCXT r3:CXGGXTSG r4:SDCDXCCT r5:TDGTGDDS r6:XGTTCTXX
#032 Lv03 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=745p(384c)+9o 490ms
  r0:TXXCTTDG r1:DDCSDSGD r2:XTGTDDXT r3:CXGGXTSG r4:SDCDXTCT r5:TDGTGDDS r6:XGTTCTXX
#033 Lv03 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=748p(384c)+9o 540ms
  r0:CTXCCTDG r1:TCSCDSGD r2:DGGSDDXT r3:CTTGXTSG r4:SSCDXTCT r5:TXCTGDDS r6:XGTTCTXX
#034 Lv03 T09 [combat] reply={"m":1} -> move 1 | tok=869p(384c)+5o 464ms
  r0:SDCTDGSC r1:DTXTGTGC r2:XXTSXDCT r3:XTDDXGXT r4:GDXTGTXC r5:CGGDXSTC r6:CDXGDSXG
#035 Lv03 T10 [combat] reply={"t":1,"m":11} -> tmove 1 11 | tok=948p(384c)+9o 480ms
  r0:XGXSXGSC r1:SSTTCTGC r2:DDTTGDCT r3:XTCSTGXT r4:GDXTGTXC r5:CGGDGSTC r6:CDXGDSXG
#036 Lv03 T11 [combat] reply={"m":7} -> move 7 | tok=866p(384c)+5o 408ms
  r0:XCTDSGSC r1:SGXSXTGC r2:DSTTCDCT r3:XDTTGGXT r4:GTCSTTXC r5:CDXTGSTC r6:CDXDDSXG
#037 Lv03 T12 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=861p(384c)+9o 511ms
  r0:XCTSSDSC r1:SGXTSGGC r2:DSTSXTCT r3:XDTDCDXT r4:GTCSGGXC r5:CDXSGSTC r6:CDXDDSXG
#038 Lv03 T12 [bounty_draft] reply={"p":2} -> pick 2 | tok=653p(384c)+5o 482ms
#039 Lv04 T01 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=962p(384c)+9o 404ms
  r0:SGCSDTGT r1:TTXSSCST r2:TDTGSTCG r3:SCCGGCSX r4:SCGTGSDG r5:CXGSDSTG r6:TDSCDXSS
#040 Lv04 T02 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=842p(384c)+9o 487ms
  r0:SDXDSGGT r1:TGCXDTST r2:TTXSDCCG r3:SDTDSTSX r4:SCGGXCDG r5:CXGTGSTG r6:TDSCDXSS
#041 Lv04 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=830p(384c)+9o 408ms
  r0:XTDSTGGT r1:SXDCGTST r2:TDXSSCCG r3:SCSDSTSX r4:SDDGXCDG r5:XGCTGSTG r6:TDSCDXSS
#042 Lv04 T04 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=914p(384c)+9o 455ms
  r0:XTTDTDGT r1:SXDSDTST r2:TDDCTCCG r3:SCXDSTSX r4:SDDGXCDG r5:XGCTGSTG r6:TDSCDXSS
#043 Lv04 T05 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=842p(384c)+9o 427ms
  r0:XTGDTDGT r1:SXDSDTST r2:TDCCTCCG r3:SCGXSTSX r4:SDTGXCDG r5:XGCTGSTG r6:TDSCDXSS
#044 Lv04 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=768p(384c)+9o 478ms
  r0:XGTGXCGT r1:STTCGSST r2:TXGSTGCG r3:SCGXSDSX r4:SDTGXCDG r5:XGCTGSTG r6:TDSCDXSS
#045 Lv04 T07 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=855p(384c)+9o 520ms
  r0:SGDGXGSD r1:SGTCGCGT r2:CXGSTSST r3:SCGXSGCG r4:XDTGXDSX r5:XGCTGCDG r6:TDSCDXTG
#046 Lv04 T08 [combat] reply={"m":0} -> move 0 | tok=981p(384c)+5o 474ms
  r0:SGDXDTTD r1:SGTGXGST r2:CXGCGCGT r3:SCGXTGCG r4:XDTGXDSX r5:XGCTGCDG r6:TDSCDXTG
#047 Lv04 T09 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=939p(384c)+9o 530ms
  r0:SGDXDTDC r1:SGTGXGSS r2:CXGCGCGG r3:SCGXTGCG r4:XDTGXDSC r5:XGCTGCDX r6:TDSCDXTX
#048 Lv04 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=841p(384c)+9o 460ms
  r0:SGDXDGCG r1:SGTGXXDC r2:CXGCCDSS r3:SCGXTTCG r4:XDTGXDSC r5:XGCTGCDX r6:TDSCDXTX
#049 Lv04 T11 [combat] reply={"m":2} -> move 2 | tok=782p(384c)+5o 493ms
  r0:SGCXGXCG r1:STSCGGDC r2:CXDGDDSS r3:SCDXTTCG r4:XDTGXDSC r5:XGCTGCDX r6:TDSCDXTX
#050 Lv04 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=781p(384c)+9o 421ms
  r0:XGCXGXCG r1:DTSCGGDC r2:XXDGDDSS r3:DCDXTTCG r4:GDTGXDSC r5:CGCTGCDX r6:TDSCDXTX
#051 Lv04 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=716p(384c)+9o 389ms
  r0:XGGSCSCG r1:DTDXGXDC r2:XXTCDDSS r3:DCCXTTCG r4:GTSGXDSC r5:CGCTGCDX r6:TDSCDXTX
#052 Lv04 T14 [combat] reply={"m":0} -> move 0 | tok=768p(384c)+5o 492ms
  r0:XGGSGSDG r1:DTDSCSCC r2:XXTCGXSS r3:DCCXTTCG r4:GTSGXDSC r5:CGCTGCDX r6:TDSCDXTX
#053 Lv04 T15 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=761p(384c)+9o 496ms
  r0:XGDGSGDG r1:DTDCCSCC r2:XXTCGXSS r3:DCCXTTCG r4:GTSGXDSC r5:CGCTGCDX r6:TDSCDXTX
#054 Lv04 T16 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=847p(384c)+9o 426ms
  r0:XGDTSCSG r1:DTDGCGDG r2:XXTDGXCC r3:DCXGTTCG r4:GTSGXDSC r5:CGCTGCDX r6:TDSCDXTX
#055 Lv04 T16 [bounty_draft] reply={"p":1} -> pick 1 | tok=656p(384c)+5o 471ms
#056 Lv05 T01 [combat] reply={"t":1,"m":12} -> tmove 1 12 | tok=977p(384c)+9o 428ms
  r0:DGXSTTXS r1:CCSCDDXG r2:GSGGSXGG r3:CXDSTGGC r4:SDDSTSST r5:GGXCSTXS r6:XXTXSGDT
#057 Lv05 T02 [combat] reply={"t":1,"m":11} -> tmove 1 11 | tok=1007p(384c)+9o 486ms
  r0:DTDSTTXS r1:DGXSDDXG r2:CCSCSXGG r3:GSGGTGGC r4:CXDSTSST r5:SDDSSTXS r6:GGTCSGDT
#058 Lv05 T03 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=863p(384c)+9o 562ms
  r0:DTDSTXSS r1:DGXSXTXG r2:CCSCSDXG r3:GSGGTXGC r4:CXDTDGGT r5:SDDSSTXS r6:GGTCTGDT
#059 Lv05 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=798p(384c)+9o 428ms
  r0:XTGXTXCS r1:DTDCXTTG r2:DGXSSDDG r3:GSGGTGSC r4:CXDTDGGT r5:SDDSSTXS r6:GGTCTGDT
#060 Lv05 T05 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=766p(384c)+9o 499ms
  r0:GCGDXXGS r1:XTXTCTCG r2:DTTCSDDG r3:DSGSTGSC r4:CXGTDGGT r5:SDXSSTXS r6:GGTCTGDT
#061 Lv05 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=838p(384c)+9o 507ms
  r0:GTCDXXGS r1:XDTTCTCG r2:DCTDSDDG r3:DTCCTGSC r4:CXXTDGGT r5:SDXSSTXS r6:GGTCTGDT
#062 Lv05 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=808p(384c)+9o 474ms
  r0:GCCDXCGS r1:XDTTCSCG r2:DCGDSGDG r3:DTCCTXSC r4:CXXTDTGT r5:SDXSSDXS r6:GGTCTTDT
#063 Lv05 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=832p(384c)+9o 495ms
  r0:GCCDXTCS r1:CXTTXSGG r2:GCGDSGDG r3:GTCCTXSC r4:CXXTDTGT r5:SDXSSDXS r6:GGTCTTDT
#064 Lv05 T09 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=818p(384c)+9o 425ms
  r0:XTDDXTCS r1:SXTTXSGG r2:SCGDSGDG r3:DTCCTXSC r4:CXXTDTGT r5:SDXSSDXS r6:GGTCTTDT
#065 Lv05 T10 [combat] reply={"m":3} -> move 3 | tok=804p(384c)+5o 463ms
  r0:XTDDCGGD r1:SXTTXXTS r2:SCGDXTCG r3:DTCCTXDC r4:CXXTDTGT r5:SDXSSDXS r6:GGTCTTDT
#066 Lv05 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=732p(384c)+9o 408ms
  r0:XTCCSSGD r1:STDXXGTS r2:SXDGTCCG r3:DCGSSGDC r4:CXXTDXGT r5:SDXSSDXS r6:GGTCTTDT
#067 Lv05 T12 [combat] reply={"m":4} -> move 4 | tok=819p(384c)+5o 494ms
  r0:XTCCTCTX r1:STDXSTTD r2:SXDGXSGS r3:DCGSTGTG r4:CXXTSGDT r5:SDXSDXGS r6:GGTCSDXD
#068 Lv05 T13 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=801p(384c)+9o 400ms
  r0:XTCCDSCD r1:STDXDCGX r2:SXDGSTDD r3:DCGSTSTS r4:CXXTSGDT r5:SDXDXXGS r6:GGTCTDXD
#069 Lv05 T14 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=768p(384c)+9o 412ms
  r0:XTCXSTTD r1:STDGDTCX r2:SXDCTXGD r3:DCGXDSDS r4:CXXGDCDT r5:SDDTSGGS r6:GGTCTDXD
#070 Lv05 T15 [combat] reply={"m":4} -> move 4 | tok=837p(384c)+5o 525ms
  r0:XCTTSTTD r1:STSXDTCX r2:STGGTXGD r3:DXCCDSDS r4:CCGGDCDT r5:SDDTSGGS r6:GGTCTDXD
#071 Lv05 T16 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=874p(384c)+9o 467ms
  r0:XCTTXGTD r1:STSTGTCX r2:STGGCTGD r3:DXCCSSDS r4:CCGGTCDT r5:SDDTSGGS r6:GGTCTDXD
#072 Lv05 T17 [combat] reply={"m":7} -> move 7 | tok=837p(384c)+5o 383ms
  r0:XCCDCGTD r1:SCTXXTCX r2:STSTCTGD r3:DXCCSSDS r4:CCGGTCDT r5:SDDTSGGS r6:GGTCTDXD
#073 Lv05 T18 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=822p(384c)+9o 392ms
  r0:XXSXXCDD r1:SCSGCXTX r2:STGDSGCD r3:DXSCXTGD r4:CCGGTCDT r5:SDDTSGGS r6:GGTCTDXD
#074 Lv05 T18 [power_draft] reply={"p":2} -> pick 2 | tok=694p(384c)+5o 420ms
#075 Lv06 T01 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=1008p(384c)+9o 517ms
  r0:SGSXSDDG r1:GTXSDSSC r2:GSGTCSTG r3:SXTDSGGX r4:GDGGDSSC r5:CDTXXDTC r6:SSTCCXCD
#076 Lv06 T02 [combat] reply={"m":5} -> move 5 | tok=948p(384c)+5o 474ms
  r0:SGSDCDGG r1:GTXXDSTC r2:GSGTCSTG r3:SXTDSGGX r4:GDGGDSSC r5:CDTXXDTC r6:SSTCCXCD
#077 Lv06 T03 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=921p(384c)+9o 494ms
  r0:SGSDCCGG r1:GTXXDDTC r2:GSGTCCTG r3:SXTDGCGX r4:GDGGDDSC r5:CDTXXDTC r6:SSTCCXCD
#078 Lv06 T04 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=1040p(384c)+9o 485ms
  r0:SGCSXGDX r1:GTGCSDSC r2:GSTTCXSG r3:SXTDCDGX r4:GDSXDCSC r5:CDXTCCTC r6:SSGCCDCD
#079 Lv06 T05 [combat] reply={"m":8} -> move 8 | tok=1038p(384c)+5o 514ms
  r0:SGCSXGGX r1:GTGCSDDC r2:GSTTCXSG r3:SXTDCDDX r4:GDSXDCGC r5:CDXTCCTC r6:SSGCCDCD
#080 Lv06 T06 [combat] reply={"m":15} -> move 15 | tok=1036p(384c)+5o 488ms
  r0:SGCCTCGX r1:GTGSCGGC r2:GSTCSDDG r3:SXTTSXSX r4:GDSXXCGC r5:CDXTSCTC r6:SSGCCDCD
#081 Lv06 T07 [combat] reply={"t":0,"m":15} -> tmove 0 15 | tok=1009p(384c)+9o 489ms
  r0:SGCSGXGX r1:GTCSSGGC r2:GSGCCSDG r3:SXTSTXSX r4:GDTCCGGC r5:CDSTTDTC r6:SSGTCXDD
#082 Lv06 T08 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=937p(384c)+9o 490ms
  r0:SGCSGGXG r1:GTCSSGTD r2:GSGCCXGX r3:SXTSTSDC r4:GDTCCXSX r5:CDSTTGGC r6:SSGTCXTC
#083 Lv06 T09 [combat] reply={"m":11} -> move 11 | tok=940p(384c)+5o 757ms
  r0:GCGGXCXG r1:SGTSCGTD r2:GTDGTGGX r3:GSCDGXDC r4:SXGGTXSX r5:GDTCCGGC r6:CDGTCXTC
#084 Lv06 T10 [combat] reply={"m":0} -> move 0 | tok=837p(384c)+5o 747ms
  r0:SCGTGCTG r1:GSTGXSXD r2:XTDXCGTX r3:CSCGTDGC r4:SXGSTTSX r5:GDTCCTGC r6:CDGTCCTC
#085 Lv06 T11 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=871p(384c)+9o 495ms
  r0:XSDDGTTG r1:GCTTGCTD r2:XTDXXSXX r3:CSCGCGTC r4:SXGSTDGX r5:GDTCTTSC r6:CDGTCTGT
#086 Lv06 T11 [bounty_draft] reply={"p":1} -> pick 1 | tok=688p(384c)+5o 468ms
#087 Lv07 T01 [combat] reply={"m":2} -> move 2 | tok=961p(384c)+5o 429ms
  r0:CDDXCXTT r1:GTSDXCDG r2:CSCTGSTD r3:CGSXDTSD r4:TCCXGGCG r5:XDTCTDSS r6:GXGCCSSX
#088 Lv07 T02 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=1010p(384c)+9o 492ms
  r0:CDXDSDTT r1:GTGDGCDG r2:CSSCXSTD r3:CGCTGCSD r4:TCSGCSCG r5:XDXSGTSS r6:GXGXCSSX
#089 Lv07 T03 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=881p(384c)+9o 487ms
  r0:CDXDSDST r1:GTGDGCTG r2:CSSCXSXD r3:CGCTGCXD r4:TCSGCCTG r5:XDXSGTDS r6:GXGXCSTX
#090 Lv07 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=826p(384c)+9o 489ms
  r0:TXXDSXST r1:CDXDGDTG r2:GTGCXSXD r3:CSSTGDXD r4:CGCGCSTG r5:TCSSGTDS r6:GDGXCSTX
#091 Lv07 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=799p(384c)+9o 493ms
  r0:SGSDSXST r1:SDXDGDTG r2:GTGCXSXD r3:TSSTGDXD r4:GGCGCSTG r5:TCSSGTDS r6:GDGXCSTX
#092 Lv07 T06 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=875p(384c)+9o 396ms
  r0:SGSDSSCX r1:SDXDGXST r2:GTGCXSGG r3:TSSTGDSD r4:GGCGCSTG r5:TCSSGDXS r6:GDGXCSXX
#093 Lv07 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=836p(384c)+9o 499ms
  r0:SGSDSSCG r1:SDXDGCCT r2:GTGCXCGG r3:TSSTGDSD r4:GGCGCSTG r5:TCSSGDXS r6:GDGXCSXX
#094 Lv07 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=832p(384c)+9o 509ms
  r0:SGDGTSCG r1:SDXDGCCT r2:GTGCXCGG r3:TSSTGDSD r4:GGCGCSTG r5:TCSSGDXS r6:GDGXCSXX
#095 Lv07 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=816p(384c)+9o 539ms
  r0:SDTDXSXG r1:SGTSTCCT r2:GTXCXGDG r3:TSSTGDSD r4:GGCGCSTG r5:TCSSGDXS r6:GDGXCSXX
#096 Lv07 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=853p(384c)+9o 539ms
  r0:SDSDXSST r1:SGCSTSXG r2:GXTCXCCT r3:TSSTGGSG r4:GGCGCSTG r5:TCSSGDXS r6:GDGXCSXX
#097 Lv07 T11 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=884p(384c)+9o 510ms
  r0:SDSSGCXS r1:SGCDTCDT r2:GXTSGDCG r3:TSSTTCST r4:GGCGCTXG r5:TCSSGDSS r6:GDGXCSTX
#098 Lv07 T12 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=870p(384c)+9o 482ms
  r0:SDSSGXXS r1:SGCDTDDT r2:GXTSGXDG r3:TSSTTSST r4:GGCGCTXG r5:TCSSGDSS r6:GDGXCSTX
#099 Lv07 T13 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=850p(384c)+9o 426ms
  r0:SDSSGTDX r1:SGCDTSTS r2:GXTSGSCT r3:TSSTTXXG r4:GGCGCSST r5:TCSSGTXG r6:GDGXCDTX
#100 Lv07 T14 [combat] reply={"m":6} -> move 6 | tok=875p(384c)+5o 462ms
  r0:SXGDCTDX r1:SXXTGSTS r2:GDSCTSCT r3:TGDSGXXG r4:GXXDCSST r5:TGTGGTXG r6:GDGXCDTX
#101 Lv07 T15 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=838p(384c)+9o 422ms
  r0:SDDTDTDX r1:SXGDCSTS r2:GXXTGSCT r3:TDSCTXXG r4:GGDSGSST r5:TXXDCTXG r6:GDTXCDTX
#102 Lv07 T16 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=838p(384c)+9o 503ms
  r0:SGCXSTDX r1:SXGTCSTS r2:GXXTGSCT r3:TDSCTXXG r4:GGDSGSST r5:TXXDCTXG r6:GDTXCDTX
#103 Lv07 T17 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=866p(384c)+9o 483ms
  r0:SXGSXTDX r1:SGTDSSTS r2:GGCXGSCT r3:TXGTTXXG r4:GXXTGSST r5:TDSCCTXG r6:GGTSCDTX
#104 Lv07 T18 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=784p(384c)+9o 393ms
  r0:SDXCTDDX r1:STTSXGTS r2:GDCDSDCT r3:TXGXGCXG r4:GXXTGXST r5:TDSCCTXG r6:GGTSCDTX
#105 Lv07 T19 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=802p(384c)+9o 388ms
  r0:SDCTTDTX r1:SDXCXGXS r2:GTTSSDGT r3:TDCDGCDG r4:GXGTGSTT r5:TDSCCTCG r6:GGTSCDTX
```

</details>
