# Game 05 — DEFEAT @ LV 11

- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 11** (`defeat`, Level `11/15`, Stage `3`)
- **Final Hero:** LV `11` | HP `0/210` | SHD `0` | ATK `42` | Mult `1.3x`
- **Final Powers (3/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] QUICK DRAW` (T2 star, 10g) · `[2] DYNAMITE TOSS` (T2 dynamite, 11g)
- **Bounties Picked (8):** `iron_sights`, `bandolier_charge`, `iron_sights`, `iron_sights`, `iron_sights`, `bandolier_charge`, `saloon_tonic`, `iron_sights`
- **Combat Telemetry:** `112` swaps | `35` extra turns | `2236` dmg dealt | `506` dmg taken
- **LLM Usage & Timing:** `122` decisions (`0` fallbacks) | Prompt `92,883` tok (Cached `31,104` tok, `33.5%`) | Completion `1,014` tok | Total `93,897` tok | `86.07s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `tmove 0 12` — (5,4-5,5) 4S +TURN | +1 EXTRA TURN |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 16` — (4,2-4,3) 3D+3G +3gold | +1 EXTRA TURN |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 68/68hp | `tmove 0 3` — (4,4-4,5) 3X ~18dmg | Dealt 18 dmg |
| 4 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 50/68hp | `move 9` — (4,4-4,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg |
| 5 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 20/68hp | `tmove 0 2` — (1,6-1,7) 3X ~18dmg | Dealt 18 dmg; Took 12 dmg |
| 6 | 1 | `combat` | 168/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/68hp | `tmove 0 6` — (4,3-4,4) 3S | Took 12 dmg |
| 7 | 1 | `combat` | 156/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/68hp | `tmove 0 0` — (2,4-3,4) 3X ~18dmg | Dealt 2 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 8 | 1 | `bounty_draft` | 156/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 2 (HP 156->180) |
| 9 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `tmove 0 11` — (2,3-2,4) 3X ~22dmg+3T | Dealt 22 dmg |
| 10 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 65/87hp | `tmove 0 0` — (0,2-1,2) 3X ~22dmg | Dealt 22 dmg |
| 11 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 43/87hp | `tmove 0 0` — (0,0-0,1) 3D | (0,0-0,1) 3D |
| 12 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 43/87hp | `tmove 0 0` — (0,4-0,5) 3S+3C | Took 11 dmg |
| 13 | 2 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 43/87hp | `tmove 0 0` — (1,0-2,0) 3T | Dealt 31 dmg |
| 14 | 2 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 12/87hp | `tmove 0 2` — (2,5-2,6) 3X ~22dmg | Dealt 12 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 15 | 2 | `bounty_draft` | 169/180hp 22atk · [0]SNAP SHOT(T1 3/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 3 (HP 169->180) |
| 16 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 2` — (2,5-3,5) 3X ~24dmg | Dealt 24 dmg; Took 11 dmg |
| 17 | 3 | `combat` | 169/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 8` — (5,0-6,0) 3X ~24dmg | Dealt 24 dmg; Took 11 dmg |
| 18 | 3 | `combat` | 158/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 29/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 1` — (2,3-2,4) 3S | Took 15 dmg |
| 19 | 3 | `combat` | 143/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 29/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 5` — (4,2-4,3) 3D | (4,2-4,3) 3D |
| 20 | 3 | `combat` | 143/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 29/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,3-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 29 dmg; KO'd DUST DRIFTER; Took 11 dmg |
| 21 | 3 | `combat` | 132/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (0,6-1,6) 3X ~24dmg | Dealt 24 dmg |
| 22 | 3 | `combat` | 132/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 53/77hp | `tmove 1 0` — (1,4-1,5) 3T | (1,4-1,5) 3T |
| 23 | 3 | `combat` | 132/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 53/77hp | `tmove 1 1` — (0,4-1,4) 3X ~24dmg | Dealt 24 dmg |
| 24 | 3 | `combat` | 132/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 29/77hp | `tmove 1 1` — (0,6-0,7) 3X ~24dmg | Dealt 24 dmg |
| 25 | 3 | `combat` | 132/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 5/77hp | `tmove 1 0` — (0,0-1,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 5 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 26 | 3 | `bounty_draft` | 132/180hp 24atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 4 (HP 132->168) |
| 27 | 4 | `combat` | 168/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 10` — (6,1-6,2) 3X ~28dmg+3T | Dealt 28 dmg |
| 28 | 4 | `combat` | 168/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 70/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (2,0-2,1) 4X ~41dmg +TURN | Dealt 41 dmg; +1 EXTRA TURN |
| 29 | 4 | `combat` | 168/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 29/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 5` — (3,1-3,2) 3S | +1 EXTRA TURN |
| 30 | 4 | `combat` | 168/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 29/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (0,3-0,4) 3X ~28dmg | Dealt 28 dmg |
| 31 | 4 | `combat` | 168/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 1/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (3,1-3,2) 4G +TURN +4gold | +1 EXTRA TURN |
| 32 | 4 | `combat` | 168/180hp 28atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 1/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 4` — (5,1-6,1) 3X ~28dmg | Dealt 1 dmg; KO'd CATTLE RUSTLER |
| 33 | 4 | `combat` | 168/180hp 28atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 0` — (3,5-4,5) 3D | Took 11 dmg |
| 34 | 4 | `combat` | 157/180hp 28atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 9` — (5,5-5,6) 5C +TURN | +1 EXTRA TURN |
| 35 | 4 | `combat` | 157/180hp 28atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 3` — (4,5-5,5) 5X ~53dmg +TURN | Cast SNAP SHOT; Dealt 81 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 36 | 4 | `bounty_draft` | 157/180hp 28atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 5 (HP 157->180) |
| 37 | 5 | `combat` | 180/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 1` — (0,4-1,4) 5D +TURN | +1 EXTRA TURN |
| 38 | 5 | `combat` | 180/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 4` — [target 1] (1,3-2,3) 5S +TURN | Targeted [1] CATTLE RUSTLER; Dealt 38 dmg; +1 EXTRA TURN |
| 39 | 5 | `combat` | 180/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 65/103hp | `tmove 1 3` — (1,5-2,5) 5G +TURN +5gold | Dealt 56 dmg; +1 EXTRA TURN |
| 40 | 5 | `combat` | 180/180hp 32atk · [0]SNAP SHOT(T1 5/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 9/103hp | `tmove 1 5` — (4,6-4,7) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 9 dmg; KO'd CATTLE RUSTLER; +1 EXTRA TURN |
| 41 | 5 | `combat` | 180/180hp 32atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 141/141hp | `move 2` — (3,2-3,3) 3X ~32dmg | Dealt 32 dmg |
| 42 | 5 | `combat` | 180/180hp 32atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 109/141hp | `move 7` — (5,4-6,4) 3D+4C +TURN | +1 EXTRA TURN |
| 43 | 5 | `combat` | 180/180hp 32atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 109/141hp | `move 9` — (3,2-3,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 61 dmg; Took 15 dmg |
| 44 | 5 | `combat` | 165/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 48/141hp | `tmove 0 5` — (2,5-2,6) 3X ~32dmg | Dealt 32 dmg |
| 45 | 5 | `combat` | 165/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 16/141hp | `tmove 0 0` — (1,5-1,6) 3S | (1,5-1,6) 3S |
| 46 | 5 | `combat` | 165/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 16/141hp | `tmove 0 1` — (0,5-1,5) 4T +TURN | +1 EXTRA TURN |
| 47 | 5 | `combat` | 165/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 16/141hp | `move 0` — (0,6-0,7) 3D | (0,6-0,7) 3D |
| 48 | 5 | `combat` | 165/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 16/141hp | `tmove 0 1` — (0,1-1,1) 4S +TURN | +1 EXTRA TURN |
| 49 | 5 | `combat` | 165/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 16/141hp | `tmove 0 2` — (1,3-1,4) 4X ~46dmg +TURN | Dealt 16 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 50 | 5 | `power_draft` | 165/180hp 32atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Drafted QUICK DRAW (T2 star) | Drafted QUICK DRAW (T2 star); Started Lv 6 (HP 165->180) |
| 51 | 6 | `combat` | 180/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 9` — (3,3-3,4) 3X ~32dmg | Dealt 32 dmg; Took 14 dmg |
| 52 | 6 | `combat` | 166/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DUST OUTLAW 81/113hp (4/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 7` — (3,4-4,4) 5C +TURN | +1 EXTRA TURN |
| 53 | 6 | `combat` | 166/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DUST OUTLAW 81/113hp (4/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 1` — (0,3-1,3) 4S +TURN +4star | +1 EXTRA TURN |
| 54 | 6 | `combat` | 166/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 4/10) | [0]*DUST OUTLAW 81/113hp (4/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 10` — (3,3-4,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 55 | 6 | `combat` | 166/180hp 32atk · [0]SNAP SHOT(T1 4/6), [1]QUICK DRAW(T2 4/10) | [0]*DUST OUTLAW 81/113hp (4/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 5` — (2,2-3,2) 4T +TURN | +1 EXTRA TURN |
| 56 | 6 | `combat` | 166/180hp 32atk · [0]SNAP SHOT(T1 4/6), [1]QUICK DRAW(T2 4/10) | [0]*DUST OUTLAW 81/113hp (4/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 2` — (1,5-1,6) 5S +TURN +5star | Cast QUICK DRAW; Dealt 81 dmg; KO'd DUST OUTLAW; +1 EXTRA TURN |
| 57 | 6 | `combat` | 166/180hp 32atk · [0]SNAP SHOT(T1 4/6), [1]QUICK DRAW(T2 2/10) | [1]*DUST DRIFTER 90/90hp | `tmove 1 0` — (1,3-2,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 61 dmg |
| 58 | 6 | `combat` | 166/180hp 32atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 2/10) | [1]*DUST DRIFTER 29/90hp | `tmove 1 1` — (2,2-2,3) 3X ~32dmg | Dealt 29 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 59 | 6 | `bounty_draft` | 166/180hp 32atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 2/10) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 7 (HP 166->180) |
| 60 | 7 | `combat` | 180/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 4` — (3,2-3,3) 3G+4T +TURN +3gold | Cast SNAP SHOT; Dealt 68 dmg; +1 EXTRA TURN |
| 61 | 7 | `combat` | 180/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | [0]*RATTLER BANDIT 60/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 0` — (1,1-2,1) 3X ~36dmg | Dealt 36 dmg |
| 62 | 7 | `combat` | 180/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | [0]*RATTLER BANDIT 24/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 4` — (6,3-6,4) 3S +3star | (6,3-6,4) 3S +3star |
| 63 | 7 | `combat` | 180/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 6/10) | [0]*RATTLER BANDIT 24/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 0` — (0,1-0,2) 3G +3gold | (0,1-0,2) 3G +3gold |
| 64 | 7 | `combat` | 180/180hp 36atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 6/10) | [0]*RATTLER BANDIT 24/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 3` — (2,2-2,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 92 dmg; KO'd RATTLER BANDIT; Took 15 dmg |
| 65 | 7 | `combat` | 165/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 6/10) | [1]*DUST OUTLAW 50/118hp (7/9) | `tmove 1 9` — (4,4-4,5) 3T | +1 EXTRA TURN |
| 66 | 7 | `combat` | 165/180hp 36atk · [0]SNAP SHOT(T1 4/6), [1]QUICK DRAW(T2 6/10) | [1]*DUST OUTLAW 50/118hp (7/9) | `tmove 1 10` — (6,4-6,5) 3X ~36dmg | Dealt 36 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 67 | 7 | `combat` | 145/180hp 36atk · [0]SNAP SHOT(T1 4/6), [1]QUICK DRAW(T2 6/10) | [1]*DUST OUTLAW 14/118hp (0/9) | `tmove 1 0` — (2,3-2,4) 3S +3star | Took 15 dmg |
| 68 | 7 | `combat` | 130/180hp 36atk · [0]SNAP SHOT(T1 4/6), [1]QUICK DRAW(T2 9/10) | [1]*DUST OUTLAW 14/118hp (0/9) | `tmove 1 0` — (0,3-1,3) 3C | Took 39 dmg |
| 69 | 7 | `combat` | 91/180hp 36atk · [0]SNAP SHOT(T1 4/6), [1]QUICK DRAW(T2 9/10) | [1]*DUST OUTLAW 14/118hp (0/9) | `tmove 1 1` — (2,4-3,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 14 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 70 | 7 | `bounty_draft` | 91/180hp 36atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 9/10) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 8 (HP 91->136) |
| 71 | 8 | `combat` | 136/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 8` — (3,3-4,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 72 | 8 | `combat` | 136/180hp 38atk · [0]SNAP SHOT(T1 4/6), [1]QUICK DRAW(T2 0/10) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 6` — (5,2-5,3) 3X ~38dmg+3T | Dealt 38 dmg; Took 17 dmg |
| 73 | 8 | `combat` | 119/180hp 38atk · [0]SNAP SHOT(T1 4/6), [1]QUICK DRAW(T2 0/10) | [0]*DYNAMITE KID 102/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 7` — (4,5-4,6) 3X ~38dmg | Dealt 38 dmg |
| 74 | 8 | `combat` | 119/180hp 38atk · [0]SNAP SHOT(T1 4/6), [1]QUICK DRAW(T2 0/10) | [0]*DYNAMITE KID 64/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 10` — (5,4-6,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 64 dmg; KO'd DYNAMITE KID; Took 16 dmg |
| 75 | 8 | `combat` | 103/180hp 38atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 0/10) | [1]*DUST OUTLAW 124/124hp (0/9) | `tmove 1 0` — (0,3-1,3) 3S +3star | Took 16 dmg |
| 76 | 8 | `combat` | 87/180hp 38atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 3/10) | [1]*DUST OUTLAW 124/124hp (0/9) | `tmove 1 8` — (3,5-3,6) 3S +3star | (3,5-3,6) 3S +3star |
| 77 | 8 | `combat` | 87/180hp 38atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 6/10) | [1]*DUST OUTLAW 124/124hp (3/9) | `tmove 1 12` — (4,1-4,2) 3D | Took 16 dmg |
| 78 | 8 | `combat` | 71/180hp 38atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 6/10) | [1]*DUST OUTLAW 124/124hp (3/9) | `tmove 1 0` — (1,1-2,1) 3S +3star | (1,1-2,1) 3S +3star |
| 79 | 8 | `combat` | 71/180hp 38atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 9/10) | [1]*DUST OUTLAW 124/124hp (3/9) | `tmove 1 0` — (0,2-1,2) 3T | (0,2-1,2) 3T |
| 80 | 8 | `combat` | 71/180hp 38atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 9/10) | [1]*DUST OUTLAW 124/124hp (3/9) | `tmove 1 6` — (3,2-3,3) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 72 dmg; +1 EXTRA TURN |
| 81 | 8 | `combat` | 71/180hp 38atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 2/10) | [1]*DUST OUTLAW 52/124hp (3/9) | `tmove 1 1` — (2,2-2,3) 4T +TURN | +1 EXTRA TURN |
| 82 | 8 | `combat` | 71/180hp 38atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 2/10) | [1]*DUST OUTLAW 52/124hp (3/9) | `tmove 1 4` — (2,3-2,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 83 | 8 | `combat` | 71/180hp 38atk · [0]SNAP SHOT(T1 5/6), [1]QUICK DRAW(T2 2/10) | [1]*DUST OUTLAW 52/124hp (3/9) | `tmove 1 7` — (3,2-3,3) 3S +3star | (3,2-3,3) 3S +3star |
| 84 | 8 | `combat` | 71/180hp 38atk · [0]SNAP SHOT(T1 5/6), [1]QUICK DRAW(T2 5/10) | [1]*DUST OUTLAW 52/124hp (3/9) | `tmove 1 1` — (0,5-1,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 52 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 85 | 8 | `bounty_draft` | 71/180hp 38atk · [0]SNAP SHOT(T1 2/6), [1]QUICK DRAW(T2 5/10) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 9 (HP 71->145) |
| 86 | 9 | `combat` | 145/210hp 38atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 0` — (1,2-1,3) 3T | Took 23 dmg |
| 87 | 9 | `combat` | 122/210hp 38atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DYNAMITE KID 146/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (7/8) | `tmove 0 0` — (1,3-2,3) 3X ~38dmg | Dealt 38 dmg |
| 88 | 9 | `combat` | 122/210hp 38atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DYNAMITE KID 108/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (7/8) | `tmove 0 3` — (2,5-3,5) 4D +TURN | +1 EXTRA TURN |
| 89 | 9 | `combat` | 122/210hp 38atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DYNAMITE KID 108/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (7/8) | `move 2` — (0,5-1,5) 3G+3T +3gold | Enemy cast RATTLER BANDIT: VENOM SHOT, DYNAMITE KID: TNT TOSS; Took 43 dmg |
| 90 | 9 | `combat` | 79/210hp 38atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 0/10) | [0]*DYNAMITE KID 108/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 6` — (3,1-4,1) 4T +TURN | Cast SNAP SHOT; Dealt 108 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 91 | 9 | `combat` | 79/210hp 38atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [1]*RATTLER BANDIT 140/140hp (3/8) | `tmove 1 4` — (2,2-3,2) 5G +TURN +5gold | +1 EXTRA TURN |
| 92 | 9 | `combat` | 79/210hp 38atk · [0]SNAP SHOT(T1 5/6), [1]QUICK DRAW(T2 0/10) | [1]*RATTLER BANDIT 140/140hp (3/8) | `tmove 1 1` — (1,3-2,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 82 dmg |
| 93 | 9 | `combat` | 79/210hp 38atk · [0]SNAP SHOT(T1 2/6), [1]QUICK DRAW(T2 0/10) | [1]*RATTLER BANDIT 58/140hp (3/8) | `tmove 1 0` — (0,1-0,2) 3T | (0,1-0,2) 3T |
| 94 | 9 | `combat` | 79/210hp 38atk · [0]SNAP SHOT(T1 2/6), [1]QUICK DRAW(T2 0/10) | [1]*RATTLER BANDIT 58/140hp (3/8) | `tmove 1 4` — (3,2-3,3) 3X ~38dmg | Dealt 38 dmg |
| 95 | 9 | `combat` | 79/210hp 38atk · [0]SNAP SHOT(T1 2/6), [1]QUICK DRAW(T2 0/10) | [1]*RATTLER BANDIT 20/140hp (6/8) | `tmove 1 8` — (4,2-4,3) 4S+4T +TURN +4star | +1 EXTRA TURN |
| 96 | 9 | `combat` | 79/210hp 38atk · [0]SNAP SHOT(T1 2/6), [1]QUICK DRAW(T2 4/10) | [1]*RATTLER BANDIT 20/140hp (6/8) | `tmove 1 3` — (2,3-3,3) 3X ~38dmg | Dealt 20 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 97 | 9 | `bounty_draft` | 79/210hp 38atk · [0]SNAP SHOT(T1 2/6), [1]QUICK DRAW(T2 4/10) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 10 (HP 79->121) |
| 98 | 10 | `combat` | 121/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 6` — (3,5-3,6) 4T +TURN | +1 EXTRA TURN |
| 99 | 10 | `combat` | 121/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 1 4` — [target 1] (3,5-4,5) 3X ~42dmg | Targeted [1] RATTLER BANDIT; Dealt 42 dmg |
| 100 | 10 | `combat` | 121/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 104/146hp (3/8) | `tmove 1 4` — (2,6-3,6) 3X ~42dmg | Dealt 42 dmg |
| 101 | 10 | `combat` | 121/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 62/146hp (6/8) | `tmove 1 6` — (4,5-5,5) 3S +3star | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 36 dmg |
| 102 | 10 | `combat` | 85/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 6/10) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 62/146hp (0/8) | `tmove 1 0` — (0,1-0,2) 3C | (0,1-0,2) 3C |
| 103 | 10 | `combat` | 85/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 6/10) | [0]CANYON BRUTE 219/219hp (6/10) · [1]*RATTLER BANDIT 62/146hp (0/8) | `tmove 1 3` — (0,6-1,6) 3X ~42dmg | Dealt 42 dmg |
| 104 | 10 | `combat` | 85/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 6/10) | [0]CANYON BRUTE 219/219hp (9/10) · [1]*RATTLER BANDIT 20/146hp (3/8) | `tmove 1 5` — (5,1-5,2) 3S +3star | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 28 dmg |
| 105 | 10 | `combat` | 57/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 7/10) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 20/146hp (3/8) | `tmove 1 1` — (0,6-1,6) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 20 dmg; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 106 | 10 | `combat` | 57/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 219/219hp (0/10) | `tmove 0 0` — (0,3-1,3) 3D | (0,3-1,3) 3D |
| 107 | 10 | `combat` | 57/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 219/219hp (3/10) | `tmove 0 8` — (4,4-5,4) 4S +TURN +4star | +1 EXTRA TURN |
| 108 | 10 | `combat` | 57/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 4/10) | [0]*CANYON BRUTE 219/219hp (3/10) | `tmove 0 8` — (3,6-3,7) 5T +TURN | +1 EXTRA TURN |
| 109 | 10 | `combat` | 57/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 4/10) | [0]*CANYON BRUTE 219/219hp (3/10) | `tmove 0 0` — (0,2-0,3) 3S +3star | Took 28 dmg |
| 110 | 10 | `combat` | 29/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 7/10) | [0]*CANYON BRUTE 219/219hp (6/10) | `tmove 0 4` — (3,1-3,2) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 79 dmg; +1 EXTRA TURN |
| 111 | 10 | `combat` | 29/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 140/219hp (6/10) | `tmove 0 11` — (4,4-5,4) 4D +TURN | +1 EXTRA TURN |
| 112 | 10 | `combat` | 29/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 140/219hp (6/10) | `tmove 0 10` — (3,2-4,2) 5G +TURN +5gold | Cast SNAP SHOT; Dealt 90 dmg; +1 EXTRA TURN |
| 113 | 10 | `combat` | 29/210hp 42atk · [0]SNAP SHOT(T1 2/6), [1]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 50/219hp (6/10) | `tmove 0 8` — (4,1-4,2) 3X ~42dmg | Dealt 42 dmg; Took 20 dmg |
| 114 | 10 | `combat` | 9/210hp 42atk · [0]SNAP SHOT(T1 2/6), [1]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 8/219hp (6/10) | `tmove 0 6` — (5,3-6,3) 3X ~42dmg | Dealt 8 dmg; KO'd CANYON BRUTE; Cleared Lv 10 -> power_draft |
| 115 | 10 | `power_draft` | 9/210hp 42atk · [0]SNAP SHOT(T1 2/6), [1]QUICK DRAW(T2 0/10) | (wave cleared) | `pick 1 0` — Drafted DYNAMITE TOSS (T2 dynamite) | Drafted DYNAMITE TOSS (T2 dynamite); Started Lv 11 (HP 9->51) |
| 116 | 11 | `combat` | 51/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10), [2]DYNAMITE TOSS(T2 0/11) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 1 4` — [target 1] (3,2-4,2) 3X ~42dmg | Targeted [1] DUST OUTLAW; Dealt 42 dmg; Took 19 dmg |
| 117 | 11 | `combat` | 32/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10), [2]DYNAMITE TOSS(T2 0/11) | [0]BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]*DUST OUTLAW 98/140hp (0/9) | `tmove 1 3` — (3,3-3,4) 3D +3dynamite | Cast SNAP SHOT; Dealt 90 dmg; Took 19 dmg |
| 118 | 11 | `combat` | 13/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10), [2]DYNAMITE TOSS(T2 3/11) | [0]BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]*DUST OUTLAW 8/140hp (0/9) | `tmove 1 2` — (0,3-1,3) 3G+3S +3gold +3star | (0,3-1,3) 3G+3S +3gold +3star |
| 119 | 11 | `combat` | 13/210hp 42atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 6/10), [2]DYNAMITE TOSS(T2 3/11) | [0]BOUNTY HUNTER 188/188hp (0/9,3/9) · [1]*DUST OUTLAW 8/140hp (0/9) | `tmove 1 4` — (4,3-5,3) 3D +3dynamite | (4,3-5,3) 3D +3dynamite |
| 120 | 11 | `combat` | 13/210hp 42atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 6/10), [2]DYNAMITE TOSS(T2 6/11) | [0]BOUNTY HUNTER 188/188hp (3/9,3/9) · [1]*DUST OUTLAW 8/140hp (0/9) | `tmove 1 0` — (5,3-6,3) 3C | (5,3-6,3) 3C |
| 121 | 11 | `combat` | 13/210hp 42atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 6/10), [2]DYNAMITE TOSS(T2 6/11) | [0]BOUNTY HUNTER 188/188hp (3/9,6/9) · [1]*DUST OUTLAW 8/140hp (3/9) | `tmove 1 4` — (1,0-1,1) 3X ~42dmg | Dealt 8 dmg; KO'd DUST OUTLAW |
| 122 | 11 | `combat` | 13/210hp 42atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 6/10), [2]DYNAMITE TOSS(T2 6/11) | [0]*BOUNTY HUNTER 188/188hp (6/9,6/9) | `tmove 0 6` — (6,4-6,5) 3S +3star | Enemy cast BOUNTY HUNTER: SNIPE; Took 13 dmg; Defeated on Lv 11 |

<details>
<summary>Board States & Raw JSON Replies by Turn (122 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"t":0,"m":12} -> tmove 0 12 | tok=810p(0c)+9o 486ms
  r0:CGTDGCXD r1:DCDDCSSC r2:GTCCTTCC r3:GGCGSXCD r4:SXDGSTDT r5:SDGDXSCC r6:XTGDSSTS
#002 Lv01 T02 [combat] reply={"m":16} -> move 16 | tok=914p(256c)+5o 604ms
  r0:CGTDDTDD r1:DCDDTCXC r2:GTCCGTCC r3:GGCGXXCD r4:SXDGGTDT r5:SDGDCXCC r6:XTGDTSTS
#003 Lv01 T03 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=651p(256c)+9o 754ms
  r0:CSCGSDCC r1:DGDXCGDD r2:GCTSDTXC r3:GTCGGXCD r4:SGSTXTDT r5:SXTDGXCC r6:XTCGTSTS
#004 Lv01 T04 [combat] reply={"m":9} -> move 9 | tok=778p(256c)+5o 590ms
  r0:SSCGSSGX r1:XGDXCGCC r2:CCTSDSXC r3:CTCGGDCD r4:DSSTTGDT r5:SXTDGTCC r6:XTCGTSTS
#005 Lv01 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=761p(256c)+9o 524ms
  r0:SSCGCGXS r1:XGDXGSGX r2:CCTSXSXC r3:CTCGSDCD r4:DSSTCTDT r5:SXTDDTCC r6:XTCGTSTS
#006 Lv01 T06 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=711p(256c)+9o 539ms
  r0:SSCGGXDC r1:XGDXDGSS r2:CCTSCSGC r3:CTCGXSTD r4:DSSTSDCT r5:SXTDCTDC r6:XTCGDSCS
#007 Lv01 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=699p(256c)+9o 532ms
  r0:SGGCXTGT r1:XSCDGCDD r2:CGDXCXDC r3:CCTSXSGC r4:DTCGTDCD r5:SXTDCTDC r6:XTCGDSCS
#008 Lv01 T07 [bounty_draft] reply={"p":0} -> pick 0 | tok=551p(256c)+5o 744ms
#009 Lv02 T01 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=967p(384c)+9o 605ms
  r0:DXXCSTTS r1:TGTXTXTX r2:DTGTXTGT r3:GDXXTGCX r4:SCDGXSTT r5:TCDDSTGT r6:XTCCXCCX
#010 Lv02 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=699p(256c)+9o 787ms
  r0:DXTXGGDS r1:TGXDGXTX r2:DTTCDTGT r3:GDGSCGCX r4:SCXCSSTT r5:TCDGXTGT r6:XTDDSXCX
#011 Lv02 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=799p(256c)+9o 486ms
  r0:DXDDSGDS r1:TGTXGGTX r2:DTTXGXGT r3:GDGCDTCX r4:SCXCCGTT r5:TCDGXTGT r6:XTDDSXCX
#012 Lv02 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=742p(256c)+9o 677ms
  r0:XGCCSCSS r1:TGTXSGDX r2:DTTXGXTT r3:GDGCDTCX r4:SCXCCGTT r5:TCDGXTGT r6:XTDDSXCX
#013 Lv02 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=664p(256c)+9o 603ms
  r0:XGSTSXCG r1:TGXXSGDS r2:DTTXGXTS r3:GDGCDTCC r4:SCXCCGTT r5:TCDGXTGD r6:XTDDSXCX
#014 Lv02 T06 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=700p(256c)+9o 482ms
  r0:DSSXSDGD r1:XGGTSXDG r2:DSSXGGXS r3:GDGCDXGS r4:SCXCCGDT r5:TCDGXTGD r6:XTDDSXCX
#015 Lv02 T06 [bounty_draft] reply={"p":1} -> pick 1 | tok=559p(256c)+5o 846ms
#016 Lv03 T01 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=739p(256c)+9o 602ms
  r0:TXCSSTCD r1:GDTGDDGX r2:GXDCDXGD r3:XCCXXSDC r4:TGCTSGSX r5:XCSSCGXX r6:TXXDCXTD
#017 Lv03 T02 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=738p(256c)+9o 1010ms
  r0:TCCTDDGX r1:GXCSXDCD r2:GDTSSTGX r3:XXDGDDGD r4:TGCTSSDC r5:XCSSCGSX r6:TXXDCGTD
#018 Lv03 T03 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=722p(256c)+9o 453ms
  r0:SGTTXGXS r1:TCCSDDGT r2:GXCSXDCD r3:GDTGSTGD r4:XXDTSSGC r5:TGCSCGSX r6:TCSDCGTD
#019 Lv03 T04 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=688p(256c)+9o 744ms
  r0:SGTGDSGS r1:TCCTCCGT r2:GXCXSTCD r3:GDTGXGGD r4:XXDTDDSC r5:TGCSCDSX r6:TCSDCTTD
#020 Lv03 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=694p(256c)+9o 1032ms
  r0:SGDDGGCS r1:TCCGCCST r2:GXCTDSGD r3:GDTXSTGD r4:XXTGXGSC r5:TGCSCDSX r6:TCSDCTTD
#021 Lv03 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=645p(256c)+9o 651ms
  r0:SGDSXXDS r1:TCCDTSXT r2:GXTTDSCD r3:GDGXSTCD r4:XXDGXGSC r5:TGCSCDSX r6:TCSDCTTD
#022 Lv03 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=657p(256c)+9o 627ms
  r0:SGDSXCCS r1:TCCDTSTT r2:GXTTDSSD r3:GDGXSTXD r4:XXDGXGDS r5:TGCSCDSX r6:TCSDCTTD
#023 Lv03 T08 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=701p(256c)+9o 570ms
  r0:GSGXTXGG r1:TSDSXGGS r2:GXTTDSSD r3:GDGXSTXD r4:XXDGXGDS r5:TGCSCDSX r6:TCSDCTTD
#024 Lv03 T09 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=650p(256c)+9o 462ms
  r0:GSSDXXDX r1:TSGCDTSS r2:GXDSSGGD r3:GDGXDTXD r4:XXDGXGDS r5:TGCSCDSX r6:TCSDCTTD
#025 Lv03 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=766p(256c)+9o 502ms
  r0:GSTDDGXD r1:TSXCDTSS r2:GXDSSGGD r3:GGSXDTXD r4:XXGGXGDS r5:TGCSCDSX r6:TCSDCTTD
#026 Lv03 T10 [bounty_draft] reply={"p":1} -> pick 1 | tok=557p(256c)+5o 590ms
#027 Lv04 T01 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=792p(256c)+9o 1001ms
  r0:DXSCXCGS r1:XXTDXCCT r2:SGCGDGDC r3:CCDSGGXX r4:DXSCXDCG r5:TXXGXTGX r6:XTXTTCCS
#028 Lv04 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=702p(256c)+9o 924ms
  r0:CGSTSCGS r1:DXDCXCCT r2:XTSDXGDC r3:SXTGDGXX r4:DXDSGDCG r5:TGSCXTGX r6:XCXGXCCS
#029 Lv04 T03 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=728p(256c)+9o 474ms
  r0:SXTTSCGS r1:CCSCXCCT r2:TGSDXGDC r3:SSTGDGXX r4:DGDSGDCG r5:TGSCXTGX r6:XCXGXCCS
#030 Lv04 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=777p(256c)+9o 808ms
  r0:SGCXSCGS r1:SXGTXCCT r2:TGGDXGDC r3:STTGDGXX r4:DGDSGDCG r5:TGSCXTGX r6:XCXGXCCS
#031 Lv04 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=714p(256c)+9o 677ms
  r0:TCTSCXDS r1:SXTSXGGT r2:GGCTDCDC r3:SXGDDGXX r4:DGDSGDCG r5:TGSCXTGX r6:XCXGXCCS
#032 Lv04 T06 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=677p(256c)+9o 593ms
  r0:TSTSCXDS r1:SGTSXGGT r2:GGCTDCDC r3:SXXDDGXX r4:DCDSGDCG r5:TXSCXTGX r6:XCXGXCCS
#033 Lv04 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=610p(256c)+9o 857ms
  r0:CDXSCXDS r1:TSTSXGGT r2:SGXTDCDC r3:GGCDDGXX r4:SXXSGDCG r5:DCDCXTGX r6:TCSGXCCS
#034 Lv04 T08 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=753p(256c)+9o 582ms
  r0:CDXDCDGS r1:TSTSSDDS r2:SGXSDXGT r3:GGCTTGDC r4:SXXSSCXX r5:DCDCCTCX r6:TCSGDCCS
#035 Lv04 T09 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=696p(256c)+9o 823ms
  r0:CDXGTDDS r1:TSTDCGGS r2:SGXSCXDT r3:GGCSSXGC r4:SXXTTGXX r5:DCDSSXTX r6:TCSGDGCS
#036 Lv04 T09 [bounty_draft] reply={"p":1} -> pick 1 | tok=551p(256c)+5o 565ms
#037 Lv05 T01 [combat] reply={"m":1} -> move 1 | tok=926p(256c)+5o 570ms
  r0:SSGSDTCD r1:GSXDXDGC r2:XCXXDSGC r3:SSGSDGXS r4:XTTSCGDG r5:SDSXTDGX r6:CCXCDCGG
#038 Lv05 T02 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=946p(256c)+9o 522ms
  r0:SSGXTGCD r1:GSXSTTGC r2:XCXXSSGC r3:SSGSXGXS r4:XTTSCGDG r5:SDSXTDGX r6:CCXCDCGG
#039 Lv05 T03 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=968p(256c)+9o 936ms
  r0:SSGTSXCD r1:GSXCSGGC r2:XCXXGTGC r3:SSGXXGXS r4:XTTGCGDG r5:SDSCTDGX r6:CCXCDCGG
#040 Lv05 T04 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=760p(256c)+9o 601ms
  r0:SSGCSXTD r1:GSXTDXDC r2:XCXCSGCC r3:SSGXSTGS r4:XTTGCTDG r5:SDSCTDGX r6:CCXCDCGG
#041 Lv05 T05 [combat] reply={"m":2} -> move 2 | tok=757p(256c)+5o 798ms
  r0:SSGCSXTD r1:GSXTDXSC r2:XCXCSGDC r3:SSGXSTSS r4:XTTGCTTD r5:SDSCTDDX r6:CCXCDCCG
#042 Lv05 T06 [combat] reply={"m":7} -> move 7 | tok=764p(256c)+5o 517ms
  r0:SCDCCSXD r1:GDDTSXTC r2:XTCCDXSC r3:SSGGSGDS r4:XTTGSTSD r5:SDSCCDDX r6:CCXCDCCG
#043 Lv05 T07 [combat] reply={"m":9} -> move 9 | tok=790p(256c)+5o 825ms
  r0:SCDGGDSD r1:GDDCDSDC r2:XTCTCSXC r3:SSGCSXTS r4:XTTGDXSD r5:SDSGSGDX r6:CCXCSTSG
#044 Lv05 T08 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=739p(256c)+9o 673ms
  r0:SSCXSDDG r1:GCDTCCSC r2:XTSCGCXC r3:SSGCXXTS r4:XTTDCXSD r5:SDSTSGDX r6:CCXCDTSG
#045 Lv05 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=701p(256c)+9o 676ms
  r0:SSCXDSTT r1:GCDTTDSG r2:XTSCCSDC r3:SSGCXDTS r4:XTTDCCSD r5:SDSTSGDX r6:CCXCDTSG
#046 Lv05 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=735p(256c)+9o 921ms
  r0:SSCXDTTD r1:GCDTTGTG r2:XTSCCSDC r3:SSGCXTCS r4:XTTDCCSD r5:SDSTSGDX r6:CCXCDTSG
#047 Lv05 T11 [combat] reply={"m":0} -> move 0 | tok=705p(256c)+5o 566ms
  r0:SSCXDDCD r1:GCDXDGTG r2:XTSCCSDC r3:SSGCXTCS r4:XTTDCCSD r5:SDSTSGDX r6:CCXCDTSG
#048 Lv05 T12 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=758p(256c)+9o 601ms
  r0:SGSSCSTC r1:GSCGXGTG r2:XCDXDGDC r3:STSXCSCS r4:XSGCXTSD r5:SDSDSGDX r6:CCXCDTSG
#049 Lv05 T13 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=753p(256c)+9o 526ms
  r0:SSTXCSTC r1:GGCGXGTG r2:XCDXDGDC r3:STSXCSCS r4:XSGCXTSD r5:SDSDSGDX r6:CCXCDTSG
#050 Lv05 T13 [power_draft] reply={"p":1} -> pick 1 | tok=582p(256c)+5o 746ms
#051 Lv06 T01 [combat] reply={"m":9} -> move 9 | tok=844p(256c)+5o 540ms
  r0:TTCCXDST r1:XDCGCDSS r2:TSTXTTGC r3:GTTDXDTX r4:CCSXCDTC r5:XTDSGCDT r6:TGXXCCGG
#052 Lv06 T02 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=809p(256c)+9o 584ms
  r0:TTDXGDXT r1:XDTDCDST r2:TSGTCGGC r3:GTTCDCTX r4:CCSGCXTC r5:XTDSGCDT r6:TGXXCSGG
#053 Lv06 T03 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=850p(256c)+9o 798ms
  r0:TSSDSCXT r1:XTDSXSST r2:TDTXXSGC r3:GSGDGGTX r4:CCSGDXTC r5:XTDSGCDT r6:TGXXCSGG
#054 Lv06 T04 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=853p(256c)+9o 586ms
  r0:TDDTSCXT r1:XTDDXSST r2:TDTXXSGC r3:GSGDGGTX r4:CCSGDXTC r5:XTDSGCDT r6:TGXXCSGG
#055 Lv06 T05 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=807p(256c)+9o 935ms
  r0:TDGSDXXT r1:XDCCSCST r2:TTDTXSGC r3:GSTXXSTX r4:CCSDDXTC r5:XTDSGCDT r6:TGXXCSGG
#056 Lv06 T06 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=812p(256c)+9o 610ms
  r0:TGTGDXXT r1:TDGSSCST r2:XXCCXSGC r3:GSDXXSTX r4:CCSDDXTC r5:XTDSGCDT r6:TGXXCSGG
#057 Lv06 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=704p(256c)+9o 467ms
  r0:TGTXTGXT r1:TDGCGTCT r2:XXCGDDGC r3:GSDCXCTX r4:CCSDDXTC r5:XTDSGCDT r6:TGXXCSGG
#058 Lv06 T08 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=718p(256c)+9o 596ms
  r0:TGGTCGXT r1:TDDCGTCT r2:XXTXTDGC r3:GSCCDCTX r4:CCSCXXTC r5:XTDSGCDT r6:TGXXCSGG
#059 Lv06 T08 [bounty_draft] reply={"p":1} -> pick 1 | tok=584p(256c)+5o 794ms
#060 Lv07 T01 [combat] reply={"m":4} -> move 4 | tok=853p(256c)+5o 958ms
  r0:DDCGDSDT r1:CGDTSSCX r2:TGGTCTCT r3:DCTGXDTD r4:XGGTTCCX r5:CDDGCXDG r6:TDTSDSSC
#061 Lv07 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=747p(256c)+9o 545ms
  r0:GTXGDSDT r1:DXCGSSCX r2:CSTDCTCT r3:DXCXXDTD r4:XXTGTCCX r5:CGSGCXDG r6:TGTSDSSC
#062 Lv07 T03 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=724p(256c)+9o 527ms
  r0:GGXGDTDT r1:DTCGDSDX r2:CGTDSSCT r3:DTCXCTCD r4:XSTGXDTX r5:CGSGTXDG r6:TGTSDSSC
#063 Lv07 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=709p(256c)+9o 869ms
  r0:GGXGGDTD r1:DTCGTXST r2:CGTDDGGX r3:DTCXTSGC r4:XSTGCTCX r5:CGSGXDTG r6:TGTDTXDC
#064 Lv07 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=710p(256c)+9o 964ms
  r0:GXSGXDTD r1:DCCGTXST r2:CDGDDGGX r3:DXCXTSGC r4:XSTGCTCX r5:CGSGXDTG r6:TGTDTXDC
#065 Lv07 T06 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=774p(256c)+9o 1058ms
  r0:GDGTTDTD r1:DTSDXXST r2:CDSGTGGX r3:DXCTTSGC r4:SDTGCTCX r5:CGSGXDTG r6:TGTDTXDC
#066 Lv07 T07 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=801p(256c)+9o 555ms
  r0:GDGSSCTD r1:DTSTSDTT r2:CDSDTXSX r3:DXCTTSGC r4:SDTGXCCX r5:CGSGXDTG r6:TGTDTXDC
#067 Lv07 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=733p(256c)+9o 948ms
  r0:DSXXTCTD r1:XTSCGDTT r2:TGXSDXSX r3:DXCTSSGC r4:SDTDSCCX r5:CGSXTDTG r6:TGTDTTDC
#068 Lv07 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=739p(256c)+9o 1134ms
  r0:DSXTCCTD r1:XTSCGDTT r2:TGXDCXSX r3:DXCTTSGC r4:SDTDGCCX r5:CGSXTDTG r6:TGTDTTDC
#069 Lv07 T10 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=687p(256c)+9o 855ms
  r0:DSGDGCTD r1:XTCCGGTT r2:TGSXSDSX r3:DXXTGXGC r4:SDCDCSCX r5:CGSDGCTG r6:TGDXTDDC
#070 Lv07 T10 [bounty_draft] reply={"p":2} -> pick 2 | tok=583p(256c)+5o 1024ms
#071 Lv08 T01 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=843p(256c)+9o 607ms
  r0:GTXTTCSC r1:CDGCCSGT r2:XTXSGCXT r3:TGGXGXCC r4:TDXGCTDC r5:XGTXTTXG r6:XSDCGGXX
#072 Lv08 T02 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=777p(256c)+9o 450ms
  r0:GTXSGSSC r1:CTXCGCGT r2:XDGTTSXT r3:TTXSGXCC r4:TDXXCTDC r5:XGTXTTXG r6:XSDCGGXX
#073 Lv08 T03 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=823p(256c)+9o 734ms
  r0:GTGXSCSC r1:CTTSGSGT r2:XDXCGCXT r3:TTXTTSCC r4:TDDSGXDC r5:XGCGCTXG r6:XSDCGGXX
#074 Lv08 T04 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=842p(256c)+9o 593ms
  r0:GTCSGSGC r1:CTGTXCCT r2:XDTXSSDT r3:TTXSGCSC r4:TDXCGSGC r5:XGDTTDXG r6:XSDSGTCX
#075 Lv08 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=745p(256c)+9o 771ms
  r0:GXDSGSGC r1:CSSTGCCT r2:XCXDCSDT r3:TTCSGCSC r4:TDGCXSGC r5:XGDTSDXG r6:XSDSTTCX
#076 Lv08 T06 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=787p(256c)+9o 785ms
  r0:SDDXGSGC r1:GDTTGCCT r2:CCDDCSDT r3:TTCSGCSC r4:TDGCXSGC r5:XGDTSDXG r6:XSDSTTCX
#077 Lv08 T07 [combat] reply={"t":1,"m":12} -> tmove 1 12 | tok=843p(256c)+9o 712ms
  r0:SSDXGDGC r1:GCTTGTCT r2:CDCDCCDT r3:TTCSGSCC r4:TDGCXCGC r5:XGDTSDXG r6:XSDSTTCX
#078 Lv08 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=818p(256c)+9o 580ms
  r0:CXGTGDGC r1:SDSDGTCT r2:GSGTCCDT r3:TTDSGSCC r4:TGTCXCGC r5:XGCTSDXG r6:XSCSTTCX
#079 Lv08 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=890p(256c)+9o 591ms
  r0:DTSTGDGC r1:CGTDGTCT r2:CXGTCCDT r3:GDGSGSCC r4:TGDCXCGC r5:XGCTSDXG r6:XSCSTTCX
#080 Lv08 T10 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=810p(256c)+9o 704ms
  r0:STTCGDGC r1:DGSDGTCT r2:CGSTCCDT r3:CXGSGSCC r4:TDDCXCGC r5:XGCTSDXG r6:XSCSTTCX
#081 Lv08 T11 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=830p(256c)+9o 514ms
  r0:STTCGDGC r1:DGTDGTCT r2:CGGTCCDT r3:CXTGGSCC r4:TDDCXCGC r5:XGCTSDXG r6:XSCSTTCX
#082 Lv08 T12 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=841p(256c)+9o 646ms
  r0:STSCGDGC r1:DGCDGTCT r2:CGCGCCDT r3:CXSGGSCC r4:TDDCXCGC r5:XGCTSDXG r6:XSCSTTCX
#083 Lv08 T13 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=817p(256c)+9o 574ms
  r0:STSCCDGC r1:DGCDXTCT r2:CGCCGCDT r3:CXSGSSCC r4:TDDCXCGC r5:XGCTSDXG r6:XSCSTTCX
#084 Lv08 T14 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=706p(256c)+9o 670ms
  r0:STTCCGXT r1:DGDTGXGC r2:CGSDXDCT r3:CXGCGTDT r4:TDSDXCGC r5:XGCTSDXG r6:XSGSTTCX
#085 Lv08 T14 [bounty_draft] reply={"p":1} -> pick 1 | tok=577p(256c)+5o 704ms
#086 Lv09 T01 [combat] reply={"m":0} -> move 0 | tok=782p(256c)+5o 762ms
  r0:CGTGTDCS r1:STTSTTDS r2:XGSCXCCT r3:TDDGGCXT r4:STGCCSDD r5:GDGDCGCC r6:DTSDXDSS
#087 Lv09 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=783p(256c)+9o 775ms
  r0:CDGTCTSS r1:STXCXGCS r2:XGSXDGDT r3:TDSTGDXT r4:STDGXSDD r5:GDGDCGCC r6:DTSDXDSS
#088 Lv09 T03 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=786p(256c)+9o 1010ms
  r0:CDSTDTSS r1:STGCCGCS r2:XGSDDGDT r3:TDSCGDXT r4:STGTXSDD r5:GDGCCGCC r6:DTSTXDSS
#089 Lv09 T04 [combat] reply={"m":2} -> move 2 | tok=776p(256c)+5o 488ms
  r0:CDSTTGSS r1:STGTDTSS r2:XGSCCGCT r3:TDSCGGXT r4:STGTXSDD r5:GDGCCGCC r6:DTSTXDSS
#090 Lv09 T05 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=805p(256c)+9o 1037ms
  r0:CGXGSCXS r1:STXCGGSS r2:XGSGDDST r3:TDTTDGXT r4:STGCGTDD r5:GDGTXSGC r6:DTSTXDSS
#091 Lv09 T06 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=861p(256c)+9o 669ms
  r0:GSTSTGXS r1:CGCCSCSS r2:STGCDDST r3:XGSGDGXT r4:SDGCGTDD r5:GDGTXSGC r6:DTSTXDSS
#092 Lv09 T07 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=762p(256c)+9o 578ms
  r0:GSSCTGXS r1:CSTGSCSS r2:SGGXDDST r3:XTTXDGXT r4:SDCSGTDD r5:GDSTXSGC r6:DTSTXDSS
#093 Lv09 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=737p(256c)+9o 624ms
  r0:DTXTTGXS r1:GCSCSCSS r2:CSTXDDST r3:XTTXDGXT r4:SDCSGTDD r5:GDSTXSGC r6:DTSTXDSS
#094 Lv09 T09 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=796p(256c)+9o 1158ms
  r0:DXGTSGXS r1:GSSCSCSS r2:CCTXDDST r3:XXTXDGXT r4:SCCSGTDD r5:GSSTXSGC r6:TTSTXDSS
#095 Lv09 T10 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=839p(256c)+9o 566ms
  r0:CCDTSGXS r1:CDGCSCSS r2:DXGXDDST r3:GSSTDGXT r4:SCTSGTDD r5:GSSTXSGC r6:TTSTXDSS
#096 Lv09 T11 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=751p(256c)+9o 774ms
  r0:CCGCSGXS r1:CDSGSCSS r2:DXXGDDST r3:GSDXDGXT r4:SCDTGTDD r5:GSGCXSGC r6:TTGXXDSS
#097 Lv09 T11 [bounty_draft] reply={"p":0} -> pick 0 | tok=586p(256c)+5o 653ms
#098 Lv10 T01 [combat] reply={"m":6} -> move 6 | tok=865p(256c)+5o 545ms
  r0:GCCTSXCT r1:SDGCCSXG r2:TCSDXTSG r3:TGTTCGTC r4:XGCXTTST r5:XCTTCTCG r6:SGGCDSGG
#099 Lv10 T02 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=819p(256c)+9o 611ms
  r0:GCCSTCCT r1:SDGTSXXG r2:TCSDXXSG r3:TGTTCCGC r4:XGCXTXST r5:XCTTCSCG r6:SGGCDSGG
#100 Lv10 T03 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=879p(256c)+9o 968ms
  r0:GCCSSGSS r1:SDGTTCCD r2:TCSDSXXC r3:TGTTXXST r4:XGCXTCST r5:XCTTCSCG r6:SGGCDSGG
#101 Lv10 T04 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=825p(256c)+9o 702ms
  r0:GCSTSGDD r1:SDCDGXCS r2:TCCSDSDD r3:TGGTCGDT r4:XGSDSXST r5:XCCXSSCG r6:SGGCDSGG
#102 Lv10 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=759p(256c)+9o 550ms
  r0:GCSTGXTD r1:SDCDSGXS r2:TCCSGGCC r3:TGGTDSTT r4:XGSDCGST r5:XCCXSXCG r6:SGGCDSGG
#103 Lv10 T06 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=757p(256c)+9o 1107ms
  r0:GSDTXXTD r1:SDSDTSXS r2:TCXSTGCC r3:TGGTDSTT r4:XGSDCGST r5:XCCXSXCG r6:SGGCDSGG
#104 Lv10 T07 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=746p(256c)+9o 766ms
  r0:GGXDXGSD r1:SCDTTSTS r2:TCSDTGCC r3:TSXSDSTT r4:XSGTCGST r5:XDSDSXCG r6:SCGXDSGG
#105 Lv10 T08 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=759p(256c)+9o 898ms
  r0:GXDGDGSD r1:SGCDXSTS r2:TCXCTGCC r3:TGSDDSTT r4:XSXSCGST r5:XSGTSXCG r6:SGGXDSGG
#106 Lv10 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=723p(256c)+9o 602ms
  r0:GXDGDCCS r1:SGCDXGTD r2:TCXCTGCC r3:TGSDDSTT r4:XSXSCGST r5:XSGTSXCG r6:SGGXDSGG
#107 Lv10 T10 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=808p(256c)+9o 611ms
  r0:GXSDTCCS r1:SGCGXXTD r2:TCXCTTCC r3:TGSDDCTT r4:XSXSCSST r5:XSGTSXCG r6:SGGXDSGG
#108 Lv10 T11 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=837p(256c)+9o 803ms
  r0:GXSTTXDS r1:SGCDTCCD r2:TCXGXXTC r3:TGSCTTCT r4:XSXDDCTT r5:XSGTCXCG r6:SGGXDSGG
#109 Lv10 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=782p(256c)+9o 609ms
  r0:GXSTSSGS r1:SGCDTXDD r2:TCXGTCTC r3:TGSCXXDC r4:XSXDDCCT r5:XSGTCXCG r6:SGGXDSGG
#110 Lv10 T13 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=840p(256c)+9o 651ms
  r0:GXGGCXCS r1:SGCCSGXD r2:TCXDXSDC r3:TGSGCXTC r4:XSXDXDDT r5:XSGTDGCG r6:SGGXDSGG
#111 Lv10 T14 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=903p(256c)+9o 792ms
  r0:GTGGCXCS r1:SXCCSGXD r2:TTXDXSDC r3:TXGGCXTC r4:XGXDXDDT r5:XCGTDGCG r6:SGGXDSGG
#112 Lv10 T15 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=944p(256c)+9o 625ms
  r0:GTGCDDCS r1:SXCGCXCD r2:TTXCSGXC r3:TXGDXSDC r4:XGXGCXTT r5:XCGTXGCG r6:SGGXDSGG
#113 Lv10 T16 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=899p(256c)+9o 643ms
  r0:GGTXDDCS r1:STGCCXCD r2:TXXGSGXC r3:TTGCXSDC r4:XXCDCXTT r5:XCXTXGCG r6:SGXXDSGG
#114 Lv10 T17 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=767p(256c)+9o 599ms
  r0:XCDTDDCS r1:GGCXCXCD r2:SGXCSGXC r3:TTSGCSDC r4:XCGDCXTT r5:XCXTXGCG r6:SGGXDSGG
#115 Lv10 T17 [power_draft] reply={"p":1,"r":0} -> pick 1 0 | tok=614p(256c)+9o 840ms
#116 Lv11 T01 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=791p(256c)+9o 794ms
  r0:XTGTCGSD r1:CSTSXXSG r2:DSGDGSXG r3:STCXXTDC r4:XCXGDGDC r5:CTGDXCGT r6:GDSCDSXS
#117 Lv11 T02 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=865p(256c)+9o 564ms
  r0:XTCDGGSD r1:CSGTGCSG r2:DSTSDSXG r3:STGDGTDC r4:XCCGDGDC r5:CTGDXCGT r6:GDSCDSXS
#118 Lv11 T03 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=807p(256c)+9o 1006ms
  r0:XGSGSTSD r1:CTTSGGSG r2:DSCSTCXG r3:SSGDCSDC r4:XCCSXTDC r5:CTGDCCGT r6:GDSCDSXS
#119 Lv11 T04 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=782p(256c)+9o 890ms
  r0:XGCTCGSD r1:CTSCTTSG r2:DSCDSCXG r3:SSGDCSDC r4:XCCSXTDC r5:CTGDCCGT r6:GDSCDSXS
#120 Lv11 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=697p(256c)+9o 566ms
  r0:XTGSCGSD r1:CXCDTTSG r2:DDTGSCXG r3:SDCXCSDC r4:XGGTXTDC r5:CTGSCCGT r6:GDSCDSXS
#121 Lv11 T06 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=917p(256c)+9o 414ms
  r0:TXSGGDSD r1:XTGSSGSG r2:CXCSCGXG r3:SDCGSCDC r4:XGGXCSDC r5:CTGTXTGT r6:GDSSDSXS
#122 Lv11 T07 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=798p(256c)+9o 644ms
  r0:TTGXGDSD r1:TTXGTGSG r2:CDCSCGXG r3:SDCGSCDC r4:XGGXCSDC r5:CTGTXTGT r6:GDSSDSXS
```

</details>
