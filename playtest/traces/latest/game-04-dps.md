# Game 04 · GUNSLINGER (DPS) — DEFEAT @ LV 8

- **Agent:** `GUNSLINGER` (DPS persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 8** (`defeat`, Level `8/15`, Stage `2`)
- **Final Hero:** LV `8` | HP `0/180` | SHD `0` | ATK `38` | Mult `1.25x`
- **Final Powers (2/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] DESPERADO` (T3 star, 15g)
- **Bounties Picked (6):** `iron_sights`, `iron_sights`, `iron_sights`, `iron_sights`, `hollow_points`, `iron_sights`
- **Combat Telemetry:** `75` swaps | `23` extra turns | `1219` dmg dealt | `378` dmg taken
- **LLM Usage & Timing:** `82` decisions (`0` fallbacks) | Prompt `69,931` tok (Cached `32,000` tok, `45.8%`) | Completion `586` tok | Total `70,517` tok | `38.65s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 6` — (3,1-3,2) 3D+3S | Took 10 dmg |
| 2 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 12` — (5,2-6,2) 5T +TURN | Dealt 22 dmg; +1 EXTRA TURN |
| 3 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 46/68hp | `tmove 0 5` — (4,4-5,4) 4D +TURN | +1 EXTRA TURN |
| 4 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 46/68hp | `move 0` — (1,0-2,0) 3X ~18dmg | Dealt 18 dmg; Took 10 dmg |
| 5 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 28/68hp | `move 7` — (6,2-6,3) 3D | (6,2-6,3) 3D |
| 6 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 28/68hp | `move 2` — (1,3-2,3) 4T +TURN | +1 EXTRA TURN |
| 7 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 28/68hp | `move 12` — (5,5-5,6) 3G +3gold | Took 10 dmg |
| 8 | 1 | `combat` | 150/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 28/68hp | `move 2` — (1,1-2,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 28 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 9 | 1 | `bounty_draft` | 150/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 2 (HP 150->180) |
| 10 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 13` — (5,7-6,7) 3X ~22dmg | Dealt 22 dmg; Took 13 dmg |
| 11 | 2 | `combat` | 167/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 65/87hp | `tmove 0 3` — (2,1-3,1) 4S +TURN | +1 EXTRA TURN |
| 12 | 2 | `combat` | 167/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 65/87hp | `move 3` — (2,3-2,4) 5C +TURN | +1 EXTRA TURN |
| 13 | 2 | `combat` | 167/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 65/87hp | `tmove 0 0` — (0,2-1,2) 3X ~22dmg | Dealt 22 dmg |
| 14 | 2 | `combat` | 167/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 43/87hp | `tmove 0 0` — (0,2-0,3) 3T | (0,2-0,3) 3T |
| 15 | 2 | `combat` | 167/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 43/87hp | `tmove 0 0` — (4,2-5,2) 3D | Took 11 dmg |
| 16 | 2 | `combat` | 156/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 43/87hp | `tmove 0 1` — (1,3-2,3) 3S | (1,3-2,3) 3S |
| 17 | 2 | `combat` | 156/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 43/87hp | `move 2` — (2,3-3,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 18 | 2 | `combat` | 156/180hp 22atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 43/87hp | `move 5` — (4,2-5,2) 3S | Cast SNAP SHOT; Dealt 36 dmg |
| 19 | 2 | `combat` | 156/180hp 22atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 7/87hp | `tmove 0 6` — (5,3-5,4) 3D | (5,3-5,4) 3D |
| 20 | 2 | `combat` | 156/180hp 22atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 7/87hp | `tmove 0 0` — (0,2-1,2) 3S | (0,2-1,2) 3S |
| 21 | 2 | `combat` | 156/180hp 22atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 7/87hp | `tmove 0 1` — (1,2-2,2) 3X ~22dmg | Dealt 7 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 22 | 2 | `bounty_draft` | 156/180hp 22atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 3 (HP 156->180) |
| 23 | 3 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 1` — (1,3-2,3) 3X ~26dmg | Dealt 26 dmg |
| 24 | 3 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 51/77hp · [1]DUST DRIFTER 77/77hp | `move 9` — (5,2-6,2) 3D+3G +3gold | (5,2-6,2) 3D+3G +3gold |
| 25 | 3 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 51/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 1` — (0,3-1,3) 4C +TURN | +1 EXTRA TURN |
| 26 | 3 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 51/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,4-0,5) 3S | Took 11 dmg |
| 27 | 3 | `combat` | 169/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 51/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,4-0,5) 3C | (0,4-0,5) 3C |
| 28 | 3 | `combat` | 169/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 51/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,4-1,4) 3X ~26dmg | Dealt 26 dmg |
| 29 | 3 | `combat` | 169/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 25/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,3-1,3) 3S | Took 11 dmg |
| 30 | 3 | `combat` | 158/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 25/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (1,3-1,4) 3S | Took 11 dmg |
| 31 | 3 | `combat` | 147/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 25/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 1` — (1,4-1,5) 4T +TURN | +1 EXTRA TURN |
| 32 | 3 | `combat` | 147/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 25/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 2` — (3,2-3,3) 3X ~26dmg | Dealt 25 dmg; KO'd DUST DRIFTER; Took 16 dmg |
| 33 | 3 | `combat` | 131/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 8` — (3,1-4,1) 3X ~26dmg | Dealt 26 dmg; +1 EXTRA TURN |
| 34 | 3 | `combat` | 131/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 51/77hp | `move 0` — (0,2-1,2) 3X ~26dmg | Dealt 26 dmg |
| 35 | 3 | `combat` | 131/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 25/77hp | `move 0` — (0,5-0,6) 3D | Took 15 dmg |
| 36 | 3 | `combat` | 116/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 25/77hp | `move 0` — (0,2-0,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 25 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 37 | 3 | `bounty_draft` | 116/180hp 26atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 4 (HP 116->152) |
| 38 | 4 | `combat` | 152/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (0,2-1,2) 4X ~44dmg +TURN | Dealt 44 dmg; +1 EXTRA TURN |
| 39 | 4 | `combat` | 152/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 54/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (1,5-1,6) 3X ~30dmg | Dealt 30 dmg; Took 12 dmg |
| 40 | 4 | `combat` | 140/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 24/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (2,4-2,5) 3S | Took 12 dmg |
| 41 | 4 | `combat` | 128/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 24/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (1,4-2,4) 4D +TURN | +1 EXTRA TURN |
| 42 | 4 | `combat` | 128/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 24/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (3,3-3,4) 3D | (3,3-3,4) 3D |
| 43 | 4 | `combat` | 128/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 24/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (1,6-1,7) 3S | +1 EXTRA TURN |
| 44 | 4 | `combat` | 128/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 24/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,1-1,1) 3X ~30dmg | Dealt 24 dmg; KO'd CATTLE RUSTLER |
| 45 | 4 | `combat` | 128/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 9` — (5,3-6,3) 4T +TURN | Dealt 42 dmg; +1 EXTRA TURN |
| 46 | 4 | `combat` | 128/180hp 30atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 39/81hp | `tmove 1 0` — (0,1-1,1) 4T +TURN | +1 EXTRA TURN |
| 47 | 4 | `combat` | 128/180hp 30atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 39/81hp | `tmove 1 0` — (2,1-3,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 39 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 48 | 4 | `bounty_draft` | 128/180hp 30atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 5 (HP 128->164) |
| 49 | 5 | `combat` | 164/180hp 34atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 6` — [target 1] (2,4-3,4) 4S +TURN | Targeted [1] CATTLE RUSTLER; +1 EXTRA TURN |
| 50 | 5 | `combat` | 164/180hp 34atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 103/103hp | `move 1` — (1,2-1,3) 4C +TURN | Dealt 41 dmg; +1 EXTRA TURN |
| 51 | 5 | `combat` | 164/180hp 34atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 62/103hp | `tmove 1 7` — (5,2-5,3) 3X ~34dmg | Dealt 34 dmg; Took 14 dmg |
| 52 | 5 | `combat` | 150/180hp 34atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 28/103hp | `tmove 1 3` — (2,3-3,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 28 dmg; KO'd CATTLE RUSTLER |
| 53 | 5 | `combat` | 150/180hp 34atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 0` — (0,6-1,6) 3D | (0,6-1,6) 3D |
| 54 | 5 | `combat` | 150/180hp 34atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 2` — (2,4-3,4) 3X ~34dmg | Dealt 34 dmg |
| 55 | 5 | `combat` | 150/180hp 34atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 107/141hp | `move 1` — (2,3-2,4) 3G+3S +3gold | (2,3-2,4) 3G+3S +3gold |
| 56 | 5 | `combat` | 150/180hp 34atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 107/141hp | `move 1` — (1,3-1,4) 3X ~34dmg | Dealt 34 dmg; Took 40 dmg |
| 57 | 5 | `combat` | 110/180hp 34atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 73/141hp | `move 9` — (5,0-6,0) 3X ~34dmg | Dealt 34 dmg |
| 58 | 5 | `combat` | 110/180hp 34atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 39/141hp | `move 8` — (4,7-5,7) 3D | Took 15 dmg |
| 59 | 5 | `combat` | 95/180hp 34atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 39/141hp | `tmove 0 1` — (0,4-1,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 39 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 60 | 5 | `power_draft` | 95/180hp 34atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 0` — Drafted DESPERADO (T3 star) | Drafted DESPERADO (T3 star); Started Lv 6 (HP 95->131) |
| 61 | 6 | `combat` | 131/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DESPERADO(T3 0/15) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 10` — (3,3-3,4) 3X ~34dmg | Dealt 34 dmg; Took 14 dmg |
| 62 | 6 | `combat` | 117/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DESPERADO(T3 0/15) | [0]*DUST OUTLAW 79/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 10` — (5,1-6,1) 3D+3T | Dealt 41 dmg |
| 63 | 6 | `combat` | 117/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DESPERADO(T3 0/15) | [0]*DUST OUTLAW 38/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 2` — (1,6-2,6) 3G +3gold | (1,6-2,6) 3G +3gold |
| 64 | 6 | `combat` | 117/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DESPERADO(T3 0/15) | [0]*DUST OUTLAW 38/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 3` — (2,6-3,6) 3X ~34dmg+3T | Dealt 34 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 65 | 6 | `combat` | 97/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DESPERADO(T3 0/15) | [0]*DUST OUTLAW 4/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (2,2-3,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 4 dmg; KO'd DUST OUTLAW |
| 66 | 6 | `combat` | 97/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DESPERADO(T3 0/15) | [1]*DUST DRIFTER 90/90hp | `move 2` — (4,4-4,5) 4C +TURN | +1 EXTRA TURN |
| 67 | 6 | `combat` | 97/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DESPERADO(T3 0/15) | [1]*DUST DRIFTER 90/90hp | `move 0` — (0,3-1,3) 3S +3star | Took 26 dmg |
| 68 | 6 | `combat` | 71/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DESPERADO(T3 3/15) | [1]*DUST DRIFTER 90/90hp | `move 1` — (2,0-2,1) 3X ~34dmg | Dealt 34 dmg |
| 69 | 6 | `combat` | 71/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DESPERADO(T3 3/15) | [1]*DUST DRIFTER 56/90hp | `move 0` — (1,0-2,0) 3S +3star | (1,0-2,0) 3S +3star |
| 70 | 6 | `combat` | 71/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DESPERADO(T3 6/15) | [1]*DUST DRIFTER 56/90hp | `move 1` — (1,3-2,3) 3C | (1,3-2,3) 3C |
| 71 | 6 | `combat` | 71/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DESPERADO(T3 6/15) | [1]*DUST DRIFTER 56/90hp | `move 0` — (1,4-1,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 72 | 6 | `bounty_draft` | 71/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DESPERADO(T3 6/15) | (wave cleared) | `pick 1` — Picked bounty HOLLOW POINTS | Picked bounty HOLLOW POINTS; Started Lv 7 (HP 71->71) |
| 73 | 7 | `combat` | 71/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DESPERADO(T3 0/15) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 5` — (4,2-5,2) 3X ~34dmg+4C +TURN | Dealt 34 dmg; +1 EXTRA TURN |
| 74 | 7 | `combat` | 71/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DESPERADO(T3 0/15) | [0]*RATTLER BANDIT 94/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 7` — (5,2-5,3) 4D +TURN | Cast SNAP SHOT; Dealt 70 dmg; +1 EXTRA TURN |
| 75 | 7 | `combat` | 71/180hp 34atk · [0]SNAP SHOT(T1 4/6), [1]DESPERADO(T3 3/15) | [0]*RATTLER BANDIT 24/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 0` — (3,3-4,3) 5X ~65dmg +TURN | Dealt 24 dmg; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 76 | 7 | `combat` | 71/180hp 34atk · [0]SNAP SHOT(T1 4/6), [1]DESPERADO(T3 3/15) | [1]*DUST OUTLAW 118/118hp (0/9) | `tmove 1 5` — (4,3-5,3) 4S +TURN +4star | +1 EXTRA TURN |
| 77 | 7 | `combat` | 71/180hp 34atk · [0]SNAP SHOT(T1 4/6), [1]DESPERADO(T3 7/15) | [1]*DUST OUTLAW 118/118hp (0/9) | `move 13` — (5,5-6,5) 4C +TURN | +1 EXTRA TURN |
| 78 | 7 | `combat` | 71/180hp 34atk · [0]SNAP SHOT(T1 4/6), [1]DESPERADO(T3 7/15) | [1]*DUST OUTLAW 118/118hp (0/9) | `tmove 1 2` — (1,1-2,1) 4X ~49dmg +TURN | Dealt 49 dmg; +1 EXTRA TURN |
| 79 | 7 | `combat` | 71/180hp 34atk · [0]SNAP SHOT(T1 4/6), [1]DESPERADO(T3 7/15) | [1]*DUST OUTLAW 69/118hp (0/9) | `move 5` — (3,3-3,4) 3X ~34dmg | Cast SNAP SHOT; Dealt 69 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 80 | 7 | `bounty_draft` | 71/180hp 34atk · [0]SNAP SHOT(T1 4/6), [1]DESPERADO(T3 10/15) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 8 (HP 71->107) |
| 81 | 8 | `combat` | 107/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DESPERADO(T3 0/15) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 6` — (5,5-6,5) 3G+3T +3gold | Took 17 dmg |
| 82 | 8 | `combat` | 90/180hp 38atk · [0]SNAP SHOT(T1 3/6), [1]DESPERADO(T3 3/15) | [0]*DYNAMITE KID 140/140hp (4/8) · [1]DUST OUTLAW 124/124hp (4/9) | `tmove 0 10` — (3,6-3,7) 3X ~38dmg | Dealt 38 dmg; Enemy cast DYNAMITE KID: TNT TOSS, DUST OUTLAW: SIX-SHOOTER; Took 90 dmg; Defeated on Lv 8 |

<details>
<summary>Board States & Raw JSON Replies by Turn (82 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":6} -> move 6 | tok=937p(512c)+5o 459ms
  r0:GXXDGSCC r1:TTCCXCCG r2:DCTCGDXX r3:DDSSXDXD r4:CSDCDSCT r5:XSDXCCGD r6:SGTXGCXS
#002 Lv01 T02 [combat] reply={"m":12} -> move 12 | tok=917p(384c)+5o 508ms
  r0:XCXXGSCC r1:GCSDXCCG r2:TTXCGDXX r3:DSTCXDXD r4:DXTSDSCT r5:XTDTCCGD r6:SGTXGCXS
#003 Lv01 T03 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=829p(384c)+9o 459ms
  r0:TSCTSSDD r1:XDXDGSCG r2:GXTCXCXX r3:TCTXGDXD r4:DCDDXDCT r5:DTXCDSGD r6:SGDXGCXS
#004 Lv01 T04 [combat] reply={"m":0} -> move 0 | tok=835p(384c)+5o 439ms
  r0:TSCTCGDD r1:XDCTSSCG r2:GXXDGSXX r3:TCTCXCXD r4:DCTXGDCT r5:DTXCXSGD r6:SGDXGCXS
#005 Lv01 T05 [combat] reply={"m":7} -> move 7 | tok=832p(384c)+5o 578ms
  r0:TSTTCGDD r1:TDDGCGCG r2:GDGSGSXX r3:TCTCXCXD r4:DCTDGDCT r5:DTXDCSGD r6:SGDCGCXS
#006 Lv01 T06 [combat] reply={"m":2} -> move 2 | tok=891p(384c)+5o 511ms
  r0:DCSDTTSD r1:TDTCTTCG r2:GDDTCGXX r3:TCGDTCXD r4:DCTTXCCT r5:DTTGGDGD r6:SGXSGSXS
#007 Lv01 T07 [combat] reply={"m":12} -> move 12 | tok=904p(384c)+5o 477ms
  r0:DCGTXTSD r1:TDSDTTCG r2:GDDCCGXX r3:TCGDTCXD r4:DCTTXCCT r5:DTTGGDGD r6:SGXSGSXS
#008 Lv01 T08 [combat] reply={"m":2} -> move 2 | tok=868p(384c)+5o 461ms
  r0:DTCTTGTD r1:TGCGSCCG r2:GCGTXCSX r3:TDSDTGDD r4:DCGTTGST r5:DCTDXCCD r6:SGXSGSDS
#009 Lv01 T08 [bounty_draft] reply={"p":1} -> pick 1 | tok=691p(384c)+5o 509ms
#010 Lv02 T01 [combat] reply={"m":13} -> move 13 | tok=938p(512c)+5o 411ms
  r0:XXSSCTDT r1:DSGCSGDT r2:GDDCDDGC r3:DSCGGSSC r4:TDXXCSDG r5:SDGTDXXG r6:GCXCCTSX
#011 Lv02 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=797p(384c)+9o 485ms
  r0:GTDTSDGC r1:XCCSGCSX r2:DSXCCTXT r3:SCSSDGSC r4:TGDCCTDC r5:SSGTDSDG r6:GCXCCTSG
#012 Lv02 T03 [combat] reply={"m":3} -> move 3 | tok=835p(384c)+5o 489ms
  r0:XCXTSDGC r1:GTDTGCSX r2:XCCSCTXT r3:DCXCDGSC r4:TGDCCTDC r5:SSGTDSDG r6:GCXCCTSG
#013 Lv02 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=773p(384c)+9o 509ms
  r0:XXSCSDGC r1:GCXGGCSX r2:XTDTSTXT r3:DCXTDGSC r4:TGDXCTDC r5:SSGDDSDG r6:GCXCCTSG
#014 Lv02 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=766p(384c)+9o 499ms
  r0:TTCTGDGC r1:SGXDSCSX r2:XCSCGTXT r3:DTXTDGSC r4:TGDXCTDC r5:SSGDDSDG r6:GCXCCTSG
#015 Lv02 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=751p(384c)+9o 490ms
  r0:CCSDGDGC r1:SGXCSCSX r2:XCSCGTXT r3:DTXTDGSC r4:TGDXCTDC r5:SSGDDSDG r6:GCXCCTSG
#016 Lv02 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=818p(384c)+9o 411ms
  r0:DGXTCSGC r1:SGGSGCSX r2:XCSCSTXT r3:DTGCGGSC r4:TGSTDTDC r5:SSXGCSDG r6:GCSCCTSG
#017 Lv02 T08 [combat] reply={"m":2} -> move 2 | tok=852p(384c)+5o 480ms
  r0:DGSSTSGC r1:SGCDGCSX r2:XCXGTTXT r3:DTGDGGSC r4:TGSTDTDC r5:SSXGCSDG r6:GCSCCTSG
#018 Lv02 T09 [combat] reply={"m":5} -> move 5 | tok=873p(384c)+5o 413ms
  r0:DGGCDTGC r1:SGSSTSSX r2:XCCDGCXT r3:DTXDTTSC r4:TGSTDTDC r5:SSXGCSDG r6:GCSCCTSG
#019 Lv02 T10 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=835p(384c)+9o 486ms
  r0:TGSGXTGC r1:DTGCDSSX r2:SXGSTCXT r3:XCSDGTSC r4:DTCDTTDC r5:TGXTDSDG r6:GSXGCTSG
#020 Lv02 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=736p(384c)+9o 595ms
  r0:TSSDCTGC r1:DTGTXSSX r2:SXSXCCXT r3:XCSGDGSC r4:DTCCXTDC r5:TGXSDSDG r6:GSXGCTSG
#021 Lv02 T12 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=792p(384c)+9o 380ms
  r0:TGGTCTGC r1:DSXDXSSX r2:SXSXCCXT r3:XCGGDGSC r4:DTCCXTDC r5:TGXSDSDG r6:GSXGCTSG
#022 Lv02 T12 [bounty_draft] reply={"p":0} -> pick 0 | tok=688p(384c)+5o 480ms
#023 Lv03 T01 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=817p(512c)+9o 424ms
  r0:GXDCDCTT r1:SXXCTDTD r2:TCDXTXGG r3:DSDGDSCX r4:CXGCSSDX r5:TCTDDXDS r6:CGDGTTGT
#024 Lv03 T02 [combat] reply={"m":9} -> move 9 | tok=910p(512c)+5o 396ms
  r0:GGCSDCTT r1:DTTCTDTD r2:DXCCTXGG r3:SCSGDSCX r4:GSDCSSDX r5:SXGDDXDS r6:DGDGTTGT
#025 Lv03 T03 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=801p(384c)+9o 542ms
  r0:GCCGCXSS r1:GTTCDDTD r2:DXSSTXGG r3:DGXSTSCX r4:STCCDSDX r5:GXTGSXDS r6:DXDCTTGT
#026 Lv03 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=787p(384c)+9o 460ms
  r0:GSCCSXSS r1:GTTGDDTD r2:DXSSTXGG r3:DGXSTSCX r4:STCCDSDX r5:GXTGSXDS r6:DXDCTTGT
#027 Lv03 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=783p(384c)+9o 397ms
  r0:GSCCSCSC r1:GTTGDDTD r2:DXSSTXGG r3:DGXSTSCX r4:STCCDSDX r5:GXTGSXDS r6:DXDCTTGT
#028 Lv03 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=807p(384c)+9o 510ms
  r0:GSCXGXDC r1:GTTGXSST r2:DXSSTXGG r3:DGXSTSCX r4:STCCDSDX r5:GXTGSXDS r6:DXDCTTGT
#029 Lv03 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=782p(384c)+9o 486ms
  r0:GSCSXXDC r1:GTTGGSST r2:DXSSTSGG r3:DGXSTXCX r4:STCCDSDX r5:GXTGXXDS r6:DXDCTTGT
#030 Lv03 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=783p(384c)+9o 512ms
  r0:GSCSXXDC r1:GTTSGSST r2:DXSDTSGG r3:DGXGTXCX r4:STCCDSDX r5:GXTGXXDS r6:DXDCTTGT
#031 Lv03 T09 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=771p(384c)+9o 467ms
  r0:GSCSTCSC r1:GTTGSTDT r2:DXSDTSGG r3:DGXGTXCX r4:STCCDSDX r5:GXTGXXDS r6:DXDCTTGT
#032 Lv03 T10 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=824p(384c)+9o 400ms
  r0:GSCSXCSC r1:GTTGCSDT r2:DXSDCSGG r3:DGXGXXCX r4:STCCDSDX r5:GXTGXXDS r6:DXDCTTGT
#033 Lv03 T11 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=909p(384c)+9o 496ms
  r0:GSDXCSDC r1:GSTDCDST r2:DTCTSDDG r3:DXTCTCGX r4:STSSDGCX r5:GXTGTXDS r6:DXDCTTGT
#034 Lv03 T12 [combat] reply={"m":0} -> move 0 | tok=983p(384c)+5o 404ms
  r0:CSXSCSDC r1:GXDXCDST r2:GDTDSDDG r3:DDCTTCGX r4:DCTCDGCX r5:GTTGTXDS r6:DTDCTTGT
#035 Lv03 T13 [combat] reply={"m":0} -> move 0 | tok=802p(384c)+5o 394ms
  r0:XCGTTSDC r1:GCGSCDST r2:TXSXCDDG r3:GSCGSCGX r4:CDTSDGCX r5:DTCGTXDS r6:DTDCTTGT
#036 Lv03 T14 [combat] reply={"m":0} -> move 0 | tok=808p(384c)+5o 391ms
  r0:XCGTGGTS r1:GCGSTDST r2:TXSXCTSG r3:GSCGCDDX r4:CDTSSDGX r5:DTCGDGCS r6:DTDCTXDG
#037 Lv03 T14 [bounty_draft] reply={"p":2} -> pick 2 | tok=688p(384c)+5o 626ms
#038 Lv04 T01 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=993p(384c)+9o 478ms
  r0:GXXDTXCD r1:XXSXSXSS r2:DGCDXTXS r3:GTCCDSXD r4:SSDXXGST r5:SDXGDSDT r6:GXTGTTSS
#039 Lv04 T02 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=931p(384c)+9o 496ms
  r0:TCSXTXCD r1:GXSDSXSS r2:DGCDXTXS r3:GTCCDSXD r4:SSDXXGST r5:SDXGDSDT r6:GXTGTTSS
#040 Lv04 T03 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=862p(384c)+9o 490ms
  r0:TCDXDXTD r1:GXSXTSXS r2:DGSDSTDS r3:GTCDXSCD r4:SSCCDGST r5:SDDGDSDT r6:GXTGTTSS
#041 Lv04 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=894p(384c)+9o 421ms
  r0:TCDXGSGD r1:GXSTDCTS r2:DGSDTDDS r3:GTCDXXCD r4:SSCCDGST r5:SDDGDSDT r6:GXTGTTSS
#042 Lv04 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=849p(384c)+9o 469ms
  r0:TCDCCXGD r1:GXSXGSGS r2:DGSTTCTS r3:GTCDXXCD r4:SSCCDGST r5:SDDGDSDT r6:GXTGTTSS
#043 Lv04 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=886p(384c)+9o 399ms
  r0:TCXTDXGD r1:GXDCSSGS r2:DGSXSCTS r3:GTSTGXCD r4:SSCXGGST r5:SDDGTSDT r6:GXTGTTSS
#044 Lv04 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=892p(384c)+9o 391ms
  r0:TCXXCSXD r1:GXDCDXGG r2:DGSXSCTS r3:GTSTGXCD r4:SSCXGGST r5:SDDGTSDT r6:GXTGTTSS
#045 Lv04 T08 [combat] reply={"m":9} -> move 9 | tok=941p(384c)+5o 436ms
  r0:TDGXGSXD r1:GCDCXXGG r2:DGSXSCTS r3:GTSTCXCD r4:SSCXDGST r5:SDDTSSDT r6:GXTGTTSS
#046 Lv04 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=850p(384c)+9o 565ms
  r0:CTSTDTSS r1:TDTTDTSC r2:GCGXSGXD r3:DGDCGSTS r4:GTSTSCCD r5:SDCXCXST r6:GXDGDGDT
#047 Lv04 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=788p(384c)+9o 514ms
  r0:TDGSDTSS r1:CDSTDTSC r2:GCGXSGXD r3:DGDCGSTS r4:GTSTSCCD r5:SDCXCXST r6:GXDGDGDT
#048 Lv04 T10 [bounty_draft] reply={"p":0} -> pick 0 | tok=688p(384c)+5o 487ms
#049 Lv05 T01 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=908p(384c)+9o 464ms
  r0:TSSCXGSD r1:TGDDTDDX r2:CTSSTSGC r3:XXDDSCGT r4:DTDGGDSD r5:DSXGXXDT r6:XTTSCXXS
#050 Lv05 T02 [combat] reply={"m":1} -> move 1 | tok=868p(384c)+5o 541ms
  r0:TSCSDCSD r1:TGGCXGDX r2:CTCDTDGC r3:XXCDTCGT r4:DTSGGDSD r5:DSXGXXDT r6:XTTSCXXS
#051 Lv05 T03 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=901p(384c)+9o 379ms
  r0:DXTSDCSD r1:TSXGXGDX r2:TGXDTDGC r3:CTSDTCGT r4:DTSGGDSD r5:DSXGXXDT r6:XTTSCXXS
#052 Lv05 T04 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=882p(384c)+9o 402ms
  r0:DXCGTDSD r1:TSCGXCDX r2:TGXSDGGC r3:CTTGXDGT r4:DTSDTCSD r5:DSSDTDDT r6:XTTSCXXS
#053 Lv05 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=801p(384c)+9o 549ms
  r0:CXCGTDSD r1:TSCDXCDX r2:XGXTDGGC r3:GCTSXDGT r4:XTSDTCSD r5:GSSDTDDT r6:XTTSCXXS
#054 Lv05 T06 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=839p(384c)+9o 626ms
  r0:CTCDXTCD r1:TXDGXCSX r2:XSSDDGGC r3:GGTTXDGT r4:XCCSTCSD r5:GTCDTDDT r6:XSXDCXXS
#055 Lv05 T07 [combat] reply={"m":1} -> move 1 | tok=811p(384c)+5o 426ms
  r0:CTDXDTCD r1:TXCDXCSX r2:XSSGSGGC r3:GGTTDDGT r4:XCCSTCSD r5:GTCDTDDT r6:XSXDCXXS
#056 Lv05 T08 [combat] reply={"m":1} -> move 1 | tok=891p(384c)+5o 483ms
  r0:CTGGXGSD r1:TTDXDTCX r2:XXCDXCSC r3:GGTTDDGT r4:XCCSTCSD r5:GTCDTDDT r6:XSXDCXXS
#057 Lv05 T09 [combat] reply={"m":9} -> move 9 | tok=883p(384c)+5o 489ms
  r0:TCSDTXSD r1:CTDGTGCX r2:TTGTXTSC r3:XXDTXDGT r4:XCCSTCSD r5:GTCDSDDT r6:XSXDCXXS
#058 Lv05 T10 [combat] reply={"m":8} -> move 8 | tok=849p(384c)+5o 400ms
  r0:TCDGTXSD r1:DDSTTGCX r2:SCDSXTSC r3:XDGDXDGT r4:XSSGTCSD r5:TCCTSDDT r6:GSXTCXXS
#059 Lv05 T11 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=879p(384c)+9o 503ms
  r0:TCDGCGSG r1:DDSTGTSD r2:SCDSSGCX r3:XDGDTTSC r4:XSSGTDGT r5:TCCTSCST r6:GSXTCXXS
#060 Lv05 T11 [power_draft] reply={"p":0} -> pick 0 | tok=718p(384c)+5o 387ms
#061 Lv06 T01 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=1031p(384c)+9o 400ms
  r0:CTTXTCCD r1:XTGDGXGC r2:DDCGCGTX r3:TTGDXGSX r4:CDXXDCTC r5:CXSXCTTC r6:DXDTSGDS
#062 Lv06 T02 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=943p(384c)+9o 498ms
  r0:CDGDDCCD r1:XTTSTXGC r2:DDGCGGTX r3:TTCSCGSX r4:CTGXDCTC r5:CDSGCTTC r6:DTDTSGDS
#063 Lv06 T03 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=866p(384c)+9o 392ms
  r0:GTGDDCCD r1:CSGSTXGC r2:XTTCGGTX r3:DXGSCGSX r4:TTCXDCTC r5:CSGGCTTC r6:CTSTSGDS
#064 Lv06 T04 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=862p(384c)+9o 420ms
  r0:GTGDCCTD r1:CSGSDSTT r2:XTTCTSXD r3:DXGSCXTX r4:TTCXDGSX r5:CSGGCTSC r6:CTSTSGDS
#065 Lv06 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=833p(384c)+9o 491ms
  r0:GTGDCCSG r1:CSGSDGSC r2:XTTCTGTD r3:DXGSCTDC r4:TTCXDCGX r5:CSGGCTSC r6:CTSTSGDS
#066 Lv06 T06 [combat] reply={"m":2} -> move 2 | tok=810p(384c)+5o 493ms
  r0:GXTSSXSG r1:CTGDDGSC r2:XSCSCGTD r3:DXGSCTDC r4:TTCXDCGX r5:CSGGCTSC r6:CTSTSGDS
#067 Lv06 T07 [combat] reply={"m":0} -> move 0 | tok=811p(384c)+5o 397ms
  r0:GXTSCXSG r1:CTGDDGSC r2:XSCSCGTD r3:DXGSDTDC r4:TTCXSDGX r5:CSGGDTSC r6:CTSTSGDS
#068 Lv06 T08 [combat] reply={"m":1} -> move 1 | tok=844p(384c)+5o 452ms
  r0:GDCDGXDG r1:CXSXDXSC r2:XSGDCGSD r3:DXGSDGTC r4:TTCCSTGX r5:CSGXDTSC r6:CTSTSGDS
#069 Lv06 T09 [combat] reply={"m":0} -> move 0 | tok=880p(384c)+5o 411ms
  r0:GTCDCXDG r1:CSSXCXSC r2:SDGCGGSD r3:DDGSGGTC r4:TTCCSTGX r5:CSGXDTSC r6:CTSTSGDS
#070 Lv06 T10 [combat] reply={"m":1} -> move 1 | tok=865p(384c)+5o 402ms
  r0:XSGDCXDG r1:GTCXCGSC r2:CDGCGSSD r3:DDGSGXGC r4:TTCCSXGX r5:CSGXDGSC r6:CTSTSGDS
#071 Lv06 T11 [combat] reply={"m":0} -> move 0 | tok=868p(384c)+5o 397ms
  r0:GTSXCXDG r1:XSGDCGSC r2:GTTXGSSD r3:CDTSGXGC r4:TTCCSXGX r5:CSGXDGSC r6:CTSTSGDS
#072 Lv06 T11 [bounty_draft] reply={"p":1} -> pick 1 | tok=720p(384c)+5o 401ms
#073 Lv07 T01 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=905p(384c)+9o 414ms
  r0:GSSTDTCT r1:TTCXGGST r2:CCGDDGXD r3:SGDDXTDS r4:CCXCSCGD r5:XXCTTSTS r6:CSTDCGCD
#074 Lv07 T02 [combat] reply={"m":7} -> move 7 | tok=963p(384c)+5o 489ms
  r0:XSGGDTCT r1:GTSTGGST r2:GSSXDGXD r3:TTCDXTDS r4:CCGDSCGD r5:SGDTTSTS r6:CSTDCGCD
#075 Lv07 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=949p(384c)+9o 488ms
  r0:DGSCGDCT r1:XTSSXTST r2:GXGTDGXD r3:GSGXDTDS r4:TTXCXCGD r5:STSXSSTS r6:CSTXCGCD
#076 Lv07 T04 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=963p(384c)+9o 502ms
  r0:DGXSXDCT r1:XTSXGTST r2:GXSCXGXD r3:GSGCDTDS r4:TTGSDCGD r5:STSTSSTS r6:CSTCCGCD
#077 Lv07 T05 [combat] reply={"m":13} -> move 13 | tok=1043p(384c)+5o 464ms
  r0:DGXXDDCT r1:XTXSXDST r2:GXSXGTXD r3:GSSCXGDS r4:TTGCDTGD r5:STGTDCTS r6:CSTCCGCD
#078 Lv07 T06 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=991p(384c)+9o 425ms
  r0:DGXTDXGT r1:XTXXDDCT r2:GXSSXDSD r3:GSSXGTXS r4:TTGCXGDD r5:STGCDTGS r6:CSTTDGTD
#079 Lv07 T07 [combat] reply={"m":5} -> move 5 | tok=917p(384c)+5o 389ms
  r0:CCGSDXGT r1:DGXTDDCT r2:GTSSXDSD r3:GSSXGTXS r4:TTGCXGDD r5:STGCDTGS r6:CSTTDGTD
#080 Lv07 T07 [bounty_draft] reply={"p":2} -> pick 2 | tok=719p(384c)+5o 442ms
#081 Lv08 T01 [combat] reply={"m":6} -> move 6 | tok=945p(384c)+5o 462ms
  r0:SGDSSCXX r1:TGXSXCDG r2:TDGGDXSX r3:GSXDGTCD r4:CGDTTDST r5:STSTTGCG r6:CCGCSTGG
#082 Lv08 T02 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=986p(384c)+9o 418ms
  r0:SGDSDTDG r1:TGDCSDXX r2:TDXDXDDG r3:GSGTXXSX r4:CGXSTCCD r5:STSGTSST r6:CCGCSDCG
```

</details>
