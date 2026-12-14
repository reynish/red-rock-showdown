# Game 08 · BULWARK (Tank) — CLEARED LV 15

- **Agent:** `BULWARK` (Tank persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **CLEARED LV 15** (`victory`, Level `15/15`, Stage `3`)
- **Final Hero:** LV `15` | HP `165/420` | SHD `0` | ATK `28` | Mult `1.45x`
- **Final Powers (3/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] TAKE COVER` (T2 cactus, 10g) · `[2] QUICK DRAW` (T2 star, 10g)
- **Bounties Picked (12):** `saloon_tonic`, `saloon_tonic`, `iron_sights`, `bandolier_charge`, `saloon_tonic`, `saloon_tonic`, `bandolier_charge`, `saloon_tonic`, `saloon_tonic`, `saloon_tonic`, `bandolier_charge`, `saloon_tonic`
- **Combat Telemetry:** `364` swaps | `111` extra turns | `5053` dmg dealt | `2394` dmg taken
- **LLM Usage & Timing:** `378` decisions (`0` fallbacks) | Prompt `345,971` tok (Cached `145,920` tok, `42.2%`) | Completion `2,622` tok | Total `348,593` tok | `175.60s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 5` — (4,3-5,3) 3X ~18dmg+3S | Dealt 18 dmg; Took 10 dmg |
| 2 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 0` — (0,2-1,2) 3X ~18dmg | Dealt 18 dmg; Took 10 dmg |
| 3 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 32/68hp | `move 3` — (3,5-4,5) 3D+3C | Took 22 dmg |
| 4 | 1 | `combat` | 138/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 32/68hp | `move 3` — (2,4-3,4) 4D +TURN | +1 EXTRA TURN |
| 5 | 1 | `combat` | 138/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 32/68hp | `tmove 0 3` — (2,7-3,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; Took 10 dmg |
| 6 | 1 | `combat` | 128/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/68hp | `move 5` — (4,2-4,3) 3S | +1 EXTRA TURN |
| 7 | 1 | `combat` | 128/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/68hp | `move 0` — (0,3-1,3) 3S | (0,3-1,3) 3S |
| 8 | 1 | `combat` | 128/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/68hp | `move 0` — (1,1-1,2) 3T | Took 10 dmg |
| 9 | 1 | `combat` | 118/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/68hp | `move 0` — (0,1-0,2) 3S | (0,1-0,2) 3S |
| 10 | 1 | `combat` | 118/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/68hp | `move 0` — (2,1-2,2) 3T+3C | (2,1-2,2) 3T+3C |
| 11 | 1 | `combat` | 118/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/68hp | `move 1` — (0,1-1,1) 4T +TURN | +1 EXTRA TURN |
| 12 | 1 | `combat` | 118/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/68hp | `tmove 0 0` — (0,6-0,7) 3D | (0,6-0,7) 3D |
| 13 | 1 | `combat` | 118/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/68hp | `move 3` — (3,4-3,5) 4T +TURN | +1 EXTRA TURN |
| 14 | 1 | `combat` | 118/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/68hp | `tmove 0 1` — (1,2-2,2) 3X ~18dmg | Dealt 2 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 15 | 1 | `bounty_draft` | 118/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 2 (HP 118->192) |
| 16 | 2 | `combat` | 192/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 7` — (2,2-3,2) 3X ~18dmg | Dealt 18 dmg |
| 17 | 2 | `combat` | 192/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 69/87hp | `move 4` — (2,3-2,4) 3G +3gold | (2,3-2,4) 3G +3gold |
| 18 | 2 | `combat` | 192/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 69/87hp | `tmove 0 0` — (1,2-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg |
| 19 | 2 | `combat` | 192/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 39/87hp | `move 0` — (2,3-2,4) 3X ~18dmg | Dealt 18 dmg |
| 20 | 2 | `combat` | 192/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 21/87hp | `move 0` — (0,1-1,1) 3T | (0,1-1,1) 3T |
| 21 | 2 | `combat` | 192/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 21/87hp | `tmove 0 0` — (3,1-4,1) 3G +3gold | (3,1-4,1) 3G +3gold |
| 22 | 2 | `combat` | 192/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 21/87hp | `move 3` — (4,3-5,3) 4D +TURN | +1 EXTRA TURN |
| 23 | 2 | `combat` | 192/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 21/87hp | `move 1` — (0,3-1,3) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 21 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 24 | 2 | `bounty_draft` | 192/210hp 18atk · [0]SNAP SHOT(T1 4/6) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 3 (HP 192->240) |
| 25 | 3 | `combat` | 240/240hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 5` — (2,1-3,1) 4G +TURN +4gold | +1 EXTRA TURN |
| 26 | 3 | `combat` | 240/240hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 13` — (5,4-5,5) 3G+3S FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; Took 11 dmg |
| 27 | 3 | `combat` | 229/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 47/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 4` — (3,6-3,7) 3X ~18dmg | Dealt 18 dmg |
| 28 | 3 | `combat` | 229/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 29/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 1` — (0,2-1,2) 4X ~26dmg +TURN | Dealt 26 dmg; +1 EXTRA TURN |
| 29 | 3 | `combat` | 229/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 3/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 2` — (3,2-4,2) 3D+3G +3gold | (3,2-4,2) 3D+3G +3gold |
| 30 | 3 | `combat` | 229/240hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 3/77hp · [1]DUST DRIFTER 77/77hp | `move 3` — (3,2-4,2) 4T +TURN | +1 EXTRA TURN |
| 31 | 3 | `combat` | 229/240hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 3/77hp · [1]DUST DRIFTER 77/77hp | `move 3` — (3,0-4,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 3 dmg; KO'd DUST DRIFTER; Took 11 dmg |
| 32 | 3 | `combat` | 218/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 77/77hp | `move 2` — (4,1-4,2) 3S | (4,1-4,2) 3S |
| 33 | 3 | `combat` | 218/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 77/77hp | `move 4` — (3,5-4,5) 3T | (3,5-4,5) 3T |
| 34 | 3 | `combat` | 218/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (2,3-3,3) 3D | (2,3-3,3) 3D |
| 35 | 3 | `combat` | 218/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 77/77hp | `move 0` — (2,2-3,2) 3T | (2,2-3,2) 3T |
| 36 | 3 | `combat` | 218/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (2,4-2,5) 3D | (2,4-2,5) 3D |
| 37 | 3 | `combat` | 218/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (0,6-0,7) 3S | +1 EXTRA TURN |
| 38 | 3 | `combat` | 218/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (0,7-1,7) 3D | (0,7-1,7) 3D |
| 39 | 3 | `combat` | 218/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 77/77hp | `move 3` — (4,4-5,4) 3X ~18dmg+3S | Dealt 18 dmg; +1 EXTRA TURN |
| 40 | 3 | `combat` | 218/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 59/77hp | `tmove 1 5` — (5,2-6,2) 3X ~18dmg | Dealt 18 dmg |
| 41 | 3 | `combat` | 218/240hp 18atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 41/77hp | `tmove 1 0` — (1,4-1,5) 3G +3gold | (1,4-1,5) 3G +3gold |
| 42 | 3 | `combat` | 218/240hp 18atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 41/77hp | `tmove 1 3` — (2,3-2,4) 4S +TURN | +1 EXTRA TURN |
| 43 | 3 | `combat` | 218/240hp 18atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 41/77hp | `tmove 1 2` — (3,3-4,3) 4X ~26dmg+3G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 41 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 44 | 3 | `bounty_draft` | 218/240hp 18atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 4 (HP 218->240) |
| 45 | 4 | `combat` | 240/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `move 11` — (5,2-6,2) 5D +TURN | +1 EXTRA TURN |
| 46 | 4 | `combat` | 240/240hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `move 10` — (6,3-6,4) 5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 36 dmg; +1 EXTRA TURN |
| 47 | 4 | `combat` | 240/240hp 22atk · [0]SNAP SHOT(T1 2/6) | [0]*CATTLE RUSTLER 62/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 6` — (1,4-2,4) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 36 dmg; +1 EXTRA TURN |
| 48 | 4 | `combat` | 240/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 26/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (1,1-1,2) 3X ~22dmg | Dealt 22 dmg |
| 49 | 4 | `combat` | 240/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 4/98hp · [1]DUST DRIFTER 81/81hp | `move 1` — (0,3-0,4) 3T | (0,3-0,4) 3T |
| 50 | 4 | `combat` | 240/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 4/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 2` — (1,5-2,5) 4D +TURN | +1 EXTRA TURN |
| 51 | 4 | `combat` | 240/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 4/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (4,2-5,2) 3X ~22dmg | Dealt 4 dmg; KO'd CATTLE RUSTLER |
| 52 | 4 | `combat` | 240/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 0` — (2,3-2,4) 3X ~22dmg | Dealt 22 dmg |
| 53 | 4 | `combat` | 240/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 59/81hp | `tmove 1 0` — (0,2-0,3) 3X ~22dmg | Dealt 22 dmg; Took 13 dmg |
| 54 | 4 | `combat` | 227/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 37/81hp | `tmove 1 1` — (3,3-4,3) 4C +TURN | +1 EXTRA TURN |
| 55 | 4 | `combat` | 227/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 37/81hp | `tmove 1 2` — (0,4-1,4) 4S +TURN | +1 EXTRA TURN |
| 56 | 4 | `combat` | 227/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 37/81hp | `tmove 1 5` — (4,2-5,2) 3S | (4,2-5,2) 3S |
| 57 | 4 | `combat` | 227/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 37/81hp | `move 2` — (2,3-3,3) 3S | (2,3-3,3) 3S |
| 58 | 4 | `combat` | 227/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 37/81hp | `tmove 1 4` — (2,4-3,4) 3D | Took 25 dmg |
| 59 | 4 | `combat` | 202/240hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 37/81hp | `tmove 1 4` — (5,2-6,2) 5G +TURN +5gold | +1 EXTRA TURN |
| 60 | 4 | `combat` | 202/240hp 22atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 37/81hp | `tmove 1 3` — (3,5-4,5) 4S +TURN | +1 EXTRA TURN |
| 61 | 4 | `combat` | 202/240hp 22atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 37/81hp | `move 0` — (0,1-1,1) 4S +TURN | +1 EXTRA TURN |
| 62 | 4 | `combat` | 202/240hp 22atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 37/81hp | `tmove 1 14` — (5,5-5,6) 3X ~22dmg | Dealt 37 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 63 | 4 | `bounty_draft` | 202/240hp 22atk · [0]SNAP SHOT(T1 8/6) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 5 (HP 202->240) |
| 64 | 5 | `combat` | 240/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 8` — (4,6-5,6) 4T +TURN | +1 EXTRA TURN |
| 65 | 5 | `combat` | 240/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 8` — [target 1] (4,4-4,5) 4X ~35dmg +TURN | Targeted [1] CATTLE RUSTLER; Dealt 35 dmg; +1 EXTRA TURN |
| 66 | 5 | `combat` | 240/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 68/103hp | `tmove 1 3` — (1,3-1,4) 3X ~24dmg | Dealt 24 dmg |
| 67 | 5 | `combat` | 240/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 44/103hp | `tmove 1 8` — (6,3-6,4) 3S | (6,3-6,4) 3S |
| 68 | 5 | `combat` | 240/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 44/103hp | `tmove 1 3` — (2,6-2,7) 3X ~24dmg | Dealt 24 dmg |
| 69 | 5 | `combat` | 240/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 20/103hp | `tmove 1 0` — (2,6-2,7) 3S | Took 14 dmg |
| 70 | 5 | `combat` | 226/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 20/103hp | `tmove 1 6` — (4,5-4,6) 3T+3C | Took 14 dmg |
| 71 | 5 | `combat` | 212/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 20/103hp | `tmove 1 1` — (1,2-2,2) 4C +TURN | +1 EXTRA TURN |
| 72 | 5 | `combat` | 212/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 20/103hp | `tmove 1 9` — (6,6-6,7) 3D | Dealt 20 dmg; KO'd CATTLE RUSTLER; Took 15 dmg |
| 73 | 5 | `combat` | 197/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 3` — (1,3-1,4) 4D+3S +TURN | +1 EXTRA TURN |
| 74 | 5 | `combat` | 197/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 7` — (4,2-4,3) 3X ~24dmg+3G +3gold | Cast SNAP SHOT; Dealt 70 dmg |
| 75 | 5 | `combat` | 197/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 71/141hp | `move 7` — (5,3-5,4) 3D | (5,3-5,4) 3D |
| 76 | 5 | `combat` | 197/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 71/141hp | `tmove 0 0` — (0,4-1,4) 3T | (0,4-1,4) 3T |
| 77 | 5 | `combat` | 197/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 71/141hp | `tmove 0 0` — (1,1-2,1) 3T | (1,1-2,1) 3T |
| 78 | 5 | `combat` | 197/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 71/141hp | `move 2` — (3,4-4,4) 4C +TURN | +1 EXTRA TURN |
| 79 | 5 | `combat` | 197/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 71/141hp | `move 4` — (4,5-4,6) 4S +TURN | +1 EXTRA TURN |
| 80 | 5 | `combat` | 197/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 71/141hp | `tmove 0 0` — (2,1-3,1) 3S | (2,1-3,1) 3S |
| 81 | 5 | `combat` | 197/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 71/141hp | `move 3` — (4,2-4,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 82 | 5 | `combat` | 197/240hp 24atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 71/141hp | `move 3` — (4,4-4,5) 3X ~24dmg | Dealt 24 dmg |
| 83 | 5 | `combat` | 197/240hp 24atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 47/141hp | `move 2` — (0,4-1,4) 3G+3T FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg |
| 84 | 5 | `combat` | 197/240hp 24atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 1/141hp | `move 0` — (0,2-1,2) 3T | Took 15 dmg |
| 85 | 5 | `combat` | 182/240hp 24atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 1/141hp | `move 8` — (5,4-5,5) 3S | (5,4-5,5) 3S |
| 86 | 5 | `combat` | 182/240hp 24atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 1/141hp | `move 7` — (5,5-6,5) 3C | Took 15 dmg |
| 87 | 5 | `combat` | 167/240hp 24atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 1/141hp | `move 1` — (0,7-1,7) 3S | (0,7-1,7) 3S |
| 88 | 5 | `combat` | 167/240hp 24atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 1/141hp | `move 8` — (3,2-4,2) 3S | (3,2-4,2) 3S |
| 89 | 5 | `combat` | 167/240hp 24atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 1/141hp | `move 6` — (2,4-2,5) 4C +TURN | +1 EXTRA TURN |
| 90 | 5 | `combat` | 167/240hp 24atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 1/141hp | `move 4` — (2,5-2,6) 4G +TURN +4gold | +1 EXTRA TURN |
| 91 | 5 | `combat` | 167/240hp 24atk · [0]SNAP SHOT(T1 5/6) | [0]*SALOON BRAWLER 1/141hp | `move 9` — (3,5-3,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 1 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 92 | 5 | `power_draft` | 167/240hp 24atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 0` — Drafted TAKE COVER (T2 cactus) | Drafted TAKE COVER (T2 cactus); Started Lv 6 (HP 167->215) |
| 93 | 6 | `combat` | 215/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 9` — (4,1-4,2) 4X ~35dmg +TURN | Dealt 35 dmg; +1 EXTRA TURN |
| 94 | 6 | `combat` | 215/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*DUST OUTLAW 78/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 6` — (3,5-3,6) 5T +TURN | Dealt 34 dmg; +1 EXTRA TURN |
| 95 | 6 | `combat` | 215/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*DUST OUTLAW 44/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 1` — (2,3-3,3) 3X ~24dmg | Dealt 24 dmg; Took 16 dmg |
| 96 | 6 | `combat` | 199/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*DUST OUTLAW 20/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 1` — (0,2-1,2) 3C +3cactus | Took 16 dmg |
| 97 | 6 | `combat` | 183/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [0]*DUST OUTLAW 20/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 5` — (3,0-3,1) 4S +TURN | +1 EXTRA TURN |
| 98 | 6 | `combat` | 183/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [0]*DUST OUTLAW 20/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 6` — (3,3-3,4) 3X ~24dmg | Dealt 20 dmg; KO'd DUST OUTLAW; Took 12 dmg |
| 99 | 6 | `combat` | 171/240hp 24atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 6/10) | [1]*DUST DRIFTER 90/90hp | `tmove 1 2` — (3,0-3,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; Took 12 dmg |
| 100 | 6 | `combat` | 159/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [1]*DUST DRIFTER 44/90hp | `tmove 1 9` — (6,4-6,5) 3X ~24dmg | Dealt 24 dmg; Took 12 dmg |
| 101 | 6 | `combat` | 147/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [1]*DUST DRIFTER 20/90hp | `tmove 1 5` — (3,2-4,2) 3C +3cactus | (3,2-4,2) 3C +3cactus |
| 102 | 6 | `combat` | 147/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10) | [1]*DUST DRIFTER 20/90hp | `tmove 1 2` — (1,2-2,2) 3X ~24dmg | Dealt 20 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 103 | 6 | `bounty_draft` | 147/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 7 (HP 147->242) |
| 104 | 7 | `combat` | 242/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 8` — (5,2-5,3) 3X ~24dmg+3G +3gold | Dealt 24 dmg; +1 EXTRA TURN |
| 105 | 7 | `combat` | 242/270hp 24atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10) | [0]*RATTLER BANDIT 104/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 2` — (2,4-2,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; Took 15 dmg |
| 106 | 7 | `combat` | 227/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*RATTLER BANDIT 58/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 8` — (3,5-4,5) 3X ~24dmg | Dealt 24 dmg; Took 21 dmg |
| 107 | 7 | `combat` | 206/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*RATTLER BANDIT 34/128hp (6/8) · [1]DUST OUTLAW 118/118hp (4/9) | `tmove 0 1` — (0,5-0,6) 3X ~24dmg | Dealt 24 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 108 | 7 | `combat` | 188/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*RATTLER BANDIT 10/128hp (0/8) · [1]DUST OUTLAW 118/118hp (4/9) | `move 2` — (2,2-2,3) 3T | (2,2-2,3) 3T |
| 109 | 7 | `combat` | 188/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*RATTLER BANDIT 10/128hp (0/8) · [1]DUST OUTLAW 118/118hp (7/9) | `move 8` — (3,3-4,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 110 | 7 | `combat` | 188/270hp 24atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10) | [0]*RATTLER BANDIT 10/128hp (0/8) · [1]DUST OUTLAW 118/118hp (7/9) | `tmove 0 2` — (2,0-2,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 10 dmg; KO'd RATTLER BANDIT; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 111 | 7 | `combat` | 168/270hp 24atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | [1]*DUST OUTLAW 118/118hp (0/9) | `tmove 1 7` — (2,2-3,2) 3C +3cactus | Took 15 dmg |
| 112 | 7 | `combat` | 153/270hp 24atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10) | [1]*DUST OUTLAW 118/118hp (4/9) | `move 12` — (6,1-6,2) 3S+3T | (6,1-6,2) 3S+3T |
| 113 | 7 | `combat` | 153/270hp 24atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 9/10) | [1]*DUST OUTLAW 118/118hp (7/9) | `move 5` — (3,6-4,6) 3G +3gold | (3,6-4,6) 3G +3gold |
| 114 | 7 | `combat` | 153/270hp 24atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 9/10) | [1]*DUST OUTLAW 118/118hp (7/9) | `tmove 1 0` — (3,4-3,5) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 68 HP; +1 EXTRA TURN |
| 115 | 7 | `combat` | 221/270hp +40shd 24atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 2/10) | [1]*DUST OUTLAW 118/118hp (7/9) | `move 4` — (3,4-4,4) 3S | Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 116 | 7 | `combat` | 221/270hp +20shd 24atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 2/10) | [1]*DUST OUTLAW 118/118hp (0/9) | `tmove 1 0` — (1,7-2,7) 3D | Blocked 15 dmg |
| 117 | 7 | `combat` | 221/270hp +5shd 24atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 2/10) | [1]*DUST OUTLAW 118/118hp (0/9) | `tmove 1 1` — (4,5-4,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg |
| 118 | 7 | `combat` | 221/270hp +5shd 24atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 2/10) | [1]*DUST OUTLAW 72/118hp (3/9) | `move 2` — (2,5-3,5) 3T+3C +3cactus | Dealt 29 dmg; Took 10 dmg (5 blocked) |
| 119 | 7 | `combat` | 211/270hp 24atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 5/10) | [1]*DUST OUTLAW 43/118hp (3/9) | `tmove 1 2` — (3,5-3,6) 4X ~35dmg +TURN | Dealt 35 dmg; +1 EXTRA TURN |
| 120 | 7 | `combat` | 211/270hp 24atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 5/10) | [1]*DUST OUTLAW 8/118hp (3/9) | `move 0` — (0,7-1,7) 3T | (0,7-1,7) 3T |
| 121 | 7 | `combat` | 211/270hp 24atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 5/10) | [1]*DUST OUTLAW 8/118hp (6/9) | `move 1` — (5,6-5,7) 4G +TURN +4gold | +1 EXTRA TURN |
| 122 | 7 | `combat` | 211/270hp 24atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 5/10) | [1]*DUST OUTLAW 8/118hp (6/9) | `tmove 1 1` — (4,6-4,7) 3X ~24dmg | Dealt 8 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 123 | 7 | `bounty_draft` | 211/270hp 24atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 5/10) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 8 (HP 211->300) |
| 124 | 8 | `combat` | 300/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 0` — (2,6-2,7) 3D+3C +3cactus | (2,6-2,7) 3D+3C +3cactus |
| 125 | 8 | `combat` | 300/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*DYNAMITE KID 140/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 3` — (1,5-1,6) 4S +TURN | +1 EXTRA TURN |
| 126 | 8 | `combat` | 300/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*DYNAMITE KID 140/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 5` — (3,6-4,6) 3T | (3,6-4,6) 3T |
| 127 | 8 | `combat` | 300/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*DYNAMITE KID 140/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 1` — (3,4-3,5) 4D +TURN | +1 EXTRA TURN |
| 128 | 8 | `combat` | 300/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*DYNAMITE KID 140/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 0` — (0,6-1,6) 3T | Took 17 dmg |
| 129 | 8 | `combat` | 283/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*DYNAMITE KID 140/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 1` — (3,3-4,3) 5C +TURN +5cactus | +1 EXTRA TURN |
| 130 | 8 | `combat` | 283/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 8/10) | [0]*DYNAMITE KID 140/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 2` — (2,4-2,5) 3X ~24dmg | Dealt 24 dmg |
| 131 | 8 | `combat` | 283/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 8/10) | [0]*DYNAMITE KID 116/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 0` — (1,7-2,7) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 17 HP; Blocked 17 dmg |
| 132 | 8 | `combat` | 300/300hp +23shd 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10) | [0]*DYNAMITE KID 116/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `move 4` — (4,3-5,3) 3S | Enemy cast DYNAMITE KID: TNT TOSS, DUST OUTLAW: SIX-SHOOTER; Took 22 dmg (23 blocked) |
| 133 | 8 | `combat` | 278/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10) | [0]*DYNAMITE KID 116/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 2` — (1,1-1,2) 3C +3cactus | (1,1-1,2) 3C +3cactus |
| 134 | 8 | `combat` | 278/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [0]*DYNAMITE KID 116/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 0` — (2,2-3,2) 3T | (2,2-3,2) 3T |
| 135 | 8 | `combat` | 278/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [0]*DYNAMITE KID 116/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 0` — (0,4-0,5) 3X ~24dmg+3S | Dealt 24 dmg; Enemy cast DYNAMITE KID: TNT TOSS, DUST OUTLAW: SIX-SHOOTER; Took 74 dmg |
| 136 | 8 | `combat` | 204/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [0]*DYNAMITE KID 92/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 4` — (4,3-4,4) 3T | Took 34 dmg |
| 137 | 8 | `combat` | 170/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [0]*DYNAMITE KID 92/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 3` — (2,5-3,5) 3T | (2,5-3,5) 3T |
| 138 | 8 | `combat` | 170/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10) | [0]*DYNAMITE KID 92/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 5` — (3,5-4,5) 3X ~24dmg | Dealt 24 dmg; Took 20 dmg |
| 139 | 8 | `combat` | 150/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10) | [0]*DYNAMITE KID 68/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `move 3` — (2,3-2,4) 3G+3C +3gold FIRE:TAKE_COVER | Cast TAKE COVER; Healed 76 HP; Blocked 17 dmg |
| 140 | 8 | `combat` | 226/300hp +23shd 24atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 68/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `move 6` — (3,5-3,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; Enemy cast DYNAMITE KID: TNT TOSS, DUST OUTLAW: SIX-SHOOTER; Took 22 dmg (23 blocked) |
| 141 | 8 | `combat` | 204/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 22/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 7` — (3,2-3,3) 3C +3cactus | Took 17 dmg |
| 142 | 8 | `combat` | 187/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*DYNAMITE KID 22/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 6` — (3,0-3,1) 4S +TURN | +1 EXTRA TURN |
| 143 | 8 | `combat` | 187/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*DYNAMITE KID 22/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 1` — (1,5-2,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 144 | 8 | `combat` | 187/300hp 24atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 3/10) | [0]*DYNAMITE KID 22/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 5` — (4,6-5,6) 3T | Took 17 dmg |
| 145 | 8 | `combat` | 170/300hp 24atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 3/10) | [0]*DYNAMITE KID 22/140hp (7/8) · [1]DUST OUTLAW 124/124hp (7/9) | `tmove 0 1` — (3,1-4,1) 3C +3cactus | Enemy cast DYNAMITE KID: TNT TOSS, DUST OUTLAW: SIX-SHOOTER, DYNAMITE KID: TNT TOSS, DUST OUTLAW: SIX-SHOOTER; Took 107 dmg |
| 146 | 8 | `combat` | 63/300hp 24atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 6/10) | [0]*DYNAMITE KID 22/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 7` — (5,2-6,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 102 dmg; KO'd DYNAMITE KID; Took 16 dmg |
| 147 | 8 | `combat` | 47/300hp 24atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10) | [1]*DUST OUTLAW 44/124hp (0/9) | `move 1` — (1,5-1,6) 3T+3C +3cactus | (1,5-1,6) 3T+3C +3cactus |
| 148 | 8 | `combat` | 47/300hp 24atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 9/10) | [1]*DUST OUTLAW 44/124hp (3/9) | `move 2` — (2,4-2,5) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 76 HP; Blocked 35 dmg |
| 149 | 8 | `combat` | 123/300hp +5shd 24atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 2/10) | [1]*DUST OUTLAW 44/124hp (3/9) | `move 1` — (1,4-2,4) 3C +3cactus | (1,4-2,4) 3C +3cactus |
| 150 | 8 | `combat` | 123/300hp +5shd 24atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 5/10) | [1]*DUST OUTLAW 44/124hp (6/9) | `move 11` — (5,4-5,5) 3C +3cactus | (5,4-5,5) 3C +3cactus |
| 151 | 8 | `combat` | 123/300hp +5shd 24atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 8/10) | [1]*DUST OUTLAW 44/124hp (6/9) | `move 9` — (5,2-6,2) 3S | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 15 dmg (5 blocked) |
| 152 | 8 | `combat` | 108/300hp 24atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 8/10) | [1]*DUST OUTLAW 44/124hp (0/9) | `move 5` — (2,4-2,5) 4T +TURN | +1 EXTRA TURN |
| 153 | 8 | `combat` | 108/300hp 24atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 8/10) | [1]*DUST OUTLAW 44/124hp (0/9) | `tmove 1 0` — (0,2-0,3) 3T | (0,2-0,3) 3T |
| 154 | 8 | `combat` | 108/300hp 24atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 8/10) | [1]*DUST OUTLAW 44/124hp (0/9) | `move 0` — (3,5-4,5) 3S | Took 16 dmg |
| 155 | 8 | `combat` | 92/300hp 24atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 8/10) | [1]*DUST OUTLAW 44/124hp (4/9) | `tmove 1 0` — (0,3-0,4) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 76 HP; Blocked 16 dmg |
| 156 | 8 | `combat` | 168/300hp +24shd 24atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 1/10) | [1]*DUST OUTLAW 44/124hp (4/9) | `tmove 1 1` — (1,2-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 44 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 157 | 8 | `bounty_draft` | 168/300hp +24shd 24atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 1/10) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 9 (HP 168->243) |
| 158 | 9 | `combat` | 243/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 9` — (4,0-4,1) 3D+3T | Dealt 45 dmg; +1 EXTRA TURN |
| 159 | 9 | `combat` | 243/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 101/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 1` — (0,1-1,1) 4D +TURN | +1 EXTRA TURN |
| 160 | 9 | `combat` | 243/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 101/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 3` — (3,6-3,7) 3X ~26dmg | Dealt 26 dmg |
| 161 | 9 | `combat` | 243/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 75/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 2` — (1,6-1,7) 3X ~26dmg | Dealt 26 dmg |
| 162 | 9 | `combat` | 243/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 49/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 5` — (5,1-5,2) 3C +3cactus | Cast SNAP SHOT; Dealt 49 dmg; KO'd DYNAMITE KID; Took 15 dmg |
| 163 | 9 | `combat` | 228/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [1]*RATTLER BANDIT 140/140hp (3/8) | `move 0` — (0,6-1,6) 3C +3cactus | (0,6-1,6) 3C +3cactus |
| 164 | 9 | `combat` | 228/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [1]*RATTLER BANDIT 140/140hp (3/8) | `move 0` — (0,3-1,3) 3X ~26dmg | Dealt 26 dmg; Took 15 dmg |
| 165 | 9 | `combat` | 213/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [1]*RATTLER BANDIT 114/140hp (3/8) | `move 0` — (0,3-0,4) 3C +3cactus | (0,3-0,4) 3C +3cactus |
| 166 | 9 | `combat` | 213/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10) | [1]*RATTLER BANDIT 114/140hp (3/8) | `move 8` — (4,4-5,4) 3S | Took 33 dmg |
| 167 | 9 | `combat` | 180/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10) | [1]*RATTLER BANDIT 114/140hp (3/8) | `tmove 1 2` — (2,1-2,2) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 86 HP; Blocked 22 dmg |
| 168 | 9 | `combat` | 266/300hp +24shd 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 2/10) | [1]*RATTLER BANDIT 114/140hp (6/8) | `move 4` — (1,4-1,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 169 | 9 | `combat` | 266/300hp +24shd 26atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 2/10) | [1]*RATTLER BANDIT 114/140hp (6/8) | `move 1` — (0,2-1,2) 4S +TURN | +1 EXTRA TURN |
| 170 | 9 | `combat` | 266/300hp +24shd 26atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 2/10) | [1]*RATTLER BANDIT 114/140hp (6/8) | `move 1` — (1,6-1,7) 3T | Took 9 dmg (24 blocked) |
| 171 | 9 | `combat` | 257/300hp 26atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 2/10) | [1]*RATTLER BANDIT 114/140hp (6/8) | `move 8` — (2,4-3,4) 4S +TURN | +1 EXTRA TURN |
| 172 | 9 | `combat` | 257/300hp 26atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 7/10) | [1]*RATTLER BANDIT 114/140hp (6/8) | `tmove 1 3` — (2,0-3,0) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 43 HP; Enemy cast RATTLER BANDIT: VENOM SHOT; Blocked 40 dmg |
| 173 | 9 | `combat` | 300/300hp +6shd 26atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10) | [1]*RATTLER BANDIT 114/140hp (0/8) | `tmove 1 3` — (3,6-4,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg |
| 174 | 9 | `combat` | 300/300hp +6shd 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | [1]*RATTLER BANDIT 58/140hp (3/8) | `tmove 1 9` — (6,3-6,4) 3S | Took 9 dmg (6 blocked) |
| 175 | 9 | `combat` | 291/300hp 26atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10) | [1]*RATTLER BANDIT 58/140hp (3/8) | `tmove 1 2` — (3,0-4,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg |
| 176 | 9 | `combat` | 291/300hp 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | [1]*RATTLER BANDIT 2/140hp (3/8) | `move 6` — (3,2-3,3) 3T | (3,2-3,3) 3T |
| 177 | 9 | `combat` | 291/300hp 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | [1]*RATTLER BANDIT 2/140hp (3/8) | `tmove 1 0` — (2,0-3,0) 3S | (2,0-3,0) 3S |
| 178 | 9 | `combat` | 291/300hp 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | [1]*RATTLER BANDIT 2/140hp (3/8) | `tmove 1 4` — (5,2-6,2) 4T +TURN | +1 EXTRA TURN |
| 179 | 9 | `combat` | 291/300hp 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | [1]*RATTLER BANDIT 2/140hp (3/8) | `tmove 1 0` — (2,5-2,6) 3S | Took 15 dmg |
| 180 | 9 | `combat` | 276/300hp 26atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10) | [1]*RATTLER BANDIT 2/140hp (3/8) | `tmove 1 4` — (3,0-3,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 2 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 181 | 9 | `bounty_draft` | 276/300hp 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 10 (HP 276->330) |
| 182 | 10 | `combat` | 330/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 1 9` — [target 1] (4,4-5,4) 4X ~38dmg+3T +TURN | Targeted [1] RATTLER BANDIT; Dealt 105 dmg; +1 EXTRA TURN |
| 183 | 10 | `combat` | 330/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 41/146hp (0/8) | `tmove 1 4` — (2,4-3,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 184 | 10 | `combat` | 330/330hp 26atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 41/146hp (0/8) | `tmove 1 3` — (0,2-1,2) 3G+3S FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 41 dmg; KO'd RATTLER BANDIT; Took 24 dmg |
| 185 | 10 | `combat` | 306/330hp 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 219/219hp (0/10) | `tmove 0 0` — (2,3-3,3) 3X ~26dmg | Dealt 26 dmg |
| 186 | 10 | `combat` | 306/330hp 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 193/219hp (3/10) | `tmove 0 2` — (2,2-3,2) 3C +3cactus | (2,2-3,2) 3C +3cactus |
| 187 | 10 | `combat` | 306/330hp 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10) | [0]*CANYON BRUTE 193/219hp (3/10) | `tmove 0 5` — (5,3-5,4) 4S +TURN | +1 EXTRA TURN |
| 188 | 10 | `combat` | 306/330hp 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10) | [0]*CANYON BRUTE 193/219hp (3/10) | `move 5` — (5,3-5,4) 3C +3cactus | Took 20 dmg |
| 189 | 10 | `combat` | 286/330hp 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10) | [0]*CANYON BRUTE 193/219hp (3/10) | `move 6` — (4,4-4,5) 5D +TURN | +1 EXTRA TURN |
| 190 | 10 | `combat` | 286/330hp 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10) | [0]*CANYON BRUTE 193/219hp (3/10) | `move 7` — (5,3-6,3) 4S +TURN | +1 EXTRA TURN |
| 191 | 10 | `combat` | 286/330hp 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10) | [0]*CANYON BRUTE 193/219hp (3/10) | `move 2` — (2,1-2,2) 3X ~26dmg | Dealt 26 dmg; +1 EXTRA TURN |
| 192 | 10 | `combat` | 286/330hp 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10) | [0]*CANYON BRUTE 167/219hp (3/10) | `tmove 0 2` — (3,2-3,3) 3C +3cactus | (3,2-3,3) 3C +3cactus |
| 193 | 10 | `combat` | 286/330hp 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 9/10) | [0]*CANYON BRUTE 167/219hp (6/10) | `tmove 0 2` — (2,5-3,5) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 44 HP |
| 194 | 10 | `combat` | 330/330hp +46shd 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 2/10) | [0]*CANYON BRUTE 167/219hp (6/10) | `tmove 0 1` — (3,5-3,6) 3X ~26dmg | Dealt 26 dmg; Enemy cast CANYON BRUTE: HEAVY BLAST; Blocked 28 dmg |
| 195 | 10 | `combat` | 330/330hp +18shd 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 141/219hp (0/10) | `move 2` — (0,5-1,5) 5T +TURN | +1 EXTRA TURN |
| 196 | 10 | `combat` | 330/330hp +18shd 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 141/219hp (0/10) | `move 2` — (2,4-2,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 197 | 10 | `combat` | 330/330hp +18shd 26atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 141/219hp (0/10) | `tmove 0 0` — (0,6-1,6) 3D | Took 2 dmg (18 blocked) |
| 198 | 10 | `combat` | 328/330hp 26atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 141/219hp (4/10) | `tmove 0 1` — (3,5-4,5) 3C +3cactus | Dealt 31 dmg; Took 20 dmg |
| 199 | 10 | `combat` | 308/330hp 26atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 3/10) | [0]*CANYON BRUTE 110/219hp (4/10) | `move 0` — (2,3-2,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; Took 20 dmg |
| 200 | 10 | `combat` | 288/330hp 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10) | [0]*CANYON BRUTE 54/219hp (4/10) | `tmove 0 5` — (6,4-6,5) 3C +3cactus | (6,4-6,5) 3C +3cactus |
| 201 | 10 | `combat` | 288/330hp 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10) | [0]*CANYON BRUTE 54/219hp (7/10) | `tmove 0 2` — (1,3-1,4) 3C +3cactus | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 48 dmg |
| 202 | 10 | `combat` | 240/330hp 26atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 7/10) | [0]*CANYON BRUTE 54/219hp (0/10) | `move 1` — (4,5-5,5) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 90 HP; Blocked 20 dmg |
| 203 | 10 | `combat` | 330/330hp +26shd 26atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 54/219hp (0/10) | `move 3` — (0,2-1,2) 4T +TURN | +1 EXTRA TURN |
| 204 | 10 | `combat` | 330/330hp +26shd 26atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 54/219hp (0/10) | `move 1` — (3,4-3,5) 3C +3cactus | (3,4-3,5) 3C +3cactus |
| 205 | 10 | `combat` | 330/330hp +26shd 26atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 3/10) | [0]*CANYON BRUTE 54/219hp (3/10) | `tmove 0 2` — (4,6-4,7) 3D+3S | (4,6-4,7) 3D+3S |
| 206 | 10 | `combat` | 330/330hp +26shd 26atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 3/10) | [0]*CANYON BRUTE 54/219hp (3/10) | `tmove 0 0` — (0,5-1,5) 3S | (0,5-1,5) 3S |
| 207 | 10 | `combat` | 330/330hp +26shd 26atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 3/10) | [0]*CANYON BRUTE 54/219hp (3/10) | `tmove 0 0` — (0,7-1,7) 3D | (0,7-1,7) 3D |
| 208 | 10 | `combat` | 330/330hp +26shd 26atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 3/10) | [0]*CANYON BRUTE 54/219hp (3/10) | `move 2` — (1,7-2,7) 3X ~26dmg | Dealt 26 dmg |
| 209 | 10 | `combat` | 330/330hp +26shd 26atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 3/10) | [0]*CANYON BRUTE 28/219hp (3/10) | `move 1` — (0,3-1,3) 4C +TURN +4cactus | +1 EXTRA TURN |
| 210 | 10 | `combat` | 330/330hp +26shd 26atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 7/10) | [0]*CANYON BRUTE 28/219hp (3/10) | `move 1` — (3,6-4,6) 3C FIRE:TAKE_COVER | Cast TAKE COVER |
| 211 | 10 | `combat` | 330/330hp +72shd 26atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 28/219hp (3/10) | `tmove 0 1` — (1,3-2,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 28 dmg; KO'd CANYON BRUTE; Cleared Lv 10 -> power_draft |
| 212 | 10 | `power_draft` | 330/330hp +72shd 26atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10) | (wave cleared) | `pick 0` — Drafted QUICK DRAW (T2 star) | Drafted QUICK DRAW (T2 star); Started Lv 11 (HP 330->330) |
| 213 | 11 | `combat` | 330/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `move 5` — (3,1-3,2) 5C +TURN +5cactus | +1 EXTRA TURN |
| 214 | 11 | `combat` | 330/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `move 5` — (4,2-4,3) 4S +TURN +4star | +1 EXTRA TURN |
| 215 | 11 | `combat` | 330/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 4/10) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 0` — (2,4-2,5) 3X ~26dmg | Dealt 26 dmg; Took 19 dmg |
| 216 | 11 | `combat` | 311/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 4/10) | [0]*BOUNTY HUNTER 162/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 1` — (0,5-1,5) 3S +3star | Took 19 dmg |
| 217 | 11 | `combat` | 292/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 7/10) | [0]*BOUNTY HUNTER 162/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `move 2` — (3,3-3,4) 3C +3cactus | Took 19 dmg |
| 218 | 11 | `combat` | 273/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 8/10), [2]QUICK DRAW(T2 7/10) | [0]*BOUNTY HUNTER 162/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `move 5` — (3,1-4,1) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 49 dmg; +1 EXTRA TURN |
| 219 | 11 | `combat` | 273/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 8/10), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 113/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `move 1` — (1,3-2,3) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 57 HP; Blocked 19 dmg |
| 220 | 11 | `combat` | 330/330hp +27shd 26atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 1/10), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 113/188hp (0/9,7/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 10` — (6,2-6,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; Enemy cast BOUNTY HUNTER: TONIC SWIG; Blocked 27 dmg; Enemy healed 28 HP |
| 221 | 11 | `combat` | 330/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 85/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (4/9) | `tmove 0 0` — (1,7-2,7) 3X ~26dmg | Dealt 26 dmg; Took 22 dmg |
| 222 | 11 | `combat` | 308/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 59/188hp (3/9,0/9) · [1]DUST OUTLAW 140/140hp (4/9) | `tmove 0 8` — (4,2-5,2) 3X ~26dmg | Dealt 26 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 223 | 11 | `combat` | 288/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 33/188hp (7/9,3/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 8` — (3,3-3,4) 3S +3star | (3,3-3,4) 3S +3star |
| 224 | 11 | `combat` | 288/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 33/188hp (7/9,6/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 7` — (2,7-3,7) 3G+3C +3gold +3cactus | (2,7-3,7) 3G+3C +3gold +3cactus |
| 225 | 11 | `combat` | 288/330hp 26atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 33/188hp (7/9,6/9) · [1]DUST OUTLAW 140/140hp (6/9) | `tmove 0 0` — (0,1-1,1) 3S +3star | Enemy cast BOUNTY HUNTER: TONIC SWIG; Enemy healed 28 HP |
| 226 | 11 | `combat` | 288/330hp 26atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 6/10) | [0]*BOUNTY HUNTER 61/188hp (7/9,0/9) · [1]DUST OUTLAW 140/140hp (6/9) | `move 1` — (2,1-2,2) 4T +TURN | +1 EXTRA TURN |
| 227 | 11 | `combat` | 288/330hp 26atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 6/10) | [0]*BOUNTY HUNTER 61/188hp (7/9,0/9) · [1]DUST OUTLAW 140/140hp (6/9) | `tmove 0 4` — (2,2-3,2) 4D+3G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; +1 EXTRA TURN |
| 228 | 11 | `combat` | 288/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 6/10) | [0]*BOUNTY HUNTER 5/188hp (7/9,0/9) · [1]DUST OUTLAW 140/140hp (6/9) | `tmove 0 3` — (3,3-4,3) 3X ~26dmg | Dealt 5 dmg; KO'd BOUNTY HUNTER; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 229 | 11 | `combat` | 268/330hp 26atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 6/10) | [1]*DUST OUTLAW 140/140hp (0/9) | `move 0` — (1,1-1,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; Took 17 dmg |
| 230 | 11 | `combat` | 251/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 6/10) | [1]*DUST OUTLAW 84/140hp (3/9) | `move 4` — (2,0-2,1) 4S +TURN FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 49 dmg; +1 EXTRA TURN |
| 231 | 11 | `combat` | 251/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 0/10) | [1]*DUST OUTLAW 35/140hp (3/9) | `move 5` — (3,1-4,1) 4D +TURN | +1 EXTRA TURN |
| 232 | 11 | `combat` | 251/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 0/10) | [1]*DUST OUTLAW 35/140hp (3/9) | `tmove 1 2` — (2,1-3,1) 3X ~26dmg | Dealt 26 dmg |
| 233 | 11 | `combat` | 251/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 0/10) | [1]*DUST OUTLAW 9/140hp (6/9) | `move 1` — (1,2-1,3) 5S +TURN +5star | Dealt 9 dmg; KO'd DUST OUTLAW; Cleared Lv 11 -> bounty_draft |
| 234 | 11 | `bounty_draft` | 251/330hp 26atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 5/10) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 12 (HP 251->360) |
| 235 | 12 | `combat` | 360/360hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `move 2` — (1,3-2,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 236 | 12 | `combat` | 360/360hp 26atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `move 8` — (5,3-6,3) 4D +TURN | Cast SNAP SHOT; Dealt 145 dmg; +1 EXTRA TURN |
| 237 | 12 | `combat` | 360/360hp 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 9/10), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 92/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `move 9` — (6,6-6,7) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Blocked 20 dmg |
| 238 | 12 | `combat` | 360/360hp +26shd 26atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 2/10), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 92/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `tmove 0 0` — (2,6-2,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg |
| 239 | 12 | `combat` | 360/360hp +26shd 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 2/10), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 36/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `tmove 0 2` — (2,3-2,4) 3S +3star | (2,3-2,4) 3S +3star |
| 240 | 12 | `combat` | 360/360hp +26shd 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 36/237hp (3/10) · [1]DYNAMITE KID 165/165hp (0/8) | `tmove 0 1` — (2,5-2,6) 4T +TURN | Dealt 36 dmg; KO'd CANYON BRUTE; +1 EXTRA TURN |
| 241 | 12 | `combat` | 360/360hp +26shd 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 9/10) | [1]*DYNAMITE KID 165/165hp (0/8) | `tmove 1 0` — (0,3-0,4) 3T | (0,3-0,4) 3T |
| 242 | 12 | `combat` | 360/360hp +26shd 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 9/10) | [1]*DYNAMITE KID 165/165hp (0/8) | `tmove 1 2` — (2,3-2,4) 3C +3cactus | (2,3-2,4) 3C +3cactus |
| 243 | 12 | `combat` | 360/360hp +26shd 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 8/10), [2]QUICK DRAW(T2 9/10) | [1]*DYNAMITE KID 165/165hp (0/8) | `move 4` — (4,4-4,5) 3D | (4,4-4,5) 3D |
| 244 | 12 | `combat` | 360/360hp +26shd 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 8/10), [2]QUICK DRAW(T2 9/10) | [1]*DYNAMITE KID 165/165hp (0/8) | `tmove 1 4` — (4,5-5,5) 3X ~26dmg | Cast QUICK DRAW; Dealt 75 dmg; +1 EXTRA TURN |
| 245 | 12 | `combat` | 360/360hp +26shd 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 8/10), [2]QUICK DRAW(T2 2/10) | [1]*DYNAMITE KID 90/165hp (0/8) | `tmove 1 4` — (4,4-4,5) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Blocked 23 dmg |
| 246 | 12 | `combat` | 360/360hp +49shd 26atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 1/10), [2]QUICK DRAW(T2 8/10) | [1]*DYNAMITE KID 90/165hp (3/8) | `tmove 1 7` — (2,5-3,5) 3T | (2,5-3,5) 3T |
| 247 | 12 | `combat` | 360/360hp +49shd 26atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 1/10), [2]QUICK DRAW(T2 8/10) | [1]*DYNAMITE KID 90/165hp (3/8) | `move 8` — (5,4-5,5) 4T +TURN | +1 EXTRA TURN |
| 248 | 12 | `combat` | 360/360hp +49shd 26atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 1/10), [2]QUICK DRAW(T2 8/10) | [1]*DYNAMITE KID 90/165hp (3/8) | `tmove 1 0` — (1,5-2,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; Blocked 47 dmg |
| 249 | 12 | `combat` | 360/360hp +2shd 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 1/10), [2]QUICK DRAW(T2 8/10) | [1]*DYNAMITE KID 34/165hp (6/8) | `tmove 1 2` — (2,3-3,3) 3G+3T +3gold | Cast SNAP SHOT; Dealt 34 dmg; KO'd DYNAMITE KID; Cleared Lv 12 -> bounty_draft |
| 250 | 12 | `bounty_draft` | 360/360hp +2shd 26atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 1/10), [2]QUICK DRAW(T2 8/10) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 13 (HP 360->390) |
| 251 | 13 | `combat` | 390/390hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 10` — (5,3-5,4) 3X ~26dmg | Dealt 26 dmg; Took 19 dmg |
| 252 | 13 | `combat` | 371/390hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 177/203hp (0/9,7/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 6` — (3,4-4,4) 3C +3cactus | Took 19 dmg |
| 253 | 13 | `combat` | 352/390hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 177/203hp (0/9,7/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 2` — (2,6-3,6) 3S +3star | (2,6-3,6) 3S +3star |
| 254 | 13 | `combat` | 352/390hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 177/203hp (0/9,7/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 3` — (3,0-3,1) 3S +3star | Enemy cast BOUNTY HUNTER: TONIC SWIG, DUST OUTLAW: SIX-SHOOTER; Took 20 dmg; Enemy healed 26 HP |
| 255 | 13 | `combat` | 332/390hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 6/10) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 5` — (3,4-4,4) 4C +TURN +4cactus | Cast SNAP SHOT; Dealt 56 dmg; +1 EXTRA TURN |
| 256 | 13 | `combat` | 332/390hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10), [2]QUICK DRAW(T2 9/10) | [0]*BOUNTY HUNTER 147/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 5` — (3,2-3,3) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 49 dmg; +1 EXTRA TURN |
| 257 | 13 | `combat` | 332/390hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10), [2]QUICK DRAW(T2 2/10) | [0]*BOUNTY HUNTER 98/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 1` — (1,5-1,6) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 58 HP; Blocked 19 dmg |
| 258 | 13 | `combat` | 390/390hp +27shd 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 5/10) | [0]*BOUNTY HUNTER 98/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 1` — (2,1-2,2) 4S +TURN +4star | +1 EXTRA TURN |
| 259 | 13 | `combat` | 390/390hp +27shd 26atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 9/10) | [0]*BOUNTY HUNTER 98/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 0` — (0,3-1,3) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 80 dmg; +1 EXTRA TURN |
| 260 | 13 | `combat` | 390/390hp +27shd 26atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 2/10) | [0]*BOUNTY HUNTER 18/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 0` — (0,2-1,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 18 dmg; KO'd BOUNTY HUNTER; Blocked 18 dmg |
| 261 | 13 | `combat` | 390/390hp +9shd 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 2/10) | [1]*RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 5` — (3,3-3,4) 3T | Took 9 dmg (9 blocked) |
| 262 | 13 | `combat` | 381/390hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 2/10) | [1]*RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 1` — (1,3-2,3) 3X ~26dmg | Dealt 26 dmg; Took 18 dmg |
| 263 | 13 | `combat` | 363/390hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 2/10) | [1]*RATTLER BANDIT 138/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 1` — (0,2-1,2) 4T +TURN | +1 EXTRA TURN |
| 264 | 13 | `combat` | 363/390hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 2/10) | [1]*RATTLER BANDIT 138/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 1` — (1,3-1,4) 3S+3C +3cactus +3star | (1,3-1,4) 3S+3C +3cactus +3star |
| 265 | 13 | `combat` | 363/390hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 8/10) | [1]*RATTLER BANDIT 138/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 0` — (1,0-1,1) 3T | (1,0-1,1) 3T |
| 266 | 13 | `combat` | 363/390hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 8/10) | [1]*RATTLER BANDIT 138/164hp (3/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 1 0` — (4,4-4,5) 3G +3gold | Took 18 dmg |
| 267 | 13 | `combat` | 345/390hp 26atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 8/10) | [1]*RATTLER BANDIT 138/164hp (3/8) · [2]DUST OUTLAW 151/151hp (6/9) | `move 0` — (0,4-1,4) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 49 dmg; +1 EXTRA TURN |
| 268 | 13 | `combat` | 345/390hp 26atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 1/10) | [1]*RATTLER BANDIT 89/164hp (3/8) · [2]DUST OUTLAW 151/151hp (6/9) | `move 3` — (4,3-4,4) 3T | Cast TAKE COVER; Healed 45 HP; Blocked 18 dmg |
| 269 | 13 | `combat` | 390/390hp +28shd 26atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 2/10), [2]QUICK DRAW(T2 1/10) | [1]*RATTLER BANDIT 89/164hp (3/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 1 6` — (2,7-3,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 270 | 13 | `combat` | 390/390hp +8shd 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 2/10), [2]QUICK DRAW(T2 1/10) | [1]*RATTLER BANDIT 33/164hp (3/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 1 5` — (5,6-5,7) 3D | Took 17 dmg (8 blocked) |
| 271 | 13 | `combat` | 373/390hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 1/10) | [1]*RATTLER BANDIT 33/164hp (6/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 1` — (1,7-2,7) 3T | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 36 dmg |
| 272 | 13 | `combat` | 337/390hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 8/10), [2]QUICK DRAW(T2 1/10) | [1]*RATTLER BANDIT 33/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 0` — (0,2-0,3) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 53 HP; Blocked 36 dmg |
| 273 | 13 | `combat` | 390/390hp +10shd 26atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 1/10), [2]QUICK DRAW(T2 1/10) | [1]*RATTLER BANDIT 33/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 12` — (5,5-6,5) 3C +3cactus | Took 33 dmg (10 blocked) |
| 274 | 13 | `combat` | 357/390hp 26atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 1/10) | [1]*RATTLER BANDIT 33/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 6` — (2,6-2,7) 3X ~26dmg | Dealt 26 dmg; Took 18 dmg |
| 275 | 13 | `combat` | 339/390hp 26atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 1/10) | [1]*RATTLER BANDIT 7/164hp (3/8) · [2]DUST OUTLAW 151/151hp (6/9) | `move 1` — (0,6-1,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 7 dmg; KO'd RATTLER BANDIT; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 276 | 13 | `combat` | 319/390hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 1/10) | [2]*DUST OUTLAW 151/151hp (0/9) | `move 1` — (0,3-1,3) 4S +TURN +4star | +1 EXTRA TURN |
| 277 | 13 | `combat` | 319/390hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 5/10) | [2]*DUST OUTLAW 151/151hp (0/9) | `tmove 2 1` — (2,0-3,0) 3S +3star | (2,0-3,0) 3S +3star |
| 278 | 13 | `combat` | 319/390hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 8/10) | [2]*DUST OUTLAW 151/151hp (3/9) | `move 6` — (3,2-4,2) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 49 dmg; +1 EXTRA TURN |
| 279 | 13 | `combat` | 319/390hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 1/10) | [2]*DUST OUTLAW 102/151hp (3/9) | `move 15` — (6,2-6,3) 3S +3star | Took 18 dmg |
| 280 | 13 | `combat` | 301/390hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10), [2]QUICK DRAW(T2 4/10) | [2]*DUST OUTLAW 102/151hp (3/9) | `tmove 2 2` — (2,5-2,6) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 89 HP; Blocked 22 dmg |
| 281 | 13 | `combat` | 390/390hp +24shd 26atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 4/10) | [2]*DUST OUTLAW 102/151hp (3/9) | `move 6` — (2,6-3,6) 4D +TURN | Dealt 36 dmg; +1 EXTRA TURN |
| 282 | 13 | `combat` | 390/390hp +24shd 26atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 4/10) | [2]*DUST OUTLAW 66/151hp (3/9) | `tmove 2 6` — (4,5-4,6) 3X ~26dmg | Dealt 26 dmg |
| 283 | 13 | `combat` | 390/390hp +24shd 26atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 4/10) | [2]*DUST OUTLAW 40/151hp (6/9) | `move 1` — (0,6-1,6) 4C +TURN +4cactus | +1 EXTRA TURN |
| 284 | 13 | `combat` | 390/390hp +24shd 26atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 7/10), [2]QUICK DRAW(T2 4/10) | [2]*DUST OUTLAW 40/151hp (6/9) | `tmove 2 1` — (1,4-1,5) 4X ~38dmg +TURN | Cast SNAP SHOT; Dealt 40 dmg; KO'd DUST OUTLAW; Cleared Lv 13 -> bounty_draft |
| 285 | 13 | `bounty_draft` | 390/390hp +24shd 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10), [2]QUICK DRAW(T2 4/10) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 14 (HP 390->390) |
| 286 | 14 | `combat` | 390/390hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 6` — (2,3-2,4) 3D+3C +3cactus | Took 22 dmg |
| 287 | 14 | `combat` | 368/390hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 5` — (5,3-5,4) 3S +3star | Took 26 dmg |
| 288 | 14 | `combat` | 342/390hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (3/8) | `move 1` — (3,3-3,4) 3C +3cactus | Took 22 dmg |
| 289 | 14 | `combat` | 320/390hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 255/255hp (4/10) · [1]BOUNTY HUNTER 210/210hp (3/9,4/9) · [2]DYNAMITE KID 177/177hp (3/8) | `move 3` — (2,4-2,5) 3G +3gold | Enemy cast BOUNTY HUNTER: TONIC SWIG |
| 290 | 14 | `combat` | 320/390hp 28atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 255/255hp (4/10) · [1]BOUNTY HUNTER 210/210hp (3/9,0/9) · [2]DYNAMITE KID 177/177hp (3/8) | `move 0` — (1,6-1,7) 3C +3cactus | (1,6-1,7) 3C +3cactus |
| 291 | 14 | `combat` | 320/390hp 28atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 9/10), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 255/255hp (4/10) · [1]BOUNTY HUNTER 210/210hp (3/9,0/9) · [2]DYNAMITE KID 177/177hp (6/8) | `tmove 2 2` — [target 2] (2,3-3,3) 3G FIRE:SNAP_SHOT | Targeted [2] DYNAMITE KID; Cast SNAP SHOT; Dealt 67 dmg |
| 292 | 14 | `combat` | 320/390hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10), [2]QUICK DRAW(T2 3/10) | [0]CANYON BRUTE 255/255hp (4/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) · [2]*DYNAMITE KID 110/177hp (6/8) | `tmove 2 2` — (3,3-3,4) 3S +3star | Dealt 34 dmg |
| 293 | 14 | `combat` | 320/390hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10), [2]QUICK DRAW(T2 6/10) | [0]CANYON BRUTE 255/255hp (4/10) · [1]BOUNTY HUNTER 210/210hp (6/9,3/9) · [2]*DYNAMITE KID 76/177hp (6/8) | `tmove 2 8` — (4,7-5,7) 3X ~28dmg | Dealt 28 dmg; Enemy cast BOUNTY HUNTER: SNIPE; Took 26 dmg |
| 294 | 14 | `combat` | 294/390hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10), [2]QUICK DRAW(T2 6/10) | [0]CANYON BRUTE 255/255hp (4/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]*DYNAMITE KID 48/177hp (6/8) | `tmove 2 0` — (1,5-2,5) 3D | Cast TAKE COVER; Healed 96 HP; Blocked 22 dmg |
| 295 | 14 | `combat` | 390/390hp +29shd 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 2/10), [2]QUICK DRAW(T2 6/10) | [0]CANYON BRUTE 255/255hp (4/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) · [2]*DYNAMITE KID 48/177hp (6/8) | `tmove 2 2` — (5,6-5,7) 4G +TURN +4gold | +1 EXTRA TURN |
| 296 | 14 | `combat` | 390/390hp +29shd 28atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 2/10), [2]QUICK DRAW(T2 6/10) | [0]CANYON BRUTE 255/255hp (4/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) · [2]*DYNAMITE KID 48/177hp (6/8) | `tmove 2 6` — (3,5-4,5) 3T | Blocked 22 dmg |
| 297 | 14 | `combat` | 390/390hp +7shd 28atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 2/10), [2]QUICK DRAW(T2 6/10) | [0]CANYON BRUTE 255/255hp (4/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) · [2]*DYNAMITE KID 48/177hp (6/8) | `tmove 2 0` — (2,5-3,5) 3S +3star | Took 15 dmg (7 blocked) |
| 298 | 14 | `combat` | 375/390hp 28atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 2/10), [2]QUICK DRAW(T2 9/10) | [0]CANYON BRUTE 255/255hp (4/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) · [2]*DYNAMITE KID 48/177hp (6/8) | `tmove 2 4` — (3,7-4,7) 3C +3cactus | Enemy cast DYNAMITE KID: TNT TOSS; Took 51 dmg |
| 299 | 14 | `combat` | 324/390hp 28atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 9/10) | [0]CANYON BRUTE 255/255hp (4/10) · [1]BOUNTY HUNTER 210/210hp (3/9,6/9) · [2]*DYNAMITE KID 48/177hp (0/8) | `move 5` — (2,2-3,2) 4C +TURN +4cactus | +1 EXTRA TURN |
| 300 | 14 | `combat` | 324/390hp 28atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 9/10), [2]QUICK DRAW(T2 9/10) | [0]CANYON BRUTE 255/255hp (4/10) · [1]BOUNTY HUNTER 210/210hp (3/9,6/9) · [2]*DYNAMITE KID 48/177hp (0/8) | `tmove 2 5` — (4,4-4,5) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 48 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 301 | 14 | `combat` | 324/390hp 28atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 9/10), [2]QUICK DRAW(T2 9/10) | [0]*CANYON BRUTE 255/255hp (4/10) · [1]BOUNTY HUNTER 210/210hp (3/9,6/9) | `move 3` — (3,3-4,3) 3D+3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 66 HP; Enemy cast BOUNTY HUNTER: TONIC SWIG |
| 302 | 14 | `combat` | 390/390hp +51shd 28atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 9/10) | [0]*CANYON BRUTE 255/255hp (4/10) · [1]BOUNTY HUNTER 210/210hp (3/9,0/9) | `tmove 0 5` — (4,4-4,5) 4X ~41dmg +TURN | Dealt 41 dmg; +1 EXTRA TURN |
| 303 | 14 | `combat` | 390/390hp +51shd 28atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 9/10) | [0]*CANYON BRUTE 214/255hp (4/10) · [1]BOUNTY HUNTER 210/210hp (3/9,0/9) | `tmove 0 0` — (0,1-1,1) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 93 dmg; +1 EXTRA TURN |
| 304 | 14 | `combat` | 390/390hp +51shd 28atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 2/10) | [0]*CANYON BRUTE 121/255hp (4/10) · [1]BOUNTY HUNTER 210/210hp (3/9,0/9) | `tmove 0 0` — (0,3-0,4) 3S +3star | Blocked 22 dmg |
| 305 | 14 | `combat` | 390/390hp +29shd 28atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 5/10) | [0]*CANYON BRUTE 121/255hp (4/10) · [1]BOUNTY HUNTER 210/210hp (6/9,0/9) | `move 1` — (2,2-3,2) 3T | Blocked 22 dmg |
| 306 | 14 | `combat` | 390/390hp +7shd 28atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 5/10) | [0]*CANYON BRUTE 121/255hp (4/10) · [1]BOUNTY HUNTER 210/210hp (6/9,0/9) | `move 2` — (2,1-2,2) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg; +1 EXTRA TURN |
| 307 | 14 | `combat` | 390/390hp +7shd 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 5/10) | [0]*CANYON BRUTE 54/255hp (4/10) · [1]BOUNTY HUNTER 210/210hp (6/9,0/9) | `move 0` — (1,2-1,3) 3C +3cactus | (1,2-1,3) 3C +3cactus |
| 308 | 14 | `combat` | 390/390hp +7shd 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 8/10), [2]QUICK DRAW(T2 5/10) | [0]*CANYON BRUTE 54/255hp (7/10) · [1]BOUNTY HUNTER 210/210hp (6/9,0/9) | `move 1` — (1,4-1,5) 3G +3gold | Took 15 dmg (7 blocked) |
| 309 | 14 | `combat` | 375/390hp 28atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 8/10), [2]QUICK DRAW(T2 5/10) | [0]*CANYON BRUTE 54/255hp (7/10) · [1]BOUNTY HUNTER 210/210hp (6/9,3/9) | `move 1` — (1,4-2,4) 3T | Enemy cast BOUNTY HUNTER: SNIPE; Took 26 dmg |
| 310 | 14 | `combat` | 349/390hp 28atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 8/10), [2]QUICK DRAW(T2 5/10) | [0]*CANYON BRUTE 54/255hp (7/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) | `move 6` — (4,3-4,4) 4D +TURN | +1 EXTRA TURN |
| 311 | 14 | `combat` | 349/390hp 28atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 8/10), [2]QUICK DRAW(T2 5/10) | [0]*CANYON BRUTE 54/255hp (7/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) | `tmove 0 3` — (3,2-3,3) 3S +3star | Cast TAKE COVER; Healed 41 HP; Enemy cast CANYON BRUTE: HEAVY BLAST; Blocked 28 dmg |
| 312 | 14 | `combat` | 390/390hp +23shd 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 54/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) | `tmove 0 1` — (0,3-1,3) 4C +TURN +4cactus | +1 EXTRA TURN |
| 313 | 14 | `combat` | 390/390hp +23shd 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 54/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) | `move 5` — (2,2-3,2) 3D+5T +TURN | +1 EXTRA TURN |
| 314 | 14 | `combat` | 390/390hp +23shd 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 54/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) | `tmove 0 6` — (2,4-2,5) 5X ~53dmg +TURN | Dealt 53 dmg; +1 EXTRA TURN |
| 315 | 14 | `combat` | 390/390hp +23shd 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 7/10), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 1/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) | `tmove 0 8` — (4,4-4,5) 4D +TURN | +1 EXTRA TURN |
| 316 | 14 | `combat` | 390/390hp +23shd 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 7/10), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 1/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) | `tmove 0 2` — (3,4-3,5) 3T | Cast TAKE COVER, QUICK DRAW; Dealt 1 dmg; KO'd CANYON BRUTE; +1 EXTRA TURN |
| 317 | 14 | `combat` | 390/390hp +74shd 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 2/10) | [1]*BOUNTY HUNTER 210/210hp (3/9,3/9) | `move 8` — (4,2-5,2) 3C +3cactus | Enemy cast BOUNTY HUNTER: SNIPE; Blocked 48 dmg |
| 318 | 14 | `combat` | 390/390hp +26shd 28atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 2/10) | [1]*BOUNTY HUNTER 210/210hp (0/9,3/9) | `move 8` — (4,4-5,4) 4T +TURN | +1 EXTRA TURN |
| 319 | 14 | `combat` | 390/390hp +26shd 28atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 2/10) | [1]*BOUNTY HUNTER 210/210hp (0/9,3/9) | `move 2` — (2,0-2,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg; Blocked 22 dmg |
| 320 | 14 | `combat` | 390/390hp +4shd 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 2/10) | [1]*BOUNTY HUNTER 143/210hp (0/9,3/9) | `move 4` — (2,6-3,6) 3C +3cactus | Took 18 dmg (4 blocked) |
| 321 | 14 | `combat` | 372/390hp 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 2/10) | [1]*BOUNTY HUNTER 143/210hp (0/9,3/9) | `tmove 1 5` — (2,2-2,3) 3S+3T +3star | Enemy cast BOUNTY HUNTER: TONIC SWIG; Took 58 dmg; Enemy healed 28 HP |
| 322 | 14 | `combat` | 314/390hp 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 5/10) | [1]*BOUNTY HUNTER 171/210hp (6/9,0/9) | `tmove 1 3` — (2,7-3,7) 3S +3star | Enemy cast BOUNTY HUNTER: SNIPE; Took 26 dmg |
| 323 | 14 | `combat` | 288/390hp 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 8/10) | [1]*BOUNTY HUNTER 171/210hp (0/9,0/9) | `move 0` — (0,4-0,5) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 59 dmg; +1 EXTRA TURN |
| 324 | 14 | `combat` | 288/390hp 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 1/10) | [1]*BOUNTY HUNTER 112/210hp (0/9,0/9) | `tmove 1 7` — (4,3-4,4) 3X ~28dmg | Dealt 28 dmg; Took 82 dmg |
| 325 | 14 | `combat` | 206/390hp 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 1/10) | [1]*BOUNTY HUNTER 84/210hp (3/9,3/9) | `tmove 1 0` — (2,3-2,4) 3C +3cactus | (2,3-2,4) 3C +3cactus |
| 326 | 14 | `combat` | 206/390hp 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 9/10), [2]QUICK DRAW(T2 1/10) | [1]*BOUNTY HUNTER 84/210hp (3/9,3/9) | `move 3` — (2,6-3,6) 3D | (2,6-3,6) 3D |
| 327 | 14 | `combat` | 206/390hp 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 9/10), [2]QUICK DRAW(T2 1/10) | [1]*BOUNTY HUNTER 84/210hp (3/9,3/9) | `tmove 1 0` — (1,2-1,3) 3G +3gold | (1,2-1,3) 3G +3gold |
| 328 | 14 | `combat` | 206/390hp 28atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 9/10), [2]QUICK DRAW(T2 1/10) | [1]*BOUNTY HUNTER 84/210hp (3/9,6/9) | `tmove 1 0` — (1,0-2,0) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 124 HP; Enemy cast BOUNTY HUNTER: TONIC SWIG; Enemy healed 28 HP |
| 329 | 14 | `combat` | 330/390hp +51shd 28atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 2/10), [2]QUICK DRAW(T2 1/10) | [1]*BOUNTY HUNTER 112/210hp (3/9,0/9) | `tmove 1 0` — (2,3-2,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 112 dmg; KO'd BOUNTY HUNTER; Cleared Lv 14 -> bounty_draft |
| 330 | 14 | `bounty_draft` | 330/390hp +51shd 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 8/10), [2]QUICK DRAW(T2 7/10) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 15 (HP 330->420) |
| 331 | 15 | `combat` | 420/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 4` — (3,4-4,4) 3C +3cactus | Took 23 dmg |
| 332 | 15 | `combat` | 397/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 14` — (4,5-5,5) 3S +3star | Enemy cast DYNAMITE KID: TNT TOSS; Took 25 dmg |
| 333 | 15 | `combat` | 372/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 3/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (8/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 4` — (4,3-5,3) 4D +TURN | +1 EXTRA TURN |
| 334 | 15 | `combat` | 372/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 6/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (8/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 7` — (4,6-5,6) 3S +3star | Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY; Took 34 dmg |
| 335 | 15 | `combat` | 338/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 9/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 0` — [target 1] (0,6-1,6) 3S FIRE:QUICK_DRAW | Targeted [1] DYNAMITE KID; Cast QUICK DRAW; Dealt 59 dmg; +1 EXTRA TURN |
| 336 | 15 | `combat` | 338/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 2/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]*DYNAMITE KID 124/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 0` — (0,4-1,4) 3X ~28dmg | Dealt 28 dmg |
| 337 | 15 | `combat` | 338/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 2/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,0/10) · [1]*DYNAMITE KID 96/183hp (6/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 0` — (1,1-1,2) 3X ~28dmg | Dealt 28 dmg |
| 338 | 15 | `combat` | 338/420hp 28atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 2/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,7/10) · [1]*DYNAMITE KID 68/183hp (6/8) · [2]RATTLER BANDIT 176/176hp (7/8) | `move 0` — (0,3-0,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg; Enemy cast EL DIABLO - BANDIT BOSS: DIABLO CURSE, DYNAMITE KID: TNT TOSS, RATTLER BANDIT: VENOM SHOT, EL DIABLO - BANDIT BOSS: DUAL VOLLEY; Took 126 dmg |
| 339 | 15 | `combat` | 212/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 2/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]*DYNAMITE KID 1/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 3` — (2,4-2,5) 3S+3T +3star | Took 23 dmg |
| 340 | 15 | `combat` | 189/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 5/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]*DYNAMITE KID 1/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 3` — (3,4-4,4) 4C +TURN +4cactus | +1 EXTRA TURN |
| 341 | 15 | `combat` | 189/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10), [2]QUICK DRAW(T2 5/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]*DYNAMITE KID 1/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 7` — (4,3-4,4) 4D+3G +TURN +3gold | +1 EXTRA TURN |
| 342 | 15 | `combat` | 189/420hp 28atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 7/10), [2]QUICK DRAW(T2 5/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]*DYNAMITE KID 1/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 3` — (4,2-4,3) 4T +TURN | Cast SNAP SHOT, TAKE COVER; Dealt 1 dmg; Healed 134 HP; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 343 | 15 | `combat` | 323/420hp +51shd 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 5/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 2 2` — [target 2] (2,1-3,1) 3S +3star | Targeted [2] RATTLER BANDIT; Blocked 24 dmg |
| 344 | 15 | `combat` | 323/420hp +27shd 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 8/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [2]*RATTLER BANDIT 176/176hp (0/8) | `tmove 2 1` — (3,4-4,4) 3C +3cactus | Took 25 dmg (27 blocked) |
| 345 | 15 | `combat` | 298/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 8/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,0/10) · [2]*RATTLER BANDIT 176/176hp (0/8) | `tmove 2 2` — (3,3-4,3) 3S FIRE:QUICK_DRAW | Cast SNAP SHOT, QUICK DRAW; Dealt 126 dmg; +1 EXTRA TURN |
| 346 | 15 | `combat` | 298/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 1/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,0/10) · [2]*RATTLER BANDIT 50/176hp (0/8) | `tmove 2 0` — (0,5-0,6) 3T | (0,5-0,6) 3T |
| 347 | 15 | `combat` | 298/420hp 28atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 1/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,3/10) · [2]*RATTLER BANDIT 50/176hp (3/8) | `tmove 2 1` — (1,6-1,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 50 dmg; KO'd RATTLER BANDIT; Took 41 dmg |
| 348 | 15 | `combat` | 257/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 1/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (6/9,3/10) | `tmove 0 0` — (0,5-0,6) 3T | (0,5-0,6) 3T |
| 349 | 15 | `combat` | 257/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 1/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (6/9,6/10) | `tmove 0 0` — (0,4-1,4) 3X ~28dmg | Dealt 28 dmg |
| 350 | 15 | `combat` | 257/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 1/10) | [0]*EL DIABLO - BANDIT BOSS 478/506hp (6/9,6/10) | `tmove 0 0` — (3,4-4,4) 3G +3gold | Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY; Took 34 dmg |
| 351 | 15 | `combat` | 223/420hp 28atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 1/10) | [0]*EL DIABLO - BANDIT BOSS 478/506hp (0/9,6/10) | `tmove 0 5` — (3,5-4,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg; Took 84 dmg |
| 352 | 15 | `combat` | 139/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 1/10) | [0]*EL DIABLO - BANDIT BOSS 411/506hp (0/9,6/10) | `tmove 0 2` — (5,2-5,3) 3S +3star | (5,2-5,3) 3S +3star |
| 353 | 15 | `combat` | 139/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 4/10) | [0]*EL DIABLO - BANDIT BOSS 411/506hp (0/9,9/10) | `tmove 0 1` — (3,3-4,3) 3C +3cactus | (3,3-4,3) 3C +3cactus |
| 354 | 15 | `combat` | 139/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 4/10) | [0]*EL DIABLO - BANDIT BOSS 411/506hp (3/9,9/10) | `tmove 0 1` — (0,5-0,6) 3X ~28dmg | Dealt 28 dmg |
| 355 | 15 | `combat` | 139/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 4/10) | [0]*EL DIABLO - BANDIT BOSS 383/506hp (3/9,9/10) | `move 1` — (0,5-1,5) 5C +TURN FIRE:TAKE_COVER | Cast TAKE COVER; Healed 134 HP; +1 EXTRA TURN |
| 356 | 15 | `combat` | 273/420hp +51shd 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10), [2]QUICK DRAW(T2 4/10) | [0]*EL DIABLO - BANDIT BOSS 383/506hp (3/9,9/10) | `tmove 0 4` — (3,5-3,6) 3T | Blocked 29 dmg |
| 357 | 15 | `combat` | 273/420hp +22shd 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10), [2]QUICK DRAW(T2 4/10) | [0]*EL DIABLO - BANDIT BOSS 383/506hp (3/9,9/10) | `move 3` — (2,6-3,6) 3S +3star | Took 7 dmg (22 blocked) |
| 358 | 15 | `combat` | 266/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10), [2]QUICK DRAW(T2 7/10) | [0]*EL DIABLO - BANDIT BOSS 383/506hp (3/9,9/10) | `tmove 0 2` — (2,4-3,4) 3C +3cactus | (2,4-3,4) 3C +3cactus |
| 359 | 15 | `combat` | 266/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 7/10) | [0]*EL DIABLO - BANDIT BOSS 383/506hp (6/9,9/10) | `move 2` — (2,3-2,4) 3T | Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY; Took 34 dmg |
| 360 | 15 | `combat` | 232/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 7/10) | [0]*EL DIABLO - BANDIT BOSS 383/506hp (0/9,9/10) | `tmove 0 2` — (1,7-2,7) 3T | Took 58 dmg |
| 361 | 15 | `combat` | 174/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 7/10) | [0]*EL DIABLO - BANDIT BOSS 383/506hp (0/9,9/10) | `tmove 0 4` — (2,4-2,5) 5S +TURN FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 59 dmg; +1 EXTRA TURN |
| 362 | 15 | `combat` | 174/420hp 28atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 2/10) | [0]*EL DIABLO - BANDIT BOSS 324/506hp (0/9,9/10) | `move 5` — (3,5-4,5) 3X ~28dmg | Dealt 28 dmg; +1 EXTRA TURN |
| 363 | 15 | `combat` | 174/420hp 28atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 2/10) | [0]*EL DIABLO - BANDIT BOSS 296/506hp (0/9,9/10) | `tmove 0 1` — (3,6-3,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg; Took 29 dmg |
| 364 | 15 | `combat` | 145/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 2/10) | [0]*EL DIABLO - BANDIT BOSS 229/506hp (0/9,9/10) | `tmove 0 0` — (0,2-1,2) 3C +3cactus | Enemy cast EL DIABLO - BANDIT BOSS: DIABLO CURSE; Took 22 dmg; Enemy healed 32 HP |
| 365 | 15 | `combat` | 123/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10), [2]QUICK DRAW(T2 2/10) | [0]*EL DIABLO - BANDIT BOSS 261/506hp (0/9,0/10) | `move 0` — (1,0-1,1) 3T | Took 29 dmg |
| 366 | 15 | `combat` | 94/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10), [2]QUICK DRAW(T2 5/10) | [0]*EL DIABLO - BANDIT BOSS 261/506hp (3/9,0/10) | `move 1` — (0,2-1,2) 4G+3S +TURN +4gold +3star | +1 EXTRA TURN |
| 367 | 15 | `combat` | 94/420hp 28atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 7/10), [2]QUICK DRAW(T2 8/10) | [0]*EL DIABLO - BANDIT BOSS 261/506hp (3/9,0/10) | `move 1` — (1,0-2,0) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 59 dmg; +1 EXTRA TURN |
| 368 | 15 | `combat` | 94/420hp 28atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 7/10), [2]QUICK DRAW(T2 1/10) | [0]*EL DIABLO - BANDIT BOSS 202/506hp (3/9,0/10) | `move 0` — (2,1-3,1) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 134 HP |
| 369 | 15 | `combat` | 228/420hp +51shd 28atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 1/10) | [0]*EL DIABLO - BANDIT BOSS 202/506hp (6/9,0/10) | `move 7` — (4,5-5,5) 4D +TURN | +1 EXTRA TURN |
| 370 | 15 | `combat` | 228/420hp +51shd 28atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 1/10) | [0]*EL DIABLO - BANDIT BOSS 202/506hp (6/9,0/10) | `move 6` — (5,2-5,3) 3C +3cactus | Blocked 29 dmg |
| 371 | 15 | `combat` | 228/420hp +22shd 28atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 1/10) | [0]*EL DIABLO - BANDIT BOSS 202/506hp (6/9,0/10) | `move 4` — (3,1-4,1) 4T +TURN | +1 EXTRA TURN |
| 372 | 15 | `combat` | 228/420hp +22shd 28atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 1/10) | [0]*EL DIABLO - BANDIT BOSS 202/506hp (6/9,0/10) | `tmove 0 6` — (4,0-4,1) 3G+3S FIRE:SNAP_SHOT +3star | Cast SNAP SHOT; Dealt 67 dmg; Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY; Took 41 dmg (22 blocked) |
| 373 | 15 | `combat` | 187/420hp 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 4/10) | [0]*EL DIABLO - BANDIT BOSS 135/506hp (0/9,0/10) | `tmove 0 4` — (4,2-5,2) 3S +3star | (4,2-5,2) 3S +3star |
| 374 | 15 | `combat` | 187/420hp 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 7/10) | [0]*EL DIABLO - BANDIT BOSS 135/506hp (0/9,7/10) | `move 0` — (0,3-1,3) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 59 dmg; +1 EXTRA TURN |
| 375 | 15 | `combat` | 187/420hp 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 76/506hp (0/9,7/10) | `tmove 0 6` — (5,3-6,3) 3C +3cactus | Enemy cast EL DIABLO - BANDIT BOSS: DIABLO CURSE; Took 22 dmg; Enemy healed 32 HP |
| 376 | 15 | `combat` | 165/420hp 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 108/506hp (0/9,0/10) | `move 7` — (3,5-3,6) 4G +TURN +4gold | +1 EXTRA TURN |
| 377 | 15 | `combat` | 165/420hp 28atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 108/506hp (0/9,0/10) | `tmove 0 3` — (2,5-3,5) 4X ~41dmg +TURN | Dealt 41 dmg; +1 EXTRA TURN |
| 378 | 15 | `combat` | 165/420hp 28atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 67/506hp (0/9,0/10) | `move 0` — (1,2-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg; KO'd EL DIABLO - BANDIT BOSS; Cleared Lv 15 -> VICTORY! |

<details>
<summary>Board States & Raw JSON Replies by Turn (378 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":5} -> move 5 | tok=892p(512c)+5o 580ms
  r0:CCSDXXCC r1:XCSCXTGT r2:GSXSTCXG r3:XDTDTXDD r4:CGSXSDCC r5:CCXSXTDD r6:STCCGCTG
#002 Lv01 T02 [combat] reply={"m":0} -> move 0 | tok=933p(384c)+5o 412ms
  r0:DTTXXTCC r1:XCXGCTGT r2:GSSDXCXG r3:XDSCXXDD r4:CGXSTDCC r5:CCTDTTDD r6:STCCGCTG
#003 Lv01 T03 [combat] reply={"m":3} -> move 3 | tok=903p(384c)+5o 400ms
  r0:DTDCXXGC r1:XCTGTTCT r2:GSSDCTGG r3:XDSCXCDD r4:CGXSTDCC r5:CCTDTTDD r6:STCCGCTG
#004 Lv01 T04 [combat] reply={"m":3} -> move 3 | tok=881p(384c)+5o 560ms
  r0:DTDCXTXG r1:XCTGTSTD r2:GSSDCDDG r3:XDSCDGGX r4:CGXSTTCT r5:CCTDTXGG r6:STCCGCTG
#005 Lv01 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=863p(384c)+9o 591ms
  r0:DTDSCCDG r1:XCTCXTXD r2:GSSGTSTG r3:XDSCCGGX r4:CGXSTTCT r5:CCTDTXGG r6:STCCGCTG
#006 Lv01 T06 [combat] reply={"m":5} -> move 5 | tok=859p(384c)+5o 442ms
  r0:DTDSCSCD r1:XCTCCGGT r2:GSSGXCCG r3:XDSCTTDD r4:CGXSCSCX r5:CCTDTXGG r6:STCCGCTG
#007 Lv01 T07 [combat] reply={"m":0} -> move 0 | tok=831p(384c)+5o 488ms
  r0:DSGDSSCD r1:XTTSCGGT r2:GSCGXCCG r3:XDDCTTDD r4:CGTXCSCX r5:CCTDTXGG r6:STCCGCTG
#008 Lv01 T08 [combat] reply={"m":0} -> move 0 | tok=802p(384c)+5o 398ms
  r0:DSTDCSTD r1:XTGCXXGD r2:GSTDDGCT r3:XDCGXTDD r4:CGDCTSCX r5:CCTXCXGG r6:STTDTGTG
#009 Lv01 T09 [combat] reply={"m":0} -> move 0 | tok=817p(384c)+5o 374ms
  r0:DSGSSDTD r1:XGCDCSGD r2:GSTDDGCT r3:XDCGXTDD r4:CGDCTSCX r5:CCTXCXGG r6:STTDTGTG
#010 Lv01 T10 [combat] reply={"m":0} -> move 0 | tok=805p(384c)+5o 506ms
  r0:DTSGTDTD r1:XTCDCSGD r2:SCTDDGCT r3:XDCGXTDD r4:CGDCTSCX r5:CCTXCXGG r6:STTDTGTG
#011 Lv01 T11 [combat] reply={"m":1} -> move 1 | tok=864p(384c)+5o 498ms
  r0:TDTTDDTD r1:DTSCTSGD r2:XXCDCGCT r3:XDSGXTDD r4:CGDCTSCX r5:CCTXCXGG r6:STTDTGTG
#012 Lv01 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=819p(384c)+9o 398ms
  r0:GGXTDDTD r1:DDSCTSGD r2:XXCDCGCT r3:XDSGXTDD r4:CGDCTSCX r5:CCTXCXGG r6:STTDTGTG
#013 Lv01 T13 [combat] reply={"m":3} -> move 3 | tok=858p(384c)+5o 386ms
  r0:GGTDSXGT r1:DDXTTSGD r2:XXSDTGCT r3:XDSGXTDD r4:CGDCTSCX r5:CCTXCXGG r6:STTDTGTG
#014 Lv01 T14 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=828p(384c)+9o 713ms
  r0:GGTDTXGT r1:DDXTSSGD r2:XXSDDGCT r3:XDSGTXDD r4:CGDCSSCX r5:CCTXCXGG r6:STTDTGTG
#015 Lv01 T14 [bounty_draft] reply={"p":0} -> pick 0 | tok=706p(384c)+5o 488ms
#016 Lv02 T01 [combat] reply={"m":7} -> move 7 | tok=910p(384c)+5o 399ms
  r0:XGXTXCSX r1:GTGSGDGD r2:CGGXXCCX r3:SCXCDGCG r4:CCSCCXXT r5:XGSDGTXT r6:TGXTCSCG
#017 Lv02 T02 [combat] reply={"m":4} -> move 4 | tok=872p(384c)+5o 491ms
  r0:XTSGGCSX r1:GGXTXDGD r2:CGGSGCCX r3:SCGCDGCG r4:CCSCCXXT r5:XGSDGTXT r6:TGXTCSCG
#018 Lv02 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=773p(384c)+9o 534ms
  r0:XTCXGCSX r1:GGSGXDGD r2:GCXTSCCX r3:SSGCDGCG r4:CTSCCXXT r5:XGSDGTXT r6:TGXTCSCG
#019 Lv02 T04 [combat] reply={"m":0} -> move 0 | tok=774p(384c)+5o 472ms
  r0:TSXXCCSX r1:XTSXGDGD r2:GCDSXCCX r3:SGDTSGCG r4:CTTCDXXT r5:XGXDGTXT r6:TGXTCSCG
#020 Lv02 T05 [combat] reply={"m":0} -> move 0 | tok=801p(384c)+5o 537ms
  r0:TSTGXCSX r1:XTXSCDGD r2:GCDXGCCX r3:SGDTSGCG r4:CTTCDXXT r5:XGXDGTXT r6:TGXTCSCG
#021 Lv02 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=756p(384c)+9o 444ms
  r0:XDCGXGSX r1:XSXSDTGD r2:GCDXGDCX r3:SGDTSGCG r4:CTTCDXXT r5:XGXDGTXT r6:TGXTCSCG
#022 Lv02 T07 [combat] reply={"m":3} -> move 3 | tok=828p(384c)+5o 698ms
  r0:GXTGXGSX r1:XCCSDTGD r2:XSXXGDCX r3:GDDTSGCG r4:SDDCDXXT r5:CSTDGTXT r6:XCXXCSCG
#023 Lv02 T08 [combat] reply={"m":1} -> move 1 | tok=848p(384c)+5o 401ms
  r0:GSGXGGSX r1:XXTGXTGD r2:XCCSDDCX r3:GSXXGGCG r4:SDDTSXXT r5:CSTCGTXT r6:XCXXCSCG
#024 Lv02 T08 [bounty_draft] reply={"p":1} -> pick 1 | tok=705p(384c)+5o 407ms
#025 Lv03 T01 [combat] reply={"m":5} -> move 5 | tok=1077p(512c)+5o 488ms
  r0:CXGXSCXD r1:XTSTGXTC r2:GSGGCTXT r3:GGDSDGTT r4:XXGDSGCX r5:CTXSGSCX r6:CGGXSDDG
#026 Lv03 T02 [combat] reply={"m":13} -> move 13 | tok=987p(384c)+5o 399ms
  r0:DGDTSCXD r1:CXGXGXTC r2:XTSTCTXT r3:GSDSDGTT r4:XXGDSGCX r5:CTXSGSCX r6:CGGXSDDG
#027 Lv03 T03 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=867p(384c)+9o 570ms
  r0:XCXTGGTT r1:DGDXCDST r2:CXGTCCXC r3:XTSSTDXT r4:GSDDSCTX r5:CTGSGXCX r6:CGGXCTCG
#028 Lv03 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=893p(512c)+9o 434ms
  r0:XXDXGGTS r1:DCXTCDSS r2:CGDXCCXC r3:XXGTTDTT r4:GTDDSCTT r5:CTGSGXCC r6:CGGXCTCG
#029 Lv03 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=854p(512c)+9o 518ms
  r0:XSXDGGTS r1:DCDTCDSS r2:CGDXCCXC r3:XXGTTDTT r4:GTDDSCTT r5:CTGSGXCC r6:CGGXCTCG
#030 Lv03 T06 [combat] reply={"m":3} -> move 3 | tok=889p(384c)+5o 647ms
  r0:XSDCTGTS r1:DCSDGDSS r2:CGGTCCXC r3:XXTXCDTT r4:GTGTTCTT r5:CTCDGXCC r6:CGXXCTCG
#031 Lv03 T07 [combat] reply={"m":3} -> move 3 | tok=905p(384c)+5o 445ms
  r0:XSTTSGTS r1:DSDCTDSS r2:CCSDGCXC r3:XGGTCDTT r4:GXGXCCTT r5:CTCDGXCC r6:CGXXCTCG
#032 Lv03 T08 [combat] reply={"m":2} -> move 2 | tok=833p(384c)+5o 467ms
  r0:DCXTSGTS r1:DCXCTDSS r2:TSTDGCXC r3:CSDTCDTT r4:TCSGCCTT r5:XTCDGXCC r6:DGXXCTCG
#033 Lv03 T09 [combat] reply={"m":4} -> move 4 | tok=863p(384c)+5o 395ms
  r0:DDXTSGDS r1:DGXCTDXS r2:TSTDGCGC r3:CCDTCDTT r4:TCCGCTST r5:XTCDGXXC r6:DGXXCTTG
#034 Lv03 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=768p(384c)+9o 415ms
  r0:DSXTSCTT r1:DXXCTGDS r2:TSTDGDXS r3:CDDTCCGC r4:TGCGCDST r5:XSTDGXXC r6:DGXXCTTG
#035 Lv03 T11 [combat] reply={"m":0} -> move 0 | tok=790p(384c)+5o 529ms
  r0:DDTCSGTT r1:DSXCSCDS r2:TXXTTGXS r3:CSTTGDGC r4:TGCGCDST r5:XSTDGXXC r6:DGXXCTTG
#036 Lv03 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=756p(384c)+9o 547ms
  r0:DDGTSGTT r1:DSTDCCDS r2:TXXDDGXS r3:CSXTXDGC r4:TGCCSDST r5:XSTDSXXC r6:DGXXCTTG
#037 Lv03 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=757p(384c)+9o 405ms
  r0:DDGTCXST r1:DSTDSGTS r2:TXXDCSDS r3:CSXTXGXC r4:TGCCSCST r5:XSTDSXXC r6:DGXXCTTG
#038 Lv03 T14 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=760p(384c)+9o 395ms
  r0:DDGTCXTD r1:DSTDSGTC r2:TXXDCSDD r3:CSXTXGXD r4:TGCCSCST r5:XSTDSXXC r6:DGXXCTTG
#039 Lv03 T15 [combat] reply={"m":3} -> move 3 | tok=822p(384c)+5o 400ms
  r0:DDXXGXTX r1:DSGTCGTG r2:TXTDSSDG r3:CSXDCGXC r4:TGXTXSST r5:XSTDSXXC r6:DGXXCTTG
#040 Lv03 T16 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=830p(384c)+9o 497ms
  r0:DDXGSGCX r1:DSGXSCCG r2:TXTDGXDG r3:CSXDCGCC r4:TGXTSSDT r5:XSTDCGXC r6:DGXXCTTG
#041 Lv03 T17 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=776p(384c)+9o 495ms
  r0:DDXGSDXD r1:DSCXSGCX r2:TXGDGCCG r3:CSXDGXDG r4:TGGTSSDT r5:XSTDCGXC r6:DGTXCTTG
#042 Lv03 T18 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=833p(384c)+9o 490ms
  r0:DDXDTDXD r1:DSCTSSCX r2:TXGSDCCG r3:CSXGSXDG r4:TGGXSSDT r5:XSTTCGXC r6:DGTXCTTG
#043 Lv03 T19 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=819p(384c)+9o 424ms
  r0:DDXDXDXD r1:DSCTSSCX r2:TXGDDCCG r3:CSXGXXDG r4:TGGXTSDT r5:XSTTCGXC r6:DGTXCTTG
#044 Lv03 T19 [bounty_draft] reply={"p":2} -> pick 2 | tok=695p(384c)+5o 473ms
#045 Lv04 T01 [combat] reply={"m":11} -> move 11 | tok=1029p(384c)+5o 496ms
  r0:SDDTTDGG r1:SSCTSGGS r2:DGCGDXST r3:GTDDSDGT r4:GGDGGTXG r5:DDCXGCDS r6:TCDGTGGC
#046 Lv04 T02 [combat] reply={"m":10} -> move 10 | tok=992p(384c)+5o 508ms
  r0:GSDTTDGG r1:DXGTSGGS r2:XDXGDXST r3:GSXDSDGT r4:DGDGGTXG r5:GTCXGCDS r6:TCDGTGGC
#047 Lv04 T03 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=943p(384c)+9o 478ms
  r0:GSDTDCDG r1:DXGTGDGS r2:XDXGDGGT r3:GSXDTXST r4:DGDGSDGG r5:GTCXDTXS r6:TCDTSCDC
#048 Lv04 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=875p(384c)+9o 401ms
  r0:GSDTGTTG r1:DXGTDCDS r2:XDXCDDGT r3:GSXDTXST r4:DGDGSDGG r5:GTCXDTXS r6:TCDTSCDC
#049 Lv04 T05 [combat] reply={"m":1} -> move 1 | tok=882p(384c)+5o 374ms
  r0:GSGTGTTG r1:DGXTDCDS r2:XDXCDDGT r3:GSDDTXST r4:DGSGSDGG r5:GTXXDTXS r6:TCCTSCDC
#050 Lv04 T06 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=873p(384c)+9o 516ms
  r0:XDSGXCDG r1:DCCDDCDS r2:XGXTDDGT r3:GTXCTXST r4:DGSGSDGG r5:GTXXDTXS r6:TCCTSCDC
#051 Lv04 T07 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=813p(384c)+9o 489ms
  r0:XDSXCSGG r1:DCCGXCDS r2:XGXTDCGT r3:GTXCTXST r4:DGSGSDGG r5:GTXXDTXS r6:TCCTSCDC
#052 Lv04 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=796p(384c)+9o 402ms
  r0:XDTXDSGG r1:DCSXCCDS r2:XGSGXCGT r3:GTXCDXST r4:DGCGSDGG r5:GTSXDTXS r6:TCCTSCDC
#053 Lv04 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=775p(384c)+9o 496ms
  r0:XXTXDSGG r1:DGSGCCDS r2:XTSSGCGT r3:TDXCDXST r4:DCCGSDGG r5:GTSXDTXS r6:TCCTSCDC
#054 Lv04 T10 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=777p(384c)+9o 404ms
  r0:TCDTSSGG r1:DGSGGCDS r2:XTSSDCGT r3:TDXCDXST r4:DCCGCSGG r5:GTSXGTXS r6:TCCTSCDC
#055 Lv04 T11 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=831p(384c)+9o 405ms
  r0:TGSSCSGG r1:DCDTSCDS r2:XGSGGCGT r3:TTSSDXST r4:DDXGDSGG r5:GTSXGTXS r6:TCCTSCDC
#056 Lv04 T12 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=824p(384c)+9o 495ms
  r0:TGCCSSGG r1:DCDTCCDS r2:XGSGGCGT r3:TTSSDXST r4:DDXGDSGG r5:GTSXGTXS r6:TCCTSCDC
#057 Lv04 T13 [combat] reply={"m":2} -> move 2 | tok=831p(384c)+5o 468ms
  r0:SSXSDCSG r1:TGDCCXGS r2:DCXTSSDT r3:XGDSDXST r4:TTCGDSGG r5:GTXXGTXS r6:TCCTSCDC
#058 Lv04 T14 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=831p(384c)+9o 396ms
  r0:SSXCDCGG r1:TGDSDCGG r2:DCXCCXDT r3:XGDTDXST r4:TTCGDSGG r5:GTXXGTXS r6:TCCTSCDC
#059 Lv04 T15 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=836p(384c)+9o 440ms
  r0:SXSGDCGG r1:TGDCSCGG r2:DTGSSXDT r3:XSXCCXST r4:TDCTDSGG r5:GGDGGTXS r6:CGGTSCDC
#060 Lv04 T16 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=823p(384c)+9o 467ms
  r0:CSGSCCGG r1:SXSGDCGG r2:TGDCSXDT r3:DTGSSXST r4:XSXCCSGG r5:TDCTDTXS r6:CGDTSCDC
#061 Lv04 T17 [combat] reply={"m":0} -> move 0 | tok=960p(384c)+5o 480ms
  r0:CSGDXGSG r1:SXSSCCGG r2:TGDGDCGT r3:DTGCSXDT r4:XSXCCXGG r5:TDCTDTXS r6:CGDTSCDC
#062 Lv04 T18 [combat] reply={"t":1,"m":14} -> tmove 1 14 | tok=1026p(384c)+9o 403ms
  r0:TDTGXGSG r1:CXGDCCGG r2:TGDGDCGT r3:DTGCSXDT r4:XSXCCXGG r5:TDCTDTXS r6:CGDTSCDC
#063 Lv04 T18 [bounty_draft] reply={"p":0} -> pick 0 | tok=703p(384c)+5o 512ms
#064 Lv05 T01 [combat] reply={"m":8} -> move 8 | tok=933p(512c)+5o 476ms
  r0:TCSXXGTX r1:XSTSGSCS r2:XCCXSXDC r3:CTXGXCGS r4:GGDGTTXT r5:TGTCGXTC r6:XXGSDXSD
#065 Lv05 T02 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=963p(384c)+9o 558ms
  r0:TCSXSSXG r1:XSTSXGTX r2:XCCXGSCS r3:CTXGSXDC r4:GGDGXCGS r5:TGTCGXXC r6:XXGSDXSD
#066 Lv05 T03 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=965p(384c)+9o 454ms
  r0:TCSXSCXG r1:XSTSXSTX r2:XCCXGCCS r3:CTXGSDDC r4:GGDGCSGS r5:TGTCGGXC r6:XXGSDSSD
#067 Lv05 T04 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=885p(384c)+9o 526ms
  r0:TSCCXTCT r1:XCXDSTXG r2:XSTSDCTX r3:CTXGSDDS r4:GGDSCSGS r5:TGTCGGXC r6:XXGSDSSD
#068 Lv05 T05 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=899p(384c)+9o 463ms
  r0:TSCCXCCT r1:XCXDGDXG r2:XSTSXTCX r3:CTXGSTXS r4:GGDSDCTS r5:TGTCSDDC r6:XXGDCSXD
#069 Lv05 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=842p(384c)+9o 531ms
  r0:TSDXTCDT r1:XCCTXDXG r2:XSXGGTSC r3:CTTSXTCS r4:GGXGGCTS r5:TGTXSDDC r6:XXGDCSXD
#070 Lv05 T07 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=889p(384c)+9o 446ms
  r0:TSDXTCST r1:XCCTDCDX r2:XSXGGTCC r3:CTTSXTCT r4:GGXGGCTG r5:TGTXSDDC r6:XXGDCSXD
#071 Lv05 T08 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=887p(384c)+9o 495ms
  r0:TSXTDSXX r1:XCDCCSSD r2:XSCTDTDX r3:CTTSXXST r4:GGXGGXDG r5:TGTXSDDC r6:XXGDCSXD
#072 Lv05 T09 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=905p(384c)+9o 443ms
  r0:TDGXSSXX r1:XSXDDSSD r2:XSDSDTDX r3:CTTSXXST r4:GGXGGXDG r5:TGTXSDDC r6:XXGDCSXD
#073 Lv05 T10 [combat] reply={"m":3} -> move 3 | tok=913p(384c)+5o 450ms
  r0:TDGXDCSX r1:XSGDSSCD r2:XSDSDSTX r3:CTTSDTXT r4:GGXGGXSG r5:TGTXSDDC r6:XXGDCSSX
#074 Lv05 T11 [combat] reply={"m":7} -> move 7 | tok=900p(384c)+5o 423ms
  r0:TDGDSCSX r1:XSGTDSCD r2:XSDTGSTX r3:CTTXCTXT r4:GGXGGXSG r5:TGTXSDDC r6:XXGDCSSX
#075 Lv05 T12 [combat] reply={"m":7} -> move 7 | tok=880p(384c)+5o 397ms
  r0:TDGTSCSX r1:TSTGSSCD r2:XGSTDSTX r3:XDXCCTXT r4:CSGTGXSG r5:GSDDSDDC r6:XXGDCSSX
#076 Lv05 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=792p(384c)+9o 394ms
  r0:TDGDTGGX r1:TSTTCDSD r2:XGTGSCCX r3:XDXCDSTT r4:CSGTCTXG r5:GSDSGXSC r6:XXGDCSSX
#077 Lv05 T14 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=791p(384c)+9o 483ms
  r0:TDSDXGGX r1:TSTDCDSD r2:XTGGSCCX r3:XDXCDSTT r4:CSGTCTXG r5:GSDSGXSC r6:XXGDCSSX
#078 Lv05 T15 [combat] reply={"m":2} -> move 2 | tok=811p(384c)+5o 425ms
  r0:CCGDXTCS r1:TDSDCGGX r2:XSGGSDSD r3:XDXCDCCX r4:CSGTCSXG r5:GSDSGXSC r6:XXGDCSSX
#079 Lv05 T16 [combat] reply={"m":4} -> move 4 | tok=831p(384c)+5o 499ms
  r0:CCGXGDSS r1:TDSDXTCX r2:XSGDCGGD r3:XDXGSDSX r4:CSGTDSXG r5:GSDSGXSC r6:XXGDCSSX
#080 Lv05 T17 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=766p(384c)+9o 466ms
  r0:CCGXGDCS r1:TDSDXTGX r2:XSGDCGCD r3:XDXGSDTX r4:CSGTDXSG r5:GSDSGXCC r6:XXGDCSGX
#081 Lv05 T18 [combat] reply={"m":3} -> move 3 | tok=837p(384c)+5o 422ms
  r0:CTXCGDCS r1:TDGXXTGX r2:XCSDCGCD r3:XTGDSDTX r4:CCXGDXSG r5:GDGTGXCC r6:XXGSCSGX
#082 Lv05 T19 [combat] reply={"m":3} -> move 3 | tok=811p(384c)+5o 468ms
  r0:CTCCGDCS r1:TDGXXTGX r2:XCGDCGCD r3:XTSDSDTX r4:CCXXDXSG r5:GDGTGXCC r6:XXSSCSGX
#083 Lv05 T20 [combat] reply={"m":2} -> move 2 | tok=930p(384c)+5o 393ms
  r0:CDGGTDCS r1:TTGTGTGX r2:XDSXGGCD r3:XTGXXDTX r4:CCGDCDSG r5:GDSDSXCC r6:XXGTGCGX
#084 Lv05 T21 [combat] reply={"m":0} -> move 0 | tok=870p(384c)+5o 439ms
  r0:CDTSCSTS r1:TTGCDTDX r2:XDSXCDGD r3:XTGXXSTX r4:CCGDCSSG r5:GDSDSXCC r6:XXGTGCGX
#085 Lv05 T22 [combat] reply={"m":8} -> move 8 | tok=885p(384c)+5o 476ms
  r0:CTSGCSTS r1:CDGSDTDX r2:SDSXCDGD r3:CTGXXSTX r4:CCGDCSSG r5:GDSDSXCC r6:XXGTGCGX
#086 Lv05 T23 [combat] reply={"m":7} -> move 7 | tok=855p(384c)+5o 491ms
  r0:DTSGCGTS r1:XDGSDXDX r2:DDSXCDGD r3:CTGXXSTX r4:SCGDCTSG r5:GDSDXDCC r6:XXGTGCGX
#087 Lv05 T24 [combat] reply={"m":1} -> move 1 | tok=900p(384c)+5o 487ms
  r0:DTSDXSST r1:XDGGCDTS r2:DDSSDGDX r3:CTGXCDGD r4:SCGDCSTX r5:GDSDXTSG r6:XXGTGDGX
#088 Lv05 T25 [combat] reply={"m":8} -> move 8 | tok=866p(384c)+5o 516ms
  r0:DTCDXGCS r1:XDXGCDTT r2:DDCSDGDX r3:CTSXCDGD r4:SCGDCSTX r5:GDSDXTSG r6:XXSTGDGX
#089 Lv05 T26 [combat] reply={"m":6} -> move 6 | tok=927p(384c)+5o 479ms
  r0:DTCDXGDX r1:XDTGCGCS r2:DDTSDCGX r3:CTCXCGGD r4:SCXDCSTX r5:GDCDXTSG r6:XXGTGDGX
#090 Lv05 T27 [combat] reply={"m":4} -> move 4 | tok=938p(384c)+5o 500ms
  r0:DTCDSGDX r1:XDTGTGCS r2:DDTSDDGX r3:CTCXDGGD r4:SCXDXSTX r5:GDCDXTSG r6:XXGTGDGX
#091 Lv05 T28 [combat] reply={"m":9} -> move 9 | tok=951p(384c)+5o 398ms
  r0:DTCDSCDX r1:XDTGTGCS r2:DDTSDGDX r3:CTCXDDGD r4:SCXDXSTX r5:GDCDXTSG r6:XXGTGDGX
#092 Lv05 T28 [power_draft] reply={"p":0} -> pick 0 | tok=735p(384c)+5o 386ms
#093 Lv06 T01 [combat] reply={"m":9} -> move 9 | tok=1044p(384c)+5o 514ms
  r0:SCDCTGCT r1:XSDGGTSS r2:GXTTXTCD r3:GXTXXSTX r4:CCXGCTSS r5:SXSXTTXS r6:DTCDTGXX
#094 Lv06 T02 [combat] reply={"m":6} -> move 6 | tok=979p(384c)+5o 496ms
  r0:SDXCTGCT r1:XGCGGTSS r2:STDTXTCD r3:XXDXXSTX r4:GSTGCTSS r5:GSTXTTXS r6:DTCDTGXX
#095 Lv06 T03 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=933p(384c)+9o 412ms
  r0:SDXCTSXS r1:XGCGGCCT r2:STDTXXCD r3:XXDXXDSX r4:GSTGCTSS r5:GSTXTGXS r6:DTCDTGXX
#096 Lv06 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=893p(384c)+9o 515ms
  r0:DCGCTXXS r1:SDCCTSCT r2:XGDGGCCD r3:STXDXDSX r4:GSCGCTSS r5:GSDXTGXS r6:DTCDTGXX
#097 Lv06 T05 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=937p(384c)+9o 463ms
  r0:CDCSGGDS r1:SCDTTSCT r2:XSDCTCCD r3:STXDXDSX r4:GSCGCTSS r5:GSDXTGXS r6:DTCDTGXX
#098 Lv06 T06 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=968p(384c)+9o 422ms
  r0:CDCSGGDS r1:SCDTTSCT r2:XXDCTCCD r3:TXXDXDSX r4:GDCGCTSS r5:GCDXTGXS r6:DTCDTGXX
#099 Lv06 T07 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=959p(384c)+9o 497ms
  r0:CSSXXDDS r1:CDSDXGCT r2:SGCTDSCD r3:XGDSDCSX r4:GDXGXCSS r5:GXCXSGXS r6:DTCDXGXX
#100 Lv06 T08 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=935p(384c)+9o 476ms
  r0:GSXCXDDS r1:TSGXXGCT r2:TDGDDSCD r3:CGCTDCSX r4:CXDSXCSS r5:SDCGSGXS r6:DTCDXGXX
#101 Lv06 T09 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=954p(384c)+9o 494ms
  r0:GSSXGGDT r1:TSGCXDDS r2:TDGDDGCT r3:CGCTDSCD r4:CXDSXCSX r5:SDCGSCSS r6:DTCDGGXS
#102 Lv06 T10 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=904p(384c)+9o 419ms
  r0:SGTTCSDT r1:GTXDGGDS r2:TSDXXDCT r3:TDSCDGCD r4:CGTDDSSX r5:CXSTXCSS r6:STGSSCXS
#103 Lv06 T10 [bounty_draft] reply={"p":0} -> pick 0 | tok=722p(384c)+5o 464ms
#104 Lv07 T01 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=999p(384c)+9o 402ms
  r0:DDGSSCGS r1:CSXXDCTD r2:DDCSGXSS r3:CGSTTGTS r4:XSGXSGSD r5:CDXGXSDD r6:CTGXSCCS
#105 Lv07 T02 [combat] reply={"m":2} -> move 2 | tok=1030p(384c)+5o 511ms
  r0:CSCDSCGS r1:DGTTDCTD r2:CDCXGXSS r3:CGGCTGTS r4:XSXXSGSD r5:CDCSXSDD r6:CTSTSCCS
#106 Lv07 T03 [combat] reply={"m":8,"t":0} -> tmove 0 8 | tok=1060p(384c)+9o 413ms
  r0:CSDDSCGS r1:DGCTGTTD r2:CDTDSTSS r3:CGCTDXTS r4:XSGXXDSD r5:CDCCTGDD r6:CTSTSDCS
#107 Lv07 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=963p(384c)+9o 474ms
  r0:CSDXXCXT r1:DGCTTDGC r2:CDTDSXDX r3:CGCTDGTG r4:XSGDGTSG r5:CDCCSGDS r6:CTSTSDCD
#108 Lv07 T05 [combat] reply={"m":2} -> move 2 | tok=885p(384c)+5o 386ms
  r0:SSDGDGCT r1:TGCTTDGC r2:GDTDSXDX r3:CGCTDGTG r4:DSGDGTSG r5:XDCCSGDS r6:CTSTSDCD
#109 Lv07 T06 [combat] reply={"m":8} -> move 8 | tok=972p(384c)+5o 436ms
  r0:SSDSDSGS r1:TGCDTGCT r2:GDDXSDGC r3:CGCGDXDX r4:DSGDGGTG r5:XDCCSTSG r6:CTSTSGCS
#110 Lv07 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=955p(384c)+9o 470ms
  r0:SSTXXSGS r1:TGDSDSCT r2:GDCDTGGC r3:CGDXSDDX r4:DSCDDXTG r5:XDCCSTSG r6:CTSTSGCS
#111 Lv07 T08 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=990p(384c)+9o 402ms
  r0:SSTXCGSS r1:TSDSDSGT r2:DTCDSSCC r3:CSDXTGGX r4:DSCDXXTG r5:XDCCDTSG r6:CTSTTGCS
#112 Lv07 T09 [combat] reply={"m":12} -> move 12 | tok=971p(384c)+5o 487ms
  r0:SCDGCDSS r1:TSGDXGGT r2:DSDXCSCC r3:CTGSDSGX r4:DSTDSGTG r5:XSDCTTSG r6:CTSTTGCS
#113 Lv07 T10 [combat] reply={"m":5} -> move 5 | tok=870p(384c)+5o 536ms
  r0:XGGXDDSS r1:SSCGCGGT r2:TGDDXSCC r3:CTGXCSGX r4:DGGSDGTG r5:XXTDSTSG r6:CTDCTGCS
#114 Lv07 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=841p(384c)+9o 463ms
  r0:CTTXDTSD r1:XGTGCDSS r2:TDSDXGGT r3:CTGXCSCC r4:DGCSDSTX r5:XXTDSTSG r6:CTDCTGCS
#115 Lv07 T12 [combat] reply={"m":4} -> move 4 | tok=899p(384c)+5o 479ms
  r0:CTTXSDTT r1:XGTGCTTD r2:TDSDXDDS r3:CTGXSGGT r4:DGCSDSTX r5:XXTDSTSG r6:CTDCTGCS
#116 Lv07 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=791p(384c)+9o 421ms
  r0:CTTXGXCT r1:XGTXSGXD r2:TDSGCDDS r3:CTGDXCGT r4:DGCXDGTX r5:XXTDSTSG r6:CTDCTGCS
#117 Lv07 T14 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=798p(384c)+9o 473ms
  r0:CTTXGXCC r1:XGTXSTCT r2:TDSGCSGS r3:CTGDXCGT r4:DGCXDGTX r5:XXTDSTSG r6:CTDCTGCS
#118 Lv07 T15 [combat] reply={"m":2} -> move 2 | tok=851p(384c)+5o 396ms
  r0:CTTGGXST r1:XGTDSXGC r2:TDSCCTGT r3:CTGXXCCT r4:DGCXXTCX r5:XXTGSTSG r6:CTDCTGCS
#119 Lv07 T16 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=912p(384c)+9o 407ms
  r0:CTTDSCGT r1:XGTCGXXC r2:TDSXDSXT r3:CTGXSXCT r4:DGCDTDXX r5:XXTGSXSG r6:CTDCTGGS
#120 Lv07 T17 [combat] reply={"m":0} -> move 0 | tok=832p(384c)+5o 377ms
  r0:CTTDSCGT r1:XGTCGXGC r2:TDSXDSDT r3:CTGXSCDT r4:DGCDTDGX r5:XXTGSXSG r6:CTDCTGGS
#121 Lv07 T18 [combat] reply={"m":1} -> move 1 | tok=838p(384c)+5o 395ms
  r0:CTTDSCCG r1:XGTCGXXS r2:TDSXDSXT r3:CTGXSCGC r4:DGCDTGGX r5:XXTGSXSG r6:CTDCTGGS
#122 Lv07 T19 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=822p(384c)+9o 512ms
  r0:CTTDSCGG r1:XGTCGXXS r2:TDSXDSXT r3:CTGXSCTC r4:DGCDTGCX r5:XXTGSXXS r6:CTDCTGXS
#123 Lv07 T19 [bounty_draft] reply={"p":1} -> pick 1 | tok=722p(384c)+5o 423ms
#124 Lv08 T01 [combat] reply={"m":0} -> move 0 | tok=920p(384c)+5o 371ms
  r0:XGCSDCXX r1:SDTXGTDX r2:XSXSCSCD r3:DCDCCSDC r4:STGXDCTC r5:SXCCTCGT r6:CDTCXDXS
#125 Lv08 T02 [combat] reply={"m":3} -> move 3 | tok=981p(384c)+5o 417ms
  r0:XGCSCSSC r1:SDTXGTSD r2:XSXSCSTG r3:DCDCCSXX r4:STGXDCTX r5:SXCCTCGT r6:CDTCXDXS
#126 Lv08 T03 [combat] reply={"m":5} -> move 5 | tok=937p(384c)+5o 490ms
  r0:XGCSCGSC r1:SDTXGXTD r2:XSXSCSTG r3:DCDCCDXX r4:STGXDCTX r5:SXCCTCGT r6:CDTCXDXS
#127 Lv08 T04 [combat] reply={"m":1} -> move 1 | tok=857p(384c)+5o 401ms
  r0:XGCSGTDC r1:SDTXDXTD r2:XSXSDSCG r3:DCDCGDSX r4:STGXDCXX r5:SXCCTCGT r6:CDTCXDXS
#128 Lv08 T05 [combat] reply={"m":0} -> move 0 | tok=937p(384c)+5o 496ms
  r0:XGCSTTDC r1:SDTXCXTD r2:XSXSXSCG r3:DCDCXGSX r4:STGXGCXX r5:SXCCTCGT r6:CDTCXDXS
#129 Lv08 T06 [combat] reply={"m":1} -> move 1 | tok=904p(384c)+5o 384ms
  r0:XGCSGCTC r1:SDTXDXDD r2:XSXSDSCG r3:DCDCTGSX r4:STGGCCXX r5:SXCCTCGT r6:CDTCXDXS
#130 Lv08 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=859p(384c)+9o 409ms
  r0:XGCGGSTC r1:SDTSGCDD r2:XSXXDXCG r3:DCDSDSSX r4:STGXTGXX r5:SXCSTCGT r6:CDTGXDXS
#131 Lv08 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=839p(384c)+9o 489ms
  r0:XGDTTCGX r1:SDCGGSTC r2:XSTSGCCG r3:DCDSDSSX r4:STGXTGXX r5:SXCSTCGT r6:CDTGXDXS
#132 Lv08 T09 [combat] reply={"m":4} -> move 4 | tok=882p(384c)+5o 513ms
  r0:XGDTTXCG r1:SDCGGCGX r2:XSTSGSTS r3:DCDSDSST r4:STGXTGXG r5:SXCSTCGT r6:CDTGXDXS
#133 Lv08 T10 [combat] reply={"m":2} -> move 2 | tok=959p(384c)+5o 457ms
  r0:XXCSSXCG r1:SCSGSXGX r2:XSCSTCTS r3:DCTXGSST r4:STDDTSXG r5:SXCXGCGT r6:CDTGXDXS
#134 Lv08 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=831p(384c)+9o 722ms
  r0:XXTSDXCG r1:SSGGSXGX r2:XSDTTCTS r3:DCTXGSST r4:STDDTSXG r5:SXCXGCGT r6:CDTGXDXS
#135 Lv08 T12 [combat] reply={"m":0} -> move 0 | tok=909p(384c)+5o 505ms
  r0:XXDCXSXG r1:SSCDSXCX r2:XSTSSXGS r3:DCDXDCTT r4:STDDTSXG r5:SXCXGCGT r6:CDTGXDXS
#136 Lv08 T13 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=865p(384c)+9o 497ms
  r0:DTTGTTXG r1:SSDGTTCX r2:XSXSGXGS r3:DCDXDCTT r4:STTDTSXG r5:SXCXGCGT r6:CDTGXDXS
#137 Lv08 T14 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=868p(384c)+9o 371ms
  r0:DTXTCGXG r1:SDGCXGCX r2:XGSSDTGS r3:DSDCGXTT r4:SCDTDCXG r5:SXCSDSGT r6:CDTGGCDS
#138 Lv08 T15 [combat] reply={"m":5} -> move 5 | tok=909p(384c)+5o 426ms
  r0:DTXTDDTT r1:SDGCSGXG r2:XGSSXGCX r3:DSDCDXGS r4:SCDTXCXG r5:SXCSGSGT r6:CDTGGCDS
#139 Lv08 T16 [combat] reply={"m":3} -> move 3 | tok=964p(384c)+5o 461ms
  r0:DTCGCCSD r1:SDXTCXXT r2:XGGCGGTG r3:DSDCXGCS r4:SCDTDCGG r5:SXCSGSGT r6:CDTGGCDS
#140 Lv08 T17 [combat] reply={"m":6} -> move 6 | tok=940p(384c)+5o 402ms
  r0:DSSCTSSD r1:STCGSCST r2:XDXTCGTG r3:DSDCXGCS r4:SCDTDCGG r5:SXCSGSGT r6:CDTGGCDS
#141 Lv08 T18 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=947p(384c)+9o 407ms
  r0:DSCCTDGS r1:STSGSGTD r2:XXDTGXGT r3:DSSCXDTG r4:SCCTDSSG r5:SXCSGXTT r6:CDTGGCDS
#142 Lv08 T19 [combat] reply={"m":6} -> move 6 | tok=990p(384c)+5o 383ms
  r0:XSTDTDGS r1:DCXCSGTD r2:SSTGGXGT r3:DSCSXDTG r4:SCSTDSSG r5:SXDSGXTT r6:CDTGGCDS
#143 Lv08 T20 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=900p(384c)+9o 412ms
  r0:SSTDTDGS r1:GCXCSGTD r2:DSTGGXGT r3:SDCSXDTG r4:XCSTDSSG r5:DXDSGXTT r6:CDTGGCDS
#144 Lv08 T21 [combat] reply={"m":5} -> move 5 | tok=896p(384c)+5o 481ms
  r0:SSTSXDDS r1:GCXDTDGD r2:DSTCSXTT r3:SDCSXDTG r4:XCSTDSSG r5:DXDSGXTT r6:CDTGGCDS
#145 Lv08 T22 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=855p(384c)+9o 415ms
  r0:SSTDSTCS r1:GCXSTDCD r2:DSTDXCXT r3:SDCCTDDG r4:XCSTDSGG r5:DXDSGXST r6:CDTGGCDS
#146 Lv08 T23 [combat] reply={"m":7} -> move 7 | tok=948p(384c)+5o 399ms
  r0:SCGXGXSS r1:SSTTSTCD r2:GTSXGDCT r3:SDCCSCXG r4:GXXDXSGG r5:DSGSGXST r6:CDTGGCDS
#147 Lv08 T24 [combat] reply={"m":1} -> move 1 | tok=938p(384c)+5o 522ms
  r0:GGDCTSTC r1:TCSGSCTD r2:SGGSCTCT r3:SDSTGTCG r4:GXCCSDXG r5:DSDCGCGT r6:CDTSGCDS
#148 Lv08 T25 [combat] reply={"m":2} -> move 2 | tok=929p(384c)+5o 434ms
  r0:TSTCTCSC r1:GGDGSCGD r2:TCSSCXGT r3:SGGTGSTG r4:SDSCSDXG r5:GXCCGCGT r6:CSTSGCDS
#149 Lv08 T26 [combat] reply={"m":1} -> move 1 | tok=909p(384c)+5o 407ms
  r0:TDDTTDSC r1:GDDGCGGD r2:TGTCTCGT r3:SCDTXSTG r4:SDSCSDXG r5:GXCCGCGT r6:CSTSGCDS
#150 Lv08 T27 [combat] reply={"m":11} -> move 11 | tok=988p(384c)+5o 400ms
  r0:TDTCGGSC r1:GDSTTDGD r2:TGDGTGGT r3:SCTTXSTG r4:SDSCSDXG r5:GXCCGCGT r6:CSTSGCDS
#151 Lv08 T28 [combat] reply={"m":9} -> move 9 | tok=979p(384c)+5o 413ms
  r0:TDCCTDGC r1:GDTCGDSD r2:TGSTTGGT r3:SCDGTSTG r4:SDTTXDXG r5:GXSCSGGT r6:CSTSGCDS
#152 Lv08 T29 [combat] reply={"m":5} -> move 5 | tok=943p(384c)+5o 393ms
  r0:TSTSCTDS r1:GGCCTXGC r2:TDTCGTGD r3:SGSTTCST r4:SCDGTSTG r5:GDTTXDXT r6:CXTCSCDS
#153 Lv08 T30 [combat] reply={"m":0,"t":1} -> tmove 1 0 | tok=796p(384c)+9o 488ms
  r0:TSTSTTDS r1:GGCCTXGC r2:TDTCSGGD r3:SGSTDCST r4:SCDGCSTG r5:GDTTXDXT r6:CXTCSCDS
#154 Lv08 T31 [combat] reply={"m":0} -> move 0 | tok=811p(384c)+5o 421ms
  r0:TSSTDXDX r1:GGCCTXGX r2:TDTCSGGC r3:SGSTDCSS r4:SCDGCSGC r5:GDTTXDXD r6:CXTCSCDS
#155 Lv08 T32 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=882p(384c)+9o 485ms
  r0:TSSTCTCD r1:GGCCXGTG r2:TDTCDGCX r3:SGSTDSCX r4:SCDGTXGC r5:GDTTSGXD r6:CXTCSCDS
#156 Lv08 T33 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=852p(384c)+9o 424ms
  r0:TSSGTSCD r1:GGCGSGTG r2:TDTCDGCX r3:SGSTDSCX r4:SCDGTXGC r5:GDTTSGXD r6:CXTCSCDS
#157 Lv08 T33 [bounty_draft] reply={"p":0} -> pick 0 | tok=728p(384c)+5o 457ms
#158 Lv09 T01 [combat] reply={"m":9} -> move 9 | tok=1001p(384c)+5o 397ms
  r0:XXDDGDSG r1:XDGSSDXX r2:DCDGTGXS r3:DTCXDGDX r4:TDCTCSCC r5:GTGSDSTX r6:XSTTDCSG
#159 Lv09 T02 [combat] reply={"m":1} -> move 1 | tok=960p(384c)+5o 404ms
  r0:DGDDGDSG r1:SDGSSDXX r2:XXDGTGXS r3:TXCXDGDX r4:SDCTCSCC r5:GCGSDSTX r6:XSTTDCSG
#160 Lv09 T03 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=914p(384c)+9o 402ms
  r0:XSXDGDSG r1:SGGSSDXX r2:XXDGTGXS r3:TXCXDGDX r4:SDCTCSCC r5:GCGSDSTX r6:XSTTDCSG
#161 Lv09 T04 [combat] reply={"m":2} -> move 2 | tok=937p(384c)+5o 388ms
  r0:XSXDGTCX r1:SGGSSDXG r2:XXDGTDCX r3:TXCXDGCS r4:SDCTSGSD r5:GCGSDSTX r6:XSTTDCSG
#162 Lv09 T05 [combat] reply={"m":5} -> move 5 | tok=907p(384c)+5o 400ms
  r0:XSXDGDCG r1:SGGSSXGT r2:XXDGTCCG r3:TXCXGTCS r4:SDCTSGSD r5:GCGSDSTX r6:XSTTDCSG
#163 Lv09 T06 [combat] reply={"m":0} -> move 0 | tok=895p(384c)+5o 386ms
  r0:XTTDCDCG r1:CDTSGXGT r2:DGXDSCCG r3:GTDTGTCS r4:SDGTTGSD r5:GGDSDSTX r6:XSTTDCSG
#164 Lv09 T07 [combat] reply={"m":0} -> move 0 | tok=905p(384c)+5o 402ms
  r0:XTTXCDSG r1:CDTDXXDT r2:DGXSCDSG r3:GTDDGXGS r4:SDGTSCSD r5:GGDSDSTX r6:XSTTDCSG
#165 Lv09 T08 [combat] reply={"m":0} -> move 0 | tok=906p(384c)+5o 496ms
  r0:XTTCGXSG r1:CDTDCSDT r2:DGXSCDSG r3:GTDDGXGS r4:SDGTSCSD r5:GGDSDSTX r6:XSTTDCSG
#166 Lv09 T09 [combat] reply={"m":8} -> move 8 | tok=944p(384c)+5o 445ms
  r0:DCDGSXSG r1:XTXDGSDT r2:CDGSDDSG r3:DGXDGXGS r4:GTDTSCSD r5:SDDSDSTX r6:XSTTDCSG
#167 Lv09 T10 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=926p(384c)+9o 440ms
  r0:CSXXCSSG r1:DTSSCXDT r2:XCGDDSSG r3:CTCTTDGS r4:GTCSSXSD r5:SDDTGCTX r6:XSTTGCSG
#168 Lv09 T11 [combat] reply={"m":4} -> move 4 | tok=963p(384c)+5o 403ms
  r0:CDSGTGSG r1:DSCSGSDT r2:XTDSTGSG r3:CGXTCGGS r4:GTDTXCSD r5:SDDCGXTX r6:XSTSGSSG
#169 Lv09 T12 [combat] reply={"m":1} -> move 1 | tok=996p(384c)+5o 503ms
  r0:CDSGTSSG r1:DSCSSTDT r2:XTDSTTSG r3:CGXTCSGS r4:GTDTXCSD r5:SDDCGXTX r6:XSTSGSSG
#170 Lv09 T13 [combat] reply={"m":1} -> move 1 | tok=933p(384c)+5o 490ms
  r0:CXTDXSSG r1:DDCGTTDT r2:XTDSTTSG r3:CGXTCSGS r4:GTDTXCSD r5:SDDCGXTX r6:XSTSGSSG
#171 Lv09 T14 [combat] reply={"m":8} -> move 8 | tok=1012p(384c)+5o 383ms
  r0:CGCCDSDX r1:CXTCCGDG r2:XTCGSCSD r3:CGXSTSSG r4:GTDTCCGD r5:SDDCGXTX r6:XSTSGSSG
#172 Lv09 T15 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=897p(384c)+9o 432ms
  r0:CGGXCTGX r1:CXCTGSDG r2:XTTGDGDD r3:CGXGTCSG r4:GTDTCCGD r5:SDDCGXTX r6:XSTSGSSG
#173 Lv09 T16 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=870p(384c)+9o 495ms
  r0:DTTSXSGX r1:TSTGCTDG r2:DCGDTSDD r3:CGCSDGSG r4:GTDGTCGD r5:SDDTGXTX r6:XSTSGSSG
#174 Lv09 T17 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=929p(384c)+9o 490ms
  r0:SDCSXGGC r1:DTTGCSGX r2:TSTDTTDG r3:DGGSDSDD r4:GTDGTCSD r5:SDDTGXTX r6:XSTSGSSG
#175 Lv09 T18 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=864p(384c)+9o 511ms
  r0:SDCSXDTD r1:DTTGGCTC r2:TSTDCSSG r3:DGGSTTDD r4:GTDGDSDD r5:SDDTTCSX r6:XSTGGXTG
#176 Lv09 T19 [combat] reply={"m":6} -> move 6 | tok=952p(384c)+5o 486ms
  r0:CDDSXDTD r1:GGDGGCTC r2:SDCDCSSG r3:DSTSTTDD r4:DTDGDSDD r5:SDDTTCSX r6:XSTGGXTG
#177 Lv09 T20 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=914p(384c)+9o 493ms
  r0:CDSGTGTD r1:GGTSXDTC r2:SCXGGCSG r3:DSSDCSDD r4:DTDGDSDD r5:SDDTTCSX r6:XSTGGXTG
#178 Lv09 T21 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=862p(384c)+9o 402ms
  r0:XXTGTGTD r1:TGXSXDTC r2:CDSGGCSG r3:GGTDCSDD r4:DCXGDSDD r5:STDTTCSX r6:XSTGGXTG
#179 Lv09 T22 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=832p(384c)+9o 484ms
  r0:XCSXCGTD r1:TXTGTDTC r2:CGXSXCSG r3:GDSGGSDD r4:DGTDCSDD r5:SCXGDCSX r6:XSDGGXTG
#180 Lv09 T23 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=942p(384c)+9o 570ms
  r0:XCCDSDDC r1:TCSGCCGD r2:CGTGTDTD r3:GDSSXCTC r4:DGTDCSCG r5:SCXGDCSX r6:XSDGGXTG
#181 Lv09 T23 [bounty_draft] reply={"p":2} -> pick 2 | tok=722p(384c)+5o 399ms
#182 Lv10 T01 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=1040p(384c)+9o 445ms
  r0:TSSGDXCT r1:DSGXGGTT r2:DDSSDDSG r3:GGSTTSTD r4:XXCXTXXS r5:TCTTXDGC r6:SGCSSXTS
#183 Lv10 T02 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=950p(384c)+9o 475ms
  r0:TSTCXXST r1:DSSDXGCT r2:DDGGDGTG r3:GGSXGDSD r4:XXSSDSTS r5:TCCTTDGC r6:SGCSSXTS
#184 Lv10 T03 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=1002p(384c)+9o 418ms
  r0:SXSGGTST r1:TSGSXXCT r2:DSXCXGTG r3:GGSXDDSD r4:XXTSDSTS r5:TCCTTDGC r6:SGCSSXTS
#185 Lv10 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=828p(384c)+9o 491ms
  r0:SDSTSDST r1:TXCDGXCT r2:DSXCXGTG r3:GGSXCDSD r4:XXTSDXTS r5:TCCTTDGC r6:SGCSSXTS
#186 Lv10 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=842p(384c)+9o 500ms
  r0:SDTTCGTD r1:TXSTSDSS r2:DSCDSXCT r3:GGSCCDSD r4:XXTSDXTS r5:TCCTTDGC r6:SGCSSXTS
#187 Lv10 T06 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=874p(384c)+9o 508ms
  r0:SDSDSGTD r1:TXCXCDSS r2:DSTTCXCT r3:GGSTSDSD r4:XXSDSXTS r5:TCCSDDGC r6:SGCSSXTS
#188 Lv10 T07 [combat] reply={"m":5} -> move 5 | tok=861p(384c)+5o 502ms
  r0:SDSDTGTD r1:TXCXSDSS r2:DSTTGXCT r3:GGSTDDSD r4:XXSDSXTS r5:TCCDCDGC r6:SGCSCXTS
#189 Lv10 T08 [combat] reply={"m":6} -> move 6 | tok=917p(384c)+5o 472ms
  r0:SCXDTSSD r1:TDSCGTSS r2:DXCDSDCT r3:GSTXGDSD r4:XGSTDGTS r5:TXSTSDGC r6:SGCSCDTS
#190 Lv10 T09 [combat] reply={"m":7} -> move 7 | tok=907p(384c)+5o 378ms
  r0:SCXDTTSD r1:TDSCGDSS r2:DXCDSCCT r3:GSTXGSSD r4:XGSTGCTS r5:TXSTSSGC r6:SGCSCTTS
#191 Lv10 T10 [combat] reply={"m":2} -> move 2 | tok=908p(384c)+5o 492ms
  r0:SCXCDDSD r1:TDXDTTSS r2:DXSCGDCT r3:GSCDSCSD r4:XGTXGSTS r5:TXSTGCGC r6:SGCTCTTS
#192 Lv10 T11 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=876p(384c)+9o 427ms
  r0:SXSXSCSD r1:TCDCTTSS r2:DSSCGDCT r3:GSCDSCSD r4:XGTXGSTS r5:TXSTGCGC r6:SGCTCTTS
#193 Lv10 T12 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=888p(384c)+9o 484ms
  r0:SDTTDTSD r1:TXSTSTSS r2:DCDGCDCT r3:GSDXSCSD r4:XGTXGSTS r5:TXSTGCGC r6:SGCTCTTS
#194 Lv10 T13 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=851p(384c)+9o 399ms
  r0:SDTTDGDD r1:TXSTGTCS r2:DCDGGTCT r3:GSDXXDXD r4:XGTXDGTS r5:TXSTGCGC r6:SGCTCTTS
#195 Lv10 T14 [combat] reply={"m":2} -> move 2 | tok=918p(384c)+5o 368ms
  r0:SDTXSTDX r1:TXSTTGCS r2:DCDTGTDT r3:GSDGCTDD r4:XGTXSGTS r5:TXSTXCGC r6:SGCTCTTS
#196 Lv10 T15 [combat] reply={"m":2} -> move 2 | tok=917p(384c)+5o 418ms
  r0:SDTXXDDX r1:TXSXSGCS r2:DCDTGDDT r3:GSDGCGDD r4:XGTXSGTS r5:TXSTXCGC r6:SGCTCTTS
#197 Lv10 T16 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=842p(384c)+9o 413ms
  r0:SDTXXSDX r1:TXSXSTCS r2:DCDTDCDT r3:GSDGCXDD r4:XGTXSDTS r5:TXSTXCGC r6:SGCTCTTS
#198 Lv10 T17 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=821p(384c)+9o 477ms
  r0:SDTXTXDX r1:TXSXGCXS r2:DCDTTDGT r3:GSDGDCXD r4:XGTXCXCS r5:TXSTSDTC r6:SGCCXCGS
#199 Lv10 T18 [combat] reply={"m":0} -> move 0 | tok=886p(384c)+5o 415ms
  r0:SDTDXGTG r1:TXSSDTCX r2:DCDXGCGT r3:GSDGCXXD r4:XGTGGCGS r5:TXSTSDTC r6:SGCCXCGS
#200 Lv10 T19 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=865p(384c)+9o 473ms
  r0:SDTCCTTG r1:TXTXCDTX r2:DCSGTGCT r3:GSDGXTGD r4:XGTSGCGS r5:TXSTSDTC r6:SGCCXCGS
#201 Lv10 T20 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=945p(384c)+9o 499ms
  r0:SDXDGDGG r1:TXTCDTTX r2:DCTXCDTT r3:GSSGCGSD r4:XGDGXCTS r5:TXTSGDCC r6:SGSTSXTS
#202 Lv10 T21 [combat] reply={"m":1} -> move 1 | tok=840p(384c)+5o 375ms
  r0:SDXXTSXG r1:TXTGDTGG r2:DCTDCCTX r3:GSSXTDSD r4:XGDGCCTS r5:TXTSGDCC r6:SGSTSXTS
#203 Lv10 T22 [combat] reply={"m":3} -> move 3 | tok=908p(384c)+5o 400ms
  r0:STGTTGDD r1:TDTGDSXG r2:DCTDCTGG r3:GSSXTCTX r4:XGDGCDSD r5:TXTSGDTS r6:SGSTSXTS
#204 Lv10 T23 [combat] reply={"m":1} -> move 1 | tok=843p(384c)+5o 507ms
  r0:SSTCTGDD r1:TDGGDSXG r2:DCTDCTGG r3:GSSXTCTX r4:XGDGCDSD r5:TXTSGDTS r6:SGSTSXTS
#205 Lv10 T24 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=829p(384c)+9o 500ms
  r0:SSTCTSCD r1:TDGGCGDG r2:DCTDTSXC r3:GSSXCTXD r4:XGDGDDSD r5:TXTSGDTS r6:SGSTSXTS
#206 Lv10 T25 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=809p(384c)+9o 435ms
  r0:SSTCXDSS r1:TDGGTSCG r2:DCTDTGDD r3:GSSXCSXD r4:XGDGCTXG r5:TXTSGDTC r6:SGSTSXTD
#207 Lv10 T26 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=809p(384c)+9o 452ms
  r0:SSTCXCTD r1:TDGGTDCG r2:DCTDTSGD r3:GSSXCSXD r4:XGDGCTXG r5:TXTSGDTC r6:SGSTSXTD
#208 Lv10 T27 [combat] reply={"m":2} -> move 2 | tok=850p(384c)+5o 389ms
  r0:SSTCXCDD r1:TDGGTDCX r2:DCTDTSCS r3:GSSXCSTX r4:XGDGCTCX r5:TXTSGDGC r6:SGSTSXXD
#209 Lv10 T28 [combat] reply={"m":1} -> move 1 | tok=897p(384c)+5o 402ms
  r0:SSCSCCDX r1:TDTCXDCD r2:DCGGTSCG r3:GSTDTSTD r4:XGSXCTCS r5:TXDGCDGC r6:SGTTGXXD
#210 Lv10 T29 [combat] reply={"m":1} -> move 1 | tok=818p(384c)+5o 407ms
  r0:SSCCGGXX r1:TDTSXDCD r2:DCGGTSCG r3:GSTDTSTD r4:XGSXCTCS r5:TXDGCDGC r6:SGTTGXXD
#211 Lv10 T30 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=870p(384c)+9o 404ms
  r0:SSCCSDSX r1:TDTSGGDD r2:DCGGXDTG r3:GSTDTSXD r4:XGSXCSXS r5:TXDGCDGC r6:SGTTGXXD
#212 Lv10 T30 [power_draft] reply={"p":0} -> pick 0 | tok=760p(384c)+5o 538ms
#213 Lv11 T01 [combat] reply={"m":5} -> move 5 | tok=1115p(384c)+5o 447ms
  r0:CXSTDTCC r1:GSCCXGSG r2:TTSDCSTX r3:XCSCCXTX r4:STCSDXSG r5:GXCTSTTX r6:TTSTSXGT
#214 Lv11 T02 [combat] reply={"m":5} -> move 5 | tok=1073p(384c)+5o 398ms
  r0:CXCGXTCC r1:GSGTDGSG r2:TTCCXSTX r3:XSSDCXTX r4:STCSDXSG r5:GXSTSTTX r6:TTSTSXGT
#215 Lv11 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=982p(384c)+9o 553ms
  r0:CXGGXTCC r1:GSSTDGSG r2:TTXCXSTX r3:XSXDCXTX r4:STCCDXSG r5:GXGTSTTX r6:TTCTSXGT
#216 Lv11 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=977p(384c)+9o 562ms
  r0:CXGGXSCG r1:GSSTDXSS r2:TTXCSXTX r3:XSXDCTTC r4:STCCDGSG r5:GXGTSTTG r6:TTCTSXGT
#217 Lv11 T05 [combat] reply={"m":2} -> move 2 | tok=983p(384c)+5o 376ms
  r0:CXGGTTDC r1:GSSTDXCG r2:TTXCSTTX r3:XSXDCTTC r4:STCCDGSG r5:GXGTSTTG r6:TTCTSXGT
#218 Lv11 T06 [combat] reply={"m":5} -> move 5 | tok=1007p(384c)+5o 509ms
  r0:CXTDTTDC r1:GSDCDXCG r2:TTDGSTTX r3:XSGCDTTC r4:STSCDGSG r5:GXGTSTTG r6:TTCGSXGT
#219 Lv11 T07 [combat] reply={"m":1} -> move 1 | tok=988p(384c)+5o 386ms
  r0:SCSDTTDC r1:CXTCDXCG r2:GSDGSTTX r3:TTDCDTTC r4:XTGCDGSG r5:GXGTSTTG r6:TTCGSXGT
#220 Lv11 T08 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=1035p(384c)+9o 515ms
  r0:STDCXXDC r1:CCSCCDCG r2:GDSGDTTX r3:TTDSSTTC r4:XXGCDGSG r5:GXGTSTTG r6:TTCGSXGT
#221 Lv11 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=1042p(384c)+9o 477ms
  r0:SDGCDXGC r1:STCCTXXG r2:GDXGSDCX r3:TTDSDTTC r4:XXSCSTTG r5:GXSSDGSG r6:TTDCSXGT
#222 Lv11 T10 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=1032p(384c)+9o 401ms
  r0:SDDCDCSD r1:STDCTXGC r2:GDGGSDCG r3:TTGDDTTC r4:XXCCSTTG r5:GXXSDGSG r6:TTDCSXGT
#223 Lv11 T11 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=1070p(384c)+9o 398ms
  r0:DDTSDXSD r1:DGGDXCGC r2:SDTXSCCG r3:STGSDTTC r4:TTGTSXTG r5:GXCDDGSG r6:TTDCTXGT
#224 Lv11 T12 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=1055p(384c)+9o 499ms
  r0:XTSSCXSD r1:DDTDGCGC r2:DGGXGCCG r3:SDTDDTTC r4:STGGXXTG r5:GXCDDGSG r6:TTDCTXGT
#225 Lv11 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=873p(384c)+9o 384ms
  r0:XCSSCDTD r1:DSTDGCXC r2:GCGXGXST r3:STTDDCGX r4:STGGXXTD r5:GXCDDGSC r6:TTDCTXGT
#226 Lv11 T14 [combat] reply={"m":1} -> move 1 | tok=951p(384c)+5o 389ms
  r0:XDTDCDTD r1:DDTDGCXC r2:GTGXGXST r3:SDTDDCGX r4:SCGGXXTD r5:GCCDDGSC r6:TXDCTXGT
#227 Lv11 T15 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=974p(384c)+9o 397ms
  r0:XGTSCDTD r1:DDSDGCXC r2:GGDXGXST r3:SDGDDCGX r4:SCGGXXTD r5:GCCDDGSC r6:TXDCTXGT
#228 Lv11 T16 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=969p(384c)+9o 428ms
  r0:SGGTGDTD r1:XTXSCCXC r2:DGTDGXST r3:SDSXGCGX r4:SCGGXXTD r5:GCCDDGSC r6:TXDCTXGT
#229 Lv11 T17 [combat] reply={"m":0} -> move 0 | tok=938p(384c)+5o 583ms
  r0:SGSXGSTD r1:XTGXCXXC r2:DGXTGCST r3:SDTSCXGX r4:SCSDGCTD r5:GCCDDGSC r6:TXDCTXGT
#230 Lv11 T18 [combat] reply={"m":4} -> move 4 | tok=1052p(384c)+5o 495ms
  r0:DXSSGSTD r1:STSTCXXC r2:XSTXGCST r3:SDGSCXGX r4:SCDDGCTD r5:GCCDDGSC r6:TXDCTXGT
#231 Lv11 T19 [combat] reply={"m":5} -> move 5 | tok=1026p(384c)+5o 406ms
  r0:TXSSGSTD r1:DTSTCXXC r2:DXTXGCST r3:GDGSCXGX r4:DCDDGCTD r5:GCCDDGSC r6:TXDCTXGT
#232 Lv11 T20 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=952p(384c)+9o 486ms
  r0:DXTSGSTD r1:TXSSCXXC r2:DTSTGCST r3:DXTXCXGX r4:GCGSGCTD r5:GCCDDGSC r6:TXDCTXGT
#233 Lv11 T21 [combat] reply={"m":1} -> move 1 | tok=977p(384c)+5o 370ms
  r0:DGXSGSTD r1:SSTSCXXC r2:GGSTGCST r3:SXSXCXGX r4:GCGSGCTD r5:GCCDDGSC r6:TXDCTXGT
#234 Lv11 T21 [bounty_draft] reply={"p":1} -> pick 1 | tok=758p(384c)+5o 439ms
#235 Lv12 T01 [combat] reply={"m":2} -> move 2 | tok=1001p(384c)+5o 473ms
  r0:XCCXGCTG r1:DGGSGTTD r2:DCDGXXSD r3:XCTDTTGG r4:TDTXTCCT r5:SDDXDTCG r6:CCTDGGDC
#236 Lv12 T02 [combat] reply={"m":8} -> move 8 | tok=1001p(384c)+5o 448ms
  r0:CCGCSCTG r1:XXGXGTTD r2:DTCSXXSD r3:XXTDTTGG r4:TDTXTCCT r5:SDDXDTCG r6:CCTDGGDC
#237 Lv12 T03 [combat] reply={"m":9} -> move 9 | tok=999p(384c)+5o 445ms
  r0:GDCTSCTG r1:XXDTCTTD r2:CTXXSXSD r3:XCTSGTGG r4:XXGSTCCT r5:TTSDTTCG r6:SDXXGGDC
#238 Lv12 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=881p(384c)+9o 423ms
  r0:CTXTCGTG r1:GDCTSTXG r2:CTDXCCGD r3:XCTSSTTD r4:XXGSGXCG r5:TTSDTCTG r6:SDXXTTSD
#239 Lv12 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=943p(384c)+9o 483ms
  r0:CTXTDDGX r1:GDCTCGTG r2:CTDXSTXD r3:XCTSSTTD r4:XXGSGXCG r5:TTSDTCTG r6:SDXXTTSD
#240 Lv12 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=910p(384c)+9o 517ms
  r0:CTXXDCTX r1:GDXGDDTX r2:CTDCXTXD r3:XCTXSTTD r4:XXGSGXCG r5:TTSDTCTG r6:SDXXTTSD
#241 Lv12 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=873p(384c)+9o 461ms
  r0:CTTCTCGX r1:GDXGGCGX r2:CTDCGDTD r3:XCTXDTXD r4:XXGSGXCG r5:TTSDTCTG r6:SDXXTTSD
#242 Lv12 T08 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=874p(384c)+9o 421ms
  r0:CSTTCTXX r1:GDXGCDGX r2:CTDCGTGD r3:XCTXGDTD r4:XXGSDTXG r5:TTSDGXCG r6:SDXXTCSD
#243 Lv12 T09 [combat] reply={"m":4} -> move 4 | tok=887p(384c)+5o 468ms
  r0:CSTTSTTX r1:GDXGCTXX r2:CTDGCDGD r3:XCTXGDGD r4:XXGSDTXG r5:TTSDGXCG r6:SDXXTCSD
#244 Lv12 T10 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=874p(384c)+9o 407ms
  r0:CSTTSSTX r1:GDXGCGGX r2:CTDGCCGD r3:XCTXGTTD r4:XXGSTTXX r5:TTSDGXCG r6:SDXXTCSD
#245 Lv12 T11 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=939p(384c)+9o 501ms
  r0:CSTTGXSC r1:GDXGSTTX r2:CTDGCTTX r3:XCTXCGGD r4:XXGSGCGD r5:TTSDGTCG r6:SDXXTCSD
#246 Lv12 T12 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=966p(384c)+9o 398ms
  r0:CSTTGTGT r1:GDXGSTCG r2:CTDGGXGG r3:XCTXSTTC r4:XXGSDGGX r5:TTSDGTCX r6:SDXXTCSG
#247 Lv12 T13 [combat] reply={"m":8} -> move 8 | tok=950p(384c)+5o 374ms
  r0:CSTCXDST r1:GDXTDGXT r2:CTDGSCGG r3:XCTXTTCC r4:XXGDTXTX r5:TTSDGTCX r6:SDXXTCSG
#248 Lv12 T14 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=886p(384c)+9o 437ms
  r0:CSTCGDST r1:GDXTSGXT r2:CTDGTCGG r3:XCTXXTCC r4:XXGDXXTX r5:TTSDDGCX r6:SDXXSCSG
#249 Lv12 T15 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=901p(384c)+9o 469ms
  r0:CSTCXTGC r1:GDXCTCSS r2:CTDTGGCT r3:XCTGTCST r4:XXGDXTTX r5:TTSDDGCX r6:SDXXSCSG
#250 Lv12 T15 [bounty_draft] reply={"p":1} -> pick 1 | tok=750p(384c)+5o 377ms
#251 Lv13 T01 [combat] reply={"m":10} -> move 10 | tok=1066p(384c)+5o 431ms
  r0:CXCTGSXD r1:SSXXCCST r2:XSTDTDTG r3:DGTSCDSX r4:GDXGCTTS r5:CGGXTXXD r6:SDGGTCGC
#252 Lv13 T02 [combat] reply={"m":6} -> move 6 | tok=1018p(384c)+5o 473ms
  r0:CXDTDCSD r1:SXSCGGDT r2:XSDTGSXG r3:DSGDCCSX r4:GGCDTDTS r5:CDXSCDSD r6:SDGGCCGC
#253 Lv13 T03 [combat] reply={"m":2} -> move 2 | tok=1056p(384c)+5o 421ms
  r0:CDDTTCSD r1:SXSCDGDT r2:SGDTSSXG r3:DSGDDCSX r4:GGCDGDTS r5:CDXSGDSD r6:SDGGTCGC
#254 Lv13 T04 [combat] reply={"m":3} -> move 3 | tok=1022p(384c)+5o 486ms
  r0:CDDTGSXD r1:SXSSTCST r2:SGDDTGDG r3:DSGTDCXX r4:GGCCGDTS r5:CDXSGDSD r6:SDGGTCGC
#255 Lv13 T05 [combat] reply={"m":5} -> move 5 | tok=1057p(384c)+5o 405ms
  r0:TXSTSSXD r1:GDDXGDST r2:XXSSTCDG r3:CGGTCSXX r4:GGCCGCTS r5:CDXSGGSD r6:SDGGTCGC
#256 Lv13 T06 [combat] reply={"m":5,"t":0} -> tmove 0 5 | tok=1081p(384c)+9o 432ms
  r0:CXDXGSTD r1:TXTTSTCT r2:GDSXDCXG r3:XXDSTCXX r4:CGSTGSTS r5:CDXSGGSD r6:SDGGTCGC
#257 Lv13 T07 [combat] reply={"m":1} -> move 1 | tok=1036p(384c)+5o 431ms
  r0:CXSXGSTD r1:TXGTSTCT r2:GDCXDCXG r3:XXDDTCXX r4:CGTTGSTS r5:CDXSGGSD r6:SDGGTCGC
#258 Lv13 T08 [combat] reply={"m":1} -> move 1 | tok=1050p(384c)+5o 516ms
  r0:TSDSGXTD r1:CSGXSSTT r2:TXSTDCXG r3:XSCXTGXX r4:CGTTGCTS r5:CDXSGGSD r6:SDGGTCGC
#259 Lv13 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=1127p(384c)+9o 417ms
  r0:TXDSGXTD r1:CDGXSSTT r2:TXXTDCXG r3:XTCXTGXX r4:CDTTGCTS r5:CSXSGGSD r6:SXGGTCGC
#260 Lv13 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=1185p(384c)+9o 385ms
  r0:TXDGGXTD r1:CDGXGXTT r2:TXXTDCXG r3:XTCXTGXX r4:CDTTGCTS r5:CSXSGGSD r6:SXGGTCGC
#261 Lv13 T11 [combat] reply={"m":5} -> move 5 | tok=1049p(384c)+5o 484ms
  r0:TXGCSDXC r1:CDDXGGTD r2:TXXTDDCG r3:XTCXTGXX r4:CDTTGCTS r5:CSXSGGSD r6:SXGGTCGC
#262 Lv13 T12 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=896p(384c)+9o 419ms
  r0:TXTXDSST r1:CDDXCDXC r2:TXXCSGTD r3:XTCCSDCG r4:CDTXGCTS r5:CSXSDGSD r6:SXGGTCGC
#263 Lv13 T13 [combat] reply={"m":1} -> move 1 | tok=878p(384c)+5o 495ms
  r0:TTXTDSST r1:CSTSCDXC r2:TDDCSGTD r3:XTCCSDCG r4:CDTXGCTS r5:CSXSDGSD r6:SXGGTCGC
#264 Lv13 T14 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=864p(384c)+9o 516ms
  r0:TTDTDSST r1:CSXSCDXC r2:TDDCSGTD r3:XTCCSDCG r4:CDTXGCTS r5:CSXSDGSD r6:SXGGTCGC
#265 Lv13 T15 [combat] reply={"m":0} -> move 0 | tok=867p(384c)+5o 453ms
  r0:TGSDSTXT r1:CTDCSDXC r2:TSXTXGTD r3:XDDGDDCG r4:CDCXGCTS r5:CSXSDGSD r6:SXGGTCGC
#266 Lv13 T16 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=840p(384c)+9o 521ms
  r0:DGSCCXXT r1:SCDDSTXC r2:GSXCSDTD r3:XDGTXGCG r4:CDCXGCTS r5:CSXSDGSD r6:SXGGTCGC
#267 Lv13 T17 [combat] reply={"m":0} -> move 0 | tok=913p(384c)+5o 574ms
  r0:DGSXSTXT r1:SCDCCGXC r2:GSXDSSTD r3:XDGCSGCG r4:CDCTCTTS r5:CSXSDDSD r6:SXGGTCGC
#268 Lv13 T18 [combat] reply={"m":3} -> move 3 | tok=912p(384c)+5o 405ms
  r0:DGSXCTXT r1:SCDCTGXC r2:GSXDSSTD r3:XDGCCGCG r4:CDCTCTTS r5:CSXSDDSD r6:SXGGTCGC
#269 Lv13 T19 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=952p(384c)+9o 519ms
  r0:DGXCGCTT r1:SCSXSTTC r2:GSDCXGGD r3:XDXDTSTG r4:CDGCSGCS r5:CSXSDDSD r6:SXGGTCGC
#270 Lv13 T20 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=931p(384c)+9o 491ms
  r0:DTXCGXSC r1:STSXSCCT r2:GGSCXTXC r3:XGXDTSXD r4:CCGCSGCS r5:CSXSDDSD r6:SXGGTCGC
#271 Lv13 T21 [combat] reply={"m":1} -> move 1 | tok=1020p(384c)+5o 470ms
  r0:DXGCCSDC r1:DTXXGTTC r2:STSCSSGT r3:GGSDXTSD r4:XGXGTSDS r5:CSXSSGCS r6:SXGGTCGC
#272 Lv13 T22 [combat] reply={"m":0} -> move 0 | tok=1024p(384c)+5o 436ms
  r0:DXCSCTTX r1:DTXCCDGX r2:STSCSSGG r3:GGSDXXTD r4:XGXGTTDS r5:CSXSSXCS r6:SXGGTCGC
#273 Lv13 T23 [combat] reply={"m":12} -> move 12 | tok=1086p(384c)+5o 479ms
  r0:DSTDXXTX r1:DTSSGXGX r2:SDDTXCGG r3:GCXTSTTD r4:XXSDCDDS r5:CTXGCSCS r6:STSGSCGC
#274 Lv13 T24 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=1012p(384c)+9o 485ms
  r0:TXSDTTST r1:DSTSXCSX r2:DTSTXXTX r3:SDDTSCGD r4:GCSDSTTS r5:CTXGCDDS r6:STSGSSGC
#275 Lv13 T25 [combat] reply={"m":1} -> move 1 | tok=1090p(384c)+5o 386ms
  r0:TSSTXDGD r1:DXGSDGTG r2:DSSCXCCT r3:STCSSCGD r4:GCSDSTTS r5:CTXGCDDS r6:STSGSSGC
#276 Lv13 T26 [combat] reply={"m":1} -> move 1 | tok=1082p(384c)+5o 392ms
  r0:TSSTSTGG r1:DXGSXXGT r2:DSSCXCCT r3:STCSSCGD r4:GCSDSTTS r5:CTXGCDDS r6:STSGSSGC
#277 Lv13 T27 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=1007p(384c)+9o 408ms
  r0:TDTCSTGG r1:DXGTXXGT r2:DSSCXCCT r3:STCSSCGD r4:GCSDSTTS r5:CTXGCDDS r6:STSGSSGC
#278 Lv13 T28 [combat] reply={"m":6} -> move 6 | tok=1016p(384c)+5o 414ms
  r0:CTTXSTGG r1:DDTCXXGT r2:GXGCXCCT r3:CTCSSCGD r4:GCSDSTTS r5:CTXGCDDS r6:STSGSSGC
#279 Lv13 T29 [combat] reply={"m":15} -> move 15 | tok=1080p(384c)+5o 518ms
  r0:CTXTDTGG r1:DDTXSXGT r2:GXTCXCCT r3:CTGCXCGD r4:GCCDSTTS r5:CTXGCDDS r6:STSGSSGC
#280 Lv13 T30 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=895p(384c)+9o 576ms
  r0:CTDGCSGG r1:DCXTDXGT r2:GSTXDTCT r3:CXTTSCGD r4:GTGCXCTS r5:CDXDSTDS r6:SXGGCDGC
#281 Lv13 T31 [combat] reply={"m":6} -> move 6 | tok=961p(384c)+5o 498ms
  r0:CTDGSXXG r1:DCXTCXCX r2:GSTXDSDT r3:CXTTDDCD r4:GTGCXXCS r5:CDXDSTDS r6:SXGGCDGC
#282 Lv13 T32 [combat] reply={"t":2,"m":6} -> tmove 2 6 | tok=911p(384c)+9o 481ms
  r0:CTDGGDCC r1:DCXTTCGG r2:GSTXSXTX r3:CXTTCXDT r4:GTGCDSXS r5:CDXDSTDS r6:SXGGCDGC
#283 Lv13 T33 [combat] reply={"m":1} -> move 1 | tok=1032p(384c)+5o 491ms
  r0:CTDTCCGC r1:DCXGXDCG r2:GSTTGXGX r3:CXTXTXTT r4:GTGTSGSS r5:CDXDSTDS r6:SXGGCDGC
#284 Lv13 T34 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=998p(384c)+9o 404ms
  r0:CTDTDXDX r1:DCXGXDGG r2:GSTTGXGX r3:CXTXTXTT r4:GTGTSGSS r5:CDXDSTDS r6:SXGGCDGC
#285 Lv13 T34 [bounty_draft] reply={"p":2} -> pick 2 | tok=755p(384c)+5o 399ms
#286 Lv14 T01 [combat] reply={"m":6} -> move 6 | tok=1033p(384c)+5o 423ms
  r0:CSTCCXDC r1:TXCSCTDS r2:DXGCDGTD r3:GSGDGTTX r4:SDTDCXGC r5:DDTXCSSX r6:GSXXDXGG
#287 Lv14 T02 [combat] reply={"m":5} -> move 5 | tok=954p(384c)+5o 505ms
  r0:CSGTXXDC r1:TXTCDTDS r2:DXCSCGTD r3:GSGXSTTX r4:SDGCGXGC r5:DDTSCSSX r6:GSTXCDGG
#288 Lv14 T03 [combat] reply={"m":1} -> move 1 | tok=910p(384c)+5o 454ms
  r0:CSGTDCCT r1:TXTCXTSC r2:DXCSTGDS r3:GSGXCGTX r4:SDGCSTTC r5:DDTCGXGX r6:GSTXCDGG
#289 Lv14 T04 [combat] reply={"m":3} -> move 3 | tok=925p(384c)+5o 721ms
  r0:CSGDSTXT r1:TXTGTCGC r2:DCGGDGDS r3:GSXTXGTX r4:SDCCSTTC r5:DDTSGXGX r6:GSTXCDGG
#290 Lv14 T05 [combat] reply={"m":0} -> move 0 | tok=889p(384c)+5o 489ms
  r0:CSCTGDXT r1:TXDTCCGC r2:DCGDSDDS r3:GSXGXGTX r4:SDCCSTTC r5:DDTSGXGX r6:GSTXCDGG
#291 Lv14 T06 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=926p(384c)+9o 527ms
  r0:CSCTDTST r1:TXDTSXTG r2:DCGSGDXS r3:GSXGXGTX r4:SDCCSTTC r5:DDTSGXGX r6:GSTXCDGG
#292 Lv14 T07 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=922p(384c)+9o 451ms
  r0:CSXSXDSX r1:TXCTDXSG r2:DCDTSDXS r3:GSXSXGTX r4:SDCCSTTC r5:DDTSGXGX r6:GSTXCDGG
#293 Lv14 T08 [combat] reply={"t":2,"m":8} -> tmove 2 8 | tok=1001p(384c)+9o 415ms
  r0:CSSDTDDX r1:TXXSSXDG r2:DCCTTDCX r3:GSDTDGTX r4:SDCCDTTC r5:DDTSGXGX r6:GSTXCDGG
#294 Lv14 T09 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=933p(384c)+9o 380ms
  r0:CSTCTSCS r1:TXXDSXDD r2:DCCTTDCX r3:GSDTDGTX r4:SDCCDTTG r5:DDTSGXGC r6:GSTXCDGG
#295 Lv14 T10 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=924p(384c)+9o 401ms
  r0:CSTCXSTX r1:TXXDGCCS r2:DCCTTXCD r3:GSDTDGTG r4:SDCCDTTG r5:DDTSGXGC r6:GSTXCDGG
#296 Lv14 T11 [combat] reply={"t":2,"m":6} -> tmove 2 6 | tok=995p(384c)+9o 422ms
  r0:CSTCXSTC r1:TXXDGCCS r2:DCCTTXCC r3:GSDTDGTT r4:SDCCDTTX r5:DDTSGXCS r6:GSTXCDGD
#297 Lv14 T12 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=884p(384c)+9o 503ms
  r0:CSTCXXCS r1:TXXDGXTD r2:DCCTTSCT r3:GSDTDCSS r4:SDCCDGTC r5:DDTSGXCS r6:GSTXCDGD
#298 Lv14 T13 [combat] reply={"t":2,"m":4} -> tmove 2 4 | tok=949p(384c)+9o 493ms
  r0:CSTCCTDG r1:TXXDGSCS r2:DCCTTDTD r3:GSDTDCCT r4:SDCCDGTC r5:DDTSGXCS r6:GSTXCDGD
#299 Lv14 T14 [combat] reply={"m":5} -> move 5 | tok=1044p(384c)+5o 482ms
  r0:CSXCDXCC r1:TXTTGTDG r2:DCXCCTCS r3:GSCDGSTD r4:SDCCDGTT r5:DDTSGXCS r6:GSTXCDGD
#300 Lv14 T15 [combat] reply={"t":2,"m":5} -> tmove 2 5 | tok=985p(384c)+9o 385ms
  r0:CXTCDXCC r1:TSXCDTDG r2:DXTTGTCS r3:GSXDGSTD r4:SDCCDGTT r5:DDTSGXCS r6:GSTXCDGD
#301 Lv14 T16 [combat] reply={"m":3} -> move 3 | tok=935p(384c)+5o 400ms
  r0:CXSDSXCC r1:TSTCSXDG r2:DXXCDTCS r3:GSXDXSTD r4:SDCCDDTT r5:DDTSDXCS r6:GSTXCDGD
#302 Lv14 T17 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=971p(384c)+9o 502ms
  r0:CXSSCXTX r1:TSTDSDTS r2:DXXTSXDG r3:GSXGDXCS r4:SDCDXSTD r5:DDTSDXCS r6:GSTXCDGD
#303 Lv14 T18 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=951p(384c)+9o 394ms
  r0:CXSSCGTX r1:TSTDSDTS r2:DXXTSGDG r3:GSXGDXCS r4:SDCDSXTD r5:DDTSDDCS r6:GSTXCDGD
#304 Lv14 T19 [combat] reply={"m":0,"t":0} -> tmove 0 0 | tok=918p(384c)+9o 494ms
  r0:CGCSCGTX r1:TGTDSDTS r2:DSXTSGDG r3:GSXGDXCS r4:SDCDSXTD r5:DDTSDDCS r6:GSTXCDGD
#305 Lv14 T20 [combat] reply={"m":1} -> move 1 | tok=975p(384c)+5o 503ms
  r0:GGXCTGTX r1:TCXDTDTS r2:DTSTGGDG r3:GGTGDXCS r4:DGCDSXTD r5:DDTSDDCS r6:GSTXCDGD
#306 Lv14 T21 [combat] reply={"m":2} -> move 2 | tok=1033p(384c)+5o 484ms
  r0:GDCGTGTX r1:TGXCTDTS r2:DCGDGGDG r3:GGSGDXCS r4:DGCDSXTD r5:DDTSDDCS r6:GSTXCDGD
#307 Lv14 T22 [combat] reply={"m":0} -> move 0 | tok=961p(384c)+5o 404ms
  r0:GTCGTGTX r1:TXXCTDTS r2:DGCDGGDG r3:GTSGDXCS r4:DDCDSXTD r5:DDTSDDCS r6:GSTXCDGD
#308 Lv14 T23 [combat] reply={"m":1} -> move 1 | tok=971p(384c)+5o 624ms
  r0:GTCSXSTX r1:TXGGTGTS r2:DGTXTDDG r3:GTSDDXCS r4:DDCDSXTD r5:DDTSDDCS r6:GSTXCDGD
#309 Lv14 T24 [combat] reply={"m":1} -> move 1 | tok=964p(384c)+5o 486ms
  r0:GTTXDSTX r1:TXCCSTTS r2:DGTCTDDG r3:GTSDDXCS r4:DDCDSXTD r5:DDTSDDCS r6:GSTXCDGD
#310 Lv14 T25 [combat] reply={"m":6} -> move 6 | tok=996p(384c)+5o 509ms
  r0:GTTXCXGX r1:TXCCTSTS r2:DGTCDSDG r3:GTSDDXCS r4:DDCDSXTD r5:DDTSDDCS r6:GSTXCDGD
#311 Lv14 T26 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=897p(384c)+9o 504ms
  r0:GTTXTXGX r1:TXCCDSTS r2:DGTCSSDG r3:GTSDDXCS r4:DDCSCXTD r5:DDTSTDCS r6:GSTXCDGD
#312 Lv14 T27 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=1023p(384c)+9o 482ms
  r0:XTGCCXDX r1:GCCSCXTS r2:TTDTTSDG r3:DXTDDXCS r4:GGCXDXTD r5:DDTCTDCS r6:GSTXCDGD
#313 Lv14 T28 [combat] reply={"m":5} -> move 5 | tok=1019p(384c)+5o 393ms
  r0:XGCTXXDX r1:GTGSCXTS r2:TTDTTSDG r3:DXTDDXCS r4:GGCXDXTD r5:DDTCTDCS r6:GSTXCDGD
#314 Lv14 T29 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=1005p(384c)+9o 496ms
  r0:GCDDTXDX r1:XGTTCXTS r2:GTCTXSDG r3:DXGSCXCS r4:GGCXDXTD r5:DDTCTDCS r6:GSTXCDGD
#315 Lv14 T30 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=992p(384c)+9o 421ms
  r0:GCCDSDCX r1:XGDDTDDS r2:GTCTCXTG r3:DXGSSDDS r4:GGCXDTTD r5:DDTCTDCS r6:GSTXCDGD
#316 Lv14 T31 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=931p(384c)+9o 471ms
  r0:GCCDSDCX r1:XGDDTXDS r2:GTCTCXTG r3:DXGSSTDS r4:GGCXTDTD r5:DDTCTDCS r6:GSTXCXGD
#317 Lv14 T32 [combat] reply={"m":8} -> move 8 | tok=977p(384c)+5o 512ms
  r0:GDTSCSCX r1:XGDGSDDS r2:GTCSCXTG r3:DXGTDXDS r4:GGCXTDTD r5:DDTCCDCS r6:GSTXCXGD
#318 Lv14 T33 [combat] reply={"m":8} -> move 8 | tok=952p(384c)+5o 484ms
  r0:XCDTXTCS r1:GDXSGDCX r2:XGTTCXDS r3:GTDSSDTG r4:DXCTCTTS r5:DDTXTDCS r6:GSTXCDGD
#319 Lv14 T34 [combat] reply={"m":2} -> move 2 | tok=972p(384c)+5o 474ms
  r0:XCDXTXGS r1:GDXTXGCX r2:XGTSGSCS r3:GTDTCCDG r4:DXCSSXTS r5:DDTXCDCS r6:GSTXCXGD
#320 Lv14 T35 [combat] reply={"m":4} -> move 4 | tok=967p(384c)+5o 729ms
  r0:XCDXTXGS r1:CDXTXGCX r2:SXTSGSCS r3:XTDTCCDG r4:DXCSSXTS r5:SDTXCDCS r6:GSTXCXGD
#321 Lv14 T36 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=974p(384c)+9o 492ms
  r0:XCDXGTTS r1:CXXTTXGX r2:SSTSXGCS r3:TCDTGSDG r4:DDCSSXTS r5:SDTXCDCS r6:GSTXCXGD
#322 Lv14 T37 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=915p(384c)+9o 487ms
  r0:XTSDXDSS r1:XDTDDCGX r2:CCXGGCCS r3:TTDGXSDG r4:DDCSSXTS r5:SDTXCDCS r6:GSTXCXGD
#323 Lv14 T38 [combat] reply={"m":0} -> move 0 | tok=1008p(384c)+5o 490ms
  r0:XTSXSCSS r1:XDTDXDGD r2:CCXDDCCD r3:TTDGGCDS r4:DDCGXXTX r5:SDTXCDCG r6:GSTXCXGD
#324 Lv14 T39 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=970p(384c)+9o 488ms
  r0:XTSXCSTX r1:XDTDXDGD r2:CCXDDCCD r3:TTDGGCDS r4:DDCGXXTX r5:SDTXCDCG r6:GSTXCXGD
#325 Lv14 T40 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=837p(384c)+9o 539ms
  r0:GTCGCSTX r1:TCGSXDGD r2:CGTCDCCD r3:TDCSGCDS r4:DCSDGXTX r5:STTDCDCG r6:GSCGCXGD
#326 Lv14 T41 [combat] reply={"m":3} -> move 3 | tok=908p(384c)+5o 452ms
  r0:GTCSCGSX r1:TCGTCSTD r2:CGTGXDGD r3:TDCGGCDS r4:DCSSGXTX r5:STTSCDCG r6:GSCGCXGD
#327 Lv14 T42 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=897p(384c)+9o 387ms
  r0:GTSCXDXS r1:TCGTCGSX r2:CGTGXSTD r3:TDCGGCGS r4:DCSSGXTX r5:STTSCDCG r6:GSCGCXGD
#328 Lv14 T43 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=915p(384c)+9o 410ms
  r0:GSTTXDXS r1:TCCSCGSX r2:CGTGXSTD r3:TDCCGCGS r4:DCSSGXTX r5:STTSCDCG r6:GSCGCXGD
#329 Lv14 T44 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=867p(384c)+9o 403ms
  r0:XTGDXDXS r1:GSXSCGSX r2:TGXGXSTD r3:TDCCGCGS r4:DCSSGXTX r5:STTSCDCG r6:GSCGCXGD
#330 Lv14 T44 [bounty_draft] reply={"p":0} -> pick 0 | tok=758p(384c)+5o 529ms
#331 Lv15 T01 [combat] reply={"m":4} -> move 4 | tok=1032p(512c)+5o 490ms
  r0:DSXSGSXS r1:GGDSXDTD r2:TSSCDDTX r3:DGDGDCCX r4:XCTSCSSG r5:DXGDGXSS r6:GDDSSDCD
#332 Lv15 T02 [combat] reply={"m":14} -> move 14 | tok=1188p(384c)+5o 456ms
  r0:DSXSCTDX r1:GGDSGSDD r2:TSSCXDTD r3:DGDGDDTS r4:XCTSDSSG r5:DXGDGXSS r6:GDDSSDCD
#333 Lv15 T03 [combat] reply={"m":4} -> move 4 | tok=950p(384c)+5o 508ms
  r0:TTSSXDCT r1:DSXSCSDX r2:GGDCGTGD r3:TSSGXSCT r4:DGDSDDTS r5:XCTDGXSG r6:GXGSSDCD
#334 Lv15 T04 [combat] reply={"m":7} -> move 7 | tok=997p(384c)+5o 392ms
  r0:TXGXGDCT r1:DTDDXDDX r2:GGXSCSGD r3:TSDCGTCT r4:DGSGXSTS r5:XCTSGXSG r6:GXGSSDCD
#335 Lv15 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=1002p(384c)+9o 406ms
  r0:TXGXGSSG r1:DTDDXSTS r2:GGXSCDCT r3:TSDCGSGX r4:DGSGXTCT r5:XCTSGXTG r6:GXGSSDCD
#336 Lv15 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=955p(384c)+9o 499ms
  r0:TXGXGXDC r1:DTDDXSTG r2:GGXSCDCT r3:TSDCGSGX r4:DGSGXTCT r5:XCTSGXTG r6:GXGSSDCD
#337 Lv15 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=987p(384c)+9o 394ms
  r0:TCXDTCDC r1:TXGCTSTG r2:GGXSCDCT r3:TSDCGSGX r4:DGSGXTCT r5:XCTSGXTG r6:GXGSSDCD
#338 Lv15 T08 [combat] reply={"m":0} -> move 0 | tok=961p(384c)+5o 727ms
  r0:TXTGCTDC r1:DSCDGSTG r2:TTXDGDCT r3:SGTCTSGX r4:DGSXCTCT r5:XCTSTXTG r6:GXGSSDCD
#339 Lv15 T09 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=950p(384c)+9o 448ms
  r0:DGCGGTCC r1:TXTGXTTG r2:DSTDTSCT r3:SGXCSSGX r4:DGSXSCCT r5:XCTCDXTG r6:GXGSGDCD
#340 Lv15 T10 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=976p(384c)+9o 424ms
  r0:DGSTGGCC r1:TXCGDDTG r2:DSTGDGCT r3:SGTDCSGX r4:DGSCGCCT r5:XCTCDXTG r6:GXGSGDCD
#341 Lv15 T11 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=1023p(384c)+9o 487ms
  r0:DGSDCDTC r1:TXCTGGCG r2:DSTGDDTT r3:SGTGDGCX r4:DGSDGSGT r5:XCTCDXTG r6:GXGSGDCD
#342 Lv15 T12 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=949p(384c)+9o 493ms
  r0:DGSSGDTC r1:TXCCGGCG r2:DSTXTDTT r3:SGTDDGCX r4:DGSTCSGT r5:XCTCGXTG r6:GXGSGDCD
#343 Lv15 T13 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=963p(384c)+9o 515ms
  r0:DTTCTSTC r1:TGXSDDCG r2:DXSSGDTT r3:SSTCTGCX r4:DGXXCSGT r5:XGSSGXTG r6:GXGSGDCD
#344 Lv15 T14 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=931p(384c)+9o 481ms
  r0:TGDSTSTC r1:CXXCDDCG r2:DGXSGDTT r3:STCCTGCX r4:DGDXCSGT r5:XGSSGXTG r6:GXGSGDCD
#345 Lv15 T15 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=987p(384c)+9o 509ms
  r0:TGDDTSTC r1:CDCSTDCG r2:DGXCDDTT r3:STTSGGCX r4:DGCXTSGT r5:XGSSGXTG r6:GXGSGDCD
#346 Lv15 T16 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=899p(384c)+9o 505ms
  r0:TCGTTXTC r1:CXDCGGCG r2:DTCCSSTT r3:STXXTDCX r4:DGCSCSGT r5:XDSCGXTG r6:GXGXGDCD
#347 Lv15 T17 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=901p(384c)+9o 493ms
  r0:TCSXXDXC r1:CXSTGGCG r2:DTDCGSTT r3:STCCSDCX r4:DGXXTSGT r5:XDSSGXTG r6:GXGXGDCD
#348 Lv15 T18 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=833p(384c)+9o 501ms
  r0:TCSXCTXC r1:CXSTDXTC r2:DTDCGGTT r3:STCCSSCX r4:DGXXTDGT r5:XDSSGXTG r6:GXGXGDCD
#349 Lv15 T19 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=875p(384c)+9o 587ms
  r0:TCSXXSDD r1:CXSTDXXC r2:DTDCGGST r3:STCCSSCX r4:DGXXTDGT r5:XDSSGXTG r6:GXGXGDCD
#350 Lv15 T20 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=855p(384c)+9o 434ms
  r0:TCSXTGDD r1:CXSTGCXC r2:DTDCDSDT r3:STCCGGCX r4:DGXXTDGT r5:XDSSGXTG r6:GXGXGDCD
#351 Lv15 T21 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=992p(384c)+9o 462ms
  r0:TCSXXTDD r1:CXSTGXXC r2:DTDCXCDT r3:STCCTGCX r4:DGXXGCGT r5:XDSSXSTG r6:GXGXTGCD
#352 Lv15 T22 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=867p(384c)+9o 499ms
  r0:TCTTGDSD r1:CXSTCTCC r2:DTDCSTDT r3:STCXGCDX r4:DGXTTCCT r5:XDSCSSTG r6:GXGCTGCD
#353 Lv15 T23 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=887p(384c)+9o 499ms
  r0:TCTSDXXD r1:CXSGGSDC r2:DTDTGDDT r3:STCTCTSX r4:DGXCSTCT r5:XDCXGCDG r6:GXGCTGDD
#354 Lv15 T24 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=943p(384c)+9o 487ms
  r0:TCDCSXGX r1:CXTSDSXC r2:DTSGGDXT r3:STDTGTSX r4:DGXTSTCT r5:XDCXGCDG r6:GXGCTGDD
#355 Lv15 T25 [combat] reply={"m":1} -> move 1 | tok=940p(384c)+5o 395ms
  r0:TCDXSCTX r1:CXTCCGCC r2:DTSGCDTT r3:STDTSTSX r4:DGXTDTCT r5:XDCXSCDG r6:GXGCTGDD
#356 Lv15 T26 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=895p(384c)+9o 409ms
  r0:TCDDCSDX r1:CXTXSGTX r2:DTSGCDTT r3:STDTSTSX r4:DGXTDTCT r5:XDCXSCDG r6:GXGCTGDD
#357 Lv15 T27 [combat] reply={"m":3} -> move 3 | tok=895p(384c)+5o 490ms
  r0:TCDDCSGG r1:CXTXSGXT r2:DTSGCDSX r3:STDTSSDT r4:DGXTDTCT r5:XDCXSCDG r6:GXGCTGDD
#358 Lv15 T28 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=911p(384c)+9o 499ms
  r0:TCDXCTGG r1:CXTDCSGT r2:DTSGSGXX r3:STDTCDDT r4:DGXTDTCT r5:XDCXSCDG r6:GXGCTGDD
#359 Lv15 T29 [combat] reply={"m":2} -> move 2 | tok=908p(384c)+5o 478ms
  r0:TCGTSTGG r1:CXTXDSGT r2:DTSGTGXX r3:STDTSDDT r4:DGXTDTCT r5:XDCXSCDG r6:GXGCTGDD
#360 Lv15 T30 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=915p(384c)+9o 399ms
  r0:TCGDTTSG r1:CXTDSTGT r2:DTSCDSGX r3:STDTGGXT r4:DGXXSTCT r5:XDCXSCDG r6:GXGCTGDD
#361 Lv15 T31 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=948p(384c)+9o 398ms
  r0:TCXXDSTC r1:CXGDDSCT r2:DTTDSGDS r3:STSCXSXG r4:DGDTTSCS r5:XDCXDCDG r6:GXGCTGDD
#362 Lv15 T32 [combat] reply={"m":5} -> move 5 | tok=932p(384c)+5o 403ms
  r0:TCXXDDTC r1:CXGDDXCT r2:DTTDGGDS r3:STSCXSXG r4:DGDTTXCS r5:XDCXDCDG r6:GXGCTGDD
#363 Lv15 T33 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=889p(384c)+9o 422ms
  r0:TCXGTDSC r1:CXGXSGTT r2:DTTDDXCS r3:STSCGGDG r4:DGDTTSCS r5:XDCXDCDG r6:GXGCTGDD
#364 Lv15 T34 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=867p(384c)+9o 480ms
  r0:TDCDXCDC r1:CCGGTDST r2:DTTDSGTS r3:STSCDXCD r4:DGDTTSCS r5:XDCXDCDG r6:GXGCTGDD
#365 Lv15 T35 [combat] reply={"m":0} -> move 0 | tok=950p(384c)+5o 529ms
  r0:SSXDXGSC r1:TDGGTCXC r2:DTTDSDGT r3:STSCDGTS r4:DGDTTXDD r5:XDCXDDTG r6:GXGCTGDD
#366 Lv15 T36 [combat] reply={"m":1} -> move 1 | tok=1019p(384c)+5o 550ms
  r0:SSGTXGSC r1:GGSGTCXC r2:TSSDSDGT r3:DCTCDGTS r4:SGDTTXDD r5:XDCXDDTG r6:GXGCTGDD
#367 Lv15 T37 [combat] reply={"m":1} -> move 1 | tok=981p(384c)+5o 400ms
  r0:GCTDXGSC r1:SDXTTCXC r2:TSSDSDGT r3:DCTCDGTS r4:SGDTTXDD r5:XDCXDDTG r6:GXGCTGDD
#368 Lv15 T38 [combat] reply={"m":0} -> move 0 | tok=974p(384c)+5o 420ms
  r0:SCTTGGSC r1:GCTDXCXC r2:TDXDSDGT r3:DCTCDGTS r4:SGDTTXDD r5:XDCXDDTG r6:GXGCTGDD
#369 Lv15 T39 [combat] reply={"m":7} -> move 7 | tok=1018p(384c)+5o 500ms
  r0:TTGXXGSC r1:SGSTGCXC r2:GTTDXDGT r3:TSTDSGTS r4:SGXCDXDD r5:XDCXDDTG r6:GXGCTGDD
#370 Lv15 T40 [combat] reply={"m":6} -> move 6 | tok=933p(384c)+5o 463ms
  r0:TTGXDDCG r1:SGSTXGSC r2:GTTDGCXC r3:TSTDXDGT r4:SGXCSGTS r5:XDCXDXTG r6:GXGCTGDD
#371 Lv15 T41 [combat] reply={"m":4} -> move 4 | tok=965p(384c)+5o 401ms
  r0:TTSTDDCG r1:TTGCXGSC r2:SGSDGCXC r3:GTTXXDGT r4:TSTTSGTS r5:SGXDDXTG r6:GDGDTGDD
#372 Lv15 T42 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=989p(384c)+9o 419ms
  r0:SXSGDDCG r1:TTSTXGSC r2:TTGCGCXC r3:SGSDXDGT r4:GSTXSGTS r5:SGXDDXTG r6:GDGDTGDD
#373 Lv15 T43 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=935p(384c)+9o 488ms
  r0:DTGCDDCG r1:TTCCXGSC r2:GSSDGCXC r3:TTSCXDGT r4:SDGGSGTS r5:TTSTDXTG r6:GDGCTGDD
#374 Lv15 T44 [combat] reply={"m":0} -> move 0 | tok=919p(384c)+5o 485ms
  r0:CSGSDDGX r1:DTGCXGSD r2:TTCSGCXS r3:GSTSXDGT r4:SDXCSGTS r5:TTGTDXTG r6:GDDCTGDD
#375 Lv15 T45 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=936p(384c)+9o 438ms
  r0:CSGSDDGX r1:DTGTXGSD r2:TTCXGCXS r3:GSTCXDGT r4:SDXCSGTS r5:TTGTDXTG r6:GDDCTGDD
#376 Lv15 T46 [combat] reply={"m":7} -> move 7 | tok=996p(384c)+5o 469ms
  r0:CSXDTDGX r1:DTGGDGSD r2:TTGXXGXS r3:GSSGXDGT r4:SDXCSGTS r5:TTGXDXTG r6:GDDTTGDD
#377 Lv15 T47 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=976p(384c)+9o 510ms
  r0:CSXDTXGX r1:DTGGDTSD r2:TTGXXGXS r3:GSSGXXDT r4:SDXCSDTS r5:TTGXDXTG r6:GDDTTGDD
#378 Lv15 T48 [combat] reply={"m":0} -> move 0 | tok=897p(384c)+5o 377ms
  r0:CSXTCGDX r1:DTGDTXGD r2:TTGGDTSS r3:GSSGXGDT r4:SDXCSDTS r5:TTGXDXTG r6:GDDTTGDD
```

</details>
