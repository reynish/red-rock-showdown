# Game 03 · DEPUTY (Balanced) — DEFEAT @ LV 15

- **Agent:** `DEPUTY` (Balanced persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 15** (`defeat`, Level `15/15`, Stage `3`)
- **Final Hero:** LV `15` | HP `0/210` | SHD `0` | ATK `50` | Mult `1.85x`
- **Final Powers (3/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] DUST CLOAK` (T1 cactus, 6g) · `[2] GATLING VOLLEY` (T3 tonic, 15g)
- **Bounties Picked (12):** `bandolier_charge`, `iron_sights`, `iron_sights`, `bandolier_charge`, `iron_sights`, `saloon_tonic`, `iron_sights`, `iron_sights`, `bandolier_charge`, `bandolier_charge`, `iron_sights`, `hollow_points`
- **Combat Telemetry:** `184` swaps | `57` extra turns | `4330` dmg dealt | `827` dmg taken
- **LLM Usage & Timing:** `198` decisions (`0` fallbacks) | Prompt `177,983` tok (Cached `77,056` tok, `43.3%`) | Completion `1,510` tok | Total `179,493` tok | `90.34s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 9` — (3,1-4,1) 5X ~34dmg +TURN | Dealt 34 dmg; +1 EXTRA TURN |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 34/68hp | `move 10` — (2,7-3,7) 3D | (2,7-3,7) 3D |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 34/68hp | `move 2` — (1,2-2,2) 4T +TURN | +1 EXTRA TURN |
| 4 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 34/68hp | `move 0` — (0,1-0,2) 3G +3gold | (0,1-0,2) 3G +3gold |
| 5 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 34/68hp | `tmove 0 0` — (0,2-0,3) 3D | (0,2-0,3) 3D |
| 6 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 34/68hp | `move 6` — (4,4-5,4) 4D +TURN | +1 EXTRA TURN |
| 7 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 34/68hp | `move 0` — (0,6-0,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg |
| 8 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 4/68hp | `tmove 0 8` — (4,1-4,2) 3X ~18dmg | Dealt 4 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 9 | 1 | `bounty_draft` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 2 (HP 180->180) |
| 10 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `tmove 0 6` — (6,5-6,6) 3X ~20dmg | Dealt 20 dmg |
| 11 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 67/87hp | `tmove 0 7` — (4,2-4,3) 3S | (4,2-4,3) 3S |
| 12 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 67/87hp | `move 3` — (3,3-3,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 13 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 67/87hp | `move 5` — (3,4-3,5) 3S | (3,4-3,5) 3S |
| 14 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 67/87hp | `tmove 0 4` — (2,7-3,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; Took 16 dmg |
| 15 | 2 | `combat` | 164/180hp 20atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 29/87hp | `move 6` — (3,5-3,6) 3X ~20dmg | Dealt 20 dmg |
| 16 | 2 | `combat` | 164/180hp 20atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 9/87hp | `tmove 0 4` — (3,2-3,3) 3S | +1 EXTRA TURN |
| 17 | 2 | `combat` | 164/180hp 20atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 9/87hp | `tmove 0 9` — (3,1-3,2) 3X ~20dmg | Dealt 9 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 18 | 2 | `bounty_draft` | 164/180hp 20atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 3 (HP 164->180) |
| 19 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 10` — (5,5-5,6) 4G +TURN +4gold | +1 EXTRA TURN |
| 20 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 1` — (0,2-1,2) 4S +TURN | +1 EXTRA TURN |
| 21 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 1` — (1,1-1,2) 3D+4C +TURN | Dealt 29 dmg; +1 EXTRA TURN |
| 22 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 48/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 1` — (0,2-1,2) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; +1 EXTRA TURN |
| 23 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 2/6) | [0]*DUST DRIFTER 2/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (1,1-2,1) 3X ~24dmg | Dealt 2 dmg; KO'd DUST DRIFTER |
| 24 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 77/77hp | `move 6` — (2,5-2,6) 3G+3C +3gold | +1 EXTRA TURN |
| 25 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 7` — (6,0-6,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; Took 16 dmg |
| 26 | 3 | `combat` | 164/180hp 24atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 31/77hp | `tmove 1 4` — (1,5-2,5) 3X ~24dmg | Dealt 24 dmg |
| 27 | 3 | `combat` | 164/180hp 24atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 7/77hp | `tmove 1 0` — (1,5-2,5) 3T | (1,5-2,5) 3T |
| 28 | 3 | `combat` | 164/180hp 24atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 7/77hp | `tmove 1 5` — (5,4-6,4) 3D | +1 EXTRA TURN |
| 29 | 3 | `combat` | 164/180hp 24atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 7/77hp | `tmove 1 3` — (2,5-3,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 7 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 30 | 3 | `bounty_draft` | 164/180hp 24atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 4 (HP 164->180) |
| 31 | 4 | `combat` | 180/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 8` — (2,3-2,4) 4S +TURN | +1 EXTRA TURN |
| 32 | 4 | `combat` | 180/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 9` — (4,0-4,1) 3X ~28dmg | Dealt 28 dmg; Took 12 dmg |
| 33 | 4 | `combat` | 168/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 70/98hp · [1]DUST DRIFTER 81/81hp | `move 8` — (4,3-4,4) 3T+3C | (4,3-4,4) 3T+3C |
| 34 | 4 | `combat` | 168/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 70/98hp · [1]DUST DRIFTER 81/81hp | `move 10` — (6,5-6,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 53 dmg; Took 17 dmg |
| 35 | 4 | `combat` | 151/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 17/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 6` — (6,3-6,4) 3S | Cast SNAP SHOT; Dealt 70 dmg; KO'd CATTLE RUSTLER; +1 EXTRA TURN |
| 36 | 4 | `combat` | 151/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 28/81hp | `move 0` — (0,6-0,7) 3S | (0,6-0,7) 3S |
| 37 | 4 | `combat` | 151/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 28/81hp | `tmove 1 2` — (0,6-1,6) 4G +TURN +4gold | +1 EXTRA TURN |
| 38 | 4 | `combat` | 151/180hp 28atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 28/81hp | `move 2` — (3,4-3,5) 3S | (3,4-3,5) 3S |
| 39 | 4 | `combat` | 151/180hp 28atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 28/81hp | `tmove 1 0` — (1,0-1,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 28 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 40 | 4 | `bounty_draft` | 151/180hp 28atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 5 (HP 151->180) |
| 41 | 5 | `combat` | 180/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 10` — (5,0-5,1) 5T +TURN | +1 EXTRA TURN |
| 42 | 5 | `combat` | 180/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 14` — (5,0-5,1) 4S +TURN | +1 EXTRA TURN |
| 43 | 5 | `combat` | 180/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 12` — [target 1] (5,2-6,2) 3X ~30dmg | Targeted [1] CATTLE RUSTLER; Dealt 30 dmg; +1 EXTRA TURN |
| 44 | 5 | `combat` | 180/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 73/103hp | `tmove 1 0` — (0,0-0,1) 3X ~30dmg | Dealt 30 dmg |
| 45 | 5 | `combat` | 180/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 43/103hp | `tmove 1 8` — (3,5-4,5) 3S | (3,5-4,5) 3S |
| 46 | 5 | `combat` | 180/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 43/103hp | `tmove 1 0` — (1,0-2,0) 3C | Took 14 dmg |
| 47 | 5 | `combat` | 166/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 43/103hp | `tmove 1 1` — (1,6-2,6) 3S | (1,6-2,6) 3S |
| 48 | 5 | `combat` | 166/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 43/103hp | `tmove 1 5` — (4,4-4,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 49 | 5 | `combat` | 166/180hp 30atk · [0]SNAP SHOT(T1 4/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 43/103hp | `tmove 1 4` — (2,3-2,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 43 dmg; KO'd CATTLE RUSTLER |
| 50 | 5 | `combat` | 166/180hp 30atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 0` — (1,2-1,3) 3T | Dealt 36 dmg |
| 51 | 5 | `combat` | 166/180hp 30atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 105/141hp | `tmove 0 0` — (1,1-2,1) 3X ~30dmg | Dealt 30 dmg |
| 52 | 5 | `combat` | 166/180hp 30atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 75/141hp | `tmove 0 0` — (1,1-1,2) 3X ~30dmg | Dealt 30 dmg |
| 53 | 5 | `combat` | 166/180hp 30atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 45/141hp | `move 3` — (3,4-3,5) 4D +TURN | Dealt 36 dmg; +1 EXTRA TURN |
| 54 | 5 | `combat` | 166/180hp 30atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 9/141hp | `tmove 0 2` — (2,4-2,5) 3X ~30dmg | Dealt 9 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 55 | 5 | `power_draft` | 166/180hp 30atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 0` — Drafted DUST CLOAK (T1 cactus) | Drafted DUST CLOAK (T1 cactus); Started Lv 6 (HP 166->180) |
| 56 | 6 | `combat` | 180/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 3` — (2,2-2,3) 5X ~57dmg+4T +TURN | Dealt 57 dmg; +1 EXTRA TURN |
| 57 | 6 | `combat` | 180/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 56/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 6` — (1,3-2,3) 3G+3S FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; KO'd DUST OUTLAW |
| 58 | 6 | `combat` | 180/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST DRIFTER 90/90hp | `move 0` — (1,4-2,4) 3T | (1,4-2,4) 3T |
| 59 | 6 | `combat` | 180/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST DRIFTER 90/90hp | `move 2` — (4,2-5,2) 3G +3gold | (4,2-5,2) 3G +3gold |
| 60 | 6 | `combat` | 180/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST DRIFTER 90/90hp | `move 8` — (5,3-6,3) 3C +3cactus | Took 26 dmg |
| 61 | 6 | `combat` | 154/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST DRIFTER 90/90hp | `tmove 1 8` — (3,5-4,5) 3X ~30dmg | Dealt 30 dmg |
| 62 | 6 | `combat` | 154/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST DRIFTER 60/90hp | `move 1` — (0,3-0,4) 5C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 26 HP; +1 EXTRA TURN |
| 63 | 6 | `combat` | 180/180hp +23shd 30atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST DRIFTER 60/90hp | `tmove 1 7` — (3,4-3,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 60 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 64 | 6 | `bounty_draft` | 180/180hp +23shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 7 (HP 180->180) |
| 65 | 7 | `combat` | 180/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 6` — (4,6-5,6) 3X ~34dmg | Dealt 34 dmg |
| 66 | 7 | `combat` | 180/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 94/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `move 7` — (5,7-6,7) 3T | (5,7-6,7) 3T |
| 67 | 7 | `combat` | 180/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 94/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 3` — (2,0-2,1) 3T | Took 15 dmg |
| 68 | 7 | `combat` | 165/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 94/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 0` — (0,2-0,3) 3G +3gold | Took 15 dmg |
| 69 | 7 | `combat` | 150/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 94/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 1` — (1,6-2,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 73 dmg; Took 15 dmg |
| 70 | 7 | `combat` | 135/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 21/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 2` — (1,4-1,5) 5D +TURN | +1 EXTRA TURN |
| 71 | 7 | `combat` | 135/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 21/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 4` — (2,5-2,6) 5S +TURN | +1 EXTRA TURN |
| 72 | 7 | `combat` | 135/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 21/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 4` — (2,6-3,6) 3X ~34dmg+3G +3gold | Dealt 75 dmg; KO'd RATTLER BANDIT; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 73 | 7 | `combat` | 115/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 64/118hp (0/9) | `move 0` — (0,2-0,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 28 HP; Blocked 15 dmg |
| 74 | 7 | `combat` | 143/180hp +8shd 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 64/118hp (0/9) | `tmove 1 5` — (2,2-3,2) 3S+3C +3cactus | (2,2-3,2) 3S+3C +3cactus |
| 75 | 7 | `combat` | 143/180hp +8shd 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 64/118hp (3/9) | `tmove 1 0` — (0,4-1,4) 3D | (0,4-1,4) 3D |
| 76 | 7 | `combat` | 143/180hp +8shd 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 64/118hp (3/9) | `tmove 1 0` — (0,3-1,3) 3X ~34dmg | Dealt 34 dmg; Took 7 dmg (8 blocked) |
| 77 | 7 | `combat` | 136/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 30/118hp (3/9) | `tmove 1 2` — (3,4-4,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 78 | 7 | `bounty_draft` | 136/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 8 (HP 136->210) |
| 79 | 8 | `combat` | 210/210hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 7` — (1,1-2,1) 3D+3S | Took 17 dmg |
| 80 | 8 | `combat` | 193/210hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 2` — (0,5-1,5) 5G +TURN +5gold | +1 EXTRA TURN |
| 81 | 8 | `combat` | 193/210hp 34atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (1,1-1,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 73 dmg |
| 82 | 8 | `combat` | 193/210hp 34atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 67/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (1,2-1,3) 3C +3cactus | (1,2-1,3) 3C +3cactus |
| 83 | 8 | `combat` | 193/210hp 34atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 67/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 0` — (3,1-4,1) 3T | (3,1-4,1) 3T |
| 84 | 8 | `combat` | 193/210hp 34atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 67/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 0` — (1,2-2,2) 3G +3gold | Took 17 dmg |
| 85 | 8 | `combat` | 176/210hp 34atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 67/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 2` — (3,2-4,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 33 HP |
| 86 | 8 | `combat` | 209/210hp +23shd 34atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 67/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 0` — (3,3-4,3) 3S | (3,3-4,3) 3S |
| 87 | 8 | `combat` | 209/210hp +23shd 34atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 67/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 2` — (5,3-5,4) 3X ~34dmg | Dealt 34 dmg |
| 88 | 8 | `combat` | 209/210hp +23shd 34atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 33/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 2` — (5,3-6,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 33 dmg; KO'd DYNAMITE KID; Blocked 16 dmg |
| 89 | 8 | `combat` | 209/210hp +7shd 34atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 124/124hp (6/9) | `tmove 1 5` — (3,4-3,5) 3X ~34dmg | Dealt 34 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 13 dmg (7 blocked) |
| 90 | 8 | `combat` | 196/210hp 34atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 90/124hp (0/9) | `move 2` — (2,1-2,2) 3G +3gold | (2,1-2,2) 3G +3gold |
| 91 | 8 | `combat` | 196/210hp 34atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 90/124hp (3/9) | `move 1` — (1,2-2,2) 4C +TURN +4cactus | +1 EXTRA TURN |
| 92 | 8 | `combat` | 196/210hp 34atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST OUTLAW 90/124hp (3/9) | `move 4` — (2,2-2,3) 4S +TURN | +1 EXTRA TURN |
| 93 | 8 | `combat` | 196/210hp 34atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST OUTLAW 90/124hp (3/9) | `move 3` — (4,3-5,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 14 HP; Blocked 16 dmg |
| 94 | 8 | `combat` | 210/210hp +7shd 34atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST OUTLAW 90/124hp (3/9) | `tmove 1 0` — (1,6-1,7) 3T | (1,6-1,7) 3T |
| 95 | 8 | `combat` | 210/210hp +7shd 34atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST OUTLAW 90/124hp (3/9) | `tmove 1 4` — (5,0-5,1) 3X ~34dmg | Dealt 34 dmg |
| 96 | 8 | `combat` | 210/210hp +7shd 34atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST OUTLAW 56/124hp (3/9) | `tmove 1 0` — (1,2-1,3) 3X ~34dmg | Dealt 34 dmg; Took 9 dmg (7 blocked) |
| 97 | 8 | `combat` | 201/210hp 34atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST OUTLAW 22/124hp (3/9) | `tmove 1 3` — (2,2-3,2) 3C +3cactus | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 49 dmg |
| 98 | 8 | `combat` | 152/210hp 34atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST OUTLAW 22/124hp (6/9) | `tmove 1 6` — (3,5-3,6) 4X ~49dmg +TURN | Dealt 22 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 99 | 8 | `bounty_draft` | 152/210hp 34atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 4/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 9 (HP 152->194) |
| 100 | 9 | `combat` | 194/210hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 1` — (0,4-1,4) 4X ~55dmg +TURN | Dealt 55 dmg; +1 EXTRA TURN |
| 101 | 9 | `combat` | 194/210hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 91/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 4` — (2,2-2,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 102 | 9 | `combat` | 194/210hp 38atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 91/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 14` — (5,6-6,6) 4D +TURN | Dealt 91 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 103 | 9 | `combat` | 194/210hp 38atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 140/140hp (0/8) | `move 15` — (5,3-5,4) 3G+3S FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 82 dmg |
| 104 | 9 | `combat` | 194/210hp 38atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 58/140hp (3/8) | `move 10` — (2,3-3,3) 4T +TURN | +1 EXTRA TURN |
| 105 | 9 | `combat` | 194/210hp 38atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 58/140hp (3/8) | `tmove 1 5` — (2,3-3,3) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 58 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 106 | 9 | `bounty_draft` | 194/210hp 38atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 10 (HP 194->210) |
| 107 | 10 | `combat` | 210/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 6` — (5,0-5,1) 4G+3S +TURN +4gold | +1 EXTRA TURN |
| 108 | 10 | `combat` | 210/210hp 42atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 1 2` — [target 1] (1,4-1,5) 3G FIRE:SNAP_SHOT | Targeted [1] RATTLER BANDIT; Cast SNAP SHOT; Dealt 90 dmg; Took 43 dmg |
| 109 | 10 | `combat` | 167/210hp 42atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 56/146hp (0/8) | `tmove 1 6` — (2,4-2,5) 3X ~42dmg | Dealt 42 dmg |
| 110 | 10 | `combat` | 167/210hp 42atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 14/146hp (4/8) | `tmove 1 0` — (1,3-1,4) 3T | (1,3-1,4) 3T |
| 111 | 10 | `combat` | 167/210hp 42atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 219/219hp (6/10) · [1]*RATTLER BANDIT 14/146hp (4/8) | `tmove 1 0` — (0,4-1,4) 3X ~42dmg | Dealt 14 dmg; KO'd RATTLER BANDIT |
| 112 | 10 | `combat` | 167/210hp 42atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 219/219hp (6/10) | `move 10` — (5,0-5,1) 3X ~42dmg | Dealt 42 dmg |
| 113 | 10 | `combat` | 167/210hp 42atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 177/219hp (6/10) | `tmove 0 1` — (1,4-2,4) 4S +TURN | +1 EXTRA TURN |
| 114 | 10 | `combat` | 167/210hp 42atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 177/219hp (6/10) | `move 0` — (1,6-2,6) 3X ~42dmg | Dealt 42 dmg |
| 115 | 10 | `combat` | 167/210hp 42atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 135/219hp (9/10) | `tmove 0 0` — (1,2-2,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Dealt 50 dmg; Healed 33 HP; Blocked 20 dmg |
| 116 | 10 | `combat` | 200/210hp +3shd 42atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 85/219hp (9/10) | `move 7` — (3,0-3,1) 4C +TURN +4cactus | +1 EXTRA TURN |
| 117 | 10 | `combat` | 200/210hp +3shd 42atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6) | [0]*CANYON BRUTE 85/219hp (9/10) | `tmove 0 0` — (1,5-1,6) 3S | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 25 dmg (3 blocked) |
| 118 | 10 | `combat` | 175/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [0]*CANYON BRUTE 85/219hp (0/10) | `move 0` — (0,3-0,4) 3X ~42dmg | Dealt 42 dmg |
| 119 | 10 | `combat` | 175/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [0]*CANYON BRUTE 43/219hp (3/10) | `tmove 0 4` — (3,1-4,1) 3S+3T | Took 20 dmg |
| 120 | 10 | `combat` | 155/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [0]*CANYON BRUTE 43/219hp (3/10) | `move 1` — (0,2-0,3) 3G+3C +3gold +3cactus | Cast DUST CLOAK; Healed 33 HP |
| 121 | 10 | `combat` | 188/210hp +23shd 42atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 2/6) | [0]*CANYON BRUTE 43/219hp (6/10) | `tmove 0 4` — (4,0-4,1) 3G FIRE:SNAP_SHOT | Dealt 43 dmg; KO'd CANYON BRUTE; Cleared Lv 10 -> power_draft |
| 122 | 10 | `power_draft` | 188/210hp +23shd 42atk · [0]SNAP SHOT(T1 6/6), [1]DUST CLOAK(T1 2/6) | (wave cleared) | `pick 0` — Drafted GATLING VOLLEY (T3 tonic) | Drafted GATLING VOLLEY (T3 tonic); Started Lv 11 (HP 188->210) |
| 123 | 11 | `combat` | 210/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 1 7` — [target 1] (2,6-3,6) 4X ~61dmg +TURN | Targeted [1] DUST OUTLAW; Dealt 61 dmg; +1 EXTRA TURN |
| 124 | 11 | `combat` | 210/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]GATLING VOLLEY(T3 0/15) | [0]BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]*DUST OUTLAW 79/140hp (0/9) | `tmove 1 5` — (2,0-2,1) 3X ~42dmg | Dealt 42 dmg |
| 125 | 11 | `combat` | 210/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]GATLING VOLLEY(T3 0/15) | [0]BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]*DUST OUTLAW 37/140hp (3/9) | `tmove 1 8` — (3,4-3,5) 3S | Enemy cast BOUNTY HUNTER: TONIC SWIG |
| 126 | 11 | `combat` | 210/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]GATLING VOLLEY(T3 0/15) | [0]BOUNTY HUNTER 188/188hp (3/9,0/9) · [1]*DUST OUTLAW 37/140hp (7/9) | `tmove 1 0` — (1,1-2,1) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 127 | 11 | `combat` | 210/210hp +3shd 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]BOUNTY HUNTER 188/188hp (3/9,3/9) · [1]*DUST OUTLAW 37/140hp (0/9) | `tmove 1 4` — (4,3-4,4) 3G +3gold | Cast SNAP SHOT, DUST CLOAK; Dealt 127 dmg; KO'd DUST OUTLAW; +1 EXTRA TURN |
| 128 | 11 | `combat` | 210/210hp +26shd 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]*BOUNTY HUNTER 98/188hp (3/9,3/9) | `tmove 0 3` — (0,3-1,3) 4S +TURN | +1 EXTRA TURN |
| 129 | 11 | `combat` | 210/210hp +26shd 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]*BOUNTY HUNTER 98/188hp (3/9,3/9) | `tmove 0 0` — (1,3-2,3) 3T +3tonic | (1,3-2,3) 3T +3tonic |
| 130 | 11 | `combat` | 210/210hp +26shd 42atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 3/15) | [0]*BOUNTY HUNTER 98/188hp (6/9,3/9) | `tmove 0 0` — (0,6-1,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 90 dmg; Enemy cast BOUNTY HUNTER: SNIPE; Blocked 26 dmg |
| 131 | 11 | `combat` | 210/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 3/15) | [0]*BOUNTY HUNTER 8/188hp (0/9,3/9) | `tmove 0 0` — (2,3-3,3) 3G +3gold | Took 20 dmg |
| 132 | 11 | `combat` | 190/210hp 42atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]GATLING VOLLEY(T3 3/15) | [0]*BOUNTY HUNTER 8/188hp (0/9,3/9) | `tmove 0 0` — (0,1-0,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 8 dmg; KO'd BOUNTY HUNTER; Cleared Lv 11 -> bounty_draft |
| 133 | 11 | `bounty_draft` | 190/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]GATLING VOLLEY(T3 3/15) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 12 (HP 190->210) |
| 134 | 12 | `combat` | 210/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `tmove 1 6` — [target 1] (2,6-2,7) 3X ~44dmg+3S | Targeted [1] DYNAMITE KID; Dealt 44 dmg; Took 41 dmg |
| 135 | 12 | `combat` | 169/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]GATLING VOLLEY(T3 0/15) | [0]CANYON BRUTE 237/237hp (6/10) · [1]*DYNAMITE KID 121/165hp (7/8) | `tmove 1 1` — (0,5-1,5) 3X ~44dmg | Cast DUST CLOAK; Dealt 44 dmg; Healed 37 HP |
| 136 | 12 | `combat` | 206/210hp +26shd 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]CANYON BRUTE 237/237hp (9/10) · [1]*DYNAMITE KID 77/165hp (7/8) | `tmove 1 10` — (5,5-6,5) 3S | Enemy cast DYNAMITE KID: TNT TOSS; Took 19 dmg (26 blocked) |
| 137 | 12 | `combat` | 187/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]CANYON BRUTE 237/237hp (9/10) · [1]*DYNAMITE KID 77/165hp (0/8) | `tmove 1 13` — (5,6-6,6) 3T +3tonic | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 28 dmg |
| 138 | 12 | `combat` | 159/210hp 44atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 1/15) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 77/165hp (0/8) | `tmove 1 4` — (2,6-3,6) 4S+3T +TURN +3tonic | +1 EXTRA TURN |
| 139 | 12 | `combat` | 159/210hp 44atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 7/15) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 77/165hp (0/8) | `tmove 1 4` — (0,5-1,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 140 | 12 | `combat` | 159/210hp 44atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 7/15) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 77/165hp (0/8) | `tmove 1 0` — (0,1-0,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 77 dmg; KO'd DYNAMITE KID |
| 141 | 12 | `combat` | 159/210hp 44atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 7/15) | [0]*CANYON BRUTE 237/237hp (3/10) | `tmove 0 0` — (1,0-1,1) 3S | (1,0-1,1) 3S |
| 142 | 12 | `combat` | 159/210hp 44atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 7/15) | [0]*CANYON BRUTE 237/237hp (3/10) | `tmove 0 3` — (4,4-4,5) 3S | Dealt 53 dmg |
| 143 | 12 | `combat` | 159/210hp 44atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 7/15) | [0]*CANYON BRUTE 184/237hp (6/10) | `tmove 0 3` — (3,1-3,2) 4C +TURN +4cactus | +1 EXTRA TURN |
| 144 | 12 | `combat` | 159/210hp 44atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6), [2]GATLING VOLLEY(T3 7/15) | [0]*CANYON BRUTE 184/237hp (6/10) | `move 9` — (4,3-5,3) 4T +TURN +4tonic | +1 EXTRA TURN |
| 145 | 12 | `combat` | 159/210hp 44atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6), [2]GATLING VOLLEY(T3 11/15) | [0]*CANYON BRUTE 184/237hp (6/10) | `move 10` — (5,1-5,2) 4X ~64dmg +TURN | Dealt 64 dmg; +1 EXTRA TURN |
| 146 | 12 | `combat` | 159/210hp 44atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6), [2]GATLING VOLLEY(T3 11/15) | [0]*CANYON BRUTE 120/237hp (6/10) | `move 13` — (5,3-6,3) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 120 dmg; KO'd CANYON BRUTE; Cleared Lv 12 -> bounty_draft |
| 147 | 12 | `bounty_draft` | 159/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]GATLING VOLLEY(T3 11/15) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 13 (HP 159->210) |
| 148 | 13 | `combat` | 210/210hp 46atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 5` — (5,2-6,2) 3X ~46dmg | Dealt 46 dmg |
| 149 | 13 | `combat` | 210/210hp 46atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]*BOUNTY HUNTER 157/203hp (0/9,3/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 2` — (3,1-3,2) 3D | (3,1-3,2) 3D |
| 150 | 13 | `combat` | 210/210hp 46atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]*BOUNTY HUNTER 157/203hp (0/9,3/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 5` — (3,4-4,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 151 | 13 | `combat` | 210/210hp 46atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6), [2]GATLING VOLLEY(T3 0/15) | [0]*BOUNTY HUNTER 157/203hp (0/9,3/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 6` — (2,6-2,7) 3X ~46dmg | Dealt 46 dmg; Took 19 dmg |
| 152 | 13 | `combat` | 191/210hp 46atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6), [2]GATLING VOLLEY(T3 0/15) | [0]*BOUNTY HUNTER 111/203hp (0/9,3/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 8` — (3,4-4,4) 4S +TURN | Cast DUST CLOAK; Healed 19 HP; +1 EXTRA TURN |
| 153 | 13 | `combat` | 210/210hp +29shd 46atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]*BOUNTY HUNTER 111/203hp (0/9,3/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 10` — (3,6-4,6) 4T +TURN +4tonic | +1 EXTRA TURN |
| 154 | 13 | `combat` | 210/210hp +29shd 46atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 4/15) | [0]*BOUNTY HUNTER 111/203hp (0/9,3/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 1` — (0,5-1,5) 5G+3C +TURN FIRE:SNAP_SHOT +3cactus | Cast SNAP SHOT; Dealt 111 dmg; KO'd BOUNTY HUNTER; +1 EXTRA TURN |
| 155 | 13 | `combat` | 210/210hp +29shd 46atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]GATLING VOLLEY(T3 4/15) | [1]*RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 1 8` — (3,6-3,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 121 dmg |
| 156 | 13 | `combat` | 210/210hp +29shd 46atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]GATLING VOLLEY(T3 4/15) | [1]*RATTLER BANDIT 43/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 0` — (0,2-1,2) 3X ~46dmg | Dealt 43 dmg; KO'd RATTLER BANDIT; Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 157 | 13 | `combat` | 210/210hp +9shd 46atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]GATLING VOLLEY(T3 4/15) | [2]*DUST OUTLAW 151/151hp (0/9) | `move 11` — (5,3-6,3) 3S+3C FIRE:DUST_CLOAK | Cast DUST CLOAK |
| 158 | 13 | `combat` | 210/210hp +38shd 46atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 7/15) | [2]*DUST OUTLAW 151/151hp (3/9) | `move 1` — (4,2-4,3) 3G+3T +3gold +3tonic | (4,2-4,3) 3G+3T +3gold +3tonic |
| 159 | 13 | `combat` | 210/210hp +38shd 46atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 10/15) | [2]*DUST OUTLAW 151/151hp (3/9) | `move 0` — (0,4-1,4) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 121 dmg; +1 EXTRA TURN |
| 160 | 13 | `combat` | 210/210hp +38shd 46atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 10/15) | [2]*DUST OUTLAW 30/151hp (3/9) | `tmove 2 0` — (0,3-0,4) 3T +3tonic | (0,3-0,4) 3T +3tonic |
| 161 | 13 | `combat` | 210/210hp +38shd 46atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 13/15) | [2]*DUST OUTLAW 30/151hp (3/9) | `tmove 2 6` — (3,5-4,5) 5X ~87dmg +TURN | Dealt 30 dmg; KO'd DUST OUTLAW; Cleared Lv 13 -> bounty_draft |
| 162 | 13 | `bounty_draft` | 210/210hp +38shd 46atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 13/15) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 14 (HP 210->210) |
| 163 | 14 | `combat` | 210/210hp 50atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 2 7` — [target 2] (3,7-4,7) 3X ~50dmg | Targeted [2] DYNAMITE KID; Dealt 50 dmg; Took 22 dmg |
| 164 | 14 | `combat` | 188/210hp 50atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]*DYNAMITE KID 127/177hp (0/8) | `tmove 2 0` — (2,1-3,1) 3C +3cactus | (2,1-3,1) 3C +3cactus |
| 165 | 14 | `combat` | 188/210hp 50atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]GATLING VOLLEY(T3 0/15) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) · [2]*DYNAMITE KID 127/177hp (3/8) | `move 3` — (2,3-2,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 22 HP; Blocked 22 dmg |
| 166 | 14 | `combat` | 210/210hp +7shd 50atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) · [2]*DYNAMITE KID 127/177hp (3/8) | `tmove 2 14` — (5,3-6,3) 3D | Cast SNAP SHOT; Dealt 127 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 167 | 14 | `combat` | 210/210hp +7shd 50atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]GATLING VOLLEY(T3 0/15) | [0]*CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) | `tmove 0 6` — (3,3-3,4) 4D +TURN | +1 EXTRA TURN |
| 168 | 14 | `combat` | 210/210hp +7shd 50atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]GATLING VOLLEY(T3 0/15) | [0]*CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) | `tmove 0 5` — (3,5-4,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 132 dmg |
| 169 | 14 | `combat` | 210/210hp +7shd 50atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]GATLING VOLLEY(T3 0/15) | [0]*CANYON BRUTE 123/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (6/9,3/9) | `tmove 0 8` — (3,4-3,5) 3D+3C FIRE:DUST_CLOAK | Cast DUST CLOAK |
| 170 | 14 | `combat` | 210/210hp +36shd 50atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]*CANYON BRUTE 123/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (6/9,6/9) | `tmove 0 14` — (5,5-6,5) 3S | Enemy cast BOUNTY HUNTER: SNIPE; Took 12 dmg (36 blocked) |
| 171 | 14 | `combat` | 198/210hp 50atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]*CANYON BRUTE 123/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (0/9,6/9) | `tmove 0 1` — (1,5-1,6) 3X ~50dmg | Dealt 50 dmg; Enemy cast BOUNTY HUNTER: TONIC SWIG |
| 172 | 14 | `combat` | 198/210hp 50atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 3/15) | [0]*CANYON BRUTE 73/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) | `tmove 0 7` — (3,6-4,6) 3S | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 28 dmg |
| 173 | 14 | `combat` | 170/210hp 50atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 1/15) | [0]*CANYON BRUTE 73/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) | `tmove 0 17` — (4,4-5,4) 5C +TURN +5cactus | Dealt 60 dmg; +1 EXTRA TURN |
| 174 | 14 | `combat` | 170/210hp 50atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]GATLING VOLLEY(T3 1/15) | [0]*CANYON BRUTE 13/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) | `tmove 0 3` — (2,1-3,1) 5D +TURN | +1 EXTRA TURN |
| 175 | 14 | `combat` | 170/210hp 50atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]GATLING VOLLEY(T3 1/15) | [0]*CANYON BRUTE 13/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) | `tmove 0 1` — (2,4-3,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 40 HP; Blocked 22 dmg |
| 176 | 14 | `combat` | 210/210hp +7shd 50atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]GATLING VOLLEY(T3 1/15) | [0]*CANYON BRUTE 13/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) | `tmove 0 0` — (0,1-1,1) 3X ~50dmg | Dealt 13 dmg; KO'd CANYON BRUTE |
| 177 | 14 | `combat` | 210/210hp +7shd 50atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]GATLING VOLLEY(T3 1/15) | [1]*BOUNTY HUNTER 210/210hp (3/9,0/9) | `move 6` — (3,4-3,5) 3T +3tonic | (3,4-3,5) 3T +3tonic |
| 178 | 14 | `combat` | 210/210hp +7shd 50atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]GATLING VOLLEY(T3 4/15) | [1]*BOUNTY HUNTER 210/210hp (3/9,3/9) | `tmove 1 0` — (2,0-2,1) 3S | Took 15 dmg (7 blocked) |
| 179 | 14 | `combat` | 195/210hp 50atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]GATLING VOLLEY(T3 4/15) | [1]*BOUNTY HUNTER 210/210hp (3/9,3/9) | `move 1` — (0,2-1,2) 4T +TURN +4tonic | +1 EXTRA TURN |
| 180 | 14 | `combat` | 195/210hp 50atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]GATLING VOLLEY(T3 8/15) | [1]*BOUNTY HUNTER 210/210hp (3/9,3/9) | `tmove 1 5` — (3,4-3,5) 3X ~50dmg | Dealt 50 dmg |
| 181 | 14 | `combat` | 195/210hp 50atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 5/6), [2]GATLING VOLLEY(T3 8/15) | [1]*BOUNTY HUNTER 160/210hp (3/9,7/9) | `move 0` — (0,3-1,3) 4C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; Dealt 70 dmg; Healed 15 HP; +1 EXTRA TURN |
| 182 | 14 | `combat` | 210/210hp +29shd 50atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]GATLING VOLLEY(T3 8/15) | [1]*BOUNTY HUNTER 90/210hp (3/9,7/9) | `tmove 1 6` — (5,2-6,2) 3X ~50dmg | Cast DUST CLOAK; Dealt 50 dmg; Enemy cast BOUNTY HUNTER: TONIC SWIG; Enemy healed 28 HP |
| 183 | 14 | `combat` | 210/210hp +58shd 50atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 8/15) | [1]*BOUNTY HUNTER 68/210hp (3/9,0/9) | `tmove 1 0` — (1,4-1,5) 3T +3tonic | Blocked 22 dmg |
| 184 | 14 | `combat` | 210/210hp +36shd 50atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 11/15) | [1]*BOUNTY HUNTER 68/210hp (3/9,0/9) | `move 6` — (3,0-3,1) 4C +TURN +4cactus | Cast DUST CLOAK; +1 EXTRA TURN |
| 185 | 14 | `combat` | 210/210hp +65shd 50atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6), [2]GATLING VOLLEY(T3 11/15) | [1]*BOUNTY HUNTER 68/210hp (3/9,0/9) | `tmove 1 0` — (0,2-1,2) 3X ~50dmg+3C +3cactus | Dealt 50 dmg |
| 186 | 14 | `combat` | 210/210hp +65shd 50atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 4/6), [2]GATLING VOLLEY(T3 11/15) | [1]*BOUNTY HUNTER 18/210hp (3/9,0/9) | `tmove 1 0` — (1,2-2,2) 3D | (1,2-2,2) 3D |
| 187 | 14 | `combat` | 210/210hp +65shd 50atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 4/6), [2]GATLING VOLLEY(T3 11/15) | [1]*BOUNTY HUNTER 18/210hp (6/9,0/9) | `tmove 1 0` — (0,4-1,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 18 dmg; KO'd BOUNTY HUNTER; Cleared Lv 14 -> bounty_draft |
| 188 | 14 | `bounty_draft` | 210/210hp +65shd 50atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]GATLING VOLLEY(T3 11/15) | (wave cleared) | `pick 2` — Picked bounty HOLLOW POINTS | Picked bounty HOLLOW POINTS; Started Lv 15 (HP 210->210) |
| 189 | 15 | `combat` | 210/210hp 50atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 5` — [target 1] (3,3-3,4) 3X ~50dmg | Targeted [1] DYNAMITE KID; Dealt 50 dmg; Enemy cast DYNAMITE KID: TNT TOSS, EL DIABLO - BANDIT BOSS: DUAL VOLLEY; Took 115 dmg |
| 190 | 15 | `combat` | 95/210hp 50atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,6/10) · [1]*DYNAMITE KID 133/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 1 4` — (4,2-5,2) 3X ~50dmg | Dealt 50 dmg |
| 191 | 15 | `combat` | 95/210hp 50atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,6/10) · [1]*DYNAMITE KID 83/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 1 0` — (1,7-2,7) 3S | (1,7-2,7) 3S |
| 192 | 15 | `combat` | 95/210hp 50atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]GATLING VOLLEY(T3 0/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,6/10) · [1]*DYNAMITE KID 83/183hp (6/8) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 1 4` — (4,6-4,7) 4T +TURN +4tonic | Cast DUST CLOAK; Healed 47 HP; +1 EXTRA TURN |
| 193 | 15 | `combat` | 142/210hp +33shd 50atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 4/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,6/10) · [1]*DYNAMITE KID 83/183hp (6/8) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 1 6` — (4,6-4,7) 3X ~50dmg | Cast SNAP SHOT; Dealt 83 dmg; KO'd DYNAMITE KID; Blocked 24 dmg |
| 194 | 15 | `combat` | 142/210hp +9shd 50atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 4/15) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (7/9,6/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 2 0` — [target 2] (2,3-2,4) 3S | Targeted [2] RATTLER BANDIT; Dealt 60 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 37 dmg (9 blocked) |
| 195 | 15 | `combat` | 105/210hp 50atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 4/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (7/9,9/10) · [2]*RATTLER BANDIT 116/176hp (0/8) | `tmove 2 8` — (6,2-6,3) 5D +TURN | +1 EXTRA TURN |
| 196 | 15 | `combat` | 105/210hp 50atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 7/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (7/9,9/10) · [2]*RATTLER BANDIT 116/176hp (0/8) | `tmove 2 0` — (0,3-1,3) 4T +TURN +4tonic | +1 EXTRA TURN |
| 197 | 15 | `combat` | 105/210hp 50atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 11/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (7/9,9/10) · [2]*RATTLER BANDIT 116/176hp (0/8) | `tmove 2 1` — (0,2-1,2) 4X ~73dmg +TURN | Dealt 73 dmg; +1 EXTRA TURN |
| 198 | 15 | `combat` | 105/210hp 50atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 11/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (7/9,9/10) · [2]*RATTLER BANDIT 43/176hp (0/8) | `tmove 2 1` — (3,4-3,5) 3T +3tonic | Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY, EL DIABLO - BANDIT BOSS: DIABLO CURSE; Took 105 dmg; Defeated on Lv 15 |

<details>
<summary>Board States & Raw JSON Replies by Turn (198 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":9} -> move 9 | tok=921p(384c)+5o 504ms
  r0:XTGTCSSD r1:CXTXSTXD r2:TCCGSSGS r3:CXTDDTDD r4:DTXXTCXC r5:GXGTSDDC r6:SXTXCXCS
#002 Lv01 T02 [combat] reply={"m":10} -> move 10 | tok=937p(384c)+5o 411ms
  r0:XGGTCSSD r1:CTGTSTXD r2:TXTXSSGS r3:CTCGDTDD r4:DXTDTCXC r5:GCGTSDDC r6:STTXCXCS
#003 Lv01 T03 [combat] reply={"m":2} -> move 2 | tok=893p(384c)+5o 394ms
  r0:XGGTCDXG r1:CTGTTSXC r2:TXTXSCGC r3:CTCGDTDS r4:DXTDTCXC r5:GCGTSDDC r6:STTXCXCS
#004 Lv01 T04 [combat] reply={"m":0} -> move 0 | tok=843p(384c)+5o 394ms
  r0:XGTTCDXG r1:CGGTCSXC r2:TXGXSCGC r3:CTCGDTDS r4:DXTDTCXC r5:GCGTSDDC r6:STTXCXCS
#005 Lv01 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=801p(384c)+9o 401ms
  r0:XGDSDDXG r1:CGCTCSXC r2:TXSXTSGC r3:CTCGDTDS r4:DXTDTCXC r5:GCGTSDDC r6:STTXCXCS
#006 Lv01 T06 [combat] reply={"m":6} -> move 6 | tok=818p(384c)+5o 433ms
  r0:XGSDXCXG r1:CGSTTSXC r2:TXCTCSGC r3:CTSXTTDS r4:DXCGDCXC r5:GCGDSDDC r6:STTXCXCS
#007 Lv01 T07 [combat] reply={"m":0} -> move 0 | tok=858p(384c)+5o 439ms
  r0:XGSCGGDG r1:CGSDXCXC r2:TXCTTSXC r3:CTSTCSGS r4:DXCXTTDC r5:GCGGSCXC r6:STTXCXCS
#008 Lv01 T08 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=881p(384c)+9o 443ms
  r0:XGSCSSCD r1:CGSDGCXC r2:TXCTGSXC r3:CTSCXSGS r4:DXCXXTDC r5:GCGGSCXC r6:STTXCXCS
#009 Lv01 T08 [bounty_draft] reply={"p":1} -> pick 1 | tok=664p(384c)+5o 460ms
#010 Lv02 T01 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=790p(384c)+9o 520ms
  r0:DTTCGTXC r1:SGSCXDGD r2:DDSGGSCX r3:TXCSXGSD r4:DXDSDCXS r5:TTSGCSCD r6:SSCXXDXG
#011 Lv02 T02 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=821p(384c)+9o 497ms
  r0:DDSSGSXC r1:DTTCGTGD r2:SGSCXDCX r3:DDSGGSSD r4:TXCSXGXS r5:DXDSDCCD r6:TTCGCSDG
#012 Lv02 T03 [combat] reply={"m":3} -> move 3 | tok=799p(384c)+5o 467ms
  r0:DDTSDGDD r1:DTGCGSCC r2:SGCCGSXD r3:DDSGXTGX r4:TXTCGDCD r5:DXDSXGXD r6:TTCGDSDG
#013 Lv02 T04 [combat] reply={"m":5} -> move 5 | tok=802p(384c)+5o 503ms
  r0:DDTSTGDD r1:DTGCSSCC r2:SGCCTSXD r3:DDSXSTGX r4:TXTCDDCD r5:DXDSXGXD r6:TTCGDSDG
#014 Lv02 T05 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=798p(384c)+9o 409ms
  r0:DDTSTTDD r1:DTGCSSCG r2:SGCCTSXG r3:DDSXTGGD r4:TXTCDDCC r5:DXDSXGXD r6:TTCGDSGX
#015 Lv02 T06 [combat] reply={"m":6} -> move 6 | tok=825p(384c)+5o 499ms
  r0:DDSSDGDT r1:DDXDGTDX r2:STTDGTCG r3:DDSXXGXT r4:TXTGDTTG r5:DXDSXGXD r6:TTCGDSGX
#016 Lv02 T07 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=844p(384c)+9o 476ms
  r0:DDSTTDDT r1:DDXCDCDX r2:STTCXSCG r3:DDSXCSGT r4:TXTSDGTG r5:DXDSXGXD r6:TTCGDSGX
#017 Lv02 T08 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=1011p(384c)+9o 510ms
  r0:DCSDTDDT r1:DSSCDCDX r2:SSXCXSCG r3:DTXTCSGT r4:TXTCDGTG r5:DXDCXGXD r6:TTCGDSGX
#018 Lv02 T08 [bounty_draft] reply={"p":1} -> pick 1 | tok=662p(384c)+5o 384ms
#019 Lv03 T01 [combat] reply={"m":10} -> move 10 | tok=932p(512c)+5o 401ms
  r0:SDSXSTST r1:SSCSDGCT r2:TCDTDCXG r3:CCGSCGGS r4:GXSDCTGD r5:GXDDTGXC r6:CGSGDCGD
#020 Lv03 T02 [combat] reply={"m":1} -> move 1 | tok=925p(384c)+5o 392ms
  r0:SDSXSTCT r1:SSCSDGCT r2:TCDTDCGG r3:CCGSCGDS r4:GXSDCTSD r5:GXDDTXCC r6:CGSGDCXD
#021 Lv03 T03 [combat] reply={"m":1} -> move 1 | tok=884p(384c)+5o 398ms
  r0:GCDGSTCT r1:SDCXDGCT r2:TCDTDCGG r3:CCGSCGDS r4:GXSDCTSD r5:GXDDTXCC r6:CGSGDCXD
#022 Lv03 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=928p(384c)+9o 406ms
  r0:GGXGSTCT r1:SSGXDGCT r2:TXTTDCGG r3:CCGSCGDS r4:GXSDCTSD r5:GXDDTXCC r6:CGSGDCXD
#023 Lv03 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=888p(384c)+9o 486ms
  r0:SDDTSTCT r1:SSXXDGCT r2:TXTTDCGG r3:CCGSCGDS r4:GXSDCTSD r5:GXDDTXCC r6:CGSGDCXD
#024 Lv03 T06 [combat] reply={"m":6} -> move 6 | tok=879p(384c)+5o 394ms
  r0:CCDDSTCT r1:SXGCDGCT r2:CDDTDCGG r3:CCGSCGDS r4:GXSDCTSD r5:GXDDTXCC r6:CGSGDCXD
#025 Lv03 T07 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=827p(384c)+9o 519ms
  r0:CCDDXTDC r1:SXGCDCXT r2:CDDTDXGG r3:CCGSCTGS r4:GXSDCTSD r5:GXDDTXCC r6:CGSGDCXD
#026 Lv03 T08 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=870p(384c)+9o 484ms
  r0:CSXTGTDC r1:DTTCXCXT r2:XTGTDXGG r3:CCGSCTGS r4:SGSDCTSD r5:CCDDTXCC r6:CCSGDCXD
#027 Lv03 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=833p(384c)+9o 397ms
  r0:CTSTGXCC r1:DSSTGTDT r2:XTDCDCGG r3:CCXSCTGS r4:SSTDCTSD r5:CCDDTXCC r6:CCSGDCXD
#028 Lv03 T10 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=797p(384c)+9o 491ms
  r0:CTSTGDCC r1:DSSTGSDT r2:XTDCDTGG r3:CCXSCGGS r4:SSTDCCSD r5:CCDDTTXC r6:CCSGDXXD
#029 Lv03 T11 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=841p(384c)+9o 421ms
  r0:CXCGTDCC r1:DSGDTSDT r2:XTDCCTGG r3:CCDGDGGS r4:SSXSCCSD r5:CCTDCTXC r6:CCSGTXXD
#030 Lv03 T11 [bounty_draft] reply={"p":2} -> pick 2 | tok=655p(384c)+5o 504ms
#031 Lv04 T01 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=907p(512c)+9o 474ms
  r0:CXTGCDGC r1:CGSTSTDC r2:GDTSTTSD r3:GTDSSGGD r4:SXDTSXTC r5:XTCCXSGX r6:XDCCDXTX
#032 Lv04 T02 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=911p(512c)+9o 481ms
  r0:CXTGCDGC r1:CGSTSTDC r2:GDTTGTSD r3:GTDSSGGD r4:SXDTCXTC r5:XTCCXSGX r6:XDCCDXTX
#033 Lv04 T03 [combat] reply={"m":8} -> move 8 | tok=886p(384c)+5o 416ms
  r0:GXTGCXGC r1:SGSTSSDC r2:DDTTGCSD r3:CTDSSDGD r4:CSDTCTTC r5:GTCCSTGX r6:GDCCDGTX
#034 Lv04 T04 [combat] reply={"m":10} -> move 10 | tok=882p(384c)+5o 476ms
  r0:XTGTXDTC r1:GXTXCXGC r2:SGSTSSDD r3:CTTGGCSD r4:CSDTSDGC r5:GTCTSTGX r6:GDCSDGTX
#035 Lv04 T05 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=807p(384c)+9o 402ms
  r0:XSTSXGGS r1:GTGGXSDT r2:SXTDCDDG r3:CGSCGCTD r4:CSDGSDGC r5:GTCTSTDX r6:GDCSDTSX
#036 Lv04 T06 [combat] reply={"m":0} -> move 0 | tok=814p(384c)+5o 408ms
  r0:XSGDSSGS r1:GTTXCGGT r2:SXTSCSDG r3:CGSCGCTD r4:CSDGDDGC r5:GTCTCTDX r6:GDCDGTSX
#037 Lv04 T07 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=871p(384c)+9o 392ms
  r0:XSGDGGDG r1:GTTDCXGT r2:SXTXDGDG r3:CGSSGSTD r4:CSDGDDGC r5:GTCTCTDX r6:GDCDGTSX
#038 Lv04 T08 [combat] reply={"m":2} -> move 2 | tok=778p(384c)+5o 383ms
  r0:XSGDTSCG r1:GTTDCXDT r2:SXTXDGDG r3:CGSSGSTD r4:CSDGDDGC r5:GTCTCTDX r6:GDCDGTSX
#039 Lv04 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=808p(384c)+9o 513ms
  r0:XSCDTSCG r1:GTGGTXDT r2:SXTCCGDG r3:CGTGXGTD r4:CSDGDDGC r5:GTCTCTDX r6:GDCDGTSX
#040 Lv04 T09 [bounty_draft] reply={"p":1} -> pick 1 | tok=661p(384c)+5o 379ms
#041 Lv05 T01 [combat] reply={"m":10} -> move 10 | tok=919p(512c)+5o 412ms
  r0:XSCCGSTC r1:XSGCDXDX r2:TCGTGSGG r3:STSTGSDX r4:GTXSDGDT r5:TSTTSDGG r6:XSCGGDSS
#042 Lv05 T02 [combat] reply={"m":14} -> move 14 | tok=985p(512c)+5o 393ms
  r0:XSTXGSTC r1:XDCCDXDX r2:TXGCGSGG r3:SSGTGSDX r4:GSSTDGDT r5:SCXSSDGG r6:XSCGGDSS
#043 Lv05 T03 [combat] reply={"t":1,"m":12} -> tmove 1 12 | tok=938p(384c)+9o 398ms
  r0:XDTXGSTC r1:XXCCDXDX r2:TCGCGSGG r3:SDGTGSDX r4:GSSTDGDT r5:CDXSSDGG r6:XXCGGDSS
#044 Lv05 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=946p(384c)+9o 415ms
  r0:CXCDSSTC r1:XGSXGXDX r2:XDTCDSGG r3:TXCCGSDX r4:SCGTGGDT r5:GDGTDDGG r6:CDCGGDSS
#045 Lv05 T05 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=923p(384c)+9o 403ms
  r0:XCCDSGDC r1:GGSXXSSX r2:CDTCSSTG r3:TXCCGXDX r4:SCGTDSGT r5:GDGTGSDG r6:CDCGGDSS
#046 Lv05 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=856p(384c)+9o 393ms
  r0:SGGDSGDC r1:XCCXXCSX r2:CDTCSSTG r3:TXCCGGDX r4:SCSTDXGT r5:GDTTGSDG r6:CDCCGDSS
#047 Lv05 T07 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=812p(384c)+9o 498ms
  r0:DSDXTGDC r1:SGGDSCSX r2:XDTCSSTG r3:TXCCGGDX r4:SCSTDXGT r5:GDTTGSDG r6:CDCCGDSS
#048 Lv05 T08 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=843p(384c)+9o 481ms
  r0:DSXDTTCS r1:SGGXTCTC r2:XDTCSGDX r3:TXCCGCTG r4:SCSTDGDX r5:GDTTGXGT r6:CDCCGDDG
#049 Lv05 T09 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=860p(384c)+9o 405ms
  r0:DXXGCCXS r1:SSTGXTCC r2:XGXDGCTX r3:TDGXCGDG r4:SXTCTCTX r5:GDSTGXGT r6:CDCCSDDG
#050 Lv05 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=778p(384c)+9o 483ms
  r0:DXXTCDGD r1:SSTDXTXS r2:XGXTDCTX r3:TDGXCGDG r4:SXTCTCTX r5:GDSTGXGT r6:CDCCSDDG
#051 Lv05 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=835p(384c)+9o 488ms
  r0:DXDCCDGD r1:SXDTXTXS r2:XGXTDCTX r3:TSGXCGDG r4:SSTCTCTX r5:GGSTGXGT r6:CXCCSDDG
#052 Lv05 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=751p(384c)+9o 511ms
  r0:CXTGCDGD r1:DSXCXTXS r2:SXDTDCTX r3:TGDTCGDG r4:SSGXTCTX r5:GSTCGXGT r6:XGSTSDDG
#053 Lv05 T13 [combat] reply={"m":3} -> move 3 | tok=799p(384c)+5o 495ms
  r0:CTTGCXXD r1:DDSCCDGS r2:SXDTXDXX r3:TGDTDCTG r4:SSGXGDDX r5:GSTCGXGT r6:XGSTSDDG
#054 Lv05 T14 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=798p(384c)+9o 420ms
  r0:CTTDCSXD r1:DDSGCTGS r2:SXDTXTXX r3:TGDTCCTG r4:SSGXGSDX r5:GSTCGSGT r6:XGSTSDDG
#055 Lv05 T14 [power_draft] reply={"p":0} -> pick 0 | tok=689p(384c)+5o 469ms
#056 Lv06 T01 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=929p(384c)+9o 500ms
  r0:TTSXTDTX r1:GGTXCDTC r2:CSXTXXCS r3:TGTSDSXS r4:SSTGTCSX r5:CDXCTGDT r6:DGDTCCDX
#057 Lv06 T02 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=1012p(384c)+9o 474ms
  r0:DDGGSTTX r1:TGGSTDTC r2:GTXGCDCS r3:CGTSDSXS r4:TSGSTCSX r5:CDXCTGDT r6:DGDTCCDX
#058 Lv06 T03 [combat] reply={"m":0} -> move 0 | tok=856p(384c)+5o 387ms
  r0:DXCXCDTX r1:TDGDSTTC r2:GTXXTDCS r3:CGTCCSXS r4:TSGGTCSX r5:CDXCTGDT r6:DGDTCCDX
#059 Lv06 T04 [combat] reply={"m":2} -> move 2 | tok=831p(384c)+5o 406ms
  r0:XTDXSXSX r1:DXCDCDTC r2:TDGXSDCS r3:GTXCCSXS r4:CGTGTCSX r5:TSGCTGDT r6:CGXTCCDX
#060 Lv06 T05 [combat] reply={"m":8} -> move 8 | tok=895p(384c)+5o 479ms
  r0:XSSDXCSX r1:DTXTCDSC r2:TXDDCXTS r3:GDCXSDCS r4:CTGDCDXX r5:TSXXCCDT r6:CGXCTGDX
#061 Lv06 T06 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=919p(384c)+9o 423ms
  r0:XXSCCSSX r1:DCGCGCSC r2:TTDGSDTS r3:GDTDTXCS r4:CTGCSDXX r5:TSXDCDDT r6:CGXXTGDX
#062 Lv06 T07 [combat] reply={"m":1} -> move 1 | tok=984p(384c)+5o 483ms
  r0:DCCSCGCC r1:XDSCGXSX r2:DXSCSXSC r3:GCGGTGTS r4:CTGCSSCS r5:TSXDCCDT r6:CGXXTGDX
#063 Lv06 T08 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=923p(384c)+9o 404ms
  r0:DXGXSGCC r1:XDSSGXSX r2:DXSCSXSC r3:GCGGTGTS r4:CTGCSSCS r5:TSXDCCDT r6:CGXXTGDX
#064 Lv06 T08 [bounty_draft] reply={"p":1} -> pick 1 | tok=687p(384c)+5o 541ms
#065 Lv07 T01 [combat] reply={"m":6} -> move 6 | tok=910p(512c)+5o 492ms
  r0:XSCGTXCD r1:TXGCCTGX r2:DTGSCDGG r3:TCXSDDCX r4:XCDXCXTX r5:TTSGCSXG r6:GGDTDDGT
#066 Lv07 T02 [combat] reply={"m":7} -> move 7 | tok=891p(512c)+5o 456ms
  r0:XSCGTXGD r1:TXGCCDCD r2:DTGSCXGX r3:TCXSDTGG r4:XCDXCXCX r5:TTSGCTTG r6:GGDTDSGT
#067 Lv07 T03 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=853p(512c)+9o 417ms
  r0:XSCGSGGX r1:TXGCDXGD r2:DTGSSDCD r3:TCXSTXGX r4:XCDXDTGG r5:TTSGCXCX r6:GGDTDSGG
#068 Lv07 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=838p(384c)+9o 482ms
  r0:DSCGSGGX r1:SXGCDXGD r2:XDGSSDCD r3:CCXSTXGX r4:GCDXDTGG r5:TTSGCXCX r6:GGDTDSGG
#069 Lv07 T05 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=828p(384c)+9o 503ms
  r0:TTCCSGGX r1:DSDCDXGD r2:SDTSSDCD r3:CCXSTXGX r4:GCDXDTGG r5:TTSGCXCX r6:GGDTDSGG
#070 Lv07 T06 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=863p(384c)+9o 483ms
  r0:TTCCSDCX r1:DSDCDGDD r2:SDTSSDSD r3:CCXSTXGX r4:GCDXDTCG r5:TTSGCXCX r6:GGDTDSGG
#071 Lv07 T07 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=851p(384c)+9o 516ms
  r0:TTCCSSGD r1:DSDCGSCX r2:SDTSSXSD r3:CCXSTXGX r4:GCDXDTCG r5:TTSGCXCX r6:GGDTDSGG
#072 Lv07 T08 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=842p(384c)+9o 478ms
  r0:TTCSTSGD r1:DSDCSTCX r2:SDTCGGXD r3:CCXSTXGX r4:GCDXDTCG r5:TTSGCXCX r6:GGDTDSGG
#073 Lv07 T09 [combat] reply={"m":0} -> move 0 | tok=841p(384c)+5o 388ms
  r0:CDCSXDXS r1:TTCCXSGD r2:SSTCTCSS r3:CCXSTTGT r4:GCDXDTDS r5:TTSGCXDX r6:GGDTDSTG
#074 Lv07 T10 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=869p(384c)+9o 389ms
  r0:CDGTDDXS r1:TTSSXSGD r2:SSCGXCSS r3:CCSDTTGT r4:GCDSDTDS r5:TTSGCXDX r6:GGDTDSTG
#075 Lv07 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=750p(384c)+9o 398ms
  r0:GXXDSDXS r1:GDGTDSGD r2:CDDSXCSS r3:TTGGXTGT r4:GCSSTTDS r5:TTSGCXDX r6:GGDTDSTG
#076 Lv07 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=797p(384c)+9o 499ms
  r0:GXXSTGXS r1:GDGXDXGD r2:CDDCXCSS r3:TTGGXTGT r4:GCSSTTDS r5:TTSGCXDX r6:GGDTDSTG
#077 Lv07 T13 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=794p(384c)+9o 420ms
  r0:GTXGDGXS r1:GDGSTDGD r2:CDDCTCSS r3:TTGGDTGT r4:GCSSGTDS r5:TTSGCXDX r6:GGDTDSTG
#078 Lv07 T13 [bounty_draft] reply={"p":1} -> pick 1 | tok=689p(384c)+5o 567ms
#079 Lv08 T01 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=958p(384c)+9o 427ms
  r0:CSGSXXTG r1:XDSSXGXT r2:DSDTDSCT r3:DGSXCTXX r4:CSTCTDSD r5:DCDSXCXD r6:CCDSTTGX
#080 Lv08 T02 [combat] reply={"m":2} -> move 2 | tok=872p(384c)+5o 464ms
  r0:TDSGGDGG r1:CGDCXGTT r2:XSGTDSCT r3:DGSXCTXX r4:CSTCTDSD r5:DCDSXCXD r6:CCDSTTGX
#081 Lv08 T03 [combat] reply={"m":0,"t":0} -> tmove 0 0 | tok=842p(384c)+9o 437ms
  r0:TDGSXCXG r1:CGDCXDTT r2:XSGTDSCT r3:DGSXCTXX r4:CSTCTDSD r5:DCDSXCXD r6:CCDSTTGX
#082 Lv08 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=854p(384c)+9o 473ms
  r0:TXDSXCXG r1:CCSCXDTT r2:XCGTDSCT r3:DDGXCTXX r4:CDTCTDSD r5:DCDSXCXD r6:CCDSTTGX
#083 Lv08 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=760p(384c)+9o 394ms
  r0:TCDSXCXG r1:TDDSXDTT r2:SCGTDSCT r3:STGXCTXX r4:TXTCTDSD r5:XCDSXCXD r6:CDDSTTGX
#084 Lv08 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=779p(384c)+9o 397ms
  r0:XDCGXCXG r1:GCGSXDTT r2:TTDTDSCT r3:SDGXCTXX r4:SXGCTDSD r5:XCDSXCXD r6:CDDSTTGX
#085 Lv08 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=888p(384c)+9o 514ms
  r0:SDDGXCXG r1:XDCSSDTT r2:GCCTDSCT r3:SDGGCTXX r4:SXCCTDSD r5:XCSSXCXD r6:CDCSTTGX
#086 Lv08 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=777p(384c)+9o 471ms
  r0:SCTTGCXG r1:XXSGXDTT r2:GGTXDSCT r3:SCDSCTXX r4:SXGCTDSD r5:XCSSXCXD r6:CDCSTTGX
#087 Lv08 T09 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=799p(384c)+9o 399ms
  r0:XTGCDCXG r1:SCTXGDTT r2:XXTCXSCT r3:GGSGDTXX r4:SCDXCDSD r5:SXGGXCXD r6:XDSXTTGX
#088 Lv08 T10 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=804p(384c)+9o 409ms
  r0:XGXCDCXG r1:SCGTGDTT r2:XXTSXSCT r3:GGSCDTXX r4:SCDXCDSD r5:SXGCGCXD r6:XDSGTTGX
#089 Lv08 T11 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=901p(384c)+9o 444ms
  r0:DDSDCCXG r1:XGSCDDTT r2:SCGTGSCT r3:GGTSXTXX r4:SCSCDDSD r5:SXDXCCXD r6:XDSCTTGX
#090 Lv08 T12 [combat] reply={"m":2} -> move 2 | tok=880p(384c)+5o 457ms
  r0:SDDSCSTC r1:XGSCDCXG r2:SCGTGDTT r3:GGTSTSCT r4:SCSCDDSD r5:SXDXCCXD r6:XDSCTTGX
#091 Lv08 T13 [combat] reply={"m":1} -> move 1 | tok=940p(384c)+5o 382ms
  r0:SDDSTGXC r1:XCSCCSTG r2:SCCTDCXT r3:GDTSGDTT r4:SCSCTSCS r5:SXDXCCXD r6:XDSCTTGX
#092 Lv08 T14 [combat] reply={"m":4} -> move 4 | tok=954p(384c)+5o 510ms
  r0:SGSSTGXC r1:XDDSTSTG r2:SCSTDCXT r3:GDTSGDTT r4:SCSCTSCS r5:SXDXCCXD r6:XDSCTTGX
#093 Lv08 T15 [combat] reply={"m":3} -> move 3 | tok=860p(384c)+5o 467ms
  r0:SGSTTGXC r1:XDDXTSTG r2:SCTCDCXT r3:GDTXGDTT r4:SCSCTSCS r5:SXDXCCXD r6:XDSCTTGX
#094 Lv08 T16 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=794p(384c)+9o 440ms
  r0:SGXCSXXC r1:XDDSTGTG r2:SCTXTSXT r3:GDTXDCTT r4:SCSTGDCS r5:SXDCTSXD r6:XDSCTTGX
#095 Lv08 T17 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=807p(384c)+9o 497ms
  r0:TGXCSXXT r1:CDDSTGGS r2:XCTXTSXC r3:SDTXDCTC r4:XCSTGDCS r5:GXDCTSXD r6:XDSCTTGX
#096 Lv08 T18 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=827p(384c)+9o 459ms
  r0:CGDCSXXT r1:GDXSTGGS r2:SCTXTSXC r3:TDXXDCTC r4:CCDSGDCS r5:XGDCTSXD r6:SDSCTTGX
#097 Lv08 T19 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=877p(384c)+9o 435ms
  r0:CGTCTXXT r1:GDDTSGGS r2:SCSCTSXC r3:TDCSDCTC r4:CCDSGDCS r5:XGDCTSXD r6:SDSCTTGX
#098 Lv08 T20 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=958p(384c)+9o 497ms
  r0:TCGTCXTT r1:GSSCCTCS r2:CTGTGXXC r3:SDDTDXGC r4:TSCSCTXS r5:XGXCGGXD r6:SDSSTTGX
#099 Lv08 T20 [bounty_draft] reply={"p":2} -> pick 2 | tok=682p(384c)+5o 497ms
#100 Lv09 T01 [combat] reply={"m":1} -> move 1 | tok=1122p(384c)+5o 468ms
  r0:CGGXGXXG r1:CTGXXDSS r2:TTXGCSDT r3:CSGSGXDT r4:TGXXCSSX r5:DXSTXGDT r6:TGXXDDTD
#101 Lv09 T02 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=1083p(384c)+9o 503ms
  r0:CGGTSDCG r1:CTGXGDSS r2:TTXGCSDT r3:CSGSGXDT r4:TGXXCSSX r5:DXSTXGDT r6:TGXXDDTD
#102 Lv09 T03 [combat] reply={"t":0,"m":14} -> tmove 0 14 | tok=1030p(384c)+9o 502ms
  r0:CGSTSDCG r1:CTXXGDSS r2:TTGXCSDT r3:CSGSGXDT r4:TGXXCSSX r5:DXSTXGDT r6:TGXXDDTD
#103 Lv09 T04 [combat] reply={"m":15} -> move 15 | tok=1037p(384c)+5o 465ms
  r0:CCGDTCGC r1:CGTGTDCG r2:TTSTSDSS r3:CTXXGSDT r4:TSGXCXDT r5:DGGSGSSX r6:TGSTCGTT
#104 Lv09 T05 [combat] reply={"m":10} -> move 10 | tok=980p(384c)+5o 420ms
  r0:CXGXCCTC r1:CCGDGXGG r2:TGTGTTCS r3:CTSTSDST r4:TTXXGSDT r5:DSGXCXDX r6:TGSTCGTT
#105 Lv09 T06 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=924p(384c)+9o 490ms
  r0:CXGGXXTC r1:CCSXCCGG r2:TGGDGXCS r3:CTSGSDST r4:TTXXGSDT r5:DSGXCXDX r6:TGSTCGTT
#106 Lv09 T06 [bounty_draft] reply={"p":2} -> pick 2 | tok=679p(384c)+5o 391ms
#107 Lv10 T01 [combat] reply={"m":6} -> move 6 | tok=894p(384c)+5o 554ms
  r0:SSXSGSCG r1:TGGXTGXC r2:XXDSGDCX r3:GTGTSDGG r4:GSDDXXTT r5:SGTXCTXD r6:GSDDTSCT
#108 Lv10 T02 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=910p(384c)+9o 453ms
  r0:DXXSGSCG r1:XTGXTGXC r2:SDDSGDCX r3:CSGTSDGG r4:SGDDXXTT r5:TXTXCTXD r6:XTDDTSCT
#109 Lv10 T03 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=1010p(384c)+9o 482ms
  r0:DXCGTCXG r1:XTGSGSCC r2:SDDGXTXX r3:CSGTXDCG r4:SGDDTDGT r5:TXTXCTTD r6:XTDDTSCT
#110 Lv10 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=964p(384c)+9o 387ms
  r0:DXCDTSSD r1:XTSTGXGG r2:SDDSTSSC r3:CSGTXDTG r4:SGDDTDGT r5:TXTXCTTD r6:XTDDTSCT
#111 Lv10 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=961p(384c)+9o 389ms
  r0:DGSXCXTD r1:XXCSXGSG r2:STSTCSXC r3:CSGTXDTG r4:SGDDTDGT r5:TXTXCTTD r6:XTDDTSCT
#112 Lv10 T06 [combat] reply={"m":10} -> move 10 | tok=966p(384c)+5o 398ms
  r0:SGSSCCTD r1:CXCSTGSG r2:DTSTDSXC r3:SCGTXDTG r4:XGDDTDGT r5:TXTXCTTD r6:XTDDTSCT
#113 Lv10 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=908p(384c)+9o 398ms
  r0:CGSGXXTD r1:CXCGSGSG r2:XTSSDSXC r3:SCGSXDTG r4:CGDDTDGT r5:DTTXCTTD r6:STDDTSCT
#114 Lv10 T08 [combat] reply={"m":0} -> move 0 | tok=898p(384c)+5o 393ms
  r0:CGXCCSTD r1:CXSGXXSG r2:XTCGDGXC r3:SCGSXDTG r4:CGDDTDGT r5:DTTXCTTD r6:STDDTSCT
#115 Lv10 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=927p(384c)+9o 514ms
  r0:CGXSGXXT r1:CXSCCSTG r2:XTCTDGSC r3:SCSCXDTG r4:CGDDTDGT r5:DTTXCTTD r6:STDDTSCT
#116 Lv10 T10 [combat] reply={"m":7} -> move 7 | tok=997p(384c)+5o 578ms
  r0:GXXSXXST r1:CGTSGSTG r2:CTSTDGSC r3:SCSCXDTG r4:CGDDTDGT r5:DTTXCTTD r6:STDDTSCT
#117 Lv10 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=904p(384c)+9o 404ms
  r0:CSTSXXST r1:TXXSGSTG r2:GGTTDGSC r3:STSCXDTG r4:GGDDTDGT r5:DTTXCTTD r6:STDDTSCT
#118 Lv10 T12 [combat] reply={"m":0} -> move 0 | tok=839p(384c)+5o 486ms
  r0:CXXDXSDG r1:TSTSGXSX r2:GXXSDTCS r3:SGSCXGTT r4:GGDDTDDG r5:DTTXCDSC r6:STDDTSCD
#119 Lv10 T13 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=860p(384c)+9o 408ms
  r0:CGXXDSDG r1:TXTSGXSX r2:XGXSDTCS r3:STSCXGTT r4:GSDDTDDG r5:DTTXCDSC r6:STDDTSCD
#120 Lv10 T14 [combat] reply={"m":1} -> move 1 | tok=852p(384c)+5o 390ms
  r0:CDCGCCDG r1:CCGTDXSX r2:TTGXGTCS r3:XDXSDGTT r4:GSTSXTDG r5:DGTCCDSC r6:SGDDTSCD
#121 Lv10 T15 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=806p(384c)+9o 431ms
  r0:GDTDXGGD r1:CDCTDXSX r2:TTXXGTCS r3:XDXSDGTT r4:GSTSXTDG r5:DGTCCDSC r6:SGDDTSCD
#122 Lv10 T15 [power_draft] reply={"p":0} -> pick 0 | tok=722p(384c)+5o 474ms
#123 Lv11 T01 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=1061p(384c)+9o 527ms
  r0:XCSDCCTG r1:XCGCSSCT r2:SXTXDGXD r3:DCCGXXGX r4:SCTDXTSS r5:CGDGDCDC r6:CTDGXTST
#124 Lv11 T02 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=1045p(384c)+9o 461ms
  r0:XCSTSTCT r1:XCGDCSTG r2:SXTXSSCT r3:DCCGDGGD r4:SCTDXTSS r5:CGDGDCDC r6:CTDGXTST
#125 Lv11 T03 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=1002p(384c)+9o 406ms
  r0:SCSTCTCT r1:DCGDTSTG r2:GSTXCSCT r3:DCCGSGGD r4:SCTXCTSS r5:CGDGSCDC r6:CTDGXTST
#126 Lv11 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=935p(384c)+9o 388ms
  r0:SCSGTXGG r1:DCGCSTDT r2:GSTDSSXG r3:DCCXGTCD r4:SCTXGDSS r5:CGDGCCDC r6:CTDGXTST
#127 Lv11 T05 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=911p(384c)+9o 422ms
  r0:SCDXTXGG r1:DDSGSTDT r2:GCGCSSXG r3:DCCXGTCD r4:SSTXGDSS r5:CGDGCCDC r6:CTDGXTST
#128 Lv11 T06 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=891p(384c)+9o 483ms
  r0:XDSTSSGG r1:TSGSCXDT r2:SCXSTTXG r3:DXCDSSCD r4:SSTGGTSS r5:CGDGXDDC r6:CTDXXTST
#129 Lv11 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=830p(384c)+9o 484ms
  r0:XDSGDTGG r1:TSGTCXDT r2:SCXSTTXG r3:DXCDSSCD r4:SSTGGTSS r5:CGDGXDDC r6:CTDXXTST
#130 Lv11 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=819p(384c)+9o 506ms
  r0:XDSTXGXG r1:TSGGSSGT r2:SCXSDTDG r3:DXCDCXXD r4:SSTGGTCS r5:CGDGXDDC r6:CTDXXTST
#131 Lv11 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=780p(384c)+9o 480ms
  r0:XDSCGDTD r1:TSGTXCXT r2:SCXGDTDG r3:DXCDCXXD r4:SSTGGTCS r5:CGDGXDDC r6:CTDXXTST
#132 Lv11 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=949p(384c)+9o 532ms
  r0:XGCGCTGD r1:TDGCDDTT r2:SCGSGCXG r3:DXXTDTDD r4:SSTTGTCS r5:CGDDXDDC r6:CTDXXTST
#133 Lv11 T10 [bounty_draft] reply={"p":2} -> pick 2 | tok=718p(384c)+5o 479ms
#134 Lv12 T01 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=1017p(384c)+9o 504ms
  r0:XCTDTSTS r1:SSCTDDGS r2:DCCSXXSX r3:DXGCGTDC r4:SCSCTGXD r5:SCTGDGDG r6:TGXDSSGG
#135 Lv12 T02 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=1012p(384c)+9o 397ms
  r0:XCTXGGXX r1:SSCTCXTC r2:DCCSXSXC r3:DXGCDDTX r4:SCSCGCDD r5:SCTGTSXG r6:TGXDSTSG
#136 Lv12 T03 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=969p(384c)+9o 489ms
  r0:XCTXTSXC r1:SSCTCDTC r2:DCCSXSXT r3:DXGCDDTX r4:SCSCGCDD r5:SCTGTSXG r6:TGXDSTSG
#137 Lv12 T04 [combat] reply={"t":1,"m":13} -> tmove 1 13 | tok=1054p(384c)+9o 499ms
  r0:XCTXSGST r1:SSCTCTGS r2:DCCSTGGC r3:DXGCCSXG r4:SCSCSDTT r5:SCTGGCTG r6:TGXDTTXG
#138 Lv12 T05 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=902p(384c)+9o 397ms
  r0:XGSGGTTG r1:SCTXSCDT r2:DSCDSSTS r3:DXGXTTSC r4:SCSTCSXT r5:SCTGSDTG r6:TGXDGCXG
#139 Lv12 T06 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=921p(384c)+9o 489ms
  r0:XGSGTGTD r1:SCTXGXGG r2:DSCDGTGG r3:DXGXSCDC r4:SCSTCSXT r5:SCTGSDTG r6:TGXDGCXG
#140 Lv12 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=853p(384c)+9o 384ms
  r0:XGSGGSXG r1:SCTXTXTD r2:DSCDGTGG r3:DXGXSCDC r4:SCSTCSXT r5:SCTGSDTG r6:TGXDGCXG
#141 Lv12 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=782p(384c)+9o 405ms
  r0:XSGDCGTS r1:SCTXTSXG r2:DSCDTXTD r3:DXGXSCDC r4:SCSTCSXT r5:SCTGSDTG r6:TGXDGCXG
#142 Lv12 T09 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=824p(384c)+9o 417ms
  r0:XXGDCGTS r1:CTGXTSXG r2:DCCDTXTD r3:DXGXSCDC r4:SCSTCSXT r5:SCTGSDTG r6:TGXDGCXG
#143 Lv12 T10 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=928p(384c)+9o 486ms
  r0:XXDDXGTS r1:CTGXTSXG r2:DCXDSXTD r3:DXCXCCDC r4:SCSTTCXT r5:SCTGTDTG r6:TGXDGCXG
#144 Lv12 T11 [combat] reply={"m":9} -> move 9 | tok=1017p(384c)+5o 394ms
  r0:XXDDXGTS r1:CXGXTSXG r2:DGXDSXTD r3:DDXXCCDC r4:SXSTTCXT r5:STTGTDTG r6:TGXDGCXG
#145 Lv12 T12 [combat] reply={"m":10} -> move 10 | tok=1006p(384c)+5o 452ms
  r0:XGCSTGTS r1:CXDDXSXG r2:DXGXTXTD r3:DGXDSCDC r4:SDXXCCXT r5:SXSGTDTG r6:TGXDGCXG
#146 Lv12 T13 [combat] reply={"m":13} -> move 13 | tok=1075p(384c)+5o 455ms
  r0:XGXSTGTS r1:CXXDXSXG r2:DXDXTXTD r3:DGGDSCDC r4:SDCXCCXT r5:SSDGTDTG r6:TGGDGCXG
#147 Lv12 T13 [bounty_draft] reply={"p":1} -> pick 1 | tok=719p(384c)+5o 384ms
#148 Lv13 T01 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=965p(384c)+9o 502ms
  r0:DCCXTTXS r1:TDXCTTGG r2:TSCDDSXX r3:XDTGCGSC r4:CTTSCCGT r5:TSXCTXGD r6:GSSXXDSX
#149 Lv13 T02 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=970p(384c)+9o 396ms
  r0:DCSSXCXS r1:TDCXGTGG r2:TSXCTSXX r3:XDCDDGSC r4:CTTGCCGT r5:TSTSCXGD r6:GSSCTDSX
#150 Lv13 T03 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=1015p(384c)+9o 426ms
  r0:DCGCTCXS r1:TDSGSCGG r2:TSCSXTXX r3:XCXXGSSC r4:CTTGTGGT r5:TSTSCXGD r6:GSSCTDSX
#151 Lv13 T04 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=1069p(384c)+9o 469ms
  r0:DCGDDGGS r1:TDSCTGXG r2:TSCGSCGX r3:XCXSXTXC r4:CTTXTSST r5:TSTSCXGD r6:GSSCTDSX
#152 Lv13 T05 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=1103p(384c)+9o 397ms
  r0:DCDGSGDS r1:TDGDDGSG r2:TSSCTCTG r3:XCCGSTGC r4:CTTSTSST r5:TSTSCXGD r6:GSSCTDSX
#153 Lv13 T06 [combat] reply={"m":10} -> move 10 | tok=1172p(384c)+5o 389ms
  r0:DDXCGCGS r1:TCDTSGDG r2:TDGGDGSG r3:XSSDTCTC r4:CTTGTTGT r5:TSTSCXGD r6:GSSCTDSX
#154 Lv13 T07 [combat] reply={"m":1} -> move 1 | tok=1242p(384c)+5o 387ms
  r0:DDXCCGTC r1:TCDTGCGS r2:TDGGSGDG r3:XSSDDGSG r4:CTTGTCGC r5:TSTSCXGD r6:GSSCTDSX
#155 Lv13 T08 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=1039p(384c)+9o 438ms
  r0:DDXSXTXC r1:TCDTDTTS r2:TDGGSDDG r3:XSSDDSSG r4:CTTGTCGC r5:TSTSCXGD r6:GSSCTDSX
#156 Lv13 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=980p(384c)+9o 474ms
  r0:TDTXXTGC r1:DCXTDTCS r2:XDGGSDTG r3:XSSDDSXS r4:CTTGTCTC r5:TSTSCXDD r6:GSSCTDSX
#157 Lv13 T10 [combat] reply={"m":11} -> move 11 | tok=1004p(384c)+5o 387ms
  r0:TDTCTXGX r1:DCTXXSGC r2:XDGTDTCS r3:XSSGSTTG r4:CTTGTSXS r5:TSTSCCTC r6:GSSCTXSX
#158 Lv13 T11 [combat] reply={"m":1} -> move 1 | tok=953p(384c)+5o 404ms
  r0:CGTDGSGX r1:TSXGTXGC r2:DSTCXSCS r3:XCTXDTTG r4:XCGTSTXS r5:CSSGTSTC r6:GSTGTXSX
#159 Lv13 T12 [combat] reply={"m":0} -> move 0 | tok=928p(384c)+5o 427ms
  r0:CGXTGSGX r1:TSXGTGGC r2:DSCTXXCS r3:XCTDDSTG r4:XCXGSXXS r5:CSSCTSSC r6:GSTXTXSX
#160 Lv13 T13 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=933p(384c)+9o 469ms
  r0:CGXDTXCX r1:TSXTTSGC r2:DSCTXXCS r3:XCTDDSTG r4:XCXGSXXS r5:CSSCTSSC r6:GSTXTXSX
#161 Lv13 T14 [combat] reply={"t":2,"m":6} -> tmove 2 6 | tok=1001p(384c)+9o 388ms
  r0:CGXSDDCX r1:TSXGTXGC r2:DSCDXDCS r3:XCTDDXTG r4:XCXGXSXS r5:CSSCTXSC r6:GSTXTXSX
#162 Lv13 T14 [bounty_draft] reply={"p":1} -> pick 1 | tok=717p(384c)+5o 397ms
#163 Lv14 T01 [combat] reply={"t":2,"m":7} -> tmove 2 7 | tok=1020p(384c)+9o 419ms
  r0:CXGXCTDG r1:SXXCCTSX r2:CCDSXGGX r3:SDCCXXSG r4:DGTTDCGX r5:DGCDCDXD r6:CDDXGSCG
#164 Lv14 T02 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=997p(384c)+9o 479ms
  r0:CXTSCTDD r1:SXGCCTSS r2:CCDSXGGD r3:SDCCXXSG r4:DGTTDCGG r5:DGCDCDXD r6:CDDXGSCG
#165 Lv14 T03 [combat] reply={"m":3} -> move 3 | tok=1000p(384c)+5o 408ms
  r0:CGSGCCTS r1:SXTSCDCS r2:CXGCXGSG r3:SDDSXXSD r4:DGTTDCGG r5:DGCDCDXD r6:CDDXGSCG
#166 Lv14 T04 [combat] reply={"t":2,"m":14} -> tmove 2 14 | tok=1073p(384c)+9o 427ms
  r0:CGSGDSTS r1:SXTGGCCS r2:CXGSGDSG r3:SDDSSGSD r4:DGTTDCGG r5:DGCDCDXD r6:CDDXGSCG
#167 Lv14 T05 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=989p(384c)+9o 511ms
  r0:TDSDXSTS r1:TTGSDCCS r2:DCSXDDSG r3:DXTDSGSD r4:SXGDDCGG r5:DGTTCDXD r6:CGCXGSCG
#168 Lv14 T06 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=948p(384c)+9o 461ms
  r0:TDSDGSTS r1:TTGSDCCS r2:DCSXDDSG r3:DXTSCGSD r4:SXGDXCGG r5:DGTTCDXD r6:CGCXGSCG
#169 Lv14 T07 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=1045p(384c)+9o 468ms
  r0:TGSDGSXS r1:TDGSDSTD r2:DSSXDCCT r3:DDTSCDGS r4:STXDXCSD r5:DCTTCDXX r6:CXCXGSCG
#170 Lv14 T08 [combat] reply={"t":0,"m":14} -> tmove 0 14 | tok=1037p(384c)+9o 414ms
  r0:TGXDTDXS r1:TDSSCTTD r2:DSXXDTCT r3:DDSSGSGS r4:SXGDXSSD r5:DCSTCDXX r6:CXCXGSCG
#171 Lv14 T09 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=971p(384c)+9o 466ms
  r0:TDTSTSCS r1:TSDXXGXD r2:DGGCTSTT r3:DDXDCSCS r4:SDGDXTSD r5:DCSTCTXX r6:CXCXGDCG
#172 Lv14 T10 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=977p(384c)+9o 407ms
  r0:SDTXCTDC r1:CSDSTDCS r2:DGGCGCGD r3:SDXDCSCS r4:TSGDXCSD r5:TCSTCGXX r6:CXCXGDCG
#173 Lv14 T11 [combat] reply={"t":0,"m":17} -> tmove 0 17 | tok=1159p(384c)+9o 408ms
  r0:SDSGCXGG r1:CDTXTTDC r2:DSDSCDCS r3:SDXDCCGD r4:TSGDXCCD r5:TCSTCGXX r6:CXCXGDCG
#174 Lv14 T12 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=1026p(384c)+9o 499ms
  r0:SDSTCCSG r1:CDTGCTGC r2:DSDSXTDS r3:SDXDCDCD r4:TSGDTCGD r5:TCSTXGXX r6:CXCXGDCG
#175 Lv14 T13 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=946p(384c)+9o 419ms
  r0:XGXTCCSG r1:SXSGCTGC r2:CTTSXTDS r3:SSXDCDCD r4:TSGDTCGD r5:TCSTXGXX r6:CXCXGDCG
#176 Lv14 T14 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=1023p(384c)+9o 488ms
  r0:XGXTGGDG r1:SXSGCCSG r2:CTTSTTGC r3:SSXDXTDS r4:TSGDTDCD r5:TCSTGCGD r6:CXCXGDCG
#177 Lv14 T15 [combat] reply={"m":6} -> move 6 | tok=1001p(384c)+5o 458ms
  r0:GXDTGGDG r1:STSGCCSG r2:CCTSTTGC r3:STXDXTDS r4:TGGDTDCD r5:TTCTGCGD r6:CXCXGDCG
#178 Lv14 T16 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=941p(384c)+9o 430ms
  r0:SXSTXGDG r1:GXDGTCSG r2:STSSXTGC r3:CCTDGXDS r4:STXDCDCD r5:TGGCGCGD r6:CXCXGDCG
#179 Lv14 T17 [combat] reply={"m":1} -> move 1 | tok=1060p(384c)+5o 471ms
  r0:SCTCXGDG r1:GTSTTCSG r2:TTDGXTGC r3:CCTDGXDS r4:STXDCDCD r5:TGGCGCGD r6:CXCXGDCG
#180 Lv14 T18 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=1000p(384c)+9o 518ms
  r0:SXDTGGDG r1:GCSCXCSG r2:TTDGXTGC r3:CCTDGXDS r4:STXDCDCD r5:TGGCGCGD r6:CXCXGDCG
#181 Lv14 T19 [combat] reply={"m":0} -> move 0 | tok=1006p(384c)+5o 468ms
  r0:DXDCGDXG r1:SCCTCXDG r2:GXDXDGDC r3:CCSTTCSS r4:SCDCXTCD r5:TTXDCCGD r6:CXCXGDCG
#182 Lv14 T20 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=960p(384c)+9o 510ms
  r0:CCTCSTXG r1:SXGTGXDG r2:GSSXDGDC r3:CCSTTCSS r4:SCDCXTCD r5:TTXDCCGD r6:CXCXGDCG
#183 Lv14 T21 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=912p(384c)+9o 395ms
  r0:CDXGDGXG r1:SCTTSTDG r2:GXGXGXDC r3:CSSCDGSS r4:SCSGXCCD r5:TCDCXTGD r6:CTCDGDCG
#184 Lv14 T22 [combat] reply={"m":6} -> move 6 | tok=996p(384c)+5o 417ms
  r0:CSCXXGXG r1:SDSCCSDG r2:GCTDDXDC r3:CSSCDGSS r4:SCSGXCCD r5:TCDCXTGD r6:CTCDGDCG
#185 Lv14 T23 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=848p(384c)+9o 482ms
  r0:STCXXGXG r1:DGXCCSDG r2:SCSDDXDC r3:GGTCDGSS r4:SXSGXCCD r5:TDDCXTGD r6:CTCDGDCG
#186 Lv14 T24 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=814p(384c)+9o 499ms
  r0:STSGXGXG r1:DGDTTSDG r2:SCSDDXDC r3:GGTCDGSS r4:SXSGXCCD r5:TDDCXTGD r6:CTCDGDCG
#187 Lv14 T25 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=860p(384c)+9o 392ms
  r0:STTGGTXG r1:DGSGXGDG r2:SCSTTXDC r3:GGTCDGSS r4:SXSGXCCD r5:TDDCXTGD r6:CTCDGDCG
#188 Lv14 T25 [bounty_draft] reply={"p":2} -> pick 2 | tok=710p(384c)+5o 415ms
#189 Lv15 T01 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=1028p(384c)+9o 480ms
  r0:DDTSDCTS r1:XSSGTDSG r2:DGTGXDGS r3:XSSXDCDC r4:TGTSXTSS r5:XXDCDSGC r6:XSDCDDTC
#190 Lv15 T02 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=966p(384c)+9o 406ms
  r0:DCGSGDSX r1:DDGDTSCS r2:XXTGSDTC r3:TSSCTGGS r4:TGXCCSDS r5:XXDSDSTC r6:XSDSSDTC
#191 Lv15 T03 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=886p(384c)+9o 498ms
  r0:XXDCXTSX r1:DCGSGDCS r2:DDGDTSTC r3:XXTGSDGS r4:TSSCTGDS r5:TGDCCSTC r6:XSDSDDTC
#192 Lv15 T04 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=929p(384c)+9o 501ms
  r0:XXDCXSXS r1:DCGSGTSG r2:DDGDTDCC r3:XXTGSSTC r4:TSSCTGGT r5:TGDCCSTX r6:XSDSDDTX
#193 Lv15 T05 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=982p(384c)+9o 470ms
  r0:XXDDGGDG r1:DCGSXSSG r2:DDGDGTDC r3:XXTGTDXC r4:TSSCTGXG r5:TGDCCSSX r6:XSDSDDCX
#194 Lv15 T06 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=867p(384c)+9o 692ms
  r0:SSCDSXDT r1:XXTCSGDC r2:DCGSXXSC r3:XXTDTTCD r4:TSSCTDXG r5:TGDCCSSC r6:XSDSDDCC
#195 Lv15 T07 [combat] reply={"t":2,"m":8} -> tmove 2 8 | tok=968p(384c)+9o 457ms
  r0:SSCCDSDT r1:XXTTDTDC r2:DCGDSGSC r3:XXTCTTCD r4:TSSDTDXG r5:TGDDCSSC r6:XSDSDDCC
#196 Lv15 T08 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=995p(384c)+9o 425ms
  r0:SSCTSTDT r1:XXTXTTDC r2:DCGGDSSC r3:XXTTDTCD r4:TSSCSGXG r5:TGDDTDSC r6:XSSCCSCC
#197 Lv15 T09 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=985p(384c)+9o 480ms
  r0:SSXXGDDT r1:XXCXSTDC r2:DCGGDSSC r3:XXTTDTCD r4:TSSCSGXG r5:TGDDTDSC r6:XSSCCSCC
#198 Lv15 T10 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=925p(384c)+9o 407ms
  r0:GGXXGDDT r1:SSCXSTDC r2:DCGGDSSC r3:XXTTDTCD r4:TSSCSGXG r5:TGDDTDSC r6:XSSCCSCC
```

</details>
