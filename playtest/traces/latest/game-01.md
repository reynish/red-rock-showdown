# Game 01 — DEFEAT @ LV 10

- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 10** (`defeat`, Level `10/15`, Stage `2`)
- **Final Hero:** LV `10` | HP `0/240` | SHD `0` | ATK `38` | Mult `1.3x`
- **Final Powers (2/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] DYNAMITE TOSS` (T2 dynamite, 11g)
- **Bounties Picked (8):** `iron_sights`, `bandolier_charge`, `iron_sights`, `bandolier_charge`, `iron_sights`, `iron_sights`, `saloon_tonic`, `saloon_tonic`
- **Combat Telemetry:** `112` swaps | `30` extra turns | `1953` dmg dealt | `549` dmg taken
- **LLM Usage & Timing:** `121` decisions (`0` fallbacks) | Prompt `91,915` tok (Cached `30,848` tok, `33.6%`) | Completion `985` tok | Total `92,900` tok | `92.57s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `tmove 0 2` — (2,5-3,5) 3G+3C +3gold | Cast SNAP SHOT; Dealt 55 dmg |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 13/68hp | `tmove 0 0` — (0,3-1,3) 3S | (0,3-1,3) 3S |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 13/68hp | `tmove 0 4` — (3,5-4,5) 3X ~18dmg | Dealt 13 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 4 | 1 | `bounty_draft` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 2 (HP 180->180) |
| 5 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 0` — (0,2-1,2) 3X ~22dmg | Dealt 22 dmg; Took 11 dmg |
| 6 | 2 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 65/87hp | `tmove 0 10` — (5,4-5,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 7 | 2 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 65/87hp | `move 0` — (0,3-1,3) 3T | Cast SNAP SHOT; Dealt 36 dmg |
| 8 | 2 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 29/87hp | `move 0` — (1,0-1,1) 3T | (1,0-1,1) 3T |
| 9 | 2 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 29/87hp | `tmove 0 0` — (1,3-1,4) 3S | (1,3-1,4) 3S |
| 10 | 2 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 29/87hp | `tmove 0 0` — (0,0-0,1) 3X ~22dmg | Dealt 22 dmg |
| 11 | 2 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 7/87hp | `move 11` — (5,6-6,6) 3T | Took 11 dmg |
| 12 | 2 | `combat` | 158/180hp 22atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 7/87hp | `move 17` — (4,6-5,6) 4G +TURN +4gold | +1 EXTRA TURN |
| 13 | 2 | `combat` | 158/180hp 22atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 7/87hp | `move 11` — (3,4-4,4) 6C +TURN | Dealt 7 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 14 | 2 | `bounty_draft` | 158/180hp 22atk · [0]SNAP SHOT(T1 8/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 3 (HP 158->180) |
| 15 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 11` — (4,5-4,6) 4S +TURN | +1 EXTRA TURN |
| 16 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 3` — (4,2-5,2) 3X ~24dmg | Dealt 24 dmg |
| 17 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (1,4-2,4) 3D | Took 11 dmg |
| 18 | 3 | `combat` | 169/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,4-0,5) 3T | Took 13 dmg |
| 19 | 3 | `combat` | 156/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,7-1,7) 3S | Took 11 dmg |
| 20 | 3 | `combat` | 145/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 4` — (3,4-4,4) 3G +3gold | (3,4-4,4) 3G +3gold |
| 21 | 3 | `combat` | 145/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 7` — (5,0-5,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; Took 24 dmg |
| 22 | 3 | `combat` | 121/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 7/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (1,1-1,2) 3G +3gold | (1,1-1,2) 3G +3gold |
| 23 | 3 | `combat` | 121/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 7/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (1,3-1,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 53 dmg; KO'd DUST DRIFTER; +1 EXTRA TURN |
| 24 | 3 | `combat` | 121/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 31/77hp | `tmove 1 0` — (1,0-1,1) 3T | (1,0-1,1) 3T |
| 25 | 3 | `combat` | 121/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 31/77hp | `tmove 1 10` — (4,4-5,4) 5T +TURN | +1 EXTRA TURN |
| 26 | 3 | `combat` | 121/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 31/77hp | `tmove 1 1` — (0,6-0,7) 3X ~24dmg | Dealt 24 dmg; Took 11 dmg |
| 27 | 3 | `combat` | 110/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 7/77hp | `tmove 1 0` — (0,1-1,1) 3D | Took 11 dmg |
| 28 | 3 | `combat` | 99/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 7/77hp | `tmove 1 8` — (5,1-6,1) 3D | (5,1-6,1) 3D |
| 29 | 3 | `combat` | 99/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 7/77hp | `tmove 1 5` — (5,4-6,4) 4D +TURN | +1 EXTRA TURN |
| 30 | 3 | `combat` | 99/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 7/77hp | `tmove 1 1` — (1,2-2,2) 4G +TURN +4gold | +1 EXTRA TURN |
| 31 | 3 | `combat` | 99/180hp 24atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 7/77hp | `tmove 1 2` — (1,2-1,3) 3X ~24dmg | Dealt 7 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 32 | 3 | `bounty_draft` | 99/180hp 24atk · [0]SNAP SHOT(T1 4/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 4 (HP 99->135) |
| 33 | 4 | `combat` | 135/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 13` — (5,3-5,4) 4X ~41dmg +TURN | Dealt 41 dmg; +1 EXTRA TURN |
| 34 | 4 | `combat` | 135/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 57/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,7-1,7) 3X ~28dmg | Dealt 28 dmg; Took 14 dmg |
| 35 | 4 | `combat` | 121/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 29/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,4-0,5) 3T | +1 EXTRA TURN |
| 36 | 4 | `combat` | 121/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 29/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (1,5-1,6) 4S +TURN | +1 EXTRA TURN |
| 37 | 4 | `combat` | 121/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 29/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 2` — (2,5-3,5) 4D +TURN | +1 EXTRA TURN |
| 38 | 4 | `combat` | 121/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 29/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 2` — (2,4-3,4) 4X ~41dmg +TURN | Dealt 29 dmg; KO'd CATTLE RUSTLER; +1 EXTRA TURN |
| 39 | 4 | `combat` | 121/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 8` — (5,0-6,0) 3D | Took 11 dmg |
| 40 | 4 | `combat` | 110/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 0` — (0,1-0,2) 3X ~28dmg | Dealt 28 dmg |
| 41 | 4 | `combat` | 110/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 53/81hp | `tmove 1 3` — (3,4-4,4) 3X ~28dmg+3T | Dealt 28 dmg; Took 11 dmg |
| 42 | 4 | `combat` | 99/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 25/81hp | `tmove 1 3` — (1,5-1,6) 3X ~28dmg+3S | Dealt 25 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 43 | 4 | `bounty_draft` | 99/180hp 28atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 5 (HP 99->144) |
| 44 | 5 | `combat` | 144/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 1` — (0,2-1,2) 3X ~30dmg | Dealt 30 dmg |
| 45 | 5 | `combat` | 144/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 111/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 4` — (2,4-2,5) 3X ~30dmg | Dealt 30 dmg |
| 46 | 5 | `combat` | 144/180hp 30atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 81/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 0` — (0,4-1,4) 3C | Took 14 dmg |
| 47 | 5 | `combat` | 130/180hp 30atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 81/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 0` — (0,5-0,6) 3D | (0,5-0,6) 3D |
| 48 | 5 | `combat` | 130/180hp 30atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 81/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 8` — (6,4-6,5) 3S | (6,4-6,5) 3S |
| 49 | 5 | `combat` | 130/180hp 30atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 81/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 5` — (4,2-4,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 64 dmg |
| 50 | 5 | `combat` | 130/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 17/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 4` — (5,6-6,6) 3C | Took 27 dmg |
| 51 | 5 | `combat` | 103/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 17/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 3` — (6,1-6,2) 3X ~30dmg | Dealt 17 dmg; KO'd SALOON BRAWLER |
| 52 | 5 | `combat` | 103/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [1]*CATTLE RUSTLER 103/103hp | `move 6` — (5,3-6,3) 3C | Dealt 36 dmg; Took 25 dmg |
| 53 | 5 | `combat` | 78/180hp 30atk · [0]SNAP SHOT(T1 3/6) | [1]*CATTLE RUSTLER 67/103hp | `tmove 1 7` — (3,4-4,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 64 dmg |
| 54 | 5 | `combat` | 78/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [1]*CATTLE RUSTLER 3/103hp | `tmove 1 1` — (0,4-1,4) 4C +TURN | +1 EXTRA TURN |
| 55 | 5 | `combat` | 78/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [1]*CATTLE RUSTLER 3/103hp | `tmove 1 0` — (1,1-1,2) 3X ~30dmg | Dealt 3 dmg; KO'd CATTLE RUSTLER; Cleared Lv 5 -> power_draft |
| 56 | 5 | `power_draft` | 78/180hp 30atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Drafted DYNAMITE TOSS (T2 dynamite) | Drafted DYNAMITE TOSS (T2 dynamite); Started Lv 6 (HP 78->114) |
| 57 | 6 | `combat` | 114/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 2` — (0,5-1,5) 4S +TURN | +1 EXTRA TURN |
| 58 | 6 | `combat` | 114/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 1 10` — [target 1] (4,1-4,2) 3X ~30dmg+3T | Targeted [1] DUST DRIFTER; Dealt 30 dmg; Took 34 dmg |
| 59 | 6 | `combat` | 80/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [0]DUST OUTLAW 113/113hp (0/9) · [1]*DUST DRIFTER 60/90hp | `move 8` — (2,3-2,4) 3D+3T +3dynamite | (2,3-2,4) 3D+3T +3dynamite |
| 60 | 6 | `combat` | 80/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 6/11) | [0]DUST OUTLAW 113/113hp (0/9) · [1]*DUST DRIFTER 60/90hp | `tmove 1 5` — (2,4-3,4) 3S | Took 20 dmg |
| 61 | 6 | `combat` | 60/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 6/11) | [0]DUST OUTLAW 113/113hp (0/9) · [1]*DUST DRIFTER 60/90hp | `tmove 1 10` — (5,2-5,3) 3S | (5,2-5,3) 3S |
| 62 | 6 | `combat` | 60/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 6/11) | [0]DUST OUTLAW 113/113hp (6/9) · [1]*DUST DRIFTER 60/90hp | `tmove 1 7` — (3,3-4,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 60 dmg; KO'd DUST DRIFTER |
| 63 | 6 | `combat` | 60/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 6/11) | [0]*DUST OUTLAW 113/113hp (6/9) | `tmove 0 0` — (0,2-1,2) 3G+3C +3gold | Cast SNAP SHOT; Dealt 64 dmg |
| 64 | 6 | `combat` | 60/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 6/11) | [0]*DUST OUTLAW 49/113hp (6/9) | `tmove 0 2` — (0,6-0,7) 5T +TURN | +1 EXTRA TURN |
| 65 | 6 | `combat` | 60/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 6/11) | [0]*DUST OUTLAW 49/113hp (6/9) | `tmove 0 1` — (0,4-1,4) 3D +3dynamite | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 66 | 6 | `combat` | 40/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 9/11) | [0]*DUST OUTLAW 49/113hp (0/9) | `tmove 0 1` — (2,5-3,5) 3G +3gold | Took 15 dmg |
| 67 | 6 | `combat` | 25/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 9/11) | [0]*DUST OUTLAW 49/113hp (0/9) | `move 8` — (5,5-5,6) 4C +TURN | +1 EXTRA TURN |
| 68 | 6 | `combat` | 25/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 9/11) | [0]*DUST OUTLAW 49/113hp (0/9) | `tmove 0 2` — (0,7-1,7) 3D FIRE:DYNAMITE_TOSS | Cast DYNAMITE TOSS; Dealt 49 dmg; KO'd DUST OUTLAW; Cleared Lv 6 -> bounty_draft |
| 69 | 6 | `bounty_draft` | 25/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 1/11) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 7 (HP 25->61) |
| 70 | 7 | `combat` | 61/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 2` — (1,0-1,1) 3X ~34dmg+3S | Dealt 34 dmg; Took 15 dmg |
| 71 | 7 | `combat` | 46/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*RATTLER BANDIT 94/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 8` — (4,5-5,5) 4C +TURN | +1 EXTRA TURN |
| 72 | 7 | `combat` | 46/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*RATTLER BANDIT 94/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 2` — (2,3-2,4) 3X ~34dmg+3C | Dealt 34 dmg |
| 73 | 7 | `combat` | 46/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*RATTLER BANDIT 60/128hp (3/8) · [1]DUST OUTLAW 118/118hp (4/9) | `tmove 0 3` — (3,3-4,3) 3X ~34dmg | Dealt 34 dmg; +1 EXTRA TURN |
| 74 | 7 | `combat` | 46/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*RATTLER BANDIT 26/128hp (3/8) · [1]DUST OUTLAW 118/118hp (4/9) | `tmove 0 2` — (0,5-0,6) 3X ~34dmg | Dealt 26 dmg; KO'd RATTLER BANDIT |
| 75 | 7 | `combat` | 46/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 0/11) | [1]*DUST OUTLAW 118/118hp (4/9) | `move 0` — (0,2-1,2) 3X ~34dmg | Dealt 34 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 76 | 7 | `combat` | 26/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 0/11) | [1]*DUST OUTLAW 84/118hp (0/9) | `tmove 1 10` — (3,1-3,2) 4C +TURN | +1 EXTRA TURN |
| 77 | 7 | `combat` | 26/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 0/11) | [1]*DUST OUTLAW 84/118hp (0/9) | `move 9` — (2,4-3,4) 3G+3S FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 73 dmg |
| 78 | 7 | `combat` | 26/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [1]*DUST OUTLAW 11/118hp (0/9) | `move 5` — (0,5-1,5) 4S +TURN | +1 EXTRA TURN |
| 79 | 7 | `combat` | 26/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [1]*DUST OUTLAW 11/118hp (0/9) | `tmove 1 2` — (0,3-1,3) 3X ~34dmg | Dealt 11 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 80 | 7 | `bounty_draft` | 26/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 8 (HP 26->62) |
| 81 | 8 | `combat` | 62/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 9` — (5,5-5,6) 4S +TURN | +1 EXTRA TURN |
| 82 | 8 | `combat` | 62/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 12` — (5,4-6,4) 4D +TURN +4dynamite | Dealt 87 dmg; +1 EXTRA TURN |
| 83 | 8 | `combat` | 62/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 4/11) | [0]*DYNAMITE KID 53/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (0,2-1,2) 3X ~38dmg | Dealt 38 dmg; Took 34 dmg |
| 84 | 8 | `combat` | 28/180hp 38atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 4/11) | [0]*DYNAMITE KID 15/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 3` — (2,4-3,4) 3D+3C +3dynamite | Cast SNAP SHOT; Dealt 15 dmg; KO'd DYNAMITE KID; Took 16 dmg |
| 85 | 8 | `combat` | 12/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 7/11) | [1]*DUST OUTLAW 124/124hp (0/9) | `tmove 1 6` — (3,6-3,7) 3D +3dynamite | (3,6-3,7) 3D +3dynamite |
| 86 | 8 | `combat` | 12/180hp 38atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 10/11) | [1]*DUST OUTLAW 124/124hp (0/9) | `tmove 1 1` — (1,6-2,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 82 dmg |
| 87 | 8 | `combat` | 12/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 10/11) | [1]*DUST OUTLAW 42/124hp (0/9) | `tmove 1 0` — (1,0-1,1) 3S | +1 EXTRA TURN |
| 88 | 8 | `combat` | 12/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 10/11) | [1]*DUST OUTLAW 42/124hp (0/9) | `tmove 1 2` — (2,0-2,1) 4T +TURN | +1 EXTRA TURN |
| 89 | 8 | `combat` | 12/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 10/11) | [1]*DUST OUTLAW 42/124hp (0/9) | `tmove 1 0` — (2,4-3,4) 3T | (2,4-3,4) 3T |
| 90 | 8 | `combat` | 12/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 10/11) | [1]*DUST OUTLAW 42/124hp (0/9) | `tmove 1 1` — (0,3-1,3) 4X ~55dmg +TURN | Dealt 42 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 91 | 8 | `bounty_draft` | 12/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 10/11) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 9 (HP 12->86) |
| 92 | 9 | `combat` | 86/210hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 1` — (2,1-2,2) 3X ~38dmg | Dealt 38 dmg |
| 93 | 9 | `combat` | 86/210hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 108/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 2` — (2,7-3,7) 3D +3dynamite | (2,7-3,7) 3D +3dynamite |
| 94 | 9 | `combat` | 86/210hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 108/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 0` — (0,1-1,1) 3S | (0,1-1,1) 3S |
| 95 | 9 | `combat` | 86/210hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 108/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 4` — (6,4-6,5) 3S | Enemy cast DYNAMITE KID: TNT TOSS; Took 25 dmg |
| 96 | 9 | `combat` | 61/210hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 108/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 2` — (1,6-2,6) 3X ~38dmg | Dealt 38 dmg |
| 97 | 9 | `combat` | 61/210hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 70/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 0` — (0,4-0,5) 3T | (0,4-0,5) 3T |
| 98 | 9 | `combat` | 61/210hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 70/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 6` — (6,6-6,7) 3T | Dealt 46 dmg; Took 17 dmg |
| 99 | 9 | `combat` | 44/210hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 24/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 2` — (2,4-3,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 100 | 9 | `combat` | 44/210hp 38atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 24/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 1` — (0,4-1,4) 4C +TURN | +1 EXTRA TURN |
| 101 | 9 | `combat` | 44/210hp 38atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 24/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 0` — (0,5-1,5) 3D +3dynamite | (0,5-1,5) 3D +3dynamite |
| 102 | 9 | `combat` | 44/210hp 38atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 6/11) | [0]*DYNAMITE KID 24/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 3` — (3,0-3,1) 3X ~38dmg | Dealt 24 dmg; KO'd DYNAMITE KID |
| 103 | 9 | `combat` | 44/210hp 38atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 6/11) | [1]*RATTLER BANDIT 140/140hp (6/8) | `tmove 1 0` — (2,1-2,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 82 dmg |
| 104 | 9 | `combat` | 44/210hp 38atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 6/11) | [1]*RATTLER BANDIT 58/140hp (6/8) | `tmove 1 0` — (1,6-1,7) 3G +3gold | Took 15 dmg |
| 105 | 9 | `combat` | 29/210hp 38atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 6/11) | [1]*RATTLER BANDIT 58/140hp (6/8) | `tmove 1 0` — (1,4-1,5) 3S | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 106 | 9 | `combat` | 11/210hp 38atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 9/11) | [1]*RATTLER BANDIT 58/140hp (0/8) | `tmove 1 1` — (1,3-1,4) 3X ~38dmg | Dealt 38 dmg |
| 107 | 9 | `combat` | 11/210hp 38atk · [0]SNAP SHOT(T1 4/6), [1]DYNAMITE TOSS(T2 9/11) | [1]*RATTLER BANDIT 20/140hp (0/8) | `tmove 1 1` — (2,4-2,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 20 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 108 | 9 | `bounty_draft` | 11/210hp 38atk · [0]SNAP SHOT(T1 1/6), [1]DYNAMITE TOSS(T2 9/11) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 10 (HP 11->95) |
| 109 | 10 | `combat` | 95/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 1 10` — [target 1] (4,5-4,6) 5S +TURN | Targeted [1] RATTLER BANDIT; +1 EXTRA TURN |
| 110 | 10 | `combat` | 95/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 146/146hp (0/8) | `tmove 1 6` — (3,5-4,5) 5C +TURN | +1 EXTRA TURN |
| 111 | 10 | `combat` | 95/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 146/146hp (0/8) | `tmove 1 10` — (5,5-5,6) 3X ~38dmg | Dealt 38 dmg |
| 112 | 10 | `combat` | 95/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]CANYON BRUTE 219/219hp (9/10) · [1]*RATTLER BANDIT 108/146hp (0/8) | `tmove 1 1` — (0,3-1,3) 4C +TURN | +1 EXTRA TURN |
| 113 | 10 | `combat` | 95/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]CANYON BRUTE 219/219hp (9/10) · [1]*RATTLER BANDIT 108/146hp (0/8) | `tmove 1 0` — (0,3-1,3) 3G +3gold | Took 21 dmg |
| 114 | 10 | `combat` | 74/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 0/11) | [0]CANYON BRUTE 219/219hp (9/10) · [1]*RATTLER BANDIT 108/146hp (3/8) | `tmove 1 1` — (1,4-2,4) 5T +TURN | +1 EXTRA TURN |
| 115 | 10 | `combat` | 74/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 0/11) | [0]CANYON BRUTE 219/219hp (9/10) · [1]*RATTLER BANDIT 108/146hp (3/8) | `tmove 1 1` — (1,3-2,3) 3X ~38dmg | Dealt 38 dmg; Took 18 dmg |
| 116 | 10 | `combat` | 56/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 0/11) | [0]CANYON BRUTE 219/219hp (9/10) · [1]*RATTLER BANDIT 70/146hp (3/8) | `tmove 1 4` — (3,7-4,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 70 dmg; KO'd RATTLER BANDIT |
| 117 | 10 | `combat` | 56/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*CANYON BRUTE 219/219hp (9/10) | `tmove 0 8` — (2,5-3,5) 3S | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 28 dmg |
| 118 | 10 | `combat` | 28/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*CANYON BRUTE 219/219hp (0/10) | `move 7` — (2,5-2,6) 3X ~38dmg+3S | Dealt 38 dmg |
| 119 | 10 | `combat` | 28/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*CANYON BRUTE 181/219hp (0/10) | `tmove 0 0` — (2,0-2,1) 3D +3dynamite | (2,0-2,1) 3D +3dynamite |
| 120 | 10 | `combat` | 28/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*CANYON BRUTE 181/219hp (0/10) | `tmove 0 3` — (2,7-3,7) 3D +3dynamite | (2,7-3,7) 3D +3dynamite |
| 121 | 10 | `combat` | 28/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 6/11) | [0]*CANYON BRUTE 181/219hp (0/10) | `tmove 0 0` — (2,5-2,6) 3X ~38dmg | Dealt 38 dmg; Took 28 dmg; Defeated on Lv 10 |

