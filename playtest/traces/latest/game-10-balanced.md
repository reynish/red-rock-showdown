# Game 10 · DEPUTY (Balanced) — CLEARED LV 15

- **Agent:** `DEPUTY` (Balanced persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **CLEARED LV 15** (`victory`, Level `15/15`, Stage `3`)
- **Final Hero:** LV `15` | HP `16/300` | SHD `0` | ATK `42` | Mult `1.6x`
- **Final Powers (3/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] IRONCLAD GRIT` (T3 cactus, 14g) · `[2] DESPERADO` (T3 star, 15g)
- **Bounties Picked (12):** `bandolier_charge`, `saloon_tonic`, `saloon_tonic`, `iron_sights`, `bandolier_charge`, `saloon_tonic`, `iron_sights`, `iron_sights`, `bandolier_charge`, `saloon_tonic`, `iron_sights`, `bandolier_charge`
- **Combat Telemetry:** `268` swaps | `76` extra turns | `4879` dmg dealt | `1310` dmg taken
- **LLM Usage & Timing:** `282` decisions (`0` fallbacks) | Prompt `247,820` tok (Cached `108,544` tok, `43.8%`) | Completion `2,202` tok | Total `250,022` tok | `132.87s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 2` — (3,4-3,5) 3X ~18dmg | Dealt 18 dmg |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 0` — (0,3-1,3) 3S | Took 10 dmg |
| 3 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `tmove 0 3` — (1,6-2,6) 4X ~26dmg +TURN | Dealt 26 dmg; +1 EXTRA TURN |
| 4 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 24/68hp | `move 6` — (4,6-5,6) 3T | (4,6-5,6) 3T |
| 5 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 24/68hp | `tmove 0 3` — (3,2-4,2) 4G +TURN +4gold | +1 EXTRA TURN |
| 6 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 24/68hp | `move 2` — (0,1-1,1) 3S+3C | (0,1-1,1) 3S+3C |
| 7 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 24/68hp | `tmove 0 2` — (2,5-2,6) 3S | (2,5-2,6) 3S |
| 8 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 24/68hp | `tmove 0 0` — (1,4-2,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 24 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 9 | 1 | `bounty_draft` | 170/180hp 18atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 2 (HP 170->180) |
| 10 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 6` — (2,4-3,4) 4T +TURN | Cast SNAP SHOT; Dealt 66 dmg; +1 EXTRA TURN |
| 11 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 21/87hp | `tmove 0 1` — (0,5-1,5) 3S | (0,5-1,5) 3S |
| 12 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 21/87hp | `tmove 0 0` — (1,6-1,7) 3S | (1,6-1,7) 3S |
| 13 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 21/87hp | `tmove 0 0` — (2,3-2,4) 3C | (2,3-2,4) 3C |
| 14 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 21/87hp | `tmove 0 3` — (3,1-4,1) 3X ~20dmg | Dealt 20 dmg; Took 11 dmg |
| 15 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 1/87hp | `tmove 0 0` — (2,1-2,2) 3C | (2,1-2,2) 3C |
| 16 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 1/87hp | `tmove 0 4` — (4,1-4,2) 3X ~20dmg | Dealt 1 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 17 | 2 | `bounty_draft` | 169/180hp 20atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 3 (HP 169->210) |
| 18 | 3 | `combat` | 210/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 11` — (5,4-5,5) 5D +TURN | +1 EXTRA TURN |
| 19 | 3 | `combat` | 210/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 1` — (1,6-2,6) 3D | Took 11 dmg |
| 20 | 3 | `combat` | 199/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 2` — (1,1-1,2) 3S | (1,1-1,2) 3S |
| 21 | 3 | `combat` | 199/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 4` — (3,2-4,2) 3X ~20dmg | Dealt 20 dmg |
| 22 | 3 | `combat` | 199/210hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 57/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 3` — (2,2-2,3) 3X ~20dmg+4S +TURN | Dealt 20 dmg; +1 EXTRA TURN |
| 23 | 3 | `combat` | 199/210hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 37/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 3` — (0,5-1,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 37 dmg; KO'd DUST DRIFTER |
| 24 | 3 | `combat` | 199/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (0,1-0,2) 3D | Took 13 dmg |
| 25 | 3 | `combat` | 186/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 1` — (1,2-1,3) 3D+3T | (1,2-1,3) 3D+3T |
| 26 | 3 | `combat` | 186/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (5,5-6,5) 3G +3gold | (5,5-6,5) 3G +3gold |
| 27 | 3 | `combat` | 186/210hp 20atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (0,4-0,5) 3D | (0,4-0,5) 3D |
| 28 | 3 | `combat` | 186/210hp 20atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 77/77hp | `move 2` — (2,3-2,4) 4X ~29dmg +TURN | Dealt 29 dmg; +1 EXTRA TURN |
| 29 | 3 | `combat` | 186/210hp 20atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 48/77hp | `tmove 1 4` — (3,4-3,5) 4T +TURN | Cast SNAP SHOT; Dealt 48 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 30 | 3 | `bounty_draft` | 186/210hp 20atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 4 (HP 186->240) |
| 31 | 4 | `combat` | 240/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `move 6` — (2,6-2,7) 5C +TURN | +1 EXTRA TURN |
| 32 | 4 | `combat` | 240/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (2,0-3,0) 3X ~20dmg | Dealt 20 dmg |
| 33 | 4 | `combat` | 240/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 78/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (2,3-2,4) 3X ~20dmg | Dealt 20 dmg; Took 16 dmg |
| 34 | 4 | `combat` | 224/240hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 58/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (2,1-3,1) 4S +TURN | +1 EXTRA TURN |
| 35 | 4 | `combat` | 224/240hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 58/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 2` — (2,1-2,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; Took 12 dmg |
| 36 | 4 | `combat` | 212/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 20/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 12` — (5,1-5,2) 4T +TURN | +1 EXTRA TURN |
| 37 | 4 | `combat` | 212/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 20/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 14` — (6,2-6,3) 3S | Took 12 dmg |
| 38 | 4 | `combat` | 200/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 20/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,2-1,2) 3C | +1 EXTRA TURN |
| 39 | 4 | `combat` | 200/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 20/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,3-1,3) 5X ~38dmg +TURN | Dealt 20 dmg; KO'd CATTLE RUSTLER; +1 EXTRA TURN |
| 40 | 4 | `combat` | 200/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 1` — (2,3-2,4) 3G +3gold | (2,3-2,4) 3G +3gold |
| 41 | 4 | `combat` | 200/240hp 20atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 2` — (3,2-4,2) 3S | Took 11 dmg |
| 42 | 4 | `combat` | 189/240hp 20atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 81/81hp | `move 7` — (3,4-4,4) 4C +TURN | Cast SNAP SHOT; Dealt 38 dmg; +1 EXTRA TURN |
| 43 | 4 | `combat` | 189/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 43/81hp | `move 3` — (2,5-2,6) 3D | (2,5-2,6) 3D |
| 44 | 4 | `combat` | 189/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 43/81hp | `tmove 1 0` — (0,3-0,4) 3S | (0,3-0,4) 3S |
| 45 | 4 | `combat` | 189/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 43/81hp | `tmove 1 0` — (0,3-1,3) 3T | (0,3-1,3) 3T |
| 46 | 4 | `combat` | 189/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 43/81hp | `tmove 1 0` — (0,3-1,3) 3X ~20dmg | Dealt 20 dmg; Took 11 dmg |
| 47 | 4 | `combat` | 178/240hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 23/81hp | `tmove 1 2` — (2,5-2,6) 3G+3S +3gold | (2,5-2,6) 3G+3S +3gold |
| 48 | 4 | `combat` | 178/240hp 20atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 23/81hp | `tmove 1 7` — (2,1-3,1) 4S +TURN | +1 EXTRA TURN |
| 49 | 4 | `combat` | 178/240hp 20atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 23/81hp | `tmove 1 5` — (1,2-1,3) 4C +TURN | +1 EXTRA TURN |
| 50 | 4 | `combat` | 178/240hp 20atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 23/81hp | `tmove 1 4` — (4,3-4,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 23 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 51 | 4 | `bounty_draft` | 178/240hp 20atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 5 (HP 178->226) |
| 52 | 5 | `combat` | 226/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 11` — (4,6-4,7) 3D | (4,6-4,7) 3D |
| 53 | 5 | `combat` | 226/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 12` — [target 1] (3,0-3,1) 3X ~24dmg | Targeted [1] CATTLE RUSTLER; Dealt 24 dmg |
| 54 | 5 | `combat` | 226/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 79/103hp | `tmove 1 8` — (5,2-5,3) 3S | (5,2-5,3) 3S |
| 55 | 5 | `combat` | 226/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 79/103hp | `move 2` — (1,2-2,2) 3G +3gold | (1,2-2,2) 3G +3gold |
| 56 | 5 | `combat` | 226/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 79/103hp | `tmove 1 8` — (4,1-4,2) 4X ~35dmg +TURN | Dealt 35 dmg; +1 EXTRA TURN |
| 57 | 5 | `combat` | 226/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 44/103hp | `tmove 1 7` — (2,2-2,3) 4D +TURN | +1 EXTRA TURN |
| 58 | 5 | `combat` | 226/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 44/103hp | `tmove 1 3` — (1,2-1,3) 3X ~24dmg | Dealt 24 dmg; Took 17 dmg |
| 59 | 5 | `combat` | 209/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 20/103hp | `tmove 1 0` — (0,5-1,5) 3D | Took 14 dmg |
| 60 | 5 | `combat` | 195/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 20/103hp | `tmove 1 0` — (3,0-3,1) 3D | (3,0-3,1) 3D |
| 61 | 5 | `combat` | 195/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 20/103hp | `tmove 1 0` — (3,0-3,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 20 dmg; KO'd CATTLE RUSTLER; Took 15 dmg |
| 62 | 5 | `combat` | 180/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 3` — (3,2-3,3) 3D | Took 22 dmg |
| 63 | 5 | `combat` | 158/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 0` — (0,0-0,1) 3G +3gold | (0,0-0,1) 3G +3gold |
| 64 | 5 | `combat` | 158/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 0` — (4,1-4,2) 3S | (4,1-4,2) 3S |
| 65 | 5 | `combat` | 158/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 0` — (0,3-1,3) 3D | +1 EXTRA TURN |
| 66 | 5 | `combat` | 158/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 141/141hp | `move 0` — (0,3-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg |
| 67 | 5 | `combat` | 158/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 95/141hp | `tmove 0 0` — (1,0-1,1) 3D | Took 15 dmg |
| 68 | 5 | `combat` | 143/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 95/141hp | `tmove 0 3` — (3,4-3,5) 3D | (3,4-3,5) 3D |
| 69 | 5 | `combat` | 143/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 95/141hp | `tmove 0 3` — (4,2-5,2) 4C +TURN | +1 EXTRA TURN |
| 70 | 5 | `combat` | 143/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 95/141hp | `tmove 0 5` — (3,1-3,2) 3X ~24dmg | Dealt 24 dmg |
| 71 | 5 | `combat` | 143/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 71/141hp | `tmove 0 1` — (2,4-3,4) 3S | (2,4-3,4) 3S |
| 72 | 5 | `combat` | 143/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 71/141hp | `tmove 0 3` — (4,0-5,0) 3X ~24dmg | Dealt 24 dmg |
| 73 | 5 | `combat` | 143/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 47/141hp | `tmove 0 0` — (2,0-3,0) 3D | +1 EXTRA TURN |
| 74 | 5 | `combat` | 143/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 47/141hp | `move 2` — (2,1-3,1) 3X ~24dmg | Dealt 24 dmg |
| 75 | 5 | `combat` | 143/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 23/141hp | `move 5` — (4,2-4,3) 3D+3C | Took 15 dmg |
| 76 | 5 | `combat` | 128/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 23/141hp | `move 1` — (2,6-3,6) 4C +TURN | +1 EXTRA TURN |
| 77 | 5 | `combat` | 128/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 23/141hp | `move 6` — (4,0-5,0) 3S | (4,0-5,0) 3S |
| 78 | 5 | `combat` | 128/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 23/141hp | `tmove 0 3` — (2,1-3,1) 3X ~24dmg | Dealt 23 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 79 | 5 | `power_draft` | 128/240hp 24atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Drafted IRONCLAD GRIT (T3 cactus) | Drafted IRONCLAD GRIT (T3 cactus); Started Lv 6 (HP 128->176) |
| 80 | 6 | `combat` | 176/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 0/14) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 1 10` — [target 1] (5,1-5,2) 3X ~24dmg+3S | Targeted [1] DUST DRIFTER; Dealt 24 dmg; Took 14 dmg |
| 81 | 6 | `combat` | 162/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 0/14) | [0]DUST OUTLAW 113/113hp (0/9) · [1]*DUST DRIFTER 66/90hp | `tmove 1 2` — (2,1-2,2) 3X ~24dmg | Dealt 24 dmg; Took 33 dmg |
| 82 | 6 | `combat` | 129/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 0/14) | [0]DUST OUTLAW 113/113hp (0/9) · [1]*DUST DRIFTER 42/90hp | `tmove 1 2` — (2,4-3,4) 3D | Dealt 34 dmg; Took 14 dmg |
| 83 | 6 | `combat` | 115/240hp 24atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 0/14) | [0]DUST OUTLAW 113/113hp (3/9) · [1]*DUST DRIFTER 8/90hp | `tmove 1 4` — (2,4-3,4) 4T +TURN | +1 EXTRA TURN |
| 84 | 6 | `combat` | 115/240hp 24atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 0/14) | [0]DUST OUTLAW 113/113hp (3/9) · [1]*DUST DRIFTER 8/90hp | `tmove 1 7` — (4,4-4,5) 4G+3C +TURN FIRE:SNAP_SHOT +3cactus | Cast SNAP SHOT; Dealt 8 dmg; KO'd DUST DRIFTER; +1 EXTRA TURN |
| 85 | 6 | `combat` | 115/240hp 24atk · [0]SNAP SHOT(T1 1/6), [1]IRONCLAD GRIT(T3 3/14) | [0]*DUST OUTLAW 113/113hp (3/9) | `move 11` — (5,3-6,3) 4C +TURN +4cactus | +1 EXTRA TURN |
| 86 | 6 | `combat` | 115/240hp 24atk · [0]SNAP SHOT(T1 1/6), [1]IRONCLAD GRIT(T3 7/14) | [0]*DUST OUTLAW 113/113hp (3/9) | `tmove 0 4` — (3,3-3,4) 3X ~24dmg | Dealt 24 dmg; Took 15 dmg |
| 87 | 6 | `combat` | 100/240hp 24atk · [0]SNAP SHOT(T1 1/6), [1]IRONCLAD GRIT(T3 7/14) | [0]*DUST OUTLAW 89/113hp (6/9) | `tmove 0 2` — (1,5-1,6) 4X ~35dmg +TURN | Dealt 35 dmg; +1 EXTRA TURN |
| 88 | 6 | `combat` | 100/240hp 24atk · [0]SNAP SHOT(T1 1/6), [1]IRONCLAD GRIT(T3 7/14) | [0]*DUST OUTLAW 54/113hp (6/9) | `move 8` — (3,6-4,6) 4S +TURN | +1 EXTRA TURN |
| 89 | 6 | `combat` | 100/240hp 24atk · [0]SNAP SHOT(T1 1/6), [1]IRONCLAD GRIT(T3 13/14) | [0]*DUST OUTLAW 54/113hp (6/9) | `tmove 0 0` — (0,3-1,3) 3D | Cast IRONCLAD GRIT; Healed 105 HP; Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 90 | 6 | `combat` | 205/240hp +55shd 24atk · [0]SNAP SHOT(T1 1/6), [1]IRONCLAD GRIT(T3 2/14) | [0]*DUST OUTLAW 54/113hp (0/9) | `tmove 0 0` — (0,1-0,2) 3D | (0,1-0,2) 3D |
| 91 | 6 | `combat` | 205/240hp +55shd 24atk · [0]SNAP SHOT(T1 1/6), [1]IRONCLAD GRIT(T3 2/14) | [0]*DUST OUTLAW 54/113hp (0/9) | `tmove 0 0` — (0,2-1,2) 3T | Blocked 15 dmg |
| 92 | 6 | `combat` | 205/240hp +40shd 24atk · [0]SNAP SHOT(T1 1/6), [1]IRONCLAD GRIT(T3 2/14) | [0]*DUST OUTLAW 54/113hp (0/9) | `tmove 0 0` — (0,4-1,4) 3D | (0,4-1,4) 3D |
| 93 | 6 | `combat` | 205/240hp +40shd 24atk · [0]SNAP SHOT(T1 1/6), [1]IRONCLAD GRIT(T3 2/14) | [0]*DUST OUTLAW 54/113hp (0/9) | `tmove 0 7` — (2,2-2,3) 3X ~24dmg | Dealt 24 dmg; Blocked 15 dmg |
| 94 | 6 | `combat` | 205/240hp +25shd 24atk · [0]SNAP SHOT(T1 1/6), [1]IRONCLAD GRIT(T3 2/14) | [0]*DUST OUTLAW 30/113hp (0/9) | `move 0` — (1,0-1,1) 3T | (1,0-1,1) 3T |
| 95 | 6 | `combat` | 205/240hp +25shd 24atk · [0]SNAP SHOT(T1 1/6), [1]IRONCLAD GRIT(T3 2/14) | [0]*DUST OUTLAW 30/113hp (0/9) | `tmove 0 2` — (3,2-3,3) 3D | (3,2-3,3) 3D |
| 96 | 6 | `combat` | 205/240hp +25shd 24atk · [0]SNAP SHOT(T1 1/6), [1]IRONCLAD GRIT(T3 2/14) | [0]*DUST OUTLAW 30/113hp (0/9) | `move 7` — (5,0-5,1) 3C +3cactus | Blocked 15 dmg |
| 97 | 6 | `combat` | 205/240hp +10shd 24atk · [0]SNAP SHOT(T1 1/6), [1]IRONCLAD GRIT(T3 8/14) | [0]*DUST OUTLAW 30/113hp (3/9) | `tmove 0 2` — (2,5-2,6) 3X ~24dmg | Dealt 24 dmg; Took 5 dmg (10 blocked) |
| 98 | 6 | `combat` | 200/240hp 24atk · [0]SNAP SHOT(T1 1/6), [1]IRONCLAD GRIT(T3 8/14) | [0]*DUST OUTLAW 6/113hp (3/9) | `move 6` — (1,1-1,2) 4G +TURN +4gold | +1 EXTRA TURN |
| 99 | 6 | `combat` | 200/240hp 24atk · [0]SNAP SHOT(T1 5/6), [1]IRONCLAD GRIT(T3 11/14) | [0]*DUST OUTLAW 6/113hp (3/9) | `tmove 0 0` — (0,3-0,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 6 dmg; KO'd DUST OUTLAW; Cleared Lv 6 -> bounty_draft |
| 100 | 6 | `bounty_draft` | 200/240hp 24atk · [0]SNAP SHOT(T1 2/6), [1]IRONCLAD GRIT(T3 11/14) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 7 (HP 200->240) |
| 101 | 7 | `combat` | 240/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 0/14) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 10` — (3,4-3,5) 5D +TURN | Dealt 31 dmg; +1 EXTRA TURN |
| 102 | 7 | `combat` | 240/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 0/14) | [0]*RATTLER BANDIT 97/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 2` — (1,3-2,3) 4G +TURN +4gold | Dealt 36 dmg; +1 EXTRA TURN |
| 103 | 7 | `combat` | 240/240hp 26atk · [0]SNAP SHOT(T1 4/6), [1]IRONCLAD GRIT(T3 0/14) | [0]*RATTLER BANDIT 61/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 5` — (3,6-3,7) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; +1 EXTRA TURN |
| 104 | 7 | `combat` | 240/240hp 26atk · [0]SNAP SHOT(T1 2/6), [1]IRONCLAD GRIT(T3 0/14) | [0]*RATTLER BANDIT 5/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 3` — (2,6-2,7) 3X ~26dmg | Dealt 5 dmg; KO'd RATTLER BANDIT |
| 105 | 7 | `combat` | 240/240hp 26atk · [0]SNAP SHOT(T1 2/6), [1]IRONCLAD GRIT(T3 0/14) | [1]*DUST OUTLAW 118/118hp (3/9) | `move 7` — (4,3-4,4) 3S | Took 15 dmg |
| 106 | 7 | `combat` | 225/240hp 26atk · [0]SNAP SHOT(T1 2/6), [1]IRONCLAD GRIT(T3 0/14) | [1]*DUST OUTLAW 118/118hp (3/9) | `move 7` — (3,2-4,2) 3C +3cactus | Took 15 dmg |
| 107 | 7 | `combat` | 210/240hp 26atk · [0]SNAP SHOT(T1 2/6), [1]IRONCLAD GRIT(T3 3/14) | [1]*DUST OUTLAW 118/118hp (6/9) | `move 2` — (1,1-1,2) 3X ~26dmg | Dealt 26 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 38 dmg |
| 108 | 7 | `combat` | 172/240hp 26atk · [0]SNAP SHOT(T1 2/6), [1]IRONCLAD GRIT(T3 3/14) | [1]*DUST OUTLAW 92/118hp (0/9) | `move 5` — (2,3-2,4) 4S+3T +TURN | Dealt 67 dmg; +1 EXTRA TURN |
| 109 | 7 | `combat` | 172/240hp 26atk · [0]SNAP SHOT(T1 2/6), [1]IRONCLAD GRIT(T3 6/14) | [1]*DUST OUTLAW 25/118hp (0/9) | `tmove 1 9` — (4,5-5,5) 3C +3cactus | (4,5-5,5) 3C +3cactus |
| 110 | 7 | `combat` | 172/240hp 26atk · [0]SNAP SHOT(T1 2/6), [1]IRONCLAD GRIT(T3 9/14) | [1]*DUST OUTLAW 25/118hp (3/9) | `move 4` — (3,2-4,2) 5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 25 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 111 | 7 | `bounty_draft` | 172/240hp 26atk · [0]SNAP SHOT(T1 1/6), [1]IRONCLAD GRIT(T3 9/14) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 8 (HP 172->267) |
| 112 | 8 | `combat` | 267/270hp 26atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 0/14) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (2,0-3,0) 3X ~26dmg+3T | Dealt 26 dmg |
| 113 | 8 | `combat` | 267/270hp 26atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 0/14) | [0]*DYNAMITE KID 114/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 5` — (3,4-4,4) 4S +TURN | +1 EXTRA TURN |
| 114 | 8 | `combat` | 267/270hp 26atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 0/14) | [0]*DYNAMITE KID 114/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 4` — (3,3-4,3) 3X ~26dmg | Dealt 26 dmg |
| 115 | 8 | `combat` | 267/270hp 26atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 0/14) | [0]*DYNAMITE KID 88/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 0` — (2,3-2,4) 3T | Took 17 dmg |
| 116 | 8 | `combat` | 250/270hp 26atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 3/14) | [0]*DYNAMITE KID 88/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 8` — (5,3-5,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; Took 17 dmg |
| 117 | 8 | `combat` | 233/270hp 26atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 6/14) | [0]*DYNAMITE KID 32/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 5` — (1,5-2,5) 3C +3cactus | Took 17 dmg |
| 118 | 8 | `combat` | 216/270hp 26atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 9/14) | [0]*DYNAMITE KID 32/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 2` — (1,5-1,6) 3C +3cactus | Took 17 dmg |
| 119 | 8 | `combat` | 199/270hp 26atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 12/14) | [0]*DYNAMITE KID 32/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 6` — (5,2-6,2) 3C FIRE:IRONCLAD_GRIT | Cast IRONCLAD GRIT; Healed 71 HP; Enemy cast DYNAMITE KID: TNT TOSS, DUST OUTLAW: SIX-SHOOTER; Blocked 45 dmg |
| 120 | 8 | `combat` | 270/270hp +40shd 26atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 1/14) | [0]*DYNAMITE KID 32/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (0,2-0,3) 3C +3cactus | (0,2-0,3) 3C +3cactus |
| 121 | 8 | `combat` | 270/270hp +40shd 26atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 4/14) | [0]*DYNAMITE KID 32/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 2` — (3,3-3,4) 3X ~26dmg | Dealt 26 dmg |
| 122 | 8 | `combat` | 270/270hp +40shd 26atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 4/14) | [0]*DYNAMITE KID 6/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 0` — (2,5-2,6) 3T | (2,5-2,6) 3T |
| 123 | 8 | `combat` | 270/270hp +40shd 26atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 4/14) | [0]*DYNAMITE KID 6/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 4` — (4,3-5,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 6 dmg; KO'd DYNAMITE KID |
| 124 | 8 | `combat` | 270/270hp +40shd 26atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 4/14) | [1]*DUST OUTLAW 124/124hp (6/9) | `move 6` — (3,3-3,4) 3C +3cactus | Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 39 dmg |
| 125 | 8 | `combat` | 270/270hp +1shd 26atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 7/14) | [1]*DUST OUTLAW 124/124hp (0/9) | `tmove 1 6` — (2,4-3,4) 5S +TURN | +1 EXTRA TURN |
| 126 | 8 | `combat` | 270/270hp +1shd 26atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 7/14) | [1]*DUST OUTLAW 124/124hp (0/9) | `tmove 1 0` — (0,4-1,4) 3X ~26dmg | Dealt 26 dmg |
| 127 | 8 | `combat` | 270/270hp +1shd 26atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 7/14) | [1]*DUST OUTLAW 98/124hp (0/9) | `tmove 1 5` — (5,5-5,6) 3C +3cactus | (5,5-5,6) 3C +3cactus |
| 128 | 8 | `combat` | 270/270hp +1shd 26atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 10/14) | [1]*DUST OUTLAW 98/124hp (7/9) | `tmove 1 2` — (1,4-2,4) 4T +TURN | Cast SNAP SHOT; Dealt 56 dmg; +1 EXTRA TURN |
| 129 | 8 | `combat` | 270/270hp +1shd 26atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 10/14) | [1]*DUST OUTLAW 42/124hp (7/9) | `tmove 1 2` — (2,5-3,5) 5S +TURN | +1 EXTRA TURN |
| 130 | 8 | `combat` | 270/270hp +1shd 26atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 10/14) | [1]*DUST OUTLAW 42/124hp (7/9) | `tmove 1 6` — (4,4-4,5) 3X ~26dmg+3T | Dealt 26 dmg; Took 15 dmg (1 blocked) |
| 131 | 8 | `combat` | 255/270hp 26atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 10/14) | [1]*DUST OUTLAW 16/124hp (7/9) | `tmove 1 0` — (2,1-2,2) 3T | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 132 | 8 | `combat` | 235/270hp 26atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 10/14) | [1]*DUST OUTLAW 16/124hp (0/9) | `tmove 1 4` — (4,4-5,4) 3C +3cactus | Took 16 dmg |
| 133 | 8 | `combat` | 219/270hp 26atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 13/14) | [1]*DUST OUTLAW 16/124hp (0/9) | `move 3` — (2,4-3,4) 5G +TURN +5gold | Dealt 16 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 134 | 8 | `bounty_draft` | 219/270hp 26atk · [0]SNAP SHOT(T1 5/6), [1]IRONCLAD GRIT(T3 13/14) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 9 (HP 219->270) |
| 135 | 9 | `combat` | 270/270hp 30atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 0/14) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 10` — (3,3-4,3) 5C +TURN +5cactus | +1 EXTRA TURN |
| 136 | 9 | `combat` | 270/270hp 30atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 5/14) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 2` — (1,2-1,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 137 | 9 | `combat` | 270/270hp 30atk · [0]SNAP SHOT(T1 4/6), [1]IRONCLAD GRIT(T3 5/14) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 6` — (4,5-4,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 64 dmg; Took 17 dmg |
| 138 | 9 | `combat` | 253/270hp 30atk · [0]SNAP SHOT(T1 1/6), [1]IRONCLAD GRIT(T3 5/14) | [0]*DYNAMITE KID 82/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 0` — (2,2-2,3) 3S | (2,2-2,3) 3S |
| 139 | 9 | `combat` | 253/270hp 30atk · [0]SNAP SHOT(T1 1/6), [1]IRONCLAD GRIT(T3 5/14) | [0]*DYNAMITE KID 82/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 0` — (3,0-4,0) 3T | (3,0-4,0) 3T |
| 140 | 9 | `combat` | 253/270hp 30atk · [0]SNAP SHOT(T1 1/6), [1]IRONCLAD GRIT(T3 5/14) | [0]*DYNAMITE KID 82/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 3` — (4,3-5,3) 3S+4T +TURN | +1 EXTRA TURN |
| 141 | 9 | `combat` | 253/270hp 30atk · [0]SNAP SHOT(T1 1/6), [1]IRONCLAD GRIT(T3 5/14) | [0]*DYNAMITE KID 82/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 1` — (0,2-1,2) 4T +TURN | +1 EXTRA TURN |
| 142 | 9 | `combat` | 253/270hp 30atk · [0]SNAP SHOT(T1 1/6), [1]IRONCLAD GRIT(T3 5/14) | [0]*DYNAMITE KID 82/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 0` — (2,2-2,3) 3X ~30dmg | Dealt 30 dmg; Took 17 dmg |
| 143 | 9 | `combat` | 236/270hp 30atk · [0]SNAP SHOT(T1 1/6), [1]IRONCLAD GRIT(T3 5/14) | [0]*DYNAMITE KID 52/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 2` — (2,3-2,4) 4D +TURN | +1 EXTRA TURN |
| 144 | 9 | `combat` | 236/270hp 30atk · [0]SNAP SHOT(T1 1/6), [1]IRONCLAD GRIT(T3 5/14) | [0]*DYNAMITE KID 52/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 4` — (5,3-6,3) 3D | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 35 dmg |
| 145 | 9 | `combat` | 201/270hp 30atk · [0]SNAP SHOT(T1 1/6), [1]IRONCLAD GRIT(T3 5/14) | [0]*DYNAMITE KID 52/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 5` — (2,4-2,5) 5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 52 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 146 | 9 | `combat` | 201/270hp 30atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 5/14) | [1]*RATTLER BANDIT 140/140hp (0/8) | `move 13` — (5,6-6,6) 5T +TURN | +1 EXTRA TURN |
| 147 | 9 | `combat` | 201/270hp 30atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 5/14) | [1]*RATTLER BANDIT 140/140hp (0/8) | `move 4` — (3,2-4,2) 3X ~30dmg | Dealt 30 dmg; Took 15 dmg |
| 148 | 9 | `combat` | 186/270hp 30atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 5/14) | [1]*RATTLER BANDIT 110/140hp (0/8) | `tmove 1 2` — (2,3-2,4) 3D+3T | (2,3-2,4) 3D+3T |
| 149 | 9 | `combat` | 186/270hp 30atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 8/14) | [1]*RATTLER BANDIT 110/140hp (3/8) | `tmove 1 2` — (2,2-2,3) 3X ~30dmg | Dealt 30 dmg |
| 150 | 9 | `combat` | 186/270hp 30atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 11/14) | [1]*RATTLER BANDIT 80/140hp (3/8) | `tmove 1 6` — (3,6-3,7) 3S | (3,6-3,7) 3S |
| 151 | 9 | `combat` | 186/270hp 30atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 11/14) | [1]*RATTLER BANDIT 80/140hp (3/8) | `move 1` — (1,3-2,3) 3C FIRE:IRONCLAD_GRIT | Cast IRONCLAD GRIT; Healed 84 HP; Blocked 15 dmg |
| 152 | 9 | `combat` | 270/270hp +70shd 30atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 0/14) | [1]*RATTLER BANDIT 80/140hp (3/8) | `tmove 1 4` — (1,2-2,2) 3D | (1,2-2,2) 3D |
| 153 | 9 | `combat` | 270/270hp +70shd 30atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 0/14) | [1]*RATTLER BANDIT 80/140hp (6/8) | `move 7` — (1,5-1,6) 5G +TURN +5gold | +1 EXTRA TURN |
| 154 | 9 | `combat` | 270/270hp +70shd 30atk · [0]SNAP SHOT(T1 5/6), [1]IRONCLAD GRIT(T3 0/14) | [1]*RATTLER BANDIT 80/140hp (6/8) | `move 11` — (3,4-3,5) 3X ~30dmg | Dealt 30 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Blocked 18 dmg |
| 155 | 9 | `combat` | 270/270hp +52shd 30atk · [0]SNAP SHOT(T1 5/6), [1]IRONCLAD GRIT(T3 0/14) | [1]*RATTLER BANDIT 50/140hp (3/8) | `move 5` — (4,4-4,5) 3D+3T | (4,4-4,5) 3D+3T |
| 156 | 9 | `combat` | 270/270hp +52shd 30atk · [0]SNAP SHOT(T1 5/6), [1]IRONCLAD GRIT(T3 0/14) | [1]*RATTLER BANDIT 50/140hp (3/8) | `tmove 1 6` — (4,4-4,5) 5T +TURN | +1 EXTRA TURN |
| 157 | 9 | `combat` | 270/270hp +52shd 30atk · [0]SNAP SHOT(T1 5/6), [1]IRONCLAD GRIT(T3 0/14) | [1]*RATTLER BANDIT 50/140hp (3/8) | `tmove 1 5` — (3,3-3,4) 3X ~30dmg | Dealt 30 dmg |
| 158 | 9 | `combat` | 270/270hp +52shd 30atk · [0]SNAP SHOT(T1 5/6), [1]IRONCLAD GRIT(T3 0/14) | [1]*RATTLER BANDIT 20/140hp (6/8) | `tmove 1 2` — (0,5-1,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 20 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 159 | 9 | `bounty_draft` | 270/270hp +52shd 30atk · [0]SNAP SHOT(T1 2/6), [1]IRONCLAD GRIT(T3 0/14) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 10 (HP 270->270) |
| 160 | 10 | `combat` | 270/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 0/14) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 1 1` — [target 1] (1,5-1,6) 4D +TURN | Targeted [1] RATTLER BANDIT; +1 EXTRA TURN |
| 161 | 10 | `combat` | 270/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 0/14) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 146/146hp (0/8) | `tmove 1 1` — (3,5-4,5) 3T | Took 18 dmg |
| 162 | 10 | `combat` | 252/270hp 34atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 0/14) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 146/146hp (0/8) | `move 0` — (1,2-2,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 73 dmg; +1 EXTRA TURN |
| 163 | 10 | `combat` | 252/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 0/14) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 73/146hp (0/8) | `tmove 1 2` — (3,6-3,7) 3X ~34dmg | Dealt 34 dmg |
| 164 | 10 | `combat` | 252/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 0/14) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 39/146hp (3/8) | `tmove 1 0` — (1,4-2,4) 3S | Took 18 dmg |
| 165 | 10 | `combat` | 234/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 0/14) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 39/146hp (3/8) | `tmove 1 4` — (4,3-4,4) 3C +3cactus | Took 18 dmg |
| 166 | 10 | `combat` | 216/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 3/14) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 39/146hp (3/8) | `tmove 1 1` — (2,4-3,4) 3X ~34dmg | Dealt 34 dmg |
| 167 | 10 | `combat` | 216/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 3/14) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 5/146hp (3/8) | `tmove 1 4` — (4,4-5,4) 4T +TURN | +1 EXTRA TURN |
| 168 | 10 | `combat` | 216/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 3/14) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 5/146hp (3/8) | `tmove 1 7` — (4,5-5,5) 4S +TURN | +1 EXTRA TURN |
| 169 | 10 | `combat` | 216/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 6/14) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 5/146hp (3/8) | `tmove 1 1` — (0,3-1,3) 4T +TURN | Dealt 5 dmg; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 170 | 10 | `combat` | 216/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 6/14) | [0]*CANYON BRUTE 219/219hp (3/10) | `move 4` — (5,2-6,2) 3D+4S +TURN | +1 EXTRA TURN |
| 171 | 10 | `combat` | 216/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 6/14) | [0]*CANYON BRUTE 219/219hp (3/10) | `tmove 0 3` — (5,2-5,3) 3X ~34dmg | Dealt 34 dmg |
| 172 | 10 | `combat` | 216/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 6/14) | [0]*CANYON BRUTE 185/219hp (3/10) | `tmove 0 0` — (2,3-3,3) 3D | (2,3-3,3) 3D |
| 173 | 10 | `combat` | 216/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 6/14) | [0]*CANYON BRUTE 185/219hp (3/10) | `move 2` — (3,2-3,3) 3S | (3,2-3,3) 3S |
| 174 | 10 | `combat` | 216/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 6/14) | [0]*CANYON BRUTE 185/219hp (3/10) | `move 2` — (2,5-3,5) 3G +3gold | (2,5-3,5) 3G +3gold |
| 175 | 10 | `combat` | 216/270hp 34atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 9/14) | [0]*CANYON BRUTE 185/219hp (3/10) | `move 1` — (2,5-3,5) 3C +3cactus | Took 20 dmg |
| 176 | 10 | `combat` | 196/270hp 34atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 12/14) | [0]*CANYON BRUTE 185/219hp (3/10) | `move 1` — (3,5-4,5) 3C FIRE:IRONCLAD_GRIT | Cast IRONCLAD GRIT; Healed 74 HP |
| 177 | 10 | `combat` | 270/270hp +85shd 34atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 1/14) | [0]*CANYON BRUTE 185/219hp (3/10) | `tmove 0 0` — (2,7-3,7) 3T | Blocked 20 dmg |
| 178 | 10 | `combat` | 270/270hp +65shd 34atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 1/14) | [0]*CANYON BRUTE 185/219hp (3/10) | `tmove 0 0` — (0,6-1,6) 3X ~34dmg | Dealt 34 dmg |
| 179 | 10 | `combat` | 270/270hp +65shd 34atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 1/14) | [0]*CANYON BRUTE 151/219hp (3/10) | `move 1` — (0,5-1,5) 4C +TURN +4cactus | +1 EXTRA TURN |
| 180 | 10 | `combat` | 270/270hp +65shd 34atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 5/14) | [0]*CANYON BRUTE 151/219hp (3/10) | `tmove 0 0` — (1,3-1,4) 3S | Blocked 20 dmg |
| 181 | 10 | `combat` | 270/270hp +45shd 34atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 5/14) | [0]*CANYON BRUTE 151/219hp (3/10) | `tmove 0 1` — (2,6-2,7) 3S | +1 EXTRA TURN |
| 182 | 10 | `combat` | 270/270hp +45shd 34atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 9/14) | [0]*CANYON BRUTE 151/219hp (3/10) | `tmove 0 1` — (3,6-4,6) 3X ~34dmg | Cast SNAP SHOT; Dealt 107 dmg; Blocked 20 dmg |
| 183 | 10 | `combat` | 270/270hp +25shd 34atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 9/14) | [0]*CANYON BRUTE 44/219hp (3/10) | `tmove 0 0` — (1,4-1,5) 3D | (1,4-1,5) 3D |
| 184 | 10 | `combat` | 270/270hp +25shd 34atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 9/14) | [0]*CANYON BRUTE 44/219hp (6/10) | `tmove 0 0` — (2,5-3,5) 3T | (2,5-3,5) 3T |
| 185 | 10 | `combat` | 270/270hp +25shd 34atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 9/14) | [0]*CANYON BRUTE 44/219hp (9/10) | `tmove 0 2` — (0,3-1,3) 4S +TURN | +1 EXTRA TURN |
| 186 | 10 | `combat` | 270/270hp +25shd 34atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 9/14) | [0]*CANYON BRUTE 44/219hp (9/10) | `move 0` — (0,3-0,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 44 dmg; KO'd CANYON BRUTE; Cleared Lv 10 -> power_draft |
| 187 | 10 | `power_draft` | 270/270hp +25shd 34atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 9/14) | (wave cleared) | `pick 0` — Drafted DESPERADO (T3 star) | Drafted DESPERADO (T3 star); Started Lv 11 (HP 270->270) |
| 188 | 11 | `combat` | 270/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 0/14), [2]DESPERADO(T3 0/15) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 11` — (3,0-3,1) 4S +TURN +4star | +1 EXTRA TURN |
| 189 | 11 | `combat` | 270/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 0/14), [2]DESPERADO(T3 4/15) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 16` — (5,3-6,3) 4X ~49dmg+3C +TURN +3cactus | Dealt 49 dmg; +1 EXTRA TURN |
| 190 | 11 | `combat` | 270/270hp 34atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 3/14), [2]DESPERADO(T3 10/15) | [0]*BOUNTY HUNTER 139/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 3` — (3,2-4,2) 3X ~34dmg+3C +3cactus | Dealt 34 dmg; Took 42 dmg |
| 191 | 11 | `combat` | 228/270hp 34atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 6/14), [2]DESPERADO(T3 10/15) | [0]*BOUNTY HUNTER 105/188hp (3/9,3/9) · [1]DUST OUTLAW 140/140hp (3/9) | `move 1` — (2,7-3,7) 3D | (2,7-3,7) 3D |
| 192 | 11 | `combat` | 228/270hp 34atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 6/14), [2]DESPERADO(T3 10/15) | [0]*BOUNTY HUNTER 105/188hp (3/9,6/9) · [1]DUST OUTLAW 140/140hp (3/9) | `move 1` — (3,1-4,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 73 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER, BOUNTY HUNTER: SNIPE; Took 100 dmg |
| 193 | 11 | `combat` | 128/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 6/14), [2]DESPERADO(T3 10/15) | [0]*BOUNTY HUNTER 32/188hp (0/9,6/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 1` — (0,5-1,5) 4D +TURN | +1 EXTRA TURN |
| 194 | 11 | `combat` | 128/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 6/14), [2]DESPERADO(T3 10/15) | [0]*BOUNTY HUNTER 32/188hp (0/9,6/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 2` — (0,5-1,5) 4T+3C +TURN +3cactus | +1 EXTRA TURN |
| 195 | 11 | `combat` | 128/270hp 34atk · [0]SNAP SHOT(T1 4/6), [1]IRONCLAD GRIT(T3 9/14), [2]DESPERADO(T3 10/15) | [0]*BOUNTY HUNTER 32/188hp (0/9,6/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 1` — (0,3-1,3) 4C +TURN +4cactus | +1 EXTRA TURN |
| 196 | 11 | `combat` | 128/270hp 34atk · [0]SNAP SHOT(T1 4/6), [1]IRONCLAD GRIT(T3 13/14), [2]DESPERADO(T3 10/15) | [0]*BOUNTY HUNTER 32/188hp (0/9,6/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 1` — (4,4-5,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT, DESPERADO; Dealt 129 dmg; KO'd BOUNTY HUNTER; +1 EXTRA TURN |
| 197 | 11 | `combat` | 128/270hp 34atk · [0]SNAP SHOT(T1 4/6), [1]IRONCLAD GRIT(T3 14/14), [2]DESPERADO(T3 1/15) | [1]*DUST OUTLAW 43/140hp (3/9) | `tmove 1 1` — (3,5-3,6) 3X ~34dmg | Cast IRONCLAD GRIT; Dealt 34 dmg; Healed 133 HP; Blocked 20 dmg |
| 198 | 11 | `combat` | 261/270hp +65shd 34atk · [0]SNAP SHOT(T1 4/6), [1]IRONCLAD GRIT(T3 0/14), [2]DESPERADO(T3 1/15) | [1]*DUST OUTLAW 9/140hp (3/9) | `tmove 1 3` — (2,2-2,3) 3S +3star | (2,2-2,3) 3S +3star |
| 199 | 11 | `combat` | 261/270hp +65shd 34atk · [0]SNAP SHOT(T1 4/6), [1]IRONCLAD GRIT(T3 0/14), [2]DESPERADO(T3 4/15) | [1]*DUST OUTLAW 9/140hp (6/9) | `move 0` — (2,1-2,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 9 dmg; KO'd DUST OUTLAW; Cleared Lv 11 -> bounty_draft |
| 200 | 11 | `bounty_draft` | 261/270hp +65shd 34atk · [0]SNAP SHOT(T1 4/6), [1]IRONCLAD GRIT(T3 0/14), [2]DESPERADO(T3 4/15) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 12 (HP 261->270) |
| 201 | 12 | `combat` | 270/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 0/14), [2]DESPERADO(T3 0/15) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `tmove 0 1` — (1,2-2,2) 4X ~52dmg +TURN | Dealt 52 dmg; +1 EXTRA TURN |
| 202 | 12 | `combat` | 270/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 0/14), [2]DESPERADO(T3 0/15) | [0]*CANYON BRUTE 185/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `move 1` — (2,4-3,4) 3G +3gold | Took 20 dmg |
| 203 | 12 | `combat` | 250/270hp 36atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 0/14), [2]DESPERADO(T3 0/15) | [0]*CANYON BRUTE 185/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `move 2` — (1,5-2,5) 4S +TURN +4star | Cast SNAP SHOT; Dealt 86 dmg; +1 EXTRA TURN |
| 204 | 12 | `combat` | 250/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 0/14), [2]DESPERADO(T3 4/15) | [0]*CANYON BRUTE 99/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `tmove 0 5` — (3,6-3,7) 3D | (3,6-3,7) 3D |
| 205 | 12 | `combat` | 250/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 0/14), [2]DESPERADO(T3 4/15) | [0]*CANYON BRUTE 99/237hp (3/10) · [1]DYNAMITE KID 165/165hp (0/8) | `move 8` — (5,5-5,6) 3S +3star | (5,5-5,6) 3S +3star |
| 206 | 12 | `combat` | 250/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 0/14), [2]DESPERADO(T3 7/15) | [0]*CANYON BRUTE 99/237hp (3/10) · [1]DYNAMITE KID 165/165hp (3/8) | `move 3` — (1,5-1,6) 3S +3star | (1,5-1,6) 3S +3star |
| 207 | 12 | `combat` | 250/270hp 36atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 0/14), [2]DESPERADO(T3 10/15) | [0]*CANYON BRUTE 99/237hp (6/10) · [1]DYNAMITE KID 165/165hp (3/8) | `tmove 0 7` — (4,6-4,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 86 dmg; Took 24 dmg |
| 208 | 12 | `combat` | 226/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 0/14), [2]DESPERADO(T3 10/15) | [0]*CANYON BRUTE 13/237hp (6/10) · [1]DYNAMITE KID 165/165hp (3/8) | `tmove 0 4` — (5,5-6,5) 3S +3star | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 28 dmg |
| 209 | 12 | `combat` | 198/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 0/14), [2]DESPERADO(T3 11/15) | [0]*CANYON BRUTE 13/237hp (0/10) · [1]DYNAMITE KID 165/165hp (6/8) | `tmove 0 3` — (2,6-3,6) 3G+3C +3gold +3cactus | Took 20 dmg |
| 210 | 12 | `combat` | 178/270hp 36atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 3/14), [2]DESPERADO(T3 11/15) | [0]*CANYON BRUTE 13/237hp (0/10) · [1]DYNAMITE KID 165/165hp (6/8) | `tmove 0 1` — (2,4-2,5) 3X ~36dmg+3D | Dealt 13 dmg; KO'd CANYON BRUTE; Enemy cast DYNAMITE KID: TNT TOSS; Took 25 dmg |
| 211 | 12 | `combat` | 153/270hp 36atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 3/14), [2]DESPERADO(T3 11/15) | [1]*DYNAMITE KID 165/165hp (0/8) | `move 5` — (3,5-3,6) 4T +TURN | +1 EXTRA TURN |
| 212 | 12 | `combat` | 153/270hp 36atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 3/14), [2]DESPERADO(T3 11/15) | [1]*DYNAMITE KID 165/165hp (0/8) | `tmove 1 1` — (2,1-2,2) 3G+3S FIRE:SNAP_SHOT +3star | Cast SNAP SHOT; Dealt 86 dmg; Took 19 dmg |
| 213 | 12 | `combat` | 134/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 3/14), [2]DESPERADO(T3 14/15) | [1]*DYNAMITE KID 79/165hp (0/8) | `tmove 1 2` — (2,5-3,5) 3S+3C +3cactus FIRE:DESPERADO | Cast DESPERADO; Dealt 79 dmg; KO'd DYNAMITE KID; Cleared Lv 12 -> bounty_draft |
| 214 | 12 | `bounty_draft` | 134/270hp 36atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 9/14), [2]DESPERADO(T3 2/15) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 13 (HP 134->239) |
| 215 | 13 | `combat` | 239/300hp 36atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 0/14), [2]DESPERADO(T3 0/15) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 18` — (4,5-4,6) 4C +TURN +4cactus | +1 EXTRA TURN |
| 216 | 13 | `combat` | 239/300hp 36atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 4/14), [2]DESPERADO(T3 0/15) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 2` — (0,2-1,2) 4T +TURN | +1 EXTRA TURN |
| 217 | 13 | `combat` | 239/300hp 36atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 4/14), [2]DESPERADO(T3 0/15) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 2 4` — [target 2] (4,1-4,2) 3X ~36dmg | Targeted [2] DUST OUTLAW; Dealt 36 dmg; +1 EXTRA TURN |
| 218 | 13 | `combat` | 239/300hp 36atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 4/14), [2]DESPERADO(T3 4/15) | [0]BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]*DUST OUTLAW 115/151hp (0/9) | `tmove 2 5` — (3,4-4,4) 3C +3cactus | Took 23 dmg |
| 219 | 13 | `combat` | 216/300hp 36atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 7/14), [2]DESPERADO(T3 4/15) | [0]BOUNTY HUNTER 203/203hp (4/9,4/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]*DUST OUTLAW 115/151hp (0/9) | `tmove 2 3` — (5,3-6,3) 3X ~36dmg | Dealt 36 dmg |
| 220 | 13 | `combat` | 216/300hp 36atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 10/14), [2]DESPERADO(T3 4/15) | [0]BOUNTY HUNTER 203/203hp (4/9,4/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]*DUST OUTLAW 79/151hp (3/9) | `tmove 2 1` — (2,4-2,5) 3X ~36dmg | Dealt 36 dmg |
| 221 | 13 | `combat` | 216/300hp 36atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 10/14), [2]DESPERADO(T3 4/15) | [0]BOUNTY HUNTER 203/203hp (7/9,4/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]*DUST OUTLAW 43/151hp (3/9) | `tmove 2 0` — (0,5-1,5) 3S+3C +3cactus +3star | (0,5-1,5) 3S+3C +3cactus +3star |
| 222 | 13 | `combat` | 216/300hp 36atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 13/14), [2]DESPERADO(T3 7/15) | [0]BOUNTY HUNTER 203/203hp (7/9,7/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]*DUST OUTLAW 43/151hp (3/9) | `tmove 2 8` — (4,6-4,7) 3S +3star | Enemy cast BOUNTY HUNTER: TONIC SWIG, DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 223 | 13 | `combat` | 196/300hp 36atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 13/14), [2]DESPERADO(T3 10/15) | [0]BOUNTY HUNTER 203/203hp (7/9,0/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]*DUST OUTLAW 43/151hp (3/9) | `tmove 2 2` — (1,6-1,7) 3X ~36dmg | Dealt 36 dmg; Enemy cast BOUNTY HUNTER: SNIPE; Took 26 dmg |
| 224 | 13 | `combat` | 170/300hp 36atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 13/14), [2]DESPERADO(T3 10/15) | [0]BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]*DUST OUTLAW 7/151hp (3/9) | `tmove 2 1` — (2,1-3,1) 3C FIRE:IRONCLAD_GRIT | Cast IRONCLAD GRIT; Healed 130 HP; Blocked 19 dmg |
| 225 | 13 | `combat` | 300/300hp +75shd 36atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 2/14), [2]DESPERADO(T3 10/15) | [0]BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]*DUST OUTLAW 7/151hp (3/9) | `tmove 2 3` — (2,6-3,6) 3S +3star | (2,6-3,6) 3S +3star |
| 226 | 13 | `combat` | 300/300hp +75shd 36atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 2/14), [2]DESPERADO(T3 13/15) | [0]BOUNTY HUNTER 203/203hp (3/9,0/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]*DUST OUTLAW 7/151hp (3/9) | `tmove 2 4` — (3,0-4,0) 3S FIRE:DESPERADO | Cast DESPERADO; Dealt 7 dmg; KO'd DUST OUTLAW; +1 EXTRA TURN |
| 227 | 13 | `combat` | 300/300hp +75shd 36atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 5/14), [2]DESPERADO(T3 1/15) | [0]*BOUNTY HUNTER 203/203hp (3/9,0/9) · [1]RATTLER BANDIT 164/164hp (3/8) | `tmove 0 0` — (0,4-0,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 86 dmg |
| 228 | 13 | `combat` | 300/300hp +75shd 36atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 5/14), [2]DESPERADO(T3 1/15) | [0]*BOUNTY HUNTER 117/203hp (3/9,3/9) · [1]RATTLER BANDIT 164/164hp (6/8) | `tmove 0 3` — (3,1-3,2) 3X ~36dmg | Dealt 36 dmg |
| 229 | 13 | `combat` | 300/300hp +75shd 36atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 5/14), [2]DESPERADO(T3 1/15) | [0]*BOUNTY HUNTER 81/203hp (3/9,6/9) · [1]RATTLER BANDIT 164/164hp (6/8) | `tmove 0 0` — (0,3-0,4) 3D | Dealt 43 dmg |
| 230 | 13 | `combat` | 300/300hp +75shd 36atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 5/14), [2]DESPERADO(T3 1/15) | [0]*BOUNTY HUNTER 38/203hp (6/9,6/9) · [1]RATTLER BANDIT 164/164hp (6/8) | `move 5` — (4,5-5,5) 3C +3cactus | Enemy cast BOUNTY HUNTER: TONIC SWIG; Enemy healed 28 HP |
| 231 | 13 | `combat` | 300/300hp +75shd 36atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 8/14), [2]DESPERADO(T3 1/15) | [0]*BOUNTY HUNTER 66/203hp (6/9,0/9) · [1]RATTLER BANDIT 164/164hp (6/8) | `tmove 0 7` — (3,5-3,6) 4S +TURN +4star | +1 EXTRA TURN |
| 232 | 13 | `combat` | 300/300hp +75shd 36atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 8/14), [2]DESPERADO(T3 5/15) | [0]*BOUNTY HUNTER 66/203hp (6/9,0/9) · [1]RATTLER BANDIT 164/164hp (6/8) | `tmove 0 6` — (3,2-3,3) 4G +TURN +4gold | Dealt 43 dmg; +1 EXTRA TURN |
| 233 | 13 | `combat` | 300/300hp +75shd 36atk · [0]SNAP SHOT(T1 4/6), [1]IRONCLAD GRIT(T3 12/14), [2]DESPERADO(T3 8/15) | [0]*BOUNTY HUNTER 23/203hp (6/9,0/9) · [1]RATTLER BANDIT 164/164hp (6/8) | `tmove 0 3` — (2,1-3,1) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 23 dmg; KO'd BOUNTY HUNTER; +1 EXTRA TURN |
| 234 | 13 | `combat` | 300/300hp +75shd 36atk · [0]SNAP SHOT(T1 2/6), [1]IRONCLAD GRIT(T3 12/14), [2]DESPERADO(T3 8/15) | [1]*RATTLER BANDIT 164/164hp (6/8) | `move 7` — (5,2-5,3) 3C FIRE:IRONCLAD_GRIT | Cast IRONCLAD GRIT; Blocked 42 dmg |
| 235 | 13 | `combat` | 300/300hp +127shd 36atk · [0]SNAP SHOT(T1 2/6), [1]IRONCLAD GRIT(T3 1/14), [2]DESPERADO(T3 8/15) | [1]*RATTLER BANDIT 164/164hp (6/8) | `move 13` — (5,3-6,3) 3S +3star | Enemy cast RATTLER BANDIT: VENOM SHOT; Blocked 35 dmg |
| 236 | 13 | `combat` | 300/300hp +92shd 36atk · [0]SNAP SHOT(T1 2/6), [1]IRONCLAD GRIT(T3 1/14), [2]DESPERADO(T3 11/15) | [1]*RATTLER BANDIT 164/164hp (0/8) | `move 7` — (6,3-6,4) 3G +3gold | (6,3-6,4) 3G +3gold |
| 237 | 13 | `combat` | 300/300hp +92shd 36atk · [0]SNAP SHOT(T1 5/6), [1]IRONCLAD GRIT(T3 1/14), [2]DESPERADO(T3 11/15) | [1]*RATTLER BANDIT 164/164hp (3/8) | `move 0` — (0,6-1,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 86 dmg |
| 238 | 13 | `combat` | 300/300hp +92shd 36atk · [0]SNAP SHOT(T1 2/6), [1]IRONCLAD GRIT(T3 1/14), [2]DESPERADO(T3 11/15) | [1]*RATTLER BANDIT 78/164hp (3/8) | `tmove 1 1` — (1,4-2,4) 3X ~36dmg | Dealt 36 dmg |
| 239 | 13 | `combat` | 300/300hp +92shd 36atk · [0]SNAP SHOT(T1 2/6), [1]IRONCLAD GRIT(T3 1/14), [2]DESPERADO(T3 11/15) | [1]*RATTLER BANDIT 42/164hp (6/8) | `tmove 1 4` — (1,1-1,2) 3S +3star | (1,1-1,2) 3S +3star |
| 240 | 13 | `combat` | 300/300hp +92shd 36atk · [0]SNAP SHOT(T1 2/6), [1]IRONCLAD GRIT(T3 1/14), [2]DESPERADO(T3 14/15) | [1]*RATTLER BANDIT 42/164hp (6/8) | `tmove 1 0` — (0,3-0,4) 3D | Enemy cast RATTLER BANDIT: VENOM SHOT; Blocked 18 dmg |
| 241 | 13 | `combat` | 300/300hp +74shd 36atk · [0]SNAP SHOT(T1 2/6), [1]IRONCLAD GRIT(T3 1/14), [2]DESPERADO(T3 14/15) | [1]*RATTLER BANDIT 42/164hp (0/8) | `tmove 1 2` — (4,3-4,4) 3T | (4,3-4,4) 3T |
| 242 | 13 | `combat` | 300/300hp +74shd 36atk · [0]SNAP SHOT(T1 2/6), [1]IRONCLAD GRIT(T3 1/14), [2]DESPERADO(T3 14/15) | [1]*RATTLER BANDIT 42/164hp (0/8) | `tmove 1 1` — (2,2-3,2) 3C +3cactus | (2,2-3,2) 3C +3cactus |
| 243 | 13 | `combat` | 300/300hp +74shd 36atk · [0]SNAP SHOT(T1 2/6), [1]IRONCLAD GRIT(T3 4/14), [2]DESPERADO(T3 14/15) | [1]*RATTLER BANDIT 42/164hp (3/8) | `tmove 1 0` — (0,2-1,2) 3T | (0,2-1,2) 3T |
| 244 | 13 | `combat` | 300/300hp +74shd 36atk · [0]SNAP SHOT(T1 2/6), [1]IRONCLAD GRIT(T3 4/14), [2]DESPERADO(T3 14/15) | [1]*RATTLER BANDIT 42/164hp (3/8) | `tmove 1 8` — (3,1-3,2) 3S FIRE:DESPERADO | Cast DESPERADO; Dealt 42 dmg; KO'd RATTLER BANDIT; Cleared Lv 13 -> bounty_draft |
| 245 | 13 | `bounty_draft` | 300/300hp +74shd 36atk · [0]SNAP SHOT(T1 5/6), [1]IRONCLAD GRIT(T3 7/14), [2]DESPERADO(T3 2/15) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 14 (HP 300->300) |
| 246 | 14 | `combat` | 300/300hp 40atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 0/14), [2]DESPERADO(T3 0/15) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 13` — (5,6-5,7) 3D+3S +3star | Took 22 dmg |
| 247 | 14 | `combat` | 278/300hp 40atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 3/14), [2]DESPERADO(T3 9/15) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (3/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 9` — (4,5-5,5) 3S +3star | (4,5-5,5) 3S +3star |
| 248 | 14 | `combat` | 278/300hp 40atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 3/14), [2]DESPERADO(T3 12/15) | [0]*CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 2 0` — [target 2] (0,2-0,3) 3S FIRE:DESPERADO | Targeted [2] DYNAMITE KID; Cast DESPERADO; Dealt 177 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 249 | 14 | `combat` | 278/300hp 40atk · [0]SNAP SHOT(T1 6/6), [1]IRONCLAD GRIT(T3 6/14), [2]DESPERADO(T3 0/15) | [0]*CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) | `tmove 0 6` — (2,1-3,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 96 dmg; +1 EXTRA TURN |
| 250 | 14 | `combat` | 278/300hp 40atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 6/14), [2]DESPERADO(T3 0/15) | [0]*CANYON BRUTE 159/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) | `tmove 0 0` — (0,4-1,4) 3T | (0,4-1,4) 3T |
| 251 | 14 | `combat` | 278/300hp 40atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 6/14), [2]DESPERADO(T3 0/15) | [0]*CANYON BRUTE 159/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (3/9,6/9) | `move 11` — (4,5-5,5) 4C +TURN +4cactus | +1 EXTRA TURN |
| 252 | 14 | `combat` | 278/300hp 40atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 10/14), [2]DESPERADO(T3 0/15) | [0]*CANYON BRUTE 159/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (3/9,6/9) | `tmove 0 0` — (0,4-0,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 96 dmg; Took 26 dmg |
| 253 | 14 | `combat` | 252/300hp 40atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 10/14), [2]DESPERADO(T3 0/15) | [0]*CANYON BRUTE 63/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (6/9,6/9) | `tmove 0 4` — (1,6-1,7) 5C +TURN FIRE:IRONCLAD_GRIT | Cast IRONCLAD GRIT; Healed 48 HP; +1 EXTRA TURN |
| 254 | 14 | `combat` | 300/300hp +94shd 40atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 1/14), [2]DESPERADO(T3 0/15) | [0]*CANYON BRUTE 63/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (6/9,6/9) | `tmove 0 0` — (2,3-2,4) 3S +3star | Blocked 22 dmg |
| 255 | 14 | `combat` | 300/300hp +72shd 40atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 1/14), [2]DESPERADO(T3 3/15) | [0]*CANYON BRUTE 63/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (6/9,6/9) | `tmove 0 0` — (0,3-1,3) 3X ~40dmg | Dealt 40 dmg; Enemy cast BOUNTY HUNTER: TONIC SWIG |
| 256 | 14 | `combat` | 300/300hp +72shd 40atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 1/14), [2]DESPERADO(T3 3/15) | [0]*CANYON BRUTE 23/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (6/9,0/9) | `tmove 0 0` — (1,1-1,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 23 dmg; KO'd CANYON BRUTE |
| 257 | 14 | `combat` | 300/300hp +72shd 40atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 1/14), [2]DESPERADO(T3 3/15) | [1]*BOUNTY HUNTER 210/210hp (6/9,0/9) | `tmove 1 3` — (3,3-3,4) 3G +3gold | Dealt 80 dmg |
| 258 | 14 | `combat` | 300/300hp +72shd 40atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 4/14), [2]DESPERADO(T3 6/15) | [1]*BOUNTY HUNTER 130/210hp (6/9,0/9) | `tmove 1 1` — (1,4-1,5) 3G+3S FIRE:SNAP_SHOT +3star | Cast SNAP SHOT; Dealt 96 dmg; Blocked 22 dmg |
| 259 | 14 | `combat` | 300/300hp +50shd 40atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 4/14), [2]DESPERADO(T3 9/15) | [1]*BOUNTY HUNTER 34/210hp (6/9,0/9) | `tmove 1 1` — (0,5-1,5) 3X ~40dmg | Dealt 34 dmg; KO'd BOUNTY HUNTER; Cleared Lv 14 -> bounty_draft |
| 260 | 14 | `bounty_draft` | 300/300hp +50shd 40atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 4/14), [2]DESPERADO(T3 9/15) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 15 (HP 300->300) |
| 261 | 15 | `combat` | 300/300hp 42atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 0/14), [2]DESPERADO(T3 0/15) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 8` — (6,2-6,3) 3S +3star | Took 23 dmg |
| 262 | 15 | `combat` | 277/300hp 42atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 3/14), [2]DESPERADO(T3 6/15) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 3` — (1,0-1,1) 4T +TURN | +1 EXTRA TURN |
| 263 | 15 | `combat` | 277/300hp 42atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 3/14), [2]DESPERADO(T3 9/15) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 2` — [target 1] (1,2-1,3) 4T +TURN | Targeted [1] DYNAMITE KID; +1 EXTRA TURN |
| 264 | 15 | `combat` | 277/300hp 42atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 3/14), [2]DESPERADO(T3 9/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]*DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 3` — (5,3-6,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 111 dmg |
| 265 | 15 | `combat` | 277/300hp 42atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 3/14), [2]DESPERADO(T3 9/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,3/10) · [1]*DYNAMITE KID 72/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 3` — (4,4-5,4) 3S +3star | Enemy cast DYNAMITE KID: TNT TOSS, EL DIABLO - BANDIT BOSS: DUAL VOLLEY; Took 109 dmg |
| 266 | 15 | `combat` | 168/300hp 42atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 3/14), [2]DESPERADO(T3 12/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,3/10) · [1]*DYNAMITE KID 72/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 2` — (1,3-1,4) 3S FIRE:DESPERADO | Cast DESPERADO; Dealt 72 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 267 | 15 | `combat` | 168/300hp 42atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 6/14), [2]DESPERADO(T3 0/15) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,3/10) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 0 0` — (2,2-2,3) 3T | (2,2-2,3) 3T |
| 268 | 15 | `combat` | 168/300hp 42atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 6/14), [2]DESPERADO(T3 0/15) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,6/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 0 2` — (4,1-4,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 111 dmg; Took 24 dmg |
| 269 | 15 | `combat` | 144/300hp 42atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 6/14), [2]DESPERADO(T3 0/15) | [0]*EL DIABLO - BANDIT BOSS 395/506hp (0/9,6/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 0 0` — (0,5-0,6) 3S +3star | Took 28 dmg |
| 270 | 15 | `combat` | 116/300hp 42atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 6/14), [2]DESPERADO(T3 3/15) | [0]*EL DIABLO - BANDIT BOSS 395/506hp (0/9,6/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 0 0` — (0,3-1,3) 3X ~42dmg | Dealt 42 dmg |
| 271 | 15 | `combat` | 116/300hp 42atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 6/14), [2]DESPERADO(T3 3/15) | [0]*EL DIABLO - BANDIT BOSS 353/506hp (0/9,6/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 0 0` — (2,3-3,3) 3T | (2,3-3,3) 3T |
| 272 | 15 | `combat` | 116/300hp 42atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 6/14), [2]DESPERADO(T3 3/15) | [0]*EL DIABLO - BANDIT BOSS 353/506hp (3/9,6/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 0 1` — (2,6-3,6) 3S +3star | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 273 | 15 | `combat` | 98/300hp 42atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 6/14), [2]DESPERADO(T3 6/15) | [0]*EL DIABLO - BANDIT BOSS 353/506hp (3/9,9/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 4` — (4,6-5,6) 3S +3star | (4,6-5,6) 3S +3star |
| 274 | 15 | `combat` | 98/300hp 42atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 6/14), [2]DESPERADO(T3 9/15) | [0]*EL DIABLO - BANDIT BOSS 353/506hp (6/9,9/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 3` — (2,4-3,4) 3X ~42dmg+3G +3gold | Dealt 42 dmg; Took 24 dmg |
| 275 | 15 | `combat` | 74/300hp 42atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 6/14), [2]DESPERADO(T3 9/15) | [0]*EL DIABLO - BANDIT BOSS 311/506hp (6/9,9/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 4` — (3,4-3,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 111 dmg |
| 276 | 15 | `combat` | 74/300hp 42atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 6/14), [2]DESPERADO(T3 9/15) | [0]*EL DIABLO - BANDIT BOSS 200/506hp (6/9,9/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 2` — (2,4-2,5) 3X ~42dmg | Dealt 42 dmg |
| 277 | 15 | `combat` | 74/300hp 42atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 6/14), [2]DESPERADO(T3 9/15) | [0]*EL DIABLO - BANDIT BOSS 158/506hp (6/9,9/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 1` — (3,1-4,1) 3S +3star | Took 24 dmg |
| 278 | 15 | `combat` | 50/300hp 42atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 6/14), [2]DESPERADO(T3 12/15) | [0]*EL DIABLO - BANDIT BOSS 158/506hp (6/9,9/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 4` — (4,1-4,2) 3C +3cactus | Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY; Took 34 dmg |
| 279 | 15 | `combat` | 16/300hp 42atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 9/14), [2]DESPERADO(T3 12/15) | [0]*EL DIABLO - BANDIT BOSS 158/506hp (0/9,9/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 1` — (1,1-1,2) 3S FIRE:DESPERADO | Cast DESPERADO; Dealt 148 dmg; +1 EXTRA TURN |
| 280 | 15 | `combat` | 16/300hp 42atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 12/14), [2]DESPERADO(T3 0/15) | [0]*EL DIABLO - BANDIT BOSS 10/506hp (0/9,9/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 0` — (1,6-1,7) 3X ~42dmg+3D | Dealt 10 dmg; KO'd EL DIABLO - BANDIT BOSS |
| 281 | 15 | `combat` | 16/300hp 42atk · [0]SNAP SHOT(T1 3/6), [1]IRONCLAD GRIT(T3 12/14), [2]DESPERADO(T3 0/15) | [2]*RATTLER BANDIT 176/176hp (0/8) | `tmove 2 0` — (2,6-3,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 161 dmg |
| 282 | 15 | `combat` | 16/300hp 42atk · [0]SNAP SHOT(T1 0/6), [1]IRONCLAD GRIT(T3 12/14), [2]DESPERADO(T3 0/15) | [2]*RATTLER BANDIT 15/176hp (0/8) | `tmove 2 1` — (2,2-2,3) 3X ~42dmg | Dealt 15 dmg; KO'd RATTLER BANDIT; Cleared Lv 15 -> VICTORY! |

<details>
<summary>Board States & Raw JSON Replies by Turn (282 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":2} -> move 2 | tok=831p(384c)+5o 461ms
  r0:GSGDDGXC r1:DSDCCSTX r2:XCTGXXGG r3:SGTTDXTT r4:SGGTXSSX r5:GDSSDDTG r6:GCXTTCXG
#002 Lv01 T02 [combat] reply={"m":0} -> move 0 | tok=784p(384c)+5o 396ms
  r0:GSCSXGXC r1:DSGDSSTX r2:XCDCXXGG r3:SGTGDDTT r4:SGGTCSSX r5:GDSSDDTG r6:GCXTTCXG
#003 Lv01 T03 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=869p(384c)+9o 419ms
  r0:GSCCXCCD r1:DSGDGDXC r2:XCDCXXTX r3:SGTGDSTT r4:SGGTCSSX r5:GDSSDDTG r6:GCXTTCXG
#004 Lv01 T04 [combat] reply={"m":6} -> move 6 | tok=817p(384c)+5o 489ms
  r0:GSCCSTCG r1:DSGDXCCD r2:XCDCGDTC r3:SGTGDSTT r4:SGGTCSSX r5:GDSSDDTG r6:GCXTTCXG
#005 Lv01 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=780p(384c)+9o 502ms
  r0:XSCCSTTG r1:CSGDXCGD r2:TCDCGDSC r3:GGTGDSCT r4:DSGTCSCX r5:XDSSDDSG r6:SCXTTCXG
#006 Lv01 T06 [combat] reply={"m":2} -> move 2 | tok=851p(384c)+5o 477ms
  r0:SCSDSTTG r1:XSCCXCGD r2:CSGDGDSC r3:TCDCDSCT r4:DSTTCSCX r5:XDSSDDSG r6:SCXTTCXG
#007 Lv01 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=770p(384c)+9o 500ms
  r0:DDSCGTTG r1:XGTTSCGD r2:CSCDXDSC r3:TCGCGSCT r4:DSTTCSCX r5:XDSSDDSG r6:SCXTTCXG
#008 Lv01 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=747p(384c)+9o 425ms
  r0:DDXTTCCG r1:XDSCGSTD r2:CGTTSGGC r3:TSGDXTDT r4:DSTTGTCX r5:XDSSDDSG r6:SCXTTCXG
#009 Lv01 T08 [bounty_draft] reply={"p":1} -> pick 1 | tok=663p(384c)+5o 473ms
#010 Lv02 T01 [combat] reply={"m":6} -> move 6 | tok=852p(384c)+5o 386ms
  r0:GXGGSDDS r1:SCTGDDGG r2:SXTTSTXX r3:DGDTTDCS r4:DGGCCTST r5:SXSXSDXG r6:GXCCGTCS
#011 Lv02 T02 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=776p(384c)+9o 525ms
  r0:GXSGDSGC r1:SCGSSXGD r2:SXTCDGDS r3:DGDTSCCS r4:DGGCCTST r5:SXSXSDXG r6:GXCCGTCS
#012 Lv02 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=739p(384c)+9o 495ms
  r0:GXSXCTDC r1:SCGGDXSD r2:SXTCDDXS r3:DGDTSCCS r4:DGGCCTST r5:SXSXSDXG r6:GXCCGTCS
#013 Lv02 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=709p(384c)+9o 601ms
  r0:GXSXCDCX r1:SCGGCTGS r2:SXTCDTDS r3:DGDTSXXT r4:DGGCCTST r5:SXSXSDXG r6:GXCCGTCS
#014 Lv02 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=763p(384c)+9o 498ms
  r0:GCTCGSCX r1:STSXXDGS r2:STXGCTDS r3:DXDDSXXT r4:DCGCCTST r5:SXSXSDXG r6:GXCCGTCS
#015 Lv02 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=741p(384c)+9o 574ms
  r0:GTDDGSCX r1:SXTCCDGS r2:SCSCCTDS r3:DTXGSXXT r4:DCDDCTST r5:STGCSDXG r6:GTSXGTCS
#016 Lv02 T07 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=794p(384c)+9o 507ms
  r0:GSGDGSCX r1:STCTGDGS r2:STDDCTDS r3:DXTCSXXT r4:CTXGCTST r5:SXGCSDXG r6:GSSXGTCS
#017 Lv02 T07 [bounty_draft] reply={"p":0} -> pick 0 | tok=655p(384c)+5o 493ms
#018 Lv03 T01 [combat] reply={"m":11} -> move 11 | tok=975p(512c)+5o 492ms
  r0:GCXSDXCT r1:TSXDGSST r2:CDSCXSCC r3:TCSGTGSS r4:XGDDTDXG r5:GGSGDGDD r6:GXDXSDDG
#019 Lv03 T02 [combat] reply={"m":1} -> move 1 | tok=838p(384c)+5o 481ms
  r0:GCXSDTGX r1:TSXDGSDT r2:CDSCXDCD r3:TCSGTGSX r4:XGDDTXCC r5:GGSGGSXG r6:GXDXSGDG
#020 Lv03 T03 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=853p(384c)+9o 413ms
  r0:GCXSDGDD r1:TSXDGTGX r2:CDSCXSCT r3:TCSGTGST r4:XGDDTXCC r5:GGSGGSXG r6:GXDXSGDG
#021 Lv03 T04 [combat] reply={"m":4} -> move 4 | tok=832p(384c)+5o 486ms
  r0:GSCSDGDD r1:TSXDGTGX r2:CGGCXSCT r3:TSXGTGST r4:XXDDTXCC r5:GDSGGSXG r6:XCDXSGDG
#022 Lv03 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=867p(384c)+9o 394ms
  r0:CDTSDGDD r1:XSXSGTGX r2:GCSXXSCT r3:TGXSTGST r4:TTDDTXCC r5:GDSGGSXG r6:XCDXSGDG
#023 Lv03 T06 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=893p(384c)+9o 614ms
  r0:CDCDDGDD r1:XSCDGTGX r2:GCSTXSCT r3:TGTXTGST r4:TTDDTXCC r5:GDSGGSXG r6:XCDXSGDG
#024 Lv03 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=782p(384c)+9o 478ms
  r0:CDGDDCGD r1:XSXDDTDX r2:GCGTXSCT r3:TGCXTGST r4:TTCDTXCC r5:GSSGGSXG r6:XCTXSGDG
#025 Lv03 T08 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=780p(384c)+9o 411ms
  r0:XSDTGCGD r1:CGTDDTDX r2:XSDTXSCT r3:TCCXTGST r4:TTCDTXCC r5:GSSGGSXG r6:XCTXSGDG
#026 Lv03 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=702p(384c)+9o 430ms
  r0:XSTCGCGD r1:CGGTDTDX r2:XSDSXSCT r3:TCCXTGST r4:TTCDTXCC r5:GSSGGSXG r6:XCTXSGDG
#027 Lv03 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=728p(384c)+9o 452ms
  r0:XTDDGDGD r1:CSTXXCDX r2:XSDTDTCT r3:TCCSXSST r4:TTCXTGCC r5:GSSDTXXG r6:XCTXSSDG
#028 Lv03 T11 [combat] reply={"m":2} -> move 2 | tok=792p(384c)+5o 482ms
  r0:XTGSTXXD r1:CSTXSGGX r2:XSDTXCDT r3:TCCXDTCT r4:TTCXTGCC r5:GSSDTXXG r6:XCTXSSDG
#029 Lv03 T12 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=787p(384c)+9o 416ms
  r0:XTGXTXXD r1:CSTDSGGX r2:XSDSTCDT r3:TCCGDTCT r4:TTCSTGCC r5:GSSDTXXG r6:XCTXSSDG
#030 Lv03 T12 [bounty_draft] reply={"p":2} -> pick 2 | tok=655p(384c)+5o 454ms
#031 Lv04 T01 [combat] reply={"m":6} -> move 6 | tok=897p(512c)+5o 462ms
  r0:XXCDTXCC r1:XXGGSGCT r2:TTDXCCGC r3:XSDTCTDC r4:CCGGXTDD r5:TGDCXCGD r6:DTSGSSXX
#032 Lv04 T02 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=813p(384c)+9o 485ms
  r0:XXCDXCDC r1:XXGGTXTT r2:TTDXSGSG r3:XSDTCTDC r4:CCGGXTDD r5:TGDCXCGD r6:DTSGSSXX
#033 Lv04 T03 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=859p(384c)+9o 487ms
  r0:CXCDXSCD r1:GXGGXCDC r2:TTDXSGSG r3:TSDTCTDC r4:CCGGXTDD r5:TGDCXCGD r6:DTSGSSXX
#034 Lv04 T04 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=894p(384c)+9o 403ms
  r0:GTDGXSCD r1:DGTDTCDC r2:SXSSTGSG r3:TSGTCTDC r4:TTGGXTDD r5:CSTCXCGD r6:DTSGSSXX
#035 Lv04 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=901p(384c)+9o 493ms
  r0:TSGSXSCD r1:GTDGTCDC r2:DGTDTGSG r3:TXGTCTDC r4:TTGGXTDD r5:CSTCXCGD r6:DTSGSSXX
#036 Lv04 T06 [combat] reply={"t":0,"m":12} -> tmove 0 12 | tok=943p(384c)+9o 549ms
  r0:TGGSXSCD r1:STSGTCDC r2:DDSDTGSG r3:XTGTCTDC r4:TTDGXTDD r5:CGTCXCGD r6:DTSGSSXX
#037 Lv04 T07 [combat] reply={"t":0,"m":14} -> tmove 0 14 | tok=940p(384c)+9o 446ms
  r0:TCGSXSCD r1:SXSGTCDC r2:DTSDTGSG r3:XXGTCTDC r4:TGDGXTDD r5:CTGCXCGD r6:DDSGSSXX
#038 Lv04 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=788p(384c)+9o 401ms
  r0:TCXCDXSD r1:SXCSXXCD r2:DTDGTSDC r3:XXCDTCSG r4:TDGTCGDC r5:CTSGXTDD r6:DDSCCTGD
#039 Lv04 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=855p(384c)+9o 395ms
  r0:TGDXGXSD r1:SXXSXXCD r2:DTDGTSDC r3:XXCDTCSG r4:TDGTCGDC r5:CTSGXTDD r6:DDSCCTGD
#040 Lv04 T10 [combat] reply={"m":1} -> move 1 | tok=812p(384c)+5o 411ms
  r0:TDSCGDSD r1:SGDSGXCD r2:DTDGTSDC r3:XXCDTCSG r4:TDGTCGDC r5:CTSGXTDD r6:DDSCCTGD
#041 Lv04 T11 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=791p(384c)+9o 483ms
  r0:TDDCXDSD r1:SGXSGXCD r2:DTDTDSDC r3:XXSCTCSG r4:TDGTCGDC r5:CTSGXTDD r6:DDSCCTGD
#042 Lv04 T12 [combat] reply={"m":7} -> move 7 | tok=860p(384c)+5o 488ms
  r0:TSGCXDSD r1:TDGSGXCD r2:SGTTDSDC r3:DTCCTCSG r4:TXDTCGDC r5:CTXGXTDD r6:DDGCCTGD
#043 Lv04 T13 [combat] reply={"m":3} -> move 3 | tok=855p(384c)+5o 382ms
  r0:DXGSCDSD r1:TSGTXDCD r2:SDCCGXDC r3:DGDSDSSG r4:TXDTTGDC r5:CTXGXTDD r6:DDGCCTGD
#044 Lv04 T14 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=839p(384c)+9o 414ms
  r0:XDSSCSSD r1:DXGTXCCD r2:TSGCGDXC r3:SGCSDSSG r4:TXDTTGDC r5:CTXGXTDD r6:DDGCCTGD
#045 Lv04 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=765p(384c)+9o 393ms
  r0:XDSCTTGG r1:DXGTXCGD r2:TSGCGSCD r3:SGCSDCXC r4:TXDTGTSG r5:CTXGXCDC r6:DDGCCSGD
#046 Lv04 T16 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=830p(384c)+9o 404ms
  r0:XDSXXSGG r1:DXGCXXGD r2:TSGCGXSD r3:SGCSDTXC r4:TXDTGTSG r5:CTXGXCDC r6:DDGCCSGD
#047 Lv04 T17 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=786p(384c)+9o 399ms
  r0:XDSSCSGG r1:DXGCTSGD r2:TSGCXGSD r3:SGCSDTXC r4:TXDTGTSG r5:CTXGXCDC r6:DDGCCSGD
#048 Lv04 T18 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=858p(384c)+9o 410ms
  r0:XDCSCXDG r1:DXCCTCSD r2:TSDCXGDD r3:SCSSDTXC r4:TXDTGTSG r5:CTXGXCDC r6:DDGCCSGD
#049 Lv04 T19 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=889p(384c)+9o 482ms
  r0:SSXCCXDG r1:XDCSTCSD r2:DXCCXGDD r3:TCDCDTXC r4:TXDTGTSG r5:CTXGXCDC r6:DDGCCSGD
#050 Lv04 T20 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=802p(384c)+9o 438ms
  r0:SSXGCXDG r1:XDSSTCSD r2:DXCSXGDD r3:TCDGDTXC r4:TXDTGTSG r5:CTXGXCDC r6:DDGCCSGD
#051 Lv04 T20 [bounty_draft] reply={"p":1} -> pick 1 | tok=656p(384c)+5o 478ms
#052 Lv05 T01 [combat] reply={"m":11} -> move 11 | tok=949p(384c)+5o 373ms
  r0:SDSDGCGC r1:TXGTGGXT r2:GSDDSGGX r3:XCGGCDST r4:DXTGSDDT r5:SCDSTGCD r6:GCDDXDCD
#053 Lv05 T02 [combat] reply={"t":1,"m":12} -> tmove 1 12 | tok=975p(384c)+9o 419ms
  r0:SXSDGCGT r1:TGGTGGXX r2:GXDDSGGT r3:XDGGCDSC r4:DXTGSDTT r5:SSDSTGCX r6:GXDDXDCT
#054 Lv05 T03 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=887p(384c)+9o 517ms
  r0:SXGDGDGT r1:TTSDGCXX r2:GSGTSGGT r3:DXGGCDSC r4:DGTGSDTT r5:SSDSTGCX r6:GXDDXDCT
#055 Lv05 T04 [combat] reply={"m":2} -> move 2 | tok=861p(384c)+5o 464ms
  r0:GDTDTTDT r1:SXGDGDGX r2:TTSTSCXT r3:GSGGCDSC r4:DXGGSDTT r5:DGTDTGCX r6:GXDDXDCT
#056 Lv05 T05 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=866p(384c)+9o 482ms
  r0:SXGGDTDT r1:GSXDTDGX r2:SDDCGCXT r3:GXTDSDSC r4:DSXDCDTT r5:DXCGSGCX r6:GXTDTXCT
#057 Lv05 T06 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=868p(384c)+9o 403ms
  r0:SXGGDTDT r1:GDXDTDGX r2:SGDCGCXT r3:GGTDSDSC r4:DXSDCDTT r5:DSCGSGCX r6:GDTDTXCT
#058 Lv05 T07 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=827p(384c)+9o 393ms
  r0:SXGDDTDT r1:GDXGTDGX r2:SGCXGCXT r3:GGTXSDSC r4:DXSGCDTT r5:DSCGSGCX r6:GDTDTXCT
#059 Lv05 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=757p(384c)+9o 393ms
  r0:SXDXDTDT r1:DCDGTDGX r2:SXCXGCXT r3:GDTDSDSC r4:DTSGCDTT r5:DSCGSGCX r6:GDTDTXCT
#060 Lv05 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=728p(384c)+9o 502ms
  r0:SXDXSXCT r1:DCDGTTXG r2:SXCXGCGT r3:GDTDSDSC r4:DTSGCDTT r5:DSCGSGCX r6:GDTDTXCT
#061 Lv05 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=720p(384c)+9o 418ms
  r0:DXDXSXCT r1:GCDGTTXG r2:GXCXGCGT r3:DGTDSDSC r4:CTSGCDTT r5:DSCGSGCX r6:GDTDTXCT
#062 Lv05 T11 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=748p(384c)+9o 476ms
  r0:GXGDSXCT r1:CCDGTTXG r2:CXCXGCGT r3:DDTDSDSC r4:CTSGCDTT r5:DSCGSGCX r6:GDTDTXCT
#063 Lv05 T12 [combat] reply={"m":0} -> move 0 | tok=792p(384c)+5o 377ms
  r0:GXGGDXCT r1:GXTDTTXG r2:CTTXGCGT r3:TSDTSDSC r4:GTSGCDTT r5:DSCGSGCX r6:GDTDTXCT
#064 Lv05 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=700p(384c)+9o 411ms
  r0:DDSGDXCT r1:XDGDTTXG r2:GXTXGCGT r3:CSDTSDSC r4:GTSGCDTT r5:DSCGSGCX r6:GDTDTXCT
#065 Lv05 T14 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=717p(384c)+9o 416ms
  r0:GTDGDXCT r1:DSSDTTXG r2:XDTXGCGT r3:CXDTSDSC r4:GCTGCDTT r5:XXCGSGCX r6:GGTDTXCT
#066 Lv05 T15 [combat] reply={"m":0} -> move 0 | tok=762p(384c)+5o 468ms
  r0:GDGCGXCT r1:DSSGTTXG r2:XDTXGCGT r3:CXDTSDSC r4:GCTGCDTT r5:XXCGSGCX r6:GGTDTXCT
#067 Lv05 T16 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=733p(384c)+9o 462ms
  r0:GDXCSXCT r1:DSGCTTXG r2:XDTXGCGT r3:CXDDSDSC r4:GCSGCDTT r5:XXCGSGCX r6:GGTDTXCT
#068 Lv05 T17 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=754p(384c)+9o 446ms
  r0:XTSCSXCT r1:GCXCTTXG r2:SGGTGCGT r3:CXDDSDSC r4:GCSGCDTT r5:XXCGSGCX r6:GGTDTXCT
#069 Lv05 T18 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=751p(384c)+9o 500ms
  r0:XTGSDXCT r1:GCSGSTXG r2:SGXCTCGT r3:CXTSGSSC r4:GCSCCDTT r5:XXCDSGCX r6:GGTDTXCT
#070 Lv05 T19 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=809p(384c)+9o 491ms
  r0:XGTGDXCT r1:GTGSDTXG r2:SCSGSCGT r3:CGXCTSSC r4:GXTSGDTT r5:XXSDSGCX r6:GGTDTXCT
#071 Lv05 T20 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=750p(384c)+9o 393ms
  r0:GSXGDXCT r1:XDTSDTXG r2:GCGGSCGT r3:SXSCTSSC r4:CTTSGDTT r5:XCSDSGCX r6:GGTDTXCT
#072 Lv05 T21 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=766p(384c)+9o 414ms
  r0:GCTCTSGT r1:XSSGDXCG r2:GDDSDTXT r3:SCTGTCGC r4:CXXCGDTT r5:XCGDSGCX r6:GGTDTXCT
#073 Lv05 T22 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=767p(384c)+9o 416ms
  r0:STGCTSGT r1:SCSCDXCG r2:DCTGDTXT r3:XDDGTCGC r4:SCTCGDTT r5:CCGDSGCX r6:GGTDTXCT
#074 Lv05 T23 [combat] reply={"m":2} -> move 2 | tok=815p(384c)+5o 496ms
  r0:CXSCTSGT r1:SXGCDXCG r2:SGSGDTXT r3:XXTGTCGC r4:SDTCGDTT r5:CTGDSGCX r6:GGTDTXCT
#075 Lv05 T24 [combat] reply={"m":5} -> move 5 | tok=872p(384c)+5o 491ms
  r0:CCDCTSGT r1:CGTCDXCG r2:SXCGDTXT r3:SDCGTCGC r4:XGDCGDTT r5:SDTDSGCX r6:CGDDTXCT
#076 Lv05 T25 [combat] reply={"m":1} -> move 1 | tok=835p(384c)+5o 486ms
  r0:CDTTDCGS r1:CCXDSXDG r2:SGSDTSCT r3:SXGTCCGC r4:XGTCGDTT r5:SDTGSGCX r6:CGDGTXCT
#077 Lv05 T26 [combat] reply={"m":6} -> move 6 | tok=860p(384c)+5o 498ms
  r0:CDTTXGSG r1:CCXDDCGS r2:SGSDSXDG r3:SXGTTSGT r4:XGTCGDTT r5:SDTGSGCX r6:CGDGTXCT
#078 Lv05 T27 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=782p(384c)+9o 493ms
  r0:CDGDDGDG r1:TCTSTGSS r2:XGXTXCDG r3:CXSDDXGT r4:CGGDSSTT r5:XDTCSDCX r6:CGDGTXCT
#079 Lv05 T27 [power_draft] reply={"p":2} -> pick 2 | tok=696p(384c)+5o 483ms
#080 Lv06 T01 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=946p(384c)+9o 415ms
  r0:CXTDCDSS r1:TGCGXSTC r2:TSCDDGTX r3:DGSSGTXX r4:XXSTGTGD r5:CSXTXGXD r6:CXXCCDXT
#081 Lv06 T02 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=979p(384c)+9o 422ms
  r0:CGGTTDGS r1:TXTDCSXC r2:TGXGXGDX r3:DXTSGTSX r4:XGCTGTTD r5:CSCTXGTD r6:CGXCCDGT
#082 Lv06 T03 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=941p(384c)+9o 470ms
  r0:CDGTDGGX r1:TDGSDDCG r2:TSTXTSDS r3:DGSCDXSS r4:XGCTCTTD r5:CSCDXGTD r6:CGXCCDGT
#083 Lv06 T04 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=1012p(384c)+9o 498ms
  r0:CDXGDCTS r1:TDGSCGXG r2:TSGXTGTS r3:DGTTGTCS r4:XGSXGCSD r5:CSCDCGTD r6:CGXCCDGT
#084 Lv06 T05 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=1033p(384c)+9o 406ms
  r0:CDXCDDTS r1:TDXGDCXG r2:TSGSCGTS r3:DGGXGGCS r4:XGSXGCSD r5:CSCDCGTD r6:CGXCCDGT
#085 Lv06 T06 [combat] reply={"m":11} -> move 11 | tok=942p(384c)+5o 662ms
  r0:CDXCSCTS r1:TDXGSSXG r2:TSGSXCTS r3:DGGXDTCS r4:XGSXDDSD r5:CSCDCCTD r6:CGXCGDGT
#086 Lv06 T07 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=958p(384c)+9o 449ms
  r0:CDSDSXTS r1:TDXCGCXG r2:TSXGGSTS r3:DGGSXCCS r4:XGGXDTSD r5:CSSXDDTD r6:CGXDGDGT
#087 Lv06 T08 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=816p(384c)+9o 459ms
  r0:CDXCCXTS r1:TDTDSSXG r2:TSXCGXTS r3:DGSDSXCS r4:XGXCTCSD r5:CSSGDSTD r6:CGXDGCGT
#088 Lv06 T09 [combat] reply={"m":8} -> move 8 | tok=936p(384c)+5o 427ms
  r0:CDXCCDTS r1:TDTDSCSG r2:TSXCGCTS r3:DGSDSSCS r4:XGXCTCSD r5:CSSGDSTD r6:CGXDGCGT
#089 Lv06 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=822p(384c)+9o 486ms
  r0:CDXDTSXT r1:TDTCXTDS r2:TSXDTSTG r3:DGSDGXTS r4:XGXCTDCD r5:CSSGDSTD r6:CGXDGCGT
#090 Lv06 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=852p(384c)+9o 494ms
  r0:CDXDDXXT r1:TDTSTSDS r2:TSXGXTTG r3:DGSDTSTS r4:XGXCGXCD r5:CSSGTSTD r6:CGXDGCGT
#091 Lv06 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=791p(384c)+9o 383ms
  r0:CXXTTDCT r1:TDTSDXXS r2:TSXGTSDG r3:DGSDXSTS r4:XGXCGXCD r5:CSSGTSTD r6:CGXDGCGT
#092 Lv06 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=838p(384c)+9o 401ms
  r0:CXXDTDCT r1:TDXSDXXS r2:TSSGTSDG r3:DGGDXSTS r4:XGSCGXCD r5:CSSGTSTD r6:CGXDGCGT
#093 Lv06 T14 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=960p(384c)+9o 400ms
  r0:CXXSCSCT r1:TDXXTXXS r2:TSGXTSDG r3:DGGDXSTS r4:XGSCGXCD r5:CSSGTSTD r6:CGXDGCGT
#094 Lv06 T15 [combat] reply={"m":0} -> move 0 | tok=867p(384c)+5o 392ms
  r0:CXTSSDCT r1:TDTTGCXS r2:TSGGTSDG r3:DGGDXCTS r4:XGSCGXCD r5:CSSGTSTD r6:CGXDGCGT
#095 Lv06 T16 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=796p(384c)+9o 420ms
  r0:CSCGSDCT r1:DXTSGCXS r2:TGSGTSDG r3:DDGDXCTS r4:XXSCGXCD r5:CSSGTSTD r6:CGXDGCGT
#096 Lv06 T17 [combat] reply={"m":7} -> move 7 | tok=850p(384c)+5o 467ms
  r0:DTGCDDCT r1:CSGSDCXS r2:DXCDSSDG r3:TGSDXCTS r4:XXTSSXCD r5:CSCCSSTD r6:CGXDXCGT
#097 Lv06 T18 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=835p(384c)+9o 428ms
  r0:DCGCSDGT r1:CTXCXTCS r2:DSGTCTXG r3:TXGSSXTS r4:XGCTCXCD r5:SXTGDGTD r6:CGXCXCGT
#098 Lv06 T19 [combat] reply={"m":6} -> move 6 | tok=934p(384c)+5o 467ms
  r0:DTGGXGGT r1:CGXCSTTS r2:DXGTXXTG r3:TCGSSDCS r4:GTCTCCDD r5:SSTGDGGD r6:CGXCXCGT
#099 Lv06 T20 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=868p(384c)+9o 512ms
  r0:DTDGXGGT r1:CXXCSTTS r2:DXSTXXTG r3:TCCSSDCS r4:GTDTCCDD r5:SSTGDGGD r6:CGXCXCGT
#100 Lv06 T20 [bounty_draft] reply={"p":1} -> pick 1 | tok=692p(384c)+5o 478ms
#101 Lv07 T01 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=1077p(384c)+9o 394ms
  r0:XXDDSGDT r1:CTXGDCXG r2:SDXTDCGG r3:GGDDSDSD r4:SDXSTSSG r5:DCCXXTCC r6:CSCXGGXD
#102 Lv07 T02 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=973p(384c)+9o 511ms
  r0:XXSXTDDT r1:CTGDGGDG r2:SDSGSCXG r3:GGCTCCGD r4:SDDSTSSG r5:DCCXXTCC r6:CSCXGGXD
#103 Lv07 T03 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=948p(384c)+9o 493ms
  r0:TXTCSXDT r1:CTTXTDDG r2:SDSDSCXG r3:GGCTCCGD r4:SDDSTSSG r5:DCCXXTCC r6:CSCXGGXD
#104 Lv07 T04 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=937p(384c)+9o 553ms
  r0:TXTCSXDG r1:CTTXTDDX r2:SDSDSCXG r3:GGCTCCDX r4:SDDSTSST r5:DCCXXTCC r6:CSCXGGXD
#105 Lv07 T05 [combat] reply={"m":7} -> move 7 | tok=892p(384c)+5o 446ms
  r0:TXTCSXXG r1:CTTXTDSS r2:SDSDSCGG r3:GGCTCCGG r4:SDDSTSST r5:DCCXXTCC r6:CSCXGGXD
#106 Lv07 T06 [combat] reply={"m":7} -> move 7 | tok=980p(384c)+5o 396ms
  r0:TXTCDXXG r1:CTTSSDTS r2:SDSDTDSG r3:GGCTSCGG r4:SDDTCCGT r5:DCCXXTCC r6:CSCXGGXD
#107 Lv07 T07 [combat] reply={"m":2} -> move 2 | tok=917p(384c)+5o 504ms
  r0:TDXGDXXG r1:CXSCSDTS r2:STXSTDSG r3:GGCTSCGG r4:SDDTCCGT r5:DCGSXTCC r6:CSDXGGXD
#108 Lv07 T08 [combat] reply={"m":5} -> move 5 | tok=961p(384c)+5o 490ms
  r0:TDXGSGCG r1:CSCCSCTS r2:STGSTDSG r3:GGCTSCGG r4:SDDTCCGT r5:DCGSXTCC r6:CSDXGGXD
#109 Lv07 T09 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=926p(384c)+9o 391ms
  r0:TDGTGXCG r1:CSCCGGTS r2:STGDCCSG r3:GGCTTDGG r4:SDDGGCGT r5:DCGSTTCC r6:CSDXGGXD
#110 Lv07 T10 [combat] reply={"m":4} -> move 4 | tok=1001p(384c)+5o 376ms
  r0:GCXTGSST r1:TDGCGXCG r2:CSCDCGTS r3:STGTTCSG r4:GGCGGDGG r5:SCGSTTGT r6:CSDXGGXD
#111 Lv07 T10 [bounty_draft] reply={"p":0} -> pick 0 | tok=683p(384c)+5o 517ms
#112 Lv08 T01 [combat] reply={"m":0,"t":0} -> tmove 0 0 | tok=923p(384c)+9o 409ms
  r0:DDSSTCTC r1:CDTSXGXG r2:TXXDTSDD r3:XXSTDDGC r4:TCDXSSDS r5:TGSXGDCX r6:STSDSTTD
#113 Lv08 T02 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=893p(384c)+9o 505ms
  r0:GTGXTDTC r1:GDCXXCXG r2:TDSSTGDD r3:XXSSXSGC r4:DCDXSSDS r5:CGSXGDCX r6:STSDSTTD
#114 Lv08 T03 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=835p(384c)+9o 473ms
  r0:GTDSGGTC r1:GDGXTDXG r2:TDCXXCDD r3:XXSSTGGC r4:DCDXXSDS r5:CGSXGDCX r6:STSDSTTD
#115 Lv08 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=814p(384c)+9o 408ms
  r0:GTSCGXCG r1:GDCCTGTC r2:TDSTXCXG r3:XXGSTGGC r4:DCDDXSDS r5:CGGXGDCX r6:STCDSTTD
#116 Lv08 T05 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=898p(384c)+9o 491ms
  r0:GTTSCTSX r1:GDSDSSXD r2:TDSCGGTD r3:XXGSCCXC r4:DCDDXSDS r5:CGGXGDCX r6:STCDSTTD
#117 Lv08 T06 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=919p(384c)+9o 507ms
  r0:GCXXTTCT r1:GTTSSCSD r2:TDSCCTTD r3:XDSDGGXC r4:DXGSXSDS r5:CCDDXDCX r6:STCDSTTD
#118 Lv08 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=860p(384c)+9o 495ms
  r0:GCGTXSDT r1:GTXCCTCD r2:TDTXCTSD r3:XDSDGGXC r4:DXGSXSDS r5:CCDDXDCX r6:STCDSTTD
#119 Lv08 T08 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=878p(384c)+9o 786ms
  r0:GCGCTXDT r1:GTXTSSTD r2:TDTCGTSD r3:XDSDGGXC r4:DXGSXSDS r5:CCDDXDCX r6:STCDSTTD
#120 Lv08 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=841p(384c)+9o 505ms
  r0:CCXCTXDT r1:GDGTSSTD r2:GDXCGTSD r3:TSTDGGXC r4:XCSSXSDS r5:XTGDXDCX r6:STDDSTTD
#121 Lv08 T10 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=796p(384c)+9o 488ms
  r0:GSSCTXDT r1:GDGDSSTD r2:DDXCGTSD r3:TSTXGGXC r4:XCSTXSDS r5:XTGCXDCX r6:STDSSTTD
#122 Lv08 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=807p(384c)+9o 480ms
  r0:GSSCDXTG r1:GDGDGSTG r2:DDXCCTSX r3:TSTGTGXC r4:XCSTSSDS r5:XTGCGDCX r6:STDSSTTD
#123 Lv08 T12 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=845p(384c)+9o 490ms
  r0:GSXSCXCG r1:GDSCDSDG r2:DDGDGSSX r3:TSXCCGXC r4:XCSGSSDS r5:XTGCGDCX r6:STDSSTTD
#124 Lv08 T13 [combat] reply={"m":6} -> move 6 | tok=888p(384c)+5o 412ms
  r0:GSXGSXCG r1:GDGSCSDG r2:DDXSCSSX r3:TSSCDGXC r4:XCGDGSDS r5:XTXCCDCX r6:STDCSTTD
#125 Lv08 T14 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=940p(384c)+9o 519ms
  r0:GCCSSXCG r1:GSTXSSDG r2:DDGCCSSX r3:TDXGSGXC r4:XCGDGSDS r5:XTXCCDCX r6:STDCSTTD
#126 Lv08 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=821p(384c)+9o 915ms
  r0:GCCSXGDG r1:GSTXSXCG r2:DDGCTSDX r3:TDXGCGXC r4:XCGDGSDS r5:XTXCCDCX r6:STDCSTTD
#127 Lv08 T16 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=834p(384c)+9o 470ms
  r0:GCDDXGDG r1:GTCGSGCG r2:DDGCTSDX r3:TDXGCGXC r4:XCGDGSDS r5:XTXCCDCX r6:STDCSTTD
#128 Lv08 T17 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=879p(384c)+9o 479ms
  r0:DSDGXXSG r1:GCGGTSCG r2:GTCTXTTX r3:TDGGSTDC r4:XCXCTSCS r5:XTXDCSDX r6:STDCSTXT
#129 Lv08 T18 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=870p(384c)+9o 495ms
  r0:DSDXGDDG r1:GCGTXXSG r2:GTCDXSCX r3:TDGSSTDC r4:XCXCTSCS r5:XTXDCSDX r6:STDCSTXT
#130 Lv08 T19 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=881p(384c)+9o 397ms
  r0:DSDSGCDG r1:GCGXGXSG r2:GTCTXCCX r3:TDGDXDDC r4:XCXCTXCS r5:XTXDCTDX r6:STDCSTXT
#131 Lv08 T20 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=812p(384c)+9o 474ms
  r0:DSDSGDTG r1:GCGXCSSG r2:GTCTTSGX r3:TDGDGCDC r4:XCXCGDSS r5:XTXDCGCD r6:STDCSDDT
#132 Lv08 T21 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=837p(384c)+9o 414ms
  r0:DSGXCGSD r1:GCDSGDTG r2:GCGXCSSG r3:TDGDGSGX r4:XCXCGCDC r5:XTXDCDSS r6:STDCSGCT
#133 Lv08 T22 [combat] reply={"m":3} -> move 3 | tok=992p(384c)+5o 396ms
  r0:DSCGSGSD r1:GCXXCGTG r2:GCCSGDSG r3:TDGGCSGX r4:XCDDGSDC r5:XTGDGDSS r6:STDCSGCT
#134 Lv08 T22 [bounty_draft] reply={"p":1} -> pick 1 | tok=681p(384c)+5o 407ms
#135 Lv09 T01 [combat] reply={"m":10} -> move 10 | tok=1027p(384c)+5o 496ms
  r0:CGGXDSTC r1:XCSGSSXS r2:STCGXTXX r3:XCCTCCTG r4:TSDCDGTD r5:CTSSTGGT r6:XCDSXDGD
#136 Lv09 T02 [combat] reply={"m":2} -> move 2 | tok=925p(384c)+5o 384ms
  r0:CXDGTXTC r1:XGGXDSXS r2:SCSGSSXX r3:XTCGXTTG r4:TSDTDGTD r5:CTSSTGGT r6:XCDSXDGD
#137 Lv09 T03 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=909p(384c)+9o 403ms
  r0:CXDXTXTC r1:XGXCDSXS r2:SCSTSSXX r3:XTCXXTTG r4:TSDTDGTD r5:CTSSTGGT r6:XCDSXDGD
#138 Lv09 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=822p(384c)+9o 493ms
  r0:CDTGTXTC r1:XGDCDSDS r2:SCSTSSCX r3:XTCXXTTG r4:TSDTDTXD r5:CTSSTGXT r6:XCDSXDTD
#139 Lv09 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=836p(384c)+9o 421ms
  r0:CGSXGDTC r1:XDTSTXDS r2:SGDGDSCX r3:XTTXXTTG r4:TSDTDTXD r5:CTSSTGXT r6:XCDSXDTD
#140 Lv09 T06 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=879p(384c)+9o 467ms
  r0:CXDXGDTC r1:CGSSTXDS r2:XDXGDSCX r3:SGTXXTTG r4:XSSTDTXD r5:CTTSTGXT r6:XCSSXDTD
#141 Lv09 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=917p(384c)+9o 398ms
  r0:CTGTTDTC r1:CTTSGXDS r2:XXDXTSCX r3:SGSSDTTG r4:XDXGXTXD r5:CGTXDGXT r6:XCSSXDTD
#142 Lv09 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=870p(384c)+9o 436ms
  r0:CSXSTDTC r1:CTGSGXDS r2:XXDXTSCX r3:SGSSDTTG r4:XDXGXTXD r5:CGTXDGXT r6:XCSSXDTD
#143 Lv09 T09 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=904p(384c)+9o 610ms
  r0:SDXSDGCX r1:CSXSDDTS r2:CTGDTXDX r3:SGSSDSCG r4:XDXGGTXD r5:CGTDTGXT r6:XCSSDDTD
#144 Lv09 T10 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=861p(384c)+9o 460ms
  r0:SDXSCGCX r1:CSXSXDTS r2:CTGTCXDX r3:SGSSGSCG r4:XDXGGTXD r5:CGTDTGXT r6:XCSSDDTD
#145 Lv09 T11 [combat] reply={"m":5} -> move 5 | tok=1035p(384c)+5o 487ms
  r0:SDXDGTCX r1:CSXDGGDS r2:CTGGCGCX r3:SGTTXDTG r4:XDXXGSTD r5:CGTGGTDT r6:XCSSTGTD
#146 Lv09 T12 [combat] reply={"m":13} -> move 13 | tok=991p(384c)+5o 403ms
  r0:SDGTDTCX r1:CSXDTGDS r2:CTXDDCCX r3:SGTTXDTG r4:XDXXGSTD r5:CGTGGTDT r6:XCSSTGTD
#147 Lv09 T13 [combat] reply={"m":4} -> move 4 | tok=963p(384c)+5o 501ms
  r0:SDGTDSGS r1:CSXDTTDX r2:CTXDDGCS r3:SGTTXCCX r4:XDXXGDDG r5:CGTGGSCD r6:XCSSTGDD
#148 Lv09 T14 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=957p(384c)+9o 392ms
  r0:SDDTCSGS r1:CSCTDTDX r2:CTGDTGCS r3:SGTDDCCX r4:XDCGGDDG r5:CGCGGSCD r6:XCSSTGDD
#149 Lv09 T15 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=961p(384c)+9o 446ms
  r0:SSXCCGCS r1:CDXSGXGX r2:CSCXDSDS r3:STDTSTCX r4:XGDCDGDG r5:CDCDTDCD r6:XSTSTGDD
#150 Lv09 T16 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=915p(384c)+9o 442ms
  r0:SSCXSCGG r1:CDDSGGCS r2:CSTCDXGX r3:STDTSSDS r4:XGDCDTCX r5:CDCDTGDG r6:XSTSTGCD
#151 Lv09 T17 [combat] reply={"m":1} -> move 1 | tok=910p(384c)+5o 473ms
  r0:SSCTXTGC r1:CDDXCCXS r2:CSTCGGCX r3:STDTDXGD r4:XGDCDTCX r5:CDCDTGDG r6:XSTSTGCD
#152 Lv09 T18 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=1038p(384c)+9o 433ms
  r0:SSCGDGSC r1:CDDTGTGS r2:CSTXGGCX r3:STDTDXGD r4:XGDCDTCX r5:CDCDTGDG r6:XSTSTGCD
#153 Lv09 T19 [combat] reply={"m":7} -> move 7 | tok=1060p(384c)+5o 474ms
  r0:SCSTDGSC r1:CSCGGTGS r2:CDSTGGCX r3:SSXXDXGD r4:XGCTDTCX r5:CDXDTGDG r6:XSTSTGCD
#154 Lv09 T20 [combat] reply={"m":11} -> move 11 | tok=992p(384c)+5o 517ms
  r0:SCSSTTSC r1:CSCTDCTS r2:CDSTGDCX r3:SSXXDXGD r4:XGCTDTCX r5:CDXDTGDG r6:XSTSTGCD
#155 Lv09 T21 [combat] reply={"m":5} -> move 5 | tok=817p(384c)+5o 481ms
  r0:GSGXSTSC r1:SXGSTCTS r2:SSCTDDCX r3:CDTSGDGD r4:XGSDDTCX r5:CDXDTGDG r6:XSTSTGCD
#156 Lv09 T22 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=943p(384c)+9o 518ms
  r0:GSTGDGSC r1:SXGCXTTS r2:SSGXXGCX r3:CDCSTGGD r4:XGTTCTCX r5:CDXDTCGG r6:XSTSGGCD
#157 Lv09 T23 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=934p(384c)+9o 493ms
  r0:GSTTCGSC r1:SXTGSTTS r2:SSGCTGCX r3:CDGXDGGD r4:XGCSXCCX r5:CDXDXCGG r6:XSTSGGCD
#158 Lv09 T24 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=931p(384c)+9o 396ms
  r0:GSXXCGGC r1:SXTGDXSS r2:SSGCCGCX r3:CDGDTGGD r4:XGCSDSCX r5:CDXDTCGG r6:XSTSGGCD
#159 Lv09 T24 [bounty_draft] reply={"p":2} -> pick 2 | tok=683p(384c)+5o 376ms
#160 Lv10 T01 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=861p(384c)+9o 449ms
  r0:CSTCCDDX r1:CDGSGDTX r2:GCSXXSDG r3:XXDCXTDD r4:TCTTGGST r5:DDXSGGSX r6:SSDXDCDD
#161 Lv10 T02 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=845p(384c)+9o 469ms
  r0:CSTCCDTX r1:CDGSGTGX r2:GCSXXSSG r3:XXDCXTDD r4:TCTTGGTT r5:DDXSGGDX r6:SSDXDCDD
#162 Lv10 T03 [combat] reply={"m":0} -> move 0 | tok=872p(384c)+5o 459ms
  r0:CSTCDCSD r1:CDGSDXSX r2:GCSGGDTX r3:XXDCDTXG r4:TCTTCSSD r5:DDXSGGTX r6:SSDXDCSD
#163 Lv10 T04 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=837p(384c)+9o 437ms
  r0:CSGXDCSD r1:CDTCSXSX r2:GCSSDDTX r3:XXDCXTXG r4:TCTTCSSD r5:DDXSGGTX r6:SSDXDCSD
#164 Lv10 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=839p(384c)+9o 493ms
  r0:XSGXDCSS r1:DDTCSXSC r2:SGSSDDTT r3:XXDCXTGD r4:TCTTCSSD r5:DDXSGGTX r6:SSDXDCSD
#165 Lv10 T06 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=858p(384c)+9o 482ms
  r0:XSTGXDSS r1:DDGXDCSC r2:SGTCDDTT r3:XXDCXTGD r4:TCTTCSSD r5:DDXSGGTX r6:SSDXDCSD
#166 Lv10 T07 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=908p(384c)+9o 496ms
  r0:XSTCXSDD r1:DDGXXDSC r2:SGTSDCTT r3:XXDTXTGD r4:TCTCTSSD r5:DDSSGGTX r6:SSDGDCSD
#167 Lv10 T08 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=906p(384c)+9o 402ms
  r0:XSTDSCGS r1:DDGCGSSC r2:SGTXXDTT r3:XXDSSCGD r4:TCTTDTSD r5:DDSCTSTX r6:SSDSDCSD
#168 Lv10 T09 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=985p(384c)+9o 385ms
  r0:XSSCTCGS r1:DDTDSCSC r2:SGGCGSTT r3:XXTXXDGD r4:TCDSSCSD r5:DDSCDSTX r6:SSDSDCSD
#169 Lv10 T10 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=911p(384c)+9o 403ms
  r0:XSSTSDDS r1:DDTCTTGC r2:SGGDSDST r3:XXTCGSTD r4:TCDXXDGD r5:DDSCDCTX r6:SSDSDCSD
#170 Lv10 T11 [combat] reply={"m":4} -> move 4 | tok=840p(384c)+5o 493ms
  r0:XSSTSDTS r1:DDSCGCDC r2:SGGDSCGT r3:XXTCGSTD r4:TCDXXDGD r5:DDSCDCTX r6:SSDSDCSD
#171 Lv10 T12 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=805p(384c)+9o 514ms
  r0:GCTTSDTS r1:TDDTGCDC r2:XSSCSCGT r3:DDXDGSTD r4:SGGCXDGD r5:XXTXDCTX r6:TCDCDCSD
#172 Lv10 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=750p(384c)+9o 472ms
  r0:CSXTSDTC r1:GCTTGCDC r2:TDDCSCGG r3:XSSDGSTS r4:DDXCXDGC r5:SGGTDCTT r6:TCDCDCSX
#173 Lv10 T14 [combat] reply={"m":2} -> move 2 | tok=821p(384c)+5o 416ms
  r0:CDXTDDTC r1:GSSGCCDC r2:TCXTDCGG r3:XSSCSSTS r4:DDXCGXGC r5:SGGTSCTT r6:TCDCGCSX
#174 Lv10 T15 [combat] reply={"m":2} -> move 2 | tok=817p(384c)+5o 497ms
  r0:CDXCCXCC r1:GSSTDSTC r2:TCXGCCGG r3:XSCTDGTS r4:DDXCGXGC r5:SGGTSCTT r6:TCDCGXSX
#175 Lv10 T16 [combat] reply={"m":1} -> move 1 | tok=837p(384c)+5o 377ms
  r0:CDXCCDDT r1:GSSTDXXC r2:TCXGCSCT r3:XSCTDCXS r4:DDXCGXCC r5:SGGTSCGT r6:TCDCGXSX
#176 Lv10 T17 [combat] reply={"m":1} -> move 1 | tok=831p(384c)+5o 416ms
  r0:CDXCSXXT r1:GSSTCTDC r2:TCXGDSXT r3:XSCTDCSS r4:DDXCGDCC r5:SGGTSCGT r6:TCDCGXSX
#177 Lv10 T18 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=771p(384c)+9o 474ms
  r0:CDXCSXCX r1:GSSTCGSD r2:TCXGDXXT r3:XSCTDTDC r4:DDXCGDXT r5:SGGTSCGT r6:TCDCGXSX
#178 Lv10 T19 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=806p(384c)+9o 508ms
  r0:CDXCSDXS r1:GSSTCXCX r2:TCXGDGSD r3:XSCTDTDG r4:DDXCGDXD r5:SGGTSCGC r6:TCDCGXSX
#179 Lv10 T20 [combat] reply={"m":1} -> move 1 | tok=837p(384c)+5o 402ms
  r0:CDXCSCXC r1:GSSTCDCC r2:TCXGDGSX r3:XSCTDTGS r4:DDXCGDXS r5:SGGTSCGC r6:TCDCGXSX
#180 Lv10 T21 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=788p(384c)+9o 503ms
  r0:CDXCXCGC r1:GSSTSDXC r2:TCXGDGSX r3:XSCTDTGS r4:DDXCGDXS r5:SGGTSCGC r6:TCDCGXSX
#181 Lv10 T22 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=770p(384c)+9o 392ms
  r0:CTTGXCGC r1:GDXCTDXC r2:TCDGDGSX r3:XSCTDTGS r4:DDXCGDXS r5:SGGTSCGC r6:TCDCGXSX
#182 Lv10 T23 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=797p(384c)+9o 491ms
  r0:CTTGXCGS r1:GDXCTDXX r2:TCDGDGXX r3:XSCTDTGC r4:DDXCGDXT r5:SGGTSCGX r6:TCDCGXSX
#183 Lv10 T24 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=826p(384c)+9o 500ms
  r0:CTTGXCCG r1:GDXCTDDG r2:TCDGDGGS r3:XSCTDTCS r4:DDXCGDTX r5:SGGTSCDX r6:TCDCGXSC
#184 Lv10 T25 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=740p(384c)+9o 389ms
  r0:CTTGGTCX r1:GDXCXTDC r2:TCDGSGSG r3:XSCTXTCS r4:DDXCGDTX r5:SGGTSCDX r6:TCDCGXSC
#185 Lv10 T26 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=900p(384c)+9o 521ms
  r0:XSTSDGGC r1:CSSGSGDT r2:TTDGSTDT r3:SXCTXGTX r4:CTDSGTCX r5:DCTSDCCT r6:CTTDDXXD
#186 Lv10 T27 [combat] reply={"m":0} -> move 0 | tok=894p(384c)+5o 486ms
  r0:XSDGCGGC r1:CSTTDGDT r2:TTDXSTDT r3:SXCTXGTX r4:CTDSGTCX r5:DCTSDCCT r6:CTTDDXXD
#187 Lv10 T27 [power_draft] reply={"p":0} -> pick 0 | tok=723p(384c)+5o 395ms
#188 Lv11 T01 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=1199p(384c)+9o 409ms
  r0:XTCGTSCG r1:TXXDSCSD r2:SSCSDSDX r3:SCTTSGTS r4:TSTGXSSC r5:SSXCXCGG r6:TCSXCCGS
#189 Lv11 T02 [combat] reply={"t":0,"m":16} -> tmove 0 16 | tok=1156p(384c)+9o 391ms
  r0:TGXCTSCG r1:XDXGSCSD r2:TTCDDSDX r3:SCXSSGTS r4:CXCGXSSC r5:SXXCXCGG r6:TCSXCCGS
#190 Lv11 T03 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=972p(384c)+9o 489ms
  r0:TDGSSXXC r1:XGXTTXXG r2:TDXTXSCD r3:STCCDDSX r4:CCXGTSDS r5:SXCDDCTC r6:TCSGXCGS
#191 Lv11 T04 [combat] reply={"m":1} -> move 1 | tok=931p(384c)+5o 501ms
  r0:XCDSCCSC r1:TDXTGDSC r2:XGXSXDDG r3:TDTCCGXD r4:STGGCSCX r5:SXCDDCTC r6:TCSGXCGS
#192 Lv11 T05 [combat] reply={"m":1} -> move 1 | tok=924p(384c)+5o 413ms
  r0:STXSCDXG r1:XCDTGCSC r2:TDXSXDSC r3:XGXCCGXG r4:SDGGCSCX r5:SXCDDCTC r6:TCSGXCGS
#193 Lv11 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=857p(384c)+9o 478ms
  r0:CGGDDTDT r1:XTGCCDXG r2:TCXDGSSC r3:XDSSGXTC r4:SDGTCCXG r5:SXCSGDGC r6:TCSXCCTS
#194 Lv11 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=886p(384c)+9o 509ms
  r0:CGGCTCTT r1:XTGCCTXG r2:TCXDGSSC r3:XDSSGXTC r4:SDGTCCXG r5:SXCSGDGC r6:TCSXCCTS
#195 Lv11 T08 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=870p(384c)+9o 499ms
  r0:CDCXCCTT r1:XTGCTSXG r2:TCXDGSSC r3:XDSSGXTC r4:SDGTCCXG r5:SXCSGDGC r6:TCSXCCTS
#196 Lv11 T09 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=855p(384c)+9o 478ms
  r0:CDSDSCTT r1:XTGXTSXG r2:TCXDGSSC r3:XDSSGXTC r4:SDGTCCXG r5:SXCSGDGC r6:TCSXCCTS
#197 Lv11 T10 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=876p(384c)+9o 413ms
  r0:CDCXXCGT r1:XTSDTCTG r2:TCGXCSXC r3:XDXDGXTC r4:SDGTTCXG r5:SXCSCDGC r6:TCSXCCTS
#198 Lv11 T11 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=815p(384c)+9o 587ms
  r0:CDDSXDCT r1:XDTSGSCT r2:TTSXTDGG r3:XDGDGCDC r4:SDGDTSST r5:SXCSXDGG r6:TCSXTCTS
#199 Lv11 T12 [combat] reply={"m":0} -> move 0 | tok=879p(384c)+5o 479ms
  r0:CCDTXDCT r1:XGTXGSCT r2:TGXGTDGG r3:XDGDGCDC r4:STGDTSST r5:SXCSXDGG r6:TCSXTCTS
#200 Lv11 T12 [bounty_draft] reply={"p":2} -> pick 2 | tok=722p(384c)+5o 419ms
#201 Lv12 T01 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=1024p(384c)+9o 507ms
  r0:XDCSGSGC r1:SCXXGXGC r2:XXDXSCSD r3:SGDTGGTC r4:GTCTDSGD r5:XDTDCDGG r6:DTGSSCTG
#202 Lv12 T02 [combat] reply={"m":1} -> move 1 | tok=964p(384c)+5o 384ms
  r0:CSGXGSGC r1:XDCSGXGC r2:SCDXSCSD r3:SGDTGGTC r4:GTCTDSGD r5:XDTDCDGG r6:DTGSSCTG
#203 Lv12 T03 [combat] reply={"m":2} -> move 2 | tok=1014p(384c)+5o 391ms
  r0:CSGDGCGC r1:XDCXCSGC r2:SCDSSCSD r3:SGDTSGTC r4:GTCTDSGD r5:XDTDCDGG r6:DTGSSCTG
#204 Lv12 T04 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=972p(384c)+9o 415ms
  r0:CSGTXSTC r1:XDCDGCGC r2:SCDXCCSD r3:SGDTSGDC r4:GTCTDSGD r5:XDTDCDGG r6:DTGSSCTG
#205 Lv12 T05 [combat] reply={"m":8} -> move 8 | tok=918p(384c)+5o 488ms
  r0:CSGTXSSG r1:XDCDGXGD r2:SCDXCCDD r3:SGDTSSTC r4:GTCTDSGC r5:XDTDCDSG r6:DTGSSCTG
#206 Lv12 T06 [combat] reply={"m":3} -> move 3 | tok=932p(384c)+5o 606ms
  r0:CSCTXGCD r1:XCDDGTSG r2:SCGXCSGD r3:SGGTSSTC r4:GTCTDXGC r5:XDTDCCDG r6:DTGSSCTG
#207 Lv12 T07 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=951p(384c)+9o 497ms
  r0:DXGTXGCD r1:CSCDGSTG r2:XCDXCTGD r3:SCGTSCTC r4:STCTDXGC r5:XDTDCCDG r6:DTGSSCTG
#208 Lv12 T08 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=860p(384c)+9o 492ms
  r0:DSGTXTCG r1:CSSDGCTS r2:XGDXCXGX r3:SXGTSCTD r4:STCTDGXG r5:XDTDCSDD r6:DTGSSTTC
#209 Lv12 T09 [combat] reply={"m":3,"t":0} -> tmove 0 3 | tok=936p(384c)+9o 493ms
  r0:DSGDSDDC r1:CSSTXTCC r2:XGDDGGCS r3:SXGXCCGX r4:STCTSXTD r5:XDTTGCXG r6:DTGDCTTC
#210 Lv12 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=876p(384c)+9o 401ms
  r0:DSGDDXTC r1:CSSTGXTC r2:XGDDXDDS r3:SXGXSTCX r4:STCTSXTD r5:XDTTGCXG r6:DTGDCTTC
#211 Lv12 T11 [combat] reply={"m":5} -> move 5 | tok=937p(384c)+5o 484ms
  r0:DSSCTSXC r1:CSGDTCTC r2:XGSTGSTS r3:SXGXSTCX r4:STCTSXTD r5:XDTTGCXG r6:DTGDCTTC
#212 Lv12 T12 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=946p(384c)+9o 420ms
  r0:DSSCTSDC r1:CSGDTCXC r2:XGSTGSTS r3:SXGXSCCX r4:STCTSXXD r5:XDTTGCXG r6:DTGDCTTC
#213 Lv12 T13 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=935p(384c)+9o 494ms
  r0:DXTCTSSG r1:CTSDTSDC r2:XGGTGCXC r3:SXSXSSTS r4:STCTSCCD r5:XDTTGCXG r6:DTGDCTTC
#214 Lv12 T13 [bounty_draft] reply={"p":2} -> pick 2 | tok=721p(384c)+5o 501ms
#215 Lv13 T01 [combat] reply={"m":18} -> move 18 | tok=1167p(384c)+5o 467ms
  r0:TTSTXSST r1:TCTDTCCG r2:GTXGSXGG r3:GSXXCDCS r4:SXTCGCXG r5:TTSSDCCG r6:DGXXGTCD
#216 Lv13 T02 [combat] reply={"m":2} -> move 2 | tok=1052p(384c)+5o 490ms
  r0:TTSTXSXT r1:TCTDTCGG r2:GTXGSXDG r3:GSXXCDTS r4:SXTCGXSG r5:TTSSDCCG r6:DGXXGTGD
#217 Lv13 T03 [combat] reply={"t":2,"m":4} -> tmove 2 4 | tok=944p(384c)+9o 408ms
  r0:TSSTXSXT r1:TCSDTCGG r2:GTXGSXDG r3:GSXXCDTS r4:SXTCGXSG r5:TTSSDCCG r6:DGXXGTGD
#218 Lv13 T04 [combat] reply={"t":2,"m":5} -> tmove 2 5 | tok=955p(384c)+9o 409ms
  r0:TSGTXSXT r1:TCTDTCGG r2:GTCGSXDG r3:GSGXCDTS r4:STCCGXSG r5:TTDSDCCG r6:DGXXGTGD
#219 Lv13 T05 [combat] reply={"t":2,"m":3} -> tmove 2 3 | tok=907p(384c)+9o 494ms
  r0:TTCCTSXT r1:TSDTXCGG r2:GCGSDXDG r3:GSCXSDTS r4:STGXGXSG r5:TTDSDCCG r6:DGXXGTGD
#220 Lv13 T06 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=910p(384c)+9o 475ms
  r0:TTCDTGST r1:TSDDTSXG r2:GCGGXCGG r3:GSCTSXTS r4:STGTGXSG r5:TTDSDCCG r6:DGXSGTGD
#221 Lv13 T07 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=911p(384c)+9o 424ms
  r0:TTCDTSCC r1:TSDDTCSS r2:GCGGCDXT r3:GSCTSTGS r4:STGTGGTT r5:TTDSDCCG r6:DGXSGTGD
#222 Lv13 T08 [combat] reply={"t":2,"m":8} -> tmove 2 8 | tok=979p(384c)+9o 492ms
  r0:TTCDGDDG r1:TSDDTSGX r2:GCGGTGSC r3:GSCTCCST r4:STGTSDXS r5:TTDSDCCG r6:DGXSGTGD
#223 Lv13 T09 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=986p(384c)+9o 500ms
  r0:TTSSGSXG r1:TSGTDCGX r2:GCCGSSXC r3:GSCCXCST r4:STGTSGTX r5:TTDSDCCG r6:DGXSGTGD
#224 Lv13 T10 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=963p(384c)+9o 502ms
  r0:TSGCGSXG r1:TTGTDCTG r2:GCCGSSDC r3:GSCCXCST r4:STGTSGTX r5:TTDSDCCG r6:DGXSGTGD
#225 Lv13 T11 [combat] reply={"t":2,"m":3} -> tmove 2 3 | tok=921p(384c)+9o 464ms
  r0:TXGDGSXG r1:TSGCDCTG r2:GTCTSSDC r3:GSSCXCST r4:STDTSGTX r5:TTDSDCCG r6:DGXSGTGD
#226 Lv13 T12 [combat] reply={"t":2,"m":4} -> tmove 2 4 | tok=972p(384c)+9o 416ms
  r0:TXGSGXGG r1:TSGSGSXG r2:GTCCDCTC r3:GSSDXCDT r4:STDCTGTX r5:TTDTDCCG r6:DGXCGTGD
#227 Lv13 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=912p(384c)+9o 508ms
  r0:XSXSGXGG r1:TTGSGSXG r2:TXGCDCTC r3:GCCDXCDT r4:GXDCTGTX r5:TSDTDCCG r6:DGXCGTGD
#228 Lv13 T14 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=921p(384c)+9o 489ms
  r0:GDCDXDSS r1:XSSXGSXG r2:TXGGDCTC r3:GCXSXCDT r4:GXGSTGTX r5:TSGTDCCG r6:DGXCGTGD
#229 Lv13 T15 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=901p(384c)+9o 490ms
  r0:GGCDXDDS r1:XCSXGSGG r2:TXGGDCXC r3:GDCSXCSD r4:GSGSTGXX r5:TSGTDCCG r6:DGXCGTGD
#230 Lv13 T16 [combat] reply={"m":5} -> move 5 | tok=922p(384c)+5o 512ms
  r0:GGCGDSDT r1:XCSXGTGG r2:TXGGDCXC r3:GDCSXCSD r4:GSGSTGXX r5:TSGTDCCG r6:DGXCGTGD
#231 Lv13 T17 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=1034p(384c)+9o 512ms
  r0:GGCSCGDT r1:XCSGDSGG r2:TXGXGSXC r3:GDCGDTSD r4:GSGSXSXX r5:TSGSDGCG r6:DGXCGTGD
#232 Lv13 T18 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=1045p(384c)+9o 463ms
  r0:GGCSCCDT r1:XCSGDCGG r2:TXGXGXXC r3:GDCGDSTD r4:GSGSXGXX r5:TSGSDGCG r6:DGXCGTGD
#233 Lv13 T19 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=1116p(384c)+9o 426ms
  r0:GXGGCCDT r1:XSXGDCGG r2:TGDSGXXC r3:GCGGDSTD r4:GDSCXGXX r5:TSCSDGCG r6:DGXCGTGD
#234 Lv13 T20 [combat] reply={"m":7} -> move 7 | tok=989p(384c)+5o 518ms
  r0:GDSTCCDT r1:GXGGDCGG r2:XSXGGXXC r3:TCDSDSTD r4:GDSCXGXX r5:TSCSDGCG r6:DGXCGTGD
#235 Lv13 T21 [combat] reply={"m":13} -> move 13 | tok=1108p(384c)+5o 501ms
  r0:XSGSCXGG r1:GDSDDCDT r2:GSGDGCGG r3:TCDTDXXC r4:GDSGGSTD r5:TSSGDGCG r6:DGXSGTGD
#236 Lv13 T22 [combat] reply={"m":7} -> move 7 | tok=904p(384c)+5o 447ms
  r0:XCSDDGSG r1:GGDGTXGT r2:GSTDCCDG r3:TDGTDCGC r4:GCGDGXXD r5:TDSTGSTG r6:DGXGDTCD
#237 Lv13 T23 [combat] reply={"m":0} -> move 0 | tok=886p(384c)+5o 541ms
  r0:XCSDCGSG r1:GGDGSXGT r2:GSTDXCDG r3:TDGTSDGC r4:GCGDTXXD r5:TDSTCSTG r6:DGXDDTCD
#238 Lv13 T24 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=814p(384c)+9o 441ms
  r0:TSXDCGCD r1:XCSXSXST r2:GSTDXCDG r3:TDGTSDGC r4:GCGDTXXD r5:TDSTCSTG r6:DGXDDTCD
#239 Lv13 T25 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=873p(384c)+9o 516ms
  r0:TSXSDDCD r1:XCSDGCST r2:GSTDSTDG r3:TDGTSDGC r4:GCGDTXXD r5:TDSTCSTG r6:DGXDDTCD
#240 Lv13 T26 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=844p(384c)+9o 513ms
  r0:TGXSDXDC r1:XSCDGCST r2:GGTDSTDG r3:TDGTSDGC r4:GCGDTXXD r5:TDSTCSTG r6:DGXDDTCD
#241 Lv13 T27 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=813p(384c)+9o 568ms
  r0:TGXGCDDC r1:XSCGGXST r2:GGTCSTDG r3:TDGTCDGC r4:GCGDTXXD r5:TDSTCSTG r6:DGXDDTCD
#242 Lv13 T28 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=816p(384c)+9o 497ms
  r0:TGCGCDDC r1:XGXSGXST r2:GSCXSTDG r3:TDTCCDGC r4:GCGGDXXD r5:TDSCCSTG r6:DGXDDTCD
#243 Lv13 T29 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=812p(384c)+9o 497ms
  r0:TGCTTDDC r1:XGTGXXST r2:GSXSGTDG r3:TDTXSDGC r4:GCGGDXXD r5:TDSCCSTG r6:DGXDDTCD
#244 Lv13 T30 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=965p(384c)+9o 394ms
  r0:TXGDGDDC r1:XGSGXXST r2:GGCGGTDG r3:TSXSSDGC r4:CDTXDXXD r5:TDSCCSTG r6:DGXDDTCD
#245 Lv13 T30 [bounty_draft] reply={"p":1} -> pick 1 | tok=720p(384c)+5o 399ms
#246 Lv14 T01 [combat] reply={"m":13} -> move 13 | tok=1064p(384c)+5o 392ms
  r0:DSSGCXSX r1:TGTXTTCS r2:SDXXSXCG r3:GGSSGCSS r4:DSDTCSGS r5:GDTGDDSD r6:DCSGTTXD
#247 Lv14 T02 [combat] reply={"m":9} -> move 9 | tok=1001p(384c)+5o 520ms
  r0:DTSTDSCC r1:TGCTCXST r2:SDSGTTCD r3:GGTXCTCX r4:DSDTGCSS r5:GDTGCSGG r6:DCSGTTXD
#248 Lv14 T03 [combat] reply={"m":0,"t":2} -> tmove 2 0 | tok=1024p(384c)+9o 499ms
  r0:DTXSTDTD r1:TGSCXXCC r2:SDSGDSST r3:GGTGTXCD r4:DSDTCTCX r5:GDTGCCGG r6:DCSXTTXD
#249 Lv14 T04 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=1058p(384c)+9o 371ms
  r0:STTSDTTD r1:DTTXTDCC r2:TGXCDSST r3:SDGGTXCD r4:DSDTCTCX r5:GDTGCCGG r6:DCSXTTXD
#250 Lv14 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=1026p(384c)+9o 524ms
  r0:TGDCDTTD r1:SCTSTDCC r2:DTSXDSST r3:SDXCTXCD r4:DSDTCTCX r5:GDTGCCGG r6:DCSXTTXD
#251 Lv14 T06 [combat] reply={"m":11} -> move 11 | tok=1059p(384c)+5o 487ms
  r0:TGDSXGTD r1:SCTCCGCC r2:DTSSDDST r3:SDXXDSCD r4:DSDCCXCX r5:GDTGCCGG r6:DCSXTTXD
#252 Lv14 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=980p(384c)+9o 481ms
  r0:TGDDGXCD r1:SCTSXGTC r2:DTSCCGCT r3:SDXSDDSD r4:DSDXDSCX r5:GDTGCXGG r6:DCSXTTXD
#253 Lv14 T08 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=1074p(384c)+9o 417ms
  r0:TGDTSCCD r1:SCTGCCTC r2:DTCSXGCT r3:SDXDCGSD r4:DSDXDSCX r5:GDTGCXGG r6:DCSXTTXD
#254 Lv14 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=954p(384c)+9o 1082ms
  r0:TGDTSXDD r1:SCTGSCCT r2:DTCSXGCT r3:SDXDCGSD r4:DSDXDSCX r5:GDTGCXGG r6:DCSXTTXD
#255 Lv14 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=1027p(384c)+9o 494ms
  r0:TGDSXXDD r1:SCTXTCCT r2:DTCTGGCT r3:SDDTCGSD r4:DSDGDSCX r5:GDTGCXGG r6:DCSXTTXD
#256 Lv14 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=983p(384c)+9o 500ms
  r0:TXDCXTDD r1:SGCGGCCT r2:DCDDSGCT r3:STTXGGSD r4:DSDGDSCX r5:GDTGCXGG r6:DCSXTTXD
#257 Lv14 T12 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=879p(384c)+9o 493ms
  r0:TXSGXSXD r1:SCDXTTDT r2:DCDDSGCT r3:STTXGGSD r4:DSDGDSCX r5:GDTGCXGG r6:DCSXTTXD
#258 Lv14 T13 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=964p(384c)+9o 396ms
  r0:TXDDXCXD r1:SCCGGSDT r2:DCXDSGCT r3:STGGSGSD r4:DSTGXSCX r5:GDTXCXGG r6:DCSXTTXD
#259 Lv14 T14 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=865p(384c)+9o 481ms
  r0:TXDDXSXD r1:SCCGDXDT r2:DCXDSGTT r3:STGGXXSD r4:DSTGTSCX r5:GDTXDCGG r6:DCSXTTXD
#260 Lv14 T14 [bounty_draft] reply={"p":1} -> pick 1 | tok=719p(384c)+5o 430ms
#261 Lv15 T01 [combat] reply={"m":8} -> move 8 | tok=975p(384c)+5o 469ms
  r0:GGTDTSGC r1:TDXTSGDS r2:STXCCXDC r3:TTCSTDTX r4:XGSGDGSC r5:SGDTGDXD r6:CDSGSSXC
#262 Lv15 T02 [combat] reply={"m":3} -> move 3 | tok=1092p(384c)+5o 489ms
  r0:GTTSDCGC r1:TDCTSSDS r2:STDDTGDC r3:TTCTSXTX r4:XGSSTDSC r5:SGDGDGXD r6:CDGTGDXC
#263 Lv15 T03 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=1017p(384c)+9o 423ms
  r0:GDCTCSGC r1:DDTXDCDS r2:SGCTTGDC r3:TXCTSXTX r4:XTSSTDSC r5:SDDGDGXD r6:CDGTGDXC
#264 Lv15 T04 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=940p(384c)+9o 392ms
  r0:GDCDCSGC r1:DDXTDCDS r2:SGCTTGDC r3:TXCDSXTX r4:XTSSTDSC r5:SDDGDGXD r6:CDGTGDXC
#265 Lv15 T05 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=943p(384c)+9o 492ms
  r0:TCGDSCGC r1:GDSGSSDS r2:SGXTDGDC r3:TXCTTXTX r4:XTCDSDSC r5:SDSSTGXD r6:CDDTDDXC
#266 Lv15 T06 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=915p(384c)+9o 501ms
  r0:TDXTCTSX r1:TSDSTCXC r2:GCTGSCGS r3:SDGXSSTC r4:TGSDDGTX r5:STCDTSDC r6:CDCGTGTC
#267 Lv15 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=875p(384c)+9o 502ms
  r0:TDXTXTSX r1:TSDTGCXC r2:GCTGSCGS r3:SDGXCSTC r4:TGSDDGTX r5:STCDTSDC r6:CDCGTGTC
#268 Lv15 T08 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=879p(384c)+9o 469ms
  r0:TDXGXTSD r1:TSDTGCXS r2:GCGTSCGX r3:SDGXCSTX r4:TGSDDGTC r5:STCDTSDS r6:CDCGTGTX
#269 Lv15 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=873p(384c)+9o 413ms
  r0:TDGSSTSX r1:TSXGXCSX r2:GCTTGCGG r3:SDDTSSTD r4:TSXXCGTC r5:STCDTSDS r6:CDCGTGTX
#270 Lv15 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=871p(384c)+9o 407ms
  r0:TDXDXSTX r1:TSGXDCSX r2:GCTCTCGG r3:SDDTSSTD r4:TSXXCGTC r5:STCDTSDS r6:CDCGTGTX
#271 Lv15 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=946p(384c)+9o 481ms
  r0:TDXCXSTX r1:TSGDDCGX r2:GCTCTCSG r3:SDDTSSTD r4:TSXXCGSC r5:STCDTSGS r6:CDCGTGDX
#272 Lv15 T12 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=987p(384c)+9o 534ms
  r0:TSTGDSTX r1:TDCTXCGX r2:GSXCDCSG r3:SCGCSSTD r4:TSXXCGSC r5:STCDTSGS r6:CDCGTGDX
#273 Lv15 T13 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=910p(384c)+9o 477ms
  r0:TSTGXTDX r1:TDTSDSTX r2:GSXDXCGG r3:SCGGDCTD r4:TSXXCGSC r5:STCDTSGS r6:CDCGTGDX
#274 Lv15 T14 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=975p(384c)+9o 479ms
  r0:TSTGGTGD r1:TDTSXTDX r2:GSXXGSTX r3:SCGGXCGG r4:TSXXCCTD r5:STCDTGGC r6:CDCGTGDX
#275 Lv15 T15 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=955p(384c)+9o 402ms
  r0:TSSTGTGD r1:TDCXSTDX r2:GSXXTSTX r3:SCTGGCGG r4:TSTSCCTD r5:STCDTGGC r6:CDCGTGDX
#276 Lv15 T16 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=925p(384c)+9o 528ms
  r0:TSSTGGXT r1:TDCXSXGD r2:GSXXTXDX r3:SCTGCCSX r4:TSTSCCTD r5:STCDTGGC r6:CDCGTGDX
#277 Lv15 T17 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=912p(384c)+9o 469ms
  r0:TSTXDGXT r1:TDGTGXGD r2:GCSXSTDX r3:SCSGCCSX r4:TSDSCCTD r5:STCDTGGC r6:CDCGTGDX
#278 Lv15 T18 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=905p(384c)+9o 491ms
  r0:GDDCDGXT r1:TSTTGXGD r2:TDGXSTDX r3:GCSGCCSX r4:TCDSCCTD r5:STCDTGGC r6:CDCGTGDX
#279 Lv15 T19 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=935p(384c)+9o 404ms
  r0:GDTCTXDT r1:TSCTDXXD r2:TXSXSTDX r3:GCSGCCSX r4:TDTSCCTD r5:STGDTGGC r6:CDSGTGDX
#280 Lv15 T20 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=896p(384c)+9o 483ms
  r0:GDXCTXDT r1:TCSTDXXD r2:TXGXSTDX r3:GCTGCCSX r4:TDTSCCTD r5:STGDTGGC r6:CDSGTGDX
#281 Lv15 T21 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=847p(384c)+9o 506ms
  r0:GDXCTXGX r1:TCSTDXGX r2:TXGXSTSD r3:GCTGCCGS r4:TDTSCCSD r5:STGDTGGC r6:CDSGTGDX
#282 Lv15 T22 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=813p(384c)+9o 495ms
  r0:DDXCTXTC r1:GCSTDXGX r2:XXGXSTDD r3:GCTGCCSS r4:GDTSCCSD r5:STGDTGGC r6:CDSGTGDX
```

</details>
