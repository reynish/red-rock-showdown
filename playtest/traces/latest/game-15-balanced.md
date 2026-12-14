# Game 15 · DEPUTY (Balanced) — DEFEAT @ LV 14

- **Agent:** `DEPUTY` (Balanced persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 14** (`defeat`, Level `14/15`, Stage `3`)
- **Final Hero:** LV `14` | HP `0/240` | SHD `0` | ATK `46` | Mult `1.6x`
- **Final Powers (3/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] DUST CLOAK` (T1 cactus, 6g) · `[2] BUCKSHOT` (T2 tonic, 11g)
- **Bounties Picked (11):** `iron_sights`, `bandolier_charge`, `iron_sights`, `iron_sights`, `iron_sights`, `bandolier_charge`, `bandolier_charge`, `bandolier_charge`, `saloon_tonic`, `saloon_tonic`, `iron_sights`
- **Combat Telemetry:** `166` swaps | `47` extra turns | `3539` dmg dealt | `1030` dmg taken
- **LLM Usage & Timing:** `179` decisions (`0` fallbacks) | Prompt `153,664` tok (Cached `68,864` tok, `44.8%`) | Completion `1,383` tok | Total `155,047` tok | `84.37s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 0` — (1,3-2,3) 3T | Cast SNAP SHOT; Dealt 30 dmg |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 38/68hp | `move 5` — (3,2-3,3) 3D | Took 15 dmg |
| 3 | 1 | `combat` | 165/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 38/68hp | `tmove 0 0` — (1,5-2,5) 3C | (1,5-2,5) 3C |
| 4 | 1 | `combat` | 165/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 38/68hp | `move 0` — (0,3-0,4) 3C | Took 10 dmg |
| 5 | 1 | `combat` | 155/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 38/68hp | `tmove 0 3` — (1,2-1,3) 4C +TURN | +1 EXTRA TURN |
| 6 | 1 | `combat` | 155/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 38/68hp | `tmove 0 0` — (0,5-1,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; Took 10 dmg |
| 7 | 1 | `combat` | 145/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 8/68hp | `tmove 0 6` — (4,4-4,5) 3D+3C | Took 10 dmg |
| 8 | 1 | `combat` | 135/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 8/68hp | `move 8` — (4,3-5,3) 3S | Took 17 dmg |
| 9 | 1 | `combat` | 118/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 8/68hp | `tmove 0 5` — (3,6-3,7) 3S | Took 15 dmg |
| 10 | 1 | `combat` | 103/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 8/68hp | `tmove 0 0` — (1,0-1,1) 3C | (1,0-1,1) 3C |
| 11 | 1 | `combat` | 103/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 8/68hp | `tmove 0 0` — (1,4-2,4) 3X ~18dmg | Dealt 8 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 12 | 1 | `bounty_draft` | 103/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 2 (HP 103->139) |
| 13 | 2 | `combat` | 139/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 0` — (0,0-0,1) 5G+3S +TURN +5gold | +1 EXTRA TURN |
| 14 | 2 | `combat` | 139/180hp 22atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 87/87hp | `move 7` — (3,4-4,4) 4T +TURN | +1 EXTRA TURN |
| 15 | 2 | `combat` | 139/180hp 22atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 87/87hp | `move 4` — (3,5-3,6) 4C +TURN | +1 EXTRA TURN |
| 16 | 2 | `combat` | 139/180hp 22atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 87/87hp | `move 4` — (2,5-3,5) 4S +TURN | +1 EXTRA TURN |
| 17 | 2 | `combat` | 139/180hp 22atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 87/87hp | `move 10` — (4,5-5,5) 3G+3S FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 36 dmg; Took 29 dmg |
| 18 | 2 | `combat` | 110/180hp 22atk · [0]SNAP SHOT(T1 2/6) | [0]*CATTLE RUSTLER 51/87hp | `move 2` — (0,3-1,3) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 36 dmg; +1 EXTRA TURN |
| 19 | 2 | `combat` | 110/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 15/87hp | `tmove 0 0` — (0,1-0,2) 3X ~22dmg | Dealt 15 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 20 | 2 | `bounty_draft` | 110/180hp 22atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 3 (HP 110->155) |
| 21 | 3 | `combat` | 155/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 6` — (4,1-4,2) 3X ~24dmg | Dealt 24 dmg; Took 36 dmg |
| 22 | 3 | `combat` | 119/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 11` — (6,6-6,7) 3S | (6,6-6,7) 3S |
| 23 | 3 | `combat` | 119/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `move 3` — (5,2-6,2) 4G +TURN +4gold | +1 EXTRA TURN |
| 24 | 3 | `combat` | 119/180hp 24atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 4` — (4,3-5,3) 4D +TURN | Dealt 29 dmg; +1 EXTRA TURN |
| 25 | 3 | `combat` | 119/180hp 24atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 24/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 5` — (4,5-4,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 24 dmg; KO'd DUST DRIFTER; Took 11 dmg |
| 26 | 3 | `combat` | 108/180hp 24atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (1,3-2,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg |
| 27 | 3 | `combat` | 108/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 31/77hp | `tmove 1 0` — (0,2-0,3) 3D | (0,2-0,3) 3D |
| 28 | 3 | `combat` | 108/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 31/77hp | `tmove 1 0` — (2,1-3,1) 3C | Took 11 dmg |
| 29 | 3 | `combat` | 97/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 31/77hp | `move 0` — (0,3-1,3) 3D | (0,3-1,3) 3D |
| 30 | 3 | `combat` | 97/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 31/77hp | `tmove 1 2` — (3,0-4,0) 3X ~24dmg+3T | Dealt 24 dmg |
| 31 | 3 | `combat` | 97/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 7/77hp | `tmove 1 0` — (2,2-2,3) 3T | Took 11 dmg |
| 32 | 3 | `combat` | 86/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 7/77hp | `tmove 1 0` — (0,2-0,3) 3C | (0,2-0,3) 3C |
| 33 | 3 | `combat` | 86/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 7/77hp | `tmove 1 2` — (2,5-2,6) 3X ~24dmg | Dealt 7 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 34 | 3 | `bounty_draft` | 86/180hp 24atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 4 (HP 86->122) |
| 35 | 4 | `combat` | 122/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `move 8` — (2,2-3,2) 4T +TURN | +1 EXTRA TURN |
| 36 | 4 | `combat` | 122/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `move 8` — (4,3-4,4) 3D+3G +3gold | Took 29 dmg |
| 37 | 4 | `combat` | 93/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (1,0-1,1) 3S | (1,0-1,1) 3S |
| 38 | 4 | `combat` | 93/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,2-0,3) 3C | (0,2-0,3) 3C |
| 39 | 4 | `combat` | 93/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (1,5-2,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 53 dmg; +1 EXTRA TURN |
| 40 | 4 | `combat` | 93/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 45/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (1,5-1,6) 3X ~28dmg | Dealt 28 dmg |
| 41 | 4 | `combat` | 93/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 17/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (1,3-2,3) 3S | (1,3-2,3) 3S |
| 42 | 4 | `combat` | 93/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 17/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,4-1,4) 3T | Took 12 dmg |
| 43 | 4 | `combat` | 81/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 17/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,5-1,5) 3S | (0,5-1,5) 3S |
| 44 | 4 | `combat` | 81/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 17/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (2,0-3,0) 3X ~28dmg | Dealt 17 dmg; KO'd CATTLE RUSTLER |
| 45 | 4 | `combat` | 81/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 4` — (3,5-3,6) 3X ~28dmg | Dealt 28 dmg |
| 46 | 4 | `combat` | 81/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 53/81hp | `tmove 1 3` — (2,6-2,7) 3S | (2,6-2,7) 3S |
| 47 | 4 | `combat` | 81/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 53/81hp | `tmove 1 4` — (3,0-3,1) 3T | Cast SNAP SHOT; Dealt 53 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 48 | 4 | `bounty_draft` | 81/180hp 28atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 5 (HP 81->117) |
| 49 | 5 | `combat` | 117/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 10` — (2,5-3,5) 4T +TURN | +1 EXTRA TURN |
| 50 | 5 | `combat` | 117/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 4` — (1,6-2,6) 4S +TURN | +1 EXTRA TURN |
| 51 | 5 | `combat` | 117/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 3` — [target 1] (2,4-3,4) 3X ~32dmg | Targeted [1] CATTLE RUSTLER; Dealt 32 dmg; Took 14 dmg |
| 52 | 5 | `combat` | 103/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 71/103hp | `tmove 1 6` — (4,7-5,7) 3X ~32dmg | Dealt 32 dmg; Took 14 dmg |
| 53 | 5 | `combat` | 89/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 39/103hp | `tmove 1 0` — (0,7-1,7) 3T | (0,7-1,7) 3T |
| 54 | 5 | `combat` | 89/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 39/103hp | `tmove 1 4` — (3,3-3,4) 4D +TURN | +1 EXTRA TURN |
| 55 | 5 | `combat` | 89/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 39/103hp | `tmove 1 6` — (4,4-4,5) 4C +TURN | +1 EXTRA TURN |
| 56 | 5 | `combat` | 89/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 39/103hp | `tmove 1 2` — (2,4-2,5) 3D+3T | Took 17 dmg |
| 57 | 5 | `combat` | 72/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 39/103hp | `tmove 1 3` — (0,3-1,3) 5D +TURN | +1 EXTRA TURN |
| 58 | 5 | `combat` | 72/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 39/103hp | `tmove 1 2` — (2,2-3,2) 5S +TURN | +1 EXTRA TURN |
| 59 | 5 | `combat` | 72/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 39/103hp | `tmove 1 2` — (3,3-4,3) 3X ~32dmg | Dealt 32 dmg |
| 60 | 5 | `combat` | 72/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 7/103hp | `tmove 1 0` — (3,1-3,2) 4G +TURN +4gold | +1 EXTRA TURN |
| 61 | 5 | `combat` | 72/180hp 32atk · [0]SNAP SHOT(T1 4/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 7/103hp | `tmove 1 0` — (1,2-2,2) 3X ~32dmg | Dealt 7 dmg; KO'd CATTLE RUSTLER |
| 62 | 5 | `combat` | 72/180hp 32atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 4` — (4,3-4,4) 3X ~32dmg | Dealt 32 dmg |
| 63 | 5 | `combat` | 72/180hp 32atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 109/141hp | `tmove 0 2` — (1,4-1,5) 4D +TURN | +1 EXTRA TURN |
| 64 | 5 | `combat` | 72/180hp 32atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 109/141hp | `tmove 0 1` — (1,5-2,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 61 dmg |
| 65 | 5 | `combat` | 72/180hp 32atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 48/141hp | `tmove 0 0` — (2,1-3,1) 3S | (2,1-3,1) 3S |
| 66 | 5 | `combat` | 72/180hp 32atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 48/141hp | `tmove 0 3` — (1,3-2,3) 4X ~46dmg +TURN | Dealt 46 dmg; +1 EXTRA TURN |
| 67 | 5 | `combat` | 72/180hp 32atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 2/141hp | `tmove 0 0` — (0,2-1,2) 3X ~32dmg | Dealt 2 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 68 | 5 | `power_draft` | 72/180hp 32atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 1` — Drafted DUST CLOAK (T1 cactus) | Drafted DUST CLOAK (T1 cactus); Started Lv 6 (HP 72->108) |
| 69 | 6 | `combat` | 108/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 8` — (5,0-5,1) 5D +TURN | +1 EXTRA TURN |
| 70 | 6 | `combat` | 108/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 1 0` — [target 1] (0,5-1,5) 3X ~32dmg | Targeted [1] DUST DRIFTER; Dealt 32 dmg; Took 14 dmg |
| 71 | 6 | `combat` | 94/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]DUST OUTLAW 113/113hp (0/9) · [1]*DUST DRIFTER 58/90hp | `tmove 1 3` — (2,2-2,3) 3C +3cactus | Dealt 38 dmg |
| 72 | 6 | `combat` | 94/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]DUST OUTLAW 113/113hp (3/9) · [1]*DUST DRIFTER 20/90hp | `tmove 1 1` — (1,1-1,2) 3D | (1,1-1,2) 3D |
| 73 | 6 | `combat` | 94/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]DUST OUTLAW 113/113hp (3/9) · [1]*DUST DRIFTER 20/90hp | `tmove 1 3` — (2,1-2,2) 3S | (2,1-2,2) 3S |
| 74 | 6 | `combat` | 94/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]DUST OUTLAW 113/113hp (3/9) · [1]*DUST DRIFTER 20/90hp | `tmove 1 8` — (5,2-5,3) 3X ~32dmg | Cast SNAP SHOT; Dealt 81 dmg; KO'd DUST DRIFTER; +1 EXTRA TURN |
| 75 | 6 | `combat` | 94/180hp 32atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6) | [0]*DUST OUTLAW 52/113hp (3/9) | `move 0` — (1,4-2,4) 3X ~32dmg+3C FIRE:DUST_CLOAK | Dealt 52 dmg; KO'd DUST OUTLAW; Cleared Lv 6 -> bounty_draft |
| 76 | 6 | `bounty_draft` | 94/180hp 32atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 6/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 7 (HP 94->130) |
| 77 | 7 | `combat` | 130/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 8` — (2,2-3,2) 3X ~36dmg+5S +TURN | Dealt 36 dmg; +1 EXTRA TURN |
| 78 | 7 | `combat` | 130/180hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 92/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 2` — (1,6-1,7) 3X ~36dmg | Dealt 36 dmg; Took 15 dmg |
| 79 | 7 | `combat` | 115/180hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 56/128hp (5/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 0` — (1,4-1,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; KO'd RATTLER BANDIT |
| 80 | 7 | `combat` | 115/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 118/118hp (0/9) | `move 3` — (2,5-2,6) 5S+3C +TURN +3cactus | +1 EXTRA TURN |
| 81 | 7 | `combat` | 115/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 118/118hp (0/9) | `move 1` — (2,3-2,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 25 HP |
| 82 | 7 | `combat` | 140/180hp +21shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 118/118hp (0/9) | `tmove 1 0` — (0,4-0,5) 3T | (0,4-0,5) 3T |
| 83 | 7 | `combat` | 140/180hp +21shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 118/118hp (0/9) | `tmove 1 3` — (1,2-2,2) 4S +TURN | +1 EXTRA TURN |
| 84 | 7 | `combat` | 140/180hp +21shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 118/118hp (0/9) | `tmove 1 1` — (0,4-1,4) 3C +3cactus | (0,4-1,4) 3C +3cactus |
| 85 | 7 | `combat` | 140/180hp +21shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 118/118hp (3/9) | `tmove 1 2` — (2,3-3,3) 3X ~36dmg+3S | Dealt 36 dmg |
| 86 | 7 | `combat` | 140/180hp +21shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 82/118hp (3/9) | `move 2` — (2,0-2,1) 4S +TURN | +1 EXTRA TURN |
| 87 | 7 | `combat` | 140/180hp +21shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 82/118hp (3/9) | `move 0` — (1,2-2,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 25 HP |
| 88 | 7 | `combat` | 165/180hp +42shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 82/118hp (6/9) | `tmove 1 8` — (4,2-4,3) 3X ~36dmg | Dealt 36 dmg |
| 89 | 7 | `combat` | 165/180hp +42shd 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 46/118hp (6/9) | `tmove 1 0` — (3,2-3,3) 3S | Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 90 | 7 | `combat` | 165/180hp +22shd 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 46/118hp (0/9) | `tmove 1 4` — (2,3-2,4) 5T +TURN | +1 EXTRA TURN |
| 91 | 7 | `combat` | 165/180hp +22shd 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 46/118hp (0/9) | `tmove 1 4` — (2,2-3,2) 5X ~68dmg +TURN | Dealt 46 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 92 | 7 | `bounty_draft` | 165/180hp +22shd 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 8 (HP 165->180) |
| 93 | 8 | `combat` | 180/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 9` — (4,2-5,2) 5C +TURN +5cactus | +1 EXTRA TURN |
| 94 | 8 | `combat` | 180/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 7` — (3,4-3,5) 3S+3T | (3,4-3,5) 3S+3T |
| 95 | 8 | `combat` | 180/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6) | [0]*DYNAMITE KID 140/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 2` — (2,4-2,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Blocked 17 dmg |
| 96 | 8 | `combat` | 180/180hp +6shd 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [0]*DYNAMITE KID 140/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 7` — (3,5-3,6) 4D +TURN | +1 EXTRA TURN |
| 97 | 8 | `combat` | 180/180hp +6shd 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [0]*DYNAMITE KID 140/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 0` — (0,3-1,3) 3T | Enemy cast DYNAMITE KID: TNT TOSS, DUST OUTLAW: SIX-SHOOTER; Took 59 dmg (6 blocked) |
| 98 | 8 | `combat` | 121/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 3` — (2,6-2,7) 3X ~38dmg | Dealt 38 dmg |
| 99 | 8 | `combat` | 121/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [0]*DYNAMITE KID 102/140hp (4/8) · [1]DUST OUTLAW 124/124hp (4/9) | `tmove 0 2` — (2,6-2,7) 4D+4C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 28 HP; +1 EXTRA TURN |
| 100 | 8 | `combat` | 149/180hp +23shd 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 102/140hp (4/8) · [1]DUST OUTLAW 124/124hp (4/9) | `tmove 0 1` — (0,7-1,7) 3D | (0,7-1,7) 3D |
| 101 | 8 | `combat` | 149/180hp +23shd 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 102/140hp (4/8) · [1]DUST OUTLAW 124/124hp (4/9) | `tmove 0 4` — (3,5-4,5) 4C +TURN +4cactus | +1 EXTRA TURN |
| 102 | 8 | `combat` | 149/180hp +23shd 38atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 4/6) | [0]*DYNAMITE KID 102/140hp (4/8) · [1]DUST OUTLAW 124/124hp (4/9) | `tmove 0 0` — (1,3-1,4) 3T | Enemy cast DYNAMITE KID: TNT TOSS, DUST OUTLAW: SIX-SHOOTER; Took 39 dmg (23 blocked) |
| 103 | 8 | `combat` | 110/180hp 38atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 4/6) | [0]*DYNAMITE KID 102/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 2` — (1,1-1,2) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 82 dmg; +1 EXTRA TURN |
| 104 | 8 | `combat` | 110/180hp 38atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6) | [0]*DYNAMITE KID 20/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 3` — (3,3-4,3) 3S | Took 17 dmg |
| 105 | 8 | `combat` | 93/180hp 38atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6) | [0]*DYNAMITE KID 20/140hp (4/8) · [1]DUST OUTLAW 124/124hp (4/9) | `tmove 0 0` — (1,3-1,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 28 HP |
| 106 | 8 | `combat` | 121/180hp +23shd 38atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6) | [0]*DYNAMITE KID 20/140hp (4/8) · [1]DUST OUTLAW 124/124hp (4/9) | `tmove 0 7` — (4,6-5,6) 3G+3T +3gold | Blocked 17 dmg |
| 107 | 8 | `combat` | 121/180hp +6shd 38atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 1/6) | [0]*DYNAMITE KID 20/140hp (4/8) · [1]DUST OUTLAW 124/124hp (4/9) | `tmove 0 1` — (0,6-0,7) 5C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 28 HP; +1 EXTRA TURN |
| 108 | 8 | `combat` | 149/180hp +29shd 38atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 20/140hp (4/8) · [1]DUST OUTLAW 124/124hp (4/9) | `tmove 0 4` — (4,0-4,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 20 dmg; KO'd DYNAMITE KID; Blocked 16 dmg |
| 109 | 8 | `combat` | 149/180hp +13shd 38atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 124/124hp (4/9) | `tmove 1 0` — (0,3-1,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 110 | 8 | `combat` | 149/180hp +13shd 38atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 124/124hp (4/9) | `tmove 1 0` — (0,1-1,1) 3D | (0,1-1,1) 3D |
| 111 | 8 | `combat` | 149/180hp +13shd 38atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 124/124hp (4/9) | `tmove 1 0` — (1,2-1,3) 3T | Took 3 dmg (13 blocked) |
| 112 | 8 | `combat` | 146/180hp 38atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 124/124hp (4/9) | `move 0` — (0,1-0,2) 3C +3cactus | (0,1-0,2) 3C +3cactus |
| 113 | 8 | `combat` | 146/180hp 38atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 124/124hp (7/9) | `tmove 1 5` — (6,1-6,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 82 dmg; Took 16 dmg |
| 114 | 8 | `combat` | 130/180hp 38atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 42/124hp (7/9) | `tmove 1 8` — (5,7-6,7) 3X ~38dmg | Dealt 42 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 115 | 8 | `bounty_draft` | 130/180hp 38atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 9 (HP 130->175) |
| 116 | 9 | `combat` | 175/180hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 0` — (0,3-0,4) 3X ~40dmg+3D | Dealt 40 dmg |
| 117 | 9 | `combat` | 175/180hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 106/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 3` — (4,3-4,4) 3C +3cactus | (4,3-4,4) 3C +3cactus |
| 118 | 9 | `combat` | 175/180hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 106/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 0` — (2,1-2,2) 3X ~40dmg | Dealt 40 dmg; Took 17 dmg |
| 119 | 9 | `combat` | 158/180hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 66/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (7/8) | `tmove 0 0` — (1,4-2,4) 3D | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 120 | 9 | `combat` | 140/180hp 40atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 66/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 8` — (3,4-4,4) 6X ~76dmg +TURN | Cast SNAP SHOT; Dealt 162 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 121 | 9 | `combat` | 140/180hp 40atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6) | [1]*RATTLER BANDIT 44/140hp (0/8) | `tmove 1 10` — (5,4-5,5) 3S | Dealt 44 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 122 | 9 | `bounty_draft` | 140/180hp 40atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 10 (HP 140->180) |
| 123 | 10 | `combat` | 180/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 2` — (0,5-1,5) 4D +TURN | +1 EXTRA TURN |
| 124 | 10 | `combat` | 180/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 1 6` — [target 1] (2,6-2,7) 4S +TURN | Targeted [1] RATTLER BANDIT; +1 EXTRA TURN |
| 125 | 10 | `combat` | 180/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 146/146hp (0/8) | `tmove 1 1` — (0,4-0,5) 3X ~42dmg | Dealt 42 dmg |
| 126 | 10 | `combat` | 180/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 104/146hp (0/8) | `tmove 1 4` — (6,2-6,3) 3D | Took 18 dmg |
| 127 | 10 | `combat` | 162/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 104/146hp (0/8) | `tmove 1 6` — (3,3-4,3) 3G+3S +3gold | (3,3-4,3) 3G+3S +3gold |
| 128 | 10 | `combat` | 162/180hp 42atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 104/146hp (3/8) | `tmove 1 0` — (0,3-0,4) 3X ~42dmg | Dealt 42 dmg; Took 18 dmg |
| 129 | 10 | `combat` | 144/180hp 42atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 62/146hp (6/8) | `tmove 1 2` — (4,6-4,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 62 dmg; KO'd RATTLER BANDIT |
| 130 | 10 | `combat` | 144/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 219/219hp (3/10) | `tmove 0 2` — (5,2-6,2) 3C +3cactus | Took 20 dmg |
| 131 | 10 | `combat` | 124/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 219/219hp (3/10) | `move 2` — (0,4-1,4) 3G +3gold | (0,4-1,4) 3G +3gold |
| 132 | 10 | `combat` | 124/180hp 42atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 219/219hp (6/10) | `move 2` — (1,4-1,5) 3X ~42dmg | Dealt 42 dmg; Took 32 dmg |
| 133 | 10 | `combat` | 92/180hp 42atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 177/219hp (6/10) | `move 3` — (3,3-4,3) 3D | Cast SNAP SHOT; Dealt 170 dmg; +1 EXTRA TURN |
| 134 | 10 | `combat` | 92/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 7/219hp (6/10) | `move 5` — (3,1-4,1) 4C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 35 HP; +1 EXTRA TURN |
| 135 | 10 | `combat` | 127/180hp +29shd 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 7/219hp (6/10) | `tmove 0 9` — (5,3-6,3) 3S | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 43 dmg (29 blocked) |
| 136 | 10 | `combat` | 84/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 7/219hp (0/10) | `tmove 0 7` — (5,3-5,4) 3S+3C +3cactus | Took 20 dmg |
| 137 | 10 | `combat` | 64/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 7/219hp (0/10) | `move 2` — (0,2-1,2) 4T +TURN | +1 EXTRA TURN |
| 138 | 10 | `combat` | 64/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 7/219hp (0/10) | `move 4` — (1,4-1,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 35 HP |
| 139 | 10 | `combat` | 99/180hp +29shd 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 7/219hp (3/10) | `move 12` — (5,5-5,6) 4S +TURN | +1 EXTRA TURN |
| 140 | 10 | `combat` | 99/180hp +29shd 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 7/219hp (3/10) | `tmove 0 11` — (4,5-4,6) 3X ~42dmg | Dealt 7 dmg; KO'd CANYON BRUTE; Cleared Lv 10 -> power_draft |
| 141 | 10 | `power_draft` | 99/180hp +29shd 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | (wave cleared) | `pick 0` — Drafted BUCKSHOT (T2 tonic) | Drafted BUCKSHOT (T2 tonic); Started Lv 11 (HP 99->135) |
| 142 | 11 | `combat` | 135/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 0/11) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `move 13` — (5,4-6,4) 4S +TURN | Cast BUCKSHOT; Dealt 202 dmg; +1 EXTRA TURN |
| 143 | 11 | `combat` | 135/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 4/11) | [0]*BOUNTY HUNTER 87/188hp (0/9,0/9) · [1]DUST OUTLAW 39/140hp (0/9) | `tmove 1 7` — [target 1] (4,2-5,2) 4G +TURN +4gold | Targeted [1] DUST OUTLAW; +1 EXTRA TURN |
| 144 | 11 | `combat` | 135/180hp 42atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 4/11) | [0]BOUNTY HUNTER 87/188hp (0/9,0/9) · [1]*DUST OUTLAW 39/140hp (0/9) | `tmove 1 6` — (2,5-2,6) 3S | Took 60 dmg |
| 145 | 11 | `combat` | 75/180hp 42atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 4/11) | [0]BOUNTY HUNTER 87/188hp (7/9,6/9) · [1]*DUST OUTLAW 39/140hp (6/9) | `tmove 1 0` — (1,1-1,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 39 dmg; KO'd DUST OUTLAW; Enemy cast BOUNTY HUNTER: SNIPE; Took 26 dmg |
| 146 | 11 | `combat` | 49/180hp 42atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 4/11) | [0]*BOUNTY HUNTER 87/188hp (0/9,6/9) | `move 1` — (1,5-1,6) 3S | Enemy cast BOUNTY HUNTER: TONIC SWIG; Enemy healed 28 HP |
| 147 | 11 | `combat` | 49/180hp 42atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 4/11) | [0]*BOUNTY HUNTER 115/188hp (0/9,3/9) | `tmove 0 3` — (1,1-1,2) 3G +3gold | (1,1-1,2) 3G +3gold |
| 148 | 11 | `combat` | 49/180hp 42atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 4/11) | [0]*BOUNTY HUNTER 115/188hp (0/9,3/9) | `tmove 0 8` — (4,3-5,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 111 dmg |
| 149 | 11 | `combat` | 49/180hp 42atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 4/11) | [0]*BOUNTY HUNTER 4/188hp (3/9,3/9) | `tmove 0 3` — (2,4-2,5) 3X ~42dmg | Dealt 4 dmg; KO'd BOUNTY HUNTER; Cleared Lv 11 -> bounty_draft |
| 150 | 11 | `bounty_draft` | 49/180hp 42atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 4/11) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 12 (HP 49->123) |
| 151 | 12 | `combat` | 123/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 0/11) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `move 4` — (3,6-4,6) 3T +3tonic | (3,6-4,6) 3T +3tonic |
| 152 | 12 | `combat` | 123/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 3/11) | [0]*CANYON BRUTE 237/237hp (3/10) · [1]DYNAMITE KID 165/165hp (0/8) | `tmove 1 8` — [target 1] (2,1-2,2) 3X ~42dmg | Targeted [1] DYNAMITE KID; Dealt 92 dmg; +1 EXTRA TURN |
| 153 | 12 | `combat` | 123/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 6/11) | [0]CANYON BRUTE 237/237hp (3/10) · [1]*DYNAMITE KID 73/165hp (0/8) | `tmove 1 3` — (3,3-3,4) 3S | Cast BUCKSHOT; Dealt 174 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 154 | 12 | `combat` | 123/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 0/11) | [0]*CANYON BRUTE 136/237hp (3/10) | `tmove 0 4` — (3,6-4,6) 4G +TURN +4gold | +1 EXTRA TURN |
| 155 | 12 | `combat` | 123/210hp 42atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 0/11) | [0]*CANYON BRUTE 136/237hp (3/10) | `tmove 0 2` — (2,1-2,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 111 dmg |
| 156 | 12 | `combat` | 123/210hp 42atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 0/11) | [0]*CANYON BRUTE 25/237hp (3/10) | `tmove 0 0` — (0,1-1,1) 3S | (0,1-1,1) 3S |
| 157 | 12 | `combat` | 123/210hp 42atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 0/11) | [0]*CANYON BRUTE 25/237hp (3/10) | `tmove 0 1` — (0,4-1,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 25 dmg; KO'd CANYON BRUTE; Cleared Lv 12 -> bounty_draft |
| 158 | 12 | `bounty_draft` | 123/210hp 42atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 0/11) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 13 (HP 123->207) |
| 159 | 13 | `combat` | 207/240hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 0/11) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 0` — (1,1-1,2) 3X ~42dmg | Dealt 42 dmg |
| 160 | 13 | `combat` | 207/240hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 0/11) | [0]*BOUNTY HUNTER 161/203hp (3/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 7` — (4,4-5,4) 3X ~42dmg | Cast SNAP SHOT, DUST CLOAK; Dealt 153 dmg; Healed 33 HP; Took 18 dmg (29 blocked) |
| 161 | 13 | `combat` | 222/240hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 0/11) | [0]*BOUNTY HUNTER 8/203hp (6/9,4/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 0` — (0,5-1,5) 3X ~42dmg | Dealt 8 dmg; KO'd BOUNTY HUNTER |
| 162 | 13 | `combat` | 222/240hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 0/11) | [1]*RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 5` — (3,2-3,3) 3G +3gold | Cast SNAP SHOT; Dealt 111 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 36 dmg |
| 163 | 13 | `combat` | 186/240hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 3/11) | [1]*RATTLER BANDIT 53/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 4` — (3,3-3,4) 3T +3tonic | (3,3-3,4) 3T +3tonic |
| 164 | 13 | `combat` | 186/240hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 6/11) | [1]*RATTLER BANDIT 53/164hp (3/8) · [2]DUST OUTLAW 151/151hp (8/9) | `tmove 1 0` — (1,0-2,0) 3X ~42dmg | Dealt 42 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 165 | 13 | `combat` | 166/240hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 6/11) | [1]*RATTLER BANDIT 11/164hp (3/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 1 0` — (0,2-1,2) 3X ~42dmg | Dealt 11 dmg; KO'd RATTLER BANDIT; Took 18 dmg |
| 166 | 13 | `combat` | 148/240hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 6/11) | [2]*DUST OUTLAW 151/151hp (0/9) | `tmove 2 2` — (1,2-1,3) 4D +TURN | +1 EXTRA TURN |
| 167 | 13 | `combat` | 148/240hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 6/11) | [2]*DUST OUTLAW 151/151hp (0/9) | `tmove 2 2` — (1,3-2,3) 3G+3S +3gold | (1,3-2,3) 3G+3S +3gold |
| 168 | 13 | `combat` | 148/240hp 42atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 6/11) | [2]*DUST OUTLAW 151/151hp (3/9) | `move 0` — (0,0-0,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 111 dmg; Took 18 dmg |
| 169 | 13 | `combat` | 130/240hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 6/11) | [2]*DUST OUTLAW 40/151hp (3/9) | `tmove 2 0` — (1,5-2,5) 3T +3tonic | Took 18 dmg |
| 170 | 13 | `combat` | 112/240hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 9/11) | [2]*DUST OUTLAW 40/151hp (3/9) | `move 0` — (0,5-0,6) 3S | (0,5-0,6) 3S |
| 171 | 13 | `combat` | 112/240hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 9/11) | [2]*DUST OUTLAW 40/151hp (6/9) | `tmove 2 4` — (2,1-2,2) 3G +3gold | Took 25 dmg |
| 172 | 13 | `combat` | 87/240hp 42atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 9/11) | [2]*DUST OUTLAW 40/151hp (6/9) | `move 5` — (4,0-4,1) 4C +TURN +4cactus | Cast SNAP SHOT; Dealt 40 dmg; KO'd DUST OUTLAW; Cleared Lv 13 -> bounty_draft |
| 173 | 13 | `bounty_draft` | 87/240hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]BUCKSHOT(T2 9/11) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 14 (HP 87->135) |
| 174 | 14 | `combat` | 135/240hp 46atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 0/11) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 2 16` — [target 2] (5,4-5,5) 3X ~46dmg | Targeted [2] DYNAMITE KID; Dealt 46 dmg; Took 30 dmg |
| 175 | 14 | `combat` | 105/240hp 46atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]BUCKSHOT(T2 0/11) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (4/9,0/9) · [2]*DYNAMITE KID 131/177hp (7/8) | `tmove 2 4` — (5,0-6,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 121 dmg; Enemy cast DYNAMITE KID: TNT TOSS; Took 25 dmg |
| 176 | 14 | `combat` | 80/240hp 46atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]BUCKSHOT(T2 0/11) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (4/9,0/9) · [2]*DYNAMITE KID 10/177hp (0/8) | `move 0` — (4,4-4,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 46 HP; Blocked 22 dmg |
| 177 | 14 | `combat` | 126/240hp +7shd 46atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 0/11) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (4/9,0/9) · [2]*DYNAMITE KID 10/177hp (0/8) | `tmove 2 0` — (0,6-0,7) 3T +3tonic | Enemy cast BOUNTY HUNTER: SNIPE, CANYON BRUTE: HEAVY BLAST; Took 114 dmg (7 blocked) |
| 178 | 14 | `combat` | 12/240hp 46atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 1/11) | [0]CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]*DYNAMITE KID 10/177hp (3/8) | `tmove 2 2` — (0,6-1,6) 4S +TURN | +1 EXTRA TURN |
| 179 | 14 | `combat` | 12/240hp 46atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]BUCKSHOT(T2 1/11) | [0]CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]*DYNAMITE KID 10/177hp (3/8) | `tmove 2 0` — (2,2-2,3) 3C +3cactus | Took 12 dmg; Defeated on Lv 14 |

