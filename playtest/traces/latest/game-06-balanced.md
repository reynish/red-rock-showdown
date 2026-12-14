# Game 06 · DEPUTY (Balanced) — DEFEAT @ LV 12

- **Agent:** `DEPUTY` (Balanced persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 12** (`defeat`, Level `12/15`, Stage `3`)
- **Final Hero:** LV `12` | HP `0/210` | SHD `0` | ATK `42` | Mult `1.6x`
- **Final Powers (3/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] DUST CLOAK` (T1 cactus, 6g) · `[2] GATLING VOLLEY` (T3 tonic, 15g)
- **Bounties Picked (9):** `iron_sights`, `iron_sights`, `bandolier_charge`, `iron_sights`, `bandolier_charge`, `bandolier_charge`, `saloon_tonic`, `iron_sights`, `bandolier_charge`
- **Combat Telemetry:** `171` swaps | `51` extra turns | `2747` dmg dealt | `886` dmg taken
- **LLM Usage & Timing:** `182` decisions (`0` fallbacks) | Prompt `156,195` tok (Cached `69,888` tok, `44.7%`) | Completion `1,374` tok | Total `157,569` tok | `85.06s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 9` — (4,4-5,4) 4C +TURN | +1 EXTRA TURN |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 1` — (1,4-2,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 68/68hp | `move 11` — (5,2-6,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; Took 12 dmg |
| 4 | 1 | `combat` | 168/180hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 38/68hp | `tmove 0 7` — (4,6-5,6) 3X ~18dmg | Dealt 18 dmg; +1 EXTRA TURN |
| 5 | 1 | `combat` | 168/180hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 20/68hp | `move 0` — (0,2-1,2) 3T | (0,2-1,2) 3T |
| 6 | 1 | `combat` | 168/180hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 20/68hp | `move 5` — (3,5-4,5) 3S | (3,5-4,5) 3S |
| 7 | 1 | `combat` | 168/180hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 20/68hp | `move 5` — (3,3-4,3) 3G +3gold | Took 10 dmg |
| 8 | 1 | `combat` | 158/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 20/68hp | `move 2` — (0,6-1,6) 4D +TURN | +1 EXTRA TURN |
| 9 | 1 | `combat` | 158/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 20/68hp | `tmove 0 0` — (0,6-1,6) 3X ~18dmg | Dealt 18 dmg |
| 10 | 1 | `combat` | 158/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 2/68hp | `move 1` — (1,1-1,2) 3S | Cast SNAP SHOT; Dealt 2 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 11 | 1 | `bounty_draft` | 158/180hp 18atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 2 (HP 158->180) |
| 12 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 5` — (2,2-2,3) 5S+3T +TURN | +1 EXTRA TURN |
| 13 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 0` — (0,6-1,6) 3D | Took 11 dmg |
| 14 | 2 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 87/87hp | `move 9` — (3,6-3,7) 5T +TURN | +1 EXTRA TURN |
| 15 | 2 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 87/87hp | `move 6` — (2,5-2,6) 4C +TURN | +1 EXTRA TURN |
| 16 | 2 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 87/87hp | `move 0` — (1,0-2,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 36 dmg |
| 17 | 2 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 51/87hp | `tmove 0 0` — (0,5-1,5) 4T+3C +TURN | +1 EXTRA TURN |
| 18 | 2 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 51/87hp | `tmove 0 0` — (1,6-1,7) 3X ~22dmg | Dealt 22 dmg |
| 19 | 2 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 29/87hp | `tmove 0 0` — (2,1-2,2) 3S | Took 11 dmg |
| 20 | 2 | `combat` | 158/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 29/87hp | `tmove 0 8` — (4,5-5,5) 3S | Took 11 dmg |
| 21 | 2 | `combat` | 147/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 29/87hp | `tmove 0 2` — (1,4-2,4) 4S +TURN | +1 EXTRA TURN |
| 22 | 2 | `combat` | 147/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 29/87hp | `move 3` — (2,2-3,2) 3D+3T | Dealt 29 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 23 | 2 | `bounty_draft` | 147/180hp 22atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 3 (HP 147->180) |
| 24 | 3 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 10` — (5,5-6,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 25 | 3 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 1` — (2,0-2,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 43 dmg; Took 22 dmg |
| 26 | 3 | `combat` | 158/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 34/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,4-1,4) 3S | (0,4-1,4) 3S |
| 27 | 3 | `combat` | 158/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 34/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,4-1,4) 3T | Took 22 dmg |
| 28 | 3 | `combat` | 136/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 34/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 1` — (0,4-1,4) 3S | (0,4-1,4) 3S |
| 29 | 3 | `combat` | 136/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 34/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 2` — (3,3-3,4) 3D | Took 11 dmg |
| 30 | 3 | `combat` | 125/180hp 26atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 34/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (1,5-1,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 34 dmg; KO'd DUST DRIFTER |
| 31 | 3 | `combat` | 125/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (2,1-3,1) 3T | (2,1-3,1) 3T |
| 32 | 3 | `combat` | 125/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (2,2-3,2) 3D | Took 13 dmg |
| 33 | 3 | `combat` | 112/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 2` — (3,2-4,2) 3S | (3,2-4,2) 3S |
| 34 | 3 | `combat` | 112/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 1` — (0,1-1,1) 4D +TURN | +1 EXTRA TURN |
| 35 | 3 | `combat` | 112/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 2` — (5,1-6,1) 3X ~26dmg | Dealt 26 dmg |
| 36 | 3 | `combat` | 112/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 51/77hp | `tmove 1 0` — (2,3-3,3) 3S | (2,3-3,3) 3S |
| 37 | 3 | `combat` | 112/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 51/77hp | `tmove 1 0` — (0,0-1,0) 3G +3gold | (0,0-1,0) 3G +3gold |
| 38 | 3 | `combat` | 112/180hp 26atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 51/77hp | `tmove 1 5` — (2,3-3,3) 3X ~26dmg | Dealt 26 dmg; Took 11 dmg |
| 39 | 3 | `combat` | 101/180hp 26atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 25/77hp | `tmove 1 2` — (1,5-2,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 25 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 40 | 3 | `bounty_draft` | 101/180hp 26atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 4 (HP 101->146) |
| 41 | 4 | `combat` | 146/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 6` — (5,3-5,4) 3D+3T | Took 12 dmg |
| 42 | 4 | `combat` | 134/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 6` — (4,7-5,7) 3X ~28dmg | Dealt 28 dmg |
| 43 | 4 | `combat` | 134/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 70/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 5` — (4,5-5,5) 3S+3C | (4,5-5,5) 3S+3C |
| 44 | 4 | `combat` | 134/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 70/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,3-0,4) 3X ~28dmg | Dealt 28 dmg |
| 45 | 4 | `combat` | 134/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 42/98hp · [1]DUST DRIFTER 81/81hp | `move 7` — (3,3-3,4) 4D +TURN | +1 EXTRA TURN |
| 46 | 4 | `combat` | 134/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 42/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 8` — (4,3-5,3) 3S | +1 EXTRA TURN |
| 47 | 4 | `combat` | 134/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 42/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (1,2-2,2) 3S | Took 12 dmg |
| 48 | 4 | `combat` | 122/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 42/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (1,5-2,5) 4S +TURN | +1 EXTRA TURN |
| 49 | 4 | `combat` | 122/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 42/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (1,3-1,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 42 dmg; KO'd CATTLE RUSTLER; Took 11 dmg |
| 50 | 4 | `combat` | 111/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 0` — (1,2-1,3) 3X ~28dmg+3T | Dealt 28 dmg |
| 51 | 4 | `combat` | 111/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 53/81hp | `tmove 1 1` — (4,3-4,4) 3D | Took 11 dmg |
| 52 | 4 | `combat` | 100/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 53/81hp | `move 5` — (4,4-4,5) 5T +TURN | +1 EXTRA TURN |
| 53 | 4 | `combat` | 100/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 53/81hp | `move 2` — (2,1-3,1) 4G +TURN +4gold | +1 EXTRA TURN |
| 54 | 4 | `combat` | 100/180hp 28atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 53/81hp | `tmove 1 9` — (4,6-5,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 53 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 55 | 4 | `bounty_draft` | 100/180hp 28atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 5 (HP 100->136) |
| 56 | 5 | `combat` | 136/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 16` — [target 1] (5,4-5,5) 5D +TURN | Targeted [1] CATTLE RUSTLER; +1 EXTRA TURN |
| 57 | 5 | `combat` | 136/180hp 32atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 103/103hp | `tmove 1 6` — (3,5-3,6) 4T +TURN | +1 EXTRA TURN |
| 58 | 5 | `combat` | 136/180hp 32atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 103/103hp | `tmove 1 8` — (4,1-4,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 61 dmg; Took 14 dmg |
| 59 | 5 | `combat` | 122/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 42/103hp | `tmove 1 4` — (3,5-4,5) 3X ~32dmg | Dealt 32 dmg; Took 14 dmg |
| 60 | 5 | `combat` | 108/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 10/103hp | `tmove 1 1` — (0,3-0,4) 3X ~32dmg | Dealt 10 dmg; KO'd CATTLE RUSTLER |
| 61 | 5 | `combat` | 108/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 14` — (5,4-6,4) 4D +TURN | +1 EXTRA TURN |
| 62 | 5 | `combat` | 108/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 0` — (0,0-1,0) 3D | Took 15 dmg |
| 63 | 5 | `combat` | 93/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 1` — (1,3-1,4) 3S | Took 15 dmg |
| 64 | 5 | `combat` | 78/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 0` — (0,6-1,6) 3T | (0,6-1,6) 3T |
| 65 | 5 | `combat` | 78/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 3` — (3,5-4,5) 5C +TURN | +1 EXTRA TURN |
| 66 | 5 | `combat` | 78/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 2` — (0,4-1,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 67 | 5 | `combat` | 78/180hp 32atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 141/141hp | `move 0` — (1,3-1,4) 3T+3C | Cast SNAP SHOT; Dealt 61 dmg; Took 15 dmg |
| 68 | 5 | `combat` | 63/180hp 32atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 80/141hp | `tmove 0 0` — (0,3-1,3) 3G +3gold | (0,3-1,3) 3G +3gold |
| 69 | 5 | `combat` | 63/180hp 32atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 80/141hp | `tmove 0 0` — (5,0-5,1) 3D | Cast SNAP SHOT; Dealt 61 dmg; Took 45 dmg |
| 70 | 5 | `combat` | 18/180hp 32atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 19/141hp | `tmove 0 0` — (1,5-2,5) 3X ~32dmg | Dealt 19 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 71 | 5 | `power_draft` | 18/180hp 32atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 1` — Drafted DUST CLOAK (T1 cactus) | Drafted DUST CLOAK (T1 cactus); Started Lv 6 (HP 18->54) |
| 72 | 6 | `combat` | 54/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 8` — (3,5-4,5) 3X ~32dmg | Dealt 32 dmg |
| 73 | 6 | `combat` | 54/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 81/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 6` — (5,6-6,6) 3T | (5,6-6,6) 3T |
| 74 | 6 | `combat` | 54/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 81/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 8` — (5,5-5,6) 3D | Took 14 dmg |
| 75 | 6 | `combat` | 40/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 81/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 6` — (4,6-5,6) 3C +3cactus | Took 14 dmg |
| 76 | 6 | `combat` | 26/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DUST OUTLAW 81/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 2` — (0,6-1,6) 4C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 25 HP; +1 EXTRA TURN |
| 77 | 6 | `combat` | 51/180hp +21shd 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*DUST OUTLAW 81/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 3` — (2,2-2,3) 4D +TURN | +1 EXTRA TURN |
| 78 | 6 | `combat` | 51/180hp +21shd 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*DUST OUTLAW 81/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (1,2-1,3) 3X ~32dmg | Dealt 32 dmg |
| 79 | 6 | `combat` | 51/180hp +21shd 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*DUST OUTLAW 49/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (3,1-4,1) 3T | Blocked 14 dmg |
| 80 | 6 | `combat` | 51/180hp +7shd 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*DUST OUTLAW 49/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 9` — (4,1-4,2) 4C +TURN +4cactus | +1 EXTRA TURN |
| 81 | 6 | `combat` | 51/180hp +7shd 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6) | [0]*DUST OUTLAW 49/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 3` — (3,3-3,4) 3X ~32dmg | Dealt 32 dmg; Took 7 dmg (7 blocked) |
| 82 | 6 | `combat` | 44/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6) | [0]*DUST OUTLAW 17/113hp (7/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 3` — (2,3-2,4) 4S +TURN | +1 EXTRA TURN |
| 83 | 6 | `combat` | 44/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6) | [0]*DUST OUTLAW 17/113hp (7/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 3` — (3,6-3,7) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 25 HP; Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 84 | 6 | `combat` | 69/180hp +1shd 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [0]*DUST OUTLAW 17/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 10` — (4,5-5,5) 3D+4S +TURN | +1 EXTRA TURN |
| 85 | 6 | `combat` | 69/180hp +1shd 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [0]*DUST OUTLAW 17/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 4` — (1,4-2,4) 4X ~46dmg +TURN | Dealt 17 dmg; KO'd DUST OUTLAW; +1 EXTRA TURN |
| 86 | 6 | `combat` | 69/180hp +1shd 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [1]*DUST DRIFTER 90/90hp | `move 8` — (4,1-5,1) 4G +TURN +4gold | +1 EXTRA TURN |
| 87 | 6 | `combat` | 69/180hp +1shd 32atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 5/6) | [1]*DUST DRIFTER 90/90hp | `tmove 1 1` — (0,4-1,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 61 dmg; Took 11 dmg (1 blocked) |
| 88 | 6 | `combat` | 58/180hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 5/6) | [1]*DUST DRIFTER 29/90hp | `tmove 1 8` — (5,0-6,0) 3C FIRE:DUST_CLOAK | Dealt 29 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 89 | 6 | `bounty_draft` | 58/180hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 8/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 7 (HP 58->103) |
| 90 | 7 | `combat` | 103/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 3` — (2,3-3,3) 3X ~34dmg+4C +TURN +4cactus | Dealt 82 dmg; +1 EXTRA TURN |
| 91 | 7 | `combat` | 103/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 4/6) | [0]*RATTLER BANDIT 46/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 2` — (1,2-2,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg; KO'd RATTLER BANDIT |
| 92 | 7 | `combat` | 103/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST OUTLAW 118/118hp (3/9) | `tmove 1 7` — (3,7-4,7) 3D+3S | Took 37 dmg |
| 93 | 7 | `combat` | 66/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST OUTLAW 118/118hp (3/9) | `move 6` — (2,4-2,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Dealt 41 dmg; Healed 28 HP; Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 94 | 7 | `combat` | 94/180hp +3shd 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST OUTLAW 77/118hp (0/9) | `tmove 1 6` — (5,1-6,1) 3C +3cactus | (5,1-6,1) 3C +3cactus |
| 95 | 7 | `combat` | 94/180hp +3shd 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST OUTLAW 77/118hp (3/9) | `tmove 1 0` — (1,5-1,6) 3X ~34dmg | Dealt 34 dmg |
| 96 | 7 | `combat` | 94/180hp +3shd 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [1]*DUST OUTLAW 43/118hp (3/9) | `tmove 1 0` — (1,4-2,4) 4S +TURN | Cast DUST CLOAK; Dealt 41 dmg; Healed 28 HP; +1 EXTRA TURN |
| 97 | 7 | `combat` | 122/180hp +26shd 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6) | [1]*DUST OUTLAW 2/118hp (3/9) | `tmove 1 3` — (2,0-3,0) 3X ~34dmg | Dealt 2 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 98 | 7 | `bounty_draft` | 122/180hp +26shd 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 8 (HP 122->167) |
| 99 | 8 | `combat` | 167/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (1,3-1,4) 3X ~36dmg | Dealt 36 dmg |
| 100 | 8 | `combat` | 167/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 104/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 2` — (0,6-1,6) 3X ~36dmg | Dealt 36 dmg |
| 101 | 8 | `combat` | 167/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 68/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 4` — (2,3-3,3) 3T | Took 17 dmg |
| 102 | 8 | `combat` | 150/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 68/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 5` — (4,5-5,5) 3S | (4,5-5,5) 3S |
| 103 | 8 | `combat` | 150/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 68/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 0` — (1,5-2,5) 3T | +1 EXTRA TURN |
| 104 | 8 | `combat` | 150/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 68/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 0` — (2,4-2,5) 3D | Took 17 dmg |
| 105 | 8 | `combat` | 133/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 68/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 9` — (4,3-4,4) 3G +3gold | (4,3-4,4) 3G +3gold |
| 106 | 8 | `combat` | 133/180hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 68/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 1` — (0,6-0,7) 3T+3C +3cactus | Dealt 43 dmg; Enemy cast DYNAMITE KID: TNT TOSS, DUST OUTLAW: SIX-SHOOTER; Took 45 dmg |
| 107 | 8 | `combat` | 88/180hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 25/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (0,3-0,4) 3S+3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 31 HP; Blocked 17 dmg |
| 108 | 8 | `combat` | 119/180hp +9shd 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 25/140hp (4/8) · [1]DUST OUTLAW 124/124hp (4/9) | `tmove 0 5` — (2,0-2,1) 3G+4T +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 25 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 109 | 8 | `combat` | 119/180hp +9shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 124/124hp (4/9) | `move 11` — (4,4-4,5) 3S | Took 7 dmg (9 blocked) |
| 110 | 8 | `combat` | 112/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 124/124hp (4/9) | `move 8` — (3,6-3,7) 3C +3cactus | (3,6-3,7) 3C +3cactus |
| 111 | 8 | `combat` | 112/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 124/124hp (7/9) | `tmove 1 7` — (5,5-5,6) 3D | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 73 dmg |
| 112 | 8 | `combat` | 39/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 124/124hp (0/9) | `tmove 1 5` — (4,3-4,4) 3X ~36dmg | Dealt 36 dmg |
| 113 | 8 | `combat` | 39/180hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 88/124hp (3/9) | `tmove 1 0` — (0,3-0,4) 3T | (0,3-0,4) 3T |
| 114 | 8 | `combat` | 39/180hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 88/124hp (6/9) | `tmove 1 2` — (2,3-3,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 31 HP; Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 115 | 8 | `combat` | 70/180hp +6shd 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 88/124hp (0/9) | `tmove 1 1` — (2,2-3,2) 3X ~36dmg | Dealt 36 dmg |
| 116 | 8 | `combat` | 70/180hp +6shd 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 52/124hp (0/9) | `tmove 1 3` — (5,2-5,3) 3S | (5,2-5,3) 3S |
| 117 | 8 | `combat` | 70/180hp +6shd 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 52/124hp (3/9) | `tmove 1 2` — (2,2-3,2) 3S | (2,2-3,2) 3S |
| 118 | 8 | `combat` | 70/180hp +6shd 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 52/124hp (3/9) | `tmove 1 0` — (0,6-1,6) 3D | Took 24 dmg (6 blocked) |
| 119 | 8 | `combat` | 46/180hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 52/124hp (6/9) | `tmove 1 3` — (3,2-4,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 52 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 120 | 8 | `bounty_draft` | 46/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 9 (HP 46->120) |
| 121 | 9 | `combat` | 120/210hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 8` — (4,2-4,3) 4S +TURN | +1 EXTRA TURN |
| 122 | 9 | `combat` | 120/210hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 0` — (0,5-0,6) 3X ~36dmg | Dealt 36 dmg; Took 17 dmg |
| 123 | 9 | `combat` | 103/210hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 110/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 3` — (2,1-2,2) 4T +TURN | +1 EXTRA TURN |
| 124 | 9 | `combat` | 103/210hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 110/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 6` — (6,6-6,7) 3C +3cactus | (6,6-6,7) 3C +3cactus |
| 125 | 9 | `combat` | 103/210hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 110/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 6` — (2,5-2,6) 4G +TURN +4gold | +1 EXTRA TURN |
| 126 | 9 | `combat` | 103/210hp 36atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 110/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 0` — (0,6-1,6) 3S | Dealt 50 dmg; +1 EXTRA TURN |
| 127 | 9 | `combat` | 103/210hp 36atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 60/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 5` — (2,3-2,4) 5D +TURN | Cast SNAP SHOT, DUST CLOAK; Dealt 60 dmg; Healed 37 HP; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 128 | 9 | `combat` | 140/210hp +26shd 36atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 140/140hp (0/8) | `move 2` — (0,6-1,6) 4C +TURN +4cactus | +1 EXTRA TURN |
| 129 | 9 | `combat` | 140/210hp +26shd 36atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6) | [1]*RATTLER BANDIT 140/140hp (0/8) | `tmove 1 3` — (3,5-4,5) 3X ~36dmg+3G +3gold | Dealt 109 dmg; +1 EXTRA TURN |
| 130 | 9 | `combat` | 140/210hp +26shd 36atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 4/6) | [1]*RATTLER BANDIT 31/140hp (0/8) | `move 6` — (4,5-5,5) 4C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 37 HP; +1 EXTRA TURN |
| 131 | 9 | `combat` | 177/210hp +52shd 36atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 5/6) | [1]*RATTLER BANDIT 31/140hp (0/8) | `move 5` — (4,3-5,3) 4D +TURN | +1 EXTRA TURN |
| 132 | 9 | `combat` | 177/210hp +52shd 36atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 5/6) | [1]*RATTLER BANDIT 31/140hp (0/8) | `move 2` — (0,4-0,5) 3X ~36dmg | Dealt 31 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 133 | 9 | `bounty_draft` | 177/210hp +52shd 36atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 5/6) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 10 (HP 177->210) |
| 134 | 10 | `combat` | 210/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 1 4` — [target 1] (2,2-3,2) 5X ~76dmg+3C +TURN +3cactus | Targeted [1] RATTLER BANDIT; Cast DUST CLOAK; Dealt 76 dmg; +1 EXTRA TURN |
| 135 | 10 | `combat` | 210/210hp +26shd 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 70/146hp (0/8) | `tmove 1 9` — (4,4-5,4) 3X ~40dmg+3D | Dealt 40 dmg; +1 EXTRA TURN |
| 136 | 10 | `combat` | 210/210hp +26shd 40atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 30/146hp (0/8) | `tmove 1 4` — (3,2-4,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; KO'd RATTLER BANDIT |
| 137 | 10 | `combat` | 210/210hp +26shd 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 219/219hp (3/10) | `move 8` — (5,4-6,4) 4C +TURN +4cactus | +1 EXTRA TURN |
| 138 | 10 | `combat` | 210/210hp +26shd 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [0]*CANYON BRUTE 219/219hp (3/10) | `move 0` — (0,1-1,1) 3D+3S | (0,1-1,1) 3D+3S |
| 139 | 10 | `combat` | 210/210hp +26shd 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [0]*CANYON BRUTE 219/219hp (3/10) | `tmove 0 1` — (1,6-1,7) 3S | (1,6-1,7) 3S |
| 140 | 10 | `combat` | 210/210hp +26shd 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [0]*CANYON BRUTE 219/219hp (3/10) | `tmove 0 4` — (2,3-2,4) 3X ~40dmg | Dealt 40 dmg; Blocked 20 dmg |
| 141 | 10 | `combat` | 210/210hp +6shd 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [0]*CANYON BRUTE 179/219hp (3/10) | `tmove 0 0` — (0,4-1,4) 3T | Cast DUST CLOAK |
| 142 | 10 | `combat` | 210/210hp +32shd 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 179/219hp (6/10) | `tmove 0 0` — (2,5-3,5) 3D | (2,5-3,5) 3D |
| 143 | 10 | `combat` | 210/210hp +32shd 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 179/219hp (6/10) | `move 0` — (0,0-1,0) 3S | (0,0-1,0) 3S |
| 144 | 10 | `combat` | 210/210hp +32shd 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 179/219hp (6/10) | `move 2` — (2,3-3,3) 3X ~40dmg | Dealt 40 dmg; Enemy cast CANYON BRUTE: HEAVY BLAST; Blocked 28 dmg |
| 145 | 10 | `combat` | 210/210hp +4shd 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 139/219hp (0/10) | `tmove 0 6` — (5,3-5,4) 3D | Took 16 dmg (4 blocked) |
| 146 | 10 | `combat` | 194/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 139/219hp (0/10) | `move 0` — (0,5-0,6) 3S | Took 20 dmg |
| 147 | 10 | `combat` | 174/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 139/219hp (3/10) | `move 6` — (4,4-4,5) 3G +3gold | Took 20 dmg |
| 148 | 10 | `combat` | 154/210hp 40atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 139/219hp (6/10) | `move 3` — (2,5-2,6) 3G+3C FIRE:SNAP_SHOT +3cactus | Cast SNAP SHOT; Dealt 96 dmg; Took 20 dmg |
| 149 | 10 | `combat` | 134/210hp 40atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 43/219hp (9/10) | `tmove 0 3` — (1,5-2,5) 4T +TURN | +1 EXTRA TURN |
| 150 | 10 | `combat` | 134/210hp 40atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 43/219hp (9/10) | `move 2` — (0,5-1,5) 3D+4S +TURN | +1 EXTRA TURN |
| 151 | 10 | `combat` | 134/210hp 40atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 43/219hp (9/10) | `tmove 0 5` — (2,6-3,6) 4D +TURN | +1 EXTRA TURN |
| 152 | 10 | `combat` | 134/210hp 40atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 43/219hp (9/10) | `move 6` — (2,6-3,6) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 43 dmg; KO'd CANYON BRUTE; Cleared Lv 10 -> power_draft |
| 153 | 10 | `power_draft` | 134/210hp 40atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | (wave cleared) | `pick 1` — Drafted GATLING VOLLEY (T3 tonic) | Drafted GATLING VOLLEY (T3 tonic); Started Lv 11 (HP 134->176) |
| 154 | 11 | `combat` | 176/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 1 4` — [target 1] (3,5-4,5) 3X ~40dmg | Targeted [1] DUST OUTLAW; Dealt 40 dmg |
| 155 | 11 | `combat` | 176/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]BOUNTY HUNTER 188/188hp (3/9,3/9) · [1]*DUST OUTLAW 100/140hp (3/9) | `tmove 1 0` — (1,1-2,1) 3X ~40dmg | Dealt 40 dmg |
| 156 | 11 | `combat` | 176/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]BOUNTY HUNTER 188/188hp (3/9,6/9) · [1]*DUST OUTLAW 60/140hp (3/9) | `tmove 1 5` — (4,4-4,5) 3T +3tonic | (4,4-4,5) 3T +3tonic |
| 157 | 11 | `combat` | 176/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 3/15) | [0]BOUNTY HUNTER 188/188hp (6/9,6/9) · [1]*DUST OUTLAW 60/140hp (3/9) | `tmove 1 0` — (0,4-1,4) 3X ~40dmg | Dealt 40 dmg |
| 158 | 11 | `combat` | 176/210hp 40atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 3/15) | [0]BOUNTY HUNTER 188/188hp (6/9,6/9) · [1]*DUST OUTLAW 20/140hp (6/9) | `tmove 1 2` — (2,2-3,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 20 dmg; KO'd DUST OUTLAW; Enemy cast BOUNTY HUNTER: TONIC SWIG |
| 159 | 11 | `combat` | 176/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 3/15) | [0]*BOUNTY HUNTER 188/188hp (6/9,0/9) | `move 1` — (1,5-2,5) 4T +TURN +4tonic | +1 EXTRA TURN |
| 160 | 11 | `combat` | 176/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 7/15) | [0]*BOUNTY HUNTER 188/188hp (6/9,0/9) | `move 9` — (5,4-5,5) 3G +3gold | (5,4-5,5) 3G +3gold |
| 161 | 11 | `combat` | 176/210hp 40atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 7/15) | [0]*BOUNTY HUNTER 188/188hp (6/9,0/9) | `move 0` — (0,5-1,5) 3D+3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 152 dmg; Enemy cast BOUNTY HUNTER: SNIPE; Took 26 dmg |
| 162 | 11 | `combat` | 150/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 10/15) | [0]*BOUNTY HUNTER 36/188hp (0/9,0/9) | `tmove 0 5` — (2,6-2,7) 3D | (2,6-2,7) 3D |
| 163 | 11 | `combat` | 150/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 10/15) | [0]*BOUNTY HUNTER 36/188hp (0/9,3/9) | `tmove 0 10` — (6,5-6,6) 3C +3cactus | (6,5-6,6) 3C +3cactus |
| 164 | 11 | `combat` | 150/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]GATLING VOLLEY(T3 10/15) | [0]*BOUNTY HUNTER 36/188hp (3/9,3/9) | `tmove 0 4` — (2,4-2,5) 3X ~40dmg | Dealt 36 dmg; KO'd BOUNTY HUNTER; Cleared Lv 11 -> bounty_draft |
| 165 | 11 | `bounty_draft` | 150/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]GATLING VOLLEY(T3 10/15) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 12 (HP 150->203) |
| 166 | 12 | `combat` | 203/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `tmove 1 1` — [target 1] (1,1-2,1) 3X ~42dmg | Targeted [1] DYNAMITE KID; Dealt 42 dmg |
| 167 | 12 | `combat` | 203/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 123/165hp (3/8) | `tmove 1 0` — (0,5-1,5) 3D | (0,5-1,5) 3D |
| 168 | 12 | `combat` | 203/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]CANYON BRUTE 237/237hp (9/10) · [1]*DYNAMITE KID 123/165hp (6/8) | `move 13` — (4,2-5,2) 5S +TURN | +1 EXTRA TURN |
| 169 | 12 | `combat` | 203/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]CANYON BRUTE 237/237hp (9/10) · [1]*DYNAMITE KID 123/165hp (6/8) | `move 1` — (1,3-1,4) 3T +3tonic | (1,3-1,4) 3T +3tonic |
| 170 | 12 | `combat` | 203/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 3/15) | [0]CANYON BRUTE 237/237hp (9/10) · [1]*DYNAMITE KID 123/165hp (6/8) | `tmove 1 5` — (2,6-2,7) 3T +3tonic | (2,6-2,7) 3T +3tonic |
| 171 | 12 | `combat` | 203/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 6/15) | [0]CANYON BRUTE 237/237hp (9/10) · [1]*DYNAMITE KID 123/165hp (6/8) | `tmove 1 1` — (2,2-2,3) 3X ~42dmg | Dealt 42 dmg; Enemy cast DYNAMITE KID: TNT TOSS; Took 25 dmg |
| 172 | 12 | `combat` | 178/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 6/15) | [0]CANYON BRUTE 237/237hp (9/10) · [1]*DYNAMITE KID 81/165hp (0/8) | `tmove 1 7` — (4,2-4,3) 3T +3tonic | Took 20 dmg |
| 173 | 12 | `combat` | 158/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 9/15) | [0]CANYON BRUTE 237/237hp (9/10) · [1]*DYNAMITE KID 81/165hp (0/8) | `tmove 1 2` — (1,4-2,4) 4C +TURN +4cactus | +1 EXTRA TURN |
| 174 | 12 | `combat` | 158/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]GATLING VOLLEY(T3 9/15) | [0]CANYON BRUTE 237/237hp (9/10) · [1]*DYNAMITE KID 81/165hp (0/8) | `tmove 1 5` — (2,3-2,4) 3S | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 28 dmg |
| 175 | 12 | `combat` | 130/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]GATLING VOLLEY(T3 7/15) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 81/165hp (0/8) | `tmove 1 11` — (4,1-5,1) 3S | (4,1-5,1) 3S |
| 176 | 12 | `combat` | 130/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]GATLING VOLLEY(T3 7/15) | [0]CANYON BRUTE 237/237hp (3/10) · [1]*DYNAMITE KID 81/165hp (0/8) | `tmove 1 7` — (3,4-4,4) 3T +3tonic | (3,4-4,4) 3T +3tonic |
| 177 | 12 | `combat` | 130/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]GATLING VOLLEY(T3 10/15) | [0]CANYON BRUTE 237/237hp (3/10) · [1]*DYNAMITE KID 81/165hp (6/8) | `tmove 1 2` — (1,3-1,4) 3T +3tonic | Took 20 dmg |
| 178 | 12 | `combat` | 110/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]GATLING VOLLEY(T3 13/15) | [0]CANYON BRUTE 237/237hp (6/10) · [1]*DYNAMITE KID 81/165hp (6/8) | `tmove 1 3` — (0,5-1,5) 4S +TURN | +1 EXTRA TURN |
| 179 | 12 | `combat` | 110/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]GATLING VOLLEY(T3 13/15) | [0]CANYON BRUTE 237/237hp (6/10) · [1]*DYNAMITE KID 81/165hp (6/8) | `tmove 1 6` — (2,4-2,5) 3D | Enemy cast DYNAMITE KID: TNT TOSS; Took 25 dmg |
| 180 | 12 | `combat` | 85/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]GATLING VOLLEY(T3 13/15) | [0]CANYON BRUTE 237/237hp (6/10) · [1]*DYNAMITE KID 81/165hp (0/8) | `tmove 1 0` — (2,2-3,2) 3D | Took 20 dmg |
| 181 | 12 | `combat` | 65/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]GATLING VOLLEY(T3 13/15) | [0]CANYON BRUTE 237/237hp (6/10) · [1]*DYNAMITE KID 81/165hp (3/8) | `tmove 1 1` — (2,1-3,1) 3T FIRE:GATLING_VOLLEY | Cast GATLING VOLLEY; Dealt 239 dmg; KO'd DYNAMITE KID |
| 182 | 12 | `combat` | 65/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]GATLING VOLLEY(T3 1/15) | [0]*CANYON BRUTE 79/237hp (9/10) | `tmove 0 0` — (4,0-4,1) 3C +3cactus | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 65 dmg; Defeated on Lv 12 |