<details>
<summary>Board States & Raw JSON Replies by Turn (121 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=686p(0c)+9o 516ms
  r0:CTSDCXST r1:GTGSCGSX r2:GGDDTGCC r3:CSTGXCGG r4:STCDTXSX r5:GGCSSGCS r6:CXGDGGCX
#002 Lv01 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=675p(256c)+9o 634ms
  r0:CTSDSXSG r1:GTGSCXCX r2:GGDDTTGD r3:CSTGXSTD r4:STCDTXTX r5:GGCSSCCS r6:CXGDGXCX
#003 Lv01 T03 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=678p(256c)+9o 539ms
  r0:CTTGSXSG r1:GTGDCXCX r2:GGDCTTGD r3:CSTXXSTD r4:STCGTXTX r5:GGCSSCCS r6:CXGDGXCX
#004 Lv01 T03 [bounty_draft] reply={"p":0} -> pick 0 | tok=557p(256c)+5o 826ms
#005 Lv02 T01 [combat] reply={"m":0} -> move 0 | tok=749p(256c)+5o 1198ms
  r0:SXXCXCST r1:STCSSCDC r2:TCXTCGTT r3:TDXTXGCG r4:SGCCGXGC r5:CTSDTXDT r6:TGTDGCTX
#006 Lv02 T02 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=780p(256c)+9o 907ms
  r0:SXGTGXST r1:STDCXXDC r2:TCGTCDTT r3:TDCTGCCG r4:SGCCGCGC r5:CTSDTGDT r6:TGTDGCTX
#007 Lv02 T03 [combat] reply={"m":0} -> move 0 | tok=728p(256c)+5o 576ms
  r0:SXGTGXST r1:STDCGXDC r2:TCGTDDTT r3:TDCTXCCG r4:SGCCGCGC r5:CTSDXTDT r6:TGTDCCTX
#008 Lv02 T04 [combat] reply={"m":0} -> move 0 | tok=768p(256c)+5o 698ms
  r0:SXDTSXST r1:STSCDXDC r2:TCGTGDTT r3:TDCCXCCG r4:SGCCGCGC r5:CTSDXTDT r6:TGTDCCTX
#009 Lv02 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=664p(256c)+9o 745ms
  r0:GXDTDTDT r1:GSSCSXSC r2:DCGTDXDT r3:SDCXGDTG r4:SGCCGCGC r5:CTSDXTDT r6:TGTDCCTX
#010 Lv02 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=699p(256c)+9o 553ms
  r0:XDCDDTDT r1:GXGTCXSC r2:GXDTDXDT r3:DCGXGDTG r4:SDCCGCGC r5:SGCDXTDT r6:CGSDCCTX
#011 Lv02 T07 [combat] reply={"m":11} -> move 11 | tok=778p(256c)+5o 706ms
  r0:DGCDGGDT r1:GXGTDTDC r2:GGDTCXST r3:DCGXGXTG r4:SDCCGCGC r5:SGCDXTDT r6:CGSDCCTX
#012 Lv02 T08 [combat] reply={"m":17} -> move 17 | tok=878p(256c)+5o 997ms
  r0:DGCDGCCS r1:GXGTDGDT r2:GGDTCTDC r3:DCGXGTST r4:SDCCGGTG r5:SGCDCTGC r6:CGSDCCDX
#013 Lv02 T09 [combat] reply={"m":11} -> move 11 | tok=891p(256c)+5o 812ms
  r0:DGCXTXTD r1:GXGTGSCS r2:GGDTDSDT r3:DCGXCTDC r4:SDCCGCST r5:SGCDCGTC r6:CGSDCCDX
#014 Lv02 T09 [bounty_draft] reply={"p":2} -> pick 2 | tok=556p(256c)+5o 460ms
#015 Lv03 T01 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=887p(384c)+9o 1134ms
  r0:TTDSTXSS r1:XDDGSTXD r2:CXCSDSTS r3:SCTGGSSC r4:GTXSCDSX r5:GXCXSSCC r6:TTDSSCCS
#016 Lv03 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=720p(256c)+9o 510ms
  r0:TTDSTDSS r1:XDDGSDXD r2:CXCSDXTS r3:SCTGGTSC r4:GTXSCXDX r5:GXCXSTCC r6:TTDSSCCS
#017 Lv03 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=752p(256c)+9o 829ms
  r0:TGTDXDSS r1:XDCDTDXD r2:CDTGDXTS r3:SCCSGTSC r4:GTGGCXDX r5:GDGSSTCC r6:TXXSSCCS
#018 Lv03 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=782p(256c)+9o 767ms
  r0:TGTDXTGS r1:XDCDTGSD r2:CDTGTDTS r3:SCCSGTSC r4:GTGGCXDX r5:GDGSSTCC r6:TXXSSCCS
#019 Lv03 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=750p(256c)+9o 866ms
  r0:TGTXGXGS r1:XDCGDSSD r2:CDTDCXTS r3:SCCSGTSC r4:GTGGCXDX r5:GDGSSTCC r6:TXXSSCCS
#020 Lv03 T06 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=702p(256c)+9o 504ms
  r0:TGTXGCTX r1:XDCGDSCT r2:CDTDCCGD r3:SCCSGSTS r4:GTGGCTSC r5:GDGSSCDX r6:TXXSSGCS
#021 Lv03 T07 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=732p(256c)+9o 914ms
  r0:TXXGTCTX r1:TGCDGSCT r2:XDTDDCGD r3:SDTTCSTS r4:GTCXCTSC r5:GDGGSCDX r6:TXXDSGCS
#022 Lv03 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=757p(256c)+9o 751ms
  r0:DSCDTCTX r1:TGSGGSCT r2:TCTGDCGD r3:SGCDCSTS r4:GDTDCTSC r5:DDTTSCDX r6:TTCDSGCS
#023 Lv03 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=704p(256c)+9o 507ms
  r0:DTGCXCTX r1:DGGSGSCT r2:TSXSTCGD r3:TCTGCSTS r4:SGSTCTSC r5:GDXTSCDX r6:TTDDSGCS
#024 Lv03 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=702p(256c)+9o 740ms
  r0:DXDGTCTX r1:DTGCSSCT r2:TSXSTCGD r3:TCTGCSTS r4:SGSTCTSC r5:GDXTSCDX r6:TTDDSGCS
#025 Lv03 T11 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=826p(256c)+9o 594ms
  r0:XXDGDCTX r1:GDGCGSCT r2:TSXSTCGD r3:DCTGTSTS r4:SGSTSTSC r5:GDXTTSDX r6:TTDDSGCS
#026 Lv03 T12 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=805p(256c)+9o 450ms
  r0:XXDDXXTX r1:GDGGTCCT r2:TSXCCSGD r3:DCTSDCTS r4:SGSGGSSC r5:GDXTSSDX r6:TTDDSGCS
#027 Lv03 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=690p(256c)+9o 681ms
  r0:GXDDGXST r1:GDGDTXCT r2:TSXGTSGD r3:DCTSDSTS r4:SGSGGDSC r5:GDXTSDDX r6:TTDDSGCS
#028 Lv03 T14 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=725p(256c)+9o 643ms
  r0:GGTDGXST r1:GDGDTXCT r2:TDSGTSGD r3:DCTSDSTS r4:SGSGGDSC r5:GDXTSDDX r6:TTDDSGCS
#029 Lv03 T15 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=730p(256c)+9o 701ms
  r0:GTXGCXST r1:GGTXTXCT r2:TDGXSSGD r3:DDSCCSTS r4:SCTDTDSC r5:GGSDTDDX r6:TTXTDGCS
#030 Lv03 T16 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=715p(256c)+9o 744ms
  r0:GTXDSDTT r1:GGTGCXST r2:TDGXTXCD r3:DDSXSSGS r4:SCTCCSTC r5:GGSDTDSX r6:TTXTTGCS
#031 Lv03 T17 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=723p(256c)+9o 1007ms
  r0:CGTCSDTT r1:GTXDCXST r2:TDTXTXCD r3:DDSXSSGS r4:SCTCCSTC r5:GGSDTDSX r6:TTXTTGCS
#032 Lv03 T17 [bounty_draft] reply={"p":2} -> pick 2 | tok=557p(256c)+5o 908ms
#033 Lv04 T01 [combat] reply={"t":0,"m":13} -> tmove 0 13 | tok=868p(256c)+9o 868ms
  r0:CXDTTXXG r1:DXSCTGSX r2:GGCSDGCC r3:GGCXXDSC r4:TXGXGXGG r5:XDDGXCTC r6:DDSXCCXD
#034 Lv04 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=757p(256c)+9o 840ms
  r0:CXDGTXXG r1:DXSXTGSX r2:GGCDDGCC r3:GGCCXDSC r4:TXGTGXGG r5:XDDCGCTC r6:DDSSCCXD
#035 Lv04 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=765p(256c)+9o 793ms
  r0:CXDGTGXT r1:DXSXTTSG r2:GGCDDTCC r3:GGCCXDSC r4:TXGTGXGG r5:XDDCGCTC r6:DDSSCCXD
#036 Lv04 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=757p(256c)+9o 836ms
  r0:CXDGGXSG r1:DXSXTSXT r2:GGCDDTSG r3:GGCCXDSC r4:TXGTGXGG r5:XDDCGCTC r6:DDSSCCXD
#037 Lv04 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=760p(256c)+9o 710ms
  r0:CXDGGXXG r1:DXSXTXXT r2:GGCDDTDG r3:GGCCXDCC r4:TXGTGXGG r5:XDDCGCTC r6:DDSSCCXD
#038 Lv04 T06 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=808p(256c)+9o 931ms
  r0:CXDXTGSG r1:DXSGGXXT r2:GGCXTXXG r3:GGCCXTCC r4:TXGTGXGG r5:XDDCGCTC r6:DDSSCCXD
#039 Lv04 T07 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=782p(256c)+9o 582ms
  r0:CXDSXSXG r1:DXSXTGST r2:GGCGGXXG r3:GGCCTTCC r4:TXGTGXGG r5:XDDCGCTC r6:DDSSCCXD
#040 Lv04 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=800p(256c)+9o 812ms
  r0:DTXSXSXG r1:CXDXTGST r2:DXSGGXXG r3:GGCCTTCC r4:GGCTGXGG r5:TXGCGCTC r6:XDSSCCXD
#041 Lv04 T09 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=821p(256c)+9o 884ms
  r0:DSTGDXSC r1:CSDSXDXG r2:DXSXTSST r3:GGCCTXXG r4:GGCTXTCC r5:TXGCGCTC r6:XDSSCCXD
#042 Lv04 T10 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=838p(256c)+9o 594ms
  r0:DSTTCSXC r1:CSDSSXSG r2:DXSGTDXT r3:GGCSDDSG r4:GGCCTSCC r5:TXGCGCTC r6:XDSSCCXD
#043 Lv04 T10 [bounty_draft] reply={"p":1} -> pick 1 | tok=559p(256c)+5o 630ms
#044 Lv05 T01 [combat] reply={"m":1} -> move 1 | tok=794p(256c)+5o 694ms
  r0:DDXDGGDC r1:XXSTXDCC r2:SSGGTXCT r3:TDDXDDTX r4:CCXGTSXT r5:STTCTSTD r6:SCCGSGCX
#045 Lv05 T02 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=786p(256c)+9o 909ms
  r0:DGSCGGDC r1:DGTDXDCC r2:SDSTTXCT r3:TSGGXDTX r4:CCXGTSXT r5:STTCTSTD r6:SCCGSGCX
#046 Lv05 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=820p(256c)+9o 581ms
  r0:DGTSCSDS r1:DGSCXCGC r2:CSTDSTCC r3:TSSTXTCX r4:CCXGTSXT r5:STTCTSTD r6:SCCGSGCX
#047 Lv05 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=836p(256c)+9o 985ms
  r0:DGGDDXDS r1:DGTDTSGC r2:CSTSDTCC r3:TSSTXTCX r4:CCXGTSXT r5:STTCTSTD r6:SCCGSGCX
#048 Lv05 T05 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=731p(256c)+9o 812ms
  r0:DGSSXGXS r1:DGCDTSGC r2:CSCSDTCC r3:TSGSXTCX r4:CCXGTSXT r5:STTCTSTD r6:SCCGSGCX
#049 Lv05 T06 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=723p(256c)+9o 1180ms
  r0:DCDSGCTS r1:DGSSXDXC r2:CGCDTSGC r3:TSCSDXCX r4:CSGSXGCT r5:SCXGCSXD r6:SCCGGTCX
#050 Lv05 T07 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=670p(256c)+9o 1001ms
  r0:DSCSGCTS r1:DXTGXDXC r2:CCDCTSGC r3:TGXSDXCX r4:CGXTXGCT r5:SSCSCSXD r6:CXDDGTCX
#051 Lv05 T08 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=667p(256c)+9o 608ms
  r0:TSGSGXGD r1:DSCGXCSG r2:DXTCTDGC r3:CCDSDSTC r4:TGXTXGTT r5:CGXCCSGD r6:CXDDGTXX
#052 Lv05 T09 [combat] reply={"m":6} -> move 6 | tok=704p(256c)+5o 735ms
  r0:XXTGGXGD r1:DSDSXCSG r2:TSDGTDGC r3:XXGCDSTC r4:TTGSXGTT r5:GGCTCSGD r6:TGTCGTXX
#053 Lv05 T10 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=733p(256c)+9o 621ms
  r0:STSTGTGD r1:SSXCDXSG r2:CXGDCCGC r3:DGSCGSTC r4:TSSGDGTT r5:XXTCXSGD r6:TGGSGTXX
#054 Lv05 T11 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=666p(256c)+9o 773ms
  r0:SXCCGCGD r1:STXTCTSG r2:CXGDDXGC r3:DGSXTCTC r4:TSSGGSTT r5:XXTTXSGD r6:TGGSGTXX
#055 Lv05 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=637p(256c)+9o 604ms
  r0:SXDDGTGD r1:STXTGTSG r2:CXGDDXGC r3:DGSXTCTC r4:TSSGGSTT r5:XXTTXSGD r6:TGGSGTXX
#056 Lv05 T12 [power_draft] reply={"p":1} -> pick 1 | tok=588p(256c)+5o 523ms
#057 Lv06 T01 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=884p(256c)+9o 669ms
  r0:XDDSSXST r1:TDXSTSTG r2:CTDTDXTX r3:CTGXTCSX r4:DXTCSGDS r5:SDXXSXCX r6:TTXXCCSD
#058 Lv06 T02 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=904p(256c)+9o 810ms
  r0:XDDSDTST r1:TDXSTXTG r2:CTDTDXTX r3:CTGXTCSX r4:DXTCSGDS r5:SDXXSXCX r6:TTXXCCSD
#059 Lv06 T03 [combat] reply={"m":8} -> move 8 | tok=935p(256c)+5o 577ms
  r0:XTGXDTST r1:TTGCTXTC r2:CCTTDXTD r3:CCDDTCST r4:DSCDSGDG r5:SSDSSXCS r6:TTGTCCSD
#060 Lv06 T04 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=848p(256c)+9o 595ms
  r0:XSXTGTST r1:TCGCSXTC r2:CDGGSXTD r3:CCDXDCST r4:DSCCSGDG r5:SSDSSXCS r6:TTGTCCSD
#061 Lv06 T05 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=850p(256c)+9o 716ms
  r0:XSSDSCST r1:TCXGSCTC r2:CDGCGDTD r3:CCDXGXST r4:DSCCSGDG r5:SSDSDXCS r6:TTGTCCSD
#062 Lv06 T06 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=849p(256c)+9o 1085ms
  r0:GCSSCXST r1:CSGTSCTC r2:XSTDCCTD r3:TCSGGXST r4:CDXCGGDG r5:DSGXSXCS r6:TTGTCCSD
#063 Lv06 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=749p(256c)+9o 483ms
  r0:GSCGGDST r1:CCGDCXTC r2:XSTTSCTD r3:TCSDCCST r4:CDXCGXDG r5:DSGXSXCS r6:TTGTCCSD
#064 Lv06 T08 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=734p(256c)+9o 600ms
  r0:CTCSTTST r1:XCXDXDTC r2:XSTTSGTD r3:TCSDCDST r4:CDXCGXDG r5:DSGXSXCS r6:TTGTCCSD
#065 Lv06 T09 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=812p(256c)+9o 578ms
  r0:CTCSDCDS r1:XCXDXDTC r2:XSTTSGDD r3:TCSDCDST r4:CDXCGXDG r5:DSGXSXCS r6:TTGTCCSD
#066 Lv06 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=686p(256c)+9o 654ms
  r0:CTCTGGTD r1:XCXSXGDS r2:XSTTSCTC r3:TCSDCGST r4:CDXCGXDG r5:DSGXSXCS r6:TTGTCCSD
#067 Lv06 T11 [combat] reply={"m":8} -> move 8 | tok=806p(256c)+5o 1792ms
  r0:CTCTGSTD r1:XCXSXTDS r2:XSTTSTTC r3:TCSDCCST r4:CDXCGCDG r5:DSGXSXCS r6:TTGTCCSD
#068 Lv06 T12 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=724p(256c)+9o 652ms
  r0:CTCTGTTD r1:XCXSXDDS r2:XSTTSXTC r3:TCSDCTST r4:CDXCGSDG r5:DSGXSTXS r6:TTGTCTSD
#069 Lv06 T12 [bounty_draft] reply={"p":0} -> pick 0 | tok=581p(256c)+5o 557ms
#070 Lv07 T01 [combat] reply={"m":2} -> move 2 | tok=802p(256c)+5o 513ms
  r0:TCCGSSXX r1:SXSSGCCS r2:XCGGDDXC r3:XDDXTXGS r4:TSDCDXSS r5:SXTCCGCG r6:SXTXSGXG
#071 Lv07 T02 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=807p(256c)+9o 626ms
  r0:SDXXSCXX r1:XCCGGCCS r2:SCGGDSDC r3:TDDXTSGS r4:TSDCDCSS r5:SXTCCGCG r6:SXTXSGXG
#072 Lv07 T03 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=820p(256c)+9o 1118ms
  r0:SDGCXGCG r1:XCXDXTXS r2:SCCXCCXT r3:TDDGDSDT r4:TSDXTSGX r5:SXTCDGSG r6:SXTXSGXG
#073 Lv07 T04 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=825p(256c)+9o 781ms
  r0:SGCTCSCG r1:XXGDTGXS r2:SDGSGTXT r3:TCXGXSDT r4:TSDXTSGX r5:SXTCDGSG r6:SXTXSGXG
#074 Lv07 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=871p(256c)+9o 1113ms
  r0:SGGCSXCG r1:XXCTCGXS r2:SDGDTTXT r3:TCGSGSDT r4:TSDGTSGX r5:SXTCDGSG r6:SXTXSGXG
#075 Lv07 T06 [combat] reply={"m":0} -> move 0 | tok=928p(256c)+5o 857ms
  r0:SGXCSGDG r1:XXDTSGGS r2:SDCDTTGT r3:TCGSGSDT r4:TSCDTSGX r5:SXTCDGSG r6:SXTXSGXG
#076 Lv07 T07 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=993p(256c)+9o 924ms
  r0:CSGCGCDG r1:SXCTSGGS r2:SGCCSGGT r3:TCGSGSDT r4:TSCDTSGX r5:SXTCDGSG r6:SXTXSGXG
#077 Lv07 T08 [combat] reply={"m":9} -> move 9 | tok=998p(256c)+5o 1057ms
  r0:CSSCGCDG r1:SXCTSGGS r2:SGDCSGGT r3:TGGSGSDT r4:TSGDTSGX r5:SXTCDGSG r6:SXTXSGXG
#078 Lv07 T09 [combat] reply={"m":5} -> move 5 | tok=832p(256c)+5o 993ms
  r0:CSTSSXSG r1:SXSGXSTS r2:SGDTCDDT r3:TGGCSXDT r4:TSGDTTXX r5:SXTCDGSG r6:SXTXSSXG
#079 Lv07 T10 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=792p(256c)+9o 743ms
  r0:CSTXXDGG r1:SXSGXXTS r2:SGDTCDDT r3:TGGCSXDT r4:TSGDTTXX r5:SXTCDGSG r6:SXTXSSXG
#080 Lv07 T10 [bounty_draft] reply={"p":0} -> pick 0 | tok=579p(256c)+5o 917ms
#081 Lv08 T01 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=833p(256c)+9o 599ms
  r0:GGXTGTCD r1:XXSSXXDX r2:GGSXTCDC r3:CXDTXGSG r4:CGTGTGSC r5:XCXDXSDX r6:GGTTDSST
#082 Lv08 T02 [combat] reply={"m":12} -> move 12 | tok=904p(256c)+5o 494ms
  r0:GGXTGTSD r1:XXSSXXDX r2:GGSXTCGC r3:CXDTXGCG r4:CGTGTGCC r5:XCXDXDDX r6:GGTTDSDT
#083 Lv08 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=840p(256c)+9o 580ms
  r0:GGXTGSCD r1:XXSTGTSX r2:GGSSXXDC r3:CXDXTCGG r4:CGTTXGCC r5:XCXGTGCX r6:GGTTXSDT
#084 Lv08 T04 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=828p(256c)+9o 563ms
  r0:SGGSGCSD r1:GGCXDGXX r2:TXSTDCCD r3:XTDDCTSX r4:TDTSGXDC r5:SCXGTGCX r6:GGTTXSDT
#085 Lv08 T05 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=766p(256c)+9o 757ms
  r0:DTCGCGXS r1:SGSSTCST r2:TXCXGGDS r3:XTSTDTSD r4:TDTSGXDC r5:SCXGTGCX r6:GGTTXSDT
#086 Lv08 T06 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=778p(256c)+9o 635ms
  r0:DTCGDSCT r1:SGSSCGTG r2:TXCXTCGX r3:XTSTDTXG r4:TDTSGXSC r5:SCXGTGCX r6:GGTTXSDT
#087 Lv08 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=747p(256c)+9o 590ms
  r0:DTCGTSCX r1:SGSSDDGT r2:TXCXTSTX r3:XTSTDTXG r4:TDTSGXSC r5:SCXGTGCX r6:GGTTXSDT
#088 Lv08 T08 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=804p(256c)+9o 588ms
  r0:DTTSTSCX r1:GTXGDDGT r2:TXGXTSTX r3:XTSTDTXG r4:TDTSGXSC r5:SCXGTGCX r6:GGTTXSDT
#089 Lv08 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=706p(256c)+9o 631ms
  r0:DXTSTSCX r1:GDXGDDGT r2:XSGXTSTX r3:XSSTDTXG r4:TDTSGXSC r5:SCXGTGCX r6:GGTTXSDT
#090 Lv08 T10 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=811p(256c)+9o 650ms
  r0:DCTXSGCX r1:GXXTXSGT r2:XDXSDDTX r3:XSGGDSXG r4:TDTXGXSC r5:SCXGTGCX r6:GGTTXSDT
#091 Lv08 T10 [bounty_draft] reply={"p":2} -> pick 2 | tok=581p(256c)+5o 497ms
#092 Lv09 T01 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=791p(256c)+9o 878ms
  r0:TDDSGSDT r1:SCTCDXST r2:DXTXDGSD r3:TCXDCCGX r4:XGXTSTXD r5:XDDCXTCD r6:SSXCSCSS
#093 Lv09 T02 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=726p(256c)+9o 894ms
  r0:TSDGTSDT r1:SDSCGXST r2:DTCSDGSD r3:TCGXCCGX r4:XGTTSTXD r5:XDDCXTCD r6:SSXCSCSS
#094 Lv09 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=705p(256c)+9o 1086ms
  r0:TSDGTDDC r1:SDSCGXCX r2:DTCSDGTX r3:TCGXCCGT r4:XGTTSTXT r5:XDDCXTCX r6:SSXCSCSS
#095 Lv09 T04 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=720p(256c)+9o 807ms
  r0:XSCGTDDC r1:GTDCGXCX r2:GTCSDGTX r3:TCGXCCGT r4:XGTTSTXT r5:XDDCXTCX r6:SSXCSCSS
#096 Lv09 T05 [combat] reply={"m":2} -> move 2 | tok=742p(256c)+5o 754ms
  r0:XSCGTDGS r1:GTDCTSXC r2:GTCSGXCX r3:TCGXCGTX r4:XGTTSCGT r5:XDDCXTXT r6:SSXCCTCX
#097 Lv09 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=788p(256c)+9o 563ms
  r0:XSCCDTTX r1:GTDGTGGS r2:GTCCTDCC r3:TCGSGSTX r4:XGTXCGGT r5:XDDTSCXT r6:SSXCXTTX
#098 Lv09 T07 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=758p(256c)+9o 915ms
  r0:XXTCSDTX r1:GSCCXGGS r2:GTDGTDCC r3:TTGSGSTX r4:XGTXCGGT r5:XDDTSCXT r6:SSXCXTTX
#099 Lv09 T08 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=747p(256c)+9o 880ms
  r0:XXTCSCXX r1:GSCCXDTT r2:GTDGTGGT r3:TTGSGDCX r4:XGTXCSTT r5:XDDTSGGS r6:SSXCTCXC
#100 Lv09 T09 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=741p(256c)+9o 600ms
  r0:XXTTCGDX r1:GSCCSCXT r2:GTDCXDTT r3:TTGSTDCX r4:XGTXCSTT r5:XDDTSGGS r6:SSXCTCXC
#101 Lv09 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=743p(256c)+9o 598ms
  r0:XXSTGDDX r1:GSTTSGXT r2:GTDCXDTT r3:TTGSTDCX r4:XGTXCSTT r5:XDDTSGGS r6:SSXCTCXC
#102 Lv09 T11 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=751p(256c)+9o 755ms
  r0:XCCTGGDX r1:GXSTSSXT r2:GGDCXSTT r3:TXGSTGCX r4:XSGXCSTT r5:XDDTSGGS r6:SSXCTCXC
#103 Lv09 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=658p(256c)+9o 563ms
  r0:DCCXSCDX r1:XXTTGGXT r2:TGDCXSTT r3:XTGSTGCX r4:GSGXCSTT r5:GDDTSGGS r6:SSXCTCXC
#104 Lv09 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=640p(256c)+9o 1068ms
  r0:DCSXSCDG r1:XXSTGGXG r2:TDCCXSTT r3:XTCSTGCX r4:GSTXCSTX r5:GDDTSGGS r6:SSXCTCXC
#105 Lv09 T14 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=636p(256c)+9o 720ms
  r0:DCSXTSDX r1:XXSTSCDX r2:TDCCXSTT r3:XTCSTGCG r4:GSTXCSTT r5:GDDTSGGS r6:SSXCTCXC
#106 Lv09 T15 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=705p(256c)+9o 556ms
  r0:DCCDXDSG r1:XXSXTGSX r2:TDSTXSTX r3:XTCSTGCG r4:GSTXCSTT r5:GDDTSGGS r6:SSXCTCXC
#107 Lv09 T16 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=702p(256c)+9o 904ms
  r0:DCCDXDSG r1:XXGTTGSX r2:TDDTGSTX r3:XTCCTGCG r4:GSTXCSTT r5:GDDTSGGS r6:SSXCTCXC
#108 Lv09 T16 [bounty_draft] reply={"p":1} -> pick 1 | tok=581p(256c)+5o 811ms
#109 Lv10 T01 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=892p(256c)+9o 719ms
  r0:XCGTGTSS r1:DSGTDGCD r2:SXDSCXSG r3:TGTCDCSS r4:XGGCCSGC r5:DDXGGXSD r6:GCGDXGSS
#110 Lv10 T02 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=913p(256c)+9o 702ms
  r0:XCGTGTTS r1:DSGTDGCD r2:SXDSCXXG r3:TGTCDCXS r4:XGGCCGCC r5:DDXGGXSD r6:GCGDXGCS
#111 Lv10 T03 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=878p(256c)+9o 921ms
  r0:XCGCGCTD r1:DSGTGTTS r2:SXDTDGCD r3:TGTSCXXG r4:XGGCDGXS r5:DDXGGXSD r6:GCGDXGCS
#112 Lv10 T04 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=774p(256c)+9o 769ms
  r0:XCCGCGXD r1:DSXCSCCS r2:SXTTGTXD r3:TGDTDXTG r4:XGTSCGTS r5:DDXCDSCD r6:GCGDXGCS
#113 Lv10 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=747p(256c)+9o 858ms
  r0:XTDCGGXD r1:DSXGSCCS r2:SXTTGTXD r3:TGDTDXTG r4:XGTSCGTS r5:DDXCDSCD r6:GCGDXGCS
#114 Lv10 T06 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=778p(256c)+9o 710ms
  r0:XTDXDXGD r1:DSXSTSTS r2:SXTTGTTD r3:TGDTDXDG r4:XGTSCGGS r5:DDXCDSCD r6:GCGDXGCS
#115 Lv10 T07 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=706p(256c)+9o 834ms
  r0:XTTCTSGD r1:DSDXDXGS r2:SXXSGSTD r3:TGDTDXDG r4:XGTSCGGS r5:DDXCDSCD r6:GCGDXGCS
#116 Lv10 T08 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=743p(256c)+9o 1186ms
  r0:CDDTTSGD r1:DTTCDXGS r2:SSDSGSTD r3:TGDTDXDG r4:XGTSCGGS r5:DDXCDSCD r6:GCGDXGCS
#117 Lv10 T09 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=840p(256c)+9o 912ms
  r0:XDGDDSDD r1:CDSSDSGD r2:DTTCGXGS r3:TGXTDSTD r4:XGTSCXDS r5:DDXCDSCD r6:GCGDXGCS
#118 Lv10 T10 [combat] reply={"m":7} -> move 7 | tok=828p(256c)+5o 712ms
  r0:XDGSSXSD r1:CDSSDCSD r2:DTTCGSXS r3:TGXTDXTD r4:XGTSCXDS r5:DDXCDSCD r6:GCGDXGCS
#119 Lv10 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=792p(256c)+9o 1030ms
  r0:XDXDCXTD r1:CDGSDCTD r2:DTTCGSCS r3:TGXTDXTD r4:XGTSCCDS r5:DDXCDSCD r6:GCGDXGCS
#120 Lv10 T12 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=742p(256c)+9o 572ms
  r0:XGXDCXCD r1:CDGSDCSD r2:TXTCGSCS r3:TGXTDXTD r4:XGTSCDTS r5:DDXCDSCD r6:GCGDXGTS
#121 Lv10 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=725p(256c)+9o 525ms
  r0:XGXDTCST r1:CDGSDXCT r2:TXTCGSXG r3:TGXTDXCS r4:XGTSCDSS r5:DDXCDSCD r6:GCGDXGCS
```

</details>