<details>
<summary>Board States & Raw JSON Replies by Turn (179 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":0} -> move 0 | tok=835p(384c)+5o 392ms
  r0:STCGXCDG r1:CDCTDSXG r2:CSXGCCXT r3:DSDTDDCG r4:CCSTCDCS r5:TTDGDGXC r6:DTXCTXXT
#002 Lv01 T02 [combat] reply={"m":5} -> move 5 | tok=847p(384c)+5o 408ms
  r0:STCDXCDS r1:CDCGDSXC r2:CSXGCCXT r3:DSDCDDCT r4:CCSSCDCS r5:TTDSDGXC r6:DTXCTXXT
#003 Lv01 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=739p(384c)+9o 491ms
  r0:GGTCTGTS r1:SDTXTGCC r2:CTCSXCDT r3:CDCGDSST r4:DSXGCDCS r5:TTDSDGXC r6:DTXCTXXT
#004 Lv01 T04 [combat] reply={"m":0} -> move 0 | tok=756p(384c)+5o 377ms
  r0:GGTCTCCS r1:SDTXTGTD r2:CTCSXCDT r3:CDCGDSST r4:DSXGCDCS r5:TTDSDGXC r6:DTXCTXXT
#005 Lv01 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=794p(384c)+9o 398ms
  r0:XCCXGDGS r1:SDTCSGTD r2:CTCSXCDT r3:CDCGDSST r4:DSXGCDCS r5:TTDSDGXC r6:DTXCTXXT
#006 Lv01 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=779p(384c)+9o 385ms
  r0:XCDXGDGS r1:SDTTSGTD r2:CTSSXCDT r3:CDCGDSST r4:DSXGCDCS r5:TTDSDGXC r6:DTXCTXXT
#007 Lv01 T07 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=789p(384c)+9o 413ms
  r0:XCDXSXSC r1:SDTTSSTT r2:CTSSXCCD r3:CDCGDCTX r4:DSXGCDXC r5:TTDSDGTC r6:DTXCTXDT
#008 Lv01 T08 [combat] reply={"m":8} -> move 8 | tok=846p(384c)+5o 504ms
  r0:XCDXSCSX r1:SDTTCTSC r2:CTSSCDTT r3:CDCGSDCD r4:DSXGSSTC r5:TTDSXGTC r6:DTXCTXDT
#009 Lv01 T09 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=797p(384c)+9o 475ms
  r0:XGSGXTGC r1:SCDGSGGC r2:CDSXCCXG r3:CDCSCDDS r4:DSXGSDSG r5:TTDGXGSX r6:DTXCTXDD
#010 Lv01 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=787p(384c)+9o 404ms
  r0:XGSGCGXT r1:SCDGXGSC r2:CDSXSTDC r3:CDCSCCSG r4:DSXGCTSD r5:TTDGSGCG r6:DTXCTCSD
#011 Lv01 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=764p(384c)+9o 491ms
  r0:SGDGCGXT r1:DTTGXGSC r2:XCXXSTDC r3:XGCSCCSG r4:DSXGCTSD r5:TTDGSGCG r6:DTXCTCSD
#012 Lv01 T11 [bounty_draft] reply={"p":1} -> pick 1 | tok=664p(384c)+5o 486ms
#013 Lv02 T01 [combat] reply={"m":0} -> move 0 | tok=901p(384c)+5o 404ms
  r0:GSGGXCDD r1:SGXSSCCS r2:SGGCGDST r3:GSTTSTCX r4:XTDSTCDS r5:SSDGGSSX r6:SCTXTCGX
#014 Lv02 T02 [combat] reply={"m":7} -> move 7 | tok=871p(384c)+5o 479ms
  r0:SGDTXCDD r1:GCXSSCCS r2:DGGCGDST r3:GSTTSTCX r4:XTDSTCDS r5:SSDGGSSX r6:SCTXTCGX
#015 Lv02 T03 [combat] reply={"m":4} -> move 4 | tok=861p(384c)+5o 402ms
  r0:SGXTGGDD r1:GCDTXCCS r2:DGXSSCST r3:GSGCGDCX r4:XTDSSCDS r5:SSDGGSSX r6:SCTXTCGX
#016 Lv02 T04 [combat] reply={"m":4} -> move 4 | tok=906p(384c)+5o 478ms
  r0:SGXTGTDD r1:GCDTXGCS r2:DGXSSCST r3:GSGCGSDX r4:XTDSSGDS r5:SSDGGSSX r6:SCTXTCGX
#017 Lv02 T05 [combat] reply={"m":10} -> move 10 | tok=913p(384c)+5o 426ms
  r0:SGXSCDTD r1:GCDTGTDS r2:DGXTXGCT r3:GSGCGCDX r4:XTDSSGDS r5:SSDGGSSX r6:SCTXTCGX
#018 Lv02 T06 [combat] reply={"m":2} -> move 2 | tok=868p(384c)+5o 483ms
  r0:SGGDGXCG r1:GCXGSCSX r2:DGXSCCXC r3:GSGTGTGX r4:XTDTXGDD r5:SSDCGCXS r6:SCTXTCGT
#019 Lv02 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=857p(384c)+9o 428ms
  r0:SXGTCXCG r1:GCXDSCSX r2:DGXSCCXC r3:GSGTGTGX r4:XTDTXGDD r5:SSDCGCXS r6:SCTXTCGT
#020 Lv02 T07 [bounty_draft] reply={"p":1} -> pick 1 | tok=662p(384c)+5o 462ms
#021 Lv03 T01 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=926p(384c)+9o 417ms
  r0:TSDTXSGD r1:DXGTXDCC r2:XSDGSGCD r3:CCDDTDGD r4:STXTDTCX r5:TXGTTSTC r6:GXDGSTGS
#022 Lv03 T02 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=888p(384c)+9o 488ms
  r0:CXSTCXDS r1:SCGSXCSD r2:XSCDTGGD r3:TCTTSSCX r4:DGDTDDGX r5:TCGGSGCC r6:GCDGSSGS
#023 Lv03 T03 [combat] reply={"m":3} -> move 3 | tok=821p(384c)+5o 424ms
  r0:CTGXSGCS r1:SGSTTXDD r2:XCGSCCSD r3:TXCDXGGX r4:DCDTSSCX r5:TSGGDDGC r6:GGDGSGCG
#024 Lv03 T04 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=836p(384c)+9o 454ms
  r0:GTDXSGCS r1:CTGXTXDD r2:SGSTCCSD r3:XCGSXGGX r4:TXCDSSCX r5:DCDTDDGC r6:TSDGSGCG
#025 Lv03 T05 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=855p(384c)+9o 410ms
  r0:GTDGSTCS r1:CTDCSGDD r2:SGGSTXSD r3:XCSTCCGX r4:TXGSXGCX r5:DCCTSSGC r6:TSDGSGCG
#026 Lv03 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=749p(384c)+9o 418ms
  r0:GTDXCGXS r1:CTDGSCDS r2:SGGCTTCD r3:XCSDGCSD r4:TXGSDTXX r5:DCCTXCDC r6:TSDGSGCG
#027 Lv03 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=745p(384c)+9o 483ms
  r0:GSXDTDXS r1:CTDXSGDS r2:STDCTTCD r3:XCSDGCSD r4:TXGSDTXX r5:DCCTXCDC r6:TSDGSGCG
#028 Lv03 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=715p(384c)+9o 379ms
  r0:GSXXTDXC r1:CTSXSGST r2:STCCTTCX r3:XCSDGCSS r4:TXGSDTXX r5:DCCTXCDC r6:TSDGSGCG
#029 Lv03 T09 [combat] reply={"m":0} -> move 0 | tok=789p(384c)+5o 497ms
  r0:GDTDTDXC r1:CSXXSGST r2:STSDTTCX r3:XTSDGCSS r4:TXGSDTXX r5:DCCTXCDC r6:TSDGSGCG
#030 Lv03 T10 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=785p(384c)+9o 432ms
  r0:GDTGTDXC r1:CSSGSGST r2:STDDTTCX r3:XTTXGCSS r4:TXXGDTXX r5:DCCTXCDC r6:TSDGSGCG
#031 Lv03 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=729p(384c)+9o 728ms
  r0:GSCGTDXC r1:XXSGSGST r2:GDTDTTCX r3:CSSXGCSS r4:STDGDTXX r5:DCCTXCDC r6:TSDGSGCG
#032 Lv03 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=789p(384c)+9o 453ms
  r0:GSDCGXSC r1:XSCGTDXC r2:GXCXTDST r3:CDSCSGCX r4:STDTTCSS r5:DCCTXCDC r6:TSDGSGCG
#033 Lv03 T13 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=783p(384c)+9o 488ms
  r0:GSTDGDXT r1:XSTGTSSC r2:GXSXTCXC r3:CDSCSXST r4:STDTTXCX r5:DCCTXDSS r6:TSDGSDDC
#034 Lv03 T13 [bounty_draft] reply={"p":0} -> pick 0 | tok=653p(384c)+5o 384ms
#035 Lv04 T01 [combat] reply={"m":8} -> move 8 | tok=1022p(384c)+5o 497ms
  r0:CTTXSSTT r1:XCGGCTTD r2:STDTTXXS r3:TSTGTSGD r4:STTDGDDS r5:XGDDXDXD r6:CGTXTGXT
#036 Lv04 T02 [combat] reply={"m":8} -> move 8 | tok=904p(384c)+5o 438ms
  r0:CXCGDSTT r1:XTTXSTTD r2:SCGGCXXS r3:TSDGTSGD r4:STTDGDDS r5:XGDDXDXD r6:CGTXTGXT
#037 Lv04 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=803p(384c)+9o 517ms
  r0:CDGXGCST r1:SXSSDGTD r2:GCCTXSXS r3:CTGTSTTD r4:XTDSCGXS r5:XGTCTSTD r6:CGTGTGTT
#038 Lv04 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=787p(384c)+9o 452ms
  r0:CCTCXCST r1:XDGXGCSD r2:GCCTDGTS r3:CTGSXSXD r4:XTDSCGXS r5:XGTCTSTD r6:CGTGTGTT
#039 Lv04 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=793p(384c)+9o 815ms
  r0:SXTTXCXT r1:XDGXGCGD r2:GCCTDGCT r3:CTGSXSXD r4:XTDSCGXS r5:XGTCTSTD r6:CGTGTGTT
#040 Lv04 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=797p(384c)+9o 493ms
  r0:SXDSTDST r1:XDGXXCXD r2:GCCTDCCT r3:CTGSXSXD r4:XTDSCGXS r5:XGTCTSTD r6:CGTGTGTT
#041 Lv04 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=837p(384c)+9o 499ms
  r0:SXDSXTGS r1:XDGSTGST r2:GCCTDDCD r3:CTGSXCCT r4:XTDSCSXD r5:XGTCTGXS r6:CGTGGSTD
#042 Lv04 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=855p(384c)+9o 477ms
  r0:SXDTXTGS r1:XDGTTGST r2:GCCGDDCD r3:CTGSXCCT r4:XTDSCSXD r5:XGTCTGXS r6:CGTGGSTD
#043 Lv04 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=858p(384c)+9o 493ms
  r0:SXDGCSGS r1:XDGTSGST r2:GCCGTDCD r3:CTGSDCCT r4:XTDSCSXD r5:XGTCTGXS r6:CGTGGSTD
#044 Lv04 T10 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=850p(384c)+9o 410ms
  r0:TGSGGCDS r1:SXDTCGGT r2:XDGGTDCD r3:GTGSDCCT r4:XTDSCSXD r5:XGTCTGXS r6:CGTGGSTD
#045 Lv04 T11 [combat] reply={"m":4} -> move 4 | tok=847p(384c)+5o 387ms
  r0:DGSSGTDS r1:CGGDXCTT r2:SXSTCSTD r3:TTGGTXCT r4:STGSDSXD r5:GGDSCGXS r6:CTTCTSTD
#046 Lv04 T12 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=832p(384c)+9o 395ms
  r0:DGSSGTCS r1:CGGDXCXS r2:SXSTCSSD r3:TTGGTCGT r4:STGSDSGD r5:GGDSCGTS r6:CTTCTSDD
#047 Lv04 T13 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=825p(384c)+9o 438ms
  r0:DCGCGTCX r1:CGSSXCXG r2:SGGDCSDD r3:TXSTTCGT r4:STGGDSGD r5:GTGSCGTS r6:CGDSCSDD
#048 Lv04 T13 [bounty_draft] reply={"p":2} -> pick 2 | tok=661p(384c)+5o 474ms
#049 Lv05 T01 [combat] reply={"m":10} -> move 10 | tok=1019p(384c)+5o 492ms
  r0:XDSCDSTS r1:TGSDCCST r2:STTXTXTT r3:CTSCCTXC r4:GDTTCGSX r5:XCXSTXXG r6:GXDXCXDT
#050 Lv05 T02 [combat] reply={"m":4} -> move 4 | tok=1012p(384c)+5o 481ms
  r0:XDSCGDXT r1:TGSDSSTS r2:STTXXCST r3:CTSCDXXC r4:GDTTDGSX r5:XCXSTXXG r6:GXDXCXDT
#051 Lv05 T03 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=962p(384c)+9o 420ms
  r0:XDSCGDSD r1:TGSDGDXT r2:STTXXCTT r3:CTSCDXXC r4:GDTTDGSX r5:XCXSTXXG r6:GXDXCXDT
#052 Lv05 T04 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=815p(384c)+9o 480ms
  r0:XCTSDGGD r1:TDXCXDST r2:SGSXGDXT r3:CTSDGCTC r4:GTTXDGSX r5:XDSCDXXG r6:GCDSCXDT
#053 Lv05 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=857p(384c)+9o 407ms
  r0:XCGCTXCT r1:TDTSDGGD r2:SGSCGDST r3:CTSDGDXT r4:GTTXDCTC r5:XDSCDGSG r6:GCDSCXDT
#054 Lv05 T06 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=792p(384c)+9o 491ms
  r0:XCGCGTCD r1:TDTSCTGS r2:SGSCDDST r3:CTSDTXXD r4:GTTXDCTC r5:XDSCDGSG r6:GCDSCXDT
#055 Lv05 T07 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=824p(384c)+9o 411ms
  r0:XCGCGTCD r1:TDTSGTGS r2:SGSCTDST r3:CTSTCXXD r4:GTTXGCTC r5:XDSCCGSG r6:GCDSCXDT
#056 Lv05 T08 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=812p(384c)+9o 473ms
  r0:XCGCTTCD r1:TDTSDTGS r2:SGSCTDST r3:CTSTDXXD r4:GTTXGGTC r5:XDSCGGSG r6:GCDSTXDT
#057 Lv05 T09 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=908p(384c)+9o 427ms
  r0:XTTDTDCD r1:TDDXDDGS r2:SDDSSCST r3:CGSCSXXD r4:GTGXGGTC r5:XDTCGGSG r6:GCDSTXDT
#058 Lv05 T10 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=839p(384c)+9o 476ms
  r0:GXSXTDCD r1:XTSXTDGS r2:SDDSSCST r3:CGSCSXXD r4:GTGXGGTC r5:XDTCGGSG r6:GCDSTXDT
#059 Lv05 T11 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=796p(384c)+9o 505ms
  r0:GXGCXDCD r1:XTGXTDGS r2:SDSXTCST r3:CGDCSXXD r4:GTGXGGTC r5:XDTCGGSG r6:GCDSTXDT
#060 Lv05 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=794p(384c)+9o 396ms
  r0:GCCSXDCD r1:XXGTTDGS r2:STGCTCST r3:CGSDSXXD r4:GTGXGGTC r5:XDTXGGSG r6:GCDSTXDT
#061 Lv05 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=772p(384c)+9o 388ms
  r0:GCDSXDCD r1:XXSTTDGS r2:STXCTCST r3:CSTDSXXD r4:GTCXGGTC r5:XDTXGGSG r6:GCDSTXDT
#062 Lv05 T14 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=764p(384c)+9o 514ms
  r0:CXDSCGGD r1:GCDTXDCS r2:STSCTDGT r3:CSTDTCSD r4:GTCXSXXC r5:XDTXGGTS r6:GCDSTXDT
#063 Lv05 T15 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=814p(384c)+9o 483ms
  r0:CXDSSDSD r1:GCDTDGGS r2:STSXGDCT r3:CSTDTDGD r4:GTCSTCSC r5:XDTXGGTS r6:GCDSTXDT
#064 Lv05 T16 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=847p(384c)+9o 484ms
  r0:CXDSSTSD r1:GCDTGTGS r2:STSXGGCT r3:CSTDTDGD r4:GTCSTCSC r5:XDTXGGTS r6:GCDSTXDT
#065 Lv05 T17 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=748p(384c)+9o 509ms
  r0:CXDSDGTG r1:GCDTXDXG r2:STSXGSCS r3:CSTDTDGT r4:GTCSTCSC r5:XDTXGGTS r6:GCDSTXDT
#066 Lv05 T18 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=847p(384c)+9o 484ms
  r0:XSXSDGTG r1:CXXTXDXG r2:GCGXGSCS r3:CTGTTDGT r4:GTCSTCSC r5:XDTXGGTS r6:GCDSTXDT
#067 Lv05 T19 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=815p(384c)+9o 407ms
  r0:XXTTDGTG r1:CSXSDDXG r2:GCGTGSCS r3:CTGTTDGT r4:GTCSTCSC r5:XDTXGGTS r6:GCDSTXDT
#068 Lv05 T19 [power_draft] reply={"p":1} -> pick 1 | tok=691p(384c)+5o 494ms
#069 Lv06 T01 [combat] reply={"m":8} -> move 8 | tok=961p(384c)+5o 574ms
  r0:XTDGGTXX r1:TCCXTXST r2:DSGXDTGG r3:SCSCCGGD r4:XDXTXSDT r5:DGDDXDGC r6:GDCTGGCC
#070 Lv06 T02 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=913p(384c)+9o 451ms
  r0:XDSCGTXX r1:TDDGTXST r2:DXCXDTGG r3:STGXCGGD r4:XCSCXSDT r5:GSXTXDGC r6:GCCTGGCC
#071 Lv06 T03 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=865p(384c)+9o 457ms
  r0:XDSCGXGG r1:TDDGCSDT r2:DXCXDTSG r3:STGCXTGD r4:XCSCTSDT r5:GSXTDDGC r6:GCCTGGCC
#072 Lv06 T04 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=866p(384c)+9o 509ms
  r0:TDGDCTDG r1:XXDTGXGT r2:TDSGCSDG r3:STGCDTSD r4:XCSGXTGT r5:GSXTTSGC r6:GCCTGGCC
#073 Lv06 T05 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=858p(384c)+9o 495ms
  r0:TSGDCGDG r1:XSXTGXGT r2:TTSGCSDG r3:STGCDTSD r4:XCSGXXGT r5:GSXTSSGC r6:GCCTGGCC
#074 Lv06 T06 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=907p(384c)+9o 495ms
  r0:CSDDXGSD r1:TTGTCGDT r2:XSXGGXGG r3:STGCCSDD r4:XCSGDTST r5:GSXTXXGC r6:GCCTSSCC
#075 Lv06 T07 [combat] reply={"m":0} -> move 0 | tok=849p(384c)+5o 394ms
  r0:CSXXTSTX r1:TTDXCXSD r2:XSGDXGDT r3:STXTCXDD r4:XCSCCSST r5:GSTGDTGC r6:GCCTSSCC
#076 Lv06 T07 [bounty_draft] reply={"p":2} -> pick 2 | tok=688p(384c)+5o 378ms
#077 Lv07 T01 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=1066p(384c)+9o 519ms
  r0:GDSCCSCD r1:DSSCCGGX r2:SXXSSXXD r3:SXSXSCXT r4:XGGDXSTG r5:GGCSDTTS r6:XSGCSXXD
#078 Lv07 T02 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=1004p(384c)+9o 403ms
  r0:CDSDGSCD r1:GDXSCGGX r2:SSGCCXXD r3:SXGCSCXT r4:XGTDXSTG r5:GGCSDTTS r6:XSGCSXXD
#079 Lv07 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=886p(384c)+9o 410ms
  r0:CDSDTCCD r1:GDXDGTGG r2:SSGCSCSD r3:SXGSCGXT r4:XGTDGSTG r5:GGCSDTTS r6:XSGCSXXD
#080 Lv07 T04 [combat] reply={"m":3} -> move 3 | tok=902p(384c)+5o 459ms
  r0:CDSDTSCT r1:GDXDTSCD r2:SSGCSCSD r3:SXGSGSXT r4:XGTDGSTG r5:GGCSDTTS r6:XSGCSXXD
#081 Lv07 T05 [combat] reply={"m":1} -> move 1 | tok=850p(384c)+5o 514ms
  r0:CDSDTGXT r1:GDXDTSSD r2:SSGCSCCD r3:SXGSGXXT r4:XGTDGCTG r5:GGCSDTTS r6:XSGCSXXD
#082 Lv07 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=845p(384c)+9o 402ms
  r0:CXSDCTCT r1:GSXDTGXD r2:SGGSTSSD r3:SDGSGXXT r4:XDTDGCTG r5:GSCSDTTS r6:XXSCSXXD
#083 Lv07 T07 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=879p(384c)+9o 488ms
  r0:STCDDCCT r1:CXSDCGXD r2:SSXSTSSD r3:SDGSGXXT r4:XDTDGCTG r5:GSCSDTTS r6:XXSCSXXD
#084 Lv07 T08 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=833p(384c)+9o 407ms
  r0:SSTXDCCT r1:STCDCGXD r2:CXXDTSSD r3:SDGSGXXT r4:XDTDGCTG r5:GSCSDTTS r6:XXSCSXXD
#085 Lv07 T09 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=869p(384c)+9o 410ms
  r0:SSTXDXST r1:STCDDGXD r2:CXXSTSSD r3:SDGXGXXT r4:XDTSGCTG r5:GSCSDTTS r6:XXSCSXXD
#086 Lv07 T10 [combat] reply={"m":2} -> move 2 | tok=875p(384c)+5o 470ms
  r0:SXGCDXST r1:SCTCDGXD r2:CSCGTSSD r3:SDGSGXXT r4:XDTXGCTG r5:GSCDDTTS r6:XXSCSXXD
#087 Lv07 T11 [combat] reply={"m":0} -> move 0 | tok=860p(384c)+5o 400ms
  r0:DXGCDXST r1:XCTCDGXD r2:DCCGTSSD r3:TDGSGXXT r4:XDTXGCTG r5:GSCDDTTS r6:XXSCSXXD
#088 Lv07 T12 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=882p(384c)+9o 396ms
  r0:DDSGDXST r1:XGGCDGXD r2:CTTGTSSD r3:TSGSGXXT r4:XXTXGCTG r5:GSCDDTTS r6:XXSCSXXD
#089 Lv07 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=767p(384c)+9o 510ms
  r0:CCGGDXST r1:DDSGDGXD r2:XGSCTSSD r3:CDTSGXXT r4:TSGTGCTG r5:GSCDDTTS r6:XXSCSXXD
#090 Lv07 T14 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=877p(384c)+9o 502ms
  r0:CCXXDXST r1:DXGGDGXD r2:XTTCTSSD r3:CCXTGXXT r4:TSSTGCTG r5:GSCDDTTS r6:XXSCSXXD
#091 Lv07 T15 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=961p(384c)+9o 514ms
  r0:CXXGDXST r1:DCXTDGXD r2:XXGGCSSD r3:CCXXGXXT r4:TSSGGCTG r5:GSCDDTTS r6:XXSCSXXD
#092 Lv07 T15 [bounty_draft] reply={"p":1} -> pick 1 | tok=689p(384c)+5o 569ms
#093 Lv08 T01 [combat] reply={"m":9} -> move 9 | tok=1015p(512c)+5o 396ms
  r0:GTTXTCDD r1:DCDDSTCC r2:XSGXTTGX r3:GCXTSSDC r4:CCDCCXDG r5:SXCTTDXD r6:GTGCSSTS
#094 Lv08 T02 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=957p(384c)+9o 426ms
  r0:SDXTGCDD r1:GTTXTTCC r2:DCDDSTGX r3:XSGXTSDC r4:GCXTSXDG r5:SXDTTDXD r6:GTGCSSTS
#095 Lv08 T03 [combat] reply={"m":2} -> move 2 | tok=814p(384c)+5o 554ms
  r0:SDXTDGDG r1:GTTXCXDD r2:DCDDCSCC r3:XSGXGXGX r4:GCXTTCDC r5:SXDTTXXG r6:GTGCSSTS
#096 Lv08 T04 [combat] reply={"m":7} -> move 7 | tok=917p(384c)+5o 461ms
  r0:SDXTDTSX r1:GTTXCDDG r2:DCDDSTDD r3:XSGXGDGX r4:GCXTTGDC r5:SXDTTCXG r6:GTGCSSTS
#097 Lv08 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=842p(384c)+9o 447ms
  r0:SDXTDTGX r1:GTTXCDXG r2:DCDDSTDD r3:XSGXGGDX r4:GCXTTGSC r5:SXDTTCXG r6:GTGCSSTS
#098 Lv08 T06 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=882p(384c)+9o 398ms
  r0:DGTTDTDD r1:SXGSCGGX r2:GCXTSDXG r3:XSGCGGDX r4:GCXSTGSC r5:SXDSTCXG r6:GTGCSSTS
#099 Lv08 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=894p(384c)+9o 513ms
  r0:DGTTDGDS r1:SXGSDXDC r2:GCXTCGCD r3:XSGCSGDC r4:GCXSGCGC r5:SXDSTTSG r6:GTGCTCXT
#100 Lv08 T08 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=850p(384c)+9o 491ms
  r0:DGTTDGTD r1:SXGSDXCS r2:GCXTCGCD r3:XSGCSGTD r4:GCXSGCGS r5:SXDSTTSG r6:GTGCTCXT
#101 Lv08 T09 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=888p(384c)+9o 481ms
  r0:DGTTXGTG r1:SXGSDGTC r2:GCXTDXCT r3:XSGCCGCS r4:GCXSSCTS r5:SXDSTTSG r6:GTGCTCXT
#102 Lv08 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=853p(384c)+9o 399ms
  r0:DGTDCDCG r1:SXGTXTTC r2:GCXSDDTT r3:XSGTDXCS r4:GCXSSGTS r5:SXDSTTSG r6:GTGCTCXT
#103 Lv08 T11 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=893p(384c)+9o 413ms
  r0:DCGGCDXC r1:SGTSCGXG r2:GCGSDDCC r3:XSGTDXGS r4:GCXSSGTS r5:SXDSTTSG r6:GTGCTCXT
#104 Lv08 T12 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=838p(384c)+9o 417ms
  r0:DCSGCDXC r1:STGSCGXG r2:GCDSDDCC r3:XSTTDXGS r4:GCXSSGTS r5:SXDSTTSG r6:GTGCTCXT
#105 Lv08 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=893p(384c)+9o 476ms
  r0:DXCTTSXC r1:SCCXCDXG r2:GTSSCGCC r3:XCGTDXGS r4:GSGGSGTS r5:SCDSTTSG r6:GTGCTCXT
#106 Lv08 T14 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=907p(384c)+9o 481ms
  r0:DGGTTSXS r1:SXCTXDXG r2:GTSSCGCS r3:XCGTDXGC r4:GSGGSGTG r5:SCDSTTGC r6:GTGCTCXT
#107 Lv08 T15 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=909p(384c)+9o 494ms
  r0:DGGSCCGC r1:SXCTXDCT r2:GTSSXSCG r3:XCGTCDTS r4:GSGGDGCC r5:SCDSSXGC r6:GTGCTCXT
#108 Lv08 T16 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=883p(384c)+9o 498ms
  r0:DGGSCXSG r1:SXCTXDXT r2:GTSSXSXG r3:XCGTCDTS r4:GSGGDGCC r5:SCDSSXGC r6:GTGCTCXT
#109 Lv08 T17 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=779p(384c)+9o 494ms
  r0:DDTGSCSG r1:SGGSGDXT r2:GXCTXSXG r3:XTSSCDTS r4:SCGTDGCC r5:SCDSSXGC r6:GTGCTCXT
#110 Lv08 T18 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=772p(384c)+9o 411ms
  r0:DGDTXCSG r1:SDTSSDXT r2:GXCTXSXG r3:XTSSCDTS r4:SCGTDGCC r5:SCDSSXGC r6:GTGCTCXT
#111 Lv08 T19 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=754p(384c)+9o 520ms
  r0:GCCTXCSG r1:SDTSSDXT r2:XDCTXSXG r3:XTSSCDTS r4:SCGTDGCC r5:SCDSSXGC r6:GTGCTCXT
#112 Lv08 T20 [combat] reply={"m":0} -> move 0 | tok=771p(384c)+5o 479ms
  r0:GCTDSCSG r1:SDCTGDXT r2:XDCTTSXG r3:XTSSCDTS r4:SCGTDGCC r5:SCDSSXGC r6:GTGCTCXT
#113 Lv08 T21 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=866p(384c)+9o 507ms
  r0:TCDGDGSX r1:GSGXTXGX r2:CTXXDSTS r3:GSGCSCGX r4:TDTXGCSX r5:CDCTSXTC r6:SGSGGCGX
#114 Lv08 T22 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=882p(384c)+9o 490ms
  r0:TCTXCGSX r1:GSDXDXGX r2:CTGDTSTS r3:GSXDDCGX r4:TDGGSCSX r5:CDTCGXTC r6:SSCTSCGX
#115 Lv08 T22 [bounty_draft] reply={"p":2} -> pick 2 | tok=687p(384c)+5o 482ms
#116 Lv09 T01 [combat] reply={"m":0} -> move 0 | tok=893p(384c)+5o 597ms
  r0:TDDXDXCC r1:SXTTXTDC r2:GXSDXTCS r3:SCGCSGDD r4:TSDXCTTG r5:CXSCGSTX r6:DGTTXSGC
#117 Lv09 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=809p(384c)+9o 511ms
  r0:TCDDGXXC r1:SXTTCTTD r2:GXSDXTXS r3:SCGCSGDD r4:TSDXCTTG r5:CXSCGSTX r6:DGTTXSGC
#118 Lv09 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=828p(384c)+9o 483ms
  r0:TCDCGXXC r1:SXTDCTTD r2:GXSXXTXS r3:SCGCSGDD r4:TSTXXTTG r5:CXSSGSTX r6:DGTTXSGC
#119 Lv09 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=854p(384c)+9o 382ms
  r0:TCSCGCXC r1:SXDDGSTD r2:GSTGDSXS r3:SCGXSGDD r4:TSTXXTTG r5:CXSSGSTX r6:DGTTXSGC
#120 Lv09 T05 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=973p(384c)+9o 507ms
  r0:TCXTGSGX r1:SXDCXDTC r2:GSTGXDXD r3:SCGXGXXS r4:TSTXXTTG r5:CXSSGSTX r6:DGTTXSGC
#121 Lv09 T06 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=890p(384c)+9o 408ms
  r0:TCGCSTGX r1:SXXTGTDC r2:GSDTDSGD r3:SCTCTDTS r4:TSTXDDXG r5:CXSSCSTX r6:DGTTXSGC
#122 Lv09 T06 [bounty_draft] reply={"p":2} -> pick 2 | tok=689p(384c)+5o 495ms
#123 Lv10 T01 [combat] reply={"m":2} -> move 2 | tok=953p(384c)+5o 388ms
  r0:SSTCDSDD r1:DDXTXDST r2:CSSXXGDS r3:GSSGDTSG r4:DCCGXCCD r5:SSGSXSTT r6:DXDTDDGX
#124 Lv10 T02 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=960p(384c)+9o 411ms
  r0:SSTCDXSC r1:DDXTXSST r2:CSSXXGDS r3:GSSGDTSG r4:DCCGXCCD r5:SSGSXSTT r6:DXDTDDGX
#125 Lv10 T03 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=932p(384c)+9o 505ms
  r0:SSTCDXGC r1:DDXTXSST r2:CSSXXGXD r3:GSSGDTXG r4:DCCGXCCD r5:SSGSXSTT r6:DXDTDDGX
#126 Lv10 T04 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=827p(384c)+9o 399ms
  r0:DCGSDDGC r1:SSTSGSST r2:DDXGCGXD r3:CSSCDTXG r4:GSSTXCCD r5:DCCXXSTT r6:DXDTDDGX
#127 Lv10 T05 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=970p(384c)+9o 494ms
  r0:DCXDGDGC r1:SSGXGDST r2:DDTSDSXD r3:CSXSGGXG r4:GSSGCTCD r5:DCSCDCTT r6:DTCTXSGX
#128 Lv10 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=870p(384c)+9o 502ms
  r0:DGSXSXXD r1:SCXCCXDC r2:DSGDGSGT r3:CDTXGDSD r4:GSXSDDXG r5:DCSCDSXD r6:DTCTXSGX
#129 Lv10 T07 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=840p(384c)+9o 496ms
  r0:DGSTCTXD r1:SCXSDGGC r2:DSGDCXST r3:CDTXGSGD r4:GSXSGDTG r5:DCSCDSGD r6:DTCTXSSG
#130 Lv10 T08 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=773p(384c)+9o 512ms
  r0:DXTGCTSD r1:SGSTDGGC r2:DCXSCXXT r3:CSGDGSXD r4:GDTXGDGT r5:DCXCDSSD r6:DTCTXSSG
#131 Lv10 T09 [combat] reply={"m":2} -> move 2 | tok=864p(384c)+5o 475ms
  r0:DGSSGTSD r1:SSCDCGGC r2:DXXSDXXT r3:CGTGCSXD r4:GCSTGDGT r5:DSXSGSSD r6:DDGDDSSG
#132 Lv10 T10 [combat] reply={"m":2} -> move 2 | tok=914p(384c)+5o 460ms
  r0:DGSSXXSD r1:SSCDXTSC r2:DXXSDXXT r3:CGTCTSXD r4:GCSTCDGT r5:DSXSDSSD r6:DDGDDSSG
#133 Lv10 T11 [combat] reply={"m":3} -> move 3 | tok=905p(384c)+5o 417ms
  r0:DSSGCTSD r1:TGTCDSSC r2:CXTCXGXT r3:CGCDTSXD r4:GCXSDDGT r5:DSSCCSSD r6:DGXSDSSG
#134 Lv10 T12 [combat] reply={"m":5} -> move 5 | tok=959p(384c)+5o 388ms
  r0:DTSGGXCD r1:TGTGDXSC r2:CXTCCGST r3:CGCCDSXD r4:GCXSTTGT r5:DSSCCSSD r6:DGXSDGSG
#135 Lv10 T13 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=885p(384c)+9o 406ms
  r0:DCGCGXCD r1:DTSGDXSC r2:TGTGCGST r3:CXTCDSXD r4:GGXSTTGT r5:DSSCCSSD r6:DGXSDGSG
#136 Lv10 T14 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=873p(384c)+9o 404ms
  r0:STTSGXCD r1:DSXCDXSC r2:DSGGCGST r3:TCSGDSXD r4:CGTCTTGT r5:DCTSCSSD r6:DTXCDGSG
#137 Lv10 T15 [combat] reply={"m":2} -> move 2 | tok=956p(384c)+5o 492ms
  r0:STDTTSCD r1:DSTSCGCC r2:DSGCDXST r3:TCSSCGSD r4:CGTCDSXT r5:DCTGTTGD r6:DTXGDGSG
#138 Lv10 T16 [combat] reply={"m":4} -> move 4 | tok=972p(384c)+5o 439ms
  r0:SCSXDSCD r1:DSDSCGCC r2:DSGCDXST r3:TCSSCGSD r4:CGTCDSXT r5:DCTGTTGD r6:DTXGDGSG
#139 Lv10 T17 [combat] reply={"m":12} -> move 12 | tok=958p(384c)+5o 454ms
  r0:SCSXDDXX r1:DSDSGGDD r2:DSGCDSCD r3:TCSSCXST r4:CGTCDGSD r5:DCTGTSXT r6:DTXGDTSD
#140 Lv10 T18 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=952p(384c)+9o 402ms
  r0:SCSXDDSX r1:DSDSGGSD r2:DSGCDSTD r3:TCSSCXST r4:CGTCDGXD r5:DCTGTXDT r6:DTXGDTCD
#141 Lv10 T18 [power_draft] reply={"p":0} -> pick 0 | tok=718p(384c)+5o 519ms
#142 Lv11 T01 [combat] reply={"m":13} -> move 13 | tok=1046p(384c)+5o 464ms
  r0:TTDCCTCD r1:SGTTXXTD r2:DSGGTSST r3:CCDGSTCS r4:DGTTXTDD r5:GTSSCSTG r6:XXTDSSGX
#143 Lv11 T02 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=932p(384c)+9o 514ms
  r0:SXCCGDSD r1:SGCDSSCD r2:DGGDCXST r3:CSDCXSCS r4:DCGGSTDD r5:GGDGXTTG r6:XXTDCSGX
#144 Lv11 T03 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=958p(384c)+9o 503ms
  r0:GDGSGDSD r1:TXCCSSCD r2:SGCDCXST r3:DGGDXSCS r4:CSDCSTDD r5:DCDGXTTG r6:XXTDCSGX
#145 Lv11 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=974p(384c)+9o 504ms
  r0:GDDGTDTC r1:TXGSSGSD r2:SGCDXDTD r3:DGGDGSDT r4:CSDCGGCS r5:DCDGSDTG r6:XXTDCTGX
#146 Lv11 T05 [combat] reply={"m":1} -> move 1 | tok=921p(384c)+5o 487ms
  r0:GTDGTDTC r1:TGXSSGSD r2:TSCDXDTD r3:DTGDGSDT r4:CGDCGGCS r5:DCDGSDTG r6:XXTDCTGX
#147 Lv11 T06 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=1011p(384c)+9o 498ms
  r0:CTDCXCDC r1:XGXGGDGD r2:TSCDXDTD r3:TDGDGSDT r4:CGDCGGCS r5:DCDGSDTG r6:XXTDCTGX
#148 Lv11 T07 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=932p(384c)+9o 378ms
  r0:CTDSTCDC r1:XXGDXDGD r2:TSCSXDTD r3:TDGSGSDT r4:CGDCGGCS r5:DCDGSDTG r6:XXTDCTGX
#149 Lv11 T08 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=939p(384c)+9o 441ms
  r0:CTDGCSDC r1:XXGCTTGD r2:TSCSTXTD r3:TDGDXSDT r4:CGDSXXCS r5:DCDCGCTG r6:XXTDCTGX
#150 Lv11 T08 [bounty_draft] reply={"p":2} -> pick 2 | tok=715p(384c)+5o 464ms
#151 Lv12 T01 [combat] reply={"m":4} -> move 4 | tok=922p(384c)+5o 503ms
  r0:GDGDXDDC r1:DDTCSDSD r2:TXTXTCSD r3:TGCSGTXT r4:XGDTGGTG r5:TSSGDCXC r6:XCSXCSGC
#152 Lv12 T02 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=929p(384c)+9o 409ms
  r0:GDGDDXSS r1:DDTCSDDC r2:TXTXXDSD r3:TGCSXCSD r4:XGDTSGXG r5:TSSDTCXC r6:XCSXCSGC
#153 Lv12 T03 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=896p(384c)+9o 504ms
  r0:GSTTXSXS r1:GDGXGSTC r2:DDGCSDGD r3:TGCSXCGD r4:XGDTSGXG r5:TSSDTCXC r6:XCSXCSGC
#154 Lv12 T04 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=876p(384c)+9o 388ms
  r0:GSDCSSXS r1:GDGXTSTC r2:DDGCGDGD r3:TGCXXCGD r4:XGDTGGXG r5:TSSDTCXC r6:XCSXCSGC
#155 Lv12 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=842p(384c)+9o 711ms
  r0:GSDCGTTC r1:GDGXSSXS r2:DDGCTSTC r3:TGCXGDGD r4:XGDTXCXD r5:TSSDTCXC r6:XCSXCSGC
#156 Lv12 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=933p(384c)+9o 462ms
  r0:XSSCCSCC r1:GDDXGTTX r2:DSDCTSTC r3:TSCXGDGD r4:XDDTXCXD r5:TSSDTCXC r6:XCSXCSGC
#157 Lv12 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=841p(384c)+9o 404ms
  r0:XXSDGDGC r1:GTDXCSCX r2:DXDCGSTC r3:TCTXGDGD r4:XDTTXCXD r5:TSSDTCXC r6:XCGXCSGC
#158 Lv12 T07 [bounty_draft] reply={"p":2} -> pick 2 | tok=706p(384c)+5o 442ms
#159 Lv13 T01 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=912p(384c)+9o 468ms
  r0:GXSTGSST r1:SGXTXGCG r2:DXGCSXCC r3:DDCSSTSD r4:GTTSCGDT r5:CSXXCCXX r6:GGCTGCTS
#160 Lv13 T02 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=955p(384c)+9o 478ms
  r0:GGSTDSST r1:STGTSGCG r2:DXGCGXCC r3:DDCSGTSD r4:GTTCXGDT r5:CSXXCCXX r6:GGCTGCTS
#161 Lv13 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=930p(384c)+9o 556ms
  r0:GGTXXSST r1:SXCSTXCG r2:DGCGTSCC r3:DTSGSXSD r4:GDGCCTDT r5:CTGTDGXX r6:GGCXSCTS
#162 Lv13 T04 [combat] reply={"m":5} -> move 5 | tok=957p(384c)+5o 543ms
  r0:GGCTCTST r1:SXXSTTCG r2:DGCGTXCC r3:DTSGSXSD r4:GDGCCTDT r5:CTGTDGXX r6:GGCXSCTS
#163 Lv13 T05 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=905p(384c)+9o 394ms
  r0:TXCDGDST r1:SCSXTTCG r2:DGSDCXCC r3:DTTSTXSD r4:GDDSSTDT r5:CTSTDGXX r6:GGXXSCTS
#164 Lv13 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=796p(384c)+9o 407ms
  r0:TGXSXDST r1:XTGSGTCG r2:DXXDTXCC r3:DCTDCXSD r4:GGSXSTDT r5:CTCTDGXX r6:GGXXSCTS
#165 Lv13 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=834p(384c)+9o 508ms
  r0:XXGSXDST r1:CGXSGTCG r2:STGDTXCC r3:TCTDCXSD r4:GGSXSTDT r5:CTCTDGXX r6:GGXXSCTS
#166 Lv13 T08 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=889p(384c)+9o 501ms
  r0:GXDDXDST r1:CSDSGTCG r2:CGGDTXCC r3:SCGDCXSD r4:GGSXSTDT r5:CTCTDGXX r6:GGXXSCTS
#167 Lv13 T09 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=885p(384c)+9o 488ms
  r0:GXDTXDST r1:CSSGGTCG r2:CGGSTXCC r3:SCGDCXSD r4:GGSXSTDT r5:CTCTDGXX r6:GGXXSCTS
#168 Lv13 T10 [combat] reply={"m":0} -> move 0 | tok=876p(384c)+5o 598ms
  r0:GDGGXDST r1:CSSXGTCG r2:CGXTTXCC r3:SCGDCXSD r4:GGSXSTDT r5:CTCTDGXX r6:GGXXSCTS
#169 Lv13 T11 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=846p(384c)+9o 845ms
  r0:DDCTXDST r1:CSGSGTCG r2:CGDTTXCC r3:SCGDCXSD r4:GGSXSTDT r5:CTCTDGXX r6:GGXXSCTS
#170 Lv13 T12 [combat] reply={"m":0} -> move 0 | tok=878p(384c)+5o 423ms
  r0:DDCSSXST r1:CSGTDCCG r2:CGDSGSCC r3:SCGDCTSD r4:GGSXSTDT r5:CTCTDGXX r6:GGXXSCTS
#171 Lv13 T13 [combat] reply={"t":2,"m":4} -> tmove 2 4 | tok=920p(384c)+9o 422ms
  r0:DCSTGCXT r1:CSGTDCCG r2:CGDSGSCC r3:SCGDCTSD r4:GGSXSTDT r5:CTCTDGXX r6:GGXXSCTS
#172 Lv13 T14 [combat] reply={"m":5} -> move 5 | tok=907p(384c)+5o 477ms
  r0:GDGSGCXT r1:DCSXGCCG r2:CSTTDSCC r3:CDGDCTSD r4:SCXXSTDT r5:CTCTDGXX r6:GGXXSCTS
#173 Lv13 T14 [bounty_draft] reply={"p":1} -> pick 1 | tok=704p(384c)+5o 484ms
#174 Lv14 T01 [combat] reply={"t":2,"m":16} -> tmove 2 16 | tok=1160p(384c)+9o 422ms
  r0:CGCXXGGT r1:TDGSCSCG r2:DGSTXCCD r3:DDSSCGXS r4:TSGXSCSD r5:DGXXDXDG r6:GGXCGCCD
#175 Lv14 T02 [combat] reply={"t":2,"m":4} -> tmove 2 4 | tok=943p(384c)+9o 490ms
  r0:CSGTSGXX r1:TGCDDTDT r2:DCCSXCDT r3:GXGSXTCD r4:TCSTCGXS r5:DGGXSCSG r6:GGXCGCCD
#176 Lv14 T03 [combat] reply={"m":0} -> move 0 | tok=857p(384c)+5o 465ms
  r0:CTSTSGDX r1:CSGDDTGT r2:TGCSXCST r3:DCCSXTXC r4:GXGTCGXS r5:TCSXSCSG r6:DGXCGCCD
#177 Lv14 T04 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=910p(384c)+9o 408ms
  r0:CTSTDSTX r1:CSGDSGDT r2:TGCSDSGT r3:DCCSXGSC r4:GXGTGTXS r5:TCSXSCSG r6:DGXCGTCD
#178 Lv14 T05 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=953p(384c)+9o 406ms
  r0:CTSTTGSS r1:CSSXSSTS r2:TGCDCCDG r3:DCCTXSSC r4:GXGTGTXS r5:TCSXSCSG r6:DGXCGTCD
#179 Lv14 T06 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=861p(384c)+9o 488ms
  r0:CTSTCSTX r1:CSSXTGTS r2:TGCDCCDG r3:DCCTXSSC r4:GXGTGTXS r5:TCSXSCSG r6:DGXCGTCD
```

</details>
