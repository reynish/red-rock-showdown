# Game 08 · BULWARK (Tank) — STOPPED @ LV 15 (CAP 400)

- **Agent:** `BULWARK` (Tank persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **STOPPED @ LV 15 (CAP 400)** (`stopped`, Level `15/15`, Stage `3`) — step cap `400` reached while `in_progress` (not a hero defeat)
- **Final Hero:** LV `15` | HP `349/390` | SHD `0` | ATK `33` | Mult `1.6x`
- **Final Powers (2/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] TAKE COVER` (T2 cactus, 10g)
- **Bounties Picked (12):** `saloon_tonic`, `saloon_tonic`, `bandolier_charge`, `bandolier_charge`, `saloon_tonic`, `saloon_tonic`, `saloon_tonic`, `bandolier_charge`, `iron_sights`, `bandolier_charge`, `saloon_tonic`, `saloon_tonic`
- **Combat Telemetry:** `386` swaps | `104` extra turns | `4444` dmg dealt | `1932` dmg taken
- **LLM Usage & Timing:** `400` decisions (`0` fallbacks) | Prompt `362,896` tok (Cached `154,496` tok, `42.6%`) | Completion `2,705` tok | Total `365,601` tok | `205.68s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 3` — (2,1-2,2) 4X ~26dmg +TURN | Dealt 26 dmg; +1 EXTRA TURN |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 42/68hp | `move 14` — (4,4-4,5) 5T +TURN | +1 EXTRA TURN |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 42/68hp | `move 2` — (1,4-1,5) 5G +TURN +5gold | +1 EXTRA TURN |
| 4 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 5/6) | [0]*DUST DRIFTER 42/68hp | `move 3` — (2,4-3,4) 4T +TURN | +1 EXTRA TURN |
| 5 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 5/6) | [0]*DUST DRIFTER 42/68hp | `tmove 0 2` — (2,7-3,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; Took 10 dmg |
| 6 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 2/6) | [0]*DUST DRIFTER 12/68hp | `tmove 0 7` — (3,5-4,5) 4C +TURN | +1 EXTRA TURN |
| 7 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 2/6) | [0]*DUST DRIFTER 12/68hp | `move 5` — (3,3-3,4) 5T +TURN | +1 EXTRA TURN |
| 8 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 2/6) | [0]*DUST DRIFTER 12/68hp | `move 0` — (0,6-0,7) 3T | (0,6-0,7) 3T |
| 9 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 2/6) | [0]*DUST DRIFTER 12/68hp | `move 0` — (0,5-1,5) 4T +TURN | +1 EXTRA TURN |
| 10 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 2/6) | [0]*DUST DRIFTER 12/68hp | `move 1` — (2,3-2,4) 4D+3S +TURN | Cast SNAP SHOT; Dealt 12 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 11 | 1 | `bounty_draft` | 170/180hp 18atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 2 (HP 170->210) |
| 12 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `tmove 0 3` — (2,4-3,4) 3X ~18dmg | Dealt 18 dmg |
| 13 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 69/87hp | `move 2` — (2,4-2,5) 4T +TURN | +1 EXTRA TURN |
| 14 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 69/87hp | `move 2` — (2,4-3,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 15 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 69/87hp | `move 1` — (0,5-1,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg |
| 16 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 39/87hp | `move 5` — (3,5-4,5) 3D+3T | (3,5-4,5) 3D+3T |
| 17 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 39/87hp | `move 5` — (4,1-5,1) 3S | (4,1-5,1) 3S |
| 18 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 39/87hp | `tmove 0 0` — (4,3-5,3) 3C | (4,3-5,3) 3C |
| 19 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 39/87hp | `move 1` — (2,2-2,3) 3X ~18dmg | Dealt 18 dmg |
| 20 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 21/87hp | `move 0` — (0,2-0,3) 3D | (0,2-0,3) 3D |
| 21 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 21/87hp | `move 0` — (1,0-2,0) 3G +3gold | Dealt 21 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 22 | 2 | `bounty_draft` | 210/210hp 18atk · [0]SNAP SHOT(T1 4/6) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 3 (HP 210->240) |
| 23 | 3 | `combat` | 240/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 3` — (2,0-2,1) 4D +TURN | +1 EXTRA TURN |
| 24 | 3 | `combat` | 240/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 8` — (5,1-5,2) 3X ~18dmg | Dealt 18 dmg |
| 25 | 3 | `combat` | 240/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 59/77hp · [1]DUST DRIFTER 77/77hp | `move 7` — (5,6-6,6) 3T | (5,6-6,6) 3T |
| 26 | 3 | `combat` | 240/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 59/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 2` — (2,3-2,4) 3S | (2,3-2,4) 3S |
| 27 | 3 | `combat` | 240/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 59/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (6,2-6,3) 3G +3gold | Took 11 dmg |
| 28 | 3 | `combat` | 229/240hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 59/77hp · [1]DUST DRIFTER 77/77hp | `move 0` — (0,4-1,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg |
| 29 | 3 | `combat` | 229/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 29/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (1,6-1,7) 3X ~18dmg | Dealt 18 dmg |
| 30 | 3 | `combat` | 229/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 11/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (1,1-1,2) 3S | Took 11 dmg |
| 31 | 3 | `combat` | 218/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 11/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 5` — (6,1-6,2) 3S | Took 15 dmg |
| 32 | 3 | `combat` | 203/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 11/77hp · [1]DUST DRIFTER 77/77hp | `move 15` — (3,5-3,6) 5T +TURN | Dealt 11 dmg; KO'd DUST DRIFTER; +1 EXTRA TURN |
| 33 | 3 | `combat` | 203/240hp 18atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 77/77hp | `move 3` — (1,6-1,7) 4C +TURN | +1 EXTRA TURN |
| 34 | 3 | `combat` | 203/240hp 18atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 77/77hp | `move 0` — (1,1-1,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; +1 EXTRA TURN |
| 35 | 3 | `combat` | 203/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 47/77hp | `tmove 1 1` — (2,4-3,4) 3G +3gold | (2,4-3,4) 3G +3gold |
| 36 | 3 | `combat` | 203/240hp 18atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 47/77hp | `move 0` — (0,2-0,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; Took 11 dmg |
| 37 | 3 | `combat` | 192/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 17/77hp | `move 2` — (0,1-1,1) 3X ~18dmg | Dealt 17 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 38 | 3 | `bounty_draft` | 192/240hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 4 (HP 192->240) |
| 39 | 4 | `combat` | 240/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `move 4` — (1,2-2,2) 3D+4G +TURN +4gold | +1 EXTRA TURN |
| 40 | 4 | `combat` | 240/240hp 20atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 7` — (4,5-5,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; Took 12 dmg |
| 41 | 4 | `combat` | 228/240hp 20atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 60/98hp · [1]DUST DRIFTER 81/81hp | `move 0` — (0,4-1,4) 4S +TURN | +1 EXTRA TURN |
| 42 | 4 | `combat` | 228/240hp 20atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 60/98hp · [1]DUST DRIFTER 81/81hp | `move 0` — (1,3-2,3) 4D +TURN | Dealt 24 dmg; +1 EXTRA TURN |
| 43 | 4 | `combat` | 228/240hp 20atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 36/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 5` — (5,5-5,6) 3T | (5,5-5,6) 3T |
| 44 | 4 | `combat` | 228/240hp 20atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 36/98hp · [1]DUST DRIFTER 81/81hp | `move 0` — (0,3-1,3) 3G +3gold | (0,3-1,3) 3G +3gold |
| 45 | 4 | `combat` | 228/240hp 20atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 36/98hp · [1]DUST DRIFTER 81/81hp | `move 11` — (5,3-6,3) 3C | (5,3-6,3) 3C |
| 46 | 4 | `combat` | 228/240hp 20atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 36/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 4` — (3,1-3,2) 3T | (3,1-3,2) 3T |
| 47 | 4 | `combat` | 228/240hp 20atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 36/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (2,2-3,2) 3T+3C | (2,2-3,2) 3T+3C |
| 48 | 4 | `combat` | 228/240hp 20atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 36/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 2` — (3,2-3,3) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 36 dmg; KO'd CATTLE RUSTLER; +1 EXTRA TURN |
| 49 | 4 | `combat` | 228/240hp 20atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 2` — (3,1-3,2) 3X ~20dmg | Dealt 20 dmg |
| 50 | 4 | `combat` | 228/240hp 20atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 61/81hp | `move 2` — (1,5-2,5) 3S | (1,5-2,5) 3S |
| 51 | 4 | `combat` | 228/240hp 20atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 61/81hp | `move 2` — (2,3-3,3) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; +1 EXTRA TURN |
| 52 | 4 | `combat` | 228/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 23/81hp | `tmove 1 2` — (2,4-3,4) 3X ~20dmg | Dealt 20 dmg |
| 53 | 4 | `combat` | 228/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 3/81hp | `tmove 1 0` — (0,1-0,2) 3T | (0,1-0,2) 3T |
| 54 | 4 | `combat` | 228/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 3/81hp | `move 0` — (1,2-2,2) 3S | Took 11 dmg |
| 55 | 4 | `combat` | 217/240hp 20atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 3/81hp | `move 7` — (5,4-5,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 3 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 56 | 4 | `bounty_draft` | 217/240hp 20atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 5 (HP 217->240) |
| 57 | 5 | `combat` | 240/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 5` — (4,6-4,7) 5G +TURN +5gold | +1 EXTRA TURN |
| 58 | 5 | `combat` | 240/240hp 22atk · [0]SNAP SHOT(T1 5/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 6` — [target 1] (5,4-5,5) 3X ~22dmg+3G FIRE:SNAP_SHOT | Targeted [1] CATTLE RUSTLER; Cast SNAP SHOT; Dealt 69 dmg; Took 14 dmg |
| 59 | 5 | `combat` | 226/240hp 22atk · [0]SNAP SHOT(T1 2/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 34/103hp | `tmove 1 6` — (3,1-3,2) 4T +TURN | +1 EXTRA TURN |
| 60 | 5 | `combat` | 226/240hp 22atk · [0]SNAP SHOT(T1 2/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 34/103hp | `tmove 1 6` — (5,4-6,4) 3S | Took 14 dmg |
| 61 | 5 | `combat` | 212/240hp 22atk · [0]SNAP SHOT(T1 2/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 34/103hp | `tmove 1 4` — (2,5-2,6) 4S +TURN | +1 EXTRA TURN |
| 62 | 5 | `combat` | 212/240hp 22atk · [0]SNAP SHOT(T1 2/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 34/103hp | `tmove 1 1` — (2,6-2,7) 3C | (2,6-2,7) 3C |
| 63 | 5 | `combat` | 212/240hp 22atk · [0]SNAP SHOT(T1 2/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 34/103hp | `tmove 1 4` — (3,4-3,5) 3S | (3,4-3,5) 3S |
| 64 | 5 | `combat` | 212/240hp 22atk · [0]SNAP SHOT(T1 2/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 34/103hp | `tmove 1 2` — (2,5-3,5) 3X ~22dmg | Dealt 22 dmg |
| 65 | 5 | `combat` | 212/240hp 22atk · [0]SNAP SHOT(T1 2/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 12/103hp | `tmove 1 12` — (6,6-6,7) 3D | (6,6-6,7) 3D |
| 66 | 5 | `combat` | 212/240hp 22atk · [0]SNAP SHOT(T1 2/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 12/103hp | `tmove 1 12` — (6,4-6,5) 3D+3C | (6,4-6,5) 3D+3C |
| 67 | 5 | `combat` | 212/240hp 22atk · [0]SNAP SHOT(T1 2/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 12/103hp | `tmove 1 10` — (5,3-6,3) 3S | Took 14 dmg |
| 68 | 5 | `combat` | 198/240hp 22atk · [0]SNAP SHOT(T1 2/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 12/103hp | `tmove 1 7` — (6,4-6,5) 3D | (6,4-6,5) 3D |
| 69 | 5 | `combat` | 198/240hp 22atk · [0]SNAP SHOT(T1 2/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 12/103hp | `tmove 1 2` — (1,5-2,5) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 12 dmg; KO'd CATTLE RUSTLER; +1 EXTRA TURN |
| 70 | 5 | `combat` | 198/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 3` — (4,6-4,7) 3T | Took 15 dmg |
| 71 | 5 | `combat` | 183/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 2` — (1,5-1,6) 3T | (1,5-1,6) 3T |
| 72 | 5 | `combat` | 183/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 1` — (0,4-1,4) 3X ~22dmg | Dealt 22 dmg |
| 73 | 5 | `combat` | 183/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 119/141hp | `move 2` — (1,4-1,5) 3S+3T | (1,4-1,5) 3S+3T |
| 74 | 5 | `combat` | 183/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 119/141hp | `tmove 0 6` — (4,2-4,3) 3S | Took 15 dmg |
| 75 | 5 | `combat` | 168/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 119/141hp | `move 0` — (0,3-0,4) 3X ~22dmg | Dealt 22 dmg |
| 76 | 5 | `combat` | 168/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 97/141hp | `move 7` — (3,3-4,3) 5S +TURN | +1 EXTRA TURN |
| 77 | 5 | `combat` | 168/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 97/141hp | `move 5` — (4,2-5,2) 4D +TURN | Dealt 26 dmg; +1 EXTRA TURN |
| 78 | 5 | `combat` | 168/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 71/141hp | `move 5` — (4,3-5,3) 3G+3T +3gold | Cast SNAP SHOT; Dealt 47 dmg |
| 79 | 5 | `combat` | 168/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 24/141hp | `move 4` — (5,4-6,4) 3T | (5,4-6,4) 3T |
| 80 | 5 | `combat` | 168/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 24/141hp | `tmove 0 1` — (2,6-2,7) 3T | (2,6-2,7) 3T |
| 81 | 5 | `combat` | 168/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 24/141hp | `tmove 0 2` — (3,2-3,3) 3X ~22dmg | Dealt 22 dmg |
| 82 | 5 | `combat` | 168/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 2/141hp | `move 1` — (1,2-1,3) 4S +TURN | +1 EXTRA TURN |
| 83 | 5 | `combat` | 168/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 2/141hp | `tmove 0 2` — (5,0-6,0) 3S | Took 15 dmg |
| 84 | 5 | `combat` | 153/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 2/141hp | `tmove 0 1` — (1,2-1,3) 3X ~22dmg | Dealt 2 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 85 | 5 | `power_draft` | 153/240hp 22atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Drafted TAKE COVER (T2 cactus) | Drafted TAKE COVER (T2 cactus); Started Lv 6 (HP 153->201) |
| 86 | 6 | `combat` | 201/240hp 22atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 7` — (4,0-4,1) 4C +TURN +4cactus | +1 EXTRA TURN |
| 87 | 6 | `combat` | 201/240hp 22atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 3` — (3,3-4,3) 3X ~22dmg | Dealt 22 dmg; Took 30 dmg |
| 88 | 6 | `combat` | 171/240hp 22atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [0]*DUST OUTLAW 91/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 8` — (5,6-6,6) 3C +3cactus | Cast TAKE COVER; Healed 69 HP |
| 89 | 6 | `combat` | 240/240hp +46shd 22atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DUST OUTLAW 91/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 3` — (4,5-4,6) 3S | (4,5-4,6) 3S |
| 90 | 6 | `combat` | 240/240hp +46shd 22atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DUST OUTLAW 91/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 4` — (3,2-3,3) 4S +TURN | Dealt 31 dmg; +1 EXTRA TURN |
| 91 | 6 | `combat` | 240/240hp +46shd 22atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10) | [0]*DUST OUTLAW 60/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 1` — (4,6-4,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 47 dmg |
| 92 | 6 | `combat` | 240/240hp +46shd 22atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*DUST OUTLAW 13/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 2` — (2,3-2,4) 3S | (2,3-2,4) 3S |
| 93 | 6 | `combat` | 240/240hp +46shd 22atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*DUST OUTLAW 13/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (0,2-1,2) 3T | (0,2-1,2) 3T |
| 94 | 6 | `combat` | 240/240hp +46shd 22atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*DUST OUTLAW 13/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 3` — (2,2-2,3) 3X ~22dmg | Dealt 13 dmg; KO'd DUST OUTLAW; Blocked 12 dmg |
| 95 | 6 | `combat` | 240/240hp +34shd 22atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [1]*DUST DRIFTER 90/90hp | `move 3` — (2,2-2,3) 4T +TURN | +1 EXTRA TURN |
| 96 | 6 | `combat` | 240/240hp +34shd 22atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [1]*DUST DRIFTER 90/90hp | `move 1` — (1,3-2,3) 3X ~22dmg | Dealt 22 dmg |
| 97 | 6 | `combat` | 240/240hp +34shd 22atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [1]*DUST DRIFTER 68/90hp | `move 1` — (0,6-1,6) 3C +3cactus | Blocked 12 dmg |
| 98 | 6 | `combat` | 240/240hp +22shd 22atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [1]*DUST DRIFTER 68/90hp | `move 1` — (2,6-2,7) 3D | Blocked 12 dmg |
| 99 | 6 | `combat` | 240/240hp +10shd 22atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [1]*DUST DRIFTER 68/90hp | `tmove 1 5` — (6,4-6,5) 3X ~22dmg | Dealt 22 dmg |
| 100 | 6 | `combat` | 240/240hp +10shd 22atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [1]*DUST DRIFTER 46/90hp | `tmove 1 0` — (0,3-0,4) 3C +3cactus | Took 2 dmg (10 blocked) |
| 101 | 6 | `combat` | 238/240hp 22atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10) | [1]*DUST DRIFTER 46/90hp | `move 7` — (6,3-6,4) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 2 HP; Blocked 24 dmg |
| 102 | 6 | `combat` | 240/240hp +22shd 22atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 2/10) | [1]*DUST DRIFTER 46/90hp | `move 8` — (4,1-4,2) 3C +3cactus | (4,1-4,2) 3C +3cactus |
| 103 | 6 | `combat` | 240/240hp +22shd 22atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 8/10) | [1]*DUST DRIFTER 46/90hp | `move 0` — (1,3-2,3) 3S | Blocked 12 dmg |
| 104 | 6 | `combat` | 240/240hp +10shd 22atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 8/10) | [1]*DUST DRIFTER 46/90hp | `tmove 1 1` — (5,6-5,7) 3D | Took 23 dmg (10 blocked) |
| 105 | 6 | `combat` | 217/240hp 22atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 8/10) | [1]*DUST DRIFTER 46/90hp | `tmove 1 5` — (2,5-2,6) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 23 HP |
| 106 | 6 | `combat` | 240/240hp +46shd 22atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10) | [1]*DUST DRIFTER 46/90hp | `tmove 1 6` — (3,2-4,2) 3S | (3,2-4,2) 3S |
| 107 | 6 | `combat` | 240/240hp +46shd 22atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10) | [1]*DUST DRIFTER 46/90hp | `move 9` — (2,5-2,6) 3S | (2,5-2,6) 3S |
| 108 | 6 | `combat` | 240/240hp +46shd 22atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10) | [1]*DUST DRIFTER 46/90hp | `tmove 1 4` — (2,1-2,2) 3C +3cactus | Blocked 12 dmg |
| 109 | 6 | `combat` | 240/240hp +34shd 22atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [1]*DUST DRIFTER 46/90hp | `move 6` — (2,5-3,5) 4D +TURN | +1 EXTRA TURN |
| 110 | 6 | `combat` | 240/240hp +34shd 22atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [1]*DUST DRIFTER 46/90hp | `move 1` — (0,6-0,7) 5G +TURN +5gold | +1 EXTRA TURN |
| 111 | 6 | `combat` | 240/240hp +34shd 22atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 4/10) | [1]*DUST DRIFTER 46/90hp | `move 0` — (1,0-1,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 112 | 6 | `bounty_draft` | 240/240hp +34shd 22atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 4/10) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 7 (HP 240->270) |
| 113 | 7 | `combat` | 270/270hp 22atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 5` — (2,1-3,1) 3X ~22dmg+3G +3gold | Dealt 22 dmg; Took 15 dmg |
| 114 | 7 | `combat` | 255/270hp 22atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10) | [0]*RATTLER BANDIT 106/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 5` — (1,5-1,6) 3C +3cactus | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 40 dmg |
| 115 | 7 | `combat` | 215/270hp 22atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 6/10) | [0]*RATTLER BANDIT 106/128hp (6/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 0` — (3,0-3,1) 3D | (3,0-3,1) 3D |
| 116 | 7 | `combat` | 215/270hp 22atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 6/10) | [0]*RATTLER BANDIT 106/128hp (6/8) · [1]DUST OUTLAW 118/118hp (3/9) | `move 5` — (3,0-4,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 47 dmg; Took 15 dmg |
| 117 | 7 | `combat` | 200/270hp 22atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [0]*RATTLER BANDIT 59/128hp (6/8) · [1]DUST OUTLAW 118/118hp (3/9) | `move 0` — (4,5-5,5) 3C +3cactus | Took 56 dmg |
| 118 | 7 | `combat` | 144/270hp 22atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10) | [0]*RATTLER BANDIT 59/128hp (6/8) · [1]DUST OUTLAW 118/118hp (8/9) | `move 7` — (2,5-3,5) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 77 HP; Enemy cast RATTLER BANDIT: VENOM SHOT, DUST OUTLAW: SIX-SHOOTER; Took 42 dmg (46 blocked) |
| 119 | 7 | `combat` | 179/270hp 22atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 2/10) | [0]*RATTLER BANDIT 59/128hp (7/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 2` — (0,6-1,6) 4D+3T +TURN | +1 EXTRA TURN |
| 120 | 7 | `combat` | 179/270hp 22atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 5/10) | [0]*RATTLER BANDIT 59/128hp (7/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 0` — (0,3-1,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 121 | 7 | `combat` | 179/270hp 22atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 5/10) | [0]*RATTLER BANDIT 59/128hp (7/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 4` — (5,4-6,4) 3C +3cactus | Took 15 dmg |
| 122 | 7 | `combat` | 164/270hp 22atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 8/10) | [0]*RATTLER BANDIT 59/128hp (7/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 1` — (1,6-2,6) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Dealt 26 dmg; Healed 77 HP |
| 123 | 7 | `combat` | 241/270hp +46shd 22atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 1/10) | [0]*RATTLER BANDIT 33/128hp (7/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 6` — (4,5-5,5) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 33 dmg; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 124 | 7 | `combat` | 241/270hp +46shd 22atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 1/10) | [1]*DUST OUTLAW 118/118hp (3/9) | `move 2` — (3,4-3,5) 3C +3cactus | Dealt 26 dmg; Blocked 15 dmg |
| 125 | 7 | `combat` | 241/270hp +31shd 22atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 4/10) | [1]*DUST OUTLAW 92/118hp (3/9) | `move 16` — (6,6-6,7) 5S +TURN | +1 EXTRA TURN |
| 126 | 7 | `combat` | 241/270hp +31shd 22atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 4/10) | [1]*DUST OUTLAW 92/118hp (3/9) | `move 3` — (1,6-1,7) 4C +TURN +4cactus | +1 EXTRA TURN |
| 127 | 7 | `combat` | 241/270hp +31shd 22atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 8/10) | [1]*DUST OUTLAW 92/118hp (3/9) | `tmove 1 0` — (1,5-2,5) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 29 HP |
| 128 | 7 | `combat` | 270/270hp +77shd 22atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 1/10) | [1]*DUST OUTLAW 92/118hp (6/9) | `tmove 1 0` — (1,4-2,4) 3S | (1,4-2,4) 3S |
| 129 | 7 | `combat` | 270/270hp +77shd 22atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 1/10) | [1]*DUST OUTLAW 92/118hp (6/9) | `move 1` — (2,4-3,4) 3G +3gold | Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 130 | 7 | `combat` | 270/270hp +57shd 22atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 1/10) | [1]*DUST OUTLAW 92/118hp (0/9) | `tmove 1 1` — (2,3-2,4) 3X ~22dmg | Dealt 22 dmg |
| 131 | 7 | `combat` | 270/270hp +57shd 22atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 1/10) | [1]*DUST OUTLAW 70/118hp (0/9) | `move 2` — (3,2-3,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 47 dmg; Blocked 15 dmg |
| 132 | 7 | `combat` | 270/270hp +42shd 22atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 1/10) | [1]*DUST OUTLAW 23/118hp (3/9) | `move 3` — (1,3-1,4) 4S +TURN | +1 EXTRA TURN |
| 133 | 7 | `combat` | 270/270hp +42shd 22atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 1/10) | [1]*DUST OUTLAW 23/118hp (3/9) | `move 7` — (2,4-2,5) 5X ~42dmg +TURN | Dealt 23 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 134 | 7 | `bounty_draft` | 270/270hp +42shd 22atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 1/10) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 8 (HP 270->300) |
| 135 | 8 | `combat` | 300/300hp 22atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 3` — (3,6-3,7) 4G +TURN +4gold | +1 EXTRA TURN |
| 136 | 8 | `combat` | 300/300hp 22atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 3` — (1,4-2,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 47 dmg; Took 17 dmg |
| 137 | 8 | `combat` | 283/300hp 22atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 93/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 5` — (5,1-6,1) 3S | (5,1-6,1) 3S |
| 138 | 8 | `combat` | 283/300hp 22atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 93/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 2` — (3,3-3,4) 3T | (3,3-3,4) 3T |
| 139 | 8 | `combat` | 283/300hp 22atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 93/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `move 11` — (5,4-6,4) 4T +TURN | +1 EXTRA TURN |
| 140 | 8 | `combat` | 283/300hp 22atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 93/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 5` — (2,3-3,3) 3X ~22dmg | Dealt 22 dmg; Took 17 dmg |
| 141 | 8 | `combat` | 266/300hp 22atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10) | [0]*DYNAMITE KID 71/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `move 1` — (0,6-0,7) 3C +3cactus | Enemy cast DYNAMITE KID: TNT TOSS, DUST OUTLAW: SIX-SHOOTER; Took 45 dmg |
| 142 | 8 | `combat` | 221/300hp 22atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10) | [0]*DYNAMITE KID 71/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 4` — (4,1-5,1) 3C +3cactus | Took 17 dmg |
| 143 | 8 | `combat` | 204/300hp 22atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 9/10) | [0]*DYNAMITE KID 71/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 4` — (3,2-3,3) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 86 HP; Blocked 17 dmg |
| 144 | 8 | `combat` | 290/300hp +29shd 22atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 2/10) | [0]*DYNAMITE KID 71/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 1` — (0,4-0,5) 3T | (0,4-0,5) 3T |
| 145 | 8 | `combat` | 290/300hp +29shd 22atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 2/10) | [0]*DYNAMITE KID 71/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 2` — (3,3-4,3) 3X ~22dmg | Dealt 22 dmg |
| 146 | 8 | `combat` | 290/300hp +29shd 22atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 2/10) | [0]*DYNAMITE KID 49/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `move 8` — (4,3-4,4) 3G +3gold | +1 EXTRA TURN |
| 147 | 8 | `combat` | 290/300hp +29shd 22atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 6/10) | [0]*DYNAMITE KID 49/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `move 8` — (4,4-4,5) 3T | Blocked 17 dmg |
| 148 | 8 | `combat` | 290/300hp +12shd 22atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 6/10) | [0]*DYNAMITE KID 49/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `move 1` — (1,3-1,4) 4C +TURN FIRE:TAKE_COVER | Cast TAKE COVER; Healed 10 HP; +1 EXTRA TURN |
| 149 | 8 | `combat` | 300/300hp +58shd 22atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 49/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 1` — (4,1-5,1) 3S | Enemy cast DYNAMITE KID: TNT TOSS, DUST OUTLAW: SIX-SHOOTER; Blocked 45 dmg |
| 150 | 8 | `combat` | 300/300hp +13shd 22atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 49/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 1` — (5,0-5,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 47 dmg; Took 4 dmg (13 blocked) |
| 151 | 8 | `combat` | 296/300hp 22atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 2/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 5` — (4,0-4,1) 3D+3S | (4,0-4,1) 3D+3S |
| 152 | 8 | `combat` | 296/300hp 22atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 2/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (1,2-2,2) 3X ~22dmg | Dealt 2 dmg; KO'd DYNAMITE KID |
| 153 | 8 | `combat` | 296/300hp 22atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | [1]*DUST OUTLAW 124/124hp (0/9) | `move 1` — (3,3-3,4) 3C +3cactus | (3,3-3,4) 3C +3cactus |
| 154 | 8 | `combat` | 296/300hp 22atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10) | [1]*DUST OUTLAW 124/124hp (3/9) | `tmove 1 3` — (3,5-3,6) 3C +3cactus | (3,5-3,6) 3C +3cactus |
| 155 | 8 | `combat` | 296/300hp 22atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10) | [1]*DUST OUTLAW 124/124hp (3/9) | `move 0` — (2,1-2,2) 3T | Took 16 dmg |
| 156 | 8 | `combat` | 280/300hp 22atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10) | [1]*DUST OUTLAW 124/124hp (3/9) | `move 0` — (0,1-1,1) 4G +TURN +4gold | +1 EXTRA TURN |
| 157 | 8 | `combat` | 280/300hp 22atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 6/10) | [1]*DUST OUTLAW 124/124hp (3/9) | `move 7` — (4,5-4,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 47 dmg |
| 158 | 8 | `combat` | 280/300hp 22atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 6/10) | [1]*DUST OUTLAW 77/124hp (6/9) | `tmove 1 0` — (0,6-1,6) 3X ~22dmg | Dealt 22 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 46 dmg |
| 159 | 8 | `combat` | 234/300hp 22atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 6/10) | [1]*DUST OUTLAW 55/124hp (0/9) | `tmove 1 2` — (0,2-1,2) 3X ~22dmg+3T | Dealt 22 dmg |
| 160 | 8 | `combat` | 234/300hp 22atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 6/10) | [1]*DUST OUTLAW 33/124hp (3/9) | `move 2` — (0,2-1,2) 5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 33 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 161 | 8 | `bounty_draft` | 234/300hp 22atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 9 (HP 234->330) |
| 162 | 9 | `combat` | 330/330hp 22atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 1` — (1,3-2,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 163 | 9 | `combat` | 330/330hp 22atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 7` — (5,2-6,2) 3G+3T FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 47 dmg; +1 EXTRA TURN |
| 164 | 9 | `combat` | 330/330hp 22atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 99/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 0` — (1,2-2,2) 3S | Took 17 dmg |
| 165 | 9 | `combat` | 313/330hp 22atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 99/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 8` — (5,5-6,5) 3S | Took 17 dmg |
| 166 | 9 | `combat` | 296/330hp 22atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 99/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (5/8) | `move 2` — (1,6-1,7) 3G+3S FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 82 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 167 | 9 | `combat` | 278/330hp 22atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10) | [0]*DYNAMITE KID 17/146hp (4/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 9` — (3,3-4,3) 3S+3C +3cactus | Cast TAKE COVER; Healed 52 HP; Blocked 17 dmg |
| 168 | 9 | `combat` | 330/330hp +29shd 22atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 2/10) | [0]*DYNAMITE KID 17/146hp (4/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 6` — (6,5-6,6) 3C +3cactus | +1 EXTRA TURN |
| 169 | 9 | `combat` | 330/330hp +29shd 22atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 8/10) | [0]*DYNAMITE KID 17/146hp (4/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 6` — (3,2-3,3) 4S +TURN | +1 EXTRA TURN |
| 170 | 9 | `combat` | 330/330hp +29shd 22atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 8/10) | [0]*DYNAMITE KID 17/146hp (4/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 1` — (1,3-2,3) 4X ~32dmg +TURN | Dealt 17 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 171 | 9 | `combat` | 330/330hp +29shd 22atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 8/10) | [1]*RATTLER BANDIT 140/140hp (0/8) | `move 3` — (3,3-3,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 47 dmg; Blocked 15 dmg |
| 172 | 9 | `combat` | 330/330hp +14shd 22atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 8/10) | [1]*RATTLER BANDIT 93/140hp (0/8) | `move 1` — (1,2-2,2) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Blocked 30 dmg |
| 173 | 9 | `combat` | 330/330hp +30shd 22atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 4/10) | [1]*RATTLER BANDIT 93/140hp (0/8) | `move 8` — (5,4-6,4) 4T +TURN | +1 EXTRA TURN |
| 174 | 9 | `combat` | 330/330hp +30shd 22atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 4/10) | [1]*RATTLER BANDIT 93/140hp (0/8) | `move 3` — (2,2-3,2) 4S +TURN | +1 EXTRA TURN |
| 175 | 9 | `combat` | 330/330hp +30shd 22atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 4/10) | [1]*RATTLER BANDIT 93/140hp (0/8) | `move 13` — (4,2-4,3) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 47 dmg; +1 EXTRA TURN |
| 176 | 9 | `combat` | 330/330hp +30shd 22atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 4/10) | [1]*RATTLER BANDIT 46/140hp (0/8) | `move 13` — (4,5-5,5) 3T | Blocked 15 dmg |
| 177 | 9 | `combat` | 330/330hp +15shd 22atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 4/10) | [1]*RATTLER BANDIT 46/140hp (5/8) | `tmove 1 4` — (3,1-3,2) 3C +3cactus | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 3 dmg (15 blocked) |
| 178 | 9 | `combat` | 327/330hp 22atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 7/10) | [1]*RATTLER BANDIT 46/140hp (0/8) | `tmove 1 2` — (4,1-5,1) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 3 HP; Blocked 15 dmg |
| 179 | 9 | `combat` | 330/330hp +31shd 22atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10) | [1]*RATTLER BANDIT 46/140hp (0/8) | `tmove 1 0` — (2,5-3,5) 3G +3gold | Blocked 15 dmg |
| 180 | 9 | `combat` | 330/330hp +16shd 22atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 0/10) | [1]*RATTLER BANDIT 46/140hp (0/8) | `tmove 1 0` — (3,4-4,4) 3S | (3,4-4,4) 3S |
| 181 | 9 | `combat` | 330/330hp +16shd 22atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 0/10) | [1]*RATTLER BANDIT 46/140hp (6/8) | `tmove 1 0` — (3,3-3,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 182 | 9 | `bounty_draft` | 330/330hp +16shd 22atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 3/10) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 10 (HP 330->330) |
| 183 | 10 | `combat` | 330/330hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 2` — (3,0-4,0) 3C +3cactus | Took 18 dmg |
| 184 | 10 | `combat` | 312/330hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 8` — (4,0-4,1) 4S +TURN | +1 EXTRA TURN |
| 185 | 10 | `combat` | 312/330hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 3` — (1,3-2,3) 3C +3cactus | (1,3-2,3) 3C +3cactus |
| 186 | 10 | `combat` | 312/330hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [0]*CANYON BRUTE 219/219hp (3/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 7` — (3,0-3,1) 4D +TURN | +1 EXTRA TURN |
| 187 | 10 | `combat` | 312/330hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [0]*CANYON BRUTE 219/219hp (3/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 3` — (2,3-3,3) 3T | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 53 dmg |
| 188 | 10 | `combat` | 259/330hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10) | [0]*CANYON BRUTE 219/219hp (3/10) · [1]RATTLER BANDIT 146/146hp (3/8) | `tmove 1 0` — [target 1] (1,2-2,2) 3D | Targeted [1] RATTLER BANDIT; (1,2-2,2) 3D |
| 189 | 10 | `combat` | 259/330hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 146/146hp (6/8) | `move 4` — (3,2-4,2) 3S+3T | Took 18 dmg |
| 190 | 10 | `combat` | 241/330hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10) | [0]CANYON BRUTE 219/219hp (7/10) · [1]*RATTLER BANDIT 146/146hp (6/8) | `move 8` — (4,3-4,4) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 89 HP; Enemy cast CANYON BRUTE: HEAVY BLAST, RATTLER BANDIT: VENOM SHOT; Blocked 46 dmg |
| 191 | 10 | `combat` | 330/330hp +5shd 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 146/146hp (0/8) | `tmove 1 1` — (1,5-2,5) 3C +3cactus | Took 13 dmg (5 blocked) |
| 192 | 10 | `combat` | 317/330hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 146/146hp (0/8) | `move 8` — (4,0-4,1) 3X ~24dmg | Dealt 24 dmg; Took 28 dmg |
| 193 | 10 | `combat` | 289/330hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 122/146hp (3/8) | `move 3` — (1,5-2,5) 3S+3T | +1 EXTRA TURN |
| 194 | 10 | `combat` | 289/330hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 122/146hp (3/8) | `tmove 1 7` — (4,1-4,2) 3C +3cactus | (4,1-4,2) 3C +3cactus |
| 195 | 10 | `combat` | 289/330hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [0]CANYON BRUTE 219/219hp (6/10) · [1]*RATTLER BANDIT 122/146hp (6/8) | `move 10` — (3,3-3,4) 3C +3cactus | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 76 dmg |
| 196 | 10 | `combat` | 213/330hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10) | [0]CANYON BRUTE 219/219hp (9/10) · [1]*RATTLER BANDIT 122/146hp (0/8) | `tmove 1 2` — (2,2-2,3) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 105 HP; Enemy cast CANYON BRUTE: HEAVY BLAST; Blocked 46 dmg |
| 197 | 10 | `combat` | 318/330hp +5shd 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 122/146hp (0/8) | `move 8` — (2,3-3,3) 4D +TURN | +1 EXTRA TURN |
| 198 | 10 | `combat` | 318/330hp +5shd 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 122/146hp (0/8) | `move 6` — (2,6-2,7) 3C +3cactus | (2,6-2,7) 3C +3cactus |
| 199 | 10 | `combat` | 318/330hp +5shd 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 122/146hp (0/8) | `move 1` — (1,4-1,5) 3X ~24dmg | Dealt 24 dmg |
| 200 | 10 | `combat` | 318/330hp +5shd 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 98/146hp (0/8) | `tmove 1 4` — (5,0-6,0) 3C +3cactus | (5,0-6,0) 3C +3cactus |
| 201 | 10 | `combat` | 318/330hp +5shd 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 98/146hp (0/8) | `tmove 1 3` — (6,0-6,1) 3X ~24dmg | Dealt 24 dmg |
| 202 | 10 | `combat` | 318/330hp +5shd 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [0]CANYON BRUTE 219/219hp (6/10) · [1]*RATTLER BANDIT 74/146hp (0/8) | `tmove 1 5` — (2,0-3,0) 3X ~24dmg | Dealt 24 dmg |
| 203 | 10 | `combat` | 318/330hp +5shd 24atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 6/10) | [0]CANYON BRUTE 219/219hp (6/10) · [1]*RATTLER BANDIT 50/146hp (3/8) | `tmove 1 4` — (3,3-4,3) 3S | (3,3-4,3) 3S |
| 204 | 10 | `combat` | 318/330hp +5shd 24atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 6/10) | [0]CANYON BRUTE 219/219hp (6/10) · [1]*RATTLER BANDIT 50/146hp (3/8) | `tmove 1 0` — (1,1-2,1) 3T | (1,1-2,1) 3T |
| 205 | 10 | `combat` | 318/330hp +5shd 24atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 6/10) | [0]CANYON BRUTE 219/219hp (9/10) · [1]*RATTLER BANDIT 50/146hp (3/8) | `tmove 1 1` — (1,2-2,2) 5D +TURN | Cast SNAP SHOT; Dealt 50 dmg; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 206 | 10 | `combat` | 318/330hp +5shd 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [0]*CANYON BRUTE 219/219hp (9/10) | `move 6` — (5,1-5,2) 5T +TURN | +1 EXTRA TURN |
| 207 | 10 | `combat` | 318/330hp +5shd 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [0]*CANYON BRUTE 219/219hp (9/10) | `tmove 0 6` — (3,3-4,3) 4D +TURN | +1 EXTRA TURN |
| 208 | 10 | `combat` | 318/330hp +5shd 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [0]*CANYON BRUTE 219/219hp (9/10) | `move 7` — (3,3-3,4) 4X ~35dmg +TURN | Dealt 35 dmg; +1 EXTRA TURN |
| 209 | 10 | `combat` | 318/330hp +5shd 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [0]*CANYON BRUTE 184/219hp (9/10) | `tmove 0 2` — (4,2-5,2) 3X ~24dmg | Dealt 24 dmg; Enemy cast CANYON BRUTE: HEAVY BLAST; Took 23 dmg (5 blocked) |
| 210 | 10 | `combat` | 295/330hp 24atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 7/10) | [0]*CANYON BRUTE 160/219hp (0/10) | `tmove 0 1` — (1,2-2,2) 4C +TURN FIRE:TAKE_COVER | Cast TAKE COVER; Healed 35 HP; +1 EXTRA TURN |
| 211 | 10 | `combat` | 330/330hp +51shd 24atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 1/10) | [0]*CANYON BRUTE 160/219hp (0/10) | `tmove 0 2` — (1,2-1,3) 3X ~24dmg | Dealt 24 dmg; Blocked 44 dmg |
| 212 | 10 | `combat` | 330/330hp +7shd 24atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 1/10) | [0]*CANYON BRUTE 136/219hp (0/10) | `move 3` — (2,1-3,1) 5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 57 dmg; +1 EXTRA TURN |
| 213 | 10 | `combat` | 330/330hp +7shd 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [0]*CANYON BRUTE 79/219hp (0/10) | `move 3` — (3,1-3,2) 4D +TURN | +1 EXTRA TURN |
| 214 | 10 | `combat` | 330/330hp +7shd 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [0]*CANYON BRUTE 79/219hp (0/10) | `tmove 0 2` — (5,3-6,3) 3X ~24dmg | Dealt 24 dmg |
| 215 | 10 | `combat` | 330/330hp +7shd 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [0]*CANYON BRUTE 55/219hp (3/10) | `tmove 0 7` — (3,5-4,5) 3X ~24dmg | Dealt 24 dmg; +1 EXTRA TURN |
| 216 | 10 | `combat` | 330/330hp +7shd 24atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 4/10) | [0]*CANYON BRUTE 31/219hp (3/10) | `move 10` — (5,6-6,6) 4D +TURN | +1 EXTRA TURN |
| 217 | 10 | `combat` | 330/330hp +7shd 24atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 4/10) | [0]*CANYON BRUTE 31/219hp (3/10) | `move 0` — (0,1-1,1) 4D +TURN | +1 EXTRA TURN |
| 218 | 10 | `combat` | 330/330hp +7shd 24atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 4/10) | [0]*CANYON BRUTE 31/219hp (3/10) | `move 13` — (6,4-6,5) 3S+3C +3cactus | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 41 dmg (7 blocked) |
| 219 | 10 | `combat` | 289/330hp 24atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 5/10) | [0]*CANYON BRUTE 31/219hp (0/10) | `move 7` — (3,0-3,1) 3C +3cactus | Took 20 dmg |
| 220 | 10 | `combat` | 269/330hp 24atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 8/10) | [0]*CANYON BRUTE 31/219hp (0/10) | `move 9` — (4,3-5,3) 4C +TURN FIRE:TAKE_COVER | Cast TAKE COVER; Healed 61 HP; +1 EXTRA TURN |
| 221 | 10 | `combat` | 330/330hp +51shd 24atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 2/10) | [0]*CANYON BRUTE 31/219hp (0/10) | `move 9` — (4,4-5,4) 4T +TURN | +1 EXTRA TURN |
| 222 | 10 | `combat` | 330/330hp +51shd 24atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 2/10) | [0]*CANYON BRUTE 31/219hp (0/10) | `move 4` — (3,4-3,5) 3G +3gold | (3,4-3,5) 3G +3gold |
| 223 | 10 | `combat` | 330/330hp +51shd 24atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 2/10) | [0]*CANYON BRUTE 31/219hp (3/10) | `tmove 0 2` — (1,2-2,2) 4D +TURN | +1 EXTRA TURN |
| 224 | 10 | `combat` | 330/330hp +51shd 24atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 2/10) | [0]*CANYON BRUTE 31/219hp (3/10) | `tmove 0 1` — (2,3-2,4) 3X ~24dmg | Dealt 24 dmg |
| 225 | 10 | `combat` | 330/330hp +51shd 24atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 2/10) | [0]*CANYON BRUTE 7/219hp (3/10) | `tmove 0 2` — (3,3-4,3) 3C +3cactus | Blocked 20 dmg |
| 226 | 10 | `combat` | 330/330hp +31shd 24atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 5/10) | [0]*CANYON BRUTE 7/219hp (3/10) | `move 8` — (5,0-5,1) 3C +3cactus | Blocked 20 dmg |
| 227 | 10 | `combat` | 330/330hp +11shd 24atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 8/10) | [0]*CANYON BRUTE 7/219hp (3/10) | `tmove 0 8` — (3,6-3,7) 3D+3C FIRE:TAKE_COVER | Cast TAKE COVER |
| 228 | 10 | `combat` | 330/330hp +62shd 24atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 1/10) | [0]*CANYON BRUTE 7/219hp (6/10) | `move 0` — (0,0-0,1) 3X ~24dmg | Dealt 7 dmg; KO'd CANYON BRUTE; Cleared Lv 10 -> power_draft |
| 229 | 10 | `power_draft` | 330/330hp +62shd 24atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 1/10) | (wave cleared) | `pick -1` — Skipped power draft (+35% HP, +3 ATK) | Skipped power draft (+35% HP, +3 ATK); Started Lv 11 (HP 330->330, ATK 24->27) |
| 230 | 11 | `combat` | 330/330hp 27atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `move 0` — (0,0-1,0) 3T+3C +3cactus | Took 52 dmg |
| 231 | 11 | `combat` | 278/330hp 27atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*BOUNTY HUNTER 188/188hp (0/9,3/9) · [1]DUST OUTLAW 140/140hp (3/9) | `move 1` — (0,6-1,6) 3C +3cactus | Took 19 dmg |
| 232 | 11 | `combat` | 259/330hp 27atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [0]*BOUNTY HUNTER 188/188hp (0/9,3/9) · [1]DUST OUTLAW 140/140hp (3/9) | `move 7` — (3,2-4,2) 3S | (3,2-4,2) 3S |
| 233 | 11 | `combat` | 259/330hp 27atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 6/10) | [0]*BOUNTY HUNTER 188/188hp (6/9,7/9) · [1]DUST OUTLAW 140/140hp (3/9) | `move 4` — (5,2-5,3) 3C +3cactus | Enemy cast BOUNTY HUNTER: TONIC SWIG |
| 234 | 11 | `combat` | 259/330hp 27atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 9/10) | [0]*BOUNTY HUNTER 188/188hp (6/9,0/9) · [1]DUST OUTLAW 140/140hp (3/9) | `move 3` — (4,6-5,6) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 65 dmg; +1 EXTRA TURN |
| 235 | 11 | `combat` | 259/330hp 27atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 9/10) | [0]*BOUNTY HUNTER 123/188hp (6/9,0/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 1` — (1,2-1,3) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Dealt 32 dmg; Healed 71 HP; Blocked 19 dmg |
| 236 | 11 | `combat` | 330/330hp +32shd 27atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 2/10) | [0]*BOUNTY HUNTER 91/188hp (6/9,0/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 11` — (5,4-6,4) 3S | Blocked 19 dmg |
| 237 | 11 | `combat` | 330/330hp +13shd 27atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 2/10) | [0]*BOUNTY HUNTER 91/188hp (6/9,0/9) · [1]DUST OUTLAW 140/140hp (6/9) | `move 1` — (2,2-2,3) 4D +TURN | +1 EXTRA TURN |
| 238 | 11 | `combat` | 330/330hp +13shd 27atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 2/10) | [0]*BOUNTY HUNTER 91/188hp (6/9,0/9) · [1]DUST OUTLAW 140/140hp (6/9) | `move 7` — (5,4-6,4) 3T | Dealt 32 dmg; Enemy cast BOUNTY HUNTER: SNIPE, DUST OUTLAW: SIX-SHOOTER; Took 78 dmg (13 blocked) |
| 239 | 11 | `combat` | 252/330hp 27atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 2/10) | [0]*BOUNTY HUNTER 59/188hp (0/9,6/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 3` — (2,5-2,6) 3C +3cactus | Took 19 dmg |
| 240 | 11 | `combat` | 233/330hp 27atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 5/10) | [0]*BOUNTY HUNTER 59/188hp (0/9,6/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 2` — (2,2-2,3) 3C +3cactus | Took 19 dmg |
| 241 | 11 | `combat` | 214/330hp 27atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 8/10) | [0]*BOUNTY HUNTER 59/188hp (0/9,6/9) · [1]DUST OUTLAW 140/140hp (3/9) | `move 0` — (0,4-0,5) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 105 HP; Enemy cast BOUNTY HUNTER: TONIC SWIG; Enemy healed 28 HP |
| 242 | 11 | `combat` | 319/330hp +51shd 27atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 1/10) | [0]*BOUNTY HUNTER 87/188hp (3/9,0/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 0` — (0,4-1,4) 3C +3cactus | (0,4-1,4) 3C +3cactus |
| 243 | 11 | `combat` | 319/330hp +51shd 27atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 4/10) | [0]*BOUNTY HUNTER 87/188hp (6/9,0/9) · [1]DUST OUTLAW 140/140hp (6/9) | `tmove 0 5` — (5,3-6,3) 4T +TURN | +1 EXTRA TURN |
| 244 | 11 | `combat` | 319/330hp +51shd 27atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 4/10) | [0]*BOUNTY HUNTER 87/188hp (6/9,0/9) · [1]DUST OUTLAW 140/140hp (6/9) | `tmove 0 6` — (5,3-5,4) 3X ~27dmg | Dealt 27 dmg; Blocked 19 dmg |
| 245 | 11 | `combat` | 319/330hp +32shd 27atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 4/10) | [0]*BOUNTY HUNTER 60/188hp (6/9,0/9) · [1]DUST OUTLAW 140/140hp (6/9) | `move 4` — (3,4-4,4) 3C +3cactus | (3,4-4,4) 3C +3cactus |
| 246 | 11 | `combat` | 319/330hp +32shd 27atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 7/10) | [0]*BOUNTY HUNTER 60/188hp (6/9,3/9) · [1]DUST OUTLAW 140/140hp (6/9) | `move 2` — (1,2-1,3) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 11 HP; Enemy cast BOUNTY HUNTER: SNIPE; Blocked 26 dmg |
| 247 | 11 | `combat` | 330/330hp +57shd 27atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | [0]*BOUNTY HUNTER 60/188hp (0/9,3/9) · [1]DUST OUTLAW 140/140hp (6/9) | `tmove 0 9` — (5,6-6,6) 3S | Dealt 32 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 248 | 11 | `combat` | 330/330hp +37shd 27atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | [0]*BOUNTY HUNTER 28/188hp (0/9,3/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 4` — (3,1-3,2) 4G +TURN +4gold | +1 EXTRA TURN |
| 249 | 11 | `combat` | 330/330hp +37shd 27atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 0/10) | [0]*BOUNTY HUNTER 28/188hp (0/9,3/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 0` — (0,0-0,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 28 dmg; KO'd BOUNTY HUNTER; Blocked 24 dmg |
| 250 | 11 | `combat` | 330/330hp +13shd 27atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10) | [1]*DUST OUTLAW 140/140hp (3/9) | `move 7` — (3,4-3,5) 3X ~27dmg | Dealt 27 dmg |
| 251 | 11 | `combat` | 330/330hp +13shd 27atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10) | [1]*DUST OUTLAW 113/140hp (6/9) | `tmove 1 1` — (0,5-1,5) 3X ~27dmg | Dealt 27 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 7 dmg (13 blocked) |
| 252 | 11 | `combat` | 323/330hp 27atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10) | [1]*DUST OUTLAW 86/140hp (0/9) | `move 0` — (0,1-1,1) 3T | (0,1-1,1) 3T |
| 253 | 11 | `combat` | 323/330hp 27atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10) | [1]*DUST OUTLAW 86/140hp (3/9) | `move 15` — (4,6-4,7) 3G +3gold | (4,6-4,7) 3G +3gold |
| 254 | 11 | `combat` | 323/330hp 27atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 0/10) | [1]*DUST OUTLAW 86/140hp (3/9) | `tmove 1 0` — (2,2-2,3) 3S | Cast SNAP SHOT; Dealt 86 dmg; KO'd DUST OUTLAW; Cleared Lv 11 -> bounty_draft |
| 255 | 11 | `bounty_draft` | 323/330hp 27atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 12 (HP 323->330) |
| 256 | 12 | `combat` | 330/330hp 31atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `move 12` — (5,4-6,4) 3G +3gold | Cast SNAP SHOT; Dealt 74 dmg |
| 257 | 12 | `combat` | 330/330hp 31atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 163/237hp (0/10) · [1]DYNAMITE KID 165/165hp (3/8) | `tmove 0 7` — (5,6-5,7) 3X ~31dmg | Dealt 31 dmg |
| 258 | 12 | `combat` | 330/330hp 31atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 132/237hp (0/10) · [1]DYNAMITE KID 165/165hp (3/8) | `move 0` — (2,2-2,3) 3T | (2,2-2,3) 3T |
| 259 | 12 | `combat` | 330/330hp 31atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*CANYON BRUTE 132/237hp (0/10) · [1]DYNAMITE KID 165/165hp (6/8) | `move 4` — (4,3-4,4) 5C +TURN +5cactus | +1 EXTRA TURN |
| 260 | 12 | `combat` | 330/330hp 31atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 8/10) | [0]*CANYON BRUTE 132/237hp (0/10) · [1]DYNAMITE KID 165/165hp (6/8) | `move 0` — (0,1-0,2) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Blocked 20 dmg |
| 261 | 12 | `combat` | 330/330hp +31shd 31atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 1/10) | [0]*CANYON BRUTE 132/237hp (0/10) · [1]DYNAMITE KID 165/165hp (6/8) | `tmove 0 0` — (1,6-1,7) 3T | Enemy cast DYNAMITE KID: TNT TOSS; Took 47 dmg (31 blocked) |
| 262 | 12 | `combat` | 283/330hp 31atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 1/10) | [0]*CANYON BRUTE 132/237hp (3/10) · [1]DYNAMITE KID 165/165hp (0/8) | `move 4` — (3,1-3,2) 3C +3cactus | (3,1-3,2) 3C +3cactus |
| 263 | 12 | `combat` | 283/330hp 31atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 4/10) | [0]*CANYON BRUTE 132/237hp (6/10) · [1]DYNAMITE KID 165/165hp (3/8) | `move 5` — (1,6-1,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 74 dmg |
| 264 | 12 | `combat` | 283/330hp 31atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [0]*CANYON BRUTE 58/237hp (6/10) · [1]DYNAMITE KID 165/165hp (6/8) | `tmove 0 0` — (0,3-0,4) 3X ~31dmg | Dealt 31 dmg |
| 265 | 12 | `combat` | 283/330hp 31atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [0]*CANYON BRUTE 27/237hp (6/10) · [1]DYNAMITE KID 165/165hp (6/8) | `tmove 0 3` — (2,2-3,2) 3S | (2,2-3,2) 3S |
| 266 | 12 | `combat` | 283/330hp 31atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [0]*CANYON BRUTE 27/237hp (6/10) · [1]DYNAMITE KID 165/165hp (6/8) | `move 8` — (4,3-4,4) 3C +3cactus | +1 EXTRA TURN |
| 267 | 12 | `combat` | 283/330hp 31atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10) | [0]*CANYON BRUTE 27/237hp (6/10) · [1]DYNAMITE KID 165/165hp (6/8) | `tmove 0 2` — (1,2-2,2) 3X ~31dmg | Dealt 27 dmg; KO'd CANYON BRUTE; Enemy cast DYNAMITE KID: TNT TOSS; Took 25 dmg |
| 268 | 12 | `combat` | 258/330hp 31atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10) | [1]*DYNAMITE KID 165/165hp (0/8) | `move 2` — (1,6-1,7) 3G+3S +3gold | (1,6-1,7) 3G+3S +3gold |
| 269 | 12 | `combat` | 258/330hp 31atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 7/10) | [1]*DYNAMITE KID 165/165hp (3/8) | `tmove 1 4` — (3,2-4,2) 4S +TURN | +1 EXTRA TURN |
| 270 | 12 | `combat` | 258/330hp 31atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 7/10) | [1]*DYNAMITE KID 165/165hp (3/8) | `move 2` — (0,3-1,3) 4C +TURN FIRE:TAKE_COVER | Cast TAKE COVER; Healed 72 HP; +1 EXTRA TURN |
| 271 | 12 | `combat` | 330/330hp +51shd 31atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 1/10) | [1]*DYNAMITE KID 165/165hp (3/8) | `move 0` — (0,5-0,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 74 dmg |
| 272 | 12 | `combat` | 330/330hp +51shd 31atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10) | [1]*DYNAMITE KID 91/165hp (3/8) | `tmove 1 2` — (2,0-2,1) 3C +3cactus | Blocked 19 dmg |
| 273 | 12 | `combat` | 330/330hp +32shd 31atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [1]*DYNAMITE KID 91/165hp (3/8) | `move 5` — (3,0-3,1) 4D +TURN | +1 EXTRA TURN |
| 274 | 12 | `combat` | 330/330hp +32shd 31atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [1]*DYNAMITE KID 91/165hp (3/8) | `move 5` — (6,2-6,3) 3D+3T | Took 6 dmg (32 blocked) |
| 275 | 12 | `combat` | 324/330hp 31atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [1]*DYNAMITE KID 91/165hp (3/8) | `tmove 1 5` — (4,2-4,3) 3S+3T | +1 EXTRA TURN |
| 276 | 12 | `combat` | 324/330hp 31atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [1]*DYNAMITE KID 91/165hp (3/8) | `move 0` — (2,2-3,2) 3X ~31dmg | Dealt 31 dmg |
| 277 | 12 | `combat` | 324/330hp 31atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [1]*DYNAMITE KID 60/165hp (3/8) | `tmove 1 4` — (2,4-3,4) 3X ~31dmg | Dealt 31 dmg; Took 19 dmg |
| 278 | 12 | `combat` | 305/330hp 31atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [1]*DYNAMITE KID 29/165hp (3/8) | `tmove 1 2` — (3,0-3,1) 3T+3C +3cactus | (3,0-3,1) 3T+3C +3cactus |
| 279 | 12 | `combat` | 305/330hp 31atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 7/10) | [1]*DYNAMITE KID 29/165hp (6/8) | `tmove 1 1` — (1,3-2,3) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 25 HP |
| 280 | 12 | `combat` | 330/330hp +51shd 31atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10) | [1]*DYNAMITE KID 29/165hp (6/8) | `tmove 1 0` — (1,5-1,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 29 dmg; KO'd DYNAMITE KID; Cleared Lv 12 -> bounty_draft |
| 281 | 12 | `bounty_draft` | 330/330hp +51shd 31atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 13 (HP 330->330) |
| 282 | 13 | `combat` | 330/330hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 7` — (3,5-3,6) 4S +TURN | +1 EXTRA TURN |
| 283 | 13 | `combat` | 330/330hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 1` — (1,5-2,5) 4D +TURN | +1 EXTRA TURN |
| 284 | 13 | `combat` | 330/330hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 8` — (3,6-4,6) 3C +3cactus | (3,6-4,6) 3C +3cactus |
| 285 | 13 | `combat` | 330/330hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*BOUNTY HUNTER 203/203hp (3/9,3/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 1` — (2,0-2,1) 3S | (2,0-2,1) 3S |
| 286 | 13 | `combat` | 330/330hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [0]*BOUNTY HUNTER 203/203hp (3/9,3/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 1` — (1,5-2,5) 3D | (1,5-2,5) 3D |
| 287 | 13 | `combat` | 330/330hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [0]*BOUNTY HUNTER 203/203hp (3/9,6/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 4` — (1,7-2,7) 3C +3cactus | Took 19 dmg |
| 288 | 13 | `combat` | 311/330hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10) | [0]*BOUNTY HUNTER 203/203hp (8/9,6/9) · [1]RATTLER BANDIT 164/164hp (4/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 1` — (0,4-1,4) 3D+3S | Enemy cast BOUNTY HUNTER: TONIC SWIG |
| 289 | 13 | `combat` | 311/330hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10) | [0]*BOUNTY HUNTER 203/203hp (8/9,0/9) · [1]RATTLER BANDIT 164/164hp (4/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 0` — (0,3-1,3) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 19 HP; Blocked 19 dmg |
| 290 | 13 | `combat` | 330/330hp +37shd 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 2/10) | [0]*BOUNTY HUNTER 203/203hp (8/9,0/9) · [1]RATTLER BANDIT 164/164hp (4/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 3` — (3,1-3,2) 4X ~48dmg +TURN | Dealt 48 dmg; +1 EXTRA TURN |
| 291 | 13 | `combat` | 330/330hp +37shd 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 2/10) | [0]*BOUNTY HUNTER 155/203hp (8/9,0/9) · [1]RATTLER BANDIT 164/164hp (4/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 3` — (2,6-3,6) 3X ~33dmg | Dealt 33 dmg |
| 292 | 13 | `combat` | 330/330hp +37shd 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 2/10) | [0]*BOUNTY HUNTER 122/203hp (8/9,3/9) · [1]RATTLER BANDIT 164/164hp (4/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 9` — (4,6-5,6) 4G +TURN +4gold | +1 EXTRA TURN |
| 293 | 13 | `combat` | 330/330hp +37shd 33atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 6/10) | [0]*BOUNTY HUNTER 122/203hp (8/9,3/9) · [1]RATTLER BANDIT 164/164hp (4/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 1` — (3,3-3,4) 3T | Took 29 dmg (37 blocked) |
| 294 | 13 | `combat` | 301/330hp 33atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 6/10) | [0]*BOUNTY HUNTER 122/203hp (8/9,7/9) · [1]RATTLER BANDIT 164/164hp (4/8) · [2]DUST OUTLAW 151/151hp (6/9) | `move 6` — (3,2-3,3) 4D +TURN | +1 EXTRA TURN |
| 295 | 13 | `combat` | 301/330hp 33atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 9/10) | [0]*BOUNTY HUNTER 122/203hp (8/9,7/9) · [1]RATTLER BANDIT 164/164hp (4/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 0 5` — (4,2-4,3) 3X ~33dmg+3C FIRE:TAKE_COVER | Cast TAKE COVER; Dealt 33 dmg; Healed 29 HP; Enemy cast BOUNTY HUNTER: SNIPE; Blocked 26 dmg |
| 296 | 13 | `combat` | 330/330hp +30shd 33atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 2/10) | [0]*BOUNTY HUNTER 89/203hp (0/9,7/9) · [1]RATTLER BANDIT 164/164hp (4/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 0 3` — (3,1-3,2) 3T | Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 297 | 13 | `combat` | 330/330hp +10shd 33atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 2/10) | [0]*BOUNTY HUNTER 89/203hp (0/9,7/9) · [1]RATTLER BANDIT 164/164hp (4/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 0` — (3,0-3,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 89 dmg; KO'd BOUNTY HUNTER |
| 298 | 13 | `combat` | 330/330hp +10shd 33atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 2/10) | [1]*RATTLER BANDIT 164/164hp (7/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 1 1` — (4,2-4,3) 3C +3cactus | Took 8 dmg (10 blocked) |
| 299 | 13 | `combat` | 322/330hp 33atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 5/10) | [1]*RATTLER BANDIT 164/164hp (7/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 5` — (1,2-1,3) 5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 133 dmg; +1 EXTRA TURN |
| 300 | 13 | `combat` | 322/330hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 5/10) | [1]*RATTLER BANDIT 31/164hp (7/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 3` — (1,3-2,3) 3C +3cactus | +1 EXTRA TURN |
| 301 | 13 | `combat` | 322/330hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 8/10) | [1]*RATTLER BANDIT 31/164hp (7/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 2` — (4,0-4,1) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 8 HP; Blocked 18 dmg |
| 302 | 13 | `combat` | 330/330hp +38shd 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10) | [1]*RATTLER BANDIT 31/164hp (7/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 1` — (0,1-1,1) 3T | (0,1-1,1) 3T |
| 303 | 13 | `combat` | 330/330hp +38shd 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10) | [1]*RATTLER BANDIT 31/164hp (7/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 0` — (2,1-3,1) 3T | (2,1-3,1) 3T |
| 304 | 13 | `combat` | 330/330hp +38shd 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10) | [1]*RATTLER BANDIT 31/164hp (7/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 1 0` — (0,1-1,1) 3T | Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 305 | 13 | `combat` | 330/330hp +18shd 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10) | [1]*RATTLER BANDIT 31/164hp (7/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 1 0` — (0,1-0,2) 3C +3cactus | (0,1-0,2) 3C +3cactus |
| 306 | 13 | `combat` | 330/330hp +18shd 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [1]*RATTLER BANDIT 31/164hp (7/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 1 0` — (2,2-3,2) 3D | Dealt 31 dmg; KO'd RATTLER BANDIT; Blocked 18 dmg |
| 307 | 13 | `combat` | 330/330hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [2]*DUST OUTLAW 151/151hp (0/9) | `tmove 2 0` — (1,2-2,2) 3T | (1,2-2,2) 3T |
| 308 | 13 | `combat` | 330/330hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [2]*DUST OUTLAW 151/151hp (0/9) | `move 4` — (3,2-3,3) 3G+3C +3gold +3cactus | Took 18 dmg |
| 309 | 13 | `combat` | 312/330hp 33atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 7/10) | [2]*DUST OUTLAW 151/151hp (4/9) | `move 1` — (0,1-1,1) 4S +TURN | +1 EXTRA TURN |
| 310 | 13 | `combat` | 312/330hp 33atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 7/10) | [2]*DUST OUTLAW 151/151hp (4/9) | `move 2` — (5,1-5,2) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 18 HP; Blocked 18 dmg |
| 311 | 13 | `combat` | 330/330hp +38shd 33atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10) | [2]*DUST OUTLAW 151/151hp (4/9) | `move 3` — (3,4-3,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 87 dmg; Blocked 22 dmg |
| 312 | 13 | `combat` | 330/330hp +16shd 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [2]*DUST OUTLAW 64/151hp (4/9) | `tmove 2 0` — (1,6-1,7) 3D | (1,6-1,7) 3D |
| 313 | 13 | `combat` | 330/330hp +16shd 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [2]*DUST OUTLAW 64/151hp (4/9) | `tmove 2 2` — (1,3-1,4) 3T | (1,3-1,4) 3T |
| 314 | 13 | `combat` | 330/330hp +16shd 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [2]*DUST OUTLAW 64/151hp (7/9) | `move 3` — (2,2-2,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 315 | 13 | `combat` | 330/330hp +16shd 33atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10) | [2]*DUST OUTLAW 64/151hp (7/9) | `tmove 2 3` — (2,0-2,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 64 dmg; KO'd DUST OUTLAW; Cleared Lv 13 -> bounty_draft |
| 316 | 13 | `bounty_draft` | 330/330hp +16shd 33atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 14 (HP 330->360) |
| 317 | 14 | `combat` | 360/360hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 2 11` — [target 2] (5,6-5,7) 3X ~33dmg | Targeted [2] DYNAMITE KID; Dealt 33 dmg |
| 318 | 14 | `combat` | 360/360hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]*DYNAMITE KID 144/177hp (0/8) | `tmove 2 0` — (0,2-0,3) 3X ~33dmg | Dealt 33 dmg; Took 22 dmg |
| 319 | 14 | `combat` | 338/360hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]*DYNAMITE KID 111/177hp (0/8) | `tmove 2 0` — (1,4-2,4) 3X ~33dmg | Dealt 33 dmg; Enemy cast BOUNTY HUNTER: SNIPE; Took 52 dmg |
| 320 | 14 | `combat` | 286/360hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]*DYNAMITE KID 78/177hp (0/8) | `tmove 2 6` — (4,4-4,5) 4D +TURN | +1 EXTRA TURN |
| 321 | 14 | `combat` | 286/360hp 33atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]*DYNAMITE KID 78/177hp (0/8) | `tmove 2 2` — (3,5-3,6) 3C +3cactus | (3,5-3,6) 3C +3cactus |
| 322 | 14 | `combat` | 286/360hp 33atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) · [2]*DYNAMITE KID 78/177hp (3/8) | `tmove 2 1` — (0,1-1,1) 4D +TURN | +1 EXTRA TURN |
| 323 | 14 | `combat` | 286/360hp 33atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) · [2]*DYNAMITE KID 78/177hp (3/8) | `tmove 2 0` — (0,2-1,2) 3T | (0,2-1,2) 3T |
| 324 | 14 | `combat` | 286/360hp 33atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) · [2]*DYNAMITE KID 78/177hp (6/8) | `tmove 2 4` — (4,4-5,4) 3X ~33dmg | Dealt 33 dmg; Enemy cast DYNAMITE KID: TNT TOSS; Took 25 dmg |
| 325 | 14 | `combat` | 261/360hp 33atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) · [2]*DYNAMITE KID 45/177hp (0/8) | `tmove 2 1` — (0,3-1,3) 3X ~33dmg+3S | Dealt 33 dmg; Took 22 dmg |
| 326 | 14 | `combat` | 239/360hp 33atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 6/10) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) · [2]*DYNAMITE KID 12/177hp (0/8) | `tmove 2 1` — (2,2-3,2) 4S +TURN | +1 EXTRA TURN |
| 327 | 14 | `combat` | 239/360hp 33atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 6/10) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) · [2]*DYNAMITE KID 12/177hp (0/8) | `tmove 2 0` — (0,0-0,1) 3X ~33dmg | Dealt 12 dmg; KO'd DYNAMITE KID |
| 328 | 14 | `combat` | 239/360hp 33atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 6/10) | [0]*CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (6/9,3/9) | `move 5` — (2,3-2,4) 3C +3cactus | (2,3-2,4) 3C +3cactus |
| 329 | 14 | `combat` | 239/360hp 33atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 9/10) | [0]*CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (6/9,6/9) | `move 1` — (1,2-1,3) 3D+3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 121 HP |
| 330 | 14 | `combat` | 360/360hp +56shd 33atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 2/10) | [0]*CANYON BRUTE 255/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (6/9,6/9) | `tmove 0 2` — (3,0-4,0) 3D | Blocked 22 dmg |
| 331 | 14 | `combat` | 360/360hp +34shd 33atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 5/10) | [0]*CANYON BRUTE 255/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (6/9,6/9) | `tmove 0 3` — (4,1-4,2) 3C +3cactus | Took 14 dmg (34 blocked) |
| 332 | 14 | `combat` | 346/360hp 33atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 8/10) | [0]*CANYON BRUTE 255/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (6/9,6/9) | `move 4` — (4,1-4,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 87 dmg; Enemy cast BOUNTY HUNTER: TONIC SWIG; Took 22 dmg |
| 333 | 14 | `combat` | 324/360hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 8/10) | [0]*CANYON BRUTE 168/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (6/9,0/9) | `tmove 0 0` — (2,2-3,2) 3X ~33dmg | Dealt 33 dmg; Enemy cast CANYON BRUTE: HEAVY BLAST; Took 28 dmg |
| 334 | 14 | `combat` | 296/360hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [0]*CANYON BRUTE 135/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (6/9,0/9) | `tmove 0 0` — (3,0-3,1) 3T | Enemy cast BOUNTY HUNTER: SNIPE; Took 26 dmg |
| 335 | 14 | `combat` | 270/360hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [0]*CANYON BRUTE 135/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) | `move 3` — (2,3-2,4) 3S | (2,3-2,4) 3S |
| 336 | 14 | `combat` | 270/360hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [0]*CANYON BRUTE 135/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) | `tmove 0 5` — (4,4-5,4) 4C +TURN FIRE:TAKE_COVER | Cast TAKE COVER; Healed 90 HP; +1 EXTRA TURN |
| 337 | 14 | `combat` | 360/360hp +56shd 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 135/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) | `move 1` — (0,4-1,4) 4S +TURN | +1 EXTRA TURN |
| 338 | 14 | `combat` | 360/360hp +56shd 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 135/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) | `tmove 0 1` — (1,5-2,5) 4D +TURN | +1 EXTRA TURN |
| 339 | 14 | `combat` | 360/360hp +56shd 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 135/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) | `tmove 0 7` — (6,1-6,2) 3X ~33dmg | Dealt 33 dmg; +1 EXTRA TURN |
| 340 | 14 | `combat` | 360/360hp +56shd 33atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 102/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) | `tmove 0 0` — (0,2-1,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 87 dmg |
| 341 | 14 | `combat` | 360/360hp +56shd 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 15/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) | `tmove 0 5` — (3,6-3,7) 3S | Blocked 22 dmg |
| 342 | 14 | `combat` | 360/360hp +34shd 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 15/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) | `move 1` — (1,2-1,3) 3S | (1,2-1,3) 3S |
| 343 | 14 | `combat` | 360/360hp +34shd 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 15/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (3/9,6/9) | `move 1` — (1,5-1,6) 4G +TURN +4gold | +1 EXTRA TURN |
| 344 | 14 | `combat` | 360/360hp +34shd 33atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 15/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (3/9,6/9) | `move 0` — (1,5-2,5) 3C +3cactus | Enemy cast BOUNTY HUNTER: TONIC SWIG |
| 345 | 14 | `combat` | 360/360hp +34shd 33atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 3/10) | [0]*CANYON BRUTE 15/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (3/9,0/9) | `tmove 0 3` — (2,6-2,7) 3D+3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 15 dmg; KO'd CANYON BRUTE |
| 346 | 14 | `combat` | 360/360hp +34shd 33atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10) | [1]*BOUNTY HUNTER 210/210hp (7/9,3/9) | `move 3` — (3,3-3,4) 4D +TURN | +1 EXTRA TURN |
| 347 | 14 | `combat` | 360/360hp +34shd 33atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10) | [1]*BOUNTY HUNTER 210/210hp (7/9,3/9) | `tmove 1 2` — (3,3-4,3) 3C +3cactus | Blocked 22 dmg |
| 348 | 14 | `combat` | 360/360hp +12shd 33atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 9/10) | [1]*BOUNTY HUNTER 210/210hp (7/9,3/9) | `move 7` — (2,6-3,6) 4D +TURN | Dealt 46 dmg; +1 EXTRA TURN |
| 349 | 14 | `combat` | 360/360hp +12shd 33atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 9/10) | [1]*BOUNTY HUNTER 164/210hp (7/9,3/9) | `move 0` — (0,6-1,6) 3T | Enemy cast BOUNTY HUNTER: SNIPE; Took 14 dmg (12 blocked) |
| 350 | 14 | `combat` | 346/360hp 33atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 9/10) | [1]*BOUNTY HUNTER 164/210hp (0/9,3/9) | `move 0` — (2,0-2,1) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 14 HP; Blocked 22 dmg |
| 351 | 14 | `combat` | 360/360hp +34shd 33atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 2/10) | [1]*BOUNTY HUNTER 164/210hp (0/9,6/9) | `tmove 1 0` — (0,2-1,2) 3D+3G +3gold | (0,2-1,2) 3D+3G +3gold |
| 352 | 14 | `combat` | 360/360hp +34shd 33atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 2/10) | [1]*BOUNTY HUNTER 164/210hp (0/9,6/9) | `move 1` — (0,4-0,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 87 dmg; Blocked 22 dmg |
| 353 | 14 | `combat` | 360/360hp +12shd 33atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 2/10) | [1]*BOUNTY HUNTER 77/210hp (0/9,6/9) | `move 3` — (2,3-3,3) 4D +TURN | +1 EXTRA TURN |
| 354 | 14 | `combat` | 360/360hp +12shd 33atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 2/10) | [1]*BOUNTY HUNTER 77/210hp (0/9,6/9) | `tmove 1 1` — (2,2-2,3) 4T +TURN | +1 EXTRA TURN |
| 355 | 14 | `combat` | 360/360hp +12shd 33atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 2/10) | [1]*BOUNTY HUNTER 77/210hp (0/9,6/9) | `move 4` — (4,4-4,5) 3G+3S +3gold | Dealt 40 dmg; Took 10 dmg (12 blocked) |
| 356 | 14 | `combat` | 350/360hp 33atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 5/10) | [1]*BOUNTY HUNTER 37/210hp (3/9,6/9) | `tmove 1 0` — (1,1-2,1) 3S | Enemy cast BOUNTY HUNTER: TONIC SWIG; Enemy healed 28 HP |
| 357 | 14 | `combat` | 350/360hp 33atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 5/10) | [1]*BOUNTY HUNTER 65/210hp (3/9,0/9) | `tmove 1 0` — (1,5-1,6) 3C +3cactus | Took 22 dmg |
| 358 | 14 | `combat` | 328/360hp 33atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 8/10) | [1]*BOUNTY HUNTER 65/210hp (3/9,0/9) | `tmove 1 1` — (2,5-2,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 65 dmg; KO'd BOUNTY HUNTER; Cleared Lv 14 -> bounty_draft |
| 359 | 14 | `bounty_draft` | 328/360hp 33atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 8/10) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 15 (HP 328->390) |
| 360 | 15 | `combat` | 390/390hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 8` — (3,0-4,0) 3X ~33dmg+3T | Dealt 33 dmg; Took 23 dmg |
| 361 | 15 | `combat` | 367/390hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 473/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 3` — (2,2-2,3) 3X ~33dmg | Dealt 33 dmg |
| 362 | 15 | `combat` | 367/390hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 440/506hp (0/9,3/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `move 1` — (0,5-0,6) 3C +3cactus | +1 EXTRA TURN |
| 363 | 15 | `combat` | 367/390hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*EL DIABLO - BANDIT BOSS 440/506hp (0/9,3/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `move 5` — (3,5-4,5) 3D | (3,5-4,5) 3D |
| 364 | 15 | `combat` | 367/390hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*EL DIABLO - BANDIT BOSS 440/506hp (0/9,6/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (6/8) | `move 2` — (2,4-3,4) 3D+3S | Took 23 dmg |
| 365 | 15 | `combat` | 344/390hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*EL DIABLO - BANDIT BOSS 440/506hp (0/9,6/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (6/8) | `move 6` — (1,4-1,5) 4S +TURN | +1 EXTRA TURN |
| 366 | 15 | `combat` | 344/390hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*EL DIABLO - BANDIT BOSS 440/506hp (0/9,6/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (6/8) | `move 6` — (2,4-3,4) 3C +3cactus | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 367 | 15 | `combat` | 326/390hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [0]*EL DIABLO - BANDIT BOSS 440/506hp (0/9,9/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 6` — (2,6-3,6) 4S +TURN | +1 EXTRA TURN |
| 368 | 15 | `combat` | 326/390hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [0]*EL DIABLO - BANDIT BOSS 440/506hp (0/9,9/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 6` — (2,4-3,4) 3C +3cactus | (2,4-3,4) 3C +3cactus |
| 369 | 15 | `combat` | 326/390hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10) | [0]*EL DIABLO - BANDIT BOSS 440/506hp (0/9,9/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 1` — (2,3-2,4) 3T | (2,3-2,4) 3T |
| 370 | 15 | `combat` | 326/390hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10) | [0]*EL DIABLO - BANDIT BOSS 440/506hp (3/9,9/10) · [1]DYNAMITE KID 183/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 2` — (2,4-3,4) 3S | Took 23 dmg |
| 371 | 15 | `combat` | 303/390hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10) | [0]*EL DIABLO - BANDIT BOSS 440/506hp (7/9,9/10) · [1]DYNAMITE KID 183/183hp (7/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 1` — (1,2-1,3) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 87 HP; Blocked 23 dmg |
| 372 | 15 | `combat` | 390/390hp +33shd 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 2/10) | [0]*EL DIABLO - BANDIT BOSS 440/506hp (7/9,9/10) · [1]DYNAMITE KID 183/183hp (7/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 2` — (2,4-3,4) 3G+3S +3gold | Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY, DYNAMITE KID: TNT TOSS; Took 49 dmg (33 blocked) |
| 373 | 15 | `combat` | 341/390hp 33atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 2/10) | [0]*EL DIABLO - BANDIT BOSS 440/506hp (0/9,9/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 5` — (4,3-4,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 87 dmg; Enemy cast EL DIABLO - BANDIT BOSS: DIABLO CURSE; Took 22 dmg; Enemy healed 32 HP |
| 374 | 15 | `combat` | 319/390hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 2/10) | [0]*EL DIABLO - BANDIT BOSS 385/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `move 6` — (5,4-6,4) 3S | Took 23 dmg |
| 375 | 15 | `combat` | 296/390hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 8/10) | [0]*EL DIABLO - BANDIT BOSS 385/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `move 9` — (5,4-6,4) 3T | Took 23 dmg |
| 376 | 15 | `combat` | 273/390hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 8/10) | [0]*EL DIABLO - BANDIT BOSS 385/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `move 1` — (1,6-2,6) 3S | Took 23 dmg |
| 377 | 15 | `combat` | 250/390hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 8/10) | [0]*EL DIABLO - BANDIT BOSS 385/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `move 1` — (2,5-3,5) 3T | (2,5-3,5) 3T |
| 378 | 15 | `combat` | 250/390hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 8/10) | [0]*EL DIABLO - BANDIT BOSS 385/506hp (3/9,0/10) · [1]DYNAMITE KID 183/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `move 4` — (2,5-3,5) 3S | (2,5-3,5) 3S |
| 379 | 15 | `combat` | 250/390hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 8/10) | [0]*EL DIABLO - BANDIT BOSS 385/506hp (6/9,0/10) · [1]DYNAMITE KID 183/183hp (6/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 0 0` — (0,3-0,4) 3X ~33dmg | Dealt 33 dmg; Took 39 dmg |
| 380 | 15 | `combat` | 211/390hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 8/10) | [0]*EL DIABLO - BANDIT BOSS 352/506hp (6/9,3/10) · [1]DYNAMITE KID 183/183hp (6/8) · [2]RATTLER BANDIT 176/176hp (6/8) | `move 1` — (1,6-1,7) 3T | (1,6-1,7) 3T |
| 381 | 15 | `combat` | 211/390hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 8/10) | [0]*EL DIABLO - BANDIT BOSS 352/506hp (6/9,3/10) · [1]DYNAMITE KID 183/183hp (6/8) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 0 0` — (0,3-1,3) 3D | Took 23 dmg |
| 382 | 15 | `combat` | 188/390hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 8/10) | [0]*EL DIABLO - BANDIT BOSS 352/506hp (6/9,3/10) · [1]DYNAMITE KID 183/183hp (6/8) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 0 0` — (0,3-0,4) 3S | (0,3-0,4) 3S |
| 383 | 15 | `combat` | 188/390hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 8/10) | [0]*EL DIABLO - BANDIT BOSS 352/506hp (6/9,3/10) · [1]DYNAMITE KID 183/183hp (6/8) · [2]RATTLER BANDIT 176/176hp (6/8) | `move 1` — (2,6-2,7) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 137 HP; Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY, DYNAMITE KID: TNT TOSS; Took 3 dmg (56 blocked) |
| 384 | 15 | `combat` | 322/390hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10) | [0]*EL DIABLO - BANDIT BOSS 352/506hp (0/9,3/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 1 0` — [target 1] (2,2-3,2) 3X ~33dmg | Targeted [1] DYNAMITE KID; Dealt 33 dmg |
| 385 | 15 | `combat` | 322/390hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10) | [0]EL DIABLO - BANDIT BOSS 352/506hp (0/9,3/10) · [1]*DYNAMITE KID 150/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 1 0` — (2,1-2,2) 3D | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 41 dmg |
| 386 | 15 | `combat` | 281/390hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10) | [0]EL DIABLO - BANDIT BOSS 352/506hp (0/9,6/10) · [1]*DYNAMITE KID 150/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 0` — (0,3-1,3) 3C +3cactus | Took 23 dmg |
| 387 | 15 | `combat` | 258/390hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [0]EL DIABLO - BANDIT BOSS 352/506hp (4/9,6/10) · [1]*DYNAMITE KID 150/183hp (4/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 6` — (3,5-4,5) 3X ~33dmg | Dealt 33 dmg |
| 388 | 15 | `combat` | 258/390hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [0]EL DIABLO - BANDIT BOSS 352/506hp (4/9,6/10) · [1]*DYNAMITE KID 117/183hp (4/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 1` — (1,2-2,2) 4S +TURN | +1 EXTRA TURN |
| 389 | 15 | `combat` | 258/390hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [0]EL DIABLO - BANDIT BOSS 352/506hp (4/9,6/10) · [1]*DYNAMITE KID 117/183hp (4/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 1` — (0,2-1,2) 3C +3cactus | (0,2-1,2) 3C +3cactus |
| 390 | 15 | `combat` | 258/390hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10) | [0]EL DIABLO - BANDIT BOSS 352/506hp (4/9,6/10) · [1]*DYNAMITE KID 117/183hp (4/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 1` — (0,2-1,2) 3X ~33dmg | Dealt 33 dmg |
| 391 | 15 | `combat` | 258/390hp 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10) | [0]EL DIABLO - BANDIT BOSS 352/506hp (4/9,6/10) · [1]*DYNAMITE KID 84/183hp (4/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 0` — (0,4-0,5) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 132 HP; Blocked 23 dmg |
| 392 | 15 | `combat` | 390/390hp +33shd 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]EL DIABLO - BANDIT BOSS 352/506hp (4/9,6/10) · [1]*DYNAMITE KID 84/183hp (4/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 0` — (0,3-0,4) 5D +TURN | +1 EXTRA TURN |
| 393 | 15 | `combat` | 390/390hp +33shd 33atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]EL DIABLO - BANDIT BOSS 352/506hp (4/9,6/10) · [1]*DYNAMITE KID 84/183hp (4/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 4` — (2,0-2,1) 3C +3cactus | +1 EXTRA TURN |
| 394 | 15 | `combat` | 390/390hp +33shd 33atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 3/10) | [0]EL DIABLO - BANDIT BOSS 352/506hp (4/9,6/10) · [1]*DYNAMITE KID 84/183hp (4/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 5` — (2,3-3,3) 4D +TURN | +1 EXTRA TURN |
| 395 | 15 | `combat` | 390/390hp +33shd 33atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 3/10) | [0]EL DIABLO - BANDIT BOSS 352/506hp (4/9,6/10) · [1]*DYNAMITE KID 84/183hp (4/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 2` — (4,5-4,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 84 dmg; KO'd DYNAMITE KID; Enemy cast EL DIABLO - BANDIT BOSS: DIABLO CURSE; Blocked 22 dmg; Enemy healed 32 HP |
| 396 | 15 | `combat` | 390/390hp +11shd 33atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 3/10) | [0]*EL DIABLO - BANDIT BOSS 384/506hp (4/9,0/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `move 1` — (2,6-2,7) 3S | (2,6-2,7) 3S |
| 397 | 15 | `combat` | 390/390hp +11shd 33atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 3/10) | [0]*EL DIABLO - BANDIT BOSS 384/506hp (7/9,0/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 0 0` — (4,2-5,2) 3T | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 7 dmg (11 blocked) |
| 398 | 15 | `combat` | 383/390hp 33atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 3/10) | [0]*EL DIABLO - BANDIT BOSS 384/506hp (7/9,3/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 0` — (4,6-4,7) 3S | (4,6-4,7) 3S |
| 399 | 15 | `combat` | 383/390hp 33atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 3/10) | [0]*EL DIABLO - BANDIT BOSS 384/506hp (7/9,3/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 0` — (2,3-2,4) 3S | (2,3-2,4) 3S |
| 400 | 15 | `combat` | 383/390hp 33atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 3/10) | [0]*EL DIABLO - BANDIT BOSS 384/506hp (7/9,9/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 0 4` — (5,4-5,5) 3X ~33dmg | Dealt 33 dmg; Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY; Took 34 dmg |

<details>
<summary>Board States & Raw JSON Replies by Turn (400 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":3} -> move 3 | tok=1059p(512c)+5o 410ms
  r0:DXGSCSTC r1:SXSTCCGG r2:DTXTSGXG r3:SXDGCTCD r4:XCTTCTSG r5:STSTTGTG r6:TGGCTGCD
#002 Lv01 T02 [combat] reply={"m":14} -> move 14 | tok=1064p(512c)+5o 510ms
  r0:DGGSCSTC r1:STSTCCGG r2:DGTTSGXG r3:SDDGCTCD r4:XCTTCTSG r5:STSTTGTG r6:TGGCTGCD
#003 Lv01 T03 [combat] reply={"m":2} -> move 2 | tok=968p(384c)+5o 591ms
  r0:DGTDSGTC r1:STGSGCGG r2:DGSTTGXG r3:SDTTXTCD r4:XCDGDCSG r5:STSTSGTG r6:TGGCCGCD
#004 Lv01 T04 [combat] reply={"m":3} -> move 3 | tok=877p(384c)+5o 497ms
  r0:DGTDSDXC r1:STGSCXTC r2:DGSTTDXG r3:SDTTXTCD r4:XCDGDCSG r5:STSTSGTG r6:TGGCCGCD
#005 Lv01 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=792p(384c)+9o 488ms
  r0:DGTCTDXC r1:STTDSDTC r2:DGGSCXXG r3:SDSTXDCD r4:XCDGDCSG r5:STSTSGTG r6:TGGCCGCD
#006 Lv01 T06 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=870p(384c)+9o 516ms
  r0:DGTCTGST r1:STTDTCXT r2:DGGSSTTS r3:SDSTCDCC r4:XCDGDCSC r5:STSTSGTD r6:TGGCCGCD
#007 Lv01 T07 [combat] reply={"m":5} -> move 5 | tok=878p(384c)+5o 481ms
  r0:DGTCCXTG r1:STTDTGST r2:DGGSTCXT r3:SDSTSTTS r4:XCDGDDSC r5:STSTSGTD r6:TGGCCGCD
#008 Lv01 T08 [combat] reply={"m":0} -> move 0 | tok=827p(384c)+5o 492ms
  r0:DGTCTSTG r1:STTDSXTT r2:DGGSDGST r3:SDSSCCXS r4:XCDGDDSC r5:STSTSGTD r6:TGGCCGCD
#009 Lv01 T09 [combat] reply={"m":0} -> move 0 | tok=951p(384c)+5o 387ms
  r0:DGTSDTGX r1:STTCTSTT r2:DGGDSXSG r3:SDSSDGXS r4:XCGSCCSC r5:STSTSGTD r6:TGGCCGCD
#010 Lv01 T10 [combat] reply={"m":1} -> move 1 | tok=932p(384c)+5o 415ms
  r0:DGTSDXGT r1:STTCDSGX r2:DGGDSXSG r3:SDSSDGXS r4:XCGSCCSC r5:STSTSGTD r6:TGGCCGCD
#011 Lv01 T10 [bounty_draft] reply={"p":0} -> pick 0 | tok=706p(384c)+5o 474ms
#012 Lv02 T01 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=843p(384c)+9o 401ms
  r0:GXDCTSGG r1:XXTGCCSC r2:DCCTXTDT r3:TSCTGXXD r4:CGSDCTCD r5:STXDCXDT r6:XDDTTGSG
#013 Lv02 T02 [combat] reply={"m":2} -> move 2 | tok=858p(384c)+5o 396ms
  r0:GXDCDSTG r1:XXTCDTGC r2:DCTGTSST r3:TSCTGTDD r4:CGSDCTCD r5:STXDCXDT r6:XDDTTGSG
#014 Lv02 T03 [combat] reply={"m":2} -> move 2 | tok=857p(384c)+5o 696ms
  r0:GXDCDGTS r1:XXTCDTTG r2:DCTGSGGC r3:TSCTGCST r4:CGSDCSCD r5:STXDCXDT r6:XDDTTGSG
#015 Lv02 T04 [combat] reply={"m":1} -> move 1 | tok=890p(384c)+5o 500ms
  r0:GXDCGDGS r1:XXTCDGTG r2:DCTSDTTC r3:TSCTSCST r4:CGSDCSCD r5:STXDCXDT r6:XDDTTGSG
#016 Lv02 T05 [combat] reply={"m":5} -> move 5 | tok=924p(384c)+5o 413ms
  r0:GXDCDSDS r1:XXTCTCGG r2:DCTSGGSC r3:TSCTDDTT r4:CGSDDTTD r5:STXDCXDT r6:XDDTTGSG
#017 Lv02 T06 [combat] reply={"m":5} -> move 5 | tok=858p(384c)+5o 491ms
  r0:GCGGDSXG r1:XXDTDCDS r2:DXTCTSGG r3:TCTCGCSC r4:CSCSDGTD r5:SGSTCXDT r6:XTXTTGSG
#018 Lv02 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=754p(384c)+9o 520ms
  r0:XGDGDSXG r1:GCSTDCDS r2:XXSCTSGG r3:DXTCGCSC r4:TCGSDGTD r5:CGDCCXDT r6:XTXTTGSG
#019 Lv02 T08 [combat] reply={"m":1} -> move 1 | tok=849p(384c)+5o 483ms
  r0:XGDDXSXG r1:GCDTSSDS r2:XXSXDCGG r3:DXSTDSSC r4:TCTSTCTD r5:CGGTDXDT r6:XXDSCGSG
#020 Lv02 T09 [combat] reply={"m":0} -> move 0 | tok=886p(384c)+5o 499ms
  r0:STSDDSXG r1:XGDTSSDS r2:GCDSDCGG r3:DXSTXSSC r4:TCTSSCTD r5:CGGTTXDT r6:XXDSCGSG
#021 Lv02 T10 [combat] reply={"m":0} -> move 0 | tok=858p(384c)+5o 478ms
  r0:STCDDSXG r1:XGGCTSDS r2:GCCDDCGG r3:DXSTXSSC r4:TCTSSCTD r5:CGGTTXDT r6:XXDSCGSG
#022 Lv02 T10 [bounty_draft] reply={"p":1} -> pick 1 | tok=698p(384c)+5o 414ms
#023 Lv03 T01 [combat] reply={"m":3} -> move 3 | tok=993p(512c)+5o 472ms
  r0:CDCSSDGX r1:GDCSXCTT r2:DXTDTTGS r3:DDSGXSSC r4:TGXGSGSD r5:DXSTDDTS r6:GGXGSTXT
#024 Lv03 T02 [combat] reply={"m":8} -> move 8 | tok=951p(512c)+5o 407ms
  r0:CDCSSDGX r1:GTCSXCTT r2:XCTDTTGS r3:DTSGXSSC r4:TGXGSGSD r5:DXSTDDTS r6:GGXGSTXT
#025 Lv03 T03 [combat] reply={"m":7} -> move 7 | tok=888p(512c)+5o 394ms
  r0:CDGSSCCX r1:GTGSSDGT r2:XGCDXCTS r3:DTTGTTGC r4:TGXGXGSD r5:DSTTDDTS r6:GGSGSTXT
#026 Lv03 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=842p(384c)+9o 518ms
  r0:CDTTSXCT r1:GDGSSCCX r2:XTGSXDGT r3:DGCDGCTS r4:TGXGXTGC r5:DSTTDGSD r6:GGSGSDXS
#027 Lv03 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=757p(384c)+9o 514ms
  r0:CDTTDXCT r1:GDSSGCCX r2:XTCXXDGT r3:DCTDGCTS r4:TGXGXTGC r5:DSTTDGSD r6:GGSGSDXS
#028 Lv03 T06 [combat] reply={"m":0} -> move 0 | tok=825p(384c)+5o 472ms
  r0:DTSDGXCT r1:CDXTDCCX r2:GSTSGDGT r3:XTCDGCTS r4:DCTGXTGC r5:TGXTDGSD r6:DSTSSDXS
#029 Lv03 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=832p(512c)+9o 483ms
  r0:DSGDGCCT r1:CDSDXXCX r2:GTXTGDGT r3:XTCDDCTS r4:DCTGXTGC r5:TGXTDGSD r6:DSTSSDXS
#030 Lv03 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=816p(512c)+9o 562ms
  r0:DCGDDSCC r1:CXSDGSXX r2:GSXTGDGG r3:XSCDDCTS r4:DDCGXTGC r5:TGXTDGSD r6:DSTSSDXS
#031 Lv03 T09 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=834p(384c)+9o 443ms
  r0:TXGDDSCC r1:DGGDGSXX r2:CTXTGDGG r3:GCCDDCTS r4:DDCGXTGC r5:TGXTDGSD r6:DSTSSDXS
#032 Lv03 T10 [combat] reply={"m":15} -> move 15 | tok=1055p(384c)+5o 484ms
  r0:TXDXXGCT r1:DGGDDCSC r2:CTGDDTCC r3:GCXTTCTS r4:DDCDDTGC r5:TGCGXGSD r6:DTXTDDXS
#033 Lv03 T11 [combat] reply={"m":3} -> move 3 | tok=943p(384c)+5o 539ms
  r0:TXGDSXCT r1:DGDCCTSC r2:CTGCGSCC r3:GCXGTGCS r4:DDCXTCGC r5:TGCGDGSD r6:DTXTDDXS
#034 Lv03 T12 [combat] reply={"m":0} -> move 0 | tok=830p(384c)+5o 477ms
  r0:TXGDSXGT r1:DGDCCTGS r2:CTGCGSTC r3:GCXGTGXS r4:DDCXTCGC r5:TGCGDGSD r6:DTXTDDXS
#035 Lv03 T13 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=796p(384c)+9o 492ms
  r0:GGCTSXGT r1:TXSDSTGS r2:CTDCGSTC r3:GCXGTGXS r4:DDCXTCGC r5:TGCGDGSD r6:DTXTDDXS
#036 Lv03 T14 [combat] reply={"m":0} -> move 0 | tok=859p(384c)+5o 465ms
  r0:GGDGDCGT r1:TXXTSXGS r2:CTXDSTTC r3:GCCXTSXS r4:DDSXTCGC r5:TGDGDGSD r6:DTXTDDXS
#037 Lv03 T15 [combat] reply={"m":2} -> move 2 | tok=838p(384c)+5o 521ms
  r0:XDXDDCGT r1:TXXTSXGS r2:CTDDSTTC r3:GCSCTSXS r4:DDSXTCGC r5:TGDGDGSD r6:DTXTDDXS
#038 Lv03 T15 [bounty_draft] reply={"p":0} -> pick 0 | tok=703p(384c)+5o 484ms
#039 Lv04 T01 [combat] reply={"m":4} -> move 4 | tok=940p(384c)+5o 511ms
  r0:CDXGDSSD r1:TGDGGCDS r2:GDGDSCDS r3:SCSCDTSD r4:CDDCSGTD r5:GTCXXSGG r6:XCXTDTCG
#040 Lv04 T02 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=912p(384c)+9o 529ms
  r0:CDXSXSSD r1:TTDCDCDS r2:GDXGSCDS r3:SCSCDTSD r4:CDDCSGTD r5:GTCXXSGG r6:XCXTDTCG
#041 Lv04 T03 [combat] reply={"m":0} -> move 0 | tok=879p(384c)+5o 574ms
  r0:CDCDSTXG r1:TTXSXSSC r2:GDDCDCGS r3:SCXGSCCX r4:CDSCDTSD r5:GTDCSSTD r6:XCCTDTCG
#042 Lv04 T04 [combat] reply={"m":0} -> move 0 | tok=852p(384c)+5o 488ms
  r0:CDCGXSDG r1:TTXDXTXC r2:GDDCDCGS r3:SCXGSCCX r4:CDSCDTSD r5:GTDCSSTD r6:XCCTDTCG
#043 Lv04 T05 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=849p(384c)+9o 505ms
  r0:CSTCCSDG r1:TDCGTTXC r2:GTXCTCGS r3:SCXGSCCX r4:CDSCDTSD r5:GTDCSSTD r6:XCCTDTCG
#044 Lv04 T06 [combat] reply={"m":0} -> move 0 | tok=851p(384c)+5o 501ms
  r0:CSTCGGDG r1:TDCGTSXC r2:GTXCTGGS r3:SCXGSCCX r4:CDSCDTSD r5:GTDCSCSD r6:XCCTDCCG
#045 Lv04 T07 [combat] reply={"m":11} -> move 11 | tok=938p(384c)+5o 500ms
  r0:CSTDCTDG r1:TDCTTSXC r2:GTXTTGGS r3:SCXGSTCX r4:CDSCDSSD r5:GTDCSGSD r6:XCCTDTCG
#046 Lv04 T08 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=846p(384c)+9o 493ms
  r0:CSCSCGCG r1:TSTDCTDC r2:GDCTTSXS r3:STXTTGGX r4:CCXGSTCD r5:GDSCDGSD r6:XTDTDTCG
#047 Lv04 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=789p(384c)+9o 497ms
  r0:CSCGXGCG r1:TSCGCTDC r2:GDTDCSXS r3:SXCTTGGX r4:CCXGSTCD r5:GDSCDGSD r6:XTDTDTCG
#048 Lv04 T10 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=828p(384c)+9o 507ms
  r0:CSGCSGCG r1:TTDGXTDC r2:GDXGCSXS r3:SXGDCGGX r4:CCXGSTCD r5:GDSCDGSD r6:XTDTDTCG
#049 Lv04 T11 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=825p(384c)+9o 492ms
  r0:CSGDSGCG r1:TTDCXTDC r2:GDXGCSXS r3:SXDSCGGX r4:CCXCSTCD r5:GDSCDGSD r6:XTDTDTCG
#050 Lv04 T12 [combat] reply={"m":2} -> move 2 | tok=888p(384c)+5o 486ms
  r0:STSTGGCG r1:SGGSSTDC r2:CTGCXSXS r3:TDXTCGGX r4:GSXDGTCD r5:GTGDDGSD r6:XTDTDTCG
#051 Lv04 T13 [combat] reply={"m":2} -> move 2 | tok=856p(384c)+5o 494ms
  r0:STSTSSCG r1:SGGCCXDC r2:CTGDGGXS r3:TDXGXTGX r4:GSXDCGCD r5:GTGTGTSD r6:XTDCDGCG
#052 Lv04 T14 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=819p(384c)+9o 439ms
  r0:STGTCXCG r1:SGSTSSDC r2:CTGCCXXS r3:TDXDXTGX r4:GSXDCGCD r5:GTGTGTSD r6:XTDCDGCG
#053 Lv04 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=794p(384c)+9o 450ms
  r0:STGTTCGX r1:SGSTGXCG r2:CTGSCSDS r3:TDXDDTGX r4:GSXDSGCD r5:GTGTGTSD r6:XTDCDGCG
#054 Lv04 T16 [combat] reply={"m":0} -> move 0 | tok=806p(384c)+5o 510ms
  r0:SGGDXCGX r1:SGGSSXCG r2:CTSTGSDS r3:TXGSCTGX r4:GSXDSGCD r5:GTGTGTSD r6:XTDCDGCG
#055 Lv04 T17 [combat] reply={"m":7} -> move 7 | tok=852p(384c)+5o 492ms
  r0:SGCTGCGX r1:SGTDXXCG r2:CTCTGSDS r3:TDTSCTGX r4:GSGDSGCD r5:GTDTGTSD r6:XTDCDGCG
#056 Lv04 T17 [bounty_draft] reply={"p":0} -> pick 0 | tok=704p(384c)+5o 501ms
#057 Lv05 T01 [combat] reply={"m":5} -> move 5 | tok=924p(384c)+5o 499ms
  r0:GDSGTXCT r1:SGTDDXSC r2:CXGXSTGT r3:TTSXGSGC r4:DXTDGXXG r5:CGTCXGGX r6:CXDCXXGD
#058 Lv05 T02 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=868p(384c)+9o 502ms
  r0:GDSGTXST r1:SGTDDXDC r2:CXGXSTST r3:TTSXGSGC r4:DXTDGXCX r5:CGTCXGCX r6:CXDCXXSD
#059 Lv05 T03 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=899p(384c)+9o 591ms
  r0:GDCSSCDT r1:SGSGCDSC r2:CGTDSDDT r3:TTSXTXGC r4:DXTDDXCX r5:CGTCSTCX r6:CXDCXSSD
#060 Lv05 T04 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=852p(384c)+9o 405ms
  r0:GDDSSCDT r1:SGCGCDSC r2:CGSDSDDT r3:TSTXTXGC r4:DXCDDXCX r5:CGSCSTCX r6:CXDCXSSD
#061 Lv05 T05 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=897p(384c)+9o 485ms
  r0:GDDSXSGT r1:SGCGSSDC r2:CGSDCCST r3:TSTXSSDC r4:DXCDTCGX r5:CGSCDDCX r6:CXDCTDCD
#062 Lv05 T06 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=822p(384c)+9o 512ms
  r0:GDDSXCGT r1:SGCGSTDC r2:CGSDCGCT r3:TSTXSTDC r4:DXCDTCGX r5:CGSCDDCX r6:CXDCTDCD
#063 Lv05 T07 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=852p(384c)+9o 482ms
  r0:GDDSXDGC r1:SGCGSGDD r2:CGSDCSGC r3:TSTXSTDT r4:DXCDTSGX r5:CGSCDDCX r6:CXDCTDCD
#064 Lv05 T08 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=886p(384c)+9o 485ms
  r0:GDDSTCGC r1:SGCGGSDD r2:CGSDTXGC r3:TSTXXDDT r4:DXCDSGGX r5:CGSCCDCX r6:CXDCDDCD
#065 Lv05 T09 [combat] reply={"t":1,"m":12} -> tmove 1 12 | tok=954p(384c)+9o 521ms
  r0:GDDTSXCG r1:SGCSTCGC r2:CGSGGSGC r3:TSTDTDDT r4:DXCDSGGX r5:CGSCCDCX r6:CXDCDDCD
#066 Lv05 T10 [combat] reply={"t":1,"m":12} -> tmove 1 12 | tok=950p(384c)+9o 476ms
  r0:GDDXSDGG r1:SGCSSXCC r2:CGSDTCGC r3:TSTTGSGT r4:DXDSTDDX r5:CGSGSGGX r6:CXDDCDCC
#067 Lv05 T11 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=956p(384c)+9o 495ms
  r0:GDTGSCTG r1:SGSGGDGG r2:CGDXSXCC r3:TSCDTCGC r4:DXTTGSGT r5:CGDSTDDX r6:CXSGSGGX
#068 Lv05 T12 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=876p(384c)+9o 513ms
  r0:GSSDCGCG r1:SDDTGSTG r2:CGSCDCGC r3:TGTSTDCC r4:DXDXGXGT r5:CGCXGCGX r6:CXDDTDDX
#069 Lv05 T13 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=865p(384c)+9o 493ms
  r0:GSXCXTDC r1:SDSDCGXG r2:CGDTGSGG r3:TGSCDDTC r4:DXTSTXCT r5:CGDXGCTX r6:CXCXGTDX
#070 Lv05 T14 [combat] reply={"m":3} -> move 3 | tok=796p(384c)+5o 500ms
  r0:GSXCSTCS r1:SDSDXTDC r2:CGDTCSXG r3:TGSCDDTC r4:DXTSTXCT r5:CGDXGCTX r6:CXCXGTDX
#071 Lv05 T15 [combat] reply={"m":2} -> move 2 | tok=880p(384c)+5o 500ms
  r0:GSXCSSDT r1:SDSDXTGS r2:CGDTCTTC r3:TGSCDSTG r4:DXTSTDCC r5:CGDXGCDC r6:CXCXGTDX
#072 Lv05 T16 [combat] reply={"m":1} -> move 1 | tok=826p(384c)+5o 496ms
  r0:GSXCSXXT r1:SDSDXSDG r2:CGDTCTCC r3:TGSCDSST r4:DXTSTCDS r5:CGDXGCDG r6:CXCXGTTX
#073 Lv05 T17 [combat] reply={"m":2} -> move 2 | tok=872p(384c)+5o 477ms
  r0:GSXCTXXD r1:SDSDSTST r2:CGDTTSDG r3:TGSCDSST r4:DXTSTCDS r5:CGDXGCDG r6:CXCXGTTX
#074 Lv05 T18 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=837p(384c)+9o 426ms
  r0:GDCCSXXD r1:SSXCTGST r2:CGSTSCDG r3:TGSCDXST r4:DXTSTCDS r5:CGDXGCDG r6:CXCXGTTX
#075 Lv05 T19 [combat] reply={"m":0} -> move 0 | tok=874p(384c)+5o 486ms
  r0:GGXXSXXD r1:SCXSTGST r2:CTDDSCDG r3:TGTDDXST r4:DDCSTCDS r5:CSDTGCDG r6:CXCXGTTX
#076 Lv05 T20 [combat] reply={"m":7} -> move 7 | tok=901p(384c)+5o 522ms
  r0:GGSGGCSD r1:SCXSXCGT r2:CTXSTGSG r3:TGTDSSXT r4:DDCSTCCS r5:CSDTGGDG r6:CXCXGTTX
#077 Lv05 T21 [combat] reply={"m":5} -> move 5 | tok=867p(384c)+5o 458ms
  r0:GGSDDTSD r1:SCXXGCGT r2:CTXDXCSG r3:TGTGTGXT r4:DDCDTCCS r5:CSDTGGDG r6:CXCXGTTX
#078 Lv05 T22 [combat] reply={"m":5} -> move 5 | tok=868p(384c)+5o 565ms
  r0:XTCCGTSD r1:GGXCDCGT r2:SCSGGCSG r3:CTXSTGXT r4:TGTGTCCS r5:CSCTGGDG r6:CXCXGTTX
#079 Lv05 T23 [combat] reply={"m":4} -> move 4 | tok=821p(384c)+5o 417ms
  r0:XTTXDGSD r1:GGCDTXGT r2:SCXGTSSG r3:CTSCGXXT r4:TGXCDCCS r5:CSCSTTDG r6:CXCXGTTX
#080 Lv05 T24 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=807p(384c)+9o 510ms
  r0:XTTXGTTS r1:GGCDDSTX r2:SCXGTGST r3:CTSCTXGG r4:TGXCGXXT r5:CSCSDCCG r6:CXCXGTDX
#081 Lv05 T25 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=800p(384c)+9o 502ms
  r0:XTTDGTGS r1:GGCDDSCX r2:SCXGTGTS r3:CTSXTXGG r4:TGXDGXXT r5:CSSGDCCG r6:CXCXGTDX
#082 Lv05 T26 [combat] reply={"m":1} -> move 1 | tok=841p(384c)+5o 503ms
  r0:SXSCGTGS r1:CTGSDSCX r2:TDSDTGTS r3:XCSSTXGG r4:XGCDGXXT r5:GSSGDCCG r6:SXCXGTDX
#083 Lv05 T27 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=796p(384c)+9o 504ms
  r0:STDXGTGS r1:CXGCDSCX r2:TTCGTGTS r3:XCSSTXGG r4:XGCDGXXT r5:GSSGDCCG r6:SXCXGTDX
#084 Lv05 T28 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=919p(384c)+9o 469ms
  r0:DSSGGTGS r1:XXCXDSCX r2:CTTGTGTS r3:XCSSTXGG r4:GSTDGXXT r5:SGDGDCCG r6:GXGXGTDX
#085 Lv05 T28 [power_draft] reply={"p":2} -> pick 2 | tok=732p(384c)+5o 498ms
#086 Lv06 T01 [combat] reply={"m":7} -> move 7 | tok=1005p(384c)+5o 498ms
  r0:DDTSCCSS r1:DDTDXSGD r2:CCSSDCSX r3:CGXGXTGT r4:GCTXDXTG r5:CXXSCGXT r6:TGCTDXCD
#087 Lv06 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=969p(384c)+9o 513ms
  r0:GDTSCCSS r1:CDTDXSGD r2:XCSSDCSX r3:GGXGXTGT r4:DGTXDXTG r5:DXXSCGXT r6:TGCTDXCD
#088 Lv06 T03 [combat] reply={"m":8} -> move 8 | tok=947p(384c)+5o 489ms
  r0:GDDCCTDG r1:CDTSCDGD r2:XCTDXXSX r3:GGSSDSGT r4:DGTGDCTG r5:DXXSCCGT r6:TGCTDTCD
#089 Lv06 T04 [combat] reply={"m":3} -> move 3 | tok=871p(384c)+5o 478ms
  r0:GDDCTGSG r1:CDTSSTDD r2:XCTDGGSX r3:GGSSGXST r4:DGTGCSGG r5:DXXSCCTT r6:TGCTXTGD
#090 Lv06 T05 [combat] reply={"m":4} -> move 4 | tok=900p(384c)+5o 500ms
  r0:GDDXCDCG r1:CDTCTGTD r2:XCTSSTSX r3:GGSDGGST r4:DGTSCXDG r5:DXXSCCTT r6:TGCTXTGD
#091 Lv06 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=848p(384c)+9o 561ms
  r0:GTXTGXCG r1:GGDDSDTD r2:CSSTCGSX r3:XCDXSTST r4:GSTXGGDG r5:DDTSCXTT r6:TCCTXTGD
#092 Lv06 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=889p(384c)+9o 544ms
  r0:GXGSTSXG r1:GGDDGXCD r2:CSSTSDTX r3:XCDXCGST r4:GSTXSTSD r5:DDTSCXTT r6:TCCTXTGD
#093 Lv06 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=966p(384c)+9o 488ms
  r0:GCTTSCXG r1:GXXTTXCD r2:CGGSGTTX r3:XCDXCGST r4:GSTXSTSD r5:DDTSCXTT r6:TCCTXTGD
#094 Lv06 T09 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=977p(384c)+9o 508ms
  r0:GGTXCCXG r1:GCSGSXCD r2:CXXTSTTX r3:XCDXCGST r4:GSTXSTSD r5:DDTSCXTT r6:TCCTXTGD
#095 Lv06 T10 [combat] reply={"m":3} -> move 3 | tok=961p(384c)+5o 479ms
  r0:GGTTCCXG r1:GCSTSXCD r2:CXTXSTTX r3:XCDTCGST r4:GSTGSTSD r5:DDTSCXTT r6:TCCTXTGD
#096 Lv06 T11 [combat] reply={"m":1} -> move 1 | tok=940p(384c)+5o 505ms
  r0:GGTTCCXG r1:GCSXSXCD r2:CXXGSTTX r3:XCDCCGST r4:GSTGSTSD r5:DDTSCXTT r6:TCCTXTGD
#097 Lv06 T12 [combat] reply={"m":1} -> move 1 | tok=876p(384c)+5o 534ms
  r0:GCDSCCXG r1:GXTTSXCD r2:CCSGSTTX r3:XGDCCGST r4:GSTGSTSD r5:DDTSCXTT r6:TCCTXTGD
#098 Lv06 T13 [combat] reply={"m":1} -> move 1 | tok=871p(384c)+5o 572ms
  r0:GCDSDTDT r1:GXTTSCDG r2:CCSGSTTD r3:XGDCCGST r4:GSTGSTSD r5:DDTSCXTT r6:TCCTXTGD
#099 Lv06 T14 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=856p(384c)+9o 757ms
  r0:GCDCGCTD r1:GXTGCDCX r2:CCSSXGGT r3:XGDTGTDC r4:GSTGDXXT r5:DDTSCXTD r6:TCCTXTGD
#100 Lv06 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=803p(384c)+9o 420ms
  r0:GCDCXDTD r1:GXTXCSCX r2:CCSDCSGT r3:XGDSXTDC r4:GSTTGCXT r5:DDTGDDTD r6:TCCSCGGD
#101 Lv06 T16 [combat] reply={"m":7} -> move 7 | tok=878p(384c)+5o 503ms
  r0:GCDXTDTD r1:GXTTGSCX r2:CCSDTSGT r3:XGDSSTDC r4:GSTTGCXT r5:DDTGDDTD r6:TCCSCGGD
#102 Lv06 T17 [combat] reply={"m":8} -> move 8 | tok=951p(384c)+5o 493ms
  r0:CTCTGDTD r1:GSCSTSCX r2:TCTCGSGT r3:TCTSSTDC r4:XGCSGCXT r5:CSTTDDTD r6:TDTGSGGD
#103 Lv06 T18 [combat] reply={"m":0} -> move 0 | tok=814p(384c)+5o 489ms
  r0:GCXTXCDD r1:TXXSGSTX r2:GGCCTXCT r3:TXTSTDDC r4:XSGSGCXT r5:CSTTDDTD r6:TDTGSGGD
#104 Lv06 T19 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=804p(384c)+9o 608ms
  r0:GGDXTCDD r1:TCSGGSTX r2:GGXSGXCT r3:TXCTTDDC r4:XSGCGCXT r5:CSTTDDTD r6:TDTGSGGD
#105 Lv06 T20 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=1068p(384c)+9o 482ms
  r0:GGTDDTDD r1:TCDGXSTG r2:GGSGTCDC r3:TXCSGSCG r4:XSGTGXCD r5:CSTCTDDX r6:TDTTSCXD
#106 Lv06 T21 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=958p(384c)+9o 501ms
  r0:GGCDDTCD r1:TCTDDSTG r2:GGDGXDSC r3:TXSGTSDG r4:XSCSGXTD r5:CSGTGDDX r6:TDTCSCXD
#107 Lv06 T22 [combat] reply={"m":9} -> move 9 | tok=1055p(384c)+5o 477ms
  r0:GCCGCTCD r1:TGCDGSTG r2:GCTDXDSC r3:TGDTDSDG r4:XXCGDXTD r5:CSGTXDDX r6:TDTCSCXD
#108 Lv06 T23 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=919p(384c)+9o 509ms
  r0:GCCGCSGG r1:TGCDCDGD r2:GCTDXXSC r3:TGDTDTDG r4:XXCGDXCT r5:CSGTXDTX r6:TDTCSCXD
#109 Lv06 T24 [combat] reply={"m":6} -> move 6 | tok=902p(384c)+5o 490ms
  r0:CDXXTXGG r1:GCTCCSGD r2:TGDGCDSC r3:GGSDDTDG r4:XXCGDXCT r5:CSGTXDTX r6:TDTCSCXD
#110 Lv06 T25 [combat] reply={"m":1} -> move 1 | tok=905p(384c)+5o 485ms
  r0:CDXDGGXG r1:GCTXTXGD r2:TGDCCSGC r3:GGSGCTSG r4:XXCGDXCT r5:CSGTXDTX r6:TDTCSCXD
#111 Lv06 T26 [combat] reply={"m":0} -> move 0 | tok=854p(384c)+5o 499ms
  r0:CDXDTGDX r1:GCTXTXSD r2:TGDCCSGC r3:GGSGCTSG r4:XXCGDXCT r5:CSGTXDTX r6:TDTCSCXD
#112 Lv06 T26 [bounty_draft] reply={"p":1} -> pick 1 | tok=722p(384c)+5o 530ms
#113 Lv07 T01 [combat] reply={"m":5,"t":0} -> tmove 0 5 | tok=1090p(384c)+9o 506ms
  r0:DCCTDSCD r1:GXCTGCTS r2:XGXDTSCX r3:CXCCSSDC r4:DGXXCXCX r5:DGGXDXTD r6:GDCTSGTS
#114 Lv07 T02 [combat] reply={"m":5} -> move 5 | tok=933p(384c)+5o 490ms
  r0:GTTDDSCD r1:DCDTGCTS r2:GTCDTSCX r3:CTGCSSDC r4:DCSXCXCX r5:DXCGDXTD r6:GDCTSGTS
#115 Lv07 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=833p(384c)+9o 481ms
  r0:GTCXGSCS r1:DDSXDSXS r2:GSGDGCXX r3:CDGCSTDC r4:DSSXCDCX r5:DXCGDGTD r6:GDCTSDTS
#116 Lv07 T04 [combat] reply={"m":5} -> move 5 | tok=937p(384c)+5o 501ms
  r0:DTCXGXCS r1:XDSXDXXS r2:XSGDGTXX r3:GCGCSSDC r4:DSSXCSCX r5:GXCGGCTD r6:GDCTSTTS
#117 Lv07 T05 [combat] reply={"m":0} -> move 0 | tok=822p(384c)+5o 466ms
  r0:STCXGSTX r1:XDSXDXCS r2:CSGDGTXS r3:DCGCSSDC r4:XSSXCSCX r5:XXCGGCTD r6:DDCTSTTS
#118 Lv07 T06 [combat] reply={"m":7} -> move 7 | tok=1030p(384c)+5o 513ms
  r0:DSCGCXSX r1:STCDGSTS r2:XDSXSCTS r3:CSGSGSCC r4:DCGCGCXX r5:XSSCSSDD r6:DDCGGXTS
#119 Lv07 T07 [combat] reply={"m":2} -> move 2 | tok=927p(384c)+5o 498ms
  r0:SDSGDDTD r1:SGGTGCDS r2:XGDSSGTX r3:CSCXCDTS r4:DDCGCGXX r5:XSSXSSDD r6:DDGDCXTS
#120 Lv07 T08 [combat] reply={"m":0} -> move 0 | tok=913p(384c)+5o 788ms
  r0:SDSGXSCX r1:SGGTGCGS r2:XGDSSGXX r3:CSCXCDSS r4:DDCGCGXX r5:XSSXSSDD r6:DDGDCXTS
#121 Lv07 T09 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=885p(384c)+9o 500ms
  r0:STSCTSCX r1:SDSTXCGS r2:XGDSSGXX r3:CSCXCDSS r4:DDCGCGXX r5:XSSXSSDD r6:DDGDCXTS
#122 Lv07 T10 [combat] reply={"m":1} -> move 1 | tok=945p(384c)+5o 499ms
  r0:STSCDXXC r1:SDSTDSCX r2:XGDSCCGS r3:CSCXTGXX r4:DDCGGDSS r5:XSSXSSDD r6:DDGDSXTS
#123 Lv07 T11 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=960p(384c)+9o 587ms
  r0:STSCSTGG r1:SDSTGDSC r2:XGDSCTCG r3:CSCXTTSC r4:DDCGGSGS r5:XSSXSGXX r6:DDGDSXTS
#124 Lv07 T12 [combat] reply={"m":2} -> move 2 | tok=912p(384c)+5o 500ms
  r0:STSXCXSG r1:SDSCSTGC r2:XGDTGDSG r3:CSCSCTCC r4:DDCXTTSS r5:XSSXSSXX r6:DDGDSXTS
#125 Lv07 T13 [combat] reply={"m":16} -> move 16 | tok=1048p(384c)+5o 512ms
  r0:STSXCDCX r1:SDSCSCGC r2:XGDTGXSG r3:CSCSTTGC r4:DDCXTDSG r5:XSSXSTSS r6:DDGDSSTS
#126 Lv07 T14 [combat] reply={"m":3} -> move 3 | tok=964p(384c)+5o 483ms
  r0:STSXDSCX r1:SDSCCDTC r2:XGDTSCCG r3:CSCSGXCC r4:DDCXTTGG r5:XSSXTDSS r6:DDGDSTGT
#127 Lv07 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=831p(384c)+9o 778ms
  r0:STSXDSTX r1:SDSCCDST r2:XGDTSCXG r3:CSCSGXXC r4:DDCXTTGG r5:XSSXTDSS r6:DDGDSTGT
#128 Lv07 T16 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=838p(384c)+9o 445ms
  r0:GCDGGSTX r1:STCXDSST r2:SDGTSDXG r3:XGDSGXXC r4:CSCXTTGG r5:DDCXTDSS r6:XSSGSTGT
#129 Lv07 T17 [combat] reply={"m":1} -> move 1 | tok=857p(384c)+5o 483ms
  r0:GSTTGDCX r1:SCDGGSTT r2:STCXDDXG r3:XDGTGXXC r4:CGDSTTGG r5:DSCXTDSS r6:XDCXGTGT
#130 Lv07 T18 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=858p(384c)+9o 484ms
  r0:GSTTSGCX r1:SCDGSSTT r2:STCXGXXG r3:XDGTDXXC r4:CGDSTTGG r5:DSCXTDSS r6:XDCXGTGT
#131 Lv07 T19 [combat] reply={"m":2} -> move 2 | tok=936p(384c)+5o 506ms
  r0:GSTTXDSD r1:SCDGDXGS r2:STCGSSXX r3:XDGTSTCT r4:CGDSDSCG r5:DSCXDCXC r6:XDCXGXGT
#132 Lv07 T20 [combat] reply={"m":3} -> move 3 | tok=1030p(384c)+5o 490ms
  r0:GSTTSXSD r1:SCDSCXGS r2:STCTSSXX r3:XDTTSTCT r4:CGDSDSCG r5:DSCXDCXC r6:XDCXGXGT
#133 Lv07 T21 [combat] reply={"m":7} -> move 7 | tok=1000p(384c)+5o 505ms
  r0:GSTTXXSD r1:SCDCDXGS r2:STCTXSXX r3:XDTTCTCT r4:CGDSDSCG r5:DSCXDCXC r6:XDCXGXGT
#134 Lv07 T21 [bounty_draft] reply={"p":1} -> pick 1 | tok=722p(384c)+5o 476ms
#135 Lv08 T01 [combat] reply={"m":3} -> move 3 | tok=911p(384c)+5o 525ms
  r0:TCDTTXXS r1:DXGGTSGS r2:TSCDGSGC r3:SXTSXTXG r4:DGTSCXGG r5:DSXGDTDT r6:TXSSTGDS
#136 Lv08 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=924p(384c)+9o 499ms
  r0:TCDTTXSS r1:DXGGTSDS r2:TSCDGSCC r3:SXTSXTGX r4:DGTSCXXG r5:DSXGDTDT r6:TXSSTGDS
#137 Lv08 T03 [combat] reply={"m":5} -> move 5 | tok=907p(384c)+5o 489ms
  r0:TCSTCDTC r1:DXDTXCDS r2:TSCDTSDC r3:SXTSTSCX r4:DGTSCTGG r5:DSXGDTDT r6:TXSSTGDS
#138 Lv08 T04 [combat] reply={"m":2} -> move 2 | tok=875p(384c)+5o 496ms
  r0:TCSDCTGC r1:DCSTXCDS r2:TXDTTSTC r3:SSCDTSCX r4:DXTSCTGG r5:DGTSDTDT r6:TXXGTGDS
#139 Lv08 T05 [combat] reply={"m":11} -> move 11 | tok=986p(384c)+5o 482ms
  r0:TCCXGTGC r1:DCSDSTDS r2:TXSXXSTC r3:SSCTTSCX r4:DXTSCTGG r5:DGTTDTDT r6:TXXGTGDS
#140 Lv08 T06 [combat] reply={"m":5,"t":0} -> tmove 0 5 | tok=983p(384c)+9o 531ms
  r0:TXCXCCGC r1:TCTXGTDS r2:DCCDSTTC r3:TXSXXSCX r4:DXCTTSGG r5:DGTSCTDT r6:TXXGDGDS
#141 Lv08 T07 [combat] reply={"m":1} -> move 1 | tok=900p(384c)+5o 500ms
  r0:TSCGCCGC r1:TXCDGTDS r2:DGTXSTTC r3:TTSDXSCX r4:DXCTTSGG r5:DCTSCTDT r6:TGXGDGDS
#142 Lv08 T08 [combat] reply={"m":4} -> move 4 | tok=894p(384c)+5o 472ms
  r0:SSCGDSTG r1:DXCDGTDS r2:SGTXSTTC r3:STSDXSCX r4:CXCTTSGG r5:GCTSCTDT r6:TGXGDGDS
#143 Lv08 T09 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=885p(384c)+9o 521ms
  r0:CXXGTSTG r1:CTTSDTDS r2:DXSXDTTC r3:SGGCSSCX r4:SSCGXSGG r5:GXCSCTDT r6:TGXGDGDS
#144 Lv08 T10 [combat] reply={"m":1} -> move 1 | tok=957p(384c)+5o 470ms
  r0:CSDXTSTG r1:CXSGDTDS r2:DTSSDTTC r3:SGCGSSCX r4:SSTGXSGG r5:GXSSCTDT r6:TGXGDGDS
#145 Lv08 T11 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=887p(384c)+9o 510ms
  r0:CSDCGXTG r1:CXSXSCDS r2:DTSXDCTC r3:SGCGDTCX r4:SSTXXSGG r5:GXSSCTDT r6:TGXGDGDS
#146 Lv08 T12 [combat] reply={"m":8} -> move 8 | tok=937p(384c)+5o 484ms
  r0:CSDCSXTG r1:CXSSTCDS r2:DTSCGCTC r3:SGCCGTCX r4:SSTGXSGG r5:GXSSCTDT r6:TGXGDGDS
#147 Lv08 T13 [combat] reply={"m":8} -> move 8 | tok=949p(384c)+5o 508ms
  r0:CSDTCXTG r1:CXDCTCDS r2:DTSCDCTC r3:SGCGXTCX r4:SSTXTSGG r5:GXSSCTDT r6:TGXGDGDS
#148 Lv08 T14 [combat] reply={"m":1} -> move 1 | tok=894p(384c)+5o 477ms
  r0:CSDCDXTG r1:CXDTCSDS r2:DTSCTGTC r3:SGCCDSCX r4:SSTGSCGG r5:GXSSCCDT r6:TGXGDGDS
#149 Lv08 T15 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=851p(384c)+9o 536ms
  r0:CSDSDXTG r1:CXDCTSDS r2:DTSXTGTC r3:SGCDDSCX r4:SSTGSCGG r5:GXSSCCDT r6:TGXGDGDS
#150 Lv08 T16 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=823p(384c)+9o 475ms
  r0:CXTGCXTG r1:CSTSGSDS r2:DXDCCGTC r3:STSXDSCX r4:SGCDSCGG r5:GXTGCCDT r6:TGXGDGDS
#151 Lv08 T17 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=960p(384c)+9o 531ms
  r0:CXSGCXTG r1:TTXSGSDS r2:CSTCCGTC r3:CXTXDSCX r4:DSDDSCGG r5:SXSGCCDT r6:SSCGDGDS
#152 Lv08 T18 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=871p(384c)+9o 587ms
  r0:DTTGCXTG r1:XXSGGSDS r2:GTXSCGTC r3:SSTCDSCX r4:TXTXSCGG r5:SXSGCCDT r6:TSCGDGDS
#153 Lv08 T19 [combat] reply={"m":1} -> move 1 | tok=819p(384c)+5o 460ms
  r0:XCTGTXTG r1:XSXGCSDS r2:DTGSCGTC r3:GSDCDSCX r4:TXCXSCGG r5:SXGGCCDT r6:TSDGDGDS
#154 Lv08 T20 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=830p(384c)+9o 502ms
  r0:XCTDDXTG r1:XSTGDSDS r2:DTXGTGTC r3:GSGSTSCX r4:TXCXSCGG r5:SXGGCCDT r6:TSDGDGDS
#155 Lv08 T21 [combat] reply={"m":0} -> move 0 | tok=880p(384c)+5o 508ms
  r0:XCTDDTTG r1:XSTGDGDS r2:DTXGTCTC r3:GSGSTTXX r4:TXCXSCGG r5:SXGGCGDT r6:TSDGDGDS
#156 Lv08 T22 [combat] reply={"m":0} -> move 0 | tok=941p(384c)+5o 482ms
  r0:CGCDDTTG r1:GSGGDGDS r2:DDCGTCTC r3:GSGSTTXX r4:TXCXSCGG r5:SXGGCGDT r6:TSDGDGDS
#157 Lv08 T23 [combat] reply={"m":7} -> move 7 | tok=938p(384c)+5o 500ms
  r0:CSTTDTTG r1:CSCDDGDS r2:DDCGTCTC r3:GSGSTTXX r4:TXCXSCGG r5:SXGGCGDT r6:TSDGDGDS
#158 Lv08 T24 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=895p(384c)+9o 492ms
  r0:CSTTXXTG r1:CSCTDGXS r2:DDCGTSTC r3:GSGSTTXX r4:TXCXSGCG r5:SXGGCCDT r6:TSDGDTDS
#159 Lv08 T25 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=987p(384c)+9o 416ms
  r0:GXTXDTGG r1:CTXTDGTS r2:CDXGTSTC r3:GDTSTTXX r4:TCGXSGCG r5:SSGGCCDT r6:TSDGDTDS
#160 Lv08 T26 [combat] reply={"m":2} -> move 2 | tok=1038p(384c)+5o 478ms
  r0:GGTGGTGG r1:CTGSDGTS r2:CTXGTSTC r3:GXTSTTXX r4:TCGXSGCG r5:SSGGCCDT r6:TSDGDTDS
#161 Lv08 T26 [bounty_draft] reply={"p":2} -> pick 2 | tok=722p(384c)+5o 486ms
#162 Lv09 T01 [combat] reply={"m":1} -> move 1 | tok=970p(384c)+5o 413ms
  r0:CDGDCGCG r1:SXGDGGCS r2:TCSGDTGC r3:GDDCSXXD r4:XDXGTDGD r5:TTGSSXTC r6:GGTCCSCX
#163 Lv09 T02 [combat] reply={"m":7} -> move 7 | tok=965p(384c)+5o 504ms
  r0:CDDSSGCG r1:SXGDCGCS r2:TCSDDTGC r3:GDDCSXXD r4:XDXGTDGD r5:TTGSSXTC r6:GGTCCSCX
#164 Lv09 T03 [combat] reply={"m":0} -> move 0 | tok=892p(384c)+5o 511ms
  r0:TDXDCGCG r1:DGCSSGCS r2:CXSDCTGC r3:SXGCSXXD r4:TCSGTDGD r5:GDDSSXTC r6:XDXCCSCX
#165 Lv09 T04 [combat] reply={"m":8} -> move 8 | tok=965p(384c)+5o 800ms
  r0:TXGDXGCG r1:DCGSCGCS r2:CTCTCTGC r3:SDGCSXXD r4:TCSGTDGD r5:GDDSSXTC r6:XDXCCSCX
#166 Lv09 T05 [combat] reply={"m":2} -> move 2 | tok=937p(384c)+5o 473ms
  r0:TXGSSCSG r1:DCGDTTGS r2:CTCSCCSG r3:SDGTCTXD r4:TCSCSXGD r5:GDDGTDTC r6:XDXCCXCX
#167 Lv09 T06 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=967p(384c)+9o 523ms
  r0:SSXTGXTT r1:TXXSDCDD r2:DTTDSSXD r3:SDCSCTSG r4:TCSCSXGS r5:GDDGTDTC r6:XDXCCXCX
#168 Lv09 T07 [combat] reply={"m":6} -> move 6 | tok=896p(384c)+5o 478ms
  r0:STGTCXTT r1:TSXTCCDD r2:DTSSGSXD r3:SDGSDTSG r4:TCTDSXGS r5:GDDGTDTC r6:XDXCCXCX
#169 Lv09 T08 [combat] reply={"m":6} -> move 6 | tok=962p(384c)+5o 509ms
  r0:STCGXTGT r1:TTGTGXDD r2:DSXSCXXG r3:STSTGSSG r4:TDGSDTGS r5:GCTSSXTC r6:XDXGTDXX
#170 Lv09 T09 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=1024p(384c)+9o 547ms
  r0:SCXSDTGT r1:TTXGXXDD r2:DTCXCXXG r3:SSXDGSSG r4:TDGGDTGS r5:GCTTSXTC r6:XDXGTDXX
#171 Lv09 T10 [combat] reply={"m":3} -> move 3 | tok=923p(384c)+5o 447ms
  r0:SCTSGCGT r1:TTXSDTDD r2:DTCGCXXG r3:SSXDGSSG r4:TDGGDTGS r5:GCTTSXTC r6:XDXGTDXX
#172 Lv09 T11 [combat] reply={"m":1} -> move 1 | tok=958p(384c)+5o 467ms
  r0:SCSSGCGT r1:TTCGDTDD r2:DTGCCXXG r3:SSTSDSSG r4:TDGSDTGS r5:GCTTSXTC r6:XDXGTDXX
#173 Lv09 T12 [combat] reply={"m":8} -> move 8 | tok=991p(384c)+5o 510ms
  r0:SCGGDSTX r1:TTSDCSCT r2:DTGSCGCD r3:SSTGTCGG r4:TDGSGTDG r5:GCTTSTGS r6:XDXGTDTC
#174 Lv09 T13 [combat] reply={"m":3} -> move 3 | tok=1072p(384c)+5o 486ms
  r0:SCXCDCSG r1:TTGGDCTX r2:DTSDCSCT r3:SSGSCSCD r4:TDTGTCDG r5:GCGSGTGS r6:XDXGSDTC
#175 Lv09 T14 [combat] reply={"m":13} -> move 13 | tok=1167p(384c)+5o 503ms
  r0:GXDGDCSG r1:SCXCDCTX r2:TTGGCSCT r3:DTGDCSCD r4:TDTGTCDG r5:GCGSGTGS r6:XDXGSDTC
#176 Lv09 T15 [combat] reply={"m":13} -> move 13 | tok=1016p(384c)+5o 502ms
  r0:CGCGDCSG r1:GXSCDCTX r2:SCDGCSCT r3:DTSDCSCD r4:TDDTTCDG r5:GCXSGTGS r6:XDXGSDTC
#177 Lv09 T16 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=894p(384c)+9o 495ms
  r0:CDCSCXCG r1:GGTDSGSX r2:SSCSGGTT r3:DCDGXTCD r4:TTCDCDDG r5:GCXXGCGS r6:XDXGSDTC
#178 Lv09 T17 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=835p(384c)+9o 514ms
  r0:TXCGDXGG r1:CDXSGSDX r2:GGCDCXST r3:SSTSSGTD r4:DDCCXTCG r5:GCXXGCGS r6:XDXGSDTC
#179 Lv09 T18 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=825p(384c)+9o 489ms
  r0:TDSXDXGG r1:CXTGDSDX r2:GDCGGXST r3:SGXSCGTD r4:DSCDSTCG r5:GDTSGCGS r6:XDXGSDTC
#180 Lv09 T19 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=822p(384c)+9o 495ms
  r0:TDSSCTGG r1:CXTXDTDX r2:GDCGDCST r3:SGXSCSTD r4:DSCDSTCG r5:GDTSGCGS r6:XDXGSDTC
#181 Lv09 T20 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=892p(384c)+9o 492ms
  r0:TDSDCSTG r1:CXTSCTCX r2:GDCXDGDT r3:SGXGDGGD r4:DSCDCXDG r5:GDTSGGSS r6:XDXGSDTC
#182 Lv09 T20 [bounty_draft] reply={"p":2} -> pick 2 | tok=728p(384c)+5o 492ms
#183 Lv10 T01 [combat] reply={"m":2} -> move 2 | tok=958p(384c)+5o 504ms
  r0:TSGTXCGX r1:CSSCGGTD r2:CDXCXDTG r3:STDTCSSD r4:CDTXGXTC r5:GXXTSXTD r6:TDCGGDGS
#184 Lv10 T02 [combat] reply={"m":8} -> move 8 | tok=956p(384c)+5o 490ms
  r0:TDDXXCGX r1:SGGCGGTD r2:XXGTXDTG r3:DSSCCSSD r4:SCXCGXTC r5:GSDTSXTD r6:TSCGGDGS
#185 Lv10 T03 [combat] reply={"m":3} -> move 3 | tok=963p(384c)+5o 499ms
  r0:TCDXXCGX r1:SGGCGGTD r2:XDGTXDTG r3:DGSCCSSD r4:CDXCGXTC r5:GGDTSXTD r6:TXCGGDGS
#186 Lv10 T04 [combat] reply={"m":7} -> move 7 | tok=966p(384c)+5o 500ms
  r0:TSDSXCGX r1:SDGSGGTD r2:XDDTXDTG r3:DCSXCSSD r4:CDXTGXTC r5:GGDTSXTD r6:TXCGGDGS
#187 Lv10 T05 [combat] reply={"m":3} -> move 3 | tok=913p(384c)+5o 502ms
  r0:TGDSXCGX r1:SDGSGGTD r2:XGDTXDTG r3:CSSXCSSD r4:CSXTGXTC r5:GGDTSXTD r6:TXCGGDGS
#188 Lv10 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=847p(384c)+9o 501ms
  r0:TXTSCXGX r1:SCDCSTTD r2:XDTDXCTG r3:CCSSXDSD r4:CSTDCSTC r5:GGDSGXTD r6:TXCXSXDS
#189 Lv10 T07 [combat] reply={"m":4} -> move 4 | tok=890p(384c)+5o 496ms
  r0:TGXGCXGX r1:CXTSSTTD r2:GXTCXCTG r3:XCSSXDSD r4:SSTDCSTC r5:GGDSGXTD r6:TXCXSXDS
#190 Lv10 T08 [combat] reply={"m":8} -> move 8 | tok=934p(384c)+5o 571ms
  r0:DCSSCXGX r1:TXTSSTTD r2:CTGCXCTG r3:GGDSXDSD r4:XCCDCSTC r5:GGDSGXTD r6:TXCXSXDS
#191 Lv10 T09 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=917p(384c)+9o 428ms
  r0:DXTGSXGX r1:DGTCCTTD r2:TTXSXCTG r3:GSXCXDSD r4:XCTSDSTC r5:GXGSGXTD r6:TXCXSXDS
#192 Lv10 T10 [combat] reply={"m":8} -> move 8 | tok=946p(384c)+5o 478ms
  r0:DXTDCCGX r1:DGTGTSTD r2:TTXSSTTG r3:GSXCDDSD r4:XCTSDSTC r5:GXGSGXTD r6:TXCXSXDS
#193 Lv10 T11 [combat] reply={"m":3} -> move 3 | tok=956p(384c)+5o 509ms
  r0:TTDSDSGX r1:SSTGTSTD r2:CDTSSTTG r3:SXXCDDSD r4:CCTSDSTC r5:STGSGXTD r6:CSCXSXDS
#194 Lv10 T12 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=940p(384c)+9o 528ms
  r0:TTDGXGSX r1:SSTSCCGD r2:CDTSTGTG r3:SXXGTSSD r4:CCTCCDTC r5:STGSGXTD r6:CSCXSXDS
#195 Lv10 T13 [combat] reply={"m":10} -> move 10 | tok=995p(384c)+5o 483ms
  r0:TTDTDSSX r1:SSXSSGGD r2:CDDCXGTG r3:SXTDCSSD r4:CTTCTDTC r5:STXGTXTD r6:CSCXSXDS
#196 Lv10 T14 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=859p(384c)+9o 500ms
  r0:TTXGDTXC r1:STDCGGCC r2:CSCTDSTD r3:SDDCXGGD r4:CXTSDDGC r5:STXGTXSD r6:CSCXSXDS
#197 Lv10 T15 [combat] reply={"m":8} -> move 8 | tok=1000p(384c)+5o 485ms
  r0:TTXXGXSC r1:STDTDTXC r2:CSTDGGCD r3:SDDTDSTD r4:CXTSDDGC r5:STXGTXSD r6:CSCXSXDS
#198 Lv10 T16 [combat] reply={"m":6} -> move 6 | tok=962p(384c)+5o 481ms
  r0:TGDSDXSC r1:STXXGTXC r2:CTDTDGCD r3:SSTTGSTD r4:CXTSDDGC r5:STXGTXSD r6:CSCXSXDS
#199 Lv10 T17 [combat] reply={"m":1} -> move 1 | tok=946p(384c)+5o 547ms
  r0:TGDSGXSD r1:STXXCXST r2:CTDTSTXC r3:SSTTDSTD r4:CXTSDDGC r5:STXGTXSD r6:CSCXSXDS
#200 Lv10 T18 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=865p(384c)+9o 456ms
  r0:TCTCDXSD r1:TGDSGCST r2:STSTSTXC r3:CTGTDSTD r4:CXDSDDGC r5:SXDGTXSD r6:CSCXSXDS
#201 Lv10 T19 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=850p(384c)+9o 511ms
  r0:DTXCDXSD r1:CCTSGCST r2:XGDTSTXC r3:DTGTDSTD r4:DXDSDDGC r5:GXDGTXSD r6:XSCXSXDS
#202 Lv10 T20 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=961p(384c)+9o 499ms
  r0:CXDSSXSD r1:DCSCGCST r2:CXXSSTXC r3:XGDTDSTD r4:DTGSDDGC r5:DCDDTXSD r6:STCXSXDS
#203 Lv10 T21 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=938p(384c)+9o 476ms
  r0:GTTCDXSD r1:CDTSSCST r2:DXDSGTXC r3:CGDTDSTD r4:DTGSDDGC r5:DCDDTXSD r6:STCXSXDS
#204 Lv10 T22 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=892p(384c)+9o 505ms
  r0:GCGDXXSD r1:CTTGSCST r2:DDTTGTXC r3:CXDXDSTD r4:DGDCDDGC r5:CTGTTXSD r6:STCXSXDS
#205 Lv10 T23 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=884p(384c)+9o 502ms
  r0:GSTGXXSD r1:CCDDSCST r2:DDTGGTXC r3:CXDXDSTD r4:DGDCDDGC r5:CTGTTXSD r6:STCXSXDS
#206 Lv10 T24 [combat] reply={"m":6} -> move 6 | tok=904p(384c)+5o 482ms
  r0:GCSXDXSD r1:GSDGXCST r2:CCXDSTXC r3:CXTXDSTD r4:DGTCDDGC r5:CTGTTXSD r6:STCXSXDS
#207 Lv10 T25 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=940p(384c)+9o 521ms
  r0:GCXXDXSD r1:GSXXDCST r2:CCSGXTXC r3:CXSDSSTD r4:DGDXDDGC r5:CGXCDXSD r6:STCXSXDS
#208 Lv10 T26 [combat] reply={"m":7} -> move 7 | tok=999p(384c)+5o 463ms
  r0:GCSSGSSD r1:GSXXDXST r2:CCXXDCXC r3:CXSGXTTD r4:DGSXSSGC r5:CGXCDXSD r6:STCXSXDS
#209 Lv10 T27 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=841p(384c)+9o 513ms
  r0:GCXGGDSD r1:GSSCGSST r2:CCXDDXXC r3:CXXTDCTD r4:DGSSGTGC r5:CGXCDXSD r6:STCXSXDS
#210 Lv10 T28 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=825p(384c)+9o 518ms
  r0:DSTXTDSD r1:CCXCGSST r2:GSCDDXXC r3:CXXTDCTD r4:DGSSGTGC r5:CGSCDXSD r6:STCXSXDS
#211 Lv10 T29 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=849p(384c)+9o 594ms
  r0:TDDCTDSD r1:DTTXGSST r2:GDXDDXXC r3:CXXTDCTD r4:DGSSGTGC r5:CGSCDXSD r6:STCXSXDS
#212 Lv10 T30 [combat] reply={"m":3} -> move 3 | tok=995p(384c)+5o 450ms
  r0:TDXTCSGD r1:DTDCCDST r2:GGCGGXXC r3:CXGGDCTD r4:DGDTGTGC r5:CGDCDXSD r6:STCXSXDS
#213 Lv10 T31 [combat] reply={"m":3} -> move 3 | tok=864p(384c)+5o 535ms
  r0:TTSGSSGD r1:DCXTCDST r2:GTDCGXXC r3:CDCGDCTD r4:DTDTGTGC r5:CXDCDXSD r6:STCXSXDS
#214 Lv10 T32 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=820p(384c)+9o 485ms
  r0:TTDGSSGD r1:DCXTCDST r2:GTSCGXXC r3:CCDGDCTD r4:DTSTGTGC r5:CXXCDXSD r6:STCXSXDS
#215 Lv10 T33 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=925p(384c)+9o 505ms
  r0:TSDDXDTD r1:DTDGGXGT r2:GCXGCDXC r3:CTSTGXTD r4:DCDCDCTC r5:CTSTDXSD r6:STCCSXDS
#216 Lv10 T34 [combat] reply={"m":10} -> move 10 | tok=967p(384c)+5o 491ms
  r0:TSDDTTSD r1:DTDDXCTT r2:GCXGCCXC r3:CTSTGTTD r4:DCDCDXTC r5:CTSTDDSD r6:STCCSCDS
#217 Lv10 T35 [combat] reply={"m":0} -> move 0 | tok=972p(384c)+5o 493ms
  r0:TDXXGTSS r1:DTDDTTSD r2:GCXGXCTT r3:CTSTCCXC r4:DCDCGTTD r5:CTSTDXTC r6:STCCSCSS
#218 Lv10 T36 [combat] reply={"m":13} -> move 13 | tok=1006p(384c)+5o 507ms
  r0:TCTCGTSS r1:TTXXTTSD r2:GCXGXCTT r3:CTSTCCXC r4:DCDCGTTD r5:CTSTDXTC r6:STCCSCSS
#219 Lv10 T37 [combat] reply={"m":7} -> move 7 | tok=1031p(384c)+5o 555ms
  r0:DTXXTGCX r1:TXSXGTSS r2:GCSGTTSD r3:CTTXXCTT r4:DCSTCCXC r5:CTDCGTTD r6:STSTDXTC
#220 Lv10 T38 [combat] reply={"m":9} -> move 9 | tok=962p(384c)+5o 519ms
  r0:TCSGSGCX r1:DTCXTTSS r2:TDGXGTSD r3:GCTGTCTT r4:DXCTCCXC r5:CTDCGTTD r6:STSTDXTC
#221 Lv10 T39 [combat] reply={"m":9} -> move 9 | tok=944p(384c)+5o 487ms
  r0:TCDDSGDG r1:DTSGSCCX r2:TDCXTGSS r3:GCGXGTSD r4:DXTGTCXC r5:CTDTGTTD r6:STSTDXTC
#222 Lv10 T40 [combat] reply={"m":4} -> move 4 | tok=860p(384c)+5o 496ms
  r0:TCDSGTXG r1:DTSDSGDX r2:TDCGSCCS r3:GCGXTGSD r4:DXTXGTSC r5:CTDGGCXD r6:STSTDXTC
#223 Lv10 T41 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=856p(384c)+9o 495ms
  r0:TCXCSTXG r1:DTDSXGDX r2:TDSDDCCS r3:GCCXDTSD r4:DXTXSTSC r5:CTDGSCXD r6:STSTDXTC
#224 Lv10 T42 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=831p(384c)+9o 508ms
  r0:TSDDCTXG r1:DCXCSGDX r2:TTSSXCCS r3:GCCXDTSD r4:DXTXSTSC r5:CTDGSCXD r6:STSTDXTC
#225 Lv10 T43 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=880p(384c)+9o 508ms
  r0:TSDGCTCG r1:DCXXSGDX r2:TTSXSCXC r3:GCCDDTXD r4:DXTCSTDC r5:CTDGSCXD r6:STSTDXTC
#226 Lv10 T44 [combat] reply={"m":8} -> move 8 | tok=954p(384c)+5o 475ms
  r0:XGTSCTCG r1:TXDCSGDX r2:DTDSSCXC r3:TGXTDTXD r4:GCSTSTDC r5:CSGGSCXD r6:SCSTDXTC
#227 Lv10 T45 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=971p(384c)+9o 617ms
  r0:XXTSCTGG r1:TXDCSGSX r2:DTDSSCSC r3:TGXTDTCD r4:GXSTSTDC r5:STGGSCDD r6:SGSTDXTC
#228 Lv10 T46 [combat] reply={"m":0} -> move 0 | tok=1030p(384c)+5o 490ms
  r0:XDGDCTCS r1:TXTSSGCC r2:DXDCSCSX r3:TTDTDTGG r4:GGXSSTSX r5:SXSCSCSD r6:STSSDXTC
#229 Lv10 T46 [power_draft] reply={"p":-1} -> pick -1 | tok=765p(384c)+6o 506ms
#230 Lv11 T01 [combat] reply={"m":0} -> move 0 | tok=950p(384c)+5o 474ms
  r0:CTTGCCSS r1:TCCGTDCG r2:DXGDXDGX r3:GCSSDTSX r4:CSTSGSGD r5:GGXCTGXG r6:CSCTSXXC
#231 Lv11 T02 [combat] reply={"m":1} -> move 1 | tok=948p(384c)+5o 513ms
  r0:CSXGCCSS r1:CXTGTDCG r2:XXGDXDGX r3:GCSSDTSX r4:CSTSGSGD r5:GGXCTGXG r6:CSCTSXXC
#232 Lv11 T03 [combat] reply={"m":7} -> move 7 | tok=982p(384c)+5o 500ms
  r0:CTSGGCXS r1:CGTGTDSG r2:XGGDXDGX r3:GCSSDTSX r4:CSTSGSGD r5:GGXCTGXG r6:CSCTSXXC
#233 Lv11 T04 [combat] reply={"m":4} -> move 4 | tok=893p(384c)+5o 496ms
  r0:GSSDGCXS r1:XGXTTDSG r2:CCDGXDGX r3:CSTGDTSX r4:XGCDGSGD r5:GGXCTGXG r6:CSCTSXXC
#234 Lv11 T05 [combat] reply={"m":3} -> move 3 | tok=941p(384c)+5o 510ms
  r0:GSSTCCXS r1:XGCDGDSG r2:CCDTTDGX r3:CSSGXTSX r4:XGSGDSGD r5:GGXDGGXG r6:CSDXSXXC
#235 Lv11 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=952p(384c)+9o 491ms
  r0:GSSTXXTG r1:XGCDCCXS r2:CCDTGDSG r3:CSSGTDGX r4:XGSGXTSX r5:GGXDDSXD r6:CSDXSXXC
#236 Lv11 T07 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=983p(384c)+9o 497ms
  r0:GSSDDSCG r1:XGDTDTGS r2:CCDTGDSG r3:CSSGTDDX r4:XGSGXTTS r5:GGXDDSSD r6:CSDXSXGC
#237 Lv11 T08 [combat] reply={"m":1} -> move 1 | tok=913p(384c)+5o 638ms
  r0:GSTXXCCG r1:XGDXGSCS r2:CCSDGTGG r3:CSDTXDSX r4:XGDTXDDS r5:GGSGGTTD r6:CSSGTXGC
#238 Lv11 T09 [combat] reply={"m":7} -> move 7 | tok=939p(384c)+5o 435ms
  r0:GSGXXCCG r1:XGCXGSCS r2:CCGSGTGG r3:CSDTXDSX r4:XGTTXDDS r5:GGSGGTTD r6:CSSGTXGC
#239 Lv11 T10 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=938p(384c)+9o 509ms
  r0:STTCGSTX r1:GDSXXTTG r2:XXCGGCDS r3:CSGXGCCG r4:XGDSTSCX r5:GGSTXTGS r6:CSSGGDSC
#240 Lv11 T11 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=953p(384c)+9o 505ms
  r0:STTCSCGX r1:GDSCSSTG r2:XXCGXDCS r3:CSGXTCTG r4:XGDSTSTX r5:GGSTXTGS r6:CSSGGDSC
#241 Lv11 T12 [combat] reply={"m":0} -> move 0 | tok=941p(384c)+5o 490ms
  r0:GXCCSCGX r1:STTDSSTG r2:GDSGXDCS r3:CSGXTCTG r4:XGDSTSTX r5:GGSTXTGS r6:CSSGGDSC
#242 Lv11 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=892p(384c)+9o 605ms
  r0:GXTCDCTX r1:STTDCSGG r2:GDSGXDTS r3:CSGXTCGG r4:XGDSTSCX r5:GGSTXTGS r6:CSSGGDSC
#243 Lv11 T14 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=921p(384c)+9o 600ms
  r0:GXCXGTDX r1:STSDTCTX r2:GDSGCSTS r3:CSDGXCGG r4:XGTXTSCX r5:GGTDTTGS r6:CSSTXDSC
#244 Lv11 T15 [combat] reply={"m":6,"t":0} -> tmove 0 6 | tok=930p(384c)+9o 546ms
  r0:GXTXTGDX r1:STCXGTTX r2:GDSDTCTS r3:CSSGCSGG r4:XGDGXCCX r5:GGTXTSGS r6:CSSDXDSC
#245 Lv11 T16 [combat] reply={"m":4} -> move 4 | tok=965p(384c)+5o 424ms
  r0:GXCSSGDX r1:STTCGTTX r2:GDCXTCTS r3:CSSDCSGG r4:XGSGTCCX r5:GGDGGSGS r6:CSSDCDSC
#246 Lv11 T17 [combat] reply={"m":2} -> move 2 | tok=985p(384c)+5o 493ms
  r0:GXCSGDGX r1:STTCGGDX r2:GDCXSXTS r3:CSSDTCTG r4:XGSGSSGX r5:GGDGGSGS r6:CSSDCDSC
#247 Lv11 T18 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=995p(384c)+9o 623ms
  r0:GXGSGDGX r1:STCTGGDX r2:GDGXSXTS r3:CSDDTCTG r4:XGDGSSGX r5:GGCGGSGS r6:CSDDCDSC
#248 Lv11 T19 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=1005p(384c)+9o 495ms
  r0:GXGSGTXS r1:STSTGTDD r2:GGXXSDDX r3:CSGDTXTS r4:XGCGSCTG r5:GGCGGSGX r6:CSDDCDGC
#249 Lv11 T20 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=969p(384c)+9o 492ms
  r0:GDGSGTXS r1:SGSTGTDD r2:GGXXSDDX r3:CSSDTXTS r4:XXCGSCTG r5:GTCGGSGX r6:CSDDCDGC
#250 Lv11 T21 [combat] reply={"m":7} -> move 7 | tok=938p(384c)+5o 491ms
  r0:DTCGXSXS r1:STGSGTDD r2:GCSTGDDX r3:CSXXSXTS r4:XXSDTCTG r5:GTCGSSGX r6:CSCGGCGC
#251 Lv11 T22 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=914p(384c)+9o 505ms
  r0:DTDDSXCG r1:STCGXSXS r2:GCGSGTDX r3:CSSTGSTS r4:XXSDTCTG r5:GTCGSSGX r6:CSCGGCGC
#252 Lv11 T23 [combat] reply={"m":0} -> move 0 | tok=890p(384c)+5o 476ms
  r0:TSTDGDCG r1:STCSTSCS r2:GCGSDTDX r3:CSSTDSTS r4:XXSDTCTG r5:GTCGSSGX r6:CSCGGCGC
#253 Lv11 T24 [combat] reply={"m":15} -> move 15 | tok=1024p(384c)+5o 511ms
  r0:CGXDSDCG r1:SSCSTSCS r2:GCGSSTDX r3:CSSTGSTS r4:XXSTTCTG r5:GTCGSSGX r6:CSCGGCGC
#254 Lv11 T25 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=823p(384c)+9o 485ms
  r0:CGXDTDTG r1:SSCDXXSS r2:GCGSSDGX r3:CSSTGSCS r4:XXSTTCCT r5:GTCGSSDX r6:CSCGGCTC
#255 Lv11 T25 [bounty_draft] reply={"p":2} -> pick 2 | tok=720p(384c)+5o 529ms
#256 Lv12 T01 [combat] reply={"m":12} -> move 12 | tok=984p(384c)+5o 468ms
  r0:XDSGGXDT r1:TGTGTSGX r2:SCSTDTDS r3:SXSCTTCS r4:TCDTDSXX r5:CSXCGCXS r6:GTDGTGCS
#257 Lv12 T02 [combat] reply={"m":7,"t":0} -> tmove 0 7 | tok=965p(384c)+9o 521ms
  r0:XDSDCCDD r1:TGXTCTGT r2:SCTCGXDT r3:SXGTTSCD r4:TCCGDTXX r5:CSXCDSXS r6:GTDCTCCX
#258 Lv12 T03 [combat] reply={"m":0} -> move 0 | tok=942p(384c)+5o 474ms
  r0:XDSDCCDT r1:TGXTCTGT r2:SCTCGXDD r3:SXGTTSCT r4:TCCGDTXG r5:CSXCDSSX r6:GTDCTCCD
#259 Lv12 T04 [combat] reply={"m":4} -> move 4 | tok=939p(384c)+5o 488ms
  r0:XDSDTTDT r1:TGXGDTGT r2:SCCSXXDD r3:SXGTCSCT r4:TCCGCTXG r5:CSXCGSSX r6:GTDCTCCD
#260 Lv12 T05 [combat] reply={"m":0} -> move 0 | tok=1011p(384c)+5o 513ms
  r0:XCGCCTDT r1:TDGGTTGT r2:SGSGDXDD r3:SCXTXSCT r4:TXCDCTXG r5:CSXSGSSX r6:GTDTTCCD
#261 Lv12 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=847p(384c)+9o 478ms
  r0:XTXSXTDT r1:TGXDTTGT r2:SDCGDXDD r3:SGSGXSCT r4:TCSTCTXG r5:CCGDGSSX r6:GTDTTCCD
#262 Lv12 T07 [combat] reply={"m":4} -> move 4 | tok=913p(384c)+5o 520ms
  r0:XCSTGGDT r1:TTGDDTTG r2:SGTSXDTD r3:SSCGXSCT r4:TCSTCTXG r5:CCGDGSSX r6:GTDTTCCD
#263 Lv12 T08 [combat] reply={"m":5} -> move 5 | tok=1007p(384c)+5o 479ms
  r0:SCCXCTDT r1:XCSDGGTG r2:TTGSXTTD r3:STTGXSCT r4:SCSTCTXG r5:TTSDGSSX r6:CTDTTCCD
#264 Lv12 T09 [combat] reply={"m":0,"t":0} -> tmove 0 0 | tok=898p(384c)+9o 502ms
  r0:SCCXGXXG r1:XCSDCGTS r2:TTGSXTSG r3:STTGXSCD r4:SCSTCTXG r5:TTSDGSSX r6:CTDTTCCD
#265 Lv12 T10 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=893p(384c)+9o 499ms
  r0:DSDGCTSG r1:SXCDCGTS r2:XTSSXTSG r3:STGGXSCD r4:SCSTCTXG r5:TTSDGSSX r6:CTDTTCCD
#266 Lv12 T11 [combat] reply={"m":8} -> move 8 | tok=958p(384c)+5o 502ms
  r0:DSXGCDSG r1:SXSDCGGS r2:XTCSXGSG r3:STDGXSCD r4:SCCTCTXG r5:TTGDGSSX r6:CTDTTCCD
#267 Lv12 T12 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=967p(384c)+9o 515ms
  r0:DSTCCDSG r1:SCXGCGGS r2:XXSDXGSG r3:SDCSXSCD r4:SCDGTTXG r5:TSGDGSSX r6:CXDTTCCD
#268 Lv12 T13 [combat] reply={"m":2} -> move 2 | tok=917p(384c)+5o 483ms
  r0:SGSCCDSG r1:DXSGCGGS r2:DCTDXGSG r3:GSTSXSCD r4:DCSGTTXG r5:TSGDGSSX r6:CXDTTCCD
#269 Lv12 T14 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=893p(384c)+9o 498ms
  r0:TGSCCDGS r1:CXSGCGGT r2:DCTDXGTX r3:SSTSXSCD r4:GCSGTTXG r5:TSGDGSSX r6:CXDTTCCD
#270 Lv12 T15 [combat] reply={"m":2} -> move 2 | tok=932p(384c)+5o 471ms
  r0:XCCGCDGS r1:TGSCCGGT r2:CXSGXGTX r3:DCTDXSCD r4:GCTGTTXG r5:TSGDGSSX r6:CXDTTCCD
#271 Lv12 T16 [combat] reply={"m":0} -> move 0 | tok=903p(384c)+5o 510ms
  r0:XCTCSDGS r1:TGSGCGGT r2:CXSGXGTX r3:DCTDXSCD r4:GCTGTTXG r5:TSGDGSSX r6:CXDTTCCD
#272 Lv12 T17 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=864p(384c)+9o 506ms
  r0:XCTSTGGD r1:TGSGCGGT r2:CXSGXDTX r3:DCTDXSCD r4:GCTGTTXG r5:TSGDGSSX r6:CXDTTCCD
#273 Lv12 T18 [combat] reply={"m":5} -> move 5 | tok=928p(384c)+5o 499ms
  r0:TDXGTGGD r1:DTTSCGGT r2:DTSGXDTX r3:CDSGXSCD r4:DCTDTTXG r5:TSTDGSSX r6:CXDTTCCD
#274 Lv12 T19 [combat] reply={"m":5} -> move 5 | tok=865p(384c)+5o 487ms
  r0:DDXGTGGD r1:XTTSCGGT r2:XTSGXDTX r3:CCSGXSCD r4:TCTDTTXG r5:TSTDGSSX r6:CXDTTCCD
#275 Lv12 T20 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=901p(384c)+9o 438ms
  r0:DDXDTCTD r1:XTSTTGGT r2:XTDGXDTX r3:CCGSTSCD r4:TCTSTTXG r5:TSSGGSSX r6:CXSGTCCD
#276 Lv12 T21 [combat] reply={"m":0} -> move 0 | tok=871p(384c)+5o 462ms
  r0:DDXCXSSD r1:XTXDDCGT r2:XTSTCGTX r3:CCXGXDCD r4:TCSSTSXG r5:TSDGGSSX r6:CXGGTCCD
#277 Lv12 T22 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=910p(384c)+9o 510ms
  r0:TXDDXSSD r1:XSSTDCGT r2:XTXXCGTX r3:CTGCXDCD r4:TCSCTSXG r5:TCDDGSSX r6:CXGTTCCD
#278 Lv12 T23 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=868p(384c)+9o 498ms
  r0:GTGCXSSD r1:CSDDXCGT r2:GTSTDGTX r3:CTGCCDCD r4:TCSCTSXG r5:TCDDGSSX r6:CXGTTCCD
#279 Lv12 T24 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=842p(384c)+9o 489ms
  r0:TDSDTGDD r1:XSDCXCGT r2:CXGTXGTX r3:GTSCCDCD r4:CSSCTSXG r5:GTDDGSSX r6:CXGTTCCD
#280 Lv12 T25 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=804p(384c)+9o 503ms
  r0:TSDGTGDD r1:XDDCXCGT r2:CXGGXGTX r3:GTSDCDCD r4:CSSTTSXG r5:GTDDGSSX r6:CXGTTCCD
#281 Lv12 T25 [bounty_draft] reply={"p":1} -> pick 1 | tok=730p(384c)+5o 539ms
#282 Lv13 T01 [combat] reply={"m":7} -> move 7 | tok=1000p(384c)+5o 546ms
  r0:CXCXTCST r1:XSTDGSXT r2:SCCDDSDS r3:GSXGGCST r4:SCGCTSDC r5:GTDSDTGX r6:XDCDGCCS
#283 Lv13 T02 [combat] reply={"m":1} -> move 1 | tok=1006p(384c)+5o 499ms
  r0:CXCXTSST r1:XSTDGDXT r2:SCCDDSDS r3:GSXGGTCT r4:SCGCTCDC r5:GTDSDTGX r6:XDCDGCCS
#284 Lv13 T03 [combat] reply={"m":8} -> move 8 | tok=1018p(384c)+5o 506ms
  r0:CXCDSCDT r1:XSTXTSST r2:SCCDGSXS r3:GSXGGTCT r4:SCGCTCDC r5:GTDSDTGX r6:XDCDGCCS
#285 Lv13 T04 [combat] reply={"m":1} -> move 1 | tok=923p(384c)+5o 478ms
  r0:CXCDSSTT r1:XSTXTDCT r2:SCCDGCDD r3:GSXGGSXS r4:SCGCTTDG r5:GTDSDTGX r6:XDCDGCCS
#286 Lv13 T05 [combat] reply={"m":1} -> move 1 | tok=909p(384c)+5o 507ms
  r0:XTCXCSTT r1:XTDDSDCT r2:CSTXTCDD r3:GXCDGSXS r4:SCXGGTDG r5:GTGCTTGX r6:XDCSGCCS
#287 Lv13 T06 [combat] reply={"m":4} -> move 4 | tok=961p(384c)+5o 508ms
  r0:XTCXCCSS r1:XTDDSSTC r2:CSTXTCCS r3:GXCDGSXS r4:SCXGGTDG r5:GTGCTTGX r6:XDCSGCCS
#288 Lv13 T07 [combat] reply={"m":1} -> move 1 | tok=972p(384c)+5o 693ms
  r0:XTCDDSSC r1:XTDDSGTC r2:CSTXTCTT r3:GXCDGXXT r4:SCXGGTDG r5:GTGCTTGX r6:XDCSGCCS
#289 Lv13 T08 [combat] reply={"m":0} -> move 0 | tok=935p(384c)+5o 490ms
  r0:XTXCTGXC r1:XTCDCGXC r2:CSTXTCTT r3:GXCDGXXT r4:SCXGGTDG r5:GTGCTTGX r6:XDCSGCCS
#290 Lv13 T09 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=956p(384c)+9o 489ms
  r0:XTCCDGXC r1:XTXDTGXC r2:CSXTTCTT r3:GXCDGXXT r4:SCXGGTDG r5:GTGCTTGX r6:XDCSGCCS
#291 Lv13 T10 [combat] reply={"m":3} -> move 3 | tok=1028p(384c)+5o 489ms
  r0:XTGCDGXC r1:XTXDTGXC r2:CSXTTCTT r3:GCGDGXXT r4:SCCGGTDG r5:GTGCTTGX r6:XDCSGCCS
#292 Lv13 T11 [combat] reply={"m":9} -> move 9 | tok=1023p(384c)+5o 723ms
  r0:XTGSTTCC r1:XTXCDDGC r2:CSXDTCDT r3:GCGTTCXT r4:SCCDGGDG r5:GTGCTCGX r6:XDCSGCCS
#293 Lv13 T12 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=905p(384c)+9o 505ms
  r0:XTGDGXDT r1:XTXDSGCC r2:CSXCTDGC r3:GCGTXDDT r4:SCCDTCXT r5:GTGCDSDX r6:XDCSGTCS
#294 Lv13 T13 [combat] reply={"m":6} -> move 6 | tok=1036p(384c)+5o 470ms
  r0:XDTCDTGT r1:XTXDSTDC r2:CSXDDSCC r3:GCDCTDDT r4:SCCDSCXT r5:GTGCDSDX r6:XDCSGTCS
#295 Lv13 T14 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=985p(384c)+9o 508ms
  r0:XDSCDTGT r1:XDTSSTDC r2:CTXTDSCC r3:GSXCTDDT r4:SCCXSCXT r5:GTGCDSDX r6:XDCSGTCS
#296 Lv13 T15 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=930p(384c)+9o 495ms
  r0:GTXXDTGT r1:XDSCSTDC r2:XDTSDSCC r3:CTGCTDDT r4:GCTSSCXT r5:GTGTDSDX r6:XDCSGTCS
#297 Lv13 T16 [combat] reply={"m":0,"t":0} -> tmove 0 0 | tok=902p(384c)+9o 494ms
  r0:GTSCTXST r1:XDDXSDSC r2:XDSXSTGC r3:CGGCDTCT r4:GCXCTCXT r5:GTGTDSDX r6:XDCSGTCS
#298 Lv13 T17 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=827p(384c)+9o 512ms
  r0:GTSCTXTS r1:TDDXSXSD r2:SDSXSDSC r3:SCGCDTGG r4:CCXCTCXT r5:DTGTDSDX r6:GDCSGTCS
#299 Lv13 T18 [combat] reply={"m":5} -> move 5 | tok=974p(384c)+5o 488ms
  r0:TTGTGXTS r1:GGCGTXSD r2:TTGTSDSC r3:SDSCDTGG r4:SCGCTCXT r5:DTGTDSDX r6:GDCSGTCS
#300 Lv13 T19 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=880p(384c)+9o 511ms
  r0:DGTTGXTS r1:TXCCTXSD r2:CTSTSDSC r3:CDSCDTGG r4:TCGCTCXT r5:DTGTDSDX r6:GDCSGTCS
#301 Lv13 T20 [combat] reply={"m":2} -> move 2 | tok=852p(384c)+5o 570ms
  r0:DGTDGXTS r1:TXCXTXSD r2:CTSXSDSC r3:CDSGDTGG r4:TCGCTCXT r5:DTGXDSDX r6:GDCSGTCS
#302 Lv13 T21 [combat] reply={"m":1} -> move 1 | tok=918p(384c)+5o 487ms
  r0:DTDDGXTS r1:TGTCTXSD r2:GTSXSDSC r3:DDSGDTGG r4:TTGCTCXT r5:DTGXDSDX r6:GDCSGTCS
#303 Lv13 T22 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=828p(384c)+9o 505ms
  r0:XTDDGXCT r1:DGDCTXXD r2:GTSXSDGC r3:DDSGDTGG r4:TTGCTCXT r5:DTGXDSDX r6:GDCSGTCS
#304 Lv13 T23 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=860p(384c)+9o 526ms
  r0:XTCDGXCT r1:XGDCTXXD r2:GTSXSDGC r3:DTSGDTGG r4:TGGCTCXT r5:DDGXDSDX r6:GDCSGTCS
#305 Lv13 T24 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=852p(384c)+9o 466ms
  r0:XXCDGXCT r1:XCDCTXXD r2:SCSXSDGC r3:DDSGDTGG r4:TTGCTCXT r5:DCGXDSDX r6:GXCSGTCS
#306 Lv13 T25 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=829p(384c)+9o 579ms
  r0:GTDDGXCT r1:XTXCTXXD r2:XCDXSDGC r3:DDSGDTGG r4:TTGCTCXT r5:DCGXDSDX r6:GXCSGTCS
#307 Lv13 T26 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=803p(384c)+9o 1412ms
  r0:GSCGGXCT r1:GSTDTXXD r2:TTDCSDGC r3:XCSGDTGG r4:TTGCTCXT r5:DCGXDSDX r6:GXCSGTCS
#308 Lv13 T27 [combat] reply={"m":4} -> move 4 | tok=871p(384c)+5o 530ms
  r0:XXSGGXCT r1:GSCDTXXD r2:GCDCSDGC r3:XTCGDTGG r4:TTGCTCXT r5:DCGXDSDX r6:GXCSGTCS
#309 Lv13 T28 [combat] reply={"m":1} -> move 1 | tok=867p(384c)+5o 443ms
  r0:SCSSGXCT r1:GSCTTXXD r2:GCGTSDGC r3:XTSXGTGG r4:TTCSTCXT r5:DCDXDSDX r6:GXCSGTCS
#310 Lv13 T29 [combat] reply={"m":2} -> move 2 | tok=836p(384c)+5o 511ms
  r0:TGXSGXCT r1:GCCTTXXD r2:GCGTSDGC r3:XTSXGTGG r4:TTCSTCXT r5:DCDXDSDX r6:GXCSGTCS
#311 Lv13 T30 [combat] reply={"m":3} -> move 3 | tok=866p(384c)+5o 514ms
  r0:GXGCGXCT r1:SDTSTXXD r2:GSDTSDGC r3:TXGTGTGG r4:TTCSTCXT r5:DDGXDSDX r6:GXSSGTCS
#312 Lv13 T31 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=801p(384c)+9o 480ms
  r0:GXGCXGSD r1:SDTSDSDT r2:GSDSTXTD r3:TXGTTDGG r4:TTCSGCXT r5:DDGXDSDX r6:GXSSGTCS
#313 Lv13 T32 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=867p(384c)+9o 497ms
  r0:GXGGXGSC r1:SDTTDSTC r2:GSDGTXTS r3:TXGCTDGG r4:TTCTGCXT r5:DDGXDSDX r6:GXSSGTCS
#314 Lv13 T33 [combat] reply={"m":3} -> move 3 | tok=891p(384c)+5o 517ms
  r0:GSGTSGSC r1:SXGGCSTC r2:GSTGTXTS r3:TXGCXDGG r4:TTCTGCXT r5:DDGXDSDX r6:GXSSGTCS
#315 Lv13 T34 [combat] reply={"t":2,"m":3} -> tmove 2 3 | tok=859p(384c)+9o 484ms
  r0:GSXXTGSC r1:SXGTSSTC r2:GSGGCXTS r3:TXDCXDGG r4:TTCTGCXT r5:DDGXDSDX r6:GXSSGTCS
#316 Lv13 T34 [bounty_draft] reply={"p":0} -> pick 0 | tok=730p(384c)+5o 476ms
#317 Lv14 T01 [combat] reply={"t":2,"m":11} -> tmove 2 11 | tok=1034p(384c)+9o 511ms
  r0:DSDXTGTX r1:GDXTDDTT r2:GCSDCCSC r3:XGXSGCSS r4:XGTGSSGX r5:DTDTXXCX r6:STDCSSTS
#318 Lv14 T02 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=1130p(384c)+9o 499ms
  r0:DCXDXCXX r1:GTDXXDTT r2:GCXXDGTC r3:XSSTTCSS r4:XDXSCCSX r5:DCDTSSGC r6:SGDCSSTS
#319 Lv14 T03 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=977p(384c)+9o 527ms
  r0:DCDSCSCD r1:GTDCXDTT r2:GCXXDGTC r3:XSSTTCSS r4:XDXSCCSX r5:DCDTSSGC r6:SGDCSSTS
#320 Lv14 T04 [combat] reply={"t":2,"m":6} -> tmove 2 6 | tok=963p(384c)+9o 461ms
  r0:DDGXTGGD r1:GCTDXGDT r2:GTGCDTCC r3:XSSDDXTS r4:XDXTTDTX r5:DCDSDGSC r6:SGDTTCGT
#321 Lv14 T05 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=938p(384c)+9o 464ms
  r0:DDGTTXTD r1:GCTXDCGT r2:GTGDSSDC r3:XSSCCTCS r4:XDXDCXTX r5:DCDSXGSC r6:SGDTTCGT
#322 Lv14 T06 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=933p(384c)+9o 443ms
  r0:DCDDTGTD r1:GDTSDXGT r2:GCGTSCDC r3:XTGXGSTS r4:XDXDCXTX r5:DCDSXGSC r6:SGDTTCGT
#323 Lv14 T07 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=919p(384c)+9o 496ms
  r0:TTDDTGTD r1:GCTSDXGT r2:GCGTSCDC r3:XTGXGSTS r4:XDXDCXTX r5:DCDSXGSC r6:SGDTTCGT
#324 Lv14 T08 [combat] reply={"t":2,"m":4} -> tmove 2 4 | tok=924p(384c)+9o 549ms
  r0:DSDDTGTD r1:GCXSDXGT r2:GCCTSCDC r3:XTTXGSTS r4:XDDXCXTX r5:DCGSXGSC r6:SGGTTCGT
#325 Lv14 T09 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=917p(384c)+9o 546ms
  r0:DCSSXXTD r1:GSSXCGGT r2:GCXDTXDC r3:XCCSSCTS r4:XDDXGSTX r5:DCGSCGSC r6:SGGTTCGT
#326 Lv14 T10 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=918p(384c)+9o 594ms
  r0:XXSDSSTD r1:DXCTCGGT r2:GSSDTXDC r3:GSCSSCTS r4:XDDXGSTX r5:DCGSCGSC r6:SGGTTCGT
#327 Lv14 T11 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=891p(384c)+9o 491ms
  r0:XCTDTSTD r1:DXSDSGGT r2:GXCTCXDC r3:GSCDTCTS r4:XDDXGSTX r5:DCGSCGSC r6:SGGTTCGT
#328 Lv14 T12 [combat] reply={"m":5} -> move 5 | tok=954p(384c)+5o 486ms
  r0:CDDCTSTD r1:DCTDDGGT r2:GCCTCXDC r3:GSCDTCTS r4:XDDXGSTX r5:DCGSCGSC r6:SGGTTCGT
#329 Lv14 T13 [combat] reply={"m":1} -> move 1 | tok=940p(384c)+5o 508ms
  r0:XGDTCSTD r1:CCDCSGGT r2:GCTDSXDC r3:GSCDDCTS r4:XDDXGSTX r5:DCGSCGSC r6:SGGTTCGT
#330 Lv14 T14 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=879p(384c)+9o 923ms
  r0:XSTCCSTD r1:XXDSSGGT r2:SCTGSXDC r3:DSCTDCTS r4:XDDXGSTX r5:DCGSCGSC r6:SGGTTCGT
#331 Lv14 T15 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=883p(384c)+9o 488ms
  r0:SDDGXSTD r1:TSTSSGGT r2:XXDGSXDC r3:SCTTDCTS r4:SSCXGSTX r5:DCGSCGSC r6:SGGTTCGT
#332 Lv14 T16 [combat] reply={"m":4} -> move 4 | tok=905p(384c)+5o 480ms
  r0:DGTGXSTD r1:SGDSSGGT r2:TXTGSXDC r3:XDDTDCTS r4:SGTXGSTX r5:DDGSCGSC r6:SGGTTCGT
#333 Lv14 T17 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=843p(384c)+9o 506ms
  r0:DGXCTSTD r1:SSCCXGGT r2:TDXGSXDC r3:XXTGDCTS r4:SGSTGSTX r5:DCXSCGSC r6:SXDTTCGT
#334 Lv14 T18 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=880p(384c)+9o 488ms
  r0:TGDSTSTD r1:DGXDXGGT r2:SSCCSXDC r3:TDTTDCTS r4:SGSTTSTX r5:DCXSCGSC r6:SXDTTCGT
#335 Lv14 T19 [combat] reply={"m":3} -> move 3 | tok=894p(384c)+5o 493ms
  r0:TXSSTSTD r1:TTGSXGGT r2:DGDDSXDC r3:SSXCDCTS r4:DSCTTSTX r5:DCXSCGSC r6:SXDTTCGT
#336 Lv14 T20 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=933p(384c)+9o 538ms
  r0:TXSSTSTD r1:TTGDTSGT r2:DGDSXGDC r3:SSXTDXTS r4:DSCCDCSX r5:DCXSCGSC r6:SXDTTCGT
#337 Lv14 T21 [combat] reply={"m":1} -> move 1 | tok=919p(384c)+5o 472ms
  r0:TXGCSDTD r1:TTSSTSGT r2:DGGDTSDC r3:SSDSXGTS r4:DSXTDXSX r5:DCXSDGSC r6:SXDTTCGT
#338 Lv14 T22 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=980p(384c)+9o 593ms
  r0:TXSSXGTD r1:TTGCDDGT r2:DGGDDSDC r3:SSDSXGTS r4:DSXTDXSX r5:DCXSDGSC r6:SXDTTCGT
#339 Lv14 T23 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=936p(384c)+9o 481ms
  r0:TXSCSXTD r1:TTGSXGTT r2:DGGCDSGC r3:SSDSXGTS r4:DSXTDXSX r5:DCXSDGSC r6:SXDTTCGT
#340 Lv14 T24 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=976p(384c)+9o 410ms
  r0:CTGSSXTD r1:SXXCXGTT r2:XTGSDSGC r3:TGGCXGTS r4:DSSTDXSX r5:SCDSDGSC r6:SDDTTCGT
#341 Lv14 T25 [combat] reply={"m":5,"t":0} -> tmove 0 5 | tok=928p(384c)+9o 514ms
  r0:DTGSSXTD r1:SXSCXGTT r2:CTGSDSGC r3:CGXCXGTS r4:SDSTDXSX r5:XCDSDGSC r6:TDDTTCGT
#342 Lv14 T26 [combat] reply={"m":1} -> move 1 | tok=910p(384c)+5o 455ms
  r0:DTGSSDGD r1:SXSCXGTT r2:CTGSDSSC r3:CGXCXGTT r4:SDSTDXTX r5:XCDSDGGC r6:TDDTTCGT
#343 Lv14 T27 [combat] reply={"m":1} -> move 1 | tok=958p(384c)+5o 572ms
  r0:DTGDSDGD r1:SXCTXGCT r2:CTGTDSGC r3:CGXCXGGT r4:SDSTDXSX r5:XCDSDGGC r6:TDDTTCGT
#344 Lv14 T28 [combat] reply={"m":0} -> move 0 | tok=886p(384c)+5o 534ms
  r0:DTGDSDTD r1:SXCTXCGT r2:CTGTDSCC r3:CGXCXGDT r4:SDSTDXSX r5:XCDSDGGC r6:TDDTTCGT
#345 Lv14 T29 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=940p(384c)+9o 488ms
  r0:DTGDSGCS r1:SXCTXDDG r2:CTGTDSGD r3:CGXCXGDG r4:SDSTDXSX r5:XCDSDGGC r6:TDDTTCGT
#346 Lv14 T30 [combat] reply={"m":3} -> move 3 | tok=910p(384c)+5o 517ms
  r0:DTGGSGXT r1:SXCCXDTX r2:CTGCDSTD r3:CGXDXGDC r4:SDSCDXTX r5:XCDSDGGC r6:TDDTTCGT
#347 Lv14 T31 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=893p(384c)+9o 499ms
  r0:DTGGTGXT r1:SXCCDDTX r2:CTGCSSTD r3:CGXXTGDC r4:SDSCSXTX r5:XCDSXGGC r6:TDDTTCGT
#348 Lv14 T32 [combat] reply={"m":7} -> move 7 | tok=1002p(384c)+5o 494ms
  r0:DTGDGTXT r1:SXCCTGTX r2:CTGCDDTD r3:CGXGSSDC r4:SDSGTGTX r5:XCDSSGGC r6:TDDTTCGT
#349 Lv14 T33 [combat] reply={"m":0} -> move 0 | tok=930p(384c)+5o 517ms
  r0:DTGDXXTS r1:SXCCGTST r2:CTGCTGCX r3:CGXGSSDC r4:SDSGTGXX r5:XCDSSGGC r6:TDDTTCGT
#350 Lv14 T34 [combat] reply={"m":0} -> move 0 | tok=954p(384c)+5o 1549ms
  r0:DTDTGXCG r1:SXGDXXSS r2:CTCCGGCX r3:CGGCTSDC r4:SDXGSGXX r5:XCDGTGGC r6:TDDTTCGT
#351 Lv14 T35 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=884p(384c)+9o 500ms
  r0:DDGTGDGG r1:STDCSTCS r2:TXGTDXSX r3:CGGDSGCC r4:SDXCGSDX r5:XCDGXGXC r6:TDDTSCGT
#352 Lv14 T36 [combat] reply={"m":1} -> move 1 | tok=937p(384c)+5o 498ms
  r0:DXSTGDGG r1:STTCSTCS r2:TXDTDXSX r3:CGXDSGCC r4:SXSCGSDX r5:XCDGXGXC r6:TDCTSCGT
#353 Lv14 T37 [combat] reply={"m":3} -> move 3 | tok=893p(384c)+5o 515ms
  r0:DDSTDCXS r1:SSTCSTCS r2:TDDTDXSX r3:CXGDSGCC r4:STSCGSDX r5:XCDGXGXC r6:TDCTSCGT
#354 Lv14 T38 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=885p(384c)+9o 491ms
  r0:DTCTXCXS r1:SDSTDTCS r2:TSTCSXSX r3:CXGTSGCC r4:STSCGSDX r5:XCDGXGXC r6:TDCTSCGT
#355 Lv14 T39 [combat] reply={"m":4} -> move 4 | tok=881p(384c)+5o 478ms
  r0:DTCTXCXS r1:SDSGDTCS r2:TSCDSXSX r3:CXGSSGCC r4:STSCGSDX r5:XCDGXGXC r6:TDCTSCGT
#356 Lv14 T40 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=807p(384c)+9o 514ms
  r0:DTCTDGXS r1:SDSGTXXT r2:TSCDGCCS r3:CXGSTDCT r4:STSCXTSS r5:XCDGDTDC r6:TDCTSCGT
#357 Lv14 T41 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=797p(384c)+9o 510ms
  r0:CSXTDGXS r1:DTCGTCXT r2:TDCDGTCS r3:CXGSDGCT r4:STSCXXSS r5:XCDGDCDC r6:TDCTSCGT
#358 Lv14 T42 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=842p(384c)+9o 476ms
  r0:CSXTDGTS r1:DTCGDGCT r2:TDCDTXGS r3:CXGSGTST r4:STSCDGSS r5:XCDGDCDC r6:TDCTSCGT
#359 Lv14 T42 [bounty_draft] reply={"p":2} -> pick 2 | tok=722p(384c)+5o 531ms
#360 Lv15 T01 [combat] reply={"m":8} -> move 8 | tok=1017p(384c)+5o 555ms
  r0:TCCGXCXX r1:CGXTCDCX r2:DDGGXXCS r3:XTTDGDST r4:TTSCGGSD r5:XGDSTCCD r6:XXCCSXTX
#361 Lv15 T02 [combat] reply={"m":3} -> move 3 | tok=981p(384c)+5o 427ms
  r0:XXDGCGSD r1:TCCTCDCX r2:CGXGXXCS r3:GDGDGDST r4:TTSCGGSD r5:CGDSTCCD r6:DXCCSXTX
#362 Lv15 T03 [combat] reply={"m":1} -> move 1 | tok=943p(384c)+5o 491ms
  r0:XXCGXCSD r1:TXDTGGCX r2:CGGTCDCS r3:GDGDGDST r4:TTSCGGSD r5:CGDSTCCD r6:DXCCSXTX
#363 Lv15 T04 [combat] reply={"m":5} -> move 5 | tok=960p(384c)+5o 480ms
  r0:XXCGXSSD r1:TXDTGGCX r2:CGGTCDGS r3:GDGDGDXT r4:TTSCGGDD r5:CGDSTCCD r6:DXCCSXTX
#364 Lv15 T05 [combat] reply={"m":2} -> move 2 | tok=907p(384c)+5o 501ms
  r0:XXCGCSCS r1:TXDTTXCD r2:CGGTDSSX r3:GDGDSDGS r4:TTSCXGXT r5:CGDSTCCD r6:DXCCSXTX
#365 Lv15 T06 [combat] reply={"m":6} -> move 6 | tok=1070p(384c)+5o 508ms
  r0:XXCSCSGS r1:TXDGSCTD r2:CGGTSSCX r3:GDGTCSCS r4:TTSCTGGT r5:CGDSTCCD r6:DXCCSXTX
#366 Lv15 T07 [combat] reply={"m":6} -> move 6 | tok=1018p(384c)+5o 497ms
  r0:XXCSCSGS r1:TXDGCCTD r2:CGGTSGCX r3:GDGTCSCS r4:TTSCTGGT r5:CGDSTCCD r6:DXCCSXTX
#367 Lv15 T08 [combat] reply={"m":6} -> move 6 | tok=1021p(384c)+5o 463ms
  r0:XXCSCSTS r1:TXDGSTTD r2:CGGTCGSX r3:GDGTSSGS r4:TTSCTGGT r5:CGDSTCCD r6:DXCCSXTX
#368 Lv15 T09 [combat] reply={"m":6} -> move 6 | tok=990p(384c)+5o 511ms
  r0:XXCSCSCX r1:TXDGCSTS r2:CGGTSTTD r3:GDGTCGGX r4:TTSCTGGT r5:CGDSTCCD r6:DXCCSXTX
#369 Lv15 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=899p(384c)+9o 483ms
  r0:XXDSGSCX r1:TXCDXSTS r2:CGGTDTTD r3:GDCTSGGX r4:TTSCTGGT r5:CGDSTCCD r6:DXCCSXTX
#370 Lv15 T11 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=915p(384c)+9o 517ms
  r0:XXSDSCGX r1:TXCTGSCS r2:CGGSXSTD r3:GDCTSGGX r4:TTSCTGGT r5:CGDSTCCD r6:DXCCSXTX
#371 Lv15 T12 [combat] reply={"m":1} -> move 1 | tok=981p(384c)+5o 477ms
  r0:SDXSXSGX r1:TGSCGCCS r2:CDCXSSTD r3:GDCCXGGX r4:TTSGCGGT r5:CGDSTCCD r6:DXCCSXTX
#372 Lv15 T13 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=945p(384c)+9o 512ms
  r0:SDXCGSGX r1:TGTSXCCS r2:CDTSGSTD r3:GDGCSGGX r4:TTSGCGGT r5:CGDSTCCD r6:DXCCSXTX
#373 Lv15 T14 [combat] reply={"m":5} -> move 5 | tok=978p(384c)+5o 492ms
  r0:STXCSTDX r1:TGTCTSGS r2:CDTSGSCD r3:GDGCXCTX r4:TTSGCGGT r5:CGDSTCCD r6:DXCCSXTX
#374 Lv15 T15 [combat] reply={"m":6} -> move 6 | tok=956p(384c)+5o 586ms
  r0:STXCXTSX r1:TGTCSDGX r2:CDTSTDDS r3:GDGCGCGD r4:TTSCXTSX r5:CGDSTSCD r6:DXCCSXTX
#375 Lv15 T16 [combat] reply={"m":9} -> move 9 | tok=1009p(384c)+5o 535ms
  r0:STXTDSSX r1:TGTSXTGX r2:CDTDSDDS r3:GDGGTDGD r4:TTSCGCSX r5:CGDTXTCD r6:DXCSTXTX
#376 Lv15 T17 [combat] reply={"m":1} -> move 1 | tok=942p(384c)+5o 467ms
  r0:CXXDGTSX r1:SGXCDXSX r2:CDTSDSGS r3:GDGDXTDD r4:TTSGSDGX r5:CGDCTDSD r6:DXCSGCCT
#377 Lv15 T18 [combat] reply={"m":1} -> move 1 | tok=926p(384c)+5o 485ms
  r0:CXXDGTST r1:SGXCDTSS r2:CDTSDXGC r3:GDGDXTDT r4:TTSGSDGD r5:CGDCTDSD r6:DXCSGCCT
#378 Lv15 T19 [combat] reply={"m":4} -> move 4 | tok=942p(384c)+5o 504ms
  r0:CXXDGCTS r1:SGXCDCST r2:CDTSDGSS r3:GDGDXSGC r4:TTSGSXGT r5:CGDCTDSD r6:DXCSGCCT
#379 Lv15 T20 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=887p(384c)+9o 505ms
  r0:CXXGXGTT r1:SGXCSCTS r2:CDTSTCST r3:GDGDXGGC r4:TTSGSXGT r5:CGDCTDSD r6:DXCSGCCT
#380 Lv15 T21 [combat] reply={"m":1} -> move 1 | tok=885p(384c)+5o 490ms
  r0:CSDGXCTT r1:SGXDGGTS r2:CDTSTCST r3:GDGDXGGC r4:TTSGSXGT r5:CGDCTDSD r6:DXCSGCCT
#381 Lv15 T22 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=853p(384c)+9o 408ms
  r0:CSDSDTTG r1:SGXDXCSS r2:CDTSTCSC r3:GDGDXGGC r4:TTSGSXGT r5:CGDCTDSD r6:DXCSGCCT
#382 Lv15 T23 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=851p(384c)+9o 493ms
  r0:CSDDSTTG r1:SGGSCCSS r2:CDTSTCSC r3:GDGDXGGC r4:TTSGSXGT r5:CGDCTDSD r6:DXCSGCCT
#383 Lv15 T24 [combat] reply={"m":1} -> move 1 | tok=899p(384c)+5o 602ms
  r0:CSXCGTTG r1:SGDSDCSS r2:CDGXCCSC r3:GDGDXGGC r4:TTSGSXGT r5:CGDCTDSD r6:DXCSGCCT
#384 Lv15 T25 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=875p(384c)+9o 502ms
  r0:CXDCGSTG r1:SDTSGTTS r2:CXCXDCSS r3:GSXDXGGC r4:TTSGSXGT r5:CGDCTDSD r6:DXCSGCCT
#385 Lv15 T26 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=851p(384c)+9o 575ms
  r0:CCDXXGTG r1:SXDCGTTS r2:CDTSDCSS r3:GSCDXGGC r4:TTSGSXGT r5:CGDCTDSD r6:DXCSGCCT
#386 Lv15 T27 [combat] reply={"m":0} -> move 0 | tok=853p(384c)+5o 496ms
  r0:GCCDXGTG r1:SXGCGTTS r2:CTGSDCSS r3:GSCDXGGC r4:TTSGSXGT r5:CGDCTDSD r6:DXCSGCCT
#387 Lv15 T28 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=957p(384c)+9o 433ms
  r0:GGTSXGTG r1:SSGTGTTS r2:CTGGSCSS r3:GSCXXGGC r4:TTSGSXGT r5:CGDCTDSD r6:DXCSGCCT
#388 Lv15 T29 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=950p(384c)+9o 572ms
  r0:GTCDCDTG r1:SSXSXGTS r2:CTSTGTSS r3:GSCGSCGC r4:TTSGSGGT r5:CGDCTDSD r6:DXCSGCCT
#389 Lv15 T30 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=939p(384c)+9o 498ms
  r0:DSTCCDTG r1:GTCDXGTS r2:CTXTGTSS r3:GSCGSCGC r4:TTSGSGGT r5:CGDCTDSD r6:DXCSGCCT
#390 Lv15 T31 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=944p(384c)+9o 551ms
  r0:DGCXXDTG r1:GSXCXGTS r2:CTXDGTSS r3:GSCGSCGC r4:TTSGSGGT r5:CGDCTDSD r6:DXCSGCCT
#391 Lv15 T32 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=966p(384c)+9o 563ms
  r0:DGCCDCDG r1:GSDGTDSS r2:CTCCXGCS r3:GSXDXTSC r4:TTCGGCGT r5:CGDCTDSD r6:DXCSGCCT
#392 Lv15 T33 [combat] reply={"m":0} -> move 0 | tok=1051p(384c)+5o 475ms
  r0:DGSDGDDG r1:GSDGDDSS r2:CTCCDGCS r3:GSXDTTSC r4:TTCGGCGT r5:CGDCTDSD r6:DXCSGCCT
#393 Lv15 T34 [combat] reply={"m":4} -> move 4 | tok=1006p(384c)+5o 500ms
  r0:DGSGXSDG r1:GSDGDDSS r2:CTCCGGCS r3:GSXDTTSC r4:TTCGGCGT r5:CGDCTDSD r6:DXCSGCCT
#394 Lv15 T35 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=972p(384c)+9o 505ms
  r0:DGTCXDSX r1:GGSXXGDG r2:TSDSDDCS r3:GSXDTTSC r4:TTCGGCGT r5:CGDCTDSD r6:DXCSGCCT
#395 Lv15 T36 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=918p(384c)+9o 542ms
  r0:DGXSGTSX r1:GGTCXDDG r2:TSSXXGCS r3:GSXSTTSC r4:TTCGGCGT r5:CGDCTDSD r6:DXCSGCCT
#396 Lv15 T37 [combat] reply={"m":1} -> move 1 | tok=887p(384c)+5o 544ms
  r0:GXCGDCXX r1:DGDCSTSG r2:TSXSGDCS r3:GSDCXGSS r4:TTXSTTDT r5:CGTDTDSD r6:DXSSGCCT
#397 Lv15 T38 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=874p(384c)+9o 518ms
  r0:GXCGDTSC r1:DGDCSCGX r2:TSXSGTCG r3:GSDCXDSC r4:TTXSTGXS r5:CGTDTTST r6:DXSSGCCT
#398 Lv15 T39 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=843p(384c)+9o 726ms
  r0:CSXCXTSC r1:GXCGDSGX r2:DGDSGTCG r3:TSXCXDSC r4:GSDSTGXS r5:CGXDTTST r6:DXSSGCCT
#399 Lv15 T40 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=868p(384c)+9o 443ms
  r0:CSXCSDXC r1:GXCGXTGX r2:DGDSDSSG r3:TSXCGTXC r4:GSDSXDSX r5:CGXDTGGC r6:DXSSGCCT
#400 Lv15 T41 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=905p(384c)+9o 512ms
  r0:CSXCSTDC r1:GXCGXDGC r2:DGDDTTDX r3:TSXCXDXG r4:GSDSGTGC r5:CGXDXTXX r6:DXSSTDST
```

</details>
