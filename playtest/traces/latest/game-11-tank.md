# Game 11 · BULWARK (Tank) — STOPPED @ LV 15 (CAP 400)

- **Agent:** `BULWARK` (Tank persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **STOPPED @ LV 15 (CAP 400)** (`stopped`, Level `15/15`, Stage `3`) — step cap `400` reached while `in_progress` (not a hero defeat)
- **Final Hero:** LV `15` | HP `420/420` | SHD `17` | ATK `28` | Mult `1.45x`
- **Final Powers (3/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] DUST CLOAK` (T1 cactus, 6g) · `[2] DESPERADO` (T3 star, 15g)
- **Bounties Picked (12):** `saloon_tonic`, `bandolier_charge`, `saloon_tonic`, `saloon_tonic`, `saloon_tonic`, `saloon_tonic`, `saloon_tonic`, `saloon_tonic`, `saloon_tonic`, `bandolier_charge`, `iron_sights`, `bandolier_charge`
- **Combat Telemetry:** `386` swaps | `109` extra turns | `4597` dmg dealt | `1989` dmg taken
- **LLM Usage & Timing:** `400` decisions (`0` fallbacks) | Prompt `365,557` tok (Cached `153,856` tok, `42.1%`) | Completion `2,648` tok | Total `368,205` tok | `203.60s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 0` — (0,1-1,1) 3X ~18dmg | Dealt 18 dmg |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 5` — (3,6-3,7) 3T | (3,6-3,7) 3T |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 0` — (0,2-0,3) 3T | (0,2-0,3) 3T |
| 4 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 5` — (3,6-3,7) 3X ~18dmg+3D | Dealt 40 dmg |
| 5 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 10/68hp | `move 0` — (0,6-1,6) 3C | (0,6-1,6) 3C |
| 6 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 10/68hp | `move 0` — (0,4-1,4) 3D | (0,4-1,4) 3D |
| 7 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 10/68hp | `tmove 0 2` — (1,6-2,6) 3X ~18dmg | Dealt 10 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 8 | 1 | `bounty_draft` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 2 (HP 180->210) |
| 9 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 4` — (3,5-4,5) 3X ~18dmg | Dealt 18 dmg; Took 11 dmg |
| 10 | 2 | `combat` | 199/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 69/87hp | `move 0` — (0,2-1,2) 3T | +1 EXTRA TURN |
| 11 | 2 | `combat` | 199/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 69/87hp | `move 6` — (3,4-4,4) 4D +TURN | +1 EXTRA TURN |
| 12 | 2 | `combat` | 199/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 69/87hp | `move 4` — (3,5-3,6) 3T+3C | Took 11 dmg |
| 13 | 2 | `combat` | 188/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 69/87hp | `move 0` — (1,0-2,0) 3T | (1,0-2,0) 3T |
| 14 | 2 | `combat` | 188/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 69/87hp | `tmove 0 0` — (0,3-1,3) 3X ~18dmg | Dealt 18 dmg |
| 15 | 2 | `combat` | 188/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 51/87hp | `move 1` — (2,1-2,2) 4S +TURN | +1 EXTRA TURN |
| 16 | 2 | `combat` | 188/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 51/87hp | `move 2` — (3,1-3,2) 3G +3gold | Took 11 dmg |
| 17 | 2 | `combat` | 177/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 51/87hp | `move 1` — (1,1-2,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg |
| 18 | 2 | `combat` | 177/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 21/87hp | `move 1` — (2,0-2,1) 3X ~18dmg | Dealt 18 dmg; Took 11 dmg |
| 19 | 2 | `combat` | 166/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 3/87hp | `move 0` — (0,1-1,1) 3S | (0,1-1,1) 3S |
| 20 | 2 | `combat` | 166/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 3/87hp | `tmove 0 0` — (0,1-0,2) 3D | Took 11 dmg |
| 21 | 2 | `combat` | 155/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 3/87hp | `move 0` — (1,1-2,1) 3T | Dealt 3 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 22 | 2 | `bounty_draft` | 155/210hp 18atk · [0]SNAP SHOT(T1 3/6) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 3 (HP 155->208) |
| 23 | 3 | `combat` | 208/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 0` — (0,5-0,6) 3X ~20dmg | Dealt 20 dmg |
| 24 | 3 | `combat` | 208/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 57/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 2` — (2,2-3,2) 3X ~20dmg | Dealt 20 dmg |
| 25 | 3 | `combat` | 208/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 37/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,0-1,0) 3D | (0,0-1,0) 3D |
| 26 | 3 | `combat` | 208/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 37/77hp · [1]DUST DRIFTER 77/77hp | `move 0` — (0,1-0,2) 3S | (0,1-0,2) 3S |
| 27 | 3 | `combat` | 208/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 37/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 5` — (3,3-4,3) 3X ~20dmg+3S | Dealt 20 dmg |
| 28 | 3 | `combat` | 208/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 17/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 9` — (3,5-4,5) 3X ~20dmg | Dealt 17 dmg; KO'd DUST DRIFTER |
| 29 | 3 | `combat` | 208/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `move 3` — (1,3-1,4) 3G+3S +3gold | (1,3-1,4) 3G+3S +3gold |
| 30 | 3 | `combat` | 208/210hp 20atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 77/77hp | `move 0` — (0,3-0,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; Took 11 dmg |
| 31 | 3 | `combat` | 197/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 39/77hp | `move 1` — (2,0-2,1) 3S | (2,0-2,1) 3S |
| 32 | 3 | `combat` | 197/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 39/77hp | `tmove 1 0` — (0,3-0,4) 3C | Took 11 dmg |
| 33 | 3 | `combat` | 186/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 39/77hp | `tmove 1 0` — (0,1-0,2) 3T | Took 11 dmg |
| 34 | 3 | `combat` | 175/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 39/77hp | `tmove 1 0` — (0,4-1,4) 3T | (0,4-1,4) 3T |
| 35 | 3 | `combat` | 175/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 39/77hp | `tmove 1 0` — (0,4-1,4) 3S | (0,4-1,4) 3S |
| 36 | 3 | `combat` | 175/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 39/77hp | `tmove 1 1` — (0,1-1,1) 4T +TURN | +1 EXTRA TURN |
| 37 | 3 | `combat` | 175/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 39/77hp | `tmove 1 0` — (1,2-1,3) 3S | (1,2-1,3) 3S |
| 38 | 3 | `combat` | 175/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 39/77hp | `tmove 1 2` — (5,1-5,2) 3X ~20dmg | Dealt 20 dmg; Took 11 dmg |
| 39 | 3 | `combat` | 164/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 19/77hp | `tmove 1 0` — (2,2-3,2) 4D +TURN | +1 EXTRA TURN |
| 40 | 3 | `combat` | 164/210hp 20atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 19/77hp | `tmove 1 0` — (4,0-4,1) 3S | Took 11 dmg |
| 41 | 3 | `combat` | 153/210hp 20atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 19/77hp | `tmove 1 0` — (0,2-1,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 19 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 42 | 3 | `bounty_draft` | 153/210hp 20atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 4 (HP 153->237) |
| 43 | 4 | `combat` | 237/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `move 1` — (1,4-2,4) 3D+4C +TURN | Dealt 24 dmg; +1 EXTRA TURN |
| 44 | 4 | `combat` | 237/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 74/98hp · [1]DUST DRIFTER 81/81hp | `move 5` — (4,2-5,2) 3X ~20dmg | Dealt 20 dmg; Took 12 dmg |
| 45 | 4 | `combat` | 225/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 54/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 5` — (3,1-4,1) 3X ~20dmg | Dealt 20 dmg |
| 46 | 4 | `combat` | 225/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 34/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (2,1-2,2) 3C | Took 12 dmg |
| 47 | 4 | `combat` | 213/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 34/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (2,5-3,5) 3S | (2,5-3,5) 3S |
| 48 | 4 | `combat` | 213/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 34/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 4` — (3,6-3,7) 3S | Took 12 dmg |
| 49 | 4 | `combat` | 201/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 34/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (2,2-2,3) 3T | (2,2-2,3) 3T |
| 50 | 4 | `combat` | 201/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 34/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 6` — (4,3-4,4) 4G +TURN +4gold | Cast SNAP SHOT; Dealt 34 dmg; KO'd CATTLE RUSTLER; +1 EXTRA TURN |
| 51 | 4 | `combat` | 201/240hp 20atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 81/81hp | `move 2` — (2,6-2,7) 3S | Took 11 dmg |
| 52 | 4 | `combat` | 190/240hp 20atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 81/81hp | `move 1` — (1,3-2,3) 3D+3G +3gold | Dealt 24 dmg |
| 53 | 4 | `combat` | 190/240hp 20atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 57/81hp | `move 4` — (2,6-2,7) 3X ~20dmg | Dealt 20 dmg; Took 16 dmg |
| 54 | 4 | `combat` | 174/240hp 20atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 37/81hp | `move 3` — (4,2-4,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 37 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 55 | 4 | `bounty_draft` | 174/240hp 20atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 5 (HP 174->269) |
| 56 | 5 | `combat` | 269/270hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 11` — (5,4-6,4) 3X ~20dmg | Dealt 20 dmg; Took 28 dmg |
| 57 | 5 | `combat` | 241/270hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 121/141hp · [1]CATTLE RUSTLER 103/103hp | `move 0` — (0,7-1,7) 3T | (0,7-1,7) 3T |
| 58 | 5 | `combat` | 241/270hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 121/141hp · [1]CATTLE RUSTLER 103/103hp | `move 16` — (5,6-5,7) 4S +TURN | +1 EXTRA TURN |
| 59 | 5 | `combat` | 241/270hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 121/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 5` — (3,7-4,7) 3X ~20dmg | Dealt 20 dmg |
| 60 | 5 | `combat` | 241/270hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 101/141hp · [1]CATTLE RUSTLER 103/103hp | `move 4` — (1,5-1,6) 3S | (1,5-1,6) 3S |
| 61 | 5 | `combat` | 241/270hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 101/141hp · [1]CATTLE RUSTLER 103/103hp | `move 2` — (2,4-2,5) 3S | Took 14 dmg |
| 62 | 5 | `combat` | 227/270hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 101/141hp · [1]CATTLE RUSTLER 103/103hp | `move 2` — (3,3-3,4) 3T | +1 EXTRA TURN |
| 63 | 5 | `combat` | 227/270hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 101/141hp · [1]CATTLE RUSTLER 103/103hp | `move 1` — (1,4-2,4) 3T | Took 31 dmg |
| 64 | 5 | `combat` | 196/270hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 101/141hp · [1]CATTLE RUSTLER 103/103hp | `move 6` — (3,6-4,6) 4S +TURN | +1 EXTRA TURN |
| 65 | 5 | `combat` | 196/270hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 101/141hp · [1]CATTLE RUSTLER 103/103hp | `move 0` — (1,6-1,7) 3T | (1,6-1,7) 3T |
| 66 | 5 | `combat` | 196/270hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 101/141hp · [1]CATTLE RUSTLER 103/103hp | `move 0` — (0,3-1,3) 3X ~20dmg | Dealt 20 dmg |
| 67 | 5 | `combat` | 196/270hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 81/141hp · [1]CATTLE RUSTLER 103/103hp | `move 8` — (2,5-2,6) 5G +TURN +5gold | +1 EXTRA TURN |
| 68 | 5 | `combat` | 196/270hp 20atk · [0]SNAP SHOT(T1 5/6) | [0]*SALOON BRAWLER 81/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 6` — (4,7-5,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; Took 34 dmg |
| 69 | 5 | `combat` | 162/270hp 20atk · [0]SNAP SHOT(T1 2/6) | [0]*SALOON BRAWLER 43/141hp · [1]CATTLE RUSTLER 103/103hp | `move 2` — (2,4-3,4) 4D+3C +TURN | Dealt 24 dmg; +1 EXTRA TURN |
| 70 | 5 | `combat` | 162/270hp 20atk · [0]SNAP SHOT(T1 2/6) | [0]*SALOON BRAWLER 19/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 0` — (0,4-0,5) 3D | (0,4-0,5) 3D |
| 71 | 5 | `combat` | 162/270hp 20atk · [0]SNAP SHOT(T1 2/6) | [0]*SALOON BRAWLER 19/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 4` — (3,2-3,3) 3X ~20dmg | Dealt 19 dmg; KO'd SALOON BRAWLER |
| 72 | 5 | `combat` | 162/270hp 20atk · [0]SNAP SHOT(T1 2/6) | [1]*CATTLE RUSTLER 103/103hp | `move 0` — (1,4-2,4) 3S | Took 13 dmg |
| 73 | 5 | `combat` | 149/270hp 20atk · [0]SNAP SHOT(T1 2/6) | [1]*CATTLE RUSTLER 103/103hp | `move 8` — (4,4-5,4) 3S | +1 EXTRA TURN |
| 74 | 5 | `combat` | 149/270hp 20atk · [0]SNAP SHOT(T1 2/6) | [1]*CATTLE RUSTLER 103/103hp | `move 8` — (4,3-5,3) 5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; +1 EXTRA TURN |
| 75 | 5 | `combat` | 149/270hp 20atk · [0]SNAP SHOT(T1 1/6) | [1]*CATTLE RUSTLER 65/103hp | `move 4` — (3,2-3,3) 5D +TURN | +1 EXTRA TURN |
| 76 | 5 | `combat` | 149/270hp 20atk · [0]SNAP SHOT(T1 1/6) | [1]*CATTLE RUSTLER 65/103hp | `move 3` — (1,1-2,1) 4S +TURN | +1 EXTRA TURN |
| 77 | 5 | `combat` | 149/270hp 20atk · [0]SNAP SHOT(T1 1/6) | [1]*CATTLE RUSTLER 65/103hp | `tmove 1 0` — (0,4-1,4) 3X ~20dmg | Dealt 20 dmg |
| 78 | 5 | `combat` | 149/270hp 20atk · [0]SNAP SHOT(T1 1/6) | [1]*CATTLE RUSTLER 45/103hp | `move 0` — (2,3-3,3) 3T | (2,3-3,3) 3T |
| 79 | 5 | `combat` | 149/270hp 20atk · [0]SNAP SHOT(T1 1/6) | [1]*CATTLE RUSTLER 45/103hp | `tmove 1 2` — (3,4-4,4) 3S | Took 13 dmg |
| 80 | 5 | `combat` | 136/270hp 20atk · [0]SNAP SHOT(T1 1/6) | [1]*CATTLE RUSTLER 45/103hp | `move 2` — (1,4-2,4) 5C +TURN | Dealt 24 dmg; +1 EXTRA TURN |
| 81 | 5 | `combat` | 136/270hp 20atk · [0]SNAP SHOT(T1 1/6) | [1]*CATTLE RUSTLER 21/103hp | `move 4` — (5,6-6,6) 3D | +1 EXTRA TURN |
| 82 | 5 | `combat` | 136/270hp 20atk · [0]SNAP SHOT(T1 5/6) | [1]*CATTLE RUSTLER 21/103hp | `tmove 1 3` — (3,5-3,6) 4D +TURN | +1 EXTRA TURN |
| 83 | 5 | `combat` | 136/270hp 20atk · [0]SNAP SHOT(T1 5/6) | [1]*CATTLE RUSTLER 21/103hp | `tmove 1 4` — (3,5-3,6) 4X ~29dmg +TURN | Dealt 21 dmg; KO'd CATTLE RUSTLER; Cleared Lv 5 -> power_draft |
| 84 | 5 | `power_draft` | 136/270hp 20atk · [0]SNAP SHOT(T1 5/6) | (wave cleared) | `pick 2` — Drafted DUST CLOAK (T1 cactus) | Drafted DUST CLOAK (T1 cactus); Started Lv 6 (HP 136->190) |
| 85 | 6 | `combat` | 190/270hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 3` — (5,5-5,6) 3S | Took 14 dmg |
| 86 | 6 | `combat` | 176/270hp 20atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 8` — (5,3-6,3) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; +1 EXTRA TURN |
| 87 | 6 | `combat` | 176/270hp 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 75/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 10` — (5,3-6,3) 4S +TURN | +1 EXTRA TURN |
| 88 | 6 | `combat` | 176/270hp 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 75/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 2` — (0,3-0,4) 3X ~20dmg+3T | Dealt 20 dmg; Took 14 dmg |
| 89 | 6 | `combat` | 162/270hp 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 55/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 9` — (4,3-4,4) 3C +3cactus | Took 20 dmg |
| 90 | 6 | `combat` | 142/270hp 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*DUST OUTLAW 55/113hp (5/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (0,2-1,2) 3D | Took 14 dmg |
| 91 | 6 | `combat` | 128/270hp 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*DUST OUTLAW 55/113hp (5/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 1` — (2,2-3,2) 3T | (2,2-3,2) 3T |
| 92 | 6 | `combat` | 128/270hp 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*DUST OUTLAW 55/113hp (5/9) · [1]DUST DRIFTER 90/90hp | `move 0` — (0,2-0,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 37 HP |
| 93 | 6 | `combat` | 165/270hp +21shd 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 55/113hp (8/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 3` — (3,2-3,3) 3X ~20dmg+3G +3gold | Cast SNAP SHOT; Dealt 55 dmg; KO'd DUST OUTLAW |
| 94 | 6 | `combat` | 165/270hp +21shd 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST DRIFTER 90/90hp | `move 1` — (0,4-1,4) 5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; +1 EXTRA TURN |
| 95 | 6 | `combat` | 165/270hp +21shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST DRIFTER 52/90hp | `move 0` — (0,1-1,1) 3T+3C +3cactus | Blocked 12 dmg |
| 96 | 6 | `combat` | 165/270hp +9shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST DRIFTER 52/90hp | `move 4` — (3,3-3,4) 4C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 37 HP; +1 EXTRA TURN |
| 97 | 6 | `combat` | 202/270hp +30shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST DRIFTER 52/90hp | `tmove 1 0` — (0,5-1,5) 3C +3cactus | (0,5-1,5) 3C +3cactus |
| 98 | 6 | `combat` | 202/270hp +30shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST DRIFTER 52/90hp | `move 4` — (3,5-3,6) 4G +TURN +4gold | +1 EXTRA TURN |
| 99 | 6 | `combat` | 202/270hp +30shd 20atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST DRIFTER 52/90hp | `tmove 1 1` — (2,5-3,5) 3S+4T +TURN | Cast DUST CLOAK; Healed 37 HP; +1 EXTRA TURN |
| 100 | 6 | `combat` | 239/270hp +51shd 20atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST DRIFTER 52/90hp | `tmove 1 0` — (0,2-0,3) 3S+3C +3cactus | Blocked 12 dmg |
| 101 | 6 | `combat` | 239/270hp +39shd 20atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST DRIFTER 52/90hp | `move 0` — (1,4-1,5) 3D+3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 31 HP |
| 102 | 6 | `combat` | 270/270hp +60shd 20atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST DRIFTER 52/90hp | `move 0` — (2,3-2,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg |
| 103 | 6 | `combat` | 270/270hp +60shd 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST DRIFTER 14/90hp | `tmove 1 0` — (0,4-1,4) 3D | (0,4-1,4) 3D |
| 104 | 6 | `combat` | 270/270hp +60shd 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST DRIFTER 14/90hp | `tmove 1 0` — (1,4-2,4) 3T | Blocked 12 dmg |
| 105 | 6 | `combat` | 270/270hp +48shd 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST DRIFTER 14/90hp | `move 1` — (1,3-2,3) 3S | (1,3-2,3) 3S |
| 106 | 6 | `combat` | 270/270hp +48shd 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST DRIFTER 14/90hp | `tmove 1 3` — (3,3-3,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Blocked 14 dmg |
| 107 | 6 | `combat` | 270/270hp +55shd 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST DRIFTER 14/90hp | `move 2` — (2,2-2,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 108 | 6 | `combat` | 270/270hp +55shd 20atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST DRIFTER 14/90hp | `tmove 1 0` — (0,0-0,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 14 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 109 | 6 | `bounty_draft` | 270/270hp +55shd 20atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 7 (HP 270->300) |
| 110 | 7 | `combat` | 300/300hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 5` — (3,3-3,4) 3X ~20dmg | Dealt 20 dmg |
| 111 | 7 | `combat` | 300/300hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 108/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 3` — (3,1-3,2) 3C +3cactus | (3,1-3,2) 3C +3cactus |
| 112 | 7 | `combat` | 300/300hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 108/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 2` — (2,6-2,7) 3X ~20dmg | Dealt 20 dmg |
| 113 | 7 | `combat` | 300/300hp 20atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 88/128hp (6/8) · [1]DUST OUTLAW 118/118hp (6/9) | `move 2` — (2,5-3,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 114 | 7 | `combat` | 280/300hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 50/128hp (6/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 0` — (2,3-2,4) 3S | (2,3-2,4) 3S |
| 115 | 7 | `combat` | 280/300hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 50/128hp (6/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 4` — (2,5-2,6) 3X ~20dmg | Dealt 20 dmg |
| 116 | 7 | `combat` | 280/300hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 30/128hp (6/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 0` — (0,0-1,0) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 20 HP; Enemy cast RATTLER BANDIT: VENOM SHOT; Blocked 18 dmg |
| 117 | 7 | `combat` | 300/300hp +3shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 30/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 8` — (5,5-6,5) 3G +3gold | (5,5-6,5) 3G +3gold |
| 118 | 7 | `combat` | 300/300hp +3shd 20atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 30/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 9` — (5,5-5,6) 4S +TURN | +1 EXTRA TURN |
| 119 | 7 | `combat` | 300/300hp +3shd 20atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 30/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `move 0` — (0,5-1,5) 3X ~20dmg | Dealt 20 dmg; Took 12 dmg (3 blocked) |
| 120 | 7 | `combat` | 288/300hp 20atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 10/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `move 2` — (1,5-1,6) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 12 HP; Blocked 15 dmg |
| 121 | 7 | `combat` | 300/300hp +6shd 20atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 10/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 5` — (2,2-3,2) 3D+3T | Took 9 dmg (6 blocked) |
| 122 | 7 | `combat` | 291/300hp 20atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 10/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `move 6` — (5,6-6,6) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 9 HP; Blocked 17 dmg |
| 123 | 7 | `combat` | 300/300hp +4shd 20atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 10/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `move 2` — (2,3-3,3) 4T +TURN | +1 EXTRA TURN |
| 124 | 7 | `combat` | 300/300hp +4shd 20atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 10/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `move 6` — (5,3-6,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 10 dmg; KO'd RATTLER BANDIT; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 106 dmg (4 blocked) |
| 125 | 7 | `combat` | 194/300hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 118/118hp (0/9) | `move 3` — (3,5-4,5) 3C +3cactus | (3,5-4,5) 3C +3cactus |
| 126 | 7 | `combat` | 194/300hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 118/118hp (3/9) | `move 4` — (4,1-4,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 41 HP |
| 127 | 7 | `combat` | 235/300hp +21shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 118/118hp (3/9) | `tmove 1 2` — (3,1-4,1) 3X ~20dmg | Dealt 20 dmg; Blocked 15 dmg |
| 128 | 7 | `combat` | 235/300hp +6shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 98/118hp (3/9) | `move 2` — (3,3-3,4) 3S | (3,3-3,4) 3S |
| 129 | 7 | `combat` | 235/300hp +6shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 98/118hp (6/9) | `tmove 1 0` — (1,2-2,2) 3D | (1,2-2,2) 3D |
| 130 | 7 | `combat` | 235/300hp +6shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 98/118hp (6/9) | `tmove 1 0` — (0,2-1,2) 3C +3cactus | Took 9 dmg (6 blocked) |
| 131 | 7 | `combat` | 226/300hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 98/118hp (6/9) | `tmove 1 0` — (0,1-1,1) 3X ~20dmg | Dealt 20 dmg |
| 132 | 7 | `combat` | 226/300hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 78/118hp (6/9) | `tmove 1 0` — (0,2-1,2) 3X ~20dmg | Dealt 20 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 38 dmg |
| 133 | 7 | `combat` | 188/300hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 58/118hp (0/9) | `move 3` — (2,3-2,4) 3T+3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 41 HP |
| 134 | 7 | `combat` | 229/300hp +21shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 58/118hp (3/9) | `tmove 1 7` — (5,5-5,6) 3C +3cactus | Blocked 15 dmg |
| 135 | 7 | `combat` | 229/300hp +6shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 58/118hp (3/9) | `move 1` — (2,6-3,6) 3S | (2,6-3,6) 3S |
| 136 | 7 | `combat` | 229/300hp +6shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 58/118hp (7/9) | `move 6` — (4,3-4,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 41 HP; Blocked 15 dmg |
| 137 | 7 | `combat` | 270/300hp +12shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 58/118hp (7/9) | `move 8` — (4,6-4,7) 3X ~20dmg | Dealt 20 dmg |
| 138 | 7 | `combat` | 270/300hp +12shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 38/118hp (7/9) | `move 1` — (2,2-3,2) 4G +TURN +4gold | +1 EXTRA TURN |
| 139 | 7 | `combat` | 270/300hp +12shd 20atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 38/118hp (7/9) | `tmove 1 1` — (3,1-3,2) 3C +3cactus | Took 6 dmg (12 blocked) |
| 140 | 7 | `combat` | 264/300hp 20atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 38/118hp (7/9) | `tmove 1 4` — (4,0-5,0) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 36 HP; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg (21 blocked) |
| 141 | 7 | `combat` | 280/300hp 20atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 38/118hp (0/9) | `tmove 1 0` — (6,2-6,3) 3G+3C FIRE:SNAP_SHOT +3cactus | Cast SNAP SHOT; Dealt 38 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 142 | 7 | `bounty_draft` | 280/300hp 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 8 (HP 280->330) |
| 143 | 8 | `combat` | 330/330hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 7` — (3,2-3,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 144 | 8 | `combat` | 330/330hp 20atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 10` — (4,1-5,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; Took 17 dmg |
| 145 | 8 | `combat` | 313/330hp 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 102/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 2` — (2,2-3,2) 3C +3cactus | Took 17 dmg |
| 146 | 8 | `combat` | 296/330hp 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 102/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 0` — (0,6-1,6) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 34 HP; Blocked 17 dmg |
| 147 | 8 | `combat` | 330/330hp +4shd 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 102/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 5` — (3,2-4,2) 5T +TURN | +1 EXTRA TURN |
| 148 | 8 | `combat` | 330/330hp +4shd 20atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 102/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 5` — (6,3-6,4) 3C +3cactus | Took 13 dmg (4 blocked) |
| 149 | 8 | `combat` | 317/330hp 20atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 102/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 0` — (0,1-1,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg |
| 150 | 8 | `combat` | 317/330hp 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 64/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 4` — (5,2-5,3) 3G +3gold | Cast DUST CLOAK; Healed 13 HP |
| 151 | 8 | `combat` | 330/330hp +21shd 20atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 64/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 0` — (0,4-1,4) 3D | Cast SNAP SHOT; Dealt 38 dmg; Enemy cast DYNAMITE KID: TNT TOSS, DUST OUTLAW: SIX-SHOOTER; Took 47 dmg (21 blocked) |
| 152 | 8 | `combat` | 283/330hp 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 26/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 1` — (1,4-2,4) 4S +TURN | +1 EXTRA TURN |
| 153 | 8 | `combat` | 283/330hp 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 26/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 1` — (1,3-2,3) 3X ~20dmg | Dealt 20 dmg; Took 17 dmg |
| 154 | 8 | `combat` | 266/330hp 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 6/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 0` — (0,4-1,4) 3T | (0,4-1,4) 3T |
| 155 | 8 | `combat` | 266/330hp 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 6/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 5` — (2,7-3,7) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 46 HP |
| 156 | 8 | `combat` | 312/330hp +21shd 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 6/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `move 0` — (0,5-1,5) 3X ~20dmg | Dealt 6 dmg; KO'd DYNAMITE KID; Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 157 | 8 | `combat` | 312/330hp +1shd 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 124/124hp (0/9) | `move 7` — (2,5-3,5) 3S | (2,5-3,5) 3S |
| 158 | 8 | `combat` | 312/330hp +1shd 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 124/124hp (0/9) | `move 7` — (4,6-5,6) 3C +3cactus | (4,6-5,6) 3C +3cactus |
| 159 | 8 | `combat` | 312/330hp +1shd 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 124/124hp (3/9) | `move 3` — (2,4-2,5) 3S+3T | Took 18 dmg (1 blocked) |
| 160 | 8 | `combat` | 294/330hp 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 124/124hp (6/9) | `move 2` — (1,1-1,2) 3S | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 161 | 8 | `combat` | 274/330hp 20atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 124/124hp (0/9) | `move 2` — (1,4-2,4) 3G+3T FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg |
| 162 | 8 | `combat` | 274/330hp 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 86/124hp (3/9) | `move 3` — (2,3-3,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Dealt 24 dmg; Healed 46 HP |
| 163 | 8 | `combat` | 320/330hp +21shd 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 62/124hp (3/9) | `move 1` — (0,4-1,4) 3C +3cactus | (0,4-1,4) 3C +3cactus |
| 164 | 8 | `combat` | 320/330hp +21shd 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 62/124hp (3/9) | `move 8` — (5,6-6,6) 3T | Took 14 dmg (21 blocked) |
| 165 | 8 | `combat` | 306/330hp 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 62/124hp (3/9) | `tmove 1 5` — (4,3-5,3) 3S | Took 38 dmg |
| 166 | 8 | `combat` | 268/330hp 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 62/124hp (3/9) | `move 1` — (0,6-1,6) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 46 HP |
| 167 | 8 | `combat` | 314/330hp +21shd 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 62/124hp (6/9) | `move 7` — (5,4-6,4) 3S | Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 168 | 8 | `combat` | 314/330hp +1shd 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 62/124hp (0/9) | `move 2` — (2,2-2,3) 4C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 16 HP; +1 EXTRA TURN |
| 169 | 8 | `combat` | 330/330hp +22shd 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST OUTLAW 62/124hp (0/9) | `move 0` — (0,1-0,2) 3X ~20dmg | Dealt 20 dmg |
| 170 | 8 | `combat` | 330/330hp +22shd 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST OUTLAW 42/124hp (3/9) | `tmove 1 5` — (1,5-2,5) 3C +3cactus | Dealt 35 dmg; +1 EXTRA TURN |
| 171 | 8 | `combat` | 330/330hp +22shd 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST OUTLAW 7/124hp (3/9) | `move 1` — (0,1-1,1) 3S+3T | (0,1-1,1) 3S+3T |
| 172 | 8 | `combat` | 330/330hp +22shd 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST OUTLAW 7/124hp (6/9) | `move 9` — (4,1-5,1) 4G +TURN +4gold | Cast DUST CLOAK; +1 EXTRA TURN |
| 173 | 8 | `combat` | 330/330hp +43shd 20atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST OUTLAW 7/124hp (6/9) | `move 1` — (0,1-1,1) 4D +TURN | +1 EXTRA TURN |
| 174 | 8 | `combat` | 330/330hp +43shd 20atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST OUTLAW 7/124hp (6/9) | `move 0` — (0,2-1,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 7 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 175 | 8 | `bounty_draft` | 330/330hp +43shd 20atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 9 (HP 330->360) |
| 176 | 9 | `combat` | 360/360hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 4` — (3,6-3,7) 4S+3C +TURN +3cactus | Dealt 24 dmg; +1 EXTRA TURN |
| 177 | 9 | `combat` | 360/360hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 122/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 2` — (2,6-3,6) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Blocked 17 dmg |
| 178 | 9 | `combat` | 360/360hp +4shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 122/146hp (4/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 8` — (5,6-6,6) 3X ~20dmg | Dealt 20 dmg; Took 13 dmg (4 blocked) |
| 179 | 9 | `combat` | 347/360hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 102/146hp (4/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 0` — (1,2-1,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 13 HP |
| 180 | 9 | `combat` | 360/360hp +21shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 102/146hp (7/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 0` — (0,0-1,0) 3T | Dealt 24 dmg |
| 181 | 9 | `combat` | 360/360hp +21shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 78/146hp (7/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 0` — (2,2-2,3) 3T | Enemy cast DYNAMITE KID: TNT TOSS; Took 4 dmg (21 blocked) |
| 182 | 9 | `combat` | 356/360hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 78/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 6` — (1,5-2,5) 4S +TURN | Dealt 24 dmg; +1 EXTRA TURN |
| 183 | 9 | `combat` | 356/360hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 54/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 10` — (5,3-6,3) 3T | Took 17 dmg |
| 184 | 9 | `combat` | 339/360hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 54/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 8` — (4,5-4,6) 5G +TURN +5gold | +1 EXTRA TURN |
| 185 | 9 | `combat` | 339/360hp 20atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 54/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 6` — (5,3-5,4) 3G+3S FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; Took 17 dmg |
| 186 | 9 | `combat` | 322/360hp 20atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 16/146hp (5/8) · [1]RATTLER BANDIT 140/140hp (7/8) | `move 5` — (5,3-5,4) 3G+3S +3gold | Enemy cast DYNAMITE KID: TNT TOSS; Took 25 dmg |
| 187 | 9 | `combat` | 297/360hp 20atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 16/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (7/8) | `tmove 0 2` — (3,5-4,5) 3X ~20dmg | Dealt 16 dmg; KO'd DYNAMITE KID; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 33 dmg |
| 188 | 9 | `combat` | 264/360hp 20atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 140/140hp (3/8) | `move 1` — (0,4-1,4) 3D | Took 15 dmg |
| 189 | 9 | `combat` | 249/360hp 20atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 140/140hp (3/8) | `move 4` — (3,2-3,3) 3S+4C +TURN +4cactus | +1 EXTRA TURN |
| 190 | 9 | `combat` | 249/360hp 20atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 4/6) | [1]*RATTLER BANDIT 140/140hp (3/8) | `move 11` — (3,5-3,6) 5S +TURN | +1 EXTRA TURN |
| 191 | 9 | `combat` | 249/360hp 20atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 4/6) | [1]*RATTLER BANDIT 140/140hp (3/8) | `move 3` — (2,5-2,6) 4T +TURN | +1 EXTRA TURN |
| 192 | 9 | `combat` | 249/360hp 20atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 4/6) | [1]*RATTLER BANDIT 140/140hp (3/8) | `move 1` — (1,3-1,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 50 HP; Blocked 18 dmg |
| 193 | 9 | `combat` | 299/360hp +3shd 20atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 140/140hp (3/8) | `move 7` — (2,6-2,7) 5S +TURN | +1 EXTRA TURN |
| 194 | 9 | `combat` | 299/360hp +3shd 20atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 140/140hp (3/8) | `move 4` — (5,3-5,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; Took 12 dmg (3 blocked) |
| 195 | 9 | `combat` | 287/360hp 20atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 102/140hp (3/8) | `move 3` — (3,3-3,4) 3X ~20dmg | Dealt 20 dmg |
| 196 | 9 | `combat` | 287/360hp 20atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 82/140hp (3/8) | `move 0` — (0,3-0,4) 3X ~20dmg | Dealt 20 dmg; Took 15 dmg |
| 197 | 9 | `combat` | 272/360hp 20atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 62/140hp (3/8) | `move 9` — (4,6-5,6) 3T | (4,6-5,6) 3T |
| 198 | 9 | `combat` | 272/360hp 20atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 62/140hp (6/8) | `tmove 1 4` — (4,4-5,4) 3S | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 199 | 9 | `combat` | 254/360hp 20atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 62/140hp (0/8) | `tmove 1 1` — (3,6-3,7) 3C +3cactus | (3,6-3,7) 3C +3cactus |
| 200 | 9 | `combat` | 254/360hp 20atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6) | [1]*RATTLER BANDIT 62/140hp (3/8) | `tmove 1 0` — (1,3-2,3) 3D | (1,3-2,3) 3D |
| 201 | 9 | `combat` | 254/360hp 20atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6) | [1]*RATTLER BANDIT 62/140hp (3/8) | `tmove 1 1` — (0,4-1,4) 4T +TURN | +1 EXTRA TURN |
| 202 | 9 | `combat` | 254/360hp 20atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6) | [1]*RATTLER BANDIT 62/140hp (3/8) | `tmove 1 0` — (1,4-2,4) 3X ~20dmg | Dealt 20 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 203 | 9 | `combat` | 236/360hp 20atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6) | [1]*RATTLER BANDIT 42/140hp (0/8) | `tmove 1 0` — (2,4-2,5) 3S | (2,4-2,5) 3S |
| 204 | 9 | `combat` | 236/360hp 20atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6) | [1]*RATTLER BANDIT 42/140hp (0/8) | `tmove 1 2` — (2,3-2,4) 3S | Cast DUST CLOAK; Healed 50 HP |
| 205 | 9 | `combat` | 286/360hp +21shd 20atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 42/140hp (3/8) | `move 2` — (2,6-2,7) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; +1 EXTRA TURN |
| 206 | 9 | `combat` | 286/360hp +21shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 4/140hp (3/8) | `tmove 1 1` — (0,6-1,6) 3X ~20dmg+3C +3cactus | Dealt 4 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 207 | 9 | `bounty_draft` | 286/360hp +21shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 10 (HP 286->390) |
| 208 | 10 | `combat` | 390/390hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 10` — (3,3-4,3) 4S +TURN | +1 EXTRA TURN |
| 209 | 10 | `combat` | 390/390hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 4` — (2,6-2,7) 3X ~20dmg | Dealt 20 dmg; Took 21 dmg |
| 210 | 10 | `combat` | 369/390hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 199/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (3/8) | `move 5` — (2,4-3,4) 3T | +1 EXTRA TURN |
| 211 | 10 | `combat` | 369/390hp 20atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 199/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (3/8) | `move 3` — (1,3-2,3) 5D +TURN | +1 EXTRA TURN |
| 212 | 10 | `combat` | 369/390hp 20atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 199/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (3/8) | `move 2` — (3,2-3,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg |
| 213 | 10 | `combat` | 369/390hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 161/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (7/8) | `tmove 0 3` — (3,3-3,4) 4X ~29dmg +TURN | Dealt 29 dmg; +1 EXTRA TURN |
| 214 | 10 | `combat` | 369/390hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 132/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (7/8) | `tmove 0 3` — (2,3-2,4) 3D+4S +TURN | +1 EXTRA TURN |
| 215 | 10 | `combat` | 369/390hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 132/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (7/8) | `move 1` — (4,5-4,6) 3D | Dealt 24 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 216 | 10 | `combat` | 351/390hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 108/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 1` — (1,7-2,7) 3C +3cactus | (1,7-2,7) 3C +3cactus |
| 217 | 10 | `combat` | 351/390hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 108/219hp (3/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 5` — (3,7-4,7) 3G +3gold | Cast SNAP SHOT; Dealt 38 dmg; +1 EXTRA TURN |
| 218 | 10 | `combat` | 351/390hp 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 70/219hp (3/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 0` — (3,0-3,1) 3T | Cast DUST CLOAK; Healed 39 HP |
| 219 | 10 | `combat` | 390/390hp +21shd 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 70/219hp (3/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 0 0` — (3,5-4,5) 3D | Blocked 18 dmg |
| 220 | 10 | `combat` | 390/390hp +3shd 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 70/219hp (6/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 6` — (5,6-5,7) 4T +TURN | +1 EXTRA TURN |
| 221 | 10 | `combat` | 390/390hp +3shd 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 70/219hp (6/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 2` — (2,6-2,7) 4D+3T +TURN | +1 EXTRA TURN |
| 222 | 10 | `combat` | 390/390hp +3shd 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 70/219hp (6/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 0 4` — (3,5-4,5) 3X ~20dmg | Dealt 20 dmg |
| 223 | 10 | `combat` | 390/390hp +3shd 20atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 50/219hp (6/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 0` — (0,5-1,5) 3S | (0,5-1,5) 3S |
| 224 | 10 | `combat` | 390/390hp +3shd 20atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 50/219hp (9/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 0 3` — (4,4-4,5) 3S+3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Dealt 35 dmg; +1 EXTRA TURN |
| 225 | 10 | `combat` | 390/390hp +24shd 20atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 15/219hp (9/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 1` — (3,4-3,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 15 dmg; KO'd CANYON BRUTE; Blocked 15 dmg |
| 226 | 10 | `combat` | 390/390hp +9shd 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 146/146hp (0/8) | `move 4` — (3,5-4,5) 3D | (3,5-4,5) 3D |
| 227 | 10 | `combat` | 390/390hp +9shd 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 146/146hp (3/8) | `move 0` — (0,4-0,5) 3C +3cactus | (0,4-0,5) 3C +3cactus |
| 228 | 10 | `combat` | 390/390hp +9shd 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*RATTLER BANDIT 146/146hp (3/8) | `move 1` — (1,5-2,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 229 | 10 | `combat` | 390/390hp +9shd 20atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 3/6) | [1]*RATTLER BANDIT 146/146hp (3/8) | `tmove 1 0` — (0,1-1,1) 3X ~20dmg | Cast DUST CLOAK; Dealt 20 dmg; Blocked 15 dmg |
| 230 | 10 | `combat` | 390/390hp +15shd 20atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 126/146hp (3/8) | `tmove 1 0` — (1,5-1,6) 3D | (1,5-1,6) 3D |
| 231 | 10 | `combat` | 390/390hp +15shd 20atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 3/6) | [1]*RATTLER BANDIT 126/146hp (3/8) | `move 5` — (3,6-3,7) 5S +TURN | +1 EXTRA TURN |
| 232 | 10 | `combat` | 390/390hp +15shd 20atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 3/6) | [1]*RATTLER BANDIT 126/146hp (3/8) | `tmove 1 2` — (3,7-4,7) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Blocked 15 dmg |
| 233 | 10 | `combat` | 390/390hp +21shd 20atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 126/146hp (3/8) | `tmove 1 1` — (2,1-3,1) 3X ~20dmg | Dealt 20 dmg |
| 234 | 10 | `combat` | 390/390hp +21shd 20atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 106/146hp (6/8) | `tmove 1 0` — (0,0-0,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; Blocked 15 dmg |
| 235 | 10 | `combat` | 390/390hp +6shd 20atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 68/146hp (6/8) | `tmove 1 0` — (1,3-2,3) 3D | Took 9 dmg (6 blocked) |
| 236 | 10 | `combat` | 381/390hp 20atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 68/146hp (6/8) | `tmove 1 0` — (0,3-0,4) 3T | (0,3-0,4) 3T |
| 237 | 10 | `combat` | 381/390hp 20atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 68/146hp (6/8) | `tmove 1 3` — (2,2-2,3) 4G+3S +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; +1 EXTRA TURN |
| 238 | 10 | `combat` | 381/390hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 30/146hp (6/8) | `tmove 1 0` — (1,4-1,5) 3T | (1,4-1,5) 3T |
| 239 | 10 | `combat` | 381/390hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 30/146hp (6/8) | `tmove 1 0` — (0,5-0,6) 3S | Took 18 dmg |
| 240 | 10 | `combat` | 363/390hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 30/146hp (6/8) | `tmove 1 1` — (2,0-2,1) 3C +3cactus | Cast SNAP SHOT; Dealt 30 dmg; KO'd RATTLER BANDIT; Cleared Lv 10 -> power_draft |
| 241 | 10 | `power_draft` | 363/390hp 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | (wave cleared) | `pick 0` — Drafted DESPERADO (T3 star) | Drafted DESPERADO (T3 star); Started Lv 11 (HP 363->390) |
| 242 | 11 | `combat` | 390/390hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `move 10` — (3,5-4,5) 5S +TURN +5star | +1 EXTRA TURN |
| 243 | 11 | `combat` | 390/390hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 5/15) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `move 2` — (0,4-1,4) 5C +TURN +5cactus | +1 EXTRA TURN |
| 244 | 11 | `combat` | 390/390hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]DESPERADO(T3 5/15) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `move 0` — (0,0-0,1) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Blocked 19 dmg |
| 245 | 11 | `combat` | 390/390hp +2shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]DESPERADO(T3 5/15) | [0]*BOUNTY HUNTER 188/188hp (3/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `move 1` — (0,1-1,1) 3T | Took 17 dmg (2 blocked) |
| 246 | 11 | `combat` | 373/390hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]DESPERADO(T3 5/15) | [0]*BOUNTY HUNTER 188/188hp (3/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 0` — (1,2-2,2) 3S +3star | Took 19 dmg |
| 247 | 11 | `combat` | 354/390hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]DESPERADO(T3 8/15) | [0]*BOUNTY HUNTER 188/188hp (3/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `move 1` — (3,2-4,2) 3T | (3,2-4,2) 3T |
| 248 | 11 | `combat` | 354/390hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]DESPERADO(T3 8/15) | [0]*BOUNTY HUNTER 188/188hp (3/9,0/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 0` — (2,5-2,6) 3X ~20dmg | Dealt 20 dmg |
| 249 | 11 | `combat` | 354/390hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]DESPERADO(T3 8/15) | [0]*BOUNTY HUNTER 168/188hp (3/9,3/9) · [1]DUST OUTLAW 140/140hp (3/9) | `move 6` — (5,1-5,2) 3C +3cactus | Took 19 dmg |
| 250 | 11 | `combat` | 335/390hp 20atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 5/6), [2]DESPERADO(T3 8/15) | [0]*BOUNTY HUNTER 168/188hp (3/9,3/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 1` — (1,2-2,2) 4D+3C +TURN FIRE:DUST_CLOAK | Cast SNAP SHOT, DUST CLOAK; Dealt 62 dmg; Healed 54 HP; +1 EXTRA TURN |
| 251 | 11 | `combat` | 389/390hp +21shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]DESPERADO(T3 8/15) | [0]*BOUNTY HUNTER 106/188hp (3/9,3/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 1` — (1,4-1,5) 4S +TURN +4star | +1 EXTRA TURN |
| 252 | 11 | `combat` | 389/390hp +21shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]DESPERADO(T3 12/15) | [0]*BOUNTY HUNTER 106/188hp (3/9,3/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 5` — (3,1-3,2) 3S FIRE:DESPERADO | Cast DESPERADO; Dealt 51 dmg; +1 EXTRA TURN |
| 253 | 11 | `combat` | 389/390hp +21shd 20atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 5/6), [2]DESPERADO(T3 0/15) | [0]*BOUNTY HUNTER 55/188hp (3/9,3/9) · [1]DUST OUTLAW 140/140hp (3/9) | `move 3` — (2,4-2,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; Blocked 19 dmg |
| 254 | 11 | `combat` | 389/390hp +2shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]DESPERADO(T3 0/15) | [0]*BOUNTY HUNTER 17/188hp (3/9,3/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 5` — (4,3-4,4) 3S +3star | (4,3-4,4) 3S +3star |
| 255 | 11 | `combat` | 389/390hp +2shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]DESPERADO(T3 3/15) | [0]*BOUNTY HUNTER 17/188hp (3/9,3/9) · [1]DUST OUTLAW 140/140hp (6/9) | `move 1` — (4,2-5,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 1 HP; Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 256 | 11 | `combat` | 390/390hp +3shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]DESPERADO(T3 3/15) | [0]*BOUNTY HUNTER 17/188hp (3/9,3/9) · [1]DUST OUTLAW 140/140hp (0/9) | `move 0` — (2,4-2,5) 3T | (2,4-2,5) 3T |
| 257 | 11 | `combat` | 390/390hp +3shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]DESPERADO(T3 3/15) | [0]*BOUNTY HUNTER 17/188hp (3/9,3/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 1` — (1,5-1,6) 3X ~20dmg | Dealt 17 dmg; KO'd BOUNTY HUNTER |
| 258 | 11 | `combat` | 390/390hp +3shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]DESPERADO(T3 3/15) | [1]*DUST OUTLAW 140/140hp (3/9) | `move 2` — (2,4-3,4) 3C +3cactus | Dealt 24 dmg |
| 259 | 11 | `combat` | 390/390hp +3shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]DESPERADO(T3 3/15) | [1]*DUST OUTLAW 116/140hp (6/9) | `move 0` — (2,4-3,4) 3T | (2,4-3,4) 3T |
| 260 | 11 | `combat` | 390/390hp +3shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]DESPERADO(T3 3/15) | [1]*DUST OUTLAW 116/140hp (6/9) | `move 4` — (2,3-2,4) 5S +TURN +5star | +1 EXTRA TURN |
| 261 | 11 | `combat` | 390/390hp +3shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]DESPERADO(T3 8/15) | [1]*DUST OUTLAW 116/140hp (6/9) | `move 1` — (0,5-1,5) 4C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; +1 EXTRA TURN |
| 262 | 11 | `combat` | 390/390hp +24shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 8/15) | [1]*DUST OUTLAW 116/140hp (6/9) | `move 2` — (1,5-2,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 263 | 11 | `combat` | 390/390hp +24shd 20atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 8/15) | [1]*DUST OUTLAW 116/140hp (6/9) | `move 0` — (0,2-0,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Blocked 17 dmg |
| 264 | 11 | `combat` | 390/390hp +28shd 20atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 8/15) | [1]*DUST OUTLAW 116/140hp (6/9) | `tmove 1 0` — (0,6-1,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 265 | 11 | `combat` | 390/390hp +8shd 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 8/15) | [1]*DUST OUTLAW 78/140hp (0/9) | `tmove 1 4` — (2,3-2,4) 4T +TURN | +1 EXTRA TURN |
| 266 | 11 | `combat` | 390/390hp +8shd 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 8/15) | [1]*DUST OUTLAW 78/140hp (0/9) | `tmove 1 0` — (0,6-0,7) 3T+3C +3cactus | (0,6-0,7) 3T+3C +3cactus |
| 267 | 11 | `combat` | 390/390hp +8shd 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 8/15) | [1]*DUST OUTLAW 78/140hp (0/9) | `move 1` — (0,6-1,6) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Blocked 17 dmg |
| 268 | 11 | `combat` | 390/390hp +12shd 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 8/15) | [1]*DUST OUTLAW 78/140hp (0/9) | `tmove 1 4` — (3,2-3,3) 3C +3cactus | Took 5 dmg (12 blocked) |
| 269 | 11 | `combat` | 385/390hp 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 8/15) | [1]*DUST OUTLAW 78/140hp (0/9) | `move 5` — (3,0-3,1) 4S +TURN +4star | +1 EXTRA TURN |
| 270 | 11 | `combat` | 385/390hp 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 12/15) | [1]*DUST OUTLAW 78/140hp (0/9) | `move 1` — (0,7-1,7) 3S FIRE:DESPERADO | Cast DESPERADO; Dealt 51 dmg; +1 EXTRA TURN |
| 271 | 11 | `combat` | 385/390hp 20atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 6/6), [2]DESPERADO(T3 0/15) | [1]*DUST OUTLAW 27/140hp (0/9) | `move 0` — (0,3-1,3) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 27 dmg; KO'd DUST OUTLAW; Cleared Lv 11 -> bounty_draft |
| 272 | 11 | `bounty_draft` | 385/390hp 20atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 6/6), [2]DESPERADO(T3 0/15) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 12 (HP 385->420) |
| 273 | 12 | `combat` | 420/420hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `move 10` — (2,4-2,5) 4X ~29dmg +TURN | Dealt 29 dmg; +1 EXTRA TURN |
| 274 | 12 | `combat` | 420/420hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 6/15) | [0]*CANYON BRUTE 208/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `move 2` — (1,2-1,3) 4S +TURN +4star | +1 EXTRA TURN |
| 275 | 12 | `combat` | 420/420hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 10/15) | [0]*CANYON BRUTE 208/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `move 8` — (3,3-3,4) 5D +TURN | +1 EXTRA TURN |
| 276 | 12 | `combat` | 420/420hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 13/15) | [0]*CANYON BRUTE 208/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `move 5` — (5,1-5,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Blocked 20 dmg |
| 277 | 12 | `combat` | 420/420hp +1shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 13/15) | [0]*CANYON BRUTE 208/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `tmove 0 5` — (2,6-3,6) 4G +TURN +4gold | +1 EXTRA TURN |
| 278 | 12 | `combat` | 420/420hp +1shd 20atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 13/15) | [0]*CANYON BRUTE 208/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `move 4` — (3,5-4,5) 3S+3C +3cactus FIRE:DESPERADO | Cast DESPERADO; Dealt 51 dmg; +1 EXTRA TURN |
| 279 | 12 | `combat` | 420/420hp +1shd 20atk · [0]SNAP SHOT(T1 6/6), [1]DUST CLOAK(T1 6/6), [2]DESPERADO(T3 5/15) | [0]*CANYON BRUTE 157/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `move 0` — (0,1-1,1) 3X ~20dmg+4T +TURN | Cast SNAP SHOT, DUST CLOAK; Dealt 58 dmg; +1 EXTRA TURN |
| 280 | 12 | `combat` | 420/420hp +22shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 5/15) | [0]*CANYON BRUTE 99/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `move 2` — (1,2-1,3) 3S +3star | (1,2-1,3) 3S +3star |
| 281 | 12 | `combat` | 420/420hp +22shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 8/15) | [0]*CANYON BRUTE 99/237hp (0/10) · [1]DYNAMITE KID 165/165hp (3/8) | `move 7` — (3,5-4,5) 3C +3cactus | Blocked 20 dmg |
| 282 | 12 | `combat` | 420/420hp +2shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 8/15) | [0]*CANYON BRUTE 99/237hp (0/10) · [1]DYNAMITE KID 165/165hp (3/8) | `move 5` — (1,3-1,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK |
| 283 | 12 | `combat` | 420/420hp +23shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 8/15) | [0]*CANYON BRUTE 99/237hp (7/10) · [1]DYNAMITE KID 165/165hp (6/8) | `tmove 0 4` — (3,5-3,6) 3S +3star | Dealt 24 dmg; Enemy cast DYNAMITE KID: TNT TOSS, CANYON BRUTE: HEAVY BLAST; Took 130 dmg (23 blocked) |
| 284 | 12 | `combat` | 290/420hp 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 9/15) | [0]*CANYON BRUTE 75/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `tmove 0 2` — (4,3-4,4) 3S +3star | Took 29 dmg |
| 285 | 12 | `combat` | 261/420hp 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 12/15) | [0]*CANYON BRUTE 75/237hp (0/10) · [1]DYNAMITE KID 165/165hp (3/8) | `tmove 0 0` — (1,4-1,5) 3S FIRE:DESPERADO | Cast DESPERADO; Dealt 51 dmg; +1 EXTRA TURN |
| 286 | 12 | `combat` | 261/420hp 20atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 0/15) | [0]*CANYON BRUTE 24/237hp (0/10) · [1]DYNAMITE KID 165/165hp (3/8) | `move 0` — (0,4-1,4) 3G+3C FIRE:SNAP_SHOT FIRE:DUST_CLOAK | Cast SNAP SHOT, DUST CLOAK; Dealt 24 dmg; Healed 58 HP; KO'd CANYON BRUTE; Enemy cast DYNAMITE KID: TNT TOSS; Took 4 dmg (21 blocked) |
| 287 | 12 | `combat` | 315/420hp 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [1]*DYNAMITE KID 165/165hp (0/8) | `move 1` — (3,5-3,6) 3C +3cactus | (3,5-3,6) 3C +3cactus |
| 288 | 12 | `combat` | 315/420hp 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 0/15) | [1]*DYNAMITE KID 165/165hp (0/8) | `tmove 1 0` — (0,1-0,2) 3S +3star | +1 EXTRA TURN |
| 289 | 12 | `combat` | 315/420hp 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 3/15) | [1]*DYNAMITE KID 165/165hp (0/8) | `move 0` — (2,3-3,3) 3T | Took 19 dmg |
| 290 | 12 | `combat` | 296/420hp 20atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 3/15) | [1]*DYNAMITE KID 165/165hp (0/8) | `move 4` — (3,3-4,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 291 | 12 | `combat` | 296/420hp 20atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 3/15) | [1]*DYNAMITE KID 165/165hp (0/8) | `tmove 1 3` — (2,2-2,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 58 HP; Blocked 19 dmg |
| 292 | 12 | `combat` | 354/420hp +2shd 20atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 3/15) | [1]*DYNAMITE KID 165/165hp (0/8) | `tmove 1 0` — (1,0-1,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; Took 21 dmg (2 blocked) |
| 293 | 12 | `combat` | 333/420hp 20atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 3/15) | [1]*DYNAMITE KID 127/165hp (0/8) | `move 4` — (3,3-3,4) 4D +TURN | +1 EXTRA TURN |
| 294 | 12 | `combat` | 333/420hp 20atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 3/15) | [1]*DYNAMITE KID 127/165hp (0/8) | `move 4` — (2,4-3,4) 4T +TURN | Dealt 28 dmg; +1 EXTRA TURN |
| 295 | 12 | `combat` | 333/420hp 20atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 7/15) | [1]*DYNAMITE KID 99/165hp (0/8) | `tmove 1 0` — (2,4-2,5) 3T | Took 42 dmg |
| 296 | 12 | `combat` | 291/420hp 20atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 7/15) | [1]*DYNAMITE KID 99/165hp (0/8) | `tmove 1 3` — (3,6-3,7) 3C +3cactus | Took 19 dmg |
| 297 | 12 | `combat` | 272/420hp 20atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 7/15) | [1]*DYNAMITE KID 99/165hp (0/8) | `tmove 1 3` — (2,4-3,4) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; +1 EXTRA TURN |
| 298 | 12 | `combat` | 272/420hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 7/15) | [1]*DYNAMITE KID 61/165hp (0/8) | `move 5` — (1,2-1,3) 3X ~20dmg | Dealt 20 dmg; Took 19 dmg |
| 299 | 12 | `combat` | 253/420hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 7/15) | [1]*DYNAMITE KID 41/165hp (0/8) | `move 7` — (3,6-4,6) 3S +3star | (3,6-4,6) 3S +3star |
| 300 | 12 | `combat` | 253/420hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 10/15) | [1]*DYNAMITE KID 41/165hp (0/8) | `tmove 1 7` — (3,0-4,0) 3S +3star | (3,0-4,0) 3S +3star |
| 301 | 12 | `combat` | 253/420hp 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 13/15) | [1]*DYNAMITE KID 41/165hp (0/8) | `tmove 1 2` — (1,3-1,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 58 HP |
| 302 | 12 | `combat` | 311/420hp +21shd 20atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 13/15) | [1]*DYNAMITE KID 41/165hp (0/8) | `tmove 1 1` — (2,3-2,4) 4S +TURN FIRE:DESPERADO | Cast DESPERADO; Dealt 41 dmg; KO'd DYNAMITE KID; Cleared Lv 12 -> bounty_draft |
| 303 | 12 | `bounty_draft` | 311/420hp +21shd 20atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 2/15) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 13 (HP 311->416) |
| 304 | 13 | `combat` | 416/420hp 22atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 1` — (0,3-1,3) 3X ~22dmg+4T +TURN | Dealt 22 dmg; +1 EXTRA TURN |
| 305 | 13 | `combat` | 416/420hp 22atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]*BOUNTY HUNTER 181/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 11` — (2,6-3,6) 5G +TURN +5gold | Cast SNAP SHOT; Dealt 47 dmg; +1 EXTRA TURN |
| 306 | 13 | `combat` | 416/420hp 22atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 0/15) | [0]*BOUNTY HUNTER 134/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 1` — (0,2-1,2) 3S+3C FIRE:DUST_CLOAK +3star | Cast DUST CLOAK; Healed 4 HP |
| 307 | 13 | `combat` | 420/420hp +23shd 22atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 3/15) | [0]*BOUNTY HUNTER 134/203hp (0/9,3/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 1` — (2,2-2,3) 3C +3cactus | (2,2-2,3) 3C +3cactus |
| 308 | 13 | `combat` | 420/420hp +23shd 22atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 3/15) | [0]*BOUNTY HUNTER 134/203hp (0/9,3/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 2` — (2,1-2,2) 3X ~22dmg | Dealt 22 dmg |
| 309 | 13 | `combat` | 420/420hp +23shd 22atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 6/15) | [0]*BOUNTY HUNTER 112/203hp (3/9,6/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 0` — (0,2-1,2) 4D +TURN | +1 EXTRA TURN |
| 310 | 13 | `combat` | 420/420hp +23shd 22atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 6/15) | [0]*BOUNTY HUNTER 112/203hp (3/9,6/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 4` — (2,3-3,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 47 dmg; Enemy cast BOUNTY HUNTER: TONIC SWIG; Enemy healed 28 HP |
| 311 | 13 | `combat` | 420/420hp +23shd 22atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 6/15) | [0]*BOUNTY HUNTER 93/203hp (6/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 2` — (2,5-3,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK |
| 312 | 13 | `combat` | 420/420hp +46shd 22atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 6/15) | [0]*BOUNTY HUNTER 93/203hp (6/9,3/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 5` — (3,1-4,1) 3X ~22dmg | Dealt 22 dmg |
| 313 | 13 | `combat` | 420/420hp +46shd 22atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 6/15) | [0]*BOUNTY HUNTER 71/203hp (6/9,6/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (8/9) | `move 7` — (3,2-3,3) 3X ~22dmg+3C +3cactus | Dealt 22 dmg; Enemy cast BOUNTY HUNTER: SNIPE, DUST OUTLAW: SIX-SHOOTER, BOUNTY HUNTER: TONIC SWIG; Blocked 46 dmg; Enemy healed 28 HP |
| 314 | 13 | `combat` | 420/420hp 22atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 6/15) | [0]*BOUNTY HUNTER 77/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 10` — (5,1-6,1) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Blocked 19 dmg |
| 315 | 13 | `combat` | 420/420hp +4shd 22atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 6/15) | [0]*BOUNTY HUNTER 77/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 1` — (0,2-1,2) 4T +TURN | +1 EXTRA TURN |
| 316 | 13 | `combat` | 420/420hp +4shd 22atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 9/15) | [0]*BOUNTY HUNTER 77/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 3` — (3,3-3,4) 4D +TURN | +1 EXTRA TURN |
| 317 | 13 | `combat` | 420/420hp +4shd 22atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 9/15) | [0]*BOUNTY HUNTER 77/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 5` — (5,0-5,1) 3S +3star | (5,0-5,1) 3S +3star |
| 318 | 13 | `combat` | 420/420hp +4shd 22atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 12/15) | [0]*BOUNTY HUNTER 77/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 0` — (1,2-2,2) 3S FIRE:DESPERADO | Cast DESPERADO; Dealt 63 dmg; +1 EXTRA TURN |
| 319 | 13 | `combat` | 420/420hp +4shd 22atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 0/15) | [0]*BOUNTY HUNTER 14/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 3` — (3,1-3,2) 4T +TURN | +1 EXTRA TURN |
| 320 | 13 | `combat` | 420/420hp +4shd 22atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 0/15) | [0]*BOUNTY HUNTER 14/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 3` — (4,4-5,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK |
| 321 | 13 | `combat` | 420/420hp +27shd 22atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]*BOUNTY HUNTER 14/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 0 1` — (5,0-6,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 14 dmg; KO'd BOUNTY HUNTER; Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 322 | 13 | `combat` | 420/420hp +7shd 22atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [1]*RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 1 2` — (2,5-3,5) 3S +3star | Took 11 dmg (7 blocked) |
| 323 | 13 | `combat` | 409/420hp 22atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 3/15) | [1]*RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 3` — (1,2-1,3) 4D +TURN | +1 EXTRA TURN |
| 324 | 13 | `combat` | 409/420hp 22atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 3/15) | [1]*RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 0` — (0,0-0,1) 3S +3star | (0,0-0,1) 3S +3star |
| 325 | 13 | `combat` | 409/420hp 22atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 6/15) | [1]*RATTLER BANDIT 164/164hp (6/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 1` — (2,0-3,0) 3S +3star | (2,0-3,0) 3S +3star |
| 326 | 13 | `combat` | 409/420hp 22atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 9/15) | [1]*RATTLER BANDIT 164/164hp (6/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 1 3` — (3,0-3,1) 3S +3star | Took 18 dmg |
| 327 | 13 | `combat` | 391/420hp 22atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 12/15) | [1]*RATTLER BANDIT 164/164hp (6/8) · [2]DUST OUTLAW 151/151hp (6/9) | `move 0` — (0,2-1,2) 3C +3cactus | Took 18 dmg |
| 328 | 13 | `combat` | 373/420hp 22atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 12/15) | [1]*RATTLER BANDIT 164/164hp (6/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 1 0` — (0,4-0,5) 3S FIRE:DESPERADO | Cast DESPERADO; Dealt 89 dmg; +1 EXTRA TURN |
| 329 | 13 | `combat` | 373/420hp 22atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 6/6), [2]DESPERADO(T3 0/15) | [1]*RATTLER BANDIT 75/164hp (6/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 1 2` — (1,6-1,7) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT, DUST CLOAK; Dealt 47 dmg; Healed 47 HP; +1 EXTRA TURN |
| 330 | 13 | `combat` | 420/420hp +23shd 22atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [1]*RATTLER BANDIT 28/164hp (6/8) · [2]DUST OUTLAW 151/151hp (6/9) | `move 9` — (3,5-3,6) 5D +TURN | +1 EXTRA TURN |
| 331 | 13 | `combat` | 420/420hp +23shd 22atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [1]*RATTLER BANDIT 28/164hp (6/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 1 1` — (4,4-5,4) 3X ~22dmg | Dealt 22 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 15 dmg (23 blocked) |
| 332 | 13 | `combat` | 405/420hp 22atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [1]*RATTLER BANDIT 6/164hp (6/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 1 2` — (4,4-4,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 6 dmg; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 333 | 13 | `combat` | 405/420hp 22atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]DESPERADO(T3 0/15) | [2]*DUST OUTLAW 151/151hp (0/9) | `tmove 2 7` — (3,5-4,5) 3D+3T | (3,5-4,5) 3D+3T |
| 334 | 13 | `combat` | 405/420hp 22atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]DESPERADO(T3 3/15) | [2]*DUST OUTLAW 151/151hp (3/9) | `move 0` — (0,4-0,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 15 HP; Blocked 18 dmg |
| 335 | 13 | `combat` | 420/420hp +5shd 22atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]DESPERADO(T3 3/15) | [2]*DUST OUTLAW 151/151hp (6/9) | `move 5` — (5,4-5,5) 3C +3cactus | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 15 dmg (5 blocked) |
| 336 | 13 | `combat` | 405/420hp 22atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]DESPERADO(T3 3/15) | [2]*DUST OUTLAW 151/151hp (0/9) | `tmove 2 0` — (1,4-2,4) 3D+3G +3gold | Took 18 dmg |
| 337 | 13 | `combat` | 387/420hp 22atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 5/6), [2]DESPERADO(T3 3/15) | [2]*DUST OUTLAW 151/151hp (0/9) | `move 4` — (2,2-3,2) 3T | (2,2-3,2) 3T |
| 338 | 13 | `combat` | 387/420hp 22atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 5/6), [2]DESPERADO(T3 3/15) | [2]*DUST OUTLAW 151/151hp (3/9) | `move 5` — (3,2-4,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 33 HP; Blocked 18 dmg |
| 339 | 13 | `combat` | 420/420hp +5shd 22atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 2/6), [2]DESPERADO(T3 3/15) | [2]*DUST OUTLAW 151/151hp (3/9) | `tmove 2 1` — (1,6-2,6) 3C +3cactus | (1,6-2,6) 3C +3cactus |
| 340 | 13 | `combat` | 420/420hp +5shd 22atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 5/6), [2]DESPERADO(T3 3/15) | [2]*DUST OUTLAW 151/151hp (3/9) | `move 2` — (0,4-1,4) 4T +TURN | +1 EXTRA TURN |
| 341 | 13 | `combat` | 420/420hp +5shd 22atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 5/6), [2]DESPERADO(T3 3/15) | [2]*DUST OUTLAW 151/151hp (3/9) | `tmove 2 2` — (1,3-1,4) 3G+3S FIRE:SNAP_SHOT +3star | Cast SNAP SHOT; Dealt 47 dmg; Took 13 dmg (5 blocked) |
| 342 | 13 | `combat` | 407/420hp 22atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 5/6), [2]DESPERADO(T3 6/15) | [2]*DUST OUTLAW 104/151hp (3/9) | `tmove 2 4` — (3,1-4,1) 3G+3S FIRE:SNAP_SHOT +3star | Cast SNAP SHOT; Dealt 47 dmg; Took 18 dmg |
| 343 | 13 | `combat` | 389/420hp 22atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]DESPERADO(T3 12/15) | [2]*DUST OUTLAW 57/151hp (3/9) | `tmove 2 2` — (3,3-3,4) 3D+3T | Cast DUST CLOAK; Dealt 35 dmg; Healed 31 HP; +1 EXTRA TURN |
| 344 | 13 | `combat` | 420/420hp +23shd 22atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]DESPERADO(T3 12/15) | [2]*DUST OUTLAW 22/151hp (3/9) | `move 1` — (3,2-3,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK |
| 345 | 13 | `combat` | 420/420hp +46shd 22atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]DESPERADO(T3 12/15) | [2]*DUST OUTLAW 22/151hp (6/9) | `tmove 2 2` — (2,6-3,6) 3S FIRE:DESPERADO | Cast DESPERADO; Dealt 22 dmg; KO'd DUST OUTLAW; Cleared Lv 13 -> bounty_draft |
| 346 | 13 | `bounty_draft` | 420/420hp +46shd 22atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 4/6), [2]DESPERADO(T3 0/15) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 14 (HP 420->420) |
| 347 | 14 | `combat` | 420/420hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 2` — (0,2-1,2) 4D +TURN | +1 EXTRA TURN |
| 348 | 14 | `combat` | 420/420hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 10` — (4,3-5,3) 3X ~26dmg+3S +3star | Dealt 62 dmg; Took 22 dmg |
| 349 | 14 | `combat` | 398/420hp 26atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 6/15) | [0]*CANYON BRUTE 193/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 5` — (2,6-3,6) 3D+3T | (2,6-3,6) 3D+3T |
| 350 | 14 | `combat` | 398/420hp 26atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 6/15) | [0]*CANYON BRUTE 193/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (3/9,0/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 0 5` — (4,3-4,4) 3C +3cactus | Cast SNAP SHOT; Dealt 56 dmg; Took 31 dmg |
| 351 | 14 | `combat` | 367/420hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 6/15) | [0]*CANYON BRUTE 137/255hp (8/10) · [1]BOUNTY HUNTER 210/210hp (3/9,0/9) · [2]DYNAMITE KID 177/177hp (3/8) | `move 0` — (0,2-1,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 53 HP; Enemy cast CANYON BRUTE: HEAVY BLAST; Took 5 dmg (23 blocked) |
| 352 | 14 | `combat` | 415/420hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 4/15) | [0]*CANYON BRUTE 137/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (3/9,0/9) · [2]DYNAMITE KID 177/177hp (6/8) | `move 3` — (5,0-6,0) 3S +3star | Enemy cast DYNAMITE KID: TNT TOSS; Took 25 dmg |
| 353 | 14 | `combat` | 390/420hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 7/15) | [0]*CANYON BRUTE 137/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 0 5` — (5,2-5,3) 3S+3C +3cactus +3star | Cast DESPERADO; Dealt 105 dmg; +1 EXTRA TURN |
| 354 | 14 | `combat` | 390/420hp 26atk · [0]SNAP SHOT(T1 6/6), [1]DUST CLOAK(T1 6/6), [2]DESPERADO(T3 1/15) | [0]*CANYON BRUTE 32/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 0 2` — (2,4-2,5) 3X ~26dmg | Cast SNAP SHOT, DUST CLOAK; Dealt 32 dmg; Healed 30 HP; KO'd CANYON BRUTE; Blocked 22 dmg |
| 355 | 14 | `combat` | 420/420hp +1shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 1/15) | [1]*BOUNTY HUNTER 210/210hp (7/9,7/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 0` — (2,5-2,6) 3C +3cactus | Enemy cast BOUNTY HUNTER: TONIC SWIG; Took 25 dmg (1 blocked) |
| 356 | 14 | `combat` | 395/420hp 26atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 1/15) | [1]*BOUNTY HUNTER 210/210hp (7/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 1 6` — (5,0-6,0) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 25 HP; Enemy cast BOUNTY HUNTER: SNIPE; Took 3 dmg (23 blocked) |
| 357 | 14 | `combat` | 417/420hp 26atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 1/15) | [1]*BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 1` — (0,5-1,5) 4S +TURN +4star | +1 EXTRA TURN |
| 358 | 14 | `combat` | 417/420hp 26atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 5/15) | [1]*BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 0` — (0,6-1,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; Took 22 dmg |
| 359 | 14 | `combat` | 395/420hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 5/15) | [1]*BOUNTY HUNTER 154/210hp (0/9,3/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 1 0` — (3,2-3,3) 3X ~26dmg | Dealt 26 dmg |
| 360 | 14 | `combat` | 395/420hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 5/15) | [1]*BOUNTY HUNTER 128/210hp (0/9,3/9) · [2]DYNAMITE KID 177/177hp (3/8) | `move 5` — (4,2-4,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 361 | 14 | `combat` | 395/420hp 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 5/15) | [1]*BOUNTY HUNTER 128/210hp (0/9,3/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 1 0` — (0,6-1,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; Took 22 dmg |
| 362 | 14 | `combat` | 373/420hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 5/15) | [1]*BOUNTY HUNTER 72/210hp (0/9,3/9) · [2]DYNAMITE KID 177/177hp (3/8) | `move 7` — (4,2-5,2) 4T +TURN | +1 EXTRA TURN |
| 363 | 14 | `combat` | 373/420hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 5/15) | [1]*BOUNTY HUNTER 72/210hp (0/9,3/9) · [2]DYNAMITE KID 177/177hp (3/8) | `move 8` — (5,5-5,6) 3S +3star | Enemy cast DYNAMITE KID: TNT TOSS; Took 47 dmg |
| 364 | 14 | `combat` | 326/420hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 8/15) | [1]*BOUNTY HUNTER 72/210hp (0/9,3/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 1 5` — (3,2-4,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 66 HP; Blocked 22 dmg |
| 365 | 14 | `combat` | 392/420hp +1shd 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 8/15) | [1]*BOUNTY HUNTER 72/210hp (0/9,8/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 1 1` — (2,1-2,2) 3X ~26dmg | Cast SNAP SHOT; Dealt 72 dmg; KO'd BOUNTY HUNTER; +1 EXTRA TURN |
| 366 | 14 | `combat` | 392/420hp +1shd 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 14/15) | [2]*DYNAMITE KID 177/177hp (3/8) | `tmove 2 5` — (4,1-4,2) 3C +3cactus | Took 20 dmg (1 blocked) |
| 367 | 14 | `combat` | 372/420hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 14/15) | [2]*DYNAMITE KID 177/177hp (3/8) | `move 6` — (3,5-4,5) 3S FIRE:DESPERADO | Cast DESPERADO; Dealt 74 dmg; +1 EXTRA TURN |
| 368 | 14 | `combat` | 372/420hp 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 6/6), [2]DESPERADO(T3 2/15) | [2]*DYNAMITE KID 103/177hp (3/8) | `move 1` — (0,3-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT, DUST CLOAK; Dealt 56 dmg; Healed 48 HP |
| 369 | 14 | `combat` | 420/420hp +23shd 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 5/15) | [2]*DYNAMITE KID 47/177hp (6/8) | `tmove 2 1` — (2,4-2,5) 3S +3star | Blocked 21 dmg |
| 370 | 14 | `combat` | 420/420hp +2shd 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 8/15) | [2]*DYNAMITE KID 47/177hp (6/8) | `tmove 2 0` — (2,1-2,2) 3D | Enemy cast DYNAMITE KID: TNT TOSS; Took 44 dmg (2 blocked) |
| 371 | 14 | `combat` | 376/420hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 8/15) | [2]*DYNAMITE KID 47/177hp (0/8) | `move 1` — (0,2-1,2) 4C +TURN +4cactus | +1 EXTRA TURN |
| 372 | 14 | `combat` | 376/420hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6), [2]DESPERADO(T3 8/15) | [2]*DYNAMITE KID 47/177hp (0/8) | `tmove 2 6` — (4,5-4,6) 3S +3star | (4,5-4,6) 3S +3star |
| 373 | 14 | `combat` | 376/420hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6), [2]DESPERADO(T3 11/15) | [2]*DYNAMITE KID 47/177hp (3/8) | `tmove 2 4` — (2,5-3,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 44 HP |
| 374 | 14 | `combat` | 420/420hp +23shd 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6), [2]DESPERADO(T3 11/15) | [2]*DYNAMITE KID 47/177hp (6/8) | `tmove 2 3` — (2,5-3,5) 3X ~26dmg | Dealt 47 dmg; KO'd DYNAMITE KID; Cleared Lv 14 -> bounty_draft |
| 375 | 14 | `bounty_draft` | 420/420hp +23shd 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6), [2]DESPERADO(T3 11/15) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 15 (HP 420->420) |
| 376 | 15 | `combat` | 420/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 21` — (5,5-6,5) 5D +TURN | +1 EXTRA TURN |
| 377 | 15 | `combat` | 420/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 16` — (4,6-5,6) 4C +TURN +4cactus | Dealt 34 dmg; +1 EXTRA TURN |
| 378 | 15 | `combat` | 420/420hp 28atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 4/6), [2]DESPERADO(T3 0/15) | [0]*EL DIABLO - BANDIT BOSS 472/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 6` — (3,5-4,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK |
| 379 | 15 | `combat` | 420/420hp +26shd 28atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6), [2]DESPERADO(T3 0/15) | [0]*EL DIABLO - BANDIT BOSS 472/506hp (3/9,0/10) · [1]DYNAMITE KID 183/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 11` — (4,0-5,0) 3T+3C +3cactus | Took 1 dmg (26 blocked) |
| 380 | 15 | `combat` | 419/420hp 28atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 4/6), [2]DESPERADO(T3 0/15) | [0]*EL DIABLO - BANDIT BOSS 472/506hp (6/9,0/10) · [1]DYNAMITE KID 183/183hp (6/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 2` — (1,0-1,1) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 1 HP; Blocked 23 dmg |
| 381 | 15 | `combat` | 420/420hp +3shd 28atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6), [2]DESPERADO(T3 0/15) | [0]*EL DIABLO - BANDIT BOSS 472/506hp (6/9,0/10) · [1]DYNAMITE KID 183/183hp (6/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 0` — (0,5-1,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg |
| 382 | 15 | `combat` | 420/420hp +3shd 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]DESPERADO(T3 0/15) | [0]*EL DIABLO - BANDIT BOSS 405/506hp (6/9,0/10) · [1]DYNAMITE KID 183/183hp (6/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 2` — [target 1] (3,4-3,5) 3X ~28dmg | Targeted [1] DYNAMITE KID; Dealt 28 dmg; Took 20 dmg (3 blocked) |
| 383 | 15 | `combat` | 400/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]DESPERADO(T3 0/15) | [0]EL DIABLO - BANDIT BOSS 405/506hp (6/9,0/10) · [1]*DYNAMITE KID 155/183hp (6/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 5` — (5,0-6,0) 3S +3star | (5,0-6,0) 3S +3star |
| 384 | 15 | `combat` | 400/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]DESPERADO(T3 3/15) | [0]EL DIABLO - BANDIT BOSS 405/506hp (6/9,3/10) · [1]*DYNAMITE KID 155/183hp (6/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 1` — (0,4-1,4) 4D +TURN | +1 EXTRA TURN |
| 385 | 15 | `combat` | 400/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]DESPERADO(T3 6/15) | [0]EL DIABLO - BANDIT BOSS 405/506hp (6/9,3/10) · [1]*DYNAMITE KID 155/183hp (6/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 7` — (5,4-5,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Dealt 34 dmg; Healed 20 HP; Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY, DYNAMITE KID: TNT TOSS; Took 56 dmg (26 blocked) |
| 386 | 15 | `combat` | 364/420hp 28atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6), [2]DESPERADO(T3 6/15) | [0]EL DIABLO - BANDIT BOSS 405/506hp (0/9,3/10) · [1]*DYNAMITE KID 121/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 2` — (1,5-2,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg; Took 23 dmg |
| 387 | 15 | `combat` | 341/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]DESPERADO(T3 6/15) | [0]EL DIABLO - BANDIT BOSS 405/506hp (0/9,3/10) · [1]*DYNAMITE KID 54/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 0` — (0,1-1,1) 3X ~28dmg | Dealt 28 dmg |
| 388 | 15 | `combat` | 341/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]DESPERADO(T3 6/15) | [0]EL DIABLO - BANDIT BOSS 405/506hp (3/9,3/10) · [1]*DYNAMITE KID 26/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 0` — (1,1-2,1) 3C +3cactus | Took 23 dmg |
| 389 | 15 | `combat` | 318/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]DESPERADO(T3 6/15) | [0]EL DIABLO - BANDIT BOSS 405/506hp (3/9,3/10) · [1]*DYNAMITE KID 26/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 0` — (2,3-3,3) 3D | Took 32 dmg |
| 390 | 15 | `combat` | 286/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]DESPERADO(T3 6/15) | [0]EL DIABLO - BANDIT BOSS 405/506hp (6/9,3/10) · [1]*DYNAMITE KID 26/183hp (6/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 2` — (2,7-3,7) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 73 HP |
| 391 | 15 | `combat` | 359/420hp +26shd 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]DESPERADO(T3 6/15) | [0]EL DIABLO - BANDIT BOSS 405/506hp (6/9,6/10) · [1]*DYNAMITE KID 26/183hp (6/8) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 1 1` — (1,7-2,7) 3S +3star | Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY, DYNAMITE KID: TNT TOSS; Took 33 dmg (26 blocked) |
| 392 | 15 | `combat` | 326/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]DESPERADO(T3 9/15) | [0]EL DIABLO - BANDIT BOSS 405/506hp (0/9,6/10) · [1]*DYNAMITE KID 26/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 1 1` — (0,5-0,6) 3T | Cast SNAP SHOT; Dealt 26 dmg; KO'd DYNAMITE KID |
| 393 | 15 | `combat` | 326/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]DESPERADO(T3 12/15) | [0]*EL DIABLO - BANDIT BOSS 405/506hp (0/9,6/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 0 1` — (1,2-1,3) 3C +3cactus | (1,2-1,3) 3C +3cactus |
| 394 | 15 | `combat` | 326/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]DESPERADO(T3 12/15) | [0]*EL DIABLO - BANDIT BOSS 405/506hp (0/9,6/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 2 2` — [target 2] (3,1-3,2) 3X ~28dmg | Targeted [2] RATTLER BANDIT; Dealt 28 dmg; Took 24 dmg |
| 395 | 15 | `combat` | 302/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]DESPERADO(T3 12/15) | [0]EL DIABLO - BANDIT BOSS 405/506hp (0/9,6/10) · [2]*RATTLER BANDIT 148/176hp (6/8) | `move 10` — (3,5-3,6) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 73 HP |
| 396 | 15 | `combat` | 375/420hp +26shd 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]DESPERADO(T3 12/15) | [0]EL DIABLO - BANDIT BOSS 405/506hp (3/9,6/10) · [2]*RATTLER BANDIT 148/176hp (6/8) | `tmove 2 0` — (0,2-1,2) 3S FIRE:DESPERADO | Cast DESPERADO; Dealt 89 dmg; +1 EXTRA TURN |
| 397 | 15 | `combat` | 375/420hp +26shd 28atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 4/6), [2]DESPERADO(T3 0/15) | [0]EL DIABLO - BANDIT BOSS 405/506hp (3/9,6/10) · [2]*RATTLER BANDIT 59/176hp (6/8) | `tmove 2 7` — (4,3-5,3) 3C FIRE:DUST_CLOAK | Cast SNAP SHOT, DUST CLOAK; Dealt 59 dmg; Healed 45 HP; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 398 | 15 | `combat` | 420/420hp +52shd 28atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 1/6), [2]DESPERADO(T3 3/15) | [0]*EL DIABLO - BANDIT BOSS 405/506hp (3/9,6/10) | `move 1` — (0,1-1,1) 4C +TURN +4cactus | +1 EXTRA TURN |
| 399 | 15 | `combat` | 420/420hp +52shd 28atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 5/6), [2]DESPERADO(T3 3/15) | [0]*EL DIABLO - BANDIT BOSS 405/506hp (3/9,6/10) | `tmove 0 0` — (0,2-1,2) 3X ~28dmg | Dealt 28 dmg; Blocked 35 dmg |
| 400 | 15 | `combat` | 420/420hp +17shd 28atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 5/6), [2]DESPERADO(T3 3/15) | [0]*EL DIABLO - BANDIT BOSS 377/506hp (3/9,6/10) | `move 2` — (3,4-3,5) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg; +1 EXTRA TURN |

<details>
<summary>Board States & Raw JSON Replies by Turn (400 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":0} -> move 0 | tok=1037p(512c)+5o 1402ms
  r0:TXXTTSTT r1:SGXXTGST r2:GCGTSTDS r3:TTGDDTTX r4:SXXCCGDT r5:STGDXTGT r6:GSSDSSXC
#002 Lv01 T02 [combat] reply={"m":5} -> move 5 | tok=910p(384c)+5o 523ms
  r0:TTSDGXTT r1:SGXCTSST r2:GCGTSGDS r3:TTGDDTTX r4:SXXCCGDT r5:STGDXTGT r6:GSSDSSXC
#003 Lv01 T03 [combat] reply={"m":0} -> move 0 | tok=867p(384c)+5o 487ms
  r0:TTSTDSTD r1:SGXDGXST r2:GCGCTSDX r3:TTGTSGXT r4:SXXDDTDT r5:STGCCGGS r6:GSDDXTXC
#004 Lv01 T04 [combat] reply={"m":5} -> move 5 | tok=850p(384c)+5o 492ms
  r0:TDGSDSTG r1:SXXDGXSS r2:GCGCTSDX r3:TTDTSGXD r4:SXXDDTDX r5:STGCCGGS r6:GSDDXTXC
#005 Lv01 T05 [combat] reply={"m":0} -> move 0 | tok=819p(384c)+5o 477ms
  r0:GDGSDCXC r1:CXXDGSCS r2:SCGCTSGX r3:TTDTSGTG r4:SXXDDTSS r5:GTGCCGGS r6:TGDDXTXC
#006 Lv01 T06 [combat] reply={"m":0} -> move 0 | tok=882p(384c)+5o 497ms
  r0:GDCDTDSD r1:CXGSDSXS r2:SCXDGSGX r3:TTGCTGTG r4:SXXTSTSS r5:GTGCCGGS r6:TGDDXTXC
#007 Lv01 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=873p(384c)+9o 526ms
  r0:GDCCDCCD r1:CXGSTTXS r2:SCXDGXGX r3:TTGCTGTG r4:SXXTSTSS r5:GTGCCGGS r6:TGDDXTXC
#008 Lv01 T07 [bounty_draft] reply={"p":1} -> pick 1 | tok=697p(384c)+5o 492ms
#009 Lv02 T01 [combat] reply={"m":4} -> move 4 | tok=885p(512c)+5o 508ms
  r0:XXGDDCST r1:CXTDCSTD r2:TDTXSDSC r3:XGCDDXCS r4:DXSTXTXT r5:TTCTSXCD r6:GSDSTDGT
#010 Lv02 T02 [combat] reply={"m":0} -> move 0 | tok=929p(384c)+5o 545ms
  r0:GTTSGTTC r1:CXDCSSGT r2:TDTDXCSD r3:XGTDCDTC r4:DXSTDTCT r5:TTCTSXCD r6:GSDSTDGT
#011 Lv02 T03 [combat] reply={"m":6} -> move 6 | tok=899p(384c)+5o 531ms
  r0:GGXGXDTC r1:CTSDGTGT r2:TXTCXCSD r3:XGDDCDTC r4:DXSTDTCT r5:TTCTSXCD r6:GSDSTDGT
#012 Lv02 T04 [combat] reply={"m":4} -> move 4 | tok=888p(384c)+5o 477ms
  r0:GGXCCSTC r1:CTXGXDGT r2:TXSDGTSD r3:XGTCXCTC r4:DXSTCTCT r5:TTCTSXCD r6:GSDSTDGT
#013 Lv02 T05 [combat] reply={"m":0} -> move 0 | tok=780p(384c)+5o 507ms
  r0:GGXCCDGC r1:CTTGXDXT r2:TSSDGTSD r3:XGTCXSTC r4:DXSTCDGT r5:TTCTSXSD r6:GSDSTDGT
#014 Lv02 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=754p(384c)+9o 500ms
  r0:GDTXCDGC r1:GGXCXDXT r2:CSSGGTSD r3:XGCCXSTC r4:DXSGCDGT r5:TTCDSXSD r6:GSDSTDGT
#015 Lv02 T07 [combat] reply={"m":1} -> move 1 | tok=771p(384c)+5o 475ms
  r0:GDTTGDGC r1:GGSCXDXT r2:CSTCCTSD r3:XGSGGSTC r4:DXSGXDGT r5:TTCDSXSD r6:GSDSTDGT
#016 Lv02 T08 [combat] reply={"m":2} -> move 2 | tok=801p(384c)+5o 516ms
  r0:GDCTGDGC r1:GGTCXDXT r2:CTXCCTSD r3:XGCGGSTC r4:DXTGXDGT r5:TTCDSXSD r6:GSDSTDGT
#017 Lv02 T09 [combat] reply={"m":1} -> move 1 | tok=851p(384c)+5o 470ms
  r0:XTTXGDGC r1:GDGTGDXT r2:GGCCXTSD r3:CTTCCSTC r4:DCTGXDGT r5:TTCDSXSD r6:GSDSTDGT
#018 Lv02 T10 [combat] reply={"m":1} -> move 1 | tok=829p(384c)+5o 403ms
  r0:XDSSDDGC r1:TSXTGDXT r2:XDXXGTSD r3:GDCCXSTC r4:CTTGXDGT r5:DCCDSXSD r6:GSDSTDGT
#019 Lv02 T11 [combat] reply={"m":0} -> move 0 | tok=782p(384c)+5o 511ms
  r0:XSSGTDGC r1:TDSSCDXT r2:SDXTXTSD r3:GTCCDSTC r4:CTTGGDGT r5:DCCDGSSD r6:GSDSTDGT
#020 Lv02 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=857p(384c)+9o 501ms
  r0:XSDGTGGC r1:TDSXTDXT r2:SDXGCDSD r3:GTCTXTTC r4:CTTCDSDT r5:DCCDGSSD r6:GSDSTDGT
#021 Lv02 T13 [combat] reply={"m":0} -> move 0 | tok=839p(384c)+5o 466ms
  r0:XGXDTGGC r1:TTSGTDXT r2:SGSGCDSD r3:GTCTXTTC r4:CTTCDSDT r5:DCCDGSSD r6:GSDSTDGT
#022 Lv02 T13 [bounty_draft] reply={"p":0} -> pick 0 | tok=704p(384c)+5o 419ms
#023 Lv03 T01 [combat] reply={"m":0} -> move 0 | tok=850p(384c)+5o 498ms
  r0:GCTXXDXC r1:DSGCSGDG r2:SSTXGTTC r3:GGXSTXGS r4:SSTCCXCC r5:CSDGGTDD r6:GXSTGTXS
#024 Lv03 T02 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=838p(384c)+9o 538ms
  r0:GSTCGXDC r1:DSGCSGDG r2:SXTXGTTC r3:GCXSTXGS r4:SGTCCXCC r5:CSDGGTDD r6:GXSTGTXS
#025 Lv03 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=844p(384c)+9o 464ms
  r0:GDDXGXDC r1:DSTCSSDG r2:SSGCSTTC r3:GCTSTXGS r4:SGTCCXCC r5:CSDGGTDD r6:GXSTGTXS
#026 Lv03 T04 [combat] reply={"m":0} -> move 0 | tok=818p(384c)+5o 506ms
  r0:GCSTGXDC r1:GSTXSSDG r2:SSGGSTTC r3:GCTXTXGS r4:SGTSCXCC r5:CSDGGTDD r6:GXSTGTXS
#027 Lv03 T05 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=873p(384c)+9o 491ms
  r0:GSCTSCST r1:GSTXGCSC r2:SXGGSXDG r3:GCTXSSDC r4:SGTSXXGS r5:CSDGGTDD r6:GXSTGTXS
#028 Lv03 T06 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=901p(384c)+9o 458ms
  r0:GCDDCDGC r1:GSXGSXCS r2:SXCDGXTC r3:GCDXGCCG r4:SGCSCXSS r5:CSDGCTGD r6:GXSTSTXS
#029 Lv03 T07 [combat] reply={"m":3} -> move 3 | tok=902p(384c)+5o 508ms
  r0:GCSDCXGC r1:GSSGSCCS r2:SXGDGTTC r3:GDDXGDCG r4:SGXSCCSS r5:CSDGCTGD r6:GXSTSTXS
#030 Lv03 T08 [combat] reply={"m":0} -> move 0 | tok=856p(384c)+5o 493ms
  r0:GDTGSGGC r1:GCSDCXGS r2:SXGDSDTC r3:GDDXXTCG r4:SGXSGXSS r5:CSDGXTGD r6:GXSTSDXS
#031 Lv03 T09 [combat] reply={"m":1} -> move 1 | tok=839p(384c)+5o 492ms
  r0:GTXCCDTC r1:GDTCDXGS r2:SCSSCXTC r3:GXGDSDCG r4:SGXSGTSS r5:CSDGXTGD r6:GXSTSDXS
#032 Lv03 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=788p(384c)+9o 494ms
  r0:SDDXCDTC r1:TTXCDXGS r2:CDTCCXTC r3:CXGDSDCG r4:SGXSGTSS r5:CSDGXTGD r6:GXSTSDXS
#033 Lv03 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=804p(384c)+9o 490ms
  r0:STSTTSTC r1:TTXGDDGS r2:CDTXCXTC r3:CXGDSDCG r4:SGXSGTSS r5:CSDGXTGD r6:GXSTSDXS
#034 Lv03 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=790p(384c)+9o 498ms
  r0:SSDXGTTC r1:TTGSTSGS r2:CDTGCXTC r3:CXGDSDCG r4:SGXSGTSS r5:CSDGXTGD r6:GXSTSDXS
#035 Lv03 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=791p(384c)+9o 519ms
  r0:TSDXSCTC r1:STGSGSGS r2:GDTGCXTC r3:SXGDSDCG r4:TGXSGTSS r5:SSDGXTGD r6:GXSTSDXS
#036 Lv03 T14 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=819p(384c)+9o 485ms
  r0:TSTTGTTC r1:STDSCCGS r2:GDTXCXTC r3:SXGDSDCG r4:TGXSGTSS r5:SSDGXTGD r6:GXSTSDXS
#037 Lv03 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=760p(384c)+9o 488ms
  r0:DSGXGTTC r1:SSDSCCGS r2:GDTXCXTC r3:SXGDSDCG r4:TGXSGTSS r5:SSDGXTGD r6:GXSTSDXS
#038 Lv03 T16 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=781p(384c)+9o 505ms
  r0:TGXXGTTC r1:STDDCCGS r2:DSGXCXTC r3:GDTDSDCG r4:SXGSGTSS r5:TGXGXTGD r6:GXDTSDXS
#039 Lv03 T17 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=773p(384c)+9o 486ms
  r0:CCGDGTTC r1:TGGTCCGS r2:SSDXCXTC r3:DDCDSDCG r4:STXSGTSS r5:TSTGXTGD r6:GDDTSDXS
#040 Lv03 T18 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=773p(384c)+9o 531ms
  r0:GCGXGTTC r1:CCXDCCGS r2:TGDTCXTC r3:SSCXSDCG r4:STXSGTSS r5:TSTGXTGD r6:GDDTSDXS
#041 Lv03 T19 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=790p(384c)+9o 496ms
  r0:GGCTGTTC r1:CDGDCCGS r2:TXDTCXTC r3:SCCXSDCG r4:TCXSGTSS r5:TGTGXTGD r6:GDDTSDXS
#042 Lv03 T19 [bounty_draft] reply={"p":2} -> pick 2 | tok=697p(384c)+5o 446ms
#043 Lv04 T01 [combat] reply={"m":1} -> move 1 | tok=974p(384c)+5o 438ms
  r0:GGTCXXTD r1:TDSCDCCS r2:GSSDCDXC r3:SDDCGSDS r4:CXDXDXSC r5:DCXTXTSX r6:XDGGTDGT
#044 Lv04 T02 [combat] reply={"m":5} -> move 5 | tok=892p(384c)+5o 496ms
  r0:GGTXCSCD r1:TDSGSXDS r2:GSSGDCTC r3:SDDTGSDS r4:CXDXDXSC r5:DCXTXTSX r6:XDGGTDGT
#045 Lv04 T03 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=927p(384c)+9o 490ms
  r0:SXCDSSCD r1:TDTDCXDS r2:GTGXSCTC r3:TXTGGSDS r4:GDSTDXSC r5:TXDTXTSX r6:XXGGTDGT
#046 Lv04 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=848p(384c)+9o 535ms
  r0:DGCTXSCD r1:SXCDCXDS r2:TCTSSCTC r3:GDGXGSDS r4:TXTGDXSC r5:GSSTXTSX r6:XXGGTDGT
#047 Lv04 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=834p(384c)+9o 544ms
  r0:DGCTXSCD r1:SSCDCXDS r2:TTDSSCTC r3:GDGXGSDS r4:TXTGDXSC r5:GSSTXTSX r6:XXGGTDGT
#048 Lv04 T06 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=836p(384c)+9o 498ms
  r0:DGCGGTCD r1:SSCTXTDS r2:TTDDCXTC r3:GDGXGCDS r4:TXTGDXSC r5:GSSTXTSX r6:XXGGTDGT
#049 Lv04 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=817p(384c)+9o 504ms
  r0:DGCDTXTX r1:SSCGGSCS r2:TTDTXXGS r3:GDGDCDSC r4:TXTXGXSD r5:GSSGDTDX r6:XXGGDTGT
#050 Lv04 T08 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=860p(384c)+9o 513ms
  r0:DGTSTXTX r1:DGCSGSCS r2:SSCCXXGS r3:GDGGCDSC r4:TXTXGXSD r5:GSSGDTDX r6:XXGGDTGT
#051 Lv04 T09 [combat] reply={"m":2} -> move 2 | tok=818p(384c)+5o 485ms
  r0:DXXCTXTX r1:DCTDGSCS r2:SSCGXXGS r3:GSCDCDSC r4:TDGDXXSD r5:GXTCDTDX r6:XXGCDTGT
#052 Lv04 T10 [combat] reply={"m":1} -> move 1 | tok=922p(384c)+5o 781ms
  r0:DXXCTXTG r1:DCTDGGTX r2:SSCGXGSG r3:GSCDCSGT r4:TDGDXDTD r5:GXTCDTDX r6:XXGCDTGT
#053 Lv04 T11 [combat] reply={"m":4} -> move 4 | tok=943p(384c)+5o 515ms
  r0:DDSCSGXX r1:DCTDTCCG r2:SSCCXXSX r3:GSCDCGSG r4:TDGSXSGT r5:GXTGDTTX r6:XXGGDTGT
#054 Lv04 T12 [combat] reply={"m":3} -> move 3 | tok=813p(384c)+5o 488ms
  r0:DDXTXCSS r1:DCSCGXDD r2:SSTDSDTG r3:GSCDTGST r4:TDGSXSGC r5:GXTGDTXD r6:XXGGDTGG
#055 Lv04 T12 [bounty_draft] reply={"p":2} -> pick 2 | tok=698p(384c)+5o 482ms
#056 Lv05 T01 [combat] reply={"m":11} -> move 11 | tok=955p(384c)+5o 505ms
  r0:TTGTDSST r1:DGGXSCCG r2:SSXSGCCT r3:XSXTCSGT r4:SGGTDDGX r5:DCXXCGDS r6:TTCSXDST
#057 Lv05 T02 [combat] reply={"m":0} -> move 0 | tok=891p(384c)+5o 500ms
  r0:STCXDSST r1:CXGGDCCG r2:DGTGSCCT r3:XSXSGSGT r4:SGGTCDGX r5:DCGTDGDS r6:TTCSCDST
#058 Lv05 T03 [combat] reply={"m":16} -> move 16 | tok=1055p(384c)+5o 495ms
  r0:STCXDSDC r1:CXGGDDGX r2:DGTGSDDS r3:XSXSGXSG r4:SGGTCSSX r5:DCGTDCCS r6:TTCSCSST
#059 Lv05 T04 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=865p(384c)+9o 501ms
  r0:STCXDSSC r1:CXGGDDTX r2:DGTGSDSS r3:XSXSGXXG r4:SGGTCSDX r5:DCGTDCGC r6:TTCSCSDT
#060 Lv05 T05 [combat] reply={"m":4} -> move 4 | tok=899p(384c)+5o 581ms
  r0:STCXDCST r1:CXGGDSCC r2:DGTGSDSX r3:XSXSGDTS r4:SGGTCSDG r5:DCGTDCGC r6:TTCSCSDT
#061 Lv05 T06 [combat] reply={"m":2} -> move 2 | tok=889p(384c)+5o 398ms
  r0:STCXDXGT r1:CXGGDCDC r2:DGTGSTGX r3:XSXSGSTS r4:SGGTCSSG r5:DCGTDGGC r6:TTCSCSDT
#062 Lv05 T07 [combat] reply={"m":2} -> move 2 | tok=808p(384c)+5o 523ms
  r0:STCCTSST r1:CXGTSGGC r2:DGTGCCDX r3:XSXSTXTS r4:SGGTCCSG r5:DCGTDGGC r6:TTCSCSDT
#063 Lv05 T08 [combat] reply={"m":1} -> move 1 | tok=918p(384c)+5o 476ms
  r0:STCXCTST r1:CXGDTSGC r2:DGTTSGDX r3:XSXGSXTS r4:SGGTCCSG r5:DCGGDGGC r6:TTCSCSDT
#064 Lv05 T09 [combat] reply={"m":6} -> move 6 | tok=883p(384c)+5o 546ms
  r0:SSCCTTST r1:CTXGDSGC r2:DGCGCGDX r3:XSSDSSTS r4:SGSTCCSG r5:DCCGDGGC r6:TTCSCSDT
#065 Lv05 T10 [combat] reply={"m":0} -> move 0 | tok=855p(384c)+5o 447ms
  r0:SSCCSTST r1:CTXGTTST r2:DGCGDSGC r3:XSSDCGDX r4:SGSTCCTG r5:DCCGDGGC r6:TTCSCSDT
#066 Lv05 T11 [combat] reply={"m":0} -> move 0 | tok=904p(384c)+5o 499ms
  r0:SSCXDSSX r1:CTXCXGCT r2:DGCGDDGC r3:XSSDCGDX r4:SGSTCCTG r5:DCCGDGGC r6:TTCSCSDT
#067 Lv05 T12 [combat] reply={"m":8} -> move 8 | tok=1010p(384c)+5o 682ms
  r0:SSXCCSSX r1:CTCCDGCT r2:DGCGGDGC r3:XSSDCGDX r4:SGSTTCTG r5:DCCGSGGC r6:TTCSDSDT
#068 Lv05 T13 [combat] reply={"m":6,"t":0} -> tmove 0 6 | tok=895p(384c)+9o 548ms
  r0:SSTDXXSX r1:CTXTSTCT r2:DGCCDXDC r3:XSSDCSDX r4:SGSTTCTG r5:DCCGSGGC r6:TTCSDSDT
#069 Lv05 T14 [combat] reply={"m":2} -> move 2 | tok=881p(384c)+5o 554ms
  r0:SSTDGSXC r1:CTXTXGDG r2:DGCCDXCT r3:XSSDCDDC r4:SGSTTSDX r5:DCCGSCTC r6:TTCSDSDT
#070 Lv05 T15 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=818p(384c)+9o 512ms
  r0:SSDDCDXC r1:CTTSXSXG r2:DGXDGGDT r3:XSSTXXCC r4:SGSTTSDX r5:DCCGSCTC r6:TTCSDSDT
#071 Lv05 T16 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=849p(384c)+9o 537ms
  r0:TTXDSCXC r1:SSCSXSXG r2:CTTDGGDT r3:DGXTXXCC r4:XGSTTSDX r5:DCCGSCTC r6:TTCSDSDT
#072 Lv05 T17 [combat] reply={"m":0} -> move 0 | tok=889p(384c)+5o 555ms
  r0:TTGXCDXC r1:SSXDSCXG r2:CTDSXSDT r3:DGGDGGCC r4:XGGSTSDX r5:DCDGSCTC r6:TTXSDSDT
#073 Lv05 T18 [combat] reply={"m":8} -> move 8 | tok=934p(384c)+5o 495ms
  r0:TTSDXSXC r1:SSGTSDXG r2:CTDDCCDT r3:DGGDGGCC r4:XGGSTSDX r5:DCDGSCTC r6:TTXSDSDT
#074 Lv05 T19 [combat] reply={"m":8} -> move 8 | tok=920p(384c)+5o 492ms
  r0:TTSDCGDG r1:SSGDXTXC r2:CTDTXSXG r3:DGGDSDDT r4:XGGDGGDX r5:DCDGTCTC r6:TTXSDSDT
#075 Lv05 T20 [combat] reply={"m":4} -> move 4 | tok=917p(384c)+5o 519ms
  r0:TDTGXGDG r1:STSDCGXC r2:CSGDXTXG r3:DTDTXSDT r4:XGGDSDDX r5:DCDDTCTC r6:TTXSDSDT
#076 Lv05 T21 [combat] reply={"m":3} -> move 3 | tok=863p(384c)+5o 466ms
  r0:TDTSXGDG r1:STSSCGXC r2:CSGTXTXG r3:DTTDXSDT r4:XGGXSDDX r5:DCDGTCTC r6:TTXSDSDT
#077 Lv05 T22 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=935p(384c)+9o 504ms
  r0:SGCTXGDG r1:TDTSCGXC r2:CTGTXTXG r3:DTTDXSDT r4:XGGXSDDX r5:DCDGTCTC r6:TTXSDSDT
#078 Lv05 T23 [combat] reply={"m":0} -> move 0 | tok=802p(384c)+5o 504ms
  r0:SXCTXGDG r1:TSDSGGXC r2:CDGTCTXG r3:DTTDCSDT r4:XDGXSDDX r5:DCDGTCTC r6:TTXSDSDT
#079 Lv05 T24 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=788p(384c)+9o 561ms
  r0:DXTXCDDG r1:SCGSXGXC r2:SGCTCTXG r3:TXCSCSDT r4:CSGXSDDX r5:XCGGTCTC r6:TTXSDSDT
#080 Lv05 T25 [combat] reply={"m":2} -> move 2 | tok=854p(384c)+5o 430ms
  r0:DXTTSDDG r1:SCGXCDXC r2:SGCCSGXG r3:TXCTCTDT r4:CSGXCDDX r5:XCGGTCTC r6:TTXSDSDT
#081 Lv05 T26 [combat] reply={"m":4} -> move 4 | tok=817p(384c)+5o 509ms
  r0:DXGSCDDG r1:SCTTSDXC r2:SGGXGGXG r3:TXCTGTDT r4:CSGXCDDX r5:XCGGTCTC r6:TTXSDSDT
#082 Lv05 T27 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=814p(384c)+9o 600ms
  r0:DXGSGTDS r1:SCTTCDXG r2:SGGXSDTC r3:TXCTGTDT r4:CSGXCDXX r5:XCGGTCXC r6:TTXSDSTT
#083 Lv05 T28 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=843p(384c)+9o 485ms
  r0:DXGSGXSG r1:SCTTCSDS r2:SGGXSSXG r3:TXCTGXTC r4:CSGXCTXX r5:XCGGTCXC r6:TTXSDSTT
#084 Lv05 T28 [power_draft] reply={"p":2} -> pick 2 | tok=735p(384c)+5o 479ms
#085 Lv06 T01 [combat] reply={"m":3} -> move 3 | tok=846p(384c)+5o 508ms
  r0:CXCSSGDT r1:XGGCXTSX r2:DCSCXDTX r3:GDDTSSCT r4:SGSTTSGG r5:GCDGXXSD r6:XXGSSGCC
#086 Lv06 T02 [combat] reply={"m":8} -> move 8 | tok=968p(384c)+5o 499ms
  r0:CXCXTXGX r1:XGGSSGDT r2:DCSCSCSX r3:GDDCTGTX r4:SGSTSSCT r5:GCDGSDXD r6:XXGSGGCC
#087 Lv06 T03 [combat] reply={"m":10} -> move 10 | tok=975p(384c)+5o 519ms
  r0:CXGCTSGX r1:XGCXTXDT r2:DCGSSGSX r3:GDSCSCTX r4:SGDCTGCT r5:GCSTSSXD r6:XXDSSDCC
#088 Lv06 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=997p(384c)+9o 477ms
  r0:CXXTXXGX r1:XGGCTSDT r2:DCCXTXSX r3:GDGSSGTX r4:SGSCSCCT r5:GCDCTGXD r6:XXDTSDCC
#089 Lv06 T05 [combat] reply={"m":9} -> move 9 | tok=943p(384c)+5o 500ms
  r0:CTGDCXGS r1:XGGCDSDS r2:DCCXSXSD r3:GDGSSGTT r4:SGSCDCCT r5:GCDCTGXD r6:XXDTSDCC
#090 Lv06 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=854p(384c)+9o 501ms
  r0:CXDSDGSS r1:CDSDXCGS r2:XSTGDTGD r3:DTXTSXDT r4:SGSCCGTT r5:GCDCTGXD r6:XXDTSDCC
#091 Lv06 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=825p(384c)+9o 476ms
  r0:CDGSDGSS r1:CXSSXCGS r2:STTGDTGD r3:DTXTSXDT r4:SGSCCGTT r5:GCDCTGXD r6:XXDTSDCC
#092 Lv06 T08 [combat] reply={"m":0} -> move 0 | tok=848p(384c)+5o 558ms
  r0:CCSCDGSS r1:CTSDXCGS r2:XDGSDTGD r3:DTXGSXDT r4:SGSCCGTT r5:GCDCTGXD r6:XXDTSDCC
#093 Lv06 T09 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=854p(384c)+9o 469ms
  r0:GCTCGGSS r1:CTGXGCGS r2:XDGSCTGD r3:DTXGXXDT r4:SGSCCGTT r5:GCDCTGXD r6:XXDTSDCC
#094 Lv06 T10 [combat] reply={"m":1} -> move 1 | tok=914p(384c)+5o 473ms
  r0:GCCXGCTC r1:CTGGDGGT r2:XDGXTXGS r3:DTTSCTDT r4:SGSCCGTT r5:GCDCTGXD r6:XXDTSDCC
#095 Lv06 T11 [combat] reply={"m":0} -> move 0 | tok=877p(384c)+5o 517ms
  r0:GCTTDGCC r1:CTCXDCTT r2:XDGXTXGS r3:DTTSCTDT r4:SGSCCGTT r5:GCDCTGXD r6:XXDTSDCC
#096 Lv06 T12 [combat] reply={"m":4} -> move 4 | tok=915p(384c)+5o 570ms
  r0:CCSXDGCC r1:GTXGDCTT r2:XDGCTXGS r3:DTTSCTDT r4:SGSCCGTT r5:GCDCTGXD r6:XXDTSDCC
#097 Lv06 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=834p(384c)+9o 496ms
  r0:CCSTDGCC r1:GTXGDCTT r2:XDGCTXGS r3:DTTSSTDT r4:SGSXCGTT r5:GCDGTGXD r6:XXDTSDCC
#098 Lv06 T14 [combat] reply={"m":4} -> move 4 | tok=836p(384c)+5o 396ms
  r0:CCSTDSDS r1:GTXGDXCS r2:XDGCTGTT r3:DTTSSXGS r4:SGSXCGDT r5:GCDGTGXD r6:XXDTSDCC
#099 Lv06 T15 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=853p(384c)+9o 521ms
  r0:CCSTDCDS r1:GTXGDXCS r2:XDGCTSTT r3:DTTSSTXS r4:SGSXCSDT r5:GCDGTXXD r6:XXDTSDCC
#100 Lv06 T16 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=796p(384c)+9o 485ms
  r0:CCSCSSCC r1:GTXTCXGD r2:XDGGDSDX r3:DTTCDXXG r4:SGSXCSDT r5:GCDGTXXD r6:XXDTSDCC
#101 Lv06 T17 [combat] reply={"m":0} -> move 0 | tok=822p(384c)+5o 474ms
  r0:GXCSCDSD r1:GTXTCDCC r2:XDGGDXGD r3:DTTCDSDG r4:SGSXCSDT r5:GCDGTXXD r6:XXDTSDCC
#102 Lv06 T18 [combat] reply={"m":0} -> move 0 | tok=846p(384c)+5o 411ms
  r0:GXCSGGCC r1:GTXTCDSS r2:XDGGDXGD r3:DTTCGSDG r4:SGSXGSDT r5:GCDGTXXD r6:XXDTSDCC
#103 Lv06 T19 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=814p(384c)+9o 532ms
  r0:GXCSDGCC r1:GTXTSDDS r2:XDGDTXSD r3:DTTCGSCG r4:SGSXCSST r5:GCDGTXGX r6:XXDTSDCC
#104 Lv06 T20 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=804p(384c)+9o 463ms
  r0:GXCSCDDC r1:GTXTSTCS r2:XDGDTSXD r3:DTTCGGCG r4:SGSXCGST r5:GCDGTXGX r6:XXDTSDCC
#105 Lv06 T21 [combat] reply={"m":1} -> move 1 | tok=820p(384c)+5o 525ms
  r0:GCGXDSDC r1:GTCSCDCS r2:XDGDSSXD r3:DTTCGGCG r4:SGSXCGST r5:GCDGTXGX r6:XXDTSDCC
#106 Lv06 T22 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=822p(384c)+9o 466ms
  r0:GCGXTDDC r1:GTCXDDCS r2:XDGDCGXD r3:DTTCGXCG r4:SGSXCSST r5:GCDGTDXX r6:XXDTSDCC
#107 Lv06 T23 [combat] reply={"m":2} -> move 2 | tok=894p(384c)+5o 504ms
  r0:GTGGXDDC r1:GCGTSDCS r2:XTCGTGXD r3:DDGDGXCG r4:SGSXDSST r5:GCDGTDXX r6:XXDTSDCC
#108 Lv06 T24 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=865p(384c)+9o 495ms
  r0:GTGGXDDC r1:GCTTSDCS r2:XTGCTGXD r3:DDCDGXCG r4:SGSXDSST r5:GCDGTDXX r6:XXDTSDCC
#109 Lv06 T24 [bounty_draft] reply={"p":2} -> pick 2 | tok=724p(384c)+5o 483ms
#110 Lv07 T01 [combat] reply={"m":5} -> move 5 | tok=956p(384c)+5o 410ms
  r0:CCDCGXCD r1:GCDXGCDT r2:TTCGDXCX r3:CSGGXDGG r4:CSDXSCDG r5:GGXXTTCX r6:SDGGSGSX
#111 Lv07 T02 [combat] reply={"m":3} -> move 3 | tok=891p(384c)+5o 490ms
  r0:DSGXGXDD r1:CCDSGDTT r2:GCDTDXTX r3:TTCSGDGG r4:CSGCSCDG r5:CSDXTTCX r6:SDXGSGSX
#112 Lv07 T03 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=865p(384c)+9o 511ms
  r0:DCGXGGDD r1:CCDSGSTT r2:GGDTXXTX r3:TXTSGXGG r4:CXGCSCDG r5:CCDXTTCX r6:SDXGSGSX
#113 Lv07 T04 [combat] reply={"m":2} -> move 2 | tok=939p(384c)+5o 496ms
  r0:DCGXCSSD r1:CCDXCXDT r2:GGDSGGTT r3:TXTTSSGG r4:CXGSSXDG r5:CCDXTTCX r6:SDXGSGSX
#114 Lv07 T05 [combat] reply={"m":0} -> move 0 | tok=913p(384c)+5o 476ms
  r0:DCGXCSDS r1:CCDXCSCS r2:GGDSGXXT r3:TXTTSSTT r4:CXGSSXDG r5:CCDXTTCX r6:SDXGSGSX
#115 Lv07 T06 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=897p(384c)+9o 531ms
  r0:DCGXCGDS r1:CCDXTGCS r2:GGDGGSXT r3:TXTTCXTT r4:CXGSCXDG r5:CCDXTTCX r6:SDXGSGSX
#116 Lv07 T07 [combat] reply={"m":0} -> move 0 | tok=938p(384c)+5o 484ms
  r0:DCCTGDDS r1:CCGXCSCS r2:GDDXTDST r3:TXTTCGTT r4:CXGSCGDG r5:CCDXTTCX r6:SDXGSGSX
#117 Lv07 T08 [combat] reply={"m":8} -> move 8 | tok=929p(384c)+5o 722ms
  r0:DDTTGDDS r1:DCGXCSCS r2:GDDXCDST r3:TXTTGGTT r4:CXGSTGDG r5:CCDXTTCX r6:SDXGSGSX
#118 Lv07 T09 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=995p(384c)+9o 487ms
  r0:DDTTGXTX r1:DCGXCTDS r2:GDDXCXCS r3:TXTTGXST r4:CXGSTGSG r5:CCDXTSCX r6:SDXGSTSX
#119 Lv07 T10 [combat] reply={"m":0} -> move 0 | tok=939p(384c)+5o 522ms
  r0:DDTTGXCX r1:DCGXCTCS r2:GDDXCXDS r3:TXTTGXCT r4:CXGSTGTG r5:CCDXTCDX r6:SDXGSTCX
#120 Lv07 T11 [combat] reply={"m":2} -> move 2 | tok=968p(384c)+5o 434ms
  r0:DDXDGXDX r1:DCTGXSCS r2:GDGTSCDS r3:TXDXTCCT r4:CXGSGGTG r5:CCDXCCDX r6:SDXGSTCX
#121 Lv07 T12 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=989p(384c)+9o 500ms
  r0:DDXSSXCD r1:DCXDTDDX r2:GDTDCTDS r3:TXDTTXCT r4:CXGSGGTG r5:CCDXCCDX r6:SDXGSTCX
#122 Lv07 T13 [combat] reply={"m":6} -> move 6 | tok=911p(384c)+5o 495ms
  r0:XXSDSXCD r1:DCSCSDDX r2:GCTSTTDS r3:TXTDCXCT r4:CGSSGGTG r5:CCDXCCDX r6:SDXGSTCX
#123 Lv07 T14 [combat] reply={"m":2} -> move 2 | tok=897p(384c)+5o 504ms
  r0:STSDXCSD r1:DCXCSXCX r2:GCCTSDDS r3:TXTDTTDT r4:CGSSCXCG r5:CCDXGGTX r6:SDXGSTDX
#124 Lv07 T15 [combat] reply={"m":6} -> move 6 | tok=912p(384c)+5o 495ms
  r0:STDSGSSD r1:DCSDXCCX r2:GCXCSXDS r3:TXCDSDDT r4:CGSSCXCG r5:CCDXGGTX r6:SDXGSTDX
#125 Lv07 T16 [combat] reply={"m":3} -> move 3 | tok=907p(384c)+5o 496ms
  r0:XCGXXTDD r1:SSGDSCCX r2:TGSXSCDS r3:GCCTGXDT r4:TCXDDCCG r5:CGCGSXTX r6:SDDCGTDX
#126 Lv07 T17 [combat] reply={"m":4} -> move 4 | tok=918p(384c)+5o 492ms
  r0:XCGXXSTD r1:SSGDSTTX r2:TGSXSDSS r3:GCCTGTCT r4:TCXDDXCG r5:CGCGSXTX r6:SDDCGTDX
#127 Lv07 T18 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=847p(384c)+9o 521ms
  r0:XCGSXGTD r1:SSGXXTTX r2:TGCDSDSS r3:GCXXSTCT r4:TXGTGXCG r5:CGTDDXTX r6:SDDCGTDX
#128 Lv07 T19 [combat] reply={"m":2} -> move 2 | tok=857p(384c)+5o 498ms
  r0:TDDCGTGD r1:XTSSXGTX r2:SCDSCDSS r3:TSDDSTCT r4:TCTTGXCG r5:CGTDDXTX r6:SDDCGTDX
#129 Lv07 T20 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=794p(384c)+9o 464ms
  r0:TCGGXDSD r1:XDDXXTTX r2:STSTCDSS r3:TCDGDTCT r4:TSDCGXCG r5:CCTTDXTX r6:SGTCGTDX
#130 Lv07 T21 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=801p(384c)+9o 414ms
  r0:CCGGXDSD r1:XDCXXTTX r2:GSDTCDSS r3:TCGGDTCT r4:XSSCGXCG r5:CCTTDXTX r6:SGTCGTDX
#131 Lv07 T22 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=817p(384c)+9o 532ms
  r0:CXCGXDSD r1:XDXTXTTX r2:GSDTCDSS r3:TCGGDTCT r4:XSSCGXCG r5:CCTTDXTX r6:SGTCGTDX
#132 Lv07 T23 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=835p(384c)+9o 436ms
  r0:CSXCTXTD r1:CDCXXDSX r2:GSDTCDSS r3:TCGGDTCT r4:XSSCGXCG r5:CCTTDXTX r6:SGTCGTDX
#133 Lv07 T24 [combat] reply={"m":3} -> move 3 | tok=928p(384c)+5o 499ms
  r0:CSXCDTTD r1:CDCCTDSX r2:GSDTCGSS r3:TCGGTXCT r4:XSSCGGCG r5:CCTTDCTX r6:SGTCGTDX
#134 Lv07 T25 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=905p(384c)+9o 515ms
  r0:CTSDCTTD r1:CSXXCDSX r2:GSCGXGSS r3:TCGGDXCT r4:XSSCGGCG r5:CCTTDCTX r6:SGTCGTDX
#135 Lv07 T26 [combat] reply={"m":1} -> move 1 | tok=895p(384c)+5o 487ms
  r0:CTXTDTXD r1:CSSDCDCX r2:GSCGCGSS r3:TCGGDXTT r4:XSSCGGSG r5:CCTTDTSX r6:SGTCGTDX
#136 Lv07 T27 [combat] reply={"m":6} -> move 6 | tok=955p(384c)+5o 788ms
  r0:CTXCXXCD r1:CSSTSGCX r2:GSCGCTTS r3:TCGGCGGT r4:XSSCDXXC r5:CCTTDTTX r6:SGTCGTDX
#137 Lv07 T28 [combat] reply={"m":8} -> move 8 | tok=948p(384c)+5o 495ms
  r0:CTXCTCSG r1:CSSTDSCD r2:GSCGTGCX r3:TCGXGCTS r4:XSSDSSXC r5:CCTTDTTX r6:SGTCGTDX
#138 Lv07 T29 [combat] reply={"m":1} -> move 1 | tok=803p(384c)+5o 505ms
  r0:CXXCGXTD r1:CDSTTDCT r2:GGCGDGXG r3:TTGXTSCG r4:XCSDGCDD r5:CCTTDSTX r6:SGTCGGDS
#139 Lv07 T30 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=800p(384c)+9o 498ms
  r0:GXDGGXTD r1:CXXCTDCT r2:CDSTDGXG r3:TTCXTSCG r4:XCSDGCDD r5:CCTTDSTX r6:SGTCGGDS
#140 Lv07 T31 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=888p(384c)+9o 493ms
  r0:TDCGGXTD r1:GGCCTDCT r2:CDGTDGXG r3:CGSXTSCG r4:TXDDGCDD r5:CDSTDSTX r6:SGSCGGDS
#141 Lv07 T32 [combat] reply={"m":0,"t":1} -> tmove 1 0 | tok=814p(384c)+9o 492ms
  r0:DGTCGXTD r1:SDXGTDCT r2:XGSCDGXG r3:TDDTTSCG r4:GGCXGCDD r5:TXCTDSTX r6:SGGCGGDS
#142 Lv07 T32 [bounty_draft] reply={"p":0} -> pick 0 | tok=732p(384c)+5o 491ms
#143 Lv08 T01 [combat] reply={"m":7} -> move 7 | tok=1173p(384c)+5o 396ms
  r0:CXGGCCGC r1:CCXSXSXC r2:DSGGTXDX r3:GXDGSTTX r4:GTGTTDXS r5:DGGCSTDD r6:SXTGGCCT
#144 Lv08 T02 [combat] reply={"m":10} -> move 10 | tok=1052p(384c)+5o 443ms
  r0:CXGGCCGC r1:CCTSXSXC r2:DSCGTXDX r3:GXSDSTTX r4:GTGTTDXS r5:DGXCSTDD r6:SXTGGCCT
#145 Lv08 T03 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=968p(384c)+9o 483ms
  r0:STSGCCGX r1:CXGSXSXD r2:CCTGTXDS r3:DSCDSTTC r4:GXSTTDST r5:DTXCSTDD r6:SXTGGCCT
#146 Lv08 T04 [combat] reply={"m":0} -> move 0 | tok=964p(384c)+5o 474ms
  r0:XTSGGTCX r1:STSSCCGD r2:CXGGTSDS r3:DSTDSTTC r4:GXSTTDST r5:DTXCSTDD r6:SXTGGCCT
#147 Lv08 T05 [combat] reply={"m":5} -> move 5 | tok=1010p(384c)+5o 516ms
  r0:XXSGCCTX r1:SXSSGTGD r2:CDGGTSDS r3:DSTDSTTC r4:GGSTTDST r5:DXTCSTDD r6:SSTGGCCT
#148 Lv08 T06 [combat] reply={"m":5} -> move 5 | tok=884p(384c)+5o 478ms
  r0:CCTSTSCX r1:XXTCDCTD r2:SXGGTTGS r3:CDDSCSDC r4:DSXGGDST r5:GGSDSTDD r6:DXSCSCCT
#149 Lv08 T07 [combat] reply={"m":0} -> move 0 | tok=953p(384c)+5o 498ms
  r0:SGSGTGXX r1:GDGSDSCD r2:SXTCTCTS r3:CDGGDTGC r4:DSDSTSDT r5:GGXGCDSD r6:DXSDGTDT
#150 Lv08 T08 [combat] reply={"m":4} -> move 4 | tok=894p(384c)+5o 496ms
  r0:GDSCTGDX r1:GDTGDSDD r2:SXTCTCXS r3:CDGGDTXC r4:DSDSTSCT r5:GGXGCSTD r6:DXSDGTGT
#151 Lv08 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=875p(384c)+9o 493ms
  r0:TCDDTGDX r1:SXTGDSDD r2:GDSCTCXS r3:GDTGDTXC r4:SXTSTSCT r5:CSGXCSTD r6:DXSDGTGT
#152 Lv08 T10 [combat] reply={"m":1} -> move 1 | tok=898p(384c)+5o 507ms
  r0:TCSGDGTC r1:SXTXSCDX r2:GDSSTSXS r3:GDTCTDXC r4:SXTSDSCT r5:CSGXCSTD r6:DXSDGTGT
#153 Lv08 T11 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=893p(384c)+9o 506ms
  r0:TSGDTGTC r1:SXXGDGDX r2:GDSXTCXS r3:GDXCTDXC r4:SXTSDSCT r5:CSGXCSTD r6:DXSDGTGT
#154 Lv08 T12 [combat] reply={"m":0} -> move 0 | tok=908p(384c)+5o 474ms
  r0:TSCDTGDC r1:SSGDDGDD r2:GDSGTCXS r3:GDXCTDTC r4:SXTSDSCT r5:CSGXCSTD r6:DXSDGTGT
#155 Lv08 T13 [combat] reply={"m":5} -> move 5 | tok=948p(384c)+5o 513ms
  r0:TSCDTTXC r1:SSGDGGDC r2:GDSGGCXS r3:GDXCDDTC r4:SXTSDSCT r5:CSGXCSTD r6:DXSDGTGT
#156 Lv08 T14 [combat] reply={"m":0} -> move 0 | tok=915p(384c)+5o 498ms
  r0:TSDSXTXT r1:SSCGSXDG r2:GDSDTTXG r3:GDXCGCTS r4:SXTSDSCT r5:CSGXCSTD r6:DXSDGTGT
#157 Lv08 T15 [combat] reply={"m":7} -> move 7 | tok=929p(384c)+5o 500ms
  r0:TSSTTCTT r1:SSCGSDDG r2:GDSDTSXG r3:GDXCGCTS r4:SXTSDSCT r5:CSGXCSTD r6:DXSDGTGT
#158 Lv08 T16 [combat] reply={"m":7} -> move 7 | tok=926p(384c)+5o 481ms
  r0:GGSTTSTT r1:TSCGSGDG r2:GDSDTSXG r3:GDXCGCTS r4:SXTSDDCT r5:CSGXCCTD r6:DXSDGTGT
#159 Lv08 T17 [combat] reply={"m":3} -> move 3 | tok=893p(384c)+5o 783ms
  r0:GGSTGTDD r1:TSCGSTGG r2:GDSDTSTX r3:GDXCSGDT r4:SXTSTSXG r5:CSGXGCTG r6:DXSDGTGS
#160 Lv08 T18 [combat] reply={"m":2} -> move 2 | tok=913p(384c)+5o 443ms
  r0:GGSTSSXT r1:TSCGTCGG r2:GDSDGTTX r3:GDXCGGDT r4:SXTSTSXG r5:CSGXGCTG r6:DXSDGTGS
#161 Lv08 T19 [combat] reply={"m":2} -> move 2 | tok=908p(384c)+5o 456ms
  r0:CXCTSSXT r1:DSGGTCGG r2:TGSDGTTX r3:GCXCGGDT r4:SXTSTSXG r5:CSGXGCTG r6:DXSDGTGS
#162 Lv08 T20 [combat] reply={"m":3} -> move 3 | tok=894p(384c)+5o 500ms
  r0:CXGCXXGT r1:DSCTDSXG r2:TGSSCCGX r3:GCXCGGDT r4:SXTSTSXG r5:CSGXGCTG r6:DXSDGTGS
#163 Lv08 T21 [combat] reply={"m":1} -> move 1 | tok=919p(384c)+5o 602ms
  r0:CXGGCGTD r1:DSCCXSGS r2:TGSTDSGC r3:GCXSGGDT r4:SXTSTSXG r5:CSGXGCTX r6:DXSDGTST
#164 Lv08 T22 [combat] reply={"m":8} -> move 8 | tok=912p(384c)+5o 489ms
  r0:CXGCSGTD r1:DXCCXSGS r2:TSSTDSGC r3:GCXSGGDT r4:SXTSTSXG r5:CSGXGCTX r6:DXSDGTST
#165 Lv08 T23 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=877p(384c)+9o 498ms
  r0:CDDCTDCC r1:DSTGSGTD r2:TSGCDGGS r3:GCXTTSGC r4:SXTSDTDT r5:CSGXSSXG r6:DXSDDCSX
#166 Lv08 T24 [combat] reply={"m":1} -> move 1 | tok=867p(384c)+5o 506ms
  r0:CSCDDCDC r1:DSTXGXCD r2:TCGCTDTS r3:GSDGSGGC r4:CGDCSSDT r5:CSGXTTXG r6:DDSDSCSX
#167 Lv08 T25 [combat] reply={"m":7} -> move 7 | tok=905p(384c)+5o 518ms
  r0:CSCTDTXX r1:DSTXGTTG r2:TCGCTXTS r3:GSDGSGGC r4:CGDCSSDT r5:CSGXTTXG r6:DDSDSCSX
#168 Lv08 T26 [combat] reply={"m":2} -> move 2 | tok=902p(384c)+5o 561ms
  r0:XXTTDCXX r1:CSXCDDTG r2:DSCXSTXS r3:TCGCSXTC r4:GSDCDSDT r5:CGDXTTXG r6:CSGSTCSX
#169 Lv08 T27 [combat] reply={"m":0} -> move 0 | tok=928p(384c)+5o 515ms
  r0:XXTDDCXX r1:CSXCDDTG r2:DSXSSTXS r3:TCGGSXTC r4:GSDTDSDT r5:CGDXTTXG r6:CSGSTCSX
#170 Lv08 T28 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=960p(384c)+9o 481ms
  r0:XTSTXSXX r1:CSTXGCTG r2:DDTCCTXS r3:TCGGCXTC r4:GSDDGSDT r5:CGDXDTXG r6:CSGSSCSX
#171 Lv08 T29 [combat] reply={"m":1} -> move 1 | tok=930p(384c)+5o 496ms
  r0:XTSSGCXC r1:CSTTXSTG r2:DDTXGTXS r3:TCGGCXTC r4:GSDDGSDT r5:CGDXDTXG r6:CSGSSCSX
#172 Lv08 T30 [combat] reply={"m":9} -> move 9 | tok=1049p(384c)+5o 506ms
  r0:XDXGCCXC r1:CXCDGSTG r2:DDCCXTXS r3:TCTXGXTC r4:GSGGCSDT r5:CGDXGTXG r6:CSGSSCSX
#173 Lv08 T31 [combat] reply={"m":1} -> move 1 | tok=962p(384c)+5o 500ms
  r0:DTDDCXXC r1:XDXGGSTG r2:CXCDXTXS r3:DDCCGXTC r4:TCTXCSDT r5:CSDXGTXG r6:CSGSSCSX
#174 Lv08 T32 [combat] reply={"m":0} -> move 0 | tok=989p(384c)+5o 490ms
  r0:XGGDCXXC r1:XTXGGSTG r2:CXCDXTXS r3:DDCCGXTC r4:TCTXCSDT r5:CSDXGTXG r6:CSGSSCSX
#175 Lv08 T32 [bounty_draft] reply={"p":1} -> pick 1 | tok=723p(384c)+5o 504ms
#176 Lv09 T01 [combat] reply={"m":4} -> move 4 | tok=959p(384c)+5o 499ms
  r0:TXXCDSCT r1:CDSDCGGX r2:SGDTCCDS r3:TXSGSDSC r4:DXDSGCCS r5:SCTTSXCS r6:TGSGTTXC
#177 Lv09 T02 [combat] reply={"m":2} -> move 2 | tok=952p(384c)+5o 484ms
  r0:TXXCDSCS r1:CDSDCGTX r2:SGDTCCDG r3:TXSGSDCS r4:DXDSGCGT r5:SCTTSXDX r6:TGSGTTXC
#178 Lv09 T03 [combat] reply={"m":8} -> move 8 | tok=938p(384c)+5o 488ms
  r0:TCTSDDXS r1:CCGCCSCX r2:SGSTCGTG r3:TXSGSDDS r4:DXDSGCGT r5:SCTTSXDX r6:TGSGTTXC
#179 Lv09 T04 [combat] reply={"m":0} -> move 0 | tok=958p(384c)+5o 528ms
  r0:TCTSDXGC r1:CCGCSDCS r2:SGSTCSGC r3:TXSGSGTG r4:DXDSGDDS r5:SCTTSCGT r6:TGSGTTDC
#180 Lv09 T05 [combat] reply={"m":0} -> move 0 | tok=1007p(384c)+5o 557ms
  r0:STTSDXGS r1:TCTGSDSG r2:SGSTCSGC r3:TXSGSGTG r4:DXDSGDDS r5:SCTTSCGT r6:TGSGTTDC
#181 Lv09 T06 [combat] reply={"m":0} -> move 0 | tok=940p(384c)+5o 412ms
  r0:STTSDXXS r1:XCTGSDTS r2:TGSTCSGC r3:TXSGSGDG r4:DXDSGDDS r5:SCTTSCGT r6:TGSGTTDC
#182 Lv09 T07 [combat] reply={"m":6} -> move 6 | tok=1078p(384c)+5o 492ms
  r0:STDSDXXS r1:XCSGSDSS r2:TGCSCSDC r3:TXSGSGXG r4:DXDSGDTS r5:SCTTSCGT r6:TGSGTTGC
#183 Lv09 T08 [combat] reply={"m":10} -> move 10 | tok=973p(384c)+5o 500ms
  r0:STDSDGGT r1:XCSGDXXS r2:TGCSCDDC r3:TXSGSGXG r4:DXDSGDTS r5:SCTTSCGT r6:TGSGTTGC
#184 Lv09 T09 [combat] reply={"m":8} -> move 8 | tok=1012p(384c)+5o 481ms
  r0:STDGXTCT r1:XCSSDGXS r2:TGCGDDGC r3:TXSSCDGG r4:DXDGSGTS r5:SCTSGDGT r6:TGSGSCGC
#185 Lv09 T10 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=935p(384c)+9o 521ms
  r0:STDGXTST r1:XCSSDGXS r2:TGCGDDXC r3:TXSSCDCG r4:DXDGSTSS r5:SCTSGDCT r6:TGSGSCXC
#186 Lv09 T11 [combat] reply={"m":5} -> move 5 | tok=891p(384c)+5o 488ms
  r0:STDDGXGD r1:XCDXGTST r2:TGSGSGDS r3:TXCXCDSC r4:DXSGSXCG r5:SCDSGTSS r6:TGTGSDXT
#187 Lv09 T12 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=850p(384c)+9o 489ms
  r0:STDXDTGD r1:XCDGSXST r2:TGSSCXDS r3:TXCTCTSC r4:DXSXGXCG r5:SCDGSTSS r6:TGTXCDXT
#188 Lv09 T13 [combat] reply={"m":1} -> move 1 | tok=898p(384c)+5o 502ms
  r0:STDGDGDD r1:XCDXTSCS r2:TGSSDXTD r3:TXCTDTST r4:DXSXSTTD r5:SCDGSDDS r6:TGTXCDXT
#189 Lv09 T14 [combat] reply={"m":4} -> move 4 | tok=983p(384c)+5o 486ms
  r0:STDGDTDT r1:XCDCSSCS r2:TGSCDSTD r3:TXCSSXST r4:DXSCGTTD r5:SCDXGDDS r6:TGTGCDXT
#190 Lv09 T15 [combat] reply={"m":11} -> move 11 | tok=1039p(384c)+5o 504ms
  r0:STTCDTDT r1:XCDTSSCS r2:TGTSDSTD r3:TXXSSXST r4:DXCGGTTD r5:SCSXGDDS r6:TGTGCDXT
#191 Lv09 T16 [combat] reply={"m":3} -> move 3 | tok=961p(384c)+5o 457ms
  r0:STTCXSDT r1:XCDCDTCS r2:TGTTSDTD r3:TXXSDTXT r4:DXCGGTTD r5:SCSXGDDS r6:TGTGCDXT
#192 Lv09 T17 [combat] reply={"m":1} -> move 1 | tok=891p(384c)+5o 515ms
  r0:STTCXDDT r1:XCDCDCCS r2:TGTTSTDD r3:TXXSDXXT r4:DXCGGSTD r5:SCSXGDDS r6:TGTGCDXT
#193 Lv09 T18 [combat] reply={"m":7} -> move 7 | tok=961p(384c)+5o 502ms
  r0:STTCCDSX r1:XCDDXSST r2:TGTTSSDS r3:TXXSDTDD r4:DXCGGXXT r5:SCSXGSTS r6:TGTGCDXT
#194 Lv09 T19 [combat] reply={"m":4} -> move 4 | tok=884p(384c)+5o 499ms
  r0:STTCTDDX r1:XCDDCDCT r2:TGTTXSCD r3:TXXSDTDD r4:DXCGGXXT r5:SCSXGSTS r6:TGTGCDXT
#195 Lv09 T20 [combat] reply={"m":3} -> move 3 | tok=887p(384c)+5o 488ms
  r0:STTGXCTX r1:XCDSTDDT r2:TGTDCDCD r3:TXXCXSCD r4:DXCDDTDT r5:SCSTGSTS r6:TGTSCDXT
#196 Lv09 T21 [combat] reply={"m":0} -> move 0 | tok=920p(384c)+5o 505ms
  r0:GXXDXCTX r1:SXCGTDDT r2:XCDSCDCD r3:TGTDCSCD r4:DXCDDTDT r5:SCSTGSTS r6:TGTSCDXT
#197 Lv09 T22 [combat] reply={"m":9} -> move 9 | tok=929p(384c)+5o 469ms
  r0:GTGDDCTX r1:SXCGTDDT r2:CSDSCDCD r3:TGTDCSCD r4:DXCDDTDT r5:SCSTGSTS r6:TGTSCDXT
#198 Lv09 T23 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=890p(384c)+9o 542ms
  r0:GTGTSTDG r1:SXCDCXTG r2:CSDGCGGC r3:TGTSDTCC r4:DXCDSSCD r5:SCSTGSSX r6:TGTSCDXT
#199 Lv09 T24 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=817p(384c)+9o 491ms
  r0:GTGTSCDG r1:SXCDGTDG r2:CSDGDXTC r3:TGTSSGGC r4:DXCDDTCD r5:SCSTGSCX r6:TGTSCDXT
#200 Lv09 T25 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=813p(384c)+9o 463ms
  r0:GTGTSCDG r1:SXCDGTTG r2:CSDGDXXT r3:TGTSSGCG r4:DXCDDTSD r5:SCSTGSTX r6:TGTSCDXT
#201 Lv09 T26 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=880p(384c)+9o 518ms
  r0:GTXDTCDG r1:SXGTXTTG r2:CSCTSXXT r3:TGTSSGCG r4:DXCDDTSD r5:SCSTGSTX r6:TGTSCDXT
#202 Lv09 T27 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=804p(384c)+9o 504ms
  r0:GTXCDCGG r1:SXGDXCDG r2:CSCTSXXT r3:TGTSSGCG r4:DXCDDTSD r5:SCSTGSTX r6:TGTSCDXT
#203 Lv09 T28 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=798p(384c)+9o 475ms
  r0:GTXSSDGG r1:SXGDSXGG r2:CSCTGSDT r3:TGTSDGCG r4:DXCDDTSD r5:SCSTGSTX r6:TGTSCDXT
#204 Lv09 T29 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=851p(384c)+9o 540ms
  r0:GTXCXCGG r1:SXGSTXGG r2:CSCTSGDT r3:TGTSDGCG r4:DXCDDTSD r5:SCSTGSTX r6:TGTSCDXT
#205 Lv09 T30 [combat] reply={"m":2} -> move 2 | tok=873p(384c)+5o 453ms
  r0:GTXCXCXG r1:SXGGTXCG r2:CSCXTDGT r3:TGTGDGSG r4:DXCDDTSD r5:SCSTGSTX r6:TGTSCDXT
#206 Lv09 T31 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=845p(384c)+9o 501ms
  r0:GTXCXCXC r1:SXGGTXCX r2:CSCXTDTT r3:TGTGDGSS r4:DXCDDTSD r5:SCSTGSTX r6:TGTSCDXT
#207 Lv09 T31 [bounty_draft] reply={"p":2} -> pick 2 | tok=724p(384c)+5o 495ms
#208 Lv10 T01 [combat] reply={"m":10} -> move 10 | tok=1057p(384c)+5o 512ms
  r0:GDDTDSCX r1:CDTDDCDT r2:TSGTTGXT r3:XSSDSTDX r4:CTDSCDSX r5:XTSGTDSS r6:TDCSCSTC
#209 Lv10 T02 [combat] reply={"m":4} -> move 4 | tok=973p(384c)+5o 483ms
  r0:GXXGTSCX r1:CDDCCSDT r2:TDTTCCXT r3:XSGDTGDX r4:CTDDCDSX r5:XTSGTDSS r6:TDCSCSTC
#210 Lv10 T03 [combat] reply={"m":5} -> move 5 | tok=953p(384c)+5o 501ms
  r0:GTCDSXCD r1:CDDGTSDC r2:TDTTCSTG r3:XSGDTGDX r4:CTDDCDST r5:XTSGTDSS r6:TDCSCSTC
#211 Lv10 T04 [combat] reply={"m":3} -> move 3 | tok=996p(384c)+5o 489ms
  r0:DXGSGXCD r1:CDCDSSDC r2:TDDGTSTG r3:XSGDCGDX r4:CTDDCDST r5:XTSGTDSS r6:TDCSCSTC
#212 Lv10 T05 [combat] reply={"m":2} -> move 2 | tok=929p(384c)+5o 389ms
  r0:DXCXGXCD r1:CXGDSSDC r2:TDCCTSTG r3:XSGSCGDX r4:CTDGCDST r5:XTSGTDSS r6:TDCSCSTC
#213 Lv10 T06 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=912p(384c)+9o 414ms
  r0:DXSSCGGX r1:CXGXDXCD r2:TDSXSSDC r3:XCGDXSTG r4:CTCXXGDX r5:XTGTGDST r6:TDCSTDTC
#214 Lv10 T07 [combat] reply={"m":3,"t":0} -> tmove 0 3 | tok=961p(384c)+9o 521ms
  r0:DXSXCGGX r1:CXGSDXCD r2:TDSDSSDC r3:XCGSDSTG r4:CTCSXGDX r5:XTGTGDST r6:TDCSTDTC
#215 Lv10 T08 [combat] reply={"m":1} -> move 1 | tok=841p(384c)+5o 468ms
  r0:DXSDDGGX r1:CXGXTXCD r2:TDSDCSDC r3:XCGSCSTG r4:CTCXXGDX r5:XTGTGDST r6:TDCSTDTC
#216 Lv10 T09 [combat] reply={"m":1} -> move 1 | tok=913p(384c)+5o 504ms
  r0:STSGTGGX r1:DXSDDCCD r2:CXGXTXDC r3:TDSDCDTG r4:XTGSCGGX r5:XTGTGSST r6:TDCSTSTC
#217 Lv10 T10 [combat] reply={"m":5} -> move 5 | tok=913p(384c)+5o 505ms
  r0:STSGTDTC r1:DXTDDGGX r2:CXCXTXDD r3:TDTDCDTG r4:XTSSCGGX r5:XTDTGSST r6:TDCSTSTC
#218 Lv10 T11 [combat] reply={"m":0} -> move 0 | tok=880p(384c)+5o 491ms
  r0:STSXDDCX r1:DXTGTSTC r2:CXCXTGGX r3:TDTDCXDD r4:XTSSCDTX r5:XTDTGSST r6:TDCSTSTC
#219 Lv10 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=819p(384c)+9o 518ms
  r0:SCSXDDCX r1:SXDGTSTC r2:DCCXTGGX r3:DTSDCXDD r4:XXSSCDTX r5:XXDTGSST r6:TDCSTSTC
#220 Lv10 T13 [combat] reply={"m":6} -> move 6 | tok=915p(384c)+5o 476ms
  r0:SCSXDCSS r1:SXDGTSSD r2:DCCXTDCT r3:DTSDCSTT r4:XXSSCXTC r5:XXDTGSST r6:TDCSTSTC
#221 Lv10 T14 [combat] reply={"m":2} -> move 2 | tok=902p(384c)+5o 526ms
  r0:SCSXDXSD r1:SXDGTCDS r2:DCCXTSTD r3:DTSDCDDT r4:XXSSCSDT r5:XXDTGXTC r6:TDCSTSCC
#222 Lv10 T15 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=943p(384c)+9o 483ms
  r0:SCSXGCDD r1:SXDGDTTG r2:DCCXTTGG r3:DTSDTXSX r4:XXSSCSXX r5:XXDTGXTC r6:TDCSTSCC
#223 Lv10 T16 [combat] reply={"m":0} -> move 0 | tok=834p(384c)+5o 481ms
  r0:SCSDSGSC r1:SXDXGSCX r2:DCCXDCGT r3:DTSDTTGG r4:XXSSCSSX r5:XXDTGXTC r6:TDCSTSCC
#224 Lv10 T17 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=864p(384c)+9o 430ms
  r0:SCSDXTTC r1:SXDXTSGX r2:DCCXGCCT r3:DTSDDCGG r4:XXSSCSSX r5:XXDTGXTC r6:TDCSTSCC
#225 Lv10 T18 [combat] reply={"m":1} -> move 1 | tok=848p(384c)+5o 519ms
  r0:SCSGDSTC r1:SXSDXCGX r2:DCDXTDCT r3:DTCXGTGG r4:XXSDDSSX r5:XXDTGXTC r6:TDCSTSCC
#226 Lv10 T19 [combat] reply={"m":4} -> move 4 | tok=854p(384c)+5o 455ms
  r0:SCSDDSCC r1:SXSXDSTC r2:DCDDTCGX r3:DTCGTDCT r4:XXSDDSSX r5:XXDTGXTC r6:TDCSTSCC
#227 Lv10 T20 [combat] reply={"m":0} -> move 0 | tok=817p(384c)+5o 538ms
  r0:SCXTCXCC r1:SXSDSGTC r2:DCDXGDGX r3:DTCDSDCT r4:XXSGCTSX r5:XXDGDXTC r6:TDCSDSCC
#228 Lv10 T21 [combat] reply={"m":1} -> move 1 | tok=840p(384c)+5o 552ms
  r0:SCXCXCXD r1:SXSDSGTC r2:DCXGGDGX r3:DTCTSDCT r4:XXSGCTSX r5:XXDGDXTC r6:TDCSDSCC
#229 Lv10 T22 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=843p(384c)+9o 490ms
  r0:SCXXTSXD r1:SXSCXCXC r2:DCXDSDTX r3:DTCTSDCT r4:XXSGCTSX r5:XXDGDXTC r6:TDCSDSCC
#230 Lv10 T23 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=794p(384c)+9o 521ms
  r0:STGDTSTD r1:SXSCXCDC r2:DDXDSDST r3:DTCTSDCT r4:XXSGCTSX r5:XXDGDXTC r6:TDCSDSCC
#231 Lv10 T24 [combat] reply={"m":5} -> move 5 | tok=879p(384c)+5o 478ms
  r0:STGDTXDT r1:SXSCXXDG r2:DDXDSDSX r3:DTCTSSCS r4:XXSGCTSX r5:XXDGDXTC r6:TDCSDSCC
#232 Lv10 T25 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=832p(384c)+9o 498ms
  r0:STGDDTST r1:SXSCTXCG r2:DDXDXXGX r3:DTCTSDDC r4:XXSGCTDX r5:XXDGDXTC r6:TDCSDSCC
#233 Lv10 T26 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=814p(384c)+9o 503ms
  r0:GCDSXTSD r1:STGDDTCX r2:SXSCTXGS r3:DTCTSDDT r4:XXSGCTDG r5:XXDGDXTX r6:TDCSDSCX
#234 Lv10 T27 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=861p(384c)+9o 483ms
  r0:GTGGXTSD r1:SXDSDTCX r2:SSGDTXGS r3:DDSTSDDT r4:XTSGCTDG r5:XTDGDXTX r6:TDCSDSCX
#235 Lv10 T28 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=839p(384c)+9o 486ms
  r0:TXXGGTSD r1:SXDSDTCX r2:SSGDTXGS r3:DDSTSDDT r4:XTSGCTDG r5:XTDGDXTX r6:TDCSDSCX
#236 Lv10 T29 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=879p(384c)+9o 496ms
  r0:TCGTSGSD r1:TSGGTTCX r2:SCSXTXGS r3:DDGTSDDT r4:XTXGCTDG r5:XTDGDXTX r6:TDCSDSCX
#237 Lv10 T30 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=905p(384c)+9o 441ms
  r0:TCGDXGSD r1:TSGSCTCX r2:SCSGTXGS r3:DDGSTDDT r4:XTXGCTDG r5:XTDXDXTX r6:TDCSDSCX
#238 Lv10 T31 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=863p(384c)+9o 456ms
  r0:TCDSXGSD r1:TSDSCTCX r2:SCGCTXGS r3:DDGDTDDT r4:XTXGCTDG r5:XTDXDXTX r6:TDCSDSCX
#239 Lv10 T32 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=841p(384c)+9o 513ms
  r0:GXXSSGSD r1:SCDSTCCX r2:DSDCSXGS r3:SCGGXDDT r4:XTXGCTDG r5:XTDXDXTX r6:TDCSDSCX
#240 Lv10 T33 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=833p(384c)+9o 492ms
  r0:SGTGDDGD r1:SCDSTCCX r2:CDDCSXGS r3:GCGGXDDT r4:XTXGCTDG r5:XTDXDXTX r6:TDCSDSCX
#241 Lv10 T33 [power_draft] reply={"p":0} -> pick 0 | tok=765p(384c)+5o 497ms
#242 Lv11 T01 [combat] reply={"m":10} -> move 10 | tok=1110p(384c)+5o 725ms
  r0:CGTCSCXG r1:DCGSCCXD r2:XCXDCTSX r3:TTXDGSCC r4:XCGSSTSS r5:SGTSCDSS r6:GCTDSGTD
#243 Lv11 T02 [combat] reply={"m":2} -> move 2 | tok=1062p(384c)+5o 473ms
  r0:CGTTCGTT r1:DCGCSCXG r2:XCXSCCXD r3:TTXDCTSX r4:XCGDGTCC r5:SGTSCDSS r6:GCTDSGTD
#244 Lv11 T03 [combat] reply={"m":0} -> move 0 | tok=911p(384c)+5o 506ms
  r0:CGTDXDTT r1:DCGTXGXG r2:XCXSSCXD r3:TTXDSTSX r4:XCGDGTCC r5:SGTSCDSS r6:GCTDSGTD
#245 Lv11 T04 [combat] reply={"m":1} -> move 1 | tok=888p(384c)+5o 504ms
  r0:GTTDXDXT r1:DGGTXGDG r2:XTXSSCXD r3:TTXDSTTS r4:XCGDGTCC r5:SGTSCDSS r6:GCTDSGTD
#246 Lv11 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=891p(384c)+9o 497ms
  r0:GSXDXDXT r1:DGSTXGDG r2:XCCSSCXD r3:TGTDSTTS r4:XCGDGTCC r5:SGTSCDSS r6:GCTDSGTD
#247 Lv11 T06 [combat] reply={"m":1} -> move 1 | tok=888p(384c)+5o 512ms
  r0:GSSTTDXT r1:DSXDCGDG r2:XCCTXCXD r3:TGTDSTTS r4:XCGDGTCC r5:SGTSCDSS r6:GCTDSGTD
#248 Lv11 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=897p(384c)+9o 570ms
  r0:GSCTTDXT r1:DSSXCGDG r2:XCTXXCXD r3:TGSTSTTS r4:XCXDGTCC r5:SGCTCDSS r6:GCGSSGTD
#249 Lv11 T08 [combat] reply={"m":6} -> move 6 | tok=964p(384c)+5o 486ms
  r0:GSXCCSXT r1:DSCDSDDG r2:XCSXCGCD r3:TGSTSTTS r4:XCXDGTCC r5:SGCTCDSS r6:GCGSSGTD
#250 Lv11 T09 [combat] reply={"m":1,"t":0} -> tmove 0 1 | tok=970p(384c)+9o 506ms
  r0:GGTXDSXT r1:GTDCCDDG r2:DDCDSGCD r3:XCSTSTTS r4:TSSDGTCC r5:XSXTCDSS r6:SCGSSGTD
#251 Lv11 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=973p(384c)+9o 494ms
  r0:TDXCSXCT r1:CSXCGSXG r2:GTTXSGCD r3:XCSTSTTS r4:TSSDGTCC r5:XSXTCDSS r6:SCGSSGTD
#252 Lv11 T11 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=1016p(384c)+9o 493ms
  r0:TDXCXXCT r1:CSXCSGXG r2:GTTXDGCD r3:XCSTGTTS r4:TSSDGTCC r5:XSXTCDSS r6:SCGSSGTD
#253 Lv11 T12 [combat] reply={"m":3} -> move 3 | tok=944p(384c)+5o 472ms
  r0:TSXCXXCT r1:CTXCSGXG r2:GSTXDGCD r3:XDCTGTTS r4:TSSDGTCC r5:XTXTCDSS r6:SCGSSGTD
#254 Lv11 T13 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=935p(384c)+9o 487ms
  r0:TSXCTXCT r1:CTDCTGXG r2:GSTTGDCD r3:XDCTXTTS r4:TSSDSTCC r5:XTXTCDSS r6:SCGSSGTD
#255 Lv11 T14 [combat] reply={"m":1} -> move 1 | tok=892p(384c)+5o 511ms
  r0:TTDSTXCT r1:CSXXTGXG r2:GTCGGDCD r3:XSTDXTTS r4:TDCCDTCC r5:XTXCCDSS r6:SCGSSGTD
#256 Lv11 T15 [combat] reply={"m":0} -> move 0 | tok=905p(384c)+5o 479ms
  r0:TTDCDXCT r1:CSDSTGXG r2:GTXXTCCD r3:XSCGGTTS r4:TDTDXTCC r5:XTXCDDSS r6:SCGSSGTD
#257 Lv11 T16 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=915p(384c)+9o 516ms
  r0:TTDTDXCT r1:CSDCDSXG r2:GTXSTXCD r3:XSCXCDTS r4:TDTGGXCC r5:XTXCXGSS r6:SCGSSGTD
#258 Lv11 T17 [combat] reply={"m":2} -> move 2 | tok=896p(384c)+5o 488ms
  r0:CCSDDXCT r1:CSDCDGSG r2:GTXSTCCD r3:XSCXCDTS r4:TDTGGXCC r5:XTXCXGSS r6:SCGSSGTD
#259 Lv11 T18 [combat] reply={"m":0} -> move 0 | tok=862p(384c)+5o 586ms
  r0:CCSDTSCT r1:CSDCTXCG r2:GTXSCGSD r3:XSCXTDTS r4:TDTGGXCC r5:XTXCXGSS r6:SCGSSGTD
#260 Lv11 T19 [combat] reply={"m":4} -> move 4 | tok=1001p(384c)+5o 700ms
  r0:CCSDSSCT r1:CSDCSGCG r2:GTXSTSSD r3:XSCXCSTS r4:TDTGXXCC r5:XTXCXGSS r6:SCGSSDTD
#261 Lv11 T20 [combat] reply={"m":1} -> move 1 | tok=945p(384c)+5o 490ms
  r0:CCSDGCGT r1:CSDCCSCG r2:GTXTGGCD r3:XSCXCSTS r4:TDTGXXCC r5:XTXCXGSS r6:SCGSSDTD
#262 Lv11 T21 [combat] reply={"m":2} -> move 2 | tok=947p(384c)+5o 421ms
  r0:CCSCSTGT r1:CSDDGSGG r2:GTXTGGCD r3:XSCXCSTS r4:TDTGXXCC r5:XTXCXGSS r6:SCGSSDTD
#263 Lv11 T22 [combat] reply={"m":0} -> move 0 | tok=914p(384c)+5o 496ms
  r0:CCSCTCCT r1:CSDDSTGT r2:GTXTGSCD r3:XSCXCSTS r4:TDTGXXCC r5:XTXCXGSS r6:SCGSSDTD
#264 Lv11 T23 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=939p(384c)+9o 525ms
  r0:DSCTGGCT r1:CSDSTCGT r2:GTXDSTCD r3:XSCTGSTS r4:TDTGCSCC r5:XTXCXGSS r6:SCGSSDTD
#265 Lv11 T24 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=941p(384c)+9o 570ms
  r0:DSTTCCTC r1:CSCTGTDT r2:GTXSTXCT r3:XSCTSCCD r4:TDTGGTTS r5:XTXCXTGS r6:SCGSSDTD
#266 Lv11 T25 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=935p(384c)+9o 491ms
  r0:DSTGCCTC r1:CSCDGTDT r2:GTXDSXCT r3:XSCCSCCD r4:TDTGGTTS r5:XTXCXTGS r6:SCGSSDTD
#267 Lv11 T26 [combat] reply={"m":1} -> move 1 | tok=952p(384c)+5o 495ms
  r0:SXXGCSCD r1:DSTDGTDS r2:CSCDSXCT r3:GTXCSCCD r4:XSCGGTTS r5:XDXCXTGS r6:SCGSSDTD
#268 Lv11 T27 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=944p(384c)+9o 513ms
  r0:SXXGCSSD r1:DSTDGTCS r2:CSCDSTDT r3:GTXCSCDD r4:XSCGGTTS r5:XDXCXTGS r6:SCGSSDTD
#269 Lv11 T28 [combat] reply={"m":5} -> move 5 | tok=980p(384c)+5o 489ms
  r0:DXTGCSSD r1:CSGDGTCS r2:XSSDSTDT r3:SGTXSCDD r4:DSDGGTTS r5:CDXCXTGS r6:SCGSSDTD
#270 Lv11 T29 [combat] reply={"m":1} -> move 1 | tok=975p(384c)+5o 481ms
  r0:DXTGCSSD r1:CGGDGTCS r2:XTSDSTDT r3:GDTXSCDD r4:DXDGGTTS r5:CDXCXTGS r6:SCGSSDTD
#271 Lv11 T30 [combat] reply={"m":0} -> move 0 | tok=1002p(384c)+5o 498ms
  r0:DXTGCCGD r1:CGGDGXCD r2:XTSDSXDT r3:GDTXSCDD r4:DXDGGTTS r5:CDXCXTGS r6:SCGSSDTD
#272 Lv11 T30 [bounty_draft] reply={"p":2} -> pick 2 | tok=762p(384c)+5o 534ms
#273 Lv12 T01 [combat] reply={"m":10} -> move 10 | tok=1078p(384c)+5o 461ms
  r0:DCXSXSSG r1:TTSSDXDX r2:GDSDXDTG r3:CDDSCXGG r4:XTCSSXDC r5:TTXDDTCX r6:GDGSGDSX
#274 Lv12 T02 [combat] reply={"m":2} -> move 2 | tok=1006p(384c)+5o 578ms
  r0:DGSDCSSG r1:TCXSTTDX r2:GTSTXGTG r3:CDSXDCGG r4:XTCDCSDC r5:TTXDDTCX r6:GDGSGDSX
#275 Lv12 T03 [combat] reply={"m":8} -> move 8 | tok=1021p(384c)+5o 411ms
  r0:DGGDCSSG r1:TCSXTTDX r2:GTCTXGTG r3:CDDXDCGG r4:XTCDCSDC r5:TTXDDTCX r6:GDGSGDSX
#276 Lv12 T04 [combat] reply={"m":5} -> move 5 | tok=936p(384c)+5o 501ms
  r0:DSTXDSSG r1:TXGSCSDX r2:GDSXXGTG r3:CSCDXCGG r4:XGCXCSDC r5:TCXTDTCX r6:GDGSGDSX
#277 Lv12 T05 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=953p(384c)+9o 507ms
  r0:DSSXTSSG r1:TXTSDSDX r2:GDSXGGTG r3:CSTDDCGG r4:XGGCCSDC r5:TXSTDTCX r6:GDGSGDSX
#278 Lv12 T06 [combat] reply={"m":4} -> move 4 | tok=946p(384c)+5o 499ms
  r0:DSSXXGCG r1:TXTSTSSG r2:GDSXDSDX r3:CSTDDCTG r4:XGGCCSDC r5:TXSTDTCX r6:GDGSGDSX
#279 Lv12 T07 [combat] reply={"m":0} -> move 0 | tok=1022p(384c)+5o 712ms
  r0:DTXXDGCG r1:TXTTXCSG r2:GDSXTCDX r3:CSTSGXTG r4:XGGXDCDC r5:TXSDXGCX r6:GDGSGDSX
#280 Lv12 T08 [combat] reply={"m":2} -> move 2 | tok=965p(384c)+5o 480ms
  r0:TDSCDGCG r1:DXGSXCSG r2:GDSXTCDX r3:CSTSGXTG r4:XGGXDCDC r5:TXSDXGCX r6:GDGSGDSX
#281 Lv12 T09 [combat] reply={"m":7} -> move 7 | tok=983p(384c)+5o 506ms
  r0:TGXCDGCG r1:XCGGXCSG r2:GGSXTCDX r3:CSTSGXTG r4:XGGXDCDC r5:TXSDXGCX r6:GDGSGDSX
#282 Lv12 T10 [combat] reply={"m":5} -> move 5 | tok=1108p(384c)+5o 469ms
  r0:TGXGGXSG r1:XCGCDCCG r2:GGSGDSSX r3:CSTXXDDG r4:XGGSGGDC r5:TXSDDGCX r6:GDGSGDSX
#283 Lv12 T11 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=930p(384c)+9o 507ms
  r0:XSSCDCTG r1:TGXCGXSG r2:XCSGCXSX r3:CSTDXSDG r4:XGGXXDDC r5:TXSSGGCX r6:GDGSXDSX
#284 Lv12 T12 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=885p(384c)+9o 500ms
  r0:XSCTCDCG r1:TGGDXSGT r2:XCXCSXDC r3:CSSCGCTD r4:XGGXSDDS r5:TXSSTGCC r6:GDGSXDSX
#285 Lv12 T13 [combat] reply={"m":0,"t":0} -> tmove 0 0 | tok=878p(384c)+9o 495ms
  r0:XSXGSGCT r1:TGCTCSCG r2:XCGXSDGT r3:CSSTGSDC r4:XGGDXCTS r5:TXSCTGCC r6:GDGCXDSX
#286 Lv12 T14 [combat] reply={"m":0} -> move 0 | tok=898p(384c)+5o 491ms
  r0:XSXGCGCT r1:TGCTGCCG r2:XCGXSDGT r3:CSSTGSDC r4:XGGDXCTS r5:TXSCTGCC r6:GDGCXDSX
#287 Lv12 T15 [combat] reply={"m":1} -> move 1 | tok=886p(384c)+5o 502ms
  r0:XSXSDSGT r1:TGCTDXXG r2:XCGXSCDS r3:CSSTGSCC r4:XGGDXCTS r5:TXSCTGCC r6:GDGCXDSX
#288 Lv12 T16 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=842p(384c)+9o 489ms
  r0:XSXSSDDT r1:TGCTDCXT r2:XCGXDTXG r3:CSSTGSDC r4:XGGDXXTS r5:TXSCTGCC r6:GDGCXDSX
#289 Lv12 T17 [combat] reply={"m":0} -> move 0 | tok=811p(384c)+5o 507ms
  r0:XXSTDTGT r1:TGCTGCXT r2:XCGXDTXG r3:CSSTGSDC r4:XGGDXXTS r5:TXSCTGCC r6:GDGCXDSX
#290 Lv12 T18 [combat] reply={"m":4} -> move 4 | tok=899p(384c)+5o 479ms
  r0:XXSCTSGT r1:TGCTDTXT r2:XCGXGCXG r3:CSSGDTDC r4:XGGDGSTS r5:TXSCTGCC r6:GDGCXDSX
#291 Lv12 T19 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=890p(384c)+9o 432ms
  r0:XGSCCSGT r1:TXSCTTXT r2:XGCTDCXG r3:CCGXGTDC r4:XSSDDSTS r5:TXSCTGCC r6:GDGCXDSX
#292 Lv12 T20 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=884p(384c)+9o 474ms
  r0:XGSCCSGT r1:GTSCTTXT r2:TGTGDCXG r3:CCGXGTDC r4:XSSDDSTS r5:TXSCTGCC r6:GDGCXDSX
#293 Lv12 T21 [combat] reply={"m":4} -> move 4 | tok=890p(384c)+5o 492ms
  r0:SGXTGSGT r1:TGSDCTXT r2:TDSDTCXG r3:CCTXDTDC r4:XSSDDSTS r5:TXSCTGCC r6:GDGCXDSX
#294 Lv12 T22 [combat] reply={"m":4} -> move 4 | tok=926p(384c)+5o 502ms
  r0:SGXSGSGT r1:TGSGCTXT r2:TDSXTCXG r3:CCTTXTDC r4:XSSTDSTS r5:TXSCTGCC r6:GDGCXDSX
#295 Lv12 T23 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=860p(384c)+9o 535ms
  r0:SGXCTCGT r1:TGXXTSXT r2:TDDSGTXG r3:CCTGCCDC r4:XSTTDSTS r5:TXXCTGCC r6:GDGCXDSX
#296 Lv12 T24 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=909p(384c)+9o 467ms
  r0:GTGCTCGT r1:SGXXGSXT r2:TGXSCGXG r3:TDDGCCDC r4:CCTTDSTS r5:TSTCTGCC r6:GDGCXDSX
#297 Lv12 T25 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=949p(384c)+9o 515ms
  r0:GTGCDTSG r1:SGXXTCXT r2:TGXSGSXG r3:TDDGCGGD r4:CCTTDSTS r5:TSTCTGCC r6:GDGCXDSX
#298 Lv12 T26 [combat] reply={"m":5} -> move 5 | tok=982p(384c)+5o 488ms
  r0:GTGXTTXG r1:SGXCDTST r2:TGXXTCXG r3:TDDSCSXD r4:CCTTDSTS r5:TSTCTGCC r6:GDGCXDSX
#299 Lv12 T27 [combat] reply={"m":7} -> move 7 | tok=1028p(384c)+5o 469ms
  r0:GTGSTTGG r1:SGCCDTXT r2:TGXGTCSG r3:TDDSCSSD r4:CCTTDSTS r5:TSTCTGCC r6:GDGCXDSX
#300 Lv12 T28 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=951p(384c)+9o 520ms
  r0:DTGSTDTC r1:SGCCDTGG r2:SGXGTTXT r3:GDDSCCSG r4:SCTTDSTD r5:CSTCTGCC r6:GDGCXDSX
#301 Lv12 T29 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=956p(384c)+9o 499ms
  r0:DSGSGDTC r1:XTGCDDGG r2:CGCGCTXT r3:XGXSCCSG r4:GCTTDSTD r5:CSTCTGCC r6:GDGCXDSX
#302 Lv12 T30 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=884p(384c)+9o 492ms
  r0:DGTSCDTC r1:XSGSGDGG r2:CTCDSTXT r3:XGXSGCSG r4:GCTTDSTD r5:CSTCTGCC r6:GDGCXDSX
#303 Lv12 T30 [bounty_draft] reply={"p":2} -> pick 2 | tok=759p(384c)+5o 515ms
#304 Lv13 T01 [combat] reply={"m":1} -> move 1 | tok=1215p(384c)+5o 581ms
  r0:SCTXTTCS r1:TSXTXTGD r2:TXSCTCGS r3:STCGCGCG r4:STGGDDGT r5:DSCSXCGT r6:CXSSTDXG
#305 Lv13 T02 [combat] reply={"m":11} -> move 11 | tok=1242p(384c)+5o 499ms
  r0:SCSCDTCS r1:TSCSXTGD r2:TXSCTCGS r3:STCGCGCG r4:STGGDDGT r5:DSCSXCGT r6:CXSSTDXG
#306 Lv13 T03 [combat] reply={"m":1} -> move 1 | tok=1096p(384c)+5o 480ms
  r0:SCSCTSGC r1:TSCSDCTS r2:TXSCXXSD r3:STCGTTCS r4:STGGDDGT r5:DSCSXCCT r6:CXSSTDXG
#307 Lv13 T04 [combat] reply={"m":1} -> move 1 | tok=1000p(384c)+5o 507ms
  r0:GXXGTSGC r1:CSCDDCTS r2:TXSCXXSD r3:SSCGTTCS r4:STGGDDGT r5:DSCSXCCT r6:CXSSTDXG
#308 Lv13 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=1003p(384c)+9o 524ms
  r0:GXSTDSGC r1:CSXGTCTS r2:TXTSXXSD r3:SSXGTTCS r4:STGGDDGT r5:DSCSXCCT r6:CXSSTDXG
#309 Lv13 T06 [combat] reply={"m":0} -> move 0 | tok=1015p(384c)+5o 480ms
  r0:GDDTSSGC r1:GDGDDCTS r2:CXGGXXSD r3:TSTSTTCS r4:STDGDDGT r5:DTGGXCCT r6:CXCSTDXG
#310 Lv13 T07 [combat] reply={"m":4} -> move 4 | tok=1054p(384c)+5o 479ms
  r0:GXTCTSGC r1:GDXTSCTS r2:CXTGXXSD r3:TSTSTTCS r4:STDGDDGT r5:DTGGXCCT r6:CXCSTDXG
#311 Lv13 T08 [combat] reply={"m":2} -> move 2 | tok=973p(384c)+5o 492ms
  r0:GXGGDDGC r1:GDTDTSTX r2:CXXGSCDS r3:TSTCXXCC r4:STDCDDGT r5:DTGSXCCT r6:CXCSTDXG
#312 Lv13 T09 [combat] reply={"m":5,"t":0} -> tmove 0 5 | tok=1015p(384c)+9o 523ms
  r0:GDGGDDXD r1:GTTDTDGC r2:CDXGSSTX r3:TXSCXXDS r4:SDDCDDGT r5:DXGSXCCT r6:CXCSTDXG
#313 Lv13 T10 [combat] reply={"m":7} -> move 7 | tok=1070p(384c)+5o 472ms
  r0:SGTGDDXD r1:GDGDTDGC r2:GXTGSSTX r3:CCXCXXDS r4:SGSCDDGT r5:DCGSXCCT r6:CGCSTDXG
#314 Lv13 T11 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=1052p(384c)+9o 507ms
  r0:CTDTXTTG r1:SGTGSTGS r2:GDGDDCXX r3:GXTGTSGG r4:SGSCDDXS r5:DCGSXSGD r6:CGCSTDXG
#315 Lv13 T12 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=1066p(384c)+9o 478ms
  r0:DXTSDTTG r1:TTSTSTGS r2:CTDGDCXX r3:SDTDTSGG r4:GXTCDDXS r5:SGSSXSGD r6:DGGSTDXG
#316 Lv13 T13 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=1006p(384c)+9o 505ms
  r0:DGDSCTTG r1:DXSTDTGS r2:CTDGDCXX r3:SDTDTSGG r4:GXTCDDXS r5:SGSSXSGD r6:DGGSTDXG
#317 Lv13 T14 [combat] reply={"m":5} -> move 5 | tok=976p(384c)+5o 483ms
  r0:DGDSCTTG r1:DXSTSTGS r2:CTDGDCXX r3:SDTTDSGG r4:GXTCCDXS r5:SGSSXSGD r6:DGGSTDXG
#318 Lv13 T15 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=979p(384c)+9o 496ms
  r0:STCSCTTG r1:DGTSSTGS r2:CXSTDCXX r3:STDGDSGG r4:GDTTCDXS r5:GXTCXSGD r6:DGGSTDXG
#319 Lv13 T16 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=995p(384c)+9o 564ms
  r0:STSDDTTG r1:DGCSCTGS r2:CXTTDCXX r3:STDGDSGG r4:GDTTCDXS r5:GXTCXSGD r6:DGGSTDXG
#320 Lv13 T17 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=975p(384c)+9o 460ms
  r0:STCDDTTG r1:DGXSCTGS r2:CXTTDCXX r3:SDXGDSGG r4:GDSTCDXS r5:GXCCXSGD r6:DGGSTDXG
#321 Lv13 T18 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=915p(384c)+9o 506ms
  r0:STGDCSDG r1:DGCDTTGS r2:CXXSSCXX r3:SDTTDSGG r4:GDXGCDXS r5:GXSTXSGD r6:DGGSTDXG
#322 Lv13 T19 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=942p(384c)+9o 472ms
  r0:SSGDCSDG r1:SGGDTTGS r2:DGCSSCXX r3:CDXTDSGG r4:STTGCDXS r5:GGXTXSGD r6:XXSSTDXG
#323 Lv13 T20 [combat] reply={"m":3} -> move 3 | tok=978p(384c)+5o 485ms
  r0:XSDDGSDG r1:STDCCSGS r2:SSGDTTXX r3:DGGDDCGG r4:CGCTCDXS r5:SDXGXSGD r6:GGSSTDXG
#324 Lv13 T21 [combat] reply={"m":0} -> move 0 | tok=918p(384c)+5o 524ms
  r0:XSDTGSDG r1:STCDCSGS r2:SSGXTTXX r3:DGGXDCGG r4:CGCTCDXS r5:SDXGXSGD r6:GGSSTDXG
#325 Lv13 T22 [combat] reply={"m":1} -> move 1 | tok=873p(384c)+5o 480ms
  r0:SXDTGSDG r1:SXCDCSGS r2:DTDXTTXX r3:SSCXDCGG r4:DGDTCDXS r5:SDXGXSGD r6:GGSSTDXG
#326 Lv13 T23 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=900p(384c)+9o 480ms
  r0:XXCTGSDG r1:GXGCCSGS r2:DTXXTTXX r3:GSCXDCGG r4:SGDTCDXS r5:SDXGXSGD r6:GGSSTDXG
#327 Lv13 T24 [combat] reply={"m":0} -> move 0 | tok=937p(384c)+5o 485ms
  r0:XGCTGSDG r1:TTGCCSGS r2:STTXTTXX r3:XGCXDCGG r4:GGDTCDXS r5:DDXGXSGD r6:GGSSTDXG
#328 Lv13 T25 [combat] reply={"m":0,"t":1} -> tmove 1 0 | tok=911p(384c)+9o 489ms
  r0:XSDTSXDG r1:TXGSDSGS r2:TGTXGSXX r3:XSCDDCGG r4:GTDTCDXS r5:DDXGXSGD r6:GGSSTDXG
#329 Lv13 T26 [combat] reply={"m":2,"t":1} -> tmove 1 2 | tok=1020p(384c)+9o 517ms
  r0:XSDTXTGC r1:TXGSDXDG r2:TGTXGDGS r3:XSCDDCGG r4:GTDTCDXS r5:DDXGXSGD r6:GGSSTDXG
#330 Lv13 T27 [combat] reply={"m":9} -> move 9 | tok=1035p(384c)+5o 468ms
  r0:XSDTXTDC r1:TXGSDXCD r2:TGTXGDDS r3:XSCDDCDG r4:GTDTCDXS r5:DDXGXSGD r6:GGSSTDXG
#331 Lv13 T28 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=865p(384c)+9o 501ms
  r0:XSDCGGXC r1:TXGTCXDD r2:TGTSXGCS r3:XSCXGTCG r4:GTDTCXXS r5:DDXGXSGD r6:GGSSTDXG
#332 Lv13 T29 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=874p(384c)+9o 516ms
  r0:CGCDSCDC r1:XSDCTCXD r2:TXGTDGDS r3:TGTSCGCG r4:XSCTGTCS r5:GTXGCSGD r6:GGSSTDXG
#333 Lv13 T30 [combat] reply={"t":2,"m":7} -> tmove 2 7 | tok=931p(384c)+9o 580ms
  r0:CGCDXGSC r1:XSDCSSDD r2:TXGTTSXS r3:TGTSDTDG r4:XSCTTDCS r5:GTXGCSGD r6:GGSSTDXG
#334 Lv13 T31 [combat] reply={"m":0} -> move 0 | tok=973p(384c)+5o 496ms
  r0:CGCTCDCC r1:XSDDXTGD r2:TXGCXXDS r3:TGTTSCXG r4:XSCSTCCS r5:GTXGCGGD r6:GGSSTGXG
#335 Lv13 T32 [combat] reply={"m":5} -> move 5 | tok=941p(384c)+5o 487ms
  r0:CGCGXSGT r1:XSCTDTSD r2:TXGCXTGS r3:TGTTSCDG r4:XSCSTCCS r5:GTXGCGGD r6:GGSSTGXG
#336 Lv13 T33 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=884p(384c)+9o 511ms
  r0:CGCXGDSD r1:XSCDGDGT r2:TXGTDXCS r3:TGTDGTTG r4:XSCGGCDS r5:GTXTXTCD r6:GGSCXTXG
#337 Lv13 T34 [combat] reply={"m":4} -> move 4 | tok=934p(384c)+5o 493ms
  r0:CGCTCTSD r1:XSCXTDGT r2:TXGTTDCS r3:TGTDSTTG r4:XSCGSCDS r5:GTXTXTCD r6:GGSCXTXG
#338 Lv13 T35 [combat] reply={"m":5} -> move 5 | tok=952p(384c)+5o 489ms
  r0:CGXSTXSD r1:XSCTCCGT r2:TXCXTSCS r3:TGGDSTTG r4:XSCGSCDS r5:GTXTXTCD r6:GGSCXTXG
#339 Lv13 T36 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=944p(384c)+9o 534ms
  r0:CSXTTXSD r1:XGGSCCGT r2:TSCTTSCS r3:TGGDSTTG r4:XSGGSCDS r5:GTXTXTCD r6:GGSCXTXG
#340 Lv13 T37 [combat] reply={"m":2} -> move 2 | tok=1011p(384c)+5o 475ms
  r0:CSXTGTTD r1:XGGSTSST r2:TSCTTDGS r3:TGGDSSTG r4:XSGGSXDS r5:GTXTXSCD r6:GGSCXCXG
#341 Lv13 T38 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=973p(384c)+9o 502ms
  r0:CSXDXXGD r1:XGGSGSST r2:TSCTTDGS r3:TGGDSSTG r4:XSGGSXDS r5:GTXTXSCD r6:GGSCXCXG
#342 Lv13 T39 [combat] reply={"t":2,"m":4} -> tmove 2 4 | tok=943p(384c)+9o 481ms
  r0:CCSTTSXD r1:XSXDTDTT r2:TSCTXCDS r3:TGGDDTTG r4:XSGGXXDS r5:GTXTTDCD r6:GGSCSCXG
#343 Lv13 T40 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=879p(384c)+9o 528ms
  r0:GSDDTSXD r1:CXCTTDTT r2:TTSDXCDS r3:TCCTDTTG r4:XCGDXXDS r5:GTXTTDCD r6:GGSCSCXG
#344 Lv13 T41 [combat] reply={"m":1} -> move 1 | tok=925p(384c)+5o 473ms
  r0:GSDGGCSD r1:CXDCXSXT r2:TTSGGDTS r3:TCCXCCDG r4:XCGTGXDS r5:GTXTTDCD r6:GGSCSCXG
#345 Lv13 T42 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=946p(384c)+9o 529ms
  r0:GSDXGSGD r1:CXDGGCCT r2:TTSCXSDS r3:TCXGGDSG r4:XCGTGXXS r5:GTXTTDTC r6:GGSCSCXG
#346 Lv13 T42 [bounty_draft] reply={"p":0} -> pick 0 | tok=751p(384c)+5o 464ms
#347 Lv14 T01 [combat] reply={"m":2} -> move 2 | tok=1124p(384c)+5o 516ms
  r0:DDXDXDGD r1:TCDDSXXG r2:GXTGXSGD r3:GGSCTGSS r4:SXCSXXSG r5:XSSXTTCD r6:SGCGTXXT
#348 Lv14 T02 [combat] reply={"m":10} -> move 10 | tok=1104p(384c)+5o 470ms
  r0:SGSSXDGD r1:TCXDSXXG r2:GXTGXSGD r3:GGSCTGSS r4:SXCSXXSG r5:XSSXTTCD r6:SGCGTXXT
#349 Lv14 T03 [combat] reply={"m":5} -> move 5 | tok=1050p(384c)+5o 522ms
  r0:STDCTGGX r1:TGSSDDST r2:GCXSTTDD r3:GXTDSDTD r4:SGSGCXGG r5:XXCCXGSD r6:SGCGSTCT
#350 Lv14 T04 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=1003p(384c)+9o 485ms
  r0:STDDXXGG r1:TGSDTTSX r2:GCXSDGGT r3:GXTCDDSD r4:SGSGCXGG r5:XXCCXGSD r6:SGCGSTCT
#351 Lv14 T05 [combat] reply={"m":0} -> move 0 | tok=1027p(384c)+5o 489ms
  r0:GTCCSSTS r1:TTDCCDGD r2:CCSTTGSX r3:SXTCDDGT r4:SGSDXXSD r5:XXCSXTSD r6:SGCGSTCT
#352 Lv14 T06 [combat] reply={"m":3} -> move 3 | tok=922p(384c)+5o 639ms
  r0:GTGXTDTG r1:TTDCSSXS r2:CCSTTSGX r3:SXTCDDTT r4:SGSDXXSD r5:XXCSXTSD r6:SGCGSTCT
#353 Lv14 T07 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=973p(384c)+9o 472ms
  r0:STTGSCTG r1:GTGXDDXS r2:DCDXTSGX r3:GXSCSSTT r4:TGSCXXSD r5:CXCSXTSD r6:XGCGSTCT
#354 Lv14 T08 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=988p(384c)+9o 478ms
  r0:SXDDSSTG r1:GDXGTCTS r2:DDGGXCXX r3:GCSXDDGT r4:TXTSTSTD r5:CXDXXTSD r6:XGCGSTCT
#355 Lv14 T09 [combat] reply={"m":0} -> move 0 | tok=959p(384c)+5o 544ms
  r0:SXDDTGXG r1:GCXGTCSG r2:DTGGCCTS r3:GXSXDDCG r4:TDTSTSCD r5:CDDXXTSD r6:GCCGSTCT
#356 Lv14 T10 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=963p(384c)+9o 458ms
  r0:SXDDGDSS r1:GCXGTSDT r2:DTGGXGTS r3:GXSXDDXG r4:TDTSTSSD r5:CDDXXTSD r6:GCCGSTCT
#357 Lv14 T11 [combat] reply={"m":1} -> move 1 | tok=1028p(384c)+5o 564ms
  r0:SGCXSGSS r1:SXTDGSDT r2:GCDGTXTS r3:DTXGXDXG r4:GXGXDSSD r5:TDTXXGSD r6:GDDGSDCT
#358 Lv14 T12 [combat] reply={"m":0} -> move 0 | tok=1034p(384c)+5o 521ms
  r0:SGCXCSGX r1:SXTDGGDT r2:GCDGTXTS r3:DTXGXDXG r4:GXGXDSSD r5:TDTXXGSD r6:GDDGSDCT
#359 Lv14 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=887p(384c)+9o 528ms
  r0:SGCXTSDX r1:SXTDCTGT r2:GCDGCSDS r3:DTXGTDTG r4:GXGXDSSD r5:TDTXXGSD r6:GDDGSDCT
#360 Lv14 T14 [combat] reply={"m":5} -> move 5 | tok=982p(384c)+5o 472ms
  r0:SGCTGGDX r1:SXTGTSGT r2:GCDXCTDS r3:DTGGCSTG r4:GXGXTSSD r5:TDTGXGSD r6:GDDGSDCT
#361 Lv14 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=987p(384c)+9o 486ms
  r0:SGCDGGDX r1:SXTDTSGT r2:GCDTCTDS r3:DTGXCSTG r4:GXXTTSSD r5:TDTGXGSD r6:GDDXSDCT
#362 Lv14 T16 [combat] reply={"m":7} -> move 7 | tok=992p(384c)+5o 401ms
  r0:SXCXTGCX r1:SGCDTSDT r2:GXTDCTDS r3:DCDTCSTG r4:GTGTTSSD r5:TDTGXGSD r6:GDDXSDCT
#363 Lv14 T17 [combat] reply={"m":8} -> move 8 | tok=981p(384c)+5o 499ms
  r0:SSCCXGCX r1:SXCXTSDT r2:GGDDTTDS r3:DXTDCSTG r4:GCDTCSSD r5:TDGGXGSD r6:GDDXSDCT
#364 Lv14 T18 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=980p(384c)+9o 512ms
  r0:TXTTSSCX r1:SCXGTTDT r2:SSDGTXDS r3:DXCXCGTG r4:GXDCCSSD r5:TCTTXTGD r6:GDTXSDCT
#365 Lv14 T19 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=909p(384c)+9o 504ms
  r0:TXSTGSCX r1:SCDTXSDT r2:SSXGTXDS r3:DXDGDGTG r4:GXDCCSSD r5:TCTTDTGD r6:GDTXSDCT
#366 Lv14 T20 [combat] reply={"t":2,"m":5} -> tmove 2 5 | tok=923p(384c)+9o 501ms
  r0:SDTXTSCX r1:GCDTXSDT r2:TDXGTXDS r3:DXDGDGTG r4:GCSCCSSD r5:TCTTDTGD r6:GDTXSDCT
#367 Lv14 T21 [combat] reply={"m":6} -> move 6 | tok=960p(384c)+5o 484ms
  r0:SDTTGCCX r1:GCDGSSDT r2:TDDCSSDS r3:DXXGTGTG r4:GSDGDSSD r5:TCTTDTGD r6:GDTXSDCT
#368 Lv14 T22 [combat] reply={"m":1} -> move 1 | tok=962p(384c)+5o 485ms
  r0:SDTTGGCX r1:GCDGSSDT r2:TDDCSSDS r3:DXXGTCTG r4:GSDGDGSD r5:TCTTDTGD r6:GDTXSDCT
#369 Lv14 T23 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=917p(384c)+9o 511ms
  r0:CDXCXGCX r1:SDTTSSDT r2:GCDCCSDS r3:TXXGSCTG r4:GSDGDGSD r5:TCTTDTGD r6:GDTXSDCT
#370 Lv14 T24 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=890p(384c)+9o 590ms
  r0:CGXSCGCX r1:SDXCGSDT r2:GDTTXCDS r3:TCDCGCTG r4:GSDGDGSD r5:TCTTDTGD r6:GDTXSDCT
#371 Lv14 T25 [combat] reply={"m":1} -> move 1 | tok=969p(384c)+5o 492ms
  r0:CCSCTCDX r1:SGCTDSTT r2:GDTCCDDS r3:TTSDXTTG r4:GCTTCGSD r5:TCXSXSGD r6:GDTTGSCT
#372 Lv14 T26 [combat] reply={"t":2,"m":6} -> tmove 2 6 | tok=910p(384c)+9o 504ms
  r0:CSCDTCDX r1:SGSTDSTT r2:GDTCCDDS r3:TTSDXTTG r4:GCTTCGSD r5:TCXSXSGD r6:GDTTGSCT
#373 Lv14 T27 [combat] reply={"t":2,"m":4} -> tmove 2 4 | tok=982p(384c)+9o 535ms
  r0:CSCDTSCX r1:SGSTTXDT r2:GDTCCDTS r3:TTSDXCTG r4:GCTTCSGD r5:TCXSXDGD r6:GDTTGTCT
#374 Lv14 T28 [combat] reply={"t":2,"m":3} -> tmove 2 3 | tok=923p(384c)+9o 570ms
  r0:CSXTDDCX r1:SGCTCSDT r2:GDSGTXTS r3:TTSXXDTG r4:GCTTCSGD r5:TCXSXDGD r6:GDTTGTCT
#375 Lv14 T28 [bounty_draft] reply={"p":0} -> pick 0 | tok=759p(384c)+5o 480ms
#376 Lv15 T01 [combat] reply={"m":21} -> move 21 | tok=1244p(384c)+5o 485ms
  r0:SDGTXCXG r1:CTTXXCDC r2:CTDCDSCC r3:TDTGCDDS r4:TGXGDDXC r5:CTTDDSCC r6:XGXCXDGX
#377 Lv15 T02 [combat] reply={"m":16} -> move 16 | tok=1212p(384c)+5o 397ms
  r0:SXGGSDXG r1:CDGDXXDC r2:CTDXXTCC r3:TDTCDCDS r4:TGXGCCXC r5:CTTGDSCC r6:XGXCXSGX
#378 Lv15 T03 [combat] reply={"m":6} -> move 6 | tok=1042p(384c)+5o 756ms
  r0:SXGGTSSG r1:CDGGXDXG r2:CTDDSDDC r3:TDTCXTCC r4:TGXGDCDS r5:CTTGDSXC r6:XGXCXSGX
#379 Lv15 T04 [combat] reply={"m":11} -> move 11 | tok=1159p(384c)+5o 445ms
  r0:GXDGTCGS r1:SGCTXSSG r2:CXGTSDXG r3:CDGCXDDC r4:TGXGDTDS r5:CTTGDSXC r6:XGXCXSGX
#380 Lv15 T05 [combat] reply={"m":2} -> move 2 | tok=1086p(384c)+5o 507ms
  r0:SGDXDDGS r1:DCSGXCSG r2:CGXTSSXG r3:CDDTXGDC r4:SGCCTCDS r5:DXGGDXXC r6:SGXCXCGX
#381 Lv15 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=988p(384c)+9o 472ms
  r0:GGDXCGSS r1:CDSGDDGG r2:GGXTXCSG r3:SDDTSSXC r4:SGCCXGDS r5:DXGGTCDC r6:SGXCDCGX
#382 Lv15 T07 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=998p(384c)+9o 423ms
  r0:GGDXCCXG r1:CDSGDDGS r2:GGXTXCXG r3:SDDTSXTC r4:SGCCXGDS r5:DXGGTCDC r6:SGXCDCGX
#383 Lv15 T08 [combat] reply={"m":5} -> move 5 | tok=1012p(384c)+5o 480ms
  r0:GGDDXSCG r1:CDSGCDGS r2:GGXTSCXG r3:SDDTCSTC r4:SGCCDGDS r5:DXGGTCDC r6:SGXCDCGX
#384 Lv15 T09 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=1003p(384c)+9o 506ms
  r0:XCSDDSCG r1:SXDDXDGS r2:STSGGSXG r3:GGXTXSTC r4:CDDTDGDS r5:XGCCTCDC r6:DDXCDCGX
#385 Lv15 T10 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=1021p(384c)+9o 518ms
  r0:XCDXCTCG r1:SXSDXSGS r2:STSGGXXG r3:GGXTXGTC r4:CDDTDGDS r5:XGCCTCDC r6:DDXCDCGX
#386 Lv15 T11 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=979p(384c)+9o 487ms
  r0:XCXSXCDG r1:SXDCGGCS r2:STSXXTGG r3:GGSDXSTC r4:CDXTCGDS r5:XGDTDTDC r6:DDXCDCGX
#387 Lv15 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=919p(384c)+9o 590ms
  r0:XCXSSGXS r1:SXDCXCDG r2:STSXXTCS r3:GGSDGSTC r4:CDXTCGDS r5:XGDTDTDC r6:DDXCDCGX
#388 Lv15 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=907p(384c)+9o 480ms
  r0:GDTSSGXS r1:GXCCXCDG r2:SCDXXTCS r3:STSDGSTC r4:GGSTCGDS r5:CDXTDTDC r6:XGXCDCGX
#389 Lv15 T14 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=883p(384c)+9o 517ms
  r0:GSGSXGXS r1:GDTSTCDG r2:SXDXDTCS r3:STSDGSTC r4:GGSTCGDS r5:CDXTDTDC r6:XGXCDCGX
#390 Lv15 T15 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=969p(384c)+9o 498ms
  r0:SGTCDCXS r1:GSXGDGDG r2:GDGSXCCS r3:SXSXGSTC r4:STGTCGDS r5:CDGTDTDC r6:XGCCDCGX
#391 Lv15 T16 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=965p(384c)+9o 481ms
  r0:SGCGSTCG r1:GSTCDCXS r2:GDXGDGDG r3:SXGSXSTS r4:STSXGGDS r5:CDGTCTDC r6:XGGTDDGX
#392 Lv15 T17 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=937p(384c)+9o 498ms
  r0:SGCGSTSG r1:GSTCDCTD r2:GDXGDGTD r3:SXGSXSCG r4:STSXGGXG r5:CDGTCTDC r6:XGGTDGTX
#393 Lv15 T18 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=911p(384c)+9o 492ms
  r0:SGTGTCDG r1:GSXCDCGT r2:GDCGDGTS r3:SXCSXSCX r4:STTXGGXT r5:CDXTCTDC r6:XGSTDGTX
#394 Lv15 T19 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=989p(384c)+9o 488ms
  r0:SGCDTCDG r1:GSXTDCGT r2:GDCCDGTS r3:SXTGXSCX r4:STXXGGXT r5:CDXGCTDC r6:XGSSDGTX
#395 Lv15 T20 [combat] reply={"m":10} -> move 10 | tok=1092p(384c)+5o 496ms
  r0:SGGCSGDG r1:GSTSTCGT r2:GDTDTCTS r3:STDTDGCX r4:STCCDSXT r5:CDCGCTDC r6:XGSSDGTX
#396 Lv15 T21 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=1045p(384c)+9o 543ms
  r0:XCSGSGDG r1:SSXDTGGT r2:GTGCTDTS r3:SSTSDGGX r4:STCCDSXT r5:CDCGCTDC r6:XGSSDGTX
#397 Lv15 T22 [combat] reply={"t":2,"m":7} -> tmove 2 7 | tok=1039p(384c)+9o 559ms
  r0:CXDGSGDG r1:XCXDTGGT r2:GTGCTDTS r3:SSTSDGGX r4:STCCDSXT r5:CDCGCTDC r6:XGSSDGTX
#398 Lv15 T23 [combat] reply={"m":1} -> move 1 | tok=984p(384c)+5o 498ms
  r0:CXCCGXXG r1:XCDTGTXT r2:GTXTSTDS r3:SSGDTGTX r4:STTCGDXT r5:CDCGTTDC r6:XGSSTGTX
#399 Lv15 T24 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=1000p(384c)+9o 492ms
  r0:GSXCGXXG r1:XXDTGTXT r2:GTXTSTDS r3:SSGDTGTX r4:STTCGDXT r5:CDCGTTDC r6:XGSSTGTX
#400 Lv15 T25 [combat] reply={"m":2} -> move 2 | tok=965p(384c)+5o 508ms
  r0:XSSCDXTC r1:GSDTGXST r2:GTXTGTXS r3:SSGDSGDX r4:STTCGDXT r5:CDCGTTDC r6:XGSSTGTX
```

</details>
