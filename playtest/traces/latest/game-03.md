# Game 03 — DEFEAT @ LV 10

- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 10** (`defeat`, Level `10/15`, Stage `2`)
- **Final Hero:** LV `10` | HP `0/240` | SHD `0` | ATK `38` | Mult `1.3x`
- **Final Powers (2/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] DYNAMITE TOSS` (T2 dynamite, 11g)
- **Bounties Picked (8):** `saloon_tonic`, `iron_sights`, `saloon_tonic`, `iron_sights`, `bandolier_charge`, `bandolier_charge`, `iron_sights`, `iron_sights`
- **Combat Telemetry:** `144` swaps | `42` extra turns | `1807` dmg dealt | `595` dmg taken
- **LLM Usage & Timing:** `153` decisions (`0` fallbacks) | Prompt `111,029` tok (Cached `39,040` tok, `35.2%`) | Completion `1,281` tok | Total `112,310` tok | `111.99s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `tmove 0 5` — (4,0-4,1) 5D +TURN | +1 EXTRA TURN |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `tmove 0 4` — (5,5-5,6) 3X ~18dmg | Dealt 18 dmg |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 50/68hp | `tmove 0 5` — (5,1-6,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; +1 EXTRA TURN |
| 4 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 20/68hp | `tmove 0 0` — (1,0-2,0) 3S | (1,0-2,0) 3S |
| 5 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 20/68hp | `tmove 0 0` — (1,7-2,7) 3C | (1,7-2,7) 3C |
| 6 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 20/68hp | `tmove 0 6` — (3,4-3,5) 4T+3C +TURN | +1 EXTRA TURN |
| 7 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 20/68hp | `tmove 0 0` — (0,1-0,2) 3S | (0,1-0,2) 3S |
| 8 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 20/68hp | `tmove 0 0` — (2,2-2,3) 3S | Dealt 20 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 9 | 1 | `bounty_draft` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 2 (HP 180->210) |
| 10 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `tmove 0 1` — (1,4-2,4) 4S +TURN | Dealt 22 dmg; +1 EXTRA TURN |
| 11 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 65/87hp | `tmove 0 1` — (1,2-1,3) 4C +TURN | +1 EXTRA TURN |
| 12 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 65/87hp | `tmove 0 9` — (5,3-5,4) 3X ~18dmg | Dealt 18 dmg |
| 13 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 47/87hp | `tmove 0 0` — (2,1-2,2) 3D | (2,1-2,2) 3D |
| 14 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 47/87hp | `move 6` — (5,6-5,7) 3D | (5,6-5,7) 3D |
| 15 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 47/87hp | `tmove 0 4` — (2,4-2,5) 3D+3C | Took 11 dmg |
| 16 | 2 | `combat` | 199/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 47/87hp | `tmove 0 0` — (0,7-1,7) 3D | (0,7-1,7) 3D |
| 17 | 2 | `combat` | 199/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 47/87hp | `tmove 0 0` — (0,1-1,1) 3D | (0,1-1,1) 3D |
| 18 | 2 | `combat` | 199/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 47/87hp | `tmove 0 0` — (3,2-3,3) 3C | (3,2-3,3) 3C |
| 19 | 2 | `combat` | 199/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 47/87hp | `tmove 0 0` — (0,1-1,1) 3G +3gold | (0,1-1,1) 3G +3gold |
| 20 | 2 | `combat` | 199/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 47/87hp | `tmove 0 0` — (2,3-2,4) 3S | Took 13 dmg |
| 21 | 2 | `combat` | 186/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 47/87hp | `tmove 0 0` — (0,3-0,4) 3X ~18dmg | Dealt 18 dmg |
| 22 | 2 | `combat` | 186/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 29/87hp | `tmove 0 3` — (2,4-2,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 29 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 23 | 2 | `bounty_draft` | 186/210hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 3 (HP 186->210) |
| 24 | 3 | `combat` | 210/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 3` — (2,5-2,6) 3X ~22dmg | Dealt 22 dmg |
| 25 | 3 | `combat` | 210/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 55/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (1,0-1,1) 3S | (1,0-1,1) 3S |
| 26 | 3 | `combat` | 210/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 55/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,2-0,3) 3C | +1 EXTRA TURN |
| 27 | 3 | `combat` | 210/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 55/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 2` — (2,4-3,4) 3X ~22dmg | Dealt 22 dmg; +1 EXTRA TURN |
| 28 | 3 | `combat` | 210/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 33/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 1` — (0,6-1,6) 3X ~22dmg | Dealt 22 dmg |
| 29 | 3 | `combat` | 210/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 11/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 8` — (4,3-4,4) 3D | Cast SNAP SHOT; Dealt 11 dmg; KO'd DUST DRIFTER |
| 30 | 3 | `combat` | 210/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (1,2-1,3) 3T | +1 EXTRA TURN |
| 31 | 3 | `combat` | 210/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 6` — (4,4-5,4) 3G +3gold | Took 11 dmg |
| 32 | 3 | `combat` | 199/210hp 22atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (0,1-0,2) 3D | Took 15 dmg |
| 33 | 3 | `combat` | 184/210hp 22atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (3,3-3,4) 3X ~22dmg | Dealt 22 dmg |
| 34 | 3 | `combat` | 184/210hp 22atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 55/77hp | `tmove 1 2` — (3,5-4,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 36 dmg |
| 35 | 3 | `combat` | 184/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 19/77hp | `tmove 1 2` — (2,6-3,6) 3S | Took 11 dmg |
| 36 | 3 | `combat` | 173/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 19/77hp | `tmove 1 2` — (2,3-2,4) 5D +TURN | +1 EXTRA TURN |
| 37 | 3 | `combat` | 173/210hp 22atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 19/77hp | `tmove 1 5` — (4,3-4,4) 3G+3T FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 19 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 38 | 3 | `bounty_draft` | 173/210hp 22atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 4 (HP 173->240) |
| 39 | 4 | `combat` | 240/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 8` — (3,2-4,2) 3X ~22dmg+3D | Dealt 79 dmg |
| 40 | 4 | `combat` | 240/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 19/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 8` — (4,2-5,2) 3S | Took 12 dmg |
| 41 | 4 | `combat` | 228/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 19/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 10` — (4,5-5,5) 4S +TURN | +1 EXTRA TURN |
| 42 | 4 | `combat` | 228/240hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 19/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 6` — (4,5-5,5) 3X ~22dmg+3D | Dealt 19 dmg; KO'd CATTLE RUSTLER; Took 27 dmg |
| 43 | 4 | `combat` | 201/240hp 22atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 0` — (4,2-5,2) 3S | (4,2-5,2) 3S |
| 44 | 4 | `combat` | 201/240hp 22atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 2` — (3,3-4,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 36 dmg; Took 11 dmg |
| 45 | 4 | `combat` | 190/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 45/81hp | `tmove 1 6` — (4,4-5,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 46 | 4 | `combat` | 190/240hp 22atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 45/81hp | `tmove 1 7` — (5,0-5,1) 4T +TURN | +1 EXTRA TURN |
| 47 | 4 | `combat` | 190/240hp 22atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 45/81hp | `tmove 1 3` — (1,2-2,2) 3G+3C FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 36 dmg |
| 48 | 4 | `combat` | 190/240hp 22atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 9/81hp | `move 0` — (1,5-2,5) 3D | (1,5-2,5) 3D |
| 49 | 4 | `combat` | 190/240hp 22atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 9/81hp | `tmove 1 0` — (0,5-0,6) 3G +3gold | Took 11 dmg |
| 50 | 4 | `combat` | 179/240hp 22atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 9/81hp | `tmove 1 0` — (0,4-1,4) 3D | Took 11 dmg |
| 51 | 4 | `combat` | 168/240hp 22atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 9/81hp | `tmove 1 7` — (6,4-6,5) 3D | (6,4-6,5) 3D |
| 52 | 4 | `combat` | 168/240hp 22atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 9/81hp | `tmove 1 4` — (4,5-5,5) 3X ~22dmg | Dealt 9 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 53 | 4 | `bounty_draft` | 168/240hp 22atk · [0]SNAP SHOT(T1 4/6) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 5 (HP 168->216) |
| 54 | 5 | `combat` | 216/240hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 2` — [target 1] (1,2-1,3) 4X ~38dmg +TURN | Targeted [1] CATTLE RUSTLER; Dealt 38 dmg; +1 EXTRA TURN |
| 55 | 5 | `combat` | 216/240hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 65/103hp | `tmove 1 5` — (5,4-6,4) 3S | (5,4-6,4) 3S |
| 56 | 5 | `combat` | 216/240hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 65/103hp | `tmove 1 4` — (3,2-4,2) 3D | Took 14 dmg |
| 57 | 5 | `combat` | 202/240hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 65/103hp | `tmove 1 4` — (5,2-5,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 43 dmg; Took 14 dmg |
| 58 | 5 | `combat` | 188/240hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 22/103hp | `tmove 1 0` — (0,3-0,4) 3C | (0,3-0,4) 3C |
| 59 | 5 | `combat` | 188/240hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 22/103hp | `tmove 1 0` — (0,3-1,3) 3T | (0,3-1,3) 3T |
| 60 | 5 | `combat` | 188/240hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 22/103hp | `tmove 1 1` — (2,0-2,1) 4C +TURN | +1 EXTRA TURN |
| 61 | 5 | `combat` | 188/240hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 22/103hp | `tmove 1 4` — (3,3-4,3) 3G +3gold | (3,3-4,3) 3G +3gold |
| 62 | 5 | `combat` | 188/240hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 22/103hp | `tmove 1 2` — (2,2-3,2) 3X ~26dmg | Dealt 22 dmg; KO'd CATTLE RUSTLER; +1 EXTRA TURN |
| 63 | 5 | `combat` | 188/240hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 1` — (0,3-1,3) 3X ~26dmg | Cast SNAP SHOT; Dealt 69 dmg |
| 64 | 5 | `combat` | 188/240hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 72/141hp | `tmove 0 0` — (2,4-2,5) 3S | +1 EXTRA TURN |
| 65 | 5 | `combat` | 188/240hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 72/141hp | `tmove 0 0` — (1,3-2,3) 3X ~26dmg | Dealt 26 dmg |
| 66 | 5 | `combat` | 188/240hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 46/141hp | `tmove 0 5` — (3,3-3,4) 3D | (3,3-3,4) 3D |
| 67 | 5 | `combat` | 188/240hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 46/141hp | `tmove 0 2` — (4,4-4,5) 3D | Took 15 dmg |
| 68 | 5 | `combat` | 173/240hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 46/141hp | `tmove 0 0` — (0,3-1,3) 3T | (0,3-1,3) 3T |
| 69 | 5 | `combat` | 173/240hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 46/141hp | `tmove 0 3` — (2,1-2,2) 4X ~38dmg +TURN | Dealt 38 dmg; +1 EXTRA TURN |
| 70 | 5 | `combat` | 173/240hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 8/141hp | `move 10` — (5,3-6,3) 4D +TURN | +1 EXTRA TURN |
| 71 | 5 | `combat` | 173/240hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 8/141hp | `tmove 0 1` — (2,2-3,2) 3D | Took 18 dmg |
| 72 | 5 | `combat` | 155/240hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 8/141hp | `move 0` — (0,1-1,1) 3C | Took 15 dmg |
| 73 | 5 | `combat` | 140/240hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 8/141hp | `move 2` — (0,6-0,7) 3G+3C +3gold | (0,6-0,7) 3G+3C +3gold |
| 74 | 5 | `combat` | 140/240hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 8/141hp | `tmove 0 2` — (3,1-3,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 8 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 75 | 5 | `power_draft` | 140/240hp 26atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 0` — Drafted DYNAMITE TOSS (T2 dynamite) | Drafted DYNAMITE TOSS (T2 dynamite); Started Lv 6 (HP 140->188) |
| 76 | 6 | `combat` | 188/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 1 1` — [target 1] (3,4-3,5) 3X ~26dmg | Targeted [1] DUST DRIFTER; Dealt 26 dmg; Took 20 dmg |
| 77 | 6 | `combat` | 168/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]DUST OUTLAW 113/113hp (0/9) · [1]*DUST DRIFTER 64/90hp | `tmove 1 0` — (4,2-5,2) 3S | +1 EXTRA TURN |
| 78 | 6 | `combat` | 168/240hp 26atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 0/11) | [0]DUST OUTLAW 113/113hp (0/9) · [1]*DUST DRIFTER 64/90hp | `tmove 1 1` — (5,4-6,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 43 dmg |
| 79 | 6 | `combat` | 168/240hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 0/11) | [0]DUST OUTLAW 113/113hp (3/9) · [1]*DUST DRIFTER 21/90hp | `tmove 1 2` — (3,3-3,4) 3S | +1 EXTRA TURN |
| 80 | 6 | `combat` | 168/240hp 26atk · [0]SNAP SHOT(T1 5/6), [1]DYNAMITE TOSS(T2 0/11) | [0]DUST OUTLAW 113/113hp (3/9) · [1]*DUST DRIFTER 21/90hp | `tmove 1 2` — (1,1-1,2) 3X ~26dmg | Dealt 21 dmg; KO'd DUST DRIFTER; +1 EXTRA TURN |
| 81 | 6 | `combat` | 168/240hp 26atk · [0]SNAP SHOT(T1 5/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DUST OUTLAW 113/113hp (3/9) | `tmove 0 1` — (1,3-2,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 43 dmg |
| 82 | 6 | `combat` | 168/240hp 26atk · [0]SNAP SHOT(T1 2/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DUST OUTLAW 70/113hp (3/9) | `move 3` — (2,3-3,3) 4T +TURN | +1 EXTRA TURN |
| 83 | 6 | `combat` | 168/240hp 26atk · [0]SNAP SHOT(T1 2/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DUST OUTLAW 70/113hp (3/9) | `tmove 0 3` — (2,1-3,1) 4D +TURN +4dynamite | +1 EXTRA TURN |
| 84 | 6 | `combat` | 168/240hp 26atk · [0]SNAP SHOT(T1 2/6), [1]DYNAMITE TOSS(T2 4/11) | [0]*DUST OUTLAW 70/113hp (3/9) | `tmove 0 1` — (0,1-1,1) 4X ~38dmg +TURN | Dealt 38 dmg; +1 EXTRA TURN |
| 85 | 6 | `combat` | 168/240hp 26atk · [0]SNAP SHOT(T1 2/6), [1]DYNAMITE TOSS(T2 4/11) | [0]*DUST OUTLAW 32/113hp (3/9) | `tmove 0 3` — (1,5-2,5) 3X ~26dmg | Dealt 26 dmg |
| 86 | 6 | `combat` | 168/240hp 26atk · [0]SNAP SHOT(T1 2/6), [1]DYNAMITE TOSS(T2 4/11) | [0]*DUST OUTLAW 6/113hp (6/9) | `tmove 0 0` — (0,0-0,1) 3T | (0,0-0,1) 3T |
| 87 | 6 | `combat` | 168/240hp 26atk · [0]SNAP SHOT(T1 2/6), [1]DYNAMITE TOSS(T2 4/11) | [0]*DUST OUTLAW 6/113hp (6/9) | `tmove 0 6` — (2,6-3,6) 4T +TURN | +1 EXTRA TURN |
| 88 | 6 | `combat` | 168/240hp 26atk · [0]SNAP SHOT(T1 2/6), [1]DYNAMITE TOSS(T2 4/11) | [0]*DUST OUTLAW 6/113hp (6/9) | `tmove 0 4` — (3,3-3,4) 4C +TURN | +1 EXTRA TURN |
| 89 | 6 | `combat` | 168/240hp 26atk · [0]SNAP SHOT(T1 2/6), [1]DYNAMITE TOSS(T2 4/11) | [0]*DUST OUTLAW 6/113hp (6/9) | `tmove 0 0` — (1,5-2,5) 3X ~26dmg | Dealt 6 dmg; KO'd DUST OUTLAW; Cleared Lv 6 -> bounty_draft |
| 90 | 6 | `bounty_draft` | 168/240hp 26atk · [0]SNAP SHOT(T1 2/6), [1]DYNAMITE TOSS(T2 4/11) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 7 (HP 168->228) |
| 91 | 7 | `combat` | 228/240hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 11` — (4,6-5,6) 4S +TURN | +1 EXTRA TURN |
| 92 | 7 | `combat` | 228/240hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 6` — (1,3-2,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 93 | 7 | `combat` | 228/240hp 28atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 10` — (4,3-5,3) 3X ~28dmg+3D +3dynamite | Dealt 62 dmg; Took 15 dmg |
| 94 | 7 | `combat` | 213/240hp 28atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*RATTLER BANDIT 66/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 0` — (0,1-1,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 53 dmg |
| 95 | 7 | `combat` | 213/240hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*RATTLER BANDIT 13/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 3` — (2,1-2,2) 3X ~28dmg+3T | Dealt 13 dmg; KO'd RATTLER BANDIT |
| 96 | 7 | `combat` | 213/240hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 3/11) | [1]*DUST OUTLAW 118/118hp (3/9) | `tmove 1 3` — (3,4-3,5) 3X ~28dmg | Dealt 28 dmg |
| 97 | 7 | `combat` | 213/240hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 3/11) | [1]*DUST OUTLAW 90/118hp (3/9) | `tmove 1 9` — (3,3-3,4) 5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 53 dmg; +1 EXTRA TURN |
| 98 | 7 | `combat` | 213/240hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [1]*DUST OUTLAW 37/118hp (3/9) | `tmove 1 2` — (3,4-3,5) 3D +3dynamite | (3,4-3,5) 3D +3dynamite |
| 99 | 7 | `combat` | 213/240hp 28atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 6/11) | [1]*DUST OUTLAW 37/118hp (3/9) | `tmove 1 0` — (2,4-3,4) 3S | (2,4-3,4) 3S |
| 100 | 7 | `combat` | 213/240hp 28atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 6/11) | [1]*DUST OUTLAW 37/118hp (6/9) | `tmove 1 2` — (2,4-3,4) 4T +TURN | +1 EXTRA TURN |
| 101 | 7 | `combat` | 213/240hp 28atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 6/11) | [1]*DUST OUTLAW 37/118hp (6/9) | `tmove 1 8` — (5,3-5,4) 3S | (5,3-5,4) 3S |
| 102 | 7 | `combat` | 213/240hp 28atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 6/11) | [1]*DUST OUTLAW 37/118hp (6/9) | `tmove 1 0` — (0,3-0,4) 3C | Took 15 dmg |
| 103 | 7 | `combat` | 198/240hp 28atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 6/11) | [1]*DUST OUTLAW 37/118hp (6/9) | `tmove 1 0` — (0,2-0,3) 3D +3dynamite | (0,2-0,3) 3D +3dynamite |
| 104 | 7 | `combat` | 198/240hp 28atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 9/11) | [1]*DUST OUTLAW 37/118hp (6/9) | `tmove 1 1` — (1,2-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 37 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 105 | 7 | `bounty_draft` | 198/240hp 28atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 9/11) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 8 (HP 198->240) |
| 106 | 8 | `combat` | 240/240hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 2` — (0,4-1,4) 3S | (0,4-1,4) 3S |
| 107 | 8 | `combat` | 240/240hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 1` — (1,0-1,1) 4G +TURN +4gold | +1 EXTRA TURN |
| 108 | 8 | `combat` | 240/240hp 30atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (0,1-0,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 64 dmg |
| 109 | 8 | `combat` | 240/240hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 76/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (0,4-0,5) 3T | (0,4-0,5) 3T |
| 110 | 8 | `combat` | 240/240hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 76/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 1` — (2,2-3,2) 4T +TURN | +1 EXTRA TURN |
| 111 | 8 | `combat` | 240/240hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 76/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (2,4-3,4) 3D +3dynamite | (2,4-3,4) 3D +3dynamite |
| 112 | 8 | `combat` | 240/240hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 76/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 6` — (2,3-3,3) 3S | Took 17 dmg |
| 113 | 8 | `combat` | 223/240hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 76/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 1` — (1,4-1,5) 3D +3dynamite | Took 17 dmg |
| 114 | 8 | `combat` | 206/240hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 6/11) | [0]*DYNAMITE KID 76/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (1,2-1,3) 3S | (1,2-1,3) 3S |
| 115 | 8 | `combat` | 206/240hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 6/11) | [0]*DYNAMITE KID 76/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 0` — (3,2-4,2) 3D +3dynamite | +1 EXTRA TURN |
| 116 | 8 | `combat` | 206/240hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 9/11) | [0]*DYNAMITE KID 76/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 0` — (1,2-1,3) 3S | (1,2-1,3) 3S |
| 117 | 8 | `combat` | 206/240hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 9/11) | [0]*DYNAMITE KID 76/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 0` — (1,5-1,6) 3D FIRE:DYNAMITE_TOSS | Cast DYNAMITE TOSS; Dealt 76 dmg; KO'd DYNAMITE KID; Took 39 dmg |
| 118 | 8 | `combat` | 167/240hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 1/11) | [1]*DUST OUTLAW 124/124hp (3/9) | `tmove 1 1` — (0,6-1,6) 3G+3S +3gold | (0,6-1,6) 3G+3S +3gold |
| 119 | 8 | `combat` | 167/240hp 30atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 1/11) | [1]*DUST OUTLAW 124/124hp (3/9) | `tmove 1 1` — (2,3-3,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 64 dmg; Took 16 dmg |
| 120 | 8 | `combat` | 151/240hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 1/11) | [1]*DUST OUTLAW 60/124hp (3/9) | `move 4` — (2,4-3,4) 5S +TURN | Dealt 36 dmg; +1 EXTRA TURN |
| 121 | 8 | `combat` | 151/240hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 1/11) | [1]*DUST OUTLAW 24/124hp (3/9) | `tmove 1 1` — (1,1-2,1) 3D +3dynamite | (1,1-2,1) 3D +3dynamite |
| 122 | 8 | `combat` | 151/240hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 4/11) | [1]*DUST OUTLAW 24/124hp (3/9) | `tmove 1 10` — (5,6-6,6) 3S | (5,6-6,6) 3S |
| 123 | 8 | `combat` | 151/240hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 4/11) | [1]*DUST OUTLAW 24/124hp (3/9) | `tmove 1 4` — (1,5-1,6) 4G +TURN +4gold | +1 EXTRA TURN |
| 124 | 8 | `combat` | 151/240hp 30atk · [0]SNAP SHOT(T1 5/6), [1]DYNAMITE TOSS(T2 4/11) | [1]*DUST OUTLAW 24/124hp (3/9) | `tmove 1 0` — (0,1-1,1) 3T | Took 16 dmg |
| 125 | 8 | `combat` | 135/240hp 30atk · [0]SNAP SHOT(T1 5/6), [1]DYNAMITE TOSS(T2 4/11) | [1]*DUST OUTLAW 24/124hp (3/9) | `tmove 1 0` — (0,1-1,1) 3T | Dealt 24 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 126 | 8 | `bounty_draft` | 135/240hp 30atk · [0]SNAP SHOT(T1 5/6), [1]DYNAMITE TOSS(T2 9/11) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 9 (HP 135->183) |
| 127 | 9 | `combat` | 183/240hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 0` — (0,2-1,2) 3X ~34dmg | Dealt 34 dmg; Took 17 dmg |
| 128 | 9 | `combat` | 166/240hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 112/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 1` — (2,5-2,6) 3D +3dynamite | (2,5-2,6) 3D +3dynamite |
| 129 | 9 | `combat` | 166/240hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 112/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 0` — (1,3-2,3) 3T | (1,3-2,3) 3T |
| 130 | 9 | `combat` | 166/240hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 112/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `move 4` — (2,1-2,2) 4G +TURN +4gold | +1 EXTRA TURN |
| 131 | 9 | `combat` | 166/240hp 34atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 112/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 6` — (1,6-1,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 73 dmg; Took 17 dmg |
| 132 | 9 | `combat` | 149/240hp 34atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 39/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 0` — (0,1-0,2) 3T | Enemy cast DYNAMITE KID: TNT TOSS; Took 25 dmg |
| 133 | 9 | `combat` | 124/240hp 34atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 39/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 2` — (2,1-2,2) 3X ~34dmg | Dealt 34 dmg; +1 EXTRA TURN |
| 134 | 9 | `combat` | 124/240hp 34atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 5/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 1` — (1,1-1,2) 3D +3dynamite | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 135 | 9 | `combat` | 106/240hp 34atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 6/11) | [0]*DYNAMITE KID 5/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 4` — (5,6-5,7) 3X ~34dmg | Dealt 53 dmg; KO'd DYNAMITE KID |
| 136 | 9 | `combat` | 106/240hp 34atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 6/11) | [1]*RATTLER BANDIT 92/140hp (3/8) | `tmove 1 6` — (3,6-3,7) 4S +TURN | +1 EXTRA TURN |
| 137 | 9 | `combat` | 106/240hp 34atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 6/11) | [1]*RATTLER BANDIT 92/140hp (3/8) | `tmove 1 3` — (3,6-3,7) 3X ~34dmg | Dealt 34 dmg |
| 138 | 9 | `combat` | 106/240hp 34atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 6/11) | [1]*RATTLER BANDIT 58/140hp (6/8) | `tmove 1 3` — (3,5-3,6) 4T +TURN | +1 EXTRA TURN |
| 139 | 9 | `combat` | 106/240hp 34atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 6/11) | [1]*RATTLER BANDIT 58/140hp (6/8) | `tmove 1 2` — (2,6-2,7) 3D +3dynamite | (2,6-2,7) 3D +3dynamite |
| 140 | 9 | `combat` | 106/240hp 34atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 9/11) | [1]*RATTLER BANDIT 58/140hp (6/8) | `tmove 1 1` — (4,3-5,3) 3D FIRE:DYNAMITE_TOSS | Dealt 58 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 141 | 9 | `bounty_draft` | 106/240hp 34atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 12/11) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 10 (HP 106->154) |
| 142 | 10 | `combat` | 154/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 5` — (5,0-6,0) 3X ~38dmg | Dealt 38 dmg |
| 143 | 10 | `combat` | 154/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*CANYON BRUTE 181/219hp (3/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 8` — (5,5-6,5) 3S | (5,5-6,5) 3S |
| 144 | 10 | `combat` | 154/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*CANYON BRUTE 181/219hp (3/10) · [1]RATTLER BANDIT 146/146hp (3/8) | `move 4` — (1,0-1,1) 4T +TURN | +1 EXTRA TURN |
| 145 | 10 | `combat` | 154/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*CANYON BRUTE 181/219hp (3/10) · [1]RATTLER BANDIT 146/146hp (3/8) | `move 6` — (3,0-3,1) 3X ~38dmg | Dealt 38 dmg |
| 146 | 10 | `combat` | 154/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*CANYON BRUTE 143/219hp (6/10) · [1]RATTLER BANDIT 146/146hp (3/8) | `tmove 0 8` — (4,3-4,4) 3D +3dynamite | Enemy cast CANYON BRUTE: HEAVY BLAST, RATTLER BANDIT: VENOM SHOT; Took 74 dmg |
| 147 | 10 | `combat` | 80/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 1/11) | [0]*CANYON BRUTE 143/219hp (3/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 3` — (3,2-4,2) 4S +TURN | +1 EXTRA TURN |
| 148 | 10 | `combat` | 80/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 1/11) | [0]*CANYON BRUTE 143/219hp (3/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 2` — (1,4-2,4) 3D +3dynamite | (1,4-2,4) 3D +3dynamite |
| 149 | 10 | `combat` | 80/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 4/11) | [0]*CANYON BRUTE 143/219hp (3/10) · [1]RATTLER BANDIT 146/146hp (6/8) | `tmove 1 10` — [target 1] (5,6-6,6) 5T +TURN | Targeted [1] RATTLER BANDIT; +1 EXTRA TURN |
| 150 | 10 | `combat` | 80/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 4/11) | [0]CANYON BRUTE 143/219hp (3/10) · [1]*RATTLER BANDIT 146/146hp (6/8) | `tmove 1 0` — (1,3-1,4) 3C | (1,3-1,4) 3C |
| 151 | 10 | `combat` | 80/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 4/11) | [0]CANYON BRUTE 143/219hp (6/10) · [1]*RATTLER BANDIT 146/146hp (6/8) | `tmove 1 1` — (4,2-5,2) 3T | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 36 dmg |
| 152 | 10 | `combat` | 44/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 4/11) | [0]CANYON BRUTE 143/219hp (9/10) · [1]*RATTLER BANDIT 146/146hp (0/8) | `tmove 0 7` — [target 0] (4,4-5,4) 3D +3dynamite | Targeted [0] CANYON BRUTE; Enemy cast CANYON BRUTE: HEAVY BLAST; Took 28 dmg |
| 153 | 10 | `combat` | 16/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 5/11) | [0]*CANYON BRUTE 143/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 1 0` — [target 1] (0,3-0,4) 3S | Targeted [1] RATTLER BANDIT; Took 16 dmg; Defeated on Lv 10 |

<details>
<summary>Board States & Raw JSON Replies by Turn (153 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=766p(0c)+9o 579ms
  r0:DGSSGTGS r1:TSTSGTDC r2:SDXCDSGT r3:DDXGXCSC r4:DXCDCXDC r5:GDDSSTXG r6:SDGGSXGD
#002 Lv01 T02 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=664p(256c)+9o 945ms
  r0:DCSSGTGS r1:TDTSGTDC r2:STXCDSGT r3:DCXGXCSC r4:XSCDCXDC r5:GGDSSTXG r6:SSGGSXGD
#003 Lv01 T03 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=692p(256c)+9o 895ms
  r0:DSSDTTGS r1:TCSGCTDC r2:SDTSTDGT r3:DTXSDCSC r4:XSXGXTDC r5:GGDDCTTG r6:SSGGSCGD
#004 Lv01 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=652p(256c)+9o 716ms
  r0:DGGDCCGS r1:TSSDCTDC r2:SCSGTDGT r3:DDTSDCSC r4:XTXSXTDC r5:GSXGCTTG r6:SSDDSCGD
#005 Lv01 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=634p(384c)+9o 721ms
  r0:CSGXCCGS r1:DTCDCTDC r2:TCSDTDGT r3:DDTSDCSC r4:XTXSXTDC r5:GSXGCTTG r6:SSDDSCGD
#006 Lv01 T06 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=721p(256c)+9o 576ms
  r0:CSGSTGGT r1:DTCXCCDG r2:TCSDCTGT r3:DDTSTCSS r4:XTXSXTDT r5:GSXGCTTG r6:SSDDSCGD
#007 Lv01 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=697p(256c)+9o 625ms
  r0:CSGSSCGT r1:DTCXSGDG r2:TCSDTDGT r3:DDTSTDSS r4:XTXSXGDT r5:GSXGCCTG r6:SSDDSCGD
#008 Lv01 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=635p(256c)+9o 604ms
  r0:CGSDXCCT r1:DTCXSCXG r2:TCSDTTXT r3:DDTSTCCS r4:XTXSXGDT r5:GSXGCCTG r6:SSDDSCGD
#009 Lv01 T08 [bounty_draft] reply={"p":1} -> pick 1 | tok=550p(256c)+5o 692ms
#010 Lv02 T01 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=829p(256c)+9o 1051ms
  r0:TTGCXDCD r1:XDSSXSXD r2:XCCGSCGG r3:CTCXCGDC r4:GCTGTTDS r5:GXXGXTTD r6:SSGCSXCS
#011 Lv02 T02 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=849p(256c)+9o 525ms
  r0:TTCDTCCD r1:XDGCTDXD r2:XCCGDCGG r3:CTCXCGDC r4:GCTGTTDS r5:GXXGXTTD r6:SSGCSXCS
#012 Lv02 T03 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=779p(256c)+9o 617ms
  r0:TTGDTCCD r1:XDGGTDXD r2:XCSGDCGG r3:CTSXCGDC r4:GCTGTTDS r5:GXXGXTTD r6:SSGCSXCS
#013 Lv02 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=685p(256c)+9o 880ms
  r0:TGDSTCCD r1:XTDGTDXD r2:XDGCDCGG r3:CCSXCGDC r4:GTSXTTDS r5:GCTGGTTD r6:SSGCSXCS
#014 Lv02 T05 [combat] reply={"m":6} -> move 6 | tok=683p(256c)+5o 707ms
  r0:TGDSTCCD r1:XDDSTDXD r2:XGGCDCGG r3:CCDXCGDC r4:GTXXTTDS r5:GCTGGTTD r6:SSGCSXCS
#015 Lv02 T06 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=703p(256c)+9o 866ms
  r0:TGDSCTCD r1:XDDSCDXC r2:XGGCDCGD r3:CCDXGDSD r4:GTXXDTXS r5:GCTGGTGT r6:SSGCSXCS
#016 Lv02 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=654p(256c)+9o 627ms
  r0:TGDSGDCD r1:XDDSTSXC r2:XGGCTTGD r3:CCDGSCSD r4:GTXXDDXS r5:GCTGGSGT r6:SSGCSXCS
#017 Lv02 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=680p(256c)+9o 702ms
  r0:TGDDCDCS r1:XDDSGDXG r2:XGGSTSGX r3:CCDCTTSC r4:GTXGSCXS r5:GCTXDDST r6:SSGCSXCS
#018 Lv02 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=619p(256c)+9o 748ms
  r0:TSTGCDGS r1:XGDSGDSG r2:XGGSTSCX r3:CCDCTTCC r4:GTXGSCXX r5:GCTXDDGT r6:SSGCSXCS
#019 Lv02 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=659p(256c)+9o 690ms
  r0:DGXGCDGS r1:GCGSGDSG r2:TSDSTSCX r3:XGDDTTCC r4:XTXGSCXX r5:GCTXDDGT r6:SSGCSXCS
#020 Lv02 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=589p(256c)+9o 732ms
  r0:DXXGCDCS r1:DCXSGDXG r2:TSDSTSSX r3:XGDDTTGC r4:XTXGSXSX r5:GCTXDDGT r6:SSGCSXCS
#021 Lv02 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=641p(256c)+9o 803ms
  r0:DXXGXDDT r1:DCXSCSDS r2:TSDTGDCG r3:XGDDTTGC r4:XTXGSXSX r5:GCTXDDGT r6:SSGCSXCS
#022 Lv02 T13 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=662p(256c)+9o 672ms
  r0:DCCSGCCG r1:DCXSCDXT r2:TSDTGCGG r3:XGDDTTGC r4:XTXGSXSX r5:GCTXDDGT r6:SSGCSXCS
#023 Lv02 T13 [bounty_draft] reply={"p":1} -> pick 1 | tok=550p(256c)+5o 669ms
#024 Lv03 T01 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=691p(256c)+9o 657ms
  r0:GXCTXTSG r1:GSDTCCXC r2:SCCDSXGG r3:SSXGXTXS r4:DDCGSCGD r5:CTTDXSXD r6:XGGDTTDS
#025 Lv03 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=652p(256c)+9o 706ms
  r0:GXCTCTDD r1:GSDTXTXT r2:SCCDSGXC r3:SSXGXTSC r4:DDCGSCGG r5:CTTDXSXT r6:XGGDTTSS
#026 Lv03 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=666p(256c)+9o 749ms
  r0:SXCTCCTC r1:GGDTXTDD r2:XCCDSTXT r3:GSXGXGXC r4:DDCGSTSC r5:CTTDXCGG r6:XGGDTTXT
#027 Lv03 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=665p(256c)+9o 708ms
  r0:SXTDXCXC r1:GGDTXSDD r2:XCCDSGXT r3:GSXGXGXC r4:DDCGSTSC r5:CTTDXCGG r6:XGGDTTXT
#028 Lv03 T05 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=773p(256c)+9o 479ms
  r0:SXTDXCXC r1:GGDTDSDD r2:XCCDGGXT r3:GSXGCGXC r4:DDCGDTSC r5:CTTDXCGG r6:XGGDTTXT
#029 Lv03 T06 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=751p(256c)+9o 797ms
  r0:SXTGXCSC r1:GGDSTSCD r2:XCCXGGCT r3:GSXGCGDC r4:DDCGDTSC r5:CTTDXCGG r6:XGGDTTXT
#030 Lv03 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=691p(256c)+9o 796ms
  r0:SDSCDCXC r1:GXTDGGSD r2:XGDTXCCT r3:GCCTTSCC r4:DSXGCGDC r5:CDCSGTSG r6:XTTXXCGX
#031 Lv03 T08 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=706p(256c)+9o 595ms
  r0:SDGCDCXC r1:GDSXGGSD r2:XXDDXCCT r3:GGDDTSCC r4:DSXGCGDC r5:CDCSGTSG r6:XTTXXCGX
#032 Lv03 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=630p(256c)+9o 679ms
  r0:CCDXXGGS r1:SDGTTSXC r2:GDSSGCSD r3:GGDSXGCT r4:DSXCTSDC r5:CDCSCTSG r6:XTTXXCGX
#033 Lv03 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=628p(256c)+9o 802ms
  r0:DSSCDGSS r1:CDXXGGXC r2:SSCXDSSD r3:GGCTXCCT r4:DSSTTGDC r5:CDDCGSSG r6:XTTXXCGX
#034 Lv03 T11 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=646p(256c)+9o 629ms
  r0:DSSXCXCS r1:CDXTDGSC r2:SSCDGGXD r3:GGCTDSST r4:DSSTTGDC r5:CDDCGSSG r6:XTTXXCGX
#035 Lv03 T12 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=685p(256c)+9o 569ms
  r0:DSSDCGSS r1:CDXDDCSC r2:SSCSGXXD r3:GGCXDXST r4:DSSDTSDC r5:CDDCGSSG r6:XTTXXCGX
#036 Lv03 T13 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=704p(256c)+9o 941ms
  r0:DSSDGDCS r1:CDXDCGTC r2:SSCSDCDD r3:GGCDGXXT r4:DSSDTSDC r5:CDDCGSSG r6:XTTXXCGX
#037 Lv03 T14 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=695p(256c)+9o 643ms
  r0:TXXTSDCS r1:CSSCCGTC r2:SDXTSCDD r3:GSCTGXXT r4:DGCGTSDC r5:CDDCGSSG r6:XTTXXCGX
#038 Lv03 T14 [bounty_draft] reply={"p":1} -> pick 1 | tok=550p(256c)+5o 1088ms
#039 Lv04 T01 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=850p(256c)+9o 1200ms
  r0:SDSXCXDD r1:SGCSXCTX r2:CXXDSGTG r3:TXDXSCDT r4:TTXSGCSD r5:CTDTXTGS r6:XXDDXDDC
#040 Lv04 T02 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=756p(256c)+9o 703ms
  r0:DTCSSXDD r1:STSGDXDX r2:SDTSCCTG r3:CGTDSGTT r4:TXXSSCDD r5:TTSTGCSS r6:CTCXXTGC
#041 Lv04 T03 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=804p(256c)+9o 500ms
  r0:DXXSCSDX r1:DTCTGXDX r2:STGDGXTG r3:SDGGDDTT r4:CGCSGSDD r5:TXSDSXSS r6:CTCXGTGC
#042 Lv04 T04 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=730p(256c)+9o 1083ms
  r0:DXDGSCTD r1:DTXSGCDX r2:STCTCXDX r3:SDGDGXTG r4:CGCSDDTT r5:TXSDGXDD r6:CTCXGTGC
#043 Lv04 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=612p(256c)+9o 792ms
  r0:DXDGSSXG r1:DTXGCGDG r2:STCSSXTS r3:SDGTTDDC r4:CGCSSCGS r5:TXSDGCTD r6:CTCXCTGC
#044 Lv04 T06 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=675p(256c)+9o 756ms
  r0:DXGSCDXG r1:DTDTDGDG r2:STXGSTTS r3:SDCGCSDC r4:CGGTTGGS r5:TXCDGXTD r6:CTCXTDGC
#045 Lv04 T07 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=769p(256c)+9o 702ms
  r0:DSSGCDXG r1:DXCGDGDG r2:SXGSSTTS r3:STCTCSDC r4:CTCGTGGS r5:TDGTGXTD r6:CTDDTDGC
#046 Lv04 T08 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=788p(256c)+9o 992ms
  r0:DSSTGXGG r1:DXCGCDXG r2:SXGGDGDS r3:STCSSTTC r4:CTCTCSDS r5:TDGTTXTD r6:CTDDTDGC
#047 Lv04 T09 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=826p(256c)+9o 652ms
  r0:DDSTGXGG r1:DGCGCDXG r2:STGGDGDS r3:SCCSSTTC r4:CSCTCSDS r5:DXGTTXTD r6:CXDDTDGC
#048 Lv04 T10 [combat] reply={"m":0} -> move 0 | tok=767p(256c)+5o 641ms
  r0:DCXCXGXC r1:DDXTCDXG r2:STGGDGDS r3:SCGSSTTC r4:CSSTCSDS r5:DXGTTXTD r6:CXDDTDGC
#049 Lv04 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=660p(256c)+9o 764ms
  r0:CSDGGSGC r1:DCXCSSXG r2:STXTCGXS r3:SCGSDTTC r4:CSSCXSDS r5:DXGTCXTD r6:CXDDSDGC
#050 Lv04 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=657p(256c)+9o 587ms
  r0:CSDGDCGC r1:DCXCGDDG r2:STXTCGXS r3:SCGSDTTC r4:CSSCXSDS r5:DXGTCXTD r6:CXDDSDGC
#051 Lv04 T13 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=701p(256c)+9o 740ms
  r0:CSDGDXCT r1:DCXCSCTC r2:STXTCCXS r3:SCGSDTTC r4:CSSCXSDS r5:DXGTCXTD r6:CXDDSDGC
#052 Lv04 T14 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=661p(256c)+9o 620ms
  r0:CSTGXGCT r1:DCDGDDTC r2:STXCSXXS r3:SCXTTXTC r4:CSGSDSDS r5:DXSCXXTD r6:CXGTCSGC
#053 Lv04 T14 [bounty_draft] reply={"p":0} -> pick 0 | tok=550p(256c)+5o 696ms
#054 Lv05 T01 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=722p(256c)+9o 921ms
  r0:TCXCXCXG r1:CTGXDTGG r2:XSXGGCST r3:GCXDTDDS r4:XDTXTCTC r5:GCGSDSXX r6:CDTGSCDG
#055 Lv05 T02 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=693p(256c)+9o 688ms
  r0:TCXCXCXG r1:CTCGDTGG r2:XSDGGCST r3:GCGDTDDS r4:XDTXTCTC r5:GCGSDSXX r6:CDTGSCDG
#056 Lv05 T03 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=671p(256c)+9o 477ms
  r0:TCSCCSCG r1:CTXGCDGG r2:XSXCDSXT r3:GCDGTCGS r4:XDTDXDSC r5:GCGXTCXX r6:CDTGDTDG
#057 Lv05 T04 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=692p(256c)+9o 1064ms
  r0:TGCSCSCG r1:CCXCCDGG r2:XTGGDSXT r3:GSSCTCGS r4:XCTGXDSC r5:GCGXTCXX r6:CDTGDTDG
#058 Lv05 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=670p(256c)+9o 682ms
  r0:CDTCGSCG r1:TCTGCDGG r2:CSCDCSXT r3:TGXTDCGS r4:CCGCXDSC r5:GSXGTCXX r6:CDTCDTDG
#059 Lv05 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=669p(256c)+9o 1154ms
  r0:CDTTCDCG r1:TCTGTSGG r2:CSCGXSXT r3:TGXTDCGS r4:CCGCXDSC r5:GSXGTCXX r6:CDTCDTDG
#060 Lv05 T07 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=699p(256c)+9o 576ms
  r0:CSDSGDCG r1:CDXGCSGG r2:TCTGXSXT r3:CSCTDCGS r4:TGXGXDSC r5:GSXGTCXX r6:CDTCDTDG
#061 Lv05 T08 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=688p(256c)+9o 783ms
  r0:GSDSGDCG r1:CDXGCSGG r2:STTGXSXT r3:TSCTDCGS r4:TGXGXDSC r5:GSXGTCXX r6:CDTCDTDG
#062 Lv05 T09 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=676p(256c)+9o 675ms
  r0:CXSSGDCG r1:GSDSCSGG r2:CDXGXSXT r3:SSCSDCGS r4:TGXTXDSC r5:GSXGTCXX r6:CDTCDTDG
#063 Lv05 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=634p(256c)+9o 766ms
  r0:GGSXGDCG r1:CXXSCSGG r2:GSGSXSXT r3:CDDGDCGS r4:TGDTXDSC r5:GSCGTCXX r6:CDTCDTDG
#064 Lv05 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=613p(256c)+9o 496ms
  r0:SSCXGDCG r1:DDXTCSGG r2:CXSSXSXT r3:CDDGDCGS r4:TGDTXDSC r5:GSCGTCXX r6:CDTCDTDG
#065 Lv05 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=636p(256c)+9o 640ms
  r0:SSCDDXCG r1:DDCXGSGG r2:CXXTCXXT r3:CDDGDCGS r4:TGDTXDSC r5:GSCGTCXX r6:CDTCDTDG
#066 Lv05 T13 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=674p(256c)+9o 763ms
  r0:SGSDDXCG r1:SXDDGSGG r2:CSCTCXXT r3:CDDGDCGS r4:TGDTXDSC r5:GSCGTCXX r6:CDTCDTDG
#067 Lv05 T14 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=647p(256c)+9o 492ms
  r0:STCTDXCG r1:SGSDGSGG r2:CXDSCXXT r3:CSCGGCGS r4:TGDDXDSC r5:GSCDGCXX r6:CDTCDTDG
#068 Lv05 T15 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=715p(256c)+9o 876ms
  r0:STTGGTTC r1:SGCTDXCG r2:CXSDGSGG r3:CSDSCXXT r4:TGCGGCGS r5:GSCDGCSC r6:CDTCDTDG
#069 Lv05 T16 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=813p(256c)+9o 599ms
  r0:SGXGGTTC r1:SGXGDXCG r2:CXDDGSGG r3:CSXSCXXT r4:TGCGGCGS r5:GSSDGCSC r6:CDDTDTDG
#070 Lv05 T17 [combat] reply={"m":10} -> move 10 | tok=787p(256c)+5o 997ms
  r0:SGSGGTTC r1:SGDGDXCG r2:CDXDGSGG r3:CSTSCXXT r4:TGCGGCGS r5:GSSDGCSC r6:CDDTDTDG
#071 Lv05 T18 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=721p(256c)+9o 716ms
  r0:SXCCXTTC r1:SGSGGXCG r2:CGDGDSGG r3:CDXDGXXT r4:TSTSCCGS r5:GGCGGCSC r6:CSSTGTDG
#072 Lv05 T19 [combat] reply={"m":0} -> move 0 | tok=731p(256c)+5o 771ms
  r0:SCXCSXXC r1:SXCCDSTG r2:CGSDXXCG r3:CGXGCSGT r4:TSTSCCGS r5:GGCGGCSC r6:CSSTGTDG
#073 Lv05 T20 [combat] reply={"m":2} -> move 2 | tok=751p(256c)+5o 937ms
  r0:STSSCCGC r1:SXXCDSTG r2:CGSDXXCG r3:CGXGCSGT r4:TSTSCCGS r5:GGCGGCSC r6:CSSTGTDG
#074 Lv05 T21 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=737p(256c)+9o 1158ms
  r0:STSSCGSG r1:SXXCCSTS r2:CGSDXXCD r3:CGXGGSGT r4:TSTSDCGS r5:GGCGXGSC r6:CSSTGTDG
#075 Lv05 T21 [power_draft] reply={"p":0} -> pick 0 | tok=592p(256c)+5o 630ms
#076 Lv06 T01 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=793p(256c)+9o 610ms
  r0:TXSGXTGX r1:SDCSGCTT r2:CTXCDSDC r3:SSGGXSCC r4:TSXDDXXD r5:CTSCGXCX r6:TXGGDTCS
#077 Lv06 T02 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=700p(256c)+9o 680ms
  r0:CXSGCXGS r1:DDCSGDCC r2:XTXCDXSD r3:TSGGSTST r4:SSXDDXGD r5:CCSCGSTX r6:SXGGDTDS
#078 Lv06 T03 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=677p(256c)+9o 1044ms
  r0:DGXSCXGS r1:CXSSGDCC r2:DDCCDXSD r3:XTXGSTST r4:TSGDDXGD r5:CCXCGSTX r6:SXGGDTDS
#079 Lv06 T04 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=733p(256c)+9o 729ms
  r0:DGGCGXGS r1:CXXSTDCC r2:DDSSTXSD r3:XTCCSTST r4:TSXGCXGD r5:CCGDGSTX r6:SXXCSTDS
#080 Lv06 T05 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=788p(256c)+9o 1155ms
  r0:DSXGCXGS r1:CXCCGDCC r2:DDXDTXSD r3:XTSGTTST r4:TSXGCXGD r5:CCGDGSTX r6:SXXCSTDS
#081 Lv06 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=762p(256c)+9o 1275ms
  r0:CTDSCXGS r1:DSSGGDCC r2:DDTDTXSD r3:XTSGTTST r4:TSXGCXGD r5:CCGDGSTX r6:SXXCSTDS
#082 Lv06 T07 [combat] reply={"m":3} -> move 3 | tok=775p(256c)+5o 881ms
  r0:CXTSCXGS r1:DTDDGDCC r2:DSSTTXSD r3:XDTCTTST r4:TTXDCXGD r5:CCGDGSTX r6:SXXCSTDS
#083 Lv06 T08 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=764p(256c)+9o 607ms
  r0:CXGCGTGS r1:DTTSCXCC r2:DSDDGDSD r3:XDSCTXST r4:TTXDCXGD r5:CCGDGSTX r6:SXXCSTDS
#084 Lv06 T09 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=733p(256c)+9o 752ms
  r0:XTXXGTGS r1:CXGCCXCC r2:DTTSGDSD r3:XSSCTXST r4:TTXDCXGD r5:CCGDGSTX r6:SXXCSTDS
#085 Lv06 T10 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=721p(256c)+9o 901ms
  r0:TXSDGTGS r1:CTGCCXCC r2:DTTSGDSD r3:XSSCTXST r4:TTXDCXGD r5:CCGDGSTX r6:SXXCSTDS
#086 Lv06 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=729p(256c)+9o 470ms
  r0:TXGGCDCX r1:CTSGCXGS r2:DTTSGTSD r3:XSSCTTST r4:TTXDCDGD r5:CCGDGSTX r6:SXXCSTDS
#087 Lv06 T12 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=767p(256c)+9o 626ms
  r0:XTGGCDXX r1:CTSGCXCG r2:DGTSGTTD r3:XSSCTTCT r4:TTXDCDGD r5:CCGDGSTX r6:SXXCSTDS
#088 Lv06 T13 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=723p(256c)+9o 574ms
  r0:XTGGXSGX r1:CTSGCDXX r2:DGTSCXCG r3:XSSCGTCD r4:TTXDCDGD r5:CCGDGSTX r6:SXXCSTDS
#089 Lv06 T14 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=696p(256c)+9o 499ms
  r0:XTGGXSGX r1:CTSGDDXX r2:DGTSDXCG r3:XSSGCTCD r4:TTXDXDGD r5:CCGDGSTX r6:SXXCSTDS
#090 Lv06 T14 [bounty_draft] reply={"p":1} -> pick 1 | tok=589p(256c)+5o 1076ms
#091 Lv07 T01 [combat] reply={"m":11} -> move 11 | tok=910p(256c)+5o 711ms
  r0:SXGXDGTC r1:DXDGGXTD r2:TGTXTDSD r3:TXTTGCCX r4:XXSDSSDS r5:SDDXTCSS r6:XXDTXTTG
#092 Lv07 T02 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=924p(256c)+9o 604ms
  r0:SXTCXTCT r1:DXGXGGTC r2:TGDGDXTD r3:TXTXGDSD r4:XXSDGCCX r5:SDDXTCDS r6:XXDTXTTG
#093 Lv07 T03 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=902p(256c)+9o 704ms
  r0:SXXTTGCT r1:DXTCXTTC r2:TGDXDXTD r3:TXTXGDSD r4:XXSDGCCX r5:SDDXTCDS r6:XXDTXTTG
#094 Lv07 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=706p(256c)+9o 939ms
  r0:SGCCXXGT r1:TXXDTGCC r2:DGTSXTTD r3:SGDGDXTD r4:DXTXGDSX r5:TSSTGCCS r6:TGDCXCDG
#095 Lv07 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=764p(256c)+9o 668ms
  r0:SCSCXXGT r1:SDCDTGCC r2:TTXSXTTD r3:SXTGDXTD r4:DXTXGDSX r5:TSSTGCCS r6:TGDCXCDG
#096 Lv07 T06 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=713p(256c)+9o 501ms
  r0:GXGCSTGT r1:SDTDXXGC r2:TCXSXGCD r3:SCSGDXTD r4:DDCXGDSX r5:TSSTGCCS r6:TGDCXCDG
#097 Lv07 T07 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=844p(256c)+9o 620ms
  r0:GXGGDTGT r1:SDGCGXGC r2:TCTDGGCD r3:SCXGTDTD r4:DDCXGDSX r5:TSSTGCCS r6:TGDCXCDG
#098 Lv07 T08 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=717p(256c)+9o 480ms
  r0:GXGGCTGT r1:SDGCDXGC r2:TCTDSGCD r3:SCXTGDTD r4:DDCXDDSX r5:TSSTDCCS r6:TGDCXCDG
#099 Lv07 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=682p(256c)+9o 580ms
  r0:GXSXSCGT r1:SDGCSSXC r2:TCTDDXCD r3:SCXTSTTD r4:DDCXDDSX r5:TSSTSCCS r6:TGDCXCDG
#100 Lv07 T10 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=746p(256c)+9o 586ms
  r0:GXSXTCGT r1:SDGCCSXC r2:TCTGTXCD r3:SCXTSTTD r4:DDCXCDSX r5:TSSTSCCS r6:TGDCXCDG
#101 Lv07 T11 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=762p(256c)+9o 536ms
  r0:GXSSXCCT r1:SDGXTCGC r2:TCTCCSXD r3:SCXGSXCD r4:DDCXCDSX r5:TSSTSCCS r6:TGDCXCDG
#102 Lv07 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=759p(256c)+9o 626ms
  r0:GGDCXCCT r1:XCXSTCGC r2:TDGXCSXD r3:SCTCSXCD r4:DCXGCDSX r5:TDCXTCCS r6:TGDCXCDG
#103 Lv07 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=732p(256c)+9o 1112ms
  r0:GGDXTCST r1:XCSDTCGC r2:TDGDCSXD r3:SCTCSXCD r4:DCXGCDSX r5:TDCXTCCS r6:TGDCXCDG
#104 Lv07 T14 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=750p(256c)+9o 561ms
  r0:TDGXTCST r1:XCSGTCGC r2:TDGSCSXD r3:SCTCSXCD r4:DCXGCDSX r5:TDCXTCCS r6:TGDCXCDG
#105 Lv07 T14 [bounty_draft] reply={"p":1} -> pick 1 | tok=589p(256c)+5o 578ms
#106 Lv08 T01 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=774p(256c)+9o 490ms
  r0:GTSCSGXG r1:TGTDDGSC r2:SGGSSTCG r3:XCDSSCXX r4:CTGGDCTX r5:GXCGGTSG r6:CCDSCCGT
#107 Lv08 T02 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=823p(256c)+9o 515ms
  r0:SGXSTGXG r1:GTTCGGSC r2:TGSDSTCG r3:SGTSCCXX r4:XCGSDCTX r5:CTDGDTSG r6:GXDSCCGT
#108 Lv08 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=775p(256c)+9o 589ms
  r0:TSGSTGXG r1:SGXCGGSC r2:TGSDSTCG r3:SXTSCCXX r4:XCGSDCTX r5:CTDGDTSG r6:GXDSCCGT
#109 Lv08 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=734p(256c)+9o 558ms
  r0:TTSSTGXG r1:SDXCGTSC r2:TTSDSTTG r3:SXTSCGXX r4:XCGSDCTX r5:CTDGDTSG r6:GXDSCCGT
#110 Lv08 T05 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=727p(256c)+9o 566ms
  r0:TTSGGDXG r1:SDXTGTSC r2:TTSTDDTG r3:SXTSCGXX r4:XCGCDCTX r5:CTDGDTSG r6:GXDSCCGT
#111 Lv08 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=698p(256c)+9o 585ms
  r0:DTDTGDXG r1:TTSGGTSC r2:SDXTDDTG r3:SXSSCGXX r4:XCGCDCTX r5:CTDGDTSG r6:GXDSCCGT
#112 Lv08 T07 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=866p(256c)+9o 552ms
  r0:DTDTGSXG r1:TTSGSCSC r2:SDXTSSTG r3:SXSSGDXX r4:XCGCGTTX r5:CTDGTDSG r6:GXDSCGGT
#113 Lv08 T08 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=793p(256c)+9o 544ms
  r0:DTDGSDXC r1:TTSTCDXG r2:SDXSDSSC r3:SXSTDCTG r4:XCGCCTTX r5:CTDGTDSG r6:GXDSCGGT
#114 Lv08 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=799p(256c)+9o 824ms
  r0:DGDSGDCC r1:TTDSTDXG r2:STSCSCXC r3:SDSGDCTG r4:XCGCCTTX r5:CTDGTDSG r6:GXDSCGGT
#115 Lv08 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=795p(256c)+9o 439ms
  r0:XDXSGDCC r1:DGCDTDXG r2:STSCSCXC r3:CDDGDCTG r4:XCGCCTTX r5:CTDGTDSG r6:GXDSCGGT
#116 Lv08 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=745p(256c)+9o 984ms
  r0:XTSGXDCC r1:DDCSGDXG r2:SGSDTCXC r3:CTCCSCTG r4:XDXGDTTX r5:CTSGTDSG r6:GXGSCGGT
#117 Lv08 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=787p(256c)+9o 888ms
  r0:XTCGXTXC r1:DDSCXGDC r2:SGGDGDCG r3:CTCCTDXC r4:XDXGSCXG r5:CTSGDCTX r6:GXGSCDST
#118 Lv08 T13 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=770p(256c)+9o 529ms
  r0:XTCXSGSG r1:DDSXCSGS r2:SGGDSTTD r3:CTCGXCST r4:XDXCXGCG r5:CTSDGCGT r6:GXGSCDST
#119 Lv08 T14 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=739p(256c)+9o 637ms
  r0:XTCXSXTT r1:DDSXCXXC r2:SGGDSGTD r3:CTCGXGST r4:XDXCXSGG r5:CTSDGTGT r6:GXGSCDST
#120 Lv08 T15 [combat] reply={"m":4} -> move 4 | tok=794p(256c)+5o 675ms
  r0:XCDGSXTT r1:DTCXSXXC r2:SDSSDGTD r3:CTCDSGST r4:XDXCCSGG r5:CTSDGTGT r6:GXGSCDST
#121 Lv08 T16 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=776p(256c)+9o 590ms
  r0:XCXGSSGT r1:DTDGSXTC r2:SDCXTGTD r3:CTCDDGST r4:XDXCCSGG r5:CTSDGTGT r6:GXGSCDST
#122 Lv08 T17 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=791p(256c)+9o 960ms
  r0:DTSGSSGT r1:XCXGSGTC r2:STCXTGTD r3:CTCDDSST r4:XDXCCXSG r5:CTSDGTGT r6:GXGSCDST
#123 Lv08 T18 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=789p(256c)+9o 719ms
  r0:DTSGSGCS r1:XCXGSSGT r2:STCXTGGS r3:CTCDDGXT r4:XDXCCSTT r5:CTSDGXSC r6:GXGSCDCD
#124 Lv08 T19 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=778p(256c)+9o 549ms
  r0:DTSGSCCS r1:XCXGSDST r2:STCXTSGS r3:CTCDDXXT r4:XDXCCSTT r5:CTSDGXSC r6:GXGSCDCD
#125 Lv08 T20 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=760p(256c)+9o 714ms
  r0:GTCDSCCS r1:DDCGSDST r2:STSGTSGS r3:STCDDXXT r4:XDXCCSTT r5:CTSDGXSC r6:GXGSCDCD
#126 Lv08 T20 [bounty_draft] reply={"p":1} -> pick 1 | tok=590p(256c)+5o 958ms
#127 Lv09 T01 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=791p(256c)+9o 769ms
  r0:DXTXTGDT r1:TCXDXDGG r2:XCDTCSXX r3:DGGCTXDT r4:DTTSCGXC r5:XCXDXCGX r6:SSCTDDGG
#128 Lv09 T02 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=730p(256c)+9o 880ms
  r0:DGSXGTDT r1:TCTDTGCG r2:XCDTXDSX r3:DGGCCSDT r4:DTTSTDDC r5:XCXDCGCX r6:SSCTXCXG
#129 Lv09 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=719p(256c)+9o 697ms
  r0:DGSXGTDT r1:TCTDTGSG r2:XCDTXSDX r3:DGGCCSST r4:DTTSTDTC r5:XCXDCGTX r6:SSCTXXDG
#130 Lv09 T04 [combat] reply={"m":4} -> move 4 | tok=799p(256c)+5o 546ms
  r0:DDGXDTDT r1:TXGSGGSG r2:XGSXXSDX r3:DGGCCSST r4:DTTSTDTC r5:XCXDCGTX r6:SSCTXXDG
#131 Lv09 T05 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=823p(256c)+9o 926ms
  r0:DDTXDTDT r1:TXXSGGSG r2:XSTXXSDX r3:DGGCCSST r4:DTTSTDTC r5:XCXDCGTX r6:SSCTXXDG
#132 Lv09 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=749p(256c)+9o 516ms
  r0:DTXTSCCT r1:TDTXDTDS r2:XSTSXSDX r3:DGGCCSST r4:DTTSTDTC r5:XCXDCGTX r6:SSCTXXDG
#133 Lv09 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=708p(256c)+9o 498ms
  r0:TDDXSCCT r1:TCTTDTDS r2:DXDXXSDX r3:SXGCCSST r4:DGGSTDTC r5:XCXDCGTX r6:SSCTXXDG
#134 Lv09 T08 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=753p(256c)+9o 895ms
  r0:TDDCCGCT r1:TCDXSTDS r2:DDTTDSDX r3:SXGCCSST r4:DGGSTDTC r5:XCXDCGTX r6:SSCTXXDG
#135 Lv09 T09 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=735p(256c)+9o 527ms
  r0:TXGCDGXT r1:TSDXSTCS r2:DGTTDSCX r3:SXGCCSXS r4:DGGSTDXC r5:XCXDCGSX r6:SSCTXXCG
#136 Lv09 T10 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=777p(256c)+9o 689ms
  r0:TXGCGTCC r1:TSDCSCCT r2:DGTXDTGS r3:SXGTSGSX r4:DGGCDTDS r5:XCXDTDCS r6:SSCTCGXG
#137 Lv09 T11 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=738p(256c)+9o 846ms
  r0:TXGCGTCG r1:TSDCSCCX r2:DGTXDTGX r3:SXGTSGXT r4:DGGCDTDC r5:XCXDTDCT r6:SSCTCGXG
#138 Lv09 T12 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=751p(256c)+9o 795ms
  r0:TXGCGSDD r1:TSDCSTCT r2:DGTXDTGD r3:SXGTSGTG r4:DGGCDTDC r5:XCXDTDCT r6:SSCTCGXG
#139 Lv09 T13 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=737p(256c)+9o 593ms
  r0:TXGCGXDD r1:TSDCSCCT r2:DGTXDDGD r3:SXGTSTGG r4:DGGCDSDC r5:XCXDTDCT r6:SSCTCGXG
#140 Lv09 T14 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=723p(256c)+9o 548ms
  r0:TXDCXCGD r1:TSDCGXDT r2:DTSXSCCG r3:SXGTSTGG r4:DGDCDSDC r5:XCXDTDCT r6:SSCTCGXG
#141 Lv09 T14 [bounty_draft] reply={"p":1} -> pick 1 | tok=582p(256c)+5o 796ms
#142 Lv10 T01 [combat] reply={"m":5} -> move 5 | tok=795p(256c)+5o 578ms
  r0:TTSDGXCD r1:CXXSSDTG r2:TTCDGTCC r3:XCGDDGSD r4:XGGSDCGG r5:CDTCXSTG r6:XCSTSCGX
#143 Lv10 T02 [combat] reply={"m":8} -> move 8 | tok=795p(256c)+5o 578ms
  r0:TTSDGXCD r1:SXXSSDGG r2:CTCDGTTC r3:TCGDDGCD r4:CGGSDCTG r5:TDTCXSCT r6:CCSTSCSX
#144 Lv10 T03 [combat] reply={"m":4} -> move 4 | tok=857p(256c)+5o 709ms
  r0:GTSDCGGD r1:TXXSGXCG r2:XTCDSDGC r3:TTGDGTTD r4:SGGSDGCG r5:TDTCDCTT r6:CCSTXCCX
#145 Lv10 T04 [combat] reply={"m":6} -> move 6 | tok=863p(256c)+5o 976ms
  r0:GDSDCGGD r1:XSXSGXCG r2:XGCDSDGC r3:TXGDGTTD r4:SGGSDGCG r5:TDTCDCTT r6:CCSTXCCX
#146 Lv10 T05 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=849p(256c)+9o 1156ms
  r0:DDTDCGGD r1:DSTSGXCG r2:GCDDSDGC r3:GTSDGTTD r4:SGXSDGCG r5:TDTCDCTT r6:CCSTXCCX
#147 Lv10 T06 [combat] reply={"m":3} -> move 3 | tok=760p(256c)+5o 477ms
  r0:CDTCDCTS r1:DSTDGXTG r2:TCDCSDGC r3:XTSDGTTD r4:TSXSSGCG r5:CDTCDCTT r6:SCSTXCCX
#148 Lv10 T07 [combat] reply={"m":2} -> move 2 | tok=798p(256c)+5o 640ms
  r0:CCSTCCTS r1:DDTCDXTG r2:TSTDGDGC r3:XCDCSTTD r4:TTXDGGCG r5:CDTCDCTT r6:SCSTXCCX
#149 Lv10 T08 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=837p(256c)+9o 983ms
  r0:CCSSCGTS r1:DDTTCGCG r2:TSTCGXDC r3:XCDCSTTD r4:TTXDGGTG r5:CDTCDTGT r6:SCSTXCTX
#150 Lv10 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=761p(256c)+9o 570ms
  r0:CCSSCCDX r1:DDTTCGDS r2:TSTCGGTG r3:XCDCSXTC r4:TTXDGTCD r5:CDTCDGDG r6:SCSTXCGX
#151 Lv10 T10 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=716p(256c)+9o 804ms
  r0:CCSXCCGS r1:DDTSTCDX r2:TSTCGGDS r3:XCDSSGTG r4:TTXDGXTC r5:CDTCDTCD r6:SCSTXCDX
#152 Lv10 T11 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=817p(256c)+9o 974ms
  r0:DSTSGCSS r1:CCSSTCDX r2:DDTCGGSS r3:TSTSSGTG r4:XCDDGXTC r5:CDXCDTCD r6:SCSTXCDX
#153 Lv10 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=750p(256c)+9o 768ms
  r0:DSDTSGSS r1:CCTSCCDX r2:DDSSTXSS r3:TSTCGCTG r4:XCTSSXTC r5:CDXCGTCD r6:SCSTXCDX
```

</details>
