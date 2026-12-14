# Game 10 · GUNSLINGER (DPS) — DEFEAT @ LV 7

- **Agent:** `GUNSLINGER` (DPS persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 7** (`defeat`, Level `7/15`, Stage `2`)
- **Final Hero:** LV `7` | HP `0/180` | SHD `0` | ATK `34` | Mult `1.3x`
- **Final Powers (2/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] FAN HAMMER` (T3 dynamite, 16g)
- **Bounties Picked (5):** `bandolier_charge`, `iron_sights`, `bandolier_charge`, `iron_sights`, `iron_sights`
- **Combat Telemetry:** `86` swaps | `22` extra turns | `1003` dmg dealt | `377` dmg taken
- **LLM Usage & Timing:** `92` decisions (`0` fallbacks) | Prompt `78,569` tok (Cached `35,840` tok, `45.6%`) | Completion `652` tok | Total `79,221` tok | `46.75s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 0` — (0,0-1,0) 3X ~18dmg | Dealt 18 dmg |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 7` — (5,6-6,6) 4T +TURN | +1 EXTRA TURN |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 9` — (3,4-3,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 4 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 50/68hp | `move 10` — (5,6-5,7) 4C +TURN | +1 EXTRA TURN |
| 5 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 50/68hp | `move 9` — (6,4-6,5) 3X ~18dmg | Dealt 18 dmg; Took 12 dmg |
| 6 | 1 | `combat` | 168/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 32/68hp | `tmove 0 4` — (2,4-3,4) 3X ~18dmg | Dealt 18 dmg |
| 7 | 1 | `combat` | 168/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 14/68hp | `move 2` — (3,4-3,5) 4C +TURN | +1 EXTRA TURN |
| 8 | 1 | `combat` | 168/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 14/68hp | `tmove 0 0` — (0,4-1,4) 3T | Took 10 dmg |
| 9 | 1 | `combat` | 158/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 14/68hp | `tmove 0 0` — (2,7-3,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 14 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 10 | 1 | `bounty_draft` | 158/180hp 18atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 2 (HP 158->180) |
| 11 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 1` — (3,2-3,3) 3X ~20dmg | Dealt 20 dmg; Took 11 dmg |
| 12 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 67/87hp | `move 8` — (6,3-6,4) 3S | Took 11 dmg |
| 13 | 2 | `combat` | 158/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 67/87hp | `move 4` — (3,6-4,6) 3S | (3,6-4,6) 3S |
| 14 | 2 | `combat` | 158/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 67/87hp | `move 0` — (0,4-1,4) 3X ~20dmg | Dealt 20 dmg |
| 15 | 2 | `combat` | 158/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 47/87hp | `move 0` — (2,1-2,2) 4T +TURN | +1 EXTRA TURN |
| 16 | 2 | `combat` | 158/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 47/87hp | `move 4` — (3,1-4,1) 4D +TURN | +1 EXTRA TURN |
| 17 | 2 | `combat` | 158/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 47/87hp | `move 0` — (2,4-2,5) 3T | (2,4-2,5) 3T |
| 18 | 2 | `combat` | 158/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 47/87hp | `tmove 0 0` — (1,3-2,3) 3S | Dealt 24 dmg |
| 19 | 2 | `combat` | 158/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 23/87hp | `move 0` — (3,3-3,4) 3S | (3,3-3,4) 3S |
| 20 | 2 | `combat` | 158/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 23/87hp | `move 2` — (3,4-4,4) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 23 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 21 | 2 | `bounty_draft` | 158/180hp 20atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 3 (HP 158->180) |
| 22 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 3` — (2,4-2,5) 3X ~24dmg | Dealt 24 dmg |
| 23 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 3` — (1,4-1,5) 4C +TURN | +1 EXTRA TURN |
| 24 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 3` — (3,2-4,2) 3S | Took 24 dmg |
| 25 | 3 | `combat` | 156/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `move 3` — (0,4-1,4) 5C +TURN | +1 EXTRA TURN |
| 26 | 3 | `combat` | 156/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `move 0` — (0,4-0,5) 3T | (0,4-0,5) 3T |
| 27 | 3 | `combat` | 156/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (2,2-2,3) 3C | (2,2-2,3) 3C |
| 28 | 3 | `combat` | 156/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 8` — (5,5-6,5) 3D | Took 11 dmg |
| 29 | 3 | `combat` | 145/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `move 8` — (3,3-4,3) 5C +TURN | +1 EXTRA TURN |
| 30 | 3 | `combat` | 145/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `move 2` — (3,2-4,2) 3D+4S +TURN | +1 EXTRA TURN |
| 31 | 3 | `combat` | 145/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 8` — (5,3-6,3) 3X ~24dmg | Dealt 24 dmg |
| 32 | 3 | `combat` | 145/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 29/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (1,3-1,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 29 dmg; KO'd DUST DRIFTER |
| 33 | 3 | `combat` | 145/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `move 1` — (2,5-2,6) 3S | (2,5-2,6) 3S |
| 34 | 3 | `combat` | 145/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (1,1-2,1) 3X ~24dmg | Dealt 24 dmg |
| 35 | 3 | `combat` | 145/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 53/77hp | `tmove 1 0` — (2,3-3,3) 3S | Took 27 dmg |
| 36 | 3 | `combat` | 118/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 53/77hp | `tmove 1 1` — (2,6-2,7) 4G +TURN +4gold | +1 EXTRA TURN |
| 37 | 3 | `combat` | 118/180hp 24atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 53/77hp | `tmove 1 0` — (0,7-1,7) 3S | (0,7-1,7) 3S |
| 38 | 3 | `combat` | 118/180hp 24atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 53/77hp | `tmove 1 4` — (5,4-6,4) 3S | Took 11 dmg |
| 39 | 3 | `combat` | 107/180hp 24atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 53/77hp | `tmove 1 0` — (2,4-3,4) 3D+3C | (2,4-3,4) 3D+3C |
| 40 | 3 | `combat` | 107/180hp 24atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 53/77hp | `move 8` — (4,5-5,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; +1 EXTRA TURN |
| 41 | 3 | `combat` | 107/180hp 24atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 7/77hp | `tmove 1 7` — (3,6-3,7) 3X ~24dmg | Dealt 7 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 42 | 3 | `bounty_draft` | 107/180hp 24atk · [0]SNAP SHOT(T1 5/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 4 (HP 107->152) |
| 43 | 4 | `combat` | 152/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 4` — (2,3-3,3) 3X ~26dmg | Dealt 26 dmg; Took 12 dmg |
| 44 | 4 | `combat` | 140/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 72/98hp · [1]DUST DRIFTER 81/81hp | `move 7` — (4,1-4,2) 4S +TURN | +1 EXTRA TURN |
| 45 | 4 | `combat` | 140/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 72/98hp · [1]DUST DRIFTER 81/81hp | `move 13` — (4,2-5,2) 5C +TURN | Cast SNAP SHOT; Dealt 56 dmg; +1 EXTRA TURN |
| 46 | 4 | `combat` | 140/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 16/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (2,2-2,3) 3X ~26dmg | Dealt 16 dmg; KO'd CATTLE RUSTLER; Took 11 dmg |
| 47 | 4 | `combat` | 129/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 2` — (0,7-1,7) 3X ~26dmg | Dealt 26 dmg |
| 48 | 4 | `combat` | 129/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 55/81hp | `tmove 1 8` — (5,3-5,4) 3D+3T | (5,3-5,4) 3D+3T |
| 49 | 4 | `combat` | 129/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 55/81hp | `move 4` — (2,0-2,1) 3S | (2,0-2,1) 3S |
| 50 | 4 | `combat` | 129/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 55/81hp | `move 0` — (0,5-0,6) 3C | (0,5-0,6) 3C |
| 51 | 4 | `combat` | 129/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 55/81hp | `tmove 1 0` — (0,5-0,6) 3X ~26dmg+3C | Dealt 26 dmg; Took 11 dmg |
| 52 | 4 | `combat` | 118/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 29/81hp | `tmove 1 1` — (0,3-1,3) 3X ~26dmg | Dealt 26 dmg |
| 53 | 4 | `combat` | 118/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 3/81hp | `tmove 1 0` — (0,3-0,4) 3X ~26dmg | Dealt 3 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 54 | 4 | `bounty_draft` | 118/180hp 26atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 5 (HP 118->154) |
| 55 | 5 | `combat` | 154/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 7` — [target 1] (4,5-4,6) 3X ~30dmg | Targeted [1] CATTLE RUSTLER; Dealt 30 dmg; Took 14 dmg |
| 56 | 5 | `combat` | 140/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 73/103hp | `tmove 1 0` — (0,1-0,2) 3X ~30dmg | Dealt 30 dmg |
| 57 | 5 | `combat` | 140/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 43/103hp | `tmove 1 0` — (2,2-2,3) 3S | (2,2-2,3) 3S |
| 58 | 5 | `combat` | 140/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 43/103hp | `tmove 1 5` — (3,5-3,6) 4D +TURN | +1 EXTRA TURN |
| 59 | 5 | `combat` | 140/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 43/103hp | `tmove 1 0` — (2,6-2,7) 3D | (2,6-2,7) 3D |
| 60 | 5 | `combat` | 140/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 43/103hp | `tmove 1 8` — (6,4-6,5) 3G +3gold | Took 14 dmg |
| 61 | 5 | `combat` | 126/180hp 30atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 43/103hp | `tmove 1 0` — (1,6-2,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 43 dmg; KO'd CATTLE RUSTLER |
| 62 | 5 | `combat` | 126/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 3` — (2,3-3,3) 4C +TURN | +1 EXTRA TURN |
| 63 | 5 | `combat` | 126/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 1` — (2,2-2,3) 4T +TURN | +1 EXTRA TURN |
| 64 | 5 | `combat` | 126/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 1` — (1,2-1,3) 4X ~44dmg +TURN | Dealt 44 dmg; +1 EXTRA TURN |
| 65 | 5 | `combat` | 126/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 97/141hp | `move 0` — (2,6-3,6) 3S | Dealt 36 dmg; +1 EXTRA TURN |
| 66 | 5 | `combat` | 126/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 61/141hp | `tmove 0 1` — (1,3-2,3) 3S | Took 22 dmg |
| 67 | 5 | `combat` | 104/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 61/141hp | `move 3` — (3,3-3,4) 3S | +1 EXTRA TURN |
| 68 | 5 | `combat` | 104/180hp 30atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 61/141hp | `move 0` — (0,4-0,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 61 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 69 | 5 | `power_draft` | 104/180hp 30atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 1` — Drafted FAN HAMMER (T3 dynamite) | Drafted FAN HAMMER (T3 dynamite); Started Lv 6 (HP 104->140) |
| 70 | 6 | `combat` | 140/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]FAN HAMMER(T3 0/16) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 8` — (4,7-5,7) 3X ~30dmg+3T | Dealt 30 dmg |
| 71 | 6 | `combat` | 140/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]FAN HAMMER(T3 0/16) | [0]*DUST OUTLAW 83/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 5` — (2,3-3,3) 3S | Took 54 dmg |
| 72 | 6 | `combat` | 86/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]FAN HAMMER(T3 0/16) | [0]*DUST OUTLAW 83/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 3` — (2,6-3,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 64 dmg |
| 73 | 6 | `combat` | 86/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]FAN HAMMER(T3 0/16) | [0]*DUST OUTLAW 19/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (1,0-1,1) 3C | Took 14 dmg |
| 74 | 6 | `combat` | 72/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]FAN HAMMER(T3 0/16) | [0]*DUST OUTLAW 19/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `move 4` — (1,0-1,1) 5S +TURN | +1 EXTRA TURN |
| 75 | 6 | `combat` | 72/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]FAN HAMMER(T3 0/16) | [0]*DUST OUTLAW 19/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (1,2-2,2) 3G +3gold | (1,2-2,2) 3G +3gold |
| 76 | 6 | `combat` | 72/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]FAN HAMMER(T3 0/16) | [0]*DUST OUTLAW 19/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (1,2-2,2) 3D +3dynamite | Took 14 dmg |
| 77 | 6 | `combat` | 58/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]FAN HAMMER(T3 3/16) | [0]*DUST OUTLAW 19/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (0,1-1,1) 4T +TURN | +1 EXTRA TURN |
| 78 | 6 | `combat` | 58/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]FAN HAMMER(T3 3/16) | [0]*DUST OUTLAW 19/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 3` — (0,5-0,6) 3D +3dynamite | Took 14 dmg |
| 79 | 6 | `combat` | 44/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]FAN HAMMER(T3 6/16) | [0]*DUST OUTLAW 19/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 3` — (2,1-2,2) 3D +3dynamite | (2,1-2,2) 3D +3dynamite |
| 80 | 6 | `combat` | 44/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]FAN HAMMER(T3 9/16) | [0]*DUST OUTLAW 19/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 2` — (0,4-1,4) 3X ~30dmg | Dealt 19 dmg; KO'd DUST OUTLAW |
| 81 | 6 | `combat` | 44/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]FAN HAMMER(T3 9/16) | [1]*DUST DRIFTER 90/90hp | `tmove 1 0` — (0,4-1,4) 3D +3dynamite | (0,4-1,4) 3D +3dynamite |
| 82 | 6 | `combat` | 44/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]FAN HAMMER(T3 12/16) | [1]*DUST DRIFTER 90/90hp | `tmove 1 3` — (3,0-4,0) 3X ~30dmg | Dealt 30 dmg |
| 83 | 6 | `combat` | 44/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]FAN HAMMER(T3 12/16) | [1]*DUST DRIFTER 60/90hp | `move 5` — (5,0-6,0) 3D +3dynamite | (5,0-6,0) 3D +3dynamite |
| 84 | 6 | `combat` | 44/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]FAN HAMMER(T3 15/16) | [1]*DUST DRIFTER 60/90hp | `move 8` — (4,2-5,2) 3C | Took 12 dmg |
| 85 | 6 | `combat` | 32/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]FAN HAMMER(T3 15/16) | [1]*DUST DRIFTER 60/90hp | `move 0` — (3,1-3,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 60 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 86 | 6 | `bounty_draft` | 32/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]FAN HAMMER(T3 15/16) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 7 (HP 32->68) |
| 87 | 7 | `combat` | 68/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]FAN HAMMER(T3 0/16) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 10` — (5,2-6,2) 3X ~34dmg | Dealt 34 dmg; Took 21 dmg |
| 88 | 7 | `combat` | 47/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]FAN HAMMER(T3 0/16) | [0]*RATTLER BANDIT 94/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 0` — (2,1-2,2) 3S | (2,1-2,2) 3S |
| 89 | 7 | `combat` | 47/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]FAN HAMMER(T3 0/16) | [0]*RATTLER BANDIT 94/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 0` — (2,2-3,2) 3X ~34dmg | Dealt 34 dmg |
| 90 | 7 | `combat` | 47/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]FAN HAMMER(T3 0/16) | [0]*RATTLER BANDIT 60/128hp (3/8) · [1]DUST OUTLAW 118/118hp (6/9) | `tmove 0 0` — (1,3-1,4) 3T | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 33 dmg |
| 91 | 7 | `combat` | 14/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]FAN HAMMER(T3 0/16) | [0]*RATTLER BANDIT 60/128hp (0/8) · [1]DUST OUTLAW 118/118hp (6/9) | `move 3` — (3,4-3,5) 3D +3dynamite | (3,4-3,5) 3D +3dynamite |
| 92 | 7 | `combat` | 14/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]FAN HAMMER(T3 3/16) | [0]*RATTLER BANDIT 60/128hp (3/8) · [1]DUST OUTLAW 118/118hp (6/9) | `tmove 0 3` — (4,2-5,2) 3D +3dynamite | Took 14 dmg; Defeated on Lv 7 |

<details>
<summary>Board States & Raw JSON Replies by Turn (92 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":0} -> move 0 | tok=816p(512c)+5o 486ms
  r0:GXXSGXXD r1:XDSSDDCG r2:GGCCSGCC r3:TCXDDGSD r4:SSCCXSTC r5:STXSTDDX r6:GCCGDTCT
#002 Lv01 T02 [combat] reply={"m":7} -> move 7 | tok=844p(512c)+5o 512ms
  r0:CCTSCGSD r1:GDSSGXXG r2:GGCCDDCC r3:TCXDSGCD r4:SSCCDGSC r5:STXSXSTX r6:GCCGTTCT
#003 Lv01 T03 [combat] reply={"m":9} -> move 9 | tok=917p(384c)+5o 493ms
  r0:CCGTXDCD r1:GDTDSTSD r2:GGCSCGXG r3:TCXCGXCC r4:SSCCSGCD r5:STXSDGSC r6:GCCGXSCX
#004 Lv01 T04 [combat] reply={"m":10} -> move 10 | tok=894p(384c)+5o 488ms
  r0:CCGTXSCD r1:GDTDSCSD r2:GGCSCTXG r3:TCXCXSCC r4:SSCCSDCD r5:STXSDTSC r6:GCCGXSCX
#005 Lv01 T05 [combat] reply={"m":9} -> move 9 | tok=863p(384c)+5o 512ms
  r0:CCGTXSTD r1:GDTDSCXD r2:GGCSCTSG r3:TCXCXSXC r4:SSCCSDCD r5:STXSDTSS r6:GCCGXSXX
#006 Lv01 T06 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=832p(384c)+9o 605ms
  r0:CCGXXCXG r1:GDTTXGTD r2:GGCGTSXD r3:TCXDXGSG r4:SSCDCGXC r5:STXTCTCD r6:GCCGSTSS
#007 Lv01 T07 [combat] reply={"m":2} -> move 2 | tok=769p(384c)+5o 488ms
  r0:TXGSGDXG r1:CCSXDTTD r2:GDTCCGXD r3:TCXDTCSG r4:SSCDCSXC r5:STXTCTCD r6:GCCGSTSS
#008 Lv01 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=771p(384c)+9o 573ms
  r0:TXGSTDXG r1:CCSXCTTD r2:GDTCXGXD r3:TCXDTTSG r4:SSCDGSXC r5:STXTDTCD r6:GCCGSTSS
#009 Lv01 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=773p(384c)+9o 492ms
  r0:TXGSDCXG r1:CCSXCTTG r2:GDTCXGXD r3:TCXDTTDG r4:SSCDGSSC r5:STXTDTCD r6:GCCGSTSS
#010 Lv01 T09 [bounty_draft] reply={"p":0} -> pick 0 | tok=688p(384c)+5o 487ms
#011 Lv02 T01 [combat] reply={"m":1} -> move 1 | tok=811p(384c)+5o 415ms
  r0:STGDXSCS r1:CDTCDXGC r2:CTCXTTGD r3:DSXDCCXX r4:GTGXXCDS r5:GGSCTTDX r6:SCDSGSSC
#012 Lv02 T02 [combat] reply={"m":8} -> move 8 | tok=851p(384c)+5o 499ms
  r0:STGSDGCS r1:CDTCDSGC r2:CTCXTTGD r3:DSDDCCXX r4:GTGCXCDS r5:GGSCTTDX r6:SCDSGSSC
#013 Lv02 T03 [combat] reply={"m":4} -> move 4 | tok=820p(384c)+5o 520ms
  r0:STGXTCGG r1:CDTSXTCT r2:CTCCDGGC r3:DSDXCSGS r4:GTGDTTSC r5:GGSCXCDD r6:SCDGTTDC
#014 Lv02 T04 [combat] reply={"m":0} -> move 0 | tok=855p(384c)+5o 478ms
  r0:STGXTXGD r1:CDTSXCXS r2:CTCCDTCT r3:DSDXCGGC r4:GTGDTTGC r5:GGSCXCDD r6:SCDGTTDC
#015 Lv02 T05 [combat] reply={"m":0} -> move 0 | tok=815p(384c)+5o 485ms
  r0:DTSXTGGD r1:STGSTCXS r2:CDTCDTCT r3:CTCXCGGC r4:DSDDTTGC r5:GTSCXCDD r6:SCDGTTDC
#016 Lv02 T06 [combat] reply={"m":4} -> move 4 | tok=817p(384c)+5o 483ms
  r0:DDSXTGGD r1:STGSTCXS r2:CXDCDTCT r3:CDCXCGGC r4:DSDDTTGC r5:GTSCXCDD r6:SCDGTTDC
#017 Lv02 T07 [combat] reply={"m":0} -> move 0 | tok=784p(384c)+5o 522ms
  r0:SCCXTGGD r1:DDSXTCXS r2:STGSDTCT r3:CXDCCGGC r4:CSCXTTGC r5:GTSCXCDD r6:SCDGTTDC
#018 Lv02 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=752p(384c)+9o 482ms
  r0:SCCXTDXG r1:DDSXSCXT r2:STGSTDCT r3:CXDCCGGS r4:CSCXTTGS r5:GTSCXCDT r6:SCDGTTDD
#019 Lv02 T09 [combat] reply={"m":0} -> move 0 | tok=781p(384c)+5o 512ms
  r0:SCSDCGXG r1:DDCTSCXT r2:STGGSDCT r3:CXDSCGGS r4:CSCXCTGS r5:GTSCXCDT r6:SCDGTTDD
#020 Lv02 T10 [combat] reply={"m":2} -> move 2 | tok=812p(384c)+5o 516ms
  r0:SCSCXDXG r1:DDSXXGXT r2:STCDSCCT r3:CXGTGDGS r4:CSDGSGGS r5:GTSXXTDT r6:SCDGTTDD
#021 Lv02 T10 [bounty_draft] reply={"p":2} -> pick 2 | tok=689p(384c)+5o 543ms
#022 Lv03 T01 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=872p(512c)+9o 640ms
  r0:XSXSXDSD r1:SSTCXCTD r2:DCTSCXGC r3:SCSDCSTC r4:XGTTDGGX r5:CSCTTDDT r6:TCSSCDSC
#023 Lv03 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=883p(512c)+9o 474ms
  r0:XSGXDCCD r1:SSXSCDSD r2:DCTCGCTC r3:SCTSSCGC r4:XGSDGSTX r5:CSCTCGGT r6:TCSSCDSC
#024 Lv03 T03 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=853p(384c)+9o 508ms
  r0:XSGXDDCD r1:SSXSDDSD r2:DCTCGCTC r3:SCTSSCGC r4:XGSDGSTX r5:CSCTCGGT r6:TCSSCDSC
#025 Lv03 T04 [combat] reply={"m":3} -> move 3 | tok=952p(384c)+5o 508ms
  r0:XSCCXCCD r1:SSGGCDSD r2:DCSCDCTC r3:SCTCGCGC r4:XGTDGSTX r5:CSCTCGGT r6:TCSSCDSC
#026 Lv03 T05 [combat] reply={"m":0} -> move 0 | tok=859p(384c)+5o 460ms
  r0:XSTTGTCD r1:SSGGXDSD r2:DCSCDCTC r3:SCTCGCGC r4:XGTDGSTX r5:CSCTCGGT r6:TCSSCDSC
#027 Lv03 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=951p(384c)+9o 412ms
  r0:TGCSCGCD r1:XGDGXDSD r2:SSCGDCTC r3:DSGCGCGC r4:SCSCGSTX r5:XCTDCGGT r6:TGTTCDSC
#028 Lv03 T07 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=887p(384c)+9o 510ms
  r0:GCGXSTCD r1:XGTCDGSD r2:SGSXGCTC r3:DSDSCCGC r4:SCCXGSTX r5:XCTDDGGT r6:TGTTXDSC
#029 Lv03 T08 [combat] reply={"m":8} -> move 8 | tok=958p(384c)+5o 482ms
  r0:GCGGCXCD r1:XGTDSTSD r2:SGSDDGTC r3:DSDCGCGC r4:SCCSCCTX r5:XCTXGSGT r6:TGTTXGSC
#030 Lv03 T09 [combat] reply={"m":2} -> move 2 | tok=890p(384c)+5o 502ms
  r0:GTXCTSCD r1:XCGGCXSD r2:SGTDSTTC r3:DGSDDGGC r4:SSDSGCTX r5:XCTXGSGT r6:TGTTXGSC
#031 Lv03 T10 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=929p(384c)+9o 514ms
  r0:SGSTSSCD r1:GXGCTXSD r2:XTTDCTTC r3:SCXCSGGC r4:DGDDGCTX r5:XCTXGSGT r6:TGXTXGSC
#032 Lv03 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=890p(384c)+9o 472ms
  r0:SGDCXTSD r1:GXSTGSCD r2:XTGGSXSC r3:SCTGDGGC r4:DGXTSCTX r5:XCDDGSGT r6:TGTTGGSC
#033 Lv03 T12 [combat] reply={"m":1} -> move 1 | tok=803p(384c)+5o 489ms
  r0:SGDGCCGD r1:GXSGXTSD r2:XTGXTSCC r3:SCTCSXSC r4:DGXTDGGX r5:XCDDSCTT r6:TGTTGSSC
#034 Lv03 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=777p(384c)+9o 427ms
  r0:SGDXCSGX r1:GXSSXCSD r2:XTXGTTXD r3:SCTCSXGC r4:DGXTDGGX r5:XCDDSCTT r6:TGTTGSSC
#035 Lv03 T14 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=741p(384c)+9o 685ms
  r0:DGSDCSGX r1:SCTXXCSD r2:GGDSTTXD r3:STSGSXGC r4:DCTCDGGX r5:XGXTSCTT r6:GCDDGSSC
#036 Lv03 T15 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=780p(384c)+9o 513ms
  r0:DGSTCGTS r1:SCSXTSGT r2:GGTDCCSG r3:STDGTTGS r4:DCTCDGGX r5:XGXTSCTT r6:GCDDGSSC
#037 Lv03 T16 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=789p(384c)+9o 481ms
  r0:DGSTCGDS r1:SCSXTSDT r2:GGTDCCGS r3:STDGTTSS r4:DCTCDGTX r5:XGXTSCTT r6:GCDDGSSC
#038 Lv03 T17 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=786p(384c)+9o 498ms
  r0:DGSSGSST r1:SCSTDCSG r2:GGTXCGXT r3:STDDTSTS r4:DCTGDGXX r5:XGXTSCTT r6:GCDDGSSC
#039 Lv03 T18 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=833p(384c)+9o 519ms
  r0:DGSSCCGT r1:SCSTGSSG r2:GGTXDCCT r3:STDDCGXS r4:DCTGTSST r5:XGXTDGST r6:GCDDGCTC
#040 Lv03 T19 [combat] reply={"m":8} -> move 8 | tok=934p(384c)+5o 453ms
  r0:DGGXDDXT r1:SCXTTGDG r2:GGSSTCXT r3:STSTDSGX r4:DCTXCGST r5:XGTGGSXT r6:GCXTTCTC
#041 Lv03 T20 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=927p(384c)+9o 515ms
  r0:DSTTGCST r1:SCXXSCXG r2:GGSTTGXT r3:STSSTCGX r4:DCTTDSST r5:XGTXCSXT r6:GCXTTCTC
#042 Lv03 T20 [bounty_draft] reply={"p":2} -> pick 2 | tok=691p(384c)+5o 491ms
#043 Lv04 T01 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=987p(384c)+9o 498ms
  r0:TGTXCSCS r1:TTSXDTCX r2:XXGDGDGT r3:TDSXGCCT r4:SSXCCTGS r5:DXTXDTCG r6:DDXDTSXT
#044 Lv04 T02 [combat] reply={"m":7} -> move 7 | tok=924p(384c)+5o 490ms
  r0:DCDXGTCS r1:TGCXGSCX r2:XXGSCTGT r3:TDSDGCCT r4:SSDCCTGS r5:DXSTDTCG r6:DDSDTSXT
#045 Lv04 T03 [combat] reply={"m":13} -> move 13 | tok=1043p(384c)+5o 419ms
  r0:DCSXGTCS r1:TGXXGSCX r2:XXCSCTGT r3:TDCDGCCT r4:SDDCCTGS r5:DXCTDTCG r6:DDGDTSXT
#046 Lv04 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=1070p(384c)+9o 476ms
  r0:DCDGTSTS r1:TGSXGTCX r2:XXGXCXCT r3:TDSSXCGT r4:SDXDSTGS r5:DXDTDSCG r6:DDGDTSXT
#047 Lv04 T05 [combat] reply={"m":2} -> move 2 | tok=898p(384c)+5o 492ms
  r0:CGTSDXXS r1:SXSGSTCX r2:SDSDCSCT r3:TTDGCCGT r4:TCSDSTGS r5:SGXTDSCG r6:DXGDTSXT
#048 Lv04 T06 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=868p(384c)+9o 489ms
  r0:CGTSDCDT r1:SXSGSTCS r2:SDSDCXCT r3:TTDGCXGT r4:TCSDTTGS r5:SGXTDSCG r6:DXGDTCXT
#049 Lv04 T07 [combat] reply={"m":4} -> move 4 | tok=895p(384c)+5o 499ms
  r0:GSSCDCDT r1:CSTTDTCS r2:SXCGSXCT r3:SDCCTXGT r4:TCTSSTGS r5:SGXTCSCG r6:DXGDCCXT
#050 Lv04 T08 [combat] reply={"m":0} -> move 0 | tok=866p(384c)+5o 512ms
  r0:GSGXDCDT r1:CXSCDTCS r2:XTCGSXCT r3:SDCCTXGT r4:TCTSSTGS r5:SGXTCSCG r6:DXGDCCXT
#051 Lv04 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=854p(384c)+9o 480ms
  r0:GSGXXCXT r1:CXSCDDCS r2:XTCGDTCT r3:SDCCSXDT r4:TCTSTXGS r5:SGXTSTGG r6:DXGDCSXT
#052 Lv04 T10 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=893p(384c)+9o 502ms
  r0:GSGSXXTS r1:CXSXDDCS r2:XTGCDDST r3:SDCDSTDD r4:TCTSTXGS r5:SGXTSTGG r6:DXGDCSXT
#053 Lv04 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=787p(384c)+9o 492ms
  r0:GSGXGCXX r1:CXSXXTTS r2:XTGSXCCS r3:SDCCGDTD r4:TCTDGTGD r5:SGXSSXGG r6:DXGDDCXT
#054 Lv04 T11 [bounty_draft] reply={"p":2} -> pick 2 | tok=682p(384c)+5o 530ms
#055 Lv05 T01 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=882p(384c)+9o 486ms
  r0:XXTTCDTT r1:GCCTCGDT r2:SSDSGGXD r3:DGTCSCXT r4:GDDXGXSS r5:GDXSTGDG r6:TCXCGGXC
#056 Lv05 T02 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=895p(384c)+9o 480ms
  r0:XXSTCDDT r1:GCXTCGXT r2:SSXSGGDD r3:DGTCSCTT r4:GDCDGSDS r5:GDDSTGDG r6:TCTCGGXC
#057 Lv05 T03 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=849p(384c)+9o 507ms
  r0:XCXTCDDT r1:DDCTCGXT r2:SSXSGGDD r3:XSTCSCTT r4:GCCDGSDS r5:SSDSTGDG r6:TCTCGGXC
#058 Lv05 T04 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=866p(384c)+9o 510ms
  r0:GDTTCCDT r1:XCXTCCXT r2:DDCXGXDD r3:XSTCSDTT r4:GCCDSGDS r5:SSDSTGDG r6:TCTCGCXC
#059 Lv05 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=837p(384c)+9o 482ms
  r0:GDTTCCST r1:XCXTCCTT r2:DDCXGXGD r3:XSTCSTDT r4:GCCDSGDS r5:SSDSTGXG r6:TCTCGCXC
#060 Lv05 T06 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=864p(384c)+9o 512ms
  r0:GDTTCDXG r1:XCXTCCGT r2:DDCXGCTT r3:XSTCSXCG r4:GCCDSGSS r5:SSDSTGXG r6:TCTCGCXC
#061 Lv05 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=882p(384c)+9o 484ms
  r0:GDTTCCSG r1:XCXTCSGT r2:DDCXGGTT r3:XSTCSDCG r4:GCCDSCSS r5:SSDSTCXG r6:TCTCCXXC
#062 Lv05 T08 [combat] reply={"m":3} -> move 3 | tok=949p(384c)+5o 492ms
  r0:GDTTDCXG r1:XCXTCGXG r2:DDCXCCST r3:XSTCSSTT r4:GCCDCDCG r5:SSDSTCXG r6:TCTCCXXC
#063 Lv05 T09 [combat] reply={"m":1} -> move 1 | tok=885p(384c)+5o 502ms
  r0:GDTXDSXG r1:XCTTDCXG r2:DDXTCGST r3:XSTXSSTT r4:GCCDCDCG r5:SSDSTCXG r6:TCTCCXXC
#064 Lv05 T10 [combat] reply={"m":1} -> move 1 | tok=895p(384c)+5o 581ms
  r0:GDGXDSXG r1:XCXTDCXG r2:DDGXCGST r3:XSSXSSTT r4:GCCDCDCG r5:SSDSTCXG r6:TCTCCXXC
#065 Lv05 T11 [combat] reply={"m":0} -> move 0 | tok=852p(384c)+5o 506ms
  r0:GDGTDSXG r1:XCTSDCXG r2:DDGXCGST r3:XSSXSSTT r4:GCCDCDCG r5:SSDSTCXG r6:TCTCCXXC
#066 Lv05 T12 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=822p(384c)+9o 491ms
  r0:GDGTSDSG r1:XCTSCXTG r2:DDGXSSXT r3:XSSXXGTT r4:GCCDGDCG r5:SSDSTCXG r6:TCTCCXXC
#067 Lv05 T13 [combat] reply={"m":3} -> move 3 | tok=813p(384c)+5o 516ms
  r0:GDGTSGCG r1:XCTDGCSG r2:DDGCGGTT r3:XSSTSDTT r4:GCCXCGCG r5:SSDDGDXG r6:TCTSTXXC
#068 Lv05 T14 [combat] reply={"m":0} -> move 0 | tok=853p(384c)+5o 535ms
  r0:DXCXSGCG r1:XDGTGCSG r2:DCTDGGTT r3:XDGCTDTT r4:GCCXCGCG r5:SSDDGDXG r6:TCTSTXXC
#069 Lv05 T14 [power_draft] reply={"p":1} -> pick 1 | tok=719p(384c)+5o 446ms
#070 Lv06 T01 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=935p(384c)+9o 508ms
  r0:XGTXGTTG r1:DDGSSDGC r2:CXDSTGCT r3:CSSTXTXT r4:DGGCCSGX r5:XGCTDXXT r6:XTDTTGCT
#071 Lv06 T02 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=922p(384c)+9o 506ms
  r0:TSSXGGTG r1:XGTSSTTS r2:CXGSTDGX r3:CSSTXGCS r4:DGGCCTXG r5:XGCTDSGC r6:XTDTTGCT
#072 Lv06 T03 [combat] reply={"m":3} -> move 3 | tok=884p(384c)+5o 472ms
  r0:TGDCCXTG r1:XCDSGTTS r2:CSTCXDGX r3:CCDTGGCS r4:DGGCCTXG r5:XXCTDSGC r6:XTDTTGCT
#073 Lv06 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=858p(384c)+9o 491ms
  r0:TGSCDSDG r1:XCXSCXTS r2:CSGCGTTX r3:CCTTXDCS r4:DGGCCTXG r5:XXCTDSGC r6:XTDTTGCT
#074 Lv06 T05 [combat] reply={"m":4} -> move 4 | tok=986p(384c)+5o 487ms
  r0:TSSCDSDG r1:SGSSCXTS r2:SSGCGTTX r3:TCTTXDCS r4:DGGCCTXG r5:XXCTDSGC r6:XTDTTGCT
#075 Lv06 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=851p(384c)+9o 516ms
  r0:TXDGDSDG r1:GGSCCXTS r2:SDGCGTTX r3:TCTTXDCS r4:DGGCCTXG r5:XXCTDSGC r6:XTDTTGCT
#076 Lv06 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=801p(384c)+9o 529ms
  r0:STXTDSDG r1:TXDCCXTS r2:SDSDGTTX r3:TCTSXDCS r4:DGGCCTXG r5:XXCTDSGC r6:XTDGTGCT
#077 Lv06 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=830p(384c)+9o 562ms
  r0:STSTDSDG r1:TCTTCXTS r2:SDSCGTTX r3:TCTSXDCS r4:DGGCCTXG r5:XXCTDSGC r6:XTDGTGCT
#078 Lv06 T09 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=865p(384c)+9o 504ms
  r0:GSXDDSDG r1:SCSTCXTS r2:SDSCGTTX r3:TCTSXDCS r4:DGGCCTXG r5:XXCTDSGC r6:XTDGTGCT
#079 Lv06 T10 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=848p(384c)+9o 494ms
  r0:GSDCDCSG r1:SCDTCXTS r2:SDXCGTTX r3:TCTSXDCS r4:DGGCCTXG r5:XXCTDSGC r6:XTDGTGCT
#080 Lv06 T11 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=896p(384c)+9o 497ms
  r0:GSSDXSSG r1:SCGTDXXS r2:SXDCGTSX r3:TCTSXDCS r4:DGGCCTXG r5:XXCTDSGC r6:XTDGTGCT
#081 Lv06 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=823p(384c)+9o 480ms
  r0:XGSDSDCD r1:CCGTDSCG r2:CXDCGTSX r3:TCTSXDCS r4:DGGCCTXG r5:XXCTDSGC r6:XTDGTGCT
#082 Lv06 T13 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=823p(384c)+9o 506ms
  r0:DGSCTCCD r1:TCGTSSCG r2:DXDCGTSX r3:XTTSXDCS r4:DGGCCTXG r5:XXCTDSGC r6:XTDGTGCT
#083 Lv06 T14 [combat] reply={"m":5} -> move 5 | tok=839p(384c)+5o 492ms
  r0:TSSCTCCD r1:CGSTSSCG r2:XCGCGTSX r3:DXDSXDCS r4:DGGCCTXG r5:SXCTDSGC r6:DTDGTGCT
#084 Lv06 T15 [combat] reply={"m":8} -> move 8 | tok=879p(384c)+5o 485ms
  r0:CTCTGTCD r1:DGTCTCCG r2:SCGCGTSX r3:TXDSXDCS r4:CGGCCTXG r5:XXCTDSGC r6:STDGTGCT
#085 Lv06 T16 [combat] reply={"m":0} -> move 0 | tok=788p(384c)+5o 512ms
  r0:CSXCCSTT r1:DTSGGDDT r2:SGTSXTGX r3:TXGCCDSS r4:CGDSXTXG r5:XXGTDSGC r6:STDGTGCT
#086 Lv06 T16 [bounty_draft] reply={"p":2} -> pick 2 | tok=713p(384c)+5o 483ms
#087 Lv07 T01 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=984p(384c)+9o 421ms
  r0:SXXDGGDS r1:XSGXDTTX r2:DXDSXGDG r3:TSCXCSCS r4:XDCCGGCX r5:DCTXXCDX r6:DCXSSTDC
#088 Lv07 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=892p(384c)+9o 466ms
  r0:SCXTSGCS r1:XTDSCTSX r2:DXSCGGXG r3:TSTDDSDS r4:XSDSCGTX r5:DDCXGDDX r6:DCTSSTDC
#089 Lv07 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=883p(384c)+9o 506ms
  r0:SDXCGGCS r1:XGXTSTSX r2:DGDSCGXG r3:TCXCGSDS r4:XTTSCGTX r5:DDCXGDDX r6:DCTSSTDC
#090 Lv07 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=887p(384c)+9o 487ms
  r0:SDCCGGDS r1:XGGTSTTX r2:DGSSCGCG r3:TCDCGSCS r4:XTTSCGSX r5:DDCXGDXX r6:DCTSSTTC
#091 Lv07 T05 [combat] reply={"m":3} -> move 3 | tok=938p(384c)+5o 515ms
  r0:SSCSDTSS r1:XDCSSGDX r2:DGGCTGCG r3:TGSCDSCS r4:XCDXGDSX r5:DDCCGDXX r6:DCTSSTTC
#092 Lv07 T06 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=875p(384c)+9o 499ms
  r0:SSGSDTSS r1:XDCCDGDX r2:DGSCSXCG r3:TGGSTTCS r4:XCDXGGSX r5:DDCCGGXX r6:DCTSSTTC
```

</details>
