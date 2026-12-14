# Game 13 — DEFEAT @ LV 10

- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 10** (`defeat`, Level `10/15`, Stage `2`)
- **Final Hero:** LV `10` | HP `0/180` | SHD `0` | ATK `44` | Mult `1.45x`
- **Final Powers (2/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] QUICK DRAW` (T2 star, 10g)
- **Bounties Picked (8):** `bandolier_charge`, `iron_sights`, `iron_sights`, `iron_sights`, `iron_sights`, `bandolier_charge`, `iron_sights`, `bandolier_charge`
- **Combat Telemetry:** `82` swaps | `25` extra turns | `1877` dmg dealt | `421` dmg taken
- **LLM Usage & Timing:** `91` decisions (`0` fallbacks) | Prompt `69,461` tok (Cached `24,192` tok, `34.8%`) | Completion `735` tok | Total `70,196` tok | `67.24s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 1` — (3,0-3,1) 4X ~26dmg +TURN | Dealt 26 dmg; +1 EXTRA TURN |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 42/68hp | `tmove 0 4` — (5,0-6,0) 3X ~18dmg | Dealt 18 dmg; Took 10 dmg |
| 3 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 24/68hp | `tmove 0 7` — (4,2-4,3) 4C +TURN | Dealt 22 dmg; +1 EXTRA TURN |
| 4 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/68hp | `tmove 0 3` — (0,3-1,3) 4C +TURN | +1 EXTRA TURN |
| 5 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/68hp | `move 10` — (5,5-6,5) 3S | Took 10 dmg |
| 6 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/68hp | `tmove 0 5` — (4,4-4,5) 3S | +1 EXTRA TURN |
| 7 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 2/68hp | `tmove 0 2` — (2,6-2,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 2 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 8 | 1 | `bounty_draft` | 160/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 2 (HP 160->180) |
| 9 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `tmove 0 6` — (4,3-4,4) 4X ~29dmg +TURN | Dealt 29 dmg; +1 EXTRA TURN |
| 10 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 58/87hp | `tmove 0 1` — (2,1-2,2) 4S +TURN | +1 EXTRA TURN |
| 11 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 58/87hp | `tmove 0 5` — (3,4-3,5) 3D | Took 11 dmg |
| 12 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 58/87hp | `tmove 0 0` — (0,1-0,2) 3S | Dealt 24 dmg |
| 13 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 34/87hp | `tmove 0 2` — (3,1-4,1) 3D | Dealt 34 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 14 | 2 | `bounty_draft` | 169/180hp 20atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 3 (HP 169->180) |
| 15 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 8` — (3,1-3,2) 3X ~24dmg | Dealt 24 dmg |
| 16 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 17` — (5,2-5,3) 4C +TURN | +1 EXTRA TURN |
| 17 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 7` — (3,1-3,2) 4S+4T +TURN | +1 EXTRA TURN |
| 18 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 2` — (1,2-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 99 dmg; KO'd DUST DRIFTER |
| 19 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 31/77hp | `tmove 1 7` — (5,1-5,2) 3T+3C | (5,1-5,2) 3T+3C |
| 20 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 31/77hp | `tmove 1 0` — (3,2-3,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 31 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 21 | 3 | `bounty_draft` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 4 (HP 180->180) |
| 22 | 4 | `combat` | 180/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (1,0-1,1) 3X ~28dmg | Dealt 28 dmg; Took 12 dmg |
| 23 | 4 | `combat` | 168/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 70/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 8` — (4,6-5,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 53 dmg |
| 24 | 4 | `combat` | 168/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 17/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 11` — (3,6-3,7) 5T +TURN | Dealt 17 dmg; KO'd CATTLE RUSTLER; +1 EXTRA TURN |
| 25 | 4 | `combat` | 168/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 4` — (2,3-2,4) 3X ~28dmg | Dealt 28 dmg |
| 26 | 4 | `combat` | 168/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 53/81hp | `tmove 1 0` — (1,2-2,2) 4C +TURN | +1 EXTRA TURN |
| 27 | 4 | `combat` | 168/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 53/81hp | `tmove 1 11` — (5,2-5,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 53 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 28 | 4 | `bounty_draft` | 168/180hp 28atk · [0]SNAP SHOT(T1 3/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 5 (HP 168->180) |
| 29 | 5 | `combat` | 180/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 13` — [target 1] (5,2-6,2) 5C +TURN | Targeted [1] CATTLE RUSTLER; +1 EXTRA TURN |
| 30 | 5 | `combat` | 180/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 103/103hp | `tmove 1 5` — (2,2-3,2) 4G+3C +TURN +4gold | +1 EXTRA TURN |
| 31 | 5 | `combat` | 180/180hp 32atk · [0]SNAP SHOT(T1 4/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 103/103hp | `tmove 1 8` — (4,3-4,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 61 dmg; Took 28 dmg |
| 32 | 5 | `combat` | 152/180hp 32atk · [0]SNAP SHOT(T1 1/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 42/103hp | `tmove 1 0` — (1,1-1,2) 3S | Cast SNAP SHOT; Dealt 42 dmg; KO'd CATTLE RUSTLER; +1 EXTRA TURN |
| 33 | 5 | `combat` | 152/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 7` — (5,0-5,1) 4X ~46dmg +TURN | Dealt 46 dmg; +1 EXTRA TURN |
| 34 | 5 | `combat` | 152/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 95/141hp | `tmove 0 0` — (1,3-2,3) 3G +3gold | (1,3-2,3) 3G +3gold |
| 35 | 5 | `combat` | 152/180hp 32atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 95/141hp | `tmove 0 6` — (3,7-4,7) 3X ~32dmg | Dealt 32 dmg |
| 36 | 5 | `combat` | 152/180hp 32atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 63/141hp | `move 0` — (2,5-2,6) 3D | Took 54 dmg |
| 37 | 5 | `combat` | 98/180hp 32atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 63/141hp | `tmove 0 4` — (2,5-3,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 61 dmg; Took 15 dmg |
| 38 | 5 | `combat` | 83/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 2/141hp | `tmove 0 0` — (0,0-0,1) 3X ~32dmg | Dealt 2 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 39 | 5 | `power_draft` | 83/180hp 32atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Drafted QUICK DRAW (T2 star) | Drafted QUICK DRAW (T2 star); Started Lv 6 (HP 83->119) |
| 40 | 6 | `combat` | 119/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 8` — (6,0-6,1) 3X ~32dmg | Dealt 32 dmg; Took 14 dmg |
| 41 | 6 | `combat` | 105/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DUST OUTLAW 81/113hp (4/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (1,5-2,5) 3G +3gold | Took 36 dmg |
| 42 | 6 | `combat` | 69/180hp 32atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 0/10) | [0]*DUST OUTLAW 81/113hp (4/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (1,5-1,6) 3X ~32dmg | Dealt 32 dmg |
| 43 | 6 | `combat` | 69/180hp 32atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 0/10) | [0]*DUST OUTLAW 49/113hp (4/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 2` — (5,4-6,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 49 dmg; KO'd DUST OUTLAW |
| 44 | 6 | `combat` | 69/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [1]*DUST DRIFTER 90/90hp | `tmove 1 0` — (0,7-1,7) 3D | Took 17 dmg |
| 45 | 6 | `combat` | 52/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [1]*DUST DRIFTER 90/90hp | `tmove 1 0` — (3,5-3,6) 3D | Took 17 dmg |
| 46 | 6 | `combat` | 35/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [1]*DUST DRIFTER 90/90hp | `tmove 1 4` — (5,4-6,4) 3X ~32dmg | Dealt 90 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 47 | 6 | `bounty_draft` | 35/180hp 32atk · [0]SNAP SHOT(T1 6/6), [1]QUICK DRAW(T2 0/10) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 7 (HP 35->71) |
| 48 | 7 | `combat` | 71/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 12` — (5,1-6,1) 4C +TURN | +1 EXTRA TURN |
| 49 | 7 | `combat` | 71/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 3` — (1,2-2,2) 3X ~36dmg | Dealt 36 dmg |
| 50 | 7 | `combat` | 71/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*RATTLER BANDIT 92/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 8` — (4,5-4,6) 3X ~36dmg | Dealt 36 dmg |
| 51 | 7 | `combat` | 71/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*RATTLER BANDIT 56/128hp (6/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 1` — (1,5-2,5) 3X ~36dmg | Dealt 36 dmg |
| 52 | 7 | `combat` | 71/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*RATTLER BANDIT 20/128hp (6/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 0` — (0,6-0,7) 3X ~36dmg | Dealt 20 dmg; KO'd RATTLER BANDIT |
| 53 | 7 | `combat` | 71/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [1]*DUST OUTLAW 118/118hp (3/9) | `move 2` — (1,3-2,3) 3D | Took 15 dmg |
| 54 | 7 | `combat` | 56/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [1]*DUST OUTLAW 118/118hp (3/9) | `tmove 1 0` — (1,6-2,6) 3T | (1,6-2,6) 3T |
| 55 | 7 | `combat` | 56/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [1]*DUST OUTLAW 118/118hp (3/9) | `tmove 1 0` — (0,1-0,2) 3X ~36dmg | Dealt 36 dmg; Took 15 dmg |
| 56 | 7 | `combat` | 41/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [1]*DUST OUTLAW 82/118hp (3/9) | `tmove 1 0` — (1,4-2,4) 3G +3gold | (1,4-2,4) 3G +3gold |
| 57 | 7 | `combat` | 41/180hp 36atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 0/10) | [1]*DUST OUTLAW 82/118hp (3/9) | `tmove 1 6` — (2,3-2,4) 3S +3star | Took 15 dmg |
| 58 | 7 | `combat` | 26/180hp 36atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 3/10) | [1]*DUST OUTLAW 82/118hp (3/9) | `tmove 1 2` — (3,2-4,2) 3S +3star | (3,2-4,2) 3S +3star |
| 59 | 7 | `combat` | 26/180hp 36atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 6/10) | [1]*DUST OUTLAW 82/118hp (3/9) | `tmove 1 4` — (3,4-4,4) 3S +3star | (3,4-4,4) 3S +3star |
| 60 | 7 | `combat` | 26/180hp 36atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 9/10) | [1]*DUST OUTLAW 82/118hp (3/9) | `tmove 1 2` — (2,5-2,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT, QUICK DRAW; Dealt 82 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 61 | 7 | `bounty_draft` | 26/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 2/10) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 8 (HP 26->71) |
| 62 | 8 | `combat` | 71/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 4` — (3,0-4,0) 3X ~38dmg | Dealt 115 dmg; +1 EXTRA TURN |
| 63 | 8 | `combat` | 71/180hp 38atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 0/10) | [0]*DYNAMITE KID 25/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 10` — (6,5-6,6) 3X ~38dmg | Dealt 25 dmg; KO'd DYNAMITE KID |
| 64 | 8 | `combat` | 71/180hp 38atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 0/10) | [1]*DUST OUTLAW 124/124hp (0/9) | `tmove 1 1` — (1,5-2,5) 4S +TURN +4star | +1 EXTRA TURN |
| 65 | 8 | `combat` | 71/180hp 38atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 4/10) | [1]*DUST OUTLAW 124/124hp (0/9) | `tmove 1 0` — (0,4-1,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 82 dmg |
| 66 | 8 | `combat` | 71/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 4/10) | [1]*DUST OUTLAW 42/124hp (0/9) | `tmove 1 8` — (5,1-5,2) 3X ~38dmg | Dealt 38 dmg |
| 67 | 8 | `combat` | 71/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 4/10) | [1]*DUST OUTLAW 4/124hp (3/9) | `tmove 1 0` — (1,3-1,4) 3T | Took 42 dmg |
| 68 | 8 | `combat` | 29/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 7/10) | [1]*DUST OUTLAW 4/124hp (3/9) | `tmove 1 6` — (5,3-6,3) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 4 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 69 | 8 | `bounty_draft` | 29/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 9 (HP 29->65) |
| 70 | 9 | `combat` | 65/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 7` — (3,3-4,3) 3D+3T | (3,3-4,3) 3D+3T |
| 71 | 9 | `combat` | 65/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DYNAMITE KID 146/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 8` — (3,4-3,5) 4S +TURN +4star | +1 EXTRA TURN |
| 72 | 9 | `combat` | 65/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 4/10) | [0]*DYNAMITE KID 146/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 0` — (0,1-1,1) 5D +TURN | +1 EXTRA TURN |
| 73 | 9 | `combat` | 65/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 4/10) | [0]*DYNAMITE KID 146/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 10` — (4,2-4,3) 3S +3star | Took 17 dmg |
| 74 | 9 | `combat` | 48/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 7/10) | [0]*DYNAMITE KID 146/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 5` — (2,6-3,6) 4C +TURN | +1 EXTRA TURN |
| 75 | 9 | `combat` | 48/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 7/10) | [0]*DYNAMITE KID 146/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 4` — (3,1-3,2) 4C +TURN | +1 EXTRA TURN |
| 76 | 9 | `combat` | 48/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 7/10) | [0]*DYNAMITE KID 146/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 5` — (2,3-3,3) 3D | (2,3-3,3) 3D |
| 77 | 9 | `combat` | 48/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 7/10) | [0]*DYNAMITE KID 146/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 0` — (2,0-2,1) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 138 dmg; +1 EXTRA TURN |
| 78 | 9 | `combat` | 48/180hp 42atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 0/10) | [0]*DYNAMITE KID 8/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 0` — (3,3-3,4) 3G+3T FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 8 dmg; KO'd DYNAMITE KID; Took 15 dmg |
| 79 | 9 | `combat` | 33/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [1]*RATTLER BANDIT 140/140hp (3/8) | `tmove 1 5` — (3,5-3,6) 3G+3T +3gold | Took 15 dmg |
| 80 | 9 | `combat` | 18/180hp 42atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 0/10) | [1]*RATTLER BANDIT 140/140hp (3/8) | `tmove 1 1` — (0,2-0,3) 3S +3star | (0,2-0,3) 3S +3star |
| 81 | 9 | `combat` | 18/180hp 42atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 3/10) | [1]*RATTLER BANDIT 140/140hp (6/8) | `tmove 1 1` — (2,5-2,6) 5T +TURN | Cast SNAP SHOT; Dealt 140 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 82 | 9 | `bounty_draft` | 18/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 10 (HP 18->63) |
| 83 | 10 | `combat` | 63/180hp 44atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 1 5` — [target 1] (3,4-3,5) 5G +TURN +5gold | Targeted [1] RATTLER BANDIT; Dealt 53 dmg; +1 EXTRA TURN |
| 84 | 10 | `combat` | 63/180hp 44atk · [0]SNAP SHOT(T1 5/6), [1]QUICK DRAW(T2 0/10) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 93/146hp (0/8) | `tmove 1 1` — (0,3-1,3) 4C +TURN | +1 EXTRA TURN |
| 85 | 10 | `combat` | 63/180hp 44atk · [0]SNAP SHOT(T1 5/6), [1]QUICK DRAW(T2 0/10) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 93/146hp (0/8) | `tmove 1 4` — (3,1-3,2) 4D +TURN | +1 EXTRA TURN |
| 86 | 10 | `combat` | 63/180hp 44atk · [0]SNAP SHOT(T1 5/6), [1]QUICK DRAW(T2 0/10) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 93/146hp (0/8) | `tmove 1 5` — (5,5-6,5) 3X ~44dmg | Dealt 44 dmg; Took 18 dmg |
| 87 | 10 | `combat` | 45/180hp 44atk · [0]SNAP SHOT(T1 5/6), [1]QUICK DRAW(T2 0/10) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 49/146hp (0/8) | `tmove 1 0` — (2,3-3,3) 3S +3star | (2,3-3,3) 3S +3star |
| 88 | 10 | `combat` | 45/180hp 44atk · [0]SNAP SHOT(T1 5/6), [1]QUICK DRAW(T2 3/10) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 49/146hp (0/8) | `tmove 1 0` — (0,5-1,5) 3X ~44dmg+3T | Dealt 44 dmg |
| 89 | 10 | `combat` | 45/180hp 44atk · [0]SNAP SHOT(T1 5/6), [1]QUICK DRAW(T2 3/10) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 5/146hp (3/8) | `tmove 1 0` — (3,4-4,4) 3T | (3,4-4,4) 3T |
| 90 | 10 | `combat` | 45/180hp 44atk · [0]SNAP SHOT(T1 5/6), [1]QUICK DRAW(T2 3/10) | [0]CANYON BRUTE 219/219hp (6/10) · [1]*RATTLER BANDIT 5/146hp (3/8) | `tmove 1 5` — (5,2-6,2) 3S+3C +3star | Dealt 5 dmg; KO'd RATTLER BANDIT |
| 91 | 10 | `combat` | 45/180hp 44atk · [0]SNAP SHOT(T1 5/6), [1]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 219/219hp (9/10) | `tmove 0 4` — (3,3-4,3) 3S +3star | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 45 dmg; Defeated on Lv 10 |

<details>
<summary>Board States & Raw JSON Replies by Turn (91 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":1} -> move 1 | tok=785p(512c)+5o 823ms
  r0:GTDGGTDT r1:XSTDSCXG r2:XDGXGDDT r3:TXDXSTGC r4:XGDCGGTT r5:SXXCSSXX r6:XDGGSDST
#002 Lv01 T02 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=690p(256c)+9o 576ms
  r0:GTDGGTDT r1:CSTDSCXG r2:CDGXGDDT r3:XTDXSTGC r4:GGDCGGTT r5:SXXCSSXX r6:XDGGSDST
#003 Lv01 T03 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=747p(256c)+9o 682ms
  r0:CTCXCCSD r1:GSXXTSGT r2:CTDTSTDG r3:CSGCTCXT r4:XDCXXDDC r5:GGXCGSXX r6:SDGCSDST
#004 Lv01 T04 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=821p(256c)+9o 523ms
  r0:CTCCGSSD r1:GSCDCCGT r2:CTXGCSDG r3:CSDDSCXT r4:XDGGTDDC r5:GGXXGSXX r6:SDGTSDST
#005 Lv01 T05 [combat] reply={"m":10} -> move 10 | tok=761p(256c)+5o 646ms
  r0:CTXSGCSD r1:GSCDGSGT r2:CTXGCSDG r3:CSDDSCXT r4:XDGGTDDC r5:GGXXGSXX r6:SDGTSDST
#006 Lv01 T06 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=752p(256c)+9o 513ms
  r0:CTXSTCDD r1:GSCDGCXT r2:CTXGGSDG r3:CSDDCSXT r4:XDGGSCSC r5:GGXXTDGD r6:SDGTGDDT
#007 Lv01 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=756p(256c)+9o 832ms
  r0:CTXTSTDD r1:GSCSTXXT r2:CTXDGGDG r3:CSDDCCXT r4:XDGGCTSC r5:GGXXTDGD r6:SDGTGDDT
#008 Lv01 T07 [bounty_draft] reply={"p":1} -> pick 1 | tok=558p(384c)+5o 598ms
#009 Lv02 T01 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=723p(384c)+9o 723ms
  r0:DGCXGDXX r1:GDSTXTCC r2:TSXTCXDX r3:TCSXDCDD r4:DDSDXTST r5:GCTXGCTG r6:TDSXSCXX
#010 Lv02 T02 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=698p(256c)+9o 768ms
  r0:DGCDGDXX r1:GDSCXTCC r2:TSXGCXDX r3:TCSCDCDD r4:DDSXDTST r5:GCTTGCTG r6:TDSTSCXX
#011 Lv02 T03 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=717p(256c)+9o 560ms
  r0:DGGDGDXX r1:GDTCXTCC r2:TXSGCXDX r3:TCSCDCDD r4:DDCXDTST r5:GCTTGCTG r6:TDSTSCXX
#012 Lv02 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=664p(256c)+9o 493ms
  r0:SSGSSDTS r1:DTXDGDXD r2:TDTCXTCG r3:TXSGCXDC r4:DDSXDTST r5:GCTTGCTG r6:TDSTSCXX
#013 Lv02 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=647p(256c)+9o 807ms
  r0:XGDCGDTS r1:XDXDGDXD r2:GDTCXTCG r3:SXSGCXDC r4:DDSXDTST r5:GCTTGCTG r6:TDSTSCXX
#014 Lv02 T05 [bounty_draft] reply={"p":1} -> pick 1 | tok=548p(256c)+5o 843ms
#015 Lv03 T01 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=866p(384c)+9o 670ms
  r0:GDTCCXCC r1:SXSSTXSG r2:CXCDCGDG r3:CSXCTCXD r4:STDCCDTS r5:CTDSGGST r6:CDCCXDSC
#016 Lv03 T02 [combat] reply={"t":0,"m":17} -> tmove 0 17 | tok=893p(256c)+9o 672ms
  r0:GCTCCXCC r1:STSSTXSG r2:CGGDCGDG r3:CSTCTCXD r4:STSCCDTS r5:CTCSGGST r6:CDCCXDSC
#017 Lv03 T03 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=780p(256c)+9o 1060ms
  r0:GTCXCXCC r1:SCTSTXSG r2:CTSGCGDG r3:CSTGTCXD r4:STSXCDTS r5:CTSSGGST r6:CDCDXDSC
#018 Lv03 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=780p(256c)+9o 702ms
  r0:GTCXCXCC r1:SDGSTXSG r2:CSCGCGDG r3:CSDGTCXD r4:STCXCDTS r5:CCTSGGST r6:CDCDXDSC
#019 Lv03 T05 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=746p(256c)+9o 758ms
  r0:GCCTGDCC r1:DTSDSXCG r2:CGCXTSDG r3:CTDDCGXD r4:STCDTCTS r5:CCTXCDST r6:CDCDXDSC
#020 Lv03 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=698p(256c)+9o 585ms
  r0:CDSTDDCC r1:XTCGXXCG r2:XXCTTSDG r3:CDGXGGXD r4:CXCDSTTS r5:XCGDTDST r6:DGGXXDSC
#021 Lv03 T06 [bounty_draft] reply={"p":2} -> pick 2 | tok=551p(256c)+5o 467ms
#022 Lv04 T01 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=749p(384c)+9o 449ms
  r0:DSGTGGST r1:XCTCXCDT r2:TXSSTSGC r3:CXDXTTGS r4:XCCXDXCX r5:GGCGTSGX r6:GDTSXGXC
#023 Lv04 T02 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=769p(256c)+9o 551ms
  r0:DCCXSTSG r1:CTGTXCDX r2:TGTCTSGS r3:CSDXTTGT r4:XCCXDXCT r5:GGCGTSGC r6:GDTSXGCS
#024 Lv04 T03 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=812p(256c)+9o 541ms
  r0:DCCXSTDG r1:CTGTXCTX r2:TGTCTSTC r3:CSDXTTXT r4:XCCXDXDT r5:GGCGTSCC r6:GDTSXGCS
#025 Lv04 T04 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=726p(256c)+9o 624ms
  r0:DCCXSXGG r1:CTGTSTGX r2:TGTCXCTC r3:CSDXTSTX r4:XCCXDXCT r5:GGCGTSSC r6:GDTSXGGS
#026 Lv04 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=785p(256c)+9o 760ms
  r0:GDSTDSGG r1:DTCDTXGX r2:CCGCSTTC r3:CSDXTSTX r4:XCCTDXCT r5:GGCGTSSC r6:GDTSXGGS
#027 Lv04 T06 [combat] reply={"t":1,"m":11} -> tmove 1 11 | tok=785p(256c)+9o 653ms
  r0:GDTTDSGG r1:GDSTTXGX r2:DTGDSTTC r3:CSDXTSTX r4:XCCTDXCT r5:GGCGTSSC r6:GDTSXGGS
#028 Lv04 T06 [bounty_draft] reply={"p":2} -> pick 2 | tok=557p(256c)+5o 1160ms
#029 Lv05 T01 [combat] reply={"t":1,"m":13} -> tmove 1 13 | tok=868p(384c)+9o 591ms
  r0:SSGCCDXS r1:XGTTGGCS r2:SCTGGDCX r3:SGCCDXSC r4:GGCDGXSX r5:CCSGCGXS r6:XDCGCTGT
#030 Lv05 T02 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=869p(256c)+9o 652ms
  r0:CXTCCDXS r1:SSTTGGCS r2:XGCGGDCX r3:SCGCDXSC r4:SGTDGXSX r5:GGTGCGXS r6:XDSGCTGT
#031 Lv05 T03 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=842p(256c)+9o 614ms
  r0:CSDTTDXS r1:STTCCGCS r2:XXGCGDCX r3:SSXTDXSC r4:SGSDGXSX r5:GGDGCGXS r6:XDSGCTGT
#032 Lv05 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=807p(256c)+9o 990ms
  r0:DGXDTGGD r1:GCSGCDXC r2:XSDSGGCG r3:GSGTDDCX r4:XGSCDXSC r5:GGDCCGSS r6:XDSTCTGT
#033 Lv05 T05 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=750p(256c)+9o 992ms
  r0:TSGDTGGD r1:DSXGCDXC r2:GTCSGGCG r3:XDDTDDCX r4:XCSCDXSC r5:GXDCCGSS r6:XDSTCTGT
#034 Lv05 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=725p(256c)+9o 710ms
  r0:XSGDTGGD r1:CSXGCDXC r2:CTCSGGCG r3:SDDTDDCX r4:TCSCDXSC r5:DGDCCGSS r6:GDSTCTGT
#035 Lv05 T07 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=752p(256c)+9o 684ms
  r0:XSGSDCDD r1:CSXDTGDC r2:CTCSCDCG r3:SDDTDDGX r4:TCSCDXXS r5:DGDCCGSS r6:GDSTCTGT
#036 Lv05 T08 [combat] reply={"m":0} -> move 0 | tok=702p(256c)+5o 675ms
  r0:XSGSDXGX r1:CSXDTCDD r2:CTCSCGDC r3:SDDTDDTG r4:TCSCDDGS r5:DGDCCSXS r6:GDSTCTCT
#037 Lv05 T09 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=772p(256c)+9o 880ms
  r0:XGXXSCCS r1:CSDTDDXC r2:CDGTGXGC r3:STCXSGST r4:TCSTTXSS r5:DGDCCSXS r6:GDSTDTCT
#038 Lv05 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=734p(256c)+9o 835ms
  r0:XGXXGXXD r1:CSDTSXTS r2:CDGTDGTC r3:STCXSXDT r4:TCSTTDSS r5:DGDCCDXS r6:GDSTDTCT
#039 Lv05 T10 [power_draft] reply={"p":1} -> pick 1 | tok=589p(256c)+5o 988ms
#040 Lv06 T01 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=778p(256c)+9o 609ms
  r0:DCXTXGTG r1:TDTDCTDT r2:GCDSGXCD r3:XXSCTCDX r4:CTTDCDDG r5:TCSGGSXG r6:XDXXCGCT
#041 Lv06 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=711p(256c)+9o 559ms
  r0:CSSXXTCC r1:DGGTCGCD r2:TCXDGTGT r3:GDTSTCSC r4:XCDCCDTG r5:CXSDGSXG r6:DCSGCGCT
#042 Lv06 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=735p(256c)+9o 578ms
  r0:CTCXGTGT r1:DGSXXSXD r2:TCGTCTDT r3:GDXDTGSC r4:XDTSTDTG r5:CXSDGSXG r6:DCSGCGCT
#043 Lv06 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=689p(256c)+9o 536ms
  r0:CTCGGCST r1:DGSXDXSD r2:TCGTCGDT r3:GDXDGCSC r4:XDTSTDTG r5:CXSDGSXG r6:DCSGCGCT
#044 Lv06 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=622p(256c)+9o 665ms
  r0:CSXGGDDT r1:DTCDTCSD r2:TCSXDXCT r3:GDXTCGDC r4:XDTDGCTG r5:CXSSTDXG r6:DCSDCSCT
#045 Lv06 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=656p(256c)+9o 810ms
  r0:CXTDCGDC r1:GTXGTSGX r2:CCSGSDCC r3:SXDCCXDG r4:DXGTXDTS r5:TTSGGTXG r6:STSDXTSX
#046 Lv06 T07 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=733p(256c)+9o 802ms
  r0:CXTDTGCD r1:GTXGCTXC r2:CCSGTCDX r3:SXDCSGGC r4:DXGTCSCG r5:TTSGGXXG r6:STSDXGSX
#047 Lv06 T07 [bounty_draft] reply={"p":1} -> pick 1 | tok=577p(256c)+5o 643ms
#048 Lv07 T01 [combat] reply={"m":12} -> move 12 | tok=924p(256c)+5o 455ms
  r0:TXDXTCCD r1:SXXDGDDG r2:DSGCTCXX r3:GSGDTCCD r4:SDSCSXGD r5:CCSGTSXS r6:CGCCDCCT
#049 Lv07 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=865p(256c)+9o 648ms
  r0:DTDGTCCD r1:TXDXGDDG r2:SXXDTCXX r3:DSGCTCCD r4:GSGDSXGD r5:SDSCTSXS r6:CGSGDCCT
#050 Lv07 T03 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=834p(256c)+9o 802ms
  r0:DGSGXCCD r1:TTDGTCCG r2:SXDDGDDX r3:DSGTTCXD r4:GSGDSXGD r5:SDSCTSXS r6:CGSGDCCT
#051 Lv07 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=829p(256c)+9o 921ms
  r0:DGSGXTSD r1:TTDGTXTG r2:SXDDGCXX r3:DSGTTDCD r4:GSGDSGCD r5:SDSCTSDS r6:CGSGDCCT
#052 Lv07 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=846p(256c)+9o 815ms
  r0:DGSGXXSX r1:TTDGTTSG r2:SXDDGCTC r3:DSGTTDCT r4:GSGDSGCG r5:SDSCTSDS r6:CGSGDCCT
#053 Lv07 T06 [combat] reply={"m":2} -> move 2 | tok=790p(256c)+5o 747ms
  r0:DXSGCCXS r1:TDDGTTSG r2:XXDDGCTC r3:DGGTTDCT r4:GTGDSGCG r5:SDSCTSDS r6:CGSGDCCT
#054 Lv07 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=800p(256c)+9o 835ms
  r0:DXSXCCXS r1:TCSGTTSG r2:XXDGGCTC r3:DGGTTDCT r4:GTGDSGCG r5:SDSCTSDS r6:CGSGDCCT
#055 Lv07 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=771p(256c)+9o 992ms
  r0:DXSXXTCS r1:TCSGCGXG r2:XXDXGCSC r3:DGTXTDCT r4:GTGDSGCG r5:SDSCTSDS r6:CGSGDCCT
#056 Lv07 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=729p(256c)+9o 644ms
  r0:TCTDCTCS r1:DSXGCGXG r2:TCSDGCSC r3:DGTXTDCT r4:GTGDSGCG r5:SDSCTSDS r6:CGSGDCCT
#057 Lv07 T10 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=807p(256c)+9o 1107ms
  r0:GDCGSSTS r1:TCTTSTGG r2:DSXSCTTS r3:TCSXTDCT r4:DTTDSGXG r5:SDSCTSDS r6:CGSGDCCT
#058 Lv07 T11 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=665p(256c)+9o 785ms
  r0:GDCGSCDS r1:TCTTSSTG r2:DSXCCTGS r3:TCSXTDCT r4:DTTDSGXG r5:SDSCTSDS r6:CGSGDCCT
#059 Lv07 T12 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=700p(256c)+9o 528ms
  r0:GDCXGCDS r1:TCSGSSTG r2:DSCTSTGS r3:TCDXTDCT r4:DTGDSGXG r5:SDXCTSDS r6:CGTGDCCT
#060 Lv07 T13 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=691p(256c)+9o 657ms
  r0:GDCDTGDS r1:TCSXTSTG r2:DSCGGSGS r3:TCDXGDCT r4:DTGDTGXG r5:SDXCTSDS r6:CGTGDCCT
#061 Lv07 T13 [bounty_draft] reply={"p":0} -> pick 0 | tok=584p(256c)+5o 694ms
#062 Lv08 T01 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=867p(256c)+9o 598ms
  r0:XXCTSXCC r1:SGGCTTGS r2:TSDTSSGC r3:XSDXCGDT r4:CGCSGSXS r5:XTXSGCXS r6:XXSTSXCG
#063 Lv08 T02 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=836p(256c)+9o 1029ms
  r0:CDTTSXCC r1:XXCCTTGS r2:GSDTSSGC r3:CSDXCGDT r4:SGCSGSXS r5:TTXSGCXS r6:CXSTSXCG
#064 Lv08 T03 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=828p(256c)+9o 595ms
  r0:CDTXCGGC r1:XXCTSXSS r2:GSDCSSDC r3:CSDXCGCT r4:SGCSGSGS r5:TTXSGCGS r6:CXSTSCDG
#065 Lv08 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=863p(256c)+9o 598ms
  r0:CDTXGTTG r1:XXCTCGGC r2:GSDCSXDC r3:CSDXCGCT r4:SGCSGSGS r5:TTXSGCGS r6:CXSTSCDG
#066 Lv08 T05 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=843p(256c)+9o 954ms
  r0:CGTXSXTG r1:XCCTCTTC r2:GGDCSXDC r3:CDDXCGCT r4:GXCSGSGS r5:TTXSGCGS r6:CXSTSCDG
#067 Lv08 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=839p(256c)+9o 612ms
  r0:CGTXSXTG r1:XCXTCTTC r2:GTSCSXDC r3:CGTXCGCT r4:GCCSGSGS r5:TGTSGCGS r6:CDSTSCDG
#068 Lv08 T07 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=796p(256c)+9o 729ms
  r0:CGXCSTSG r1:XCTXGXCC r2:GTSCTCTC r3:CGTXDSDT r4:GCCSGSGS r5:TGTSGCGS r6:CDSTSCDG
#069 Lv08 T07 [bounty_draft] reply={"p":1} -> pick 1 | tok=586p(256c)+5o 778ms
#070 Lv09 T01 [combat] reply={"m":7} -> move 7 | tok=909p(256c)+5o 806ms
  r0:SCCXSCDD r1:GXGSTTDS r2:TCDSDCXC r3:TCDTDSCG r4:SDTDTCCX r5:TCXGTGST r6:DXGSGDCT
#071 Lv09 T02 [combat] reply={"m":8} -> move 8 | tok=922p(256c)+5o 516ms
  r0:SDSTTCDD r1:GCDDSTDS r2:TDTDSCXC r3:TDCXTSCG r4:SCGSSCCX r5:TXXGTGST r6:DXGSGDCT
#072 Lv09 T03 [combat] reply={"m":0} -> move 0 | tok=929p(256c)+5o 667ms
  r0:SDSTDCDD r1:GCDDCTDS r2:TDTDGCXC r3:TDCXXTCG r4:SCGSTCCX r5:TXXGTGST r6:DXGSGDCT
#073 Lv09 T04 [combat] reply={"m":10} -> move 10 | tok=881p(256c)+5o 773ms
  r0:DDCDDCDD r1:SGXTCTDS r2:GCSDGCXC r3:TCCXXTCG r4:SSGSTCCX r5:TXXGTGST r6:DXGSGDCT
#074 Lv09 T05 [combat] reply={"m":5} -> move 5 | tok=906p(256c)+5o 853ms
  r0:SSTCXCDD r1:DDCTDTDS r2:SGCTCCXC r3:GCSDGTCG r4:TCCGTCCX r5:TXXGTGST r6:DXGSGDCT
#075 Lv09 T06 [combat] reply={"m":4} -> move 4 | tok=860p(256c)+5o 1139ms
  r0:SSTCXDCS r1:DDCTXCDD r2:SGCTDTDS r3:GCSDGTXG r4:TCCGTCCX r5:TXXGTGST r6:DXGSGDCT
#076 Lv09 T07 [combat] reply={"m":5} -> move 5 | tok=854p(256c)+5o 1011ms
  r0:SSDCXDCS r1:DDGTXCDD r2:SGDTDTDS r3:GSCDGTXG r4:TCTGTCCX r5:TXXGTGST r6:DXGSGDCT
#077 Lv09 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=905p(256c)+9o 868ms
  r0:DCGDGCGS r1:SSXCXCGD r2:SGGTXTXS r3:GSCTGTXG r4:TCTGTCCX r5:TXXGTGST r6:DXGSGDCT
#078 Lv09 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=907p(256c)+9o 691ms
  r0:XGTDGCGS r1:DCGCXCGD r2:SSXTXTXS r3:GDCTGTXG r4:TDTGTCCX r5:TTXGTGST r6:DDGSGDCT
#079 Lv09 T10 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=759p(256c)+9o 749ms
  r0:SSXXGCDS r1:XGTTCCTD r2:DSGGSTTS r3:STXGGTGG r4:GGCDXCGC r5:TCXCXGST r6:DSGSGDCT
#080 Lv09 T11 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=699p(256c)+9o 1004ms
  r0:SSCSSTDS r1:XGTSGCDD r2:DSGTCCTS r3:STXGSTDG r4:GGCDXCGC r5:TCXCXGST r6:DSGSGDCT
#081 Lv09 T12 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=703p(256c)+9o 749ms
  r0:GDDCSTSD r1:XGTSGTDS r2:DSGTCGTG r3:STXGSTDG r4:GGCDXTGC r5:TCXCXGST r6:DSGSGDCT
#082 Lv09 T12 [bounty_draft] reply={"p":1} -> pick 1 | tok=585p(256c)+5o 1121ms
#083 Lv10 T01 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=836p(256c)+9o 884ms
  r0:TCCXTGCT r1:XCTXGSXG r2:SGTSGDCD r3:SDGGSGTD r4:DCDTCDTC r5:XCSCXXGT r6:SGCDDSXX
#084 Lv10 T02 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=859p(256c)+9o 542ms
  r0:TCTCGGCT r1:XCCDCSXG r2:SGTXSDCD r3:SDTSTSTD r4:DCDTCDTC r5:XCSCXXGT r6:SGCDDSXX
#085 Lv10 T03 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=842p(256c)+9o 589ms
  r0:TSTDXGCT r1:XCDDGSXG r2:SGDXSDCD r3:SDGSTSTD r4:DCDTCDTC r5:XCSCXXGT r6:SGCDDSXX
#086 Lv10 T04 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=793p(256c)+9o 892ms
  r0:TSXDXGCT r1:XCTDGSXG r2:SGXXSDCD r3:SGCSTSTD r4:DCTTCDTC r5:XCSCXXGT r6:SGCDDSXX
#087 Lv10 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=749p(256c)+9o 919ms
  r0:TSDTGCTT r1:XCTDGGCT r2:SGXXSSXG r3:SGCSTDCD r4:DCTTCSTD r5:XCSCXDTC r6:SGCDDSGT
#088 Lv10 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=768p(256c)+9o 525ms
  r0:TSDXXTST r1:XCTTDXTT r2:SGXDGCCX r3:SGCXTDCD r4:DCTTCSTD r5:XCSCXDTC r6:SGCDDSGT
#089 Lv10 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=688p(256c)+9o 923ms
  r0:TDCTXSDC r1:XGTTDGST r2:SCXDGCCX r3:SSGXTDCD r4:DCTTCSTD r5:XGSCXDTC r6:SGCDDSGT
#090 Lv10 T08 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=769p(256c)+9o 763ms
  r0:TDXGCSDC r1:XGCGXGST r2:SCTSDCCX r3:SDXDGDCD r4:DGCXCSTD r5:XCSCXDTC r6:SSCDDSGT
#091 Lv10 T09 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=770p(256c)+9o 581ms
  r0:XSGGCSDC r1:TCDTCGST r2:XDSDXCCX r3:SGXSDDCD r4:SCCXSSTD r5:DDTDCDTC r6:XGCDDSGT
```

</details>
