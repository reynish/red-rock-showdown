# Game 15 · DEPUTY (Balanced) — DEFEAT @ LV 8

- **Agent:** `DEPUTY` (Balanced persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 8** (`defeat`, Level `8/15`, Stage `2`)
- **Final Hero:** LV `8` | HP `0/180` | SHD `0` | ATK `36` | Mult `1.45x`
- **Final Powers (2/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] QUICK DRAW` (T2 star, 10g)
- **Bounties Picked (6):** `iron_sights`, `iron_sights`, `bandolier_charge`, `bandolier_charge`, `iron_sights`, `bandolier_charge`
- **Combat Telemetry:** `90` swaps | `33` extra turns | `1433` dmg dealt | `361` dmg taken
- **LLM Usage & Timing:** `97` decisions (`0` fallbacks) | Prompt `81,574` tok (Cached `37,376` tok, `45.8%`) | Completion `725` tok | Total `82,299` tok | `44.71s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 9` — (2,5-3,5) 5S +TURN | +1 EXTRA TURN |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 68/68hp | `move 12` — (5,2-5,3) 5C +TURN | +1 EXTRA TURN |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 68/68hp | `move 9` — (5,0-5,1) 3S | Took 10 dmg |
| 4 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 68/68hp | `move 6` — (4,1-5,1) 3S | (4,1-5,1) 3S |
| 5 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 68/68hp | `move 0` — (0,7-1,7) 3D+3C | Took 10 dmg |
| 6 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 68/68hp | `move 4` — (4,1-5,1) 3D | (4,1-5,1) 3D |
| 7 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 68/68hp | `move 1` — (0,3-1,3) 4X ~26dmg +TURN | Dealt 26 dmg; +1 EXTRA TURN |
| 8 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 42/68hp | `tmove 0 1` — (0,3-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg |
| 9 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 12/68hp | `move 3` — (4,5-4,6) 4S +TURN | +1 EXTRA TURN |
| 10 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 12/68hp | `tmove 0 7` — (5,4-6,4) 3D+3C | Took 10 dmg |
| 11 | 1 | `combat` | 150/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 12/68hp | `tmove 0 0` — (0,4-1,4) 3X ~18dmg | Dealt 12 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 12 | 1 | `bounty_draft` | 150/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 2 (HP 150->180) |
| 13 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 6` — (3,3-4,3) 4S +TURN | +1 EXTRA TURN |
| 14 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 7` — (4,1-4,2) 4X ~32dmg +TURN | Dealt 32 dmg; +1 EXTRA TURN |
| 15 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 55/87hp | `move 4` — (1,4-2,4) 3G+4T +TURN +3gold | +1 EXTRA TURN |
| 16 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 55/87hp | `tmove 0 7` — (5,5-6,5) 3X ~22dmg | Dealt 22 dmg |
| 17 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 33/87hp | `tmove 0 1` — (3,0-4,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 33 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 18 | 2 | `bounty_draft` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 3 (HP 180->180) |
| 19 | 3 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 6` — (2,2-3,2) 5T +TURN | +1 EXTRA TURN |
| 20 | 3 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 8` — (5,5-6,5) 3S | (5,5-6,5) 3S |
| 21 | 3 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 1` — (1,5-2,5) 3X ~26dmg | Dealt 26 dmg; +1 EXTRA TURN |
| 22 | 3 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 51/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 7` — (3,5-3,6) 4G +TURN +4gold | +1 EXTRA TURN |
| 23 | 3 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 51/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 9` — (4,4-5,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 43 dmg |
| 24 | 3 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 8/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 6` — (2,4-2,5) 5S +TURN | +1 EXTRA TURN |
| 25 | 3 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 8/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (2,1-3,1) 3T | (2,1-3,1) 3T |
| 26 | 3 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 8/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (2,2-2,3) 3S | Took 22 dmg |
| 27 | 3 | `combat` | 158/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 8/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 2` — (1,2-2,2) 4S +TURN | +1 EXTRA TURN |
| 28 | 3 | `combat` | 158/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 8/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 5` — (2,0-2,1) 4X ~38dmg+3T +TURN | Dealt 8 dmg; KO'd DUST DRIFTER; +1 EXTRA TURN |
| 29 | 3 | `combat` | 158/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 77/77hp | `move 2` — (1,2-1,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 30 | 3 | `combat` | 158/180hp 26atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (2,4-3,4) 3C | Took 27 dmg |
| 31 | 3 | `combat` | 131/180hp 26atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 5` — (2,3-3,3) 4D +TURN | +1 EXTRA TURN |
| 32 | 3 | `combat` | 131/180hp 26atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 3` — (1,0-1,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 43 dmg; Took 11 dmg |
| 33 | 3 | `combat` | 120/180hp 26atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 34/77hp | `move 11` — (3,1-4,1) 5S +TURN | +1 EXTRA TURN |
| 34 | 3 | `combat` | 120/180hp 26atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 34/77hp | `tmove 1 4` — (3,0-3,1) 3X ~26dmg | Dealt 26 dmg; Took 11 dmg |
| 35 | 3 | `combat` | 109/180hp 26atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 8/77hp | `tmove 1 3` — (2,3-3,3) 3X ~26dmg | Dealt 8 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 36 | 3 | `bounty_draft` | 109/180hp 26atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 4 (HP 109->154) |
| 37 | 4 | `combat` | 154/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 8` — (4,5-4,6) 4X ~41dmg +TURN | Dealt 41 dmg; +1 EXTRA TURN |
| 38 | 4 | `combat` | 154/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 57/98hp · [1]DUST DRIFTER 81/81hp | `move 2` — (0,2-1,2) 3G+4T +TURN +3gold | Dealt 34 dmg; +1 EXTRA TURN |
| 39 | 4 | `combat` | 154/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 23/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 5` — (5,2-6,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 23 dmg; KO'd CATTLE RUSTLER |
| 40 | 4 | `combat` | 154/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 0` — (2,0-3,0) 3D | (2,0-3,0) 3D |
| 41 | 4 | `combat` | 154/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 8` — (4,5-4,6) 3D | (4,5-4,6) 3D |
| 42 | 4 | `combat` | 154/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 0` — (0,4-1,4) 3T | Took 11 dmg |
| 43 | 4 | `combat` | 143/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 8` — (4,6-5,6) 3G +3gold | Took 11 dmg |
| 44 | 4 | `combat` | 132/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 81/81hp | `move 10` — (5,5-6,5) 3S | (5,5-6,5) 3S |
| 45 | 4 | `combat` | 132/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 81/81hp | `move 3` — (1,2-2,2) 3G+3T FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 81 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 46 | 4 | `bounty_draft` | 132/180hp 28atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 5 (HP 132->177) |
| 47 | 5 | `combat` | 177/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 0` — [target 1] (0,0-1,0) 3X ~30dmg | Targeted [1] CATTLE RUSTLER; Dealt 30 dmg |
| 48 | 5 | `combat` | 177/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 73/103hp | `tmove 1 3` — (3,3-4,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 49 | 5 | `combat` | 177/180hp 30atk · [0]SNAP SHOT(T1 4/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 73/103hp | `tmove 1 1` — (0,3-1,3) 4T +TURN | +1 EXTRA TURN |
| 50 | 5 | `combat` | 177/180hp 30atk · [0]SNAP SHOT(T1 4/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 73/103hp | `tmove 1 4` — (4,4-4,5) 3X ~30dmg | Dealt 30 dmg; Took 14 dmg |
| 51 | 5 | `combat` | 163/180hp 30atk · [0]SNAP SHOT(T1 4/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 43/103hp | `tmove 1 8` — (5,4-5,5) 4S +TURN | +1 EXTRA TURN |
| 52 | 5 | `combat` | 163/180hp 30atk · [0]SNAP SHOT(T1 4/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 43/103hp | `tmove 1 0` — (0,2-1,2) 3X ~30dmg | Dealt 30 dmg; Took 14 dmg |
| 53 | 5 | `combat` | 149/180hp 30atk · [0]SNAP SHOT(T1 4/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 13/103hp | `tmove 1 1` — (1,4-2,4) 3X ~30dmg | Dealt 13 dmg; KO'd CATTLE RUSTLER |
| 54 | 5 | `combat` | 149/180hp 30atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 141/141hp | `move 1` — (1,5-2,5) 3X ~30dmg | Dealt 30 dmg |
| 55 | 5 | `combat` | 149/180hp 30atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 111/141hp | `move 6` — (4,2-4,3) 4D +TURN | +1 EXTRA TURN |
| 56 | 5 | `combat` | 149/180hp 30atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 111/141hp | `move 16` — (6,0-6,1) 3D | (6,0-6,1) 3D |
| 57 | 5 | `combat` | 149/180hp 30atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 111/141hp | `move 7` — (4,4-5,4) 5T +TURN | +1 EXTRA TURN |
| 58 | 5 | `combat` | 149/180hp 30atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 111/141hp | `move 6` — (4,4-5,4) 4S +TURN | +1 EXTRA TURN |
| 59 | 5 | `combat` | 149/180hp 30atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 111/141hp | `move 0` — (2,1-2,2) 3T | (2,1-2,2) 3T |
| 60 | 5 | `combat` | 149/180hp 30atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 111/141hp | `move 0` — (1,4-2,4) 3X ~30dmg | Dealt 30 dmg |
| 61 | 5 | `combat` | 149/180hp 30atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 81/141hp | `tmove 0 5` — (2,3-3,3) 5T +TURN | +1 EXTRA TURN |
| 62 | 5 | `combat` | 149/180hp 30atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 81/141hp | `tmove 0 6` — (4,1-4,2) 3X ~30dmg | Dealt 30 dmg |
| 63 | 5 | `combat` | 149/180hp 30atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 51/141hp | `tmove 0 7` — (3,6-4,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 51 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 64 | 5 | `power_draft` | 149/180hp 30atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 2` — Drafted QUICK DRAW (T2 star) | Drafted QUICK DRAW (T2 star); Started Lv 6 (HP 149->180) |
| 65 | 6 | `combat` | 180/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 3` — (1,1-2,1) 4X ~44dmg +TURN | Dealt 44 dmg; +1 EXTRA TURN |
| 66 | 6 | `combat` | 180/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | [0]*DUST OUTLAW 69/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 11` — (4,2-4,3) 4X ~44dmg+3G +TURN +3gold | Dealt 44 dmg; +1 EXTRA TURN |
| 67 | 6 | `combat` | 180/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 3/10) | [0]*DUST OUTLAW 25/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 4` — (2,2-3,2) 3X ~30dmg | Dealt 25 dmg; KO'd DUST OUTLAW |
| 68 | 6 | `combat` | 180/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 3/10) | [1]*DUST DRIFTER 90/90hp | `move 1` — (3,4-4,4) 3S +3star | (3,4-4,4) 3S +3star |
| 69 | 6 | `combat` | 180/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 6/10) | [1]*DUST DRIFTER 90/90hp | `tmove 1 0` — (0,7-1,7) 3C | (0,7-1,7) 3C |
| 70 | 6 | `combat` | 180/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 6/10) | [1]*DUST DRIFTER 90/90hp | `tmove 1 3` — (2,3-2,4) 3X ~30dmg | Dealt 30 dmg |
| 71 | 6 | `combat` | 180/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 6/10) | [1]*DUST DRIFTER 60/90hp | `tmove 1 1` — (1,6-2,6) 3X ~30dmg | Dealt 30 dmg |
| 72 | 6 | `combat` | 180/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 6/10) | [1]*DUST DRIFTER 30/90hp | `tmove 1 4` — (3,5-4,5) 3S +3star | (3,5-4,5) 3S +3star |
| 73 | 6 | `combat` | 180/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 9/10) | [1]*DUST DRIFTER 30/90hp | `tmove 1 0` — (0,5-1,5) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 30 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 74 | 6 | `bounty_draft` | 180/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 2/10) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 7 (HP 180->180) |
| 75 | 7 | `combat` | 180/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 3` — (1,6-2,6) 3X ~34dmg+3D | Dealt 34 dmg; +1 EXTRA TURN |
| 76 | 7 | `combat` | 180/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | [0]*RATTLER BANDIT 94/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 4` — (2,5-2,6) 3X ~34dmg+3T | Dealt 34 dmg |
| 77 | 7 | `combat` | 180/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | [0]*RATTLER BANDIT 60/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 1` — (1,3-2,3) 4S +TURN +4star | +1 EXTRA TURN |
| 78 | 7 | `combat` | 180/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 7/10) | [0]*RATTLER BANDIT 60/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 7` — (4,5-4,6) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 60 dmg; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 79 | 7 | `combat` | 180/180hp 34atk · [0]SNAP SHOT(T1 5/6), [1]QUICK DRAW(T2 0/10) | [1]*DUST OUTLAW 118/118hp (0/9) | `tmove 1 8` — (5,6-5,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 73 dmg; Took 15 dmg |
| 80 | 7 | `combat` | 165/180hp 34atk · [0]SNAP SHOT(T1 2/6), [1]QUICK DRAW(T2 0/10) | [1]*DUST OUTLAW 45/118hp (0/9) | `tmove 1 5` — (2,4-2,5) 3S +3star | (2,4-2,5) 3S +3star |
| 81 | 7 | `combat` | 165/180hp 34atk · [0]SNAP SHOT(T1 2/6), [1]QUICK DRAW(T2 3/10) | [1]*DUST OUTLAW 45/118hp (3/9) | `move 6` — (3,0-4,0) 3S +3star | Took 15 dmg |
| 82 | 7 | `combat` | 150/180hp 34atk · [0]SNAP SHOT(T1 2/6), [1]QUICK DRAW(T2 6/10) | [1]*DUST OUTLAW 45/118hp (3/9) | `tmove 1 0` — (0,0-1,0) 3X ~34dmg | Dealt 34 dmg |
| 83 | 7 | `combat` | 150/180hp 34atk · [0]SNAP SHOT(T1 2/6), [1]QUICK DRAW(T2 6/10) | [1]*DUST OUTLAW 11/118hp (3/9) | `tmove 1 0` — (1,6-1,7) 3D | (1,6-1,7) 3D |
| 84 | 7 | `combat` | 150/180hp 34atk · [0]SNAP SHOT(T1 2/6), [1]QUICK DRAW(T2 6/10) | [1]*DUST OUTLAW 11/118hp (3/9) | `tmove 1 0` — (1,5-1,6) 3X ~34dmg | Dealt 11 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 85 | 7 | `bounty_draft` | 150/180hp 34atk · [0]SNAP SHOT(T1 2/6), [1]QUICK DRAW(T2 6/10) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 8 (HP 150->180) |
| 86 | 8 | `combat` | 180/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 5` — (2,5-3,5) 3S +3star | (2,5-3,5) 3S +3star |
| 87 | 8 | `combat` | 180/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 1` — (1,6-1,7) 3T | (1,6-1,7) 3T |
| 88 | 8 | `combat` | 180/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | [0]*DYNAMITE KID 140/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 0` — (0,6-0,7) 3X ~36dmg | Dealt 36 dmg |
| 89 | 8 | `combat` | 180/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | [0]*DYNAMITE KID 104/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 2` — (1,5-1,6) 4G +TURN +4gold | Dealt 63 dmg; +1 EXTRA TURN |
| 90 | 8 | `combat` | 180/180hp 36atk · [0]SNAP SHOT(T1 4/6), [1]QUICK DRAW(T2 3/10) | [0]*DYNAMITE KID 41/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 6` — (3,6-3,7) 5C +TURN | +1 EXTRA TURN |
| 91 | 8 | `combat` | 180/180hp 36atk · [0]SNAP SHOT(T1 4/6), [1]QUICK DRAW(T2 3/10) | [0]*DYNAMITE KID 41/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 1` — (1,3-1,4) 3S +3star | Enemy cast DYNAMITE KID: TNT TOSS, DUST OUTLAW: SIX-SHOOTER; Took 76 dmg |
| 92 | 8 | `combat` | 104/180hp 36atk · [0]SNAP SHOT(T1 4/6), [1]QUICK DRAW(T2 6/10) | [0]*DYNAMITE KID 41/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 4` — (3,2-3,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 41 dmg; KO'd DYNAMITE KID; Took 16 dmg |
| 93 | 8 | `combat` | 88/180hp 36atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 6/10) | [1]*DUST OUTLAW 124/124hp (0/9) | `tmove 1 8` — (4,3-4,4) 3S+3C +3star | Cast QUICK DRAW; Dealt 76 dmg; +1 EXTRA TURN |
| 94 | 8 | `combat` | 88/180hp 36atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 2/10) | [1]*DUST OUTLAW 48/124hp (0/9) | `tmove 1 0` — (0,2-1,2) 3X ~36dmg | Dealt 36 dmg |
| 95 | 8 | `combat` | 88/180hp 36atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 2/10) | [1]*DUST OUTLAW 12/124hp (3/9) | `tmove 1 0` — (1,5-1,6) 3T | Took 16 dmg |
| 96 | 8 | `combat` | 72/180hp 36atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 2/10) | [1]*DUST OUTLAW 12/124hp (3/9) | `tmove 1 2` — (3,0-3,1) 3D | Took 32 dmg |
| 97 | 8 | `combat` | 40/180hp 36atk · [0]SNAP SHOT(T1 4/6), [1]QUICK DRAW(T2 2/10) | [1]*DUST OUTLAW 12/124hp (7/9) | `tmove 1 2` — (3,5-4,5) 3T | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 40 dmg; Defeated on Lv 8 |

<details>
<summary>Board States & Raw JSON Replies by Turn (97 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":9} -> move 9 | tok=995p(384c)+5o 404ms
  r0:TDSXGSCT r1:GDCSGSST r2:GCCSCCSS r3:SSGDXSTC r4:XGCCDXSC r5:SDCSCCDG r6:GTGCDGCG
#002 Lv01 T02 [combat] reply={"m":12} -> move 12 | tok=944p(384c)+5o 503ms
  r0:TDSXSDXD r1:GDCSGSCT r2:GCCSCTST r3:SSGDXDTC r4:XGCCDXSC r5:SDCSCCDG r6:GTGCDGCG
#003 Lv01 T03 [combat] reply={"m":9} -> move 9 | tok=833p(384c)+5o 483ms
  r0:TDSDCGXD r1:GDCCSDCT r2:GCCDGSST r3:SSGXCTTC r4:XGCSXDSC r5:SDSSDXDG r6:GTGDDGCG
#004 Lv01 T04 [combat] reply={"m":6} -> move 6 | tok=813p(384c)+5o 504ms
  r0:TSCDTCDC r1:GTSCDXCD r2:GDCGCGXT r3:SDXDXSCC r4:XSDDCDTC r5:DCSSGTSG r6:GTCDDGCG
#005 Lv01 T05 [combat] reply={"m":0} -> move 0 | tok=820p(384c)+5o 488ms
  r0:TTGXGDDC r1:GSCSTCCD r2:GTSTDXXT r3:SDCSCGCC r4:XDXTXSTC r5:DCDGCDSG r6:GTCCDTCG
#006 Lv01 T06 [combat] reply={"m":4} -> move 4 | tok=815p(384c)+5o 400ms
  r0:TTGXXCDD r1:GSCSGTSC r2:GTSTDXST r3:SDCSCGCC r4:XDXTXSTC r5:DCDGCDSG r6:GTCCDTCG
#007 Lv01 T07 [combat] reply={"m":1} -> move 1 | tok=812p(384c)+5o 371ms
  r0:DXXSXCDD r1:TTGXGTSC r2:GSCTDXST r3:GTSSCGCC r4:SDCTXSTC r5:XCXGCDSG r6:GTCCDTCG
#008 Lv01 T08 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=808p(384c)+9o 508ms
  r0:DDTGSCDD r1:TTGSGTSC r2:GSCTDXST r3:GTSSCGCC r4:SDCTXSTC r5:XCXGCDSG r6:GTCCDTCG
#009 Lv01 T09 [combat] reply={"m":3} -> move 3 | tok=803p(384c)+5o 492ms
  r0:SGCDSXSS r1:DDGSSCDD r2:GSCTDTSC r3:GTSSGXST r4:SDCTXSTC r5:XCXGCDSG r6:GTCCDTCG
#010 Lv01 T10 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=806p(384c)+9o 390ms
  r0:SGCDSXGS r1:DDGSSCCD r2:GSCTDTGC r3:GTSSGXTT r4:SDCTXTSC r5:XCXGCDDG r6:GTCCDTCG
#011 Lv01 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=779p(384c)+9o 516ms
  r0:TSDXXTXD r1:CXDGTDTS r2:SSCTXSGD r3:GTCGXDGT r4:SDSTSGXC r5:XCCSDCSG r6:GTGTGSCG
#012 Lv01 T11 [bounty_draft] reply={"p":2} -> pick 2 | tok=653p(384c)+5o 382ms
#013 Lv02 T01 [combat] reply={"m":6} -> move 6 | tok=860p(384c)+5o 503ms
  r0:XSSTGXXG r1:GSXDTTSD r2:GDXCTGGD r3:TSSDSCSC r4:GXSSGTCG r5:TGXXCTXX r6:CCDSGXGD
#014 Lv02 T02 [combat] reply={"m":7} -> move 7 | tok=891p(384c)+5o 408ms
  r0:XTTGDXXG r1:GSSTGTSD r2:GSXDTGGD r3:TDXCTCSC r4:GXSDGTCG r5:TGXXCTXX r6:CCDSGXGD
#015 Lv02 T03 [combat] reply={"m":4} -> move 4 | tok=865p(384c)+5o 412ms
  r0:XTSGDXXG r1:GSTTGTSD r2:GSXDTGGD r3:TDXCTCSC r4:GSTDGTCG r5:TGSXCTXX r6:CCDSGXGD
#016 Lv02 T04 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=811p(384c)+9o 486ms
  r0:XTSDGTDG r1:GSSGGCXD r2:GSXDDXSD r3:TDXCTCSC r4:GSTDGTCG r5:TGSXCTXX r6:CCDSGXGD
#017 Lv02 T05 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=745p(384c)+9o 385ms
  r0:XDTDGDXS r1:GSSGGTDG r2:GGXDDCXD r3:TDXCTXSD r4:GSTDGCSC r5:TGSXCTCG r6:CCDSGTGD
#018 Lv02 T05 [bounty_draft] reply={"p":1} -> pick 1 | tok=662p(384c)+5o 505ms
#019 Lv03 T01 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=946p(512c)+9o 388ms
  r0:CCTCSCCG r1:TXGCSGTD r2:XTTDGSXX r3:TTCTTGTD r4:GSDGTSDT r5:XXGSSCDS r6:DTTXXSTT
#020 Lv03 T02 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=836p(384c)+9o 499ms
  r0:SSTGCDDG r1:CCTCSGTD r2:TXGCSSXX r3:XTCDGGTD r4:GSDGTSDT r5:XXGSSCDS r6:DTTXXSTT
#021 Lv03 T03 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=812p(384c)+9o 499ms
  r0:SSTTCGTT r1:CCTGCXTG r2:TXGCSGXX r3:XTCCSSTD r4:GSDDGGDT r5:XXGGTSDS r6:DTTXXCTT
#022 Lv03 T04 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=911p(384c)+9o 494ms
  r0:SSCXGDGT r1:CCTGCGTT r2:TXGCSGCG r3:XTCCSSGD r4:GSDDGGDT r5:XXGGTSXS r6:DTTXXCTT
#023 Lv03 T05 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=854p(384c)+9o 394ms
  r0:SSCXGDGT r1:CCTGCCTT r2:TXGCSTCG r3:XTCCSDSD r4:GSDDGDDT r5:XXGGTSXS r6:DTTXXCTT
#024 Lv03 T06 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=889p(384c)+9o 508ms
  r0:XTDCSTDX r1:SSGXSSXG r2:TXTGGSTG r3:XTGCSCSD r4:GSCCSGDT r5:XXDDTSXS r6:DTTXXCTT
#025 Lv03 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=770p(384c)+9o 399ms
  r0:XTDCXTDX r1:SSGXTSXG r2:TXTGSGTG r3:XTGCDCSD r4:GSCCDGDT r5:XXDDCSXS r6:DTTXXCTT
#026 Lv03 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=743p(384c)+9o 495ms
  r0:TSDCCTDX r1:XTDXDSXG r2:SSGSCGTG r3:XXGCXCSD r4:GSCXTGDT r5:XXDGSSXS r6:DTTXXCTT
#027 Lv03 T09 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=775p(384c)+9o 491ms
  r0:TXCGSTDX r1:SSCSDSXG r2:XTSGCGTG r3:XXGCXCSD r4:TSCXTGDT r5:GXDGSSXS r6:DTTXXCTT
#028 Lv03 T10 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=905p(384c)+9o 502ms
  r0:TXGCSTDX r1:TXXGDSXG r2:XTGGCGTG r3:XXGCXCSD r4:TSCXTGDT r5:GXDGSSXS r6:DTTXXCTT
#029 Lv03 T11 [combat] reply={"m":2} -> move 2 | tok=830p(384c)+5o 503ms
  r0:DXGCSTDX r1:GSXGDSXG r2:GDGGCGTG r3:XXGCXCSD r4:TSCXTGDT r5:GXDGSSXS r6:DTTXXCTT
#030 Lv03 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=717p(384c)+9o 485ms
  r0:DXGCSTDX r1:GSDXDSXG r2:GDDGCGTG r3:XXSCXCSD r4:TSCXTGDT r5:GXDGSSXS r6:DTTXXCTT
#031 Lv03 T13 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=804p(384c)+9o 402ms
  r0:DXGTTSXX r1:GSDTSTDG r2:GDDSDSTG r3:XXSDGGSD r4:TSCCTGDT r5:GXDGSSXS r6:DTTXXCTT
#032 Lv03 T14 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=889p(384c)+9o 500ms
  r0:DXSXXDXX r1:GXGGTSDG r2:GSDTSSTG r3:XXSSGGSD r4:TSCCTGDT r5:GXDGSSXS r6:DTTXXCTT
#033 Lv03 T15 [combat] reply={"m":11} -> move 11 | tok=905p(384c)+5o 385ms
  r0:SGGXXDXX r1:DSDSTSDG r2:GSDTSSTG r3:XXSSGGSD r4:TSCCTGDT r5:GXDGSSXS r6:DTTXXCTT
#034 Lv03 T16 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=813p(384c)+9o 384ms
  r0:SXDDCSXX r1:DTGDXDDG r2:GTDXTSTG r3:XGDTGGSD r4:TXCCTGDT r5:GXDGSSXS r6:DTTXXCTT
#035 Lv03 T17 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=794p(384c)+9o 395ms
  r0:CSTSDSXX r1:STGSCDDG r2:DTXDXSTG r3:GCDXTGSD r4:TGDTGGDT r5:GXCCTSXS r6:DXDGSCTT
#036 Lv03 T17 [bounty_draft] reply={"p":2} -> pick 2 | tok=661p(384c)+5o 427ms
#037 Lv04 T01 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=881p(384c)+9o 399ms
  r0:XTGDGDCT r1:CSGCSSGX r2:DCCSSGDG r3:SGDDCCXS r4:CXXSDXDD r5:GGDSTTXT r6:STGDCSXX
#038 Lv04 T02 [combat] reply={"m":2} -> move 2 | tok=917p(384c)+5o 514ms
  r0:XGTGXGCC r1:CTGTTGST r2:DSGDTTDX r3:SGDDGDDG r4:CXXSSGSS r5:GGDSTTGT r6:STGDCSDX
#039 Lv04 T03 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=813p(384c)+9o 487ms
  r0:SXSSDGCC r1:CDSCXGST r2:DSGCTTDX r3:SGDTGDDG r4:CXXSSGSS r5:GGDSTTGT r6:STGDCSDX
#040 Lv04 T04 [combat] reply={"m":0} -> move 0 | tok=776p(384c)+5o 532ms
  r0:XXTTDGCC r1:SXDCXGST r2:CDDCTTDX r3:DSGTGDDG r4:SGDSSGSS r5:CXXSTTGT r6:STDDCSDX
#041 Lv04 T05 [combat] reply={"m":8} -> move 8 | tok=848p(384c)+5o 432ms
  r0:CGDGGTCC r1:XXTTDGST r2:SXDCXGDX r3:CSGCTTDG r4:SGDTGDGS r5:CXXSTTGT r6:STDDCSDX
#042 Lv04 T06 [combat] reply={"m":0} -> move 0 | tok=823p(384c)+5o 574ms
  r0:CGDXTXDC r1:XXTTDGTT r2:SXDCTCCX r3:CSGCXCCG r4:SGDTGGSS r5:CXXSTTGT r6:STDDCSDX
#043 Lv04 T07 [combat] reply={"m":8} -> move 8 | tok=840p(384c)+5o 432ms
  r0:XDDCCXDC r1:CGGDDGTT r2:SXDCTCCX r3:CSGCXCCG r4:SGDTGGSS r5:CXXSTTGT r6:STDDCSDX
#044 Lv04 T08 [combat] reply={"m":10} -> move 10 | tok=864p(384c)+5o 402ms
  r0:XCDTGSSC r1:CGTSTDDT r2:SGGTDXTX r3:CXDCDGCG r4:SSGCTCCS r5:CGDTSCST r6:STDDCSDX
#045 Lv04 T09 [combat] reply={"m":3} -> move 3 | tok=894p(384c)+5o 475ms
  r0:XCDTXDCC r1:CGTGXCDT r2:SGGTTDDX r3:CXDCDXTG r4:SSGCDGCS r5:CGDTTCCT r6:STDDCCDX
#046 Lv04 T09 [bounty_draft] reply={"p":1} -> pick 1 | tok=662p(384c)+5o 419ms
#047 Lv05 T01 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=799p(384c)+9o 387ms
  r0:CXXDTSDS r1:XSGGSDCX r2:DDXCXGCX r3:GTSDGGDC r4:DSTGSXTS r5:DSTDXTGC r6:GXSXDSGX
#048 Lv05 T02 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=856p(384c)+9o 511ms
  r0:DDTDTSDS r1:CTCGSDCX r2:DXDCXGCX r3:GXGDGGDC r4:DSGGSXTS r5:DDXDXTGC r6:GXSXDSGX
#049 Lv05 T03 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=900p(384c)+9o 480ms
  r0:DDTTXGDS r1:CTTDTSCX r2:DXCGSDCX r3:GXDCXGDC r4:DSGDSXTS r5:DDXDXTGC r6:GXSXDSGX
#050 Lv05 T04 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=852p(384c)+9o 433ms
  r0:DGXTGGDS r1:CDTDXSCX r2:DXCGSDCX r3:GXDCXGDC r4:DSGDSXTS r5:DDXDXTGC r6:GXSXDSGX
#051 Lv05 T05 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=897p(384c)+9o 577ms
  r0:DXTXCSDS r1:CGXDXTCX r2:DDTDSGCX r3:GXCTXSDC r4:DXDCXSTS r5:DSGDSTGC r6:GDSDDSGX
#052 Lv05 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=884p(384c)+9o 384ms
  r0:DXTXCXDS r1:CGXDXSCX r2:DDTDSTCX r3:GXCTXDDC r4:DXDCXSTS r5:DSGDTTGC r6:GDSDDGGX
#053 Lv05 T07 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=809p(384c)+9o 497ms
  r0:TTSSCXDS r1:DXTCXSCX r2:CDXDSTCX r3:GSCTXDDC r4:DGDCXSTS r5:DSGDTTGC r6:GDSDDGGX
#054 Lv05 T08 [combat] reply={"m":1} -> move 1 | tok=842p(384c)+5o 397ms
  r0:TTSSCXTG r1:DXTCDXDS r2:CDXDSSXX r3:GSCTCTDX r4:DGDCSSTS r5:DSGDTTGC r6:GDSDDGGX
#055 Lv05 T09 [combat] reply={"m":6} -> move 6 | tok=883p(384c)+5o 401ms
  r0:TTDDSSTS r1:DXSSCXTG r2:CDTCDSDS r3:GSXDSTDX r4:DGDTSSTS r5:DSGDTTGC r6:GDSDDGGX
#056 Lv05 T10 [combat] reply={"m":16} -> move 16 | tok=944p(384c)+5o 380ms
  r0:TTDCSSTS r1:DXSSCXTG r2:CDTTDSDS r3:GSXSSTDX r4:DGTDSSTS r5:DSGSTTGC r6:GDSCDGGX
#057 Lv05 T11 [combat] reply={"m":7} -> move 7 | tok=828p(384c)+5o 414ms
  r0:DXCTTGTS r1:STDTSSTG r2:DTDCCXDS r3:CXSSDSDX r4:TDTTSTTS r5:DSXDTTGC r6:CGTCDGGX
#058 Lv05 T12 [combat] reply={"m":6} -> move 6 | tok=811p(384c)+5o 418ms
  r0:DXCCXDDS r1:STCTTGTG r2:DTDTSSTS r3:CXDCCXDX r4:TDSSDSDS r5:DSXDSTGC r6:CGTCDGGX
#059 Lv05 T13 [combat] reply={"m":0} -> move 0 | tok=781p(384c)+5o 468ms
  r0:DXGDSXDS r1:STCCXDTG r2:DTCTTGTS r3:CXDTSSDX r4:TDDCCXDS r5:DSXDDTGC r6:CGTCDGGX
#060 Lv05 T14 [combat] reply={"m":0} -> move 0 | tok=796p(384c)+5o 407ms
  r0:DCSTGSGS r1:SXXTSXXG r2:DTGDXGTS r3:CXDTSSDX r4:TDDCCXDS r5:DSXDDTGC r6:CGTCDGGX
#061 Lv05 T15 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=831p(384c)+9o 415ms
  r0:DCSTCTXG r1:SXTTDXDS r2:DTTDSSTS r3:CXSTSSDX r4:TDXCCXDS r5:DSGXDTGC r6:CGTCDGGX
#062 Lv05 T16 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=800p(384c)+9o 478ms
  r0:SSXCCTXG r1:SCSTDXDS r2:DXTCSSTS r3:CXSDSSDX r4:TDXCCXDS r5:DSGXDTGC r6:CGTCDGGX
#063 Lv05 T17 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=853p(384c)+9o 516ms
  r0:TCTCTDXG r1:SXXTCTTS r2:DXTCDXCT r3:CSSDSSGX r4:TCDCCXXS r5:DSGXDTGC r6:CGTCDGGX
#064 Lv05 T17 [power_draft] reply={"p":2} -> pick 2 | tok=693p(384c)+5o 483ms
#065 Lv06 T01 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=1013p(384c)+9o 491ms
  r0:GDCCGCTT r1:XGXXTDDC r2:DXCDCSCX r3:XDCXSTSD r4:DTSXGGSD r5:XDXCTTDC r6:CGXDTSTD
#066 Lv06 T02 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=1047p(384c)+9o 409ms
  r0:DSXTGCTT r1:GDXCTDDC r2:DGDDCSCX r3:XDXXSTSD r4:DTGXGGSD r5:XDXCTTDC r6:CGXDTSTD
#067 Lv06 T03 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=1026p(384c)+9o 484ms
  r0:DSTSCSTT r1:GDSTGCDC r2:DGXCTDCX r3:XDCDCSSD r4:DTXXSTSD r5:XDXCTTDC r6:CGDDTSTD
#068 Lv06 T04 [combat] reply={"m":1} -> move 1 | tok=853p(384c)+5o 475ms
  r0:XGXSCSTT r1:DSGTGCDD r2:GDXCTDCX r3:XGTDCSST r4:DTSXSTST r5:XDCCTTCC r6:CGDDTSTX
#069 Lv06 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=834p(384c)+9o 391ms
  r0:XSGDTCCD r1:DGDXSXTC r2:GSXCCSXD r3:XDGDTCDX r4:DGXCTXCT r5:XDSXDTST r6:CGDDGSTX
#070 Lv06 T06 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=936p(384c)+9o 407ms
  r0:XSGDCXGS r1:DGDDTDTD r2:GSXXSXXD r3:XDGDTSDX r4:DGXCTXCT r5:XDSXDTST r6:CGDDGSTX
#071 Lv06 T07 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=856p(384c)+9o 419ms
  r0:XSGDTSGS r1:DGDDCSXS r2:GSXSXXGD r3:XDGDGDTD r4:DGXCCSDX r5:XDSXDXCT r6:CGDDGSSX
#072 Lv06 T08 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=842p(384c)+9o 470ms
  r0:XSGDTDSS r1:DGDDTSGT r2:GSXSCSGG r3:XDGDGDTS r4:DGXCCSXS r5:XDSXDXCT r6:CGDDGSSX
#073 Lv06 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=837p(384c)+9o 488ms
  r0:XGGDTDSS r1:DXDDTSGT r2:GSXSCCGG r3:XSGDGDTS r4:GGXCCDXS r5:XSSXDXCT r6:CGDDGSSX
#074 Lv06 T09 [bounty_draft] reply={"p":0} -> pick 0 | tok=680p(384c)+5o 501ms
#075 Lv07 T01 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=875p(384c)+9o 414ms
  r0:DDCGDTXS r1:TSXSCDXD r2:XSSTXXDS r3:XDTXDCTS r4:STXDTCTC r5:DDSGXSXC r6:TXTXSGCG
#076 Lv07 T02 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=839p(384c)+9o 499ms
  r0:DDCGDXTS r1:TSXSDXSD r2:XSSTCTXG r3:XDTXDCTD r4:STXDTCTG r5:DDSGXSXD r6:TXTXSGCG
#077 Lv07 T03 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=854p(384c)+9o 517ms
  r0:DDCGDSCS r1:TSXSDTGD r2:XSSTSXTG r3:XDTXDSTD r4:STXDTGSG r5:DDSGXSXD r6:TXTXSGCG
#078 Lv07 T04 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=885p(384c)+9o 585ms
  r0:DDSCTSCS r1:TDCGSTGD r2:XSXTTXTG r3:XDTXDSTD r4:STXDTGSG r5:DDSGXSXD r6:TXTXSGCG
#079 Lv07 T05 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=895p(384c)+9o 476ms
  r0:DDSCDXGT r1:TDCGTCGS r2:XSXTSCCD r3:XDTXTSTD r4:STXDDSTG r5:DDSGTTGD r6:TXTXSGCG
#080 Lv07 T06 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=876p(384c)+9o 376ms
  r0:DDXCDXGC r1:TDTGTCGD r2:XSXTSCCS r3:XDSTTSTT r4:STCDDSTS r5:DDSGTTDD r6:TXTXSGCD
#081 Lv07 T07 [combat] reply={"m":6} -> move 6 | tok=890p(384c)+5o 398ms
  r0:DXXCDXGC r1:TCTGTDGD r2:XTXTCSCS r3:XSSTTXTT r4:STCDDCTS r5:DDSGTTDD r6:TXTXSGCD
#082 Lv07 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=851p(384c)+9o 601ms
  r0:XGTTDXGC r1:DXXCTDGD r2:DCSGCSCS r3:CSXTTXTT r4:XSCDDCTS r5:DDSGTTDD r6:TXTXSGCD
#083 Lv07 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=833p(384c)+9o 400ms
  r0:CXTSTXGC r1:DGXCDDGD r2:DCSGCSCS r3:CSXTTXTT r4:XSCDDCTS r5:DDSGTTDD r6:TXTXSGCD
#084 Lv07 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=900p(384c)+9o 522ms
  r0:CXTCTDXG r1:DGXCTTXC r2:DCSGCXCC r3:CSXTTXTT r4:XSCDDCTS r5:DDSGTTDD r6:TXTXSGCD
#085 Lv07 T10 [bounty_draft] reply={"p":2} -> pick 2 | tok=688p(384c)+5o 462ms
#086 Lv08 T01 [combat] reply={"m":5} -> move 5 | tok=901p(384c)+5o 423ms
  r0:GGCSSDDC r1:XTGGTSXT r2:TSDGXSSD r3:DGXDCGGX r4:TSSCCSDC r5:TTDCXSTC r6:GCDSXTDX
#087 Lv08 T02 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=811p(384c)+9o 401ms
  r0:CGCSSGDC r1:CTGGTTXT r2:DSDGXGSD r3:GGXDCDGX r4:XSSCCSDC r5:DTDCXGTC r6:GCDSXTDX
#088 Lv08 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=849p(384c)+9o 396ms
  r0:CGTCXXCX r1:CTCSSTGC r2:DSDGXGDX r3:GGXDCDGX r4:XSSCCSDC r5:DTDCXGTC r6:GCDSXTDX
#089 Lv08 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=905p(384c)+9o 490ms
  r0:CGTCCGTC r1:CTCSSTGC r2:DSDGXGXX r3:GGXDCGCX r4:XSSCCSGC r5:DTDCXGTC r6:GCDSXTDX
#090 Lv08 T05 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=895p(384c)+9o 408ms
  r0:CGTCSGXS r1:CTCSCXTC r2:DSDGSGTC r3:GGXDCSCX r4:XSSCCSGC r5:DTDCXGTC r6:GCDSXTDX
#091 Lv08 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=847p(384c)+9o 385ms
  r0:CGTCSGXS r1:CTCSCXTS r2:DSDGSGTD r3:GGXDCSXG r4:XSSCCSGC r5:DTDCXGTS r6:GCDSXTDX
#092 Lv08 T07 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=893p(384c)+9o 439ms
  r0:CXDDGCXS r1:CTXDCXTS r2:DSTTXTTD r3:GGXGCTXG r4:XSSCSCGC r5:DTDCXGTS r6:GCDSXTDX
#093 Lv08 T08 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=886p(384c)+9o 456ms
  r0:XSXGCCXS r1:CXSDGXTS r2:CTDDCTTD r3:DSTTCTXG r4:XSSCSCGC r5:DTDCXGTS r6:GCDSXTDX
#094 Lv08 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=908p(384c)+9o 493ms
  r0:XXGGSCXS r1:CSXGCXTS r2:CXSDGTTD r3:DTDDCTXG r4:XSTTGCGC r5:DTDCXGTS r6:GCDSXTDX
#095 Lv08 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=805p(384c)+9o 426ms
  r0:XCCGSCXS r1:TSXGCXTS r2:GXXDGTTD r3:DTDDCTXG r4:XSGTGCGC r5:DTSCXGTS r6:GCTSXTDX
#096 Lv08 T11 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=792p(384c)+9o 475ms
  r0:XCCGSCGS r1:TSXGCSDS r2:GXXDGGDD r3:DTDDCCTG r4:XSGTGCGC r5:DTSCXGTS r6:GCTSXTDX
#097 Lv08 T12 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=826p(384c)+9o 498ms
  r0:GSCDCCGC r1:XGTGCXGS r2:TCDTXXDS r3:GSCGTSTG r4:TSXDXTGC r5:DTGTSXTS r6:GCTCCTDX
```

</details>
