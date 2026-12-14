# Game 08 — DEFEAT @ LV 10

- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 10** (`defeat`, Level `10/15`, Stage `2`)
- **Final Hero:** LV `10` | HP `0/210` | SHD `0` | ATK `38` | Mult `1.6x`
- **Final Powers (2/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] SPUR JAB` (T1 star, 7g)
- **Bounties Picked (8):** `bandolier_charge`, `bandolier_charge`, `iron_sights`, `bandolier_charge`, `bandolier_charge`, `saloon_tonic`, `iron_sights`, `iron_sights`
- **Combat Telemetry:** `107` swaps | `42` extra turns | `1877` dmg dealt | `499` dmg taken
- **LLM Usage & Timing:** `116` decisions (`0` fallbacks) | Prompt `87,310` tok (Cached `30,208` tok, `34.6%`) | Completion `932` tok | Total `88,242` tok | `84.73s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 16` — (5,4-5,5) 3G+4S +TURN +3gold | +1 EXTRA TURN |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 68/68hp | `move 2` — (0,5-1,5) 5X ~34dmg +TURN | Dealt 34 dmg; +1 EXTRA TURN |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 34/68hp | `move 1` — (0,6-1,6) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; +1 EXTRA TURN |
| 4 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 4/68hp | `move 4` — (4,2-4,3) 4T +TURN | +1 EXTRA TURN |
| 5 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 4/68hp | `tmove 0 5` — (3,1-3,2) 3X ~18dmg+3G +3gold | Dealt 4 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 6 | 1 | `bounty_draft` | 180/180hp 18atk · [0]SNAP SHOT(T1 4/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 2 (HP 180->180) |
| 7 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `tmove 0 9` — (4,4-5,4) 3X ~20dmg | Dealt 20 dmg; +1 EXTRA TURN |
| 8 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 67/87hp | `move 4` — (1,5-2,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 9 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 67/87hp | `tmove 0 2` — (3,4-3,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; Took 11 dmg |
| 10 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 29/87hp | `move 7` — (5,6-5,7) 4G +TURN +4gold | +1 EXTRA TURN |
| 11 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 29/87hp | `tmove 0 7` — (4,6-4,7) 4D +TURN | Dealt 29 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 12 | 2 | `bounty_draft` | 169/180hp 20atk · [0]SNAP SHOT(T1 8/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 3 (HP 169->180) |
| 13 | 3 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 1` — (0,1-1,1) 4D +TURN | +1 EXTRA TURN |
| 14 | 3 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 11` — (4,1-5,1) 4T +TURN | +1 EXTRA TURN |
| 15 | 3 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 6` — (4,5-4,6) 3X ~22dmg | Cast SNAP SHOT; Dealt 69 dmg; Took 13 dmg |
| 16 | 3 | `combat` | 167/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 8/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 6` — (4,6-4,7) 3D+3T | Took 11 dmg |
| 17 | 3 | `combat` | 156/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 8/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,1-1,1) 3T+3C | (0,1-1,1) 3T+3C |
| 18 | 3 | `combat` | 156/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 8/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,0-1,0) 3T | (0,0-1,0) 3T |
| 19 | 3 | `combat` | 156/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 8/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 1` — (1,1-2,1) 3G +3gold | (1,1-2,1) 3G +3gold |
| 20 | 3 | `combat` | 156/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 8/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 7` — (2,3-2,4) 4X ~32dmg +TURN | Cast SNAP SHOT; Dealt 55 dmg; KO'd DUST DRIFTER; +1 EXTRA TURN |
| 21 | 3 | `combat` | 156/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 30/77hp | `tmove 1 10` — (3,4-3,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 22 | 3 | `combat` | 156/180hp 22atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 30/77hp | `tmove 1 11` — (4,4-4,5) 3X ~22dmg+3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 23 | 3 | `bounty_draft` | 156/180hp 22atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 4 (HP 156->180) |
| 24 | 4 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 5` — (3,3-3,4) 3G+3S +3gold | Cast SNAP SHOT; Dealt 56 dmg |
| 25 | 4 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 42/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (1,4-1,5) 3T | Took 12 dmg |
| 26 | 4 | `combat` | 168/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 42/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,4-1,4) 3C | (0,4-1,4) 3C |
| 27 | 4 | `combat` | 168/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 42/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,0-1,0) 3G +3gold | Took 12 dmg |
| 28 | 4 | `combat` | 156/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 42/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (1,1-2,1) 4D+3S +TURN | +1 EXTRA TURN |
| 29 | 4 | `combat` | 156/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 42/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 7` — (4,2-5,2) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 42 dmg; KO'd CATTLE RUSTLER; +1 EXTRA TURN |
| 30 | 4 | `combat` | 156/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 6` — (2,3-2,4) 3S+3C | Took 11 dmg |
| 31 | 4 | `combat` | 145/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 0` — (1,1-2,1) 3G +3gold | Took 11 dmg |
| 32 | 4 | `combat` | 134/180hp 26atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 0` — (2,1-3,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; Took 11 dmg |
| 33 | 4 | `combat` | 123/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 25/81hp | `tmove 1 2` — (3,3-4,3) 3D+3C | Took 46 dmg |
| 34 | 4 | `combat` | 77/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 25/81hp | `tmove 1 0` — (0,4-1,4) 3C | (0,4-1,4) 3C |
| 35 | 4 | `combat` | 77/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 25/81hp | `tmove 1 0` — (0,6-1,6) 3T | +1 EXTRA TURN |
| 36 | 4 | `combat` | 77/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 25/81hp | `tmove 1 1` — (1,5-2,5) 3X ~26dmg | Dealt 25 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 37 | 4 | `bounty_draft` | 77/180hp 26atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 5 (HP 77->122) |
| 38 | 5 | `combat` | 122/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 5` — [target 1] (3,3-4,3) 4X ~41dmg +TURN | Targeted [1] CATTLE RUSTLER; Dealt 41 dmg; +1 EXTRA TURN |
| 39 | 5 | `combat` | 122/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 62/103hp | `tmove 1 0` — (0,3-1,3) 3D | (0,3-1,3) 3D |
| 40 | 5 | `combat` | 122/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 62/103hp | `tmove 1 1` — (1,3-1,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 62 dmg; KO'd CATTLE RUSTLER; Took 15 dmg |
| 41 | 5 | `combat` | 107/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 3` — (5,3-6,3) 3S | (5,3-6,3) 3S |
| 42 | 5 | `combat` | 107/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 0` — (0,6-0,7) 3C | (0,6-0,7) 3C |
| 43 | 5 | `combat` | 107/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 0` — (0,3-0,4) 3S | (0,3-0,4) 3S |
| 44 | 5 | `combat` | 107/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 4` — (2,6-2,7) 3X ~28dmg | Dealt 28 dmg |
| 45 | 5 | `combat` | 107/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 113/141hp | `tmove 0 0` — (1,3-2,3) 3D | +1 EXTRA TURN |
| 46 | 5 | `combat` | 107/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 113/141hp | `tmove 0 3` — (3,4-4,4) 3X ~28dmg | Dealt 28 dmg |
| 47 | 5 | `combat` | 107/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 85/141hp | `tmove 0 1` — (0,3-1,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 48 | 5 | `combat` | 107/180hp 28atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 85/141hp | `tmove 0 0` — (4,4-5,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg |
| 49 | 5 | `combat` | 107/180hp 28atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 18/141hp | `tmove 0 2` — (2,7-3,7) 3G +3gold | (2,7-3,7) 3G +3gold |
| 50 | 5 | `combat` | 107/180hp 28atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 18/141hp | `move 4` — (3,6-4,6) 4C +TURN | +1 EXTRA TURN |
| 51 | 5 | `combat` | 107/180hp 28atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 18/141hp | `tmove 0 2` — (1,4-1,5) 4X ~41dmg +TURN | Dealt 18 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 52 | 5 | `power_draft` | 107/180hp 28atk · [0]SNAP SHOT(T1 4/6) | (wave cleared) | `pick 0` — Drafted SPUR JAB (T1 star) | Drafted SPUR JAB (T1 star); Started Lv 6 (HP 107->143) |
| 53 | 6 | `combat` | 143/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 1 1` — [target 1] (1,3-1,4) 3X ~28dmg | Targeted [1] DUST DRIFTER; Dealt 28 dmg |
| 54 | 6 | `combat` | 143/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]DUST OUTLAW 113/113hp (3/9) · [1]*DUST DRIFTER 62/90hp | `tmove 1 11` — (4,5-4,6) 3S+3C +3star | Took 38 dmg |
| 55 | 6 | `combat` | 105/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [0]DUST OUTLAW 113/113hp (7/9) · [1]*DUST DRIFTER 62/90hp | `tmove 1 8` — (4,0-4,1) 3S +3star | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 56 | 6 | `combat` | 85/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 6/7) | [0]DUST OUTLAW 113/113hp (0/9) · [1]*DUST DRIFTER 62/90hp | `tmove 1 0` — (0,1-1,1) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 37 dmg; +1 EXTRA TURN |
| 57 | 6 | `combat` | 85/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 2/7) | [0]DUST OUTLAW 113/113hp (0/9) · [1]*DUST DRIFTER 25/90hp | `tmove 1 0` — (0,7-1,7) 3D | Took 14 dmg |
| 58 | 6 | `combat` | 71/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 2/7) | [0]DUST OUTLAW 113/113hp (0/9) · [1]*DUST DRIFTER 25/90hp | `tmove 1 2` — (1,5-2,5) 4T +TURN | +1 EXTRA TURN |
| 59 | 6 | `combat` | 71/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 2/7) | [0]DUST OUTLAW 113/113hp (0/9) · [1]*DUST DRIFTER 25/90hp | `tmove 1 0` — (0,5-1,5) 4C +TURN | +1 EXTRA TURN |
| 60 | 6 | `combat` | 71/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 2/7) | [0]DUST OUTLAW 113/113hp (0/9) · [1]*DUST DRIFTER 25/90hp | `tmove 1 4` — (1,5-2,5) 3D+4S +TURN +4star | Dealt 25 dmg; KO'd DUST DRIFTER; +1 EXTRA TURN |
| 61 | 6 | `combat` | 71/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 6/7) | [0]*DUST OUTLAW 113/113hp (0/9) | `tmove 0 8` — (4,4-5,4) 3G +3gold | (4,4-5,4) 3G +3gold |
| 62 | 6 | `combat` | 71/180hp 28atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 6/7) | [0]*DUST OUTLAW 113/113hp (4/9) | `tmove 0 9` — (5,4-5,5) 3X ~28dmg | Cast SPUR JAB; Dealt 65 dmg; +1 EXTRA TURN |
| 63 | 6 | `combat` | 71/180hp 28atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 2/7) | [0]*DUST OUTLAW 48/113hp (4/9) | `tmove 0 5` — (3,7-4,7) 3S +3star | (3,7-4,7) 3S +3star |
| 64 | 6 | `combat` | 71/180hp 28atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 5/7) | [0]*DUST OUTLAW 48/113hp (4/9) | `tmove 0 1` — (1,4-2,4) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 37 dmg; +1 EXTRA TURN |
| 65 | 6 | `combat` | 71/180hp 28atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 1/7) | [0]*DUST OUTLAW 11/113hp (4/9) | `tmove 0 0` — (0,5-0,6) 3T | (0,5-0,6) 3T |
| 66 | 6 | `combat` | 71/180hp 28atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 1/7) | [0]*DUST OUTLAW 11/113hp (7/9) | `tmove 0 0` — (1,2-1,3) 3D | (1,2-1,3) 3D |
| 67 | 6 | `combat` | 71/180hp 28atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 1/7) | [0]*DUST OUTLAW 11/113hp (7/9) | `tmove 0 0` — (1,1-2,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 11 dmg; KO'd DUST OUTLAW; Cleared Lv 6 -> bounty_draft |
| 68 | 6 | `bounty_draft` | 71/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 1/7) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 7 (HP 71->116) |
| 69 | 7 | `combat` | 116/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 2` — (0,3-1,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 70 | 7 | `combat` | 116/180hp 30atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 0/7) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 3` — (3,1-3,2) 3X ~30dmg | Dealt 30 dmg |
| 71 | 7 | `combat` | 116/180hp 30atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 0/7) | [0]*RATTLER BANDIT 98/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 2` — (0,2-1,2) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 79 dmg; +1 EXTRA TURN |
| 72 | 7 | `combat` | 116/180hp 30atk · [0]SNAP SHOT(T1 5/6), [1]SPUR JAB(T1 0/7) | [0]*RATTLER BANDIT 19/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 3` — (2,3-3,3) 3S +3star | (2,3-3,3) 3S +3star |
| 73 | 7 | `combat` | 116/180hp 30atk · [0]SNAP SHOT(T1 5/6), [1]SPUR JAB(T1 3/7) | [0]*RATTLER BANDIT 19/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 5` — (5,4-6,4) 3T | Took 15 dmg |
| 74 | 7 | `combat` | 101/180hp 30atk · [0]SNAP SHOT(T1 5/6), [1]SPUR JAB(T1 3/7) | [0]*RATTLER BANDIT 19/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 3` — (3,4-3,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 19 dmg; KO'd RATTLER BANDIT; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 75 | 7 | `combat` | 81/180hp 30atk · [0]SNAP SHOT(T1 2/6), [1]SPUR JAB(T1 3/7) | [1]*DUST OUTLAW 118/118hp (0/9) | `tmove 1 6` — (3,5-3,6) 4T +TURN | Dealt 36 dmg; +1 EXTRA TURN |
| 76 | 7 | `combat` | 81/180hp 30atk · [0]SNAP SHOT(T1 2/6), [1]SPUR JAB(T1 3/7) | [1]*DUST OUTLAW 82/118hp (0/9) | `tmove 1 4` — (3,2-4,2) 4C +TURN | Dealt 42 dmg; +1 EXTRA TURN |
| 77 | 7 | `combat` | 81/180hp 30atk · [0]SNAP SHOT(T1 5/6), [1]SPUR JAB(T1 3/7) | [1]*DUST OUTLAW 40/118hp (0/9) | `tmove 1 6` — (3,1-4,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 40 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 78 | 7 | `bounty_draft` | 81/180hp 30atk · [0]SNAP SHOT(T1 2/6), [1]SPUR JAB(T1 3/7) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 8 (HP 81->155) |
| 79 | 8 | `combat` | 155/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 6` — (2,1-2,2) 4C +TURN | +1 EXTRA TURN |
| 80 | 8 | `combat` | 155/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 3` — (1,3-1,4) 3X ~30dmg+3G +3gold | Dealt 30 dmg; Took 17 dmg |
| 81 | 8 | `combat` | 138/210hp 30atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 110/140hp (4/8) · [1]DUST OUTLAW 124/124hp (4/9) | `move 5` — (3,5-3,6) 4C +TURN | +1 EXTRA TURN |
| 82 | 8 | `combat` | 138/210hp 30atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 110/140hp (4/8) · [1]DUST OUTLAW 124/124hp (4/9) | `move 7` — (4,5-4,6) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 79 dmg; +1 EXTRA TURN |
| 83 | 8 | `combat` | 138/210hp 30atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 31/140hp (4/8) · [1]DUST OUTLAW 124/124hp (4/9) | `tmove 0 3` — (2,3-3,3) 3S+3T +3star | (2,3-3,3) 3S+3T +3star |
| 84 | 8 | `combat` | 138/210hp 30atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 3/7) | [0]*DYNAMITE KID 31/140hp (7/8) · [1]DUST OUTLAW 124/124hp (7/9) | `tmove 0 0` — (0,7-1,7) 3T | Dealt 31 dmg; KO'd DYNAMITE KID; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 85 | 8 | `combat` | 118/210hp 30atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 3/7) | [1]*DUST OUTLAW 124/124hp (0/9) | `move 1` — (1,4-2,4) 3S +3star | Took 16 dmg |
| 86 | 8 | `combat` | 102/210hp 30atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 6/7) | [1]*DUST OUTLAW 124/124hp (0/9) | `tmove 1 0` — (0,3-0,4) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 43 dmg; +1 EXTRA TURN |
| 87 | 8 | `combat` | 102/210hp 30atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 2/7) | [1]*DUST OUTLAW 81/124hp (0/9) | `tmove 1 7` — (6,6-6,7) 3T | Took 16 dmg |
| 88 | 8 | `combat` | 86/210hp 30atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 2/7) | [1]*DUST OUTLAW 81/124hp (0/9) | `tmove 1 0` — (4,3-4,4) 3C | (4,3-4,4) 3C |
| 89 | 8 | `combat` | 86/210hp 30atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 2/7) | [1]*DUST OUTLAW 81/124hp (0/9) | `tmove 1 0` — (3,2-3,3) 3S +3star | (3,2-3,3) 3S +3star |
| 90 | 8 | `combat` | 86/210hp 30atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 5/7) | [1]*DUST OUTLAW 81/124hp (0/9) | `tmove 1 2` — (2,5-3,5) 3X ~30dmg | Dealt 30 dmg |
| 91 | 8 | `combat` | 86/210hp 30atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 5/7) | [1]*DUST OUTLAW 51/124hp (0/9) | `tmove 1 2` — (1,6-2,6) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 43 dmg; +1 EXTRA TURN |
| 92 | 8 | `combat` | 86/210hp 30atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 1/7) | [1]*DUST OUTLAW 8/124hp (0/9) | `tmove 1 3` — (0,4-1,4) 4X ~44dmg +TURN | Dealt 8 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 93 | 8 | `bounty_draft` | 86/210hp 30atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 1/7) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 9 (HP 86->128) |
| 94 | 9 | `combat` | 128/210hp 34atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 0` — (0,3-0,4) 3X ~34dmg | Dealt 34 dmg; Took 17 dmg |
| 95 | 9 | `combat` | 111/210hp 34atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 112/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 5` — (3,0-3,1) 3X ~34dmg | Dealt 34 dmg |
| 96 | 9 | `combat` | 111/210hp 34atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 78/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 6` — (4,4-5,4) 4S +TURN +4star | +1 EXTRA TURN |
| 97 | 9 | `combat` | 111/210hp 34atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 4/7) | [0]*DYNAMITE KID 78/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 1` — (1,4-2,4) 4T +TURN | +1 EXTRA TURN |
| 98 | 9 | `combat` | 111/210hp 34atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 4/7) | [0]*DYNAMITE KID 78/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 6` — (4,5-4,6) 4T +TURN | +1 EXTRA TURN |
| 99 | 9 | `combat` | 111/210hp 34atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 4/7) | [0]*DYNAMITE KID 78/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 1` — (2,5-3,5) 5S +TURN FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 49 dmg; +1 EXTRA TURN |
| 100 | 9 | `combat` | 111/210hp 34atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 2/7) | [0]*DYNAMITE KID 29/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 1` — (2,2-2,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 29 dmg; KO'd DYNAMITE KID; Took 15 dmg |
| 101 | 9 | `combat` | 96/210hp 34atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 2/7) | [1]*RATTLER BANDIT 140/140hp (5/8) | `tmove 1 1` — (0,2-1,2) 4T +TURN | +1 EXTRA TURN |
| 102 | 9 | `combat` | 96/210hp 34atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 2/7) | [1]*RATTLER BANDIT 140/140hp (5/8) | `tmove 1 0` — (0,1-1,1) 3X ~34dmg | Dealt 34 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 103 | 9 | `combat` | 78/210hp 34atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 2/7) | [1]*RATTLER BANDIT 106/140hp (0/8) | `tmove 1 4` — (2,4-2,5) 3S +3star | (2,4-2,5) 3S +3star |
| 104 | 9 | `combat` | 78/210hp 34atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 5/7) | [1]*RATTLER BANDIT 106/140hp (0/8) | `tmove 1 2` — (4,0-5,0) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 49 dmg; +1 EXTRA TURN |
| 105 | 9 | `combat` | 78/210hp 34atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 1/7) | [1]*RATTLER BANDIT 57/140hp (0/8) | `tmove 1 0` — (1,3-1,4) 3D | Took 15 dmg |
| 106 | 9 | `combat` | 63/210hp 34atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 1/7) | [1]*RATTLER BANDIT 57/140hp (0/8) | `tmove 1 0` — (2,4-3,4) 3T | (2,4-3,4) 3T |
| 107 | 9 | `combat` | 63/210hp 34atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 1/7) | [1]*RATTLER BANDIT 57/140hp (0/8) | `tmove 1 0` — (3,2-3,3) 3T | Cast SNAP SHOT; Dealt 57 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 108 | 9 | `bounty_draft` | 63/210hp 34atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 1/7) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 10 (HP 63->105) |
| 109 | 10 | `combat` | 105/210hp 38atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 1 0` — [target 1] (0,2-0,3) 3S +3star | Targeted [1] RATTLER BANDIT; (0,2-0,3) 3S +3star |
| 110 | 10 | `combat` | 105/210hp 38atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 146/146hp (3/8) | `tmove 1 1` — (0,4-1,4) 3X ~38dmg | Dealt 38 dmg; Took 18 dmg |
| 111 | 10 | `combat` | 87/210hp 38atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [0]CANYON BRUTE 219/219hp (7/10) · [1]*RATTLER BANDIT 108/146hp (3/8) | `tmove 1 0` — (0,2-1,2) 3X ~38dmg | Dealt 38 dmg; Enemy cast CANYON BRUTE: HEAVY BLAST; Took 28 dmg |
| 112 | 10 | `combat` | 59/210hp 38atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 1/7) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 70/146hp (3/8) | `tmove 1 2` — (1,4-2,4) 4T +TURN | +1 EXTRA TURN |
| 113 | 10 | `combat` | 59/210hp 38atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 1/7) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 70/146hp (3/8) | `tmove 1 4` — (2,5-2,6) 4C +TURN | +1 EXTRA TURN |
| 114 | 10 | `combat` | 59/210hp 38atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 4/7) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 70/146hp (3/8) | `tmove 1 14` — (5,4-5,5) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 55 dmg; +1 EXTRA TURN |
| 115 | 10 | `combat` | 59/210hp 38atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 0/7) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 15/146hp (3/8) | `tmove 1 2` — (0,4-0,5) 3X ~38dmg | Dealt 15 dmg; KO'd RATTLER BANDIT; Took 52 dmg |
| 116 | 10 | `combat` | 7/210hp 38atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 0/7) | [0]*CANYON BRUTE 219/219hp (6/10) | `tmove 0 9` — (5,3-6,3) 3T+3C | Took 7 dmg; Defeated on Lv 10 |

