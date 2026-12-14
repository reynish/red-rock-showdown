# Game 14 — DEFEAT @ LV 8

- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 8** (`defeat`, Level `8/15`, Stage `2`)
- **Final Hero:** LV `8` | HP `0/180` | SHD `0` | ATK `36` | Mult `1.45x`
- **Final Powers (2/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] DYNAMITE TOSS` (T2 dynamite, 11g)
- **Bounties Picked (6):** `bandolier_charge`, `iron_sights`, `bandolier_charge`, `iron_sights`, `bandolier_charge`, `iron_sights`
- **Combat Telemetry:** `92` swaps | `31` extra turns | `1321` dmg dealt | `368` dmg taken
- **LLM Usage & Timing:** `99` decisions (`0` fallbacks) | Prompt `73,120` tok (Cached `26,368` tok, `36.1%`) | Completion `783` tok | Total `73,903` tok | `70.43s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 10` — (4,5-5,5) 3X ~18dmg | Dealt 18 dmg |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `tmove 0 1` — (1,3-2,3) 5D+3C +TURN | Dealt 22 dmg; +1 EXTRA TURN |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 28/68hp | `tmove 0 2` — (3,3-4,3) 3X ~18dmg | Dealt 18 dmg |
| 4 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 10/68hp | `move 1` — (1,1-1,2) 4S +TURN | +1 EXTRA TURN |
| 5 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 10/68hp | `move 3` — (2,6-2,7) 3S | (2,6-2,7) 3S |
| 6 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 10/68hp | `tmove 0 0` — (0,5-1,5) 3G +3gold | (0,5-1,5) 3G +3gold |
| 7 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 10/68hp | `tmove 0 4` — (3,7-4,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 10 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 8 | 1 | `bounty_draft` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 2 (HP 180->180) |
| 9 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 3` — (4,2-4,3) 4T +TURN | +1 EXTRA TURN |
| 10 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 2` — (2,2-3,2) 3X ~20dmg | Dealt 20 dmg |
| 11 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 67/87hp | `move 0` — (0,2-1,2) 3T | (0,2-1,2) 3T |
| 12 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 67/87hp | `tmove 0 9` — (5,1-6,1) 4C +TURN | +1 EXTRA TURN |
| 13 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 67/87hp | `tmove 0 4` — (4,4-5,4) 3X ~20dmg | Dealt 20 dmg |
| 14 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 47/87hp | `tmove 0 0` — (3,4-3,5) 3X ~20dmg | Dealt 20 dmg |
| 15 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 27/87hp | `tmove 0 0` — (1,6-1,7) 3D | (1,6-1,7) 3D |
| 16 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 27/87hp | `tmove 0 5` — (5,3-6,3) 3D+3T | Took 11 dmg |
| 17 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 27/87hp | `move 1` — (1,2-1,3) 4C +TURN | +1 EXTRA TURN |
| 18 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 27/87hp | `tmove 0 6` — (4,4-4,5) 3S | (4,4-4,5) 3S |
| 19 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 27/87hp | `tmove 0 4` — (1,4-2,4) 3D+3C | Took 13 dmg |
| 20 | 2 | `combat` | 156/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 27/87hp | `tmove 0 0` — (0,2-1,2) 3G +3gold | (0,2-1,2) 3G +3gold |
| 21 | 2 | `combat` | 156/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 27/87hp | `tmove 0 0` — (0,6-1,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 27 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 22 | 2 | `bounty_draft` | 156/180hp 20atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 3 (HP 156->180) |
| 23 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 11` — (3,7-4,7) 5C +TURN | +1 EXTRA TURN |
| 24 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 7` — (3,1-4,1) 3X ~24dmg | Dealt 24 dmg; +1 EXTRA TURN |
| 25 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 11` — (4,1-5,1) 3D+4S +TURN | Cast SNAP SHOT; Dealt 46 dmg; +1 EXTRA TURN |
| 26 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 7/77hp · [1]DUST DRIFTER 77/77hp | `move 6` — (3,5-3,6) 3T | (3,5-3,6) 3T |
| 27 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 7/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (1,0-2,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 7 dmg; KO'd DUST DRIFTER |
| 28 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 3` — (5,2-5,3) 3X ~24dmg | Dealt 24 dmg |
| 29 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 53/77hp | `tmove 1 0` — (3,2-3,3) 3X ~24dmg | Dealt 24 dmg |
| 30 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 29/77hp | `tmove 1 1` — (2,3-3,3) 3D | (2,3-3,3) 3D |
| 31 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 29/77hp | `tmove 1 4` — (3,5-3,6) 3X ~24dmg | Dealt 24 dmg; Took 11 dmg |
| 32 | 3 | `combat` | 169/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 5/77hp | `tmove 1 0` — (0,1-1,1) 3X ~24dmg | Dealt 5 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 33 | 3 | `bounty_draft` | 169/180hp 24atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 4 (HP 169->180) |
| 34 | 4 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 6` — (1,5-1,6) 3X ~26dmg+3T | Dealt 26 dmg; +1 EXTRA TURN |
| 35 | 4 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 72/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (0,1-1,1) 4T +TURN | +1 EXTRA TURN |
| 36 | 4 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 72/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (1,6-1,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; Took 12 dmg |
| 37 | 4 | `combat` | 168/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 16/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (1,1-1,2) 3X ~26dmg | Dealt 16 dmg; KO'd CATTLE RUSTLER; Took 11 dmg |
| 38 | 4 | `combat` | 157/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 0` — (1,2-1,3) 3D | (1,2-1,3) 3D |
| 39 | 4 | `combat` | 157/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 5` — (3,3-3,4) 3D | Cast SNAP SHOT; Dealt 56 dmg; +1 EXTRA TURN |
| 40 | 4 | `combat` | 157/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 25/81hp | `tmove 1 3` — (4,2-5,2) 4T +TURN | +1 EXTRA TURN |
| 41 | 4 | `combat` | 157/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 25/81hp | `tmove 1 0` — (2,1-2,2) 3T | Took 11 dmg |
| 42 | 4 | `combat` | 146/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 25/81hp | `tmove 1 8` — (6,0-6,1) 3S | (6,0-6,1) 3S |
| 43 | 4 | `combat` | 146/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 25/81hp | `tmove 1 0` — (2,0-2,1) 3C | (2,0-2,1) 3C |
| 44 | 4 | `combat` | 146/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 25/81hp | `tmove 1 0` — (2,3-2,4) 3C | Took 11 dmg |
| 45 | 4 | `combat` | 135/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 25/81hp | `move 3` — (1,6-2,6) 4D +TURN | +1 EXTRA TURN |
| 46 | 4 | `combat` | 135/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 25/81hp | `tmove 1 8` — (4,2-4,3) 3S | (4,2-4,3) 3S |
| 47 | 4 | `combat` | 135/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 25/81hp | `tmove 1 1` — (1,6-1,7) 3S | (1,6-1,7) 3S |
| 48 | 4 | `combat` | 135/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 25/81hp | `tmove 1 0` — (2,4-2,5) 3G +3gold | Took 11 dmg |
| 49 | 4 | `combat` | 124/180hp 26atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 25/81hp | `tmove 1 0` — (2,3-2,4) 3S | +1 EXTRA TURN |
| 50 | 4 | `combat` | 124/180hp 26atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 25/81hp | `tmove 1 0` — (0,2-1,2) 5X ~49dmg +TURN | Dealt 25 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 51 | 4 | `bounty_draft` | 124/180hp 26atk · [0]SNAP SHOT(T1 4/6) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 5 (HP 124->160) |
| 52 | 5 | `combat` | 160/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 2` — [target 1] (2,4-2,5) 4D +TURN | Targeted [1] CATTLE RUSTLER; +1 EXTRA TURN |
| 53 | 5 | `combat` | 160/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 103/103hp | `tmove 1 14` — (4,2-5,2) 4T +TURN | +1 EXTRA TURN |
| 54 | 5 | `combat` | 160/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 103/103hp | `move 2` — (1,5-2,5) 4S +TURN | Dealt 36 dmg; +1 EXTRA TURN |
| 55 | 5 | `combat` | 160/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 67/103hp | `tmove 1 7` — (3,6-4,6) 5C +TURN | +1 EXTRA TURN |
| 56 | 5 | `combat` | 160/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 67/103hp | `tmove 1 2` — (1,5-1,6) 3X ~30dmg | Dealt 30 dmg; Took 14 dmg |
| 57 | 5 | `combat` | 146/180hp 30atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 37/103hp | `tmove 1 4` — (4,5-4,6) 3D | Cast SNAP SHOT; Dealt 37 dmg; KO'd CATTLE RUSTLER |
| 58 | 5 | `combat` | 146/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 0` — (0,1-1,1) 3C | (0,1-1,1) 3C |
| 59 | 5 | `combat` | 146/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 4` — (4,6-4,7) 3X ~30dmg | Dealt 30 dmg |
| 60 | 5 | `combat` | 146/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 111/141hp | `tmove 0 0` — (2,1-2,2) 3T | Took 21 dmg |
| 61 | 5 | `combat` | 125/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 111/141hp | `tmove 0 1` — (3,4-3,5) 3G +3gold | Took 15 dmg |
| 62 | 5 | `combat` | 110/180hp 30atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 111/141hp | `move 6` — (2,4-3,4) 4C +TURN | Dealt 36 dmg; +1 EXTRA TURN |
| 63 | 5 | `combat` | 110/180hp 30atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 75/141hp | `tmove 0 0` — (1,7-2,7) 3T | (1,7-2,7) 3T |
| 64 | 5 | `combat` | 110/180hp 30atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 75/141hp | `tmove 0 1` — (1,6-1,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 64 dmg |
| 65 | 5 | `combat` | 110/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 11/141hp | `tmove 0 4` — (2,4-2,5) 5D +TURN | +1 EXTRA TURN |
| 66 | 5 | `combat` | 110/180hp 30atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 11/141hp | `tmove 0 4` — (4,2-4,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 11 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 67 | 5 | `power_draft` | 110/180hp 30atk · [0]SNAP SHOT(T1 3/6) | (wave cleared) | `pick 1` — Drafted DYNAMITE TOSS (T2 dynamite) | Drafted DYNAMITE TOSS (T2 dynamite); Started Lv 6 (HP 110->146) |
| 68 | 6 | `combat` | 146/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 10` — (3,2-4,2) 5G +TURN +5gold | +1 EXTRA TURN |
| 69 | 6 | `combat` | 146/180hp 30atk · [0]SNAP SHOT(T1 5/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 2` — (2,5-3,5) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 64 dmg; +1 EXTRA TURN |
| 70 | 6 | `combat` | 146/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DUST OUTLAW 49/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 1` — (2,2-3,2) 3X ~30dmg | Cast SNAP SHOT; Dealt 49 dmg; KO'd DUST OUTLAW; Took 12 dmg |
| 71 | 6 | `combat` | 134/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [1]*DUST DRIFTER 90/90hp | `tmove 1 6` — (3,2-4,2) 4T +TURN | +1 EXTRA TURN |
| 72 | 6 | `combat` | 134/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [1]*DUST DRIFTER 90/90hp | `tmove 1 7` — (4,4-4,5) 3X ~30dmg | Dealt 30 dmg; Took 12 dmg |
| 73 | 6 | `combat` | 122/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [1]*DUST DRIFTER 60/90hp | `tmove 1 6` — (3,5-4,5) 3D +3dynamite | (3,5-4,5) 3D +3dynamite |
| 74 | 6 | `combat` | 122/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [1]*DUST DRIFTER 60/90hp | `tmove 1 1` — (0,2-1,2) 3X ~30dmg | Dealt 30 dmg; +1 EXTRA TURN |
| 75 | 6 | `combat` | 122/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [1]*DUST DRIFTER 30/90hp | `move 1` — (1,3-2,3) 3S | (1,3-2,3) 3S |
| 76 | 6 | `combat` | 122/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [1]*DUST DRIFTER 30/90hp | `move 2` — (2,1-3,1) 5D +TURN +5dynamite | +1 EXTRA TURN |
| 77 | 6 | `combat` | 122/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 8/11) | [1]*DUST DRIFTER 30/90hp | `tmove 1 7` — (5,2-6,2) 3D FIRE:DYNAMITE_TOSS | Cast DYNAMITE TOSS; Dealt 30 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 78 | 6 | `bounty_draft` | 122/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 7 (HP 122->167) |
| 79 | 7 | `combat` | 167/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 6` — (3,2-4,2) 5D +TURN +5dynamite | +1 EXTRA TURN |
| 80 | 7 | `combat` | 167/180hp 32atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 5/11) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 4` — (2,2-3,2) 5C +TURN | Dealt 51 dmg; +1 EXTRA TURN |
| 81 | 7 | `combat` | 167/180hp 32atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 8/11) | [0]*RATTLER BANDIT 77/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 0` — (0,1-1,1) 3X ~32dmg | Dealt 32 dmg |
| 82 | 7 | `combat` | 167/180hp 32atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 8/11) | [0]*RATTLER BANDIT 45/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 2` — (4,1-4,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 45 dmg; KO'd RATTLER BANDIT; Took 15 dmg |
| 83 | 7 | `combat` | 152/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 8/11) | [1]*DUST OUTLAW 118/118hp (3/9) | `tmove 1 7` — (3,0-3,1) 4S +TURN | +1 EXTRA TURN |
| 84 | 7 | `combat` | 152/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 8/11) | [1]*DUST OUTLAW 118/118hp (3/9) | `tmove 1 0` — (0,2-1,2) 3T | (0,2-1,2) 3T |
| 85 | 7 | `combat` | 152/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 8/11) | [1]*DUST OUTLAW 118/118hp (3/9) | `tmove 1 0` — (0,1-1,1) 3T | Took 15 dmg |
| 86 | 7 | `combat` | 137/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 8/11) | [1]*DUST OUTLAW 118/118hp (3/9) | `tmove 1 2` — (1,4-2,4) 3D FIRE:DYNAMITE_TOSS | Cast DYNAMITE TOSS; Dealt 90 dmg |
| 87 | 7 | `combat` | 137/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [1]*DUST OUTLAW 28/118hp (3/9) | `tmove 1 3` — (4,0-5,0) 3X ~32dmg | Dealt 28 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 88 | 7 | `bounty_draft` | 137/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 8 (HP 137->173) |
| 89 | 8 | `combat` | 173/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 4` — (2,2-3,2) 5G +TURN +5gold | +1 EXTRA TURN |
| 90 | 8 | `combat` | 173/180hp 36atk · [0]SNAP SHOT(T1 5/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 6` — (4,2-5,2) 3X ~36dmg | Dealt 36 dmg; Took 17 dmg |
| 91 | 8 | `combat` | 156/180hp 36atk · [0]SNAP SHOT(T1 5/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 104/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 0` — (2,6-2,7) 3X ~36dmg | Dealt 36 dmg; Enemy cast DYNAMITE KID: TNT TOSS, DUST OUTLAW: SIX-SHOOTER; Took 45 dmg |
| 92 | 8 | `combat` | 111/180hp 36atk · [0]SNAP SHOT(T1 5/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 68/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 6` — (5,6-5,7) 3D +3dynamite | Took 17 dmg |
| 93 | 8 | `combat` | 94/180hp 36atk · [0]SNAP SHOT(T1 5/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 68/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 1` — (1,2-2,2) 4C +TURN | +1 EXTRA TURN |
| 94 | 8 | `combat` | 94/180hp 36atk · [0]SNAP SHOT(T1 5/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 68/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 5` — (2,4-2,5) 4C +TURN | +1 EXTRA TURN |
| 95 | 8 | `combat` | 94/180hp 36atk · [0]SNAP SHOT(T1 5/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 68/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 5` — (1,4-2,4) 3X ~36dmg | Dealt 36 dmg; Took 41 dmg |
| 96 | 8 | `combat` | 53/180hp 36atk · [0]SNAP SHOT(T1 5/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 32/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 4` — (2,2-3,2) 3D +3dynamite | Took 17 dmg |
| 97 | 8 | `combat` | 36/180hp 36atk · [0]SNAP SHOT(T1 5/6), [1]DYNAMITE TOSS(T2 6/11) | [0]*DYNAMITE KID 32/140hp (5/8) · [1]DUST OUTLAW 124/124hp (5/9) | `tmove 0 0` — (0,1-0,2) 3D +3dynamite | (0,1-0,2) 3D +3dynamite |
| 98 | 8 | `combat` | 36/180hp 36atk · [0]SNAP SHOT(T1 5/6), [1]DYNAMITE TOSS(T2 9/11) | [0]*DYNAMITE KID 32/140hp (5/8) · [1]DUST OUTLAW 124/124hp (5/9) | `tmove 0 0` — (0,3-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 32 dmg; KO'd DYNAMITE KID; Took 16 dmg |
| 99 | 8 | `combat` | 20/180hp 36atk · [0]SNAP SHOT(T1 2/6), [1]DYNAMITE TOSS(T2 9/11) | [1]*DUST OUTLAW 124/124hp (5/9) | `tmove 1 7` — (4,5-5,5) 3S | Took 20 dmg; Defeated on Lv 8 |

<details>
<summary>Board States & Raw JSON Replies by Turn (99 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":10} -> move 10 | tok=806p(512c)+5o 991ms
  r0:CGCGTGDX r1:SXDDCSTS r2:GDTCDGGS r3:SXXDDTDG r4:GGDGTGXX r5:GTTSGXDT r6:TGDDCTSS
#002 Lv01 T02 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=754p(384c)+9o 577ms
  r0:XXTGTCSD r1:CGCDCGDX r2:SXDCDSTS r3:GDTDDGGS r4:SXXDTTDG r5:GTTSGGDT r6:TGDDCTSS
#003 Lv01 T03 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=674p(256c)+9o 1086ms
  r0:TSCTSCSD r1:CGTCCGDX r2:SXSGTSTS r3:GDCXDGGS r4:SXXGTTDG r5:GTTSGGDT r6:TGDDCTSS
#004 Lv01 T04 [combat] reply={"m":1} -> move 1 | tok=741p(256c)+5o 920ms
  r0:TCSCTCSD r1:CSGDTGDX r2:SGSDSSTS r3:GXSGDGGS r4:SDCGTTDG r5:GTTSGGDT r6:TGDDCTSS
#005 Lv01 T05 [combat] reply={"m":3} -> move 3 | tok=753p(256c)+5o 570ms
  r0:TCSCTCSD r1:CGDDTGDX r2:SGGDSSTS r3:GXSGDGGS r4:SDCGTTDG r5:GTTSGGDT r6:TGDDCTSS
#006 Lv01 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=709p(256c)+9o 761ms
  r0:TCSDGTGD r1:CGDSXGSX r2:SGGTSCXT r3:GXSCCGGS r4:SDCGXTXG r5:GTTSGGST r6:TGDDCTSS
#007 Lv01 T07 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=692p(256c)+9o 710ms
  r0:TSGDCSSD r1:TCSSXTSX r2:CGDTSCXT r3:SXSCCGGS r4:SDCGXTXG r5:GTTSGGST r6:TGDDCTSS
#008 Lv01 T07 [bounty_draft] reply={"p":0} -> pick 0 | tok=559p(256c)+5o 891ms
#009 Lv02 T01 [combat] reply={"m":3} -> move 3 | tok=780p(384c)+5o 477ms
  r0:CTXSSCDD r1:XSXGSGCT r2:CGDTCXGD r3:GDXTCDSX r4:TGTGXSCS r5:CDCTTDST r6:TCCGCCTG
#010 Lv02 T02 [combat] reply={"m":2} -> move 2 | tok=817p(384c)+5o 670ms
  r0:CTXDSCDD r1:XSXCSGCT r2:CGDDCXGD r3:GDXSCDSX r4:TGGSXSCS r5:CDCGTDST r6:TCCGCCTG
#011 Lv02 T03 [combat] reply={"m":0} -> move 0 | tok=754p(256c)+5o 848ms
  r0:CTTSSCDD r1:XTGTSGCT r2:CSDXCXGD r3:GGXDCDSX r4:TGSCXSCS r5:CDCDTDST r6:TCCSCCTG
#012 Lv02 T04 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=750p(256c)+9o 706ms
  r0:CCTDDSDD r1:XTGCSCCT r2:CSDSSGGD r3:GGXXCXSX r4:TGSDCDCS r5:CDCCXSST r6:TCSDTDTG
#013 Lv02 T05 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=688p(256c)+9o 633ms
  r0:XGCXDSDD r1:CCTDSCCT r2:XTGCSGGD r3:CSDSCXSX r4:GGXXCDCS r5:TGSDXSST r6:TDSDTDTG
#014 Lv02 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=657p(256c)+9o 605ms
  r0:CGCSTSDD r1:XGXGDCCT r2:XTDCSGGD r3:CSXXSXSX r4:GGDXCDCS r5:TGTDCSST r6:TDGCTDTG
#015 Lv02 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=670p(256c)+9o 692ms
  r0:CDXDXCCD r1:XGCSXSDT r2:XTXGTCCD r3:CSDCDGGX r4:GGDXCDCS r5:TGTDCSST r6:TDGCTDTG
#016 Lv02 T08 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=686p(256c)+9o 496ms
  r0:CDXDTCTG r1:XGCSDSCT r2:XTXGSSTD r3:CSDCXGGX r4:GGDXXDCS r5:TGTDTSST r6:TDGTDDTG
#017 Lv02 T09 [combat] reply={"m":1} -> move 1 | tok=723p(256c)+5o 661ms
  r0:CDCTSGTG r1:XGSCDCCT r2:XTCDGSTD r3:CSCSDSGX r4:GGDGSGCS r5:TGDCXDST r6:TDGXXSTG
#018 Lv02 T10 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=706p(256c)+9o 644ms
  r0:CDSTSGTG r1:XGDSDCCT r2:XTTDGSTD r3:CSTSDSGX r4:GGDGSGCS r5:TGDCXDST r6:TDGXXSTG
#019 Lv02 T11 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=668p(256c)+9o 666ms
  r0:DGDXDTDG r1:CTDDCXTT r2:XTGTDCCD r3:XDGSSXTX r4:CTCSDCCS r5:GGDCXDST r6:TSTXXSTG
#020 Lv02 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=652p(256c)+9o 619ms
  r0:DGGCDGCC r1:CTDXCCTG r2:XTGTDDTT r3:XDGSSXXD r4:CTCSDCCS r5:GGDCXDST r6:TSTXXSTG
#021 Lv02 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=640p(256c)+9o 674ms
  r0:DGDCXCGC r1:CTDXDGTG r2:XTCTDDTT r3:XDDSSXXD r4:CTCSDCCS r5:GGDCXDST r6:TSTXXSTG
#022 Lv02 T13 [bounty_draft] reply={"p":0} -> pick 0 | tok=557p(256c)+5o 560ms
#023 Lv03 T01 [combat] reply={"m":11} -> move 11 | tok=857p(384c)+5o 957ms
  r0:TDTSCGTX r1:GXSXCTXC r2:GXSXGSTC r3:DSGSGCCS r4:GXGCSGGC r5:SDSSCGGT r6:XGSTXSCS
#024 Lv03 T02 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=844p(384c)+9o 636ms
  r0:TDTSCXGS r1:GXSXCGTT r2:GXSXGTXS r3:DSGSGSTX r4:GXGCSGGS r5:SDSSCGGT r6:XGSTXSCS
#025 Lv03 T03 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=865p(256c)+9o 646ms
  r0:XDGSCXGS r1:GGSXCGTT r2:GDSXGTXS r3:DDGSGSTX r4:GSGCSGGS r5:SDSSCGGT r6:XGSTXSCS
#026 Lv03 T04 [combat] reply={"m":6} -> move 6 | tok=793p(256c)+5o 839ms
  r0:TGXGTCGD r1:GTTCTXGT r2:XCDSCGTS r3:GTGXCTXX r4:GGSXGSTS r5:DDGCCGGT r6:XGSTXSCS
#027 Lv03 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=742p(256c)+9o 735ms
  r0:TGSXGCXD r1:GGXGDXTT r2:XCDSSGCS r3:GTGXTXDX r4:GGSXGSTS r5:DDGCCGXT r6:XGSTXSCS
#028 Lv03 T06 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=653p(256c)+9o 574ms
  r0:TSTXGCXD r1:DGDGDXTT r2:SGXSSGCS r3:CCGXTXDX r4:TTSXGSTS r5:XSXCCGXT r6:XGSTXSCS
#029 Lv03 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=633p(256c)+9o 680ms
  r0:TSCSGCXD r1:DGXCDXTT r2:SGXDSGCS r3:CCTXTXDX r4:TTDGGSTS r5:XSXCCGXT r6:XGGTXSCS
#030 Lv03 T08 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=670p(256c)+9o 608ms
  r0:CXCTDSXD r1:TCSGGCTT r2:DGDCDXCS r3:SGSDSGDX r4:TTDTTXTS r5:XSXCCSXT r6:XGGTXSCS
#031 Lv03 T09 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=736p(256c)+9o 868ms
  r0:CXGCCDXD r1:TCCGXSTT r2:DGSTDCCS r3:SGSGGXDX r4:TTDCSGXS r5:XSXCCSXT r6:XGGTXSCS
#032 Lv03 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=728p(256c)+9o 694ms
  r0:XXSCGSTX r1:XTXTXSTD r2:TDCSXDST r3:SGCSDCXX r4:TTDGGDTS r5:XSXCSGST r6:XGGTXSCS
#033 Lv03 T10 [bounty_draft] reply={"p":1} -> pick 1 | tok=559p(256c)+5o 731ms
#034 Lv04 T01 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=816p(384c)+9o 540ms
  r0:TXTTCGXT r1:STCTTXTD r2:SXSCCGXG r3:CTCXDXTG r4:GSSXTDCT r5:DCGGXXCX r6:SXDCTDTG
#035 Lv04 T02 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=746p(256c)+9o 696ms
  r0:TXTTCGST r1:STCSDGGD r2:SXSTCXSG r3:CTCXDXTG r4:GSSXTDCT r5:DCGGXXCX r6:SXDCTDTG
#036 Lv04 T03 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=733p(256c)+9o 586ms
  r0:CDXTCGST r1:DXCSDGGD r2:XXSTCXSG r3:CTCXDXTG r4:GSSXTDCT r5:DCGGXXCX r6:SXDCTDTG
#037 Lv04 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=741p(256c)+9o 881ms
  r0:CSGXCGSD r1:DDXTDGDG r2:XXCDCXSX r3:CXSDDXTT r4:GTCTTDCT r5:DCGTGXCX r6:SXDCTDTG
#038 Lv04 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=733p(256c)+9o 551ms
  r0:CTGXCTSD r1:DXDTDCDG r2:XSCDCTSX r3:CSSDDGTT r4:GTCTTGCT r5:DCGTGDCX r6:SXDCTDTG
#039 Lv04 T06 [combat] reply={"m":5} -> move 5 | tok=750p(256c)+5o 552ms
  r0:CTDTDGSD r1:DXGDCTDG r2:XSTDGTSX r3:CSSXDGTT r4:GTCTTGCT r5:DCGTGDCX r6:SXDCTDTG
#040 Lv04 T07 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=665p(256c)+9o 849ms
  r0:CDTSXTCS r1:DTCCXXSD r2:XXCGCGDG r3:CSDXCTSX r4:GSTXXGCT r5:DTSTTDCX r6:SXDCTDTG
#041 Lv04 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=672p(256c)+9o 604ms
  r0:CGTGSTCS r1:DDTSXXSD r2:XTCCXGDG r3:CXCGCTSX r4:GSDXCGCT r5:DSSXXDCX r6:SXDCTDTG
#042 Lv04 T09 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=713p(256c)+9o 1017ms
  r0:CGTSDTCS r1:DDSGSTSD r2:XCDCXGDG r3:CXCGCTSX r4:GSDXCGCT r5:DSSXXDCX r6:SXDCTDTG
#043 Lv04 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=656p(256c)+9o 821ms
  r0:CDGSDTCS r1:CXTGSTSD r2:DCSCXGDG r3:XDDGCTSX r4:CGCXCGCT r5:GCSXXDCX r6:XXDCTDTG
#044 Lv04 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=626p(256c)+9o 698ms
  r0:DTGSDTCS r1:SDTGSTSD r2:TGSCXGDG r3:XXDGCTSX r4:CGCXCGCT r5:GCSXXDCX r6:XXDCTDTG
#045 Lv04 T12 [combat] reply={"m":3} -> move 3 | tok=810p(256c)+5o 740ms
  r0:DTTCCGCS r1:SDGCDDSD r2:TGTTGDDG r3:XXSCDCSX r4:CGCSSGCT r5:GCSGXDCX r6:XXDCTDTG
#046 Lv04 T13 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=739p(256c)+9o 866ms
  r0:DTTCSGXX r1:SDGCCGCS r2:TGTTGDSG r3:XXSCDCSX r4:CGCSSGCT r5:GCSGXDCX r6:XXDCTDTG
#047 Lv04 T14 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=680p(256c)+9o 650ms
  r0:DCGGSGXX r1:STXDCGCS r2:TDXTGDSG r3:XGCSDCSX r4:CXDCSGCT r5:GCSCXDCX r6:XXDTTDTG
#048 Lv04 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=646p(256c)+9o 1208ms
  r0:DCGTSGCX r1:STXCCGSC r2:TDXSGDSG r3:XGSGDCXX r4:CXDDSGCT r5:GCSTXDCX r6:XXDTTDTG
#049 Lv04 T16 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=643p(256c)+9o 717ms
  r0:DCGSDXCX r1:STXCDSSC r2:TDXSTTSG r3:XGSGSTXX r4:CXDDSDCT r5:GCSTXGCX r6:XXDTTGTG
#050 Lv04 T17 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=786p(256c)+9o 554ms
  r0:DCXDTSCX r1:STGXXCSC r2:TDXSTXSG r3:XGXCCSXX r4:CXSGDTCT r5:GCSTXGCX r6:XXDTTGTG
#051 Lv04 T17 [bounty_draft] reply={"p":0} -> pick 0 | tok=550p(256c)+5o 500ms
#052 Lv05 T01 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=810p(256c)+9o 676ms
  r0:CCGSCXCT r1:XTTDDXSG r2:GTTCSDCX r3:SXDSDCSC r4:CGTTDGCD r5:XTCTTSDX r6:TTCXDSXT
#053 Lv05 T02 [combat] reply={"t":1,"m":14} -> tmove 1 14 | tok=873p(256c)+9o 802ms
  r0:CCGSSXCT r1:XTTDTXSG r2:GTTCSSCX r3:SXDSTCSC r4:CGTTCGCD r5:XTCTTSDX r6:TTCXDSXT
#054 Lv05 T03 [combat] reply={"m":2} -> move 2 | tok=763p(256c)+5o 753ms
  r0:CXCDDXCT r1:XCGSSXSG r2:GTTDTSCX r3:STTCSCSC r4:CXDSTGCD r5:XGCTCSDX r6:TTCXDSXT
#055 Lv05 T04 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=724p(256c)+9o 588ms
  r0:CXCTGXST r1:XCGCDXCG r2:GTTDTSCX r3:STTCSCSC r4:CXDSTGCD r5:XGCTCSDX r6:TTCXDSXT
#056 Lv05 T05 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=691p(256c)+9o 755ms
  r0:CXCTGGTX r1:XCGCGCXT r2:GTTDDXSG r3:STTCTXTX r4:CXDSTGSD r5:XGCTCSDX r6:TTCXDSXT
#057 Lv05 T06 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=715p(256c)+9o 711ms
  r0:CXCTGCST r1:XCGCGXTX r2:GTTDDXCT r3:STTCTGSG r4:CXDSTDTX r5:XGCTCCDD r6:TTCXDTDT
#058 Lv05 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=627p(256c)+9o 525ms
  r0:CXCTXXGG r1:XCGCGDCX r2:GTTDSCGT r3:STTCXXDG r4:CXDSDXTX r5:XGCTTGSD r6:TTCXDTST
#059 Lv05 T08 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=662p(256c)+9o 1009ms
  r0:XCDCTCSS r1:XXGTXXCX r2:GTTCGDGT r3:STTDSCDG r4:CXDCXXTX r5:XGCSDXSD r6:TTCXDGST
#060 Lv05 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=659p(256c)+9o 769ms
  r0:XCTCDGXS r1:XXDGTCSX r2:GTDCXXCT r3:STTDGDGG r4:CXTCSCDT r5:XGCSDXSD r6:TTCXDGST
#061 Lv05 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=675p(256c)+9o 530ms
  r0:SCSCDGXS r1:GCSGTCSX r2:CXGCXXCT r3:GDTDGDGG r4:STSDSCDT r5:CXGSDXSD r6:XGSXDGST
#062 Lv05 T11 [combat] reply={"m":6} -> move 6 | tok=810p(256c)+5o 733ms
  r0:SCSSTTXT r1:GCSCTXXS r2:CXGGCGSX r3:GDTCXCCT r4:STSDSXDT r5:CXGSDCSD r6:XGSSTGST
#063 Lv05 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=707p(256c)+9o 570ms
  r0:SCSXCDSG r1:GCSSTDGT r2:CXGCTTXS r3:GDTGXGST r4:STSDSXDT r5:CXGSDCSD r6:XGSSTGST
#064 Lv05 T13 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=690p(256c)+9o 608ms
  r0:SCTCTDGX r1:GCSXCDGS r2:CXSSTTDG r3:GDGCTGSG r4:STTGXXSD r5:CXGDDCGD r6:XGSSTGXT
#065 Lv05 T14 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=711p(256c)+9o 728ms
  r0:SCTCCDGX r1:GCSXTDSS r2:CXSSDTDD r3:GDGCCGSX r4:STTGXXSD r5:CXGDDCGD r6:XGSSTGXT
#066 Lv05 T15 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=682p(256c)+9o 654ms
  r0:SCTCCGGT r1:GCSXTCGX r2:CXSSTXDS r3:GDGCCGDX r4:STTGXXGD r5:CXGDDCCD r6:XGSSTGXT
#067 Lv05 T15 [power_draft] reply={"p":1} -> pick 1 | tok=588p(256c)+5o 857ms
#068 Lv06 T01 [combat] reply={"m":10} -> move 10 | tok=995p(256c)+5o 577ms
  r0:SXTGCXSG r1:GGXTXCGX r2:CTCSGGDD r3:GGXGGSGG r4:GDGGSXTG r5:DCXDDXCC r6:CCGXXCSS
#069 Lv06 T02 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=820p(256c)+9o 564ms
  r0:GTSSCXSG r1:SXTGCCGX r2:GGXTXGDD r3:CTCSGSGG r4:GDXGSXTG r5:DCXDDXCC r6:CCGXXCSS
#070 Lv06 T03 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=789p(256c)+9o 485ms
  r0:GGDSDXCX r1:SXTGSXSG r2:GGXTTCGX r3:CTCSXSDD r4:GDXGSXTG r5:DCXDDXCC r6:CCGXXCSS
#071 Lv06 T04 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=827p(256c)+9o 514ms
  r0:SXCTCDCD r1:SXXSDSCX r2:GGXGSXSG r3:CTDTTXGX r4:GDTSXCDD r5:DCCGSSTG r6:CCGDDXSS
#072 Lv06 T05 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=816p(256c)+9o 613ms
  r0:STDXCDCD r1:SXCTCSCX r2:GXXSDXSG r3:CGXGSXGX r4:GDDSXCDD r5:DCCGSSTG r6:CCGDDXSS
#073 Lv06 T06 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=881p(256c)+9o 535ms
  r0:SDDXXCDD r1:SCCTCTCX r2:GDXSDGSG r3:CTGGSDGX r4:GDDSCSDD r5:DCCGSSTG r6:CCGDDXSS
#074 Lv06 T07 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=745p(256c)+9o 1092ms
  r0:SSXSCTGD r1:SCDXXGDD r2:GDCTCTCX r3:CTXSDSSG r4:GDDSCCGX r5:DCCGSTTG r6:CCGDDXSS
#075 Lv06 T08 [combat] reply={"m":1} -> move 1 | tok=765p(256c)+5o 456ms
  r0:GDXGDTGD r1:SCDSCGDD r2:GDCTCTCX r3:CTXSDSSG r4:GDDSCCGX r5:DCCGSTTG r6:CCGDDXSS
#076 Lv06 T09 [combat] reply={"m":2} -> move 2 | tok=790p(256c)+5o 556ms
  r0:XDCGDTGD r1:GDXXCGDD r2:SCDDCTCX r3:GDCGDSSG r4:CTXTCCGX r5:GDDGSTTG r6:DCGDDXSS
#077 Lv06 T10 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=785p(256c)+9o 777ms
  r0:XSTDDTGD r1:GGCGCGDD r2:SGXXCTCX r3:GCCGDSSG r4:CTXTCCGX r5:GDDGSTTG r6:DCGDDXSS
#078 Lv06 T10 [bounty_draft] reply={"p":0} -> pick 0 | tok=589p(256c)+5o 866ms
#079 Lv07 T01 [combat] reply={"m":6} -> move 6 | tok=886p(256c)+5o 652ms
  r0:XCGDGSDT r1:TDCSCSTT r2:XCCGGTCG r3:SGDCGXDX r4:DDGSCCTG r5:SSDSCDGT r6:CXDGDDXT
#080 Lv07 T02 [combat] reply={"m":4} -> move 4 | tok=897p(256c)+5o 790ms
  r0:SCTXSSDT r1:XCCDGSTT r2:TDCSCTCG r3:XCGCGXDX r4:SGCSCCTG r5:SSCSCDGT r6:CXGGDDXT
#081 Lv07 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=825p(256c)+9o 1194ms
  r0:SXDTSTDT r1:XSXCSSTT r2:TCGSGTCG r3:XDTDGXDX r4:SGCXCCTG r5:SSGSCDGT r6:CXGGDDXT
#082 Lv07 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=731p(256c)+9o 914ms
  r0:XCXCXCTD r1:SSDTSGDT r2:TCGCSSCG r3:XDTSGTDX r4:SGXDGXTG r5:SSGSCDGT r6:CXGGDDXT
#083 Lv07 T05 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=790p(256c)+9o 1035ms
  r0:STCTXCTD r1:XTTCSGDT r2:SCSTSSCG r3:TSXCGTDX r4:SCTSGXTG r5:SSGSCDGT r6:CXTGDDXT
#084 Lv07 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=729p(256c)+9o 607ms
  r0:STCTXCTD r1:CTTCSGDT r2:GCSTSSCG r3:XTXCGTDX r4:SCTSGXTG r5:XSGSCDGT r6:CXTGDDXT
#085 Lv07 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=682p(256c)+9o 969ms
  r0:DTDXGCTD r1:SSCDCGDT r2:GTSTDSCG r3:XTXCGTDX r4:SCTSGXTG r5:XSGSCDGT r6:CXTGDDXT
#086 Lv07 T08 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=797p(256c)+9o 688ms
  r0:XTGXGCTD r1:DGDDCGDT r2:SGCTDSCG r3:GSSCGTDX r4:SCTSGXTG r5:XSGSCDGT r6:CXTGDDXT
#087 Lv07 T09 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=704p(256c)+9o 562ms
  r0:SDTGDCTD r1:DTGXDSST r2:XSCTCGCG r3:XXSCGTDX r4:DCTSGXTG r5:XSGSCDGT r6:CXTGDDXT
#088 Lv07 T09 [bounty_draft] reply={"p":1} -> pick 1 | tok=579p(256c)+5o 765ms
#089 Lv08 T01 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=875p(256c)+9o 532ms
  r0:TTGSTSDT r1:DTGSSCGD r2:GGCTDXCX r3:XDGCDDSC r4:XCSXXDCD r5:GSXCGCTC r6:TTCDDCDG
#090 Lv08 T02 [combat] reply={"m":6} -> move 6 | tok=852p(256c)+5o 668ms
  r0:DGDTDSDT r1:TTSSTCGD r2:DTCTDXCX r3:XDCCDDSC r4:XCSXXDCD r5:GSXCGCTC r6:TTCDDCDG
#091 Lv08 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=802p(256c)+9o 752ms
  r0:DCXGSSDT r1:TXCGSCGD r2:DGSCXXCX r3:XTSSDDSC r4:XDCTDDCD r5:GSSCGCTC r6:TTCDDCDG
#092 Lv08 T04 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=784p(256c)+9o 468ms
  r0:DCDCXDTD r1:TXXCTCGX r2:DGCGCTDS r3:XTSGXSGD r4:XDCCSCST r5:GSSTDDTD r6:TTCCGCCG
#093 Lv08 T05 [combat] reply={"m":1} -> move 1 | tok=800p(256c)+5o 514ms
  r0:DGGTCDXD r1:TCDCCDTX r2:DGCGTCGS r3:XTSGCTDD r4:XDCCXSGT r5:GSSTSCST r6:TTCCGCCG
#094 Lv08 T06 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=858p(256c)+9o 718ms
  r0:DCDDCDXD r1:TGGTCDTX r2:DGDGTCGS r3:XTSGCTDD r4:XDCCXSGT r5:GSSTSCST r6:TTCCGCCG
#095 Lv08 T07 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=881p(256c)+9o 549ms
  r0:DCDDXDXD r1:TGGTXDTX r2:DGDGTTGS r3:XTSGXTDD r4:XDCCXSGT r5:GSSTSCST r6:TTCCGCCG
#096 Lv08 T08 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=858p(256c)+9o 884ms
  r0:DTCCSDXD r1:TCDTCDTX r2:DGDTCTGS r3:XTSDDTDD r4:XDCCTSGT r5:GSSTSCST r6:TTCCGCCG
#097 Lv08 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=820p(256c)+9o 642ms
  r0:DDGXCSXD r1:TTDTXDTX r2:DGDCSTGS r3:XTSTXTDD r4:XDTTSSGT r5:GSSDSCST r6:TTCGGCCG
#098 Lv08 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=784p(256c)+9o 917ms
  r0:XXTGDCXD r1:DGGXXDTX r2:DGSCSTGS r3:XTSTXTDD r4:XDTTSSGT r5:GSSDSCST r6:TTCGGCCG
#099 Lv08 T11 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=776p(256c)+9o 550ms
  r0:XCCTGCXD r1:DTGGDDTX r2:DGSCSTGS r3:XTSTXTDD r4:XDTTSSGT r5:GSSDSCST r6:TTCGGCCG
```

</details>
