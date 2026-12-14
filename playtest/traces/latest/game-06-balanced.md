# Game 06 · DEPUTY (Balanced) — DEFEAT @ LV 10

- **Agent:** `DEPUTY` (Balanced persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 10** (`defeat`, Level `10/15`, Stage `2`)
- **Final Hero:** LV `10` | HP `0/360` | SHD `0` | ATK `24` | Mult `1.15x`
- **Final Powers (2/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] SPUR JAB` (T1 star, 7g)
- **Bounties Picked (8):** `saloon_tonic`, `iron_sights`, `bandolier_charge`, `saloon_tonic`, `saloon_tonic`, `saloon_tonic`, `saloon_tonic`, `saloon_tonic`
- **Combat Telemetry:** `147` swaps | `50` extra turns | `2022` dmg dealt | `846` dmg taken
- **LLM Usage & Timing:** `156` decisions (`0` fallbacks) | Prompt `132,530` tok (Cached `60,032` tok, `45.3%`) | Completion `1,192` tok | Total `133,722` tok | `77.85s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 5` — (2,0-2,1) 4D +TURN | +1 EXTRA TURN |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 0` — (0,1-0,2) 3X ~18dmg | Dealt 18 dmg; Took 10 dmg |
| 3 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 3` — (3,0-4,0) 3X ~18dmg | Dealt 18 dmg; +1 EXTRA TURN |
| 4 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 32/68hp | `move 0` — (1,6-1,7) 3T | (1,6-1,7) 3T |
| 5 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 32/68hp | `move 3` — (5,0-5,1) 4C +TURN | +1 EXTRA TURN |
| 6 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 32/68hp | `tmove 0 0` — (0,2-1,2) 3T | Took 14 dmg |
| 7 | 1 | `combat` | 156/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 32/68hp | `move 3` — (2,0-2,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg |
| 8 | 1 | `combat` | 156/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/68hp | `tmove 0 4` — (4,1-4,2) 3X ~18dmg | Dealt 2 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 9 | 1 | `bounty_draft` | 156/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 2 (HP 156->210) |
| 10 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 7` — (4,5-4,6) 4C +TURN | +1 EXTRA TURN |
| 11 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 87/87hp | `move 2` — (2,1-2,2) 3X ~18dmg | Dealt 18 dmg |
| 12 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 69/87hp | `tmove 0 9` — (6,4-6,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; Took 11 dmg |
| 13 | 2 | `combat` | 199/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 39/87hp | `move 5` — (5,4-6,4) 4D +TURN | +1 EXTRA TURN |
| 14 | 2 | `combat` | 199/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 39/87hp | `move 0` — (0,4-1,4) 3D | Took 11 dmg |
| 15 | 2 | `combat` | 188/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 39/87hp | `move 0` — (1,6-1,7) 3T | (1,6-1,7) 3T |
| 16 | 2 | `combat` | 188/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 39/87hp | `tmove 0 0` — (2,6-3,6) 3G +3gold | (2,6-3,6) 3G +3gold |
| 17 | 2 | `combat` | 188/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 39/87hp | `move 2` — (1,4-1,5) 4S +TURN | +1 EXTRA TURN |
| 18 | 2 | `combat` | 188/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 39/87hp | `tmove 0 3` — (2,4-2,5) 3X ~18dmg+5D +TURN | Dealt 18 dmg; +1 EXTRA TURN |
| 19 | 2 | `combat` | 188/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 21/87hp | `tmove 0 0` — (1,7-2,7) 3S | Took 11 dmg |
| 20 | 2 | `combat` | 177/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 21/87hp | `tmove 0 0` — (2,1-2,2) 3T | Took 11 dmg |
| 21 | 2 | `combat` | 166/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 21/87hp | `move 0` — (2,1-2,2) 3D+3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 21 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 22 | 2 | `bounty_draft` | 166/210hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 3 (HP 166->208) |
| 23 | 3 | `combat` | 208/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 4` — (2,6-2,7) 4S +TURN | Dealt 26 dmg; +1 EXTRA TURN |
| 24 | 3 | `combat` | 208/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 51/77hp · [1]DUST DRIFTER 77/77hp | `move 2` — (3,1-3,2) 3G +3gold | (3,1-3,2) 3G +3gold |
| 25 | 3 | `combat` | 208/210hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 51/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 5` — (3,4-4,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 36 dmg; +1 EXTRA TURN |
| 26 | 3 | `combat` | 208/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 15/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (2,1-3,1) 3X ~22dmg | Dealt 15 dmg; KO'd DUST DRIFTER; Took 11 dmg |
| 27 | 3 | `combat` | 197/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (1,5-2,5) 3X ~22dmg | Dealt 22 dmg; Took 11 dmg |
| 28 | 3 | `combat` | 186/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 55/77hp | `move 4` — (3,4-4,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 29 | 3 | `combat` | 186/210hp 22atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 55/77hp | `tmove 1 0` — (0,5-1,5) 3S | (0,5-1,5) 3S |
| 30 | 3 | `combat` | 186/210hp 22atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 55/77hp | `move 0` — (0,3-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 36 dmg; Took 32 dmg |
| 31 | 3 | `combat` | 154/210hp 22atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 19/77hp | `tmove 1 7` — (4,6-4,7) 3G+3T FIRE:SNAP_SHOT | Dealt 19 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 32 | 3 | `bounty_draft` | 154/210hp 22atk · [0]SNAP SHOT(T1 7/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 4 (HP 154->207) |
| 33 | 4 | `combat` | 207/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `move 7` — (5,5-5,6) 4S +TURN | +1 EXTRA TURN |
| 34 | 4 | `combat` | 207/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,2-1,2) 3C | (0,2-1,2) 3C |
| 35 | 4 | `combat` | 207/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 7` — (5,0-6,0) 3X ~24dmg | Dealt 24 dmg |
| 36 | 4 | `combat` | 207/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 74/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 2` — (3,1-3,2) 3D | (3,1-3,2) 3D |
| 37 | 4 | `combat` | 207/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 74/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 2` — (2,0-3,0) 3X ~24dmg | Dealt 24 dmg; Took 12 dmg |
| 38 | 4 | `combat` | 195/210hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 50/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (0,6-1,6) 3X ~24dmg | Dealt 24 dmg |
| 39 | 4 | `combat` | 195/210hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 26/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (2,6-3,6) 3T | Took 12 dmg |
| 40 | 4 | `combat` | 183/210hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 26/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (2,3-2,4) 3X ~24dmg | Dealt 24 dmg |
| 41 | 4 | `combat` | 183/210hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 2/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (2,4-2,5) 4S +TURN | +1 EXTRA TURN |
| 42 | 4 | `combat` | 183/210hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 2/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (2,4-3,4) 5C +TURN | +1 EXTRA TURN |
| 43 | 4 | `combat` | 183/210hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 2/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (3,0-3,1) 3S | (3,0-3,1) 3S |
| 44 | 4 | `combat` | 183/210hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 2/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (2,5-2,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 2 dmg; KO'd CATTLE RUSTLER |
| 45 | 4 | `combat` | 183/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 4` — (4,5-5,5) 3G +3gold | (4,5-5,5) 3G +3gold |
| 46 | 4 | `combat` | 183/210hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 81/81hp | `move 0` — (2,4-3,4) 3D | (2,4-3,4) 3D |
| 47 | 4 | `combat` | 183/210hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 81/81hp | `move 0` — (0,3-0,4) 3C | Took 13 dmg |
| 48 | 4 | `combat` | 170/210hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 4` — (2,4-3,4) 3S | (2,4-3,4) 3S |
| 49 | 4 | `combat` | 170/210hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 81/81hp | `move 0` — (0,1-1,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; Took 11 dmg |
| 50 | 4 | `combat` | 159/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 35/81hp | `tmove 1 0` — (1,6-2,6) 3X ~24dmg | Dealt 24 dmg |
| 51 | 4 | `combat` | 159/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 11/81hp | `tmove 1 1` — (0,6-0,7) 3X ~24dmg | Dealt 11 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 52 | 4 | `bounty_draft` | 159/210hp 24atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 5 (HP 159->240) |
| 53 | 5 | `combat` | 240/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 1` — (2,4-2,5) 4T +TURN | +1 EXTRA TURN |
| 54 | 5 | `combat` | 240/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 7` — [target 1] (3,4-3,5) 3X ~24dmg | Targeted [1] CATTLE RUSTLER; Dealt 24 dmg |
| 55 | 5 | `combat` | 240/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 79/103hp | `move 5` — (3,2-4,2) 4D +TURN | +1 EXTRA TURN |
| 56 | 5 | `combat` | 240/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 79/103hp | `tmove 1 8` — (4,3-5,3) 4S +TURN | Dealt 29 dmg; +1 EXTRA TURN |
| 57 | 5 | `combat` | 240/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 50/103hp | `tmove 1 4` — (6,4-6,5) 3X ~24dmg | Dealt 24 dmg |
| 58 | 5 | `combat` | 240/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 26/103hp | `tmove 1 4` — (2,1-2,2) 3X ~24dmg | Dealt 24 dmg; +1 EXTRA TURN |
| 59 | 5 | `combat` | 240/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 2/103hp | `tmove 1 0` — (0,3-0,4) 3T | Took 20 dmg |
| 60 | 5 | `combat` | 220/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 2/103hp | `tmove 1 0` — (1,4-2,4) 3T | Dealt 2 dmg; KO'd CATTLE RUSTLER |
| 61 | 5 | `combat` | 220/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 141/141hp | `move 0` — (0,6-1,6) 3C | (0,6-1,6) 3C |
| 62 | 5 | `combat` | 220/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 0` — (0,3-0,4) 3X ~24dmg | Dealt 24 dmg |
| 63 | 5 | `combat` | 220/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 117/141hp | `tmove 0 6` — (5,4-5,5) 4S +TURN | +1 EXTRA TURN |
| 64 | 5 | `combat` | 220/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 117/141hp | `move 0` — (2,3-2,4) 3C | Dealt 29 dmg; +1 EXTRA TURN |
| 65 | 5 | `combat` | 220/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 88/141hp | `tmove 0 0` — (0,3-0,4) 3D | (0,3-0,4) 3D |
| 66 | 5 | `combat` | 220/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 88/141hp | `tmove 0 3` — (4,6-5,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg |
| 67 | 5 | `combat` | 220/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 42/141hp | `tmove 0 3` — (2,3-3,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 42 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 68 | 5 | `power_draft` | 220/240hp 24atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Drafted SPUR JAB (T1 star) | Drafted SPUR JAB (T1 star); Started Lv 6 (HP 220->240) |
| 69 | 6 | `combat` | 240/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 7` — (5,4-5,5) 4G+3T +TURN +4gold | Dealt 29 dmg; +1 EXTRA TURN |
| 70 | 6 | `combat` | 240/240hp 24atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 0/7) | [0]*DUST OUTLAW 84/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 7` — (5,3-6,3) 3S +3star | Took 14 dmg |
| 71 | 6 | `combat` | 226/240hp 24atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 3/7) | [0]*DUST OUTLAW 84/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (0,5-1,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; Took 14 dmg |
| 72 | 6 | `combat` | 212/240hp 24atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 3/7) | [0]*DUST OUTLAW 38/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 1` — (1,4-2,4) 3S +3star | (1,4-2,4) 3S +3star |
| 73 | 6 | `combat` | 212/240hp 24atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 6/7) | [0]*DUST OUTLAW 38/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 2` — (2,6-3,6) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 25 dmg; +1 EXTRA TURN |
| 74 | 6 | `combat` | 212/240hp 24atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 2/7) | [0]*DUST OUTLAW 13/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 6` — (2,1-2,2) 3X ~24dmg | Cast SNAP SHOT; Dealt 59 dmg; KO'd DUST OUTLAW; Took 12 dmg |
| 75 | 6 | `combat` | 200/240hp 24atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 2/7) | [1]*DUST DRIFTER 44/90hp | `tmove 1 10` — (3,0-3,1) 4D +TURN | +1 EXTRA TURN |
| 76 | 6 | `combat` | 200/240hp 24atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 2/7) | [1]*DUST DRIFTER 44/90hp | `tmove 1 9` — (3,6-4,6) 3X ~24dmg | Dealt 24 dmg; +1 EXTRA TURN |
| 77 | 6 | `combat` | 200/240hp 24atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 2/7) | [1]*DUST DRIFTER 20/90hp | `move 12` — (2,5-2,6) 3G+3S +3gold +3star | (2,5-2,6) 3G+3S +3gold +3star |
| 78 | 6 | `combat` | 200/240hp 24atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 5/7) | [1]*DUST DRIFTER 20/90hp | `tmove 1 1` — (1,0-1,1) 5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 20 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 79 | 6 | `bounty_draft` | 200/240hp 24atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 5/7) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 7 (HP 200->270) |
| 80 | 7 | `combat` | 270/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 9` — (5,0-5,1) 4S +TURN +4star | +1 EXTRA TURN |
| 81 | 7 | `combat` | 270/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 4/7) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 1` — (0,7-1,7) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 25 dmg; +1 EXTRA TURN |
| 82 | 7 | `combat` | 270/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*RATTLER BANDIT 103/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 0` — (0,5-0,6) 3X ~24dmg | Dealt 24 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 58 dmg |
| 83 | 7 | `combat` | 212/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*RATTLER BANDIT 79/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 4` — (3,5-4,5) 3X ~24dmg | Dealt 24 dmg |
| 84 | 7 | `combat` | 212/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*RATTLER BANDIT 55/128hp (6/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 7` — (4,6-4,7) 3G+3T +3gold | (4,6-4,7) 3G+3T +3gold |
| 85 | 7 | `combat` | 212/270hp 24atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 3/7) | [0]*RATTLER BANDIT 55/128hp (6/8) · [1]DUST OUTLAW 118/118hp (8/9) | `tmove 0 4` — (4,3-4,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; Took 20 dmg |
| 86 | 7 | `combat` | 192/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [0]*RATTLER BANDIT 9/128hp (6/8) · [1]DUST OUTLAW 118/118hp (8/9) | `tmove 0 2` — (2,2-2,3) 3D+3G +3gold | Cast SNAP SHOT; Dealt 9 dmg; KO'd RATTLER BANDIT |
| 87 | 7 | `combat` | 192/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [1]*DUST OUTLAW 118/118hp (8/9) | `move 0` — (1,1-1,2) 3X ~24dmg+3T | Dealt 24 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 88 | 7 | `combat` | 172/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [1]*DUST OUTLAW 94/118hp (0/9) | `tmove 1 0` — (1,2-2,2) 5T +TURN | +1 EXTRA TURN |
| 89 | 7 | `combat` | 172/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [1]*DUST OUTLAW 94/118hp (0/9) | `tmove 1 5` — (3,3-3,4) 4C +TURN | +1 EXTRA TURN |
| 90 | 7 | `combat` | 172/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [1]*DUST OUTLAW 94/118hp (0/9) | `tmove 1 2` — (3,3-4,3) 3S +3star | Took 15 dmg |
| 91 | 7 | `combat` | 157/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 6/7) | [1]*DUST OUTLAW 94/118hp (8/9) | `tmove 1 3` — (4,4-4,5) 3T | Took 18 dmg |
| 92 | 7 | `combat` | 139/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 6/7) | [1]*DUST OUTLAW 94/118hp (8/9) | `tmove 1 2` — (4,6-5,6) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 25 dmg; +1 EXTRA TURN |
| 93 | 7 | `combat` | 139/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 2/7) | [1]*DUST OUTLAW 69/118hp (8/9) | `tmove 1 5` — (4,6-4,7) 4X ~35dmg +TURN | Dealt 35 dmg; +1 EXTRA TURN |
| 94 | 7 | `combat` | 139/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 2/7) | [1]*DUST OUTLAW 34/118hp (8/9) | `tmove 1 0` — (0,5-0,6) 3C | (0,5-0,6) 3C |
| 95 | 7 | `combat` | 139/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 5/7) | [1]*DUST OUTLAW 34/118hp (8/9) | `tmove 1 2` — (1,4-2,4) 4T +TURN | +1 EXTRA TURN |
| 96 | 7 | `combat` | 139/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 5/7) | [1]*DUST OUTLAW 34/118hp (8/9) | `tmove 1 0` — (0,3-0,4) 3C | Took 15 dmg |
| 97 | 7 | `combat` | 124/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 5/7) | [1]*DUST OUTLAW 34/118hp (8/9) | `tmove 1 3` — (3,5-4,5) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 25 dmg; +1 EXTRA TURN |
| 98 | 7 | `combat` | 124/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 1/7) | [1]*DUST OUTLAW 9/118hp (8/9) | `tmove 1 0` — (0,6-1,6) 3X ~24dmg | Dealt 9 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 99 | 7 | `bounty_draft` | 124/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 1/7) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 8 (HP 124->229) |
| 100 | 8 | `combat` | 229/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 14` — (5,3-6,3) 4D +TURN | +1 EXTRA TURN |
| 101 | 8 | `combat` | 229/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 2` — (1,5-1,6) 4T +TURN | +1 EXTRA TURN |
| 102 | 8 | `combat` | 229/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 4` — (2,4-2,5) 3S +3star | Took 20 dmg |
| 103 | 8 | `combat` | 209/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [0]*DYNAMITE KID 140/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 2` — (1,4-1,5) 5S +TURN FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 25 dmg; +1 EXTRA TURN |
| 104 | 8 | `combat` | 209/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 1/7) | [0]*DYNAMITE KID 115/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 3` — (2,1-2,2) 3T | Took 48 dmg |
| 105 | 8 | `combat` | 161/300hp 24atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 4/7) | [0]*DYNAMITE KID 115/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 0` — (0,4-1,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; Took 17 dmg |
| 106 | 8 | `combat` | 144/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 4/7) | [0]*DYNAMITE KID 69/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 0` — (0,2-0,3) 3D | Enemy cast DYNAMITE KID: TNT TOSS, DUST OUTLAW: SIX-SHOOTER; Took 45 dmg |
| 107 | 8 | `combat` | 99/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 4/7) | [0]*DYNAMITE KID 69/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 2` — (1,5-1,6) 4C +TURN | +1 EXTRA TURN |
| 108 | 8 | `combat` | 99/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 4/7) | [0]*DYNAMITE KID 69/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (1,5-1,6) 3X ~24dmg | Dealt 24 dmg |
| 109 | 8 | `combat` | 99/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 4/7) | [0]*DYNAMITE KID 45/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 2` — (2,2-2,3) 3T | Took 17 dmg |
| 110 | 8 | `combat` | 82/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 4/7) | [0]*DYNAMITE KID 45/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 2` — (1,0-1,1) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 25 dmg; +1 EXTRA TURN |
| 111 | 8 | `combat` | 82/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 20/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 1` — (0,4-1,4) 4T +TURN | +1 EXTRA TURN |
| 112 | 8 | `combat` | 82/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 20/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (1,5-1,6) 3C | (1,5-1,6) 3C |
| 113 | 8 | `combat` | 82/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 20/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 1` — (3,4-4,4) 3C | Took 17 dmg |
| 114 | 8 | `combat` | 65/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 20/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 7` — (4,5-4,6) 4G +TURN +4gold | +1 EXTRA TURN |
| 115 | 8 | `combat` | 65/300hp 24atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 20/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 5` — (4,5-5,5) 3X ~24dmg | Cast SNAP SHOT; Dealt 66 dmg; KO'd DYNAMITE KID |
| 116 | 8 | `combat` | 65/300hp 24atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 0/7) | [1]*DUST OUTLAW 78/124hp (3/9) | `tmove 1 0` — (1,6-1,7) 3G +3gold | (1,6-1,7) 3G +3gold |
| 117 | 8 | `combat` | 65/300hp 24atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 0/7) | [1]*DUST OUTLAW 78/124hp (3/9) | `tmove 1 2` — (2,2-2,3) 3X ~24dmg | Dealt 24 dmg |
| 118 | 8 | `combat` | 65/300hp 24atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 0/7) | [1]*DUST OUTLAW 54/124hp (3/9) | `tmove 1 1` — (1,1-1,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg |
| 119 | 8 | `combat` | 65/300hp 24atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 0/7) | [1]*DUST OUTLAW 8/124hp (3/9) | `tmove 1 0` — (0,1-0,2) 3X ~24dmg | Dealt 8 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 120 | 8 | `bounty_draft` | 65/300hp 24atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 0/7) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 9 (HP 65->180) |
| 121 | 9 | `combat` | 180/330hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 1` — (1,0-1,1) 4G +TURN +4gold | +1 EXTRA TURN |
| 122 | 9 | `combat` | 180/330hp 24atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 1` — (1,3-1,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg |
| 123 | 9 | `combat` | 180/330hp 24atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 100/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 2` — (1,2-2,2) 3X ~24dmg | Dealt 53 dmg |
| 124 | 9 | `combat` | 180/330hp 24atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 47/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 1` — (0,6-1,6) 3X ~24dmg | Dealt 24 dmg |
| 125 | 9 | `combat` | 180/330hp 24atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 23/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 7` — (4,2-4,3) 5T +TURN | +1 EXTRA TURN |
| 126 | 9 | `combat` | 180/330hp 24atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 23/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 0` — (0,1-1,1) 3C | (0,1-1,1) 3C |
| 127 | 9 | `combat` | 180/330hp 24atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 23/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 6` — (3,0-3,1) 3X ~24dmg | Dealt 23 dmg; KO'd DYNAMITE KID |
| 128 | 9 | `combat` | 180/330hp 24atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 0/7) | [1]*RATTLER BANDIT 140/140hp (6/8) | `tmove 1 5` — (4,0-4,1) 3S +3star | (4,0-4,1) 3S +3star |
| 129 | 9 | `combat` | 180/330hp 24atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 3/7) | [1]*RATTLER BANDIT 140/140hp (6/8) | `tmove 1 9` — (4,3-5,3) 3X ~24dmg | Dealt 24 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 33 dmg |
| 130 | 9 | `combat` | 147/330hp 24atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 6/7) | [1]*RATTLER BANDIT 116/140hp (0/8) | `move 1` — (0,4-1,4) 3D+3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 25 dmg; +1 EXTRA TURN |
| 131 | 9 | `combat` | 147/330hp 24atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 2/7) | [1]*RATTLER BANDIT 91/140hp (0/8) | `tmove 1 4` — (2,4-2,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 132 | 9 | `combat` | 147/330hp 24atk · [0]SNAP SHOT(T1 5/6), [1]SPUR JAB(T1 2/7) | [1]*RATTLER BANDIT 91/140hp (0/8) | `move 8` — (3,2-4,2) 4S +TURN +4star | +1 EXTRA TURN |
| 133 | 9 | `combat` | 147/330hp 24atk · [0]SNAP SHOT(T1 5/6), [1]SPUR JAB(T1 6/7) | [1]*RATTLER BANDIT 91/140hp (0/8) | `tmove 1 6` — (4,3-5,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; Took 15 dmg |
| 134 | 9 | `combat` | 132/330hp 24atk · [0]SNAP SHOT(T1 2/6), [1]SPUR JAB(T1 6/7) | [1]*RATTLER BANDIT 45/140hp (4/8) | `tmove 1 2` — (4,2-4,3) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 25 dmg; +1 EXTRA TURN |
| 135 | 9 | `combat` | 132/330hp 24atk · [0]SNAP SHOT(T1 5/6), [1]SPUR JAB(T1 2/7) | [1]*RATTLER BANDIT 20/140hp (4/8) | `tmove 1 8` — (5,2-6,2) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 20 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 136 | 9 | `bounty_draft` | 132/330hp 24atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 2/7) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 10 (HP 132->258) |
| 137 | 10 | `combat` | 258/360hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 1 7` — [target 1] (4,2-5,2) 3X ~24dmg | Targeted [1] RATTLER BANDIT; Dealt 24 dmg |
| 138 | 10 | `combat` | 258/360hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 122/146hp (3/8) | `move 2` — (3,2-4,2) 3S +3star | Took 18 dmg |
| 139 | 10 | `combat` | 240/360hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [0]CANYON BRUTE 219/219hp (4/10) · [1]*RATTLER BANDIT 122/146hp (3/8) | `tmove 1 0` — (2,4-2,5) 3D | Took 18 dmg |
| 140 | 10 | `combat` | 222/360hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [0]CANYON BRUTE 219/219hp (4/10) · [1]*RATTLER BANDIT 122/146hp (3/8) | `move 0` — (2,6-3,6) 3S +3star | (2,6-3,6) 3S +3star |
| 141 | 10 | `combat` | 222/360hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 6/7) | [0]CANYON BRUTE 219/219hp (7/10) · [1]*RATTLER BANDIT 122/146hp (3/8) | `tmove 1 1` — (2,6-3,6) 3T | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 53 dmg |
| 142 | 10 | `combat` | 169/360hp 24atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 4/7) | [0]CANYON BRUTE 219/219hp (7/10) · [1]*RATTLER BANDIT 122/146hp (7/8) | `tmove 1 3` — (3,3-3,4) 3D+3C | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 143 | 10 | `combat` | 151/360hp 24atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 4/7) | [0]CANYON BRUTE 219/219hp (7/10) · [1]*RATTLER BANDIT 122/146hp (0/8) | `tmove 1 1` — (2,4-3,4) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 25 dmg; +1 EXTRA TURN |
| 144 | 10 | `combat` | 151/360hp 24atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 0/7) | [0]CANYON BRUTE 219/219hp (7/10) · [1]*RATTLER BANDIT 97/146hp (0/8) | `tmove 1 1` — (2,1-2,2) 3X ~24dmg | Dealt 24 dmg |
| 145 | 10 | `combat` | 151/360hp 24atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 0/7) | [0]CANYON BRUTE 219/219hp (7/10) · [1]*RATTLER BANDIT 73/146hp (3/8) | `tmove 1 0` — (1,0-1,1) 3S +3star | (1,0-1,1) 3S +3star |
| 146 | 10 | `combat` | 151/360hp 24atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 3/7) | [0]CANYON BRUTE 219/219hp (7/10) · [1]*RATTLER BANDIT 73/146hp (6/8) | `tmove 1 1` — (4,3-5,3) 3S +3star | Cast SPUR JAB; Dealt 25 dmg; +1 EXTRA TURN |
| 147 | 10 | `combat` | 151/360hp 24atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 2/7) | [0]CANYON BRUTE 219/219hp (7/10) · [1]*RATTLER BANDIT 48/146hp (6/8) | `tmove 1 4` — (4,3-4,4) 4G +TURN +4gold | Dealt 29 dmg; +1 EXTRA TURN |
| 148 | 10 | `combat` | 151/360hp 24atk · [0]SNAP SHOT(T1 5/6), [1]SPUR JAB(T1 2/7) | [0]CANYON BRUTE 219/219hp (7/10) · [1]*RATTLER BANDIT 19/146hp (6/8) | `tmove 1 3` — (5,0-5,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 19 dmg; KO'd RATTLER BANDIT; Took 44 dmg |
| 149 | 10 | `combat` | 107/360hp 24atk · [0]SNAP SHOT(T1 2/6), [1]SPUR JAB(T1 2/7) | [0]*CANYON BRUTE 219/219hp (7/10) | `move 5` — (3,3-3,4) 5C +TURN | +1 EXTRA TURN |
| 150 | 10 | `combat` | 107/360hp 24atk · [0]SNAP SHOT(T1 2/6), [1]SPUR JAB(T1 2/7) | [0]*CANYON BRUTE 219/219hp (7/10) | `move 2` — (2,3-2,4) 3G +3gold | Took 20 dmg |
| 151 | 10 | `combat` | 87/360hp 24atk · [0]SNAP SHOT(T1 5/6), [1]SPUR JAB(T1 2/7) | [0]*CANYON BRUTE 219/219hp (7/10) | `tmove 0 0` — (1,4-2,4) 3X ~24dmg | Dealt 24 dmg |
| 152 | 10 | `combat` | 87/360hp 24atk · [0]SNAP SHOT(T1 5/6), [1]SPUR JAB(T1 2/7) | [0]*CANYON BRUTE 195/219hp (7/10) | `tmove 0 4` — (2,5-3,5) 5D +TURN | +1 EXTRA TURN |
| 153 | 10 | `combat` | 87/360hp 24atk · [0]SNAP SHOT(T1 5/6), [1]SPUR JAB(T1 2/7) | [0]*CANYON BRUTE 195/219hp (7/10) | `tmove 0 2` — (4,5-4,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 75 dmg; Enemy cast CANYON BRUTE: HEAVY BLAST; Took 76 dmg |
| 154 | 10 | `combat` | 11/360hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*CANYON BRUTE 120/219hp (0/10) | `tmove 0 5` — (2,1-3,1) 3S +3star | +1 EXTRA TURN |
| 155 | 10 | `combat` | 11/360hp 24atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 3/7) | [0]*CANYON BRUTE 120/219hp (0/10) | `tmove 0 2` — (2,2-3,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg |
| 156 | 10 | `combat` | 11/360hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [0]*CANYON BRUTE 74/219hp (3/10) | `tmove 0 7` — (4,0-4,1) 3S +3star | Took 11 dmg; Defeated on Lv 10 |

<details>
<summary>Board States & Raw JSON Replies by Turn (156 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":5} -> move 5 | tok=856p(384c)+5o 450ms
  r0:GXTGGSTG r1:DTXXDCXX r2:XDXSDXXT r3:DCTCTGGT r4:DTXSTDCS r5:XXGCDDSD r6:XCTSTXTX
#002 Lv01 T02 [combat] reply={"m":0} -> move 0 | tok=920p(384c)+5o 513ms
  r0:DXTGGSTG r1:DTXXDCXX r2:TXXSDXXT r3:XCTCTGGT r4:GTXSTDCS r5:XXGCDDSD r6:XCTSTXTX
#003 Lv01 T03 [combat] reply={"m":3} -> move 3 | tok=792p(384c)+5o 462ms
  r0:DTSGGXCD r1:DTTXDSTG r2:TXGSDCXT r3:XCTCTGGT r4:GTXSTDCS r5:XXGCDDSD r6:XCTSTXTX
#004 Lv01 T04 [combat] reply={"m":0} -> move 0 | tok=772p(384c)+5o 496ms
  r0:GTSGGXCD r1:GTTXDSTG r2:CXGSDCXT r3:TCTCTGGT r4:CTXSTDCS r5:TXGCDDSD r6:GCTSTXTX
#005 Lv01 T05 [combat] reply={"m":3} -> move 3 | tok=805p(384c)+5o 647ms
  r0:TTSGGXCG r1:DTTXDSGS r2:XXGSDCXD r3:GCTCTGGD r4:GCXSTDCS r5:CXGCDDSD r6:GCTSTXTX
#006 Lv01 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=843p(384c)+9o 452ms
  r0:TTSGGXCG r1:DGTXDSGS r2:XGGSDCXD r3:GCTCTGGD r4:GTXSTDCS r5:XTGCDDSD r6:GXTSTXTX
#007 Lv01 T07 [combat] reply={"m":3} -> move 3 | tok=836p(384c)+5o 500ms
  r0:TDTXSGXG r1:DGSTCCSS r2:XGGSXSCD r3:GCTCTSGD r4:GTXSGCXS r5:XTGCDDCS r6:GXTSDXTX
#008 Lv01 T08 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=776p(384c)+9o 549ms
  r0:SDTXSGXG r1:XCSTCCSS r2:XCGSXSCD r3:CDTCTSGD r4:DGXSGCXS r5:XXGCDDCS r6:GXTSDXTX
#009 Lv01 T08 [bounty_draft] reply={"p":0} -> pick 0 | tok=655p(384c)+5o 415ms
#010 Lv02 T01 [combat] reply={"m":7} -> move 7 | tok=884p(384c)+5o 422ms
  r0:TGDGTGCS r1:STGXSDXC r2:SXSSGCGT r3:GTXSDCTT r4:GSXDXTCS r5:TTDGSCXX r6:CTTDTGDX
#011 Lv02 T02 [combat] reply={"m":2} -> move 2 | tok=891p(384c)+5o 478ms
  r0:TGDDTSCS r1:STDGDGCC r2:SXGXTDXT r3:GTXSDCTT r4:GSXDXGTS r5:TTDGSDXX r6:CTTDTGDX
#012 Lv02 T03 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=846p(384c)+9o 500ms
  r0:TCXCTSCS r1:SGSDDGCC r2:STCGTDXT r3:GGXXDCTT r4:GTXSXGTS r5:TSGDSDXX r6:CTGGDGDX
#013 Lv02 T04 [combat] reply={"m":5} -> move 5 | tok=800p(384c)+5o 485ms
  r0:TCTCDDCS r1:SGDTXSCC r2:STXDGGXT r3:GGSCTCTT r4:GTCGTGTS r5:TSXSDDXX r6:CTGDSDDX
#014 Lv02 T05 [combat] reply={"m":0} -> move 0 | tok=785p(384c)+5o 639ms
  r0:TCTSCDDS r1:SGDCDDXC r2:STXTXSCT r3:GGSDGGXT r4:GTCCTCTS r5:TSXGTGTX r6:CTGSSDXX
#015 Lv02 T06 [combat] reply={"m":0} -> move 0 | tok=770p(384c)+5o 466ms
  r0:TCTSCSXS r1:SGDCCDTC r2:STXTXSGT r3:GGSDGGCT r4:GTCCTCTS r5:TSXGTGTX r6:CTGSSDXX
#016 Lv02 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=725p(384c)+9o 505ms
  r0:TCTCDXXS r1:SGDSCSDD r2:STXTXSGD r3:GGSDGGCS r4:GTCCTCTS r5:TSXGTGTX r6:CTGSSDXX
#017 Lv02 T08 [combat] reply={"m":2} -> move 2 | tok=820p(384c)+5o 499ms
  r0:TCTDXSTS r1:SGTCSXXD r2:STDSDSDD r3:GGXTCSCS r4:GTSDXTTS r5:TSXGTGTX r6:CTGSSDXX
#018 Lv02 T09 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=838p(384c)+9o 498ms
  r0:TCTDXTTS r1:SGTCXDXD r2:STDSDXDD r3:GGXTCDCS r4:GTSDXTTS r5:TSXGTGTX r6:CTGSSDXX
#019 Lv02 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=800p(384c)+9o 482ms
  r0:TCTDSDCX r1:SGTCGGTS r2:STDSGSXD r3:GGXTCTCS r4:GTSDXTTS r5:TSXGTGTX r6:CTGSSDXX
#020 Lv02 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=797p(384c)+9o 487ms
  r0:TCTDSDCX r1:SGTCGGTS r2:STDSGSXS r3:GGXTCTCC r4:GTSDXTTC r5:TSXGTGTG r6:CTGSSDXD
#021 Lv02 T12 [combat] reply={"m":0} -> move 0 | tok=858p(384c)+5o 402ms
  r0:TCXDSDCX r1:SGDCGGTS r2:SDGSGSXS r3:GGDTCTCC r4:GTCDXTTC r5:TSSGTGTG r6:CTGSSDXD
#022 Lv02 T12 [bounty_draft] reply={"p":0} -> pick 0 | tok=664p(384c)+5o 492ms
#023 Lv03 T01 [combat] reply={"m":4} -> move 4 | tok=896p(384c)+5o 511ms
  r0:XSSXSXSG r1:GSGCSCST r2:TXGSGXTS r3:CGSTXXSC r4:SCDGXGDS r5:CXTTDTSC r6:TGCXSTGT
#024 Lv03 T02 [combat] reply={"m":2} -> move 2 | tok=816p(384c)+5o 485ms
  r0:XSSXDGCG r1:GSGCSXTT r2:TXGSSCCT r3:CGSTGXGC r4:SCDGXGDS r5:CXTTDTSC r6:TGCXSTGT
#025 Lv03 T03 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=846p(384c)+9o 506ms
  r0:TSTXDGCG r1:GSXCSXTT r2:DXTSSCCT r3:XSSTGXGC r4:GSDGXGDS r5:TXTTDTSC r6:TGCXSTGT
#026 Lv03 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=847p(384c)+9o 504ms
  r0:TDXTSXCG r1:GSTGCGTT r2:DSXXDXCT r3:XXTCSCGC r4:GSDTXXDS r5:TXTTDTSC r6:TGCXSTGT
#027 Lv03 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=753p(384c)+9o 498ms
  r0:CCSGXXGC r1:TXGSCXCG r2:GSXTDGTT r3:XDCGSXGT r4:GTSCXXDS r5:TDSDDTSC r6:TGCTSTGT
#028 Lv03 T06 [combat] reply={"m":4} -> move 4 | tok=838p(384c)+5o 479ms
  r0:CCSGXSTG r1:TXGSCTGC r2:GSXTDSCG r3:XDCGSGGT r4:GTSCGDDS r5:TDSDDTSC r6:TGCTSTGT
#029 Lv03 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=792p(384c)+9o 496ms
  r0:CCSTSGSG r1:TXGGXSTC r2:GSXSCTGG r3:XDCTDSCT r4:GTSCSDDS r5:TDSDDTSC r6:TGCTSTGT
#030 Lv03 T08 [combat] reply={"m":0} -> move 0 | tok=872p(384c)+5o 485ms
  r0:CCTGCDDG r1:TXSTGGTC r2:GSXSXCTG r3:XDCTCTGT r4:GTSCSSCS r5:TDSDDTSC r6:TGCTSTGT
#031 Lv03 T09 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=842p(384c)+9o 409ms
  r0:CSDGCXDS r1:TXSGCTTG r2:GSXTGDXG r3:XDCSCSTC r4:GTSTXSTG r5:TDSCXXGT r6:TGCTSDGT
#032 Lv03 T09 [bounty_draft] reply={"p":1} -> pick 1 | tok=661p(384c)+5o 475ms
#033 Lv04 T01 [combat] reply={"m":7} -> move 7 | tok=854p(384c)+5o 426ms
  r0:CCSTDTDX r1:GDCTCSTS r2:STDSCDCC r3:STCXGCSS r4:XDXTDXST r5:STTCXSGX r6:GXXGTTSS
#034 Lv04 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=823p(384c)+9o 504ms
  r0:CCSTDTTX r1:GDCTCSXS r2:STDSCDGC r3:STCXGCTS r4:XDXTDXDT r5:STTCXGTX r6:GXXGTTCS
#035 Lv04 T03 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=839p(384c)+9o 512ms
  r0:XTDTDTTX r1:CDSTCSXS r2:TTDSCDGC r3:CTCXGCTS r4:GDXTDXDT r5:XTTCXGTX r6:GXXGTTCS
#036 Lv04 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=820p(384c)+9o 477ms
  r0:DGGTDTTX r1:XGDTCSXS r2:CTSSCDGC r3:TGDXGCTS r4:CDCTDXDT r5:GDXCXGTX r6:GTTGTTCS
#037 Lv04 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=866p(384c)+9o 402ms
  r0:STCXDTTX r1:SDTSCSXS r2:XSDTCDGC r3:GCCTGCTS r4:XDGXDXDT r5:XGGTXGTX r6:CTXGTTCS
#038 Lv04 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=823p(384c)+9o 468ms
  r0:TXSGTXTX r1:XGTDDTXS r2:CDCXCSGC r3:TSDSCDTS r4:SCCTGCDT r5:SDGTDGTX r6:CTXGTTCS
#039 Lv04 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=805p(384c)+9o 519ms
  r0:TXSGXGTT r1:XGTDDXTG r2:CDCXCSGX r3:TSDSCDTC r4:SCCTGCDT r5:SDGTDGTX r6:CTXGTTCS
#040 Lv04 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=807p(384c)+9o 473ms
  r0:TXSTXDGC r1:XGTGXDXT r2:CDCXCSCX r3:TSDSCDGC r4:SCCTGCDT r5:SDGTDGTX r6:CTXGTTCS
#041 Lv04 T09 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=824p(384c)+9o 509ms
  r0:TXSTGSGC r1:XGTGDSXT r2:CDCCSDCX r3:TSDSCSGC r4:SCCTGCDT r5:SDGTDGTX r6:CTXGTTCS
#042 Lv04 T10 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=858p(384c)+9o 506ms
  r0:TXSTGCGC r1:XGTGDTXT r2:CDCCDCCX r3:TSDSCDGC r4:SCCTGCDT r5:SDGTDGTX r6:CTXGTTCS
#043 Lv04 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=807p(384c)+9o 494ms
  r0:TXSCXSTC r1:XGSTGCGT r2:CDTGDTXX r3:TSDSDDGC r4:SCCTGCDT r5:SDGTDGTX r6:CTXGTTCS
#044 Lv04 T12 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=831p(384c)+9o 471ms
  r0:SXSCTCTC r1:DGSTXSTT r2:CDTGGCGX r3:TTDSDTXC r4:XCCTGCGT r5:CDGTDGTX r6:CTXGTTCS
#045 Lv04 T13 [combat] reply={"m":4} -> move 4 | tok=808p(384c)+5o 508ms
  r0:GXSGDXTC r1:SGSCTCTT r2:XDTTXSCX r3:STDSDTXC r4:DXCTGCGT r5:CDGTDGTX r6:TTXGTTCS
#046 Lv04 T14 [combat] reply={"m":0} -> move 0 | tok=806p(384c)+5o 504ms
  r0:GXDDTGDC r1:SGSGXXTT r2:XDSCDCTX r3:STDSXSCC r4:DXCTDTXT r5:CDGTDCTX r6:TTXGTTCS
#047 Lv04 T15 [combat] reply={"m":0} -> move 0 | tok=776p(384c)+5o 485ms
  r0:GXDXCGDC r1:SGSCTXTT r2:XDSCSCTX r3:STDDTSCC r4:DXCGXTXT r5:CDGCXCTX r6:TTXSGTCS
#048 Lv04 T16 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=789p(384c)+9o 504ms
  r0:GXDSTSCC r1:SGSCXTCT r2:XDSXTSSX r3:STDDSSDC r4:DXCGTGDT r5:CDGCXCTX r6:TTXSGSTS
#049 Lv04 T17 [combat] reply={"m":0} -> move 0 | tok=862p(384c)+5o 502ms
  r0:GXGXTGSC r1:SGDCDSCT r2:XDSXGXCX r3:STDDSSGC r4:DXCGCGCD r5:CDGCXCCX r6:TTXSGSDS
#050 Lv04 T18 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=798p(384c)+9o 476ms
  r0:TCXTTGGC r1:SXDCDSXT r2:XDSXGXCX r3:STDDSSGG r4:DXCGCGXD r5:CDGCXCSX r6:TTXSGSDS
#051 Lv04 T19 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=829p(384c)+9o 512ms
  r0:TCXCCSTX r1:SXDCXGXC r2:XDSXDDXC r3:STDDSSCT r4:DXCGCSGG r5:CDGCXGXD r6:TTXSGCDX
#052 Lv04 T19 [bounty_draft] reply={"p":0} -> pick 0 | tok=655p(384c)+5o 472ms
#053 Lv05 T01 [combat] reply={"m":1} -> move 1 | tok=793p(512c)+5o 419ms
  r0:STTCCXGX r1:GCTGTGDT r2:TDXDSTDG r3:SDSGTGXX r4:TSDXTSCC r5:GSTSCDXG r6:XCDCXTTG
#054 Lv05 T02 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=879p(384c)+9o 492ms
  r0:STTCGXGX r1:GCTGTGDT r2:TDXDDSDG r3:SDSGXGXX r4:TSDXCSCC r5:GSTSCDXG r6:XCDCXTTG
#055 Lv05 T03 [combat] reply={"m":5} -> move 5 | tok=862p(384c)+5o 505ms
  r0:STTSGCCD r1:GCTCGDDG r2:TDXGTSCX r3:SDSDDTGG r4:TSDXSXDT r5:GSTSCSDT r6:XCDCXDXX
#056 Lv05 T04 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=893p(384c)+9o 510ms
  r0:SXDDTCCD r1:GTTSGDDG r2:TCTCGSCX r3:SDXGTTGG r4:TSSXSXDT r5:GSTSCSDT r6:XCDCXDXX
#057 Lv05 T05 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=802p(384c)+9o 488ms
  r0:SDTDSCCD r1:SXSXTDDG r2:GXDSGSCX r3:SCTCGTGG r4:TDXGTXDT r5:GSTXCSDT r6:XCDCXDXX
#058 Lv05 T06 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=839p(384c)+9o 482ms
  r0:SDTCCDSG r1:SXSDTCCD r2:GXDXXCDG r3:SCTSGDCX r4:TDXCSSGG r5:GSTXCXDT r6:XCDCDSDT
#059 Lv05 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=821p(384c)+9o 497ms
  r0:SDGTSSGG r1:SXTGTDSD r2:GDSDTCDG r3:SCTSGDCX r4:TDXCSSGG r5:GSTXCXDT r6:XCDCDSDT
#060 Lv05 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=819p(384c)+9o 488ms
  r0:SDGGXTCC r1:SXTTXDSD r2:GDSGTCDG r3:SCTSGDCX r4:TDXDSSGG r5:GSTDXXDT r6:XCDSDSDT
#061 Lv05 T09 [combat] reply={"m":0} -> move 0 | tok=745p(384c)+5o 486ms
  r0:GDSCXDCT r1:CXGSXGSD r2:TDDTCSCG r3:GCTGCTCX r4:TDXDSSGG r5:GSTDXXDT r6:XCDSDSDT
#062 Lv05 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=781p(384c)+9o 508ms
  r0:GDDXTDDT r1:CXSCXGCD r2:TDGSXSTG r3:GCDTCTSX r4:TDTGCSGG r5:GSXDSXDT r6:XCTSXSDT
#063 Lv05 T11 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=836p(384c)+9o 528ms
  r0:GDDTXCDT r1:CXSTTDCD r2:TDGCGGTG r3:GCDSCSSX r4:TDTGCSGG r5:GSXDSXDT r6:XCTSXSDT
#064 Lv05 T12 [combat] reply={"m":0} -> move 0 | tok=766p(384c)+5o 562ms
  r0:GDDCCTDT r1:CXSTXTCD r2:TDGCGXTG r3:GCDSCCSX r4:TDTGCCGG r5:GSXDXDDT r6:XCTSXGDT
#065 Lv05 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=750p(384c)+9o 524ms
  r0:GDDXDTDT r1:CXSCGGDD r2:TDGTSSCG r3:GCDGCXTX r4:TDTSTCSG r5:GSXGDCGT r6:XCTSCGDT
#066 Lv05 T14 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=775p(384c)+9o 485ms
  r0:GTGCXGDT r1:CXSCGGDD r2:TDGTSTCG r3:GCDGXTTX r4:TDTSTGSG r5:GSXGDSGT r6:XCTSCGDT
#067 Lv05 T15 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=845p(384c)+9o 484ms
  r0:GSGCDDGG r1:CCSCXSDT r2:TTGTGXTD r3:GTCGSTDG r4:TXTSXTCX r5:GSXGDSST r6:XCTSCGDT
#068 Lv05 T15 [power_draft] reply={"p":2} -> pick 2 | tok=694p(384c)+5o 503ms
#069 Lv06 T01 [combat] reply={"m":7} -> move 7 | tok=908p(384c)+5o 484ms
  r0:GXXGXDXT r1:TXTDTSGG r2:XGDDSGTC r3:DGDTGSXS r4:SXCGGTCD r5:XCCSTGDD r6:GSXTGTCC
#070 Lv06 T02 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=869p(384c)+9o 524ms
  r0:GXXGXTST r1:TXTDDTGG r2:XGDDCXTC r3:DGDTSDXS r4:SXCGXSCD r5:XCCSTGDD r6:GSXTSSCC
#071 Lv06 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=865p(384c)+9o 490ms
  r0:GDTCSGST r1:TGXDCTGG r2:GXTGXTTC r3:DGDDCXXS r4:SXCTSDCD r5:XCCGXSDD r6:GSXTTGCC
#072 Lv06 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=887p(384c)+9o 469ms
  r0:GDTCTDDG r1:TGXDSSCT r2:GXTGCSSC r3:DGDDCCTS r4:SXCTSDCD r5:XCCGXSDD r6:GSXTTGCC
#073 Lv06 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=944p(384c)+9o 414ms
  r0:GCGDSXGX r1:TDTCCDSG r2:GGXDTDSD r3:GXTGCSXS r4:SXCTSDTD r5:XCCGXSDD r6:GSXTTGCC
#074 Lv06 T06 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=901p(384c)+9o 511ms
  r0:GCGDSCCG r1:TDTCCSGS r2:GGXDTGSS r3:GXTGCGXC r4:SXCTSXTX r5:XCCGXSDG r6:GSXTTGCC
#075 Lv06 T07 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=924p(384c)+9o 484ms
  r0:GCDDSCCG r1:CDGCCSGS r2:CDCDTGSS r3:DXTGCGXC r4:SDCTSXTX r5:XCCGXSDG r6:GSXTTGCC
#076 Lv06 T08 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=890p(384c)+9o 496ms
  r0:GGTDSCCG r1:GGDCCSGS r2:CDGDTGSS r3:XTTGCGXC r4:SCCTSXTX r5:XCCGXSDG r6:GSXTTGCC
#077 Lv06 T09 [combat] reply={"m":12} -> move 12 | tok=1043p(384c)+5o 478ms
  r0:GGTGSSXD r1:GGDDSXSG r2:CDGDTSGS r3:XTTGCGSS r4:SCCTSGTC r5:XCCGXSDG r6:GSXTTGCC
#078 Lv06 T10 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=886p(384c)+9o 511ms
  r0:XGTSSCDD r1:GXGGSGXG r2:CGCDTDGS r3:XTDGCSXS r4:SCCTSXTC r5:XCCGXSDG r6:GSXTTGCC
#079 Lv06 T10 [bounty_draft] reply={"p":1} -> pick 1 | tok=682p(384c)+5o 488ms
#080 Lv07 T01 [combat] reply={"m":9} -> move 9 | tok=953p(384c)+5o 396ms
  r0:XCDXXSXS r1:TSTCSSDG r2:GGXSDTDS r3:XSDTDGCS r4:XSXCXXDT r5:SDCTXDTX r6:TSTTDDTX
#081 Lv07 T02 [combat] reply={"m":1} -> move 1 | tok=974p(384c)+5o 400ms
  r0:XSDXXSXS r1:TCTCSSDG r2:GXXSDTDS r3:XDDTDGCS r4:XCXCXXDT r5:DSCTXDTX r6:TGTTDDTX
#082 Lv07 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=949p(384c)+9o 458ms
  r0:XSDXXSXG r1:TCTCSSDD r2:GXXSDTDS r3:XDDTDGCG r4:XCXCXXDT r5:DSCTXDTX r6:TGTTDDTX
#083 Lv07 T04 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=881p(384c)+9o 447ms
  r0:DCSSTGDS r1:XSGTDXTS r2:TTDTCXDG r3:GSDGSDCG r4:XCTTDXGT r5:DSCCXTTX r6:TGTSDTTX
#084 Lv07 T05 [combat] reply={"m":7} -> move 7 | tok=934p(384c)+5o 493ms
  r0:DTDXTCDS r1:XCSSDSTS r2:TSGTCGDG r3:GTDTSGCG r4:XSDGDDGT r5:DSTTXTTX r6:TGTSDTTX
#085 Lv07 T06 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=864p(384c)+9o 506ms
  r0:DTDXDSGG r1:XCSSTCXX r2:TSGTDSCT r3:GTDTCGTS r4:XSDGSGGT r5:DSTTXTSX r6:TGTSDTCX
#086 Lv07 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=845p(384c)+9o 564ms
  r0:DGSDXDGG r1:XTGDCSGX r2:TCDGDCXT r3:GTGTTSCS r4:XSDTDGTT r5:DSDSCXSX r6:TGTSDTCX
#087 Lv07 T08 [combat] reply={"m":0} -> move 0 | tok=857p(384c)+5o 505ms
  r0:DTGGDDGG r1:XXTXXSGX r2:TTDTCCXT r3:GCXCDSCS r4:XTDTDGTT r5:DCDSCXSX r6:TGTSDTCX
#088 Lv07 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=839p(384c)+9o 430ms
  r0:DCTXDDGG r1:XCTGCSGX r2:TTDTTCXT r3:GCXCSSCS r4:XTDTCGTT r5:DCDSCXSX r6:TGTSDTCX
#089 Lv07 T10 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=837p(384c)+9o 500ms
  r0:DCTDTDGG r1:DXTXDSGX r2:XGDGCCXT r3:GTXCSSCS r4:XTDTCGTT r5:DCDSCXSX r6:TGTSDTCX
#090 Lv07 T11 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=822p(384c)+9o 494ms
  r0:DCTDGDGG r1:DXTXCSGX r2:XGDGTCXT r3:GTXSGSCS r4:XTDTTGTT r5:DCDSDXSX r6:TGTSDTCX
#091 Lv07 T12 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=808p(384c)+9o 492ms
  r0:GCGDGDGG r1:DCGTCSGX r2:DGDCTCXT r3:GTTXGSCS r4:XTSXTGTT r5:DCGGDXSX r6:TGSTDTCX
#092 Lv07 T13 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=794p(384c)+9o 495ms
  r0:GCGDCSCD r1:DCGTTDCG r2:DGDCTSXX r3:GTTXGCXT r4:XTSXCSCS r5:DCGDTXSX r6:TGSTDTCX
#093 Lv07 T14 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=906p(384c)+9o 500ms
  r0:GCGDCCXD r1:DCGTTSCD r2:DGDCTDCG r3:GTTXGSXX r4:XTSXCCXT r5:DCGDTXCX r6:TGSTDTCX
#094 Lv07 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=836p(384c)+9o 482ms
  r0:GCGDCCXG r1:DCGTTSCG r2:DGDCTDCS r3:GTTXGSXC r4:XTSXCCTD r5:DCGDTXCD r6:TGSTDTCG
#095 Lv07 T16 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=867p(384c)+9o 506ms
  r0:GCGDCSTS r1:DCGTCTTG r2:DGDCTXXG r3:GTTXTDCC r4:XTSXGSXD r5:DCGDTXTD r6:TGSTDTCG
#096 Lv07 T17 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=820p(384c)+9o 506ms
  r0:GCGCDSXS r1:DCGDCSTG r2:DGDCCXXG r3:GTTXTDCC r4:XTSXGSXD r5:DCGDTXTD r6:TGSTDTCG
#097 Lv07 T18 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=840p(384c)+9o 494ms
  r0:GCGDXGDS r1:DCGDGSXG r2:DGDCTSTG r3:GTTXTDCC r4:XTSXGSXD r5:DCGDTXTD r6:TGSTDTCG
#098 Lv07 T19 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=858p(384c)+9o 488ms
  r0:GCGDXXDS r1:DCGDGDXG r2:DGDCTXTG r3:GTTXTGCC r4:XTSXGDXD r5:DCGDTXTD r6:TGSTDTCG
#099 Lv07 T19 [bounty_draft] reply={"p":1} -> pick 1 | tok=683p(384c)+5o 420ms
#100 Lv08 T01 [combat] reply={"m":14} -> move 14 | tok=992p(384c)+5o 572ms
  r0:XGXGDTSG r1:TTXXDSTT r2:GGTSCTTS r3:GSTCTXDX r4:SXCGCSCD r5:GXTDTCCG r6:TDDGDSGX
#101 Lv08 T02 [combat] reply={"m":2} -> move 2 | tok=974p(384c)+5o 493ms
  r0:XCSCSCTG r1:TGXGSTST r2:GTXXDSTS r3:GGTSDTTX r4:SSTCCXDD r5:GXCGTSCG r6:TXTGTSGX
#102 Lv08 T03 [combat] reply={"m":4} -> move 4 | tok=901p(384c)+5o 404ms
  r0:XCSCSCXG r1:TGXGSSGT r2:GTXXDSCS r3:GGTSDTCX r4:SSTCCXDD r5:GXCGTSCG r6:TXTGTSGX
#103 Lv08 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=947p(384c)+9o 504ms
  r0:XCSTDDXG r1:TGSSGSGT r2:GTXGSDCS r3:GGTSSTCX r4:SSTCCXDD r5:GXCGTSCG r6:TXTGTSGX
#104 Lv08 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=882p(384c)+9o 505ms
  r0:XCXCSDXG r1:TGSTXGGT r2:GTXGCDCS r3:GGTSDTCX r4:SSTCCXDD r5:GXCGTSCG r6:TXTGTSGX
#105 Lv08 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=925p(384c)+9o 488ms
  r0:TSDGGDXG r1:XCTCSGGT r2:SXDTXDCS r3:STTGCTCX r4:CCSSDXDD r5:GGTGTSCG r6:DGTGTSGX
#106 Lv08 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=886p(384c)+9o 493ms
  r0:TSDGDDTG r1:XCTCSCGT r2:SXDTXGCS r3:STTGCTCX r4:CCSSDXDD r5:GGTGTSCG r6:DGTGTSGX
#107 Lv08 T08 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=966p(384c)+9o 492ms
  r0:TSGSTXCG r1:XCTCSCXG r2:SXDTXCCT r3:STTGCGCS r4:CCSSXTTX r5:GGTGTSGG r6:DGTGTSGX
#108 Lv08 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=937p(384c)+9o 495ms
  r0:TSGSTXXG r1:XCTCSXDG r2:SXDTXCXT r3:STTGCGDS r4:CCSSXTTX r5:GGTGTSGG r6:DGTGTSGX
#109 Lv08 T10 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=909p(384c)+9o 508ms
  r0:TSGSCTTG r1:XCTCTXCG r2:SXDTSDDT r3:STTGXCCS r4:CCSSCGDX r5:GGTGXSGG r6:DGTGTSGX
#110 Lv08 T11 [combat] reply={"m":2} -> move 2 | tok=906p(384c)+5o 777ms
  r0:TGXTCTTG r1:TSXCTXCG r2:SCGDSDDT r3:STGGXCCS r4:CCSSCGDX r5:GGTGXSGG r6:DGTGTSGX
#111 Lv08 T12 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=887p(384c)+9o 514ms
  r0:TGXTCTTG r1:CTXCTXCG r2:GCGDSDDT r3:TTGGXCCS r4:CCSSCGDX r5:GGTGXSGG r6:DGTGTSGX
#112 Lv08 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=870p(384c)+9o 494ms
  r0:TGXCTGXG r1:CTXCCXCG r2:GCGDSDDT r3:TTGGXCCS r4:CCSSCGDX r5:GGTGXSGG r6:DGTGTSGX
#113 Lv08 T14 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=837p(384c)+9o 489ms
  r0:TGXTGDSG r1:CTXCXSXG r2:GCGSTGXT r3:TTGGXCCS r4:CCSSCGDX r5:GGTGXSGG r6:DGTGTSGX
#114 Lv08 T15 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=949p(384c)+9o 515ms
  r0:TGXTGTCG r1:CTXCGDXG r2:GCGSXSST r3:TTGGTGGS r4:CCSSXGXD r5:GGTGXSGG r6:DGTGTSGX
#115 Lv08 T16 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=900p(384c)+9o 505ms
  r0:TGXTGTTG r1:CTXCGDXG r2:GCGSXSTT r3:TTGGTGTS r4:CCSSXXCD r5:GGTGXSXG r6:DGTGTSSX
#116 Lv08 T17 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=815p(384c)+9o 461ms
  r0:TGXXDTSS r1:CTXCDXSG r2:GCGSCTGG r3:TTGGXDGX r4:CCSSTGXD r5:GGTGXSCG r6:DGTGTSSX
#117 Lv08 T18 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=818p(384c)+9o 517ms
  r0:TGXDDTDS r1:CTXCDXDS r2:GCGXCTCG r3:TTGXXDSX r4:CCSCTGXD r5:GGTSXSCG r6:DGTSTSSX
#118 Lv08 T19 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=822p(384c)+9o 497ms
  r0:TCXCXTDS r1:TGCSDXDS r2:CTGSCTCG r3:GCGDXDSX r4:TTSSTGXD r5:GGTXXSCG r6:DGTXTSSX
#119 Lv08 T20 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=876p(384c)+9o 474ms
  r0:XXCXXTDS r1:CDGXDXDS r2:TGCSCTCG r3:GTXDXDSX r4:TTSSTGXD r5:GGTXXSCG r6:DGTXTSSX
#120 Lv08 T20 [bounty_draft] reply={"p":1} -> pick 1 | tok=691p(384c)+5o 514ms
#121 Lv09 T01 [combat] reply={"m":1} -> move 1 | tok=935p(384c)+5o 467ms
  r0:XGXSCXDT r1:GSDSGGXG r2:DGCGXTTS r3:XGCGGDDC r4:TSSDTCGT r5:XTTDDGDX r6:SDGCDSXT
#122 Lv09 T02 [combat] reply={"m":1} -> move 1 | tok=929p(384c)+5o 423ms
  r0:XDXSCXDT r1:SCDSGGXG r2:DTCGXTTS r3:XGCGGDDC r4:TSSDTCGT r5:XTTDDGDX r6:SDGCDSXT
#123 Lv09 T03 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=905p(384c)+9o 512ms
  r0:XXTTCXDT r1:SDXTSGXG r2:DCDXXTTS r3:XTCCGDDC r4:TGCSTCGT r5:XSSTDGDX r6:SDGSCSXT
#124 Lv09 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=902p(384c)+9o 490ms
  r0:XXTGXXDT r1:SGTTCGXG r2:DSXTSTTS r3:XTCCGDDC r4:TGTSTCGT r5:XSSTDGDX r6:SDGSCSXT
#125 Lv09 T05 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=915p(384c)+9o 632ms
  r0:XCTCXGGT r1:SXCSDGDG r2:DGTGCTTS r3:XSTTSDDC r4:TTXTGCGT r5:XGCCDGDX r6:SDGSCSXT
#126 Lv09 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=867p(384c)+9o 470ms
  r0:TTCCXGGT r1:XCTSDGDG r2:SXGGCTTS r3:DGTTSDDC r4:XSCXGCGT r5:XGCCDGDX r6:SDGSCSXT
#127 Lv09 T07 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=886p(384c)+9o 480ms
  r0:TCSTTGGT r1:XSXGXGDG r2:STSGDTTS r3:DXTSCDDC r4:XSTTSCGT r5:XGCXGGDX r6:SDGSDSXT
#128 Lv09 T08 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=837p(384c)+9o 500ms
  r0:CCSTDDXX r1:GSXGTDXT r2:GTSGXGDS r3:TDTSCTTC r4:XSTTSCGT r5:SGCXGGDX r6:SDGSDSXT
#129 Lv09 T09 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=927p(384c)+9o 513ms
  r0:TCDTDDXX r1:CSTGTDXT r2:TSSGXGDS r3:CDSSCTTC r4:GXXTSCGT r5:GGCXGGDX r6:TDGSDSXT
#130 Lv09 T10 [combat] reply={"m":1} -> move 1 | tok=966p(384c)+5o 482ms
  r0:TGGSDSXX r1:CCSDSDXT r2:TSDTTGDS r3:CSTSGTTC r4:GDSGCCGT r5:GGCTGGDX r6:TDGSDSXT
#131 Lv09 T11 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=958p(384c)+9o 517ms
  r0:TGGXGDXX r1:CCSSGSXT r2:TSDCTGDS r3:CSTSGTTC r4:GDSGCCGT r5:GGCTGGDX r6:TDGSDSXT
#132 Lv09 T12 [combat] reply={"m":8} -> move 8 | tok=997p(384c)+5o 437ms
  r0:TGGXXDXX r1:CCSSTSXT r2:TSDCTTDS r3:CSTSSTTC r4:GDSGCCGT r5:GGCTGGDX r6:TDGSDSXT
#133 Lv09 T13 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=900p(384c)+9o 537ms
  r0:TGTCGTSX r1:CGGXXDXT r2:TCSSXSXS r3:CSDCTTDC r4:GDTGCCGT r5:GGCTGGDX r6:TDGSDSXT
#134 Lv09 T14 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=825p(384c)+9o 519ms
  r0:TGCGDCCS r1:CGTCXGTT r2:TCTGTCGS r3:CSGCGTDC r4:GDSXXDGT r5:GGDSXSDX r6:TDGSDSXT
#135 Lv09 T15 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=880p(384c)+9o 474ms
  r0:TGXSXCCS r1:CGCTDGTT r2:TCTDXCGS r3:CSTSTTDC r4:GDXCXDGT r5:GGDGXSDX r6:TDGCDSXT
#136 Lv09 T15 [bounty_draft] reply={"p":0} -> pick 0 | tok=682p(384c)+5o 476ms
#137 Lv10 T01 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=890p(384c)+9o 498ms
  r0:DCCTGCTG r1:SDTCGSXG r2:TXTCSGXX r3:GXSGXDST r4:DGGXXDDC r5:GSXDSSTG r6:STCGDGDG
#138 Lv10 T02 [combat] reply={"m":2} -> move 2 | tok=893p(384c)+5o 511ms
  r0:DCCGDCTG r1:SDGXGSXG r2:TXCXGGXX r3:GXDSSDST r4:DGSGXDDC r5:GSGDSSTG r6:STCGDGDG
#139 Lv10 T03 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=856p(384c)+9o 488ms
  r0:DCGDDTTG r1:SDSXCCXG r2:TXCGDSXX r3:GXCTGDST r4:DGDGXDDC r5:GSGDSSTG r6:STCGDGDG
#140 Lv10 T04 [combat] reply={"m":0} -> move 0 | tok=858p(384c)+5o 493ms
  r0:DCGDDXCC r1:SDSXCGTG r2:TXCGSSXG r3:GXCTGTST r4:DGDGXCDC r5:GSGDSSTG r6:STCGDGDG
#141 Lv10 T05 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=811p(384c)+9o 512ms
  r0:DSXCCTSC r1:SCGDDXCG r2:TDSXCGTG r3:GXCGGTXT r4:DXCTXCDC r5:GSDDSSTG r6:STCGDGDG
#142 Lv10 T06 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=901p(384c)+9o 497ms
  r0:DSGSDDTC r1:SCXCTXSC r2:TDSCDXDT r3:GXCDCGSG r4:DXCTDTDT r5:GSDDSSTC r6:STCGDGDC
#143 Lv10 T07 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=912p(384c)+9o 494ms
  r0:DSGGCSGT r1:SCXDGDSC r2:TDSSTXDT r3:GXCGSXSG r4:DXCSDGDT r5:GSDDSSTC r6:STCGDGDC
#144 Lv10 T08 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=883p(384c)+9o 536ms
  r0:DSXXCSGT r1:SCGGCDSC r2:TDXDGXDT r3:GXCGTXSG r4:DXCSDGDT r5:GSDDSSTC r6:STCGDGDC
#145 Lv10 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=881p(384c)+9o 452ms
  r0:DTSXCSGT r1:SCXGCDSC r2:TSCDGXDT r3:GSXGTXSG r4:DCGSDGDT r5:GSDDSSTC r6:STDGDGDC
#146 Lv10 T10 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=845p(384c)+9o 493ms
  r0:CTGXCSGT r1:DSSGCDSC r2:TCXDGXDT r3:GTXGTXSG r4:DCGSDGDT r5:GSDDSSTC r6:STDGDGDC
#147 Lv10 T11 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=923p(384c)+9o 477ms
  r0:CTCXGSGT r1:DSGGXSGC r2:TCSXCDDT r3:GTXGCXSG r4:DCXDGXDT r5:GSGGTGTC r6:STDGDGDC
#148 Lv10 T12 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=844p(384c)+9o 512ms
  r0:CTCXGSGT r1:DSGXXSGC r2:TCSSCDDT r3:GTXCCXSG r4:DCXCDXDT r5:GSGGTGTC r6:STDXDGDC
#149 Lv10 T13 [combat] reply={"m":5} -> move 5 | tok=863p(384c)+5o 534ms
  r0:CTCXGSGT r1:DTCCGSGC r2:TSDXCDDT r3:GCCSCXSG r4:DTGCDXDT r5:SCGCTGTC r6:STSDDGDC
#150 Lv10 T14 [combat] reply={"m":2} -> move 2 | tok=803p(384c)+5o 439ms
  r0:CGXSGSGT r1:DTCCGSGC r2:TTCGCDDT r3:GSDXSXSG r4:DTGCDXDT r5:SCGXTGTC r6:STSDDGDC
#151 Lv10 T15 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=878p(384c)+9o 478ms
  r0:CGSTGCGT r1:DTXXDSGC r2:TTCSXSDT r3:GSDCSDSG r4:DTGCDXDT r5:SCGXTGTC r6:STSDDGDC
#152 Lv10 T16 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=895p(384c)+9o 552ms
  r0:CGXCCDXT r1:DTSTGDSC r2:TTCSDCDT r3:GSDCSDGG r4:DTGCDXGT r5:SCGXTGTC r6:STSDDGDC
#153 Lv10 T17 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=813p(384c)+9o 488ms
  r0:CGXTXDXT r1:DTSTCGXC r2:TTCSGTST r3:GSDCSCGG r4:DTGCDXGT r5:SCGXTGTC r6:STSDDGDC
#154 Lv10 T18 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=918p(384c)+9o 494ms
  r0:CGGTGCDT r1:DTTSCCTC r2:TTSSTXST r3:GSDTCCXG r4:DTDCXDGT r5:SCGXGGXC r6:STSDCCDC
#155 Lv10 T19 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=901p(384c)+9o 486ms
  r0:TXSDGCDT r1:CCTTCCTC r2:DCGSTXST r3:GGDTCCXG r4:DSDCXDGT r5:SCGXGGXC r6:STSDCCDC
#156 Lv10 T20 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=919p(384c)+9o 529ms
  r0:TXXCCXDT r1:TXSDGCTC r2:CCTTCCST r3:DCDSTXXG r4:DSDTCCGT r5:SCXCXDXC r6:STSDCCDC
```

</details>