<details>
<summary>Board States & Raw JSON Replies by Turn (116 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":16} -> move 16 | tok=964p(384c)+5o 1138ms
  r0:CXSXGCXG r1:GXSXXCXX r2:CGCDXGCG r3:DSTSSXTT r4:XCDTSGSG r5:CTTDGSGS r6:TCTCSGTG
#002 Lv01 T02 [combat] reply={"m":2} -> move 2 | tok=941p(256c)+5o 542ms
  r0:CXSXGXXG r1:GXSXXGXX r2:CGCDDXCG r3:DSTSDCTT r4:XCDTGCSG r5:CTTDXGGS r6:TCTCXXTG
#003 Lv01 T03 [combat] reply={"m":1} -> move 1 | tok=854p(256c)+5o 588ms
  r0:CXSCCTGC r1:GXSXGGXG r2:CGCDDXCG r3:DSTSDCTT r4:XCDTGCSG r5:CTTDXGGS r6:TCTCXXTG
#004 Lv01 T04 [combat] reply={"m":4} -> move 4 | tok=784p(256c)+5o 758ms
  r0:CXSCCTCX r1:GXSXCTXC r2:CGCDDXCG r3:DSTSDCTT r4:XCDTGCSG r5:CTTDXGGS r6:TCTCXXTG
#005 Lv01 T05 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=821p(256c)+9o 770ms
  r0:CSDDCTCX r1:GXGCCTXC r2:CXGXDXCG r3:DGXDDCTT r4:XSXSGCSG r5:CCSDXGGS r6:TTSDXXTG
#006 Lv01 T05 [bounty_draft] reply={"p":2} -> pick 2 | tok=556p(256c)+5o 764ms
#007 Lv02 T01 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=776p(384c)+9o 1121ms
  r0:XGDXTSGG r1:CDTXGSGC r2:TDSGTGXD r3:SCGTSDDT r4:CGGCCXXD r5:XTCDXGSG r6:XTSDDCGG
#008 Lv02 T02 [combat] reply={"m":4} -> move 4 | tok=885p(256c)+5o 555ms
  r0:XGDXTTXS r1:CDTXTGTG r2:TDSGGSGC r3:SCGTTSGD r4:CGGCSGXT r5:XTCDCGSG r6:XTSDDCGG
#009 Lv02 T03 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=762p(256c)+9o 1113ms
  r0:XGDSDXGS r1:CDTXDTXG r2:TDSXTSTC r3:SCGTGSGD r4:CGGCSGXT r5:XTCDCGSG r6:XTSDDCGG
#010 Lv02 T04 [combat] reply={"m":7} -> move 7 | tok=720p(256c)+5o 633ms
  r0:XGDSSCTS r1:CDTXDCDG r2:TDSXDSDC r3:SCGTSGGD r4:CGGCSTGT r5:XTCDCSSG r6:XTSDDCGG
#011 Lv02 T05 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=734p(256c)+9o 1096ms
  r0:XGDSSDGC r1:CDTXDCGS r2:TDSXDCCG r3:SCGTSSDC r4:CGGCSGGD r5:XTCDCSDS r6:XTSDDCDG
#012 Lv02 T05 [bounty_draft] reply={"p":1} -> pick 1 | tok=556p(256c)+5o 904ms
#013 Lv03 T01 [combat] reply={"m":1} -> move 1 | tok=892p(384c)+5o 1003ms
  r0:GDXCCDCC r1:DSDDGSDD r2:SGDSTGSG r3:GDCTTXCT r4:TDTTGSXT r5:GTCGGXDD r6:GSXTSDSD
#014 Lv03 T02 [combat] reply={"m":11} -> move 11 | tok=864p(256c)+5o 887ms
  r0:STCDCDCC r1:GSXCGSDD r2:SGDSTGSG r3:GDCTTXCT r4:TDTTGSXT r5:GTCGGXDD r6:GSXTSDSD
#015 Lv03 T03 [combat] reply={"m":6} -> move 6 | tok=754p(256c)+5o 887ms
  r0:XDXTCDCC r1:STCDGSDD r2:DSXCTGSG r3:SGDSTXCT r4:SDCTGSXT r5:GDCGGXDD r6:SSXTSDSD
#016 Lv03 T04 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=717p(256c)+9o 1063ms
  r0:CTCSSXTC r1:DCTTCTGD r2:DSSDGCCG r3:CDCXTGCT r4:XTSSTTDT r5:GGDTGCSD r6:SSCTSXCD
#017 Lv03 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=736p(256c)+9o 980ms
  r0:CTCSXGSC r1:DCTTGTDC r2:DSSDSGSG r3:CDCXCXTT r4:XTSSTTCX r5:GGDTGCSG r6:SSCTSXCT
#018 Lv03 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=716p(256c)+9o 715ms
  r0:XTTGDGSC r1:TDGXXTDC r2:SGCDGGSG r3:CSCXCXTT r4:XTSSTTCX r5:GGDTGCSG r6:SSCTSXCT
#019 Lv03 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=691p(256c)+9o 748ms
  r0:STGTXCGT r1:XDGGDSCC r2:SGCXXGDC r3:CSCDGGSG r4:XTSXCXCX r5:GGDSGCSG r6:SSCTSXCT
#020 Lv03 T08 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=800p(256c)+9o 619ms
  r0:SCTSXGCT r1:XTGTXCGC r2:SDCXDSCC r3:CSCDXGDG r4:XTSXGGSX r5:GGDSGXSG r6:SSCTSXCT
#021 Lv03 T09 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=811p(256c)+9o 794ms
  r0:SCTSSGCT r1:XTGTGCGC r2:SDCDGSCC r3:CSCDCGDG r4:XTSXGGSX r5:GGDSSXSG r6:SSCTSXCT
#022 Lv03 T10 [combat] reply={"t":1,"m":11} -> tmove 1 11 | tok=815p(256c)+9o 714ms
  r0:SCTSCGCT r1:XTGTTCGC r2:SDCDGSCC r3:CSCDGCDG r4:XTSXXGSX r5:GGDSDXSG r6:SSCTXXCT
#023 Lv03 T10 [bounty_draft] reply={"p":1} -> pick 1 | tok=559p(256c)+5o 736ms
#024 Lv04 T01 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=739p(384c)+9o 588ms
  r0:DSCGDTGT r1:GTSGDXGS r2:CDCSTSTS r3:XSTGSGGT r4:GSGSSTDC r5:DTDCDTTX r6:STXGTCGG
#025 Lv04 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=674p(256c)+9o 495ms
  r0:DSGGXDTX r1:GTCCTXTT r2:CDCXDDSS r3:XSTGSCTS r4:GSGGSTDC r5:DTDCDXTX r6:STXGTCGG
#026 Lv04 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=688p(256c)+9o 589ms
  r0:DSTXCTSD r1:GTCCSDTX r2:CDCDXDSS r3:XSTGCCTS r4:GSGGTTDC r5:DTDCDXTX r6:STXGTCGG
#027 Lv04 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=699p(256c)+9o 602ms
  r0:DGGDCGSD r1:GSXXCDTX r2:CDXTSDSS r3:XSCDXCTS r4:GSTGCTDC r5:DTGXTXTX r6:STXCTCGG
#028 Lv04 T05 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=732p(256c)+9o 575ms
  r0:DGSCCGSD r1:DSDDCDTX r2:CDXTSDSS r3:XSCDXCTS r4:GSTGCTDC r5:DTGXTXTX r6:STXCTCGG
#029 Lv04 T06 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=781p(256c)+9o 715ms
  r0:DCCTCGSD r1:DSSCCDTX r2:CSXTSDSS r3:XTCDXCTS r4:GGTGCTDC r5:DTGXTXTX r6:STXCTCGG
#030 Lv04 T07 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=810p(256c)+9o 845ms
  r0:SSGCCGSD r1:DGCTCDTX r2:DSSCSDSS r3:CSXTXCTS r4:XCCDCTDC r5:DSTXTXTX r6:SSXCTCGG
#031 Lv04 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=701p(256c)+9o 774ms
  r0:DCDCTGSD r1:GTGCSDTX r2:DGCTDDSS r3:XCXTXCTS r4:GCCDCTDC r5:DSTXTXTX r6:SSXCTCGG
#032 Lv04 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=686p(256c)+9o 673ms
  r0:SGXXTGSD r1:DGDCSDTX r2:DXTTDDSS r3:GGXTXCTS r4:GSCDCTDC r5:DGTXTXTX r6:SSXCTCGG
#033 Lv04 T10 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=733p(256c)+9o 672ms
  r0:SDTCTGSD r1:DCSDTDTX r2:DTXXSDSS r3:GSDCDCTS r4:GSCDCTDC r5:DGTXTXTX r6:SSXCTCGG
#034 Lv04 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=708p(256c)+9o 814ms
  r0:XCXDCTSD r1:DCCGSDTX r2:STXDCXSS r3:DDCGCDTS r4:GTTDXCDC r5:GTGTSSTX r6:DGGXSXGG
#035 Lv04 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=685p(256c)+9o 555ms
  r0:TCXDTTSD r1:DCCGSDTX r2:CTXDTXSS r3:XDCGSDTS r4:DTTDXCDC r5:STGTSSTX r6:DDGXSXGG
#036 Lv04 T13 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=693p(256c)+9o 634ms
  r0:TCXDXTTD r1:DCCGSDXX r2:CTXDTXSS r3:XDCGSDTS r4:DTTDXCDC r5:STGTSSTX r6:DDGXSXGG
#037 Lv04 T13 [bounty_draft] reply={"p":2} -> pick 2 | tok=558p(256c)+5o 496ms
#038 Lv05 T01 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=766p(256c)+9o 605ms
  r0:TGXGDTTS r1:XDDGGSCG r2:DDCSTTCS r3:CTTXXGDS r4:CDXGXXDC r5:GSSTDGGT r6:XCCSCDTS
#039 Lv05 T02 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=659p(256c)+9o 783ms
  r0:XSSDXSTS r1:TGDTDTCG r2:XDXSGSCS r3:CTCSTTDS r4:CDTGXGDC r5:GSSTDGGT r6:XCCSCDTS
#040 Lv05 T03 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=676p(256c)+9o 763ms
  r0:XSTDGSTS r1:TGTGXTCG r2:XDXSGSCS r3:CTCCTTDS r4:CDTGXGDC r5:GSSTDGGT r6:XCCSCDTS
#041 Lv05 T04 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=656p(256c)+9o 551ms
  r0:XSTSDSTS r1:TGTDXSCG r2:XDXDGTCS r3:CTCCTTDS r4:CDTGXGDC r5:GSSTDGGT r6:XCCSCDTS
#042 Lv05 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=643p(256c)+9o 715ms
  r0:XGCSDSTC r1:TSTSXSCT r2:XGTDGTCS r3:CDXDTTDG r4:CTCCXGDC r5:GDTGDGGT r6:XCCTCDTS
#043 Lv05 T06 [combat] reply={"m":0} -> move 0 | tok=690p(256c)+5o 671ms
  r0:XGCSDSSG r1:TSTSXSTT r2:XGTDGTXT r3:CDXDTTDG r4:CTCCXGDC r5:GDTGDGGT r6:XCCTCDTS
#044 Lv05 T07 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=711p(256c)+9o 796ms
  r0:XGCDCCXX r1:TSTSXSTX r2:XGTDGTXS r3:CDXDTTDG r4:CTCCXGDC r5:GDTGDGGT r6:XCCTCDTS
#045 Lv05 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=657p(256c)+9o 539ms
  r0:XSGTCCXX r1:TGCDXSTC r2:XSTSGTSS r3:CGTDTTDG r4:CDXDXGDC r5:GTCCDGGT r6:XDTGTDTS
#046 Lv05 T09 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=660p(256c)+9o 528ms
  r0:XSDXCDGS r1:TGGTXDXX r2:XSCDXTTC r3:CGTDGTDG r4:CDXSXGDC r5:GTCCDGGT r6:XDTGTDTS
#047 Lv05 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=696p(256c)+9o 765ms
  r0:XSXGSGGS r1:TGGTGDXX r2:XSCDXTTC r3:CGTDCTDG r4:CDXSGGDC r5:GTCCDGGT r6:XDTGTDTS
#048 Lv05 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=626p(256c)+9o 517ms
  r0:XCDSCGGS r1:TSXTSDXX r2:XSCDXTTC r3:CGTDCTDG r4:CDXSGGDC r5:GTCCDGGT r6:XDTGTDTS
#049 Lv05 T12 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=766p(256c)+9o 670ms
  r0:XCDCDTCS r1:TSDSSCSX r2:XSXTTGGC r3:CGCDCDXG r4:CDTDSTTC r5:GTXSXTDT r6:XDTGTGTS
#050 Lv05 T13 [combat] reply={"m":4} -> move 4 | tok=699p(256c)+5o 776ms
  r0:XCDCXCTC r1:TSDSXXDT r2:XSXTSXGS r3:CGCDTTCX r4:CDTDCCSC r5:GTXSSDXC r6:XDTGXGDS
#051 Lv05 T14 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=715p(256c)+9o 553ms
  r0:XCDCSXDC r1:TSDSXCTC r2:XSXTXXDT r3:CGCDSXGS r4:CDTDTTSX r5:GTXSSDXC r6:XDTGXGDS
#052 Lv05 T14 [power_draft] reply={"p":0} -> pick 0 | tok=588p(256c)+5o 689ms
#053 Lv06 T01 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=821p(256c)+9o 724ms
  r0:TDCTSDST r1:XTGDXCDT r2:SGTXSSTX r3:DGXXGGCT r4:DSDSSCSS r5:SXTSTDCT r6:STXTDDTT
#054 Lv06 T02 [combat] reply={"t":1,"m":11} -> tmove 1 11 | tok=875p(256c)+9o 756ms
  r0:TDCSTTDT r1:XTGCSCSX r2:SGTTSSXC r3:DGXTGGCG r4:DSDSSCSS r5:SXTSTDCT r6:STXTDDTT
#055 Lv06 T03 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=824p(256c)+9o 949ms
  r0:TDSCCSXD r1:XTSSTDDT r2:SGXDDTGX r3:DGDCXTDG r4:DSCDSGGS r5:SDGCGDXT r6:STTSDDTT
#056 Lv06 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=823p(256c)+9o 564ms
  r0:CSSCCSXD r1:DDSSTDDT r2:GCXDDTGX r3:TDGCXTDG r4:XTCDSGGS r5:SGGCGDXT r6:DTTSDDTT
#057 Lv06 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=782p(256c)+9o 634ms
  r0:CGTDCSXD r1:DDSCTDDT r2:GCXDDTGX r3:TDGCXTDG r4:XTCDSGGS r5:SGGCGDXT r6:DTTSDDTT
#058 Lv06 T06 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=770p(256c)+9o 929ms
  r0:CGTDCDCS r1:DDSCTSTT r2:GCXDDTGC r3:TDGCXTDG r4:XTCDSGGS r5:SGGCGDXT r6:DTTSDDTT
#059 Lv06 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=799p(256c)+9o 548ms
  r0:CGTDSCSC r1:DDSCCDCS r2:GCXDDSGC r3:TDGCXTDG r4:XTCDSGGS r5:SGGCGDXT r6:DTTSDDTT
#060 Lv06 T08 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=858p(256c)+9o 973ms
  r0:CGTGGDST r1:DDSDSDSS r2:GCXDDSGC r3:TDGCXTDG r4:XTCDSGGS r5:SGGCGDXT r6:DTTSDDTT
#061 Lv06 T09 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=799p(256c)+9o 962ms
  r0:CGTSGTDX r1:DDSGXGST r2:GCXDGDGC r3:TDGCXTDG r4:XTCDSGGS r5:SGGCGDXT r6:DTTSDDTT
#062 Lv06 T10 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=771p(256c)+9o 520ms
  r0:CGTSCSTT r1:DDSSGGTX r2:GCXDCSCT r3:TDGCXCSC r4:XTCDXDCS r5:SGGCSXDT r6:DTTSDGST
#063 Lv06 T11 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=736p(256c)+9o 598ms
  r0:CGGDSDTT r1:DDTCSSTX r2:GCXSCGCT r3:TDGDTSSC r4:XTCDGDCS r5:SGGCCSDT r6:DTTSDGST
#064 Lv06 T12 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=713p(256c)+9o 730ms
  r0:CGGDSTGC r1:DDTCSDTC r2:GCXSCSTD r3:TDGDTGCD r4:XTCDGDCT r5:SGGCCSDX r6:DTTSDGSC
#065 Lv06 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=725p(256c)+9o 597ms
  r0:CGGDSTGC r1:DDTDSTTC r2:GCXCCDTD r3:TDGDTGCD r4:XTCDGDCT r5:SGGCCSDX r6:DTTSDGSC
#066 Lv06 T14 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=694p(256c)+9o 887ms
  r0:CGGDSGTS r1:DDTDSTCX r2:GCXCCDGD r3:TDGDTGTC r4:XTCDGDXT r5:SGGCCSDX r6:DTTSDGSC
#067 Lv06 T15 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=696p(256c)+9o 689ms
  r0:STSTCGTS r1:CGSDSTCX r2:GCGTSDGD r3:TDXCCGTC r4:XTGDTDXT r5:SGGDGSDX r6:DTTSDGSC
#068 Lv06 T15 [bounty_draft] reply={"p":1} -> pick 1 | tok=586p(256c)+5o 628ms
#069 Lv07 T01 [combat] reply={"m":2} -> move 2 | tok=817p(256c)+5o 782ms
  r0:TGGCGCCS r1:XDSGCTTG r2:TTGSCCDG r3:TXDXXGSC r4:CCTTDGTX r5:CSTTSXTC r6:XDDCTSDG
#070 Lv07 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=742p(256c)+9o 602ms
  r0:TGGXSSDS r1:XDSCXTTG r2:TTGSCCDG r3:TXDXXGSC r4:CCTTDGTX r5:CSTTSXTC r6:XDDCTSDG
#071 Lv07 T03 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=784p(256c)+9o 844ms
  r0:TGCGGTDS r1:XDGDSSTG r2:TTSXSTDG r3:TDGSXGSC r4:CCTTDGTX r5:CSTTSXTC r6:XDDCTSDG
#072 Lv07 T04 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=757p(256c)+9o 577ms
  r0:TDXDGTDS r1:XDCDSSTG r2:TTSXSTDG r3:TDGSXGSC r4:CCTTDGTX r5:CSTTSXTC r6:XDDCTSDG
#073 Lv07 T05 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=748p(256c)+9o 775ms
  r0:TSXTXTDS r1:XDXDGSTG r2:TGCDSTDG r3:TTGXXGSC r4:CCTTDGTX r5:CSTTSXTC r6:XDDCTSDG
#074 Lv07 T06 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=739p(256c)+9o 603ms
  r0:TSTDDSDS r1:XDXCDTTG r2:TGXTXSDG r3:TTCDGTSC r4:CCGDSGTX r5:CSTTDGTC r6:XDDCSSDG
#075 Lv07 T07 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=750p(256c)+9o 607ms
  r0:TSTGTTXS r1:XDXGGSDG r2:TGXTSXTG r3:TTCGSTSC r4:CCGCDXTX r5:CSTTXGTC r6:XDDCSCDG
#076 Lv07 T08 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=766p(256c)+9o 974ms
  r0:TSTGTXTD r1:XDXGGTTS r2:TGXTSSGG r3:TTCGSXXG r4:CCGCDSXC r5:CSTTXGCC r6:XDDCSCTG
#077 Lv07 T09 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=812p(256c)+9o 981ms
  r0:TTSXTXTD r1:TSTDGTTS r2:XDXGSSGG r3:TGXTSXXG r4:TTGGDSXC r5:CSTTXGCC r6:XDDCSCTG
#078 Lv07 T09 [bounty_draft] reply={"p":0} -> pick 0 | tok=577p(256c)+5o 490ms
#079 Lv08 T01 [combat] reply={"m":6} -> move 6 | tok=876p(256c)+5o 739ms
  r0:GSCGXCDG r1:DTCXGXCD r2:XCSGXDDS r3:DTCSCGXX r4:XDXTSCTX r5:CCTTDGGC r6:TXCCTTGT
#080 Lv08 T02 [combat] reply={"m":3} -> move 3 | tok=935p(256c)+5o 528ms
  r0:GSTGXCDG r1:DTGXGXCD r2:XSSGXDDS r3:DTDSCGXX r4:XDXTSCTX r5:CCTTDGGC r6:TXCCTTGT
#081 Lv08 T03 [combat] reply={"m":5} -> move 5 | tok=850p(256c)+5o 696ms
  r0:GSTGCGST r1:DTGSDCXG r2:XSSTGCDD r3:DTDSDGCS r4:XDXTSCTX r5:CCTTDGGC r6:TXCCTTGT
#082 Lv08 T04 [combat] reply={"m":7} -> move 7 | tok=912p(256c)+5o 696ms
  r0:GSTGCXST r1:DTGSDTXG r2:XSSTGXDD r3:DTDSDCGS r4:XDXTSGTX r5:CCTTDGGC r6:TXCCTTGT
#083 Lv08 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=821p(256c)+9o 581ms
  r0:GSTGCXXT r1:DTGSDTTG r2:XSSTGXCD r3:DTDSDCDS r4:XDXTSTSX r5:CCTTDGXC r6:TXCCTTDT
#084 Lv08 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=790p(256c)+9o 878ms
  r0:CXDSCXXT r1:GGTTDTTG r2:DSTTGXCD r3:XTGCDCDS r4:XTXGSTSX r5:CCTSDGXC r6:TXCCTTDT
#085 Lv08 T07 [combat] reply={"m":1} -> move 1 | tok=803p(256c)+5o 635ms
  r0:CXDSXXSD r1:GGTSSGTG r2:DSTTCXXD r3:XTGTSGDS r4:XTXGSTSX r5:CCTSDGXC r6:TXCCTTDT
#086 Lv08 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=786p(256c)+9o 696ms
  r0:CXDCSGXD r1:GGDSTXSG r2:DSTSGGTD r3:XTGTSGDS r4:XTXGCTSX r5:CCTSDGXC r6:TXCCTTDT
#087 Lv08 T09 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=746p(256c)+9o 855ms
  r0:CXDGCGXD r1:GGDCTXSG r2:DSTXGGTD r3:XTGTSGDS r4:XTXGCTSX r5:CCTSDGXC r6:TXCCTTDT
#088 Lv08 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=690p(256c)+9o 835ms
  r0:CDTGSTXD r1:GGCSTDXG r2:DXSXDGSD r3:XGDGCXTS r4:TSDCSGDX r5:CCTSCTSC r6:TXCCDGXD
#089 Lv08 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=671p(256c)+9o 585ms
  r0:GXTGXTXD r1:CDTSTDXG r2:GGCXCGSD r3:DXSGSXTS r4:XGDSTGDX r5:TSDSDTSC r6:TXTCDGXD
#090 Lv08 T12 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=710p(256c)+9o 820ms
  r0:GXGCSTXD r1:CDSGCDXG r2:GGTXXGSD r3:DXGGSXTS r4:XGDSTGDX r5:TSDXDTSC r6:TXTCDGXD
#091 Lv08 T13 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=695p(256c)+9o 508ms
  r0:XGGDDXXD r1:GXGXSSXG r2:CDSCCDSD r3:DXTGSGTS r4:XGDSTGDX r5:TSDXDTSC r6:TXTCDGXD
#092 Lv08 T14 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=792p(256c)+9o 754ms
  r0:XGGDXXGD r1:GXGXDXXG r2:CDSCCDXD r3:DXTGSGTS r4:XGDSTGDX r5:TSDXDTSC r6:TXTCDGXD
#093 Lv08 T14 [bounty_draft] reply={"p":0} -> pick 0 | tok=577p(256c)+5o 510ms
#094 Lv09 T01 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=850p(256c)+9o 536ms
  r0:TSGXDXXG r1:TSGCSDTC r2:XCXCGDCS r3:DTSXCCTS r4:XTTDTSCC r5:SXXDSDTG r6:GSGGDXTC
#095 Lv09 T02 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=855p(256c)+9o 508ms
  r0:GCXGTSSG r1:TCGCSDTC r2:TTGCGDCS r3:XCXXCCTS r4:DTSDTSCC r5:STTDSDTG r6:GSGGDXTC
#096 Lv09 T03 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=775p(256c)+9o 442ms
  r0:GCSTGTSG r1:TCXCTSTC r2:TTGSSDCS r3:CDGXGDTS r4:DCSSTSCC r5:SCTDSDTG r6:GSGCGXTC
#097 Lv09 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=862p(256c)+9o 561ms
  r0:GCTGDCSG r1:TCSTGTTC r2:TTXCTSCS r3:CDGSSTTS r4:DCGXGTCC r5:SCTDTSTG r6:GSGCGXTC
#098 Lv09 T05 [combat] reply={"m":6} -> move 6 | tok=850p(256c)+5o 580ms
  r0:GCTXTSDG r1:TCSGDCSC r2:TTXCGSCS r3:CDGSSTTS r4:DCGXGTCC r5:SCTDTSTG r6:GSGCGXTC
#099 Lv09 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=786p(256c)+9o 618ms
  r0:GCTXTSCG r1:TCSGDCXC r2:TTXCGSXS r3:CDGSSTSS r4:DCGXGCDC r5:SCTDTSSG r6:GSGCGXCC
#100 Lv09 T07 [combat] reply={"m":1} -> move 1 | tok=781p(256c)+5o 834ms
  r0:GCTGXDDT r1:TCSXTSCG r2:TTXGDCXC r3:CDGCGTXS r4:DCGXGCDC r5:SCTDTSSG r6:GSGCGXCC
#101 Lv09 T08 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=799p(256c)+9o 1065ms
  r0:XXTTXDDT r1:GTGTTSCG r2:TDSSDCXC r3:DTTGGTXS r4:DDSCGCDC r5:SSTDTSSG r6:GSGCGXCC
#102 Lv09 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=755p(256c)+9o 795ms
  r0:XSXTTDDT r1:GXGTXSCG r2:TDSSDCXC r3:DTTGGTXS r4:DDSCGCDC r5:SSTDTSSG r6:GSGCGXCC
#103 Lv09 T10 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=770p(256c)+9o 575ms
  r0:CCDTTGCT r1:GSGTXDDT r2:TDSSDSXG r3:DTTGGTXS r4:DDSCGCDC r5:SSTDTSSG r6:GSGCGXCC
#104 Lv09 T11 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=713p(256c)+9o 620ms
  r0:CTGDCGCT r1:GCDTTDDT r2:TXGTXDXG r3:TSTGGTXS r4:DSSCGCDC r5:SXTDTSSG r6:GCGCGXCC
#105 Lv09 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=695p(256c)+9o 1186ms
  r0:XTGXSGCT r1:CTXDCDDT r2:GCGTTDXG r3:TXDTXTXS r4:TSTCGCDC r5:DXTDTSSG r6:GCGCGXCC
#106 Lv09 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=678p(256c)+9o 708ms
  r0:XTDDXGGT r1:CTGCSGCT r2:GCGTTDXG r3:TXDTXTXS r4:TSTCGCDC r5:DXTDTSSG r6:GCGCGXCC
#107 Lv09 T14 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=633p(256c)+9o 998ms
  r0:XTDDTSCT r1:CTGDXTCT r2:GCGCSGXG r3:TXDTXDXS r4:TSTCGCDC r5:DXTDTSSG r6:GCGCGXCC
#108 Lv09 T14 [bounty_draft] reply={"p":0} -> pick 0 | tok=578p(256c)+5o 802ms
#109 Lv10 T01 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=754p(256c)+9o 908ms
  r0:XSSXSSTD r1:GTSCTXXC r2:CXTGTTXD r3:CSXSDSCS r4:TTGTXDDC r5:XDXSDSGT r6:XDGCTTCC
#110 Lv10 T02 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=838p(256c)+9o 1017ms
  r0:XSXTXCTD r1:GTSTTXXC r2:CXTGTTXD r3:CSXSDSCS r4:TTGTXDDC r5:XDXSDSGT r6:XDGCTTCC
#111 Lv10 T03 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=809p(256c)+9o 550ms
  r0:XDDXXGCD r1:GSXGGTTC r2:CTSDTCXD r3:CSGSDSCS r4:TTGTXDDC r5:XDXSDSGT r6:XDGCTTCC
#112 Lv10 T04 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=828p(256c)+9o 1088ms
  r0:XSXCGGCD r1:GDDTXTTC r2:CSTCTCXD r3:CTXDDSCS r4:TTDTXDDC r5:XDSSDSGT r6:XDXCTTCC
#113 Lv10 T05 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=869p(256c)+9o 645ms
  r0:XSXGXGCD r1:GDDCGGCC r2:CSTCXCXD r3:CTXDDSCS r4:TTDTXDDC r5:XDSSDSGT r6:XDXCTTCC
#114 Lv10 T06 [combat] reply={"t":1,"m":14} -> tmove 1 14 | tok=893p(256c)+9o 861ms
  r0:XSXGXXCT r1:GDDCGGCD r2:CSTCXGSC r3:CTXDDXGD r4:TTDTXDDC r5:XDSSDSGT r6:XDXCTTCC
#115 Lv10 T07 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=940p(256c)+9o 586ms
  r0:XSGSSXTT r1:GDXGXXCD r2:CSDGXGCC r3:CTTCGGSD r4:TTXCXXGC r5:XDDTXDGT r6:XDXCTTCC
#116 Lv10 T08 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=778p(256c)+9o 608ms
  r0:XSXDCDTT r1:GDGSTCCD r2:CSDTGXCC r3:CTTCGGSD r4:TTXCTXGC r5:XDDTSDGT r6:XDXCTTCC
```

</details>
