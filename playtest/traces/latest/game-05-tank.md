# Game 05 · BULWARK (Tank) — DEFEAT @ LV 10

- **Agent:** `BULWARK` (Tank persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 10** (`defeat`, Level `10/15`, Stage `2`)
- **Final Hero:** LV `10` | HP `0/330` | SHD `0` | ATK `20` | Mult `1.15x`
- **Final Powers (2/3):** `[0] SNAP SHOT` (T1 gold, 5g) · `[1] SPUR JAB` (T1 star, 5g)
- **Bounties Picked (8):** `saloon_tonic`, `saloon_tonic`, `saloon_tonic`, `bandolier_charge`, `saloon_tonic`, `quick_holster`, `quick_holster`, `saloon_tonic`
- **Combat Telemetry:** `159` swaps | `49` extra turns | `1809` dmg dealt | `733` dmg taken
- **LLM Usage & Timing:** `168` decisions (`0` fallbacks) | Prompt `150,165` tok (Cached `64,128` tok, `42.7%`) | Completion `1,068` tok | Total `151,233` tok | `85.33s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 6` — (3,0-3,1) 4C +TURN | +1 EXTRA TURN |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 0` — (0,2-0,3) 3T | Took 10 dmg |
| 3 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 1` — (1,2-2,2) 4S +TURN | Dealt 22 dmg; +1 EXTRA TURN |
| 4 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 46/68hp | `move 0` — (0,2-0,3) 3D | Took 15 dmg |
| 5 | 1 | `combat` | 155/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 46/68hp | `move 0` — (1,6-2,6) 3S | Took 10 dmg |
| 6 | 1 | `combat` | 145/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 46/68hp | `move 1` — (0,4-1,4) 4T +TURN | +1 EXTRA TURN |
| 7 | 1 | `combat` | 145/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 46/68hp | `move 1` — (1,4-2,4) 3C | (1,4-2,4) 3C |
| 8 | 1 | `combat` | 145/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 46/68hp | `move 4` — (2,4-2,5) 3S | (2,4-2,5) 3S |
| 9 | 1 | `combat` | 145/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 46/68hp | `tmove 0 1` — (1,6-1,7) 3X ~18dmg | Dealt 18 dmg |
| 10 | 1 | `combat` | 145/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 28/68hp | `tmove 0 6` — (5,5-6,5) 3X ~18dmg | Dealt 18 dmg |
| 11 | 1 | `combat` | 145/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 10/68hp | `tmove 0 5` — (3,6-3,7) 3S | (3,6-3,7) 3S |
| 12 | 1 | `combat` | 145/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 10/68hp | `move 0` — (0,0-0,1) 3S | (0,0-0,1) 3S |
| 13 | 1 | `combat` | 145/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 10/68hp | `move 0` — (1,2-1,3) 3S | Took 10 dmg |
| 14 | 1 | `combat` | 135/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 10/68hp | `move 7` — (5,4-5,5) 4D +TURN | Cast SNAP SHOT; Dealt 10 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 15 | 1 | `bounty_draft` | 135/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 2 (HP 135->209) |
| 16 | 2 | `combat` | 209/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 1` — (1,3-1,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 17 | 2 | `combat` | 209/210hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 87/87hp | `move 1` — (2,2-3,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; Took 11 dmg |
| 18 | 2 | `combat` | 198/210hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 57/87hp | `move 2` — (2,2-2,3) 3X ~18dmg | Dealt 18 dmg |
| 19 | 2 | `combat` | 198/210hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 39/87hp | `move 2` — (2,5-3,5) 3S | (2,5-3,5) 3S |
| 20 | 2 | `combat` | 198/210hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 39/87hp | `move 2` — (1,6-2,6) 3T | (1,6-2,6) 3T |
| 21 | 2 | `combat` | 198/210hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 39/87hp | `tmove 0 2` — (2,2-2,3) 3X ~18dmg | Dealt 18 dmg |
| 22 | 2 | `combat` | 198/210hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 21/87hp | `move 0` — (0,1-1,1) 3X ~18dmg | Dealt 18 dmg |
| 23 | 2 | `combat` | 198/210hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 3/87hp | `move 2` — (0,2-1,2) 4D +TURN | +1 EXTRA TURN |
| 24 | 2 | `combat` | 198/210hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 3/87hp | `tmove 0 2` — (1,4-1,5) 3X ~18dmg | Dealt 3 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 25 | 2 | `bounty_draft` | 198/210hp 18atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 3 (HP 198->240) |
| 26 | 3 | `combat` | 240/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 3` — (1,2-2,2) 4C +TURN | +1 EXTRA TURN |
| 27 | 3 | `combat` | 240/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 2` — (1,3-2,3) 3X ~18dmg | Dealt 18 dmg |
| 28 | 3 | `combat` | 240/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 59/77hp · [1]DUST DRIFTER 77/77hp | `move 11` — (6,2-6,3) 3G +3gold | Took 11 dmg |
| 29 | 3 | `combat` | 229/240hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 59/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (1,2-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg |
| 30 | 3 | `combat` | 229/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 29/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 2` — (1,5-2,5) 3S+3C | Dealt 22 dmg |
| 31 | 3 | `combat` | 229/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 7/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 7` — (5,4-5,5) 3X ~18dmg | Dealt 7 dmg; KO'd DUST DRIFTER |
| 32 | 3 | `combat` | 229/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `move 7` — (5,2-5,3) 3S | (5,2-5,3) 3S |
| 33 | 3 | `combat` | 229/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 1` — (2,7-3,7) 3T | Took 11 dmg |
| 34 | 3 | `combat` | 218/240hp 18atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (0,2-0,3) 3T | (0,2-0,3) 3T |
| 35 | 3 | `combat` | 218/240hp 18atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 77/77hp | `move 1` — (3,0-3,1) 3X ~18dmg | Dealt 18 dmg |
| 36 | 3 | `combat` | 218/240hp 18atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 59/77hp | `tmove 1 0` — (0,2-0,3) 3S | (0,2-0,3) 3S |
| 37 | 3 | `combat` | 218/240hp 18atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 59/77hp | `move 3` — (1,4-2,4) 3G+3S FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; Took 41 dmg |
| 38 | 3 | `combat` | 177/240hp 18atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 29/77hp | `move 0` — (0,2-1,2) 3S | Took 11 dmg |
| 39 | 3 | `combat` | 166/240hp 18atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 29/77hp | `move 5` — (4,7-5,7) 3T | (4,7-5,7) 3T |
| 40 | 3 | `combat` | 166/240hp 18atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 29/77hp | `move 0` — (0,5-0,6) 3T | (0,5-0,6) 3T |
| 41 | 3 | `combat` | 166/240hp 18atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 29/77hp | `tmove 1 0` — (2,4-2,5) 3C | (2,4-2,5) 3C |
| 42 | 3 | `combat` | 166/240hp 18atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 29/77hp | `tmove 1 0` — (1,3-1,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 29 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 43 | 3 | `bounty_draft` | 166/240hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 4 (HP 166->261) |
| 44 | 4 | `combat` | 261/270hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `move 4` — (4,3-4,4) 3S+3T | Took 12 dmg |
| 45 | 4 | `combat` | 249/270hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 8` — (4,4-4,5) 3X ~18dmg | Dealt 18 dmg; Took 12 dmg |
| 46 | 4 | `combat` | 237/270hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 80/98hp · [1]DUST DRIFTER 81/81hp | `move 2` — (2,0-3,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg |
| 47 | 4 | `combat` | 237/270hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 50/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,2-1,2) 3D | Took 17 dmg |
| 48 | 4 | `combat` | 220/270hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 50/98hp · [1]DUST DRIFTER 81/81hp | `move 1` — (2,2-2,3) 3S | Took 12 dmg |
| 49 | 4 | `combat` | 208/270hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 50/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (1,5-1,6) 3T | (1,5-1,6) 3T |
| 50 | 4 | `combat` | 208/270hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 50/98hp · [1]DUST DRIFTER 81/81hp | `move 0` — (1,3-1,4) 3S | Took 26 dmg |
| 51 | 4 | `combat` | 182/270hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 50/98hp · [1]DUST DRIFTER 81/81hp | `move 8` — (4,3-4,4) 4C +TURN | +1 EXTRA TURN |
| 52 | 4 | `combat` | 182/270hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 50/98hp · [1]DUST DRIFTER 81/81hp | `move 8` — (4,6-4,7) 3D | (4,6-4,7) 3D |
| 53 | 4 | `combat` | 182/270hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 50/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (1,6-2,6) 3X ~18dmg | Dealt 18 dmg |
| 54 | 4 | `combat` | 182/270hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 32/98hp · [1]DUST DRIFTER 81/81hp | `move 5` — (2,4-3,4) 5G +TURN +5gold | +1 EXTRA TURN |
| 55 | 4 | `combat` | 182/270hp 18atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 32/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (1,4-1,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg |
| 56 | 4 | `combat` | 182/270hp 18atk · [0]SNAP SHOT(T1 2/6) | [0]*CATTLE RUSTLER 2/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 5` — (3,3-3,4) 3D | Took 12 dmg |
| 57 | 4 | `combat` | 170/270hp 18atk · [0]SNAP SHOT(T1 2/6) | [0]*CATTLE RUSTLER 2/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (2,1-3,1) 3X ~18dmg | Dealt 2 dmg; KO'd CATTLE RUSTLER |
| 58 | 4 | `combat` | 170/270hp 18atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 81/81hp | `move 7` — (3,5-4,5) 3G +3gold | Took 11 dmg |
| 59 | 4 | `combat` | 159/270hp 18atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 2` — (2,2-2,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; Took 11 dmg |
| 60 | 4 | `combat` | 148/270hp 18atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 51/81hp | `move 3` — (4,6-4,7) 5S +TURN | +1 EXTRA TURN |
| 61 | 4 | `combat` | 148/270hp 18atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 51/81hp | `move 0` — (0,3-1,3) 3X ~18dmg | Dealt 18 dmg |
| 62 | 4 | `combat` | 148/270hp 18atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 33/81hp | `move 0` — (0,4-1,4) 4T +TURN | +1 EXTRA TURN |
| 63 | 4 | `combat` | 148/270hp 18atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 33/81hp | `tmove 1 1` — (3,4-4,4) 3X ~18dmg | Dealt 18 dmg |
| 64 | 4 | `combat` | 148/270hp 18atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 15/81hp | `move 4` — (3,4-4,4) 3T | (3,4-4,4) 3T |
| 65 | 4 | `combat` | 148/270hp 18atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 15/81hp | `tmove 1 0` — (4,5-5,5) 3G +3gold | Took 16 dmg |
| 66 | 4 | `combat` | 132/270hp 18atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 15/81hp | `move 5` — (4,2-4,3) 3X ~18dmg | Dealt 15 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 67 | 4 | `bounty_draft` | 132/270hp 18atk · [0]SNAP SHOT(T1 5/6) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 5 (HP 132->200) |
| 68 | 5 | `combat` | 200/270hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 5` — (3,3-4,3) 4T +TURN | +1 EXTRA TURN |
| 69 | 5 | `combat` | 200/270hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 2` — [target 1] (1,4-1,5) 3X ~20dmg | Targeted [1] CATTLE RUSTLER; Dealt 20 dmg |
| 70 | 5 | `combat` | 200/270hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 83/103hp | `tmove 1 6` — (6,4-6,5) 3S | (6,4-6,5) 3S |
| 71 | 5 | `combat` | 200/270hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 83/103hp | `tmove 1 7` — (4,1-4,2) 3X ~20dmg | Dealt 20 dmg |
| 72 | 5 | `combat` | 200/270hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 63/103hp | `tmove 1 7` — (4,2-4,3) 4D +TURN | Cast SNAP SHOT; Dealt 38 dmg; +1 EXTRA TURN |
| 73 | 5 | `combat` | 200/270hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 25/103hp | `tmove 1 8` — (4,2-4,3) 4S +TURN | +1 EXTRA TURN |
| 74 | 5 | `combat` | 200/270hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 25/103hp | `tmove 1 8` — (3,2-4,2) 4X ~29dmg +TURN | Dealt 25 dmg; KO'd CATTLE RUSTLER; +1 EXTRA TURN |
| 75 | 5 | `combat` | 200/270hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 9` — (4,4-5,4) 4C +TURN | +1 EXTRA TURN |
| 76 | 5 | `combat` | 200/270hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 141/141hp | `move 6` — (4,6-4,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg |
| 77 | 5 | `combat` | 200/270hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 103/141hp | `move 7` — (5,3-5,4) 3X ~20dmg | Dealt 20 dmg |
| 78 | 5 | `combat` | 200/270hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 83/141hp | `move 1` — (1,4-1,5) 3T | (1,4-1,5) 3T |
| 79 | 5 | `combat` | 200/270hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 83/141hp | `move 5` — (4,2-5,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg |
| 80 | 5 | `combat` | 200/270hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 45/141hp | `move 2` — (1,3-1,4) 3X ~20dmg+3C | Dealt 20 dmg; +1 EXTRA TURN |
| 81 | 5 | `combat` | 200/270hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 25/141hp | `move 1` — (2,2-2,3) 4C +TURN | +1 EXTRA TURN |
| 82 | 5 | `combat` | 200/270hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 25/141hp | `move 6` — (3,1-3,2) 4T +TURN | +1 EXTRA TURN |
| 83 | 5 | `combat` | 200/270hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 25/141hp | `move 2` — (2,2-3,2) 3X ~20dmg | Dealt 20 dmg |
| 84 | 5 | `combat` | 200/270hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 5/141hp | `move 2` — (2,5-3,5) 3T | (2,5-3,5) 3T |
| 85 | 5 | `combat` | 200/270hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 5/141hp | `move 7` — (6,1-6,2) 3D | (6,1-6,2) 3D |
| 86 | 5 | `combat` | 200/270hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 5/141hp | `move 4` — (4,0-5,0) 3T | Took 15 dmg |
| 87 | 5 | `combat` | 185/270hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 5/141hp | `tmove 0 0` — (2,1-2,2) 3S | Took 18 dmg |
| 88 | 5 | `combat` | 167/270hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 5/141hp | `move 4` — (4,3-4,4) 3C | Dealt 5 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 89 | 5 | `power_draft` | 167/270hp 20atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Drafted SPUR JAB (T1 star) | Drafted SPUR JAB (T1 star); Started Lv 6 (HP 167->221) |
| 90 | 6 | `combat` | 221/270hp 20atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 7` — (3,1-3,2) 4X ~29dmg+3G +TURN +3gold | Dealt 29 dmg; +1 EXTRA TURN |
| 91 | 6 | `combat` | 221/270hp 20atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 0/7) | [0]*DUST OUTLAW 84/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 9` — (2,6-2,7) 3S +3star | (2,6-2,7) 3S +3star |
| 92 | 6 | `combat` | 221/270hp 20atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 3/7) | [0]*DUST OUTLAW 84/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 1` — (1,5-1,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg |
| 93 | 6 | `combat` | 221/270hp 20atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [0]*DUST OUTLAW 46/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 4` — (5,6-5,7) 3S +3star | (5,6-5,7) 3S +3star |
| 94 | 6 | `combat` | 221/270hp 20atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 6/7) | [0]*DUST OUTLAW 46/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 7` — (4,4-4,5) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 21 dmg; +1 EXTRA TURN |
| 95 | 6 | `combat` | 221/270hp 20atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 2/7) | [0]*DUST OUTLAW 25/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (0,1-1,1) 3T | Took 14 dmg |
| 96 | 6 | `combat` | 207/270hp 20atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 2/7) | [0]*DUST OUTLAW 25/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 6` — (5,4-6,4) 3T | (5,4-6,4) 3T |
| 97 | 6 | `combat` | 207/270hp 20atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 2/7) | [0]*DUST OUTLAW 25/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 3` — (1,5-2,5) 4C +TURN | +1 EXTRA TURN |
| 98 | 6 | `combat` | 207/270hp 20atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 5/7) | [0]*DUST OUTLAW 25/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `move 4` — (2,4-2,5) 3D+3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 21 dmg; +1 EXTRA TURN |
| 99 | 6 | `combat` | 207/270hp 20atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 1/7) | [0]*DUST OUTLAW 4/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `move 6` — (2,4-2,5) 3T | (2,4-2,5) 3T |
| 100 | 6 | `combat` | 207/270hp 20atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 1/7) | [0]*DUST OUTLAW 4/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `move 1` — (1,5-2,5) 3G +3gold | +1 EXTRA TURN |
| 101 | 6 | `combat` | 207/270hp 20atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 5/7) | [0]*DUST OUTLAW 4/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 4` — (3,1-4,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 4 dmg; KO'd DUST OUTLAW |
| 102 | 6 | `combat` | 207/270hp 20atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 5/7) | [1]*DUST DRIFTER 90/90hp | `move 2` — (2,3-2,4) 3X ~20dmg | Dealt 20 dmg; Took 14 dmg |
| 103 | 6 | `combat` | 193/270hp 20atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 5/7) | [1]*DUST DRIFTER 70/90hp | `move 3` — (2,6-3,6) 3T | (2,6-3,6) 3T |
| 104 | 6 | `combat` | 193/270hp 20atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 5/7) | [1]*DUST DRIFTER 70/90hp | `move 1` — (0,3-1,3) 3S+3T FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 21 dmg; +1 EXTRA TURN |
| 105 | 6 | `combat` | 193/270hp 20atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 1/7) | [1]*DUST DRIFTER 49/90hp | `move 0` — (0,3-1,3) 3X ~20dmg | Dealt 20 dmg |
| 106 | 6 | `combat` | 193/270hp 20atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 1/7) | [1]*DUST DRIFTER 29/90hp | `tmove 1 0` — (0,4-1,4) 3X ~20dmg | Dealt 20 dmg |
| 107 | 6 | `combat` | 193/270hp 20atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 1/7) | [1]*DUST DRIFTER 9/90hp | `tmove 1 4` — (4,6-4,7) 3X ~20dmg | Dealt 9 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 108 | 6 | `bounty_draft` | 193/270hp 20atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 1/7) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 7 (HP 193->298) |
| 109 | 7 | `combat` | 298/300hp 20atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 0` — (1,1-2,1) 4S +TURN +4star | +1 EXTRA TURN |
| 110 | 7 | `combat` | 298/300hp 20atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 4/7) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 4` — (3,2-3,3) 3X ~20dmg | Cast SNAP SHOT; Dealt 58 dmg; +1 EXTRA TURN |
| 111 | 7 | `combat` | 298/300hp 20atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 4/7) | [0]*RATTLER BANDIT 70/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 6` — (2,2-2,3) 5D +TURN | +1 EXTRA TURN |
| 112 | 7 | `combat` | 298/300hp 20atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 4/7) | [0]*RATTLER BANDIT 70/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 0` — (0,2-0,3) 3X ~20dmg | Dealt 20 dmg |
| 113 | 7 | `combat` | 298/300hp 20atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 4/7) | [0]*RATTLER BANDIT 50/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 8` — (3,6-3,7) 3X ~20dmg | Dealt 20 dmg |
| 114 | 7 | `combat` | 298/300hp 20atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 4/7) | [0]*RATTLER BANDIT 30/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 7` — (3,4-3,5) 3T | Took 41 dmg |
| 115 | 7 | `combat` | 257/300hp 20atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 4/7) | [0]*RATTLER BANDIT 30/128hp (7/8) · [1]DUST OUTLAW 118/118hp (6/9) | `tmove 0 2` — (2,4-2,5) 3T | Took 15 dmg |
| 116 | 7 | `combat` | 242/300hp 20atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 4/7) | [0]*RATTLER BANDIT 30/128hp (7/8) · [1]DUST OUTLAW 118/118hp (6/9) | `tmove 0 4` — (2,3-3,3) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 21 dmg; +1 EXTRA TURN |
| 117 | 7 | `combat` | 242/300hp 20atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*RATTLER BANDIT 9/128hp (7/8) · [1]DUST OUTLAW 118/118hp (6/9) | `move 2` — (2,2-2,3) 4C +TURN | +1 EXTRA TURN |
| 118 | 7 | `combat` | 242/300hp 20atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*RATTLER BANDIT 9/128hp (7/8) · [1]DUST OUTLAW 118/118hp (6/9) | `move 1` — (1,2-1,3) 3X ~20dmg | Dealt 9 dmg; KO'd RATTLER BANDIT; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 35 dmg |
| 119 | 7 | `combat` | 207/300hp 20atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [1]*DUST OUTLAW 118/118hp (0/9) | `move 1` — (1,2-1,3) 4D +TURN | +1 EXTRA TURN |
| 120 | 7 | `combat` | 207/300hp 20atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [1]*DUST OUTLAW 118/118hp (0/9) | `move 0` — (1,3-1,4) 3X ~20dmg | Dealt 20 dmg |
| 121 | 7 | `combat` | 207/300hp 20atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [1]*DUST OUTLAW 98/118hp (3/9) | `tmove 1 7` — (3,7-4,7) 3S +3star | +1 EXTRA TURN |
| 122 | 7 | `combat` | 207/300hp 20atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 6/7) | [1]*DUST OUTLAW 98/118hp (3/9) | `tmove 1 9` — (2,4-2,5) 5S +TURN FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 21 dmg; +1 EXTRA TURN |
| 123 | 7 | `combat` | 207/300hp 20atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 4/7) | [1]*DUST OUTLAW 77/118hp (3/9) | `move 3` — (0,6-1,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 47 dmg |
| 124 | 7 | `combat` | 160/300hp 20atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 4/7) | [1]*DUST OUTLAW 39/118hp (0/9) | `move 0` — (0,5-1,5) 3X ~20dmg | Cast SPUR JAB; Dealt 39 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 125 | 7 | `bounty_draft` | 160/300hp 20atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | (wave cleared) | `pick 2` — Picked bounty QUICK HOLSTER | Picked bounty QUICK HOLSTER; Started Lv 8 (HP 160->160) |
| 126 | 8 | `combat` | 160/300hp 20atk · [0]SNAP SHOT(T1 0/5), [1]SPUR JAB(T1 0/6) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 1` — (1,3-2,3) 3C | Took 17 dmg |
| 127 | 8 | `combat` | 143/300hp 20atk · [0]SNAP SHOT(T1 0/5), [1]SPUR JAB(T1 0/6) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 2` — (0,2-1,2) 5D +TURN | +1 EXTRA TURN |
| 128 | 8 | `combat` | 143/300hp 20atk · [0]SNAP SHOT(T1 0/5), [1]SPUR JAB(T1 0/6) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 1` — (0,3-0,4) 3G+3S +3gold +3star | (0,3-0,4) 3G+3S +3gold +3star |
| 129 | 8 | `combat` | 143/300hp 20atk · [0]SNAP SHOT(T1 3/5), [1]SPUR JAB(T1 3/6) | [0]*DYNAMITE KID 140/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 4` — (4,1-4,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 62 dmg |
| 130 | 8 | `combat` | 143/300hp 20atk · [0]SNAP SHOT(T1 1/5), [1]SPUR JAB(T1 3/6) | [0]*DYNAMITE KID 78/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `move 0` — (0,7-1,7) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 21 dmg; +1 EXTRA TURN |
| 131 | 8 | `combat` | 143/300hp 20atk · [0]SNAP SHOT(T1 1/5), [1]SPUR JAB(T1 0/6) | [0]*DYNAMITE KID 57/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 5` — (3,5-4,5) 3X ~20dmg+3S +3star | Dealt 20 dmg; Took 17 dmg |
| 132 | 8 | `combat` | 126/300hp 20atk · [0]SNAP SHOT(T1 1/5), [1]SPUR JAB(T1 3/6) | [0]*DYNAMITE KID 37/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 0` — (1,0-1,1) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 21 dmg; +1 EXTRA TURN |
| 133 | 8 | `combat` | 126/300hp 20atk · [0]SNAP SHOT(T1 1/5), [1]SPUR JAB(T1 0/6) | [0]*DYNAMITE KID 16/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `move 0` — (2,3-3,3) 3S +3star | Took 17 dmg |
| 134 | 8 | `combat` | 109/300hp 20atk · [0]SNAP SHOT(T1 1/5), [1]SPUR JAB(T1 3/6) | [0]*DYNAMITE KID 16/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 1` — (2,1-2,2) 3T | Took 17 dmg |
| 135 | 8 | `combat` | 92/300hp 20atk · [0]SNAP SHOT(T1 1/5), [1]SPUR JAB(T1 3/6) | [0]*DYNAMITE KID 16/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 0` — (0,3-0,4) 3X ~20dmg | Cast SPUR JAB; Dealt 37 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 136 | 8 | `combat` | 92/300hp 20atk · [0]SNAP SHOT(T1 4/5), [1]SPUR JAB(T1 0/6) | [1]*DUST OUTLAW 103/124hp (6/9) | `move 9` — (2,2-2,3) 4C +TURN | +1 EXTRA TURN |
| 137 | 8 | `combat` | 92/300hp 20atk · [0]SNAP SHOT(T1 4/5), [1]SPUR JAB(T1 0/6) | [1]*DUST OUTLAW 103/124hp (6/9) | `move 0` — (1,1-2,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg |
| 138 | 8 | `combat` | 92/300hp 20atk · [0]SNAP SHOT(T1 2/5), [1]SPUR JAB(T1 0/6) | [1]*DUST OUTLAW 65/124hp (6/9) | `tmove 1 4` — (3,2-4,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 139 | 8 | `combat` | 72/300hp 20atk · [0]SNAP SHOT(T1 0/5), [1]SPUR JAB(T1 3/6) | [1]*DUST OUTLAW 27/124hp (0/9) | `move 0` — (0,0-1,0) 3T | Took 22 dmg |
| 140 | 8 | `combat` | 50/300hp 20atk · [0]SNAP SHOT(T1 0/5), [1]SPUR JAB(T1 3/6) | [1]*DUST OUTLAW 27/124hp (0/9) | `move 5` — (2,4-3,4) 3T | (2,4-3,4) 3T |
| 141 | 8 | `combat` | 50/300hp 20atk · [0]SNAP SHOT(T1 3/5), [1]SPUR JAB(T1 3/6) | [1]*DUST OUTLAW 27/124hp (3/9) | `move 0` — (1,3-2,3) 3C | Took 16 dmg |
| 142 | 8 | `combat` | 34/300hp 20atk · [0]SNAP SHOT(T1 3/5), [1]SPUR JAB(T1 3/6) | [1]*DUST OUTLAW 27/124hp (8/9) | `move 4` — (2,2-2,3) 5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 27 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 143 | 8 | `bounty_draft` | 34/300hp 20atk · [0]SNAP SHOT(T1 3/5), [1]SPUR JAB(T1 3/6) | (wave cleared) | `pick 1` — Picked bounty QUICK HOLSTER | Picked bounty QUICK HOLSTER; Started Lv 9 (HP 34->34) |
| 144 | 9 | `combat` | 34/300hp 20atk · [0]SNAP SHOT(T1 0/5), [1]SPUR JAB(T1 0/5) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 3` — (2,6-2,7) 4D +TURN | +1 EXTRA TURN |
| 145 | 9 | `combat` | 34/300hp 20atk · [0]SNAP SHOT(T1 0/5), [1]SPUR JAB(T1 0/5) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 5` — (4,1-5,1) 3S +3star | Dealt 24 dmg |
| 146 | 9 | `combat` | 34/300hp 20atk · [0]SNAP SHOT(T1 0/5), [1]SPUR JAB(T1 3/5) | [0]*DYNAMITE KID 122/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 4` — (2,6-3,6) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 21 dmg; +1 EXTRA TURN |
| 147 | 9 | `combat` | 34/300hp 20atk · [0]SNAP SHOT(T1 0/5), [1]SPUR JAB(T1 1/5) | [0]*DYNAMITE KID 101/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 2` — (0,3-0,4) 3T | +1 EXTRA TURN |
| 148 | 9 | `combat` | 34/300hp 20atk · [0]SNAP SHOT(T1 3/5), [1]SPUR JAB(T1 1/5) | [0]*DYNAMITE KID 101/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 1` — (0,4-1,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg |
| 149 | 9 | `combat` | 34/300hp 20atk · [0]SNAP SHOT(T1 1/5), [1]SPUR JAB(T1 1/5) | [0]*DYNAMITE KID 63/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 0` — (0,2-1,2) 3D | (0,2-1,2) 3D |
| 150 | 9 | `combat` | 34/300hp 20atk · [0]SNAP SHOT(T1 1/5), [1]SPUR JAB(T1 1/5) | [0]*DYNAMITE KID 63/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `move 1` — (1,4-1,5) 3C | (1,4-1,5) 3C |
| 151 | 9 | `combat` | 34/300hp 20atk · [0]SNAP SHOT(T1 1/5), [1]SPUR JAB(T1 1/5) | [0]*DYNAMITE KID 63/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 2` — (1,4-2,4) 5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 62 dmg; +1 EXTRA TURN |
| 152 | 9 | `combat` | 34/300hp 20atk · [0]SNAP SHOT(T1 1/5), [1]SPUR JAB(T1 4/5) | [0]*DYNAMITE KID 1/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 6` — (6,3-6,4) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 1 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 153 | 9 | `combat` | 34/300hp 20atk · [0]SNAP SHOT(T1 1/5), [1]SPUR JAB(T1 2/5) | [1]*RATTLER BANDIT 140/140hp (6/8) | `move 2` — (3,4-3,5) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 21 dmg; +1 EXTRA TURN |
| 154 | 9 | `combat` | 34/300hp 20atk · [0]SNAP SHOT(T1 1/5), [1]SPUR JAB(T1 0/5) | [1]*RATTLER BANDIT 119/140hp (6/8) | `move 11` — (5,4-6,4) 5D +TURN | Dealt 24 dmg; +1 EXTRA TURN |
| 155 | 9 | `combat` | 34/300hp 20atk · [0]SNAP SHOT(T1 1/5), [1]SPUR JAB(T1 0/5) | [1]*RATTLER BANDIT 95/140hp (6/8) | `move 1` — (0,4-1,4) 4C +TURN | +1 EXTRA TURN |
| 156 | 9 | `combat` | 34/300hp 20atk · [0]SNAP SHOT(T1 1/5), [1]SPUR JAB(T1 4/5) | [1]*RATTLER BANDIT 95/140hp (6/8) | `move 1` — (1,3-1,4) 4D +TURN | +1 EXTRA TURN |
| 157 | 9 | `combat` | 34/300hp 20atk · [0]SNAP SHOT(T1 1/5), [1]SPUR JAB(T1 4/5) | [1]*RATTLER BANDIT 95/140hp (6/8) | `move 0` — (0,2-1,2) 3G+4T +TURN +3gold | Dealt 24 dmg; +1 EXTRA TURN |
| 158 | 9 | `combat` | 34/300hp 20atk · [0]SNAP SHOT(T1 4/5), [1]SPUR JAB(T1 4/5) | [1]*RATTLER BANDIT 71/140hp (6/8) | `move 1` — (0,2-1,2) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 45 dmg; +1 EXTRA TURN |
| 159 | 9 | `combat` | 34/300hp 20atk · [0]SNAP SHOT(T1 4/5), [1]SPUR JAB(T1 2/5) | [1]*RATTLER BANDIT 26/140hp (6/8) | `tmove 1 1` — (4,3-4,4) 3X ~20dmg | Dealt 20 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 160 | 9 | `combat` | 16/300hp 20atk · [0]SNAP SHOT(T1 4/5), [1]SPUR JAB(T1 2/5) | [1]*RATTLER BANDIT 6/140hp (0/8) | `tmove 1 0` — (3,2-3,3) 3T | Cast SNAP SHOT; Dealt 6 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 161 | 9 | `bounty_draft` | 16/300hp 20atk · [0]SNAP SHOT(T1 2/5), [1]SPUR JAB(T1 2/5) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 10 (HP 16->131) |
| 162 | 10 | `combat` | 131/330hp 20atk · [0]SNAP SHOT(T1 0/5), [1]SPUR JAB(T1 0/5) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 7` — (3,5-3,6) 5C +TURN | +1 EXTRA TURN |
| 163 | 10 | `combat` | 131/330hp 20atk · [0]SNAP SHOT(T1 0/5), [1]SPUR JAB(T1 0/5) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 10` — (4,6-5,6) 3X ~20dmg | Dealt 20 dmg; Took 18 dmg |
| 164 | 10 | `combat` | 113/330hp 20atk · [0]SNAP SHOT(T1 0/5), [1]SPUR JAB(T1 3/5) | [0]*CANYON BRUTE 199/219hp (7/10) · [1]RATTLER BANDIT 146/146hp (3/8) | `tmove 0 0` — (3,4-3,5) 3D | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 28 dmg |
| 165 | 10 | `combat` | 85/330hp 20atk · [0]SNAP SHOT(T1 0/5), [1]SPUR JAB(T1 1/5) | [0]*CANYON BRUTE 199/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (6/8) | `move 7` — (3,6-3,7) 3G +3gold | (3,6-3,7) 3G +3gold |
| 166 | 10 | `combat` | 85/330hp 20atk · [0]SNAP SHOT(T1 3/5), [1]SPUR JAB(T1 1/5) | [0]*CANYON BRUTE 199/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (6/8) | `tmove 0 1` — (2,3-2,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 36 dmg |
| 167 | 10 | `combat` | 49/330hp 20atk · [0]SNAP SHOT(T1 1/5), [1]SPUR JAB(T1 1/5) | [0]*CANYON BRUTE 161/219hp (3/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 0 6` — (3,6-3,7) 3X ~20dmg | Dealt 20 dmg; Took 18 dmg |
| 168 | 10 | `combat` | 31/330hp 20atk · [0]SNAP SHOT(T1 1/5), [1]SPUR JAB(T1 1/5) | [0]*CANYON BRUTE 141/219hp (3/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 0` — (1,1-1,2) 3T | Took 31 dmg; Defeated on Lv 10 |

<details>
<summary>Board States & Raw JSON Replies by Turn (168 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":6} -> move 6 | tok=897p(0c)+5o 466ms
  r0:DDXTCSCG r1:DGTXXCSD r2:SCTGCDDG r3:CDXDTTCC r4:XCSXTXGX r5:CCSXSCGD r6:DTCTSSXX
#002 Lv01 T02 [combat] reply={"m":0} -> move 0 | tok=851p(384c)+5o 487ms
  r0:DGXTCSCG r1:DGTXXCSD r2:SSTGCDDG r3:DTXDTTCC r4:XDSXTXGX r5:CGSXSCGD r6:DTCTSSXX
#003 Lv01 T03 [combat] reply={"m":1} -> move 1 | tok=829p(384c)+5o 506ms
  r0:DGCDCSCG r1:DGSDXCSD r2:SSCSCDDG r3:DTDXTTCC r4:XDSXTXGX r5:CGSGSCGD r6:DTCTSSXX
#004 Lv01 T04 [combat] reply={"m":0} -> move 0 | tok=814p(384c)+5o 474ms
  r0:SXDTCSCG r1:GGCDXCSD r2:CGCDCDDG r3:STDXTTCC r4:XDSXTXGX r5:CGSGSCGD r6:DTCTSSXX
#005 Lv01 T05 [combat] reply={"m":0} -> move 0 | tok=801p(384c)+5o 514ms
  r0:SXDGXTDT r1:GGTTSSCG r2:CGCTXCSD r3:STDCTDDG r4:XDSDCXGX r5:CGSGSCGD r6:DTCTSSXX
#006 Lv01 T06 [combat] reply={"m":1} -> move 1 | tok=862p(384c)+5o 517ms
  r0:SXDGTSCT r1:GGTTCTDG r2:CGCTGCCD r3:STDCTDDG r4:XDSDCXGX r5:CGSGSCGD r6:DTCTSSXX
#007 Lv01 T07 [combat] reply={"m":1} -> move 1 | tok=853p(384c)+5o 476ms
  r0:SXDGSSCT r1:GGDGCSDG r2:CGCTGCCD r3:STDCTDDG r4:XDSDCXGX r5:CGSGSCGD r6:DTCTSSXX
#008 Lv01 T08 [combat] reply={"m":4} -> move 4 | tok=846p(384c)+5o 595ms
  r0:SXDGSTXT r1:GGDGSCSG r2:CGCTGSXD r3:STDCTDTD r4:XDSDCXCX r5:CGSGSCDD r6:DTCTSSXX
#009 Lv01 T09 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=833p(384c)+9o 448ms
  r0:SXDGXTXT r1:GGDGSCSX r2:CGCSDGXS r3:STDCSDTT r4:XDSDCXCG r5:CGSGSCDX r6:DTCTSSXX
#010 Lv01 T10 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=855p(384c)+9o 446ms
  r0:SXDGXGXT r1:GGDGTTSS r2:CGCSDCGS r3:STDCCGST r4:XDSDXDTG r5:CGSGSXDX r6:DTCTDSXX
#011 Lv01 T11 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=846p(384c)+9o 516ms
  r0:SXSSTGCG r1:GGTGXSXT r2:CGDGTGSS r3:STCSDTGS r4:XDSDXGST r5:CGSGSDTG r6:DTCTDSDX
#012 Lv01 T12 [combat] reply={"m":0} -> move 0 | tok=862p(384c)+5o 473ms
  r0:SXSSTGTG r1:GGTGXSTT r2:CGDGTGGS r3:STCSDTTC r4:XDSDXGXT r5:CGSGSDTG r6:DTCTDSDX
#013 Lv01 T13 [combat] reply={"m":0} -> move 0 | tok=839p(384c)+5o 493ms
  r0:XSDXCGTG r1:GGSXXSTT r2:CGDSTGGS r3:STCSDTTC r4:XDSDXGXT r5:CGSGSDTG r6:DTCTDSDX
#014 Lv01 T14 [combat] reply={"m":7} -> move 7 | tok=873p(384c)+5o 512ms
  r0:XSDTCGTG r1:GGXDXSTT r2:CGDCTGGS r3:STCGDTTC r4:XDSSDGXT r5:CGSGSDTG r6:DTCTDSDX
#015 Lv01 T14 [bounty_draft] reply={"p":1} -> pick 1 | tok=697p(384c)+5o 495ms
#016 Lv02 T01 [combat] reply={"m":1} -> move 1 | tok=946p(384c)+5o 673ms
  r0:DSXGSSCT r1:XCSCGSTD r2:XDGGTXXD r3:GGTGSCCS r4:GCCTXTTG r5:STTXGDCT r6:GCGDGCTC
#017 Lv02 T02 [combat] reply={"m":1} -> move 1 | tok=880p(384c)+5o 498ms
  r0:DSXGSSCT r1:XCSCCSTD r2:XDGDTXXD r3:GGTXSCCS r4:GCCTXTTG r5:STTXGDCT r6:GCGDGCTC
#018 Lv02 T03 [combat] reply={"m":2} -> move 2 | tok=863p(384c)+5o 521ms
  r0:GDGXDCST r1:DSTXSSCD r2:XSXGCSTD r3:XCSCTXXS r4:GDTGSCCG r5:STTDGDCT r6:GCGDGCTC
#019 Lv02 T04 [combat] reply={"m":2} -> move 2 | tok=798p(384c)+5o 480ms
  r0:GDGSDXST r1:DSTCDCTD r2:XSGXCSDD r3:XCSCTXSS r4:GDTGSCCG r5:STTDGDTT r6:GCGDGCXT
#020 Lv02 T05 [combat] reply={"m":2} -> move 2 | tok=804p(384c)+5o 500ms
  r0:GDGGXGSC r1:DSTSDTST r2:XSGXDXTD r3:XCSCTXDD r4:GDTGSCCG r5:STTDGDTT r6:GCGDGCXT
#021 Lv02 T06 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=794p(384c)+9o 496ms
  r0:GDGGXGTT r1:DCTSDGSC r2:XXGXDXSD r3:XDCCTXDD r4:GDTGSCCG r5:STTDGDTT r6:GCGDGCXT
#022 Lv02 T07 [combat] reply={"m":0} -> move 0 | tok=810p(384c)+5o 510ms
  r0:XGXGXGTT r1:GXDSDGSC r2:CSGGDXSD r3:XDSCTXDD r4:GSGGSCCG r5:STCDGDTT r6:GCGDGCXT
#023 Lv02 T08 [combat] reply={"m":2} -> move 2 | tok=883p(384c)+5o 469ms
  r0:TDSDDGTT r1:GGDGXGSC r2:CSDSDXSD r3:XDGGDXDD r4:GSSCTCCG r5:STCDSDTT r6:GCGDGCXT
#024 Lv02 T09 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=821p(384c)+9o 508ms
  r0:TTXDCGTT r1:GGSGXGSC r2:CSDSDXSD r3:XDGGDXDD r4:GSSCTCCG r5:STCDSDTT r6:GCGDGCXT
#025 Lv02 T09 [bounty_draft] reply={"p":0} -> pick 0 | tok=706p(384c)+5o 480ms
#026 Lv03 T01 [combat] reply={"m":3} -> move 3 | tok=1006p(384c)+5o 449ms
  r0:SCTXCSSG r1:DCTCCGTC r2:CXCSSCCD r3:DTCXDSTC r4:XDDXCSCX r5:XDGTXTGD r6:TTSGDCGS
#027 Lv03 T02 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=960p(384c)+9o 576ms
  r0:SSGSXSSG r1:DCTXCGTC r2:CXTSSCCD r3:DTCXDSTC r4:XDDXCSCX r5:XDGTXTGD r6:TTSGDCGS
#028 Lv03 T03 [combat] reply={"m":11} -> move 11 | tok=923p(384c)+5o 491ms
  r0:SSGDXSSG r1:DCTCCGTC r2:CXTXSCCD r3:DTCCDSTC r4:XDGTCSCX r5:XDGTXTGD r6:TTSGDCGS
#029 Lv03 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=850p(384c)+9o 483ms
  r0:XTTDGSSG r1:DCGDGGTC r2:CXSSXCCD r3:DGXCDSTC r4:XDDTCSCX r5:XDSTXTGD r6:TTCSDCGS
#030 Lv03 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=817p(384c)+9o 509ms
  r0:XTTCSXSG r1:DCDDGSCC r2:CXSSXCXD r3:DGXCDSST r4:XDDTCSTX r5:XDSTXTGD r6:TTCSDCGS
#031 Lv03 T06 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=861p(384c)+9o 475ms
  r0:XTTCCTGG r1:DCDCCTTG r2:CXSDSCSD r3:DGXSGXST r4:XDDTDXTX r5:XDSTXTGD r6:TTCSDCGS
#032 Lv03 T07 [combat] reply={"m":7} -> move 7 | tok=853p(384c)+5o 502ms
  r0:XTTDTDCG r1:DDTGGXGG r2:CXSCCTTD r3:DGXDSXST r4:XDDSGTSX r5:XDSTDCGD r6:TTCSDCGS
#033 Lv03 T08 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=791p(384c)+9o 496ms
  r0:XCTCTDCG r1:DGTXGXGG r2:CXSCCTTD r3:GTXDSXST r4:XDDGGTSX r5:XXTCDCGD r6:TTCDDCGS
#034 Lv03 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=773p(384c)+9o 498ms
  r0:XCTCTTSX r1:DGTXGSCG r2:CXSCCXGT r3:GTXDSDSD r4:XDDGGTSX r5:XXTCDCGD r6:TTCDDCGS
#035 Lv03 T10 [combat] reply={"m":1} -> move 1 | tok=887p(384c)+5o 495ms
  r0:XTCSTCSX r1:DCCTGSCG r2:CGTXCXGT r3:GXSCSDSD r4:XTXGGTSX r5:XXTCDCGD r6:TTCDDCGS
#036 Lv03 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=773p(384c)+9o 488ms
  r0:SSCSTCSX r1:SCCTGSCG r2:DSTXCXGT r3:XTSCSDSD r4:DCXGGTSX r5:CGXCDCGD r6:TGCDDCGS
#037 Lv03 T12 [combat] reply={"m":3} -> move 3 | tok=930p(384c)+5o 399ms
  r0:CSDXDDGX r1:SDSGGSSD r2:TCDXSGGT r3:GDGDCSCT r4:CCGXCTGG r5:DDTSTXCT r6:DTGXSSCX
#038 Lv03 T13 [combat] reply={"m":0} -> move 0 | tok=862p(384c)+5o 503ms
  r0:CXSGSXTX r1:SSCGSCDD r2:TCXXTCGT r3:GDSXCSCT r4:CCGDCSGG r5:DDTDDTCT r6:DTGGTXCX
#039 Lv03 T14 [combat] reply={"m":5} -> move 5 | tok=848p(384c)+5o 513ms
  r0:SXTCSXTX r1:SGSGSCDD r2:TXTGTCGT r3:GDSXCSCT r4:CCGDCSGG r5:DDTDDTCT r6:DTGGTXCX
#040 Lv03 T15 [combat] reply={"m":0} -> move 0 | tok=832p(384c)+5o 478ms
  r0:SXTCSGTS r1:SGSGSTDT r2:TXTGTTGT r3:GDSXCXSX r4:CCGDCSGD r5:DDTDDTCG r6:DTGGTXCX
#041 Lv03 T16 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=787p(384c)+9o 489ms
  r0:SXTCSDSC r1:SGSGSXGS r2:TXTGTCDT r3:GDSXCCGT r4:CCGDCSXX r5:DDTDDTCD r6:DTGGTXCX
#042 Lv03 T17 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=779p(384c)+9o 494ms
  r0:SXGCDDSC r1:SGTCGXGS r2:TXSGTTDT r3:GDTGXCGT r4:CCSXSSXX r5:DTGDSTCD r6:DTGGTXCX
#043 Lv03 T17 [bounty_draft] reply={"p":0} -> pick 0 | tok=705p(384c)+5o 435ms
#044 Lv04 T01 [combat] reply={"m":4} -> move 4 | tok=889p(384c)+5o 458ms
  r0:XTDCGDST r1:XXGXTTSX r2:GSDCXDGD r3:GGXCTXCT r4:TCGSTSSD r5:XCCTXCTS r6:SGGTGTDS
#045 Lv04 T02 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=959p(384c)+9o 505ms
  r0:XCXCCGTT r1:XTDSGXSX r2:GXGXGDSD r3:GSDGXDGT r4:TGXCTXCD r5:XCGXXCTS r6:SGGCGTDS
#046 Lv04 T03 [combat] reply={"m":2} -> move 2 | tok=933p(384c)+5o 518ms
  r0:XCXCCGTT r1:STDSDXSX r2:DGGXDDSD r3:GSDGCDGT r4:TGXCGTCD r5:XCGXDCTS r6:SGGCCTDS
#047 Lv04 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=820p(384c)+9o 474ms
  r0:TDDCXGCT r1:XCXSCGTX r2:STDXDXSS r3:DSDGCDGT r4:TGXCGTCD r5:XCGXDCTS r6:SGGCCTDS
#048 Lv04 T05 [combat] reply={"m":1} -> move 1 | tok=877p(384c)+5o 506ms
  r0:TXSTTDCT r1:XDSDGGTX r2:STXSXGSS r3:DSXSDXGT r4:TGDGCDCD r5:XCGCGTTS r6:SGGXDTDS
#049 Lv04 T06 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=950p(384c)+9o 495ms
  r0:TXDSGDCT r1:XDDTTGTX r2:STGDGGSS r3:DSTSDXGT r4:TGDGCDCD r5:XCGCGTTS r6:SGGXDTDS
#050 Lv04 T07 [combat] reply={"m":0} -> move 0 | tok=859p(384c)+5o 494ms
  r0:TXGCXTCT r1:XDGTSXGX r2:STDSGDSS r3:DSTSDXGT r4:TGDGCDCD r5:XCGCGTTS r6:SGGXDTDS
#051 Lv04 T08 [combat] reply={"m":8} -> move 8 | tok=898p(384c)+5o 486ms
  r0:TCXTGGXT r1:TSCSCTGX r2:XCGCSTSS r3:SXGCGXGT r4:TSTDCDCD r5:XCGCGTTS r6:SGDXDTDS
#052 Lv04 T09 [combat] reply={"m":8} -> move 8 | tok=889p(384c)+5o 510ms
  r0:TCXTGGXT r1:TSCSCTGX r2:XCGGSTSS r3:SXGSGXGT r4:TSTTDDCD r5:XCGSGTTS r6:SGDXDTDS
#053 Lv04 T10 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=898p(384c)+9o 497ms
  r0:TCXTSCTT r1:TSCSGXTX r2:XCGGCTXS r3:SXGSSTST r4:TSTTGXGC r5:XCGSGTTS r6:SGDXDTDS
#054 Lv04 T11 [combat] reply={"m":5} -> move 5 | tok=930p(384c)+5o 483ms
  r0:TCXDGCGD r1:TSCTSGCT r2:XCGSGCXS r3:SXGGCTST r4:TSTTGXGC r5:XCGSGTTS r6:SGDXDTDS
#055 Lv04 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=823p(384c)+9o 392ms
  r0:TCXTTCGD r1:TSXDSGCT r2:XCCTGCXS r3:SXGSGTST r4:TSTTSXGC r5:XCGSCTTS r6:SGDXDTDS
#056 Lv04 T13 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=844p(384c)+9o 520ms
  r0:TCXSDCGD r1:TSXXCSCT r2:XCCDTCXS r3:SXGTDTST r4:TSTDGXGC r5:XCGSCTTS r6:SGDXDTDS
#057 Lv04 T14 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=819p(384c)+9o 482ms
  r0:TCTTSXGD r1:TSSGDCST r2:XCXCTGXS r3:SXGSTTST r4:TSTXGXGC r5:XCGSCTTS r6:SGDXDTDS
#058 Lv04 T15 [combat] reply={"m":7} -> move 7 | tok=881p(384c)+5o 401ms
  r0:CTXTDGTD r1:TCTGSXGT r2:TSSCDCSS r3:SCGSTGXS r4:TSTXGXGC r5:XCGSCTTS r6:SGDXDTDS
#059 Lv04 T16 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=901p(384c)+9o 516ms
  r0:SDXTXSCD r1:CDGSCGTT r2:TCCGDXGS r3:SCGCDCSS r4:TSTXTXXC r5:XCGSCTTS r6:SGDXDTDS
#060 Lv04 T17 [combat] reply={"m":3} -> move 3 | tok=824p(384c)+5o 464ms
  r0:SGTXGTCD r1:CDXTXSCT r2:TDGSCGTS r3:SCXCDXGS r4:TSTTDCSC r5:XCGSCTTS r6:SGDXDTDS
#061 Lv04 T18 [combat] reply={"m":0} -> move 0 | tok=843p(384c)+5o 526ms
  r0:SGTXGTCX r1:CDXTXSCT r2:TDGSCGTG r3:SCXCDXGS r4:TSTTDCCX r5:XCGSCTTD r6:SGDXDTDT
#062 Lv04 T19 [combat] reply={"m":0} -> move 0 | tok=861p(384c)+5o 479ms
  r0:SGXGTDDX r1:CDTTXTST r2:TDGSXSXG r3:SCXCCGTS r4:TSTTXXGX r5:XCGSGTTD r6:SGDXCTDT
#063 Lv04 T20 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=831p(384c)+9o 502ms
  r0:SGSCTGDX r1:CDXGXDST r2:TDGSXSXG r3:SCXCCGTS r4:TSTTXXGX r5:XCGSGTTD r6:SGDXCTDT
#064 Lv04 T21 [combat] reply={"m":4} -> move 4 | tok=837p(384c)+5o 510ms
  r0:SGSGCTCG r1:CDXCTSDX r2:TDGSCDST r3:SCXCTSXG r4:TSTTCGTS r5:XCGSGXGX r6:SGDXCTDD
#065 Lv04 T22 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=748p(384c)+9o 494ms
  r0:SGXDSSGG r1:CDSGCTCX r2:TDXTXSDT r3:SCGSCDXG r4:TSXCXGTS r5:XCGSGXGX r6:SGDXCTDD
#066 Lv04 T23 [combat] reply={"m":5} -> move 5 | tok=870p(384c)+5o 476ms
  r0:SGXTDCTC r1:CDSDDSSG r2:TDXGTDGX r3:SCGTXSCT r4:TSXSTTDG r5:XCGXCDTS r6:SGDXSTDD
#067 Lv04 T23 [bounty_draft] reply={"p":0} -> pick 0 | tok=703p(384c)+5o 500ms
#068 Lv05 T01 [combat] reply={"m":5} -> move 5 | tok=911p(384c)+5o 512ms
  r0:GCXXTXDC r1:DTCGSTCD r2:DXSXXDSD r3:GGTGTTGC r4:DXTTXCDG r5:XGDSGCDG r6:GDCCSDSS
#069 Lv05 T02 [combat] reply={"m":2,"t":1} -> tmove 1 2 | tok=875p(384c)+9o 532ms
  r0:GCDDGGDC r1:DTXXTXCD r2:DXCGSTSD r3:GGSXXDGC r4:DXTGXCDG r5:XGDSGCDG r6:GDCCSDSS
#070 Lv05 T03 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=851p(384c)+9o 457ms
  r0:GCDCCGGC r1:DTDDGTTD r2:DXCGSTGD r3:GGSXXGDC r4:DXTGXCCG r5:XGDSGCSG r6:GDCCSDSS
#071 Lv05 T04 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=918p(384c)+9o 501ms
  r0:GCDXSSCX r1:DTDCXSDC r2:DXCDCDTD r3:GGSGSTGD r4:DXTXXTDC r5:XGDSXCCG r6:GDCCDCSG
#072 Lv05 T05 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=957p(384c)+9o 831ms
  r0:GCGXTSCX r1:DTGSGSDC r2:DXDXSDTD r3:GGDCXTGD r4:DTCDCTDC r5:XGDGXCCG r6:GDCCDCSG
#073 Lv05 T06 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=1002p(384c)+9o 560ms
  r0:GTDDTSCX r1:DCDCGSDC r2:DTTSSDTD r3:GXGSXTGD r4:DGSXCTDC r5:XTGSXCCG r6:GDCXDCSG
#074 Lv05 T07 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=991p(384c)+9o 488ms
  r0:GTDXTSCX r1:DCDSGSDC r2:DTTGSDTD r3:GXGXXTGD r4:DGXDCTDC r5:XTGCXCCG r6:GDCXDCSG
#075 Lv05 T08 [combat] reply={"m":9} -> move 9 | tok=942p(384c)+5o 496ms
  r0:GXCDDSCX r1:DTDXTSDC r2:DCDSGDTD r3:GTTGSTGD r4:DGGDCTDC r5:XTGCXCCG r6:GDCXDCSG
#076 Lv05 T09 [combat] reply={"m":6} -> move 6 | tok=843p(384c)+5o 547ms
  r0:GTTDGTXX r1:DXSXTSCC r2:DTCDTSDD r3:GCDXGDTD r4:DTTSSTGC r5:XTGDXTDG r6:GDCXDCSG
#077 Lv05 T10 [combat] reply={"m":7} -> move 7 | tok=854p(384c)+5o 450ms
  r0:GTTGDTXG r1:DXSDGCCD r2:DTCXTSDS r3:GCDDTDDX r4:DTTXGTCC r5:XTGDXSDD r6:GDCXDCSD
#078 Lv05 T11 [combat] reply={"m":1} -> move 1 | tok=865p(384c)+5o 493ms
  r0:GTTCDCCX r1:DXSSGTXG r2:DTCDTCCD r3:GCDGTSDS r4:DTTDGDDX r5:XTGXSTCC r6:GDCDDCSD
#079 Lv05 T12 [combat] reply={"m":5} -> move 5 | tok=871p(384c)+5o 504ms
  r0:SGXCGCTX r1:TXSCTCCG r2:DTCSDGXD r3:GCDDSCCS r4:DTTGGSDX r5:XTGXSTCC r6:GDCDDCSD
#080 Lv05 T13 [combat] reply={"m":2} -> move 2 | tok=945p(384c)+5o 496ms
  r0:SGCGDCTX r1:TXXCXCCG r2:DTSCDTXD r3:GCCSDCCS r4:DTDDSSDX r5:XTTXSTCC r6:GDCDDCSD
#081 Lv05 T14 [combat] reply={"m":1} -> move 1 | tok=905p(384c)+5o 512ms
  r0:SDCXSTTX r1:TGCGSXGG r2:DTSCTCTD r3:GCCSCTXS r4:DTDDSSDX r5:XTTXSTCC r6:GDCDDCSD
#082 Lv05 T15 [combat] reply={"m":6} -> move 6 | tok=944p(384c)+5o 476ms
  r0:SDDXSTTX r1:TGTGSXGG r2:DTXSTCTD r3:GCTSCTXS r4:DTDDSSDX r5:XTTXSTCC r6:GDCDDCSD
#083 Lv05 T16 [combat] reply={"m":2} -> move 2 | tok=843p(384c)+5o 515ms
  r0:DSCXXDTX r1:DSTDSTGG r2:TXDXSXTD r3:DCXGTCXS r4:GSCSCTDX r5:XGTXSTCC r6:GDCDDCSD
#084 Lv05 T17 [combat] reply={"m":2} -> move 2 | tok=835p(384c)+5o 493ms
  r0:DTGXXCGC r1:DSCXSDTX r2:TSTDSTGG r3:DCDGTXTD r4:GSCSCCXS r5:XGTXSTDX r6:GDCDDTSD
#085 Lv05 T18 [combat] reply={"m":7} -> move 7 | tok=856p(384c)+5o 479ms
  r0:DSDDCGSC r1:DXGXSCGX r2:TTCXGDTG r3:DCTDTXGD r4:GTDGGCXS r5:XGTXXTDX r6:GDCDDTSD
#086 Lv05 T19 [combat] reply={"m":4} -> move 4 | tok=852p(384c)+5o 500ms
  r0:DSCDXGSC r1:DXDDCCGX r2:GTGXSDTG r3:DCCXGXGD r4:DTTDTCXS r5:TXDGGTDX r6:DCTXXTSD
#087 Lv05 T20 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=778p(384c)+9o 507ms
  r0:XDTTXGSC r1:XDXTCCGX r2:CSCSSDTG r3:STGXGXGD r4:DCCDTCXS r5:DXDGGTDX r6:GCTXXTSD
#088 Lv05 T21 [combat] reply={"m":4} -> move 4 | tok=860p(384c)+5o 480ms
  r0:XXGCGDCX r1:XDTGXGTC r2:CCXCTGSX r3:STGTXSTD r4:DCCXCDXS r5:DXDDCCDX r6:GCTGGDSD
#089 Lv05 T21 [power_draft] reply={"p":2} -> pick 2 | tok=736p(384c)+5o 477ms
#090 Lv06 T01 [combat] reply={"m":7} -> move 7 | tok=1097p(384c)+5o 522ms
  r0:DGSDTGDD r1:CXDCTCSC r2:DXDGXGXS r3:CGXGGCSG r4:SXTCGCGS r5:TTXCSDSC r6:DGTTSGXS
#091 Lv06 T02 [combat] reply={"m":9} -> move 9 | tok=1049p(384c)+5o 685ms
  r0:DTSTDGDD r1:CDSDTCSC r2:DTDCTGXS r3:CCDGXCSG r4:SGTCGCGS r5:TTXCSDSC r6:DGTTSGXS
#092 Lv06 T03 [combat] reply={"m":1} -> move 1 | tok=922p(384c)+5o 522ms
  r0:XGXTDGTD r1:DTSDTCGC r2:CTSCTGXX r3:CCDGXCDG r4:SGTCGCGS r5:TTXCSDSC r6:DGTTSGXS
#093 Lv06 T04 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=857p(384c)+9o 511ms
  r0:XTGTDGTD r1:XGXDTSCC r2:DTSCTSXX r3:CTSGXCDG r4:CCDCGCGS r5:SGXCSDSC r6:DGTTSGXS
#094 Lv06 T05 [combat] reply={"m":7} -> move 7 | tok=934p(384c)+5o 577ms
  r0:XTGTDDTC r1:XGXDTSCX r2:DTSCTCXT r3:CTSGXGDD r4:CCDCGSGC r5:SGXCSSDX r6:DGTTSGXG
#095 Lv06 T06 [combat] reply={"m":0,"t":0} -> tmove 0 0 | tok=907p(384c)+9o 486ms
  r0:XTGTCDTC r1:XGXDDSCX r2:DTSCSCXT r3:CTSGDGDD r4:CCDCTGGC r5:SGXCTSDX r6:DGTTXGXG
#096 Lv06 T07 [combat] reply={"m":6} -> move 6 | tok=920p(384c)+5o 485ms
  r0:CCTTCDTC r1:XTGDDSCX r2:DDSCSCXT r3:CGSGDGDD r4:CCDCTGGC r5:SGXCTSDX r6:DGTTXGXG
#097 Lv06 T08 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=916p(384c)+9o 504ms
  r0:TSSDSDTC r1:CDGCCSCX r2:XDTTDCXT r3:CGXCSGDD r4:CCTGDGGC r5:SGDCTSDX r6:DGXCXGXG
#098 Lv06 T09 [combat] reply={"m":4} -> move 4 | tok=938p(384c)+5o 488ms
  r0:TCCXCDDC r1:CDGDSDTX r2:XDTTDSXT r3:CGXCSGDD r4:CCTGDGGC r5:SGDCTSDX r6:DGXCXGXG
#099 Lv06 T10 [combat] reply={"m":6} -> move 6 | tok=961p(384c)+5o 501ms
  r0:TCCXCSDC r1:CDGDXGTX r2:XDTTCTXT r3:CGXCCGDD r4:CCTGDGGC r5:SGDCTSDX r6:DGXCXGXG
#100 Lv06 T11 [combat] reply={"m":1} -> move 1 | tok=913p(384c)+5o 507ms
  r0:DCSCGSDC r1:TDTXCGTX r2:XDGDXCXT r3:CGXCCGDD r4:CCTGDGGC r5:SGDCTSDX r6:DGXCXGXG
#101 Lv06 T12 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=909p(384c)+9o 534ms
  r0:DCSCGXTG r1:TDTXCGDC r2:XDGDXCTX r3:CGXCCTXT r4:CCTGDCGC r5:SGDCTSDX r6:DGXCXGXG
#102 Lv06 T13 [combat] reply={"m":2} -> move 2 | tok=898p(384c)+5o 532ms
  r0:DXCCGXTG r1:DCSXCGDC r2:TGTDXCTX r3:XGGXCTXT r4:CDTGDCGC r5:SDDCTSDX r6:DCXCXGXG
#103 Lv06 T14 [combat] reply={"m":3} -> move 3 | tok=906p(384c)+5o 425ms
  r0:DCTSCXTG r1:DXSTGGDC r2:TCCGCCTX r3:XGSDDTXT r4:CDTDCCGC r5:SDTGDSDX r6:DCDSTGXG
#104 Lv06 T15 [combat] reply={"m":1} -> move 1 | tok=935p(384c)+5o 589ms
  r0:DCTSTDDC r1:DXSTSXTG r2:TCCGSGDC r3:XGSDCCXX r4:CDTCGCGC r5:SDTGCSDX r6:DCDSTGXG
#105 Lv06 T16 [combat] reply={"m":0} -> move 0 | tok=910p(384c)+5o 483ms
  r0:DCSXSDDC r1:DXTDXXTG r2:TCCGSGDC r3:XGSDCCXX r4:CDTCGCGC r5:SDTGCSDX r6:DCDSTGXG
#106 Lv06 T17 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=887p(384c)+9o 502ms
  r0:DCSXTXDC r1:DXTGXGTG r2:TCCSSDDC r3:XGSGSGXX r4:CDTDCCGC r5:SDTGGSDX r6:DCDSTGXG
#107 Lv06 T18 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=951p(384c)+9o 424ms
  r0:DCSCDDXC r1:DXTGXSDG r2:TCCSTGTC r3:XGSGSDDX r4:CDTDSGXG r5:SDTGGSDX r6:DCDSTGXG
#108 Lv06 T18 [bounty_draft] reply={"p":2} -> pick 2 | tok=724p(384c)+5o 486ms
#109 Lv07 T01 [combat] reply={"m":0} -> move 0 | tok=939p(384c)+5o 472ms
  r0:DTGXTXGC r1:DSGXGTCC r2:SCSSGSXD r3:XDXCDDCG r4:SCTCTCDX r5:TTSDTXGX r6:GTTSGDCD
#110 Lv07 T02 [combat] reply={"m":4} -> move 4 | tok=963p(384c)+5o 517ms
  r0:GDGSTXGC r1:DTTXGTCC r2:DCCXGSXD r3:XDXCDDCG r4:SCTCTCDX r5:TTSDTXGX r6:GTTSGDCD
#111 Lv07 T03 [combat] reply={"m":6} -> move 6 | tok=1077p(384c)+5o 388ms
  r0:GXDXCXGC r1:DGDDGTCC r2:DDCDGSXD r3:XDCSDDCG r4:SCTCTCDX r5:TTSDTXGX r6:GTTSGDCD
#112 Lv07 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=968p(384c)+9o 494ms
  r0:TGTXCXGC r1:GXXDGTCC r2:DGXCGSXD r3:XDCSDDCG r4:SCTCTCDX r5:TTSDTXGX r6:GTTSGDCD
#113 Lv07 T05 [combat] reply={"m":8,"t":0} -> tmove 0 8 | tok=1022p(384c)+9o 432ms
  r0:TGTTXTSC r1:GXCDCXGC r2:DGTCGTCD r3:XDCSGSXG r4:SCTCTCCX r5:TTSDTXGX r6:GTTSGDCD
#114 Lv07 T06 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=999p(384c)+9o 468ms
  r0:TGGTGDCS r1:GXSTXTSX r2:DGTDGXGT r3:XDCSGTCX r4:SCTCTSGC r5:TTSDTXGD r6:GTTSGDCD
#115 Lv07 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=978p(384c)+9o 523ms
  r0:TGGCXXSS r1:GXSTSXGX r2:DGTTCTDT r3:XDCSDGTX r4:SCTCGSDS r5:TTSDGXTD r6:GTTSCDGD
#116 Lv07 T08 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=1007p(384c)+9o 475ms
  r0:TGCDXCCS r1:GXGCTXSG r2:DGSTSCDT r3:XDCSDGTX r4:SCTCGSDS r5:TTSDGXTD r6:GTTSCDGD
#117 Lv07 T09 [combat] reply={"m":2} -> move 2 | tok=998p(384c)+5o 488ms
  r0:TGCGTCCS r1:GXCDXXSG r2:DGGCTCDT r3:XDCTDGTX r4:SCTCGSDS r5:TTSDGXTD r6:GTTSCDGD
#118 Lv07 T10 [combat] reply={"m":1} -> move 1 | tok=985p(384c)+5o 528ms
  r0:TGDGTCCS r1:GXXDXXSG r2:DGXGTCDT r3:XDDTDGTX r4:SCTCGSDS r5:TTSDGXTD r6:GTTSCDGD
#119 Lv07 T11 [combat] reply={"m":1} -> move 1 | tok=997p(384c)+5o 463ms
  r0:GCDDCGCS r1:TXSDXGSG r2:GGDSSCDT r3:DGDGCCTX r4:SCTCCSDS r5:TTSDXXTD r6:GTTSCDGD
#120 Lv07 T12 [combat] reply={"m":0} -> move 0 | tok=955p(384c)+5o 495ms
  r0:GCGDCGCS r1:TXXSXGSG r2:GGTSSCDT r3:DGXGCCTX r4:SCTCCSDS r5:TTSDXXTD r6:GTTSCDGD
#121 Lv07 T13 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=1002p(384c)+9o 512ms
  r0:GCSDCGCC r1:TCGDSGSS r2:GGTSSCDG r3:DGXGCCTS r4:SCTCCSSG r5:TTSDXXTT r6:GTTSCDGX
#122 Lv07 T14 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=1051p(384c)+9o 507ms
  r0:GCDCCSCG r1:TCGDDSDC r2:GGTDSTSS r3:DGXSSXDG r4:SCTGCCTG r5:TTSDXXTT r6:GTTSCDGX
#123 Lv07 T15 [combat] reply={"m":3} -> move 3 | tok=985p(384c)+5o 483ms
  r0:GCDCCSGX r1:TCGDDGCG r2:GGTDTTDC r3:DGXSSXDG r4:SCTGCCTG r5:TTSDXXTT r6:GTTSCDGX
#124 Lv07 T16 [combat] reply={"m":0} -> move 0 | tok=907p(384c)+5o 510ms
  r0:SXCDGXTG r1:GSCGCSCX r2:TCXSCXSC r3:DGXSSXDG r4:SCTGCCTG r5:TTSDXXTT r6:GTTSCDGX
#125 Lv07 T16 [bounty_draft] reply={"p":2} -> pick 2 | tok=722p(384c)+5o 468ms
#126 Lv08 T01 [combat] reply={"m":1} -> move 1 | tok=896p(384c)+5o 514ms
  r0:DDTXDCST r1:TGDCGDXG r2:SXGSGCDC r3:CXTCTSCX r4:GDCCSXDG r5:TGDXDXTT r6:TDGDGGTC
#127 Lv08 T02 [combat] reply={"m":2} -> move 2 | tok=966p(384c)+5o 496ms
  r0:DDTDDCST r1:TGDSGDXG r2:SXGSGCDC r3:CXTGTSCX r4:GDCCSXDG r5:TGDSDXTT r6:TDGDGGTC
#128 Lv08 T03 [combat] reply={"m":1} -> move 1 | tok=945p(384c)+5o 495ms
  r0:STXGSCST r1:TGTSGDXG r2:SXGSGCDC r3:CXTGTSCX r4:GDCCSXDG r5:TGDSDXTT r6:TDGDGGTC
#129 Lv08 T04 [combat] reply={"m":4} -> move 4 | tok=917p(384c)+5o 528ms
  r0:SGXSTTCS r1:TXTXTCST r2:SCGGCDXG r3:CTTGTSDX r4:GGCCSXDG r5:TXGSDXTT r6:TXGDGGTC
#130 Lv08 T05 [combat] reply={"m":0} -> move 0 | tok=925p(384c)+5o 480ms
  r0:SSXCGXGS r1:TGGSTSST r2:SCSGCXTG r3:CTXGTSDX r4:GCTCSXSG r5:TXGSDXTT r6:TXTDGGTC
#131 Lv08 T06 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=906p(384c)+9o 628ms
  r0:SSXCGTSG r1:TGGSTXGT r2:SCSGCXTG r3:CTXGTSDX r4:GCTCSXSG r5:TXGSDXTT r6:TXTDGGTC
#132 Lv08 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=938p(384c)+9o 474ms
  r0:SXGGTXXG r1:TSXGTDST r2:SCSCSCTG r3:CTXSDCGD r4:GCTGCTSG r5:TXGSDXGT r6:TXTDGGDC
#133 Lv08 T08 [combat] reply={"m":0} -> move 0 | tok=893p(384c)+5o 478ms
  r0:SXGGTXXG r1:GTXGTDST r2:SCSCSCTG r3:CTXSDCGD r4:GCTGCTSG r5:TXGSDXGT r6:TXTDGGDC
#134 Lv08 T09 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=950p(384c)+9o 518ms
  r0:SXSGGXXG r1:GTGDTDST r2:SCTSTCTG r3:CTGCDCGD r4:GCTGCTSG r5:TXGSDXGT r6:TXTDGGDC
#135 Lv08 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=943p(384c)+9o 484ms
  r0:DTSXSXXG r1:GCGDTDST r2:SGCSTCTG r3:CDGCDCGD r4:GDTGCTSG r5:TCGSDXGT r6:TXTDGGDC
#136 Lv08 T11 [combat] reply={"m":9} -> move 9 | tok=1096p(384c)+5o 489ms
  r0:DTCCDSGT r1:GCGCXTST r2:SGCSTCTG r3:CDGCGCGD r4:GDTGCTSG r5:TCGSDXGT r6:TXTDGGDC
#137 Lv08 T12 [combat] reply={"m":0} -> move 0 | tok=974p(384c)+5o 492ms
  r0:DTCSDSGT r1:GCGXXTST r2:SGSCTCTG r3:CDGSGCGD r4:GDTGCTSG r5:TCGSDXGT r6:TXTDGGDC
#138 Lv08 T13 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=963p(384c)+9o 599ms
  r0:TXTSSDCT r1:DTCXDSGT r2:SCSCXTSG r3:CDGSTCTD r4:GDTGGCGG r5:TCGSCTST r6:TXTDDXDC
#139 Lv08 T14 [combat] reply={"m":0} -> move 0 | tok=900p(384c)+5o 499ms
  r0:TXGDCGCT r1:DTTCTCGT r2:SCCSTDSG r3:CDSXDTTD r4:GDTCXCGG r5:TCGSTCST r6:TXTSCTXC
#140 Lv08 T15 [combat] reply={"m":5} -> move 5 | tok=890p(384c)+5o 499ms
  r0:TDGDDGDT r1:DXGCTGGT r2:SCCSTDSG r3:CDSXDTTD r4:GDTCXCGG r5:TCGSTCST r6:TXTSCTXC
#141 Lv08 T16 [combat] reply={"m":0} -> move 0 | tok=811p(384c)+5o 468ms
  r0:TDGDCGCG r1:DXGCDXCT r2:SCCSGGXS r3:CDSXDDST r4:GDTCXCGG r5:TCGSTCST r6:TXTSCTXC
#142 Lv08 T17 [combat] reply={"m":4} -> move 4 | tok=916p(384c)+5o 451ms
  r0:GCTGXSCG r1:TCGGCGCT r2:SXGSGGXS r3:CDSXDDST r4:GDTCXCGG r5:TCGSTCST r6:TXTSCTXC
#143 Lv08 T17 [bounty_draft] reply={"p":1} -> pick 1 | tok=722p(384c)+5o 479ms
#144 Lv09 T01 [combat] reply={"m":3} -> move 3 | tok=995p(384c)+5o 468ms
  r0:DTDGTCGT r1:XXGGDCDG r2:CCDCDXXD r3:DSGDCTDS r4:GSDCGCDC r5:CXSSCGTC r6:CTXSXCSD
#145 Lv09 T02 [combat] reply={"m":5} -> move 5 | tok=1002p(384c)+5o 525ms
  r0:DTDGTCST r1:XXGGDCDG r2:CCDCDXSX r3:DSGDCTGS r4:GSDCGCGC r5:CXSSCGTC r6:CTXSXCSD
#146 Lv09 T03 [combat] reply={"m":4} -> move 4 | tok=936p(384c)+5o 510ms
  r0:DDTTDGST r1:XTDXTGSG r2:CXGGTCDX r3:DCDGDCSS r4:GSGCDXGC r5:CXDDCTTC r6:CTXSXCSD
#147 Lv09 T04 [combat] reply={"m":2} -> move 2 | tok=917p(384c)+5o 461ms
  r0:DDTTDGTT r1:XTDXTGSG r2:CXGGTCCX r3:DCDGDCDS r4:GSGCDXGC r5:CXDDCTTC r6:CTXSXCSD
#148 Lv09 T05 [combat] reply={"m":1,"t":0} -> tmove 0 1 | tok=963p(384c)+9o 526ms
  r0:DDTSDGGT r1:XTDXGDTG r2:CXGGXCSX r3:DCDGDCDS r4:GSGCDXGC r5:CXDDCTTC r6:CTXSXCSD
#149 Lv09 T06 [combat] reply={"m":0} -> move 0 | tok=924p(384c)+5o 492ms
  r0:DDTSGDXT r1:XTDXGDTG r2:CXGGSCSX r3:DCDGCCDS r4:GSGCXXGC r5:CXDDCTTC r6:CTXSXCSD
#150 Lv09 T07 [combat] reply={"m":1} -> move 1 | tok=964p(384c)+5o 485ms
  r0:DSDSDDXT r1:XTTXCDTG r2:CXGGXCSX r3:DCDGGCDS r4:GSGXGXGC r5:CXDDSTTC r6:CTXSXCSD
#151 Lv09 T08 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=1017p(384c)+9o 491ms
  r0:DSDSDSDT r1:XTTXGDXG r2:CXGGSXSX r3:DCDGGTDS r4:GSGXGXGC r5:CXDDSTTC r6:CTXSXCSD
#152 Lv09 T09 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=903p(384c)+9o 507ms
  r0:DSGCDTDT r1:XTDCCDXG r2:CXTSTDSX r3:DCDGDTDS r4:GSGXSXGC r5:CXDDSTTC r6:CTXSXCSD
#153 Lv09 T10 [combat] reply={"m":2} -> move 2 | tok=930p(384c)+5o 598ms
  r0:DSGCDCCT r1:XTDCXTDG r2:CXTSTDXX r3:DCDGSDSS r4:GSGXDTDC r5:CXDDCXGC r6:CTXXDCSD
#154 Lv09 T11 [combat] reply={"m":11} -> move 11 | tok=962p(384c)+5o 477ms
  r0:DSGCDXXG r1:XTDCXCCT r2:CXTSTTDG r3:DCDGDDXX r4:GSGXDTDC r5:CXDDCXGC r6:CTXXDCSD
#155 Lv09 T12 [combat] reply={"m":1} -> move 1 | tok=950p(384c)+5o 670ms
  r0:DSSDCGSG r1:XTGCTCCT r2:CXDCDTDG r3:DCTSDDXX r4:GSDGXTDC r5:CXGXTXGC r6:CTXXCCSD
#156 Lv09 T13 [combat] reply={"m":1} -> move 1 | tok=951p(384c)+5o 444ms
  r0:DSTGDXXG r1:XTGDTGST r2:CXDCDTDG r3:DCTSDDXX r4:GSDGXTDC r5:CXGXTXGC r6:CTXXCCSD
#157 Lv09 T14 [combat] reply={"m":0} -> move 0 | tok=930p(384c)+5o 592ms
  r0:DSTGGXXG r1:XTGTTGST r2:CXDCCTDG r3:DCTSCDXX r4:GSDGXTDC r5:CXGXTXGC r6:CTXXCCSD
#158 Lv09 T15 [combat] reply={"m":1} -> move 1 | tok=979p(384c)+5o 502ms
  r0:DXSTSXCG r1:XSXSXGST r2:CXDCCTDG r3:DCTSCDXX r4:GSDGXTDC r5:CXGXTXGC r6:CTXXCCSD
#159 Lv09 T16 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=859p(384c)+9o 530ms
  r0:SGGTSXCG r1:DTXTXGST r2:CXDCCTDG r3:DCTSCDXX r4:GSDGXTDC r5:CXGXTXGC r6:CTXXCCSD
#160 Lv09 T17 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=810p(384c)+9o 465ms
  r0:SGGXCDCG r1:DTXDSXST r2:CXDDXGDG r3:DCTGCTXX r4:GSDTCDDC r5:CXGTGTGC r6:CTXSTXSD
#161 Lv09 T17 [bounty_draft] reply={"p":1} -> pick 1 | tok=724p(384c)+5o 487ms
#162 Lv10 T01 [combat] reply={"m":7} -> move 7 | tok=1024p(384c)+5o 491ms
  r0:SCGGCDDG r1:STSTDXXG r2:XTXSSTGX r3:DXGCCSCT r4:DDSDDCGX r5:TTCXCCXT r6:GSTGGDSC
#163 Lv10 T02 [combat] reply={"m":10} -> move 10 | tok=994p(384c)+5o 513ms
  r0:SCGGCCDG r1:STSGCDXG r2:XTXTDGGX r3:DXGSSDST r4:DDSDDXGX r5:TTCXCTXT r6:GSTGGDSC
#164 Lv10 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=871p(384c)+9o 506ms
  r0:DDTGCCSX r1:SCXSGTDG r2:STDTDCXG r3:DTSGCDGX r4:DDGTDGST r5:TTCXCTGT r6:GSTGGDSC
#165 Lv10 T04 [combat] reply={"m":7} -> move 7 | tok=943p(384c)+5o 468ms
  r0:XGSGDSSX r1:SCTGGCDG r2:STXSDDXG r3:DTDTDDGX r4:DDSTCTST r5:TTCXCTGT r6:GSTGGDSC
#166 Lv10 T05 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=929p(384c)+9o 531ms
  r0:XGSGDCGT r1:SCTGDSSG r2:STXSGCXT r3:DTDTDDXX r4:DDSTCTST r5:TTCXCTGT r6:GSTGGDSC
#167 Lv10 T06 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=933p(384c)+9o 473ms
  r0:XGSXXGCG r1:SCTXGTXC r2:STXSTCXT r3:DTDTSDDX r4:DDSTCTST r5:TTCXCTGT r6:GSTGGDSC
#168 Lv10 T07 [combat] reply={"m":0} -> move 0 | tok=894p(384c)+5o 484ms
  r0:XGSCXGTG r1:SCTDGTXC r2:STSGTCGT r3:DTDTSDCD r4:DDSTCTST r5:TTCXCTGT r6:GSTGGDSC
```

</details>
