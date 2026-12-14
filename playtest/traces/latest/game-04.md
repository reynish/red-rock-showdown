# Game 04 — DEFEAT @ LV 15

- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 15** (`defeat`, Level `15/15`, Stage `3`)
- **Final Hero:** LV `15` | HP `0/180` | SHD `0` | ATK `50` | Mult `2.2x`
- **Final Powers (3/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] DYNAMITE TOSS` (T2 dynamite, 11g) · `[2] QUICK DRAW` (T2 star, 10g)
- **Bounties Picked (12):** `bandolier_charge`, `iron_sights`, `bandolier_charge`, `bandolier_charge`, `bandolier_charge`, `iron_sights`, `iron_sights`, `bandolier_charge`, `bandolier_charge`, `iron_sights`, `bandolier_charge`, `bandolier_charge`
- **Combat Telemetry:** `171` swaps | `40` extra turns | `4036` dmg dealt | `674` dmg taken
- **LLM Usage & Timing:** `185` decisions (`0` fallbacks) | Prompt `139,849` tok (Cached `47,360` tok, `33.9%`) | Completion `1,541` tok | Total `141,390` tok | `134.68s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `tmove 0 4` — (2,3-2,4) 3S | (2,3-2,4) 3S |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 0` — (0,0-0,1) 3C | (0,0-0,1) 3C |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `tmove 0 0` — (0,2-1,2) 3G +3gold | (0,2-1,2) 3G +3gold |
| 4 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 68/68hp | `move 5` — (2,6-2,7) 4C +TURN | +1 EXTRA TURN |
| 5 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 68/68hp | `move 5` — (4,5-4,6) 4S +TURN | Cast SNAP SHOT; Dealt 30 dmg; +1 EXTRA TURN |
| 6 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 38/68hp | `tmove 0 0` — (0,3-1,3) 3X ~18dmg | Dealt 18 dmg; Took 10 dmg |
| 7 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 20/68hp | `move 10` — (4,5-4,6) 3S | Took 10 dmg |
| 8 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 20/68hp | `tmove 0 0` — (0,2-0,3) 3X ~18dmg | Dealt 18 dmg |
| 9 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/68hp | `move 0` — (0,3-1,3) 3T | (0,3-1,3) 3T |
| 10 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/68hp | `tmove 0 1` — (2,4-2,5) 3G +3gold | (2,4-2,5) 3G +3gold |
| 11 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 2/68hp | `tmove 0 0` — (1,2-2,2) 3S | Took 10 dmg |
| 12 | 1 | `combat` | 150/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 2/68hp | `tmove 0 0` — (0,4-1,4) 3S | Cast SNAP SHOT; Dealt 2 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 13 | 1 | `bounty_draft` | 150/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 2 (HP 150->180) |
| 14 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `tmove 0 5` — (2,2-3,2) 3X ~20dmg | Dealt 20 dmg |
| 15 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 67/87hp | `tmove 0 0` — (0,2-1,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; +1 EXTRA TURN |
| 16 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 29/87hp | `tmove 0 4` — (2,0-2,1) 4T +TURN | +1 EXTRA TURN |
| 17 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 29/87hp | `tmove 0 0` — (0,2-1,2) 3T | Dealt 24 dmg |
| 18 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 5/87hp | `move 3` — (4,0-4,1) 3S | (4,0-4,1) 3S |
| 19 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 5/87hp | `tmove 0 0` — (0,2-1,2) 3X ~20dmg | Dealt 5 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 20 | 2 | `bounty_draft` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 3 (HP 180->180) |
| 21 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 0` — (2,1-3,1) 3T | (2,1-3,1) 3T |
| 22 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 2` — (2,3-3,3) 4C +TURN | +1 EXTRA TURN |
| 23 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 7` — (6,2-6,3) 3X ~24dmg+3C | Dealt 24 dmg; Took 11 dmg |
| 24 | 3 | `combat` | 169/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 3` — (3,6-4,6) 3D+3T | Took 11 dmg |
| 25 | 3 | `combat` | 158/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (3,4-4,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 53 dmg; KO'd DUST DRIFTER |
| 26 | 3 | `combat` | 158/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (1,3-2,3) 3T | (1,3-2,3) 3T |
| 27 | 3 | `combat` | 158/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 1` — (1,4-1,5) 3X ~24dmg | Dealt 24 dmg |
| 28 | 3 | `combat` | 158/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 53/77hp | `tmove 1 3` — (3,5-4,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 29 | 3 | `combat` | 158/180hp 24atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 53/77hp | `tmove 1 1` — (3,2-3,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg |
| 30 | 3 | `combat` | 158/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 7/77hp | `tmove 1 0` — (0,1-1,1) 3T | (0,1-1,1) 3T |
| 31 | 3 | `combat` | 158/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 7/77hp | `tmove 1 0` — (0,3-0,4) 3X ~24dmg | Dealt 7 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 32 | 3 | `bounty_draft` | 158/180hp 24atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 4 (HP 158->180) |
| 33 | 4 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `move 2` — (1,0-1,1) 5D +TURN | +1 EXTRA TURN |
| 34 | 4 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 4` — (2,6-2,7) 4C +TURN | +1 EXTRA TURN |
| 35 | 4 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (1,5-2,5) 3X ~26dmg | Dealt 26 dmg |
| 36 | 4 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 72/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (1,6-1,7) 4S +TURN | +1 EXTRA TURN |
| 37 | 4 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 72/98hp · [1]DUST DRIFTER 81/81hp | `move 0` — (1,1-1,2) 3T | (1,1-1,2) 3T |
| 38 | 4 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 72/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 8` — (3,4-4,4) 3S | (3,4-4,4) 3S |
| 39 | 4 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 72/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (0,7-1,7) 3X ~26dmg | Dealt 26 dmg |
| 40 | 4 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 46/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (2,2-2,3) 3X ~26dmg | Dealt 26 dmg |
| 41 | 4 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 20/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (3,1-3,2) 3G +3gold | Took 12 dmg |
| 42 | 4 | `combat` | 168/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 20/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (2,0-2,1) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 20 dmg; KO'd CATTLE RUSTLER; +1 EXTRA TURN |
| 43 | 4 | `combat` | 168/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 5` — (6,4-6,5) 3X ~26dmg | Dealt 26 dmg |
| 44 | 4 | `combat` | 168/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 55/81hp | `tmove 1 2` — (3,2-3,3) 3X ~26dmg | Dealt 26 dmg |
| 45 | 4 | `combat` | 168/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 29/81hp | `tmove 1 0` — (2,5-3,5) 3C | Took 11 dmg |
| 46 | 4 | `combat` | 157/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 29/81hp | `tmove 1 0` — (0,4-0,5) 3C | Took 11 dmg |
| 47 | 4 | `combat` | 146/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 29/81hp | `tmove 1 0` — (0,5-1,5) 3T | Took 11 dmg |
| 48 | 4 | `combat` | 135/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 29/81hp | `tmove 1 0` — (1,5-1,6) 3C | (1,5-1,6) 3C |
| 49 | 4 | `combat` | 135/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 29/81hp | `tmove 1 0` — (1,3-1,4) 3T | (1,3-1,4) 3T |
| 50 | 4 | `combat` | 135/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 29/81hp | `tmove 1 3` — (2,4-3,4) 3S | Took 11 dmg |
| 51 | 4 | `combat` | 124/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 29/81hp | `tmove 1 0` — (0,2-0,3) 3X ~26dmg | Dealt 26 dmg |
| 52 | 4 | `combat` | 124/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 3/81hp | `tmove 1 0` — (0,2-1,2) 3X ~26dmg | Dealt 3 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 53 | 4 | `bounty_draft` | 124/180hp 26atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 5 (HP 124->169) |
| 54 | 5 | `combat` | 169/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 3` — [target 1] (2,0-3,0) 3X ~28dmg | Targeted [1] CATTLE RUSTLER; Dealt 28 dmg |
| 55 | 5 | `combat` | 169/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 75/103hp | `tmove 1 2` — (1,3-2,3) 3D | (1,3-2,3) 3D |
| 56 | 5 | `combat` | 169/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 75/103hp | `tmove 1 0` — (0,1-0,2) 3S | (0,1-0,2) 3S |
| 57 | 5 | `combat` | 169/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 75/103hp | `tmove 1 4` — (3,1-4,1) 3X ~28dmg | Dealt 28 dmg; Took 17 dmg |
| 58 | 5 | `combat` | 152/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 47/103hp | `tmove 1 0` — (0,6-0,7) 3S | (0,6-0,7) 3S |
| 59 | 5 | `combat` | 152/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 47/103hp | `tmove 1 4` — (4,5-4,6) 3X ~28dmg | Dealt 28 dmg |
| 60 | 5 | `combat` | 152/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 19/103hp | `tmove 1 1` — (1,4-2,4) 3X ~28dmg | Dealt 19 dmg; KO'd CATTLE RUSTLER |
| 61 | 5 | `combat` | 152/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 5` — (5,0-6,0) 3S | (5,0-6,0) 3S |
| 62 | 5 | `combat` | 152/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 3` — (4,3-4,4) 4G +TURN +4gold | Dealt 34 dmg; +1 EXTRA TURN |
| 63 | 5 | `combat` | 152/180hp 28atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 107/141hp | `tmove 0 5` — (5,4-6,4) 4D +TURN | +1 EXTRA TURN |
| 64 | 5 | `combat` | 152/180hp 28atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 107/141hp | `tmove 0 4` — (5,4-5,5) 3S+3C | (5,4-5,5) 3S+3C |
| 65 | 5 | `combat` | 152/180hp 28atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 107/141hp | `tmove 0 3` — (3,3-3,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg |
| 66 | 5 | `combat` | 152/180hp 28atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 40/141hp | `tmove 0 0` — (0,5-0,6) 3C | (0,5-0,6) 3C |
| 67 | 5 | `combat` | 152/180hp 28atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 40/141hp | `tmove 0 3` — (2,6-3,6) 3X ~28dmg | Dealt 28 dmg |
| 68 | 5 | `combat` | 152/180hp 28atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 12/141hp | `tmove 0 2` — (2,6-2,7) 3G+3C +3gold | (2,6-2,7) 3G+3C +3gold |
| 69 | 5 | `combat` | 152/180hp 28atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 12/141hp | `tmove 0 1` — (0,3-1,3) 4X ~41dmg +TURN | Dealt 12 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 70 | 5 | `power_draft` | 152/180hp 28atk · [0]SNAP SHOT(T1 4/6) | (wave cleared) | `pick 2` — Drafted DYNAMITE TOSS (T2 dynamite) | Drafted DYNAMITE TOSS (T2 dynamite); Started Lv 6 (HP 152->180) |
| 71 | 6 | `combat` | 180/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 6` — (2,5-3,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 72 | 6 | `combat` | 180/180hp 28atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 7` — (3,1-4,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg; Took 14 dmg |
| 73 | 6 | `combat` | 166/180hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DUST OUTLAW 46/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (0,1-0,2) 3T | (0,1-0,2) 3T |
| 74 | 6 | `combat` | 166/180hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DUST OUTLAW 46/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 8` — (3,4-3,5) 3S | (3,4-3,5) 3S |
| 75 | 6 | `combat` | 166/180hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DUST OUTLAW 46/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (1,2-1,3) 3T | (1,2-1,3) 3T |
| 76 | 6 | `combat` | 166/180hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DUST OUTLAW 46/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 3` — (4,2-4,3) 3X ~28dmg | Dealt 28 dmg; Took 14 dmg |
| 77 | 6 | `combat` | 152/180hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DUST OUTLAW 18/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 9` — (4,3-4,4) 3D +3dynamite | (4,3-4,4) 3D +3dynamite |
| 78 | 6 | `combat` | 152/180hp 28atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DUST OUTLAW 18/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 4` — (2,7-3,7) 3S | Cast SNAP SHOT; Dealt 18 dmg; KO'd DUST OUTLAW |
| 79 | 6 | `combat` | 152/180hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 3/11) | [1]*DUST DRIFTER 90/90hp | `tmove 1 0` — (0,4-1,4) 3T | (0,4-1,4) 3T |
| 80 | 6 | `combat` | 152/180hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 3/11) | [1]*DUST DRIFTER 90/90hp | `tmove 1 3` — (3,4-4,4) 3D +3dynamite | Took 12 dmg |
| 81 | 6 | `combat` | 140/180hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 6/11) | [1]*DUST DRIFTER 90/90hp | `tmove 1 0` — (1,1-1,2) 3C | (1,1-1,2) 3C |
| 82 | 6 | `combat` | 140/180hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 6/11) | [1]*DUST DRIFTER 90/90hp | `tmove 1 0` — (0,0-0,1) 3S | (0,0-0,1) 3S |
| 83 | 6 | `combat` | 140/180hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 6/11) | [1]*DUST DRIFTER 90/90hp | `tmove 1 0` — (0,3-1,3) 3X ~28dmg | Dealt 28 dmg; Took 12 dmg |
| 84 | 6 | `combat` | 128/180hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 6/11) | [1]*DUST DRIFTER 62/90hp | `tmove 1 5` — (3,3-3,4) 6T +TURN | Cast SNAP SHOT; Dealt 62 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 85 | 6 | `bounty_draft` | 128/180hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 6/11) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 7 (HP 128->173) |
| 86 | 7 | `combat` | 173/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 6` — (2,3-3,3) 4D +TURN +4dynamite | +1 EXTRA TURN |
| 87 | 7 | `combat` | 173/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 4/11) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 3` — (4,0-5,0) 3X ~30dmg | Dealt 30 dmg; Took 15 dmg |
| 88 | 7 | `combat` | 158/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 4/11) | [0]*RATTLER BANDIT 98/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 4` — (5,3-5,4) 3X ~30dmg | Dealt 30 dmg; Took 15 dmg |
| 89 | 7 | `combat` | 143/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 4/11) | [0]*RATTLER BANDIT 68/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 5` — (4,3-4,4) 3D+3S +3dynamite | Took 15 dmg |
| 90 | 7 | `combat` | 128/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 7/11) | [0]*RATTLER BANDIT 68/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 1` — (1,6-1,7) 3D +3dynamite | (1,6-1,7) 3D +3dynamite |
| 91 | 7 | `combat` | 128/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 10/11) | [0]*RATTLER BANDIT 68/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 0` — (1,2-2,2) 3S | (1,2-2,2) 3S |
| 92 | 7 | `combat` | 128/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 10/11) | [0]*RATTLER BANDIT 68/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 0` — (0,3-0,4) 3S | Took 15 dmg |
| 93 | 7 | `combat` | 113/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 10/11) | [0]*RATTLER BANDIT 68/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 1` — (2,3-2,4) 3D FIRE:DYNAMITE_TOSS | Cast DYNAMITE TOSS; Dealt 68 dmg; KO'd RATTLER BANDIT |
| 94 | 7 | `combat` | 113/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 2/11) | [1]*DUST OUTLAW 118/118hp (0/9) | `tmove 1 0` — (0,1-1,1) 3S | (0,1-1,1) 3S |
| 95 | 7 | `combat` | 113/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 2/11) | [1]*DUST OUTLAW 118/118hp (0/9) | `tmove 1 0` — (0,0-0,1) 3T | (0,0-0,1) 3T |
| 96 | 7 | `combat` | 113/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 2/11) | [1]*DUST OUTLAW 118/118hp (3/9) | `tmove 1 2` — (2,3-2,4) 4T +TURN | +1 EXTRA TURN |
| 97 | 7 | `combat` | 113/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 2/11) | [1]*DUST OUTLAW 118/118hp (3/9) | `tmove 1 0` — (0,1-0,2) 3D +3dynamite | (0,1-0,2) 3D +3dynamite |
| 98 | 7 | `combat` | 113/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 5/11) | [1]*DUST OUTLAW 118/118hp (3/9) | `tmove 1 5` — (5,6-6,6) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 79 dmg; +1 EXTRA TURN |
| 99 | 7 | `combat` | 113/180hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 5/11) | [1]*DUST OUTLAW 39/118hp (3/9) | `tmove 1 2` — (3,4-4,4) 3S | (3,4-4,4) 3S |
| 100 | 7 | `combat` | 113/180hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 8/11) | [1]*DUST OUTLAW 39/118hp (6/9) | `tmove 1 0` — (1,1-1,2) 3G +3gold | Cast DYNAMITE TOSS; Dealt 39 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 101 | 7 | `bounty_draft` | 113/180hp 30atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 0/11) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 8 (HP 113->149) |
| 102 | 8 | `combat` | 149/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 7` — (6,4-6,5) 3X ~34dmg+3D +3dynamite | Dealt 34 dmg |
| 103 | 8 | `combat` | 149/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 106/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 4` — (5,3-5,4) 3D +3dynamite | (5,3-5,4) 3D +3dynamite |
| 104 | 8 | `combat` | 149/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 6/11) | [0]*DYNAMITE KID 106/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 2` — (1,5-1,6) 3G +3gold | Took 17 dmg |
| 105 | 8 | `combat` | 132/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 6/11) | [0]*DYNAMITE KID 106/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 0` — (0,0-0,1) 3C | (0,0-0,1) 3C |
| 106 | 8 | `combat` | 132/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 6/11) | [0]*DYNAMITE KID 106/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 2` — (2,2-3,2) 4D +TURN +4dynamite | +1 EXTRA TURN |
| 107 | 8 | `combat` | 132/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 10/11) | [0]*DYNAMITE KID 106/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 1` — (1,3-2,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 90 dmg; Took 17 dmg |
| 108 | 8 | `combat` | 115/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 10/11) | [0]*DYNAMITE KID 16/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 1` — (1,2-2,2) 4S +TURN | +1 EXTRA TURN |
| 109 | 8 | `combat` | 115/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 10/11) | [0]*DYNAMITE KID 16/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 0` — (1,4-1,5) 3G +3gold | Took 17 dmg |
| 110 | 8 | `combat` | 98/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 10/11) | [0]*DYNAMITE KID 16/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 3` — (3,1-3,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT, DYNAMITE TOSS; Dealt 122 dmg; KO'd DYNAMITE KID |
| 111 | 8 | `combat` | 98/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 2/11) | [1]*DUST OUTLAW 18/124hp (3/9) | `tmove 1 4` — (4,2-4,3) 3S | (4,2-4,3) 3S |
| 112 | 8 | `combat` | 98/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 2/11) | [1]*DUST OUTLAW 18/124hp (3/9) | `tmove 1 2` — (1,5-2,5) 4C +TURN | Dealt 18 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 113 | 8 | `bounty_draft` | 98/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 2/11) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 9 (HP 98->134) |
| 114 | 9 | `combat` | 134/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 5` — (4,1-4,2) 3X ~38dmg | Dealt 38 dmg; Took 20 dmg |
| 115 | 9 | `combat` | 114/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 108/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 0` — (1,2-1,3) 3S | (1,2-1,3) 3S |
| 116 | 9 | `combat` | 114/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 108/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (7/8) | `tmove 0 2` — (3,3-4,3) 3T | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 117 | 9 | `combat` | 96/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 108/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 4` — (2,3-2,4) 3X ~38dmg | Dealt 38 dmg |
| 118 | 9 | `combat` | 96/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 70/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 0` — (1,6-2,6) 3D +3dynamite | Took 17 dmg |
| 119 | 9 | `combat` | 79/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 70/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 4` — (2,3-2,4) 4S +TURN | +1 EXTRA TURN |
| 120 | 9 | `combat` | 79/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 70/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 3` — (2,6-3,6) 4G +TURN +4gold | +1 EXTRA TURN |
| 121 | 9 | `combat` | 79/180hp 38atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 70/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 3` — (3,3-3,4) 3X ~38dmg+3C | Dealt 38 dmg; Took 17 dmg |
| 122 | 9 | `combat` | 62/180hp 38atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 6/11) | [0]*DYNAMITE KID 32/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 2` — (0,4-1,4) 5D +TURN FIRE:DYNAMITE_TOSS | Cast DYNAMITE TOSS; Dealt 151 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 123 | 9 | `combat` | 62/180hp 38atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 0/11) | [1]*RATTLER BANDIT 21/140hp (0/8) | `tmove 1 2` — (0,6-1,6) 3X ~38dmg | Dealt 21 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 124 | 9 | `bounty_draft` | 62/180hp 38atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 0/11) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 10 (HP 62->107) |
| 125 | 10 | `combat` | 107/180hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 10` — (3,3-4,3) 3G+3S +3gold | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 126 | 10 | `combat` | 89/180hp 40atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*CANYON BRUTE 219/219hp (6/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 1 8` — [target 1] (3,3-4,3) 3X ~40dmg+4D +TURN +4dynamite | Targeted [1] RATTLER BANDIT; Dealt 40 dmg; +1 EXTRA TURN |
| 127 | 10 | `combat` | 89/180hp 40atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 4/11) | [0]CANYON BRUTE 219/219hp (6/10) · [1]*RATTLER BANDIT 106/146hp (0/8) | `tmove 1 8` — (5,2-6,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 106 dmg; KO'd RATTLER BANDIT; Took 20 dmg |
| 128 | 10 | `combat` | 69/180hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 4/11) | [0]*CANYON BRUTE 219/219hp (6/10) | `tmove 0 0` — (0,3-0,4) 3X ~40dmg | Dealt 40 dmg |
| 129 | 10 | `combat` | 69/180hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 4/11) | [0]*CANYON BRUTE 179/219hp (6/10) | `tmove 0 8` — (5,1-5,2) 4G +TURN +4gold | Cast SNAP SHOT; Dealt 116 dmg; +1 EXTRA TURN |
| 130 | 10 | `combat` | 69/180hp 40atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 7/11) | [0]*CANYON BRUTE 63/219hp (6/10) | `tmove 0 6` — (5,3-6,3) 3D +3dynamite | (5,3-6,3) 3D +3dynamite |
| 131 | 10 | `combat` | 69/180hp 40atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 10/11) | [0]*CANYON BRUTE 63/219hp (6/10) | `tmove 0 0` — (0,1-1,1) 3S | (0,1-1,1) 3S |
| 132 | 10 | `combat` | 69/180hp 40atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 10/11) | [0]*CANYON BRUTE 63/219hp (9/10) | `tmove 0 0` — (0,4-0,5) 3T | (0,4-0,5) 3T |
| 133 | 10 | `combat` | 69/180hp 40atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 10/11) | [0]*CANYON BRUTE 63/219hp (9/10) | `tmove 0 1` — (2,0-3,0) 3S | (2,0-3,0) 3S |
| 134 | 10 | `combat` | 69/180hp 40atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 10/11) | [0]*CANYON BRUTE 63/219hp (9/10) | `tmove 0 0` — (1,2-1,3) 3D FIRE:DYNAMITE_TOSS | Cast DYNAMITE TOSS; Dealt 63 dmg; KO'd CANYON BRUTE; Cleared Lv 10 -> power_draft |
| 135 | 10 | `power_draft` | 69/180hp 40atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 2/11) | (wave cleared) | `pick 1 0` — Drafted QUICK DRAW (T2 star) | Drafted QUICK DRAW (T2 star); Started Lv 11 (HP 69->105) |
| 136 | 11 | `combat` | 105/180hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 13` — (5,5-6,5) 3X ~40dmg+3D +3dynamite | Dealt 40 dmg |
| 137 | 11 | `combat` | 105/180hp 40atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 6/11), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 148/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 3` — (4,5-5,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 116 dmg; Took 19 dmg |
| 138 | 11 | `combat` | 86/180hp 40atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 6/11), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 32/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (3/9) | `tmove 0 3` — (4,5-4,6) 3S+3T +3star | Dealt 32 dmg; KO'd BOUNTY HUNTER |
| 139 | 11 | `combat` | 86/180hp 40atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 6/11), [2]QUICK DRAW(T2 6/10) | [1]*DUST OUTLAW 140/140hp (6/9) | `tmove 1 1` — (1,4-2,4) 3D +3dynamite | (1,4-2,4) 3D +3dynamite |
| 140 | 11 | `combat` | 86/180hp 40atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 9/11), [2]QUICK DRAW(T2 6/10) | [1]*DUST OUTLAW 140/140hp (6/9) | `tmove 1 6` — (3,0-3,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 116 dmg |
| 141 | 11 | `combat` | 86/180hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 9/11), [2]QUICK DRAW(T2 6/10) | [1]*DUST OUTLAW 24/140hp (6/9) | `tmove 1 2` — (2,5-3,5) 3D FIRE:DYNAMITE_TOSS | Cast DYNAMITE TOSS; Dealt 24 dmg; KO'd DUST OUTLAW; Cleared Lv 11 -> bounty_draft |
| 142 | 11 | `bounty_draft` | 86/180hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 1/11), [2]QUICK DRAW(T2 6/10) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 12 (HP 86->131) |
| 143 | 12 | `combat` | 131/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `tmove 1 3` — [target 1] (2,4-2,5) 3X ~42dmg | Targeted [1] DYNAMITE KID; Dealt 42 dmg; Took 20 dmg |
| 144 | 12 | `combat` | 111/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11), [2]QUICK DRAW(T2 0/10) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 123/165hp (0/8) | `tmove 1 5` — (2,4-3,4) 4D +TURN +4dynamite | +1 EXTRA TURN |
| 145 | 12 | `combat` | 111/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 4/11), [2]QUICK DRAW(T2 0/10) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 123/165hp (0/8) | `tmove 1 3` — (2,6-2,7) 4S +TURN +4star | +1 EXTRA TURN |
| 146 | 12 | `combat` | 111/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 4/11), [2]QUICK DRAW(T2 4/10) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 123/165hp (0/8) | `tmove 1 5` — (4,6-4,7) 3X ~42dmg | Dealt 42 dmg |
| 147 | 12 | `combat` | 111/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 4/11), [2]QUICK DRAW(T2 4/10) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 81/165hp (3/8) | `tmove 1 4` — (4,5-4,6) 4C +TURN | +1 EXTRA TURN |
| 148 | 12 | `combat` | 111/180hp 42atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 4/11), [2]QUICK DRAW(T2 4/10) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 81/165hp (3/8) | `tmove 1 5` — (4,5-4,6) 4D+3G +TURN FIRE:SNAP_SHOT +4dynamite | Cast SNAP SHOT; Dealt 81 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 149 | 12 | `combat` | 111/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 8/11), [2]QUICK DRAW(T2 4/10) | [0]*CANYON BRUTE 237/237hp (0/10) | `tmove 0 1` — (1,3-2,3) 3D FIRE:DYNAMITE_TOSS | Cast DYNAMITE TOSS; Dealt 156 dmg; Took 42 dmg |
| 150 | 12 | `combat` | 69/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11), [2]QUICK DRAW(T2 4/10) | [0]*CANYON BRUTE 81/237hp (4/10) | `tmove 0 3` — (2,3-3,3) 3S +3star | (2,3-3,3) 3S +3star |
| 151 | 12 | `combat` | 69/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11), [2]QUICK DRAW(T2 7/10) | [0]*CANYON BRUTE 81/237hp (7/10) | `move 0` — (0,0-1,0) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 81 dmg; KO'd CANYON BRUTE; Cleared Lv 12 -> bounty_draft |
| 152 | 12 | `bounty_draft` | 69/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11), [2]QUICK DRAW(T2 0/10) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 13 (HP 69->105) |
| 153 | 13 | `combat` | 105/180hp 46atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 1 14` — [target 1] (6,2-6,3) 3X ~46dmg | Targeted [1] RATTLER BANDIT; Dealt 46 dmg |
| 154 | 13 | `combat` | 105/180hp 46atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11), [2]QUICK DRAW(T2 0/10) | [0]BOUNTY HUNTER 203/203hp (3/9,0/9) · [1]*RATTLER BANDIT 118/164hp (6/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 9` — (3,5-4,5) 5S +TURN +5star | Dealt 55 dmg; +1 EXTRA TURN |
| 155 | 13 | `combat` | 105/180hp 46atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11), [2]QUICK DRAW(T2 5/10) | [0]BOUNTY HUNTER 203/203hp (3/9,0/9) · [1]*RATTLER BANDIT 63/164hp (6/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 2` — (1,3-2,3) 4S+3T +TURN +4star | +1 EXTRA TURN |
| 156 | 13 | `combat` | 105/180hp 46atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11), [2]QUICK DRAW(T2 9/10) | [0]BOUNTY HUNTER 203/203hp (3/9,0/9) · [1]*RATTLER BANDIT 63/164hp (6/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 2` — (1,6-1,7) 4D +TURN +4dynamite | +1 EXTRA TURN |
| 157 | 13 | `combat` | 105/180hp 46atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 4/11), [2]QUICK DRAW(T2 9/10) | [0]BOUNTY HUNTER 203/203hp (3/9,0/9) · [1]*RATTLER BANDIT 63/164hp (6/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 3` — (2,6-2,7) 5S +TURN FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 63 dmg; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 158 | 13 | `combat` | 105/180hp 46atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 4/11), [2]QUICK DRAW(T2 4/10) | [0]*BOUNTY HUNTER 203/203hp (3/9,0/9) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 5` — (4,3-5,3) 3D+3G +3gold +3dynamite | Cast SNAP SHOT; Dealt 144 dmg; Took 20 dmg |
| 159 | 13 | `combat` | 85/180hp 46atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 7/11), [2]QUICK DRAW(T2 4/10) | [0]*BOUNTY HUNTER 59/203hp (3/9,0/9) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 7` — (2,6-3,6) 3S +3star | +1 EXTRA TURN |
| 160 | 13 | `combat` | 85/180hp 46atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 7/11), [2]QUICK DRAW(T2 7/10) | [0]*BOUNTY HUNTER 59/203hp (3/9,0/9) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 8` — (3,6-3,7) 4T +TURN | +1 EXTRA TURN |
| 161 | 13 | `combat` | 85/180hp 46atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 7/11), [2]QUICK DRAW(T2 7/10) | [0]*BOUNTY HUNTER 59/203hp (3/9,0/9) · [2]DUST OUTLAW 151/151hp (3/9) | `move 0` — (1,4-1,5) 3G +3gold | Took 20 dmg |
| 162 | 13 | `combat` | 65/180hp 46atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 10/11), [2]QUICK DRAW(T2 7/10) | [0]*BOUNTY HUNTER 59/203hp (3/9,0/9) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 4` — (3,4-3,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 59 dmg; KO'd BOUNTY HUNTER |
| 163 | 13 | `combat` | 65/180hp 46atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 10/11), [2]QUICK DRAW(T2 7/10) | [2]*DUST OUTLAW 151/151hp (3/9) | `tmove 2 5` — (5,0-5,1) 3X ~46dmg | Dealt 46 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 164 | 13 | `combat` | 45/180hp 46atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 10/11), [2]QUICK DRAW(T2 7/10) | [2]*DUST OUTLAW 105/151hp (0/9) | `move 4` — (5,1-5,2) 4C +TURN | Cast QUICK DRAW; Dealt 105 dmg; KO'd DUST OUTLAW; Cleared Lv 13 -> bounty_draft |
| 165 | 13 | `bounty_draft` | 45/180hp 46atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 10/11), [2]QUICK DRAW(T2 0/10) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 14 (HP 45->90) |
| 166 | 14 | `combat` | 90/180hp 48atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 2 0` — [target 2] (0,2-1,2) 5D +TURN +5dynamite | Targeted [2] DYNAMITE KID; +1 EXTRA TURN |
| 167 | 14 | `combat` | 90/180hp 48atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 5/11), [2]QUICK DRAW(T2 0/10) | [0]CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]*DYNAMITE KID 177/177hp (0/8) | `tmove 2 6` — (2,2-3,2) 4C +TURN | +1 EXTRA TURN |
| 168 | 14 | `combat` | 90/180hp 48atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 5/11), [2]QUICK DRAW(T2 0/10) | [0]CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]*DYNAMITE KID 177/177hp (0/8) | `tmove 2 9` — (4,7-5,7) 3X ~48dmg | Dealt 48 dmg |
| 169 | 14 | `combat` | 90/180hp 48atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 5/11), [2]QUICK DRAW(T2 0/10) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]*DYNAMITE KID 129/177hp (0/8) | `tmove 2 3` — (3,1-3,2) 3X ~48dmg | Dealt 48 dmg; Took 22 dmg |
| 170 | 14 | `combat` | 68/180hp 48atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 5/11), [2]QUICK DRAW(T2 0/10) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]*DYNAMITE KID 81/177hp (0/8) | `tmove 2 9` — (4,2-5,2) 3S +3star | (4,2-5,2) 3S +3star |
| 171 | 14 | `combat` | 68/180hp 48atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 5/11), [2]QUICK DRAW(T2 3/10) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,6/9) · [2]*DYNAMITE KID 81/177hp (0/8) | `tmove 2 9` — (4,6-5,6) 3S +3star | Enemy cast BOUNTY HUNTER: TONIC SWIG; Took 22 dmg |
| 172 | 14 | `combat` | 46/180hp 48atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 5/11), [2]QUICK DRAW(T2 6/10) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]*DYNAMITE KID 81/177hp (0/8) | `tmove 2 9` — (4,4-5,4) 5D +TURN +5dynamite | +1 EXTRA TURN |
| 173 | 14 | `combat` | 46/180hp 48atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 10/11), [2]QUICK DRAW(T2 6/10) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]*DYNAMITE KID 81/177hp (0/8) | `tmove 2 4` — (3,3-3,4) 4C +TURN | +1 EXTRA TURN |
| 174 | 14 | `combat` | 46/180hp 48atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 10/11), [2]QUICK DRAW(T2 6/10) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]*DYNAMITE KID 81/177hp (0/8) | `tmove 2 1` — (1,4-2,4) 3D FIRE:DYNAMITE_TOSS | Cast DYNAMITE TOSS; Dealt 81 dmg; KO'd DYNAMITE KID; Took 22 dmg |
| 175 | 14 | `combat` | 24/180hp 48atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 2/11), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) | `tmove 0 8` — (4,4-4,5) 5S +TURN FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 143 dmg; +1 EXTRA TURN |
| 176 | 14 | `combat` | 24/180hp 48atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 2/11), [2]QUICK DRAW(T2 1/10) | [0]*CANYON BRUTE 112/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) | `move 8` — (3,6-4,6) 4G +TURN +4gold | +1 EXTRA TURN |
| 177 | 14 | `combat` | 24/180hp 48atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 2/11), [2]QUICK DRAW(T2 1/10) | [0]*CANYON BRUTE 112/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) | `move 0` — (0,4-1,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 112 dmg; KO'd CANYON BRUTE |
| 178 | 14 | `combat` | 24/180hp 48atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 2/11), [2]QUICK DRAW(T2 1/10) | [1]*BOUNTY HUNTER 210/210hp (0/9,3/9) | `tmove 1 4` — (2,6-2,7) 3S +3star | (2,6-2,7) 3S +3star |
| 179 | 14 | `combat` | 24/180hp 48atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 2/11), [2]QUICK DRAW(T2 4/10) | [1]*BOUNTY HUNTER 210/210hp (3/9,3/9) | `tmove 1 1` — (2,5-3,5) 3S +3star | Enemy cast BOUNTY HUNTER: TONIC SWIG; Took 22 dmg |
| 180 | 14 | `combat` | 2/180hp 48atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 2/11), [2]QUICK DRAW(T2 7/10) | [1]*BOUNTY HUNTER 210/210hp (7/9,0/9) | `tmove 1 12` — (5,2-6,2) 3X ~48dmg | Dealt 115 dmg; +1 EXTRA TURN |
| 181 | 14 | `combat` | 2/180hp 48atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 6/11), [2]QUICK DRAW(T2 7/10) | [1]*BOUNTY HUNTER 95/210hp (7/9,0/9) | `tmove 1 2` — (1,5-1,6) 3X ~48dmg | Dealt 95 dmg; KO'd BOUNTY HUNTER; Cleared Lv 14 -> bounty_draft |
| 182 | 14 | `bounty_draft` | 2/180hp 48atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 6/11), [2]QUICK DRAW(T2 7/10) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 15 (HP 2->47) |
| 183 | 15 | `combat` | 47/180hp 50atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11), [2]QUICK DRAW(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 3` — [target 1] (5,0-5,1) 3X ~50dmg | Targeted [1] DYNAMITE KID; Dealt 50 dmg |
| 184 | 15 | `combat` | 47/180hp 50atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11), [2]QUICK DRAW(T2 0/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,0/10) · [1]*DYNAMITE KID 133/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 0` — (0,2-0,3) 3G +3gold | (0,2-0,3) 3G +3gold |
| 185 | 15 | `combat` | 47/180hp 50atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 0/11), [2]QUICK DRAW(T2 0/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,3/10) · [1]*DYNAMITE KID 133/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 1` — (0,2-1,2) 3D +3dynamite | Enemy cast EL DIABLO - BANDIT BOSS: DIABLO CURSE; Took 47 dmg; Defeated on Lv 15 |