<details>
<summary>Board States & Raw JSON Replies by Turn (182 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":9} -> move 9 | tok=877p(384c)+5o 435ms
  r0:GGSGGDXS r1:DDTGSGCD r2:TSCSDTGT r3:XGCCXDDT r4:CTSDCSXS r5:GGCCDCDC r6:DDGXGTDD
#002 Lv01 T02 [combat] reply={"m":1} -> move 1 | tok=882p(384c)+5o 476ms
  r0:GGTCSSXS r1:DDSGGDCD r2:TSTGSGGT r3:XGCSDTDT r4:CTCCXDXS r5:GGSDDSDC r6:DDGXGTDD
#003 Lv01 T03 [combat] reply={"m":11} -> move 11 | tok=887p(384c)+5o 489ms
  r0:GGTCXSXS r1:DDSCDSXD r2:TSTGCDCT r3:XGCSDTDT r4:CTCCXDXS r5:GGSDDSDC r6:DDGXGTDD
#004 Lv01 T04 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=816p(384c)+9o 387ms
  r0:CTSTXTDS r1:GGTCGGSD r2:DDSCSSXT r3:TSTGDSXT r4:XGCSCTCS r5:CTCCXSXC r6:DDSXGTDD
#005 Lv01 T05 [combat] reply={"m":0} -> move 0 | tok=819p(384c)+5o 402ms
  r0:CTSTXSCS r1:GGTCXTSD r2:DDSCGGCT r3:TSTGDSDT r4:XGCSCTSS r5:CTCCXSCC r6:DDSXGTDD
#006 Lv01 T06 [combat] reply={"m":5} -> move 5 | tok=799p(384c)+5o 450ms
  r0:CSCCTSCS r1:CGDTXTSD r2:DDSCXGCT r3:TSSCGSDT r4:XGTGDTSS r5:CTCSXSCC r6:DDSXGTDD
#007 Lv01 T07 [combat] reply={"m":5} -> move 5 | tok=786p(384c)+5o 435ms
  r0:CSCCTDDG r1:CGDTXGXD r2:DDSCXTCD r3:TSSCGGCT r4:XGTGDTDT r5:CTCSXSCC r6:DDSXGTDD
#008 Lv01 T08 [combat] reply={"m":2} -> move 2 | tok=905p(384c)+5o 401ms
  r0:CSCTDSDG r1:CGDCDDXD r2:DDSTTGCD r3:TSSCXTCT r4:XGTCTTDT r5:CTCSDSCC r6:DDSXGTDD
#009 Lv01 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=850p(384c)+9o 554ms
  r0:CSCTXXTC r1:CGDCDSXG r2:DDSTTGCD r3:TSSCXTCT r4:XGTCTTDT r5:CTCSDSCC r6:DDSXGTDD
#010 Lv01 T10 [combat] reply={"m":1} -> move 1 | tok=856p(384c)+5o 437ms
  r0:SGTTGGTT r1:CSCCDSTG r2:CGSTTGCD r3:TSSCXTCT r4:XGTCTTDT r5:CTCSDSCC r6:DDSXGTDD
#011 Lv01 T10 [bounty_draft] reply={"p":2} -> pick 2 | tok=655p(384c)+5o 449ms
#012 Lv02 T01 [combat] reply={"m":5} -> move 5 | tok=879p(384c)+5o 441ms
  r0:GDDSCTDD r1:XGGSTDGT r2:TTSTSSDS r3:GDTXTGDG r4:SCSDCCSC r5:GGXTTSSX r6:SGDTTGXC
#013 Lv02 T02 [combat] reply={"m":0} -> move 0 | tok=855p(384c)+5o 408ms
  r0:TSCGXTDD r1:GDDTCTGT r2:XGGCTDDS r3:GDTXTGDG r4:SCSDCCSC r5:GGXTTSSX r6:SGDTTGXC
#014 Lv02 T03 [combat] reply={"m":9} -> move 9 | tok=866p(384c)+5o 501ms
  r0:TSCGSDCC r1:GDDTSCTG r2:XGGCTXTX r3:GDTXTTGT r4:SCSDCDCS r5:GGXTXSSD r6:SGDTCGDC
#015 Lv02 T04 [combat] reply={"m":6} -> move 6 | tok=823p(384c)+5o 386ms
  r0:TSCGTCSC r1:GDDTSDCG r2:XGGCSCSX r3:GDTXTXCG r4:SCSDCDCS r5:GGXTXSSD r6:SGDTCGDC
#016 Lv02 T05 [combat] reply={"m":0} -> move 0 | tok=803p(384c)+5o 402ms
  r0:TSCGTCTC r1:GDDTSDSG r2:XGGCSSDX r3:GDTXTXGG r4:SCSDCDSS r5:GGXTXSSD r6:SGDTCGDC
#017 Lv02 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=758p(384c)+9o 404ms
  r0:CSCGXTCC r1:TSCTTCTG r2:XDDCSDDX r3:GDTXTXGG r4:SCSDCDSS r5:GGXTXSSD r6:SGDTCGDC
#018 Lv02 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=747p(384c)+9o 397ms
  r0:CSCSTDSX r1:TSCGXGXG r2:XDDCSDTX r3:GDTXTXGG r4:SCSDCDSS r5:GGXTXSSD r6:SGDTCGDC
#019 Lv02 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=753p(384c)+9o 387ms
  r0:CDTGTSGT r1:TSXSXDSC r2:XSCGSDTC r3:GDSXTXGG r4:SCSDCDSS r5:GGXTXSSD r6:SGDTCGDC
#020 Lv02 T09 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=832p(384c)+9o 404ms
  r0:CDDGTSGT r1:TSTSXDSC r2:XCTGSDTC r3:GDCTTXGG r4:SCGDCDSS r5:GGDTXSSD r6:SGDTCGDC
#021 Lv02 T10 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=831p(384c)+9o 490ms
  r0:SGDSTTCG r1:SXSSXSGT r2:CGTGSDSC r3:GDDTTDTC r4:SSCGCXGG r5:GGDTXDSD r6:SGTTCGDC
#022 Lv02 T11 [combat] reply={"m":3} -> move 3 | tok=819p(384c)+5o 384ms
  r0:SGDTTSCG r1:SXDSTTGT r2:CGTGXDSC r3:GDDTTDTC r4:SSCGCXGG r5:GGDTXDSD r6:SGTTCGDC
#023 Lv02 T11 [bounty_draft] reply={"p":1} -> pick 1 | tok=656p(384c)+5o 459ms
#024 Lv03 T01 [combat] reply={"m":10} -> move 10 | tok=926p(384c)+5o 422ms
  r0:GTSXGTTX r1:GSSDCTGG r2:XGCGTSCT r3:TSTSXXGS r4:XSXTGCCX r5:GXTDGXGG r6:TSXCDGGD
#025 Lv03 T02 [combat] reply={"m":1} -> move 1 | tok=856p(384c)+5o 424ms
  r0:GTSXCXSC r1:GSSDGTTX r2:XGCGCCGG r3:TSTSTSCT r4:XSXTXXGS r5:GXTDGCCX r6:TSXCDXGD
#026 Lv03 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=869p(384c)+9o 421ms
  r0:DTCTSGSC r1:DGGDGSSX r2:GSTXCXTG r3:GTCDGTGT r4:CSSGTSGS r5:GXCDGCCX r6:TSXCDXGD
#027 Lv03 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=833p(384c)+9o 560ms
  r0:DTCCTSGC r1:DGDTGTSX r2:GSTXCXTG r3:GTCDGTGT r4:CSSGTSGS r5:GXCDGCCX r6:TSXCDXGD
#028 Lv03 T05 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=775p(384c)+9o 412ms
  r0:TTCSSGDD r1:CGDCDSSC r2:SSTXDSCG r3:DTCDGXCT r4:DSSTXTDS r5:CXCDGSGX r6:TSXCDXTD
#029 Lv03 T06 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=751p(384c)+9o 507ms
  r0:TTCSXSGD r1:CGDCDGXD r2:SSTXDSGG r3:DTCDGXST r4:DSSTXTDS r5:CXCDGSGX r6:TSXCDXTD
#030 Lv03 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=771p(384c)+9o 464ms
  r0:TTGDXDGD r1:CGDCXGXD r2:SSTTSSGG r3:DTCGCXST r4:DSSTCTDS r5:CXCDGSGX r6:TSXCDXTD
#031 Lv03 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=699p(384c)+9o 426ms
  r0:TTGDXGCD r1:CGDCXDXD r2:SSTTSDGG r3:DTCGCXST r4:DSSTCTDS r5:CXCDGSGX r6:TSXCDXTD
#032 Lv03 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=730p(384c)+9o 478ms
  r0:TGGTXGCD r1:CTGDXDXD r2:SSDCSDGG r3:DDCGCXST r4:DTSTCTDS r5:CGCDGSGX r6:TXXCDXTD
#033 Lv03 T10 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=734p(384c)+9o 387ms
  r0:GXDTSGCD r1:TGGDXDXD r2:CTGSSDGG r3:SSCGXXST r4:DTSTCTDS r5:CGCDGSGX r6:TXXCDXTD
#034 Lv03 T11 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=788p(384c)+9o 416ms
  r0:GDSTSGCD r1:DGDDXDXD r2:GTDSSDGG r3:CXGGXXST r4:DXCTCTDS r5:CGCDGSGX r6:TXXCDXTD
#035 Lv03 T12 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=755p(384c)+9o 507ms
  r0:SXGCSGCD r1:GGSTXDXD r2:GTDSSDGG r3:CXGGXXST r4:DXCTCTDS r5:CGCDGSGX r6:TXXCDXTD
#036 Lv03 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=730p(384c)+9o 465ms
  r0:SDSCSGCD r1:GTGCXDXD r2:GXSTSDGG r3:CDDSXXST r4:DXCTCTDS r5:CTCDGSGX r6:TGXCDXTD
#037 Lv03 T14 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=737p(384c)+9o 420ms
  r0:GGCTSGCD r1:SDXGSDXD r2:GTSGXDGG r3:GXGTXXST r4:CXCTCTDS r5:CTCDGSGX r6:TGXCDXTD
#038 Lv03 T15 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=843p(384c)+9o 541ms
  r0:SGCSSGCD r1:GDXXSDXD r2:CTSXXDGG r3:SXTTXXST r4:CXCTCTDS r5:CTCDGSGX r6:TGXCDXTD
#039 Lv03 T16 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=796p(384c)+9o 458ms
  r0:SGTGTCCD r1:GDCSSGXD r2:CTSXSDGG r3:SXTTXDST r4:CXCTCTDS r5:CTCDGSGX r6:TGXCDXTD
#040 Lv03 T16 [bounty_draft] reply={"p":1} -> pick 1 | tok=661p(384c)+5o 393ms
#041 Lv04 T01 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=806p(384c)+9o 491ms
  r0:DXGCXXCC r1:GDCTDSGX r2:GTCSGCCX r3:DTGTDSGC r4:CXSTTCSS r5:GTCDTDDX r6:GCSDXDTS
#042 Lv04 T02 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=882p(384c)+9o 411ms
  r0:DXGGSTGG r1:GDCSGCGC r2:GTGDDXCX r3:DTGTGSGX r4:CXSTDSGS r5:GTCSTCSX r6:GCSDXDTS
#043 Lv04 T03 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=844p(384c)+9o 507ms
  r0:DXGGSTTG r1:GDCSGCCT r2:GTGDDXGX r3:DTGTGSGG r4:CXSTDSCC r5:GTCSTCSS r6:GCSDXDTS
#044 Lv04 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=822p(384c)+9o 510ms
  r0:DXXSXTDC r1:GDCTDCCD r2:GTGDDTTG r3:DTGTGCCT r4:CXSTDXGX r5:GTCSTSGG r6:GCSDXDTS
#045 Lv04 T05 [combat] reply={"m":7} -> move 7 | tok=890p(384c)+5o 469ms
  r0:DXSCSTDC r1:GDCSDCCD r2:GTGGDTTG r3:DTGDGCCT r4:CXSDDXGX r5:GTCSTSGG r6:GCSDXDTS
#046 Lv04 T06 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=871p(384c)+9o 458ms
  r0:DXSCCTDC r1:GDCSSCCD r2:GTGGDTTG r3:DTGGDCCT r4:CXSDSXGX r5:GTCSTSGG r6:GCSDXDTS
#047 Lv04 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=805p(384c)+9o 419ms
  r0:DXCTXSSC r1:GDSXDTDD r2:GTCSSTTG r3:DTGGDCCT r4:CXGGDXGX r5:GTCDTSGG r6:GCSDXDTS
#048 Lv04 T08 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=908p(384c)+9o 442ms
  r0:DXSGGTCC r1:GDSTSTSS r2:GTGGCSGS r3:DTXTSCGG r4:CXGXDTDC r5:GTXDTSGD r6:GCSDXDTS
#049 Lv04 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=905p(384c)+9o 514ms
  r0:DXSGCSDT r1:GDSTGTCC r2:GTGGCTGS r3:DTXTSCGG r4:CXGXDTDC r5:GTXDTSGD r6:GCSDXDTS
#050 Lv04 T10 [combat] reply={"m":0} -> move 0 | tok=844p(384c)+5o 424ms
  r0:TCGXCSDT r1:TTXTCTCC r2:GSDXTTGS r3:DGSSCCGG r4:CXGTDTDC r5:GDXDTSGD r6:GCSDXDTS
#051 Lv04 T11 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=749p(384c)+9o 423ms
  r0:TGTGCSTX r1:TCGDTSDT r2:GSDXTTGS r3:DGSXCCGG r4:CXGTDTDC r5:GDXDTSGD r6:GCSDXDTS
#052 Lv04 T12 [combat] reply={"m":5} -> move 5 | tok=820p(384c)+5o 391ms
  r0:TGSTDSTX r1:TCTCCSDT r2:GSGGTTGS r3:DGDCTCGG r4:CXSGCTDC r5:GDGDTSGD r6:GCSXTDTS
#053 Lv04 T13 [combat] reply={"m":2} -> move 2 | tok=863p(384c)+5o 412ms
  r0:TGSTXSTX r1:TCTCCSDT r2:GSGGCTGS r3:DGDCXCGG r4:CXSGTCDC r5:GDGDDSGD r6:GCSXCDTS
#054 Lv04 T14 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=871p(384c)+9o 485ms
  r0:SSTGXSTX r1:TGSTCSDT r2:TCTCCTGS r3:DSDCXCGG r4:CXSGTCDC r5:GDGDDSGD r6:GCSXCDTS
#055 Lv04 T14 [bounty_draft] reply={"p":1} -> pick 1 | tok=662p(384c)+5o 492ms
#056 Lv05 T01 [combat] reply={"m":16,"t":1} -> tmove 1 16 | tok=985p(384c)+9o 530ms
  r0:DDGGSTCC r1:CGTSTSTG r2:GXSDDTTX r3:DCCDSCDC r4:TGGTDTCS r5:DXDDXDTC r6:TTGGDSSG
#057 Lv05 T02 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=907p(384c)+9o 465ms
  r0:DXGSDSDS r1:CDTSGXDC r2:GXTXXTCG r3:DCSCXDTX r4:TGCDGTTC r5:DXGDSTDS r6:TTGGDXTG
#058 Lv05 T03 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=881p(384c)+9o 497ms
  r0:DXGSDXDS r1:CDTSGSDC r2:GXTXXCCG r3:DCSCXXDX r4:TGCDGSTC r5:DXGDSXDS r6:TTGGDXTG
#059 Lv05 T04 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=844p(384c)+9o 504ms
  r0:DXGXGXDS r1:CDDSDSDC r2:GSDSGCCG r3:DCGCXXDX r4:TCTDGSTC r5:DXTDSXDS r6:TTSGDXTG
#060 Lv05 T05 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=849p(384c)+9o 489ms
  r0:DXGXTXXS r1:CDDSGSDC r2:GSDSDGDG r3:DCGCGTCD r4:TCTDGSTC r5:DXTDSCDS r6:TTSGDSTG
#061 Lv05 T06 [combat] reply={"m":14} -> move 14 | tok=947p(384c)+5o 397ms
  r0:DXGTSDTS r1:CDDSTTDC r2:GSDSXDDG r3:DCGCXDCD r4:TCTDTSTC r5:DXTDCDDS r6:TTSGDTTG
#062 Lv05 T07 [combat] reply={"m":0} -> move 0 | tok=898p(384c)+5o 384ms
  r0:DXGXSDDC r1:CDDTSTSS r2:GSDSTDTC r3:DCGSXTDG r4:TCTCXDCC r5:DXTDTSTS r6:TTSGCTTG
#063 Lv05 T08 [combat] reply={"m":1} -> move 1 | tok=894p(384c)+5o 507ms
  r0:SDSDSDDC r1:CXGTSTSS r2:GSDSTDTC r3:DCGSXTDG r4:TCTCXDCC r5:DXTDTSTS r6:TTSGCTTG
#064 Lv05 T09 [combat] reply={"m":0} -> move 0 | tok=865p(384c)+5o 401ms
  r0:SDSCCTTX r1:CXGTGDDC r2:GSDTCCTC r3:DCGDSDTG r4:TCTCCXCC r5:DXTDTSTS r6:TTSGCTTG
#065 Lv05 T10 [combat] reply={"m":3} -> move 3 | tok=887p(384c)+5o 395ms
  r0:SDSCGSGX r1:CXGTCTCC r2:GSDTGDDC r3:DCGSCCXG r4:TCTCCXCC r5:DXTDTSTS r6:TTSGCTTG
#066 Lv05 T11 [combat] reply={"m":2} -> move 2 | tok=869p(384c)+5o 393ms
  r0:SDSGTGGD r1:CXGCGSGX r2:GSDTCTCC r3:DCGTGDDC r4:TCTSCXXG r5:DXTDTSTS r6:TTSGCTTG
#067 Lv05 T12 [combat] reply={"m":0} -> move 0 | tok=827p(384c)+5o 478ms
  r0:SDSXCGTD r1:CXGCTSGX r2:GSDTCTCC r3:DCGTGDDC r4:TCTSCXXG r5:DXTDTSTS r6:TTSGCTTG
#068 Lv05 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=764p(384c)+9o 433ms
  r0:SDSGDXCX r1:CXGCGSTD r2:GSDCTSCC r3:DCGXGDDC r4:TCTSCXXG r5:DXTDTSTS r6:TTSGCTTG
#069 Lv05 T14 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=731p(384c)+9o 545ms
  r0:SDSGGXCX r1:CXDCDSTD r2:GSTCTSCC r3:DCTXGDDC r4:TCSSCXXG r5:DXDDTSTS r6:TSGGCTTG
#070 Lv05 T15 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=769p(384c)+9o 526ms
  r0:SCSCGDCX r1:CDTXXSTD r2:GDSTGXDT r3:DXGCTSCC r4:TSTCGDDG r5:XCTGTSTS r6:TCGGCTTG
#071 Lv05 T15 [power_draft] reply={"p":1} -> pick 1 | tok=691p(384c)+5o 411ms
#072 Lv06 T01 [combat] reply={"m":8} -> move 8 | tok=898p(384c)+5o 410ms
  r0:XGGDXCXT r1:XGDTDCDX r2:CTCDSGCC r3:TSGXTDXX r4:XTTXSXSC r5:GDSGGTDT r6:TXDSCSTX
#073 Lv06 T02 [combat] reply={"m":6} -> move 6 | tok=856p(384c)+5o 505ms
  r0:XGGTXSTD r1:XGDTTCXT r2:CTCCSCDX r3:TSGXTGCC r4:XTTXSDSC r5:GDSGGTDT r6:TXDSCSTX
#074 Lv06 T03 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=885p(384c)+9o 481ms
  r0:XGGCXTCC r1:XGDTXGCT r2:CTCTTDTD r3:TSGCSSXT r4:XTTXTCDX r5:GDSXSDSC r6:TXDSCSDX
#075 Lv06 T04 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=887p(384c)+9o 429ms
  r0:XGSCGTXC r1:XGGCGTST r2:CTDTSGTD r3:TSCTTDCT r4:XTGCSSCX r5:GDTXTCTC r6:TXDXCSXX
#076 Lv06 T05 [combat] reply={"m":2} -> move 2 | tok=979p(384c)+5o 441ms
  r0:XXDDSDCG r1:XGSSCCGC r2:CTDTXSST r3:TSTDSCGD r4:XTGSSDCT r5:GDTXTSTX r6:TXDXCSXX
#077 Lv06 T06 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=987p(384c)+9o 413ms
  r0:XXTDGSTX r1:XGDDGDGG r2:CTDTXSST r3:TSTDSCGD r4:XTGSSDCT r5:GDTXTSTX r6:TXDXCSXX
#078 Lv06 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=894p(384c)+9o 492ms
  r0:XCTDGSTX r1:XXTXGDGG r2:CGDDXSST r3:TSTCSCGD r4:XTGSSDCT r5:GDTXTSTX r6:TXDXCSXX
#079 Lv06 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=765p(384c)+9o 397ms
  r0:XDGDXSTX r1:XCTTCDGG r2:CGDDSXST r3:TSTCGCGD r4:XTGSGDCT r5:GDTXTSTX r6:TXDXCSXX
#080 Lv06 T09 [combat] reply={"m":9} -> move 9 | tok=1047p(384c)+5o 500ms
  r0:DGCTCGSX r1:TDGDDTGT r2:TTGCDGCX r3:SXCGXTGD r4:SCGXDDSC r5:GCCXSDDC r6:CDCTSTXD
#081 Lv06 T10 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=903p(384c)+9o 386ms
  r0:DXTTCGSX r1:DGCDDTGT r2:TDTCDGCX r3:SXDGXTGD r4:SGCXDDSC r5:GCGXSDDC r6:CDGTSTXD
#082 Lv06 T11 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=969p(384c)+9o 423ms
  r0:DXTTGSGX r1:DGCSGDST r2:TDTXSGGX r3:SXDSCTCD r4:SGTSDTSC r5:GCGTSDDC r6:CDGTSTXD
#083 Lv06 T12 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=948p(384c)+9o 523ms
  r0:DXTXGSGX r1:DGCSGDST r2:TDTXXGGX r3:SXDGCTCD r4:SGTGDTSC r5:GCGSSDDC r6:CDGSSTXD
#084 Lv06 T13 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=967p(384c)+9o 440ms
  r0:DXTXXGXX r1:DGCSGTCT r2:TDTXXDSD r3:SXDGCCGC r4:SGTGDSDX r5:GCGSSDST r6:CDGSSGXX
#085 Lv06 T14 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=1027p(384c)+9o 403ms
  r0:DXTCSSDX r1:DGCXCXXT r2:TDTSXGXD r3:SXDXGTCC r4:SGTGXDSX r5:GCGGCCGT r6:CDGSSGXX
#086 Lv06 T15 [combat] reply={"m":8} -> move 8 | tok=937p(384c)+5o 401ms
  r0:DXTSGXSX r1:DGCCSSDT r2:TDTSCGXD r3:SXDXGTCC r4:SGTGXDSX r5:GCGGCCGT r6:CDGSSGXX
#087 Lv06 T16 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=813p(384c)+9o 411ms
  r0:GXTGGCSX r1:DXCDSXDT r2:DGTSGGXD r3:TDTSGTCC r4:SXDXXDSX r5:SCTGCCGT r6:CDGSSGXX
#088 Lv06 T17 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=930p(384c)+9o 495ms
  r0:GXXDGCSX r1:DXDGDXDT r2:DGSDTGXD r3:TDCSXTCC r4:SDTSSDSX r5:SCCGCCGT r6:CDGSSGXX
#089 Lv06 T17 [bounty_draft] reply={"p":2} -> pick 2 | tok=690p(384c)+5o 383ms
#090 Lv07 T01 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=952p(384c)+9o 516ms
  r0:DDTCDXXT r1:XTGDGXTS r2:CCXCXDTG r3:DTCXCCDS r4:DSGSGXXD r5:XTXCGSDS r6:CCDCDXSS
#091 Lv07 T02 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=996p(384c)+9o 475ms
  r0:DDSTCXXT r1:XTGDXDTS r2:CCTCTXTG r3:DTGDTDDS r4:DSGSSXXD r5:XTXCDSDS r6:CCDCDXSS
#092 Lv07 T03 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=947p(384c)+9o 516ms
  r0:DXXGCXXT r1:XGTSCDTS r2:CDXDSXTG r3:DTTSSDDS r4:DCGTCXXD r5:XTXTXSDS r6:CCDDTXSS
#093 Lv07 T04 [combat] reply={"m":6} -> move 6 | tok=932p(384c)+5o 459ms
  r0:TDGGCXXC r1:DGTSCDXS r2:CDXDSCTG r3:DTTSSGTD r4:DCGTCCXT r5:XTXTSXDS r6:CCDDTDSG
#094 Lv07 T05 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=839p(384c)+9o 429ms
  r0:GSCXXGSC r1:GDDGDDXS r2:TGGSXSTG r3:XCTDGGTD r4:TCXSSCXT r5:XTGTCXDS r6:CCXTSTSG
#095 Lv07 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=756p(384c)+9o 379ms
  r0:GSCCSTSC r1:GDGXXGXS r2:TXGSXSTG r3:XSTDGGTD r4:TDXSSCXT r5:XGGTCXDS r6:CTXTSTSG
#096 Lv07 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=800p(384c)+9o 389ms
  r0:GSCCXGSC r1:GDXCSTGS r2:TXSSXSTG r3:XSTDGGTD r4:TDXSSCXT r5:XGGTCXDS r6:CTXTSTSG
#097 Lv07 T08 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=817p(384c)+9o 514ms
  r0:GSDXTGGC r1:GDCTXTSS r2:TXXDCTTG r3:XSTDGGTD r4:TDXSSCXT r5:XGGTCXDS r6:CTXTSTSG
#098 Lv07 T08 [bounty_draft] reply={"p":1} -> pick 1 | tok=687p(384c)+5o 387ms
#099 Lv08 T01 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=832p(384c)+9o 419ms
  r0:GGDDGXTC r1:TSSXTXXC r2:GTCSGSDT r3:SDCXXCCS r4:SXGTDSDT r5:CCXTSCXX r6:CDCDXSDS
#100 Lv08 T02 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=880p(384c)+9o 470ms
  r0:GGDSCCXC r1:TSSTXXTC r2:GTCSGSDT r3:SDCXXCCS r4:SXGTDSDT r5:CCXTSCXX r6:CDCDXSDS
#101 Lv08 T03 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=860p(384c)+9o 421ms
  r0:DXTDDGXC r1:GDCSCCTC r2:TTDTGSDT r3:GSCXXCCS r4:SDCTDSDT r5:SXGTSCXX r6:CDXDXSDS
#102 Lv08 T04 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=882p(384c)+9o 487ms
  r0:DDCGDDXC r1:GXTCDGTC r2:TDSGGSDT r3:GTDDXCCS r4:SSCDDSDT r5:SDCSSCXX r6:CDGDXSDS
#103 Lv08 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=798p(384c)+9o 494ms
  r0:DDCCDDGC r1:GXTSXTXC r2:TDSSDGTT r3:GTDTGSCS r4:SSCGXCDT r5:SDCCDCXX r6:CDGGXSDS
#104 Lv08 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=820p(384c)+9o 491ms
  r0:DDCCTDST r1:GXTSXDGC r2:TDSSDGXC r3:GTDTGSCS r4:SSCGXCDT r5:SDCCDCXX r6:CDGGXSDS
#105 Lv08 T07 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=941p(384c)+9o 619ms
  r0:DDCCTCCT r1:GXTSTTSC r2:TDSSGSGC r3:GTDTGSCS r4:SSCGXCDT r5:SDCCDCXX r6:CDGGXSDS
#106 Lv08 T08 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=928p(384c)+9o 400ms
  r0:DDCDTTCT r1:GXTSTTSC r2:TDSSDSGC r3:GTDTTSCS r4:SSCXTCDT r5:SDCCDCXX r6:CDGGXSDS
#107 Lv08 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=961p(384c)+9o 490ms
  r0:XXDCSCCS r1:GXTSTTSC r2:TDSSDSGC r3:GTDTTSCS r4:SSCXTCDT r5:SDCCDCXX r6:CDGGXSDS
#108 Lv08 T10 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=1041p(384c)+9o 483ms
  r0:TTDDTDDS r1:GTDDCTSC r2:TGTCGSGC r3:GTSTCSCS r4:SSCXSCDT r5:SDCCDCXX r6:CDGGXSDS
#109 Lv08 T11 [combat] reply={"m":11} -> move 11 | tok=947p(384c)+5o 504ms
  r0:CTDDTDDS r1:STDDCTSC r2:DGTCGSGC r3:TCSTCSCS r4:SSCXSCDT r5:SDCCDCXX r6:CDGGXSDS
#110 Lv08 T12 [combat] reply={"m":8} -> move 8 | tok=1032p(384c)+5o 498ms
  r0:DTCDGSDS r1:GDTTDCSC r2:SDGTDTGC r3:DTXDCXCS r4:TGDDGDDT r5:SDDXGDXX r6:CDGGXSDS
#111 Lv08 T13 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=894p(384c)+9o 395ms
  r0:DTCTGSDG r1:GDTXDCSS r2:SDGSTTGX r3:DTXDCXSS r4:TGDTGDDT r5:SDDXGDXX r6:CDGGXSDS
#112 Lv08 T14 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=831p(384c)+9o 884ms
  r0:DTXGDGTC r1:GTSTGXCG r2:SDCXGSGS r3:DDTXDCDX r4:TTGGXTDS r5:SGXSCXST r6:CDDTGDGX
#113 Lv08 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=799p(384c)+9o 374ms
  r0:DTTSTGTC r1:DCXCTXCG r2:GSSXCSGS r3:SDCDDCDX r4:DDGCTTDS r5:SGXSCXST r6:CDDTGDGX
#114 Lv08 T16 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=911p(384c)+9o 443ms
  r0:DXTDGGTC r1:DCXDSGCG r2:GSSCTXGS r3:SDCXCSCX r4:DDGCTTDS r5:SGXSCXST r6:CDDTGDGX
#115 Lv08 T17 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=776p(384c)+9o 487ms
  r0:DGSCCDGD r1:DSTDCGTC r2:GCXDSXCS r3:SXSXTSCX r4:DCGCTTDS r5:SSXSCXST r6:CGDTGDGX
#116 Lv08 T18 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=796p(384c)+9o 400ms
  r0:DTTXCDGD r1:DGSCCGTC r2:GTCDSXCS r3:SCDDTSCX r4:DCGCTTDS r5:SSXSCXST r6:CGDTGDGX
#117 Lv08 T19 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=792p(384c)+9o 489ms
  r0:XCTCCDGD r1:DGXGCGTC r2:DCDSSXCS r3:GGSDTSCX r4:STCXTTDS r5:DCGXCXST r6:CGDTGDGX
#118 Lv08 T20 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=754p(384c)+9o 377ms
  r0:XCGDXDTD r1:DGTCCGDT r2:DCXGCXTS r3:GGDDTSGX r4:STCXTTDS r5:DCGXCXST r6:CGDTGDGX
#119 Lv08 T21 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=851p(384c)+9o 702ms
  r0:XDXSDSGC r1:XTSGDDTT r2:SCTSTSSD r3:CTGDCTCC r4:GGXSSDGS r5:CDSTCCTT r6:SDDTSTGT
#120 Lv08 T21 [bounty_draft] reply={"p":1} -> pick 1 | tok=681p(384c)+5o 559ms
#121 Lv09 T01 [combat] reply={"m":8} -> move 8 | tok=950p(384c)+5o 440ms
  r0:DGDXTXDT r1:CXCSDGXX r2:CXTDTGXC r3:XSSCDXSD r4:SDGSSCCD r5:GCSDSDCT r6:XSSXXTDC
#122 Lv09 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=887p(384c)+9o 401ms
  r0:DGTXTXDT r1:CXTSDGXX r2:CXSDTGXC r3:XSTCDXSD r4:SDDGSCCD r5:GCCDSDCT r6:XSTXXTDC
#123 Lv09 T03 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=886p(384c)+9o 395ms
  r0:DXTXTDDT r1:CTTSDGDX r2:CTSDTGXC r3:SGTCDXSD r4:SDDGSCCD r5:GCCDSDCT r6:XSTXXTDC
#124 Lv09 T04 [combat] reply={"m":6} -> move 6 | tok=857p(384c)+5o 392ms
  r0:DXDXTDDT r1:CTSSDGDX r2:CSTDTGXC r3:SGCCDXSD r4:SDDGSCCD r5:GCCDSDCT r6:XSTXXTDC
#125 Lv09 T05 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=891p(384c)+9o 520ms
  r0:DXDXTTGX r1:CTSSDDGT r2:CSTDTGDX r3:SGCCDGGC r4:SDDGSXDD r5:GCCDSCXT r6:XSTXXTSD
#126 Lv09 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=836p(384c)+9o 502ms
  r0:DXDXDXSX r1:CTSSTTCT r2:CSTDTDSX r3:SGCCDGSC r4:SDDGSXDD r5:GCCDSCXT r6:XSTXXTSD
#127 Lv09 T07 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=902p(384c)+9o 470ms
  r0:DXDXCGGC r1:CTSSDXGG r2:CSTDTDDS r3:SGCCDGCC r4:SDDGSXDD r5:GCCDSCXT r6:XSTXXTSD
#128 Lv09 T08 [combat] reply={"m":2} -> move 2 | tok=923p(384c)+5o 392ms
  r0:DCSSCXCD r1:CXSSCCXC r2:CTDXDXGS r3:SGTTCGCC r4:SDDGGXDD r5:GCCDDCXT r6:XSTXXTSD
#129 Lv09 T09 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=840p(384c)+9o 526ms
  r0:DCSSTDTD r1:CXSSCXXD r2:CTDXDXGS r3:SGTTCGCC r4:SDDGGXDD r5:GCCDDCXT r6:XSTXXTSD
#130 Lv09 T10 [combat] reply={"m":6} -> move 6 | tok=855p(384c)+5o 486ms
  r0:DCSTSSTS r1:CXSDTDTD r2:CTDXCSXD r3:SGTXDGGS r4:SDDTCXCC r5:GCCDDCXT r6:XSTXXTSD
#131 Lv09 T11 [combat] reply={"m":5} -> move 5 | tok=861p(384c)+5o 401ms
  r0:DCSTCDXX r1:CXSDSSTS r2:CTDXTDTD r3:SGTXCSXD r4:SDDTDGGS r5:GCCDDXXT r6:XSTXXTSD
#132 Lv09 T12 [combat] reply={"m":2} -> move 2 | tok=890p(384c)+5o 501ms
  r0:DCXSXDXX r1:CCSTCSTS r2:CXSDSDTD r3:STDXTSXD r4:SGTXCGGS r5:GCCTDXXT r6:XSTXXTSD
#133 Lv09 T12 [bounty_draft] reply={"p":0} -> pick 0 | tok=690p(384c)+5o 464ms
#134 Lv10 T01 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=1009p(384c)+9o 405ms
  r0:CTXTCTGD r1:SSDCDDSX r2:XXCXXSCS r3:DDXCCTXG r4:GTDDXCGG r5:CDGXDXGC r6:CCGSCCXX
#135 Lv10 T02 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=948p(384c)+9o 514ms
  r0:SGTCTTGD r1:TTDSCDSX r2:CTGTGSCS r3:SSXCDTXG r4:GTDDXCGG r5:CDGXDXGC r6:CCGSCCXX
#136 Lv10 T03 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=934p(384c)+9o 390ms
  r0:DSXDTXGD r1:SSDXSTSX r2:CTDCTDCS r3:SSGSCSXG r4:GTXTGTGG r5:CDGCDCGC r6:CCGSCCXX
#137 Lv10 T04 [combat] reply={"m":8} -> move 8 | tok=899p(384c)+5o 622ms
  r0:DSSDTXGD r1:SSDXSTSS r2:CTTCTDCT r3:SSXSCSXD r4:GTDTGTGX r5:CDDCDCCS r6:CCXSCCXX
#138 Lv10 T05 [combat] reply={"m":0} -> move 0 | tok=808p(384c)+5o 456ms
  r0:DDSSDGSD r1:SSDDTXGS r2:CTTXSTST r3:SSXCTDCD r4:GTDSCSXX r5:CDDTGTGS r6:CCXSDCXX
#139 Lv10 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=802p(384c)+9o 404ms
  r0:DXXTGGSD r1:SGGSDXGS r2:CTTXTTST r3:SSXCTDCD r4:GTDSCSXX r5:CDDTGTGS r6:CCXSDCXX
#140 Lv10 T07 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=812p(384c)+9o 413ms
  r0:DXXTDTTD r1:SGGSGGTG r2:CTTXDXXG r3:SSXCTDCD r4:GTDSCSXX r5:CDDTGTGS r6:CCXSDCXX
#141 Lv10 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=756p(384c)+9o 500ms
  r0:DCSCTGSD r1:SGGSDTTG r2:CTTDGGTG r3:SSXCTDCD r4:GTDSCSXX r5:CDDTGTGS r6:CCXSDCXX
#142 Lv10 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=739p(384c)+9o 390ms
  r0:DCSDCCGD r1:SGGSCTSG r2:CTTDDGST r3:SSXCTDCD r4:GTDSCSXX r5:CDDTGTGS r6:CCXSDCXX
#143 Lv10 T10 [combat] reply={"m":0} -> move 0 | tok=797p(384c)+5o 419ms
  r0:DSSXTXGD r1:SCSXDCSG r2:CGGDSTST r3:SSXSGGCD r4:GTDSDSXX r5:CDDTGTGS r6:CCXSDCXX
#144 Lv10 T11 [combat] reply={"m":2} -> move 2 | tok=840p(384c)+5o 473ms
  r0:XXCXTXGD r1:SGCXDCSG r2:DCSDSTST r3:CGGXGGCD r4:GTDSDSXX r5:CDDTGTGS r6:CCXSDCXX
#145 Lv10 T12 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=851p(384c)+9o 400ms
  r0:CTCXDXGD r1:XGGTDCSG r2:SXSXTTST r3:DGCTGGCD r4:GTDSGSXX r5:CDDTDGGS r6:CCXSTCXX
#146 Lv10 T13 [combat] reply={"m":0} -> move 0 | tok=861p(384c)+5o 401ms
  r0:CXCSTSGD r1:XTCDDXSG r2:SGGCDCST r3:DXSCGGCD r4:GGCTGSXX r5:CTDSTGGS r6:CCXSTCXX
#147 Lv10 T14 [combat] reply={"m":6} -> move 6 | tok=877p(384c)+5o 431ms
  r0:CXCSTCCS r1:XTCDDGDD r2:SGGCDCXT r3:DXSCGGCD r4:GGCTGSXX r5:CTDSTGGS r6:CCXSTCXX
#148 Lv10 T15 [combat] reply={"m":3} -> move 3 | tok=847p(384c)+5o 464ms
  r0:CXCCSGCS r1:XTCXSSCD r2:SGGSTCGT r3:DXSCDGXD r4:GGCTSGCX r5:CTDSTSCS r6:CCXSTSGX
#149 Lv10 T16 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=856p(384c)+9o 670ms
  r0:CXCCSDSS r1:XTCXSTDD r2:SGGSTGTT r3:DXSCDDGD r4:GGCTSXXC r5:CTDSTGSS r6:CCXSTGGX
#150 Lv10 T17 [combat] reply={"m":2} -> move 2 | tok=940p(384c)+5o 418ms
  r0:CXCCDSDG r1:XTCXSDSS r2:SGGSSGDD r3:DXSCDDGD r4:GGCTSXXC r5:CTDSTGSS r6:CCXSTGGX
#151 Lv10 T18 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=894p(384c)+9o 519ms
  r0:CXCCTCXS r1:XTCXGGTG r2:SGGSSGDD r3:DXSCDDGD r4:GGCTSXXC r5:CTDSTGSS r6:CCXSTGGX
#152 Lv10 T19 [combat] reply={"m":6} -> move 6 | tok=971p(384c)+5o 483ms
  r0:CXCCTDXD r1:XTCXTCXS r2:SGGSGGTG r3:DXSCSGGD r4:GGCTSXXC r5:CTDSTGSS r6:CCXSTGGX
#153 Lv10 T19 [power_draft] reply={"p":1} -> pick 1 | tok=724p(384c)+5o 507ms
#154 Lv11 T01 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=929p(384c)+9o 483ms
  r0:GXSGGTST r1:TDSDSCDX r2:TGCCDCSD r3:DCDGDTXX r4:XSTTGXTS r5:DGXTDTTX r6:XTSSXDCG
#155 Lv11 T02 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=874p(384c)+9o 494ms
  r0:GSDTGGXD r1:TXGXGTST r2:TDXXSTDX r3:DGTGTCSD r4:XSDDGCTS r5:DGXTSTTX r6:XTSSXDCG
#156 Lv11 T03 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=915p(384c)+9o 551ms
  r0:GCGDXGTD r1:TSDTGGXT r2:TDGXGTSX r3:DGTGSTDD r4:XSDDTCSS r5:DGXSGCTX r6:XTSSXDCG
#157 Lv11 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=967p(384c)+9o 634ms
  r0:GCGDXCTD r1:TSDTGXXT r2:TDGXGDCX r3:DGTGSGDD r4:XSDDCGSS r5:DGXSGCTX r6:XTSSXDCG
#158 Lv11 T05 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=902p(384c)+9o 512ms
  r0:GCGDTTSD r1:TSDTTCDD r2:TDGXCCTT r3:DGTGSGCX r4:XSDDCGSS r5:DGXSGCTX r6:XTSSXDCG
#159 Lv11 T06 [combat] reply={"m":1} -> move 1 | tok=916p(384c)+5o 499ms
  r0:GXSDDCSD r1:TCGXCTDD r2:TSDDTCTT r3:DDTXSGCX r4:XSDDCGSS r5:DGXSGCTX r6:XTSSXDCG
#160 Lv11 T07 [combat] reply={"m":9} -> move 9 | tok=927p(384c)+5o 407ms
  r0:GXSDGXGS r1:TCGXDCSD r2:TSDDCCDT r3:DDTXSGCX r4:XSDDCGSS r5:DGXSGCTX r6:XTSSXDCG
#161 Lv11 T08 [combat] reply={"m":0} -> move 0 | tok=879p(384c)+5o 715ms
  r0:GCGTGDGS r1:TXSDDGSD r2:TCGXCSDT r3:DSTXSXCX r4:XSDDCCSS r5:DGXSCCTX r6:XTSSXDCG
#162 Lv11 T09 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=946p(384c)+9o 578ms
  r0:GCGCXGSD r1:TXSGXCGD r2:TCGCCSDT r3:DSTGSXCX r4:XSDDCCSS r5:DGXSCCTX r6:XTSSXDCG
#163 Lv11 T10 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=966p(384c)+9o 698ms
  r0:GCGCXGST r1:TXSGXCGG r2:TCGCCSGT r3:DSTGSXCX r4:XSDDCCSS r5:DGXSCCTX r6:XTSSXDCG
#164 Lv11 T11 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=1028p(384c)+9o 492ms
  r0:GCGCXSTT r1:TXSGXCST r2:TCGCCXGG r3:DSTGSGGT r4:XSDDCGCX r5:DGXSCCTX r6:XTSSXXDG
#165 Lv11 T11 [bounty_draft] reply={"p":2} -> pick 2 | tok=716p(384c)+5o 486ms
#166 Lv12 T01 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=954p(384c)+9o 428ms
  r0:TCCTSDCC r1:XXSSTDDS r2:DGXXDGXG r3:CDGTGXGS r4:SSDXSDCS r5:TSSGTDXX r6:DXCXTSCS
#167 Lv12 T02 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=919p(384c)+9o 466ms
  r0:TDGGDSDC r1:XCCTSDCS r2:DGSSTGXG r3:CDGTGXGS r4:SSDXSDCS r5:TSSGTDXX r6:DXCXTSCS
#168 Lv12 T03 [combat] reply={"m":13} -> move 13 | tok=1032p(384c)+5o 406ms
  r0:TDGCCGTD r1:XCTGTCTS r2:DCSTSSCG r3:CDSTTXXS r4:SSDXSDCS r5:TSSGTDXX r6:DXCXTSCS
#169 Lv12 T04 [combat] reply={"m":1} -> move 1 | tok=939p(384c)+5o 398ms
  r0:CTGCCGTD r1:TDXGTCTS r2:XCCTSSCG r3:DCGTTXXS r4:CDTXSDCS r5:TSDGTDXX r6:DXCXTSCS
#170 Lv12 T05 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=925p(384c)+9o 501ms
  r0:CTGXCGTS r1:TDXCGCTG r2:XCCTSSCT r3:DCGCTXXD r4:CDTXSDCS r5:TSDGTDXG r6:DXCXTSCX
#171 Lv12 T06 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=866p(384c)+9o 522ms
  r0:CSTXCGXS r1:TTGXGCTG r2:XDXCSSTC r3:DCGTTXXD r4:CDTXSDCS r5:TSDGTDXG r6:DXCXTSCX
#172 Lv12 T07 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=921p(384c)+9o 458ms
  r0:CDTXCGXS r1:TCGCGCTG r2:XSCTSSTC r3:CSGTTXXD r4:CTTXSDCS r5:TSDGTDXG r6:DXCXTSCX
#173 Lv12 T08 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=869p(384c)+9o 391ms
  r0:CDTTGDSS r1:TCGSCGXG r2:XSCCGCTC r3:CSGTSSTD r4:CTXCSDCS r5:TSDGTDXG r6:DXCXTSCX
#174 Lv12 T09 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=915p(384c)+9o 408ms
  r0:CDSSTGSS r1:TCTTGDXG r2:XSGSGGTC r3:CSGTSSTD r4:CTXCSDCS r5:TSDGTDXG r6:DXCXTSCX
#175 Lv12 T10 [combat] reply={"t":1,"m":11} -> tmove 1 11 | tok=984p(384c)+9o 494ms
  r0:CDXSSGSS r1:TCGDTDXG r2:XSTTCDTC r3:CSGTTSTD r4:CTXCGDCS r5:TSDGTDXG r6:DXCXTSCX
#176 Lv12 T11 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=969p(384c)+9o 410ms
  r0:CCDSSGSS r1:TCCDTDXG r2:XTGTCDTC r3:CDXTTSTD r4:CCXCGDCS r5:TTDGTDXG r6:DXCXTSCX
#177 Lv12 T12 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=905p(384c)+9o 490ms
  r0:CCSDGCST r1:TCCSTGXG r2:XTGTGDTC r3:CDXTSSTD r4:CCXCTDCS r5:TTDGCDXG r6:DXCXGSCX
#178 Lv12 T13 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=943p(384c)+9o 397ms
  r0:DTGSSCST r1:CDDTSSXG r2:TGDDXDTC r3:XTCGSSTD r4:CDSDTDCS r5:TTDGCDXG r6:DXCXGSCX
#179 Lv12 T14 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=913p(384c)+9o 508ms
  r0:DTGDCSGT r1:CDDTSCXG r2:TGDDXDTC r3:XTCGSSTD r4:CDSDTDCS r5:TTDGCDXG r6:DXCXGSCX
#180 Lv12 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=808p(384c)+9o 491ms
  r0:DSDXDSGT r1:CTXXCCXG r2:TDGDSXTC r3:XGDTSSTD r4:CTCGTDCS r5:TTSGCDXG r6:DXCXGSCX
#181 Lv12 T16 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=870p(384c)+9o 490ms
  r0:DGCSXCGT r1:CSGCSSXG r2:TTDXCXTC r3:XGGTSCTD r4:CTCGTDCS r5:TTSGCSXG r6:DXCXGSCX
#182 Lv12 T17 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=792p(384c)+9o 381ms
  r0:DXCTXCGT r1:CSGXSSXG r2:TCDDCXTC r3:XGGSSCTD r4:CSCCTDCS r5:TGSXCSXG r6:DXCTXSCX
```

</details>
