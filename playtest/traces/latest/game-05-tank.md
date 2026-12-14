# Game 05 · BULWARK (Tank) — CLEARED LV 15

- **Agent:** `BULWARK` (Tank persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **CLEARED LV 15** (`victory`, Level `15/15`, Stage `3`)
- **Final Hero:** LV `15` | HP `289/360` | SHD `29` | ATK `34` | Mult `1.6x`
- **Final Powers (3/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] DUST CLOAK` (T1 cactus, 6g) · `[2] QUICK DRAW` (T2 star, 10g)
- **Bounties Picked (12):** `saloon_tonic`, `bandolier_charge`, `saloon_tonic`, `saloon_tonic`, `bandolier_charge`, `iron_sights`, `bandolier_charge`, `bandolier_charge`, `iron_sights`, `saloon_tonic`, `saloon_tonic`, `saloon_tonic`
- **Combat Telemetry:** `316` swaps | `88` extra turns | `4963` dmg dealt | `1774` dmg taken
- **LLM Usage & Timing:** `330` decisions (`0` fallbacks) | Prompt `304,831` tok (Cached `127,744` tok, `41.9%`) | Completion `2,098` tok | Total `306,929` tok | `151.32s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 3` — (4,3-4,4) 3S+3C | (4,3-4,4) 3S+3C |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `tmove 0 0` — (1,2-1,3) 3C | Took 14 dmg |
| 3 | 1 | `combat` | 166/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 0` — (1,4-1,5) 3X ~18dmg | Dealt 18 dmg |
| 4 | 1 | `combat` | 166/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 0` — (1,3-2,3) 3T | (1,3-2,3) 3T |
| 5 | 1 | `combat` | 166/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 1` — (1,2-1,3) 4D +TURN | +1 EXTRA TURN |
| 6 | 1 | `combat` | 166/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 0` — (2,0-3,0) 3T | (2,0-3,0) 3T |
| 7 | 1 | `combat` | 166/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 2` — (2,1-2,2) 4S +TURN | +1 EXTRA TURN |
| 8 | 1 | `combat` | 166/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 0` — (1,2-2,2) 3T | (1,2-2,2) 3T |
| 9 | 1 | `combat` | 166/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `tmove 0 1` — (3,1-4,1) 3X ~18dmg | Dealt 18 dmg |
| 10 | 1 | `combat` | 166/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 32/68hp | `move 6` — (3,3-3,4) 4C +TURN | +1 EXTRA TURN |
| 11 | 1 | `combat` | 166/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 32/68hp | `tmove 0 5` — (4,4-4,5) 3X ~18dmg | Dealt 32 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 12 | 1 | `bounty_draft` | 166/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 2 (HP 166->210) |
| 13 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 5` — (2,6-2,7) 5T +TURN | Dealt 31 dmg; +1 EXTRA TURN |
| 14 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 56/87hp | `move 1` — (0,3-0,4) 3X ~18dmg | Dealt 18 dmg |
| 15 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 38/87hp | `move 0` — (1,3-2,3) 3D | (1,3-2,3) 3D |
| 16 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 38/87hp | `move 2` — (2,6-3,6) 3X ~18dmg | Dealt 18 dmg |
| 17 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 20/87hp | `move 1` — (3,5-3,6) 3D+3S | (3,5-3,6) 3D+3S |
| 18 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 20/87hp | `tmove 0 0` — (1,3-1,4) 3C | (1,3-1,4) 3C |
| 19 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 20/87hp | `move 2` — (2,4-3,4) 3S | (2,4-3,4) 3S |
| 20 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 20/87hp | `move 2` — (0,3-1,3) 3G+4C +TURN +3gold | +1 EXTRA TURN |
| 21 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 20/87hp | `tmove 0 6` — (5,4-5,5) 3X ~18dmg | Dealt 18 dmg |
| 22 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 2/87hp | `move 6` — (4,3-4,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 2 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 23 | 2 | `bounty_draft` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 3 (HP 210->210) |
| 24 | 3 | `combat` | 210/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 2` — (1,4-1,5) 3X ~20dmg | Dealt 20 dmg |
| 25 | 3 | `combat` | 210/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 57/77hp · [1]DUST DRIFTER 77/77hp | `move 5` — (2,2-3,2) 3D+3C | (2,2-3,2) 3D+3C |
| 26 | 3 | `combat` | 210/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 57/77hp · [1]DUST DRIFTER 77/77hp | `move 1` — (0,6-0,7) 3S | (0,6-0,7) 3S |
| 27 | 3 | `combat` | 210/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 57/77hp · [1]DUST DRIFTER 77/77hp | `move 0` — (2,5-2,6) 3D | (2,5-2,6) 3D |
| 28 | 3 | `combat` | 210/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 57/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 3` — (4,5-5,5) 3X ~20dmg | Dealt 20 dmg; Took 13 dmg |
| 29 | 3 | `combat` | 197/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 37/77hp · [1]DUST DRIFTER 77/77hp | `move 2` — (3,5-3,6) 4C +TURN | +1 EXTRA TURN |
| 30 | 3 | `combat` | 197/210hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 37/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 3` — (2,5-3,5) 3X ~20dmg | Dealt 20 dmg |
| 31 | 3 | `combat` | 197/210hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 17/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 2` — (5,6-6,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 17 dmg; KO'd DUST DRIFTER |
| 32 | 3 | `combat` | 197/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `move 2` — (0,2-1,2) 4T +TURN | +1 EXTRA TURN |
| 33 | 3 | `combat` | 197/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `move 5` — (3,3-4,3) 4D +TURN | +1 EXTRA TURN |
| 34 | 3 | `combat` | 197/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `move 2` — (1,4-1,5) 3X ~20dmg | Dealt 20 dmg |
| 35 | 3 | `combat` | 197/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 57/77hp | `move 14` — (5,6-6,6) 4T +TURN | +1 EXTRA TURN |
| 36 | 3 | `combat` | 197/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 57/77hp | `move 13` — (4,4-5,4) 4G+3C +TURN +4gold | Cast SNAP SHOT; Dealt 38 dmg; +1 EXTRA TURN |
| 37 | 3 | `combat` | 197/210hp 20atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 19/77hp | `tmove 1 3` — (1,5-1,6) 3X ~20dmg | Dealt 19 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 38 | 3 | `bounty_draft` | 197/210hp 20atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 4 (HP 197->240) |
| 39 | 4 | `combat` | 240/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `move 3` — (2,6-3,6) 3X ~20dmg+3D | Dealt 20 dmg |
| 40 | 4 | `combat` | 240/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 78/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (5,1-6,1) 3D | Dealt 24 dmg |
| 41 | 4 | `combat` | 240/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 54/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (1,5-1,6) 3C | (1,5-1,6) 3C |
| 42 | 4 | `combat` | 240/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 54/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (2,6-2,7) 3X ~20dmg | Dealt 20 dmg |
| 43 | 4 | `combat` | 240/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 34/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 6` — (3,3-3,4) 3D+3S | Took 23 dmg |
| 44 | 4 | `combat` | 217/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 34/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,6-1,6) 3D | (0,6-1,6) 3D |
| 45 | 4 | `combat` | 217/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 34/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (3,1-4,1) 3T | (3,1-4,1) 3T |
| 46 | 4 | `combat` | 217/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 34/98hp · [1]DUST DRIFTER 81/81hp | `move 7` — (4,1-5,1) 3X ~20dmg | Dealt 20 dmg; Took 12 dmg |
| 47 | 4 | `combat` | 205/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 14/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 5` — (3,1-3,2) 3S+3T | (3,1-3,2) 3S+3T |
| 48 | 4 | `combat` | 205/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 14/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (0,4-0,5) 3S | (0,4-0,5) 3S |
| 49 | 4 | `combat` | 205/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 14/98hp · [1]DUST DRIFTER 81/81hp | `move 1` — (0,6-0,7) 3T | (0,6-0,7) 3T |
| 50 | 4 | `combat` | 205/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 14/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (1,3-2,3) 3X ~20dmg | Dealt 14 dmg; KO'd CATTLE RUSTLER |
| 51 | 4 | `combat` | 205/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 9` — (5,2-6,2) 3S | Took 11 dmg |
| 52 | 4 | `combat` | 194/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 3` — (2,2-2,3) 4C +TURN | +1 EXTRA TURN |
| 53 | 4 | `combat` | 194/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 9` — (4,2-4,3) 4D +TURN | +1 EXTRA TURN |
| 54 | 4 | `combat` | 194/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 0` — (0,5-1,5) 3T | Took 11 dmg |
| 55 | 4 | `combat` | 183/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 17` — (5,5-6,5) 3S | Took 11 dmg |
| 56 | 4 | `combat` | 172/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 3` — (1,4-1,5) 3X ~20dmg | Dealt 20 dmg |
| 57 | 4 | `combat` | 172/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 61/81hp | `move 12` — (5,4-5,5) 3T | (5,4-5,5) 3T |
| 58 | 4 | `combat` | 172/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 61/81hp | `move 3` — (2,4-3,4) 3X ~20dmg | Dealt 20 dmg |
| 59 | 4 | `combat` | 172/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 41/81hp | `tmove 1 9` — (5,7-6,7) 3X ~20dmg | Dealt 20 dmg |
| 60 | 4 | `combat` | 172/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 21/81hp | `move 8` — (5,5-6,5) 3T | (5,5-6,5) 3T |
| 61 | 4 | `combat` | 172/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 21/81hp | `move 3` — (2,5-3,5) 3G+3S +3gold | +1 EXTRA TURN |
| 62 | 4 | `combat` | 172/240hp 20atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 21/81hp | `move 3` — (1,5-2,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 21 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 63 | 4 | `bounty_draft` | 172/240hp 20atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 5 (HP 172->267) |
| 64 | 5 | `combat` | 267/270hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 3` — (1,5-2,5) 4D +TURN | Dealt 24 dmg; +1 EXTRA TURN |
| 65 | 5 | `combat` | 267/270hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 117/141hp · [1]CATTLE RUSTLER 103/103hp | `move 8` — (3,6-4,6) 3G+3C +3gold | (3,6-4,6) 3G+3C +3gold |
| 66 | 5 | `combat` | 267/270hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 117/141hp · [1]CATTLE RUSTLER 103/103hp | `move 2` — (2,3-2,4) 3D+3C | Took 17 dmg |
| 67 | 5 | `combat` | 250/270hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 117/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 2` — (3,4-3,5) 3X ~20dmg | Dealt 20 dmg |
| 68 | 5 | `combat` | 250/270hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 97/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 0` — (1,3-2,3) 3X ~20dmg | Dealt 20 dmg |
| 69 | 5 | `combat` | 250/270hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 77/141hp · [1]CATTLE RUSTLER 103/103hp | `move 5` — (2,4-2,5) 3S | (2,4-2,5) 3S |
| 70 | 5 | `combat` | 250/270hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 77/141hp · [1]CATTLE RUSTLER 103/103hp | `move 1` — (0,7-1,7) 3X ~20dmg | Dealt 20 dmg |
| 71 | 5 | `combat` | 250/270hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 57/141hp · [1]CATTLE RUSTLER 103/103hp | `move 0` — (0,3-0,4) 3T | Took 14 dmg |
| 72 | 5 | `combat` | 236/270hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 57/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 4` — (2,3-2,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; Took 20 dmg |
| 73 | 5 | `combat` | 216/270hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 19/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 0` — (1,2-2,2) 3D | Dealt 47 dmg; KO'd SALOON BRAWLER |
| 74 | 5 | `combat` | 216/270hp 20atk · [0]SNAP SHOT(T1 3/6) | [1]*CATTLE RUSTLER 75/103hp | `tmove 1 0` — (0,3-1,3) 3T | (0,3-1,3) 3T |
| 75 | 5 | `combat` | 216/270hp 20atk · [0]SNAP SHOT(T1 3/6) | [1]*CATTLE RUSTLER 75/103hp | `move 4` — (4,5-5,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg |
| 76 | 5 | `combat` | 216/270hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*CATTLE RUSTLER 37/103hp | `tmove 1 1` — (3,2-3,3) 3X ~20dmg | Dealt 20 dmg |
| 77 | 5 | `combat` | 216/270hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*CATTLE RUSTLER 17/103hp | `tmove 1 1` — (0,1-1,1) 3X ~20dmg | Dealt 17 dmg; KO'd CATTLE RUSTLER; Cleared Lv 5 -> power_draft |
| 78 | 5 | `power_draft` | 216/270hp 20atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 0` — Drafted DUST CLOAK (T1 cactus) | Drafted DUST CLOAK (T1 cactus); Started Lv 6 (HP 216->270) |
| 79 | 6 | `combat` | 270/270hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 16` — (5,4-5,5) 4X ~29dmg +TURN | Dealt 29 dmg; +1 EXTRA TURN |
| 80 | 6 | `combat` | 270/270hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 84/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 3` — (1,1-1,2) 5S +TURN | +1 EXTRA TURN |
| 81 | 6 | `combat` | 270/270hp 20atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 84/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 1` — (2,1-3,1) 3X ~20dmg | Cast SNAP SHOT; Dealt 58 dmg |
| 82 | 6 | `combat` | 270/270hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 26/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 0` — (1,3-2,3) 3T | Took 20 dmg |
| 83 | 6 | `combat` | 250/270hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 26/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 1` — (0,3-1,3) 4S +TURN | +1 EXTRA TURN |
| 84 | 6 | `combat` | 250/270hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 26/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 5` — (3,7-4,7) 3C +3cactus | (3,7-4,7) 3C +3cactus |
| 85 | 6 | `combat` | 250/270hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DUST OUTLAW 26/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `move 2` — (1,0-1,1) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 20 HP |
| 86 | 6 | `combat` | 270/270hp +21shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 26/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `move 2` — (0,4-1,4) 4T +TURN | Dealt 26 dmg; KO'd DUST OUTLAW; +1 EXTRA TURN |
| 87 | 6 | `combat` | 270/270hp +21shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST DRIFTER 90/90hp | `move 1` — (1,6-2,6) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK |
| 88 | 6 | `combat` | 270/270hp +42shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST DRIFTER 90/90hp | `move 1` — (1,3-2,3) 3C +3cactus | (1,3-2,3) 3C +3cactus |
| 89 | 6 | `combat` | 270/270hp +42shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST DRIFTER 90/90hp | `move 1` — (6,5-6,6) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Dealt 24 dmg |
| 90 | 6 | `combat` | 270/270hp +63shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST DRIFTER 66/90hp | `tmove 1 0` — (4,5-4,6) 3S | Blocked 12 dmg |
| 91 | 6 | `combat` | 270/270hp +51shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST DRIFTER 66/90hp | `tmove 1 0` — (2,1-3,1) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Blocked 12 dmg |
| 92 | 6 | `combat` | 270/270hp +60shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST DRIFTER 66/90hp | `move 6` — (3,4-4,4) 3D | Blocked 12 dmg |
| 93 | 6 | `combat` | 270/270hp +48shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST DRIFTER 66/90hp | `move 3` — (2,2-3,2) 3T | (2,2-3,2) 3T |
| 94 | 6 | `combat` | 270/270hp +48shd 20atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST DRIFTER 66/90hp | `tmove 1 1` — (4,2-5,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK |
| 95 | 6 | `combat` | 270/270hp +69shd 20atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST DRIFTER 66/90hp | `move 1` — (3,1-4,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; Blocked 12 dmg |
| 96 | 6 | `combat` | 270/270hp +57shd 20atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST DRIFTER 28/90hp | `tmove 1 0` — (2,2-2,3) 4X ~29dmg +TURN | Dealt 28 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 97 | 6 | `bounty_draft` | 270/270hp +57shd 20atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 7 (HP 270->270) |
| 98 | 7 | `combat` | 270/270hp 22atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 5` — (2,6-2,7) 4X ~32dmg +TURN | Dealt 32 dmg; +1 EXTRA TURN |
| 99 | 7 | `combat` | 270/270hp 22atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 96/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 6` — (2,6-2,7) 4S +TURN | +1 EXTRA TURN |
| 100 | 7 | `combat` | 270/270hp 22atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 96/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 3` — (2,3-2,4) 4S +TURN | +1 EXTRA TURN |
| 101 | 7 | `combat` | 270/270hp 22atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 96/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 9` — (5,3-6,3) 3X ~22dmg | Dealt 22 dmg |
| 102 | 7 | `combat` | 270/270hp 22atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 74/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 2` — (0,5-1,5) 4T +TURN | Cast SNAP SHOT; Dealt 47 dmg; +1 EXTRA TURN |
| 103 | 7 | `combat` | 270/270hp 22atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 27/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 0` — (2,5-2,6) 3C +3cactus | (2,5-2,6) 3C +3cactus |
| 104 | 7 | `combat` | 270/270hp 22atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 27/128hp (0/8) · [1]DUST OUTLAW 118/118hp (6/9) | `tmove 0 1` — (2,3-2,4) 3X ~22dmg | Dealt 22 dmg; Took 15 dmg |
| 105 | 7 | `combat` | 255/270hp 22atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 5/128hp (0/8) · [1]DUST OUTLAW 118/118hp (6/9) | `move 4` — (5,6-5,7) 3D | (5,6-5,7) 3D |
| 106 | 7 | `combat` | 255/270hp 22atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 5/128hp (3/8) · [1]DUST OUTLAW 118/118hp (6/9) | `tmove 0 3` — (5,5-6,5) 3S | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 35 dmg |
| 107 | 7 | `combat` | 220/270hp 22atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 5/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 1` — (2,1-2,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 42 HP; Enemy cast RATTLER BANDIT: VENOM SHOT; Blocked 18 dmg |
| 108 | 7 | `combat` | 262/270hp +5shd 22atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 5/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 1` — (3,4-3,5) 3T | Took 10 dmg (5 blocked) |
| 109 | 7 | `combat` | 252/270hp 22atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 5/128hp (0/8) · [1]DUST OUTLAW 118/118hp (7/9) | `move 6` — (4,7-5,7) 3D | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 58 dmg |
| 110 | 7 | `combat` | 194/270hp 22atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 5/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 0` — (1,6-1,7) 3T | (1,6-1,7) 3T |
| 111 | 7 | `combat` | 194/270hp 22atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 5/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 1` — (2,3-3,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 5 dmg; KO'd RATTLER BANDIT |
| 112 | 7 | `combat` | 194/270hp 22atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 118/118hp (6/9) | `tmove 1 2` — (2,1-2,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 42 HP; Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 113 | 7 | `combat` | 236/270hp +3shd 22atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 118/118hp (0/9) | `move 5` — (2,2-2,3) 3S | (2,2-2,3) 3S |
| 114 | 7 | `combat` | 236/270hp +3shd 22atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 118/118hp (0/9) | `move 2` — (0,7-1,7) 3C +3cactus | Took 12 dmg (3 blocked) |
| 115 | 7 | `combat` | 224/270hp 22atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 118/118hp (0/9) | `move 5` — (1,3-1,4) 3T | (1,3-1,4) 3T |
| 116 | 7 | `combat` | 224/270hp 22atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 118/118hp (3/9) | `move 7` — (2,4-3,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 42 HP |
| 117 | 7 | `combat` | 266/270hp +23shd 22atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 118/118hp (3/9) | `move 1` — (1,0-1,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 47 dmg |
| 118 | 7 | `combat` | 266/270hp +23shd 22atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 71/118hp (6/9) | `tmove 1 3` — (2,3-3,3) 5T +TURN | +1 EXTRA TURN |
| 119 | 7 | `combat` | 266/270hp +23shd 22atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 71/118hp (6/9) | `move 6` — (3,3-4,3) 3X ~22dmg | Dealt 22 dmg; Blocked 15 dmg |
| 120 | 7 | `combat` | 266/270hp +8shd 22atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 49/118hp (6/9) | `tmove 1 2` — (1,1-2,1) 3X ~22dmg | Dealt 22 dmg; Took 7 dmg (8 blocked) |
| 121 | 7 | `combat` | 259/270hp 22atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 27/118hp (6/9) | `tmove 1 8` — (4,5-5,5) 3S | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 122 | 7 | `combat` | 239/270hp 22atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 27/118hp (0/9) | `move 1` — (1,4-2,4) 3X ~22dmg | Dealt 22 dmg |
| 123 | 7 | `combat` | 239/270hp 22atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 5/118hp (6/9) | `move 10` — (5,3-5,4) 3C +3cactus | Took 22 dmg |
| 124 | 7 | `combat` | 217/270hp 22atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 5/118hp (6/9) | `tmove 1 1` — (1,2-1,3) 3X ~22dmg | Dealt 5 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 125 | 7 | `bounty_draft` | 217/270hp 22atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 8 (HP 217->270) |
| 126 | 8 | `combat` | 270/270hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 0` — (0,0-1,0) 3C +3cactus | (0,0-1,0) 3C +3cactus |
| 127 | 8 | `combat` | 270/270hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 140/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 0` — (0,0-1,0) 3T | Took 17 dmg |
| 128 | 8 | `combat` | 253/270hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 140/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 0` — (2,1-2,2) 3T | (2,1-2,2) 3T |
| 129 | 8 | `combat` | 253/270hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 140/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 1` — (1,1-2,1) 3X ~26dmg | Dealt 26 dmg; Took 17 dmg |
| 130 | 8 | `combat` | 236/270hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 114/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 3` — (3,2-3,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 34 HP; Blocked 17 dmg |
| 131 | 8 | `combat` | 270/270hp +6shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 114/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 2` — (2,2-2,3) 3C +3cactus | Took 11 dmg (6 blocked) |
| 132 | 8 | `combat` | 259/270hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 114/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 4` — (2,4-3,4) 3S | (2,4-3,4) 3S |
| 133 | 8 | `combat` | 259/270hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 114/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 0` — (0,1-0,2) 3X ~26dmg | Dealt 26 dmg |
| 134 | 8 | `combat` | 259/270hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 88/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 2` — (2,1-2,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 11 HP; Enemy cast DYNAMITE KID: TNT TOSS, DUST OUTLAW: SIX-SHOOTER; Took 22 dmg (23 blocked) |
| 135 | 8 | `combat` | 248/270hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 88/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 2` — (3,0-3,1) 3C +3cactus | Took 17 dmg |
| 136 | 8 | `combat` | 231/270hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 88/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 7` — (5,2-5,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 39 HP; Blocked 17 dmg |
| 137 | 8 | `combat` | 270/270hp +6shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 88/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 2` — (1,3-1,4) 4T +TURN | +1 EXTRA TURN |
| 138 | 8 | `combat` | 270/270hp +6shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 88/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 7` — (4,0-4,1) 3D+3S | (4,0-4,1) 3D+3S |
| 139 | 8 | `combat` | 270/270hp +6shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 88/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 1` — (1,4-1,5) 3X ~26dmg | Dealt 26 dmg |
| 140 | 8 | `combat` | 270/270hp +6shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 62/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `move 2` — (4,4-4,5) 3S | Enemy cast DYNAMITE KID: TNT TOSS, DUST OUTLAW: SIX-SHOOTER; Took 39 dmg (6 blocked) |
| 141 | 8 | `combat` | 231/270hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 62/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 2` — (4,5-4,6) 3C +3cactus | Took 17 dmg |
| 142 | 8 | `combat` | 214/270hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 62/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 4` — (2,5-3,5) 4S +TURN | +1 EXTRA TURN |
| 143 | 8 | `combat` | 214/270hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 62/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 0` — (1,6-1,7) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 42 HP; Took 15 dmg (23 blocked) |
| 144 | 8 | `combat` | 241/270hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 62/140hp (4/8) · [1]DUST OUTLAW 124/124hp (4/9) | `tmove 0 0` — (3,2-3,3) 3X ~26dmg | Dealt 57 dmg; Took 17 dmg |
| 145 | 8 | `combat` | 224/270hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 5/140hp (4/8) · [1]DUST OUTLAW 124/124hp (4/9) | `move 1` — (1,5-2,5) 3G+3C +3gold +3cactus | Enemy cast DYNAMITE KID: TNT TOSS, DUST OUTLAW: SIX-SHOOTER; Took 153 dmg |
| 146 | 8 | `combat` | 71/270hp 26atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 5/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 2` — (2,5-2,6) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 5 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 147 | 8 | `combat` | 71/270hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 124/124hp (6/9) | `move 0` — (2,0-2,1) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 42 HP |
| 148 | 8 | `combat` | 113/270hp +23shd 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 124/124hp (6/9) | `move 1` — (4,0-4,1) 3T | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 13 dmg (23 blocked) |
| 149 | 8 | `combat` | 100/270hp 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 124/124hp (3/9) | `move 2` — (3,0-4,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg |
| 150 | 8 | `combat` | 100/270hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 68/124hp (6/9) | `move 0` — (0,1-0,2) 3X ~26dmg | Dealt 26 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 151 | 8 | `combat` | 80/270hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 42/124hp (0/9) | `move 3` — (2,1-3,1) 4T +TURN | +1 EXTRA TURN |
| 152 | 8 | `combat` | 80/270hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 42/124hp (0/9) | `move 2` — (3,1-4,1) 3X ~26dmg | Dealt 26 dmg |
| 153 | 8 | `combat` | 80/270hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 16/124hp (0/9) | `move 1` — (3,2-4,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 42 HP |
| 154 | 8 | `combat` | 122/270hp +23shd 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 16/124hp (0/9) | `move 9` — (6,1-6,2) 3C +3cactus | (6,1-6,2) 3C +3cactus |
| 155 | 8 | `combat` | 122/270hp +23shd 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 16/124hp (0/9) | `move 7` — (2,5-2,6) 4X ~38dmg+3C +TURN FIRE:DUST_CLOAK | Dealt 16 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 156 | 8 | `bounty_draft` | 122/270hp +23shd 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 6/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 9 (HP 122->190) |
| 157 | 9 | `combat` | 190/270hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 1` — (3,2-4,2) 4X ~41dmg +TURN | Dealt 41 dmg; +1 EXTRA TURN |
| 158 | 9 | `combat` | 190/270hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 105/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 5` — (3,6-3,7) 4S +TURN | +1 EXTRA TURN |
| 159 | 9 | `combat` | 190/270hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 105/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 5` — (4,3-5,3) 3S | Took 17 dmg |
| 160 | 9 | `combat` | 173/270hp 28atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 105/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 2` — (1,1-2,1) 4X ~41dmg +TURN | Dealt 41 dmg; +1 EXTRA TURN |
| 161 | 9 | `combat` | 173/270hp 28atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 64/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 3` — (2,0-2,1) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 47 HP |
| 162 | 9 | `combat` | 220/270hp +26shd 28atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 64/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 4` — (2,0-3,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 64 dmg; KO'd DYNAMITE KID; Blocked 15 dmg |
| 163 | 9 | `combat` | 220/270hp +11shd 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 140/140hp (0/8) | `move 2` — (0,3-1,3) 4S +TURN | +1 EXTRA TURN |
| 164 | 9 | `combat` | 220/270hp +11shd 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 140/140hp (0/8) | `move 1` — (0,4-1,4) 3X ~28dmg | Dealt 28 dmg |
| 165 | 9 | `combat` | 220/270hp +11shd 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 112/140hp (0/8) | `tmove 1 0` — (3,5-3,6) 3G +3gold | (3,5-3,6) 3G +3gold |
| 166 | 9 | `combat` | 220/270hp +11shd 28atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 112/140hp (3/8) | `tmove 1 0` — (0,5-0,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg; Took 4 dmg (11 blocked) |
| 167 | 9 | `combat` | 216/270hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 45/140hp (3/8) | `tmove 1 1` — (2,5-3,5) 3X ~28dmg | Dealt 28 dmg; Took 34 dmg |
| 168 | 9 | `combat` | 182/270hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*RATTLER BANDIT 17/140hp (6/8) | `tmove 1 0` — (0,5-1,5) 3X ~28dmg | Dealt 17 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 169 | 9 | `bounty_draft` | 182/270hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 10 (HP 182->250) |
| 170 | 10 | `combat` | 250/270hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 6` — (5,2-5,3) 4G +TURN +4gold | Cast SNAP SHOT; Dealt 79 dmg; +1 EXTRA TURN |
| 171 | 10 | `combat` | 250/270hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 140/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 1 2` — [target 1] (2,4-2,5) 4X ~44dmg+3S +TURN | Targeted [1] RATTLER BANDIT; Dealt 44 dmg; +1 EXTRA TURN |
| 172 | 10 | `combat` | 250/270hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 140/219hp (0/10) · [1]*RATTLER BANDIT 102/146hp (0/8) | `move 5` — (4,3-4,4) 4T +TURN | +1 EXTRA TURN |
| 173 | 10 | `combat` | 250/270hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 140/219hp (0/10) · [1]*RATTLER BANDIT 102/146hp (0/8) | `tmove 1 7` — (3,5-3,6) 3X ~30dmg | Dealt 30 dmg |
| 174 | 10 | `combat` | 250/270hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 140/219hp (3/10) · [1]*RATTLER BANDIT 72/146hp (0/8) | `move 7` — (3,1-3,2) 4C +TURN +4cactus | +1 EXTRA TURN |
| 175 | 10 | `combat` | 250/270hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6) | [0]CANYON BRUTE 140/219hp (3/10) · [1]*RATTLER BANDIT 72/146hp (0/8) | `move 0` — (0,0-0,1) 5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT, DUST CLOAK; Dealt 72 dmg; Healed 20 HP; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 176 | 10 | `combat` | 270/270hp +29shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 140/219hp (3/10) | `move 3` — (2,4-3,4) 3T | Enemy cast CANYON BRUTE: HEAVY BLAST; Blocked 28 dmg |
| 177 | 10 | `combat` | 270/270hp +1shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 140/219hp (0/10) | `move 3` — (2,5-2,6) 3C +3cactus | Took 19 dmg (1 blocked) |
| 178 | 10 | `combat` | 251/270hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 140/219hp (0/10) | `move 8` — (4,4-5,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 19 HP |
| 179 | 10 | `combat` | 270/270hp +29shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 140/219hp (3/10) | `tmove 0 7` — (3,5-4,5) 3S+3T | Dealt 36 dmg; Blocked 20 dmg |
| 180 | 10 | `combat` | 270/270hp +9shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 104/219hp (6/10) | `tmove 0 5` — (3,3-3,4) 3C +3cactus | (3,3-3,4) 3C +3cactus |
| 181 | 10 | `combat` | 270/270hp +9shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 104/219hp (9/10) | `move 4` — (5,6-5,7) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Enemy cast CANYON BRUTE: HEAVY BLAST; Blocked 28 dmg |
| 182 | 10 | `combat` | 270/270hp +10shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 104/219hp (0/10) | `move 4` — (2,1-3,1) 3S | (2,1-3,1) 3S |
| 183 | 10 | `combat` | 270/270hp +10shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 104/219hp (0/10) | `move 0` — (0,0-0,1) 3T | (0,0-0,1) 3T |
| 184 | 10 | `combat` | 270/270hp +10shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 104/219hp (0/10) | `tmove 0 1` — (3,2-4,2) 3S | Took 10 dmg (10 blocked) |
| 185 | 10 | `combat` | 260/270hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 104/219hp (0/10) | `move 3` — (4,1-4,2) 3C +3cactus | Cast DUST CLOAK; Healed 10 HP |
| 186 | 10 | `combat` | 270/270hp +29shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 104/219hp (3/10) | `move 3` — (3,5-4,5) 3T | (3,5-4,5) 3T |
| 187 | 10 | `combat` | 270/270hp +29shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 104/219hp (3/10) | `move 7` — (5,3-6,3) 3D | (5,3-6,3) 3D |
| 188 | 10 | `combat` | 270/270hp +29shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 104/219hp (3/10) | `tmove 0 2` — (3,5-4,5) 3X ~30dmg | Dealt 72 dmg; +1 EXTRA TURN |
| 189 | 10 | `combat` | 270/270hp +29shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [0]*CANYON BRUTE 32/219hp (3/10) | `move 1` — (1,3-2,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK |
| 190 | 10 | `combat` | 270/270hp +58shd 30atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 32/219hp (6/10) | `move 1` — (0,5-1,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 32 dmg; KO'd CANYON BRUTE; Cleared Lv 10 -> power_draft |
| 191 | 10 | `power_draft` | 270/270hp +58shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | (wave cleared) | `pick 1` — Drafted QUICK DRAW (T2 star) | Drafted QUICK DRAW (T2 star); Started Lv 11 (HP 270->270) |
| 192 | 11 | `combat` | 270/270hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `move 9` — (3,0-4,0) 5T +TURN | +1 EXTRA TURN |
| 193 | 11 | `combat` | 270/270hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `move 7` — (2,3-3,3) 3S+3C +3cactus +3star | Took 19 dmg |
| 194 | 11 | `combat` | 251/270hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `move 0` — (1,6-1,7) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 19 HP; Blocked 19 dmg |
| 195 | 11 | `combat` | 270/270hp +10shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `move 0` — (0,1-1,1) 3C +3cactus | (0,1-1,1) 3C +3cactus |
| 196 | 11 | `combat` | 270/270hp +10shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 188/188hp (0/9,3/9) · [1]DUST OUTLAW 140/140hp (0/9) | `move 0` — (2,0-3,0) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Blocked 19 dmg |
| 197 | 11 | `combat` | 270/270hp +20shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 188/188hp (0/9,3/9) · [1]DUST OUTLAW 140/140hp (4/9) | `move 6` — (3,5-4,5) 3T | Blocked 19 dmg |
| 198 | 11 | `combat` | 270/270hp +1shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 188/188hp (0/9,3/9) · [1]DUST OUTLAW 140/140hp (7/9) | `move 3` — (4,4-5,4) 3C +3cactus | Took 18 dmg (1 blocked) |
| 199 | 11 | `combat` | 252/270hp 30atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 6/10) | [0]*BOUNTY HUNTER 188/188hp (0/9,3/9) · [1]DUST OUTLAW 140/140hp (7/9) | `tmove 1 1` — [target 1] (2,5-3,5) 3X ~30dmg | Targeted [1] DUST OUTLAW; Dealt 30 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 200 | 11 | `combat` | 232/270hp 30atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 6/10) | [0]BOUNTY HUNTER 188/188hp (0/9,6/9) · [1]*DUST OUTLAW 110/140hp (0/9) | `tmove 1 4` — (4,5-4,6) 4S +TURN FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 70 dmg; +1 EXTRA TURN |
| 201 | 11 | `combat` | 232/270hp 30atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 0/10) | [0]BOUNTY HUNTER 188/188hp (0/9,6/9) · [1]*DUST OUTLAW 40/140hp (0/9) | `tmove 1 3` — (2,6-2,7) 3X ~30dmg | Dealt 30 dmg |
| 202 | 11 | `combat` | 232/270hp 30atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 0/10) | [0]BOUNTY HUNTER 188/188hp (0/9,6/9) · [1]*DUST OUTLAW 10/140hp (3/9) | `tmove 1 6` — (3,4-3,5) 3G+4T +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 10 dmg; KO'd DUST OUTLAW; +1 EXTRA TURN |
| 203 | 11 | `combat` | 232/270hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 188/188hp (0/9,6/9) | `move 1` — (2,2-2,3) 3D+3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 38 HP; +1 EXTRA TURN |
| 204 | 11 | `combat` | 270/270hp +29shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 5/10) | [0]*BOUNTY HUNTER 188/188hp (0/9,6/9) | `tmove 0 6` — (5,2-5,3) 3X ~30dmg | Dealt 30 dmg; Enemy cast BOUNTY HUNTER: TONIC SWIG; Blocked 24 dmg; Enemy healed 28 HP |
| 205 | 11 | `combat` | 270/270hp +5shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 5/10) | [0]*BOUNTY HUNTER 186/188hp (3/9,0/9) | `tmove 0 1` — (1,6-1,7) 3S +3star | (1,6-1,7) 3S +3star |
| 206 | 11 | `combat` | 270/270hp +5shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 8/10) | [0]*BOUNTY HUNTER 186/188hp (3/9,3/9) | `tmove 0 1` — (1,4-2,4) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 70 dmg; +1 EXTRA TURN |
| 207 | 11 | `combat` | 270/270hp +5shd 30atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 1/10) | [0]*BOUNTY HUNTER 116/188hp (3/9,3/9) | `move 3` — (1,3-2,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Dealt 36 dmg |
| 208 | 11 | `combat` | 270/270hp +34shd 30atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 1/10) | [0]*BOUNTY HUNTER 80/188hp (6/9,6/9) | `move 3` — (2,2-3,2) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 79 dmg; +1 EXTRA TURN |
| 209 | 11 | `combat` | 270/270hp +34shd 30atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 1/10) | [0]*BOUNTY HUNTER 1/188hp (6/9,6/9) | `tmove 0 3` — (3,0-3,1) 3C +3cactus | Blocked 20 dmg |
| 210 | 11 | `combat` | 270/270hp +14shd 30atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 1/10) | [0]*BOUNTY HUNTER 1/188hp (6/9,6/9) | `move 0` — (0,2-1,2) 3G+3S +3gold +3star | Cast DUST CLOAK; Blocked 20 dmg |
| 211 | 11 | `combat` | 270/270hp +23shd 30atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 4/10) | [0]*BOUNTY HUNTER 1/188hp (6/9,6/9) | `move 1` — (1,2-1,3) 3C +3cactus | Enemy cast BOUNTY HUNTER: SNIPE; Took 23 dmg (23 blocked) |
| 212 | 11 | `combat` | 247/270hp 30atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 4/10) | [0]*BOUNTY HUNTER 1/188hp (0/9,6/9) | `tmove 0 0` — (2,2-2,3) 3D | Enemy cast BOUNTY HUNTER: TONIC SWIG; Enemy healed 28 HP |
| 213 | 11 | `combat` | 247/270hp 30atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 4/10) | [0]*BOUNTY HUNTER 29/188hp (0/9,0/9) | `move 0` — (0,1-1,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 29 dmg; KO'd BOUNTY HUNTER; Cleared Lv 11 -> bounty_draft |
| 214 | 11 | `bounty_draft` | 247/270hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 4/10) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 12 (HP 247->270) |
| 215 | 12 | `combat` | 270/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `move 3` — (3,2-3,3) 3C +3cactus | Took 20 dmg |
| 216 | 12 | `combat` | 250/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 237/237hp (4/10) · [1]DYNAMITE KID 165/165hp (6/8) | `move 0` — (1,1-2,1) 3S +3star | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 28 dmg |
| 217 | 12 | `combat` | 222/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 1/10) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (6/8) | `tmove 1 3` — [target 1] (3,4-3,5) 3X ~34dmg | Targeted [1] DYNAMITE KID; Dealt 34 dmg; Enemy cast DYNAMITE KID: TNT TOSS; Took 45 dmg |
| 218 | 12 | `combat` | 177/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 1/10) | [0]CANYON BRUTE 237/237hp (3/10) · [1]*DYNAMITE KID 131/165hp (0/8) | `move 8` — (5,1-6,1) 3S +3star | (5,1-6,1) 3S +3star |
| 219 | 12 | `combat` | 177/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 4/10) | [0]CANYON BRUTE 237/237hp (3/10) · [1]*DYNAMITE KID 131/165hp (3/8) | `move 4` — (3,1-4,1) 4D +TURN | +1 EXTRA TURN |
| 220 | 12 | `combat` | 177/270hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 4/10) | [0]CANYON BRUTE 237/237hp (3/10) · [1]*DYNAMITE KID 131/165hp (3/8) | `tmove 1 7` — (5,4-6,4) 4T +TURN | +1 EXTRA TURN |
| 221 | 12 | `combat` | 177/270hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 4/10) | [0]CANYON BRUTE 237/237hp (3/10) · [1]*DYNAMITE KID 131/165hp (3/8) | `tmove 1 8` — (5,4-6,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 52 HP; Blocked 20 dmg |
| 222 | 12 | `combat` | 229/270hp +9shd 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 4/10) | [0]CANYON BRUTE 237/237hp (3/10) · [1]*DYNAMITE KID 131/165hp (3/8) | `tmove 1 7` — (6,4-6,5) 3G+3T FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 90 dmg |
| 223 | 12 | `combat` | 229/270hp +9shd 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 4/10) | [0]CANYON BRUTE 237/237hp (3/10) · [1]*DYNAMITE KID 41/165hp (6/8) | `tmove 1 7` — (3,5-3,6) 3C +3cactus | (3,5-3,6) 3C +3cactus |
| 224 | 12 | `combat` | 229/270hp +9shd 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 4/10) | [0]CANYON BRUTE 237/237hp (6/10) · [1]*DYNAMITE KID 41/165hp (6/8) | `tmove 1 3` — (0,5-1,5) 4T +TURN | +1 EXTRA TURN |
| 225 | 12 | `combat` | 229/270hp +9shd 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 4/10) | [0]CANYON BRUTE 237/237hp (6/10) · [1]*DYNAMITE KID 41/165hp (6/8) | `tmove 1 4` — (4,0-5,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 41 dmg; KO'd DYNAMITE KID |
| 226 | 12 | `combat` | 229/270hp +9shd 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 4/10) | [0]*CANYON BRUTE 237/237hp (6/10) | `move 6` — (5,6-5,7) 3S +3star | Took 12 dmg (9 blocked) |
| 227 | 12 | `combat` | 217/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 7/10) | [0]*CANYON BRUTE 237/237hp (6/10) | `move 1` — (2,6-2,7) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 79 dmg; +1 EXTRA TURN |
| 228 | 12 | `combat` | 217/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 158/237hp (6/10) | `move 5` — (5,0-6,0) 3S +3star | (5,0-6,0) 3S +3star |
| 229 | 12 | `combat` | 217/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 158/237hp (9/10) | `tmove 0 7` — (5,5-5,6) 3X ~34dmg | Dealt 34 dmg; +1 EXTRA TURN |
| 230 | 12 | `combat` | 217/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 7/10) | [0]*CANYON BRUTE 124/237hp (9/10) | `move 5` — (4,4-4,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 52 HP; Enemy cast CANYON BRUTE: HEAVY BLAST; Blocked 28 dmg |
| 231 | 12 | `combat` | 269/270hp +1shd 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 5/10) | [0]*CANYON BRUTE 124/237hp (0/10) | `move 11` — (2,2-3,2) 5C +TURN +5cactus | +1 EXTRA TURN |
| 232 | 12 | `combat` | 269/270hp +1shd 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 5/10) | [0]*CANYON BRUTE 124/237hp (0/10) | `move 2` — (0,3-1,3) 4C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 1 HP; +1 EXTRA TURN |
| 233 | 12 | `combat` | 270/270hp +30shd 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 8/10) | [0]*CANYON BRUTE 124/237hp (0/10) | `move 3` — (2,1-2,2) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 79 dmg; +1 EXTRA TURN |
| 234 | 12 | `combat` | 270/270hp +30shd 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 1/10) | [0]*CANYON BRUTE 45/237hp (0/10) | `move 8` — (4,2-4,3) 4D +TURN | +1 EXTRA TURN |
| 235 | 12 | `combat` | 270/270hp +30shd 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 1/10) | [0]*CANYON BRUTE 45/237hp (0/10) | `move 4` — (4,6-4,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 45 dmg; KO'd CANYON BRUTE; Cleared Lv 12 -> bounty_draft |
| 236 | 12 | `bounty_draft` | 270/270hp +30shd 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 1/10) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 13 (HP 270->300) |
| 237 | 13 | `combat` | 300/300hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 5` — (4,5-5,5) 4D +TURN | +1 EXTRA TURN |
| 238 | 13 | `combat` | 300/300hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 1` — (4,3-5,3) 3S +3star | Enemy cast BOUNTY HUNTER: SNIPE, RATTLER BANDIT: VENOM SHOT; Took 105 dmg |
| 239 | 13 | `combat` | 195/300hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (8/9) | `move 2` — (0,6-1,6) 4T +TURN | +1 EXTRA TURN |
| 240 | 13 | `combat` | 195/300hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (8/9) | `move 4` — (3,5-3,6) 3S +3star | (3,5-3,6) 3S +3star |
| 241 | 13 | `combat` | 195/300hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 6/10) | [0]*BOUNTY HUNTER 203/203hp (0/9,3/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (8/9) | `move 7` — (5,3-6,3) 3C +3cactus | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 242 | 13 | `combat` | 175/300hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 6/10) | [0]*BOUNTY HUNTER 203/203hp (3/9,6/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 5` — (3,2-3,3) 4C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 58 HP; +1 EXTRA TURN |
| 243 | 13 | `combat` | 233/300hp +29shd 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 6/10) | [0]*BOUNTY HUNTER 203/203hp (3/9,6/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 8` — (4,2-4,3) 3X ~34dmg | Dealt 34 dmg |
| 244 | 13 | `combat` | 233/300hp +29shd 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 6/10) | [0]*BOUNTY HUNTER 169/203hp (6/9,6/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 7` — (6,6-6,7) 3C +3cactus | Blocked 19 dmg |
| 245 | 13 | `combat` | 233/300hp +10shd 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 6/10) | [0]*BOUNTY HUNTER 169/203hp (6/9,6/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 0` — (1,3-2,3) 3T | Enemy cast BOUNTY HUNTER: TONIC SWIG; Enemy healed 28 HP |
| 246 | 13 | `combat` | 233/300hp +10shd 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 6/10) | [0]*BOUNTY HUNTER 197/203hp (6/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (6/9) | `move 0` — (3,1-4,1) 3G +3gold | Took 9 dmg (10 blocked) |
| 247 | 13 | `combat` | 224/300hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 6/10) | [0]*BOUNTY HUNTER 197/203hp (6/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (6/9) | `move 1` — (2,1-3,1) 3S +3star | (2,1-3,1) 3S +3star |
| 248 | 13 | `combat` | 224/300hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 9/10) | [0]*BOUNTY HUNTER 197/203hp (6/9,3/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (6/9) | `move 0` — (4,0-4,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 90 dmg; Took 19 dmg |
| 249 | 13 | `combat` | 205/300hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 9/10) | [0]*BOUNTY HUNTER 107/203hp (6/9,3/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (6/9) | `move 0` — (3,2-3,3) 3D | Enemy cast BOUNTY HUNTER: SNIPE, DUST OUTLAW: SIX-SHOOTER; Took 104 dmg |
| 250 | 13 | `combat` | 101/300hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 9/10) | [0]*BOUNTY HUNTER 107/203hp (3/9,3/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 2` — (1,2-1,3) 3S+3T FIRE:QUICK_DRAW | Cast DUST CLOAK, QUICK DRAW; Dealt 79 dmg; Healed 58 HP; +1 EXTRA TURN |
| 251 | 13 | `combat` | 159/300hp +29shd 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 5/10) | [0]*BOUNTY HUNTER 28/203hp (3/9,3/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 2` — (3,2-4,2) 3X ~34dmg | Dealt 28 dmg; KO'd BOUNTY HUNTER; Blocked 21 dmg |
| 252 | 13 | `combat` | 159/300hp +8shd 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 5/10) | [1]*RATTLER BANDIT 164/164hp (5/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 12` — (5,3-6,3) 5T +TURN | +1 EXTRA TURN |
| 253 | 13 | `combat` | 159/300hp +8shd 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 5/10) | [1]*RATTLER BANDIT 164/164hp (5/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 4` — (3,3-3,4) 3X ~34dmg | Dealt 34 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT, DUST OUTLAW: SIX-SHOOTER; Took 30 dmg (8 blocked) |
| 254 | 13 | `combat` | 129/300hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 8/10) | [1]*RATTLER BANDIT 130/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 1 0` — (0,4-1,4) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 79 dmg; +1 EXTRA TURN |
| 255 | 13 | `combat` | 129/300hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 1/10) | [1]*RATTLER BANDIT 51/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 1 0` — (2,4-2,5) 4X ~49dmg +TURN | Dealt 49 dmg; +1 EXTRA TURN |
| 256 | 13 | `combat` | 129/300hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 1/10) | [1]*RATTLER BANDIT 2/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 0` — (3,4-3,5) 3T | (3,4-3,5) 3T |
| 257 | 13 | `combat` | 129/300hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 1/10) | [1]*RATTLER BANDIT 2/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 0` — (0,4-1,4) 3T | Took 18 dmg |
| 258 | 13 | `combat` | 111/300hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 1/10) | [1]*RATTLER BANDIT 2/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 1` — (0,4-1,4) 4C +TURN +4cactus | +1 EXTRA TURN |
| 259 | 13 | `combat` | 111/300hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 1/10) | [1]*RATTLER BANDIT 2/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 3` — (2,3-2,4) 4D +TURN | +1 EXTRA TURN |
| 260 | 13 | `combat` | 111/300hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 1/10) | [1]*RATTLER BANDIT 2/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 7` — (5,4-6,4) 3S +3star | (5,4-6,4) 3S +3star |
| 261 | 13 | `combat` | 111/300hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 4/10) | [1]*RATTLER BANDIT 2/164hp (0/8) · [2]DUST OUTLAW 151/151hp (6/9) | `move 4` — (0,6-0,7) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 58 HP |
| 262 | 13 | `combat` | 169/300hp +29shd 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 4/10) | [1]*RATTLER BANDIT 2/164hp (0/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 1 4` — (0,5-1,5) 3S +3star | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 16 dmg (29 blocked) |
| 263 | 13 | `combat` | 153/300hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 7/10) | [1]*RATTLER BANDIT 2/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 1` — (1,6-1,7) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 2 dmg; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 264 | 13 | `combat` | 153/300hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 0/10) | [2]*DUST OUTLAW 151/151hp (3/9) | `move 0` — (0,3-0,4) 3C +3cactus | Took 18 dmg |
| 265 | 13 | `combat` | 135/300hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 0/10) | [2]*DUST OUTLAW 151/151hp (3/9) | `move 2` — (1,6-2,6) 3G +3gold | (1,6-2,6) 3G +3gold |
| 266 | 13 | `combat` | 135/300hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 0/10) | [2]*DUST OUTLAW 151/151hp (6/9) | `tmove 2 0` — (2,1-2,2) 3S +3star | Cast DUST CLOAK; Healed 58 HP |
| 267 | 13 | `combat` | 193/300hp +29shd 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 3/10) | [2]*DUST OUTLAW 151/151hp (6/9) | `tmove 2 0` — (0,3-1,3) 3X ~34dmg | Dealt 34 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 268 | 13 | `combat` | 193/300hp +9shd 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 3/10) | [2]*DUST OUTLAW 117/151hp (0/9) | `move 2` — (1,2-2,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 90 dmg; Took 9 dmg (9 blocked) |
| 269 | 13 | `combat` | 184/300hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 3/10) | [2]*DUST OUTLAW 27/151hp (0/9) | `tmove 2 0` — (1,0-2,0) 3T | (1,0-2,0) 3T |
| 270 | 13 | `combat` | 184/300hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 3/10) | [2]*DUST OUTLAW 27/151hp (3/9) | `move 2` — (1,3-2,3) 3S +3star | Took 22 dmg |
| 271 | 13 | `combat` | 162/300hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 6/10) | [2]*DUST OUTLAW 27/151hp (3/9) | `move 2` — (2,3-2,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 272 | 13 | `combat` | 162/300hp 34atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 6/10) | [2]*DUST OUTLAW 27/151hp (3/9) | `tmove 2 7` — (5,4-5,5) 5T +TURN | +1 EXTRA TURN |
| 273 | 13 | `combat` | 162/300hp 34atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 6/10) | [2]*DUST OUTLAW 27/151hp (3/9) | `move 3` — (5,0-5,1) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 58 HP; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 16 dmg (29 blocked) |
| 274 | 13 | `combat` | 204/300hp 34atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 6/10) | [2]*DUST OUTLAW 27/151hp (0/9) | `move 0` — (2,2-2,3) 3X ~34dmg | Dealt 27 dmg; KO'd DUST OUTLAW; Cleared Lv 13 -> bounty_draft |
| 275 | 13 | `bounty_draft` | 204/300hp 34atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 6/10) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 14 (HP 204->319) |
| 276 | 14 | `combat` | 319/330hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 10` — (3,2-3,3) 4G+3T +TURN +4gold | +1 EXTRA TURN |
| 277 | 14 | `combat` | 319/330hp 34atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 7` — (2,4-3,4) 4X ~49dmg +TURN | Dealt 49 dmg; +1 EXTRA TURN |
| 278 | 14 | `combat` | 319/330hp 34atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 206/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 11` — (5,4-6,4) 4D +TURN | +1 EXTRA TURN |
| 279 | 14 | `combat` | 319/330hp 34atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 206/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 10` — (4,4-5,4) 4T +TURN | +1 EXTRA TURN |
| 280 | 14 | `combat` | 319/330hp 34atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 206/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 1` — (2,3-2,4) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 90 dmg; +1 EXTRA TURN |
| 281 | 14 | `combat` | 319/330hp 34atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 116/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 12` — (5,3-6,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 11 HP; Took 12 dmg (29 blocked) |
| 282 | 14 | `combat` | 318/330hp 34atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 116/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 0 2` — (3,2-3,3) 3X ~34dmg | Dealt 34 dmg |
| 283 | 14 | `combat` | 318/330hp 34atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 82/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 0 1` — (1,5-2,5) 3S +3star | (1,5-2,5) 3S +3star |
| 284 | 14 | `combat` | 318/330hp 34atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 82/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 0 0` — (0,3-1,3) 3X ~34dmg | Dealt 34 dmg; Took 26 dmg |
| 285 | 14 | `combat` | 292/330hp 34atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 48/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 0 5` — (2,5-3,5) 3X ~34dmg | Dealt 34 dmg; Enemy cast DYNAMITE KID: TNT TOSS; Took 25 dmg |
| 286 | 14 | `combat` | 267/330hp 34atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 14/255hp (8/10) · [1]BOUNTY HUNTER 210/210hp (7/9,7/9) · [2]DYNAMITE KID 177/177hp (3/8) | `move 11` — (4,3-4,4) 4S +TURN FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 14 dmg; KO'd CANYON BRUTE; +1 EXTRA TURN |
| 287 | 14 | `combat` | 267/330hp 34atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [1]*BOUNTY HUNTER 210/210hp (7/9,7/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 1 11` — (5,3-6,3) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 90 dmg; +1 EXTRA TURN |
| 288 | 14 | `combat` | 267/330hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [1]*BOUNTY HUNTER 120/210hp (7/9,7/9) · [2]DYNAMITE KID 177/177hp (3/8) | `move 3` — (3,5-4,5) 4T +TURN | +1 EXTRA TURN |
| 289 | 14 | `combat` | 267/330hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [1]*BOUNTY HUNTER 120/210hp (7/9,7/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 1 8` — (5,4-5,5) 3X ~34dmg | Dealt 34 dmg; Enemy cast BOUNTY HUNTER: SNIPE, BOUNTY HUNTER: TONIC SWIG; Took 26 dmg; Enemy healed 28 HP |
| 290 | 14 | `combat` | 241/330hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [1]*BOUNTY HUNTER 114/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 1 4` — (3,6-4,6) 3S +3star | Enemy cast DYNAMITE KID: TNT TOSS; Took 62 dmg |
| 291 | 14 | `combat` | 179/330hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 6/10) | [1]*BOUNTY HUNTER 114/210hp (0/9,6/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 1 6` — (5,2-6,2) 3S +3star | Cast QUICK DRAW; Dealt 114 dmg; KO'd BOUNTY HUNTER; +1 EXTRA TURN |
| 292 | 14 | `combat` | 179/330hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 2/10) | [2]*DYNAMITE KID 177/177hp (3/8) | `move 3` — (3,4-3,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 63 HP; Blocked 21 dmg |
| 293 | 14 | `combat` | 242/330hp +8shd 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 2/10) | [2]*DYNAMITE KID 177/177hp (3/8) | `move 2` — (4,5-4,6) 3C +3cactus | Dealt 41 dmg; Enemy cast DYNAMITE KID: TNT TOSS; Took 17 dmg (8 blocked) |
| 294 | 14 | `combat` | 225/330hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 2/10) | [2]*DYNAMITE KID 136/177hp (0/8) | `move 10` — (6,3-6,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 63 HP |
| 295 | 14 | `combat` | 288/330hp +29shd 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 2/10) | [2]*DYNAMITE KID 136/177hp (3/8) | `move 8` — (3,3-4,3) 5S +TURN +5star | Cast SNAP SHOT; Dealt 90 dmg; +1 EXTRA TURN |
| 296 | 14 | `combat` | 288/330hp +29shd 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 7/10) | [2]*DYNAMITE KID 46/177hp (3/8) | `move 4` — (1,3-2,3) 5X ~65dmg +TURN | Dealt 46 dmg; KO'd DYNAMITE KID; Cleared Lv 14 -> bounty_draft |
| 297 | 14 | `bounty_draft` | 288/330hp +29shd 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 7/10) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 15 (HP 288->360) |
| 298 | 15 | `combat` | 360/360hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 4` — (1,3-2,3) 4D +TURN | +1 EXTRA TURN |
| 299 | 15 | `combat` | 360/360hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 3` — (1,0-1,1) 4G +TURN +4gold | +1 EXTRA TURN |
| 300 | 15 | `combat` | 360/360hp 34atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 12` — (5,0-5,1) 4C +TURN +4cactus | Cast SNAP SHOT; Dealt 138 dmg; +1 EXTRA TURN |
| 301 | 15 | `combat` | 360/360hp 34atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 3/10) | [0]*EL DIABLO - BANDIT BOSS 368/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 7` — (2,5-2,6) 3S+3C FIRE:DUST_CLOAK +3star | Cast DUST CLOAK; Dealt 78 dmg; +1 EXTRA TURN |
| 302 | 15 | `combat` | 360/360hp +29shd 34atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 6/10) | [0]*EL DIABLO - BANDIT BOSS 290/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 8` — (3,2-3,3) 4T +TURN | +1 EXTRA TURN |
| 303 | 15 | `combat` | 360/360hp +29shd 34atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 6/10) | [0]*EL DIABLO - BANDIT BOSS 290/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 0` — (0,3-1,3) 3T | (0,3-1,3) 3T |
| 304 | 15 | `combat` | 360/360hp +29shd 34atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 6/10) | [0]*EL DIABLO - BANDIT BOSS 290/506hp (3/9,0/10) · [1]DYNAMITE KID 183/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 5` — (3,1-4,1) 4S +TURN FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 79 dmg; +1 EXTRA TURN |
| 305 | 15 | `combat` | 360/360hp +29shd 34atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 211/506hp (3/9,0/10) · [1]DYNAMITE KID 183/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 0` — (0,1-1,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 90 dmg; +1 EXTRA TURN |
| 306 | 15 | `combat` | 360/360hp +29shd 34atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 4/10) | [0]*EL DIABLO - BANDIT BOSS 121/506hp (3/9,0/10) · [1]DYNAMITE KID 183/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 3` — (3,1-4,1) 4D +TURN | +1 EXTRA TURN |
| 307 | 15 | `combat` | 360/360hp +29shd 34atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 4/10) | [0]*EL DIABLO - BANDIT BOSS 121/506hp (3/9,0/10) · [1]DYNAMITE KID 183/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 2` — (3,2-3,3) 3S +3star | Blocked 23 dmg |
| 308 | 15 | `combat` | 360/360hp +6shd 34atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 7/10) | [0]*EL DIABLO - BANDIT BOSS 121/506hp (6/9,0/10) · [1]DYNAMITE KID 183/183hp (6/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 10` — (4,4-4,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 309 | 15 | `combat` | 360/360hp +6shd 34atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 7/10) | [0]*EL DIABLO - BANDIT BOSS 121/506hp (6/9,0/10) · [1]DYNAMITE KID 183/183hp (6/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 11` — (5,2-5,3) 3X ~34dmg | Dealt 34 dmg |
| 310 | 15 | `combat` | 360/360hp +6shd 34atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 7/10) | [0]*EL DIABLO - BANDIT BOSS 87/506hp (6/9,3/10) · [1]DYNAMITE KID 183/183hp (6/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `move 0` — (0,1-1,1) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 79 dmg; +1 EXTRA TURN |
| 311 | 15 | `combat` | 360/360hp +6shd 34atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 8/506hp (6/9,3/10) · [1]DYNAMITE KID 183/183hp (6/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `move 0` — (0,1-1,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 8 dmg; KO'd EL DIABLO - BANDIT BOSS; Took 14 dmg (6 blocked) |
| 312 | 15 | `combat` | 346/360hp 34atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 0/10) | [1]*DYNAMITE KID 183/183hp (6/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `move 4` — (4,3-4,4) 3C +3cactus | Enemy cast DYNAMITE KID: TNT TOSS; Took 25 dmg |
| 313 | 15 | `combat` | 321/360hp 34atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 0/10) | [1]*DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (6/8) | `move 3` — (5,1-5,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 39 HP; Blocked 20 dmg |
| 314 | 15 | `combat` | 360/360hp +9shd 34atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 0/10) | [1]*DYNAMITE KID 183/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (6/8) | `move 5` — (3,0-3,1) 3C +3cactus | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 37 dmg (9 blocked) |
| 315 | 15 | `combat` | 323/360hp 34atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 0/10) | [1]*DYNAMITE KID 183/183hp (6/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 2` — (2,2-2,3) 3S +3star | Took 20 dmg |
| 316 | 15 | `combat` | 303/360hp 34atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 3/10) | [1]*DYNAMITE KID 183/183hp (6/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `move 5` — (2,5-2,6) 3S +3star | Enemy cast DYNAMITE KID: TNT TOSS; Took 25 dmg |
| 317 | 15 | `combat` | 278/360hp 34atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 6/10) | [1]*DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (6/8) | `move 5` — (3,2-4,2) 3G+3S +3gold +3star | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 38 dmg |
| 318 | 15 | `combat` | 240/360hp 34atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 9/10) | [1]*DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 3` — (2,0-3,0) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 69 HP; Blocked 20 dmg |
| 319 | 15 | `combat` | 309/360hp +9shd 34atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 9/10) | [1]*DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 1` — (2,3-2,4) 3T | (2,3-2,4) 3T |
| 320 | 15 | `combat` | 309/360hp +9shd 34atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 9/10) | [1]*DYNAMITE KID 183/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 7` — (4,2-5,2) 4D +TURN | Dealt 41 dmg; +1 EXTRA TURN |
| 321 | 15 | `combat` | 309/360hp +9shd 34atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 9/10) | [1]*DYNAMITE KID 142/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 5` — (4,2-5,2) 4T +TURN | +1 EXTRA TURN |
| 322 | 15 | `combat` | 309/360hp +9shd 34atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 9/10) | [1]*DYNAMITE KID 142/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 4` — (4,3-5,3) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 79 dmg; +1 EXTRA TURN |
| 323 | 15 | `combat` | 309/360hp +9shd 34atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 2/10) | [1]*DYNAMITE KID 63/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 2` — (3,4-4,4) 3D+3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 63 dmg; KO'd DYNAMITE KID; Took 17 dmg (9 blocked) |
| 324 | 15 | `combat` | 292/360hp 34atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 2/10) | [2]*RATTLER BANDIT 176/176hp (6/8) | `move 2` — (2,5-3,5) 3S +3star | Took 18 dmg |
| 325 | 15 | `combat` | 274/360hp 34atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 5/10) | [2]*RATTLER BANDIT 176/176hp (6/8) | `move 3` — (3,4-3,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 90 dmg; Took 18 dmg |
| 326 | 15 | `combat` | 256/360hp 34atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 5/10) | [2]*RATTLER BANDIT 86/176hp (6/8) | `move 0` — (0,6-1,6) 3T | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 327 | 15 | `combat` | 238/360hp 34atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 5/10) | [2]*RATTLER BANDIT 86/176hp (0/8) | `tmove 2 7` — (3,1-3,2) 3C +3cactus | Took 18 dmg |
| 328 | 15 | `combat` | 220/360hp 34atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 5/10) | [2]*RATTLER BANDIT 86/176hp (0/8) | `move 0` — (1,1-1,2) 3X ~34dmg+3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Dealt 34 dmg; Healed 69 HP |
| 329 | 15 | `combat` | 289/360hp +29shd 34atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 5/10) | [2]*RATTLER BANDIT 52/176hp (3/8) | `move 7` — (3,5-4,5) 4D +TURN | +1 EXTRA TURN |
| 330 | 15 | `combat` | 289/360hp +29shd 34atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 5/10) | [2]*RATTLER BANDIT 52/176hp (3/8) | `tmove 2 5` — (3,2-3,3) 3X ~34dmg | Cast SNAP SHOT; Dealt 52 dmg; KO'd RATTLER BANDIT; Cleared Lv 15 -> VICTORY! |

