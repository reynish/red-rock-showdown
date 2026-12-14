# Game 05 · DEPUTY (Balanced) — CLEARED LV 15

- **Agent:** `DEPUTY` (Balanced persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **CLEARED LV 15** (`victory`, Level `15/15`, Stage `3`)
- **Final Hero:** LV `15` | HP `122/300` | SHD `0` | ATK `40` | Mult `1.75x`
- **Final Powers (3/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] DUST CLOAK` (T1 cactus, 6g) · `[2] DYNAMITE TOSS` (T2 dynamite, 11g)
- **Bounties Picked (12):** `bandolier_charge`, `iron_sights`, `bandolier_charge`, `iron_sights`, `saloon_tonic`, `bandolier_charge`, `saloon_tonic`, `iron_sights`, `saloon_tonic`, `bandolier_charge`, `saloon_tonic`, `bandolier_charge`
- **Combat Telemetry:** `247` swaps | `57` extra turns | `4939` dmg dealt | `1658` dmg taken
- **LLM Usage & Timing:** `261` decisions (`0` fallbacks) | Prompt `230,536` tok (Cached `100,480` tok, `43.6%`) | Completion `2,033` tok | Total `232,569` tok | `120.37s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 5` — (1,4-2,4) 4X ~26dmg +TURN | Dealt 26 dmg; +1 EXTRA TURN |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 42/68hp | `move 0` — (0,0-0,1) 3T | (0,0-0,1) 3T |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 42/68hp | `move 9` — (3,2-3,3) 5D +TURN | Dealt 22 dmg; +1 EXTRA TURN |
| 4 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 20/68hp | `move 8` — (3,5-3,6) 4C +TURN | +1 EXTRA TURN |
| 5 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 20/68hp | `move 9` — (4,4-4,5) 5G +TURN +5gold | +1 EXTRA TURN |
| 6 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 5/6) | [0]*DUST DRIFTER 20/68hp | `move 6` — (3,2-3,3) 3X ~18dmg+3C | Dealt 18 dmg; Took 10 dmg |
| 7 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 5/6) | [0]*DUST DRIFTER 2/68hp | `tmove 0 3` — (5,4-6,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 2 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 8 | 1 | `bounty_draft` | 170/180hp 18atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 2 (HP 170->180) |
| 9 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 2` — (1,4-1,5) 3X ~20dmg | Dealt 20 dmg |
| 10 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 67/87hp | `tmove 0 0` — (0,0-1,0) 3S | (0,0-1,0) 3S |
| 11 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 67/87hp | `move 2` — (3,3-4,3) 3C | Cast SNAP SHOT; Dealt 62 dmg |
| 12 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 5/87hp | `move 9` — (5,7-6,7) 3G +3gold | Took 11 dmg |
| 13 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 5/87hp | `move 7` — (3,5-4,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 5 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 14 | 2 | `bounty_draft` | 169/180hp 20atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 3 (HP 169->180) |
| 15 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 3` — (1,2-2,2) 4X ~35dmg +TURN | Dealt 35 dmg; +1 EXTRA TURN |
| 16 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 42/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 4` — (2,2-3,2) 5C +TURN | +1 EXTRA TURN |
| 17 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 42/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 7` — (4,3-4,4) 3X ~24dmg | Dealt 24 dmg |
| 18 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 18/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 5` — (5,3-6,3) 3D | Took 11 dmg |
| 19 | 3 | `combat` | 169/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 18/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,2-1,2) 3S | (0,2-1,2) 3S |
| 20 | 3 | `combat` | 169/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 18/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 3` — (3,2-3,3) 3S | Cast SNAP SHOT; Dealt 64 dmg; KO'd DUST DRIFTER; Took 24 dmg |
| 21 | 3 | `combat` | 145/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 31/77hp | `tmove 1 0` — (0,3-0,4) 3X ~24dmg | Dealt 24 dmg; Took 11 dmg |
| 22 | 3 | `combat` | 134/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 7/77hp | `tmove 1 10` — (5,1-6,1) 3S | Took 13 dmg |
| 23 | 3 | `combat` | 121/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 7/77hp | `tmove 1 0` — (0,2-0,3) 3T | (0,2-0,3) 3T |
| 24 | 3 | `combat` | 121/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 7/77hp | `move 1` — (1,4-2,4) 4T +TURN | +1 EXTRA TURN |
| 25 | 3 | `combat` | 121/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 7/77hp | `tmove 1 1` — (2,3-2,4) 4G +TURN +4gold | Dealt 7 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 26 | 3 | `bounty_draft` | 121/180hp 24atk · [0]SNAP SHOT(T1 4/6) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 4 (HP 121->166) |
| 27 | 4 | `combat` | 166/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 6` — (2,2-3,2) 4S +TURN | +1 EXTRA TURN |
| 28 | 4 | `combat` | 166/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 5` — (5,2-6,2) 3X ~26dmg | Dealt 26 dmg; Took 12 dmg |
| 29 | 4 | `combat` | 154/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 72/98hp · [1]DUST DRIFTER 81/81hp | `move 0` — (0,1-1,1) 5G +TURN +5gold | +1 EXTRA TURN |
| 30 | 4 | `combat` | 154/180hp 26atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 72/98hp · [1]DUST DRIFTER 81/81hp | `move 0` — (1,3-2,3) 3C | Took 17 dmg |
| 31 | 4 | `combat` | 137/180hp 26atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 72/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (3,2-3,3) 4C +TURN | +1 EXTRA TURN |
| 32 | 4 | `combat` | 137/180hp 26atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 72/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (3,4-3,5) 3D | (3,4-3,5) 3D |
| 33 | 4 | `combat` | 137/180hp 26atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 72/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 2` — (3,2-3,3) 3X ~26dmg | Dealt 26 dmg |
| 34 | 4 | `combat` | 137/180hp 26atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 46/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (1,5-1,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; KO'd CATTLE RUSTLER |
| 35 | 4 | `combat` | 137/180hp 26atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 81/81hp | `move 5` — (2,5-3,5) 3S | (2,5-3,5) 3S |
| 36 | 4 | `combat` | 137/180hp 26atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 2` — (4,3-4,4) 3S+3C | Took 11 dmg |
| 37 | 4 | `combat` | 126/180hp 26atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 0` — (0,5-1,5) 3C | (0,5-1,5) 3C |
| 38 | 4 | `combat` | 126/180hp 26atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 3` — (2,0-2,1) 4D +TURN | +1 EXTRA TURN |
| 39 | 4 | `combat` | 126/180hp 26atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 0` — (0,2-1,2) 3T | (0,2-1,2) 3T |
| 40 | 4 | `combat` | 126/180hp 26atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 0` — (2,4-3,4) 3X ~26dmg | Dealt 26 dmg |
| 41 | 4 | `combat` | 126/180hp 26atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 55/81hp | `tmove 1 1` — (3,2-3,3) 3S | (3,2-3,3) 3S |
| 42 | 4 | `combat` | 126/180hp 26atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 55/81hp | `tmove 1 3` — (2,3-2,4) 4C +TURN | +1 EXTRA TURN |
| 43 | 4 | `combat` | 126/180hp 26atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 55/81hp | `tmove 1 1` — (2,4-3,4) 3X ~26dmg | Dealt 26 dmg; Took 19 dmg |
| 44 | 4 | `combat` | 107/180hp 26atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 29/81hp | `tmove 1 7` — (5,4-5,5) 3S | Took 11 dmg |
| 45 | 4 | `combat` | 96/180hp 26atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 29/81hp | `move 0` — (0,3-0,4) 3T | (0,3-0,4) 3T |
| 46 | 4 | `combat` | 96/180hp 26atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 29/81hp | `move 11` — (2,1-3,1) 5G+3S +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 29 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 47 | 4 | `bounty_draft` | 96/180hp 26atk · [0]SNAP SHOT(T1 4/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 5 (HP 96->132) |
| 48 | 5 | `combat` | 132/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 2` — [target 1] (1,3-2,3) 3X ~30dmg+3G +3gold | Targeted [1] CATTLE RUSTLER; Dealt 30 dmg; Took 14 dmg |
| 49 | 5 | `combat` | 118/180hp 30atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 73/103hp | `tmove 1 0` — (0,4-1,4) 3X ~30dmg | Dealt 30 dmg |
| 50 | 5 | `combat` | 118/180hp 30atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 43/103hp | `tmove 1 2` — (2,4-2,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 43 dmg; KO'd CATTLE RUSTLER; Took 15 dmg |
| 51 | 5 | `combat` | 103/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 1` — (2,4-2,5) 3X ~30dmg | Dealt 30 dmg; Took 15 dmg |
| 52 | 5 | `combat` | 88/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 111/141hp | `move 4` — (2,3-2,4) 3D+3T | (2,3-2,4) 3D+3T |
| 53 | 5 | `combat` | 88/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 111/141hp | `move 0` — (1,3-2,3) 3D | Took 15 dmg |
| 54 | 5 | `combat` | 73/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 111/141hp | `move 0` — (0,1-0,2) 3X ~30dmg | Dealt 30 dmg |
| 55 | 5 | `combat` | 73/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 81/141hp | `move 8` — (4,3-5,3) 3S | Took 15 dmg |
| 56 | 5 | `combat` | 58/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 81/141hp | `move 4` — (2,4-2,5) 3S | Took 15 dmg |
| 57 | 5 | `combat` | 43/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 81/141hp | `move 3` — (3,6-4,6) 3G +3gold | (3,6-4,6) 3G +3gold |
| 58 | 5 | `combat` | 43/180hp 30atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 81/141hp | `move 0` — (2,3-2,4) 4C +TURN | +1 EXTRA TURN |
| 59 | 5 | `combat` | 43/180hp 30atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 81/141hp | `move 0` — (0,4-1,4) 3D | Took 18 dmg |
| 60 | 5 | `combat` | 25/180hp 30atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 81/141hp | `move 5` — (2,5-2,6) 3D | (2,5-2,6) 3D |
| 61 | 5 | `combat` | 25/180hp 30atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 81/141hp | `tmove 0 3` — (4,6-5,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 64 dmg; Took 15 dmg |
| 62 | 5 | `combat` | 10/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 17/141hp | `move 3` — (3,4-3,5) 4C +TURN | +1 EXTRA TURN |
| 63 | 5 | `combat` | 10/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 17/141hp | `move 1` — (0,3-1,3) 4S +TURN | +1 EXTRA TURN |
| 64 | 5 | `combat` | 10/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 17/141hp | `move 1` — (0,5-1,5) 3X ~30dmg | Dealt 17 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 65 | 5 | `power_draft` | 10/180hp 30atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 0` — Drafted DUST CLOAK (T1 cactus) | Drafted DUST CLOAK (T1 cactus); Started Lv 6 (HP 10->46) |
| 66 | 6 | `combat` | 46/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 1 0` — [target 1] (0,4-0,5) 3X ~30dmg | Targeted [1] DUST DRIFTER; Dealt 30 dmg |
| 67 | 6 | `combat` | 46/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]DUST OUTLAW 113/113hp (0/9) · [1]*DUST DRIFTER 60/90hp | `tmove 1 0` — (1,6-2,6) 3S | (1,6-2,6) 3S |
| 68 | 6 | `combat` | 46/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]DUST OUTLAW 113/113hp (3/9) · [1]*DUST DRIFTER 60/90hp | `tmove 1 0` — (1,4-2,4) 3G +3gold | Dealt 36 dmg |
| 69 | 6 | `combat` | 46/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]DUST OUTLAW 113/113hp (3/9) · [1]*DUST DRIFTER 24/90hp | `tmove 1 7` — (4,2-4,3) 3T+4C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 28 HP; +1 EXTRA TURN |
| 70 | 6 | `combat` | 74/180hp +23shd 30atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 4/6) | [0]DUST OUTLAW 113/113hp (3/9) · [1]*DUST DRIFTER 24/90hp | `tmove 1 0` — (0,1-1,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 24 dmg; KO'd DUST DRIFTER |
| 71 | 6 | `combat` | 74/180hp +23shd 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [0]*DUST OUTLAW 113/113hp (6/9) | `move 0` — (0,1-1,1) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 28 HP; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 7 dmg (46 blocked) |
| 72 | 6 | `combat` | 95/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*DUST OUTLAW 113/113hp (0/9) | `move 1` — (1,4-2,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 73 | 6 | `combat` | 95/180hp 30atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 1/6) | [0]*DUST OUTLAW 113/113hp (0/9) | `move 4` — (2,7-3,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 64 dmg |
| 74 | 6 | `combat` | 95/180hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6) | [0]*DUST OUTLAW 49/113hp (3/9) | `tmove 0 6` — (4,6-5,6) 4X ~44dmg +TURN | Dealt 44 dmg; +1 EXTRA TURN |
| 75 | 6 | `combat` | 95/180hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6) | [0]*DUST OUTLAW 5/113hp (3/9) | `move 3` — (2,3-2,4) 3S | (2,3-2,4) 3S |
| 76 | 6 | `combat` | 95/180hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6) | [0]*DUST OUTLAW 5/113hp (6/9) | `tmove 0 1` — (3,3-4,3) 3S | Took 15 dmg |
| 77 | 6 | `combat` | 80/180hp 30atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 4/6) | [0]*DUST OUTLAW 5/113hp (6/9) | `tmove 0 4` — (2,3-2,4) 3X ~30dmg | Dealt 5 dmg; KO'd DUST OUTLAW; Cleared Lv 6 -> bounty_draft |
| 78 | 6 | `bounty_draft` | 80/180hp 30atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 4/6) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 7 (HP 80->154) |
| 79 | 7 | `combat` | 154/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 6` — (4,6-5,6) 4X ~44dmg +TURN | Dealt 44 dmg; +1 EXTRA TURN |
| 80 | 7 | `combat` | 154/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 84/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 6` — (4,5-5,5) 5D +TURN | +1 EXTRA TURN |
| 81 | 7 | `combat` | 154/210hp 30atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 84/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 8` — (5,5-6,5) 4X ~44dmg +TURN | Cast SNAP SHOT; Dealt 84 dmg; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 82 | 7 | `combat` | 154/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 118/118hp (0/9) | `move 5` — (3,0-3,1) 3X ~30dmg | Dealt 30 dmg; Took 15 dmg |
| 83 | 7 | `combat` | 139/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 88/118hp (0/9) | `tmove 1 8` — (2,4-2,5) 3X ~30dmg | Dealt 30 dmg |
| 84 | 7 | `combat` | 139/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 58/118hp (3/9) | `move 8` — (4,3-4,4) 3S+3C +3cactus | (4,3-4,4) 3S+3C +3cactus |
| 85 | 7 | `combat` | 139/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 58/118hp (6/9) | `move 5` — (2,0-2,1) 4G +TURN +4gold | +1 EXTRA TURN |
| 86 | 7 | `combat` | 139/210hp 30atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 58/118hp (6/9) | `tmove 1 2` — (2,2-2,3) 3G+3T FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 58 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 87 | 7 | `bounty_draft` | 139/210hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 8 (HP 139->192) |
| 88 | 8 | `combat` | 192/210hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 15` — (4,0-5,0) 5D +TURN | +1 EXTRA TURN |
| 89 | 8 | `combat` | 192/210hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 3` — (1,4-2,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 90 | 8 | `combat` | 192/210hp 32atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 7` — (6,0-6,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 77 dmg; Took 17 dmg |
| 91 | 8 | `combat` | 175/210hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 63/140hp (5/8) · [1]DUST OUTLAW 124/124hp (5/9) | `tmove 0 2` — (4,0-4,1) 3X ~32dmg | Dealt 32 dmg; Enemy cast DYNAMITE KID: TNT TOSS; Took 25 dmg |
| 92 | 8 | `combat` | 150/210hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 31/140hp (0/8) · [1]DUST OUTLAW 124/124hp (8/9) | `tmove 0 0` — (0,1-1,1) 3T | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 93 | 8 | `combat` | 130/210hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 31/140hp (3/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 4` — (5,2-6,2) 3T | (5,2-6,2) 3T |
| 94 | 8 | `combat` | 130/210hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 31/140hp (3/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (1,0-1,1) 3T | Took 17 dmg |
| 95 | 8 | `combat` | 113/210hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 31/140hp (3/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 7` — (5,1-6,1) 3C +3cactus | Took 17 dmg |
| 96 | 8 | `combat` | 96/210hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 31/140hp (3/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 3` — (2,3-2,4) 3S+3T | +1 EXTRA TURN |
| 97 | 8 | `combat` | 96/210hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 31/140hp (3/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 2` — (3,0-3,1) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 37 HP; Blocked 17 dmg |
| 98 | 8 | `combat` | 133/210hp +9shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 31/140hp (3/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 11` — (6,1-6,2) 3S | Dealt 31 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 99 | 8 | `combat` | 133/210hp +9shd 32atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 124/124hp (0/9) | `move 6` — (3,0-3,1) 3G+3S FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 77 dmg; Took 13 dmg (9 blocked) |
| 100 | 8 | `combat` | 120/210hp 32atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 47/124hp (3/9) | `tmove 1 0` — (3,0-3,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 47 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 101 | 8 | `bounty_draft` | 120/210hp 32atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 9 (HP 120->204) |
| 102 | 9 | `combat` | 204/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 2` — (2,0-2,1) 3X ~32dmg | Dealt 32 dmg |
| 103 | 9 | `combat` | 204/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 114/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 4` — (2,3-3,3) 3S | (2,3-3,3) 3S |
| 104 | 9 | `combat` | 204/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 114/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 2` — (3,4-3,5) 3C +3cactus | Took 17 dmg |
| 105 | 9 | `combat` | 187/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 114/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 3` — (4,2-5,2) 3S | (4,2-5,2) 3S |
| 106 | 9 | `combat` | 187/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 114/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `move 6` — (3,3-4,3) 4S +TURN | Cast DUST CLOAK; Healed 42 HP; +1 EXTRA TURN |
| 107 | 9 | `combat` | 229/240hp +26shd 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 114/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 3` — (4,2-4,3) 3D | (4,2-4,3) 3D |
| 108 | 9 | `combat` | 229/240hp +26shd 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 114/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 2` — (4,4-5,4) 3T | Enemy cast RATTLER BANDIT: VENOM SHOT, DYNAMITE KID: TNT TOSS; Took 17 dmg (26 blocked) |
| 109 | 9 | `combat` | 212/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 114/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 5` — (1,4-2,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 28 HP; Blocked 17 dmg |
| 110 | 9 | `combat` | 240/240hp +9shd 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 114/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 0` — (0,7-1,7) 3G+3C +3gold +3cactus | Cast SNAP SHOT; Dealt 77 dmg; Took 8 dmg (9 blocked) |
| 111 | 9 | `combat` | 232/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 37/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 4` — (2,4-2,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 112 | 9 | `combat` | 232/240hp 32atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 37/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 4` — (3,2-3,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 37 dmg; KO'd DYNAMITE KID; Took 15 dmg |
| 113 | 9 | `combat` | 217/240hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*RATTLER BANDIT 140/140hp (0/8) | `tmove 1 1` — (1,5-2,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 23 HP |
| 114 | 9 | `combat` | 240/240hp +26shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 140/140hp (3/8) | `move 6` — (4,3-4,4) 3S | Dealt 38 dmg |
| 115 | 9 | `combat` | 240/240hp +26shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 102/140hp (3/8) | `move 2` — (3,5-4,5) 3D | (3,5-4,5) 3D |
| 116 | 9 | `combat` | 240/240hp +26shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 102/140hp (6/8) | `move 0` — (0,6-0,7) 3S | (0,6-0,7) 3S |
| 117 | 9 | `combat` | 240/240hp +26shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 102/140hp (6/8) | `move 1` — (1,2-1,3) 3S+3T | (1,2-1,3) 3S+3T |
| 118 | 9 | `combat` | 240/240hp +26shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 102/140hp (6/8) | `tmove 1 0` — (0,3-1,3) 3T | Dealt 38 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Blocked 18 dmg |
| 119 | 9 | `combat` | 240/240hp +8shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 64/140hp (0/8) | `tmove 1 0` — (0,2-1,2) 3D | Took 7 dmg (8 blocked) |
| 120 | 9 | `combat` | 233/240hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 64/140hp (0/8) | `tmove 1 0` — (1,1-1,2) 3S | Took 15 dmg |
| 121 | 9 | `combat` | 218/240hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 64/140hp (0/8) | `tmove 1 0` — (1,6-2,6) 3T | Cast DUST CLOAK; Healed 22 HP |
| 122 | 9 | `combat` | 240/240hp +26shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 64/140hp (3/8) | `tmove 1 2` — (2,4-3,4) 3D | (2,4-3,4) 3D |
| 123 | 9 | `combat` | 240/240hp +26shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 64/140hp (3/8) | `tmove 1 0` — (0,4-1,4) 3S | Dealt 38 dmg |
| 124 | 9 | `combat` | 240/240hp +26shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 26/140hp (6/8) | `tmove 1 6` — (3,6-4,6) 3S | Blocked 15 dmg |
| 125 | 9 | `combat` | 240/240hp +11shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 26/140hp (6/8) | `tmove 1 8` — (4,0-5,0) 3D | (4,0-5,0) 3D |
| 126 | 9 | `combat` | 240/240hp +11shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 26/140hp (6/8) | `tmove 1 7` — (3,2-3,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 127 | 9 | `combat` | 240/240hp +11shd 32atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 26/140hp (6/8) | `move 0` — (0,3-0,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 26 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 128 | 9 | `bounty_draft` | 240/240hp +11shd 32atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 10 (HP 240->240) |
| 129 | 10 | `combat` | 240/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 1 15` — [target 1] (5,4-6,4) 3X ~36dmg+3S | Targeted [1] RATTLER BANDIT; Dealt 36 dmg; Took 18 dmg |
| 130 | 10 | `combat` | 222/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 219/219hp (4/10) · [1]*RATTLER BANDIT 110/146hp (0/8) | `tmove 1 1` — (1,5-1,6) 3G +3gold | (1,5-1,6) 3G +3gold |
| 131 | 10 | `combat` | 222/240hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 219/219hp (4/10) · [1]*RATTLER BANDIT 110/146hp (3/8) | `tmove 1 11` — (6,4-6,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 86 dmg |
| 132 | 10 | `combat` | 222/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 219/219hp (4/10) · [1]*RATTLER BANDIT 24/146hp (6/8) | `tmove 1 9` — (4,3-5,3) 4X ~52dmg +TURN | Dealt 24 dmg; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 133 | 10 | `combat` | 222/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 219/219hp (4/10) | `move 4` — (4,2-5,2) 4T +TURN | +1 EXTRA TURN |
| 134 | 10 | `combat` | 222/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 219/219hp (4/10) | `move 0` — (0,0-1,0) 3X ~36dmg | Dealt 36 dmg |
| 135 | 10 | `combat` | 222/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 183/219hp (4/10) | `tmove 0 0` — (1,2-2,2) 3D | Took 20 dmg |
| 136 | 10 | `combat` | 202/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 183/219hp (4/10) | `tmove 0 0` — (3,2-4,2) 3T | (3,2-4,2) 3T |
| 137 | 10 | `combat` | 202/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 183/219hp (4/10) | `tmove 0 0` — (0,3-1,3) 3X ~36dmg | Dealt 36 dmg |
| 138 | 10 | `combat` | 202/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 147/219hp (7/10) | `tmove 0 0` — (2,0-2,1) 3D | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 28 dmg |
| 139 | 10 | `combat` | 174/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 147/219hp (3/10) | `move 0` — (0,3-1,3) 3X ~36dmg | Dealt 36 dmg; Took 44 dmg |
| 140 | 10 | `combat` | 130/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 111/219hp (6/10) | `move 1` — (0,6-1,6) 4X ~52dmg +TURN | Dealt 52 dmg; +1 EXTRA TURN |
| 141 | 10 | `combat` | 130/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 59/219hp (6/10) | `move 5` — (2,6-3,6) 4C +TURN +4cactus | Cast DUST CLOAK; Healed 42 HP; +1 EXTRA TURN |
| 142 | 10 | `combat` | 172/240hp +26shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [0]*CANYON BRUTE 59/219hp (6/10) | `tmove 0 10` — (4,4-4,5) 3X ~36dmg+3G +3gold | Dealt 36 dmg; Enemy cast CANYON BRUTE: HEAVY BLAST; Took 22 dmg (26 blocked) |
| 143 | 10 | `combat` | 150/240hp 36atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 23/219hp (0/10) | `tmove 0 14` — (6,1-6,2) 3G+3S +3gold | Took 20 dmg |
| 144 | 10 | `combat` | 130/240hp 36atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 23/219hp (0/10) | `move 2` — (0,4-1,4) 4D +TURN | Cast SNAP SHOT; Dealt 23 dmg; KO'd CANYON BRUTE; Cleared Lv 10 -> power_draft |
| 145 | 10 | `power_draft` | 130/240hp 36atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | (wave cleared) | `pick 1` — Drafted DYNAMITE TOSS (T2 dynamite) | Drafted DYNAMITE TOSS (T2 dynamite); Started Lv 11 (HP 130->178) |
| 146 | 11 | `combat` | 178/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 0/11) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 1 2` — [target 1] (0,6-1,6) 3X ~36dmg | Targeted [1] DUST OUTLAW; Dealt 36 dmg; Took 19 dmg |
| 147 | 11 | `combat` | 159/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 0/11) | [0]BOUNTY HUNTER 188/188hp (4/9,0/9) · [1]*DUST OUTLAW 104/140hp (0/9) | `tmove 1 1` — (2,7-3,7) 3D +3dynamite | Enemy cast BOUNTY HUNTER: SNIPE; Took 97 dmg |
| 148 | 11 | `combat` | 62/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 3/11) | [0]BOUNTY HUNTER 188/188hp (0/9,3/9) · [1]*DUST OUTLAW 104/140hp (8/9) | `tmove 1 5` — (3,5-4,5) 3D +3dynamite | (3,5-4,5) 3D +3dynamite |
| 149 | 11 | `combat` | 62/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 6/11) | [0]BOUNTY HUNTER 188/188hp (7/9,6/9) · [1]*DUST OUTLAW 104/140hp (8/9) | `tmove 1 0` — (0,0-1,0) 3S | Enemy cast BOUNTY HUNTER: TONIC SWIG |
| 150 | 11 | `combat` | 62/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 6/11) | [0]BOUNTY HUNTER 188/188hp (7/9,0/9) · [1]*DUST OUTLAW 104/140hp (8/9) | `tmove 1 3` — (2,6-3,6) 4C +TURN +4cactus | +1 EXTRA TURN |
| 151 | 11 | `combat` | 62/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]DYNAMITE TOSS(T2 6/11) | [0]BOUNTY HUNTER 188/188hp (7/9,0/9) · [1]*DUST OUTLAW 104/140hp (8/9) | `tmove 1 3` — (2,4-2,5) 3X ~36dmg | Dealt 36 dmg; Took 19 dmg |
| 152 | 11 | `combat` | 43/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]DYNAMITE TOSS(T2 6/11) | [0]BOUNTY HUNTER 188/188hp (7/9,0/9) · [1]*DUST OUTLAW 68/140hp (8/9) | `tmove 1 9` — (5,4-6,4) 3D+3S +3dynamite | Cast DYNAMITE TOSS; Dealt 104 dmg; KO'd DUST OUTLAW; Took 20 dmg |
| 153 | 11 | `combat` | 23/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]DYNAMITE TOSS(T2 1/11) | [0]*BOUNTY HUNTER 152/188hp (7/9,0/9) | `tmove 0 0` — (2,5-3,5) 3S | (2,5-3,5) 3S |
| 154 | 11 | `combat` | 23/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]DYNAMITE TOSS(T2 1/11) | [0]*BOUNTY HUNTER 152/188hp (7/9,0/9) | `tmove 0 1` — (1,5-2,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 42 HP |
| 155 | 11 | `combat` | 65/240hp +26shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]DYNAMITE TOSS(T2 1/11) | [0]*BOUNTY HUNTER 152/188hp (7/9,3/9) | `tmove 0 1` — (2,4-2,5) 3D +3dynamite | Enemy cast BOUNTY HUNTER: SNIPE; Took 28 dmg (26 blocked) |
| 156 | 11 | `combat` | 37/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]DYNAMITE TOSS(T2 4/11) | [0]*BOUNTY HUNTER 152/188hp (3/9,7/9) | `tmove 0 2` — (3,4-4,4) 3T | Cast DUST CLOAK; Healed 42 HP; +1 EXTRA TURN |
| 157 | 11 | `combat` | 79/240hp +26shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]DYNAMITE TOSS(T2 4/11) | [0]*BOUNTY HUNTER 152/188hp (3/9,7/9) | `move 6` — (5,3-6,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 42 HP; Blocked 20 dmg |
| 158 | 11 | `combat` | 121/240hp +32shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 4/11) | [0]*BOUNTY HUNTER 152/188hp (3/9,7/9) | `tmove 0 7` — (5,4-6,4) 3G+3S +3gold | (5,4-6,4) 3G+3S +3gold |
| 159 | 11 | `combat` | 121/240hp +32shd 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 4/11) | [0]*BOUNTY HUNTER 152/188hp (3/9,7/9) | `tmove 0 6` — (4,5-4,6) 4T +TURN | Cast SNAP SHOT; Dealt 86 dmg; +1 EXTRA TURN |
| 160 | 11 | `combat` | 121/240hp +32shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 4/11) | [0]*BOUNTY HUNTER 66/188hp (3/9,7/9) | `move 4` — (3,6-3,7) 3X ~36dmg | Dealt 36 dmg |
| 161 | 11 | `combat` | 121/240hp +32shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 4/11) | [0]*BOUNTY HUNTER 30/188hp (3/9,7/9) | `tmove 0 0` — (3,0-4,0) 3G +3gold | Enemy cast BOUNTY HUNTER: TONIC SWIG; Enemy healed 28 HP |
| 162 | 11 | `combat` | 121/240hp +32shd 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 4/11) | [0]*BOUNTY HUNTER 58/188hp (3/9,0/9) | `tmove 0 0` — (1,0-1,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 58 dmg; KO'd BOUNTY HUNTER; Cleared Lv 11 -> bounty_draft |
| 163 | 11 | `bounty_draft` | 121/240hp +32shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 4/11) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 12 (HP 121->216) |
| 164 | 12 | `combat` | 216/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 0/11) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `move 4` — (2,3-2,4) 5C +TURN +5cactus | +1 EXTRA TURN |
| 165 | 12 | `combat` | 216/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]DYNAMITE TOSS(T2 0/11) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `tmove 1 3` — [target 1] (0,3-1,3) 3X ~36dmg+4D +TURN +4dynamite | Targeted [1] DYNAMITE KID; Dealt 36 dmg; +1 EXTRA TURN |
| 166 | 12 | `combat` | 216/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]DYNAMITE TOSS(T2 4/11) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 129/165hp (0/8) | `tmove 1 1` — (1,3-1,4) 3X ~36dmg | Dealt 36 dmg |
| 167 | 12 | `combat` | 216/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]DYNAMITE TOSS(T2 4/11) | [0]CANYON BRUTE 237/237hp (3/10) · [1]*DYNAMITE KID 93/165hp (0/8) | `tmove 1 4` — (2,6-2,7) 4T +TURN | +1 EXTRA TURN |
| 168 | 12 | `combat` | 216/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]DYNAMITE TOSS(T2 4/11) | [0]CANYON BRUTE 237/237hp (3/10) · [1]*DYNAMITE KID 93/165hp (0/8) | `tmove 1 1` — (0,5-0,6) 3X ~36dmg | Dealt 36 dmg |
| 169 | 12 | `combat` | 216/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]DYNAMITE TOSS(T2 4/11) | [0]CANYON BRUTE 237/237hp (3/10) · [1]*DYNAMITE KID 57/165hp (3/8) | `tmove 1 3` — (5,4-6,4) 3S | (5,4-6,4) 3S |
| 170 | 12 | `combat` | 216/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]DYNAMITE TOSS(T2 4/11) | [0]CANYON BRUTE 237/237hp (6/10) · [1]*DYNAMITE KID 57/165hp (3/8) | `tmove 1 0` — (1,1-2,1) 3S | (1,1-2,1) 3S |
| 171 | 12 | `combat` | 216/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]DYNAMITE TOSS(T2 4/11) | [0]CANYON BRUTE 237/237hp (6/10) · [1]*DYNAMITE KID 57/165hp (6/8) | `tmove 1 2` — (1,5-2,5) 3X ~36dmg | Dealt 36 dmg |
| 172 | 12 | `combat` | 216/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]DYNAMITE TOSS(T2 4/11) | [0]CANYON BRUTE 237/237hp (9/10) · [1]*DYNAMITE KID 21/165hp (6/8) | `tmove 1 1` — (1,2-1,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 47 HP; Enemy cast DYNAMITE KID: TNT TOSS; Blocked 25 dmg |
| 173 | 12 | `combat` | 263/270hp +1shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]DYNAMITE TOSS(T2 4/11) | [0]CANYON BRUTE 237/237hp (9/10) · [1]*DYNAMITE KID 21/165hp (0/8) | `tmove 1 0` — (1,5-2,5) 3D +3dynamite | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 27 dmg (1 blocked) |
| 174 | 12 | `combat` | 236/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 5/11) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 21/165hp (3/8) | `tmove 1 0` — (0,5-0,6) 3X ~36dmg | Dealt 21 dmg; KO'd DYNAMITE KID |
| 175 | 12 | `combat` | 236/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 5/11) | [0]*CANYON BRUTE 237/237hp (0/10) | `move 0` — (1,3-1,4) 3T | (1,3-1,4) 3T |
| 176 | 12 | `combat` | 236/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 5/11) | [0]*CANYON BRUTE 237/237hp (3/10) | `tmove 0 5` — (3,3-3,4) 3S | Took 21 dmg |
| 177 | 12 | `combat` | 215/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 5/11) | [0]*CANYON BRUTE 237/237hp (3/10) | `move 8` — (3,5-4,5) 3S | (3,5-4,5) 3S |
| 178 | 12 | `combat` | 215/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 5/11) | [0]*CANYON BRUTE 237/237hp (6/10) | `tmove 0 4` — (3,1-3,2) 3C +3cactus | (3,1-3,2) 3C +3cactus |
| 179 | 12 | `combat` | 215/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]DYNAMITE TOSS(T2 5/11) | [0]*CANYON BRUTE 237/237hp (6/10) | `tmove 0 0` — (2,0-2,1) 3T | Took 21 dmg |
| 180 | 12 | `combat` | 194/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]DYNAMITE TOSS(T2 5/11) | [0]*CANYON BRUTE 237/237hp (6/10) | `tmove 0 2` — (2,0-3,0) 3S | (2,0-3,0) 3S |
| 181 | 12 | `combat` | 194/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]DYNAMITE TOSS(T2 5/11) | [0]*CANYON BRUTE 237/237hp (9/10) | `tmove 0 0` — (0,0-0,1) 3D +3dynamite | (0,0-0,1) 3D +3dynamite |
| 182 | 12 | `combat` | 194/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]DYNAMITE TOSS(T2 8/11) | [0]*CANYON BRUTE 237/237hp (9/10) | `tmove 0 0` — (0,2-1,2) 3D FIRE:DYNAMITE_TOSS | Cast DYNAMITE TOSS; Dealt 102 dmg; Took 21 dmg |
| 183 | 12 | `combat` | 173/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]DYNAMITE TOSS(T2 0/11) | [0]*CANYON BRUTE 135/237hp (9/10) | `tmove 0 1` — (3,4-4,4) 3S | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 28 dmg |
| 184 | 12 | `combat` | 145/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]DYNAMITE TOSS(T2 1/11) | [0]*CANYON BRUTE 135/237hp (3/10) | `tmove 0 1` — (1,3-1,4) 3D +3dynamite | (1,3-1,4) 3D +3dynamite |
| 185 | 12 | `combat` | 145/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]DYNAMITE TOSS(T2 4/11) | [0]*CANYON BRUTE 135/237hp (3/10) | `tmove 0 3` — (2,2-2,3) 3G +3gold | (2,2-2,3) 3G +3gold |
| 186 | 12 | `combat` | 145/270hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 4/6), [2]DYNAMITE TOSS(T2 7/11) | [0]*CANYON BRUTE 135/237hp (3/10) | `tmove 0 0` — (1,2-1,3) 3X ~36dmg | Dealt 36 dmg |
| 187 | 12 | `combat` | 145/270hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 4/6), [2]DYNAMITE TOSS(T2 7/11) | [0]*CANYON BRUTE 99/237hp (3/10) | `tmove 0 0` — (0,1-1,1) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 47 HP; Blocked 25 dmg |
| 188 | 12 | `combat` | 192/270hp +1shd 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6), [2]DYNAMITE TOSS(T2 7/11) | [0]*CANYON BRUTE 99/237hp (3/10) | `tmove 0 1` — (3,2-4,2) 3X ~36dmg | Dealt 36 dmg |
| 189 | 12 | `combat` | 192/270hp +1shd 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6), [2]DYNAMITE TOSS(T2 7/11) | [0]*CANYON BRUTE 63/237hp (3/10) | `tmove 0 1` — (2,1-3,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 63 dmg; KO'd CANYON BRUTE; Cleared Lv 12 -> bounty_draft |
| 190 | 12 | `bounty_draft` | 192/270hp +1shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]DYNAMITE TOSS(T2 7/11) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 13 (HP 192->260) |
| 191 | 13 | `combat` | 260/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 0/11) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 2` — (2,5-2,6) 3D +3dynamite | Dealt 53 dmg; Took 19 dmg |
| 192 | 13 | `combat` | 241/270hp 38atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]DYNAMITE TOSS(T2 9/11) | [0]*BOUNTY HUNTER 150/203hp (0/9,3/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 5` — (2,5-3,5) 4S +TURN | Cast DUST CLOAK, DYNAMITE TOSS; Dealt 119 dmg; Healed 29 HP; +1 EXTRA TURN |
| 193 | 13 | `combat` | 270/270hp +29shd 38atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6), [2]DYNAMITE TOSS(T2 1/11) | [0]*BOUNTY HUNTER 31/203hp (0/9,3/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 1` — (0,4-1,4) 3X ~38dmg | Dealt 31 dmg; KO'd BOUNTY HUNTER; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 34 dmg (29 blocked) |
| 194 | 13 | `combat` | 236/270hp 38atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6), [2]DYNAMITE TOSS(T2 1/11) | [1]*RATTLER BANDIT 164/164hp (7/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 1 0` — (0,1-1,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 100 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 195 | 13 | `combat` | 216/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]DYNAMITE TOSS(T2 1/11) | [1]*RATTLER BANDIT 64/164hp (7/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 1 5` — (4,5-5,5) 3D +3dynamite | Took 46 dmg |
| 196 | 13 | `combat` | 170/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]DYNAMITE TOSS(T2 7/11) | [1]*RATTLER BANDIT 64/164hp (7/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 3` — (3,2-3,3) 3C +3cactus | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 197 | 13 | `combat` | 152/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]DYNAMITE TOSS(T2 7/11) | [1]*RATTLER BANDIT 64/164hp (0/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 1 1` — (0,3-1,3) 3D+3T +3dynamite | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 198 | 13 | `combat` | 132/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]DYNAMITE TOSS(T2 10/11) | [1]*RATTLER BANDIT 64/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 1 7` — (2,2-2,3) 3X ~38dmg | Dealt 38 dmg |
| 199 | 13 | `combat` | 132/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]DYNAMITE TOSS(T2 10/11) | [1]*RATTLER BANDIT 26/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 1 2` — (3,4-4,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 52 HP; Took 18 dmg (29 blocked) |
| 200 | 13 | `combat` | 166/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]DYNAMITE TOSS(T2 10/11) | [1]*RATTLER BANDIT 26/164hp (3/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 1 0` — (0,2-0,3) 3D FIRE:DYNAMITE_TOSS | Cast DYNAMITE TOSS; Dealt 26 dmg; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 201 | 13 | `combat` | 166/270hp 38atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 1/6), [2]DYNAMITE TOSS(T2 2/11) | [2]*DUST OUTLAW 151/151hp (0/9) | `tmove 2 4` — (3,3-3,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 100 dmg; Took 18 dmg |
| 202 | 13 | `combat` | 148/270hp 38atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 1/6), [2]DYNAMITE TOSS(T2 2/11) | [2]*DUST OUTLAW 51/151hp (5/9) | `tmove 2 3` — (3,3-3,4) 3D +3dynamite | (3,3-3,4) 3D +3dynamite |
| 203 | 13 | `combat` | 148/270hp 38atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 1/6), [2]DYNAMITE TOSS(T2 5/11) | [2]*DUST OUTLAW 51/151hp (8/9) | `tmove 2 0` — (0,3-0,4) 3C +3cactus | Took 18 dmg |
| 204 | 13 | `combat` | 130/270hp 38atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 4/6), [2]DYNAMITE TOSS(T2 5/11) | [2]*DUST OUTLAW 51/151hp (8/9) | `tmove 2 0` — (0,3-0,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 51 dmg; KO'd DUST OUTLAW; Cleared Lv 13 -> bounty_draft |
| 205 | 13 | `bounty_draft` | 130/270hp 38atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6), [2]DYNAMITE TOSS(T2 5/11) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 14 (HP 130->235) |
| 206 | 14 | `combat` | 235/300hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 0/11) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 3` — (2,0-2,1) 3X ~38dmg | Dealt 38 dmg; Took 79 dmg |
| 207 | 14 | `combat` | 156/300hp 38atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 0/11) | [0]*CANYON BRUTE 217/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (5/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 6` — (2,5-3,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 100 dmg |
| 208 | 14 | `combat` | 156/300hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]DYNAMITE TOSS(T2 0/11) | [0]*CANYON BRUTE 117/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (5/9,0/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 0 5` — (5,6-6,6) 3D +3dynamite | (5,6-6,6) 3D +3dynamite |
| 209 | 14 | `combat` | 156/300hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]DYNAMITE TOSS(T2 3/11) | [0]*CANYON BRUTE 117/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (8/9,0/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 0 4` — (4,5-5,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 58 HP; Enemy cast BOUNTY HUNTER: SNIPE; Blocked 26 dmg |
| 210 | 14 | `combat` | 214/300hp +3shd 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 3/11) | [0]*CANYON BRUTE 117/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 0 4` — (4,4-4,5) 3D +3dynamite | Enemy cast CANYON BRUTE: HEAVY BLAST, BOUNTY HUNTER: TONIC SWIG; Took 25 dmg (3 blocked) |
| 211 | 14 | `combat` | 189/300hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]DYNAMITE TOSS(T2 4/11) | [0]*CANYON BRUTE 117/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (3/9,0/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 0 0` — (0,2-0,3) 3T+3C +3cactus | (0,2-0,3) 3T+3C +3cactus |
| 212 | 14 | `combat` | 189/300hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]DYNAMITE TOSS(T2 4/11) | [0]*CANYON BRUTE 117/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (6/9,0/9) · [2]DYNAMITE KID 177/177hp (3/8) | `move 0` — (3,3-4,3) 3G +3gold | Took 22 dmg |
| 213 | 14 | `combat` | 167/300hp 38atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 4/6), [2]DYNAMITE TOSS(T2 4/11) | [0]*CANYON BRUTE 117/255hp (4/10) · [1]BOUNTY HUNTER 210/210hp (6/9,0/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 0 6` — (3,1-4,1) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 58 HP; Enemy cast BOUNTY HUNTER: SNIPE; Took 45 dmg (29 blocked) |
| 214 | 14 | `combat` | 180/300hp 38atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 4/6), [2]DYNAMITE TOSS(T2 4/11) | [0]*CANYON BRUTE 117/255hp (7/10) · [1]BOUNTY HUNTER 210/210hp (0/9,5/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 0 5` — (3,4-3,5) 4D +TURN +4dynamite | +1 EXTRA TURN |
| 215 | 14 | `combat` | 180/300hp 38atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 4/6), [2]DYNAMITE TOSS(T2 8/11) | [0]*CANYON BRUTE 117/255hp (7/10) · [1]BOUNTY HUNTER 210/210hp (0/9,5/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 0 2` — (1,1-1,2) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT, DYNAMITE TOSS, DUST CLOAK; Dealt 117 dmg; Healed 58 HP; KO'd CANYON BRUTE; +1 EXTRA TURN |
| 216 | 14 | `combat` | 238/300hp +29shd 38atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6), [2]DYNAMITE TOSS(T2 7/11) | [1]*BOUNTY HUNTER 210/210hp (0/9,5/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 1 3` — (5,3-6,3) 3X ~38dmg+3T | Dealt 38 dmg; Blocked 22 dmg |
| 217 | 14 | `combat` | 238/300hp +7shd 38atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6), [2]DYNAMITE TOSS(T2 10/11) | [1]*BOUNTY HUNTER 172/210hp (0/9,5/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 1 5` — (6,0-6,1) 3D FIRE:DYNAMITE_TOSS | Cast DYNAMITE TOSS; Dealt 119 dmg; +1 EXTRA TURN |
| 218 | 14 | `combat` | 238/300hp +7shd 38atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6), [2]DYNAMITE TOSS(T2 2/11) | [1]*BOUNTY HUNTER 53/210hp (0/9,5/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 1 1` — (0,4-1,4) 3X ~38dmg | Dealt 38 dmg; Enemy cast BOUNTY HUNTER: TONIC SWIG, DYNAMITE KID: TNT TOSS; Took 40 dmg (7 blocked); Enemy healed 28 HP |
| 219 | 14 | `combat` | 198/300hp 38atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6), [2]DYNAMITE TOSS(T2 2/11) | [1]*BOUNTY HUNTER 43/210hp (5/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 1 3` — (2,3-2,4) 3D+3G +3gold +3dynamite | (2,3-2,4) 3D+3G +3gold +3dynamite |
| 220 | 14 | `combat` | 198/300hp 38atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 1/6), [2]DYNAMITE TOSS(T2 5/11) | [1]*BOUNTY HUNTER 43/210hp (5/9,3/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 1 5` — (2,2-3,2) 5S +TURN | Cast SNAP SHOT; Dealt 43 dmg; KO'd BOUNTY HUNTER; +1 EXTRA TURN |
| 221 | 14 | `combat` | 198/300hp 38atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6), [2]DYNAMITE TOSS(T2 5/11) | [2]*DYNAMITE KID 177/177hp (3/8) | `tmove 2 4` — (3,3-3,4) 3X ~38dmg | Dealt 38 dmg; +1 EXTRA TURN |
| 222 | 14 | `combat` | 198/300hp 38atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6), [2]DYNAMITE TOSS(T2 9/11) | [2]*DYNAMITE KID 139/177hp (3/8) | `move 9` — (4,3-5,3) 3S | (4,3-5,3) 3S |
| 223 | 14 | `combat` | 198/300hp 38atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6), [2]DYNAMITE TOSS(T2 9/11) | [2]*DYNAMITE KID 139/177hp (6/8) | `tmove 2 5` — (2,4-3,4) 3C +3cactus | (2,4-3,4) 3C +3cactus |
| 224 | 14 | `combat` | 198/300hp 38atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6), [2]DYNAMITE TOSS(T2 9/11) | [2]*DYNAMITE KID 139/177hp (6/8) | `tmove 2 0` — (1,2-1,3) 3S | Took 25 dmg |
| 225 | 14 | `combat` | 173/300hp 38atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6), [2]DYNAMITE TOSS(T2 9/11) | [2]*DYNAMITE KID 139/177hp (6/8) | `tmove 2 2` — (2,5-3,5) 3G+3C +3gold FIRE:DUST_CLOAK | Cast DUST CLOAK; Dealt 46 dmg; Healed 58 HP |
| 226 | 14 | `combat` | 231/300hp +29shd 38atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 1/6), [2]DYNAMITE TOSS(T2 9/11) | [2]*DYNAMITE KID 93/177hp (6/8) | `tmove 2 1` — (3,2-4,2) 4T +TURN | +1 EXTRA TURN |
| 227 | 14 | `combat` | 231/300hp +29shd 38atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 1/6), [2]DYNAMITE TOSS(T2 9/11) | [2]*DYNAMITE KID 93/177hp (6/8) | `tmove 2 2` — (1,3-2,3) 3D FIRE:DYNAMITE_TOSS | Cast DYNAMITE TOSS; Dealt 93 dmg; KO'd DYNAMITE KID; Cleared Lv 14 -> bounty_draft |
| 228 | 14 | `bounty_draft` | 231/300hp +29shd 38atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 1/6), [2]DYNAMITE TOSS(T2 1/11) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 15 (HP 231->300) |
| 229 | 15 | `combat` | 300/300hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 0/11) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 1` — [target 1] (1,2-2,2) 4C +TURN +4cactus | Targeted [1] DYNAMITE KID; +1 EXTRA TURN |
| 230 | 15 | `combat` | 300/300hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]DYNAMITE TOSS(T2 0/11) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]*DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 6` — (3,2-4,2) 4T +TURN | +1 EXTRA TURN |
| 231 | 15 | `combat` | 300/300hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]DYNAMITE TOSS(T2 0/11) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]*DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 10` — (5,4-6,4) 3X ~40dmg | Dealt 40 dmg; Took 23 dmg |
| 232 | 15 | `combat` | 277/300hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]DYNAMITE TOSS(T2 0/11) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]*DYNAMITE KID 143/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 1` — (1,4-2,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 23 HP |
| 233 | 15 | `combat` | 300/300hp +32shd 40atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6), [2]DYNAMITE TOSS(T2 0/11) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,0/10) · [1]*DYNAMITE KID 143/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 4` — (5,6-6,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 116 dmg |
| 234 | 15 | `combat` | 300/300hp +32shd 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]DYNAMITE TOSS(T2 0/11) | [0]EL DIABLO - BANDIT BOSS 506/506hp (6/9,0/10) · [1]*DYNAMITE KID 27/183hp (6/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 3` — (2,4-3,4) 5X ~76dmg +TURN | Dealt 27 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 235 | 15 | `combat` | 300/300hp +32shd 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]DYNAMITE TOSS(T2 0/11) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (6/9,0/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 2` — (2,4-2,5) 3X ~40dmg | Dealt 40 dmg; Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY; Took 2 dmg (32 blocked) |
| 236 | 15 | `combat` | 298/300hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]DYNAMITE TOSS(T2 0/11) | [0]*EL DIABLO - BANDIT BOSS 466/506hp (0/9,0/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 6` — (3,5-4,5) 4S +TURN | +1 EXTRA TURN |
| 237 | 15 | `combat` | 298/300hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]DYNAMITE TOSS(T2 0/11) | [0]*EL DIABLO - BANDIT BOSS 466/506hp (0/9,0/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 5` — (3,2-3,3) 4C +TURN +4cactus | +1 EXTRA TURN |
| 238 | 15 | `combat` | 298/300hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]DYNAMITE TOSS(T2 0/11) | [0]*EL DIABLO - BANDIT BOSS 466/506hp (0/9,0/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 6` — (3,5-4,5) 3D+3T +3dynamite | Took 34 dmg |
| 239 | 15 | `combat` | 264/300hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]DYNAMITE TOSS(T2 3/11) | [0]*EL DIABLO - BANDIT BOSS 466/506hp (0/9,7/10) · [2]RATTLER BANDIT 176/176hp (7/8) | `tmove 0 4` — (3,0-4,0) 3X ~40dmg+3S | Dealt 40 dmg; Took 24 dmg |
| 240 | 15 | `combat` | 240/300hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]DYNAMITE TOSS(T2 3/11) | [0]*EL DIABLO - BANDIT BOSS 426/506hp (3/9,7/10) · [2]RATTLER BANDIT 176/176hp (7/8) | `tmove 0 0` — (0,3-1,3) 4C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 60 HP; +1 EXTRA TURN |
| 241 | 15 | `combat` | 300/300hp +32shd 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]DYNAMITE TOSS(T2 3/11) | [0]*EL DIABLO - BANDIT BOSS 426/506hp (3/9,7/10) · [2]RATTLER BANDIT 176/176hp (7/8) | `tmove 0 4` — (5,3-5,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Blocked 24 dmg |
| 242 | 15 | `combat` | 300/300hp +40shd 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 3/11) | [0]*EL DIABLO - BANDIT BOSS 426/506hp (3/9,7/10) · [2]RATTLER BANDIT 176/176hp (7/8) | `tmove 0 0` — (5,2-5,3) 3S | Blocked 24 dmg |
| 243 | 15 | `combat` | 300/300hp +16shd 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 3/11) | [0]*EL DIABLO - BANDIT BOSS 426/506hp (3/9,7/10) · [2]RATTLER BANDIT 176/176hp (7/8) | `tmove 2 0` — [target 2] (2,0-2,1) 4S +TURN | Targeted [2] RATTLER BANDIT; +1 EXTRA TURN |
| 244 | 15 | `combat` | 300/300hp +16shd 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 3/11) | [0]EL DIABLO - BANDIT BOSS 426/506hp (3/9,7/10) · [2]*RATTLER BANDIT 176/176hp (7/8) | `tmove 2 2` — (2,4-3,4) 3D +3dynamite | (2,4-3,4) 3D +3dynamite |
| 245 | 15 | `combat` | 300/300hp +16shd 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 9/11) | [0]EL DIABLO - BANDIT BOSS 426/506hp (6/9,7/10) · [2]*RATTLER BANDIT 176/176hp (7/8) | `tmove 2 0` — (0,6-1,6) 3T | Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY, EL DIABLO - BANDIT BOSS: DIABLO CURSE, RATTLER BANDIT: VENOM SHOT; Took 58 dmg (16 blocked); Enemy healed 32 HP |
| 246 | 15 | `combat` | 242/300hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 9/11) | [0]EL DIABLO - BANDIT BOSS 458/506hp (0/9,0/10) · [2]*RATTLER BANDIT 176/176hp (0/8) | `tmove 2 4` — (5,6-5,7) 3S | (5,6-5,7) 3S |
| 247 | 15 | `combat` | 242/300hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 9/11) | [0]EL DIABLO - BANDIT BOSS 458/506hp (0/9,0/10) · [2]*RATTLER BANDIT 176/176hp (0/8) | `tmove 2 0` — (2,1-3,1) 3T | Took 24 dmg |
| 248 | 15 | `combat` | 218/300hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 9/11) | [0]EL DIABLO - BANDIT BOSS 458/506hp (0/9,0/10) · [2]*RATTLER BANDIT 176/176hp (0/8) | `tmove 0 0` — [target 0] (0,1-1,1) 3D FIRE:DYNAMITE_TOSS | Targeted [0] EL DIABLO - BANDIT BOSS; Cast DYNAMITE TOSS; Dealt 137 dmg |
| 249 | 15 | `combat` | 218/300hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 1/11) | [0]*EL DIABLO - BANDIT BOSS 321/506hp (0/9,3/10) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 0 0` — (2,0-2,1) 3D +3dynamite | Took 24 dmg |
| 250 | 15 | `combat` | 194/300hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 4/11) | [0]*EL DIABLO - BANDIT BOSS 321/506hp (3/9,3/10) · [2]RATTLER BANDIT 176/176hp (3/8) | `move 10` — (4,1-5,1) 5G +TURN +5gold | +1 EXTRA TURN |
| 251 | 15 | `combat` | 194/300hp 40atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 4/11) | [0]*EL DIABLO - BANDIT BOSS 321/506hp (3/9,3/10) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 0 0` — (2,1-2,2) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 116 dmg; +1 EXTRA TURN |
| 252 | 15 | `combat` | 194/300hp 40atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 4/11) | [0]*EL DIABLO - BANDIT BOSS 205/506hp (3/9,3/10) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 0 7` — (5,4-5,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 116 dmg |
| 253 | 15 | `combat` | 194/300hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 4/11) | [0]*EL DIABLO - BANDIT BOSS 89/506hp (3/9,7/10) · [2]RATTLER BANDIT 176/176hp (7/8) | `tmove 0 0` — (0,6-0,7) 3X ~40dmg | Dealt 40 dmg |
| 254 | 15 | `combat` | 194/300hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 4/11) | [0]*EL DIABLO - BANDIT BOSS 49/506hp (6/9,7/10) · [2]RATTLER BANDIT 176/176hp (7/8) | `tmove 0 0` — (2,7-3,7) 3X ~40dmg | Dealt 40 dmg |
| 255 | 15 | `combat` | 194/300hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 4/11) | [0]*EL DIABLO - BANDIT BOSS 9/506hp (6/9,7/10) · [2]RATTLER BANDIT 176/176hp (7/8) | `tmove 0 1` — (2,2-3,2) 3X ~40dmg | Dealt 9 dmg; KO'd EL DIABLO - BANDIT BOSS |
| 256 | 15 | `combat` | 194/300hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 4/11) | [2]*RATTLER BANDIT 176/176hp (7/8) | `tmove 2 1` — (1,2-1,3) 3X ~40dmg | Dealt 40 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 36 dmg |
| 257 | 15 | `combat` | 158/300hp 40atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 4/11) | [2]*RATTLER BANDIT 136/176hp (0/8) | `tmove 2 0` — (1,3-1,4) 3T | Took 18 dmg |
| 258 | 15 | `combat` | 140/300hp 40atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 7/11) | [2]*RATTLER BANDIT 136/176hp (0/8) | `tmove 2 2` — (1,4-2,4) 4S +TURN | +1 EXTRA TURN |
| 259 | 15 | `combat` | 140/300hp 40atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 7/11) | [2]*RATTLER BANDIT 136/176hp (0/8) | `tmove 2 0` — (1,1-1,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 116 dmg |
| 260 | 15 | `combat` | 140/300hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 7/11) | [2]*RATTLER BANDIT 20/176hp (0/8) | `tmove 2 0` — (2,4-2,5) 3G +3gold | Took 18 dmg |
| 261 | 15 | `combat` | 122/300hp 40atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]DYNAMITE TOSS(T2 7/11) | [2]*RATTLER BANDIT 20/176hp (3/8) | `tmove 2 0` — (2,4-2,5) 3X ~40dmg | Dealt 20 dmg; KO'd RATTLER BANDIT; Cleared Lv 15 -> VICTORY! |

<details>
<summary>Board States & Raw JSON Replies by Turn (261 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":5} -> move 5 | tok=887p(384c)+5o 431ms
  r0:TSCDSCGC r1:XTXXDXCG r2:XTCXXSSD r3:DCDCGGCG r4:DSDSXDTT r5:CCXDDTCS r6:TTXCGGDD
#002 Lv01 T02 [combat] reply={"m":0} -> move 0 | tok=868p(384c)+5o 493ms
  r0:TSSDXCGC r1:XTCDSCCG r2:XTCXDSSD r3:DCDCGGCG r4:DSDSXDTT r5:CCXDDTCS r6:TTXCGGDD
#003 Lv01 T03 [combat] reply={"m":9} -> move 9 | tok=904p(384c)+5o 400ms
  r0:SCSCXXGS r1:XTCDXTGC r2:XGCDSCCG r3:DCDXDDSD r4:DSDCGSCG r5:CCXSXGCS r6:TTXCGGDD
#004 Lv01 T04 [combat] reply={"m":8} -> move 8 | tok=894p(384c)+5o 470ms
  r0:SCSDDCGS r1:XTCDTXGC r2:XGCGXTCG r3:DCXCSCSD r4:DSDCGSCG r5:CCXSXGCS r6:TTXCGGDD
#005 Lv01 T05 [combat] reply={"m":9} -> move 9 | tok=1009p(384c)+5o 426ms
  r0:SCSDGXGS r1:XTCDDCXC r2:XGCGTXCG r3:DCXCXTTD r4:DSDCGSGG r5:CCXSXGGS r6:TTXCGGDD
#006 Lv01 T06 [combat] reply={"m":6} -> move 6 | tok=854p(384c)+5o 495ms
  r0:SCSDGCDC r1:XTCDDXGS r2:XGCGTTXC r3:DCXCXXCG r4:DSDCSCTD r5:CCXSXXGS r6:TTXCGTDD
#007 Lv01 T07 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=745p(384c)+9o 476ms
  r0:SCXGXDTC r1:XTSCSCDS r2:XGTCTSGC r3:DCSDGCXG r4:DSDGGXCD r5:CCSCSCGS r6:TTXCGTDD
#008 Lv01 T07 [bounty_draft] reply={"p":1} -> pick 1 | tok=661p(384c)+5o 401ms
#009 Lv02 T01 [combat] reply={"m":2} -> move 2 | tok=832p(384c)+5o 471ms
  r0:TSDXSCSC r1:SCTCCXSC r2:DGDCXTXT r3:TCGXXGCT r4:TSGCTSCD r5:GXSXTGGD r6:GXGDCTXG
#010 Lv02 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=756p(384c)+9o 406ms
  r0:TSSXTCSC r1:SCGCXCSC r2:DGDCDTXT r3:TCDXSGCT r4:TSTCTSCD r5:GXDXTGGD r6:GXSDCTXG
#011 Lv02 T03 [combat] reply={"m":2} -> move 2 | tok=777p(384c)+5o 471ms
  r0:GGSXTCSC r1:SCGCXCSC r2:TGDCDTXT r3:CCDXSGCT r4:DSTCTSCD r5:GXDXTGGD r6:GXSDCTXG
#012 Lv02 T04 [combat] reply={"m":9} -> move 9 | tok=833p(384c)+5o 407ms
  r0:GCSXTCSC r1:SCSSTCSC r2:TGGSXTXT r3:CCDTDGCT r4:DSTCTSCD r5:GXDTXGGD r6:GXSDCTXG
#013 Lv02 T05 [combat] reply={"m":7} -> move 7 | tok=852p(384c)+5o 398ms
  r0:GCSXCXDD r1:SCSSTGDC r2:TGGSTGSC r3:CCDTDSST r4:DSTCTGCT r5:GXDTXSCD r6:GXSDCTXD
#014 Lv02 T05 [bounty_draft] reply={"p":1} -> pick 1 | tok=656p(384c)+5o 507ms
#015 Lv03 T01 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=962p(512c)+9o 482ms
  r0:DSCDCSSD r1:DSXCDTCC r2:XXCXDSGG r3:CCGDXDCC r4:TXCCXTGX r5:CGCSDSTX r6:XDDGGTGT
#016 Lv03 T02 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=935p(384c)+9o 408ms
  r0:TCSSCSSD r1:DSXXDTCC r2:DTCDDSGG r3:CCGDXDCC r4:TXCCXTGX r5:CGCSDSTX r6:XDDGGTGT
#017 Lv03 T03 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=907p(384c)+9o 384ms
  r0:DDTSCSSD r1:TCTXDTCC r2:DSGDDSGG r3:DTSDXDCC r4:TXXCXTGX r5:CGGSDSTX r6:XDDGGTGT
#018 Lv03 T04 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=831p(384c)+9o 399ms
  r0:TGSDCSSD r1:TXTXDTCC r2:SGSSDSGG r3:GCTXXDCC r4:TSGDCTGX r5:CTSDDSTX r6:XDDSGTGT
#019 Lv03 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=788p(384c)+9o 702ms
  r0:TSXSCSSD r1:TGSTDTCC r2:SXTTDSGG r3:GGSCSDCC r4:TCTDCTGX r5:CSGDDSTX r6:XTSSGTGT
#020 Lv03 T06 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=795p(384c)+9o 409ms
  r0:TTGXCSGT r1:TGXTDGSD r2:SXTTDCGG r3:GGSCSSCC r4:TCTDCTGX r5:CSGDDSSX r6:XTSSGDGT
#021 Lv03 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=819p(384c)+9o 483ms
  r0:XSDXCXXC r1:TGGCGDXG r2:SXTTDDGC r3:GGCTGTXD r4:TCTCXSSX r5:CSGDCTGX r6:XTSSGDGT
#022 Lv03 T08 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=861p(384c)+9o 426ms
  r0:XSDCGSSG r1:TGGCGDXG r2:SXTTDDGC r3:GGCTGTDC r4:TCTCXSSG r5:CSGDCTGC r6:XTSSGDGT
#023 Lv03 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=953p(384c)+9o 458ms
  r0:CSTSTTSG r1:DCXGTGXG r2:XTSTXTGC r3:TSDCGCDC r4:SGGCGSSG r5:GXTTXTGC r6:XGGDGDGT
#024 Lv03 T10 [combat] reply={"m":1} -> move 1 | tok=891p(384c)+5o 493ms
  r0:CSSTGDSG r1:DCXGTSXG r2:XTSTXTTC r3:TSDCGCDC r4:SGGCGSSG r5:GXTTXTGC r6:XGGDGDGT
#025 Lv03 T11 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=885p(384c)+9o 425ms
  r0:CCGXCDXG r1:DCXTGDSG r2:XTSGXSXC r3:TSDCGCDC r4:SGGCGSSG r5:GXTTXTGC r6:XGGDGDGT
#026 Lv03 T11 [bounty_draft] reply={"p":0} -> pick 0 | tok=661p(384c)+5o 500ms
#027 Lv04 T01 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=923p(384c)+9o 493ms
  r0:CSDTTGSC r1:CTTGGDGX r2:GDSCXDCD r3:SSTSTSST r4:GSDSGSCT r5:CXTXDDGS r6:SSXSSDXX
#028 Lv04 T02 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=827p(384c)+9o 391ms
  r0:TGDTTGSC r1:CSDTGDGX r2:CTTGXDCD r3:GDTCTSST r4:GSDSGSCT r5:CXTXDDGS r6:SSXSSDXX
#029 Lv04 T03 [combat] reply={"m":0} -> move 0 | tok=867p(384c)+5o 488ms
  r0:GGSCTCSC r1:DTGGSDGX r2:TGCXTDCD r3:CGDXDSST r4:CCGCTSCT r5:GSDCDDGS r6:CTDTSDXX
#030 Lv04 T04 [combat] reply={"m":0} -> move 0 | tok=835p(384c)+5o 616ms
  r0:GCXTTCSC r1:DDSCSDGX r2:TCCXTDCD r3:CTDXDSST r4:CCGCTSCT r5:GSDCDDGS r6:CTDTSDXX
#031 Lv04 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=837p(384c)+9o 478ms
  r0:GCSSTCSC r1:DCTXSDGX r2:TDXCTDCD r3:CTCSDSST r4:CCTCTSCT r5:GSSCDDGS r6:CTGTSDXX
#032 Lv04 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=758p(384c)+9o 407ms
  r0:GCSXTCSC r1:DCTDSDGX r2:TDXCTDCD r3:CTSXDSST r4:CCTSTSCT r5:GSSXDDGS r6:CTGTSDXX
#033 Lv04 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=838p(384c)+9o 505ms
  r0:GDGSTTSC r1:DTSXSGGX r2:TGTDTXCD r3:CDXCSCST r4:CTSXTSCT r5:GCTXDDGS r6:CTGTSDXX
#034 Lv04 T08 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=880p(384c)+9o 488ms
  r0:SGDGSGSC r1:CTXTDTGX r2:XDSCTGCD r3:TTSCSXST r4:TDTDTCCT r5:GTCGTSGS r6:DGGXSDXX
#035 Lv04 T09 [combat] reply={"m":5} -> move 5 | tok=837p(384c)+5o 492ms
  r0:SGTGGSSC r1:CGDGDDTX r2:XTXTTSCD r3:TDSCSXST r4:TTSCTCCT r5:GDTDTSGS r6:DTCXSDXX
#036 Lv04 T10 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=777p(384c)+9o 403ms
  r0:SDXDXCTC r1:CDTGGSSX r2:XGDGCDTD r3:TGXTTXCT r4:TSSCSCCT r5:GTSCGSGS r6:DDCXSDXX
#037 Lv04 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=751p(384c)+9o 398ms
  r0:STTSXGCC r1:CDXDTCTX r2:XDTGTSSD r3:TGDGCDTT r4:TGXTTXCT r5:GTSCGSGS r6:DDCXSDXX
#038 Lv04 T12 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=809p(384c)+9o 377ms
  r0:DDTSXTCG r1:TDXDTGTX r2:DSTGTSSD r3:SDDGCDTT r4:CGXTTXCT r5:XCSCGSGS r6:DTCXSDXX
#039 Lv04 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=794p(384c)+9o 413ms
  r0:DCTSXTCG r1:TTXDTGTX r2:SDTGTSSD r3:SSDGCDTT r4:CGXTTXCT r5:XCSCGSGS r6:DTCXSDXX
#040 Lv04 T14 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=721p(384c)+9o 504ms
  r0:TGSSXTCG r1:DCXDXGTX r2:SDTGCSSD r3:SSDGXDTT r4:CGXTCXCT r5:XCSCGSGS r6:DTCXSDXX
#041 Lv04 T15 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=762p(384c)+9o 405ms
  r0:TGSTCTCG r1:DCXSDGTX r2:SDTCDSSD r3:SSDSCDTT r4:CGXTCXCT r5:XCSCGSGS r6:DTCXSDXX
#042 Lv04 T16 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=824p(384c)+9o 392ms
  r0:CDSDSXCG r1:TGSSCGTX r2:DCXCXSSD r3:SDTDCCTT r4:CGXTCXCT r5:XCSCGSGS r6:DTCXSDXX
#043 Lv04 T17 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=752p(384c)+9o 490ms
  r0:CDSTSXCG r1:TGSDGGTX r2:DCXXDSSD r3:SDTDXCTT r4:CGXTSXCT r5:XCSCGSGS r6:DTCXSDXX
#044 Lv04 T18 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=806p(384c)+9o 480ms
  r0:CSSTGDGG r1:TDDCDDCX r2:DGSTGGTD r3:SCCDDCTT r4:CDTDSXCT r5:XGXTGSGS r6:DTSXSDXX
#045 Lv04 T19 [combat] reply={"m":0} -> move 0 | tok=849p(384c)+5o 394ms
  r0:CSSCTTDX r1:TDDTDXDG r2:DGSTCDGX r3:SCCDGDCD r4:CDTDGGTT r5:XGXTDCTT r6:DTSXDDCS
#046 Lv04 T20 [combat] reply={"m":11} -> move 11 | tok=1036p(384c)+5o 404ms
  r0:DGXGCTDX r1:CGGTDXDG r2:TSGGCDGX r3:SGSDGDCD r4:CDTDGGTT r5:XGXTDCTT r6:DTSXDDCS
#047 Lv04 T20 [bounty_draft] reply={"p":2} -> pick 2 | tok=656p(384c)+5o 509ms
#048 Lv05 T01 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=894p(384c)+9o 405ms
  r0:XCCDGGTC r1:STCGXXTC r2:STGXGXCX r3:CXTTDGDT r4:XDXDXTDT r5:CSSXGGSS r6:GXCCGSTT
#049 Lv05 T02 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=879p(384c)+9o 392ms
  r0:CGGCXDTC r1:XCXXDGTC r2:STCDGXCX r3:STCTDGDT r4:CDTDXTDT r5:CSSXGGSS r6:GXCCGSTT
#050 Lv05 T03 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=841p(384c)+9o 404ms
  r0:CXCTCDTC r1:XGTXDGTC r2:STGDGXCX r3:STCTDGDT r4:CDTDXTDT r5:CSSXGGSS r6:GXCCGSTT
#051 Lv05 T04 [combat] reply={"m":1} -> move 1 | tok=802p(384c)+5o 492ms
  r0:CXCTCXTC r1:XGTXCSDC r2:STGDDXGX r3:STCTXGCT r4:CDTDXTDT r5:CSSXGGSS r6:GXCCGSTT
#052 Lv05 T05 [combat] reply={"m":4} -> move 4 | tok=840p(384c)+5o 378ms
  r0:CXCDDTTC r1:XGCTDSDC r2:STGDTDGX r3:STCTCGCT r4:CDTDCTDT r5:CSSXGGSS r6:GXCCGSTT
#053 Lv05 T06 [combat] reply={"m":0} -> move 0 | tok=827p(384c)+5o 504ms
  r0:CXCDXTGS r1:XGCDSSDS r2:STGXGSDX r3:STCDCDGC r4:CDTDCGCD r5:CSSXGTDT r6:GXCCGGTX
#054 Lv05 T07 [combat] reply={"m":0} -> move 0 | tok=901p(384c)+5o 391ms
  r0:CXGXXTGS r1:XGTDSSDS r2:STCTGSDX r3:STDSCDGC r4:CDTCCGCD r5:CSSGGTDT r6:GXCCGGTX
#055 Lv05 T08 [combat] reply={"m":8} -> move 8 | tok=898p(384c)+5o 400ms
  r0:CGXCXGXT r1:XGTSDDGS r2:STCDSTDS r3:STDTGSDX r4:CDTSCSGC r5:CSSCCDCD r6:GXCCGGDX
#056 Lv05 T09 [combat] reply={"m":4} -> move 4 | tok=899p(384c)+5o 403ms
  r0:CGTTXGXT r1:CDSCDDGS r2:SDTSSTDS r3:STCDGSDX r4:CTDTCSGC r5:CDTCCDCD r6:GXCCGGDX
#057 Lv05 T10 [combat] reply={"m":3} -> move 3 | tok=900p(384c)+5o 408ms
  r0:CGTTSXTT r1:CDSCDCGS r2:SDTSTTDS r3:STCDGGDX r4:CTDTCDGC r5:CDTCCDCD r6:GXCCGGDX
#058 Lv05 T11 [combat] reply={"m":0} -> move 0 | tok=814p(384c)+5o 375ms
  r0:CDSXCDDT r1:CXGTCDGS r2:SGSCXTXS r3:SDCGCCDX r4:CTSTGXDC r5:CDTCXCCD r6:GXCSSDTX
#059 Lv05 T12 [combat] reply={"m":0} -> move 0 | tok=796p(384c)+5o 495ms
  r0:CDSXCDDT r1:CXGTDDGS r2:SGSXTTXS r3:SDCGSCDX r4:CTSTGXDC r5:CDTCXCCD r6:GXCSSDTX
#060 Lv05 T13 [combat] reply={"m":5} -> move 5 | tok=837p(384c)+5o 400ms
  r0:CDSDCDTT r1:CXGSDSGS r2:SGSDCDXS r3:SDCGSCDX r4:CTSTGXDC r5:CDTCXCCD r6:GXCSSDTX
#061 Lv05 T14 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=754p(384c)+9o 492ms
  r0:CDSDTTDD r1:CXGSGXDS r2:SGSDCSGS r3:SDCGCXGX r4:CTSTSCTC r5:CDTXGXGD r6:GXCSSDTX
#062 Lv05 T15 [combat] reply={"m":3} -> move 3 | tok=809p(384c)+5o 391ms
  r0:CDSDSTXD r1:CXGSGCSS r2:SGSDCCGS r3:SDCGCSDX r4:CTSTSCDC r5:CDTXGXTD r6:GXCSSDTX
#063 Lv05 T16 [combat] reply={"m":1} -> move 1 | tok=861p(384c)+5o 500ms
  r0:CDSDSSXD r1:CXGSGXSS r2:SGSDCGGS r3:SDCGSTDX r4:CTSTSTDC r5:CDTXGXTD r6:GXCSSDTX
#064 Lv05 T17 [combat] reply={"m":1} -> move 1 | tok=821p(384c)+5o 385ms
  r0:CDXGXCXD r1:CXGDGXSS r2:SGSDCGGS r3:SDCGSTDX r4:CTSTSTDC r5:CDTXGXTD r6:GXCSSDTX
#065 Lv05 T17 [power_draft] reply={"p":0} -> pick 0 | tok=694p(384c)+5o 525ms
#066 Lv06 T01 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=894p(384c)+9o 573ms
  r0:TCSXXTXX r1:TCGSCSDS r2:CGCTDSSX r3:DTXSGCTS r4:GCXGGDXC r5:DTDSXSDG r6:CSCXXGST
#067 Lv06 T02 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=797p(384c)+9o 408ms
  r0:TTSXTDCC r1:TDGSCSDS r2:CGGTDSSX r3:DTXSGCTS r4:GCXGGDXC r5:DTDSXSDG r6:CSCXXGST
#068 Lv06 T03 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=773p(384c)+9o 425ms
  r0:TTSXGXDX r1:TDGSGCST r2:CGGTTSDX r3:DTXSGCTS r4:GCXGGDXC r5:DTDSXSDG r6:CSCXXGST
#069 Lv06 T04 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=949p(384c)+9o 483ms
  r0:CCSSTTXG r1:GTGGTDCT r2:TCCSDGDD r3:DDCCXGDD r4:CXTCTTSX r5:DXCXTDXT r6:CTGSSGTC
#070 Lv06 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=964p(384c)+9o 370ms
  r0:CGCGCCGT r1:GTGSTGXG r2:TCXGTTCT r3:DDGSDGDD r4:CXSCXGSX r5:DXGXTDXT r6:CTGSSGTC
#071 Lv06 T06 [combat] reply={"m":0} -> move 0 | tok=946p(384c)+5o 405ms
  r0:GCSGCDGX r1:CTCSTCGT r2:TCXGTGXG r3:DDGSGTCT r4:CXSCXGSX r5:DXGXTDXT r6:CTGSSGTC
#072 Lv06 T07 [combat] reply={"m":1} -> move 1 | tok=873p(384c)+5o 382ms
  r0:DTXCDSSX r1:GSDTGSDT r2:TCGGSGTG r3:DDGSTGGT r4:CXSCXDSX r5:DXGXTDXT r6:CTGSSGTC
#073 Lv06 T08 [combat] reply={"m":4} -> move 4 | tok=830p(384c)+5o 541ms
  r0:DTCSTCSX r1:GSXCDSDT r2:TCDTSSTG r3:DDGSTGGT r4:CXSCXDSX r5:DXGXTDXT r6:CTGSSGTC
#074 Lv06 T09 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=885p(384c)+9o 454ms
  r0:DTCSSDTD r1:GSXCTDXT r2:TCDTDSGS r3:DDGSSGCX r4:CXSCXXSX r5:DXGXTSXT r6:CTGSSGTC
#075 Lv06 T10 [combat] reply={"m":3} -> move 3 | tok=963p(384c)+5o 402ms
  r0:DTCCTXSS r1:GSXSCGTD r2:TCDCSXXT r3:DDGSDSGS r4:CXSCSGCX r5:DXGXTSST r6:CTGSSGTC
#076 Lv06 T11 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=846p(384c)+9o 499ms
  r0:DDSSTXSS r1:DTCXCGTD r2:GSXGCXXT r3:TCGSDSGS r4:CXSDSGCX r5:DXGXTSST r6:CTGSSGTC
#077 Lv06 T12 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=890p(384c)+9o 391ms
  r0:DDCDSGSS r1:DTSSTGTD r2:GSCXCXXT r3:TCXGCSGS r4:CXSDDGCX r5:DXCXTSST r6:CTXSSGTC
#078 Lv06 T12 [bounty_draft] reply={"p":2} -> pick 2 | tok=681p(384c)+5o 425ms
#079 Lv07 T01 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=955p(384c)+9o 477ms
  r0:SGGSDXGC r1:CDXCCTGG r2:GGTCGTXS r3:DXGSDXDD r4:XTTDXXCX r5:XTTSXDXS r6:SSGTDGGS
#080 Lv07 T02 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=917p(384c)+9o 417ms
  r0:SGGSXXSX r1:CDXCDXGC r2:GGTCCTGG r3:DXGSGTXS r4:XTTDDXDD r5:XTTSXDCS r6:SSGTDGGS
#081 Lv07 T03 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=945p(384c)+9o 525ms
  r0:SGGXTDGT r1:CDXSXSGT r2:GGTCDXSC r3:DXGCCXGG r4:XTTSGTGX r5:XTTSXTXX r6:SSGTDXCC
#082 Lv07 T04 [combat] reply={"m":5} -> move 5 | tok=883p(384c)+5o 457ms
  r0:SGGXXDCC r1:CDXSTDDT r2:GGTCXSDT r3:DXGCDXSC r4:XTTSCXGG r5:XTTSGTGX r6:SSGTDTCC
#083 Lv07 T05 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=936p(384c)+9o 417ms
  r0:DGDCXDCC r1:SDGSTDDT r2:DGTCXSDT r3:SDGCDXSC r4:CTTSCXGG r5:GTTSGTGX r6:SSGTDTCC
#084 Lv07 T06 [combat] reply={"m":8} -> move 8 | tok=948p(384c)+5o 475ms
  r0:DGDCXSSG r1:SDGSTTCC r2:DGTCSXDT r3:SDGCDCGT r4:CTTSCSSC r5:GTTSGCGX r6:SSGTDDCC
#085 Lv07 T07 [combat] reply={"m":5} -> move 5 | tok=1029p(384c)+5o 570ms
  r0:DGDGDTXG r1:SGGXXSSC r2:GXTGTTCT r3:SGGCSXDT r4:CTTSDCGC r5:GTTSGCGX r6:SSGTDDCC
#086 Lv07 T08 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=938p(384c)+9o 447ms
  r0:DXDGDTXG r1:STGXXSSC r2:XTTGTTCT r3:SSGCSXDT r4:CTTSDCGC r5:GTTSGCGX r6:SSGTDDCC
#087 Lv07 T08 [bounty_draft] reply={"p":0} -> pick 0 | tok=687p(384c)+5o 377ms
#088 Lv08 T01 [combat] reply={"m":15} -> move 15 | tok=1057p(384c)+5o 386ms
  r0:DDCDSDDG r1:XSGCGGCX r2:DDXGDGCG r3:DTDXTTDC r4:SDDCDTXD r5:DCTSXDCG r6:GDGGSCCS
#089 Lv08 T02 [combat] reply={"m":3} -> move 3 | tok=903p(384c)+5o 406ms
  r0:GTCDSDDG r1:TDCCGGCX r2:DSGGDGCG r3:DDXXTTDC r4:XTDCDTXD r5:SCTSXDCG r6:GDGGSCCS
#090 Lv08 T03 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=879p(384c)+9o 432ms
  r0:GTDGXDDG r1:TDCDSDCX r2:DSCCDGCG r3:DDXXTTDC r4:XTDCDTXD r5:SCTSXDCG r6:GDGGSCCS
#091 Lv08 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=820p(384c)+9o 454ms
  r0:DSGTTDDG r1:GTSXGDCX r2:TTCGSGCG r3:DSCCTTDC r4:XDXXDTXD r5:STDCXDCG r6:DCTSSCCS
#092 Lv08 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=877p(384c)+9o 408ms
  r0:TTSXTDDG r1:XSGTGDCX r2:STSXSGCG r3:DTCGTTDC r4:GSCCDTXD r5:TTDCXDCG r6:SCTSSCCS
#093 Lv08 T06 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=836p(384c)+9o 409ms
  r0:GTCXTDDG r1:TXSTGDCX r2:XDGXSGCG r3:SGCGTTDC r4:GSCCDTXD r5:TTDCXDCG r6:SCTSSCCS
#094 Lv08 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=893p(384c)+9o 471ms
  r0:TXSXTDCG r1:GTCTGDSX r2:TXSXSGDG r3:XDGGTTDD r4:SGCCDTXD r5:GSCCXDCG r6:SCDSSCCS
#095 Lv08 T08 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=891p(384c)+9o 557ms
  r0:XGGSTDCG r1:SGCTGDSX r2:SXSXSGDG r3:XDGGTTDD r4:SGCCDTXD r5:GSCCXDCG r6:SCDSSCCS
#096 Lv08 T09 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=990p(384c)+9o 447ms
  r0:XXDCSDCG r1:GXDSTDSX r2:SDGTSGDG r3:CGCSTTDD r4:XDGGDTXD r5:GGCCXDCG r6:SSDSSCCS
#097 Lv08 T10 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=938p(384c)+9o 493ms
  r0:XXGSDXCG r1:GXDTTDSX r2:SDGXSGDG r3:CGCCSTDD r4:XDGGDTXD r5:GGCCXDCG r6:SSDSSCCS
#098 Lv08 T11 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=961p(384c)+9o 416ms
  r0:DGTTDXCG r1:GSGSTDSX r2:SSDTSGDG r3:GDGXSTDD r4:XDGGDTXD r5:GGCCXDCG r6:SSDSSCCS
#099 Lv08 T12 [combat] reply={"m":6} -> move 6 | tok=1010p(384c)+5o 389ms
  r0:GGXSCXCG r1:DSCGSDSX r2:GSXTDGDG r3:SGGSSTDD r4:GGDTSTXD r5:XSGXDDCG r6:SSCCXCCS
#100 Lv08 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=848p(384c)+9o 382ms
  r0:CTCSXGSD r1:CTXGCXTG r2:XGCTDDXG r3:GCXSSDCD r4:DGDTSSXD r5:XSGXDDCG r6:SSCCXCCS
#101 Lv08 T13 [bounty_draft] reply={"p":2} -> pick 2 | tok=681p(384c)+5o 386ms
#102 Lv09 T01 [combat] reply={"m":2} -> move 2 | tok=876p(384c)+5o 434ms
  r0:XCTTSXTG r1:XSCGXCTC r2:TXGSCDSG r3:CCDGCSCG r4:GGDSXCDC r5:CXSTTGST r6:GDCCSDDX
#103 Lv09 T02 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=870p(384c)+9o 489ms
  r0:TCTTCXTG r1:TSCGDCTC r2:GTGSDDSG r3:CCDGSSCG r4:GGDSXXDC r5:CXSTTGST r6:GDCCSDDX
#104 Lv09 T03 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=822p(384c)+9o 532ms
  r0:TCTDXGCG r1:TSCTCGTC r2:GTGGCXTG r3:CCDGDCSG r4:GGDSXXCC r5:CXSTTGST r6:GDCCSDDX
#105 Lv09 T04 [combat] reply={"m":3} -> move 3 | tok=833p(384c)+5o 452ms
  r0:TCTDGGCG r1:TSCTXGTC r2:GTGGTCTG r3:CCDGSDSG r4:GGDSSXCC r5:CXSTTGST r6:GDCCSDDX
#106 Lv09 T05 [combat] reply={"m":6} -> move 6 | tok=919p(384c)+5o 517ms
  r0:CCTCGGCG r1:TXDSSGTC r2:TSDCGCTG r3:GCTSXDSG r4:CSSDSXCC r5:CCXGTGST r6:GXGTSDDX
#107 Lv09 T06 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=810p(384c)+9o 480ms
  r0:STGDTGCG r1:TCTCGGTC r2:TXDSSCTG r3:GSDCGDSG r4:CCTDXXCC r5:CCXGTGST r6:GXGTSDDX
#108 Lv09 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=810p(384c)+9o 406ms
  r0:GSTSTGCG r1:STDDGGTC r2:GXCSSCTG r3:GSGCGDSG r4:CCTTXXCC r5:CCXGTGST r6:GXGTSDDX
#109 Lv09 T08 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=1008p(384c)+9o 487ms
  r0:SDDGXGCG r1:GSSTCGTC r2:STSCTCTG r3:GXTSGSSG r4:GSGSGXCC r5:CCXGXGST r6:GXGTSDDX
#110 Lv09 T09 [combat] reply={"m":0} -> move 0 | tok=1134p(384c)+5o 390ms
  r0:DSTGTCCG r1:CGSCXGTC r2:SDGXXGTG r3:CCDGGSSG r4:GTGSGXCC r5:CGCGXGST r6:GDGTSDDX
#111 Lv09 T10 [combat] reply={"m":4} -> move 4 | tok=1149p(384c)+5o 400ms
  r0:DSTGCTSS r1:CGSCGCTS r2:SDGXTGTD r3:CCDGGSSX r4:GTGSGXCC r5:CGCGXGST r6:GDGTSDDX
#112 Lv09 T11 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=1031p(384c)+9o 487ms
  r0:DSTGGTSS r1:CGSCXCTS r2:SDGXCTTD r3:CCDGTSSX r4:GTGSCXCC r5:CGCGXGST r6:GDGTSDDX
#113 Lv09 T12 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=869p(384c)+9o 498ms
  r0:DSCXDDSS r1:CGSGGCTS r2:SDTCCTTD r3:CCTDTSSX r4:GTSSCXCC r5:CGCGXGST r6:GDGTSDDX
#114 Lv09 T13 [combat] reply={"m":6} -> move 6 | tok=897p(384c)+5o 382ms
  r0:DSCGDSDX r1:CGSXCTSS r2:SDTGDSGS r3:CCTDGDTD r4:GTSSXSSX r5:CGCGXGST r6:GDGTSDDX
#115 Lv09 T14 [combat] reply={"m":2} -> move 2 | tok=898p(384c)+5o 400ms
  r0:DSCGSGDD r1:CGSXDCDG r2:SDTGCSTG r3:CCTDDGGD r4:GTSXGDTX r5:CGCGXGST r6:GDGTSDDX
#116 Lv09 T15 [combat] reply={"m":0} -> move 0 | tok=932p(384c)+5o 500ms
  r0:DSDTSSCS r1:CGSGSGDG r2:SDTXDCTG r3:CCTGCSGD r4:GTSXGGTX r5:CGCGXGST r6:GDGTSDDX
#117 Lv09 T16 [combat] reply={"m":1} -> move 1 | tok=843p(384c)+5o 424ms
  r0:DSDDTXXC r1:CGSTSSDG r2:SDTGSGTG r3:CCTXDCGD r4:GTSGCSTX r5:CGCXXGST r6:GDGTSDDX
#118 Lv09 T17 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=790p(384c)+9o 467ms
  r0:DSXTDGTS r1:CGTDTGXC r2:SDXGSXDG r3:CCDXDCTD r4:GTSGCSTX r5:CGCXXGST r6:GDGTSDDX
#119 Lv09 T18 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=805p(384c)+9o 423ms
  r0:XSDSXGTS r1:DSXDDGXC r2:CGCGSXDG r3:SDDXDCTD r4:GTSGCSTX r5:CGCXXGST r6:GDGTSDDX
#120 Lv09 T19 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=833p(384c)+9o 478ms
  r0:XSXDXCTS r1:DSXSSTTC r2:CGCGSXDG r3:SDDXDCTD r4:GTSGCSTX r5:CGCXXGST r6:GDGTSDDX
#121 Lv09 T20 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=835p(384c)+9o 508ms
  r0:XGTSCCTS r1:DSTGDTTC r2:CGCGSXDG r3:SDDXDCTD r4:GTSGCSTX r5:CGCXXGST r6:GDGTSDDX
#122 Lv09 T21 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=834p(384c)+9o 494ms
  r0:CXXSDSTS r1:DGTGDTTC r2:GSTGSXCG r3:GGCXDCTD r4:XDDGCSDX r5:DTSXXGST r6:SDGTSDDX
#123 Lv09 T22 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=838p(384c)+9o 517ms
  r0:CXXSCSTS r1:DGTGSTXC r2:GSTGTXSG r3:GGCXSCCD r4:XDDGCSDX r5:DTSXXGST r6:SDGTSDDX
#124 Lv09 T23 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=903p(384c)+9o 481ms
  r0:CSGSDXCS r1:DGTGDTTC r2:GSTGCTXG r3:GGCXTXSD r4:XDDGSSDX r5:DTSXXGST r6:SDGTSDDX
#125 Lv09 T24 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=887p(384c)+9o 504ms
  r0:CSGSCGGS r1:DGTGDTSS r2:GSTGDXCC r3:GGCXCTTG r4:XDDGTTDD r5:DTSXXGST r6:SDGTSDDX
#126 Lv09 T25 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=953p(384c)+9o 487ms
  r0:DXCSCGGS r1:CSTGDTSS r2:DGDGDXCC r3:GSGXCTTG r4:GGCGTTDD r5:XTSXXGST r6:SDGTSDDX
#127 Lv09 T26 [combat] reply={"m":0} -> move 0 | tok=862p(384c)+5o 382ms
  r0:DXCGCGGS r1:CSTDDTSS r2:DGDGDXCC r3:GSXXCTTG r4:GGCSTTDD r5:XTSXXGST r6:SDGTSDDX
#128 Lv09 T26 [bounty_draft] reply={"p":0} -> pick 0 | tok=682p(384c)+5o 505ms
#129 Lv10 T01 [combat] reply={"t":1,"m":15} -> tmove 1 15 | tok=1036p(512c)+9o 524ms
  r0:XCCXXSTX r1:CXDXCSCG r2:XGDSGXGC r3:TGTTGCGG r4:GTXCTTDT r5:CGSSXGGD r6:GSGXSXCS
#130 Lv10 T02 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=936p(384c)+9o 480ms
  r0:XDSXDTTX r1:CTCGXGCG r2:XCDTSSGC r3:TTDXCSGG r4:TCTSGCDT r5:CXXTGTGD r6:GSGCTGCS
#131 Lv10 T03 [combat] reply={"t":1,"m":11} -> tmove 1 11 | tok=940p(384c)+9o 391ms
  r0:CDSXDTXX r1:XDSGXCSG r2:XTDTSSXC r3:TTDXCSTG r4:TCTSGCDT r5:CXXTGTGD r6:GSGCTGCS
#132 Lv10 T04 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=942p(384c)+9o 521ms
  r0:CDSXTGXX r1:XDSXDTSG r2:XTDGDCXC r3:TTDTGSTG r4:TCTXDSDT r5:CXXSXCGD r6:GSGTSTTS
#133 Lv10 T05 [combat] reply={"m":4} -> move 4 | tok=864p(384c)+5o 576ms
  r0:CGCTCGXX r1:XDSXTTSG r2:XDSXDCXC r3:TTDGDSTG r4:TTDTGSDT r5:CCTSDCGD r6:GSGTSTTS
#134 Lv10 T06 [combat] reply={"m":0} -> move 0 | tok=820p(384c)+5o 492ms
  r0:XXTCGTXX r1:CGDTSGSG r2:XDSXDCXC r3:XDSXDSTG r4:TTDGGSDT r5:CCDSDCGD r6:GSGTSTTS
#135 Lv10 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=826p(384c)+9o 444ms
  r0:XXDCGTXX r1:XGDTSGSG r2:DDSXDCXC r3:CSTXDSTG r4:TTDGGSDT r5:CCSSDCGD r6:GSGTSTTS
#136 Lv10 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=796p(384c)+9o 462ms
  r0:CSGCGTXX r1:DXDTSGSG r2:DGSXDCXC r3:CSTXDSTG r4:TTDGGSDT r5:CCSSDCGD r6:GSGTSTTS
#137 Lv10 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=932p(384c)+9o 479ms
  r0:GSTXSTXX r1:CSGTSGSG r2:DXDXXCXC r3:DGSXGSTG r4:CSDGSSDT r5:CCSSGCGD r6:GSGTSTTS
#138 Lv10 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=871p(384c)+9o 397ms
  r0:GSTDCCXX r1:CSGGCTSG r2:DXDDTGXC r3:DGSCGCTG r4:CSDTSSDT r5:CCSSXCGD r6:GSGTSTTS
#139 Lv10 T11 [combat] reply={"m":0} -> move 0 | tok=882p(384c)+5o 493ms
  r0:GTCXTGXX r1:CXXCGCSG r2:XGTDDTXC r3:DGCCTCTG r4:CTDTSSDT r5:CCSSXCGD r6:GSGTSTTS
#140 Lv10 T12 [combat] reply={"m":1} -> move 1 | tok=988p(384c)+5o 414ms
  r0:TDTGCDXS r1:GXXTXXGX r2:CDSTSDCG r3:XTDSCCXC r4:DGCSGDSG r5:CGDCXCDD r6:GSGSXGGS
#141 Lv10 T13 [combat] reply={"m":5} -> move 5 | tok=946p(384c)+5o 502ms
  r0:TDTGCXSS r1:GXXTCDGS r2:CDSTSDCG r3:XTDSCCXC r4:DGCSGDSG r5:CGDCXCDD r6:GSGSXGGS
#142 Lv10 T14 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=988p(384c)+9o 399ms
  r0:TDTGTGSG r1:GXXTDCSS r2:CDSTXGGS r3:XTDSSGXG r4:DGCSGXSG r5:CGDCXCDD r6:GSGSXGGS
#143 Lv10 T15 [combat] reply={"t":0,"m":14} -> tmove 0 14 | tok=962p(384c)+9o 491ms
  r0:TDTGTDXG r1:GXXTGTCC r2:CDSTXTXG r3:XTDSTGDX r4:DGCSDCSD r5:CGDCXCDD r6:GSGSSGGS
#144 Lv10 T16 [combat] reply={"m":2} -> move 2 | tok=968p(384c)+5o 492ms
  r0:GCGSDTXG r1:GTDDTDCC r2:CGGDTTXG r3:XDSSGGDX r4:DXDXTCSD r5:CDCTDCDD r6:GTDCXGGS
#145 Lv10 T16 [power_draft] reply={"p":1} -> pick 1 | tok=718p(384c)+5o 609ms
#146 Lv11 T01 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=1045p(384c)+9o 483ms
  r0:SDXSXXDD r1:TTXGDGXS r2:SDDXTXSC r3:SGCXSDSD r4:TDDGXDDG r5:TCSTDSTX r6:CTCXSSGT
#147 Lv11 T02 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=950p(384c)+9o 513ms
  r0:SDXGSGCD r1:TTXCDGTD r2:SDDTTXXC r3:SGCSSDSD r4:TDDGGDDG r5:TCSTDSTX r6:CTCXSSGT
#148 Lv11 T03 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=940p(384c)+9o 484ms
  r0:SCTTGTSS r1:TDXDGCCS r2:STCCTCTD r3:SGTGGDSC r4:TDXSDXDG r5:TCSTSXTX r6:CTCXDSGT
#149 Lv11 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=952p(384c)+9o 490ms
  r0:SCGSTXSG r1:TDSXTTGS r2:STXDGCCD r3:SGCCTCTC r4:TDTTDXSG r5:TCXTSXTX r6:CTCXDSGT
#150 Lv11 T05 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=975p(384c)+9o 499ms
  r0:DCGCCSSG r1:GDSDTXGS r2:CTXXGCCD r3:XGCSCCTC r4:GDTXDXSG r5:SCXDSXTX r6:CTCXDSGT
#151 Lv11 T06 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=951p(384c)+9o 502ms
  r0:DCGCCGCX r1:GDSDCSSG r2:CTXXTXGS r3:XGCSGCTD r4:GDTXDXSG r5:SCXDSXTX r6:CTCXDSGT
#152 Lv11 T07 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=985p(384c)+9o 534ms
  r0:DCXCGGCX r1:GDGSCSSG r2:CTSGCTGS r3:XGCSGCTD r4:GDTCDXSG r5:SCDDSXTX r6:CTCSDSGT
#153 Lv11 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=841p(384c)+9o 465ms
  r0:DCCDTDTX r1:GDGXTCCG r2:CTSXDGSS r3:XGTCSSGD r4:GDXGTCSG r5:SCGCGXTX r6:CTSSCXGT
#154 Lv11 T09 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=848p(384c)+9o 469ms
  r0:DCCDTDDT r1:GDGXTCGG r2:CTSXDDTX r3:XGTCSCCD r4:GDXGTCSG r5:SCGCGXTX r6:CTSSCXGT
#155 Lv11 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=831p(384c)+9o 407ms
  r0:DCCDTTGD r1:GDGXTTGG r2:CTSXDSTX r3:XGTCSDCD r4:GDXGTDSG r5:SCGCGXTX r6:CTSSCXGT
#156 Lv11 T11 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=909p(384c)+9o 386ms
  r0:DCCDCSTG r1:GDGXTCDD r2:CTSXTTGG r3:XGTCSCGX r4:GDXGTCCG r5:SCGCGDTX r6:CTSSCCGT
#157 Lv11 T12 [combat] reply={"m":6} -> move 6 | tok=901p(384c)+5o 507ms
  r0:DSGSDTTG r1:GDGDXSDD r2:CTSXGCGG r3:XGTXSTGX r4:GDXGSCCG r5:SCGCGDTX r6:CTSSCCGT
#158 Lv11 T13 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=925p(384c)+9o 502ms
  r0:DSGTXXTG r1:GDGSDTDD r2:CTSXDSGG r3:XGTGGCGX r4:GDXSSTCG r5:SCGGSCTX r6:CTSSGDGT
#159 Lv11 T14 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=913p(384c)+9o 399ms
  r0:DSDTDXGG r1:GDDXGTGD r2:CTGTXSTG r3:XGGSDCTX r4:GDSXDTDC r5:SCTGGCTX r6:CTXSSDGT
#160 Lv11 T15 [combat] reply={"m":4} -> move 4 | tok=899p(384c)+5o 486ms
  r0:DSDTDXCG r1:GDDXGTXD r2:CTGTXSXG r3:XGGSDCTX r4:GDSXDDGC r5:SCTGGCCX r6:CTXSSDCT
#161 Lv11 T16 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=780p(384c)+9o 491ms
  r0:XGTTDXDG r1:GSDXGTSD r2:CTGTXSGG r3:XGGSDCCT r4:GDSXDDSG r5:SCTGGCCX r6:CTXSSDTT
#162 Lv11 T17 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=801p(384c)+9o 499ms
  r0:GCDTDXDG r1:XGXTGTSD r2:GSDXXSGG r3:CTGSDCCT r4:XDSXDDSG r5:SCTGGCCX r6:CTXSSDTT
#163 Lv11 T17 [bounty_draft] reply={"p":1} -> pick 1 | tok=721p(384c)+5o 416ms
#164 Lv12 T01 [combat] reply={"m":4} -> move 4 | tok=1044p(384c)+5o 390ms
  r0:GDDXSXXD r1:DTSDCDGG r2:STTCXCCT r3:DGCXCGTT r4:STSCSDSC r5:DCTGTXGG r6:DDGTSSTG
#165 Lv12 T02 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=1011p(384c)+9o 517ms
  r0:GDDXDXDD r1:DTSDDXXG r2:STTXGDGT r3:DGCXSGTT r4:STSCSDSC r5:DCTGTXGG r6:DDGTSSTG
#166 Lv12 T03 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=934p(384c)+9o 474ms
  r0:GSGSTXDD r1:DTSXDXXG r2:STTDGDGT r3:DGCGSGTT r4:STSCSDSC r5:DCTGTXGG r6:DDGTSSTG
#167 Lv12 T04 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=940p(384c)+9o 403ms
  r0:GSGSTGTD r1:DTSDGXTG r2:STTDTXDT r3:DGCGSDTT r4:STSCSDSC r5:DCTGTXGG r6:DDGTSSTG
#168 Lv12 T05 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=894p(384c)+9o 378ms
  r0:GSGSTGXD r1:DTSDGXTG r2:STTDTXSD r3:DGCGSDCT r4:STSCSDSC r5:DCTGTXGG r6:DDGTSSTG
#169 Lv12 T06 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=839p(384c)+9o 423ms
  r0:SDGSTXGD r1:GSGDGSTG r2:DTSDTTSD r3:GGCGSDCT r4:DTSCSDSC r5:SCTGTXGG r6:SDGTSSTG
#170 Lv12 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=911p(384c)+9o 486ms
  r0:SDGTGXGD r1:GSGDTSTG r2:DTSSXTSD r3:GGCSTDCT r4:DTSDCDSC r5:SCTDTXGG r6:SDGTTSTG
#171 Lv12 T08 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=929p(384c)+9o 500ms
  r0:DSXSCCGD r1:GDGTGXGG r2:DTGXXSSD r3:GGCSTDCT r4:DTSDCDSC r5:SCTDTXGG r6:SDGTTSTG
#172 Lv12 T09 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=879p(384c)+9o 650ms
  r0:DSCDXDGD r1:GDCSCCGG r2:DTGTGSSD r3:GCXSTDCT r4:DTSDCDSC r5:SCTDTXGG r6:SDGTTSTG
#173 Lv12 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=871p(384c)+9o 547ms
  r0:TSCTCTGD r1:TGSDXDGG r2:XTGTGSSD r3:GCXSTDCT r4:DTSDCDSC r5:SCTDTXGG r6:SDGTTSTG
#174 Lv12 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=938p(384c)+9o 389ms
  r0:TSCTCDXX r1:TGSDXXGS r2:XTGTGXST r3:GCXSTTCT r4:DTSDCSSC r5:SCTDTXGG r6:SDGTTSTG
#175 Lv12 T12 [combat] reply={"m":0} -> move 0 | tok=846p(384c)+5o 414ms
  r0:TSCTXGDX r1:TGSDTSGS r2:XTGTCSST r3:GCXSCTCT r4:DTSDXSSC r5:SCTDGXGG r6:SDGTCSTG
#176 Lv12 T13 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=880p(384c)+9o 486ms
  r0:TSCXXTGG r1:TGSTDGDX r2:XTGXCSGS r3:GCXSCSST r4:DTSDXTCT r5:SCTDXSSC r6:SDGTCSTG
#177 Lv12 T14 [combat] reply={"m":8} -> move 8 | tok=901p(384c)+5o 497ms
  r0:TSCSDSTG r1:TGSSTTGX r2:XTGGDGDS r3:GCXCCSGT r4:DTSDXTCT r5:SCTDXSSC r6:SDGTCSTG
#178 Lv12 T15 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=847p(384c)+9o 810ms
  r0:TSGGDCTG r1:TSCSTXGX r2:XTSSDXDS r3:GCXCCSGT r4:DTSDXTCT r5:SCTDXGSC r6:SDGTCTTG
#179 Lv12 T16 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=813p(384c)+9o 472ms
  r0:TSSDTCTG r1:TSGDDXGX r2:XTCXTXDS r3:GXSTSSGT r4:DTSGXTCT r5:SCTSXGSC r6:SDGTCTTG
#180 Lv12 T17 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=864p(384c)+9o 416ms
  r0:GDGDTCTG r1:CGGDDXGX r2:SXCXTXDS r3:GSSTSSGT r4:DTSGXTCT r5:SCTSXGSC r6:SDGTCTTG
#181 Lv12 T18 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=829p(384c)+9o 375ms
  r0:DXDDTCTG r1:XTTDDXGX r2:CDGXTXDS r3:GXCTSSGT r4:DTSGXTCT r5:SCTSXGSC r6:SDGTCTTG
#182 Lv12 T19 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=806p(384c)+9o 526ms
  r0:XXDSTCTG r1:XSSDDXGX r2:CDGXTXDS r3:GXCTSSGT r4:DTSGXTCT r5:SCTSXGSC r6:SDGTCTTG
#183 Lv12 T20 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=800p(384c)+9o 470ms
  r0:XGDDSGXD r1:XXTDGDCC r2:CDGXTGTC r3:GXCTTSSG r4:DTSGSCTG r5:SCTSXXDS r6:SDGTCSGT
#184 Lv12 T21 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=802p(384c)+9o 494ms
  r0:XCSSDCXD r1:XXTDSGXC r2:CDGXDSCC r3:GXCTTDTG r4:DTSGTCTG r5:SCTSXXDS r6:SDGTCSGT
#185 Lv12 T22 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=822p(384c)+9o 421ms
  r0:XCSDDGXD r1:XXTSDCXC r2:CDGSGGCC r3:GXCXCSDG r4:DTSGTCTG r5:SCTSXXDS r6:SDGTCSGT
#186 Lv12 T23 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=789p(384c)+9o 472ms
  r0:XCSXSTCD r1:XXTXDTXD r2:CDSSDGXC r3:GXCXCSDG r4:DTSGTCTG r5:SCTSXXDS r6:SDGTCSGT
#187 Lv12 T24 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=832p(384c)+9o 381ms
  r0:CTCXSTCD r1:XCSTDTXD r2:CDDSDGXC r3:GXTXCSDG r4:DTCGTCTG r5:SCTSXXDS r6:SDGTCSGT
#188 Lv12 T25 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=788p(384c)+9o 403ms
  r0:GGTXSTCD r1:XTXTDTXD r2:CDGSDGXC r3:GXSXCSDG r4:DCXGTCTG r5:SCDSXXDS r6:SDGTCSGT
#189 Lv12 T26 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=804p(384c)+9o 407ms
  r0:GSXSSTCD r1:XSCDDTXD r2:CGXXDGXC r3:GDGSCSDG r4:DCSGTCTG r5:SCDSXXDS r6:SDGTCSGT
#190 Lv12 T26 [bounty_draft] reply={"p":2} -> pick 2 | tok=718p(384c)+5o 395ms
#191 Lv13 T01 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=943p(384c)+9o 396ms
  r0:CGGDTGXT r1:DTDCGDTC r2:XXGCGXDT r3:SDTXSDSD r4:XCSCXGCC r5:DGGSSGTT r6:DGTCGCTG
#192 Lv13 T02 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=1058p(384c)+9o 436ms
  r0:CGGCDXDC r1:DTDDCGCX r2:XXGCSTSS r3:SDTCTSGT r4:XCSXTXSC r5:DGGCGSXD r6:DGTCTCTG
#193 Lv13 T03 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=1022p(384c)+9o 474ms
  r0:CGTXDXDS r1:DTGDXCDC r2:XXGCGSCX r3:SDTGXTGT r4:XCSGDXSC r5:DGGXCGXD r6:DGTCTCTG
#194 Lv13 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=1000p(384c)+9o 471ms
  r0:GTGDSXGS r1:CGDGDGSC r2:DTGCTXCX r3:SGTSTSGT r4:XCSTGDSC r5:DGGDDGXD r6:DGTXTCTG
#195 Lv13 T05 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=889p(384c)+9o 418ms
  r0:CSDDSXGS r1:CTGGSGSC r2:DTGCTXCX r3:SGTSTSGT r4:XCSTGDSC r5:DGGDDGXD r6:DGTXTCTG
#196 Lv13 T06 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=895p(384c)+9o 690ms
  r0:CGTGTSGS r1:CSTCDTSC r2:DSDTCXCX r3:STCSDGGT r4:XTGCCSSC r5:DCTCTGXD r6:DGTXSCTG
#197 Lv13 T07 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=886p(384c)+9o 503ms
  r0:CSDTDXTX r1:CGXDTTGC r2:DSTCTXCX r3:STTDDGGT r4:XTDGCSSC r5:DGSGDGXD r6:DGTXSCTG
#198 Lv13 T08 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=923p(384c)+9o 462ms
  r0:CSXCGTTX r1:CGXTTXGC r2:DSTXTXCX r3:STTCDGGT r4:XTDGCSSC r5:DGSGDGXD r6:DGTXSCTG
#199 Lv13 T09 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=837p(384c)+9o 520ms
  r0:CSSDGTTX r1:CGXDTXGC r2:DSGXTXCX r3:STCCDGGT r4:XTDGCSSC r5:DGSGDGXD r6:DGTXSCTG
#200 Lv13 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=843p(384c)+9o 402ms
  r0:CXDSGSCD r1:CGGDGSST r2:DSXDTTGX r3:STGXTGGT r4:XTDGDSSC r5:DGSGDGXD r6:DGTXSCTG
#201 Lv13 T11 [combat] reply={"t":2,"m":4} -> tmove 2 4 | tok=874p(384c)+9o 498ms
  r0:DSGTGSCD r1:GDDSGSST r2:STSDTTGX r3:CTGGTGGT r4:CSSXDSSC r5:DDSGDGXD r6:DXTXSCTG
#202 Lv13 T12 [combat] reply={"t":2,"m":3} -> tmove 2 3 | tok=834p(384c)+9o 496ms
  r0:XCCDCDCD r1:DCSXTGCT r2:GXGTCDSX r3:CCGDCTGT r4:CSSXDSSC r5:DDSGDCGD r6:DXTXSCTG
#203 Lv13 T13 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=834p(384c)+9o 381ms
  r0:XCCDCSCD r1:DCSXGXCT r2:GXGTGDSX r3:CCGCCTGT r4:CSSXTSSC r5:DDSGCCGD r6:DXTXSCTG
#204 Lv13 T14 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=826p(384c)+9o 421ms
  r0:STCGDSCD r1:DCSXGXCT r2:GXGTGDSX r3:CCGCCTGT r4:CSSXTSSC r5:DDSGCCGD r6:DXTXSCTG
#205 Lv13 T14 [bounty_draft] reply={"p":2} -> pick 2 | tok=721p(384c)+5o 395ms
#206 Lv14 T01 [combat] reply={"m":3} -> move 3 | tok=1039p(384c)+5o 388ms
  r0:TGCSXXGC r1:TXGGDDCC r2:XCCXXGDS r3:DXSCGCDT r4:SGCGXCCS r5:GXSCSSCC r6:DTXTDDTS
#207 Lv14 T02 [combat] reply={"m":6} -> move 6 | tok=1034p(384c)+5o 407ms
  r0:TTSXTCGC r1:TGGCTDCC r2:CTSSDGDS r3:DDCGGCDT r4:SCTGXCCS r5:GXSCSSCC r6:DTXTDDTS
#208 Lv14 T03 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=929p(384c)+9o 416ms
  r0:TTSSGDCX r1:TGGXTDSC r2:CTSCTXSS r3:DDCSDSCT r4:SCTGXCDS r5:GXSCSSDC r6:DTXTDDTS
#209 Lv14 T04 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=936p(384c)+9o 478ms
  r0:TTSSCTXS r1:TGGXGDCT r2:CTSCTDST r3:DDCSTXTX r4:SCTGDSCC r5:GXSCXCDC r6:DTXTSSTS
#210 Lv14 T05 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=914p(384c)+9o 404ms
  r0:TTSSCGCS r1:TGGXGTXG r2:CTSCTDCT r3:DDCSTDSC r4:SCTGDXTX r5:GXSCXSDC r6:DTXTSSTS
#211 Lv14 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=899p(384c)+9o 478ms
  r0:TTCTCCDG r1:TGGXTSXS r2:CTSCGGCT r3:DDCSGDSC r4:SCTGXCTX r5:GXSCXSDC r6:DTXTSSTS
#212 Lv14 T07 [combat] reply={"m":0} -> move 0 | tok=850p(384c)+5o 398ms
  r0:XCSTGDTG r1:TGGXCDDS r2:CTSCTSXT r3:DDCSGGCC r4:SCTGGDSX r5:GXSCXCTC r6:DTXTXSDT
#213 Lv14 T08 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=980p(384c)+9o 428ms
  r0:XTTSCSTG r1:TCSTGDDS r2:CTSCDDXT r3:DDCCTSCC r4:SCTSGDSX r5:GXSCXCTC r6:DTXTXSDT
#214 Lv14 T09 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=970p(384c)+9o 468ms
  r0:SGCTSSTG r1:XDGXCDDS r2:CGTTGDXT r3:DGGTDSCC r4:SDTSGDSX r5:GXDCXCTC r6:DTXTXSDT
#215 Lv14 T10 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=1023p(384c)+9o 531ms
  r0:SGCTSXTG r1:XDGXCSDS r2:CGTTGDXT r3:DGGTSSCC r4:SDTSGSSX r5:GXDCXCTC r6:DTXTXSDT
#216 Lv14 T11 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=869p(384c)+9o 481ms
  r0:SCSDXGTG r1:XDCGXDDS r2:CSDDCTXT r3:DGGTSXCC r4:SCTTCSSX r5:GXDXGDTC r6:DTXTXSDT
#217 Lv14 T12 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=898p(384c)+9o 495ms
  r0:SCGTXTGC r1:XDSCDTXG r2:CSCSXGTS r3:DGDSXDDT r4:SCGDCTCC r5:GXTGCDTC r6:DTDDGSDT
#218 Lv14 T13 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=892p(384c)+9o 702ms
  r0:STTSXTDT r1:XCGTDGSD r2:CDSCXDCS r3:DSCSXTGC r4:SGDSCCXG r5:GCGDCDTC r6:TXTGGSDT
#219 Lv14 T14 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=954p(384c)+9o 494ms
  r0:SGSGXTDT r1:XGXGDGSD r2:CDSDGGCS r3:DSSTDTGC r4:SGDTCCXG r5:GCGDCDTC r6:TXTGGSDT
#220 Lv14 T15 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=1043p(384c)+9o 480ms
  r0:SGSDGTDT r1:XGSDGGSD r2:CSXSCGCS r3:DSSTXTGC r4:SGDDCCXG r5:GCGDCDTC r6:TXTGGSDT
#221 Lv14 T16 [combat] reply={"t":2,"m":4} -> tmove 2 4 | tok=930p(384c)+9o 483ms
  r0:SXCSGTDT r1:XGSDGGSD r2:CTTDCGCS r3:DXXTXTGC r4:SGDDCCXG r5:GCGDCDTC r6:TXTGGSDT
#222 Lv14 T17 [combat] reply={"m":9} -> move 9 | tok=944p(384c)+5o 441ms
  r0:SGSSGTDT r1:XXCDGGSD r2:CGSSCGCS r3:DTTSTTGC r4:SGDDCCXG r5:GCGSCDTC r6:TXTGGSDT
#223 Lv14 T18 [combat] reply={"t":2,"m":5} -> tmove 2 5 | tok=941p(384c)+9o 454ms
  r0:SGSSGTDT r1:XXCSGGSD r2:CGSXCGCS r3:DTTDTTGC r4:SGDSCCXG r5:GCGSCDTC r6:TXTGGSDT
#224 Lv14 T19 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=883p(384c)+9o 509ms
  r0:SGSTCTDT r1:XXCSXTGD r2:CGSXXGCS r3:DTTDGTGC r4:SGDSGCXG r5:GCGSTDTC r6:TXTGGSDT
#225 Lv14 T20 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=917p(384c)+9o 510ms
  r0:SGSTCXXT r1:XXDDTSDD r2:CGCTGCGS r3:DTTDXGCC r4:SGDSGCXG r5:GCGSTDTC r6:TXTGGSDT
#226 Lv14 T21 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=790p(384c)+9o 425ms
  r0:SGDDXSSX r1:XXSTTGXT r2:CGDDCXTD r3:DTCTTSDS r4:SGTDXCXG r5:GCDSGDTC r6:TXTSTSDT
#227 Lv14 T22 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=972p(384c)+9o 463ms
  r0:STDGGSSX r1:XGDDXGXT r2:CXSTTXTD r3:DGDDCSDS r4:SGCDXCXG r5:GCDSGDTC r6:TXTSTSDT
#228 Lv14 T22 [bounty_draft] reply={"p":2} -> pick 2 | tok=718p(384c)+5o 384ms
#229 Lv15 T01 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=1102p(384c)+9o 412ms
  r0:DSXCSGXT r1:TXCGXTDX r2:CCGCDSDD r3:STSTTGXD r4:XSTGCGXX r5:SCTDXTGG r6:TXDDCXXS
#230 Lv15 T02 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=1063p(384c)+9o 403ms
  r0:SGDXSGXT r1:DSXCXTDX r2:TXGGDSDD r3:STSTTGXD r4:XSTGCGXX r5:SCTDXTGG r6:TXDDCXXS
#231 Lv15 T03 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=1060p(384c)+9o 492ms
  r0:SGXTCGXT r1:DGDXSTDX r2:TSXCXSDD r3:SXGGDGXD r4:XSSGCGXX r5:SCTDXTGG r6:TXDDCXXS
#232 Lv15 T04 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=1003p(384c)+9o 407ms
  r0:SGGTDDST r1:DGGDCGXX r2:TSCCSTDD r3:SXGGXSDD r4:XSSGDGXX r5:SCTDCGXG r6:TXDDCTGS
#233 Lv15 T05 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=938p(384c)+9o 392ms
  r0:SGCSXDST r1:DGCXDGXX r2:TSXDSTDD r3:SXGDXSDD r4:XSCTGGXX r5:SCTDCGXG r6:TXDGCTGS
#234 Lv15 T06 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=935p(384c)+9o 497ms
  r0:SGCDXDTS r1:DGCCXDST r2:TSXXSGXX r3:SXGSXTDD r4:XSCTGSDD r5:SCTDCGXX r6:TXDGCTXS
#235 Lv15 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=925p(384c)+9o 388ms
  r0:SGSCGDTS r1:DGCDTDST r2:TSCCXGXX r3:SXGSSTDD r4:XSCTGSDD r5:SCTDCGXX r6:TXDGCTXS
#236 Lv15 T08 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=935p(384c)+9o 423ms
  r0:SGSCGSCC r1:DGCDTXCD r2:TSCCGDTS r3:SXGSSTST r4:XSCTGSDD r5:SCTDCGXX r6:TXDGCTXS
#237 Lv15 T09 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=991p(384c)+9o 471ms
  r0:SGSXGDGC r1:DGCCGSCD r2:TSCDTXCS r3:SXGCGDTT r4:XSCTGTDD r5:SCTDCGXX r6:TXDGCTXS
#238 Lv15 T10 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=989p(384c)+9o 404ms
  r0:SGCXGDGC r1:DGCCGSCD r2:TSXDTXCS r3:SXCGGDTT r4:XSSTGTDD r5:SCTDCGXX r6:TXDGCTXS
#239 Lv15 T11 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=1055p(384c)+9o 398ms
  r0:SGDXGDTD r1:DGTCGGXX r2:TSSDTDCG r3:SXXGGSSD r4:XSSTGGXS r5:SCTDCGSX r6:TXDGCTGS
#240 Lv15 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=1000p(384c)+9o 465ms
  r0:GTGCTCXD r1:XCCXCXTX r2:SSTSSDGG r3:DGXCDTCD r4:TSDSXGXS r5:SCCDCGSX r6:TXDGCTGS
#241 Lv15 T13 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=931p(384c)+9o 392ms
  r0:GDSDGCXD r1:XTGXTXTX r2:SSTSSDGG r3:DGXCDTCD r4:TSDSXGXS r5:SCCDCGSX r6:TXDGCTGS
#242 Lv15 T14 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=853p(384c)+9o 436ms
  r0:GSSCGSDG r1:XDSDTCTD r2:STGXSDGG r3:DSTSDTCD r4:TGXCXGXS r5:SSDSDGSX r6:TXDGCTGS
#243 Lv15 T15 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=942p(384c)+9o 477ms
  r0:STDXGSDG r1:STGCTCTD r2:DSXDSDGG r3:STGSDTCD r4:DSTCXGXS r5:TGXDDGSX r6:TXDGCTGS
#244 Lv15 T16 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=915p(384c)+9o 418ms
  r0:DTDXGSDG r1:CTGCTCTD r2:DDXDSDGG r3:CTGSDTCD r4:DSTCXGXS r5:TGXDDGSX r6:TXDGCTGS
#245 Lv15 T17 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=901p(384c)+9o 480ms
  r0:DTXSTTDG r1:CTTSCSTD r2:DDGXGCGG r3:CTXCTTCD r4:DSGSSGXS r5:TGTCXGSX r6:TXXGCTGS
#246 Lv15 T18 [combat] reply={"t":2,"m":4} -> tmove 2 4 | tok=901p(384c)+9o 400ms
  r0:DTXSSDSD r1:CTTSSXTG r2:DDGXGCGG r3:CTXCTTCD r4:DSGSSGXS r5:TGTCXGSX r6:TXXGCTGS
#247 Lv15 T19 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=891p(384c)+9o 374ms
  r0:DTXSSXDT r1:CTTSSXTT r2:DDGXGCGS r3:CTXCTTCD r4:DSGSSGXG r5:TGTCXGXG r6:TXXGCTGD
#248 Lv15 T20 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=1051p(384c)+9o 519ms
  r0:DDSTSXDT r1:CXXSSXTT r2:DDTSGCGS r3:CDGCTTCD r4:DSGSSGXG r5:TGTCXGXG r6:TXXGCTGD
#249 Lv15 T21 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=875p(384c)+9o 497ms
  r0:CDSGTCXT r1:GGXDTCDT r2:XDTCGSTS r3:DXGXCXDD r4:DSGTSXTG r5:TGTCGCGG r6:TXXGTTCD
#250 Lv15 T22 [combat] reply={"m":10} -> move 10 | tok=1049p(384c)+5o 390ms
  r0:XGSGTCXT r1:SDGDTCDT r2:TGTCGSTS r3:CGGXCXDD r4:GSGTSXTG r5:TGTCGCGG r6:TXXGTTCD
#251 Lv15 T23 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=939p(384c)+9o 413ms
  r0:CGXGTCXT r1:XGSDTCDT r2:SCGCGSTS r3:TGTXCXDD r4:CDGTSXTG r5:TSTCGCGG r6:TXXGTTCD
#252 Lv15 T24 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=937p(384c)+9o 498ms
  r0:CGXGTCXT r1:XGSDTCDT r2:SSCCGSTS r3:TSTXCXDD r4:CDGTSXTG r5:TSTCGCGG r6:TXXGTTCD
#253 Lv15 T25 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=942p(384c)+9o 484ms
  r0:CSXGSDXT r1:CTCGSGDX r2:XGXDTGXX r3:TSTXTCDS r4:CDGTGSTD r5:TSTCSXDG r6:TXXGCXCD
#254 Lv15 T26 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=884p(384c)+9o 394ms
  r0:CSXGSDTG r1:CTCGSGDS r2:XGXDTGXX r3:TSTXTCDT r4:CDGTGSTX r5:TSTCSXGX r6:TXXGCXCS
#255 Lv15 T27 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=858p(384c)+9o 405ms
  r0:CSXXDDTT r1:CTXGSGDT r2:XGCGSGXS r3:TSXDTCDG r4:CDGXGSTS r5:TSTCSXGT r6:TXXGCXCS
#256 Lv15 T28 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=828p(384c)+9o 485ms
  r0:CSXCDCCS r1:CTSXTSTT r2:XGXGDGXS r3:TSCDTCDG r4:CDGXGSTS r5:TSTCSXGT r6:TXXGCXCS
#257 Lv15 T29 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=832p(384c)+9o 413ms
  r0:CGSSDCCS r1:CTTXTSTT r2:XTCSDGXS r3:TSSDTCDG r4:CDCGGSTS r5:TSTCSXGT r6:TXXGCXCS
#258 Lv15 T30 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=828p(384c)+9o 412ms
  r0:CGTGGCCS r1:CGSSTSTT r2:XTCDSGXS r3:TSSDTCDG r4:CDCGGSTS r5:TSTCSXGT r6:TXXGCXCS
#259 Lv15 T31 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=837p(384c)+9o 466ms
  r0:CGXSGXCS r1:CGTGGCTT r2:XTCDTGXS r3:TSSDTCDG r4:CDCGGSTS r5:TSTCSXGT r6:TXXGCXCS
#260 Lv15 T32 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=805p(384c)+9o 428ms
  r0:CGSCGXCS r1:CTXSXCTT r2:XTCDTGXS r3:TSSDGCDG r4:CDCGGSTS r5:TSTCSXGT r6:TXXGCXCS
#261 Lv15 T33 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=860p(384c)+9o 474ms
  r0:CGSCGCXD r1:CTXSXDSS r2:XTCDTXCS r3:TSSDXGXG r4:CDCGCGDS r5:TSTCSXTT r6:TXXGSCGS
```

</details>
