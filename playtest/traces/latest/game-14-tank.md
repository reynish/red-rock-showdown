# Game 14 · BULWARK (Tank) — CLEARED LV 15

- **Agent:** `BULWARK` (Tank persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **CLEARED LV 15** (`victory`, Level `15/15`, Stage `3`)
- **Final Hero:** LV `15` | HP `195/420` | SHD `0` | ATK `28` | Mult `1.45x`
- **Final Powers (3/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] DUST CLOAK` (T1 cactus, 6g) · `[2] QUICK DRAW` (T2 star, 10g)
- **Bounties Picked (12):** `bandolier_charge`, `saloon_tonic`, `iron_sights`, `saloon_tonic`, `saloon_tonic`, `saloon_tonic`, `bandolier_charge`, `saloon_tonic`, `saloon_tonic`, `saloon_tonic`, `bandolier_charge`, `saloon_tonic`
- **Combat Telemetry:** `318` swaps | `94` extra turns | `4971` dmg dealt | `1632` dmg taken
- **LLM Usage & Timing:** `332` decisions (`0` fallbacks) | Prompt `308,173` tok (Cached `129,280` tok, `42.0%`) | Completion `2,168` tok | Total `310,341` tok | `155.02s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 0` — (1,3-1,4) 3D | (1,3-1,4) 3D |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 0` — (0,5-1,5) 3D | (0,5-1,5) 3D |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 0` — (1,1-2,1) 3X ~18dmg | Dealt 18 dmg |
| 4 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 50/68hp | `move 0` — (3,5-4,5) 3T | (3,5-4,5) 3T |
| 5 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 50/68hp | `move 0` — (1,2-1,3) 3S | (1,2-1,3) 3S |
| 6 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 50/68hp | `tmove 0 1` — (2,4-3,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; +1 EXTRA TURN |
| 7 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 20/68hp | `tmove 0 0` — (0,5-1,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 20 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 8 | 1 | `bounty_draft` | 180/180hp 18atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 2 (HP 180->180) |
| 9 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 13` — (3,4-3,5) 3X ~20dmg | Dealt 20 dmg; Took 13 dmg |
| 10 | 2 | `combat` | 167/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 67/87hp | `move 0` — (1,2-2,2) 3T | (1,2-2,2) 3T |
| 11 | 2 | `combat` | 167/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 67/87hp | `move 4` — (2,4-2,5) 4D +TURN | +1 EXTRA TURN |
| 12 | 2 | `combat` | 167/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 67/87hp | `move 5` — (3,3-3,4) 3G +3gold | Took 11 dmg |
| 13 | 2 | `combat` | 156/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 67/87hp | `move 6` — (3,2-3,3) 4T +TURN | +1 EXTRA TURN |
| 14 | 2 | `combat` | 156/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 67/87hp | `move 5` — (2,4-3,4) 4S +TURN | +1 EXTRA TURN |
| 15 | 2 | `combat` | 156/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 67/87hp | `move 4` — (2,0-2,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; Took 47 dmg |
| 16 | 2 | `combat` | 109/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 29/87hp | `move 8` — (3,0-3,1) 3S+3C | Took 11 dmg |
| 17 | 2 | `combat` | 98/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 29/87hp | `tmove 0 0` — (1,6-1,7) 3X ~20dmg | Dealt 20 dmg |
| 18 | 2 | `combat` | 98/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 9/87hp | `tmove 0 0` — (0,3-1,3) 3X ~20dmg | Dealt 9 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 19 | 2 | `bounty_draft` | 98/180hp 20atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 3 (HP 98->172) |
| 20 | 3 | `combat` | 172/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 8` — (4,3-4,4) 3S | Took 24 dmg |
| 21 | 3 | `combat` | 148/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 0` — (1,3-1,4) 3D+3S | Dealt 41 dmg; +1 EXTRA TURN |
| 22 | 3 | `combat` | 148/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 36/77hp · [1]DUST DRIFTER 77/77hp | `move 2` — (2,7-3,7) 3S | Took 11 dmg |
| 23 | 3 | `combat` | 137/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 36/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 8` — (2,6-2,7) 3S | (2,6-2,7) 3S |
| 24 | 3 | `combat` | 137/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 36/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 4` — (5,2-6,2) 3X ~20dmg | Dealt 20 dmg; Took 11 dmg |
| 25 | 3 | `combat` | 126/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 16/77hp · [1]DUST DRIFTER 77/77hp | `move 1` — (2,6-2,7) 3S | (2,6-2,7) 3S |
| 26 | 3 | `combat` | 126/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 16/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 5` — (5,2-5,3) 4D +TURN | +1 EXTRA TURN |
| 27 | 3 | `combat` | 126/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 16/77hp · [1]DUST DRIFTER 77/77hp | `move 5` — (4,2-4,3) 4T +TURN | +1 EXTRA TURN |
| 28 | 3 | `combat` | 126/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 16/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (1,4-1,5) 3C | (1,4-1,5) 3C |
| 29 | 3 | `combat` | 126/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 16/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 4` — (2,3-3,3) 3X ~20dmg | Dealt 16 dmg; KO'd DUST DRIFTER |
| 30 | 3 | `combat` | 126/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `move 3` — (1,4-1,5) 3D | Took 11 dmg |
| 31 | 3 | `combat` | 115/210hp 20atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `move 8` — (3,6-4,6) 5T +TURN | +1 EXTRA TURN |
| 32 | 3 | `combat` | 115/210hp 20atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 77/77hp | `move 6` — (3,4-4,4) 4C +TURN | +1 EXTRA TURN |
| 33 | 3 | `combat` | 115/210hp 20atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 77/77hp | `move 7` — (4,6-4,7) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; +1 EXTRA TURN |
| 34 | 3 | `combat` | 115/210hp 20atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 39/77hp | `tmove 1 9` — (4,4-4,5) 3X ~20dmg+3D | Dealt 20 dmg; Took 11 dmg |
| 35 | 3 | `combat` | 104/210hp 20atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 19/77hp | `move 6` — (3,1-3,2) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 19 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 36 | 3 | `bounty_draft` | 104/210hp 20atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 4 (HP 104->146) |
| 37 | 4 | `combat` | 146/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 2` — (3,5-3,6) 3X ~24dmg | Dealt 24 dmg; Took 12 dmg |
| 38 | 4 | `combat` | 134/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 74/98hp · [1]DUST DRIFTER 81/81hp | `move 6` — (5,6-6,6) 3T+3C | (5,6-6,6) 3T+3C |
| 39 | 4 | `combat` | 134/210hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 74/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 7` — (2,5-2,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; Took 12 dmg |
| 40 | 4 | `combat` | 122/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 28/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (1,0-1,1) 3X ~24dmg | Dealt 24 dmg |
| 41 | 4 | `combat` | 122/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 4/98hp · [1]DUST DRIFTER 81/81hp | `move 3` — (1,1-2,1) 4C +TURN | Dealt 4 dmg; KO'd CATTLE RUSTLER; +1 EXTRA TURN |
| 42 | 4 | `combat` | 122/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 10` — (4,4-5,4) 3S | (4,4-5,4) 3S |
| 43 | 4 | `combat` | 122/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 0` — (0,3-1,3) 3X ~24dmg | Dealt 24 dmg |
| 44 | 4 | `combat` | 122/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 57/81hp | `move 10` — (5,6-6,6) 5G +TURN +5gold | +1 EXTRA TURN |
| 45 | 4 | `combat` | 122/210hp 24atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 57/81hp | `move 0` — (1,2-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; Took 11 dmg |
| 46 | 4 | `combat` | 111/210hp 24atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 11/81hp | `tmove 1 8` — (4,4-4,5) 3X ~24dmg | Dealt 11 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 47 | 4 | `bounty_draft` | 111/210hp 24atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 5 (HP 111->195) |
| 48 | 5 | `combat` | 195/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 1` — (0,3-1,3) 4T +TURN | +1 EXTRA TURN |
| 49 | 5 | `combat` | 195/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 5` — [target 1] (3,1-3,2) 3X ~24dmg | Targeted [1] CATTLE RUSTLER; Dealt 24 dmg |
| 50 | 5 | `combat` | 195/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 79/103hp | `move 2` — (2,2-3,2) 4S +TURN | +1 EXTRA TURN |
| 51 | 5 | `combat` | 195/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 79/103hp | `tmove 1 0` — (0,4-0,5) 3S | Took 14 dmg |
| 52 | 5 | `combat` | 181/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 79/103hp | `tmove 1 5` — (5,4-6,4) 3S | (5,4-6,4) 3S |
| 53 | 5 | `combat` | 181/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 79/103hp | `tmove 1 0` — (0,5-1,5) 3D | (0,5-1,5) 3D |
| 54 | 5 | `combat` | 181/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 79/103hp | `tmove 1 0` — (0,3-1,3) 3S | (0,3-1,3) 3S |
| 55 | 5 | `combat` | 181/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 79/103hp | `tmove 1 0` — (0,1-1,1) 3D | (0,1-1,1) 3D |
| 56 | 5 | `combat` | 181/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 79/103hp | `tmove 1 0` — (0,6-0,7) 3C | Took 28 dmg |
| 57 | 5 | `combat` | 153/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 79/103hp | `tmove 1 1` — (0,4-1,4) 3X ~24dmg | Dealt 24 dmg; Took 14 dmg |
| 58 | 5 | `combat` | 139/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 55/103hp | `tmove 1 2` — (0,6-0,7) 3T | Took 14 dmg |
| 59 | 5 | `combat` | 125/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 55/103hp | `tmove 1 3` — (2,4-2,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg |
| 60 | 5 | `combat` | 125/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 9/103hp | `tmove 1 0` — (1,1-1,2) 3S | (1,1-1,2) 3S |
| 61 | 5 | `combat` | 125/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 9/103hp | `tmove 1 2` — (2,4-3,4) 3X ~24dmg | Dealt 9 dmg; KO'd CATTLE RUSTLER |
| 62 | 5 | `combat` | 125/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 8` — (6,4-6,5) 3D | Dealt 34 dmg |
| 63 | 5 | `combat` | 125/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 107/141hp | `move 0` — (0,4-0,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; Took 15 dmg |
| 64 | 5 | `combat` | 110/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 61/141hp | `move 12` — (5,3-5,4) 3S | (5,3-5,4) 3S |
| 65 | 5 | `combat` | 110/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 61/141hp | `tmove 0 0` — (1,0-1,1) 3X ~24dmg | Dealt 24 dmg |
| 66 | 5 | `combat` | 110/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 37/141hp | `move 7` — (4,2-4,3) 4C +TURN | +1 EXTRA TURN |
| 67 | 5 | `combat` | 110/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 37/141hp | `move 5` — (4,4-4,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 68 | 5 | `combat` | 110/240hp 24atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 37/141hp | `move 5` — (3,3-3,4) 4D +TURN | Dealt 29 dmg; +1 EXTRA TURN |
| 69 | 5 | `combat` | 110/240hp 24atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 8/141hp | `move 1` — (1,1-2,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 8 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 70 | 5 | `power_draft` | 110/240hp 24atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 2` — Drafted DUST CLOAK (T1 cactus) | Drafted DUST CLOAK (T1 cactus); Started Lv 6 (HP 110->158) |
| 71 | 6 | `combat` | 158/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 4` — (2,1-2,2) 4G +TURN +4gold | +1 EXTRA TURN |
| 72 | 6 | `combat` | 158/240hp 24atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 7` — (5,0-6,0) 3D+3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; Took 14 dmg |
| 73 | 6 | `combat` | 144/240hp 24atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 67/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 2` — (1,3-2,3) 3C +3cactus | (1,3-2,3) 3C +3cactus |
| 74 | 6 | `combat` | 144/240hp 24atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*DUST OUTLAW 67/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 4` — (5,4-5,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 33 HP; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 15 dmg (21 blocked) |
| 75 | 6 | `combat` | 162/240hp 24atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 67/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 1` — (1,6-1,7) 3X ~24dmg | Dealt 24 dmg |
| 76 | 6 | `combat` | 162/240hp 24atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*DUST OUTLAW 43/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 4` — (3,2-3,3) 4S +TURN | +1 EXTRA TURN |
| 77 | 6 | `combat` | 162/240hp 24atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*DUST OUTLAW 43/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 1` — (2,5-3,5) 3S | (2,5-3,5) 3S |
| 78 | 6 | `combat` | 162/240hp 24atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*DUST OUTLAW 43/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 3` — (2,4-3,4) 4X ~35dmg +TURN | Dealt 35 dmg; +1 EXTRA TURN |
| 79 | 6 | `combat` | 162/240hp 24atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*DUST OUTLAW 8/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `move 6` — (3,3-4,3) 3C FIRE:DUST_CLOAK | Cast SNAP SHOT, DUST CLOAK; Dealt 54 dmg; Healed 33 HP; KO'd DUST OUTLAW; +1 EXTRA TURN |
| 80 | 6 | `combat` | 195/240hp +21shd 24atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST DRIFTER 44/90hp | `tmove 1 3` — (2,6-2,7) 3D+3C +3cactus | (2,6-2,7) 3D+3C +3cactus |
| 81 | 6 | `combat` | 195/240hp +21shd 24atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST DRIFTER 44/90hp | `tmove 1 4` — (2,3-3,3) 4S +TURN | +1 EXTRA TURN |
| 82 | 6 | `combat` | 195/240hp +21shd 24atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST DRIFTER 44/90hp | `tmove 1 8` — (5,3-6,3) 3X ~24dmg | Dealt 24 dmg; +1 EXTRA TURN |
| 83 | 6 | `combat` | 195/240hp +21shd 24atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST DRIFTER 20/90hp | `tmove 1 12` — (5,2-5,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 33 HP; Blocked 12 dmg |
| 84 | 6 | `combat` | 228/240hp +30shd 24atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST DRIFTER 20/90hp | `move 0` — (1,3-1,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 20 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 85 | 6 | `bounty_draft` | 228/240hp +30shd 24atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 7 (HP 228->270) |
| 86 | 7 | `combat` | 270/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 1` — (1,3-1,4) 3C +3cactus | Took 15 dmg |
| 87 | 7 | `combat` | 255/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 1` — (0,5-1,5) 3T | Took 15 dmg |
| 88 | 7 | `combat` | 240/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 9` — (5,4-6,4) 3S | Took 15 dmg |
| 89 | 7 | `combat` | 225/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 128/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `move 8` — (4,0-5,0) 3T | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 37 dmg |
| 90 | 7 | `combat` | 188/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 128/128hp (7/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 3` — (4,4-4,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Dealt 34 dmg; Healed 37 HP; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 29 dmg (21 blocked) |
| 91 | 7 | `combat` | 196/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 94/128hp (0/8) · [1]DUST OUTLAW 118/118hp (6/9) | `tmove 0 0` — (1,3-2,3) 3T | (1,3-2,3) 3T |
| 92 | 7 | `combat` | 196/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 94/128hp (3/8) · [1]DUST OUTLAW 118/118hp (6/9) | `move 0` — (0,4-1,4) 3C +3cactus | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 93 | 7 | `combat` | 176/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 94/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 1` — (1,5-2,5) 3G+3S +3gold | Took 51 dmg |
| 94 | 7 | `combat` | 125/270hp 24atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 94/128hp (3/8) · [1]DUST OUTLAW 118/118hp (6/9) | `tmove 0 3` — (5,1-6,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 35 dmg |
| 95 | 7 | `combat` | 90/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 48/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 3` — (2,2-2,3) 3X ~24dmg | Dealt 24 dmg |
| 96 | 7 | `combat` | 90/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 24/128hp (6/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 7` — (5,6-6,6) 3T | (5,6-6,6) 3T |
| 97 | 7 | `combat` | 90/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 24/128hp (6/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 2` — (2,2-3,2) 3X ~24dmg+3G +3gold | Dealt 24 dmg; KO'd RATTLER BANDIT |
| 98 | 7 | `combat` | 90/270hp 24atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 118/118hp (3/9) | `move 1` — (1,1-2,1) 4S +TURN | +1 EXTRA TURN |
| 99 | 7 | `combat` | 90/270hp 24atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 118/118hp (3/9) | `move 3` — (2,1-3,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; Took 15 dmg |
| 100 | 7 | `combat` | 75/270hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 72/118hp (3/9) | `move 0` — (0,4-1,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 37 HP |
| 101 | 7 | `combat` | 112/270hp +21shd 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 72/118hp (3/9) | `move 3` — (2,3-3,3) 5C +TURN +5cactus | +1 EXTRA TURN |
| 102 | 7 | `combat` | 112/270hp +21shd 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6) | [1]*DUST OUTLAW 72/118hp (3/9) | `move 5` — (4,4-4,5) 3S | Blocked 15 dmg |
| 103 | 7 | `combat` | 112/270hp +6shd 24atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 5/6) | [1]*DUST OUTLAW 72/118hp (3/9) | `move 3` — (2,2-2,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 37 HP |
| 104 | 7 | `combat` | 149/270hp +27shd 24atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST OUTLAW 72/118hp (6/9) | `tmove 1 17` — (5,3-6,3) 5S +TURN | Cast SNAP SHOT; Dealt 72 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 105 | 7 | `bounty_draft` | 149/270hp +27shd 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 8 (HP 149->254) |
| 106 | 8 | `combat` | 254/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 4` — (2,3-2,4) 6G+4T +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; +1 EXTRA TURN |
| 107 | 8 | `combat` | 254/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 94/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 5` — (3,3-4,3) 3X ~24dmg+3C +3cactus | Dealt 24 dmg |
| 108 | 8 | `combat` | 254/300hp 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 70/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 8` — (6,1-6,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Dealt 29 dmg; Healed 41 HP |
| 109 | 8 | `combat` | 295/300hp +21shd 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 41/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 1` — (2,5-3,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 5 HP |
| 110 | 8 | `combat` | 300/300hp +42shd 24atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 41/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 8` — (4,4-4,5) 3G+3S +3gold | Enemy cast DYNAMITE KID: TNT TOSS, DUST OUTLAW: SIX-SHOOTER; Took 3 dmg (42 blocked) |
| 111 | 8 | `combat` | 297/300hp 24atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 41/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (0,5-1,5) 3T | Took 17 dmg |
| 112 | 8 | `combat` | 280/300hp 24atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 41/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 3` — (1,4-2,4) 4C +TURN +4cactus | +1 EXTRA TURN |
| 113 | 8 | `combat` | 280/300hp 24atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 4/6) | [0]*DYNAMITE KID 41/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 1` — (2,6-2,7) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 41 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 114 | 8 | `combat` | 280/300hp 24atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST OUTLAW 124/124hp (0/9) | `move 0` — (3,2-3,3) 3T | Dealt 29 dmg |
| 115 | 8 | `combat` | 280/300hp 24atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST OUTLAW 95/124hp (3/9) | `tmove 1 4` — (3,6-3,7) 3T | Cast DUST CLOAK; Healed 20 HP; Blocked 19 dmg |
| 116 | 8 | `combat` | 300/300hp +2shd 24atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST OUTLAW 95/124hp (6/9) | `move 5` — (3,1-4,1) 3C +3cactus | Dealt 29 dmg; +1 EXTRA TURN |
| 117 | 8 | `combat` | 300/300hp +2shd 24atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST OUTLAW 66/124hp (6/9) | `move 3` — (2,2-3,2) 3G+5C +TURN FIRE:SNAP_SHOT FIRE:DUST_CLOAK | Cast SNAP SHOT, DUST CLOAK; Dealt 46 dmg; +1 EXTRA TURN |
| 118 | 8 | `combat` | 300/300hp +23shd 24atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 5/6) | [1]*DUST OUTLAW 20/124hp (6/9) | `tmove 1 7` — (3,3-3,4) 4X ~35dmg +TURN | Dealt 20 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 119 | 8 | `bounty_draft` | 300/300hp +23shd 24atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 5/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 9 (HP 300->300) |
| 120 | 9 | `combat` | 300/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 4` — (2,4-2,5) 5T +TURN | +1 EXTRA TURN |
| 121 | 9 | `combat` | 300/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 5` — (3,5-3,6) 4X ~38dmg +TURN | Dealt 38 dmg; +1 EXTRA TURN |
| 122 | 9 | `combat` | 300/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 108/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 4` — (1,4-2,4) 4S +TURN | +1 EXTRA TURN |
| 123 | 9 | `combat` | 300/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 108/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 1` — (3,4-3,5) 3X ~26dmg | Dealt 26 dmg; Took 17 dmg |
| 124 | 9 | `combat` | 283/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 82/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 4` — (2,5-3,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 17 HP |
| 125 | 9 | `combat` | 300/300hp +23shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 82/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 8` — (5,6-6,6) 3C +3cactus | Blocked 17 dmg |
| 126 | 9 | `combat` | 300/300hp +6shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 82/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 5` — (2,6-2,7) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK |
| 127 | 9 | `combat` | 300/300hp +29shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 82/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 2` — (4,3-4,4) 3T | Enemy cast DYNAMITE KID: TNT TOSS; Took 13 dmg (29 blocked) |
| 128 | 9 | `combat` | 287/300hp 26atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 82/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 1` — (0,7-1,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; Took 20 dmg |
| 129 | 9 | `combat` | 267/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 26/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 1` — (2,6-2,7) 3C +3cactus | (2,6-2,7) 3C +3cactus |
| 130 | 9 | `combat` | 267/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 26/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 0` — (0,4-1,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 33 HP |
| 131 | 9 | `combat` | 300/300hp +23shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 26/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 0` — (0,6-1,6) 3X ~26dmg | Dealt 26 dmg; KO'd DYNAMITE KID |
| 132 | 9 | `combat` | 300/300hp +23shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 140/140hp (3/8) | `move 0` — (1,3-1,4) 3T | (1,3-1,4) 3T |
| 133 | 9 | `combat` | 300/300hp +23shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 140/140hp (3/8) | `tmove 1 0` — (1,4-2,4) 3C +3cactus | (1,4-2,4) 3C +3cactus |
| 134 | 9 | `combat` | 300/300hp +23shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*RATTLER BANDIT 140/140hp (6/8) | `tmove 1 0` — (1,1-2,1) 3T | Blocked 15 dmg |
| 135 | 9 | `combat` | 300/300hp +8shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*RATTLER BANDIT 140/140hp (6/8) | `tmove 1 2` — (4,2-5,2) 3S | (4,2-5,2) 3S |
| 136 | 9 | `combat` | 300/300hp +8shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*RATTLER BANDIT 140/140hp (6/8) | `tmove 1 2` — (3,2-3,3) 3D+3S | Took 7 dmg (8 blocked) |
| 137 | 9 | `combat` | 293/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*RATTLER BANDIT 140/140hp (6/8) | `move 0` — (1,1-2,1) 3X ~26dmg | Dealt 26 dmg |
| 138 | 9 | `combat` | 293/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*RATTLER BANDIT 114/140hp (6/8) | `tmove 1 0` — (0,6-1,6) 3S | (0,6-1,6) 3S |
| 139 | 9 | `combat` | 293/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*RATTLER BANDIT 114/140hp (6/8) | `tmove 1 0` — (2,3-2,4) 3D | Took 15 dmg |
| 140 | 9 | `combat` | 278/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*RATTLER BANDIT 114/140hp (6/8) | `tmove 1 1` — (1,5-2,5) 4D +TURN | +1 EXTRA TURN |
| 141 | 9 | `combat` | 278/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*RATTLER BANDIT 114/140hp (6/8) | `move 0` — (0,3-1,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 22 HP; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 10 dmg (23 blocked) |
| 142 | 9 | `combat` | 290/300hp 26atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 114/140hp (3/8) | `move 5` — (2,2-3,2) 4D +TURN | +1 EXTRA TURN |
| 143 | 9 | `combat` | 290/300hp 26atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 114/140hp (3/8) | `move 3` — (3,2-4,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg |
| 144 | 9 | `combat` | 290/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 58/140hp (6/8) | `tmove 1 0` — (2,3-3,3) 3T | Took 15 dmg |
| 145 | 9 | `combat` | 275/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 58/140hp (6/8) | `move 1` — (0,2-1,2) 5C +TURN +5cactus | +1 EXTRA TURN |
| 146 | 9 | `combat` | 275/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6) | [1]*RATTLER BANDIT 58/140hp (6/8) | `move 0` — (0,1-0,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 25 HP; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 29 dmg (23 blocked) |
| 147 | 9 | `combat` | 271/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [1]*RATTLER BANDIT 58/140hp (0/8) | `tmove 1 0` — (2,5-2,6) 3S | Took 18 dmg |
| 148 | 9 | `combat` | 253/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [1]*RATTLER BANDIT 58/140hp (0/8) | `move 0` — (1,2-1,3) 3S+3C +3cactus | +1 EXTRA TURN |
| 149 | 9 | `combat` | 253/300hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6) | [1]*RATTLER BANDIT 58/140hp (0/8) | `move 3` — (3,2-3,3) 3G+3T +3gold | Cast DUST CLOAK; Dealt 31 dmg; Healed 47 HP; Blocked 15 dmg |
| 150 | 9 | `combat` | 300/300hp +8shd 26atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 2/6) | [1]*RATTLER BANDIT 27/140hp (0/8) | `move 0` — (0,0-1,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 27 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 151 | 9 | `bounty_draft` | 300/300hp +8shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 10 (HP 300->330) |
| 152 | 10 | `combat` | 330/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 10` — (4,4-5,4) 5C +TURN +5cactus | +1 EXTRA TURN |
| 153 | 10 | `combat` | 330/330hp 26atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 5/6) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 3` — (1,6-2,6) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Blocked 18 dmg |
| 154 | 10 | `combat` | 330/330hp +5shd 26atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 2/6) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 2` — (2,1-2,2) 3C +3cactus | Took 13 dmg (5 blocked) |
| 155 | 10 | `combat` | 317/330hp 26atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 5/6) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 0` — (0,4-1,4) 3S | (0,4-1,4) 3S |
| 156 | 10 | `combat` | 317/330hp 26atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 5/6) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 0 1` — (3,6-3,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; Took 43 dmg |
| 157 | 10 | `combat` | 274/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6) | [0]*CANYON BRUTE 163/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (6/8) | `move 0` — (1,3-1,4) 3X ~26dmg | Dealt 26 dmg |
| 158 | 10 | `combat` | 274/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6) | [0]*CANYON BRUTE 137/219hp (3/10) · [1]RATTLER BANDIT 146/146hp (6/8) | `move 4` — (3,0-3,1) 3D+3T | (3,0-3,1) 3D+3T |
| 159 | 10 | `combat` | 274/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6) | [0]*CANYON BRUTE 137/219hp (6/10) · [1]RATTLER BANDIT 146/146hp (6/8) | `move 0` — (0,2-1,2) 5T+3C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 51 HP; +1 EXTRA TURN |
| 160 | 10 | `combat` | 325/330hp +23shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [0]*CANYON BRUTE 137/219hp (6/10) · [1]RATTLER BANDIT 146/146hp (6/8) | `move 2` — (3,1-4,1) 4S +TURN | +1 EXTRA TURN |
| 161 | 10 | `combat` | 325/330hp +23shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [0]*CANYON BRUTE 137/219hp (6/10) · [1]RATTLER BANDIT 146/146hp (6/8) | `move 0` — (1,3-1,4) 3C +3cactus | (1,3-1,4) 3C +3cactus |
| 162 | 10 | `combat` | 325/330hp +23shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6) | [0]*CANYON BRUTE 137/219hp (6/10) · [1]RATTLER BANDIT 146/146hp (6/8) | `move 1` — (0,3-0,4) 3T | Enemy cast RATTLER BANDIT: VENOM SHOT; Blocked 18 dmg |
| 163 | 10 | `combat` | 325/330hp +5shd 26atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 5/6) | [0]*CANYON BRUTE 137/219hp (9/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 1` — (2,2-2,3) 3X ~26dmg | Dealt 26 dmg |
| 164 | 10 | `combat` | 325/330hp +5shd 26atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 5/6) | [0]*CANYON BRUTE 111/219hp (9/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 2` — (2,2-2,3) 3C FIRE:DUST_CLOAK | Cast SNAP SHOT, DUST CLOAK; Dealt 56 dmg; Healed 5 HP |
| 165 | 10 | `combat` | 330/330hp +28shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [0]*CANYON BRUTE 55/219hp (9/10) · [1]RATTLER BANDIT 146/146hp (3/8) | `tmove 0 3` — (1,2-2,2) 4X ~38dmg +TURN | Dealt 38 dmg; +1 EXTRA TURN |
| 166 | 10 | `combat` | 330/330hp +28shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [0]*CANYON BRUTE 17/219hp (9/10) · [1]RATTLER BANDIT 146/146hp (3/8) | `tmove 0 2` — (4,3-4,4) 3S | Blocked 18 dmg |
| 167 | 10 | `combat` | 330/330hp +10shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [0]*CANYON BRUTE 17/219hp (9/10) · [1]RATTLER BANDIT 146/146hp (3/8) | `tmove 0 0` — (1,3-2,3) 3T | (1,3-2,3) 3T |
| 168 | 10 | `combat` | 330/330hp +10shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [0]*CANYON BRUTE 17/219hp (9/10) · [1]RATTLER BANDIT 146/146hp (6/8) | `tmove 0 0` — (1,3-2,3) 3X ~26dmg | Dealt 17 dmg; KO'd CANYON BRUTE |
| 169 | 10 | `combat` | 330/330hp +10shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [1]*RATTLER BANDIT 146/146hp (6/8) | `move 9` — (4,6-4,7) 3C +3cactus | (4,6-4,7) 3C +3cactus |
| 170 | 10 | `combat` | 330/330hp +10shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6) | [1]*RATTLER BANDIT 146/146hp (6/8) | `move 7` — (4,3-4,4) 3X ~26dmg | Dealt 26 dmg; Took 8 dmg (10 blocked) |
| 171 | 10 | `combat` | 322/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6) | [1]*RATTLER BANDIT 120/146hp (6/8) | `move 1` — (0,3-0,4) 5T +TURN | Cast DUST CLOAK; Healed 8 HP; +1 EXTRA TURN |
| 172 | 10 | `combat` | 330/330hp +23shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [1]*RATTLER BANDIT 120/146hp (6/8) | `move 6` — (2,6-2,7) 5G +TURN +5gold | +1 EXTRA TURN |
| 173 | 10 | `combat` | 330/330hp +23shd 26atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 2/6) | [1]*RATTLER BANDIT 120/146hp (6/8) | `move 1` — (2,4-2,5) 5S +TURN | +1 EXTRA TURN |
| 174 | 10 | `combat` | 330/330hp +23shd 26atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 2/6) | [1]*RATTLER BANDIT 120/146hp (6/8) | `move 2` — (2,4-2,5) 3C +3cactus | Enemy cast RATTLER BANDIT: VENOM SHOT; Blocked 18 dmg |
| 175 | 10 | `combat` | 330/330hp +5shd 26atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 5/6) | [1]*RATTLER BANDIT 120/146hp (0/8) | `move 5` — (3,6-3,7) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK |
| 176 | 10 | `combat` | 330/330hp +28shd 26atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 2/6) | [1]*RATTLER BANDIT 120/146hp (0/8) | `move 0` — (0,2-1,2) 4S +TURN | Dealt 36 dmg; +1 EXTRA TURN |
| 177 | 10 | `combat` | 330/330hp +28shd 26atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 5/6) | [1]*RATTLER BANDIT 84/146hp (0/8) | `move 14` — (3,5-4,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 84 dmg; KO'd RATTLER BANDIT; Cleared Lv 10 -> power_draft |
| 178 | 10 | `power_draft` | 330/330hp +28shd 26atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 8/6) | (wave cleared) | `pick 0` — Drafted QUICK DRAW (T2 star) | Drafted QUICK DRAW (T2 star); Started Lv 11 (HP 330->330) |
| 179 | 11 | `combat` | 330/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `move 0` — (0,1-1,1) 4D +TURN | +1 EXTRA TURN |
| 180 | 11 | `combat` | 330/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `move 8` — (5,4-5,5) 3S +3star | Took 19 dmg |
| 181 | 11 | `combat` | 311/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 188/188hp (4/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `move 6` — (3,3-3,4) 3G+3T +3gold | Cast SNAP SHOT, DUST CLOAK; Dealt 56 dmg; Healed 19 HP; +1 EXTRA TURN |
| 182 | 11 | `combat` | 330/330hp +23shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 132/188hp (4/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `move 10` — (3,2-3,3) 4C +TURN +4cactus | +1 EXTRA TURN |
| 183 | 11 | `combat` | 330/330hp +23shd 26atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 132/188hp (4/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `move 3` — (1,0-2,0) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK |
| 184 | 11 | `combat` | 330/330hp +46shd 26atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 132/188hp (7/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 3` — (2,6-2,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; Enemy cast BOUNTY HUNTER: SNIPE; Took 6 dmg (46 blocked) |
| 185 | 11 | `combat` | 324/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 76/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 2` — (0,5-1,5) 4S +TURN +4star | +1 EXTRA TURN |
| 186 | 11 | `combat` | 324/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 7/10) | [0]*BOUNTY HUNTER 76/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (3/9) | `move 1` — (0,6-1,6) 3C +3cactus | (0,6-1,6) 3C +3cactus |
| 187 | 11 | `combat` | 324/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 7/10) | [0]*BOUNTY HUNTER 76/188hp (0/9,3/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 6` — (4,3-5,3) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 49 dmg; +1 EXTRA TURN |
| 188 | 11 | `combat` | 324/330hp 26atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 27/188hp (0/9,3/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 1` — (2,7-3,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT, DUST CLOAK; Dealt 27 dmg; Healed 6 HP; KO'd BOUNTY HUNTER; Blocked 17 dmg |
| 189 | 11 | `combat` | 330/330hp +6shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 0/10) | [1]*DUST OUTLAW 140/140hp (3/9) | `move 2` — (4,1-4,2) 3X ~26dmg | Dealt 26 dmg |
| 190 | 11 | `combat` | 330/330hp +6shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 0/10) | [1]*DUST OUTLAW 114/140hp (3/9) | `tmove 1 2` — (0,7-1,7) 3C +3cactus | Took 11 dmg (6 blocked) |
| 191 | 11 | `combat` | 319/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 0/10) | [1]*DUST OUTLAW 114/140hp (3/9) | `move 1` — (0,2-1,2) 4D +TURN | +1 EXTRA TURN |
| 192 | 11 | `combat` | 319/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 0/10) | [1]*DUST OUTLAW 114/140hp (3/9) | `move 0` — (0,6-1,6) 3T | (0,6-1,6) 3T |
| 193 | 11 | `combat` | 319/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 0/10) | [1]*DUST OUTLAW 114/140hp (3/9) | `move 0` — (1,4-2,4) 3S +3star | Took 17 dmg |
| 194 | 11 | `combat` | 302/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 3/10) | [1]*DUST OUTLAW 114/140hp (6/9) | `move 1` — (3,1-3,2) 3T | Cast DUST CLOAK; Healed 28 HP; Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 195 | 11 | `combat` | 330/330hp +3shd 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 3/10) | [1]*DUST OUTLAW 114/140hp (0/9) | `move 3` — (4,2-4,3) 3G+3C +3gold +3cactus | Took 21 dmg (3 blocked) |
| 196 | 11 | `combat` | 309/330hp 26atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 6/10) | [1]*DUST OUTLAW 114/140hp (6/9) | `move 2` — (2,3-3,3) 3C FIRE:DUST_CLOAK | Cast SNAP SHOT, DUST CLOAK; Dealt 56 dmg; Healed 21 HP; Took 14 dmg (23 blocked) |
| 197 | 11 | `combat` | 316/330hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 9/10) | [1]*DUST OUTLAW 58/140hp (6/9) | `move 5` — (4,1-4,2) 4D +TURN | +1 EXTRA TURN |
| 198 | 11 | `combat` | 316/330hp 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 9/10) | [1]*DUST OUTLAW 58/140hp (6/9) | `move 6` — (3,1-3,2) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 49 dmg; +1 EXTRA TURN |
| 199 | 11 | `combat` | 316/330hp 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 2/10) | [1]*DUST OUTLAW 9/140hp (6/9) | `move 3` — (2,3-2,4) 3X ~26dmg | Dealt 9 dmg; KO'd DUST OUTLAW; Cleared Lv 11 -> bounty_draft |
| 200 | 11 | `bounty_draft` | 316/330hp 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 2/10) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 12 (HP 316->360) |
| 201 | 12 | `combat` | 360/360hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `move 8` — (3,6-3,7) 5S +TURN +5star | +1 EXTRA TURN |
| 202 | 12 | `combat` | 360/360hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 5/10) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `move 0` — (0,4-1,4) 4X ~38dmg +TURN | Dealt 38 dmg; +1 EXTRA TURN |
| 203 | 12 | `combat` | 360/360hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 5/10) | [0]*CANYON BRUTE 199/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `tmove 0 5` — (3,0-3,1) 3X ~26dmg+4D +TURN | Dealt 26 dmg; +1 EXTRA TURN |
| 204 | 12 | `combat` | 360/360hp 26atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 9/10) | [0]*CANYON BRUTE 173/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `move 0` — (1,0-2,0) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 49 dmg; +1 EXTRA TURN |
| 205 | 12 | `combat` | 360/360hp 26atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 2/10) | [0]*CANYON BRUTE 124/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `tmove 0 1` — (2,3-2,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 87 dmg; Took 20 dmg |
| 206 | 12 | `combat` | 340/360hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 2/10) | [0]*CANYON BRUTE 37/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `move 1` — (2,3-3,3) 3C +3cactus | (2,3-3,3) 3C +3cactus |
| 207 | 12 | `combat` | 340/360hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 2/10) | [0]*CANYON BRUTE 37/237hp (0/10) · [1]DYNAMITE KID 165/165hp (3/8) | `move 5` — (5,5-6,5) 4G +TURN +4gold | Cast DUST CLOAK; Healed 20 HP; +1 EXTRA TURN |
| 208 | 12 | `combat` | 360/360hp +23shd 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 2/10) | [0]*CANYON BRUTE 37/237hp (0/10) · [1]DYNAMITE KID 165/165hp (3/8) | `tmove 0 1` — (1,4-1,5) 4D +TURN | +1 EXTRA TURN |
| 209 | 12 | `combat` | 360/360hp +23shd 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 2/10) | [0]*CANYON BRUTE 37/237hp (0/10) · [1]DYNAMITE KID 165/165hp (3/8) | `tmove 0 0` — (0,6-1,6) 3X ~26dmg | Dealt 26 dmg |
| 210 | 12 | `combat` | 360/360hp +23shd 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 2/10) | [0]*CANYON BRUTE 11/237hp (0/10) · [1]DYNAMITE KID 165/165hp (6/8) | `move 0` — (0,5-1,5) 4C +TURN +4cactus | +1 EXTRA TURN |
| 211 | 12 | `combat` | 360/360hp +23shd 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 2/10) | [0]*CANYON BRUTE 11/237hp (0/10) · [1]DYNAMITE KID 165/165hp (6/8) | `tmove 0 1` — (2,7-3,7) 3S +3star | (2,7-3,7) 3S +3star |
| 212 | 12 | `combat` | 360/360hp +23shd 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 5/10) | [0]*CANYON BRUTE 11/237hp (3/10) · [1]DYNAMITE KID 165/165hp (6/8) | `move 2` — (3,2-4,2) 3D+3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Enemy cast DYNAMITE KID: TNT TOSS; Blocked 45 dmg |
| 213 | 12 | `combat` | 360/360hp +1shd 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 5/10) | [0]*CANYON BRUTE 11/237hp (3/10) · [1]DYNAMITE KID 165/165hp (3/8) | `tmove 0 7` — (2,5-3,5) 3X ~26dmg | Dealt 11 dmg; KO'd CANYON BRUTE |
| 214 | 12 | `combat` | 360/360hp +1shd 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 5/10) | [1]*DYNAMITE KID 165/165hp (6/8) | `move 4` — (1,5-1,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg |
| 215 | 12 | `combat` | 360/360hp +1shd 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 5/10) | [1]*DYNAMITE KID 109/165hp (6/8) | `move 1` — (2,0-2,1) 3X ~26dmg+3T | Dealt 26 dmg |
| 216 | 12 | `combat` | 360/360hp +1shd 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 5/10) | [1]*DYNAMITE KID 83/165hp (6/8) | `move 3` — (2,4-3,4) 3C +3cactus | Took 18 dmg (1 blocked) |
| 217 | 12 | `combat` | 342/360hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 5/10) | [1]*DYNAMITE KID 83/165hp (6/8) | `move 6` — (3,5-4,5) 3G+3C +3gold FIRE:DUST_CLOAK | Cast DUST CLOAK, QUICK DRAW; Dealt 49 dmg; Healed 18 HP; +1 EXTRA TURN |
| 218 | 12 | `combat` | 360/360hp +23shd 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 2/10) | [1]*DYNAMITE KID 34/165hp (6/8) | `move 4` — (1,5-2,5) 4X ~38dmg +TURN | Dealt 34 dmg; KO'd DYNAMITE KID; Cleared Lv 12 -> bounty_draft |
| 219 | 12 | `bounty_draft` | 360/360hp +23shd 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 2/10) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 13 (HP 360->390) |
| 220 | 13 | `combat` | 390/390hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 4` — (3,3-4,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 221 | 13 | `combat` | 390/390hp 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 11` — (6,5-6,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; Took 19 dmg |
| 222 | 13 | `combat` | 371/390hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 6/10) | [0]*BOUNTY HUNTER 147/203hp (0/9,3/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 0` — (0,2-1,2) 5S +TURN FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 49 dmg; +1 EXTRA TURN |
| 223 | 13 | `combat` | 371/390hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 1/10) | [0]*BOUNTY HUNTER 98/203hp (0/9,3/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 4` — (3,1-3,2) 3X ~26dmg | Dealt 26 dmg; Took 19 dmg |
| 224 | 13 | `combat` | 352/390hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 1/10) | [0]*BOUNTY HUNTER 72/203hp (0/9,3/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 5` — (3,3-3,4) 3X ~26dmg | Dealt 26 dmg |
| 225 | 13 | `combat` | 352/390hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 1/10) | [0]*BOUNTY HUNTER 46/203hp (0/9,6/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 0` — (2,3-3,3) 3S +3star | Enemy cast BOUNTY HUNTER: TONIC SWIG; Enemy healed 28 HP |
| 226 | 13 | `combat` | 352/390hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 4/10) | [0]*BOUNTY HUNTER 74/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (6/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 3` — (2,3-2,4) 3S +3star | Dealt 74 dmg; KO'd BOUNTY HUNTER; +1 EXTRA TURN |
| 227 | 13 | `combat` | 352/390hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 7/10) | [1]*RATTLER BANDIT 164/164hp (6/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 7` — (5,5-5,6) 3T | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 228 | 13 | `combat` | 334/390hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 7/10) | [1]*RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 1 2` — (1,1-2,1) 3S+3C +3cactus FIRE:QUICK_DRAW | Cast DUST CLOAK, QUICK DRAW; Dealt 49 dmg; Healed 56 HP; +1 EXTRA TURN |
| 229 | 13 | `combat` | 390/390hp +23shd 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 0/10) | [1]*RATTLER BANDIT 115/164hp (0/8) · [2]DUST OUTLAW 151/151hp (6/9) | `move 2` — (2,4-2,5) 3X ~26dmg+3C +3cactus | Dealt 26 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 230 | 13 | `combat` | 390/390hp +3shd 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 3/10) | [1]*RATTLER BANDIT 89/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 0` — (0,2-1,2) 3S +3star | Cast DUST CLOAK; +1 EXTRA TURN |
| 231 | 13 | `combat` | 390/390hp +26shd 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 6/10) | [1]*RATTLER BANDIT 89/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 1` — (2,1-3,1) 3C +3cactus | Dealt 31 dmg |
| 232 | 13 | `combat` | 390/390hp +26shd 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 6/10) | [1]*RATTLER BANDIT 58/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 0` — (0,1-1,1) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK |
| 233 | 13 | `combat` | 390/390hp +49shd 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 6/10) | [1]*RATTLER BANDIT 58/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 0` — (1,0-1,1) 3T | Blocked 18 dmg |
| 234 | 13 | `combat` | 390/390hp +31shd 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 6/10) | [1]*RATTLER BANDIT 58/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 7` — (4,4-4,5) 3D+3C +3cactus | Cast QUICK DRAW; Dealt 49 dmg; +1 EXTRA TURN |
| 235 | 13 | `combat` | 390/390hp +31shd 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 1/10) | [1]*RATTLER BANDIT 9/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 6` — (2,7-3,7) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Blocked 18 dmg |
| 236 | 13 | `combat` | 390/390hp +36shd 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 1/10) | [1]*RATTLER BANDIT 9/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 7` — (5,4-5,5) 3T | Dealt 9 dmg; KO'd RATTLER BANDIT |
| 237 | 13 | `combat` | 390/390hp +36shd 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 1/10) | [2]*DUST OUTLAW 151/151hp (6/9) | `move 1` — (0,4-0,5) 3C +3cactus | Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 238 | 13 | `combat` | 390/390hp +16shd 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 1/10) | [2]*DUST OUTLAW 151/151hp (0/9) | `tmove 2 3` — (1,3-1,4) 3T | Took 2 dmg (16 blocked) |
| 239 | 13 | `combat` | 388/390hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 1/10) | [2]*DUST OUTLAW 151/151hp (0/9) | `tmove 2 0` — (1,1-2,1) 3D | Took 18 dmg |
| 240 | 13 | `combat` | 370/390hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 1/10) | [2]*DUST OUTLAW 151/151hp (0/9) | `move 0` — (5,1-6,1) 3G +3gold | (5,1-6,1) 3G +3gold |
| 241 | 13 | `combat` | 370/390hp 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 1/10) | [2]*DUST OUTLAW 151/151hp (0/9) | `move 0` — (4,2-4,3) 3S +3star | (4,2-4,3) 3S +3star |
| 242 | 13 | `combat` | 370/390hp 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 4/10) | [2]*DUST OUTLAW 151/151hp (6/9) | `move 0` — (0,6-1,6) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 20 HP; Blocked 18 dmg |
| 243 | 13 | `combat` | 390/390hp +5shd 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 4/10) | [2]*DUST OUTLAW 151/151hp (6/9) | `tmove 2 9` — (6,0-6,1) 3C +3cactus | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 15 dmg (5 blocked) |
| 244 | 13 | `combat` | 375/390hp 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 4/10) | [2]*DUST OUTLAW 151/151hp (0/9) | `move 2` — (1,1-1,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 15 HP; Blocked 18 dmg |
| 245 | 13 | `combat` | 390/390hp +5shd 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 4/10) | [2]*DUST OUTLAW 151/151hp (0/9) | `move 1` — (0,4-1,4) 4T +TURN | +1 EXTRA TURN |
| 246 | 13 | `combat` | 390/390hp +5shd 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 4/10) | [2]*DUST OUTLAW 151/151hp (0/9) | `move 0` — (1,1-1,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; Took 13 dmg (5 blocked) |
| 247 | 13 | `combat` | 377/390hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 4/10) | [2]*DUST OUTLAW 95/151hp (0/9) | `tmove 2 1` — (4,3-4,4) 3S +3star | (4,3-4,4) 3S +3star |
| 248 | 13 | `combat` | 377/390hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 7/10) | [2]*DUST OUTLAW 95/151hp (0/9) | `tmove 2 1` — (5,6-6,6) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 49 dmg; +1 EXTRA TURN |
| 249 | 13 | `combat` | 377/390hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 0/10) | [2]*DUST OUTLAW 46/151hp (0/9) | `move 0` — (2,0-3,0) 3T | (2,0-3,0) 3T |
| 250 | 13 | `combat` | 377/390hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 0/10) | [2]*DUST OUTLAW 46/151hp (0/9) | `tmove 2 0` — (5,3-5,4) 3T | Took 18 dmg |
| 251 | 13 | `combat` | 359/390hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 0/10) | [2]*DUST OUTLAW 46/151hp (0/9) | `tmove 2 0` — (1,0-2,0) 3S +3star | (1,0-2,0) 3S +3star |
| 252 | 13 | `combat` | 359/390hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 3/10) | [2]*DUST OUTLAW 46/151hp (3/9) | `tmove 2 0` — (0,1-1,1) 3C +3cactus | (0,1-1,1) 3C +3cactus |
| 253 | 13 | `combat` | 359/390hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 3/10) | [2]*DUST OUTLAW 46/151hp (3/9) | `move 0` — (0,0-0,1) 3T | Cast DUST CLOAK; Healed 31 HP |
| 254 | 13 | `combat` | 390/390hp +23shd 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 3/10) | [2]*DUST OUTLAW 46/151hp (3/9) | `move 5` — (2,4-3,4) 4C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; +1 EXTRA TURN |
| 255 | 13 | `combat` | 390/390hp +46shd 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [2]*DUST OUTLAW 46/151hp (3/9) | `tmove 2 0` — (0,4-0,5) 3T | (0,4-0,5) 3T |
| 256 | 13 | `combat` | 390/390hp +46shd 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [2]*DUST OUTLAW 46/151hp (6/9) | `tmove 2 4` — (2,5-2,6) 3G+3S +3gold +3star | Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 257 | 13 | `combat` | 390/390hp +26shd 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 6/10) | [2]*DUST OUTLAW 46/151hp (0/9) | `tmove 2 4` — (2,3-2,4) 3G+3C FIRE:SNAP_SHOT +3cactus | Cast SNAP SHOT; Dealt 46 dmg; KO'd DUST OUTLAW; Cleared Lv 13 -> bounty_draft |
| 258 | 13 | `bounty_draft` | 390/390hp +26shd 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 6/10) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 14 (HP 390->390) |
| 259 | 14 | `combat` | 390/390hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 11` — (4,3-4,4) 3S +3star | (4,3-4,4) 3S +3star |
| 260 | 14 | `combat` | 390/390hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]DYNAMITE KID 177/177hp (3/8) | `move 11` — (4,5-4,6) 3S +3star | +1 EXTRA TURN |
| 261 | 14 | `combat` | 390/390hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]DYNAMITE KID 177/177hp (3/8) | `move 4` — (2,3-3,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Blocked 22 dmg |
| 262 | 14 | `combat` | 390/390hp +4shd 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]DYNAMITE KID 177/177hp (3/8) | `move 11` — (5,2-6,2) 4D +TURN | +1 EXTRA TURN |
| 263 | 14 | `combat` | 390/390hp +4shd 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]DYNAMITE KID 177/177hp (3/8) | `move 5` — (2,6-2,7) 3X ~28dmg | Dealt 28 dmg |
| 264 | 14 | `combat` | 390/390hp +4shd 28atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 227/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 0 2` — (3,4-4,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg |
| 265 | 14 | `combat` | 390/390hp +4shd 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 160/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]DYNAMITE KID 177/177hp (6/8) | `move 4` — (3,1-4,1) 3C +3cactus | +1 EXTRA TURN |
| 266 | 14 | `combat` | 390/390hp +4shd 28atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 160/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]DYNAMITE KID 177/177hp (6/8) | `move 1` — (1,0-2,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg |
| 267 | 14 | `combat` | 390/390hp +4shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 93/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,6/9) · [2]DYNAMITE KID 177/177hp (6/8) | `move 1` — (0,5-1,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK |
| 268 | 14 | `combat` | 390/390hp +30shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 93/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (3/9,6/9) · [2]DYNAMITE KID 177/177hp (6/8) | `tmove 0 5` — (2,2-3,2) 3S +3star | Enemy cast DYNAMITE KID: TNT TOSS; Blocked 25 dmg |
| 269 | 14 | `combat` | 390/390hp +5shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 9/10) | [0]*CANYON BRUTE 93/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (6/9,6/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 0` — (0,4-1,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 270 | 14 | `combat` | 390/390hp +5shd 28atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 9/10) | [0]*CANYON BRUTE 93/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (6/9,6/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 0 0` — (1,3-2,3) 3T | Enemy cast CANYON BRUTE: HEAVY BLAST, BOUNTY HUNTER: SNIPE, BOUNTY HUNTER: TONIC SWIG; Took 71 dmg (5 blocked) |
| 271 | 14 | `combat` | 319/390hp 28atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 7/10) | [0]*CANYON BRUTE 93/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 0 0` — (2,1-3,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg; Took 22 dmg |
| 272 | 14 | `combat` | 297/390hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 7/10) | [0]*CANYON BRUTE 26/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (5/9,3/9) · [2]DYNAMITE KID 177/177hp (3/8) | `move 1` — (0,2-1,2) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 85 dmg; KO'd CANYON BRUTE; +1 EXTRA TURN |
| 273 | 14 | `combat` | 297/390hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [1]*BOUNTY HUNTER 151/210hp (5/9,3/9) · [2]DYNAMITE KID 177/177hp (3/8) | `move 4` — (2,2-2,3) 4C +TURN +4cactus | +1 EXTRA TURN |
| 274 | 14 | `combat` | 297/390hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 0/10) | [1]*BOUNTY HUNTER 151/210hp (5/9,3/9) · [2]DYNAMITE KID 177/177hp (3/8) | `move 0` — (0,4-1,4) 4G +TURN +4gold | Cast SNAP SHOT; Dealt 101 dmg; +1 EXTRA TURN |
| 275 | 14 | `combat` | 297/390hp 28atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 0/10) | [1]*BOUNTY HUNTER 50/210hp (5/9,3/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 1 0` — (2,5-2,6) 3T | (2,5-2,6) 3T |
| 276 | 14 | `combat` | 297/390hp 28atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 0/10) | [1]*BOUNTY HUNTER 50/210hp (5/9,6/9) · [2]DYNAMITE KID 177/177hp (3/8) | `move 8` — (4,2-4,3) 3S +3star | Enemy cast BOUNTY HUNTER: TONIC SWIG; Took 48 dmg; Enemy healed 28 HP |
| 277 | 14 | `combat` | 249/390hp 28atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6), [2]QUICK DRAW(T2 3/10) | [1]*BOUNTY HUNTER 78/210hp (5/9,0/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 1 2` — (1,4-2,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 68 HP; Blocked 22 dmg |
| 278 | 14 | `combat` | 317/390hp +4shd 28atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 3/10) | [1]*BOUNTY HUNTER 78/210hp (8/9,0/9) · [2]DYNAMITE KID 177/177hp (7/8) | `tmove 1 6` — (5,3-5,4) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg; +1 EXTRA TURN |
| 279 | 14 | `combat` | 317/390hp +4shd 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]QUICK DRAW(T2 3/10) | [1]*BOUNTY HUNTER 11/210hp (8/9,0/9) · [2]DYNAMITE KID 177/177hp (7/8) | `tmove 1 11` — (5,3-6,3) 3D+4C +TURN +4cactus | Dealt 11 dmg; KO'd BOUNTY HUNTER; +1 EXTRA TURN |
| 280 | 14 | `combat` | 317/390hp +4shd 28atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 7/10) | [2]*DYNAMITE KID 177/177hp (7/8) | `move 7` — (5,4-6,4) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 59 dmg; +1 EXTRA TURN |
| 281 | 14 | `combat` | 317/390hp +4shd 28atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 0/10) | [2]*DYNAMITE KID 118/177hp (7/8) | `tmove 2 0` — (0,1-1,1) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 68 HP; Enemy cast DYNAMITE KID: TNT TOSS; Blocked 25 dmg |
| 282 | 14 | `combat` | 385/390hp +5shd 28atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 0/10) | [2]*DYNAMITE KID 118/177hp (0/8) | `tmove 2 3` — (4,6-4,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg |
| 283 | 14 | `combat` | 385/390hp +5shd 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 0/10) | [2]*DYNAMITE KID 51/177hp (0/8) | `tmove 2 0` — (2,5-3,5) 3D | Took 16 dmg (5 blocked) |
| 284 | 14 | `combat` | 369/390hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 0/10) | [2]*DYNAMITE KID 51/177hp (3/8) | `move 6` — (3,5-4,5) 3X ~28dmg+3G +3gold | Dealt 28 dmg; Took 40 dmg |
| 285 | 14 | `combat` | 329/390hp 28atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 0/10) | [2]*DYNAMITE KID 23/177hp (6/8) | `tmove 2 6` — (4,0-4,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 23 dmg; KO'd DYNAMITE KID; Cleared Lv 14 -> bounty_draft |
| 286 | 14 | `bounty_draft` | 329/390hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 0/10) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 15 (HP 329->420) |
| 287 | 15 | `combat` | 420/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 8` — (5,4-6,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 288 | 15 | `combat` | 420/420hp 28atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 0` — (0,2-1,2) 4D+3C +TURN +3cactus | +1 EXTRA TURN |
| 289 | 15 | `combat` | 420/420hp 28atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6), [2]QUICK DRAW(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 1` — (1,1-1,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK |
| 290 | 15 | `combat` | 420/420hp +26shd 28atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (3/9,0/10) · [1]DYNAMITE KID 183/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 10` — [target 1] (4,5-5,5) 5G +TURN FIRE:SNAP_SHOT | Targeted [1] DYNAMITE KID; Cast SNAP SHOT; Dealt 67 dmg; +1 EXTRA TURN |
| 291 | 15 | `combat` | 420/420hp +26shd 28atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,0/10) · [1]*DYNAMITE KID 116/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 5` — (3,3-4,3) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg; +1 EXTRA TURN |
| 292 | 15 | `combat` | 420/420hp +26shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 3/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,0/10) · [1]*DYNAMITE KID 49/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 6` — (4,5-5,5) 3S +3star | Dealt 39 dmg |
| 293 | 15 | `combat` | 420/420hp +26shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 6/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,3/10) · [1]*DYNAMITE KID 10/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 0` — (0,4-0,5) 3X ~28dmg | Dealt 10 dmg; KO'd DYNAMITE KID |
| 294 | 15 | `combat` | 420/420hp +26shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 6/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (6/9,3/10) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 2 7` — [target 2] (5,6-6,6) 3X ~28dmg | Targeted [2] RATTLER BANDIT; Dealt 28 dmg |
| 295 | 15 | `combat` | 420/420hp +26shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 6/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (6/9,6/10) · [2]*RATTLER BANDIT 148/176hp (6/8) | `tmove 2 1` — (1,5-1,6) 3X ~28dmg | Dealt 28 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Blocked 18 dmg |
| 296 | 15 | `combat` | 420/420hp +8shd 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 6/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (6/9,9/10) · [2]*RATTLER BANDIT 120/176hp (0/8) | `tmove 2 5` — (2,3-3,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 297 | 15 | `combat` | 420/420hp +8shd 28atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6), [2]QUICK DRAW(T2 6/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (6/9,9/10) · [2]*RATTLER BANDIT 120/176hp (0/8) | `move 1` — (1,0-1,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg; +1 EXTRA TURN |
| 298 | 15 | `combat` | 420/420hp +8shd 28atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 9/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (6/9,9/10) · [2]*RATTLER BANDIT 53/176hp (0/8) | `tmove 2 1` — (0,6-1,6) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 53 dmg; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 299 | 15 | `combat` | 420/420hp +8shd 28atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 2/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (6/9,9/10) | `move 0` — (0,4-1,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Blocked 29 dmg |
| 300 | 15 | `combat` | 420/420hp +5shd 28atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 2/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (6/9,9/10) | `move 5` — (2,5-3,5) 3C +3cactus | Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY; Took 29 dmg (5 blocked) |
| 301 | 15 | `combat` | 391/420hp 28atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 2/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,9/10) | `tmove 0 4` — (3,6-3,7) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Dealt 49 dmg; Healed 29 HP; +1 EXTRA TURN |
| 302 | 15 | `combat` | 420/420hp +26shd 28atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 9/10) | [0]*EL DIABLO - BANDIT BOSS 457/506hp (0/9,9/10) | `move 1` — (2,2-2,3) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 93 dmg; +1 EXTRA TURN |
| 303 | 15 | `combat` | 420/420hp +26shd 28atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 2/10) | [0]*EL DIABLO - BANDIT BOSS 364/506hp (0/9,9/10) | `tmove 0 6` — (5,5-5,6) 3C +3cactus | Took 3 dmg (26 blocked) |
| 304 | 15 | `combat` | 417/420hp 28atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 2/10) | [0]*EL DIABLO - BANDIT BOSS 364/506hp (0/9,9/10) | `move 0` — (0,2-1,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 3 HP; Enemy cast EL DIABLO - BANDIT BOSS: DIABLO CURSE; Took 25 dmg (26 blocked); Enemy healed 32 HP |
| 305 | 15 | `combat` | 395/420hp 28atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 2/10) | [0]*EL DIABLO - BANDIT BOSS 396/506hp (4/9,0/10) | `move 0` — (0,3-0,4) 3C +3cactus | (0,3-0,4) 3C +3cactus |
| 306 | 15 | `combat` | 395/420hp 28atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 2/10) | [0]*EL DIABLO - BANDIT BOSS 396/506hp (7/9,0/10) | `move 1` — (3,2-4,2) 4D +TURN | Cast DUST CLOAK; Healed 25 HP; +1 EXTRA TURN |
| 307 | 15 | `combat` | 420/420hp +26shd 28atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 2/10) | [0]*EL DIABLO - BANDIT BOSS 396/506hp (7/9,0/10) | `move 4` — (4,0-5,0) 3S +3star | Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY; Took 37 dmg (26 blocked) |
| 308 | 15 | `combat` | 383/420hp 28atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 5/10) | [0]*EL DIABLO - BANDIT BOSS 396/506hp (0/9,0/10) | `move 2` — (3,5-4,5) 3D | (3,5-4,5) 3D |
| 309 | 15 | `combat` | 383/420hp 28atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 5/10) | [0]*EL DIABLO - BANDIT BOSS 396/506hp (3/9,0/10) | `tmove 0 0` — (5,0-5,1) 3T | (5,0-5,1) 3T |
| 310 | 15 | `combat` | 383/420hp 28atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 5/10) | [0]*EL DIABLO - BANDIT BOSS 396/506hp (3/9,0/10) | `move 2` — (4,0-4,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg; Took 29 dmg |
| 311 | 15 | `combat` | 354/420hp 28atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 5/10) | [0]*EL DIABLO - BANDIT BOSS 329/506hp (3/9,3/10) | `move 5` — (5,5-6,5) 3T | Took 29 dmg |
| 312 | 15 | `combat` | 325/420hp 28atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 5/10) | [0]*EL DIABLO - BANDIT BOSS 329/506hp (3/9,3/10) | `move 3` — (0,4-1,4) 3D+3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 73 HP |
| 313 | 15 | `combat` | 398/420hp +26shd 28atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 5/10) | [0]*EL DIABLO - BANDIT BOSS 329/506hp (6/9,3/10) | `move 6` — (4,4-4,5) 3D | Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY; Took 66 dmg (26 blocked) |
| 314 | 15 | `combat` | 332/420hp 28atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 5/10) | [0]*EL DIABLO - BANDIT BOSS 329/506hp (0/9,7/10) | `move 8` — (4,2-5,2) 3C +3cactus | Dealt 34 dmg |
| 315 | 15 | `combat` | 332/420hp 28atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 5/10) | [0]*EL DIABLO - BANDIT BOSS 295/506hp (0/9,7/10) | `move 1` — (2,5-2,6) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg; +1 EXTRA TURN |
| 316 | 15 | `combat` | 332/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 5/10) | [0]*EL DIABLO - BANDIT BOSS 228/506hp (0/9,7/10) | `move 3` — (2,5-2,6) 4D +TURN | +1 EXTRA TURN |
| 317 | 15 | `combat` | 332/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 5/10) | [0]*EL DIABLO - BANDIT BOSS 228/506hp (0/9,7/10) | `tmove 0 0` — (0,5-0,6) 3X ~28dmg | Dealt 28 dmg |
| 318 | 15 | `combat` | 332/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 5/10) | [0]*EL DIABLO - BANDIT BOSS 200/506hp (0/9,7/10) | `tmove 0 0` — (2,3-3,3) 3D | Took 29 dmg |
| 319 | 15 | `combat` | 303/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 5/10) | [0]*EL DIABLO - BANDIT BOSS 200/506hp (0/9,7/10) | `tmove 0 2` — (1,2-1,3) 3S +3star | (1,2-1,3) 3S +3star |
| 320 | 15 | `combat` | 303/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 8/10) | [0]*EL DIABLO - BANDIT BOSS 200/506hp (0/9,7/10) | `tmove 0 2` — (3,4-3,5) 3X ~28dmg | Dealt 28 dmg; Took 64 dmg |
| 321 | 15 | `combat` | 239/420hp 28atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 8/10) | [0]*EL DIABLO - BANDIT BOSS 172/506hp (7/9,7/10) | `tmove 0 4` — (3,1-3,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg |
| 322 | 15 | `combat` | 239/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 8/10) | [0]*EL DIABLO - BANDIT BOSS 105/506hp (7/9,7/10) | `move 6` — (2,0-2,1) 5T +TURN | +1 EXTRA TURN |
| 323 | 15 | `combat` | 239/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 8/10) | [0]*EL DIABLO - BANDIT BOSS 105/506hp (7/9,7/10) | `move 4` — (2,3-2,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 73 HP; Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY; Took 8 dmg (26 blocked) |
| 324 | 15 | `combat` | 304/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 8/10) | [0]*EL DIABLO - BANDIT BOSS 105/506hp (0/9,7/10) | `move 8` — (4,3-5,3) 3T | Enemy cast EL DIABLO - BANDIT BOSS: DIABLO CURSE; Took 22 dmg; Enemy healed 32 HP |
| 325 | 15 | `combat` | 282/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 8/10) | [0]*EL DIABLO - BANDIT BOSS 137/506hp (0/9,0/10) | `move 1` — (1,5-2,5) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 59 dmg; +1 EXTRA TURN |
| 326 | 15 | `combat` | 282/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 1/10) | [0]*EL DIABLO - BANDIT BOSS 78/506hp (0/9,0/10) | `tmove 0 0` — (1,4-1,5) 3T | Took 29 dmg |
| 327 | 15 | `combat` | 253/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 1/10) | [0]*EL DIABLO - BANDIT BOSS 78/506hp (0/9,0/10) | `tmove 0 0` — (1,6-1,7) 3T | (1,6-1,7) 3T |
| 328 | 15 | `combat` | 253/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 1/10) | [0]*EL DIABLO - BANDIT BOSS 78/506hp (3/9,0/10) | `move 2` — (4,3-4,4) 3D | Took 29 dmg |
| 329 | 15 | `combat` | 224/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]QUICK DRAW(T2 1/10) | [0]*EL DIABLO - BANDIT BOSS 78/506hp (3/9,0/10) | `tmove 0 2` — (2,2-3,2) 3C +3cactus | (2,2-3,2) 3C +3cactus |
| 330 | 15 | `combat` | 224/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 1/10) | [0]*EL DIABLO - BANDIT BOSS 78/506hp (3/9,0/10) | `tmove 0 0` — (0,5-1,5) 3X ~28dmg | Dealt 28 dmg |
| 331 | 15 | `combat` | 224/420hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 1/10) | [0]*EL DIABLO - BANDIT BOSS 50/506hp (6/9,0/10) | `move 1` — (1,5-1,6) 3X ~28dmg+3G +3gold | Dealt 28 dmg; Took 29 dmg |
| 332 | 15 | `combat` | 195/420hp 28atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 5/6), [2]QUICK DRAW(T2 1/10) | [0]*EL DIABLO - BANDIT BOSS 22/506hp (6/9,0/10) | `tmove 0 3` — (2,4-2,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 22 dmg; KO'd EL DIABLO - BANDIT BOSS; Cleared Lv 15 -> VICTORY! |

<details>
<summary>Board States & Raw JSON Replies by Turn (332 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":0} -> move 0 | tok=779p(512c)+5o 454ms
  r0:GTXTXTGD r1:XTCCDCSX r2:TGGDSTDT r3:SDXDGSXX r4:GTSCCTXD r5:TXGCSGCD r6:DTXDSTCT
#002 Lv01 T02 [combat] reply={"m":0} -> move 0 | tok=764p(512c)+5o 482ms
  r0:GCTSXDGD r1:XSXDDTSX r2:GDGTXTDT r3:SDXTGSXX r4:GTSCCTXD r5:TXGCSGCD r6:DTXDSTCT
#003 Lv01 T03 [combat] reply={"m":0} -> move 0 | tok=803p(512c)+5o 496ms
  r0:GGTDCDGD r1:XTXSXTSX r2:GXGTXTDT r3:SCXTGSXX r4:GSSCCTXD r5:XDGCSGCD r6:DDXDSTCT
#004 Lv01 T04 [combat] reply={"m":0} -> move 0 | tok=749p(512c)+5o 427ms
  r0:GXSSCDGD r1:GDTDXTSX r2:XTCSXTDT r3:CGXTGSXX r4:GXSCCTXD r5:XDGCSGCD r6:DDXDSTCT
#005 Lv01 T05 [combat] reply={"m":0} -> move 0 | tok=813p(384c)+5o 470ms
  r0:DTSSCGGD r1:GXSDXCSX r2:GDTSXGDT r3:XTCTGDXX r4:CGXCCSXD r5:GXSCSGCD r6:XDGXSTCT
#006 Lv01 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=829p(384c)+9o 458ms
  r0:DTCXCGGD r1:GTSGXCSX r2:GXDGXGDT r3:XDCSGDXX r4:CGXCCSXD r5:GXSCSGCD r6:XDGXSTCT
#007 Lv01 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=829p(384c)+9o 446ms
  r0:DTCGGTDD r1:GTSXCGSX r2:GXDGXCDT r3:XDCSXDXX r4:CGXCCSXD r5:GXSCSGCD r6:XDGXSTCT
#008 Lv01 T07 [bounty_draft] reply={"p":0} -> pick 0 | tok=703p(384c)+5o 630ms
#009 Lv02 T01 [combat] reply={"m":13} -> move 13 | tok=956p(512c)+5o 465ms
  r0:CXTCCSCX r1:GCTTCDCT r2:CGXCTTXT r3:GXTSXGSS r4:CGTTDXGC r5:CDDTSXST r6:GSGXCCGT
#010 Lv02 T02 [combat] reply={"m":0} -> move 0 | tok=842p(384c)+5o 463ms
  r0:CCGXCDTD r1:GXTTDCSX r2:CSXDCXCT r3:XGTSGDXT r4:CCTTDDGC r5:CDDTSTST r6:GSGXCCGT
#011 Lv02 T03 [combat] reply={"m":4} -> move 4 | tok=880p(384c)+5o 483ms
  r0:SGCXSXDD r1:GXTTCDTX r2:CSXDDXST r3:XGGSGDXT r4:CCXTDDGC r5:CDDTSTST r6:GSGXCCGT
#012 Lv02 T04 [combat] reply={"m":5} -> move 5 | tok=847p(384c)+5o 751ms
  r0:SGCXSXDD r1:GXTTCTTX r2:CSXDXSST r3:XGGSGCXT r4:CCXTDXGC r5:CDDTSTST r6:GSGXCCGT
#013 Lv02 T05 [combat] reply={"m":6} -> move 6 | tok=870p(384c)+5o 459ms
  r0:GCXDSXDD r1:GXDXCTTX r2:XGCTXSST r3:CSTDSCXT r4:SCXTDXGC r5:GDDTSTST r6:GSGXCCGT
#014 Lv02 T06 [combat] reply={"m":5} -> move 5 | tok=925p(384c)+5o 506ms
  r0:GCXDSXDD r1:GXDXCTTX r2:XGCSXSST r3:CSDCSCXT r4:SCXDDXGC r5:GDDXSTST r6:GSGXCCGT
#015 Lv02 T07 [combat] reply={"m":4} -> move 4 | tok=1066p(384c)+5o 471ms
  r0:GCXSXSCX r1:GXDDSSXD r2:XGCXCXDX r3:CSDCXCXT r4:SCXDDXGC r5:GDDXSTST r6:GSGXCCGT
#016 Lv02 T08 [combat] reply={"m":8} -> move 8 | tok=951p(384c)+5o 392ms
  r0:CCTCXDCX r1:TXGXCSXD r2:SCCTDGDX r3:CSTCCXXT r4:SCGGCCGC r5:GDCSXXST r6:GSGXSTGT
#017 Lv02 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=839p(384c)+9o 399ms
  r0:SGXSSTCX r1:SXTCTDXD r2:XGGCXSDX r3:CSTXCGXT r4:TXGTDXGC r5:GDCGCCST r6:GSGSSTGT
#018 Lv02 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=868p(384c)+9o 404ms
  r0:SGDXDTSG r1:SXXSSDCD r2:XGDCTTDS r3:CSXCXSXT r4:TXTXCGGC r5:GDGTDXST r6:GSTSSTGT
#019 Lv02 T10 [bounty_draft] reply={"p":0} -> pick 0 | tok=705p(384c)+5o 618ms
#020 Lv03 T01 [combat] reply={"m":8} -> move 8 | tok=914p(384c)+5o 473ms
  r0:TXDGGXXS r1:CXTCTDTS r2:DSCSCSDD r3:DTGGCGST r4:CSCGSSXX r5:GSGSXCDG r6:TDXSGTXC
#021 Lv03 T02 [combat] reply={"m":0} -> move 0 | tok=855p(384c)+5o 393ms
  r0:TXGSCXTG r1:CGTDSDDS r2:DSTSTTGS r3:DGDXGSST r4:CSCGCSXX r5:GCGSXCDG r6:TDXGGTXC
#022 Lv03 T03 [combat] reply={"m":2} -> move 2 | tok=884p(384c)+5o 504ms
  r0:TXGDSCSG r1:CGGSCGTS r2:DSTXCXGS r3:DGDDGSST r4:CSCGCSXX r5:GCGSXCDG r6:TDXGGTXC
#023 Lv03 T04 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=993p(384c)+9o 517ms
  r0:TXGDSCCG r1:CGGSCDCS r2:DSTXCCSG r3:DGDDGGTS r4:CSCGCSGT r5:GCGSXCDG r6:TDXGGTXC
#024 Lv03 T05 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=818p(384c)+9o 579ms
  r0:TXGXCCTX r1:CGGTSDXD r2:DSTDCSGS r3:DGDDXDCG r4:CSCSGSTT r5:GCSXXCDG r6:TDXDGTXC
#025 Lv03 T06 [combat] reply={"m":1} -> move 1 | tok=836p(384c)+5o 377ms
  r0:TTCDSCTX r1:CGGTCDXD r2:DSGTSSGS r3:DGTDCDCG r4:CSDDXSTT r5:GCCSGCDG r6:TDSDGTXC
#026 Lv03 T07 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=875p(384c)+9o 420ms
  r0:GGDDSTGX r1:TTCTSCTD r2:CGGTCDXG r3:DSGDCDCG r4:DGTDXSTT r5:GSDSGCDG r6:TDSDGTXC
#027 Lv03 T08 [combat] reply={"m":5} -> move 5 | tok=860p(384c)+5o 414ms
  r0:GGDCSTGX r1:TTCTSCTD r2:CGGXCDXG r3:DSGTCDCG r4:DGTDXSTT r5:GSSTGCDG r6:TDSTGTXC
#028 Lv03 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=829p(384c)+9o 481ms
  r0:GGDTSTGX r1:TTCXSCTD r2:CGGDCDXG r3:DSGXCDCG r4:DGDCXSTT r5:GSSTGCDG r6:TDSXGTXC
#029 Lv03 T10 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=875p(384c)+9o 422ms
  r0:SXTXGTGX r1:TTDXDSTD r2:CGGDCDXG r3:DSGXSDCG r4:DGDCXSTT r5:GSSTGCDG r6:TDSXGTXC
#030 Lv03 T11 [combat] reply={"m":3} -> move 3 | tok=852p(384c)+5o 489ms
  r0:GGDGGTGX r1:SXDXDSTD r2:CGGTCDXG r3:DSGDSDCG r4:DGDCXSTT r5:GSSTGCDG r6:TDSXGTXC
#031 Lv03 T12 [combat] reply={"m":8} -> move 8 | tok=920p(384c)+5o 456ms
  r0:GGDGGXGX r1:SXDXSXTD r2:CGGTCDTG r3:DSGDTTCG r4:DGDCXCTT r5:GSSTGCDG r6:TDSXGTXC
#032 Lv03 T13 [combat] reply={"m":6} -> move 6 | tok=917p(384c)+5o 398ms
  r0:GGXCXSCX r1:SXDXGXSD r2:CGGTSXTG r3:DSGDCDGG r4:DGDCXCCT r5:GSSTGCDG r6:TDSXGTXC
#033 Lv03 T14 [combat] reply={"m":7} -> move 7 | tok=915p(384c)+5o 406ms
  r0:GGXCTCTX r1:SXDCXSCD r2:CGGXGXSG r3:DSGTSXTG r4:DGDDXDGT r5:GSSTGCDG r6:TDSXGTXC
#034 Lv03 T15 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=921p(384c)+9o 384ms
  r0:GGXCTCTC r1:SXDCXSCS r2:CGGXGXSX r3:DSGTSXTS r4:DGDDXDTX r5:GSSTGCDD r6:TDSXGTXC
#035 Lv03 T16 [combat] reply={"m":6} -> move 6 | tok=901p(384c)+5o 413ms
  r0:GDCGXTTC r1:SGSDTGCS r2:CGDCXSSX r3:DSGXGCTS r4:DGGTSSTX r5:GSSTGCDD r6:TDSXGTXC
#036 Lv03 T16 [bounty_draft] reply={"p":1} -> pick 1 | tok=695p(384c)+5o 383ms
#037 Lv04 T01 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=810p(384c)+9o 408ms
  r0:TCXXTSXX r1:XCCGSDTC r2:DGGSTTCX r3:TTCXGXDT r4:CSXDSSXX r5:SDTDXCXD r6:TGGCXCTC
#038 Lv04 T02 [combat] reply={"m":6} -> move 6 | tok=867p(384c)+5o 397ms
  r0:TCXXTSDC r1:XCCGSDSC r2:DGGSTTGD r3:TTCXGDTX r4:CSXDSSTC r5:SDTDXCCD r6:TGGCXCTC
#039 Lv04 T03 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=1009p(384c)+9o 496ms
  r0:TGSTSGSG r1:XCXCTTDD r2:DCCXTGDC r3:TTCXGTGD r4:CSXDSDGX r5:SDTDXSSC r6:TGGCXCGD
#040 Lv04 T04 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=966p(384c)+9o 385ms
  r0:TGGXSGSG r1:XCXXTTGD r2:DCDDTDGC r3:TTSTGTSD r4:CSXDSDDX r5:SDTDXSSC r6:TGGCXCGD
#041 Lv04 T05 [combat] reply={"m":3} -> move 3 | tok=922p(384c)+5o 398ms
  r0:TSGTTDSG r1:CGCCSCGD r2:DCGXTXGC r3:TTSTGGSD r4:CSXDSDDX r5:SDTDXSSC r6:TGGCXCGD
#042 Lv04 T06 [combat] reply={"m":10} -> move 10 | tok=904p(384c)+5o 407ms
  r0:GDSSTDSG r1:TSGTSCGD r2:DGGXTXGC r3:TTSTGGSD r4:CSXDSDDX r5:SDTDXSSC r6:TGGCXCGD
#043 Lv04 T07 [combat] reply={"m":0} -> move 0 | tok=861p(384c)+5o 512ms
  r0:GXXGCDGG r1:TDSXDDSD r2:DGGTTCGC r3:TSGXSXGD r4:CSXDGGSX r5:SDTDXDDC r6:TGGCXCGD
#044 Lv04 T08 [combat] reply={"m":10} -> move 10 | tok=929p(384c)+5o 477ms
  r0:GDTCSDGG r1:TDSGCXGD r2:DGGTDXSC r3:TSGXTCGD r4:CSXDSXGX r5:SDTXGGSC r6:TGGCXCGD
#045 Lv04 T09 [combat] reply={"m":0} -> move 0 | tok=891p(384c)+5o 510ms
  r0:GDTCDSGG r1:TDSGSDCD r2:DGGTCXDC r3:TSGXDXGD r4:CSXDTCGX r5:SDTXSXSC r6:TGGCXCSD
#046 Lv04 T10 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=880p(384c)+9o 484ms
  r0:GDDGXXGG r1:TDDCDSCD r2:DGCSSDDC r3:TSTGCXGD r4:CSXXDXGX r5:SDTDTCSC r6:TGGCSCSD
#047 Lv04 T10 [bounty_draft] reply={"p":0} -> pick 0 | tok=698p(384c)+5o 393ms
#048 Lv05 T01 [combat] reply={"m":1} -> move 1 | tok=875p(384c)+5o 422ms
  r0:XTTDTXTX r1:GDXTXSCT r2:SCXGDSXG r3:SXSDDXXS r4:XDCCTGTS r5:DGGSDSGD r6:DXXGSXGC
#049 Lv05 T02 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=920p(384c)+9o 477ms
  r0:XSGSSXTX r1:GDXDXSCT r2:SCXGDSXG r3:SXSDDXXS r4:XDCCTGTS r5:DGGSDSGD r6:DXXGSXGC
#050 Lv05 T03 [combat] reply={"m":2} -> move 2 | tok=870p(384c)+5o 398ms
  r0:XSGTSXTX r1:GDXDXSCT r2:SCSTGSXG r3:SSGSDXXS r4:XDCCTGTS r5:DGGSDSGD r6:DXXGSXGC
#051 Lv05 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=841p(384c)+9o 402ms
  r0:XDCDSXTX r1:XSGTXSCT r2:GDXDGSXG r3:SCGTDXXS r4:XDCCTGTS r5:DGGSDSGD r6:DXXGSXGC
#052 Lv05 T05 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=837p(384c)+9o 426ms
  r0:XDCDXDDX r1:XSGTXCGT r2:GDXDGSCG r3:SCGTDXTS r4:XDCCTGTS r5:DGGSDSGD r6:DXXGSXGC
#053 Lv05 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=756p(384c)+9o 480ms
  r0:XTDGDGDX r1:XDCSXDGT r2:GSGDXCCG r3:SDXTGSTS r4:XCGDDXTS r5:DDCTTGGD r6:DXXCDXGC
#054 Lv05 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=811p(384c)+9o 517ms
  r0:XTDGSSCG r1:XDCSXGGX r2:GSGDXCCG r3:SDXTGSTS r4:XCGDDXTS r5:DDCTTGGD r6:DXXCDXGC
#055 Lv05 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=789p(384c)+9o 482ms
  r0:XTDDTDGG r1:XDCXSGCX r2:GSGDXCCG r3:SDXTGSTS r4:XCGDDXTS r5:DDCTTGGD r6:DXXCDXGC
#056 Lv05 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=756p(384c)+9o 393ms
  r0:XCCDTSXC r1:XTCXSDCX r2:GSGDXCCG r3:SDXTGSTS r4:XCGDDXTS r5:DDCTTGGD r6:DXXCDXGC
#057 Lv05 T10 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=956p(384c)+9o 444ms
  r0:XCCXXGDT r1:GGTXGXTX r2:CXSTGCTD r3:TXSSTDCC r4:XSTGCGXS r5:TGCSSGCC r6:TSCSDSGS
#058 Lv05 T11 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=902p(384c)+9o 470ms
  r0:XXCGTDDT r1:GSTXGGTX r2:CCSTGCTD r3:TCSSTDCC r4:SGTGCGXS r5:TGCSSGCC r6:TSCSDSGS
#059 Lv05 T12 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=889p(384c)+9o 480ms
  r0:XXCGSGSD r1:GSTXTDTC r2:CCSTGCGG r3:TCSSTDCX r4:SGTGCGXS r5:TGCSSGCC r6:TSCSDSGS
#060 Lv05 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=847p(384c)+9o 400ms
  r0:XXCSCXSS r1:GSTGSTSD r2:CCSXTGTC r3:TCSTCDCX r4:SGTSTDXS r5:TGCGCGCC r6:TSCSDGGS
#061 Lv05 T14 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=820p(384c)+9o 502ms
  r0:XTTCGXSS r1:GXTSDTSD r2:CTDGXGTC r3:TCXXCDCX r4:SGTSSDXS r5:TGCGCGCC r6:TSCSDGGS
#062 Lv05 T15 [combat] reply={"m":8} -> move 8 | tok=871p(384c)+5o 491ms
  r0:XTDDSCTD r1:GXTCGXSS r2:CTTSDTSD r3:TCDGCGTC r4:SGTSSDCX r5:TGCGGDXS r6:TSCSDGGS
#063 Lv05 T16 [combat] reply={"m":0} -> move 0 | tok=962p(384c)+5o 487ms
  r0:XTDDTGSD r1:GXCCGXDT r2:CTTSGCXD r3:TCDGDGCC r4:SGDSCCTX r5:TGCGSXCS r6:TSCSGTXS
#064 Lv05 T17 [combat] reply={"m":12} -> move 12 | tok=921p(384c)+5o 388ms
  r0:XTDDTTXD r1:GXCCTTST r2:CTTSCCDD r3:TCDGDGCC r4:SGDSCCTX r5:TGCGSXCS r6:TSCSGTXS
#065 Lv05 T18 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=916p(384c)+9o 524ms
  r0:XTSCTXXS r1:GXSGCTXD r2:XTCDGDST r3:GXDDTTDD r4:SGDGCGTX r5:TGCSGXCS r6:TSCGGTXS
#066 Lv05 T19 [combat] reply={"m":7} -> move 7 | tok=894p(384c)+5o 398ms
  r0:TDTSDDGS r1:DTSGTXXS r2:TGSTCXXD r3:GTCDGTST r4:SXDCCGTX r5:TGCSGXCS r6:TSCGGTXS
#067 Lv05 T20 [combat] reply={"m":5} -> move 5 | tok=865p(384c)+5o 462ms
  r0:TDXSDDGS r1:DTGGTXXS r2:TGCTCXXD r3:GTXDGTST r4:SXTDCGTX r5:TGSSGXCS r6:TSSGGTXS
#068 Lv05 T21 [combat] reply={"m":5} -> move 5 | tok=892p(384c)+5o 407ms
  r0:TDXSTDGS r1:DTGGDXXS r2:TGCTDXXD r3:GTXDSTST r4:SXTDDCTX r5:TGSSTXCS r6:TSSGCTXS
#069 Lv05 T22 [combat] reply={"m":1} -> move 1 | tok=908p(384c)+5o 556ms
  r0:TDXSTGCS r1:DTGGSDGS r2:TGCTGXXD r3:GTXSSTST r4:SXTDTCTX r5:TGSSTXCS r6:TSSGCTXS
#070 Lv05 T22 [power_draft] reply={"p":2} -> pick 2 | tok=733p(384c)+5o 426ms
#071 Lv06 T01 [combat] reply={"m":4} -> move 4 | tok=1020p(384c)+5o 416ms
  r0:DDGDDTCS r1:CGGCDSTT r2:XGXTCCDX r3:DCGCXGSX r4:DCSDSCGC r5:GTDTCTST r6:DGGCGCDS
#072 Lv06 T02 [combat] reply={"m":7} -> move 7 | tok=985p(384c)+5o 489ms
  r0:DDTDDTCS r1:CGXCDSTT r2:XXDTCCDX r3:DCTCXGSX r4:DCSDSCGC r5:GTDTCTST r6:DGGCGCDS
#073 Lv06 T03 [combat] reply={"m":2} -> move 2 | tok=944p(384c)+5o 499ms
  r0:DCGDDTCS r1:GGSCDSTT r2:XDTTCCDX r3:CGDCXGSX r4:DCTDSCGC r5:CCSTCTST r6:XTDCGCDS
#074 Lv06 T04 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=882p(384c)+9o 410ms
  r0:DDXCXDGC r1:GSGSGXCS r2:XTSDDSDX r3:GCDCXGSX r4:DGTDSCGC r5:CDSTCTST r6:XTDCGCDS
#075 Lv06 T05 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=923p(384c)+9o 492ms
  r0:CTGGDXTC r1:GSSXSTXS r2:XTGCDSGX r3:GCSSXCCX r4:DGDCGSSC r5:CDSDXXGT r6:XTDCGGDS
#076 Lv06 T06 [combat] reply={"m":4} -> move 4 | tok=887p(384c)+5o 391ms
  r0:XXDGDGCD r1:CTGXSXTC r2:GSSCDTSS r3:XTGSXSGG r4:GCSCGSSC r5:CGSDXXGT r6:XTDCGGDS
#077 Lv06 T07 [combat] reply={"m":1} -> move 1 | tok=911p(384c)+5o 408ms
  r0:XXSGDGCD r1:CTTXSXTC r2:GSGCDTSS r3:XTGGXSGG r4:GCDCGSSC r5:CGGDXXGT r6:XTDCGGDS
#078 Lv06 T08 [combat] reply={"m":3,"t":0} -> tmove 0 3 | tok=964p(384c)+9o 487ms
  r0:XSDTDDGT r1:CXSGSGCD r2:GTXXDXTC r3:XSGCXTGG r4:GTSGGSSC r5:CCTCXXGT r6:XTGCGGDS
#079 Lv06 T09 [combat] reply={"m":6} -> move 6 | tok=974p(384c)+5o 393ms
  r0:XSSTXXGT r1:CXDTDDCD r2:GTSGSGTC r3:XSGCDTGG r4:GTSGGSSC r5:CCTCXXGT r6:XTGCGGDS
#080 Lv06 T10 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=897p(384c)+9o 509ms
  r0:XSTCTXGX r1:CXSTSTGT r2:GTDXDDCD r3:XSSGSDTC r4:GTGTDTSC r5:CCSTGSGT r6:XTTGXXDS
#081 Lv06 T11 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=928p(384c)+9o 390ms
  r0:XSTGDDSC r1:CXSDTXGS r2:GTDSSTGX r3:XSSCSDTX r4:GTGTDTST r5:CCSXGSGT r6:XTGGXXDS
#082 Lv06 T12 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=913p(384c)+9o 423ms
  r0:XXSDTDSC r1:CSTGDXGS r2:GXSDTTGX r3:XTDCSDTX r4:GTGTDTST r5:CCSXGSGT r6:XTGGXXDS
#083 Lv06 T13 [combat] reply={"t":1,"m":12} -> tmove 1 12 | tok=994p(384c)+9o 467ms
  r0:XXGSSTDC r1:CSSXGXSS r2:GXSGXXGX r3:XTTDGDGX r4:GTSGTXST r5:CCGCSTGT r6:XTSTDSDS
#084 Lv06 T14 [combat] reply={"m":0} -> move 0 | tok=895p(384c)+5o 405ms
  r0:CDSXSTDC r1:XGGCGXSS r2:CTTDXXGX r3:GDTGDDGX r4:XSCTTXST r5:GDCXSTGT r6:XSGTDSDS
#085 Lv06 T14 [bounty_draft] reply={"p":0} -> pick 0 | tok=732p(384c)+5o 366ms
#086 Lv07 T01 [combat] reply={"m":1} -> move 1 | tok=992p(384c)+5o 429ms
  r0:TTXDCXTC r1:SCSCXTXD r2:DDSTCGDS r3:TSCSXTCD r4:SSTGXXGC r5:XTTSSXGD r6:GGCCSGTD
#087 Lv07 T02 [combat] reply={"m":1} -> move 1 | tok=991p(384c)+5o 394ms
  r0:TTXDTXTC r1:SCSXDTXD r2:DDSTDGDS r3:TSCSTTCD r4:SSTGDXGC r5:XTTSGSGD r6:GGCCSGTD
#088 Lv07 T03 [combat] reply={"m":9} -> move 9 | tok=975p(384c)+5o 586ms
  r0:TTXDDSXC r1:SCSDCSCD r2:DDSTDGDS r3:TSCSTTCD r4:SSTGDXGC r5:XTTSGSGD r6:GGCCSGTD
#089 Lv07 T04 [combat] reply={"m":8} -> move 8 | tok=1001p(384c)+5o 405ms
  r0:XDSXSGXC r1:TGDTGGCD r2:STTSGSDS r3:DDSDCXCD r4:TSXCDGGC r5:XTTGDXGD r6:GGCCGGTD
#090 Lv07 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=879p(512c)+9o 488ms
  r0:DGTSDSSC r1:DSCCGXXD r2:XGXTDGCS r3:TDDGSGDD r4:SGDXCXCC r5:XSXTGXGD r6:GGCSSGTD
#091 Lv07 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=879p(384c)+9o 480ms
  r0:DGDCCTGD r1:DSTSTSCG r2:XGXTDDTC r3:TDDGXSDT r4:SGDXDDTX r5:XSXTGXSC r6:GGCSDGTS
#092 Lv07 T07 [combat] reply={"m":0} -> move 0 | tok=937p(384c)+5o 506ms
  r0:DXTCSCGD r1:DSDXCGSG r2:XGXCDDTC r3:TDDGXSDT r4:SGDXDDTX r5:XSXTGXSC r6:GGCSDGTS
#093 Lv07 T08 [combat] reply={"m":1} -> move 1 | tok=907p(384c)+5o 484ms
  r0:DXTTGCGD r1:DSDXDSGG r2:XGXCSGSC r3:TDDGXSTT r4:SGDXDDTX r5:XSXTGXSC r6:GGCSDGTS
#094 Lv07 T09 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=878p(384c)+9o 427ms
  r0:DTXSGGTX r1:DXSXSXSD r2:XSTGXDGC r3:TGDTCCTT r4:SGXGXSTX r5:XSXTGXSC r6:GGCSDGTS
#095 Lv07 T10 [combat] reply={"m":3,"t":0} -> tmove 0 3 | tok=910p(384c)+9o 478ms
  r0:CGXCCTSX r1:TCXTSXTD r2:TTSXXDGC r3:XCDGCCTT r4:DDXGXSTX r5:TSXTGXSC r6:GGCSDGTS
#096 Lv07 T11 [combat] reply={"m":7} -> move 7 | tok=922p(384c)+5o 373ms
  r0:SGTXCTSX r1:GGXCSXTD r2:TCGSXDGC r3:XDDGCCTT r4:DDXGXSTX r5:TSXTGXSC r6:GGCSDGTS
#097 Lv07 T12 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=903p(384c)+9o 525ms
  r0:TSSXCTCX r1:SGTCSXSD r2:GGXSXDGC r3:TCGGCCST r4:XDXGXSTX r5:TSXTGXGC r6:GGCSDGSS
#098 Lv07 T13 [combat] reply={"m":1} -> move 1 | tok=978p(384c)+5o 496ms
  r0:GTCXCTCX r1:TSSXSXSD r2:SGSSXDGC r3:TCGGCCST r4:XDSGXSTX r5:TSTTGXGC r6:GGCSDGSS
#099 Lv07 T14 [combat] reply={"m":3} -> move 3 | tok=912p(384c)+5o 499ms
  r0:DDSTCTCX r1:GTCXSXSD r2:TGSXXDGC r3:TCGGCCST r4:XDSGXSTX r5:TSTTGXGC r6:GGCSDGSS
#100 Lv07 T15 [combat] reply={"m":0} -> move 0 | tok=881p(384c)+5o 483ms
  r0:DDTGSCCX r1:GDSGCTSD r2:TTCTSDGC r3:TCSXCCST r4:XDSGXSTX r5:TSTTGXGC r6:GGCSDGSS
#101 Lv07 T16 [combat] reply={"m":3} -> move 3 | tok=936p(384c)+5o 537ms
  r0:XSDGXCSX r1:DDCGSTSD r2:GDSCSDGC r3:TCCXCCST r4:XDTGXSTX r5:TSTTGXGC r6:GGCSDGSS
#102 Lv07 T17 [combat] reply={"m":5} -> move 5 | tok=897p(384c)+5o 481ms
  r0:XGTDGDSX r1:DCDGXCSD r2:GTCGSTGC r3:TXSXSDST r4:XSTGXSTX r5:TSTTGXGC r6:GGCSDGSS
#103 Lv07 T18 [combat] reply={"m":3} -> move 3 | tok=955p(384c)+5o 475ms
  r0:XGTGTTSX r1:DCDSGSSD r2:GTCDCCGC r3:TXSDXTST r4:XSTGGDTX r5:TSTTGXGC r6:GGCSDGSS
#104 Lv07 T19 [combat] reply={"t":1,"m":17} -> tmove 1 17 | tok=1079p(384c)+9o 493ms
  r0:XDDXDXCX r1:DCSCSTCD r2:GTCGTGTC r3:TXXSGTST r4:XSGSXDTX r5:TSSTGXGC r6:GGCSDGSS
#105 Lv07 T19 [bounty_draft] reply={"p":1} -> pick 1 | tok=724p(384c)+5o 498ms
#106 Lv08 T01 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=1189p(384c)+9o 384ms
  r0:GSXTSXGG r1:CTGTGTXC r2:SCDGTGGT r3:TCCTGGCG r4:XTSCGDGG r5:CSSXTTST r6:TCXXCDXG
#107 Lv08 T02 [combat] reply={"m":5,"t":0} -> tmove 0 5 | tok=992p(384c)+9o 441ms
  r0:GSXTDSSG r1:CTGGCXGC r2:SCDCDTXT r3:TCCXDGCG r4:XTSCSDGG r5:CSSXTTST r6:TCXXCDXG
#108 Lv08 T03 [combat] reply={"m":8} -> move 8 | tok=944p(384c)+5o 482ms
  r0:GXGTGCSG r1:CSXDXSGC r2:STGTCXXT r3:TCDSDGCG r4:XTSTCSGG r5:CSSGTTST r6:TCXCCDXG
#109 Lv08 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=923p(384c)+9o 462ms
  r0:GXDCSDXX r1:CSGTSTGG r2:STXDGCSC r3:TCGTCSCT r4:XTDSDSGG r5:CSSTCTST r6:TXSGTDXG
#110 Lv08 T05 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=947p(384c)+9o 537ms
  r0:GDCDXTXX r1:CXDDGCXG r2:SSGCSCGC r3:TTXTSTST r4:XCGDGSGG r5:CTDTDSST r6:TXSGCDXG
#111 Lv08 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=832p(384c)+9o 563ms
  r0:GXSDCGTT r1:CXCDGTXX r2:SSGCXCXG r3:TTXTXCGC r4:XCGDGTST r5:CTDTDSST r6:TXSGCDXG
#112 Lv08 T07 [combat] reply={"m":3} -> move 3 | tok=949p(384c)+5o 605ms
  r0:GXSDTTGC r1:CXCDCDDX r2:SSGCXCCG r3:TTXTXCGC r4:XCGDGTST r5:CTDTDSST r6:TXSGCDXG
#113 Lv08 T08 [combat] reply={"m":1,"t":0} -> tmove 0 1 | tok=896p(384c)+9o 511ms
  r0:GXSGSDGC r1:CXCDTTGX r2:SSGDXDDG r3:TTXTXCGC r4:XCGDGTST r5:CTDTDSST r6:TXSGCDXG
#114 Lv08 T09 [combat] reply={"m":0} -> move 0 | tok=842p(384c)+5o 483ms
  r0:GXSGSDDC r1:CXCDTTGX r2:SSGDXDGD r3:TTXTXCTC r4:XCGDGTST r5:CTDTDSST r6:TXSGCDXG
#115 Lv08 T10 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=893p(384c)+9o 486ms
  r0:TCGCXDDC r1:GSDGSTGX r2:CSSDTDGD r3:SGCDXCTC r4:XCGXXTST r5:CTGTGSST r6:TXSGCDXG
#116 Lv08 T11 [combat] reply={"m":5} -> move 5 | tok=922p(384c)+5o 399ms
  r0:TCGTXSDG r1:GSGDSDDX r2:CSSXTTGG r3:SGCCXDGC r4:XCGXXTSX r5:CTGTGSSD r6:TXSGCDXG
#117 Lv08 T12 [combat] reply={"m":3} -> move 3 | tok=992p(384c)+5o 503ms
  r0:SCTCSCDG r1:TDXTDSDX r2:GGCXSDGG r3:CCGDXDGC r4:XSCXXTSX r5:CGCXGSSD r6:TXSGCDXG
#118 Lv08 T13 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=985p(384c)+9o 401ms
  r0:TXTCSCDG r1:DSDTDSDX r2:SCXXSDGG r3:TDTDXDGC r4:XSTXXTSX r5:CGXXGSSD r6:TXSGCDXG
#119 Lv08 T13 [bounty_draft] reply={"p":2} -> pick 2 | tok=729p(384c)+5o 431ms
#120 Lv09 T01 [combat] reply={"m":4} -> move 4 | tok=928p(512c)+5o 465ms
  r0:GGCSTTGS r1:XXDSDTSC r2:DTSCTSSX r3:SCGTGTXC r4:TDGSXTGT r5:TDSDXSCG r6:DGXGTCSC
#121 Lv09 T02 [combat] reply={"m":5,"t":0} -> tmove 0 5 | tok=963p(384c)+9o 512ms
  r0:GGCSTGGS r1:XXDSDXSC r2:DTSCSXSX r3:SCGTGCXC r4:TDGSXXGT r5:TDSDXSCG r6:DGXGTCSC
#122 Lv09 T03 [combat] reply={"m":4} -> move 4 | tok=1023p(384c)+5o 376ms
  r0:GGCSTCGS r1:XXDSDSSC r2:DTSCSCSX r3:SCGTGXCC r4:TDGSXGGT r5:TDSDXSCG r6:DGXGTCSC
#123 Lv09 T04 [combat] reply={"m":1} -> move 1 | tok=919p(384c)+5o 443ms
  r0:GGCCGDDS r1:XXDSTCGC r2:DTSCDCSX r3:SCGTGXCC r4:TDGSXGGT r5:TDSDXSCG r6:DGXGTCSC
#124 Lv09 T05 [combat] reply={"m":4} -> move 4 | tok=1046p(384c)+5o 449ms
  r0:DXGDGDDS r1:GGDSXCGC r2:DTSCGCSX r3:SCGTGGCC r4:TDGSTGGT r5:TDSDDSCG r6:DGXGTCSC
#125 Lv09 T06 [combat] reply={"m":8} -> move 8 | tok=982p(384c)+5o 504ms
  r0:GCGTSGXC r1:DXSDXXCS r2:DTDSGDDC r3:SCSCXCGX r4:TDGTGGST r5:TSGSTSCG r6:DGXGTCSC
#126 Lv09 T07 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=974p(384c)+9o 411ms
  r0:GCGTTGXX r1:DXSDDSXC r2:DTDSXDCS r3:SCSCSDDC r4:TDGTGCGX r5:TSGSTGST r6:DGXGTSSG
#127 Lv09 T08 [combat] reply={"m":2} -> move 2 | tok=906p(384c)+5o 388ms
  r0:GCGSDGXT r1:DXGTTSXT r2:DTSSXDSC r3:SCSCSDDX r4:TDGTGCGX r5:TSGSTGST r6:DGXGTSSG
#128 Lv09 T09 [combat] reply={"m":1} -> move 1 | tok=1018p(384c)+5o 409ms
  r0:GCCXCDXG r1:DXGSDGGC r2:DTGTXGCD r3:SCSSCSXC r4:TDSCDDSS r5:TSGSTCGG r6:DGXGXGSG
#129 Lv09 T10 [combat] reply={"m":1} -> move 1 | tok=983p(384c)+5o 576ms
  r0:GCCDDTTG r1:DXGSCDXC r2:DTGTXGCD r3:SCSSCSXC r4:TDSCDDSS r5:TSGSTCGG r6:DGXGXGSG
#130 Lv09 T11 [combat] reply={"m":0} -> move 0 | tok=992p(384c)+5o 502ms
  r0:GXCCSXTC r1:DXGSCTXS r2:DTGTXGDD r3:SCSSCSXG r4:TDSCDDSS r5:TSGSTCGG r6:DGXGXGSG
#131 Lv09 T12 [combat] reply={"m":0} -> move 0 | tok=987p(384c)+5o 697ms
  r0:GXDTXXTC r1:DXCSSTXS r2:DTGTXGDD r3:SCSSCSXG r4:TDSCDDSS r5:TSGSTCGG r6:DGXGXGSG
#132 Lv09 T13 [combat] reply={"m":0} -> move 0 | tok=868p(384c)+5o 408ms
  r0:GXTSXSGC r1:DXDTCTTS r2:DTCSSGDD r3:SCGTXCXG r4:TDSCDDSS r5:TSGSTCGG r6:DGXGXGSG
#133 Lv09 T14 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=853p(384c)+9o 529ms
  r0:GXTTDSST r1:DXDSCTSC r2:DTCCXXGS r3:SCGTXGDD r4:TDSCDCXG r5:TSGSTDSS r6:DGXGXCSG
#134 Lv09 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=830p(384c)+9o 466ms
  r0:GXXDDSXD r1:DXTTDTST r2:DTDSXXGS r3:SCGTXGDD r4:TDSCDCXG r5:TSGSTDSS r6:DGXGXCSG
#135 Lv09 T16 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=830p(384c)+9o 503ms
  r0:GXGSDSXD r1:DTSDDTST r2:DXDSXXGS r3:SCGTXGDD r4:TDSCDCXG r5:TSGSTDSS r6:DGXGXCSG
#136 Lv09 T17 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=829p(384c)+9o 492ms
  r0:GXDXDSXD r1:DSTTDTST r2:DXDSXXGS r3:STSDXGDD r4:TXDSDCXG r5:TCGTTDSS r6:DDXCXCSG
#137 Lv09 T18 [combat] reply={"m":0} -> move 0 | tok=890p(384c)+5o 582ms
  r0:CCGDCSXD r1:GXSDDTST r2:DSDTTXGS r3:DXTCDGDD r4:SXDXDCXG r5:TCGTTDSS r6:DDXCXCSG
#138 Lv09 T19 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=840p(384c)+9o 507ms
  r0:CSTDSSXD r1:GCGDCTST r2:DSSTTXGS r3:DCTCDGDD r4:SSDXDCXG r5:TCGTTDSS r6:DDXCXCSG
#139 Lv09 T20 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=824p(384c)+9o 485ms
  r0:CSTSGSGD r1:GCGDGDXT r2:DSSDCXGS r3:DCTCDGDD r4:SSDXDCXG r5:TCGTTDSS r6:DDXCXCSG
#140 Lv09 T21 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=827p(384c)+9o 408ms
  r0:CSTDGSCD r1:GCGDDSDT r2:DSSCTDCS r3:DCTCGGDD r4:SSDXGCXG r5:TCGTTDSS r6:DDXCXCSG
#141 Lv09 T22 [combat] reply={"m":0} -> move 0 | tok=823p(384c)+5o 381ms
  r0:CSTCDGSD r1:GCGDGDCT r2:DSSCTTCS r3:DCTCGGDD r4:SSDXGCXG r5:TCGTTDSS r6:DDXCXCSG
#142 Lv09 T23 [combat] reply={"m":5} -> move 5 | tok=958p(384c)+5o 403ms
  r0:GDGTDTCX r1:GSSXDGSD r2:DDGDCDCT r3:DXDTXGCS r4:SSDGGCXG r5:TCGTTDSS r6:DDXCXCSG
#143 Lv09 T24 [combat] reply={"m":3} -> move 3 | tok=922p(384c)+5o 402ms
  r0:CCDTDTCX r1:GDGTDGSD r2:GSSXCDCT r3:DXGTXGCS r4:SSDGGCXG r5:TCGTTDSS r6:DDXCXCSG
#144 Lv09 T25 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=827p(384c)+9o 404ms
  r0:CCXGCSTX r1:GDDTCTCD r2:GSGTDGST r3:DXSXDDCS r4:SSDTXGXG r5:TCGTTDSS r6:DDXCXCSG
#145 Lv09 T26 [combat] reply={"m":1} -> move 1 | tok=930p(384c)+5o 383ms
  r0:CTCGXSTX r1:CCSCCTCD r2:GDXTCGST r3:GSDSDDCS r4:DXGGDGXG r5:TCDTXDSS r6:DDGCTCSG
#146 Lv09 T27 [combat] reply={"m":0} -> move 0 | tok=858p(384c)+5o 432ms
  r0:TCXCCSTX r1:CTSGXTCD r2:GDXTCGST r3:GSDSDDCS r4:DXGGDGXG r5:TCDTXDSS r6:DDGCTCSG
#147 Lv09 T28 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=828p(384c)+9o 465ms
  r0:TCXCDDTX r1:CTXSDSCD r2:GDTGCXST r3:GSSTCSCS r4:DXGSDTXG r5:TCSTXGSS r6:DGXCTCSG
#148 Lv09 T29 [combat] reply={"m":0} -> move 0 | tok=843p(384c)+5o 419ms
  r0:TDXSDSTX r1:CCSCDTCD r2:GTGSCGXT r3:GDTGCDCS r4:DXGTDTXG r5:TCSTXGSS r6:DGXCTCSG
#149 Lv09 T30 [combat] reply={"m":3} -> move 3 | tok=876p(384c)+5o 491ms
  r0:GCDXDSTX r1:TDXTDTCD r2:GTGGCGXT r3:GDTGCDCS r4:DXGTDTXG r5:TCSTXGSS r6:DGXCTCSG
#150 Lv09 T31 [combat] reply={"m":0} -> move 0 | tok=861p(384c)+5o 486ms
  r0:GDTCDSTX r1:TDGTDTCD r2:GTTXCGXT r3:GDDSCDCS r4:DXXTDTXG r5:TCSGXGSS r6:DGXCTCSG
#151 Lv09 T31 [bounty_draft] reply={"p":1} -> pick 1 | tok=732p(384c)+5o 394ms
#152 Lv10 T01 [combat] reply={"m":10} -> move 10 | tok=1115p(512c)+5o 403ms
  r0:TGCXXGCS r1:DDCXXGTX r2:DTXDGDCT r3:TCXSXTCX r4:SCDTCDSX r5:GTCCGCCS r6:DGSCTSCC
#153 Lv10 T02 [combat] reply={"m":3} -> move 3 | tok=1039p(384c)+5o 556ms
  r0:TGSSDSTS r1:DDCXXTCX r2:DTCXXGTT r3:TCXDGDCX r4:SCXSXTCX r5:GTDTGDSS r6:DGSCTSCC
#154 Lv10 T03 [combat] reply={"m":2} -> move 2 | tok=890p(384c)+5o 477ms
  r0:TGTCSGXT r1:DDSSDTSX r2:DTCXXGCT r3:TCCDGDDX r4:SCXSXTGX r5:GTDTGDSS r6:DGSCTSCC
#155 Lv10 T04 [combat] reply={"m":0} -> move 0 | tok=847p(384c)+5o 450ms
  r0:TCTCSGXC r1:DCSSDTSD r2:DTTXXGCG r3:TGCDGDDT r4:SDXSXTGT r5:GTDTGDSS r6:DGSCTSCC
#156 Lv10 T05 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=840p(384c)+9o 506ms
  r0:TCXDXCSD r1:DCTCDGXC r2:DTTXXTSD r3:TGCDGGCG r4:SDXSXDDT r5:GTDTGTGT r6:DGSCTDCC
#157 Lv10 T06 [combat] reply={"m":0} -> move 0 | tok=957p(384c)+5o 476ms
  r0:TTDGTDXD r1:DXXCXTSC r2:DTTSSGXD r3:TDGGXTSC r4:SDSSTDDT r5:GTDTGTGT r6:DGSCTDCC
#158 Lv10 T07 [combat] reply={"m":4} -> move 4 | tok=970p(384c)+5o 494ms
  r0:TXDGTDXD r1:DTDDCTSC r2:DTTSSGXD r3:TDGGXTSC r4:SDSSTDDT r5:GTDTGTGT r6:DGSCTDCC
#159 Lv10 T08 [combat] reply={"m":0} -> move 0 | tok=1001p(384c)+5o 497ms
  r0:CCTSTDXD r1:TTCGCTSC r2:TXTDSGXD r3:XSTSXTSC r4:SDSSTDDT r5:GTDTGTGT r6:DGSCTDCC
#160 Lv10 T09 [combat] reply={"m":2} -> move 2 | tok=946p(384c)+5o 412ms
  r0:TCCSTDXD r1:SCCGCTSC r2:TXDDSGXD r3:XSTSXTSC r4:SDSSTDDT r5:GTDTGTGT r6:DGSCTDCC
#161 Lv10 T10 [combat] reply={"m":0} -> move 0 | tok=944p(384c)+5o 487ms
  r0:SGDGTDXD r1:TCCSCTSC r2:SCCGSGXD r3:TXDDXTSC r4:XDTSTDDT r5:GTDTGTGT r6:DGSCTDCC
#162 Lv10 T11 [combat] reply={"m":1} -> move 1 | tok=923p(384c)+5o 456ms
  r0:STTXTDXD r1:TGCCSTSC r2:SGDGSGXD r3:TCCGXTSC r4:XXTSTDDT r5:GTDTGTGT r6:DGSCTDCC
#163 Lv10 T12 [combat] reply={"m":1} -> move 1 | tok=927p(384c)+5o 757ms
  r0:SCXSXDXD r1:TGXDSTSC r2:SGCXSGXD r3:TDDCXTSC r4:XXTSTDDT r5:GTDTGTGT r6:DGSCTDCC
#164 Lv10 T13 [combat] reply={"m":2} -> move 2 | tok=899p(384c)+5o 390ms
  r0:SCTTCTXD r1:TGGSXDSC r2:SGCDSTXD r3:TDCCSGSC r4:XXTCXTDT r5:GTDSGDGT r6:DGSCTDCC
#165 Lv10 T14 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=945p(384c)+9o 480ms
  r0:GCCDCTXD r1:SXSXXDSC r2:SGXXSTXD r3:TDCTSGSC r4:XXTSXTDT r5:GTDSGDGT r6:DGSCTDCC
#166 Lv10 T15 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=869p(384c)+9o 403ms
  r0:GXSTCTXD r1:SCCDCDSC r2:SGSXSTXD r3:TDCTSGSC r4:XXTSXTDT r5:GTDSGDGT r6:DGSCTDCC
#167 Lv10 T16 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=847p(384c)+9o 417ms
  r0:DCSCGCXD r1:GXSTDTSC r2:SCCXSTXD r3:SGSTCGSC r4:TDCTCTDT r5:GTDSGDGT r6:DGSCTDCC
#168 Lv10 T17 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=870p(384c)+9o 488ms
  r0:DCXTCCXD r1:GXXDGTSC r2:SCTXDTXD r3:SGDGSGSC r4:TDCXCTDT r5:GTDSGDGT r6:DGSCTDCC
#169 Lv10 T18 [combat] reply={"m":9} -> move 9 | tok=938p(384c)+5o 498ms
  r0:DTDTCDTS r1:GCXTGXXD r2:SCTDDSSC r3:SGDGSSXD r4:TDCXCCSC r5:GTDSGTGT r6:DGSCTGCC
#170 Lv10 T19 [combat] reply={"m":7} -> move 7 | tok=893p(384c)+5o 491ms
  r0:DTDTGDXG r1:GCXTCGDS r2:SCTDGTDD r3:SGDGCDTC r4:TDCXGXXD r5:GTDSDSXT r6:DGSCTTCC
#171 Lv10 T20 [combat] reply={"m":1} -> move 1 | tok=998p(384c)+5o 405ms
  r0:DTTGTSCD r1:GCXTSTGC r2:SCTTGGSG r3:SGDDCTGS r4:TDCGCTTC r5:GTDSDSXT r6:DGSCTTCC
#172 Lv10 T21 [combat] reply={"m":6} -> move 6 | tok=982p(384c)+5o 486ms
  r0:DSXSGSCD r1:GTXCSTGC r2:SDTSGGSG r3:SGDDCTGS r4:TDCGCTTC r5:GTDSDSXT r6:DGSCTTCC
#173 Lv10 T22 [combat] reply={"m":1} -> move 1 | tok=912p(384c)+5o 388ms
  r0:DSXSTGSD r1:GTXCGXTC r2:SDTSSDSS r3:SGDDCSCS r4:TDCGCSTC r5:GTDSDDXT r6:DGSCTTCC
#174 Lv10 T23 [combat] reply={"m":2} -> move 2 | tok=945p(384c)+5o 447ms
  r0:DSXSTCTS r1:GTXCGSSD r2:SDTSDCTC r3:SGDDCGCS r4:TDCGCXTC r5:GTDSDDXT r6:DGSCTTCC
#175 Lv10 T24 [combat] reply={"m":5} -> move 5 | tok=911p(384c)+5o 449ms
  r0:DSXSCXDS r1:GTXCSTTD r2:SDTSXDTC r3:SGDDTGCS r4:TDCGGXTC r5:GTDSDDXT r6:DGSCTTCC
#176 Lv10 T25 [combat] reply={"m":0} -> move 0 | tok=881p(384c)+5o 507ms
  r0:DDSCCDCT r1:GSXSSXDC r2:STXCXDTX r3:SGTSTGSS r4:TDCGGXTD r5:GTDSDDXT r6:DGSCTTCC
#177 Lv10 T26 [combat] reply={"m":14} -> move 14 | tok=1010p(384c)+5o 399ms
  r0:DXCSDDCT r1:GDTTDXDC r2:STXTCDTX r3:SGTSTGSS r4:TDCGGXTD r5:GTDSDDXT r6:DGSCTTCC
#178 Lv10 T26 [power_draft] reply={"p":0} -> pick 0 | tok=759p(384c)+5o 501ms
#179 Lv11 T01 [combat] reply={"m":0} -> move 0 | tok=987p(512c)+5o 377ms
  r0:CDSCTXCS r1:DXDDTSGT r2:SGCCGSCG r3:CTTGSTXG r4:CGXCSDGD r5:DDSCXSCT r6:XGCGTTXX
#180 Lv11 T02 [combat] reply={"m":8} -> move 8 | tok=1013p(512c)+5o 414ms
  r0:CCGSTXCS r1:CXSCTSGT r2:SGCCGSCG r3:CTTGSTXG r4:CGXCSDGD r5:DDSCXSCT r6:XGCGTTXX
#181 Lv11 T03 [combat] reply={"m":6} -> move 6 | tok=1046p(384c)+5o 390ms
  r0:DTCXTSSC r1:CXGCGDCS r2:SGCCSXGT r3:CTTGTSCG r4:CGXCGTXG r5:DDSCGDGD r6:XGCGTTCT
#182 Lv11 T04 [combat] reply={"m":10} -> move 10 | tok=1124p(384c)+5o 413ms
  r0:DCXTXSSC r1:CTCCSDCS r2:SXGCSXGT r3:CGCGTSCG r4:CGXCGTXG r5:DDSXSDGD r6:XGCGTTCT
#183 Lv11 T05 [combat] reply={"m":3} -> move 3 | tok=1090p(384c)+5o 490ms
  r0:DDGGXSSC r1:CCXDSDCS r2:STCSSXGT r3:CXGSTSCG r4:CGXTGTXG r5:DDSXSDGD r6:XGCGTTCT
#184 Lv11 T06 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=953p(384c)+9o 506ms
  r0:DDGGSXSC r1:SCXGXSCS r2:XTCDSDGT r3:DXGSTXCG r4:SGXTGTXG r5:DDSXSDGD r6:XGCGTTCT
#185 Lv11 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=967p(384c)+9o 500ms
  r0:DDGSSXSD r1:SCXGTSCX r2:XTCGDCTG r3:DXGSTGCC r4:SGXTGTXS r5:DDSXSDGD r6:XGCGTTCT
#186 Lv11 T08 [combat] reply={"m":1} -> move 1 | tok=968p(384c)+5o 582ms
  r0:DDGSCCGD r1:SCXGTXCX r2:XTCGDCTG r3:DXGSTGCC r4:SGXTGTXS r5:DDSXSDGD r6:XGCGTTCT
#187 Lv11 T09 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=986p(384c)+9o 397ms
  r0:DDGSSCTG r1:SCXSDCSD r2:XTCGTGGX r3:DXGGDXTG r4:SGXSGGXS r5:DDSXSDGD r6:XGCGTTCT
#188 Lv11 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=980p(384c)+9o 508ms
  r0:DTTXXCTG r1:SDCGSCSD r2:XCGSDGGX r3:DTXSTXTG r4:SXCGDGXS r5:DDXXGDGD r6:XGCGTTCT
#189 Lv11 T11 [combat] reply={"m":2} -> move 2 | tok=932p(384c)+5o 482ms
  r0:DTTDTCCD r1:SDCXXGDC r2:XCGGDSTG r3:DTXSTCTD r4:SXCGDGCS r5:DDXXGDGD r6:XGCGTTCT
#190 Lv11 T12 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=1021p(384c)+9o 419ms
  r0:DXXDDCCD r1:SDSXXGDC r2:XCSGDSTG r3:DTTSTCTD r4:SCCGDGCS r5:DDGXGDGD r6:XGCGTTCT
#191 Lv11 T13 [combat] reply={"m":1} -> move 1 | tok=1072p(384c)+5o 466ms
  r0:DXDCSGTX r1:SDSDDGDD r2:XCSGDSTG r3:DTTSTCTD r4:SCCGDGCS r5:DDGXGDGD r6:XGCGTTCT
#192 Lv11 T14 [combat] reply={"m":0} -> move 0 | tok=983p(384c)+5o 397ms
  r0:DDXCDGTX r1:SXSCSGDD r2:XCSGDSTG r3:DTTSTCTD r4:SCCGDGCS r5:DDGXGDGD r6:XGCGTTCT
#193 Lv11 T15 [combat] reply={"m":0} -> move 0 | tok=968p(384c)+5o 394ms
  r0:DDXCDGCX r1:SXGCSGTD r2:XCGGDSSG r3:DTXTTCDD r4:SCCGDGCS r5:DDGXGDGD r6:XGCGTTCT
#194 Lv11 T16 [combat] reply={"m":1} -> move 1 | tok=978p(384c)+5o 399ms
  r0:TCDGXCGX r1:DDSCDTCD r2:SCGCDGTG r3:DTXTTCDD r4:SCCGTGCS r5:DDGXGDGD r6:XGCGTTCT
#195 Lv11 T17 [combat] reply={"m":3} -> move 3 | tok=1052p(384c)+5o 411ms
  r0:SDXGSSXC r1:TTCGXCGX r2:STSCDTCD r3:DXGCCGTG r4:SCCGTGCS r5:DDGXGDGD r6:XGCGTTCT
#196 Lv11 T18 [combat] reply={"m":2} -> move 2 | tok=977p(384c)+5o 485ms
  r0:GGSXTCXC r1:STGGSCGX r2:SXTCXTCD r3:XXCGCGTG r4:SCGTTGCS r5:DDGSXDGD r6:XGXSTTCT
#197 Lv11 T19 [combat] reply={"m":5} -> move 5 | tok=960p(384c)+5o 377ms
  r0:XGGSXCXC r1:SXCCXCGX r2:GDTXTTCD r3:XDSGSGTG r4:SCDTXGCS r5:DDSSXDGD r6:XGXSTTCT
#198 Lv11 T20 [combat] reply={"m":6} -> move 6 | tok=1066p(384c)+5o 421ms
  r0:XCGSXCXC r1:STCCXCGX r2:GSTXTTCD r3:XDSGSGTG r4:SSCTXGCS r5:DXSSXDGD r6:XGXSTTCT
#199 Lv11 T21 [combat] reply={"m":3} -> move 3 | tok=958p(384c)+5o 492ms
  r0:XXGSXCXC r1:SGCCXCGX r2:GGTXTTCD r3:XCDGSGTG r4:STCTXGCS r5:DXSSXDGD r6:XGXSTTCT
#200 Lv11 T21 [bounty_draft] reply={"p":2} -> pick 2 | tok=750p(384c)+5o 389ms
#201 Lv12 T01 [combat] reply={"m":8} -> move 8 | tok=1059p(512c)+5o 402ms
  r0:GSTCXTGX r1:DDXXSXSC r2:DTXGDGSS r3:XDCCSCDS r4:DXTSGDSC r5:GXXCDCSG r6:GTCXGGDS
#202 Lv12 T02 [combat] reply={"m":0} -> move 0 | tok=1071p(384c)+5o 494ms
  r0:GSTCXTSX r1:DDXXSXSC r2:DTXGDGGS r3:XDCCSCGD r4:DXTSGDDC r5:GXXCDCGG r6:GTCXGGDS
#203 Lv12 T03 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=1063p(384c)+9o 396ms
  r0:GSTCDXSX r1:DDTCSTSC r2:DTXGDGGS r3:XDCCSCGD r4:DXTSGDDC r5:GXXCDCGG r6:GTCXGGDS
#204 Lv12 T04 [combat] reply={"m":0} -> move 0 | tok=1028p(384c)+5o 476ms
  r0:GSTCDXSX r1:SSTCSTSC r2:DDXGDGGS r3:SXCCSCGD r4:SDTSGDDC r5:GTXCDCGG r6:XTCXGGDS
#205 Lv12 T05 [combat] reply={"m":1,"t":0} -> tmove 0 1 | tok=1021p(384c)+9o 440ms
  r0:XSTCDXSX r1:CSTCSTSC r2:XDXGDGGS r3:GXCCSCGD r4:DDTSGDDC r5:GTXCDCGG r6:XTCXGGDS
#206 Lv12 T06 [combat] reply={"m":1} -> move 1 | tok=998p(384c)+5o 459ms
  r0:GGDCDTGX r1:XSTCDXSC r2:CSTDSTSS r3:GDCCSCGD r4:DDTSGDDC r5:GTXCDCGG r6:XTCXGGDS
#207 Lv12 T07 [combat] reply={"m":5} -> move 5 | tok=948p(384c)+5o 418ms
  r0:GGDXXDCX r1:XSTXDTGC r2:CSTTDXSS r3:GDCDSTSD r4:DDTSSCGC r5:GTXCGCGG r6:XTCXGGDS
#208 Lv12 T08 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=945p(384c)+9o 517ms
  r0:GGDXDSXC r1:XSTXXDCX r2:CSTTDTGC r3:GDCDDXSS r4:DDTSSTSD r5:GTXCSCGC r6:XTCXGCDS
#209 Lv12 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=932p(384c)+9o 464ms
  r0:GGDXCSXC r1:XSTXDXCX r2:CSTTDTGC r3:GDCDGXSS r4:DDTSSTSD r5:GTXCSCGC r6:XTCXGCDS
#210 Lv12 T10 [combat] reply={"m":0} -> move 0 | tok=917p(384c)+5o 518ms
  r0:GGDXDCDS r1:XSTXCSCC r2:CSTTGTGC r3:GDCGCXSS r4:DDTSSTSD r5:GTXCSCGC r6:XTCXGCDS
#211 Lv12 T11 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=897p(384c)+9o 491ms
  r0:GGDXCXGS r1:XSTXDSDS r2:CSTTGTGC r3:GDCGCXSS r4:DDTSSTSD r5:GTXCSCGC r6:XTCXGCDS
#212 Lv12 T12 [combat] reply={"m":2} -> move 2 | tok=915p(384c)+5o 472ms
  r0:XXDXCXGC r1:XSCXDSDT r2:CSCTGTGX r3:GDDGCXSC r4:DDCSSTSD r5:GTXCSCGC r6:XTCXGCDS
#213 Lv12 T13 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=996p(384c)+9o 422ms
  r0:TDTXCXGC r1:TTCXCXST r2:XTDTGTGX r3:CDSGCXSC r4:GCDSSTSD r5:GTXCSCGC r6:XTCXGCDS
#214 Lv12 T14 [combat] reply={"m":4} -> move 4 | tok=1047p(384c)+5o 482ms
  r0:TDTXCTGC r1:TTXXCGST r2:XTSTGDGX r3:CSTGCTSC r4:GCCSSTSD r5:GTXCSCGC r6:XTCXGCDS
#215 Lv12 T15 [combat] reply={"m":1} -> move 1 | tok=955p(384c)+5o 497ms
  r0:TDSSCTXC r1:TDTXCSCT r2:XTXXGDDX r3:CSSGCTSC r4:GCCSSTSD r5:GTXCSCGC r6:XTCXGCDS
#216 Lv12 T16 [combat] reply={"m":3} -> move 3 | tok=966p(384c)+5o 402ms
  r0:DCGXCTXC r1:TDSSCSCT r2:DDTXGDDX r3:TSSGCTSC r4:SCCSSTSD r5:DTXCSCGC r6:XTCXGCDS
#217 Lv12 T17 [combat] reply={"m":6} -> move 6 | tok=1010p(384c)+5o 687ms
  r0:DCTXTSXC r1:TDGSDSCT r2:DDTTDCDX r3:TSSGGCSC r4:SCCSSGSD r5:DTXCSCGC r6:XTCXGCDS
#218 Lv12 T18 [combat] reply={"m":4} -> move 4 | tok=1027p(384c)+5o 508ms
  r0:DCTSXSSC r1:TCTTSXCT r2:DDGGXCXX r3:TDTXTDCC r4:SCCTDXSD r5:DTXCSSGC r6:XTCXGCDS
#219 Lv12 T18 [bounty_draft] reply={"p":1} -> pick 1 | tok=758p(384c)+5o 523ms
#220 Lv13 T01 [combat] reply={"m":4} -> move 4 | tok=1018p(512c)+5o 460ms
  r0:DSTXTDXD r1:STTXDXTC r2:DGSCSSTD r3:TGGXGTCS r4:DXDGTTGS r5:GXXCSSGC r6:XSSCXGTT
#221 Lv13 T02 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=1077p(384c)+9o 418ms
  r0:DDXTTDXD r1:SSTXTXTC r2:DTTXDSTD r3:TGSCSTCS r4:DXDXTTGS r5:GXXCSSGC r6:XSSCXGTT
#222 Lv13 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=1067p(384c)+9o 477ms
  r0:TXSCCSTT r1:SSXDTCSD r2:DTSGTDGC r3:TGSCDXXD r4:DXDXSTXS r5:GXXCSSTC r6:XSSCXTCT
#223 Lv13 T04 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=1126p(384c)+9o 413ms
  r0:GCDCCSTT r1:TXTDTCSD r2:DTSGTDGC r3:TGXCDXXD r4:DXDXSTXS r5:GXXCSSTC r6:XSSCXTCT
#224 Lv13 T05 [combat] reply={"m":5,"t":0} -> tmove 0 5 | tok=992p(384c)+9o 524ms
  r0:TCTCCSTT r1:TSDSTCSD r2:DCTSTDGC r3:TSSXDXXD r4:DCGCSTXS r5:GTDDSSTC r6:XSSGXTCT
#225 Lv13 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=934p(384c)+9o 467ms
  r0:TCTCXXTT r1:GSDSCSTD r2:TCTSTCSC r3:DSSDTDGD r4:DCGCSTXS r5:GTDDSSTC r6:XSSGXTCT
#226 Lv13 T07 [combat] reply={"m":3} -> move 3 | tok=973p(384c)+5o 411ms
  r0:TDSXDXTT r1:GCTCXXTD r2:TSDSTSSC r3:DCTDTDGD r4:DCGCSTXS r5:GTDDSSTC r6:XSSGXTCT
#227 Lv13 T08 [combat] reply={"m":7} -> move 7 | tok=970p(384c)+5o 456ms
  r0:TDSSCCTT r1:GCTCDSGD r2:TSDTXGDC r3:DCTDTDGD r4:DCGCSTXS r5:GTDDSSTC r6:XSSGXTCT
#228 Lv13 T09 [combat] reply={"m":2,"t":1} -> tmove 1 2 | tok=1012p(384c)+9o 483ms
  r0:TDTCXXTS r1:GCSSCSTT r2:TSTCCXGD r3:DCTTXCDC r4:DCGCTCGD r5:GTDDSGXC r6:XSSGXDCT
#229 Lv13 T10 [combat] reply={"m":2} -> move 2 | tok=981p(384c)+5o 526ms
  r0:TCSDGXTS r1:GXTSXSTT r2:TDTCCXGD r3:DCGTXCDC r4:DDGCTCGD r5:GTDDSGXC r6:XSSGXDCT
#230 Lv13 T11 [combat] reply={"m":0} -> move 0 | tok=916p(384c)+5o 507ms
  r0:TCSDGDTX r1:GXTSSCTG r2:TDTCXDGX r3:DCGTGXCS r4:DDGCTSGT r5:GTDDSGXC r6:XSSGXDCT
#231 Lv13 T12 [combat] reply={"m":1} -> move 1 | tok=905p(384c)+5o 384ms
  r0:TXXDSDTX r1:GXSDGCTG r2:TDCCXDGX r3:DCGTGXCS r4:DDGCTSGT r5:GTDDSGXC r6:XSSGXDCT
#232 Lv13 T13 [combat] reply={"m":0} -> move 0 | tok=863p(384c)+5o 402ms
  r0:TTCCSDTX r1:GCXDGCTG r2:TGSDXDGX r3:DDGTGXCS r4:DTGCTSGT r5:GCTDSGXC r6:XSSGXDCT
#233 Lv13 T14 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=837p(384c)+9o 401ms
  r0:TSXXSDTX r1:GTDDGCTG r2:TSCDXDGX r3:DDXTGXCS r4:DTXCTSGT r5:GCTDSGXC r6:XSSGXDCT
#234 Lv13 T15 [combat] reply={"m":7} -> move 7 | tok=1015p(384c)+5o 408ms
  r0:DGDDCTSC r1:TXDDTSXD r2:DDGTCCDD r3:SCTSSCTC r4:GTSDCDXX r5:TGXDDSGG r6:CCGGDSST
#235 Lv13 T16 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=1002p(384c)+9o 500ms
  r0:DGDDCDGC r1:TXDDTCXC r2:DDGTGTSD r3:SCTSGSXC r4:GTSDCTTX r5:TGXDTDXG r6:CCGGCTGT
#236 Lv13 T17 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=942p(384c)+9o 405ms
  r0:DGDDCDXX r1:TXDDTCXC r2:DDGTGTDG r3:SCTSGSGD r4:GTSDCTXT r5:TGXDTDSG r6:CCGGCTGT
#237 Lv13 T18 [combat] reply={"m":1} -> move 1 | tok=945p(384c)+5o 475ms
  r0:DGDDCGCC r1:TXDDTXDC r2:DDGTGTCG r3:SCTSGDGD r4:GTSDCCXT r5:TGXDDTSG r6:CCGGCSGT
#238 Lv13 T19 [combat] reply={"t":2,"m":3} -> tmove 2 3 | tok=891p(384c)+9o 393ms
  r0:GGSTGCDD r1:TXDDTXDC r2:DDGTGTCG r3:SCTSGDGD r4:GTSDCCXT r5:TGXDDTSG r6:CCGGCSGT
#239 Lv13 T20 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=843p(384c)+9o 388ms
  r0:GGSDXCDD r1:TXDDCTDC r2:DDGTSTCG r3:SCTSGDGD r4:GTSDCCXT r5:TGXDDTSG r6:CCGGCSGT
#240 Lv13 T21 [combat] reply={"m":0} -> move 0 | tok=812p(384c)+5o 596ms
  r0:GCDGSCDD r1:TGSDCTDC r2:DXGTSTCG r3:SCTSGDGD r4:GTSDCCXT r5:TGXDDTSG r6:CCGGCSGT
#241 Lv13 T22 [combat] reply={"m":0} -> move 0 | tok=812p(384c)+5o 400ms
  r0:XSCTSCDD r1:GSTGCTDC r2:TCDDSTCG r3:DGSTGDGD r4:SXGSCCXT r5:GCSDDTSG r6:CCXDCSGT
#242 Lv13 T23 [combat] reply={"m":0} -> move 0 | tok=974p(384c)+5o 509ms
  r0:XCGCXTCT r1:GSSDXCDC r2:TXTGTTCG r3:DXSDSDGD r4:SSXTSGXT r5:GCTGCTSG r6:CGXDSSGT
#243 Lv13 T24 [combat] reply={"t":2,"m":9} -> tmove 2 9 | tok=965p(384c)+9o 407ms
  r0:STXCXXTD r1:XXGDXTDT r2:GTSGTTCG r3:TSTDSDGD r4:DCSTSGXT r5:GCTGCTSG r6:CGXDSSGT
#244 Lv13 T25 [combat] reply={"m":2} -> move 2 | tok=976p(384c)+5o 464ms
  r0:TSGTGTTD r1:STCDXXDT r2:XCXSXTCG r3:GCSGSDGD r4:DXSTSGXT r5:GTTGCTSG r6:GSXDSSGT
#245 Lv13 T26 [combat] reply={"m":1} -> move 1 | tok=1014p(384c)+5o 398ms
  r0:TGDTGTTD r1:SCGTTGDT r2:XGTDCTCG r3:GSXGSDGD r4:DXSTSGXT r5:GTTGCTSG r6:GSXDSSGT
#246 Lv13 T27 [combat] reply={"m":0} -> move 0 | tok=913p(384c)+5o 399ms
  r0:TGDSDGCD r1:SCGTGGDT r2:XGTDCTCG r3:GSXGSDGD r4:DXSTSGXT r5:GTTGCTSG r6:GSXDSSGT
#247 Lv13 T28 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=882p(384c)+9o 708ms
  r0:TXDSDGCD r1:SDCTGGDT r2:XCTDCTCG r3:GDSGSDGD r4:DSSTSGXT r5:GTTGCTSG r6:GSXDSSGT
#248 Lv13 T29 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=831p(384c)+9o 499ms
  r0:TGGCDGCD r1:TXDSGGDT r2:XDCTCTCG r3:TCTDSDGD r4:SDSGTGXT r5:XTTGCTSG r6:DSXDSSGT
#249 Lv13 T30 [combat] reply={"m":0} -> move 0 | tok=919p(384c)+5o 475ms
  r0:TGGCDCSD r1:TXDSDGCT r2:XDCTGGDG r3:TCTDCTCD r4:SDSGSDGT r5:XTTGTGXG r6:DSXDCTGT
#250 Lv13 T31 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=826p(384c)+9o 452ms
  r0:SGGCDDGT r1:XXDSDCSD r2:GDCTGGCT r3:XCTDCGDG r4:SDSGSTCD r5:XTTGTDXT r6:DSXDCTGT
#251 Lv13 T32 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=813p(384c)+9o 465ms
  r0:TCXCDDGT r1:STGCDCSD r2:GXDSGGCT r3:SDCTCGDG r4:SCTDSTCD r5:XDSGGDXT r6:DSXDCTGT
#252 Lv13 T33 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=866p(384c)+9o 396ms
  r0:XDCCDDGT r1:TCXCDCSD r2:GTGSGGCT r3:TXCTCGDG r4:GCTDSTCD r5:XDSGGDXT r6:DSXDCTGT
#253 Lv13 T34 [combat] reply={"m":0} -> move 0 | tok=846p(384c)+5o 482ms
  r0:TGTTDDGT r1:DDXCDCSD r2:SGGSGGCT r3:XXCTCGDG r4:GCTDSTCD r5:XDSGGDXT r6:DSXDCTGT
#254 Lv13 T35 [combat] reply={"m":5} -> move 5 | tok=910p(384c)+5o 503ms
  r0:GXSCSSGT r1:DDXGDDSD r2:SGSCDCCT r3:XXCTCGDG r4:GCTDSTCD r5:XDSGGDXT r6:DSXDCTGT
#255 Lv13 T36 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=876p(384c)+9o 507ms
  r0:GXSCTDTT r1:DDXCSSGD r2:SGSGDDST r3:XXCTDGDG r4:GCTDSTCD r5:XDSGGDXT r6:DSXDCTGT
#256 Lv13 T37 [combat] reply={"t":2,"m":4} -> tmove 2 4 | tok=914p(384c)+9o 847ms
  r0:GXSCDCCT r1:DDXCDGSD r2:SGSGSSGT r3:XXCTDGSG r4:GCTDSTCD r5:XDSGGDXT r6:DSXDCTGT
#257 Lv13 T38 [combat] reply={"t":2,"m":4} -> tmove 2 4 | tok=917p(384c)+9o 546ms
  r0:GXSCGDTT r1:DDXCGTTD r2:SGSGCXGT r3:XXCTSCCG r4:GCTDSTCD r5:XDSGGDXT r6:DSXDCTGT
#258 Lv13 T38 [bounty_draft] reply={"p":1} -> pick 1 | tok=756p(384c)+5o 480ms
#259 Lv14 T01 [combat] reply={"m":11} -> move 11 | tok=1133p(512c)+5o 512ms
  r0:DCDTCDGT r1:GTTGGTCC r2:DGTCSDDT r3:DGCSSDDT r4:XXTSDXSC r5:GDXGTSGS r6:DDXDXSGS
#260 Lv14 T02 [combat] reply={"m":11} -> move 11 | tok=1123p(384c)+5o 476ms
  r0:DCGCXGGT r1:GTDGCTCC r2:DGCCTDDT r3:DGCSCDDT r4:XXTDGXSC r5:GDXGTSGS r6:DDXDXSGS
#261 Lv14 T03 [combat] reply={"m":4} -> move 4 | tok=1023p(384c)+5o 522ms
  r0:DCGCDGGD r1:GTDGXSGG r2:DGCCTXDX r3:DGCSCGDC r4:XXTDGTXC r5:GDXGTDGS r6:DDXDXDGS
#262 Lv14 T04 [combat] reply={"m":11} -> move 11 | tok=1091p(384c)+5o 471ms
  r0:DCSGDGGD r1:GTXCDSGG r2:DGCGXXDX r3:DGXSTGDC r4:XTGDGTXC r5:GDDGTDGS r6:DDCDXDGS
#263 Lv14 T05 [combat] reply={"m":5} -> move 5 | tok=1013p(384c)+5o 414ms
  r0:GGSTDGGD r1:DCSGDSGG r2:GTXCXXDX r3:DGCGTGDC r4:DGXSGTXC r5:XTGDTDGS r6:GDCGXDGS
#264 Lv14 T06 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=936p(384c)+9o 490ms
  r0:GGSTCSTS r1:DDSGDTTS r2:GSXCDSGX r3:DGCGTGDC r4:DCXSGTXC r5:XTTDTDGS r6:GDCGXDGS
#265 Lv14 T07 [combat] reply={"m":4} -> move 4 | tok=975p(384c)+5o 401ms
  r0:SGSSGCTS r1:GDSTCSTS r2:DSXGDTGX r3:GGCCDSDC r4:GCXSTTXC r5:XTTDTDGS r6:GDCGXDGS
#266 Lv14 T08 [combat] reply={"m":1} -> move 1 | tok=1000p(384c)+5o 529ms
  r0:SCDSGCTS r1:GGSSCSTS r2:DDSTDTGX r3:GSXGDSDC r4:GGXSTTXC r5:XTTDTDGS r6:GDCGXDGS
#267 Lv14 T09 [combat] reply={"m":1} -> move 1 | tok=981p(384c)+5o 457ms
  r0:CCDSGCDS r1:GGSSCSCS r2:TDSTDGXX r3:SSXGDSDC r4:DGXSTTXC r5:XTTDTDGS r6:GDCGXDGS
#268 Lv14 T10 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=973p(384c)+9o 408ms
  r0:CCGGDGGS r1:GGDSXSDS r2:TDSTDCXX r3:SSXGDSDC r4:DGXSTTXC r5:XTTDTDGS r6:GDCGXDGS
#269 Lv14 T11 [combat] reply={"m":0} -> move 0 | tok=962p(384c)+5o 401ms
  r0:GSTXGSGS r1:CCGGTGDS r2:GGDTDCXX r3:TDXGXSDC r4:DGXSTTXC r5:XTTDTDGS r6:GDCGXDGS
#270 Lv14 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=887p(384c)+9o 386ms
  r0:GSGSGTGS r1:CCTXTSDS r2:GGDTDCXX r3:TDXGXSDC r4:DGXSTTXC r5:XTTDTDGS r6:GDCGXDGS
#271 Lv14 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=939p(384c)+9o 518ms
  r0:XDCXDTGS r1:SDTSGSDS r2:GGTDDCXX r3:CCGGXSDC r4:TGXSTTXC r5:XTXDTDGS r6:GDCGXDGS
#272 Lv14 T14 [combat] reply={"m":1} -> move 1 | tok=1074p(384c)+5o 367ms
  r0:SGSGGXDT r1:CXCXCGGT r2:DXSCSTCC r3:GTSCXDTG r4:DCDDTGTT r5:GCDSDSDC r6:XSTSGDSC
#273 Lv14 T15 [combat] reply={"m":4} -> move 4 | tok=1083p(384c)+5o 398ms
  r0:SGCSGXDT r1:CGCGCGGT r2:DXTCSTCC r3:GTCCXDTG r4:DCDDTGTT r5:GCDSDSDC r6:XSTSGDSC
#274 Lv14 T16 [combat] reply={"m":0} -> move 0 | tok=933p(384c)+5o 427ms
  r0:SGTSGXDT r1:CGXGCGGT r2:DXXTSTCC r3:GTDCXDTG r4:DCSDTGTT r5:GCCSDSDC r6:XSTSGDSC
#275 Lv14 T17 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=893p(384c)+9o 472ms
  r0:SGTTCCDT r1:CGXSCXDT r2:DXXTSTCC r3:GTDCXDTG r4:DCSDTGTT r5:GCCSDSDC r6:XSTSGDSC
#276 Lv14 T18 [combat] reply={"m":8} -> move 8 | tok=1029p(384c)+5o 505ms
  r0:SGTTCCXS r1:CGXSCXCD r2:DXXTSCCG r3:GTDCXDXG r4:DCSDTGDT r5:GCCSDSTC r6:XSTSGDSC
#277 Lv14 T19 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=996p(384c)+9o 416ms
  r0:SDGDDSXS r1:CGTSCXCD r2:DGXDSCCG r3:GTDDXDXG r4:DCDXSGDT r5:GCCGDSTC r6:XSTCGDSC
#278 Lv14 T20 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=999p(384c)+9o 475ms
  r0:SDGCDXSS r1:CGTCCXGD r2:DGXTDSXG r3:GTDCGDCG r4:DCDXGGDT r5:GCCGDSTC r6:XSTCGDSC
#279 Lv14 T21 [combat] reply={"t":1,"m":11} -> tmove 1 11 | tok=1049p(384c)+9o 401ms
  r0:SDGCXXSS r1:CGTCXXGD r2:DGXTTSXG r3:GTDCSDCG r4:DCDXDGDT r5:GCCDCSTC r6:XSTCDDSC
#280 Lv14 T22 [combat] reply={"m":7} -> move 7 | tok=949p(384c)+5o 405ms
  r0:SCXTDTXX r1:CDCTGDCD r2:DGTCTXGG r3:GGXCXSCG r4:DTDTTDDT r5:GCDCSGTC r6:XSTXDSSC
#281 Lv14 T23 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=936p(384c)+9o 413ms
  r0:SCXTSGCX r1:CDCTDTXD r2:DGTCGDCG r3:GGXCTXGG r4:DTDTXSCT r5:GCDCTDDC r6:XSTXDGTC
#282 Lv14 T24 [combat] reply={"t":2,"m":3} -> tmove 2 3 | tok=865p(384c)+9o 471ms
  r0:CCDTCGXX r1:SDXTSGCD r2:DGTCDTXG r3:GGXCGDCG r4:DTDTTXGT r5:GCDCXSCC r6:XSTXTGTC
#283 Lv14 T25 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=840p(384c)+9o 415ms
  r0:CCDXCGXG r1:SDXGSGCS r2:DGCDDTXD r3:GGXCGDCX r4:DTDTTXTD r5:GCDCXSCC r6:XSTXTGTC
#284 Lv14 T26 [combat] reply={"m":6} -> move 6 | tok=1061p(384c)+5o 467ms
  r0:CSGCDGGC r1:SCXCCXXS r2:DDTXCGCD r3:GGSXSGXX r4:DGDGGXCD r5:GTXCXSCC r6:XSTXTGTC
#285 Lv14 T27 [combat] reply={"t":2,"m":6} -> tmove 2 6 | tok=969p(384c)+9o 439ms
  r0:CSXDTXDT r1:SCGCXSSC r2:DDXSXGCS r3:GGTXCXDD r4:DGSCCGGD r5:GTDXSSXC r6:XSTSTGTC
#286 Lv14 T27 [bounty_draft] reply={"p":1} -> pick 1 | tok=759p(384c)+5o 463ms
#287 Lv15 T01 [combat] reply={"m":8} -> move 8 | tok=1052p(512c)+5o 489ms
  r0:SGCDDGGC r1:GDSTDGTX r2:DCGCGDCC r3:XTSGCDDG r4:SXXSSGGD r5:CDGGCGXC r6:DGDCGDCS
#288 Lv15 T02 [combat] reply={"m":0} -> move 0 | tok=1101p(384c)+5o 487ms
  r0:SGDCCSGC r1:GDCDDGTX r2:DCSTDGCC r3:XTGCGDDG r4:SXSGCDGD r5:CDXSSGXC r6:DGDCCDCS
#289 Lv15 T03 [combat] reply={"m":1} -> move 1 | tok=1105p(384c)+5o 418ms
  r0:SCSDCSGC r1:GGCGTGTX r2:DCSTDGCC r3:XTGCGDDG r4:SXSGCDGD r5:CDXSSGXC r6:DGDCCDCS
#290 Lv15 T04 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=1139p(384c)+9o 429ms
  r0:XCXDCGSG r1:GSGGTSGC r2:DCSTDGTX r3:XTGCGGCC r4:SXSGCDGG r5:CDXSSGXC r6:DGDCCDCS
#291 Lv15 T05 [combat] reply={"m":5} -> move 5 | tok=1116p(384c)+5o 459ms
  r0:XCXDCXCD r1:GSGGTTSG r2:DCSTDSGC r3:XTGCGGTX r4:SXSGCSCC r5:CDXSSDXC r6:DGDCCDCS
#292 Lv15 T06 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=1098p(384c)+9o 503ms
  r0:XCXSCTCD r1:GSXDCXSG r2:DCGGTTGC r3:XTSTDSTX r4:SXSCCSCC r5:CDXSSDXC r6:DGDCCDCS
#293 Lv15 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=969p(384c)+9o 417ms
  r0:XCGGXSXX r1:GSXSGTCT r2:DCGDCTSC r3:XTSGCXGD r4:SXSTDSCG r5:CDXCCDXC r6:DGDCCDSX
#294 Lv15 T08 [combat] reply={"t":2,"m":7} -> tmove 2 7 | tok=985p(384c)+9o 479ms
  r0:XCGGSCXC r1:GSXSGGCT r2:DCGDCDSC r3:XTSGCXGD r4:SXSTSTCG r5:CDXCCTXC r6:DGDCCXSX
#295 Lv15 T09 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=968p(384c)+9o 392ms
  r0:XCGGSDXT r1:GSXSGXCG r2:DCGDCGXC r3:XTSGCDSC r4:SXSTSXGD r5:CDXCCTCG r6:DGDCCTSC
#296 Lv15 T10 [combat] reply={"t":2,"m":5} -> tmove 2 5 | tok=1007p(384c)+9o 423ms
  r0:XCGGCDST r1:GSXSTCCG r2:DCGDGGSC r3:XTSGSDSC r4:SXSTGXGD r5:CDXCCTCG r6:DGDCSTSC
#297 Lv15 T11 [combat] reply={"m":1} -> move 1 | tok=1010p(384c)+5o 481ms
  r0:XCSTDTST r1:GSGGCDCG r2:DCXSTCSC r3:XTSDSDSC r4:SXSTGXGD r5:CDXCCTCG r6:DGDCSTSC
#298 Lv15 T12 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=1130p(384c)+9o 507ms
  r0:DSCCDTST r1:XSTTCDCG r2:DXXSTCSC r3:XTSDSDSC r4:SXSTGXGD r5:CDXCCTCG r6:DGDCSTSC
#299 Lv15 T13 [combat] reply={"m":0} -> move 0 | tok=1093p(384c)+5o 496ms
  r0:DSCCDGDG r1:XSTTCDGG r2:DXXSTCSC r3:XTSDSDCC r4:SXSTGXGD r5:CDXCCTCG r6:DGDCSTSC
#300 Lv15 T14 [combat] reply={"m":5} -> move 5 | tok=979p(384c)+5o 505ms
  r0:SSCXXGDG r1:GSTTDDGG r2:TDXSTCSC r3:DTSDSDCC r4:SXSTGXGD r5:CDXCCTCG r6:DGDCSTSC
#301 Lv15 T15 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=952p(384c)+9o 380ms
  r0:SSCXDDXT r1:GSTTXSCS r2:TDXSTCCG r3:DTSDSDSC r4:SXSTGXGD r5:CDXCCTCG r6:DGDCSTSC
#302 Lv15 T16 [combat] reply={"m":1} -> move 1 | tok=942p(384c)+5o 500ms
  r0:SSCXXSCX r1:GSTTXDGT r2:TDXSTCTG r3:DTSDSDDS r4:SXSTGXGD r5:CDXCCTCG r6:DGDCSTSC
#303 Lv15 T17 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=936p(384c)+9o 505ms
  r0:SSTXSSCX r1:GSCTXDGT r2:TDXXTCTG r3:DTCDSDDS r4:SXTTGXGD r5:CDXCCTCG r6:DGDCSTSC
#304 Lv15 T18 [combat] reply={"m":0} -> move 0 | tok=970p(384c)+5o 470ms
  r0:TXCTSXCX r1:GSTSDSGT r2:TDCTSDTG r3:DTCXTCDS r4:SXTDSDGD r5:CDXTGXTG r6:DGDCSTSC
#305 Lv15 T19 [combat] reply={"m":0} -> move 0 | tok=911p(384c)+5o 502ms
  r0:TCCGCTCX r1:GXCSGDGT r2:TSDTXSTG r3:DDSXDCDS r4:SXTDGDGD r5:CDXTGXTG r6:DGDCSTSC
#306 Lv15 T20 [combat] reply={"m":1} -> move 1 | tok=934p(384c)+5o 412ms
  r0:SCSDGTCX r1:TCDSGDGT r2:GXCTXSTG r3:TSDXDCDS r4:DDSDGDGD r5:SXTTGXTG r6:CGXCSTSC
#307 Lv15 T21 [combat] reply={"m":4} -> move 4 | tok=902p(384c)+5o 509ms
  r0:XGCGGTCX r1:SDSDGDGT r2:TGDSXSTG r3:GXCTDCDS r4:TSSXGDGD r5:SXTTGXTG r6:CGXCSTSC
#308 Lv15 T22 [combat] reply={"m":2} -> move 2 | tok=900p(384c)+5o 471ms
  r0:CGCXGTCX r1:SGSGGDGT r2:XDCCXSTG r3:TSSTDCDS r4:GGCXGDGD r5:TDTTGXTG r6:CGGCSTSC
#309 Lv15 T23 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=832p(384c)+9o 485ms
  r0:CGCTSXGX r1:SGCXDSCT r2:XDSGTDGG r3:TSSTXSTS r4:GGCXGCGD r5:TDTTGXTG r6:CGGCSTSC
#310 Lv15 T24 [combat] reply={"m":2} -> move 2 | tok=907p(384c)+5o 396ms
  r0:CDDTCXGX r1:SGCTSSCT r2:XGCXCDGG r3:TDSXSSTS r4:GSSTDCGD r5:DGCXTXTG r6:CGGCSTSC
#311 Lv15 T25 [combat] reply={"m":5} -> move 5 | tok=938p(384c)+5o 412ms
  r0:CSDCDCGX r1:SSDSXXCT r2:XGCTCDGG r3:TDSGSSTS r4:SGSTDCGD r5:DGCSTXTG r6:CDGCSTSC
#312 Lv15 T26 [combat] reply={"m":3} -> move 3 | tok=984p(384c)+5o 523ms
  r0:CSSGCDDX r1:SSDCDCGT r2:XGDSXCCG r3:TDCTDXGS r4:SGSGCDTD r5:DGCTDCGG r6:CDGCSXSC
#313 Lv15 T27 [combat] reply={"m":6} -> move 6 | tok=958p(384c)+5o 483ms
  r0:CSCSCDSX r1:SSGGDGGT r2:XGTSXCCG r3:TDCTDXGS r4:SGSGCDTD r5:DGCTDCGG r6:CDGCSXSC
#314 Lv15 T28 [combat] reply={"m":8} -> move 8 | tok=1015p(384c)+5o 488ms
  r0:CDSSXDGS r1:SXTSSGGX r2:XXCDTSST r3:TDCGSDGG r4:SGSGXGCS r5:DGCTDSGD r6:CDGCDDTC
#315 Lv15 T29 [combat] reply={"m":1} -> move 1 | tok=990p(384c)+5o 474ms
  r0:TTDXXDGS r1:CDGSXDGX r2:SXGDTGST r3:TDSGSDGG r4:SGTGXGCS r5:DGSTDSGD r6:CDGCDDTC
#316 Lv15 T30 [combat] reply={"m":3} -> move 3 | tok=942p(384c)+5o 486ms
  r0:TTDXXDXS r1:CDGSXDGX r2:SXGDTSDT r3:TDSGSDDG r4:SGTGXGCS r5:DGSTDSGD r6:CDGCDDTC
#317 Lv15 T31 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=894p(384c)+9o 540ms
  r0:TTDXXDXS r1:CDGSXGGX r2:SXGDTDST r3:TDSGSXDG r4:SGTGXGCS r5:DGSTDSGD r6:CDGCDDTC
#318 Lv15 T32 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=849p(384c)+9o 486ms
  r0:TTSCTTDS r1:CDCSXGGX r2:SXGDTDST r3:TDDSSXDG r4:SGTGXGCS r5:DGSTDSGD r6:CDGCDDTC
#319 Lv15 T33 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=922p(384c)+9o 421ms
  r0:TSGDGTDS r1:CTSCTGGX r2:SDCSTDST r3:TXGSSXDG r4:SGTGXGCS r5:DGSTDSGD r6:CDGCDDTC
#320 Lv15 T34 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=892p(384c)+9o 494ms
  r0:TSGSTGDS r1:CTCDTGGX r2:SDCSXDST r3:TXGDSXDG r4:SGTGXGCS r5:DGSTDSGD r6:CDGCDDTC
#321 Lv15 T35 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=963p(384c)+9o 465ms
  r0:TSGDCTCT r1:CTCGXDTS r2:SDCSCSTT r3:TXGDTGXG r4:SGTGXGCS r5:DGSTDSGD r6:CDGCDDTC
#322 Lv15 T36 [combat] reply={"m":6} -> move 6 | tok=1019p(384c)+5o 399ms
  r0:GTGDCTCT r1:STCGXDTS r2:TXCSCSTT r3:TTXDTGXG r4:CTTGXGCS r5:DDSTDSGD r6:CDGCDDTC
#323 Lv15 T37 [combat] reply={"m":4} -> move 4 | tok=967p(384c)+5o 401ms
  r0:GTGDCTCT r1:SDCGXDTS r2:XCCSCSTT r3:TDXDTGXG r4:CTTGXGCS r5:DDSTDSGD r6:CDGCDDTC
#324 Lv15 T38 [combat] reply={"m":8} -> move 8 | tok=971p(384c)+5o 490ms
  r0:GDTTCTCT r1:SCGDXDTS r2:XDCGSSTT r3:TSXDTGXG r4:CTTGXGCS r5:DTSTDSGD r6:CDGCDDTC
#325 Lv15 T39 [combat] reply={"m":1} -> move 1 | tok=932p(384c)+5o 507ms
  r0:GGXDDTST r1:SDTTXDSS r2:XCGDSSXT r3:TDCGTGXG r4:CSXDXGCS r5:DTSGDSGD r6:CDGCDDTC
#326 Lv15 T40 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=869p(384c)+9o 516ms
  r0:GGXCGXGD r1:SDTTXTST r2:XCGDSDXT r3:TDCGTGXG r4:CSXDXGCS r5:DTSGDSGD r6:CDGCDDTC
#327 Lv15 T41 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=865p(384c)+9o 483ms
  r0:GGTTCDXC r1:SDXCGXTD r2:XCGDSSDT r3:TDCGTDGT r4:CSXDXGCS r5:DTSGDSGD r6:CDGCDDTC
#328 Lv15 T42 [combat] reply={"m":2} -> move 2 | tok=889p(384c)+5o 393ms
  r0:GGTTGTGG r1:SDXCCXXC r2:XCGDGXSD r3:TDCGTDGC r4:CSXDXGCS r5:DTSGDSGD r6:CDGCDDTC
#329 Lv15 T43 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=889p(384c)+9o 503ms
  r0:GGXSCGDG r1:SDTTDTGC r2:XCGCGXXD r3:TDCDTXSC r4:CSXGGDGS r5:DTSXCSCD r6:CDGCTDTC
#330 Lv15 T44 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=890p(384c)+9o 488ms
  r0:GTTSCXGT r1:SGXSDTDC r2:XDTTGXXD r3:TDGDTXSC r4:CSXGGDGS r5:DTSXCSCD r6:CDGCTDTC
#331 Lv15 T45 [combat] reply={"m":1} -> move 1 | tok=947p(384c)+5o 384ms
  r0:GTTSXGXT r1:SGXSCXGC r2:XDTTGGXD r3:TDGDTTSC r4:CSXGGDGS r5:DTSXCSCD r6:CDGCTDTC
#332 Lv15 T46 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=970p(384c)+9o 505ms
  r0:GGSSTSCT r1:SGDDXSTC r2:XDTCCGGD r3:TDGDGTSC r4:CSXGGDGS r5:DTSXCSCD r6:CDGCTDTC
```

</details>
