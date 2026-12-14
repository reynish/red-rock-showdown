# Game 08 · DEPUTY (Balanced) — DEFEAT @ LV 7

- **Agent:** `DEPUTY` (Balanced persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 7** (`defeat`, Level `7/15`, Stage `2`)
- **Final Hero:** LV `7` | HP `0/240` | SHD `0` | ATK `24` | Mult `1.45x`
- **Final Powers (2/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] SPUR JAB` (T1 star, 7g)
- **Bounties Picked (5):** `saloon_tonic`, `saloon_tonic`, `bandolier_charge`, `bandolier_charge`, `bandolier_charge`
- **Combat Telemetry:** `104` swaps | `31` extra turns | `1151` dmg dealt | `453` dmg taken
- **LLM Usage & Timing:** `110` decisions (`0` fallbacks) | Prompt `91,914` tok (Cached `42,368` tok, `46.1%`) | Completion `838` tok | Total `92,752` tok | `51.90s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 6` — (3,6-4,6) 4X ~26dmg +TURN | Dealt 26 dmg; +1 EXTRA TURN |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 42/68hp | `move 2` — (1,2-1,3) 3X ~18dmg | Dealt 18 dmg |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 24/68hp | `tmove 0 6` — (3,3-3,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 4 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 24/68hp | `tmove 0 1` — (2,3-2,4) 3S | Dealt 22 dmg |
| 5 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 2/68hp | `move 3` — (2,3-3,3) 3D+3T | Took 10 dmg |
| 6 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 2/68hp | `move 0` — (0,4-1,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 2 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 7 | 1 | `bounty_draft` | 170/180hp 18atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 2 (HP 170->210) |
| 8 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 9` — (3,6-3,7) 6G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; +1 EXTRA TURN |
| 9 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 57/87hp | `move 2` — (1,6-1,7) 3X ~18dmg | Dealt 18 dmg; Took 11 dmg |
| 10 | 2 | `combat` | 199/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 39/87hp | `move 3` — (3,1-3,2) 3X ~18dmg | Dealt 18 dmg |
| 11 | 2 | `combat` | 199/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 21/87hp | `move 7` — (3,4-3,5) 4T +TURN | +1 EXTRA TURN |
| 12 | 2 | `combat` | 199/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 21/87hp | `tmove 0 0` — (1,5-2,5) 3T | Dealt 21 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 13 | 2 | `bounty_draft` | 199/210hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 3 (HP 199->240) |
| 14 | 3 | `combat` | 240/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 2` — (0,1-1,1) 4X ~26dmg+4T +TURN | Dealt 26 dmg; +1 EXTRA TURN |
| 15 | 3 | `combat` | 240/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 51/77hp · [1]DUST DRIFTER 77/77hp | `move 0` — (0,4-1,4) 3D+3C | Dealt 22 dmg |
| 16 | 3 | `combat` | 240/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 29/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 6` — (3,5-3,6) 4C +TURN | +1 EXTRA TURN |
| 17 | 3 | `combat` | 240/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 29/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (1,2-2,2) 3T | (1,2-2,2) 3T |
| 18 | 3 | `combat` | 240/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 29/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 13` — (6,3-6,4) 3S | (6,3-6,4) 3S |
| 19 | 3 | `combat` | 240/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 29/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (1,1-1,2) 3S | (1,1-1,2) 3S |
| 20 | 3 | `combat` | 240/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 29/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 5` — (5,3-5,4) 3T | (5,3-5,4) 3T |
| 21 | 3 | `combat` | 240/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 29/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,3-1,3) 3D | Took 13 dmg |
| 22 | 3 | `combat` | 227/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 29/77hp · [1]DUST DRIFTER 77/77hp | `move 6` — (4,4-4,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 23 | 3 | `combat` | 227/240hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 29/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 2` — (3,3-3,4) 4T +TURN | +1 EXTRA TURN |
| 24 | 3 | `combat` | 227/240hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 29/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (2,1-2,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 29 dmg; KO'd DUST DRIFTER; Took 11 dmg |
| 25 | 3 | `combat` | 216/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 77/77hp | `move 2` — (0,6-1,6) 4T +TURN | +1 EXTRA TURN |
| 26 | 3 | `combat` | 216/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 77/77hp | `move 0` — (0,2-1,2) 3D | (0,2-1,2) 3D |
| 27 | 3 | `combat` | 216/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 77/77hp | `move 5` — (4,6-5,6) 3S | (4,6-5,6) 3S |
| 28 | 3 | `combat` | 216/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 77/77hp | `move 1` — (0,3-1,3) 3X ~18dmg | Dealt 18 dmg |
| 29 | 3 | `combat` | 216/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 59/77hp | `tmove 1 6` — (2,4-2,5) 3X ~18dmg | Dealt 18 dmg; Took 11 dmg |
| 30 | 3 | `combat` | 205/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 41/77hp | `tmove 1 11` — (2,4-3,4) 5D +TURN | +1 EXTRA TURN |
| 31 | 3 | `combat` | 205/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 41/77hp | `tmove 1 1` — (0,2-0,3) 3X ~18dmg | Dealt 18 dmg |
| 32 | 3 | `combat` | 205/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 23/77hp | `tmove 1 6` — (3,3-3,4) 3S | Took 11 dmg |
| 33 | 3 | `combat` | 194/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 23/77hp | `tmove 1 8` — (4,4-5,4) 3D | (4,4-5,4) 3D |
| 34 | 3 | `combat` | 194/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 23/77hp | `move 3` — (2,1-3,1) 5C +TURN | +1 EXTRA TURN |
| 35 | 3 | `combat` | 194/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 23/77hp | `tmove 1 0` — (0,1-1,1) 3S | (0,1-1,1) 3S |
| 36 | 3 | `combat` | 194/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 23/77hp | `tmove 1 0` — (2,4-3,4) 3D | +1 EXTRA TURN |
| 37 | 3 | `combat` | 194/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 23/77hp | `tmove 1 0` — (4,6-4,7) 3D | (4,6-4,7) 3D |
| 38 | 3 | `combat` | 194/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 23/77hp | `tmove 1 2` — (2,1-2,2) 3X ~18dmg | Dealt 18 dmg |
| 39 | 3 | `combat` | 194/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 5/77hp | `tmove 1 0` — (2,2-3,2) 3G +3gold | (2,2-3,2) 3G +3gold |
| 40 | 3 | `combat` | 194/240hp 18atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 5/77hp | `tmove 1 3` — (4,4-5,4) 4S +TURN | +1 EXTRA TURN |
| 41 | 3 | `combat` | 194/240hp 18atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 5/77hp | `tmove 1 1` — (1,5-1,6) 3X ~18dmg | Dealt 5 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 42 | 3 | `bounty_draft` | 194/240hp 18atk · [0]SNAP SHOT(T1 4/6) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 4 (HP 194->240) |
| 43 | 4 | `combat` | 240/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 5` — (4,3-5,3) 3X ~20dmg | Dealt 20 dmg |
| 44 | 4 | `combat` | 240/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 78/98hp · [1]DUST DRIFTER 81/81hp | `move 0` — (0,1-0,2) 3X ~20dmg | Dealt 20 dmg |
| 45 | 4 | `combat` | 240/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 58/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 11` — (5,0-5,1) 3S | (5,0-5,1) 3S |
| 46 | 4 | `combat` | 240/240hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 58/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 5` — (4,2-5,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg |
| 47 | 4 | `combat` | 240/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 20/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 5` — (5,6-5,7) 3X ~20dmg | Dealt 20 dmg; KO'd CATTLE RUSTLER; Took 27 dmg |
| 48 | 4 | `combat` | 213/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 0` — (0,1-1,1) 3D | (0,1-1,1) 3D |
| 49 | 4 | `combat` | 213/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 0` — (0,4-1,4) 3C | (0,4-1,4) 3C |
| 50 | 4 | `combat` | 213/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 1` — (0,3-0,4) 3X ~20dmg | Dealt 20 dmg |
| 51 | 4 | `combat` | 213/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 61/81hp | `tmove 1 0` — (2,2-2,3) 3D | Dealt 24 dmg |
| 52 | 4 | `combat` | 213/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 37/81hp | `tmove 1 0` — (2,0-3,0) 3T | Took 11 dmg |
| 53 | 4 | `combat` | 202/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 37/81hp | `tmove 1 1` — (3,2-4,2) 4S +TURN | +1 EXTRA TURN |
| 54 | 4 | `combat` | 202/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 37/81hp | `tmove 1 0` — (1,3-1,4) 3S | (1,3-1,4) 3S |
| 55 | 4 | `combat` | 202/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 37/81hp | `tmove 1 1` — (2,0-2,1) 3X ~20dmg | Dealt 20 dmg; +1 EXTRA TURN |
| 56 | 4 | `combat` | 202/240hp 20atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 17/81hp | `move 5` — (3,3-3,4) 3D+4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 17 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 57 | 4 | `bounty_draft` | 202/240hp 20atk · [0]SNAP SHOT(T1 5/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 5 (HP 202->240) |
| 58 | 5 | `combat` | 240/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 8` — [target 1] (3,6-3,7) 4C +TURN | Targeted [1] CATTLE RUSTLER; +1 EXTRA TURN |
| 59 | 5 | `combat` | 240/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 103/103hp | `tmove 1 2` — (0,3-1,3) 4T +TURN | +1 EXTRA TURN |
| 60 | 5 | `combat` | 240/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 103/103hp | `tmove 1 1` — (0,2-1,2) 4G +TURN +4gold | +1 EXTRA TURN |
| 61 | 5 | `combat` | 240/240hp 22atk · [0]SNAP SHOT(T1 4/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 103/103hp | `tmove 1 8` — (4,3-5,3) 3X ~22dmg | Dealt 22 dmg |
| 62 | 5 | `combat` | 240/240hp 22atk · [0]SNAP SHOT(T1 4/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 81/103hp | `tmove 1 0` — (1,3-1,4) 3C | Took 14 dmg |
| 63 | 5 | `combat` | 226/240hp 22atk · [0]SNAP SHOT(T1 4/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 81/103hp | `tmove 1 0` — (0,3-0,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 73 dmg; Took 17 dmg |
| 64 | 5 | `combat` | 209/240hp 22atk · [0]SNAP SHOT(T1 1/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 8/103hp | `tmove 1 0` — (1,2-1,3) 3D | (1,2-1,3) 3D |
| 65 | 5 | `combat` | 209/240hp 22atk · [0]SNAP SHOT(T1 1/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 8/103hp | `tmove 1 0` — (3,5-3,6) 3X ~22dmg | Dealt 8 dmg; KO'd CATTLE RUSTLER |
| 66 | 5 | `combat` | 209/240hp 22atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 0` — (2,6-3,6) 3D | (2,6-3,6) 3D |
| 67 | 5 | `combat` | 209/240hp 22atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 0` — (4,6-5,6) 3G +3gold | Took 15 dmg |
| 68 | 5 | `combat` | 194/240hp 22atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 0` — (0,5-1,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 47 dmg |
| 69 | 5 | `combat` | 194/240hp 22atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 94/141hp | `tmove 0 0` — (1,2-2,2) 3T | (1,2-2,2) 3T |
| 70 | 5 | `combat` | 194/240hp 22atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 94/141hp | `move 0` — (0,3-0,4) 3D+3T | Took 18 dmg |
| 71 | 5 | `combat` | 176/240hp 22atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 94/141hp | `tmove 0 1` — (1,2-2,2) 4S +TURN | +1 EXTRA TURN |
| 72 | 5 | `combat` | 176/240hp 22atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 94/141hp | `tmove 0 2` — (1,3-1,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 47 dmg; Took 18 dmg |
| 73 | 5 | `combat` | 158/240hp 22atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 47/141hp | `move 8` — (5,3-6,3) 3S | +1 EXTRA TURN |
| 74 | 5 | `combat` | 158/240hp 22atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 47/141hp | `tmove 0 0` — (0,2-1,2) 3D | (0,2-1,2) 3D |
| 75 | 5 | `combat` | 158/240hp 22atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 47/141hp | `tmove 0 2` — (2,4-2,5) 3D | (2,4-2,5) 3D |
| 76 | 5 | `combat` | 158/240hp 22atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 47/141hp | `move 2` — (2,2-2,3) 3X ~22dmg | Dealt 22 dmg |
| 77 | 5 | `combat` | 158/240hp 22atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 25/141hp | `tmove 0 0` — (1,3-1,4) 3C | Took 18 dmg |
| 78 | 5 | `combat` | 140/240hp 22atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 25/141hp | `move 8` — (4,3-4,4) 4T +TURN | +1 EXTRA TURN |
| 79 | 5 | `combat` | 140/240hp 22atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 25/141hp | `move 8` — (4,1-5,1) 3X ~22dmg | Dealt 22 dmg; Took 15 dmg |
| 80 | 5 | `combat` | 125/240hp 22atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 3/141hp | `tmove 0 0` — (0,2-1,2) 3D | (0,2-1,2) 3D |
| 81 | 5 | `combat` | 125/240hp 22atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 3/141hp | `move 0` — (1,2-2,2) 3X ~22dmg | Dealt 3 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 82 | 5 | `power_draft` | 125/240hp 22atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 1` — Drafted SPUR JAB (T1 star) | Drafted SPUR JAB (T1 star); Started Lv 6 (HP 125->173) |
| 83 | 6 | `combat` | 173/240hp 22atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 1` — (1,4-2,4) 4C +TURN | +1 EXTRA TURN |
| 84 | 6 | `combat` | 173/240hp 22atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 6` — (4,3-4,4) 3X ~22dmg | Dealt 22 dmg; Took 14 dmg |
| 85 | 6 | `combat` | 159/240hp 22atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DUST OUTLAW 91/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 14` — (5,4-5,5) 3G+3T +3gold | Took 20 dmg |
| 86 | 6 | `combat` | 139/240hp 22atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 0/7) | [0]*DUST OUTLAW 91/113hp (7/9) · [1]DUST DRIFTER 90/90hp | `move 7` — (3,5-3,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 47 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 50 dmg |
| 87 | 6 | `combat` | 89/240hp 22atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DUST OUTLAW 44/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 7` — (5,3-6,3) 3T | (5,3-6,3) 3T |
| 88 | 6 | `combat` | 89/240hp 22atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DUST OUTLAW 44/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 3` — (2,2-2,3) 4X ~32dmg +TURN | Dealt 32 dmg; +1 EXTRA TURN |
| 89 | 6 | `combat` | 89/240hp 22atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DUST OUTLAW 12/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 7` — (4,0-4,1) 3S +3star | (4,0-4,1) 3S +3star |
| 90 | 6 | `combat` | 89/240hp 22atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [0]*DUST OUTLAW 12/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (0,7-1,7) 3D | (0,7-1,7) 3D |
| 91 | 6 | `combat` | 89/240hp 22atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [0]*DUST OUTLAW 12/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (2,5-2,6) 3C | Took 14 dmg |
| 92 | 6 | `combat` | 75/240hp 22atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [0]*DUST OUTLAW 12/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 8` — (4,3-5,3) 3T | (4,3-5,3) 3T |
| 93 | 6 | `combat` | 75/240hp 22atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [0]*DUST OUTLAW 12/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 2` — (3,5-4,5) 4S +TURN FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 12 dmg; KO'd DUST OUTLAW; +1 EXTRA TURN |
| 94 | 6 | `combat` | 75/240hp 22atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [1]*DUST DRIFTER 90/90hp | `move 2` — (2,2-2,3) 3S+4C +TURN +3star | +1 EXTRA TURN |
| 95 | 6 | `combat` | 75/240hp 22atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [1]*DUST DRIFTER 90/90hp | `move 10` — (3,3-4,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 96 | 6 | `combat` | 75/240hp 22atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 3/7) | [1]*DUST DRIFTER 90/90hp | `tmove 1 7` — (3,5-3,6) 3X ~22dmg+3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 69 dmg; Took 12 dmg |
| 97 | 6 | `combat` | 63/240hp 22atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 3/7) | [1]*DUST DRIFTER 21/90hp | `tmove 1 4` — (3,0-3,1) 3X ~22dmg | Dealt 21 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 98 | 6 | `bounty_draft` | 63/240hp 22atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 3/7) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 7 (HP 63->123) |
| 99 | 7 | `combat` | 123/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 6` — (5,5-6,5) 3X ~24dmg | Dealt 24 dmg; Took 17 dmg |
| 100 | 7 | `combat` | 106/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*RATTLER BANDIT 104/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 0` — (0,3-0,4) 3D | (0,3-0,4) 3D |
| 101 | 7 | `combat` | 106/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*RATTLER BANDIT 104/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 0` — (3,0-3,1) 3T | Took 43 dmg |
| 102 | 7 | `combat` | 63/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*RATTLER BANDIT 104/128hp (3/8) · [1]DUST OUTLAW 118/118hp (6/9) | `move 2` — (2,6-2,7) 4G +TURN +4gold | +1 EXTRA TURN |
| 103 | 7 | `combat` | 63/240hp 24atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 0/7) | [0]*RATTLER BANDIT 104/128hp (3/8) · [1]DUST OUTLAW 118/118hp (6/9) | `tmove 0 0` — (1,3-1,4) 3T | (1,3-1,4) 3T |
| 104 | 7 | `combat` | 63/240hp 24atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 0/7) | [0]*RATTLER BANDIT 104/128hp (6/8) · [1]DUST OUTLAW 118/118hp (6/9) | `tmove 0 0` — (1,4-1,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 57 dmg; Took 15 dmg |
| 105 | 7 | `combat` | 48/240hp 24atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 0/7) | [0]*RATTLER BANDIT 47/128hp (6/8) · [1]DUST OUTLAW 118/118hp (6/9) | `move 0` — (0,1-1,1) 6S +TURN +6star | Dealt 34 dmg; +1 EXTRA TURN |
| 106 | 7 | `combat` | 48/240hp 24atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 6/7) | [0]*RATTLER BANDIT 13/128hp (6/8) · [1]DUST OUTLAW 118/118hp (6/9) | `tmove 0 5` — (4,4-5,4) 3T | Enemy cast RATTLER BANDIT: VENOM SHOT, DUST OUTLAW: SIX-SHOOTER; Took 38 dmg |
| 107 | 7 | `combat` | 10/240hp 24atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 6/7) | [0]*RATTLER BANDIT 13/128hp (4/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 5` — (3,3-3,4) 3G+3S +3gold FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 44 dmg; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 108 | 7 | `combat` | 10/240hp 24atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 2/7) | [1]*DUST OUTLAW 87/118hp (0/9) | `tmove 1 2` — (0,5-1,5) 4S +TURN +4star | +1 EXTRA TURN |
| 109 | 7 | `combat` | 10/240hp 24atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 6/7) | [1]*DUST OUTLAW 87/118hp (0/9) | `tmove 1 5` — (2,6-3,6) 5D +TURN | +1 EXTRA TURN |
| 110 | 7 | `combat` | 10/240hp 24atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 6/7) | [1]*DUST OUTLAW 87/118hp (0/9) | `tmove 1 0` — (1,5-1,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 57 dmg; Took 10 dmg; Defeated on Lv 7 |

<details>
<summary>Board States & Raw JSON Replies by Turn (110 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":6} -> move 6 | tok=856p(384c)+5o 482ms
  r0:CTCCXXGT r1:SDXDGTXT r2:TTXCDTGD r3:XDCTGXXT r4:SGGSXXDX r5:TDSDGSCX r6:CDTSCSDC
#002 Lv01 T02 [combat] reply={"m":2} -> move 2 | tok=816p(384c)+5o 470ms
  r0:CTCCSDDT r1:SDXDXXGD r2:TTXCGTXT r3:XDCTDTGD r4:SGGSGXDT r5:TDSDGSCX r6:CDTSCSDC
#003 Lv01 T03 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=851p(384c)+9o 493ms
  r0:CTCSDSDT r1:SDDSSDGD r2:TTXXGTXT r3:XDCGDTGD r4:SGGCGXDT r5:TDDCGSCX r6:CDTTCSDC
#004 Lv01 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=757p(384c)+9o 496ms
  r0:CTCSGSDT r1:SDDSGDGD r2:TTXXSTXT r3:XDCDTTGD r4:SGGCDXDT r5:TDDCSSCX r6:CDTTCSDC
#005 Lv01 T05 [combat] reply={"m":3} -> move 3 | tok=832p(384c)+5o 475ms
  r0:CCGXTSDT r1:SSCTGDGD r2:TDDTGTXT r3:XTCDTTGD r4:SDGCDXDT r5:TTDCSSCX r6:CGTTCSDC
#006 Lv01 T06 [combat] reply={"m":0} -> move 0 | tok=850p(384c)+5o 402ms
  r0:CXGCGXDT r1:SCGCTSGD r2:TSCTGDXT r3:XTCTGTGD r4:SDGCDXDT r5:TTDCSSCX r6:CGTTCSDC
#007 Lv01 T06 [bounty_draft] reply={"p":1} -> pick 1 | tok=663p(384c)+5o 387ms
#008 Lv02 T01 [combat] reply={"m":9} -> move 9 | tok=1000p(384c)+5o 396ms
  r0:DXDCGSCX r1:CCXXSSGX r2:SGDDXTGD r3:XXGXGGCG r4:DTSGSGGC r5:DXSCTSTG r6:CTXCCSSD
#009 Lv02 T02 [combat] reply={"m":2} -> move 2 | tok=841p(384c)+5o 412ms
  r0:DXDCTGCX r1:CCXXGSSX r2:SGDDSSXD r3:XXGXXTXC r4:DTSGSGCC r5:DXSCTSTG r6:CTXCCSSD
#010 Lv02 T03 [combat] reply={"m":3} -> move 3 | tok=775p(384c)+5o 472ms
  r0:DDSCTGST r1:CCDCGGTX r2:SGDDSSDD r3:XXGXXTCC r4:DTSGSGCC r5:DXSCTSTG r6:CTXCCSSD
#011 Lv02 T04 [combat] reply={"m":7} -> move 7 | tok=801p(384c)+5o 433ms
  r0:STGXDXST r1:CCSCSTTX r2:SGDCTCDD r3:XGDDSTCC r4:DTSGTGCC r5:DXSCTSTG r6:CTXCCSSD
#012 Lv02 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=787p(384c)+9o 471ms
  r0:STGTDXST r1:CCSXTXTX r2:SGDCGTDD r3:XGDDCSCC r4:DTSGDGCC r5:DXSCSSTG r6:CTXCCSSD
#013 Lv02 T05 [bounty_draft] reply={"p":1} -> pick 1 | tok=655p(384c)+5o 499ms
#014 Lv03 T01 [combat] reply={"m":2} -> move 2 | tok=990p(512c)+5o 494ms
  r0:XTXXCTGT r1:TXTTDCCX r2:DSTCXSGC r3:CXSDXCCT r4:DGTSSGGS r5:DTCSTGSG r6:XTTCSTTD
#015 Lv03 T02 [combat] reply={"m":0} -> move 0 | tok=934p(384c)+5o 498ms
  r0:GGDDCTGT r1:CTXTDCCX r2:DSTCXSGC r3:CXSDXCCT r4:DGTSSGGS r5:DTCSTGSG r6:XTTCSTTD
#016 Lv03 T03 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=898p(384c)+9o 497ms
  r0:GGDDSTDT r1:CTXTGTCX r2:DSTCXSCC r3:CXSDGCXT r4:DGTSSGCS r5:DTCSTGSG r6:XTTCSTTD
#017 Lv03 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=869p(384c)+9o 411ms
  r0:GGDDSTCT r1:CTXTGTCX r2:DSTCXSGC r3:CXSDGXTT r4:DGTSSGDS r5:DTCSTGSG r6:XTTCSTTD
#018 Lv03 T05 [combat] reply={"t":0,"m":13} -> tmove 0 13 | tok=915p(384c)+9o 488ms
  r0:GSTTSTCT r1:CTSTGTCX r2:DSXGXSGC r3:CCSDGXTT r4:DGGSSGDS r5:DSCSTGSG r6:XXTCSTTD
#019 Lv03 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=809p(384c)+9o 402ms
  r0:GSTCSTST r1:CTSDGTXX r2:DSXDXSSG r3:CCSTGXTT r4:DGGTSGDS r5:DSCGTGSG r6:XXTDCTTD
#020 Lv03 T07 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=820p(384c)+9o 511ms
  r0:DCTCSTST r1:GDTDGTXX r2:XGXDXSSG r3:GCSTGXTT r4:CGGTSGDS r5:CSCGTGSG r6:XXTDCTTD
#021 Lv03 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=811p(384c)+9o 475ms
  r0:SCTDSTST r1:GDTTGTXX r2:SGXDXSSG r3:DCSDGXTT r4:GDGCSGDS r5:XSCTGGSG r6:XXTCCTTD
#022 Lv03 T09 [combat] reply={"m":6} -> move 6 | tok=893p(384c)+5o 498ms
  r0:SCGGSTST r1:GDTTSTXX r2:SGTTGSSG r3:DCSDGXTT r4:GDGTSGDS r5:XSTCGGSG r6:XXTTCTTD
#023 Lv03 T10 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=853p(384c)+9o 420ms
  r0:SCGGXTST r1:GDTTCTXX r2:SGTTGSSG r3:DCSDTXTT r4:GDGTDSDS r5:XSTCCGSG r6:XXTTCTTD
#024 Lv03 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=786p(384c)+9o 497ms
  r0:SCGDXTST r1:GDTCCTXX r2:SGTGGSSG r3:DCSCDXTT r4:GDGGDSDS r5:XSTCCGSG r6:XXTTCTTD
#025 Lv03 T12 [combat] reply={"m":2} -> move 2 | tok=825p(384c)+5o 459ms
  r0:SCDTGDTG r1:GDGDTTST r2:STTCCSSG r3:DCSCDXTT r4:GDGGDSDS r5:XSTCCGSG r6:XXTTCTTD
#026 Lv03 T13 [combat] reply={"m":0} -> move 0 | tok=797p(384c)+5o 521ms
  r0:SCDTTSXX r1:GDGDGDGG r2:STTCCSSG r3:DCSCDXTT r4:GDGGDSDS r5:XSTCCGSG r6:XXTTCTTD
#027 Lv03 T14 [combat] reply={"m":5} -> move 5 | tok=810p(384c)+5o 495ms
  r0:SGCSTGGC r1:GCGTDSXX r2:STTCCGSG r3:DCSCDXTT r4:GDGGDSDS r5:XSTCCGSG r6:XXTTCTTD
#028 Lv03 T15 [combat] reply={"m":1} -> move 1 | tok=786p(384c)+5o 396ms
  r0:SGGDXXSG r1:GCCXXDGC r2:STGSTGXX r3:DCTTDSSG r4:GDSCCGTT r5:XSGCDXDG r6:XXTGDGTD
#029 Lv03 T16 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=832p(384c)+9o 414ms
  r0:SGXTXXSG r1:GCGCDDGC r2:STCDXGXX r3:DCGSDSSG r4:GDSCCGTT r5:XSGCDXDG r6:XXTGDGTD
#030 Lv03 T17 [combat] reply={"t":1,"m":11} -> tmove 1 11 | tok=940p(384c)+9o 488ms
  r0:SGXTDSGC r1:GCGCDGSG r2:STCDGDGC r3:DCGSDSSG r4:GDSCCGTT r5:XSGCDXDG r6:XXTGDGTD
#031 Lv03 T18 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=983p(384c)+9o 488ms
  r0:SGXTXXTC r1:GCGTGDGG r2:STCCDGGC r3:DCGSGSSG r4:GDSCCGTT r5:XSGCDXDG r6:XXTGDGTD
#032 Lv03 T19 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=826p(384c)+9o 508ms
  r0:SGTGSXGC r1:GCGTDTXS r2:STCCDDGC r3:DCGSGSSX r4:GDSCCGTS r5:XSGCDXDT r6:XXTGDGTD
#033 Lv03 T20 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=842p(384c)+9o 405ms
  r0:SGTGTSDC r1:GCGTSGDS r2:STCCDTTC r3:DCGGDDGX r4:GDSCCGTS r5:XSGCDXDT r6:XXTGDGTD
#034 Lv03 T21 [combat] reply={"m":3} -> move 3 | tok=812p(384c)+5o 481ms
  r0:SCCGXSDC r1:GCTXDGDS r2:STCCDTTC r3:DCGGTDGX r4:GDSCSGTS r5:XSGCCXDT r6:XXTGDGTD
#035 Lv03 T22 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=764p(384c)+9o 485ms
  r0:SCSTXSDC r1:GSCGDGDS r2:SXTXDTTC r3:DTGGTDGX r4:GDSCSGTS r5:XSGCCXDT r6:XXTGDGTD
#036 Lv03 T23 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=764p(384c)+9o 414ms
  r0:GDCTXSDC r1:GCCGDGXS r2:SXTXDTCC r3:DTGGTDDX r4:GDSCSGDS r5:XSGCCXTD r6:XXTGDGGD
#037 Lv03 T24 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=721p(384c)+9o 735ms
  r0:GDCTGCDD r1:GCCGXSDS r2:SXTXDGXC r3:DTGGTTCX r4:GDSCSGDS r5:XSGCCXTD r6:XXTGDGGD
#038 Lv03 T25 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=769p(384c)+9o 446ms
  r0:GDCTCGDG r1:GCCGGCXT r2:SXTXXSCC r3:DTGGDGXD r4:GDSCTTCS r5:XSGCSGSC r6:XXTDCXTX
#039 Lv03 T26 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=778p(384c)+9o 395ms
  r0:GDGSCCDT r1:GCGXCTDG r2:STCSDGXT r3:DTGTDSXD r4:GDSSTTCS r5:XSGTSGSC r6:XXTDCXTX
#040 Lv03 T27 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=795p(384c)+9o 509ms
  r0:GDGTGXDT r1:GCDSCCDG r2:STGXCTXT r3:DTCSDGXD r4:GDSSDSCS r5:XSGTSGSC r6:XXTDCXTX
#041 Lv03 T28 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=738p(384c)+9o 405ms
  r0:GDTCTSDT r1:GCGTGXDG r2:STDSCCXT r3:DTGXCTXD r4:GDCSDGCS r5:XSGTDGSC r6:XXTDCXTX
#042 Lv03 T28 [bounty_draft] reply={"p":0} -> pick 0 | tok=664p(384c)+5o 395ms
#043 Lv04 T01 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=848p(384c)+9o 503ms
  r0:SSTCGTGD r1:GXCCDCCX r2:XDDTTDDT r3:SDGGCCTS r4:CGCXDXTD r5:SXSSXXSX r6:CTXTGGDD
#044 Lv04 T02 [combat] reply={"m":0} -> move 0 | tok=857p(384c)+5o 471ms
  r0:SCXCGSCD r1:SXTGSTCX r2:XXTCXCDT r3:SDGTTDTS r4:CGCGCCTD r5:SXSSDXSX r6:CTXTGGDD
#045 Lv04 T03 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=882p(384c)+9o 403ms
  r0:STSGGSCD r1:SSTGSTCX r2:XDTCXCDT r3:SDGTTDTS r4:CGCGCCTD r5:SXSSDXSX r6:CTXTGGDD
#046 Lv04 T04 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=816p(384c)+9o 405ms
  r0:XDDSCSCD r1:DTXGXSCX r2:GXSTGTDT r3:DDTDSCTS r4:SDGCXDTD r5:XGCGDXSX r6:CTXTGGDD
#047 Lv04 T05 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=799p(384c)+9o 570ms
  r0:DSGSGTCD r1:XGCGCSCX r2:GTXSXSDT r3:DXSGGTTS r4:SDTTSCTD r5:XDCCXXSX r6:CTXTGGDD
#048 Lv04 T06 [combat] reply={"m":0} -> move 0 | tok=775p(384c)+5o 395ms
  r0:DSDXXDSD r1:XDTXCTXD r2:GSCDCSGT r3:DTSGXSDS r4:SDTTGTTD r5:XDCCSCTS r6:CTXTGGDD
#049 Lv04 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=732p(384c)+9o 412ms
  r0:XTTXCCSD r1:XCTXXDSD r2:GGCDCTXT r3:DTSGCSGS r4:SDTGXSDD r5:XDCCSCTS r6:CTXTGGDD
#050 Lv04 T08 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=815p(384c)+9o 514ms
  r0:XTSSXGTC r1:XCTXTSSD r2:GGTXGDSD r3:DTCDCCXT r4:SDSGXCGS r5:XDTGXTTS r6:CTXTGGDD
#051 Lv04 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=781p(384c)+9o 478ms
  r0:GSGSXGTC r1:XTXDXSSD r2:XCDTGDSD r3:DTCDCCXT r4:SDSGXCGS r5:XDTGXTTS r6:CTXTGGDD
#052 Lv04 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=825p(384c)+9o 418ms
  r0:GSXSDGTC r1:XDGCXSSD r2:XTTDGDSD r3:TSCSCCXT r4:STSGXCGS r5:XCTGXTTS r6:CTXTGGDD
#053 Lv04 T11 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=787p(384c)+9o 466ms
  r0:DTXSDGTC r1:XSXCXSSD r2:XDGDGDSD r3:SSCSCCXT r4:GTSGXCGS r5:SCTGXTTS r6:CTXTGGDD
#054 Lv04 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=801p(384c)+9o 427ms
  r0:DDCGDGTC r1:DTXSXSSD r2:XSXCGDSD r3:XDGDCCXT r4:GTCGXCGS r5:SCTGXTTS r6:CTXTGGDD
#055 Lv04 T13 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=886p(384c)+9o 492ms
  r0:DDCSGXGC r1:DTXGDDTD r2:XSXXDGSD r3:XDGDGDXT r4:GTCGXCGS r5:SCTGXTTS r6:CTXTGGDD
#056 Lv04 T14 [combat] reply={"m":5} -> move 5 | tok=923p(384c)+5o 484ms
  r0:DTCSGXGC r1:DDCSDDTD r2:STXGDGSD r3:XDGDGDXT r4:GTCGXCGS r5:SCTGXTTS r6:CTXTGGDD
#057 Lv04 T14 [bounty_draft] reply={"p":1} -> pick 1 | tok=664p(384c)+5o 453ms
#058 Lv05 T01 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=932p(384c)+9o 449ms
  r0:GXGTGGXC r1:DTTCTDGX r2:SSDCTGCD r3:TGTDXSTC r4:DGXGXDCC r5:DCSXSSCD r6:SCTTGCDS
#059 Lv05 T02 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=851p(384c)+9o 520ms
  r0:GXGTGGCC r1:DTTCTDXX r2:SSDCTGCD r3:TGTDXSCT r4:DGXGXDXC r5:DCSXSSGD r6:SCTTGCDS
#060 Lv05 T03 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=909p(384c)+9o 473ms
  r0:GGDGCGCC r1:DXGCGDXX r2:SSDCTGCD r3:TGTDXSCT r4:DGXGXDXC r5:DCSXSSGD r6:SCTTGCDS
#061 Lv05 T04 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=902p(384c)+9o 401ms
  r0:CXCSCGCC r1:DXSCGDXX r2:SSGCTGCD r3:TGTDXSCT r4:DGXGXDXC r5:DCSXSSGD r6:SCTTGCDS
#062 Lv05 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=757p(384c)+9o 491ms
  r0:SGGTSGCC r1:CXDSCDTX r2:DXCCGGSD r3:TGGCTSXT r4:DGTDXDXC r5:DCSGSSGD r6:SCTTGCDS
#063 Lv05 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=786p(384c)+9o 503ms
  r0:SGGTGSGT r1:CXDTGDTX r2:DXCDTGSD r3:TGGCXDXT r4:DGTDTSXC r5:DCSGSSGD r6:SCTTGCDS
#064 Lv05 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=744p(384c)+9o 391ms
  r0:XSGXXSGT r1:DDCDGDTX r2:CXCTTGSD r3:TGGCXDXT r4:DGTDTSXC r5:DCSGSSGD r6:SCTTGCDS
#065 Lv05 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=732p(384c)+9o 393ms
  r0:CSCSXSGT r1:XSGSGDTX r2:CXTCTGSD r3:TGGXXDXT r4:DGTDTSXC r5:DCSGSSGD r6:SCTTGCDS
#066 Lv05 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=717p(384c)+9o 386ms
  r0:STDGDXGT r1:XSGCXSTX r2:CXTSGDSD r3:TGGCTGDT r4:DGTDTSXC r5:DCSGSSGD r6:SCTTGCDS
#067 Lv05 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=718p(384c)+9o 410ms
  r0:STDTGDSS r1:XTDGDXTS r2:CSGCXXGT r3:TXTSCDGX r4:DGTDTCXC r5:DCSGSXGD r6:SCTTGCDS
#068 Lv05 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=757p(384c)+9o 495ms
  r0:STDTXGTS r1:XTDGGDCS r2:CSGCDXGT r3:TXTSCDSX r4:DGTDTCTC r5:DCSGSXXD r6:SCTTGCDS
#069 Lv05 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=782p(384c)+9o 404ms
  r0:STGCCTTS r1:XTXTXDCS r2:CSTCDXGT r3:TXDSCDSX r4:DGDDTCTC r5:DCGGSXXD r6:SCSTGCDS
#070 Lv05 T13 [combat] reply={"m":0} -> move 0 | tok=777p(384c)+5o 476ms
  r0:SDDTDTTS r1:XTGSCDCS r2:CSGCXXGT r3:TXXCDDSX r4:DGDSCCTC r5:DCDDTXXD r6:SCSTSCDS
#071 Lv05 T14 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=763p(384c)+9o 516ms
  r0:SCTGCSTS r1:XTSTGTCS r2:CSGSSDGT r3:TXXTDDSX r4:DGDSCCTC r5:DCDDTXXD r6:SCSTSCDS
#072 Lv05 T15 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=818p(384c)+9o 498ms
  r0:SXTSGSTS r1:XCTGCTCS r2:CTGTGDGT r3:TXXTDDSX r4:DGDSCCTC r5:DCDDTXXD r6:SCSTSCDS
#073 Lv05 T16 [combat] reply={"m":8} -> move 8 | tok=818p(384c)+5o 490ms
  r0:SCTGGCTS r1:XXCCGSCS r2:CCSSDDGT r3:TGDCDDSX r4:DXXTCCTC r5:CGDSTXXD r6:SCSTSCDS
#074 Lv05 T17 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=785p(384c)+9o 491ms
  r0:TCGDDCTS r1:SCDSGSCS r2:XXTGGDGT r3:TGSSDDSX r4:DXDCDCTC r5:CGXTCXXD r6:SCDTTCDS
#075 Lv05 T18 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=803p(384c)+9o 501ms
  r0:TCCSDSTS r1:SCGXGCCS r2:XXTGGDGT r3:TGSSDDSX r4:DXDCDCTC r5:CGXTCXXD r6:SCDTTCDS
#076 Lv05 T19 [combat] reply={"m":2} -> move 2 | tok=767p(384c)+5o 406ms
  r0:TCCSCDTS r1:SCGSDSCS r2:XXTXSCGT r3:TGSGTGSX r4:DXDSDDTC r5:CGXTGXXD r6:SCDTTCDS
#077 Lv05 T20 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=764p(384c)+9o 500ms
  r0:XSGSDSTS r1:TCCSCDCS r2:SCGTDCGT r3:TGSGTGSX r4:DXDSDDTC r5:CGXTGXXD r6:SCDTTCDS
#078 Lv05 T21 [combat] reply={"m":8} -> move 8 | tok=864p(384c)+5o 689ms
  r0:XTTXSTTS r1:TSGXDSCS r2:SCGSSDGT r3:TGSTDCSX r4:DXSGTGTC r5:CGXTGXXD r6:SCDTTCDS
#079 Lv05 T22 [combat] reply={"m":8} -> move 8 | tok=893p(384c)+5o 483ms
  r0:XTTSSTTS r1:TSGTDSCS r2:SCGGSDGT r3:TGSDDCSX r4:DXSXGGTC r5:CGXXGXXD r6:SCDSTCDS
#080 Lv05 T23 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=997p(384c)+9o 418ms
  r0:DDXSDDXS r1:XGDGDDTS r2:SSGSSTCT r3:TCGTDSGX r4:DGSGSDSC r5:CGSDDCTD r6:SCDSTCDS
#081 Lv05 T24 [combat] reply={"m":0} -> move 0 | tok=811p(384c)+5o 484ms
  r0:SDTCSTXS r1:XDXGCDTS r2:SSCCSDCT r3:TCXSGTGX r4:DGXTXDSC r5:CGSGSCTD r6:SCSSTCDS
#082 Lv05 T24 [power_draft] reply={"p":1} -> pick 1 | tok=694p(384c)+5o 506ms
#083 Lv06 T01 [combat] reply={"m":1} -> move 1 | tok=917p(384c)+5o 377ms
  r0:TTDSGGXT r1:XTXCCGSD r2:TCDCTCCT r3:CXGXXTGC r4:SXCXCTSS r5:GDTSXGXC r6:CSCTGDSC
#084 Lv06 T02 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=874p(384c)+9o 398ms
  r0:TTDXCTCT r1:XTXSGGXD r2:TCDCTGST r3:CXGXXTGC r4:SXCXCTSS r5:GDTSXGXC r6:CSCTGDSC
#085 Lv06 T03 [combat] reply={"t":0,"m":14} -> tmove 0 14 | tok=971p(384c)+9o 407ms
  r0:TTDCXTCT r1:XTXDDGXD r2:TCDDTGST r3:CXGXDTGC r4:SXCSGTSS r5:GDTSTGXC r6:CSCTGDSC
#086 Lv06 T04 [combat] reply={"m":7} -> move 7 | tok=889p(384c)+5o 484ms
  r0:TCGGSDXT r1:XTCXDGCD r2:TTSCXDXT r3:CCTGTTGC r4:SXCSDGSS r5:GDTSTGXC r6:CSCTDDSC
#087 Lv06 T05 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=857p(384c)+9o 497ms
  r0:CDDTCGDT r1:XCCSTSXD r2:TTSCDGCT r3:CCTGTCTC r4:SXCSGDSS r5:GDTSTGXC r6:CSCTDGSC
#088 Lv06 T06 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=898p(384c)+9o 507ms
  r0:DTGSGGDT r1:CDGXGSXD r2:XCXTDGCT r3:TTDXTCTC r4:SXSXDDSS r5:GDCTGGXC r6:CSCGDGSC
#089 Lv06 T07 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=906p(384c)+9o 477ms
  r0:DTGDGGDT r1:CDGDGSXD r2:XCTSDGCT r3:TTDGTCTC r4:SXSSDDSS r5:GDCTGGXC r6:CSCGDGSC
#090 Lv06 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=905p(384c)+9o 381ms
  r0:DXSSTDDT r1:CTGCGGXD r2:XDGDGSCT r3:TCTDDGTC r4:XTGSTCSS r5:GDCTGGXC r6:CSCGDGSC
#091 Lv06 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=860p(384c)+9o 405ms
  r0:TGSSTXXD r1:DXGCGXXT r2:CTCDSGCT r3:XDSDDCTC r4:XCSSTCSS r5:GDCTGGXC r6:CSCGDGSC
#092 Lv06 T10 [combat] reply={"m":8} -> move 8 | tok=910p(384c)+5o 431ms
  r0:TGSSTCXD r1:DXGCGSXT r2:CTCDSGGT r3:XDSDDTTC r4:XCSSTTSS r5:GDCTGDGC r6:CSCGDGSC
#093 Lv06 T11 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=996p(384c)+9o 485ms
  r0:TGSCDGXD r1:DXGCTXXT r2:CTCSTCGT r3:XDSCGSTC r4:XCSDSGSS r5:GDCSGTGC r6:CSCGDGSC
#094 Lv06 T12 [combat] reply={"m":2} -> move 2 | tok=1020p(384c)+5o 431ms
  r0:TGSCDGTS r1:DXGCDGXX r2:CTCSTXXD r3:XDSCTCGS r4:XCSDGGTD r5:GDCSGTGT r6:CSCGDGST
#095 Lv06 T13 [combat] reply={"m":10} -> move 10 | tok=1155p(384c)+5o 441ms
  r0:TGGXDGTS r1:DXXSDGXX r2:CTXXTXXD r3:XDSGTCGS r4:XCGDGGTD r5:GDCSGTGT r6:CSCGDGST
#096 Lv06 T14 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=998p(384c)+9o 405ms
  r0:TGTSGDTS r1:DXGXDGXX r2:CTXSDGXD r3:XDXXTXGS r4:XCSDTCTD r5:GDCSGTGT r6:CSCGDGST
#097 Lv06 T15 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=955p(384c)+9o 390ms
  r0:TXSGGTCS r1:DGTSDGTX r2:CTGSDGXD r3:XDXXTDTS r4:XCSDTCTD r5:GDCSGTGT r6:CSCGDGST
#098 Lv06 T15 [bounty_draft] reply={"p":1} -> pick 1 | tok=688p(384c)+5o 501ms
#099 Lv07 T01 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=868p(384c)+9o 407ms
  r0:GDGDGCCX r1:CSXDGGXS r2:GTSCCTGD r3:TXSDGTXX r4:GGTDGDGS r5:DDXTSDXX r6:GXXSTXSD
#100 Lv07 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=816p(384c)+9o 395ms
  r0:GDDGDSDS r1:CSXSDCCX r2:GTSGXCXS r3:TXSCXTGD r4:GGTDGTXX r5:DDXTSDGS r6:GXXSTDSD
#101 Lv07 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=763p(384c)+9o 506ms
  r0:GDCXGSDS r1:CTDTDCCX r2:GTXGXCXS r3:TXSCXTGD r4:GGTDGTXX r5:DDXTSDGS r6:GXXSTDSD
#102 Lv07 T04 [combat] reply={"m":2} -> move 2 | tok=897p(384c)+5o 477ms
  r0:SXCXTDTG r1:TSGTCGSG r2:XXDCTXGS r3:SSGGSCDG r4:CDDTCTGS r5:TGCXTCDC r6:DDGCXTDD
#103 Lv07 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=825p(384c)+9o 400ms
  r0:SXCXTDTC r1:TSGTCGSS r2:XXDCTXSD r3:SSGGSCDT r4:CDDTCTGS r5:TGCXTCDC r6:DDGCXTDD
#104 Lv07 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=828p(384c)+9o 402ms
  r0:SXXSTDTC r1:TSGGCGSS r2:XXDDSXSD r3:SSGGSCDT r4:CDDTCTGS r5:TGCXTCDC r6:DDGCXTDD
#105 Lv07 T07 [combat] reply={"m":0} -> move 0 | tok=981p(384c)+5o 488ms
  r0:SSCTCDTC r1:SXSSTCSS r2:TSDDSXSD r3:SSGGSCDT r4:CDDTCTGS r5:TGCXTCDC r6:DDGCXTDD
#106 Lv07 T08 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=853p(384c)+9o 809ms
  r0:TTSSCDTC r1:SDCGTCSS r2:TCCTSXSD r3:SCGGSCDT r4:CDDTCTGS r5:TGCXTCDC r6:DDGCXTDD
#107 Lv07 T09 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=877p(384c)+9o 631ms
  r0:TCDTXTTC r1:SGTXGGSS r2:TXDDTDSD r3:SSXSGCDT r4:CXCGSXGS r5:TDSGSCDC r6:DCCXXTDD
#108 Lv07 T10 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=901p(384c)+9o 470ms
  r0:TCDSTSDC r1:SGTGSGSS r2:TXDSCDSD r3:SSXTDCDT r4:CXCXGXGS r5:TDSDTCDC r6:DCCXXTDD
#109 Lv07 T11 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=881p(384c)+9o 477ms
  r0:TCDSXXDX r1:SGTGTGDC r2:TXDSCDSD r3:SSXTDCDT r4:CXCXGXGS r5:TDSDTCDC r6:DCCXXTDD
#110 Lv07 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=785p(384c)+9o 493ms
  r0:TCDSXGDX r1:SGTGTXGX r2:TXDSCGDC r3:SSXTDCST r4:CXCXGXGS r5:TDSDTCDC r6:DCCXXTDD
```

</details>
