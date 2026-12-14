# Game 11 · DEPUTY (Balanced) — CLEARED LV 15

- **Agent:** `DEPUTY` (Balanced persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **CLEARED LV 15** (`victory`, Level `15/15`, Stage `3`)
- **Final Hero:** LV `15` | HP `91/270` | SHD `0` | ATK `44` | Mult `1.75x`
- **Final Powers (3/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] DUST CLOAK` (T1 cactus, 6g) · `[2] DESPERADO` (T3 star, 15g)
- **Bounties Picked (12):** `saloon_tonic`, `iron_sights`, `iron_sights`, `iron_sights`, `bandolier_charge`, `saloon_tonic`, `bandolier_charge`, `iron_sights`, `bandolier_charge`, `saloon_tonic`, `bandolier_charge`, `bandolier_charge`
- **Combat Telemetry:** `234` swaps | `70` extra turns | `4967` dmg dealt | `1300` dmg taken
- **LLM Usage & Timing:** `248` decisions (`0` fallbacks) | Prompt `221,228` tok (Cached `96,000` tok, `43.4%`) | Completion `1,868` tok | Total `223,096` tok | `116.18s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 0` — (0,2-1,2) 3X ~18dmg | Dealt 18 dmg |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `tmove 0 3` — (2,3-3,3) 3X ~18dmg+3C | Dealt 18 dmg; Took 10 dmg |
| 3 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 32/68hp | `move 5` — (2,4-2,5) 4S +TURN | +1 EXTRA TURN |
| 4 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 32/68hp | `move 8` — (5,7-6,7) 3D | Took 10 dmg |
| 5 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 32/68hp | `move 8` — (5,6-5,7) 3G +3gold | (5,6-5,7) 3G +3gold |
| 6 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 32/68hp | `tmove 0 2` — (1,4-2,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg |
| 7 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/68hp | `move 4` — (3,6-3,7) 4C +TURN | +1 EXTRA TURN |
| 8 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/68hp | `tmove 0 4` — (4,2-4,3) 3X ~18dmg | Dealt 2 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 9 | 1 | `bounty_draft` | 160/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 2 (HP 160->210) |
| 10 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 8` — (4,3-5,3) 4T +TURN | +1 EXTRA TURN |
| 11 | 2 | `combat` | 210/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 4` — (1,2-2,2) 3X ~18dmg | Dealt 47 dmg; Took 11 dmg |
| 12 | 2 | `combat` | 199/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 40/87hp | `move 4` — (3,6-4,6) 3X ~18dmg | Dealt 18 dmg |
| 13 | 2 | `combat` | 199/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 22/87hp | `move 1` — (1,0-1,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 22 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 14 | 2 | `bounty_draft` | 199/210hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 3 (HP 199->210) |
| 15 | 3 | `combat` | 210/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 4` — (3,1-4,1) 3X ~22dmg | Dealt 22 dmg |
| 16 | 3 | `combat` | 210/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 55/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,4-0,5) 3T | (0,4-0,5) 3T |
| 17 | 3 | `combat` | 210/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 55/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 10` — (4,3-5,3) 3D | Took 11 dmg |
| 18 | 3 | `combat` | 199/210hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 55/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 2` — (2,4-3,4) 3G+3T FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 36 dmg; Took 11 dmg |
| 19 | 3 | `combat` | 188/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 19/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,2-0,3) 3S | Took 11 dmg |
| 20 | 3 | `combat` | 177/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 19/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 4` — (1,2-1,3) 3D | (1,2-1,3) 3D |
| 21 | 3 | `combat` | 177/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 19/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 4` — (3,2-4,2) 3S | (3,2-4,2) 3S |
| 22 | 3 | `combat` | 177/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 19/77hp · [1]DUST DRIFTER 77/77hp | `move 4` — (3,3-3,4) 5G +TURN +5gold | +1 EXTRA TURN |
| 23 | 3 | `combat` | 177/210hp 22atk · [0]SNAP SHOT(T1 5/6) | [0]*DUST DRIFTER 19/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (3,4-3,5) 3X ~22dmg | Dealt 19 dmg; KO'd DUST DRIFTER |
| 24 | 3 | `combat` | 177/210hp 22atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (1,5-2,5) 3C | Took 11 dmg |
| 25 | 3 | `combat` | 166/210hp 22atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 77/77hp | `move 1` — (0,6-1,6) 4D +TURN | +1 EXTRA TURN |
| 26 | 3 | `combat` | 166/210hp 22atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (2,6-2,7) 3S | (2,6-2,7) 3S |
| 27 | 3 | `combat` | 166/210hp 22atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 4` — (5,5-5,6) 5S +TURN | +1 EXTRA TURN |
| 28 | 3 | `combat` | 166/210hp 22atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 77/77hp | `move 4` — (3,5-3,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 36 dmg; +1 EXTRA TURN |
| 29 | 3 | `combat` | 166/210hp 22atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 41/77hp | `move 2` — (0,7-1,7) 5T +TURN | +1 EXTRA TURN |
| 30 | 3 | `combat` | 166/210hp 22atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 41/77hp | `tmove 1 5` — (2,5-3,5) 5X ~42dmg +TURN | Dealt 41 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 31 | 3 | `bounty_draft` | 166/210hp 22atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 4 (HP 166->208) |
| 32 | 4 | `combat` | 208/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,1-1,1) 3X ~26dmg | Dealt 26 dmg; +1 EXTRA TURN |
| 33 | 4 | `combat` | 208/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 72/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 9` — (5,2-6,2) 3X ~26dmg | Dealt 26 dmg |
| 34 | 4 | `combat` | 208/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 46/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,6-1,6) 4D +TURN | +1 EXTRA TURN |
| 35 | 4 | `combat` | 208/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 46/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (1,3-1,4) 3X ~26dmg | Dealt 26 dmg; Took 12 dmg |
| 36 | 4 | `combat` | 196/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 20/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 9` — (5,5-5,6) 3S | Took 14 dmg |
| 37 | 4 | `combat` | 182/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 20/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,1-0,2) 5T +TURN | +1 EXTRA TURN |
| 38 | 4 | `combat` | 182/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 20/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 7` — (3,2-4,2) 3G+3S +3gold | (3,2-4,2) 3G+3S +3gold |
| 39 | 4 | `combat` | 182/210hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 20/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,4-0,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 20 dmg; KO'd CATTLE RUSTLER |
| 40 | 4 | `combat` | 182/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 9` — (4,3-5,3) 4T +TURN | +1 EXTRA TURN |
| 41 | 4 | `combat` | 182/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 2` — (3,1-4,1) 3S | (3,1-4,1) 3S |
| 42 | 4 | `combat` | 182/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 10` — (5,4-6,4) 3X ~26dmg | Dealt 26 dmg; Took 11 dmg |
| 43 | 4 | `combat` | 171/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 55/81hp | `move 1` — (2,1-2,2) 4C +TURN | +1 EXTRA TURN |
| 44 | 4 | `combat` | 171/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 55/81hp | `tmove 1 3` — (2,4-2,5) 3D | Took 11 dmg |
| 45 | 4 | `combat` | 160/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 55/81hp | `move 7` — (3,4-3,5) 3S | (3,4-3,5) 3S |
| 46 | 4 | `combat` | 160/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 55/81hp | `tmove 1 0` — (0,0-1,0) 3G +3gold | (0,0-1,0) 3G +3gold |
| 47 | 4 | `combat` | 160/210hp 26atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 55/81hp | `move 14` — (5,2-6,2) 3D+3G FIRE:SNAP_SHOT | Dealt 55 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 48 | 4 | `bounty_draft` | 160/210hp 26atk · [0]SNAP SHOT(T1 6/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 5 (HP 160->202) |
| 49 | 5 | `combat` | 202/210hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 10` — (4,3-5,3) 5T +TURN | +1 EXTRA TURN |
| 50 | 5 | `combat` | 202/210hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 3` — [target 1] (3,1-3,2) 3X ~30dmg | Targeted [1] CATTLE RUSTLER; Dealt 30 dmg |
| 51 | 5 | `combat` | 202/210hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 73/103hp | `tmove 1 0` — (1,2-2,2) 3T | (1,2-2,2) 3T |
| 52 | 5 | `combat` | 202/210hp 30atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 73/103hp | `tmove 1 2` — (0,4-1,4) 4T +TURN | +1 EXTRA TURN |
| 53 | 5 | `combat` | 202/210hp 30atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 73/103hp | `tmove 1 1` — (2,2-2,3) 4S +TURN | +1 EXTRA TURN |
| 54 | 5 | `combat` | 202/210hp 30atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 73/103hp | `tmove 1 0` — (0,1-0,2) 3C | (0,1-0,2) 3C |
| 55 | 5 | `combat` | 202/210hp 30atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 73/103hp | `tmove 1 1` — (3,4-3,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 50 dmg; Took 17 dmg |
| 56 | 5 | `combat` | 185/210hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 23/103hp | `tmove 1 6` — (2,1-3,1) 3X ~30dmg | Dealt 23 dmg; KO'd CATTLE RUSTLER; +1 EXTRA TURN |
| 57 | 5 | `combat` | 185/210hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 0` — (0,3-1,3) 4S +TURN | +1 EXTRA TURN |
| 58 | 5 | `combat` | 185/210hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 0` — (1,4-2,4) 3X ~30dmg | Dealt 66 dmg |
| 59 | 5 | `combat` | 185/210hp 30atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 75/141hp | `move 1` — (0,6-1,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 50 dmg |
| 60 | 5 | `combat` | 185/210hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 25/141hp | `tmove 0 0` — (0,4-1,4) 3T | (0,4-1,4) 3T |
| 61 | 5 | `combat` | 185/210hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 25/141hp | `tmove 0 0` — (1,0-1,1) 3T | (1,0-1,1) 3T |
| 62 | 5 | `combat` | 185/210hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 25/141hp | `tmove 0 0` — (1,2-1,3) 3C | (1,2-1,3) 3C |
| 63 | 5 | `combat` | 185/210hp 30atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 25/141hp | `tmove 0 0` — (0,7-1,7) 3C | (0,7-1,7) 3C |
| 64 | 5 | `combat` | 185/210hp 30atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 25/141hp | `tmove 0 1` — (3,1-4,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 25 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 65 | 5 | `power_draft` | 185/210hp 30atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Drafted DUST CLOAK (T1 cactus) | Drafted DUST CLOAK (T1 cactus); Started Lv 6 (HP 185->210) |
| 66 | 6 | `combat` | 210/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 0` — (0,6-1,6) 3S | (0,6-1,6) 3S |
| 67 | 6 | `combat` | 210/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 113/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 7` — (3,4-3,5) 3D | Took 14 dmg |
| 68 | 6 | `combat` | 196/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 113/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 1` — (0,4-1,4) 4C +TURN +4cactus | +1 EXTRA TURN |
| 69 | 6 | `combat` | 196/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [0]*DUST OUTLAW 113/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 9` — (4,5-5,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 14 HP; Blocked 14 dmg |
| 70 | 6 | `combat` | 210/210hp +4shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*DUST OUTLAW 113/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 12` — (4,0-4,1) 5S +TURN | +1 EXTRA TURN |
| 71 | 6 | `combat` | 210/210hp +4shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*DUST OUTLAW 113/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 14` — (4,3-4,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 72 | 6 | `combat` | 210/210hp +4shd 30atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 4/6) | [0]*DUST OUTLAW 113/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 2` — (2,7-3,7) 3D+3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 50 dmg; Took 10 dmg (4 blocked) |
| 73 | 6 | `combat` | 200/210hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6) | [0]*DUST OUTLAW 63/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (0,4-0,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 10 HP |
| 74 | 6 | `combat` | 210/210hp +18shd 30atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6) | [0]*DUST OUTLAW 63/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 1` — (3,5-3,6) 3X ~30dmg | Dealt 30 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 16 dmg (18 blocked) |
| 75 | 6 | `combat` | 194/210hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6) | [0]*DUST OUTLAW 33/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 4` — (5,4-6,4) 3S | Dealt 33 dmg; KO'd DUST OUTLAW; Took 52 dmg |
| 76 | 6 | `combat` | 142/210hp 30atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST DRIFTER 90/90hp | `move 2` — (0,4-1,4) 4C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 25 HP; +1 EXTRA TURN |
| 77 | 6 | `combat` | 167/210hp +18shd 30atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST DRIFTER 90/90hp | `tmove 1 1` — (2,1-2,2) 4D +TURN | +1 EXTRA TURN |
| 78 | 6 | `combat` | 167/210hp +18shd 30atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST DRIFTER 90/90hp | `tmove 1 4` — (3,5-3,6) 3X ~30dmg | Dealt 30 dmg |
| 79 | 6 | `combat` | 167/210hp +18shd 30atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 5/6) | [1]*DUST DRIFTER 60/90hp | `move 4` — (4,0-4,1) 5D +TURN | Cast SNAP SHOT; Dealt 50 dmg; +1 EXTRA TURN |
| 80 | 6 | `combat` | 167/210hp +18shd 30atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 5/6) | [1]*DUST DRIFTER 10/90hp | `move 0` — (0,4-1,4) 3C FIRE:DUST_CLOAK | Dealt 10 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 81 | 6 | `bounty_draft` | 167/210hp +18shd 30atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 8/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 7 (HP 167->210) |
| 82 | 7 | `combat` | 210/210hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 5` — (4,1-4,2) 4G +TURN +4gold | +1 EXTRA TURN |
| 83 | 7 | `combat` | 210/210hp 32atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 2` — (0,6-0,7) 3X ~32dmg | Dealt 32 dmg |
| 84 | 7 | `combat` | 210/210hp 32atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 96/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 8` — (6,1-6,2) 3X ~32dmg+3C +3cactus | Dealt 32 dmg; +1 EXTRA TURN |
| 85 | 7 | `combat` | 210/210hp 32atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 64/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 11` — (5,7-6,7) 3X ~32dmg | Dealt 32 dmg; Took 15 dmg |
| 86 | 7 | `combat` | 195/210hp 32atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 32/128hp (3/8) · [1]DUST OUTLAW 118/118hp (8/9) | `tmove 0 1` — (1,6-1,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 32 dmg; KO'd RATTLER BANDIT; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 87 | 7 | `combat` | 175/210hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 118/118hp (0/9) | `move 1` — (2,5-3,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 29 HP |
| 88 | 7 | `combat` | 204/210hp +21shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 118/118hp (0/9) | `tmove 1 0` — (1,3-1,4) 3D | (1,3-1,4) 3D |
| 89 | 7 | `combat` | 204/210hp +21shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 118/118hp (0/9) | `tmove 1 0` — (0,2-1,2) 3C +3cactus | Blocked 21 dmg |
| 90 | 7 | `combat` | 204/210hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 118/118hp (3/9) | `tmove 1 0` — (1,2-1,3) 3X ~32dmg | Dealt 32 dmg |
| 91 | 7 | `combat` | 204/210hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 86/118hp (6/9) | `tmove 1 3` — (1,2-2,2) 4S +TURN | +1 EXTRA TURN |
| 92 | 7 | `combat` | 204/210hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 86/118hp (6/9) | `tmove 1 0` — (0,1-1,1) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 6 HP; Blocked 15 dmg |
| 93 | 7 | `combat` | 210/210hp +6shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 86/118hp (6/9) | `tmove 1 0` — (0,6-0,7) 3X ~32dmg | Dealt 32 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 14 dmg (6 blocked) |
| 94 | 7 | `combat` | 196/210hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 54/118hp (0/9) | `tmove 1 0` — (0,1-1,1) 3S | (0,1-1,1) 3S |
| 95 | 7 | `combat` | 196/210hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 54/118hp (3/9) | `tmove 1 5` — (2,6-2,7) 3X ~32dmg | Dealt 32 dmg; Took 15 dmg |
| 96 | 7 | `combat` | 181/210hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 22/118hp (3/9) | `tmove 1 0` — (0,3-1,3) 3T | (0,3-1,3) 3T |
| 97 | 7 | `combat` | 181/210hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 22/118hp (3/9) | `tmove 1 0` — (0,1-0,2) 3S | Took 18 dmg |
| 98 | 7 | `combat` | 163/210hp 32atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 22/118hp (6/9) | `tmove 1 0` — (1,2-2,2) 4T +TURN | +1 EXTRA TURN |
| 99 | 7 | `combat` | 163/210hp 32atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 22/118hp (6/9) | `move 6` — (2,3-2,4) 5C +TURN +5cactus | +1 EXTRA TURN |
| 100 | 7 | `combat` | 163/210hp 32atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 5/6) | [1]*DUST OUTLAW 22/118hp (6/9) | `tmove 1 2` — (3,4-3,5) 3X ~32dmg | Dealt 22 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 101 | 7 | `bounty_draft` | 163/210hp 32atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 5/6) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 8 (HP 163->240) |
| 102 | 8 | `combat` | 240/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 2` — (3,4-3,5) 3T | Took 34 dmg |
| 103 | 8 | `combat` | 206/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 0` — (0,3-0,4) 3T | (0,3-0,4) 3T |
| 104 | 8 | `combat` | 206/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 2` — (2,3-3,3) 3S | (2,3-3,3) 3S |
| 105 | 8 | `combat` | 206/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 140/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 4` — (3,6-3,7) 3C +3cactus | Took 23 dmg |
| 106 | 8 | `combat` | 183/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 140/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 1` — (2,4-3,4) 3X ~32dmg | Dealt 32 dmg |
| 107 | 8 | `combat` | 183/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 108/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 6` — (2,4-3,4) 5G +TURN +5gold | Dealt 38 dmg; +1 EXTRA TURN |
| 108 | 8 | `combat` | 183/240hp 32atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 70/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 1` — (2,6-3,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 61 dmg; Took 17 dmg |
| 109 | 8 | `combat` | 166/240hp 32atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 9/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 2` — (1,2-1,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 33 HP; Blocked 17 dmg |
| 110 | 8 | `combat` | 199/240hp +4shd 32atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 9/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 0` — (0,4-0,5) 3X ~32dmg | Dealt 9 dmg; KO'd DYNAMITE KID |
| 111 | 8 | `combat` | 199/240hp +4shd 32atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 124/124hp (3/9) | `tmove 1 3` — (3,4-4,4) 3G +3gold | (3,4-4,4) 3G +3gold |
| 112 | 8 | `combat` | 199/240hp +4shd 32atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 124/124hp (8/9) | `tmove 1 6` — (4,4-5,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 33 HP; Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 113 | 8 | `combat` | 232/240hp +5shd 32atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 124/124hp (0/9) | `tmove 1 5` — (3,6-3,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 61 dmg; Took 11 dmg (5 blocked) |
| 114 | 8 | `combat` | 221/240hp 32atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 63/124hp (0/9) | `move 4` — (3,0-3,1) 3C +3cactus | (3,0-3,1) 3C +3cactus |
| 115 | 8 | `combat` | 221/240hp 32atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 63/124hp (6/9) | `move 1` — (1,2-2,2) 4C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 19 HP; +1 EXTRA TURN |
| 116 | 8 | `combat` | 240/240hp +21shd 32atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST OUTLAW 63/124hp (6/9) | `tmove 1 0` — (0,2-0,3) 3D | (0,2-0,3) 3D |
| 117 | 8 | `combat` | 240/240hp +21shd 32atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST OUTLAW 63/124hp (6/9) | `tmove 1 2` — (1,2-1,3) 3S+3T | Dealt 38 dmg; Blocked 16 dmg |
| 118 | 8 | `combat` | 240/240hp +5shd 32atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST OUTLAW 25/124hp (6/9) | `move 6` — (3,5-3,6) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 36 dmg (26 blocked) |
| 119 | 8 | `combat` | 204/240hp 32atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST OUTLAW 25/124hp (0/9) | `tmove 1 1` — (0,5-1,5) 3X ~32dmg | Dealt 25 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 120 | 8 | `bounty_draft` | 204/240hp 32atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 9 (HP 204->240) |
| 121 | 9 | `combat` | 240/240hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 6` — (4,5-4,6) 3D | (4,5-4,6) 3D |
| 122 | 9 | `combat` | 240/240hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 5` — (4,4-4,5) 3D | (4,4-4,5) 3D |
| 123 | 9 | `combat` | 240/240hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 146/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 6` — (4,1-5,1) 4S +TURN | +1 EXTRA TURN |
| 124 | 9 | `combat` | 240/240hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 146/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 4` — (3,0-3,1) 3D+3T | Took 17 dmg |
| 125 | 9 | `combat` | 223/240hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 146/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 5` — (3,0-4,0) 3X ~34dmg | Cast SNAP SHOT; Dealt 107 dmg; +1 EXTRA TURN |
| 126 | 9 | `combat` | 223/240hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 39/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 2` — (2,1-2,2) 3X ~34dmg | Dealt 34 dmg |
| 127 | 9 | `combat` | 223/240hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 5/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 4` — (3,1-3,2) 4T +TURN | +1 EXTRA TURN |
| 128 | 9 | `combat` | 223/240hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 5/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 5` — (2,2-3,2) 4S +TURN | +1 EXTRA TURN |
| 129 | 9 | `combat` | 223/240hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 5/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 3` — (0,5-1,5) 4T +TURN | +1 EXTRA TURN |
| 130 | 9 | `combat` | 223/240hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 5/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 6` — (3,2-4,2) 3X ~34dmg | Dealt 5 dmg; KO'd DYNAMITE KID; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 131 | 9 | `combat` | 205/240hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [1]*RATTLER BANDIT 140/140hp (6/8) | `move 2` — (4,0-4,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 73 dmg |
| 132 | 9 | `combat` | 205/240hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [1]*RATTLER BANDIT 67/140hp (6/8) | `tmove 1 1` — (1,1-1,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 133 | 9 | `bounty_draft` | 205/240hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 10 (HP 205->240) |
| 134 | 10 | `combat` | 240/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 14` — (5,5-6,5) 5D +TURN | +1 EXTRA TURN |
| 135 | 10 | `combat` | 240/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 1 2` — [target 1] (4,4-5,4) 3X ~38dmg+3G FIRE:SNAP_SHOT | Targeted [1] RATTLER BANDIT; Cast SNAP SHOT; Dealt 120 dmg; Took 18 dmg |
| 136 | 10 | `combat` | 222/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 26/146hp (0/8) | `tmove 1 8` — (5,5-5,6) 3X ~38dmg | Cast DUST CLOAK; Dealt 94 dmg; Healed 18 HP; KO'd RATTLER BANDIT; Blocked 20 dmg |
| 137 | 10 | `combat` | 240/240hp +3shd 38atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 151/219hp (0/10) | `tmove 0 3` — (2,4-3,4) 3X ~38dmg | Dealt 38 dmg; Took 17 dmg (3 blocked) |
| 138 | 10 | `combat` | 223/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 113/219hp (3/10) | `move 7` — (5,5-6,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 82 dmg |
| 139 | 10 | `combat` | 223/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 31/219hp (3/10) | `tmove 0 3` — (3,5-3,6) 3X ~38dmg | Dealt 31 dmg; KO'd CANYON BRUTE; Cleared Lv 10 -> power_draft |
| 140 | 10 | `power_draft` | 223/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | (wave cleared) | `pick 1` — Drafted DESPERADO (T3 star) | Drafted DESPERADO (T3 star); Started Lv 11 (HP 223->240) |
| 141 | 11 | `combat` | 240/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 6` — (5,4-6,4) 3X ~38dmg+3S +3star | Dealt 38 dmg; Took 46 dmg |
| 142 | 11 | `combat` | 194/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 3/15) | [0]*BOUNTY HUNTER 150/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (8/9) | `tmove 0 2` — (1,2-1,3) 3S +3star | Took 19 dmg |
| 143 | 11 | `combat` | 175/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 6/15) | [0]*BOUNTY HUNTER 150/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (8/9) | `tmove 0 5` — (4,0-5,0) 3S +3star | Took 45 dmg |
| 144 | 11 | `combat` | 130/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 9/15) | [0]*BOUNTY HUNTER 150/188hp (0/9,7/9) · [1]DUST OUTLAW 140/140hp (8/9) | `move 0` — (1,2-2,2) 5D +TURN | +1 EXTRA TURN |
| 145 | 11 | `combat` | 130/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 9/15) | [0]*BOUNTY HUNTER 150/188hp (0/9,7/9) · [1]DUST OUTLAW 140/140hp (8/9) | `tmove 0 1` — (3,5-4,5) 3X ~38dmg | Dealt 38 dmg; Enemy cast BOUNTY HUNTER: TONIC SWIG, DUST OUTLAW: SIX-SHOOTER; Took 20 dmg; Enemy healed 28 HP |
| 146 | 11 | `combat` | 110/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 9/15) | [0]*BOUNTY HUNTER 140/188hp (3/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 3` — (1,5-1,6) 3X ~38dmg+3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Dealt 99 dmg; Healed 37 HP; +1 EXTRA TURN |
| 147 | 11 | `combat` | 147/240hp +23shd 38atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 9/15) | [0]*BOUNTY HUNTER 41/188hp (3/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 3` — (2,7-3,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 41 dmg; KO'd BOUNTY HUNTER |
| 148 | 11 | `combat` | 147/240hp +23shd 38atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 9/15) | [1]*DUST OUTLAW 140/140hp (3/9) | `move 5` — (4,4-4,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 149 | 11 | `combat` | 147/240hp +23shd 38atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 9/15) | [1]*DUST OUTLAW 140/140hp (3/9) | `move 4` — (5,4-6,4) 4C +TURN +4cactus | Cast SNAP SHOT, DUST CLOAK; Dealt 82 dmg; Healed 37 HP; +1 EXTRA TURN |
| 150 | 11 | `combat` | 184/240hp +46shd 38atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 1/6), [2]DESPERADO(T3 9/15) | [1]*DUST OUTLAW 58/140hp (3/9) | `tmove 1 7` — (5,4-5,5) 5D +TURN | Cast DESPERADO; Dealt 58 dmg; KO'd DUST OUTLAW; Cleared Lv 11 -> bounty_draft |
| 151 | 11 | `bounty_draft` | 184/240hp +46shd 38atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 4/6), [2]DESPERADO(T3 0/15) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 12 (HP 184->240) |
| 152 | 12 | `combat` | 240/240hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `move 2` — (2,2-2,3) 3G+3T +3gold | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 52 dmg |
| 153 | 12 | `combat` | 188/240hp 40atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (6/8) | `move 7` — (5,4-6,4) 3S +3star | (5,4-6,4) 3S +3star |
| 154 | 12 | `combat` | 188/240hp 40atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 3/15) | [0]*CANYON BRUTE 237/237hp (3/10) · [1]DYNAMITE KID 165/165hp (6/8) | `tmove 1 5` — [target 1] (1,3-1,4) 4G +TURN +4gold | Targeted [1] DYNAMITE KID; +1 EXTRA TURN |
| 155 | 12 | `combat` | 188/240hp 40atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 3/15) | [0]CANYON BRUTE 237/237hp (3/10) · [1]*DYNAMITE KID 165/165hp (6/8) | `tmove 1 6` — (1,6-1,7) 5T +TURN | +1 EXTRA TURN |
| 156 | 12 | `combat` | 188/240hp 40atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 3/15) | [0]CANYON BRUTE 237/237hp (3/10) · [1]*DYNAMITE KID 165/165hp (6/8) | `tmove 1 1` — (0,2-0,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 96 dmg; Took 20 dmg |
| 157 | 12 | `combat` | 168/240hp 40atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 3/15) | [0]CANYON BRUTE 237/237hp (3/10) · [1]*DYNAMITE KID 69/165hp (6/8) | `tmove 1 9` — (6,4-6,5) 3X ~40dmg | Dealt 40 dmg; Enemy cast DYNAMITE KID: TNT TOSS; Took 49 dmg |
| 158 | 12 | `combat` | 119/240hp 40atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 3/15) | [0]CANYON BRUTE 237/237hp (3/10) · [1]*DYNAMITE KID 29/165hp (3/8) | `tmove 1 0` — (0,2-1,2) 3S +3star | Took 20 dmg |
| 159 | 12 | `combat` | 99/240hp 40atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 9/15) | [0]CANYON BRUTE 237/237hp (3/10) · [1]*DYNAMITE KID 29/165hp (3/8) | `tmove 1 8` — (3,3-3,4) 3D+3S +3star | Took 20 dmg |
| 160 | 12 | `combat` | 79/240hp 40atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 12/15) | [0]CANYON BRUTE 237/237hp (3/10) · [1]*DYNAMITE KID 29/165hp (3/8) | `tmove 1 1` — (2,0-3,0) 3S FIRE:DESPERADO | Cast DESPERADO; Dealt 29 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 161 | 12 | `combat` | 79/240hp 40atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 0/15) | [0]*CANYON BRUTE 237/237hp (3/10) | `move 1` — (3,1-4,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 96 dmg; Took 21 dmg |
| 162 | 12 | `combat` | 58/240hp 40atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 0/15) | [0]*CANYON BRUTE 141/237hp (3/10) | `tmove 0 4` — (4,0-4,1) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 42 HP |
| 163 | 12 | `combat` | 100/240hp +26shd 40atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]*CANYON BRUTE 141/237hp (6/10) | `move 3` — (1,5-2,5) 4D +TURN | +1 EXTRA TURN |
| 164 | 12 | `combat` | 100/240hp +26shd 40atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]*CANYON BRUTE 141/237hp (6/10) | `move 0` — (1,1-1,2) 3C +3cactus | (1,1-1,2) 3C +3cactus |
| 165 | 12 | `combat` | 100/240hp +26shd 40atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 0/15) | [0]*CANYON BRUTE 141/237hp (6/10) | `move 2` — (5,5-6,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 42 HP; Blocked 21 dmg |
| 166 | 12 | `combat` | 142/240hp +31shd 40atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]*CANYON BRUTE 141/237hp (6/10) | `move 6` — (5,6-5,7) 4T +TURN | +1 EXTRA TURN |
| 167 | 12 | `combat` | 142/240hp +31shd 40atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]*CANYON BRUTE 141/237hp (6/10) | `move 3` — (2,4-2,5) 3G +3gold | Blocked 21 dmg |
| 168 | 12 | `combat` | 142/240hp +10shd 40atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]*CANYON BRUTE 141/237hp (6/10) | `move 3` — (2,3-2,4) 3S +3star | (2,3-2,4) 3S +3star |
| 169 | 12 | `combat` | 142/240hp +10shd 40atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 3/15) | [0]*CANYON BRUTE 141/237hp (6/10) | `move 1` — (0,4-1,4) 3C +3cactus | (0,4-1,4) 3C +3cactus |
| 170 | 12 | `combat` | 142/240hp +10shd 40atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 3/15) | [0]*CANYON BRUTE 141/237hp (6/10) | `move 4` — (2,2-3,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 96 dmg; Took 11 dmg (10 blocked) |
| 171 | 12 | `combat` | 131/240hp 40atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 3/15) | [0]*CANYON BRUTE 45/237hp (6/10) | `move 2` — (2,2-2,3) 3S+3C FIRE:DUST_CLOAK +3star | Cast DUST CLOAK; Healed 42 HP; Blocked 21 dmg |
| 172 | 12 | `combat` | 173/240hp +5shd 40atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 6/15) | [0]*CANYON BRUTE 45/237hp (6/10) | `move 1` — (1,2-2,2) 3D+3T | (1,2-2,2) 3D+3T |
| 173 | 12 | `combat` | 173/240hp +5shd 40atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 6/15) | [0]*CANYON BRUTE 45/237hp (6/10) | `tmove 0 2` — (5,6-6,6) 3X ~40dmg | Dealt 40 dmg |
| 174 | 12 | `combat` | 173/240hp +5shd 40atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 6/15) | [0]*CANYON BRUTE 5/237hp (9/10) | `tmove 0 1` — (0,5-0,6) 3X ~40dmg | Dealt 5 dmg; KO'd CANYON BRUTE; Cleared Lv 12 -> bounty_draft |
| 175 | 12 | `bounty_draft` | 173/240hp +5shd 40atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 6/15) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 13 (HP 173->268) |
| 176 | 13 | `combat` | 268/270hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 8` — (5,4-6,4) 5S +TURN +5star | +1 EXTRA TURN |
| 177 | 13 | `combat` | 268/270hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 5/15) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 0` — (0,0-1,0) 3T | (0,0-1,0) 3T |
| 178 | 13 | `combat` | 268/270hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 5/15) | [0]*BOUNTY HUNTER 203/203hp (0/9,3/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 5` — (3,3-4,3) 3X ~40dmg | Dealt 40 dmg; Took 19 dmg |
| 179 | 13 | `combat` | 249/270hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 5/15) | [0]*BOUNTY HUNTER 163/203hp (3/9,7/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 7` — (5,3-5,4) 3S +3star | Enemy cast BOUNTY HUNTER: TONIC SWIG; Enemy healed 28 HP |
| 180 | 13 | `combat` | 249/270hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 8/15) | [0]*BOUNTY HUNTER 191/203hp (3/9,0/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 2` — (2,6-3,6) 4D +TURN | +1 EXTRA TURN |
| 181 | 13 | `combat` | 249/270hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 8/15) | [0]*BOUNTY HUNTER 191/203hp (3/9,0/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 0` — (0,6-0,7) 3X ~40dmg | Dealt 40 dmg |
| 182 | 13 | `combat` | 249/270hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 8/15) | [0]*BOUNTY HUNTER 151/203hp (3/9,3/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 0` — (4,2-4,3) 3C +3cactus | Took 19 dmg |
| 183 | 13 | `combat` | 230/270hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 8/15) | [0]*BOUNTY HUNTER 151/203hp (3/9,3/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 6` — (6,5-6,6) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 40 HP |
| 184 | 13 | `combat` | 270/270hp +26shd 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 8/15) | [0]*BOUNTY HUNTER 151/203hp (6/9,3/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 2` — (1,6-2,6) 3S +3star | Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 185 | 13 | `combat` | 270/270hp +6shd 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 11/15) | [0]*BOUNTY HUNTER 151/203hp (6/9,6/9) · [1]RATTLER BANDIT 164/164hp (6/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 6` — (2,4-3,4) 3C +3cactus | Took 13 dmg (6 blocked) |
| 186 | 13 | `combat` | 257/270hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 11/15) | [0]*BOUNTY HUNTER 151/203hp (6/9,6/9) · [1]RATTLER BANDIT 164/164hp (6/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 0` — (0,6-0,7) 3T | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 187 | 13 | `combat` | 239/270hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 11/15) | [0]*BOUNTY HUNTER 151/203hp (6/9,6/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 6` — (6,2-6,3) 3G +3gold | Enemy cast BOUNTY HUNTER: TONIC SWIG; Enemy healed 28 HP |
| 188 | 13 | `combat` | 239/270hp 40atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 11/15) | [0]*BOUNTY HUNTER 179/203hp (6/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 1` — (2,2-3,2) 3X ~40dmg | Dealt 40 dmg |
| 189 | 13 | `combat` | 239/270hp 40atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 11/15) | [0]*BOUNTY HUNTER 139/203hp (6/9,3/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 0 4` — (3,1-3,2) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 96 dmg; +1 EXTRA TURN |
| 190 | 13 | `combat` | 239/270hp 40atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 11/15) | [0]*BOUNTY HUNTER 43/203hp (6/9,3/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 0 7` — (5,4-5,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 31 HP; Enemy cast BOUNTY HUNTER: SNIPE; Blocked 26 dmg |
| 191 | 13 | `combat` | 270/270hp 40atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 11/15) | [0]*BOUNTY HUNTER 43/203hp (0/9,3/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 0 7` — (4,3-5,3) 4D +TURN | +1 EXTRA TURN |
| 192 | 13 | `combat` | 270/270hp 40atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 14/15) | [0]*BOUNTY HUNTER 43/203hp (0/9,3/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 0 3` — (1,4-2,4) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 43 dmg; KO'd BOUNTY HUNTER; +1 EXTRA TURN |
| 193 | 13 | `combat` | 270/270hp 40atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 14/15) | [1]*RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 1 4` — (1,3-1,4) 4S +TURN FIRE:DESPERADO | Cast DESPERADO; Dealt 128 dmg; +1 EXTRA TURN |
| 194 | 13 | `combat` | 270/270hp 40atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 3/15) | [1]*RATTLER BANDIT 36/164hp (0/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 1 11` — (5,4-5,5) 3G+3T FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 36 dmg; KO'd RATTLER BANDIT; Took 18 dmg |
| 195 | 13 | `combat` | 252/270hp 40atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 3/15) | [2]*DUST OUTLAW 151/151hp (6/9) | `tmove 2 0` — (0,4-1,4) 3X ~40dmg | Dealt 40 dmg; Took 18 dmg |
| 196 | 13 | `combat` | 234/270hp 40atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 3/15) | [2]*DUST OUTLAW 111/151hp (6/9) | `move 0` — (0,1-1,1) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 36 HP |
| 197 | 13 | `combat` | 270/270hp +26shd 40atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 3/15) | [2]*DUST OUTLAW 111/151hp (6/9) | `move 2` — (1,2-1,3) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 111 dmg; KO'd DUST OUTLAW; Cleared Lv 13 -> bounty_draft |
| 198 | 13 | `bounty_draft` | 270/270hp +26shd 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 6/15) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 14 (HP 270->270) |
| 199 | 14 | `combat` | 270/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 0` — (0,2-1,2) 4S +TURN +4star | +1 EXTRA TURN |
| 200 | 14 | `combat` | 270/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 4/15) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 2 1` — [target 2] (0,2-0,3) 3X ~42dmg | Targeted [2] DYNAMITE KID; Dealt 42 dmg |
| 201 | 14 | `combat` | 270/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 4/15) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]*DYNAMITE KID 135/177hp (0/8) | `tmove 2 3` — (3,4-3,5) 3S +3star | Took 63 dmg |
| 202 | 14 | `combat` | 207/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 10/15) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,7/9) · [2]*DYNAMITE KID 135/177hp (3/8) | `tmove 2 5` — (3,3-3,4) 5D +TURN | +1 EXTRA TURN |
| 203 | 14 | `combat` | 207/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 10/15) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,7/9) · [2]*DYNAMITE KID 135/177hp (3/8) | `tmove 2 2` — (3,2-3,3) 3X ~42dmg | Dealt 42 dmg; Enemy cast BOUNTY HUNTER: TONIC SWIG |
| 204 | 14 | `combat` | 207/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 10/15) | [0]CANYON BRUTE 255/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]*DYNAMITE KID 93/177hp (3/8) | `tmove 2 4` — (5,4-5,5) 3C +3cactus | (5,4-5,5) 3C +3cactus |
| 205 | 14 | `combat` | 207/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 10/15) | [0]CANYON BRUTE 255/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]*DYNAMITE KID 93/177hp (3/8) | `move 2` — (1,5-2,5) 4S +TURN +4star | +1 EXTRA TURN |
| 206 | 14 | `combat` | 207/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 14/15) | [0]CANYON BRUTE 255/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]*DYNAMITE KID 93/177hp (3/8) | `tmove 2 5` — (3,2-4,2) 3S FIRE:DESPERADO | Cast DESPERADO; Dealt 93 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 207 | 14 | `combat` | 207/270hp 42atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 6/6), [2]DESPERADO(T3 2/15) | [0]*CANYON BRUTE 255/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) | `tmove 0 5` — (4,5-5,5) 3X ~42dmg | Cast DUST CLOAK; Dealt 42 dmg; Healed 52 HP; Enemy cast CANYON BRUTE: HEAVY BLAST; Blocked 28 dmg |
| 208 | 14 | `combat` | 259/270hp +1shd 42atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]*CANYON BRUTE 213/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) | `move 8` — (4,5-5,5) 3S +3star | Enemy cast BOUNTY HUNTER: TONIC SWIG |
| 209 | 14 | `combat` | 259/270hp +1shd 42atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 3/15) | [0]*CANYON BRUTE 213/255hp (5/10) · [1]BOUNTY HUNTER 210/210hp (7/9,0/9) | `tmove 0 0` — (0,3-1,3) 3T | Dealt 73 dmg; +1 EXTRA TURN |
| 210 | 14 | `combat` | 259/270hp +1shd 42atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 3/15) | [0]*CANYON BRUTE 140/255hp (5/10) · [1]BOUNTY HUNTER 210/210hp (7/9,0/9) | `tmove 0 3` — (2,4-2,5) 5C +TURN +5cactus | +1 EXTRA TURN |
| 211 | 14 | `combat` | 259/270hp +1shd 42atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 5/6), [2]DESPERADO(T3 3/15) | [0]*CANYON BRUTE 140/255hp (5/10) · [1]BOUNTY HUNTER 210/210hp (7/9,0/9) | `tmove 0 5` — (2,6-3,6) 4T +TURN | +1 EXTRA TURN |
| 212 | 14 | `combat` | 259/270hp +1shd 42atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 5/6), [2]DESPERADO(T3 3/15) | [0]*CANYON BRUTE 140/255hp (5/10) · [1]BOUNTY HUNTER 210/210hp (7/9,0/9) | `tmove 0 2` — (2,5-2,6) 4S +TURN +4star | +1 EXTRA TURN |
| 213 | 14 | `combat` | 259/270hp +1shd 42atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 5/6), [2]DESPERADO(T3 7/15) | [0]*CANYON BRUTE 140/255hp (5/10) · [1]BOUNTY HUNTER 210/210hp (7/9,0/9) | `tmove 0 0` — (2,3-3,3) 3D | (2,3-3,3) 3D |
| 214 | 14 | `combat` | 259/270hp +1shd 42atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 5/6), [2]DESPERADO(T3 7/15) | [0]*CANYON BRUTE 140/255hp (8/10) · [1]BOUNTY HUNTER 210/210hp (7/9,0/9) | `tmove 0 0` — (1,4-2,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 11 HP; Blocked 22 dmg |
| 215 | 14 | `combat` | 270/270hp +8shd 42atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 2/6), [2]DESPERADO(T3 7/15) | [0]*CANYON BRUTE 140/255hp (8/10) · [1]BOUNTY HUNTER 210/210hp (7/9,0/9) | `tmove 0 11` — (3,5-3,6) 3D | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 20 dmg (8 blocked) |
| 216 | 14 | `combat` | 250/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 5/15) | [0]*CANYON BRUTE 140/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (7/9,3/9) | `tmove 0 2` — (1,6-1,7) 3X ~42dmg | Dealt 42 dmg |
| 217 | 14 | `combat` | 250/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 5/15) | [0]*CANYON BRUTE 98/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (7/9,3/9) | `tmove 0 1` — (0,5-0,6) 3S +3star | (0,5-0,6) 3S +3star |
| 218 | 14 | `combat` | 250/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 8/15) | [0]*CANYON BRUTE 98/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (7/9,3/9) | `tmove 0 0` — (0,4-1,4) 3X ~42dmg+3G +3gold | Dealt 42 dmg |
| 219 | 14 | `combat` | 250/270hp 42atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 8/15) | [0]*CANYON BRUTE 56/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (7/9,3/9) | `tmove 0 5` — (3,2-4,2) 4S +TURN +4star | +1 EXTRA TURN |
| 220 | 14 | `combat` | 250/270hp 42atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 12/15) | [0]*CANYON BRUTE 56/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (7/9,3/9) | `tmove 0 5` — (3,4-4,4) 3X ~42dmg | Dealt 42 dmg |
| 221 | 14 | `combat` | 250/270hp 42atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 12/15) | [0]*CANYON BRUTE 14/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (7/9,3/9) | `tmove 0 3` — (2,5-2,6) 4D +TURN | +1 EXTRA TURN |
| 222 | 14 | `combat` | 250/270hp 42atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 12/15) | [0]*CANYON BRUTE 14/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (7/9,3/9) | `tmove 0 7` — (4,3-5,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 14 dmg; KO'd CANYON BRUTE; Enemy cast BOUNTY HUNTER: SNIPE; Took 74 dmg |
| 223 | 14 | `combat` | 176/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 12/15) | [1]*BOUNTY HUNTER 210/210hp (0/9,7/9) | `tmove 1 3` — (0,5-1,5) 3S FIRE:DESPERADO | Cast DESPERADO; Dealt 207 dmg; +1 EXTRA TURN |
| 224 | 14 | `combat` | 176/270hp 42atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 0/15) | [1]*BOUNTY HUNTER 3/210hp (0/9,7/9) | `tmove 1 3` — (1,3-1,4) 5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 3 dmg; KO'd BOUNTY HUNTER; Cleared Lv 14 -> bounty_draft |
| 225 | 14 | `bounty_draft` | 176/270hp 42atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 0/15) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 15 (HP 176->244) |
| 226 | 15 | `combat` | 244/270hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 6` — (4,2-4,3) 5T +TURN | +1 EXTRA TURN |
| 227 | 15 | `combat` | 244/270hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 0` — [target 1] (0,2-0,3) 3T | Targeted [1] DYNAMITE KID; (0,2-0,3) 3T |
| 228 | 15 | `combat` | 244/270hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 0/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,0/10) · [1]*DYNAMITE KID 183/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 1` — (4,2-5,2) 3S +3star | (4,2-5,2) 3S +3star |
| 229 | 15 | `combat` | 244/270hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 3/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (7/9,3/10) · [1]*DYNAMITE KID 183/183hp (7/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 5` — (3,5-4,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 230 | 15 | `combat` | 244/270hp 44atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 3/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (7/9,3/10) · [1]*DYNAMITE KID 183/183hp (7/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 7` — (2,0-3,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 127 dmg; Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY, DYNAMITE KID: TNT TOSS; Took 59 dmg |
| 231 | 15 | `combat` | 185/270hp 44atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 3/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,3/10) · [1]*DYNAMITE KID 56/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 2` — (1,5-2,5) 4S +TURN +4star | +1 EXTRA TURN |
| 232 | 15 | `combat` | 185/270hp 44atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 7/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,3/10) · [1]*DYNAMITE KID 56/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 5` — (4,2-4,3) 3X ~44dmg+3S +3star | Dealt 44 dmg; Took 23 dmg |
| 233 | 15 | `combat` | 162/270hp 44atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 10/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,3/10) · [1]*DYNAMITE KID 12/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 1` — (1,4-1,5) 4T +TURN | +1 EXTRA TURN |
| 234 | 15 | `combat` | 162/270hp 44atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 10/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,3/10) · [1]*DYNAMITE KID 12/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 0` — (1,5-2,5) 3X ~44dmg | Dealt 12 dmg; KO'd DYNAMITE KID; Took 24 dmg |
| 235 | 15 | `combat` | 138/270hp 44atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 10/15) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,3/10) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 2 3` — [target 2] (3,3-4,3) 3S +3star | Targeted [2] RATTLER BANDIT; (3,3-4,3) 3S +3star |
| 236 | 15 | `combat` | 138/270hp 44atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 13/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (7/9,3/10) · [2]*RATTLER BANDIT 176/176hp (3/8) | `tmove 2 0` — (0,5-1,5) 3D+3S FIRE:DESPERADO | Cast DESPERADO; Dealt 169 dmg; +1 EXTRA TURN |
| 237 | 15 | `combat` | 138/270hp 44atk · [0]SNAP SHOT(T1 6/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 1/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (7/9,3/10) · [2]*RATTLER BANDIT 7/176hp (3/8) | `tmove 2 2` — (2,3-3,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 7 dmg; KO'd RATTLER BANDIT; Enemy cast EL DIABLO - BANDIT BOSS: DIABLO CURSE; Took 22 dmg |
| 238 | 15 | `combat` | 116/270hp 44atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]DESPERADO(T3 1/15) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (7/9,0/10) | `tmove 0 4` — (5,2-6,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 57 HP; Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY; Took 2 dmg (32 blocked) |
| 239 | 15 | `combat` | 171/270hp 44atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 1/15) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,3/10) | `tmove 0 2` — (2,5-3,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 127 dmg; Took 29 dmg |
| 240 | 15 | `combat` | 142/270hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 1/15) | [0]*EL DIABLO - BANDIT BOSS 379/506hp (0/9,7/10) | `tmove 0 8` — (4,3-4,4) 3X ~44dmg | Dealt 44 dmg |
| 241 | 15 | `combat` | 142/270hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 1/15) | [0]*EL DIABLO - BANDIT BOSS 335/506hp (3/9,7/10) | `tmove 0 1` — (2,4-3,4) 3S +3star | Dealt 62 dmg; +1 EXTRA TURN |
| 242 | 15 | `combat` | 142/270hp 44atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 4/15) | [0]*EL DIABLO - BANDIT BOSS 273/506hp (3/9,7/10) | `move 4` — (4,5-5,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 127 dmg; Took 29 dmg |
| 243 | 15 | `combat` | 113/270hp 44atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 4/15) | [0]*EL DIABLO - BANDIT BOSS 146/506hp (3/9,7/10) | `tmove 0 4` — (3,1-4,1) 3S +3star | (3,1-4,1) 3S +3star |
| 244 | 15 | `combat` | 113/270hp 44atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 7/15) | [0]*EL DIABLO - BANDIT BOSS 146/506hp (6/9,7/10) | `move 0` — (0,2-0,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 127 dmg; Enemy cast EL DIABLO - BANDIT BOSS: DIABLO CURSE; Took 22 dmg; Enemy healed 32 HP |
| 245 | 15 | `combat` | 91/270hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 7/15) | [0]*EL DIABLO - BANDIT BOSS 51/506hp (6/9,0/10) | `tmove 0 1` — (0,4-1,4) 3D | +1 EXTRA TURN |
| 246 | 15 | `combat` | 91/270hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 11/15) | [0]*EL DIABLO - BANDIT BOSS 51/506hp (6/9,0/10) | `tmove 0 3` — (1,6-2,6) 3S +3star | (1,6-2,6) 3S +3star |
| 247 | 15 | `combat` | 91/270hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 14/15) | [0]*EL DIABLO - BANDIT BOSS 51/506hp (6/9,0/10) | `tmove 0 1` — (2,4-2,5) 3X ~44dmg+3T | Dealt 44 dmg |
| 248 | 15 | `combat` | 91/270hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DESPERADO(T3 14/15) | [0]*EL DIABLO - BANDIT BOSS 7/506hp (6/9,3/10) | `tmove 0 3` — (2,0-2,1) 3X ~44dmg+3T | Dealt 7 dmg; KO'd EL DIABLO - BANDIT BOSS; Cleared Lv 15 -> VICTORY! |

<details>
<summary>Board States & Raw JSON Replies by Turn (248 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":0} -> move 0 | tok=954p(384c)+5o 514ms
  r0:SDXTGXCT r1:XXGCXTDC r2:XTTGGDTS r3:SDXXGSGG r4:STTCTTDC r5:TTXCGDSG r6:TGTXGSTD
#002 Lv01 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=816p(384c)+9o 504ms
  r0:TGSDTXCT r1:GSSTGTDC r2:SDXCXDTS r3:XTTXGSGG r4:SDXCTTDC r5:STTCGDSG r6:TGXXGSTD
#003 Lv01 T03 [combat] reply={"m":5} -> move 5 | tok=866p(384c)+5o 409ms
  r0:TCCSCSXT r1:GGDXTSSC r2:SSCXSTCS r3:XGCCGSDG r4:SDSGSDGC r5:SDXCCDDG r6:TGXXTSTD
#004 Lv01 T04 [combat] reply={"m":8} -> move 8 | tok=820p(384c)+5o 488ms
  r0:TCCSCXXT r1:GGDXTGSC r2:SSCXTSCS r3:XGCCGCDG r4:SDSGSDGC r5:SDXCCDDG r6:TGXXTSTD
#005 Lv01 T05 [combat] reply={"m":8} -> move 8 | tok=818p(384c)+5o 503ms
  r0:TCCSGTCD r1:GGDTCTST r2:SSCXTGSC r3:XGCCGSCS r4:SDSGSCDG r5:SDXCCDGC r6:TGXXTSTG
#006 Lv01 T06 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=827p(384c)+9o 466ms
  r0:TCCXSTSG r1:GGDSGTCX r2:SSCTCXSS r3:XGCXGGSC r4:SDSCGSCD r5:SDXGSDDT r6:TGXXTSTS
#007 Lv01 T07 [combat] reply={"m":4} -> move 4 | tok=840p(384c)+5o 391ms
  r0:TCCSTXSG r1:GGDXDTCX r2:SSCSCTCS r3:XGCTCXSC r4:SDSXSGCD r5:SDXGSDDT r6:TGXXTSTS
#008 Lv01 T08 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=825p(384c)+9o 442ms
  r0:TCCSTXGG r1:GGDXDTCX r2:SSCSCTGS r3:XGCTCXCS r4:SDSXSGSD r5:SDXGSDDT r6:TGXXTSTS
#009 Lv01 T08 [bounty_draft] reply={"p":1} -> pick 1 | tok=663p(384c)+5o 462ms
#010 Lv02 T01 [combat] reply={"m":8} -> move 8 | tok=869p(384c)+5o 516ms
  r0:DCXXSSCD r1:GDGCSCXX r2:DCXXCGXD r3:XGXSGGTD r4:DSTXTTXS r5:SGDTCTSS r6:DCGDDCGX
#011 Lv02 T02 [combat] reply={"m":4} -> move 4 | tok=868p(384c)+5o 493ms
  r0:DCGSDCCD r1:GDXXSSXX r2:DCGCSCXD r3:XGXXCGTD r4:DSXSGGXS r5:SGDXCTSS r6:DCGDDCGX
#012 Lv02 T03 [combat] reply={"m":4} -> move 4 | tok=816p(384c)+5o 383ms
  r0:GXGGDCCD r1:TTXGSSXX r2:DCTDSCXD r3:DDSDCGTD r4:GGTCGGXS r5:SGDSCTSS r6:DCGDDCGX
#013 Lv02 T04 [combat] reply={"m":1} -> move 1 | tok=816p(384c)+5o 400ms
  r0:SDGGDCCD r1:GXGGSSXX r2:DCXDSCGD r3:DDSDCGCD r4:GGTCGGTS r5:SGDSCTSS r6:DCGDDCGX
#014 Lv02 T04 [bounty_draft] reply={"p":0} -> pick 0 | tok=655p(384c)+5o 387ms
#015 Lv03 T01 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=828p(512c)+9o 501ms
  r0:SDSGTTDG r1:CXCGTDDS r2:DXXSCDGC r3:CCSGSCGT r4:GXDDGCSD r5:TDDSSDTG r6:GGXTTGTC
#016 Lv03 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=907p(512c)+9o 498ms
  r0:SGSXCTDG r1:CGSCTDDS r2:DCCTTDGC r3:CDXXCCGT r4:GCDDGCSD r5:TDDSSDTG r6:GGXTTGTC
#017 Lv03 T03 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=911p(512c)+9o 515ms
  r0:SGSXSTCG r1:CGSCGXDS r2:DCCTTGGC r3:CDXXCCGT r4:GCDDGSSD r5:TDDSSDTG r6:GGXTTGTC
#018 Lv03 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=921p(512c)+9o 460ms
  r0:SSTDXGCG r1:SSGSSTDS r2:CDTTGXGC r3:DCSXTGGT r4:GDSTGSSD r5:TCDSSDTG r6:GGXTTGTC
#019 Lv03 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=881p(384c)+9o 407ms
  r0:SSXSXSSG r1:SSXSTXCS r2:CDTDTGDC r3:DCGDSTGT r4:GDSTGSSD r5:TCDSSDTG r6:GGXTTGTC
#020 Lv03 T06 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=901p(384c)+9o 394ms
  r0:GXSSGSSG r1:GGDCTXCS r2:XSGDTGDC r3:XTGDSTGT r4:GDSTGSSD r5:TCDSSDTG r6:GGXTTGTC
#021 Lv03 T07 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=920p(384c)+9o 585ms
  r0:GXSGDDTG r1:GGCXTXCS r2:XSGGTGDC r3:XTGSSTGT r4:GDSTGSSD r5:TCDSSDTG r6:GGXTTGTC
#022 Lv03 T08 [combat] reply={"m":4} -> move 4 | tok=858p(384c)+5o 398ms
  r0:GXTGSGTG r1:GGDCGDCS r2:XSSTGXDC r3:XTCGDGGT r4:GDGXTSSD r5:TCDSSDTG r6:GGXTTGTC
#023 Lv03 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=797p(384c)+9o 513ms
  r0:GXTGTCDG r1:GGDCXGTS r2:XSSTXDCC r3:XTCDSXDT r4:GDGXTSSD r5:TCDSSDTG r6:GGXTTGTC
#024 Lv03 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=760p(384c)+9o 523ms
  r0:GXTTSXGG r1:GGDCDCTS r2:XSSTXDCC r3:XTCDCSDT r4:GDGXDSSD r5:TCDSSDTG r6:GGXTTGTC
#025 Lv03 T11 [combat] reply={"m":1} -> move 1 | tok=811p(384c)+5o 459ms
  r0:GXTTSTDC r1:GGDCDDSD r2:XSSTDCTS r3:XTCDCSDT r4:GDGXDTSD r5:TCDSSDTG r6:GGXTTGTC
#026 Lv03 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=747p(384c)+9o 389ms
  r0:GXTTDGST r1:GGDCSTSC r2:XSSTDCTS r3:XTCDCSDT r4:GDGXDTSD r5:TCDSSDTG r6:GGXTTGTC
#027 Lv03 T13 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=766p(384c)+9o 417ms
  r0:GXTTDGDT r1:GGDCSTDC r2:XSSTDCGT r3:XTCDCSXT r4:GDGXDSGD r5:TCDSSDSG r6:GGXTTGDC
#028 Lv03 T14 [combat] reply={"m":4} -> move 4 | tok=828p(384c)+5o 499ms
  r0:GXTDCXDT r1:GGDTDTDC r2:XSSCSSGT r3:XTCTDGXT r4:GDGDCTGD r5:TCDXDCDG r6:GGXTTGDC
#029 Lv03 T15 [combat] reply={"m":2} -> move 2 | tok=936p(384c)+5o 385ms
  r0:GXTDCXTT r1:GGDTDTTC r2:XSSCSSXT r3:XTCTDXCT r4:GDGDCTCD r5:TCDXDCSG r6:GGXTTGCC
#030 Lv03 T16 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=903p(384c)+9o 465ms
  r0:GXTDCXTC r1:GGDTDXTG r2:XSSCSSXX r3:XTCTDXCC r4:GDGDCTCD r5:TCDXDCSG r6:GGXTTGCC
#031 Lv03 T16 [bounty_draft] reply={"p":2} -> pick 2 | tok=661p(384c)+5o 548ms
#032 Lv04 T01 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=950p(384c)+9o 388ms
  r0:DXTXTDGD r1:DCGGDTCX r2:TXCCXSST r3:GXTSSDGS r4:XCCDCSCC r5:XCCSXXST r6:SSXCDSDS
#033 Lv04 T02 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=899p(384c)+9o 406ms
  r0:DGSSTDGD r1:DSTXDTCX r2:TDGGXSST r3:GSTSSDGS r4:XTCDCSCC r5:XXCSXXST r6:SSXCDSDS
#034 Lv04 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=821p(384c)+9o 481ms
  r0:GTSSTCDG r1:DGSXDDGD r2:DSTGXTCX r3:TDGSSDGT r4:GSTDCSCC r5:XTCSXXST r6:SSCCDSDS
#035 Lv04 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=828p(384c)+9o 390ms
  r0:GTSDXGXC r1:DGSXTCGG r2:DSTGXTCX r3:TDGSSDGT r4:GSTDCSCC r5:XTCSXXST r6:SSCCDSDS
#036 Lv04 T05 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=863p(384c)+9o 507ms
  r0:GTDTGGDT r1:DGSDDGCT r2:DSSGXCCG r3:TDGSSDGT r4:GSTDCSCC r5:XTCSXXST r6:SSCCDSDS
#037 Lv04 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=1019p(384c)+9o 486ms
  r0:GTSTTCGT r1:DGTGTGTT r2:DSTTDGDG r3:TDSGGSXT r4:GSGSDCDG r5:XTTDSGDT r6:SSCSXGXS
#038 Lv04 T07 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=882p(384c)+9o 500ms
  r0:GSTDCCGT r1:DGCGTGTT r2:DSXTDGDG r3:TDSGGSXT r4:GSGSDCDG r5:XTTDSGDT r6:SSCSXGXS
#039 Lv04 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=901p(384c)+9o 402ms
  r0:GSDCGCXT r1:DSSXCGXT r2:DGTDTGSG r3:TSCGDSGT r4:GDXTDCTG r5:XTTDSGXT r6:SSCSXGXS
#040 Lv04 T09 [combat] reply={"m":9} -> move 9 | tok=900p(384c)+5o 495ms
  r0:GSDCDDXT r1:DSSXGDXT r2:DGTDDTSG r3:TSCGSSGT r4:GDXTTCTG r5:XTTSTGXT r6:SSCSXGXS
#041 Lv04 T10 [combat] reply={"m":2} -> move 2 | tok=797p(384c)+5o 482ms
  r0:GCXCXDXT r1:DSDCDDXT r2:DSSXGTSG r3:TGTDDSGT r4:GSCGSCTG r5:XDXSTGXT r6:SSCSXGXS
#042 Lv04 T11 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=869p(384c)+9o 426ms
  r0:GGXCXDXT r1:DSDSDDXT r2:DDSXGTSG r3:TCTCDSGT r4:GGCCGCTG r5:XDXXTGXT r6:SSCDXGXS
#043 Lv04 T12 [combat] reply={"m":1} -> move 1 | tok=857p(384c)+5o 459ms
  r0:XCDTCDXT r1:GCGCXDXT r2:TSCSDTSG r3:TCSSGSGT r4:GGTCDCTG r5:XDCCGGXT r6:SSCDTGXS
#044 Lv04 T13 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=873p(384c)+9o 446ms
  r0:XGDTCDXT r1:GSGCXDXT r2:TTSSDTSG r3:TTSSGSGT r4:GGTCDCTG r5:XDCCGGXT r6:SSCDTGXS
#045 Lv04 T14 [combat] reply={"m":7} -> move 7 | tok=887p(384c)+5o 487ms
  r0:XGDTCTCT r1:GSGCCTXT r2:TTSSTCSG r3:TTSSGSGT r4:GGTCDCTG r5:XDCCGGXT r6:SSCDTGXS
#046 Lv04 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=882p(384c)+9o 504ms
  r0:XGGCSCCS r1:GSDSXCCT r2:TTGTCTXG r3:TTSSTTSS r4:GGTCDCTG r5:XDCCGGXT r6:SSCDTGXS
#047 Lv04 T16 [combat] reply={"m":14} -> move 14 | tok=961p(384c)+5o 469ms
  r0:SXSXSCCS r1:XDDCXCCT r2:XCTTCTXG r3:TTSSTTSS r4:TTDTDCTG r5:GGDCGGXT r6:XDGDTGXS
#048 Lv04 T16 [bounty_draft] reply={"p":1} -> pick 1 | tok=656p(384c)+5o 399ms
#049 Lv05 T01 [combat] reply={"m":10} -> move 10 | tok=974p(384c)+5o 413ms
  r0:TDGTTSTC r1:GTCSDDCD r2:CXGTCCGG r3:XSXCTDDX r4:CSXTGTDT r5:DTTDTTSG r6:XDSTGCDG
#050 Lv05 T02 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=849p(384c)+9o 493ms
  r0:TGDXTSTC r1:GDGTTSCD r2:CTCSDDGG r3:XXGTCCDX r4:CSXCTDDT r5:DSXDGTSG r6:XDSTGCDG
#051 Lv05 T03 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=818p(384c)+9o 520ms
  r0:TGCXTSTC r1:GDSTTSXD r2:CTTSDGSG r3:XGDTCCTX r4:CSGCTDCT r5:DSCDGTSG r6:XDSTGCDG
#052 Lv05 T04 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=809p(384c)+9o 457ms
  r0:TCCTXTTC r1:GDCSTSXD r2:CTSXTSSG r3:XGDSDGTX r4:CSGTTDCT r5:DSCDGTSG r6:XDSTGCDG
#053 Lv05 T05 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=784p(384c)+9o 409ms
  r0:TCCSGXTC r1:GDCSXSXD r2:CTSXTSSG r3:XGDSDGTX r4:CSGTTDCT r5:DSCDGTSG r6:XDSTGCDG
#054 Lv05 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=809p(384c)+9o 486ms
  r0:TCXSDXTC r1:GDCTGSXD r2:CTCCXSSG r3:XGXCTGTX r4:CSGTTDCT r5:DSCDGTSG r6:XDSTGCDG
#055 Lv05 T07 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=794p(384c)+9o 403ms
  r0:TXSSGXTC r1:GDGTCSXD r2:CTSCGSSG r3:XGXCDGTX r4:CSGTGDCT r5:DSCDXGSG r6:XDSTGCDG
#056 Lv05 T08 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=844p(384c)+9o 512ms
  r0:SXSSGXTC r1:TXSTSSXD r2:GDGCXSSG r3:CXSCGDTX r4:CDGTCDCT r5:DTCDXGSG r6:XGDTGCDG
#057 Lv05 T09 [combat] reply={"m":0} -> move 0 | tok=800p(384c)+5o 465ms
  r0:SCGSGXTC r1:TCSTSSXD r2:GDGCXSSG r3:CCSCGDTX r4:CGGTCDCT r5:DTCDXGSG r6:XGDTGCDG
#058 Lv05 T10 [combat] reply={"m":0} -> move 0 | tok=793p(384c)+5o 395ms
  r0:SCSXGGTC r1:TCGTGXXD r2:GDGCXSSG r3:CCSCGDTX r4:CGGTCDCT r5:DTCDXGSG r6:XGDTGCDG
#059 Lv05 T11 [combat] reply={"m":1} -> move 1 | tok=858p(384c)+5o 406ms
  r0:STSTTDGC r1:TGGTGGTD r2:GCGCGSSG r3:CDSCDDTX r4:CGGTCDCT r5:DTCDXGSG r6:XGDTGCDG
#060 Lv05 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=801p(384c)+9o 417ms
  r0:STSXXTTC r1:TGGTTCDD r2:GCGCGSSG r3:CDSCDDTX r4:CGGTCDCT r5:DTCDXGSG r6:XGDTGCDG
#061 Lv05 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=736p(384c)+9o 480ms
  r0:TTCXTCXC r1:STSTXCDD r2:TCGCGSSG r3:CDSCDDTX r4:CGGTCDCT r5:DTCDXGSG r6:XGDTGCDG
#062 Lv05 T14 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=748p(384c)+9o 415ms
  r0:XTDXTCXC r1:XTCTXCDD r2:DCGCGSSG r3:CDSCDDTX r4:CGGTCDCT r5:DTCDXGSG r6:XGDTGCDG
#063 Lv05 T15 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=733p(384c)+9o 491ms
  r0:XTSGXCCD r1:XTDXTTXC r2:DCTCTSSG r3:CDSXXSTX r4:CGGTCDCT r5:DTCDXGSG r6:XGDTGCDG
#064 Lv05 T16 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=723p(384c)+9o 482ms
  r0:XSTDXGDG r1:XGSGTTXD r2:DGDXTSSG r3:CDSXXSTX r4:CGGTCDCT r5:DTCDXGSG r6:XGDTGCDG
#065 Lv05 T16 [power_draft] reply={"p":1} -> pick 1 | tok=694p(384c)+5o 486ms
#066 Lv06 T01 [combat] reply={"m":0} -> move 0 | tok=919p(384c)+5o 395ms
  r0:GCTCXDSG r1:GCDGGSXS r2:SGDTDTGD r3:SSCGXCXG r4:TDXCCDGD r5:SXXCDDXD r6:SDSDXSSG
#067 Lv06 T02 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=922p(384c)+9o 436ms
  r0:GCTDGSCS r1:GCDCXDXG r2:SGDGGDGD r3:SSCTDTXG r4:TDXGXCGD r5:SXXCCDXD r6:SDSCXSSG
#068 Lv06 T03 [combat] reply={"m":1} -> move 1 | tok=948p(384c)+5o 485ms
  r0:GCTDCTXS r1:GCDCGCCG r2:SGDGGDGD r3:SSCTTSXG r4:TDXGXCGD r5:SXXCCDXD r6:SDSCXSSG
#069 Lv06 T04 [combat] reply={"m":9} -> move 9 | tok=918p(384c)+5o 473ms
  r0:GCTSTGSS r1:GCDDGTXG r2:SGDGGDGD r3:SSCTTSXG r4:TDXGXCGD r5:SXXCCDXD r6:SDSCXSSG
#070 Lv06 T05 [combat] reply={"m":12} -> move 12 | tok=1011p(384c)+5o 398ms
  r0:GDCTSTSS r1:GCTXTGXG r2:SCDSGTGD r3:SGDDGDXG r4:TSCGTSGD r5:SDXTGDXD r6:SDSCXSSG
#071 Lv06 T06 [combat] reply={"m":14} -> move 14 | tok=1021p(384c)+5o 549ms
  r0:DDCTSTSS r1:CCTXTGXG r2:GCDSGTGD r3:GGDDGDXG r4:TTCGTSGD r5:GDXTGDXD r6:GDSCXSSG
#072 Lv06 T07 [combat] reply={"m":2,"t":0} -> tmove 0 2 | tok=914p(384c)+9o 462ms
  r0:SDXDCCSS r1:DDCTCTXG r2:GCTXXGGD r3:GGDSSTXG r4:TTCTSSGD r5:GDXTTDXD r6:GDSCXSSG
#073 Lv06 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=928p(384c)+9o 392ms
  r0:SDXXTCDC r1:DDCDCTSS r2:GCTTCCTG r3:GGDSSTXD r4:TTCTSSGS r5:GDXTTDXG r6:GDSCXSSG
#074 Lv06 T09 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=838p(384c)+9o 393ms
  r0:SDSTGDTT r1:DDXXDCXG r2:GCCDTSDX r3:GGDSGXCS r4:TTCTSTXC r5:GDXTTDXG r6:GDSCXSSD
#075 Lv06 T10 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=824p(384c)+9o 419ms
  r0:SDSTDCDS r1:DDTSGGTG r2:GCCGSCDT r3:GGDXTTCX r4:TTCSGXSS r5:GDXTSTXC r6:GDSCXSSG
#076 Lv06 T11 [combat] reply={"m":2} -> move 2 | tok=980p(384c)+5o 465ms
  r0:STDCCDTC r1:DSCCGCSS r2:GDCGGTXG r3:GGDXXSXT r4:TTCGCCTX r5:GDXSDXDS r6:GDSCGTSG
#077 Lv06 T12 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=862p(384c)+9o 754ms
  r0:STDXDCTC r1:DSDCGDSS r2:GDCGGTXG r3:GGDXXSXT r4:TTCGCCTX r5:GDXSDXDS r6:GDSCGTSG
#078 Lv06 T13 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=862p(384c)+9o 462ms
  r0:STSXDCTC r1:DSSCGDSS r2:GCCGGTXG r3:GGDXXSXT r4:TTCGCCTX r5:GDXSDXDS r6:GDSCGTSG
#079 Lv06 T14 [combat] reply={"m":4} -> move 4 | tok=848p(384c)+5o 483ms
  r0:TSGGSCSD r1:DTDTCGTC r2:XSSXDCXG r3:SGSGXDST r4:DTDDGTTX r5:TDXSDXDS r6:GDSCGTSG
#080 Lv06 T15 [combat] reply={"m":0} -> move 0 | tok=850p(384c)+5o 503ms
  r0:DDXCSCSD r1:TTSXCGTC r2:DTDTDCXG r3:XCDXXDST r4:TTSGGTTX r5:TSXSDXDS r6:GGSCGTSG
#081 Lv06 T15 [bounty_draft] reply={"p":1} -> pick 1 | tok=690p(384c)+5o 512ms
#082 Lv07 T01 [combat] reply={"m":5} -> move 5 | tok=939p(384c)+5o 485ms
  r0:DTCGDDTX r1:SCTTCGXX r2:TDXTDTXD r3:SCGDCTTS r4:XGXSCDCC r5:GXGDDXXS r6:SCGCDTTX
#083 Lv07 T02 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=950p(384c)+9o 520ms
  r0:DTDGDDTX r1:SCTTCGXX r2:TDCTDTXD r3:SCSDCTTS r4:XXCSCDCC r5:GXTDDXXS r6:SCXCDTTX
#084 Lv07 T03 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=904p(384c)+9o 482ms
  r0:DTDGGTST r1:SCTTDDXT r2:TDCTXGSX r3:SCSDDTSD r4:XXCSCTTS r5:GXTDDXXS r6:SCXCCTTX
#085 Lv07 T04 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=955p(384c)+9o 504ms
  r0:XDXCDTST r1:DSDSGDXT r2:SXDGDGSX r3:STCTXTSD r4:XCSDDTTS r5:GDCSCXXS r6:SCTDDTTX
#086 Lv07 T05 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=851p(384c)+9o 498ms
  r0:DCGXTGDG r1:DSDCDSSG r2:SXDSGCGD r3:STCGDXGC r4:XCSTXCDX r5:GDCSCTTS r6:SCTDDGTS
#087 Lv07 T06 [combat] reply={"m":1} -> move 1 | tok=852p(384c)+5o 546ms
  r0:DCGXTGDG r1:DSDCDSTS r2:SXDSGCDX r3:STCGDXCC r4:XCSTXCGX r5:GDCSCTTS r6:SCTDDGTS
#088 Lv07 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=776p(384c)+9o 460ms
  r0:TCGXTXTX r1:CDDCDGDG r2:SXDSGSTS r3:DTCGDXDX r4:XCSTXCGX r5:GDCSCTTS r6:SCTDDGTS
#089 Lv07 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=771p(384c)+9o 443ms
  r0:TXCGTXTX r1:CCGXCGDG r2:SXTSGSTS r3:DTCGDXDX r4:XSGTXCGX r5:GDDSCTTS r6:SCTDDGTS
#090 Lv07 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=774p(384c)+9o 525ms
  r0:DCXGTXTX r1:TGSXCGDG r2:SDXGGSTS r3:DXTSDXDX r4:XTCGXCGX r5:GSGTCTTS r6:SCTSDGTS
#091 Lv07 T10 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=836p(384c)+9o 502ms
  r0:DCXTXXTX r1:TGSGTGDG r2:SSTSCSTS r3:DXTSDXDX r4:XTCGXCGX r5:GSGTCTTS r6:SCTSDGTS
#092 Lv07 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=826p(384c)+9o 487ms
  r0:CTCSXXTX r1:DCXTTGDG r2:TGTGCSTS r3:DXTSDXDX r4:XTCGXCGX r5:GSGTCTTS r6:SCTSDGTS
#093 Lv07 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=801p(384c)+9o 469ms
  r0:XXSTXXTX r1:DDTSXGDG r2:TGDGCSTS r3:DTDSDXDX r4:XTCGXCGX r5:GSGTCTTS r6:SCTSDGTS
#094 Lv07 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=813p(384c)+9o 516ms
  r0:GSCTXDDT r1:XXSSXGDG r2:TGTGCSTS r3:DTDSDXDX r4:XTCGXCGX r5:GSGTCTTS r6:SCTSDGTS
#095 Lv07 T14 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=866p(384c)+9o 486ms
  r0:GTTDXDXT r1:XXCTXGDG r2:TGTGCSXS r3:DTDSDXTX r4:XTCGXCGX r5:GSGTCTTS r6:SCTSDGTS
#096 Lv07 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=826p(384c)+9o 517ms
  r0:GTTDDTCC r1:XXCTXGDG r2:TGTGCSSD r3:DTDSDXTT r4:XTCGXCGG r5:GSGTCTTS r6:SCTSDGTS
#097 Lv07 T16 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=784p(384c)+9o 474ms
  r0:GXSDDTCC r1:XSCDXGDG r2:TSGGCSSD r3:DGDSDXTT r4:XXCGXCGG r5:GSGTCTTS r6:SCTSDGTS
#098 Lv07 T17 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=855p(384c)+9o 496ms
  r0:GCXCTTCC r1:XCTXDGDG r2:TTCTCSSD r3:DGDCSXTT r4:XXCGXCGG r5:GSGTCTTS r6:SCTSDGTS
#099 Lv07 T18 [combat] reply={"m":6} -> move 6 | tok=951p(384c)+5o 421ms
  r0:GSGGCSCC r1:GCXCDGDG r2:XCCXCSSD r3:DGDCSXTT r4:XXCGXCGG r5:GSGTCTTS r6:SCTSDGTS
#100 Lv07 T19 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=832p(384c)+9o 492ms
  r0:GCDTCSCC r1:GSGCDGDG r2:XCXTXSSD r3:DGDGSXTT r4:XXCGXCGG r5:GSGTCTTS r6:SCTSDGTS
#101 Lv07 T19 [bounty_draft] reply={"p":1} -> pick 1 | tok=689p(384c)+5o 479ms
#102 Lv08 T01 [combat] reply={"m":2} -> move 2 | tok=833p(512c)+5o 400ms
  r0:CTTGXCCS r1:GDSGTTSC r2:TTCCXSXD r3:CSGSCTXS r4:DDGTTCCS r5:SXSTTXGX r6:TDSCGSCT
#103 Lv08 T02 [combat] reply={"m":0} -> move 0 | tok=942p(384c)+5o 412ms
  r0:CTTGTCCS r1:GDSGSTCT r2:TTCCDCGC r3:CSGSTSDD r4:DDGTXCXD r5:SXSTTCCG r6:TDSCGSCT
#104 Lv08 T03 [combat] reply={"m":2} -> move 2 | tok=911p(384c)+5o 474ms
  r0:CGCDXCCS r1:GDCXGTCT r2:TTSGSDGC r3:CSGSTSDD r4:DDGTXCXD r5:SXSTTCCG r6:TDSCGSCT
#105 Lv08 T04 [combat] reply={"m":4} -> move 4 | tok=887p(384c)+5o 419ms
  r0:CGXGGTGX r1:GDCDXCCS r2:TTCXGTCT r3:CSGGTSGC r4:DDGTXCXD r5:SXSTTCCG r6:TDSCGSCT
#106 Lv08 T05 [combat] reply={"m":1} -> move 1 | tok=909p(384c)+5o 510ms
  r0:CGXXCSGX r1:GDCGGCGS r2:TTCDXSXT r3:CSGXGXGG r4:DDGGTTXD r5:SXSTXCCG r6:TDSCGSST
#107 Lv08 T06 [combat] reply={"m":6} -> move 6 | tok=1046p(384c)+5o 475ms
  r0:CGXTGCGX r1:GDCXGSGS r2:TTCGXGXT r3:CSGDGSGG r4:DDGGTTXD r5:SXSTXCCG r6:TDSCGSST
#108 Lv08 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=799p(384c)+9o 486ms
  r0:CGXDCCGX r1:GDCTSCGS r2:TTCXGSXT r3:CSGDCSGG r4:DDGGTTXD r5:SXSTXCCG r6:TDSCGSST
#109 Lv08 T08 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=942p(384c)+9o 412ms
  r0:CGXDXXSX r1:GDCTCCTS r2:TTCXSCCT r3:CSGDGSDG r4:DDGGCSSD r5:SXSTXCCG r6:TDSCGSST
#110 Lv08 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=866p(384c)+9o 490ms
  r0:CGXXGXSX r1:GDTCTDTS r2:TTCDSCCT r3:CSGDGSDG r4:DDGGCSSD r5:SXSTXCCG r6:TDSCGSST
#111 Lv08 T10 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=827p(384c)+9o 422ms
  r0:TDTCCGSX r1:CGSCTDTS r2:GDCDSCCT r3:CSGDGSDG r4:DDGGCSSD r5:SXSTXCCG r6:TDSCGSST
#112 Lv08 T11 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=853p(384c)+9o 476ms
  r0:TSXDDSCD r1:CDCGDXSX r2:GDXTTXTT r3:CSCGSSDG r4:DDGTCSSD r5:SXSTXCCG r6:TDSCGSST
#113 Lv08 T12 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=878p(384c)+9o 501ms
  r0:TSXSXTCD r1:CDCXDDCX r2:GDXTDCST r3:CSCCGGTG r4:DDGDSSDD r5:SXSGXXSG r6:TDSCGXST
#114 Lv08 T13 [combat] reply={"m":4} -> move 4 | tok=877p(384c)+5o 488ms
  r0:TSDTTDTD r1:CDCSSCGX r2:GDXTXTXT r3:CSCCDDTT r4:DDGDDCCD r5:SXSGXXCG r6:TDSCGXDT
#115 Lv08 T14 [combat] reply={"m":1} -> move 1 | tok=924p(384c)+5o 395ms
  r0:TXDTTGGX r1:CCDCTDTD r2:GSCTSSGX r3:SDXSXCXT r4:DSGTDCCD r5:SXSGXXCG r6:TDSCGXDT
#116 Lv08 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=930p(384c)+9o 495ms
  r0:CCXDTGGX r1:TXDTTDTD r2:GSDTSSGX r3:SDXSXCXT r4:DSGTDCCD r5:SXSGXXCG r6:TDSCGXDT
#117 Lv08 T16 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=890p(384c)+9o 526ms
  r0:CCTXSGGX r1:TXSTGDTD r2:GSTSGSGX r3:SDXSXCXT r4:DSGTDCCD r5:SXSGXXCG r6:TDSCGXDT
#118 Lv08 T17 [combat] reply={"m":6} -> move 6 | tok=860p(384c)+5o 474ms
  r0:SGXSDGGX r1:TDDSSDTD r2:GSSCGSGX r3:SDDCGCXT r4:DGSTDCCD r5:SXCGXXCG r6:TDXCGXDT
#119 Lv08 T18 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=873p(384c)+9o 502ms
  r0:SGXDTXSG r1:TDDSCDXX r2:GSSCDGGX r3:SDDCGSDT r4:DGSTDDTD r5:SXCGXSGG r6:TDXCGCDT
#120 Lv08 T18 [bounty_draft] reply={"p":2} -> pick 2 | tok=689p(384c)+5o 415ms
#121 Lv09 T01 [combat] reply={"m":6} -> move 6 | tok=889p(512c)+5o 479ms
  r0:TGXDCTTC r1:TTDXSDGD r2:DSGCCXCC r3:CDTDTDCG r4:STSSGSDX r5:XTTGDDGC r6:XCCTDCGG
#122 Lv09 T02 [combat] reply={"m":5} -> move 5 | tok=852p(384c)+5o 492ms
  r0:TGXXDTTC r1:TTDDCGGD r2:DSGXSDSC r3:CDTDTTCG r4:STSSGDSX r5:XTTGDXGC r6:XCCTDCGG
#123 Lv09 T03 [combat] reply={"m":6} -> move 6 | tok=918p(384c)+5o 422ms
  r0:TGXTSTTC r1:TSXXSGGD r2:DTDDTDSC r3:CGGXSTCG r4:STSSCGSX r5:XSTGSXGC r6:XCCTTCGG
#124 Lv09 T04 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=890p(384c)+9o 466ms
  r0:XTTDSTTC r1:TGXTSGGD r2:TSXXTDSC r3:DTDDSTCG r4:CGGXCGSX r5:XTTGSXGC r6:XCCTTCGG
#125 Lv09 T05 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=907p(384c)+9o 507ms
  r0:GTGGSTTC r1:STTDSGGD r2:CGTCTDSC r3:XSXDSTCG r4:CGGDCGSX r5:XTTGSXGC r6:XCCTTCGG
#126 Lv09 T06 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=894p(384c)+9o 492ms
  r0:XDXTGTTC r1:CSXDSGGD r2:DXCSSDSC r3:DTGDTTCG r4:GTTCSGSX r5:SGTDCXGC r6:CSXDSCGG
#127 Lv09 T07 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=893p(384c)+9o 508ms
  r0:XCSCGTTC r1:XCXTSGGD r2:DSTSSDSC r3:DTGDTTCG r4:GTTCSGSX r5:SGTDCXGC r6:CSXDSCGG
#128 Lv09 T08 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=946p(384c)+9o 514ms
  r0:XCGCGTTC r1:XCCTSGGD r2:DSXSSDSC r3:DGSDTTCG r4:GTSCSGSX r5:SGXDCXGC r6:CSXDSCGG
#129 Lv09 T09 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=965p(384c)+9o 488ms
  r0:XSXTTSTC r1:XCGCSTTD r2:DCCTSDSC r3:DGXDTTCG r4:GTSCSGSX r5:SGXDCXGC r6:CSXDSCGG
#130 Lv09 T10 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=948p(384c)+9o 518ms
  r0:XSXTCCGC r1:XCGCXSTD r2:DCCTSDSC r3:DGXDTTCG r4:GTSCSGSX r5:SGXDCXGC r6:CSXDSCGG
#131 Lv09 T11 [combat] reply={"m":2} -> move 2 | tok=859p(384c)+5o 556ms
  r0:XCTDSSGC r1:XSSXXSTD r2:DCDGXDSC r3:DGDGSTCG r4:GTXCTGSX r5:SGGTSXGC r6:CSSTSCGG
#132 Lv09 T12 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=778p(384c)+9o 440ms
  r0:TGTTSDGC r1:XSGDXSTD r2:XGTXXDSC r3:DTSGSTCG r4:TCDGTGSX r5:SSXCSXGC r6:CCGTTCGG
#133 Lv09 T12 [bounty_draft] reply={"p":1} -> pick 1 | tok=690p(384c)+5o 512ms
#134 Lv10 T01 [combat] reply={"m":14} -> move 14 | tok=1013p(384c)+5o 448ms
  r0:SGSGCXGD r1:GXGGCXCX r2:DDGCDGSG r3:TSTXGDXC r4:XXTDXDCG r5:GCCDDGGC r6:DXSSGDXS
#135 Lv10 T02 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=932p(384c)+9o 450ms
  r0:SGSXDTGD r1:GXSXSDCX r2:DDGGTTSG r3:TSTCDXXC r4:XXTXGXCG r5:GCCDXGGC r6:DXSSGGXS
#136 Lv10 T03 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=895p(384c)+9o 451ms
  r0:SGSDSCXD r1:GXSXSDGX r2:DDGDDTCG r3:TSTGSDSC r4:XXTCTTXG r5:GCCDDXCC r6:DXSSGGXS
#137 Lv10 T04 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=890p(384c)+9o 503ms
  r0:SGSTSCXD r1:GXSDCTDX r2:DDGXGXDD r3:TSTGXTSG r4:XXTCTDXC r5:GCCDDTGG r6:DXSSGGSS
#138 Lv10 T05 [combat] reply={"m":7} -> move 7 | tok=892p(384c)+5o 391ms
  r0:SGSGDXST r1:GXSCTTDD r2:DDGTSCDD r3:TSTDCCSG r4:XXTCDSXC r5:GCCDDCGG r6:DXSSGGSS
#139 Lv10 T06 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=897p(384c)+9o 482ms
  r0:SGSCXXGD r1:GXSGCDTS r2:DDGCDTSC r3:TSTDDTXG r4:XXTCCXCT r5:GCCDDXSG r6:DXSSGTXC
#140 Lv10 T06 [power_draft] reply={"p":1} -> pick 1 | tok=720p(384c)+5o 413ms
#141 Lv11 T01 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=920p(384c)+9o 382ms
  r0:DGXGCSGS r1:DCDDCXTC r2:STSDGSDG r3:STCGXDGS r4:DXSTCXCX r5:SCXXSGXD r6:TXSSXDCS
#142 Lv11 T02 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=884p(384c)+9o 464ms
  r0:CDDXTTXS r1:DDSXSSGC r2:SCGDDSTG r3:SGTSTXDS r4:DDTXTSGX r5:SGSCDGCD r6:TTSTCDCS
#143 Lv11 T03 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=894p(384c)+9o 446ms
  r0:CXGTTXXS r1:DDXCTTGC r2:SCGDDSTG r3:SGTSTXDS r4:DDTXTSGX r5:SGSCDGCD r6:TTSTCDCS
#144 Lv11 T04 [combat] reply={"m":0} -> move 0 | tok=882p(384c)+5o 384ms
  r0:GXCCXGCS r1:GSDCTTGC r2:DDGDDSTG r3:TCGSTXDS r4:CGTXTSGX r5:DDTCDGCD r6:DGSSCDCS
#145 Lv11 T05 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=843p(384c)+9o 418ms
  r0:CDGTDGCS r1:GXCCSTGC r2:GSGCGSTG r3:TCGSGXDS r4:CGTXXSGX r5:DDTCDGCD r6:DGSSCDCS
#146 Lv11 T06 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=1015p(384c)+9o 393ms
  r0:CDGTTDCS r1:GXTXXCXC r2:GSGGDTCG r3:TCGCXGGS r4:CGTSGTDX r5:DDTCDGCD r6:DGSSCDCS
#147 Lv11 T07 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=903p(384c)+9o 495ms
  r0:CSSCTDGS r1:GDCCTDTC r2:GSSGDTXG r3:TCXCXGGS r4:CGTSGTDX r5:DDTCDGCD r6:DGSSCDCS
#148 Lv11 T08 [combat] reply={"m":5} -> move 5 | tok=927p(384c)+5o 500ms
  r0:CSSCGSXC r1:GDCCTCGS r2:GSSGTGGC r3:TCXCXGXS r4:CGTSGDDX r5:DDTCDGCD r6:DGSSCDCS
#149 Lv11 T09 [combat] reply={"m":4} -> move 4 | tok=877p(384c)+5o 498ms
  r0:CSSCGSXC r1:GDCCTSGS r2:GSSGTCGC r3:TCXCXDXS r4:CGTSDSDX r5:DDTCDCCD r6:DGSSCDCS
#150 Lv11 T10 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=952p(384c)+9o 706ms
  r0:CSSXSTCC r1:GDCGGSXS r2:GSSXTSGC r3:TCXXTCGS r4:CGTCXDXX r5:DDTSDSDD r6:DGSSDDCS
#151 Lv11 T10 [bounty_draft] reply={"p":2} -> pick 2 | tok=717p(384c)+5o 464ms
#152 Lv12 T01 [combat] reply={"m":2} -> move 2 | tok=1000p(384c)+5o 407ms
  r0:SDXCCDSD r1:GDXGXCTT r2:GGTGDCGX r3:SCTTCTTC r4:SXDTCGGT r5:XXDGTCXT r6:DCGSTGTX
#153 Lv12 T02 [combat] reply={"m":7} -> move 7 | tok=903p(384c)+5o 499ms
  r0:DTSGSTTS r1:SDXGDGDT r2:GDXDTCTD r3:SCTTCSST r4:SXDCXGTX r5:XXDGSGCC r6:DCGSTSXX
#154 Lv12 T03 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=1079p(384c)+9o 396ms
  r0:DTGGSDTS r1:SDSTGTDT r2:GDXGSGTD r3:SCXGDCST r4:SXTDTSTX r5:XXDTCGCC r6:DCDCXTXX
#155 Lv12 T04 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=1074p(384c)+9o 512ms
  r0:DTGSSDTS r1:SDSGTTDT r2:GDXGSGTD r3:SCXXDCST r4:SXTDTSTX r5:XXDTCGCC r6:DCDCXTXX
#156 Lv12 T05 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=1053p(384c)+9o 486ms
  r0:DTGSDCDS r1:SDSGSDCD r2:GDXGSGTD r3:SCXXDCST r4:SXTDTSTX r5:XXDTCGCC r6:DCDCXTXX
#157 Lv12 T06 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=938p(384c)+9o 482ms
  r0:DTSTDCDS r1:SDTGSDCD r2:GDXXSGTD r3:SCSXDCST r4:STSDTSTX r5:XXDTCGCC r6:DCDCXTXX
#158 Lv12 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=963p(384c)+9o 415ms
  r0:CXSXDXDD r1:DTGTSCSC r2:SGSGSDCX r3:GDSXDGTT r4:SDDXTCST r5:SCSSCSTX r6:DCSCTGCC
#159 Lv12 T08 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=991p(384c)+9o 397ms
  r0:CTSXDXDD r1:DXDDSCSC r2:SGTDSDCX r3:GDGSDGTT r4:SDDGTCST r5:SCSSCSTX r6:DCSCTGCC
#160 Lv12 T09 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=938p(384c)+9o 503ms
  r0:CTSDDGTD r1:DXDTCXDC r2:SGTGXDSX r3:GDGXDGTT r4:SDDGTCST r5:SCSSCSTX r6:DCSCTGCC
#161 Lv12 T10 [combat] reply={"m":1} -> move 1 | tok=884p(384c)+5o 492ms
  r0:XXTDDGTD r1:STSTCXDC r2:XXDGXDSX r3:GGTXDGTT r4:CDGGTCST r5:GCSSCSTX r6:DCSCTGCC
#162 Lv12 T11 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=884p(384c)+9o 396ms
  r0:XTCDDGTD r1:STTDCXDC r2:TCSTXDSX r3:GDDGDGTT r4:CDTXTCST r5:GCSSCSTX r6:DCSCTGCC
#163 Lv12 T12 [combat] reply={"m":3} -> move 3 | tok=960p(384c)+5o 478ms
  r0:XCTSGGTD r1:SGCDDXDC r2:TCTDCDSX r3:GTSTXGTT r4:DTDGDCST r5:GCTXTCTX r6:DDSCTGCC
#164 Lv12 T13 [combat] reply={"m":0} -> move 0 | tok=916p(384c)+5o 514ms
  r0:XCTXCSXD r1:SGCSGGTC r2:TCTDCXSX r3:GTSTXGTT r4:DTDGDCST r5:GCTXTCTX r6:DDSCTGCC
#165 Lv12 T14 [combat] reply={"m":2} -> move 2 | tok=843p(384c)+5o 391ms
  r0:DDGXCSXD r1:GDXSGGTC r2:XCTDCXSX r3:GTGTXGTT r4:DXDGDCST r5:GCTXTCTX r6:DDSCTGCC
#166 Lv12 T15 [combat] reply={"m":6} -> move 6 | tok=906p(384c)+5o 493ms
  r0:DDGXSDCC r1:GDXSCDCD r2:XCTDGSXC r3:GTGTCGTS r4:DXDGDGTT r5:GCTXTCST r6:DDSCTGTX
#167 Lv12 T16 [combat] reply={"m":3} -> move 3 | tok=883p(384c)+5o 498ms
  r0:DDGXSDXC r1:GDXSCDCD r2:XCTDGSCC r3:GTGTCGXS r4:DXDGDGCT r5:GCTXTCCS r6:DDSCTGXX
#168 Lv12 T17 [combat] reply={"m":3} -> move 3 | tok=875p(384c)+5o 482ms
  r0:DDGSTTXC r1:GDXSCGCD r2:XCTDSGCC r3:GTGTCDXS r4:DXDGDDCT r5:GCTXTCCS r6:DDSCTGXX
#169 Lv12 T18 [combat] reply={"m":1} -> move 1 | tok=925p(384c)+5o 397ms
  r0:DSCCTTXC r1:GDGSCGCD r2:XDXTDGCC r3:GCGCCDXS r4:DXDGDDCT r5:GCTXTCCS r6:DDSCTGXX
#170 Lv12 T19 [combat] reply={"m":4} -> move 4 | tok=912p(384c)+5o 414ms
  r0:DSSCSTXC r1:GDCCXGCD r2:XDGSTGCC r3:GGXTDDXS r4:DXDGDDCT r5:GCTXTCCS r6:DDSCTGXX
#171 Lv12 T20 [combat] reply={"m":2} -> move 2 | tok=889p(384c)+5o 474ms
  r0:CDGCSTXC r1:TTSCXGCD r2:TTCSTGCC r3:DSSTDDXS r4:GDCGDDCT r5:GCTXTCCS r6:DDSCTGXX
#172 Lv12 T21 [combat] reply={"m":1} -> move 1 | tok=844p(384c)+5o 454ms
  r0:GSXCTTXC r1:CDTDSGCD r2:TTDCTGCC r3:DSGTDDXS r4:GDCGDDCT r5:GCTXTCCS r6:DDSCTGXX
#173 Lv12 T22 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=806p(384c)+9o 444ms
  r0:TSCGSTCC r1:GGCSSGGD r2:CSXCTGTC r3:DSGTDDXS r4:GDCGDDXT r5:GCTXTCCS r6:DDSCTGXX
#174 Lv12 T23 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=839p(384c)+9o 420ms
  r0:TSCSGXTC r1:GGCGSDXD r2:CSXCTTXC r3:DSGTDGCS r4:GDCGDDGT r5:GCTXTCTS r6:DDSCTGCX
#175 Lv12 T23 [bounty_draft] reply={"p":0} -> pick 0 | tok=711p(384c)+5o 400ms
#176 Lv13 T01 [combat] reply={"m":8} -> move 8 | tok=997p(384c)+5o 487ms
  r0:TTCXTXSD r1:GXGTXDCT r2:TSXDTGSD r3:TGTSSTDX r4:SGDDSCGC r5:STSSTXSX r6:TDGCSSCG
#177 Lv13 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=898p(384c)+9o 486ms
  r0:TTCDCXSD r1:GXCXSDCT r2:TSGTSGSD r3:TGXDTTDX r4:SGTSXCGC r5:STDDTXSX r6:TDGCTSCG
#178 Lv13 T03 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=962p(384c)+9o 406ms
  r0:CSTXTXSD r1:GTCSCXCT r2:CXCDSDSD r3:GSGXSGDX r4:SGXDXCGC r5:SGTSTXSX r6:TTGCTSCG
#179 Lv13 T04 [combat] reply={"m":7} -> move 7 | tok=950p(384c)+5o 388ms
  r0:TDCSCGSD r1:TGXGDXCT r2:STTSCDSD r3:GGCDSGDX r4:GSGDSCGC r5:CXTSTXSX r6:TTGCTSCG
#180 Lv13 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=924p(384c)+9o 496ms
  r0:TDGDTGSD r1:TGCSTXCT r2:STXGDDSD r3:GGTSXGDX r4:GSCDCCGC r5:CXGDDXSX r6:TTGCCSCG
#181 Lv13 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=912p(384c)+9o 428ms
  r0:TDGDXXTX r1:TGCSTGSD r2:STXGTXCT r3:GGTSXGSX r4:GSCDCCGC r5:CXGDDXSX r6:TTGCCSCG
#182 Lv13 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=875p(384c)+9o 476ms
  r0:SDGDCSDT r1:DGCSTGSD r2:TSXGTXCT r3:GGTSXGSX r4:GSCDCCGC r5:CXGDDXSX r6:TTGCCSCG
#183 Lv13 T08 [combat] reply={"m":6} -> move 6 | tok=946p(384c)+5o 413ms
  r0:SDGGDXDT r1:DGCDCXSD r2:TSXSTGCT r3:GGTGTCSX r4:GSDSGSGC r5:CXGDDGSX r6:TTGCCSCG
#184 Lv13 T09 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=944p(384c)+9o 470ms
  r0:SDGCGTCT r1:DGCGSSDD r2:TSXDDXST r3:GGTSCXCX r4:GSDGTGSC r5:CXGGTCGX r6:TTGDDGSG
#185 Lv13 T10 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=1002p(384c)+9o 597ms
  r0:XGCGCSDT r1:SGCGCTTC r2:TSXDDXTT r3:GGTSCXCX r4:GSDGTGSC r5:CXGGTCGX r6:TTGDDGSG
#186 Lv13 T11 [combat] reply={"m":0} -> move 0 | tok=955p(384c)+5o 407ms
  r0:XGCGSXDT r1:SGCGTGTC r2:TSXDDGTT r3:GGTSDSCX r4:GSDGTGSC r5:CXGGTCGX r6:TTGDDGSG
#187 Lv13 T12 [combat] reply={"m":6} -> move 6 | tok=943p(384c)+5o 434ms
  r0:XGCGSXDD r1:SGCGTGGT r2:TSXDDGGT r3:GGTSDSXX r4:GSDGTGSC r5:CXGGTCGX r6:TTGDDGSG
#188 Lv13 T13 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=992p(384c)+9o 464ms
  r0:GDXDSXDD r1:XGXSTGGT r2:SGDCDGGT r3:TSXTDSXX r4:GGCGTGSC r5:GSCTTCGX r6:CXXSDGSG
#189 Lv13 T14 [combat] reply={"m":4,"t":0} -> tmove 0 4 | tok=1067p(384c)+9o 382ms
  r0:GDSDGXDD r1:XGXDSGGT r2:SGXTTGGT r3:TSGDDSXX r4:GGCSGGSC r5:GSCCTCGX r6:CXXSDGSG
#190 Lv13 T15 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=1001p(384c)+9o 423ms
  r0:GDSDGXDD r1:XSXDSGGT r2:SGXTTGGT r3:TGSDDSXX r4:GDCSGGSC r5:GSCCTCGX r6:CXXSDGSG
#191 Lv13 T16 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=1105p(384c)+9o 475ms
  r0:GDTDGGDD r1:XSSGSXDT r2:SGXTSGGT r3:TGXCTSXX r4:GDDCDGSC r5:GSCDGTGX r6:CXXTDGSG
#192 Lv13 T17 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=1113p(384c)+9o 391ms
  r0:SSGSCGDD r1:GDXDGXDT r2:XDTGSGGT r3:TGXTSSXX r4:GGXCTGSC r5:GSCCGTGX r6:CXXTDGSG
#193 Lv13 T18 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=1106p(384c)+9o 421ms
  r0:SSGXSSTD r1:GDXSCGXT r2:XDTDSXTT r3:TGXTSSXX r4:GGXCTGSC r5:GSCCGTGX r6:CXXTDGSG
#194 Lv13 T19 [combat] reply={"t":1,"m":11} -> tmove 1 11 | tok=1080p(384c)+9o 495ms
  r0:SSGXGSTD r1:GDXCDGXT r2:XDTDGXTT r3:TGXTTSXX r4:GGXCTGSC r5:GSCCGTGX r6:CXXTDGSG
#195 Lv13 T20 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=919p(384c)+9o 485ms
  r0:SSGTXGTD r1:GDGCTXXT r2:XDTDSSTT r3:TGXTGSXX r4:GGXCDGSC r5:GSCCGXGX r6:CXXTDSSG
#196 Lv13 T21 [combat] reply={"m":0} -> move 0 | tok=889p(384c)+5o 410ms
  r0:GCGTXXSD r1:SSCCTGTT r2:GDTDSSTT r3:XDSTGSXX r4:TGGCDGSC r5:GSTCGXGX r6:CXCTDSSG
#197 Lv13 T22 [combat] reply={"m":2} -> move 2 | tok=1030p(384c)+5o 481ms
  r0:GSGGXXSD r1:SSGTTGTT r2:GDDGSSTT r3:XDSGGSXX r4:TGGCDGSC r5:GSTCGXGX r6:CXCTDSSG
#198 Lv13 T22 [bounty_draft] reply={"p":2} -> pick 2 | tok=718p(384c)+5o 514ms
#199 Lv14 T01 [combat] reply={"m":0} -> move 0 | tok=1136p(384c)+5o 472ms
  r0:CCSDGGXS r1:GSXSSCSS r2:TCXCTXDC r3:CSCTSDSC r4:CTCGGSXD r5:TCXDXSGS r6:TCSTTDCG
#200 Lv14 T02 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=1178p(384c)+9o 421ms
  r0:CTGXXGXS r1:GCXDGCSS r2:TCXCTXDC r3:CSCTSDSC r4:CTCGGSXD r5:TCXDXSGS r6:TCSTTDCG
#201 Lv14 T03 [combat] reply={"t":2,"m":3} -> tmove 2 3 | tok=913p(384c)+9o 612ms
  r0:XDDXDGXS r1:CDGSXCSS r2:DSTDTXDC r3:CCSTSDSC r4:GTXGGSXD r5:TCXDXSGS r6:CSSTTDCG
#202 Lv14 T04 [combat] reply={"t":2,"m":5} -> tmove 2 5 | tok=1037p(384c)+9o 492ms
  r0:XGSGCXGG r1:CDXTXSGS r2:DSGSDXDC r3:CCSDXDDC r4:GTXGDGSD r5:TCXDGCGS r6:CSSTTDCG
#203 Lv14 T05 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=950p(384c)+9o 490ms
  r0:XGSGTDSG r1:CDXTTXGS r2:DSGSCSGC r3:CCSXCXDC r4:GTXGXGSD r5:TCXDGCGS r6:CSSTTDCG
#204 Lv14 T06 [combat] reply={"t":2,"m":4} -> tmove 2 4 | tok=907p(384c)+9o 483ms
  r0:XGXDSDSG r1:CDSGGXGS r2:DSGTDSGC r3:CCGSCXDC r4:GTSSCGSD r5:TCXDXCGS r6:CSSTTDCG
#205 Lv14 T07 [combat] reply={"m":2} -> move 2 | tok=978p(384c)+5o 398ms
  r0:XGXDXDTS r1:CDSGSXSS r2:DSGTDSTC r3:CCGSSXDC r4:GTSSGGSD r5:TCXDDXGS r6:CSSTTDCG
#206 Lv14 T08 [combat] reply={"t":2,"m":5} -> tmove 2 5 | tok=994p(384c)+9o 491ms
  r0:XGXDGTCT r1:CDSGXDTS r2:DSGTDXTC r3:CCGSSXDC r4:GTSSGGSD r5:TCXDDXGS r6:CSSTTDCG
#207 Lv14 T09 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=936p(384c)+9o 507ms
  r0:XGCDXTCT r1:CDXDGDTS r2:DSSGXXTC r3:CCGTDXDC r4:GTGSGGSD r5:TCXDDXGS r6:CSSTTDCG
#208 Lv14 T10 [combat] reply={"m":8} -> move 8 | tok=980p(384c)+5o 472ms
  r0:XGTGCDST r1:CDCDGGCS r2:DSXGCDTC r3:CCSCXDTC r4:GTGTXSDD r5:TCXSDTSS r6:CSSTTDCG
#209 Lv14 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=875p(384c)+9o 421ms
  r0:XXCTCDGS r1:CGTDTXSG r2:DDCXSCTX r3:CSXDCTGT r4:GCSGCTDC r5:TTGCXDDS r6:CCXTXGCG
#210 Lv14 T12 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=937p(384c)+9o 493ms
  r0:SGTDCSGS r1:CGCDCXSG r2:DDCXSCTX r3:CSXDCTGT r4:GCSGCTDC r5:TTGCXDDS r6:CCXTXGCG
#211 Lv14 T13 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=909p(384c)+9o 404ms
  r0:SGTDCSGS r1:CGCDTXSG r2:DDCXGSTX r3:CSXDTTGT r4:GCSGTTDC r5:TTGCXDDS r6:CCXTXGCG
#212 Lv14 T14 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=886p(384c)+9o 480ms
  r0:SGTDXSTD r1:CGCDCSGS r2:DDCXTXSG r3:CSXDGSGX r4:GCSGTTDC r5:TTGCXDDS r6:CCXTXGCG
#213 Lv14 T15 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=859p(384c)+9o 419ms
  r0:SGTDXGTD r1:CGCDCXGS r2:DDCXTCXG r3:CSXDGDGX r4:GCSGTTDC r5:TTGCXDDS r6:CCXTXGCG
#214 Lv14 T16 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=862p(384c)+9o 479ms
  r0:SGTTXGSD r1:CGCGCXGS r2:DDCXTCCX r3:CSXXGDTX r4:GCSGTTDC r5:TTGCXDDS r6:CCXTXGCG
#215 Lv14 T17 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=1042p(384c)+9o 428ms
  r0:SGTCCGGD r1:CGCTGGSS r2:DDCGTXGX r3:CSXTGDTX r4:GCSGTTDC r5:TTGCXDDS r6:CCXTXGCG
#216 Lv14 T18 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=942p(384c)+9o 482ms
  r0:SGTXCGSD r1:CGCCGGXS r2:DDCSSXDX r3:CSXCCTGX r4:GCSGTTSC r5:TTGCXDGS r6:CCXTXGCG
#217 Lv14 T19 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=940p(384c)+9o 487ms
  r0:SGTXCSXD r1:CGCCGGST r2:DDCSSGSS r3:CSXCCXDX r4:GCSGTTGD r5:TTGCXTSC r6:CCXTXDCS
#218 Lv14 T20 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=909p(384c)+9o 482ms
  r0:SGDGXGDD r1:CGTXGXGT r2:DDCSSGTS r3:CSXCCXDX r4:GCSGTTGD r5:TTGCXTSC r6:CCXTXDCS
#219 Lv14 T21 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=915p(384c)+9o 509ms
  r0:SGDGTCDD r1:CGDCGDGT r2:DDTSXGTS r3:CSXSSXDX r4:GCSGTTGD r5:TTGCXTSC r6:CCXTXDCS
#220 Lv14 T22 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=920p(384c)+9o 402ms
  r0:SXXTSCDD r1:CGDGTDGT r2:DGDCGGTS r3:CDTSXXDX r4:GCXGTTGD r5:TTGCXTSC r6:CCXTXDCS
#221 Lv14 T23 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=960p(384c)+9o 424ms
  r0:SXXTCGDD r1:CGDGSCDT r2:DGDCCDTS r3:CDTSSXDX r4:GCXGTTGD r5:TTGCGTSC r6:CCXTTDCS
#222 Lv14 T24 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=978p(384c)+9o 475ms
  r0:SXXTCGGD r1:CGDGSCST r2:DGDCCTSS r3:CDTSSXTX r4:GCXGTTGD r5:TTGCGTSC r6:CCXTTDCS
#223 Lv14 T25 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=919p(384c)+9o 460ms
  r0:SXGTTSTS r1:CGTSSCGD r2:DGDGXCST r3:CDDCXGXX r4:GCTSSGGD r5:TTXCTCSC r6:CCXTTDCS
#224 Lv14 T26 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=995p(384c)+9o 426ms
  r0:SXTGDDTS r1:CGGDGCGD r2:DGDGCCST r3:CDDCTGXX r4:GCTSSGGD r5:TTXCTCSC r6:CCXTTDCS
#225 Lv14 T26 [bounty_draft] reply={"p":2} -> pick 2 | tok=720p(384c)+5o 398ms
#226 Lv15 T01 [combat] reply={"m":6} -> move 6 | tok=988p(384c)+5o 397ms
  r0:XTSDTTSG r1:TGDDGTSS r2:GGTXDGXD r3:CCTSCXDD r4:TTDTCDGT r5:DSSCTDCG r6:TCTCDGXS
#227 Lv15 T02 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=990p(384c)+9o 401ms
  r0:DCTDTTSG r1:XTGDGTSS r2:TGSXDGXD r3:GGSSCXDD r4:CCDDCDGT r5:DSSCTDCG r6:TCTCDGXS
#228 Lv15 T03 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=898p(384c)+9o 502ms
  r0:DCDXSDCT r1:XTGDGTSG r2:TGSXDTSS r3:GGSSCGXD r4:CCDDCXGT r5:DSSCTDCG r6:TCTCDGXS
#229 Lv15 T04 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=945p(384c)+9o 493ms
  r0:DCXXDDCT r1:XTDDSTSG r2:TGGXTTSS r3:GGDSSGXD r4:CCDGGXGT r5:DSSTDDCG r6:TCTCDGXS
#230 Lv15 T05 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=1069p(384c)+9o 504ms
  r0:DCXDDSXT r1:XTDXDDCG r2:TGGDSTSS r3:GGDXTTSD r4:CCDSSXXT r5:DSSTDDCG r6:TCTCDGXS
#231 Lv15 T06 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=994p(384c)+9o 405ms
  r0:TCTSXGXT r1:DCXDDSCG r2:XTTXSTSS r3:TGSXTTSD r4:CCXSSXXT r5:DSSTDDCG r6:TCTCDGXS
#232 Lv15 T07 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=977p(384c)+9o 488ms
  r0:TCTSTSXS r1:DCXDXGXT r2:XTTXDTCG r3:TGSXTTSD r4:CCXSSXXT r5:DSSTDDCG r6:TCTCDGXS
#233 Lv15 T08 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=966p(384c)+9o 482ms
  r0:TCGXGTXS r1:DCDXTSGT r2:XTCGDTCG r3:TGTSTTSD r4:CCXDSXXT r5:DSTTDDCG r6:TCTCDGXS
#234 Lv15 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=926p(384c)+9o 404ms
  r0:TCGXGCXS r1:DCDXSXGT r2:XTCGDSCG r3:TGTSTXSD r4:CCXDSXXT r5:DSTTDDCG r6:TCTCDGXS
#235 Lv15 T10 [combat] reply={"t":2,"m":3} -> tmove 2 3 | tok=915p(384c)+9o 408ms
  r0:TCGGCDTS r1:DCDXSSGT r2:XTCGDDCG r3:TGTSTCSD r4:CCXDSSXT r5:DSTTDDCG r6:TCTCDGXS
#236 Lv15 T11 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=1057p(384c)+9o 511ms
  r0:TCDSSDTS r1:DCDTDSTT r2:XTCGTDGG r3:TGGXTDCD r4:CCDGSCXT r5:DSCTCDCG r6:TCXCSGXS
#237 Lv15 T12 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=1087p(384c)+9o 480ms
  r0:TCXCSCTS r1:DCDTDSTT r2:XTCGTCGG r3:TGGXTGCD r4:CCDGSCXT r5:DSCTCDCG r6:TCXCSGXS
#238 Lv15 T13 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=912p(384c)+9o 494ms
  r0:TDSDSCXS r1:DCXCDSTT r2:XCDTTCGG r3:TXTXTGTD r4:CGDGSXTT r5:DSCTCDGG r6:TCXCSGXS
#239 Lv15 T14 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=911p(384c)+9o 505ms
  r0:STGGXCXS r1:TDSGSSTT r2:XCXCTCGG r3:TSDTTGTD r4:XDTXSXTT r5:DGDGCDGG r6:TSXTSGXS
#240 Lv15 T15 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=939p(384c)+9o 487ms
  r0:STGGDXCC r1:TDSGSDDS r2:XCXCTSST r3:TSDTTXTD r4:XDTXSXXT r5:DGDGCDGG r6:TSXTSGXS
#241 Lv15 T16 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=877p(384c)+9o 768ms
  r0:STSGCXSC r1:TDGGDXCS r2:XCDCSDDT r3:TSGTTSSD r4:XTSSTXTT r5:DGXGCDGG r6:TSXTSGXS
#242 Lv15 T17 [combat] reply={"m":4} -> move 4 | tok=919p(384c)+5o 412ms
  r0:STSGDSTG r1:TDGGTDTG r2:XCDCCGCC r3:TSGTDXSS r4:XTSSTGCT r5:DGXGCDGG r6:TSXTSGXS
#243 Lv15 T18 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=864p(384c)+9o 421ms
  r0:STSGDDCX r1:TDGGTCDT r2:XCDCCDGS r3:TSGTDGCC r4:XTSSTXSS r5:DGXGCDCT r6:TSXTSGXS
#244 Lv15 T19 [combat] reply={"m":0} -> move 0 | tok=875p(384c)+5o 378ms
  r0:STGSDXCX r1:TTSGTDCT r2:XDGGCSGS r3:TCDCDGCC r4:XTGTTXSS r5:DGXGCDCT r6:TSXTSGXS
#245 Lv15 T20 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=875p(384c)+9o 393ms
  r0:STSSDXSX r1:TTSTTDDT r2:XDGCCSTS r3:TCDCDGGC r4:XTGTTXSS r5:DGXGCDCT r6:TSXTSGXS
#246 Lv15 T21 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=880p(384c)+9o 495ms
  r0:STDGXGGX r1:TTSTTXST r2:XDGCCSTS r3:TCDCDGGC r4:XTGTTXSS r5:DGXGCDCT r6:TSXTSGXS
#247 Lv15 T22 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=896p(384c)+9o 398ms
  r0:STSXXTCT r1:TTDGXGGX r2:XDSTTXTT r3:TCGCCGGC r4:XGDCDXSS r5:DGXGCDCT r6:TSXTSGXS
#248 Lv15 T23 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=942p(384c)+9o 400ms
  r0:SCDTCTXS r1:TGSXTTCT r2:XTDGSGGX r3:TXSTSGGC r4:XXDCDXSS r5:DDXGCDCT r6:TSXTSGXS
```

</details>
