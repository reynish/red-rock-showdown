# Game 02 · BULWARK (Tank) — DEFEAT @ LV 15

- **Agent:** `BULWARK` (Tank persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 15** (`defeat`, Level `15/15`, Stage `3`)
- **Final Hero:** LV `15` | HP `0/300` | SHD `0` | ATK `38` | Mult `1.9x`
- **Final Powers (3/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] TAKE COVER` (T2 cactus, 10g) · `[2] QUICK DRAW` (T2 star, 10g)
- **Bounties Picked (12):** `bandolier_charge`, `iron_sights`, `saloon_tonic`, `saloon_tonic`, `iron_sights`, `saloon_tonic`, `bandolier_charge`, `bandolier_charge`, `bandolier_charge`, `bandolier_charge`, `saloon_tonic`, `bandolier_charge`
- **Combat Telemetry:** `252` swaps | `79` extra turns | `4564` dmg dealt | `1412` dmg taken
- **LLM Usage & Timing:** `266` decisions (`0` fallbacks) | Prompt `246,058` tok (Cached `101,760` tok, `41.4%`) | Completion `1,734` tok | Total `247,792` tok | `136.08s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 2` — (1,1-1,2) 5C +TURN | +1 EXTRA TURN |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 7` — (4,6-4,7) 3X ~18dmg+3T | Dealt 18 dmg; Took 10 dmg |
| 3 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 0` — (0,2-0,3) 3S | Took 10 dmg |
| 4 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 5` — (1,5-1,6) 3S | Took 12 dmg |
| 5 | 1 | `combat` | 148/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `tmove 0 5` — (4,4-4,5) 4S +TURN | +1 EXTRA TURN |
| 6 | 1 | `combat` | 148/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 6` — (2,4-3,4) 4D +TURN | +1 EXTRA TURN |
| 7 | 1 | `combat` | 148/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `tmove 0 3` — (2,6-3,6) 3X ~18dmg | Dealt 18 dmg |
| 8 | 1 | `combat` | 148/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 32/68hp | `tmove 0 0` — (0,2-1,2) 3D | (0,2-1,2) 3D |
| 9 | 1 | `combat` | 148/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 32/68hp | `move 0` — (0,2-0,3) 3C | (0,2-0,3) 3C |
| 10 | 1 | `combat` | 148/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 32/68hp | `tmove 0 1` — (2,2-2,3) 4S +TURN | +1 EXTRA TURN |
| 11 | 1 | `combat` | 148/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 32/68hp | `tmove 0 3` — (3,3-3,4) 3X ~18dmg | Dealt 18 dmg; Took 38 dmg |
| 12 | 1 | `combat` | 110/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 14/68hp | `move 0` — (0,4-1,4) 3D | (0,4-1,4) 3D |
| 13 | 1 | `combat` | 110/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 14/68hp | `move 5` — (4,1-4,2) 3S | (4,1-4,2) 3S |
| 14 | 1 | `combat` | 110/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 14/68hp | `move 0` — (2,1-3,1) 3T | (2,1-3,1) 3T |
| 15 | 1 | `combat` | 110/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 14/68hp | `move 5` — (3,4-4,4) 4X ~26dmg +TURN | Dealt 14 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 16 | 1 | `bounty_draft` | 110/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 2 (HP 110->155) |
| 17 | 2 | `combat` | 155/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 8` — (4,1-4,2) 4X ~29dmg +TURN | Dealt 29 dmg; +1 EXTRA TURN |
| 18 | 2 | `combat` | 155/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 58/87hp | `move 8` — (3,3-3,4) 5S +TURN | +1 EXTRA TURN |
| 19 | 2 | `combat` | 155/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 58/87hp | `move 0` — (0,3-0,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg |
| 20 | 2 | `combat` | 155/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 20/87hp | `move 10` — (5,2-6,2) 4T +TURN | +1 EXTRA TURN |
| 21 | 2 | `combat` | 155/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 20/87hp | `move 1` — (2,3-2,4) 3X ~20dmg | Dealt 20 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 22 | 2 | `bounty_draft` | 155/180hp 20atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 3 (HP 155->180) |
| 23 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 7` — (3,5-3,6) 5S +TURN | +1 EXTRA TURN |
| 24 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 0` — (1,2-2,2) 5C +TURN | Dealt 29 dmg; +1 EXTRA TURN |
| 25 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 48/77hp · [1]DUST DRIFTER 77/77hp | `move 4` — (2,1-3,1) 6S +TURN | +1 EXTRA TURN |
| 26 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 48/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 1` — (1,3-1,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; Took 11 dmg |
| 27 | 3 | `combat` | 169/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 1` — (2,4-2,5) 3X ~24dmg | Dealt 2 dmg; KO'd DUST DRIFTER |
| 28 | 3 | `combat` | 169/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 1` — (3,3-4,3) 3S | Dealt 42 dmg; +1 EXTRA TURN |
| 29 | 3 | `combat` | 169/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 35/77hp | `tmove 1 0` — (0,5-0,6) 3X ~24dmg | Dealt 24 dmg |
| 30 | 3 | `combat` | 169/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 11/77hp | `tmove 1 0` — (0,0-0,1) 3T | (0,0-0,1) 3T |
| 31 | 3 | `combat` | 169/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 11/77hp | `move 5` — (4,0-5,0) 3S | (4,0-5,0) 3S |
| 32 | 3 | `combat` | 169/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 11/77hp | `tmove 1 1` — (1,3-2,3) 3X ~24dmg | Dealt 11 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 33 | 3 | `bounty_draft` | 169/180hp 24atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 4 (HP 169->210) |
| 34 | 4 | `combat` | 210/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `move 0` — (0,4-1,4) 4S +TURN | +1 EXTRA TURN |
| 35 | 4 | `combat` | 210/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `move 3` — (2,4-3,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 36 | 4 | `combat` | 210/210hp 24atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `move 4` — (3,2-3,3) 5D +TURN | +1 EXTRA TURN |
| 37 | 4 | `combat` | 210/210hp 24atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `move 8` — (4,2-5,2) 5X ~46dmg+3T +TURN | Dealt 46 dmg; +1 EXTRA TURN |
| 38 | 4 | `combat` | 210/210hp 24atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 52/98hp · [1]DUST DRIFTER 81/81hp | `move 4` — (4,1-5,1) 3S | Took 12 dmg |
| 39 | 4 | `combat` | 198/210hp 24atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 52/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,3-1,3) 3T | (0,3-1,3) 3T |
| 40 | 4 | `combat` | 198/210hp 24atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 52/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 2` — (0,2-1,2) 4C +TURN | +1 EXTRA TURN |
| 41 | 4 | `combat` | 198/210hp 24atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 52/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (1,4-2,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; Took 12 dmg |
| 42 | 4 | `combat` | 186/210hp 24atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 6/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,2-1,2) 3X ~24dmg | Dealt 6 dmg; KO'd CATTLE RUSTLER |
| 43 | 4 | `combat` | 186/210hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 81/81hp | `move 11` — (4,5-4,6) 3T | (4,5-4,6) 3T |
| 44 | 4 | `combat` | 186/210hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 1` — (2,1-2,2) 3S | (2,1-2,2) 3S |
| 45 | 4 | `combat` | 186/210hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 81/81hp | `move 0` — (1,2-2,2) 3X ~24dmg+3G +3gold | Cast SNAP SHOT; Dealt 70 dmg; +1 EXTRA TURN |
| 46 | 4 | `combat` | 186/210hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 11/81hp | `tmove 1 0` — (1,4-2,4) 3T+3C | Cast SNAP SHOT; Dealt 11 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 47 | 4 | `bounty_draft` | 186/210hp 24atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 5 (HP 186->240) |
| 48 | 5 | `combat` | 240/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 8` — (4,3-5,3) 3T | Took 14 dmg |
| 49 | 5 | `combat` | 226/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 3` — [target 1] (3,1-3,2) 3X ~24dmg | Targeted [1] CATTLE RUSTLER; Dealt 24 dmg; +1 EXTRA TURN |
| 50 | 5 | `combat` | 226/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 79/103hp | `tmove 1 1` — (2,4-3,4) 3X ~24dmg | Cast SNAP SHOT; Dealt 70 dmg; Took 31 dmg |
| 51 | 5 | `combat` | 195/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 9/103hp | `tmove 1 2` — (1,6-2,6) 3X ~24dmg | Dealt 9 dmg; KO'd CATTLE RUSTLER |
| 52 | 5 | `combat` | 195/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 141/141hp | `move 4` — (1,4-2,4) 4C +TURN | +1 EXTRA TURN |
| 53 | 5 | `combat` | 195/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 141/141hp | `move 2` — (2,3-3,3) 3G+3T FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg |
| 54 | 5 | `combat` | 195/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 95/141hp | `move 0` — (0,5-0,6) 3S | Took 15 dmg |
| 55 | 5 | `combat` | 180/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 95/141hp | `move 5` — (1,6-2,6) 4T +TURN | +1 EXTRA TURN |
| 56 | 5 | `combat` | 180/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 95/141hp | `move 7` — (5,4-6,4) 3D | (5,4-6,4) 3D |
| 57 | 5 | `combat` | 180/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 95/141hp | `move 1` — (1,3-2,3) 4C +TURN | +1 EXTRA TURN |
| 58 | 5 | `combat` | 180/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 95/141hp | `move 8` — (6,3-6,4) 3G +3gold | (6,3-6,4) 3G +3gold |
| 59 | 5 | `combat` | 180/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 95/141hp | `tmove 0 3` — (4,2-4,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg |
| 60 | 5 | `combat` | 180/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 49/141hp | `tmove 0 3` — (2,3-2,4) 3T | Took 15 dmg |
| 61 | 5 | `combat` | 165/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 49/141hp | `move 4` — (2,2-3,2) 3D | Dealt 34 dmg; Took 15 dmg |
| 62 | 5 | `combat` | 150/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 15/141hp | `move 0` — (1,4-1,5) 3C | (1,4-1,5) 3C |
| 63 | 5 | `combat` | 150/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 15/141hp | `move 5` — (4,5-4,6) 4G +TURN +4gold | +1 EXTRA TURN |
| 64 | 5 | `combat` | 150/240hp 24atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 15/141hp | `move 0` — (1,2-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 15 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 65 | 5 | `power_draft` | 150/240hp 24atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 1` — Drafted TAKE COVER (T2 cactus) | Drafted TAKE COVER (T2 cactus); Started Lv 6 (HP 150->198) |
| 66 | 6 | `combat` | 198/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 2` — (2,1-2,2) 4G +TURN +4gold | +1 EXTRA TURN |
| 67 | 6 | `combat` | 198/240hp 24atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 6` — (3,1-4,1) 5D +TURN | Dealt 29 dmg; +1 EXTRA TURN |
| 68 | 6 | `combat` | 198/240hp 24atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10) | [0]*DUST OUTLAW 84/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 4` — (4,4-4,5) 3C +3cactus | Took 14 dmg |
| 69 | 6 | `combat` | 184/240hp 24atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 3/10) | [0]*DUST OUTLAW 84/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 4` — (3,3-3,4) 3C +3cactus | (3,3-3,4) 3C +3cactus |
| 70 | 6 | `combat` | 184/240hp 24atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 9/10) | [0]*DUST OUTLAW 84/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 0` — (0,3-1,3) 3D | (0,3-1,3) 3D |
| 71 | 6 | `combat` | 184/240hp 24atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 9/10) | [0]*DUST OUTLAW 84/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `move 8` — (3,2-4,2) 3T | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 72 | 6 | `combat` | 164/240hp 24atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 9/10) | [0]*DUST OUTLAW 84/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 1` — (1,1-2,1) 4S +TURN | +1 EXTRA TURN |
| 73 | 6 | `combat` | 164/240hp 24atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 9/10) | [0]*DUST OUTLAW 84/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 2` — (3,2-3,3) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 61 HP; Blocked 14 dmg |
| 74 | 6 | `combat` | 225/240hp +26shd 24atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 2/10) | [0]*DUST OUTLAW 84/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 6` — (3,0-4,0) 3C +3cactus | (3,0-4,0) 3C +3cactus |
| 75 | 6 | `combat` | 225/240hp +26shd 24atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 5/10) | [0]*DUST OUTLAW 84/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `move 4` — (4,4-4,5) 3S | Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 76 | 6 | `combat` | 225/240hp +6shd 24atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 5/10) | [0]*DUST OUTLAW 84/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 1` — (4,3-4,4) 3C +3cactus | Took 8 dmg (6 blocked) |
| 77 | 6 | `combat` | 217/240hp 24atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 8/10) | [0]*DUST OUTLAW 84/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 0` — (0,1-1,1) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 23 HP |
| 78 | 6 | `combat` | 240/240hp +40shd 24atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 1/10) | [0]*DUST OUTLAW 84/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 3` — (2,0-3,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg |
| 79 | 6 | `combat` | 240/240hp +40shd 24atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 1/10) | [0]*DUST OUTLAW 38/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 2` — (3,2-3,3) 3C +3cactus | Blocked 14 dmg |
| 80 | 6 | `combat` | 240/240hp +26shd 24atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 4/10) | [0]*DUST OUTLAW 38/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `move 3` — (4,1-4,2) 4T +TURN | Dealt 29 dmg; +1 EXTRA TURN |
| 81 | 6 | `combat` | 240/240hp +26shd 24atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 4/10) | [0]*DUST OUTLAW 9/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 1` — (0,5-1,5) 3C +3cactus | Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 82 | 6 | `combat` | 240/240hp +6shd 24atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 7/10) | [0]*DUST OUTLAW 9/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 3` — (3,1-3,2) 4D +TURN | Cast TAKE COVER; +1 EXTRA TURN |
| 83 | 6 | `combat` | 240/240hp +46shd 24atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10) | [0]*DUST OUTLAW 9/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 2` — (1,3-2,3) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 9 dmg; KO'd DUST OUTLAW; +1 EXTRA TURN |
| 84 | 6 | `combat` | 240/240hp +46shd 24atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10) | [1]*DUST DRIFTER 90/90hp | `move 0` — (0,2-1,2) 3S | (0,2-1,2) 3S |
| 85 | 6 | `combat` | 240/240hp +46shd 24atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10) | [1]*DUST DRIFTER 90/90hp | `move 0` — (0,4-0,5) 3D | (0,4-0,5) 3D |
| 86 | 6 | `combat` | 240/240hp +46shd 24atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10) | [1]*DUST DRIFTER 90/90hp | `tmove 1 1` — (3,5-4,5) 3T | Dealt 29 dmg; Blocked 12 dmg |
| 87 | 6 | `combat` | 240/240hp +34shd 24atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10) | [1]*DUST DRIFTER 61/90hp | `tmove 1 9` — (4,3-4,4) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; +1 EXTRA TURN |
| 88 | 6 | `combat` | 240/240hp +34shd 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [1]*DUST DRIFTER 15/90hp | `tmove 1 6` — (5,2-6,2) 3C +3cactus | (5,2-6,2) 3C +3cactus |
| 89 | 6 | `combat` | 240/240hp +34shd 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [1]*DUST DRIFTER 15/90hp | `tmove 1 0` — (1,1-2,1) 3D | Blocked 12 dmg |
| 90 | 6 | `combat` | 240/240hp +22shd 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [1]*DUST DRIFTER 15/90hp | `tmove 1 8` — (5,2-5,3) 3S | Blocked 17 dmg |
| 91 | 6 | `combat` | 240/240hp +5shd 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [1]*DUST DRIFTER 15/90hp | `tmove 1 0` — (0,1-1,1) 3D | Took 9 dmg (5 blocked) |
| 92 | 6 | `combat` | 231/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [1]*DUST DRIFTER 15/90hp | `move 4` — (2,5-3,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 93 | 6 | `combat` | 231/240hp 24atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 9/10) | [1]*DUST DRIFTER 15/90hp | `tmove 1 9` — (3,4-4,4) 3X ~24dmg | Dealt 15 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 94 | 6 | `bounty_draft` | 231/240hp 24atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 9/10) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 7 (HP 231->240) |
| 95 | 7 | `combat` | 240/240hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 0` — (0,3-0,4) 3X ~28dmg | Dealt 28 dmg |
| 96 | 7 | `combat` | 240/240hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*RATTLER BANDIT 100/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 1` — (1,5-1,6) 3S+3T | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 60 dmg |
| 97 | 7 | `combat` | 180/240hp 28atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10) | [0]*RATTLER BANDIT 100/128hp (0/8) · [1]DUST OUTLAW 118/118hp (6/9) | `move 4` — (2,2-2,3) 4G+3T +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 53 dmg; +1 EXTRA TURN |
| 98 | 7 | `combat` | 180/240hp 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | [0]*RATTLER BANDIT 47/128hp (0/8) · [1]DUST OUTLAW 118/118hp (6/9) | `move 12` — (4,4-5,4) 3S | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 37 dmg |
| 99 | 7 | `combat` | 143/240hp 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | [0]*RATTLER BANDIT 47/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 3` — (1,1-2,1) 4X ~41dmg +TURN | Dealt 41 dmg; +1 EXTRA TURN |
| 100 | 7 | `combat` | 143/240hp 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | [0]*RATTLER BANDIT 6/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 7` — (4,1-5,1) 4T +TURN | +1 EXTRA TURN |
| 101 | 7 | `combat` | 143/240hp 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | [0]*RATTLER BANDIT 6/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 5` — (5,2-6,2) 3C +3cactus | (5,2-6,2) 3C +3cactus |
| 102 | 7 | `combat` | 143/240hp 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10) | [0]*RATTLER BANDIT 6/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 0` — (0,6-0,7) 3T | Took 15 dmg |
| 103 | 7 | `combat` | 128/240hp 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10) | [0]*RATTLER BANDIT 6/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 8` — (5,4-5,5) 3S | +1 EXTRA TURN |
| 104 | 7 | `combat` | 128/240hp 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10) | [0]*RATTLER BANDIT 6/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 4` — (3,1-4,1) 3S | (3,1-4,1) 3S |
| 105 | 7 | `combat` | 128/240hp 28atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 3/10) | [0]*RATTLER BANDIT 6/128hp (6/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 0` — (2,2-3,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 6 dmg; KO'd RATTLER BANDIT |
| 106 | 7 | `combat` | 128/240hp 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10) | [1]*DUST OUTLAW 118/118hp (0/9) | `move 6` — (4,5-4,6) 5T +TURN | +1 EXTRA TURN |
| 107 | 7 | `combat` | 128/240hp 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10) | [1]*DUST OUTLAW 118/118hp (0/9) | `tmove 1 1` — (3,3-3,4) 3T | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 35 dmg |
| 108 | 7 | `combat` | 93/240hp 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10) | [1]*DUST OUTLAW 118/118hp (0/9) | `move 7` — (4,2-5,2) 3C +3cactus | (4,2-5,2) 3C +3cactus |
| 109 | 7 | `combat` | 93/240hp 28atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 6/10) | [1]*DUST OUTLAW 118/118hp (3/9) | `move 3` — (2,1-3,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 53 dmg; Took 57 dmg |
| 110 | 7 | `combat` | 36/240hp 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10) | [1]*DUST OUTLAW 65/118hp (3/9) | `tmove 1 3` — (6,1-6,2) 3C +3cactus | (6,1-6,2) 3C +3cactus |
| 111 | 7 | `combat` | 36/240hp 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 9/10) | [1]*DUST OUTLAW 65/118hp (3/9) | `move 7` — (2,3-3,3) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Dealt 34 dmg; Healed 61 HP |
| 112 | 7 | `combat` | 97/240hp +40shd 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 5/10) | [1]*DUST OUTLAW 31/118hp (6/9) | `move 4` — (2,3-3,3) 3X ~28dmg | Dealt 28 dmg |
| 113 | 7 | `combat` | 97/240hp +40shd 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 5/10) | [1]*DUST OUTLAW 3/118hp (6/9) | `move 1` — (1,0-1,1) 3X ~28dmg | Dealt 3 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 114 | 7 | `bounty_draft` | 97/240hp +40shd 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 5/10) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 8 (HP 97->192) |
| 115 | 8 | `combat` | 192/270hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 4` — (5,4-5,5) 3X ~28dmg | Dealt 28 dmg; Took 17 dmg |
| 116 | 8 | `combat` | 175/270hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 112/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 0` — (3,1-4,1) 3D | (3,1-4,1) 3D |
| 117 | 8 | `combat` | 175/270hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 112/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 0` — (3,2-3,3) 3D | (3,2-3,3) 3D |
| 118 | 8 | `combat` | 175/270hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 112/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 4` — (4,1-5,1) 3C +3cactus | Took 17 dmg |
| 119 | 8 | `combat` | 158/270hp 28atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10) | [0]*DYNAMITE KID 112/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 4` — (2,5-2,6) 4D +TURN | +1 EXTRA TURN |
| 120 | 8 | `combat` | 158/270hp 28atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10) | [0]*DYNAMITE KID 112/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 6` — (3,4-4,4) 3G+3T FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 53 dmg; Took 17 dmg |
| 121 | 8 | `combat` | 141/270hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*DYNAMITE KID 59/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 1` — (2,5-2,6) 3X ~28dmg | Dealt 59 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 122 | 8 | `combat` | 141/270hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [1]*DUST OUTLAW 124/124hp (3/9) | `tmove 1 1` — (3,1-3,2) 3C +3cactus | (3,1-3,2) 3C +3cactus |
| 123 | 8 | `combat` | 141/270hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [1]*DUST OUTLAW 124/124hp (3/9) | `tmove 1 0` — (0,4-1,4) 3T | Took 16 dmg |
| 124 | 8 | `combat` | 125/270hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10) | [1]*DUST OUTLAW 124/124hp (3/9) | `tmove 1 0` — (1,2-1,3) 3S | (1,2-1,3) 3S |
| 125 | 8 | `combat` | 125/270hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10) | [1]*DUST OUTLAW 124/124hp (6/9) | `move 5` — (2,3-2,4) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 68 HP; Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 126 | 8 | `combat` | 193/270hp +20shd 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 2/10) | [1]*DUST OUTLAW 124/124hp (0/9) | `move 6` — (5,4-6,4) 3S | Blocked 16 dmg |
| 127 | 8 | `combat` | 193/270hp +4shd 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 2/10) | [1]*DUST OUTLAW 124/124hp (4/9) | `move 0` — (0,3-0,4) 3C +3cactus | (0,3-0,4) 3C +3cactus |
| 128 | 8 | `combat` | 193/270hp +4shd 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 5/10) | [1]*DUST OUTLAW 124/124hp (7/9) | `move 3` — (2,4-2,5) 3S | (2,4-2,5) 3S |
| 129 | 8 | `combat` | 193/270hp +4shd 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 5/10) | [1]*DUST OUTLAW 124/124hp (7/9) | `move 3` — (2,4-3,4) 3D | Took 31 dmg (4 blocked) |
| 130 | 8 | `combat` | 162/270hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 5/10) | [1]*DUST OUTLAW 124/124hp (7/9) | `move 4` — (3,3-3,4) 3G+3C +3gold +3cactus | Cast SNAP SHOT; Dealt 53 dmg; Took 16 dmg |
| 131 | 8 | `combat` | 146/270hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 8/10) | [1]*DUST OUTLAW 71/124hp (7/9) | `move 1` — (0,4-0,5) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 68 HP; Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 132 | 8 | `combat` | 214/270hp +20shd 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10) | [1]*DUST OUTLAW 71/124hp (0/9) | `move 8` — (5,4-5,5) 5G +TURN +5gold | +1 EXTRA TURN |
| 133 | 8 | `combat` | 214/270hp +20shd 28atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 4/10) | [1]*DUST OUTLAW 71/124hp (0/9) | `tmove 1 4` — (1,4-1,5) 5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 53 dmg; +1 EXTRA TURN |
| 134 | 8 | `combat` | 214/270hp +20shd 28atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 4/10) | [1]*DUST OUTLAW 18/124hp (0/9) | `move 4` — (2,4-3,4) 4D +TURN | Dealt 18 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 135 | 8 | `bounty_draft` | 214/270hp +20shd 28atk · [0]SNAP SHOT(T1 7/6), [1]TAKE COVER(T2 4/10) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 9 (HP 214->270) |
| 136 | 9 | `combat` | 270/270hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 1` — (2,3-2,4) 3X ~30dmg+3C +3cactus | Dealt 30 dmg; Took 17 dmg |
| 137 | 9 | `combat` | 253/270hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*DYNAMITE KID 116/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 4` — (3,4-3,5) 3C +3cactus | (3,4-3,5) 3C +3cactus |
| 138 | 9 | `combat` | 253/270hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [0]*DYNAMITE KID 116/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 12` — (6,2-6,3) 3C +3cactus | Took 34 dmg |
| 139 | 9 | `combat` | 219/270hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10) | [0]*DYNAMITE KID 116/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 5` — (3,3-4,3) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 51 HP |
| 140 | 9 | `combat` | 270/270hp +46shd 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 2/10) | [0]*DYNAMITE KID 116/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `move 7` — (2,6-3,6) 3C +3cactus | Enemy cast DYNAMITE KID: TNT TOSS; Blocked 25 dmg |
| 141 | 9 | `combat` | 270/270hp +21shd 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 5/10) | [0]*DYNAMITE KID 116/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `move 1` — (1,3-1,4) 3T | (1,3-1,4) 3T |
| 142 | 9 | `combat` | 270/270hp +21shd 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 5/10) | [0]*DYNAMITE KID 116/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `move 5` — (2,3-3,3) 3T | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 14 dmg (21 blocked) |
| 143 | 9 | `combat` | 256/270hp 30atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 5/10) | [0]*DYNAMITE KID 116/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 0` — (0,1-1,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 64 dmg; Enemy cast DYNAMITE KID: TNT TOSS; Took 42 dmg |
| 144 | 9 | `combat` | 214/270hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 5/10) | [0]*DYNAMITE KID 52/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 0` — (0,1-1,1) 3T | Took 17 dmg |
| 145 | 9 | `combat` | 197/270hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 5/10) | [0]*DYNAMITE KID 52/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 3` — (3,1-4,1) 3C +3cactus | (3,1-4,1) 3C +3cactus |
| 146 | 9 | `combat` | 197/270hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 8/10) | [0]*DYNAMITE KID 52/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 1` — (3,0-3,1) 3G+3T +3gold | Dealt 36 dmg |
| 147 | 9 | `combat` | 197/270hp 30atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 8/10) | [0]*DYNAMITE KID 16/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 2` — (3,2-4,2) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 16 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 148 | 9 | `combat` | 197/270hp 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 8/10) | [1]*RATTLER BANDIT 140/140hp (3/8) | `move 3` — (3,2-3,3) 4D +TURN | +1 EXTRA TURN |
| 149 | 9 | `combat` | 197/270hp 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 8/10) | [1]*RATTLER BANDIT 140/140hp (3/8) | `move 2` — (1,3-2,3) 3T+3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 73 HP |
| 150 | 9 | `combat` | 270/270hp +46shd 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 1/10) | [1]*RATTLER BANDIT 140/140hp (6/8) | `move 3` — (1,2-2,2) 3C +3cactus | Dealt 42 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Blocked 33 dmg |
| 151 | 9 | `combat` | 270/270hp +13shd 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 7/10) | [1]*RATTLER BANDIT 98/140hp (0/8) | `move 13` — (5,2-6,2) 3T | (5,2-6,2) 3T |
| 152 | 9 | `combat` | 270/270hp +13shd 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 7/10) | [1]*RATTLER BANDIT 98/140hp (0/8) | `move 4` — (2,1-2,2) 4X ~44dmg +TURN | Dealt 44 dmg; +1 EXTRA TURN |
| 153 | 9 | `combat` | 270/270hp +13shd 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 7/10) | [1]*RATTLER BANDIT 54/140hp (0/8) | `move 5` — (3,4-4,4) 3T | +1 EXTRA TURN |
| 154 | 9 | `combat` | 270/270hp +13shd 30atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 7/10) | [1]*RATTLER BANDIT 54/140hp (0/8) | `move 0` — (0,5-1,5) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Blocked 15 dmg |
| 155 | 9 | `combat` | 270/270hp +44shd 30atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 0/10) | [1]*RATTLER BANDIT 54/140hp (0/8) | `move 3` — (3,3-3,4) 3S+3T | (3,3-3,4) 3S+3T |
| 156 | 9 | `combat` | 270/270hp +44shd 30atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 0/10) | [1]*RATTLER BANDIT 54/140hp (3/8) | `tmove 1 3` — (3,4-4,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 54 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 157 | 9 | `bounty_draft` | 270/270hp +44shd 30atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 10 (HP 270->270) |
| 158 | 10 | `combat` | 270/270hp 32atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 8` — (3,4-3,5) 5T +TURN | +1 EXTRA TURN |
| 159 | 10 | `combat` | 270/270hp 32atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 14` — (2,3-2,4) 4G +TURN +4gold | Dealt 38 dmg; +1 EXTRA TURN |
| 160 | 10 | `combat` | 270/270hp 32atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 181/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 12` — (3,6-4,6) 3S+3C +3cactus | Took 18 dmg |
| 161 | 10 | `combat` | 252/270hp 32atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 6/10) | [0]*CANYON BRUTE 181/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 0 2` — (3,0-3,1) 3G+3C FIRE:SNAP_SHOT +3cactus | Cast SNAP SHOT; Dealt 77 dmg; Took 18 dmg |
| 162 | 10 | `combat` | 234/270hp 32atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 9/10) | [0]*CANYON BRUTE 104/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 0 0` — (1,0-1,1) 3S+3T | (1,0-1,1) 3S+3T |
| 163 | 10 | `combat` | 234/270hp 32atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 9/10) | [0]*CANYON BRUTE 104/219hp (3/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 1` — (1,2-1,3) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 36 HP |
| 164 | 10 | `combat` | 270/270hp +51shd 32atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 2/10) | [0]*CANYON BRUTE 104/219hp (3/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 0 0` — (3,4-4,4) 3T | (3,4-4,4) 3T |
| 165 | 10 | `combat` | 270/270hp +51shd 32atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 2/10) | [0]*CANYON BRUTE 104/219hp (3/10) · [1]RATTLER BANDIT 146/146hp (3/8) | `tmove 0 1` — (3,5-3,6) 3X ~32dmg | Dealt 32 dmg; Enemy cast CANYON BRUTE: HEAVY BLAST; Blocked 28 dmg |
| 166 | 10 | `combat` | 270/270hp +23shd 32atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 72/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (3/8) | `tmove 0 0` — (3,4-4,4) 3S | (3,4-4,4) 3S |
| 167 | 10 | `combat` | 270/270hp +23shd 32atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 72/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (6/8) | `tmove 0 1` — (3,5-3,6) 3D | (3,5-3,6) 3D |
| 168 | 10 | `combat` | 270/270hp +23shd 32atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 72/219hp (3/10) · [1]RATTLER BANDIT 146/146hp (6/8) | `tmove 0 10` — (6,3-6,4) 3X ~32dmg+3S | Dealt 32 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Blocked 18 dmg |
| 169 | 10 | `combat` | 270/270hp +5shd 32atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 40/219hp (6/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 0 3` — (4,4-4,5) 3D+3S | Took 38 dmg (5 blocked) |
| 170 | 10 | `combat` | 232/270hp 32atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 40/219hp (6/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 4` — (3,7-4,7) 3C +3cactus | (3,7-4,7) 3C +3cactus |
| 171 | 10 | `combat` | 232/270hp 32atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*CANYON BRUTE 40/219hp (9/10) · [1]RATTLER BANDIT 146/146hp (3/8) | `move 5` — (5,4-6,4) 3T+3C +3cactus | Took 18 dmg |
| 172 | 10 | `combat` | 214/270hp 32atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 6/10) | [0]*CANYON BRUTE 40/219hp (9/10) · [1]RATTLER BANDIT 146/146hp (3/8) | `tmove 0 4` — (3,3-4,3) 4D +TURN | +1 EXTRA TURN |
| 173 | 10 | `combat` | 214/270hp 32atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 6/10) | [0]*CANYON BRUTE 40/219hp (9/10) · [1]RATTLER BANDIT 146/146hp (3/8) | `move 3` — (2,3-3,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 40 dmg; KO'd CANYON BRUTE; Took 15 dmg |
| 174 | 10 | `combat` | 199/270hp 32atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10) | [1]*RATTLER BANDIT 146/146hp (3/8) | `move 0` — (0,0-0,1) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 71 HP; Blocked 15 dmg |
| 175 | 10 | `combat` | 270/270hp +36shd 32atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 2/10) | [1]*RATTLER BANDIT 146/146hp (3/8) | `move 6` — (1,3-1,4) 4D +TURN | +1 EXTRA TURN |
| 176 | 10 | `combat` | 270/270hp +36shd 32atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 2/10) | [1]*RATTLER BANDIT 146/146hp (3/8) | `move 9` — (4,4-4,5) 3S | +1 EXTRA TURN |
| 177 | 10 | `combat` | 270/270hp +36shd 32atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 2/10) | [1]*RATTLER BANDIT 146/146hp (3/8) | `move 6` — (2,4-3,4) 4T +TURN | +1 EXTRA TURN |
| 178 | 10 | `combat` | 270/270hp +36shd 32atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 2/10) | [1]*RATTLER BANDIT 146/146hp (3/8) | `move 1` — (0,6-0,7) 3C +3cactus | Blocked 15 dmg |
| 179 | 10 | `combat` | 270/270hp +21shd 32atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 5/10) | [1]*RATTLER BANDIT 146/146hp (3/8) | `move 0` — (0,1-1,1) 3D | Blocked 15 dmg |
| 180 | 10 | `combat` | 270/270hp +6shd 32atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 5/10) | [1]*RATTLER BANDIT 146/146hp (7/8) | `tmove 1 2` — (2,5-3,5) 3C +3cactus | (2,5-3,5) 3C +3cactus |
| 181 | 10 | `combat` | 270/270hp +6shd 32atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 8/10) | [1]*RATTLER BANDIT 146/146hp (7/8) | `move 8` — (5,5-6,5) 3S | (5,5-6,5) 3S |
| 182 | 10 | `combat` | 270/270hp +6shd 32atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 8/10) | [1]*RATTLER BANDIT 146/146hp (7/8) | `tmove 1 5` — (6,5-6,6) 3X ~32dmg | Cast SNAP SHOT; Dealt 109 dmg |
| 183 | 10 | `combat` | 270/270hp +6shd 32atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 8/10) | [1]*RATTLER BANDIT 37/146hp (7/8) | `move 0` — (1,0-2,0) 3C FIRE:TAKE_COVER | Dealt 37 dmg; KO'd RATTLER BANDIT; Cleared Lv 10 -> power_draft |
| 184 | 10 | `power_draft` | 270/270hp +6shd 32atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 11/10) | (wave cleared) | `pick 1` — Drafted QUICK DRAW (T2 star) | Drafted QUICK DRAW (T2 star); Started Lv 11 (HP 270->270) |
| 185 | 11 | `combat` | 270/270hp 32atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `move 10` — (5,0-5,1) 4X ~46dmg +TURN | Dealt 46 dmg; +1 EXTRA TURN |
| 186 | 11 | `combat` | 270/270hp 32atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 142/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `move 1` — (1,0-2,0) 3X ~32dmg | Dealt 32 dmg |
| 187 | 11 | `combat` | 270/270hp 32atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 110/188hp (3/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `move 5` — (3,3-3,4) 3G +3gold | (3,3-3,4) 3G +3gold |
| 188 | 11 | `combat` | 270/270hp 32atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 110/188hp (3/9,3/9) · [1]DUST OUTLAW 140/140hp (0/9) | `move 5` — (3,4-4,4) 3S +3star | (3,4-4,4) 3S +3star |
| 189 | 11 | `combat` | 270/270hp 32atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 110/188hp (3/9,3/9) · [1]DUST OUTLAW 140/140hp (3/9) | `move 1` — (2,2-3,2) 4C +TURN +4cactus | +1 EXTRA TURN |
| 190 | 11 | `combat` | 270/270hp 32atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 110/188hp (3/9,3/9) · [1]DUST OUTLAW 140/140hp (3/9) | `move 13` — (5,1-6,1) 3C +3cactus | Took 19 dmg |
| 191 | 11 | `combat` | 251/270hp 32atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 7/10), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 110/188hp (6/9,3/9) · [1]DUST OUTLAW 140/140hp (6/9) | `move 11` — (5,2-5,3) 5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 77 dmg; +1 EXTRA TURN |
| 192 | 11 | `combat` | 251/270hp 32atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 7/10), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 33/188hp (6/9,3/9) · [1]DUST OUTLAW 140/140hp (6/9) | `tmove 0 2` — (2,2-3,2) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 19 HP; Enemy cast BOUNTY HUNTER: SNIPE, DUST OUTLAW: SIX-SHOOTER; Blocked 46 dmg |
| 193 | 11 | `combat` | 270/270hp +5shd 32atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 33/188hp (0/9,6/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 3` — (3,3-4,3) 3X ~32dmg | Dealt 32 dmg |
| 194 | 11 | `combat` | 270/270hp +5shd 32atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 1/188hp (3/9,6/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 2` — (3,1-3,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 1 dmg; KO'd BOUNTY HUNTER |
| 195 | 11 | `combat` | 270/270hp +5shd 32atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 3/10) | [1]*DUST OUTLAW 140/140hp (3/9) | `tmove 1 0` — (1,1-1,2) 3X ~32dmg | Dealt 32 dmg |
| 196 | 11 | `combat` | 270/270hp +5shd 32atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 6/10) | [1]*DUST OUTLAW 108/140hp (6/9) | `tmove 1 0` — (4,0-5,0) 3C +3cactus | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 15 dmg (5 blocked) |
| 197 | 11 | `combat` | 255/270hp 32atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 6/10) | [1]*DUST OUTLAW 108/140hp (0/9) | `tmove 1 0` — (0,0-0,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 77 dmg |
| 198 | 11 | `combat` | 255/270hp 32atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 6/10) | [1]*DUST OUTLAW 31/140hp (3/9) | `tmove 1 3` — (2,5-3,5) 3X ~32dmg | Dealt 31 dmg; KO'd DUST OUTLAW; Cleared Lv 11 -> bounty_draft |
| 199 | 11 | `bounty_draft` | 255/270hp 32atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 6/10) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 12 (HP 255->270) |
| 200 | 12 | `combat` | 270/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `move 6` — (1,0-1,1) 4X ~49dmg +TURN | Dealt 49 dmg; +1 EXTRA TURN |
| 201 | 12 | `combat` | 270/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 188/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `tmove 0 12` — (3,6-3,7) 4S +TURN +4star | +1 EXTRA TURN |
| 202 | 12 | `combat` | 270/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 7/10) | [0]*CANYON BRUTE 188/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `move 4` — (1,4-1,5) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 79 dmg; +1 EXTRA TURN |
| 203 | 12 | `combat` | 270/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 109/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `move 5` — (1,6-2,6) 4X ~49dmg +TURN | Dealt 49 dmg; +1 EXTRA TURN |
| 204 | 12 | `combat` | 270/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 60/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `tmove 0 5` — (3,3-3,4) 5X ~65dmg +TURN | Dealt 60 dmg; KO'd CANYON BRUTE; +1 EXTRA TURN |
| 205 | 12 | `combat` | 270/270hp 34atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 0/10) | [1]*DYNAMITE KID 165/165hp (0/8) | `move 4` — (2,4-3,4) 3S +3star | Took 19 dmg |
| 206 | 12 | `combat` | 251/270hp 34atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 6/10) | [1]*DYNAMITE KID 165/165hp (0/8) | `move 13` — (3,1-3,2) 5C +TURN +5cactus | +1 EXTRA TURN |
| 207 | 12 | `combat` | 251/270hp 34atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 9/10), [2]QUICK DRAW(T2 9/10) | [1]*DYNAMITE KID 165/165hp (0/8) | `move 6` — (2,3-3,3) 5T +TURN | +1 EXTRA TURN |
| 208 | 12 | `combat` | 251/270hp 34atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 9/10), [2]QUICK DRAW(T2 9/10) | [1]*DYNAMITE KID 165/165hp (0/8) | `move 2` — (1,4-1,5) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT, TAKE COVER; Dealt 90 dmg; Healed 19 HP; +1 EXTRA TURN |
| 209 | 12 | `combat` | 270/270hp +56shd 34atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 2/10), [2]QUICK DRAW(T2 9/10) | [1]*DYNAMITE KID 75/165hp (0/8) | `tmove 1 4` — (3,0-4,0) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 75 dmg; KO'd DYNAMITE KID; Cleared Lv 12 -> bounty_draft |
| 210 | 12 | `bounty_draft` | 270/270hp +56shd 34atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 2/10), [2]QUICK DRAW(T2 2/10) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 13 (HP 270->270) |
| 211 | 13 | `combat` | 270/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 5` — (3,0-3,1) 4X ~52dmg +TURN | Dealt 52 dmg; +1 EXTRA TURN |
| 212 | 13 | `combat` | 270/270hp 36atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 151/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 3` — (3,5-3,6) 4T +TURN | Cast SNAP SHOT; Dealt 104 dmg; +1 EXTRA TURN |
| 213 | 13 | `combat` | 270/270hp 36atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 6/10) | [0]*BOUNTY HUNTER 47/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 4` — (3,6-3,7) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 47 dmg; KO'd BOUNTY HUNTER; +1 EXTRA TURN |
| 214 | 13 | `combat` | 270/270hp 36atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 6/10) | [1]*RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 1 4` — (3,5-3,6) 3X ~36dmg+3S +3star | Dealt 36 dmg; Took 43 dmg |
| 215 | 13 | `combat` | 227/270hp 36atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 9/10) | [1]*RATTLER BANDIT 128/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 2` — (4,1-4,2) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 91 dmg; +1 EXTRA TURN |
| 216 | 13 | `combat` | 227/270hp 36atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 2/10) | [1]*RATTLER BANDIT 37/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 9` — (5,6-6,6) 3T | Took 18 dmg |
| 217 | 13 | `combat` | 209/270hp 36atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 5/10) | [1]*RATTLER BANDIT 37/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 3` — (4,5-4,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 37 dmg; KO'd RATTLER BANDIT |
| 218 | 13 | `combat` | 209/270hp 36atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 5/10) | [2]*DUST OUTLAW 151/151hp (6/9) | `move 7` — (4,3-4,4) 4C +TURN +4cactus | +1 EXTRA TURN |
| 219 | 13 | `combat` | 209/270hp 36atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 5/10) | [2]*DUST OUTLAW 151/151hp (6/9) | `move 3` — (3,2-4,2) 5S +TURN FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 151 dmg; KO'd DUST OUTLAW; Cleared Lv 13 -> bounty_draft |
| 220 | 13 | `bounty_draft` | 209/270hp 36atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 0/10) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 14 (HP 209->300) |
| 221 | 14 | `combat` | 300/300hp 36atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 3` — (4,4-4,5) 4C +TURN +4cactus | +1 EXTRA TURN |
| 222 | 14 | `combat` | 300/300hp 36atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 0` — (1,5-1,6) 3S +3star | (1,5-1,6) 3S +3star |
| 223 | 14 | `combat` | 300/300hp 36atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (3/8) | `move 1` — (1,6-2,6) 3C +3cactus | Cast TAKE COVER; Blocked 22 dmg |
| 224 | 14 | `combat` | 300/300hp +39shd 36atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 255/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (0/9,7/9) · [2]DYNAMITE KID 177/177hp (3/8) | `move 0` — (0,4-0,5) 3T | (0,4-0,5) 3T |
| 225 | 14 | `combat` | 300/300hp +39shd 36atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 255/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (0/9,7/9) · [2]DYNAMITE KID 177/177hp (6/8) | `move 1` — (1,3-1,4) 3S +3star | Enemy cast DYNAMITE KID: TNT TOSS; Blocked 25 dmg |
| 226 | 14 | `combat` | 300/300hp +14shd 36atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 255/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (0/9,7/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 0` — (0,1-1,1) 3C +3cactus | Took 8 dmg (14 blocked) |
| 227 | 14 | `combat` | 292/300hp 36atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 255/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (0/9,7/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 0` — (0,3-1,3) 3S +3star | Took 22 dmg |
| 228 | 14 | `combat` | 270/300hp 36atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 9/10) | [0]*CANYON BRUTE 255/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (0/9,7/9) · [2]DYNAMITE KID 177/177hp (4/8) | `tmove 0 2` — (2,1-2,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 104 dmg; Enemy cast BOUNTY HUNTER: TONIC SWIG; Took 22 dmg |
| 229 | 14 | `combat` | 248/300hp 36atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 9/10) | [0]*CANYON BRUTE 151/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (4/8) | `move 0` — (0,0-1,0) 3T | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 28 dmg |
| 230 | 14 | `combat` | 220/300hp 36atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10), [2]QUICK DRAW(T2 7/10) | [0]*CANYON BRUTE 151/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (4/8) | `tmove 0 4` — (3,1-4,1) 3T | Dealt 43 dmg; Enemy cast DYNAMITE KID: TNT TOSS; Took 47 dmg |
| 231 | 14 | `combat` | 173/300hp 36atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10), [2]QUICK DRAW(T2 7/10) | [0]*CANYON BRUTE 108/255hp (4/10) · [1]BOUNTY HUNTER 210/210hp (3/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 4` — (5,0-6,0) 3C +3cactus | (5,0-6,0) 3C +3cactus |
| 232 | 14 | `combat` | 173/300hp 36atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 7/10) | [0]*CANYON BRUTE 108/255hp (7/10) · [1]BOUNTY HUNTER 210/210hp (6/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 4` — (3,4-3,5) 3T | (3,4-3,5) 3T |
| 233 | 14 | `combat` | 173/300hp 36atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 7/10) | [0]*CANYON BRUTE 108/255hp (7/10) · [1]BOUNTY HUNTER 210/210hp (6/9,3/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 0 2` — (3,3-3,4) 4S +TURN FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 91 dmg; +1 EXTRA TURN |
| 234 | 14 | `combat` | 173/300hp 36atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 1/10) | [0]*CANYON BRUTE 17/255hp (7/10) · [1]BOUNTY HUNTER 210/210hp (6/9,3/9) · [2]DYNAMITE KID 177/177hp (3/8) | `move 0` — (3,3-3,4) 3D | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 28 dmg |
| 235 | 14 | `combat` | 145/300hp 36atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 2/10), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 17/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (6/9,7/9) · [2]DYNAMITE KID 177/177hp (3/8) | `move 11` — (4,5-5,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 236 | 14 | `combat` | 145/300hp 36atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 2/10), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 17/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (6/9,7/9) · [2]DYNAMITE KID 177/177hp (3/8) | `move 8` — (3,3-4,3) 4C +TURN +4cactus | +1 EXTRA TURN |
| 237 | 14 | `combat` | 145/300hp 36atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 17/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (6/9,7/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 0 0` — (0,4-0,5) 3S+3T +3star | Enemy cast BOUNTY HUNTER: SNIPE; Took 26 dmg |
| 238 | 14 | `combat` | 119/300hp 36atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 9/10), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 17/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,7/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 0 1` — (2,1-3,1) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 116 HP; Blocked 22 dmg |
| 239 | 14 | `combat` | 235/300hp +39shd 36atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 2/10), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 17/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,7/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 0 1` — (2,5-3,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 17 dmg; KO'd CANYON BRUTE; +1 EXTRA TURN |
| 240 | 14 | `combat` | 235/300hp +39shd 36atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 9/10), [2]QUICK DRAW(T2 9/10) | [1]*BOUNTY HUNTER 210/210hp (0/9,7/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 1 2` — (1,4-2,4) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 91 dmg; +1 EXTRA TURN |
| 241 | 14 | `combat` | 235/300hp +39shd 36atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 9/10), [2]QUICK DRAW(T2 2/10) | [1]*BOUNTY HUNTER 119/210hp (0/9,7/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 1 2` — (2,0-3,0) 3X ~36dmg | Dealt 36 dmg; Enemy cast BOUNTY HUNTER: TONIC SWIG; Enemy healed 28 HP |
| 242 | 14 | `combat` | 235/300hp +39shd 36atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 9/10), [2]QUICK DRAW(T2 2/10) | [1]*BOUNTY HUNTER 111/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 1 6` — (3,2-3,3) 4X ~52dmg +TURN | Dealt 52 dmg; +1 EXTRA TURN |
| 243 | 14 | `combat` | 235/300hp +39shd 36atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 9/10), [2]QUICK DRAW(T2 2/10) | [1]*BOUNTY HUNTER 59/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (3/8) | `move 1` — (2,2-2,3) 3X ~36dmg | Dealt 36 dmg; Blocked 30 dmg |
| 244 | 14 | `combat` | 235/300hp +9shd 36atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 9/10), [2]QUICK DRAW(T2 2/10) | [1]*BOUNTY HUNTER 23/210hp (3/9,3/9) · [2]DYNAMITE KID 177/177hp (6/8) | `move 9` — (5,4-6,4) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 65 HP; Enemy cast DYNAMITE KID: TNT TOSS; Blocked 25 dmg |
| 245 | 14 | `combat` | 300/300hp +45shd 36atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 5/10) | [1]*BOUNTY HUNTER 23/210hp (3/9,3/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 1 5` — (4,3-4,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 23 dmg; KO'd BOUNTY HUNTER; Blocked 21 dmg |
| 246 | 14 | `combat` | 300/300hp +24shd 36atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 5/10) | [2]*DYNAMITE KID 177/177hp (3/8) | `tmove 2 6` — (3,1-4,1) 3S +3star | (3,1-4,1) 3S +3star |
| 247 | 14 | `combat` | 300/300hp +24shd 36atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 8/10) | [2]*DYNAMITE KID 177/177hp (6/8) | `move 1` — (2,3-3,3) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 91 dmg; +1 EXTRA TURN |
| 248 | 14 | `combat` | 300/300hp +24shd 36atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 1/10) | [2]*DYNAMITE KID 86/177hp (6/8) | `tmove 2 3` — (2,6-3,6) 3T | Enemy cast DYNAMITE KID: TNT TOSS; Took 1 dmg (24 blocked) |
| 249 | 14 | `combat` | 299/300hp 36atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 1/10) | [2]*DYNAMITE KID 86/177hp (0/8) | `tmove 2 5` — (3,4-3,5) 3C +3cactus | Took 21 dmg |
| 250 | 14 | `combat` | 278/300hp 36atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 8/10), [2]QUICK DRAW(T2 1/10) | [2]*DYNAMITE KID 86/177hp (0/8) | `tmove 2 4` — (5,3-5,4) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 22 HP; Blocked 21 dmg |
| 251 | 14 | `combat` | 300/300hp +40shd 36atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 1/10), [2]QUICK DRAW(T2 7/10) | [2]*DYNAMITE KID 86/177hp (4/8) | `tmove 2 3` — (2,6-3,6) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 86 dmg; KO'd DYNAMITE KID; Cleared Lv 14 -> bounty_draft |
| 252 | 14 | `bounty_draft` | 300/300hp +40shd 36atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 1/10), [2]QUICK DRAW(T2 0/10) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 15 (HP 300->300) |
| 253 | 15 | `combat` | 300/300hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 10` — [target 1] (4,4-4,5) 4X ~55dmg +TURN | Targeted [1] DYNAMITE KID; Dealt 55 dmg; +1 EXTRA TURN |
| 254 | 15 | `combat` | 300/300hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]*DYNAMITE KID 128/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 7` — (4,6-4,7) 3G+4S +TURN +3gold +4star | +1 EXTRA TURN |
| 255 | 15 | `combat` | 300/300hp 38atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 4/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]*DYNAMITE KID 128/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 3` — (3,0-4,0) 5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 119 dmg; +1 EXTRA TURN |
| 256 | 15 | `combat` | 300/300hp 38atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 4/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]*DYNAMITE KID 9/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 0` — (1,6-1,7) 3X ~38dmg | Dealt 9 dmg; KO'd DYNAMITE KID; Took 24 dmg |
| 257 | 15 | `combat` | 276/300hp 38atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 4/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 2` — (1,1-2,1) 3X ~38dmg | Dealt 38 dmg |
| 258 | 15 | `combat` | 276/300hp 38atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 4/10) | [0]*EL DIABLO - BANDIT BOSS 468/506hp (8/9,0/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 5` — (3,3-3,4) 4T +TURN | +1 EXTRA TURN |
| 259 | 15 | `combat` | 276/300hp 38atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 4/10) | [0]*EL DIABLO - BANDIT BOSS 468/506hp (8/9,0/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 4` — (1,5-1,6) 3G+3S +3gold +3star | Took 24 dmg |
| 260 | 15 | `combat` | 252/300hp 38atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 7/10) | [0]*EL DIABLO - BANDIT BOSS 468/506hp (8/9,0/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 5` — (2,7-3,7) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 105 dmg; +1 EXTRA TURN |
| 261 | 15 | `combat` | 252/300hp 38atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 363/506hp (8/9,0/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 5` — (4,3-4,4) 3S +3star | Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY, EL DIABLO - BANDIT BOSS: DIABLO CURSE, RATTLER BANDIT: VENOM SHOT; Took 98 dmg; Enemy healed 32 HP |
| 262 | 15 | `combat` | 154/300hp 38atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 3/10) | [0]*EL DIABLO - BANDIT BOSS 395/506hp (0/9,0/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 7` — (5,1-6,1) 3S +3star | (5,1-6,1) 3S +3star |
| 263 | 15 | `combat` | 154/300hp 38atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 6/10) | [0]*EL DIABLO - BANDIT BOSS 395/506hp (6/9,3/10) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 0 0` — (0,2-0,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 119 dmg; Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY; Took 34 dmg |
| 264 | 15 | `combat` | 120/300hp 38atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 6/10) | [0]*EL DIABLO - BANDIT BOSS 276/506hp (0/9,3/10) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 0 2` — (2,5-3,5) 3S +3star | Took 62 dmg |
| 265 | 15 | `combat` | 58/300hp 38atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 9/10) | [0]*EL DIABLO - BANDIT BOSS 276/506hp (3/9,6/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 0 0` — (1,1-1,2) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 105 dmg; +1 EXTRA TURN |
| 266 | 15 | `combat` | 58/300hp 38atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 2/10) | [0]*EL DIABLO - BANDIT BOSS 171/506hp (3/9,6/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `move 3` — (3,4-3,5) 3G+3T +3gold | Enemy cast EL DIABLO - BANDIT BOSS: DIABLO CURSE, RATTLER BANDIT: VENOM SHOT; Took 58 dmg; Enemy healed 32 HP; Defeated on Lv 15 |

<details>
<summary>Board States & Raw JSON Replies by Turn (266 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":2} -> move 2 | tok=901p(0c)+5o 498ms
  r0:SSCDCSTS r1:XCGCCDXX r2:DTCDTGXC r3:CGDXXSST r4:DSSXSTTX r5:TGCGCSXT r6:CDSGXTXG
#002 Lv01 T02 [combat] reply={"m":7} -> move 7 | tok=866p(384c)+5o 500ms
  r0:SSXXDSTS r1:XGTDCDXX r2:DTSDTGXC r3:CGDXXSST r4:DSSXSTTX r5:TGCGCSXT r6:CDSGXTXG
#003 Lv01 T03 [combat] reply={"m":0} -> move 0 | tok=840p(384c)+5o 470ms
  r0:SSXSDXSG r1:XGTDCSTX r2:DTSXTGSS r3:CGDXXSTS r4:DSSDSTXX r5:TGCGCSXC r6:CDSGXTSG
#004 Lv01 T04 [combat] reply={"m":5} -> move 5 | tok=914p(384c)+5o 495ms
  r0:GTCTDXSG r1:XGTTCSTX r2:DTSGTGSS r3:CGDDXSTS r4:DSSDSTXX r5:TGCGCSXC r6:CDSGXTSG
#005 Lv01 T05 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=831p(384c)+9o 504ms
  r0:GTDTGCTC r1:XGCTCGDG r2:DTSCDSXS r3:CGDDXSTS r4:DSSDSTXX r5:TGCGCSXC r6:CDSGXTSG
#006 Lv01 T06 [combat] reply={"m":6} -> move 6 | tok=865p(384c)+5o 493ms
  r0:GTDTGTTC r1:XGCTCTDG r2:DTSCDDXS r3:CGDDXDTS r4:DSSDTCXX r5:TGCGCGXC r6:CDSGXTSG
#007 Lv01 T07 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=817p(384c)+9o 515ms
  r0:GTCDDGTC r1:XGDTGTDG r2:DTCTCTXS r3:CGSCXDTS r4:DSSDTCXX r5:TGCGCGXC r6:CDSGXTSG
#008 Lv01 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=784p(384c)+9o 506ms
  r0:GTCDDXXC r1:XGDTGXCG r2:DTCTCDTS r3:CGSCXGXS r4:DSSDTCSX r5:TGCGCGTC r6:CDSGXTSG
#009 Lv01 T09 [combat] reply={"m":0} -> move 0 | tok=798p(384c)+5o 431ms
  r0:GTDCTXXC r1:XGCTGXCG r2:DTCTCDTT r3:CGSCXGXS r4:DSSDTCXG r5:TGCGCGTC r6:CDSGXTSG
#010 Lv01 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=773p(384c)+9o 446ms
  r0:GTDCDXXC r1:XGSXGXCG r2:DTXSCDTT r3:CGSCXGXS r4:DSSDTCXG r5:TGCGCGTC r6:CDSGXTSG
#011 Lv01 T11 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=813p(384c)+9o 520ms
  r0:GTXCDXXC r1:XGCXGXCG r2:DTCXCDTT r3:CGSCXGXS r4:DSDDTCXG r5:TGCGCGTC r6:CDSGXTSG
#012 Lv01 T12 [combat] reply={"m":0} -> move 0 | tok=826p(384c)+5o 430ms
  r0:GTCSDXTD r1:XGCGCDDC r2:DTXDXGCG r3:CGCTCDXS r4:DSCXTGXG r5:TGSDSTTC r6:CDSGXTSG
#013 Lv01 T13 [combat] reply={"m":5} -> move 5 | tok=848p(384c)+5o 515ms
  r0:GTCSCCTD r1:XGCGSXTC r2:DTXDGGCG r3:CGCTXDXS r4:DSCXTGXG r5:TGSDSTTC r6:CDSGXTSG
#014 Lv01 T14 [combat] reply={"m":0} -> move 0 | tok=850p(384c)+5o 485ms
  r0:GSXGCCTD r1:XTXSSXTC r2:DTGDGGCG r3:CGTTXDXS r4:DCCXTGXG r5:TGTDSTTC r6:CDXGXTSG
#015 Lv01 T15 [combat] reply={"m":5} -> move 5 | tok=864p(384c)+5o 484ms
  r0:GDDGCCTD r1:XSXGSCTC r2:DTXSGDCG r3:CGGDXCXS r4:DCCXGXXG r5:TGTDSGTC r6:CDXGXDSG
#016 Lv01 T15 [bounty_draft] reply={"p":2} -> pick 2 | tok=704p(384c)+5o 526ms
#017 Lv02 T01 [combat] reply={"m":8} -> move 8 | tok=995p(384c)+5o 486ms
  r0:GDCSGDST r1:DGCCGTSX r2:DSXTSTTC r3:XGXGCCTD r4:CXTGXDCS r5:TXXCXDST r6:XCCDDGGT
#018 Lv02 T02 [combat] reply={"m":8} -> move 8 | tok=976p(384c)+5o 503ms
  r0:XSXXSDST r1:GCDSGTSX r2:DGSSGTTC r3:XSSCSCTD r4:CTCTCDCS r5:TXCGXDST r6:XCTCXGGT
#019 Lv02 T03 [combat] reply={"m":0} -> move 0 | tok=864p(384c)+5o 484ms
  r0:XGCGSDST r1:GSXCGTSX r2:DCDTGTTC r3:XGSXCCTD r4:CTCTCDCS r5:TXCGXDST r6:XCTCXGGT
#020 Lv02 T04 [combat] reply={"m":10} -> move 10 | tok=910p(384c)+5o 505ms
  r0:XCTCGDST r1:GGCSXTSX r2:DSXCGTTC r3:XCDTCCTD r4:CGSXCDCS r5:TTCTXDST r6:XXTGXGGT
#021 Lv02 T05 [combat] reply={"m":1} -> move 1 | tok=776p(384c)+5o 477ms
  r0:XGTXDDST r1:XCTXGDSX r2:GGCCXTTC r3:DSXSGTTD r4:XCDTCDCS r5:CGSXXDST r6:XXCGXGGT
#022 Lv02 T05 [bounty_draft] reply={"p":1} -> pick 1 | tok=695p(384c)+5o 477ms
#023 Lv03 T01 [combat] reply={"m":7} -> move 7 | tok=999p(384c)+5o 510ms
  r0:SDXGSXCD r1:DSCDDGSC r2:CCGSXTSC r3:XXCSCSGD r4:GDCTTSSD r5:STGSSXSS r6:XDCSXTGC
#024 Lv03 T02 [combat] reply={"m":0} -> move 0 | tok=870p(384c)+5o 509ms
  r0:SDXGSXSD r1:DSCDDGGC r2:CCGSXTCC r3:XXCSCGDD r4:GDCTTSTD r5:STGSSXCS r6:XDCSXTGC
#025 Lv03 T03 [combat] reply={"m":4} -> move 4 | tok=920p(384c)+5o 509ms
  r0:XSDGSXSD r1:XSCDDGGC r2:SDSSXTCC r3:DSXSCGDD r4:GDGTTSTD r5:STCSSXCS r6:XDCSXTGC
#026 Lv03 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=911p(384c)+9o 484ms
  r0:SDDSSXSD r1:XTDGDGGC r2:XCCDXTCC r3:DXXSCGDD r4:GXGTTSTD r5:STCSSXCS r6:XDCSXTGC
#027 Lv03 T05 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=821p(384c)+9o 548ms
  r0:SCGSSXXD r1:DTDDSXSC r2:TCCDXTCC r3:SDXSCGDD r4:GXGTTSTD r5:STCSSXCS r6:XDCSXTGC
#028 Lv03 T06 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=788p(384c)+9o 561ms
  r0:SSDXSTXD r1:TCGSSGSC r2:TCCDTTCC r3:SDXSCGDD r4:GXGTTSTD r5:STCSSXCS r6:XDCSXTGC
#029 Lv03 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=814p(384c)+9o 594ms
  r0:SSDXXGXD r1:TCGSSTSC r2:TCCDSGCC r3:SDXDCGDD r4:GXGSTSTD r5:STCDSXCS r6:XDCTXTGC
#030 Lv03 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=776p(384c)+9o 496ms
  r0:STCTXXGD r1:TSGTSTSC r2:TCGCDGCC r3:SDXDCGDD r4:GXGSTSTD r5:STCDSXCS r6:XDCTXTGC
#031 Lv03 T09 [combat] reply={"m":5} -> move 5 | tok=835p(384c)+5o 479ms
  r0:TSCDCDGD r1:TSGTXXSC r2:SCGTSTCC r3:SDXCDGDD r4:GXGDCGTD r5:STCDTXCS r6:XDCTXTGC
#032 Lv03 T10 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=843p(384c)+9o 497ms
  r0:CSXTDDGD r1:DSGCXXSC r2:SCGXSTCC r3:TDXDCGDD r4:TXGGCGTD r5:GTCDTXCS r6:XDCDXTGC
#033 Lv03 T10 [bounty_draft] reply={"p":1} -> pick 1 | tok=698p(384c)+5o 387ms
#034 Lv04 T01 [combat] reply={"m":0} -> move 0 | tok=932p(384c)+5o 533ms
  r0:TCXCSXXS r1:XDSSCSGT r2:TTSDGCGD r3:DDGGXGDT r4:XXDXXCTX r5:CSDTTDGT r6:DTGTSCXC
#035 Lv04 T02 [combat] reply={"m":3} -> move 3 | tok=950p(384c)+5o 486ms
  r0:TCTSCGXS r1:XDXCCXGT r2:TTSDGCGD r3:DDGGXGDT r4:XXDXXCTX r5:CSDTTDGT r6:DTGTSCXC
#036 Lv04 T03 [combat] reply={"m":4} -> move 4 | tok=930p(384c)+5o 592ms
  r0:TCGTDTXS r1:XDTSCGGT r2:TTXCCXGD r3:DDSDXCDT r4:XXDXXCTX r5:CSDTTDGT r6:DTGTSCXC
#037 Lv04 T04 [combat] reply={"m":8} -> move 8 | tok=938p(384c)+5o 507ms
  r0:XDTTDTXS r1:TCXSCGGT r2:XDSCCXGD r3:TTGSXCDT r4:XXTXXCTX r5:CSXTTDGT r6:DTGTSCXC
#038 Lv04 T05 [combat] reply={"m":4} -> move 4 | tok=862p(384c)+5o 719ms
  r0:DXTDGSXS r1:XDDSTTGT r2:TCTCCGGD r3:XDXTDXDT r4:TTSSCCTX r5:CSGSXDGT r6:DTGTSCXC
#039 Lv04 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=844p(384c)+9o 459ms
  r0:CSXTGSXS r1:CDCXTTGT r2:GTTSCGGD r3:DCDCDXDT r4:TDXTCCTX r5:CTGSXDGT r6:DTGTSCXC
#040 Lv04 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=981p(384c)+9o 486ms
  r0:CCXCSXXS r1:CTCXGSGT r2:GDTSCGGD r3:DSDCDXDT r4:DDXTCCTX r5:CTGSXDGT r6:DCGTSCXC
#041 Lv04 T08 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=984p(384c)+9o 516ms
  r0:SXTSSXXS r1:CTXXGSGT r2:GDTSCGGD r3:DSDCDXDT r4:DDXTCCTX r5:CTGSXDGT r6:DCGTSCXC
#042 Lv04 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=955p(384c)+9o 501ms
  r0:SXTXDTSS r1:CTXDTDXT r2:GDTCCSGD r3:DSDCDXDT r4:DDXTCCTX r5:CTGSXDGT r6:DCGTSCXC
#043 Lv04 T10 [combat] reply={"m":11} -> move 11 | tok=937p(384c)+5o 524ms
  r0:SGDCCTSS r1:CTCDTDXT r2:GDGDSSGD r3:DSDCCXDT r4:DDXTTCTX r5:CTGSXDGT r6:DCGTSCXC
#044 Lv04 T11 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=807p(384c)+9o 546ms
  r0:STSGCDSS r1:CTSGGTXT r2:GSXXTDGD r3:SGGTSSDT r4:DTXCCXCX r5:CTGSXDGT r6:DCGTSCXC
#045 Lv04 T12 [combat] reply={"m":0} -> move 0 | tok=819p(384c)+5o 502ms
  r0:STCGCDSS r1:CTXGGTXT r2:GXGXTDGD r3:SGDTSSDT r4:DTDCCXCX r5:CTGSXDGT r6:DCXTSCXC
#046 Lv04 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=792p(384c)+9o 475ms
  r0:SXCSGDSS r1:CDSTCTXT r2:GGCCTDGD r3:SGDTSSDT r4:DTDCCXCX r5:CTGSXDGT r6:DCXTSCXC
#047 Lv04 T13 [bounty_draft] reply={"p":0} -> pick 0 | tok=697p(384c)+5o 406ms
#048 Lv05 T01 [combat] reply={"m":8} -> move 8 | tok=929p(384c)+5o 500ms
  r0:DDGXTXXS r1:SCGSCXGS r2:SXSGXSXG r3:DGXDGDSD r4:TXCGTTGC r5:CSSTXSXT r6:DSXDDXCC
#049 Lv05 T02 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=848p(384c)+9o 517ms
  r0:DDGDGCTS r1:SCGXTGSS r2:SXSSCXGG r3:DGXGXSSD r4:TXCDGDGC r5:CSSGXSXT r6:DSXDDXCC
#050 Lv05 T03 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=855p(384c)+9o 527ms
  r0:GDCXGCTS r1:DCSDTGSS r2:SGSXCXGG r3:DTTGXSSD r4:TCCDGDGC r5:CSSGXSXT r6:DSXDDXCC
#051 Lv05 T04 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=943p(384c)+9o 602ms
  r0:GDCDGTSG r1:DCSCXXCT r2:SGSDGCXS r3:DTTGTCCD r4:TCCDCSXC r5:CSSGGDGT r6:DSXDDSCC
#052 Lv05 T05 [combat] reply={"m":4} -> move 4 | tok=1042p(384c)+5o 559ms
  r0:GDCDXGSG r1:DDCDCTST r2:SCSCTCCS r3:DGSDDCCD r4:TCCDCSXC r5:CSSGGDGT r6:DSXDDSCC
#053 Lv05 T06 [combat] reply={"m":2} -> move 2 | tok=897p(384c)+5o 486ms
  r0:GDCDCXTG r1:DDCSXGST r2:SCSGTTSS r3:DGSTDCCD r4:TCCGCSXC r5:CSSGGDGT r6:DSXDDSCC
#054 Lv05 T07 [combat] reply={"m":0} -> move 0 | tok=868p(384c)+5o 515ms
  r0:DTDXCSTG r1:GCDDCXST r2:GSCTXGSS r3:SDCGDCCD r4:DCSGCSXC r5:TGSDGDGT r6:DSXDDSCC
#055 Lv05 T08 [combat] reply={"m":5} -> move 5 | tok=945p(384c)+5o 508ms
  r0:DTDXDTDG r1:GCDDTTCT r2:GSCTXGTS r3:SDCGDCCD r4:DCSGCSXC r5:TGSDGDGT r6:DSXDDSCC
#056 Lv05 T09 [combat] reply={"m":7} -> move 7 | tok=885p(384c)+5o 467ms
  r0:DTSDDTGS r1:GCDXCTDG r2:GSCTXGCS r3:SDCGDCCD r4:DCSGCSXC r5:TGSDGDGT r6:DSXDDSCC
#057 Lv05 T10 [combat] reply={"m":1} -> move 1 | tok=928p(384c)+5o 509ms
  r0:DTSGSDGS r1:GTSCTCDG r2:GCCXCGCS r3:SDCTXGCD r4:DCSGDCXC r5:TGSGCSGT r6:DSXDGSCC
#058 Lv05 T11 [combat] reply={"m":8} -> move 8 | tok=869p(384c)+5o 504ms
  r0:DSGDTDGS r1:GTSGSCDG r2:GTSXTGCS r3:SDCTXGCD r4:DCSGDCXC r5:TGSGCSGT r6:DSXDGSCC
#059 Lv05 T12 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=823p(384c)+9o 491ms
  r0:DSCXTDGS r1:GTCXSCDG r2:GTGCTGCS r3:SDGDXGCD r4:DCSGDCXC r5:TGSXCSGT r6:DXCTDSCC
#060 Lv05 T13 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=827p(384c)+9o 508ms
  r0:DSGXTDDS r1:GTXXSCDG r2:GTTCTGGS r3:SDCDXGGD r4:DCCSDCDX r5:TGSXCSGT r6:DXCTDSCC
#061 Lv05 T14 [combat] reply={"m":4} -> move 4 | tok=845p(384c)+5o 502ms
  r0:DGDSTDDS r1:GSCGSCDG r2:GTDXCGGS r3:SDCDXGGD r4:DCCSDCDX r5:TGSXCSGT r6:DXCTDSCC
#062 Lv05 T15 [combat] reply={"m":0} -> move 0 | tok=864p(384c)+5o 470ms
  r0:DXSTXDDS r1:GGCCSCDG r2:GGDTTGGS r3:STGCCGGD r4:DCDSDCDX r5:TGSXCSGT r6:DXCTDSCC
#063 Lv05 T16 [combat] reply={"m":5} -> move 5 | tok=877p(384c)+5o 412ms
  r0:DXDGXDDS r1:GGSGCDDG r2:GGDTXSGS r3:STGTTGGD r4:DCDSDGDX r5:TGSXCSGT r6:DXCTDSCC
#064 Lv05 T17 [combat] reply={"m":0} -> move 0 | tok=859p(384c)+5o 486ms
  r0:DXDGXXGS r1:GGSGXDTG r2:GGDTCDSS r3:STGTXSCD r4:DCDSTGXX r5:TGSXCSDT r6:DXCTDSCC
#065 Lv05 T17 [power_draft] reply={"p":1} -> pick 1 | tok=732p(384c)+5o 491ms
#066 Lv06 T01 [combat] reply={"m":2} -> move 2 | tok=974p(384c)+5o 733ms
  r0:GDXXCXCS r1:CGTXSDCX r2:DCGDTSDT r3:TGDDSXGS r4:TGSSDCDX r5:CTGXCXCT r6:CGTDCGST
#067 Lv06 T02 [combat] reply={"m":6} -> move 6 | tok=983p(384c)+5o 485ms
  r0:GCXXCXCS r1:CDTXSDCX r2:DDCDTSDT r3:TXDDSXGS r4:TDSSDCDX r5:CTGXCXCT r6:CGTDCGST
#068 Lv06 T03 [combat] reply={"m":4} -> move 4 | tok=892p(384c)+5o 480ms
  r0:GXCGXXCS r1:CGTSCDCX r2:DTTXTSDT r3:TCCDSXGS r4:TXSSDCDX r5:CTGXCXCT r6:CGTDCGST
#069 Lv06 T04 [combat] reply={"m":4} -> move 4 | tok=874p(384c)+5o 399ms
  r0:GXCGSDDS r1:CGTGCXCX r2:DTTSSDDT r3:TCCDCSGS r4:TXSSCDDX r5:CTGXTXCT r6:CGTDSGST
#070 Lv06 T05 [combat] reply={"m":0} -> move 0 | tok=806p(384c)+5o 492ms
  r0:TCDCDXGS r1:GGDDTSDX r2:CXXGTDCT r3:DGTGCXGS r4:TXSSCDDX r5:CTGXTXCT r6:CGTDSGST
#071 Lv06 T06 [combat] reply={"m":8} -> move 8 | tok=942p(384c)+5o 499ms
  r0:CXSCSTDS r1:SDDSDCXT r2:XDCXGTSD r3:DTDTGDDC r4:SGTSSCSS r5:CCXDTXSD r6:CTDXCDTX
#072 Lv06 T07 [combat] reply={"m":1} -> move 1 | tok=915p(384c)+5o 492ms
  r0:DGGCSTDS r1:CSSCDCXT r2:SXSSGTSD r3:XDCXGDDC r4:SGDSSCSS r5:CCXDTXSD r6:CTDXCDTX
#073 Lv06 T08 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=876p(384c)+9o 512ms
  r0:DGGTSTDS r1:DGGCDCXT r2:CXSCGTSD r3:XDCXGDDC r4:SGDSSCSS r5:CCXDTXSD r6:CTDXCDTX
#074 Lv06 T09 [combat] reply={"m":6} -> move 6 | tok=985p(384c)+5o 489ms
  r0:GCCXSTDS r1:DGGTDCXT r2:DGGCGTSD r3:CDSTGDDC r4:SGDSSCSS r5:CCXDTXSD r6:CTDXCDTX
#075 Lv06 T10 [combat] reply={"m":4} -> move 4 | tok=866p(384c)+5o 482ms
  r0:DTCXSTDS r1:SCGTDCXT r2:DXSCGTSD r3:GXSTGDDC r4:DCCSSCSS r5:XCGXTXSD r6:STSXCDTX
#076 Lv06 T11 [combat] reply={"m":1} -> move 1 | tok=810p(384c)+5o 496ms
  r0:DTCXSDXC r1:SCGTDCSG r2:DXSCGTDS r3:GXSTGCXT r4:DCCSCTSC r5:XCGXTXSD r6:STSXCDTX
#077 Lv06 T12 [combat] reply={"m":0} -> move 0 | tok=892p(384c)+5o 503ms
  r0:DSCCSDXC r1:SCCXDCSG r2:DGGTGTDS r3:GSSCGCXT r4:DTSTSTSC r5:CCGXTXSD r6:STSXCDTX
#078 Lv06 T13 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=893p(384c)+9o 529ms
  r0:DTSSCTXC r1:SSCXSCSG r2:DGGTGTDS r3:GSSCGCXT r4:DTSTSTSC r5:CCGXTXSD r6:STSXCDTX
#079 Lv06 T14 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=858p(384c)+9o 479ms
  r0:DDGSCTXC r1:TGCXSCSG r2:CSCTGTDS r3:CTSCGCXT r4:DSXTSTSC r5:XTGXTXSD r6:STSXCDTX
#080 Lv06 T15 [combat] reply={"m":3} -> move 3 | tok=919p(384c)+5o 480ms
  r0:DDGGCTXC r1:TGTXSCSG r2:CSDSGTDS r3:CTGSGCXT r4:DSTXSTSC r5:XTGTTXSD r6:STSSCDTX
#081 Lv06 T16 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=931p(384c)+9o 491ms
  r0:CDSCCTXC r1:DDTGSCSG r2:DCGXGTDS r3:CTDSGCXT r4:CDGSSTSC r5:DDSXTXSD r6:XGGTCDTX
#082 Lv06 T17 [combat] reply={"m":3} -> move 3 | tok=920p(384c)+5o 493ms
  r0:XCSXCDXC r1:TXTGSTSG r2:CDGXGTDS r3:CTDSGCXT r4:DDGSSTSC r5:DDSXTXSD r6:XGGTCDTX
#083 Lv06 T18 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=918p(384c)+9o 521ms
  r0:XTSXCDXC r1:TDTGSTSG r2:CGGXGTDS r3:CCTSGCXT r4:DDGSSTSC r5:DXSXTXSD r6:XGGTCDTX
#084 Lv06 T19 [combat] reply={"m":0} -> move 0 | tok=888p(384c)+5o 488ms
  r0:XXGSSDXC r1:TTSXCTSG r2:CDTXSTDS r3:CCTSGCXT r4:DDGSSTSC r5:DXSXTXSD r6:XGGTCDTX
#085 Lv06 T20 [combat] reply={"m":0} -> move 0 | tok=840p(384c)+5o 486ms
  r0:XXDDCDXC r1:TTGDCTSG r2:CDTTXTDS r3:CCTTGCXT r4:DDGXSTSC r5:DXSXTXSD r6:XGGTCDTX
#086 Lv06 T21 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=780p(384c)+9o 513ms
  r0:XCCSXCXC r1:XXDDCTSG r2:CDGTXTDS r3:CCTTGCXT r4:DDGXSTSC r5:DXSXTXSD r6:XGGTCDTX
#087 Lv06 T22 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=959p(384c)+9o 534ms
  r0:CDGXTDCD r1:SSDGGXDC r2:XCTDTTGS r3:GTCDGGDX r4:SSDGXSDS r5:TGCSGDTG r6:CCDDGXXG
#088 Lv06 T23 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=884p(384c)+9o 495ms
  r0:CDGXTDCD r1:SSDGCXDC r2:XCTDTTGS r3:GTCDGGDX r4:SSDXTSDS r5:TGCSGDTG r6:CCDDTXXG
#089 Lv06 T24 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=856p(384c)+9o 451ms
  r0:STXXTDSD r1:CDGGCXXC r2:SSDDTTGS r3:XCTDGGCX r4:GTCXTSGS r5:SSDSGDTG r6:TGDDTXXG
#090 Lv06 T25 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=907p(384c)+9o 509ms
  r0:SCGSXGDD r1:CTXCTDSC r2:SSGGTTGS r3:XCTDGGCX r4:GTCXTSGS r5:SSDSGDTG r6:TGDDTXXG
#091 Lv06 T26 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=814p(384c)+9o 691ms
  r0:XDTSXTDD r1:SSDDTGSC r2:CTTXDDGS r3:SSXGGTCX r4:XCTDXSGS r5:GTCSGDTG r6:TGDCTXXG
#092 Lv06 T27 [combat] reply={"m":4} -> move 4 | tok=922p(384c)+5o 504ms
  r0:XTXGXCCS r1:SSTSTTDC r2:CTTXDGSG r3:SSXGGDGX r4:XCTDXTCD r5:GTCSGSSC r6:TGDCTDTS
#093 Lv06 T28 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=954p(384c)+9o 494ms
  r0:XTXTGXGS r1:SSTGXTSS r2:CTTSTTDG r3:SSXXDDSX r4:XCTDXTCD r5:GTCSGSSC r6:TGDCTDTS
#094 Lv06 T28 [bounty_draft] reply={"p":2} -> pick 2 | tok=720p(384c)+5o 486ms
#095 Lv07 T01 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=902p(384c)+9o 500ms
  r0:SXGXGTCT r1:DDCSXCSS r2:GSXGXXTG r3:CCDTGDTX r4:TCGCXDDX r5:TTDGSXGG r6:XSCGDGTG
#096 Lv07 T02 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=877p(384c)+9o 494ms
  r0:SXGGXDGT r1:DDCSSTSS r2:GSXGGXTG r3:CCDTGDTX r4:TCGCXDDX r5:TTDGSXGG r6:XSCGDGTG
#097 Lv07 T03 [combat] reply={"m":4} -> move 4 | tok=1080p(384c)+5o 479ms
  r0:GSXCGXXT r1:XGGSSGXT r2:SXTGSTTS r3:GSGTDSGX r4:TCGTGSDX r5:TTDGSCGG r6:XSCGDGTG
#098 Lv07 T04 [combat] reply={"m":12} -> move 12 | tok=1057p(384c)+5o 526ms
  r0:GSDGGXXT r1:XGCGSGXT r2:SXGTSTTS r3:GSGCDSGX r4:TCXSGSDX r5:TTDGSCGG r6:XSCGDGTG
#099 Lv07 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=988p(384c)+9o 496ms
  r0:GSDGCSTC r1:XCXXDTCT r2:SXTTDXXT r3:GSGGSGTS r4:TCTTSTGX r5:TTXCDSDX r6:XSCGDCTG
#100 Lv07 T06 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=965p(384c)+9o 484ms
  r0:CCSTCSTC r1:GSDGDTCT r2:SCTTDXXT r3:GSGGSGTS r4:TCTTSTGX r5:TTXCDSDX r6:XSCGDCTG
#101 Lv07 T07 [combat] reply={"m":5} -> move 5 | tok=902p(384c)+5o 539ms
  r0:CTGCCSTC r1:CCSTDTCT r2:GSDGDXXT r3:SCTTSGTS r4:GSGGSTGX r5:TCXCDSDX r6:XSCGDCTG
#102 Lv07 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=947p(384c)+9o 575ms
  r0:CGTSCSTC r1:CTGCDTCT r2:GGSTDXXT r3:SSDGSGTS r4:GCTTSTGX r5:TSGGDSDX r6:XSXGDCTG
#103 Lv07 T09 [combat] reply={"m":8} -> move 8 | tok=932p(384c)+5o 605ms
  r0:CGTSCDTX r1:CTGCDSCG r2:GGSTDTCS r3:SSDGSGTS r4:GCTTSTGX r5:TSGGDSDX r6:XSXGDCTG
#104 Lv07 T10 [combat] reply={"m":4} -> move 4 | tok=920p(384c)+5o 464ms
  r0:CGTSDXSX r1:CTGCTDTG r2:GGSTGSCS r3:SSDGSTCS r4:GCTTSGTX r5:TSGGDTGX r6:XSXGCCTG
#105 Lv07 T11 [combat] reply={"m":0} -> move 0 | tok=899p(384c)+5o 611ms
  r0:CXDGDXSX r1:CSDSTDTG r2:GGTSGSCS r3:STGCSTCS r4:GCSTSGTX r5:TGDGDTGX r6:XCXGCCTG
#106 Lv07 T12 [combat] reply={"m":6} -> move 6 | tok=909p(384c)+5o 754ms
  r0:DSCGCXSX r1:CXDSSDTG r2:CSDGTSCS r3:STTCDTCS r4:GCSTTGTX r5:TGDGDTGX r6:XCXGCCTG
#107 Lv07 T13 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=835p(384c)+9o 434ms
  r0:DSCSXTSX r1:CXDGCGTG r2:CSDSSGCS r3:STTGTXCS r4:GCSCDDGX r5:TGDGDSGX r6:XCXGCCTG
#108 Lv07 T14 [combat] reply={"m":7} -> move 7 | tok=940p(384c)+5o 486ms
  r0:XSDTXTSX r1:TGDXXGTG r2:CSGTCGCS r3:CSTGGXCS r4:GCTCDDGX r5:TGCGDSGX r6:XCXGCCTG
#109 Lv07 T15 [combat] reply={"m":3} -> move 3 | tok=901p(384c)+5o 522ms
  r0:XDGXTTSX r1:TSDCSGTG r2:CGDTCGCS r3:CSGGXXCS r4:GSTTXDGX r5:TGTXCSGX r6:XCXTCCTG
#110 Lv07 T16 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=854p(384c)+9o 508ms
  r0:XCGSGSDX r1:TDSCTXSG r2:CGGXCGCS r3:CXDTSGCS r4:DSDSCXGX r5:TSTGXDGX r6:XCXCCSTG
#111 Lv07 T17 [combat] reply={"m":7} -> move 7 | tok=995p(384c)+5o 480ms
  r0:XCGXSSDX r1:TDXSGXSG r2:CSXCTGCS r3:CXCXCGCS r4:DSDTSXGX r5:TSDSCDGX r6:XXTGXSTG
#112 Lv07 T18 [combat] reply={"m":4} -> move 4 | tok=981p(384c)+5o 496ms
  r0:XXSGCSDX r1:TSDCSXSG r2:CGGXGGCS r3:CXXSTGCS r4:DCSTSXGX r5:TGDSCDGX r6:XXTGXSTG
#113 Lv07 T19 [combat] reply={"m":1} -> move 1 | tok=944p(384c)+5o 680ms
  r0:STDXCSDX r1:CXSGSXSG r2:XSDCGGCS r3:XGGSTGCS r4:TDSTSXGX r5:TGDSCDGX r6:XXTGXSTG
#114 Lv07 T19 [bounty_draft] reply={"p":2} -> pick 2 | tok=730p(384c)+5o 408ms
#115 Lv08 T01 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=889p(384c)+9o 521ms
  r0:DXTGXCDG r1:SCSDGCXX r2:GDXTTDGD r3:TDGXXDSD r4:GTDDGCXX r5:TCCXXSXX r6:XGTSDGTG
#116 Lv08 T02 [combat] reply={"m":0} -> move 0 | tok=846p(384c)+5o 487ms
  r0:DXDSTDSS r1:SCTGXCDG r2:GDSDGCXX r3:TDGTTDGD r4:GTDDGDSD r5:TCCXSCXX r6:XGTSDGTG
#117 Lv08 T03 [combat] reply={"m":0} -> move 0 | tok=854p(384c)+5o 572ms
  r0:GCGTTDSS r1:DXDSXCDG r2:SCTGGCXX r3:DDSDTDGD r4:SGGTGDSD r5:GCCXSCXX r6:XGTSDGTG
#118 Lv08 T04 [combat] reply={"m":4} -> move 4 | tok=926p(384c)+5o 519ms
  r0:STSTTDSS r1:GCGSXCDG r2:DTDGGCXX r3:SDTSTDGD r4:SCGTGDSD r5:CXCXSCXX r6:XCTSDGTG
#119 Lv08 T05 [combat] reply={"m":4} -> move 4 | tok=928p(384c)+5o 485ms
  r0:TDCDTSXX r1:STGTTDSS r2:GCSSCCDG r3:DTDSTDGD r4:SDTTGDSD r5:SXGXSCXX r6:XCTSDGTG
#120 Lv08 T06 [combat] reply={"m":6} -> move 6 | tok=936p(384c)+5o 510ms
  r0:TDCDTGXX r1:STGTTXSS r2:GCSSCXCG r3:DTDSTGGD r4:SDTTGSSD r5:SXGXSCXX r6:XCTSDGTG
#121 Lv08 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=854p(384c)+9o 496ms
  r0:TDGSXXSC r1:SDCDCDDX r2:GTCSTGXS r3:DCGDTXSG r4:STSTCXCD r5:SXGDCSSD r6:XCTTDGTG
#122 Lv08 T08 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=815p(384c)+9o 515ms
  r0:TDGSXSSC r1:SDCDCXDX r2:GTCSTDGS r3:DCGDTXSG r4:STSTCDCD r5:SXGDCSSD r6:XCTTDGTG
#123 Lv08 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=840p(384c)+9o 461ms
  r0:TDTXTSDC r1:SDSDCXDX r2:GTTSTDGS r3:DGGDTXSG r4:STSTCDCD r5:SXGDCSSD r6:XCTTDGTG
#124 Lv08 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=840p(384c)+9o 490ms
  r0:TDTSCXDC r1:SDSDCSDX r2:GTTSGDGS r3:DGGDSXSG r4:STSTGDCD r5:SXGDDSSD r6:XCTTDGTG
#125 Lv08 T11 [combat] reply={"m":5} -> move 5 | tok=911p(384c)+5o 509ms
  r0:TDTTCXDC r1:SDDTGSDX r2:GTTCXDGS r3:DGGDCXSG r4:STSTCGCD r5:SXGDGSSD r6:XCTTSGTG
#126 Lv08 T12 [combat] reply={"m":6} -> move 6 | tok=892p(384c)+5o 485ms
  r0:TDTTDXSC r1:SDDTXSDX r2:GTTXSGCS r3:DGGDCXSG r4:STSTGGCD r5:SXGDGSSD r6:XCTTSGTG
#127 Lv08 T13 [combat] reply={"m":0} -> move 0 | tok=884p(384c)+5o 402ms
  r0:TCCDCGSC r1:SGDGSXTX r2:GDCTGSDS r3:DGGCSGCG r4:STSTCXSD r5:SXGDGGCD r6:XCTTGGTG
#128 Lv08 T14 [combat] reply={"m":3} -> move 3 | tok=883p(384c)+5o 655ms
  r0:TTSGDGSC r1:SGDGSXTX r2:GCSTGSDS r3:DGGCSGCG r4:STSTCXSD r5:SXGDGGCD r6:XCTTGGTG
#129 Lv08 T15 [combat] reply={"m":3} -> move 3 | tok=848p(384c)+5o 491ms
  r0:TTSGSTSC r1:SGDGSXTX r2:GCSTGDDS r3:DGGCDGCG r4:STSTCXSD r5:SXGDGXCD r6:XCTTGGTG
#130 Lv08 T16 [combat] reply={"m":4} -> move 4 | tok=914p(384c)+5o 437ms
  r0:TTSGXDCC r1:SGDGDXSX r2:GCSTCCTS r3:DGGCGSCG r4:STSTCTSD r5:SXGDGGCD r6:XCTTGGTG
#131 Lv08 T17 [combat] reply={"m":1} -> move 1 | tok=919p(384c)+5o 515ms
  r0:TCGTCDCC r1:STSGGSSX r2:GGDXCCTS r3:DCSTDSCG r4:STSTDTSD r5:SXGDGGCD r6:XCTTGGTG
#132 Lv08 T18 [combat] reply={"m":8} -> move 8 | tok=974p(384c)+5o 488ms
  r0:TCGTDDXT r1:STSGTSSX r2:GGDXCCTS r3:DCSTCSCG r4:STSTGTSD r5:SXGGCGCD r6:XCTTGGTG
#133 Lv08 T19 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=966p(384c)+9o 497ms
  r0:TCTSSXGT r1:STGGCGTX r2:GGSDGTXS r3:DCDDGDTG r4:STSTSCCD r5:SXSGDSSD r6:XCTXCGTG
#134 Lv08 T20 [combat] reply={"m":4} -> move 4 | tok=942p(384c)+5o 499ms
  r0:TCTGGXGT r1:STTSGCTX r2:GGSDDTXS r3:DCDDSDTG r4:STSTSCCD r5:SXSGDSSD r6:XCTXCGTG
#135 Lv08 T20 [bounty_draft] reply={"p":2} -> pick 2 | tok=728p(384c)+5o 505ms
#136 Lv09 T01 [combat] reply={"m":1} -> move 1 | tok=920p(384c)+5o 501ms
  r0:TXSGXDCD r1:DDGTXXTC r2:XCCXCTGD r3:SXGSGCXG r4:DCSDGGDC r5:SXDGXDDG r6:SCCTCCXS
#137 Lv09 T02 [combat] reply={"m":4} -> move 4 | tok=949p(384c)+5o 487ms
  r0:TCDCSDCD r1:DDSGCXTC r2:DXGTCTGD r3:STGSGCXG r4:DCSDGGDC r5:SXDGXDDG r6:SCCTCCXS
#138 Lv09 T03 [combat] reply={"m":12} -> move 12 | tok=1032p(384c)+5o 496ms
  r0:GCDCSDCD r1:GDSGTXTC r2:CXGTGTGD r3:GTGSSGXG r4:TCSDGGDC r5:SXDGXDDG r6:TCCTCCXS
#139 Lv09 T04 [combat] reply={"m":5,"t":0} -> tmove 0 5 | tok=975p(384c)+9o 513ms
  r0:GCDXTTDX r1:GDGTGCCD r2:CXDSTDGC r3:GTSSCCGD r4:TCGCXTCG r5:SXDDSCTC r6:TCTGXDXS
#140 Lv09 T05 [combat] reply={"m":7} -> move 7 | tok=944p(384c)+5o 492ms
  r0:GCDTCSST r1:GDGXTGDX r2:CXDTGTCD r3:GTSSTCGC r4:TCGSXDGD r5:SXDDSTTG r6:TCTGXDXS
#141 Lv09 T06 [combat] reply={"m":1} -> move 1 | tok=976p(384c)+5o 488ms
  r0:GCDTCSSG r1:GDGXTSSX r2:CXDTGGXS r3:GTSSTTGD r4:TCGSXDGT r5:SXDDSTTG r6:TCTGXDXS
#142 Lv09 T07 [combat] reply={"m":5} -> move 5 | tok=983p(384c)+5o 537ms
  r0:GCGSCSSG r1:GGTCXSSX r2:CXXTGGXS r3:GTSSTTGD r4:TCGSXDGT r5:SXDDSTTG r6:TCTGXDXS
#143 Lv09 T08 [combat] reply={"m":0,"t":0} -> tmove 0 0 | tok=1010p(384c)+9o 460ms
  r0:GCGTDGXC r1:GGTSXCGX r2:CXXDGCDS r3:GTSGTDTD r4:TCGXXTGT r5:SXDDSXTG r6:TCTGXTXS
#144 Lv09 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=915p(384c)+9o 492ms
  r0:CTSCDTXC r1:GCTTDGGX r2:CXXSXCDS r3:GTSDGCTD r4:TCGGTDGT r5:SXDDSTTG r6:TCTGXTXS
#145 Lv09 T10 [combat] reply={"m":3} -> move 3 | tok=937p(384c)+5o 494ms
  r0:CTXXDTXC r1:GCTDDGGX r2:CCSCSCDS r3:GTSDGCTD r4:TCGGTDGT r5:SXDDSTTG r6:TCTGXTXS
#146 Lv09 T11 [combat] reply={"m":1} -> move 1 | tok=916p(384c)+5o 503ms
  r0:CSXXDTXC r1:GGTDDGGX r2:TGSCSCDS r3:GTSDGCTD r4:TSGGTDGT r5:SXDDSTTG r6:TCTGXTXS
#147 Lv09 T12 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=940p(384c)+9o 491ms
  r0:SCCXDTXC r1:XTTDDGGX r2:DCDCSCDS r3:CSGDGCTD r4:GGTGTDGT r5:SXDDSTTG r6:TCTGXTXS
#148 Lv09 T13 [combat] reply={"m":3} -> move 3 | tok=908p(384c)+5o 507ms
  r0:CGTSDTXC r1:SCCXDGGX r2:XTTDSCDS r3:DCDCGCTD r4:CSTDTDGT r5:SXDDSTTG r6:TCTGXTXS
#149 Lv09 T14 [combat] reply={"m":2} -> move 2 | tok=988p(384c)+5o 482ms
  r0:CGTXDTXC r1:SCCTDGGX r2:XTTCSCDS r3:DCCTGCTD r4:CSTSTDGT r5:SXDXSTTG r6:TCTGXTXS
#150 Lv09 T15 [combat] reply={"m":3} -> move 3 | tok=937p(384c)+5o 500ms
  r0:DTTDGTXC r1:CCGTDGGX r2:SGCXSCDS r3:XGTTGCTD r4:DSTSTDGT r5:SXDXSTTG r6:TCTGXTXS
#151 Lv09 T16 [combat] reply={"m":13} -> move 13 | tok=978p(384c)+5o 509ms
  r0:TXTGGTXC r1:CTCSDGGX r2:TGGTSCDS r3:XGTTGCTD r4:DSTSTDGT r5:SXDXSTTG r6:TCTGXTXS
#152 Lv09 T17 [combat] reply={"m":4} -> move 4 | tok=998p(384c)+5o 480ms
  r0:TXXGGTXC r1:CXTSDGGX r2:TGXTSCDS r3:XXTTGCTD r4:DSCSTDGT r5:SXGXSTTG r6:TCDGXTXS
#153 Lv09 T18 [combat] reply={"m":5} -> move 5 | tok=940p(384c)+5o 508ms
  r0:TGXGGTXC r1:CXTSDGGX r2:TDGTSCDS r3:XCTTGCTD r4:DSCSTDGT r5:SXGXSTTG r6:TCDGXTXS
#154 Lv09 T19 [combat] reply={"m":0} -> move 0 | tok=878p(384c)+5o 490ms
  r0:TGXGDCXC r1:CXXTSTXX r2:TDTSDCDS r3:XCGTSCTD r4:DSCSGDGT r5:SXGXSTTG r6:TCDGXTXS
#155 Lv09 T20 [combat] reply={"m":3} -> move 3 | tok=905p(384c)+5o 513ms
  r0:TGXGDCSC r1:CXXTSTCX r2:TDTSDDXS r3:XCGTSTTD r4:DSCSGDGT r5:SXGXSTTG r6:TCDGXTXS
#156 Lv09 T21 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=859p(384c)+9o 512ms
  r0:TGXGTDGC r1:CXXSSDSX r2:TDTSSTTS r3:XCGGDDXD r4:DSCTGDGT r5:SXGXSTTG r6:TCDGXTXS
#157 Lv09 T21 [bounty_draft] reply={"p":1} -> pick 1 | tok=728p(384c)+5o 486ms
#158 Lv10 T01 [combat] reply={"m":8} -> move 8 | tok=1162p(384c)+5o 609ms
  r0:DGGSGTGG r1:GCXGGXXT r2:GGSTDCXC r3:CXTTCTSS r4:XXDSTSCS r5:TTXTTXST r6:DSSXSCGD
#159 Lv10 T02 [combat] reply={"m":14} -> move 14 | tok=1224p(384c)+5o 528ms
  r0:DGCGDTGG r1:GCGSGXXT r2:GGXGCCXC r3:CXSTGCSS r4:XXDSGSCS r5:TTXTDXST r6:DSSXSCGD
#160 Lv10 T03 [combat] reply={"m":12} -> move 12 | tok=1200p(384c)+5o 520ms
  r0:DGCGXCXG r1:GCGSXTGT r2:GGXCGCXC r3:CXSTCCSS r4:XXDSTSCS r5:TTXTGXST r6:DSSXSCGD
#161 Lv10 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=925p(384c)+9o 535ms
  r0:DDCGDXDS r1:GDGSXDCG r2:GCXCXCXT r3:CGSTGTGC r4:XCDSTCXS r5:TGTTGXST r6:DSSXSCGD
#162 Lv10 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=911p(384c)+9o 480ms
  r0:TSCGTDDS r1:STGSSDCG r2:TSXCSCXT r3:DDSTGTGC r4:XDDSTCXS r5:TGTTGXST r6:DSSXSCGD
#163 Lv10 T06 [combat] reply={"m":1} -> move 1 | tok=929p(384c)+5o 489ms
  r0:CXTCTDDS r1:TDCSSDCG r2:CGXCSCXT r3:DDSTGTGC r4:XDDSTCXS r5:TGTTGXST r6:DSSXSCGD
#164 Lv10 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=862p(384c)+9o 523ms
  r0:SGTXTDDS r1:CXCGSDCG r2:TDSCSCXT r3:CGXTGTGC r4:XDSSTCXS r5:TGTTGXST r6:DSSXSCGD
#165 Lv10 T08 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=866p(384c)+9o 498ms
  r0:SGTCGGDS r1:CXCXTTCG r2:TDSGSGXT r3:CGXCSXGC r4:XDSSGDXS r5:TGTTGDST r6:DSSXSXGD
#166 Lv10 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=861p(384c)+9o 479ms
  r0:SGTCDSXD r1:CXCXTCCS r2:TDSGSGXT r3:CGXCSTDC r4:XDSSGDCS r5:TGTTGDST r6:DSSXSXGD
#167 Lv10 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=850p(384c)+9o 512ms
  r0:SGTGSDCD r1:CXTDXSXS r2:TDCXTGXT r3:CGSGSTDC r4:XDXCGDCS r5:TGTTGDST r6:DSSXSXGD
#168 Lv10 T11 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=1003p(384c)+9o 486ms
  r0:SGXGXGCD r1:CXXDDCXS r2:TDTGSDXT r3:CGTDSDTC r4:XDCXXSCS r5:TGXCXGST r6:DSSXSXGD
#169 Lv10 T12 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=889p(384c)+9o 534ms
  r0:SGCXTCCD r1:CGXGCSXS r2:TXXDTDXT r3:CDTGXDTC r4:XGTDDSCS r5:TDCXSGST r6:DGXCSXGD
#170 Lv10 T13 [combat] reply={"m":4} -> move 4 | tok=948p(384c)+5o 455ms
  r0:SCGGXTCD r1:CGCTDCXS r2:TGCGGSXT r3:CDXDTDTC r4:XGTGTCCS r5:TDTDCSST r6:DGCCTGGD
#171 Lv10 T14 [combat] reply={"m":5} -> move 5 | tok=887p(384c)+5o 494ms
  r0:SCCGXSGC r1:CDSTDTCD r2:TXDGGCXS r3:CDXDTSXT r4:XGTGTDTS r5:TDTDCSST r6:DGCCTGGD
#172 Lv10 T15 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=888p(384c)+9o 528ms
  r0:SCTGSDTC r1:CDCGCTGD r2:TXSTSTCS r3:CDDGDCXT r4:XGXDTSXS r5:TDTGGDTT r6:DGTDDSSD
#173 Lv10 T16 [combat] reply={"m":3} -> move 3 | tok=936p(384c)+5o 515ms
  r0:SCTTXDTC r1:CCTGSTGD r2:TDCGCTCS r3:CXSTSCXT r4:XGXGTSXS r5:TDTGGDTT r6:DGTDDSSD
#174 Lv10 T17 [combat] reply={"m":0} -> move 0 | tok=930p(384c)+5o 464ms
  r0:CDGXDDTC r1:SCXGXTGD r2:CCTDSTCS r3:TDTDSCXT r4:CGSGTSXS r5:TDTTGDTT r6:DGTDDSSD
#175 Lv10 T18 [combat] reply={"m":6} -> move 6 | tok=980p(384c)+5o 482ms
  r0:DDCDGDTC r1:STGGDTGD r2:CDTDSTCS r3:TDTDSCXT r4:CGSGTSXS r5:TDTTGDTT r6:DGTDDSSD
#176 Lv10 T19 [combat] reply={"m":9} -> move 9 | tok=960p(384c)+5o 500ms
  r0:DDCDGDTC r1:STGXGTGD r2:CDTTSTCS r3:TDTDSCXT r4:CGSGTSXS r5:TDTTGDTT r6:DGTDDSSD
#177 Lv10 T20 [combat] reply={"m":6} -> move 6 | tok=997p(384c)+5o 591ms
  r0:DDCTGSTC r1:STGXXTGD r2:CDTTGTCS r3:TDTDTCXT r4:CGSGCTXS r5:TDTTXDTT r6:DGTDDSSD
#178 Lv10 T21 [combat] reply={"m":1} -> move 1 | tok=874p(384c)+5o 499ms
  r0:DDXXCCTC r1:STCTGSGD r2:CDGXXTCS r3:TDTDGCXT r4:CGSGCTXS r5:TDTTXDTT r6:DGTDDSSD
#179 Lv10 T22 [combat] reply={"m":0} -> move 0 | tok=867p(384c)+5o 507ms
  r0:DDSDCSGT r1:STCTGSGD r2:CDGXXTCS r3:TDTDGCXT r4:CGSGCTXS r5:TDTTXDTT r6:DGTDDSSD
#180 Lv10 T23 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=874p(384c)+9o 510ms
  r0:CDDTTSGT r1:DCXSXSGD r2:DXGDCTCS r3:CCSTGCXT r4:CSSDCTXS r5:TDTTXDTT r6:DGTDDSSD
#181 Lv10 T24 [combat] reply={"m":8} -> move 8 | tok=915p(384c)+5o 483ms
  r0:CDDCGCSD r1:DCXTSSTT r2:DXGSTGGD r3:CCSDXSGS r4:CSSTGSXT r5:TDTDCTXS r6:DGTTXSSD
#182 Lv10 T25 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=857p(384c)+9o 506ms
  r0:CDSCXSSD r1:DCDCGSTT r2:DXXTSXGD r3:CCGSTCGS r4:CSSDXSXT r5:TDSTGGXS r6:DGTDCXSD
#183 Lv10 T26 [combat] reply={"m":0} -> move 0 | tok=971p(384c)+5o 509ms
  r0:XSDCGCGD r1:CCSCXSGT r2:DXXTGSSD r3:CCGSSXCS r4:CSSDTCST r5:TDSTXSTS r6:DGTDCSGD
#184 Lv10 T26 [power_draft] reply={"p":1} -> pick 1 | tok=761p(384c)+5o 509ms
#185 Lv11 T01 [combat] reply={"m":10} -> move 10 | tok=1091p(384c)+5o 496ms
  r0:GGCCTCXC r1:CXXSTTSS r2:DSDDCSGS r3:XCDGSGGT r4:XGCDSXXS r5:DXCGTGDT r6:XCTCDCDS
#186 Lv11 T02 [combat] reply={"m":1} -> move 1 | tok=1097p(384c)+5o 459ms
  r0:SGCCTCXC r1:TXXSTTSS r2:XSDDCSGS r3:CCDGSGGT r4:GGCDSXXS r5:CDCGTGDT r6:DCTCDCDS
#187 Lv11 T03 [combat] reply={"m":5} -> move 5 | tok=1015p(384c)+5o 496ms
  r0:DXGCTTDC r1:SGCSTCXC r2:TSDDCTGS r3:CCDGSGGT r4:GGCDSXXS r5:CDCGTGDT r6:DCTCDCDS
#188 Lv11 T04 [combat] reply={"m":5} -> move 5 | tok=1015p(384c)+5o 507ms
  r0:DXGCDXDC r1:SGCSTDDC r2:TSDDCCXS r3:CCDSCSGT r4:GGCDSXXS r5:CDCGTGDT r6:DCTCDCDS
#189 Lv11 T05 [combat] reply={"m":1} -> move 1 | tok=1026p(384c)+5o 495ms
  r0:DXGSSGDC r1:SGGTCCDC r2:TSCDDXXS r3:CCSCDDGT r4:GGDDTXXS r5:CDCGTGDT r6:DCTCDCDS
#190 Lv11 T06 [combat] reply={"m":13} -> move 13 | tok=1109p(384c)+5o 624ms
  r0:DGCXCGDC r1:DXGGSGDC r2:SGGSCCXS r3:TSSTDXGT r4:GGDDTXXS r5:CDCGTGDT r6:DCTCDCDS
#191 Lv11 T07 [combat] reply={"m":11} -> move 11 | tok=1075p(384c)+5o 469ms
  r0:GXCXGCTC r1:SSTGCTGC r2:DGCSSDDS r3:DXGTDDGT r4:TGGDTSXS r5:GGDGTXDT r6:DDTCDCDS
#192 Lv11 T08 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=987p(384c)+9o 513ms
  r0:GXCXGCTC r1:GXCGCTGC r2:SSXSSDDS r3:DGCTDDGT r4:DXTDTSXS r5:TGCDTXDT r6:DDTCDCDS
#193 Lv11 T09 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=963p(384c)+9o 474ms
  r0:GXXGGXTC r1:GXSTCCGC r2:SSGXGCDS r3:DGTXGTGT r4:DXXGCDXS r5:TGCDTXDT r6:DDTCDCDS
#194 Lv11 T10 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=934p(384c)+9o 506ms
  r0:CDGSDTTC r1:GDSCGXGC r2:GXXTSCDS r3:DXGXSTGT r4:DGTGCDXS r5:TGCDTXDT r6:DDTCDCDS
#195 Lv11 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=877p(384c)+9o 796ms
  r0:CXGSDTTC r1:GXSCGXGC r2:GGXTSCDS r3:DTXXSTGT r4:DDTGCDXS r5:TCCDTXDT r6:DXTCDCDS
#196 Lv11 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=842p(384c)+9o 515ms
  r0:GGTSDTTC r1:GXDCGXGC r2:DSCTSCDS r3:XTGXSTGT r4:CDTGCDXS r5:GCCDTXDT r6:TXTCDCDS
#197 Lv11 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=861p(384c)+9o 485ms
  r0:SGCSGTTC r1:GGTCGXGC r2:GXDTSCDS r3:DSCXSTGT r4:XTGGCDXS r5:GDTDTXDT r6:TXTCDCDS
#198 Lv11 T14 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=905p(384c)+9o 481ms
  r0:SSCSGTDX r1:GGTCGTTC r2:SXDTSXTC r3:DSCXSCGS r4:XTGGCXGS r5:GDTDTXDT r6:TXTCDCGS
#199 Lv11 T14 [bounty_draft] reply={"p":2} -> pick 2 | tok=756p(384c)+5o 490ms
#200 Lv12 T01 [combat] reply={"m":6} -> move 6 | tok=1118p(384c)+5o 506ms
  r0:CXXTDDTS r1:XSTDSDSD r2:SXDDXXSX r3:GXXTCTTS r4:STCXTDSC r5:TDCXDCCG r6:TXDCSSXG
#201 Lv12 T02 [combat] reply={"m":12,"t":0} -> tmove 0 12 | tok=1109p(384c)+9o 577ms
  r0:CTXTDDTS r1:SCTDSDSD r2:STDDXXSX r3:GXXTCTTS r4:STCXTDSC r5:TDCXDCCG r6:TXDCSSXG
#202 Lv12 T03 [combat] reply={"m":4} -> move 4 | tok=1094p(384c)+5o 415ms
  r0:CTXTDTXD r1:SCTDSDSS r2:STDDXXGX r3:GXXTCTCT r4:STCXTDTC r5:TDCXDCCG r6:TXDCSSXG
#203 Lv12 T04 [combat] reply={"m":5} -> move 5 | tok=1135p(384c)+5o 522ms
  r0:CTXTDTDC r1:SCTDDTXD r2:STDDXXGX r3:GXXTCTCT r4:STCXTDTC r5:TDCXDCCG r6:TXDCSSXG
#204 Lv12 T05 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=1041p(384c)+9o 500ms
  r0:CDCSGSTX r1:STGTGDDC r2:SCXGSTGD r3:GXXTXSCT r4:STCXTDTC r5:TDCXDCCG r6:TXDCSSXG
#205 Lv12 T06 [combat] reply={"m":4} -> move 4 | tok=1015p(384c)+5o 468ms
  r0:CSSTXSTX r1:SDCXGDDC r2:STGDSTGD r3:GCXSTSCT r4:STCTTDTC r5:TDCGDCCG r6:TXDCSSXG
#206 Lv12 T07 [combat] reply={"m":13} -> move 13 | tok=1172p(384c)+5o 493ms
  r0:CSSTGGTX r1:SDCTCGTC r2:STCCGSDD r3:GCGTGDGT r4:STCDTDCC r5:TDCGDCCG r6:TXDCSSXG
#207 Lv12 T08 [combat] reply={"m":6} -> move 6 | tok=1103p(384c)+5o 500ms
  r0:CSGTGGTX r1:SDCTCGTC r2:STTCGSDD r3:GGXTGDGT r4:STXDTDCC r5:TDSGDCCG r6:TXDCSSXG
#208 Lv12 T09 [combat] reply={"m":2} -> move 2 | tok=1032p(384c)+5o 497ms
  r0:CTCCGGTX r1:SSGDCGTC r2:SDCTGSDD r3:GGXCGDGT r4:STXDTDCC r5:TDSGDCCG r6:TXDCSSXG
#209 Lv12 T10 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=965p(384c)+9o 520ms
  r0:CTXTXGTX r1:SSGDGCTC r2:SDCTGSDD r3:GGXCCDGT r4:STXDTDCC r5:TDSGDCCG r6:TXDCSSXG
#210 Lv12 T10 [bounty_draft] reply={"p":0} -> pick 0 | tok=755p(384c)+5o 477ms
#211 Lv13 T01 [combat] reply={"m":5} -> move 5 | tok=1068p(384c)+5o 506ms
  r0:XGCDSCSS r1:GXXGCTST r2:SXCTDTDD r3:XTCSSGTG r4:DXXSSTSX r5:TGDDTDGX r6:CGSXCXTT
#212 Lv13 T02 [combat] reply={"m":3} -> move 3 | tok=1016p(384c)+5o 503ms
  r0:XXCDSCSS r1:GDXGCTST r2:SDCTDTDD r3:TGCSSGTG r4:DSXSSTSX r5:TTDDTDGX r6:CDSXCXTT
#213 Lv13 T03 [combat] reply={"m":4} -> move 4 | tok=1017p(384c)+5o 488ms
  r0:XXCDXDTS r1:GDXGSXDS r2:SDCTCGGT r3:TGCSSXTG r4:DSXSSCGX r5:TTDDTDGX r6:CDSXCXTT
#214 Lv13 T04 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=1011p(384c)+9o 509ms
  r0:XXCDXDTS r1:GDXGSXXS r2:SDCTCGXT r3:TGCSSXST r4:DSXSSCTX r5:TTDDTDDX r6:CDSXCXTT
#215 Lv13 T05 [combat] reply={"m":2} -> move 2 | tok=950p(384c)+5o 488ms
  r0:CTSDGSXS r1:GTXCCDGS r2:SDSGSXXT r3:TGTTCGTT r4:DSXSSCTX r5:TTDDTDDX r6:CDSXCXTT
#216 Lv13 T06 [combat] reply={"m":9} -> move 9 | tok=974p(384c)+5o 493ms
  r0:CTCXDSXS r1:GTSDGDGS r2:SDXCCXXT r3:TGSGSGTT r4:DXTTCCTX r5:TTDDTDDX r6:CDSXCXTT
#217 Lv13 T07 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=936p(384c)+9o 502ms
  r0:CTCXDGTX r1:GTSDGGCD r2:SDXCCDSS r3:TGSGSXGT r4:DXTTCGXT r5:TTDDTCGX r6:CDSXCDDT
#218 Lv13 T08 [combat] reply={"m":7} -> move 7 | tok=994p(384c)+5o 590ms
  r0:CCXSSGSX r1:GTDTDGCD r2:SDCXGDCS r3:TDSDCXTT r4:DGXCSXCT r5:TXSGCCSX r6:CTSXCDDT
#219 Lv13 T09 [combat] reply={"m":3} -> move 3 | tok=983p(384c)+5o 488ms
  r0:CCXSGGSX r1:GTDTCGCD r2:SDCXXDCS r3:TDSDGXTT r4:DGXSSXCT r5:TXSGDCSX r6:CTSXGDDT
#220 Lv13 T09 [bounty_draft] reply={"p":0} -> pick 0 | tok=749p(384c)+5o 491ms
#221 Lv14 T01 [combat] reply={"m":3} -> move 3 | tok=1008p(384c)+5o 510ms
  r0:DCGGDGGT r1:DDSXDTGC r2:TXGTGCSX r3:TCDCTCST r4:GXDSCXTT r5:DTCSGCDG r6:DTDDTDDG
#222 Lv14 T02 [combat] reply={"m":0} -> move 0 | tok=966p(384c)+5o 506ms
  r0:DCGGDCGT r1:DDSXDSGC r2:TXGTGXSX r3:TCDCTSST r4:GXDSXGTT r5:DTCSGTDG r6:DTDDTDDG
#223 Lv14 T03 [combat] reply={"m":1} -> move 1 | tok=1031p(384c)+5o 486ms
  r0:DCSDCTXT r1:DDSXDCXC r2:TXGTDGCX r3:TCDCGXGT r4:GXDSTSGT r5:DTCSXGTG r6:DTDTGTDG
#224 Lv14 T04 [combat] reply={"m":0} -> move 0 | tok=912p(384c)+5o 494ms
  r0:DCSCTXTT r1:DDSDTSSX r2:TXGXDGGT r3:TCDCDTXS r4:GXDSTSGC r5:DTCSXGTX r6:DTDTGTDD
#225 Lv14 T05 [combat] reply={"m":1} -> move 1 | tok=923p(384c)+5o 508ms
  r0:GXCCXDDG r1:DCSSTSSX r2:TXGXDGGT r3:TCDCDTXS r4:GXDSTSGC r5:DTCSXGTX r6:DTDTGTDD
#226 Lv14 T06 [combat] reply={"m":0} -> move 0 | tok=902p(384c)+5o 482ms
  r0:GXCCXSGG r1:DCSTTXDX r2:TXGXCGGT r3:TCDCTTXS r4:GXDSTSGC r5:DTCSXGTX r6:DTDTGTDD
#227 Lv14 T07 [combat] reply={"m":0} -> move 0 | tok=931p(384c)+5o 406ms
  r0:GGDSXSGG r1:DSSTTXDX r2:TDGXCGGT r3:TTDCTTXS r4:GCDSTSGC r5:DTCSXGTX r6:DTDTGTDD
#228 Lv14 T08 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=959p(384c)+9o 507ms
  r0:TCXGDSGG r1:DGDTTXDX r2:TGCXCGGT r3:TTGCTTXS r4:GCGSTSGC r5:DTCSXGTX r6:DTDTGTDD
#229 Lv14 T09 [combat] reply={"m":0} -> move 0 | tok=983p(384c)+5o 498ms
  r0:TXCGGSGG r1:DCGDDSDX r2:TGDTCGGT r3:TTXXGTXS r4:GCDSDSGC r5:DTCSXGTX r6:DTDTGTDD
#230 Lv14 T10 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=929p(384c)+9o 516ms
  r0:GXCGSGCT r1:SCGDDSDX r2:TGDTCGGT r3:DTXXGTXS r4:GCDSDSGC r5:DTCSXGTX r6:DTDTGTDD
#231 Lv14 T11 [combat] reply={"m":4} -> move 4 | tok=934p(384c)+5o 471ms
  r0:SCDTSGCT r1:GTCGDSDX r2:SSTDCGGT r3:TXTTGTXS r4:DGCSDSGC r5:CGGSXGTX r6:DCCTGTDD
#232 Lv14 T12 [combat] reply={"m":4} -> move 4 | tok=945p(384c)+5o 540ms
  r0:XSTTDXCT r1:SCDGSGCX r2:GTCDDSDT r3:SSTTCTXS r4:TXTSDSGC r5:DGCSXGTX r6:DGGTGTDD
#233 Lv14 T13 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=983p(384c)+9o 806ms
  r0:XTCSTXCT r1:SSXCGGCX r2:GCGSDSDT r3:SSCGSCXS r4:TXTSDSGC r5:DGCSXGTX r6:DGGTGTDD
#234 Lv14 T14 [combat] reply={"m":0} -> move 0 | tok=888p(384c)+5o 465ms
  r0:XTCDTXCT r1:SSXCGGCX r2:GCGTDSDT r3:SSCDGCXS r4:TXTSDSGC r5:DGCCXGTX r6:DGGTGTDD
#235 Lv14 T15 [combat] reply={"m":11} -> move 11 | tok=1092p(384c)+5o 486ms
  r0:XGXCXXCT r1:STCDCGCX r2:GSXCSSDT r3:SCGXCCXS r4:TSCGGSGC r5:DXTSXGTX r6:DGCCTTDD
#236 Lv14 T16 [combat] reply={"m":8} -> move 8 | tok=1101p(384c)+5o 499ms
  r0:XGXCGXTT r1:STCCXXCX r2:GSXDCGCT r3:SCGCSSDS r4:TSCXCCXC r5:DXTSXSTX r6:DGCCTTDD
#237 Lv14 T17 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=1021p(384c)+9o 503ms
  r0:XGSSTSTT r1:STXCGXCX r2:GSCCXXCT r3:SCXDCGDS r4:TSGXSSXC r5:DXTSXSTX r6:DGCCTTDD
#238 Lv14 T18 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=989p(384c)+9o 483ms
  r0:XGDGTDTD r1:XTXCGXCX r2:SGCCXXTT r3:XCXDCGDS r4:TSGXSSXC r5:DXTSXSTX r6:DGCCTTDD
#239 Lv14 T19 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=944p(384c)+9o 506ms
  r0:XCSSTDTD r1:XGDCTDCX r2:STCGGXTT r3:XGXDCGDS r4:TSGXSSXC r5:DXTSXSTX r6:DGCCTTDD
#240 Lv14 T20 [combat] reply={"m":2,"t":1} -> tmove 1 2 | tok=1006p(384c)+9o 481ms
  r0:XCXXGXGD r1:XGGTSDTX r2:STDSTSTT r3:XGXDCXDS r4:TSGXSSXC r5:DXTSXSTX r6:DGCCTTDD
#241 Lv14 T21 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=984p(384c)+9o 511ms
  r0:XCXXSCGD r1:XGGXGXTX r2:STDTTDTT r3:XGXDCXDS r4:TSGXSSXC r5:DXTSXSTX r6:DGCCTTDD
#242 Lv14 T22 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=1036p(384c)+9o 496ms
  r0:TCXTGCGD r1:DGXXSXTX r2:TDGXGDTT r3:SGXDCXDS r4:TSGXSSXC r5:DXTSXSTX r6:DGCCTTDD
#243 Lv14 T23 [combat] reply={"m":1} -> move 1 | tok=972p(384c)+5o 530ms
  r0:TCXCGCGD r1:DGXDSXTX r2:TDGXGDTT r3:SGDSCXDS r4:TSGTSSXC r5:DXTSXSTX r6:DGCCTTDD
#244 Lv14 T24 [combat] reply={"m":9} -> move 9 | tok=1038p(384c)+5o 547ms
  r0:TGCDCDCD r1:DCTSSXTD r2:TGSCGSGX r3:SGDGSCTT r4:TSGSGXTS r5:DXTTCDDC r6:DGCCXSDD
#245 Lv14 T25 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=952p(384c)+9o 504ms
  r0:TTCSDCGC r1:DDSSXGCD r2:TCTDCDTD r3:STSCGXGX r4:TSDGSCTT r5:DXGSGXTS r6:DGTTXSDC
#246 Lv14 T26 [combat] reply={"t":2,"m":6} -> tmove 2 6 | tok=967p(384c)+9o 500ms
  r0:TTCDXCGC r1:DDSSCSDG r2:TCTDGXTX r3:STSCDGGX r4:TSDSCGTT r5:DXGSCDTS r6:DGTTXSDC
#247 Lv14 T27 [combat] reply={"m":1} -> move 1 | tok=944p(384c)+5o 492ms
  r0:XXCDXCGC r1:CGDSCSDG r2:GTCSGXTX r3:SCTCDGGX r4:GTDSCGTT r5:DXGSCDTS r6:DGTTXSDC
#248 Lv14 T28 [combat] reply={"t":2,"m":3} -> tmove 2 3 | tok=897p(384c)+9o 506ms
  r0:XXCDXCGC r1:CGDXCSDG r2:GTCGGXTX r3:SCTDDGGX r4:GTDSCGTT r5:DXGCCDTS r6:DGTTXSDC
#249 Lv14 T29 [combat] reply={"t":2,"m":5} -> tmove 2 5 | tok=900p(384c)+9o 511ms
  r0:XXCDXGCC r1:CGDXCCTG r2:GTCGGTGX r3:SCTDDCSX r4:GTDSCSGT r5:DXGCCXDS r6:DGTTXSGC
#250 Lv14 T30 [combat] reply={"t":2,"m":4} -> tmove 2 4 | tok=889p(384c)+9o 479ms
  r0:XXCDCSXG r1:CGDTSGTG r2:GTCGTTGX r3:SCTDCDSX r4:GTDSCSGT r5:DXGCGXDS r6:DGTTXSGC
#251 Lv14 T31 [combat] reply={"t":2,"m":3} -> tmove 2 3 | tok=946p(384c)+9o 484ms
  r0:XXDTCCST r1:CGSDGTGG r2:GTCCXSTS r3:SCCXTSSG r4:GTDDCDGT r5:DXGGTXDS r6:DGTTXSGC
#252 Lv14 T31 [bounty_draft] reply={"p":2} -> pick 2 | tok=755p(384c)+5o 476ms
#253 Lv15 T01 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=1201p(384c)+9o 511ms
  r0:GXTSTGGD r1:DDSDDXGD r2:SXGDXDSG r3:GDXTXTSG r4:SGGSDXGS r5:GXXCXSSD r6:GSDXSDCG
#254 Lv15 T02 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=1106p(384c)+9o 506ms
  r0:GXTSTGGD r1:DDSDXXGD r2:SXGDGDSG r3:GDXTSTSG r4:SGGSTDGS r5:GXXCDSSD r6:GSDXSDCG
#255 Lv15 T03 [combat] reply={"m":3,"t":1} -> tmove 1 3 | tok=1058p(384c)+9o 496ms
  r0:GXTSTGTD r1:DDSDXXDX r2:SXGDGDGS r3:GDXTSTST r4:SGGSTDGX r5:GXXCDSGS r6:GSDXSDCG
#256 Lv15 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=1045p(384c)+9o 488ms
  r0:TCCSTGTD r1:DXTDXXDX r2:XDSDGDGS r3:GXGTSTST r4:DDXSTDGX r5:SXXCDSGS r6:SSDXSDCG
#257 Lv15 T05 [combat] reply={"m":2,"t":0} -> tmove 0 2 | tok=1100p(384c)+9o 510ms
  r0:TCDSTSSD r1:DXCDTGTD r2:XDXDGDGS r3:GXCTSTST r4:DDTSTDGX r5:SXSCDSGS r6:SSGDSDCG
#258 Lv15 T06 [combat] reply={"m":5,"t":0} -> tmove 0 5 | tok=1053p(384c)+9o 532ms
  r0:STDSGSGD r1:DSGDTGSD r2:TCDCTSGS r3:GXCTGCXT r4:DDTSTGSX r5:SXSCSDTS r6:SSGDSTCG
#259 Lv15 T07 [combat] reply={"m":4} -> move 4 | tok=1056p(384c)+5o 430ms
  r0:STDSGSGD r1:DSGDDGSD r2:TCDCTSGS r3:GXCGTCXT r4:DDTSGGSX r5:SXSCSDTS r6:SSGDSTCG
#260 Lv15 T08 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=1028p(384c)+9o 510ms
  r0:STDSDCXD r1:DSGDGXDD r2:TCDCDSCS r3:GXCGTXXT r4:DDTSTCSS r5:SXSCSDTS r6:SSGDSTCG
#261 Lv15 T09 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=1009p(384c)+9o 497ms
  r0:STDSDCXT r1:DSGDGXDS r2:TCDCDSCG r3:GXCGTXXD r4:DDTSTCSD r5:SXSCSDTT r6:SSGDSTCG
#262 Lv15 T10 [combat] reply={"m":7} -> move 7 | tok=1047p(384c)+5o 476ms
  r0:SXXGTSXT r1:DTDSSGDS r2:TSGDSTCG r3:GXDGDCXD r4:DDTTGTSD r5:SXSCDDTT r6:SSGDTTCG
#263 Lv15 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=993p(384c)+9o 497ms
  r0:GGDGCSXT r1:SXXGTGDS r2:DTXSSTCG r3:TSGGSCXD r4:GXDTGTSD r5:DDTCDDTT r6:SXGDTTCG
#264 Lv15 T12 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=978p(384c)+9o 541ms
  r0:CCGGXGXS r1:SXXDCTXT r2:DTXGTSDS r3:TSGSSGCG r4:GXDGSTXD r5:DDTTGCSD r6:SXGCTTCG
#265 Lv15 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=969p(384c)+9o 450ms
  r0:SDDCXGSS r1:SSTSSCXT r2:DTXDCTDS r3:TSGGTGCG r4:GXDGSTXD r5:DDTTGCSD r6:SXGCTTCG
#266 Lv15 T14 [combat] reply={"m":3} -> move 3 | tok=981p(384c)+5o 520ms
  r0:SDGCDGSS r1:STDCXCXT r2:DTXDCTDS r3:TSGGTGCG r4:GXDGSTXD r5:DDTTGCSD r6:SXGCTTCG
```

</details>