<details>
<summary>Board States & Raw JSON Replies by Turn (185 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=721p(0c)+9o 491ms
  r0:SDDSTTDS r1:CGGSGSCG r2:CDDXSSCT r3:SGGXXDTD r4:GGSCCGST r5:XXSTGSDG r6:TSCDXCGG
#002 Lv01 T02 [combat] reply={"m":0} -> move 0 | tok=686p(256c)+5o 630ms
  r0:SCXDDTDS r1:CTGSTSCG r2:CXDCXSCT r3:SGGXXDTD r4:GGDCCGST r5:XXDTGSDG r6:TCGDXCGG
#003 Lv01 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=689p(256c)+9o 720ms
  r0:GSXGGCTS r1:TTGSTSCG r2:DXDCXSCT r3:SGGXXDTD r4:GGDCCGST r5:XXDTGSDG r6:TCGDXCGG
#004 Lv01 T04 [combat] reply={"m":5} -> move 5 | tok=769p(256c)+5o 936ms
  r0:GSSCGCTG r1:TTXSTSCC r2:DXDCXSCS r3:SGGXXDDC r4:GGDCCGSC r5:XXDTGSDS r6:TCGDXCGS
#005 Lv01 T05 [combat] reply={"m":5} -> move 5 | tok=775p(256c)+5o 573ms
  r0:GSSCGCXS r1:TTXSTCTS r2:DXDCXSCG r3:SGGXXSST r4:GGDCCGSG r5:XXDTGSDS r6:TCGDXCGS
#006 Lv01 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=810p(256c)+9o 596ms
  r0:GTSXGXCX r1:TTXCXDSS r2:DXDSGSXS r3:SGGCXSCG r4:GGDXXCST r5:XXDTGCDS r6:TCGDXTGS
#007 Lv01 T07 [combat] reply={"m":10} -> move 10 | tok=814p(256c)+5o 552ms
  r0:GTXSGXCX r1:TTSCGDSS r2:DXDSDSXS r3:SGGCGSCG r4:GGDXXCST r5:XXDTTCDS r6:TCGDDTGS
#008 Lv01 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=735p(256c)+9o 520ms
  r0:GTXSXXCS r1:TTSSCGTX r2:DXDCGTDS r3:SGGSDXCG r4:GGDCGDDT r5:XXDTTCDS r6:TCGDDTGS
#009 Lv01 T09 [combat] reply={"m":0} -> move 0 | tok=762p(256c)+5o 642ms
  r0:GTSXTTCS r1:TTSTDGTX r2:DXDCGTDS r3:SGGSDXCG r4:GGDCGDDT r5:XXDTTCDS r6:TCGDDTGS
#010 Lv01 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=725p(256c)+9o 970ms
  r0:GTSTXDTS r1:TTSXXGCX r2:DXDCDGTS r3:SGGSGTDG r4:GGDCGXCT r5:XXDTTCDS r6:TCGDDTGS
#011 Lv01 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=664p(256c)+9o 672ms
  r0:GTSTDDTS r1:TTSXSGCX r2:DXDCDDTS r3:SGSSXTDG r4:GGSCXXCT r5:XXDTTCDS r6:TCGGDTGS
#012 Lv01 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=649p(256c)+9o 540ms
  r0:GGSSDDTS r1:TTCTSGCX r2:DTCCDDTS r3:SGSSXTDG r4:GGDCXXCT r5:XXDTTCDS r6:TCGGDTGS
#013 Lv01 T12 [bounty_draft] reply={"p":1} -> pick 1 | tok=556p(256c)+5o 773ms
#014 Lv02 T01 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=759p(384c)+9o 510ms
  r0:TXXSDSDC r1:TTGCSSGC r2:STXXDGTX r3:GXGXDTDC r4:SCCSSGSG r5:GXGTTDXS r6:GGCDGCXX
#015 Lv02 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=659p(256c)+9o 778ms
  r0:DTGDTCDC r1:GGTCSSGC r2:TXXCCGTX r3:STGXDTDC r4:GTGSSGSG r5:SCCTTDXS r6:GXCDGCXX
#016 Lv02 T03 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=719p(256c)+9o 772ms
  r0:SSXTTCDC r1:DTTDSSGC r2:TXXDCGTX r3:STGXDTDC r4:GTGSSGSG r5:SCCTTDXS r6:GXCDGCXX
#017 Lv02 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=683p(256c)+9o 705ms
  r0:SGXTTCDC r1:DDTDSSGC r2:XCXDCGTX r3:SDGXDTDC r4:GSGSSGSG r5:SCCTTDXS r6:GXCDGCXX
#018 Lv02 T05 [combat] reply={"m":3} -> move 3 | tok=668p(256c)+5o 712ms
  r0:XDGGXDDC r1:SGXTXCGC r2:XCTDCGTX r3:SDGXCTDC r4:GSGSSGSG r5:SCCTTDXS r6:GXCDGCXX
#019 Lv02 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=656p(256c)+9o 548ms
  r0:CGGXXDDC r1:DDXTXCGC r2:GCTDCGTX r3:XDGXCTDC r4:SGGSSGSG r5:XCCTTDXS r6:GXCDGCXX
#020 Lv02 T06 [bounty_draft] reply={"p":1} -> pick 1 | tok=550p(256c)+5o 794ms
#021 Lv03 T01 [combat] reply={"m":0} -> move 0 | tok=698p(384c)+5o 1023ms
  r0:CTGDGCTT r1:XDCXGGTS r2:STCCSCDS r3:XGXDTDGG r4:DTXCSSTD r5:DTSSCGCT r6:XGCXSCDD
#022 Lv03 T02 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=741p(256c)+9o 562ms
  r0:CSSCSCTT r1:XGGDXGTS r2:STCXCCDS r3:XTCCSDGG r4:DDXDTSTD r5:DGXCSGCT r6:XGCXCCDD
#023 Lv03 T03 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=737p(256c)+9o 1275ms
  r0:CSGTXCTT r1:XGSCSCTS r2:STGDXGDS r3:XTCXSDGG r4:DDXDTSTD r5:DGXCSGCT r6:XGCXCCDD
#024 Lv03 T04 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=672p(256c)+9o 756ms
  r0:CSTGXGCT r1:XGXTSGTT r2:STXCSCTS r3:XTGDXCDS r4:DDSXSDTD r5:DGGDTSCT r6:XGCCSGDD
#025 Lv03 T05 [combat] reply={"m":0,"t":0} -> tmove 0 0 | tok=665p(256c)+9o 773ms
  r0:CSTGTCXG r1:XGXGCCXT r2:STXTXGDT r3:XTGCCGGS r4:DDSDGCTS r5:DGGDTSDT r6:XGCCSGDD
#026 Lv03 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=733p(256c)+9o 587ms
  r0:GTCGTXXG r1:CSTGTCTT r2:XGXTCCGT r3:STXCXGDS r4:XTGSCCTS r5:DGGDTSDT r6:XGCCSGDD
#027 Lv03 T07 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=701p(256c)+9o 496ms
  r0:GTGTSDCC r1:CSCGCXXG r2:XGXGXCGT r3:STXCXGDS r4:XTGSCCTS r5:DGGDTSDT r6:XGCCSGDD
#028 Lv03 T08 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=740p(256c)+9o 514ms
  r0:GTGTCSGT r1:CSCTDDCG r2:XGXGDCXT r3:STXGGTGS r4:XTGSSGTS r5:DGGDTSDT r6:XGCCSGDD
#029 Lv03 T09 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=721p(256c)+9o 636ms
  r0:GTGCSSTT r1:CSCTCSGG r2:XGXTDDCT r3:STXGDCXS r4:XTGSSTTS r5:DGGDTSDT r6:XGCCSGDD
#030 Lv03 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=700p(256c)+9o 547ms
  r0:GTGCXSTT r1:CSTTDSGG r2:XGDTSDCT r3:STGXSCXS r4:XTCSCTTS r5:DGXDDTDT r6:XGCCDGDD
#031 Lv03 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=718p(256c)+9o 564ms
  r0:GXXTXSTT r1:CCSCDSGG r2:XDDTSDCT r3:STGXSCXS r4:XTCSCTTS r5:DGXDDTDT r6:XGCCDGDD
#032 Lv03 T11 [bounty_draft] reply={"p":1} -> pick 1 | tok=557p(256c)+5o 1038ms
#033 Lv04 T01 [combat] reply={"m":2} -> move 2 | tok=862p(256c)+5o 931ms
  r0:GDGDTCTS r1:DSDDSXCT r2:SDTGDGSC r3:XGTXSXCS r4:SDGDTXCG r5:XDGXSGTC r6:TTXDSXCT
#034 Lv04 T02 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=780p(256c)+9o 673ms
  r0:GXCXTCTS r1:STGDSXCT r2:SDTGDGSC r3:XGTXSXCS r4:SDGDTXCG r5:XDGXSGTC r6:TTXDSXCT
#035 Lv04 T03 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=799p(256c)+9o 795ms
  r0:GXCXTCGS r1:STGDSXCT r2:SDTGDGGS r3:XGTXSXGS r4:SDGDTXTG r5:XDGXSGTC r6:TTXDSXCT
#036 Lv04 T04 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=787p(256c)+9o 882ms
  r0:GXCXTCTS r1:STGDSXST r2:SDTGDSCS r3:XGTXSDGS r4:SDGDTXCG r5:XDGXSTGC r6:TTXDSXCC
#037 Lv04 T05 [combat] reply={"m":0} -> move 0 | tok=734p(256c)+5o 629ms
  r0:GXCXTCTX r1:STGDSXTD r2:SDTGDSCX r3:XGTXSDGG r4:SDGDTXCG r5:XDGXSTGC r6:TTXDSXCC
#038 Lv04 T06 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=763p(256c)+9o 574ms
  r0:GXSXTCDX r1:SGDDSXGG r2:SDXGDSDT r3:XGCXSDTX r4:SDGDTXTD r5:XDGXSTCX r6:TTXDSXCG
#039 Lv04 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=771p(256c)+9o 712ms
  r0:GXSXDCDX r1:SGDDGXXG r2:SDXGGSGD r3:XGCXTDDX r4:SDGDSXGD r5:XDGXDTCX r6:TTXDTXCG
#040 Lv04 T08 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=768p(256c)+9o 590ms
  r0:GXSSGCCX r1:SGDXDTDG r2:SDXDGCSD r3:XGCXTDDX r4:SDGDSXGD r5:XDGXDTCX r6:TTXDTXCG
#041 Lv04 T09 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=687p(256c)+9o 507ms
  r0:GXSTGCXS r1:SGDXDCCX r2:SDDSGTDG r3:XGCSTCSX r4:SDGDSXGD r5:XDGXDTCX r6:TTXDTXCG
#042 Lv04 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=771p(256c)+9o 1410ms
  r0:SGSXDCXS r1:DGXTGCCX r2:GCDDGTDG r3:CGGTDCSX r4:GDCXGXGD r5:XCCSTTCX r6:TTXXTXCG
#043 Lv04 T11 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=681p(256c)+9o 477ms
  r0:STSXDCXS r1:DTXTGCCX r2:CCDDGTDG r3:CDGTDCSX r4:GDCXGXGD r5:XCCSTTCX r6:TTXXTXCG
#044 Lv04 T12 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=652p(256c)+9o 699ms
  r0:SCXGSCXS r1:DTSXTCCX r2:CTSXGTDG r3:CCXTGCSX r4:GDGTDXGD r5:XCCXGTCX r6:TTCSTTCG
#045 Lv04 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=625p(256c)+9o 689ms
  r0:SCXDSCXS r1:DTSXTCCX r2:CTSDXTDG r3:CCTCGCSX r4:GDGTDXGD r5:XCCXGTCX r6:TTCSTTCG
#046 Lv04 T14 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=656p(256c)+9o 570ms
  r0:SCXTCGXS r1:DTSDSCCX r2:CTSDTCDG r3:CCTCGTSX r4:GDGTDXGD r5:XCCXGTCX r6:TTCSTTCG
#047 Lv04 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=669p(256c)+9o 424ms
  r0:SCXTGTDX r1:DTSDSDCS r2:CTSDTTDG r3:CCTCGTSX r4:GDGTDXGD r5:XCCXGTCX r6:TTCSTTCG
#048 Lv04 T16 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=641p(256c)+9o 550ms
  r0:SCXTGCDX r1:DTSDSXCS r2:CTSDTCDG r3:CCTCGSSX r4:GDGTDDGD r5:XCCXGTCX r6:TTCSTTCG
#049 Lv04 T17 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=641p(256c)+9o 607ms
  r0:SCXCTCDX r1:DTDTGCXS r2:CTSDTXDG r3:CCTCGSSX r4:GDGTDDGD r5:XCCXGTCX r6:TTCSTTCG
#050 Lv04 T18 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=684p(256c)+9o 865ms
  r0:SCXDDSDX r1:DTDGGCXS r2:CTSDSXDG r3:CCTCGSSX r4:GDGTDDGD r5:XCCXGTCX r6:TTCSTTCG
#051 Lv04 T19 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=719p(256c)+9o 732ms
  r0:SCXDXXTC r1:DTDGGSCG r2:CTSDSSDX r3:CCTCGCGC r4:GDGTTXGX r5:XCCXDTCS r6:TTCSTTCG
#052 Lv04 T20 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=771p(256c)+9o 643ms
  r0:SCSXXSTC r1:DTXGDCCG r2:CTTGGSDX r3:CCTCGCGC r4:GDGTTXGX r5:XCCXDTCS r6:TTCSTTCG
#053 Lv04 T20 [bounty_draft] reply={"p":1} -> pick 1 | tok=556p(256c)+5o 642ms
#054 Lv05 T01 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=690p(256c)+9o 747ms
  r0:XXSDSGXG r1:XTTDXCST r2:CDSCSTGC r3:XCTDGCDG r4:CCDDSCTT r5:GSTGTXGT r6:SGXSDXCD
#055 Lv05 T02 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=761p(256c)+9o 661ms
  r0:DSCDSSGS r1:DXSDXDXG r2:TDSCSTST r3:CCTDGCGC r4:CCDDSGDG r5:GSTGTXGT r6:SGXSDXCD
#056 Lv05 T03 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=748p(256c)+9o 781ms
  r0:SSCGSSGS r1:DXSGXDXG r2:GTSXSTST r3:GCTDGCGC r4:DCDCSGDG r5:GSTGTXGT r6:SGXSDXCD
#057 Lv05 T04 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=787p(256c)+9o 833ms
  r0:CCGGSSGS r1:SXCGXDXG r2:GXGXSTST r3:SCCDGCGC r4:DXSCSGDG r5:GSTGTXGT r6:SGXSDXCD
#058 Lv05 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=745p(256c)+9o 693ms
  r0:GCTDSSGS r1:SXSGXDXG r2:GXCXSTST r3:SCTCGCGC r4:DCSCSGDG r5:GSTGTXGT r6:SGXSDXCD
#059 Lv05 T06 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=674p(256c)+9o 511ms
  r0:GCTDCSSG r1:SXSGXDDG r2:GXCXSTST r3:SCTCGCTC r4:DCSCSDXG r5:GSTGTXST r6:SGXSDXCD
#060 Lv05 T07 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=689p(256c)+9o 562ms
  r0:DDXDCDSG r1:GDTGXGDG r2:GGXXSCST r3:SCTCGSTC r4:DXSCSDDG r5:GSTGTTST r6:SGXSDCCD
#061 Lv05 T08 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=710p(256c)+9o 516ms
  r0:DCTDTDSG r1:GXDXCGDG r2:GDCGSCST r3:SGTGGSTC r4:DXXCSDDG r5:GSSGTTST r6:SGXSDCCD
#062 Lv05 T09 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=713p(256c)+9o 542ms
  r0:DDSDSCTG r1:DCTXTDSG r2:GXDGCGDT r3:GDCGSCSC r4:SGTCGSTG r5:DXXGSDDS r6:GGXSDCCD
#063 Lv05 T10 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=697p(256c)+9o 1064ms
  r0:DDXGSCTG r1:DDSXTDSG r2:GCTXCGDT r3:GXDGSCSC r4:SDCGCSTG r5:DGTDSDDS r6:GGXSDCCD
#064 Lv05 T11 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=691p(256c)+9o 529ms
  r0:DDXSGXCG r1:DDSGSCTG r2:GCTXTDST r3:GXDXCGDC r4:SDCGSCSG r5:DGTGCSTS r6:GGXSSCCD
#065 Lv05 T12 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=653p(256c)+9o 749ms
  r0:DDGDTGCG r1:DDXGDDTG r2:GCTXSGST r3:GXDXGXDC r4:SDCGSCSG r5:DGTGTDTS r6:GGXSCGCD
#066 Lv05 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=714p(256c)+9o 968ms
  r0:DDGCCXCG r1:DDXDDTTG r2:GCTGTGGT r3:GXDDXXDC r4:SDCGSCSG r5:DGTXTDTS r6:GGXSCGCD
#067 Lv05 T14 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=662p(256c)+9o 759ms
  r0:DDGCSCSX r1:DDXDDGCC r2:GCTGTGXG r3:GXDDXXDC r4:SDCGSCSG r5:DGTXTDTS r6:GGXSCGCD
#068 Lv05 T15 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=630p(256c)+9o 1113ms
  r0:DDGGSDTX r1:DDXCSCSC r2:GCTTGGCG r3:GXDCTGDC r4:SDCGSCSG r5:DGTXTDTS r6:GGXSCGCD
#069 Lv05 T16 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=656p(256c)+9o 562ms
  r0:DDGXTGCG r1:DDXGXXTC r2:GCTTXDSS r3:GXDCTGDX r4:SDCGSCSG r5:DGTXTDTS r6:GGXSCGCD
#070 Lv05 T16 [power_draft] reply={"p":2} -> pick 2 | tok=589p(256c)+5o 633ms
#071 Lv06 T01 [combat] reply={"m":6} -> move 6 | tok=889p(256c)+5o 810ms
  r0:XXDTSSTT r1:CGTGGSTT r2:GGXCSGGS r3:DSXSGDGG r4:XGTCXTCS r5:SDSDCGGC r6:XSCDDGTG
#072 Lv06 T02 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=839p(256c)+9o 609ms
  r0:XXDTTXSS r1:CGTGSSTT r2:GGXCGSTT r3:DSXSSDGS r4:XGTCXTCS r5:SDSDCGGC r6:XSCDDGTG
#073 Lv06 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=838p(256c)+9o 528ms
  r0:DTDTTXSS r1:XGDGSSTT r2:CTTCGSTT r3:GGXSSDGS r4:DSTCXTCS r5:SDSDCGGC r6:XSCDDGTG
#074 Lv06 T04 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=866p(256c)+9o 1261ms
  r0:TCTSXXSS r1:XSGTSSTT r2:CTTCGSTT r3:GGXSSDGS r4:DSTCXTCS r5:SDSDCGGC r6:XSCDDGTG
#075 Lv06 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=739p(256c)+9o 531ms
  r0:TCTSXXDC r1:XSGTSTCG r2:CTTCGDSS r3:GGXSDGTT r4:DSTCXXGS r5:SDSDCTCS r6:XSCDDGTC
#076 Lv06 T06 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=722p(256c)+9o 478ms
  r0:SGCSXXDC r1:TCSGSTCG r2:XSXCGDSS r3:CTGSDGTT r4:GGXCXXGS r5:DSTDCTCS r6:XDCDDGTC
#077 Lv06 T07 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=839p(256c)+9o 992ms
  r0:SGCGTCDC r1:TCSSDGCG r2:XSXGSTSS r3:CTGCGDTT r4:GGCSDGGS r5:DSTDCTCS r6:XDCDDGTC
#078 Lv06 T08 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=738p(256c)+9o 885ms
  r0:SGGTXCDC r1:TCCXTGCG r2:XSCTDTSS r3:CTXXSDTT r4:GGCTSGGS r5:DSTGCTCS r6:XDCCDGTC
#079 Lv06 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=700p(256c)+9o 554ms
  r0:SGGTXTCC r1:TCCXTCSX r2:XSCTDGTT r3:CTXXSTXC r4:GGCTSDDS r5:DSTGCTCX r6:XDCCDGSS
#080 Lv06 T10 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=690p(256c)+9o 487ms
  r0:SGDCXDCC r1:TCGSDCSX r2:XSCXXGTT r3:CTCTDTXC r4:GGXXSDDS r5:DSCTSTCX r6:XDTGDGSS
#081 Lv06 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=655p(256c)+9o 499ms
  r0:SGDCCGSC r1:TCGSTDCX r2:XSCDXCST r3:CTCTGGTC r4:GGXXSTXS r5:DSCTSTCX r6:XDTGDGSS
#082 Lv06 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=673p(256c)+9o 753ms
  r0:SDSSCGSC r1:TGXCTDCX r2:XGTDXCST r3:CTDTGGTC r4:GGXXSTXS r5:DSCTSTCX r6:XDTGDGSS
#083 Lv06 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=756p(256c)+9o 530ms
  r0:DCSXGGXC r1:TGXTXTSX r2:XGTDTGCT r3:CTDTXDSC r4:GGXXSDXS r5:DSCTSCCX r6:XDTGDGSS
#084 Lv06 T14 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=744p(256c)+9o 796ms
  r0:DCTGDGXC r1:TGDCTTSX r2:XGSTGGCT r3:CTTDTDSC r4:GGDTSDXS r5:DSCTSCCX r6:XDTGDGSS
#085 Lv06 T14 [bounty_draft] reply={"p":2} -> pick 2 | tok=587p(256c)+5o 523ms
#086 Lv07 T01 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=934p(256c)+9o 806ms
  r0:GTSSDGSC r1:DDTSSCDC r2:XXDCDDSD r3:XXCDXCXD r4:DSGSXTXX r5:XXGXDTSG r6:TTDDSGTS
#087 Lv07 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=830p(256c)+9o 671ms
  r0:GTGTDXSC r1:DDSTDGDC r2:XXTCSCSD r3:XXCCXCXD r4:DSGSXTXX r5:XXGXDTSG r6:TTDDSGTS
#088 Lv07 T03 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=774p(256c)+9o 538ms
  r0:XGTTDXSC r1:XDGTDGDC r2:CXSCSCSD r3:GTCCXCXD r4:DDGSXTXX r5:DSGXDTSG r6:TTDDSGTS
#089 Lv07 T04 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=789p(256c)+9o 795ms
  r0:XGTTXXSC r1:DDGTGGDC r2:TCSCXCSD r3:GTCCDCXD r4:DDGSDTXX r5:DSGDSTSG r6:TTDDSGTS
#090 Lv07 T05 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=729p(256c)+9o 746ms
  r0:XGTSGXSC r1:DDGSSGDC r2:TCSDTCSD r3:GTCTXCXD r4:DDGTDTXX r5:DSGCGTSG r6:TTDCDGTS
#091 Lv07 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=724p(256c)+9o 867ms
  r0:XGTSGCCX r1:DDGSSXST r2:TCSDTGSS r3:GTCTXCXC r4:DDGTDTXX r5:DSGCGTSG r6:TTDCDGTS
#092 Lv07 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=757p(256c)+9o 586ms
  r0:XGCSXCCX r1:DDTSSXST r2:TCGDSTSS r3:GTCTXCXC r4:DDGTDTXX r5:DSGCGTSG r6:TTDCDGTS
#093 Lv07 T08 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=719p(256c)+9o 531ms
  r0:XGCCDGCX r1:DDTSDCST r2:TCGDGTSS r3:GTCTXCXC r4:DDGTDTXX r5:DSGCGTSG r6:TTDCDGTS
#094 Lv07 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=714p(256c)+9o 628ms
  r0:TTSSDCCX r1:XSXDTGST r2:DTDSSTSS r3:XGCTXCXC r4:DDTTDTXX r5:TCGCGTSG r6:TTDCDGTS
#095 Lv07 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=713p(256c)+9o 726ms
  r0:TDCTDSDG r1:XTXDTCCX r2:DTDSTGST r3:XGCTXCXC r4:DDTTDTXX r5:TCGCGTSG r6:TTDCDGTS
#096 Lv07 T11 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=716p(256c)+9o 1023ms
  r0:DDCSDSDG r1:XSCTTCCX r2:DGXSTGST r3:XGCTXCXC r4:DDTTDTXX r5:TCGCGTSG r6:TTDCDGTS
#097 Lv07 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=715p(256c)+9o 634ms
  r0:DDCDDSDG r1:XSCSTCCX r2:DGXTSGST r3:XGCDXCXC r4:DDTSDTXX r5:TCGCGTSG r6:TTDCDGTS
#098 Lv07 T13 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=733p(256c)+9o 957ms
  r0:DCGCTCDG r1:XSCSTDCX r2:DGXTSGST r3:XGCDXSXC r4:DDTSDCXX r5:TCGCGGSG r6:TTDCDCGS
#099 Lv07 T14 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=683p(256c)+9o 710ms
  r0:DCGCDCXD r1:XSCSTCDG r2:DGXTTDCX r3:XGCDSGST r4:DDTSXSXC r5:TCGCDCXX r6:TTDCDCSS
#100 Lv07 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=641p(256c)+9o 567ms
  r0:DCDXSGXD r1:XSGTGXDG r2:DGXSSCCX r3:XGCTDDST r4:DDTXDGXC r5:TCGCTCXX r6:TTDCTCSS
#101 Lv07 T15 [bounty_draft] reply={"p":1} -> pick 1 | tok=590p(256c)+5o 878ms
#102 Lv08 T01 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=797p(256c)+9o 1027ms
  r0:STXTSGGT r1:CDDCXTXS r2:CTGGDSDS r3:TGCGCSXD r4:SGTCXDDC r5:TDDTXDCT r6:SCTGDXGX
#103 Lv08 T02 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=728p(256c)+9o 1109ms
  r0:STXSDXTG r1:CDXTSTGT r2:CTDCXGXS r3:TGCGSGXS r4:SGTCXTDC r5:TDDTDSCT r6:SCTGCSGX
#104 Lv08 T03 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=709p(256c)+9o 710ms
  r0:SCGSSXTG r1:CTXGDTGT r2:CDXTXGXS r3:TTDCSGXS r4:SGCGXTDC r5:TGTCTSCT r6:SCTGCSGX
#105 Lv08 T04 [combat] reply={"m":0} -> move 0 | tok=691p(256c)+5o 1144ms
  r0:SCGSTXGX r1:CTXGDCDG r2:CDXTDTTS r3:TTDCSGXS r4:SGCGXTDC r5:TGTCTSCT r6:SCTGCSGX
#106 Lv08 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=745p(256c)+9o 846ms
  r0:TSGSGXCX r1:STXGTXGG r2:CDXDDCDS r3:TTDCSGXS r4:SGCGXTDC r5:TGTCTSCT r6:SCTGCSGX
#107 Lv08 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=742p(256c)+9o 746ms
  r0:TDTSGXCX r1:SSGSGXGG r2:CTXGTCDS r3:TTXCSGXS r4:SGCGXTDC r5:TGTCTSCT r6:SCTGCSGX
#108 Lv08 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=776p(256c)+9o 988ms
  r0:GXCCGXCX r1:TDSSGXGG r2:SSDSTCDS r3:CTGCSGXS r4:SGCGXTDC r5:TGTCTSCT r6:SCTGCSGX
#109 Lv08 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=716p(256c)+9o 590ms
  r0:TXDDGXCX r1:GXCCGXGG r2:TDDSTCDS r3:CTGCSGXS r4:SGCGXTDC r5:TGTCTSCT r6:SCTGCSGX
#110 Lv08 T09 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=744p(256c)+9o 949ms
  r0:TXDDCTCT r1:GXCCGDCC r2:TDDSTCDS r3:CTGCSGXS r4:SGCGXTDC r5:TGTCTSCT r6:SCTGCSGX
#111 Lv08 T10 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=714p(256c)+9o 478ms
  r0:TGGDCTCT r1:GCCTGDCC r2:TSGXTCDS r3:CDCGSGXS r4:SSXSXTDC r5:TTDSTSCT r6:SCTGCSGX
#112 Lv08 T11 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=778p(256c)+9o 536ms
  r0:XGSSGTCT r1:TGDDCDCC r2:GCGTGCDS r3:TSCXTSXS r4:CDCXXTDC r5:TTDSTSCT r6:SCTGCSGX
#113 Lv08 T11 [bounty_draft] reply={"p":1} -> pick 1 | tok=587p(256c)+5o 685ms
#114 Lv09 T01 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=771p(256c)+9o 681ms
  r0:DTTCSCDG r1:CTSTCCXT r2:XXSGXDXG r3:SXGCSCGD r4:TSXCSCTS r5:GDGTGDSC r6:GSTTSCGC
#115 Lv09 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=748p(256c)+9o 625ms
  r0:DGTCXGTG r1:CXSTSSDT r2:XCSGCDXG r3:STGCSCGD r4:TTSCSCTS r5:GDGTGDSC r6:GSTTSDGC
#116 Lv09 T03 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=706p(256c)+9o 860ms
  r0:DGTCSSTG r1:CXTCTGDT r2:XCSDCDXG r3:STGTGCGD r4:TTSXXCTS r5:GDGTGDSC r6:GSTTGDGC
#117 Lv09 T04 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=790p(256c)+9o 890ms
  r0:DGGTGSTG r1:CXTDSGDT r2:XCTXTDXG r3:STSTXCGD r4:TTSXXCTS r5:GDGDGDSC r6:GSTXGDGC
#118 Lv09 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=712p(256c)+9o 796ms
  r0:DGGDXSTG r1:CXDTSGDT r2:XCTXDDXG r3:STSCSCGD r4:TTSXCCTS r5:GDGDSDSC r6:GSTXSDGC
#119 Lv09 T06 [combat] reply={"m":4} -> move 4 | tok=808p(256c)+5o 695ms
  r0:DGGDSDDG r1:CXDTSSTT r2:XCTSXGXG r3:STSCSCGD r4:TTSXCCTS r5:GDGDSDSC r6:GSTXSDGC
#120 Lv09 T07 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=771p(256c)+9o 754ms
  r0:DGGDSDDG r1:CXDTCSTT r2:XCTXGGXG r3:STSCXCGD r4:TTSXCCTS r5:GDGDSDSC r6:GSTXSDGC
#121 Lv09 T08 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=759p(256c)+9o 731ms
  r0:DGGDCDSX r1:CXDTSDDG r2:XCTXCSTT r3:STSCXCXD r4:TTSXCCTS r5:GDGDSDSC r6:GSTXSDGC
#122 Lv09 T09 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=873p(256c)+9o 854ms
  r0:DCXXDTSX r1:CXDDSDDG r2:XCTSGDTT r3:STSCSSXD r4:TTSGSCTS r5:GDGTXCSC r6:GSTXCDGC
#123 Lv09 T10 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=859p(256c)+9o 543ms
  r0:DTDSGXSX r1:CCTTGGXG r2:XCTSTSST r3:STSCDDGD r4:TTSGSTSS r5:GDGTGDTC r6:GSTXCDGC
#124 Lv09 T10 [bounty_draft] reply={"p":1} -> pick 1 | tok=589p(256c)+5o 583ms
#125 Lv10 T01 [combat] reply={"m":10} -> move 10 | tok=892p(256c)+5o 605ms
  r0:CCDXGGDX r1:SCXSCGSS r2:CTCSCSSC r3:GDCGTXGT r4:DGGSDDTS r5:TTGGDSSC r6:XDCTXXGC
#126 Lv10 T02 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=847p(256c)+9o 1144ms
  r0:XGTGXSCX r1:DGCTCGSS r2:STCTCSSC r3:CXXDTXGT r4:GTDXDDTS r5:TTXGDSSC r6:XDGTXXGC
#127 Lv10 T03 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=827p(256c)+9o 536ms
  r0:XDCTXTSG r1:DTTDXTCX r2:SCTGCGSC r3:CSCTCSGT r4:GGCTTXTS r5:TGXGDSSC r6:XDGTXXGC
#128 Lv10 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=720p(256c)+9o 615ms
  r0:XSGXCSSG r1:DDCGXTCX r2:STTDXTSC r3:CCTDCGGT r4:GSCSCSTS r5:TGCTTXSC r6:XDGDDSGC
#129 Lv10 T05 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=843p(256c)+9o 1165ms
  r0:XSGTCCGG r1:DDTCDTCX r2:STTGSTSC r3:CTGDXGGT r4:GSGDCSTS r5:TGCSTXSC r6:XDGDDSGC
#130 Lv10 T06 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=770p(256c)+9o 696ms
  r0:GGSTCCGG r1:XSCCDTCX r2:STCGSTSC r3:CTSDXGGT r4:GSSDCSTS r5:TCTSTXSC r6:XDTDDSGC
#131 Lv10 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=697p(256c)+9o 742ms
  r0:GGSSTXGG r1:XSCTDTCX r2:STCGSTSC r3:CTSTXGGT r4:GSSCCSTS r5:TCTGTXSC r6:XDTSDSGC
#132 Lv10 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=743p(256c)+9o 455ms
  r0:SSXTTXGG r1:XCCTDTCX r2:SXCGSTSC r3:CSSTXGGT r4:GSSCCSTS r5:TCTGTXSC r6:XDTSDSGC
#133 Lv10 T09 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=683p(256c)+9o 617ms
  r0:SSXTXCGX r1:XCCTDDGG r2:SXCGSDCX r3:CSSTXGSC r4:GSSCCGGT r5:TCTGTXTC r6:XDTSDSGC
#134 Lv10 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=692p(256c)+9o 576ms
  r0:SXGTXCGX r1:SSDTDDGG r2:XCDGSDCX r3:CXCTXGSC r4:GSXSCGGT r5:TCTGTXTC r6:XDTSDSGC
#135 Lv10 T10 [power_draft] reply={"p":1,"r":0} -> pick 1 0 | tok=617p(256c)+9o 998ms
#136 Lv11 T01 [combat] reply={"t":0,"m":13} -> tmove 0 13 | tok=1013p(256c)+9o 721ms
  r0:XXTDDTDC r1:TDGDXTCD r2:STCSGGXD r3:GTDCXGGT r4:DGSGGSXD r5:XCDTCDXX r6:SXTDDXTX
#137 Lv11 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=750p(256c)+9o 829ms
  r0:XXCDGXSG r1:TDGTGSXC r2:STCSDSTC r3:GTDTXTXD r4:DGSSGTGT r5:XCDCXGXD r6:SXTTCSTX
#138 Lv11 T03 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=819p(256c)+9o 743ms
  r0:XXCDDCDG r1:TDGTTXXC r2:STCSGSTC r3:GTDTDSDD r4:DGSSXTST r5:XCDCXTTD r6:SXTTCSTX
#139 Lv11 T04 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=737p(256c)+9o 695ms
  r0:XXCSTCTG r1:TDGDCDTG r2:STCTDTDC r3:GTDSGSDD r4:DGSSDCGT r5:XCDCXTXT r6:SXTTCSCX
#140 Lv11 T05 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=760p(256c)+9o 651ms
  r0:XTCGDCTG r1:DCGSTCTG r2:SGCTCTDC r3:GXDSGSDD r4:DGSSDCGT r5:XCDCXTXT r6:SXTTCSCX
#141 Lv11 T06 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=705p(256c)+9o 607ms
  r0:XXCGDCXG r1:DDGSTCGG r2:SGCTCDTC r3:XTDSGSDD r4:DCSSDCGT r5:XCDCXTXT r6:SXTTCSCX
#142 Lv11 T06 [bounty_draft] reply={"p":1} -> pick 1 | tok=617p(256c)+5o 706ms
#143 Lv12 T01 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=902p(256c)+9o 878ms
  r0:SGSDCDCS r1:DTTSXCSS r2:SGCXXDGG r3:SCGXGXDS r4:CTCSTXXC r5:TTGTDCTC r6:XDCDGDGT
#144 Lv12 T02 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=909p(256c)+9o 669ms
  r0:SGSXGXDS r1:DTTSSCSS r2:SGCXDDGG r3:SCGDGDDS r4:CTCSTCXC r5:TTGTDCTC r6:XDCDGDGT
#145 Lv12 T03 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=830p(256c)+9o 833ms
  r0:SGSDCTDS r1:DTTXGXDS r2:SGCSSCSG r3:SCGXGDGS r4:CTCSTCXC r5:TTGTDCTC r6:XDCDGDGT
#146 Lv12 T04 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=813p(256c)+9o 603ms
  r0:SGSDCTDX r1:DTTXGXDT r2:SGCSSCGX r3:SCGXGDGX r4:CTCSTCXC r5:TTGTDCTC r6:XDCDGDGT
#147 Lv12 T05 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=783p(256c)+9o 536ms
  r0:SGSGDGDT r1:DTTDCTDX r2:SGCXGXGC r3:SCGSSCGX r4:CTCXGDCT r5:TTGSTCTC r6:XDCTGCGT
#148 Lv12 T06 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=907p(256c)+9o 991ms
  r0:SGSGXGXT r1:DTTDSGCX r2:SGCXDXDC r3:SCGSCGDX r4:CTCXSDGT r5:TTGSGGDC r6:XDCTGXGT
#149 Lv12 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=798p(256c)+9o 1213ms
  r0:SGSGXGCT r1:DTTDSSXX r2:SGCXDDCC r3:SCGSCGSX r4:CTCXSGXT r5:TTGSGXCC r6:XDCTGXGT
#150 Lv12 T08 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=810p(256c)+9o 856ms
  r0:SGSDDTDS r1:DTTGTCDT r2:SGCXSSXX r3:SCGSDCTC r4:CTCXGDCT r5:TTGSTGCC r6:XDCTCSGT
#151 Lv12 T09 [combat] reply={"m":0} -> move 0 | tok=889p(256c)+5o 640ms
  r0:SSGGXTDS r1:DGSGDTDT r2:STTDTCXX r3:SCCXDCTC r4:CTCXGDCT r5:TTGSTGCC r6:XDCTCSGT
#152 Lv12 T09 [bounty_draft] reply={"p":2} -> pick 2 | tok=609p(256c)+5o 652ms
#153 Lv13 T01 [combat] reply={"t":1,"m":14} -> tmove 1 14 | tok=989p(256c)+9o 899ms
  r0:DXSGGSSC r1:SCCTSCCD r2:DDCSCDDC r3:GDTTSDSD r4:XGXTXSXC r5:DCDDGGCC r6:XXCXXSGS
#154 Lv13 T02 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=933p(256c)+9o 1242ms
  r0:GCTGSGSC r1:DXSTCSXD r2:SCCSGSXS r3:DDCTSDST r4:GDTTXSXC r5:XGXDGGCD r6:DCDCXSGS
#155 Lv13 T03 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=850p(256c)+9o 676ms
  r0:GCTGGCDC r1:DXSTSSTD r2:SCCSCXDS r3:DDCTGGDT r4:GDTTXDSC r5:XGXDGGCD r6:DCDCXSGS
#156 Lv13 T04 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=907p(256c)+9o 636ms
  r0:GCCGDSDC r1:DXTTGCTD r2:SCCDCXDS r3:DDCDGGDT r4:GDTGXDSC r5:XGXDGGCD r6:DCDCXSGS
#157 Lv13 T05 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=918p(256c)+9o 642ms
  r0:GCCGDSSC r1:DXTTGCST r2:SCCDCXGS r3:DDCDGGST r4:GDTGXDSC r5:XGXDGGCD r6:DCDCXSGS
#158 Lv13 T06 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=818p(256c)+9o 787ms
  r0:GCCGDSTC r1:DXTTGCTT r2:SCCDCXDG r3:DDCDGGST r4:GDTGXDTC r5:XGXDGGCD r6:DCDCXSGS
#159 Lv13 T07 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=902p(256c)+9o 636ms
  r0:GCSTCCTC r1:DXCCDGTT r2:SCTXSSDG r3:DDCTGCST r4:GDTGTGTC r5:XGXTCDCD r6:DCDCDSGS
#160 Lv13 T08 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=901p(256c)+9o 498ms
  r0:GCXDDGSC r1:DXSTGSTT r2:SCTXDGTG r3:DDCTGCDT r4:GDTGTGTC r5:XGXTCDCD r6:DCDCDSGS
#161 Lv13 T09 [combat] reply={"m":0} -> move 0 | tok=852p(256c)+5o 598ms
  r0:GCXDDGCC r1:DXSTGSXT r2:SCTXDGCG r3:DDCTGCTD r4:GDTGTGSC r5:XGXTCDCD r6:DCDCDSGS
#162 Lv13 T10 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=833p(256c)+9o 860ms
  r0:GTDDTXSG r1:DCSTSXXT r2:SCTXDGCG r3:DDCTGCTD r4:GDTGTGSC r5:XGXTCDCD r6:DCDCDSGS
#163 Lv13 T11 [combat] reply={"t":2,"m":5} -> tmove 2 5 | tok=778p(256c)+9o 548ms
  r0:GTDDTXSG r1:DCSTSSXT r2:SCTDDTCG r3:DDCDCXTD r4:GDTTGXSC r5:XGXXCDCD r6:DCDCDSGS
#164 Lv13 T12 [combat] reply={"m":4} -> move 4 | tok=811p(256c)+5o 652ms
  r0:GGTXTXSG r1:CSGCSSXT r2:GTCTDTCG r3:SCSDCXTD r4:DCTDGXSC r5:GDCTCDCD r6:GCTCDSGS
#165 Lv13 T12 [bounty_draft] reply={"p":1} -> pick 1 | tok=616p(256c)+5o 543ms
#166 Lv14 T01 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=939p(256c)+9o 601ms
  r0:GCDCTTSD r1:CDTDXDTG r2:TGDGSXDT r3:SCDCCSTX r4:TTGXSCSX r5:TCSCDXXD r6:XXGDSTCT
#167 Lv14 T02 [combat] reply={"t":2,"m":6} -> tmove 2 6 | tok=948p(256c)+9o 704ms
  r0:GTXSTTSD r1:CCTCXDTG r2:TGCGSXDT r3:SCTCCSTX r4:TTGXSCSX r5:TCSCDXXD r6:XXGDSTCT
#168 Lv14 T03 [combat] reply={"t":2,"m":9} -> tmove 2 9 | tok=918p(256c)+9o 532ms
  r0:GXSDXTSD r1:CTXSTDTG r2:TCTCXXDT r3:SGTGSSTX r4:TTGXSCSX r5:TCSCDXXD r6:XXGDSTCT
#169 Lv14 T04 [combat] reply={"t":2,"m":3} -> tmove 2 3 | tok=849p(256c)+9o 1126ms
  r0:DTGXXDGS r1:GXSDTTSD r2:CXSSXDTG r3:TTXCSXDT r4:SCTXSSTX r5:TCSCDCSD r6:XXGDSTCT
#170 Lv14 T05 [combat] reply={"t":2,"m":9} -> tmove 2 9 | tok=921p(256c)+9o 522ms
  r0:TSSCDDGS r1:DTGDTTSD r2:GGSSXDTG r3:CDSCSXDT r4:SCTXSSTX r5:TCSCDCSD r6:XXGDSTCT
#171 Lv14 T06 [combat] reply={"t":2,"m":9} -> tmove 2 9 | tok=910p(256c)+9o 724ms
  r0:TCDTDDGS r1:DSSCDTSD r2:GGDSXDTG r3:CDSCSXDT r4:SCGXSSTX r5:TCTCDCSD r6:XXGDSTCT
#172 Lv14 T07 [combat] reply={"t":2,"m":9} -> tmove 2 9 | tok=954p(256c)+9o 533ms
  r0:TCDCCSGD r1:DSSTXCXS r2:GGDCDCGD r3:CDSSDDSG r4:SCGCSDDX r5:TCTCDCTD r6:XXGDSTCT
#173 Lv14 T08 [combat] reply={"t":2,"m":4} -> tmove 2 4 | tok=839p(256c)+9o 639ms
  r0:TCDCCSTD r1:DSSTDSGS r2:GGDCGCXD r3:CDSSCCGG r4:SCGCXDSX r5:TCTCSCTD r6:XXGDSTCT
#174 Lv14 T09 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=853p(256c)+9o 982ms
  r0:TCDCCSTD r1:DSSCDSGS r2:GGDDGCXD r3:CDSXSCGG r4:SCGCXDSX r5:TCTTSCTD r6:XXGDSTCT
#175 Lv14 T10 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=905p(256c)+9o 552ms
  r0:TCXSDGTD r1:DSDDGCGS r2:GGSCSTXD r3:CDSCSGTG r4:SCGGCSGX r5:TCTTSCTD r6:XXGDSTCT
#176 Lv14 T11 [combat] reply={"m":8} -> move 8 | tok=910p(256c)+5o 753ms
  r0:TCXSSGTD r1:DSDDCCGS r2:GGSCXTXD r3:CDSCGGTG r4:SCGGTCGX r5:TCTTDCTD r6:XXGDGTCT
#177 Lv14 T12 [combat] reply={"m":0} -> move 0 | tok=951p(256c)+5o 668ms
  r0:TCXCTGGT r1:DSDSGXTD r2:GGSDSGGS r3:CDSCXTXD r4:SCGGTCTX r5:TCTTDCTD r6:XXGDGTCT
#178 Lv14 T13 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=815p(256c)+9o 698ms
  r0:TCXCGCST r1:DSDSTTSD r2:GGSDSGXS r3:CDSCXSGD r4:SCGGTXTX r5:TCTTDGGD r6:XXGDGTXT
#179 Lv14 T14 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=760p(256c)+9o 610ms
  r0:TCGCGCDT r1:DSCDTTCD r2:GGXDSGSX r3:CDXCXSGD r4:SCGGTXTX r5:TCTTDGGD r6:XXGDGTXT
#180 Lv14 T15 [combat] reply={"t":1,"m":12} -> tmove 1 12 | tok=955p(256c)+9o 548ms
  r0:SXCDTXCC r1:TCSCTSXT r2:DSTCDXTD r3:CDCDDCDX r4:SCXDGCDD r5:TCXCTTCX r6:XXGDDGGD
#181 Lv14 T16 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=911p(256c)+9o 602ms
  r0:DDTSTXCC r1:SXCCTSXT r2:TCSCDXTD r3:DSTDDCDX r4:CDCDGCDD r5:SCXCTTCX r6:TCGDDGGD
#182 Lv14 T16 [bounty_draft] reply={"p":2} -> pick 2 | tok=616p(256c)+5o 1186ms
#183 Lv15 T01 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=788p(256c)+9o 1096ms
  r0:XTSGCXTS r1:DGCXDCTD r2:DSGSTTSX r3:XCXDDCSG r4:XTCCXGTX r5:DXSDGXCT r6:STXCSTCC
#184 Lv15 T02 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=801p(256c)+9o 822ms
  r0:GGDGCXTS r1:DTSXDCTD r2:DGCSTTSX r3:CSGDDCSG r4:XCXCXGTX r5:DTCSGXCT r6:STXCSTCC
#185 Lv15 T03 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=809p(256c)+9o 855ms
  r0:GXDSCXTS r1:DCSDDCTD r2:DTSXTTSX r3:CGCSDCSG r4:XSGDXGTX r5:DTXSGXCT r6:STXCSTCC
```

</details>
