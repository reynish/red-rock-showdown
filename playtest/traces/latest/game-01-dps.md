# Game 01 · GUNSLINGER (DPS) — DEFEAT @ LV 8

- **Agent:** `GUNSLINGER` (DPS persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 8** (`defeat`, Level `8/15`, Stage `2`)
- **Final Hero:** LV `8` | HP `0/180` | SHD `0` | ATK `38` | Mult `1.3x`
- **Final Powers (2/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] GATLING VOLLEY` (T3 tonic, 15g)
- **Bounties Picked (6):** `iron_sights`, `bandolier_charge`, `iron_sights`, `iron_sights`, `bandolier_charge`, `iron_sights`
- **Combat Telemetry:** `91` swaps | `23` extra turns | `1441` dmg dealt | `412` dmg taken
- **LLM Usage & Timing:** `98` decisions (`0` fallbacks) | Prompt `85,689` tok (Cached `37,632` tok, `43.9%`) | Completion `690` tok | Total `86,379` tok | `51.15s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 5` — (1,5-2,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 68/68hp | `move 4` — (0,6-1,6) 4X ~26dmg +TURN | Dealt 26 dmg; +1 EXTRA TURN |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 42/68hp | `move 9` — (2,0-2,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; Took 10 dmg |
| 4 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 12/68hp | `move 9` — (2,0-2,1) 3S | (2,0-2,1) 3S |
| 5 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 12/68hp | `move 7` — (3,7-4,7) 3S | (3,7-4,7) 3S |
| 6 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 12/68hp | `move 0` — (0,4-0,5) 3S | (0,4-0,5) 3S |
| 7 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 12/68hp | `tmove 0 3` — (3,4-4,4) 3X ~18dmg | Dealt 12 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 8 | 1 | `bounty_draft` | 170/180hp 18atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 2 (HP 170->180) |
| 9 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 3` — (1,4-2,4) 4C +TURN | +1 EXTRA TURN |
| 10 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 0` — (1,0-2,0) 3X ~22dmg | Dealt 22 dmg; Took 11 dmg |
| 11 | 2 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 65/87hp | `move 7` — (4,5-5,5) 3S | Took 11 dmg |
| 12 | 2 | `combat` | 158/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 65/87hp | `move 15` — (5,4-6,4) 3D | Took 11 dmg |
| 13 | 2 | `combat` | 147/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 65/87hp | `move 1` — (0,1-1,1) 3X ~22dmg | Dealt 22 dmg |
| 14 | 2 | `combat` | 147/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 43/87hp | `move 0` — (0,0-0,1) 3S | (0,0-0,1) 3S |
| 15 | 2 | `combat` | 147/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 43/87hp | `tmove 0 1` — (2,1-2,2) 3X ~22dmg+3D | Dealt 43 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 16 | 2 | `bounty_draft` | 147/180hp 22atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 3 (HP 147->180) |
| 17 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 6` — (2,4-2,5) 3X ~24dmg | Dealt 24 dmg |
| 18 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `move 2` — (0,6-1,6) 3D | (0,6-1,6) 3D |
| 19 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `move 2` — (1,4-1,5) 3S | (1,4-1,5) 3S |
| 20 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `move 5` — (5,0-5,1) 4C +TURN | +1 EXTRA TURN |
| 21 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 1` — (2,1-3,1) 3S | Took 11 dmg |
| 22 | 3 | `combat` | 169/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `move 6` — (5,2-5,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 23 | 3 | `combat` | 169/180hp 24atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,4-1,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; Took 11 dmg |
| 24 | 3 | `combat` | 158/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 7/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,0-1,0) 3C | (0,0-1,0) 3C |
| 25 | 3 | `combat` | 158/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 7/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,3-1,3) 3C | (0,3-1,3) 3C |
| 26 | 3 | `combat` | 158/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 7/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 1` — (2,2-3,2) 3X ~24dmg | Dealt 7 dmg; KO'd DUST DRIFTER |
| 27 | 3 | `combat` | 158/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 77/77hp | `move 0` — (1,2-1,3) 3X ~24dmg | Dealt 24 dmg |
| 28 | 3 | `combat` | 158/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 53/77hp | `tmove 1 0` — (2,3-3,3) 3T | Took 11 dmg |
| 29 | 3 | `combat` | 147/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 53/77hp | `tmove 1 4` — (5,1-5,2) 3S | Took 11 dmg |
| 30 | 3 | `combat` | 136/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 53/77hp | `tmove 1 0` — (1,3-1,4) 3C | Took 11 dmg |
| 31 | 3 | `combat` | 125/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 53/77hp | `tmove 1 0` — (1,2-1,3) 3S | Took 11 dmg |
| 32 | 3 | `combat` | 114/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 53/77hp | `tmove 1 6` — (3,3-4,3) 3G +3gold | +1 EXTRA TURN |
| 33 | 3 | `combat` | 114/180hp 24atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 53/77hp | `move 4` — (2,1-2,2) 4D +TURN | +1 EXTRA TURN |
| 34 | 3 | `combat` | 114/180hp 24atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 53/77hp | `move 4` — (1,6-2,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg |
| 35 | 3 | `combat` | 114/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 7/77hp | `tmove 1 0` — (3,2-3,3) 3S | (3,2-3,3) 3S |
| 36 | 3 | `combat` | 114/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 7/77hp | `tmove 1 0` — (0,4-1,4) 3D | (0,4-1,4) 3D |
| 37 | 3 | `combat` | 114/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 7/77hp | `tmove 1 3` — (2,4-2,5) 3S | Took 11 dmg |
| 38 | 3 | `combat` | 103/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 7/77hp | `move 8` — (5,1-6,1) 3G +3gold | Took 11 dmg |
| 39 | 3 | `combat` | 92/180hp 24atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 7/77hp | `move 0` — (0,1-1,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 7 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 40 | 3 | `bounty_draft` | 92/180hp 24atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 4 (HP 92->128) |
| 41 | 4 | `combat` | 128/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `move 4` — (2,5-2,6) 4T +TURN | Dealt 34 dmg; +1 EXTRA TURN |
| 42 | 4 | `combat` | 128/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 64/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,4-0,5) 3T | Dealt 34 dmg; Took 12 dmg |
| 43 | 4 | `combat` | 116/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 30/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,6-0,7) 3D | (0,6-0,7) 3D |
| 44 | 4 | `combat` | 116/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 30/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (1,4-2,4) 3C | Took 12 dmg |
| 45 | 4 | `combat` | 104/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 30/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 4` — (3,4-4,4) 3S | Took 12 dmg |
| 46 | 4 | `combat` | 92/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 30/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,2-1,2) 3T | (0,2-1,2) 3T |
| 47 | 4 | `combat` | 92/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 30/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (3,5-4,5) 3T | (3,5-4,5) 3T |
| 48 | 4 | `combat` | 92/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 30/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,4-1,4) 4D +TURN | +1 EXTRA TURN |
| 49 | 4 | `combat` | 92/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 30/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 11` — (4,3-5,3) 3X ~28dmg+3G +3gold | Cast SNAP SHOT; Dealt 30 dmg; KO'd CATTLE RUSTLER; +1 EXTRA TURN |
| 50 | 4 | `combat` | 92/180hp 28atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 81/81hp | `move 4` — (3,1-3,2) 3X ~28dmg | Dealt 28 dmg |
| 51 | 4 | `combat` | 92/180hp 28atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 53/81hp | `tmove 1 2` — (2,3-2,4) 3X ~28dmg | Dealt 28 dmg |
| 52 | 4 | `combat` | 92/180hp 28atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 25/81hp | `move 1` — (2,0-2,1) 4G +TURN +4gold | +1 EXTRA TURN |
| 53 | 4 | `combat` | 92/180hp 28atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 25/81hp | `tmove 1 9` — (5,4-5,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 25 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 54 | 4 | `bounty_draft` | 92/180hp 28atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 5 (HP 92->128) |
| 55 | 5 | `combat` | 128/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 0` — [target 1] (0,0-1,0) 3X ~32dmg | Targeted [1] CATTLE RUSTLER; Dealt 32 dmg; Took 31 dmg |
| 56 | 5 | `combat` | 97/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 71/103hp | `tmove 1 1` — (1,0-2,0) 3X ~32dmg | Dealt 32 dmg |
| 57 | 5 | `combat` | 97/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 39/103hp | `tmove 1 0` — (1,0-2,0) 3G +3gold | (1,0-2,0) 3G +3gold |
| 58 | 5 | `combat` | 97/180hp 32atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 39/103hp | `tmove 1 0` — (0,1-0,2) 3X ~32dmg | Dealt 32 dmg |
| 59 | 5 | `combat` | 97/180hp 32atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 7/103hp | `tmove 1 6` — (2,2-2,3) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 7 dmg; KO'd CATTLE RUSTLER; +1 EXTRA TURN |
| 60 | 5 | `combat` | 97/180hp 32atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 7` — (3,3-4,3) 5S +TURN | +1 EXTRA TURN |
| 61 | 5 | `combat` | 97/180hp 32atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 141/141hp | `move 10` — (5,0-5,1) 3X ~32dmg+3D | Dealt 32 dmg |
| 62 | 5 | `combat` | 97/180hp 32atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 109/141hp | `move 0` — (0,5-1,5) 5C +TURN | Dealt 38 dmg; +1 EXTRA TURN |
| 63 | 5 | `combat` | 97/180hp 32atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 71/141hp | `move 0` — (0,5-1,5) 3D | +1 EXTRA TURN |
| 64 | 5 | `combat` | 97/180hp 32atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 71/141hp | `move 0` — (0,2-0,3) 3S | Took 15 dmg |
| 65 | 5 | `combat` | 82/180hp 32atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 71/141hp | `tmove 0 0` — (4,1-5,1) 3S | Took 15 dmg |
| 66 | 5 | `combat` | 67/180hp 32atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 71/141hp | `tmove 0 3` — (2,3-2,4) 3S+3T | (2,3-2,4) 3S+3T |
| 67 | 5 | `combat` | 67/180hp 32atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 71/141hp | `move 0` — (0,1-1,1) 3X ~32dmg | Dealt 32 dmg |
| 68 | 5 | `combat` | 67/180hp 32atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 39/141hp | `move 5` — (3,4-4,4) 3X ~32dmg | Dealt 32 dmg |
| 69 | 5 | `combat` | 67/180hp 32atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 7/141hp | `tmove 0 0` — (0,3-1,3) 3X ~32dmg | Dealt 7 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 70 | 5 | `power_draft` | 67/180hp 32atk · [0]SNAP SHOT(T1 4/6) | (wave cleared) | `pick 0` — Drafted GATLING VOLLEY (T3 tonic) | Drafted GATLING VOLLEY (T3 tonic); Started Lv 6 (HP 67->103) |
| 71 | 6 | `combat` | 103/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 9` — (3,2-4,2) 3X ~32dmg+3T +3tonic | Dealt 70 dmg; +1 EXTRA TURN |
| 72 | 6 | `combat` | 103/180hp 32atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 6/15) | [0]*DUST OUTLAW 43/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (0,1-0,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 43 dmg; KO'd DUST OUTLAW; Took 12 dmg |
| 73 | 6 | `combat` | 91/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 6/15) | [1]*DUST DRIFTER 90/90hp | `move 7` — (3,6-3,7) 3S | (3,6-3,7) 3S |
| 74 | 6 | `combat` | 91/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 6/15) | [1]*DUST DRIFTER 90/90hp | `move 6` — (3,3-3,4) 3T +3tonic | (3,3-3,4) 3T +3tonic |
| 75 | 6 | `combat` | 91/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 9/15) | [1]*DUST DRIFTER 90/90hp | `move 9` — (3,5-3,6) 4G +TURN +4gold | +1 EXTRA TURN |
| 76 | 6 | `combat` | 91/180hp 32atk · [0]SNAP SHOT(T1 4/6), [1]GATLING VOLLEY(T3 9/15) | [1]*DUST DRIFTER 90/90hp | `move 9` — (3,6-3,7) 5T +TURN +5tonic | +1 EXTRA TURN |
| 77 | 6 | `combat` | 91/180hp 32atk · [0]SNAP SHOT(T1 4/6), [1]GATLING VOLLEY(T3 14/15) | [1]*DUST DRIFTER 90/90hp | `move 3` — (2,3-2,4) 3D+4C +TURN | Cast SNAP SHOT; Dealt 61 dmg; +1 EXTRA TURN |
| 78 | 6 | `combat` | 91/180hp 32atk · [0]SNAP SHOT(T1 1/6), [1]GATLING VOLLEY(T3 14/15) | [1]*DUST DRIFTER 29/90hp | `move 1` — (1,2-2,2) 3X ~32dmg | Dealt 29 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 79 | 6 | `bounty_draft` | 91/180hp 32atk · [0]SNAP SHOT(T1 1/6), [1]GATLING VOLLEY(T3 14/15) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 7 (HP 91->136) |
| 80 | 7 | `combat` | 136/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 12` — (4,2-5,2) 4T +TURN +4tonic | +1 EXTRA TURN |
| 81 | 7 | `combat` | 136/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 7/15) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 4` — (3,7-4,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 73 dmg; Took 15 dmg |
| 82 | 7 | `combat` | 121/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 7/15) | [0]*RATTLER BANDIT 55/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 4` — (5,1-5,2) 3X ~34dmg | Dealt 34 dmg |
| 83 | 7 | `combat` | 121/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 7/15) | [0]*RATTLER BANDIT 21/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 5` — (3,1-4,1) 3X ~34dmg | Dealt 21 dmg; KO'd RATTLER BANDIT; Took 15 dmg |
| 84 | 7 | `combat` | 106/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 7/15) | [1]*DUST OUTLAW 118/118hp (3/9) | `move 2` — (2,2-2,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 73 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 85 | 7 | `combat` | 86/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 7/15) | [1]*DUST OUTLAW 45/118hp (0/9) | `move 1` — (0,2-1,2) 3T +3tonic | Dealt 45 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 86 | 7 | `bounty_draft` | 86/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 10/15) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 8 (HP 86->122) |
| 87 | 8 | `combat` | 122/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 7` — (3,5-4,5) 3X ~38dmg | Dealt 38 dmg; Took 20 dmg |
| 88 | 8 | `combat` | 102/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15) | [0]*DYNAMITE KID 102/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 16` — (5,2-5,3) 3X ~38dmg | Dealt 38 dmg |
| 89 | 8 | `combat` | 102/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15) | [0]*DYNAMITE KID 64/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 1` — (2,2-3,2) 3S | Enemy cast DYNAMITE KID: TNT TOSS, DUST OUTLAW: SIX-SHOOTER; Took 45 dmg |
| 90 | 8 | `combat` | 57/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15) | [0]*DYNAMITE KID 64/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (0,2-1,2) 3X ~38dmg | Dealt 38 dmg |
| 91 | 8 | `combat` | 57/180hp 38atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 0/15) | [0]*DYNAMITE KID 26/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 3` — (2,2-2,3) 4T +TURN +4tonic | +1 EXTRA TURN |
| 92 | 8 | `combat` | 57/180hp 38atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 4/15) | [0]*DYNAMITE KID 26/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 7` — (3,2-3,3) 5C +TURN | +1 EXTRA TURN |
| 93 | 8 | `combat` | 57/180hp 38atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 9/15) | [0]*DYNAMITE KID 26/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 2` — (2,3-2,4) 3X ~38dmg | Dealt 26 dmg; KO'd DYNAMITE KID; Took 16 dmg |
| 94 | 8 | `combat` | 41/180hp 38atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 9/15) | [1]*DUST OUTLAW 124/124hp (3/9) | `move 8` — (3,1-3,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 82 dmg |
| 95 | 8 | `combat` | 41/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 9/15) | [1]*DUST OUTLAW 42/124hp (6/9) | `tmove 1 4` — (2,6-3,6) 4C +TURN | +1 EXTRA TURN |
| 96 | 8 | `combat` | 41/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 9/15) | [1]*DUST OUTLAW 42/124hp (6/9) | `tmove 1 0` — (0,7-1,7) 3C | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 97 | 8 | `combat` | 21/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 9/15) | [1]*DUST OUTLAW 42/124hp (0/9) | `tmove 1 4` — (2,3-2,4) 3X ~38dmg | Dealt 38 dmg |
| 98 | 8 | `combat` | 21/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 9/15) | [1]*DUST OUTLAW 4/124hp (3/9) | `move 4` — (3,1-3,2) 3T +3tonic | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 21 dmg; Defeated on Lv 8 |

<details>
<summary>Board States & Raw JSON Replies by Turn (98 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":5} -> move 5 | tok=918p(0c)+5o 461ms
  r0:TDDTCSXX r1:GGCGGSGX r2:XGTCCGCD r3:GXSGSTGS r4:DTCGDXCX r5:CXSXGTCS r6:XCTCSDTS
#002 Lv01 T02 [combat] reply={"m":4} -> move 4 | tok=981p(384c)+5o 469ms
  r0:TDDCXXDX r1:GGCTCSXX r2:XGTCCSCD r3:GXSGSTGS r4:DTCGDXCX r5:CXSXGTCS r6:XCTCSDTS
#003 Lv01 T03 [combat] reply={"m":9} -> move 9 | tok=969p(384c)+5o 526ms
  r0:TDDCSCTD r1:GGCTCSDX r2:XGTCCSCD r3:GXSGSTGS r4:DTCGDXCX r5:CXSXGTCS r6:XCTCSDTS
#004 Lv01 T04 [combat] reply={"m":9} -> move 9 | tok=937p(384c)+5o 487ms
  r0:CSDCSCTD r1:XSCTCSDX r2:SGTCCSCD r3:TDSGSTGS r4:DGCGDXCX r5:CTSXGTCS r6:XCTCSDTS
#005 Lv01 T05 [combat] reply={"m":7} -> move 7 | tok=863p(384c)+5o 574ms
  r0:CGDCCSTD r1:XGCTXGDX r2:GDTCTDCD r3:TDSGSTGS r4:DGCGDXCX r5:CTSXGTCS r6:XCTCSDTS
#006 Lv01 T06 [combat] reply={"m":0} -> move 0 | tok=831p(384c)+5o 466ms
  r0:CGSSGSTX r1:XGDCCGDS r2:GDCCXDCS r3:TDSGSTGD r4:DGCGDXCX r5:CTSXGTCD r6:XCTCSDTX
#007 Lv01 T07 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=840p(384c)+9o 542ms
  r0:CTCCXGTX r1:XGDCTGDS r2:GXSDCDCS r3:TDCGXTGD r4:DGCXDXCX r5:CTSSXTCD r6:XCTDSDTX
#008 Lv01 T07 [bounty_draft] reply={"p":1} -> pick 1 | tok=688p(384c)+5o 479ms
#009 Lv02 T01 [combat] reply={"m":3} -> move 3 | tok=904p(512c)+5o 490ms
  r0:CXSSTXGS r1:TXXCDCCD r2:XDDGCCSD r3:TDCTGSTG r4:CGCDSXXC r5:SCTSXDCS r6:TCXXDTTD
#010 Lv02 T02 [combat] reply={"m":0} -> move 0 | tok=859p(384c)+5o 516ms
  r0:CXSTDXSS r1:TXXSTXGD r2:XDDGDCSD r3:TDCTGSTG r4:CGCDSXXC r5:SCTSXDCS r6:TCXXDTTD
#011 Lv02 T03 [combat] reply={"m":7} -> move 7 | tok=842p(384c)+5o 569ms
  r0:TSTTGTGS r1:CXSSDXSD r2:TDDGTXGD r3:TDCTDCSG r4:CGCDGSTC r5:SCTSSDCS r6:TCXXDTTD
#012 Lv02 T04 [combat] reply={"m":15} -> move 15 | tok=946p(384c)+5o 512ms
  r0:TSTSTCGS r1:CXSTGDSD r2:TDDSDCGD r3:TDCGTTSG r4:CGCTDCTC r5:SCTDGDCS r6:TCXXDTTD
#013 Lv02 T05 [combat] reply={"m":1} -> move 1 | tok=923p(384c)+5o 477ms
  r0:TSXXCSDG r1:CXCSXCXS r2:TDTGTSTG r3:TDDSGCGD r4:CGCTCGSC r5:SCCGDGCS r6:TCXXGTTD
#014 Lv02 T06 [combat] reply={"m":0} -> move 0 | tok=870p(384c)+5o 525ms
  r0:SXXDCSDG r1:TSTSXCXS r2:CSDGTSTG r3:TDTSGCGD r4:TDDTCGSC r5:SGCGDGCS r6:TCXXGTTD
#015 Lv02 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=866p(384c)+9o 506ms
  r0:DTXDCSDG r1:XSXSXCXS r2:CXDGTSTG r3:TDTSGCGD r4:TDDTCGSC r5:SGCGDGCS r6:TCXXGTTD
#016 Lv02 T07 [bounty_draft] reply={"p":0} -> pick 0 | tok=690p(384c)+5o 555ms
#017 Lv03 T01 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=949p(512c)+9o 492ms
  r0:DXTTSSDC r1:GCXSDGXG r2:GCSSXGDC r3:TSSTTXDT r4:CTGCCXTX r5:XTTGXCDG r6:CSGSTGDG
#018 Lv03 T02 [combat] reply={"m":2} -> move 2 | tok=919p(384c)+5o 515ms
  r0:DGCGGSDC r1:GXTDSCXG r2:GCXTDGDC r3:TCSSGCDT r4:CTGCCGTX r5:XTTGXCDG r6:CSGSTGDG
#019 Lv03 T03 [combat] reply={"m":2} -> move 2 | tok=868p(384c)+5o 494ms
  r0:DGCGGSDC r1:GXTDSCTG r2:GCXTDSGC r3:TCSSGCXT r4:CTGCCGTX r5:XTTGXCDG r6:CSGSTGDG
#020 Lv03 T04 [combat] reply={"m":5} -> move 5 | tok=853p(384c)+5o 484ms
  r0:DSCGGCDC r1:GDTDCXTG r2:GSXTDSGC r3:CGSSGCXT r4:CXGCCGTX r5:XCTGXCDG r6:CSGSTGDG
#021 Lv03 T05 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=822p(384c)+9o 518ms
  r0:GSCGGCDC r1:SDTDCXTG r2:CSXTDSGC r3:CGSSGCXT r4:DXGCCGTX r5:GXTGXCDG r6:GSGSTGDG
#022 Lv03 T06 [combat] reply={"m":6} -> move 6 | tok=858p(512c)+5o 472ms
  r0:GDSXGCDC r1:SSCGCXTG r2:CTTDDSGC r3:CGGTGCXT r4:DSGCCGTX r5:GDTGXCDG r6:GSGSTGDG
#023 Lv03 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=854p(384c)+9o 510ms
  r0:GDXXGCDC r1:SSGGCXTG r2:CTXDDSGC r3:CGCTGCXT r4:DSSCCGTX r5:GDCTXCDG r6:GSTSTGDG
#024 Lv03 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=877p(384c)+9o 479ms
  r0:CXDXGCDC r1:GDTCGCTG r2:CTXDDSGC r3:CGCTGCXT r4:DSSCCGTX r5:GDCTXCDG r6:GSTSTGDG
#025 Lv03 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=838p(384c)+9o 506ms
  r0:STSCTDDC r1:GXGSCCTG r2:CTDXGCGC r3:GGXCGSXT r4:DSCDDCTX r5:GDSTGGDG r6:GSCSXGDG
#026 Lv03 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=825p(384c)+9o 535ms
  r0:STSXCGDC r1:GXGSDDTG r2:CTDXXCGC r3:GGXCDSXT r4:DSCDTCTX r5:GDSTDGDG r6:GSCSXGDG
#027 Lv03 T11 [combat] reply={"m":0} -> move 0 | tok=806p(384c)+5o 538ms
  r0:XTSDGGDC r1:XXSXGDTG r2:DTGSXCGC r3:SGDCSSXT r4:GSCTSCTX r5:CDSTCGDG r6:DSCSXGDG
#028 Lv03 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=787p(384c)+9o 530ms
  r0:SDTGCDDC r1:XTSXGDTG r2:DCGTXCGC r3:SGDDCSXT r4:GSCTSCTX r5:CDSTCGDG r6:DSCSXGDG
#029 Lv03 T13 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=808p(384c)+9o 495ms
  r0:SDTTXGCC r1:XTSXCDTG r2:DCGDCCGC r3:SGDGXSXT r4:GSCGTSTX r5:CDSDXGDG r6:DSCSCGDG
#030 Lv03 T14 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=787p(384c)+9o 486ms
  r0:TDXSXGCC r1:SCCTCDTG r2:TTSXCCGC r3:SDGGXSXT r4:GTCGTSTX r5:CCDDXGDG r6:DGCSCGDG
#031 Lv03 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=817p(384c)+9o 505ms
  r0:TDSSDGCC r1:SDXSTDTG r2:TTSXCCGC r3:SDGGXSXT r4:GTCGTSTX r5:CCDDXGDG r6:DGCSCGDG
#032 Lv03 T16 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=865p(384c)+9o 498ms
  r0:TDTDDGCC r1:SDCGTDTG r2:TTCDCCGC r3:SDGSGSXT r4:GTCGTSTX r5:CCDDXGDG r6:DGCSCGDG
#033 Lv03 T17 [combat] reply={"m":4} -> move 4 | tok=859p(384c)+5o 492ms
  r0:TDCSCCSC r1:SDSSDGTG r2:TTDGTCGC r3:SDGDCSXT r4:GTTSTSTX r5:CCDDXGDG r6:DGCSCGDG
#034 Lv03 T18 [combat] reply={"m":4} -> move 4 | tok=898p(384c)+5o 469ms
  r0:TXCSCCSC r1:STSSDGTG r2:TDTGTCGC r3:STGDCSXT r4:GTTSTSTX r5:CCDDXGDG r6:DGCSCGDG
#035 Lv03 T19 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=756p(384c)+9o 749ms
  r0:TDGTCDXT r1:TXTSDXSC r2:SCCSTGTC r3:SDSGCSXT r4:GXGDTSTX r5:CCTSXGDG r6:DGCSCGDG
#036 Lv03 T20 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=811p(384c)+9o 471ms
  r0:GXXDCDXT r1:TDGCDXSC r2:TXTXTGTC r3:SCCTCSXT r4:SDGDTSTX r5:GXGSXGDG r6:DGTSCGDG
#037 Lv03 T21 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=833p(384c)+9o 500ms
  r0:GDGSGCXT r1:TXXGCXSC r2:TDGCSGTC r3:SXTXDSXT r4:SDGDCSTX r5:GXGSXGDG r6:DGTSCGDG
#038 Lv03 T22 [combat] reply={"m":8} -> move 8 | tok=886p(384c)+5o 485ms
  r0:GDGSGXSG r1:TXXGCCXT r2:TDGCGCSC r3:SXTXDDTC r4:SDGDCCTT r5:GXGSXGDG r6:DGTSCGDG
#039 Lv03 T23 [combat] reply={"m":0} -> move 0 | tok=858p(384c)+5o 919ms
  r0:SSGGTCSG r1:GGXSTTXT r2:TCTDCXSC r3:TDGCGCTC r4:SXTXCCTT r5:SDGSXGDG r6:DXTCCGDG
#040 Lv03 T23 [bounty_draft] reply={"p":0} -> pick 0 | tok=683p(384c)+5o 452ms
#041 Lv04 T01 [combat] reply={"m":4} -> move 4 | tok=903p(384c)+5o 426ms
  r0:DCSXTTDX r1:TTSGTTXX r2:CXCCXSTG r3:DTDCCTGX r4:CDDSSXGC r5:GSCTXCTG r6:CXXSTDSX
#042 Lv04 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=888p(384c)+9o 497ms
  r0:DCSXTXDD r1:TTSGTTDX r2:CXCCXTSG r3:DTDCCGGX r4:CDDSSXGC r5:GSCTXCTG r6:CXXSTDSX
#043 Lv04 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=815p(384c)+9o 718ms
  r0:DCXGSTGD r1:TTSXCCDX r2:CXSGXCDG r3:DTDCSTSX r4:CDDSCSGC r5:GSCTTCTG r6:CXXSTDSX
#044 Lv04 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=815p(384c)+9o 464ms
  r0:DCXGSTSG r1:TTSXCCTX r2:CXSGXCCG r3:DTDCSTDX r4:CDDSCSGC r5:GSCTTCTG r6:CXXSTDSX
#045 Lv04 T05 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=817p(384c)+9o 504ms
  r0:DCXGTCGS r1:TTSXSTSG r2:CXSGXCTG r3:DTDCSTDX r4:CDDSCSGC r5:GSCTTCTG r6:CXXSTDSX
#046 Lv04 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=851p(384c)+9o 508ms
  r0:DCTDGSCS r1:TTDGTCGG r2:CXCCGXSG r3:DTDGTCTX r4:CDDXSTDC r5:GSCGXCGG r6:CXXSTDSX
#047 Lv04 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=757p(384c)+9o 482ms
  r0:GGTSGSCS r1:CSDDTCGG r2:GXTGGXSG r3:STSGTCTX r4:TCCXSTDC r5:GSCGXCGG r6:CXXSTDSX
#048 Lv04 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=863p(384c)+9o 492ms
  r0:GGTSDGDS r1:CSDDGDCG r2:GXTGTSGG r3:STSGGXSX r4:TCCXSSDC r5:GSCGXXGG r6:CXXSTDSX
#049 Lv04 T09 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=936p(384c)+9o 554ms
  r0:GGCCSSDS r1:CSTSGGCG r2:GXTGTSGG r3:STSGGXSX r4:TCCXSSDC r5:GSCGXXGG r6:CXXSTDSX
#050 Lv04 T10 [combat] reply={"m":4} -> move 4 | tok=846p(384c)+5o 455ms
  r0:GTDXGCTS r1:CGCGTGTS r2:GSTDXTDG r3:SXTXXGCX r4:TTSDTSDC r5:GSCCGXGG r6:CXXSTDSX
#051 Lv04 T11 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=827p(384c)+9o 478ms
  r0:GTSSGXTS r1:CGDGXCTS r2:GSCXTTDG r3:STTDXGCX r4:TTSDTSDC r5:GSCCGXGG r6:CXXSTDSX
#052 Lv04 T12 [combat] reply={"m":1} -> move 1 | tok=903p(384c)+5o 524ms
  r0:GTCGDXTS r1:GTTGXCTS r2:CGDTDTDG r3:GSCDGGCX r4:STSDTSDC r5:GSCCGXGG r6:CXXSTDSX
#053 Lv04 T13 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=869p(384c)+9o 492ms
  r0:XTCGDXTS r1:STTGXCTS r2:TCDTDTDG r3:CSCDGGCX r4:GTSDTSDC r5:GSCCGXGG r6:CXXSTDSX
#054 Lv04 T13 [bounty_draft] reply={"p":0} -> pick 0 | tok=682p(384c)+5o 482ms
#055 Lv05 T01 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=950p(384c)+9o 497ms
  r0:SXXSCGGD r1:XXGDDSDG r2:STTDXCSX r3:DGDTCTDG r4:SXGDDXXT r5:XGGCTCCT r6:TGTSSTDD
#056 Lv05 T02 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=846p(384c)+9o 530ms
  r0:DCXSTGGD r1:XGGDCSDG r2:TDSGDCSX r3:XSGGCTDG r4:XXTSDXXT r5:TDTCTCCT r6:DDGSSTDD
#057 Lv05 T03 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=827p(384c)+9o 483ms
  r0:DCXSTGCC r1:SGGDCSDD r2:GDSGDCSX r3:DSGGCTDG r4:TXTSDXXT r5:TDTCTCCT r6:DDGSSTDD
#058 Lv05 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=822p(384c)+9o 487ms
  r0:CXTSTGCC r1:DSXDCSDD r2:CXXGDCSX r3:TSGGCTDG r4:DXTSDXXT r5:XDTCTCCT r6:DDGSSTDD
#059 Lv05 T05 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=912p(384c)+9o 501ms
  r0:CTGCCGCC r1:DSGSTSDD r2:CXSGCCSX r3:TSGGCTDG r4:DXTSDXXT r5:XDTCTCCT r6:DDGSSTDD
#060 Lv05 T06 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=887p(384c)+9o 550ms
  r0:CTXCCGCC r1:DSCSTSDD r2:CXTSCCSX r3:TSSGCTDG r4:DXTSDXXT r5:XDTCTCCT r6:DDGSSTDD
#061 Lv05 T07 [combat] reply={"m":10} -> move 10 | tok=934p(384c)+5o 436ms
  r0:CSTCCGCC r1:DTTCTSDD r2:CSGXCCSX r3:TXDCCTDG r4:DXXGDXXT r5:XDCCTCCT r6:DDGSSTDD
#062 Lv05 T08 [combat] reply={"m":0} -> move 0 | tok=851p(384c)+5o 486ms
  r0:XXTSDCDX r1:DXTCCGCC r2:SSGSTSSX r3:CSDXCTDG r4:DTXGDXXT r5:CSCCTCCT r6:TDGSSTDD
#063 Lv05 T09 [combat] reply={"m":0} -> move 0 | tok=866p(384c)+5o 516ms
  r0:XXTTXDGD r1:DXTSDGDC r2:SSGSTSSD r3:CSDXCTDG r4:DTXGDXXT r5:CSCCTCCT r6:TDGSSTDD
#064 Lv05 T10 [combat] reply={"m":0} -> move 0 | tok=822p(384c)+5o 488ms
  r0:XXSGTSXD r1:DXTSXGGC r2:SSGSTSSD r3:CSDXCTDG r4:DTXGDXXT r5:CSCCTCCT r6:TDGSSTDD
#065 Lv05 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=774p(384c)+9o 508ms
  r0:DGSGTSXD r1:DXTSXGGC r2:SSGCTSSD r3:CSDXCTDG r4:DTXGDXXT r5:CSCCTCCT r6:TDGSSTDD
#066 Lv05 T12 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=871p(384c)+9o 493ms
  r0:DSCSTSXD r1:DXSGXGGC r2:STTSTSSD r3:CCGCCTDG r4:DGDGDXXT r5:CTCCTCCT r6:TDGSSTDD
#067 Lv05 T13 [combat] reply={"m":0} -> move 0 | tok=859p(384c)+5o 498ms
  r0:XCXGCSGD r1:DXTGTSXC r2:DSCSXGGD r3:SXSCCTDG r4:DGDSDXXT r5:CTCCTCCT r6:TDGSSTDD
#068 Lv05 T14 [combat] reply={"m":5} -> move 5 | tok=862p(384c)+5o 500ms
  r0:TGGCSSGD r1:DSCXCSXC r2:DCGGTGGD r3:SXTGXTDG r4:DGDSDXXT r5:CTCCTCCT r6:TDGSSTDD
#069 Lv05 T15 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=942p(384c)+9o 495ms
  r0:TSXXTDGC r1:DGSDTCDD r2:DSGXDXGC r3:SXGXSXXD r4:DGTGCTDT r5:CTDGTCCT r6:TDGSDSDD
#070 Lv05 T15 [power_draft] reply={"p":0} -> pick 0 | tok=718p(384c)+5o 470ms
#071 Lv06 T01 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=1034p(384c)+9o 422ms
  r0:DDGXDSDC r1:SDTXDCCS r2:CGSTTDTC r3:GSTXXGTS r4:TTXSSTSX r5:GSSCTCSD r6:DDTCGTXG
#072 Lv06 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=1005p(384c)+9o 488ms
  r0:XGCCDSDC r1:SXGDTCCS r2:DGGCTDTC r3:SDXTDGTS r4:CDSSDTSX r5:GSSCTCSD r6:DDTCGTXG
#073 Lv06 T03 [combat] reply={"m":7} -> move 7 | tok=920p(384c)+5o 495ms
  r0:XSSCDSDC r1:SCTDTCCS r2:DGGCTDTC r3:SDXTDGTS r4:CDXSDTSX r5:GSGCTCSD r6:DDTCGTXG
#074 Lv06 T04 [combat] reply={"m":6} -> move 6 | tok=943p(384c)+5o 710ms
  r0:XSSCDDGG r1:SCTDTCGG r2:DGGCTDCC r3:SDXTDGDT r4:CDXSDTCX r5:GSGCTCTD r6:DDTCGTXG
#075 Lv06 T05 [combat] reply={"m":9} -> move 9 | tok=942p(384c)+5o 479ms
  r0:XSSCTDDC r1:SCTCCDGS r2:DGGDGCGX r3:SDXCTGTT r4:CDXSSDGX r5:GSGCSCTD r6:DDTCGTXG
#076 Lv06 T06 [combat] reply={"m":9} -> move 9 | tok=949p(384c)+5o 429ms
  r0:XSSCTDGC r1:SCTCCDTS r2:DGGDGCTX r3:SDXCTTGT r4:CDXSSDDX r5:GSGCSCTD r6:DDTCGTXG
#077 Lv06 T07 [combat] reply={"m":3} -> move 3 | tok=922p(384c)+5o 482ms
  r0:XSSCSGCC r1:SCTCTDTS r2:DGGDCDDX r3:SDXCGCGG r4:CDXSSDDX r5:GSGCSCTD r6:DDTCGTXG
#078 Lv06 T08 [combat] reply={"m":1} -> move 1 | tok=897p(384c)+5o 502ms
  r0:XDTCDTGC r1:SGXTSGCS r2:DCTDTDTX r3:SDXGGCGG r4:CDXSSDDX r5:GSGCSCTD r6:DDTCGTXG
#079 Lv06 T08 [bounty_draft] reply={"p":0} -> pick 0 | tok=717p(384c)+5o 480ms
#080 Lv07 T01 [combat] reply={"m":12} -> move 12 | tok=1073p(384c)+5o 502ms
  r0:TSDTTGDS r1:XXGTSTXD r2:CGXXDCCT r3:DDXSCTDG r4:TXTTDCCD r5:GTCTTGTG r6:GSCDCSSG
#081 Lv07 T02 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=928p(384c)+9o 506ms
  r0:TXXGCSXS r1:XSCDXSDD r2:CXGTTGXT r3:DGXXSCCG r4:TDXSDTDD r5:GXCTDGTG r6:GSCDCSSG
#082 Lv07 T03 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=878p(384c)+9o 510ms
  r0:TCXGCSXS r1:SXCDXSDS r2:CDGTTGXG r3:DGXXSCCS r4:TDXSDTDD r5:GXCTDGTT r6:GSCDCSSD
#083 Lv07 T04 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=983p(384c)+9o 500ms
  r0:TGTGCSXS r1:SGTDXSDS r2:CCGTTGXG r3:GCXXSCCS r4:TXCSDTDD r5:GCGTDGTT r6:GSCDCSSD
#084 Lv07 T05 [combat] reply={"m":2} -> move 2 | tok=930p(384c)+5o 476ms
  r0:SSGTTSXS r1:TTGTCSDS r2:SCSGXGXG r3:CSTDSCCS r4:GDGSDTDD r5:TGCTDGTT r6:GSCDCSSD
#085 Lv07 T06 [combat] reply={"m":1} -> move 1 | tok=902p(384c)+5o 503ms
  r0:SSTSTXXS r1:TTDCDSDS r2:SCXSDGXG r3:CSCXSCCS r4:GDGDCTDD r5:TGCXXGTT r6:GSCDCSSD
#086 Lv07 T06 [bounty_draft] reply={"p":1} -> pick 1 | tok=712p(384c)+5o 489ms
#087 Lv08 T01 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=941p(384c)+9o 406ms
  r0:TTSXDCCX r1:CDCCSSCD r2:DCTXSSDC r3:CSTDTXTC r4:XGDXSCXX r5:XXDTTGST r6:DTTCSGSG
#088 Lv08 T02 [combat] reply={"t":0,"m":16} -> tmove 0 16 | tok=1049p(384c)+9o 537ms
  r0:TTDTGSDC r1:CDSTDDCX r2:DCTCDTCD r3:CSCSSCDC r4:XGCTTCTC r5:XXSXSGST r6:DTTCSGSG
#089 Lv08 T03 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=1006p(384c)+9o 454ms
  r0:XGCXXDDC r1:TGDTGSCX r2:CDSCDTCD r3:DCTSSCDC r4:CSCTTCTC r5:XGCSSGST r6:DTTCSGSG
#090 Lv08 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=1064p(384c)+9o 697ms
  r0:XCXSGCGC r1:TGCXXSCX r2:CDDTGTCD r3:DCTCDCDC r4:CSCTTCTC r5:XGCSSGST r6:DTTCSGSG
#091 Lv08 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=1064p(384c)+9o 486ms
  r0:TCTDXSTC r1:XXTTDTGX r2:TGSTXTCD r3:CCTCDCDC r4:CSCTTCTC r5:XGCSSGST r6:DTTCSGSG
#092 Lv08 T06 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=975p(384c)+9o 793ms
  r0:TCTDXSTC r1:XXTTDTGX r2:TGSSXTCD r3:CCDCDCDC r4:CSCTTCTC r5:XGCSSGST r6:DTTCSGSG
#093 Lv08 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=938p(384c)+9o 614ms
  r0:TSXXCSTC r1:TCCXGTGX r2:XXTDXTCD r3:TGDTDCDC r4:CSGSXCTC r5:XGGDDGST r6:DTTCSGSG
#094 Lv08 T08 [combat] reply={"m":8} -> move 8 | tok=934p(384c)+5o 489ms
  r0:CDGSCSTC r1:XTDDGTGX r2:SSTSDTCD r3:CGDTDCDC r4:CSGSXCTC r5:XGGDDGST r6:DTTCSGSG
#095 Lv08 T09 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=867p(384c)+9o 500ms
  r0:CDXSXSTC r1:XTGDDTGX r2:SSXSXTCD r3:CDGTCCDC r4:CSDSGCTC r5:XGTDXGST r6:DTTCSGSG
#096 Lv08 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=843p(384c)+9o 502ms
  r0:CDXSTCCT r1:XTGDXSTC r2:SSXSDTGX r3:CDGTXTDD r4:CSDSGCTC r5:XGTDXGST r6:DTTCSGSG
#097 Lv08 T11 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=859p(384c)+9o 481ms
  r0:DDGSTGSC r1:CDXDXSDC r2:XTGXDCGX r3:CDGTXSDD r4:CSDSGCTC r5:XGTDXGST r6:DTTCSGSG
#098 Lv08 T12 [combat] reply={"m":4} -> move 4 | tok=855p(384c)+5o 500ms
  r0:DCGSGGSC r1:CDXDTSDC r2:XDGDCCGX r3:CTGTTSDD r4:CSDSGCTC r5:XGTDXGST r6:DTTCSGSG
```

</details>
