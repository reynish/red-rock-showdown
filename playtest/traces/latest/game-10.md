# Game 10 — DEFEAT @ LV 10

- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 10** (`defeat`, Level `10/15`, Stage `2`)
- **Final Hero:** LV `10` | HP `0/180` | SHD `0` | ATK `44` | Mult `1.4x`
- **Final Powers (2/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] GATLING VOLLEY` (T3 tonic, 15g)
- **Bounties Picked (8):** `iron_sights`, `iron_sights`, `iron_sights`, `iron_sights`, `hollow_points`, `iron_sights`, `bandolier_charge`, `iron_sights`
- **Combat Telemetry:** `101` swaps | `24` extra turns | `1877` dmg dealt | `432` dmg taken
- **LLM Usage & Timing:** `110` decisions (`0` fallbacks) | Prompt `82,268` tok (Cached `28,928` tok, `35.2%`) | Completion `906` tok | Total `83,174` tok | `81.12s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `tmove 0 2` — (2,5-3,5) 3X ~18dmg | Dealt 18 dmg |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `tmove 0 8` — (5,6-6,6) 3X ~18dmg | Dealt 18 dmg; Took 10 dmg |
| 3 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 32/68hp | `tmove 0 10` — (3,6-3,7) 3X ~18dmg | Dealt 18 dmg |
| 4 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 14/68hp | `move 0` — (0,3-0,4) 3T | (0,3-0,4) 3T |
| 5 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 14/68hp | `tmove 0 0` — (1,3-1,4) 3S | (1,3-1,4) 3S |
| 6 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 14/68hp | `tmove 0 0` — (2,0-2,1) 3T | (2,0-2,1) 3T |
| 7 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 14/68hp | `tmove 0 0` — (1,5-1,6) 3T | (1,5-1,6) 3T |
| 8 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 14/68hp | `tmove 0 4` — (4,6-4,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 14 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 9 | 1 | `bounty_draft` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 2 (HP 170->180) |
| 10 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `tmove 0 1` — (0,4-1,4) 4C +TURN | +1 EXTRA TURN |
| 11 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `tmove 0 8` — (4,5-4,6) 3X ~22dmg+3S | Dealt 22 dmg |
| 12 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 65/87hp | `move 7` — (4,0-4,1) 3X ~22dmg | Dealt 22 dmg |
| 13 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 43/87hp | `move 1` — (0,1-0,2) 3D+3T | Took 11 dmg |
| 14 | 2 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 43/87hp | `move 11` — (6,3-6,4) 3C | (6,3-6,4) 3C |
| 15 | 2 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 43/87hp | `move 0` — (1,0-1,1) 3C | (1,0-1,1) 3C |
| 16 | 2 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 43/87hp | `tmove 0 0` — (1,2-1,3) 3G +3gold | Took 11 dmg |
| 17 | 2 | `combat` | 158/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 43/87hp | `tmove 0 5` — (3,7-4,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 36 dmg |
| 18 | 2 | `combat` | 158/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 7/87hp | `tmove 0 6` — (3,6-3,7) 3X ~22dmg | Dealt 7 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 19 | 2 | `bounty_draft` | 158/180hp 22atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 3 (HP 158->180) |
| 20 | 3 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 10` — (4,0-4,1) 3X ~26dmg | Dealt 26 dmg |
| 21 | 3 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 51/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 8` — (2,3-3,3) 5G+3S +TURN +5gold | +1 EXTRA TURN |
| 22 | 3 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 5/6) | [0]*DUST DRIFTER 51/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 4` — (2,2-3,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 43 dmg; Took 31 dmg |
| 23 | 3 | `combat` | 149/180hp 26atk · [0]SNAP SHOT(T1 2/6) | [0]*DUST DRIFTER 8/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 8` — (4,3-4,4) 5T +TURN | Dealt 8 dmg; KO'd DUST DRIFTER; +1 EXTRA TURN |
| 24 | 3 | `combat` | 149/180hp 26atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (0,2-0,3) 3X ~26dmg | Dealt 26 dmg |
| 25 | 3 | `combat` | 149/180hp 26atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 51/77hp | `tmove 1 1` — (0,4-1,4) 3X ~26dmg | Dealt 26 dmg |
| 26 | 3 | `combat` | 149/180hp 26atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 25/77hp | `move 6` — (3,4-4,4) 5G +TURN FIRE:SNAP_SHOT | Dealt 25 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 27 | 3 | `bounty_draft` | 149/180hp 26atk · [0]SNAP SHOT(T1 10/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 4 (HP 149->180) |
| 28 | 4 | `combat` | 180/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 8` — (2,5-2,6) 5C +TURN | +1 EXTRA TURN |
| 29 | 4 | `combat` | 180/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 14` — (4,6-4,7) 5X ~57dmg +TURN | Dealt 57 dmg; +1 EXTRA TURN |
| 30 | 4 | `combat` | 180/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 41/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 10` — (3,3-3,4) 3X ~30dmg+3G +3gold | Dealt 41 dmg; KO'd CATTLE RUSTLER |
| 31 | 4 | `combat` | 180/180hp 30atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 0` — (0,5-1,5) 3X ~30dmg | Dealt 30 dmg; Took 13 dmg |
| 32 | 4 | `combat` | 167/180hp 30atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 51/81hp | `tmove 1 0` — (0,0-1,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 50 dmg; Took 62 dmg |
| 33 | 4 | `combat` | 105/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 1/81hp | `tmove 1 0` — (0,1-1,1) 3C | Dealt 1 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 34 | 4 | `bounty_draft` | 105/180hp 30atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 5 (HP 105->141) |
| 35 | 5 | `combat` | 141/180hp 34atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 1` — [target 1] (0,5-0,6) 3X ~34dmg | Targeted [1] CATTLE RUSTLER; Dealt 34 dmg |
| 36 | 5 | `combat` | 141/180hp 34atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 69/103hp | `tmove 1 0` — (0,5-1,5) 3S | (0,5-1,5) 3S |
| 37 | 5 | `combat` | 141/180hp 34atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 69/103hp | `tmove 1 0` — (0,3-0,4) 3D | (0,3-0,4) 3D |
| 38 | 5 | `combat` | 141/180hp 34atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 69/103hp | `tmove 1 0` — (3,3-3,4) 3D | Took 14 dmg |
| 39 | 5 | `combat` | 127/180hp 34atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 69/103hp | `tmove 1 0` — (0,6-0,7) 3T | (0,6-0,7) 3T |
| 40 | 5 | `combat` | 127/180hp 34atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 69/103hp | `tmove 1 5` — (3,2-3,3) 3X ~34dmg | Dealt 69 dmg; KO'd CATTLE RUSTLER; Took 15 dmg |
| 41 | 5 | `combat` | 112/180hp 34atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 1` — (3,3-3,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg |
| 42 | 5 | `combat` | 112/180hp 34atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 85/141hp | `tmove 0 0` — (0,6-1,6) 3T | (0,6-1,6) 3T |
| 43 | 5 | `combat` | 112/180hp 34atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 85/141hp | `tmove 0 0` — (0,3-1,3) 3C | Took 15 dmg |
| 44 | 5 | `combat` | 97/180hp 34atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 85/141hp | `tmove 0 0` — (0,4-1,4) 3D | Took 15 dmg |
| 45 | 5 | `combat` | 82/180hp 34atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 85/141hp | `move 0` — (0,3-0,4) 3X ~34dmg | Dealt 34 dmg |
| 46 | 5 | `combat` | 82/180hp 34atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 51/141hp | `tmove 0 0` — (2,5-3,5) 3S | (2,5-3,5) 3S |
| 47 | 5 | `combat` | 82/180hp 34atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 51/141hp | `tmove 0 0` — (2,4-3,4) 3C | Took 15 dmg |
| 48 | 5 | `combat` | 67/180hp 34atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 51/141hp | `tmove 0 0` — (0,2-0,3) 3C | (0,2-0,3) 3C |
| 49 | 5 | `combat` | 67/180hp 34atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 51/141hp | `tmove 0 0` — (1,5-2,5) 3S | Dealt 51 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 50 | 5 | `power_draft` | 67/180hp 34atk · [0]SNAP SHOT(T1 3/6) | (wave cleared) | `pick 2` — Drafted GATLING VOLLEY (T3 tonic) | Drafted GATLING VOLLEY (T3 tonic); Started Lv 6 (HP 67->103) |
| 51 | 6 | `combat` | 103/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 7` — (3,0-3,1) 5S +TURN | +1 EXTRA TURN |
| 52 | 6 | `combat` | 103/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 3/15) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 1 0` — [target 1] (0,1-1,1) 3X ~34dmg | Targeted [1] DUST DRIFTER; Dealt 34 dmg |
| 53 | 6 | `combat` | 103/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 3/15) | [0]DUST OUTLAW 113/113hp (8/9) · [1]*DUST DRIFTER 56/90hp | `tmove 1 4` — (6,4-6,5) 3T +3tonic | Cast SNAP SHOT; Dealt 56 dmg; KO'd DUST DRIFTER; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 54 | 6 | `combat` | 83/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 6/15) | [0]*DUST OUTLAW 113/113hp (0/9) | `tmove 0 1` — (0,3-1,3) 4T +TURN +4tonic | +1 EXTRA TURN |
| 55 | 6 | `combat` | 83/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 10/15) | [0]*DUST OUTLAW 113/113hp (0/9) | `tmove 0 0` — (0,2-1,2) 3X ~34dmg | Dealt 34 dmg |
| 56 | 6 | `combat` | 83/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 10/15) | [0]*DUST OUTLAW 79/113hp (0/9) | `tmove 0 3` — (3,1-3,2) 3G +3gold | (3,1-3,2) 3G +3gold |
| 57 | 6 | `combat` | 83/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 10/15) | [0]*DUST OUTLAW 79/113hp (3/9) | `tmove 0 8` — (3,5-3,6) 3D | Took 15 dmg |
| 58 | 6 | `combat` | 68/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 10/15) | [0]*DUST OUTLAW 79/113hp (3/9) | `tmove 0 2` — (1,4-1,5) 3D+3G FIRE:SNAP_SHOT | Cast SNAP SHOT, GATLING VOLLEY; Dealt 79 dmg; KO'd DUST OUTLAW; Cleared Lv 6 -> bounty_draft |
| 59 | 6 | `bounty_draft` | 68/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 3/15) | (wave cleared) | `pick 1` — Picked bounty HOLLOW POINTS | Picked bounty HOLLOW POINTS; Started Lv 7 (HP 68->68) |
| 60 | 7 | `combat` | 68/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 1` — (0,3-0,4) 5G +TURN +5gold | +1 EXTRA TURN |
| 61 | 7 | `combat` | 68/180hp 34atk · [0]SNAP SHOT(T1 5/6), [1]GATLING VOLLEY(T3 0/15) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 14` — (5,4-5,5) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 70 dmg; +1 EXTRA TURN |
| 62 | 7 | `combat` | 68/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 0/15) | [0]*RATTLER BANDIT 58/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 6` — (3,4-4,4) 4C +TURN | +1 EXTRA TURN |
| 63 | 7 | `combat` | 68/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 0/15) | [0]*RATTLER BANDIT 58/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 4` — (1,2-2,2) 4S+3T +TURN +3tonic | +1 EXTRA TURN |
| 64 | 7 | `combat` | 68/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 3/15) | [0]*RATTLER BANDIT 58/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 3` — (3,2-4,2) 4S +TURN | +1 EXTRA TURN |
| 65 | 7 | `combat` | 68/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 3/15) | [0]*RATTLER BANDIT 58/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 3` — (2,1-2,2) 3X ~34dmg | Dealt 34 dmg |
| 66 | 7 | `combat` | 68/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 3/15) | [0]*RATTLER BANDIT 24/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 5` — (4,1-4,2) 5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 24 dmg; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 67 | 7 | `combat` | 68/180hp 34atk · [0]SNAP SHOT(T1 2/6), [1]GATLING VOLLEY(T3 3/15) | [1]*DUST OUTLAW 118/118hp (0/9) | `tmove 1 0` — (0,4-1,4) 3X ~34dmg | Dealt 34 dmg; Took 15 dmg |
| 68 | 7 | `combat` | 53/180hp 34atk · [0]SNAP SHOT(T1 2/6), [1]GATLING VOLLEY(T3 3/15) | [1]*DUST OUTLAW 84/118hp (0/9) | `tmove 1 5` — (3,2-3,3) 3S+3T +3tonic | (3,2-3,3) 3S+3T +3tonic |
| 69 | 7 | `combat` | 53/180hp 34atk · [0]SNAP SHOT(T1 2/6), [1]GATLING VOLLEY(T3 6/15) | [1]*DUST OUTLAW 84/118hp (5/9) | `tmove 1 0` — (0,1-0,2) 3S | Took 18 dmg |
| 70 | 7 | `combat` | 35/180hp 34atk · [0]SNAP SHOT(T1 2/6), [1]GATLING VOLLEY(T3 6/15) | [1]*DUST OUTLAW 84/118hp (5/9) | `tmove 1 0` — (0,0-1,0) 3G +3gold | (0,0-1,0) 3G +3gold |
| 71 | 7 | `combat` | 35/180hp 34atk · [0]SNAP SHOT(T1 5/6), [1]GATLING VOLLEY(T3 6/15) | [1]*DUST OUTLAW 84/118hp (5/9) | `tmove 1 0` — (3,7-4,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 70 dmg |
| 72 | 7 | `combat` | 35/180hp 34atk · [0]SNAP SHOT(T1 2/6), [1]GATLING VOLLEY(T3 6/15) | [1]*DUST OUTLAW 14/118hp (8/9) | `tmove 1 4` — (3,0-3,1) 3T +3tonic | (3,0-3,1) 3T +3tonic |
| 73 | 7 | `combat` | 35/180hp 34atk · [0]SNAP SHOT(T1 2/6), [1]GATLING VOLLEY(T3 9/15) | [1]*DUST OUTLAW 14/118hp (8/9) | `tmove 1 1` — (2,0-2,1) 3X ~34dmg | Dealt 14 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 74 | 7 | `bounty_draft` | 35/180hp 34atk · [0]SNAP SHOT(T1 2/6), [1]GATLING VOLLEY(T3 9/15) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 8 (HP 35->71) |
| 75 | 8 | `combat` | 71/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 1` — (0,1-1,1) 4S +TURN | +1 EXTRA TURN |
| 76 | 8 | `combat` | 71/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 2` — (4,5-4,6) 3X ~38dmg | Dealt 84 dmg |
| 77 | 8 | `combat` | 71/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15) | [0]*DYNAMITE KID 56/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 3` — (4,4-4,5) 3D | (4,4-4,5) 3D |
| 78 | 8 | `combat` | 71/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15) | [0]*DYNAMITE KID 56/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (0,4-0,5) 3T +3tonic | Took 24 dmg |
| 79 | 8 | `combat` | 47/180hp 38atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 3/15) | [0]*DYNAMITE KID 56/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 0` — (0,4-0,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; KO'd DYNAMITE KID |
| 80 | 8 | `combat` | 47/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 3/15) | [1]*DUST OUTLAW 124/124hp (3/9) | `tmove 1 4` — (3,4-3,5) 3T +3tonic | (3,4-3,5) 3T +3tonic |
| 81 | 8 | `combat` | 47/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 6/15) | [1]*DUST OUTLAW 124/124hp (6/9) | `tmove 1 5` — (4,3-5,3) 3T +3tonic | Took 16 dmg |
| 82 | 8 | `combat` | 31/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 9/15) | [1]*DUST OUTLAW 124/124hp (6/9) | `tmove 1 8` — (3,3-3,4) 3X ~38dmg | Dealt 38 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 83 | 8 | `combat` | 11/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 9/15) | [1]*DUST OUTLAW 86/124hp (0/9) | `tmove 1 2` — (3,5-3,6) 3D | (3,5-3,6) 3D |
| 84 | 8 | `combat` | 11/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 9/15) | [1]*DUST OUTLAW 86/124hp (0/9) | `tmove 1 0` — (0,5-1,5) 3C | (0,5-1,5) 3C |
| 85 | 8 | `combat` | 11/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 9/15) | [1]*DUST OUTLAW 86/124hp (0/9) | `tmove 1 7` — (5,4-5,5) 3X ~38dmg | Dealt 38 dmg; +1 EXTRA TURN |
| 86 | 8 | `combat` | 11/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 9/15) | [1]*DUST OUTLAW 48/124hp (0/9) | `tmove 1 7` — (4,4-4,5) 4S +TURN | +1 EXTRA TURN |
| 87 | 8 | `combat` | 11/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 9/15) | [1]*DUST OUTLAW 48/124hp (0/9) | `tmove 1 12` — (5,5-6,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 88 | 8 | `combat` | 11/180hp 38atk · [0]SNAP SHOT(T1 4/6), [1]GATLING VOLLEY(T3 9/15) | [1]*DUST OUTLAW 48/124hp (0/9) | `tmove 1 4` — (2,5-2,6) 4S +TURN | +1 EXTRA TURN |
| 89 | 8 | `combat` | 11/180hp 38atk · [0]SNAP SHOT(T1 4/6), [1]GATLING VOLLEY(T3 9/15) | [1]*DUST OUTLAW 48/124hp (0/9) | `tmove 1 1` — (2,2-3,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 48 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 90 | 8 | `bounty_draft` | 11/180hp 38atk · [0]SNAP SHOT(T1 1/6), [1]GATLING VOLLEY(T3 9/15) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 9 (HP 11->56) |
| 91 | 9 | `combat` | 56/180hp 40atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 1` — (1,3-1,4) 4C +TURN | +1 EXTRA TURN |
| 92 | 9 | `combat` | 56/180hp 40atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 5` — (2,4-2,5) 5D +TURN | Dealt 48 dmg; +1 EXTRA TURN |
| 93 | 9 | `combat` | 56/180hp 40atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15) | [0]*DYNAMITE KID 98/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 5` — (3,4-3,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 94 | 9 | `combat` | 56/180hp 40atk · [0]SNAP SHOT(T1 4/6), [1]GATLING VOLLEY(T3 0/15) | [0]*DYNAMITE KID 98/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 4` — (2,6-2,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 92 dmg; Took 48 dmg |
| 95 | 9 | `combat` | 8/180hp 40atk · [0]SNAP SHOT(T1 1/6), [1]GATLING VOLLEY(T3 0/15) | [0]*DYNAMITE KID 6/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 1` — (2,5-2,6) 3T +3tonic | (2,5-2,6) 3T +3tonic |
| 96 | 9 | `combat` | 8/180hp 40atk · [0]SNAP SHOT(T1 1/6), [1]GATLING VOLLEY(T3 3/15) | [0]*DYNAMITE KID 6/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 0` — (1,4-2,4) 3S | (1,4-2,4) 3S |
| 97 | 9 | `combat` | 8/180hp 40atk · [0]SNAP SHOT(T1 1/6), [1]GATLING VOLLEY(T3 3/15) | [0]*DYNAMITE KID 6/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 1` — (2,3-3,3) 3T +3tonic | (2,3-3,3) 3T +3tonic |
| 98 | 9 | `combat` | 8/180hp 40atk · [0]SNAP SHOT(T1 1/6), [1]GATLING VOLLEY(T3 6/15) | [0]*DYNAMITE KID 6/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 1` — (2,4-3,4) 3D | (2,4-3,4) 3D |
| 99 | 9 | `combat` | 8/180hp 40atk · [0]SNAP SHOT(T1 1/6), [1]GATLING VOLLEY(T3 6/15) | [0]*DYNAMITE KID 6/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 3` — (4,4-5,4) 3X ~40dmg | Dealt 6 dmg; KO'd DYNAMITE KID |
| 100 | 9 | `combat` | 8/180hp 40atk · [0]SNAP SHOT(T1 1/6), [1]GATLING VOLLEY(T3 6/15) | [1]*RATTLER BANDIT 140/140hp (6/8) | `tmove 1 1` — (2,3-3,3) 4D +TURN | +1 EXTRA TURN |
| 101 | 9 | `combat` | 8/180hp 40atk · [0]SNAP SHOT(T1 1/6), [1]GATLING VOLLEY(T3 6/15) | [1]*RATTLER BANDIT 140/140hp (6/8) | `tmove 1 11` — (5,5-6,5) 3D+5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 140 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 102 | 9 | `bounty_draft` | 8/180hp 40atk · [0]SNAP SHOT(T1 4/6), [1]GATLING VOLLEY(T3 11/15) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 10 (HP 8->44) |
| 103 | 10 | `combat` | 44/180hp 44atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 8` — (3,4-3,5) 4C +TURN | +1 EXTRA TURN |
| 104 | 10 | `combat` | 44/180hp 44atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 3/15) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 1 7` — [target 1] (3,5-4,5) 3X ~44dmg | Targeted [1] RATTLER BANDIT; Dealt 44 dmg |
| 105 | 10 | `combat` | 44/180hp 44atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 3/15) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 102/146hp (0/8) | `tmove 1 6` — (4,6-4,7) 4D +TURN | +1 EXTRA TURN |
| 106 | 10 | `combat` | 44/180hp 44atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 3/15) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 102/146hp (0/8) | `tmove 1 2` — (1,5-2,5) 3D | (1,5-2,5) 3D |
| 107 | 10 | `combat` | 44/180hp 44atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 3/15) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 102/146hp (3/8) | `tmove 1 0` — (2,1-3,1) 3X ~44dmg+3D | Dealt 44 dmg |
| 108 | 10 | `combat` | 44/180hp 44atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 3/15) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 58/146hp (6/8) | `tmove 1 3` — (3,3-4,3) 3C | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 109 | 10 | `combat` | 26/180hp 44atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 3/15) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 58/146hp (0/8) | `tmove 1 4` — (4,5-4,6) 3T +3tonic | Dealt 53 dmg; Took 18 dmg |
| 110 | 10 | `combat` | 8/180hp 44atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 6/15) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 5/146hp (0/8) | `tmove 1 2` — (2,2-3,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 5 dmg; KO'd RATTLER BANDIT; Took 8 dmg; Defeated on Lv 10 |

<details>
<summary>Board States & Raw JSON Replies by Turn (110 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=744p(384c)+9o 657ms
  r0:SDCDDXXD r1:TDGSCCTG r2:XGSCTXDG r3:SCDXXGSX r4:CSDDCTCT r5:SGXCDTXC r6:TCDCCXTC
#002 Lv01 T02 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=716p(256c)+9o 992ms
  r0:SDCTDCDX r1:TDCSTSXG r2:XGGTXCTC r3:SCSGXXDD r4:CSDCDGSG r5:SGXDDTXG r6:TCDSCXTX
#003 Lv01 T03 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=824p(256c)+9o 936ms
  r0:SDCTCDTT r1:TDCSTTGX r2:XGGTTCDX r3:SCSGDSXG r4:CSDCTCTC r5:SGXDDGSG r6:TCDSCTTG
#004 Lv01 T04 [combat] reply={"m":0} -> move 0 | tok=774p(256c)+5o 1078ms
  r0:XDCTCDTC r1:SDCSTTGC r2:TGGTTCDG r3:SCSGDSGT r4:TCDCTCTC r5:XGXDDGSG r6:TCDSCTTG
#005 Lv01 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=667p(256c)+9o 830ms
  r0:XDGSGDTC r1:SDCCSTGC r2:TGCSDCDG r3:SCGTXSGT r4:TCSGDCTC r5:XGXCTGSG r6:TCDSCTTG
#006 Lv01 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=658p(256c)+9o 682ms
  r0:XDTSGDTC r1:SDXDCTGC r2:TGTTDCDG r3:SGGTXSGT r4:TCSGDCTC r5:XGXCTGSG r6:TCDSCTTG
#007 Lv01 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=657p(256c)+9o 615ms
  r0:XSXGGTDC r1:SDTSGDTC r2:GDXDCTGG r3:SGGTDCDT r4:TCSGXSGC r5:XGXCDCTG r6:TCDSCGSG
#008 Lv01 T08 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=670p(256c)+9o 551ms
  r0:GDSCCGDC r1:XSXSGTDC r2:SDTDCXGG r3:SDXTDCDT r4:TCSGXSGC r5:XGXCDCTG r6:TCDSCGSG
#009 Lv01 T08 [bounty_draft] reply={"p":1} -> pick 1 | tok=550p(256c)+5o 449ms
#010 Lv02 T01 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=767p(384c)+9o 1052ms
  r0:GTXCXCCT r1:GTGDCTTS r2:DSGSDXDC r3:STCDSTDG r4:XXSCCSXS r5:DXDCCXSG r6:DTTDTXSG
#011 Lv02 T02 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=771p(384c)+9o 760ms
  r0:GTXGTCXT r1:GTGDXTTS r2:DSGSDXDC r3:STCDSTDG r4:XXSCCSXS r5:DXDCCXSG r6:DTTDTXSG
#012 Lv02 T03 [combat] reply={"m":7} -> move 7 | tok=780p(256c)+5o 752ms
  r0:GCDTTSGT r1:GTXGXCTS r2:DTGDDTDC r3:SSGSSCXG r4:XTCDCTTS r5:DXSCCXDG r6:DXDCDTDG
#013 Lv02 T04 [combat] reply={"m":1} -> move 1 | tok=795p(384c)+5o 580ms
  r0:DTDTTSGT r1:CDXGXCTS r2:CDGDDTDC r3:SCGSSCXG r4:TTCDCTTS r5:DTSCCXDG r6:DSDCDTDG
#014 Lv02 T05 [combat] reply={"m":11} -> move 11 | tok=763p(384c)+5o 1019ms
  r0:DDTXCSGT r1:CCTGGCTS r2:CXGDDTDC r3:SCGSSCXG r4:TTCDCTTS r5:DTSCCXDG r6:DSDCDTDG
#015 Lv02 T06 [combat] reply={"m":0} -> move 0 | tok=714p(256c)+5o 644ms
  r0:CDTXDSGT r1:XCTGTCTS r2:CXGDTTDC r3:DSGSCCXG r4:TTCDGTTS r5:DTSCDXDG r6:DSDDSTDG
#016 Lv02 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=671p(256c)+9o 510ms
  r0:CDTXTXDT r1:DXTGDSGS r2:XXGDTCDC r3:DSGSCCXG r4:TTCDGTTS r5:DTSCDXDG r6:DSDDSTDG
#017 Lv02 T08 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=716p(256c)+9o 921ms
  r0:DTXTTXDT r1:CTGGDSGS r2:XXDDTCDC r3:DSTSCCXG r4:TTCDGTTS r5:DTSCDXDG r6:DSDDSTDG
#018 Lv02 T09 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=730p(256c)+9o 437ms
  r0:DTXTTXDG r1:CTGGDSGD r2:XXDDTCDX r3:DSTSCCXG r4:TTCDGTSX r5:DTSCDXDC r6:DSDDSTDS
#019 Lv02 T09 [bounty_draft] reply={"p":2} -> pick 2 | tok=550p(256c)+5o 591ms
#020 Lv03 T01 [combat] reply={"m":10} -> move 10 | tok=784p(384c)+5o 611ms
  r0:TSCGTDDT r1:XSTGSXCD r2:SGSTCDCD r3:XDTGSSTT r4:SXGCDGSS r5:XDGTDXGG r6:GSDTXXCG
#021 Lv03 T02 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=855p(256c)+9o 630ms
  r0:XSDGTDDT r1:XSGGSXCD r2:TGGSCDCD r3:TDCGSSTT r4:XSGCDGSS r5:SDGTDXGG r6:GSDTXXCG
#022 Lv03 T03 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=760p(256c)+9o 582ms
  r0:XTTXTSDT r1:XSDDTDCD r2:TSGDSXCD r3:TDCTCDTT r4:XSGCDGSS r5:SDGTDXGG r6:GSDTXXCG
#023 Lv03 T04 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=781p(256c)+9o 493ms
  r0:DTXXTSDT r1:GSCXGDCD r2:XSDTTXCD r3:DDGTSSTT r4:TGCDTGSS r5:SCCTTXGG r6:GTDTXXCG
#024 Lv03 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=750p(256c)+9o 649ms
  r0:DTXSXXTG r1:GSCCGDDT r2:XSDGTSCD r3:DDGXGDCD r4:TGCTTDTT r5:SCCGDXSS r6:GTDXTXCG
#025 Lv03 T06 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=886p(256c)+9o 799ms
  r0:DTSCXDTG r1:GSCXDXDT r2:XSDCGDCD r3:DDGGTSCD r4:TGCXGDDT r5:SCCGDXSS r6:GTDXTXCG
#026 Lv03 T07 [combat] reply={"m":6} -> move 6 | tok=787p(256c)+5o 545ms
  r0:DTSDXCTT r1:GSCCGSGG r2:XSDCGDCD r3:DDGGTSCD r4:TGCXGDDT r5:SCCGDXSS r6:GTDXTXCG
#027 Lv03 T07 [bounty_draft] reply={"p":2} -> pick 2 | tok=551p(256c)+5o 734ms
#028 Lv04 T01 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=945p(256c)+9o 627ms
  r0:TGTCXTCS r1:GTSGXSCS r2:TTXTGCSG r3:XCGXGCCT r4:XDSGXXCX r5:DSDGDGDC r6:DCTDCTSC
#029 Lv04 T02 [combat] reply={"t":0,"m":14} -> tmove 0 14 | tok=876p(256c)+9o 607ms
  r0:TGTCXTTS r1:GTSGXSDS r2:TTXTGSXG r3:XCGXGCXT r4:XDSGXXDX r5:DSDGDGDC r6:DCTDCTSC
#030 Lv04 T03 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=920p(256c)+9o 552ms
  r0:TGTCDXTS r1:GTSGXTTS r2:TTXTXSGG r3:XCGXGSTT r4:XDSGGCDD r5:DSDGDGDC r6:DCTDCTSC
#031 Lv04 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=735p(256c)+9o 642ms
  r0:XSSTXDXS r1:TGXCCXTS r2:GTTCCSGG r3:TTSSGSTT r4:XCXCDCDD r5:XSSTDGDC r6:DCTDCTSC
#032 Lv04 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=705p(256c)+9o 1124ms
  r0:GGTDGSTS r1:SXSTGDTS r2:GGXCCSGG r3:GGTSGSTT r4:DTSCDCDD r5:XCXTDGDC r6:DCTDCTSC
#033 Lv04 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=640p(256c)+9o 600ms
  r0:CDCTTXXC r1:SCDGGDSS r2:GXTCXDXS r3:DCTDTSGT r4:DTGCGCDD r5:XCXTXGDC r6:DCTDCTSC
#034 Lv04 T06 [bounty_draft] reply={"p":1} -> pick 1 | tok=548p(256c)+5o 810ms
#035 Lv05 T01 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=725p(256c)+9o 585ms
  r0:XGXCGXST r1:TCCSDXXC r2:SDGCDTXS r3:CGTDGSCC r4:XCDCGDTX r5:TSCTTCCD r6:GXGGSSGT
#036 Lv05 T02 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=729p(256c)+9o 1215ms
  r0:XDCTGSXT r1:TGXCDXSS r2:SCCSDTGS r3:CDGCGSGC r4:XGTDGDCX r5:TCDCTCCD r6:XSCTSSGT
#037 Lv05 T03 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=670p(256c)+9o 663ms
  r0:XDCDGXCT r1:TGXDDXXT r2:SCSCDTGS r3:CDGTGSGC r4:XGTDGDCX r5:TCDCTCCD r6:XSCTSSGT
#038 Lv05 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=643p(256c)+9o 551ms
  r0:XDCTDTCT r1:TGXXSTCT r2:SCSDCXXS r3:CDGCDXGC r4:XGTDGSGX r5:TCDTGDCD r6:XSCTSSGT
#039 Lv05 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=688p(256c)+9o 821ms
  r0:XDCGTTCT r1:TGXSDSCT r2:SCSCSXTS r3:CDGXCGGC r4:XGXTCTGX r5:TCDSGSCD r6:XSCXGDGT
#040 Lv05 T06 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=707p(256c)+9o 504ms
  r0:XDCCXTXC r1:TGCGDSCT r2:SCXCDXTS r3:CDGXCGGC r4:XGXTCTGX r5:TCDSGSCD r6:XSCXGDGT
#041 Lv05 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=661p(256c)+9o 672ms
  r0:DXDTXTXC r1:TTDCDSCT r2:SCXSDXTS r3:CDDGCGGC r4:XGGTCTGX r5:TCDSGSCD r6:XSCXGDGT
#042 Lv05 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=597p(256c)+9o 1229ms
  r0:DXCTXDTC r1:TTDCXTXT r2:SCGSDSCS r3:CDXCDXTC r4:XGGTCTGX r5:TCDSGSCD r6:XSCXGDGT
#043 Lv05 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=628p(256c)+9o 545ms
  r0:DXCXCGXG r1:TTDCXDXC r2:SCGSDSCS r3:CDXCDXTC r4:XGGTCTGX r5:TCDSGSCD r6:XSCXGDGT
#044 Lv05 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=613p(256c)+9o 512ms
  r0:DXCXDGXG r1:TTDXCGDC r2:SCGSDSCS r3:CDXCDXTC r4:XGGTCTGX r5:TCDSGSCD r6:XSCXGDGT
#045 Lv05 T11 [combat] reply={"m":0} -> move 0 | tok=663p(256c)+5o 1093ms
  r0:DXCCXDXG r1:TTDXTGDC r2:SCGXSGCS r3:CDSTCSTC r4:XGGCSXGX r5:TCDSGSCD r6:XSCXGDGT
#046 Lv05 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=643p(256c)+9o 670ms
  r0:DXCDCDXC r1:TTDSTGDT r2:SCGXSGSD r3:CDSTCSTG r4:XGGCSXGX r5:TCDSGSCD r6:XSCXGDGT
#047 Lv05 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=612p(256c)+9o 649ms
  r0:DXCXCXDX r1:TTDSCDSC r2:SCGXTSXT r3:CDSTCGDD r4:XGGCSXTX r5:TCDSGSCD r6:XSCXGDGT
#048 Lv05 T14 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=641p(256c)+9o 820ms
  r0:DXCSTXDX r1:TTDCSDSC r2:SCGCGSXT r3:CDSTTGDD r4:XGGCSXTX r5:TCDSGSCD r6:XSCXGDGT
#049 Lv05 T15 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=611p(256c)+9o 714ms
  r0:XCTXTXDX r1:DXSDSDSC r2:SCGXGSXT r3:CDSTTGDD r4:XGGCSXTX r5:TCDSGSCD r6:XSCXGDGT
#050 Lv05 T15 [power_draft] reply={"p":2} -> pick 2 | tok=589p(256c)+5o 876ms
#051 Lv06 T01 [combat] reply={"m":7} -> move 7 | tok=835p(256c)+5o 487ms
  r0:XTTXDSDD r1:XSTDTDTC r2:SSGGXDCC r3:STSSCGTS r4:GTDCTSSX r5:TSGSTGCT r6:XXCCDTGX
#052 Lv06 T02 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=799p(256c)+9o 634ms
  r0:XDXCDSDD r1:XXDGTDTC r2:SGTXXDCC r3:TDTDCGTS r4:GGDCTSSX r5:TSGSTGCT r6:XXCCDTGX
#053 Lv06 T03 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=734p(256c)+9o 981ms
  r0:DCSTSDDG r1:XXSCTSTC r2:SDDGXGCC r3:TGTXCGTS r4:GGTCTSSX r5:TSGSTGCT r6:XXCCDTGX
#054 Lv06 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=724p(256c)+9o 650ms
  r0:DCTCTTCG r1:XXSTXSTC r2:SDSCCDDC r3:TGDGCCSS r4:GGTXSTDX r5:TSTCTSCT r6:XXGSXDGX
#055 Lv06 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=732p(256c)+9o 598ms
  r0:DCXGTCCG r1:XXSCXSTC r2:SDSCCDDC r3:TGDGCCSS r4:GGTXSTDX r5:TSTCTSCT r6:XXGSXDGX
#056 Lv06 T06 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=683p(256c)+9o 634ms
  r0:CXGTTCCG r1:DCSDXSTC r2:SDSCCDDC r3:TGDGGCSS r4:GGTXSTDX r5:TSTCTSCT r6:XXGSXDGX
#057 Lv06 T07 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=755p(256c)+9o 876ms
  r0:CCTXGCCG r1:CSGSDCTC r2:SDSTTSDC r3:TXSDXDSS r4:GGTXSTDX r5:TSTCTSCT r6:XXGSXDGX
#058 Lv06 T08 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=874p(256c)+9o 554ms
  r0:DTGTGCSG r1:CCTTGDDC r2:CDGSDGDC r3:TXSTDGCS r4:GGTSTCTX r5:TSTCTCCT r6:XXGSXDGX
#059 Lv06 T08 [bounty_draft] reply={"p":1} -> pick 1 | tok=579p(256c)+5o 735ms
#060 Lv07 T01 [combat] reply={"m":1} -> move 1 | tok=1015p(256c)+5o 623ms
  r0:CGGCGXDG r1:XXTGTCXC r2:SSCGXGXG r3:SSCCGCSC r4:XXSGGDTG r5:CCTSSGTC r6:TSSCGXGC
#061 Lv07 T02 [combat] reply={"t":0,"m":14} -> tmove 0 14 | tok=948p(256c)+9o 1079ms
  r0:CGSTCXDG r1:XXTSTCXC r2:SSCSXGXG r3:SSCCGCSC r4:XXSGGDTG r5:CCTSSGTC r6:TSSCGXGC
#062 Lv07 T03 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=825p(256c)+9o 671ms
  r0:CGSTTXDG r1:XXTSDCXC r2:SSCSXGXG r3:SSCCGCSC r4:XXSGCDTG r5:CCTSTSTC r6:TSSCXXGC
#063 Lv07 T04 [combat] reply={"m":4} -> move 4 | tok=903p(256c)+5o 529ms
  r0:CGCSCTDG r1:XXSTTXXC r2:SSTSDCXG r3:SSCSXGSC r4:XXSGGDTG r5:CCTSTSTC r6:TSSCXXGC
#064 Lv07 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=823p(256c)+9o 908ms
  r0:CGDGGTDG r1:CGXTCXXC r2:XXCSDCXG r3:SSCSXGSC r4:XXSGGDTG r5:CCTSTSTC r6:TSSCXXGC
#065 Lv07 T06 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=832p(256c)+9o 993ms
  r0:SXGSGTDG r1:CGDGCXXC r2:CGXTDCXG r3:XXCSXGSC r4:XXCGGDTG r5:CCTSTSTC r6:TSSCXXGC
#066 Lv07 T07 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=824p(256c)+9o 738ms
  r0:SDSSGTDG r1:CDDGCXXC r2:CTXTDCXG r3:XXGSXGSC r4:XGDGGDTG r5:CTGSTSTC r6:TSSCXXGC
#067 Lv07 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=763p(256c)+9o 597ms
  r0:SDTXXTDG r1:CDTSGXXC r2:CTXGCCXG r3:XXSTDGSC r4:XDDSXDTG r5:CTXSTSTC r6:TSSCXXGC
#068 Lv07 T09 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=790p(256c)+9o 687ms
  r0:DTCXXTCG r1:SDTSGTDC r2:CDTGCCXG r3:CTSTDGSC r4:XDDSXDTG r5:CTXSTSTC r6:TSSCXXGC
#069 Lv07 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=683p(256c)+9o 705ms
  r0:TGSTXTCX r1:SSCXGTDT r2:CSGDCCXS r3:CTCXDGSG r4:XDDSXDTC r5:CTXGTSTG r6:TSSCXXGG
#070 Lv07 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=670p(256c)+9o 587ms
  r0:SGGTXTCX r1:GTCXGTDT r2:DCGDCCXS r3:TTCXDGSG r4:SDDSXDTC r5:XTXGTSTG r6:TSSCXXGG
#071 Lv07 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=641p(256c)+9o 497ms
  r0:SDSTXTCX r1:SCCXGTDT r2:DTGDCCXS r3:TCCXDGSG r4:SDDSXDTC r5:XTXGTSTG r6:TSSCXXGG
#072 Lv07 T13 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=822p(256c)+9o 1268ms
  r0:CGDDSCTX r1:SSGGCSDT r2:DXGDGXCG r3:GTSTSCCT r4:TXGGCDXX r5:TGDXCGCS r6:SXSTGCXS
#073 Lv07 T14 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=752p(256c)+9o 977ms
  r0:XCXDSCTX r1:GGDGCSDT r2:XSTDGXCG r3:CXSTSCCT r4:SXDGCDXX r5:DGDXCGCS r6:SXSTGCXS
#074 Lv07 T14 [bounty_draft] reply={"p":1} -> pick 1 | tok=585p(256c)+5o 911ms
#075 Lv08 T01 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=730p(256c)+9o 735ms
  r0:SGSSDDXX r1:XSCXDGGD r2:DCSGTCCS r3:DCGCSSXX r4:GXTXSGXC r5:CGCTDXSS r6:TXXGDXGG
#076 Lv08 T02 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=712p(256c)+9o 1014ms
  r0:GDCGDDXX r1:XGCXDGGD r2:DCSGTCCS r3:DCGCSSXX r4:GXTXSGXC r5:CGCTDXSS r6:TXXGDXGG
#077 Lv08 T03 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=740p(256c)+9o 527ms
  r0:GDCGDDTT r1:XGCXDGXD r2:DCSGTGGD r3:DCGCSTCS r4:GXTXSDXX r5:CGCTDGGC r6:TXXGDCGG
#078 Lv08 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=734p(256c)+9o 506ms
  r0:GDDGTDTT r1:XGDXTGXD r2:DSSGXGGD r3:DCGCDTCS r4:GXTXDSXX r5:CGCTTGGC r6:TXXGSCGG
#079 Lv08 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=797p(256c)+9o 774ms
  r0:GDDGGTGG r1:XGDXCSCT r2:DSSGXSGS r3:DCGCDTCS r4:GXTXTSXX r5:CGCTTGGC r6:TXXGSCGG
#080 Lv08 T06 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=770p(256c)+9o 482ms
  r0:GDDGTDST r1:XGDXTCST r2:DSSGXSGS r3:DCGCDTCS r4:GXTXTSXX r5:CGCTTGGC r6:TXXGSCGG
#081 Lv08 T07 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=773p(256c)+9o 504ms
  r0:GDGCXGST r1:XGDXXCST r2:DSSGDSGS r3:DCGCTDCS r4:GXTXTSXX r5:CGCTXGGC r6:TXXGSCGG
#082 Lv08 T08 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=829p(256c)+9o 858ms
  r0:GTCSSGST r1:XDSTXCST r2:DGGCXSGS r3:DSDXDDCS r4:GCSGTSXX r5:CXGCXGGC r6:TGCGSCGG
#083 Lv08 T09 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=761p(256c)+9o 731ms
  r0:GSDTXTCT r1:XTCSGGDT r2:DDSTTCDG r3:SGGCSDCS r4:GCSGTSXX r5:CXGCXGGC r6:TGCGSCGG
#084 Lv08 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=776p(256c)+9o 1089ms
  r0:GSDTXCSD r1:XTCSGGDT r2:DDSTTCXG r3:SGGCSCCS r4:GCSGTSXX r5:CXGCXGGC r6:TGCGSCGG
#085 Lv08 T11 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=759p(256c)+9o 1219ms
  r0:GSDGSGSC r1:XTCTXCSD r2:DDSSGGDT r3:SGGCSSXG r4:GCSGTGCS r5:CXGCXSXX r6:TGCGSCGC
#086 Lv08 T12 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=811p(256c)+9o 545ms
  r0:GSDGSXST r1:XTCTXGSC r2:DDSSGCCD r3:SGGCSGDT r4:GCSGTSXG r5:CXGCSGCS r6:TGCGSCGC
#087 Lv08 T13 [combat] reply={"t":1,"m":12} -> tmove 1 12 | tok=909p(256c)+9o 738ms
  r0:GSGXXSDT r1:XTDGGXSC r2:DDCTDGSD r3:SGGCTGDT r4:GCSGSTXG r5:CXGCXGCS r6:TGCGGCGC
#088 Lv08 T14 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=776p(256c)+9o 507ms
  r0:GSGSDGCT r1:XTDXXCST r2:DDCGGSDC r3:SGGTDXSD r4:GCSCTGST r5:CXGGSGDG r6:TGCCXTXS
#089 Lv08 T15 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=764p(256c)+9o 1382ms
  r0:GSGSDGTT r1:XTDXXCST r2:DDCGGDGC r3:SGGTDXXD r4:GCSCTGCT r5:CXGGSGDG r6:TGCCXTXS
#090 Lv08 T15 [bounty_draft] reply={"p":0} -> pick 0 | tok=585p(256c)+5o 794ms
#091 Lv09 T01 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=828p(256c)+9o 781ms
  r0:SXDTCGXG r1:XXTCDDXX r2:TGCXCGDD r3:STXTCDCS r4:TGXSGSXS r5:DSCCXXGT r6:SSXDDGST
#092 Lv09 T02 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=844p(256c)+9o 680ms
  r0:SXDTXGXG r1:XXTDGDXX r2:TGCXDGDD r3:STXTXDCS r4:TGXSGSXS r5:DSCCXXGT r6:SSXDDGST
#093 Lv09 T03 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=837p(256c)+9o 476ms
  r0:SXDTXDSX r1:XXTDGXCC r2:TGCXGGXG r3:STXTXGCS r4:TGXSGSXS r5:DSCCXXGT r6:SSXDDGST
#094 Lv09 T04 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=924p(256c)+9o 604ms
  r0:SXDTGDSX r1:XXTDDXCC r2:TGCXGGXG r3:STXTSXCS r4:TGXSXSXS r5:DSCCXXGT r6:SSXDDGST
#095 Lv09 T05 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=764p(256c)+9o 518ms
  r0:SXGTSCTX r1:XXTDSCTC r2:TGDXGTSX r3:STDTDXCS r4:TGTSSDCS r5:DSCCXSGT r6:SSCDDGST
#096 Lv09 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=811p(256c)+9o 877ms
  r0:SXCTSCTX r1:XXTTSCDC r2:TGDXGSSX r3:STGTDXCS r4:TGTSSDCS r5:DSCCXSGT r6:SSCDDGST
#097 Lv09 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=767p(256c)+9o 554ms
  r0:SXCTXSTX r1:XXTTSCTC r2:TGDXGSDX r3:STGTDXCS r4:TGTSSDCS r5:DSCCXSGT r6:SSCDDGST
#098 Lv09 T08 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=761p(256c)+9o 889ms
  r0:SXCGXDTX r1:XXTCCGTC r2:TGDSGDDX r3:STGXDXCS r4:TGTSSDCS r5:DSCCXSGT r6:SSCDDGST
#099 Lv09 T09 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=736p(256c)+9o 660ms
  r0:SXCDXSGX r1:XXTGDGTC r2:TGDCXDTX r3:STGSCGCS r4:TGTXGXCS r5:DSCCXDGT r6:SSCDDGST
#100 Lv09 T10 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=804p(256c)+9o 675ms
  r0:SXCCDSGX r1:XXTCGSTC r2:TGTDXGTX r3:STDGDDCS r4:TGGCXGCS r5:DSTSGDGT r6:SSCDDGST
#101 Lv09 T11 [combat] reply={"t":1,"m":11} -> tmove 1 11 | tok=864p(256c)+9o 766ms
  r0:SXDTXDGX r1:XXCCDSTC r2:TGTCGSTX r3:STTGXGCS r4:TGGCXGCS r5:DSTSGDGT r6:SSCDDGST
#102 Lv09 T11 [bounty_draft] reply={"p":1} -> pick 1 | tok=580p(256c)+5o 780ms
#103 Lv10 T01 [combat] reply={"m":8} -> move 8 | tok=921p(256c)+5o 606ms
  r0:CTTGTSGD r1:SCSSTCDD r2:DCXXCXGX r3:TDSDDCGC r4:CSSCCSCD r5:GDDSCXDG r6:DTDXDXDG
#104 Lv10 T02 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=857p(256c)+9o 870ms
  r0:CTTDSTGD r1:SCSGSSDD r2:DCXSCCGX r3:TDSXDXGC r4:CSSCGSCD r5:GDDSCXDG r6:DTDXDXDG
#105 Lv10 T03 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=797p(256c)+9o 668ms
  r0:CTXDSTCD r1:SCCGSXTD r2:DCDXCDGX r3:TDXXDTDC r4:CSTCGSCD r5:GDDSCCDG r6:DTDXDSDG
#106 Lv10 T04 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=810p(256c)+9o 646ms
  r0:CTXDSTGD r1:SCCGSXDD r2:DCDXCDTX r3:TDXXDTDC r4:CSTCGSCC r5:GDDSCCTG r6:DTDXDSGG
#107 Lv10 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=777p(256c)+9o 544ms
  r0:TGXDSCCT r1:SCCGSTGD r2:DXDXCXTX r3:TDXXDTDC r4:CSTCGSCC r5:GDDSCCTG r6:DTDXDSGG
#108 Lv10 T06 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=774p(256c)+9o 620ms
  r0:XCTSSTDD r1:TXGDSCCT r2:SGXGCTGD r3:TCCXDXTX r4:CSTCGTDC r5:GDDSCSTG r6:DTDXDSGG
#109 Lv10 T07 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=757p(256c)+9o 1053ms
  r0:XXTTGSXD r1:TCTSSXDT r2:SXGDSGGD r3:TGXGDXTX r4:CSTXGTDC r5:GDDSCSTG r6:DTDXDSGG
#110 Lv10 T08 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=778p(256c)+9o 1032ms
  r0:XTXGSDTT r1:TCTTGDSD r2:SXGDSXTT r3:TGXGDGXD r4:CSTXGDDC r5:GDDSCSGG r6:DTDXDSGG
```

</details>
