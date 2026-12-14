# Game 03 · DEPUTY (Balanced) — DEFEAT @ LV 15

- **Agent:** `DEPUTY` (Balanced persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 15** (`defeat`, Level `15/15`, Stage `3`)
- **Final Hero:** LV `15` | HP `0/210` | SHD `0` | ATK `46` | Mult `2.2x`
- **Final Powers (3/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] TAKE COVER` (T2 cactus, 10g) · `[2] DYNAMITE TOSS` (T2 dynamite, 11g)
- **Bounties Picked (12):** `bandolier_charge`, `iron_sights`, `bandolier_charge`, `bandolier_charge`, `bandolier_charge`, `bandolier_charge`, `bandolier_charge`, `iron_sights`, `iron_sights`, `bandolier_charge`, `saloon_tonic`, `bandolier_charge`
- **Combat Telemetry:** `197` swaps | `56` extra turns | `4607` dmg dealt | `1168` dmg taken
- **LLM Usage & Timing:** `211` decisions (`0` fallbacks) | Prompt `185,010` tok (Cached `81,280` tok, `43.9%`) | Completion `1,607` tok | Total `186,617` tok | `97.29s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 8` — (4,3-4,4) 3X ~18dmg | Dealt 18 dmg |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 1` — (0,3-1,3) 4T +TURN | +1 EXTRA TURN |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 0` — (0,3-1,3) 3G +3gold | (0,3-1,3) 3G +3gold |
| 4 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 50/68hp | `tmove 0 5` — (5,2-6,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; Took 25 dmg |
| 5 | 1 | `combat` | 155/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 20/68hp | `tmove 0 0` — (3,3-3,4) 3D | (3,3-3,4) 3D |
| 6 | 1 | `combat` | 155/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 20/68hp | `tmove 0 1` — (0,2-1,2) 4X ~26dmg +TURN | Dealt 20 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 7 | 1 | `bounty_draft` | 155/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 2 (HP 155->180) |
| 8 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 3` — (2,6-2,7) 3G+3S +3gold | (2,6-2,7) 3G+3S +3gold |
| 9 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 87/87hp | `move 7` — (4,2-4,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; +1 EXTRA TURN |
| 10 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 49/87hp | `move 5` — (1,4-2,4) 4C +TURN | +1 EXTRA TURN |
| 11 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 49/87hp | `tmove 0 2` — (2,1-3,1) 4D +TURN | +1 EXTRA TURN |
| 12 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 49/87hp | `tmove 0 3` — (2,3-3,3) 4C +TURN | +1 EXTRA TURN |
| 13 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 49/87hp | `tmove 0 6` — (3,2-3,3) 5X ~38dmg +TURN | Dealt 38 dmg; +1 EXTRA TURN |
| 14 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 11/87hp | `tmove 0 3` — (3,2-3,3) 3S | (3,2-3,3) 3S |
| 15 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 11/87hp | `tmove 0 0` — (0,3-1,3) 3C | Took 11 dmg |
| 16 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 11/87hp | `tmove 0 3` — (1,3-2,3) 4D +TURN | +1 EXTRA TURN |
| 17 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 11/87hp | `tmove 0 1` — (1,2-2,2) 3X ~20dmg | Dealt 11 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 18 | 2 | `bounty_draft` | 169/180hp 20atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 3 (HP 169->180) |
| 19 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 7` — (5,3-5,4) 3X ~24dmg | Cast SNAP SHOT; Dealt 77 dmg; KO'd DUST DRIFTER; Took 15 dmg |
| 20 | 3 | `combat` | 165/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `move 1` — (2,5-2,6) 3S | (2,5-2,6) 3S |
| 21 | 3 | `combat` | 165/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `move 0` — (0,4-0,5) 3D | (0,4-0,5) 3D |
| 22 | 3 | `combat` | 165/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (1,0-1,1) 3X ~24dmg | Dealt 24 dmg |
| 23 | 3 | `combat` | 165/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 53/77hp | `tmove 1 0` — (1,1-2,1) 3S | (1,1-2,1) 3S |
| 24 | 3 | `combat` | 165/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 53/77hp | `tmove 1 0` — (2,4-3,4) 4X ~35dmg +TURN | Dealt 35 dmg; +1 EXTRA TURN |
| 25 | 3 | `combat` | 165/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 18/77hp | `tmove 1 0` — (0,7-1,7) 3D | (0,7-1,7) 3D |
| 26 | 3 | `combat` | 165/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 18/77hp | `tmove 1 0` — (2,4-2,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 18 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 27 | 3 | `bounty_draft` | 165/180hp 24atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 4 (HP 165->180) |
| 28 | 4 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 2` — (1,5-2,5) 4C +TURN | +1 EXTRA TURN |
| 29 | 4 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 2` — (3,4-3,5) 3X ~26dmg | Dealt 26 dmg; +1 EXTRA TURN |
| 30 | 4 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 72/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (1,1-1,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg |
| 31 | 4 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 16/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (1,5-2,5) 4T +TURN | +1 EXTRA TURN |
| 32 | 4 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 16/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 6` — (5,6-6,6) 3S | Took 12 dmg |
| 33 | 4 | `combat` | 168/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 16/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 2` — (0,5-1,5) 5T +TURN | +1 EXTRA TURN |
| 34 | 4 | `combat` | 168/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 16/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 4` — (2,4-2,5) 3X ~26dmg | Dealt 16 dmg; KO'd CATTLE RUSTLER; Took 11 dmg |
| 35 | 4 | `combat` | 157/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 0` — (0,2-1,2) 3S | Took 11 dmg |
| 36 | 4 | `combat` | 146/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 6` — (2,0-3,0) 3D+3T | (2,0-3,0) 3D+3T |
| 37 | 4 | `combat` | 146/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 7` — (3,5-3,6) 3G +3gold | Took 11 dmg |
| 38 | 4 | `combat` | 135/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 81/81hp | `move 3` — (1,5-1,6) 4S +TURN | +1 EXTRA TURN |
| 39 | 4 | `combat` | 135/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 81/81hp | `move 3` — (2,3-2,4) 3D | Took 11 dmg |
| 40 | 4 | `combat` | 124/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 81/81hp | `move 3` — (2,2-2,3) 3S | (2,2-2,3) 3S |
| 41 | 4 | `combat` | 124/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 81/81hp | `move 2` — (0,4-1,4) 3X ~26dmg | Dealt 26 dmg; Took 30 dmg |
| 42 | 4 | `combat` | 94/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 55/81hp | `tmove 1 4` — (2,4-3,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 55 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 43 | 4 | `bounty_draft` | 94/180hp 26atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 5 (HP 94->139) |
| 44 | 5 | `combat` | 139/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 9` — [target 1] (3,4-4,4) 4X ~41dmg+3S +TURN | Targeted [1] CATTLE RUSTLER; Dealt 41 dmg; +1 EXTRA TURN |
| 45 | 5 | `combat` | 139/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 62/103hp | `tmove 1 0` — (0,3-1,3) 3S | Dealt 34 dmg |
| 46 | 5 | `combat` | 139/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 28/103hp | `tmove 1 0` — (1,1-1,2) 3S | (1,1-1,2) 3S |
| 47 | 5 | `combat` | 139/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 28/103hp | `tmove 1 0` — (0,1-0,2) 3S | Dealt 28 dmg; KO'd CATTLE RUSTLER; Took 18 dmg |
| 48 | 5 | `combat` | 121/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 2` — (2,5-2,6) 3X ~28dmg | Dealt 28 dmg; Took 15 dmg |
| 49 | 5 | `combat` | 106/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 113/141hp | `move 0` — (1,3-1,4) 3T | Took 15 dmg |
| 50 | 5 | `combat` | 91/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 113/141hp | `tmove 0 0` — (1,1-1,2) 3G +3gold | (1,1-1,2) 3G +3gold |
| 51 | 5 | `combat` | 91/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 113/141hp | `tmove 0 0` — (3,0-3,1) 3S | (3,0-3,1) 3S |
| 52 | 5 | `combat` | 91/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 113/141hp | `tmove 0 0` — (3,3-3,4) 3T | (3,3-3,4) 3T |
| 53 | 5 | `combat` | 91/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 113/141hp | `tmove 0 3` — (3,5-4,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg |
| 54 | 5 | `combat` | 91/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 46/141hp | `move 1` — (0,3-1,3) 4D +TURN | +1 EXTRA TURN |
| 55 | 5 | `combat` | 91/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 46/141hp | `tmove 0 5` — (2,1-2,2) 3X ~28dmg | Dealt 28 dmg |
| 56 | 5 | `combat` | 91/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 18/141hp | `move 0` — (0,1-1,1) 3T | Took 15 dmg |
| 57 | 5 | `combat` | 76/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 18/141hp | `move 7` — (2,6-3,6) 3G +3gold | Took 15 dmg |
| 58 | 5 | `combat` | 61/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 18/141hp | `tmove 0 10` — (3,3-4,3) 3S | (3,3-4,3) 3S |
| 59 | 5 | `combat` | 61/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 18/141hp | `move 2` — (1,1-1,2) 3G+3C FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 18 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 60 | 5 | `power_draft` | 61/180hp 28atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Drafted TAKE COVER (T2 cactus) | Drafted TAKE COVER (T2 cactus); Started Lv 6 (HP 61->97) |
| 61 | 6 | `combat` | 97/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 2` — (0,6-1,6) 4C +TURN +4cactus | +1 EXTRA TURN |
| 62 | 6 | `combat` | 97/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 1 5` — [target 1] (3,7-4,7) 3X ~28dmg | Targeted [1] DUST DRIFTER; Dealt 28 dmg |
| 63 | 6 | `combat` | 97/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [0]DUST OUTLAW 113/113hp (3/9) · [1]*DUST DRIFTER 62/90hp | `tmove 1 1` — (2,2-2,3) 3X ~28dmg+3T | Dealt 28 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 34 dmg |
| 64 | 6 | `combat` | 63/180hp 28atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [0]DUST OUTLAW 113/113hp (0/9) · [1]*DUST DRIFTER 34/90hp | `tmove 1 8` — (4,2-4,3) 3G+3T +3gold | +1 EXTRA TURN |
| 65 | 6 | `combat` | 63/180hp 28atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 4/10) | [0]DUST OUTLAW 113/113hp (0/9) · [1]*DUST DRIFTER 34/90hp | `tmove 1 2` — (0,2-1,2) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 34 dmg; KO'd DUST DRIFTER; +1 EXTRA TURN |
| 66 | 6 | `combat` | 63/180hp 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 4/10) | [0]*DUST OUTLAW 113/113hp (0/9) | `tmove 0 3` — (5,3-5,4) 3X ~28dmg+3S | Dealt 28 dmg |
| 67 | 6 | `combat` | 63/180hp 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 4/10) | [0]*DUST OUTLAW 85/113hp (3/9) | `move 3` — (1,3-1,4) 3X ~28dmg | Dealt 28 dmg |
| 68 | 6 | `combat` | 63/180hp 28atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 4/10) | [0]*DUST OUTLAW 57/113hp (3/9) | `tmove 0 4` — (3,6-3,7) 3G +3gold | (3,6-3,7) 3G +3gold |
| 69 | 6 | `combat` | 63/180hp 28atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 4/10) | [0]*DUST OUTLAW 57/113hp (3/9) | `tmove 0 2` — (3,4-4,4) 3C +3cactus | (3,4-4,4) 3C +3cactus |
| 70 | 6 | `combat` | 63/180hp 28atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 7/10) | [0]*DUST OUTLAW 57/113hp (6/9) | `move 10` — (4,3-4,4) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 57 dmg; KO'd DUST OUTLAW; Cleared Lv 6 -> bounty_draft |
| 71 | 6 | `bounty_draft` | 63/180hp 28atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 7/10) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 7 (HP 63->108) |
| 72 | 7 | `combat` | 108/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 1` — (0,2-1,2) 4T +TURN | +1 EXTRA TURN |
| 73 | 7 | `combat` | 108/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 1` — (3,3-3,4) 3T | Dealt 36 dmg; +1 EXTRA TURN |
| 74 | 7 | `combat` | 108/180hp 30atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 3/10) | [0]*RATTLER BANDIT 92/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 6` — (6,3-6,4) 3G+3C FIRE:SNAP_SHOT +3cactus | Cast SNAP SHOT; Dealt 79 dmg; Took 15 dmg |
| 75 | 7 | `combat` | 93/180hp 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10) | [0]*RATTLER BANDIT 13/128hp (0/8) · [1]DUST OUTLAW 118/118hp (4/9) | `tmove 0 7` — (4,3-4,4) 4T +TURN | +1 EXTRA TURN |
| 76 | 7 | `combat` | 93/180hp 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10) | [0]*RATTLER BANDIT 13/128hp (0/8) · [1]DUST OUTLAW 118/118hp (4/9) | `tmove 0 1` — (2,5-2,6) 3D | Took 17 dmg |
| 77 | 7 | `combat` | 76/180hp 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10) | [0]*RATTLER BANDIT 13/128hp (3/8) · [1]DUST OUTLAW 118/118hp (4/9) | `tmove 0 3` — (3,5-4,5) 4S +TURN | Cast SNAP SHOT; Dealt 13 dmg; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 78 | 7 | `combat` | 76/180hp 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10) | [1]*DUST OUTLAW 118/118hp (4/9) | `tmove 1 0` — (1,4-1,5) 3X ~30dmg | Dealt 30 dmg |
| 79 | 7 | `combat` | 76/180hp 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10) | [1]*DUST OUTLAW 88/118hp (7/9) | `tmove 1 3` — (3,5-4,5) 3G +3gold | (3,5-4,5) 3G +3gold |
| 80 | 7 | `combat` | 76/180hp 30atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 6/10) | [1]*DUST OUTLAW 88/118hp (7/9) | `tmove 1 3` — (6,0-6,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 79 dmg |
| 81 | 7 | `combat` | 76/180hp 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10) | [1]*DUST OUTLAW 9/118hp (7/9) | `move 1` — (0,4-1,4) 4C +TURN FIRE:TAKE_COVER | Cast TAKE COVER; Healed 63 HP; +1 EXTRA TURN |
| 82 | 7 | `combat` | 139/180hp +56shd 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | [1]*DUST OUTLAW 9/118hp (7/9) | `tmove 1 0` — (0,5-1,5) 4D +TURN | +1 EXTRA TURN |
| 83 | 7 | `combat` | 139/180hp +56shd 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | [1]*DUST OUTLAW 9/118hp (7/9) | `tmove 1 0` — (1,4-2,4) 3X ~30dmg | Dealt 9 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 84 | 7 | `bounty_draft` | 139/180hp +56shd 30atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 8 (HP 139->180) |
| 85 | 8 | `combat` | 180/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 8` — (4,3-4,4) 3D+3S | Took 17 dmg |
| 86 | 8 | `combat` | 163/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 12` — (5,1-6,1) 4S +TURN | +1 EXTRA TURN |
| 87 | 8 | `combat` | 163/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 5` — (3,1-4,1) 3D+3T | (3,1-4,1) 3D+3T |
| 88 | 8 | `combat` | 163/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 140/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 3` — (2,2-2,3) 4T +TURN | +1 EXTRA TURN |
| 89 | 8 | `combat` | 163/180hp 32atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 140/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 9` — (4,2-4,3) 3X ~32dmg+3C +3cactus | Dealt 32 dmg |
| 90 | 8 | `combat` | 163/180hp 32atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10) | [0]*DYNAMITE KID 108/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 6` — (2,2-3,2) 5S +TURN | +1 EXTRA TURN |
| 91 | 8 | `combat` | 163/180hp 32atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10) | [0]*DYNAMITE KID 108/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 6` — (4,3-4,4) 4T +TURN | Cast SNAP SHOT; Dealt 92 dmg; +1 EXTRA TURN |
| 92 | 8 | `combat` | 163/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*DYNAMITE KID 16/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 2` — (2,6-3,6) 3X ~32dmg | Dealt 16 dmg; KO'd DYNAMITE KID; Took 42 dmg |
| 93 | 8 | `combat` | 121/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [1]*DUST OUTLAW 124/124hp (6/9) | `move 2` — (3,5-3,6) 3S+3C +3cactus | +1 EXTRA TURN |
| 94 | 8 | `combat` | 121/180hp 32atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 9/10) | [1]*DUST OUTLAW 124/124hp (6/9) | `move 5` — (2,2-2,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 92 dmg; Took 16 dmg |
| 95 | 8 | `combat` | 105/180hp 32atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 9/10) | [1]*DUST OUTLAW 32/124hp (6/9) | `tmove 1 9` — (3,5-4,5) 3S | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 96 | 8 | `combat` | 85/180hp 32atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 9/10) | [1]*DUST OUTLAW 32/124hp (3/9) | `tmove 1 0` — (0,1-1,1) 3T | (0,1-1,1) 3T |
| 97 | 8 | `combat` | 85/180hp 32atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 9/10) | [1]*DUST OUTLAW 32/124hp (3/9) | `move 5` — (3,3-4,3) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 69 HP; Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 98 | 8 | `combat` | 154/180hp +41shd 32atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 2/10) | [1]*DUST OUTLAW 32/124hp (0/9) | `move 1` — (0,2-1,2) 4G +TURN +4gold | +1 EXTRA TURN |
| 99 | 8 | `combat` | 154/180hp +41shd 32atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 2/10) | [1]*DUST OUTLAW 32/124hp (0/9) | `tmove 1 3` — (4,2-4,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 32 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 100 | 8 | `bounty_draft` | 154/180hp +41shd 32atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 2/10) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 9 (HP 154->180) |
| 101 | 9 | `combat` | 180/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 5` — (4,6-5,6) 3X ~34dmg | Dealt 34 dmg |
| 102 | 9 | `combat` | 180/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 112/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 2` — (2,1-3,1) 3D+3S | (2,1-3,1) 3D+3S |
| 103 | 9 | `combat` | 180/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 112/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (6/8) | `tmove 0 2` — (3,5-3,6) 3G +3gold | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 104 | 9 | `combat` | 162/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 112/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 1` — (1,3-1,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 107 dmg |
| 105 | 9 | `combat` | 162/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 5/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 1` — (0,2-1,2) 3X ~34dmg | Dealt 5 dmg; KO'd DYNAMITE KID; Took 15 dmg |
| 106 | 9 | `combat` | 147/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10) | [1]*RATTLER BANDIT 140/140hp (0/8) | `move 0` — (1,0-1,1) 3T | (1,0-1,1) 3T |
| 107 | 9 | `combat` | 147/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10) | [1]*RATTLER BANDIT 140/140hp (3/8) | `tmove 1 0` — (1,4-1,5) 3T | (1,4-1,5) 3T |
| 108 | 9 | `combat` | 147/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10) | [1]*RATTLER BANDIT 140/140hp (6/8) | `move 2` — (4,2-5,2) 3D | Took 15 dmg |
| 109 | 9 | `combat` | 132/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10) | [1]*RATTLER BANDIT 140/140hp (6/8) | `tmove 1 0` — (1,0-2,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 107 dmg |
| 110 | 9 | `combat` | 132/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [1]*RATTLER BANDIT 33/140hp (6/8) | `tmove 1 4` — (6,2-6,3) 3X ~34dmg | Dealt 33 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 111 | 9 | `bounty_draft` | 132/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 10 (HP 132->168) |
| 112 | 10 | `combat` | 168/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 1 4` — [target 1] (3,5-4,5) 4T +TURN | Targeted [1] RATTLER BANDIT; +1 EXTRA TURN |
| 113 | 10 | `combat` | 168/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 146/146hp (0/8) | `tmove 1 3` — (5,1-6,1) 3X ~38dmg | Dealt 38 dmg |
| 114 | 10 | `combat` | 168/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 108/146hp (0/8) | `move 1` — (0,2-0,3) 3S | (0,2-0,3) 3S |
| 115 | 10 | `combat` | 168/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 108/146hp (3/8) | `tmove 1 2` — (2,4-3,4) 3X ~38dmg | Dealt 91 dmg |
| 116 | 10 | `combat` | 168/180hp 38atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 17/146hp (6/8) | `tmove 1 2` — (1,3-2,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 17 dmg; KO'd RATTLER BANDIT |
| 117 | 10 | `combat` | 168/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*CANYON BRUTE 219/219hp (3/10) | `move 6` — (5,2-6,2) 3S | (5,2-6,2) 3S |
| 118 | 10 | `combat` | 168/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*CANYON BRUTE 219/219hp (3/10) | `tmove 0 0` — (4,0-4,1) 3T | Took 20 dmg |
| 119 | 10 | `combat` | 148/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*CANYON BRUTE 219/219hp (3/10) | `tmove 0 4` — (4,2-4,3) 3S | (4,2-4,3) 3S |
| 120 | 10 | `combat` | 148/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*CANYON BRUTE 219/219hp (6/10) | `move 7` — (4,4-4,5) 3C +3cactus | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 28 dmg |
| 121 | 10 | `combat` | 120/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [0]*CANYON BRUTE 219/219hp (0/10) | `tmove 0 3` — (2,2-2,3) 3X ~38dmg | Dealt 38 dmg |
| 122 | 10 | `combat` | 120/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [0]*CANYON BRUTE 181/219hp (3/10) | `move 7` — (5,0-5,1) 3C +3cactus | Took 20 dmg |
| 123 | 10 | `combat` | 100/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10) | [0]*CANYON BRUTE 181/219hp (3/10) | `tmove 0 5` — (2,6-2,7) 3D | Took 20 dmg |
| 124 | 10 | `combat` | 80/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10) | [0]*CANYON BRUTE 181/219hp (3/10) | `tmove 0 2` — (1,3-1,4) 4C +TURN FIRE:TAKE_COVER | Cast TAKE COVER; Dealt 46 dmg; Healed 75 HP; +1 EXTRA TURN |
| 125 | 10 | `combat` | 155/180hp +67shd 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10) | [0]*CANYON BRUTE 135/219hp (3/10) | `tmove 0 2` — (2,3-3,3) 4D+3G +TURN +3gold | Cast SNAP SHOT; Dealt 135 dmg; KO'd CANYON BRUTE; Cleared Lv 10 -> power_draft |
| 126 | 10 | `power_draft` | 155/180hp +67shd 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | (wave cleared) | `pick 1` — Drafted DYNAMITE TOSS (T2 dynamite) | Drafted DYNAMITE TOSS (T2 dynamite); Started Lv 11 (HP 155->180) |
| 127 | 11 | `combat` | 180/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]DYNAMITE TOSS(T2 0/11) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 7` — (5,3-5,4) 4X ~55dmg +TURN | Dealt 55 dmg; +1 EXTRA TURN |
| 128 | 11 | `combat` | 180/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]DYNAMITE TOSS(T2 0/11) | [0]*BOUNTY HUNTER 133/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 4` — (4,2-5,2) 3D +3dynamite | (4,2-5,2) 3D +3dynamite |
| 129 | 11 | `combat` | 180/180hp 38atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10), [2]DYNAMITE TOSS(T2 3/11) | [0]*BOUNTY HUNTER 133/188hp (0/9,3/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 3` — (3,3-3,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 119 dmg; Took 30 dmg |
| 130 | 11 | `combat` | 150/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]DYNAMITE TOSS(T2 3/11) | [0]*BOUNTY HUNTER 14/188hp (3/9,6/9) · [1]DUST OUTLAW 140/140hp (6/9) | `tmove 0 2` — (1,6-1,7) 3D +3dynamite | Enemy cast BOUNTY HUNTER: TONIC SWIG; Enemy healed 28 HP |
| 131 | 11 | `combat` | 150/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]DYNAMITE TOSS(T2 6/11) | [0]*BOUNTY HUNTER 42/188hp (3/9,0/9) · [1]DUST OUTLAW 140/140hp (6/9) | `tmove 0 2` — (0,5-1,5) 4S +TURN | +1 EXTRA TURN |
| 132 | 11 | `combat` | 150/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]DYNAMITE TOSS(T2 6/11) | [0]*BOUNTY HUNTER 42/188hp (3/9,0/9) · [1]DUST OUTLAW 140/140hp (6/9) | `tmove 0 6` — (5,5-6,5) 4C +TURN +4cactus | +1 EXTRA TURN |
| 133 | 11 | `combat` | 150/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10), [2]DYNAMITE TOSS(T2 6/11) | [0]*BOUNTY HUNTER 42/188hp (3/9,0/9) · [1]DUST OUTLAW 140/140hp (6/9) | `tmove 0 3` — (3,5-3,6) 3X ~38dmg | Dealt 38 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 134 | 11 | `combat` | 130/180hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10), [2]DYNAMITE TOSS(T2 6/11) | [0]*BOUNTY HUNTER 4/188hp (6/9,7/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 6` — (4,6-4,7) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 50 HP; Blocked 19 dmg |
| 135 | 11 | `combat` | 180/180hp +48shd 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]DYNAMITE TOSS(T2 6/11) | [0]*BOUNTY HUNTER 4/188hp (6/9,7/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 2` — (2,3-3,3) 3X ~38dmg | Dealt 4 dmg; KO'd BOUNTY HUNTER |
| 136 | 11 | `combat` | 180/180hp +48shd 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]DYNAMITE TOSS(T2 6/11) | [1]*DUST OUTLAW 140/140hp (8/9) | `tmove 1 4` — (3,7-4,7) 3X ~38dmg | Dealt 38 dmg; +1 EXTRA TURN |
| 137 | 11 | `combat` | 180/180hp +48shd 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]DYNAMITE TOSS(T2 6/11) | [1]*DUST OUTLAW 102/140hp (8/9) | `tmove 1 0` — (1,5-2,5) 3D +3dynamite | Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 138 | 11 | `combat` | 180/180hp +28shd 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]DYNAMITE TOSS(T2 9/11) | [1]*DUST OUTLAW 102/140hp (0/9) | `move 7` — (5,4-6,4) 3C +3cactus | (5,4-6,4) 3C +3cactus |
| 139 | 11 | `combat` | 180/180hp +28shd 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]DYNAMITE TOSS(T2 9/11) | [1]*DUST OUTLAW 102/140hp (6/9) | `tmove 1 0` — (1,1-2,1) 3G+3S +3gold | Dealt 53 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 16 dmg (28 blocked) |
| 140 | 11 | `combat` | 164/180hp 38atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10), [2]DYNAMITE TOSS(T2 9/11) | [1]*DUST OUTLAW 49/140hp (0/9) | `tmove 1 5` — (3,4-4,4) 3G FIRE:SNAP_SHOT | Dealt 49 dmg; KO'd DUST OUTLAW; Cleared Lv 11 -> bounty_draft |
| 141 | 11 | `bounty_draft` | 164/180hp 38atk · [0]SNAP SHOT(T1 6/6), [1]TAKE COVER(T2 3/10), [2]DYNAMITE TOSS(T2 9/11) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 12 (HP 164->180) |
| 142 | 12 | `combat` | 180/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]DYNAMITE TOSS(T2 0/11) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `tmove 1 6` — [target 1] (4,0-4,1) 4S +TURN | Targeted [1] DYNAMITE KID; +1 EXTRA TURN |
| 143 | 12 | `combat` | 180/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]DYNAMITE TOSS(T2 0/11) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 165/165hp (0/8) | `tmove 1 3` — (2,4-2,5) 3X ~42dmg | Dealt 42 dmg; Took 20 dmg |
| 144 | 12 | `combat` | 160/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]DYNAMITE TOSS(T2 0/11) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 123/165hp (0/8) | `move 6` — (4,0-4,1) 3D +3dynamite | Dealt 50 dmg; Took 20 dmg |
| 145 | 12 | `combat` | 140/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]DYNAMITE TOSS(T2 6/11) | [0]CANYON BRUTE 237/237hp (6/10) · [1]*DYNAMITE KID 73/165hp (4/8) | `tmove 1 4` — (2,0-2,1) 3D+3S +3dynamite | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 28 dmg |
| 146 | 12 | `combat` | 112/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]DYNAMITE TOSS(T2 7/11) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 73/165hp (4/8) | `tmove 1 4` — (5,3-5,4) 3D +3dynamite | Cast DYNAMITE TOSS; Dealt 73 dmg; KO'd DYNAMITE KID; Took 21 dmg |
| 147 | 12 | `combat` | 91/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]DYNAMITE TOSS(T2 2/11) | [0]*CANYON BRUTE 237/237hp (0/10) | `move 2` — (2,0-2,1) 3G+3T +3gold | (2,0-2,1) 3G+3T +3gold |
| 148 | 12 | `combat` | 91/180hp 42atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10), [2]DYNAMITE TOSS(T2 2/11) | [0]*CANYON BRUTE 237/237hp (3/10) | `move 1` — (0,6-0,7) 3C +3cactus | (0,6-0,7) 3C +3cactus |
| 149 | 12 | `combat` | 91/180hp 42atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 6/10), [2]DYNAMITE TOSS(T2 2/11) | [0]*CANYON BRUTE 237/237hp (3/10) | `tmove 0 3` — (5,4-6,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 132 dmg |
| 150 | 12 | `combat` | 91/180hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10), [2]DYNAMITE TOSS(T2 2/11) | [0]*CANYON BRUTE 105/237hp (3/10) | `move 10` — (2,6-2,7) 5C +TURN FIRE:TAKE_COVER | Cast TAKE COVER; Healed 75 HP; +1 EXTRA TURN |
| 151 | 12 | `combat` | 166/180hp +67shd 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10), [2]DYNAMITE TOSS(T2 2/11) | [0]*CANYON BRUTE 105/237hp (3/10) | `tmove 0 3` — (6,0-6,1) 3X ~42dmg | Dealt 42 dmg |
| 152 | 12 | `combat` | 166/180hp +67shd 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10), [2]DYNAMITE TOSS(T2 2/11) | [0]*CANYON BRUTE 63/237hp (3/10) | `tmove 0 0` — (0,7-1,7) 3X ~42dmg | Dealt 42 dmg |
| 153 | 12 | `combat` | 166/180hp +67shd 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10), [2]DYNAMITE TOSS(T2 2/11) | [0]*CANYON BRUTE 21/237hp (3/10) | `tmove 0 9` — (4,6-4,7) 3D +3dynamite | Blocked 21 dmg |
| 154 | 12 | `combat` | 166/180hp +46shd 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10), [2]DYNAMITE TOSS(T2 5/11) | [0]*CANYON BRUTE 21/237hp (3/10) | `tmove 0 2` — (1,5-2,5) 5G +TURN +5gold | +1 EXTRA TURN |
| 155 | 12 | `combat` | 166/180hp +46shd 42atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 1/10), [2]DYNAMITE TOSS(T2 5/11) | [0]*CANYON BRUTE 21/237hp (3/10) | `tmove 0 4` — (2,7-3,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 21 dmg; KO'd CANYON BRUTE; Cleared Lv 12 -> bounty_draft |
| 156 | 12 | `bounty_draft` | 166/180hp +46shd 42atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 1/10), [2]DYNAMITE TOSS(T2 5/11) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 13 (HP 166->180) |
| 157 | 13 | `combat` | 180/180hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]DYNAMITE TOSS(T2 0/11) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 1` — (0,3-1,3) 3X ~44dmg | Dealt 44 dmg; Took 19 dmg |
| 158 | 13 | `combat` | 161/180hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]DYNAMITE TOSS(T2 0/11) | [0]*BOUNTY HUNTER 159/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 2` — (1,2-1,3) 4X ~64dmg +TURN | Dealt 64 dmg; +1 EXTRA TURN |
| 159 | 13 | `combat` | 161/180hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]DYNAMITE TOSS(T2 0/11) | [0]*BOUNTY HUNTER 95/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 8` — (3,6-4,6) 3S | Took 46 dmg |
| 160 | 13 | `combat` | 115/180hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]DYNAMITE TOSS(T2 0/11) | [0]*BOUNTY HUNTER 95/203hp (3/9,3/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 8` — (4,5-5,5) 3D +3dynamite | (4,5-5,5) 3D +3dynamite |
| 161 | 13 | `combat` | 115/180hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]DYNAMITE TOSS(T2 3/11) | [0]*BOUNTY HUNTER 95/203hp (3/9,3/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 5` — (2,5-3,5) 4G+3C +TURN +4gold +3cactus | +1 EXTRA TURN |
| 162 | 13 | `combat` | 115/180hp 44atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 6/10), [2]DYNAMITE TOSS(T2 3/11) | [0]*BOUNTY HUNTER 95/203hp (3/9,3/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 6` — (2,5-3,5) 5S +TURN | +1 EXTRA TURN |
| 163 | 13 | `combat` | 115/180hp 44atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 6/10), [2]DYNAMITE TOSS(T2 3/11) | [0]*BOUNTY HUNTER 95/203hp (3/9,3/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 11` — (5,7-6,7) 3X ~44dmg | Dealt 44 dmg |
| 164 | 13 | `combat` | 115/180hp 44atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 6/10), [2]DYNAMITE TOSS(T2 3/11) | [0]*BOUNTY HUNTER 51/203hp (6/9,3/9) · [1]RATTLER BANDIT 164/164hp (5/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 4` — (2,2-3,2) 5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 51 dmg; KO'd BOUNTY HUNTER; +1 EXTRA TURN |
| 165 | 13 | `combat` | 115/180hp 44atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 6/10), [2]DYNAMITE TOSS(T2 6/11) | [1]*RATTLER BANDIT 164/164hp (5/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 5` — (1,2-2,2) 3S+3T | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 166 | 13 | `combat` | 97/180hp 44atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 6/10), [2]DYNAMITE TOSS(T2 6/11) | [1]*RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 2` — (2,1-3,1) 3C +3cactus | (2,1-3,1) 3C +3cactus |
| 167 | 13 | `combat` | 97/180hp 44atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 9/10), [2]DYNAMITE TOSS(T2 6/11) | [1]*RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 1 0` — (0,1-0,2) 3X ~44dmg | Dealt 44 dmg |
| 168 | 13 | `combat` | 97/180hp 44atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 9/10), [2]DYNAMITE TOSS(T2 6/11) | [1]*RATTLER BANDIT 120/164hp (6/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 1 4` — (6,0-6,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 120 dmg; KO'd RATTLER BANDIT; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 38 dmg |
| 169 | 13 | `combat` | 59/180hp 44atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 9/10), [2]DYNAMITE TOSS(T2 6/11) | [2]*DUST OUTLAW 151/151hp (0/9) | `tmove 2 4` — (2,4-2,5) 3D +3dynamite | (2,4-2,5) 3D +3dynamite |
| 170 | 13 | `combat` | 59/180hp 44atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 9/10), [2]DYNAMITE TOSS(T2 9/11) | [2]*DUST OUTLAW 151/151hp (0/9) | `move 8` — (4,6-5,6) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT, TAKE COVER, DYNAMITE TOSS; Dealt 151 dmg; Healed 81 HP; KO'd DUST OUTLAW; Cleared Lv 13 -> bounty_draft |
| 171 | 13 | `bounty_draft` | 140/180hp +72shd 44atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 2/10), [2]DYNAMITE TOSS(T2 1/11) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 14 (HP 140->210) |
| 172 | 14 | `combat` | 210/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]DYNAMITE TOSS(T2 0/11) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 10` — (4,2-5,2) 4T +TURN | +1 EXTRA TURN |
| 173 | 14 | `combat` | 210/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]DYNAMITE TOSS(T2 0/11) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 5` — (2,2-3,2) 3X ~44dmg | Dealt 44 dmg; Took 22 dmg |
| 174 | 14 | `combat` | 188/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]DYNAMITE TOSS(T2 0/11) | [0]*CANYON BRUTE 211/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 5` — (1,6-1,7) 4S +TURN | +1 EXTRA TURN |
| 175 | 14 | `combat` | 188/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]DYNAMITE TOSS(T2 0/11) | [0]*CANYON BRUTE 211/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 4` — (1,5-1,6) 4C +TURN +4cactus | +1 EXTRA TURN |
| 176 | 14 | `combat` | 188/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]DYNAMITE TOSS(T2 3/11) | [0]*CANYON BRUTE 211/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 0 3` — (1,4-2,4) 3X ~44dmg | Dealt 44 dmg |
| 177 | 14 | `combat` | 188/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]DYNAMITE TOSS(T2 3/11) | [0]*CANYON BRUTE 167/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (3/8) | `move 6` — (5,3-6,3) 4S +TURN | Dealt 53 dmg; +1 EXTRA TURN |
| 178 | 14 | `combat` | 188/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]DYNAMITE TOSS(T2 3/11) | [0]*CANYON BRUTE 114/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 0 4` — (2,4-2,5) 3C +3cactus | (2,4-2,5) 3C +3cactus |
| 179 | 14 | `combat` | 188/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10), [2]DYNAMITE TOSS(T2 6/11) | [0]*CANYON BRUTE 114/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (6/8) | `move 4` — (4,4-4,5) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 22 HP; Enemy cast DYNAMITE KID: TNT TOSS; Blocked 25 dmg |
| 180 | 14 | `combat` | 210/210hp +47shd 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]DYNAMITE TOSS(T2 6/11) | [0]*CANYON BRUTE 114/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (6/9,3/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 0 5` — (2,3-3,3) 3X ~44dmg+3T | Dealt 44 dmg; Enemy cast BOUNTY HUNTER: TONIC SWIG, DYNAMITE KID: TNT TOSS; Took 66 dmg (47 blocked) |
| 181 | 14 | `combat` | 144/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]DYNAMITE TOSS(T2 6/11) | [0]*CANYON BRUTE 70/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (6/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 0 6` — (3,3-3,4) 3D +3dynamite | Enemy cast BOUNTY HUNTER: SNIPE; Took 26 dmg |
| 182 | 14 | `combat` | 118/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]DYNAMITE TOSS(T2 9/11) | [0]*CANYON BRUTE 70/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 0 6` — (3,1-4,1) 3D FIRE:DYNAMITE_TOSS | Cast DYNAMITE TOSS; Dealt 114 dmg; KO'd CANYON BRUTE; Took 22 dmg |
| 183 | 14 | `combat` | 96/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]DYNAMITE TOSS(T2 1/11) | [1]*BOUNTY HUNTER 166/210hp (0/9,4/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 1 5` — (0,6-1,6) 4X ~64dmg +TURN | Dealt 64 dmg; +1 EXTRA TURN |
| 184 | 14 | `combat` | 96/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]DYNAMITE TOSS(T2 1/11) | [1]*BOUNTY HUNTER 102/210hp (0/9,4/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 1 7` — (2,6-2,7) 5T +TURN | Dealt 53 dmg; +1 EXTRA TURN |
| 185 | 14 | `combat` | 96/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]DYNAMITE TOSS(T2 1/11) | [1]*BOUNTY HUNTER 49/210hp (0/9,4/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 1 1` — (1,2-1,3) 3D +3dynamite | (1,2-1,3) 3D +3dynamite |
| 186 | 14 | `combat` | 96/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]DYNAMITE TOSS(T2 4/11) | [1]*BOUNTY HUNTER 49/210hp (0/9,7/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 1 0` — (0,2-1,2) 3T | (0,2-1,2) 3T |
| 187 | 14 | `combat` | 96/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]DYNAMITE TOSS(T2 4/11) | [1]*BOUNTY HUNTER 49/210hp (0/9,7/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 1 3` — (5,5-6,5) 3C +3cactus | (5,5-6,5) 3C +3cactus |
| 188 | 14 | `combat` | 96/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10), [2]DYNAMITE TOSS(T2 4/11) | [1]*BOUNTY HUNTER 49/210hp (0/9,7/9) · [2]DYNAMITE KID 177/177hp (6/8) | `tmove 1 1` — (2,5-2,6) 3S+3C +3cactus | Enemy cast DYNAMITE KID: TNT TOSS; Took 25 dmg |
| 189 | 14 | `combat` | 71/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10), [2]DYNAMITE TOSS(T2 4/11) | [1]*BOUNTY HUNTER 49/210hp (0/9,7/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 1 0` — (0,2-1,2) 3G +3gold | (0,2-1,2) 3G +3gold |
| 190 | 14 | `combat` | 71/210hp 44atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 9/10), [2]DYNAMITE TOSS(T2 4/11) | [1]*BOUNTY HUNTER 49/210hp (0/9,7/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 1 0` — (0,6-0,7) 3T | Took 26 dmg |
| 191 | 14 | `combat` | 45/210hp 44atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 9/10), [2]DYNAMITE TOSS(T2 4/11) | [1]*BOUNTY HUNTER 49/210hp (0/9,7/9) · [2]DYNAMITE KID 177/177hp (3/8) | `tmove 1 7` — (4,3-4,4) 5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT, TAKE COVER; Dealt 49 dmg; Healed 95 HP; KO'd BOUNTY HUNTER; +1 EXTRA TURN |
| 192 | 14 | `combat` | 140/210hp +72shd 44atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 2/10), [2]DYNAMITE TOSS(T2 4/11) | [2]*DYNAMITE KID 177/177hp (3/8) | `move 3` — (1,5-1,6) 3X ~44dmg | Dealt 44 dmg |
| 193 | 14 | `combat` | 140/210hp +72shd 44atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 2/10), [2]DYNAMITE TOSS(T2 4/11) | [2]*DYNAMITE KID 133/177hp (3/8) | `tmove 2 4` — (3,0-4,0) 3D +3dynamite | (3,0-4,0) 3D +3dynamite |
| 194 | 14 | `combat` | 140/210hp +72shd 44atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 2/10), [2]DYNAMITE TOSS(T2 7/11) | [2]*DYNAMITE KID 133/177hp (3/8) | `tmove 2 1` — (2,7-3,7) 3S | Blocked 21 dmg |
| 195 | 14 | `combat` | 140/210hp +51shd 44atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 5/10), [2]DYNAMITE TOSS(T2 7/11) | [2]*DYNAMITE KID 133/177hp (3/8) | `tmove 2 0` — (0,5-1,5) 3S | (0,5-1,5) 3S |
| 196 | 14 | `combat` | 140/210hp +51shd 44atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 8/10), [2]DYNAMITE TOSS(T2 7/11) | [2]*DYNAMITE KID 133/177hp (3/8) | `tmove 2 2` — (5,4-6,4) 4X ~64dmg +TURN | Dealt 64 dmg; +1 EXTRA TURN |
| 197 | 14 | `combat` | 140/210hp +51shd 44atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 8/10), [2]DYNAMITE TOSS(T2 7/11) | [2]*DYNAMITE KID 69/177hp (3/8) | `tmove 2 2` — (3,6-4,6) 3X ~44dmg | Dealt 44 dmg; Blocked 21 dmg |
| 198 | 14 | `combat` | 140/210hp +30shd 44atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 8/10), [2]DYNAMITE TOSS(T2 7/11) | [2]*DYNAMITE KID 25/177hp (3/8) | `tmove 2 0` — (0,6-0,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 25 dmg; KO'd DYNAMITE KID; Cleared Lv 14 -> bounty_draft |
| 199 | 14 | `bounty_draft` | 140/210hp +30shd 44atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 8/10), [2]DYNAMITE TOSS(T2 7/11) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 15 (HP 140->193) |
| 200 | 15 | `combat` | 193/210hp 46atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]DYNAMITE TOSS(T2 0/11) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 7` — (3,6-3,7) 5S +TURN | +1 EXTRA TURN |
| 201 | 15 | `combat` | 193/210hp 46atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]DYNAMITE TOSS(T2 0/11) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 3` — [target 1] (2,6-3,6) 3D +3dynamite | Targeted [1] DYNAMITE KID; Took 23 dmg |
| 202 | 15 | `combat` | 170/210hp 46atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]DYNAMITE TOSS(T2 3/11) | [0]EL DIABLO - BANDIT BOSS 506/506hp (4/9,0/10) · [1]*DYNAMITE KID 183/183hp (4/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 2` — (1,3-1,4) 3D +3dynamite | Dealt 64 dmg; +1 EXTRA TURN |
| 203 | 15 | `combat` | 170/210hp 46atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]DYNAMITE TOSS(T2 9/11) | [0]EL DIABLO - BANDIT BOSS 506/506hp (4/9,0/10) · [1]*DYNAMITE KID 119/183hp (4/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 8` — (2,3-2,4) 4T +TURN | +1 EXTRA TURN |
| 204 | 15 | `combat` | 170/210hp 46atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]DYNAMITE TOSS(T2 9/11) | [0]EL DIABLO - BANDIT BOSS 506/506hp (4/9,0/10) · [1]*DYNAMITE KID 119/183hp (4/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 4` — (1,4-1,5) 3X ~46dmg | Dealt 46 dmg; Took 23 dmg |
| 205 | 15 | `combat` | 147/210hp 46atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]DYNAMITE TOSS(T2 9/11) | [0]EL DIABLO - BANDIT BOSS 506/506hp (4/9,0/10) · [1]*DYNAMITE KID 73/183hp (4/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 1` — (1,5-1,6) 3X ~46dmg | Dealt 46 dmg |
| 206 | 15 | `combat` | 147/210hp 46atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10), [2]DYNAMITE TOSS(T2 9/11) | [0]EL DIABLO - BANDIT BOSS 506/506hp (4/9,3/10) · [1]*DYNAMITE KID 27/183hp (4/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 4` — (1,7-2,7) 3D FIRE:DYNAMITE_TOSS | Cast SNAP SHOT, DYNAMITE TOSS; Dealt 391 dmg; KO'd DYNAMITE KID; Took 57 dmg |
| 207 | 15 | `combat` | 90/210hp 46atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]DYNAMITE TOSS(T2 1/11) | [0]*EL DIABLO - BANDIT BOSS 142/506hp (7/9,3/10) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 0 2` — (2,6-2,7) 3X ~46dmg | Dealt 46 dmg; Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY; Took 34 dmg |
| 208 | 15 | `combat` | 56/210hp 46atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]DYNAMITE TOSS(T2 1/11) | [0]*EL DIABLO - BANDIT BOSS 96/506hp (0/9,6/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 0 5` — (3,5-3,6) 4T +TURN | +1 EXTRA TURN |
| 209 | 15 | `combat` | 56/210hp 46atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]DYNAMITE TOSS(T2 1/11) | [0]*EL DIABLO - BANDIT BOSS 96/506hp (0/9,6/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 0 5` — (3,5-4,5) 4T +TURN | +1 EXTRA TURN |
| 210 | 15 | `combat` | 56/210hp 46atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]DYNAMITE TOSS(T2 1/11) | [0]*EL DIABLO - BANDIT BOSS 96/506hp (0/9,6/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 0 0` — (0,5-1,5) 3D +3dynamite | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 211 | 15 | `combat` | 38/210hp 46atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10), [2]DYNAMITE TOSS(T2 4/11) | [0]*EL DIABLO - BANDIT BOSS 96/506hp (0/9,9/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 0 4` — (4,3-4,4) 3C +3cactus | Enemy cast EL DIABLO - BANDIT BOSS: DIABLO CURSE; Took 38 dmg; Enemy healed 32 HP; Defeated on Lv 15 |

<details>
<summary>Board States & Raw JSON Replies by Turn (211 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":8} -> move 8 | tok=873p(384c)+5o 438ms
  r0:DGCDCCSC r1:GCDSCXXG r2:GTCDDSXS r3:SGTXSCDS r4:SSDGXTDX r5:DDTXDXTG r6:TGCDTTCS
#002 Lv01 T02 [combat] reply={"m":1} -> move 1 | tok=816p(384c)+5o 485ms
  r0:SGTGTTSC r1:SDTTCXXG r2:GCCXDSXS r3:TTCDSCDS r4:SGTSGTDX r5:DDTTDXTG r6:TGCSTTCS
#003 Lv01 T03 [combat] reply={"m":0} -> move 0 | tok=803p(384c)+5o 416ms
  r0:SGGCTCSC r1:SDTGCXXG r2:GCCXDSXS r3:TTCDSCDS r4:SGTSGTDX r5:DDTTDXTG r6:TGCSTTCS
#004 Lv01 T04 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=781p(384c)+9o 467ms
  r0:SCSXXGSC r1:TXSXSCXG r2:TCDDTXXS r3:DGGXDSDS r4:XXGDSCDX r5:DTSSGTTG r6:TGGSDXCS
#005 Lv01 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=785p(384c)+9o 396ms
  r0:DSTGXGSC r1:SXTSSCXG r2:TCCGTXXS r3:TXSTDSDS r4:DGGDSCDX r5:DTDDGTTG r6:TGDSDXCS
#006 Lv01 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=786p(384c)+9o 525ms
  r0:DXTXXGSC r1:SSXGSCXG r2:TXGTTXXS r3:TCCTTSDS r4:DXSGSCDX r5:DTDSGTTG r6:TGDSDXCS
#007 Lv01 T06 [bounty_draft] reply={"p":1} -> pick 1 | tok=663p(384c)+5o 450ms
#008 Lv02 T01 [combat] reply={"m":3} -> move 3 | tok=843p(384c)+5o 396ms
  r0:DTSDDCTX r1:GSXCXDCG r2:XDGSCSGS r3:DCGDCXSG r4:GTSGTSSD r5:DSSDTCXG r6:XSCXSDTG
#009 Lv02 T02 [combat] reply={"m":7} -> move 7 | tok=805p(384c)+5o 491ms
  r0:DTDTTCSS r1:GSGCXCGS r2:XDTSCSCD r3:DCSDCXTX r4:GTXGTSCD r5:DSGDTCXG r6:XCGXSDTG
#010 Lv02 T03 [combat] reply={"m":5} -> move 5 | tok=901p(384c)+5o 404ms
  r0:DGXCSCSS r1:GSCCXCGS r2:XDCSCSCD r3:DCDDCXTX r4:GTGXTSCD r5:DSTDTCXG r6:XCSXSDTG
#011 Lv02 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=765p(384c)+9o 396ms
  r0:DGSXXCDS r1:GSXCSCGS r2:XDCSXSCD r3:DCDDCXTX r4:GTGXTSCD r5:DSTDTCXG r6:XCSXSDTG
#012 Lv02 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=787p(384c)+9o 421ms
  r0:SGTDXCDS r1:DGSXSCGS r2:GSXCXSCD r3:XCCSCXTX r4:GTGXTSCD r5:DSTDTCXG r6:XCSXSDTG
#013 Lv02 T06 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=872p(384c)+9o 474ms
  r0:STTXSCDS r1:DGTDXCGS r2:GGSXSSCD r3:XSXSXXTX r4:GTGXTSCD r5:DSTDTCXG r6:XCSXSDTG
#014 Lv02 T07 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=759p(384c)+9o 399ms
  r0:STTSTTDS r1:DGTCSCGS r2:GGSCXCCD r3:XSSXSSTX r4:GTGDTSCD r5:DSTDTCXG r6:XCSXSDTG
#015 Lv02 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=740p(384c)+9o 387ms
  r0:STTCSCSS r1:DGTSXGDS r2:GGSCTSGD r3:XSXCSDCX r4:GTGDXCTD r5:DSTDTTSG r6:XCSXSDXG
#016 Lv02 T09 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=834p(384c)+9o 395ms
  r0:TCTCSCSS r1:XDDXDGDS r2:GTTDXSGD r3:SGTCTDCX r4:DTGDXCTD r5:DSTDTTSG r6:XCSXSDXG
#017 Lv02 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=787p(384c)+9o 402ms
  r0:TGGTGCSS r1:XCXCSGDS r2:GTGXXSGD r3:SGCCTDCX r4:DTGDXCTD r5:DSTDTTSG r6:XCSXSDXG
#018 Lv02 T10 [bounty_draft] reply={"p":2} -> pick 2 | tok=656p(384c)+5o 406ms
#019 Lv03 T01 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=826p(512c)+9o 418ms
  r0:XDTDGDSD r1:SGGDGSDG r2:XGXCCSTS r3:DCTTCGGD r4:TGTCDGTD r5:TDDXSXXS r6:GXTXCDST
#020 Lv03 T02 [combat] reply={"m":1} -> move 1 | tok=821p(384c)+5o 463ms
  r0:GSDDXTSD r1:XGXDGCGG r2:STSGTXSS r3:XDCSTSDD r4:DGDCSSTD r5:TGXDTGTS r6:TCSDCDST
#021 Lv03 T03 [combat] reply={"m":0} -> move 0 | tok=819p(384c)+5o 372ms
  r0:GSDDXDSG r1:XGXDGTSD r2:STSGTXGG r3:XDCSTTXS r4:DGDCSCTD r5:TGXDTGTS r6:TCSDCDST
#022 Lv03 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=808p(384c)+9o 421ms
  r0:GSDDCXSG r1:XGXXGTSD r2:STSCTXGG r3:XDCDTTXS r4:DGCDSCTD r5:TGXGTGTS r6:TCSSCDST
#023 Lv03 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=820p(384c)+9o 443ms
  r0:XTDCCXSG r1:GSDSGTSD r2:STSGTXGG r3:XDCXTTXS r4:DGCCSCTD r5:TGXGTGTS r6:TCSSCDST
#024 Lv03 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=771p(384c)+9o 464ms
  r0:SXSCCGSG r1:XTDSGTSD r2:GTDGXCGG r3:XDCXTXXS r4:DGCCSCTD r5:TGXGTGTS r6:TCSSCDST
#025 Lv03 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=765p(384c)+9o 497ms
  r0:SXSTTDDG r1:XTDCCGSD r2:GTDSGTSG r3:XDCGTCGS r4:DGCCSCTD r5:TGXGTGTS r6:TCSSCDST
#026 Lv03 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=752p(384c)+9o 486ms
  r0:SXSTTGDX r1:XTDCCGXS r2:GTDSGTSS r3:XDCGTCCX r4:DGCCSCTD r5:TGXGTGTS r6:TCSSCDST
#027 Lv03 T08 [bounty_draft] reply={"p":1} -> pick 1 | tok=661p(384c)+5o 388ms
#028 Lv04 T01 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=870p(512c)+9o 428ms
  r0:GCCGCGTX r1:XTDDCXCC r2:CGGDSCGC r3:TGXXGXDT r4:XSTTSTCG r5:DCGDSXSD r6:CDSGTSTS
#029 Lv04 T02 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=830p(384c)+9o 508ms
  r0:GCCGTTCX r1:XTDDCGTX r2:CGGDSXGC r3:TGXXGXDT r4:XSTTSTCG r5:DCGDSXSD r6:CDSGTSTS
#030 Lv04 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=901p(384c)+9o 466ms
  r0:GCGSGSCX r1:XTGSDCTX r2:CGCCTTGC r3:TGDCSXDT r4:XSGTCGCG r5:DCGGCXSD r6:CDSGTSTS
#031 Lv04 T04 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=843p(384c)+9o 508ms
  r0:XXGGXSCX r1:GSGTTCTX r2:XTTCSTGC r3:TDDCGXDT r4:XSGTDGCG r5:DCGGTXSD r6:CDSGTSTS
#032 Lv04 T05 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=831p(384c)+9o 388ms
  r0:XXGTTCDX r1:GSGGXSCX r2:XTTCSCGC r3:TDDCGXDT r4:XSGTDGCG r5:DCGGTXSD r6:CDSGTSTS
#033 Lv04 T06 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=866p(384c)+9o 502ms
  r0:XXGTTGTT r1:GSGGXTDX r2:XTTCSXSX r3:TDDCGSGC r4:XSGTDXDT r5:DCGGTGCG r6:CDSGTXTD
#034 Lv04 T07 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=873p(384c)+9o 399ms
  r0:XXGCXTSG r1:GSGGXGDX r2:XTTCSXSX r3:TDDCGSGC r4:XSGTDXDT r5:DCGGTGCG r6:CDSGTXTD
#035 Lv04 T08 [combat] reply={"m":0} -> move 0 | tok=809p(384c)+5o 366ms
  r0:XXSGTGTG r1:GSGSTTSX r2:XTTCSTDX r3:TDDGGSGC r4:XSTSDXDT r5:DCGCTGCG r6:CDSDTXTD
#036 Lv04 T09 [combat] reply={"m":6} -> move 6 | tok=841p(384c)+5o 419ms
  r0:DCSSTGTG r1:SDXSTTSX r2:DTTCSTDX r3:TDDGGSGC r4:XSTSDXDT r5:DCGCTGCG r6:CDSDTXTD
#037 Lv04 T10 [combat] reply={"m":7} -> move 7 | tok=809p(384c)+5o 401ms
  r0:GXCSGCTG r1:CCTSTTSX r2:DCSCSXDX r3:SDXGGSGC r4:XSTSDXDT r5:DCGCTGCG r6:CDSDTXTD
#038 Lv04 T11 [combat] reply={"m":3} -> move 3 | tok=870p(384c)+5o 387ms
  r0:GXCDXSTG r1:CCTSGCSX r2:DCSDTSDX r3:SDXSCSSC r4:XSTTDCDT r5:DCGCTTCG r6:CDSDTGTD
#039 Lv04 T12 [combat] reply={"m":3} -> move 3 | tok=885p(384c)+5o 501ms
  r0:GXCDXSTG r1:CCTSGCCX r2:DCSDTDDX r3:SDXSCDSC r4:XSTTDCDT r5:DCGCTTCG r6:CDSDTGTD
#040 Lv04 T13 [combat] reply={"m":3} -> move 3 | tok=897p(384c)+5o 417ms
  r0:GXCDDTGS r1:CCTSXSTC r2:DCSTGCCD r3:SDXSCDSC r4:XSTTDCDT r5:DCGCTTCG r6:CDSDTGTD
#041 Lv04 T14 [combat] reply={"m":2} -> move 2 | tok=928p(384c)+5o 472ms
  r0:GXCXDXGS r1:CCTGXCTC r2:DCTTGDCD r3:SDXDDCSC r4:XSTTDSDT r5:DCGCTTCG r6:CDSDTGTD
#042 Lv04 T15 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=859p(384c)+9o 507ms
  r0:TDXTXTDT r1:GXXTXSTS r2:DCCGDGTD r3:SDTDGCSC r4:XSTTSSDT r5:DCGCTTCG r6:CDSDTGTD
#043 Lv04 T15 [bounty_draft] reply={"p":1} -> pick 1 | tok=661p(384c)+5o 419ms
#044 Lv05 T01 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=917p(384c)+9o 491ms
  r0:DDSSTSCG r1:DSXSGGXS r2:GGXDSDSD r3:SDSSXGCC r4:SCXXSXSD r5:TSCGDTCT r6:XXSSGDXD
#045 Lv05 T02 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=826p(384c)+9o 543ms
  r0:XSXSXDCG r1:DSTDCSXS r2:GGSSTGSD r3:SDXSGDCC r4:SCXDSGSD r5:TSCGDTCT r6:XXSSGDXD
#046 Lv05 T03 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=805p(384c)+9o 426ms
  r0:XSSGCXCG r1:DSTTGDXS r2:GGSTCSSD r3:SDXDTDCC r4:SCXDSGSD r5:TSCGDTCT r6:XXSSGDXD
#047 Lv05 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=805p(384c)+9o 396ms
  r0:XSGXTXCG r1:DTSTCDXS r2:GGSTCSSD r3:SDXDTDCC r4:SCXDSGSD r5:TSCGDTCT r6:XXSSGDXD
#048 Lv05 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=754p(384c)+9o 524ms
  r0:DXCTTXXD r1:XTCXCXCG r2:DGDTCDXD r3:GGSDTDCC r4:SDTDSGSD r5:SCCGDTCT r6:TCCSGDXD
#049 Lv05 T06 [combat] reply={"m":0} -> move 0 | tok=776p(384c)+5o 460ms
  r0:DXCTGCGC r1:XTCCTSSD r2:DGDTCSCG r3:GGSDTDCC r4:SDTDSGSD r5:SCCGDTCT r6:TCCSGDXD
#050 Lv05 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=787p(384c)+9o 530ms
  r0:DSGSGCGC r1:XTGCGSSD r2:DGSTCSCG r3:GGSGTDCC r4:SDTTSGSD r5:SCCGDTCT r6:TCCSGDXD
#051 Lv05 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=748p(384c)+9o 506ms
  r0:DXGSGCTC r1:XXTCGSSD r2:DGSTCSCG r3:GSSGTDGC r4:SDTTSGSD r5:SCCGDTST r6:TCCSGDXD
#052 Lv05 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=762p(384c)+9o 486ms
  r0:TXGSGCTC r1:SXTCGSSD r2:DGSTCSCG r3:CGSGTDGC r4:CXTTSGSD r5:GCCGDTST r6:TCCSGDXD
#053 Lv05 T10 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=842p(384c)+9o 381ms
  r0:TXGTCCTC r1:SXTTGSSD r2:DGSSCSCG r3:CGSSGDGC r4:CXTCSGSD r5:GCCGDTST r6:TCCSGDXD
#054 Lv05 T11 [combat] reply={"m":1} -> move 1 | tok=930p(384c)+5o 480ms
  r0:TDDTDCTX r1:SCTDSSTS r2:DCXXDXGC r3:CXSTCSXD r4:CXTSCTGG r5:GCCGGCGC r6:TCCSGDXD
#055 Lv05 T12 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=931p(384c)+9o 427ms
  r0:TTXSDCTX r1:SCTTSSTS r2:DCXXDXGC r3:CXSTCSXD r4:CXTSCTGG r5:GCCGGCGC r6:TCCSGDXD
#056 Lv05 T13 [combat] reply={"m":0} -> move 0 | tok=811p(384c)+5o 397ms
  r0:TTXSDCDX r1:SCTTCCTT r2:DSCXSXGC r3:CSSTCSXD r4:CDTSCTGG r5:GXCGGCGC r6:TTCSGDXD
#057 Lv05 T14 [combat] reply={"m":7} -> move 7 | tok=856p(384c)+5o 498ms
  r0:TGGCDCDX r1:SCSDCCTT r2:DSCGSXGC r3:CSSTCSXD r4:CDTSCTGG r5:GXCGGCGC r6:TTCSGDXD
#058 Lv05 T15 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=865p(384c)+9o 488ms
  r0:TGGCDCGX r1:SCSDCCST r2:DSCGSTCC r3:CSSTCSDD r4:CDTSCTTG r5:GXCGGCXC r6:TTCSGDXD
#059 Lv05 T16 [combat] reply={"m":2} -> move 2 | tok=864p(384c)+5o 392ms
  r0:DGTTGTGX r1:TCGSTCST r2:SGCTDTCC r3:DCCDSSDD r4:CSGGCTTG r5:CDGTCCXC r6:GXXSGDXD
#060 Lv05 T16 [power_draft] reply={"p":1} -> pick 1 | tok=688p(384c)+5o 394ms
#061 Lv06 T01 [combat] reply={"m":2} -> move 2 | tok=991p(384c)+5o 610ms
  r0:GSDTCCTC r1:CXTXCDCX r2:XDCTSSTT r3:SGDDSSDX r4:TDTGDXXS r5:TGGSCCGG r6:DTGGCCST
#062 Lv06 T02 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=935p(384c)+9o 560ms
  r0:GSDTXCGG r1:CXTXCDTX r2:XDCTSSTT r3:SGDDSSDX r4:TDTGDXXS r5:TGGSCCGG r6:DTGGCCST
#063 Lv06 T03 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=979p(384c)+9o 452ms
  r0:GCDSXDCG r1:CSDTCCGG r2:XXTXSDTX r3:SDCTSSTT r4:TGTGDSDS r5:TGGSCCGG r6:DTGGCCST
#064 Lv06 T04 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=1059p(384c)+9o 478ms
  r0:STGXTCTD r1:GCTXCDSG r2:CSCTSTCG r3:SDCTTCGX r4:TGTGSDTT r5:TGGSXGTS r6:DTGGSDST
#065 Lv06 T05 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=956p(384c)+9o 510ms
  r0:SGTGGCTD r1:GCGTCDSG r2:CSDGSTCG r3:SDGXTCGX r4:TGTXSDTT r5:TGCSXGTS r6:DTCGSDST
#066 Lv06 T06 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=844p(384c)+9o 527ms
  r0:SDDXTCTD r1:GCTTCDSG r2:CSDGSTCG r3:SDGXTCGX r4:TGTXSDTT r5:TGCSXGTS r6:DTCGSDST
#067 Lv06 T07 [combat] reply={"m":3} -> move 3 | tok=944p(384c)+5o 434ms
  r0:SDCCXCTD r1:GCTSXDSG r2:CCTXGTCG r3:SSGXTCGX r4:TGTTCDTT r5:TGCGSGTS r6:DTCGTDST
#068 Lv06 T08 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=904p(384c)+9o 411ms
  r0:SGTSGGTD r1:GSCTXCSG r2:CTTDSDCG r3:SDSCGCGX r4:TCTTCDTT r5:TCCGSGTS r6:DTCGTDST
#069 Lv06 T09 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=865p(384c)+9o 512ms
  r0:SGTSGGTX r1:GSCTXCSS r2:CTTDSDSC r3:SDSCGCXD r4:TCTTCDTT r5:TCCGSGTS r6:DTCGTDST
#070 Lv06 T10 [combat] reply={"m":10} -> move 10 | tok=1040p(384c)+5o 387ms
  r0:SSDSXSTX r1:GGTXXGSS r2:CSTCGCSC r3:SDCGXDXD r4:TCTTGDTT r5:TCCGSGTS r6:DTCGTDST
#071 Lv06 T10 [bounty_draft] reply={"p":2} -> pick 2 | tok=686p(384c)+5o 481ms
#072 Lv07 T01 [combat] reply={"m":1} -> move 1 | tok=937p(384c)+5o 408ms
  r0:TTSTCGTS r1:XDTCXCGT r2:CTGCXSDG r3:TSXTDSDS r4:GCGCTXCG r5:GCSCTDTT r6:XGDGXGGD
#073 Lv07 T02 [combat] reply={"m":1} -> move 1 | tok=834p(384c)+5o 417ms
  r0:DDGGCGTS r1:XDSTXCGT r2:CTGDXSDG r3:TSXTDSDS r4:GCGCTXCG r5:GCSCTDTT r6:XGDGXGGD
#074 Lv07 T03 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=870p(384c)+9o 475ms
  r0:DDTDXDTS r1:XDSTTCGT r2:CTGDSSDG r3:TSXDDSDS r4:GCGCXXCG r5:GCSCTDTT r6:XGDGCGGD
#075 Lv07 T04 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=891p(384c)+9o 498ms
  r0:DDTCCGCS r1:XDSCTDTT r2:CTGTXDGG r3:TSXDTCDS r4:GCGTSSDG r5:GCSGTSCT r6:XGDSTDTD
#076 Lv07 T05 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=832p(384c)+9o 406ms
  r0:DDTCCGCS r1:XDSCXDTT r2:CTGTSDGG r3:TSXDTCDS r4:GCGSCSDG r5:GCSGTSCT r6:XGDSXDTD
#077 Lv07 T06 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=877p(384c)+9o 499ms
  r0:DDTCXDGS r1:XDSCCGTT r2:CTGTXDTG r3:TSXDSGSS r4:GCGSTSTG r5:GCSGTSCT r6:XGDSXDTD
#078 Lv07 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=796p(384c)+9o 380ms
  r0:DDTCSDDG r1:XDSCXSXX r2:CTGTCDDS r3:TSXDXGXT r4:GCGSTDCG r5:GCSGTSCT r6:XGDSXDTD
#079 Lv07 T08 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=823p(384c)+9o 505ms
  r0:DDTCSSCS r1:XDSCSGDG r2:CTGTCGDS r3:TSXDXTXT r4:GCGSTGCG r5:GCSGTSCT r6:XGDSXDTD
#080 Lv07 T09 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=788p(384c)+9o 605ms
  r0:DDTDSGCS r1:XDSXSXDG r2:CTGCTCDS r3:TSXDXSXT r4:GCGSTTCG r5:GCSGTSCT r6:XGDSXDTD
#081 Lv07 T10 [combat] reply={"m":1} -> move 1 | tok=885p(384c)+5o 469ms
  r0:TDTCDCCS r1:DDSDCGDG r2:TTGXTXDS r3:DSXDSSXT r4:XCGSSTCG r5:CCSGXSCT r6:TXDSXDTD
#082 Lv07 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=892p(384c)+9o 529ms
  r0:TDTGXDTS r1:DDSDDGDG r2:TTGXTXTS r3:DSXDSSXT r4:XCGSSTCG r5:CCSGXSCT r6:TXDSXDTD
#083 Lv07 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=902p(384c)+9o 392ms
  r0:TDTCXSDS r1:DDSGXGTG r2:TTGXTXTS r3:DSXDSSXT r4:XCGSSTCG r5:CCSGXSCT r6:TXDSXDTD
#084 Lv07 T12 [bounty_draft] reply={"p":2} -> pick 2 | tok=686p(384c)+5o 506ms
#085 Lv08 T01 [combat] reply={"m":8} -> move 8 | tok=933p(384c)+5o 474ms
  r0:GDXSGSGG r1:DDTSTXGS r2:STXXGSXD r3:SDCSTCTT r4:TTSDSDDG r5:SXTSXGGT r6:TSCTTSXX
#086 Lv08 T02 [combat] reply={"m":12} -> move 12 | tok=970p(384c)+5o 394ms
  r0:GDTDGCSG r1:DDXDDSGS r2:STTCGXGD r3:SDXDTSXT r4:TTCSGCTG r5:STSSTGGT r6:TSCTTSXX
#087 Lv08 T03 [combat] reply={"m":5} -> move 5 | tok=969p(384c)+5o 401ms
  r0:SXTXGCSG r1:GDTDDSGS r2:DDXDGXGD r3:STTCTSXT r4:SDXDGCTG r5:TTCSTGGT r6:TTCTTSXX
#088 Lv08 T04 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=982p(384c)+9o 411ms
  r0:SSTCGCSG r1:GGTCDSGS r2:DSXTGXGD r3:SGTXTSXT r4:SCXCGCTG r5:TTCSTGGT r6:TXCTTSXX
#089 Lv08 T05 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=997p(384c)+9o 478ms
  r0:DGSCGCSG r1:SSGCDSGS r2:DSDXGXGD r3:SGGXTSXT r4:SCXCGCTG r5:TTCSTGGT r6:TXCTTSXX
#090 Lv08 T06 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=1014p(384c)+9o 418ms
  r0:STSDGCSG r1:CDSGDSGS r2:SSGCGXGD r3:TGSXTSXT r4:DCGTGCTG r5:TTDSTGGT r6:TXGTTSXX
#091 Lv08 T07 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=966p(384c)+9o 481ms
  r0:GCGDGCSG r1:STTGDSGS r2:CDSCGXGD r3:TGGXTSXT r4:DCGTGCTG r5:TTDSTGGT r6:TXGTTSXX
#092 Lv08 T08 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=863p(384c)+9o 672ms
  r0:GCDDXCSG r1:STGDTSGS r2:CDTGXXGD r3:TGSCTSXT r4:DCGXDCTG r5:TTDSDGGT r6:TXGTGSXX
#093 Lv08 T09 [combat] reply={"m":2} -> move 2 | tok=825p(384c)+5o 427ms
  r0:GCGTDSGT r1:STGDXGGC r2:CDTGTCSD r3:TGSCTSCD r4:DCGXDCSS r5:TTDSDGGD r6:TXGTGSXX
#094 Lv08 T10 [combat] reply={"m":5} -> move 5 | tok=918p(384c)+5o 369ms
  r0:GCGTDXDS r1:STGDXGXT r2:CDTGTXTD r3:TGSCTSTD r4:DCGXDGSS r5:TTDSDGDD r6:TXGTGSXX
#095 Lv08 T11 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=922p(384c)+9o 433ms
  r0:GCTTDGDS r1:STCDXDGT r2:CDGTTDTD r3:TGSCTSTD r4:DCGXDGSS r5:TTDSDGDD r6:TXGTGSXX
#096 Lv08 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=803p(384c)+9o 467ms
  r0:GCTTDCTD r1:STCDXGCX r2:CDGTTDGX r3:TGSCTCTD r4:DCGXGGTS r5:TTDSDSDT r6:TXGTGSXX
#097 Lv08 T13 [combat] reply={"m":5} -> move 5 | tok=838p(384c)+5o 405ms
  r0:GSTDDCTD r1:SCTDXGCX r2:CDGTTDGX r3:TSTCTCTD r4:DCCXGGTS r5:TTDSDSDT r6:TXGTGSXX
#098 Lv08 T14 [combat] reply={"m":1} -> move 1 | tok=862p(384c)+5o 399ms
  r0:GGDGDCTD r1:SXGXSGCX r2:CSTTXDGX r3:TCGCTCTD r4:DSGXGGTS r5:TTDSDSDT r6:TXGTGSXX
#099 Lv08 T15 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=832p(384c)+9o 421ms
  r0:TDXGDCTD r1:SXDXSGCX r2:CSTTXDGX r3:TCGCTCTD r4:DSGXGGTS r5:TTDSDSDT r6:TXGTGSXX
#100 Lv08 T15 [bounty_draft] reply={"p":1} -> pick 1 | tok=686p(384c)+5o 484ms
#101 Lv09 T01 [combat] reply={"m":5} -> move 5 | tok=897p(384c)+5o 492ms
  r0:CSDGDDXD r1:TDCTGCGX r2:GTCDDCTS r3:CSDCXGTD r4:XXSGXXSC r5:CSDDSGXC r6:TCSXTCCG
#102 Lv09 T02 [combat] reply={"m":2} -> move 2 | tok=930p(384c)+5o 402ms
  r0:CSTSSTCD r1:TSXTSDXX r2:GDTGDCGS r3:CSDDGCTD r4:XXSGXGTC r5:CSDDSGSC r6:TCSXTCCG
#103 Lv09 T03 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=827p(384c)+9o 410ms
  r0:CXDGSCGC r1:TDTSSTCD r2:GGXTDDXX r3:CSTGGCGS r4:XXSGXCTD r5:CSDDSGTC r6:TCSXTGSG
#104 Lv09 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=811p(384c)+9o 470ms
  r0:CXDXTSDD r1:TDTGSGGD r2:GGXSSTXX r3:CSTTDDCS r4:XXSGXCTD r5:CSDDSGTC r6:TCSXTGSG
#105 Lv09 T05 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=858p(384c)+9o 517ms
  r0:CXSXGTGD r1:TDXSTSDD r2:GGCSSTXX r3:CSDTDDCS r4:XXTGXCTD r5:CDXDSGTC r6:TCTXTGSG
#106 Lv09 T06 [combat] reply={"m":0} -> move 0 | tok=786p(384c)+5o 507ms
  r0:TGGSDTGD r1:CTXCTSDD r2:TDSGSTXX r3:GGCTDDCS r4:CSDGXCTD r5:CDTDSGTC r6:TCTXTGSG
#107 Lv09 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=766p(384c)+9o 486ms
  r0:XGGSDTGD r1:TCXCTSDD r2:GDSGSTXX r3:SGCTDDCS r4:XSDGXCTD r5:XDTDSGTC r6:GTTXTGSG
#108 Lv09 T08 [combat] reply={"m":2} -> move 2 | tok=780p(384c)+5o 478ms
  r0:XGGSDXGD r1:TCXCSTDD r2:GDSGSCXX r3:SGCTDSDS r4:XSDGXTTD r5:XDTDSGTC r6:GTTXTGSG
#109 Lv09 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=802p(384c)+9o 494ms
  r0:DCXTDXGD r1:TGGSSTDD r2:GCXCSCXX r3:SDSGDSDS r4:XGCTXTTD r5:XSTGSGTC r6:GTTXTGSG
#110 Lv09 T10 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=800p(384c)+9o 395ms
  r0:DTDTDXGD r1:DCXSSTDD r2:TCSCSCXX r3:SDSGDSDS r4:XGXCXTTD r5:XSXGSGTC r6:GTSXTGSG
#111 Lv09 T10 [bounty_draft] reply={"p":1} -> pick 1 | tok=686p(384c)+5o 420ms
#112 Lv10 T01 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=955p(384c)+9o 489ms
  r0:DGDTSCXX r1:GCTTCCGG r2:TSSGXSCD r3:CXDCTGTT r4:DXGSDTTD r5:CTGTDSXS r6:XXTDTDTD
#113 Lv10 T02 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=916p(384c)+9o 506ms
  r0:DGDTXGTC r1:GCTTSCXX r2:TSSGCCGG r3:CXDCXSCD r4:DXGSDGTD r5:CTGTDSXS r6:XXTDTDTD
#114 Lv10 T03 [combat] reply={"m":1} -> move 1 | tok=897p(384c)+5o 468ms
  r0:DDSTSSTC r1:GXDGDGXX r2:TSDGXCGG r3:CDTTSCCD r4:DGSTCSTD r5:CCDCXGXS r6:XSGSDSTD
#115 Lv10 T04 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=879p(384c)+9o 519ms
  r0:DDTCXXSC r1:GXDGXTTX r2:TSDGDGXG r3:CDTTXCGD r4:DGSTSSTD r5:CCDCXGXS r6:XSGSDSTD
#116 Lv10 T05 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=857p(384c)+9o 399ms
  r0:GGSCXTCC r1:DDTCGGDX r2:GXDGTDSG r3:TSDTDCGD r4:CDTTSSTD r5:DGSDXGXS r6:XSGSDSTD
#117 Lv10 T06 [combat] reply={"m":6} -> move 6 | tok=850p(384c)+5o 384ms
  r0:XGXDSGXT r1:GGSCXTDX r2:GXTCTDSG r3:TSDTDCGD r4:CDTTSSTD r5:DGSDXGXS r6:XSGSDSTD
#118 Lv10 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=751p(384c)+9o 425ms
  r0:SXTGSGXT r1:XSDDXTDX r2:GGXCTDSG r3:GGSCDCGD r4:TXTTSSTD r5:CSTTXGXS r6:XGGDDSTD
#119 Lv10 T08 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=844p(384c)+9o 465ms
  r0:SGGSGGST r1:XXDSSGDX r2:GSTGXTSG r3:GGXCTCGD r4:XGSCSSTD r5:CSTTXGXS r6:XGGDDSTD
#120 Lv10 T09 [combat] reply={"m":7} -> move 7 | tok=890p(384c)+5o 406ms
  r0:GCDXCSST r1:SGGSGGDX r2:XXDSSGSG r3:GSTXXTGD r4:XGCCTCTD r5:CSTTXGXS r6:XGGDDSTD
#121 Lv10 T10 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=830p(384c)+9o 414ms
  r0:GCTCDTCD r1:SGTTCDTT r2:XXGXTSDX r3:GSDSCGTD r4:XGTXXTTD r5:CSTTXGXS r6:XGGDDSTD
#122 Lv10 T11 [combat] reply={"m":7} -> move 7 | tok=875p(384c)+5o 492ms
  r0:TSSCDTCD r1:GGTTCDTT r2:SXTGTSDX r3:SCDSCGTD r4:XCTXXTTD r5:CSTTXGXS r6:XGGDDSTD
#123 Lv10 T12 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=871p(384c)+9o 493ms
  r0:CGSCDTCD r1:GDTTCDTT r2:CDTGTSDX r3:TSDSCGTD r4:GGTXXTTD r5:SSTTXGXS r6:SGGDDSTD
#124 Lv10 T13 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=815p(384c)+9o 478ms
  r0:CGDGCTST r1:GDSCDSCD r2:CDTGCDTG r3:TSDSCSXG r4:GGTXXGTD r5:SSTTXGXS r6:SGGDDSTD
#125 Lv10 T14 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=813p(384c)+9o 400ms
  r0:CGDGDCST r1:GDSGSTCD r2:CDTDXSTG r3:TSDGDDXG r4:GGTXXGTD r5:SSTTCGXS r6:SGGDDSTD
#126 Lv10 T14 [power_draft] reply={"p":1} -> pick 1 | tok=722p(384c)+5o 405ms
#127 Lv11 T01 [combat] reply={"m":7,"t":0} -> tmove 0 7 | tok=974p(384c)+9o 606ms
  r0:GTSDSTXD r1:SGXXDTCG r2:DDTTCGTD r3:XGGXSDTC r4:CDGXGSDT r5:TTDGXCSD r6:CGGXDTCC
#128 Lv11 T02 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=927p(384c)+9o 397ms
  r0:GTSXSTXD r1:SGXDDTCG r2:DDTGCGTD r3:XGGTSDTC r4:CDGDGSDT r5:TTDXGCSD r6:CGGTDTCC
#129 Lv11 T03 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=1004p(384c)+9o 392ms
  r0:GSCGSGXD r1:STDXDCCG r2:DGSDCDGD r3:XDXGSDTC r4:CGTTGSDT r5:TTXXGCSD r6:CGTTDTCC
#130 Lv11 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=944p(384c)+9o 481ms
  r0:GSXGGSCD r1:STDGDGDG r2:DGCTDSXD r3:XDDTTXGC r4:CGSGCGTT r5:TTXXCCSD r6:CGTTDTCC
#131 Lv11 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=983p(384c)+9o 400ms
  r0:GSDGSXSS r1:STXCGSCC r2:DGDGDSXD r3:XDCTDXGC r4:CGDTTGTT r5:TTSGCCSD r6:CGXXCDCC
#132 Lv11 T06 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=955p(384c)+9o 522ms
  r0:GSDGSTSD r1:STXCGXCC r2:DGDGDSXD r3:XDCTDXGC r4:CGDTTGTT r5:TTSGCCSD r6:CGXXCDCC
#133 Lv11 T07 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=893p(384c)+9o 473ms
  r0:GSDGGCXX r1:STXCSTSD r2:DGDGGXCC r3:XDCTDSXD r4:CGDTDXGC r5:TTSGTGTT r6:CGXXCDSD
#134 Lv11 T08 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=961p(384c)+9o 460ms
  r0:GSGDGTTS r1:STDDCDTX r2:DGXCXSXD r3:XDDXDTSC r4:CGCGGXCD r5:TTDCGCSC r6:CGXXCDSD
#135 Lv11 T09 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=996p(384c)+9o 434ms
  r0:GSGDGTTX r1:STDDCDTD r2:DGXCXSST r3:XDDXDTSS r4:CGCGGXDX r5:TTDCGCSD r6:CGXXCDSD
#136 Lv11 T10 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=902p(384c)+9o 507ms
  r0:GSCSGTTD r1:SSTDGDTT r2:DTGCCSSD r3:XGDTCTSX r4:CGCGGXXD r5:TTDCGCST r6:CGXXCDSS
#137 Lv11 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=881p(384c)+9o 385ms
  r0:GSCSGCGC r1:SSTDGTDD r2:DTGCCDST r3:XGDTCSCD r4:CGCGGTTD r5:TTDCGCST r6:CGXXCDXS
#138 Lv11 T12 [combat] reply={"m":7} -> move 7 | tok=890p(384c)+5o 379ms
  r0:GSCSTDSX r1:SSTDGCTC r2:DTGCCTST r3:XGDTCSCD r4:CGCGGTTD r5:TTDCGCST r6:CGXXCDXS
#139 Lv11 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=870p(384c)+9o 424ms
  r0:XTDCXSDD r1:GGSSXCGD r2:DSXSTGSX r3:XGCDGXDC r4:CGTTCSTD r5:TTCGGTST r6:CGXXGDXS
#140 Lv11 T14 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=901p(384c)+9o 391ms
  r0:DSGCXSDD r1:DTSGXCGD r2:TCTCTGSX r3:GTSSGXDC r4:CSGDCSTD r5:TTSGGTST r6:CGXXGDXS
#141 Lv11 T14 [bounty_draft] reply={"p":0} -> pick 0 | tok=712p(384c)+5o 501ms
#142 Lv12 T01 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=929p(384c)+9o 508ms
  r0:DCTGCXXS r1:CXSGTGGC r2:XSXCXGGC r3:STCDCXST r4:GSGXGXDD r5:SDSCDSTS r6:SDCTGTTS
#143 Lv12 T02 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=906p(384c)+9o 488ms
  r0:SCTGCXXS r1:DXSGTGGC r2:XSXCXGGC r3:STCDCXST r4:DGGXGXDD r5:CDSCDSTS r6:XDCTGTTS
#144 Lv12 T03 [combat] reply={"m":6} -> move 6 | tok=940p(384c)+5o 475ms
  r0:GCTGCXXS r1:SCTGTTGC r2:DSSCGTGC r3:STCDCXST r4:DGGXGGDD r5:CDSCDSTS r6:XDCTGTTS
#145 Lv12 T04 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=962p(384c)+9o 521ms
  r0:GDSGSCCS r1:SDGTXXDC r2:DSSDCTSC r3:STSDGXST r4:GCGXGGDD r5:CSSCDSTS r6:XTCTGTTS
#146 Lv12 T05 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=882p(384c)+9o 502ms
  r0:SDXCGSCS r1:XTSDSCDC r2:TCGTXXSC r3:GTGDCTST r4:GCXDGXDD r5:CSSCDSTS r6:XTCTGTTS
#147 Lv12 T06 [combat] reply={"m":2} -> move 2 | tok=912p(384c)+5o 486ms
  r0:XGDTGSCS r1:SCSGGCDC r2:TGDDXXSC r3:GTGTCTST r4:GTXCGXDD r5:CCGTCSTS r6:XTGTGTTS
#148 Lv12 T07 [combat] reply={"m":1} -> move 1 | tok=854p(384c)+5o 388ms
  r0:XGSTGSCS r1:TSCGGCDC r2:SSCDXXSC r3:XGDTCTST r4:SCSCGXDD r5:CCDTCSTS r6:XTXTGTTS
#149 Lv12 T08 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=837p(384c)+9o 423ms
  r0:XGSTSTDG r1:TSCGCCDX r2:SSCDCXSC r3:XGDTGTST r4:SCSGGXDD r5:CCDTXSTS r6:XTXTGTTS
#150 Lv12 T09 [combat] reply={"m":10} -> move 10 | tok=1011p(384c)+5o 479ms
  r0:XGSSTSCG r1:TSCGGCCX r2:SSCDCCGC r3:XGDTDXST r4:SCSGSTSD r5:CCDTCXDS r6:XTXXCSTS
#151 Lv12 T10 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=825p(384c)+9o 377ms
  r0:XGXSDDXG r1:TSCGTSTX r2:SSCDGCDG r3:XGDTDXST r4:SCSGSTSD r5:CCDTCXDS r6:XTXXCSTS
#152 Lv12 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=852p(384c)+9o 402ms
  r0:XTXTDXXG r1:TGXSTSTX r2:SSCGGCDG r3:XSCDDXST r4:SGDTSTSD r5:CCSGCXDS r6:TCDTCSTS
#153 Lv12 T12 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=929p(384c)+9o 420ms
  r0:XTXTDGGD r1:TGXSTSXG r2:SSCGGCSG r3:XSCDDXDT r4:SGDTSTTD r5:CCSGCXDD r6:TCDTCSTS
#154 Lv12 T13 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=1059p(384c)+9o 403ms
  r0:XTXTDCDD r1:TGXSTGSG r2:SSCGGTGG r3:XSCDDGGT r4:SGDTSSTT r5:CCSGCCSD r6:TCDTCSTS
#155 Lv12 T14 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=939p(384c)+9o 489ms
  r0:XTXCCTDC r1:TGXTDCDD r2:SSCSTTSG r3:XSCDDGGT r4:SGDTSSTT r5:CCSGCCSD r6:TCDTCSTS
#156 Lv12 T14 [bounty_draft] reply={"p":2} -> pick 2 | tok=718p(384c)+5o 386ms
#157 Lv13 T01 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=1067p(384c)+9o 384ms
  r0:GGSSXXDG r1:XDXXGCGG r2:GGCCTSSX r3:CGGXGSSD r4:TSTXGDCC r5:DDCGTTSX r6:GDCXDCSC
#158 Lv13 T02 [combat] reply={"m":2} -> move 2 | tok=994p(384c)+5o 393ms
  r0:GGSXTXDG r1:XDXSGCGG r2:GGCXTSSX r3:CGGXGSSD r4:TSTSGDCC r5:DDCCTTSX r6:GDCGDCSC
#159 Lv13 T03 [combat] reply={"m":8} -> move 8 | tok=986p(384c)+5o 416ms
  r0:GGSDTXDG r1:XDSXGCGG r2:GGCSTSSX r3:CGGDGSSD r4:TSTSGDCC r5:DDCCTTSX r6:GDCGDCSC
#160 Lv13 T04 [combat] reply={"m":8} -> move 8 | tok=986p(384c)+5o 392ms
  r0:GGSDGGCS r1:XDSGTDDG r2:GGCSCCGD r3:CGGDGSCX r4:TSTSGSDD r5:DDCCTDGC r6:GDCGDTSX
#161 Lv13 T05 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=999p(384c)+9o 405ms
  r0:GGSDGSGC r1:XDSGTTSX r2:GGCSCGCS r3:CGGDGCGG r4:TSTSGSCX r5:DDCCTSGC r6:GDCGDTSX
#162 Lv13 T06 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=993p(384c)+9o 431ms
  r0:GGSDCGXG r1:XDSGSCDC r2:GGCSGSGX r3:CGGDTTSS r4:TSTSGSCX r5:DDCCTSGC r6:GDCGDTSX
#163 Lv13 T07 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=1043p(384c)+9o 481ms
  r0:GGSDCSXC r1:XDSGSTXG r2:GGCSGSDC r3:CGGDTGGX r4:TSTSGCCX r5:DDCCTTGC r6:GDCGDTSX
#164 Lv13 T08 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=958p(384c)+9o 519ms
  r0:GGSTSDDX r1:XDSDCDTT r2:GGCGGSXX r3:CGGDTTXD r4:TSTSGSDG r5:DDCCTTGC r6:GDCGDTSX
#165 Lv13 T09 [combat] reply={"m":5} -> move 5 | tok=972p(384c)+5o 455ms
  r0:STTGGDDX r1:TCTSSDTT r2:XTSTCSXX r3:CGCDTTXD r4:TSTSGSDG r5:DDCCTTGC r6:GDCGDTSX
#166 Lv13 T10 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=880p(384c)+9o 427ms
  r0:SDDTTDDX r1:TTXGGDTT r2:XCTGTSXX r3:CGCDTTXD r4:TSTSGSDG r5:DDCCTTGC r6:GDCGDTSX
#167 Lv13 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=893p(384c)+9o 466ms
  r0:TXSTTDDX r1:GSXGGDTT r2:TTXGTSXX r3:XGTDTTXD r4:TSTSGSDG r5:DDCCTTGC r6:GDCGDTSX
#168 Lv13 T12 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=870p(384c)+9o 495ms
  r0:CXSTGDDX r1:TDSCCDTT r2:TGGTDSXX r3:XXTDXTXD r4:TXCSGSDG r5:DDTCTTGC r6:GDGGDTSX
#169 Lv13 T13 [combat] reply={"t":2,"m":4} -> tmove 2 4 | tok=865p(384c)+9o 403ms
  r0:DCGTGDDX r1:SGGTCDTT r2:GSXCDSXX r3:GGCTXTXD r4:CXTDGSDG r5:DDCSTTGC r6:DDTCDTSX
#170 Lv13 T14 [combat] reply={"m":8} -> move 8 | tok=929p(384c)+5o 532ms
  r0:DCGTGTDX r1:SGGTCCTT r2:GSXCSGXX r3:GGCTXDXD r4:CXTDGGDG r5:DDCSTTGC r6:DDTCDSSX
#171 Lv13 T14 [bounty_draft] reply={"p":2} -> pick 2 | tok=719p(384c)+5o 478ms
#172 Lv14 T01 [combat] reply={"m":10} -> move 10 | tok=1049p(384c)+5o 387ms
  r0:TGXXDCDS r1:SGGTTGXC r2:TTXSDCXS r3:TXDTDCCS r4:CSTDXSXC r5:TTDTSTDD r6:STGSXTDG
#173 Lv14 T02 [combat] reply={"m":5} -> move 5 | tok=959p(384c)+5o 517ms
  r0:TCXGDCDS r1:TGXXTGXC r2:SGGTDCXS r3:TTXSDCCS r4:TXDTXSXC r5:CSDDSTDD r6:STGSXTDG
#174 Lv14 T03 [combat] reply={"m":5} -> move 5 | tok=1037p(384c)+5o 466ms
  r0:TCSGDCTS r1:TGDXTGSC r2:SGTTDCXS r3:TTGSDCDS r4:TXDTXSCC r5:CSDDSTDD r6:STGSXTDG
#175 Lv14 T04 [combat] reply={"m":4} -> move 4 | tok=1036p(384c)+5o 401ms
  r0:TCSGDCTX r1:TGDXTGCG r2:SGTTDCXT r3:TTGSDCDC r4:TXDTXSCC r5:CSDDSTDD r6:STGSXTDG
#176 Lv14 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=941p(384c)+9o 502ms
  r0:TCGTTCDX r1:TGSGXCTG r2:SGDXDXGT r3:TTGSDDXC r4:TXDTXSCC r5:CSDDSTDD r6:STGSXTDG
#177 Lv14 T06 [combat] reply={"m":6} -> move 6 | tok=928p(384c)+5o 500ms
  r0:TXDDCGDX r1:TCSGTCTG r2:SGGTDCGT r3:TTXSDDXC r4:TXGTXSCC r5:CSSDSTDD r6:STGSXTDG
#178 Lv14 T07 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=920p(384c)+9o 490ms
  r0:TTCXCGDX r1:TXDDCCTG r2:SCSGTCGT r3:TGGTDDXC r4:TTXSDSCC r5:CXGTXTDD r6:STGDXTDG
#179 Lv14 T08 [combat] reply={"m":4} -> move 4 | tok=896p(384c)+5o 510ms
  r0:TCDXXGDX r1:TTDTCCTG r2:SXCXSTGT r3:TCSTDDXC r4:TTXSCSCC r5:CXGTXTDD r6:STGDXTDG
#180 Lv14 T09 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=1045p(384c)+9o 476ms
  r0:TDGCDCST r1:TCTXXGDX r2:SXXTCCTG r3:TCCXSTGT r4:TTXTDDXC r5:CXGTXTDD r6:STGDXTDG
#181 Lv14 T10 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=1027p(384c)+9o 513ms
  r0:TCXXCTTD r1:TDCGSGXT r2:SDCXDSSX r3:TTGDCDTG r4:CDSXDTGT r5:CTSSXGXC r6:SCTGSCDG
#182 Lv14 T11 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=1035p(384c)+9o 471ms
  r0:TCCXXTTD r1:TDXXSGXT r2:SDCGDSSX r3:TTCXDDTG r4:CDGCCTGT r5:CTSXXGXC r6:SCTGSCDG
#183 Lv14 T12 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=1042p(384c)+9o 515ms
  r0:CTCDXXTX r1:GSXXTDXD r2:DSCXTTGT r3:TXCGCXTG r4:TDGXDDGT r5:SCSCCTGC r6:SCTGSCDG
#184 Lv14 T13 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=1053p(384c)+9o 471ms
  r0:CTCDXGCT r1:GSXXTDTD r2:DSCXTTGT r3:TXCGCXTG r4:TDGXDDGT r5:SCSCCTGC r6:SCTGSCDG
#185 Lv14 T14 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=938p(384c)+9o 517ms
  r0:CTGTDCXT r1:GSTDXGSD r2:DSDXTDCG r3:TXDGCXCG r4:TDGXDDGT r5:SCSCCTGC r6:SCTGSCDG
#186 Lv14 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=896p(384c)+9o 449ms
  r0:CTDTGCXT r1:GSTSXGSD r2:DSXCTDCG r3:TXGGCXCG r4:TDGXDDGT r5:SCSCCTGC r6:SCTGSCDG
#187 Lv14 T16 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=882p(384c)+9o 450ms
  r0:CDGTSCXT r1:GSDSXGSD r2:DSXCTDCG r3:TXGGCXCG r4:TDGXDDGT r5:SCSCCTGC r6:SCTGSCDG
#188 Lv14 T17 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=844p(384c)+9o 399ms
  r0:CDGGSSCT r1:GSDTXGXD r2:DSXSSCSG r3:TXGCXGCG r4:TDGGTDCT r5:SCSXCXGC r6:SCTGSTGG
#189 Lv14 T18 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=825p(384c)+9o 461ms
  r0:CDDGGSCT r1:GSGCSSXD r2:DSXTXGDG r3:TXGCXGCG r4:TDGGTDXT r5:SCSXCXGC r6:SCTGSTGG
#190 Lv14 T19 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=804p(384c)+9o 435ms
  r0:CDXXTTCT r1:GSDCSTXD r2:DSXTXCDG r3:TXGCXSCG r4:TDGGTDXT r5:SCSXCXGC r6:SCTGSTGG
#191 Lv14 T20 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=1043p(384c)+9o 480ms
  r0:DSDSTGGC r1:TXSCCSSC r2:DCGXXTCS r3:TSDTGDXS r4:TSXGTGGX r5:DCTCGGDT r6:TDXTSXTX
#192 Lv14 T21 [combat] reply={"m":3} -> move 3 | tok=931p(384c)+5o 416ms
  r0:DSDSGXXT r1:TXSSTTXG r2:DCGCCXSX r3:TSDXTGCS r4:TSXTCDXX r5:DCTCXGDT r6:TDXTSXTX
#193 Lv14 T22 [combat] reply={"t":2,"m":4} -> tmove 2 4 | tok=875p(384c)+9o 484ms
  r0:CSDSGSXT r1:TXSSTXTG r2:DCGCCSSX r3:DSDXTGCS r4:TSXTCDXX r5:DCTCXGDT r6:DDXTSXTX
#194 Lv14 T23 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=804p(384c)+9o 498ms
  r0:DGSCGSXT r1:TXDSTXTG r2:GCGCCSSX r3:CSDXTGCS r4:TSXTCDXX r5:DCTCXGDT r6:TDXTSXTX
#195 Lv14 T24 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=807p(384c)+9o 527ms
  r0:DGSCGDSS r1:TXDSTSXG r2:GCGCCXTC r3:CSDXTGCX r4:TSXTCDXT r5:DCTCXGDG r6:TDXTSXTT
#196 Lv14 T25 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=841p(384c)+9o 440ms
  r0:DCXCGCCG r1:TGSXTDXG r2:GXDGCXTC r3:CCGSTGCX r4:TSDCCDXT r5:DSXSXGDG r6:TDXXSXTT
#197 Lv14 T26 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=840p(384c)+9o 404ms
  r0:DCDDGXCG r1:TGXCGCXG r2:GXSXTDTC r3:CCDGCXCX r4:TSGSTGXT r5:DSDCCDDG r6:TDXSSGTT
#198 Lv14 T27 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=820p(384c)+9o 483ms
  r0:DTXDGDGC r1:TCDDGXCG r2:GGSCTCXG r3:CCDGCDTC r4:TSGSTGCT r5:DSDCCDDG r6:TDXSSGTT
#199 Lv14 T27 [bounty_draft] reply={"p":1} -> pick 1 | tok=720p(384c)+5o 525ms
#200 Lv15 T01 [combat] reply={"m":7} -> move 7 | tok=1010p(384c)+5o 480ms
  r0:CDDXSDCD r1:GDXSSCSS r2:TTSCDDTS r3:TGCCGTSD r4:SCTXTTXS r5:DSDXSCTS r6:CCTDSDGT
#201 Lv15 T02 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=956p(384c)+9o 501ms
  r0:CDDXSDCD r1:GDXSSCSD r2:TTSCDDTG r3:TGCCGTDG r4:SCTXTTXX r5:DSDXSCTD r6:CCTDSDGT
#202 Lv15 T03 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=994p(384c)+9o 417ms
  r0:CDTCTXXG r1:GDDSDSCD r2:TTSCGCSG r3:TGCCGTTG r4:SCTXTTXX r5:DSDXSCTD r6:CCTDSDGT
#203 Lv15 T04 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=1027p(384c)+9o 482ms
  r0:CGGTTXSG r1:CTDTXTXD r2:GDSXTXCG r3:TGSTGCTG r4:SCCXGTXX r5:DSDTSCTD r6:CCTDSDGT
#204 Lv15 T05 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=1042p(384c)+9o 495ms
  r0:CGGCTXSG r1:CTDSXTXD r2:GDSGXXCG r3:TGSGGCTG r4:SCCXGTXX r5:DSDTSCTD r6:CCTDSDGT
#205 Lv15 T06 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=895p(384c)+9o 391ms
  r0:CGGTSXSG r1:CTDCSCXD r2:GDSGGXCG r3:TGSGXCTG r4:SCCXDTXX r5:DSDTSCTD r6:CCTDSDGT
#206 Lv15 T07 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=929p(384c)+9o 408ms
  r0:CGGXTXTG r1:CTDTCTSD r2:GDSCSDDG r3:TGSGXTSG r4:SCCXDTXX r5:DSDTSCTD r6:CCTDSDGT
#207 Lv15 T08 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=851p(384c)+9o 506ms
  r0:CGGCCSSD r1:CGTDTSTX r2:GTTSXXCX r3:TDSSCDST r4:SCCXDTSG r5:DSDTSCTX r6:CCTDSDGT
#208 Lv15 T09 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=1000p(384c)+9o 480ms
  r0:CGGCDSSD r1:CGTDTGXX r2:GTTSCSTC r3:TDSSTTST r4:SCCXCTTG r5:DSDTSCTX r6:CCTDSDGT
#209 Lv15 T10 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=940p(384c)+9o 491ms
  r0:CGGCDSCD r1:CGTDTGXX r2:GTTSCSCC r3:TDSSTSTT r4:SCCXCTSG r5:DSDTSCXX r6:CCTDSDGT
#210 Lv15 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=979p(384c)+9o 507ms
  r0:CGGCCDXC r1:CGTDDSCD r2:GTTSTGXX r3:TDSSCSCC r4:SCCXCSSG r5:DSDTSCXX r6:CCTDSDGT
#211 Lv15 T12 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=904p(384c)+9o 502ms
  r0:CGGDXDXC r1:CGTCGGCD r2:GTTSDGXX r3:TDSSGDCC r4:SCCXCSSG r5:DSDTTGXX r6:CCTDSDGT
```

</details>
