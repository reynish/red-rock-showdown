# Game 01 · DEPUTY (Balanced) — DEFEAT @ LV 15

- **Agent:** `DEPUTY` (Balanced persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 15** (`defeat`, Level `15/15`, Stage `3`)
- **Final Hero:** LV `15` | HP `0/300` | SHD `0` | ATK `46` | Mult `1.3x`
- **Final Powers (3/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] TAKE COVER` (T2 cactus, 10g) · `[2] QUICK DRAW` (T2 star, 10g)
- **Bounties Picked (12):** `iron_sights`, `iron_sights`, `saloon_tonic`, `iron_sights`, `iron_sights`, `iron_sights`, `saloon_tonic`, `saloon_tonic`, `iron_sights`, `saloon_tonic`, `bandolier_charge`, `bandolier_charge`
- **Combat Telemetry:** `223` swaps | `65` extra turns | `4225` dmg dealt | `1421` dmg taken
- **LLM Usage & Timing:** `237` decisions (`0` fallbacks) | Prompt `208,706` tok (Cached `91,264` tok, `43.7%`) | Completion `1,845` tok | Total `210,551` tok | `107.87s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 7` — (5,7-6,7) 3S | Took 14 dmg |
| 2 | 1 | `combat` | 166/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 68/68hp | `move 7` — (4,1-4,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg |
| 3 | 1 | `combat` | 166/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 38/68hp | `move 4` — (3,1-3,2) 3G +3gold | Dealt 22 dmg; Took 12 dmg |
| 4 | 1 | `combat` | 154/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 16/68hp | `tmove 0 7` — (4,5-4,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 16 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 5 | 1 | `bounty_draft` | 154/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 2 (HP 154->180) |
| 6 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `tmove 0 5` — (5,5-6,5) 3X ~22dmg+3S | Dealt 22 dmg; +1 EXTRA TURN |
| 7 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 65/87hp | `move 5` — (4,4-4,5) 4T+3C +TURN | +1 EXTRA TURN |
| 8 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 65/87hp | `move 0` — (0,3-1,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 9 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 65/87hp | `tmove 0 1` — (1,2-2,2) 4S +TURN | +1 EXTRA TURN |
| 10 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 65/87hp | `tmove 0 0` — (1,2-2,2) 3C | Took 11 dmg |
| 11 | 2 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 65/87hp | `tmove 0 2` — (2,4-2,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 62 dmg; Took 11 dmg |
| 12 | 2 | `combat` | 158/180hp 22atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 3/87hp | `tmove 0 2` — (1,5-1,6) 3S | Took 11 dmg |
| 13 | 2 | `combat` | 147/180hp 22atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 3/87hp | `tmove 0 0` — (0,3-1,3) 3D | +1 EXTRA TURN |
| 14 | 2 | `combat` | 147/180hp 22atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 3/87hp | `tmove 0 2` — (2,4-2,5) 3S | +1 EXTRA TURN |
| 15 | 2 | `combat` | 147/180hp 22atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 3/87hp | `tmove 0 2` — (2,2-3,2) 3G+3T FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 3 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 16 | 2 | `bounty_draft` | 147/180hp 22atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 3 (HP 147->180) |
| 17 | 3 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 1` — (2,3-2,4) 3D | Took 11 dmg |
| 18 | 3 | `combat` | 169/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 5` — (3,3-4,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 19 | 3 | `combat` | 169/180hp 26atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 6` — (5,7-6,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 43 dmg |
| 20 | 3 | `combat` | 169/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 34/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 1` — (1,3-2,3) 3X ~26dmg | Dealt 26 dmg |
| 21 | 3 | `combat` | 169/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 8/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 9` — (5,2-6,2) 3D | +1 EXTRA TURN |
| 22 | 3 | `combat` | 169/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 8/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 2` — (5,4-5,5) 3X ~26dmg | Dealt 8 dmg; KO'd DUST DRIFTER |
| 23 | 3 | `combat` | 169/180hp 26atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 1` — (0,3-1,3) 3T | Took 16 dmg |
| 24 | 3 | `combat` | 153/180hp 26atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 2` — (1,5-1,6) 3X ~26dmg | Dealt 26 dmg |
| 25 | 3 | `combat` | 153/180hp 26atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 51/77hp | `move 4` — (3,3-3,4) 3G+3T FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 43 dmg; Took 11 dmg |
| 26 | 3 | `combat` | 142/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 8/77hp | `tmove 1 1` — (1,2-1,3) 3D | (1,2-1,3) 3D |
| 27 | 3 | `combat` | 142/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 8/77hp | `tmove 1 3` — (3,0-3,1) 4T +TURN | +1 EXTRA TURN |
| 28 | 3 | `combat` | 142/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 8/77hp | `tmove 1 0` — (0,0-1,0) 3S | (0,0-1,0) 3S |
| 29 | 3 | `combat` | 142/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 8/77hp | `tmove 1 6` — (4,2-5,2) 3D | Took 11 dmg |
| 30 | 3 | `combat` | 131/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 8/77hp | `move 1` — (3,5-4,5) 3G +3gold | Took 13 dmg |
| 31 | 3 | `combat` | 118/180hp 26atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 8/77hp | `tmove 1 0` — (1,4-1,5) 3X ~26dmg | Dealt 8 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 32 | 3 | `bounty_draft` | 118/180hp 26atk · [0]SNAP SHOT(T1 4/6) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 4 (HP 118->192) |
| 33 | 4 | `combat` | 192/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 7` — (5,3-6,3) 4D +TURN | +1 EXTRA TURN |
| 34 | 4 | `combat` | 192/210hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (3,3-3,4) 3X ~26dmg | Dealt 26 dmg |
| 35 | 4 | `combat` | 192/210hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 72/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 4` — (1,1-1,2) 3X ~26dmg | Dealt 26 dmg |
| 36 | 4 | `combat` | 192/210hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 46/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (0,5-1,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 43 dmg |
| 37 | 4 | `combat` | 192/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 3/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (2,0-2,1) 4T +TURN | +1 EXTRA TURN |
| 38 | 4 | `combat` | 192/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 3/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 6` — (2,2-2,3) 3D | (2,2-2,3) 3D |
| 39 | 4 | `combat` | 192/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 3/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 6` — (3,6-4,6) 3S | (3,6-4,6) 3S |
| 40 | 4 | `combat` | 192/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 3/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 2` — (0,5-1,5) 4S +TURN | +1 EXTRA TURN |
| 41 | 4 | `combat` | 192/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 3/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 9` — (5,5-5,6) 3D | Took 12 dmg |
| 42 | 4 | `combat` | 180/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 3/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 6` — (4,4-4,5) 3X ~26dmg | Dealt 3 dmg; KO'd CATTLE RUSTLER |
| 43 | 4 | `combat` | 180/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 0` — (2,2-3,2) 3S | Took 13 dmg |
| 44 | 4 | `combat` | 167/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 8` — (3,0-3,1) 3X ~26dmg | Dealt 26 dmg |
| 45 | 4 | `combat` | 167/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 55/81hp | `move 0` — (1,3-2,3) 3X ~26dmg | Dealt 26 dmg |
| 46 | 4 | `combat` | 167/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 29/81hp | `tmove 1 0` — (2,0-3,0) 3T | (2,0-3,0) 3T |
| 47 | 4 | `combat` | 167/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 29/81hp | `tmove 1 0` — (0,2-1,2) 3T | +1 EXTRA TURN |
| 48 | 4 | `combat` | 167/210hp 26atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 29/81hp | `move 10` — (1,4-2,4) 4S +TURN | +1 EXTRA TURN |
| 49 | 4 | `combat` | 167/210hp 26atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 29/81hp | `tmove 1 0` — (0,1-1,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 29 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 50 | 4 | `bounty_draft` | 167/210hp 26atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 5 (HP 167->209) |
| 51 | 5 | `combat` | 209/210hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 9` — [target 1] (5,4-5,5) 5X ~57dmg +TURN | Targeted [1] CATTLE RUSTLER; Dealt 57 dmg; +1 EXTRA TURN |
| 52 | 5 | `combat` | 209/210hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 46/103hp | `tmove 1 4` — (2,3-2,4) 5G +TURN +5gold | +1 EXTRA TURN |
| 53 | 5 | `combat` | 209/210hp 30atk · [0]SNAP SHOT(T1 5/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 46/103hp | `tmove 1 0` — (1,3-2,3) 3T | Dealt 36 dmg |
| 54 | 5 | `combat` | 209/210hp 30atk · [0]SNAP SHOT(T1 5/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 10/103hp | `tmove 1 3` — (5,4-5,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 10 dmg; KO'd CATTLE RUSTLER |
| 55 | 5 | `combat` | 209/210hp 30atk · [0]SNAP SHOT(T1 2/6) | [0]*SALOON BRAWLER 141/141hp | `move 0` — (0,3-0,4) 3X ~30dmg | Dealt 30 dmg; Took 15 dmg |
| 56 | 5 | `combat` | 194/210hp 30atk · [0]SNAP SHOT(T1 2/6) | [0]*SALOON BRAWLER 111/141hp | `move 3` — (2,2-3,2) 4D +TURN | +1 EXTRA TURN |
| 57 | 5 | `combat` | 194/210hp 30atk · [0]SNAP SHOT(T1 2/6) | [0]*SALOON BRAWLER 111/141hp | `move 5` — (2,5-2,6) 4S +TURN | +1 EXTRA TURN |
| 58 | 5 | `combat` | 194/210hp 30atk · [0]SNAP SHOT(T1 2/6) | [0]*SALOON BRAWLER 111/141hp | `move 5` — (2,6-2,7) 3X ~30dmg | Dealt 30 dmg |
| 59 | 5 | `combat` | 194/210hp 30atk · [0]SNAP SHOT(T1 2/6) | [0]*SALOON BRAWLER 81/141hp | `move 5` — (2,4-3,4) 3S | Took 15 dmg |
| 60 | 5 | `combat` | 179/210hp 30atk · [0]SNAP SHOT(T1 2/6) | [0]*SALOON BRAWLER 81/141hp | `tmove 0 9` — (3,5-4,5) 3G +3gold | (3,5-4,5) 3G +3gold |
| 61 | 5 | `combat` | 179/210hp 30atk · [0]SNAP SHOT(T1 5/6) | [0]*SALOON BRAWLER 81/141hp | `tmove 0 6` — (6,5-6,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 50 dmg |
| 62 | 5 | `combat` | 179/210hp 30atk · [0]SNAP SHOT(T1 2/6) | [0]*SALOON BRAWLER 31/141hp | `move 3` — (1,4-2,4) 4S +TURN | +1 EXTRA TURN |
| 63 | 5 | `combat` | 179/210hp 30atk · [0]SNAP SHOT(T1 2/6) | [0]*SALOON BRAWLER 31/141hp | `tmove 0 0` — (1,4-2,4) 3X ~30dmg | Dealt 30 dmg |
| 64 | 5 | `combat` | 179/210hp 30atk · [0]SNAP SHOT(T1 2/6) | [0]*SALOON BRAWLER 1/141hp | `move 2` — (2,3-2,4) 3X ~30dmg | Dealt 1 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 65 | 5 | `power_draft` | 179/210hp 30atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 1` — Drafted TAKE COVER (T2 cactus) | Drafted TAKE COVER (T2 cactus); Started Lv 6 (HP 179->210) |
| 66 | 6 | `combat` | 210/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 1` — (0,2-0,3) 5T +TURN | +1 EXTRA TURN |
| 67 | 6 | `combat` | 210/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 4` — (3,3-3,4) 3S+3C +3cactus | Took 14 dmg |
| 68 | 6 | `combat` | 196/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 1 5` — [target 1] (5,1-5,2) 3X ~30dmg | Targeted [1] DUST DRIFTER; Dealt 30 dmg |
| 69 | 6 | `combat` | 196/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]DUST OUTLAW 113/113hp (3/9) · [1]*DUST DRIFTER 60/90hp | `move 3` — (2,3-2,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 70 | 6 | `combat` | 196/210hp 30atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 3/10) | [0]DUST OUTLAW 113/113hp (3/9) · [1]*DUST DRIFTER 60/90hp | `tmove 1 1` — (2,4-3,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 60 dmg; KO'd DUST DRIFTER |
| 71 | 6 | `combat` | 196/210hp 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10) | [0]*DUST OUTLAW 113/113hp (6/9) | `move 1` — (1,5-2,5) 3S | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 72 | 6 | `combat` | 176/210hp 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10) | [0]*DUST OUTLAW 113/113hp (0/9) | `move 1` — (2,0-3,0) 3S | Took 18 dmg |
| 73 | 6 | `combat` | 158/210hp 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10) | [0]*DUST OUTLAW 113/113hp (0/9) | `move 1` — (0,3-1,3) 4D +TURN | +1 EXTRA TURN |
| 74 | 6 | `combat` | 158/210hp 30atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 3/10) | [0]*DUST OUTLAW 113/113hp (0/9) | `move 1` — (1,6-1,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 50 dmg |
| 75 | 6 | `combat` | 158/210hp 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10) | [0]*DUST OUTLAW 63/113hp (0/9) | `move 5` — (2,6-2,7) 3S+3C +3cactus | Took 15 dmg |
| 76 | 6 | `combat` | 143/210hp 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10) | [0]*DUST OUTLAW 63/113hp (0/9) | `move 5` — (3,4-3,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 77 | 6 | `combat` | 143/210hp 30atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 6/10) | [0]*DUST OUTLAW 63/113hp (0/9) | `move 0` — (0,6-0,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 50 dmg |
| 78 | 6 | `combat` | 143/210hp 30atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 6/10) | [0]*DUST OUTLAW 13/113hp (0/9) | `tmove 0 1` — (1,2-2,2) 3X ~30dmg | Dealt 13 dmg; KO'd DUST OUTLAW; Cleared Lv 6 -> bounty_draft |
| 79 | 6 | `bounty_draft` | 143/210hp 30atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 6/10) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 7 (HP 143->185) |
| 80 | 7 | `combat` | 185/210hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 1` — (1,3-2,3) 3X ~34dmg | Dealt 34 dmg; Took 15 dmg |
| 81 | 7 | `combat` | 170/210hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*RATTLER BANDIT 94/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 5` — (4,5-5,5) 3S | (4,5-5,5) 3S |
| 82 | 7 | `combat` | 170/210hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*RATTLER BANDIT 94/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 4` — (3,1-4,1) 3C +3cactus | (3,1-4,1) 3C +3cactus |
| 83 | 7 | `combat` | 170/210hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [0]*RATTLER BANDIT 94/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `move 5` — (3,5-4,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 84 | 7 | `combat` | 170/210hp 34atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 6/10) | [0]*RATTLER BANDIT 94/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 0` — (0,3-0,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; Took 15 dmg |
| 85 | 7 | `combat` | 155/210hp 34atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10) | [0]*RATTLER BANDIT 38/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 4` — (5,5-6,5) 3X ~34dmg | Dealt 34 dmg |
| 86 | 7 | `combat` | 155/210hp 34atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 9/10) | [0]*RATTLER BANDIT 4/128hp (6/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 9` — (5,3-6,3) 4T +TURN | +1 EXTRA TURN |
| 87 | 7 | `combat` | 155/210hp 34atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 9/10) | [0]*RATTLER BANDIT 4/128hp (6/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 0` — (0,0-1,0) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 46 HP; Blocked 32 dmg |
| 88 | 7 | `combat` | 201/210hp +3shd 34atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 2/10) | [0]*RATTLER BANDIT 4/128hp (6/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 1` — (2,2-3,2) 3S+3C +3cactus | Dealt 4 dmg; KO'd RATTLER BANDIT; Took 12 dmg (3 blocked) |
| 89 | 7 | `combat` | 189/210hp 34atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 5/10) | [1]*DUST OUTLAW 118/118hp (3/9) | `move 0` — (0,4-1,4) 3T | (0,4-1,4) 3T |
| 90 | 7 | `combat` | 189/210hp 34atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 5/10) | [1]*DUST OUTLAW 118/118hp (6/9) | `move 3` — (1,3-2,3) 4S +TURN | +1 EXTRA TURN |
| 91 | 7 | `combat` | 189/210hp 34atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 5/10) | [1]*DUST OUTLAW 118/118hp (6/9) | `move 2` — (1,4-2,4) 4D +TURN | +1 EXTRA TURN |
| 92 | 7 | `combat` | 189/210hp 34atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 5/10) | [1]*DUST OUTLAW 118/118hp (6/9) | `move 1` — (1,4-1,5) 4G +TURN +4gold | Dealt 41 dmg; +1 EXTRA TURN |
| 93 | 7 | `combat` | 189/210hp 34atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 5/10) | [1]*DUST OUTLAW 77/118hp (6/9) | `tmove 1 1` — (3,6-4,6) 3X ~34dmg | Dealt 34 dmg; Took 15 dmg |
| 94 | 7 | `combat` | 174/210hp 34atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 5/10) | [1]*DUST OUTLAW 43/118hp (6/9) | `tmove 1 0` — (2,1-2,2) 3S | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 95 | 7 | `combat` | 154/210hp 34atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 5/10) | [1]*DUST OUTLAW 43/118hp (0/9) | `tmove 1 4` — (2,6-3,6) 4D +TURN | +1 EXTRA TURN |
| 96 | 7 | `combat` | 154/210hp 34atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 5/10) | [1]*DUST OUTLAW 43/118hp (0/9) | `tmove 1 0` — (0,2-1,2) 3G FIRE:SNAP_SHOT | Dealt 43 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 97 | 7 | `bounty_draft` | 154/210hp 34atk · [0]SNAP SHOT(T1 8/6), [1]TAKE COVER(T2 5/10) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 8 (HP 154->196) |
| 98 | 8 | `combat` | 196/210hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 5` — (3,5-3,6) 4X ~55dmg +TURN | Dealt 55 dmg; +1 EXTRA TURN |
| 99 | 8 | `combat` | 196/210hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 85/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 2` — (3,1-3,2) 3C +3cactus | (3,1-3,2) 3C +3cactus |
| 100 | 8 | `combat` | 196/210hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*DYNAMITE KID 85/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 7` — (3,3-4,3) 3G+3T +3gold | Took 17 dmg |
| 101 | 8 | `combat` | 179/210hp 38atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10) | [0]*DYNAMITE KID 85/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 2` — (3,2-3,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 63 dmg; Took 17 dmg |
| 102 | 8 | `combat` | 162/210hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*DYNAMITE KID 22/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 0` — (0,6-0,7) 3X ~38dmg | Dealt 22 dmg; KO'd DYNAMITE KID |
| 103 | 8 | `combat` | 162/210hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [1]*DUST OUTLAW 124/124hp (6/9) | `move 2` — (2,1-2,2) 4T +TURN | +1 EXTRA TURN |
| 104 | 8 | `combat` | 162/210hp 38atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 6/10) | [1]*DUST OUTLAW 124/124hp (6/9) | `move 4` — (5,2-6,2) 3G+3T FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 63 dmg; Took 16 dmg |
| 105 | 8 | `combat` | 146/210hp 38atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 9/10) | [1]*DUST OUTLAW 61/124hp (6/9) | `tmove 1 6` — (5,3-6,3) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 46 HP; Blocked 16 dmg |
| 106 | 8 | `combat` | 192/210hp +19shd 38atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 2/10) | [1]*DUST OUTLAW 61/124hp (6/9) | `tmove 1 3` — (3,1-3,2) 3X ~38dmg | Dealt 38 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 1 dmg (19 blocked) |
| 107 | 8 | `combat` | 191/210hp 38atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 2/10) | [1]*DUST OUTLAW 23/124hp (0/9) | `tmove 1 5` — (5,4-5,5) 3T | Took 16 dmg |
| 108 | 8 | `combat` | 175/210hp 38atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 2/10) | [1]*DUST OUTLAW 23/124hp (3/9) | `tmove 1 0` — (1,3-1,4) 3S | (1,3-1,4) 3S |
| 109 | 8 | `combat` | 175/210hp 38atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 2/10) | [1]*DUST OUTLAW 23/124hp (6/9) | `tmove 1 5` — (3,4-4,4) 3C +3cactus | Took 35 dmg |
| 110 | 8 | `combat` | 140/210hp 38atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 5/10) | [1]*DUST OUTLAW 23/124hp (6/9) | `tmove 1 1` — (1,4-1,5) 3C +3cactus | (1,4-1,5) 3C +3cactus |
| 111 | 8 | `combat` | 140/210hp 38atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 8/10) | [1]*DUST OUTLAW 23/124hp (6/9) | `tmove 1 4` — (2,5-2,6) 3S | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 112 | 8 | `combat` | 120/210hp 38atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 8/10) | [1]*DUST OUTLAW 23/124hp (0/9) | `tmove 1 4` — (4,5-4,6) 3G+3T +3gold | (4,5-4,6) 3G+3T +3gold |
| 113 | 8 | `combat` | 120/210hp 38atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 8/10) | [1]*DUST OUTLAW 23/124hp (0/9) | `move 3` — (2,0-2,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 23 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 114 | 8 | `bounty_draft` | 120/210hp 38atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 8/10) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 9 (HP 120->204) |
| 115 | 9 | `combat` | 204/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 8` — (3,4-3,5) 4D +TURN | +1 EXTRA TURN |
| 116 | 9 | `combat` | 204/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 3` — (3,4-3,5) 4C +TURN +4cactus | +1 EXTRA TURN |
| 117 | 9 | `combat` | 204/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 8` — (5,7-6,7) 3X ~38dmg+3S | Dealt 38 dmg; Took 17 dmg |
| 118 | 9 | `combat` | 187/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [0]*DYNAMITE KID 108/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 0` — (0,5-1,5) 3X ~38dmg | Dealt 38 dmg; Took 17 dmg |
| 119 | 9 | `combat` | 170/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [0]*DYNAMITE KID 70/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 4` — (2,7-3,7) 3D | (2,7-3,7) 3D |
| 120 | 9 | `combat` | 170/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [0]*DYNAMITE KID 70/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 1` — (1,5-1,6) 3X ~38dmg | Dealt 38 dmg |
| 121 | 9 | `combat` | 170/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [0]*DYNAMITE KID 32/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 0` — (0,3-1,3) 3D+3G +3gold | Took 20 dmg |
| 122 | 9 | `combat` | 150/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 4/10) | [0]*DYNAMITE KID 32/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 0` — (0,5-0,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 32 dmg; KO'd DYNAMITE KID; Took 33 dmg |
| 123 | 9 | `combat` | 117/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10) | [1]*RATTLER BANDIT 140/140hp (6/8) | `tmove 1 6` — (4,2-5,2) 3S+3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 53 HP; Blocked 15 dmg |
| 124 | 9 | `combat` | 170/240hp +20shd 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [1]*RATTLER BANDIT 140/140hp (6/8) | `tmove 1 3` — (3,5-4,5) 3C +3cactus | Enemy cast RATTLER BANDIT: VENOM SHOT; Blocked 18 dmg |
| 125 | 9 | `combat` | 170/240hp +2shd 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [1]*RATTLER BANDIT 140/140hp (0/8) | `tmove 1 4` — (4,6-4,7) 3X ~38dmg | Dealt 38 dmg |
| 126 | 9 | `combat` | 170/240hp +2shd 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [1]*RATTLER BANDIT 102/140hp (3/8) | `tmove 1 1` — (1,2-1,3) 3S | Took 28 dmg (2 blocked) |
| 127 | 9 | `combat` | 142/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [1]*RATTLER BANDIT 102/140hp (3/8) | `tmove 1 2` — (2,3-3,3) 3S | Took 15 dmg |
| 128 | 9 | `combat` | 127/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [1]*RATTLER BANDIT 102/140hp (3/8) | `move 2` — (2,2-2,3) 3G+3T +3gold | Took 15 dmg |
| 129 | 9 | `combat` | 112/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10) | [1]*RATTLER BANDIT 102/140hp (7/8) | `move 7` — (3,2-4,2) 5C +TURN +5cactus | +1 EXTRA TURN |
| 130 | 9 | `combat` | 112/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 8/10) | [1]*RATTLER BANDIT 102/140hp (7/8) | `tmove 1 1` — (1,6-2,6) 3D | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 131 | 9 | `combat` | 94/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 8/10) | [1]*RATTLER BANDIT 102/140hp (0/8) | `tmove 1 0` — (1,2-2,2) 3S | (1,2-2,2) 3S |
| 132 | 9 | `combat` | 94/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 8/10) | [1]*RATTLER BANDIT 102/140hp (3/8) | `tmove 1 0` — (0,1-0,2) 3D | (0,1-0,2) 3D |
| 133 | 9 | `combat` | 94/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 8/10) | [1]*RATTLER BANDIT 102/140hp (3/8) | `move 0` — (0,0-0,1) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 53 HP |
| 134 | 9 | `combat` | 147/240hp +35shd 38atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 1/10) | [1]*RATTLER BANDIT 102/140hp (3/8) | `tmove 1 0` — (1,1-2,1) 3T | (1,1-2,1) 3T |
| 135 | 9 | `combat` | 147/240hp +35shd 38atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 1/10) | [1]*RATTLER BANDIT 102/140hp (3/8) | `move 2` — (2,1-3,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 102 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 136 | 9 | `bounty_draft` | 147/240hp +35shd 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 10 (HP 147->242) |
| 137 | 10 | `combat` | 242/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 1 7` — [target 1] (5,3-6,3) 4X ~55dmg +TURN | Targeted [1] RATTLER BANDIT; Dealt 108 dmg; +1 EXTRA TURN |
| 138 | 10 | `combat` | 242/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 38/146hp (0/8) | `tmove 1 8` — (4,5-5,5) 3X ~38dmg | Cast SNAP SHOT; Dealt 101 dmg; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 139 | 10 | `combat` | 242/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*CANYON BRUTE 156/219hp (0/10) | `move 0` — (1,3-2,3) 3G+3S +3gold | Dealt 46 dmg; Took 20 dmg |
| 140 | 10 | `combat` | 222/270hp 38atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 6/10) | [0]*CANYON BRUTE 110/219hp (0/10) | `tmove 0 0` — (2,4-2,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 63 dmg; Took 20 dmg |
| 141 | 10 | `combat` | 202/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [0]*CANYON BRUTE 47/219hp (0/10) | `tmove 0 2` — (1,5-2,5) 3G+3S +3gold | (1,5-2,5) 3G+3S +3gold |
| 142 | 10 | `combat` | 202/270hp 38atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 6/10) | [0]*CANYON BRUTE 47/219hp (0/10) | `tmove 0 0` — (1,5-1,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 47 dmg; KO'd CANYON BRUTE; Cleared Lv 10 -> power_draft |
| 143 | 10 | `power_draft` | 202/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | (wave cleared) | `pick 0` — Drafted QUICK DRAW (T2 star) | Drafted QUICK DRAW (T2 star); Started Lv 11 (HP 202->256) |
| 144 | 11 | `combat` | 256/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 13` — (5,1-5,2) 4X ~55dmg +TURN | Dealt 55 dmg; +1 EXTRA TURN |
| 145 | 11 | `combat` | 256/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 133/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 1` — (0,4-1,4) 3X ~38dmg+3D | Dealt 38 dmg; Took 19 dmg |
| 146 | 11 | `combat` | 237/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 95/188hp (3/9,0/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 8` — (3,5-3,6) 4T +TURN | +1 EXTRA TURN |
| 147 | 11 | `combat` | 237/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 95/188hp (3/9,0/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 1` — (2,6-3,6) 3X ~38dmg | Dealt 38 dmg |
| 148 | 11 | `combat` | 237/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 57/188hp (3/9,0/9) · [1]DUST OUTLAW 140/140hp (6/9) | `tmove 0 5` — (1,4-2,4) 3S +3star | (1,4-2,4) 3S +3star |
| 149 | 11 | `combat` | 237/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 57/188hp (3/9,3/9) · [1]DUST OUTLAW 140/140hp (6/9) | `tmove 0 1` — (2,4-3,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 150 | 11 | `combat` | 237/270hp 38atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 57/188hp (3/9,3/9) · [1]DUST OUTLAW 140/140hp (6/9) | `tmove 0 3` — (2,5-3,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 57 dmg; KO'd BOUNTY HUNTER; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 151 | 11 | `combat` | 217/270hp 38atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 3/10) | [1]*DUST OUTLAW 140/140hp (0/9) | `tmove 1 3` — (3,2-3,3) 3S +3star | Took 17 dmg |
| 152 | 11 | `combat` | 200/270hp 38atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 6/10) | [1]*DUST OUTLAW 140/140hp (0/9) | `tmove 1 0` — (0,3-1,3) 3X ~38dmg | Dealt 38 dmg |
| 153 | 11 | `combat` | 200/270hp 38atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 6/10) | [1]*DUST OUTLAW 102/140hp (0/9) | `tmove 1 1` — (0,2-0,3) 3S +3star | (0,2-0,3) 3S +3star |
| 154 | 11 | `combat` | 200/270hp 38atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 9/10), [2]QUICK DRAW(T2 9/10) | [1]*DUST OUTLAW 102/140hp (0/9) | `tmove 1 1` — (2,2-2,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 155 | 11 | `combat` | 200/270hp 38atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 9/10), [2]QUICK DRAW(T2 9/10) | [1]*DUST OUTLAW 102/140hp (0/9) | `tmove 1 6` — (3,4-3,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 63 dmg; Took 17 dmg |
| 156 | 11 | `combat` | 183/270hp 38atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 9/10), [2]QUICK DRAW(T2 9/10) | [1]*DUST OUTLAW 39/140hp (0/9) | `move 2` — (2,0-3,0) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 39 dmg; KO'd DUST OUTLAW; Cleared Lv 11 -> bounty_draft |
| 157 | 11 | `bounty_draft` | 183/270hp 38atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 9/10), [2]QUICK DRAW(T2 2/10) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 12 (HP 183->237) |
| 158 | 12 | `combat` | 237/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `tmove 0 6` — (3,4-4,4) 3S +3star | Took 24 dmg |
| 159 | 12 | `combat` | 213/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (3/8) | `tmove 1 4` — [target 1] (2,4-3,4) 3X ~42dmg | Targeted [1] DYNAMITE KID; Dealt 42 dmg; +1 EXTRA TURN |
| 160 | 12 | `combat` | 213/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 7/10) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 123/165hp (3/8) | `tmove 1 5` — (4,6-5,6) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 61 dmg; +1 EXTRA TURN |
| 161 | 12 | `combat` | 213/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 0/10) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 62/165hp (3/8) | `tmove 1 2` — (4,2-5,2) 3D | (4,2-5,2) 3D |
| 162 | 12 | `combat` | 213/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 0/10) | [0]CANYON BRUTE 237/237hp (3/10) · [1]*DYNAMITE KID 62/165hp (3/8) | `tmove 1 4` — (4,3-4,4) 4C +TURN +4cactus | +1 EXTRA TURN |
| 163 | 12 | `combat` | 213/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10), [2]QUICK DRAW(T2 0/10) | [0]CANYON BRUTE 237/237hp (3/10) · [1]*DYNAMITE KID 62/165hp (3/8) | `tmove 1 4` — (5,4-6,4) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 57 HP; Blocked 20 dmg |
| 164 | 12 | `combat` | 270/270hp +15shd 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]CANYON BRUTE 237/237hp (3/10) · [1]*DYNAMITE KID 62/165hp (3/8) | `tmove 1 0` — (0,0-1,0) 3T | Dealt 50 dmg |
| 165 | 12 | `combat` | 270/270hp +15shd 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]CANYON BRUTE 237/237hp (6/10) · [1]*DYNAMITE KID 12/165hp (3/8) | `tmove 1 5` — (2,3-3,3) 3S +3star | Took 5 dmg (15 blocked) |
| 166 | 12 | `combat` | 265/270hp 42atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 3/10) | [0]CANYON BRUTE 237/237hp (6/10) · [1]*DYNAMITE KID 12/165hp (3/8) | `tmove 1 4` — (0,2-1,2) 4C +TURN +4cactus | +1 EXTRA TURN |
| 167 | 12 | `combat` | 265/270hp 42atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 3/10) | [0]CANYON BRUTE 237/237hp (6/10) · [1]*DYNAMITE KID 12/165hp (3/8) | `tmove 1 6` — (2,3-3,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 12 dmg; KO'd DYNAMITE KID |
| 168 | 12 | `combat` | 265/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 237/237hp (9/10) | `move 1` — (0,3-1,3) 3X ~42dmg | Dealt 42 dmg |
| 169 | 12 | `combat` | 265/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 195/237hp (9/10) | `move 9` — (5,0-5,1) 3D | (5,0-5,1) 3D |
| 170 | 12 | `combat` | 265/270hp 42atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 195/237hp (9/10) | `tmove 0 1` — (1,0-1,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 69 dmg; Took 21 dmg |
| 171 | 12 | `combat` | 244/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 126/237hp (9/10) | `move 15` — (4,2-5,2) 4T +TURN | +1 EXTRA TURN |
| 172 | 12 | `combat` | 244/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 126/237hp (9/10) | `move 7` — (3,5-4,5) 4D +TURN | +1 EXTRA TURN |
| 173 | 12 | `combat` | 244/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 126/237hp (9/10) | `tmove 0 7` — (3,4-3,5) 3X ~42dmg | Dealt 42 dmg; Enemy cast CANYON BRUTE: HEAVY BLAST; Took 28 dmg |
| 174 | 12 | `combat` | 216/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 2/10), [2]QUICK DRAW(T2 1/10) | [0]*CANYON BRUTE 84/237hp (0/10) | `tmove 0 0` — (0,1-0,2) 3X ~42dmg | Dealt 42 dmg |
| 175 | 12 | `combat` | 216/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 2/10), [2]QUICK DRAW(T2 1/10) | [0]*CANYON BRUTE 42/237hp (0/10) | `move 7` — (5,4-5,5) 3S +3star | (5,4-5,5) 3S +3star |
| 176 | 12 | `combat` | 216/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 2/10), [2]QUICK DRAW(T2 4/10) | [0]*CANYON BRUTE 42/237hp (0/10) | `tmove 0 0` — (1,4-2,4) 3S +3star | (1,4-2,4) 3S +3star |
| 177 | 12 | `combat` | 216/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 2/10), [2]QUICK DRAW(T2 7/10) | [0]*CANYON BRUTE 42/237hp (0/10) | `move 5` — (3,1-3,2) 3G +3gold | (3,1-3,2) 3G +3gold |
| 178 | 12 | `combat` | 216/270hp 42atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 2/10), [2]QUICK DRAW(T2 7/10) | [0]*CANYON BRUTE 42/237hp (3/10) | `tmove 0 1` — (3,4-3,5) 3X ~42dmg | Dealt 42 dmg; KO'd CANYON BRUTE; Cleared Lv 12 -> bounty_draft |
| 179 | 12 | `bounty_draft` | 216/270hp 42atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 2/10), [2]QUICK DRAW(T2 7/10) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 13 (HP 216->300) |
| 180 | 13 | `combat` | 300/300hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 8` — (5,6-6,6) 4G +TURN +4gold | +1 EXTRA TURN |
| 181 | 13 | `combat` | 300/300hp 42atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 3` — (3,3-3,4) 4S +TURN +4star | Cast SNAP SHOT; Dealt 69 dmg; +1 EXTRA TURN |
| 182 | 13 | `combat` | 300/300hp 42atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 4/10) | [0]*BOUNTY HUNTER 134/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 12` — (4,5-4,6) 5X ~80dmg +TURN | Dealt 80 dmg; +1 EXTRA TURN |
| 183 | 13 | `combat` | 300/300hp 42atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 4/10) | [0]*BOUNTY HUNTER 54/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 8` — (5,3-6,3) 3S +3star | Enemy cast BOUNTY HUNTER: TONIC SWIG; Took 19 dmg; Enemy healed 28 HP |
| 184 | 13 | `combat` | 281/300hp 42atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 7/10) | [0]*BOUNTY HUNTER 82/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 1` — (0,5-1,5) 4C +TURN FIRE:TAKE_COVER | Cast TAKE COVER; Dealt 50 dmg; Healed 19 HP; +1 EXTRA TURN |
| 185 | 13 | `combat` | 300/300hp +35shd 42atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 7/10) | [0]*BOUNTY HUNTER 32/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 4` — (2,2-3,2) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 32 dmg; KO'd BOUNTY HUNTER; +1 EXTRA TURN |
| 186 | 13 | `combat` | 300/300hp +35shd 42atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [1]*RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 1 0` — (0,6-0,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 69 dmg |
| 187 | 13 | `combat` | 300/300hp +35shd 42atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [1]*RATTLER BANDIT 95/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 0` — (0,7-1,7) 3S +3star | (0,7-1,7) 3S +3star |
| 188 | 13 | `combat` | 300/300hp +35shd 42atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 3/10) | [1]*RATTLER BANDIT 95/164hp (6/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 0` — (0,2-0,3) 3X ~42dmg | Dealt 42 dmg; Blocked 18 dmg |
| 189 | 13 | `combat` | 300/300hp +17shd 42atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 3/10) | [1]*RATTLER BANDIT 53/164hp (6/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 5` — (5,4-6,4) 3S +3star | Took 1 dmg (17 blocked) |
| 190 | 13 | `combat` | 299/300hp 42atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 6/10) | [1]*RATTLER BANDIT 53/164hp (6/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 0` — (1,3-2,3) 3T | Took 18 dmg |
| 191 | 13 | `combat` | 281/300hp 42atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 6/10) | [1]*RATTLER BANDIT 53/164hp (6/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 6` — (2,4-3,4) 3D | Cast SNAP SHOT; Dealt 53 dmg; KO'd RATTLER BANDIT; Took 22 dmg |
| 192 | 13 | `combat` | 259/300hp 42atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 6/10) | [2]*DUST OUTLAW 151/151hp (6/9) | `tmove 2 9` — (6,3-6,4) 3G+3T +3gold | (6,3-6,4) 3G+3T +3gold |
| 193 | 13 | `combat` | 259/300hp 42atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 6/10) | [2]*DUST OUTLAW 151/151hp (6/9) | `tmove 2 2` — (2,1-2,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 69 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 194 | 13 | `combat` | 239/300hp 42atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 6/10) | [2]*DUST OUTLAW 82/151hp (0/9) | `move 3` — (3,4-3,5) 3S +3star | Took 18 dmg |
| 195 | 13 | `combat` | 221/300hp 42atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 9/10) | [2]*DUST OUTLAW 82/151hp (0/9) | `move 2` — (0,5-1,5) 4S +TURN FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 61 dmg; +1 EXTRA TURN |
| 196 | 13 | `combat` | 221/300hp 42atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 3/10) | [2]*DUST OUTLAW 21/151hp (0/9) | `tmove 2 5` — (2,5-2,6) 4C +TURN FIRE:TAKE_COVER | Cast TAKE COVER; Healed 66 HP; +1 EXTRA TURN |
| 197 | 13 | `combat` | 287/300hp +35shd 42atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 6/10) | [2]*DUST OUTLAW 21/151hp (0/9) | `tmove 2 2` — (2,4-3,4) 4D +TURN | +1 EXTRA TURN |
| 198 | 13 | `combat` | 287/300hp +35shd 42atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 6/10) | [2]*DUST OUTLAW 21/151hp (0/9) | `move 7` — (2,6-2,7) 4G +TURN +4gold | +1 EXTRA TURN |
| 199 | 13 | `combat` | 287/300hp +35shd 42atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 6/10) | [2]*DUST OUTLAW 21/151hp (0/9) | `move 6` — (2,4-3,4) 4C +TURN +4cactus | +1 EXTRA TURN |
| 200 | 13 | `combat` | 287/300hp +35shd 42atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 6/10) | [2]*DUST OUTLAW 21/151hp (0/9) | `tmove 2 5` — (3,6-3,7) 3X ~42dmg | Dealt 21 dmg; KO'd DUST OUTLAW; Cleared Lv 13 -> bounty_draft |
| 201 | 13 | `bounty_draft` | 287/300hp +35shd 42atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 6/10) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 14 (HP 287->300) |
| 202 | 14 | `combat` | 300/300hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 1` — (0,6-1,6) 4T +TURN | +1 EXTRA TURN |
| 203 | 14 | `combat` | 300/300hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 2 0` — [target 2] (1,2-1,3) 3X ~44dmg | Targeted [2] DYNAMITE KID; Dealt 44 dmg |
| 204 | 14 | `combat` | 300/300hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]CANYON BRUTE 255/255hp (7/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]*DYNAMITE KID 133/177hp (3/8) | `tmove 2 0` — (0,4-1,4) 3T | (0,4-1,4) 3T |
| 205 | 14 | `combat` | 300/300hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]CANYON BRUTE 255/255hp (7/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]*DYNAMITE KID 133/177hp (6/8) | `tmove 2 3` — (2,0-2,1) 3S +3star | (2,0-2,1) 3S +3star |
| 206 | 14 | `combat` | 300/300hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 3/10) | [0]CANYON BRUTE 255/255hp (7/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) · [2]*DYNAMITE KID 133/177hp (6/8) | `tmove 2 2` — (1,5-2,5) 3S+3C +3cactus +3star | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 28 dmg |
| 207 | 14 | `combat` | 272/300hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10), [2]QUICK DRAW(T2 4/10) | [0]CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (6/9,3/9) · [2]*DYNAMITE KID 133/177hp (6/8) | `tmove 2 4` — (2,5-3,5) 3X ~44dmg | Dealt 44 dmg; Took 22 dmg |
| 208 | 14 | `combat` | 250/300hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 4/10) | [0]CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (6/9,3/9) · [2]*DYNAMITE KID 89/177hp (6/8) | `tmove 2 2` — (1,0-2,0) 3X ~44dmg | Dealt 44 dmg |
| 209 | 14 | `combat` | 250/300hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 4/10) | [0]CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (6/9,6/9) · [2]*DYNAMITE KID 45/177hp (6/8) | `tmove 2 11` — (4,2-4,3) 5C +TURN +5cactus | +1 EXTRA TURN |
| 210 | 14 | `combat` | 250/300hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10), [2]QUICK DRAW(T2 4/10) | [0]CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (6/9,6/9) · [2]*DYNAMITE KID 45/177hp (6/8) | `tmove 2 0` — (0,5-0,6) 3X ~44dmg | Dealt 44 dmg; Enemy cast DYNAMITE KID: TNT TOSS, CANYON BRUTE: HEAVY BLAST, BOUNTY HUNTER: TONIC SWIG, BOUNTY HUNTER: SNIPE, BOUNTY HUNTER: SNIPE, DYNAMITE KID: TNT TOSS; Took 182 dmg |
| 211 | 14 | `combat` | 68/300hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10), [2]QUICK DRAW(T2 2/10) | [0]CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,4/9) · [2]*DYNAMITE KID 1/177hp (7/8) | `tmove 2 1` — (3,4-4,4) 3G+3C +3gold FIRE:TAKE_COVER | Cast SNAP SHOT, TAKE COVER; Dealt 1 dmg; Healed 76 HP; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 212 | 14 | `combat` | 144/300hp +40shd 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 2/10) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,4/9) | `tmove 0 2` — (1,4-1,5) 3S +3star | (1,4-1,5) 3S +3star |
| 213 | 14 | `combat` | 144/300hp +40shd 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 5/10) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,7/9) | `tmove 0 4` — (4,3-5,3) 3S +3star | Blocked 22 dmg |
| 214 | 14 | `combat` | 144/300hp +18shd 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 8/10) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,7/9) | `tmove 0 6` — (5,1-5,2) 3X ~44dmg | Dealt 44 dmg; Enemy cast BOUNTY HUNTER: TONIC SWIG; Took 4 dmg (18 blocked) |
| 215 | 14 | `combat` | 140/300hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 8/10) | [0]*CANYON BRUTE 211/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,6/9) | `tmove 0 2` — (0,5-1,5) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 73 dmg; +1 EXTRA TURN |
| 216 | 14 | `combat` | 140/300hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 1/10) | [0]*CANYON BRUTE 138/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,6/9) | `tmove 0 4` — (2,5-3,5) 3X ~44dmg | Dealt 44 dmg |
| 217 | 14 | `combat` | 140/300hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 1/10) | [0]*CANYON BRUTE 94/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (0/9,6/9) | `tmove 0 1` — (4,4-4,5) 3S +3star | Took 22 dmg |
| 218 | 14 | `combat` | 118/300hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 4/10) | [0]*CANYON BRUTE 94/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (0/9,6/9) | `tmove 0 7` — (4,2-5,2) 4D +TURN | +1 EXTRA TURN |
| 219 | 14 | `combat` | 118/300hp 44atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 4/10) | [0]*CANYON BRUTE 94/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (0/9,6/9) | `tmove 0 2` — (3,0-4,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 94 dmg; KO'd CANYON BRUTE |
| 220 | 14 | `combat` | 118/300hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 4/10) | [1]*BOUNTY HUNTER 210/210hp (3/9,6/9) | `tmove 1 1` — (2,2-3,2) 3S +3star | Dealt 53 dmg; Enemy cast BOUNTY HUNTER: TONIC SWIG; Enemy healed 28 HP |
| 221 | 14 | `combat` | 118/300hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 7/10) | [1]*BOUNTY HUNTER 185/210hp (3/9,0/9) | `tmove 1 0` — (1,2-2,2) 3C +3cactus | (1,2-2,2) 3C +3cactus |
| 222 | 14 | `combat` | 118/300hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 7/10) | [1]*BOUNTY HUNTER 185/210hp (6/9,0/9) | `move 0` — (1,4-1,5) 3T | Enemy cast BOUNTY HUNTER: SNIPE; Took 26 dmg |
| 223 | 14 | `combat` | 92/300hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 7/10) | [1]*BOUNTY HUNTER 185/210hp (0/9,0/9) | `tmove 1 2` — (2,3-2,4) 3D | (2,3-2,4) 3D |
| 224 | 14 | `combat` | 92/300hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 7/10) | [1]*BOUNTY HUNTER 185/210hp (0/9,3/9) | `tmove 1 3` — (2,5-3,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 225 | 14 | `combat` | 92/300hp 44atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 7/10) | [1]*BOUNTY HUNTER 185/210hp (0/9,3/9) | `tmove 1 2` — (1,4-1,5) 4C +TURN FIRE:TAKE_COVER | Cast TAKE COVER; Healed 76 HP; +1 EXTRA TURN |
| 226 | 14 | `combat` | 168/300hp +40shd 44atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 7/10) | [1]*BOUNTY HUNTER 185/210hp (0/9,3/9) | `tmove 1 4` — (3,4-3,5) 3X ~44dmg | Dealt 44 dmg |
| 227 | 14 | `combat` | 168/300hp +40shd 44atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 7/10) | [1]*BOUNTY HUNTER 141/210hp (0/9,6/9) | `tmove 1 4` — (6,4-6,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 83 dmg; Blocked 22 dmg |
| 228 | 14 | `combat` | 168/300hp +18shd 44atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 7/10) | [1]*BOUNTY HUNTER 58/210hp (0/9,6/9) | `tmove 1 0` — (0,2-0,3) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 58 dmg; KO'd BOUNTY HUNTER; Cleared Lv 14 -> bounty_draft |
| 229 | 14 | `bounty_draft` | 168/300hp +18shd 44atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 0/10) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 15 (HP 168->243) |
| 230 | 15 | `combat` | 243/300hp 46atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 2` — [target 1] (3,2-4,2) 4S +TURN +4star | Targeted [1] DYNAMITE KID; Dealt 55 dmg; +1 EXTRA TURN |
| 231 | 15 | `combat` | 243/300hp 46atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 4/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]*DYNAMITE KID 128/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 8` — (5,5-6,5) 3X ~46dmg+3D | Dealt 46 dmg; Took 23 dmg |
| 232 | 15 | `combat` | 220/300hp 46atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 4/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]*DYNAMITE KID 82/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 3` — (5,6-6,6) 3C +3cactus | (5,6-6,6) 3C +3cactus |
| 233 | 15 | `combat` | 220/300hp 46atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 7/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,3/10) · [1]*DYNAMITE KID 82/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 5` — (4,3-5,3) 3C +3cactus | (4,3-5,3) 3C +3cactus |
| 234 | 15 | `combat` | 220/300hp 46atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 7/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,3/10) · [1]*DYNAMITE KID 82/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 5` — (5,3-6,3) 3X ~46dmg | Dealt 46 dmg; Enemy cast DYNAMITE KID: TNT TOSS; Took 48 dmg |
| 235 | 15 | `combat` | 172/300hp 46atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10), [2]QUICK DRAW(T2 7/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (8/9,7/10) · [1]*DYNAMITE KID 36/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (7/8) | `tmove 1 5` — (4,5-5,5) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 36 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 236 | 15 | `combat` | 172/300hp 46atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10), [2]QUICK DRAW(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (8/9,7/10) · [2]RATTLER BANDIT 176/176hp (7/8) | `tmove 0 0` — (0,6-0,7) 3T | Enemy cast EL DIABLO - BANDIT BOSS: DIABLO CURSE, RATTLER BANDIT: VENOM SHOT; Took 40 dmg |
| 237 | 15 | `combat` | 132/300hp 46atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10), [2]QUICK DRAW(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (8/9,0/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 5` — (3,6-4,6) 3T | Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY; Took 132 dmg; Defeated on Lv 15 |

<details>
<summary>Board States & Raw JSON Replies by Turn (237 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":7} -> move 7 | tok=811p(384c)+5o 554ms
  r0:DGSGDDXT r1:CTSTXGCT r2:TCGTSDGG r3:DDXDTTGS r4:XTGDCTCS r5:SGXTSGGX r6:XGTSSGTS
#002 Lv01 T02 [combat] reply={"m":7} -> move 7 | tok=864p(384c)+5o 367ms
  r0:DGSGTXCC r1:CTSTDCTD r2:TCGTSXCD r3:DDXDDTGG r4:XTGDCDGT r5:SGXTSGCT r6:XGTSSGTX
#003 Lv01 T03 [combat] reply={"m":4} -> move 4 | tok=837p(384c)+5o 405ms
  r0:DCDDTXCC r1:CXSGDCTD r2:TGSTSXCD r3:DDGTDTGG r4:XGXDCDGT r5:SCXDSGCT r6:XDTSSGTX
#004 Lv01 T04 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=829p(384c)+9o 394ms
  r0:GCXGTDCG r1:DTTGXXTD r2:CGCTTCCD r3:TXSTSXGC r4:DCTDCTGD r5:SCXDSGCD r6:XDTSSGXG
#005 Lv01 T04 [bounty_draft] reply={"p":2} -> pick 2 | tok=653p(384c)+5o 470ms
#006 Lv02 T01 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=793p(384c)+9o 403ms
  r0:STGCDDXT r1:TSGCTDGC r2:CDSDTTDG r3:DXXSCCTD r4:CCGSTCTG r5:XTSGDXSS r6:CSXDXSXS
#007 Lv02 T02 [combat] reply={"m":5} -> move 5 | tok=837p(384c)+5o 500ms
  r0:STGSCCSS r1:TSGCDXST r2:CDSDTDXC r3:DXXSTDGG r4:CCGSCTDD r5:XTSGTCTG r6:CSXDDCTS
#008 Lv02 T03 [combat] reply={"m":0} -> move 0 | tok=809p(384c)+5o 490ms
  r0:STGGSGSS r1:TSGSGGST r2:CDSCCTXC r3:DXXDTSGG r4:CCGSDCDD r5:XTSSCXTG r6:CSXGDDTS
#009 Lv02 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=761p(384c)+9o 393ms
  r0:STCXGGSS r1:TSGSSGST r2:CDSCCTXC r3:DXXDTSGG r4:CCGSDCDD r5:XTSSCXTG r6:CSXGDDTS
#010 Lv02 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=727p(384c)+9o 454ms
  r0:SXSDCGSS r1:TTCXGGST r2:CDGCCTXC r3:DXXDTSGG r4:CCGSDCDD r5:XTSSCXTG r6:CSXGDDTS
#011 Lv02 T06 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=795p(384c)+9o 449ms
  r0:SCXSCGSS r1:TXTXCGST r2:CTSDGTXC r3:DDGDTSGG r4:CCGSDCDD r5:XTSSCXTG r6:CSXGDDTS
#012 Lv02 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=798p(384c)+9o 420ms
  r0:SSGDCCSS r1:TCTSCXST r2:CTSDTSXC r3:DDGDTSGG r4:CCGSDCDD r5:XTSSCXTG r6:CSXGDDTS
#013 Lv02 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=784p(384c)+9o 467ms
  r0:SSGDCSGS r1:TCTSCGDT r2:CTSDTSXC r3:DDGDTCGG r4:CCGSDCDD r5:XTSSCXTG r6:CSXGDDTS
#014 Lv02 T09 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=756p(384c)+9o 494ms
  r0:SSGGCSGS r1:TCTCCGDT r2:CTSSTSXC r3:DDGTTCGG r4:CCGSDCDD r5:XTSXCXTG r6:CSXGDDTS
#015 Lv02 T10 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=824p(384c)+9o 410ms
  r0:SSGDGSGS r1:TCGCTSDT r2:CTTCCTXC r3:DDGTTCGG r4:CCGSDCDD r5:XTSXCXTG r6:CSXGDDTS
#016 Lv02 T10 [bounty_draft] reply={"p":2} -> pick 2 | tok=653p(384c)+5o 498ms
#017 Lv03 T01 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=830p(512c)+9o 498ms
  r0:DDTCDSGD r1:TSXCDSXC r2:CGCDXGTS r3:TTXSGCTG r4:STDGTGDG r5:TCDTXXST r6:XCCTDGTG
#018 Lv03 T02 [combat] reply={"m":5} -> move 5 | tok=869p(384c)+5o 399ms
  r0:CCSDCSGD r1:DDCTXSXC r2:TSSDSGTS r3:CGGSGCTG r4:STDGTGDG r5:TCDTXXST r6:XCCTDGTG
#019 Lv03 T03 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=814p(384c)+9o 496ms
  r0:CDTTDSGD r1:DCSDCSXC r2:TDCTXGTS r3:CSSDSCTG r4:STDSTGDG r5:TCDTXXST r6:XCCTDGTG
#020 Lv03 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=829p(384c)+9o 397ms
  r0:DTSTGSGD r1:SCXCXSXG r2:CGGXDGTX r3:CSSGXCTD r4:STDSDGDC r5:TCDTXXSS r6:XCCDDGTT
#021 Lv03 T05 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=872p(512c)+9o 479ms
  r0:CTSSGSGD r1:GSSTGSXG r2:TGGCDGTX r3:DSSGXCTD r4:STDSDGDC r5:TCDTXXSS r6:XCCDDGTT
#022 Lv03 T06 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=750p(384c)+9o 500ms
  r0:CCXDDSGD r1:GTSDGSXG r2:TGDTGGTX r3:DSGCDCTD r4:STSGXGDC r5:TCDSDXSS r6:XCCTXGTT
#023 Lv03 T07 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=805p(384c)+9o 406ms
  r0:STSTDXGD r1:CCTXTSXG r2:GTXDCSTX r3:TGSTTGTD r4:DTGCDCDC r5:TCDSGDSS r6:XCCTDGTT
#024 Lv03 T08 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=828p(384c)+9o 394ms
  r0:STXDGXCD r1:CCSSDSXG r2:GTXDCXTX r3:TGSTTGTD r4:DTGCDCDC r5:TCDSGDSS r6:XCCTDGTT
#025 Lv03 T09 [combat] reply={"m":4} -> move 4 | tok=861p(384c)+5o 365ms
  r0:STCDGDCD r1:CCXGTXSG r2:GTXGTCTX r3:TGSTGGTD r4:DTGCDCDC r5:TCDSCGSS r6:XCCTTGTT
#026 Lv03 T10 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=822p(384c)+9o 399ms
  r0:STCTGTCD r1:CCDSDDSG r2:GTXSXCTX r3:TGSDGGTD r4:DTGCDCDC r5:TCDSCGSS r6:XCCTTGTT
#027 Lv03 T11 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=841p(384c)+9o 446ms
  r0:SCCTDCCD r1:CTSTGTSG r2:GTXSXCTX r3:TGSDGGTD r4:DTGCDCDC r5:TCDSCGSS r6:XCCTTGTT
#028 Lv03 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=862p(384c)+9o 461ms
  r0:SXCTDCCD r1:CSSTGTSG r2:GGXSXCTX r3:GGSDGGTD r4:DDGCDCDC r5:TXDSCGSS r6:XGCTTGTT
#029 Lv03 T13 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=845p(384c)+9o 404ms
  r0:SGGTDCGD r1:CXCTGSTG r2:GGXSXCSX r3:GGSDGGCD r4:DDGCDCDC r5:TXDSCGSS r6:XGCTTGTT
#030 Lv03 T14 [combat] reply={"m":1} -> move 1 | tok=814p(384c)+5o 396ms
  r0:GCSTDCGD r1:TSDTGSTG r2:SDGSXCSX r3:CTCDGGCD r4:GDXCDCDC r5:GGSSCGSS r6:TGCTTGTT
#031 Lv03 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=854p(384c)+9o 488ms
  r0:GCSTXDST r1:TSDTDXGX r2:SDGSXCTD r3:CTCDGCCD r4:GDXCDSDC r5:GGSSCCSS r6:TGCTTCTT
#032 Lv03 T15 [bounty_draft] reply={"p":1} -> pick 1 | tok=655p(384c)+5o 395ms
#033 Lv04 T01 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=882p(384c)+9o 497ms
  r0:TXCXSGCG r1:SGGDSSCX r2:STGXDXXC r3:CXTSGDSD r4:XXTSSGGT r5:SDDCDCDC r6:CGDDXDXG
#034 Lv04 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=796p(384c)+9o 399ms
  r0:TSDTXCSG r1:SXCXSGCX r2:SGGDSSCC r3:CTGXGXXD r4:XXTSDDST r5:SXTSSCDC r6:CGDCXDXG
#035 Lv04 T03 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=905p(384c)+9o 393ms
  r0:TSDTSSGG r1:SXCXXGSX r2:SGGDSCSC r3:CTGGTGCD r4:XXTDCDST r5:SXTSXCDC r6:CGDCXDXG
#036 Lv04 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=872p(384c)+9o 438ms
  r0:GTCGTSGG r1:SCDTCGSX r2:TGGDDCSC r3:CTGGTGCD r4:XXTDCDST r5:SXTSXCDC r6:CGDCXDXG
#037 Lv04 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=879p(384c)+9o 465ms
  r0:GTSCTCTC r1:STCGCSSX r2:TCDTDCSC r3:CTGDTGCD r4:XXTDCDST r5:SXTSXCDC r6:CGDCXDXG
#038 Lv04 T06 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=879p(384c)+9o 411ms
  r0:GSSCTCTC r1:SSCGCSSX r2:CTDTDCSC r3:CSGDTGCD r4:XXTDCDST r5:SXTSXCDC r6:CGDCXDXG
#039 Lv04 T07 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=817p(384c)+9o 387ms
  r0:DGSTTCTC r1:GSCTCSSX r2:CTTSDCSC r3:CSGCTGCD r4:XXTGCDST r5:SXTSXCDC r6:CGDCXDXG
#040 Lv04 T08 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=866p(384c)+9o 500ms
  r0:DTTSSTSD r1:GGSXCSCX r2:CSCSDCGC r3:CSGCTGTD r4:XXTGCDCT r5:SXTSXCDC r6:CGDCXDXG
#041 Lv04 T09 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=851p(384c)+9o 521ms
  r0:DTTDXCSD r1:GGSXCTCX r2:CSCSDCGC r3:CSGCTGTD r4:XXTGCDCT r5:SXTSXCDC r6:CGDCXDXG
#042 Lv04 T10 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=847p(384c)+9o 461ms
  r0:DTXCCSDD r1:GGTDCDTS r2:CSSXXDGC r3:CSGSDCSX r4:XXTGTXCC r5:SXTSXGGD r6:CGDCXGXG
#043 Lv04 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=762p(384c)+9o 500ms
  r0:DTXCTTGC r1:GGTDTGXC r2:CSSXCSDD r3:CSGSDDTS r4:XXTGCDGC r5:SXTSXTSX r6:CGDCDGXD
#044 Lv04 T12 [combat] reply={"m":8} -> move 8 | tok=895p(384c)+5o 486ms
  r0:STTDTTGC r1:SCSCTGXC r2:TTCDCSDD r3:XGXXDDTS r4:DSGGCDGC r5:GXGSXTSX r6:SGDCDGXD
#045 Lv04 T13 [combat] reply={"m":0} -> move 0 | tok=802p(384c)+5o 513ms
  r0:DXTXDDGC r1:SDCXSTXC r2:TXXGTGDD r3:GTSSTSTS r4:DSGGCDGC r5:GXGSXTSX r6:SGDCDGXD
#046 Lv04 T14 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=714p(384c)+9o 487ms
  r0:DGGCXSGC r1:SXSCDTXC r2:TDSXTSDD r3:GTTCSGTS r4:DSGGCDGC r5:GXTSXTSX r6:SGDCDGXD
#047 Lv04 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=819p(384c)+9o 490ms
  r0:GDTCSSGC r1:STSTXTXC r2:DGDCDSDD r3:SGTCTGTS r4:GXGXSDGC r5:GXTSXTSX r6:SGDCDGXD
#048 Lv04 T16 [combat] reply={"m":10} -> move 10 | tok=1019p(384c)+5o 454ms
  r0:DGSTCSGC r1:SDDSSTXC r2:DGSSXSDD r3:SGTGTGTS r4:GXGXSDGC r5:GXTSXTSX r6:SGDCDGXD
#049 Lv04 T17 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=880p(384c)+9o 458ms
  r0:DGGTCSGC r1:SDSTCSXC r2:DGDSXTDD r3:SGTGTGTS r4:GXGXSDGC r5:GXTSXTSX r6:SGDCDGXD
#050 Lv04 T17 [bounty_draft] reply={"p":1} -> pick 1 | tok=656p(384c)+5o 482ms
#051 Lv05 T01 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=934p(384c)+9o 421ms
  r0:GGCCGGSX r1:TXDCCSDX r2:DGGTGTTC r3:STDGXDTS r4:XSSGDXDD r5:GDXTXGXX r6:GSGSCXGS
#052 Lv05 T02 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=925p(384c)+9o 498ms
  r0:GGCCGTCS r1:TXDCCGSX r2:DGGTGTDX r3:STDGXGTC r4:XSSGDSTS r5:GDXTGTDD r6:GSGSCDGS
#053 Lv05 T03 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=809p(384c)+9o 408ms
  r0:GTXSGTCS r1:TGCTCGSX r2:DXDDTTDX r3:STDCXGTC r4:XSSCDSTS r5:GDXTGTDD r6:GSGSCDGS
#054 Lv05 T04 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=781p(384c)+9o 468ms
  r0:GTCCXSDG r1:TGCSGDCS r2:DXDDCTSX r3:STDCXGDX r4:XSSCDGTC r5:GDXTGSTS r6:GSGSCTGS
#055 Lv05 T05 [combat] reply={"m":0} -> move 0 | tok=913p(384c)+5o 381ms
  r0:CXXDXSDG r1:TTCCGCCS r2:XGCSCXSX r3:STDCXSDX r4:XSSCDDTC r5:GDXTSTTS r6:GSGSCTGS
#056 Lv05 T06 [combat] reply={"m":3} -> move 3 | tok=876p(384c)+5o 428ms
  r0:GCDGSSDG r1:CCGTXSCS r2:XDTDDCSX r3:SGDSGSDX r4:XTDXDDTC r5:GDXTSTTS r6:GSGSCTGS
#057 Lv05 T07 [combat] reply={"m":5} -> move 5 | tok=886p(384c)+5o 492ms
  r0:GTGGCSDG r1:CCDGSSCS r2:XCGTXCSX r3:SGTSGSDX r4:XTDXDDTC r5:GDXTSTTS r6:GSGSCTGS
#058 Lv05 T08 [combat] reply={"m":5} -> move 5 | tok=881p(384c)+5o 483ms
  r0:GTGGCCDG r1:CCDGSDCS r2:XCGTXXCX r3:SGTSGCDX r4:XTDXDDTC r5:GDXTSTTS r6:GSGSCTGS
#059 Lv05 T09 [combat] reply={"m":5} -> move 5 | tok=836p(384c)+5o 500ms
  r0:GTCGTSDG r1:CCDDCXTS r2:XCCTSTXC r3:SGTSGSGX r4:XTDXDDTC r5:GDXTSTTS r6:GSGSCTGS
#060 Lv05 T10 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=870p(384c)+9o 403ms
  r0:GTCSCDTG r1:CCDGTSTS r2:XCCDCTDC r3:SGTTGSGX r4:XTDXDGDC r5:GDXTSSTS r6:GSGSCXGS
#061 Lv05 T11 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=802p(384c)+9o 408ms
  r0:GTDTDCXG r1:GTSSGSTS r2:XCDGTTSC r3:SGCDTXSX r4:XTDXDGTC r5:GDXTSGTS r6:GSGSCXGS
#062 Lv05 T12 [combat] reply={"m":3} -> move 3 | tok=908p(384c)+5o 400ms
  r0:GTDXXDTG r1:GTSTSXXS r2:XCDSDSSC r3:SGCDTCSX r4:XTDXDSTC r5:GDXTSTTS r6:GSGSCXXS
#063 Lv05 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=822p(384c)+9o 483ms
  r0:GTCCSSTG r1:GTSXXDTS r2:XCDTDXXC r3:SGCDTCSX r4:XTDXDSTC r5:GDXTSTTS r6:GSGSCXXS
#064 Lv05 T14 [combat] reply={"m":2} -> move 2 | tok=796p(384c)+5o 490ms
  r0:GTGCXXDG r1:GTCCXGTS r2:XCSXGDXC r3:SGCTTCXX r4:XTDXDSSC r5:GDXTSTTS r6:GSGSCXXS
#065 Lv05 T14 [power_draft] reply={"p":1} -> pick 1 | tok=688p(384c)+5o 487ms
#066 Lv06 T01 [combat] reply={"m":1} -> move 1 | tok=916p(384c)+5o 403ms
  r0:TTXTXCSC r1:GDTGCXSG r2:TDTXDDCS r3:STCCSCCG r4:DDSSTGXD r5:XXTSXDSC r6:GDDXDCXC
#067 Lv06 T02 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=873p(384c)+9o 498ms
  r0:CCDXXCSC r1:GDSGCXSG r2:TDCXDDCS r3:STCCSCCG r4:DDSSTGXD r5:XXTSXDSC r6:GDDXDCXC
#068 Lv06 T03 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=870p(384c)+9o 400ms
  r0:CCDCGSGC r1:GDSGXCSG r2:TDCGCXSS r3:STCTDDCG r4:DDSSTGXD r5:XXTXXDSC r6:GDDGDCXC
#069 Lv06 T04 [combat] reply={"m":3} -> move 3 | tok=894p(384c)+5o 402ms
  r0:CCXTXSGC r1:GDDCGCSG r2:TDSGXXSS r3:STCGGDCG r4:DDCTGGXD r5:XTSSXTSC r6:GDDGCCXC
#070 Lv06 T05 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=829p(384c)+9o 499ms
  r0:CCXTGSGC r1:GDDCGCSG r2:TDSXTXSS r3:STCGGDCG r4:DDCTXGXD r5:XTSSXTSC r6:GDDGCCXC
#071 Lv06 T06 [combat] reply={"m":1} -> move 1 | tok=844p(384c)+5o 423ms
  r0:CSXGDDGC r1:GTDTCSSG r2:TSSCGCSS r3:SCCGTDCG r4:DTCTXGXD r5:XTSSXTSC r6:GDDGCCXC
#072 Lv06 T07 [combat] reply={"m":1} -> move 1 | tok=813p(384c)+5o 459ms
  r0:CSXGDGST r1:GTDTCDGC r2:TSSCGTSG r3:SCCGTCCG r4:DTCTXGXD r5:XTSSXTSC r6:GDDGCCXC
#073 Lv06 T08 [combat] reply={"m":1} -> move 1 | tok=883p(384c)+5o 394ms
  r0:XXGDSTST r1:CGDGDDGC r2:GCXTGTSG r3:CTDCTCCG r4:DSCGXGXD r5:XTCTXTSC r6:GDDGCCXC
#074 Lv06 T09 [combat] reply={"m":1} -> move 1 | tok=872p(384c)+5o 394ms
  r0:XCDSDGST r1:CXTSSTGC r2:GCXTGTSG r3:CTDCTCCG r4:DSCGXGXD r5:XTCTXTSC r6:GDDGCCXC
#075 Lv06 T10 [combat] reply={"m":5} -> move 5 | tok=897p(384c)+5o 399ms
  r0:XCDSGXCC r1:CXTSDGSC r2:GCXTSTCS r3:CTDTGTST r4:DSCGXGXD r5:XTCTXTSC r6:GDDGCCXC
#076 Lv06 T11 [combat] reply={"m":5} -> move 5 | tok=897p(384c)+5o 499ms
  r0:XCDSGCTG r1:CXTSDGXT r2:GCXTSGCD r3:CTDTGTCT r4:DSCGXGXD r5:XTCTXTSC r6:GDDGCCXC
#077 Lv06 T12 [combat] reply={"m":0} -> move 0 | tok=895p(384c)+5o 400ms
  r0:XCDSGGTG r1:CXTSDTXT r2:GCXTSGCD r3:CTDTTSCT r4:DSCGXCXD r5:XTCTXTSC r6:GDDGCCXC
#078 Lv06 T13 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=851p(384c)+9o 392ms
  r0:TCDSTDST r1:XXTSDTXT r2:DGXTSGCD r3:XTDTTSCT r4:DSCGXCXD r5:XTCTXTSC r6:GDDGCCXC
#079 Lv06 T13 [bounty_draft] reply={"p":1} -> pick 1 | tok=686p(384c)+5o 515ms
#080 Lv07 T01 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=1000p(384c)+9o 487ms
  r0:XSTSSXGX r1:SCGXGXTX r2:DTXDXDCT r3:SCGXCGDC r4:DSSTXSDC r5:GCTDSGST r6:SCSCTXGC
#081 Lv07 T02 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=870p(384c)+9o 400ms
  r0:XSGCTGTG r1:SCTSSXTX r2:DTGDGDCT r3:SCGXCGDC r4:DSSTXSDC r5:GCTDSGST r6:SCSCTXGC
#082 Lv07 T03 [combat] reply={"m":4} -> move 4 | tok=881p(384c)+5o 380ms
  r0:XSGCCTGD r1:SCTSTGTD r2:DTGDSXTT r3:SCGXGDCG r4:DSSTCGDX r5:GCTDXGDT r6:SCSCTXGT
#083 Lv07 T04 [combat] reply={"m":5} -> move 5 | tok=937p(384c)+5o 446ms
  r0:CGGCCTDD r1:XXGSTGXD r2:SDTDSXTT r3:DDGXGCGG r4:SSGTCGTX r5:DCSDXGTT r6:GTTCTXGT
#084 Lv07 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=895p(384c)+9o 444ms
  r0:CGGCGCXT r1:XXGSCTSD r2:SDTDTGDD r3:DDGXSXTT r4:SSGTCCDX r5:DCSDXGXT r6:GTTCTXGT
#085 Lv07 T06 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=843p(384c)+9o 401ms
  r0:XXSTCCXT r1:CSGSCTSD r2:SDTDTGDD r3:DDGXSXTT r4:SSGTCCDX r5:DCSDXGXT r6:GTTCTXGT
#086 Lv07 T07 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=925p(384c)+9o 412ms
  r0:XXSXSDDS r1:CSGTGGXD r2:SDTSTCSX r3:DDGDCTDT r4:SSGXTGXT r5:DCSTSXDD r6:GTTDTGGD
#087 Lv07 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=918p(384c)+9o 511ms
  r0:XCCSXGCS r1:CXSXSGXD r2:SSGTGCSX r3:DDTSTTDT r4:SDGDCGXT r5:DSGXTXDD r6:GCSDSGGD
#088 Lv07 T09 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=926p(384c)+9o 489ms
  r0:TDGSDDCS r1:TXDTXCXD r2:GTCSSGSX r3:DDSCCGDT r4:SDXDCCXT r5:DSDXTXDD r6:GCSDSGGD
#089 Lv07 T10 [combat] reply={"m":0} -> move 0 | tok=845p(384c)+5o 481ms
  r0:DSCGTDCS r1:TSTTGDXD r2:TDCSDGSX r3:GTSTXGDT r4:SDGDCCXT r5:DSDXTXDD r6:GCSDSGGD
#090 Lv07 T11 [combat] reply={"m":3} -> move 3 | tok=858p(384c)+5o 494ms
  r0:XXDDXDCS r1:DSSXSDXD r2:TSCSDGSX r3:TDCTXGDT r4:GTSDCCXT r5:SSGXTXDD r6:GCSDSGGD
#091 Lv07 T12 [combat] reply={"m":2} -> move 2 | tok=864p(384c)+5o 390ms
  r0:XCTSGDCS r1:DXDDXDXD r2:TSCXDGSX r3:TDCTXGDT r4:GTSDCCXT r5:SSGXTXDD r6:GCSDSGGD
#092 Lv07 T13 [combat] reply={"m":1} -> move 1 | tok=822p(384c)+5o 443ms
  r0:XCGXSGCS r1:DXTSGDXD r2:TSCXXGSX r3:TDCTXGDT r4:GTSDCCXT r5:SSGXTXDD r6:GCSDSGGD
#093 Lv07 T14 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=835p(384c)+9o 559ms
  r0:XCGXDXCS r1:DXTXSDXD r2:TSCSDTSX r3:TDCTXXDT r4:GTSDCCXT r5:SSGXTXDD r6:GCSDSGGD
#094 Lv07 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=858p(384c)+9o 396ms
  r0:XCGXCCDD r1:DXTXDCXS r2:TSCSSDCD r3:TDCTDTST r4:GTSDCCDT r5:SSGXTXDD r6:GCSDSGGD
#095 Lv07 T16 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=899p(384c)+9o 420ms
  r0:XCCGSCCD r1:DXGXCCSS r2:TCTXDDSD r3:TDCTDTDT r4:GTSDCCXT r5:SSGXTXCD r6:GCSDSGSG
#096 Lv07 T17 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=879p(384c)+9o 483ms
  r0:XCCGGSDT r1:DXGXSCCD r2:TCTXCCSS r3:TDCTDTST r4:GTSDCCXT r5:SSGXTXCD r6:GCSDSGSG
#097 Lv07 T17 [bounty_draft] reply={"p":0} -> pick 0 | tok=678p(384c)+5o 398ms
#098 Lv08 T01 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=924p(384c)+9o 593ms
  r0:CSDGTCXX r1:GTCSXCTC r2:DTCDGTXG r3:TCSTGXGT r4:DXTGTGXS r5:GGSSDDXT r6:TCGTDDGG
#099 Lv08 T02 [combat] reply={"m":2} -> move 2 | tok=892p(384c)+5o 408ms
  r0:CSDGTCSX r1:GTCSXCDC r2:DTCDGTSG r3:TCSTGGCT r4:DXTGTGXS r5:GGSSDDTT r6:TCGTDDGG
#100 Lv08 T03 [combat] reply={"m":7} -> move 7 | tok=917p(384c)+5o 391ms
  r0:CSCCDCSX r1:GTGGTCDC r2:DTTSXTSG r3:TSXTGGCT r4:DXTGTGXS r5:GGSSDDTT r6:TCGTDDGG
#101 Lv08 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=908p(384c)+9o 437ms
  r0:GTTXDDSX r1:GSXSGCDC r2:DTCGDCSG r3:TTGCTTCT r4:DSTGSGXS r5:GGSSDDTT r6:TCGTDDGG
#102 Lv08 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=859p(384c)+9o 442ms
  r0:GSGSXXSX r1:GTTSSCDC r2:DSDTGCSG r3:TTCCDTCT r4:DTCCTGXS r5:GGTSDDTT r6:TCGTDDGG
#103 Lv08 T06 [combat] reply={"m":2} -> move 2 | tok=842p(384c)+5o 398ms
  r0:GSGDCGDS r1:GTGGDCDC r2:DSTSXTSG r3:TTDTXTCT r4:DTCCSGXS r5:GGTSGDTT r6:TCGTTDGG
#104 Lv08 T07 [combat] reply={"m":4} -> move 4 | tok=808p(384c)+5o 409ms
  r0:CCDXCGDS r1:GXGDDCDC r2:DXSSXTSG r3:TSDTXTCT r4:DSCCSGXS r5:GGTSGDTT r6:TCGTTDGG
#105 Lv08 T08 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=859p(384c)+9o 505ms
  r0:TGDTXGDS r1:DGXDSCDC r2:GXSCXTSG r3:DXGSSTCT r4:TSSTGGXS r5:DSDCSDTT r6:TCCSGDGG
#106 Lv08 T09 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=829p(384c)+9o 487ms
  r0:TGCDSGDS r1:DXCTCCDC r2:GGDDGTSG r3:DGXCSTCT r4:TXSTGGXS r5:DXGDTDTT r6:TSDCGDGG
#107 Lv08 T10 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=844p(384c)+9o 408ms
  r0:TDXXSGDS r1:DGCDCCDC r2:GSCTGTSG r3:DGGCSTCT r4:TXSTGGXS r5:DGGDTDTT r6:TSDCGDGG
#108 Lv08 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=810p(384c)+9o 483ms
  r0:TDXDSDTC r1:DGCSXGTS r2:GSCDSDGS r3:DGGTCGXC r4:TXSCGCSG r5:DGGTSTCT r6:TSDCGTXS
#109 Lv08 T12 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=847p(384c)+9o 386ms
  r0:TDXSGXTC r1:DGCDGDTS r2:GSCXSGGS r3:DGGTCGXC r4:TXSCGCSG r5:DGGTSTCT r6:TSDCGTXS
#110 Lv08 T13 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=880p(384c)+9o 408ms
  r0:TDXGDXSC r1:DGCCTCTS r2:GSCSXSGS r3:DGGDSDSC r4:TXSTCGSG r5:DGGTSTCT r6:TSDCGTXS
#111 Lv08 T14 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=817p(384c)+9o 491ms
  r0:TDCSXXCS r1:DGXGDTTX r2:GSCSXSGT r3:DGGDSDSC r4:TXSTCGSG r5:DGGTSTCT r6:TSDCGTXS
#112 Lv08 T15 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=848p(384c)+9o 500ms
  r0:TDCSXXTS r1:DGXGDTCX r2:GSCSXGGT r3:DGGDSCGC r4:TXSTCGTG r5:DGGTSTCT r6:TSDCGTXS
#113 Lv08 T16 [combat] reply={"m":3} -> move 3 | tok=872p(384c)+5o 479ms
  r0:TDCSXTSS r1:DGXGDCXX r2:GSCSXXCT r3:DGGDSXSC r4:TXSTCTCG r5:DGGTSGTT r6:TSDCGXTS
#114 Lv08 T16 [bounty_draft] reply={"p":0} -> pick 0 | tok=681p(384c)+5o 409ms
#115 Lv09 T01 [combat] reply={"m":8} -> move 8 | tok=962p(384c)+5o 384ms
  r0:XDCDCCGC r1:CXGXTXDD r2:TCTDTDTX r3:GXSTDCST r4:DXCGXDGC r5:XSCSTDXS r6:XDXSGSSX
#116 Lv09 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=954p(384c)+9o 503ms
  r0:XDCDGDGC r1:CXGXCCGD r2:TCTDTCDX r3:GXSTCXST r4:DXCGXCGC r5:XSCSTXXS r6:XDXSGSSX
#117 Lv09 T03 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=928p(384c)+9o 499ms
  r0:XDCDGCGC r1:CXGXCXGD r2:TCTDTCDX r3:GXSTXTST r4:DXCGXDGC r5:XSCSTXXS r6:XDXSGSSX
#118 Lv09 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=850p(384c)+9o 467ms
  r0:GDCDGGXX r1:XXGXCXXD r2:DCTDTCGC r3:XXSTXXGD r4:CDCGXCDX r5:TSCSTTST r6:GDXSGDGC
#119 Lv09 T05 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=843p(384c)+9o 426ms
  r0:CSGDGDTD r1:GDCGCGXD r2:DCTDTCGC r3:XXSTXXGD r4:CDCGXCDX r5:TSCSTTST r6:GDXSGDGC
#120 Lv09 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=886p(384c)+9o 476ms
  r0:CSGDGDXT r1:GDCGCXDC r2:DCTDTCXX r3:XXSTXXTC r4:CDCGXCGX r5:TSCSTTST r6:GDXSGDGC
#121 Lv09 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=924p(384c)+9o 498ms
  r0:CSCGDDST r1:GDGDGDGC r2:DCCGCCGX r3:XXSDXXSC r4:CDCGXCGX r5:TSCSTTST r6:GDXSGDGC
#122 Lv09 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=907p(384c)+9o 397ms
  r0:DCXDDGST r1:CSXXTDGC r2:GDCGCCGX r3:DCCDXXSC r4:CDSGXCGX r5:TSCSTTST r6:GDXSGDGC
#123 Lv09 T09 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=863p(384c)+9o 528ms
  r0:DCTSGCDT r1:CSXDGCTC r2:GDCGDSDX r3:DCCDTDSC r4:CDSGXCGX r5:TSCSTTST r6:GDXSGDGC
#124 Lv09 T10 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=806p(384c)+9o 486ms
  r0:SDCSXSDT r1:DTSDGCDC r2:CCGSGCTX r3:GSTGTSSC r4:CCTDXCGX r5:TDXGTTST r6:GDXSGDGC
#125 Lv09 T11 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=822p(384c)+9o 482ms
  r0:SDCSXCDT r1:DTSDGCDC r2:CCGSGTTX r3:GSTGTDSC r4:CCTDXXGX r5:TDXGTTST r6:GDXSGDGC
#126 Lv09 T12 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=849p(384c)+9o 393ms
  r0:SDCSGGTT r1:DTSDXXDC r2:CCGSGSDX r3:GSTGGTTC r4:CCTDTDSG r5:TDXGTTST r6:GDXSGDGC
#127 Lv09 T13 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=857p(384c)+9o 424ms
  r0:SDCGXDST r1:DTDTXSTC r2:CCGSDGDX r3:GSTGSSDC r4:CCTDSDSG r5:TDXGDTST r6:GDXSGDGC
#128 Lv09 T14 [combat] reply={"m":2} -> move 2 | tok=892p(384c)+5o 456ms
  r0:SDCTGDST r1:DTDGXDTC r2:CCGTCSDX r3:GSTGDGDC r4:CCTDSDSG r5:TDXGDTST r6:GDXSGDGC
#129 Lv09 T15 [combat] reply={"m":7} -> move 7 | tok=861p(384c)+5o 408ms
  r0:XDSGGDST r1:SDCCDDTC r2:DTCCSSDX r3:CCSGDGDC r4:GSCTXSSG r5:TDTGCTST r6:GDXSGDGC
#130 Lv09 T16 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=782p(384c)+9o 436ms
  r0:CSSGGDST r1:XDCCDDTC r2:SDTCSSDX r3:DTSGDGDC r4:GSSTXSSG r5:TDTGCTST r6:GDXSGDGC
#131 Lv09 T17 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=781p(384c)+9o 474ms
  r0:CSXCXDST r1:XDSGGDSC r2:SDTCSSTX r3:DTSGDGDC r4:GSSTXSSG r5:TDTGCTST r6:GDXSGDGC
#132 Lv09 T18 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=840p(384c)+9o 492ms
  r0:CSDCXDST r1:XDTDXDSC r2:SDSTSSTX r3:DTXGDGDC r4:GSTTXSSG r5:TDTGCTST r6:GDXSGDGC
#133 Lv09 T19 [combat] reply={"m":0} -> move 0 | tok=831p(384c)+5o 495ms
  r0:CDCCXDST r1:XTDDXDSC r2:SGDTSSTX r3:DXSGDGDC r4:GSTTXSSG r5:TDSGCTST r6:GDXSGDGC
#134 Lv09 T20 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=809p(384c)+9o 490ms
  r0:DGCXXDST r1:XTDDXDSC r2:SGTTSSTX r3:DXSGDGDC r4:GTDTXSSG r5:TDDGCTST r6:GDXSGDGC
#135 Lv09 T21 [combat] reply={"m":2} -> move 2 | tok=852p(384c)+5o 396ms
  r0:DSDXXDST r1:XGSXXDSC r2:SGXDSSTX r3:DXGGDGDC r4:GTCTXSSG r5:TDDGCTST r6:GXSSGDGC
#136 Lv09 T21 [bounty_draft] reply={"p":0} -> pick 0 | tok=680p(384c)+5o 491ms
#137 Lv10 T01 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=912p(384c)+9o 510ms
  r0:SSXXTCST r1:CGTGGCXC r2:DTSGGTXX r3:TSCXXSGC r4:SSCGSXDX r5:GGXTXXCG r6:TTXXCSDX
#138 Lv10 T02 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=950p(384c)+9o 423ms
  r0:SSTSTTXX r1:CGXXTGST r2:DTTGGDXC r3:TSSGGTGC r4:SSCXXSDX r5:GGCGSXCG r6:TTXTCSDX
#139 Lv10 T03 [combat] reply={"m":0} -> move 0 | tok=892p(384c)+5o 483ms
  r0:SDCSSGXX r1:CGGSCTST r2:DSTGDGXC r3:TGXSGDGC r4:SSCSGTDX r5:GGCXSSCG r6:TTXTCSDX
#140 Lv10 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=778p(384c)+9o 387ms
  r0:SGCDTGGX r1:CDCGSTST r2:DSTXDGXC r3:TGXTGDGC r4:SSCDGTDX r5:GGCXSSCG r6:TTXTCSDX
#141 Lv10 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=838p(384c)+9o 501ms
  r0:SGCXGTGX r1:CDCDSGST r2:DSTGGSDC r3:TGXTCDGC r4:SSCDSTDX r5:GGCXSSCG r6:TTXTCSDX
#142 Lv10 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=853p(384c)+9o 470ms
  r0:SGCGDGSX r1:CDCXCSGT r2:DSTDGGDC r3:TGXTCCGC r4:SSCDTTDX r5:GGCXSTCG r6:TTXTCDDX
#143 Lv10 T06 [power_draft] reply={"p":0} -> pick 0 | tok=717p(384c)+5o 524ms
#144 Lv11 T01 [combat] reply={"t":0,"m":13} -> tmove 0 13 | tok=1070p(384c)+9o 527ms
  r0:STCDXDCC r1:TDTXDXTD r2:CCGXXTTD r3:GCXGDXGG r4:TSXDDCTX r5:DXTCXCSX r6:SCXDXSDC
#145 Lv11 T02 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=1047p(384c)+9o 451ms
  r0:STGDXDCC r1:TDCXDXTD r2:CCTXXTTD r3:GCGGDXGG r4:TSCDDCTX r5:DTTCXCSX r6:SCGDXSDC
#146 Lv11 T03 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=1005p(384c)+9o 408ms
  r0:STGDCTCC r1:TDCCXXTD r2:CCTTDDTD r3:GCGGSTGG r4:TSCDTCTX r5:DTTCXCSX r6:SCGDXSDC
#147 Lv11 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=908p(384c)+9o 482ms
  r0:STDGCDTS r1:TDGDSTTC r2:CCTTXXDD r3:GCGGSGXG r4:TSCDTCCX r5:DTTCXCSX r6:SCGDXSDC
#148 Lv11 T05 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=977p(384c)+9o 406ms
  r0:SXTXGCDS r1:TTSSCDTC r2:CCTTSTTD r3:GCGGSGDG r4:TSCDTCCX r5:DTTCXCSX r6:SCGDXSDC
#149 Lv11 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=913p(384c)+9o 409ms
  r0:DTCDXCDS r1:SXDGSDTC r2:CCSXGCTD r3:GCGGSGDG r4:TSCDTCCX r5:DTTCXCSX r6:SCGDXSDC
#150 Lv11 T07 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=894p(384c)+9o 472ms
  r0:DTSDXGDS r1:SXCDXGTC r2:CCDGSSTD r3:GCSXSGDG r4:TSCDTCCX r5:DTTCXDSX r6:SCGDXSDC
#151 Lv11 T08 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=857p(384c)+9o 434ms
  r0:DTSXXCDS r1:SXCTXCTC r2:CCGGSGTD r3:GCSXSSDG r4:TSCDTCCX r5:DTTCXDSX r6:SCGDXSDC
#152 Lv11 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=818p(384c)+9o 489ms
  r0:DXXGTGDS r1:SCSXDCTC r2:CCGTXCTD r3:GTXGSGDG r4:TSCDTCCX r5:DTTCXDSX r6:SCGDXSDC
#153 Lv11 T10 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=843p(384c)+9o 466ms
  r0:TCCSTGDS r1:DTSGDCTC r2:SCSTXCTD r3:CCGGSGDG r4:GTXDTCCX r5:DSCCXDSX r6:SCGDXSDC
#154 Lv11 T11 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=869p(384c)+9o 447ms
  r0:XTGDTGDS r1:TTGCDCTC r2:DSCGXCTD r3:SCGGSGDG r4:GTXDTCCX r5:DSCCXDSX r6:SCGDXSDC
#155 Lv11 T12 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=908p(384c)+9o 483ms
  r0:XTTDTGDS r1:TTSCDCTC r2:DSTCXCTD r3:SCGGSGDG r4:GTXDTCCX r5:DSCCXDSX r6:SCGDXSDC
#156 Lv11 T13 [combat] reply={"m":2} -> move 2 | tok=912p(384c)+5o 459ms
  r0:DTDTTXDS r1:XTDDCGTC r2:DSSDTCTD r3:SCTCSSDG r4:GTXDTCCX r5:DSCCDDSX r6:SCGDTSDC
#157 Lv11 T13 [bounty_draft] reply={"p":1} -> pick 1 | tok=714p(384c)+5o 406ms
#158 Lv12 T01 [combat] reply={"m":6,"t":0} -> tmove 0 6 | tok=982p(384c)+9o 460ms
  r0:TCDCDGXT r1:SXTCTTDX r2:TCXSCTCD r3:TSGGSCSC r4:GSCDXSSC r5:DTDCXGTS r6:CDTCCTTX
#159 Lv12 T02 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=926p(384c)+9o 445ms
  r0:TCDCXSGD r1:SXTCDCSS r2:TCXSXSCT r3:TSGGTGDD r4:GSCDXXSC r5:DTDCXSGS r6:CDTCCGTX
#160 Lv12 T03 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=894p(384c)+9o 391ms
  r0:TCDSDDGX r1:SXTCTGGD r2:TCXSCSCT r3:TSGGXGDD r4:GSCDDXSC r5:DTDCTSGS r6:CDTCCGTX
#161 Lv12 T04 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=887p(384c)+9o 510ms
  r0:TCDSDSCX r1:SXTCTDGX r2:TCXSCGGD r3:TSGGXSCT r4:GSCDDGDD r5:DTDCTXGC r6:CDTCCGTX
#162 Lv12 T05 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=932p(384c)+9o 490ms
  r0:TCTDDSCX r1:SXXCSDGX r2:TCDSDGGD r3:TSTCTSCT r4:GSXSCXDD r5:DTCCTXGC r6:CDTCCGTX
#163 Lv12 T06 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=869p(384c)+9o 505ms
  r0:TCGCGSCX r1:SXTSDDGX r2:TCXGSGGD r3:TSTXTSCT r4:GSXDSXDD r5:DTCCTXGC r6:CDTSCGTX
#164 Lv12 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=923p(384c)+9o 473ms
  r0:TCTCCSCX r1:SXXCGDGX r2:TCTSDGGD r3:TSDGSSCT r4:GSGTTXDD r5:DTTDSXGC r6:CDTSTGTX
#165 Lv12 T08 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=970p(384c)+9o 421ms
  r0:CXDCGXGX r1:CCTCCSCX r2:SCTSDDGD r3:SSDGSSCT r4:GSGTTXDD r5:DTTDSXGC r6:CDTSTGTX
#166 Lv12 T09 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=1040p(384c)+9o 477ms
  r0:CDCGGTTX r1:CCTCGXCX r2:SCTCCSGD r3:SSDGDDCT r4:GSGTTXDD r5:DTTDSXGC r6:CDTSTGTX
#167 Lv12 T10 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=1040p(384c)+9o 487ms
  r0:GCCGGTTX r1:CDSGGXCX r2:SCSCCSGD r3:SSDGDDCT r4:GSGTTXDD r5:DTTDSXGC r6:CDTSTGTX
#168 Lv12 T11 [combat] reply={"m":1} -> move 1 | tok=1043p(384c)+5o 400ms
  r0:GCCXXTTX r1:CDSDXXCX r2:SCSCTSGD r3:SSDCDDCT r4:GSGTTXDD r5:DTTDSXGC r6:CDTSTGTX
#169 Lv12 T12 [combat] reply={"m":9} -> move 9 | tok=912p(384c)+5o 398ms
  r0:GXCDXDTX r1:CGSDXTCX r2:SGCCTSGD r3:SCDCDDCT r4:GDGTTXDD r5:DTTDSXGC r6:CDTSTGTX
#170 Lv12 T13 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=906p(384c)+9o 397ms
  r0:CXXDXDTX r1:GTCDXTCX r2:XGSCTSGD r3:SGCCDDCT r4:SXDTTXDD r5:TGTDSXGC r6:CCTSTGTX
#171 Lv12 T14 [combat] reply={"m":15} -> move 15 | tok=1034p(384c)+5o 393ms
  r0:CGXDXDTX r1:TCCDXTCX r2:DCSCTSGD r3:SXCCDDCT r4:STDTTXDD r5:TGTDSXGC r6:CCTSTGTX
#172 Lv12 T15 [combat] reply={"m":7} -> move 7 | tok=953p(384c)+5o 502ms
  r0:CGXSSDTX r1:TGXDXTCX r2:DCCDXSGD r3:SCSCTDCT r4:SXCCDXDD r5:TGDDSXGC r6:CCTSTGTX
#173 Lv12 T16 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=942p(384c)+9o 407ms
  r0:CGXSTXCD r1:TGXDSDTX r2:DCCDXTCX r3:SCSCXSGD r4:SXCCTXCT r5:TGDDSXGC r6:CCTSTGTX
#174 Lv12 T17 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=857p(384c)+9o 497ms
  r0:XXGSTDCD r1:CDXDSSTX r2:TSXDXTCX r3:DDCCSXGD r4:SGXCTDCT r5:TXDDSTGC r6:CCTSTGTX
#175 Lv12 T18 [combat] reply={"m":7} -> move 7 | tok=899p(384c)+5o 480ms
  r0:XGTSTDCD r1:CDCDGSTX r2:TSDDCTCX r3:DDCCTXGD r4:SGXCSDCT r5:TXDDXSGC r6:CCTSSGTX
#176 Lv12 T19 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=783p(384c)+9o 405ms
  r0:SDCDGDCD r1:XGCSCSTX r2:CDGDSTCX r3:TSSCTXGD r4:SGTXGDCT r5:TXDDCXGC r6:CCTSTGTX
#177 Lv12 T20 [combat] reply={"m":5} -> move 5 | tok=868p(384c)+5o 398ms
  r0:DCDSGCCD r1:SDCDGDTX r2:XGCDCTCX r3:CDGCTXGD r4:TGTXGDCT r5:TXDDCXGC r6:CCTSTGTX
#178 Lv12 T21 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=817p(384c)+9o 515ms
  r0:CGXCGCCD r1:DCDTXDTX r2:SXTCXTCX r3:XSDSTXGD r4:TDTXGDCT r5:TXDDCXGC r6:CCTSTGTX
#179 Lv12 T21 [bounty_draft] reply={"p":0} -> pick 0 | tok=707p(384c)+5o 474ms
#180 Lv13 T01 [combat] reply={"m":8} -> move 8 | tok=991p(384c)+5o 389ms
  r0:XGGDCXTX r1:TSDTSXXG r2:CSTTCTSC r3:CDCSSDXG r4:TDCXSSCD r5:DCTXCXGT r6:STTSGGXG
#181 Lv13 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=969p(384c)+9o 428ms
  r0:XGGDCTSG r1:TSDTCXTX r2:CSTTSXXG r3:CDCSCTSC r4:TDCXSDXG r5:DCTXSSCD r6:STTSCXXT
#182 Lv13 T03 [combat] reply={"t":0,"m":12} -> tmove 0 12 | tok=1082p(384c)+9o 478ms
  r0:XCSXTDSG r1:TSDSSTTX r2:CSGDTXXG r3:CDDTCXSC r4:TDCXXDXG r5:DCTXSSCD r6:STTSGXXT
#183 Lv13 T04 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=972p(384c)+9o 397ms
  r0:XXGTTSSG r1:TCSSTGTX r2:CSDXSCXG r3:CSGSTDSC r4:TDCTCTDG r5:DCTXSSCD r6:STTSGXXT
#184 Lv13 T05 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=1021p(384c)+9o 392ms
  r0:XXTCGCXG r1:TCGCCXCX r2:CSSGDTSG r3:CSDSDSXC r4:TDGXTGSG r5:DCCSSCDD r6:STTGCDCT
#185 Lv13 T06 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=1005p(384c)+9o 418ms
  r0:XXTXTXGD r1:TCGCGXTG r2:CSSGDTSG r3:CSDSDSXC r4:TDGXTGSG r5:DCCSSCDD r6:STTGCDCT
#186 Lv13 T07 [combat] reply={"m":0,"t":1} -> tmove 1 0 | tok=904p(384c)+9o 478ms
  r0:XGCXTXGD r1:TXTXGXTG r2:CCGCDTSG r3:CSDGDSXC r4:TDGXTGSG r5:DCCSSCDD r6:STTGCDCT
#187 Lv13 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=908p(384c)+9o 421ms
  r0:XGCXGCGS r1:TXTXTSSD r2:CCGCGXDG r3:CSDGDXTX r4:TDGXDTSC r5:DCCSTSXG r6:STTGSGST
#188 Lv13 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=963p(384c)+9o 464ms
  r0:XXTXGTGG r1:XGCXTCGD r2:TXTGGXDG r3:CSDGDXTX r4:TDGXDTSC r5:DCCSTSXG r6:STTGSGST
#189 Lv13 T10 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=921p(384c)+9o 412ms
  r0:DSDTGTGG r1:GGCXTCGD r2:TXTGGXDG r3:CSDGDXTX r4:TDGXDTSC r5:DCCSTSXG r6:STTGSGST
#190 Lv13 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=1003p(384c)+9o 387ms
  r0:DSDSDCGG r1:GGCTGXGD r2:TXTXTGDG r3:CSDGGCTX r4:TDGGDTSC r5:DCCXDCTG r6:STTGTGST
#191 Lv13 T12 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=1009p(384c)+9o 398ms
  r0:DSGTCTDX r1:GGDSCGCG r2:TXCXDCGD r3:CSDGGCTD r4:TDGGDTSC r5:DCCXDCTG r6:STTGTGST
#192 Lv13 T13 [combat] reply={"t":2,"m":9} -> tmove 2 9 | tok=965p(384c)+9o 506ms
  r0:CSDCGTDX r1:DGTTCGCG r2:TSTTGCGD r3:CXDSDCTD r4:TSCXGTSC r5:DCCXGCTG r6:STTGTGST
#193 Lv13 T14 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=943p(384c)+9o 476ms
  r0:GTCSXCCX r1:DSDDXSDG r2:TGTGGTCD r3:CSTCCSGD r4:TXDCSCTC r5:DSCXSGTG r6:SCCXDTST
#194 Lv13 T15 [combat] reply={"m":3} -> move 3 | tok=943p(384c)+5o 414ms
  r0:GCGTSCCS r1:DSCSXSGT r2:TTDDXTCG r3:CSTCCSGX r4:TXDCSCTC r5:DSCXSGTG r6:SCCXDTST
#195 Lv13 T16 [combat] reply={"m":2} -> move 2 | tok=971p(384c)+5o 470ms
  r0:GCGTSCSS r1:DSCSCSGT r2:TTDDXTCG r3:CSTCDCGX r4:TXDCTCTC r5:DSCXSGTG r6:SCCXDTST
#196 Lv13 T17 [combat] reply={"t":2,"m":5} -> tmove 2 5 | tok=990p(384c)+9o 426ms
  r0:GCGTTGGD r1:DSCSCCGT r2:TTDDXTCG r3:CSTCDCGX r4:TXDCTCTC r5:DSCXSGTG r6:SCCXDTST
#197 Lv13 T18 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=946p(384c)+9o 488ms
  r0:GCGTTCGD r1:DSCSCXGT r2:TTDDXDTG r3:CSTCDCGX r4:TXDCTGTC r5:DSCXSGTG r6:SCCXDTST
#198 Lv13 T19 [combat] reply={"m":7} -> move 7 | tok=1022p(384c)+5o 395ms
  r0:GCSCDTGD r1:DSGTTCGT r2:TTCSCXTG r3:CSTCXCGX r4:TXDCTGTC r5:DSCXSGTG r6:SCCXDTST
#199 Lv13 T20 [combat] reply={"m":6} -> move 6 | tok=1004p(384c)+5o 369ms
  r0:GCSCDTCD r1:DSGTTCDT r2:TTCSCXST r3:CSTCXCCX r4:TXDCTGTC r5:DSCXSGTG r6:SCCXDTST
#200 Lv13 T21 [combat] reply={"t":2,"m":5} -> tmove 2 5 | tok=915p(384c)+9o 431ms
  r0:GCSTCTSD r1:DSGCDTCT r2:TTCTTCDT r3:CSTSXXSX r4:TXDCTGTC r5:DSCXSGTG r6:SCCXDTST
#201 Lv13 T21 [bounty_draft] reply={"p":2} -> pick 2 | tok=713p(384c)+5o 471ms
#202 Lv14 T01 [combat] reply={"m":1} -> move 1 | tok=1052p(384c)+5o 420ms
  r0:TCGXTTST r1:XXCXGSTD r2:GTDGDDGC r3:DGGXXCTS r4:DGTTDCTG r5:XDCGTGCS r6:XGTGDDTS
#203 Lv14 T02 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=1007p(384c)+9o 403ms
  r0:TCGXTCCD r1:XXCXGSSD r2:GTDGDDGC r3:DGGXXCTS r4:DGTTDCTG r5:XDCGTGCS r6:XGTGDDTS
#204 Lv14 T03 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=988p(384c)+9o 502ms
  r0:SSTTDDCD r1:TSCXTCSD r2:SXCCGSGC r3:DDSXXCTS r4:DCTTDCTG r5:XDCGTGCS r6:XGTGDDTS
#205 Lv14 T04 [combat] reply={"t":2,"m":3} -> tmove 2 3 | tok=967p(384c)+9o 633ms
  r0:STGSGDCD r1:TCCXDCSD r2:SXCCGSGC r3:DSSXXCTS r4:CSTTDCTG r5:XXCGTGCS r6:XGTGDDTS
#206 Lv14 T05 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=988p(384c)+9o 445ms
  r0:SSGSGDCC r1:TXCXDCSS r2:XSCCGSGT r3:DTSXXCTD r4:CCTTDCTD r5:XXCGTGCC r6:XGTGDDTG
#207 Lv14 T06 [combat] reply={"t":2,"m":4} -> tmove 2 4 | tok=999p(384c)+9o 413ms
  r0:GTXXDCSG r1:TXCXDDCC r2:XSCCGXGT r3:DTSXXSTD r4:CCTTDDTD r5:XXCGTGCC r6:XGTGDDTG
#208 Lv14 T07 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=1009p(384c)+9o 461ms
  r0:GTGTXSXS r1:TXXGDGSG r2:XSCGDDGT r3:DTSCGSTD r4:CCTTDDTD r5:XXCGTGCC r6:XGTGDDTG
#209 Lv14 T08 [combat] reply={"t":2,"m":11} -> tmove 2 11 | tok=1155p(384c)+9o 405ms
  r0:SXSXXSXS r1:GTDTXGSG r2:TSGGDDGT r3:DTCGDSTD r4:CCSCGDTD r5:XXCGDGCC r6:XGTGDDTG
#210 Lv14 T09 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=1156p(384c)+9o 544ms
  r0:DSTXXSXS r1:SXGTXGSG r2:GTTGDDGT r3:TSSGDSTD r4:DTDSGDTD r5:XXGGDGCC r6:XGTGDDTG
#211 Lv14 T10 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=981p(384c)+9o 459ms
  r0:DCGDXTCT r1:SSXCGXGC r2:GXCGTSTX r3:TSTXCGGX r4:DTSSGSCG r5:XXDGCGCC r6:XGTGCGTG
#212 Lv14 T11 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=890p(384c)+9o 486ms
  r0:DCGDCDCS r1:SSXDDSCC r2:GXCCSTGX r3:TSTGSXTX r4:DTSXGSCG r5:XXDSXSCC r6:XGTGTGTG
#213 Lv14 T12 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=871p(384c)+9o 411ms
  r0:GDTDXDCS r1:DCGDTDCC r2:SSXCDTGX r3:GXCGCXTX r4:DSSXGSCG r5:XXDSXSCC r6:XGTGTGTG
#214 Lv14 T13 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=924p(384c)+9o 508ms
  r0:GSXDXDCS r1:GDTGTDCC r2:XCGTDTGX r3:GSXCCXTX r4:DDCGGSCG r5:SXDXXSCC r6:GGTGTGTG
#215 Lv14 T14 [combat] reply={"m":2,"t":0} -> tmove 0 2 | tok=1026p(384c)+9o 475ms
  r0:GSDDCXSS r1:GDSDCSCS r2:XCCGSDGX r3:GSXDXXTX r4:DDXCCSCG r5:SDCGGSCC r6:GGTGTGTG
#216 Lv14 T15 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=1004p(384c)+9o 499ms
  r0:GSDDTXCG r1:GDSDCXCS r2:XCCGSDGX r3:GSXDXXTX r4:DDXCCSCG r5:SDCGGSCC r6:GGTGTGTG
#217 Lv14 T16 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=843p(384c)+9o 393ms
  r0:GSCGGDCG r1:GDDSTTCS r2:XCSGTXGX r3:GSCDCGTX r4:DDXGSDCG r5:SDXDXSCC r6:GGTGTSTG
#218 Lv14 T17 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=1004p(384c)+9o 520ms
  r0:GSCGGDCG r1:GDDGGTCS r2:XCSSTXGX r3:GSCGTSTX r4:DDXDCDCG r5:SDDGDTCC r6:GGTGTGTG
#219 Lv14 T18 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=874p(384c)+9o 469ms
  r0:XXTGGDCG r1:GSCDGTCS r2:GDDXTXGX r3:XCSTTSTX r4:GSCGCDCG r5:SDXGDTCC r6:GGTSTGTG
#220 Lv14 T19 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=848p(384c)+9o 502ms
  r0:TXDSGDCG r1:SXTDGTCS r2:SSCXTXGX r3:GCSTTSTX r4:TTCGCDCG r5:TDXGDTCC r6:GGTSTGTG
#221 Lv14 T20 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=829p(384c)+9o 461ms
  r0:CXGSGDCG r1:DGCDGTCS r2:SSDXTXGX r3:GCCTTSTX r4:TTCGCDCG r5:TDXGDTCC r6:GGTSTGTG
#222 Lv14 T21 [combat] reply={"m":0} -> move 0 | tok=847p(384c)+5o 426ms
  r0:GCTSGDCG r1:CXTDGTCS r2:DGCXTXGX r3:GCGTTSTX r4:TTDGCDCG r5:TDXGDTCC r6:GGTSTGTG
#223 Lv14 T22 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=885p(384c)+9o 401ms
  r0:GCTDCDCG r1:CXTDGGCS r2:DGCXDXGX r3:GCGTGSTX r4:TTDGCDCG r5:TDXGDTCC r6:GGTSTGTG
#224 Lv14 T23 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=917p(384c)+9o 395ms
  r0:GCGSDCSG r1:CXTTCDCS r2:DGTTCGCX r3:GCCGGXGX r4:TTDXXSTG r5:TDXTCDCC r6:GGTSDGCG
#225 Lv14 T24 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=1026p(384c)+9o 402ms
  r0:GCGSCGSG r1:CXTSDCSS r2:DGTTCDCX r3:GCCTCXCX r4:TTDXXSTG r5:TDXTCDCC r6:GGTSDGCG
#226 Lv14 T25 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=956p(384c)+9o 413ms
  r0:GCGSCGSG r1:CXTSCDSS r2:DGTTXDCX r3:GCCTTXCX r4:TTDXXSTG r5:TDXTCDCC r6:GGTSDGCG
#227 Lv14 T26 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=856p(384c)+9o 493ms
  r0:SSTCCGSG r1:SDTGCDSS r2:DXXSXDCX r3:GCCSDTCX r4:TTDXGSTG r5:TDXTGDCC r6:GGTSDGCG
#228 Lv14 T27 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=967p(384c)+9o 489ms
  r0:SSDSXGSG r1:SDTCSDSS r2:DXTGSDCX r3:GCXSDTCX r4:TTCSCSTG r5:TDDTCDCC r6:GGTSDDCG
#229 Lv14 T27 [bounty_draft] reply={"p":2} -> pick 2 | tok=713p(384c)+5o 485ms
#230 Lv15 T01 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=969p(384c)+9o 421ms
  r0:XGTGXDGD r1:XCXSCSDS r2:GGDTTCTC r3:DXSCGDTT r4:CSGSSDSC r5:DXGXCXCX r6:CGDXXDGT
#231 Lv15 T02 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=1001p(384c)+9o 491ms
  r0:DSGDXDGD r1:XGTGXSDS r2:GCXSCCTC r3:DGDTTDTT r4:CXGCGDSC r5:DXGXCXCX r6:CGDXXDGT
#232 Lv15 T03 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=914p(384c)+9o 396ms
  r0:DSGTSGGD r1:XGTDSCDS r2:GCXGTXTC r3:DGDSCCTT r4:CXGTTDSC r5:DXGCGSCX r6:CGDXCCGT
#233 Lv15 T04 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=961p(384c)+9o 496ms
  r0:DSGTDTGD r1:XGTDCXCS r2:GCXGSGGD r3:DGDSTXTT r4:CXGTCCTC r5:DXGCTDSX r6:CGDXGSGT
#234 Lv15 T05 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=932p(384c)+9o 395ms
  r0:DSSXGDGD r1:XGCCDSCS r2:GCDDCXGD r3:DGCDSGTT r4:CXGSTXTC r5:DXXTTDSX r6:CGDXGSGT
#235 Lv15 T06 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=987p(384c)+9o 485ms
  r0:DGDXCDGD r1:DSTCSXCS r2:XTGSDTGD r3:GTTGGDTT r4:DXDCXSTC r5:DGXCSDSX r6:CSDTGSGT
#236 Lv15 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=920p(384c)+9o 501ms
  r0:DGDXTTCT r1:DSTCCDGS r2:XTGSSXCD r3:GTTGDTGT r4:DXDCGDTC r5:DGXCXDTX r6:CSDTGSGT
#237 Lv15 T08 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=902p(384c)+9o 393ms
  r0:DGDXXTTC r1:DSTXCDGS r2:XTGSSXCD r3:GTTGDTGT r4:DXDCGDTC r5:DGXCXDTX r6:CSDTGSGT
```

</details>
