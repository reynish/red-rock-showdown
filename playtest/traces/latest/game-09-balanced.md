# Game 09 · DEPUTY (Balanced) — DEFEAT @ LV 15

- **Agent:** `DEPUTY` (Balanced persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 15** (`defeat`, Level `15/15`, Stage `3`)
- **Final Hero:** LV `15` | HP `0/240` | SHD `0` | ATK `46` | Mult `1.9x`
- **Final Powers (3/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] GATLING VOLLEY` (T3 tonic, 15g) · `[2] DUST CLOAK` (T1 cactus, 6g)
- **Bounties Picked (12):** `iron_sights`, `bandolier_charge`, `iron_sights`, `iron_sights`, `saloon_tonic`, `bandolier_charge`, `saloon_tonic`, `bandolier_charge`, `bandolier_charge`, `bandolier_charge`, `iron_sights`, `bandolier_charge`
- **Combat Telemetry:** `221` swaps | `48` extra turns | `4901` dmg dealt | `1423` dmg taken
- **LLM Usage & Timing:** `235` decisions (`0` fallbacks) | Prompt `210,974` tok (Cached `90,368` tok, `42.8%`) | Completion `1,799` tok | Total `212,773` tok | `109.76s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 2` — (2,4-3,4) 3X ~18dmg | Dealt 18 dmg; Took 10 dmg |
| 2 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `tmove 0 0` — (0,6-0,7) 3X ~18dmg | Dealt 18 dmg |
| 3 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 32/68hp | `tmove 0 0` — (1,5-1,6) 3C | (1,5-1,6) 3C |
| 4 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 32/68hp | `tmove 0 0` — (2,1-2,2) 3S | Took 10 dmg |
| 5 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 32/68hp | `tmove 0 3` — (2,4-2,5) 3D | (2,4-2,5) 3D |
| 6 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 32/68hp | `move 2` — (2,4-3,4) 3S | Took 10 dmg |
| 7 | 1 | `combat` | 150/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 32/68hp | `move 7` — (4,4-4,5) 3X ~18dmg | Dealt 18 dmg |
| 8 | 1 | `combat` | 150/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 14/68hp | `move 5` — (4,5-5,5) 3S | (4,5-5,5) 3S |
| 9 | 1 | `combat` | 150/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 14/68hp | `tmove 0 0` — (3,3-4,3) 3X ~18dmg | Dealt 14 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 10 | 1 | `bounty_draft` | 150/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 2 (HP 150->180) |
| 11 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `tmove 0 6` — (4,1-5,1) 3X ~22dmg | Dealt 22 dmg; Took 27 dmg |
| 12 | 2 | `combat` | 153/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 65/87hp | `move 6` — (3,0-3,1) 5T +TURN | +1 EXTRA TURN |
| 13 | 2 | `combat` | 153/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 65/87hp | `move 5` — (5,4-5,5) 4C +TURN | +1 EXTRA TURN |
| 14 | 2 | `combat` | 153/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 65/87hp | `tmove 0 2` — (2,2-3,2) 3X ~22dmg | Dealt 22 dmg |
| 15 | 2 | `combat` | 153/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 43/87hp | `tmove 0 0` — (0,0-1,0) 3G +3gold | (0,0-1,0) 3G +3gold |
| 16 | 2 | `combat` | 153/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 43/87hp | `move 1` — (1,1-2,1) 3S | (1,1-2,1) 3S |
| 17 | 2 | `combat` | 153/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 43/87hp | `tmove 0 1` — (1,0-1,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 43 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 18 | 2 | `bounty_draft` | 153/180hp 22atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 3 (HP 153->180) |
| 19 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 0` — (1,3-1,4) 3T | (1,3-1,4) 3T |
| 20 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,3-0,4) 3D | (0,3-0,4) 3D |
| 21 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 3` — (2,0-2,1) 4D +TURN | +1 EXTRA TURN |
| 22 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,4-1,4) 3S | Dealt 29 dmg |
| 23 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 48/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,1-1,1) 3T | Took 11 dmg |
| 24 | 3 | `combat` | 169/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 48/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 6` — (2,3-2,4) 3D+3S | Took 25 dmg |
| 25 | 3 | `combat` | 144/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 48/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,3-1,3) 3X ~24dmg | Dealt 24 dmg; Took 11 dmg |
| 26 | 3 | `combat` | 133/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 24/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,0-0,1) 3X ~24dmg | Dealt 24 dmg; KO'd DUST DRIFTER |
| 27 | 3 | `combat` | 133/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 8` — (5,4-6,4) 3C | Took 11 dmg |
| 28 | 3 | `combat` | 122/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `move 1` — (1,3-1,4) 3S | (1,3-1,4) 3S |
| 29 | 3 | `combat` | 122/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `move 0` — (0,1-0,2) 3X ~24dmg | Dealt 24 dmg |
| 30 | 3 | `combat` | 122/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 53/77hp | `move 1` — (1,2-2,2) 3S | (1,2-2,2) 3S |
| 31 | 3 | `combat` | 122/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 53/77hp | `tmove 1 3` — (4,5-4,6) 3G+3C +3gold | (4,5-4,6) 3G+3C +3gold |
| 32 | 3 | `combat` | 122/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 53/77hp | `tmove 1 4` — (3,5-4,5) 3X ~24dmg | Dealt 53 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 33 | 3 | `bounty_draft` | 122/180hp 24atk · [0]SNAP SHOT(T1 3/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 4 (HP 122->158) |
| 34 | 4 | `combat` | 158/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `move 16` — (4,3-4,4) 4X ~41dmg +TURN | Dealt 41 dmg; +1 EXTRA TURN |
| 35 | 4 | `combat` | 158/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 57/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 4` — (3,3-4,3) 5G +TURN +5gold | Dealt 34 dmg; +1 EXTRA TURN |
| 36 | 4 | `combat` | 158/180hp 28atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 23/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (2,1-3,1) 3D+3C | (2,1-3,1) 3D+3C |
| 37 | 4 | `combat` | 158/180hp 28atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 23/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 9` — (5,1-6,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 76 dmg; KO'd CATTLE RUSTLER |
| 38 | 4 | `combat` | 158/180hp 28atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 28/81hp | `tmove 1 0` — (2,5-3,5) 3D | (2,5-3,5) 3D |
| 39 | 4 | `combat` | 158/180hp 28atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 28/81hp | `move 0` — (0,4-1,4) 3T | Took 11 dmg |
| 40 | 4 | `combat` | 147/180hp 28atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 28/81hp | `tmove 1 0` — (2,1-3,1) 3S | Took 11 dmg |
| 41 | 4 | `combat` | 136/180hp 28atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 28/81hp | `move 0` — (0,2-1,2) 3S | (0,2-1,2) 3S |
| 42 | 4 | `combat` | 136/180hp 28atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 28/81hp | `tmove 1 0` — (0,4-0,5) 3G +3gold | (0,4-0,5) 3G +3gold |
| 43 | 4 | `combat` | 136/180hp 28atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 28/81hp | `tmove 1 0` — (1,1-2,1) 3T | (1,1-2,1) 3T |
| 44 | 4 | `combat` | 136/180hp 28atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 28/81hp | `tmove 1 0` — (0,3-0,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 28 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 45 | 4 | `bounty_draft` | 136/180hp 28atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 5 (HP 136->172) |
| 46 | 5 | `combat` | 172/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 3` — [target 1] (2,1-2,2) 3D | Targeted [1] CATTLE RUSTLER; (2,1-2,2) 3D |
| 47 | 5 | `combat` | 172/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 103/103hp | `tmove 1 8` — (3,4-4,4) 3S+3C | (3,4-4,4) 3S+3C |
| 48 | 5 | `combat` | 172/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 103/103hp | `tmove 1 0` — (0,3-0,4) 3X ~32dmg | Dealt 32 dmg; Took 34 dmg |
| 49 | 5 | `combat` | 138/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 71/103hp | `tmove 1 1` — (0,4-1,4) 3X ~32dmg | Dealt 32 dmg |
| 50 | 5 | `combat` | 138/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 39/103hp | `tmove 1 12` — (6,5-6,6) 3S | (6,5-6,6) 3S |
| 51 | 5 | `combat` | 138/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 39/103hp | `tmove 1 7` — (4,2-4,3) 5G +TURN +5gold | +1 EXTRA TURN |
| 52 | 5 | `combat` | 138/180hp 32atk · [0]SNAP SHOT(T1 5/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 39/103hp | `tmove 1 1` — (1,6-1,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 39 dmg; KO'd CATTLE RUSTLER |
| 53 | 5 | `combat` | 138/180hp 32atk · [0]SNAP SHOT(T1 2/6) | [0]*SALOON BRAWLER 141/141hp | `move 11` — (4,5-4,6) 4T +TURN | Dealt 38 dmg; +1 EXTRA TURN |
| 54 | 5 | `combat` | 138/180hp 32atk · [0]SNAP SHOT(T1 2/6) | [0]*SALOON BRAWLER 103/141hp | `move 0` — (0,5-1,5) 3X ~32dmg | Dealt 32 dmg |
| 55 | 5 | `combat` | 138/180hp 32atk · [0]SNAP SHOT(T1 2/6) | [0]*SALOON BRAWLER 71/141hp | `tmove 0 0` — (1,5-1,6) 3C | (1,5-1,6) 3C |
| 56 | 5 | `combat` | 138/180hp 32atk · [0]SNAP SHOT(T1 2/6) | [0]*SALOON BRAWLER 71/141hp | `tmove 0 3` — (5,0-5,1) 3X ~32dmg | Dealt 32 dmg |
| 57 | 5 | `combat` | 138/180hp 32atk · [0]SNAP SHOT(T1 5/6) | [0]*SALOON BRAWLER 39/141hp | `tmove 0 0` — (3,0-4,0) 3D | (3,0-4,0) 3D |
| 58 | 5 | `combat` | 138/180hp 32atk · [0]SNAP SHOT(T1 5/6) | [0]*SALOON BRAWLER 39/141hp | `tmove 0 2` — (4,4-4,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 39 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 59 | 5 | `power_draft` | 138/180hp 32atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 2` — Drafted GATLING VOLLEY (T3 tonic) | Drafted GATLING VOLLEY (T3 tonic); Started Lv 6 (HP 138->174) |
| 60 | 6 | `combat` | 174/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 1` — (0,3-1,3) 3X ~32dmg+3C | Dealt 32 dmg |
| 61 | 6 | `combat` | 174/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15) | [0]*DUST OUTLAW 81/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 5` — (4,2-4,3) 3S | (4,2-4,3) 3S |
| 62 | 6 | `combat` | 174/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15) | [0]*DUST OUTLAW 81/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 1` — (2,5-3,5) 3D | Took 14 dmg |
| 63 | 6 | `combat` | 160/180hp 32atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 0/15) | [0]*DUST OUTLAW 81/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 1` — (3,6-3,7) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 61 dmg; +1 EXTRA TURN |
| 64 | 6 | `combat` | 160/180hp 32atk · [0]SNAP SHOT(T1 1/6), [1]GATLING VOLLEY(T3 0/15) | [0]*DUST OUTLAW 20/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (0,5-1,5) 3T +3tonic | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 65 | 6 | `combat` | 140/180hp 32atk · [0]SNAP SHOT(T1 1/6), [1]GATLING VOLLEY(T3 3/15) | [0]*DUST OUTLAW 20/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 1` — (3,4-4,4) 3T +3tonic | Took 14 dmg |
| 66 | 6 | `combat` | 126/180hp 32atk · [0]SNAP SHOT(T1 1/6), [1]GATLING VOLLEY(T3 6/15) | [0]*DUST OUTLAW 20/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 2` — (2,3-2,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 67 | 6 | `combat` | 126/180hp 32atk · [0]SNAP SHOT(T1 5/6), [1]GATLING VOLLEY(T3 6/15) | [0]*DUST OUTLAW 20/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (1,4-2,4) 3X ~32dmg+3D | Dealt 58 dmg; KO'd DUST OUTLAW |
| 68 | 6 | `combat` | 126/180hp 32atk · [0]SNAP SHOT(T1 5/6), [1]GATLING VOLLEY(T3 6/15) | [1]*DUST DRIFTER 52/90hp | `move 0` — (0,1-1,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 52 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 69 | 6 | `bounty_draft` | 126/180hp 32atk · [0]SNAP SHOT(T1 2/6), [1]GATLING VOLLEY(T3 6/15) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 7 (HP 126->200) |
| 70 | 7 | `combat` | 200/210hp 32atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 11` — (4,5-5,5) 4D +TURN | +1 EXTRA TURN |
| 71 | 7 | `combat` | 200/210hp 32atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 0/15) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 1` — (2,2-2,3) 4T +TURN +4tonic | +1 EXTRA TURN |
| 72 | 7 | `combat` | 200/210hp 32atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 4/15) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 5` — (5,5-6,5) 4S +TURN | +1 EXTRA TURN |
| 73 | 7 | `combat` | 200/210hp 32atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 4/15) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 0` — (0,3-0,4) 3S | Took 15 dmg |
| 74 | 7 | `combat` | 185/210hp 32atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 4/15) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 0` — (0,0-1,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 61 dmg |
| 75 | 7 | `combat` | 185/210hp 32atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 4/15) | [0]*RATTLER BANDIT 67/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 10` — (4,4-4,5) 4S +TURN | +1 EXTRA TURN |
| 76 | 7 | `combat` | 185/210hp 32atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 4/15) | [0]*RATTLER BANDIT 67/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 9` — (6,2-6,3) 3X ~32dmg | Dealt 67 dmg; KO'd RATTLER BANDIT |
| 77 | 7 | `combat` | 185/210hp 32atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 7/15) | [1]*DUST OUTLAW 118/118hp (3/9) | `tmove 1 2` — (1,3-1,4) 3X ~32dmg | Dealt 32 dmg |
| 78 | 7 | `combat` | 185/210hp 32atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 7/15) | [1]*DUST OUTLAW 86/118hp (6/9) | `move 1` — (1,2-1,3) 3T +3tonic | (1,2-1,3) 3T +3tonic |
| 79 | 7 | `combat` | 185/210hp 32atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 10/15) | [1]*DUST OUTLAW 86/118hp (6/9) | `tmove 1 10` — (5,4-5,5) 3T +3tonic | (5,4-5,5) 3T +3tonic |
| 80 | 7 | `combat` | 185/210hp 32atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 13/15) | [1]*DUST OUTLAW 86/118hp (6/9) | `move 5` — (2,5-2,6) 3T FIRE:GATLING_VOLLEY | Cast GATLING VOLLEY; Dealt 86 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 81 | 7 | `bounty_draft` | 185/210hp 32atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 1/15) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 8 (HP 185->210) |
| 82 | 8 | `combat` | 210/210hp 34atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 5` — (5,3-6,3) 3G+3T +3gold +3tonic | Took 17 dmg |
| 83 | 8 | `combat` | 193/210hp 34atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 3/15) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 4` — (4,4-4,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 73 dmg; Took 17 dmg |
| 84 | 8 | `combat` | 176/210hp 34atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 3/15) | [0]*DYNAMITE KID 67/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 4` — (2,5-3,5) 4S +TURN | +1 EXTRA TURN |
| 85 | 8 | `combat` | 176/210hp 34atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 3/15) | [0]*DYNAMITE KID 67/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 2` — (2,0-2,1) 3T +3tonic | (2,0-2,1) 3T +3tonic |
| 86 | 8 | `combat` | 176/210hp 34atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 6/15) | [0]*DYNAMITE KID 67/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 0` — (1,3-1,4) 3T +3tonic | Took 17 dmg |
| 87 | 8 | `combat` | 159/210hp 34atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 9/15) | [0]*DYNAMITE KID 67/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 8` — (3,6-4,6) 3T +3tonic | (3,6-4,6) 3T +3tonic |
| 88 | 8 | `combat` | 159/210hp 34atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 12/15) | [0]*DYNAMITE KID 67/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 1` — (0,5-1,5) 4T +TURN FIRE:GATLING_VOLLEY | Cast GATLING VOLLEY; Dealt 171 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 89 | 8 | `combat` | 159/210hp 34atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 1/15) | [1]*DUST OUTLAW 20/124hp (3/9) | `tmove 1 0` — (0,2-0,3) 3X ~34dmg | Dealt 20 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 90 | 8 | `bounty_draft` | 159/210hp 34atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 1/15) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 9 (HP 159->240) |
| 91 | 9 | `combat` | 240/240hp 34atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 5` — (1,5-2,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 92 | 9 | `combat` | 240/240hp 34atk · [0]SNAP SHOT(T1 4/6), [1]GATLING VOLLEY(T3 0/15) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 2` — (0,4-0,5) 5X ~65dmg +TURN | Dealt 65 dmg; +1 EXTRA TURN |
| 93 | 9 | `combat` | 240/240hp 34atk · [0]SNAP SHOT(T1 4/6), [1]GATLING VOLLEY(T3 0/15) | [0]*DYNAMITE KID 81/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 4` — (5,0-5,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 73 dmg; Took 17 dmg |
| 94 | 9 | `combat` | 223/240hp 34atk · [0]SNAP SHOT(T1 1/6), [1]GATLING VOLLEY(T3 0/15) | [0]*DYNAMITE KID 8/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 2` — (1,4-2,4) 3D+3S | +1 EXTRA TURN |
| 95 | 9 | `combat` | 223/240hp 34atk · [0]SNAP SHOT(T1 1/6), [1]GATLING VOLLEY(T3 0/15) | [0]*DYNAMITE KID 8/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 1` — (1,4-2,4) 3T +3tonic | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 38 dmg |
| 96 | 9 | `combat` | 185/240hp 34atk · [0]SNAP SHOT(T1 4/6), [1]GATLING VOLLEY(T3 3/15) | [0]*DYNAMITE KID 8/146hp (7/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 0` — (0,2-1,2) 3T +3tonic | (0,2-1,2) 3T +3tonic |
| 97 | 9 | `combat` | 185/240hp 34atk · [0]SNAP SHOT(T1 4/6), [1]GATLING VOLLEY(T3 6/15) | [0]*DYNAMITE KID 8/146hp (7/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 1` — (2,1-3,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 8 dmg; KO'd DYNAMITE KID |
| 98 | 9 | `combat` | 185/240hp 34atk · [0]SNAP SHOT(T1 1/6), [1]GATLING VOLLEY(T3 6/15) | [1]*RATTLER BANDIT 140/140hp (6/8) | `move 13` — (4,4-5,4) 4D +TURN | Dealt 41 dmg; +1 EXTRA TURN |
| 99 | 9 | `combat` | 185/240hp 34atk · [0]SNAP SHOT(T1 1/6), [1]GATLING VOLLEY(T3 6/15) | [1]*RATTLER BANDIT 99/140hp (6/8) | `move 10` — (4,3-5,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 100 | 9 | `combat` | 185/240hp 34atk · [0]SNAP SHOT(T1 5/6), [1]GATLING VOLLEY(T3 6/15) | [1]*RATTLER BANDIT 99/140hp (6/8) | `move 12` — (4,3-5,3) 4S +TURN | Dealt 41 dmg; +1 EXTRA TURN |
| 101 | 9 | `combat` | 185/240hp 34atk · [0]SNAP SHOT(T1 5/6), [1]GATLING VOLLEY(T3 6/15) | [1]*RATTLER BANDIT 58/140hp (6/8) | `tmove 1 1` — (1,4-1,5) 3G+3C FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 58 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 102 | 9 | `bounty_draft` | 185/240hp 34atk · [0]SNAP SHOT(T1 2/6), [1]GATLING VOLLEY(T3 6/15) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 10 (HP 185->240) |
| 103 | 10 | `combat` | 240/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 9` — (5,3-6,3) 4D +TURN | +1 EXTRA TURN |
| 104 | 10 | `combat` | 240/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 1 7` — [target 1] (2,6-3,6) 3D | Targeted [1] RATTLER BANDIT; Dealt 43 dmg; Took 18 dmg |
| 105 | 10 | `combat` | 222/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 103/146hp (0/8) | `move 5` — (1,6-1,7) 3T +3tonic | (1,6-1,7) 3T +3tonic |
| 106 | 10 | `combat` | 222/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 3/15) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 103/146hp (0/8) | `tmove 1 6` — (2,4-3,4) 3T +3tonic | (2,4-3,4) 3T +3tonic |
| 107 | 10 | `combat` | 222/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 6/15) | [0]CANYON BRUTE 219/219hp (6/10) · [1]*RATTLER BANDIT 103/146hp (0/8) | `tmove 1 6` — (3,2-4,2) 4D +TURN | +1 EXTRA TURN |
| 108 | 10 | `combat` | 222/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 6/15) | [0]CANYON BRUTE 219/219hp (6/10) · [1]*RATTLER BANDIT 103/146hp (0/8) | `tmove 1 0` — (0,2-1,2) 3X ~36dmg | Dealt 36 dmg |
| 109 | 10 | `combat` | 222/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 6/15) | [0]CANYON BRUTE 219/219hp (6/10) · [1]*RATTLER BANDIT 67/146hp (3/8) | `tmove 1 3` — (2,1-3,1) 4C +TURN | +1 EXTRA TURN |
| 110 | 10 | `combat` | 222/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 6/15) | [0]CANYON BRUTE 219/219hp (6/10) · [1]*RATTLER BANDIT 67/146hp (3/8) | `tmove 1 8` — (2,4-3,4) 4D +TURN | +1 EXTRA TURN |
| 111 | 10 | `combat` | 222/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 6/15) | [0]CANYON BRUTE 219/219hp (6/10) · [1]*RATTLER BANDIT 67/146hp (3/8) | `tmove 1 7` — (3,0-3,1) 5G +TURN +5gold | +1 EXTRA TURN |
| 112 | 10 | `combat` | 222/240hp 36atk · [0]SNAP SHOT(T1 5/6), [1]GATLING VOLLEY(T3 6/15) | [0]CANYON BRUTE 219/219hp (6/10) · [1]*RATTLER BANDIT 67/146hp (3/8) | `tmove 1 3` — (1,4-1,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg; KO'd RATTLER BANDIT |
| 113 | 10 | `combat` | 222/240hp 36atk · [0]SNAP SHOT(T1 2/6), [1]GATLING VOLLEY(T3 6/15) | [0]*CANYON BRUTE 219/219hp (6/10) | `move 3` — (0,7-1,7) 3D | (0,7-1,7) 3D |
| 114 | 10 | `combat` | 222/240hp 36atk · [0]SNAP SHOT(T1 2/6), [1]GATLING VOLLEY(T3 6/15) | [0]*CANYON BRUTE 219/219hp (9/10) | `move 6` — (3,2-4,2) 3T +3tonic | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 28 dmg |
| 115 | 10 | `combat` | 194/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 7/15) | [0]*CANYON BRUTE 219/219hp (0/10) | `move 4` — (2,5-3,5) 5T +TURN +5tonic | +1 EXTRA TURN |
| 116 | 10 | `combat` | 194/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 12/15) | [0]*CANYON BRUTE 219/219hp (0/10) | `tmove 0 4` — (5,5-6,5) 3X ~36dmg+3D | Dealt 36 dmg; Took 29 dmg |
| 117 | 10 | `combat` | 165/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 12/15) | [0]*CANYON BRUTE 183/219hp (3/10) | `tmove 0 3` — (2,1-2,2) 4S +TURN | +1 EXTRA TURN |
| 118 | 10 | `combat` | 165/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 12/15) | [0]*CANYON BRUTE 183/219hp (3/10) | `move 4` — (3,3-3,4) 3S | (3,3-3,4) 3S |
| 119 | 10 | `combat` | 165/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 12/15) | [0]*CANYON BRUTE 183/219hp (6/10) | `tmove 0 0` — (1,4-2,4) 3S | Took 29 dmg |
| 120 | 10 | `combat` | 136/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 12/15) | [0]*CANYON BRUTE 183/219hp (6/10) | `tmove 0 3` — (4,2-5,2) 3T FIRE:GATLING_VOLLEY | Cast GATLING VOLLEY; Dealt 123 dmg; Enemy cast CANYON BRUTE: HEAVY BLAST; Took 28 dmg |
| 121 | 10 | `combat` | 108/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15) | [0]*CANYON BRUTE 60/219hp (0/10) | `move 0` — (2,0-2,1) 3X ~36dmg | Dealt 36 dmg |
| 122 | 10 | `combat` | 108/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15) | [0]*CANYON BRUTE 24/219hp (0/10) | `tmove 0 7` — (4,2-4,3) 3D | Took 20 dmg |
| 123 | 10 | `combat` | 88/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15) | [0]*CANYON BRUTE 24/219hp (0/10) | `move 4` — (3,4-4,4) 3S | Took 20 dmg |
| 124 | 10 | `combat` | 68/240hp 36atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 0/15) | [0]*CANYON BRUTE 24/219hp (0/10) | `tmove 0 5` — (3,3-4,3) 3G+3C FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 24 dmg; KO'd CANYON BRUTE; Cleared Lv 10 -> power_draft |
| 125 | 10 | `power_draft` | 68/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15) | (wave cleared) | `pick 0` — Drafted DUST CLOAK (T1 cactus) | Drafted DUST CLOAK (T1 cactus); Started Lv 11 (HP 68->116) |
| 126 | 11 | `combat` | 116/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 0/6) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 1 3` — [target 1] (3,1-3,2) 3X ~36dmg | Targeted [1] DUST OUTLAW; Dealt 36 dmg |
| 127 | 11 | `combat` | 116/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 0/6) | [0]BOUNTY HUNTER 188/188hp (0/9,3/9) · [1]*DUST OUTLAW 104/140hp (0/9) | `tmove 1 9` — (4,2-4,3) 3X ~36dmg | Dealt 36 dmg; Took 22 dmg |
| 128 | 11 | `combat` | 94/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 0/6) | [0]BOUNTY HUNTER 188/188hp (0/9,3/9) · [1]*DUST OUTLAW 68/140hp (3/9) | `tmove 1 3` — (1,2-1,3) 3S | (1,2-1,3) 3S |
| 129 | 11 | `combat` | 94/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 0/6) | [0]BOUNTY HUNTER 188/188hp (0/9,6/9) · [1]*DUST OUTLAW 68/140hp (3/9) | `tmove 1 9` — (4,5-5,5) 3X ~36dmg | Dealt 36 dmg |
| 130 | 11 | `combat` | 94/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 0/6) | [0]BOUNTY HUNTER 188/188hp (3/9,6/9) · [1]*DUST OUTLAW 32/140hp (3/9) | `tmove 1 6` — (3,3-3,4) 3X ~36dmg | Dealt 32 dmg; KO'd DUST OUTLAW; Took 20 dmg |
| 131 | 11 | `combat` | 74/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 0/6) | [0]*BOUNTY HUNTER 188/188hp (6/9,6/9) | `move 9` — (4,6-5,6) 3C +3cactus | Enemy cast BOUNTY HUNTER: TONIC SWIG, BOUNTY HUNTER: SNIPE; Took 58 dmg |
| 132 | 11 | `combat` | 16/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 3/6) | [0]*BOUNTY HUNTER 188/188hp (0/9,3/9) | `move 0` — (0,3-0,4) 3D+3C FIRE:DUST_CLOAK | Cast SNAP SHOT, DUST CLOAK; Dealt 86 dmg; Healed 42 HP |
| 133 | 11 | `combat` | 58/240hp +26shd 36atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 0/6) | [0]*BOUNTY HUNTER 102/188hp (3/9,3/9) | `tmove 0 0` — (2,0-3,0) 3T +3tonic | (2,0-3,0) 3T +3tonic |
| 134 | 11 | `combat` | 58/240hp +26shd 36atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 3/15), [2]DUST CLOAK(T1 0/6) | [0]*BOUNTY HUNTER 102/188hp (3/9,6/9) | `tmove 0 4` — (2,5-2,6) 4D +TURN | +1 EXTRA TURN |
| 135 | 11 | `combat` | 58/240hp +26shd 36atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 3/15), [2]DUST CLOAK(T1 0/6) | [0]*BOUNTY HUNTER 102/188hp (3/9,6/9) | `tmove 0 2` — (0,5-0,6) 5S +TURN | +1 EXTRA TURN |
| 136 | 11 | `combat` | 58/240hp +26shd 36atk · [0]SNAP SHOT(T1 5/6), [1]GATLING VOLLEY(T3 3/15), [2]DUST CLOAK(T1 0/6) | [0]*BOUNTY HUNTER 102/188hp (3/9,6/9) | `tmove 0 1` — (2,6-2,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 86 dmg; Enemy cast BOUNTY HUNTER: TONIC SWIG; Enemy healed 28 HP |
| 137 | 11 | `combat` | 58/240hp +26shd 36atk · [0]SNAP SHOT(T1 2/6), [1]GATLING VOLLEY(T3 3/15), [2]DUST CLOAK(T1 0/6) | [0]*BOUNTY HUNTER 44/188hp (3/9,0/9) | `tmove 0 7` — (4,6-4,7) 3S | Blocked 20 dmg |
| 138 | 11 | `combat` | 58/240hp +6shd 36atk · [0]SNAP SHOT(T1 2/6), [1]GATLING VOLLEY(T3 3/15), [2]DUST CLOAK(T1 3/6) | [0]*BOUNTY HUNTER 44/188hp (6/9,0/9) | `move 4` — (3,0-4,0) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 42 HP |
| 139 | 11 | `combat` | 100/240hp +32shd 36atk · [0]SNAP SHOT(T1 2/6), [1]GATLING VOLLEY(T3 3/15), [2]DUST CLOAK(T1 0/6) | [0]*BOUNTY HUNTER 44/188hp (6/9,3/9) | `tmove 0 0` — (0,3-1,3) 3S | (0,3-1,3) 3S |
| 140 | 11 | `combat` | 100/240hp +32shd 36atk · [0]SNAP SHOT(T1 2/6), [1]GATLING VOLLEY(T3 3/15), [2]DUST CLOAK(T1 0/6) | [0]*BOUNTY HUNTER 44/188hp (6/9,3/9) | `tmove 0 1` — (0,4-1,4) 3T +3tonic | (0,4-1,4) 3T +3tonic |
| 141 | 11 | `combat` | 100/240hp +32shd 36atk · [0]SNAP SHOT(T1 2/6), [1]GATLING VOLLEY(T3 6/15), [2]DUST CLOAK(T1 0/6) | [0]*BOUNTY HUNTER 44/188hp (6/9,3/9) | `tmove 0 3` — (2,6-3,6) 3S | (2,6-3,6) 3S |
| 142 | 11 | `combat` | 100/240hp +32shd 36atk · [0]SNAP SHOT(T1 2/6), [1]GATLING VOLLEY(T3 6/15), [2]DUST CLOAK(T1 0/6) | [0]*BOUNTY HUNTER 44/188hp (6/9,6/9) | `tmove 0 4` — (3,5-4,5) 3S | (3,5-4,5) 3S |
| 143 | 11 | `combat` | 100/240hp +32shd 36atk · [0]SNAP SHOT(T1 2/6), [1]GATLING VOLLEY(T3 6/15), [2]DUST CLOAK(T1 0/6) | [0]*BOUNTY HUNTER 44/188hp (6/9,6/9) | `tmove 0 2` — (0,4-1,4) 4D +TURN | +1 EXTRA TURN |
| 144 | 11 | `combat` | 100/240hp +32shd 36atk · [0]SNAP SHOT(T1 2/6), [1]GATLING VOLLEY(T3 6/15), [2]DUST CLOAK(T1 0/6) | [0]*BOUNTY HUNTER 44/188hp (6/9,6/9) | `tmove 0 1` — (1,4-2,4) 3T +3tonic | +1 EXTRA TURN |
| 145 | 11 | `combat` | 100/240hp +32shd 36atk · [0]SNAP SHOT(T1 2/6), [1]GATLING VOLLEY(T3 9/15), [2]DUST CLOAK(T1 4/6) | [0]*BOUNTY HUNTER 44/188hp (6/9,6/9) | `move 0` — (1,3-1,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 42 HP |
| 146 | 11 | `combat` | 142/240hp +58shd 36atk · [0]SNAP SHOT(T1 2/6), [1]GATLING VOLLEY(T3 9/15), [2]DUST CLOAK(T1 1/6) | [0]*BOUNTY HUNTER 44/188hp (6/9,6/9) | `tmove 0 0` — (0,6-1,6) 3S | (0,6-1,6) 3S |
| 147 | 11 | `combat` | 142/240hp +58shd 36atk · [0]SNAP SHOT(T1 2/6), [1]GATLING VOLLEY(T3 9/15), [2]DUST CLOAK(T1 1/6) | [0]*BOUNTY HUNTER 44/188hp (6/9,6/9) | `move 2` — (2,3-2,4) 3G +3gold | Blocked 20 dmg |
| 148 | 11 | `combat` | 142/240hp +38shd 36atk · [0]SNAP SHOT(T1 5/6), [1]GATLING VOLLEY(T3 9/15), [2]DUST CLOAK(T1 1/6) | [0]*BOUNTY HUNTER 44/188hp (6/9,6/9) | `tmove 0 4` — (5,2-6,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 44 dmg; KO'd BOUNTY HUNTER; Cleared Lv 11 -> bounty_draft |
| 149 | 11 | `bounty_draft` | 142/240hp +38shd 36atk · [0]SNAP SHOT(T1 2/6), [1]GATLING VOLLEY(T3 9/15), [2]DUST CLOAK(T1 1/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 12 (HP 142->202) |
| 150 | 12 | `combat` | 202/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `tmove 1 5` — [target 1] (3,3-3,4) 4G +TURN +4gold | Targeted [1] DYNAMITE KID; +1 EXTRA TURN |
| 151 | 12 | `combat` | 202/240hp 38atk · [0]SNAP SHOT(T1 4/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 165/165hp (0/8) | `tmove 1 4` — (3,1-3,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 100 dmg; Took 20 dmg |
| 152 | 12 | `combat` | 182/240hp 38atk · [0]SNAP SHOT(T1 1/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 65/165hp (0/8) | `tmove 1 8` — (6,4-6,5) 3X ~38dmg | Dealt 38 dmg; Took 20 dmg |
| 153 | 12 | `combat` | 162/240hp 38atk · [0]SNAP SHOT(T1 1/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 27/165hp (0/8) | `tmove 1 8` — (4,3-4,4) 3S | Took 20 dmg |
| 154 | 12 | `combat` | 142/240hp 38atk · [0]SNAP SHOT(T1 1/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 27/165hp (3/8) | `tmove 1 0` — (0,3-0,4) 3X ~38dmg | Dealt 27 dmg; KO'd DYNAMITE KID |
| 155 | 12 | `combat` | 142/240hp 38atk · [0]SNAP SHOT(T1 4/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 237/237hp (3/10) | `move 4` — (3,2-4,2) 3S+3C +3cactus | (3,2-4,2) 3S+3C +3cactus |
| 156 | 12 | `combat` | 142/240hp 38atk · [0]SNAP SHOT(T1 4/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 237/237hp (6/10) | `move 3` — (4,4-5,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Dealt 46 dmg; Healed 46 HP; Enemy cast CANYON BRUTE: HEAVY BLAST; Blocked 28 dmg |
| 157 | 12 | `combat` | 188/240hp +1shd 38atk · [0]SNAP SHOT(T1 2/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 191/237hp (0/10) | `move 6` — (4,2-4,3) 4T +TURN +4tonic | +1 EXTRA TURN |
| 158 | 12 | `combat` | 188/240hp +1shd 38atk · [0]SNAP SHOT(T1 2/6), [1]GATLING VOLLEY(T3 4/15), [2]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 191/237hp (0/10) | `move 6` — (5,0-5,1) 3X ~38dmg | Dealt 38 dmg |
| 159 | 12 | `combat` | 188/240hp +1shd 38atk · [0]SNAP SHOT(T1 2/6), [1]GATLING VOLLEY(T3 4/15), [2]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 153/237hp (0/10) | `move 14` — (5,4-6,4) 4T +TURN +4tonic | +1 EXTRA TURN |
| 160 | 12 | `combat` | 188/240hp +1shd 38atk · [0]SNAP SHOT(T1 2/6), [1]GATLING VOLLEY(T3 8/15), [2]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 153/237hp (0/10) | `move 5` — (2,2-3,2) 3G+4T +TURN +3gold +4tonic | +1 EXTRA TURN |
| 161 | 12 | `combat` | 188/240hp +1shd 38atk · [0]SNAP SHOT(T1 5/6), [1]GATLING VOLLEY(T3 12/15), [2]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 153/237hp (0/10) | `move 11` — (4,4-4,5) 4S +TURN | +1 EXTRA TURN |
| 162 | 12 | `combat` | 188/240hp +1shd 38atk · [0]SNAP SHOT(T1 5/6), [1]GATLING VOLLEY(T3 12/15), [2]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 153/237hp (0/10) | `move 5` — (2,4-2,5) 3X ~38dmg+5C +TURN FIRE:DUST_CLOAK | Cast GATLING VOLLEY; Dealt 153 dmg; KO'd CANYON BRUTE; Cleared Lv 12 -> bounty_draft |
| 163 | 12 | `bounty_draft` | 188/240hp +1shd 38atk · [0]SNAP SHOT(T1 5/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 6/6) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 13 (HP 188->240) |
| 164 | 13 | `combat` | 240/240hp 40atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 0/6) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 0` — (2,3-3,3) 3X ~40dmg | Dealt 40 dmg; Enemy cast BOUNTY HUNTER: SNIPE; Took 45 dmg |
| 165 | 13 | `combat` | 195/240hp 40atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 0/6) | [0]*BOUNTY HUNTER 163/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (4/8) · [2]DUST OUTLAW 151/151hp (6/9) | `move 8` — (5,5-6,5) 4D +TURN | +1 EXTRA TURN |
| 166 | 13 | `combat` | 195/240hp 40atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 4/6) | [0]*BOUNTY HUNTER 163/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (4/8) · [2]DUST OUTLAW 151/151hp (6/9) | `move 1` — (0,6-0,7) 3X ~40dmg | Dealt 40 dmg |
| 167 | 13 | `combat` | 195/240hp 40atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 4/6) | [0]*BOUNTY HUNTER 123/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (7/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 0 5` — (3,5-4,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Dealt 48 dmg; Healed 45 HP; +1 EXTRA TURN |
| 168 | 13 | `combat` | 240/240hp +32shd 40atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 1/6) | [0]*BOUNTY HUNTER 75/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (7/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 0 2` — (1,0-1,1) 3X ~40dmg | Dealt 40 dmg |
| 169 | 13 | `combat` | 240/240hp +32shd 40atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 1/6) | [0]*BOUNTY HUNTER 35/203hp (0/9,3/9) · [1]RATTLER BANDIT 164/164hp (7/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 0 3` — (5,4-5,5) 3D | Enemy cast RATTLER BANDIT: VENOM SHOT, BOUNTY HUNTER: TONIC SWIG; Took 5 dmg (32 blocked); Enemy healed 28 HP |
| 170 | 13 | `combat` | 235/240hp 40atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 1/6) | [0]*BOUNTY HUNTER 63/203hp (7/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 0 5` — (5,5-6,5) 3X ~40dmg | Dealt 40 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 171 | 13 | `combat` | 215/240hp 40atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 1/6) | [0]*BOUNTY HUNTER 23/203hp (7/9,6/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 0` — (0,3-0,4) 3X ~40dmg | Dealt 23 dmg; KO'd BOUNTY HUNTER |
| 172 | 13 | `combat` | 215/240hp 40atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 0` — (0,0-1,0) 3X ~40dmg | Dealt 40 dmg |
| 173 | 13 | `combat` | 215/240hp 40atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 124/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 7` — (4,3-5,3) 5D +TURN | +1 EXTRA TURN |
| 174 | 13 | `combat` | 215/240hp 40atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 124/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 3` — (1,5-2,5) 3D | (1,5-2,5) 3D |
| 175 | 13 | `combat` | 215/240hp 40atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 124/164hp (6/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 9` — (5,4-5,5) 3S | (5,4-5,5) 3S |
| 176 | 13 | `combat` | 215/240hp 40atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 124/164hp (6/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 1 5` — (3,2-4,2) 3S | Took 18 dmg |
| 177 | 13 | `combat` | 197/240hp 40atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 124/164hp (6/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 1 2` — (2,2-2,3) 3D+3T +3tonic | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 178 | 13 | `combat` | 179/240hp 40atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 3/15), [2]DUST CLOAK(T1 1/6) | [1]*RATTLER BANDIT 124/164hp (0/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 1 1` — (2,2-2,3) 5C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 50 HP; +1 EXTRA TURN |
| 179 | 13 | `combat` | 229/240hp +32shd 40atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 3/15), [2]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 124/164hp (0/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 1 1` — (3,2-3,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 116 dmg; Blocked 18 dmg |
| 180 | 13 | `combat` | 229/240hp +14shd 40atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 3/15), [2]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 8/164hp (0/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 1 1` — (1,2-1,3) 3X ~40dmg | Dealt 8 dmg; KO'd RATTLER BANDIT; Took 4 dmg (14 blocked) |
| 181 | 13 | `combat` | 225/240hp 40atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 3/15), [2]DUST CLOAK(T1 0/6) | [2]*DUST OUTLAW 151/151hp (6/9) | `tmove 2 0` — (0,4-1,4) 3T+3C +3tonic +3cactus | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 182 | 13 | `combat` | 205/240hp 40atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 6/15), [2]DUST CLOAK(T1 3/6) | [2]*DUST OUTLAW 151/151hp (0/9) | `move 3` — (2,4-3,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 35 HP |
| 183 | 13 | `combat` | 240/240hp +32shd 40atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 6/15), [2]DUST CLOAK(T1 0/6) | [2]*DUST OUTLAW 151/151hp (3/9) | `move 13` — (5,2-5,3) 3T +3tonic | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 6 dmg (32 blocked) |
| 184 | 13 | `combat` | 234/240hp 40atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 9/15), [2]DUST CLOAK(T1 0/6) | [2]*DUST OUTLAW 151/151hp (0/9) | `move 0` — (0,6-1,6) 3T +3tonic | (0,6-1,6) 3T +3tonic |
| 185 | 13 | `combat` | 234/240hp 40atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 12/15), [2]DUST CLOAK(T1 0/6) | [2]*DUST OUTLAW 151/151hp (3/9) | `move 1` — (0,6-0,7) 3T FIRE:GATLING_VOLLEY | Cast GATLING VOLLEY; Dealt 151 dmg; KO'd DUST OUTLAW; Cleared Lv 13 -> bounty_draft |
| 186 | 13 | `bounty_draft` | 234/240hp 40atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 14 (HP 234->240) |
| 187 | 14 | `combat` | 240/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 2 4` — [target 2] (2,2-3,2) 4X ~64dmg +TURN | Targeted [2] DYNAMITE KID; Dealt 64 dmg; +1 EXTRA TURN |
| 188 | 14 | `combat` | 240/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]*DYNAMITE KID 113/177hp (0/8) | `tmove 2 1` — (0,1-1,1) 3X ~44dmg+3S | Dealt 44 dmg |
| 189 | 14 | `combat` | 240/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (3/9,0/9) · [2]*DYNAMITE KID 69/177hp (0/8) | `tmove 2 4` — (6,5-6,6) 3T +3tonic | Took 48 dmg |
| 190 | 14 | `combat` | 192/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 3/15), [2]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (3/9,0/9) · [2]*DYNAMITE KID 69/177hp (0/8) | `tmove 2 0` — (0,4-1,4) 3T +3tonic | (0,4-1,4) 3T +3tonic |
| 191 | 14 | `combat` | 192/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 6/15), [2]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (3/9,0/9) · [2]*DYNAMITE KID 69/177hp (3/8) | `tmove 2 0` — (4,4-4,5) 3D | (4,4-4,5) 3D |
| 192 | 14 | `combat` | 192/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 6/15), [2]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (3/9,0/9) · [2]*DYNAMITE KID 69/177hp (6/8) | `tmove 2 10` — (5,3-6,3) 3X ~44dmg | Dealt 44 dmg; Enemy cast DYNAMITE KID: TNT TOSS; Took 25 dmg |
| 193 | 14 | `combat` | 167/240hp 44atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 6/15), [2]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 255/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (6/9,0/9) · [2]*DYNAMITE KID 25/177hp (0/8) | `tmove 2 0` — (0,2-1,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 25 dmg; KO'd DYNAMITE KID |
| 194 | 14 | `combat` | 167/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 6/15), [2]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 255/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (6/9,3/9) | `tmove 0 0` — (1,3-1,4) 3X ~44dmg | Dealt 44 dmg; Took 31 dmg |
| 195 | 14 | `combat` | 136/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 6/15), [2]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 211/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (6/9,3/9) | `move 2` — (2,2-3,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 50 HP |
| 196 | 14 | `combat` | 186/240hp +32shd 44atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 6/15), [2]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 211/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (6/9,6/9) | `tmove 0 1` — (2,0-3,0) 3X ~44dmg | Dealt 44 dmg; Enemy cast BOUNTY HUNTER: SNIPE; Blocked 26 dmg |
| 197 | 14 | `combat` | 186/240hp +6shd 44atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 6/15), [2]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 167/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (0/9,6/9) | `tmove 0 5` — (3,5-4,5) 3D | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 22 dmg (6 blocked) |
| 198 | 14 | `combat` | 164/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 4/15), [2]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 167/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (4/9,6/9) | `move 7` — (3,4-3,5) 3S | (3,4-3,5) 3S |
| 199 | 14 | `combat` | 164/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 4/15), [2]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 167/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (7/9,6/9) | `tmove 0 1` — (1,5-2,5) 3X ~44dmg | Dealt 44 dmg; Enemy cast BOUNTY HUNTER: TONIC SWIG |
| 200 | 14 | `combat` | 164/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 4/15), [2]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 123/255hp (7/10) · [1]BOUNTY HUNTER 210/210hp (7/9,0/9) | `tmove 0 7` — (4,6-5,6) 3D | Enemy cast BOUNTY HUNTER: SNIPE, CANYON BRUTE: HEAVY BLAST; Took 80 dmg |
| 201 | 14 | `combat` | 84/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 2/15), [2]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 123/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (3/9,0/9) | `tmove 0 1` — (1,5-2,5) 3X ~44dmg | Dealt 44 dmg |
| 202 | 14 | `combat` | 84/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 2/15), [2]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 79/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (6/9,0/9) | `move 0` — (0,3-1,3) 3D | Enemy cast BOUNTY HUNTER: SNIPE; Took 48 dmg |
| 203 | 14 | `combat` | 36/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 2/15), [2]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 79/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) | `tmove 0 3` — (4,2-4,3) 3D+3G +3gold | Took 22 dmg |
| 204 | 14 | `combat` | 14/240hp 44atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 2/15), [2]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 79/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) | `tmove 0 0` — (0,7-1,7) 3S | (0,7-1,7) 3S |
| 205 | 14 | `combat` | 14/240hp 44atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 2/15), [2]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 79/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) | `tmove 0 6` — (3,2-3,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 79 dmg; KO'd CANYON BRUTE |
| 206 | 14 | `combat` | 14/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 2/15), [2]DUST CLOAK(T1 0/6) | [1]*BOUNTY HUNTER 210/210hp (0/9,6/9) | `move 6` — (1,4-2,4) 3X ~44dmg+4C +TURN +4cactus | Cast DUST CLOAK; Dealt 44 dmg; Healed 50 HP; +1 EXTRA TURN |
| 207 | 14 | `combat` | 64/240hp +32shd 44atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 2/15), [2]DUST CLOAK(T1 1/6) | [1]*BOUNTY HUNTER 166/210hp (0/9,6/9) | `move 7` — (3,2-3,3) 3D | Enemy cast BOUNTY HUNTER: TONIC SWIG; Enemy healed 28 HP |
| 208 | 14 | `combat` | 64/240hp +32shd 44atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 2/15), [2]DUST CLOAK(T1 1/6) | [1]*BOUNTY HUNTER 194/210hp (0/9,0/9) | `move 7` — (4,7-5,7) 3C +3cactus | (4,7-5,7) 3C +3cactus |
| 209 | 14 | `combat` | 64/240hp +32shd 44atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 2/15), [2]DUST CLOAK(T1 4/6) | [1]*BOUNTY HUNTER 194/210hp (0/9,0/9) | `tmove 1 0` — (1,2-2,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 50 HP; Blocked 22 dmg |
| 210 | 14 | `combat` | 114/240hp +42shd 44atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 2/15), [2]DUST CLOAK(T1 1/6) | [1]*BOUNTY HUNTER 194/210hp (6/9,3/9) | `tmove 1 3` — (3,0-3,1) 4D +TURN | +1 EXTRA TURN |
| 211 | 14 | `combat` | 114/240hp +42shd 44atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 2/15), [2]DUST CLOAK(T1 1/6) | [1]*BOUNTY HUNTER 194/210hp (6/9,3/9) | `tmove 1 0` — (1,3-1,4) 3G +3gold | Enemy cast BOUNTY HUNTER: SNIPE; Blocked 26 dmg |
| 212 | 14 | `combat` | 114/240hp +16shd 44atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 2/15), [2]DUST CLOAK(T1 4/6) | [1]*BOUNTY HUNTER 194/210hp (0/9,3/9) | `tmove 1 0` — (2,5-3,5) 3S | Cast SNAP SHOT; Dealt 194 dmg; KO'd BOUNTY HUNTER; Cleared Lv 14 -> bounty_draft |
| 213 | 14 | `bounty_draft` | 114/240hp +16shd 44atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 5/15), [2]DUST CLOAK(T1 7/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 15 (HP 114->174) |
| 214 | 15 | `combat` | 174/240hp 46atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 0/6) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 5` — (2,6-3,6) 3G+3C +3gold +3cactus | Took 23 dmg |
| 215 | 15 | `combat` | 151/240hp 46atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 3/6) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 0` — (0,1-1,1) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 55 HP |
| 216 | 15 | `combat` | 206/240hp +34shd 46atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 0/6) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (3/9,0/10) · [1]DYNAMITE KID 183/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 2` — [target 1] (2,5-2,6) 4S +TURN | Targeted [1] DYNAMITE KID; +1 EXTRA TURN |
| 217 | 15 | `combat` | 206/240hp +34shd 46atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 0/15), [2]DUST CLOAK(T1 0/6) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,0/10) · [1]*DYNAMITE KID 183/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 0` — (0,4-1,4) 3T +3tonic | (0,4-1,4) 3T +3tonic |
| 218 | 15 | `combat` | 206/240hp +34shd 46atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 3/15), [2]DUST CLOAK(T1 0/6) | [0]EL DIABLO - BANDIT BOSS 506/506hp (6/9,0/10) · [1]*DYNAMITE KID 183/183hp (6/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 1` — (1,2-1,3) 3X ~46dmg | Dealt 46 dmg; Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY, DYNAMITE KID: TNT TOSS; Took 25 dmg (34 blocked) |
| 219 | 15 | `combat` | 181/240hp 46atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 3/15), [2]DUST CLOAK(T1 0/6) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]*DYNAMITE KID 137/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 4` — (2,5-2,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 137 dmg; KO'd DYNAMITE KID |
| 220 | 15 | `combat` | 181/240hp 46atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 3/15), [2]DUST CLOAK(T1 0/6) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 2 6` — [target 2] (2,5-3,5) 4T +TURN +4tonic | Targeted [2] RATTLER BANDIT; +1 EXTRA TURN |
| 221 | 15 | `combat` | 181/240hp 46atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 7/15), [2]DUST CLOAK(T1 0/6) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [2]*RATTLER BANDIT 176/176hp (0/8) | `tmove 2 0` — (0,2-1,2) 3G+3S FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 144 dmg; Took 69 dmg |
| 222 | 15 | `combat` | 112/240hp 46atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 7/15), [2]DUST CLOAK(T1 0/6) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,3/10) · [2]*RATTLER BANDIT 32/176hp (3/8) | `tmove 2 4` — (6,3-6,4) 3S | (6,3-6,4) 3S |
| 223 | 15 | `combat` | 112/240hp 46atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 7/15), [2]DUST CLOAK(T1 3/6) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,6/10) · [2]*RATTLER BANDIT 32/176hp (6/8) | `tmove 2 4` — (3,1-4,1) 3X ~46dmg | Dealt 32 dmg; KO'd RATTLER BANDIT |
| 224 | 15 | `combat` | 112/240hp 46atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 7/15), [2]DUST CLOAK(T1 3/6) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (6/9,6/10) | `tmove 0 4` — (2,5-3,5) 3S+3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 55 HP; Blocked 29 dmg |
| 225 | 15 | `combat` | 167/240hp +5shd 46atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 7/15), [2]DUST CLOAK(T1 0/6) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (6/9,6/10) | `tmove 0 1` — (2,4-3,4) 3X ~46dmg | Dealt 46 dmg; Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY; Took 29 dmg (5 blocked) |
| 226 | 15 | `combat` | 138/240hp 46atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 7/15), [2]DUST CLOAK(T1 0/6) | [0]*EL DIABLO - BANDIT BOSS 460/506hp (0/9,6/10) | `tmove 0 4` — (5,1-5,2) 3S | Took 35 dmg |
| 227 | 15 | `combat` | 103/240hp 46atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 7/15), [2]DUST CLOAK(T1 0/6) | [0]*EL DIABLO - BANDIT BOSS 460/506hp (0/9,6/10) | `tmove 0 2` — (4,3-4,4) 3T +3tonic | Took 29 dmg |
| 228 | 15 | `combat` | 74/240hp 46atk · [0]SNAP SHOT(T1 3/6), [1]GATLING VOLLEY(T3 10/15), [2]DUST CLOAK(T1 3/6) | [0]*EL DIABLO - BANDIT BOSS 460/506hp (0/9,6/10) | `tmove 0 1` — (3,5-4,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 144 dmg; Took 29 dmg |
| 229 | 15 | `combat` | 45/240hp 46atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 10/15), [2]DUST CLOAK(T1 3/6) | [0]*EL DIABLO - BANDIT BOSS 316/506hp (0/9,6/10) | `tmove 0 0` — (0,4-1,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 55 HP |
| 230 | 15 | `combat` | 100/240hp +34shd 46atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 10/15), [2]DUST CLOAK(T1 0/6) | [0]*EL DIABLO - BANDIT BOSS 316/506hp (0/9,9/10) | `tmove 0 6` — (2,4-2,5) 3X ~46dmg | Dealt 46 dmg; Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY, EL DIABLO - BANDIT BOSS: DIABLO CURSE; Took 22 dmg (34 blocked); Enemy healed 32 HP |
| 231 | 15 | `combat` | 78/240hp 46atk · [0]SNAP SHOT(T1 0/6), [1]GATLING VOLLEY(T3 10/15), [2]DUST CLOAK(T1 0/6) | [0]*EL DIABLO - BANDIT BOSS 302/506hp (0/9,0/10) | `move 11` — (4,4-4,5) 5G +TURN +5gold | +1 EXTRA TURN |
| 232 | 15 | `combat` | 78/240hp 46atk · [0]SNAP SHOT(T1 5/6), [1]GATLING VOLLEY(T3 10/15), [2]DUST CLOAK(T1 0/6) | [0]*EL DIABLO - BANDIT BOSS 302/506hp (0/9,0/10) | `move 0` — (2,1-3,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 144 dmg; Took 29 dmg |
| 233 | 15 | `combat` | 49/240hp 46atk · [0]SNAP SHOT(T1 2/6), [1]GATLING VOLLEY(T3 10/15), [2]DUST CLOAK(T1 0/6) | [0]*EL DIABLO - BANDIT BOSS 158/506hp (0/9,0/10) | `tmove 0 11` — (6,6-6,7) 3X ~46dmg | Dealt 46 dmg; +1 EXTRA TURN |
| 234 | 15 | `combat` | 49/240hp 46atk · [0]SNAP SHOT(T1 2/6), [1]GATLING VOLLEY(T3 10/15), [2]DUST CLOAK(T1 0/6) | [0]*EL DIABLO - BANDIT BOSS 112/506hp (0/9,0/10) | `tmove 0 2` — (0,4-1,4) 3X ~46dmg | Dealt 46 dmg; Took 29 dmg |
| 235 | 15 | `combat` | 20/240hp 46atk · [0]SNAP SHOT(T1 2/6), [1]GATLING VOLLEY(T3 10/15), [2]DUST CLOAK(T1 0/6) | [0]*EL DIABLO - BANDIT BOSS 66/506hp (0/9,0/10) | `tmove 0 9` — (4,3-4,4) 3C +3cactus | Took 20 dmg; Defeated on Lv 15 |

<details>
<summary>Board States & Raw JSON Replies by Turn (235 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":2} -> move 2 | tok=764p(384c)+5o 465ms
  r0:CXDCTSXC r1:XTTDSCTX r2:SSXXSDCX r3:DDTCXTGD r4:SGSGTGDC r5:DCGDDXCS r6:STTDDXXC
#002 Lv01 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=762p(384c)+9o 468ms
  r0:TSXCXSXC r1:CSXCTCTX r2:XDSDSDCX r3:DDCCSTGD r4:SGSGTGDC r5:DCGDDXCS r6:STTDDXXC
#003 Lv01 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=759p(384c)+9o 473ms
  r0:TSXCXSCX r1:CSXCTCTD r2:XDSDSDCT r3:DDCCSTGT r4:SGSGTGDC r5:DCGDDXSS r6:STTDDXXD
#004 Lv01 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=742p(384c)+9o 420ms
  r0:TSXCXSDX r1:CSXCTTXD r2:XDSDSDST r3:DDCCSTDT r4:SGSGTGDC r5:DCGDDXSS r6:STTDDXXD
#005 Lv01 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=773p(384c)+9o 493ms
  r0:CDGCXSDX r1:TGXCTTXD r2:CTDDSDST r3:DDCCSTDT r4:SGSGTGDC r5:DCGDDXSS r6:STTDDXXD
#006 Lv01 T06 [combat] reply={"m":2} -> move 2 | tok=757p(384c)+5o 500ms
  r0:CGDXXSDX r1:TDTCXTXD r2:CGGCTSST r3:DTXGSTDT r4:SDCXTGDC r5:DCSDDXSS r6:STTDDXXD
#007 Lv01 T07 [combat] reply={"m":7} -> move 7 | tok=831p(384c)+5o 485ms
  r0:CGDGCCGX r1:TDTCSSDD r2:CGGCDTXT r3:DTXGCTDT r4:SDCXXGDC r5:DCSDDXSS r6:STTDDXXD
#008 Lv01 T08 [combat] reply={"m":5} -> move 5 | tok=774p(384c)+5o 523ms
  r0:CXXSTXTD r1:TGDDCDGX r2:CDTGSCXT r3:DTXCDCDT r4:SDCXGSDC r5:DCSDDTSS r6:STTDDTXD
#009 Lv01 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=743p(384c)+9o 471ms
  r0:CTXSTSCD r1:TSDDCXTD r2:CXTGSDGX r3:TXXCDCXT r4:SGCXGCDT r5:DCSDDTDC r6:STTDDTXD
#010 Lv01 T09 [bounty_draft] reply={"p":0} -> pick 0 | tok=653p(384c)+5o 485ms
#011 Lv02 T01 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=856p(384c)+9o 414ms
  r0:XXSGSGDX r1:GTSTTDSG r2:XGXTCGDC r3:TTSDXXGG r4:XXSTCTCX r5:DCXXSCGD r6:CSDCCDTC
#012 Lv02 T02 [combat] reply={"m":6} -> move 6 | tok=914p(384c)+5o 476ms
  r0:STTSGCSD r1:GSGGXXDX r2:XTXGTGSG r3:TGTTCDDC r4:XTSDCTCX r5:DCSTSCGD r6:CSDCCDTC
#013 Lv02 T03 [combat] reply={"m":5} -> move 5 | tok=831p(384c)+5o 499ms
  r0:SSXTGCSD r1:GCTSXXDX r2:XXGGTGSG r3:GTXGCDDC r4:XSSDCTCX r5:DCSTSCGD r6:CSDCCDTC
#014 Lv02 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=798p(384c)+9o 499ms
  r0:SSXTCGCD r1:GCTSTCSX r2:XXGGSXDG r3:GTXGCGSC r4:XSSDGTCX r5:DCSTXSGD r6:CSDCTDTC
#015 Lv02 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=757p(384c)+9o 491ms
  r0:GCCXSTCD r1:SCCTCGSX r2:GSXSTCDG r3:GCTGSXSC r4:XSSDCTCX r5:DCCTXSGD r6:CTDCTDTC
#016 Lv02 T06 [combat] reply={"m":1} -> move 1 | tok=768p(384c)+5o 410ms
  r0:GDCXSTCD r1:DSCTCGSX r2:DXXSTCDG r3:SSTGSXSC r4:XSSDCTCX r5:DCCTXSGD r6:CTDCTDTC
#017 Lv02 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=734p(384c)+9o 390ms
  r0:XDXXSTCD r1:GTCTCGSX r2:DGCSTCDG r3:DGXGSXSC r4:SDTDCTCX r5:XXSTXSGD r6:DTDCTDTC
#018 Lv02 T07 [bounty_draft] reply={"p":1} -> pick 1 | tok=664p(384c)+5o 379ms
#019 Lv03 T01 [combat] reply={"m":0} -> move 0 | tok=824p(512c)+5o 423ms
  r0:DTCXTCCD r1:CDCTSDSG r2:CSDCTXGG r3:DCSDCCGS r4:DXGTTDCX r5:GCTGDXTT r6:TXXSCGSX
#020 Lv03 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=823p(384c)+9o 386ms
  r0:DTSDCTCD r1:CDXGDCSG r2:CSCGDDGG r3:DCCXSXGS r4:DXGTTDCX r5:GCTGDXTT r6:TXXSCGSX
#021 Lv03 T03 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=798p(384c)+9o 392ms
  r0:GSTCSTCD r1:DTSGXCSG r2:CDXGSDGG r3:DSCXSXGS r4:DXGTTDCX r5:GCTGDXTT r6:TXXSCGSX
#022 Lv03 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=768p(384c)+9o 402ms
  r0:XSTCSTCD r1:CTSGXCSG r2:DCXGSDGG r3:DSCXSXGS r4:GXGTTDCX r5:GCTGDXTT r6:TXXSCGSX
#023 Lv03 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=851p(384c)+9o 402ms
  r0:XSTTCXCD r1:CTSXDXSG r2:DCXDSCGG r3:DSCDGDGS r4:GXTCTTCX r5:GCTCXCTT r6:TXXSCGSX
#024 Lv03 T06 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=914p(384c)+9o 418ms
  r0:XSDSDXCD r1:CSDSDXSG r2:DCGDSCGG r3:DSCDGDGS r4:GXTCTTCX r5:GCTCXCTT r6:TXXSCGSX
#025 Lv03 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=880p(384c)+9o 447ms
  r0:XSTXTDCD r1:CSTSXXSG r2:DCCGGCGG r3:DSXDSDGS r4:GXTXTTCX r5:GCTGXCTT r6:TXXSCGSX
#026 Lv03 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=888p(384c)+9o 398ms
  r0:XTXXDGCD r1:CSTSTDSG r2:DSTSGCGG r3:DCCGSDGS r4:GSTDTTCX r5:GCTGXCTT r6:TXXSCGSX
#027 Lv03 T09 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=830p(384c)+9o 430ms
  r0:TDGGSGSD r1:CSTSDGCG r2:DSTSTDSG r3:DCCGGCGS r4:GSTDSDGX r5:GCTGXCCT r6:TXXSCGSX
#028 Lv03 T10 [combat] reply={"m":1} -> move 1 | tok=815p(384c)+5o 469ms
  r0:TXSGXCDD r1:CDGGSGSG r2:DSTSDGCG r3:DSTSTDSS r4:GCCGGCGX r5:GSTDSDGT r6:TCTGSGSX
#029 Lv03 T11 [combat] reply={"m":0} -> move 0 | tok=863p(384c)+5o 405ms
  r0:TXTXXTSX r1:CDTCXCSD r2:DSDSDGCC r3:DSSGTDSS r4:GCCGGCGX r5:GSTDSDGT r6:TCTGSGSX
#030 Lv03 T12 [combat] reply={"m":1} -> move 1 | tok=874p(384c)+5o 505ms
  r0:CGGTDTSX r1:TTSCXCSD r2:CSDSDGCC r3:DSSGTDSS r4:GCCGGCGX r5:GSTDSDGT r6:TCTGSGSX
#031 Lv03 T13 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=788p(384c)+9o 419ms
  r0:CCDCDTXX r1:TGGTXCTD r2:CTDCDGCC r3:DSSGTDCS r4:GCCGGCGX r5:GSTDSDGT r6:TCTGSGSX
#032 Lv03 T14 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=802p(384c)+9o 472ms
  r0:CCDGXTCX r1:TGGCTCXD r2:CTDTDTDC r3:DSSCXXTS r4:GCCGGSXX r5:GSTDSCGT r6:TCTGSGSX
#033 Lv03 T14 [bounty_draft] reply={"p":1} -> pick 1 | tok=664p(384c)+5o 500ms
#034 Lv04 T01 [combat] reply={"m":16} -> move 16 | tok=1070p(384c)+5o 473ms
  r0:CGSCCGCC r1:SDCXXCCS r2:DCDGDDTS r3:DSGDXCDT r4:SGGXCCSC r5:XSSGXXCG r6:CGCGXTSS
#035 Lv04 T02 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=888p(384c)+9o 532ms
  r0:CGSCDDCC r1:SDCCTGCS r2:DCDXSCTS r3:DSGGTDDT r4:SGGDXCSC r5:XSSGXXCG r6:CGCGDTSS
#036 Lv04 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=854p(384c)+9o 524ms
  r0:CXXSGXCC r1:SGSTDDCS r2:DDCCTGTS r3:DCDTSCDT r4:SSGCTDSC r5:XSSCXCCG r6:CGCDDTSS
#037 Lv04 T04 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=884p(384c)+9o 451ms
  r0:CTCCGXCC r1:CTDSDDCS r2:SXCTTGTS r3:DGCTSCDT r4:SGDCTDSC r5:XSXCXCCG r6:CGCDDTSS
#038 Lv04 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=807p(384c)+9o 396ms
  r0:STXXTGCC r1:CGCDGXCS r2:CXTSXDTS r3:STSCDCDT r4:DDTSTDSC r5:SDGCSCCG r6:CSCDXTSS
#039 Lv04 T06 [combat] reply={"m":0} -> move 0 | tok=854p(384c)+5o 523ms
  r0:STCXGTTC r1:CGSDTGCS r2:CXSSGXCS r3:SSXCXCTT r4:DDCSTDSC r5:SDGCSCCG r6:CSCDXTSS
#040 Lv04 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=791p(384c)+9o 489ms
  r0:STCCTSCC r1:CGSDGGDS r2:CXSSGXTS r3:SSXCXCTT r4:DDCSTDSC r5:SDGCSCCG r6:CSCDXTSS
#041 Lv04 T08 [combat] reply={"m":0} -> move 0 | tok=806p(384c)+5o 467ms
  r0:SSTDTSCC r1:CGSCGGDS r2:CTCCGXTS r3:SGSDCCTT r4:DDCSTDSC r5:SDGCSCCG r6:CSCDXTSS
#042 Lv04 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=795p(384c)+9o 415ms
  r0:GSDDTGDG r1:CGTCGSCC r2:CTCCGGDS r3:SGSDCXTS r4:DDCSTCTT r5:SDGCSDSG r6:CSCDXTSS
#043 Lv04 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=744p(384c)+9o 402ms
  r0:GSDGGTDG r1:CGTTDSCC r2:CTCGTGDS r3:SGSDDXTS r4:DDCSTCTT r5:SDGCSDSG r6:CSCDXTSS
#044 Lv04 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=814p(384c)+9o 486ms
  r0:GTTXGDSS r1:CSDGDTDG r2:CGCGTSCC r3:SGSDDGDS r4:DDCSCXTS r5:SDGCSDSG r6:CSCDXTSS
#045 Lv04 T11 [bounty_draft] reply={"p":0} -> pick 0 | tok=664p(384c)+5o 481ms
#046 Lv05 T01 [combat] reply={"m":3,"t":1} -> tmove 1 3 | tok=869p(384c)+9o 429ms
  r0:DGDCXTSD r1:XSGGDCSG r2:TDSSCDTT r3:SGDCCSXG r4:SXDDSCTS r5:XTTDTGSC r6:SDXGSCSX
#047 Lv05 T02 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=936p(384c)+9o 393ms
  r0:DXSTXTSD r1:XGSCDCSG r2:TSCXCDTT r3:SGCSCSXG r4:SXGCSCTS r5:XTTGTGSC r6:SDXGSCSX
#048 Lv05 T03 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=885p(384c)+9o 485ms
  r0:DXSXGXCT r1:XGSSXDSD r2:TSCTXSSG r3:SGCCDTXG r4:SXGXCDTS r5:XTTGTGSC r6:SDXGSCSX
#049 Lv05 T04 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=892p(384c)+9o 506ms
  r0:TCDDXDGT r1:XTGXTXCD r2:TGSCTDSG r3:CGSGGTXG r4:DSCGDDTS r5:XGCSCGSC r6:TDXCSCSX
#050 Lv05 T05 [combat] reply={"t":1,"m":12} -> tmove 1 12 | tok=908p(384c)+9o 481ms
  r0:TCDSGXCT r1:XTGSSDGD r2:TGSDCGSG r3:CGSCDDXG r4:DSCGGTTS r5:XGCGDDSC r6:TDXSSGSX
#051 Lv05 T06 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=936p(384c)+9o 404ms
  r0:TXDTTXCT r1:XXGDTDGD r2:TCGGDXSG r3:CGDTCDXG r4:DCGTGGTS r5:XTCGGTSC r6:TDXGDDGX
#052 Lv05 T07 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=837p(384c)+9o 501ms
  r0:TXDCSTCT r1:XXGCTXGD r2:TCGXTDSG r3:CGDTDXXG r4:DCTDCDTS r5:XTCGGTSC r6:TDXTDDGX
#053 Lv05 T08 [combat] reply={"m":11} -> move 11 | tok=892p(384c)+5o 403ms
  r0:TXDCSCCT r1:XXGCTSDT r2:TCGXTTSD r3:CGDTXTXT r4:DCTDCXTS r5:XTCGGTSC r6:TDXTDDGX
#054 Lv05 T09 [combat] reply={"m":0} -> move 0 | tok=834p(384c)+5o 470ms
  r0:TXDCXTXT r1:XXGCSXCT r2:TCGXTTDD r3:CGDTTGST r4:DCTDCCXS r5:XTCGGSSC r6:TDXTDDGX
#055 Lv05 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=766p(384c)+9o 428ms
  r0:TXDCSXCC r1:XXGCCSCT r2:TCGXDTDT r3:CGDTGGSD r4:DCTDCCXS r5:XTCGGSSC r6:TDXTDDGX
#056 Lv05 T11 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=755p(384c)+9o 424ms
  r0:TGDTXTCC r1:XDGCSXST r2:TCGXDTDT r3:GXDTGGSD r4:DXTDCCXS r5:XTCGGSSC r6:TDXTDDGX
#057 Lv05 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=761p(384c)+9o 499ms
  r0:TDSTXTCC r1:XCGCSXST r2:TXDXDTDT r3:GDDTGGSD r4:DSTDCCXS r5:TCCGGSSC r6:TDXTDDGX
#058 Lv05 T13 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=758p(384c)+9o 463ms
  r0:CXCTXTSC r1:TDSCSTCC r2:XCGXDXST r3:TXDTGTDT r4:GSTDCGSD r5:TCCGGCXC r6:TDXTDDGX
#059 Lv05 T13 [power_draft] reply={"p":2} -> pick 2 | tok=699p(384c)+5o 501ms
#060 Lv06 T01 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=892p(384c)+9o 483ms
  r0:DCCXGDGD r1:XSCCTXGT r2:SDDXCDST r3:TTDXDCXG r4:SCSTSSGT r5:GTCXCSXS r6:TXTDSDGC
#061 Lv06 T02 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=895p(384c)+9o 484ms
  r0:DGXDCDGD r1:XGXGGXGT r2:DDTCTDST r3:TTDGCCXG r4:SCSTSSGT r5:GTCXCSXS r6:TXTDSDGC
#062 Lv06 T03 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=859p(384c)+9o 402ms
  r0:SDTDSDGD r1:CTTDCDGT r2:DGXGGXST r3:XGXCTDXG r4:SCTGCCGT r5:GTCXCSXS r6:TXTDSDGC
#063 Lv06 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=854p(384c)+9o 424ms
  r0:SDTGSSXD r1:CTTDXCGT r2:DGXDSTGT r3:XGXTDTSG r4:SCTGCCGT r5:GTCXTSXS r6:TXTDTDGC
#064 Lv06 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=830p(384c)+9o 574ms
  r0:SDTGXTCD r1:CTTDXCCT r2:DGXDSTST r3:XGXTDTDS r4:SCTGCCXT r5:GTCXTSXS r6:TXTDTDGC
#065 Lv06 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=831p(384c)+9o 383ms
  r0:SDTSXXCD r1:CTTGXDCT r2:DGXDSTST r3:XGXGTCDS r4:SCTGCCXT r5:GTCXTSXS r6:TXTDTDGC
#066 Lv06 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=883p(384c)+9o 405ms
  r0:SDTSGXCD r1:CTTGXDCT r2:DGXDGTST r3:XGXGXCDS r4:SCTGTCXT r5:GTCSCSXS r6:TXTDCDGC
#067 Lv06 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=911p(384c)+9o 386ms
  r0:SDTGGXCD r1:CTTDXDCT r2:DGXXDTST r3:XGXDXCDS r4:SCTSTCXT r5:GTCSCSXS r6:TXTDCDGC
#068 Lv06 T09 [combat] reply={"m":0} -> move 0 | tok=860p(384c)+5o 404ms
  r0:SGCXSTCD r1:CTTSXGCT r2:DGSGGTST r3:XGCDXCDS r4:SCXSTCXT r5:GTCSCSXS r6:TXTDCDGC
#069 Lv06 T09 [bounty_draft] reply={"p":0} -> pick 0 | tok=684p(384c)+5o 416ms
#070 Lv07 T01 [combat] reply={"m":11} -> move 11 | tok=995p(384c)+5o 476ms
  r0:DSSTXSTT r1:GDTTCGGC r2:SGTCCSCG r3:SCGTXTGG r4:TDCCDSDD r5:GGTDTDXG r6:SGXSSGSD
#071 Lv07 T02 [combat] reply={"m":1} -> move 1 | tok=941p(384c)+5o 403ms
  r0:DSSTDXGT r1:GDTTXSTC r2:SGTCCGGC r3:SCGTCSCT r4:TDCCXTGT r5:GGTDTSXC r6:SGXSSGSD
#072 Lv07 T03 [combat] reply={"m":5} -> move 5 | tok=861p(384c)+5o 439ms
  r0:DSSCDXGT r1:GDTDXSTC r2:SGCSCGGC r3:SCGXCSCT r4:TDCCXTGT r5:GGTDTSXC r6:SGXSSGSD
#073 Lv07 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=832p(384c)+9o 441ms
  r0:DSSXSDST r1:GDTCDXGC r2:SGCDXSTC r3:SCGSCGGT r4:TDCXCSCT r5:GGTCXTGC r6:SGXDTGXD
#074 Lv07 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=900p(384c)+9o 531ms
  r0:DGGDSDST r1:GDTCCDGC r2:SGCDSSTC r3:SCGSCGGT r4:TDCXCSCT r5:GGTCXTGC r6:SGXDTGXD
#075 Lv07 T06 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=957p(384c)+9o 483ms
  r0:XXSDCDST r1:DDTCDDGC r2:SGCDSSTC r3:SCGSSGGT r4:TDCXCSCT r5:GGTXSTGC r6:SGXDTGXD
#076 Lv07 T07 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=937p(384c)+9o 407ms
  r0:XXSSTSCT r1:DDTDXSSC r2:SGCDXXGC r3:SCGSGSTT r4:TDCXTGGT r5:GGTXDTGC r6:SGXDTGXD
#077 Lv07 T08 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=912p(384c)+9o 492ms
  r0:XXSCXTCT r1:DDTXTTSC r2:SGCCXDGC r3:SCGDGCTT r4:TDCSTGGT r5:GGTXDTGC r6:SGSSTGXD
#078 Lv07 T09 [combat] reply={"m":1} -> move 1 | tok=920p(384c)+5o 481ms
  r0:XXTSGDCT r1:DDSTDTSC r2:SGTCSTGC r3:SCGTGCTT r4:TDCSTGGT r5:GGTXDTGC r6:SGSSTGXD
#079 Lv07 T10 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=964p(384c)+9o 490ms
  r0:XSDSGDCT r1:GXGSDTSC r2:SGCCSTGC r3:XCGTGCTT r4:TDCSTGGT r5:GGTXDTGC r6:SGSSTGXD
#080 Lv07 T11 [combat] reply={"m":5} -> move 5 | tok=1005p(384c)+5o 397ms
  r0:XSDSXDCT r1:GXGSXDTC r2:SGCCDTGC r3:XCGTGCTT r4:TDCSDGGT r5:GGTXSDGC r6:SGSSGGXD
#081 Lv07 T11 [bounty_draft] reply={"p":1} -> pick 1 | tok=693p(384c)+5o 389ms
#082 Lv08 T01 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=915p(384c)+9o 405ms
  r0:GXXDSGDS r1:GTDTDCSS r2:TSTXGGXX r3:CSDCXCDT r4:TCTCDGTS r5:CGTGTSGC r6:TSXTGGSX
#083 Lv08 T02 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=855p(384c)+9o 511ms
  r0:GTCDSXDS r1:GTSTGGSS r2:TSDDSCXX r3:CSTTDGDT r4:TCDXGCTS r5:CGTCXGGC r6:TSXCDSSX
#084 Lv08 T03 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=889p(384c)+9o 496ms
  r0:GTCDSSGG r1:GTSTGCDS r2:TSDDSTSS r3:CSTTDSDT r4:TCDXCGTS r5:CGTCXCGC r6:TSXCDSSX
#085 Lv08 T04 [combat] reply={"m":2} -> move 2 | tok=897p(384c)+5o 474ms
  r0:GTCDTXTD r1:GTSTSSGG r2:TSDDGCDS r3:CSTTDTDT r4:TCDXCGTS r5:CGTCXCGC r6:TSXCDSSX
#086 Lv08 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=883p(384c)+9o 410ms
  r0:GSCXGXTD r1:GCCDTSGG r2:SGSTSCDS r3:CSTTGTDT r4:TCDXCGTS r5:CGTCXCGC r6:TSXCDSSX
#087 Lv08 T06 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=953p(384c)+9o 502ms
  r0:GSCCGXTD r1:GCCSDSGG r2:SGSTSCDS r3:CSTCGTDT r4:TCDGCGTS r5:CGTTCCGC r6:TSXCDSSX
#088 Lv08 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=1106p(384c)+9o 527ms
  r0:SSXXDTTG r1:GTXTTSTD r2:GSGXXDGG r3:CGTTGTDS r4:TCDTDXDS r5:CGTGCCGC r6:TSXCDSSX
#089 Lv08 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=958p(384c)+9o 456ms
  r0:SSXCCXXG r1:GTXXDSTD r2:GSGXXDGG r3:CGTTGTDS r4:TCDTDXDS r5:CGTGCCGC r6:TSXCDSSX
#090 Lv08 T08 [bounty_draft] reply={"p":1} -> pick 1 | tok=684p(384c)+5o 489ms
#091 Lv09 T01 [combat] reply={"m":5} -> move 5 | tok=997p(384c)+5o 409ms
  r0:SXTSXCCG r1:CSSCXGXX r2:SCTGGDGS r3:TXDGSXTC r4:GSCDSGSG r5:CGSDDGDT r6:GCDCGCGT
#092 Lv09 T02 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=1016p(384c)+9o 507ms
  r0:SGXXCXDG r1:CXTTXCCX r2:SCTCXDXS r3:TXDGSXTC r4:GSCDSGSG r5:CGSDDGDT r6:GCDCGCGT
#093 Lv09 T03 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=945p(384c)+9o 503ms
  r0:SGCCTCDG r1:CXTTDCCX r2:SCTCXDXS r3:TXDGSXTC r4:GSCDSGSG r5:CGSDDGDT r6:GCDCGCGT
#094 Lv09 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=1034p(384c)+9o 497ms
  r0:GGDTSGCG r1:DXDDSCDX r2:DCTCDCCS r3:SXDGSDTC r4:CSCDSGSG r5:SCSDDGDT r6:TCDCGCGT
#095 Lv09 T05 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=948p(384c)+9o 579ms
  r0:GGTCSDXG r1:DXDDTGCX r2:DCTTSCDS r3:SXDGXDTC r4:CSCDSGSG r5:SCSDDGDT r6:TCDCGCGT
#096 Lv09 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=888p(384c)+9o 392ms
  r0:GGTCCSXG r1:DSDCDDCX r2:DXTGSGDS r3:SGTGCCTC r4:XSDDSDSG r5:SDGSSGDT r6:TXCCXCGT
#097 Lv09 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=931p(384c)+9o 393ms
  r0:GGCCGSXG r1:DSSCDDCX r2:DXGGSGDS r3:SGDGCCTC r4:XSDDSDSG r5:SDGSSGDT r6:TXCCXCGT
#098 Lv09 T08 [combat] reply={"m":13} -> move 13 | tok=1015p(384c)+5o 497ms
  r0:GDXDCXGG r1:DGCCGSXX r2:DSSCSDCS r3:SXDGTGDT r4:XSDDGDSG r5:SDGSDGDT r6:TXCCXCGT
#099 Lv09 T09 [combat] reply={"m":10} -> move 10 | tok=990p(384c)+5o 426ms
  r0:GDCXCSXD r1:DGXDCXGG r2:DSCCGSCS r3:SXSCSDDT r4:XSDGTGSG r5:SDGSGGDT r6:TXCCXCGT
#100 Lv09 T10 [combat] reply={"m":12} -> move 12 | tok=976p(384c)+5o 481ms
  r0:GDDGSXXD r1:DGCXCSGG r2:DSXDCXCS r3:SXCCGSDT r4:XSSCSDSG r5:SDDSTGDT r6:TXCCXCGT
#101 Lv09 T11 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=902p(384c)+9o 507ms
  r0:CDSTDCSD r1:GSDSGCGG r2:DGCXCXCS r3:SSXTCSDT r4:XXCGGDSG r5:SDDXTGDT r6:TXCDXCGT
#102 Lv09 T11 [bounty_draft] reply={"p":0} -> pick 0 | tok=693p(384c)+5o 502ms
#103 Lv10 T01 [combat] reply={"m":9} -> move 9 | tok=939p(384c)+5o 481ms
  r0:DTGDDXSX r1:GDTTXGTX r2:GGTDTXDD r3:DCDSCDTD r4:TTCXGCGT r5:TDDGDTCX r6:GXCDSDCS
#104 Lv10 T02 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=959p(384c)+9o 417ms
  r0:DGSCGXSX r1:GTGDDGTX r2:GDTTXXDD r3:DGTDTDTD r4:TCDSCCGT r5:TTCXGTCX r6:GXCGSDCS
#105 Lv10 T03 [combat] reply={"m":5} -> move 5 | tok=979p(384c)+5o 484ms
  r0:DGSCGGDD r1:GTGDDCST r2:GDTTGXTD r3:DGTDTGTD r4:TCDSCCGT r5:TTCXGTCX r6:GXCGSDCS
#106 Lv10 T04 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=959p(384c)+9o 514ms
  r0:DGSCGGTD r1:GTGDDCCS r2:GDTTGXCD r3:DGTDTDXD r4:TCDSCCTT r5:TTCXGTCX r6:GXCGSDCS
#107 Lv10 T05 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=936p(384c)+9o 480ms
  r0:CXCXTGTD r1:DGCCGCCS r2:GTSDDXCD r3:DDTDGDXD r4:TCDSCCTT r5:TTCXGTCX r6:GXCGSDCS
#108 Lv10 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=967p(384c)+9o 498ms
  r0:CGXSTGTD r1:CXCXGCCS r2:DGCCDXCD r3:GTSDGDXD r4:TCTSCCTT r5:TTCXGTCX r6:GXCGSDCS
#109 Lv10 T07 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=982p(384c)+9o 430ms
  r0:XGDDTGTD r1:CDTSGCCS r2:CSCCDXCD r3:GCDDGDXD r4:TGCSCCTT r5:TGCXGTCX r6:GXSGSDCS
#110 Lv10 T08 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=1012p(384c)+9o 474ms
  r0:GGTGTGTD r1:XGDDGCCS r2:CDTSDXCD r3:GSDDGDXD r4:TGCSCCTT r5:TGCXGTCX r6:GXSGSDCS
#111 Lv10 T09 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=1013p(384c)+9o 503ms
  r0:GCCSDGTD r1:XGSDTGCS r2:CGTGGCCD r3:GSTSGXXD r4:TGCSCCTT r5:TGCXGTCX r6:GXSGSDCS
#112 Lv10 T10 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=983p(384c)+9o 486ms
  r0:GSCSDGTD r1:XXSDTGCS r2:CSTGGCCD r3:SXTSGXXD r4:TTCSCCTT r5:TCCXGTCX r6:GXSGSDCS
#113 Lv10 T11 [combat] reply={"m":3} -> move 3 | tok=897p(384c)+5o 395ms
  r0:GSCSCGGD r1:XXSDGTGS r2:CSTGTCCD r3:SXTSDXTD r4:TTCSCTCT r5:TCCXGTCX r6:GXSGSDXS
#114 Lv10 T12 [combat] reply={"m":6} -> move 6 | tok=891p(384c)+5o 405ms
  r0:GSCSDCSX r1:XXSDCTGC r2:CSTGTCCS r3:SXTSDXTS r4:TTCSCTCT r5:TCCXGTCX r6:GXSGSDXS
#115 Lv10 T13 [combat] reply={"m":4} -> move 4 | tok=910p(384c)+5o 471ms
  r0:CGGCSDGX r1:GSDXSDSC r2:XXSTCTGS r3:CSGGTXTS r4:SXTSDTCT r5:TCCSCTCX r6:GXCGXDXS
#116 Lv10 T14 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=831p(384c)+9o 417ms
  r0:CGGCDDXX r1:GSDXSTGC r2:XXSTSXSS r3:CSGGCDGS r4:SXTSDDCT r5:TCCSCXCX r6:GXCGXDXS
#117 Lv10 T15 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=862p(384c)+9o 481ms
  r0:TSTCXGDT r1:CSDXDDCG r2:XXSTSXGS r3:CSGGSDSS r4:SXTSCDGT r5:TCCSDTCX r6:GXCGCXCS
#118 Lv10 T16 [combat] reply={"m":4} -> move 4 | tok=849p(384c)+5o 438ms
  r0:TDTCXGDT r1:CCDXDDCG r2:XDXTSXGS r3:CCGGSDSS r4:SXTSCDGT r5:TCCSDTCX r6:GXCGCXCS
#119 Lv10 T17 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=772p(384c)+9o 471ms
  r0:TDGXTTGD r1:CCTSXSDT r2:XDXTSXCS r3:CCGCGDSS r4:SXTXCDGT r5:TCCTDTCX r6:GXCGCXCS
#120 Lv10 T18 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=795p(384c)+9o 482ms
  r0:TDSGSSGD r1:CCDXDTDT r2:XDGSTTCS r3:CCGCGDSS r4:SXTXCXGT r5:TCCTTGCX r6:GXCGCXCS
#121 Lv10 T19 [combat] reply={"m":0} -> move 0 | tok=805p(384c)+5o 408ms
  r0:TXDTXCGD r1:DXDCSSDT r2:XCSDXTCS r3:CDSGSTSS r4:SCDXDDGT r5:TXGSTXCX r6:GXCXCXCS
#122 Lv10 T20 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=846p(384c)+9o 511ms
  r0:TGDTXCGD r1:DCDCSSDT r2:CSGSXTCS r3:CDSGSTSS r4:SCDXDDGT r5:TXGSTXCX r6:GXCXCXCS
#123 Lv10 T21 [combat] reply={"m":4} -> move 4 | tok=870p(384c)+5o 485ms
  r0:TGDCGDSS r1:DTDTCGGD r2:CXGCXCDT r3:CGSSXTCS r4:SCCGSTGT r5:TSGSTXCX r6:GDCXCXCS
#124 Lv10 T22 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=880p(384c)+9o 508ms
  r0:TGDSTCDS r1:DTGCSDXD r2:CXXTXSST r3:CGGCTDDS r4:SCCGSTCT r5:TSGSSDGX r6:GDCXCXCS
#125 Lv10 T22 [power_draft] reply={"p":0} -> pick 0 | tok=722p(384c)+5o 476ms
#126 Lv11 T01 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=1017p(384c)+9o 415ms
  r0:TDXGGDXG r1:SSTSDXXC r2:SCGSSDTS r3:TXCXTSTS r4:CGXGCTDX r5:GTXXSXCX r6:TXCDTSSG
#127 Lv11 T02 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=1006p(384c)+9o 500ms
  r0:TDDXSDXG r1:SSXSDXXC r2:SCCSSDTS r3:TCCXTSTS r4:CGXGCTDX r5:GTGXSXCX r6:TXCDTSSG
#128 Lv11 T03 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=1004p(384c)+9o 493ms
  r0:TDDTDCTG r1:SSXSSGXC r2:SCCDSGTS r3:TCCXTSTS r4:CGGSCTDX r5:GTGSSXCX r6:TXCDTSSG
#129 Lv11 T04 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=1005p(384c)+9o 487ms
  r0:TSXTDCSG r1:TDDXSGSC r2:SCCDSGXS r3:TCCXTSTS r4:CGGSCDXX r5:GTGSSXCX r6:TXCDTSSG
#130 Lv11 T05 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=994p(384c)+9o 493ms
  r0:TSXTDTTG r1:TDDXSDSG r2:SCCDSDSC r3:TCCXTXXS r4:CGGSCCTS r5:GTGSDGCX r6:TXCDTGSG
#131 Lv11 T06 [combat] reply={"m":9} -> move 9 | tok=939p(384c)+5o 375ms
  r0:TGGCCGDG r1:TSDDSTTG r2:SCCTTDSC r3:TCCTDDSS r4:CGGSCCTS r5:GTGSDGCX r6:TXCDTGSG
#132 Lv11 T07 [combat] reply={"m":0} -> move 0 | tok=883p(384c)+5o 397ms
  r0:TSSCDCCD r1:TGGDXTDG r2:SSDDSCSG r3:TCCTGGDC r4:CGGSXDSS r5:GTGSTGTX r6:TXCDTGSG
#133 Lv11 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=886p(384c)+9o 415ms
  r0:TCDSSTDD r1:TSGCSTDG r2:SDTGXCSG r3:TCCTGGDC r4:CGGSXDSS r5:GTGSTGTX r6:TXCDTGSG
#134 Lv11 T09 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=914p(384c)+9o 397ms
  r0:SCDSSGDD r1:TSGCSSDG r2:XDTGXDSG r3:SCCTGGDC r4:CGGSXGSS r5:GTGSTCTX r6:TXCDTDSG
#135 Lv11 T10 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=989p(384c)+9o 409ms
  r0:SCDSSGSD r1:TSGCSSTG r2:XDTGXSGG r3:SCCTGGDC r4:CGGSXGSS r5:GTGSTCTX r6:TXCDTDSG
#136 Lv11 T11 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=903p(384c)+9o 400ms
  r0:SCDSCCGD r1:TSGCSDGD r2:XDTGXTTG r3:SCCTGCDC r4:CGGSXTSS r5:GTGSTCTX r6:TXCDTDSG
#137 Lv11 T12 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=898p(384c)+9o 503ms
  r0:SCDSCCDG r1:TSGCXDDT r2:XDTGSSCD r3:SCCTXCGT r4:CGGSGTDS r5:GTGSXCSX r6:TXCDTDSG
#138 Lv11 T13 [combat] reply={"m":4} -> move 4 | tok=938p(384c)+5o 490ms
  r0:SCDCSTTG r1:TSGSGTGT r2:XDTGDDSX r3:SCCTGCXT r4:CGGSSTCD r5:GTGSGCCX r6:TXCDTDGG
#139 Lv11 T14 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=940p(384c)+9o 388ms
  r0:DGSCSDSG r1:SCDSGTGG r2:TSGGDDSX r3:XDTTGCXT r4:SGGSSTCD r5:GTGSGCCX r6:TXCDTDGG
#140 Lv11 T15 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=920p(384c)+9o 522ms
  r0:DGXTDTCD r1:SCDCTDSG r2:TSGGDDSX r3:XDTTGCXT r4:SGGSSTCD r5:GTGSGCCX r6:TXCDTDGG
#141 Lv11 T16 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=883p(384c)+9o 468ms
  r0:DGXSCGGD r1:SCDCDTTG r2:TSGGDSSX r3:XDTTGXCT r4:SGGSSTSD r5:GTGSGCSX r6:TXCDTDGG
#142 Lv11 T17 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=906p(384c)+9o 506ms
  r0:DGXSCTCG r1:SCDCDGTD r2:TSGGDTCG r3:XDTTGSCX r4:SGGSSXGD r5:GTGSGCCX r6:TXCDTDGG
#143 Lv11 T18 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=923p(384c)+9o 491ms
  r0:DCDDCDCG r1:SGXCDTTD r2:TSDSTGCG r3:XDCTCTCX r4:SGXTGXGD r5:GTDSGCCX r6:TXCDTDGG
#144 Lv11 T19 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=878p(384c)+9o 510ms
  r0:DCGSXDCG r1:SGXCCTTD r2:TSDSTGCG r3:XDCTCTCX r4:SGXTGXGD r5:GTDSGCCX r6:TXCDTDGG
#145 Lv11 T20 [combat] reply={"m":0} -> move 0 | tok=789p(384c)+5o 474ms
  r0:DCGSSGXG r1:SGXCXDSD r2:TSDSCGSG r3:XDCTCTDX r4:SGXTGXGD r5:GTDSGCCX r6:TXCDTDGG
#146 Lv11 T21 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=923p(384c)+9o 508ms
  r0:XXDGXSCS r1:CXCCDXSC r2:CTDCGDGG r3:GDGGTXGG r4:CXGCTCSC r5:CXXDGXTD r6:SSGDDCGC
#147 Lv11 T22 [combat] reply={"m":2} -> move 2 | tok=942p(384c)+5o 489ms
  r0:XXDTXTDC r1:CXCCDXCC r2:CTDXGDGG r3:GDGGTXGG r4:CXGGTCSC r5:CXXDGXTD r6:SSGDDCGC
#148 Lv11 T23 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=858p(384c)+9o 513ms
  r0:XXDXXGDC r1:CXCSDTCC r2:CTDCXDGG r3:GDGTTXGG r4:CXGCTCSC r5:CXXDGXTD r6:SSGDDCGC
#149 Lv11 T23 [bounty_draft] reply={"p":2} -> pick 2 | tok=716p(384c)+5o 485ms
#150 Lv12 T01 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=997p(384c)+9o 428ms
  r0:GTCCSXTS r1:GDGTXSGC r2:SDGGXTSD r3:TGCDGDXG r4:SSXGDGGC r5:XSSGTCSD r6:TDXXDXDX
#151 Lv12 T02 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=943p(384c)+9o 511ms
  r0:GTCDCXTS r1:GDGCSXGC r2:SDGTXSSD r3:TGCSXTXG r4:SSXCDGGC r5:XSSTTCSD r6:TDXXDXDX
#152 Lv12 T03 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=935p(384c)+9o 472ms
  r0:GTTDCGTS r1:GDSCSXGC r2:SDXTSXSD r3:TCCSXTXG r4:SSXCDGGC r5:XSSTTCSD r6:TDXXDXDX
#153 Lv12 T04 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=971p(384c)+9o 490ms
  r0:GTDDXCTS r1:GDTDCCGC r2:SDSCSDSD r3:TCXTSGTG r4:SSCSXGGC r5:XSXCDCSD r6:TDSTTDDX
#154 Lv12 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=1027p(384c)+9o 475ms
  r0:GSXXTCTS r1:GTTGXCGC r2:SDTDXDSD r3:TCSCSGTG r4:SSCTCGGC r5:XSXCDCSD r6:TDSTTDDX
#155 Lv12 T06 [combat] reply={"m":4} -> move 4 | tok=982p(384c)+5o 427ms
  r0:GSXTSTSC r1:GTTGCCTS r2:SDTDSCGC r3:TCSCSDSD r4:SSCTCGTC r5:XSXCDCSD r6:TDSTTDDX
#156 Lv12 T07 [combat] reply={"m":3} -> move 3 | tok=857p(384c)+5o 481ms
  r0:GCGXSTSC r1:DDTXCCTS r2:DTGTSCGC r3:TSXGSDSD r4:SDTDCGTC r5:XSXCDCSD r6:TDSTTDDX
#157 Lv12 T08 [combat] reply={"m":6} -> move 6 | tok=908p(384c)+5o 395ms
  r0:GCDTSXCC r1:DDTXGCTS r2:DTGXSSGC r3:TSXTCXSD r4:SDTGSTTC r5:XSXTDCSD r6:TDSTTDDX
#158 Lv12 T09 [combat] reply={"m":6} -> move 6 | tok=906p(384c)+5o 530ms
  r0:GCDGSXCC r1:DDTTGCTS r2:DTGCSSGC r3:TSXDCXSD r4:SDGTSTTC r5:XSXXDCSD r6:TDSXTDDX
#159 Lv12 T10 [combat] reply={"m":14} -> move 14 | tok=1013p(384c)+5o 455ms
  r0:GSCSSCSS r1:DCDGGXCC r2:DDTTSCTS r3:TTGCCSGC r4:SSXDSXSD r5:SDGTDTTC r6:TDSXTCSX
#160 Lv12 T11 [combat] reply={"m":5} -> move 5 | tok=1024p(384c)+5o 413ms
  r0:GSCGTCTS r1:DCDSSCSC r2:DDTGGXCS r3:TTGTSCTC r4:SSXCCSGD r5:SDGDSXSC r6:TDSXDCSX
#161 Lv12 T12 [combat] reply={"m":11} -> move 11 | tok=1030p(384c)+5o 386ms
  r0:CCSCXCTS r1:GXCTTCSC r2:GSDGSXCS r3:DCCSSCTC r4:SSXCCSGD r5:SDGDSXSC r6:TDSXDCSX
#162 Lv12 T13 [combat] reply={"m":5} -> move 5 | tok=1036p(384c)+5o 417ms
  r0:CCSCGCTS r1:GXCTTCSC r2:GSDGCXCS r3:DCCSXCTC r4:SSXCXCGD r5:SDGDTXSC r6:TDSXDCSX
#163 Lv12 T13 [bounty_draft] reply={"p":0} -> pick 0 | tok=717p(384c)+5o 475ms
#164 Lv13 T01 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=1040p(384c)+9o 506ms
  r0:TGXSTCXC r1:TGCGDDXS r2:CSXCXCSG r3:GSSXGDCC r4:XDDSDXSC r5:DSDSXTDD r6:CDXXSDCS
#165 Lv13 T02 [combat] reply={"m":8} -> move 8 | tok=989p(384c)+5o 494ms
  r0:XSXDCCXC r1:XSCCGDXS r2:TCDSSCSG r3:TDTGTDCC r4:GCGXDXSC r5:XSXSDTDD r6:CGDSSDCS
#166 Lv13 T03 [combat] reply={"m":1} -> move 1 | tok=968p(384c)+5o 409ms
  r0:XSTXCDSX r1:XSXDDTXC r2:TCDSGDXS r3:TDTGSCSG r4:GCGXTDCC r5:XSXSDXSC r6:CGDSSTCS
#167 Lv13 T04 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=960p(384c)+9o 508ms
  r0:XSTXCDXG r1:XSXDDTCD r2:TCDSGDSD r3:TDTGSCSS r4:GCGXTDCC r5:XSXSDXSS r6:CGDSSTSG
#168 Lv13 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=928p(384c)+9o 522ms
  r0:XSTDTTDG r1:XSXXCGTG r2:TCDSGTSD r3:TDTGSDTD r4:GCGXTDSS r5:XSXSDXXS r6:CGDSSTCG
#169 Lv13 T06 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=886p(384c)+9o 460ms
  r0:XCTSDTDG r1:SSTDCGTG r2:TCDSGTSD r3:TDTGSDTD r4:GCGXTDSS r5:XSXSDXXS r6:CGDSSTCG
#170 Lv13 T07 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=918p(384c)+9o 495ms
  r0:GXGDXGDG r1:XCSDDTTG r2:TCCGSCSD r3:TDDGDGTD r4:GCDCGDSS r5:XSTSXCXS r6:CGDDSXCG
#171 Lv13 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=973p(384c)+9o 489ms
  r0:GXGXSDTG r1:XCSDXXTG r2:TCCXXCDD r3:TDDGSCSD r4:GCDCDGTS r5:XSTSGDSS r6:CGDDSCCG
#172 Lv13 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=918p(384c)+9o 497ms
  r0:GXXSCDTG r1:XCCDDXTG r2:TCDXGCDD r3:TDGGSCSD r4:GCSCDGTS r5:XSCSGDSS r6:CGTDSCCG
#173 Lv13 T10 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=984p(384c)+9o 511ms
  r0:SGDXSDTG r1:GSSDCXTG r2:TGSCDCDD r3:TCTSGCSD r4:GCCDSGTS r5:XDDXDDSS r6:CGTDSCCG
#174 Lv13 T11 [combat] reply={"m":3} -> move 3 | tok=1023p(384c)+5o 508ms
  r0:SCGXGGTG r1:GGDXSDTG r2:TSSDCXDD r3:TGSCDCSD r4:GCTSGCTS r5:XCCXSGSS r6:CGTDSCCG
#175 Lv13 T12 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=969p(384c)+9o 471ms
  r0:SCGXGTSX r1:GGDXSCTG r2:TSSDCGTG r3:TGSCDDSD r4:GCTSGGTS r5:XCCXSXSS r6:CGTDSGCG
#176 Lv13 T13 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=995p(384c)+9o 401ms
  r0:SCGXCTDT r1:GGDXCXSX r2:TSSCDCTG r3:TGSCGGTG r4:GCTSSCSD r5:XCCXXTTS r6:CGTDSCCG
#177 Lv13 T14 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=1003p(384c)+9o 411ms
  r0:DSTDDTDT r1:SCTDCXSX r2:TSDTCCTG r3:TGSCDGTG r4:GCTCGCSD r5:XCCXXTTS r6:CGTDSCCG
#178 Lv13 T15 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=964p(384c)+9o 477ms
  r0:DCTCDTDT r1:DSXDCXSX r2:SSCTCCTG r3:TCGCDGTG r4:TGXCGCSD r5:GCTXXTTS r6:XGTDSCCG
#179 Lv13 T16 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=883p(384c)+9o 431ms
  r0:DCTSCCDT r1:DSXGDTSX r2:SSTGCXTG r3:TCGCDGTG r4:TGXDGCSD r5:GCTXXTTS r6:XGTDSCCG
#180 Lv13 T17 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=897p(384c)+9o 465ms
  r0:DCXTCCDT r1:DSGXDTSX r2:SSXTCXTG r3:TCCTDGTG r4:TGXDGCSD r5:GCTXXTTS r6:XGTDSCCG
#181 Lv13 T18 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=929p(384c)+9o 526ms
  r0:TSSCTCDT r1:DCGTCTSX r2:DSSGDXTG r3:TCDTCGTG r4:TGCTDCSD r5:GCTDGTTS r6:XGTDSCCG
#182 Lv13 T19 [combat] reply={"m":3} -> move 3 | tok=903p(384c)+5o 453ms
  r0:TSSXCCDT r1:DCGSCCSX r2:DSSGDXTG r3:TCDTCGTG r4:TGCDTCSD r5:GCTGGTTS r6:XGTTSCCG
#183 Lv13 T20 [combat] reply={"m":13} -> move 13 | tok=1008p(384c)+5o 498ms
  r0:TSGCGGDT r1:DCSXCCSX r2:DSGXDCTG r3:TCSSDXTG r4:TGCTTCSD r5:GCTGGTTS r6:XGTTSCCG
#184 Lv13 T21 [combat] reply={"m":0} -> move 0 | tok=919p(384c)+5o 507ms
  r0:TSDSDCTT r1:DCDTCDSX r2:DGSDXXTG r3:TCSTSXTG r4:TGCXTCSD r5:GCGSGTTS r6:XGTSSCCG
#185 Lv13 T22 [combat] reply={"m":1} -> move 1 | tok=926p(384c)+5o 383ms
  r0:TSDSSGXT r1:DCDTCCTX r2:DGSDXXTG r3:TCSTSXGG r4:TGCXTCCD r5:GCGSGTTS r6:XGTSSCCG
#186 Lv13 T22 [bounty_draft] reply={"p":2} -> pick 2 | tok=711p(384c)+5o 399ms
#187 Lv14 T01 [combat] reply={"t":2,"m":4} -> tmove 2 4 | tok=989p(384c)+9o 505ms
  r0:SXSCTSCS r1:SDDXGDGG r2:XXDXCTSC r3:SDXCSXCT r4:TGTGXTSX r5:SSTDDTSX r6:DGGXDXTD
#188 Lv14 T02 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=944p(384c)+9o 406ms
  r0:CSXXTSCS r1:SXSCGDGG r2:SDDXCTSC r3:CDDCSXCT r4:TGTGXTSX r5:SSTDDTSX r6:DGGXDXTD
#189 Lv14 T03 [combat] reply={"t":2,"m":4} -> tmove 2 4 | tok=909p(384c)+9o 413ms
  r0:DTXXTSTS r1:CGTCGDDG r2:SDDXCTCC r3:CDDCSXCT r4:TGTGXTGX r5:SSTDDTCX r6:DGGXDXTD
#190 Lv14 T04 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=900p(384c)+9o 475ms
  r0:DTGCCTTD r1:CGTCTDTC r2:SDDXGSDX r3:CDDCSSCX r4:TGTGXDGS r5:SSTDDTCG r6:DGGXDXDT
#191 Lv14 T05 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=843p(384c)+9o 404ms
  r0:DTGSSTXD r1:CGTCXCTC r2:SDDXGSDX r3:CDDCSSCX r4:TGTGXDGS r5:SSTDDTCG r6:DGGXDXDT
#192 Lv14 T06 [combat] reply={"t":2,"m":10} -> tmove 2 10 | tok=1017p(384c)+9o 493ms
  r0:GTGGCTSG r1:XGGXTDGS r2:TCCXSXTC r3:XSCSGCGD r4:DCDCDDGC r5:TDSGXXSD r6:SGCXDCDG
#193 Lv14 T07 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=997p(384c)+9o 506ms
  r0:GGSCXXCC r1:XTGSTSDX r2:TCCXCTCT r3:XSCXTDTC r4:DCDSSXGD r5:TDSCGCGC r6:SGCGDCSG
#194 Lv14 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=970p(384c)+9o 471ms
  r0:SCGCDGCC r1:XTSSXXCX r2:TCCXTSDT r3:XSCXCDCC r4:DCDSSXGD r5:TDSCGCGC r6:SGCGDCSG
#195 Lv14 T09 [combat] reply={"m":2} -> move 2 | tok=1012p(384c)+5o 463ms
  r0:SCGGSSCC r1:XTGGDGDC r2:TCSCSSGT r3:XSCDTDSC r4:DCDSSXDD r5:TDSCGCDC r6:SGCGDCCS
#196 Lv14 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=1003p(384c)+9o 437ms
  r0:XXDCSSCC r1:XCGGDGDC r2:TTGGSSGT r3:XSSDTDSC r4:DCDSSXDD r5:TDSCGCDC r6:SGCGDCCS
#197 Lv14 T11 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=998p(384c)+9o 414ms
  r0:CXDCSSCC r1:DCGGDGDC r2:XTXGSSGT r3:TSDDTDSC r4:DCGDSXDD r5:TDGCGCDC r6:SGCGDCCS
#198 Lv14 T12 [combat] reply={"m":7} -> move 7 | tok=1021p(384c)+5o 484ms
  r0:CXSCCXSS r1:DCCGDSDX r2:XTCGSGDC r3:TSDDTSGT r4:DCGDSXSC r5:TDXCGCDC r6:SGDCDCCS
#199 Lv14 T13 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=953p(384c)+9o 401ms
  r0:CXSGDTTS r1:DCCGDXDX r2:XTCXXGDC r3:TSDDCTGT r4:DCGDDXSC r5:TDXCGCDC r6:SGDCDCCS
#200 Lv14 T14 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=1049p(384c)+9o 504ms
  r0:CXDDGSCS r1:DCSGGCSX r2:XTCSXTDC r3:TSCGCSDT r4:DCGDCXSC r5:TDXCGCDC r6:SGDCDCCS
#201 Lv14 T15 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=961p(384c)+9o 513ms
  r0:CXDCTXDC r1:DCSDGXDS r2:XTCSXSXC r3:TSCGCCGT r4:DCGDXSDC r5:TDXCGCXC r6:SGDCDTCS
#202 Lv14 T16 [combat] reply={"m":0} -> move 0 | tok=952p(384c)+5o 467ms
  r0:CXDCDSSC r1:DCSDCXXS r2:XTCGTXXC r3:TSCGCCGT r4:DCGDXSDC r5:TDXCGCXC r6:SGDCDTCS
#203 Lv14 T17 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=902p(384c)+9o 493ms
  r0:CXSDDCGS r1:DSSTCSSC r2:XTDGTXXC r3:TSDGCCGT r4:DCGDXSDC r5:TDXCGCXC r6:SGDCDTCS
#204 Lv14 T18 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=973p(384c)+9o 414ms
  r0:CXCSTCGS r1:DSTGCSSC r2:XTGGTXXC r3:TSTDCCGT r4:DCCTXSDC r5:TDDCGCXC r6:SGDCDTCS
#205 Lv14 T19 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=1035p(384c)+9o 483ms
  r0:DCCSTCDG r1:CXCGCCGC r2:DSTGTXXC r3:XSGDCCGT r4:DCCTXSDC r5:TDDCGCXC r6:SGDCDTCS
#206 Lv14 T20 [combat] reply={"m":6} -> move 6 | tok=1099p(384c)+5o 387ms
  r0:DCCDTCDG r1:CXCCXCGC r2:DSTDCXXC r3:XSDSCCGT r4:DCCTXSDC r5:TDDCGCXC r6:SGDCDTCS
#207 Lv14 T21 [combat] reply={"m":7} -> move 7 | tok=1041p(384c)+5o 514ms
  r0:DCTCGCXG r1:CXCDCTDC r2:DSTDTCGC r3:XSDSCSGT r4:DCCTXSDC r5:TDDCGCXC r6:SGDCDTCS
#208 Lv14 T22 [combat] reply={"m":7} -> move 7 | tok=905p(384c)+5o 496ms
  r0:DSDDSSXS r1:CCTGGSXG r2:DXCGCCDC r3:XSTTCCGC r4:DSSXXSGT r5:TDDXGSDC r6:SGDTDTXS
#209 Lv14 T23 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=848p(384c)+9o 493ms
  r0:SXDTSSXT r1:CCTGGSXT r2:DXCGCCDC r3:XSTTCCGS r4:DSSXXSGG r5:TDDXGSDT r6:SGDTDTXS
#210 Lv14 T24 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=882p(384c)+9o 382ms
  r0:TCDCSSXT r1:DGTTGSXT r2:DXDGCCDC r3:SDTGCCGS r4:DSSXXSGG r5:TDDXGSDT r6:SGDTDTXS
#211 Lv14 T25 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=804p(384c)+9o 433ms
  r0:GCDCSSXT r1:XGTTGSXT r2:XXDGCCDC r3:DSTGCCGS r4:TSSXXSGG r5:TDDXGSDT r6:SGDTDTXS
#212 Lv14 T26 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=810p(384c)+9o 465ms
  r0:GCDTGCXT r1:XGTCGGXT r2:XXDDTSDC r3:DSTSCCGS r4:TSSXXSGG r5:TDDXGSDT r6:SGDTDTXS
#213 Lv14 T26 [bounty_draft] reply={"p":1} -> pick 1 | tok=718p(384c)+5o 401ms
#214 Lv15 T01 [combat] reply={"m":5} -> move 5 | tok=1036p(384c)+5o 400ms
  r0:TDCCDTCT r1:XCGTCGCX r2:GSTXCXGT r3:TTDDGGCX r4:DCSTSSDT r5:CXTCDDCT r6:GXCSSXDD
#215 Lv15 T02 [combat] reply={"m":0} -> move 0 | tok=989p(384c)+5o 388ms
  r0:TDCCTTSX r1:XCGTDSDT r2:GSTXCTSS r3:TTDDCGCG r4:DCSTSSDT r5:CXTCDDCX r6:GXCSSXDD
#216 Lv15 T03 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=939p(384c)+9o 522ms
  r0:TXDXTGSX r1:XDGTDTSX r2:GSTXCSDT r3:TTDDCTSS r4:DCSTSGCG r5:CXTCDSDT r6:GXCSSXCX
#217 Lv15 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=909p(384c)+9o 487ms
  r0:TXDXTGGX r1:XDGTDTCX r2:GSTXCDDT r3:TTDDCTXS r4:DCSTSGCG r5:CXTCDSDT r6:GXCSSXCX
#218 Lv15 T05 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=922p(384c)+9o 421ms
  r0:TXSTSSGX r1:XXGXDGCX r2:GSTXCDDT r3:TTDDCTXS r4:DCSTSGCG r5:CXTCDSDT r6:GXCSSXCX
#219 Lv15 T06 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=940p(384c)+9o 469ms
  r0:SSGTSXGX r1:TXSGSSGX r2:GSTXCGCT r3:TTDDCTXS r4:DCSTSGCG r5:CXTCDSDT r6:GXCSSXCX
#220 Lv15 T07 [combat] reply={"t":2,"m":6} -> tmove 2 6 | tok=970p(384c)+9o 507ms
  r0:SSGTGXCX r1:TXSGGSGX r2:GSTXTCTT r3:TTDDSTXS r4:DCSTSGCG r5:CXTCCDDT r6:GXCSCXCX
#221 Lv15 T08 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=935p(384c)+9o 500ms
  r0:SSGTXSTG r1:TXSGGXCX r2:GSTXGSGX r3:TTDDSCXS r4:DCSTSGCG r5:CXTCCDDT r6:GXCSCXCX
#222 Lv15 T09 [combat] reply={"t":2,"m":4} -> tmove 2 4 | tok=882p(384c)+9o 483ms
  r0:GSGTDDTG r1:TTCCTSCX r2:TXGDGSGD r3:GSCXGCSG r4:DCDCSGCS r5:CXSTSDDT r6:GXTSCXCX
#223 Lv15 T10 [combat] reply={"t":2,"m":4} -> tmove 2 4 | tok=951p(384c)+9o 524ms
  r0:GXCSXDTG r1:TSXCCSCX r2:TTGTSSGD r3:GXGDDCSG r4:DSDXTGCS r5:CXSTGDDT r6:GXTCGXCX
#224 Lv15 T11 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=987p(384c)+9o 484ms
  r0:GGDDCDTG r1:TXCSXSCX r2:TGXCCSGD r3:GXGTSCSG r4:DSGXTGCS r5:CTSTGDDT r6:GSTCGXCX
#225 Lv15 T12 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=902p(384c)+9o 476ms
  r0:GDDTXTXG r1:TGXDXDTX r2:TXSSCDCD r3:GGDTXSGG r4:DSCXTGCS r5:CTSTGDDT r6:GSTCGXCX
#226 Lv15 T13 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=886p(384c)+9o 402ms
  r0:GGCDCTXG r1:TGXTGDTX r2:TXSSXDCD r3:GGDTCSGG r4:DSCXTGCS r5:CTSTGDDT r6:GSTCGXCX
#227 Lv15 T14 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=868p(384c)+9o 604ms
  r0:GSCDCTXG r1:TGXTGDTX r2:TXSSXDCD r3:GSDTCSGG r4:DGCXTGCS r5:CDTTGDDT r6:GXTCGXCX
#228 Lv15 T15 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=855p(384c)+9o 492ms
  r0:GSTXCGTG r1:TGXTGDTX r2:TXSSXDCD r3:GSDDCSGG r4:DGCTXGCS r5:CDTSGDDT r6:GXTCGXCX
#229 Lv15 T16 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=946p(384c)+9o 513ms
  r0:GSCCSTCG r1:TGTTCSTT r2:TXSSXDTX r3:GSDDCDCD r4:DGCTXSCS r5:CDTSGDDT r6:GXTCGXCX
#230 Lv15 T17 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=942p(384c)+9o 482ms
  r0:GSGDGTXG r1:TGTTSSDT r2:TXSSXDXX r3:GSDDCDCD r4:DGCTXSTS r5:CDTSGDTT r6:GXTCGXDX
#231 Lv15 T18 [combat] reply={"m":11} -> move 11 | tok=1032p(384c)+5o 477ms
  r0:GSXGCGSC r1:TSXGXSSC r2:TGDCGXXG r3:GXGDGDXT r4:DGDCXGTS r5:CDSSGDTT r6:GXGCGXDX
#232 Lv15 T19 [combat] reply={"m":0} -> move 0 | tok=1029p(384c)+5o 499ms
  r0:GSXGXGSC r1:TSXGTSSC r2:TGDCTXXG r3:GXGDGDXT r4:DGDCCXTS r5:CDSSCDTT r6:GXGCXXDX
#233 Lv15 T20 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=981p(384c)+9o 520ms
  r0:SGTGXDSC r1:GSXGTSSC r2:TSXCTSXG r3:TXDDGGDT r4:DGDCCSTS r5:CDSSCDTT r6:GXGCXXDX
#234 Lv15 T21 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=951p(384c)+9o 495ms
  r0:SGTGGXXC r1:GSXGXDCC r2:TSXCTSSG r3:TXDDTSXT r4:DGDCGGDS r5:CDSSCSTT r6:GXGCCDTD
#235 Lv15 T22 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=982p(384c)+9o 579ms
  r0:SGSGXSGC r1:GSXGGDCC r2:TSXCTSSG r3:TDTDTSXT r4:DGDCGGDS r5:CDSSCSTT r6:GXGCCDTD
```

</details>
