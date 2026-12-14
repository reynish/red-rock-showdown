# Game 09 — DEFEAT @ LV 9

- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 9** (`defeat`, Level `9/15`, Stage `2`)
- **Final Hero:** LV `9` | HP `0/180` | SHD `0` | ATK `38` | Mult `1.55x`
- **Final Powers (2/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] DYNAMITE TOSS` (T2 dynamite, 11g)
- **Bounties Picked (7):** `iron_sights`, `iron_sights`, `hollow_points`, `iron_sights`, `bandolier_charge`, `iron_sights`, `bandolier_charge`
- **Combat Telemetry:** `99` swaps | `32` extra turns | `1688` dmg dealt | `388` dmg taken
- **LLM Usage & Timing:** `107` decisions (`0` fallbacks) | Prompt `78,655` tok (Cached `27,776` tok, `35.3%`) | Completion `891` tok | Total `79,546` tok | `77.17s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `tmove 0 6` — (5,2-6,2) 4D +TURN | +1 EXTRA TURN |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `tmove 0 1` — (2,1-3,1) 4X ~26dmg +TURN | Dealt 26 dmg; +1 EXTRA TURN |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 42/68hp | `tmove 0 0` — (0,7-1,7) 3T | (0,7-1,7) 3T |
| 4 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 42/68hp | `tmove 0 3` — (5,3-5,4) 3S | (5,3-5,4) 3S |
| 5 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 42/68hp | `move 2` — (3,1-3,2) 3S | (3,1-3,2) 3S |
| 6 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 42/68hp | `tmove 0 6` — (3,3-4,3) 3D | Took 10 dmg |
| 7 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 42/68hp | `tmove 0 6` — (3,0-3,1) 3G+3C +3gold | Cast SNAP SHOT; Dealt 30 dmg |
| 8 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 12/68hp | `tmove 0 2` — (2,2-2,3) 5C +TURN | +1 EXTRA TURN |
| 9 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 12/68hp | `tmove 0 1` — (3,3-4,3) 3X ~18dmg | Dealt 12 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 10 | 1 | `bounty_draft` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 2 (HP 170->180) |
| 11 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 6` — (3,3-3,4) 5T +TURN | +1 EXTRA TURN |
| 12 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 2` — (0,3-1,3) 4X ~32dmg +TURN | Dealt 32 dmg; +1 EXTRA TURN |
| 13 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 55/87hp | `move 6` — (3,6-4,6) 4C +TURN | +1 EXTRA TURN |
| 14 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 55/87hp | `tmove 0 0` — (0,6-1,6) 3X ~22dmg | Dealt 22 dmg |
| 15 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 33/87hp | `tmove 0 3` — (4,3-4,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 33 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 16 | 2 | `bounty_draft` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 3 (HP 180->180) |
| 17 | 3 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 14` — (5,3-5,4) 3X ~26dmg | Dealt 26 dmg; Took 11 dmg |
| 18 | 3 | `combat` | 169/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 51/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,2-0,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 43 dmg |
| 19 | 3 | `combat` | 169/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 8/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 5` — (3,3-3,4) 4D +TURN | Cast SNAP SHOT; Dealt 51 dmg; KO'd DUST DRIFTER; +1 EXTRA TURN |
| 20 | 3 | `combat` | 169/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 34/77hp | `tmove 1 6` — (4,4-5,4) 4S +TURN | Dealt 31 dmg; +1 EXTRA TURN |
| 21 | 3 | `combat` | 169/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 3/77hp | `tmove 1 0` — (0,6-0,7) 3D+3S | (0,6-0,7) 3D+3S |
| 22 | 3 | `combat` | 169/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 3/77hp | `tmove 1 4` — (5,2-6,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 3 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 23 | 3 | `bounty_draft` | 169/180hp 26atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty HOLLOW POINTS | Picked bounty HOLLOW POINTS; Started Lv 4 (HP 169->169) |
| 24 | 4 | `combat` | 169/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (1,2-2,2) 4X ~38dmg +TURN | Dealt 38 dmg; +1 EXTRA TURN |
| 25 | 4 | `combat` | 169/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 60/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 4` — (1,4-2,4) 3X ~26dmg | Dealt 26 dmg |
| 26 | 4 | `combat` | 169/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 34/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 11` — (2,5-3,5) 5S +TURN | +1 EXTRA TURN |
| 27 | 4 | `combat` | 169/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 34/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 2` — (0,2-1,2) 4D +TURN | +1 EXTRA TURN |
| 28 | 4 | `combat` | 169/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 34/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 9` — (2,6-2,7) 4C +TURN | +1 EXTRA TURN |
| 29 | 4 | `combat` | 169/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 34/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 8` — (4,3-4,4) 3T | (4,3-4,4) 3T |
| 30 | 4 | `combat` | 169/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 34/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,3-0,4) 3C | Took 12 dmg |
| 31 | 4 | `combat` | 157/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 34/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,2-0,3) 3S | (0,2-0,3) 3S |
| 32 | 4 | `combat` | 157/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 34/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 6` — (2,3-2,4) 3D | (2,3-2,4) 3D |
| 33 | 4 | `combat` | 157/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 34/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (1,2-1,3) 3T | (1,2-1,3) 3T |
| 34 | 4 | `combat` | 157/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 34/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 5` — (3,6-4,6) 3X ~26dmg | Dealt 26 dmg |
| 35 | 4 | `combat` | 157/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 8/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (1,1-2,1) 3S | Took 12 dmg |
| 36 | 4 | `combat` | 145/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 8/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 4` — (3,2-3,3) 3D+3T | (3,2-3,3) 3D+3T |
| 37 | 4 | `combat` | 145/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 8/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 2` — (0,5-1,5) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 8 dmg; KO'd CATTLE RUSTLER; +1 EXTRA TURN |
| 38 | 4 | `combat` | 145/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 3` — (1,4-2,4) 3S | Took 11 dmg |
| 39 | 4 | `combat` | 134/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 3` — (1,2-2,2) 4D +TURN | +1 EXTRA TURN |
| 40 | 4 | `combat` | 134/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 9` — (4,2-4,3) 5T +TURN | +1 EXTRA TURN |
| 41 | 4 | `combat` | 134/180hp 26atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 12` — (3,3-3,4) 3X ~26dmg+5S +TURN | Dealt 26 dmg; +1 EXTRA TURN |
| 42 | 4 | `combat` | 134/180hp 26atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 55/81hp | `tmove 1 0` — (0,0-1,0) 3X ~26dmg | Dealt 26 dmg; Took 11 dmg |
| 43 | 4 | `combat` | 123/180hp 26atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 29/81hp | `tmove 1 0` — (1,5-1,6) 3D | Took 11 dmg |
| 44 | 4 | `combat` | 112/180hp 26atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 29/81hp | `tmove 1 2` — (2,4-2,5) 4T +TURN | +1 EXTRA TURN |
| 45 | 4 | `combat` | 112/180hp 26atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 29/81hp | `tmove 1 0` — (3,4-4,4) 3S | (3,4-4,4) 3S |
| 46 | 4 | `combat` | 112/180hp 26atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 29/81hp | `tmove 1 1` — (3,0-3,1) 4S +TURN | +1 EXTRA TURN |
| 47 | 4 | `combat` | 112/180hp 26atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 29/81hp | `tmove 1 1` — (2,0-3,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 29 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 48 | 4 | `bounty_draft` | 112/180hp 26atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 5 (HP 112->148) |
| 49 | 5 | `combat` | 148/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 6` — [target 1] (5,5-5,6) 3X ~30dmg | Targeted [1] CATTLE RUSTLER; Dealt 30 dmg |
| 50 | 5 | `combat` | 148/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 73/103hp | `tmove 1 2` — (1,4-1,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 51 | 5 | `combat` | 148/180hp 30atk · [0]SNAP SHOT(T1 4/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 73/103hp | `tmove 1 4` — (4,5-5,5) 3X ~30dmg | Dealt 30 dmg; Took 22 dmg |
| 52 | 5 | `combat` | 126/180hp 30atk · [0]SNAP SHOT(T1 4/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 43/103hp | `tmove 1 4` — (2,1-3,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 43 dmg; KO'd CATTLE RUSTLER; Took 33 dmg |
| 53 | 5 | `combat` | 93/180hp 30atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 0` — (0,3-1,3) 3T | Took 18 dmg |
| 54 | 5 | `combat` | 75/180hp 30atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 1` — (2,3-2,4) 3T | Took 15 dmg |
| 55 | 5 | `combat` | 60/180hp 30atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 141/141hp | `move 1` — (0,1-1,1) 4C +TURN | +1 EXTRA TURN |
| 56 | 5 | `combat` | 60/180hp 30atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 4` — (4,1-5,1) 3S | (4,1-5,1) 3S |
| 57 | 5 | `combat` | 60/180hp 30atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 0` — (1,4-2,4) 3C | Took 15 dmg |
| 58 | 5 | `combat` | 45/180hp 30atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 141/141hp | `move 2` — (2,5-3,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 62 dmg |
| 59 | 5 | `combat` | 45/180hp 30atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 79/141hp | `tmove 0 0` — (0,5-0,6) 3X ~30dmg | Dealt 30 dmg |
| 60 | 5 | `combat` | 45/180hp 30atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 49/141hp | `tmove 0 3` — (4,5-4,6) 4T +TURN | +1 EXTRA TURN |
| 61 | 5 | `combat` | 45/180hp 30atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 49/141hp | `tmove 0 3` — (3,6-4,6) 4G +TURN +4gold | Dealt 36 dmg; +1 EXTRA TURN |
| 62 | 5 | `combat` | 45/180hp 30atk · [0]SNAP SHOT(T1 5/6) | [0]*SALOON BRAWLER 13/141hp | `move 7` — (3,6-3,7) 4S +TURN | +1 EXTRA TURN |
| 63 | 5 | `combat` | 45/180hp 30atk · [0]SNAP SHOT(T1 5/6) | [0]*SALOON BRAWLER 13/141hp | `move 4` — (2,0-3,0) 3X ~30dmg | Dealt 13 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 64 | 5 | `power_draft` | 45/180hp 30atk · [0]SNAP SHOT(T1 5/6) | (wave cleared) | `pick 1` — Drafted DYNAMITE TOSS (T2 dynamite) | Drafted DYNAMITE TOSS (T2 dynamite); Started Lv 6 (HP 45->81) |
| 65 | 6 | `combat` | 81/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 10` — (5,4-6,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 66 | 6 | `combat` | 81/180hp 30atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 5/11) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 5` — (3,6-4,6) 3X ~30dmg+3T | Dealt 30 dmg |
| 67 | 6 | `combat` | 81/180hp 30atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 5/11) | [0]*DUST OUTLAW 83/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 4` — (4,3-5,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 62 dmg; Took 14 dmg |
| 68 | 6 | `combat` | 67/180hp 30atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 5/11) | [0]*DUST OUTLAW 21/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (1,2-1,3) 3C | (1,2-1,3) 3C |
| 69 | 6 | `combat` | 67/180hp 30atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 5/11) | [0]*DUST OUTLAW 21/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 4` — (3,4-3,5) 3X ~30dmg | Dealt 21 dmg; KO'd DUST OUTLAW; Took 12 dmg |
| 70 | 6 | `combat` | 55/180hp 30atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 5/11) | [1]*DUST DRIFTER 90/90hp | `tmove 1 3` — (2,2-2,3) 4D +TURN +4dynamite | +1 EXTRA TURN |
| 71 | 6 | `combat` | 55/180hp 30atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 9/11) | [1]*DUST DRIFTER 90/90hp | `tmove 1 2` — (2,3-2,4) 3D FIRE:DYNAMITE_TOSS | Cast DYNAMITE TOSS; Dealt 73 dmg; Took 12 dmg |
| 72 | 6 | `combat` | 43/180hp 30atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 1/11) | [1]*DUST DRIFTER 17/90hp | `tmove 1 3` — (5,2-6,2) 3D +3dynamite | (5,2-6,2) 3D +3dynamite |
| 73 | 6 | `combat` | 43/180hp 30atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 4/11) | [1]*DUST DRIFTER 17/90hp | `tmove 1 0` — (0,4-1,4) 3D +3dynamite | (0,4-1,4) 3D +3dynamite |
| 74 | 6 | `combat` | 43/180hp 30atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 7/11) | [1]*DUST DRIFTER 17/90hp | `tmove 1 8` — (5,3-5,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 17 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 75 | 6 | `bounty_draft` | 43/180hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 7/11) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 7 (HP 43->88) |
| 76 | 7 | `combat` | 88/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 1 12` — [target 1] (5,5-5,6) 4X ~46dmg +TURN | Targeted [1] DUST OUTLAW; Dealt 46 dmg; +1 EXTRA TURN |
| 77 | 7 | `combat` | 88/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]RATTLER BANDIT 128/128hp (0/8) · [1]*DUST OUTLAW 72/118hp (0/9) | `tmove 1 1` — (0,4-1,4) 3X ~32dmg | Dealt 32 dmg; Took 15 dmg |
| 78 | 7 | `combat` | 73/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]RATTLER BANDIT 128/128hp (0/8) · [1]*DUST OUTLAW 40/118hp (3/9) | `tmove 1 1` — (2,0-2,1) 3X ~32dmg | Dealt 32 dmg |
| 79 | 7 | `combat` | 73/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]RATTLER BANDIT 128/128hp (0/8) · [1]*DUST OUTLAW 8/118hp (6/9) | `tmove 1 0` — (1,5-1,6) 3C | (1,5-1,6) 3C |
| 80 | 7 | `combat` | 73/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]RATTLER BANDIT 128/128hp (0/8) · [1]*DUST OUTLAW 8/118hp (6/9) | `tmove 1 3` — (2,7-3,7) 3X ~32dmg+3S | Dealt 8 dmg; KO'd DUST OUTLAW |
| 81 | 7 | `combat` | 73/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*RATTLER BANDIT 128/128hp (0/8) | `tmove 0 2` — (2,6-2,7) 3D +3dynamite | Took 14 dmg |
| 82 | 7 | `combat` | 59/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*RATTLER BANDIT 128/128hp (0/8) | `tmove 0 0` — (0,7-1,7) 3S | (0,7-1,7) 3S |
| 83 | 7 | `combat` | 59/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*RATTLER BANDIT 128/128hp (3/8) | `tmove 0 6` — (5,4-5,5) 3X ~32dmg | Dealt 32 dmg; +1 EXTRA TURN |
| 84 | 7 | `combat` | 59/180hp 32atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*RATTLER BANDIT 96/128hp (3/8) | `tmove 0 7` — (5,3-6,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 74 dmg; Took 14 dmg |
| 85 | 7 | `combat` | 45/180hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*RATTLER BANDIT 22/128hp (3/8) | `move 14` — (5,3-5,4) 3D+3G +3gold +3dynamite | +1 EXTRA TURN |
| 86 | 7 | `combat` | 45/180hp 32atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 6/11) | [0]*RATTLER BANDIT 22/128hp (3/8) | `tmove 0 1` — (2,4-3,4) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 22 dmg; KO'd RATTLER BANDIT; Cleared Lv 7 -> bounty_draft |
| 87 | 7 | `bounty_draft` | 45/180hp 32atk · [0]SNAP SHOT(T1 5/6), [1]DYNAMITE TOSS(T2 6/11) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 8 (HP 45->81) |
| 88 | 8 | `combat` | 81/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 1` — (2,3-3,3) 5X ~68dmg +TURN | Dealt 68 dmg; +1 EXTRA TURN |
| 89 | 8 | `combat` | 81/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 72/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 9` — (3,4-4,4) 3D +3dynamite | (3,4-4,4) 3D +3dynamite |
| 90 | 8 | `combat` | 81/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 72/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 1` — (1,5-2,5) 3X ~36dmg | Dealt 36 dmg |
| 91 | 8 | `combat` | 81/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 36/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 2` — (1,5-1,6) 4S +TURN | Dealt 36 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 92 | 8 | `combat` | 81/180hp 36atk · [0]SNAP SHOT(T1 5/6), [1]DYNAMITE TOSS(T2 3/11) | [1]*DUST OUTLAW 124/124hp (3/9) | `tmove 1 3` — (2,4-3,4) 3X ~36dmg+3C | Dealt 36 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 36 dmg |
| 93 | 8 | `combat` | 45/180hp 36atk · [0]SNAP SHOT(T1 5/6), [1]DYNAMITE TOSS(T2 3/11) | [1]*DUST OUTLAW 88/124hp (0/9) | `tmove 1 11` — (4,2-4,3) 3X ~36dmg | Dealt 36 dmg; Took 16 dmg |
| 94 | 8 | `combat` | 29/180hp 36atk · [0]SNAP SHOT(T1 5/6), [1]DYNAMITE TOSS(T2 3/11) | [1]*DUST OUTLAW 52/124hp (0/9) | `tmove 1 1` — (0,3-1,3) 5C +TURN | +1 EXTRA TURN |
| 95 | 8 | `combat` | 29/180hp 36atk · [0]SNAP SHOT(T1 5/6), [1]DYNAMITE TOSS(T2 3/11) | [1]*DUST OUTLAW 52/124hp (0/9) | `tmove 1 2` — (2,0-2,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 52 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 96 | 8 | `bounty_draft` | 29/180hp 36atk · [0]SNAP SHOT(T1 2/6), [1]DYNAMITE TOSS(T2 3/11) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 9 (HP 29->74) |
| 97 | 9 | `combat` | 74/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 2` — (1,3-2,3) 3X ~38dmg | Dealt 38 dmg |
| 98 | 9 | `combat` | 74/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 108/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 5` — (3,6-4,6) 3X ~38dmg | Dealt 38 dmg |
| 99 | 9 | `combat` | 74/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 70/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 1` — (0,4-0,5) 3X ~38dmg | Dealt 38 dmg |
| 100 | 9 | `combat` | 74/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 32/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 5` — (5,2-5,3) 3S | (5,2-5,3) 3S |
| 101 | 9 | `combat` | 74/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 32/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 0` — (0,3-0,4) 3T | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 102 | 9 | `combat` | 56/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 32/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 12` — (4,3-4,4) 4D +TURN +4dynamite | +1 EXTRA TURN |
| 103 | 9 | `combat` | 56/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 4/11) | [0]*DYNAMITE KID 32/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 0` — (0,0-0,1) 3X ~38dmg | Dealt 32 dmg; KO'd DYNAMITE KID |
| 104 | 9 | `combat` | 56/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 4/11) | [1]*RATTLER BANDIT 140/140hp (0/8) | `tmove 1 4` — (3,3-3,4) 3T | Took 15 dmg |
| 105 | 9 | `combat` | 41/180hp 38atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 4/11) | [1]*RATTLER BANDIT 140/140hp (0/8) | `tmove 1 2` — (2,0-2,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 97 dmg |
| 106 | 9 | `combat` | 41/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 4/11) | [1]*RATTLER BANDIT 43/140hp (0/8) | `tmove 1 4` — (4,2-4,3) 3D +3dynamite | Took 37 dmg |
| 107 | 9 | `combat` | 4/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 7/11) | [1]*RATTLER BANDIT 43/140hp (5/8) | `tmove 1 0` — (3,0-3,1) 3D +3dynamite | Took 4 dmg; Defeated on Lv 9 |

