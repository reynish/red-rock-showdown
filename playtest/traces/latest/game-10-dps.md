# Game 10 · GUNSLINGER (DPS) — DEFEAT @ LV 10

- **Agent:** `GUNSLINGER` (DPS persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 10** (`defeat`, Level `10/15`, Stage `2`)
- **Final Hero:** LV `10` | HP `0/180` | SHD `0` | ATK `46` | Mult `1.3x`
- **Final Powers (2/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] SPUR JAB` (T1 star, 7g)
- **Bounties Picked (8):** `bandolier_charge`, `iron_sights`, `iron_sights`, `iron_sights`, `iron_sights`, `iron_sights`, `bandolier_charge`, `iron_sights`
- **Combat Telemetry:** `100` swaps | `32` extra turns | `2077` dmg dealt | `460` dmg taken
- **LLM Usage & Timing:** `109` decisions (`0` fallbacks) | Prompt `93,696` tok (Cached `43,520` tok, `46.4%`) | Completion `757` tok | Total `94,453` tok | `49.29s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 14` — (3,4-4,4) 5X ~34dmg +TURN | Dealt 34 dmg; +1 EXTRA TURN |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 34/68hp | `move 6` — (2,4-2,5) 3X ~18dmg | Dealt 18 dmg; +1 EXTRA TURN |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 16/68hp | `move 0` — (1,0-1,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 16 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 4 | 1 | `bounty_draft` | 180/180hp 18atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 2 (HP 180->180) |
| 5 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 3` — (3,0-4,0) 5D +TURN | +1 EXTRA TURN |
| 6 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 0` — (0,2-1,2) 3X ~20dmg | Dealt 20 dmg; Took 11 dmg |
| 7 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 67/87hp | `move 1` — (2,0-2,1) 4D +TURN | +1 EXTRA TURN |
| 8 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 67/87hp | `move 0` — (0,1-0,2) 3X ~20dmg | Dealt 20 dmg; Took 11 dmg |
| 9 | 2 | `combat` | 158/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 47/87hp | `tmove 0 7` — (6,6-6,7) 3X ~20dmg | Dealt 20 dmg |
| 10 | 2 | `combat` | 158/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 27/87hp | `move 9` — (6,5-6,6) 3D | Took 11 dmg |
| 11 | 2 | `combat` | 147/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 27/87hp | `move 7` — (3,6-3,7) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 27 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 12 | 2 | `bounty_draft` | 147/180hp 20atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 3 (HP 147->180) |
| 13 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 4` — (4,4-4,5) 4X ~35dmg +TURN | Dealt 35 dmg; +1 EXTRA TURN |
| 14 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 42/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 2` — (3,5-4,5) 3X ~24dmg | Dealt 24 dmg; Took 11 dmg |
| 15 | 3 | `combat` | 169/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 18/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,4-0,5) 3X ~24dmg | Dealt 18 dmg; KO'd DUST DRIFTER |
| 16 | 3 | `combat` | 169/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 77/77hp | `move 2` — (2,3-2,4) 4C +TURN | +1 EXTRA TURN |
| 17 | 3 | `combat` | 169/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 77/77hp | `move 3` — (3,4-3,5) 5T +TURN | Cast SNAP SHOT; Dealt 46 dmg; +1 EXTRA TURN |
| 18 | 3 | `combat` | 169/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 31/77hp | `move 0` — (1,0-1,1) 3S | Took 11 dmg |
| 19 | 3 | `combat` | 158/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 31/77hp | `move 0` — (1,2-2,2) 3C | (1,2-2,2) 3C |
| 20 | 3 | `combat` | 158/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 31/77hp | `move 2` — (1,5-2,5) 3S | (1,5-2,5) 3S |
| 21 | 3 | `combat` | 158/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 31/77hp | `move 1` — (1,4-2,4) 3D | (1,4-2,4) 3D |
| 22 | 3 | `combat` | 158/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 31/77hp | `tmove 1 6` — (4,3-4,4) 4C +TURN | +1 EXTRA TURN |
| 23 | 3 | `combat` | 158/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 31/77hp | `move 0` — (0,4-0,5) 3S | (0,4-0,5) 3S |
| 24 | 3 | `combat` | 158/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 31/77hp | `tmove 1 0` — (2,2-2,3) 3D | (2,2-2,3) 3D |
| 25 | 3 | `combat` | 158/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 31/77hp | `tmove 1 0` — (2,3-2,4) 3G +3gold | Dealt 29 dmg |
| 26 | 3 | `combat` | 158/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 2/77hp | `tmove 1 6` — (4,3-5,3) 4D +TURN | +1 EXTRA TURN |
| 27 | 3 | `combat` | 158/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 2/77hp | `tmove 1 6` — (4,2-4,3) 3X ~24dmg | Dealt 2 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 28 | 3 | `bounty_draft` | 158/180hp 24atk · [0]SNAP SHOT(T1 3/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 4 (HP 158->180) |
| 29 | 4 | `combat` | 180/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 5` — (2,4-2,5) 3X ~28dmg+3C | Cast SNAP SHOT; Dealt 81 dmg; Took 12 dmg |
| 30 | 4 | `combat` | 168/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 17/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 4` — (3,0-3,1) 3X ~28dmg | Dealt 17 dmg; KO'd CATTLE RUSTLER |
| 31 | 4 | `combat` | 168/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 0` — (1,3-2,3) 3S | (1,3-2,3) 3S |
| 32 | 4 | `combat` | 168/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 0` — (1,1-2,1) 3T | (1,1-2,1) 3T |
| 33 | 4 | `combat` | 168/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 4` — (5,0-5,1) 3T | (5,0-5,1) 3T |
| 34 | 4 | `combat` | 168/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 0` — (1,4-2,4) 3D | Took 11 dmg |
| 35 | 4 | `combat` | 157/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 5` — (3,1-3,2) 4S +TURN | +1 EXTRA TURN |
| 36 | 4 | `combat` | 157/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 1` — (2,2-2,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 37 | 4 | `combat` | 157/180hp 28atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 81/81hp | `move 0` — (1,5-1,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 53 dmg; Took 11 dmg |
| 38 | 4 | `combat` | 146/180hp 28atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 28/81hp | `move 0` — (0,4-0,5) 3C | (0,4-0,5) 3C |
| 39 | 4 | `combat` | 146/180hp 28atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 28/81hp | `tmove 1 0` — (0,4-1,4) 3G +3gold | Took 22 dmg |
| 40 | 4 | `combat` | 124/180hp 28atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 28/81hp | `tmove 1 0` — (0,2-1,2) 3C | (0,2-1,2) 3C |
| 41 | 4 | `combat` | 124/180hp 28atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 28/81hp | `tmove 1 0` — (2,1-3,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 28 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 42 | 4 | `bounty_draft` | 124/180hp 28atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 5 (HP 124->160) |
| 43 | 5 | `combat` | 160/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 8` — [target 1] (5,6-6,6) 4G +TURN +4gold | Targeted [1] CATTLE RUSTLER; +1 EXTRA TURN |
| 44 | 5 | `combat` | 160/180hp 32atk · [0]SNAP SHOT(T1 4/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 103/103hp | `tmove 1 4` — (4,2-4,3) 3X ~32dmg | Dealt 32 dmg; +1 EXTRA TURN |
| 45 | 5 | `combat` | 160/180hp 32atk · [0]SNAP SHOT(T1 4/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 71/103hp | `tmove 1 11` — (6,1-6,2) 3X ~32dmg | Dealt 32 dmg; Took 14 dmg |
| 46 | 5 | `combat` | 146/180hp 32atk · [0]SNAP SHOT(T1 4/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 39/103hp | `tmove 1 6` — (4,0-4,1) 3T+3C | (4,0-4,1) 3T+3C |
| 47 | 5 | `combat` | 146/180hp 32atk · [0]SNAP SHOT(T1 4/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 39/103hp | `tmove 1 3` — (4,3-4,4) 3S | Cast SNAP SHOT; Dealt 39 dmg; KO'd CATTLE RUSTLER |
| 48 | 5 | `combat` | 146/180hp 32atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 141/141hp | `move 3` — (3,2-3,3) 4C +TURN | +1 EXTRA TURN |
| 49 | 5 | `combat` | 146/180hp 32atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 141/141hp | `move 5` — (3,1-4,1) 3S | +1 EXTRA TURN |
| 50 | 5 | `combat` | 146/180hp 32atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 3` — (2,1-3,1) 3X ~32dmg | Dealt 32 dmg |
| 51 | 5 | `combat` | 146/180hp 32atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 109/141hp | `tmove 0 0` — (1,3-2,3) 3S | Took 15 dmg |
| 52 | 5 | `combat` | 131/180hp 32atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 109/141hp | `move 2` — (0,2-1,2) 3D+4T +TURN | +1 EXTRA TURN |
| 53 | 5 | `combat` | 131/180hp 32atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 109/141hp | `tmove 0 8` — (4,3-5,3) 3S | Took 21 dmg |
| 54 | 5 | `combat` | 110/180hp 32atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 109/141hp | `move 2` — (2,1-3,1) 4C +TURN | +1 EXTRA TURN |
| 55 | 5 | `combat` | 110/180hp 32atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 109/141hp | `move 4` — (1,6-1,7) 3S | (1,6-1,7) 3S |
| 56 | 5 | `combat` | 110/180hp 32atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 109/141hp | `move 0` — (0,2-0,3) 3T | (0,2-0,3) 3T |
| 57 | 5 | `combat` | 110/180hp 32atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 109/141hp | `move 0` — (0,2-1,2) 3S | (0,2-1,2) 3S |
| 58 | 5 | `combat` | 110/180hp 32atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 109/141hp | `move 5` — (3,3-4,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 59 | 5 | `combat` | 110/180hp 32atk · [0]SNAP SHOT(T1 5/6) | [0]*SALOON BRAWLER 109/141hp | `move 6` — (3,5-3,6) 4D +TURN | +1 EXTRA TURN |
| 60 | 5 | `combat` | 110/180hp 32atk · [0]SNAP SHOT(T1 5/6) | [0]*SALOON BRAWLER 109/141hp | `move 8` — (5,2-5,3) 4T +TURN | +1 EXTRA TURN |
| 61 | 5 | `combat` | 110/180hp 32atk · [0]SNAP SHOT(T1 5/6) | [0]*SALOON BRAWLER 109/141hp | `move 3` — (2,1-3,1) 3X ~32dmg+3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 93 dmg; Took 15 dmg |
| 62 | 5 | `combat` | 95/180hp 32atk · [0]SNAP SHOT(T1 2/6) | [0]*SALOON BRAWLER 16/141hp | `tmove 0 0` — (1,3-1,4) 3S | (1,3-1,4) 3S |
| 63 | 5 | `combat` | 95/180hp 32atk · [0]SNAP SHOT(T1 2/6) | [0]*SALOON BRAWLER 16/141hp | `tmove 0 3` — (5,2-5,3) 4S +TURN | +1 EXTRA TURN |
| 64 | 5 | `combat` | 95/180hp 32atk · [0]SNAP SHOT(T1 2/6) | [0]*SALOON BRAWLER 16/141hp | `tmove 0 1` — (3,1-4,1) 3D | (3,1-4,1) 3D |
| 65 | 5 | `combat` | 95/180hp 32atk · [0]SNAP SHOT(T1 5/6) | [0]*SALOON BRAWLER 16/141hp | `move 1` — (0,2-1,2) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 16 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 66 | 5 | `power_draft` | 95/180hp 32atk · [0]SNAP SHOT(T1 3/6) | (wave cleared) | `pick 1` — Drafted SPUR JAB (T1 star) | Drafted SPUR JAB (T1 star); Started Lv 6 (HP 95->131) |
| 67 | 6 | `combat` | 131/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 2` — (0,5-1,5) 4X ~46dmg+3T +TURN | Dealt 46 dmg; +1 EXTRA TURN |
| 68 | 6 | `combat` | 131/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DUST OUTLAW 67/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (0,2-0,3) 3X ~32dmg | Dealt 32 dmg; Took 35 dmg |
| 69 | 6 | `combat` | 96/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DUST OUTLAW 35/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 2` — (1,5-2,5) 3X ~32dmg | Dealt 32 dmg |
| 70 | 6 | `combat` | 96/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DUST OUTLAW 3/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 11` — (5,6-6,6) 3S +3star | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 71 | 6 | `combat` | 76/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [0]*DUST OUTLAW 3/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 7` — (4,5-4,6) 3G +3gold | Took 14 dmg |
| 72 | 6 | `combat` | 62/180hp 32atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 3/7) | [0]*DUST OUTLAW 3/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 4` — (2,5-3,5) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 3 dmg; KO'd DUST OUTLAW; +1 EXTRA TURN |
| 73 | 6 | `combat` | 62/180hp 32atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 3/7) | [1]*DUST DRIFTER 90/90hp | `tmove 1 2` — (4,6-4,7) 3S +3star | (4,6-4,7) 3S +3star |
| 74 | 6 | `combat` | 62/180hp 32atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 6/7) | [1]*DUST DRIFTER 90/90hp | `move 6` — (5,4-5,5) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 33 dmg; +1 EXTRA TURN |
| 75 | 6 | `combat` | 62/180hp 32atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 2/7) | [1]*DUST DRIFTER 57/90hp | `tmove 1 9` — (5,4-6,4) 3X ~32dmg | Cast SNAP SHOT; Dealt 57 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 76 | 6 | `bounty_draft` | 62/180hp 32atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 6/7) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 7 (HP 62->98) |
| 77 | 7 | `combat` | 98/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 4` — (3,4-3,5) 3D+3T | Took 32 dmg |
| 78 | 7 | `combat` | 66/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 0` — (0,1-1,1) 3G +3gold | (0,1-1,1) 3G +3gold |
| 79 | 7 | `combat` | 66/180hp 36atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 0/7) | [0]*RATTLER BANDIT 128/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 0` — (1,3-1,4) 3X ~36dmg+3D | Dealt 36 dmg |
| 80 | 7 | `combat` | 66/180hp 36atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 0/7) | [0]*RATTLER BANDIT 92/128hp (6/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 5` — (4,0-4,1) 4T +TURN | Cast SNAP SHOT; Dealt 68 dmg; +1 EXTRA TURN |
| 81 | 7 | `combat` | 66/180hp 36atk · [0]SNAP SHOT(T1 2/6), [1]SPUR JAB(T1 0/7) | [0]*RATTLER BANDIT 24/128hp (6/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 0` — (1,1-2,1) 3X ~36dmg | Dealt 89 dmg; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 82 | 7 | `combat` | 66/180hp 36atk · [0]SNAP SHOT(T1 5/6), [1]SPUR JAB(T1 4/7) | [1]*DUST OUTLAW 53/118hp (3/9) | `tmove 1 4` — (3,3-3,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 53 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 83 | 7 | `bounty_draft` | 66/180hp 36atk · [0]SNAP SHOT(T1 2/6), [1]SPUR JAB(T1 4/7) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 8 (HP 66->102) |
| 84 | 8 | `combat` | 102/180hp 40atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (2,3-3,3) 5C +TURN | Dealt 91 dmg; +1 EXTRA TURN |
| 85 | 8 | `combat` | 102/180hp 40atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 49/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 9` — (5,0-6,0) 3X ~40dmg | Dealt 40 dmg; Enemy cast DYNAMITE KID: TNT TOSS, DUST OUTLAW: SIX-SHOOTER; Took 45 dmg |
| 86 | 8 | `combat` | 57/180hp 40atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 9/140hp (3/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 1` — (1,0-1,1) 3X ~40dmg | Cast SNAP SHOT; Dealt 85 dmg; KO'd DYNAMITE KID |
| 87 | 8 | `combat` | 57/180hp 40atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 0/7) | [1]*DUST OUTLAW 48/124hp (3/9) | `move 13` — (5,3-5,4) 3S+3T +3star | (5,3-5,4) 3S+3T +3star |
| 88 | 8 | `combat` | 57/180hp 40atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 3/7) | [1]*DUST OUTLAW 48/124hp (3/9) | `move 1` — (0,3-1,3) 3S +3star | (0,3-1,3) 3S +3star |
| 89 | 8 | `combat` | 57/180hp 40atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 6/7) | [1]*DUST OUTLAW 48/124hp (6/9) | `move 1` — (0,2-1,2) 4C +TURN | Dealt 48 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 90 | 8 | `bounty_draft` | 57/180hp 40atk · [0]SNAP SHOT(T1 4/6), [1]SPUR JAB(T1 9/7) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 9 (HP 57->102) |
| 91 | 9 | `combat` | 102/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 0` — (0,5-1,5) 3D+3S +3star | Took 34 dmg |
| 92 | 9 | `combat` | 68/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 6/7) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 1` — (1,2-2,2) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 49 dmg; +1 EXTRA TURN |
| 93 | 9 | `combat` | 68/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 2/7) | [0]*DYNAMITE KID 97/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 0` — (1,5-2,5) 3T | Took 17 dmg |
| 94 | 9 | `combat` | 51/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 2/7) | [0]*DYNAMITE KID 97/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 10` — (4,4-5,4) 3G +3gold | Dealt 50 dmg |
| 95 | 9 | `combat` | 51/180hp 42atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 2/7) | [0]*DYNAMITE KID 47/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `move 6` — (5,4-5,5) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 47 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 96 | 9 | `combat` | 51/180hp 42atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 6/7) | [1]*RATTLER BANDIT 140/140hp (6/8) | `tmove 1 4` — (3,6-4,6) 4S +TURN FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 49 dmg; +1 EXTRA TURN |
| 97 | 9 | `combat` | 51/180hp 42atk · [0]SNAP SHOT(T1 1/6), [1]SPUR JAB(T1 3/7) | [1]*RATTLER BANDIT 91/140hp (6/8) | `move 5` — (4,4-4,5) 4T +TURN | Dealt 91 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 98 | 9 | `bounty_draft` | 51/180hp 42atk · [0]SNAP SHOT(T1 5/6), [1]SPUR JAB(T1 3/7) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 10 (HP 51->87) |
| 99 | 10 | `combat` | 87/180hp 46atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 1 2` — [target 1] (2,7-3,7) 3X ~46dmg | Targeted [1] RATTLER BANDIT; Dealt 46 dmg; Took 18 dmg |
| 100 | 10 | `combat` | 69/180hp 46atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 100/146hp (0/8) | `tmove 1 1` — (4,4-5,4) 3X ~46dmg | Dealt 46 dmg; Took 21 dmg |
| 101 | 10 | `combat` | 48/180hp 46atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 0/7) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 54/146hp (3/8) | `tmove 1 0` — (1,2-1,3) 3S +3star | (1,2-1,3) 3S +3star |
| 102 | 10 | `combat` | 48/180hp 46atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 3/7) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 54/146hp (3/8) | `tmove 1 1` — (0,4-1,4) 3S +3star | (0,4-1,4) 3S +3star |
| 103 | 10 | `combat` | 48/180hp 46atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 6/7) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 54/146hp (3/8) | `tmove 1 2` — (2,3-3,3) 3X ~46dmg | Dealt 46 dmg; Took 18 dmg |
| 104 | 10 | `combat` | 30/180hp 46atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 6/7) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 8/146hp (3/8) | `tmove 1 1` — (2,1-2,2) 3S FIRE:SPUR_JAB | Cast SPUR JAB; Dealt 8 dmg; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 105 | 10 | `combat` | 30/180hp 46atk · [0]SNAP SHOT(T1 0/6), [1]SPUR JAB(T1 2/7) | [0]*CANYON BRUTE 219/219hp (3/10) | `tmove 0 0` — (1,0-2,0) 3G +3gold | (1,0-2,0) 3G +3gold |
| 106 | 10 | `combat` | 30/180hp 46atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 2/7) | [0]*CANYON BRUTE 219/219hp (3/10) | `move 3` — (2,2-3,2) 4T +TURN | Dealt 55 dmg; +1 EXTRA TURN |
| 107 | 10 | `combat` | 30/180hp 46atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 2/7) | [0]*CANYON BRUTE 164/219hp (3/10) | `move 1` — (2,2-2,3) 3S +3star | (2,2-2,3) 3S +3star |
| 108 | 10 | `combat` | 30/180hp 46atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 5/7) | [0]*CANYON BRUTE 164/219hp (6/10) | `tmove 0 3` — (3,1-3,2) 3X ~46dmg | Dealt 46 dmg |
| 109 | 10 | `combat` | 30/180hp 46atk · [0]SNAP SHOT(T1 3/6), [1]SPUR JAB(T1 5/7) | [0]*CANYON BRUTE 118/219hp (6/10) | `tmove 0 1` — (3,5-4,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 99 dmg; Took 30 dmg; Defeated on Lv 10 |

<details>
<summary>Board States & Raw JSON Replies by Turn (109 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":14} -> move 14 | tok=1080p(512c)+5o 372ms
  r0:GGCDDTGX r1:TGGXTXSX r2:GSXXTTXT r3:SGDGXSCC r4:GCDGDXXG r5:DCTSXCXG r6:SSGGXTGS
#002 Lv01 T02 [combat] reply={"m":6} -> move 6 | tok=938p(384c)+5o 392ms
  r0:GGCDSTCX r1:TGGXDTGX r2:GSXXSXST r3:SGDGDTXC r4:GCDGTSCG r5:DCTSTCXG r6:SSGGDTGS
#003 Lv01 T03 [combat] reply={"m":0} -> move 0 | tok=995p(384c)+5o 409ms
  r0:GSXGCTCX r1:TGCDSTGX r2:GSGXDSST r3:SGDGDTXC r4:GCDGTSCG r5:DCTSTCXG r6:SSGGDTGS
#004 Lv01 T03 [bounty_draft] reply={"p":1} -> pick 1 | tok=690p(384c)+5o 406ms
#005 Lv02 T01 [combat] reply={"m":3} -> move 3 | tok=882p(512c)+5o 495ms
  r0:XXSGXCGD r1:SCGGXXGD r2:CXDSCDCT r3:DXTXXCXG r4:SDDSTGXT r5:DCGCDTDD r6:DXGDXXSX
#006 Lv02 T02 [combat] reply={"m":0} -> move 0 | tok=927p(512c)+5o 780ms
  r0:TDXGXCGD r1:XXSGXXGD r2:DCGSCDCT r3:XXDXXCXG r4:SXTSTGXT r5:CCGCDTDD r6:SXGDXXSX
#007 Lv02 T03 [combat] reply={"m":1} -> move 1 | tok=877p(512c)+5o 403ms
  r0:SCXGXCGD r1:TDSGXXGD r2:DXGSCDCT r3:XDDXXCXG r4:SDTSTGXT r5:CCGCDTDD r6:SCGDXXSX
#008 Lv02 T04 [combat] reply={"m":0} -> move 0 | tok=874p(512c)+5o 391ms
  r0:SCXGXCGD r1:TXSGXXGD r2:XXGSCDCT r3:XTDXXCXG r4:SDTSTGXT r5:CXGCDTDD r6:SXGDXXSX
#009 Lv02 T05 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=838p(512c)+9o 480ms
  r0:SCCGCCGD r1:TCSGDXGD r2:XGGSSDCT r3:XTDXCCXG r4:SDTSTGXT r5:CXGCDTDD r6:SXGDXXSX
#010 Lv02 T06 [combat] reply={"m":9} -> move 9 | tok=874p(384c)+5o 429ms
  r0:SCCGSGSD r1:TCSGCGGD r2:XGGSDXGT r3:XTDXSDCG r4:SDTSCCXT r5:CXGCTGXD r6:SXGDDTDS
#011 Lv02 T07 [combat] reply={"m":7} -> move 7 | tok=902p(384c)+5o 488ms
  r0:SGDCTSTD r1:TCCSSGXD r2:XCSGCGGT r3:XTDSDCSG r4:SDTXSDGT r5:CXGSCCGD r6:SXGCTGTS
#012 Lv02 T07 [bounty_draft] reply={"p":2} -> pick 2 | tok=683p(384c)+5o 490ms
#013 Lv03 T01 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=844p(512c)+9o 400ms
  r0:CCSTGXSG r1:SCXGCTCX r2:XTSCGXGS r3:CDTCGXDG r4:SSCDXSTS r5:SGGDDXCG r6:TXGSSCGX
#014 Lv03 T02 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=807p(384c)+9o 416ms
  r0:CCSTGTSG r1:SCXGCXCX r2:XTSCGXGS r3:CDTCGDDG r4:SSCDSXTS r5:SGGDDTCG r6:TXGSSCGX
#015 Lv03 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=837p(384c)+9o 383ms
  r0:CCSTXTXX r1:SCXTDCSG r2:XTSCCXCS r3:CDTCGTDG r4:SSCDSDTS r5:SGGDDTCG r6:TXGSSCGX
#016 Lv03 T04 [combat] reply={"m":2} -> move 2 | tok=820p(384c)+5o 439ms
  r0:CCSCDSTC r1:SCXCTGTG r2:XTSTCXSS r3:CDTCGTDG r4:SSCDSDTS r5:SGGDDTCG r6:TXGSSCGX
#017 Lv03 T05 [combat] reply={"m":3} -> move 3 | tok=827p(384c)+5o 464ms
  r0:CCSGDSTC r1:SCXGTGTG r2:XTSCTXSS r3:CDTTGTDG r4:SSCDSDTS r5:SGGDDTCG r6:TXGSSCGX
#018 Lv03 T06 [combat] reply={"m":0} -> move 0 | tok=925p(384c)+5o 384ms
  r0:CCXSDSTC r1:SCSSCGTG r2:XTXGGXSS r3:CDSGDGDG r4:SSCDSDTS r5:SGGDDTCG r6:TXGSSCGX
#019 Lv03 T07 [combat] reply={"m":0} -> move 0 | tok=936p(384c)+5o 386ms
  r0:CGDCDSTC r1:CCXSCGTG r2:XTCGGXSS r3:CDSGDGDG r4:SSCDSDTS r5:SGGDDTCG r6:TXGSSCGX
#020 Lv03 T08 [combat] reply={"m":2} -> move 2 | tok=895p(384c)+5o 388ms
  r0:XSXDCSTC r1:CGDCDSTG r2:XTXSCXSS r3:CDSGDGDG r4:SSCDSDTS r5:SGGDDTCG r6:TXGSSCGX
#021 Lv03 T09 [combat] reply={"m":1} -> move 1 | tok=858p(512c)+5o 396ms
  r0:XSXCGDXS r1:CGDDCSTC r2:XTXCDSTG r3:CDSSCXDG r4:SSCGDGTS r5:SGGDSTCG r6:TXGSSCGX
#022 Lv03 T10 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=872p(384c)+9o 502ms
  r0:XSDSSDXS r1:CGXGTSTC r2:XTTCGSTG r3:CDDCCXDG r4:SSGSCGTS r5:SGXCDTCG r6:TXXDSCGX
#023 Lv03 T11 [combat] reply={"m":0} -> move 0 | tok=814p(384c)+5o 395ms
  r0:XSDGSDXS r1:CGXDTSTC r2:XTTGGSTG r3:CDDCCXDG r4:SSGSSGTS r5:SGXGDTCG r6:TXXDSCGX
#024 Lv03 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=810p(512c)+9o 420ms
  r0:XSDXDSXS r1:CSDGTCTC r2:XGXDGXTG r3:CTTGCXDG r4:SDDCSGTS r5:SSXSDTCG r6:TXXDSCGX
#025 Lv03 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=793p(512c)+9o 468ms
  r0:XSGXDSXG r1:CSDGTCTC r2:XGCXGXTC r3:CTTGCXDS r4:SDDCSGTC r5:SSXSDTCS r6:TXXDSCGX
#026 Lv03 T14 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=854p(384c)+9o 420ms
  r0:XSGDDXXG r1:CSDXCSTC r2:XGCGDCTC r3:CTTXTXDS r4:SDDCDGTC r5:SSXDTTCS r6:TXXDCCGX
#027 Lv03 T15 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=900p(384c)+9o 398ms
  r0:XTDSGXXG r1:CSGDDSTC r2:XSDXCCTC r3:CGCGDXDS r4:STTXTGTC r5:SSXCTTCS r6:TXXDCCGX
#028 Lv03 T15 [bounty_draft] reply={"p":1} -> pick 1 | tok=691p(384c)+5o 470ms
#029 Lv04 T01 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=894p(512c)+9o 452ms
  r0:CXCSTGTC r1:TGGCXXCT r2:GGCCXCGT r3:XDTDSXSX r4:SSTTSGTG r5:TDXXGGDT r6:XDXXSSXX
#030 Lv04 T02 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=864p(384c)+9o 452ms
  r0:TGCDDCTC r1:CXSGTSCT r2:TXGSXCGT r3:XGCCSXSX r4:SDTDSSTG r5:TSTTGDDT r6:DDXXSSXX
#031 Lv04 T03 [combat] reply={"m":0} -> move 0 | tok=789p(384c)+5o 397ms
  r0:TTCDCGGC r1:CSSGDCTT r2:TXGSTSCT r3:GGCCXCGX r4:SDTDSXTG r5:TSTTGDDT r6:DDXXSSXX
#032 Lv04 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=787p(384c)+9o 421ms
  r0:CDXDCGGC r1:TGTDDCTT r2:CTSGTSCT r3:TXDCXCGX r4:SDTDSXTG r5:TSTTGDDT r6:DDXXSSXX
#033 Lv04 T05 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=791p(384c)+9o 500ms
  r0:SSGDCXCD r1:CDXDDGGC r2:CGSGTDST r3:TXDCXGGX r4:SDTDSXTG r5:TSTTGDDT r6:DDXXSSXX
#034 Lv04 T06 [combat] reply={"m":0} -> move 0 | tok=809p(512c)+5o 422ms
  r0:SSCXCXCD r1:CSGDDGGC r2:CXXDTDST r3:TTSGXGGX r4:SSXCSXTG r5:SDTDGDDT r6:DGXXSSXX
#035 Lv04 T07 [combat] reply={"m":5} -> move 5 | tok=903p(384c)+5o 493ms
  r0:SXTGCXCD r1:CSCGCXGC r2:CSGDTGST r3:TTSGXGGX r4:SSXCSXTG r5:SDTDGDDT r6:DGXXSSXX
#036 Lv04 T08 [combat] reply={"m":1} -> move 1 | tok=860p(384c)+5o 454ms
  r0:SSTGCXCD r1:CTCGCXGC r2:CXGDTGST r3:TGTGXGGX r4:SXXCSXTG r5:SDTDGDDT r6:DGXXSSXX
#037 Lv04 T09 [combat] reply={"m":0} -> move 0 | tok=793p(384c)+5o 394ms
  r0:SSTGCXCD r1:CTCDCXGC r2:CXDXTGST r3:TGTCXGGX r4:SXXCSXTG r5:SDTDGDDT r6:DGXXSSXX
#038 Lv04 T10 [combat] reply={"m":0} -> move 0 | tok=800p(384c)+5o 499ms
  r0:SSTGGCTG r1:CTCDCXTD r2:CXDXCDXT r3:TGTCTDSG r4:SXXCSXTG r5:SDTDGDDT r6:DGXXSSXX
#039 Lv04 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=776p(384c)+9o 668ms
  r0:SSTGXGTG r1:CTCDGXTD r2:CXDXSDXT r3:TGTCCDSG r4:SXXCTXTG r5:SDTDTDDT r6:DGXXGSXX
#040 Lv04 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=788p(384c)+9o 552ms
  r0:SDCXTSTG r1:CCSDCXTD r2:CSDDSDXT r3:TGTCCDSG r4:SXXCTXTG r5:SDTDTDDT r6:DGXXGSXX
#041 Lv04 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=794p(384c)+9o 483ms
  r0:CGDCTSTG r1:SGGXCXTD r2:CDTDSDXT r3:TGTCCDSG r4:SXXCTXTG r5:SDTDTDDT r6:DGXXGSXX
#042 Lv04 T13 [bounty_draft] reply={"p":1} -> pick 1 | tok=688p(384c)+5o 400ms
#043 Lv05 T01 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=920p(512c)+9o 538ms
  r0:TSDGXTCC r1:SSTSGXCS r2:DXXTSCXS r3:CTXDDGDX r4:TCSXCCTG r5:CTSSXCGD r6:XXDXGGXG
#044 Lv05 T02 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=867p(384c)+9o 460ms
  r0:TSDGSDDT r1:SSTSXTCC r2:DXXTGXCS r3:CTXDSCXS r4:TCSXDGDX r5:CTSSCCTG r6:XXDXXCXD
#045 Lv05 T03 [combat] reply={"t":1,"m":11} -> tmove 1 11 | tok=953p(384c)+9o 496ms
  r0:TSGGSDDT r1:SSGSXTCC r2:DXCTGXCS r3:CTSDSCXS r4:TCTSDGDX r5:CTSSCCTG r6:XXDXXCXD
#046 Lv05 T04 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=907p(384c)+9o 492ms
  r0:TSTSTDST r1:SSGGSDDC r2:DXGSSTCS r3:CTCTGCCS r4:TCSDSGDX r5:CTTSDCTG r6:XDSSCCXD
#047 Lv05 T05 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=784p(384c)+9o 417ms
  r0:SXTCGDST r1:TDCCTDDC r2:SGGSSTCS r3:CXCTGCCS r4:TSCDSGDX r5:DXTSDCTG r6:XDSSCCXD
#048 Lv05 T06 [combat] reply={"m":3} -> move 3 | tok=824p(384c)+5o 466ms
  r0:SGGSXDST r1:TXCXGDDC r2:SDCGSTCS r3:CXSCGCCS r4:TSCCDGDX r5:DXTSDCTG r6:XDSTCCXD
#049 Lv05 T07 [combat] reply={"m":5} -> move 5 | tok=824p(384c)+5o 426ms
  r0:SGSSXDST r1:TXSXGDDC r2:SDCGSTCS r3:CXSSGCCS r4:TSGCDGDX r5:DXTSDCTG r6:XDSTCCXD
#050 Lv05 T08 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=836p(384c)+9o 486ms
  r0:CSDCXDST r1:TGSSGDDC r2:SXDXSTCS r3:CDCGGCCS r4:TXGCDGDX r5:DXTSDCTG r6:XDSTCCXD
#051 Lv05 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=757p(384c)+9o 423ms
  r0:CDDXCXCT r1:TTSCSDSC r2:STDSXTDS r3:CSCXGGCS r4:TGGCSSCX r5:DDTSDDTG r6:XDSTCTXD
#052 Lv05 T10 [combat] reply={"m":2} -> move 2 | tok=913p(384c)+5o 459ms
  r0:CDTDGXCT r1:TTDTCDSC r2:STCTCTDS r3:CSCCGGCS r4:TGGCSSCX r5:DDTSDDTG r6:XDSTCTXD
#053 Lv05 T11 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=852p(384c)+9o 417ms
  r0:GTCTGXCT r1:CSSDCDSC r2:SXCTCTDS r3:CSGCGGCS r4:TGGCSSCX r5:DDTSDDTG r6:XDSTCTXD
#054 Lv05 T12 [combat] reply={"m":2} -> move 2 | tok=813p(384c)+5o 479ms
  r0:CXSTTDCT r1:SGGTSXSC r2:GCDSXDDS r3:CXCCGTCS r4:TSGTGGCX r5:DDTCDDTG r6:XDSTCTXD
#055 Lv05 T13 [combat] reply={"m":4} -> move 4 | tok=858p(384c)+5o 465ms
  r0:SSTXTDCT r1:CXSTSXSC r2:SGGTXDDS r3:GXDSGTCS r4:TSGTGGCX r5:DDTCDDTG r6:XDSTCTXD
#056 Lv05 T14 [combat] reply={"m":0} -> move 0 | tok=869p(384c)+5o 445ms
  r0:SSTXTDSX r1:CXSTSXGT r2:SGGTXDTS r3:GXDSGTDT r4:TSGTGGCX r5:DDTCDDTG r6:XDSTCTXD
#057 Lv05 T15 [combat] reply={"m":0} -> move 0 | tok=826p(384c)+5o 479ms
  r0:SSXGTGTC r1:CXSCSDSX r2:SGGSXXGT r3:GXDSGDDS r4:TSGTGGCX r5:DDTCDDTG r6:XDSTCTXD
#058 Lv05 T16 [combat] reply={"m":5} -> move 5 | tok=876p(384c)+5o 392ms
  r0:DCXSTGTC r1:CXXSCDSX r2:SGGTXXGT r3:GXDGGDDS r4:TSGTGGCX r5:DDTCDDTG r6:XDSTCTXD
#059 Lv05 T17 [combat] reply={"m":6} -> move 6 | tok=902p(384c)+5o 405ms
  r0:DCSCCSTC r1:CXXSTGSX r2:SGXSCDGT r3:GXGTXXDS r4:TSDTGDCX r5:DDTCDDTG r6:XDSTCTXD
#060 Lv05 T18 [combat] reply={"m":8} -> move 8 | tok=884p(384c)+5o 414ms
  r0:DCSCCXTC r1:CXXSTSSX r2:SGXSCGGT r3:GXGTXCXS r4:TSDTGSCX r5:DDTCDGTG r6:XDSTCTXD
#061 Lv05 T19 [combat] reply={"m":3} -> move 3 | tok=886p(384c)+5o 496ms
  r0:DCSDCXTC r1:CXXDTSSX r2:SGXXCGGT r3:GXGSXCXS r4:TSDCGSCX r5:DDCSDGTG r6:XDSSCTXD
#062 Lv05 T20 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=791p(384c)+9o 408ms
  r0:GCSTCXTC r1:DDGSTSSX r2:CTXDCGGT r3:SCSDSCXS r4:TSDCGSCX r5:DDCSDGTG r6:XDSSCTXD
#063 Lv05 T21 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=793p(384c)+9o 470ms
  r0:GXSTGDDC r1:DDGTCXTX r2:CDXDCGGT r3:SCSDSCXS r4:TDSCGSCX r5:DTCSDGTG r6:XCSSCTXD
#064 Lv05 T22 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=809p(384c)+9o 492ms
  r0:GXGTGDDC r1:DDSTCXTX r2:CDGDCGGT r3:SCCDSCXS r4:TDSCGSCX r5:DTGCDGTG r6:XCXSCTXD
#065 Lv05 T23 [combat] reply={"m":1} -> move 1 | tok=848p(384c)+5o 483ms
  r0:CGXGGDDC r1:DCGTCXTX r2:CGSTCGGT r3:SXGDSCXS r4:TXSDGSCX r5:DTGCDGTG r6:XCXSCTXD
#066 Lv05 T23 [power_draft] reply={"p":1} -> pick 1 | tok=716p(384c)+5o 408ms
#067 Lv06 T01 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=970p(384c)+9o 405ms
  r0:XDGXXTXG r1:TSCTDXXC r2:STTCCTTD r3:GTGXCTDD r4:SCGTSGSS r5:CXSGCCXD r6:TSDCDXSC
#068 Lv06 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=904p(384c)+9o 415ms
  r0:XXDXSTXG r1:TDGSXTXC r2:SSCDDSTD r3:GTGXCTDD r4:SCGTSGSS r5:CXSGCCXD r6:TSDCDXSC
#069 Lv06 T03 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=903p(384c)+9o 486ms
  r0:GSCXGCGG r1:TDGDXDXC r2:SSCDGXSD r3:GTGXCGDD r4:SCGTSGSS r5:CXSGCCXD r6:TSDCDXSC
#070 Lv06 T04 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=975p(384c)+9o 404ms
  r0:GSCXCCGG r1:TDGDGSXG r2:SSCDGCGC r3:GTGXCGSD r4:SCGTSGSS r5:CXSGCCXD r6:TSDCDXSC
#071 Lv06 T05 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=937p(384c)+9o 481ms
  r0:GDCGTSXT r1:TSDXGCXG r2:SSTDGSSG r3:GTCXCGGD r4:SCCTSGXS r5:CXSGCCGD r6:TSDCDXXC
#072 Lv06 T06 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=940p(384c)+9o 389ms
  r0:GDCGTSGT r1:TSDXGCCG r2:SSTDGSGG r3:GTCXCGXD r4:SCCTSXTS r5:CXSGCCSD r6:TSDCDXSC
#073 Lv06 T07 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=802p(384c)+9o 418ms
  r0:GDCGDGCD r1:TSDXTSGT r2:SSTDGCCG r3:GTCXCSXD r4:SCCTSXTS r5:CXSGCCSD r6:TSDCDXSC
#074 Lv06 T08 [combat] reply={"m":6} -> move 6 | tok=859p(384c)+5o 476ms
  r0:GDCGCXDC r1:TSDXDGDD r2:SSTDTGCT r3:GTCXGSTG r4:SCCTCSGT r5:CXSGSXGD r6:TSDCDXXC
#075 Lv06 T09 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=914p(384c)+9o 465ms
  r0:GDCGCGDC r1:TSDXDGDD r2:SSTDTCCT r3:GTCXGXTG r4:SCCTCGGT r5:CXSGXGGD r6:TSDCDXXC
#076 Lv06 T09 [bounty_draft] reply={"p":2} -> pick 2 | tok=715p(384c)+5o 442ms
#077 Lv07 T01 [combat] reply={"m":4} -> move 4 | tok=932p(384c)+5o 378ms
  r0:GCXDCXTD r1:DGCDXGSC r2:SXGTCSGT r3:TTDDTDXT r4:XDGGTTDX r5:TCDXGTDS r6:TTCTDSXG
#078 Lv07 T02 [combat] reply={"m":0} -> move 0 | tok=871p(384c)+5o 425ms
  r0:GCGTDCSC r1:DGSXXTTD r2:SXDDCCTC r3:TTCDXGGT r4:XDGTCCDT r5:TCDXTSDS r6:TTCTDSXG
#079 Lv07 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=873p(384c)+9o 376ms
  r0:DXDTCCXD r1:DCSXDCST r2:SXDDXTTX r3:TTCDXGGC r4:XDGTCCDD r5:TCDXTSDS r6:TTCTDSXG
#080 Lv07 T04 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=924p(384c)+9o 423ms
  r0:DXCGXCXD r1:DXDTGCST r2:SCSDXTTX r3:TXDGCGGC r4:XTCSCCDD r5:TCGXXSDS r6:TTCGDSXG
#081 Lv07 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=946p(384c)+9o 486ms
  r0:GXCGXCXD r1:XXDTGCST r2:SCSDXTTX r3:SXDGCGGC r4:CXCSCCDD r5:SCGXXSDS r6:STCGDSXG
#082 Lv07 T06 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=839p(384c)+9o 506ms
  r0:TGTGXCXD r1:GSCTGCST r2:SXDDXTTX r3:XDSGCGGC r4:GXDSCCDD r5:SCGXXSDS r6:STCGDSXG
#083 Lv07 T06 [bounty_draft] reply={"p":2} -> pick 2 | tok=718p(384c)+5o 521ms
#084 Lv08 T01 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=951p(384c)+9o 481ms
  r0:XCDXXDDT r1:TGTXGGDS r2:SSCCTSCC r3:GSDDCCTG r4:TXXCDDXT r5:DXXCSDDG r6:XCDSTCXX
#085 Lv08 T02 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=973p(384c)+9o 495ms
  r0:XCCSGSDT r1:TCDDXDDS r2:SGTSGGCC r3:GSCDTSTG r4:TSDTDDXT r5:DXXDSDDG r6:XCDSTCXX
#086 Lv08 T03 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=945p(384c)+9o 395ms
  r0:DXGGCXTT r1:XCSSGCCT r2:TXCDXDSC r3:SGDSGGCG r4:GSTDTSTT r5:TSCTSDXG r6:DCDSTCXX
#087 Lv08 T04 [combat] reply={"m":13} -> move 13 | tok=985p(384c)+5o 375ms
  r0:DDTTCXTT r1:CDSGGCCT r2:TCCTXDSC r3:SGSCGGCG r4:GSTSTSTT r5:TSCTSDXG r6:DCDSTCXX
#088 Lv08 T05 [combat] reply={"m":1} -> move 1 | tok=944p(384c)+5o 398ms
  r0:DDTSSCTT r1:CDSGSXCT r2:TCCGGCSC r3:SGSXXDCG r4:GSTTCSTT r5:TSCTXDXG r6:DCDCGCXX
#089 Lv08 T06 [combat] reply={"m":1} -> move 1 | tok=999p(384c)+5o 400ms
  r0:CCDCDCTT r1:TSCSSXCT r2:CCGSGCSC r3:SGSXXDCG r4:GSTTCSTT r5:TSCTXDXG r6:DCDCGCXX
#090 Lv08 T06 [bounty_draft] reply={"p":1} -> pick 1 | tok=718p(384c)+5o 394ms
#091 Lv09 T01 [combat] reply={"m":0} -> move 0 | tok=906p(384c)+5o 406ms
  r0:TXXGDSDC r1:TSGSSDCD r2:GXDSTGST r3:XTDTCSGS r4:DSGGXSGG r5:CTXCGTSX r6:GGXCXGTG
#092 Lv09 T02 [combat] reply={"m":1} -> move 1 | tok=934p(384c)+5o 408ms
  r0:TXSXCXDG r1:TDSCGTSD r2:GSDSDXTT r3:XTDTTDDS r4:DSGGCSCG r5:CTXCGTSX r6:GGXCXGTG
#093 Lv09 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=872p(384c)+9o 488ms
  r0:TXGXCXDG r1:TXSXGTSD r2:GDDCDXTT r3:XTDTTDDS r4:DSGGCSCG r5:CTXCGTSX r6:GGXCXGTG
#094 Lv09 T04 [combat] reply={"m":10} -> move 10 | tok=944p(384c)+5o 518ms
  r0:TXGXCGST r1:TXSXGDDG r2:GDDCDTSD r3:XTDTTDDS r4:DSGGCSCG r5:CTXCGTSX r6:GGXCXGTG
#095 Lv09 T05 [combat] reply={"m":6} -> move 6 | tok=917p(384c)+5o 493ms
  r0:TXGDSTSS r1:TXGGTDTT r2:GDSCTDTG r3:XTDGSGXS r4:DSDSCGSG r5:CTXCGTXX r6:GGXCXGTG
#096 Lv09 T06 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=868p(384c)+9o 499ms
  r0:TXGDXGCX r1:TXGGTCTT r2:GDSCTDTG r3:XTDGSSXS r4:DSDSCTSG r5:CTXCTDXX r6:GGXCXDTG
#097 Lv09 T07 [combat] reply={"m":5} -> move 5 | tok=901p(384c)+5o 465ms
  r0:TXGDXDSC r1:TXGGXGCX r2:GDSCTCTT r3:XTDGTDTG r4:DSDSCTXG r5:CTXCTDXX r6:GGXCXDTG
#098 Lv09 T07 [bounty_draft] reply={"p":0} -> pick 0 | tok=710p(384c)+5o 417ms
#099 Lv10 T01 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=896p(384c)+9o 396ms
  r0:DSXCSCTX r1:GSSGDGTX r2:TXCXCDST r3:DXDTSDSX r4:TGXSXCCG r5:GCDXDXCT r6:XTTDGGDX
#100 Lv10 T02 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=822p(384c)+9o 396ms
  r0:DXXCSCTC r1:GDSGDGTX r2:TGCXCDSC r3:DSDTSDST r4:TSGSXCCG r5:GCDXDXCT r6:XTTDGGDX
#101 Lv10 T03 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=888p(384c)+9o 388ms
  r0:DTSDGXTC r1:GDSDSSTX r2:TGCGDGSC r3:DSDXCDST r4:TSGTSDCG r5:GCDSDCCT r6:XTTDGGDX
#102 Lv10 T04 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=856p(384c)+9o 403ms
  r0:DCXTSXTC r1:GTSSTGTX r2:TGCSDXSC r3:DSDXCDST r4:TSGTSDCG r5:GCDSDCCT r6:XTTDGGDX
#103 Lv10 T05 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=860p(384c)+9o 422ms
  r0:DTXDDTTC r1:GCXSTGTX r2:TGCSXXSC r3:DSDXCXST r4:TSGTSGCG r5:GCDSDCCT r6:XTTDGGDX
#104 Lv10 T06 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=878p(384c)+9o 494ms
  r0:DTCTXXTC r1:GCTGDTTX r2:TGSCDGSC r3:DSSCTXST r4:TSDGCGCG r5:GCGXTCCT r6:XTTDGGDX
#105 Lv10 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=849p(384c)+9o 466ms
  r0:DXCTXXTC r1:GDTGDTTX r2:TGGCDGSC r3:DTSCTXST r4:TCDGCGCG r5:GCGXTCCT r6:XTTDGGDX
#106 Lv10 T08 [combat] reply={"m":3} -> move 3 | tok=874p(384c)+5o 510ms
  r0:SDSTXXTC r1:DXGSDTTX r2:TDTCDGSC r3:DTSTTXST r4:TCDGCGCG r5:GCGXTCCT r6:XTTDGGDX
#107 Lv10 T09 [combat] reply={"m":1} -> move 1 | tok=834p(384c)+5o 403ms
  r0:SCGTSGTC r1:DDSTXTTX r2:TXGSDGSC r3:DDSCDXST r4:TCDGCGCG r5:GCGXTCCT r6:XTTDGGDX
#108 Lv10 T10 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=861p(384c)+9o 397ms
  r0:XCTCSGTC r1:SCXDXTTX r2:DDXDDGSC r3:TXTCDXST r4:TCDGCGCG r5:GCGXTCCT r6:XTTDGGDX
#109 Lv10 T11 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=802p(384c)+9o 480ms
  r0:CDXSCXGC r1:GDGCCGTX r2:XCTDSTTC r3:SCTCXGST r4:TDSGDXSG r5:GXGXTGCT r6:XTTDGGDX
```

</details>
