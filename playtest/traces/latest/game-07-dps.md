# Game 07 · GUNSLINGER (DPS) — DEFEAT @ LV 8

- **Agent:** `GUNSLINGER` (DPS persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 8** (`defeat`, Level `8/15`, Stage `2`)
- **Final Hero:** LV `8` | HP `0/180` | SHD `0` | ATK `38` | Mult `1.3x`
- **Final Powers (2/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] BUCKSHOT` (T2 tonic, 11g)
- **Bounties Picked (6):** `iron_sights`, `iron_sights`, `bandolier_charge`, `bandolier_charge`, `iron_sights`, `iron_sights`
- **Combat Telemetry:** `90` swaps | `20` extra turns | `1321` dmg dealt | `408` dmg taken
- **LLM Usage & Timing:** `97` decisions (`0` fallbacks) | Prompt `84,959` tok (Cached `38,016` tok, `44.7%`) | Completion `673` tok | Total `85,632` tok | `45.97s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 7` — (3,0-4,0) 3D+3S | (3,0-4,0) 3D+3S |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 1` — (0,2-0,3) 3X ~18dmg | Dealt 18 dmg; Took 10 dmg |
| 3 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 0` — (0,1-1,1) 3T | (0,1-1,1) 3T |
| 4 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 0` — (0,1-1,1) 3S | (0,1-1,1) 3S |
| 5 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `tmove 0 3` — (4,7-5,7) 3S | Took 10 dmg |
| 6 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 2` — (3,5-3,6) 4G +TURN +4gold | +1 EXTRA TURN |
| 7 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 50/68hp | `tmove 0 2` — (5,0-6,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg |
| 8 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 20/68hp | `move 1` — (1,3-1,4) 3X ~18dmg | Dealt 18 dmg |
| 9 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 2/68hp | `tmove 0 0` — (0,2-0,3) 3X ~18dmg | Dealt 2 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 10 | 1 | `bounty_draft` | 160/180hp 18atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 2 (HP 160->180) |
| 11 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 9` — (5,5-6,5) 3X ~22dmg+3G +3gold | Dealt 22 dmg; Took 11 dmg |
| 12 | 2 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 65/87hp | `move 9` — (4,5-5,5) 3X ~22dmg | Dealt 22 dmg |
| 13 | 2 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 43/87hp | `move 5` — (3,5-3,6) 4S +TURN | +1 EXTRA TURN |
| 14 | 2 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 43/87hp | `move 8` — (5,4-6,4) 3D+3C | Took 11 dmg |
| 15 | 2 | `combat` | 158/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 43/87hp | `move 2` — (1,5-1,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 36 dmg |
| 16 | 2 | `combat` | 158/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 7/87hp | `move 8` — (5,3-5,4) 3G +3gold | (5,3-5,4) 3G +3gold |
| 17 | 2 | `combat` | 158/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 7/87hp | `move 0` — (0,4-1,4) 3X ~22dmg | Dealt 7 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 18 | 2 | `bounty_draft` | 158/180hp 22atk · [0]SNAP SHOT(T1 3/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 3 (HP 158->180) |
| 19 | 3 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 6` — (5,4-6,4) 3X ~26dmg | Dealt 26 dmg; Took 11 dmg |
| 20 | 3 | `combat` | 169/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 51/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 1` — (0,6-1,6) 3D | Took 11 dmg |
| 21 | 3 | `combat` | 158/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 51/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 11` — (6,2-6,3) 3G+3T +3gold | Cast SNAP SHOT; Dealt 43 dmg |
| 22 | 3 | `combat` | 158/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 8/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,3-0,4) 3S | (0,3-0,4) 3S |
| 23 | 3 | `combat` | 158/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 8/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 3` — (3,6-4,6) 3X ~26dmg | Dealt 8 dmg; KO'd DUST DRIFTER |
| 24 | 3 | `combat` | 158/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `move 0` — (0,7-1,7) 3S | (0,7-1,7) 3S |
| 25 | 3 | `combat` | 158/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 1` — (2,3-2,4) 3T | Took 11 dmg |
| 26 | 3 | `combat` | 147/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `move 5` — (2,2-2,3) 4S +TURN | +1 EXTRA TURN |
| 27 | 3 | `combat` | 147/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `move 3` — (2,4-2,5) 3X ~26dmg | Dealt 26 dmg |
| 28 | 3 | `combat` | 147/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 51/77hp | `move 0` — (0,2-1,2) 3S | +1 EXTRA TURN |
| 29 | 3 | `combat` | 147/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 51/77hp | `move 0` — (0,2-1,2) 3X ~26dmg+3T | Dealt 26 dmg; +1 EXTRA TURN |
| 30 | 3 | `combat` | 147/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 25/77hp | `move 0` — (1,3-1,4) 3D | (1,3-1,4) 3D |
| 31 | 3 | `combat` | 147/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 25/77hp | `move 6` — (3,1-4,1) 3G +3gold | (3,1-4,1) 3G +3gold |
| 32 | 3 | `combat` | 147/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 25/77hp | `move 5` — (3,3-4,3) 4C +TURN | +1 EXTRA TURN |
| 33 | 3 | `combat` | 147/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 25/77hp | `move 7` — (4,4-5,4) 4T +TURN | +1 EXTRA TURN |
| 34 | 3 | `combat` | 147/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 25/77hp | `tmove 1 0` — (1,1-2,1) 3X ~26dmg | Dealt 25 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 35 | 3 | `bounty_draft` | 147/180hp 26atk · [0]SNAP SHOT(T1 3/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 4 (HP 147->180) |
| 36 | 4 | `combat` | 180/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (2,1-3,1) 3X ~28dmg | Dealt 28 dmg; Took 36 dmg |
| 37 | 4 | `combat` | 144/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 70/98hp · [1]DUST DRIFTER 81/81hp | `move 8` — (2,4-2,5) 3D+3T | (2,4-2,5) 3D+3T |
| 38 | 4 | `combat` | 144/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 70/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,2-1,2) 3X ~28dmg | Dealt 28 dmg |
| 39 | 4 | `combat` | 144/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 42/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,1-1,1) 3T | Took 12 dmg |
| 40 | 4 | `combat` | 132/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 42/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 12` — (3,2-4,2) 3D+3G +3gold | (3,2-4,2) 3D+3G +3gold |
| 41 | 4 | `combat` | 132/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 42/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,2-1,2) 3X ~28dmg | Dealt 28 dmg |
| 42 | 4 | `combat` | 132/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 14/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 6` — (4,3-5,3) 5T +TURN | +1 EXTRA TURN |
| 43 | 4 | `combat` | 132/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 14/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 9` — (3,5-3,6) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 14 dmg; KO'd CATTLE RUSTLER; +1 EXTRA TURN |
| 44 | 4 | `combat` | 132/180hp 28atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 81/81hp | `move 2` — (1,5-1,6) 3X ~28dmg | Dealt 28 dmg; Took 11 dmg |
| 45 | 4 | `combat` | 121/180hp 28atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 53/81hp | `move 2` — (2,5-2,6) 3D | Took 11 dmg |
| 46 | 4 | `combat` | 110/180hp 28atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 53/81hp | `move 0` — (2,3-2,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 53 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 47 | 4 | `bounty_draft` | 110/180hp 28atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 5 (HP 110->155) |
| 48 | 5 | `combat` | 155/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 11` — [target 1] (6,4-6,5) 3X ~30dmg | Targeted [1] CATTLE RUSTLER; Dealt 30 dmg; Took 28 dmg |
| 49 | 5 | `combat` | 127/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 73/103hp | `move 10` — (5,5-6,5) 3S | (5,5-6,5) 3S |
| 50 | 5 | `combat` | 127/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 73/103hp | `tmove 1 0` — (1,4-1,5) 3S | (1,4-1,5) 3S |
| 51 | 5 | `combat` | 127/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 73/103hp | `tmove 1 0` — (1,6-2,6) 3C | (1,6-2,6) 3C |
| 52 | 5 | `combat` | 127/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 73/103hp | `tmove 1 1` — (1,4-1,5) 3X ~30dmg | Dealt 30 dmg; Took 14 dmg |
| 53 | 5 | `combat` | 113/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 43/103hp | `tmove 1 4` — (2,7-3,7) 3G+3S +3gold | (2,7-3,7) 3G+3S +3gold |
| 54 | 5 | `combat` | 113/180hp 30atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 43/103hp | `tmove 1 4` — (4,0-5,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 43 dmg; KO'd CATTLE RUSTLER |
| 55 | 5 | `combat` | 113/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 0` — (0,0-0,1) 3X ~30dmg | Dealt 30 dmg; Took 18 dmg |
| 56 | 5 | `combat` | 95/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 111/141hp | `move 9` — (4,4-4,5) 3S | Took 15 dmg |
| 57 | 5 | `combat` | 80/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 111/141hp | `tmove 0 0` — (0,6-1,6) 3D | (0,6-1,6) 3D |
| 58 | 5 | `combat` | 80/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 111/141hp | `move 0` — (1,1-2,1) 3S | (1,1-2,1) 3S |
| 59 | 5 | `combat` | 80/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 111/141hp | `tmove 0 2` — (1,4-1,5) 3X ~30dmg | Dealt 30 dmg |
| 60 | 5 | `combat` | 80/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 81/141hp | `move 0` — (1,2-1,3) 3D | Took 15 dmg |
| 61 | 5 | `combat` | 65/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 81/141hp | `move 1` — (0,1-1,1) 3G +3gold | (0,1-1,1) 3G +3gold |
| 62 | 5 | `combat` | 65/180hp 30atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 81/141hp | `move 4` — (3,4-4,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 64 dmg; Took 21 dmg |
| 63 | 5 | `combat` | 44/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 17/141hp | `tmove 0 0` — (1,0-1,1) 3X ~30dmg | Dealt 17 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 64 | 5 | `power_draft` | 44/180hp 30atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Drafted BUCKSHOT (T2 tonic) | Drafted BUCKSHOT (T2 tonic); Started Lv 6 (HP 44->80) |
| 65 | 6 | `combat` | 80/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 11` — (5,1-5,2) 3X ~30dmg | Dealt 30 dmg; Took 19 dmg |
| 66 | 6 | `combat` | 61/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [0]*DUST OUTLAW 83/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 3` — (3,6-3,7) 3X ~30dmg | Dealt 30 dmg; Took 14 dmg |
| 67 | 6 | `combat` | 47/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [0]*DUST OUTLAW 53/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 2` — (1,5-2,5) 3G+4S +TURN +3gold | +1 EXTRA TURN |
| 68 | 6 | `combat` | 47/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 0/11) | [0]*DUST OUTLAW 53/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 13` — (5,6-5,7) 3X ~30dmg | Dealt 30 dmg; Took 14 dmg |
| 69 | 6 | `combat` | 33/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 0/11) | [0]*DUST OUTLAW 23/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 2` — (2,6-2,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 23 dmg; KO'd DUST OUTLAW; +1 EXTRA TURN |
| 70 | 6 | `combat` | 33/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [1]*DUST DRIFTER 90/90hp | `tmove 1 1` — (2,5-2,6) 3X ~30dmg | Dealt 30 dmg |
| 71 | 6 | `combat` | 33/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [1]*DUST DRIFTER 60/90hp | `tmove 1 5` — (4,2-5,2) 3S | Took 29 dmg |
| 72 | 6 | `combat` | 4/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [1]*DUST DRIFTER 60/90hp | `move 3` — (2,5-3,5) 3S | (2,5-3,5) 3S |
| 73 | 6 | `combat` | 4/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 0/11) | [1]*DUST DRIFTER 60/90hp | `move 7` — (5,2-6,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 60 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 74 | 6 | `bounty_draft` | 4/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 7 (HP 4->40) |
| 75 | 7 | `combat` | 40/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 3` — (1,3-1,4) 5X ~65dmg+3C +TURN | Dealt 65 dmg; +1 EXTRA TURN |
| 76 | 7 | `combat` | 40/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [0]*RATTLER BANDIT 63/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 5` — (3,3-3,4) 3X ~34dmg | Dealt 34 dmg; +1 EXTRA TURN |
| 77 | 7 | `combat` | 40/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 4/11) | [0]*RATTLER BANDIT 29/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 1` — (2,4-2,5) 3X ~34dmg | Dealt 29 dmg; KO'd RATTLER BANDIT |
| 78 | 7 | `combat` | 40/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 4/11) | [1]*DUST OUTLAW 118/118hp (0/9) | `tmove 1 0` — (3,3-4,3) 3S | (3,3-4,3) 3S |
| 79 | 7 | `combat` | 40/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 4/11) | [1]*DUST OUTLAW 118/118hp (0/9) | `tmove 1 4` — (4,5-4,6) 3X ~34dmg | Dealt 34 dmg |
| 80 | 7 | `combat` | 40/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 4/11) | [1]*DUST OUTLAW 84/118hp (3/9) | `move 1` — (0,2-1,2) 4T +TURN +4tonic | +1 EXTRA TURN |
| 81 | 7 | `combat` | 40/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 8/11) | [1]*DUST OUTLAW 84/118hp (3/9) | `move 11` — (3,2-3,3) 4T +TURN FIRE:BUCKSHOT | Cast BUCKSHOT; Dealt 66 dmg; +1 EXTRA TURN |
| 82 | 7 | `combat` | 40/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 1/11) | [1]*DUST OUTLAW 18/118hp (3/9) | `tmove 1 5` — (1,1-2,1) 3X ~34dmg | Dealt 18 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 83 | 7 | `bounty_draft` | 40/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 1/11) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 8 (HP 40->76) |
| 84 | 8 | `combat` | 76/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 1` — (0,4-0,5) 3X ~38dmg | Dealt 38 dmg; Took 17 dmg |
| 85 | 8 | `combat` | 59/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [0]*DYNAMITE KID 102/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 10` — (5,6-5,7) 3S | (5,6-5,7) 3S |
| 86 | 8 | `combat` | 59/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [0]*DYNAMITE KID 102/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 5` — (3,6-4,6) 3D | (3,6-4,6) 3D |
| 87 | 8 | `combat` | 59/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [0]*DYNAMITE KID 102/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 5` — (4,3-4,4) 5C +TURN | +1 EXTRA TURN |
| 88 | 8 | `combat` | 59/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [0]*DYNAMITE KID 102/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 4` — (3,5-3,6) 4T +TURN +4tonic | +1 EXTRA TURN |
| 89 | 8 | `combat` | 59/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 4/11) | [0]*DYNAMITE KID 102/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 6` — (5,3-6,3) 3S+5C +TURN | +1 EXTRA TURN |
| 90 | 8 | `combat` | 59/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 4/11) | [0]*DYNAMITE KID 102/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 6` — (5,4-6,4) 3X ~38dmg | Dealt 38 dmg; +1 EXTRA TURN |
| 91 | 8 | `combat` | 59/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 4/11) | [0]*DYNAMITE KID 64/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 0` — (0,2-1,2) 3X ~38dmg | Dealt 38 dmg |
| 92 | 8 | `combat` | 59/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 4/11) | [0]*DYNAMITE KID 26/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 0` — (0,2-1,2) 3S | (0,2-1,2) 3S |
| 93 | 8 | `combat` | 59/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 4/11) | [0]*DYNAMITE KID 26/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 1` — (2,1-2,2) 3D | (2,1-2,2) 3D |
| 94 | 8 | `combat` | 59/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 4/11) | [0]*DYNAMITE KID 26/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 13` — (5,5-6,5) 3T +3tonic | (5,5-6,5) 3T +3tonic |
| 95 | 8 | `combat` | 59/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 7/11) | [0]*DYNAMITE KID 26/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 2` — (2,5-2,6) 3T +3tonic | +1 EXTRA TURN |
| 96 | 8 | `combat` | 59/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 10/11) | [0]*DYNAMITE KID 26/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 0` — (1,3-1,4) 3G +3gold | Took 17 dmg |
| 97 | 8 | `combat` | 42/180hp 38atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 10/11) | [0]*DYNAMITE KID 26/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 0` — (3,5-3,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 26 dmg; KO'd DYNAMITE KID; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 42 dmg; Defeated on Lv 8 |

<details>
<summary>Board States & Raw JSON Replies by Turn (97 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":7} -> move 7 | tok=879p(512c)+5o 397ms
  r0:TCDGXXDD r1:SCGGSXCC r2:STGXGDGS r3:DCXTCSXG r4:SDDSXDDS r5:GDSTXTGD r6:CGGDDGTC
#002 Lv01 T02 [combat] reply={"m":1} -> move 1 | tok=792p(384c)+5o 399ms
  r0:GTXGXXDD r1:TSTGSXCC r2:CCDXGDGS r3:DXGTCSXG r4:TTXSXDDS r5:GDSTXTGD r6:CGGDDGTC
#003 Lv01 T03 [combat] reply={"m":0} -> move 0 | tok=841p(384c)+5o 625ms
  r0:GTGCDGDD r1:TSTGSGCC r2:CCDXGDGS r3:DXGTCSXG r4:TTXSXDDS r5:GDSTXTGD r6:CGGDDGTC
#004 Lv01 T04 [combat] reply={"m":0} -> move 0 | tok=770p(512c)+5o 453ms
  r0:XCSSXDGX r1:GSDCDCXS r2:CCDXSGCC r3:DXGTCDGS r4:TTXSXSXG r5:GDSTXTGS r6:CGGDDGTC
#005 Lv01 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=789p(512c)+9o 536ms
  r0:XSTXXSCG r1:GCDCDDGX r2:CCDXSGXS r3:DXGTCDGS r4:TTXSXSXG r5:GDSTXTGS r6:CGGDDGTC
#006 Lv01 T06 [combat] reply={"m":2} -> move 2 | tok=851p(384c)+5o 468ms
  r0:XSTXXTXT r1:GCDCDSCD r2:CCDXSDGC r3:DXGTCGXD r4:TTXSSDGG r5:GDSTXTGG r6:CGGDDGTC
#007 Lv01 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=761p(384c)+9o 529ms
  r0:XSTXXTCT r1:GCDCDSSD r2:CCDXSDTC r3:DXGTCXCD r4:TTXSSDXG r5:GDSTXTCG r6:CGGDDGTC
#008 Lv01 T08 [combat] reply={"m":1} -> move 1 | tok=801p(384c)+5o 447ms
  r0:XDDXGSXT r1:XSTCXTCD r2:GCDXDDTC r3:CCDTCXCD r4:DXGSSDXG r5:TTXTXTCG r6:CDSDDGTC
#009 Lv01 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=770p(384c)+9o 402ms
  r0:XXCXGSXT r1:XDCGCTCD r2:GSSXDDTC r3:CCTTCXCD r4:DXGSSDXG r5:TTXTXTCG r6:CDSDDGTC
#010 Lv01 T09 [bounty_draft] reply={"p":0} -> pick 0 | tok=680p(384c)+5o 388ms
#011 Lv02 T01 [combat] reply={"m":9} -> move 9 | tok=911p(512c)+5o 444ms
  r0:SXDCGCSC r1:CXTXGGTD r2:SGTCDXSD r3:CDDSTTSS r4:TGTDXDXG r5:XTGXXGDX r6:DTTXCXGG
#012 Lv02 T02 [combat] reply={"m":9} -> move 9 | tok=888p(384c)+5o 455ms
  r0:SSDGCSGD r1:CXTCGTSC r2:SGTXGCTD r3:CDDCDGSD r4:TGTSTXSS r5:XTGDXTXG r6:DTTXCDDX
#013 Lv02 T03 [combat] reply={"m":5} -> move 5 | tok=906p(384c)+5o 413ms
  r0:SSDGXCGG r1:CXTCDGCD r2:SGTXCSSC r3:CDDCGSXD r4:TGTSGTSD r5:XTGDDCSS r6:DTTXCDDX
#014 Lv02 T04 [combat] reply={"m":8} -> move 8 | tok=862p(384c)+5o 497ms
  r0:SSDGXCXG r1:CXTCDGSD r2:SGTXCSCC r3:CDDCGXGD r4:TGTSGTGD r5:XTGDDCCS r6:DTTXCDDX
#015 Lv02 T05 [combat] reply={"m":2} -> move 2 | tok=879p(384c)+5o 387ms
  r0:SSDTGDCG r1:CXTGTSGD r2:SGTCSGCC r3:CDDCDGSD r4:TGTSCSCD r5:XTGDGXGS r6:DTTXGTGX
#016 Lv02 T06 [combat] reply={"m":8} -> move 8 | tok=849p(384c)+5o 402ms
  r0:SGDTGTCG r1:CSTGTDSD r2:STTCSGCC r3:CCDCDDSD r4:TXGSCSCD r5:XGGDGXGS r6:DDTXGTGX
#017 Lv02 T07 [combat] reply={"m":0} -> move 0 | tok=859p(384c)+5o 670ms
  r0:SDTXTXCG r1:CGCXXTSD r2:SSXGSDCC r3:CTDCDDSD r4:TCDCCSCD r5:XXGSDXGS r6:DDTXGTGX
#018 Lv02 T07 [bounty_draft] reply={"p":2} -> pick 2 | tok=680p(384c)+5o 435ms
#019 Lv03 T01 [combat] reply={"m":6} -> move 6 | tok=863p(512c)+5o 467ms
  r0:GSXDGDCD r1:TGTDSGDT r2:SXXCGTXX r3:SCTGTSXG r4:XGTGCGTC r5:CSGTXSTD r6:TSXXDDCT
#020 Lv03 T02 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=919p(384c)+9o 410ms
  r0:GSSTCDCD r1:TGGDGGDT r2:STSDSTXX r3:SCGCGSXG r4:XGTGTGTC r5:CSTGCSTD r6:TSGTDDCT
#021 Lv03 T03 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=959p(384c)+9o 494ms
  r0:GSSTCDGS r1:TGGDGGXT r2:STSDSTGX r3:SCGCGSCG r4:XGTGTGTC r5:CSTGCSTD r6:TSGTDDCT
#022 Lv03 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=848p(384c)+9o 400ms
  r0:GSSTSDGS r1:TGTXTSXT r2:STGCCDGX r3:SCSTSTCG r4:XGGTGSTC r5:CSSDTGTD r6:TSGCCSCT
#023 Lv03 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=870p(384c)+9o 394ms
  r0:GSDDTDDS r1:TGTXTSXT r2:STGCCDXX r3:SCSTSTGG r4:XGGTGSXC r5:CSSDTGGD r6:TSGCCSCC
#024 Lv03 T06 [combat] reply={"m":0} -> move 0 | tok=875p(384c)+5o 402ms
  r0:GSXSTTDS r1:TGTXTSST r2:STGCCDCX r3:SCSTSTDG r4:XGGTGSGC r5:CSSDTGGD r6:TSGCCSCC
#025 Lv03 T07 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=889p(384c)+9o 401ms
  r0:GSXSXTDS r1:TGTSCCGS r2:STGXTDXX r3:SCSTSTSG r4:XGGTGSGC r5:CSSDTGGD r6:TSGCCSCC
#026 Lv03 T08 [combat] reply={"m":5} -> move 5 | tok=917p(384c)+5o 389ms
  r0:GTTGXTDS r1:TSXSDCGS r2:SGSTXDXX r3:STTSCTSG r4:XCGSXSGC r5:CSSDTGGD r6:TSGCCSCC
#027 Lv03 T09 [combat] reply={"m":3} -> move 3 | tok=827p(384c)+5o 381ms
  r0:GTTCXTDS r1:TSXSDCGS r2:SGTCXDXX r3:STTSCTSG r4:XCGGXSGC r5:CSSDTGGD r6:TSGCCSCC
#028 Lv03 T10 [combat] reply={"m":0} -> move 0 | tok=848p(384c)+5o 406ms
  r0:TDSCXTDG r1:GSXSDXSC r2:SGTCDCTS r3:STTSCTGT r4:XCGGXSTC r5:CSSDTGDD r6:TSGCCSCC
#029 Lv03 T11 [combat] reply={"m":0} -> move 0 | tok=858p(384c)+5o 521ms
  r0:XXTSXTDG r1:GDXCDXSC r2:SGTCDCTS r3:STTSCTGT r4:XCGGXSTC r5:CSSDTGDD r6:TSGCCSCC
#030 Lv03 T12 [combat] reply={"m":0} -> move 0 | tok=865p(384c)+5o 466ms
  r0:XSSTXTDG r1:GDDCDXSC r2:SGTCDCTS r3:STSSCTGT r4:XCGGXSTC r5:CSSDTGDD r6:TSGCCSCC
#031 Lv03 T13 [combat] reply={"m":6} -> move 6 | tok=911p(384c)+5o 427ms
  r0:SGSCXTDG r1:XXCDCXSC r2:GDCTDCTS r3:TGTCCTGT r4:XCGGXSTC r5:CSSDTGDD r6:TSGCCSCC
#032 Lv03 T14 [combat] reply={"m":5} -> move 5 | tok=907p(384c)+5o 470ms
  r0:STDDXCTC r1:XGSCCTDG r2:GXCDDXSC r3:TDCTCCTS r4:XCTCXTGT r5:CSSDTSTC r6:TSGCSGDD
#033 Lv03 T15 [combat] reply={"m":7} -> move 7 | tok=898p(384c)+5o 395ms
  r0:STXSCXTC r1:XGDDXCDG r2:GXSCCTSC r3:TDCDDXTS r4:XCTTXTGT r5:CSSDTSTC r6:TSGCSGDD
#034 Lv03 T16 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=869p(384c)+9o 416ms
  r0:STSGGDTC r1:XGXSCXDG r2:GXDDXCSC r3:TDSCCTTS r4:XCCDDXGT r5:CSSDXSTC r6:TSGCSGDD
#035 Lv03 T16 [bounty_draft] reply={"p":2} -> pick 2 | tok=691p(384c)+5o 485ms
#036 Lv04 T01 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=855p(512c)+9o 448ms
  r0:DXCGDSDT r1:DTTXSSXX r2:TGXXTDTT r3:XXGCTXTS r4:STSDDGGS r5:SSTDCTGC r6:DXTXCSCG
#037 Lv04 T02 [combat] reply={"m":8} -> move 8 | tok=945p(384c)+5o 442ms
  r0:CDXTDDSS r1:TCDCDSDT r2:GTDSTDTT r3:XGGCTXTS r4:STSDDGGS r5:SSTDCTGC r6:DXTXCSCG
#038 Lv04 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=919p(384c)+9o 394ms
  r0:XXCTXDCG r1:CDXCDGDC r2:TCDSXDGT r3:GTDCTXSS r4:XGGDDGGS r5:STTDCTGC r6:DXTXCSCG
#039 Lv04 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=899p(384c)+9o 426ms
  r0:STXCXDCG r1:CGSTDGDC r2:TTCSXDGT r3:GTDCTXSS r4:XGGDDGGS r5:STTDCTGC r6:DXTXCSCG
#040 Lv04 T05 [combat] reply={"t":0,"m":12} -> tmove 0 12 | tok=949p(384c)+9o 487ms
  r0:STSDCDCG r1:CSSTDGDC r2:TTCSXDGT r3:GGDCTXSS r4:XGGDDGGS r5:STTDCTGC r6:DXTXCSCG
#041 Lv04 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=865p(384c)+9o 499ms
  r0:GXDXDGCG r1:SCXGSDDC r2:CGCGCGGT r3:TDSTXXSS r4:XGCCTGGS r5:STTDCTGC r6:DXTXCSCG
#042 Lv04 T07 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=908p(384c)+9o 500ms
  r0:GCDCGXXG r1:SCXCTGCC r2:CGDGSGGT r3:TDCGCXSS r4:XGSTXGGS r5:STTDTTGC r6:DXTXCSCG
#043 Lv04 T08 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=994p(384c)+9o 1085ms
  r0:GXGTCCXG r1:SCDCGXCC r2:CCXCTGGT r3:TGDGSGSS r4:XDCGCXGS r5:SGSDXGGC r6:DXTXCSCG
#044 Lv04 T09 [combat] reply={"m":2} -> move 2 | tok=831p(384c)+5o 407ms
  r0:GXGTCCXG r1:SCDCGXGC r2:CCXCTGXT r3:TGDGSSTS r4:XDCGCXXS r5:SGSDXGCC r6:DXTXCSCG
#045 Lv04 T10 [combat] reply={"m":2} -> move 2 | tok=800p(384c)+5o 508ms
  r0:GXGTXXGG r1:SCDTGXDC r2:CCXCCDST r3:TGDGTGDS r4:XDCGSSTS r5:SGSDCGCC r6:DXTXCSCG
#046 Lv04 T11 [combat] reply={"m":0} -> move 0 | tok=784p(384c)+5o 490ms
  r0:GXGSGSDG r1:SCDTXSSG r2:CCXTGDXC r3:TGDGTDST r4:XDCGSXGS r5:SGSDGXTS r6:DXTXCSCG
#047 Lv04 T11 [bounty_draft] reply={"p":0} -> pick 0 | tok=688p(384c)+5o 503ms
#048 Lv05 T01 [combat] reply={"t":1,"m":11} -> tmove 1 11 | tok=931p(384c)+9o 475ms
  r0:DSXDGGCS r1:GXCSGGXG r2:XXTGXXCT r3:TGCTTGTD r4:STSSGXSS r5:GCTDTSGD r6:TDCTXDXX
#049 Lv05 T02 [combat] reply={"m":10} -> move 10 | tok=895p(384c)+5o 490ms
  r0:DCSSCSCG r1:GDCCXDGS r2:XXTSGCCG r3:TGCTTDCT r4:STSSGCTD r5:GCTDTXSS r6:TDCTDSGD
#050 Lv05 T03 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=863p(384c)+9o 430ms
  r0:DCTGDSTS r1:GDSSXSCG r2:XXTSGDGS r3:TGCTTCCG r4:STSSGDCT r5:GCTDTCTD r6:TDCTDXGD
#051 Lv05 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=848p(384c)+9o 468ms
  r0:DCXXTSDT r1:GDTGDXCG r2:XXTSGDGS r3:TGCTTCCG r4:STSSGDCT r5:GCTDTCTD r6:TDCTDXGD
#052 Lv05 T05 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=957p(384c)+9o 486ms
  r0:DTGTTSCT r1:GCXXDXCG r2:XDTGGDDS r3:TXTSTCDG r4:TGCTGDGT r5:GCTDTCTD r6:TDCTDXGD
#053 Lv05 T06 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=946p(384c)+9o 423ms
  r0:DTDGTDTT r1:GCSDSDXG r2:XDSTTGGS r3:TXGSTSSG r4:TGCCGSGT r5:GCGDTCTD r6:TDCTDXGD
#054 Lv05 T07 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=841p(384c)+9o 479ms
  r0:TSCGTSCC r1:CTSGSGCC r2:GTDDTDTT r3:GCSTTDXG r4:DDSSGSGT r5:GXGDTCTD r6:XDCTDXGD
#055 Lv05 T08 [combat] reply={"m":0} -> move 0 | tok=949p(384c)+5o 407ms
  r0:XSXXGCXD r1:TTCGTSCC r2:DTTGSGCC r3:TCCTTDXG r4:CDCSGSGT r5:DXGDTCTD r6:XDCTDXGD
#056 Lv05 T09 [combat] reply={"m":9} -> move 9 | tok=891p(384c)+5o 475ms
  r0:XCXTGCXD r1:SDGGTSCC r2:DTTGSGCC r3:TCGTTDXG r4:CDSSGSGT r5:DXGDTCTD r6:XDCTDXGD
#057 Lv05 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=824p(384c)+9o 411ms
  r0:TGGSXCDX r1:XCSDTDXD r2:SDCXGSCC r3:DTCCSDXG r4:TCSSTGGT r5:CDSDTCTD r6:DDCTDXGD
#058 Lv05 T11 [combat] reply={"m":0} -> move 0 | tok=809p(384c)+5o 397ms
  r0:TGCSXSTG r1:XSGDTCXX r2:SDSXGSCC r3:DTGCSDXG r4:TCSSTGGT r5:CDSDTCTD r6:DDCTDXGD
#059 Lv05 T12 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=877p(384c)+9o 481ms
  r0:SSDSCSTG r1:TGDSXCXX r2:XDCDTSCC r3:DTGXGDXG r4:TCGCTGGT r5:CDSDTCTD r6:DDCTDXGD
#060 Lv05 T13 [combat] reply={"m":0} -> move 0 | tok=813p(384c)+5o 409ms
  r0:XGXDCGTC r1:TGDSCSTG r2:XDCDTSCC r3:DTGXGDXG r4:TCGCTGGT r5:CDSDTCTD r6:DDCTDXGD
#061 Lv05 T14 [combat] reply={"m":1} -> move 1 | tok=861p(384c)+5o 679ms
  r0:GCGCCGTC r1:TGSDCSTG r2:XDCCTSCC r3:DTGXGDXG r4:TCGCTGGT r5:CDSDTCTD r6:DDCTDXGD
#062 Lv05 T15 [combat] reply={"m":4} -> move 4 | tok=834p(384c)+5o 515ms
  r0:XXTDCGTC r1:TCDCCSTG r2:XDSDTSCC r3:DTGXGDXG r4:TCGCTGGT r5:CDSDTCTD r6:DDCTDXGD
#063 Lv05 T16 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=769p(384c)+9o 513ms
  r0:XSDSTXGC r1:TXTDCSTG r2:XDSXTGTC r3:DTGGSSCG r4:TCGCGDXT r5:CDSDSCTD r6:DDCTDXGD
#064 Lv05 T16 [power_draft] reply={"p":1} -> pick 1 | tok=719p(384c)+5o 451ms
#065 Lv06 T01 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=1012p(384c)+9o 426ms
  r0:XCSTGDTG r1:GSTXXGSX r2:SGTSXTXC r3:CSSCCGGT r4:SXCSDDXX r5:TTXXTCDX r6:XXCGXCCD
#066 Lv06 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=871p(384c)+9o 480ms
  r0:CDGDTSGG r1:XDGCSDTX r2:CSTCDGSC r3:SCDTGTXT r4:CXGSXGGX r5:TGSXTCXX r6:XSCGXCCD
#067 Lv06 T03 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=927p(384c)+9o 476ms
  r0:CDGCXCDT r1:XDGDSGSS r2:CSTCGSGD r3:SCDCCDTX r4:CXGSSGSX r5:TGSTDCXC r6:XSCGGCCD
#068 Lv06 T04 [combat] reply={"t":0,"m":13} -> tmove 0 13 | tok=1019p(384c)+9o 404ms
  r0:CDGCSDXT r1:XDGDCCGT r2:CSTCXCDD r3:SCDCCDTX r4:CXGSSGSX r5:TGSTDCXC r6:XSCGGCCD
#069 Lv06 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=874p(384c)+9o 397ms
  r0:CDGTCCGC r1:XDGSSDGS r2:CSTXXCDG r3:SCDDCDTT r4:CXGSSGST r5:TGSTDCCD r6:XSCGGCCD
#070 Lv06 T06 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=835p(384c)+9o 500ms
  r0:CDGTDSTC r1:XDGSSDXS r2:CSTXXCXD r3:SCDDCDTT r4:CXGSSGST r5:TGSTDCCD r6:XSCGGCCD
#071 Lv06 T07 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=850p(384c)+9o 438ms
  r0:CDTXXSTC r1:XDGTSDXS r2:CSTSXTCD r3:SCDDCCTT r4:CXGSSGST r5:TGSTDCCD r6:XSCGGCCD
#072 Lv06 T08 [combat] reply={"m":3} -> move 3 | tok=971p(384c)+5o 457ms
  r0:CDGDCCXS r1:XDTGCCTC r2:CSGTXSDS r3:SCTSSTCD r4:CXDDGSST r5:TGGTDDCD r6:XSCGGTCD
#073 Lv06 T09 [combat] reply={"m":7} -> move 7 | tok=900p(384c)+5o 493ms
  r0:CDCTDTCD r1:XDTDXSXT r2:CSGGCCDS r3:SCTTXTCD r4:CXDDGSST r5:TGGTDDCD r6:XSCGGTCD
#074 Lv06 T09 [bounty_draft] reply={"p":1} -> pick 1 | tok=714p(384c)+5o 402ms
#075 Lv07 T01 [combat] reply={"m":3} -> move 3 | tok=976p(384c)+5o 406ms
  r0:DCTSSXGC r1:DXXCXSDX r2:XGTXCTDG r3:GGSXCTXG r4:CSSGXXCC r5:STTDDCCD r6:CCXDTXDG
#076 Lv07 T02 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=992p(384c)+9o 411ms
  r0:DGSDDGGC r1:DCCTGXDX r2:XGTTXTDG r3:GGTXSTXG r4:CSSGXXCC r5:STTDDCCD r6:CCXDTXDG
#077 Lv07 T03 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=893p(384c)+9o 482ms
  r0:DGTCXCGC r1:DCSDXGDX r2:XGCTCXDG r3:GGTSDTXG r4:CSSGGXCC r5:STTDDCCD r6:CCXDTXDG
#078 Lv07 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=823p(384c)+9o 508ms
  r0:DXTCDCGC r1:DTSDSGDX r2:XCCTXCDG r3:GCTSDTXG r4:CSSGGXCC r5:STTDDCCD r6:CCXDTXDG
#079 Lv07 T05 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=869p(384c)+9o 485ms
  r0:DTSXDDSS r1:DXTCSCGC r2:XTSDXGDX r3:GCCTDCDG r4:CCTGGTXG r5:STTDDXCD r6:CCXDTXDG
#080 Lv07 T06 [combat] reply={"m":1} -> move 1 | tok=1035p(384c)+5o 502ms
  r0:DTSTTSTS r1:DXTXSGSC r2:XTSCSTGX r3:GCCTXSDG r4:CCTGGCTG r5:STTDDGCD r6:CCXDTCDG
#081 Lv07 T07 [combat] reply={"m":11} -> move 11 | tok=1057p(384c)+5o 492ms
  r0:DXDSTSTS r1:DXSXSGSC r2:XTTCSTGX r3:GCCTXSDG r4:CCTGGCTG r5:STTDDGCD r6:CCXDTCDG
#082 Lv07 T08 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=1052p(384c)+9o 539ms
  r0:DXSSTSTS r1:DXCXSGSC r2:XTXCSTGX r3:GCSCXSDG r4:CCDGGCTG r5:STSDDGCD r6:CCXDTCDG
#083 Lv07 T08 [bounty_draft] reply={"p":1} -> pick 1 | tok=707p(384c)+5o 466ms
#084 Lv08 T01 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=960p(384c)+9o 490ms
  r0:DSDDXTXX r1:TGCXCTSC r2:XSDGCGXS r3:GCTCGTXG r4:SXGCSXDD r5:TXXSCGGS r6:DCCGGCXD
#085 Lv08 T02 [combat] reply={"m":10} -> move 10 | tok=949p(384c)+5o 480ms
  r0:DSDDTGDX r1:TGCXCTCC r2:XSDGCGTS r3:GCTCGTSG r4:SXGCSDSD r5:TXXSCGGS r6:DCCGGCXD
#086 Lv08 T03 [combat] reply={"m":5} -> move 5 | tok=932p(384c)+5o 410ms
  r0:SDXSTGGX r1:TGCXCTGC r2:XSDGCGDS r3:GCTCGTDG r4:SXGCSDCD r5:TXXSCGTG r6:DCCGGCXD
#087 Lv08 T04 [combat] reply={"m":5} -> move 5 | tok=945p(384c)+5o 497ms
  r0:SDXCXSSC r1:TGCSTTGX r2:XSDXCGTC r3:GCTGCTDS r4:SXGCGCCG r5:TXXCSTTG r6:DCCSCCXD
#088 Lv08 T05 [combat] reply={"m":4} -> move 4 | tok=983p(384c)+5o 395ms
  r0:SDXCDXTC r1:TGCSCSSX r2:XSDXCTGC r3:GCTGXGTS r4:SXGGTTDG r5:TXXCSTTG r6:DCCSCCXD
#089 Lv08 T06 [combat] reply={"m":6,"t":0} -> tmove 0 6 | tok=927p(384c)+9o 524ms
  r0:SDXCDTTC r1:TGCSCXSX r2:XSDXCDGC r3:GCTGXGGS r4:SXGGTXDG r5:TXXCSSTG r6:DCCSCCXD
#090 Lv08 T07 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=891p(384c)+9o 520ms
  r0:SGCDTDTC r1:TDXGSDSX r2:XGCCDTGC r3:GSDSCXGS r4:SCTXCDDG r5:TXGGXGTG r6:DXXGTXXD
#091 Lv08 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=896p(384c)+9o 462ms
  r0:SGCXXGDC r1:TDXGXCSX r2:XGCCTCTC r3:GSDSDTGS r4:SCTXCXGG r5:TXGGCDDG r6:DXXGTGTD
#092 Lv08 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=993p(384c)+9o 480ms
  r0:SGGSSGTC r1:TDSGXGDC r2:XGGCTCSX r3:GSDSDCTC r4:SCTXCTGS r5:TXGGCXGG r6:DXXGTGTG
#093 Lv08 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=940p(384c)+9o 481ms
  r0:CXSSCGTC r1:SGDGXGDC r2:TDGCTCSX r3:XSDSDCTC r4:SCTXCTGS r5:TXGGCXGG r6:DXXGTGTG
#094 Lv08 T11 [combat] reply={"t":0,"m":13} -> tmove 0 13 | tok=991p(384c)+9o 413ms
  r0:CCTGCTCT r1:SXCSXGTC r2:TGCGTGDC r3:XGSCDCSX r4:SCTXCCTC r5:TXGGCTGS r6:DXXGTXTG
#095 Lv08 T12 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=868p(384c)+9o 497ms
  r0:CDSGGTGT r1:SXTSCTCC r2:TGCGXGTC r3:XGSCTGDX r4:SCTXDCSC r5:TXGGCCTS r6:DXXGCXGG
#096 Lv08 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=839p(384c)+9o 537ms
  r0:CDSGDTCS r1:SXTSGSGT r2:TGCGXDGC r3:XGSCTGDX r4:SCTXDCSC r5:TXGGCCTS r6:DXXGCXGG
#097 Lv08 T14 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=822p(384c)+9o 462ms
  r0:CDSGDTCS r1:SXTXSSGT r2:TGCCXDGC r3:XGSDTGDX r4:SCTXDCSC r5:TXGGCCTS r6:DXXGCXGG
```

</details>