<details>
<summary>Board States & Raw JSON Replies by Turn (330 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":3} -> move 3 | tok=819p(512c)+5o 768ms
  r0:XCXCSCGX r1:CTSDGDST r2:DXGTTSGD r3:TSSCSXCG r4:GSSCSCCX r5:DTCTDSDD r6:CTXDDCXD
#002 Lv01 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=767p(512c)+9o 448ms
  r0:XGDGXTGS r1:CCXCSCCX r2:DTSDGXDT r3:TXGTGXGD r4:GSSCTSGG r5:DTCTXCCX r6:CTXDDCXD
#003 Lv01 T03 [combat] reply={"m":0} -> move 0 | tok=774p(384c)+5o 465ms
  r0:TSGXTTGS r1:XGDSXCCX r2:DTDTSXDT r3:TXSCGXGD r4:GSSGCSGG r5:DTCDXCCX r6:CTXDDCXD
#004 Lv01 T04 [combat] reply={"m":0} -> move 0 | tok=783p(384c)+5o 421ms
  r0:TSGXTXGT r1:XGDSTTCS r2:DTDTCGGX r3:TXSCSTCT r4:GSSGSXDD r5:DTCDXSCX r6:CTXDDTXD
#005 Lv01 T05 [combat] reply={"m":1} -> move 1 | tok=800p(384c)+5o 523ms
  r0:TSDDSGGT r1:XGGDCXCS r2:DTDXTGGX r3:TXDCCTCT r4:GSSGSXDD r5:DTCDXSCX r6:CTXDDTXD
#006 Lv01 T06 [combat] reply={"m":0} -> move 0 | tok=784p(384c)+5o 481ms
  r0:TSCDSGGT r1:XGSGCXCS r2:DTTXTGGX r3:TXDCCTCT r4:GSSGSXDD r5:DTCDXSCX r6:CTXDDTXD
#007 Lv01 T07 [combat] reply={"m":2} -> move 2 | tok=819p(384c)+5o 385ms
  r0:TSSCSGGT r1:TTSDCXCS r2:XSCGTGGX r3:DGSXCTCT r4:GXDCGXDD r5:DTCDXSCX r6:CTXDDTXD
#008 Lv01 T08 [combat] reply={"m":0} -> move 0 | tok=811p(384c)+5o 432ms
  r0:TSGCSGGT r1:TTXDCXCS r2:XCTGTGGX r3:DGGXCTCT r4:GXDCGXDD r5:DTCDXSCX r6:CTXDDTXD
#009 Lv01 T09 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=771p(384c)+9o 462ms
  r0:XDDCSGGT r1:TSSDCXCS r2:XCGXTGGX r3:DGXXCTCT r4:GXDCGXDD r5:DTCDXSCX r6:CTXDDTXD
#010 Lv01 T10 [combat] reply={"m":6} -> move 6 | tok=866p(384c)+5o 506ms
  r0:XGXSSGGT r1:TCSCCXCS r2:XSSCTGGX r3:DCGXCTCT r4:GGDCGXDD r5:DTCDXSCX r6:CTXDDTXD
#011 Lv01 T11 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=835p(384c)+9o 502ms
  r0:XGXGSGGT r1:TCSXCXCS r2:XSSGTGGX r3:DCGXXTCT r4:GGDSGXDD r5:DTCDXSCX r6:CTXDDTXD
#012 Lv01 T11 [bounty_draft] reply={"p":0} -> pick 0 | tok=697p(384c)+5o 477ms
#013 Lv02 T01 [combat] reply={"m":5} -> move 5 | tok=942p(512c)+5o 398ms
  r0:DCDDCGXX r1:SGSXDSTX r2:TXSXTTDT r3:TXCTGCTS r4:SGTGGDDG r5:GSXCDCSD r6:TDGGCCGC
#014 Lv02 T02 [combat] reply={"m":1} -> move 1 | tok=900p(384c)+5o 401ms
  r0:DCDDXXDT r1:SGSXCGSX r2:TXSXDSDD r3:TXCTGCXS r4:SGTGGDDG r5:GSXCDCSD r6:TDGGCCGC
#015 Lv02 T03 [combat] reply={"m":0} -> move 0 | tok=861p(384c)+5o 481ms
  r0:DCTGSSGD r1:SGDTDXDT r2:TXSDCGSX r3:TXCTGCXS r4:SGTGGDDG r5:GSXCDCSD r6:TDGGCCGC
#016 Lv02 T04 [combat] reply={"m":2} -> move 2 | tok=875p(384c)+5o 418ms
  r0:DCGDCDGD r1:SGTCTSDT r2:TXSGSXSX r3:TXCTCGXS r4:SGTTGCDG r5:GSXGGDSD r6:TDGGDCGC
#017 Lv02 T05 [combat] reply={"m":1} -> move 1 | tok=877p(384c)+5o 384ms
  r0:DCGDCXCC r1:SGTCTDST r2:TXSGSDGX r3:TXCTCSDT r4:SGTTGGSS r5:GSXGGCSG r6:TDGGDCGC
#018 Lv02 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=783p(384c)+9o 508ms
  r0:DCGCSGDC r1:SGTDCTGC r2:TXSCTTST r3:TXCGSXSX r4:SGTTXXCT r5:GSXTGCSS r6:TDGGDDGC
#019 Lv02 T07 [combat] reply={"m":2} -> move 2 | tok=814p(384c)+5o 387ms
  r0:DCGCSDCC r1:SGGDSGTC r2:TXSCDTCT r3:TXCGSXDX r4:SGTTXXGT r5:GSXTGCCS r6:TDGGDDGC
#020 Lv02 T08 [combat] reply={"m":2} -> move 2 | tok=934p(384c)+5o 414ms
  r0:DCCGCXCC r1:SGGCSGTC r2:TXGDCTCT r3:TXSCCXDX r4:SGCGDXGT r5:GSTTXCCS r6:TDXTDDGC
#021 Lv02 T09 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=848p(384c)+9o 503ms
  r0:DTCSSXCC r1:SDDSSGTC r2:TXGDCTCT r3:TXSCCXDX r4:SGCGDXGT r5:GSTTXCCS r6:TDXTDDGC
#022 Lv02 T10 [combat] reply={"m":6} -> move 6 | tok=875p(384c)+5o 482ms
  r0:DTCTXDDT r1:SDDGXGDG r2:TXGDCXCC r3:TXSCCXDX r4:SGCGDGGT r5:GSTTCTCS r6:TDXTDDGC
#023 Lv02 T10 [bounty_draft] reply={"p":2} -> pick 2 | tok=704p(384c)+5o 380ms
#024 Lv03 T01 [combat] reply={"m":2} -> move 2 | tok=958p(512c)+5o 428ms
  r0:CTCDDSCS r1:TCCSGXGX r2:SXDGXTDT r3:XGGCXTGS r4:GDDGGSTS r5:XDCSXSTT r6:SXSCCDSD
#025 Lv03 T02 [combat] reply={"m":5} -> move 5 | tok=957p(384c)+5o 466ms
  r0:CTCTTSCS r1:TCCSDGGX r2:SXDGGTDT r3:XGCDDTGS r4:GDDSGSTS r5:XDCSXSTT r6:SXSCCDSD
#026 Lv03 T03 [combat] reply={"m":1} -> move 1 | tok=831p(384c)+5o 450ms
  r0:CTSGSSTS r1:TTSDGSDX r2:SXDXTGGT r3:XGCCDTCS r4:GDSDGSGS r5:XDCXXSDT r6:SXSCCDSD
#027 Lv03 T04 [combat] reply={"m":0} -> move 0 | tok=831p(384c)+5o 467ms
  r0:CTSGGDTS r1:TTSDGDCT r2:SXDXTSDX r3:XGCCDGGT r4:GDSDGTCS r5:XDCXXSGS r6:SXSCCSST
#028 Lv03 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=868p(384c)+9o 400ms
  r0:CTSGGXTS r1:TTSDGGCT r2:SXDXTCSX r3:XGCCDSGT r4:GDSDTXCS r5:XDCXXSGS r6:SXSCCSST
#029 Lv03 T06 [combat] reply={"m":2} -> move 2 | tok=815p(384c)+5o 513ms
  r0:CTSTDCTT r1:TTSSTXCS r2:SXDGGTCT r3:XGCDGCGT r4:GDSXTXCS r5:XDCCDXGS r6:SXSDTGST
#030 Lv03 T07 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=879p(384c)+9o 474ms
  r0:CTSTSCGT r1:TTSSDCSS r2:SXDGTXST r3:XGCDGTDT r4:GDSXTXTS r5:XDCCDXGS r6:SXSDTGST
#031 Lv03 T08 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=801p(384c)+9o 495ms
  r0:CTSTXTGT r1:TTSSDTSS r2:SXDGGDST r3:XGCDSCDT r4:GDSXDCTS r5:XDCCTDGS r6:SXSDGGST
#032 Lv03 T09 [combat] reply={"m":2} -> move 2 | tok=982p(512c)+5o 508ms
  r0:CTTSCXCT r1:TTSTXTDG r2:SXSSXTST r3:XGDGDDGT r4:GDCDGCDS r5:XDSXSDTS r6:SXSDTDST
#033 Lv03 T10 [combat] reply={"m":5} -> move 5 | tok=908p(384c)+5o 490ms
  r0:DCGTCXCT r1:CTSDXTDG r2:SXSGXTST r3:XGDGDDGT r4:GDCDGCDS r5:XDSXSDTS r6:SXSDTDST
#034 Lv03 T11 [combat] reply={"m":2} -> move 2 | tok=837p(384c)+5o 392ms
  r0:DCTDCGCT r1:CTGTCXDG r2:SXSDXTST r3:XGSGXTGT r4:GDCGGCDS r5:XDSXSDTS r6:SXSDTDST
#035 Lv03 T12 [combat] reply={"m":14} -> move 14 | tok=1010p(384c)+5o 403ms
  r0:DCTDTGCT r1:CTGTGGDG r2:SXSDCCST r3:XGSGCGGT r4:GDCGGCCS r5:XDSXSTTS r6:SXSDTTST
#036 Lv03 T13 [combat] reply={"m":13} -> move 13 | tok=1013p(384c)+5o 381ms
  r0:DCTDSTST r1:CTGTTGCT r2:SXSDGGDG r3:XGSGCCST r4:GDCGCGGT r5:XDSXGCCS r6:SXSDSTSS
#037 Lv03 T14 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=926p(384c)+9o 411ms
  r0:DCTCCXST r1:CTGSDDXT r2:SXSDTXSG r3:XGSTSTCT r4:GDCDTGDT r5:XDSXCCSS r6:SXSDSTSS
#038 Lv03 T14 [bounty_draft] reply={"p":0} -> pick 0 | tok=706p(384c)+5o 487ms
#039 Lv04 T01 [combat] reply={"m":3} -> move 3 | tok=908p(512c)+5o 494ms
  r0:TTGSGCDT r1:CXTCGGDD r2:TXGDSCXX r3:SDGTGSDS r4:CDDGGTXT r5:XGXCDSXS r6:SDDTSGTX
#040 Lv04 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=807p(384c)+9o 415ms
  r0:DGTSGCDT r1:CXSCGGCD r2:TXXDSCXX r3:SDTTGSGS r4:CDDGGTXT r5:XGXCDSDS r6:SDDTSGTX
#041 Lv04 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=800p(384c)+9o 390ms
  r0:XTDSTCDT r1:DSTCSGCD r2:CCSDDCXX r3:TSXTSSGS r4:SGTGGTXT r5:CXDCDSDS r6:SGDTSGTX
#042 Lv04 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=792p(384c)+9o 398ms
  r0:XTDSTXST r1:DSTCTSDD r2:CCSDSCGX r3:TSXTDTXG r4:SGTGGTXT r5:CXDCDSDS r6:SGDTSGTX
#043 Lv04 T05 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=859p(384c)+9o 390ms
  r0:XTGXSXDT r1:DSDSTSCD r2:CCTCTCTG r3:TSSDSTSG r4:STXTDTDT r5:CXDCDSDS r6:SGDTSGTX
#044 Lv04 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=829p(384c)+9o 489ms
  r0:XGCXCXDT r1:DTGTGDCD r2:CSDXSGTG r3:TCTSCDSG r4:STXCXTDT r5:CXDCSCDS r6:SGDTCSTX
#045 Lv04 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=834p(384c)+9o 416ms
  r0:XGXSXGSS r1:DTGTGXCT r2:CSDXSGTG r3:TCTSCDSG r4:STXCXTDT r5:CXDCSCDS r6:SGDTCSTX
#046 Lv04 T08 [combat] reply={"m":7} -> move 7 | tok=905p(384c)+5o 490ms
  r0:GSGSXGSS r1:CGXTGXCT r2:DTGXSGTG r3:SSDSCDSG r4:XSXCXTDT r5:DXDCSCDS r6:SGDTCSTX
#047 Lv04 T09 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=955p(384c)+9o 402ms
  r0:DTGSXGSS r1:GSTTGXCT r2:CGTTSGTG r3:DTSSCDSG r4:SSGCXTDT r5:DSXCSCDS r6:SGGTCSTX
#048 Lv04 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=877p(384c)+9o 383ms
  r0:DTCCSGSS r1:DCGTXXCT r2:GDSSGGTG r3:CGDTCDSG r4:DTTCXTDT r5:DXGCSCDS r6:SGSTCSTX
#049 Lv04 T11 [combat] reply={"m":1} -> move 1 | tok=890p(384c)+5o 405ms
  r0:DTCCGDTC r1:DCGTGXTT r2:GDSSXXCT r3:CGDTCDSG r4:DTTCXTDT r5:DXGCSCDS r6:SGSTCSTX
#050 Lv04 T12 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=947p(384c)+9o 407ms
  r0:DSCGGDCS r1:DTCXGXTC r2:GCGCXXCS r3:CDSDTDSG r4:DGDCXTDT r5:DXGSSCDS r6:SGSTCSTX
#051 Lv04 T13 [combat] reply={"m":9} -> move 9 | tok=895p(384c)+5o 372ms
  r0:DDCDTXCS r1:DSSCSDTC r2:GTCTGXCS r3:CDSDTDSG r4:DGDCXTDT r5:DXGSSCDS r6:SGSTCSTX
#052 Lv04 T14 [combat] reply={"m":3} -> move 3 | tok=881p(384c)+5o 504ms
  r0:DDCCXTCS r1:DSCDTDTC r2:GTSCSXCS r3:CDCTGDSG r4:DGSDTTDT r5:DXDCXCDS r6:SGGTCSTX
#053 Lv04 T15 [combat] reply={"m":9} -> move 9 | tok=933p(384c)+5o 491ms
  r0:DDXCXTCS r1:DSSDTDTC r2:GTDSSXCS r3:CDDTGDSG r4:DGSDTTDT r5:DXDCXCDS r6:SGGTCSTX
#054 Lv04 T16 [combat] reply={"m":0} -> move 0 | tok=942p(384c)+5o 414ms
  r0:DDTCXTCS r1:DSSDTDTC r2:GTTSSXCS r3:CDSTGDSG r4:DGXSTTDT r5:DXSCXCDS r6:SGGTCSTX
#055 Lv04 T17 [combat] reply={"m":17} -> move 17 | tok=1005p(384c)+5o 484ms
  r0:SDTXDSXS r1:GSSDGXSC r2:GTTSSDTS r3:DCSTGSGG r4:DGXSTTGT r5:GXSCXCSS r6:SGGTCSTX
#056 Lv04 T18 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=965p(384c)+9o 402ms
  r0:SDTCDXGS r1:GSSDXDCS r2:GTTDCXXC r3:DCSTTDTS r4:DGXSTSGG r5:GXSCXTGT r6:SGGTCCTX
#057 Lv04 T19 [combat] reply={"m":12} -> move 12 | tok=941p(384c)+5o 502ms
  r0:TCXCDCGS r1:GDTDDTCS r2:GTTDCGXC r3:DCSTTDTS r4:DGXSTSGG r5:GXSCXTGT r6:SGGTCCTX
#058 Lv04 T20 [combat] reply={"m":3} -> move 3 | tok=936p(384c)+5o 501ms
  r0:TXGSXTXS r1:GCXDXCCS r2:GDTCTTXC r3:DCSDXGTS r4:DGXSDSGG r5:GXSCCXGT r6:SGGTCCTX
#059 Lv04 T21 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=887p(384c)+9o 489ms
  r0:TXGSDTSS r1:GCXDXCGS r2:GDTCGTCC r3:DCSDTTXS r4:DGXSDSCG r5:GXSCCXXT r6:SGGTCCTX
#060 Lv04 T22 [combat] reply={"m":8} -> move 8 | tok=903p(384c)+5o 718ms
  r0:TXGCCSTD r1:CCXSDGTS r2:CGTDXTSS r3:TCSCGCGC r4:GGXDTTCS r5:GXSSDTXG r6:SGGTCSTT
#061 Lv04 T23 [combat] reply={"m":3} -> move 3 | tok=897p(384c)+5o 451ms
  r0:TXGCCSGS r1:CCXSDSCD r2:CGTDXGDS r3:TCSCGSGS r4:GGXDTCGC r5:GXSSDTCS r6:SGGTCSXG
#062 Lv04 T24 [combat] reply={"m":3} -> move 3 | tok=936p(384c)+5o 494ms
  r0:TXGTTDTS r1:CCXCGXGD r2:CGTSCGCS r3:TCSCXXDS r4:GGXDTCGC r5:GXSSDTCS r6:SGGTCSXG
#063 Lv04 T24 [bounty_draft] reply={"p":1} -> pick 1 | tok=705p(384c)+5o 383ms
#064 Lv05 T01 [combat] reply={"m":3} -> move 3 | tok=964p(384c)+5o 437ms
  r0:XTGXXTGX r1:STXDDSDX r2:DGDCSDCS r3:DCXSCCGT r4:XGCCDSCT r5:GSDTTCGS r6:DDGSTSGX
#065 Lv05 T02 [combat] reply={"m":8} -> move 8 | tok=922p(384c)+5o 558ms
  r0:XTSCCTSX r1:STGTSTGX r2:DGDCSSCS r3:DCXSCCGT r4:XGCCDSCT r5:GSDTTCGS r6:DDGSTSGX
#066 Lv05 T03 [combat] reply={"m":2} -> move 2 | tok=849p(384c)+5o 522ms
  r0:XTSDCDSX r1:STGDCTTX r2:DGDCDGGS r3:DCXXTTCT r4:XGCXDSST r5:GSDTTCGS r6:DDGSTSCX
#067 Lv05 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=821p(384c)+9o 403ms
  r0:XCXCCGTX r1:STSXCXTX r2:DGGDTXSS r3:DCDTXTCT r4:XGCXDSST r5:GSDTTCGS r6:DDGSTSCX
#068 Lv05 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=806p(384c)+9o 461ms
  r0:XCXCSXTX r1:STSXGGTX r2:DGGDXXSS r3:DCDTCGCT r4:XGCXCSST r5:GSDTTCGS r6:DDGSDSCX
#069 Lv05 T06 [combat] reply={"m":5} -> move 5 | tok=892p(384c)+5o 418ms
  r0:XCXGCTTX r1:STSSTGTX r2:DGDCSXSS r3:DCDTCGCT r4:XGCXCSST r5:GSDTTCGS r6:DDGSDSCX
#070 Lv05 T07 [combat] reply={"m":1} -> move 1 | tok=896p(384c)+5o 492ms
  r0:XCCTGSCX r1:STXGTSST r2:DGDXTGDX r3:DCDTCSTX r4:XGCXDTCT r5:GSDTTCGT r6:DDGSDSCX
#071 Lv05 T08 [combat] reply={"m":0} -> move 0 | tok=892p(384c)+5o 493ms
  r0:XCCTGXCX r1:STXGTSSC r2:DGDXTSDS r3:DCDTCGTT r4:XGCXDTCT r5:GSDTTCGG r6:DDGSDSCX
#072 Lv05 T09 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=913p(384c)+9o 410ms
  r0:XCCGSXTC r1:STXGTSSC r2:DGDXGSDS r3:DCDTCGTT r4:XGCXDTCT r5:GSDTTCGG r6:DDGSDSCX
#073 Lv05 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=880p(384c)+9o 509ms
  r0:CTDXXDCC r1:XCDXSGTC r2:STCTTSDS r3:DGDTCGTT r4:DCDXDTCT r5:XGCTTCGG r6:GSGSDSCX
#074 Lv05 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=846p(384c)+9o 478ms
  r0:TSXTCDCC r1:CTCXSGTC r2:XCSTTSDS r3:STGTCGTT r4:DGDXDTCT r5:DCCTTCGG r6:XSCSDSCX
#075 Lv05 T12 [combat] reply={"m":4} -> move 4 | tok=822p(384c)+5o 487ms
  r0:SGSTCSSX r1:SGXTSDCG r2:XCSCTGTT r3:SXGXCSDS r4:DGDXDGCT r5:DCCTTCGG r6:XSCSDSCX
#076 Lv05 T13 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=761p(384c)+9o 523ms
  r0:CGSCDTGD r1:GGXTSXDX r2:DCSDCDCG r3:XXGXSGTT r4:DGDXDSDS r5:DCCTTCCT r6:XSCSDSCX
#077 Lv05 T14 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=779p(384c)+9o 481ms
  r0:SXGCDTGD r1:XCXTSXDX r2:SGSDCDCG r3:SGXGSGTT r4:XCSXDSDS r5:GGDTTCCT r6:XSCSDSCX
#078 Lv05 T14 [power_draft] reply={"p":0} -> pick 0 | tok=736p(384c)+5o 665ms
#079 Lv06 T01 [combat] reply={"m":16} -> move 16 | tok=1099p(384c)+5o 420ms
  r0:GXSTGCTG r1:CSXSSDCG r2:DSSGGSSC r3:SXXDSXXS r4:GCCSXXDC r5:SCCTXTSS r6:GSDSGXCC
#080 Lv06 T02 [combat] reply={"m":3} -> move 3 | tok=942p(384c)+5o 380ms
  r0:GXSTGGTG r1:CSXSSDCG r2:DSSGGTSC r3:SXXDSCXS r4:GCCSXCDC r5:SCCTTDSS r6:GSDSGSCC
#081 Lv06 T03 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=829p(384c)+9o 394ms
  r0:GXGDDGTG r1:CXTCSDCG r2:DSGTGTSC r3:SXXDSCXS r4:GCCSXCDC r5:SCCTTDSS r6:GSDSGSCC
#082 Lv06 T04 [combat] reply={"m":0} -> move 0 | tok=808p(384c)+5o 399ms
  r0:XGXCTSTG r1:CTTCSGCG r2:DXGTGTSC r3:SSXDSCXS r4:GCCSXCDC r5:SCCTTDSS r6:GSDSGSCC
#083 Lv06 T05 [combat] reply={"m":1} -> move 1 | tok=937p(384c)+5o 462ms
  r0:XSDSTCTX r1:CGSCSSTG r2:DTGCGGCG r3:SSDDSTSC r4:GCCSXCXS r5:SCCTTCDC r6:GSDSGDCC
#084 Lv06 T06 [combat] reply={"m":5} -> move 5 | tok=937p(384c)+5o 466ms
  r0:XSDSDTTX r1:CGDCTCTG r2:DTGCGGCG r3:SSDDSTSC r4:GCCSXCXS r5:SCCTTCDC r6:GSDSGDCC
#085 Lv06 T07 [combat] reply={"m":2} -> move 2 | tok=898p(384c)+5o 462ms
  r0:XSTSDTTX r1:CGCCTCTC r2:DTDCGGCD r3:SSGDSTSX r4:GCCSXCXG r5:SCCTTCDG r6:GSDSGDCS
#086 Lv06 T08 [combat] reply={"m":2} -> move 2 | tok=893p(384c)+5o 409ms
  r0:XGXTDTTX r1:GDTCTCTC r2:DTDCGGCD r3:SSGDSTSX r4:GCCSXCXG r5:SCCTTCDG r6:GSDSGDCS
#087 Lv06 T09 [combat] reply={"m":1} -> move 1 | tok=816p(384c)+5o 388ms
  r0:XGSTCGGX r1:GDTXDCTC r2:DTDCGGCD r3:SSGDSTSX r4:GCCSXCXG r5:SCCTTCDG r6:GSDSGDCS
#088 Lv06 T10 [combat] reply={"m":1} -> move 1 | tok=822p(384c)+5o 484ms
  r0:XGSTSXDG r1:GDTXCCGX r2:DTDCDGTD r3:SSGDSTSX r4:GCCSXCXG r5:SCCTTCDG r6:GSDSGDCS
#089 Lv06 T11 [combat] reply={"m":1} -> move 1 | tok=798p(384c)+5o 404ms
  r0:CSGSCTDG r1:XTXGSXGX r2:GGSXDGTD r3:SSGDSTSX r4:GCCSXCXG r5:SCCTTCDG r6:GSDSGDCS
#090 Lv06 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=813p(384c)+9o 437ms
  r0:XSDSCSTG r1:TCTGCGDX r2:CSGXSSGD r3:XTXDDXTX r4:GCCSSTSG r5:SCCTTGDG r6:GSDSGTDS
#091 Lv06 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=821p(384c)+9o 577ms
  r0:XTXCSXTG r1:TSDTDSDX r2:CCTSDGGD r3:TSGGSSTX r4:GCCDDXTG r5:SCCTTGDG r6:GSDSGTDS
#092 Lv06 T14 [combat] reply={"m":6} -> move 6 | tok=896p(384c)+5o 489ms
  r0:GSDCSXTG r1:TGDTDSDX r2:CGTSDGGD r3:TTGGSSTX r4:GTCDDXTG r5:SXCTTGDG r6:GTDSGTDS
#093 Lv06 T15 [combat] reply={"m":3} -> move 3 | tok=880p(384c)+5o 524ms
  r0:GSDCTCTG r1:TGDTDSDX r2:CGTSCGGD r3:TTGGSSTX r4:GTCDCXTG r5:SXCTTGDG r6:GTDSGTDS
#094 Lv06 T16 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=813p(384c)+9o 508ms
  r0:SDCGSXTG r1:GGXCTCDX r2:TSTXDSGD r3:CGGTCGTX r4:GTXCCXTG r5:SXCTTGDG r6:GTDSGTDS
#095 Lv06 T17 [combat] reply={"m":1} -> move 1 | tok=837p(384c)+5o 451ms
  r0:TDSXTXTG r1:SDCCSCDX r2:TSXCTSGD r3:CGTXDGTX r4:GTGTCXTG r5:SXXTTGDG r6:GTDSGTDS
#096 Lv06 T18 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=838p(384c)+9o 406ms
  r0:SXTXTXTG r1:TGDXSCDX r2:SSXTTSGD r3:TDSXDGTX r4:CDCDCXTG r5:SSXDTGDG r6:GTDSGTDS
#097 Lv06 T18 [bounty_draft] reply={"p":2} -> pick 2 | tok=730p(384c)+5o 390ms
#098 Lv07 T01 [combat] reply={"m":5} -> move 5 | tok=969p(512c)+5o 416ms
  r0:SDGXSXTG r1:GCGSSTDX r2:DTTSDCXS r3:SCCGSCCX r4:DGCXTXCX r5:TGSXDDSG r6:CXXSDSXG
#099 Lv07 T02 [combat] reply={"m":6} -> move 6 | tok=996p(384c)+5o 395ms
  r0:SDGXSXTD r1:GCGSSTDS r2:DTTSDCSD r3:SCCGSCCS r4:DGCXTXCS r5:TGSXDDSD r6:CXXSDSXT
#100 Lv07 T03 [combat] reply={"m":3} -> move 3 | tok=1005p(384c)+5o 411ms
  r0:SDGXSXTD r1:GCGSSTDS r2:DTTSDCDD r3:SCCGSCCT r4:DGCXTXCD r5:TGSXDDSD r6:CXXSDSXT
#101 Lv07 T04 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=987p(384c)+9o 467ms
  r0:SDGXTXTD r1:GCGSSTDS r2:DTTDTCDD r3:SCCGDCCT r4:DGCXTXCD r5:TGSXDDSD r6:CXXSDSXT
#102 Lv07 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=943p(384c)+9o 520ms
  r0:SCDGTXTT r1:GDGXSTSD r2:DCGSTCDS r3:STTDDCCT r4:DCCGTXCD r5:TGCXDDSD r6:CGSSDSXT
#103 Lv07 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=877p(384c)+9o 513ms
  r0:SCDCDTCX r1:GDGXSXSD r2:DCGSTCDS r3:STTDDCCT r4:DCCGTXCD r5:TGCXDDSD r6:CGSSDSXT
#104 Lv07 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=884p(384c)+9o 695ms
  r0:SCDXXSTX r1:GDGCDTDD r2:DCGXSXXS r3:STTSTCCT r4:DCCGTXSD r5:TGCXDDSD r6:CGSSDSXT
#105 Lv07 T08 [combat] reply={"m":4} -> move 4 | tok=896p(384c)+5o 509ms
  r0:SCDXDCGX r1:GDGCSSTD r2:DCGSDTDS r3:STTSTCCT r4:DCCGTXSD r5:TGCXDDSD r6:CGSSDSXT
#106 Lv07 T09 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=864p(384c)+9o 472ms
  r0:SCDSSXDX r1:GDGXCDGD r2:DCGCDTTS r3:STTSDXDT r4:DCCGTTCD r5:TGCXTXSS r6:CGSSDSXT
#107 Lv07 T10 [combat] reply={"m":1} -> move 1 | tok=888p(384c)+5o 369ms
  r0:SCDSTSGT r1:GDGXSDCT r2:DCGCCGGX r3:STTSDTTS r4:DCCGTXDT r5:TGCXTTCD r6:CGSSDXXT
#108 Lv07 T11 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=864p(384c)+9o 430ms
  r0:GGTDGSGT r1:GTDDTDCT r2:SCGXXGGX r3:SDSGDTTS r4:DCTSTXDT r5:TGGXTTCD r6:CGSSDXXT
#109 Lv07 T12 [combat] reply={"m":6} -> move 6 | tok=910p(384c)+5o 474ms
  r0:GGDCTDGT r1:GTTSDGCT r2:SCGDSSGX r3:SDSXCGTS r4:DCTGGDDT r5:TGGSTTCD r6:CGSSDXXT
#110 Lv07 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=834p(384c)+9o 504ms
  r0:GGCSGCCD r1:GTDSDXTG r2:SCTGDSGT r3:SDGCTTCT r4:DCTXDDGX r5:TGGSCSCS r6:CGSSDXXT
#111 Lv07 T14 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=862p(384c)+9o 467ms
  r0:GGCSXCCS r1:GTDSSXGG r2:SCTGTSGG r3:SDGCGTCD r4:DCTXTDGX r5:TGGSCSCS r6:CGSSDXXT
#112 Lv07 T15 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=859p(384c)+9o 425ms
  r0:GGCTTGCS r1:GTCTXCGG r2:SCDSGXGG r3:SDTCGTCD r4:DCTXXDGX r5:TGGSCSCS r6:CGSSDXXT
#113 Lv07 T16 [combat] reply={"m":5} -> move 5 | tok=953p(384c)+5o 524ms
  r0:GTSTTGCS r1:GXSTXCGG r2:SGCSGXGG r3:SGTCGTCD r4:CTTXXDGX r5:TGGSCSCS r6:CGSSDXXT
#114 Lv07 T17 [combat] reply={"m":2} -> move 2 | tok=974p(384c)+5o 448ms
  r0:GTGTTDTC r1:GXGTXCCS r2:SGCCGXGG r3:SGTCGTCD r4:CTTXXDGX r5:TGGSCSCS r6:CGSSDXXT
#115 Lv07 T18 [combat] reply={"m":5} -> move 5 | tok=974p(384c)+5o 514ms
  r0:GTGTGGDD r1:GXGTDTTS r2:SGCCGXGG r3:SGTCGTCD r4:CTTXXDGX r5:TGGSCSCS r6:CGSSDXXT
#116 Lv07 T19 [combat] reply={"m":7} -> move 7 | tok=1009p(384c)+5o 402ms
  r0:GTGTGDGD r1:GXGDXTGS r2:SGCCTXSS r3:SGTCCTCT r4:CTTXXDGX r5:TGGSCSCS r6:CGSSDXXT
#117 Lv07 T20 [combat] reply={"m":1} -> move 1 | tok=990p(384c)+5o 475ms
  r0:GTDXSDGD r1:GXGDSTGS r2:SGGDXXSS r3:SGTCTTCT r4:CTTXXDGX r5:TGGSCSCS r6:CGSSDXXT
#118 Lv07 T21 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=901p(384c)+9o 527ms
  r0:GTXXSDGD r1:XSGSSTGS r2:SDGTXXSS r3:STTCTTCT r4:CTTXXDGX r5:TGGSCSCS r6:CGSSDXXT
#119 Lv07 T22 [combat] reply={"m":6} -> move 6 | tok=931p(384c)+5o 461ms
  r0:GCXDCSGD r1:XTXXSDGS r2:SSGSSTSS r3:SDGCXXCT r4:CTTXXDGX r5:TGGSCSCS r6:CGSSDXXT
#120 Lv07 T23 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=942p(384c)+9o 545ms
  r0:DDGGXGDC r1:GXCDCGGD r2:XSXGDTGS r3:STGXSTCT r4:SSXSXDGX r5:CDGDCSCS r6:CGSCDXXT
#121 Lv07 T24 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=925p(384c)+9o 484ms
  r0:TCCDDTDC r1:DDXTXGGD r2:GSTDCTGS r3:STCGDTCT r4:SSGSSDGX r5:CDGDCSCS r6:CGSCDXXT
#122 Lv07 T25 [combat] reply={"m":1} -> move 1 | tok=992p(384c)+5o 467ms
  r0:TCCXCSDC r1:DDXXDTGD r2:GSTTXGGS r3:STCTCTCT r4:SSGGDTGX r5:CDGDCDCS r6:CGSCDXXT
#123 Lv07 T26 [combat] reply={"m":10} -> move 10 | tok=962p(384c)+5o 399ms
  r0:GTGTXTSC r1:TCTSTXDD r2:GSGXCTGS r3:STXTGXCT r4:SSGGCSGX r5:CDGCDDCS r6:CGSCCXXT
#124 Lv07 T27 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=878p(384c)+9o 423ms
  r0:GTXSSGSC r1:TCGXCCDD r2:GSXSGSGS r3:STGGXXCT r4:SSCSDSGX r5:CDTDCDCS r6:CGSCGXXT
#125 Lv07 T27 [bounty_draft] reply={"p":2} -> pick 2 | tok=721p(384c)+5o 475ms
#126 Lv08 T01 [combat] reply={"m":0} -> move 0 | tok=1015p(384c)+5o 508ms
  r0:CXTGCDGC r1:XCCTTDDG r2:TGTSTCDS r3:TTXCSGSX r4:XTTDXXCD r5:CDGCGSCC r6:GDTTDSDG
#127 Lv08 T02 [combat] reply={"m":0} -> move 0 | tok=921p(384c)+5o 485ms
  r0:TSCDXGXC r1:XXCGCDXG r2:TGTSTCTS r3:TTXCSGSX r4:XTTDXXCD r5:CDGCGSCC r6:GDTTDSDG
#128 Lv08 T03 [combat] reply={"m":0} -> move 0 | tok=816p(384c)+5o 389ms
  r0:TSCDXGXC r1:GXCGCDXG r2:CGTSTCTS r3:STXCSGSX r4:STTDXXCD r5:CDGCGSCC r6:GDTTDSDG
#129 Lv08 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=840p(384c)+9o 401ms
  r0:TSCDXGXC r1:GXCGCDXG r2:CGGSTCTS r3:SXXCSGSX r4:SXTDXXCD r5:CDGCGSCC r6:GDTTDSDG
#130 Lv08 T05 [combat] reply={"m":3} -> move 3 | tok=858p(384c)+5o 411ms
  r0:GDSXXGXC r1:TSCDCDXG r2:CTCSTCTS r3:SDSCSGSX r4:SGTDXXCD r5:CDGCGSCC r6:GDTTDSDG
#131 Lv08 T06 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=863p(384c)+9o 432ms
  r0:GDTXTGXC r1:TSTSXDXG r2:CTCDCCTS r3:SDSSTGSX r4:SGTDXXCD r5:CDGCGSCC r6:GDTTDSDG
#132 Lv08 T07 [combat] reply={"m":4} -> move 4 | tok=891p(384c)+5o 447ms
  r0:GDTDGSXC r1:TSTCTGXG r2:CTDDSDTS r3:SDSSTGSX r4:SGTDXXCD r5:CDGCGSCC r6:GDTTDSDG
#133 Lv08 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=820p(384c)+9o 479ms
  r0:GXDXXGGC r1:TDCSCSXX r2:CSTDTDTS r3:STCCTGSX r4:SGSDXXCD r5:CDGCGSCC r6:GDTTDSDG
#134 Lv08 T09 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=884p(384c)+9o 432ms
  r0:GSGTTGGC r1:DDCSCSXX r2:GCTDTDTS r3:GTCCTGSX r4:TGSDXXCD r5:CDGCGSCC r6:GDTTDSDG
#135 Lv08 T10 [combat] reply={"m":2} -> move 2 | tok=869p(384c)+5o 389ms
  r0:XDSTTGGC r1:TCTSCSXX r2:DCXDTDTS r3:CSGCTGSX r4:DSSDXXCD r5:CCGCGSCC r6:GSTTDSDG
#136 Lv08 T11 [combat] reply={"m":7} -> move 7 | tok=917p(384c)+5o 412ms
  r0:XCSTTGGC r1:TXTSCSXX r2:DCDDTDTS r3:SDGCTGSX r4:DSSDXXCD r5:CCGCGSCC r6:GSTTDSDG
#137 Lv08 T12 [combat] reply={"m":2} -> move 2 | tok=945p(384c)+5o 492ms
  r0:XSDDTGGC r1:CDGTCSXX r2:TGTDTDTS r3:DXDCTGSX r4:SDGDXXCD r5:DSSGGSCC r6:GSTTDSDG
#138 Lv08 T13 [combat] reply={"m":7} -> move 7 | tok=944p(384c)+5o 509ms
  r0:XSDDCGGC r1:CDGCDSXX r2:TGTDGDTS r3:DXDCSGSX r4:SDGDXXCD r5:DSSGGSCC r6:GSTTDSDG
#139 Lv08 T14 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=871p(384c)+9o 472ms
  r0:TCDTXGGC r1:DXCTXSXX r2:CSGCCDTS r3:XXTDGGSX r4:CSDCSXCD r5:TDSDXSCC r6:GXTTDSDG
#140 Lv08 T15 [combat] reply={"m":2} -> move 2 | tok=853p(384c)+5o 401ms
  r0:TCDSXCSD r1:DXCSSGGC r2:CSGGCDTS r3:XXTTGGSX r4:CSCTSXCD r5:TDSCXSCC r6:GXTTDSDG
#141 Lv08 T16 [combat] reply={"m":2} -> move 2 | tok=874p(384c)+5o 416ms
  r0:TCDSDGGD r1:DXCSXXSC r2:CSGGSDGS r3:XXTTCSTX r4:CSCTGCSD r5:TDSCXGCC r6:GXTTXGCG
#142 Lv08 T17 [combat] reply={"m":4} -> move 4 | tok=972p(384c)+5o 478ms
  r0:TCDSXSCD r1:DXCSDGDC r2:CSGGSDSS r3:XXTTCSGX r4:CSCTGSSD r5:TDSCXGGC r6:GXTTXGTG
#143 Lv08 T18 [combat] reply={"m":0} -> move 0 | tok=958p(384c)+5o 496ms
  r0:TCDSGTCC r1:DXCSXSCD r2:CSGGDGDC r3:XXTTCDGX r4:CSCTGSSD r5:TDSCXGGC r6:GXTTXGTG
#144 Lv08 T19 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=838p(384c)+9o 400ms
  r0:TCCXXCDS r1:DXDGSGXS r2:CSCDSXCG r3:XXTXGDTX r4:CSCGCGCD r5:TDSSXTDC r6:GXTCXSTG
#145 Lv08 T20 [combat] reply={"m":1} -> move 1 | tok=948p(384c)+5o 492ms
  r0:DDCSXXSS r1:TCCGGCDS r2:DXDDCGCG r3:CSCTGDTX r4:CSCGCGCD r5:TDSSXTDC r6:GXTCXSTG
#146 Lv08 T21 [combat] reply={"m":2,"t":0} -> tmove 0 2 | tok=985p(384c)+9o 493ms
  r0:DCGXSGGC r1:TGSCTTGD r2:XCDCDGSS r3:CSTXGCGT r4:CSTTCSDD r5:TDSSTTDC r6:GXTCCSTG
#147 Lv08 T22 [combat] reply={"m":0} -> move 0 | tok=878p(384c)+5o 405ms
  r0:DCGXSGXC r1:TGSCTTCD r2:XCDCDSXS r3:CSTXGCTT r4:CSTTCSDD r5:TDSSTTDC r6:GXTCCSTG
#148 Lv08 T23 [combat] reply={"m":1} -> move 1 | tok=856p(384c)+5o 477ms
  r0:DXGXSGXC r1:TTGCTTCD r2:SGDCDSXS r3:DCTXGCTT r4:TGTTCSDD r5:TXDSTTDC r6:GXTCCSTG
#149 Lv08 T24 [combat] reply={"m":2} -> move 2 | tok=910p(384c)+5o 494ms
  r0:DSGTCDXC r1:TXCCSGCD r2:STCDDSXS r3:DGGCGCTT r4:GCDXCSDD r5:TXTSTTDC r6:GXTCCSTG
#150 Lv08 T25 [combat] reply={"m":0} -> move 0 | tok=877p(384c)+5o 462ms
  r0:GXCXXGXC r1:DSTTCDCD r2:TXGCSGXS r3:STCDDSTT r4:DCDXGSDD r5:TXTSTTDC r6:GXTCCSTG
#151 Lv08 T26 [combat] reply={"m":3} -> move 3 | tok=917p(384c)+5o 432ms
  r0:GCDXXGXC r1:DSSCGDCD r2:TXTTCGXS r3:STGCSSTT r4:DCCXGSDD r5:TXTSTTDC r6:GXTCCSTG
#152 Lv08 T27 [combat] reply={"m":2} -> move 2 | tok=902p(384c)+5o 490ms
  r0:SCTSXGXC r1:GCDXGDCD r2:DSSCCGXS r3:SXGCSSTT r4:DCCXGSDD r5:TXTSTTDC r6:GXTCCSTG
#153 Lv08 T28 [combat] reply={"m":1} -> move 1 | tok=927p(384c)+5o 423ms
  r0:XDSSXGXC r1:STTXGDCD r2:GSDCCGXS r3:DCGCSSTT r4:DTCXGSDD r5:TSTSTTDC r6:GCTCCSTG
#154 Lv08 T29 [combat] reply={"m":9} -> move 9 | tok=923p(384c)+5o 491ms
  r0:GXTGXGXC r1:XDDTDDCD r2:GTTXCGXS r3:DSDCSSTT r4:DTGXGSDD r5:TSTSTTDC r6:GCTCCSTG
#155 Lv08 T30 [combat] reply={"m":7} -> move 7 | tok=1047p(384c)+5o 501ms
  r0:GXSDDTXC r1:XDTCTCXD r2:GTDTXXCS r3:DSTXDCXT r4:DTDCCGTD r5:TSGXSDDC r6:GTTSGGDG
#156 Lv08 T30 [bounty_draft] reply={"p":2} -> pick 2 | tok=729p(384c)+5o 371ms
#157 Lv09 T01 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=891p(384c)+9o 519ms
  r0:CTTSXDDX r1:DCGGTCXT r2:TTGGXDSC r3:DSXTDTGS r4:GXSXXSSC r5:GDCSDCSX r6:SSGGXDTS
#158 Lv09 T02 [combat] reply={"m":5} -> move 5 | tok=946p(384c)+5o 488ms
  r0:DXGXTDDX r1:DTTSXCXT r2:TCGGTDSC r3:DTGGXTGS r4:GSSTDSSC r5:GDCSDCSX r6:SSGGXDTS
#159 Lv09 T03 [combat] reply={"m":5} -> move 5 | tok=898p(384c)+5o 381ms
  r0:DXGXTDSX r1:DTTSXCGT r2:TCGGTDTC r3:DTGGXTSG r4:GSSTDSDC r5:GDCSDCXX r6:SSGGXDTS
#160 Lv09 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=951p(384c)+9o 469ms
  r0:XCSSXDSX r1:XGXXTCGT r2:CXTSTDTC r3:SCXGXTSG r4:GTDGDSDC r5:GDCTDCXX r6:SSGGXDTS
#161 Lv09 T05 [combat] reply={"m":3} -> move 3 | tok=940p(384c)+5o 442ms
  r0:DSSCXDSX r1:XCSSTCGT r2:CGTSTDTC r3:SCXGXTSG r4:GTDGDSDC r5:GDCTDCXX r6:SSGGXDTS
#162 Lv09 T06 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=979p(384c)+9o 473ms
  r0:DTSCSDSX r1:XXSSXCGT r2:GTTSGDTC r3:SSXGXTSG r4:GTDGTSDC r5:GDCTTCXX r6:SSGGXXTS
#163 Lv09 T07 [combat] reply={"m":2} -> move 2 | tok=942p(384c)+5o 463ms
  r0:TTSCSSTC r1:GXSSXDSX r2:STTSGCGT r3:DSXGXDTC r4:XTDGTTSG r5:SDCTTSDC r6:SSGGXCTS
#164 Lv09 T08 [combat] reply={"m":1} -> move 1 | tok=886p(384c)+5o 457ms
  r0:TTXXDGTC r1:GXSCXDSX r2:STTSGCGT r3:DSXGXDTC r4:XTDGTTSG r5:SDCTTSDC r6:SSGGXCTS
#165 Lv09 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=801p(384c)+9o 494ms
  r0:TTGDSDXC r1:GXSCCGTX r2:STTSDDST r3:DSXGGCGC r4:XTDGXDSG r5:SDCTTSDC r6:SSGGXCTS
#166 Lv09 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=841p(384c)+9o 500ms
  r0:TTGDXXGC r1:GXSDSGXC r2:STTCCGTX r3:DSXSDXST r4:XTDGXGSG r5:SDCTTSDC r6:SSGGXCTS
#167 Lv09 T11 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=817p(384c)+9o 396ms
  r0:TTGDXDXC r1:GXSDSCDC r2:STTCCTXX r3:DSXSDXST r4:XTDGXGSG r5:SDCTTSDC r6:SSGGXCTS
#168 Lv09 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=907p(384c)+9o 483ms
  r0:TTGSXCXC r1:GXSTTXGD r2:STTDXGGC r3:DSXSSTST r4:XTDGXTSG r5:SDCTTSDC r6:SSGGXCTS
#169 Lv09 T12 [bounty_draft] reply={"p":2} -> pick 2 | tok=729p(384c)+5o 382ms
#170 Lv10 T01 [combat] reply={"m":6} -> move 6 | tok=989p(384c)+5o 406ms
  r0:TDTDGXCS r1:DCTSXGGT r2:SGXXTSGG r3:TDGTGXXT r4:GSGDTGDG r5:XSSGSDCC r6:TGGDGTXG
#171 Lv10 T02 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=959p(384c)+9o 433ms
  r0:TGCDGXXS r1:DDTDTXCT r2:SCSSXSGG r3:TGGXTXXT r4:GDCTGGDG r5:XSCDTDCC r6:TGXDGTXG
#172 Lv10 T03 [combat] reply={"m":5} -> move 5 | tok=920p(384c)+5o 491ms
  r0:TGTTSGXS r1:DDCDGCCT r2:SCTDTDGG r3:TGGXTTXT r4:GDCTGGDG r5:XSCDTDCC r6:TGXDGTXG
#173 Lv10 T04 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=975p(384c)+9o 497ms
  r0:TGTTGGXS r1:DDCDDCCT r2:SCTDTDGG r3:TGGXXTXT r4:GDCGSGDG r5:XSCDGDCC r6:TGXDGTXG
#174 Lv10 T05 [combat] reply={"m":7} -> move 7 | tok=1000p(384c)+5o 413ms
  r0:TGCDDGXS r1:DGTCGGCT r2:SDCTDCGG r3:TCTGTDTT r4:GDCCSGDG r5:XSCTGDCC r6:TGXDGTXG
#175 Lv10 T06 [combat] reply={"m":0} -> move 0 | tok=1044p(384c)+5o 473ms
  r0:GSGGTGXS r1:TGCCGGCT r2:DGTTDCGG r3:SDSGTDTT r4:GDCCSGDG r5:XSTTGDCC r6:TGXDGTXG
#176 Lv10 T07 [combat] reply={"m":3} -> move 3 | tok=900p(384c)+5o 389ms
  r0:TCXXGGXS r1:TSSCGGCT r2:DGTTDCGG r3:SDSGTDTT r4:GDCCSGDG r5:XSTTGDCC r6:TGXDGTXG
#177 Lv10 T08 [combat] reply={"m":3} -> move 3 | tok=901p(384c)+5o 494ms
  r0:TCGCXSDS r1:TSXXSDXS r2:DGSCCXCT r3:SDSGSDTT r4:GDCCGSDG r5:XSTTCDCC r6:TGXDDTXG
#178 Lv10 T09 [combat] reply={"m":8} -> move 8 | tok=947p(384c)+5o 393ms
  r0:TCTGTGDS r1:TSGDDCXS r2:DGSCSTXT r3:SDSGSSTT r4:GDCCGTSG r5:XSTTCSCC r6:TGXDDTXG
#179 Lv10 T10 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=979p(384c)+9o 419ms
  r0:TXSTXGDS r1:TCCXTCXS r2:DSTDDTXT r3:SDSCSSTT r4:GDSGSTSG r5:XSTTGSCC r6:TGXDDTXG
#180 Lv10 T11 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=874p(384c)+9o 437ms
  r0:TXSGSTCD r1:TCCTDSGS r2:DSTDTGGS r3:SDSCDCCT r4:GDSGSTXG r5:XSTTGSDC r6:TGXDDTCG
#181 Lv10 T12 [combat] reply={"m":4} -> move 4 | tok=847p(384c)+5o 452ms
  r0:TXSGCGCD r1:TCCTSTXS r2:DSTDDSCS r3:SDSDTGDT r4:GDSGSTCX r5:XSTTGSDC r6:TGXDDTCG
#182 Lv10 T13 [combat] reply={"m":4} -> move 4 | tok=888p(384c)+5o 411ms
  r0:TXSCDXSD r1:TCCTSTGS r2:DSTDDSDS r3:SDSDTGCT r4:GDSGSTXX r5:XSTTGSCD r6:TGXDDTDG
#183 Lv10 T14 [combat] reply={"m":0} -> move 0 | tok=825p(384c)+5o 383ms
  r0:CTSCDXDC r1:TXSTSTGS r2:TCCDDSDG r3:DDTDTGCT r4:GDSGSTXX r5:XSTTGSCD r6:TGXDDTDG
#184 Lv10 T15 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=825p(384c)+9o 398ms
  r0:DGXCDXDC r1:CCSTSTGS r2:DXSDDSDG r3:XCCTTGCT r4:GDSGSTXX r5:XSTTGSCD r6:TGXDDTDG
#185 Lv10 T16 [combat] reply={"m":3} -> move 3 | tok=849p(384c)+5o 395ms
  r0:TCXCDXDC r1:DGGTSTGS r2:CCGDDSDG r3:DCXTTGCT r4:GDCGSTXX r5:XSTTGSCD r6:TGXDDTDG
#186 Lv10 T17 [combat] reply={"m":3} -> move 3 | tok=840p(384c)+5o 605ms
  r0:SCXCDXDC r1:TCXTSTGS r2:DDGDDSDG r3:CGGTTGCT r4:DSXDSTXX r5:XSTTGSCD r6:TGXDDTDG
#187 Lv10 T18 [combat] reply={"m":7} -> move 7 | tok=902p(384c)+5o 485ms
  r0:SCXCXDDC r1:TCXCGXGS r2:DDGTDTDG r3:CGGDXDCT r4:DSXDDGXX r5:XSTTGSCD r6:TGXDDTDG
#188 Lv10 T19 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=834p(384c)+9o 414ms
  r0:SCXCGDDC r1:TCXDDXGS r2:DDGSTTDG r3:CGGCXXCT r4:DSXCGGXX r5:XSTTGSCD r6:TGXTDTDG
#189 Lv10 T20 [combat] reply={"m":1} -> move 1 | tok=810p(384c)+5o 486ms
  r0:SDTGXGCD r1:TCXCGDTC r2:DDGSTXGS r3:CGGCXTDG r4:DSXCGGCT r5:XSTTGSCD r6:TGXTDTDG
#190 Lv10 T21 [combat] reply={"m":1} -> move 1 | tok=894p(384c)+5o 491ms
  r0:SXSXXGCD r1:TDTGGDTC r2:DCXTTXGS r3:CDSDXTDG r4:DSXSGGCT r5:XSTTGSCD r6:TGXTDTDG
#191 Lv10 T21 [power_draft] reply={"p":1} -> pick 1 | tok=764p(384c)+5o 499ms
#192 Lv11 T01 [combat] reply={"m":9} -> move 9 | tok=1136p(384c)+5o 492ms
  r0:TCGXDDCT r1:DCCGTCSC r2:XTCSSTTC r3:TDXCSSGT r4:GTTDGXSX r5:TGTSCGXX r6:TSGTXCTC
#193 Lv11 T02 [combat] reply={"m":7} -> move 7 | tok=1116p(384c)+5o 405ms
  r0:CSDXDDCT r1:XCGGTCSC r2:XCCSSTTC r3:TTCCSSGT r4:DDXDGXSX r5:XGTSCGXX r6:GSGTXCTC
#194 Lv11 T03 [combat] reply={"m":0} -> move 0 | tok=960p(384c)+5o 398ms
  r0:CCXGDXST r1:XSDSDXCT r2:XCXXTDSC r3:TTCTSCTC r4:DDXDGTGT r5:XGTSCGSX r6:GSGTXCTC
#195 Lv11 T04 [combat] reply={"m":0} -> move 0 | tok=971p(384c)+5o 395ms
  r0:CDCGDXSG r1:XCXGDXTX r2:CSDSTDSC r3:TTCTSCTT r4:DDXDGTGT r5:XGTSCGSX r6:GSGTXCTC
#196 Lv11 T05 [combat] reply={"m":0} -> move 0 | tok=994p(384c)+5o 483ms
  r0:CXTGDXSG r1:CDCGDXTX r2:XDXSTDSC r3:CSDCSCTT r4:DDXDGTGT r5:XGTSCGSX r6:GSGTXCTC
#197 Lv11 T06 [combat] reply={"m":6} -> move 6 | tok=1025p(384c)+5o 410ms
  r0:XDDSDXSG r1:SXTGDXTX r2:XDCSTDSC r3:SDXSSCTT r4:SSXCGTGT r5:GGTSCGSX r6:GSGTXCTC
#198 Lv11 T07 [combat] reply={"m":3} -> move 3 | tok=971p(384c)+5o 500ms
  r0:TXTSDTDT r1:CSTGDXSG r2:DDCSTXTX r3:SDXSSDSC r4:SSXCGCGT r5:GGTSCGSX r6:GSGTXCTC
#199 Lv11 T08 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=950p(384c)+9o 506ms
  r0:TXTSGXDT r1:CSTDGXSG r2:DDCCDTTX r3:SDXCDXSC r4:SSXDTTGT r5:GGTSSDSX r6:GSGTXCTC
#200 Lv11 T09 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=1031p(384c)+9o 494ms
  r0:TXTSTGDT r1:CSTDGGDG r2:DDCCGTSX r3:SDXCDDSC r4:SSXDTSGT r5:GGTSSDSX r6:GSGTXCTC
#201 Lv11 T10 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=1014p(384c)+9o 418ms
  r0:TXTSTGXT r1:CSTDGGXG r2:DDCCGTCX r3:SDXCDDSC r4:SSXDTGDT r5:GGTSSDDX r6:GSGTXCTC
#202 Lv11 T11 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=1022p(384c)+9o 468ms
  r0:TXTSSCGT r1:CSTSTSXS r2:DDCDTGSC r3:SDXCGTSC r4:SSXCTGDT r5:GGTSSDDX r6:GSGTXCTC
#203 Lv11 T12 [combat] reply={"m":1} -> move 1 | tok=953p(384c)+5o 386ms
  r0:TXTSSGGT r1:CSTSXTXS r2:DDCDGTSC r3:SDXCGCSC r4:SSXCSSDT r5:GGTSSDDX r6:GSGTXCTC
#204 Lv11 T13 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=945p(384c)+9o 394ms
  r0:DSCCDCGT r1:TXTXSGXS r2:CSTTXTSC r3:SDXCGTSC r4:SSXCGCDT r5:GGTXSDDX r6:GSGTXCTC
#205 Lv11 T14 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=885p(384c)+9o 409ms
  r0:XCTSDCGT r1:DTGCSGXS r2:TSDTXTSC r3:CSTCGTSC r4:SDTCGCDT r5:GGDTSDDX r6:GSCGXCTC
#206 Lv11 T15 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=949p(384c)+9o 502ms
  r0:XCTSDXGT r1:DTGCSCGX r2:TSDTXSSC r3:CSTCGCGC r4:SDTCGCDT r5:GGDTSDDX r6:GSCGXCTC
#207 Lv11 T16 [combat] reply={"m":3} -> move 3 | tok=937p(384c)+5o 586ms
  r0:XCTSTTGT r1:DTGCDSTX r2:TSDTXXDC r3:CSTCGCSC r4:SDTCGXDT r5:GGDTSDDX r6:GSCGXCTC
#208 Lv11 T17 [combat] reply={"m":3} -> move 3 | tok=940p(384c)+5o 479ms
  r0:XDXCXDGT r1:DCTGTDGX r2:TTGSDSDC r3:CGDGGCSC r4:DCTSGXDT r5:GGDTSDDX r6:GSCGXCTC
#209 Lv11 T18 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=898p(384c)+9o 501ms
  r0:XDSGCDGT r1:DDXCXDGX r2:TCTGTSDC r3:CTDSDCSC r4:DCTSGXDT r5:GGDTSDDX r6:GSCGXCTC
#210 Lv11 T19 [combat] reply={"m":0} -> move 0 | tok=1091p(384c)+5o 432ms
  r0:CGSGCDGT r1:SSGCXDGX r2:DGSGTSDC r3:TDDSDCSC r4:DDTSGXDT r5:GGDTSDDX r6:GSCGXCTC
#211 Lv11 T20 [combat] reply={"m":1} -> move 1 | tok=1058p(384c)+5o 482ms
  r0:CDTSCDGT r1:CCSCXDGX r2:DGSGTSDC r3:TDDSDCSC r4:DDTSGXDT r5:GGDTSDDX r6:GSCGXCTC
#212 Lv11 T21 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=876p(384c)+9o 514ms
  r0:XSDCXSGT r1:CGTTCDGX r2:DDTDXDDC r3:TGGDTSSC r4:DDTSGCDT r5:GGDTSDDX r6:GSCGXCTC
#213 Lv11 T22 [combat] reply={"m":0} -> move 0 | tok=917p(384c)+5o 464ms
  r0:TGXTXSGT r1:XSDDCDGX r2:CGTXXDDC r3:TGGCDSSC r4:DDTSGCDT r5:GGDTSDDX r6:GSCGXCTC
#214 Lv11 T22 [bounty_draft] reply={"p":1} -> pick 1 | tok=748p(384c)+5o 427ms
#215 Lv12 T01 [combat] reply={"m":3} -> move 3 | tok=937p(512c)+5o 387ms
  r0:CTGDXGTS r1:DSTGGDTD r2:DCSXTXDS r3:TCCXGSCX r4:SDDCDTSD r5:TTGCGTCS r6:CSGDGCXD
#216 Lv12 T02 [combat] reply={"m":0} -> move 0 | tok=967p(384c)+5o 522ms
  r0:CGGDTSTS r1:DTSSTGTD r2:DSTXGXDS r3:TCGXGGCX r4:SCTCDTSD r5:TTGDGTCS r6:CSGDTCXD
#217 Lv12 T03 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=926p(384c)+9o 465ms
  r0:CXTGXXTS r1:DCSDTSTD r2:DTTDTGDS r3:TCXXGXCX r4:SCTCDTSD r5:TTGDGTCS r6:CSGDTCXD
#218 Lv12 T04 [combat] reply={"m":8} -> move 8 | tok=1009p(384c)+5o 491ms
  r0:CTSXCXTS r1:CDGTCSTD r2:DSDCTGDS r3:DGTGTGCX r4:TDTDCTSD r5:SXSGGTCS r6:CSGGTCXD
#219 Lv12 T05 [combat] reply={"m":4} -> move 4 | tok=1060p(384c)+5o 399ms
  r0:TXDXCXTS r1:TGSTCSTD r2:DTSCTGDS r3:GDGGTGCX r4:DSDDCTSD r5:CGTGGTCS r6:SXGGTCXD
#220 Lv12 T06 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=971p(384c)+9o 610ms
  r0:DCDXCXTS r1:TXDDCSTD r2:TGSXTGDS r3:DTSDTGCX r4:GSGXCTSD r5:CGTTGTCS r6:SXGCTCXD
#221 Lv12 T07 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=989p(384c)+9o 497ms
  r0:DCTTCTTS r1:TXDXTXTD r2:TGDDCSDS r3:DTSXTGCX r4:GSSDTGSD r5:CGGXCTCS r6:SXGCGCXD
#222 Lv12 T08 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=951p(384c)+9o 497ms
  r0:DCTTDSGS r1:TXDCSDTD r2:TGDDCXDS r3:DTSDCSCX r4:GSSXTGSD r5:CGGDTGCS r6:SXGXGTXD
#223 Lv12 T09 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=964p(384c)+9o 516ms
  r0:DCTDTGGS r1:TXDTGXSD r2:TGDCGDGS r3:DTSDSCDX r4:GSSXTGCD r5:CGGDCXCS r6:SXGXCSXD
#224 Lv12 T10 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=981p(384c)+9o 478ms
  r0:DCTDDTTS r1:TXDTTXTD r2:TGDCGDGS r3:DTSDSDSX r4:GSSXTGSD r5:CGGDCXGS r6:SXGXCSXD
#225 Lv12 T11 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=918p(384c)+9o 487ms
  r0:DCTDXDGS r1:TXTTSXTD r2:TGDCGDGS r3:DTSDSDSX r4:GSSXTGSD r5:CGGDCXGS r6:SXGXCSXD
#226 Lv12 T12 [combat] reply={"m":6} -> move 6 | tok=904p(384c)+5o 398ms
  r0:TSSDXGGS r1:DCTTSTTD r2:TXTCGCGS r3:TGDDSXSX r4:DTSXTGSD r5:CSSDCXGS r6:SXGXCSXD
#227 Lv12 T13 [combat] reply={"m":1} -> move 1 | tok=901p(384c)+5o 378ms
  r0:TSSDXSCG r1:DCTTSGXS r2:TXTCGTSD r3:TGDDSCGS r4:DTSXTGTD r5:CSSDCXGG r6:SXGXCSXD
#228 Lv12 T14 [combat] reply={"m":5} -> move 5 | tok=896p(384c)+5o 416ms
  r0:TSSDXSCG r1:DCTTSGXT r2:TXTCGTDS r3:TGDDSCGG r4:DTSXTGTD r5:CSSDCXGG r6:SXGXCSXD
#229 Lv12 T15 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=935p(384c)+9o 396ms
  r0:GGSDXSGG r1:TSSTSGTT r2:DCTCGTSS r3:TXTDSCCG r4:TGDXTTXD r5:DTSDCXDG r6:CXGXCSXD
#230 Lv12 T16 [combat] reply={"m":5} -> move 5 | tok=933p(384c)+5o 392ms
  r0:GGTGCXGG r1:TSSTXSDT r2:DCTCSGCS r3:TXTDGTXG r4:TGDXSCGD r5:DTSDCDSG r6:CXGXCSCD
#231 Lv12 T17 [combat] reply={"m":11} -> move 11 | tok=1185p(384c)+5o 445ms
  r0:GCCSSXGG r1:TSCSCSDT r2:DCXCSGCS r3:TXCDCTXG r4:TGDXXSGD r5:DTSDSDSG r6:CXGXGSCD
#232 Lv12 T18 [combat] reply={"m":2} -> move 2 | tok=1183p(384c)+5o 452ms
  r0:GSCCSXGG r1:TCCSCSDT r2:DSDSSGCS r3:TXXDCTXG r4:TGDXXSGD r5:DTSDSDSG r6:CXGXGSCD
#233 Lv12 T19 [combat] reply={"m":3} -> move 3 | tok=1083p(384c)+5o 389ms
  r0:GDGGTXSC r1:TSCDGXDT r2:DSDSSGCS r3:TXXDCTXG r4:TGDXXSGD r5:DTSDSDSG r6:CXGXGSCD
#234 Lv12 T20 [combat] reply={"m":8} -> move 8 | tok=1081p(384c)+5o 390ms
  r0:GDXDXXSC r1:TSGGTXDT r2:DDCDGGCS r3:TXXDCTXG r4:TGDXXSGD r5:DTSDSDSG r6:CXGXGSCD
#235 Lv12 T21 [combat] reply={"m":4} -> move 4 | tok=975p(384c)+5o 505ms
  r0:GDXCXXSC r1:TSGDTXDT r2:DDCTGGCS r3:TXXTCTXG r4:TGXDXSGD r5:DTSGSDSG r6:CXGXGSCD
#236 Lv12 T21 [bounty_draft] reply={"p":0} -> pick 0 | tok=759p(384c)+5o 399ms
#237 Lv13 T01 [combat] reply={"m":5} -> move 5 | tok=1029p(384c)+5o 425ms
  r0:XCSGCXSD r1:GSSGCDCT r2:TCDTSXXD r3:DSDSGXGC r4:XGCGXDXD r5:GSSDDCDC r6:XDTTSTCS
#238 Lv13 T02 [combat] reply={"m":1} -> move 1 | tok=1005p(384c)+5o 480ms
  r0:XCSTDSSD r1:GSSGCXST r2:TCDGCDCD r3:DSDTSXXC r4:XGCSGXGD r5:GSSGXCXC r6:XDTTSTCS
#239 Lv13 T03 [combat] reply={"m":2} -> move 2 | tok=1055p(384c)+5o 383ms
  r0:GSXGGTTD r1:TXSSTTST r2:XSTDDCSD r3:TGTCTSXC r4:XSDGTGGD r5:GGCTCSDC r6:XDTTSTCS
#240 Lv13 T04 [combat] reply={"m":4} -> move 4 | tok=1013p(384c)+5o 412ms
  r0:GSXGXGTG r1:TXSSGTSD r2:XSTDDCSD r3:TGTCTSXC r4:XSDGTGGD r5:GGCTCSDC r6:XDTTSTCS
#241 Lv13 T05 [combat] reply={"m":7} -> move 7 | tok=991p(384c)+5o 379ms
  r0:GSXDTXGG r1:TXSCXGCD r2:XSTSGTGD r3:TGTGDCTC r4:XSDSTXTD r5:GGCDCSDC r6:XDTCSTCS
#242 Lv13 T06 [combat] reply={"m":5} -> move 5 | tok=1062p(384c)+5o 599ms
  r0:GTGXDXGG r1:TSCCSGCD r2:XXDCTTGD r3:TSCDXCTC r4:XGSCGXTD r5:GSXSDSDC r6:XGXGTTCS
#243 Lv13 T07 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=1047p(384c)+9o 495ms
  r0:GTGDDXGG r1:TSCTSGCD r2:XXDDTTGD r3:TSDGXCTC r4:XGSXGXTD r5:GSXSDSDC r6:XGXGTTCS
#244 Lv13 T08 [combat] reply={"m":7} -> move 7 | tok=992p(384c)+5o 394ms
  r0:GTSDDXGC r1:TSGTSGCX r2:XXCDTTGX r3:TSGGXCTG r4:XGCSGXTC r5:GSDSDSDC r6:XGDGTTCS
#245 Lv13 T09 [combat] reply={"m":0} -> move 0 | tok=986p(384c)+5o 486ms
  r0:GTSDDXGT r1:TSGTSGCD r2:XXCDTTGS r3:TSGGXCTT r4:XGCSGXTC r5:GSDSDSDC r6:XGDGTTSG
#246 Lv13 T10 [combat] reply={"m":0} -> move 0 | tok=908p(384c)+5o 450ms
  r0:GGTTDXGT r1:TSSXCXCD r2:XXCDSGGS r3:TSGGXCTT r4:XGCSGXTC r5:GSDSDSDC r6:XGDGTTSG
#247 Lv13 T11 [combat] reply={"m":1} -> move 1 | tok=924p(384c)+5o 461ms
  r0:XXSXDXGT r1:CGTTCXCD r2:TSSXSGGS r3:GTCDXCTT r4:TSCSGXTC r5:GSDSDSDC r6:XGDGTTSG
#248 Lv13 T12 [combat] reply={"m":0} -> move 0 | tok=897p(384c)+5o 519ms
  r0:DCDXDXGT r1:XSSTCXCD r2:CDSXSGGS r3:GXCDXCTT r4:TGCSGXTC r5:GTDSDSDC r6:XGDGTTSG
#249 Lv13 T13 [combat] reply={"m":0} -> move 0 | tok=869p(384c)+5o 676ms
  r0:CCDXDXGT r1:CSSTCXCD r2:DDSXSGGS r3:DDCDXCTT r4:TTCSGXTC r5:CTDSDSDC r6:XGDGTTSG
#250 Lv13 T14 [combat] reply={"m":2} -> move 2 | tok=1046p(384c)+5o 387ms
  r0:TCSTDXGT r1:CXTSCXCD r2:CCSTSGGS r3:DSGXXCTT r4:TDXCGXTC r5:CTDCDSDC r6:XTTDTTSG
#251 Lv13 T15 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=994p(384c)+9o 510ms
  r0:SSCDCXGT r1:TCTGDXCD r2:CXCSCGGS r3:DSGXXCTT r4:TDXCGXTC r5:CTDCDSDC r6:XTTDTTSG
#252 Lv13 T16 [combat] reply={"m":12} -> move 12 | tok=1073p(384c)+5o 480ms
  r0:SSTGCGGT r1:TCXSGCCD r2:CXXDXXGS r3:DSCTDGTT r4:TDTXCXTC r5:CTSTDSDC r6:XTTDTTSG
#253 Lv13 T17 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=923p(384c)+9o 419ms
  r0:SDGDTDGT r1:TSTGCGCD r2:CCXSGCGS r3:DXXDXXTT r4:TSCTDGTC r5:CDTXCXDC r6:XTSDDSSG
#254 Lv13 T18 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=901p(384c)+9o 490ms
  r0:XXTTDSST r1:TDGGSXGD r2:CSTGXSGS r3:DCXSTXTT r4:TSCTDGTC r5:CDTXCXDC r6:XTSDDSSG
#255 Lv13 T19 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=881p(384c)+9o 387ms
  r0:XXTTDXCT r1:TDGGDXGD r2:CSTGXSGS r3:DCXSTXTT r4:TSCTDGTC r5:CDTXCXDC r6:XTSDDSSG
#256 Lv13 T20 [combat] reply={"m":0} -> move 0 | tok=840p(384c)+5o 385ms
  r0:XXTTDCCT r1:TDGGDSGD r2:CSTGSXGS r3:DCXSTDTT r4:TSCTDGTC r5:CDTXCXDC r6:XTSDDSSG
#257 Lv13 T21 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=891p(384c)+9o 478ms
  r0:XXTTDDCS r1:TDGGTCCT r2:CSTGSSGD r3:DCXSDXGS r4:TSCTDGTC r5:CDTXSXDC r6:XTSDCSSG
#258 Lv13 T22 [combat] reply={"m":1} -> move 1 | tok=1010p(384c)+5o 422ms
  r0:SCTCCDCS r1:TDGCDCCT r2:CSTDSSGD r3:DCXSDXGS r4:TSCTDGTC r5:CDTXSXDC r6:XTSDCSSG
#259 Lv13 T23 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=941p(384c)+9o 399ms
  r0:SCTGSTDS r1:TDGCDDCT r2:CSTDSSGD r3:DCXSDXGS r4:TSCTDGTC r5:CDTXSXDC r6:XTSDCSSG
#260 Lv13 T24 [combat] reply={"m":7} -> move 7 | tok=986p(384c)+5o 406ms
  r0:SCTGGTDS r1:TDGCXDCT r2:CSTSGSGD r3:DCXSGXGS r4:TSCTSGTC r5:CDTXSXDC r6:XTSDCSSG
#261 Lv13 T25 [combat] reply={"m":4} -> move 4 | tok=1004p(384c)+5o 408ms
  r0:SCTGGSGC r1:TDGCGXCS r2:CSTSXSCT r3:DCXSGSGS r4:TSCTGXGC r5:CDTXSGTC r6:XTSDCXDG
#262 Lv13 T26 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=964p(384c)+9o 499ms
  r0:SCTGGSGG r1:TDGCGXGS r2:CSTSXSTT r3:DCXSGSGS r4:TSCTGXDC r5:CDTXSTCC r6:XTSDCXDG
#263 Lv13 T27 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=862p(384c)+9o 391ms
  r0:SCTCXDTT r1:TDGXCDSG r2:CSTDCGXS r3:DCXGTSXS r4:TSCTGDDC r5:CDTXSTCC r6:XTSDCXDG
#264 Lv13 T28 [combat] reply={"m":0} -> move 0 | tok=838p(384c)+5o 378ms
  r0:SCTCXDTD r1:TDGXCDGD r2:CSTDCGXG r3:DCXGTSXT r4:TSCTGDDC r5:CDTXSTCC r6:XTSDCXDG
#265 Lv13 T29 [combat] reply={"m":2} -> move 2 | tok=861p(384c)+5o 399ms
  r0:SCTCDDTD r1:TDGSSDGD r2:CSTSDGXG r3:DCXGTSXT r4:TSCTGDDC r5:CDTXSTCC r6:XTSDCXDG
#266 Lv13 T30 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=833p(384c)+9o 411ms
  r0:SCTCXCDX r1:TDGSDXCD r2:CSTSSDTX r3:DCXGTSXT r4:TSCTGDDC r5:CDTXSTCC r6:XTSDCXDG
#267 Lv13 T31 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=830p(384c)+9o 485ms
  r0:DSSXDCDX r1:TDTCXXCD r2:CTGSDDTX r3:DCXGTSXT r4:TSCTGDDC r5:CDTXSTCC r6:XTSDCXDG
#268 Lv13 T32 [combat] reply={"m":2} -> move 2 | tok=891p(384c)+5o 400ms
  r0:DSSTGDXT r1:TDTGGSSX r2:CTGSDCTX r3:DCXGTSXT r4:TSCTGDDC r5:CDTXSTCC r6:XTSDCXDG
#269 Lv13 T33 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=859p(384c)+9o 389ms
  r0:DSSXTDXC r1:TDSTGSSG r2:CTTSDCTT r3:DCXGTSTT r4:TSCTGDDC r5:CDTXSTCC r6:XTSDCXDG
#270 Lv13 T34 [combat] reply={"m":2} -> move 2 | tok=885p(384c)+5o 411ms
  r0:TCCXTDXC r1:GSSTGSSG r2:XCSSDCTT r3:SCXGTSTT r4:TSCTGDDC r5:CDTXSTCC r6:XTSDCXDG
#271 Lv13 T35 [combat] reply={"m":2} -> move 2 | tok=901p(384c)+5o 497ms
  r0:TTDXTDXC r1:GXCTGSSG r2:XDSGDCTT r3:STXGGSTT r4:TSCCGDDC r5:CDTTSTCC r6:XTSDCXDG
#272 Lv13 T36 [combat] reply={"t":2,"m":7} -> tmove 2 7 | tok=933p(384c)+9o 423ms
  r0:TTDXDDXC r1:GXCTTSSG r2:XDSDSCTT r3:STXGTSTT r4:TSCCTDDC r5:CDTTSTCC r6:XTSDCXDG
#273 Lv13 T37 [combat] reply={"m":3} -> move 3 | tok=892p(384c)+5o 465ms
  r0:TTCCDDXC r1:GXDXTSSG r2:XDCTXCTT r3:STSDDSTT r4:TSXGTDDC r5:CDCCSSCC r6:XTSDCXDG
#274 Lv13 T38 [combat] reply={"m":0} -> move 0 | tok=963p(384c)+5o 380ms
  r0:TTXSDXSX r1:GTCSGTSC r2:XXDXCDXG r3:SDCCTXST r4:TTSTTGTT r5:DSXGSGTC r6:XTSDCXDG
#275 Lv13 T38 [bounty_draft] reply={"p":1} -> pick 1 | tok=759p(384c)+5o 454ms
#276 Lv14 T01 [combat] reply={"m":10} -> move 10 | tok=1193p(384c)+5o 476ms
  r0:TSCTTSGX r1:XSCDGXXT r2:SCSGXGST r3:TTGTTXXC r4:DGSGCTXX r5:TGTGCDDS r6:XDSCDSSD
#277 Lv14 T02 [combat] reply={"m":7} -> move 7 | tok=1220p(384c)+5o 481ms
  r0:TDSXTSGX r1:TSCCGXXT r2:XSCTXGST r3:SCSXTXXC r4:DGSTCTXX r5:TGTDCDDS r6:XDSCDSSD
#278 Lv14 T03 [combat] reply={"m":11} -> move 11 | tok=1114p(384c)+5o 446ms
  r0:TDSDDTDX r1:TSCXTSGT r2:XSCCGXXT r3:SCSTTGSC r4:DGSTCTXX r5:TGTDCDDS r6:XDSCDSSD
#279 Lv14 T04 [combat] reply={"m":10} -> move 10 | tok=1176p(384c)+5o 456ms
  r0:TDSTGXCX r1:TSCDDTDT r2:XSCXTSGT r3:SCSCGXXC r4:DGSTTGSX r5:TGTTCTXS r6:XDSCCSSD
#280 Lv14 T05 [combat] reply={"m":1} -> move 1 | tok=1138p(384c)+5o 505ms
  r0:TDTXGSCX r1:TSCSGXDT r2:XSXGDTGT r3:SCGTGSXC r4:DGGXTXSX r5:TGSCGGXS r6:XDCTCSSD
#281 Lv14 T06 [combat] reply={"m":12} -> move 12 | tok=1138p(384c)+5o 374ms
  r0:TDTXCSCX r1:TSCSTXDT r2:XSXDXTGT r3:SCGTXSXC r4:DGGXTXSX r5:TGSCGGXS r6:XDCTCSSD
#282 Lv14 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=959p(384c)+9o 535ms
  r0:TDXSTXCX r1:TSTXDSDT r2:XSCSGXST r3:SCXDDTCC r4:DGGXDSDS r5:TGGXCGGS r6:XDSTGSSD
#283 Lv14 T08 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=922p(384c)+9o 481ms
  r0:TDXDTXCT r1:TSTXDSDT r2:XSCGGXSS r3:SCDSDTCX r4:DGGXDSDT r5:TGGSCGGT r6:XDSTGSDC
#284 Lv14 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=926p(384c)+9o 399ms
  r0:TDXDXDSD r1:TSTXTSCX r2:XSCGDXCD r3:SCDSGXDX r4:DGGXDTCT r5:TGGSDSDT r6:XDSTCSDC
#285 Lv14 T10 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=1002p(384c)+9o 477ms
  r0:TDSDGSDT r1:TSTDTDGD r2:XSCGDSXX r3:SCDSGXCD r4:DGGXDTST r5:TGGSDSDT r6:XDSTCSSC
#286 Lv14 T11 [combat] reply={"m":11} -> move 11 | tok=1111p(384c)+5o 514ms
  r0:TDSTXSXX r1:TSTTCTDC r2:XSCSTXSX r3:SCDSTTCS r4:DGGXSXTT r5:TGGSGSDT r6:XDSTCDSC
#287 Lv14 T12 [combat] reply={"t":1,"m":11} -> tmove 1 11 | tok=1057p(384c)+9o 477ms
  r0:TDSTXSXX r1:TSTSCTDC r2:XSCXTXSX r3:SCDGTTCS r4:DGGSXXTT r5:TGGDGSDT r6:XDSGCDSC
#288 Lv14 T13 [combat] reply={"m":3} -> move 3 | tok=947p(384c)+5o 410ms
  r0:TCDTCSXX r1:TDSTXTDC r2:XSTSCXSX r3:SSCXTTCS r4:DCDGTXTT r5:TGGSXSDT r6:XDSDCDSC
#289 Lv14 T14 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=985p(384c)+9o 490ms
  r0:TCDTTDTT r1:TDSTCSXX r2:XSTSXTDC r3:SSCXCXSX r4:DCDGTXCS r5:TGGSXSDT r6:XDSDCDSC
#290 Lv14 T15 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=960p(384c)+9o 411ms
  r0:SDDXTCTT r1:TCDTCCXX r2:XDTTXDDC r3:SSCXCDSX r4:DCDGTSCS r5:TGGSSTDT r6:XDSDCDSC
#291 Lv14 T16 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=991p(384c)+9o 473ms
  r0:SGSCXXTS r1:TCSXXSCD r2:XDDTCGXS r3:SSCXTDCC r4:DCDGTXCX r5:TGGSSCTT r6:XDSDCCSC
#292 Lv14 T17 [combat] reply={"m":3} -> move 3 | tok=996p(384c)+5o 506ms
  r0:SGTDSGTS r1:TGTGXSCD r2:XDDXXGXS r3:SSDTCDCC r4:DCCXTXCX r5:TGDGTCTT r6:XDGDCCSC
#293 Lv14 T18 [combat] reply={"m":2} -> move 2 | tok=916p(384c)+5o 502ms
  r0:SGTDSCTG r1:TGTGXCDX r2:XDDXXGTS r3:SSDTDSCD r4:DCCXTGCS r5:TGDGTCTT r6:XDGDCCSC
#294 Lv14 T19 [combat] reply={"m":10} -> move 10 | tok=984p(384c)+5o 392ms
  r0:GDGGDXTG r1:SGSDSGDX r2:TSDCXSTS r3:XGTDDCCD r4:SGTGTCGS r5:TSDTTGTT r6:XCCXCSSC
#295 Lv14 T20 [combat] reply={"m":8} -> move 8 | tok=1010p(384c)+5o 589ms
  r0:GCGGTDDG r1:SDXSXXTX r2:TGGDTGDS r3:XSSGSSTD r4:SGDSXCGS r5:TGTXTGTT r6:XSDTXSSC
#296 Lv14 T21 [combat] reply={"m":4} -> move 4 | tok=1086p(384c)+5o 420ms
  r0:GXSCTSDG r1:SGXXTDTX r2:TXXSXXDS r3:XCGDTGTD r4:SCDGXCGS r5:TDTXTGTT r6:XSDTXSSC
#297 Lv14 T21 [bounty_draft] reply={"p":0} -> pick 0 | tok=750p(384c)+5o 480ms
#298 Lv15 T01 [combat] reply={"m":4} -> move 4 | tok=1126p(384c)+5o 404ms
  r0:TGDSTTCC r1:GSXDGCDG r2:TGDXDDSG r3:SGTSCGCT r4:DCGTGSCC r5:CXTTDGTD r6:CCGCCTTC
#299 Lv15 T02 [combat] reply={"m":3} -> move 3 | tok=1137p(384c)+5o 385ms
  r0:TGSTDSCC r1:GSDSTTDG r2:TGXXGCSG r3:SGTSCGCT r4:DCGTGSCC r5:CXTTDGTD r6:CCGCCTTC
#300 Lv15 T03 [combat] reply={"m":12} -> move 12 | tok=1169p(384c)+5o 459ms
  r0:TSSTDSCC r1:SXDSTTDG r2:TSXXGCSG r3:SCTSCGCT r4:DCGTGSCC r5:CXTTDGTD r6:CCGCCTTC
#301 Lv15 T04 [combat] reply={"m":7} -> move 7 | tok=1118p(384c)+5o 439ms
  r0:TDGGXSCC r1:SGSDDSDG r2:TGDTGCSG r3:STTDCGCT r4:DSGTGSCC r5:XXTTDGTD r6:CSGCCTTC
#302 Lv15 T05 [combat] reply={"m":8} -> move 8 | tok=1082p(384c)+5o 394ms
  r0:TDGGDTDC r1:SGSDDXSG r2:TGDTGDXG r3:STTDCGCT r4:DSGTGSDC r5:XXTTDGTD r6:CSGCCTTC
#303 Lv15 T06 [combat] reply={"m":0} -> move 0 | tok=942p(384c)+5o 488ms
  r0:TDSTCGDC r1:SGGXTTSG r2:TGSSDXXG r3:STDDGGCT r4:DSDXCSDC r5:XXTDDGTD r6:CSGCCTTC
#304 Lv15 T07 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=1055p(384c)+9o 401ms
  r0:TDSTDCDC r1:SGSSXGSG r2:TGGXCXXG r3:STSSDGCT r4:DSDDGSDC r5:XXTXCGTD r6:CSGCCTTC
#305 Lv15 T08 [combat] reply={"m":0} -> move 0 | tok=1032p(384c)+5o 390ms
  r0:XGCSDCDC r1:TDSTXGSG r2:SGSSCXXG r3:TGGXDGCT r4:DTDDGSDC r5:XXTXCGTD r6:CSGCCTTC
#306 Lv15 T09 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=1012p(384c)+9o 412ms
  r0:CGTSDCDC r1:XSCSXGSG r2:TXSTCXXG r3:TDGXDGCT r4:DTDDGSDC r5:XXTXCGTD r6:CSGCCTTC
#307 Lv15 T10 [combat] reply={"m":2} -> move 2 | tok=975p(384c)+5o 391ms
  r0:TCGCDCDC r1:CGTSXGSG r2:XSCSCXXG r3:TXSTDGCT r4:TTGXGSDC r5:XXTXCGTD r6:CSGCCTTC
#308 Lv15 T11 [combat] reply={"m":10} -> move 10 | tok=1098p(384c)+5o 389ms
  r0:TCGXTSCC r1:CGTCDCDG r2:XSCGCGSG r3:TXTCDGCT r4:TTGXGSDC r5:XXTXCGTD r6:CSGCCTTC
#309 Lv15 T12 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=1114p(384c)+9o 412ms
  r0:TCGXTSCC r1:CGTCDCDG r2:XSCGCTSG r3:TXTCDDCT r4:TTGXSSDC r5:XXTXCCTD r6:CSGCCTTC
#310 Lv15 T13 [combat] reply={"m":0} -> move 0 | tok=1118p(384c)+5o 501ms
  r0:TXSSGSCC r1:CSSCTCDG r2:TGGXDTSG r3:CGCGDDCT r4:XSCCSSDC r5:TXGXCCTD r6:CSGCCTTC
#311 Lv15 T14 [combat] reply={"m":0} -> move 0 | tok=1076p(384c)+5o 379ms
  r0:TGXSGSCC r1:CXSCTCDG r2:TGGXDTSG r3:CGCGDDCT r4:XSCCSSDC r5:TXGXCCTD r6:CSGCCTTC
#312 Lv15 T15 [combat] reply={"m":4} -> move 4 | tok=1023p(384c)+5o 408ms
  r0:TGXSGSCC r1:CXSCTCDG r2:TTGXDTSG r3:CTCGDDCT r4:SGCCSSDC r5:TCGXCCTD r6:CSGCCTTC
#313 Lv15 T16 [combat] reply={"m":3} -> move 3 | tok=894p(384c)+5o 398ms
  r0:TGXSDDCG r1:CXSCTSDG r2:TTGXXTSD r3:CTCGGDCT r4:SGCSTSDC r5:TCGXDCTD r6:CSGCDTTC
#314 Lv15 T17 [combat] reply={"m":5} -> move 5 | tok=988p(384c)+5o 393ms
  r0:TGTGCSCG r1:CXTDGSDG r2:TTXSDTSD r3:CTCCTDCT r4:SGSSTSDC r5:TGGXDCTD r6:CSGCDTTC
#315 Lv15 T18 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=973p(384c)+9o 605ms
  r0:CDSXDSCG r1:GTGDCSDG r2:XDSGGTSD r3:TDTSTDCT r4:SCSSTSDC r5:TDGXDCTD r6:CSGCDTTC
#316 Lv15 T19 [combat] reply={"m":5} -> move 5 | tok=980p(384c)+5o 403ms
  r0:CDSCDSCG r1:GTGDCSDG r2:XDGTGTSD r3:TDTDTDCT r4:SCSSTSDC r5:TDGDDCTD r6:CSGCDTTC
#317 Lv15 T20 [combat] reply={"m":5} -> move 5 | tok=978p(384c)+5o 477ms
  r0:DTXDXGCG r1:TCSDDXDG r2:CTSTGXTD r3:XXGDTDCT r4:SCSSTSDC r5:TDGDDCTD r6:CSGCDTTC
#318 Lv15 T21 [combat] reply={"m":3} -> move 3 | tok=946p(384c)+5o 391ms
  r0:SCDXTGCG r1:DTDDXXDG r2:TCCTGXTD r3:CTGDTDCT r4:SCGSTSDC r5:TDTDDCTD r6:CSXCDTTC
#319 Lv15 T22 [combat] reply={"m":1} -> move 1 | tok=883p(384c)+5o 411ms
  r0:SXGTTGCG r1:SCDDXXDG r2:DTDTGXTD r3:TTGDTDCT r4:SCGSTSDC r5:TDTDDCTD r6:CSXCDTTC
#320 Lv15 T23 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=982p(384c)+9o 405ms
  r0:SXTXXTCG r1:SCGXGXDG r2:DTXDSXTD r3:TTGTTDCT r4:SCDSXSDC r5:TDTDDCTD r6:CSXCDTTC
#321 Lv15 T24 [combat] reply={"m":5} -> move 5 | tok=961p(384c)+5o 407ms
  r0:SDGDCGCG r1:SXTGDTDG r2:DCGXGXTD r3:TTXDSDCT r4:STGTTSDC r5:TCTSXCTD r6:CSXCDTTC
#322 Lv15 T25 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=919p(384c)+9o 522ms
  r0:SCXDSGCG r1:SDGDCTDG r2:DXTGDXTD r3:TCGXGDCT r4:STXDSSDC r5:TCGSXCTD r6:CSXCDTTC
#323 Lv15 T26 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=929p(384c)+9o 452ms
  r0:SCXCGXCG r1:SDGDSGDG r2:DXTDCTTD r3:TCGGDXCT r4:STXXGDDC r5:TCGDXCTD r6:CSXCDTTC
#324 Lv15 T27 [combat] reply={"m":2} -> move 2 | tok=895p(384c)+5o 404ms
  r0:SCGSDGSX r1:SCCTXGDG r2:DDTCXTSS r3:TXCSGSDD r4:SCXGDXCC r5:TCGTSGTD r6:CSXCDTTC
#325 Lv15 T28 [combat] reply={"m":3} -> move 3 | tok=897p(384c)+5o 384ms
  r0:SCGSCCXS r1:SCCTDGSX r2:DDTCXGDG r3:TXCSGTDD r4:SCXGDXCC r5:TCGTSGTD r6:CSXCDTTC
#326 Lv15 T29 [combat] reply={"m":0} -> move 0 | tok=954p(384c)+5o 492ms
  r0:SCGSCTGT r1:SCCTDXTS r2:DDTCXDDG r3:TXCSTCDD r4:SCXGDXCC r5:TCGTSGTD r6:CSXCDTTC
#327 Lv15 T30 [combat] reply={"t":2,"m":7} -> tmove 2 7 | tok=968p(384c)+9o 422ms
  r0:SXXTCDGG r1:SCGSDXGS r2:DDTTXDDG r3:TXCSTCDD r4:SCXGDXCC r5:TCGTSGTD r6:CSXCDTTC
#328 Lv15 T31 [combat] reply={"m":0} -> move 0 | tok=998p(384c)+5o 480ms
  r0:DDCTCDGG r1:SCXSDXGS r2:SXCTXDDG r3:TXXSTCDD r4:SCGGDXCC r5:TDTTSGTD r6:CSGCDTTC
#329 Lv15 T32 [combat] reply={"m":7} -> move 7 | tok=1013p(384c)+5o 394ms
  r0:DDGTCGTT r1:SCDSDDGG r2:STGTXXGS r3:TDXSTDDG r4:SCGGDXDD r5:TDTTSGTD r6:CSGCDTTC
#330 Lv15 T33 [combat] reply={"t":2,"m":5} -> tmove 2 5 | tok=973p(384c)+9o 516ms
  r0:DDGTSGSG r1:SCDSCGTT r2:STGTDDGG r3:TDXSXXGS r4:SCGGTXDG r5:TDTTSGTD r6:CSGCDTTC
```

</details>
