# Game 14 · BULWARK (Tank) — DEFEAT @ LV 11

- **Agent:** `BULWARK` (Tank persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 11** (`defeat`, Level `11/15`, Stage `3`)
- **Final Hero:** LV `11` | HP `0/270` | SHD `0` | ATK `28` | Mult `1.45x`
- **Final Powers (3/3):** `[0] SNAP SHOT` (T1 gold, 5g) · `[1] IRONCLAD GRIT` (T3 cactus, 14g) · `[2] QUICK DRAW` (T2 star, 10g)
- **Bounties Picked (8):** `saloon_tonic`, `quick_holster`, `bandolier_charge`, `saloon_tonic`, `iron_sights`, `bandolier_charge`, `bandolier_charge`, `saloon_tonic`
- **Combat Telemetry:** `175` swaps | `45` extra turns | `2368` dmg dealt | `808` dmg taken
- **LLM Usage & Timing:** `185` decisions (`0` fallbacks) | Prompt `165,328` tok (Cached `71,552` tok, `43.3%`) | Completion `1,245` tok | Total `166,573` tok | `93.95s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 5` — (3,5-4,5) 4X ~26dmg +TURN | Dealt 26 dmg; +1 EXTRA TURN |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 42/68hp | `move 0` — (0,3-0,4) 3D | (0,3-0,4) 3D |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 42/68hp | `move 0` — (0,4-0,5) 3G+3C +3gold | (0,4-0,5) 3G+3C +3gold |
| 4 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 42/68hp | `tmove 0 0` — (0,6-1,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; Took 23 dmg |
| 5 | 1 | `combat` | 157/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 12/68hp | `move 0` — (2,3-3,3) 3T | Took 10 dmg |
| 6 | 1 | `combat` | 147/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 12/68hp | `move 0` — (0,3-0,4) 3C | Took 10 dmg |
| 7 | 1 | `combat` | 137/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 12/68hp | `move 6` — (3,6-4,6) 4T +TURN | +1 EXTRA TURN |
| 8 | 1 | `combat` | 137/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 12/68hp | `move 4` — (1,3-2,3) 4D +TURN | +1 EXTRA TURN |
| 9 | 1 | `combat` | 137/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 12/68hp | `move 4` — (2,3-2,4) 5X ~34dmg +TURN | Dealt 12 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 10 | 1 | `bounty_draft` | 137/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 2 (HP 137->210) |
| 11 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 8` — (5,3-6,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 12 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 87/87hp | `move 1` — (1,0-1,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; Took 11 dmg |
| 13 | 2 | `combat` | 199/210hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 57/87hp | `move 5` — (2,5-3,5) 3T+3C | (2,5-3,5) 3T+3C |
| 14 | 2 | `combat` | 199/210hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 57/87hp | `tmove 0 0` — (2,0-3,0) 3T | (2,0-3,0) 3T |
| 15 | 2 | `combat` | 199/210hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 57/87hp | `move 0` — (3,4-4,4) 3C | (3,4-4,4) 3C |
| 16 | 2 | `combat` | 199/210hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 57/87hp | `move 2` — (1,7-2,7) 3X ~18dmg | Dealt 18 dmg; Took 11 dmg |
| 17 | 2 | `combat` | 188/210hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 39/87hp | `move 0` — (1,4-1,5) 3S | (1,4-1,5) 3S |
| 18 | 2 | `combat` | 188/210hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 39/87hp | `move 3` — (6,5-6,6) 3S | (6,5-6,6) 3S |
| 19 | 2 | `combat` | 188/210hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 39/87hp | `move 0` — (0,3-1,3) 5D +TURN | +1 EXTRA TURN |
| 20 | 2 | `combat` | 188/210hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 39/87hp | `move 3` — (3,1-4,1) 4T +TURN | +1 EXTRA TURN |
| 21 | 2 | `combat` | 188/210hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 39/87hp | `tmove 0 0` — (0,0-1,0) 3G +3gold | +1 EXTRA TURN |
| 22 | 2 | `combat` | 188/210hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 39/87hp | `tmove 0 1` — (5,0-5,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg |
| 23 | 2 | `combat` | 188/210hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 9/87hp | `tmove 0 0` — (3,1-4,1) 3X ~18dmg | Dealt 9 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 24 | 2 | `bounty_draft` | 188/210hp 18atk · [0]SNAP SHOT(T1 4/6) | (wave cleared) | `pick 2` — Picked bounty QUICK HOLSTER | Picked bounty QUICK HOLSTER; Started Lv 3 (HP 188->188) |
| 25 | 3 | `combat` | 188/210hp 18atk · [0]SNAP SHOT(T1 0/5) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 2` — (4,6-4,7) 3X ~18dmg | Dealt 18 dmg |
| 26 | 3 | `combat` | 188/210hp 18atk · [0]SNAP SHOT(T1 0/5) | [0]*DUST DRIFTER 59/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 1` — (4,2-4,3) 3T | Took 13 dmg |
| 27 | 3 | `combat` | 175/210hp 18atk · [0]SNAP SHOT(T1 0/5) | [0]*DUST DRIFTER 59/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,3-1,3) 3D | (0,3-1,3) 3D |
| 28 | 3 | `combat` | 175/210hp 18atk · [0]SNAP SHOT(T1 0/5) | [0]*DUST DRIFTER 59/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (2,5-3,5) 3G +3gold | (2,5-3,5) 3G +3gold |
| 29 | 3 | `combat` | 175/210hp 18atk · [0]SNAP SHOT(T1 3/5) | [0]*DUST DRIFTER 59/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 2` — (4,0-4,1) 4T +TURN | +1 EXTRA TURN |
| 30 | 3 | `combat` | 175/210hp 18atk · [0]SNAP SHOT(T1 3/5) | [0]*DUST DRIFTER 59/77hp · [1]DUST DRIFTER 77/77hp | `move 0` — (1,1-2,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg |
| 31 | 3 | `combat` | 175/210hp 18atk · [0]SNAP SHOT(T1 1/5) | [0]*DUST DRIFTER 29/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (4,1-4,2) 3D | Dealt 22 dmg |
| 32 | 3 | `combat` | 175/210hp 18atk · [0]SNAP SHOT(T1 1/5) | [0]*DUST DRIFTER 7/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,1-1,1) 3C | (0,1-1,1) 3C |
| 33 | 3 | `combat` | 175/210hp 18atk · [0]SNAP SHOT(T1 1/5) | [0]*DUST DRIFTER 7/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (2,5-2,6) 3S | (2,5-2,6) 3S |
| 34 | 3 | `combat` | 175/210hp 18atk · [0]SNAP SHOT(T1 1/5) | [0]*DUST DRIFTER 7/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 8` — (4,1-4,2) 3S | +1 EXTRA TURN |
| 35 | 3 | `combat` | 175/210hp 18atk · [0]SNAP SHOT(T1 1/5) | [0]*DUST DRIFTER 7/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 5` — (3,6-4,6) 3D | Took 11 dmg |
| 36 | 3 | `combat` | 164/210hp 18atk · [0]SNAP SHOT(T1 1/5) | [0]*DUST DRIFTER 7/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 7` — (2,3-2,4) 4D +TURN | +1 EXTRA TURN |
| 37 | 3 | `combat` | 164/210hp 18atk · [0]SNAP SHOT(T1 1/5) | [0]*DUST DRIFTER 7/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 7` — (2,6-2,7) 5C +TURN | +1 EXTRA TURN |
| 38 | 3 | `combat` | 164/210hp 18atk · [0]SNAP SHOT(T1 1/5) | [0]*DUST DRIFTER 7/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 7` — (4,5-5,5) 3X ~18dmg | Dealt 7 dmg; KO'd DUST DRIFTER |
| 39 | 3 | `combat` | 164/210hp 18atk · [0]SNAP SHOT(T1 1/5) | [1]*DUST DRIFTER 77/77hp | `move 1` — (1,3-2,3) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; +1 EXTRA TURN |
| 40 | 3 | `combat` | 164/210hp 18atk · [0]SNAP SHOT(T1 0/5) | [1]*DUST DRIFTER 47/77hp | `tmove 1 0` — (2,4-2,5) 3C | (2,4-2,5) 3C |
| 41 | 3 | `combat` | 164/210hp 18atk · [0]SNAP SHOT(T1 0/5) | [1]*DUST DRIFTER 47/77hp | `tmove 1 0` — (3,5-4,5) 3S | Dealt 22 dmg |
| 42 | 3 | `combat` | 164/210hp 18atk · [0]SNAP SHOT(T1 0/5) | [1]*DUST DRIFTER 25/77hp | `tmove 1 2` — (2,4-3,4) 4X ~26dmg +TURN | Dealt 25 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 43 | 3 | `bounty_draft` | 164/210hp 18atk · [0]SNAP SHOT(T1 0/5) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 4 (HP 164->210) |
| 44 | 4 | `combat` | 210/210hp 20atk · [0]SNAP SHOT(T1 0/5) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (2,6-2,7) 3X ~20dmg | Dealt 44 dmg |
| 45 | 4 | `combat` | 210/210hp 20atk · [0]SNAP SHOT(T1 0/5) | [0]*CATTLE RUSTLER 54/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (1,5-1,6) 3X ~20dmg | Dealt 20 dmg |
| 46 | 4 | `combat` | 210/210hp 20atk · [0]SNAP SHOT(T1 0/5) | [0]*CATTLE RUSTLER 34/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 2` — (1,1-1,2) 4X ~29dmg+4G +TURN +4gold | Dealt 29 dmg; +1 EXTRA TURN |
| 47 | 4 | `combat` | 210/210hp 20atk · [0]SNAP SHOT(T1 4/5) | [0]*CATTLE RUSTLER 5/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,1-1,1) 4C +TURN | +1 EXTRA TURN |
| 48 | 4 | `combat` | 210/210hp 20atk · [0]SNAP SHOT(T1 4/5) | [0]*CATTLE RUSTLER 5/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (1,6-2,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 5 dmg; KO'd CATTLE RUSTLER |
| 49 | 4 | `combat` | 210/210hp 20atk · [0]SNAP SHOT(T1 2/5) | [1]*DUST DRIFTER 81/81hp | `move 3` — (2,2-2,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg |
| 50 | 4 | `combat` | 210/210hp 20atk · [0]SNAP SHOT(T1 0/5) | [1]*DUST DRIFTER 43/81hp | `move 0` — (1,4-1,5) 3D | Dealt 24 dmg; +1 EXTRA TURN |
| 51 | 4 | `combat` | 210/210hp 20atk · [0]SNAP SHOT(T1 0/5) | [1]*DUST DRIFTER 19/81hp | `move 3` — (0,6-1,6) 4T +TURN | +1 EXTRA TURN |
| 52 | 4 | `combat` | 210/210hp 20atk · [0]SNAP SHOT(T1 0/5) | [1]*DUST DRIFTER 19/81hp | `move 1` — (0,6-0,7) 3X ~20dmg | Dealt 19 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 53 | 4 | `bounty_draft` | 210/210hp 20atk · [0]SNAP SHOT(T1 0/5) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 5 (HP 210->240) |
| 54 | 5 | `combat` | 240/240hp 20atk · [0]SNAP SHOT(T1 0/5) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 6` — (4,3-4,4) 4D +TURN | +1 EXTRA TURN |
| 55 | 5 | `combat` | 240/240hp 20atk · [0]SNAP SHOT(T1 0/5) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 2` — (2,2-3,2) 3D+3C | (2,2-3,2) 3D+3C |
| 56 | 5 | `combat` | 240/240hp 20atk · [0]SNAP SHOT(T1 0/5) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 1` — (3,2-3,3) 3X ~20dmg | Dealt 20 dmg |
| 57 | 5 | `combat` | 240/240hp 20atk · [0]SNAP SHOT(T1 0/5) | [0]*SALOON BRAWLER 121/141hp · [1]CATTLE RUSTLER 103/103hp | `move 8` — (5,4-6,4) 3T | Took 17 dmg |
| 58 | 5 | `combat` | 223/240hp 20atk · [0]SNAP SHOT(T1 0/5) | [0]*SALOON BRAWLER 121/141hp · [1]CATTLE RUSTLER 103/103hp | `move 7` — (4,4-4,5) 3S | (4,4-4,5) 3S |
| 59 | 5 | `combat` | 223/240hp 20atk · [0]SNAP SHOT(T1 0/5) | [0]*SALOON BRAWLER 121/141hp · [1]CATTLE RUSTLER 103/103hp | `move 7` — (4,1-5,1) 3D | (4,1-5,1) 3D |
| 60 | 5 | `combat` | 223/240hp 20atk · [0]SNAP SHOT(T1 0/5) | [0]*SALOON BRAWLER 121/141hp · [1]CATTLE RUSTLER 103/103hp | `move 6` — (2,5-2,6) 3D+3C | Took 14 dmg |
| 61 | 5 | `combat` | 209/240hp 20atk · [0]SNAP SHOT(T1 0/5) | [0]*SALOON BRAWLER 121/141hp · [1]CATTLE RUSTLER 103/103hp | `move 10` — (3,6-3,7) 3X ~20dmg | Dealt 20 dmg |
| 62 | 5 | `combat` | 209/240hp 20atk · [0]SNAP SHOT(T1 0/5) | [0]*SALOON BRAWLER 101/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 7` — (4,2-4,3) 3X ~20dmg | Dealt 20 dmg |
| 63 | 5 | `combat` | 209/240hp 20atk · [0]SNAP SHOT(T1 0/5) | [0]*SALOON BRAWLER 81/141hp · [1]CATTLE RUSTLER 103/103hp | `move 5` — (4,0-5,0) 3D | (4,0-5,0) 3D |
| 64 | 5 | `combat` | 209/240hp 20atk · [0]SNAP SHOT(T1 0/5) | [0]*SALOON BRAWLER 81/141hp · [1]CATTLE RUSTLER 103/103hp | `move 0` — (0,2-0,3) 3D | (0,2-0,3) 3D |
| 65 | 5 | `combat` | 209/240hp 20atk · [0]SNAP SHOT(T1 0/5) | [0]*SALOON BRAWLER 81/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 0` — (5,5-5,6) 3S | (5,5-5,6) 3S |
| 66 | 5 | `combat` | 209/240hp 20atk · [0]SNAP SHOT(T1 0/5) | [0]*SALOON BRAWLER 81/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 1` — (1,4-2,4) 3X ~20dmg | Dealt 20 dmg |
| 67 | 5 | `combat` | 209/240hp 20atk · [0]SNAP SHOT(T1 3/5) | [0]*SALOON BRAWLER 61/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 0` — (0,2-0,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; Took 14 dmg |
| 68 | 5 | `combat` | 195/240hp 20atk · [0]SNAP SHOT(T1 1/5) | [0]*SALOON BRAWLER 23/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 4` — (3,2-3,3) 3X ~20dmg+3T | Dealt 20 dmg |
| 69 | 5 | `combat` | 195/240hp 20atk · [0]SNAP SHOT(T1 1/5) | [0]*SALOON BRAWLER 3/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 5` — (5,4-6,4) 3X ~20dmg | Dealt 3 dmg; KO'd SALOON BRAWLER |
| 70 | 5 | `combat` | 195/240hp 20atk · [0]SNAP SHOT(T1 1/5) | [1]*CATTLE RUSTLER 103/103hp | `tmove 1 3` — (2,1-2,2) 3S | (2,1-2,2) 3S |
| 71 | 5 | `combat` | 195/240hp 20atk · [0]SNAP SHOT(T1 1/5) | [1]*CATTLE RUSTLER 103/103hp | `move 11` — (5,3-6,3) 3S | (5,3-6,3) 3S |
| 72 | 5 | `combat` | 195/240hp 20atk · [0]SNAP SHOT(T1 1/5) | [1]*CATTLE RUSTLER 103/103hp | `move 6` — (3,2-4,2) 5T +TURN | +1 EXTRA TURN |
| 73 | 5 | `combat` | 195/240hp 20atk · [0]SNAP SHOT(T1 1/5) | [1]*CATTLE RUSTLER 103/103hp | `move 9` — (4,3-4,4) 3X ~20dmg+3C | Dealt 20 dmg; Took 35 dmg |
| 74 | 5 | `combat` | 160/240hp 20atk · [0]SNAP SHOT(T1 1/5) | [1]*CATTLE RUSTLER 83/103hp | `tmove 1 0` — (0,6-1,6) 3C | (0,6-1,6) 3C |
| 75 | 5 | `combat` | 160/240hp 20atk · [0]SNAP SHOT(T1 1/5) | [1]*CATTLE RUSTLER 83/103hp | `move 0` — (0,4-0,5) 3S | (0,4-0,5) 3S |
| 76 | 5 | `combat` | 160/240hp 20atk · [0]SNAP SHOT(T1 1/5) | [1]*CATTLE RUSTLER 83/103hp | `tmove 1 0` — (1,0-2,0) 3C | Took 13 dmg |
| 77 | 5 | `combat` | 147/240hp 20atk · [0]SNAP SHOT(T1 1/5) | [1]*CATTLE RUSTLER 83/103hp | `move 9` — (3,6-3,7) 3G +3gold | Took 13 dmg |
| 78 | 5 | `combat` | 134/240hp 20atk · [0]SNAP SHOT(T1 4/5) | [1]*CATTLE RUSTLER 83/103hp | `move 0` — (0,0-1,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; Took 32 dmg |
| 79 | 5 | `combat` | 102/240hp 20atk · [0]SNAP SHOT(T1 2/5) | [1]*CATTLE RUSTLER 45/103hp | `move 13` — (5,2-6,2) 4S +TURN | +1 EXTRA TURN |
| 80 | 5 | `combat` | 102/240hp 20atk · [0]SNAP SHOT(T1 2/5) | [1]*CATTLE RUSTLER 45/103hp | `move 2` — (1,5-1,6) 3X ~20dmg | Dealt 20 dmg |
| 81 | 5 | `combat` | 102/240hp 20atk · [0]SNAP SHOT(T1 2/5) | [1]*CATTLE RUSTLER 25/103hp | `tmove 1 4` — (3,7-4,7) 3X ~20dmg | Dealt 20 dmg |
| 82 | 5 | `combat` | 102/240hp 20atk · [0]SNAP SHOT(T1 2/5) | [1]*CATTLE RUSTLER 5/103hp | `tmove 1 2` — (0,2-1,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 5 dmg; KO'd CATTLE RUSTLER; Cleared Lv 5 -> power_draft |
| 83 | 5 | `power_draft` | 102/240hp 20atk · [0]SNAP SHOT(T1 0/5) | (wave cleared) | `pick 1` — Drafted IRONCLAD GRIT (T3 cactus) | Drafted IRONCLAD GRIT (T3 cactus); Started Lv 6 (HP 102->150) |
| 84 | 6 | `combat` | 150/240hp 20atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 0/14) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 1` — (0,3-1,3) 3X ~20dmg | Dealt 20 dmg; Took 14 dmg |
| 85 | 6 | `combat` | 136/240hp 20atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 0/14) | [0]*DUST OUTLAW 93/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 12` — (3,3-3,4) 3G+3S +3gold | Took 14 dmg |
| 86 | 6 | `combat` | 122/240hp 20atk · [0]SNAP SHOT(T1 3/5), [1]IRONCLAD GRIT(T3 0/14) | [0]*DUST OUTLAW 93/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 7` — (2,5-2,6) 4C +TURN +4cactus | +1 EXTRA TURN |
| 87 | 6 | `combat` | 122/240hp 20atk · [0]SNAP SHOT(T1 3/5), [1]IRONCLAD GRIT(T3 4/14) | [0]*DUST OUTLAW 93/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 3` — (1,4-2,4) 3G+3S FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; Took 14 dmg |
| 88 | 6 | `combat` | 108/240hp 20atk · [0]SNAP SHOT(T1 4/5), [1]IRONCLAD GRIT(T3 4/14) | [0]*DUST OUTLAW 55/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 0` — (0,1-1,1) 4T +TURN | +1 EXTRA TURN |
| 89 | 6 | `combat` | 108/240hp 20atk · [0]SNAP SHOT(T1 4/5), [1]IRONCLAD GRIT(T3 4/14) | [0]*DUST OUTLAW 55/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 3` — (2,4-3,4) 3C +3cactus | Took 14 dmg |
| 90 | 6 | `combat` | 94/240hp 20atk · [0]SNAP SHOT(T1 4/5), [1]IRONCLAD GRIT(T3 7/14) | [0]*DUST OUTLAW 55/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 3` — (3,2-4,2) 3C +3cactus | (3,2-4,2) 3C +3cactus |
| 91 | 6 | `combat` | 94/240hp 20atk · [0]SNAP SHOT(T1 4/5), [1]IRONCLAD GRIT(T3 10/14) | [0]*DUST OUTLAW 55/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `move 3` — (5,0-6,0) 3C +3cactus | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 92 | 6 | `combat` | 74/240hp 20atk · [0]SNAP SHOT(T1 4/5), [1]IRONCLAD GRIT(T3 13/14) | [0]*DUST OUTLAW 55/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 8` — (2,6-2,7) 3C FIRE:IRONCLAD_GRIT | Cast IRONCLAD GRIT; Healed 105 HP |
| 93 | 6 | `combat` | 179/240hp +75shd 20atk · [0]SNAP SHOT(T1 4/5), [1]IRONCLAD GRIT(T3 2/14) | [0]*DUST OUTLAW 55/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 6` — (3,4-3,5) 3G+3S FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 55 dmg; KO'd DUST OUTLAW; +1 EXTRA TURN |
| 94 | 6 | `combat` | 179/240hp +75shd 20atk · [0]SNAP SHOT(T1 4/5), [1]IRONCLAD GRIT(T3 5/14) | [1]*DUST DRIFTER 90/90hp | `move 2` — (3,4-4,4) 3X ~20dmg | Cast SNAP SHOT; Dealt 58 dmg; Blocked 12 dmg |
| 95 | 6 | `combat` | 179/240hp +63shd 20atk · [0]SNAP SHOT(T1 4/5), [1]IRONCLAD GRIT(T3 5/14) | [1]*DUST DRIFTER 32/90hp | `tmove 1 2` — (3,5-3,6) 3S+3T | (3,5-3,6) 3S+3T |
| 96 | 6 | `combat` | 179/240hp +63shd 20atk · [0]SNAP SHOT(T1 4/5), [1]IRONCLAD GRIT(T3 5/14) | [1]*DUST DRIFTER 32/90hp | `tmove 1 2` — (4,3-4,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 32 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 97 | 6 | `bounty_draft` | 179/240hp +63shd 20atk · [0]SNAP SHOT(T1 2/5), [1]IRONCLAD GRIT(T3 5/14) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 7 (HP 179->227) |
| 98 | 7 | `combat` | 227/240hp 24atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 0/14) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 1` — (1,2-1,3) 3C +3cactus | (1,2-1,3) 3C +3cactus |
| 99 | 7 | `combat` | 227/240hp 24atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 3/14) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 4` — (3,3-4,3) 4S +TURN | +1 EXTRA TURN |
| 100 | 7 | `combat` | 227/240hp 24atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 3/14) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 0` — (0,0-1,0) 3X ~24dmg | Dealt 24 dmg |
| 101 | 7 | `combat` | 227/240hp 24atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 3/14) | [0]*RATTLER BANDIT 104/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 1` — (0,5-1,5) 3C +3cactus | Took 15 dmg |
| 102 | 7 | `combat` | 212/240hp 24atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 6/14) | [0]*RATTLER BANDIT 104/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `move 0` — (0,3-0,4) 3T | Dealt 29 dmg; Took 15 dmg |
| 103 | 7 | `combat` | 197/240hp 24atk · [0]SNAP SHOT(T1 3/5), [1]IRONCLAD GRIT(T3 6/14) | [0]*RATTLER BANDIT 75/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 0` — (0,5-1,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg |
| 104 | 7 | `combat` | 197/240hp 24atk · [0]SNAP SHOT(T1 1/5), [1]IRONCLAD GRIT(T3 6/14) | [0]*RATTLER BANDIT 29/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 2` — (2,6-3,6) 3X ~24dmg+3G +3gold | Dealt 24 dmg; +1 EXTRA TURN |
| 105 | 7 | `combat` | 197/240hp 24atk · [0]SNAP SHOT(T1 4/5), [1]IRONCLAD GRIT(T3 6/14) | [0]*RATTLER BANDIT 5/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 9` — (4,3-4,4) 4C +TURN +4cactus | +1 EXTRA TURN |
| 106 | 7 | `combat` | 197/240hp 24atk · [0]SNAP SHOT(T1 4/5), [1]IRONCLAD GRIT(T3 13/14) | [0]*RATTLER BANDIT 5/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 9` — (5,5-6,5) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 5 dmg; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 107 | 7 | `combat` | 197/240hp 24atk · [0]SNAP SHOT(T1 3/5), [1]IRONCLAD GRIT(T3 13/14) | [1]*DUST OUTLAW 118/118hp (3/9) | `move 4` — (2,1-2,2) 3C FIRE:IRONCLAD_GRIT | Cast IRONCLAD GRIT; Healed 43 HP; Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 53 dmg |
| 108 | 7 | `combat` | 240/240hp +22shd 24atk · [0]SNAP SHOT(T1 3/5), [1]IRONCLAD GRIT(T3 2/14) | [1]*DUST OUTLAW 118/118hp (0/9) | `move 3` — (4,3-5,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; Blocked 15 dmg |
| 109 | 7 | `combat` | 240/240hp +7shd 24atk · [0]SNAP SHOT(T1 1/5), [1]IRONCLAD GRIT(T3 2/14) | [1]*DUST OUTLAW 72/118hp (0/9) | `tmove 1 0` — (2,2-3,2) 3X ~24dmg | Dealt 24 dmg |
| 110 | 7 | `combat` | 240/240hp +7shd 24atk · [0]SNAP SHOT(T1 1/5), [1]IRONCLAD GRIT(T3 2/14) | [1]*DUST OUTLAW 48/118hp (3/9) | `tmove 1 8` — (5,2-6,2) 3C +3cactus | +1 EXTRA TURN |
| 111 | 7 | `combat` | 240/240hp +7shd 24atk · [0]SNAP SHOT(T1 1/5), [1]IRONCLAD GRIT(T3 5/14) | [1]*DUST OUTLAW 48/118hp (3/9) | `move 2` — (1,2-1,3) 4D +TURN | +1 EXTRA TURN |
| 112 | 7 | `combat` | 240/240hp +7shd 24atk · [0]SNAP SHOT(T1 1/5), [1]IRONCLAD GRIT(T3 5/14) | [1]*DUST OUTLAW 48/118hp (3/9) | `move 8` — (6,4-6,5) 3C +3cactus | Took 8 dmg (7 blocked) |
| 113 | 7 | `combat` | 232/240hp 24atk · [0]SNAP SHOT(T1 1/5), [1]IRONCLAD GRIT(T3 8/14) | [1]*DUST OUTLAW 48/118hp (3/9) | `tmove 1 2` — (3,6-4,6) 3X ~24dmg | Dealt 24 dmg; Took 33 dmg |
| 114 | 7 | `combat` | 199/240hp 24atk · [0]SNAP SHOT(T1 1/5), [1]IRONCLAD GRIT(T3 8/14) | [1]*DUST OUTLAW 24/118hp (7/9) | `move 8` — (4,3-5,3) 5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 24 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 115 | 7 | `bounty_draft` | 199/240hp 24atk · [0]SNAP SHOT(T1 1/5), [1]IRONCLAD GRIT(T3 8/14) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 8 (HP 199->240) |
| 116 | 8 | `combat` | 240/240hp 26atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 0/14) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 5` — (5,0-6,0) 3X ~26dmg | Dealt 26 dmg |
| 117 | 8 | `combat` | 240/240hp 26atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 0/14) | [0]*DYNAMITE KID 114/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 1` — (3,2-4,2) 3C +3cactus | (3,2-4,2) 3C +3cactus |
| 118 | 8 | `combat` | 240/240hp 26atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 3/14) | [0]*DYNAMITE KID 114/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 7` — (4,3-5,3) 3X ~26dmg | Dealt 26 dmg |
| 119 | 8 | `combat` | 240/240hp 26atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 3/14) | [0]*DYNAMITE KID 88/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `move 5` — (3,4-3,5) 3X ~26dmg | Dealt 26 dmg |
| 120 | 8 | `combat` | 240/240hp 26atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 3/14) | [0]*DYNAMITE KID 62/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 0` — (0,7-1,7) 3X ~26dmg | Dealt 26 dmg; Enemy cast DYNAMITE KID: TNT TOSS, DUST OUTLAW: SIX-SHOOTER; Took 45 dmg |
| 121 | 8 | `combat` | 195/240hp 26atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 3/14) | [0]*DYNAMITE KID 36/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 3` — (1,4-2,4) 4S +TURN | +1 EXTRA TURN |
| 122 | 8 | `combat` | 195/240hp 26atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 3/14) | [0]*DYNAMITE KID 36/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 4` — (2,5-3,5) 3G+5T +TURN +3gold | +1 EXTRA TURN |
| 123 | 8 | `combat` | 195/240hp 26atk · [0]SNAP SHOT(T1 3/5), [1]IRONCLAD GRIT(T3 3/14) | [0]*DYNAMITE KID 36/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 6` — (5,2-5,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 36 dmg; KO'd DYNAMITE KID; Took 16 dmg |
| 124 | 8 | `combat` | 179/240hp 26atk · [0]SNAP SHOT(T1 1/5), [1]IRONCLAD GRIT(T3 3/14) | [1]*DUST OUTLAW 124/124hp (0/9) | `tmove 1 4` — (3,5-4,5) 3C +3cactus | Took 16 dmg |
| 125 | 8 | `combat` | 163/240hp 26atk · [0]SNAP SHOT(T1 1/5), [1]IRONCLAD GRIT(T3 6/14) | [1]*DUST OUTLAW 124/124hp (0/9) | `move 3` — (1,4-2,4) 5S +TURN | +1 EXTRA TURN |
| 126 | 8 | `combat` | 163/240hp 26atk · [0]SNAP SHOT(T1 1/5), [1]IRONCLAD GRIT(T3 6/14) | [1]*DUST OUTLAW 124/124hp (0/9) | `move 5` — (4,2-4,3) 4D +TURN | Cast SNAP SHOT; Dealt 56 dmg; +1 EXTRA TURN |
| 127 | 8 | `combat` | 163/240hp 26atk · [0]SNAP SHOT(T1 2/5), [1]IRONCLAD GRIT(T3 9/14) | [1]*DUST OUTLAW 68/124hp (0/9) | `move 6` — (2,5-2,6) 4D+3C +TURN +3cactus | +1 EXTRA TURN |
| 128 | 8 | `combat` | 163/240hp 26atk · [0]SNAP SHOT(T1 2/5), [1]IRONCLAD GRIT(T3 12/14) | [1]*DUST OUTLAW 68/124hp (0/9) | `tmove 1 2` — (1,5-1,6) 3C FIRE:IRONCLAD_GRIT | Cast IRONCLAD GRIT; Healed 77 HP; Blocked 16 dmg |
| 129 | 8 | `combat` | 240/240hp +69shd 26atk · [0]SNAP SHOT(T1 2/5), [1]IRONCLAD GRIT(T3 1/14) | [1]*DUST OUTLAW 68/124hp (0/9) | `move 5` — (2,3-3,3) 3S+3T | Blocked 16 dmg |
| 130 | 8 | `combat` | 240/240hp +53shd 26atk · [0]SNAP SHOT(T1 2/5), [1]IRONCLAD GRIT(T3 1/14) | [1]*DUST OUTLAW 68/124hp (0/9) | `move 3` — (2,3-3,3) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; +1 EXTRA TURN |
| 131 | 8 | `combat` | 240/240hp +53shd 26atk · [0]SNAP SHOT(T1 1/5), [1]IRONCLAD GRIT(T3 4/14) | [1]*DUST OUTLAW 12/124hp (0/9) | `move 5` — (2,4-3,4) 4S +TURN | +1 EXTRA TURN |
| 132 | 8 | `combat` | 240/240hp +53shd 26atk · [0]SNAP SHOT(T1 1/5), [1]IRONCLAD GRIT(T3 4/14) | [1]*DUST OUTLAW 12/124hp (0/9) | `tmove 1 1` — (0,2-1,2) 3X ~26dmg | Dealt 12 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 133 | 8 | `bounty_draft` | 240/240hp +53shd 26atk · [0]SNAP SHOT(T1 1/5), [1]IRONCLAD GRIT(T3 4/14) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 9 (HP 240->240) |
| 134 | 9 | `combat` | 240/240hp 28atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 0/14) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 17` — (4,1-5,1) 5C +TURN +5cactus | +1 EXTRA TURN |
| 135 | 9 | `combat` | 240/240hp 28atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 10/14) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 5` — (3,3-3,4) 5S +TURN | +1 EXTRA TURN |
| 136 | 9 | `combat` | 240/240hp 28atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 13/14) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 3` — (2,4-3,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 137 | 9 | `combat` | 240/240hp 28atk · [0]SNAP SHOT(T1 4/5), [1]IRONCLAD GRIT(T3 13/14) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 1` — (0,3-0,4) 3C FIRE:IRONCLAD_GRIT | Cast SNAP SHOT, IRONCLAD GRIT; Dealt 106 dmg; +1 EXTRA TURN |
| 138 | 9 | `combat` | 240/240hp +94shd 28atk · [0]SNAP SHOT(T1 2/5), [1]IRONCLAD GRIT(T3 2/14) | [0]*DYNAMITE KID 40/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 5` — (4,2-4,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 40 dmg; KO'd DYNAMITE KID; Blocked 15 dmg |
| 139 | 9 | `combat` | 240/240hp +79shd 28atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 2/14) | [1]*RATTLER BANDIT 140/140hp (0/8) | `move 4` — (3,5-4,5) 3D+3T | Blocked 15 dmg |
| 140 | 9 | `combat` | 240/240hp +64shd 28atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 2/14) | [1]*RATTLER BANDIT 140/140hp (3/8) | `move 10` — (4,6-4,7) 3C +3cactus | (4,6-4,7) 3C +3cactus |
| 141 | 9 | `combat` | 240/240hp +64shd 28atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 5/14) | [1]*RATTLER BANDIT 140/140hp (3/8) | `tmove 1 0` — (0,4-1,4) 3S | Dealt 34 dmg |
| 142 | 9 | `combat` | 240/240hp +64shd 28atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 5/14) | [1]*RATTLER BANDIT 106/140hp (6/8) | `tmove 1 0` — (2,2-2,3) 3T | Blocked 34 dmg |
| 143 | 9 | `combat` | 240/240hp +30shd 28atk · [0]SNAP SHOT(T1 3/5), [1]IRONCLAD GRIT(T3 5/14) | [1]*RATTLER BANDIT 106/140hp (6/8) | `tmove 1 0` — (0,2-0,3) 3X ~28dmg | Dealt 28 dmg |
| 144 | 9 | `combat` | 240/240hp +30shd 28atk · [0]SNAP SHOT(T1 3/5), [1]IRONCLAD GRIT(T3 5/14) | [1]*RATTLER BANDIT 78/140hp (6/8) | `move 7` — (3,5-4,5) 3D | Blocked 15 dmg |
| 145 | 9 | `combat` | 240/240hp +15shd 28atk · [0]SNAP SHOT(T1 3/5), [1]IRONCLAD GRIT(T3 5/14) | [1]*RATTLER BANDIT 78/140hp (6/8) | `tmove 1 8` — (3,5-3,6) 3C +3cactus | Blocked 15 dmg |
| 146 | 9 | `combat` | 240/240hp 28atk · [0]SNAP SHOT(T1 3/5), [1]IRONCLAD GRIT(T3 8/14) | [1]*RATTLER BANDIT 78/140hp (6/8) | `move 3` — (1,2-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg |
| 147 | 9 | `combat` | 240/240hp 28atk · [0]SNAP SHOT(T1 1/5), [1]IRONCLAD GRIT(T3 8/14) | [1]*RATTLER BANDIT 11/140hp (6/8) | `tmove 1 0` — (3,1-4,1) 3S | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 148 | 9 | `combat` | 222/240hp 28atk · [0]SNAP SHOT(T1 1/5), [1]IRONCLAD GRIT(T3 8/14) | [1]*RATTLER BANDIT 11/140hp (0/8) | `tmove 1 1` — (3,6-4,6) 3T | Took 15 dmg |
| 149 | 9 | `combat` | 207/240hp 28atk · [0]SNAP SHOT(T1 1/5), [1]IRONCLAD GRIT(T3 8/14) | [1]*RATTLER BANDIT 11/140hp (0/8) | `tmove 1 1` — (4,4-4,5) 3S | (4,4-4,5) 3S |
| 150 | 9 | `combat` | 207/240hp 28atk · [0]SNAP SHOT(T1 1/5), [1]IRONCLAD GRIT(T3 8/14) | [1]*RATTLER BANDIT 11/140hp (3/8) | `tmove 1 2` — (1,5-1,6) 3X ~28dmg | Dealt 11 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 151 | 9 | `bounty_draft` | 207/240hp 28atk · [0]SNAP SHOT(T1 1/5), [1]IRONCLAD GRIT(T3 8/14) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 10 (HP 207->270) |
| 152 | 10 | `combat` | 270/270hp 28atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 0/14) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 1 5` — [target 1] (3,5-3,6) 3X ~28dmg | Targeted [1] RATTLER BANDIT; Dealt 28 dmg; Took 18 dmg |
| 153 | 10 | `combat` | 252/270hp 28atk · [0]SNAP SHOT(T1 3/5), [1]IRONCLAD GRIT(T3 0/14) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 118/146hp (0/8) | `move 3` — (5,1-6,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 154 | 10 | `combat` | 234/270hp 28atk · [0]SNAP SHOT(T1 1/5), [1]IRONCLAD GRIT(T3 0/14) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 51/146hp (0/8) | `tmove 1 2` — (2,3-3,3) 3C +3cactus | (2,3-3,3) 3C +3cactus |
| 155 | 10 | `combat` | 234/270hp 28atk · [0]SNAP SHOT(T1 1/5), [1]IRONCLAD GRIT(T3 3/14) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 51/146hp (0/8) | `tmove 1 2` — (3,4-4,4) 3S | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 85 dmg |
| 156 | 10 | `combat` | 149/270hp 28atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 1/14) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 51/146hp (4/8) | `tmove 1 7` — (3,3-3,4) 3X ~28dmg | Dealt 28 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 51 dmg |
| 157 | 10 | `combat` | 98/270hp 28atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 1/14) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 23/146hp (3/8) | `tmove 1 0` — (1,1-1,2) 3T | (1,1-1,2) 3T |
| 158 | 10 | `combat` | 98/270hp 28atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 1/14) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 23/146hp (6/8) | `tmove 1 0` — (1,2-2,2) 3S | (1,2-2,2) 3S |
| 159 | 10 | `combat` | 98/270hp 28atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 1/14) | [0]CANYON BRUTE 219/219hp (6/10) · [1]*RATTLER BANDIT 23/146hp (6/8) | `tmove 1 1` — (1,1-2,1) 3X ~28dmg+3G +3gold | Dealt 23 dmg; KO'd RATTLER BANDIT |
| 160 | 10 | `combat` | 98/270hp 28atk · [0]SNAP SHOT(T1 3/5), [1]IRONCLAD GRIT(T3 1/14) | [0]*CANYON BRUTE 219/219hp (6/10) | `move 5` — (5,0-6,0) 3S | Took 20 dmg |
| 161 | 10 | `combat` | 78/270hp 28atk · [0]SNAP SHOT(T1 3/5), [1]IRONCLAD GRIT(T3 1/14) | [0]*CANYON BRUTE 219/219hp (6/10) | `move 0` — (0,0-1,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg |
| 162 | 10 | `combat` | 78/270hp 28atk · [0]SNAP SHOT(T1 1/5), [1]IRONCLAD GRIT(T3 1/14) | [0]*CANYON BRUTE 152/219hp (6/10) | `move 1` — (0,4-0,5) 3T | (0,4-0,5) 3T |
| 163 | 10 | `combat` | 78/270hp 28atk · [0]SNAP SHOT(T1 4/5), [1]IRONCLAD GRIT(T3 1/14) | [0]*CANYON BRUTE 152/219hp (9/10) | `move 4` — (3,3-3,4) 4T +TURN | Dealt 34 dmg; +1 EXTRA TURN |
| 164 | 10 | `combat` | 78/270hp 28atk · [0]SNAP SHOT(T1 4/5), [1]IRONCLAD GRIT(T3 1/14) | [0]*CANYON BRUTE 118/219hp (9/10) | `move 0` — (0,3-0,4) 3D+3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg; Enemy cast CANYON BRUTE: HEAVY BLAST; Took 28 dmg |
| 165 | 10 | `combat` | 50/270hp 28atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 0/14) | [0]*CANYON BRUTE 51/219hp (0/10) | `move 0` — (0,2-1,2) 3S | Took 20 dmg |
| 166 | 10 | `combat` | 30/270hp 28atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 0/14) | [0]*CANYON BRUTE 51/219hp (0/10) | `move 0` — (0,1-0,2) 3X ~28dmg | Dealt 28 dmg |
| 167 | 10 | `combat` | 30/270hp 28atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 0/14) | [0]*CANYON BRUTE 23/219hp (3/10) | `move 7` — (4,6-5,6) 3D | (4,6-5,6) 3D |
| 168 | 10 | `combat` | 30/270hp 28atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 0/14) | [0]*CANYON BRUTE 23/219hp (3/10) | `tmove 0 2` — (4,4-5,4) 3S | (4,4-5,4) 3S |
| 169 | 10 | `combat` | 30/270hp 28atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 0/14) | [0]*CANYON BRUTE 23/219hp (6/10) | `tmove 0 0` — (2,6-3,6) 3X ~28dmg | Dealt 23 dmg; KO'd CANYON BRUTE; Cleared Lv 10 -> power_draft |
| 170 | 10 | `power_draft` | 30/270hp 28atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 0/14) | (wave cleared) | `pick 1` — Drafted QUICK DRAW (T2 star) | Drafted QUICK DRAW (T2 star); Started Lv 11 (HP 30->84) |
| 171 | 11 | `combat` | 84/270hp 28atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 0/14), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 9` — (5,3-6,3) 5X ~53dmg +TURN | Dealt 53 dmg; +1 EXTRA TURN |
| 172 | 11 | `combat` | 84/270hp 28atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 0/14), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 135/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `move 1` — (4,2-4,3) 3D | (4,2-4,3) 3D |
| 173 | 11 | `combat` | 84/270hp 28atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 0/14), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 135/188hp (3/9,3/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 4` — (4,3-5,3) 3X ~28dmg | Dealt 28 dmg |
| 174 | 11 | `combat` | 84/270hp 28atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 0/14), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 107/188hp (6/9,3/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 1` — (0,4-1,4) 3D | (0,4-1,4) 3D |
| 175 | 11 | `combat` | 84/270hp 28atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 0/14), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 107/188hp (6/9,3/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 4` — (3,2-4,2) 3T | Enemy cast BOUNTY HUNTER: SNIPE; Took 26 dmg |
| 176 | 11 | `combat` | 58/270hp 28atk · [0]SNAP SHOT(T1 0/5), [1]IRONCLAD GRIT(T3 0/14), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 107/188hp (0/9,3/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 0` — (1,6-2,6) 3G +3gold | Dealt 64 dmg; +1 EXTRA TURN |
| 177 | 11 | `combat` | 58/270hp 28atk · [0]SNAP SHOT(T1 3/5), [1]IRONCLAD GRIT(T3 0/14), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 43/188hp (0/9,3/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 3` — (2,1-3,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 43 dmg; KO'd BOUNTY HUNTER |
| 178 | 11 | `combat` | 58/270hp 28atk · [0]SNAP SHOT(T1 1/5), [1]IRONCLAD GRIT(T3 0/14), [2]QUICK DRAW(T2 0/10) | [1]*DUST OUTLAW 140/140hp (6/9) | `move 8` — (3,3-4,3) 4D +TURN | +1 EXTRA TURN |
| 179 | 11 | `combat` | 58/270hp 28atk · [0]SNAP SHOT(T1 1/5), [1]IRONCLAD GRIT(T3 0/14), [2]QUICK DRAW(T2 0/10) | [1]*DUST OUTLAW 140/140hp (6/9) | `tmove 1 6` — (3,4-4,4) 3X ~28dmg | Dealt 28 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 180 | 11 | `combat` | 38/270hp 28atk · [0]SNAP SHOT(T1 1/5), [1]IRONCLAD GRIT(T3 0/14), [2]QUICK DRAW(T2 0/10) | [1]*DUST OUTLAW 112/140hp (0/9) | `tmove 1 5` — (5,4-6,4) 3C +3cactus | Took 17 dmg |
| 181 | 11 | `combat` | 21/270hp 28atk · [0]SNAP SHOT(T1 1/5), [1]IRONCLAD GRIT(T3 3/14), [2]QUICK DRAW(T2 0/10) | [1]*DUST OUTLAW 112/140hp (0/9) | `move 1` — (0,5-1,5) 4D +TURN | +1 EXTRA TURN |
| 182 | 11 | `combat` | 21/270hp 28atk · [0]SNAP SHOT(T1 1/5), [1]IRONCLAD GRIT(T3 3/14), [2]QUICK DRAW(T2 0/10) | [1]*DUST OUTLAW 112/140hp (0/9) | `move 5` — (2,5-2,6) 4T +TURN | +1 EXTRA TURN |
| 183 | 11 | `combat` | 21/270hp 28atk · [0]SNAP SHOT(T1 1/5), [1]IRONCLAD GRIT(T3 3/14), [2]QUICK DRAW(T2 0/10) | [1]*DUST OUTLAW 112/140hp (0/9) | `move 11` — (3,6-3,7) 3X ~28dmg | Dealt 28 dmg; Took 17 dmg |
| 184 | 11 | `combat` | 4/270hp 28atk · [0]SNAP SHOT(T1 1/5), [1]IRONCLAD GRIT(T3 3/14), [2]QUICK DRAW(T2 0/10) | [1]*DUST OUTLAW 84/140hp (0/9) | `tmove 1 3` — (1,3-2,3) 3X ~28dmg | Dealt 28 dmg |
| 185 | 11 | `combat` | 4/270hp 28atk · [0]SNAP SHOT(T1 1/5), [1]IRONCLAD GRIT(T3 3/14), [2]QUICK DRAW(T2 0/10) | [1]*DUST OUTLAW 56/140hp (0/9) | `tmove 1 5` — (3,4-4,4) 3C +3cactus | Took 4 dmg; Defeated on Lv 11 |

<details>
<summary>Board States & Raw JSON Replies by Turn (185 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":5} -> move 5 | tok=876p(512c)+5o 435ms
  r0:XXDTCTGS r1:XTSCGXXG r2:GCCSTTST r3:GXGTXDXX r4:SSCGXXTD r5:CCTGCSGT r6:XSDSCGXG
#002 Lv01 T02 [combat] reply={"m":0} -> move 0 | tok=893p(512c)+5o 524ms
  r0:XDDGDCGG r1:XXDTDCGS r2:GTSTCTXG r3:GXGSGXST r4:SSCGXDTD r5:CCTGCSGT r6:XSDSCGXG
#003 Lv01 T03 [combat] reply={"m":0} -> move 0 | tok=858p(512c)+5o 559ms
  r0:XTCCGCGG r1:XXDSDCGS r2:GTSTCTXG r3:GXGDSXST r4:SSCTXDTD r5:CCTTCSGT r6:XSDSCGXG
#004 Lv01 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=832p(384c)+9o 524ms
  r0:XTTGSGSG r1:XXDSCDGS r2:GTSTCTXG r3:GXGDSXST r4:SSCTXDTD r5:CCTTCSGT r6:XSDSCGXG
#005 Lv01 T05 [combat] reply={"m":0} -> move 0 | tok=770p(384c)+5o 468ms
  r0:GCDGSXXD r1:TSTSCDSS r2:XXDTCTXG r3:GTSDSXST r4:GXGTXDTD r5:SSTTCSGT r6:XSDSCGXG
#006 Lv01 T06 [combat] reply={"m":0} -> move 0 | tok=819p(384c)+5o 504ms
  r0:TSXCSXXD r1:GCDXCDSS r2:TSTDCTXG r3:GTSGSXST r4:GXGSXDTD r5:SSTDCSGT r6:XSDSCGXG
#007 Lv01 T07 [combat] reply={"m":6} -> move 6 | tok=870p(384c)+5o 502ms
  r0:TSXSDDGD r1:GCDXTXXS r2:TSTDCDSG r3:GTSGTTST r4:GXGSXDTD r5:SSTDCSGT r6:XSDSCGXG
#008 Lv01 T08 [combat] reply={"m":4} -> move 4 | tok=920p(384c)+5o 477ms
  r0:TSXSXSDT r1:GCDXDDGD r2:TSTDTXXS r3:GTSGCDSG r4:GXGSXDSD r5:SSTDCSGT r6:XSDSCGXG
#009 Lv01 T09 [combat] reply={"m":4} -> move 4 | tok=902p(384c)+5o 500ms
  r0:TSGGXCDT r1:GCXSXSGD r2:TSTXTXXS r3:GTSGCDSG r4:GXGSXDSD r5:SSTDCSGT r6:XSDSCGXG
#010 Lv01 T09 [bounty_draft] reply={"p":2} -> pick 2 | tok=698p(384c)+5o 504ms
#011 Lv02 T01 [combat] reply={"m":8} -> move 8 | tok=885p(512c)+5o 496ms
  r0:TSSDCTSC r1:GGXXCXSD r2:DSTTGTTX r3:CSCDXTCG r4:TTCDDXCT r5:SGGTGDSD r6:SSCGCGTC
#012 Lv02 T02 [combat] reply={"m":1} -> move 1 | tok=940p(384c)+5o 502ms
  r0:TGCSSCSC r1:GSXGTTSD r2:DGSDCXTX r3:CSDXCTCG r4:TSSTGTCT r5:STXDXXSD r6:SSTTCGTC
#013 Lv02 T03 [combat] reply={"m":5} -> move 5 | tok=905p(384c)+5o 489ms
  r0:GSGXDTCC r1:TTCDTTSD r2:SCCDCCXX r3:CGXGCTCG r4:TTSXGCCT r5:TDSTDXSD r6:SDTTCGTC
#014 Lv02 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=770p(384c)+9o 500ms
  r0:DCGXSGSC r1:GSGDDXCD r2:TTCDTTSX r3:SGXGCCXG r4:TTSXGCCT r5:TDSTDXSD r6:SDTTCGTC
#015 Lv02 T05 [combat] reply={"m":0} -> move 0 | tok=784p(384c)+5o 488ms
  r0:GCGXSGSC r1:DSGDDXCD r2:XTCDTTSX r3:SCXGCCXG r4:DTSXGCCT r5:DDSTDXSD r6:GDTTCGTC
#016 Lv02 T06 [combat] reply={"m":2} -> move 2 | tok=871p(384c)+5o 508ms
  r0:TDXDTSCX r1:GSTDTTGX r2:GXTGDXXG r3:TCCXTCDG r4:TTSGXSDT r5:CGDTGSXD r6:XSCGDTSX
#017 Lv02 T07 [combat] reply={"m":0} -> move 0 | tok=872p(384c)+5o 499ms
  r0:TDXDXSXD r1:GSTDTSCX r2:GXTGSDGG r3:TCCSSCDG r4:TTSGTSDT r5:CGDTGSXD r6:XSCGDTSX
#018 Lv02 T08 [combat] reply={"m":3} -> move 3 | tok=783p(384c)+5o 564ms
  r0:TDXDGSTD r1:GSTDSTTX r2:GXTGCGCG r3:TCCSXCXG r4:TTSGTSCT r5:CGDTGSXD r6:XSCGDTSX
#019 Lv02 T09 [combat] reply={"m":0} -> move 0 | tok=786p(384c)+5o 521ms
  r0:TDXDSSTD r1:GSTCDDTX r2:GXTDGCCG r3:TCCDSDXG r4:TTSGCDCT r5:CGDSXSXD r6:XSCGDCTX
#020 Lv02 T10 [combat] reply={"m":3} -> move 3 | tok=817p(384c)+5o 487ms
  r0:TCCGXCTD r1:GDXTSSTX r2:GSTXGCCG r3:TXTTSDXG r4:TTSGCDCT r5:CGDSXSXD r6:XSCGDCTX
#021 Lv02 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=742p(384c)+9o 502ms
  r0:GSTDXCTD r1:TCCGSSTX r2:GDXTGCCG r3:GSTXSDXG r4:TXSGCDCT r5:CGDSXSXD r6:XSCGDCTX
#022 Lv02 T12 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=760p(384c)+9o 508ms
  r0:DSTDXCTD r1:SCCGSSTX r2:CDXTGCCG r3:GSTXSDXG r4:GXSGCDCT r5:CGDSXSXD r6:XSCGDCTX
#023 Lv02 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=755p(384c)+9o 480ms
  r0:CGCDXCTD r1:GSTGSSTX r2:XCCTGCCG r3:TDXXSDXG r4:DXTGCDCT r5:CCDSXSXD r6:XSCGDCTX
#024 Lv02 T13 [bounty_draft] reply={"p":2} -> pick 2 | tok=695p(384c)+5o 511ms
#025 Lv03 T01 [combat] reply={"m":2} -> move 2 | tok=842p(384c)+5o 534ms
  r0:TDCSTGDC r1:SGTSXDST r2:SSDGTGCT r3:GCDCSTXS r4:CGSTSXXT r5:TDTCGTCX r6:XDTTDSGX
#026 Lv03 T02 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=803p(384c)+9o 485ms
  r0:TDCSTGCC r1:SGTSXGDC r2:SSDGTDSG r3:GCDCSGCD r4:CGSTSTXC r5:TDTCGXCT r6:XDTTDSGS
#027 Lv03 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=881p(384c)+9o 454ms
  r0:CGGDTGCC r1:TDDCXGDC r2:CTXDTDSG r3:TTDSGGCD r4:CGCTSTXC r5:TGCCGXCT r6:XDGTDSGS
#028 Lv03 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=819p(384c)+9o 524ms
  r0:CGGXTGCC r1:TXGCXGDC r2:CSXDTDSG r3:TCDSGGCD r4:CGCTSTXC r5:TTCCGXCT r6:XTDTDSGS
#029 Lv03 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=819p(384c)+9o 534ms
  r0:SGGXTSCC r1:DXGCXGDC r2:CSXDTTSG r3:CTDSGDCD r4:TGCTSTXC r5:TTCCGXCT r6:XTDTDSGS
#030 Lv03 T06 [combat] reply={"m":0} -> move 0 | tok=796p(384c)+5o 545ms
  r0:SSGXTSCC r1:DGGCXGDC r2:CDXDTTSG r3:CGDSGDCD r4:GGCTSTXC r5:TXCCGXCT r6:XSDTDSGS
#031 Lv03 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=771p(384c)+9o 494ms
  r0:SXTXTSCC r1:DTCCXGDC r2:CXDDTTSG r3:CSDSGDCD r4:GDCTSTXC r5:TXCCGXCT r6:XSDTDSGS
#032 Lv03 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=857p(384c)+9o 606ms
  r0:SGCCTSCC r1:DCGDXGDC r2:CTTCTTSG r3:CXDDGDCD r4:GSTSSTXC r5:TXCTGXCT r6:XSDTDSGS
#033 Lv03 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=814p(384c)+9o 551ms
  r0:SSGXTSCC r1:DGGTTSDC r2:CTCDXGSG r3:CXDDGDCD r4:GSTSSTXC r5:TXCTGXCT r6:XSDTDSGS
#034 Lv03 T10 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=889p(384c)+9o 536ms
  r0:SSGXTDDC r1:DGGTTCGC r2:CTCDXTCG r3:CXDDGDCD r4:GSTSSTDX r5:TXCTGXGT r6:XSDTDSGS
#035 Lv03 T11 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=837p(384c)+9o 510ms
  r0:DGSDTCXC r1:DGGCDXGC r2:CTGXTCCG r3:CXCDXDCD r4:GTDDGTDX r5:TXCTGXGT r6:XSDTDSGS
#036 Lv03 T12 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=982p(384c)+9o 609ms
  r0:DGSGSDSX r1:DGGDTDXC r2:CTGCDCGC r3:CXCDTCCG r4:GTDDGTCX r5:TXCTGXGT r6:XSDTDSGS
#037 Lv03 T13 [combat] reply={"m":7,"t":0} -> tmove 0 7 | tok=946p(384c)+9o 1078ms
  r0:DGSGSDSX r1:DGGSTDXC r2:CTGDCCGC r3:CXCXTCCG r4:GTDGGTCX r5:TXCTGXGT r6:XSDTDSGS
#038 Lv03 T14 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=884p(384c)+9o 509ms
  r0:DGSGTTSX r1:DGGSSDCC r2:CTGDTDXG r3:CXCXTCSG r4:GTDGGTXX r5:TXCTGXGT r6:XSDTDSGS
#039 Lv03 T15 [combat] reply={"m":1} -> move 1 | tok=860p(384c)+5o 466ms
  r0:DDSCSTTS r1:DGSGCXGX r2:CTGDGGCC r3:CXCXDSXG r4:GTDGGCSG r5:TXCTGTGT r6:XSDTDSGS
#040 Lv03 T16 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=783p(384c)+9o 540ms
  r0:DDCXXTTS r1:DGSCSTGX r2:CTSDCXCC r3:CXCXDSXG r4:GTDGGCSG r5:TXCTGTGT r6:XSDTDSGS
#041 Lv03 T17 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=740p(384c)+9o 476ms
  r0:DDCXXCSS r1:DGSCSTTC r2:CTSDXTXS r3:CXCXDSXC r4:GTDGGCSS r5:TXCTGTGT r6:XSDTDSGS
#042 Lv03 T18 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=799p(384c)+9o 588ms
  r0:DDCGGSXX r1:DGSCSDSS r2:CTSDXTTC r3:CXCXDXXS r4:GTDGGCXC r5:TXCTGTGT r6:XSDTDSGS
#043 Lv03 T18 [bounty_draft] reply={"p":2} -> pick 2 | tok=705p(384c)+5o 502ms
#044 Lv04 T01 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=869p(384c)+9o 502ms
  r0:SCXCTXXG r1:CXCTDSSC r2:SGTDCSGX r3:XGTGTXXG r4:GSSGCDXT r5:DTSDTCCT r6:TDCTGCCS
#045 Lv04 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=868p(384c)+9o 501ms
  r0:SCXCTDXS r1:CXCTDXGG r2:SGTDCSXC r3:XGTGTXSC r4:GSSGCDDT r5:DTSDTCCT r6:TDCTGCCS
#046 Lv04 T03 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=870p(384c)+9o 496ms
  r0:SGXTTDSS r1:CXGCDGXG r2:SGXDCSGC r3:XGXGTXSC r4:GSSGCDDT r5:DTSDTCCT r6:TDCTGCCS
#047 Lv04 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=890p(384c)+9o 495ms
  r0:SCXCXDSS r1:CDCCDGXG r2:STGDCSGC r3:XCTGTXSC r4:GSSGCDDT r5:DTSDTCCT r6:TDCTGCCS
#048 Lv04 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=828p(384c)+9o 506ms
  r0:CDXCXDSS r1:SDXCDGXG r2:STGDCSGC r3:XCTGTXSC r4:GSSGCDDT r5:DTSDTCCT r6:TDCTGCCS
#049 Lv04 T06 [combat] reply={"m":3} -> move 3 | tok=851p(384c)+5o 520ms
  r0:CDXCXCXC r1:SDXCDDGS r2:STGDCXDC r3:XCTGTXTC r4:GSSGCDDT r5:DTSDTCCT r6:TDCTGCCS
#050 Lv04 T07 [combat] reply={"m":0} -> move 0 | tok=850p(384c)+5o 467ms
  r0:CDXTXDTD r1:SDXTDCXG r2:STDGCDGS r3:XCTCTXDG r4:GSSCCXCC r5:DTSDTDDS r6:TDCTGCCS
#051 Lv04 T08 [combat] reply={"m":3} -> move 3 | tok=948p(384c)+5o 481ms
  r0:CDXDTTXT r1:SDXTXCTD r2:STDTCXXG r3:XCTGCDGS r4:GSSCTSDG r5:DTSDTSDS r6:TDCTGCCS
#052 Lv04 T09 [combat] reply={"m":1} -> move 1 | tok=937p(384c)+5o 496ms
  r0:CDXDTSDX r1:SDXTXCXD r2:STDTCXXG r3:XCTGCDGS r4:GSSCTSDG r5:DTSDTSDS r6:TDCTGCCS
#053 Lv04 T09 [bounty_draft] reply={"p":0} -> pick 0 | tok=705p(384c)+5o 417ms
#054 Lv05 T01 [combat] reply={"m":6} -> move 6 | tok=891p(384c)+5o 496ms
  r0:DDCSGGDG r1:CXCCXCXX r2:XGDXTCCX r3:DDCGDDST r4:TGTDXTXS r5:TDGCDTTX r6:XTTSDGDC
#055 Lv05 T02 [combat] reply={"m":2} -> move 2 | tok=887p(384c)+5o 494ms
  r0:DDCSTGDG r1:CXCCDCXX r2:XGDXGCCX r3:DDCGSDST r4:TGTXGTXS r5:TDGCXTTX r6:XTTSTGDC
#056 Lv05 T03 [combat] reply={"m":1} -> move 1 | tok=872p(384c)+5o 511ms
  r0:GGCDTGDG r1:DDSSDCXX r2:CDGCGCCX r3:XXSXSDST r4:TGTXGTXS r5:TDGCXTTX r6:XTTSTGDC
#057 Lv05 T04 [combat] reply={"m":8} -> move 8 | tok=902p(384c)+5o 467ms
  r0:TCXDTGDG r1:XGCSDCXX r2:XDSCGCCX r3:TDGSSDST r4:GGTXGTXS r5:DDGCXTTX r6:CXTSTGDC
#058 Lv05 T05 [combat] reply={"m":7} -> move 7 | tok=874p(384c)+5o 500ms
  r0:TCXDXCCD r1:XGCSTCDT r2:XDSCDSDX r3:TDGSGGCT r4:GGTXSDSS r5:DDGCGTXX r6:CXTSXGDC
#059 Lv05 T06 [combat] reply={"m":7} -> move 7 | tok=925p(384c)+5o 493ms
  r0:TCXDXTCS r1:XGCSTCXC r2:XDSCDCDT r3:TDGSGSCX r4:GGTXDGCT r5:DDGCGTXX r6:CXTSXGDC
#060 Lv05 T07 [combat] reply={"m":6} -> move 6 | tok=1025p(384c)+5o 499ms
  r0:TXSGXTCS r1:XTXGTCXC r2:XDXDDCDT r3:TCGSGSCX r4:GGTXDGCT r5:DGGCGTXX r6:CXTSXGDC
#061 Lv05 T08 [combat] reply={"m":10} -> move 10 | tok=1064p(384c)+5o 494ms
  r0:TTSDGTGT r1:DTXGTSCS r2:DDXGXCSC r3:TCGSGSCX r4:GGTXDGXT r5:DGGCGTXX r6:CXTSXGDC
#062 Lv05 T09 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=932p(384c)+9o 499ms
  r0:XDXDGTXT r1:TTSGTSCS r2:DTXGXCDC r3:DDXSGSGC r4:TCGXDGCT r5:DGTCGTSX r6:CXTSXGDC
#063 Lv05 T10 [combat] reply={"m":5} -> move 5 | tok=865p(384c)+5o 505ms
  r0:XDCDGTXT r1:TTSCTSCS r2:DTTGXCDC r3:DDXTSSGC r4:TCSDDGCT r5:DGTCGTSX r6:CXTSXGDC
#064 Lv05 T11 [combat] reply={"m":0} -> move 0 | tok=791p(384c)+5o 500ms
  r0:DDCDGTXD r1:XTSCTSSG r2:DTTGXCDD r3:XDXTSSGT r4:TCSDDGCT r5:TGTCGTSX r6:CXTSXGDC
#065 Lv05 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=757p(384c)+9o 514ms
  r0:GGXCGDXD r1:XGSCTSSG r2:DSTGXXDD r3:XDXTSTGT r4:TCSDDSCT r5:TGTCTCSX r6:CXTSXSDC
#066 Lv05 T13 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=830p(384c)+9o 473ms
  r0:GGXCGGCT r1:XGSCTXXD r2:DSTGXGSG r3:XDXTSGGT r4:TCSDDSCT r5:TGTCTXCX r6:CXTSXTDC
#067 Lv05 T14 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=923p(384c)+9o 501ms
  r0:GGXGSGDX r1:XGSSCGDT r2:DSTTCXXD r3:XDXCXGGT r4:TCSDDSDT r5:TGTCTXTX r6:CXTSXTDC
#068 Lv05 T15 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=873p(384c)+9o 519ms
  r0:GTCDSGGX r1:XGTXCSCT r2:DSTXXDCD r3:XDXTCSGT r4:TCSDDSDT r5:TGTCTXTX r6:CXTSXTDC
#069 Lv05 T16 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=850p(384c)+9o 485ms
  r0:GTSCSGGC r1:XGSXCSCD r2:DSCTXDCD r3:XDCDCSGX r4:TCSDDSDT r5:TGTCTXXD r6:CXTSXTDC
#070 Lv05 T17 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=831p(384c)+9o 492ms
  r0:GTSCTCCG r1:XGSXSTDC r2:DSCTCGGD r3:XDCDXSCD r4:TCSDCDCX r5:TGTCSSGT r6:CXTSTTDC
#071 Lv05 T18 [combat] reply={"m":11} -> move 11 | tok=926p(384c)+5o 519ms
  r0:GTGDTCCG r1:XGTXSTDC r2:DCTDCGGD r3:XDCCXSCD r4:TCSXCDCX r5:TGTCSSGT r6:CXTSTTDC
#072 Lv05 T19 [combat] reply={"m":6} -> move 6 | tok=945p(384c)+5o 531ms
  r0:GGTTXDCG r1:XDXDTCDC r2:DXTDSTGD r3:XGTXCGCD r4:TTSCXSCX r5:TGTXCDGT r6:CXTCTTDC
#073 Lv05 T20 [combat] reply={"m":9} -> move 9 | tok=943p(384c)+5o 538ms
  r0:XDXTXDCG r1:GGTDTCDC r2:XDGDSTGD r3:DXTXCGCD r4:XGXCXSCX r5:TGTXCDGT r6:CXSCTTDC
#074 Lv05 T21 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=786p(384c)+9o 484ms
  r0:CXGXSDCG r1:TXDXSCDC r2:DDCGCTGD r3:CSCTXGCD r4:CGGDTSCX r5:TGXDSDGT r6:CXSCTTDC
#075 Lv05 T22 [combat] reply={"m":0} -> move 0 | tok=801p(384c)+5o 492ms
  r0:TGSXSCSS r1:CXGXSDDG r2:TXCGCTGD r3:CSCTXGCD r4:CGGDTSCX r5:TGXDSDGT r6:CXSCTTDC
#076 Lv05 T23 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=829p(384c)+9o 512ms
  r0:TGSXTXST r1:CXGXSDGG r2:TXCGCTGT r3:CSCTXGCG r4:CGGDTSCX r5:TGXDSDGT r6:CXSCTTDC
#077 Lv05 T24 [combat] reply={"m":9} -> move 9 | tok=906p(384c)+5o 480ms
  r0:GGSXTXST r1:XGGXSDGG r2:GXCGCTGT r3:SSCTXGCG r4:DGGDTSCX r5:CGXDSDGT r6:CXSCTTDC
#078 Lv05 T25 [combat] reply={"m":0} -> move 0 | tok=852p(384c)+5o 501ms
  r0:GGSTCSDT r1:XGGXSDCG r2:GXCGCTGT r3:SSCTXGSC r4:DGGDTSCX r5:CGXDSDGT r6:CXSCTTDC
#079 Lv05 T26 [combat] reply={"m":13} -> move 13 | tok=959p(384c)+5o 518ms
  r0:CSCGGXSD r1:DXCDSCXT r2:DCGSCXTG r3:TGGXDCCS r4:CSTDCTTX r5:TXSSTDTS r6:SSDSTSCG
#080 Lv05 T27 [combat] reply={"m":2} -> move 2 | tok=914p(384c)+5o 585ms
  r0:XCXDGXSD r1:CSCGSCXT r2:DXCDCXTG r3:DCGSDCCS r4:TGGXCTTX r5:CSTDTDTS r6:TXDSTSCG
#081 Lv05 T28 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=836p(384c)+9o 496ms
  r0:XCXDGSTD r1:CSCGGSCT r2:DXCDSTDG r3:DCGSDXXS r4:TGGXCTSX r5:CSTDTDCS r6:TXDSTSCG
#082 Lv05 T29 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=905p(384c)+9o 505ms
  r0:DXGDGCXS r1:XSXGGSTD r2:DXCDSSCT r3:DCGSDTDG r4:TGGXCTSS r5:CSTDTDCS r6:TXDSTSCG
#083 Lv05 T29 [power_draft] reply={"p":1} -> pick 1 | tok=738p(384c)+5o 474ms
#084 Lv06 T01 [combat] reply={"m":1} -> move 1 | tok=1005p(384c)+5o 517ms
  r0:TDGGXXGC r1:DGCXDCTC r2:SDDSTGCX r3:CXCXGXCX r4:TTXTSCGD r5:TCDDSXTC r6:DDTGTDCX
#085 Lv06 T02 [combat] reply={"m":12} -> move 12 | tok=1078p(384c)+5o 478ms
  r0:TDDTCCGC r1:DDGGDCTC r2:SGCGTGCX r3:CDDSGXCX r4:TTCTSCGD r5:TCDDSXTC r6:DDTGTDCX
#086 Lv06 T03 [combat] reply={"m":7} -> move 7 | tok=1051p(384c)+5o 496ms
  r0:STSXCDGC r1:TDTSGCTC r2:SGCDSGCX r3:CDDTSCCX r4:TTCTDCGD r5:TCDDTXTC r6:DDTGTDCX
#087 Lv06 T04 [combat] reply={"m":3} -> move 3 | tok=988p(384c)+5o 412ms
  r0:STSXCXGC r1:TDTSGSTC r2:SGCDSGGX r3:CDDTSCCX r4:TTCTDDGD r5:TCDDTXTC r6:DDTGTDCX
#088 Lv06 T05 [combat] reply={"m":0} -> move 0 | tok=1015p(384c)+5o 504ms
  r0:STCTDDXC r1:TDTTGTGC r2:SGCDCSTX r3:CDDTSCCX r4:TTCTDDGD r5:TCDDTXTC r6:DDTGTDCX
#089 Lv06 T06 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=993p(384c)+9o 494ms
  r0:XTDCDDXC r1:SDCTGTGC r2:SGCDCSTX r3:CDDTSCCX r4:TTCTDDGD r5:TCDDTXTC r6:DDTGTDCX
#090 Lv06 T07 [combat] reply={"m":3} -> move 3 | tok=969p(384c)+5o 474ms
  r0:XTDCTSGD r1:SDCTDDCC r2:SGCDGTGS r3:CDDTSSTC r4:TTCTDDGD r5:TCDDTXTC r6:DDTGTDCX
#091 Lv06 T08 [combat] reply={"m":3} -> move 3 | tok=843p(384c)+5o 425ms
  r0:CGGCTSGD r1:DTXTDDCC r2:XTCDGTGS r3:SDXTSSTC r4:SGCCDDGD r5:CDXDTXTC r6:TCCGTDCX
#092 Lv06 T09 [combat] reply={"m":8} -> move 8 | tok=977p(384c)+5o 488ms
  r0:CXDGTGDG r1:CGGCSTGC r2:DTXTTSCS r3:XTCTGTGC r4:SDXCSSTG r5:SGCDTXTC r6:TDXGTDCX
#093 Lv06 T10 [combat] reply={"m":6} -> move 6 | tok=930p(384c)+5o 489ms
  r0:CGXCTDDG r1:CXDDTGGC r2:DTXCSTSX r3:XTCTGSGG r4:SDXCSSTG r5:SGCDTXTC r6:TDXGTDCX
#094 Lv06 T11 [combat] reply={"m":2} -> move 2 | tok=854p(384c)+5o 509ms
  r0:CGDGXGDG r1:CGDSSTCG r2:DTXDCXDC r3:XTCDXTSX r4:SDXXGSTG r5:SGCDDXTC r6:TDXGCDCX
#095 Lv06 T12 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=821p(384c)+9o 511ms
  r0:CDCXTGDG r1:CGDTDTCG r2:DTDSCSDC r3:XTXSGTSX r4:SDCGGSTG r5:SGCSDXTC r6:TDXGCDCX
#096 Lv06 T13 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=864p(384c)+9o 484ms
  r0:CDCTTXDG r1:CGDGDCTG r2:DTDXCSSC r3:XTXXGGDX r4:SDCTGTCG r5:SGCGDXDC r6:TDXGCDCX
#097 Lv06 T13 [bounty_draft] reply={"p":0} -> pick 0 | tok=723p(384c)+5o 479ms
#098 Lv07 T01 [combat] reply={"m":1} -> move 1 | tok=992p(384c)+5o 500ms
  r0:XTDTTSGG r1:CCGCSSTG r2:SCXDTDTD r3:XGSCSTSD r4:CDSSCDXX r5:GSXXSSXG r6:TSCXCGSC
#099 Lv07 T02 [combat] reply={"m":4} -> move 4 | tok=991p(384c)+5o 489ms
  r0:DXGTTSSG r1:XTDGSSCG r2:SCXDTDCD r3:XGSCSSGD r4:CDSSCDXX r5:GSXXSSXG r6:TSCXCGSC
#100 Lv07 T03 [combat] reply={"m":0} -> move 0 | tok=889p(384c)+5o 504ms
  r0:DXXTDSSG r1:XTGTTXCG r2:SCDGSTCD r3:XGXDTDGD r4:CDSCCDXX r5:GSXXSSXG r6:TSCXCGSC
#101 Lv07 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=862p(384c)+9o 426ms
  r0:GTCXGCSG r1:DTGTCSCG r2:SCDTXXCD r3:XGXGSSGD r4:CDSCCDXX r5:GSXXSSXG r6:TSCXCGSC
#102 Lv07 T05 [combat] reply={"m":0} -> move 0 | tok=871p(384c)+5o 501ms
  r0:GTCGTSGG r1:DTGTGSSG r2:SCDTXXCD r3:XGXGSSGD r4:CDSCCDXX r5:GSXXSSXG r6:TSCXCGSC
#103 Lv07 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=884p(384c)+9o 472ms
  r0:GTCTSCGG r1:DTCDCGSG r2:SCDXGXCD r3:XGXGSTGD r4:CDSCCDXX r5:GSXXSSXG r6:TSCXCGSC
#104 Lv07 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=884p(384c)+9o 524ms
  r0:GTCTXSSC r1:DTCDCXSG r2:SCDXGGXD r3:XGXGSTGD r4:CDSCCDXX r5:GSXXSSXG r6:TSCXCGSC
#105 Lv07 T08 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=1001p(384c)+9o 486ms
  r0:GTCTTSGC r1:DTCDGCCG r2:SCDXXSCD r3:XGXGCXDD r4:CDSCSTCX r5:GSXXCDGG r6:TSCXCGDC
#106 Lv07 T09 [combat] reply={"m":9,"t":0} -> tmove 0 9 | tok=978p(384c)+9o 502ms
  r0:GTCTGDSC r1:DTCDDSGG r2:SCDXSSCD r3:XGXGTXDD r4:CDSSTTCX r5:GSXXGDGG r6:TSCXXGDC
#107 Lv07 T10 [combat] reply={"m":4} -> move 4 | tok=956p(384c)+5o 461ms
  r0:GTCTCSXT r1:DTCDGDSC r2:SCDXDSGG r3:XGXGSSCD r4:CDSSTXDD r5:GSXXTTCX r6:TSCXXDDC
#108 Lv07 T11 [combat] reply={"m":3} -> move 3 | tok=899p(384c)+5o 503ms
  r0:GGCDGTCG r1:DSXCCSXT r2:STTGXDSC r3:XDDGTXCD r4:CGXXSXDD r5:GDXGTTCX r6:TSCXTDDC
#109 Lv07 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=884p(384c)+9o 524ms
  r0:GTSTGDCG r1:DGCSCSXT r2:SSXDDXSC r3:XTTSTTCD r4:CGXCSSDD r5:GDXXTTCX r6:TSCXTDDC
#110 Lv07 T13 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=978p(384c)+9o 481ms
  r0:GSDSSGTG r1:DGGDXDCT r2:SSTSDSXC r3:XTCDXXSD r4:CGCCXTCD r5:GDTXGSDX r6:TSCXCTCC
#111 Lv07 T14 [combat] reply={"m":2} -> move 2 | tok=1019p(384c)+5o 483ms
  r0:SDXDSGTG r1:GSDSXDCT r2:DGCDDSXC r3:XTDDXXSD r4:CGGCXTCD r5:GDTXGSDX r6:TSTXCTCC
#112 Lv07 T15 [combat] reply={"m":8} -> move 8 | tok=931p(384c)+5o 494ms
  r0:SDXXSGTG r1:GSSCXDCT r2:DGCGDSXC r3:XTDSXXSD r4:CGGCXTCD r5:GDTXGSDX r6:TSTXCTCC
#113 Lv07 T16 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=885p(384c)+9o 504ms
  r0:SDXTDXXD r1:GSSXGCTG r2:DGCCTGCT r3:XTDGTDXC r4:CGGCXXSD r5:GDTGDTCD r6:TSTXTSDX
#114 Lv07 T17 [combat] reply={"m":8} -> move 8 | tok=972p(384c)+5o 504ms
  r0:SDXCCXTS r1:GSXDXXTD r2:DGSGTSXG r3:XTDGSGXC r4:CGGCSGSD r5:GDTGTDCD r6:TSTXGSDX
#115 Lv07 T17 [bounty_draft] reply={"p":0} -> pick 0 | tok=731p(384c)+5o 472ms
#116 Lv08 T01 [combat] reply={"m":5} -> move 5 | tok=936p(384c)+5o 524ms
  r0:CCSDSDCX r1:GTCTXXGT r2:TTGDGSGS r3:XDGTSCCT r4:XGDXCXTG r5:SDDGCSSD r6:XCXCSXTD
#117 Lv08 T02 [combat] reply={"m":1} -> move 1 | tok=898p(384c)+5o 482ms
  r0:DGSDSDCX r1:XXGTXXGT r2:SXGDGSGS r3:CCSTSCCT r4:GTCXCXTG r5:TTDGCSSD r6:SCXCSXTD
#118 Lv08 T03 [combat] reply={"m":7} -> move 7 | tok=937p(384c)+5o 496ms
  r0:TTSSTCGX r1:DGSTDDCT r2:XXGDSXGS r3:SXGTDSGT r4:GTSXSSCG r5:TTDGXXTD r6:SCXCGXTD
#119 Lv08 T04 [combat] reply={"m":5} -> move 5 | tok=933p(384c)+5o 476ms
  r0:TTSSCXGX r1:DGSSXCCT r2:XXGTXDGS r3:SXGSGXGT r4:GTSTTSCG r5:TTDGSSTD r6:SCXCGXTD
#120 Lv08 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=907p(384c)+9o 520ms
  r0:TTDDSSCX r1:DGDGGXXT r2:XXSSDDTS r3:SXGTTGDT r4:GSGSCSCG r5:TTDGSSTD r6:SCXCGXTD
#121 Lv08 T06 [combat] reply={"m":3} -> move 3 | tok=1024p(384c)+5o 464ms
  r0:TTDDCSTC r1:DGDGSTST r2:XXSSGSCS r3:SXGTTGTT r4:GSGSCSCG r5:TTDGSSTD r6:SCXCGXTD
#122 Lv08 T07 [combat] reply={"m":4} -> move 4 | tok=979p(384c)+5o 504ms
  r0:TTCSXSTC r1:DGDDCSST r2:XXDGGTCS r3:SXGTTGTT r4:GSGSCSCG r5:TTDGSSTD r6:SCXCGXTD
#123 Lv08 T08 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=950p(384c)+9o 519ms
  r0:TTCGXDDT r1:DGDDGCTC r2:XXDSXTST r3:SXGDCXCS r4:GSGSCXCG r5:TTDGSGTD r6:SCXCGXTD
#124 Lv08 T09 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=880p(384c)+9o 490ms
  r0:TTSGXDCD r1:DGTDXSGT r2:XXSSGGDC r3:SXCDXCTT r4:GSDSCDCG r5:TTDDSTTD r6:SCXCGGTD
#125 Lv08 T10 [combat] reply={"m":3} -> move 3 | tok=931p(384c)+5o 494ms
  r0:TTSGSCSD r1:DGTDSDDT r2:XXSSTSSC r3:SXCDGGCT r4:GSDSXDCG r5:TTDDSTGD r6:SCXCGGDD
#126 Lv08 T11 [combat] reply={"m":5} -> move 5 | tok=908p(384c)+5o 470ms
  r0:TTGSGDXC r1:DGSGSCST r2:XXTDTDDC r3:SXCDGGCT r4:GSDSXDCG r5:TTDDSTGD r6:SCXCGGDD
#127 Lv08 T12 [combat] reply={"m":6} -> move 6 | tok=983p(384c)+5o 514ms
  r0:TGCGTSXC r1:DTCSSDST r2:XGTSTCDC r3:SXGTSDCT r4:GXCCXDCG r5:TTDGSTGD r6:SCXCGGDD
#128 Lv08 T13 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=1023p(384c)+9o 501ms
  r0:TGCGTSGC r1:DTCSSTCT r2:XGTSTCDC r3:SXGTSCXT r4:GXCCXSSG r5:TTDGSTGD r6:SCXCGGDD
#129 Lv08 T14 [combat] reply={"m":5} -> move 5 | tok=1041p(384c)+5o 473ms
  r0:TTCGTTGC r1:DXCSSCTT r2:GCTSTXDC r3:SGGTSSXT r4:GTCCXSSG r5:TTDGSTGD r6:SCXCGGDD
#130 Lv08 T15 [combat] reply={"m":3} -> move 3 | tok=1075p(384c)+5o 666ms
  r0:TTGGSTXS r1:DXCDDTDC r2:GCCGTDSC r3:SGGSGTGT r4:GTCCTCDG r5:TTDGSTGD r6:SCXCGGDD
#131 Lv08 T16 [combat] reply={"m":5} -> move 5 | tok=1007p(384c)+5o 425ms
  r0:TXTDGSXS r1:DTXCGGDC r2:GXXGSCSC r3:SCSSTSGT r4:GTGCTCDG r5:TTDGSTGD r6:SCXCGGDD
#132 Lv08 T17 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=980p(384c)+9o 518ms
  r0:TXXGDTXS r1:DTTDGSDC r2:GXXCGGSC r3:SCXGTCGT r4:GTGCTCDG r5:TTDGSTGD r6:SCXCGGDD
#133 Lv08 T17 [bounty_draft] reply={"p":2} -> pick 2 | tok=731p(384c)+5o 494ms
#134 Lv09 T01 [combat] reply={"m":17} -> move 17 | tok=1130p(384c)+5o 537ms
  r0:XCCTXSXD r1:CTCGSDGD r2:XCGSSGSC r3:SCXGCCTT r4:STCCSTCD r5:XCGSSDCC r6:CXGTDDTX
#135 Lv09 T02 [combat] reply={"m":5} -> move 5 | tok=1002p(384c)+5o 430ms
  r0:TDGXXSXD r1:XDSTSDGD r2:XXCGSGSC r3:SSGSCCTT r4:STXGSTCD r5:XTGSSDCC r6:CXGTDDTX
#136 Lv09 T03 [combat] reply={"m":3} -> move 3 | tok=967p(384c)+5o 598ms
  r0:TDGDCXXD r1:XDSXSSGD r2:XXCTGDSC r3:SSGGSGTT r4:STXGTTCD r5:XTGSXDCC r6:CXGTDDTX
#137 Lv09 T04 [combat] reply={"m":1} -> move 1 | tok=969p(384c)+5o 494ms
  r0:TDDCXGXD r1:XDGDCSXD r2:XXSXCXGC r3:SSCTSDTT r4:STXGTTCD r5:XTGSXDCC r6:CXGTDDTX
#138 Lv09 T05 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=891p(384c)+9o 442ms
  r0:TDXTGSXD r1:XDGXTGXD r2:XXSDSSGC r3:SSCTSDTT r4:STXGTTCD r5:XTGSXDCC r6:CXGTDDTX
#139 Lv09 T06 [combat] reply={"m":4} -> move 4 | tok=873p(384c)+5o 455ms
  r0:TGCTGSXD r1:TDGXTGXD r2:XDTDSSGC r3:SSTTSDTT r4:STGXTTCD r5:XTSSXDCC r6:CXCTDDTX
#140 Lv09 T07 [combat] reply={"m":10} -> move 10 | tok=936p(384c)+5o 494ms
  r0:TGCTGXTS r1:TDGXTTGD r2:XDTDSCTD r3:SSTTSGXC r4:STGXTSCD r5:XTSSXGXC r6:CXCTDSTX
#141 Lv09 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=875p(384c)+9o 514ms
  r0:TGCTSGTC r1:TDGXGXGD r2:XDTDSCTT r3:SSTTSGXS r4:STGXTSDD r5:XTSSXGXD r6:CXCTDSTX
#142 Lv09 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=796p(384c)+9o 484ms
  r0:TGGXSGCC r1:TDTXXSTD r2:XDGTDCTT r3:SSTDGGXS r4:STGXTSDD r5:XTSSXGXD r6:CXCTDSTX
#143 Lv09 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=896p(384c)+9o 503ms
  r0:TXXSGSCC r1:TTGXXSTD r2:XGCXDCTT r3:SDSTCDXS r4:SSCGSGDD r5:XTSGXTXD r6:CXCTDSTX
#144 Lv09 T11 [combat] reply={"m":7} -> move 7 | tok=926p(384c)+5o 486ms
  r0:TXTXXGCC r1:TTGSXSTD r2:XGCXDCTT r3:SDSTCDXS r4:SSCGSGDD r5:XTSGXTXD r6:CXCTDSTX
#145 Lv09 T12 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=1000p(384c)+9o 519ms
  r0:TXTXXTTD r1:TTGSXGGC r2:XGCXDSCD r3:SDSTCCST r4:SSCGSGCS r5:XTSGXTTD r6:CXCTDSTT
#146 Lv09 T13 [combat] reply={"m":3} -> move 3 | tok=987p(384c)+5o 475ms
  r0:TXTXDTXD r1:TTGSGGDC r2:XGCDCSDD r3:SDSTCSTT r4:SSCGSGGS r5:XTSGXTTD r6:CXCTDSTT
#147 Lv09 T14 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=905p(384c)+9o 495ms
  r0:TGCSGCXG r1:TXSXDTCS r2:XGCDCSDD r3:SDSTCSTT r4:SSCGSGGS r5:XTSGXTTD r6:CXCTDSTT
#148 Lv09 T15 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=863p(384c)+9o 555ms
  r0:DSTSGCXG r1:TGCXDTCS r2:TXGDCSDD r3:XGDTCSTT r4:SDCGSGGS r5:XTSGXTTD r6:CXSTDSTT
#149 Lv09 T16 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=800p(384c)+9o 458ms
  r0:DSTSGCXG r1:TGCXDTCS r2:TXGDCSTD r3:XGDTCSGT r4:SDCGSGCS r5:XTSGXTDD r6:CXSTDSGT
#150 Lv09 T17 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=911p(384c)+9o 485ms
  r0:DSTSSXCG r1:TGCXGSXS r2:TXGDDXCD r3:XGDTCDTT r4:SDCGGTGS r5:XTSGXTDD r6:CXSTDSGT
#151 Lv09 T17 [bounty_draft] reply={"p":0} -> pick 0 | tok=734p(384c)+5o 514ms
#152 Lv10 T01 [combat] reply={"m":5,"t":1} -> tmove 1 5 | tok=923p(384c)+9o 514ms
  r0:TCGDSTDT r1:XXSGSTTG r2:CCGSCCXX r3:XDDXXSXT r4:CXTGDTST r5:SSGGDGCS r6:TGCCXTTG
#153 Lv10 T02 [combat] reply={"m":3} -> move 3 | tok=900p(384c)+5o 465ms
  r0:XDTCDSTT r1:TCGTSCDG r2:CCSDCTXX r3:XDDSCCST r4:CXTGDTST r5:SSGGDGCS r6:TGCCXTTG
#154 Lv10 T03 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=859p(384c)+9o 524ms
  r0:XTGGSSTT r1:TXSTDCDG r2:DDTCSTXX r3:XXGTCCST r4:CDSSCTST r5:SXTGDGCS r6:TSCCXTTG
#155 Lv10 T04 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=842p(384c)+9o 488ms
  r0:XTGDXDGG r1:TXSGSDTT r2:DDTTDSGG r3:XXGTSCGX r4:CDSSCTDT r5:SXTGDGXC r6:TSCCXTTG
#156 Lv10 T05 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=967p(384c)+9o 499ms
  r0:GCDCSXXT r1:XTDTCTTG r2:GTGGDSTT r3:CXXSXSGX r4:CDCTDTDT r5:SXSGCDXC r6:TSCCXTTG
#157 Lv10 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=835p(384c)+9o 471ms
  r0:GGXDDSST r1:XCTSTCCG r2:GTCXDCTT r3:CTDGXSGX r4:CDDTSTDT r5:SXCTDDXC r6:TSSGXTTG
#158 Lv10 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=865p(384c)+9o 500ms
  r0:GXGCTSST r1:XSGSTCCG r2:GDSXDCTT r3:CGDGXSGX r4:CDDTSTDT r5:SXCTDDXC r6:TSSGXTTG
#159 Lv10 T08 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=936p(384c)+9o 534ms
  r0:GTSGTSST r1:XGXCTCCG r2:GXGXDCTT r3:CCTGXSGX r4:CXDTSTDT r5:SXCTDDXC r6:TSSGXTTG
#160 Lv10 T09 [combat] reply={"m":5} -> move 5 | tok=856p(384c)+5o 450ms
  r0:DXDGTTGT r1:GCXTTSSG r2:GTSXDCTT r3:CCTGXSGX r4:CXDTSTDT r5:SXCTDDXC r6:TSSGXTTG
#161 Lv10 T10 [combat] reply={"m":0} -> move 0 | tok=907p(384c)+5o 420ms
  r0:GCCSXTGT r1:DXGGTSSG r2:GCDTTCTT r3:GTSGDSGX r4:CCTTSTDT r5:CXDTDDXC r6:TXCGXTTG
#162 Lv10 T11 [combat] reply={"m":1} -> move 1 | tok=919p(384c)+5o 489ms
  r0:SDSSXTGT r1:GXGGTSSG r2:DCDTTCTT r3:DTSGDSGX r4:CCTTSTDT r5:CXDTDDXC r6:TXCGXTTG
#163 Lv10 T12 [combat] reply={"m":4} -> move 4 | tok=907p(384c)+5o 514ms
  r0:SDDSXXGT r1:GXSSDSSG r2:DCDTDCTT r3:DTSGTSGX r4:CCTTSTDT r5:CXDTDDXC r6:TXCGXTTG
#164 Lv10 T13 [combat] reply={"m":0} -> move 0 | tok=932p(384c)+5o 488ms
  r0:SDDGDGGT r1:GXSGTSSG r2:DCDXGCTT r3:DTSXGSGX r4:CCTSSTDT r5:CXDSDDXC r6:TXCGXTTG
#165 Lv10 T14 [combat] reply={"m":0} -> move 0 | tok=918p(384c)+5o 502ms
  r0:SSXDDTGT r1:GXSTGXTG r2:DCDXGCTT r3:DTSXDSGX r4:CCTSSTDT r5:CXDSDDXC r6:TXCGXTTG
#166 Lv10 T15 [combat] reply={"m":0} -> move 0 | tok=1009p(384c)+5o 478ms
  r0:XXSXXTGT r1:GGSGGXTG r2:DCDTGCTT r3:DTSXDSGX r4:CCTSSTDT r5:CXDSDDXC r6:TXCGXTTG
#167 Lv10 T16 [combat] reply={"m":7} -> move 7 | tok=901p(384c)+5o 495ms
  r0:TDGXDTGT r1:XSTSGXTG r2:DCDTGCTT r3:DTSXDSGX r4:CCTSSTDT r5:CXDSDDXC r6:TXCGXTTG
#168 Lv10 T17 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=830p(384c)+9o 505ms
  r0:TDGXCDSD r1:XSTSDTGG r2:DCDTGXGT r3:DTSXGCCX r4:CCTSDSGG r5:CXDSSTXC r6:TXCGXTTG
#169 Lv10 T18 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=820p(384c)+9o 499ms
  r0:TDGSGSCD r1:XSTXCDGG r2:DCDSDTXT r3:DTSTGXCX r4:CCTXGCGG r5:CXDSDTXC r6:TXCGXTTG
#170 Lv10 T18 [power_draft] reply={"p":1} -> pick 1 | tok=763p(384c)+5o 510ms
#171 Lv11 T01 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=1043p(384c)+9o 465ms
  r0:DCSSDSDS r1:DCSDTSGX r2:STXCTXTC r3:TXGXXDGX r4:CCTXDTGG r5:DXDTXXST r6:TSDXCXCX
#172 Lv11 T02 [combat] reply={"m":1} -> move 1 | tok=894p(384c)+5o 507ms
  r0:DCSCDXDS r1:DCSDDSGX r2:STXCTSTC r3:TXGSTXGX r4:CCTDXDGG r5:DXDCDTST r6:TSDTCXCX
#173 Lv11 T03 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=920p(384c)+9o 531ms
  r0:DCSTDXDS r1:DCSCSSGX r2:STGCDSTC r3:TXGDSXGX r4:CCSXTDGG r5:DXXCGTST r6:TSGTCXCX
#174 Lv11 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=896p(384c)+9o 472ms
  r0:DGGTCDDS r1:DCTCDXGX r2:SCSXDSTC r3:TTGXSXGX r4:CXGDTDGG r5:DCSCGTST r6:TSGTCXCX
#175 Lv11 T05 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=917p(384c)+9o 494ms
  r0:DGGTGCSS r1:DCTCCXGX r2:SCDXDSTC r3:TTGXSXGX r4:CXTDTDGG r5:DCSCGTST r6:TSSTCXCX
#176 Lv11 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=865p(384c)+9o 504ms
  r0:CDDSGCDC r1:TSGTGXGX r2:DGTXDSTC r3:SCDXSXGX r4:XGGDTDGG r5:DGSCGTST r6:TSSTCXCX
#177 Lv11 T07 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=953p(384c)+9o 484ms
  r0:CDDSGCCG r1:TSGTGCTC r2:DGTXDSDC r3:SCDXSXDX r4:XGGDTDTG r5:DGSCGTST r6:TSSTCXCX
#178 Lv11 T08 [combat] reply={"m":8} -> move 8 | tok=1036p(384c)+5o 488ms
  r0:CTDSDTDG r1:TSGTGCTC r2:DTTXXCGC r3:SDDXDSCX r4:XSGDSXCG r5:DCSCGTST r6:TSSTCXCX
#179 Lv11 T09 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=1036p(384c)+9o 500ms
  r0:CGSGCTDG r1:TTDSDCTC r2:DSGTGCGC r3:STTXXSCX r4:XSGXSXCG r5:DCSCGTST r6:TSSTCXCX
#180 Lv11 T10 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=919p(384c)+9o 519ms
  r0:TGXTCTXD r1:CCGTCXDG r2:TTGXDTTC r3:SXSSGCGX r4:XDCXSSCG r5:DGCCGTST r6:TTSTCXCX
#181 Lv11 T11 [combat] reply={"m":1} -> move 1 | tok=1002p(384c)+5o 457ms
  r0:GXSXTDXD r1:TGGDDTDG r2:CCSCCXTC r3:SXGTCTGX r4:XDGXDCCG r5:DGCXGTST r6:TTSTGXCX
#182 Lv11 T12 [combat] reply={"m":5} -> move 5 | tok=991p(384c)+5o 487ms
  r0:GXSSXTDD r1:TGGXTTXG r2:CCSCCXTC r3:SXGTCTGX r4:XDGXDCCG r5:DGCXGTST r6:TTSTGXCX
#183 Lv11 T13 [combat] reply={"m":11} -> move 11 | tok=1096p(384c)+5o 513ms
  r0:GXSSXXDG r1:TGGXTSXG r2:CCSCCSXC r3:SXGTCCGX r4:XDGXDCCG r5:DGCXGTST r6:TTSTGXCX
#184 Lv11 T14 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=947p(384c)+9o 510ms
  r0:GXSDTCSC r1:TGGTXXTD r2:CCSXTSGG r3:SXGTCSDG r4:XDGSDCCS r5:DGCTGTST r6:TTSTGXCX
#185 Lv11 T15 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=944p(384c)+9o 495ms
  r0:GXSGDGSC r1:TGXDTCTD r2:CCXTTSGG r3:SXSTCSDG r4:XDSSDCCS r5:DGCTGTST r6:TTSTGXCX
```

</details>
