# Game 01 · GUNSLINGER (DPS) — DEFEAT @ LV 9

- **Agent:** `GUNSLINGER` (DPS persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 9** (`defeat`, Level `9/15`, Stage `2`)
- **Final Hero:** LV `9` | HP `0/180` | SHD `0` | ATK `42` | Mult `1.3x`
- **Final Powers (2/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] DYNAMITE TOSS` (T2 dynamite, 11g)
- **Bounties Picked (7):** `iron_sights`, `bandolier_charge`, `iron_sights`, `iron_sights`, `iron_sights`, `iron_sights`, `bandolier_charge`
- **Combat Telemetry:** `95` swaps | `22` extra turns | `1591` dmg dealt | `428` dmg taken
- **LLM Usage & Timing:** `103` decisions (`0` fallbacks) | Prompt `88,850` tok (Cached `40,320` tok, `45.4%`) | Completion `739` tok | Total `89,589` tok | `49.93s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 3` — (1,0-1,1) 3X ~18dmg | Dealt 18 dmg |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 13` — (3,6-4,6) 5C +TURN | +1 EXTRA TURN |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `tmove 0 4` — (2,2-3,2) 3D | (2,2-3,2) 3D |
| 4 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 50/68hp | `move 0` — (2,5-2,6) 3D | (2,5-2,6) 3D |
| 5 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 50/68hp | `move 4` — (2,3-3,3) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; +1 EXTRA TURN |
| 6 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 20/68hp | `tmove 0 2` — (1,3-1,4) 3T | Took 10 dmg |
| 7 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 20/68hp | `move 0` — (0,5-0,6) 3T | (0,5-0,6) 3T |
| 8 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 20/68hp | `move 5` — (3,4-4,4) 4S +TURN | +1 EXTRA TURN |
| 9 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 20/68hp | `tmove 0 0` — (0,5-0,6) 3X ~18dmg | Dealt 18 dmg |
| 10 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 2/68hp | `tmove 0 0` — (0,7-1,7) 3G +3gold | Dealt 2 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 11 | 1 | `bounty_draft` | 170/180hp 18atk · [0]SNAP SHOT(T1 7/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 2 (HP 170->180) |
| 12 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 6` — (3,6-4,6) 5X ~42dmg +TURN | Dealt 42 dmg; +1 EXTRA TURN |
| 13 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 45/87hp | `move 2` — (2,1-3,1) 3X ~22dmg | Dealt 22 dmg |
| 14 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 23/87hp | `tmove 0 3` — (2,4-2,5) 3D | Took 13 dmg |
| 15 | 2 | `combat` | 167/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 23/87hp | `tmove 0 0` — (0,2-1,2) 3C | (0,2-1,2) 3C |
| 16 | 2 | `combat` | 167/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 23/87hp | `move 0` — (0,4-0,5) 3D | (0,4-0,5) 3D |
| 17 | 2 | `combat` | 167/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 23/87hp | `tmove 0 1` — (2,2-3,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 23 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 18 | 2 | `bounty_draft` | 167/180hp 22atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 3 (HP 167->180) |
| 19 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,4-1,4) 3D | (0,4-1,4) 3D |
| 20 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 2` — (2,2-2,3) 3S | Took 27 dmg |
| 21 | 3 | `combat` | 153/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 10` — (5,5-5,6) 3G +3gold | +1 EXTRA TURN |
| 22 | 3 | `combat` | 153/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 7` — (4,6-4,7) 3X ~24dmg | Dealt 24 dmg; Took 11 dmg |
| 23 | 3 | `combat` | 142/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `move 0` — (0,0-1,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; Took 19 dmg |
| 24 | 3 | `combat` | 123/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 7/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (1,7-2,7) 3D | (1,7-2,7) 3D |
| 25 | 3 | `combat` | 123/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 7/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 5` — (5,6-5,7) 3D | (5,6-5,7) 3D |
| 26 | 3 | `combat` | 123/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 7/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 5` — (5,3-6,3) 3G +3gold | (5,3-6,3) 3G +3gold |
| 27 | 3 | `combat` | 123/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 7/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 1` — (2,2-2,3) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 7 dmg; KO'd DUST DRIFTER; +1 EXTRA TURN |
| 28 | 3 | `combat` | 123/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 77/77hp | `move 2` — (0,2-1,2) 4C +TURN | +1 EXTRA TURN |
| 29 | 3 | `combat` | 123/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 77/77hp | `move 7` — (3,2-4,2) 5X ~46dmg +TURN | Dealt 46 dmg; +1 EXTRA TURN |
| 30 | 3 | `combat` | 123/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 31/77hp | `move 4` — (1,3-2,3) 3D+4G +TURN +4gold | Dealt 29 dmg; +1 EXTRA TURN |
| 31 | 3 | `combat` | 123/180hp 24atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 2/77hp | `tmove 1 0` — (0,3-0,4) 3X ~24dmg | Dealt 2 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 32 | 3 | `bounty_draft` | 123/180hp 24atk · [0]SNAP SHOT(T1 5/6) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 4 (HP 123->159) |
| 33 | 4 | `combat` | 159/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `move 12` — (4,5-4,6) 5T +TURN | +1 EXTRA TURN |
| 34 | 4 | `combat` | 159/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 4` — (2,2-2,3) 3X ~28dmg | Dealt 28 dmg; Took 12 dmg |
| 35 | 4 | `combat` | 147/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 70/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 8` — (5,6-5,7) 3D | (5,6-5,7) 3D |
| 36 | 4 | `combat` | 147/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 70/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 5` — (3,3-4,3) 3D | (3,3-4,3) 3D |
| 37 | 4 | `combat` | 147/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 70/98hp · [1]DUST DRIFTER 81/81hp | `move 0` — (0,6-1,6) 3G +3gold | (0,6-1,6) 3G +3gold |
| 38 | 4 | `combat` | 147/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 70/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (1,2-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 53 dmg; Took 14 dmg |
| 39 | 4 | `combat` | 133/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 17/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (2,0-2,1) 4C +TURN | +1 EXTRA TURN |
| 40 | 4 | `combat` | 133/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 17/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (5,3-6,3) 4T +TURN | +1 EXTRA TURN |
| 41 | 4 | `combat` | 133/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 17/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (1,4-1,5) 3X ~28dmg | Dealt 17 dmg; KO'd CATTLE RUSTLER; Took 11 dmg |
| 42 | 4 | `combat` | 122/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 81/81hp | `move 0` — (0,1-1,1) 3S | (0,1-1,1) 3S |
| 43 | 4 | `combat` | 122/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 0` — (1,6-2,6) 3T | (1,6-2,6) 3T |
| 44 | 4 | `combat` | 122/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 1` — (4,6-5,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 53 dmg; Took 11 dmg |
| 45 | 4 | `combat` | 111/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 28/81hp | `move 11` — (4,4-5,4) 3X ~28dmg | Dealt 28 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 46 | 4 | `bounty_draft` | 111/180hp 28atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 5 (HP 111->147) |
| 47 | 5 | `combat` | 147/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 8` — (5,2-6,2) 3S | (5,2-6,2) 3S |
| 48 | 5 | `combat` | 147/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 0` — [target 1] (0,2-1,2) 3S | Targeted [1] CATTLE RUSTLER; Took 14 dmg |
| 49 | 5 | `combat` | 133/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 103/103hp | `tmove 1 12` — (6,2-6,3) 3D | +1 EXTRA TURN |
| 50 | 5 | `combat` | 133/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 103/103hp | `tmove 1 0` — (0,4-1,4) 3D | (0,4-1,4) 3D |
| 51 | 5 | `combat` | 133/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 103/103hp | `move 4` — (3,3-4,3) 4D +TURN | Dealt 73 dmg; +1 EXTRA TURN |
| 52 | 5 | `combat` | 133/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 30/103hp | `tmove 1 5` — (3,6-4,6) 3D | Took 14 dmg |
| 53 | 5 | `combat` | 119/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 30/103hp | `tmove 1 3` — (2,6-2,7) 3S | (2,6-2,7) 3S |
| 54 | 5 | `combat` | 119/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 30/103hp | `tmove 1 5` — (3,4-4,4) 3X ~32dmg | Dealt 30 dmg; KO'd CATTLE RUSTLER |
| 55 | 5 | `combat` | 119/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 5` — (3,3-3,4) 3X ~32dmg+3S | Dealt 32 dmg |
| 56 | 5 | `combat` | 119/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 109/141hp | `move 4` — (3,2-3,3) 4T +TURN | Dealt 51 dmg; +1 EXTRA TURN |
| 57 | 5 | `combat` | 119/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 58/141hp | `move 0` — (0,2-0,3) 3D | (0,2-0,3) 3D |
| 58 | 5 | `combat` | 119/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 58/141hp | `tmove 0 0` — (0,6-1,6) 3C | Dealt 58 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 59 | 5 | `power_draft` | 119/180hp 32atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Drafted DYNAMITE TOSS (T2 dynamite) | Drafted DYNAMITE TOSS (T2 dynamite); Started Lv 6 (HP 119->155) |
| 60 | 6 | `combat` | 155/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 3` — (1,1-2,1) 3D+3T +3dynamite | (1,1-2,1) 3D+3T +3dynamite |
| 61 | 6 | `combat` | 155/180hp 32atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DUST OUTLAW 113/113hp (4/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 6` — (3,4-4,4) 3X ~32dmg | Dealt 32 dmg |
| 62 | 6 | `combat` | 155/180hp 32atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DUST OUTLAW 81/113hp (7/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (1,1-2,1) 3T | Took 14 dmg |
| 63 | 6 | `combat` | 141/180hp 32atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DUST OUTLAW 81/113hp (7/9) · [1]DUST DRIFTER 90/90hp | `move 0` — (1,0-1,1) 3S | (1,0-1,1) 3S |
| 64 | 6 | `combat` | 141/180hp 32atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DUST OUTLAW 81/113hp (7/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 1` — (1,3-1,4) 3D +3dynamite | Cast SNAP SHOT; Dealt 61 dmg |
| 65 | 6 | `combat` | 141/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 6/11) | [0]*DUST OUTLAW 20/113hp (7/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 1` — (3,1-4,1) 3S | Took 14 dmg |
| 66 | 6 | `combat` | 127/180hp 32atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 6/11) | [0]*DUST OUTLAW 20/113hp (7/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (2,2-3,2) 3D +3dynamite | (2,2-3,2) 3D +3dynamite |
| 67 | 6 | `combat` | 127/180hp 32atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 9/11) | [0]*DUST OUTLAW 20/113hp (7/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (2,1-2,2) 3T | Cast SNAP SHOT; Dealt 20 dmg; KO'd DUST OUTLAW; Took 12 dmg |
| 68 | 6 | `combat` | 115/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 9/11) | [1]*DUST DRIFTER 90/90hp | `move 5` — (2,1-3,1) 4D +TURN FIRE:DYNAMITE_TOSS | Cast DYNAMITE TOSS; Dealt 90 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 69 | 6 | `bounty_draft` | 115/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 2/11) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 7 (HP 115->151) |
| 70 | 7 | `combat` | 151/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 7` — (5,6-5,7) 5D +TURN +5dynamite | +1 EXTRA TURN |
| 71 | 7 | `combat` | 151/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 5/11) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 0` — (2,1-3,1) 3X ~36dmg | Dealt 36 dmg; Took 15 dmg |
| 72 | 7 | `combat` | 136/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 8/11) | [0]*RATTLER BANDIT 92/128hp (0/8) · [1]DUST OUTLAW 118/118hp (4/9) | `tmove 0 1` — (2,2-3,2) 4S +TURN | +1 EXTRA TURN |
| 73 | 7 | `combat` | 136/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 8/11) | [0]*RATTLER BANDIT 92/128hp (0/8) · [1]DUST OUTLAW 118/118hp (4/9) | `tmove 0 1` — (2,2-3,2) 3X ~36dmg | Cast SNAP SHOT; Dealt 92 dmg; KO'd RATTLER BANDIT; Took 15 dmg |
| 74 | 7 | `combat` | 121/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 8/11) | [1]*DUST OUTLAW 118/118hp (4/9) | `move 0` — (0,2-1,2) 3D FIRE:DYNAMITE_TOSS | Cast DYNAMITE TOSS; Dealt 81 dmg |
| 75 | 7 | `combat` | 121/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [1]*DUST OUTLAW 37/118hp (7/9) | `move 10` — (6,3-6,4) 3T | (6,3-6,4) 3T |
| 76 | 7 | `combat` | 121/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [1]*DUST OUTLAW 37/118hp (7/9) | `move 0` — (0,2-1,2) 4D +TURN +4dynamite | +1 EXTRA TURN |
| 77 | 7 | `combat` | 121/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 4/11) | [1]*DUST OUTLAW 37/118hp (7/9) | `move 0` — (0,6-1,6) 3D +3dynamite | (0,6-1,6) 3D +3dynamite |
| 78 | 7 | `combat` | 121/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 7/11) | [1]*DUST OUTLAW 37/118hp (7/9) | `tmove 1 0` — (0,6-0,7) 3C | (0,6-0,7) 3C |
| 79 | 7 | `combat` | 121/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 7/11) | [1]*DUST OUTLAW 37/118hp (7/9) | `tmove 1 3` — (2,4-3,4) 3X ~36dmg | Dealt 36 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 35 dmg |
| 80 | 7 | `combat` | 86/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 7/11) | [1]*DUST OUTLAW 1/118hp (0/9) | `tmove 1 2` — (1,2-1,3) 3X ~36dmg | Dealt 1 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 81 | 7 | `bounty_draft` | 86/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 7/11) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 8 (HP 86->122) |
| 82 | 8 | `combat` | 122/180hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (0,1-0,2) 3X ~40dmg | Dealt 40 dmg; Took 17 dmg |
| 83 | 8 | `combat` | 105/180hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 100/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 0` — (1,4-1,5) 3D +3dynamite | (1,4-1,5) 3D +3dynamite |
| 84 | 8 | `combat` | 105/180hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 100/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (0,3-1,3) 3X ~40dmg | Dealt 40 dmg |
| 85 | 8 | `combat` | 105/180hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 60/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 0` — (0,5-0,6) 3T | Dealt 48 dmg |
| 86 | 8 | `combat` | 105/180hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 12/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 6` — (4,5-5,5) 3D +3dynamite | (4,5-5,5) 3D +3dynamite |
| 87 | 8 | `combat` | 105/180hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 6/11) | [0]*DYNAMITE KID 12/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 1` — (2,0-2,1) 3S | +1 EXTRA TURN |
| 88 | 8 | `combat` | 105/180hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 6/11) | [0]*DYNAMITE KID 12/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 1` — (2,4-3,4) 3S | Took 17 dmg |
| 89 | 8 | `combat` | 88/180hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 9/11) | [0]*DYNAMITE KID 12/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 0` — (0,2-0,3) 3X ~40dmg | Dealt 12 dmg; KO'd DYNAMITE KID |
| 90 | 8 | `combat` | 88/180hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 9/11) | [1]*DUST OUTLAW 124/124hp (6/9) | `tmove 1 1` — (2,4-3,4) 3T | (2,4-3,4) 3T |
| 91 | 8 | `combat` | 88/180hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 9/11) | [1]*DUST OUTLAW 124/124hp (6/9) | `tmove 1 1` — (2,4-2,5) 3S | Took 16 dmg |
| 92 | 8 | `combat` | 72/180hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 9/11) | [1]*DUST OUTLAW 124/124hp (6/9) | `tmove 1 1` — (2,2-2,3) 3C | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 36 dmg |
| 93 | 8 | `combat` | 36/180hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 9/11) | [1]*DUST OUTLAW 124/124hp (7/9) | `move 7` — (3,2-4,2) 3D FIRE:DYNAMITE_TOSS | Cast DYNAMITE TOSS; Dealt 124 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 94 | 8 | `bounty_draft` | 36/180hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 1/11) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 9 (HP 36->81) |
| 95 | 9 | `combat` | 81/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 1` — (0,6-0,7) 3X ~42dmg | Dealt 42 dmg; Took 17 dmg |
| 96 | 9 | `combat` | 64/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 104/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 15` — (3,6-3,7) 3S | Took 17 dmg |
| 97 | 9 | `combat` | 47/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 104/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 0` — (0,0-0,1) 3D +3dynamite | Took 26 dmg |
| 98 | 9 | `combat` | 21/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 104/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 5` — (2,6-3,6) 3X ~42dmg | Dealt 42 dmg |
| 99 | 9 | `combat` | 21/180hp 42atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 62/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 5` — (3,1-3,2) 4S +TURN | +1 EXTRA TURN |
| 100 | 9 | `combat` | 21/180hp 42atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 62/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 6` — (4,0-4,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 62 dmg; KO'd DYNAMITE KID; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 101 | 9 | `combat` | 3/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [1]*RATTLER BANDIT 140/140hp (0/8) | `move 3` — (2,4-3,4) 4D +TURN +4dynamite | +1 EXTRA TURN |
| 102 | 9 | `combat` | 3/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 7/11) | [1]*RATTLER BANDIT 140/140hp (0/8) | `tmove 1 1` — (2,4-2,5) 4T +TURN | +1 EXTRA TURN |
| 103 | 9 | `combat` | 3/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 7/11) | [1]*RATTLER BANDIT 140/140hp (0/8) | `tmove 1 9` — (5,0-5,1) 3D +3dynamite | Took 3 dmg; Defeated on Lv 9 |

<details>
<summary>Board States & Raw JSON Replies by Turn (103 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":3} -> move 3 | tok=832p(512c)+5o 450ms
  r0:GSXTDTSD r1:XTTDCDCT r2:SXDGGDCS r3:SXCTSTSD r4:GDSCGTCG r5:SDGDXCSC r6:CSTCCTXS
#002 Lv01 T02 [combat] reply={"m":13} -> move 13 | tok=952p(512c)+5o 573ms
  r0:GDXDGDSD r1:TGTGCTCT r2:STDTDCCS r3:SSCDCCSD r4:GDSTSTCG r5:SDGCGDSC r6:CSTDXDXS
#003 Lv01 T03 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=835p(512c)+9o 520ms
  r0:GDXDCGTD r1:TGTGGDCT r2:STDTCTDS r3:SSCDDCTD r4:GDSTSTXG r5:SDGCGDGC r6:CSTDXDXS
#004 Lv01 T04 [combat] reply={"m":0} -> move 0 | tok=780p(384c)+5o 496ms
  r0:GSTXCDTD r1:TDGTSDCT r2:SGXDGTDS r3:SSCGCCTD r4:GDSTSTXG r5:SDGCGDGC r6:CSTDXDXS
#005 Lv01 T05 [combat] reply={"m":4} -> move 4 | tok=819p(384c)+5o 487ms
  r0:TXSXTSXG r1:GSTTDXTD r2:TDGDGGTC r3:SGXGTCSD r4:GDCTSTXG r5:SDGCGDGC r6:CSTDXDXS
#006 Lv01 T06 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=859p(384c)+9o 496ms
  r0:TXTTSGXG r1:GSSXTSTD r2:TDTTDXTC r3:SGXDTCSD r4:GDCTSTXG r5:SDGCGDGC r6:CSTDXDXS
#007 Lv01 T07 [combat] reply={"m":0} -> move 0 | tok=811p(384c)+5o 448ms
  r0:TGDCDTXG r1:GXTTDXTD r2:TDTSGGTC r3:SGXTTSSD r4:GDCDSTXG r5:SDGCGDGC r6:CSTDXDXS
#008 Lv01 T08 [combat] reply={"m":5} -> move 5 | tok=815p(384c)+5o 420ms
  r0:TGXTSXXG r1:GXDCDXDD r2:TDTTDGDC r3:SGXSGSSD r4:GDCDSTXG r5:SDGCGDGC r6:CSTDXDXS
#009 Lv01 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=845p(384c)+9o 518ms
  r0:TGXCCSXG r1:GXDTSXXD r2:TDTCDXDC r3:SGXTDGDD r4:GDCDGTXG r5:SDGCGDGC r6:CSTDXDXS
#010 Lv01 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=873p(384c)+9o 470ms
  r0:TGXCTGGS r1:GXDTCDSG r2:TDTCXDXD r3:SGXTCTDC r4:GDCDSTXG r5:SDGCDDGC r6:CSTDXDXS
#011 Lv01 T10 [bounty_draft] reply={"p":2} -> pick 2 | tok=683p(384c)+5o 497ms
#012 Lv02 T01 [combat] reply={"m":6} -> move 6 | tok=892p(512c)+5o 483ms
  r0:XXCCDCCS r1:GTTCDCCG r2:DSXXGTXD r3:CXGDGXXC r4:TCTSXXCG r5:GXCDCDXD r6:XSTSTDXD
#013 Lv02 T02 [combat] reply={"m":2} -> move 2 | tok=847p(384c)+5o 411ms
  r0:XXCCXDCS r1:GTTCDCXG r2:DSXXDCDD r3:CXGDGTCC r4:TCTSGXCG r5:GXCDCDXD r6:XSTSTDCD
#014 Lv02 T03 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=828p(384c)+9o 417ms
  r0:XTGSSXCS r1:GXCCGCXG r2:DTTCDCDD r3:CSGDGTCC r4:TCTSGXCG r5:GXCDCDXD r6:XSTSTDCD
#015 Lv02 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=765p(384c)+9o 467ms
  r0:XTGCCDTS r1:GXCSTDSS r2:DTTCSXSG r3:CSGDCTTC r4:TCTSSXXG r5:GXCDCDTD r6:XSTSTDCD
#016 Lv02 T05 [combat] reply={"m":0} -> move 0 | tok=766p(384c)+5o 397ms
  r0:XTDDXDTD r1:GXGSTDST r2:DTTCSXGT r3:CSGDCTTC r4:TCTSSXXG r5:GXCDCDTD r6:XSTSTDCD
#017 Lv02 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=742p(384c)+9o 506ms
  r0:XTGXDXDX r1:GXGSTDSX r2:DTTCSXGC r3:CSGDCTTC r4:TCTSSXXG r5:GXCDCDTD r6:XSTSTDCD
#018 Lv02 T06 [bounty_draft] reply={"p":0} -> pick 0 | tok=691p(384c)+5o 398ms
#019 Lv03 T01 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=792p(512c)+9o 496ms
  r0:GXGXDTGT r1:XCCDTDCT r2:SSGSGSXD r3:XXDSDGCG r4:TTGCTGTX r5:CCSXSXGD r6:TDSGTSTS
#020 Lv03 T02 [combat] reply={"m":2} -> move 2 | tok=809p(512c)+5o 507ms
  r0:GXGGSTCT r1:XCCXTTGT r2:SSGSGSXD r3:XXDSDGCG r4:TTGCTGTX r5:CCSXSXGD r6:TDSGTSTS
#021 Lv03 T03 [combat] reply={"m":10} -> move 10 | tok=915p(384c)+5o 489ms
  r0:GCXGSTCT r1:CGGXTTGT r2:XCCGGSXD r3:DSDSDGCG r4:TTGCTGTX r5:CCSXSXGD r6:TDSGTSTS
#022 Lv03 T04 [combat] reply={"m":7} -> move 7 | tok=891p(384c)+5o 478ms
  r0:GCXGSGST r1:CGGXSXCT r2:XCCGTCGD r3:DSDSGSXG r4:TTGCDDCX r5:CCSXSSXD r6:TDSGTSTS
#023 Lv03 T05 [combat] reply={"m":0} -> move 0 | tok=898p(384c)+5o 445ms
  r0:GCXGCDXT r1:CGGSSGDT r2:XCCGTCTD r3:DSDSGSSG r4:TTGCDDCC r5:CCSXSSGD r6:TDSGTSTS
#024 Lv03 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=816p(384c)+9o 753ms
  r0:CSGTXSGT r1:GDTGCDDT r2:XCXSSGTD r3:DSDGTCSG r4:TTGSGSCC r5:CCXCDDGD r6:TDSGTSTS
#025 Lv03 T07 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=823p(384c)+9o 410ms
  r0:CSGDCTDX r1:GDTTXSGT r2:XCXGCGTT r3:DSDGTCSG r4:TTGSGSCC r5:CCXCDDGD r6:TDSGTSTS
#026 Lv03 T08 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=825p(384c)+9o 419ms
  r0:TSXDXSGX r1:CSGTCTDT r2:GDTGXSGT r3:XCXGCGTG r4:DSDSTCSC r5:TTGXGSCG r6:TDSGTSTS
#027 Lv03 T09 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=820p(384c)+9o 483ms
  r0:TSCSCDST r1:CSXGDGTT r2:GDGDCGDX r3:XCTGXDTX r4:DSXGCSGT r5:TTDSXDDT r6:TDSXTXTG
#028 Lv03 T10 [combat] reply={"m":2} -> move 2 | tok=937p(384c)+5o 529ms
  r0:TCXCCDST r1:CSCGDGTT r2:GSXXCGDX r3:XCTXXDTX r4:DSXSCSGT r5:TTDSXDDT r6:TDSXTXTG
#029 Lv03 T11 [combat] reply={"m":7} -> move 7 | tok=954p(384c)+5o 453ms
  r0:TDTDGDST r1:CSXGDGTT r2:GSXXCGDX r3:XCTXXDTX r4:DSXSCSGT r5:TTDSXDDT r6:TDSXTXTG
#030 Lv03 T12 [combat] reply={"m":4} -> move 4 | tok=982p(384c)+5o 508ms
  r0:TDSSGDST r1:CSGDGGTT r2:GSDGDGDX r3:XCTXCDTX r4:DSTSCSGT r5:TTDSXDDT r6:TDSXTXTG
#031 Lv03 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=857p(384c)+9o 532ms
  r0:TXXTXCST r1:CDGCXDTT r2:GSCSGGDX r3:XCTXCDTX r4:DSTSCSGT r5:TTDSXDDT r6:TDSXTXTG
#032 Lv03 T13 [bounty_draft] reply={"p":0} -> pick 0 | tok=680p(384c)+5o 576ms
#033 Lv04 T01 [combat] reply={"m":12} -> move 12 | tok=993p(384c)+5o 474ms
  r0:GTDDXXCC r1:CDXCTSTG r2:CDTDXTGC r3:SSXCCTDT r4:GTCTTDTC r5:DXXDTDXD r6:XXSTSXSC
#034 Lv04 T02 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=1003p(384c)+9o 679ms
  r0:GTSTCDCC r1:CDDGSGTG r2:CDXDXXGC r3:SSTCTXDT r4:GTXDXSDC r5:DXXDTDXD r6:XXSTSXSC
#035 Lv04 T03 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=872p(384c)+9o 436ms
  r0:DCXGXGSG r1:GTSTCDTG r2:CDDGSGGC r3:CDDCTXDT r4:SSTDXSDC r5:GTXDTDXD r6:DXSTSXSC
#036 Lv04 T04 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=876p(384c)+9o 482ms
  r0:DCXGXGXG r1:GTSTCDGG r2:CDDGSGCC r3:CDDCTXCS r4:SSTDXSDC r5:GTXDTDGX r6:DXSTSXSC
#037 Lv04 T05 [combat] reply={"m":0} -> move 0 | tok=808p(384c)+5o 479ms
  r0:DGTGXDGC r1:GCXGCGXG r2:CTSTSDCC r3:CDDGTXCS r4:SSTCXSDC r5:GTXDTDGX r6:DXSTSXSC
#038 Lv04 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=800p(384c)+9o 404ms
  r0:DCXGXTGT r1:GGTGCDXX r2:XGXTSDTC r3:TTSGTXGS r4:SSTCXSDC r5:GTXDTDGX r6:DXSTSXSC
#039 Lv04 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=834p(384c)+9o 532ms
  r0:DCCGXTGT r1:DCTTCDXX r2:CGSTSDTC r3:DCDGTXGS r4:XGDCXSDC r5:GTTDTDGX r6:DXSTSXSC
#040 Lv04 T08 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=796p(384c)+9o 494ms
  r0:SSCCXTGT r1:DGXGCDXX r2:SGCTSDTC r3:GCSGTXGS r4:XXDCXSDC r5:GTTDTDGX r6:DXSTSXSC
#041 Lv04 T09 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=825p(384c)+9o 469ms
  r0:STSXDTGT r1:DSCCXDXX r2:SGXGCDTC r3:GGCTSXGS r4:XCSGTSDC r5:GXDCXDGX r6:DXSDSXSC
#042 Lv04 T10 [combat] reply={"m":0} -> move 0 | tok=801p(384c)+5o 596ms
  r0:STSXDSXT r1:DSCCDTGT r2:SGXGCDTC r3:GTCTSXGS r4:CSSGTSDC r5:GGDCXDGX r6:DGSDSXSC
#043 Lv04 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=757p(384c)+9o 533ms
  r0:CTTGXSXT r1:DTSXDTGT r2:SGXGDDTC r3:GTCTSXGS r4:CSSGTSDC r5:GGDCXDGX r6:DGSDSXSC
#044 Lv04 T12 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=748p(384c)+9o 478ms
  r0:CTTGXTST r1:DTSXSCXT r2:SGXGDCGC r3:GTCTSXGS r4:CSSGTSDC r5:GGDCXDGX r6:DGSDSXSC
#045 Lv04 T13 [combat] reply={"m":11} -> move 11 | tok=967p(384c)+5o 487ms
  r0:CTGTGSCG r1:DTTGTTCT r2:SGSGSCXT r3:GTCTDCGC r4:CSSGTXXC r5:GGDCXDDX r6:DGSDSXSC
#046 Lv04 T13 [bounty_draft] reply={"p":1} -> pick 1 | tok=691p(384c)+5o 485ms
#047 Lv05 T01 [combat] reply={"m":8} -> move 8 | tok=905p(384c)+5o 399ms
  r0:TXDSSGCT r1:SCGDXCCX r2:DGCXTDSC r3:TCSCSDSD r4:GTSDGXDC r5:CXDDTGGS r6:XXSCTGDG
#048 Lv05 T02 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=920p(384c)+9o 505ms
  r0:TXCSSCCX r1:SCSDXGCT r2:DGCXTDSX r3:TCDCSDSD r4:GTGDGXDC r5:CXCDTGGS r6:XXDCTGDG
#049 Lv05 T03 [combat] reply={"t":1,"m":12} -> tmove 1 12 | tok=935p(384c)+9o 508ms
  r0:TSSTSCCX r1:SXGDDGCT r2:DGCTTDSX r3:TCDCSDSD r4:GTGDGXDC r5:CXCDTGGS r6:XXDCTGDG
#050 Lv05 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=882p(384c)+9o 534ms
  r0:TXDDTCCX r1:SXGXDGCT r2:DGCGTDSX r3:TCDTSDSD r4:GTGDGXDC r5:CXCTTGGS r6:XXCCTGDG
#051 Lv05 T05 [combat] reply={"m":4} -> move 4 | tok=930p(384c)+5o 447ms
  r0:TXTXGCCX r1:SXGXDGCT r2:DGCGTDSX r3:TCDSDDSD r4:GTGDGXDC r5:CXCTTGGS r6:XXCCTGDG
#052 Lv05 T06 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=902p(384c)+9o 445ms
  r0:TCGXTCCX r1:SXTXGCCT r2:DGGTDGSX r3:TCCGTDSD r4:GTGSGXDC r5:CXCTTGGS r6:XXCCTGDG
#053 Lv05 T07 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=923p(384c)+9o 456ms
  r0:TCGXTGGS r1:SXTXGDCG r2:DGGTDXCS r3:TCCGTTST r4:GTGSXSSC r5:CXCTTCGS r6:XXCCTCDG
#054 Lv05 T08 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=901p(384c)+9o 477ms
  r0:DTCTGXDG r1:SCSSCGXS r2:DXGXDDCG r3:TCCXDXDC r4:GTGSXSCC r5:CXCTTCGS r6:XXCCTCDG
#055 Lv05 T09 [combat] reply={"m":5} -> move 5 | tok=874p(384c)+5o 514ms
  r0:DTCGCSDS r1:SCSTSDXG r2:DXGSGDGS r3:TCCXSXXG r4:GTGSDSCC r5:CXCTTCGS r6:XXCCTCDG
#056 Lv05 T10 [combat] reply={"m":4} -> move 4 | tok=881p(384c)+5o 473ms
  r0:DTTDDTXS r1:SCDGSSCG r2:DXDTDSXS r3:TCTGXTGG r4:GTGTDSCC r5:CXCTTCGS r6:XXDCTCDG
#057 Lv05 T11 [combat] reply={"m":0} -> move 0 | tok=813p(384c)+5o 400ms
  r0:DDSDCCXS r1:SCSGGTCG r2:DXDCCSXS r3:TCGGXTGG r4:GTGDDSCC r5:CXCGTCGS r6:XXDCTCDG
#058 Lv05 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=803p(384c)+9o 489ms
  r0:XGSSCCXS r1:SCSDGTCG r2:DXDDCSXS r3:TCGSXTGG r4:GTDGDSCC r5:CXCCTCGS r6:XXDCTCDG
#059 Lv05 T12 [power_draft] reply={"p":1} -> pick 1 | tok=717p(384c)+5o 504ms
#060 Lv06 T01 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=897p(384c)+9o 500ms
  r0:TCGCCGGS r1:TDTGSCDX r2:DTDGGTXC r3:SCCSSXDC r4:GXTTSDTT r5:DSSCTSXG r6:CSSCCTDS
#061 Lv06 T02 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=924p(384c)+9o 402ms
  r0:XDDSGDGS r1:STTGXGDX r2:TCXGDTXC r3:SCGXTXDC r4:GXGCXDTT r5:DSDTTSXG r6:CSDGCTDS
#062 Lv06 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=800p(384c)+9o 406ms
  r0:XDXSDXTC r1:STDXCTDS r2:TCTSXCGX r3:SCXTGDDC r4:GXGCXGXC r5:DSDTTSXG r6:CSDGCTDS
#063 Lv06 T04 [combat] reply={"m":0} -> move 0 | tok=800p(384c)+5o 490ms
  r0:GGCTDXTC r1:DSDSCTDS r2:SCDSXCGX r3:SCXTGDDC r4:GXGCXGXC r5:DSDTTSXG r6:CSDGCTDS
#064 Lv06 T05 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=803p(384c)+9o 486ms
  r0:GGCSGGTC r1:SDDTDXDS r2:TCDSCTGX r3:GCXSXCDC r4:GXGTGDXC r5:DSDCXGXG r6:CSDGCSDS
#065 Lv06 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=801p(384c)+9o 412ms
  r0:GCTXSXTC r1:SGGDTXDS r2:TTDDCTGX r3:GSXSXCDC r4:GXGTGDXC r5:DSDCXGXG r6:CSDGCSDS
#066 Lv06 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=849p(384c)+9o 481ms
  r0:GSGXCSTC r1:GDTDTXDS r2:SDGDCTGX r3:TSDSXCDC r4:GCXTGDXC r5:DTDCXGXG r6:CXDGCSDS
#067 Lv06 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=785p(384c)+9o 406ms
  r0:GTXXCSTC r1:GTGXTXDS r2:DXTDCTGX r3:TDGSXCDC r4:GCXTGDXC r5:DTDCXGXG r6:CXDGCSDS
#068 Lv06 T09 [combat] reply={"m":5} -> move 5 | tok=859p(384c)+5o 422ms
  r0:CGSSCSTC r1:GSXXTXDS r2:DGDDCTGX r3:TDGSXCDC r4:GCXTGDXC r5:DTDCXGXG r6:CXDGCSDS
#069 Lv06 T09 [bounty_draft] reply={"p":1} -> pick 1 | tok=722p(384c)+5o 468ms
#070 Lv07 T01 [combat] reply={"m":7} -> move 7 | tok=940p(384c)+5o 550ms
  r0:GDCTSGDC r1:XTSXCXTT r2:SXDGDCTG r3:DTDSTSDX r4:DXGDTSDT r5:SXXGDDCD r6:GCTTDDGG
#071 Lv07 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=904p(384c)+9o 444ms
  r0:GDCTDGDC r1:XTSXSGCT r2:SXDGCXXG r3:DTDSDCDX r4:DXGDTSTT r5:SXXGTSTC r6:GCTTDDGG
#072 Lv07 T03 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=893p(384c)+9o 429ms
  r0:CGGTDGDC r1:GXCXSGCT r2:TTSGCXXG r3:SSXSDCDX r4:DCGDTSTT r5:SXXGTSTC r6:GCTTDDGG
#073 Lv07 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=919p(384c)+9o 460ms
  r0:CCDSDGDC r1:CGGTSGCT r2:GXCXCXXG r3:TTXGDCDX r4:DCGDTSTT r5:SXXGTSTC r6:GCTTDDGG
#074 Lv07 T05 [combat] reply={"m":0} -> move 0 | tok=962p(384c)+5o 487ms
  r0:CXDGDCGC r1:DDCSSGDC r2:TCDTCGCT r3:TTCGDCDG r4:DCGDTSTT r5:SXXGTSTC r6:GCTTDDGG
#075 Lv07 T06 [combat] reply={"m":10} -> move 10 | tok=928p(384c)+5o 410ms
  r0:SSXDCCGC r1:DDGGXGDC r2:TSXTTGCT r3:TTCGCCDG r4:DCGDTSTT r5:SXXGTSTC r6:GCTTDDGG
#076 Lv07 T07 [combat] reply={"m":0} -> move 0 | tok=956p(384c)+5o 493ms
  r0:SSDCGCGC r1:DDXDCCDC r2:TSXTXGCT r3:TTCGCCDG r4:DCGDXSTT r5:SXXGTSTC r6:GCTDCDGG
#077 Lv07 T08 [combat] reply={"m":0} -> move 0 | tok=906p(384c)+5o 402ms
  r0:CGTGDDGC r1:SCXGGCDC r2:TSXTXGCT r3:TTCGCCDG r4:DCGDXSTT r5:SXXGTSTC r6:GCTDCDGG
#078 Lv07 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=788p(384c)+9o 386ms
  r0:CGTDCCGC r1:SCXGSGSC r2:TSXTCDXT r3:TTCGXCDG r4:DCGDXSTT r5:SXXGTSTC r6:GCTDCDGG
#079 Lv07 T10 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=856p(384c)+9o 476ms
  r0:CGTTDTGG r1:SCXCSGSC r2:TSXXCDXT r3:TTCDXCDG r4:DCDGXSTT r5:SXXTTSTC r6:GCTDCDGG
#080 Lv07 T11 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=916p(384c)+9o 440ms
  r0:DGXGDGXG r1:CGCXCTGC r2:SCXTSTST r3:TSTSSGXG r4:DCSGXSTT r5:SXDTTSTC r6:GCTDCDGG
#081 Lv07 T11 [bounty_draft] reply={"p":0} -> pick 0 | tok=713p(384c)+5o 683ms
#082 Lv08 T01 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=1030p(384c)+9o 386ms
  r0:CXGXXDTC r1:CSGCTCTC r2:DTDXDDGT r3:SCSCXTGC r4:SGTGGXDS r5:XXGTTGCG r6:SDTGSGGT
#083 Lv08 T02 [combat] reply={"m":0} -> move 0 | tok=928p(384c)+5o 424ms
  r0:CCSXSGTC r1:CGDDGDTC r2:DSCDTCGT r3:STGXCDGC r4:SCDCTTDS r5:XXSCDGCG r6:SDTGSGGT
#084 Lv08 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=962p(384c)+9o 477ms
  r0:CXXDTGTC r1:GGSXSGTC r2:DSCDTCGT r3:STGXCDGC r4:SCDCTTDS r5:XXSCDGCG r6:SDTGSGGT
#085 Lv08 T04 [combat] reply={"m":0} -> move 0 | tok=958p(384c)+5o 442ms
  r0:CXXTTGTC r1:CGSDSGTC r2:DSCDTCGT r3:STGXCDGC r4:SCDCTTDS r5:XXSCDGCG r6:SDTGSGGT
#086 Lv08 T05 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=902p(384c)+9o 615ms
  r0:CXXGCSTS r1:CGSDSCSC r2:DSCDTTXC r3:STGXCCGT r4:SCDCTDSC r5:XXSCDTDS r6:SDTGSGCT
#087 Lv08 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=855p(384c)+9o 520ms
  r0:CXXTDDXS r1:CGSTGXTC r2:DSCGCSSC r3:STGGSCXT r4:SCDXTTGC r5:XXSCTTSS r6:SDTGSGCT
#088 Lv08 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=828p(384c)+9o 401ms
  r0:SXXTDDXS r1:CGSTGXTC r2:CDCGCSSC r3:DTGGSCXT r4:TCDXTTGC r5:XXSCTTSS r6:SDTGSGCT
#089 Lv08 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=889p(384c)+9o 523ms
  r0:SXXTXXTS r1:CGSTSCDC r2:CDCGCTTC r3:DTGGCCXT r4:TCDXTTGC r5:XXSCTTSS r6:SDTGSGCT
#090 Lv08 T09 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=801p(384c)+9o 474ms
  r0:SXTGXDXT r1:CGSTSCDC r2:CDCGTSTC r3:DTGGCDXT r4:TCDXTTGC r5:XXSCTTSS r6:SDTGSGCT
#091 Lv08 T10 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=816p(384c)+9o 504ms
  r0:SXTGSDXT r1:CGSTSCDC r2:CDCGCSTG r3:DTGGXDXT r4:TCDXSTGT r5:XXSCCTSS r6:SDTGSGCT
#092 Lv08 T11 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=845p(384c)+9o 493ms
  r0:SXTGGDXT r1:CGSTSCDC r2:CDCGCCTG r3:DTGGTDXT r4:TCDSCTGT r5:XXSCCTSS r6:SDTGSGCT
#093 Lv08 T12 [combat] reply={"m":7} -> move 7 | tok=907p(384c)+5o 496ms
  r0:SXTTCXDS r1:CXTDTTGT r2:CSSXXSTG r3:DDGTSGXT r4:TCDSCDGT r5:XXSCCDSS r6:SDTGSGCT
#094 Lv08 T12 [bounty_draft] reply={"p":0} -> pick 0 | tok=719p(384c)+5o 398ms
#095 Lv09 T01 [combat] reply={"m":1} -> move 1 | tok=1049p(384c)+5o 386ms
  r0:TDSSTTXD r1:GTCCSDTX r2:SGGDCDCX r3:CSCCSSDS r4:DXSGCTDT r5:XCSDSSTC r6:XCTGXXCD
#096 Lv09 T02 [combat] reply={"m":15} -> move 15 | tok=1075p(384c)+5o 496ms
  r0:CDSSTTDX r1:DTCCSDTT r2:DGGDCDCD r3:TSCCSSDS r4:GDSGCTDT r5:SCSDSSTC r6:CCTGXXCD
#097 Lv09 T03 [combat] reply={"m":0} -> move 0 | tok=936p(384c)+5o 401ms
  r0:CDXXCCGT r1:DTSSDTXC r2:DGCCTTDX r3:TSGDSDCD r4:GDSGCTDT r5:SCSDSSTC r6:CCTGXXCD
#098 Lv09 T04 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=919p(384c)+9o 495ms
  r0:GCCGCDXC r1:STSSCTXT r2:XGCCDSGC r3:TSGDTDXX r4:GDSGSTDT r5:SCSDSSTC r6:CCTGXXCD
#099 Lv09 T05 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=929p(384c)+9o 503ms
  r0:GCDSTDGC r1:STCGCTXT r2:XGSSDSDC r3:TSGDTDXX r4:GDSGSTDT r5:SCSDSSTC r6:CCTGXXCD
#100 Lv09 T06 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=1005p(384c)+9o 391ms
  r0:GCTSTDGC r1:STXGCTXT r2:XGDSDSDC r3:TGXDTDXX r4:GDDGSTDT r5:SCCDSSTC r6:CCTGXXCD
#101 Lv09 T07 [combat] reply={"m":3} -> move 3 | tok=931p(384c)+5o 540ms
  r0:TTCSTDGC r1:GTTGCTXT r2:SSXSDSDC r3:XCDDTDXX r4:TCXGSTDT r5:DTDDSSTC r6:SCTGXXCD
#102 Lv09 T08 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=917p(384c)+9o 461ms
  r0:TTCDTCGC r1:GTCSTDXT r2:SSTGCTDC r3:XCXSTSXX r4:TCXGSTDT r5:DTDDSSTC r6:SCTGXXCD
#103 Lv09 T09 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=937p(384c)+9o 386ms
  r0:TTCDGCGC r1:GTCSCDXT r2:SSTGGCDC r3:XCXSGSXX r4:TCXGSTDT r5:DTDDSSTC r6:SCTGXXCD
```

</details>
