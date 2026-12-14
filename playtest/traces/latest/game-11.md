# Game 11 — DEFEAT @ LV 9

- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 9** (`defeat`, Level `9/15`, Stage `2`)
- **Final Hero:** LV `9` | HP `0/180` | SHD `0` | ATK `38` | Mult `1.55x`
- **Final Powers (2/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] FIRECRACKER` (T1 dynamite, 7g)
- **Bounties Picked (7):** `iron_sights`, `iron_sights`, `hollow_points`, `bandolier_charge`, `iron_sights`, `iron_sights`, `bandolier_charge`
- **Combat Telemetry:** `84` swaps | `19` extra turns | `1700` dmg dealt | `376` dmg taken
- **LLM Usage & Timing:** `92` decisions (`0` fallbacks) | Prompt `66,858` tok (Cached `23,808` tok, `35.6%`) | Completion `764` tok | Total `67,622` tok | `66.38s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `tmove 0 8` — (6,3-6,4) 3X ~18dmg | Dealt 18 dmg |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 50/68hp | `tmove 0 1` — (3,5-3,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 20/68hp | `tmove 0 0` — (3,4-4,4) 3C | (3,4-4,4) 3C |
| 4 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 20/68hp | `tmove 0 0` — (5,5-6,5) 3S | Took 27 dmg |
| 5 | 1 | `combat` | 153/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 20/68hp | `tmove 0 0` — (0,4-0,5) 3C | Took 10 dmg |
| 6 | 1 | `combat` | 143/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 20/68hp | `tmove 0 1` — (2,5-2,6) 3X ~18dmg | Dealt 18 dmg |
| 7 | 1 | `combat` | 143/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/68hp | `tmove 0 1` — (1,4-2,4) 4C +TURN | +1 EXTRA TURN |
| 8 | 1 | `combat` | 143/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 2/68hp | `tmove 0 1` — (5,2-5,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 2 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 9 | 1 | `bounty_draft` | 143/180hp 18atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 2 (HP 143->179) |
| 10 | 2 | `combat` | 179/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 10` — (5,1-5,2) 4X ~32dmg +TURN | Dealt 32 dmg; +1 EXTRA TURN |
| 11 | 2 | `combat` | 179/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 55/87hp | `tmove 0 0` — (0,2-1,2) 3X ~22dmg | Dealt 22 dmg; Took 11 dmg |
| 12 | 2 | `combat` | 168/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 33/87hp | `tmove 0 5` — (3,5-4,5) 3X ~22dmg | Dealt 22 dmg |
| 13 | 2 | `combat` | 168/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 11/87hp | `tmove 0 4` — (2,3-3,3) 3S | (2,3-3,3) 3S |
| 14 | 2 | `combat` | 168/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 11/87hp | `tmove 0 0` — (2,3-3,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 11 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 15 | 2 | `bounty_draft` | 168/180hp 22atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 3 (HP 168->180) |
| 16 | 3 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 3` — (2,4-2,5) 5X ~49dmg +TURN | Dealt 49 dmg; +1 EXTRA TURN |
| 17 | 3 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 28/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 2` — (2,2-3,2) 4T +TURN | +1 EXTRA TURN |
| 18 | 3 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 28/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 6` — (3,2-3,3) 4G +TURN +4gold | Dealt 28 dmg; KO'd DUST DRIFTER; +1 EXTRA TURN |
| 19 | 3 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 2` — (3,2-4,2) 5S +TURN | Dealt 31 dmg; +1 EXTRA TURN |
| 20 | 3 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 46/77hp | `tmove 1 2` — (2,3-2,4) 3X ~26dmg | Dealt 26 dmg |
| 21 | 3 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 20/77hp | `tmove 1 4` — (4,4-4,5) 3X ~26dmg | Dealt 20 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 22 | 3 | `bounty_draft` | 180/180hp 26atk · [0]SNAP SHOT(T1 4/6) | (wave cleared) | `pick 2` — Picked bounty HOLLOW POINTS | Picked bounty HOLLOW POINTS; Started Lv 4 (HP 180->180) |
| 23 | 4 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (0,5-1,5) 4X ~38dmg +TURN | Dealt 38 dmg; +1 EXTRA TURN |
| 24 | 4 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 60/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 7` — (4,3-5,3) 4T +TURN | +1 EXTRA TURN |
| 25 | 4 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 60/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 10` — (4,4-5,4) 4X ~38dmg +TURN | Dealt 60 dmg; KO'd CATTLE RUSTLER; +1 EXTRA TURN |
| 26 | 4 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 0` — (2,2-2,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 54 dmg; Took 11 dmg |
| 27 | 4 | `combat` | 169/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 27/81hp | `tmove 1 0` — (0,3-1,3) 3D | (0,3-1,3) 3D |
| 28 | 4 | `combat` | 169/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 27/81hp | `tmove 1 0` — (0,0-1,0) 3T | (0,0-1,0) 3T |
| 29 | 4 | `combat` | 169/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 27/81hp | `tmove 1 1` — (0,3-1,3) 4C +TURN | +1 EXTRA TURN |
| 30 | 4 | `combat` | 169/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 27/81hp | `tmove 1 0` — (0,2-1,2) 3S | (0,2-1,2) 3S |
| 31 | 4 | `combat` | 169/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 27/81hp | `tmove 1 0` — (3,6-4,6) 3T | (3,6-4,6) 3T |
| 32 | 4 | `combat` | 169/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 27/81hp | `tmove 1 0` — (2,6-2,7) 3X ~26dmg | Dealt 26 dmg |
| 33 | 4 | `combat` | 169/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 1/81hp | `tmove 1 0` — (0,5-1,5) 4X ~38dmg +TURN | Dealt 1 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 34 | 4 | `bounty_draft` | 169/180hp 26atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 5 (HP 169->180) |
| 35 | 5 | `combat` | 180/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 10` — [target 1] (4,4-5,4) 5X ~53dmg +TURN | Targeted [1] CATTLE RUSTLER; Dealt 53 dmg; +1 EXTRA TURN |
| 36 | 5 | `combat` | 180/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 50/103hp | `tmove 1 7` — (4,4-4,5) 3S | Dealt 34 dmg; Took 14 dmg |
| 37 | 5 | `combat` | 166/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 16/103hp | `tmove 1 8` — (5,1-5,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 16 dmg; KO'd CATTLE RUSTLER |
| 38 | 5 | `combat` | 166/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 0` — (0,3-1,3) 6T +TURN | Dealt 34 dmg; +1 EXTRA TURN |
| 39 | 5 | `combat` | 166/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 107/141hp | `move 5` — (5,1-6,1) 3S | (5,1-6,1) 3S |
| 40 | 5 | `combat` | 166/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 107/141hp | `tmove 0 4` — (4,2-5,2) 3G +3gold | Took 15 dmg |
| 41 | 5 | `combat` | 151/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 107/141hp | `tmove 0 3` — (5,2-6,2) 3T+3C | Dealt 34 dmg |
| 42 | 5 | `combat` | 151/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 73/141hp | `tmove 0 0` — (2,0-2,1) 3D | (2,0-2,1) 3D |
| 43 | 5 | `combat` | 151/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 73/141hp | `tmove 0 0` — (4,1-4,2) 3X ~28dmg | Dealt 62 dmg |
| 44 | 5 | `combat` | 151/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 11/141hp | `tmove 0 1` — (3,2-3,3) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 11 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 45 | 5 | `power_draft` | 151/180hp 28atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 0` — Drafted FIRECRACKER (T1 dynamite) | Drafted FIRECRACKER (T1 dynamite); Started Lv 6 (HP 151->180) |
| 46 | 6 | `combat` | 180/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 0/7) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 6` — (3,7-4,7) 3D +3dynamite | (3,7-4,7) 3D +3dynamite |
| 47 | 6 | `combat` | 180/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 3/7) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 1 4` — [target 1] (4,2-5,2) 3X ~28dmg | Targeted [1] DUST DRIFTER; Dealt 28 dmg |
| 48 | 6 | `combat` | 180/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 3/7) | [0]DUST OUTLAW 113/113hp (3/9) · [1]*DUST DRIFTER 62/90hp | `tmove 1 5` — (4,4-5,4) 3D +3dynamite | (4,4-5,4) 3D +3dynamite |
| 49 | 6 | `combat` | 180/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 6/7) | [0]DUST OUTLAW 113/113hp (3/9) · [1]*DUST DRIFTER 62/90hp | `tmove 1 0` — (3,0-3,1) 3D FIRE:FIRECRACKER | Cast FIRECRACKER; Dealt 47 dmg; Took 28 dmg |
| 50 | 6 | `combat` | 152/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 2/7) | [0]DUST OUTLAW 113/113hp (7/9) · [1]*DUST DRIFTER 15/90hp | `tmove 1 8` — (3,1-4,1) 3X ~28dmg | Dealt 15 dmg; KO'd DUST DRIFTER; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 51 | 6 | `combat` | 132/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 2/7) | [0]*DUST OUTLAW 113/113hp (0/9) | `move 2` — (1,1-1,2) 4C +TURN | +1 EXTRA TURN |
| 52 | 6 | `combat` | 132/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 2/7) | [0]*DUST OUTLAW 113/113hp (0/9) | `move 8` — (5,2-5,3) 3S | (5,2-5,3) 3S |
| 53 | 6 | `combat` | 132/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 2/7) | [0]*DUST OUTLAW 113/113hp (0/9) | `tmove 0 0` — (1,2-2,2) 3T | Took 15 dmg |
| 54 | 6 | `combat` | 117/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 2/7) | [0]*DUST OUTLAW 113/113hp (0/9) | `tmove 0 6` — (5,5-6,5) 3G +3gold | Cast SNAP SHOT; Dealt 65 dmg |
| 55 | 6 | `combat` | 117/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 5/7) | [0]*DUST OUTLAW 48/113hp (0/9) | `tmove 0 1` — (2,0-2,1) 3X ~28dmg | Dealt 28 dmg |
| 56 | 6 | `combat` | 117/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 5/7) | [0]*DUST OUTLAW 20/113hp (0/9) | `tmove 0 2` — (3,5-3,6) 4D +TURN FIRE:FIRECRACKER | Cast FIRECRACKER; Dealt 20 dmg; KO'd DUST OUTLAW; Cleared Lv 6 -> bounty_draft |
| 57 | 6 | `bounty_draft` | 117/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 2/7) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 7 (HP 117->153) |
| 58 | 7 | `combat` | 153/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 0/7) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 4` — (3,1-3,2) 5T +TURN | +1 EXTRA TURN |
| 59 | 7 | `combat` | 153/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 0/7) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 1 1` — [target 1] (1,4-1,5) 3X ~32dmg | Targeted [1] DUST OUTLAW; Dealt 32 dmg |
| 60 | 7 | `combat` | 153/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 0/7) | [0]RATTLER BANDIT 128/128hp (3/8) · [1]*DUST OUTLAW 86/118hp (3/9) | `tmove 1 5` — (4,4-4,5) 3D +3dynamite | (4,4-4,5) 3D +3dynamite |
| 61 | 7 | `combat` | 153/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 3/7) | [0]RATTLER BANDIT 128/128hp (3/8) · [1]*DUST OUTLAW 86/118hp (6/9) | `tmove 1 2` — (2,5-3,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 62 | 7 | `combat` | 153/180hp 32atk · [0]SNAP SHOT(T1 4/6), [1]FIRECRACKER(T1 3/7) | [0]RATTLER BANDIT 128/128hp (3/8) · [1]*DUST OUTLAW 86/118hp (6/9) | `tmove 1 4` — (3,6-4,6) 3T | (3,6-4,6) 3T |
| 63 | 7 | `combat` | 153/180hp 32atk · [0]SNAP SHOT(T1 4/6), [1]FIRECRACKER(T1 3/7) | [0]RATTLER BANDIT 128/128hp (6/8) · [1]*DUST OUTLAW 86/118hp (6/9) | `tmove 1 1` — (0,5-0,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 74 dmg |
| 64 | 7 | `combat` | 153/180hp 32atk · [0]SNAP SHOT(T1 1/6), [1]FIRECRACKER(T1 3/7) | [0]RATTLER BANDIT 128/128hp (6/8) · [1]*DUST OUTLAW 12/118hp (6/9) | `tmove 1 0` — (0,4-0,5) 3G +3gold | (0,4-0,5) 3G +3gold |
| 65 | 7 | `combat` | 153/180hp 32atk · [0]SNAP SHOT(T1 4/6), [1]FIRECRACKER(T1 3/7) | [0]RATTLER BANDIT 128/128hp (6/8) · [1]*DUST OUTLAW 12/118hp (6/9) | `tmove 1 13` — (3,3-3,4) 3X ~32dmg+3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 86 dmg; KO'd DUST OUTLAW |
| 66 | 7 | `combat` | 153/180hp 32atk · [0]SNAP SHOT(T1 1/6), [1]FIRECRACKER(T1 3/7) | [0]*RATTLER BANDIT 54/128hp (6/8) | `tmove 0 1` — (1,3-1,4) 3D +3dynamite | (1,3-1,4) 3D +3dynamite |
| 67 | 7 | `combat` | 153/180hp 32atk · [0]SNAP SHOT(T1 1/6), [1]FIRECRACKER(T1 6/7) | [0]*RATTLER BANDIT 54/128hp (6/8) | `tmove 0 1` — (2,5-3,5) 3D FIRE:FIRECRACKER | Cast FIRECRACKER; Dealt 54 dmg; KO'd RATTLER BANDIT; Cleared Lv 7 -> bounty_draft |
| 68 | 7 | `bounty_draft` | 153/180hp 32atk · [0]SNAP SHOT(T1 4/6), [1]FIRECRACKER(T1 2/7) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 8 (HP 153->180) |
| 69 | 8 | `combat` | 180/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 0/7) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 5` — (4,5-4,6) 3X ~36dmg+3T | Dealt 36 dmg; Took 17 dmg |
| 70 | 8 | `combat` | 163/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 0/7) | [0]*DYNAMITE KID 104/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 3` — (2,5-2,6) 5T +TURN | +1 EXTRA TURN |
| 71 | 8 | `combat` | 163/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 0/7) | [0]*DYNAMITE KID 104/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 3` — (3,4-3,5) 3D +3dynamite | Took 17 dmg |
| 72 | 8 | `combat` | 146/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 3/7) | [0]*DYNAMITE KID 104/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 4` — (2,6-3,6) 3D +3dynamite | (2,6-3,6) 3D +3dynamite |
| 73 | 8 | `combat` | 146/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 6/7) | [0]*DYNAMITE KID 104/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (1,6-2,6) 3X ~36dmg | Dealt 36 dmg; Took 17 dmg |
| 74 | 8 | `combat` | 129/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 6/7) | [0]*DYNAMITE KID 68/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 1` — (0,2-0,3) 3D FIRE:FIRECRACKER | Cast FIRECRACKER; Dealt 68 dmg; KO'd DYNAMITE KID |
| 75 | 8 | `combat` | 129/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 2/7) | [1]*DUST OUTLAW 124/124hp (4/9) | `tmove 1 1` — (1,3-1,4) 3X ~36dmg | Dealt 36 dmg; Took 19 dmg |
| 76 | 8 | `combat` | 110/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 2/7) | [1]*DUST OUTLAW 88/124hp (4/9) | `tmove 1 0` — (1,2-1,3) 3S | (1,2-1,3) 3S |
| 77 | 8 | `combat` | 110/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 2/7) | [1]*DUST OUTLAW 88/124hp (4/9) | `tmove 1 4` — (4,1-5,1) 3D +3dynamite | Took 16 dmg |
| 78 | 8 | `combat` | 94/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 5/7) | [1]*DUST OUTLAW 88/124hp (7/9) | `tmove 1 3` — (2,5-3,5) 3D FIRE:FIRECRACKER | Cast FIRECRACKER; Dealt 60 dmg; Took 16 dmg |
| 79 | 8 | `combat` | 78/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 1/7) | [1]*DUST OUTLAW 28/124hp (7/9) | `tmove 1 0` — (1,5-2,5) 3T | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 80 | 8 | `combat` | 58/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 1/7) | [1]*DUST OUTLAW 28/124hp (0/9) | `tmove 1 5` — (3,6-3,7) 4C +TURN | +1 EXTRA TURN |
| 81 | 8 | `combat` | 58/180hp 36atk · [0]SNAP SHOT(T1 3/6), [1]FIRECRACKER(T1 1/7) | [1]*DUST OUTLAW 28/124hp (0/9) | `tmove 1 0` — (3,0-4,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 28 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 82 | 8 | `bounty_draft` | 58/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 1/7) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 9 (HP 58->103) |
| 83 | 9 | `combat` | 103/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 0/7) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 9` — (5,1-5,2) 3G+3S +3gold | (5,1-5,2) 3G+3S +3gold |
| 84 | 9 | `combat` | 103/180hp 38atk · [0]SNAP SHOT(T1 3/6), [1]FIRECRACKER(T1 0/7) | [0]*DYNAMITE KID 146/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 3` — (2,7-3,7) 3G+3C FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 97 dmg |
| 85 | 9 | `combat` | 103/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 0/7) | [0]*DYNAMITE KID 49/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 0` — (1,7-2,7) 3S | (1,7-2,7) 3S |
| 86 | 9 | `combat` | 103/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 0/7) | [0]*DYNAMITE KID 49/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 0` — (0,4-1,4) 3D +3dynamite | Enemy cast DYNAMITE KID: TNT TOSS, RATTLER BANDIT: VENOM SHOT; Took 60 dmg |
| 87 | 9 | `combat` | 43/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 3/7) | [0]*DYNAMITE KID 49/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 8` — (5,4-6,4) 3S | Cast SNAP SHOT; Dealt 49 dmg; KO'd DYNAMITE KID; Took 15 dmg |
| 88 | 9 | `combat` | 28/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 3/7) | [1]*RATTLER BANDIT 140/140hp (0/8) | `tmove 1 4` — (3,4-4,4) 3S | Took 15 dmg |
| 89 | 9 | `combat` | 13/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 3/7) | [1]*RATTLER BANDIT 140/140hp (0/8) | `tmove 1 3` — (3,3-4,3) 3D +3dynamite | (3,3-4,3) 3D +3dynamite |
| 90 | 9 | `combat` | 13/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 6/7) | [1]*RATTLER BANDIT 140/140hp (6/8) | `tmove 1 4` — (4,3-5,3) 4T +TURN | +1 EXTRA TURN |
| 91 | 9 | `combat` | 13/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 6/7) | [1]*RATTLER BANDIT 140/140hp (6/8) | `tmove 1 7` — (4,3-5,3) 4S +TURN | Cast FIRECRACKER; Dealt 71 dmg; +1 EXTRA TURN |
| 92 | 9 | `combat` | 13/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 2/7) | [1]*RATTLER BANDIT 69/140hp (6/8) | `tmove 1 2` — (3,3-3,4) 3X ~38dmg | Dealt 38 dmg; Took 13 dmg; Defeated on Lv 9 |

<details>
<summary>Board States & Raw JSON Replies by Turn (92 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=717p(384c)+9o 598ms
  r0:GXGTCDSS r1:TDTSTDXD r2:GSCGTSSG r3:DCXSCTTS r4:SSXTSGGT r5:DDGSDCDG r6:XTCXGXXS
#002 Lv01 T02 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=657p(256c)+9o 1012ms
  r0:GXGTCGSX r1:TDTSCXDG r2:GSCGTCTS r3:DCXSTDGS r4:SSXTCGSD r5:DDGSSGXG r6:XTCGDSCS
#003 Lv01 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=605p(256c)+9o 996ms
  r0:GXGTSDXT r1:TDTSCCSG r2:GSCGCGDT r3:DCXSTGTX r4:SSXTCXSG r5:DDGSSCXG r6:XTCGDSCS
#004 Lv01 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=592p(256c)+9o 1156ms
  r0:GXXDCDXT r1:TDGSXCSG r2:GSCGXGDT r3:DCXSSGTX r4:SSXTTXSG r5:DDGSSCXG r6:XTCGDSCS
#005 Lv01 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=684p(256c)+9o 901ms
  r0:GSXSDCDC r1:TDGCCXGD r2:GSCDCDXT r3:DCXSXSSG r4:SSXGXDDT r5:DDGTTCTG r6:XTCGDCCS
#006 Lv01 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=656p(256c)+9o 859ms
  r0:GSCXTSDG r1:TDXSCSXC r2:GSGCTXGT r3:DCCDSDXG r4:SSXGCDDT r5:DDGTTCTG r6:XTCGDCCS
#007 Lv01 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=719p(256c)+9o 814ms
  r0:GSCXTDXG r1:TDXSCCXC r2:GSGCTCCT r3:DCCDSSDG r4:SSXGDSDT r5:DDGTTGTG r6:XTCGDDCS
#008 Lv01 T08 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=629p(256c)+9o 820ms
  r0:GSCSGDGD r1:TDXXGDXC r2:GSGSTCXT r3:DCCDSSDG r4:SSXGDSDT r5:DDGTTGTG r6:XTCGDDCS
#009 Lv01 T08 [bounty_draft] reply={"p":0} -> pick 0 | tok=551p(256c)+5o 1081ms
#010 Lv02 T01 [combat] reply={"m":10} -> move 10 | tok=796p(256c)+5o 534ms
  r0:SDTSCGDG r1:TDSGCDSX r2:DCDSSXDX r3:GGXXDXTT r4:DGXXTCGT r5:CXSGTXSD r6:CDXTSXSC
#011 Lv02 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=738p(256c)+9o 1046ms
  r0:SDXSCGDG r1:TDGGCDSX r2:DCXSSXDX r3:GGXXDXTT r4:DGTXTCGT r5:CSSGTXSD r6:CDDTSXSC
#012 Lv02 T03 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=701p(256c)+9o 527ms
  r0:SXTGCGDG r1:SDSCCDSX r2:TDSXSXDX r3:DCCSDXTT r4:DGTGTCGT r5:CSSGTXSD r6:CDDTSXSC
#013 Lv02 T04 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=692p(256c)+9o 1004ms
  r0:SSTGCXDG r1:SCSCCTSX r2:TGSXSXDX r3:CXCSDGTT r4:DGTGTDGT r5:CSSGTXSD r6:CDDTSCSC
#014 Lv02 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=625p(256c)+9o 1017ms
  r0:SSDXSXDG r1:SCDDGTSX r2:TGTGCXDX r3:CXSXDGTT r4:DGTGTDGT r5:CSSGTXSD r6:CDDTSCSC
#015 Lv02 T05 [bounty_draft] reply={"p":0} -> pick 0 | tok=548p(256c)+5o 651ms
#016 Lv03 T01 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=896p(384c)+9o 545ms
  r0:DSXCSGTC r1:XCGTTSXG r2:STXTXTXX r3:SSTGXXDS r4:DGGXDXGS r5:TTGDCSCT r6:GGSXTTDD
#017 Lv03 T02 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=754p(256c)+9o 825ms
  r0:DSXSCXXC r1:XCGCSSTC r2:STXTTXXG r3:SSTGXGDS r4:DGGXDSGS r5:TTGDCSCT r6:GGSXTTDD
#018 Lv03 T03 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=803p(256c)+9o 579ms
  r0:XDXTCXXC r1:XSXSCSTC r2:SCGCSXXG r3:SSXGXGDS r4:DGGXDSGS r5:TTGDCSCT r6:GGSXTTDD
#019 Lv03 T04 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=691p(256c)+9o 603ms
  r0:XDDSTXXC r1:XDGXCSTC r2:SSTTCXXG r3:SSXSSGDS r4:DGSXDSGS r5:TTDDCSCT r6:GGSXTTDD
#020 Lv03 T05 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=649p(256c)+9o 446ms
  r0:XGGCTXXC r1:XDDSTSTC r2:DDGXCXXG r3:SSTTCGDS r4:DGXXDSGS r5:TTDDCSCT r6:GGSXTTDD
#021 Lv03 T06 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=694p(256c)+9o 900ms
  r0:XGGCCDTC r1:XDDSTGXC r2:DDGCTXTG r3:SSTTCGDS r4:DGXXDXGS r5:TTDDCGCT r6:GGSXTTDD
#022 Lv03 T06 [bounty_draft] reply={"p":2} -> pick 2 | tok=550p(256c)+5o 779ms
#023 Lv04 T01 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=913p(256c)+9o 557ms
  r0:XXGXXCXS r1:TTGTGXTX r2:GDXXCCXD r3:XGGDDXTD r4:SDCTXGST r5:TCTCTTSG r6:SCSXSDTS
#024 Lv04 T02 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=771p(256c)+9o 965ms
  r0:XXGDCSDS r1:TTGTGCTX r2:GDXXCCXD r3:XGGDDXTD r4:SDCTXGST r5:TCTCTTSG r6:SCSXSDTS
#025 Lv04 T03 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=832p(256c)+9o 723ms
  r0:XGGTSSDS r1:TXSGCSTX r2:GTGDGCXD r3:XDGTCCTD r4:SGXXDXST r5:TDGDXGSG r6:SCSXSDTS
#026 Lv04 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=700p(256c)+9o 566ms
  r0:XGSDGCDS r1:TXCTSSTX r2:GTCGCSXD r3:XDGDGCTD r4:SGGTCCST r5:TDSDDGSG r6:SCSXSDTS
#027 Lv04 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=715p(256c)+9o 524ms
  r0:XGSDGCDS r1:TDDTSSTX r2:GTGCCSXD r3:XDSDGCTD r4:SGCTCCST r5:TDSDDGSG r6:SCSXSDTS
#028 Lv04 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=685p(256c)+9o 992ms
  r0:XTTSCDDS r1:TSXDTCTX r2:GTGCSSXD r3:XDSDGXTD r4:SGCTCTST r5:TDSDDGSG r6:SCSXSDTS
#029 Lv04 T07 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=718p(256c)+9o 682ms
  r0:DCTCGDDS r1:XSCSCCTX r2:GTXDTSXD r3:XDGCSXTD r4:SGSDGTST r5:TSCTCGSG r6:SCSXSDTS
#030 Lv04 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=688p(256c)+9o 521ms
  r0:DCSXXSDS r1:XSTSGDTX r2:GTXDTSXD r3:XDGCSXTD r4:SGSDGTST r5:TSCTCGSG r6:SCSXSDTS
#031 Lv04 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=610p(256c)+9o 837ms
  r0:TDGDXSDS r1:SCTXGDTX r2:DTXDTSXD r3:DDGCSXTD r4:XGSDGTST r5:GTCTCGSG r6:XCSXSDTS
#032 Lv04 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=645p(256c)+9o 803ms
  r0:TDGDXGCT r1:SCTXGSXS r2:DTXDTTGX r3:DDGCSSXD r4:XGSDGXSD r5:GTCTCGSG r6:XCSXSDTS
#033 Lv04 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=717p(256c)+9o 986ms
  r0:TDGDTXCT r1:SCTXXGXS r2:DTXDGSCG r3:DDGCSSCD r4:XGSDGXSD r5:GTCTCGSG r6:XCSXSDTS
#034 Lv04 T11 [bounty_draft] reply={"p":0} -> pick 0 | tok=558p(256c)+5o 558ms
#035 Lv05 T01 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=812p(256c)+9o 693ms
  r0:TCDDGCTX r1:CCSCSTTC r2:TXXTXGGD r3:GTGSXTXX r4:TDTSCXXS r5:CGTTXSDG r6:TSGXTSCG
#036 Lv05 T02 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=764p(256c)+9o 572ms
  r0:TCDDGXCX r1:CCSCCXSC r2:TXXTDCTD r3:GTGSDTTX r4:TDTSSTXS r5:CGTTCSDG r6:TSGXTSCG
#037 Lv05 T03 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=753p(256c)+9o 812ms
  r0:CSCDTTSG r1:TCDTCDCX r2:TXSDGGSC r3:GTXTDDTD r4:TDGSDSTS r5:CGTSCCDG r6:TSGXTTCG
#038 Lv05 T04 [combat] reply={"m":0} -> move 0 | tok=720p(256c)+5o 572ms
  r0:DCXTXGSG r1:DSTDTTCX r2:CCGTCDSC r3:TXGTGGTD r4:CGCSDSTS r5:GTSSCCDG r6:TSXXTTCG
#039 Lv05 T05 [combat] reply={"m":5} -> move 5 | tok=698p(256c)+5o 748ms
  r0:DCDCCGSG r1:DSTXTGCX r2:CCGTCDSC r3:TXGDGGTD r4:CGCSDSTS r5:GTSSCCDG r6:TSXXTTCG
#040 Lv05 T06 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=688p(256c)+9o 662ms
  r0:DXDXTDSG r1:DCDSCGCX r2:CSTCTGSC r3:TCTXCDTD r4:CXGDDSTS r5:GGCSCCDG r6:TTXXTTCG
#041 Lv05 T07 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=674p(256c)+9o 535ms
  r0:TDCGTDSG r1:DSCXCGCX r2:DXDSTGSC r3:CCDCCDTD r4:TSTXDSTS r5:CCTDCCDG r6:TTCSTTCG
#042 Lv05 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=656p(256c)+9o 671ms
  r0:TTGCXDSG r1:GSXSXGCX r2:TDXGTGSC r3:DSSGCDTD r4:DXCSTSTS r5:CCDXCCDG r6:TSTSTTCG
#043 Lv05 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=645p(256c)+9o 566ms
  r0:GSDTXDSG r1:XTGCXGCX r2:XSXSTGSC r3:TTXGCDTD r4:GXCGTSTS r5:CCDXCCDG r6:TSTSTTCG
#044 Lv05 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=698p(256c)+9o 622ms
  r0:GCTTXDSG r1:XSGCXGCX r2:XSGSTGSC r3:TTDGCDTD r4:GCGGTSTS r5:CCDXCCDG r6:TSTSTTCG
#045 Lv05 T10 [power_draft] reply={"p":0} -> pick 0 | tok=588p(256c)+5o 571ms
#046 Lv06 T01 [combat] reply={"m":6} -> move 6 | tok=799p(256c)+5o 596ms
  r0:CGTXDGGT r1:XTGSGSDT r2:XTGGTXGC r3:GDSSDSSD r4:GDCSXCTX r5:SSXDTCTD r6:GTSGDGSD
#047 Lv06 T02 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=766p(256c)+9o 603ms
  r0:CGTCSGGD r1:XTTGDSDS r2:XTGDTXGC r3:GDSCDSST r4:GDCXXCTT r5:SSXDTCTC r6:GTSGDGSX
#048 Lv06 T03 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=802p(256c)+9o 587ms
  r0:CGXCSGGD r1:XTSCGSDS r2:XTXGDXGC r3:GDGDDSST r4:GDSCSCTT r5:SSCTDCTC r6:GTSGTGSX
#049 Lv06 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=705p(256c)+9o 707ms
  r0:DXTCDGCD r1:GGXCXGGS r2:XTSGDSDC r3:DTXDXXGT r4:CDGCGCTT r5:XDCTSCTC r6:XTSGTGSX
#050 Lv06 T05 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=906p(256c)+9o 990ms
  r0:DCDDCXCD r1:GTCSCDGS r2:XGTCDGDC r3:TGXXCGGT r4:CXSTTSTT r5:XDCTXXTC r6:XCSGTGSX
#051 Lv06 T06 [combat] reply={"m":2} -> move 2 | tok=841p(256c)+5o 842ms
  r0:DXCXTDCD r1:GCTTCXGS r2:XTCDCGDC r3:TGCCXGGT r4:CGSGTSTT r5:XDCSXXTC r6:XCSGTGSX
#052 Lv06 T07 [combat] reply={"m":8} -> move 8 | tok=781p(256c)+5o 605ms
  r0:DXSXTDCD r1:GTSTCXGS r2:XTDDCGDC r3:TGTCXGGT r4:CGSGTSTT r5:XDCSXXTC r6:XCSGTGSX
#053 Lv06 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=769p(256c)+9o 559ms
  r0:DXCXTSCX r1:GTCTCDCD r2:XTTDCXGS r3:TGSCXGDC r4:CGSGSGGT r5:XDDCXXTC r6:XCTGTGSX
#054 Lv06 T09 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=740p(256c)+9o 553ms
  r0:DXGGTSCX r1:GSCTCDCD r2:XTCDCXGS r3:TGSCXGDC r4:CGSGSGGT r5:XDDCXXTC r6:XCTGTGSX
#055 Lv06 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=692p(256c)+9o 926ms
  r0:DXTSTDGX r1:GSSGTDCD r2:XTXXCGGS r3:TGSXXSDC r4:CGGTSDGT r5:XDSDXXTC r6:XCTGTXSX
#056 Lv06 T11 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=700p(256c)+9o 556ms
  r0:DCGCCGCX r1:GXSTTDGD r2:TSSCTDCS r3:TGTXXSDC r4:CGGTSDGT r5:XDSDXXTC r6:XCTGTXSX
#057 Lv06 T11 [bounty_draft] reply={"p":1} -> pick 1 | tok=582p(256c)+5o 590ms
#058 Lv07 T01 [combat] reply={"m":4} -> move 4 | tok=847p(256c)+5o 807ms
  r0:STTSXXTS r1:SDCSTCDT r2:GTTCDXDC r3:GTSTTSTX r4:CGTGSSXX r5:TGCCTDTS r6:CXDSDDTS
#059 Lv07 T02 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=800p(256c)+9o 589ms
  r0:STGGSXTS r1:SDGSXCDT r2:GTSSTXDC r3:GSTCDSTX r4:CGCGSSXX r5:TGCCTDTS r6:CXDSDDTS
#060 Lv07 T03 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=765p(256c)+9o 595ms
  r0:STXTTGTS r1:SCDTSSDT r2:GTCGSDDC r3:GDGTCCTX r4:CSTGDSXX r5:TGCCTDTS r6:CXSSDDTS
#061 Lv07 T04 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=755p(256c)+9o 1008ms
  r0:STXSTCXS r1:SCDTTCGT r2:GTCGGDGC r3:GDGTCGTX r4:CSTGSSXX r5:TGCCTDTS r6:CXSSDCTS
#062 Lv07 T05 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=739p(256c)+9o 646ms
  r0:STXGSGTS r1:SCDSTCXT r2:GTCTTCGC r3:GDGTCDTX r4:CSTGSSXX r5:TGCCTDTS r6:CXSSDCTS
#063 Lv07 T06 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=763p(256c)+9o 563ms
  r0:STXGSTGS r1:SCDSTGGT r2:GTCTTGSC r3:GDGTCDTX r4:CSTGSSXX r5:TGCCTDGS r6:CXSSDCXS
#064 Lv07 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=664p(256c)+9o 558ms
  r0:STGGTGTS r1:SCXGSCGT r2:GCDSTXSC r3:GDGTCDTX r4:CSTGSSXX r5:TGCCTDGS r6:CXSSDCXS
#065 Lv07 T08 [combat] reply={"t":1,"m":13} -> tmove 1 13 | tok=1027p(256c)+9o 827ms
  r0:TDTDXGGD r1:GDDXGGSD r2:TSGXGDDG r3:CCTGXGSS r4:CTTDDCDX r5:DSXGTXDX r6:XGCCGGTD
#066 Lv07 T09 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=758p(256c)+9o 447ms
  r0:TDTSTXGD r1:GDDCDGSD r2:TSGSDGDG r3:CCTXCDSS r4:CTTDXGCX r5:DSXGTXDX r6:XGCCGGTD
#067 Lv07 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=744p(256c)+9o 523ms
  r0:TSXGTXGD r1:GDCSCGSD r2:TSDSDGDG r3:CCGXCDSS r4:CTGDXGCX r5:DSXGTXDX r6:XGCCGGTD
#068 Lv07 T10 [bounty_draft] reply={"p":1} -> pick 1 | tok=579p(256c)+5o 727ms
#069 Lv08 T01 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=768p(256c)+9o 556ms
  r0:GTTDCTCT r1:XXTGGTCX r2:TDSGDDXS r3:TSCSDCXS r4:DTDTXXTG r5:CXTGGTSG r6:GGXGXTSD
#070 Lv08 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=782p(256c)+9o 788ms
  r0:GTTDCTXT r1:XXTGGTDC r2:TDSGDGTS r3:TSCSDTCS r4:DTDTXTCG r5:CXTGGDSG r6:GGXGXCSD
#071 Lv08 T03 [combat] reply={"m":3} -> move 3 | tok=798p(256c)+5o 779ms
  r0:GTTDCCXT r1:XXTGGXDC r2:TDSGDCGS r3:TSCSDCCS r4:DTDTXDCG r5:CXTGGDSG r6:GGXGXCSD
#072 Lv08 T04 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=812p(256c)+9o 531ms
  r0:GTTDGCTT r1:XXTGCCXC r2:TDSGGXDS r3:TSCSDDGS r4:DTDTXTCG r5:CXTGGCSG r6:GGXGXCSD
#073 Lv08 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=784p(256c)+9o 659ms
  r0:GTTDXDST r1:XXTDXXTC r2:TDSGGDXS r3:TSCSGCGS r4:DTDTXTTG r5:CXTGGCSG r6:GGXGXXSD
#074 Lv08 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=825p(256c)+9o 810ms
  r0:XTDXXGDT r1:GTTDTGSC r2:XXTDXDTS r3:TDSGGDGS r4:TSCSGCTG r5:DTDTXTSG r6:CXTGGCSD
#075 Lv08 T07 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=763p(256c)+9o 1103ms
  r0:XTSGDDXT r1:GTTXDSCC r2:XXTCXTSS r3:TDSSXXCS r4:TSCSGCTG r5:DTDTXTSG r6:CXTGGCSD
#076 Lv08 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=754p(256c)+9o 633ms
  r0:GTSGXDXT r1:XCSDSSCC r2:GCTCCTSS r3:TDSSDXCS r4:TSCSGCTG r5:DTDTXTSG r6:CXTGGCSD
#077 Lv08 T09 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=731p(256c)+9o 1148ms
  r0:GSSCXDXT r1:XTSSXDCC r2:GCDGCTSS r3:TCTCDXCS r4:TDCSGCTG r5:DTDTXTSG r6:CXTGGCSD
#078 Lv08 T10 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=749p(256c)+9o 560ms
  r0:SCSGGDXT r1:GXGTXDCC r2:GSCGXTSS r3:XTTDGDCS r4:GCTSGCTG r5:TCSCXTSG r6:CXDGGCSD
#079 Lv08 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=715p(256c)+9o 615ms
  r0:SCSGSGDC r1:GXGTDTCT r2:GSCXCGTT r3:XTTDGTDC r4:GCTSXCDS r5:TCSCXTXG r6:CXDGGCCD
#080 Lv08 T12 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=768p(256c)+9o 591ms
  r0:SCSGSTGD r1:GXGTDGCC r2:GSCXCGCT r3:XTTDGTTC r4:GCTSXCCS r5:TCSCXTXG r6:CXDGGCCD
#081 Lv08 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=659p(256c)+9o 847ms
  r0:SCSGDDCX r1:GXGTSCSD r2:GSCXDTXC r3:XTTDCGST r4:GCTSXCGS r5:TCSCXTXG r6:CXDGGCCD
#082 Lv08 T13 [bounty_draft] reply={"p":0} -> pick 0 | tok=587p(256c)+5o 648ms
#083 Lv09 T01 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=837p(256c)+9o 1011ms
  r0:TDTSCSDC r1:CSSXDTGG r2:GTCXGCCX r3:CGSCTGDG r4:GGSSTTCD r5:XSGCGXTD r6:XDGDSGGT
#084 Lv09 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=829p(256c)+9o 554ms
  r0:DTGDCSDG r1:CTCSDTGS r2:GDCXGCCG r3:CXSXTGGC r4:GDTCTTCG r5:XTCCGXTX r6:XDGDSGGT
#085 Lv09 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=739p(256c)+9o 689ms
  r0:DTGDCTGC r1:CTCSDCTS r2:GDCXGSDC r3:CXSXTTSS r4:GDTCTTCS r5:XTCCGXTX r6:XDGDSGGT
#086 Lv09 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=714p(256c)+9o 666ms
  r0:DTGDCDGD r1:CTCSDGTX r2:GDCXGSDD r3:CXSXTTSC r4:GDTCTCCD r5:XTCCGSXX r6:XDGDSGGT
#087 Lv09 T05 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=814p(256c)+9o 591ms
  r0:DCTGGXXD r1:CTGDGSDC r2:GDCGSDGX r3:CXCSTXTC r4:GDSDGSSD r5:XTCSCSXX r6:XDGDSGGT
#088 Lv09 T06 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=733p(256c)+9o 446ms
  r0:DCTXCCSC r1:CTTCSXXD r2:GDCDGXDC r3:CXCGSSGX r4:GDSSTDTC r5:XTCDGSSD r6:XDGDCGGT
#089 Lv09 T07 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=734p(256c)+9o 615ms
  r0:DCSDDCDC r1:CTGCGCSD r2:GDSCSXDC r3:CXCDGSGX r4:GDTGTDTC r5:XTTDGSSD r6:XDGDCGGT
#090 Lv09 T08 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=727p(256c)+9o 888ms
  r0:DSGCXTTC r1:CTSXDCDD r2:GDGDGCSC r3:CXSGSXDX r4:GDDTGSGC r5:XTTSTDTD r6:XDTXCSST
#091 Lv09 T09 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=774p(256c)+9o 971ms
  r0:DDGCXTTC r1:CSGCXCDD r2:GTSXDCSC r3:CDGDGXDX r4:GXSGSSGC r5:XDDSGDTD r6:XDTXCSST
#092 Lv09 T10 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=743p(256c)+9o 542ms
  r0:GDDTSXTC r1:CTGCXTDD r2:XTGCXCSC r3:CSSXDCDX r4:GXGDGXGC r5:XDDGGDTD r6:XDTXCSST
```

</details>
