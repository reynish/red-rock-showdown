# Game 06 — DEFEAT @ LV 8

- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 8** (`defeat`, Level `8/15`, Stage `2`)
- **Final Hero:** LV `8` | HP `0/180` | SHD `0` | ATK `34` | Mult `1.6x`
- **Final Powers (2/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] BUCKSHOT` (T2 tonic, 11g)
- **Bounties Picked (6):** `bandolier_charge`, `bandolier_charge`, `bandolier_charge`, `iron_sights`, `bandolier_charge`, `iron_sights`
- **Combat Telemetry:** `81` swaps | `21` extra turns | `1305` dmg dealt | `377` dmg taken
- **LLM Usage & Timing:** `88` decisions (`0` fallbacks) | Prompt `64,539` tok (Cached `22,784` tok, `35.3%`) | Completion `736` tok | Total `65,275` tok | `66.74s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 13` — (3,6-4,6) 4X ~26dmg +TURN | Dealt 48 dmg; +1 EXTRA TURN |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 20/68hp | `tmove 0 11` — (4,0-4,1) 4X ~26dmg +TURN | Dealt 20 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 3 | 1 | `bounty_draft` | 180/180hp 18atk · [0]SNAP SHOT(T1 3/6) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 2 (HP 180->180) |
| 4 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `tmove 0 11` — (6,2-6,3) 3X ~20dmg | Dealt 20 dmg; Took 11 dmg |
| 5 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 67/87hp | `tmove 0 3` — (2,3-3,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; Took 11 dmg |
| 6 | 2 | `combat` | 158/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 29/87hp | `tmove 0 6` — (3,6-4,6) 3D | (3,6-4,6) 3D |
| 7 | 2 | `combat` | 158/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 29/87hp | `tmove 0 0` — (3,2-4,2) 3C | (3,2-4,2) 3C |
| 8 | 2 | `combat` | 158/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 29/87hp | `tmove 0 7` — (4,5-4,6) 4T +TURN | +1 EXTRA TURN |
| 9 | 2 | `combat` | 158/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 29/87hp | `tmove 0 7` — (4,4-4,5) 4C +TURN | +1 EXTRA TURN |
| 10 | 2 | `combat` | 158/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 29/87hp | `tmove 0 6` — (3,5-4,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 29 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 11 | 2 | `bounty_draft` | 158/180hp 20atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 3 (HP 158->180) |
| 12 | 3 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 9` — (4,2-4,3) 5X ~42dmg +TURN | Dealt 42 dmg; +1 EXTRA TURN |
| 13 | 3 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 35/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 8` — (5,5-6,5) 5D +TURN | +1 EXTRA TURN |
| 14 | 3 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 35/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 4` — (5,5-6,5) 4T +TURN | +1 EXTRA TURN |
| 15 | 3 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 35/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 2` — (3,2-3,3) 3X ~22dmg | Dealt 22 dmg |
| 16 | 3 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 13/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 3` — (2,7-3,7) 3S | (2,7-3,7) 3S |
| 17 | 3 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 13/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,2-1,2) 3T | (0,2-1,2) 3T |
| 18 | 3 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 13/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (1,2-2,2) 3S | +1 EXTRA TURN |
| 19 | 3 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 13/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 5` — (3,1-3,2) 3X ~22dmg | Dealt 13 dmg; KO'd DUST DRIFTER; +1 EXTRA TURN |
| 20 | 3 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (1,5-1,6) 3C | Dealt 35 dmg; Took 11 dmg |
| 21 | 3 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 42/77hp | `tmove 1 0` — (3,1-3,2) 3G +3gold | (3,1-3,2) 3G +3gold |
| 22 | 3 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 42/77hp | `tmove 1 0` — (0,4-0,5) 3C | Took 11 dmg |
| 23 | 3 | `combat` | 158/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 42/77hp | `tmove 1 5` — (3,4-3,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 42 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 24 | 3 | `bounty_draft` | 158/180hp 22atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 4 (HP 158->180) |
| 25 | 4 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 4` — (4,2-4,3) 3X ~24dmg | Dealt 24 dmg |
| 26 | 4 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 74/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,1-1,1) 3C | (0,1-1,1) 3C |
| 27 | 4 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 74/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,5-1,5) 3X ~24dmg | Dealt 24 dmg; Took 14 dmg |
| 28 | 4 | `combat` | 166/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 50/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 14` — (6,5-6,6) 3S+3T | (6,5-6,6) 3S+3T |
| 29 | 4 | `combat` | 166/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 50/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 10` — (5,4-6,4) 3S | (5,4-6,4) 3S |
| 30 | 4 | `combat` | 166/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 50/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,3-1,3) 3D | (0,3-1,3) 3D |
| 31 | 4 | `combat` | 166/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 50/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 4` — (3,6-3,7) 3G +3gold | (3,6-3,7) 3G +3gold |
| 32 | 4 | `combat` | 166/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 50/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 6` — (3,4-4,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 50 dmg; KO'd CATTLE RUSTLER; Took 11 dmg |
| 33 | 4 | `combat` | 155/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 0` — (0,2-1,2) 3S | Took 27 dmg |
| 34 | 4 | `combat` | 128/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 3` — (2,1-2,2) 4G +TURN +4gold | +1 EXTRA TURN |
| 35 | 4 | `combat` | 128/180hp 24atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 0` — (0,6-1,6) 3C | (0,6-1,6) 3C |
| 36 | 4 | `combat` | 128/180hp 24atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 0` — (1,6-2,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 57 dmg; Took 11 dmg |
| 37 | 4 | `combat` | 117/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 24/81hp | `tmove 1 2` — (2,4-3,4) 4C +TURN | +1 EXTRA TURN |
| 38 | 4 | `combat` | 117/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 24/81hp | `tmove 1 0` — (0,4-0,5) 3S | (0,4-0,5) 3S |
| 39 | 4 | `combat` | 117/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 24/81hp | `tmove 1 0` — (0,4-1,4) 3C | (0,4-1,4) 3C |
| 40 | 4 | `combat` | 117/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 24/81hp | `tmove 1 0` — (0,6-0,7) 3T | (0,6-0,7) 3T |
| 41 | 4 | `combat` | 117/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 24/81hp | `tmove 1 8` — (3,4-3,5) 3S | Took 11 dmg |
| 42 | 4 | `combat` | 106/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 24/81hp | `tmove 1 1` — (1,4-1,5) 3D | (1,4-1,5) 3D |
| 43 | 4 | `combat` | 106/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 24/81hp | `tmove 1 3` — (2,5-2,6) 3X ~24dmg | Dealt 24 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 44 | 4 | `bounty_draft` | 106/180hp 24atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 5 (HP 106->142) |
| 45 | 5 | `combat` | 142/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 13` — [target 1] (5,5-6,5) 4S +TURN | Targeted [1] CATTLE RUSTLER; +1 EXTRA TURN |
| 46 | 5 | `combat` | 142/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 103/103hp | `tmove 1 0` — (2,4-2,5) 4X ~41dmg +TURN | Dealt 41 dmg; +1 EXTRA TURN |
| 47 | 5 | `combat` | 142/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 62/103hp | `tmove 1 1` — (1,4-2,4) 4C +TURN | +1 EXTRA TURN |
| 48 | 5 | `combat` | 142/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 62/103hp | `tmove 1 1` — (0,4-0,5) 3X ~28dmg | Dealt 28 dmg |
| 49 | 5 | `combat` | 142/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 34/103hp | `tmove 1 10` — (5,4-5,5) 3D | (5,4-5,5) 3D |
| 50 | 5 | `combat` | 142/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 34/103hp | `tmove 1 7` — (2,3-3,3) 5G +TURN +5gold | +1 EXTRA TURN |
| 51 | 5 | `combat` | 142/180hp 28atk · [0]SNAP SHOT(T1 5/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 34/103hp | `tmove 1 4` — (2,5-2,6) 4T +TURN | Dealt 34 dmg; KO'd CATTLE RUSTLER; +1 EXTRA TURN |
| 52 | 5 | `combat` | 142/180hp 28atk · [0]SNAP SHOT(T1 5/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 6` — (2,5-3,5) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg; +1 EXTRA TURN |
| 53 | 5 | `combat` | 142/180hp 28atk · [0]SNAP SHOT(T1 5/6) | [0]*SALOON BRAWLER 74/141hp | `tmove 0 1` — (2,2-2,3) 3S | Took 15 dmg |
| 54 | 5 | `combat` | 127/180hp 28atk · [0]SNAP SHOT(T1 5/6) | [0]*SALOON BRAWLER 74/141hp | `tmove 0 1` — (0,2-1,2) 3D+3C | (0,2-1,2) 3D+3C |
| 55 | 5 | `combat` | 127/180hp 28atk · [0]SNAP SHOT(T1 5/6) | [0]*SALOON BRAWLER 74/141hp | `tmove 0 0` — (4,4-4,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg; Took 15 dmg |
| 56 | 5 | `combat` | 112/180hp 28atk · [0]SNAP SHOT(T1 2/6) | [0]*SALOON BRAWLER 7/141hp | `tmove 0 0` — (4,0-4,1) 3C | (4,0-4,1) 3C |
| 57 | 5 | `combat` | 112/180hp 28atk · [0]SNAP SHOT(T1 2/6) | [0]*SALOON BRAWLER 7/141hp | `tmove 0 0` — (1,4-1,5) 3C | Took 15 dmg |
| 58 | 5 | `combat` | 97/180hp 28atk · [0]SNAP SHOT(T1 2/6) | [0]*SALOON BRAWLER 7/141hp | `tmove 0 0` — (0,0-1,0) 3X ~28dmg | Dealt 7 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 59 | 5 | `power_draft` | 97/180hp 28atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 2` — Drafted BUCKSHOT (T2 tonic) | Drafted BUCKSHOT (T2 tonic); Started Lv 6 (HP 97->133) |
| 60 | 6 | `combat` | 133/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 4` — (2,2-3,2) 4C +TURN | Dealt 34 dmg; +1 EXTRA TURN |
| 61 | 6 | `combat` | 133/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [0]*DUST OUTLAW 79/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 7` — (4,1-5,1) 3X ~28dmg+3S | Dealt 28 dmg; Took 14 dmg |
| 62 | 6 | `combat` | 119/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [0]*DUST OUTLAW 51/113hp (4/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (1,7-2,7) 3T +3tonic | (1,7-2,7) 3T +3tonic |
| 63 | 6 | `combat` | 119/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 3/11) | [0]*DUST OUTLAW 51/113hp (7/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (1,5-2,5) 3S | (1,5-2,5) 3S |
| 64 | 6 | `combat` | 119/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 3/11) | [0]*DUST OUTLAW 51/113hp (7/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 2` — (0,5-0,6) 3X ~28dmg | Dealt 28 dmg; Took 14 dmg |
| 65 | 6 | `combat` | 105/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 3/11) | [0]*DUST OUTLAW 23/113hp (7/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 6` — (2,4-3,4) 3S | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 66 | 6 | `combat` | 85/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 3/11) | [0]*DUST OUTLAW 23/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (0,3-0,4) 3X ~28dmg | Dealt 23 dmg; KO'd DUST OUTLAW |
| 67 | 6 | `combat` | 85/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 3/11) | [1]*DUST DRIFTER 90/90hp | `tmove 1 1` — (1,6-1,7) 3X ~28dmg | Dealt 28 dmg |
| 68 | 6 | `combat` | 85/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 3/11) | [1]*DUST DRIFTER 62/90hp | `tmove 1 6` — (4,5-4,6) 3D | Took 12 dmg |
| 69 | 6 | `combat` | 73/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 3/11) | [1]*DUST DRIFTER 62/90hp | `move 7` — (4,4-4,5) 3T +3tonic | Cast BUCKSHOT; Dealt 61 dmg; +1 EXTRA TURN |
| 70 | 6 | `combat` | 73/180hp 28atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 0/11) | [1]*DUST DRIFTER 1/90hp | `tmove 1 5` — (2,4-3,4) 3X ~28dmg | Dealt 1 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 71 | 6 | `bounty_draft` | 73/180hp 28atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 0/11) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 7 (HP 73->118) |
| 72 | 7 | `combat` | 118/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 7` — (5,1-5,2) 5C +TURN | +1 EXTRA TURN |
| 73 | 7 | `combat` | 118/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 3` — (5,5-5,6) 4S +TURN | +1 EXTRA TURN |
| 74 | 7 | `combat` | 118/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 1` — (0,2-1,2) 3X ~30dmg+3S | Dealt 30 dmg; Took 43 dmg |
| 75 | 7 | `combat` | 75/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [0]*RATTLER BANDIT 98/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 1` — (1,2-1,3) 3T +3tonic | (1,2-1,3) 3T +3tonic |
| 76 | 7 | `combat` | 75/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 3/11) | [0]*RATTLER BANDIT 98/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 7` — (2,3-2,4) 3S+3T +3tonic | Dealt 36 dmg |
| 77 | 7 | `combat` | 75/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 6/11) | [0]*RATTLER BANDIT 62/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 4` — (1,4-2,4) 4T +TURN +4tonic | Cast BUCKSHOT; Dealt 134 dmg; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 78 | 7 | `combat` | 75/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 2/11) | [1]*DUST OUTLAW 46/118hp (3/9) | `tmove 1 3` — (1,5-2,5) 4G+3C +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 79 | 7 | `bounty_draft` | 75/180hp 30atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 2/11) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 8 (HP 75->111) |
| 80 | 8 | `combat` | 111/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (0,5-1,5) 3X ~34dmg+3C | Dealt 34 dmg; Took 17 dmg |
| 81 | 8 | `combat` | 94/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [0]*DYNAMITE KID 106/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (1,3-1,4) 3T +3tonic | (1,3-1,4) 3T +3tonic |
| 82 | 8 | `combat` | 94/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 3/11) | [0]*DYNAMITE KID 106/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 0` — (0,5-1,5) 3C | (0,5-1,5) 3C |
| 83 | 8 | `combat` | 94/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 3/11) | [0]*DYNAMITE KID 106/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 5` — (4,3-5,3) 3S | (4,3-5,3) 3S |
| 84 | 8 | `combat` | 94/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 3/11) | [0]*DYNAMITE KID 106/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `move 0` — (0,6-0,7) 3G +3gold | Took 17 dmg |
| 85 | 8 | `combat` | 77/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 3/11) | [0]*DYNAMITE KID 106/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 4` — (3,4-3,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 90 dmg; Took 17 dmg |
| 86 | 8 | `combat` | 60/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 3/11) | [0]*DYNAMITE KID 16/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 7` — (4,1-4,2) 3D | (4,1-4,2) 3D |
| 87 | 8 | `combat` | 60/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 6/11) | [0]*DYNAMITE KID 16/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 2` — (1,6-1,7) 3D | (1,6-1,7) 3D |
| 88 | 8 | `combat` | 60/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 6/11) | [0]*DYNAMITE KID 16/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 3` — (5,5-6,5) 3T +3tonic | Enemy cast DYNAMITE KID: TNT TOSS, DUST OUTLAW: SIX-SHOOTER; Took 60 dmg; Defeated on Lv 8 |

<details>
<summary>Board States & Raw JSON Replies by Turn (88 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":13} -> move 13 | tok=962p(384c)+5o 675ms
  r0:DCGSXGTS r1:CDXXDTTC r2:XGXXGTGX r3:XDTDXXGX r4:CXDDXDXG r5:XSTTSSGD r6:DTDTCXCX
#002 Lv01 T02 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=857p(256c)+9o 1079ms
  r0:DCCTDTTG r1:CDGSGGTS r2:XGXXDTCC r3:XDTDGTCX r4:CXDDXDTG r5:XSTTSSTD r6:DTDTCXCX
#003 Lv01 T02 [bounty_draft] reply={"p":0} -> pick 0 | tok=559p(256c)+5o 736ms
#004 Lv02 T01 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=765p(384c)+9o 579ms
  r0:SXTXTSXD r1:XGGCTCCX r2:DGGCSGGC r3:TSSGTDCD r4:GGXDSSDG r5:DSXGCDTD r6:TDCXCGTC
#005 Lv02 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=759p(256c)+9o 1018ms
  r0:CGTDTSXD r1:SCSSTCCX r2:XGGCSGGC r3:DTCGTDCD r4:TSTDSSDG r5:DSGGCDTD r6:TDSCCGTC
#006 Lv02 T03 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=738p(256c)+9o 561ms
  r0:CCSCCSGT r1:SGSXDGTS r2:XCTDCTSC r3:DTCCSDCD r4:TSTDSSDG r5:DSGGCDTD r6:TDSCCGTC
#007 Lv02 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=647p(256c)+9o 566ms
  r0:DTTCCXSC r1:CCSXDSGT r2:SGSDCGTS r3:XCTCSTSC r4:DSCDSSCG r5:DSGGCDTD r6:TDSCCGTC
#008 Lv02 T05 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=725p(256c)+9o 967ms
  r0:DGCXSDGC r1:CTTCCXST r2:SCSXDSGS r3:XGSDCGTC r4:DSTDSTCG r5:DSGGCDTD r6:TDSCCGTC
#009 Lv02 T06 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=735p(256c)+9o 641ms
  r0:DGCXSDDC r1:CTTCCXDT r2:SCSXDSCS r3:XGSDCGSC r4:DSTDSCGG r5:DSGGCDSD r6:TDSCCGGC
#010 Lv02 T07 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=791p(256c)+9o 1050ms
  r0:DGCXGDDC r1:CTTCXXDT r2:SCSXGSCS r3:XGSDTGSC r4:DSTDSSGG r5:DSGGCDSD r6:TDSCDGGC
#011 Lv02 T07 [bounty_draft] reply={"p":1} -> pick 1 | tok=559p(256c)+5o 744ms
#012 Lv03 T01 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=918p(256c)+9o 661ms
  r0:SDGTSTCD r1:GXXGGXST r2:GCXTXCDD r3:DTDXDDCC r4:XXSXGDTC r5:DDXSTTDD r6:STXGDDXC
#013 Lv03 T02 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=792p(256c)+9o 667ms
  r0:CDSXSTCD r1:SDCGGXST r2:GXTTXCDD r3:GCGXDDCC r4:DTXSGDTC r5:DDXSTTDD r6:STDGDDXC
#014 Lv03 T03 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=681p(256c)+9o 590ms
  r0:CDSXSDCT r1:SDCGGXCS r2:GXTTXSSG r3:GCGXDTDG r4:DTXSGXCD r5:DDXSTCTT r6:STDGDTXD
#015 Lv03 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=701p(256c)+9o 1237ms
  r0:CDSXCSXT r1:SDCGSDCT r2:GXTTGXCS r3:GCGXXSSG r4:DTXSDTDG r5:DDXSGXCD r6:STDGDCXD
#016 Lv03 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=706p(256c)+9o 490ms
  r0:XGTXCSXT r1:CDGGSDCT r2:SDCTGXCS r3:GXSGXSSG r4:GCSSDTDG r5:DTCSGXCD r6:STTGDCXD
#017 Lv03 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=710p(256c)+9o 906ms
  r0:XTSTCCSS r1:CDTXSSXT r2:SDCTGDCT r3:GXSGXXCG r4:GCSSDTDG r5:DTCSGXCD r6:STTGDCXD
#018 Lv03 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=682p(256c)+9o 1084ms
  r0:XGCTCTDC r1:CDSXSCXT r2:SDCTGDCT r3:GXSGXXCG r4:GCSSDTDG r5:DTCSGXCD r6:STTGDCXD
#019 Lv03 T08 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=726p(256c)+9o 484ms
  r0:XGDTCTDC r1:CDTXSCXT r2:SDXTGDCT r3:GXGGXXCG r4:GCXSDTDG r5:DTTSGXCD r6:STTGDCXD
#020 Lv03 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=645p(256c)+9o 942ms
  r0:XGCTCTDC r1:CDDXSCXT r2:SDTTGDCT r3:GGCGXXCG r4:GCSSDTDG r5:DTDSGXCD r6:STDGDCXD
#021 Lv03 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=617p(256c)+9o 584ms
  r0:XGCTCDDX r1:CDDXCTCG r2:SDTTSXTX r3:GGCGGDSC r4:GCSSDTTG r5:DTDSGXSD r6:STDGDCGD
#022 Lv03 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=656p(256c)+9o 663ms
  r0:XGSTGCSX r1:CDCTCTCG r2:SDDXCXTX r3:GCTTSDSC r4:GCSSDTTG r5:DTDSGXSD r6:STDGDCGD
#023 Lv03 T12 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=757p(256c)+9o 529ms
  r0:XGSDTGSX r1:CDSTSCCG r2:SDCTXSTX r3:GCDXDGSC r4:GCTTGTTG r5:DTDSGTSD r6:STDGDCGD
#024 Lv03 T12 [bounty_draft] reply={"p":2} -> pick 2 | tok=556p(256c)+5o 758ms
#025 Lv04 T01 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=693p(256c)+9o 661ms
  r0:CTSCGCSD r1:DSSTXTDD r2:SGGCTSSG r3:XDCTGCTC r4:DXXGSDSC r5:STTXCCTT r6:DTSXTSDD
#026 Lv04 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=668p(256c)+9o 584ms
  r0:DCTSGXSD r1:CGCDGCDD r2:DTSCXTSG r3:XGGDTSTC r4:DDCTGCSC r5:SXGCSDTT r6:DTSTTSDD
#027 Lv04 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=719p(256c)+9o 692ms
  r0:CTGSXCXD r1:DGTDGXSD r2:DTSCGCDG r3:XGGDXSSC r4:DDCTGCSC r5:SXGCSDTT r6:DTSTTSDD
#028 Lv04 T04 [combat] reply={"t":0,"m":14} -> tmove 0 14 | tok=826p(256c)+9o 660ms
  r0:CTGSTSCT r1:DGTDGDSD r2:DTSCGCSD r3:XGGDXCDG r4:DDCTGSSC r5:SXGCSCSC r6:DTSTTSTT
#029 Lv04 T05 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=761p(256c)+9o 749ms
  r0:CSDXGTDT r1:DTGDGTXD r2:DGTSTSDD r3:XTSDGDGG r4:DDCDXCSC r5:SXGTGSSC r6:DTSCSCDT
#030 Lv04 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=689p(256c)+9o 684ms
  r0:SSDXDCCT r1:CSDDGTCD r2:DTGSGTGX r3:DGTDTSXG r4:XTSCGDGC r5:SXGTXCSC r6:DTSCGCDT
#031 Lv04 T07 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=675p(256c)+9o 607ms
  r0:GCCTSDCT r1:CSDXGCCD r2:DTGSGTGX r3:DGTDSCXG r4:XTSCGDGC r5:SXGTXCSC r6:DTSCGCDT
#032 Lv04 T08 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=772p(256c)+9o 513ms
  r0:GXCTSSCS r1:CDDXGCGT r2:DTGSGXDD r3:DCGDSDDX r4:XSSCGCCX r5:SXGTXTSC r6:DTSCGDDT
#033 Lv04 T09 [combat] reply={"m":0} -> move 0 | tok=764p(256c)+5o 623ms
  r0:XTSXDCXS r1:GXGXGSCT r2:CGSCSCGD r3:DXSTCXDX r4:TCTXSCCX r5:STGTXTSC r6:DTSCGDDT
#034 Lv04 T10 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=761p(256c)+9o 1011ms
  r0:DTGDCCXS r1:GTGTGSCT r2:CGDCSCGD r3:DXGGCXDX r4:TCSXSCCX r5:STGTXTSC r6:DTSCGDDT
#035 Lv04 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=687p(256c)+9o 558ms
  r0:DTSDCCXS r1:GTSTGSCT r2:CDXCSCGD r3:DXTGCXDX r4:TCSXSCCX r5:STGTXTSC r6:DTSCGDDT
#036 Lv04 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=697p(256c)+9o 931ms
  r0:DTSDDGXD r1:GTSTGGXT r2:CDXCSCGD r3:DXTGCXDX r4:TCSXSCCX r5:STGTXTSC r6:DTSCGDDT
#037 Lv04 T13 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=689p(256c)+9o 582ms
  r0:DTSDTCCD r1:GTSTDGTT r2:CDXCSCCD r3:DXTGCXSD r4:TCSXSCCX r5:STGTXTSC r6:DTSCGDDT
#038 Lv04 T14 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=644p(256c)+9o 810ms
  r0:DTSSGSDD r1:GTSDTCCT r2:CDXTDGTD r3:DXTGSXSD r4:TCSXSCCX r5:STGTXTSC r6:DTSCGDDT
#039 Lv04 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=640p(256c)+9o 622ms
  r0:DTSGCGDD r1:GSSDTCCT r2:CDXTDGTD r3:DTTGSXSD r4:CTSXSCCX r5:SDGTXTSC r6:DXSCGDDT
#040 Lv04 T16 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=658p(256c)+9o 580ms
  r0:DDCGDXST r1:GTSGTGTD r2:CSSDDGTX r3:DDXGSXSS r4:CTSXSCCX r5:SDGTXTSC r6:DXSCGDDT
#041 Lv04 T17 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=731p(256c)+9o 629ms
  r0:DDCCDCCS r1:GTSSDXSD r2:CSSDTGGX r3:DDXDSXSS r4:CTSXSCCX r5:SDGTXTSC r6:DXSCGDDT
#042 Lv04 T18 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=660p(256c)+9o 1238ms
  r0:DCGXCXDT r1:GDGGSDXS r2:CTCSDCCD r3:DDSTDXSX r4:CTCSSCCX r5:SDGTXTSC r6:DXSCGDDT
#043 Lv04 T19 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=739p(256c)+9o 691ms
  r0:DCGXGSTT r1:GDGGCXDS r2:CTCSDSXD r3:DDSTTXSX r4:CTCSSCCX r5:SDGTXTSC r6:DXSCGDDT
#044 Lv04 T19 [bounty_draft] reply={"p":1} -> pick 1 | tok=557p(256c)+5o 1008ms
#045 Lv05 T01 [combat] reply={"t":1,"m":13} -> tmove 1 13 | tok=825p(256c)+9o 624ms
  r0:DDTSDXCG r1:XTXCXCCS r2:CGDGDXXC r3:XCDSXCDG r4:GTTCCDTD r5:TCSDSCSS r6:GSTDDSTD
#046 Lv05 T02 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=833p(256c)+9o 626ms
  r0:DDTSSXTX r1:XTXCDXCG r2:CGDGXCCS r3:XCDSDXXC r4:GTTCXCDG r5:TCSDCDTD r6:GSTDDCTD
#047 Lv05 T03 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=812p(256c)+9o 740ms
  r0:DDTSSTTX r1:XTXCDCCG r2:CGDGCGCS r3:XCDSDDXC r4:GTTCXCDG r5:TCSDCDTD r6:GSTDDCTD
#048 Lv05 T04 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=782p(256c)+9o 1068ms
  r0:DDCDXCXX r1:XTXSSTTG r2:CGDGDGCS r3:XCDSDDXC r4:GTTCXCDG r5:TCSDCDTD r6:GSTDDCTD
#049 Lv05 T05 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=804p(256c)+9o 640ms
  r0:DDCGDSGS r1:XTXDTGSG r2:CGDSCGTS r3:XCDGSTCC r4:GTTSDGXG r5:TCSDXDTD r6:GSTDDCTD
#050 Lv05 T06 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=788p(256c)+9o 1263ms
  r0:DDTGGTDG r1:XTSXXGXT r2:CGGSGGTS r3:XCCGDTCC r4:GTTSTGXG r5:TCSDCXTD r6:GSTDSCTD
#051 Lv05 T07 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=741p(256c)+9o 534ms
  r0:DSCXTTDG r1:XDTGGTXT r2:CTSXXGTS r3:XCCSDTCC r4:GTTSTGXG r5:TCSDCXTD r6:GSTDSCTD
#052 Lv05 T08 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=758p(256c)+9o 523ms
  r0:DSCDGCDG r1:XDTXTTXT r2:CTSGGDGS r3:XCCSDGCC r4:GTTSTGXG r5:TCSDCXTD r6:GSTDSCTD
#053 Lv05 T09 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=659p(256c)+9o 1082ms
  r0:DSCSCSGG r1:XDTDGCDT r2:CTSXTTXS r3:XCCSDDCC r4:GTTSTGXG r5:TCSDCXTD r6:GSTDSCTD
#054 Lv05 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=630p(256c)+9o 913ms
  r0:DCDCDSGG r1:DDCGDCDT r2:CSTSGTXS r3:CDTXTDCC r4:XTXGDGXG r5:GCCDTXTD r6:GCTXCCTD
#055 Lv05 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=601p(256c)+9o 1024ms
  r0:XTXTDSGG r1:DSCGDCDT r2:CSTSGTXS r3:CDDXTDCC r4:XXGGDGXG r5:GCCDTXTD r6:GCTXCCTD
#056 Lv05 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=627p(256c)+9o 547ms
  r0:SGCCSSGG r1:XTXTDCDT r2:DSXGXTXS r3:CSCSGDCC r4:CDTDTDXG r5:GCCDTXTD r6:GCTXCCTD
#057 Lv05 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=646p(256c)+9o 708ms
  r0:SXTCSSGG r1:XGCCDCDT r2:DDXTXTXS r3:CSXGGDCC r4:DGCSDDXG r5:GSCDTXTD r6:GSTXCCTD
#058 Lv05 T14 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=697p(256c)+9o 569ms
  r0:SXXGXSGG r1:XGTCSDDT r2:DDXTXTXS r3:CSTGGDCC r4:DGCSDDXG r5:GSCDTXTD r6:GSTXCCTD
#059 Lv05 T14 [power_draft] reply={"p":2} -> pick 2 | tok=587p(256c)+5o 785ms
#060 Lv06 T01 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=866p(256c)+9o 859ms
  r0:XTSXSGTC r1:XDDCXTGC r2:GTCDSXXT r3:SCGCCSDD r4:GSXXSSCG r5:GXSSCGXD r6:SGXGTDTD
#061 Lv06 T02 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=819p(256c)+9o 894ms
  r0:XGTSTXXC r1:XTSXTGTC r2:GDDCXTGT r3:STGDTSDD r4:GSXXDSCG r5:GXSSCGXD r6:SGXGTDTD
#062 Lv06 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=735p(256c)+9o 468ms
  r0:CSCDGSDC r1:TSCGSTTC r2:GCGTCGGT r3:DGTSXSDD r4:XTSXTSCG r5:XTGCCGXD r6:SGXGTDTD
#063 Lv06 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=730p(256c)+9o 835ms
  r0:CSCDGCCX r1:TSCGSSDS r2:GCGTCGGT r3:DGTSXSDS r4:XTSXTSCC r5:XTGCCGXC r6:SGXGTDTG
#064 Lv06 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=775p(256c)+9o 1002ms
  r0:GXDDGDXC r1:CSGGSXCX r2:TSGTCXDS r3:DGDSXSGT r4:XTSXTGDS r5:XTGCCGXC r6:SGXGTDTG
#065 Lv06 T06 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=843p(256c)+9o 556ms
  r0:GXSDDCDC r1:CSDGTTCX r2:TSGDSTDS r3:DGDTCSST r4:XTSSTCDS r5:XTGCCDXC r6:SGXGTDTG
#066 Lv06 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=892p(256c)+9o 757ms
  r0:GXXDXSCC r1:CSSDXCDX r2:TSGGTTCS r3:DGDTCTDT r4:XTSSTCDS r5:XTGCCDXC r6:SGXGTDTG
#067 Lv06 T08 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=724p(256c)+9o 562ms
  r0:GGDGSTCC r1:CSSDXXDX r2:TSGGTCCS r3:DGDTDSDT r4:XTSSXCDS r5:XTGCTDXC r6:SGXGTDTG
#068 Lv06 T09 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=756p(256c)+9o 969ms
  r0:GGDGGDTC r1:CSSDSTCD r2:TSGGCGCS r3:DGDTDSDT r4:XTSSXCDS r5:XTGCTDXC r6:SGXGTDTG
#069 Lv06 T10 [combat] reply={"m":7} -> move 7 | tok=780p(256c)+5o 635ms
  r0:GGDGXTDC r1:CSSDGTTD r2:TSGGSDDS r3:DGDTCSGT r4:XTSSXTTS r5:XTGCTGXC r6:SGXGTSTG
#070 Lv06 T11 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=754p(256c)+9o 836ms
  r0:GGDGXTXC r1:CSSDXTDD r2:TSGGTDDS r3:DGDTXSGT r4:XTSSGXTS r5:XTGCSGXC r6:SGXGCSTG
#071 Lv06 T11 [bounty_draft] reply={"p":2} -> pick 2 | tok=584p(256c)+5o 1174ms
#072 Lv07 T01 [combat] reply={"m":7} -> move 7 | tok=865p(256c)+5o 897ms
  r0:SXCCDDXS r1:XXSDCTSC r2:SGXGTXCD r3:XDGTDSDX r4:TTCXCSTT r5:XCTCCGSD r6:DDCSDSDD
#073 Lv07 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=746p(256c)+9o 502ms
  r0:SXCCDDXS r1:XXSCDTSC r2:SGTDCXCD r3:XDCGTSDX r4:TTSTDSTT r5:XTXXCGSD r6:DDGSDSDD
#074 Lv07 T03 [combat] reply={"m":1} -> move 1 | tok=825p(256c)+5o 552ms
  r0:SXXSSTXS r1:XXSSTXXC r2:SGTCDXSD r3:XDCGTCDX r4:TTSTDDTT r5:XTXXCTGD r6:DDGSDXDD
#075 Lv07 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=794p(256c)+9o 805ms
  r0:DGCTCCTS r1:SDSTTGXC r2:SXTSDSSD r3:XGTCTCDX r4:TDCGDDTT r5:TTSTCTGD r6:DDGSDXDD
#076 Lv07 T05 [combat] reply={"m":7} -> move 7 | tok=911p(256c)+5o 673ms
  r0:DTDTTCTS r1:SDSTCGXC r2:SXTSTSSD r3:XGDSDTDX r4:TDCGDDTT r5:TTSTCTGD r6:DDGSDXDD
#077 Lv07 T06 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=850p(256c)+9o 985ms
  r0:DTDCGCGG r1:SDSTGTTS r2:SXTCTGCC r3:XGDSCCTD r4:TDCGDGXX r5:TTSTCTGD r6:DDGSDXDD
#078 Lv07 T07 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=833p(256c)+9o 712ms
  r0:DTDCTDTG r1:SDSGGCGS r2:SXTCGGCC r3:XGDSCCTD r4:TDCGDGXX r5:TTSTCTGD r6:DDGSDXDD
#079 Lv07 T07 [bounty_draft] reply={"p":0} -> pick 0 | tok=584p(256c)+5o 915ms
#080 Lv08 T01 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=771p(256c)+9o 539ms
  r0:TCXSTXCC r1:TSDDTCXX r2:CXGTSGDS r3:CDCTXTCX r4:XTCGDSCT r5:SDTCSXGD r6:GXGGTGXX
#081 Lv08 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=763p(256c)+9o 880ms
  r0:TCXSTXDX r1:TSDDTDCC r2:CXGTSGGC r3:CDCTXGDS r4:XTCGDTCX r5:SDTCSSCT r6:GXGGTGGD
#082 Lv08 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=725p(256c)+9o 740ms
  r0:TCXCSCGX r1:TSDGTXCC r2:CXGTSGGC r3:CDCSXGDS r4:XTCGDTCX r5:SDTCSSCT r6:GXGGTGGD
#083 Lv08 T04 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=759p(256c)+9o 690ms
  r0:TTDDSTCG r1:TCXCTXGX r2:CSDGSGGC r3:CXGTXGDS r4:XDCSDTCX r5:STCGSSCT r6:XDTCTGGD
#084 Lv08 T05 [combat] reply={"m":0} -> move 0 | tok=762p(256c)+5o 568ms
  r0:TTDGCXCG r1:TCXXSTGX r2:CSDCTXGC r3:CXGGSGDS r4:XDCTXGCX r5:STCGDTCT r6:XDTCTGGD
#085 Lv08 T06 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=770p(256c)+9o 700ms
  r0:TTDGCGTS r1:TCXXSXTD r2:CSDCTTSC r3:CXGGSGDS r4:XDCTXGCX r5:STCGDTCT r6:XDTCTGGD
#086 Lv08 T07 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=778p(256c)+9o 828ms
  r0:TTGCSGTS r1:TTCSCXTD r2:CCDGSTSC r3:CSDCTSDS r4:XDCTXGCX r5:STCGDTCT r6:XDTCTGGD
#087 Lv08 T08 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=776p(256c)+9o 903ms
  r0:SDGCSGXS r1:TTDSCXXD r2:CCXGSSDC r3:CSGCTSDS r4:XCCTXGCX r5:STCGDTCT r6:XDTCTGGD
#088 Lv08 T09 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=705p(256c)+9o 723ms
  r0:SDSCDTDS r1:TTDSSGDX r2:CCXGCXTC r3:CSGCTSXS r4:XCDTXGCX r5:STXGDTCT r6:XDGTTGGD
```

</details>
