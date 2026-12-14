# Game 02 — DEFEAT @ LV 10

- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 10** (`defeat`, Level `10/15`, Stage `2`)
- **Final Hero:** LV `10` | HP `0/210` | SHD `0` | ATK `40` | Mult `1.45x`
- **Final Powers (2/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] DYNAMITE TOSS` (T2 dynamite, 11g)
- **Bounties Picked (8):** `bandolier_charge`, `iron_sights`, `iron_sights`, `saloon_tonic`, `bandolier_charge`, `bandolier_charge`, `iron_sights`, `iron_sights`
- **Combat Telemetry:** `101` swaps | `30` extra turns | `1731` dmg dealt | `508` dmg taken
- **LLM Usage & Timing:** `110` decisions (`0` fallbacks) | Prompt `81,708` tok (Cached `28,032` tok, `34.3%`) | Completion `890` tok | Total `82,598` tok | `77.79s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `tmove 0 13` — (4,4-5,4) 4G +TURN +4gold | Dealt 22 dmg; +1 EXTRA TURN |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 46/68hp | `move 4` — (3,4-4,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 16/68hp | `move 9` — (4,4-5,4) 4X ~26dmg +TURN | Dealt 16 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 4 | 1 | `bounty_draft` | 180/180hp 18atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 2 (HP 180->180) |
| 5 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `tmove 0 8` — (5,4-5,5) 4C +TURN | +1 EXTRA TURN |
| 6 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 1` — (1,1-2,1) 3X ~20dmg | Dealt 20 dmg; Took 11 dmg |
| 7 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 67/87hp | `tmove 0 4` — (2,4-3,4) 4D +TURN | +1 EXTRA TURN |
| 8 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 67/87hp | `tmove 0 11` — (4,6-4,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg |
| 9 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 29/87hp | `tmove 0 4` — (3,3-3,4) 4T +TURN | +1 EXTRA TURN |
| 10 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 29/87hp | `tmove 0 2` — (1,3-1,4) 3S | Took 11 dmg |
| 11 | 2 | `combat` | 158/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 29/87hp | `move 0` — (0,0-0,1) 3S | (0,0-0,1) 3S |
| 12 | 2 | `combat` | 158/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 29/87hp | `tmove 0 0` — (0,1-0,2) 3D | (0,1-0,2) 3D |
| 13 | 2 | `combat` | 158/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 29/87hp | `move 6` — (5,6-6,6) 4C +TURN | +1 EXTRA TURN |
| 14 | 2 | `combat` | 158/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 29/87hp | `tmove 0 1` — (4,2-4,3) 3X ~20dmg | Dealt 20 dmg |
| 15 | 2 | `combat` | 158/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 9/87hp | `move 1` — (2,2-2,3) 3T | (2,2-2,3) 3T |
| 16 | 2 | `combat` | 158/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 9/87hp | `tmove 0 1` — (0,5-1,5) 4D +TURN | +1 EXTRA TURN |
| 17 | 2 | `combat` | 158/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 9/87hp | `tmove 0 0` — (0,4-0,5) 3X ~20dmg | Dealt 9 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 18 | 2 | `bounty_draft` | 158/180hp 20atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 3 (HP 158->180) |
| 19 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 2` — (1,6-1,7) 4X ~35dmg +TURN | Dealt 35 dmg; +1 EXTRA TURN |
| 20 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 42/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 13` — (4,5-5,5) 5G +TURN +5gold | Cast SNAP SHOT; Dealt 88 dmg; KO'd DUST DRIFTER; +1 EXTRA TURN |
| 21 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 31/77hp | `move 8` — (3,3-3,4) 5T +TURN | +1 EXTRA TURN |
| 22 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 31/77hp | `tmove 1 10` — (4,4-4,5) 3S+4C +TURN | +1 EXTRA TURN |
| 23 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 31/77hp | `tmove 1 7` — (2,5-3,5) 3X ~24dmg | Dealt 24 dmg; Took 11 dmg |
| 24 | 3 | `combat` | 169/180hp 24atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 7/77hp | `tmove 1 6` — (4,2-4,3) 3X ~24dmg | Dealt 7 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 25 | 3 | `bounty_draft` | 169/180hp 24atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 4 (HP 169->180) |
| 26 | 4 | `combat` | 180/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (1,0-1,1) 3X ~28dmg | Cast SNAP SHOT; Dealt 81 dmg; Took 24 dmg |
| 27 | 4 | `combat` | 156/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 17/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 8` — (5,1-5,2) 3X ~28dmg | Dealt 17 dmg; KO'd CATTLE RUSTLER; Took 36 dmg |
| 28 | 4 | `combat` | 120/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 1` — (3,4-4,4) 3S | Took 11 dmg |
| 29 | 4 | `combat` | 109/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 0` — (0,5-0,6) 3S | (0,5-0,6) 3S |
| 30 | 4 | `combat` | 109/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 6` — (5,4-6,4) 3D | (5,4-6,4) 3D |
| 31 | 4 | `combat` | 109/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 0` — (0,2-1,2) 3C | (0,2-1,2) 3C |
| 32 | 4 | `combat` | 109/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 0` — (0,1-1,1) 3D | Took 11 dmg |
| 33 | 4 | `combat` | 98/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 0` — (0,2-0,3) 3T | Took 24 dmg |
| 34 | 4 | `combat` | 74/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 2` — (1,6-1,7) 3X ~28dmg | Dealt 28 dmg |
| 35 | 4 | `combat` | 74/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 53/81hp | `tmove 1 0` — (1,6-1,7) 3T | (1,6-1,7) 3T |
| 36 | 4 | `combat` | 74/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 53/81hp | `tmove 1 0` — (1,6-1,7) 3G +3gold | Took 13 dmg |
| 37 | 4 | `combat` | 61/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 53/81hp | `tmove 1 3` — (3,4-3,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 53 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 38 | 4 | `bounty_draft` | 61/180hp 28atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 5 (HP 61->135) |
| 39 | 5 | `combat` | 135/210hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 0` — [target 1] (1,1-1,2) 3X ~28dmg+3D | Targeted [1] CATTLE RUSTLER; Dealt 28 dmg; +1 EXTRA TURN |
| 40 | 5 | `combat` | 135/210hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 75/103hp | `tmove 1 1` — (2,2-2,3) 3X ~28dmg | Dealt 28 dmg |
| 41 | 5 | `combat` | 135/210hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 47/103hp | `tmove 1 1` — (1,1-2,1) 4C +TURN | +1 EXTRA TURN |
| 42 | 5 | `combat` | 135/210hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 47/103hp | `tmove 1 0` — (1,3-1,4) 3T | Took 14 dmg |
| 43 | 5 | `combat` | 121/210hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 47/103hp | `tmove 1 2` — (1,4-2,4) 3X ~28dmg | Dealt 28 dmg |
| 44 | 5 | `combat` | 121/210hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 19/103hp | `tmove 1 3` — (1,4-1,5) 3X ~28dmg | Dealt 19 dmg; KO'd CATTLE RUSTLER |
| 45 | 5 | `combat` | 121/210hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 8` — (3,3-3,4) 4D +TURN | +1 EXTRA TURN |
| 46 | 5 | `combat` | 121/210hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 5` — (3,6-3,7) 3S | (3,6-3,7) 3S |
| 47 | 5 | `combat` | 121/210hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 8` — (5,2-6,2) 3S | +1 EXTRA TURN |
| 48 | 5 | `combat` | 121/210hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 141/141hp | `move 1` — (2,1-2,2) 4D +TURN | +1 EXTRA TURN |
| 49 | 5 | `combat` | 121/210hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 141/141hp | `move 1` — (1,0-1,1) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 53 dmg; +1 EXTRA TURN |
| 50 | 5 | `combat` | 121/210hp 28atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 88/141hp | `move 0` — (1,0-1,1) 5X ~53dmg +TURN | Dealt 53 dmg; +1 EXTRA TURN |
| 51 | 5 | `combat` | 121/210hp 28atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 35/141hp | `move 3` — (1,5-1,6) 3S | (1,5-1,6) 3S |
| 52 | 5 | `combat` | 121/210hp 28atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 35/141hp | `move 9` — (3,2-4,2) 3S | Took 15 dmg |
| 53 | 5 | `combat` | 106/210hp 28atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 35/141hp | `tmove 0 0` — (0,0-1,0) 3C | (0,0-1,0) 3C |
| 54 | 5 | `combat` | 106/210hp 28atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 35/141hp | `tmove 0 0` — (1,1-1,2) 3T | (1,1-1,2) 3T |
| 55 | 5 | `combat` | 106/210hp 28atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 35/141hp | `tmove 0 7` — (3,5-3,6) 4D +TURN | +1 EXTRA TURN |
| 56 | 5 | `combat` | 106/210hp 28atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 35/141hp | `tmove 0 4` — (1,5-2,5) 3X ~28dmg | Dealt 28 dmg |
| 57 | 5 | `combat` | 106/210hp 28atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 7/141hp | `tmove 0 0` — (0,5-0,6) 3T | Took 18 dmg |
| 58 | 5 | `combat` | 88/210hp 28atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 7/141hp | `tmove 0 2` — (1,4-2,4) 4G+3S +TURN +4gold | +1 EXTRA TURN |
| 59 | 5 | `combat` | 88/210hp 28atk · [0]SNAP SHOT(T1 5/6) | [0]*SALOON BRAWLER 7/141hp | `tmove 0 1` — (1,4-1,5) 3X ~28dmg | Dealt 7 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 60 | 5 | `power_draft` | 88/210hp 28atk · [0]SNAP SHOT(T1 5/6) | (wave cleared) | `pick 2` — Drafted DYNAMITE TOSS (T2 dynamite) | Drafted DYNAMITE TOSS (T2 dynamite); Started Lv 6 (HP 88->130) |
| 61 | 6 | `combat` | 130/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 4` — (4,1-4,2) 4S +TURN | Dealt 34 dmg; +1 EXTRA TURN |
| 62 | 6 | `combat` | 130/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DUST OUTLAW 79/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 11` — (4,0-4,1) 4D+3G +TURN +3gold +4dynamite | +1 EXTRA TURN |
| 63 | 6 | `combat` | 130/210hp 28atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 4/11) | [0]*DUST OUTLAW 79/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 3` — (2,0-3,0) 5X ~53dmg +TURN | Cast SNAP SHOT; Dealt 132 dmg; KO'd DUST OUTLAW; +1 EXTRA TURN |
| 64 | 6 | `combat` | 130/210hp 28atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 7/11) | [1]*DUST DRIFTER 37/90hp | `tmove 1 0` — (0,4-0,5) 3X ~28dmg | Dealt 28 dmg |
| 65 | 6 | `combat` | 130/210hp 28atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 7/11) | [1]*DUST DRIFTER 9/90hp | `tmove 1 3` — (1,7-2,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 9 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 66 | 6 | `bounty_draft` | 130/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 7/11) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 7 (HP 130->183) |
| 67 | 7 | `combat` | 183/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 2` — (1,0-1,1) 3X ~30dmg | Dealt 30 dmg |
| 68 | 7 | `combat` | 183/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*RATTLER BANDIT 98/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 4` — (3,5-3,6) 3T | Took 15 dmg |
| 69 | 7 | `combat` | 168/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*RATTLER BANDIT 98/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 0` — (0,6-0,7) 3D +3dynamite | (0,6-0,7) 3D +3dynamite |
| 70 | 7 | `combat` | 168/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 6/11) | [0]*RATTLER BANDIT 98/128hp (6/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 0` — (0,3-0,4) 3D +3dynamite | +1 EXTRA TURN |
| 71 | 7 | `combat` | 168/210hp 30atk · [0]SNAP SHOT(T1 5/6), [1]DYNAMITE TOSS(T2 9/11) | [0]*RATTLER BANDIT 98/128hp (6/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 2` — (5,5-5,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 64 dmg |
| 72 | 7 | `combat` | 168/210hp 30atk · [0]SNAP SHOT(T1 2/6), [1]DYNAMITE TOSS(T2 9/11) | [0]*RATTLER BANDIT 34/128hp (6/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 0` — (0,2-1,2) 3X ~30dmg | Dealt 30 dmg |
| 73 | 7 | `combat` | 168/210hp 30atk · [0]SNAP SHOT(T1 2/6), [1]DYNAMITE TOSS(T2 9/11) | [0]*RATTLER BANDIT 4/128hp (6/8) · [1]DUST OUTLAW 118/118hp (6/9) | `tmove 0 0` — (0,1-0,2) 3C | Dealt 4 dmg; KO'd RATTLER BANDIT |
| 74 | 7 | `combat` | 168/210hp 30atk · [0]SNAP SHOT(T1 2/6), [1]DYNAMITE TOSS(T2 9/11) | [1]*DUST OUTLAW 118/118hp (6/9) | `tmove 1 0` — (0,5-0,6) 3T | (0,5-0,6) 3T |
| 75 | 7 | `combat` | 168/210hp 30atk · [0]SNAP SHOT(T1 2/6), [1]DYNAMITE TOSS(T2 9/11) | [1]*DUST OUTLAW 118/118hp (6/9) | `tmove 1 9` — (5,4-6,4) 3S | (5,4-6,4) 3S |
| 76 | 7 | `combat` | 168/210hp 30atk · [0]SNAP SHOT(T1 2/6), [1]DYNAMITE TOSS(T2 9/11) | [1]*DUST OUTLAW 118/118hp (6/9) | `tmove 1 2` — (1,3-1,4) 3X ~30dmg+4D +TURN FIRE:DYNAMITE_TOSS | Cast DYNAMITE TOSS; Dealt 118 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 77 | 7 | `bounty_draft` | 168/210hp 30atk · [0]SNAP SHOT(T1 2/6), [1]DYNAMITE TOSS(T2 2/11) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 8 (HP 168->210) |
| 78 | 8 | `combat` | 210/210hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 1` — (2,1-3,1) 3X ~32dmg | Dealt 32 dmg |
| 79 | 8 | `combat` | 210/210hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 108/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 2` — (2,4-2,5) 3X ~32dmg | Dealt 32 dmg |
| 80 | 8 | `combat` | 210/210hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 76/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 2` — (3,1-3,2) 4T +TURN | +1 EXTRA TURN |
| 81 | 8 | `combat` | 210/210hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 76/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 8` — (2,1-2,2) 3D+3C +3dynamite | Took 20 dmg |
| 82 | 8 | `combat` | 190/210hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 6/11) | [0]*DYNAMITE KID 76/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 8` — (4,2-4,3) 3D+3G +3gold +3dynamite | Enemy cast DYNAMITE KID: TNT TOSS, DUST OUTLAW: SIX-SHOOTER; Took 79 dmg |
| 83 | 8 | `combat` | 111/210hp 32atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 9/11) | [0]*DYNAMITE KID 76/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 2` — (3,4-4,4) 3X ~32dmg | Dealt 32 dmg; Took 23 dmg |
| 84 | 8 | `combat` | 88/210hp 32atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 9/11) | [0]*DYNAMITE KID 44/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 6` — (5,6-6,6) 3S | (5,6-6,6) 3S |
| 85 | 8 | `combat` | 88/210hp 32atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 9/11) | [0]*DYNAMITE KID 44/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 1` — (0,3-1,3) 4C +TURN | Dealt 38 dmg; +1 EXTRA TURN |
| 86 | 8 | `combat` | 88/210hp 32atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 9/11) | [0]*DYNAMITE KID 6/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 1` — (0,4-0,5) 3D FIRE:DYNAMITE_TOSS | Cast DYNAMITE TOSS; Dealt 38 dmg; KO'd DYNAMITE KID |
| 87 | 8 | `combat` | 88/210hp 32atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 1/11) | [1]*DUST OUTLAW 92/124hp (6/9) | `tmove 1 5` — (3,4-3,5) 4X ~46dmg +TURN | Dealt 46 dmg; +1 EXTRA TURN |
| 88 | 8 | `combat` | 88/210hp 32atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 1/11) | [1]*DUST OUTLAW 46/124hp (6/9) | `tmove 1 7` — (3,6-4,6) 4T +TURN | +1 EXTRA TURN |
| 89 | 8 | `combat` | 88/210hp 32atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 1/11) | [1]*DUST OUTLAW 46/124hp (6/9) | `tmove 1 4` — (2,5-3,5) 3X ~32dmg+3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 90 | 8 | `bounty_draft` | 88/210hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 1/11) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 9 (HP 88->130) |
| 91 | 9 | `combat` | 130/210hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 0` — (0,5-1,5) 3D +3dynamite | (0,5-1,5) 3D +3dynamite |
| 92 | 9 | `combat` | 130/210hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 0` — (0,2-0,3) 3S | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 35 dmg |
| 93 | 9 | `combat` | 95/210hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 1` — (1,3-1,4) 3D +3dynamite | (1,3-1,4) 3D +3dynamite |
| 94 | 9 | `combat` | 95/210hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 6/11) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 0` — (2,0-2,1) 3T | Took 17 dmg |
| 95 | 9 | `combat` | 78/210hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 6/11) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 0` — (0,5-0,6) 3S | Took 17 dmg |
| 96 | 9 | `combat` | 61/210hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 6/11) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 1` — (0,6-1,6) 3G +3gold | Dealt 43 dmg |
| 97 | 9 | `combat` | 61/210hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 6/11) | [0]*DYNAMITE KID 103/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 0` — (0,2-1,2) 4T+3C +TURN | +1 EXTRA TURN |
| 98 | 9 | `combat` | 61/210hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 6/11) | [0]*DYNAMITE KID 103/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 1` — (0,4-1,4) 4S +TURN | +1 EXTRA TURN |
| 99 | 9 | `combat` | 61/210hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 6/11) | [0]*DYNAMITE KID 103/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 1` — (1,1-1,2) 3X ~36dmg | Dealt 36 dmg |
| 100 | 9 | `combat` | 61/210hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 6/11) | [0]*DYNAMITE KID 67/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 0` — (0,6-0,7) 3X ~36dmg | Dealt 36 dmg |
| 101 | 9 | `combat` | 61/210hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 6/11) | [0]*DYNAMITE KID 31/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 1` — (1,4-1,5) 3X ~36dmg | Dealt 31 dmg; KO'd DYNAMITE KID; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 102 | 9 | `combat` | 43/210hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DYNAMITE TOSS(T2 6/11) | [1]*RATTLER BANDIT 140/140hp (0/8) | `tmove 1 0` — (3,0-4,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 86 dmg; Took 15 dmg |
| 103 | 9 | `combat` | 28/210hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 6/11) | [1]*RATTLER BANDIT 54/140hp (0/8) | `tmove 1 0` — (0,4-1,4) 3X ~36dmg | Dealt 36 dmg |
| 104 | 9 | `combat` | 28/210hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 6/11) | [1]*RATTLER BANDIT 18/140hp (3/8) | `tmove 1 7` — (4,0-5,0) 3X ~36dmg | Dealt 18 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 105 | 9 | `bounty_draft` | 28/210hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 6/11) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 10 (HP 28->70) |
| 106 | 10 | `combat` | 70/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 1 3` — [target 1] (1,1-2,1) 4C +TURN | Targeted [1] RATTLER BANDIT; +1 EXTRA TURN |
| 107 | 10 | `combat` | 70/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 0/11) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 146/146hp (0/8) | `tmove 1 5` — (3,5-4,5) 3D +3dynamite | Took 18 dmg |
| 108 | 10 | `combat` | 52/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 3/11) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 146/146hp (3/8) | `tmove 1 0` — (0,2-1,2) 3D +3dynamite | (0,2-1,2) 3D +3dynamite |
| 109 | 10 | `combat` | 52/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 6/11) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 146/146hp (6/8) | `tmove 1 2` — (3,5-4,5) 3S | Took 18 dmg |
| 110 | 10 | `combat` | 34/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DYNAMITE TOSS(T2 6/11) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 146/146hp (6/8) | `tmove 1 2` — (5,2-6,2) 3D +3dynamite | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 34 dmg; Defeated on Lv 10 |

<details>
<summary>Board States & Raw JSON Replies by Turn (110 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"t":0,"m":13} -> tmove 0 13 | tok=856p(0c)+9o 555ms
  r0:SCXXTXDG r1:DTCXSSCT r2:XDTTGXCS r3:GTXGDGSX r4:SGCXGDCX r5:CCXGTGGC r6:GGDXCDSD
#002 Lv01 T02 [combat] reply={"m":4} -> move 4 | tok=703p(256c)+5o 548ms
  r0:SCXSSDSG r1:DTCGTXDT r2:XDTDSSCS r3:GTXTGXCX r4:SGCGDGSX r5:CCXXTDCC r6:GGDXCDSD
#003 Lv01 T03 [combat] reply={"m":9} -> move 9 | tok=784p(256c)+5o 702ms
  r0:SCXXGXSG r1:DTCCGGDT r2:XDTGTTCS r3:GTXDSXCX r4:SGCTXDSX r5:CCXXTXCC r6:GGDXCSSD
#004 Lv01 T03 [bounty_draft] reply={"p":0} -> pick 0 | tok=559p(256c)+5o 646ms
#005 Lv02 T01 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=759p(256c)+9o 857ms
  r0:SGCTCCSD r1:SXGTTGSC r2:XSXCDXXC r3:GSTDXCTX r4:DCCGTCXG r5:SSXXCTSS r6:SCXTSCCT
#006 Lv02 T02 [combat] reply={"m":1} -> move 1 | tok=706p(256c)+5o 1038ms
  r0:SGCTCSSD r1:SXGTTDSC r2:XSXCDCXC r3:GSTDXDTX r4:DCCGTCXG r5:SSXXTGSS r6:SCXTSXCT
#007 Lv02 T03 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=731p(256c)+9o 465ms
  r0:DDSTCSDD r1:SGCTTDTC r2:SSGCDCGC r3:GSTDXDDT r4:DCCGTCTG r5:SSXXTGGS r6:SCXTSXCT
#008 Lv02 T04 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=799p(256c)+9o 564ms
  r0:DDCSGDTD r1:SGCTCSDC r2:SSGTTDTC r3:GSTCXCGT r4:DCCGTCTG r5:SSXXTGGS r6:SCXTSXCT
#009 Lv02 T05 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=715p(256c)+9o 581ms
  r0:DSXSGDSX r1:STGSCSSC r2:SDXTTDXC r3:GTGTXCTS r4:DDTGTCDD r5:SGXXTGSC r6:SCXTSXCC
#010 Lv02 T06 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=674p(256c)+9o 754ms
  r0:DSXSDDSX r1:STGSXSSC r2:SDXTDDXC r3:GTGXDCTS r4:DDTGGCDD r5:SGXXCGSC r6:SCXTSXCC
#011 Lv02 T07 [combat] reply={"m":0} -> move 0 | tok=659p(256c)+5o 500ms
  r0:DSDSXCGX r1:STGGDDSC r2:SDCTGDXC r3:GTGXSCTS r4:DDTGGCDD r5:SGXXCGSC r6:SCXTSXCC
#012 Lv02 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=731p(256c)+9o 888ms
  r0:TCDSXCGX r1:TDDSDDSC r2:DDCTGDXC r3:GTGXSCTS r4:DDTGGCDD r5:SGXXCGSC r6:SCXTSXCC
#013 Lv02 T09 [combat] reply={"m":6} -> move 6 | tok=720p(256c)+5o 536ms
  r0:TSCTXTGX r1:TTDSXCSC r2:DCCSDDXC r3:GTGTGDTS r4:DDTXSCDD r5:SGXXCCSC r6:SCXTSXCC
#014 Lv02 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=660p(256c)+9o 534ms
  r0:TSCTDDCS r1:TTDSXTGX r2:DCCSXCSC r3:GTGTDDXC r4:DDTXGDTS r5:SGXXSCDD r6:SCXTSXSC
#015 Lv02 T11 [combat] reply={"m":1} -> move 1 | tok=684p(256c)+5o 710ms
  r0:TGTTDDCS r1:DXGSXTGX r2:TSTSXCSC r3:DSXTDDXC r4:GTGTGDTS r5:SGCXSCDD r6:SCGTSXSC
#016 Lv02 T12 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=672p(256c)+9o 720ms
  r0:TGTSDGDD r1:DXGCXDCS r2:TSSCXTGX r3:DSXTDCSC r4:GTGSGDXC r5:SGCXSCTS r6:SCGTSXSC
#017 Lv02 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=680p(256c)+9o 566ms
  r0:TGTSSXGT r1:DXGCXGCS r2:TSSCXTGX r3:DSXTDCSC r4:GTGSGDXC r5:SGCXSCTS r6:SCGTSXSC
#018 Lv02 T13 [bounty_draft] reply={"p":2} -> pick 2 | tok=557p(256c)+5o 512ms
#019 Lv03 T01 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=929p(384c)+9o 717ms
  r0:SDDXSCGX r1:TXSTTSXS r2:TSCTSGCX r3:GGSSCGDX r4:XXCTCCGG r5:TXCTTGCD r6:XSTSCDGC
#020 Lv03 T02 [combat] reply={"t":0,"m":13} -> tmove 0 13 | tok=935p(256c)+9o 818ms
  r0:SDDXSCGD r1:TXSTTSSC r2:TSCTSGCX r3:GGSSCGDC r4:XXCTCCGG r5:TXCTTGCD r6:XSTSCDGC
#021 Lv03 T03 [combat] reply={"m":8} -> move 8 | tok=940p(256c)+5o 688ms
  r0:SDDGCDST r1:TXSTCGTS r2:TSCTSCSD r3:GGSSTCXX r4:XXCTCSDC r5:TXCTTCCD r6:XSTSCDGC
#022 Lv03 T04 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=900p(256c)+9o 968ms
  r0:SDDSCDST r1:TXSSCGTS r2:TSCTSCSD r3:GGSXSCXX r4:XXCXCSDC r5:TXCGTCCD r6:XSTSCDGC
#023 Lv03 T05 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=810p(256c)+9o 1046ms
  r0:SDDSXGST r1:TXSSCTTS r2:TSCTSXSD r3:GGSXCCXX r4:XXCXCDDC r5:TXCGTGCD r6:XSTSCDGC
#024 Lv03 T06 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=746p(256c)+9o 1045ms
  r0:SGSGXDCD r1:TGDSCGST r2:TXCTSTTS r3:GDSXCCSD r4:XXCXCDDC r5:TSCGTGCD r6:SGTSCDGC
#025 Lv03 T06 [bounty_draft] reply={"p":2} -> pick 2 | tok=556p(256c)+5o 741ms
#026 Lv04 T01 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=836p(256c)+9o 850ms
  r0:SSCCGXGG r1:XCXXCSTT r2:TGGXXSCS r3:XDSDGXDG r4:DGCDGSGG r5:XXSXXCSS r6:XTSSDCTT
#027 Lv04 T02 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=737p(256c)+9o 1030ms
  r0:CXCDCTGG r1:GSTTSXTT r2:TGGSCGCS r3:SDSDCCDG r4:CGCDTXGG r5:TXSXXCSS r6:DTSSDCTT
#028 Lv04 T03 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=682p(256c)+9o 506ms
  r0:CDXGDGST r1:GSCTSXDT r2:TGTDSSCG r3:SDGXTDGS r4:CGSXSCDG r5:TSCGGTSS r6:DTSSDGTT
#029 Lv04 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=763p(256c)+9o 921ms
  r0:CDXSSGST r1:GSCSGXDT r2:TGTTCSCG r3:SDGGCDGS r4:CGSTTCDG r5:TSCGGTSS r6:DTSSDGTT
#030 Lv04 T05 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=699p(256c)+9o 558ms
  r0:CDXGXDGX r1:GSCDGCGT r2:TGTSGXDT r3:SDGTCXCG r4:CGSGCSGS r5:TSCTTDDG r6:DTSSDCSS
#031 Lv04 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=753p(256c)+9o 541ms
  r0:CCXGTGDX r1:GGCDXDGT r2:TDTSGCGT r3:SDDTGXDG r4:CSSGCXCS r5:TSCTCSGG r6:DTSSTCSS
#032 Lv04 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=804p(256c)+9o 674ms
  r0:GDXGTTSD r1:GGXDXGDX r2:TDTSGDGT r3:SDDTGCGT r4:CSSGCXDG r5:TSCTCXCS r6:DTSSTCGG
#033 Lv04 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=776p(256c)+9o 570ms
  r0:GDTGTTSD r1:GSXDXGDX r2:TTXSGDGT r3:GTDTGCGT r4:CXSGCXDG r5:TCCTCXCS r6:DTSSTCGG
#034 Lv04 T09 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=700p(256c)+9o 684ms
  r0:GDGXSCTD r1:GSDSXXSX r2:TTXSDDGT r3:GTDTCCGT r4:CXSGDXDG r5:TCCTDXCS r6:DTSSTCGG
#035 Lv04 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=691p(256c)+9o 738ms
  r0:GDGXGXDD r1:GSDSTCTS r2:TTXSCDGT r3:GTDTGCGT r4:CXSGSXDG r5:TCCTCXCS r6:DTSSTCGG
#036 Lv04 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=692p(256c)+9o 620ms
  r0:GDGXGXDT r1:GSDSTCSG r2:DTXSCDGC r3:TTDTGCGD r4:CXSGSXDG r5:TCCTCXCS r6:DTSSTCGG
#037 Lv04 T12 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=739p(256c)+9o 705ms
  r0:GDGXGCTT r1:GSDSTTGG r2:DTXSDSXT r3:TTDTGXCS r4:CXSGSGDG r5:TCCTCGTS r6:DTSSTCGG
#038 Lv04 T12 [bounty_draft] reply={"p":1} -> pick 1 | tok=550p(256c)+5o 845ms
#039 Lv05 T01 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=734p(256c)+9o 817ms
  r0:CXTCSGTT r1:CDXCTCSG r2:GXDGTTGX r3:GDDXXGTT r4:XSGXXGCS r5:CTXSDTTS r6:XDSGCTTG
#040 Lv05 T02 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=753p(256c)+9o 508ms
  r0:CTCDSGTT r1:CTGCTCSG r2:GCXGTTGX r3:GDTXXGTT r4:XSGXXGCS r5:CTXSDTTS r6:XDSGCTTG
#041 Lv05 T03 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=737p(256c)+9o 502ms
  r0:CTTXSGTT r1:CTCCTCSG r2:GCSDTTGX r3:GDCDXGTT r4:XSTCXGCS r5:CTXSDTTS r6:XDSGCTTG
#042 Lv05 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=677p(256c)+9o 704ms
  r0:XXSGCGTT r1:CTTXTCSG r2:GTSDTTGX r3:GDCDXGTT r4:XSTCXGCS r5:CTXSDTTS r6:XDSGCTTG
#043 Lv05 T05 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=712p(256c)+9o 514ms
  r0:GTDSCGTT r1:CDSGXCSG r2:GTSDTTGX r3:GDCDXGTT r4:XSTCXGCS r5:CTXSDTTS r6:XDSGCTTG
#044 Lv05 T06 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=741p(256c)+9o 473ms
  r0:GTDSXGTT r1:CDSGDXSG r2:GTSDXTGX r3:GDCDSGTT r4:XSTCDGCS r5:CTXSDTTS r6:XDSGCTTG
#045 Lv05 T07 [combat] reply={"m":8} -> move 8 | tok=789p(256c)+5o 510ms
  r0:GTDSTCGS r1:CDSGSDDT r2:GTSDDGTG r3:GDCDSDSX r4:XSTCDGCS r5:CTXSDTTS r6:XDSGCTTG
#046 Lv05 T08 [combat] reply={"m":5} -> move 5 | tok=738p(256c)+5o 557ms
  r0:GTDSTSCS r1:CDSGXCGT r2:GTSDDGTG r3:GDCSTDSX r4:XSTCTGCS r5:CTXSSTTS r6:XDSGCTTG
#047 Lv05 T09 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=733p(256c)+9o 550ms
  r0:GTDSTSDC r1:CDSGXSGX r2:GTSDDGTC r3:GDCSTDXS r4:XSTCTGCT r5:CTXSSTTG r6:XDSGCTTG
#048 Lv05 T10 [combat] reply={"m":1} -> move 1 | tok=727p(256c)+5o 712ms
  r0:GDTSSDTC r1:CDXXSGSX r2:GTDTCGDC r3:GDSGTSTS r4:XSCSXGXT r5:CTTCTGCG r6:XDXGCTTG
#049 Lv05 T11 [combat] reply={"m":1} -> move 1 | tok=789p(256c)+5o 668ms
  r0:GDTSSDTC r1:CGXXSGSX r2:GXTTCGDC r3:GXSGTSTS r4:XSCSXGXT r5:CTTCTGCG r6:XDXGCTTG
#050 Lv05 T12 [combat] reply={"m":0} -> move 0 | tok=764p(256c)+5o 637ms
  r0:TDTSSDTC r1:XCXXSGSX r2:SXTTCGDC r3:TXSGTSTS r4:XSCSXGXT r5:CTTCTGCG r6:XDXGCTTG
#051 Lv05 T13 [combat] reply={"m":3} -> move 3 | tok=741p(256c)+5o 529ms
  r0:TTXCSDTC r1:CSTSSGSX r2:SXTTCGDC r3:TDSGTSTS r4:XSCSXGXT r5:CTTCTGCG r6:XDXGCTTG
#052 Lv05 T14 [combat] reply={"m":9} -> move 9 | tok=761p(256c)+5o 807ms
  r0:TTXDCCTC r1:CSTCSTGX r2:SXTTCCDC r3:TDSGTCTS r4:XSCSXDXT r5:CTTCTSCG r6:XDXGCTTG
#053 Lv05 T15 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=641p(256c)+9o 654ms
  r0:TCCDTDTC r1:CTDTGCGX r2:SSCXCTDC r3:TXTDSCTS r4:XDCGXDXT r5:CTTCTSCG r6:XDXGCTTG
#054 Lv05 T16 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=657p(256c)+9o 625ms
  r0:CCSDXCDC r1:TTDTTDTX r2:SSCXGCGC r3:TXTDCTDS r4:XDCGSCTT r5:CTTCXDXG r6:XDXGCSCG
#055 Lv05 T17 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=706p(256c)+9o 600ms
  r0:CCDCCGTC r1:TDSDGCDX r2:SSCXXDTC r3:TXTDTCDS r4:XDCGSDTT r5:CTTCXDXG r6:XDXGCSCG
#056 Lv05 T18 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=710p(256c)+9o 592ms
  r0:CCDCCDTC r1:TDSDGXDX r2:SSCXXGTC r3:TXTDTCCS r4:XDCGSGTT r5:CTTCXCXG r6:XDXGCSCG
#057 Lv05 T19 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=657p(256c)+9o 812ms
  r0:XDSTTGTC r1:CCXDXDDX r2:TCSSGGTC r3:TXTDTCCS r4:XDCGSGTT r5:CTTCXCXG r6:XDXGCSCG
#058 Lv05 T20 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=727p(256c)+9o 475ms
  r0:XDDXTXTC r1:CCSGSGGX r2:TCSSGGTC r3:TXTDTCCS r4:XDCGSGTT r5:CTTCXCXG r6:XDXGCSCG
#059 Lv05 T21 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=686p(256c)+9o 919ms
  r0:XDSCXGTC r1:CCDCSXDX r2:TCSXXGTC r3:TXTDDCCS r4:XDCGSGTT r5:CTTCXCXG r6:XDXGCSCG
#060 Lv05 T21 [power_draft] reply={"p":2} -> pick 2 | tok=588p(256c)+5o 980ms
#061 Lv06 T01 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=763p(256c)+9o 516ms
  r0:GTXGXTDX r1:DTGCXSGG r2:DXGSDCTC r3:GSCCSDDG r4:DTSTXGSC r5:XSDCSXCD r6:XSXSGXCS
#062 Lv06 T02 [combat] reply={"m":11} -> move 11 | tok=990p(256c)+5o 621ms
  r0:GTSGXTDX r1:GXGGXSGG r2:DGXCDCTC r3:DGGSSDDG r4:GDGCXGSC r5:DDCCSXCD r6:XTDSGXCS
#063 Lv06 T03 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=815p(256c)+9o 1144ms
  r0:XDSGXTDX r1:XTGGXSGG r2:TXXCDCTC r3:XTGSSDDG r4:GXGCXGSC r5:GDCCSXCD r6:XTDSGXCS
#064 Lv06 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=983p(256c)+9o 1015ms
  r0:GTCXXGXX r1:DTGGTGDG r2:TDTTSDGC r3:STSCCSTG r4:GXDCSCSC r5:GDCGSXCD r6:XTDSGXCS
#065 Lv06 T05 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=913p(256c)+9o 769ms
  r0:GTDGSDST r1:GTDTTSDG r2:DSCXSGGC r3:SDSGTDTG r4:GXCCGCSC r5:GCGGTXCD r6:XTSSGXCS
#066 Lv06 T05 [bounty_draft] reply={"p":1} -> pick 1 | tok=587p(256c)+5o 627ms
#067 Lv07 T01 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=859p(256c)+9o 758ms
  r0:SSGTXCSS r1:XGCGTGCC r2:XXDDXGTS r3:GXXDGTXX r4:CDCTSDTG r5:SXTGGTGD r6:TDXCGSSX
#068 Lv07 T02 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=769p(256c)+9o 540ms
  r0:SXGCXCTD r1:GDGTTGSS r2:XTCGXGTS r3:GSXDGTXX r4:CDCTSDTG r5:SXTGGTGD r6:TDXCGSSX
#069 Lv07 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=764p(256c)+9o 548ms
  r0:SXGSDDCD r1:GDGGDTCS r2:XTCCXCGS r3:GSDTTGTX r4:CDCTSDSG r5:SXTGGTGD r6:TDXCGSSX
#070 Lv07 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=715p(256c)+9o 570ms
  r0:SXXDCTDC r1:GDGSDTCS r2:XTGGDXGS r3:GSDTTGTX r4:CDCTSDSG r5:SXTGGTGD r6:TDXCGSSX
#071 Lv07 T05 [combat] reply={"m":2} -> move 2 | tok=701p(256c)+5o 648ms
  r0:SXDSGTDC r1:GDXCTTCS r2:XTGSCXGS r3:GSDTTGTX r4:CDCTSDSG r5:SXTGGTGD r6:TDXCGSSX
#072 Lv07 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=796p(256c)+9o 818ms
  r0:SXTXCDDC r1:GXXSGTCS r2:XTGCTTGS r3:GSDSCXTX r4:CDCTTGSG r5:SXTTSDTD r6:TDXCGSSX
#073 Lv07 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=752p(256c)+9o 571ms
  r0:SCDCCGTC r1:GXTSGTCS r2:XTGCTTGS r3:GSDSCXTX r4:CDCTTGSG r5:SXTTSDTD r6:TDXCGSSX
#074 Lv07 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=715p(256c)+9o 532ms
  r0:SDCTXGTC r1:GXGSXTCS r2:XTTSGTGS r3:GSGCTXTX r4:CDDSCGSG r5:SXCTSDTD r6:TDXCGSSX
#075 Lv07 T09 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=774p(256c)+9o 858ms
  r0:SDCGXXGC r1:GXGCXCCS r2:XTTCGSGS r3:GSGTTXTX r4:CDDCCGSG r5:SXCTSDTD r6:TDXCGSSX
#076 Lv07 T10 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=802p(256c)+9o 930ms
  r0:SDXDGSTC r1:GXCXDXGS r2:XTGDXCCS r3:GSTDXSGX r4:CDDCTXTG r5:SXTCCGSD r6:TDXTGDTX
#077 Lv07 T10 [bounty_draft] reply={"p":1} -> pick 1 | tok=590p(256c)+5o 954ms
#078 Lv08 T01 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=787p(256c)+9o 646ms
  r0:TXDCTGGX r1:XXSSXSDT r2:DCDSXTCT r3:XXTDGCGD r4:GGTSSTGT r5:STDSGTCD r6:TCGGTXSX
#079 Lv08 T02 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=796p(256c)+9o 1013ms
  r0:GDTCSSTX r1:TDDCDCGT r2:XCSSTXDT r3:XTTSXGCD r4:GGTDXXGT r5:STDSGSCD r6:TCGGTXSX
#080 Lv08 T03 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=771p(256c)+9o 659ms
  r0:GDCDCSTX r1:TDSGSCGT r2:XCTDXTDT r3:XTSGCGCD r4:GGTCSXGT r5:STTCGSCD r6:TCGGTXSX
#081 Lv08 T04 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=934p(256c)+9o 757ms
  r0:GDSDCSTX r1:TDDGSCGT r2:XCDDXTDT r3:XSCGCGCD r4:GGCCSXGT r5:STSCGSCD r6:TCGGTXSX
#082 Lv08 T05 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=859p(256c)+9o 797ms
  r0:GXGXTGTX r1:TCCDCCGT r2:XTCGSTDT r3:XSSDGGCD r4:GGDGSXGT r5:STSDGSCD r6:TCGGTXSX
#083 Lv08 T06 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=733p(256c)+9o 872ms
  r0:TGCSXTGX r1:DCSTCDGT r2:GSXTCGDT r3:TDDSXTCD r4:GSGXSXGT r5:STXDSSCD r6:TCGGTXSX
#084 Lv08 T07 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=750p(256c)+9o 764ms
  r0:TGCSCCSS r1:DCSSDGXT r2:GSXTCTSX r3:TDDTCGCT r4:GSGSSTGX r5:STXDSSCD r6:TCGGTXSX
#085 Lv08 T08 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=725p(256c)+9o 639ms
  r0:TCSCDXXS r1:DGCSCCST r2:GCXTDGXX r3:TDDTCTST r4:GSGSCGCX r5:STXDSTGD r6:TCGGTXCX
#086 Lv08 T09 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=730p(256c)+9o 582ms
  r0:TCXCCDDS r1:DGSSDXST r2:GCXTDGXX r3:TDDTCTST r4:GSGSCGCX r5:STXDSTGD r6:TCGGTXCX
#087 Lv08 T10 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=820p(256c)+9o 937ms
  r0:TCXCTGGD r1:DGSSXTGG r2:GCXTXCXG r3:TDDTCXTS r4:GSGSXTXT r5:STXDSCGD r6:TCGGTXCX
#088 Lv08 T11 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=818p(256c)+9o 517ms
  r0:TCXCDGGD r1:DGSSTTGG r2:GCXTXCXG r3:TDDTGCTS r4:GSGSTTXT r5:STXDSCGD r6:TCGGTXCX
#089 Lv08 T12 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=838p(256c)+9o 608ms
  r0:TCXXTDCC r1:DGSCXTGD r2:GCXSDXGG r3:TDDTXGXG r4:GSGSGTXS r5:STXDSGGD r6:TCGGTXCX
#090 Lv08 T12 [bounty_draft] reply={"p":0} -> pick 0 | tok=579p(256c)+5o 687ms
#091 Lv09 T01 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=730p(256c)+9o 591ms
  r0:SSXTSDCX r1:CXCSDGDT r2:TTSCCSCG r3:SCSXCGDS r4:GGTDTSDX r5:CXTCGGTX r6:TSDXXSSD
#092 Lv09 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=740p(256c)+9o 600ms
  r0:SSCSXGSX r1:CXCCXGCT r2:TTXTCSCG r3:SCSXCGDS r4:GGTDTSDX r5:CXTCGGTX r6:TSDXXSSD
#093 Lv09 T03 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=730p(256c)+9o 611ms
  r0:CXGGSGSX r1:XDDXDGCT r2:TGTTCSCG r3:SDSXXGDS r4:GGTDTSDX r5:CXTCGGTX r6:TSDXXSSD
#094 Lv09 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=692p(256c)+9o 467ms
  r0:CTCTSGSX r1:XXGSXGCT r2:TGTTCSCG r3:SDSXXGDS r4:GGTDTSDX r5:CXTCGGTX r6:TSDXXSSD
#095 Lv09 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=679p(256c)+9o 518ms
  r0:GTDSSGSX r1:DTCTXGCT r2:GXGSCSCG r3:SDSXXGDS r4:GGTDTSDX r5:CXTCGGTX r6:TSDXXSSD
#096 Lv09 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=678p(256c)+9o 567ms
  r0:GTDXTCGX r1:DTCTGGCT r2:GXGSDSCG r3:SDSXCGDS r4:GGTDTSDX r5:CXTCGGTX r6:TSDXXSSD
#097 Lv09 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=725p(256c)+9o 532ms
  r0:GTTCCSTX r1:DTCTTCCT r2:GXGSDSCG r3:SDSXCGDS r4:GGTDTSDX r5:CXTCGGTX r6:TSDXXSSD
#098 Lv09 T08 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=747p(256c)+9o 581ms
  r0:GXSSDSTX r1:DTXCSCCT r2:GXGSDSCG r3:SDSXCGDS r4:GGTDTSDX r5:CXTCGGTX r6:TSDXXSSD
#099 Lv09 T09 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=701p(256c)+9o 872ms
  r0:GXTCTDTX r1:DTXCDCCT r2:GXGSDSCG r3:SDSXCGDS r4:GGTDTSDX r5:CXTCGGTX r6:TSDXXSSD
#100 Lv09 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=734p(256c)+9o 532ms
  r0:GXTCXXCX r1:DDTDTDTT r2:GTGSDSCG r3:SDSXCGDS r4:GGTDTSDX r5:CXTCGGTX r6:TSDXXSSD
#101 Lv09 T11 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=700p(256c)+9o 583ms
  r0:GXTCXDDX r1:DDTDGXTC r2:GTGSXSCG r3:SDSXCGDS r4:GGTDTSDX r5:CXTCGGTX r6:TSDXXSSD
#102 Lv09 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=643p(256c)+9o 943ms
  r0:CDGXSXGX r1:GXTCTGTC r2:GTGSDSCG r3:SDSXCGDS r4:GGTDTSDX r5:CXTCGGTX r6:TSDXXSSD
#103 Lv09 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=785p(256c)+9o 812ms
  r0:GSDTXCTG r1:DCGXDXTC r2:GCSTDSCG r3:CTGSCGSC r4:CDSGTCGG r5:XSXSXGST r6:DCDCXSDG
#104 Lv09 T14 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=828p(256c)+9o 838ms
  r0:GSDDSSTG r1:CCGTDCTC r2:XGSTDSCG r3:XTGSCGSC r4:DDSGTCGG r5:XSXSXGST r6:DCDCXSDG
#105 Lv09 T14 [bounty_draft] reply={"p":0} -> pick 0 | tok=582p(256c)+5o 559ms
#106 Lv10 T01 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=874p(256c)+9o 1059ms
  r0:DGCCDCGX r1:TCDXSSXS r2:CSCCSTTD r3:GTDTDTDT r4:CSCXSDCC r5:SGDSXSGG r6:GCSDDSDT
#107 Lv10 T02 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=833p(256c)+9o 795ms
  r0:XXCCDCGX r1:DGCCSSXS r2:TSDXSTTD r3:GTDTDTDT r4:CSCXSDCC r5:SGDSXSGG r6:GCSDDSDT
#108 Lv10 T03 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=770p(256c)+9o 1059ms
  r0:XXDGCCDS r1:DGCCGTGC r2:TSDXSCGS r3:GTDTSSXD r4:CSCXDTCC r5:SGDSXSGG r6:GCSDDSDT
#109 Lv10 T04 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=736p(256c)+9o 794ms
  r0:XXDGCDDS r1:DGDGGTGC r2:TSXXSCGS r3:GTCTSSXD r4:CSCXDTCC r5:SGDSXSGG r6:GCSDDSDT
#110 Lv10 T05 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=718p(256c)+9o 693ms
  r0:XXTSXTDS r1:DGDGCTGC r2:TSDGGSGS r3:GTCTSDXD r4:CSCXDTCC r5:SGDSXCGG r6:GCSDDTDT
```

</details>
