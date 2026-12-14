# Game 11 · BULWARK (Tank) — CLEARED LV 15

- **Agent:** `BULWARK` (Tank persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **CLEARED LV 15** (`victory`, Level `15/15`, Stage `3`)
- **Final Hero:** LV `15` | HP `350/360` | SHD `0` | ATK `36` | Mult `1.45x`
- **Final Powers (3/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] DUST CLOAK` (T1 cactus, 6g) · `[2] QUICK DRAW` (T2 star, 10g)
- **Bounties Picked (12):** `saloon_tonic`, `bandolier_charge`, `saloon_tonic`, `iron_sights`, `saloon_tonic`, `saloon_tonic`, `bandolier_charge`, `bandolier_charge`, `iron_sights`, `saloon_tonic`, `iron_sights`, `saloon_tonic`
- **Combat Telemetry:** `347` swaps | `98` extra turns | `4911` dmg dealt | `2139` dmg taken
- **LLM Usage & Timing:** `361` decisions (`0` fallbacks) | Prompt `330,985` tok (Cached `140,544` tok, `42.5%`) | Completion `2,413` tok | Total `333,398` tok | `166.39s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 1` — (1,0-1,1) 4D +TURN | +1 EXTRA TURN |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 15` — (6,3-6,4) 3X ~18dmg | Dealt 18 dmg; Took 10 dmg |
| 3 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 8` — (5,2-6,2) 3D | (5,2-6,2) 3D |
| 4 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 6` — (3,3-4,3) 3S | Took 10 dmg |
| 5 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 2` — (2,0-3,0) 3S | (2,0-3,0) 3S |
| 6 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 2` — (2,1-3,1) 4G +TURN +4gold | +1 EXTRA TURN |
| 7 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 50/68hp | `tmove 0 0` — (0,6-0,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg |
| 8 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 20/68hp | `move 7` — (3,3-4,3) 5C +TURN | +1 EXTRA TURN |
| 9 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 20/68hp | `move 4` — (5,3-6,3) 3G +3gold | (5,3-6,3) 3G +3gold |
| 10 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 20/68hp | `move 1` — (3,0-4,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 20 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 11 | 1 | `bounty_draft` | 160/180hp 18atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 2 (HP 160->210) |
| 12 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 3` — (4,4-5,4) 3X ~18dmg | Dealt 18 dmg |
| 13 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 69/87hp | `move 5` — (5,2-6,2) 3T | (5,2-6,2) 3T |
| 14 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 69/87hp | `move 3` — (3,1-4,1) 3X ~18dmg | Dealt 18 dmg; Took 11 dmg |
| 15 | 2 | `combat` | 199/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 51/87hp | `move 2` — (2,1-3,1) 3S | (2,1-3,1) 3S |
| 16 | 2 | `combat` | 199/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 51/87hp | `move 10` — (4,2-5,2) 3X ~18dmg | Dealt 18 dmg |
| 17 | 2 | `combat` | 199/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 33/87hp | `move 1` — (1,1-1,2) 5D +TURN | +1 EXTRA TURN |
| 18 | 2 | `combat` | 199/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 33/87hp | `tmove 0 1` — (3,5-3,6) 3X ~18dmg | Dealt 18 dmg |
| 19 | 2 | `combat` | 199/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 15/87hp | `tmove 0 1` — (0,1-1,1) 3X ~18dmg | Dealt 15 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 20 | 2 | `bounty_draft` | 199/210hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 3 (HP 199->210) |
| 21 | 3 | `combat` | 210/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 0` — (1,4-1,5) 3X ~20dmg | Dealt 20 dmg; Took 11 dmg |
| 22 | 3 | `combat` | 199/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 57/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 3` — (3,4-3,5) 3X ~20dmg | Dealt 20 dmg |
| 23 | 3 | `combat` | 199/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 37/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 6` — (4,6-4,7) 3D+3T | (4,6-4,7) 3D+3T |
| 24 | 3 | `combat` | 199/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 37/77hp · [1]DUST DRIFTER 77/77hp | `move 0` — (1,5-2,5) 3S | Took 11 dmg |
| 25 | 3 | `combat` | 188/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 37/77hp · [1]DUST DRIFTER 77/77hp | `move 2` — (2,3-2,4) 3T | +1 EXTRA TURN |
| 26 | 3 | `combat` | 188/210hp 20atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 37/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 1` — (2,1-2,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 37 dmg; KO'd DUST DRIFTER |
| 27 | 3 | `combat` | 188/210hp 20atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 3` — (6,0-6,1) 3X ~20dmg | Dealt 20 dmg |
| 28 | 3 | `combat` | 188/210hp 20atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 57/77hp | `move 6` — (5,0-5,1) 4G +TURN +4gold | +1 EXTRA TURN |
| 29 | 3 | `combat` | 188/210hp 20atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 57/77hp | `tmove 1 1` — (0,2-1,2) 3S+3C | Took 22 dmg |
| 30 | 3 | `combat` | 166/210hp 20atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 57/77hp | `move 4` — (4,2-4,3) 4T +TURN | +1 EXTRA TURN |
| 31 | 3 | `combat` | 166/210hp 20atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 57/77hp | `tmove 1 7` — (4,1-5,1) 3X ~20dmg | Dealt 20 dmg; Took 11 dmg |
| 32 | 3 | `combat` | 155/210hp 20atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 37/77hp | `move 1` — (2,0-2,1) 3S | Took 11 dmg |
| 33 | 3 | `combat` | 144/210hp 20atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 37/77hp | `tmove 1 1` — (0,3-1,3) 3X ~20dmg | Dealt 20 dmg |
| 34 | 3 | `combat` | 144/210hp 20atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 17/77hp | `move 4` — (3,5-4,5) 3D | +1 EXTRA TURN |
| 35 | 3 | `combat` | 144/210hp 20atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 17/77hp | `tmove 1 0` — (1,6-1,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 17 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 36 | 3 | `bounty_draft` | 144/210hp 20atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 4 (HP 144->228) |
| 37 | 4 | `combat` | 228/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `move 8` — (3,1-4,1) 4C +TURN | +1 EXTRA TURN |
| 38 | 4 | `combat` | 228/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `move 0` — (0,6-1,6) 3X ~20dmg | Cast SNAP SHOT; Dealt 58 dmg; +1 EXTRA TURN |
| 39 | 4 | `combat` | 228/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 40/98hp · [1]DUST DRIFTER 81/81hp | `move 7` — (2,5-2,6) 6T +TURN | +1 EXTRA TURN |
| 40 | 4 | `combat` | 228/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 40/98hp · [1]DUST DRIFTER 81/81hp | `move 0` — (0,1-1,1) 3X ~20dmg | Dealt 20 dmg |
| 41 | 4 | `combat` | 228/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 20/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 7` — (3,5-3,6) 3X ~20dmg+3T | Dealt 44 dmg; KO'd CATTLE RUSTLER |
| 42 | 4 | `combat` | 228/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 57/81hp | `move 7` — (3,5-4,5) 4T +TURN | +1 EXTRA TURN |
| 43 | 4 | `combat` | 228/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 57/81hp | `tmove 1 3` — (2,5-3,5) 3X ~20dmg | Dealt 20 dmg |
| 44 | 4 | `combat` | 228/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 37/81hp | `move 2` — (1,4-2,4) 3S | (1,4-2,4) 3S |
| 45 | 4 | `combat` | 228/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 37/81hp | `move 2` — (2,0-2,1) 3S | (2,0-2,1) 3S |
| 46 | 4 | `combat` | 228/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 37/81hp | `tmove 1 5` — (4,5-4,6) 4G +TURN +4gold | +1 EXTRA TURN |
| 47 | 4 | `combat` | 228/240hp 20atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 37/81hp | `tmove 1 0` — (1,4-2,4) 3C | Took 11 dmg |
| 48 | 4 | `combat` | 217/240hp 20atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 37/81hp | `tmove 1 0` — (2,2-3,2) 3D | (2,2-3,2) 3D |
| 49 | 4 | `combat` | 217/240hp 20atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 37/81hp | `tmove 1 0` — (0,4-0,5) 3X ~20dmg | Dealt 20 dmg |
| 50 | 4 | `combat` | 217/240hp 20atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 17/81hp | `move 2` — (1,4-2,4) 4D +TURN | +1 EXTRA TURN |
| 51 | 4 | `combat` | 217/240hp 20atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 17/81hp | `tmove 1 0` — (4,5-5,5) 3S | Took 24 dmg |
| 52 | 4 | `combat` | 193/240hp 20atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 17/81hp | `move 1` — (0,4-0,5) 3D | (0,4-0,5) 3D |
| 53 | 4 | `combat` | 193/240hp 20atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 17/81hp | `move 2` — (1,3-1,4) 3X ~20dmg | Dealt 17 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 54 | 4 | `bounty_draft` | 193/240hp 20atk · [0]SNAP SHOT(T1 4/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 5 (HP 193->240) |
| 55 | 5 | `combat` | 240/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 1` — (2,2-2,3) 3X ~24dmg | Dealt 24 dmg |
| 56 | 5 | `combat` | 240/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 117/141hp · [1]CATTLE RUSTLER 103/103hp | `move 10` — (5,5-5,6) 3S | Took 14 dmg |
| 57 | 5 | `combat` | 226/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 117/141hp · [1]CATTLE RUSTLER 103/103hp | `move 8` — (2,5-2,6) 3S | (2,5-2,6) 3S |
| 58 | 5 | `combat` | 226/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 117/141hp · [1]CATTLE RUSTLER 103/103hp | `move 3` — (0,6-1,6) 4T +TURN | +1 EXTRA TURN |
| 59 | 5 | `combat` | 226/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 117/141hp · [1]CATTLE RUSTLER 103/103hp | `move 3` — (3,3-4,3) 3S | Took 20 dmg |
| 60 | 5 | `combat` | 206/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 117/141hp · [1]CATTLE RUSTLER 103/103hp | `move 1` — (2,4-2,5) 3D | Took 14 dmg |
| 61 | 5 | `combat` | 192/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 117/141hp · [1]CATTLE RUSTLER 103/103hp | `move 0` — (0,1-0,2) 3S | (0,1-0,2) 3S |
| 62 | 5 | `combat` | 192/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 117/141hp · [1]CATTLE RUSTLER 103/103hp | `move 4` — (3,4-3,5) 3S | Took 14 dmg |
| 63 | 5 | `combat` | 178/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 117/141hp · [1]CATTLE RUSTLER 103/103hp | `move 0` — (0,6-1,6) 3C | Took 20 dmg |
| 64 | 5 | `combat` | 158/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 117/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 0` — (1,2-1,3) 3T | (1,2-1,3) 3T |
| 65 | 5 | `combat` | 158/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 117/141hp · [1]CATTLE RUSTLER 103/103hp | `move 5` — (5,6-6,6) 4T +TURN | +1 EXTRA TURN |
| 66 | 5 | `combat` | 158/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 117/141hp · [1]CATTLE RUSTLER 103/103hp | `move 2` — (2,3-2,4) 3X ~24dmg | Dealt 24 dmg |
| 67 | 5 | `combat` | 158/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 93/141hp · [1]CATTLE RUSTLER 103/103hp | `move 5` — (2,6-2,7) 3X ~24dmg | Dealt 24 dmg |
| 68 | 5 | `combat` | 158/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 69/141hp · [1]CATTLE RUSTLER 103/103hp | `move 5` — (4,2-4,3) 3C | Took 14 dmg |
| 69 | 5 | `combat` | 144/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 69/141hp · [1]CATTLE RUSTLER 103/103hp | `move 6` — (3,1-4,1) 3T | +1 EXTRA TURN |
| 70 | 5 | `combat` | 144/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 69/141hp · [1]CATTLE RUSTLER 103/103hp | `move 5` — (3,2-4,2) 3D | (3,2-4,2) 3D |
| 71 | 5 | `combat` | 144/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 69/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 0` — (0,3-1,3) 3S | (0,3-1,3) 3S |
| 72 | 5 | `combat` | 144/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 69/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 0` — (2,2-2,3) 3T | (2,2-2,3) 3T |
| 73 | 5 | `combat` | 144/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 69/141hp · [1]CATTLE RUSTLER 103/103hp | `move 5` — (4,3-4,4) 3D+3S | Took 14 dmg |
| 74 | 5 | `combat` | 130/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 69/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 7` — (6,5-6,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; Took 20 dmg |
| 75 | 5 | `combat` | 110/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 23/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 0` — (1,7-2,7) 3S | (1,7-2,7) 3S |
| 76 | 5 | `combat` | 110/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 23/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 0` — (1,3-2,3) 4S +TURN | +1 EXTRA TURN |
| 77 | 5 | `combat` | 110/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 23/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 1` — (0,3-1,3) 4D +TURN | +1 EXTRA TURN |
| 78 | 5 | `combat` | 110/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 23/141hp · [1]CATTLE RUSTLER 103/103hp | `move 0` — (1,3-1,4) 3T | Dealt 23 dmg; KO'd SALOON BRAWLER; Took 13 dmg |
| 79 | 5 | `combat` | 97/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*CATTLE RUSTLER 103/103hp | `move 1` — (1,4-2,4) 3S | (1,4-2,4) 3S |
| 80 | 5 | `combat` | 97/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*CATTLE RUSTLER 103/103hp | `move 3` — (5,5-6,5) 4C +TURN | +1 EXTRA TURN |
| 81 | 5 | `combat` | 97/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*CATTLE RUSTLER 103/103hp | `move 0` — (0,1-0,2) 3X ~24dmg | Dealt 24 dmg |
| 82 | 5 | `combat` | 97/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*CATTLE RUSTLER 79/103hp | `move 6` — (3,5-3,6) 3T | Dealt 34 dmg; +1 EXTRA TURN |
| 83 | 5 | `combat` | 97/240hp 24atk · [0]SNAP SHOT(T1 4/6) | [1]*CATTLE RUSTLER 45/103hp | `move 0` — (0,1-0,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 45 dmg; KO'd CATTLE RUSTLER; Cleared Lv 5 -> power_draft |
| 84 | 5 | `power_draft` | 97/240hp 24atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 2` — Drafted DUST CLOAK (T1 cactus) | Drafted DUST CLOAK (T1 cactus); Started Lv 6 (HP 97->145) |
| 85 | 6 | `combat` | 145/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 0` — (1,3-1,4) 3C +3cactus | Took 16 dmg |
| 86 | 6 | `combat` | 129/240hp 24atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*DUST OUTLAW 113/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 2` — (1,5-1,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; Took 14 dmg |
| 87 | 6 | `combat` | 115/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DUST OUTLAW 67/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 2` — (1,3-1,4) 5S +TURN | +1 EXTRA TURN |
| 88 | 6 | `combat` | 115/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DUST OUTLAW 67/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 1` — (2,5-3,5) 3T | (2,5-3,5) 3T |
| 89 | 6 | `combat` | 115/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DUST OUTLAW 67/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 3` — (3,5-3,6) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Dealt 29 dmg; Healed 33 HP |
| 90 | 6 | `combat` | 148/240hp +21shd 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 38/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 1` — (2,6-2,7) 3S | Blocked 14 dmg |
| 91 | 6 | `combat` | 148/240hp +7shd 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 38/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 3` — (5,3-5,4) 3S | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 53 dmg (7 blocked) |
| 92 | 6 | `combat` | 95/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 38/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 9` — (4,4-5,4) 4T +TURN | +1 EXTRA TURN |
| 93 | 6 | `combat` | 95/240hp 24atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 38/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 0` — (1,2-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; KO'd DUST OUTLAW |
| 94 | 6 | `combat` | 95/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST DRIFTER 90/90hp | `move 8` — (5,2-5,3) 4C +TURN +4cactus | +1 EXTRA TURN |
| 95 | 6 | `combat` | 95/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST DRIFTER 90/90hp | `move 0` — (1,5-2,5) 3X ~24dmg | Dealt 24 dmg |
| 96 | 6 | `combat` | 95/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST DRIFTER 66/90hp | `tmove 1 0` — (1,3-1,4) 3S | (1,3-1,4) 3S |
| 97 | 6 | `combat` | 95/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST DRIFTER 66/90hp | `tmove 1 0` — (4,6-4,7) 3S | (4,6-4,7) 3S |
| 98 | 6 | `combat` | 95/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST DRIFTER 66/90hp | `tmove 1 6` — (4,5-4,6) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 33 HP; Blocked 12 dmg |
| 99 | 6 | `combat` | 128/240hp +9shd 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST DRIFTER 66/90hp | `move 2` — (4,4-4,5) 5S +TURN | +1 EXTRA TURN |
| 100 | 6 | `combat` | 128/240hp +9shd 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST DRIFTER 66/90hp | `move 0` — (0,6-1,6) 3T | Took 3 dmg (9 blocked) |
| 101 | 6 | `combat` | 125/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST DRIFTER 66/90hp | `move 0` — (1,4-1,5) 3S+3C +3cactus | (1,4-1,5) 3S+3C +3cactus |
| 102 | 6 | `combat` | 125/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST DRIFTER 66/90hp | `move 1` — (0,4-1,4) 3X ~24dmg+3T | Dealt 24 dmg; Took 12 dmg |
| 103 | 6 | `combat` | 113/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST DRIFTER 42/90hp | `move 8` — (4,6-4,7) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 33 HP |
| 104 | 6 | `combat` | 146/240hp +21shd 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST DRIFTER 42/90hp | `tmove 1 1` — (0,6-1,6) 3X ~24dmg | Dealt 24 dmg |
| 105 | 6 | `combat` | 146/240hp +21shd 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST DRIFTER 18/90hp | `move 4` — (3,4-4,4) 5G +TURN +5gold | +1 EXTRA TURN |
| 106 | 6 | `combat` | 146/240hp +21shd 24atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST DRIFTER 18/90hp | `move 4` — (5,1-6,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 18 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 107 | 6 | `bounty_draft` | 146/240hp +21shd 24atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 7 (HP 146->241) |
| 108 | 7 | `combat` | 241/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 6` — (3,3-3,4) 3X ~24dmg | Dealt 24 dmg; Took 15 dmg |
| 109 | 7 | `combat` | 226/270hp 24atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 104/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 0` — (0,3-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg |
| 110 | 7 | `combat` | 226/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 58/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 1` — (0,2-0,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 37 HP |
| 111 | 7 | `combat` | 263/270hp +21shd 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 58/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `move 10` — (3,4-4,4) 3G +3gold | Cast SNAP SHOT; Dealt 46 dmg; +1 EXTRA TURN |
| 112 | 7 | `combat` | 263/270hp +21shd 24atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 12/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 6` — (4,2-5,2) 4T +TURN | +1 EXTRA TURN |
| 113 | 7 | `combat` | 263/270hp +21shd 24atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 12/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `move 1` — (1,1-1,2) 4S +TURN | +1 EXTRA TURN |
| 114 | 7 | `combat` | 263/270hp +21shd 24atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 12/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `move 1` — (3,3-3,4) 3C +3cactus | Blocked 15 dmg |
| 115 | 7 | `combat` | 263/270hp +6shd 24atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 12/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `move 2` — (2,0-2,1) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 7 HP; Blocked 15 dmg |
| 116 | 7 | `combat` | 270/270hp +12shd 24atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 12/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 7` — (5,4-6,4) 3C +3cactus | (5,4-6,4) 3C +3cactus |
| 117 | 7 | `combat` | 270/270hp +12shd 24atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 12/128hp (6/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 0` — (1,3-2,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 12 dmg; KO'd RATTLER BANDIT; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 8 dmg (12 blocked) |
| 118 | 7 | `combat` | 262/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 118/118hp (0/9) | `move 4` — (4,4-4,5) 3X ~24dmg | Dealt 24 dmg; Took 15 dmg |
| 119 | 7 | `combat` | 247/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 94/118hp (0/9) | `move 2` — (0,5-1,5) 4S +TURN | +1 EXTRA TURN |
| 120 | 7 | `combat` | 247/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 94/118hp (0/9) | `move 3` — (2,2-3,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 23 HP; Blocked 15 dmg |
| 121 | 7 | `combat` | 270/270hp +6shd 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 94/118hp (0/9) | `tmove 1 8` — (6,5-6,6) 3T | Took 9 dmg (6 blocked) |
| 122 | 7 | `combat` | 261/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 94/118hp (6/9) | `move 4` — (2,5-3,5) 3C +3cactus | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 123 | 7 | `combat` | 241/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 94/118hp (0/9) | `move 4` — (3,3-3,4) 5G +TURN +5gold | +1 EXTRA TURN |
| 124 | 7 | `combat` | 241/270hp 24atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 94/118hp (0/9) | `tmove 1 9` — (5,5-5,6) 4S +TURN | Cast SNAP SHOT, DUST CLOAK; Dealt 46 dmg; Healed 29 HP; +1 EXTRA TURN |
| 125 | 7 | `combat` | 270/270hp +21shd 24atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 48/118hp (0/9) | `move 1` — (0,5-1,5) 4S +TURN | Dealt 29 dmg; +1 EXTRA TURN |
| 126 | 7 | `combat` | 270/270hp +21shd 24atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 19/118hp (0/9) | `tmove 1 4` — (4,2-4,3) 4S +TURN | +1 EXTRA TURN |
| 127 | 7 | `combat` | 270/270hp +21shd 24atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 19/118hp (0/9) | `move 10` — (4,4-5,4) 4C +TURN +4cactus | Dealt 19 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 128 | 7 | `bounty_draft` | 270/270hp +21shd 24atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 8 (HP 270->300) |
| 129 | 8 | `combat` | 300/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 2` — (1,3-2,3) 4X ~35dmg+5T +TURN | Dealt 35 dmg; +1 EXTRA TURN |
| 130 | 8 | `combat` | 300/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 105/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 10` — (4,5-5,5) 5D +TURN | +1 EXTRA TURN |
| 131 | 8 | `combat` | 300/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 105/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 7` — (4,5-4,6) 3C +3cactus | Took 43 dmg |
| 132 | 8 | `combat` | 257/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 105/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 0` — (1,1-1,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 41 HP |
| 133 | 8 | `combat` | 298/300hp +21shd 24atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 105/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `move 5` — (1,3-2,3) 5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; +1 EXTRA TURN |
| 134 | 8 | `combat` | 298/300hp +21shd 24atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 59/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 0` — (0,6-1,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; Blocked 17 dmg |
| 135 | 8 | `combat` | 298/300hp +4shd 24atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 13/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 2` — (2,4-3,4) 3X ~24dmg | Dealt 13 dmg; KO'd DYNAMITE KID; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 16 dmg (4 blocked) |
| 136 | 8 | `combat` | 282/300hp 24atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 124/124hp (0/9) | `move 9` — (3,3-3,4) 5C +TURN +5cactus | +1 EXTRA TURN |
| 137 | 8 | `combat` | 282/300hp 24atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 5/6) | [1]*DUST OUTLAW 124/124hp (0/9) | `move 5` — (3,6-4,6) 3G+3C +3gold FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 18 HP |
| 138 | 8 | `combat` | 300/300hp +21shd 24atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST OUTLAW 124/124hp (6/9) | `tmove 1 1` — (3,0-4,0) 3C +3cactus | Blocked 16 dmg |
| 139 | 8 | `combat` | 300/300hp +5shd 24atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 5/6) | [1]*DUST OUTLAW 124/124hp (6/9) | `move 2` — (3,3-4,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Took 9 dmg (26 blocked) |
| 140 | 8 | `combat` | 291/300hp 24atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST OUTLAW 124/124hp (6/9) | `move 0` — (0,7-1,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; Took 16 dmg |
| 141 | 8 | `combat` | 275/300hp 24atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST OUTLAW 78/124hp (6/9) | `move 1` — (0,3-1,3) 4D +TURN | +1 EXTRA TURN |
| 142 | 8 | `combat` | 275/300hp 24atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST OUTLAW 78/124hp (6/9) | `tmove 1 3` — (1,4-1,5) 3C +3cactus | Took 16 dmg |
| 143 | 8 | `combat` | 259/300hp 24atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 5/6) | [1]*DUST OUTLAW 78/124hp (6/9) | `move 0` — (0,6-0,7) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 41 HP; Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 144 | 8 | `combat` | 300/300hp +1shd 24atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST OUTLAW 78/124hp (0/9) | `move 7` — (3,5-3,6) 4T +TURN | +1 EXTRA TURN |
| 145 | 8 | `combat` | 300/300hp +1shd 24atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST OUTLAW 78/124hp (0/9) | `move 9` — (5,5-5,6) 3X ~24dmg | Dealt 24 dmg; Took 15 dmg (1 blocked) |
| 146 | 8 | `combat` | 285/300hp 24atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST OUTLAW 54/124hp (3/9) | `move 5` — (3,2-4,2) 3C +3cactus | Took 16 dmg |
| 147 | 8 | `combat` | 269/300hp 24atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 5/6) | [1]*DUST OUTLAW 54/124hp (3/9) | `move 2` — (2,4-2,5) 5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; +1 EXTRA TURN |
| 148 | 8 | `combat` | 269/300hp 24atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 5/6) | [1]*DUST OUTLAW 8/124hp (3/9) | `move 4` — (3,2-3,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 31 HP; Blocked 16 dmg |
| 149 | 8 | `combat` | 300/300hp +5shd 24atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST OUTLAW 8/124hp (3/9) | `tmove 1 4` — (5,6-6,6) 3C +3cactus | Cast SNAP SHOT; Dealt 8 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 150 | 8 | `bounty_draft` | 300/300hp +5shd 24atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 5/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 9 (HP 300->300) |
| 151 | 9 | `combat` | 300/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 5` — (6,3-6,4) 3X ~26dmg | Dealt 26 dmg |
| 152 | 9 | `combat` | 300/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 120/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 0` — (0,5-1,5) 3C +3cactus | (0,5-1,5) 3C +3cactus |
| 153 | 9 | `combat` | 300/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 120/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 5` — (3,5-4,5) 4S +TURN | +1 EXTRA TURN |
| 154 | 9 | `combat` | 300/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 120/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `move 1` — (0,6-1,6) 3S+3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Blocked 17 dmg |
| 155 | 9 | `combat` | 300/300hp +6shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 120/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 0` — (0,1-0,2) 3X ~26dmg | Dealt 26 dmg; Took 11 dmg (6 blocked) |
| 156 | 9 | `combat` | 289/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 94/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `move 10` — (4,5-4,6) 3C +3cactus | (4,5-4,6) 3C +3cactus |
| 157 | 9 | `combat` | 289/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 94/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `move 0` — (0,5-1,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 11 HP; Enemy cast DYNAMITE KID: TNT TOSS, RATTLER BANDIT: VENOM SHOT; Took 20 dmg (23 blocked) |
| 158 | 9 | `combat` | 280/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 94/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 1` — (2,5-3,5) 3X ~26dmg | Dealt 26 dmg; Took 17 dmg |
| 159 | 9 | `combat` | 263/300hp 26atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 68/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 3` — (3,1-4,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; Enemy cast DYNAMITE KID: TNT TOSS; Took 45 dmg |
| 160 | 9 | `combat` | 218/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 12/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 3` — (1,5-1,6) 4C +TURN +4cactus | +1 EXTRA TURN |
| 161 | 9 | `combat` | 218/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [0]*DYNAMITE KID 12/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 7` — (5,0-6,0) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 47 HP |
| 162 | 9 | `combat` | 265/300hp +23shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*DYNAMITE KID 12/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 0` — (2,2-3,2) 3S+3T | Enemy cast DYNAMITE KID: TNT TOSS; Took 19 dmg (23 blocked) |
| 163 | 9 | `combat` | 246/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*DYNAMITE KID 12/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 0` — (1,0-1,1) 3X ~26dmg | Dealt 12 dmg; KO'd DYNAMITE KID |
| 164 | 9 | `combat` | 246/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 140/140hp (6/8) | `move 13` — (5,3-5,4) 3G+3T +3gold | (5,3-5,4) 3G+3T +3gold |
| 165 | 9 | `combat` | 246/300hp 26atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 140/140hp (6/8) | `move 5` — (2,3-3,3) 4T +TURN | +1 EXTRA TURN |
| 166 | 9 | `combat` | 246/300hp 26atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 140/140hp (6/8) | `move 7` — (2,1-2,2) 4D +TURN | +1 EXTRA TURN |
| 167 | 9 | `combat` | 246/300hp 26atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 140/140hp (6/8) | `move 12` — (3,2-4,2) 3G+3S FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; Took 15 dmg |
| 168 | 9 | `combat` | 231/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 84/140hp (6/8) | `move 7` — (4,5-5,5) 3C +3cactus | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 36 dmg |
| 169 | 9 | `combat` | 195/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [1]*RATTLER BANDIT 84/140hp (0/8) | `move 0` — (0,5-0,6) 3D | (0,5-0,6) 3D |
| 170 | 9 | `combat` | 195/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [1]*RATTLER BANDIT 84/140hp (0/8) | `tmove 1 0` — (0,7-1,7) 3T | Took 15 dmg |
| 171 | 9 | `combat` | 180/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [1]*RATTLER BANDIT 84/140hp (0/8) | `tmove 1 0` — (2,4-3,4) 3S | (2,4-3,4) 3S |
| 172 | 9 | `combat` | 180/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [1]*RATTLER BANDIT 84/140hp (3/8) | `move 4` — (3,3-4,3) 3T | Took 15 dmg |
| 173 | 9 | `combat` | 165/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [1]*RATTLER BANDIT 84/140hp (3/8) | `move 2` — (2,0-2,1) 4S +TURN | +1 EXTRA TURN |
| 174 | 9 | `combat` | 165/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [1]*RATTLER BANDIT 84/140hp (3/8) | `move 1` — (3,1-3,2) 4G+3T +TURN +4gold | Dealt 31 dmg; +1 EXTRA TURN |
| 175 | 9 | `combat` | 165/300hp 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 4/6) | [1]*RATTLER BANDIT 53/140hp (3/8) | `move 1` — (1,2-2,2) 4S+3C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 47 HP; +1 EXTRA TURN |
| 176 | 9 | `combat` | 212/300hp +23shd 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 53/140hp (3/8) | `move 0` — (0,3-1,3) 3X ~26dmg | Dealt 26 dmg; Blocked 15 dmg |
| 177 | 9 | `combat` | 212/300hp +8shd 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 4/6) | [1]*RATTLER BANDIT 27/140hp (3/8) | `move 1` — (1,4-1,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 27 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 178 | 9 | `bounty_draft` | 212/300hp +8shd 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 10 (HP 212->287) |
| 179 | 10 | `combat` | 287/300hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 17` — (4,4-5,4) 4C +TURN +4cactus | +1 EXTRA TURN |
| 180 | 10 | `combat` | 287/300hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 1 5` — [target 1] (1,4-1,5) 4X ~41dmg +TURN | Targeted [1] RATTLER BANDIT; Dealt 41 dmg; +1 EXTRA TURN |
| 181 | 10 | `combat` | 287/300hp 28atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 4/6) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 105/146hp (0/8) | `move 0` — (0,0-1,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg; Took 18 dmg |
| 182 | 10 | `combat` | 269/300hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 38/146hp (0/8) | `tmove 1 8` — (4,2-4,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 31 HP; Blocked 18 dmg |
| 183 | 10 | `combat` | 300/300hp +8shd 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 38/146hp (3/8) | `tmove 1 8` — (4,3-4,4) 4S +TURN | +1 EXTRA TURN |
| 184 | 10 | `combat` | 300/300hp +8shd 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 38/146hp (3/8) | `tmove 1 6` — (5,0-5,1) 3X ~28dmg | Dealt 28 dmg; Enemy cast CANYON BRUTE: HEAVY BLAST; Took 20 dmg (8 blocked) |
| 185 | 10 | `combat` | 280/300hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 10/146hp (3/8) | `tmove 1 0` — (0,3-0,4) 3D | (0,3-0,4) 3D |
| 186 | 10 | `combat` | 280/300hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 10/146hp (6/8) | `tmove 1 7` — (4,1-4,2) 3D | (4,1-4,2) 3D |
| 187 | 10 | `combat` | 280/300hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 10/146hp (6/8) | `tmove 1 7` — (3,2-4,2) 4S +TURN | +1 EXTRA TURN |
| 188 | 10 | `combat` | 280/300hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 10/146hp (6/8) | `tmove 1 3` — (4,1-5,1) 3C +3cactus | (4,1-5,1) 3C +3cactus |
| 189 | 10 | `combat` | 280/300hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]CANYON BRUTE 219/219hp (6/10) · [1]*RATTLER BANDIT 10/146hp (6/8) | `tmove 1 5` — (3,1-3,2) 3T+3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 20 HP; Took 17 dmg (26 blocked) |
| 190 | 10 | `combat` | 283/300hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 219/219hp (6/10) · [1]*RATTLER BANDIT 10/146hp (6/8) | `tmove 1 3` — (4,5-4,6) 3C +3cactus | Took 39 dmg |
| 191 | 10 | `combat` | 244/300hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]CANYON BRUTE 219/219hp (6/10) · [1]*RATTLER BANDIT 10/146hp (6/8) | `tmove 1 0` — (0,4-1,4) 3T | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 28 dmg |
| 192 | 10 | `combat` | 216/300hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 10/146hp (6/8) | `tmove 1 0` — (3,1-3,2) 3D | Took 18 dmg |
| 193 | 10 | `combat` | 198/300hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 10/146hp (6/8) | `tmove 1 0` — (2,3-2,4) 3C +3cactus | (2,3-2,4) 3C +3cactus |
| 194 | 10 | `combat` | 198/300hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 10/146hp (6/8) | `tmove 1 0` — (1,2-2,2) 4G +TURN +4gold | +1 EXTRA TURN |
| 195 | 10 | `combat` | 198/300hp 28atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 4/6) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 10/146hp (6/8) | `tmove 1 0` — (1,3-1,4) 3X ~28dmg | Dealt 10 dmg; KO'd RATTLER BANDIT |
| 196 | 10 | `combat` | 198/300hp 28atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 4/6) | [0]*CANYON BRUTE 219/219hp (0/10) | `tmove 0 4` — (4,6-5,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg; Took 55 dmg |
| 197 | 10 | `combat` | 143/300hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6) | [0]*CANYON BRUTE 152/219hp (0/10) | `tmove 0 1` — (2,3-2,4) 3T | (2,3-2,4) 3T |
| 198 | 10 | `combat` | 143/300hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6) | [0]*CANYON BRUTE 152/219hp (3/10) | `move 1` — (1,5-2,5) 4S +TURN | +1 EXTRA TURN |
| 199 | 10 | `combat` | 143/300hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6) | [0]*CANYON BRUTE 152/219hp (3/10) | `move 0` — (0,4-1,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 52 HP; Blocked 20 dmg |
| 200 | 10 | `combat` | 195/300hp +6shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 152/219hp (3/10) | `move 0` — (0,6-0,7) 3C +3cactus | (0,6-0,7) 3C +3cactus |
| 201 | 10 | `combat` | 195/300hp +6shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6) | [0]*CANYON BRUTE 152/219hp (3/10) | `move 4` — (4,4-4,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 52 HP |
| 202 | 10 | `combat` | 247/300hp +32shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6) | [0]*CANYON BRUTE 152/219hp (6/10) | `move 0` — (1,2-2,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 52 HP |
| 203 | 10 | `combat` | 299/300hp +58shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 152/219hp (6/10) | `tmove 0 2` — (3,6-4,6) 3D | Blocked 20 dmg |
| 204 | 10 | `combat` | 299/300hp +38shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 152/219hp (6/10) | `move 0` — (0,3-0,4) 3T | Blocked 20 dmg |
| 205 | 10 | `combat` | 299/300hp +18shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 152/219hp (6/10) | `move 7` — (4,5-4,6) 3S | (4,5-4,6) 3S |
| 206 | 10 | `combat` | 299/300hp +18shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 152/219hp (9/10) | `tmove 0 0` — (3,4-3,5) 3T | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 10 dmg (18 blocked) |
| 207 | 10 | `combat` | 289/300hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 152/219hp (0/10) | `tmove 0 2` — (2,6-3,6) 4C +TURN +4cactus | +1 EXTRA TURN |
| 208 | 10 | `combat` | 289/300hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [0]*CANYON BRUTE 152/219hp (0/10) | `tmove 0 0` — (1,7-2,7) 3X ~28dmg+3G +3gold | Dealt 28 dmg; +1 EXTRA TURN |
| 209 | 10 | `combat` | 289/300hp 28atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 4/6) | [0]*CANYON BRUTE 124/219hp (0/10) | `move 0` — (2,2-3,2) 3T | (2,2-3,2) 3T |
| 210 | 10 | `combat` | 289/300hp 28atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 4/6) | [0]*CANYON BRUTE 124/219hp (0/10) | `tmove 0 1` — (3,6-3,7) 3X ~28dmg | Dealt 28 dmg; Took 20 dmg |
| 211 | 10 | `combat` | 269/300hp 28atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 4/6) | [0]*CANYON BRUTE 96/219hp (4/10) | `move 4` — (4,6-5,6) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 31 HP |
| 212 | 10 | `combat` | 300/300hp +26shd 28atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 96/219hp (4/10) | `tmove 0 4` — (4,2-5,2) 3X ~28dmg | Dealt 28 dmg |
| 213 | 10 | `combat` | 300/300hp +26shd 28atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 68/219hp (4/10) | `tmove 0 6` — (4,6-4,7) 5S +TURN | +1 EXTRA TURN |
| 214 | 10 | `combat` | 300/300hp +26shd 28atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 68/219hp (4/10) | `move 2` — (0,3-1,3) 5D +TURN | +1 EXTRA TURN |
| 215 | 10 | `combat` | 300/300hp +26shd 28atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 68/219hp (4/10) | `tmove 0 3` — (2,6-2,7) 3C +3cactus | Took 32 dmg (26 blocked) |
| 216 | 10 | `combat` | 268/300hp 28atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 4/6) | [0]*CANYON BRUTE 68/219hp (4/10) | `tmove 0 0` — (1,0-1,1) 3X ~28dmg | Dealt 28 dmg |
| 217 | 10 | `combat` | 268/300hp 28atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 4/6) | [0]*CANYON BRUTE 40/219hp (4/10) | `move 0` — (4,3-5,3) 3T | Took 20 dmg |
| 218 | 10 | `combat` | 248/300hp 28atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 4/6) | [0]*CANYON BRUTE 40/219hp (4/10) | `move 0` — (0,4-0,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 52 HP |
| 219 | 10 | `combat` | 300/300hp +26shd 28atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 40/219hp (7/10) | `tmove 0 4` — (5,4-5,5) 3S | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 2 dmg (26 blocked) |
| 220 | 10 | `combat` | 298/300hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 40/219hp (0/10) | `move 4` — (5,3-6,3) 3C +3cactus | (5,3-6,3) 3C +3cactus |
| 221 | 10 | `combat` | 298/300hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 40/219hp (3/10) | `tmove 0 0` — (0,5-1,5) 3S | Took 20 dmg |
| 222 | 10 | `combat` | 278/300hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 40/219hp (3/10) | `tmove 0 1` — (0,3-1,3) 3D | (0,3-1,3) 3D |
| 223 | 10 | `combat` | 278/300hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 40/219hp (6/10) | `move 0` — (0,4-0,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 22 HP |
| 224 | 10 | `combat` | 300/300hp +26shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 40/219hp (6/10) | `tmove 0 0` — (1,4-2,4) 3S | (1,4-2,4) 3S |
| 225 | 10 | `combat` | 300/300hp +26shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 40/219hp (6/10) | `tmove 0 0` — (0,4-1,4) 3T | (0,4-1,4) 3T |
| 226 | 10 | `combat` | 300/300hp +26shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 40/219hp (9/10) | `tmove 0 2` — (2,3-2,4) 3C +3cactus | (2,3-2,4) 3C +3cactus |
| 227 | 10 | `combat` | 300/300hp +26shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 40/219hp (9/10) | `move 0` — (0,2-1,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK |
| 228 | 10 | `combat` | 300/300hp +52shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 40/219hp (9/10) | `tmove 0 5` — (2,2-3,2) 4S +TURN | +1 EXTRA TURN |
| 229 | 10 | `combat` | 300/300hp +52shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 40/219hp (9/10) | `move 3` — (2,0-2,1) 4C +TURN +4cactus | +1 EXTRA TURN |
| 230 | 10 | `combat` | 300/300hp +52shd 28atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 4/6) | [0]*CANYON BRUTE 40/219hp (9/10) | `tmove 0 1` — (2,4-2,5) 3X ~28dmg | Dealt 28 dmg; Blocked 20 dmg |
| 231 | 10 | `combat` | 300/300hp +32shd 28atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 4/6) | [0]*CANYON BRUTE 12/219hp (9/10) | `tmove 0 0` — (1,1-2,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 12 dmg; KO'd CANYON BRUTE; Cleared Lv 10 -> power_draft |
| 232 | 10 | `power_draft` | 300/300hp +32shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6) | (wave cleared) | `pick 0` — Drafted QUICK DRAW (T2 star) | Drafted QUICK DRAW (T2 star); Started Lv 11 (HP 300->300) |
| 233 | 11 | `combat` | 300/300hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 6` — (4,4-5,4) 4S +TURN +4star | +1 EXTRA TURN |
| 234 | 11 | `combat` | 300/300hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 4/10) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 5` — (4,3-4,4) 3X ~28dmg | Dealt 28 dmg |
| 235 | 11 | `combat` | 300/300hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 4/10) | [0]*BOUNTY HUNTER 160/188hp (0/9,3/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 0` — (2,4-3,4) 3X ~28dmg | Dealt 28 dmg |
| 236 | 11 | `combat` | 300/300hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 4/10) | [0]*BOUNTY HUNTER 132/188hp (0/9,3/9) · [1]DUST OUTLAW 140/140hp (0/9) | `move 1` — (3,4-4,4) 3C +3cactus | Cast DUST CLOAK; Dealt 39 dmg; Blocked 19 dmg |
| 237 | 11 | `combat` | 300/300hp +7shd 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 4/10) | [0]*BOUNTY HUNTER 93/188hp (7/9,6/9) · [1]DUST OUTLAW 140/140hp (7/9) | `tmove 0 4` — (4,3-5,3) 3D+3T | (4,3-5,3) 3D+3T |
| 238 | 11 | `combat` | 300/300hp +7shd 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 4/10) | [0]*BOUNTY HUNTER 93/188hp (7/9,6/9) · [1]DUST OUTLAW 140/140hp (7/9) | `tmove 0 0` — (0,4-1,4) 3D | (0,4-1,4) 3D |
| 239 | 11 | `combat` | 300/300hp +7shd 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 4/10) | [0]*BOUNTY HUNTER 93/188hp (7/9,6/9) · [1]DUST OUTLAW 140/140hp (7/9) | `move 0` — (0,6-1,6) 3S +3star | Enemy cast BOUNTY HUNTER: TONIC SWIG; Enemy healed 28 HP |
| 240 | 11 | `combat` | 300/300hp +7shd 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 7/10) | [0]*BOUNTY HUNTER 121/188hp (7/9,0/9) · [1]DUST OUTLAW 140/140hp (7/9) | `tmove 0 7` — (3,3-3,4) 4S +TURN FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 59 dmg; +1 EXTRA TURN |
| 241 | 11 | `combat` | 300/300hp +7shd 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 1/10) | [0]*BOUNTY HUNTER 62/188hp (7/9,0/9) · [1]DUST OUTLAW 140/140hp (7/9) | `tmove 0 2` — (2,4-2,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 242 | 11 | `combat` | 300/300hp +7shd 28atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 1/10) | [0]*BOUNTY HUNTER 62/188hp (7/9,0/9) · [1]DUST OUTLAW 140/140hp (7/9) | `tmove 0 1` — (2,0-2,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 62 dmg; KO'd BOUNTY HUNTER; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 30 dmg (7 blocked) |
| 243 | 11 | `combat` | 270/300hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 1/10) | [1]*DUST OUTLAW 140/140hp (0/9) | `move 0` — (1,5-1,6) 3T | Took 37 dmg |
| 244 | 11 | `combat` | 233/300hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 1/10) | [1]*DUST OUTLAW 140/140hp (3/9) | `move 4` — (3,6-4,6) 3C +3cactus | (3,6-4,6) 3C +3cactus |
| 245 | 11 | `combat` | 233/300hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 1/10) | [1]*DUST OUTLAW 140/140hp (6/9) | `move 2` — (2,1-2,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 52 HP; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 50 dmg (26 blocked) |
| 246 | 11 | `combat` | 235/300hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 1/10) | [1]*DUST OUTLAW 140/140hp (0/9) | `move 2` — (2,1-3,1) 3C +3cactus | Cast DUST CLOAK; Healed 52 HP |
| 247 | 11 | `combat` | 287/300hp +26shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 1/10) | [1]*DUST OUTLAW 140/140hp (3/9) | `move 2` — (5,1-5,2) 3C +3cactus | (5,1-5,2) 3C +3cactus |
| 248 | 11 | `combat` | 287/300hp +26shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 4/10) | [1]*DUST OUTLAW 140/140hp (6/9) | `move 2` — (2,2-2,3) 4S +TURN +4star | Cast DUST CLOAK; Healed 13 HP; +1 EXTRA TURN |
| 249 | 11 | `combat` | 300/300hp +52shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 8/10) | [1]*DUST OUTLAW 140/140hp (6/9) | `tmove 1 4` — (3,0-4,0) 3C +3cactus | Blocked 17 dmg |
| 250 | 11 | `combat` | 300/300hp +35shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 8/10) | [1]*DUST OUTLAW 140/140hp (6/9) | `move 0` — (1,2-1,3) 3T | Cast QUICK DRAW; Dealt 59 dmg; +1 EXTRA TURN |
| 251 | 11 | `combat` | 300/300hp +35shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 1/10) | [1]*DUST OUTLAW 81/140hp (6/9) | `move 0` — (0,2-0,3) 3G+3C +3gold FIRE:DUST_CLOAK | Cast DUST CLOAK; Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 252 | 11 | `combat` | 300/300hp +41shd 28atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 1/10) | [1]*DUST OUTLAW 81/140hp (0/9) | `tmove 1 1` — (0,3-1,3) 3X ~28dmg | Dealt 28 dmg |
| 253 | 11 | `combat` | 300/300hp +41shd 28atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 1/10) | [1]*DUST OUTLAW 53/140hp (4/9) | `tmove 1 0` — (1,2-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 53 dmg; KO'd DUST OUTLAW; Cleared Lv 11 -> bounty_draft |
| 254 | 11 | `bounty_draft` | 300/300hp +41shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 1/10) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 12 (HP 300->300) |
| 255 | 12 | `combat` | 300/300hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `move 11` — (6,3-6,4) 3G+3S +3gold +3star | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 72 dmg |
| 256 | 12 | `combat` | 228/300hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 1/10) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (3/8) | `move 8` — (4,3-5,3) 3D+3S +3star | Took 20 dmg |
| 257 | 12 | `combat` | 208/300hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 4/10) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (3/8) | `move 2` — (0,6-0,7) 3T+3C +3cactus | Took 49 dmg |
| 258 | 12 | `combat` | 159/300hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 4/10) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (3/8) | `move 8` — (5,3-6,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 52 HP; Enemy cast DYNAMITE KID: TNT TOSS; Blocked 25 dmg |
| 259 | 12 | `combat` | 211/300hp +1shd 32atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 4/10) | [0]*CANYON BRUTE 237/237hp (3/10) · [1]DYNAMITE KID 165/165hp (3/8) | `move 1` — (1,2-1,3) 4T +TURN | Cast SNAP SHOT; Dealt 77 dmg; +1 EXTRA TURN |
| 260 | 12 | `combat` | 211/300hp +1shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 7/10) | [0]*CANYON BRUTE 160/237hp (3/10) · [1]DYNAMITE KID 165/165hp (3/8) | `move 1` — (0,4-1,4) 3C +3cactus | Dealt 38 dmg; Took 19 dmg (1 blocked) |
| 261 | 12 | `combat` | 192/300hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 7/10) | [0]*CANYON BRUTE 122/237hp (6/10) · [1]DYNAMITE KID 165/165hp (3/8) | `move 0` — (0,2-1,2) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 67 dmg; +1 EXTRA TURN |
| 262 | 12 | `combat` | 192/300hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 55/237hp (6/10) · [1]DYNAMITE KID 165/165hp (3/8) | `move 1` — (1,1-2,1) 3D+3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Dealt 55 dmg; Healed 52 HP; KO'd CANYON BRUTE; +1 EXTRA TURN |
| 263 | 12 | `combat` | 244/300hp +26shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [1]*DYNAMITE KID 165/165hp (3/8) | `move 6` — (4,1-5,1) 3X ~32dmg | Dealt 32 dmg; Blocked 19 dmg |
| 264 | 12 | `combat` | 244/300hp +7shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [1]*DYNAMITE KID 133/165hp (3/8) | `move 7` — (3,5-4,5) 3G+3C +3gold +3cactus | Took 12 dmg (7 blocked) |
| 265 | 12 | `combat` | 232/300hp 32atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 0/10) | [1]*DYNAMITE KID 133/165hp (6/8) | `move 1` — (0,3-1,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 52 HP; Blocked 19 dmg |
| 266 | 12 | `combat` | 284/300hp +7shd 32atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [1]*DYNAMITE KID 133/165hp (6/8) | `tmove 1 0` — (0,1-1,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 77 dmg; Enemy cast DYNAMITE KID: TNT TOSS; Took 18 dmg (7 blocked) |
| 267 | 12 | `combat` | 266/300hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [1]*DYNAMITE KID 56/165hp (0/8) | `tmove 1 2` — (3,2-4,2) 3S +3star | (3,2-4,2) 3S +3star |
| 268 | 12 | `combat` | 266/300hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [1]*DYNAMITE KID 56/165hp (3/8) | `move 11` — (5,6-6,6) 4G +TURN +4gold | +1 EXTRA TURN |
| 269 | 12 | `combat` | 266/300hp 32atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [1]*DYNAMITE KID 56/165hp (3/8) | `tmove 1 0` — (0,1-1,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; KO'd DYNAMITE KID; Cleared Lv 12 -> bounty_draft |
| 270 | 12 | `bounty_draft` | 266/300hp 32atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 13 (HP 266->330) |
| 271 | 13 | `combat` | 330/330hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 2` — (4,3-4,4) 3T | Took 90 dmg |
| 272 | 13 | `combat` | 240/330hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (7/8) · [2]DUST OUTLAW 151/151hp (4/9) | `move 4` — (3,2-3,3) 3S +3star | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 273 | 13 | `combat` | 222/330hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (4/9) | `tmove 0 2` — (1,5-1,6) 3X ~32dmg | Dealt 32 dmg |
| 274 | 13 | `combat` | 222/330hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 171/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (7/9) | `move 14` — (5,6-6,6) 4G +TURN +4gold | +1 EXTRA TURN |
| 275 | 13 | `combat` | 222/330hp 32atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 171/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (7/9) | `tmove 0 3` — (1,6-2,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 77 dmg; Took 19 dmg |
| 276 | 13 | `combat` | 203/330hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 94/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (7/9) | `tmove 0 1` — (0,5-1,5) 3X ~32dmg | Dealt 32 dmg |
| 277 | 13 | `combat` | 203/330hp 32atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 62/203hp (0/9,3/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (7/9) | `move 2` — (2,2-2,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 57 HP; Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 278 | 13 | `combat` | 260/330hp +6shd 32atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 62/203hp (0/9,6/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 1` — (3,4-3,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 62 dmg; KO'd BOUNTY HUNTER |
| 279 | 13 | `combat` | 260/330hp +6shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [1]*RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 1` — (3,3-4,3) 3S +3star | Dealt 38 dmg; Took 12 dmg (6 blocked) |
| 280 | 13 | `combat` | 248/330hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 6/10) | [1]*RATTLER BANDIT 126/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 2` — (1,2-1,3) 4T +TURN | +1 EXTRA TURN |
| 281 | 13 | `combat` | 248/330hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 6/10) | [1]*RATTLER BANDIT 126/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 4` — (3,3-3,4) 3X ~32dmg | Dealt 32 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER, RATTLER BANDIT: VENOM SHOT; Took 107 dmg |
| 282 | 13 | `combat` | 141/330hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 6/10) | [1]*RATTLER BANDIT 94/164hp (3/8) · [2]DUST OUTLAW 151/151hp (5/9) | `move 1` — (0,6-1,6) 3S +3star | (0,6-1,6) 3S +3star |
| 283 | 13 | `combat` | 141/330hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 9/10) | [1]*RATTLER BANDIT 94/164hp (3/8) · [2]DUST OUTLAW 151/151hp (8/9) | `tmove 1 2` — (4,0-4,1) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 67 dmg; +1 EXTRA TURN |
| 284 | 13 | `combat` | 141/330hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 2/10) | [1]*RATTLER BANDIT 27/164hp (3/8) · [2]DUST OUTLAW 151/151hp (8/9) | `tmove 1 0` — (3,3-4,3) 3G+3T +3gold | (3,3-4,3) 3G+3T +3gold |
| 285 | 13 | `combat` | 141/330hp 32atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 2/10) | [1]*RATTLER BANDIT 27/164hp (6/8) · [2]DUST OUTLAW 151/151hp (8/9) | `tmove 1 1` — (2,2-3,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 27 dmg; KO'd RATTLER BANDIT; Took 18 dmg |
| 286 | 13 | `combat` | 123/330hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 2/10) | [2]*DUST OUTLAW 151/151hp (8/9) | `move 2` — (2,1-3,1) 3S +3star | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 287 | 13 | `combat` | 103/330hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 5/10) | [2]*DUST OUTLAW 151/151hp (0/9) | `move 0` — (0,2-0,3) 3C +3cactus | (0,2-0,3) 3C +3cactus |
| 288 | 13 | `combat` | 103/330hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 5/10) | [2]*DUST OUTLAW 151/151hp (3/9) | `move 0` — (1,6-1,7) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 57 HP; Blocked 18 dmg |
| 289 | 13 | `combat` | 160/330hp +8shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 5/10) | [2]*DUST OUTLAW 151/151hp (3/9) | `move 2` — (2,5-3,5) 3T | +1 EXTRA TURN |
| 290 | 13 | `combat` | 160/330hp +8shd 32atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 5/10) | [2]*DUST OUTLAW 151/151hp (3/9) | `move 1` — (0,6-1,6) 4S +TURN +4star | +1 EXTRA TURN |
| 291 | 13 | `combat` | 160/330hp +8shd 32atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 9/10) | [2]*DUST OUTLAW 151/151hp (3/9) | `move 3` — (2,5-2,6) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 77 dmg; +1 EXTRA TURN |
| 292 | 13 | `combat` | 160/330hp +8shd 32atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 9/10) | [2]*DUST OUTLAW 74/151hp (3/9) | `move 0` — (2,0-2,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 74 dmg; KO'd DUST OUTLAW; Cleared Lv 13 -> bounty_draft |
| 293 | 13 | `bounty_draft` | 160/330hp +8shd 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 9/10) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 14 (HP 160->226) |
| 294 | 14 | `combat` | 226/330hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 3` — (3,2-3,3) 4S +TURN +4star | +1 EXTRA TURN |
| 295 | 14 | `combat` | 226/330hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 4/10) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 2 5` — [target 2] (4,4-4,5) 3X ~36dmg | Targeted [2] DYNAMITE KID; Dealt 36 dmg; Took 22 dmg |
| 296 | 14 | `combat` | 204/330hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 4/10) | [0]CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]*DYNAMITE KID 141/177hp (0/8) | `tmove 2 1` — (3,4-4,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 86 dmg |
| 297 | 14 | `combat` | 204/330hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 4/10) | [0]CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (3/9,7/9) · [2]*DYNAMITE KID 55/177hp (0/8) | `tmove 2 0` — (0,5-1,5) 3C +3cactus | (0,5-1,5) 3C +3cactus |
| 298 | 14 | `combat` | 204/330hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 4/10) | [0]CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (3/9,7/9) · [2]*DYNAMITE KID 55/177hp (3/8) | `move 2` — (3,2-3,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 57 HP; Enemy cast BOUNTY HUNTER: TONIC SWIG; Blocked 22 dmg |
| 299 | 14 | `combat` | 261/330hp +4shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 4/10) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (6/9,0/9) · [2]*DYNAMITE KID 55/177hp (6/8) | `tmove 2 0` — (2,5-3,5) 3S+3C +3cactus +3star | Enemy cast CANYON BRUTE: HEAVY BLAST, BOUNTY HUNTER: SNIPE, DYNAMITE KID: TNT TOSS; Took 101 dmg (4 blocked) |
| 300 | 14 | `combat` | 160/330hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 5/10) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,6/9) · [2]*DYNAMITE KID 55/177hp (0/8) | `tmove 2 3` — (3,4-3,5) 3X ~36dmg | Dealt 36 dmg |
| 301 | 14 | `combat` | 160/330hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 5/10) | [0]CANYON BRUTE 255/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (0/9,6/9) · [2]*DYNAMITE KID 19/177hp (0/8) | `tmove 2 0` — (0,6-0,7) 3X ~36dmg | Dealt 19 dmg; KO'd DYNAMITE KID; Enemy cast BOUNTY HUNTER: TONIC SWIG; Took 26 dmg |
| 302 | 14 | `combat` | 134/330hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 5/10) | [0]*CANYON BRUTE 255/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) | `move 2` — (1,2-2,2) 4D +TURN | +1 EXTRA TURN |
| 303 | 14 | `combat` | 134/330hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 5/10) | [0]*CANYON BRUTE 255/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) | `tmove 0 1` — (2,5-2,6) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 57 HP |
| 304 | 14 | `combat` | 191/330hp +26shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 5/10) | [0]*CANYON BRUTE 255/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (3/9,0/9) | `tmove 0 0` — (1,5-1,6) 3T | (1,5-1,6) 3T |
| 305 | 14 | `combat` | 191/330hp +26shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 5/10) | [0]*CANYON BRUTE 255/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (3/9,0/9) | `move 1` — (4,0-4,1) 3G +3gold | (4,0-4,1) 3G +3gold |
| 306 | 14 | `combat` | 191/330hp +26shd 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 5/10) | [0]*CANYON BRUTE 255/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) | `move 4` — (3,6-4,6) 3D | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 2 dmg (26 blocked) |
| 307 | 14 | `combat` | 189/330hp 36atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (6/9,6/9) | `move 2` — (3,5-4,5) 3C +3cactus | +1 EXTRA TURN |
| 308 | 14 | `combat` | 189/330hp 36atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (6/9,6/9) | `move 3` — (5,3-5,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 57 HP; Enemy cast BOUNTY HUNTER: SNIPE; Took 22 dmg (26 blocked) |
| 309 | 14 | `combat` | 224/330hp 36atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,6/9) | `tmove 0 1` — (2,0-2,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 86 dmg; Enemy cast BOUNTY HUNTER: TONIC SWIG |
| 310 | 14 | `combat` | 224/330hp 36atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 169/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) | `move 0` — (0,5-1,5) 3T | (0,5-1,5) 3T |
| 311 | 14 | `combat` | 224/330hp 36atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 169/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) | `move 3` — (6,1-6,2) 3S +3star | Took 22 dmg |
| 312 | 14 | `combat` | 202/330hp 36atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 169/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (4/9,4/9) | `move 7` — (5,3-5,4) 3G+3C +3gold +3cactus | (5,3-5,4) 3G+3C +3gold +3cactus |
| 313 | 14 | `combat` | 202/330hp 36atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 169/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (7/9,4/9) | `tmove 0 0` — (2,3-2,4) 4C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; Dealt 43 dmg; Healed 57 HP; +1 EXTRA TURN |
| 314 | 14 | `combat` | 259/330hp +26shd 36atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 126/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (7/9,4/9) | `tmove 0 5` — (2,4-3,4) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 86 dmg; +1 EXTRA TURN |
| 315 | 14 | `combat` | 259/330hp +26shd 36atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 40/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (7/9,4/9) | `tmove 0 5` — (4,4-5,4) 4D +TURN | +1 EXTRA TURN |
| 316 | 14 | `combat` | 259/330hp +26shd 36atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 40/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (7/9,4/9) | `tmove 0 7` — (4,5-5,5) 3G +3gold | Dealt 40 dmg; KO'd CANYON BRUTE; Enemy cast BOUNTY HUNTER: SNIPE; Blocked 26 dmg |
| 317 | 14 | `combat` | 259/330hp 36atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 6/10) | [1]*BOUNTY HUNTER 210/210hp (0/9,4/9) | `tmove 1 5` — (3,2-4,2) 3S +3star | Took 22 dmg |
| 318 | 14 | `combat` | 237/330hp 36atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 9/10) | [1]*BOUNTY HUNTER 210/210hp (0/9,4/9) | `tmove 1 0` — (0,1-1,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 86 dmg |
| 319 | 14 | `combat` | 237/330hp 36atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 9/10) | [1]*BOUNTY HUNTER 124/210hp (0/9,7/9) | `tmove 1 0` — (2,0-2,1) 3T | (2,0-2,1) 3T |
| 320 | 14 | `combat` | 237/330hp 36atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 9/10) | [1]*BOUNTY HUNTER 124/210hp (0/9,7/9) | `tmove 1 4` — (5,1-6,1) 3X ~36dmg | Dealt 36 dmg; +1 EXTRA TURN |
| 321 | 14 | `combat` | 237/330hp 36atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 9/10) | [1]*BOUNTY HUNTER 88/210hp (0/9,7/9) | `tmove 1 5` — (5,1-5,2) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 76 dmg; +1 EXTRA TURN |
| 322 | 14 | `combat` | 237/330hp 36atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 2/10) | [1]*BOUNTY HUNTER 12/210hp (0/9,7/9) | `move 2` — (1,1-1,2) 4X ~52dmg +TURN | Dealt 12 dmg; KO'd BOUNTY HUNTER; Cleared Lv 14 -> bounty_draft |
| 323 | 14 | `bounty_draft` | 237/330hp 36atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 2/10) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 15 (HP 237->360) |
| 324 | 15 | `combat` | 360/360hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 12` — [target 1] (3,6-4,6) 5X ~68dmg +TURN | Targeted [1] DYNAMITE KID; Dealt 68 dmg; +1 EXTRA TURN |
| 325 | 15 | `combat` | 360/360hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]*DYNAMITE KID 115/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 4` — (2,3-2,4) 5G+3S +TURN FIRE:SNAP_SHOT +3star | Cast SNAP SHOT; Dealt 86 dmg; +1 EXTRA TURN |
| 326 | 15 | `combat` | 360/360hp 36atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]*DYNAMITE KID 29/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 7` — (3,5-4,5) 3X ~36dmg+3C +3cactus | Dealt 29 dmg; KO'd DYNAMITE KID; Took 24 dmg |
| 327 | 15 | `combat` | 336/360hp 36atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 6/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 0` — (0,1-0,2) 3C FIRE:DUST_CLOAK | Cast SNAP SHOT, DUST CLOAK; Dealt 86 dmg; Healed 24 HP; +1 EXTRA TURN |
| 328 | 15 | `combat` | 360/360hp +26shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 6/10) | [0]*EL DIABLO - BANDIT BOSS 420/506hp (0/9,0/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 6` — (2,4-3,4) 4S +TURN FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 76 dmg; +1 EXTRA TURN |
| 329 | 15 | `combat` | 360/360hp +26shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 344/506hp (0/9,0/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 5` — (4,0-4,1) 3C +3cactus | (4,0-4,1) 3C +3cactus |
| 330 | 15 | `combat` | 360/360hp +26shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 344/506hp (3/9,0/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 7` — (5,4-5,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Blocked 24 dmg |
| 331 | 15 | `combat` | 360/360hp +28shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 344/506hp (7/9,3/10) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 0 8` — (4,3-4,4) 3X ~36dmg | Dealt 36 dmg; Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY; Took 6 dmg (28 blocked) |
| 332 | 15 | `combat` | 354/360hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 308/506hp (0/9,6/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `move 5` — (2,6-3,6) 3T | Took 24 dmg |
| 333 | 15 | `combat` | 330/360hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [0]*EL DIABLO - BANDIT BOSS 308/506hp (4/9,6/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `move 2` — (2,5-2,6) 4G +TURN +4gold | +1 EXTRA TURN |
| 334 | 15 | `combat` | 330/360hp 36atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [0]*EL DIABLO - BANDIT BOSS 308/506hp (4/9,6/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 0 0` — (2,4-3,4) 3C +3cactus | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 66 dmg |
| 335 | 15 | `combat` | 264/360hp 36atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 6/10) | [0]*EL DIABLO - BANDIT BOSS 308/506hp (7/9,9/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 2` — (3,6-3,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 86 dmg; Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY; Took 34 dmg |
| 336 | 15 | `combat` | 230/360hp 36atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 6/10) | [0]*EL DIABLO - BANDIT BOSS 222/506hp (0/9,9/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 2` — (2,4-3,4) 4T +TURN | +1 EXTRA TURN |
| 337 | 15 | `combat` | 230/360hp 36atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 6/10) | [0]*EL DIABLO - BANDIT BOSS 222/506hp (0/9,9/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 2` — (0,5-1,5) 4C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 63 HP; +1 EXTRA TURN |
| 338 | 15 | `combat` | 293/360hp +26shd 36atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 6/10) | [0]*EL DIABLO - BANDIT BOSS 222/506hp (0/9,9/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 3` — (2,4-3,4) 3S +3star | Enemy cast EL DIABLO - BANDIT BOSS: DIABLO CURSE; Blocked 22 dmg; Enemy healed 32 HP |
| 339 | 15 | `combat` | 293/360hp +4shd 36atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 9/10) | [0]*EL DIABLO - BANDIT BOSS 254/506hp (0/9,0/10) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 0 2` — (2,2-3,2) 3X ~36dmg | Dealt 36 dmg; Took 20 dmg (4 blocked) |
| 340 | 15 | `combat` | 273/360hp 36atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 9/10) | [0]*EL DIABLO - BANDIT BOSS 218/506hp (4/9,0/10) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 0 1` — (2,5-2,6) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 76 dmg; +1 EXTRA TURN |
| 341 | 15 | `combat` | 273/360hp 36atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 2/10) | [0]*EL DIABLO - BANDIT BOSS 142/506hp (4/9,0/10) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 0 4` — (3,3-3,4) 3X ~36dmg | Dealt 36 dmg |
| 342 | 15 | `combat` | 273/360hp 36atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 2/10) | [0]*EL DIABLO - BANDIT BOSS 106/506hp (4/9,3/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `move 8` — (3,5-4,5) 3C +3cactus | (3,5-4,5) 3C +3cactus |
| 343 | 15 | `combat` | 273/360hp 36atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 2/10) | [0]*EL DIABLO - BANDIT BOSS 106/506hp (7/9,3/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 0 2` — (3,0-3,1) 3S +3star | Took 24 dmg |
| 344 | 15 | `combat` | 249/360hp 36atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 5/10) | [0]*EL DIABLO - BANDIT BOSS 106/506hp (7/9,3/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 0 2` — (3,1-4,1) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 63 HP; Blocked 24 dmg |
| 345 | 15 | `combat` | 312/360hp +2shd 36atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 5/10) | [0]*EL DIABLO - BANDIT BOSS 106/506hp (7/9,3/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `move 1` — (2,2-2,3) 5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 86 dmg; +1 EXTRA TURN |
| 346 | 15 | `combat` | 312/360hp +2shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 5/10) | [0]*EL DIABLO - BANDIT BOSS 20/506hp (7/9,3/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 0 5` — (4,4-5,4) 4D +TURN | +1 EXTRA TURN |
| 347 | 15 | `combat` | 312/360hp +2shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 5/10) | [0]*EL DIABLO - BANDIT BOSS 20/506hp (7/9,3/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 0 2` — (3,2-3,3) 3C +3cactus | Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY; Took 32 dmg (2 blocked) |
| 348 | 15 | `combat` | 280/360hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 5/10) | [0]*EL DIABLO - BANDIT BOSS 20/506hp (0/9,3/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 0 0` — (0,5-1,5) 3S +3star | (0,5-1,5) 3S +3star |
| 349 | 15 | `combat` | 280/360hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 8/10) | [0]*EL DIABLO - BANDIT BOSS 20/506hp (0/9,3/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 0 2` — (3,7-4,7) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 20 dmg; KO'd EL DIABLO - BANDIT BOSS; +1 EXTRA TURN |
| 350 | 15 | `combat` | 280/360hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 1/10) | [2]*RATTLER BANDIT 176/176hp (6/8) | `move 2` — (4,3-5,3) 3T | Took 18 dmg |
| 351 | 15 | `combat` | 262/360hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 1/10) | [2]*RATTLER BANDIT 176/176hp (6/8) | `move 9` — (3,4-4,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 63 HP; Blocked 18 dmg |
| 352 | 15 | `combat` | 325/360hp +8shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 1/10) | [2]*RATTLER BANDIT 176/176hp (6/8) | `move 1` — (4,2-4,3) 3C +3cactus | Took 10 dmg (8 blocked) |
| 353 | 15 | `combat` | 315/360hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 1/10) | [2]*RATTLER BANDIT 176/176hp (6/8) | `move 9` — (5,4-6,4) 3T | (5,4-6,4) 3T |
| 354 | 15 | `combat` | 315/360hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 1/10) | [2]*RATTLER BANDIT 176/176hp (6/8) | `move 5` — (6,5-6,6) 3X ~36dmg | Dealt 36 dmg |
| 355 | 15 | `combat` | 315/360hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 7/10) | [2]*RATTLER BANDIT 140/176hp (6/8) | `move 1` — (1,2-2,2) 4D +TURN | +1 EXTRA TURN |
| 356 | 15 | `combat` | 315/360hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 7/10) | [2]*RATTLER BANDIT 140/176hp (6/8) | `move 3` — (1,4-2,4) 4X ~52dmg +TURN | Dealt 52 dmg; +1 EXTRA TURN |
| 357 | 15 | `combat` | 315/360hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 7/10) | [2]*RATTLER BANDIT 88/176hp (6/8) | `tmove 2 3` — (2,7-3,7) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK, QUICK DRAW; Dealt 76 dmg; Healed 45 HP; +1 EXTRA TURN |
| 358 | 15 | `combat` | 360/360hp +26shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 0/10) | [2]*RATTLER BANDIT 12/176hp (6/8) | `move 5` — (6,1-6,2) 3S +3star | Enemy cast RATTLER BANDIT: VENOM SHOT; Blocked 18 dmg |
| 359 | 15 | `combat` | 360/360hp +8shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 3/10) | [2]*RATTLER BANDIT 12/176hp (0/8) | `tmove 2 6` — (5,5-6,5) 5T +TURN | +1 EXTRA TURN |
| 360 | 15 | `combat` | 360/360hp +8shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 6/10) | [2]*RATTLER BANDIT 12/176hp (0/8) | `tmove 2 8` — (4,6-4,7) 3T | Took 10 dmg (8 blocked) |
| 361 | 15 | `combat` | 350/360hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 6/10) | [2]*RATTLER BANDIT 12/176hp (0/8) | `tmove 2 5` — (1,3-1,4) 3G+3T +3gold | Dealt 12 dmg; KO'd RATTLER BANDIT; Cleared Lv 15 -> VICTORY! |

<details>
<summary>Board States & Raw JSON Replies by Turn (361 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":1} -> move 1 | tok=1036p(512c)+5o 446ms
  r0:DXGDCCTS r1:GDCTSDTT r2:DSCTSCDD r3:DSTCCSXC r4:GDDSXCTG r5:TDGDXGGC r6:GXDXDSDX
#002 Lv01 T02 [combat] reply={"m":15} -> move 15 | tok=980p(512c)+5o 412ms
  r0:SXGDCCTS r1:XGCTSDTT r2:XSCTSCDD r3:SSTCCSXC r4:GDDSXCTG r5:TDGDXGGC r6:GXDXDSDX
#003 Lv01 T03 [combat] reply={"m":8} -> move 8 | tok=876p(512c)+5o 638ms
  r0:SXDCTGGD r1:SDGGCTDS r2:XGCXDSTT r3:SSCSSXDC r4:GSTDTXCG r5:TDGDSGGC r6:GXDTCSDX
#004 Lv01 T04 [combat] reply={"m":6} -> move 6 | tok=847p(512c)+5o 995ms
  r0:SSGXTXDG r1:SXDCCGGD r2:XDGGDTDS r3:SGCXSSTT r4:GSCSTXDC r5:TSTDSXCC r6:GXGTCSDX
#005 Lv01 T05 [combat] reply={"m":2} -> move 2 | tok=878p(512c)+5o 454ms
  r0:SSGCSDGS r1:SXDXCSTG r2:XDGCTGCG r3:SGCGCXTS r4:GSCTDGCC r5:TSTDSXCC r6:GXGTCSDX
#006 Lv01 T06 [combat] reply={"m":2} -> move 2 | tok=864p(512c)+5o 478ms
  r0:SSGCSDGS r1:TXDTXSTG r2:GDGGTGCG r3:XGCGCXTS r4:GSCTDGCC r5:TSTDSXCC r6:GXGTCSDX
#007 Lv01 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=775p(384c)+9o 504ms
  r0:GSCGSDGS r1:SSGCXSTG r2:TXDTTGCG r3:XDCGCXTS r4:GSCTDGCC r5:TSTDSXCC r6:GXGTCSDX
#008 Lv01 T08 [combat] reply={"m":7} -> move 7 | tok=881p(384c)+5o 391ms
  r0:GSCDSDSD r1:SSGCXSTX r2:TXDCTGCD r3:XDCGCXTS r4:GSCCDGCC r5:TSDTSXCC r6:GXGGCSDX
#009 Lv01 T09 [combat] reply={"m":4} -> move 4 | tok=820p(384c)+5o 383ms
  r0:GGTTGDSD r1:SSDCSSTX r2:TSCTXGCD r3:XXGGTXTS r4:GSCGDGCC r5:TSDTSXCC r6:GXGGCSDX
#010 Lv01 T10 [combat] reply={"m":1} -> move 1 | tok=801p(384c)+5o 395ms
  r0:GTTCCSSD r1:SDDSGDTX r2:TCCTXGCD r3:XGGTTXTS r4:GSCCDGCC r5:TXDTSXCC r6:GXGTCSDX
#011 Lv01 T10 [bounty_draft] reply={"p":1} -> pick 1 | tok=697p(384c)+5o 509ms
#012 Lv02 T01 [combat] reply={"m":3} -> move 3 | tok=800p(512c)+5o 409ms
  r0:TXXGSXDD r1:CGGDTTDG r2:DCSXTXGT r3:XSTDSTXD r4:CGXXCDGG r5:SSTDXCTT r6:TTGSSDGC
#013 Lv02 T02 [combat] reply={"m":5} -> move 5 | tok=840p(512c)+5o 507ms
  r0:TSSDTCDD r1:CXTGDXDG r2:DGXCSTGT r3:XCGGTXXD r4:CGTGSDGG r5:SSTXCCTT r6:TTGSSDGC
#014 Lv02 T03 [combat] reply={"m":3} -> move 3 | tok=814p(512c)+5o 463ms
  r0:TSTXTCDD r1:TCCDDXDG r2:CSSGSTGT r3:DXTCTXXD r4:XGXGSDGG r5:CCTXCCTT r6:SSGSSDGC
#015 Lv02 T04 [combat] reply={"m":2} -> move 2 | tok=810p(384c)+5o 393ms
  r0:CSXCTCDD r1:TSTDDXDG r2:TCCGSTGT r3:CSSCTXXD r4:DGTGSDGG r5:CCTXCCTT r6:SSGSSDGC
#016 Lv02 T05 [combat] reply={"m":10} -> move 10 | tok=929p(384c)+5o 393ms
  r0:GGDTDCDD r1:DGTDGXDG r2:STGSDTGT r3:CTDTSXXD r4:TXTXTDGG r5:DGXCSCTT r6:CCGXCDGC
#017 Lv02 T06 [combat] reply={"m":1} -> move 1 | tok=889p(384c)+5o 416ms
  r0:SXDSSTDS r1:CDCDDCDG r2:GXDXGXGT r3:SDCXDTXD r4:CCSTGXGG r5:DTDCSCTT r6:CCGXCDGC
#018 Lv02 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=791p(384c)+9o 509ms
  r0:TCCDSTDS r1:SXTSSCDG r2:GXDXGXGT r3:SDCXDTXD r4:CCSTGXGG r5:DTDCSCTT r6:CCGXCDGC
#019 Lv02 T08 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=862p(384c)+9o 473ms
  r0:CXTDSXDS r1:TCCSSCDG r2:SXTXGDGT r3:GXDXDTTD r4:SDSTGCGG r5:DTDCSCTT r6:CCGXCDGC
#020 Lv02 T08 [bounty_draft] reply={"p":2} -> pick 2 | tok=703p(384c)+5o 406ms
#021 Lv03 T01 [combat] reply={"m":0} -> move 0 | tok=884p(512c)+5o 497ms
  r0:GSSGDXSS r1:XSCTXCTT r2:XGGTCXST r3:TDXXDSGG r4:TGGSGSXD r5:CSCSSXCD r6:TXDTDXCG
#022 Lv03 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=865p(384c)+9o 400ms
  r0:GSSGDSDG r1:XSCTCCSS r2:XGGTCCTT r3:TDXXDXST r4:TGGSGXSD r5:CSCSSTCD r6:TXDTDSCG
#023 Lv03 T03 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=900p(512c)+9o 509ms
  r0:GSCGXSTG r1:XSSGGDCS r2:XGCTTCDT r3:TDGTTDDT r4:TGGSCXTD r5:CSCSSTCD r6:TXDTDSCG
#024 Lv03 T04 [combat] reply={"m":0} -> move 0 | tok=836p(384c)+5o 486ms
  r0:GSCXDDCC r1:XSSXXSTG r2:XGCTGDSS r3:TDGSTCGG r4:TGGTTDCS r5:CSCXCXTD r6:TXDSDTTG
#025 Lv03 T05 [combat] reply={"m":2} -> move 2 | tok=854p(384c)+5o 394ms
  r0:GSCGGTGD r1:XSSXDDCC r2:XGCTGDTG r3:TDGSTCGG r4:TGGTTDCS r5:CSCXCXTD r6:TXDSDTTG
#026 Lv03 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=870p(384c)+9o 490ms
  r0:GSCGCTGD r1:XSSXSDCC r2:XGCGCDTG r3:TDGSXCGG r4:TGGTDDCS r5:CSCXCXTD r6:TXDSDTTG
#027 Lv03 T07 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=789p(384c)+9o 400ms
  r0:TSCGCTGD r1:TSDXSDCC r2:DCDGCDTG r3:GDCSXCGG r4:XGSTDDCS r5:XSCXCXTD r6:CXDSDTTG
#028 Lv03 T08 [combat] reply={"m":6} -> move 6 | tok=868p(384c)+5o 511ms
  r0:SCSGCTGD r1:DSCXSDCC r2:XSDGCDTG r3:GCDSXCGG r4:GDCTDDCS r5:DGCXCXTD r6:GCDSDTTG
#029 Lv03 T09 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=843p(384c)+9o 536ms
  r0:CCSGCTGD r1:SSCXSDCC r2:CSDGCDTG r3:GCDSXCGG r4:SDCTDDCS r5:DDCXCXTD r6:XCDSDTTG
#030 Lv03 T10 [combat] reply={"m":4} -> move 4 | tok=820p(384c)+5o 434ms
  r0:XTDDCTGD r1:TDXXSDCC r2:STTGCDTG r3:DDTXXCGG r4:SXCTDDCS r5:CDTXCXTD r6:XCDSDTTG
#031 Lv03 T11 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=902p(384c)+9o 426ms
  r0:XTXDCTGD r1:TDCXSDCC r2:STDGCDTG r3:DDTXXCGG r4:SXDCDDCS r5:CDXXCXTD r6:XCDSDTTG
#032 Lv03 T12 [combat] reply={"m":1} -> move 1 | tok=803p(384c)+5o 466ms
  r0:CTGGXTGD r1:DTGXCDCC r2:XSXDSDTG r3:SGCGCCGG r4:STTXDDCS r5:CTDCCXTD r6:XCDSDTTG
#033 Lv03 T13 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=851p(384c)+9o 434ms
  r0:TSXGXTGD r1:CTSXCDCC r2:GTTDSDTG r3:SGCGCCGG r4:DTTXDDCS r5:CTDCCXTD r6:XCDSDTTG
#034 Lv03 T14 [combat] reply={"m":4} -> move 4 | tok=816p(384c)+5o 461ms
  r0:TCDCCTGD r1:CTSGCDCC r2:GGTDSDTG r3:SSCGCCGG r4:DTTXDDCS r5:CGDCCXTD r6:XCDSDTTG
#035 Lv03 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=861p(384c)+9o 601ms
  r0:TCDCXSSX r1:CTSGCDGD r2:GGTDSCTG r3:SSCGCTGG r4:DTTXDCCS r5:CGDCCXTD r6:XCDSDTTG
#036 Lv03 T15 [bounty_draft] reply={"p":1} -> pick 1 | tok=698p(384c)+5o 491ms
#037 Lv04 T01 [combat] reply={"m":8} -> move 8 | tok=942p(384c)+5o 389ms
  r0:CGSCGGXS r1:SCCTTXTX r2:DGTXTGCC r3:XCSDXCCS r4:CDCCSDTS r5:GGXSSDSG r6:XGXDXCDG
#038 Lv04 T02 [combat] reply={"m":0} -> move 0 | tok=930p(384c)+5o 403ms
  r0:XXDSGGXS r1:CGSCTXTX r2:SCCTTGCC r3:DGTXXCCS r4:XDSDSDTS r5:GGXSSDSG r6:XGXDXCDG
#039 Lv04 T03 [combat] reply={"m":7} -> move 7 | tok=1060p(384c)+5o 408ms
  r0:XXDSGTXT r1:CGSCTTSC r2:SCCTTCTX r3:DGTXXTCT r4:XDSDSDTS r5:GGXSSDSC r6:XGXDXCDS
#040 Lv04 T04 [combat] reply={"m":0} -> move 0 | tok=935p(384c)+5o 374ms
  r0:XCXTTXXT r1:CXDDGXSC r2:SGSSTSCX r3:DGTXXTCT r4:XDSDSDTS r5:GGXSSDSC r6:XGXDXCDS
#041 Lv04 T05 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=994p(384c)+9o 422ms
  r0:DXDTTXST r1:CCDDGXSS r2:SGSSTSTX r3:DGTXXTXT r4:XDSDSDTS r5:GGXSSDSC r6:XGXDXCDS
#042 Lv04 T06 [combat] reply={"m":7} -> move 7 | tok=923p(384c)+5o 493ms
  r0:DXDCGTGT r1:CCDSDGXS r2:SGSDTXCX r3:DGTCGTCT r4:XDSTTSTS r5:GGXDSDDC r6:XGXDXCDS
#043 Lv04 T07 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=879p(384c)+9o 400ms
  r0:DXDTSCCT r1:CCDCGTGS r2:SGSSDGXX r3:DGTDTXCT r4:XDSCGSCS r5:GGXDSDDC r6:XGXDXCDS
#044 Lv04 T08 [combat] reply={"m":2} -> move 2 | tok=872p(384c)+5o 401ms
  r0:DXDGCDGS r1:CCDCSXDT r2:SGSSGCGS r3:DGTDDTGT r4:XDSCTGCS r5:GGXSGSCC r6:XGXDXCDS
#045 Lv04 T09 [combat] reply={"m":2} -> move 2 | tok=852p(384c)+5o 396ms
  r0:DSTTXDGS r1:CSDGCXDT r2:STDCGCGS r3:DXTDDTGT r4:XCSCTGCS r5:GDXSGSCC r6:XGXDXCDS
#046 Lv04 T10 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=845p(384c)+9o 396ms
  r0:DGTTXDSS r1:CXDGCXTT r2:TSDCGCCS r3:DXTDDTGT r4:XCSCTGDS r5:GDXSGSGC r6:XGXDXDGS
#047 Lv04 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=804p(384c)+9o 396ms
  r0:DGTTXDCS r1:CXDGCXDT r2:TSDCGCSS r3:DXTDDTXT r4:XCSCTDSS r5:GDXSGSTC r6:XGXDXDCS
#048 Lv04 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=788p(384c)+9o 488ms
  r0:DGTCGTCS r1:CXDTXDDT r2:TSDGCGSS r3:DXTDDTXT r4:XCSCTDSS r5:GDXSGSTC r6:XGXDXDCS
#049 Lv04 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=808p(384c)+9o 503ms
  r0:DGXTDXCS r1:CXTCXDDT r2:TSDTXGSS r3:DXTGCTXT r4:XCSCTDSS r5:GDXSGSTC r6:XGXDXDCS
#050 Lv04 T14 [combat] reply={"m":2} -> move 2 | tok=806p(384c)+5o 391ms
  r0:DGXSSDCS r1:CXCDXDDT r2:TSDTDGSS r3:DXTXCTXT r4:XCSCTDSS r5:GDXSGSTC r6:XGXDXDCS
#051 Lv04 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=745p(384c)+9o 469ms
  r0:DGXDCDTS r1:CXCSSDCT r2:TSDTXGSS r3:DXTXCTXT r4:XCSCTDSS r5:GDXSGSTC r6:XGXDXDCS
#052 Lv04 T16 [combat] reply={"m":1} -> move 1 | tok=846p(384c)+5o 416ms
  r0:DGDDTDSD r1:CXXDCSTC r2:TSCSCDTS r3:DTDTSDCT r4:XCSCCGSS r5:GDXSGDXC r6:XGXDXDCS
#053 Lv04 T17 [combat] reply={"m":2} -> move 2 | tok=893p(384c)+5o 426ms
  r0:DGSSTTSD r1:CXXDXSTC r2:TSCSSDTS r3:DTDTDDCT r4:XCSCSGSS r5:GDXSGDXC r6:XGXDXDCS
#054 Lv04 T17 [bounty_draft] reply={"p":2} -> pick 2 | tok=695p(384c)+5o 376ms
#055 Lv05 T01 [combat] reply={"m":1} -> move 1 | tok=867p(512c)+5o 405ms
  r0:GCDGDSSG r1:CCDXTSSC r2:XXSXDDTD r3:CGCTDTTX r4:XDSTXGSX r5:CDGCCSDT r6:CTCXSTSD
#056 Lv05 T02 [combat] reply={"m":10} -> move 10 | tok=926p(384c)+5o 400ms
  r0:CTDGDSSG r1:DGSXTSSC r2:GCDSDDTD r3:CGDTDTTX r4:XDSTXGSX r5:CDGCCSDT r6:CTCXSTSD
#057 Lv05 T03 [combat] reply={"m":8} -> move 8 | tok=964p(384c)+5o 494ms
  r0:CTGGTDGT r1:DGGXDSDX r2:GCCSTSGT r3:CGDTDTSG r4:XSSTXGSC r5:CDGCCDTT r6:CTCXSTTD
#058 Lv05 T04 [combat] reply={"m":3} -> move 3 | tok=958p(384c)+5o 483ms
  r0:CXCXTTCT r1:DTGTTCTT r2:GCCXDDXX r3:CGDSDSGT r4:XSSTXGDC r5:CDGCCDTT r6:CTCXSTTD
#059 Lv05 T05 [combat] reply={"m":3} -> move 3 | tok=850p(384c)+5o 420ms
  r0:CXCXTXCX r1:DTGTTCCT r2:GCCXDDXX r3:CGDSDSGT r4:XSSTXGDC r5:CDGCCDTT r6:CTCXSTTD
#060 Lv05 T06 [combat] reply={"m":1} -> move 1 | tok=838p(384c)+5o 505ms
  r0:TSTGSGXS r1:CSCGTDCX r2:DXCTDCCT r3:GTGXDDXX r4:XGDTXSGT r5:CDGCCGDC r6:CTCXSDTD
#061 Lv05 T07 [combat] reply={"m":0} -> move 0 | tok=858p(384c)+5o 372ms
  r0:TTSGGTXS r1:CSGXDSCX r2:DSGGSTCT r3:GXCTTGXX r4:XTSXDSGT r5:CDCGTGDC r6:CDDGSDTD
#062 Lv05 T08 [combat] reply={"m":4} -> move 4 | tok=856p(384c)+5o 408ms
  r0:CXGGSCXS r1:CCDTGTCX r2:DDGXDSCT r3:GXCGSGXX r4:XTSXDSGT r5:CDCGTGDC r6:CDDGSDTD
#063 Lv05 T09 [combat] reply={"m":0} -> move 0 | tok=838p(384c)+5o 528ms
  r0:CXDGXCCT r1:CCDTSGXS r2:DDGXDTCX r3:GXCGGCCT r4:XTSXDTGT r5:CDCGTGDC r6:CDDGSDTD
#064 Lv05 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=801p(384c)+9o 466ms
  r0:DGTTCCGT r1:DXTGXGXS r2:TCDTSTSS r3:GXCXDCCT r4:XTSXDTGT r5:CDCGTGDC r6:CDDGSDTD
#065 Lv05 T11 [combat] reply={"m":5} -> move 5 | tok=849p(384c)+5o 477ms
  r0:DGTTCTTX r1:DXGCXCGT r2:TCDGSGXS r3:GXCXDTSS r4:XTSXDCCT r5:CDCGTTGT r6:CDDGSGTC
#066 Lv05 T12 [combat] reply={"m":2} -> move 2 | tok=841p(384c)+5o 426ms
  r0:DGTTCSXD r1:DXGCCTTX r2:TCDGXCGT r3:GXCXSGXS r4:XTSXDTSS r5:CDCGDCCT r6:CDDGSGGC
#067 Lv05 T13 [combat] reply={"m":5} -> move 5 | tok=902p(384c)+5o 483ms
  r0:DGTDCSCS r1:DXGXCSXD r2:TCDCGCGX r3:GXCTSGXS r4:XTSCDTSS r5:CDCGDCCT r6:CDDGSGGC
#068 Lv05 T14 [combat] reply={"m":5} -> move 5 | tok=875p(384c)+5o 409ms
  r0:DGTDCSXS r1:DXGXGSTD r2:TCDCGGXG r3:GXCTSGCS r4:XTSCDTSS r5:CDCGDCCT r6:CDDGSGGC
#069 Lv05 T15 [combat] reply={"m":6} -> move 6 | tok=939p(384c)+5o 477ms
  r0:DSCGCSXS r1:DGCDGSTD r2:TCDCGGXG r3:GXTTSGCS r4:XTGSDTSS r5:CDDGDCCT r6:CDDGSGGC
#070 Lv05 T16 [combat] reply={"m":5} -> move 5 | tok=932p(384c)+5o 482ms
  r0:DGDTCSXS r1:DSTGGSTD r2:TGCDGGXG r3:GCDCSGCS r4:XXGSDTSS r5:CDDGDCCT r6:CDDGSGGC
#071 Lv05 T17 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=809p(384c)+9o 422ms
  r0:DGCSTDXS r1:DSSTCCTD r2:TGDDGTXG r3:GCDCSGCS r4:XXTSDTSS r5:CDCGDCCT r6:CDGGSGGC
#072 Lv05 T18 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=834p(384c)+9o 482ms
  r0:DSTXSDXS r1:DGTSDCTD r2:TGCTCTXG r3:GCDDGGCS r4:XXDCSTSS r5:CDTSDCCT r6:CDCGDSGC
#073 Lv05 T19 [combat] reply={"m":5} -> move 5 | tok=886p(384c)+5o 426ms
  r0:XSTGXDXS r1:DTXTSCTD r2:DSCXDTXG r3:TGGSGGCS r4:XXSDSTSS r5:CDTSDCCT r6:CDCGDSGC
#074 Lv05 T20 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=870p(384c)+9o 515ms
  r0:XCGGTDXS r1:DSSTCCTD r2:DTTCGTXG r3:TSCCTGCS r4:XXSTSTSS r5:CDTXDCCT r6:CDCGGSGC
#075 Lv05 T21 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=815p(384c)+9o 467ms
  r0:DGGDCDSS r1:CCDSTXXS r2:DSGXSCTG r3:TSSGTDXS r4:XXCCGTSS r5:CDSCSGCT r6:CDCXDCSC
#076 Lv05 T22 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=839p(384c)+9o 389ms
  r0:DGTDCDSG r1:CCDSTXXT r2:DSSXSCTD r3:TSGGTDXS r4:XXDCGTSG r5:CDGSSGCT r6:CDSXDCSC
#077 Lv05 T23 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=873p(384c)+9o 517ms
  r0:DXDTDDSG r1:CGTDCXXT r2:DCDXTCTD r3:TSGGTDXS r4:XXDCGTSG r5:CDGSSGCT r6:CDSXDCSC
#078 Lv05 T24 [combat] reply={"m":0} -> move 0 | tok=854p(384c)+5o 477ms
  r0:DXTGDGSG r1:CGTTCXXT r2:DCDXTCTD r3:TSGGTDXS r4:XXDCGTSG r5:CDGSSGCT r6:CDSXDCSC
#079 Lv05 T25 [combat] reply={"m":1} -> move 1 | tok=844p(384c)+5o 385ms
  r0:DXGSGSGG r1:CGTCGSST r2:DCTCSXTD r3:TSDGTGDS r4:XXGGDTSG r5:CDDCGGCT r6:CDGXDCSC
#080 Lv05 T26 [combat] reply={"m":3} -> move 3 | tok=809p(384c)+5o 453ms
  r0:DXGTXSXG r1:CGTSGSGT r2:DCTDGXTD r3:TSDSTGDS r4:XXGCDTSG r5:CDDCCGCT r6:CDGXDCSC
#081 Lv05 T27 [combat] reply={"m":0} -> move 0 | tok=804p(384c)+5o 453ms
  r0:DXGXXGXG r1:CGTTXSXT r2:DCTSGSGD r3:TSDDGXTS r4:XXGSTGDG r5:CDDCDTST r6:CDGXDGSC
#082 Lv05 T28 [combat] reply={"m":6} -> move 6 | tok=853p(384c)+5o 411ms
  r0:DGCGXGXG r1:CGCDDGXT r2:DCTXDSGD r3:TSDDCXTS r4:XXGSXTDG r5:CDDCDTST r6:CDGXDGSC
#083 Lv05 T29 [combat] reply={"m":0} -> move 0 | tok=902p(384c)+5o 541ms
  r0:DGCGGSCG r1:CGCDDTXT r2:DCTXDDGD r3:TSDDCSXS r4:XXGSXTDG r5:CDDCDSST r6:CDGXDGSC
#084 Lv05 T29 [power_draft] reply={"p":2} -> pick 2 | tok=731p(384c)+5o 427ms
#085 Lv06 T01 [combat] reply={"m":0} -> move 0 | tok=886p(384c)+5o 404ms
  r0:TDSCDSGG r1:GXXCGCCT r2:DSTSSGCS r3:SSCSDDTX r4:TGXDDSGX r5:DCCDXXGS r6:GXXTSXTC
#086 Lv06 T02 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=866p(384c)+9o 408ms
  r0:TCCSXGGX r1:GDSXDSGT r2:DSTGSGCS r3:SSCCSDTX r4:TGXGDSGX r5:DCCSXXGS r6:GXXTSXTC
#087 Lv06 T03 [combat] reply={"m":2} -> move 2 | tok=893p(384c)+5o 503ms
  r0:TCCXTDGX r1:GDSSDSST r2:DSTGSTCS r3:SSCCSDTX r4:TGXGDSGX r5:DCCSXXGS r6:GXXTSXTC
#088 Lv06 T04 [combat] reply={"m":1} -> move 1 | tok=813p(384c)+5o 390ms
  r0:TCCXTCSX r1:GDSDSDGT r2:DSTGXTCS r3:SSCCTDTX r4:TGXGDSGX r5:DCCSXXGS r6:GXXTSXTC
#089 Lv06 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=865p(384c)+9o 420ms
  r0:TCCXSTXX r1:GDSDTTST r2:DSTGSCGS r3:SSCCXDCX r4:TGXGSCGX r5:DCCSXXGS r6:GXXTSXTC
#090 Lv06 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=843p(384c)+9o 475ms
  r0:TSDGSDSD r1:GCCXTCST r2:DTDDSXGS r3:SXTGXTDX r4:TGXGSTGX r5:DCCSXXGS r6:GXXTSXTC
#091 Lv06 T07 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=840p(384c)+9o 396ms
  r0:TSDGSDSS r1:GCCXTCDC r2:DTDDSXGS r3:SXTGXTDD r4:TGXGSTGT r5:DCCSXXGS r6:GXXTSXTC
#092 Lv06 T08 [combat] reply={"m":9} -> move 9 | tok=1008p(384c)+5o 489ms
  r0:TCGSGXSS r1:GSGDSTDC r2:DCDCGDGS r3:STCDXCDD r4:TXTTSTGT r5:DGXCTTGS r6:GCCTSXTC
#093 Lv06 T09 [combat] reply={"m":0} -> move 0 | tok=949p(384c)+5o 514ms
  r0:TCDTXDSG r1:GSGSGGSS r2:DCGDSXTC r3:STDCGTCS r4:TXCDXCTT r5:DGXCSTDS r6:GCCTSXTC
#094 Lv06 T10 [combat] reply={"m":8} -> move 8 | tok=959p(384c)+5o 402ms
  r0:TCDSGTSG r1:GSSXXDSS r2:DCGGSXTC r3:STCDGTCS r4:TXCTXCTT r5:DGXCSTDS r6:GCCTSXTC
#095 Lv06 T11 [combat] reply={"m":0} -> move 0 | tok=888p(384c)+5o 482ms
  r0:TCGSGTSG r1:GSGXXDSS r2:DCCGSXTC r3:STXDGTCS r4:TXDTXCTT r5:DGSXSTDS r6:GCGTSXTC
#096 Lv06 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=870p(384c)+9o 393ms
  r0:TCGXSDCG r1:GSGSGTXS r2:DCCGSDXC r3:STXDGTSS r4:TXDTXCST r5:DGSXSDTS r6:GCGTSXCC
#097 Lv06 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=801p(384c)+9o 389ms
  r0:TCXXGDCG r1:GSGXSTXS r2:DCCSSDXC r3:STXDGTSS r4:TXDTXCST r5:DGSXSDTS r6:GCGTSXCC
#098 Lv06 T14 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=909p(384c)+9o 499ms
  r0:TCXXGCGG r1:GSGXSDDG r2:DCCSSDCD r3:STXDGSCG r4:TXDTXCXS r5:DGSXSDXC r6:GCGTSXCC
#099 Lv06 T15 [combat] reply={"m":2} -> move 2 | tok=840p(384c)+5o 544ms
  r0:TCXXDTXC r1:GSGXGXDC r2:DCCSSCXS r3:STXDSDCX r4:TXDTGSGS r5:DGSXSDDC r6:GCGTSXCC
#100 Lv06 T16 [combat] reply={"m":0} -> move 0 | tok=921p(384c)+5o 442ms
  r0:TCXXCSTC r1:GSGXTTXC r2:DCCSSXDS r3:STXDTCXX r4:TXDTCDCS r5:DGSXCGGC r6:GCGTGXCC
#101 Lv06 T17 [combat] reply={"m":0} -> move 0 | tok=917p(384c)+5o 408ms
  r0:TCXXSGTC r1:GSGXCSCC r2:DCCSSDDS r3:STXDTCSX r4:TXDTCDCS r5:DGSXCGGC r6:GCGTGXCC
#102 Lv06 T18 [combat] reply={"m":1} -> move 1 | tok=1147p(384c)+5o 374ms
  r0:TTGGXTTC r1:GCXXTGTC r2:DSGXXDDS r3:STXDDTSX r4:TXDTGDCS r5:DGSXDGGC r6:GCGTGXCC
#103 Lv06 T19 [combat] reply={"m":8} -> move 8 | tok=976p(384c)+5o 401ms
  r0:TTDCTGXC r1:GCDDCGTC r2:DSGGXDDS r3:STGDDTSX r4:TXDTGDCS r5:DGSXDGGC r6:GCGTGXCC
#104 Lv06 T20 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=859p(384c)+9o 428ms
  r0:TTDCXXDD r1:GCDDTCXS r2:DSGGCGXG r3:STGDXGTC r4:TXDTDTSC r5:DGSXGDSS r6:GCGTDXCX
#105 Lv06 T21 [combat] reply={"m":4} -> move 4 | tok=929p(384c)+5o 475ms
  r0:TTDXTDGD r1:GCDSGGXS r2:DSGCGCXG r3:STGGCDTC r4:TXDDGTSC r5:DGSXCCSS r6:GCGTXXCX
#106 Lv06 T22 [combat] reply={"m":4} -> move 4 | tok=901p(384c)+5o 515ms
  r0:TTXCXDGD r1:GCDXCGXS r2:DSDSGCXG r3:STGCTDTC r4:TXDDCTSC r5:DGSXCCSS r6:GCGTXXCX
#107 Lv06 T22 [bounty_draft] reply={"p":2} -> pick 2 | tok=724p(384c)+5o 373ms
#108 Lv07 T01 [combat] reply={"m":6} -> move 6 | tok=941p(384c)+5o 499ms
  r0:XXGCCTSG r1:DGXXCXTX r2:DTTDTGGD r3:GXDXDGTS r4:XTTGXCCS r5:DTXDXSSX r6:GSCCGTXC
#109 Lv07 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=967p(384c)+9o 445ms
  r0:XCSGXSCG r1:DGGCSDSX r2:DTTDCTSD r3:GXDDGXTS r4:XTTGCGTS r5:DTXDTSSX r6:GSCCGTXC
#110 Lv07 T03 [combat] reply={"m":1} -> move 1 | tok=1004p(384c)+5o 484ms
  r0:XDCDXSCG r1:DCSCSDSX r2:DTTCDTSD r3:GXDDGXTS r4:XTTGCGTS r5:DTXDTSSX r6:GSCCGTXC
#111 Lv07 T04 [combat] reply={"m":10} -> move 10 | tok=1018p(384c)+5o 385ms
  r0:CXDTXSCG r1:GCSTSDSX r2:STTDDTSD r3:GXDDGXTS r4:XTTGCGTS r5:DTXDTSSX r6:GSCCGTXC
#112 Lv07 T05 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=978p(384c)+9o 480ms
  r0:CSCGCDCG r1:GXSXCSSX r2:SCSCSDSD r3:GXDGXTTS r4:XTTSCXTS r5:DTXTTSSX r6:GSCCGTXC
#113 Lv07 T06 [combat] reply={"m":1} -> move 1 | tok=1002p(384c)+5o 405ms
  r0:CSSXGDCG r1:GSCGCSSX r2:SXSXCDSD r3:GCSCSTTS r4:XXDGXXTS r5:DTXSCSSX r6:GSCCGTXC
#114 Lv07 T07 [combat] reply={"m":1} -> move 1 | tok=924p(384c)+5o 396ms
  r0:CSXXGDCG r1:GCSGCSSX r2:SXTXCDSD r3:GCGCSTTS r4:XXDGXXTS r5:DTXSCSSX r6:GSCCGTXC
#115 Lv07 T08 [combat] reply={"m":2} -> move 2 | tok=989p(384c)+5o 486ms
  r0:CTTXSDCG r1:CSXGCSSX r2:GCSXDDSD r3:SXTSGTTS r4:GCGGXXTS r5:DTDSCSSX r6:GSCCGTXC
#116 Lv07 T09 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=943p(384c)+9o 423ms
  r0:DDXCSDCG r1:CSGCCSSX r2:XGSXDDSD r3:SXTSGTTS r4:GCGGXXTS r5:DTDSCSSX r6:GSCCGTXC
#117 Lv07 T10 [combat] reply={"m":0,"t":0} -> tmove 0 0 | tok=969p(384c)+9o 486ms
  r0:DDSGXXSG r1:CSXGDDCX r2:XGGCCDSD r3:SXSXDTTS r4:GCTSGXTS r5:DTGGXSSX r6:GSDSGTXC
#118 Lv07 T11 [combat] reply={"m":4} -> move 4 | tok=935p(384c)+5o 391ms
  r0:SCTGGXSG r1:SDCGXDCX r2:XXDCSCSD r3:SXSXXTTS r4:GCTSGXTS r5:DTGGXSSX r6:GSDSGTXC
#119 Lv07 T12 [combat] reply={"m":2} -> move 2 | tok=962p(384c)+5o 488ms
  r0:SCXSSCSG r1:SDTGDSSX r2:XXCGDXCD r3:SXDCCDSS r4:GCSTGCTS r5:DTTSDTTX r6:GSDSXTXC
#120 Lv07 T13 [combat] reply={"m":3} -> move 3 | tok=936p(384c)+5o 389ms
  r0:SCXSGDTG r1:SDTGDCSX r2:XXCGDXCD r3:SXDCCDSS r4:GCSTGCTS r5:DTTSDTTX r6:GSDSXTXC
#121 Lv07 T14 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=905p(384c)+9o 476ms
  r0:SXGXCDTG r1:SDDSGCSX r2:XGTGDXCD r3:SCDGDDSS r4:GCSTGCTS r5:DTTSDTTX r6:GSDSXTXC
#122 Lv07 T15 [combat] reply={"m":4} -> move 4 | tok=965p(384c)+5o 449ms
  r0:SXGXTCCG r1:SDDSCCTX r2:XGTGGDSD r3:SCDGDCGT r4:GCSTGDSS r5:DTTSDCDX r6:GSDSXTSC
#123 Lv07 T16 [combat] reply={"m":4} -> move 4 | tok=974p(384c)+5o 461ms
  r0:SXGXTGCG r1:SDDSCXTX r2:XGTGGTSD r3:SCDGDGGT r4:GCSTGCSS r5:DTTSDSCX r6:GSDSXTSC
#124 Lv07 T17 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=951p(384c)+9o 419ms
  r0:SXGXTTCG r1:SDDSGGCX r2:XGTGCXTD r3:SCDDTTST r4:GCSTCCSS r5:DTTSDSCX r6:GSDSXTSC
#125 Lv07 T18 [combat] reply={"m":1} -> move 1 | tok=981p(384c)+5o 843ms
  r0:SXGCXSTG r1:SDDSSGSX r2:XGTXXCCD r3:SCDSXXTT r4:GCSDCXGS r5:DTTSDCCX r6:GSDSXTTC
#126 Lv07 T19 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=883p(384c)+9o 430ms
  r0:SXGTTGDG r1:SDDCTGTX r2:XGTXDCCD r3:SCDSTXTT r4:GCSDCXGS r5:DTTSDCCX r6:GSDSXTTC
#127 Lv07 T20 [combat] reply={"m":10} -> move 10 | tok=1000p(384c)+5o 504ms
  r0:SXGXTGDG r1:SXGTTGTX r2:XGTDDCCD r3:SCDGTXTT r4:GCDTCXGS r5:DTTCDCCX r6:GSDXXTTC
#128 Lv07 T20 [bounty_draft] reply={"p":0} -> pick 0 | tok=731p(384c)+5o 388ms
#129 Lv08 T01 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=1083p(512c)+9o 404ms
  r0:GDSCSXDG r1:GTXTXXTT r2:CTTXGDDS r3:TDDTGDCX r4:TSTTCGDD r5:CDGGTDSG r6:CTXDSTDC
#130 Lv08 T02 [combat] reply={"m":10} -> move 10 | tok=989p(384c)+5o 416ms
  r0:GXGDSTDG r1:GCSGSXTT r2:CDDGGDDS r3:TTSCGDCX r4:TSTCCGDD r5:CDGGTDSG r6:CTXDSTDC
#131 Lv08 T03 [combat] reply={"m":7} -> move 7 | tok=943p(384c)+5o 515ms
  r0:GXGDSXGX r1:GCSGSXDG r2:CDDGGSTT r3:TTSCGTDS r4:TSTCCXCX r5:CDGGTGSG r6:CTXDSTDC
#132 Lv08 T04 [combat] reply={"m":0} -> move 0 | tok=954p(384c)+5o 510ms
  r0:GXGTGSCG r1:GCGCCTTS r2:CDSDTXSS r3:TTDGSSGG r4:TSSGGCGS r5:CDTCTXSG r6:CTXDDSDC
#133 Lv08 T05 [combat] reply={"m":5} -> move 5 | tok=1182p(384c)+5o 475ms
  r0:CGXXCGGS r1:GGSGXGSG r2:CXGCGSCS r3:TTSGSXGG r4:TSSGGCGS r5:CDTCTXSG r6:CTXDDSDC
#134 Lv08 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=1071p(384c)+9o 470ms
  r0:GSSTCGGS r1:CXXDCGSG r2:GSDXXSCS r3:CXGXSXGG r4:TSXCGCGS r5:CDTCTXSG r6:CTXDDSDC
#135 Lv08 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=956p(384c)+9o 403ms
  r0:GXGDCGGC r1:CSSTCGSS r2:GSDDXSCS r3:CXGXSXGG r4:TSXCGCGS r5:CDTCTXSG r6:CTXDDSDC
#136 Lv08 T08 [combat] reply={"m":9} -> move 9 | tok=1104p(384c)+5o 384ms
  r0:GXGTXTSS r1:CSSCGCGS r2:GSTCCTSD r3:CXGSCGCG r4:TSXCGCGC r5:CDTCTXSG r6:CTXDDSDC
#137 Lv08 T09 [combat] reply={"m":5} -> move 5 | tok=937p(384c)+5o 412ms
  r0:GXGDGTSS r1:CSGDXCGS r2:GSSCGTSD r3:CXTXCGCG r4:TSGTSCGC r5:CDXGGXSG r6:CTXDDSDC
#138 Lv08 T10 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=859p(384c)+9o 421ms
  r0:GXGSCXXC r1:CSGDGSTG r2:GSSDXXDC r3:CXTCGTXG r4:TSGXCCDD r5:CDXTSTXG r6:CTXGGXSC
#139 Lv08 T11 [combat] reply={"m":2} -> move 2 | tok=866p(384c)+5o 492ms
  r0:XXGSCCGC r1:XSGDCXXG r2:GSSDGSTC r3:GXTCGTDG r4:CSGXCCDD r5:GDXTSTXG r6:TTXGGXSC
#140 Lv08 T12 [combat] reply={"m":0} -> move 0 | tok=934p(384c)+5o 472ms
  r0:CSCDDGGC r1:SXXDXCXG r2:XDGTCXTC r3:GSSDCSDG r4:GXCDGTDD r5:CSGTSTXG r6:GDSGGXSC
#141 Lv08 T13 [combat] reply={"m":1} -> move 1 | tok=916p(384c)+5o 514ms
  r0:GXDGDDSS r1:CSCDXCXC r2:SDGTCXTC r3:GSSDCSDG r4:GXCDGTDD r5:CSGTSTXG r6:GDSGGXSC
#142 Lv08 T14 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=947p(384c)+9o 375ms
  r0:GXCXXDCX r1:CSCGXCXC r2:SDGTCXTC r3:GSSDCSDG r4:GXCDGTDD r5:CSGTSTXG r6:GDSGGXSC
#143 Lv08 T15 [combat] reply={"m":0} -> move 0 | tok=918p(384c)+5o 453ms
  r0:GXCXSDCX r1:CSCGDTXC r2:SDGTGCTC r3:GSSDSDDG r4:GXCDGTDD r5:CSGTSTXG r6:GDSGGXSC
#144 Lv08 T16 [combat] reply={"m":7} -> move 7 | tok=955p(384c)+5o 449ms
  r0:GTGTCXDD r1:CXCXSDXS r2:SSCGDTXT r3:GDGTGCTG r4:GXCDGTDD r5:CSGTSTXG r6:GDSGGXSC
#145 Lv08 T17 [combat] reply={"m":9} -> move 9 | tok=950p(384c)+5o 492ms
  r0:GTGTCXDD r1:CXCXSGXS r2:SSCGDXXT r3:GDGTGCCG r4:GXCDGXDD r5:CSGTSDXG r6:GDSGGXSC
#146 Lv08 T18 [combat] reply={"m":5} -> move 5 | tok=962p(384c)+5o 400ms
  r0:GTGTCGGD r1:CXCXSDSS r2:SSCGDGTT r3:GDGTGCXG r4:GXCDGGSD r5:CSGTSXCG r6:GDSGGCSC
#147 Lv08 T19 [combat] reply={"m":2} -> move 2 | tok=934p(384c)+5o 503ms
  r0:GXSXCGGD r1:CTDTSDSS r2:SSGGDGTT r3:GDCTGCXG r4:GXCDGGSD r5:CSDTSXCG r6:GDSGGCSC
#148 Lv08 T20 [combat] reply={"m":4} -> move 4 | tok=916p(384c)+5o 497ms
  r0:GXTTXGGD r1:CTSXGDSS r2:SSDTCDTT r3:GDCTCCXG r4:GXCDSGSD r5:CSDTSXCG r6:GDSGGCSC
#149 Lv08 T21 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=858p(384c)+9o 418ms
  r0:GXTGXCGD r1:CTSTXGSS r2:SSDGGDTT r3:GDTTCDXG r4:GXCDSGSD r5:CSDTSXCG r6:GDSGGCSC
#150 Lv08 T21 [bounty_draft] reply={"p":2} -> pick 2 | tok=729p(384c)+5o 466ms
#151 Lv09 T01 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=885p(384c)+9o 463ms
  r0:CSSTTGCC r1:XSXCSCDX r2:CTXTSGDD r3:GDGCGCSS r4:CXDXDSST r5:GSCXTSCD r6:CDSTXGCS
#152 Lv09 T02 [combat] reply={"m":0} -> move 0 | tok=944p(384c)+5o 425ms
  r0:CCDTGGCC r1:XSXDTCDX r2:CTXTSGDD r3:GDGSGCSS r4:CXDGDSST r5:GSTDTSCD r6:CDSTTGCS
#153 Lv09 T03 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=998p(384c)+9o 414ms
  r0:DXDXCCSX r1:XSDTGGDX r2:CTXDTGDD r3:GDXTSCSS r4:CXGSGSST r5:GSTGTSCD r6:CDSTTGCS
#154 Lv09 T04 [combat] reply={"m":1} -> move 1 | tok=991p(384c)+5o 382ms
  r0:DXDXXSCS r1:XSDTCCSX r2:CTXDGGDX r3:GDXTTGDD r4:CXGSGCST r5:GSTGTSCD r6:CDSTTGCS
#155 Lv09 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=987p(384c)+9o 391ms
  r0:DXDXXSSG r1:XSDTXDSX r2:CTXDGGDS r3:GDXTTGDD r4:CXGSGCST r5:GSTGTSCD r6:CDSTTGCS
#156 Lv09 T06 [combat] reply={"m":10} -> move 10 | tok=1018p(384c)+5o 446ms
  r0:DDSGTDCG r1:XSTCCDSX r2:CTSTXGDS r3:GDGDGGDD r4:CGDSGCST r5:GSTGTSCD r6:CDSTTGCS
#157 Lv09 T07 [combat] reply={"m":0} -> move 0 | tok=988p(384c)+5o 478ms
  r0:DDSGTCGG r1:XSTCCTSX r2:CTSTXDGS r3:GDGDGGCD r4:CGDSGSST r5:GSTGTSDD r6:CDSTTGDS
#158 Lv09 T08 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=901p(384c)+9o 523ms
  r0:CCTSXDGG r1:XSXSTDSX r2:CTDGGXGS r3:GDSXXCCD r4:CGDSGSST r5:GSTGTSDD r6:CDSTTGDS
#159 Lv09 T09 [combat] reply={"m":3,"t":0} -> tmove 0 3 | tok=925p(384c)+9o 568ms
  r0:CCSXSSGG r1:XSTCDDSX r2:CTDSTDGS r3:GDGSGCCD r4:CGDXGSST r5:GSTGTSDD r6:CDSTTGDS
#160 Lv09 T10 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=1008p(384c)+9o 465ms
  r0:DDTTXSCD r1:SDSCSCSX r2:XSTDTDCS r3:CTDSGCCD r4:CDDTGSST r5:GSTGTSDD r6:CDSTTGDS
#161 Lv09 T11 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=1000p(384c)+9o 395ms
  r0:DDTTXSDD r1:SDSCSSCX r2:XSTDTDTS r3:CTDSGCSD r4:CDDTGSST r5:GSTGTSDD r6:CDSTTGDS
#162 Lv09 T12 [combat] reply={"m":0} -> move 0 | tok=1020p(384c)+5o 420ms
  r0:XSTTXSDD r1:DDTCSSCX r2:CDSDTDTS r3:GSTSGCSD r4:STDTGSST r5:XSTGTSDD r6:GDSTTGDS
#163 Lv09 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=993p(384c)+9o 506ms
  r0:CXDGXSDD r1:XCTTSSCX r2:SXGCTDTS r3:CDSDGCSD r4:STDTGSST r5:XSTGTSDD r6:GDSTTGDS
#164 Lv09 T14 [combat] reply={"m":13} -> move 13 | tok=1009p(384c)+5o 523ms
  r0:SDDGXSDD r1:SSTTSSCX r2:CTGCTDTS r3:SDSDGCSD r4:STDTGSST r5:XSTGTSDD r6:GDSTTGDS
#165 Lv09 T15 [combat] reply={"m":5} -> move 5 | tok=959p(384c)+5o 439ms
  r0:SDTGXDSC r1:SSDSCSDX r2:CTTGTSCS r3:SDGTXDTD r4:STSGGCST r5:XSDCXSDD r6:GDSDTGDS
#166 Lv09 T16 [combat] reply={"m":7} -> move 7 | tok=1017p(384c)+5o 401ms
  r0:SDSSDDSC r1:SDTGXSDX r2:CSDSCSCS r3:SDGGXDTD r4:STSGGCST r5:XSDCXSDD r6:GDSDTGDS
#167 Lv09 T17 [combat] reply={"m":12} -> move 12 | tok=1088p(384c)+5o 414ms
  r0:STSSDDSC r1:SXTGXSDX r2:CTSSCSCS r3:SSGGXDTD r4:STSGGCST r5:XSDCXSDD r6:GDSDTGDS
#168 Lv09 T18 [combat] reply={"m":7} -> move 7 | tok=918p(384c)+5o 489ms
  r0:STGXGDSC r1:STXSCSDX r2:DXSGCSCS r3:CTTSTDTD r4:STSGDCST r5:XSDCCSDD r6:GDSDTGDS
#169 Lv09 T19 [combat] reply={"m":0} -> move 0 | tok=809p(384c)+5o 380ms
  r0:TTCXGXDC r1:SXCXSDST r2:STGTGDDX r3:DXSSCTCS r4:CTTGCGTD r5:XXDGTDST r6:GDSDTGDS
#170 Lv09 T20 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=808p(384c)+9o 412ms
  r0:TTCXGTTC r1:SXCXGGXT r2:STGTSDSX r3:DXSSCTCS r4:CTTGCGTD r5:XXDGTDST r6:GDSDTGDS
#171 Lv09 T21 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=795p(384c)+9o 409ms
  r0:TTCXGXDS r1:SXCXGGCX r2:STGTSDSG r3:DXSSCTCS r4:CTTGCGTD r5:XXDGTDST r6:GDSDTGDS
#172 Lv09 T22 [combat] reply={"m":4} -> move 4 | tok=868p(384c)+5o 442ms
  r0:TTGSSXDS r1:SXGXGGCX r2:STTXGDSG r3:DXGTCTCS r4:CTTGCGTD r5:XXDGTDST r6:GDSDTGDS
#173 Lv09 T23 [combat] reply={"m":2} -> move 2 | tok=914p(384c)+5o 432ms
  r0:TSTCSXDS r1:SSGSGGCX r2:SCGXGDSG r3:DSTXCTCS r4:CTGGCGTD r5:XTDGTDST r6:GDSDTGDS
#174 Lv09 T24 [combat] reply={"m":1} -> move 1 | tok=879p(384c)+5o 390ms
  r0:TXTCSXDS r1:SCGSGGCX r2:CSGXGDSG r3:DGTXCTCS r4:CTGGCGTD r5:XTDGTDST r6:GDSDTGDS
#175 Lv09 T25 [combat] reply={"m":1} -> move 1 | tok=921p(384c)+5o 409ms
  r0:TGXCSXDS r1:SSCSGGCX r2:CCSXGDSG r3:DSCXCTCS r4:CCTGCGTD r5:XSDGTDST r6:GDSDTGDS
#176 Lv09 T26 [combat] reply={"m":0} -> move 0 | tok=858p(384c)+5o 388ms
  r0:CSXXSXDS r1:CCSCGGCX r2:TGXXGDSG r3:DSCXCTCS r4:CCTGCGTD r5:XSDGTDST r6:GDSDTGDS
#177 Lv09 T27 [combat] reply={"m":1} -> move 1 | tok=945p(384c)+5o 403ms
  r0:CSXTDXDS r1:CCDDSGCX r2:TGSSGDSG r3:DSSTGTCS r4:CCTGCGTD r5:XSDGTDST r6:GDSDTGDS
#178 Lv09 T27 [bounty_draft] reply={"p":1} -> pick 1 | tok=729p(384c)+5o 403ms
#179 Lv10 T01 [combat] reply={"m":17} -> move 17 | tok=1124p(384c)+5o 494ms
  r0:GDCSXDGD r1:XCGSXXDG r2:GSXCSXDD r3:GGXDDTCX r4:XGGSCDGS r5:CXXCTCCG r6:CSGCXSCT
#180 Lv10 T02 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=1114p(384c)+9o 398ms
  r0:GDCGGXXD r1:XCGSXDGG r2:GSXSXXDD r3:GGXCSXDX r4:XGGDDTCS r5:CXXSTDGG r6:CSGCXSCT
#181 Lv10 T03 [combat] reply={"m":0} -> move 0 | tok=984p(384c)+5o 503ms
  r0:GDCXDGXD r1:XCGSDXGG r2:GSXSXTDD r3:GGXCSCDX r4:XGGDDTCS r5:CXXSTDGG r6:CSGCXSCT
#182 Lv10 T04 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=1022p(384c)+9o 544ms
  r0:TGDDGGXD r1:SDTSDXGG r2:TCSXDTDD r3:XGXSXCDX r4:XGGCSTCS r5:CXCSTDGG r6:CSCCXSCT
#183 Lv10 T05 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=1005p(384c)+9o 464ms
  r0:TDTCGGXD r1:SGSDDXGG r2:TDDSDTDD r3:XGDSXCDX r4:XGTGSTCS r5:CXSSTDGG r6:CSXCXSCT
#184 Lv10 T06 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=910p(384c)+9o 493ms
  r0:TDTTGGXD r1:SGSTDXGG r2:TDDSDTDD r3:XGDGXCDX r4:XGTCGTCS r5:CXSDTDGG r6:CSXCXSCT
#185 Lv10 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=866p(384c)+9o 468ms
  r0:TTGDSCCD r1:STSTDXXG r2:DCDSDTDD r3:TTDGXCDX r4:SDTCGTCS r5:TCSDTDGG r6:CSXCXSCT
#186 Lv10 T08 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=911p(384c)+9o 516ms
  r0:TTGSTCTD r1:STSTTXXG r2:DCDSSTDD r3:TTDGXCDX r4:SDTCGTCS r5:TCSDTDGG r6:CSXCXSCT
#187 Lv10 T09 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=962p(384c)+9o 508ms
  r0:TCGTTSTD r1:STGTSCXG r2:DGCSTXDD r3:TSCSSCDX r4:SXSCXTCS r5:TCSDTDGG r6:CSXCXSCT
#188 Lv10 T10 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=895p(384c)+9o 512ms
  r0:TXSCXSTD r1:SCGTTCXG r2:DTGTSXDD r3:TGCSTCDX r4:SXCCXTCS r5:TCSDTDGG r6:CSXCXSCT
#189 Lv10 T11 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=977p(384c)+9o 475ms
  r0:XGSXXSTD r1:SXXCTCXG r2:DCGTSXDD r3:TTCTTCDX r4:SCSSXTCS r5:TXSDTDGG r6:CSXCXSCT
#190 Lv10 T12 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=858p(384c)+9o 490ms
  r0:XXTDCXTD r1:SGGDGSTG r2:DTGCTCDD r3:TCXTSCDX r4:SDSSXTCS r5:TDXDTDGG r6:CGGCXSCT
#191 Lv10 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=870p(384c)+9o 412ms
  r0:DDXSTCGS r1:SGTTXDTD r2:DTGDCSTG r3:TCGDGXDX r4:SDTCTSTS r5:TDXDTDGG r6:CGGCXSCT
#192 Lv10 T14 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=821p(384c)+9o 484ms
  r0:DDTCTCGS r1:SXSGXDTD r2:DTXDCSTG r3:TCDXGXDX r4:SDTCTSTS r5:TDXDTDGG r6:CGGCXSCT
#193 Lv10 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=837p(384c)+9o 491ms
  r0:DGGCTCGS r1:SGTCXDTD r2:DXSGCSTG r3:TDCDGXDX r4:SXTCTSTS r5:TTXDTDGG r6:CGGCXSCT
#194 Lv10 T16 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=875p(384c)+9o 395ms
  r0:DCDXTCGS r1:DGGSXDTD r2:SGTGGSTG r3:DXSDGXDX r4:TDCCTSTS r5:SXXDTDGG r6:CGGCXSCT
#195 Lv10 T17 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=840p(384c)+9o 407ms
  r0:DCSCXCGS r1:DCDXTDTD r2:SGTSXSTG r3:DXSDGXDX r4:TDCCTSTS r5:SXXDTDGG r6:CGGCXSCT
#196 Lv10 T18 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=845p(384c)+9o 413ms
  r0:DCSCDCDS r1:DCDTSDCD r2:SGTSXSGG r3:DXSDGXGX r4:TDCCTSDS r5:SXXDTDGG r6:CGGCXSCT
#197 Lv10 T19 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=823p(384c)+9o 479ms
  r0:DCSCSGCC r1:DCDCGDSX r2:SGTTXTTS r3:DXSDGCDG r4:TDCCTSCS r5:SXXDTDDG r6:CGGCXSCT
#198 Lv10 T20 [combat] reply={"m":1} -> move 1 | tok=850p(384c)+5o 480ms
  r0:DCSCCTXC r1:DCDCTSCX r2:SGTXSDSS r3:DXSDXCDG r4:TDCCTSCS r5:SXXDTDDG r6:CGGCXSCT
#199 Lv10 T21 [combat] reply={"m":0} -> move 0 | tok=941p(384c)+5o 410ms
  r0:DCSCDCXX r1:DCDCCTXC r2:SGTXTDCX r3:DXSDXCDG r4:TDCCTSCS r5:SXXDTDDG r6:CGGCXSCT
#200 Lv10 T22 [combat] reply={"m":0} -> move 0 | tok=844p(384c)+5o 491ms
  r0:DCGTGDCX r1:DCDCDTXC r2:SGTXTDGC r3:DXSDXCDG r4:TDCCTSCS r5:SXXDTDDG r6:CGGCXSCT
#201 Lv10 T23 [combat] reply={"m":4} -> move 4 | tok=873p(384c)+5o 546ms
  r0:DCGTSDSC r1:DCDCGDXX r2:SGTXDTXD r3:DXSDTDGG r4:TDCCXCDS r5:SXXTTSCG r6:CGGCXSCT
#202 Lv10 T24 [combat] reply={"m":0} -> move 0 | tok=892p(384c)+5o 474ms
  r0:DTCXXDSC r1:DGCTSDXX r2:SCDCGTXD r3:DXTXDDGG r4:TDSDTXDS r5:SXXTTSCG r6:CGGCXSCT
#203 Lv10 T25 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=808p(384c)+9o 480ms
  r0:TXGTXDSC r1:XTCXSDXX r2:DGDTGTXD r3:SXTXDDGG r4:TDSDTXDS r5:SXXTTSCG r6:CGGCXSCT
#204 Lv10 T26 [combat] reply={"m":0} -> move 0 | tok=912p(384c)+5o 413ms
  r0:TXGTSTTC r1:XTCXXDDX r2:DGDTSDCD r3:SXTXGTDG r4:TDSDTGSS r5:SXXTTSCG r6:CGGCXSCT
#205 Lv10 T27 [combat] reply={"m":7} -> move 7 | tok=897p(384c)+5o 396ms
  r0:TXGSCTGC r1:XTCXCDDX r2:DGDTSDCD r3:SXTXGTDG r4:TDSDTGSS r5:SXXTTSCG r6:CGGCXSCT
#206 Lv10 T28 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=824p(384c)+9o 483ms
  r0:TXGSCCGX r1:XTCXCXDG r2:DGDTSSCX r3:SXTXGTDC r4:TDSDTDSX r5:SXXTTDCD r6:CGGCXTCT
#207 Lv10 T29 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=858p(384c)+9o 541ms
  r0:TXGSSGGX r1:XTCXTCDG r2:DGDTGXCX r3:SXTXCCGC r4:TDSDCXSX r5:SXXTSSCD r6:CGGCXTCT
#208 Lv10 T30 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=842p(384c)+9o 455ms
  r0:TXGSTGXD r1:XTCXSGGX r2:DGDTTCDG r3:SXTXGXGX r4:TDSDCXSX r5:SXXTSSCD r6:CGGCXTCT
#209 Lv10 T31 [combat] reply={"m":0} -> move 0 | tok=799p(384c)+5o 415ms
  r0:TXGSTDXC r1:XTCXSGXS r2:DGDTTCDT r3:SXTXGXGX r4:TDSDCXSD r5:SXXTSSCT r6:CGGCXTCT
#210 Lv10 T32 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=816p(384c)+9o 495ms
  r0:TXDTCSGC r1:XTGSGDXS r2:DGCXTGXT r3:SXDXSCDX r4:TDSDGXGD r5:SXXTCXCT r6:CGGCXTCT
#211 Lv10 T33 [combat] reply={"m":4} -> move 4 | tok=870p(384c)+5o 483ms
  r0:TXDTCTDC r1:XTGSGXDS r2:DGCXTCGT r3:SXDXSSDD r4:TDSDGDCD r5:SXXTCCST r6:CGGCXTST
#212 Lv10 T34 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=931p(384c)+9o 486ms
  r0:TCTDCCSC r1:XXDTCTTS r2:DTGSGXGT r3:SGCXTCCG r4:TXSXSSTD r5:SXXTGDST r6:CGGCXTST
#213 Lv10 T35 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=894p(384c)+9o 417ms
  r0:TDDXCSDX r1:XCTDCCSD r2:DXDTGTTC r3:STGSTXGG r4:TGCXSSDS r5:SXSTGDST r6:CGGCXTSG
#214 Lv10 T36 [combat] reply={"m":2} -> move 2 | tok=863p(384c)+5o 475ms
  r0:TDDXDDXX r1:XCTDCSXD r2:DXDTCCSC r3:STGSGTDG r4:TGCXTXSD r5:SXSTGDTT r6:CGGCXTGG
#215 Lv10 T37 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=853p(384c)+9o 422ms
  r0:TXGDXSXX r1:XCTXCSXD r2:DXDTCCSC r3:STGSGTDG r4:TGCXTXSD r5:SXSTGDTT r6:CGGCXTGG
#216 Lv10 T38 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=798p(384c)+9o 500ms
  r0:TXGSTXDD r1:XCTDXSTD r2:DXDTCSGS r3:STGSGTDG r4:TGCXTXSD r5:SXSTGDTT r6:CGGCXTGG
#217 Lv10 T39 [combat] reply={"m":0} -> move 0 | tok=780p(384c)+5o 371ms
  r0:TDGSTGCC r1:CXTDXXDD r2:DCDTCSTD r3:STGSGSGS r4:TGCXTTDG r5:SXSTGXSD r6:CGGCXDGG
#218 Lv10 T40 [combat] reply={"m":0} -> move 0 | tok=928p(384c)+5o 412ms
  r0:TDGCCSCC r1:CXTSSTDD r2:DCDSTGTD r3:STGDXXGS r4:TGCTCSDG r5:SXSSGSSD r6:CGGCGDGG
#219 Lv10 T41 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=840p(384c)+9o 543ms
  r0:TDGCSTTG r1:CXTSSGCS r2:DCDSTTDD r3:STGDXGTD r4:TGCTCXGS r5:SXSSGSDG r6:CGGCDSSD
#220 Lv10 T42 [combat] reply={"m":4} -> move 4 | tok=843p(384c)+5o 447ms
  r0:TDXGDXDG r1:CXGCXSTS r2:DCTSSDCD r3:STDSSCDD r4:TGGDXGXS r5:SXCTCTDG r6:CGGCDSSD
#221 Lv10 T43 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=824p(384c)+9o 406ms
  r0:TDCSSXDG r1:CXTGDSTS r2:DCTCXDCD r3:STDSSCDD r4:TDXSSGXS r5:SXGDXTDG r6:CGTTDSSD
#222 Lv10 T44 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=826p(384c)+9o 479ms
  r0:TDCDGXDG r1:CXTGDDTS r2:DCTCDGCD r3:STDSSCDD r4:TDXSSGXS r5:SXGDXTDG r6:CGTTDSSD
#223 Lv10 T45 [combat] reply={"m":0} -> move 0 | tok=864p(384c)+5o 398ms
  r0:TDCCSCDG r1:CXTGSXTS r2:DCTCGDCD r3:STDSSCDD r4:TDXSSGXS r5:SXGDXTDG r6:CGTTDSSD
#224 Lv10 T46 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=798p(384c)+9o 414ms
  r0:TDGXTGTS r1:CXTGSSDG r2:DCTCGXTS r3:STDSSCCD r4:TDXSSGXS r5:SXGDXTDG r6:CGTTDSSD
#225 Lv10 T47 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=811p(384c)+9o 404ms
  r0:TDCXTGTS r1:CXGGDSDG r2:DCSCTXTS r3:SDGSTCCD r4:TDXSGGXS r5:SXGDXTDG r6:CGTTDSSD
#226 Lv10 T48 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=816p(384c)+9o 408ms
  r0:TDCSCGTS r1:CXGXCSDG r2:DCSCDXTS r3:SDGSDCCD r4:TDXSGGXS r5:SXGDXTDG r6:CGTTDSSD
#227 Lv10 T49 [combat] reply={"m":0} -> move 0 | tok=850p(384c)+5o 462ms
  r0:TDCSSGTS r1:CCGXTSDG r2:CSSDDXTS r3:SDGSDCCD r4:TXXSGGXS r5:SXGDXTDG r6:CGTTDSSD
#228 Lv10 T50 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=886p(384c)+9o 411ms
  r0:CGXSSGTS r1:TCGXTSDG r2:CGSDDXTS r3:SSGSDCCD r4:TXXSGGXS r5:SXGDXTDG r6:CGTTDSSD
#229 Lv10 T51 [combat] reply={"m":3} -> move 3 | tok=899p(384c)+5o 493ms
  r0:CSDXSGTS r1:CGXSTSDG r2:TCGXDXTS r3:CGGDDCCD r4:TXXSGGXS r5:SXGDXTDG r6:CGTTDSSD
#230 Lv10 T52 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=804p(384c)+9o 512ms
  r0:CXGXSGTS r1:GSDSTSDG r2:SGXXDXTS r3:TTGDDCCD r4:TXXSGGXS r5:SXGDXTDG r6:CGTTDSSD
#231 Lv10 T53 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=868p(384c)+9o 500ms
  r0:CTCDSGTS r1:GSGTSSDG r2:SGDSTDTS r3:TTGDDCCD r4:TXXSGGXS r5:SXGDXTDG r6:CGTTDSSD
#232 Lv10 T53 [power_draft] reply={"p":0} -> pick 0 | tok=759p(384c)+5o 504ms
#233 Lv11 T01 [combat] reply={"m":6,"t":0} -> tmove 0 6 | tok=977p(384c)+9o 483ms
  r0:DSGTSDXC r1:CXTDDGXS r2:GTTXXSCD r3:GCCXGCGG r4:DDTDSTCS r5:DXSSXSGG r6:TSXGDXCT
#234 Lv11 T02 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=942p(384c)+9o 499ms
  r0:DSXCCTXC r1:CXGTSDXS r2:GTTDDGCD r3:GCTXXSGG r4:DDCXGCCS r5:DXTDXTGG r6:TSXGDXCT
#235 Lv11 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=880p(384c)+9o 448ms
  r0:DSDCXTXC r1:CXCTGDXS r2:GTGDXGCD r3:GCXXCSGG r4:DDGGSCCS r5:DXCDDTGG r6:TSXGDXCT
#236 Lv11 T04 [combat] reply={"m":1} -> move 1 | tok=902p(384c)+5o 445ms
  r0:DSGDTCCG r1:CXDCXTXC r2:GTCTGDXS r3:GCGDCSCD r4:DDGGSCCS r5:DXCDDTGG r6:TSXGDXCT
#237 Lv11 T05 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=931p(384c)+9o 442ms
  r0:XDXSGDST r1:DGCSCSCD r2:CSGTCXTG r3:GXTTGTGS r4:GTCDXDCD r5:DCDTDTGG r6:TSDGDXCT
#238 Lv11 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=889p(384c)+9o 438ms
  r0:XDCDTDST r1:DGXDDSCD r2:CSCGSXTG r3:GXGCGTGS r4:GTTSGDCD r5:DCCSXTGG r6:TSDGDXCT
#239 Lv11 T07 [combat] reply={"m":0} -> move 0 | tok=937p(384c)+5o 426ms
  r0:XDCTCGST r1:DGXDSSCD r2:CSCSTXTG r3:GXGCGTGS r4:GTTSTDCD r5:DCCSXTGG r6:TSDGDXCT
#240 Lv11 T08 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=975p(384c)+9o 501ms
  r0:XDCTTGTT r1:DGXDDGCD r2:CSCSGXTG r3:GXGCSGGS r4:GTTSCDCD r5:DCCSXTGG r6:TSDGDXCT
#241 Lv11 T09 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=966p(384c)+9o 473ms
  r0:XTGCTGTT r1:DDCTDGCD r2:CGXSGXTG r3:GSCTCGGS r4:GXGGCDCD r5:DCCDXTGG r6:TSDGDXCT
#242 Lv11 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=917p(384c)+9o 405ms
  r0:XTGCTXTT r1:DDCTDXCD r2:CGXSXTTG r3:GSCTCDGS r4:GXGGCDCD r5:DCCDXTGG r6:TSDGDXCT
#243 Lv11 T11 [combat] reply={"m":0} -> move 0 | tok=930p(384c)+5o 390ms
  r0:GTGCSGXT r1:TDCTTCTD r2:GCXSDDCG r3:XSCTCGGS r4:DXGGCGCD r5:DCCDXTGG r6:TSDGDXCT
#244 Lv11 T12 [combat] reply={"m":4} -> move 4 | tok=953p(384c)+5o 485ms
  r0:CCGSGXTT r1:GCXXTGCD r2:TTCGSDCG r3:GDGSDGGS r4:DSCTCGCD r5:DCGGCTGG r6:TSCGXXCT
#245 Lv11 T13 [combat] reply={"m":2} -> move 2 | tok=917p(384c)+5o 508ms
  r0:CCGSXCST r1:GCXXGGCD r2:TTCGTDTG r3:GDGSSTTS r4:DSCTCXGD r5:DCGGCTGG r6:TSCGXXCT
#246 Lv11 T14 [combat] reply={"m":2} -> move 2 | tok=920p(384c)+5o 481ms
  r0:SXSSTGST r1:TTSGDCSD r2:CDCSGTCG r3:GCDXCDTS r4:DSCTCXGD r5:DCGGDTGG r6:TSCGXXCT
#247 Lv11 T15 [combat] reply={"m":2} -> move 2 | tok=845p(384c)+5o 529ms
  r0:DGTSTGST r1:CXSGDCSD r2:GTSSGTCG r3:SGDXCDTS r4:SSCTCXGD r5:TCGGDTGG r6:TSCGXXCT
#248 Lv11 T16 [combat] reply={"m":2} -> move 2 | tok=940p(384c)+5o 469ms
  r0:CDDSXGST r1:CGXSDCSD r2:GXSGGTCG r3:CGCSCDTS r4:SCCXCXGD r5:TXSGDTGG r6:TSDGXXCT
#249 Lv11 T17 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=925p(384c)+9o 442ms
  r0:CDCTGGST r1:CGDGXCSD r2:GXXTDTCG r3:CGGDGDTS r4:SCCXCXGD r5:TXSGDTGG r6:TSDGXXCT
#250 Lv11 T18 [combat] reply={"m":0} -> move 0 | tok=878p(384c)+5o 555ms
  r0:GSSCGGST r1:TTSTXCSD r2:CDCGDTCG r3:GGDTGDTS r4:SGGDCXGD r5:TXSGDTGG r6:TSDGXXCT
#251 Lv11 T19 [combat] reply={"m":0} -> move 0 | tok=956p(384c)+5o 388ms
  r0:STGCGGST r1:GDCCXCSD r2:CDCGDTCG r3:GGDTGDTS r4:SGGDCXGD r5:TXSGDTGG r6:TSDGXXCT
#252 Lv11 T20 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=908p(384c)+9o 444ms
  r0:STDXGCST r1:GDXGXCSD r2:CDCDDTCG r3:GGXDGDTS r4:SGSCCXGD r5:TXSGDTGG r6:TSDTXXCT
#253 Lv11 T21 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=904p(384c)+9o 503ms
  r0:SDTGSDST r1:GTGCSXSD r2:CDCGGSTG r3:GGXDGDTS r4:SGSCCXGD r5:TXSGDTGG r6:TSDTXXCT
#254 Lv11 T21 [bounty_draft] reply={"p":0} -> pick 0 | tok=748p(384c)+5o 466ms
#255 Lv12 T01 [combat] reply={"m":11} -> move 11 | tok=1068p(512c)+5o 395ms
  r0:SDDGTCXC r1:TGDCTSSC r2:TSGGSGTS r3:GGTSDXCX r4:GCXDGSGG r5:SXCDGSXG r6:XSSGSTGS
#256 Lv12 T02 [combat] reply={"m":8} -> move 8 | tok=1037p(384c)+5o 400ms
  r0:TCGDXGTT r1:SCXGTXXC r2:TDDXDCTC r3:TTGCGXCX r4:SGDSDSGG r5:GDTDSSXG r6:SCCDDTGS
#257 Lv12 T03 [combat] reply={"m":2} -> move 2 | tok=1027p(384c)+5o 432ms
  r0:TCDGXDCT r1:SCGDTSTC r2:TDXDXGTC r3:TTDGTCCX r4:SGGXDXGG r5:GDTCGSXG r6:SCCDDTGS
#258 Lv12 T04 [combat] reply={"m":8} -> move 8 | tok=1003p(384c)+5o 444ms
  r0:TCDGXDDG r1:SCGDTSCT r2:TDXDXGTG r3:TTDGTCCT r4:SGGXDXGG r5:GDTCGSXG r6:SCCDDTGS
#259 Lv12 T05 [combat] reply={"m":1} -> move 1 | tok=986p(384c)+5o 400ms
  r0:TGXTCDDG r1:GDTCXSCT r2:SCXTTGTG r3:TSDTXCCT r4:TXGSTXGG r5:SDXSGSXG r6:STTXGTGS
#260 Lv12 T06 [combat] reply={"m":1} -> move 1 | tok=1031p(384c)+5o 403ms
  r0:TGXDCDDG r1:GDCCXSCT r2:SCXTTGTG r3:TSDXXCCT r4:TXGDTXGG r5:SDXXGSXG r6:STTXGTGS
#261 Lv12 T07 [combat] reply={"m":0} -> move 0 | tok=1017p(384c)+5o 514ms
  r0:TDCSSGDG r1:GDSCGDCT r2:SCDDXSTG r3:TSDTTGCT r4:TXGDTCGG r5:SDXXGSXG r6:STTXGTGS
#262 Lv12 T08 [combat] reply={"m":1} -> move 1 | tok=1009p(384c)+5o 482ms
  r0:TDSDXGDG r1:GDCCGDCT r2:SCDDXSTG r3:TSDTTGCT r4:TXGDTCGG r5:SDXXGSXG r6:STTXGTGS
#263 Lv12 T09 [combat] reply={"m":6} -> move 6 | tok=946p(384c)+5o 496ms
  r0:TDXXTGDG r1:GGCCGDCT r2:SDSDXSTG r3:TSDTTGCT r4:TXGDTCGG r5:SDXXGSXG r6:STTXGTGS
#264 Lv12 T10 [combat] reply={"m":7} -> move 7 | tok=1053p(384c)+5o 491ms
  r0:TDXCSGDG r1:GDTXXDCT r2:SGCCSSTG r3:TDSDCGCT r4:TSDTCCGG r5:SDGDGSXG r6:STTXGTGS
#265 Lv12 T11 [combat] reply={"m":1} -> move 1 | tok=964p(384c)+5o 410ms
  r0:TGCCTXSC r1:GDGXTTXG r2:SDTCSGDT r3:TGCCSDCG r4:TDSDCSTT r5:SSGTGSXG r6:STTXGTGS
#266 Lv12 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=931p(384c)+9o 502ms
  r0:TGCXTXSC r1:GDGCTTXG r2:SDTGSGDT r3:TGCSSDCG r4:TDSDCSTT r5:SSGTGSXG r6:STTXGTGS
#267 Lv12 T13 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=929p(384c)+9o 484ms
  r0:GCTXTXSC r1:TGCCTTXG r2:SDTGSGDT r3:TXCSSDCG r4:TGSDCSTT r5:SSGTGSXG r6:STTXGTGS
#268 Lv12 T14 [combat] reply={"m":11} -> move 11 | tok=1019p(384c)+5o 379ms
  r0:GCGSGGDD r1:TGTXDTXC r2:SDCCTGSG r3:TXTGTXXT r4:TGCDCXCG r5:SSGTGGXG r6:STTXGTGS
#269 Lv12 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=911p(384c)+9o 406ms
  r0:GCGSGCSC r1:TGTXGGDD r2:SDCCDTXC r3:TXTGTGSG r4:TGCDTXXT r5:SSGTCXCG r6:STTXGTXS
#270 Lv12 T15 [bounty_draft] reply={"p":2} -> pick 2 | tok=751p(384c)+5o 386ms
#271 Lv13 T01 [combat] reply={"m":2} -> move 2 | tok=964p(384c)+5o 418ms
  r0:DGSGDXDG r1:GCCXXGCS r2:SDCTXDCD r3:CTXGCDTD r4:STTXTXGX r5:CGGCGXTG r6:GCXXCGCC
#272 Lv13 T02 [combat] reply={"m":4} -> move 4 | tok=971p(384c)+5o 499ms
  r0:TCXCDXDG r1:CTGDGCCS r2:GGDSCXCD r3:SSCSCGTD r4:SGTTDDGX r5:CDSGXDTG r6:GTXTCGCC
#273 Lv13 T03 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=996p(384c)+9o 401ms
  r0:SGDCSGGC r1:TCXDDCXG r2:CTGSGXDS r3:GGDCCXCD r4:SGTTDGTD r5:CDSGXDGX r6:GTXTGDTG
#274 Lv13 T04 [combat] reply={"m":14} -> move 14 | tok=1135p(384c)+5o 472ms
  r0:SGDCSGGC r1:TCXDDGCG r2:CTGSGTDS r3:GGDCCDCD r4:SGTTGTTD r5:CDSGXXGX r6:GTXTGGTG
#275 Lv13 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=1089p(384c)+9o 403ms
  r0:SGDCXCCS r1:TCXDSGGC r2:CTGSDGCG r3:GGDCGTDS r4:SGTTCDCD r5:CDSGGTTD r6:GTXTXXTX
#276 Lv13 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=1046p(384c)+9o 504ms
  r0:SGDGGXTD r1:TCXCXDXS r2:CTGDSCDC r3:GGDSDGDS r4:SGTCGTCD r5:CDSTCDTD r6:GTTGGTTX
#277 Lv13 T07 [combat] reply={"m":2} -> move 2 | tok=1087p(384c)+5o 503ms
  r0:SXTCGTSD r1:TGDGGDTS r2:CCXCSCDC r3:GTGDDGDS r4:SGDSGTCD r5:CGTCCDTD r6:GDSGGTTX
#278 Lv13 T08 [combat] reply={"m":1} -> move 1 | tok=904p(384c)+5o 426ms
  r0:GGDTSTXD r1:XSTCXDGS r2:SSDCGCDC r3:TGTXSGDS r4:SXDSGTXC r5:CTTCCDTD r6:GDSGGTSX
#279 Lv13 T09 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=887p(384c)+9o 473ms
  r0:GGDTCCXD r1:XSTTXTGS r2:SSDCGDDC r3:TGTXSSDS r4:SXDSXTXC r5:CTTCCDTD r6:GDSGGTSX
#280 Lv13 T10 [combat] reply={"m":2} -> move 2 | tok=1021p(384c)+5o 380ms
  r0:GGDTGGXD r1:XSTCXCGS r2:SSDTCCDC r3:TGTTXTDS r4:SXDCGDTC r5:CTTCCDTD r6:GDSGGTSX
#281 Lv13 T11 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=961p(384c)+9o 546ms
  r0:GGDDGGXD r1:XSCXXCGS r2:SSDXCCDC r3:TGTDXTDS r4:SXDCGDTC r5:CTTCCDTD r6:GDSGGTSX
#282 Lv13 T12 [combat] reply={"m":1} -> move 1 | tok=996p(384c)+5o 492ms
  r0:GGTTCGSC r1:XSCTGXGD r2:SSDGSXSS r3:TGGTDCSC r4:SXSSTDDC r5:CTTCGGDD r6:GDSGGTSX
#283 Lv13 T13 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=954p(384c)+9o 454ms
  r0:GGTTCSTS r1:XSCTGGDC r2:SSDGSXDD r3:TGGTDXGS r4:SXSSTCGC r5:CTTCGGDC r6:GDSGGTSX
#284 Lv13 T14 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=945p(384c)+9o 412ms
  r0:GDSCCSTS r1:XGTTGGDC r2:SSCTSXDD r3:TSDGDXGS r4:XGGTTCGC r5:CTTCGGDC r6:GDSGGTSX
#285 Lv13 T15 [combat] reply={"m":1,"t":1} -> tmove 1 1 | tok=973p(384c)+9o 596ms
  r0:GCXGXCTS r1:XDSTCSDC r2:SGTGSXDD r3:TSGDDXGS r4:XSDCTCGC r5:CTTDGGDC r6:GDSGGTSX
#286 Lv13 T16 [combat] reply={"m":2} -> move 2 | tok=949p(384c)+5o 386ms
  r0:GCCDTCTS r1:XCDGCSDC r2:SDSTSXDD r3:TSTDDXGS r4:XSDCTCGC r5:CTTDGGDC r6:GDSGGTSX
#287 Lv13 T17 [combat] reply={"m":0} -> move 0 | tok=918p(384c)+5o 606ms
  r0:GSCXCCTS r1:GCSDTSDC r2:XGXGCXDD r3:TTCTSXGS r4:XSDCTCGC r5:CTTDGGDC r6:GDSGGTSX
#288 Lv13 T18 [combat] reply={"m":0} -> move 0 | tok=942p(384c)+5o 822ms
  r0:GSXGSTCS r1:GCSDTSGC r2:XGXGCXCD r3:TTCTSXGS r4:XSDCTCGC r5:CTTDGGDC r6:GDSGGTSX
#289 Lv13 T19 [combat] reply={"m":2} -> move 2 | tok=949p(384c)+5o 449ms
  r0:GSXGSTGS r1:GCSDTTSG r2:XGXGCGDD r3:TTCTSTGS r4:XSDCTCGC r5:CTTDGGDC r6:GDSGGTSX
#290 Lv13 T20 [combat] reply={"m":1} -> move 1 | tok=979p(384c)+5o 402ms
  r0:GSXGSSGS r1:GCSDTXSG r2:XGXGCGDD r3:TTCTSXGS r4:XSDCTCGC r5:CTTDGGDC r6:GDSGGTSX
#291 Lv13 T21 [combat] reply={"m":3} -> move 3 | tok=985p(384c)+5o 510ms
  r0:GSXGCTCX r1:GCSDTXGG r2:XGXGCGDD r3:TTCTSXGS r4:XSDCTCGC r5:CTTDGGDC r6:GDSGGTSX
#292 Lv13 T22 [combat] reply={"m":0} -> move 0 | tok=923p(384c)+5o 394ms
  r0:GSXGCSCX r1:GCSDTTDX r2:XGXGCXDG r3:TTCTSDSD r4:XSDCTXXS r5:CTTDGGDC r6:GDSGGTSX
#293 Lv13 T22 [bounty_draft] reply={"p":0} -> pick 0 | tok=748p(384c)+5o 497ms
#294 Lv14 T01 [combat] reply={"m":3} -> move 3 | tok=981p(384c)+5o 402ms
  r0:SXXCTDXG r1:SDDSSXSS r2:GCCSGGDS r3:DTSGTTDX r4:GXTSXGCT r5:DTXCDXST r6:TSSDTXGC
#295 Lv14 T02 [combat] reply={"t":2,"m":5} -> tmove 2 5 | tok=957p(384c)+9o 422ms
  r0:SSTXTXXG r1:SXXDTDSS r2:GCCSSXDS r3:DTGGTTDX r4:GXTCXGCT r5:DTXCDXST r6:TSSDTXGC
#296 Lv14 T03 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=919p(384c)+9o 494ms
  r0:SDTSTDXG r1:SSTDTCSS r2:GCCSSGDS r3:DTGGTXDX r4:GXTCGDCT r5:DTXCDXST r6:TSSDTTGC
#297 Lv14 T04 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=940p(384c)+9o 578ms
  r0:GTXCCDXG r1:SDSGTCSS r2:GCGDTGDS r3:DCCSSXDX r4:GXDCTDCT r5:DTXCDXST r6:TSSDTTGC
#298 Lv14 T05 [combat] reply={"m":2} -> move 2 | tok=944p(384c)+5o 401ms
  r0:GTXTDCXG r1:SDSGTTSS r2:GCGDTGGS r3:DCCSSXDX r4:GXDCTDCT r5:DTXCDXST r6:TSSDTTGC
#299 Lv14 T06 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=1016p(384c)+9o 395ms
  r0:GTXGXCCG r1:SDXGTDXS r2:GCSSDCSS r3:DCGCCSDX r4:GXDGDCCT r5:DTXDTTST r6:TSSDTTGC
#300 Lv14 T07 [combat] reply={"t":2,"m":3} -> tmove 2 3 | tok=959p(384c)+9o 506ms
  r0:GTGDDCTG r1:SDXTSGDG r2:GCDTGDCS r3:DCSCXDXX r4:GXGGXSCT r5:DTSCTCST r6:TSSCDCGC
#301 Lv14 T08 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=997p(384c)+9o 472ms
  r0:GTGDXXDX r1:SDXTDXDG r2:GCDTSCTD r3:DCSCDDCS r4:GXGGXSCT r5:DTSCTCST r6:TSSCDCGC
#302 Lv14 T09 [combat] reply={"m":2} -> move 2 | tok=1057p(384c)+5o 427ms
  r0:GTGCDTGD r1:SDXDDXDG r2:GCDCSCTD r3:DCSCDDCS r4:GXGGXSCT r5:DTSCTCST r6:TSSCDCGC
#303 Lv14 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=953p(384c)+9o 495ms
  r0:GXTCCTGD r1:STGSDXDG r2:GCXTSCTD r3:DCSTDDCS r4:GXGGXSCT r5:DTSCTCST r6:TSSCDCGC
#304 Lv14 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=896p(384c)+9o 537ms
  r0:GXTCCTDD r1:STGSDXTG r2:GCCTSTGD r3:DCTTDDGS r4:GXGGXSDT r5:DTXCTCST r6:TSGCDCGC
#305 Lv14 T12 [combat] reply={"m":1} -> move 1 | tok=863p(384c)+5o 436ms
  r0:GXTCCGTG r1:STGSDGDG r2:GCCTSCXD r3:DCTTDDGS r4:GXGGXSDT r5:DTXCTCST r6:TSGCDCGC
#306 Lv14 T13 [combat] reply={"m":4} -> move 4 | tok=996p(384c)+5o 521ms
  r0:GGCTCGTG r1:SXTSDGDG r2:GTGCSCXD r3:DCCGDDGS r4:XCTCXSDT r5:DTXSCCST r6:TSGCDCGC
#307 Lv14 T14 [combat] reply={"m":2} -> move 2 | tok=972p(384c)+5o 473ms
  r0:XGTSCXCG r1:SGDTCGTG r2:GXCSDGDD r3:DTGGSCXS r4:XCTCXSGT r5:DTXSCCST r6:TSGCDCGC
#308 Lv14 T15 [combat] reply={"m":3} -> move 3 | tok=954p(384c)+5o 393ms
  r0:XGTSSGDD r1:SGDTCTCS r2:GXCSCDTD r3:DTGGSXXS r4:XCTCXGGT r5:DTXSCGST r6:TSGCDSGC
#309 Lv14 T16 [combat] reply={"m":1,"t":0} -> tmove 0 1 | tok=983p(384c)+9o 423ms
  r0:XGTXTGTC r1:SGDDSTDS r2:GXCGSGDD r3:DTGTCTCS r4:XCTSCDTT r5:DTXTSGGT r6:TSGGDGGC
#310 Lv14 T17 [combat] reply={"m":0} -> move 0 | tok=913p(384c)+5o 477ms
  r0:XTGCTGTC r1:STTXSTDS r2:XSDDSGDD r3:DGCGCTCS r4:XTGTCDTT r5:DCXSSGGT r6:TSGGDGGC
#311 Lv14 T18 [combat] reply={"m":3} -> move 3 | tok=894p(384c)+5o 410ms
  r0:XTSSTTCC r1:STGCCGDS r2:XSTXSGDD r3:DGDDSTCS r4:XTCGCDTT r5:DCGTCGGT r6:TSXSSDGC
#312 Lv14 T19 [combat] reply={"m":7} -> move 7 | tok=969p(384c)+5o 385ms
  r0:XTDCSTCC r1:GCSGSGDS r2:CTGCCGDD r3:GGTXSTCS r4:DTDDSDTT r5:DCCGCGGT r6:TXGTCDGC
#313 Lv14 T20 [combat] reply={"m":0,"t":0} -> tmove 0 0 | tok=1011p(384c)+9o 525ms
  r0:XGSCDTSC r1:GTDCTTCS r2:CCSGCGDD r3:GTGCXGDS r4:DGTXDTCT r5:DTDDSDTT r6:TXGTCDGC
#314 Lv14 T21 [combat] reply={"m":5,"t":0} -> tmove 0 5 | tok=1130p(384c)+9o 499ms
  r0:XGSDDTSC r1:GTDGTTCS r2:CCSCGGDD r3:GTGGXGDS r4:DGTSDTCT r5:DTDDSDTT r6:TXGTCDGC
#315 Lv14 T22 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=995p(384c)+9o 492ms
  r0:XGSCXGSC r1:GTSDDGCS r2:CCDGTXDD r3:GTSCXGDS r4:DGTSDTCT r5:DTDDSDTT r6:TXGTCDGC
#316 Lv14 T23 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=998p(384c)+9o 460ms
  r0:XGTSCDSX r1:GTSCXDSC r2:CCSDDGCS r3:GTDGTGDD r4:DGSCXXDS r5:DTTSSGCT r6:TXGTCDGC
#317 Lv14 T24 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=954p(384c)+9o 418ms
  r0:XGTTDDXT r1:GTSSCDDX r2:CCSCXTXC r3:GTDGTGCS r4:DGSCXDDS r5:DTTSSXCT r6:TXGTCDGC
#318 Lv14 T25 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=890p(384c)+9o 496ms
  r0:XGCTDDGT r1:GTGSCDGD r2:CCDCXTXC r3:GTTGTGCS r4:DGDCXDDS r5:DTTSSXCT r6:TXGTCDGC
#319 Lv14 T26 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=834p(384c)+9o 407ms
  r0:GGCTDDGT r1:CXTTCDGD r2:TSDSXTXC r3:XTDGTGCS r4:GTTCXDDS r5:DGDSSXCT r6:DXGTCDGC
#320 Lv14 T27 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=889p(384c)+9o 458ms
  r0:GCDGDDGT r1:CSCTCDGD r2:SDDSXTXC r3:XXDGTGCS r4:XXTCXDDS r5:DTDSSXCT r6:DXGTCDGC
#321 Lv14 T28 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=943p(384c)+9o 691ms
  r0:GXXGDDGT r1:TGDTCDGD r2:GXCSXTXC r3:SXGGTGCS r4:XCGCXDDS r5:XSTSSXCT r6:DTGTCDGC
#322 Lv14 T29 [combat] reply={"m":2} -> move 2 | tok=1095p(384c)+5o 417ms
  r0:GXCTGDGT r1:TGXGDDGD r2:GXGTCTXC r3:SXXSXGCS r4:XCXGTDDS r5:XTDCXXCT r6:DTCTCDGC
#323 Lv14 T29 [bounty_draft] reply={"p":0} -> pick 0 | tok=759p(384c)+5o 389ms
#324 Lv15 T01 [combat] reply={"m":12,"t":1} -> tmove 1 12 | tok=1285p(512c)+9o 422ms
  r0:TDXGDCGG r1:SGCGSDCX r2:SGGSGXGX r3:TDSCSSXC r4:CGTCCXGX r5:SGCGCDXC r6:XSXSDGXG
#325 Lv15 T02 [combat] reply={"m":4} -> move 4 | tok=1177p(384c)+5o 482ms
  r0:TDXGDSGS r1:SGCGSDXS r2:SGGSGCXG r3:TDSCSDDX r4:CGTCCXGX r5:SGCGCSCC r6:XSXSDDGC
#326 Lv15 T03 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=1174p(384c)+9o 401ms
  r0:TCCXDSCS r1:SDXGDSGS r2:SGCSGDXG r3:TDSCTCXX r4:CGTCCXGX r5:SGCGCSCC r6:XSXSDDGC
#327 Lv15 T04 [combat] reply={"m":0} -> move 0 | tok=1054p(384c)+5o 401ms
  r0:TCSSXDCD r1:SDCTSDCT r2:SGCGGSGS r3:TDSSGSXG r4:CGTCTDGX r5:SGCGCSCC r6:XSXSDDGC
#328 Lv15 T05 [combat] reply={"m":6} -> move 6 | tok=1098p(384c)+5o 480ms
  r0:TDDTGDCD r1:SSTSXDCT r2:SDTTSSGS r3:TDSSGSXG r4:CGTCTDGX r5:SGCGCSCC r6:XSXSDDGC
#329 Lv15 T06 [combat] reply={"m":5} -> move 5 | tok=998p(384c)+5o 590ms
  r0:TDCGXTCD r1:SSTTGDCT r2:SDXSXDGS r3:TDTTGSXG r4:CGCCTDGX r5:SGCGCSCC r6:XSXSDDGC
#330 Lv15 T07 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=984p(384c)+9o 574ms
  r0:GCTCSTCD r1:TGGTXDCT r2:SCCGGDGS r3:TDTTXSXG r4:GXXSGDGX r5:SGCGCSCC r6:XSXSDDGC
#331 Lv15 T08 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=1046p(384c)+9o 444ms
  r0:GCTGDDTD r1:TGGCSGST r2:SCCTXGTD r3:TDTGGSSG r4:GXXTXTCD r5:SGCGGDGT r6:XSXSDTDC
#332 Lv15 T09 [combat] reply={"m":5} -> move 5 | tok=969p(384c)+5o 493ms
  r0:GTCTTDTD r1:TCCTSGTT r2:SGDGDDSD r3:TCXGSGTG r4:GDSDXGSD r5:SGTXGSCT r6:XSXSGTGC
#333 Lv15 T10 [combat] reply={"m":2} -> move 2 | tok=934p(384c)+5o 399ms
  r0:GTCTDSXT r1:TCCTXXGD r2:SGDGCGDT r3:TCXGTCGG r4:GDSDSDGD r5:SGTXGSCT r6:XSXSGTGC
#334 Lv15 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=861p(384c)+9o 504ms
  r0:GTCTDSGT r1:TCCTXXSD r2:SGDGCDGT r3:TCXGTCCG r4:GDSDSDXD r5:SGTXGSCT r6:XSXSGTGC
#335 Lv15 T12 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=957p(384c)+9o 580ms
  r0:TGCDGTGT r1:CSGSDCSX r2:TDXGTDXX r3:SSTTSDCG r4:CGCGGCGS r5:TSXTDTGX r6:TXSGCGTS
#336 Lv15 T13 [combat] reply={"m":2} -> move 2 | tok=935p(384c)+5o 478ms
  r0:TGCDGCCT r1:CSGSCSSX r2:TDXGTXGX r3:SSTTSTGC r4:CGCGGCSS r5:TSXTDTXX r6:TXSGCGTS
#337 Lv15 T14 [combat] reply={"m":2,"t":0} -> tmove 0 2 | tok=1030p(384c)+9o 421ms
  r0:TGSCCSCT r1:CSCDGCSX r2:TDGSCSGX r3:SSXGSXGC r4:CGCGGCSS r5:TSXTDTXX r6:TXSGCGTS
#338 Lv15 T15 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=971p(384c)+9o 479ms
  r0:TGSSTXGT r1:CSCDGSSX r2:TDGSCSGX r3:SSXGSXGC r4:CGCGGCSS r5:TSXTDTXX r6:TXSGCGTS
#339 Lv15 T16 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=988p(384c)+9o 411ms
  r0:TCXDXDGT r1:CGXCTXSX r2:TDGDGSGX r3:SSXGCXGC r4:CGCGGCSS r5:TSXTDTXX r6:TXSGCGTS
#340 Lv15 T17 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=962p(384c)+9o 503ms
  r0:TDTGDCXT r1:CCTGCDGS r2:TGCDTSDX r3:SDXXGXSC r4:CSCGCCSS r5:TSXTDTXX r6:TXSGCGTS
#341 Lv15 T18 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=989p(384c)+9o 394ms
  r0:TDTGDCTT r1:CCTGCDGS r2:TGCDTDCX r3:SDXXGXXC r4:CSCGCCGS r5:TSXTDTXX r6:TXSGCGTS
#342 Lv15 T19 [combat] reply={"m":8} -> move 8 | tok=1064p(384c)+5o 475ms
  r0:DXDGGSTT r1:SDTGDCTS r2:DGTDCDGX r3:SDXGTDCC r4:CSCGCCGS r5:TSXTDTXX r6:TXSGCGTS
#343 Lv15 T20 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=945p(384c)+9o 407ms
  r0:SXDGGSXS r1:XSTGDSTT r2:GGTDCCTS r3:SDXGTDGX r4:CSCGCDGS r5:TSXTDTXX r6:TXSGCGTS
#344 Lv15 T21 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=931p(384c)+9o 530ms
  r0:SSDGGSXS r1:GCTGDSTT r2:GTTDCCTS r3:DCXGTDGX r4:CSCGCDGS r5:TGXTDTXX r6:TXSGCGTS
#345 Lv15 T22 [combat] reply={"m":1} -> move 1 | tok=981p(384c)+5o 463ms
  r0:TDTGGSXS r1:SSXGDSTT r2:GCGDCCTS r3:GTTGTDGX r4:DSDGCDGS r5:TGTTDTXX r6:TSTGCGTS
#346 Lv15 T23 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=972p(384c)+9o 503ms
  r0:TDTGGSXS r1:SSXSDSTT r2:GCDGCCTS r3:GTTXTDGX r4:DSDDCDGS r5:TGTTDTXX r6:TSTGCGTS
#347 Lv15 T24 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=952p(384c)+9o 392ms
  r0:TDGDCGXS r1:SSDGGSTT r2:GCXSDSTS r3:GTCGCCGX r4:DSTXTDGS r5:TGXTCTXX r6:TSDGCGTS
#348 Lv15 T25 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=979p(384c)+9o 399ms
  r0:TSXSGSXS r1:SSGTCGTT r2:GCXGGSTS r3:GTGSDSGX r4:DSTXTDGS r5:TGXTCTXX r6:TSDGCGTS
#349 Lv15 T26 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=930p(384c)+9o 406ms
  r0:TSXSTSDG r1:SSGTGSDS r2:GCXGCCXS r3:GTGSDCTX r4:DSTXTDGS r5:TGXTCTXX r6:TSDGCGTS
#350 Lv15 T27 [combat] reply={"m":2} -> move 2 | tok=868p(384c)+5o 476ms
  r0:TSXSTSDG r1:SSGTGSDT r2:GCXGCCXS r3:GTGSDCTG r4:DSTXTDGX r5:TGXTCTXX r6:TSDGCGTS
#351 Lv15 T28 [combat] reply={"m":9} -> move 9 | tok=1009p(384c)+5o 442ms
  r0:TDSSCSDG r1:SSXSTSDT r2:GCSTGCXS r3:GTGGCCTG r4:DSGSDDGX r5:TGXXCTXX r6:TSDGCGTS
#352 Lv15 T29 [combat] reply={"m":1} -> move 1 | tok=850p(384c)+5o 472ms
  r0:SGXDSSDG r1:TDGSGDDT r2:GCDTGGXS r3:GTXTDCTG r4:DSCGCCGX r5:TGXSTDXX r6:TSDXDTTS
#353 Lv15 T30 [combat] reply={"m":9} -> move 9 | tok=986p(384c)+5o 491ms
  r0:SGXDXDCS r1:TDGGSGDT r2:GCDDXGDG r3:GTXTGDSC r4:DSGTDCTG r5:TGXSTDXT r6:TSDXDTTS
#354 Lv15 T31 [combat] reply={"m":5} -> move 5 | tok=901p(384c)+5o 403ms
  r0:SGXDDXCS r1:TDGGTSCT r2:GCDDCGDG r3:GTXTSSDC r4:DSGTXDSG r5:TGXSSCTT r6:TSDXXDXS
#355 Lv15 T32 [combat] reply={"m":1} -> move 1 | tok=918p(384c)+5o 376ms
  r0:SGTGXSGS r1:TDXDDCTT r2:GCDXTXCG r3:GTXDTSSC r4:DSGTCGTG r5:TGXTXTCT r6:TSDSSCCS
#356 Lv15 T33 [combat] reply={"m":3} -> move 3 | tok=988p(384c)+5o 382ms
  r0:SDSDSSGS r1:TGTGXCTT r2:GCXXTXCG r3:GTXDTSSC r4:DSGTCGTG r5:TGXTXTCT r6:TSDSSCCS
#357 Lv15 T34 [combat] reply={"t":2,"m":3} -> tmove 2 3 | tok=951p(384c)+9o 423ms
  r0:SDTTXSGS r1:TGSDSSTT r2:GCTGTCCG r3:GTXDTSSC r4:DSGTCGTG r5:TGXTXTCT r6:TSDSSCCS
#358 Lv15 T35 [combat] reply={"m":5} -> move 5 | tok=896p(384c)+5o 479ms
  r0:SDTTXGSS r1:TGSDSXGS r2:GCTGTDTT r3:GTXDTCSG r4:DSGTCGTG r5:TGXTXTCT r6:TSDSSCCS
#359 Lv15 T36 [combat] reply={"t":2,"m":6} -> tmove 2 6 | tok=943p(384c)+9o 459ms
  r0:SDDGCCXS r1:TGTTCGSS r2:GCSDXXGT r3:GTTGSDTG r4:DSXDTCSG r5:TGGTTGTT r6:TDXTXTCS
#360 Lv15 T37 [combat] reply={"t":2,"m":8} -> tmove 2 8 | tok=949p(384c)+9o 468ms
  r0:SDDTTGGX r1:TGTGCCXG r2:GCSTCGST r3:GTTDXXGT r4:DSXGSDTG r5:TGGDTCSG r6:TDXTXGCS
#361 Lv15 T38 [combat] reply={"t":2,"m":5} -> tmove 2 5 | tok=968p(384c)+9o 482ms
  r0:SDDTCCDC r1:TGTGTGGT r2:GCSTCCXS r3:GTTDCGSC r4:DSXGSDGT r5:TGGDTCSX r6:TDXTXGCS
```

</details>