<details>
<summary>Board States & Raw JSON Replies by Turn (107 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=699p(384c)+9o 663ms
  r0:DCTDCTTX r1:DXSCTGCT r2:SCXXSGDD r3:XTSDCCSX r4:GSTTSTDT r5:CDGDDTCD r6:XDDCCXXC
#002 Lv01 T02 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=662p(384c)+9o 756ms
  r0:DDGSXTTX r1:DCTDCGCT r2:SXSCTGDD r3:XCXXSCSX r4:GTSDCTDT r5:CSTTSTCD r6:XDGCCXXC
#003 Lv01 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=652p(256c)+9o 596ms
  r0:CTGXXTTX r1:DDGSCGCT r2:DCTDTGDD r3:SCSCSCSX r4:GTSDCTDT r5:CSTTSTCD r6:XDGCCXXC
#004 Lv01 T04 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=635p(256c)+9o 713ms
  r0:CCTDXTDG r1:DTGXCGCX r2:DDGSTGDD r3:SCTDSCSX r4:GCSCCTDT r5:CSSDSTCD r6:XDGCCXXC
#005 Lv01 T05 [combat] reply={"m":2} -> move 2 | tok=699p(256c)+5o 671ms
  r0:DGGSXTDG r1:SCTDCGCX r2:GTGXTGDD r3:CSGSSCSX r4:GCTDCTDT r5:CCSCDTCD r6:XDGCCXXC
#006 Lv01 T06 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=725p(256c)+9o 905ms
  r0:DGCCSGDG r1:SCGDSSCX r2:GTTDCGDD r3:CGGXSTSX r4:GCTDXGDT r5:CCSCDGCD r6:XDGCCXXC
#007 Lv01 T07 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=751p(256c)+9o 556ms
  r0:DGCTGSDG r1:SCGCSXCX r2:GTTDCCDD r3:CGGCSTSX r4:GCTXXGDT r5:CCSCDGCD r6:XDGCCXXC
#008 Lv01 T08 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=689p(256c)+9o 660ms
  r0:CDSTGSDG r1:SGTCSXCX r2:XTCDCCDD r3:CGGCSTSX r4:SCTXXGDT r5:CTSCDGCD r6:XDGCCXXC
#009 Lv01 T09 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=627p(256c)+9o 474ms
  r0:CDSSGCSG r1:SGTXGSCX r2:XTDXSXDD r3:CGGTSTSX r4:SCTXXGDT r5:CTSCDGCD r6:XDGCCXXC
#010 Lv01 T09 [bounty_draft] reply={"p":2} -> pick 2 | tok=548p(256c)+5o 597ms
#011 Lv02 T01 [combat] reply={"m":6} -> move 6 | tok=837p(384c)+5o 874ms
  r0:DXXSXTXT r1:TSGTCTDS r2:CCXTGSXC r3:XSXXTCCG r4:GCTTCCTC r5:CCDTGGXG r6:DXCSDTST
#012 Lv02 T02 [combat] reply={"m":2} -> move 2 | tok=852p(256c)+5o 575ms
  r0:DXXDXTXT r1:TSGXCTDS r2:CCXGGSXC r3:XSXDXCCG r4:GCTGCCTC r5:CCDSGGXG r6:DXCSDTST
#013 Lv02 T03 [combat] reply={"m":6} -> move 6 | tok=787p(256c)+5o 767ms
  r0:DDSGDTXT r1:TSGDCTDS r2:CCXGGSXC r3:XSXDXCCG r4:GCTGCCTC r5:CCDSGGXG r6:DXCSDTST
#014 Lv02 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=731p(256c)+9o 696ms
  r0:DDSGDXSX r1:TSGDDTXT r2:CCXGCTDS r3:XSXDGSXC r4:GCTGXCTG r5:CCDSGGXG r6:DXCSDTST
#015 Lv02 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=717p(256c)+9o 969ms
  r0:XGDSDSXT r1:TSGGDXST r2:CCXDCGDS r3:XSXTGSXC r4:GCTGXCTG r5:CCDSGGXG r6:DXCSDTST
#016 Lv02 T05 [bounty_draft] reply={"p":0} -> pick 0 | tok=550p(256c)+5o 509ms
#017 Lv03 T01 [combat] reply={"t":0,"m":14} -> tmove 0 14 | tok=874p(256c)+9o 617ms
  r0:SCSXCTCS r1:TCCGGCSD r2:CGXCSDTD r3:CTXCSGTC r4:GXGGXSSG r5:SSGXDDXS r6:SGCGXDGS
#018 Lv03 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=799p(256c)+9o 1095ms
  r0:SCGSSTCS r1:TCSGTCSD r2:CGCGTDTD r3:CTXCDGTC r4:GXXCCSSG r5:SSGDSDXS r6:SGCGSDGS
#019 Lv03 T03 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=765p(256c)+9o 559ms
  r0:SCXSSTCS r1:TCGSTCSD r2:CGTDTDTD r3:CTXGDGTC r4:GXXDCSSG r5:SSGDSDXS r6:SGCGSDGS
#020 Lv03 T04 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=804p(256c)+9o 929ms
  r0:DSTGCGCS r1:SSTCTGSD r2:TXDDXCTD r3:CTTCTDTC r4:GXDSCSSG r5:SSGSSDXS r6:SGCGSDGS
#021 Lv03 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=702p(256c)+9o 802ms
  r0:DSTXSSDS r1:SSTGCGCD r2:TXDCTDSD r3:CTTDXSTC r4:GXDCTGTG r5:SSGSCGXS r6:SGCGSCGS
#022 Lv03 T06 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=682p(256c)+9o 566ms
  r0:CTXXCGSX r1:DSTGCGCX r2:SSTCTDST r3:CXDDXSTC r4:GXDCTGTG r5:SSGSCGXS r6:SGCGSCGS
#023 Lv03 T06 [bounty_draft] reply={"p":1} -> pick 1 | tok=550p(256c)+5o 704ms
#024 Lv04 T01 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=812p(256c)+9o 942ms
  r0:TCDDXSSC r1:CXCXXCST r2:CXXTTXXC r3:SDDTTGXS r4:GXGSGSGD r5:CSTGDSGS r6:SGTXXDTX
#025 Lv04 T02 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=728p(256c)+9o 663ms
  r0:TDSDCSSC r1:CCDDXCST r2:CXCTTXXC r3:SDDTTGXS r4:GXGSGSGD r5:CSTGDSGS r6:SGTXXDTX
#026 Lv04 T03 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=870p(256c)+9o 480ms
  r0:TDSDDCGC r1:CCDDCXCT r2:CXCTCSSC r3:SDDTTCSS r4:GXGSTSXD r5:CSTGDSGS r6:SGTXXDTX
#027 Lv04 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=811p(256c)+9o 483ms
  r0:TDSDDGGC r1:CCDDCSGC r2:CXCTCSCT r3:SDDTTCSC r4:GXGSTXXD r5:CSTGDCGS r6:SGTXXDTX
#028 Lv04 T05 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=823p(256c)+9o 753ms
  r0:TTCTSGGC r1:CCSDCSGC r2:CXCTCSCT r3:SDDTTCSC r4:GXGSTXXD r5:CSTGDCGS r6:SGTXXDTX
#029 Lv04 T06 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=730p(256c)+9o 693ms
  r0:TTCTSGCT r1:CCSDCTGC r2:CXCTCCTG r3:SDDTTXSD r4:GXGSTXXD r5:CSTGDCGS r6:SGTXXDTX
#030 Lv04 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=639p(256c)+9o 547ms
  r0:SSDCSGCT r1:TTCGCTGC r2:CXSTCCTG r3:SDDTTXSD r4:GXGDSXXD r5:CSTGDCGS r6:SGTXXDTX
#031 Lv04 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=697p(256c)+9o 852ms
  r0:SSDSDGCT r1:TTCGTTGC r2:CXSTCCTG r3:SDDTTGSD r4:GXGDSTXD r5:CSTGDCGS r6:SGTXXDTX
#032 Lv04 T09 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=743p(256c)+9o 506ms
  r0:SDCDDCCD r1:TTCDSDTT r2:CXSGDXCC r3:SDDTCCSD r4:GXGDSGXD r5:CSTGDCGS r6:SGTXXDTX
#033 Lv04 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=654p(256c)+9o 1171ms
  r0:SDCXDTTX r1:TTCTSCCD r2:CXSSGDTT r3:SDDTCXSD r4:GXGDSGXD r5:CSTGDCGS r6:SGTXXDTX
#034 Lv04 T11 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=688p(256c)+9o 1016ms
  r0:DSDXDTTS r1:SDCCSCCD r2:CXSSGDTS r3:SDDTCXSX r4:GXGDSGXT r5:CSTGDCGS r6:SGTXXDTX
#035 Lv04 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=683p(256c)+9o 759ms
  r0:DXTXDTCG r1:SSCCSTTS r2:CXSSGCCD r3:SDDTCDTS r4:GXGDSGST r5:CSTGDCGS r6:SGTXXDTX
#036 Lv04 T13 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=718p(256c)+9o 1030ms
  r0:DDSDSGDG r1:SCTGDTCS r2:CXTDSTTD r3:SDDTGDTS r4:GXGDSGST r5:CSTGDCGS r6:SGTXXDTX
#037 Lv04 T14 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=786p(256c)+9o 820ms
  r0:SSDSGXGG r1:SCTCSGCD r2:CXCXDTDT r3:SDDXSTDG r4:GXSDSDCS r5:CSTGDCGD r6:SGTXXDTX
#038 Lv04 T15 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=731p(256c)+9o 839ms
  r0:SSDSXDST r1:SCTCSXCD r2:CXCXDTDT r3:SDDXSTDG r4:GXSDSDCS r5:CSTGDCGD r6:SGTXXDTX
#039 Lv04 T16 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=752p(256c)+9o 542ms
  r0:XTXSSTST r1:DDTDXDCD r2:CSDGSXDT r3:CXTGSTDG r4:GXSTXTCS r5:CSTSDCGD r6:SGTGXDTX
#040 Lv04 T17 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=763p(256c)+9o 842ms
  r0:SDSGSTST r1:XTXSXDCD r2:CSTGSXDT r3:CXTGSTDG r4:GXSTXTCS r5:CSTSDCGD r6:SGTGXDTX
#041 Lv04 T18 [combat] reply={"t":1,"m":12} -> tmove 1 12 | tok=878p(256c)+9o 631ms
  r0:SCTTXTST r1:XDCSSDCD r2:CTSSXXDT r3:CSDXSTDG r4:GXSSXTCS r5:CXXSDCGD r6:SGXGXDTX
#042 Lv04 T19 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=759p(256c)+9o 504ms
  r0:SXXGSTST r1:XDTCTDCD r2:CTCSGXDT r3:CSDGXTDG r4:GXSXSTCS r5:CXXTDCGD r6:SGXGXDTX
#043 Lv04 T20 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=642p(256c)+9o 524ms
  r0:XDSGSTST r1:SDDCTDCD r2:CTTSGXDT r3:CSDGXTDG r4:GSTXSTCS r5:CXCTDCGD r6:SGDGXDTX
#044 Lv04 T21 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=643p(256c)+9o 1045ms
  r0:XDSGXXST r1:SDDCSTCD r2:CTTSTCXT r3:CSDGGTSG r4:GSTXSTCS r5:CXCTDCGD r6:SGDGXDTX
#045 Lv04 T22 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=628p(256c)+9o 706ms
  r0:XDSGXXST r1:SDDCSTCD r2:CTTSCTXT r3:CSDGGSSG r4:GSTXSXCS r5:CXCTDCGD r6:SGDGXDTX
#046 Lv04 T23 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=629p(256c)+9o 740ms
  r0:GDSGDGDT r1:SDDCXXSD r2:STTSSTCT r3:XSDGCTXG r4:SSTXGXCS r5:GXCTDCGD r6:SGDGXDTX
#047 Lv04 T24 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=662p(256c)+9o 637ms
  r0:XSDGDGDT r1:GDSCXXSD r2:GTTSSTCT r3:SXDGCTXG r4:GSTXGXCS r5:GXCTDCGD r6:SGDGXDTX
#048 Lv04 T24 [bounty_draft] reply={"p":0} -> pick 0 | tok=548p(256c)+5o 598ms
#049 Lv05 T01 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=715p(256c)+9o 779ms
  r0:DGTSDGDS r1:SGSCDXCC r2:XSXSCDTD r3:GGDXXCTX r4:CTDTDCCG r5:DSSXXSXT r6:XGCTGDCS
#050 Lv05 T02 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=702p(256c)+9o 574ms
  r0:CDGTGCDS r1:DCTSSGCC r2:XGXCGSTD r3:GDDSGCTX r4:CTDXXGCG r5:DSSTDXST r6:XGCTGDCS
#051 Lv05 T03 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=680p(256c)+9o 522ms
  r0:CDGTXCDS r1:DCTSTSCC r2:XGXCCSTD r3:GDDSSCTX r4:CTDXXGCG r5:DSSTDXST r6:XGCTGDCS
#052 Lv05 T04 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=729p(256c)+9o 605ms
  r0:CDCTXGST r1:DDCCTDSS r2:XCGGXTDD r3:GGXDDTTX r4:CTDSXSCG r5:DSSTDGST r6:XGCTGDCS
#053 Lv05 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=701p(256c)+9o 669ms
  r0:CGDTDGGX r1:DXTCTCST r2:XGDSSGSS r3:GCCDDTTX r4:CTDSXSCG r5:DSSTDGST r6:XGCTGDCS
#054 Lv05 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=673p(256c)+9o 608ms
  r0:CGTTSDCX r1:DXCTXCST r2:XGGCTGSS r3:GCTDDTTX r4:CTSSXSCG r5:DSSTDGST r6:XGCTGDCS
#055 Lv05 T07 [combat] reply={"m":1} -> move 1 | tok=722p(256c)+5o 621ms
  r0:CGCCXDCX r1:DCTCSCST r2:XGGSCGSS r3:GCTXDTTX r4:CTSSXSCG r5:DSSTDGST r6:XGCTGDCS
#056 Lv05 T08 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=696p(256c)+9o 596ms
  r0:SXDCXDCX r1:DGTCSCST r2:XGGSCGSS r3:GCTXDTTX r4:CTSSXSCG r5:DSSTDGST r6:XGCTGDCS
#057 Lv05 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=671p(256c)+9o 579ms
  r0:GDSGXDCX r1:SCXCXCST r2:DXDCCGSS r3:XGTSDTTX r4:CCTXXSCG r5:DTSTDGST r6:XGCTGDCS
#058 Lv05 T10 [combat] reply={"m":2} -> move 2 | tok=697p(256c)+5o 491ms
  r0:GDCTSTGX r1:SCXCXDTT r2:DXSGSGCS r3:XGSCCDSX r4:CCXXGGCG r5:DSDTCGST r6:XGCTGDCS
#059 Lv05 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=681p(256c)+9o 524ms
  r0:GDCTDSXX r1:SCXTSXDT r2:DXSCXXCS r3:XGSGSSGX r4:CCXXGSTG r5:DSDTCTST r6:XGCTGTCS
#060 Lv05 T12 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=664p(256c)+9o 737ms
  r0:GDCCGGDX r1:SCXTXCST r2:DXSTSDCS r3:XGGCXTGX r4:CCXXGSTG r5:DSDTCTST r6:XGCTGTCS
#061 Lv05 T13 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=706p(256c)+9o 920ms
  r0:GDCCGGDX r1:SCXTXDST r2:DXSTSGCS r3:XGGCXTGX r4:CCXXGGSG r5:DSDTCCST r6:XGCTGDCS
#062 Lv05 T14 [combat] reply={"m":7} -> move 7 | tok=787p(256c)+5o 926ms
  r0:GTDCDTDT r1:SDDCGGDX r2:DXXTGDST r3:XGSTXGCS r4:CCGCSTSX r5:DSDTCCST r6:XGCTGDCS
#063 Lv05 T15 [combat] reply={"m":4} -> move 4 | tok=823p(256c)+5o 949ms
  r0:GTDCDCCG r1:SDDCGGTX r2:DXXTGDGT r3:XGSTXGCC r4:CCGCSTDX r5:DSDTCCGT r6:XGCTGDCS
#064 Lv05 T15 [power_draft] reply={"p":1} -> pick 1 | tok=587p(256c)+5o 660ms
#065 Lv06 T01 [combat] reply={"m":10} -> move 10 | tok=881p(256c)+5o 762ms
  r0:CSDCTDDG r1:DGCXSDGD r2:DTSDGXTT r3:CDXTGGXX r4:SDSGTCTX r5:XSCGTGGD r6:DTDXGCTG
#066 Lv06 T02 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=822p(256c)+9o 639ms
  r0:CSDTGSSD r1:DGCCTSSG r2:DTSXSCGT r3:CDXDGXTX r4:SDSTGGXX r5:XSCGTCTD r6:DTDXTCTG
#067 Lv06 T03 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=737p(256c)+9o 802ms
  r0:TSDTGCCX r1:GGCCTSXD r2:GTSXSSGG r3:CCXDGCXT r4:SDSTGGSX r5:XSCGTCSD r6:DTDXTCGG
#068 Lv06 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=709p(256c)+9o 721ms
  r0:TSDCXXST r1:GGCTGDSC r2:GTSCTDCD r3:CCXXSCGT r4:SDSDGCSX r5:XSCTTSSD r6:DTDXTSGG
#069 Lv06 T05 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=731p(256c)+9o 476ms
  r0:TSDTXGST r1:GGTTGXSC r2:GTSDTSCD r3:CCXXSXGT r4:SDSDGDCX r5:XSCTTDSD r6:DTDXTCGG
#070 Lv06 T06 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=751p(256c)+9o 581ms
  r0:TTCGDXST r1:GSSDDGSC r2:GGDTGSCD r3:CCSDTSGT r4:SDSDGDCX r5:XSCTTDSD r6:DTDXTCGG
#071 Lv06 T07 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=741p(256c)+9o 540ms
  r0:TCCGDXST r1:GTCTDGSC r2:GGTDGSCD r3:CCSSTSGT r4:SDSGGDCX r5:XSCTTDSD r6:DTDXTCGG
#072 Lv06 T08 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=695p(256c)+9o 770ms
  r0:XGDCDSCC r1:DGSSCDTT r2:TCCGDCSX r3:GTDTTXST r4:SDDSTDCX r5:XCCGGDSD r6:DTDXTCGG
#073 Lv06 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=716p(256c)+9o 575ms
  r0:XGDCDSSC r1:DGTSCDDT r2:TCXGDCSX r3:GTDTTXCT r4:SDSSTDTX r5:XCCGGDCD r6:DTCXTCGG
#074 Lv06 T10 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=789p(256c)+9o 498ms
  r0:XDSTDDSC r1:DGTCCDTT r2:TCXGSCSX r3:GTDTCXCT r4:SDSSGCTX r5:XCCGTDCD r6:DTCXGCGG
#075 Lv06 T10 [bounty_draft] reply={"p":1} -> pick 1 | tok=589p(256c)+5o 782ms
#076 Lv07 T01 [combat] reply={"t":1,"m":12} -> tmove 1 12 | tok=932p(256c)+9o 735ms
  r0:DTCXGXGG r1:XGDCXCTC r2:XTGCSCTX r3:SXDGTDXD r4:SXGSXDXX r5:TGTCSXCT r6:CXSGXCXD
#077 Lv07 T02 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=798p(256c)+9o 887ms
  r0:DTCXGXDG r1:XGDCXCGC r2:XTGCSCXX r3:SXDGTDXD r4:SXGSXDGX r5:TGTCSCTT r6:CXSGXCTD
#078 Lv07 T03 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=738p(256c)+9o 489ms
  r0:DDGCDDCX r1:XTCGTCGS r2:XTDSSCXD r3:SXDGTDDG r4:SXGSXDGC r5:TGTCSCTT r6:CXSGXCTD
#079 Lv07 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=725p(256c)+9o 498ms
  r0:DTGCDSSX r1:XSCGTDCX r2:TXDSSCGS r3:SDDGTCXG r4:STGSXDGC r5:TGTCSCTT r6:CXSGXCTD
#080 Lv07 T05 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=730p(256c)+9o 622ms
  r0:DTGCDXCX r1:XSCGTXSX r2:TXDSSGDS r3:SDDGTSSX r4:STGSXDDC r5:TGTCSCTT r6:CXSGXCTD
#081 Lv07 T06 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=690p(256c)+9o 526ms
  r0:GTTCDGGX r1:DTGGTXCT r2:XSCSSXSD r3:TXDGTGDS r4:SDDSXDDC r5:SGGCSCTT r6:CXSGXCTD
#082 Lv07 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=735p(256c)+9o 845ms
  r0:GTTCDTGS r1:DTGGTGDT r2:XSCSSXDS r3:TXDGTGGS r4:SDDSXDCC r5:SGGCSCTT r6:CXSGXCTD
#083 Lv07 T08 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=748p(256c)+9o 516ms
  r0:GTTCDTGD r1:DTGGTGDT r2:XSCSSCDX r3:TXDGTTGT r4:SDDSXGDC r5:SGGCSXTT r6:CXSGXGTD
#084 Lv07 T09 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=776p(256c)+9o 541ms
  r0:GTDCTDGD r1:DTTCDTDT r2:XSCSGCDX r3:TXDGDTGT r4:SDDSTGDC r5:SGGCSSTT r6:CXSGTGTD
#085 Lv07 T10 [combat] reply={"m":14} -> move 14 | tok=918p(256c)+5o 755ms
  r0:GXGGSCTX r1:DCDXCGTD r2:XTCCXTDT r3:TSCCGCGD r4:SXDSGCGT r5:SDDGDGDC r6:CXSCTGTD
#086 Lv07 T11 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=795p(256c)+9o 952ms
  r0:GGDCXDTX r1:DXSSDCTD r2:XCGGXGDT r3:TTDXGTGD r4:SSCCSCGT r5:SXDSXGDC r6:CXSCTGTD
#087 Lv07 T11 [bounty_draft] reply={"p":2} -> pick 2 | tok=579p(256c)+5o 1070ms
#088 Lv08 T01 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=885p(256c)+9o 1020ms
  r0:DCCXTXDT r1:XCTGCGXT r2:SGXXTSSC r3:GGXGXDDG r4:GTCXDDTC r5:TTDXXTGC r6:SCCDTSDD
#089 Lv08 T02 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=844p(256c)+9o 623ms
  r0:DCXCDXDT r1:XCCTTGXT r2:SGTTCSSC r3:GGXXTDDG r4:GTCGDDTC r5:TTDGXTGC r6:SCCDTSDD
#090 Lv08 T03 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=759p(256c)+9o 756ms
  r0:DCTDXGSS r1:XCXCTXDD r2:SGCTDGXX r3:GGXXCSSD r4:GTCGTDTC r5:TTDGXTGG r6:SCCDTSDD
#091 Lv08 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=786p(256c)+9o 820ms
  r0:DCTDXTSD r1:XCXCTSXT r2:SGCTGGSX r3:GGXXCSSD r4:GTCGTDTC r5:TTDGXTGG r6:SCCDTSDD
#092 Lv08 T05 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=766p(256c)+9o 625ms
  r0:DCTGCTXC r1:XCXDGCDD r2:SGCCXSGT r3:GGXXCSDD r4:GTCGTDTC r5:TTDGXTGG r6:SCCDTSDD
#093 Lv08 T06 [combat] reply={"t":1,"m":11} -> tmove 1 11 | tok=862p(256c)+9o 999ms
  r0:DTTDTTSD r1:XCCXXDGC r2:SGGCSTXD r3:GGTTCTDT r4:GTXDXXGC r5:TTDGXTGG r6:SCCDTCDD
#094 Lv08 T07 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=882p(256c)+9o 1058ms
  r0:DCXCDTSD r1:XCCTCCGC r2:SGGDTTDD r3:GGTCSCDT r4:GTDTCTGC r5:TTDGXDGG r6:SCCDTCDD
#095 Lv08 T08 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=858p(256c)+9o 838ms
  r0:DCXSDGSD r1:XCXTDTGC r2:SGGDTTDD r3:GGTCSCDT r4:GTDTCTGC r5:TTDGXDGG r6:SCCDTCDD
#096 Lv08 T08 [bounty_draft] reply={"p":2} -> pick 2 | tok=587p(256c)+5o 535ms
#097 Lv09 T01 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=764p(256c)+9o 790ms
  r0:DSTDDTXX r1:CXXCTGTC r2:SSTXGSDS r3:GCTCSXDS r4:GDGSGCCD r5:CCSXDSXD r6:TSXSDXXT
#098 Lv09 T02 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=776p(256c)+9o 494ms
  r0:DXDXDTGX r1:CSSDTGDC r2:SSCCGSCS r3:GCDCSXXS r4:GDGSGCTC r5:CCSXDSXD r6:TSXSDXXT
#099 Lv09 T03 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=835p(256c)+9o 516ms
  r0:DXSDXTXX r1:CSSXTGXC r2:SSCCGSGS r3:GCDCSXGS r4:GDGSGCDC r5:CCSXDSCD r6:TSXSDXTT
#100 Lv09 T04 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=755p(256c)+9o 814ms
  r0:XSXTTCTT r1:DGCDTGXC r2:CXSXGSGS r3:GSDCSXGS r4:GDGSGCDC r5:CCSXDSCD r6:TSXSDXTT
#101 Lv09 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=802p(256c)+9o 1076ms
  r0:XTSTDSTT r1:DSSGTCXC r2:XGXCTGGS r3:GSDTGXGS r4:GDGDGCDC r5:CCXXDSCD r6:TSXCDXTT
#102 Lv09 T06 [combat] reply={"t":0,"m":12} -> tmove 0 12 | tok=891p(256c)+9o 617ms
  r0:XTXXTSXS r1:DSSDSGSG r2:XGXCCSTC r3:GSDTDCXS r4:GDGDGXGS r5:CCXXDSDD r6:TSXCDXTT
#103 Lv09 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=784p(256c)+9o 747ms
  r0:XTXXCSXS r1:DSSDGGSG r2:XGXCTSTC r3:GSDTGCXS r4:GDGGTXGS r5:CCXXSSDD r6:TSXCCXTT
#104 Lv09 T08 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=743p(256c)+9o 964ms
  r0:TCSGCCSC r1:DSSDGGXG r2:XGXCTSTC r3:GSDTGCXS r4:GDGGTXGS r5:CCXXSSDD r6:TSXCCXTT
#105 Lv09 T09 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=781p(256c)+9o 968ms
  r0:TCDTCXSC r1:DSDXDTXG r2:XGTGTGTC r3:GSGDTSXS r4:GDSGCXGS r5:CCSXSSDD r6:TSDCCXTT
#106 Lv09 T10 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=705p(256c)+9o 779ms
  r0:XCDTCTSC r1:SSDTCXXG r2:DXTXDTTC r3:TSGGTGXS r4:DDSDTSGS r5:CCXGCXDD r6:TSDCCXTT
#107 Lv09 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=677p(256c)+9o 885ms
  r0:XGXGTCGS r1:XCXTXDDC r2:SSGCGCDG r3:DXDDXGTC r4:TSDTCCTS r5:CCTGDXDS r6:TSDCSTST
```

</details>
