# Game 12 · DEPUTY (Balanced) — CLEARED LV 15

- **Agent:** `DEPUTY` (Balanced persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **CLEARED LV 15** (`victory`, Level `15/15`, Stage `3`)
- **Final Hero:** LV `15` | HP `65/210` | SHD `0` | ATK `52` | Mult `1.75x`
- **Final Powers (3/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] DUST CLOAK` (T1 cactus, 6g) · `[2] GATLING VOLLEY` (T3 tonic, 15g)
- **Bounties Picked (12):** `bandolier_charge`, `iron_sights`, `saloon_tonic`, `bandolier_charge`, `iron_sights`, `bandolier_charge`, `iron_sights`, `iron_sights`, `iron_sights`, `bandolier_charge`, `iron_sights`, `bandolier_charge`
- **Combat Telemetry:** `197` swaps | `44` extra turns | `4883` dmg dealt | `1066` dmg taken
- **LLM Usage & Timing:** `211` decisions (`0` fallbacks) | Prompt `183,435` tok (Cached `81,664` tok, `44.5%`) | Completion `1,623` tok | Total `185,058` tok | `100.76s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 4` — (3,6-3,7) 5C +TURN | +1 EXTRA TURN |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 0` — (0,5-1,5) 3X ~18dmg | Dealt 18 dmg; Took 17 dmg |
| 3 | 1 | `combat` | 163/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 4` — (3,2-4,2) 3S | (3,2-4,2) 3S |
| 4 | 1 | `combat` | 163/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 11` — (6,6-6,7) 3G +3gold | (6,6-6,7) 3G +3gold |
| 5 | 1 | `combat` | 163/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 50/68hp | `move 5` — (5,1-5,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg |
| 6 | 1 | `combat` | 163/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 20/68hp | `tmove 0 4` — (6,3-6,4) 3S | (6,3-6,4) 3S |
| 7 | 1 | `combat` | 163/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 20/68hp | `move 5` — (3,5-3,6) 3S | Cast SNAP SHOT; Dealt 20 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 8 | 1 | `bounty_draft` | 163/180hp 18atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 2 (HP 163->180) |
| 9 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 2` — (1,6-1,7) 3X ~20dmg | Dealt 20 dmg; Took 11 dmg |
| 10 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 67/87hp | `move 3` — (1,4-1,5) 5G +TURN +5gold | Dealt 35 dmg; +1 EXTRA TURN |
| 11 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 32/87hp | `move 0` — (0,2-1,2) 4T +TURN | +1 EXTRA TURN |
| 12 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 32/87hp | `tmove 0 0` — (0,2-1,2) 3X ~20dmg+3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 32 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 13 | 2 | `bounty_draft` | 169/180hp 20atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 3 (HP 169->180) |
| 14 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 4` — (2,5-2,6) 4C +TURN | +1 EXTRA TURN |
| 15 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,3-1,3) 3X ~24dmg | Dealt 24 dmg; Took 11 dmg |
| 16 | 3 | `combat` | 169/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 5` — (3,6-4,6) 3X ~24dmg | Dealt 24 dmg; Took 15 dmg |
| 17 | 3 | `combat` | 154/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 29/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 3` — (2,1-2,2) 5T +TURN | +1 EXTRA TURN |
| 18 | 3 | `combat` | 154/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 29/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 10` — (4,3-4,4) 3S | +1 EXTRA TURN |
| 19 | 3 | `combat` | 154/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 29/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,3-0,4) 3T | (0,3-0,4) 3T |
| 20 | 3 | `combat` | 154/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 29/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,3-1,3) 3D | (0,3-1,3) 3D |
| 21 | 3 | `combat` | 154/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 29/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 3` — (5,4-6,4) 3X ~24dmg | Dealt 24 dmg; Took 11 dmg |
| 22 | 3 | `combat` | 143/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 5/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 3` — (2,3-2,4) 3T+3C | (2,3-2,4) 3T+3C |
| 23 | 3 | `combat` | 143/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 5/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 5` — (4,4-4,5) 4S +TURN | +1 EXTRA TURN |
| 24 | 3 | `combat` | 143/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 5/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,6-1,6) 3D | (0,6-1,6) 3D |
| 25 | 3 | `combat` | 143/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 5/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,0-0,1) 3X ~24dmg | Dealt 5 dmg; KO'd DUST DRIFTER |
| 26 | 3 | `combat` | 143/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (4,0-4,1) 3S | Took 11 dmg |
| 27 | 3 | `combat` | 132/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (4,2-5,2) 3D | (4,2-5,2) 3D |
| 28 | 3 | `combat` | 132/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 77/77hp | `move 0` — (0,1-0,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg |
| 29 | 3 | `combat` | 132/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 31/77hp | `tmove 1 5` — (4,5-4,6) 3X ~24dmg | Dealt 24 dmg |
| 30 | 3 | `combat` | 132/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 7/77hp | `tmove 1 0` — (0,7-1,7) 3X ~24dmg | Dealt 7 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 31 | 3 | `bounty_draft` | 132/180hp 24atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 4 (HP 132->206) |
| 32 | 4 | `combat` | 206/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 7` — (4,5-4,6) 3X ~24dmg+3D | Dealt 24 dmg; Took 12 dmg |
| 33 | 4 | `combat` | 194/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 74/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,2-0,3) 3T | (0,2-0,3) 3T |
| 34 | 4 | `combat` | 194/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 74/98hp · [1]DUST DRIFTER 81/81hp | `move 5` — (2,3-3,3) 3T | Took 12 dmg |
| 35 | 4 | `combat` | 182/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 74/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 8` — (3,3-3,4) 3S | (3,3-3,4) 3S |
| 36 | 4 | `combat` | 182/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 74/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 10` — (5,4-6,4) 3X ~24dmg | Dealt 24 dmg |
| 37 | 4 | `combat` | 182/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 50/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 5` — (5,3-6,3) 3X ~24dmg | Dealt 24 dmg |
| 38 | 4 | `combat` | 182/210hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 26/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 5` — (2,2-2,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 26 dmg; KO'd CATTLE RUSTLER; Took 16 dmg |
| 39 | 4 | `combat` | 166/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 5` — (4,0-5,0) 3S | (4,0-5,0) 3S |
| 40 | 4 | `combat` | 166/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 4` — (3,2-4,2) 3G +3gold | Took 11 dmg |
| 41 | 4 | `combat` | 155/210hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 81/81hp | `move 3` — (3,3-4,3) 3S | (3,3-4,3) 3S |
| 42 | 4 | `combat` | 155/210hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 0` — (3,1-3,2) 3D | +1 EXTRA TURN |
| 43 | 4 | `combat` | 155/210hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 81/81hp | `move 0` — (0,2-0,3) 3X ~24dmg | Dealt 24 dmg |
| 44 | 4 | `combat` | 155/210hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 57/81hp | `move 2` — (1,3-2,3) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 57 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 45 | 4 | `bounty_draft` | 155/210hp 24atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 5 (HP 155->208) |
| 46 | 5 | `combat` | 208/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 13` — [target 1] (5,6-5,7) 3X ~26dmg | Targeted [1] CATTLE RUSTLER; Dealt 26 dmg; Took 14 dmg |
| 47 | 5 | `combat` | 194/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 77/103hp | `tmove 1 2` — (1,0-1,1) 3X ~26dmg | Dealt 26 dmg |
| 48 | 5 | `combat` | 194/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 51/103hp | `tmove 1 2` — (1,4-2,4) 3T | Dealt 31 dmg; Took 14 dmg |
| 49 | 5 | `combat` | 180/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 20/103hp | `tmove 1 0` — (0,5-0,6) 3C | (0,5-0,6) 3C |
| 50 | 5 | `combat` | 180/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 20/103hp | `tmove 1 1` — (0,3-1,3) 4T +TURN | +1 EXTRA TURN |
| 51 | 5 | `combat` | 180/210hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 20/103hp | `tmove 1 5` — (1,5-2,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 52 | 5 | `combat` | 180/210hp 26atk · [0]SNAP SHOT(T1 4/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 20/103hp | `tmove 1 5` — (1,6-2,6) 4S +TURN | +1 EXTRA TURN |
| 53 | 5 | `combat` | 180/210hp 26atk · [0]SNAP SHOT(T1 4/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 20/103hp | `tmove 1 1` — (0,1-1,1) 4D +TURN | +1 EXTRA TURN |
| 54 | 5 | `combat` | 180/210hp 26atk · [0]SNAP SHOT(T1 4/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 20/103hp | `tmove 1 0` — (0,3-1,3) 3S | Dealt 20 dmg; KO'd CATTLE RUSTLER |
| 55 | 5 | `combat` | 180/210hp 26atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 0` — (1,3-2,3) 3X ~26dmg | Dealt 26 dmg |
| 56 | 5 | `combat` | 180/210hp 26atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 115/141hp | `tmove 0 0` — (0,3-0,4) 3X ~26dmg | Dealt 26 dmg |
| 57 | 5 | `combat` | 180/210hp 26atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 89/141hp | `tmove 0 1` — (2,3-2,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg |
| 58 | 5 | `combat` | 180/210hp 26atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 33/141hp | `tmove 0 6` — (5,6-5,7) 3D | Took 15 dmg |
| 59 | 5 | `combat` | 165/210hp 26atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 33/141hp | `tmove 0 4` — (4,1-4,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 33 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 60 | 5 | `power_draft` | 165/210hp 26atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 2` — Drafted DUST CLOAK (T1 cactus) | Drafted DUST CLOAK (T1 cactus); Started Lv 6 (HP 165->207) |
| 61 | 6 | `combat` | 207/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 1` — (0,2-0,3) 5S +TURN | +1 EXTRA TURN |
| 62 | 6 | `combat` | 207/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (1,2-1,3) 3X ~26dmg | Dealt 26 dmg; Took 14 dmg |
| 63 | 6 | `combat` | 193/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 87/113hp (5/9) · [1]DUST DRIFTER 90/90hp | `move 7` — (4,4-4,5) 3D+3G +3gold | (4,4-4,5) 3D+3G +3gold |
| 64 | 6 | `combat` | 193/210hp 26atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 87/113hp (8/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (0,5-0,6) 3X ~26dmg | Dealt 26 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 65 | 6 | `combat` | 173/210hp 26atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 61/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (0,2-0,3) 3X ~26dmg | Dealt 26 dmg |
| 66 | 6 | `combat` | 173/210hp 26atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 35/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (0,0-1,0) 3X ~26dmg | Dealt 26 dmg |
| 67 | 6 | `combat` | 173/210hp 26atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 9/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (1,2-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 9 dmg; KO'd DUST OUTLAW |
| 68 | 6 | `combat` | 173/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST DRIFTER 90/90hp | `tmove 1 2` — (1,6-1,7) 3S | (1,6-1,7) 3S |
| 69 | 6 | `combat` | 173/210hp 26atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST DRIFTER 90/90hp | `move 2` — (1,4-2,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 70 | 6 | `combat` | 173/210hp 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST DRIFTER 90/90hp | `move 0` — (0,1-1,1) 3C +3cactus | Took 12 dmg |
| 71 | 6 | `combat` | 161/210hp 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST DRIFTER 90/90hp | `tmove 1 7` — (4,5-4,6) 3S | (4,5-4,6) 3S |
| 72 | 6 | `combat` | 161/210hp 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST DRIFTER 90/90hp | `tmove 1 8` — (3,5-4,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg |
| 73 | 6 | `combat` | 161/210hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST DRIFTER 34/90hp | `move 8` — (3,7-4,7) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 33 HP |
| 74 | 6 | `combat` | 194/210hp +23shd 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST DRIFTER 34/90hp | `tmove 1 8` — (3,1-4,1) 3S | (3,1-4,1) 3S |
| 75 | 6 | `combat` | 194/210hp +23shd 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST DRIFTER 34/90hp | `tmove 1 0` — (1,2-2,2) 3S | Took 3 dmg (23 blocked) |
| 76 | 6 | `combat` | 191/210hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST DRIFTER 34/90hp | `move 4` — (2,2-3,2) 3D+3G +3gold | Took 26 dmg |
| 77 | 6 | `combat` | 165/210hp 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST DRIFTER 34/90hp | `tmove 1 2` — (0,5-1,5) 3X ~26dmg | Dealt 26 dmg |
| 78 | 6 | `combat` | 165/210hp 26atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST DRIFTER 8/90hp | `tmove 1 5` — (4,2-5,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 8 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 79 | 6 | `bounty_draft` | 165/210hp 26atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 7 (HP 165->207) |
| 80 | 7 | `combat` | 207/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 10` — (5,5-6,5) 4X ~44dmg +TURN | Dealt 80 dmg; +1 EXTRA TURN |
| 81 | 7 | `combat` | 207/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 48/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 1` — (0,6-1,6) 3X ~30dmg | Dealt 30 dmg |
| 82 | 7 | `combat` | 207/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 18/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `move 6` — (1,1-2,1) 5D+3T +TURN | +1 EXTRA TURN |
| 83 | 7 | `combat` | 207/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 18/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 7` — (6,3-6,4) 3S | (6,3-6,4) 3S |
| 84 | 7 | `combat` | 207/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 18/128hp (6/8) · [1]DUST OUTLAW 118/118hp (6/9) | `tmove 0 4` — (4,2-5,2) 3C +3cactus | +1 EXTRA TURN |
| 85 | 7 | `combat` | 207/210hp 30atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 18/128hp (6/8) · [1]DUST OUTLAW 118/118hp (6/9) | `move 2` — (3,4-4,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 86 | 7 | `combat` | 207/210hp 30atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 18/128hp (6/8) · [1]DUST OUTLAW 118/118hp (6/9) | `tmove 0 3` — (6,2-6,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 3 HP; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 10 dmg (23 blocked) |
| 87 | 7 | `combat` | 200/210hp 30atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 18/128hp (0/8) · [1]DUST OUTLAW 118/118hp (6/9) | `tmove 0 6` — (5,3-6,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 18 dmg; KO'd RATTLER BANDIT; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 57 dmg |
| 88 | 7 | `combat` | 143/210hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 118/118hp (0/9) | `move 8` — (4,4-5,4) 4S +TURN | +1 EXTRA TURN |
| 89 | 7 | `combat` | 143/210hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 118/118hp (0/9) | `tmove 1 8` — (4,6-5,6) 3X ~30dmg | Dealt 30 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 90 | 7 | `combat` | 123/210hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 88/118hp (0/9) | `tmove 1 4` — (3,5-4,5) 3G +3gold | (3,5-4,5) 3G +3gold |
| 91 | 7 | `combat` | 123/210hp 30atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 88/118hp (0/9) | `tmove 1 1` — (1,6-1,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 64 dmg; Took 15 dmg |
| 92 | 7 | `combat` | 108/210hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 24/118hp (0/9) | `tmove 1 7` — (6,2-6,3) 3G +3gold | (6,2-6,3) 3G +3gold |
| 93 | 7 | `combat` | 108/210hp 30atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 24/118hp (3/9) | `tmove 1 1` — (0,2-1,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 24 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 94 | 7 | `bounty_draft` | 108/210hp 30atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 8 (HP 108->161) |
| 95 | 8 | `combat` | 161/210hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 10` — (4,1-4,2) 4D+3G +TURN +3gold | +1 EXTRA TURN |
| 96 | 8 | `combat` | 161/210hp 32atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 5` — (3,4-4,4) 3D+3C +3cactus | Took 37 dmg |
| 97 | 8 | `combat` | 124/210hp 32atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 1` — (2,4-2,5) 4T +TURN | +1 EXTRA TURN |
| 98 | 8 | `combat` | 124/210hp 32atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 2` — (2,4-3,4) 3D+3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 77 dmg; Took 17 dmg |
| 99 | 8 | `combat` | 107/210hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 63/140hp (4/8) · [1]DUST OUTLAW 124/124hp (4/9) | `tmove 0 1` — (2,2-3,2) 4G +TURN +4gold | +1 EXTRA TURN |
| 100 | 8 | `combat` | 107/210hp 32atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 63/140hp (4/8) · [1]DUST OUTLAW 124/124hp (4/9) | `tmove 0 7` — (5,6-6,6) 3X ~32dmg | Cast DUST CLOAK; Dealt 32 dmg; Healed 37 HP; Blocked 17 dmg |
| 101 | 8 | `combat` | 144/210hp +9shd 32atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 31/140hp (4/8) · [1]DUST OUTLAW 124/124hp (4/9) | `tmove 0 6` — (5,4-5,5) 3D+3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 31 dmg; KO'd DYNAMITE KID |
| 102 | 8 | `combat` | 144/210hp +9shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 124/124hp (4/9) | `tmove 1 0` — (2,1-2,2) 3T | (2,1-2,2) 3T |
| 103 | 8 | `combat` | 144/210hp +9shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 124/124hp (4/9) | `tmove 1 0` — (0,5-1,5) 3T | (0,5-1,5) 3T |
| 104 | 8 | `combat` | 144/210hp +9shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 124/124hp (7/9) | `tmove 1 3` — (1,1-2,1) 3X ~32dmg | Dealt 32 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 11 dmg (9 blocked) |
| 105 | 8 | `combat` | 133/210hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 92/124hp (0/9) | `move 7` — (2,4-3,4) 3C +3cactus | (2,4-3,4) 3C +3cactus |
| 106 | 8 | `combat` | 133/210hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 92/124hp (0/9) | `tmove 1 6` — (3,6-4,6) 3S | Took 16 dmg |
| 107 | 8 | `combat` | 117/210hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 92/124hp (0/9) | `tmove 1 2` — (1,2-1,3) 3X ~32dmg | Dealt 32 dmg |
| 108 | 8 | `combat` | 117/210hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 60/124hp (0/9) | `tmove 1 4` — (2,6-3,6) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 37 HP |
| 109 | 8 | `combat` | 154/210hp +26shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 60/124hp (5/9) | `tmove 1 3` — (1,5-2,5) 4S +TURN | +1 EXTRA TURN |
| 110 | 8 | `combat` | 154/210hp +26shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 60/124hp (5/9) | `tmove 1 0` — (1,4-1,5) 3C +3cactus | (1,4-1,5) 3C +3cactus |
| 111 | 8 | `combat` | 154/210hp +26shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 60/124hp (5/9) | `move 4` — (3,5-3,6) 4D +TURN | +1 EXTRA TURN |
| 112 | 8 | `combat` | 154/210hp +26shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 60/124hp (5/9) | `tmove 1 2` — (3,4-3,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Dealt 56 dmg; Healed 37 HP; +1 EXTRA TURN |
| 113 | 8 | `combat` | 191/210hp +52shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 4/124hp (5/9) | `tmove 1 0` — (1,3-2,3) 3T | Blocked 16 dmg |
| 114 | 8 | `combat` | 191/210hp +36shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 4/124hp (5/9) | `tmove 1 0` — (0,3-1,3) 3S | Blocked 16 dmg |
| 115 | 8 | `combat` | 191/210hp +20shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 4/124hp (5/9) | `tmove 1 1` — (1,4-1,5) 3C +3cactus | (1,4-1,5) 3C +3cactus |
| 116 | 8 | `combat` | 191/210hp +20shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 4/124hp (8/9) | `tmove 1 2` — (1,4-1,5) 3X ~32dmg+3G +3gold | Dealt 4 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 117 | 8 | `bounty_draft` | 191/210hp +20shd 32atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 9 (HP 191->210) |
| 118 | 9 | `combat` | 210/210hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 6` — (4,6-5,6) 3X ~36dmg | Dealt 36 dmg |
| 119 | 9 | `combat` | 210/210hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 110/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (7/8) | `tmove 0 3` — (3,3-3,4) 4D +TURN | +1 EXTRA TURN |
| 120 | 9 | `combat` | 210/210hp 36atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 110/146hp (6/8) · [1]RATTLER BANDIT 140/140hp (7/8) | `tmove 0 0` — (1,4-1,5) 3X ~36dmg | Cast SNAP SHOT; Dealt 110 dmg; KO'd DYNAMITE KID; Took 15 dmg |
| 121 | 9 | `combat` | 195/210hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*RATTLER BANDIT 140/140hp (7/8) | `tmove 1 2` — (3,0-4,0) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 15 HP; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 7 dmg (26 blocked) |
| 122 | 9 | `combat` | 203/210hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 140/140hp (0/8) | `move 7` — (2,5-2,6) 3X ~36dmg+3G +3gold | Cast SNAP SHOT; Dealt 122 dmg; +1 EXTRA TURN |
| 123 | 9 | `combat` | 203/210hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 18/140hp (0/8) | `move 0` — (0,1-0,2) 3X ~36dmg | Dealt 18 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 124 | 9 | `bounty_draft` | 203/210hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 10 (HP 203->210) |
| 125 | 10 | `combat` | 210/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 1 0` — [target 1] (1,6-1,7) 3X ~40dmg | Targeted [1] RATTLER BANDIT; Dealt 40 dmg |
| 126 | 10 | `combat` | 210/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 106/146hp (3/8) | `tmove 1 0` — (0,0-0,1) 3S | Took 18 dmg |
| 127 | 10 | `combat` | 192/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 106/146hp (3/8) | `tmove 1 0` — (2,1-3,1) 3G+3C +3gold +3cactus | (2,1-3,1) 3G+3C +3gold +3cactus |
| 128 | 10 | `combat` | 192/210hp 40atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 106/146hp (6/8) | `tmove 1 9` — (6,5-6,6) 3G+3T FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 96 dmg |
| 129 | 10 | `combat` | 192/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 10/146hp (6/8) | `tmove 1 1` — (1,6-2,6) 3X ~40dmg | Dealt 10 dmg; KO'd RATTLER BANDIT |
| 130 | 10 | `combat` | 192/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 219/219hp (3/10) | `tmove 0 0` — (0,1-0,2) 3S | (0,1-0,2) 3S |
| 131 | 10 | `combat` | 192/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 219/219hp (6/10) | `move 3` — (1,2-1,3) 4X ~58dmg+3T +TURN | Dealt 58 dmg; +1 EXTRA TURN |
| 132 | 10 | `combat` | 192/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 161/219hp (6/10) | `move 5` — (4,7-5,7) 3S | (4,7-5,7) 3S |
| 133 | 10 | `combat` | 192/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 161/219hp (6/10) | `move 5` — (2,5-3,5) 4C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; Dealt 56 dmg; Healed 18 HP; +1 EXTRA TURN |
| 134 | 10 | `combat` | 210/210hp +26shd 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 105/219hp (6/10) | `move 0` — (0,2-1,2) 3S | (0,2-1,2) 3S |
| 135 | 10 | `combat` | 210/210hp +26shd 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 105/219hp (9/10) | `move 1` — (2,0-3,0) 3X ~40dmg | Dealt 40 dmg |
| 136 | 10 | `combat` | 210/210hp +26shd 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 65/219hp (9/10) | `move 7` — (3,2-3,3) 5D +TURN | +1 EXTRA TURN |
| 137 | 10 | `combat` | 210/210hp +26shd 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 65/219hp (9/10) | `tmove 0 0` — (1,1-1,2) 3G +3gold | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 22 dmg (26 blocked) |
| 138 | 10 | `combat` | 188/210hp 40atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 65/219hp (0/10) | `move 10` — (4,5-4,6) 3T | Dealt 48 dmg |
| 139 | 10 | `combat` | 188/210hp 40atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 17/219hp (3/10) | `tmove 0 0` — (0,1-0,2) 3T | Took 28 dmg |
| 140 | 10 | `combat` | 160/210hp 40atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 17/219hp (6/10) | `move 3` — (3,4-3,5) 3S | Took 20 dmg |
| 141 | 10 | `combat` | 140/210hp 40atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*CANYON BRUTE 17/219hp (9/10) | `move 0` — (2,0-3,0) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 37 HP |
| 142 | 10 | `combat` | 177/210hp +26shd 40atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 17/219hp (9/10) | `tmove 0 1` — (3,2-4,2) 3S | (3,2-4,2) 3S |
| 143 | 10 | `combat` | 177/210hp +26shd 40atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 17/219hp (9/10) | `tmove 0 5` — (4,4-5,4) 3C +3cactus | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 42 dmg (26 blocked) |
| 144 | 10 | `combat` | 135/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 17/219hp (0/10) | `tmove 0 0` — (0,6-1,6) 3T | (0,6-1,6) 3T |
| 145 | 10 | `combat` | 135/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 17/219hp (0/10) | `move 3` — (2,3-3,3) 3T | (2,3-3,3) 3T |
| 146 | 10 | `combat` | 135/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 17/219hp (3/10) | `tmove 0 0` — (3,2-3,3) 3D | Took 24 dmg |
| 147 | 10 | `combat` | 111/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 17/219hp (3/10) | `tmove 0 4` — (5,2-5,3) 3X ~40dmg | Dealt 17 dmg; KO'd CANYON BRUTE; Cleared Lv 10 -> power_draft |
| 148 | 10 | `power_draft` | 111/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | (wave cleared) | `pick 0` — Drafted GATLING VOLLEY (T3 tonic) | Drafted GATLING VOLLEY (T3 tonic); Started Lv 11 (HP 111->153) |
| 149 | 11 | `combat` | 153/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `move 6` — (3,5-3,6) 4T +TURN +4tonic | Dealt 48 dmg; +1 EXTRA TURN |
| 150 | 11 | `combat` | 153/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 4/15) | [0]*BOUNTY HUNTER 140/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `move 7` — (4,4-4,5) 3T +3tonic | Took 19 dmg |
| 151 | 11 | `combat` | 134/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 7/15) | [0]*BOUNTY HUNTER 140/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 7` — (3,4-4,4) 3T +3tonic | Took 19 dmg |
| 152 | 11 | `combat` | 115/210hp 40atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 13/15) | [0]*BOUNTY HUNTER 140/188hp (5/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 5` — (3,2-3,3) 4G+3S +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT, GATLING VOLLEY; Dealt 276 dmg; KO'd BOUNTY HUNTER; +1 EXTRA TURN |
| 153 | 11 | `combat` | 115/210hp 40atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 5/6), [2]GATLING VOLLEY(T3 1/15) | [1]*DUST OUTLAW 4/140hp (0/9) | `move 6` — (1,3-2,3) 4T +TURN +4tonic | Dealt 4 dmg; KO'd DUST OUTLAW; Cleared Lv 11 -> bounty_draft |
| 154 | 11 | `bounty_draft` | 115/210hp 40atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 5/6), [2]GATLING VOLLEY(T3 5/15) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 12 (HP 115->157) |
| 155 | 12 | `combat` | 157/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `tmove 1 15` — [target 1] (5,2-6,2) 4X ~64dmg +TURN | Targeted [1] DYNAMITE KID; Dealt 64 dmg; +1 EXTRA TURN |
| 156 | 12 | `combat` | 157/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 101/165hp (0/8) | `tmove 1 7` — (3,6-3,7) 4D +TURN | +1 EXTRA TURN |
| 157 | 12 | `combat` | 157/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 3/15) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 101/165hp (0/8) | `tmove 1 4` — (3,2-4,2) 3X ~44dmg | Dealt 44 dmg; Took 20 dmg |
| 158 | 12 | `combat` | 137/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 3/15) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 57/165hp (0/8) | `tmove 1 2` — (3,4-4,4) 3T +3tonic | (3,4-4,4) 3T +3tonic |
| 159 | 12 | `combat` | 137/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 6/15) | [0]CANYON BRUTE 237/237hp (3/10) · [1]*DYNAMITE KID 57/165hp (0/8) | `tmove 1 0` — (1,3-1,4) 3D | (1,3-1,4) 3D |
| 160 | 12 | `combat` | 137/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 6/15) | [0]CANYON BRUTE 237/237hp (6/10) · [1]*DYNAMITE KID 57/165hp (0/8) | `tmove 1 0` — (0,2-1,2) 3X ~44dmg | Dealt 44 dmg |
| 161 | 12 | `combat` | 137/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 6/15) | [0]CANYON BRUTE 237/237hp (6/10) · [1]*DYNAMITE KID 13/165hp (3/8) | `tmove 1 0` — (1,3-2,3) 3D | (1,3-2,3) 3D |
| 162 | 12 | `combat` | 137/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 6/15) | [0]CANYON BRUTE 237/237hp (9/10) · [1]*DYNAMITE KID 13/165hp (3/8) | `tmove 1 0` — (2,1-2,2) 3S | (2,1-2,2) 3S |
| 163 | 12 | `combat` | 137/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 6/15) | [0]CANYON BRUTE 237/237hp (9/10) · [1]*DYNAMITE KID 13/165hp (3/8) | `tmove 1 2` — (2,3-2,4) 4C +TURN +4cactus | +1 EXTRA TURN |
| 164 | 12 | `combat` | 137/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]GATLING VOLLEY(T3 6/15) | [0]CANYON BRUTE 237/237hp (9/10) · [1]*DYNAMITE KID 13/165hp (3/8) | `tmove 1 4` — (5,3-6,3) 3X ~44dmg | Dealt 13 dmg; KO'd DYNAMITE KID; Took 21 dmg |
| 165 | 12 | `combat` | 116/210hp 44atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 4/6), [2]GATLING VOLLEY(T3 6/15) | [0]*CANYON BRUTE 237/237hp (9/10) | `move 6` — (6,0-6,1) 3T +3tonic | Cast DUST CLOAK; Healed 37 HP; Blocked 21 dmg |
| 166 | 12 | `combat` | 153/210hp +5shd 44atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 1/6), [2]GATLING VOLLEY(T3 9/15) | [0]*CANYON BRUTE 237/237hp (9/10) | `tmove 0 5` — (2,2-2,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 105 dmg |
| 167 | 12 | `combat` | 153/210hp +5shd 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]GATLING VOLLEY(T3 9/15) | [0]*CANYON BRUTE 132/237hp (9/10) | `tmove 0 1` — (1,4-2,4) 3T +3tonic | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 44 dmg (5 blocked) |
| 168 | 12 | `combat` | 109/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 10/15) | [0]*CANYON BRUTE 132/237hp (0/10) | `move 4` — (4,3-4,4) 4C +TURN +4cactus | +1 EXTRA TURN |
| 169 | 12 | `combat` | 109/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]GATLING VOLLEY(T3 10/15) | [0]*CANYON BRUTE 132/237hp (0/10) | `tmove 0 0` — (0,3-0,4) 5X ~84dmg+3S +TURN | Dealt 84 dmg; +1 EXTRA TURN |
| 170 | 12 | `combat` | 109/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]GATLING VOLLEY(T3 10/15) | [0]*CANYON BRUTE 48/237hp (0/10) | `tmove 0 4` — (4,3-5,3) 3T +3tonic | (4,3-5,3) 3T +3tonic |
| 171 | 12 | `combat` | 109/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]GATLING VOLLEY(T3 13/15) | [0]*CANYON BRUTE 48/237hp (3/10) | `move 2` — (3,4-3,5) 3S | Cast DUST CLOAK; Healed 37 HP; Enemy cast CANYON BRUTE: HEAVY BLAST; Took 32 dmg (26 blocked) |
| 172 | 12 | `combat` | 114/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 11/15) | [0]*CANYON BRUTE 48/237hp (0/10) | `tmove 0 1` — (1,2-2,2) 4T +TURN FIRE:GATLING_VOLLEY | Cast GATLING VOLLEY; Dealt 48 dmg; KO'd CANYON BRUTE; Cleared Lv 12 -> bounty_draft |
| 173 | 12 | `bounty_draft` | 114/210hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 13 (HP 114->167) |
| 174 | 13 | `combat` | 167/210hp 46atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 9` — (5,1-6,1) 4C +TURN +4cactus | Dealt 55 dmg; +1 EXTRA TURN |
| 175 | 13 | `combat` | 167/210hp 46atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]GATLING VOLLEY(T3 0/15) | [0]*BOUNTY HUNTER 148/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 2` — (3,3-3,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 40 HP; Took 13 dmg (29 blocked) |
| 176 | 13 | `combat` | 194/210hp 46atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]GATLING VOLLEY(T3 0/15) | [0]*BOUNTY HUNTER 148/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 4` — (4,5-5,5) 3S+3C +3cactus | Took 19 dmg |
| 177 | 13 | `combat` | 175/210hp 46atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]GATLING VOLLEY(T3 0/15) | [0]*BOUNTY HUNTER 148/203hp (0/9,3/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 0` — (0,4-1,4) 3T +3tonic | (0,4-1,4) 3T +3tonic |
| 178 | 13 | `combat` | 175/210hp 46atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]GATLING VOLLEY(T3 3/15) | [0]*BOUNTY HUNTER 148/203hp (0/9,3/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 0 0` — (1,3-2,3) 3D | Dealt 64 dmg |
| 179 | 13 | `combat` | 175/210hp 46atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]GATLING VOLLEY(T3 6/15) | [0]*BOUNTY HUNTER 84/203hp (0/9,3/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 0 1` — (3,3-4,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 35 HP; Enemy cast DUST OUTLAW: SIX-SHOOTER; Blocked 20 dmg |
| 180 | 13 | `combat` | 210/210hp +9shd 46atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]GATLING VOLLEY(T3 6/15) | [0]*BOUNTY HUNTER 84/203hp (0/9,3/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 0` — (0,4-1,4) 3X ~46dmg | Dealt 46 dmg |
| 181 | 13 | `combat` | 210/210hp +9shd 46atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]GATLING VOLLEY(T3 6/15) | [0]*BOUNTY HUNTER 38/203hp (6/9,3/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 6` — (1,2-2,2) 4T +TURN +4tonic | Cast SNAP SHOT; Dealt 38 dmg; KO'd BOUNTY HUNTER; +1 EXTRA TURN |
| 182 | 13 | `combat` | 210/210hp +9shd 46atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6), [2]GATLING VOLLEY(T3 10/15) | [1]*RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 4` — (1,6-1,7) 4X ~67dmg +TURN | Dealt 67 dmg; +1 EXTRA TURN |
| 183 | 13 | `combat` | 210/210hp +9shd 46atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 4/6), [2]GATLING VOLLEY(T3 10/15) | [1]*RATTLER BANDIT 97/164hp (3/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 1 0` — (0,2-1,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK |
| 184 | 13 | `combat` | 210/210hp +38shd 46atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 1/6), [2]GATLING VOLLEY(T3 10/15) | [1]*RATTLER BANDIT 97/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 2` — (3,6-4,6) 3G+3T +3gold +3tonic | (3,6-4,6) 3G+3T +3gold +3tonic |
| 185 | 13 | `combat` | 210/210hp +38shd 46atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 1/6), [2]GATLING VOLLEY(T3 13/15) | [1]*RATTLER BANDIT 97/164hp (6/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 0` — (2,4-3,4) 3X ~46dmg | Dealt 46 dmg |
| 186 | 13 | `combat` | 210/210hp +38shd 46atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 1/6), [2]GATLING VOLLEY(T3 13/15) | [1]*RATTLER BANDIT 51/164hp (6/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 1 1` — (3,3-3,4) 3T FIRE:GATLING_VOLLEY | Cast GATLING VOLLEY; Dealt 202 dmg; KO'd RATTLER BANDIT; KO'd DUST OUTLAW; Cleared Lv 13 -> bounty_draft |
| 187 | 13 | `bounty_draft` | 210/210hp +38shd 46atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 1/6), [2]GATLING VOLLEY(T3 1/15) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 14 (HP 210->210) |
| 188 | 14 | `combat` | 210/210hp 50atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 2 9` — [target 2] (4,5-4,6) 3X ~50dmg | Targeted [2] DYNAMITE KID; Dealt 50 dmg; +1 EXTRA TURN |
| 189 | 14 | `combat` | 210/210hp 50atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]*DYNAMITE KID 127/177hp (0/8) | `tmove 2 4` — (3,5-4,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 127 dmg; KO'd DYNAMITE KID |
| 190 | 14 | `combat` | 210/210hp 50atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (3/9,0/9) | `tmove 0 5` — (3,3-3,4) 4T +TURN +4tonic | Dealt 130 dmg; +1 EXTRA TURN |
| 191 | 14 | `combat` | 210/210hp 50atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6), [2]GATLING VOLLEY(T3 4/15) | [0]*CANYON BRUTE 125/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (3/9,0/9) | `tmove 0 0` — (1,3-1,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 125 dmg; KO'd CANYON BRUTE; Took 22 dmg |
| 192 | 14 | `combat` | 188/210hp 50atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6), [2]GATLING VOLLEY(T3 4/15) | [1]*BOUNTY HUNTER 210/210hp (6/9,0/9) | `move 0` — (1,5-1,6) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 22 HP; Enemy cast BOUNTY HUNTER: SNIPE; Blocked 26 dmg |
| 193 | 14 | `combat` | 210/210hp +3shd 50atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 4/15) | [1]*BOUNTY HUNTER 210/210hp (0/9,0/9) | `tmove 1 0` — (3,3-3,4) 3D | Took 19 dmg (3 blocked) |
| 194 | 14 | `combat` | 191/210hp 50atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 4/15) | [1]*BOUNTY HUNTER 210/210hp (3/9,5/9) | `move 0` — (0,2-0,3) 3X ~50dmg | Dealt 50 dmg |
| 195 | 14 | `combat` | 191/210hp 50atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6), [2]GATLING VOLLEY(T3 4/15) | [1]*BOUNTY HUNTER 160/210hp (3/9,8/9) | `tmove 1 11` — (5,4-6,4) 3D | Took 26 dmg |
| 196 | 14 | `combat` | 165/210hp 50atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6), [2]GATLING VOLLEY(T3 4/15) | [1]*BOUNTY HUNTER 160/210hp (3/9,8/9) | `tmove 1 9` — (6,3-6,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 40 HP; +1 EXTRA TURN |
| 197 | 14 | `combat` | 205/210hp +29shd 50atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 4/15) | [1]*BOUNTY HUNTER 160/210hp (3/9,8/9) | `tmove 1 9` — (4,0-4,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 132 dmg; Took 19 dmg (29 blocked) |
| 198 | 14 | `combat` | 186/210hp 50atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 4/15) | [1]*BOUNTY HUNTER 28/210hp (7/9,8/9) | `tmove 1 5` — (5,2-5,3) 3X ~50dmg | Dealt 28 dmg; KO'd BOUNTY HUNTER; Cleared Lv 14 -> bounty_draft |
| 199 | 14 | `bounty_draft` | 186/210hp 50atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 4/15) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 15 (HP 186->210) |
| 200 | 15 | `combat` | 210/210hp 52atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 1` — [target 1] (0,3-1,3) 3X ~52dmg | Targeted [1] DYNAMITE KID; Dealt 52 dmg; Took 23 dmg |
| 201 | 15 | `combat` | 187/210hp 52atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]GATLING VOLLEY(T3 3/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,3/10) · [1]*DYNAMITE KID 131/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 2` — (3,5-3,6) 3X ~52dmg | Dealt 52 dmg; Took 23 dmg |
| 202 | 15 | `combat` | 164/210hp 52atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]GATLING VOLLEY(T3 3/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,3/10) · [1]*DYNAMITE KID 79/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 4` — (4,2-5,2) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 44 HP |
| 203 | 15 | `combat` | 208/210hp +32shd 52atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 3/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (6/9,3/10) · [1]*DYNAMITE KID 79/183hp (6/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 0` — (1,1-2,1) 3T +3tonic | (1,1-2,1) 3T +3tonic |
| 204 | 15 | `combat` | 208/210hp +32shd 52atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 6/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (6/9,3/10) · [1]*DYNAMITE KID 79/183hp (6/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 0` — (2,1-2,2) 3S | Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY, DYNAMITE KID: TNT TOSS; Took 50 dmg (32 blocked) |
| 205 | 15 | `combat` | 158/210hp 52atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 6/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,3/10) · [1]*DYNAMITE KID 79/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 6` — (4,2-4,3) 6T +TURN +6tonic | +1 EXTRA TURN |
| 206 | 15 | `combat` | 158/210hp 52atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 12/15) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,3/10) · [1]*DYNAMITE KID 79/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 2` — (2,5-3,5) 3T FIRE:GATLING_VOLLEY | Cast GATLING VOLLEY; Dealt 469 dmg; KO'd DYNAMITE KID; KO'd RATTLER BANDIT; Took 71 dmg |
| 207 | 15 | `combat` | 87/210hp 52atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 0/15) | [0]*EL DIABLO - BANDIT BOSS 292/506hp (0/9,3/10) | `tmove 0 5` — (2,0-3,0) 3T +3tonic | (2,0-3,0) 3T +3tonic |
| 208 | 15 | `combat` | 87/210hp 52atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 3/15) | [0]*EL DIABLO - BANDIT BOSS 292/506hp (0/9,6/10) | `tmove 0 0` — (0,6-1,6) 3X ~52dmg | Dealt 125 dmg |
| 209 | 15 | `combat` | 87/210hp 52atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 3/15) | [0]*EL DIABLO - BANDIT BOSS 167/506hp (3/9,6/10) | `tmove 0 8` — (4,4-4,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 150 dmg |
| 210 | 15 | `combat` | 87/210hp 52atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]GATLING VOLLEY(T3 3/15) | [0]*EL DIABLO - BANDIT BOSS 17/506hp (3/9,9/10) | `move 6` — (3,4-4,4) 3G+3T +3gold +3tonic | Enemy cast EL DIABLO - BANDIT BOSS: DIABLO CURSE; Took 22 dmg; Enemy healed 32 HP |
| 211 | 15 | `combat` | 65/210hp 52atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]GATLING VOLLEY(T3 6/15) | [0]*EL DIABLO - BANDIT BOSS 49/506hp (3/9,0/10) | `tmove 0 2` — (3,2-3,3) 3X ~52dmg | Dealt 49 dmg; KO'd EL DIABLO - BANDIT BOSS; Cleared Lv 15 -> VICTORY! |

<details>
<summary>Board States & Raw JSON Replies by Turn (211 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":4} -> move 4 | tok=820p(384c)+5o 449ms
  r0:XGDSSDTS r1:TGDTCXGT r2:CDCTSTCD r3:GTCSCCTC r4:CGSDDXCS r5:DTTGDDGD r6:SGCXSCCG
#002 Lv01 T02 [combat] reply={"m":0} -> move 0 | tok=841p(384c)+5o 488ms
  r0:XGDSSDXX r1:TGDTSXSS r2:CDCTCDST r3:GTCSSXTD r4:CGSDDXGS r5:DTTGDDGD r6:SGCXSCCG
#003 Lv01 T03 [combat] reply={"m":4} -> move 4 | tok=830p(384c)+5o 407ms
  r0:XGDSSTCS r1:TGDTXCGT r2:CDCTCCST r3:GTCSSTTD r4:CGSDDTGS r5:DTTGDDGD r6:SGCXSCCG
#004 Lv01 T04 [combat] reply={"m":11} -> move 11 | tok=861p(384c)+5o 495ms
  r0:XGSTSDCS r1:TGDSXTGT r2:CDDSSCST r3:GTCTXCTD r4:CGCTCTGS r5:DTTGDTGD r6:SGCXSCCG
#005 Lv01 T05 [combat] reply={"m":5} -> move 5 | tok=817p(384c)+5o 381ms
  r0:XGGTSDGS r1:TDSDXTXT r2:CCDGSCST r3:GTCTXCCD r4:CGCSCTGS r5:DTGSDTSD r6:SGCXSCTC
#006 Lv01 T06 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=764p(384c)+9o 412ms
  r0:XTSTSGCC r1:TTDDXGGS r2:CGCGSCXT r3:GGXTXGST r4:CDGSCDCD r5:DTSSDTGS r6:STDXSCSD
#007 Lv01 T07 [combat] reply={"m":5} -> move 5 | tok=817p(384c)+5o 517ms
  r0:XTSGGTCC r1:TTDXSGGS r2:CGCCXGXT r3:GGXSSCST r4:CDGTXGCD r5:DTSGCTGS r6:STDTXCSD
#008 Lv01 T07 [bounty_draft] reply={"p":1} -> pick 1 | tok=664p(384c)+5o 1027ms
#009 Lv02 T01 [combat] reply={"m":2} -> move 2 | tok=901p(384c)+5o 437ms
  r0:DDGTGTXS r1:TTGGSSXC r2:TSSCXGDX r3:DCCSDXGX r4:GGTCCXSC r5:TGCSGSGD r6:CTDGSXXD
#010 Lv02 T02 [combat] reply={"m":3} -> move 3 | tok=934p(384c)+5o 408ms
  r0:DDGTGXXS r1:TTGGSGCG r2:TSSCGSDX r3:DCCSDTGS r4:GGTCCSSC r5:TGCSGSGD r6:CTDGSXXD
#011 Lv02 T03 [combat] reply={"m":0} -> move 0 | tok=899p(384c)+5o 483ms
  r0:DDTXSTXS r1:TTGTXSCG r2:TSSCTSDX r3:DCCSDTGS r4:GGTCCSSC r5:TGCSGSGD r6:CTDGSXXD
#012 Lv02 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=895p(384c)+9o 432ms
  r0:CGXGSTXS r1:DDGXXSCG r2:TSSCTSDX r3:DCCSDTGS r4:GGTCCSSC r5:TGCSGSGD r6:CTDGSXXD
#013 Lv02 T04 [bounty_draft] reply={"p":2} -> pick 2 | tok=655p(384c)+5o 472ms
#014 Lv03 T01 [combat] reply={"m":4} -> move 4 | tok=836p(512c)+5o 411ms
  r0:SXXCSXTT r1:TCDXTCTD r2:XCGCXDCG r3:DTCDXCXD r4:GTGSGCTX r5:CSGTSXTS r6:CSSDCDDT
#015 Lv03 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=955p(512c)+9o 480ms
  r0:SXXCSGTT r1:TCDXTXTD r2:XCGCXSDG r3:DTCDXGXD r4:GTGSGXTX r5:CSGTSXTS r6:CSSDCDDT
#016 Lv03 T03 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=861p(384c)+9o 584ms
  r0:STXXSGXC r1:TCDCTGTD r2:XCGCXSDG r3:DTCDGGXD r4:GTGSGXTX r5:CSGTSSTS r6:CSSDCDDT
#017 Lv03 T04 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=916p(384c)+9o 417ms
  r0:STGSCSXG r1:TTGDTGXC r2:XCTCXTTD r3:DTDDSCDG r4:GTTSGCTD r5:CSDTSSTS r6:CSSDCDDT
#018 Lv03 T05 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=939p(384c)+9o 546ms
  r0:STXGCSXG r1:SGGSTGXC r2:TDGDXTTD r3:XGCCSCDG r4:GCTSGCTD r5:CSDTSSTS r6:CSSDCDDT
#019 Lv03 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=962p(384c)+9o 448ms
  r0:STTXTDTG r1:SGXGSSXC r2:TDGSXSXD r3:XGGDTGDG r4:GCTGTCTD r5:CSDTXSTS r6:CSSDCDDT
#020 Lv03 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=774p(384c)+9o 385ms
  r0:SXSDGSDG r1:SDXSTCTC r2:TDCDXDXD r3:XGXDXSXG r4:GCTGTGDD r5:CSDTTCTS r6:CSSCXSTT
#021 Lv03 T08 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=764p(384c)+9o 398ms
  r0:SXSDTSDG r1:SDXCGSTC r2:TDCTTCXD r3:XGXTXDXG r4:GCTSXSDD r5:CSDGTGCS r6:CSSCXSTT
#022 Lv03 T09 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=869p(384c)+9o 416ms
  r0:SXSDCTGD r1:SDDGCTDG r2:TDCCTSTC r3:XGXTSGXD r4:GCTTGCXG r5:CSDSGSCS r6:CSSCTSTT
#023 Lv03 T10 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=854p(384c)+9o 477ms
  r0:SXSXCGGD r1:SDDGSTDG r2:TDCGDTTC r3:XGXSXSXD r4:GCTDSCXG r5:CSDSGSCS r6:CSSCTSTT
#024 Lv03 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=807p(384c)+9o 393ms
  r0:SXSXCGDC r1:SDDGCDGD r2:TDCGSTDG r3:XGXSDGTC r4:GCTDXGXD r5:CSDSCTXG r6:CSSCGTCS
#025 Lv03 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=864p(384c)+9o 388ms
  r0:TXSXCXGX r1:XDDGCGGC r2:XDCGSTDG r3:SGXSDGTC r4:SGTDXGXD r5:TSDSCTXG r6:XSSCGTCS
#026 Lv03 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=747p(384c)+9o 403ms
  r0:TTSXCTDG r1:TDDGCXGX r2:XDCGSTDC r3:SGXSDGTC r4:SGTDXGXD r5:TSDSCTXG r6:XSSCGTCS
#027 Lv03 T14 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=716p(384c)+9o 496ms
  r0:CGCXCTDG r1:GDSGCXGX r2:TXDGSTDC r3:STCSDGTC r4:GDTDXGXD r5:TDDSCTXG r6:XGSCGTCS
#028 Lv03 T15 [combat] reply={"m":0} -> move 0 | tok=789p(384c)+5o 486ms
  r0:TSGDCTDG r1:CGTXCXGX r2:GGCGSTDC r3:TDSGDGTC r4:SXDSXGXD r5:GDCSCTXG r6:XGSCGTCS
#029 Lv03 T16 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=807p(384c)+9o 520ms
  r0:TTSGCTDG r1:CDTXCXGX r2:GTCGSTDC r3:TDGDDGTC r4:SXDXXGXD r5:GDCGCTXG r6:XGSCGTCS
#030 Lv03 T17 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=838p(384c)+9o 481ms
  r0:TTCDSXXG r1:CDGGCGDX r2:GTGXTCDC r3:TDTGCCGC r4:SXCXSTTD r5:GDCGCTXG r6:XGSCGXCS
#031 Lv03 T17 [bounty_draft] reply={"p":1} -> pick 1 | tok=664p(384c)+5o 408ms
#032 Lv04 T01 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=857p(512c)+9o 518ms
  r0:CCGGSDTT r1:DSTTGTCG r2:DCTGDSDX r3:GGCXXGDD r4:STDXXDXX r5:DSCTCSSX r6:TGDXGXDT
#033 Lv04 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=810p(384c)+9o 486ms
  r0:CCGTSGXT r1:DSTGSDDS r2:DCTTGTSX r3:GGCGDSST r4:STDXXGCG r5:DSCTCSSD r6:TGDXGXDT
#034 Lv04 T03 [combat] reply={"m":5} -> move 5 | tok=804p(384c)+5o 401ms
  r0:CDDCDGXT r1:DSTCSDDS r2:DCSXTTSX r3:GGCTDSST r4:STDXXGCG r5:DSCTCSSD r6:TGDXGXDT
#035 Lv04 T04 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=895p(384c)+9o 478ms
  r0:CDDGDDXT r1:DSTXGGDS r2:DCSTCSSX r3:GGCSTSST r4:STDCXGCG r5:DSCTCSSD r6:TGDXGXDT
#036 Lv04 T05 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=899p(384c)+9o 509ms
  r0:CDCXCSGT r1:DSDXDDXS r2:DCTGDGDX r3:GGSCGSST r4:STCGCGCG r5:DSDXXSSD r6:TGDXGXDT
#037 Lv04 T06 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=792p(384c)+9o 493ms
  r0:CDXGSCTT r1:DSCDTSGS r2:DCDDTDXX r3:GGTXGSST r4:STSXCGCG r5:DSDGDSSD r6:TGDXGSDT
#038 Lv04 T07 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=972p(384c)+9o 411ms
  r0:CDGXSXTT r1:DDGDXSGS r2:DSXGSDXX r3:GCCDTSST r4:SGDXSCCG r5:DSSDCSSD r6:TGDGGDDT
#039 Lv04 T08 [combat] reply={"m":5} -> move 5 | tok=839p(384c)+5o 481ms
  r0:CDGSCTSD r1:DDXDSGSS r2:DSGXDCTX r3:GCCDSSGT r4:SGDXCDXG r5:DSSDTSSD r6:TGDGGDDT
#040 Lv04 T09 [combat] reply={"m":4} -> move 4 | tok=794p(384c)+5o 379ms
  r0:SSCXCTSD r1:STGSSGSS r2:CDGDDCTX r3:DSXXSSGT r4:DGGDCDXG r5:CDCXTSSD r6:TSDGGDDT
#041 Lv04 T10 [combat] reply={"m":3} -> move 3 | tok=851p(384c)+5o 430ms
  r0:SSDCCTSD r1:STTDSGSS r2:CDSTDCTX r3:DSCXSSGT r4:DGDSCDXG r5:CDCDTSSD r6:TSDGGDDT
#042 Lv04 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=746p(384c)+9o 461ms
  r0:SDDXSGSD r1:SSDXCTSS r2:CTTCSGTX r3:DDSDDCGT r4:DSCTCDXG r5:CGDXTSSD r6:TSCGGDDT
#043 Lv04 T12 [combat] reply={"m":0} -> move 0 | tok=857p(384c)+5o 477ms
  r0:SDXCTGSD r1:SSDXSTSS r2:CTTXCGTX r3:DSTCSCGT r4:DSCTCDXG r5:CGDXTSSD r6:TSCGGDDT
#044 Lv04 T13 [combat] reply={"m":2} -> move 2 | tok=912p(384c)+5o 416ms
  r0:DGCXTSCD r1:SDGXGGTS r2:CTGGCSGX r3:DSCTSCGT r4:DSDDCDXG r5:CGDXTSSD r6:TSCGGDDT
#045 Lv04 T13 [bounty_draft] reply={"p":2} -> pick 2 | tok=663p(384c)+5o 496ms
#046 Lv05 T01 [combat] reply={"t":1,"m":13} -> tmove 1 13 | tok=945p(384c)+9o 630ms
  r0:DGGTTXCD r1:CXGTTGGS r2:XDTDGTGS r3:XDSCXGXT r4:DCTGCDXS r5:SXDXXCDX r6:GSGDTSDS
#047 Lv05 T02 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=917p(384c)+9o 496ms
  r0:DGDTXDCD r1:CXGCTXGS r2:XDGTTGSS r3:XDTDGGCT r4:DCSCXDGS r5:SDTGCCGD r6:GSGDTSDS
#048 Lv05 T03 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=811p(384c)+9o 467ms
  r0:DSTGXXCD r1:SGDTXTGS r2:GXGCTGSS r3:DSGDGDCT r4:CGSCXXDS r5:SCTGCCGD r6:GSGDTSDS
#049 Lv05 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=865p(384c)+9o 498ms
  r0:DSTCCGCD r1:SGDGTTGS r2:GXGCXGSS r3:DSGDGDCT r4:CGSCXXDS r5:SCTGCCGD r6:GSGDTSDS
#050 Lv05 T05 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=824p(384c)+9o 489ms
  r0:GDDTGXGD r1:DSTGTTGS r2:SXDCXGSS r3:DSGDGDCT r4:CGSCXXDS r5:SCTGCCGD r6:GSGDTSDS
#051 Lv05 T06 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=912p(384c)+9o 504ms
  r0:GDTDSSGD r1:DSDGGXGS r2:SXDCXGSS r3:DSGDGDCT r4:CGSCXXDS r5:SCTGCCGD r6:GSGDTSDS
#052 Lv05 T07 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=902p(384c)+9o 486ms
  r0:GDTCSSCD r1:DSDDSSGS r2:SXDCXXSS r3:DSGDGDCT r4:CGSCXXDS r5:SCTGCCGD r6:GSGDTSDS
#053 Lv05 T08 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=824p(384c)+9o 517ms
  r0:GDTCXDXC r1:DSDDSSCD r2:SXDCXXGS r3:DSGDGDCT r4:CGSCXXDS r5:SCTGCCGD r6:GSGDTSDS
#054 Lv05 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=774p(384c)+9o 503ms
  r0:DCTSXDXC r1:GSTCSSCD r2:SXDCXXGS r3:DSGDGDCT r4:CGSCXXDS r5:SCTGCCGD r6:GSGDTSDS
#055 Lv05 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=748p(384c)+9o 492ms
  r0:DCSTGDXC r1:GSTXSDCD r2:SXDSXXGS r3:DSGTGDCT r4:CGSDXXDS r5:SCTGCCGD r6:GSGDTSDS
#056 Lv05 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=769p(384c)+9o 486ms
  r0:DCGXGXXC r1:GSSDCXCD r2:SXDSDGGS r3:DSGTSGCT r4:CGSDXXDS r5:SCTGCCGD r6:GSGDTSDS
#057 Lv05 T12 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=795p(384c)+9o 393ms
  r0:DSDTSDDC r1:GCTDSXCD r2:SXGGCGGS r3:DSGTSGCT r4:CGSDXXDS r5:SCTGCCGD r6:GSGDTSDS
#058 Lv05 T13 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=798p(384c)+9o 420ms
  r0:DSDTTDGX r1:GCTDXGSG r2:SXGCTXTS r3:DSGTTGTT r4:CGSDXXDS r5:SCTGCCGD r6:GSGDTSDS
#059 Lv05 T14 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=771p(384c)+9o 500ms
  r0:DSDTTCGX r1:GCTDDGCX r2:SXGCTDCS r3:DSGTTGGT r4:CGSDXXSS r5:SCTGCCTG r6:GSGDTSTS
#060 Lv05 T14 [power_draft] reply={"p":2} -> pick 2 | tok=689p(384c)+5o 488ms
#061 Lv06 T01 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=941p(384c)+9o 507ms
  r0:SSXSCSDS r1:GDSCTDDC r2:DSSXTSXC r3:TCTGDGTG r4:GDCXGDSC r5:DGTDDGTD r6:DSDXGXGC
#062 Lv06 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=916p(384c)+9o 580ms
  r0:XCDXCSDS r1:GDXCTDDC r2:DSCXTSXC r3:TCTGDGTG r4:GDCXGDSC r5:DGTDDGTD r6:DSDXGXGC
#063 Lv06 T03 [combat] reply={"m":7} -> move 7 | tok=959p(384c)+5o 390ms
  r0:XDSXCSDS r1:SCCDTDDC r2:SCGSTSXC r3:DDCGDGTG r4:XSDXGDSC r5:GGTDDGTD r6:GSDXGXGC
#064 Lv06 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=889p(384c)+9o 490ms
  r0:XDSXGDXS r1:SCCDTXCC r2:SCGSTXDC r3:DDCGCSTG r4:XSDXTDSC r5:GGTDTSTD r6:GSDXGXGC
#065 Lv06 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=903p(384c)+9o 511ms
  r0:XXTXGGDS r1:XDSDTTCC r2:SCCSTTDC r3:SCGGCSTG r4:XSCXTDSC r5:GGTDTSTD r6:GSDXGXGC
#066 Lv06 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=928p(384c)+9o 492ms
  r0:GXXTGGDS r1:XDGDTTCC r2:SCTCTTDC r3:SCGGCSTG r4:XSCXTDSC r5:GGTDTSTD r6:GSDXGXGC
#067 Lv06 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=892p(384c)+9o 381ms
  r0:DTGDSGDS r1:GDGDGGCC r2:SCTCTTDC r3:SCGGCSTG r4:XSCXTDSC r5:GGTDTSTD r6:GSDXGXGC
#068 Lv06 T08 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=841p(384c)+9o 504ms
  r0:DCDXGDCX r1:GTXTSSDS r2:SCSGSGDC r3:SCTGCSTG r4:XSCXTDSC r5:GGTDTSTD r6:GSDXGXGC
#069 Lv06 T09 [combat] reply={"m":2} -> move 2 | tok=891p(384c)+5o 492ms
  r0:DCDXCTSX r1:GTXTGDGD r2:SCSGSGGD r3:SCTGCSTG r4:XSCXTDSC r5:GGTDTSTD r6:GSDXGXGC
#070 Lv06 T10 [combat] reply={"m":0} -> move 0 | tok=782p(384c)+5o 498ms
  r0:DCDXSGCX r1:GTXXCTSD r2:SCSTSDGD r3:SCTGCSTG r4:XSCXTDSC r5:GGTDTSTD r6:GSDXGXGC
#071 Lv06 T11 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=831p(384c)+9o 501ms
  r0:TDSTSGCX r1:DCDGCTSD r2:GDTTSDGD r3:STTGCSTG r4:XSCXTDSC r5:GGTDTSTD r6:GSDXGXGC
#072 Lv06 T12 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=952p(384c)+9o 814ms
  r0:TDSTDXDS r1:DCDGSGDX r2:GDTTCXCD r3:STTGSGSD r4:XSCXCDGG r5:GGTDTGTC r6:GSDXGXGC
#073 Lv06 T13 [combat] reply={"m":8} -> move 8 | tok=894p(384c)+5o 487ms
  r0:TDSTDGXT r1:DCDGSXGS r2:GDTTCGDX r3:STTGSXGC r4:XSCXCDSD r5:GGTDTGTC r6:GSDXGXGC
#074 Lv06 T14 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=889p(384c)+9o 511ms
  r0:TDTTDGXS r1:DCDGSXGC r2:GDGTCGDS r3:STSGSXGT r4:XSDXCDSS r5:GGCDTGTX r6:GSDXGXGD
#075 Lv06 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=815p(384c)+9o 487ms
  r0:TGTXDGXS r1:SSXCSXGC r2:TTSTCGDS r3:DDXGSXGT r4:XCGXCDSS r5:GGCDTGTX r6:GSDXGXGD
#076 Lv06 T16 [combat] reply={"m":4} -> move 4 | tok=895p(384c)+5o 475ms
  r0:SXCDDGXS r1:CSCXSXGC r2:TGDGCGDS r3:DDGGSXGT r4:XCGXCDSS r5:GGCDTGTX r6:GSDXGXGD
#077 Lv06 T17 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=929p(384c)+9o 558ms
  r0:GCSCXGXS r1:TCCGSXGC r2:SSGCCGDS r3:XCTDSXGT r4:SSGGCDSS r5:CGTDTGTX r6:TSDXGXGD
#078 Lv06 T18 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=868p(384c)+9o 440ms
  r0:GDSCSXCS r1:TCTSSTXC r2:SSDGCGDS r3:XCTCSXGT r4:SSGTCDSS r5:CGTGTGTX r6:TSDXGXGD
#079 Lv06 T18 [bounty_draft] reply={"p":0} -> pick 0 | tok=688p(384c)+5o 499ms
#080 Lv07 T01 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=959p(384c)+9o 395ms
  r0:TDSCXXCS r1:TTSDXDXS r2:CDDGGSCG r3:GDDCXGTC r4:XTSGTTXX r5:GSSCXDXX r6:TCCGSXDS
#081 Lv07 T02 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=959p(384c)+9o 508ms
  r0:TDSCDTXG r1:TTSDTXCX r2:CDDGXDXD r3:GDDCGSCG r4:XTSGXGTC r5:GSSCTTXX r6:TCCGSDDS
#082 Lv07 T03 [combat] reply={"m":6} -> move 6 | tok=1022p(384c)+5o 373ms
  r0:TTCTDDSS r1:TDTCTTCG r2:CTDDXDXD r3:GDSGGSCG r4:XDCCXGTC r5:GTSGTTXX r6:TSSGSDDS
#083 Lv07 T04 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=889p(384c)+9o 422ms
  r0:CTSTCCSS r1:TGCSDDCG r2:CSCCXDXD r3:GDSGGSCG r4:XTCCXGTC r5:GTSGTTXX r6:TSSGSDDS
#084 Lv07 T05 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=848p(384c)+9o 499ms
  r0:CDSGDDGS r1:TTSTDCSG r2:CGCSXGXD r3:GSCCGSCG r4:XDSGXGTC r5:GTCCTTXX r6:TTSGGDDS
#085 Lv07 T06 [combat] reply={"m":2} -> move 2 | tok=838p(384c)+5o 484ms
  r0:CDSGDDGS r1:TTDTDCSG r2:CGXSXGXD r3:GSTCGSCG r4:XDGGXGTC r5:GTXCTTXX r6:TTCGGDDS
#086 Lv07 T07 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=818p(384c)+9o 507ms
  r0:CDGTXSGS r1:TTSGDDSG r2:CGDTDCXD r3:GSXSXGCG r4:XDTCXSTC r5:GTXCTTXX r6:TTCGGDDS
#087 Lv07 T08 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=878p(384c)+9o 481ms
  r0:CDGSCTXS r1:TTSGDXGG r2:CGDXDSSD r3:GSXDSDXG r4:XDTTXGTC r5:GTXGDSXX r6:TTGSGDDS
#088 Lv07 T09 [combat] reply={"m":8} -> move 8 | tok=958p(384c)+5o 481ms
  r0:XGDCCXTC r1:CSDTDXXG r2:TDTGCGGD r3:CCGCDTSG r4:XSGCSXXC r5:GDSSCSTX r6:TTXGDGXS
#089 Lv07 T10 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=963p(384c)+9o 395ms
  r0:XGCDDTTC r1:CSDCCXXG r2:TDDTDXGD r3:CCTGCGSG r4:XSGCDTXC r5:GDGCCXTX r6:TTXGDGXS
#090 Lv07 T11 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=864p(384c)+9o 402ms
  r0:XCTSSCTX r1:CGCXCCTC r2:TSDTTXXG r3:CCTDGXGD r4:XSGSDGSG r5:GDGSCTTC r6:TTXGDGXS
#091 Lv07 T12 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=817p(384c)+9o 419ms
  r0:XCTTCCDG r1:CGCXXTGX r2:TSDTSGCG r3:CCTDTXXD r4:XSGSDXSG r5:GDGSCTTC r6:TTXGDGXS
#092 Lv07 T13 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=853p(384c)+9o 493ms
  r0:XCTGSTDC r1:CGCTCCTS r2:TSDTSGCD r3:CCTDTXXD r4:XSGSDXSG r5:GDGSCTTC r6:TTXGDGXS
#093 Lv07 T14 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=858p(384c)+9o 503ms
  r0:CCGCSTDC r1:XGTGCCTS r2:CCTTSGCD r3:TGSTTXXD r4:CSGDDXSG r5:XCTSCTTC r6:GSCSXGXS
#094 Lv07 T14 [bounty_draft] reply={"p":2} -> pick 2 | tok=690p(384c)+5o 471ms
#095 Lv08 T01 [combat] reply={"m":10} -> move 10 | tok=1053p(384c)+5o 440ms
  r0:GDDSXTXT r1:CSCDTTXT r2:TTGSXGDC r3:SDGDCXGX r4:DGDCDDST r5:CDDGDGSC r6:TDCDXCXG
#096 Lv08 T02 [combat] reply={"m":5} -> move 5 | tok=907p(384c)+5o 771ms
  r0:GTXSXTXT r1:CXCDTTXT r2:TGGSXGDC r3:SGDDCXGX r4:DDCCDDST r5:CSDGDGSC r6:TTCDXCXG
#097 Lv08 T03 [combat] reply={"m":1} -> move 1 | tok=896p(384c)+5o 510ms
  r0:GTGTGTXT r1:CXXGCTXT r2:TGXSTGDC r3:SGCDDTGX r4:DDGSSDST r5:CSDGDGSC r6:TTCDXCXG
#098 Lv08 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=941p(384c)+9o 479ms
  r0:GTGTGDXT r1:CXXGCSXT r2:TGXSGDDC r3:SGCDDGGX r4:DDGSSDST r5:CSDGDGSC r6:TTCDXCXG
#099 Lv08 T05 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=916p(384c)+9o 503ms
  r0:CTTDXDCT r1:DSDXGSCT r2:CTGTCTDC r3:TGXGGDXX r4:SGCSCDXT r5:CSGGDGSC r6:TTCDXCXG
#100 Lv08 T06 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=898p(384c)+9o 482ms
  r0:CGGDXDCT r1:DTTDXSCT r2:CSDXGTDC r3:TTXTCDXX r4:SGCSCDXT r5:CSGGDGSC r6:TTCDXCXG
#101 Lv08 T07 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=881p(384c)+9o 415ms
  r0:CGGDCXST r1:DTTDTDGT r2:CSDGGTSC r3:TTXTCDGX r4:SGCSCDTT r5:CSGGDGDC r6:TTCDXCSG
#102 Lv08 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=808p(384c)+9o 401ms
  r0:CGXTCSXG r1:DTGXGTCT r2:CSTDCXST r3:TTDDTSGC r4:SGXTCXSX r5:CSCSCDDC r6:TTCDXCSG
#103 Lv08 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=769p(384c)+9o 482ms
  r0:CGXTTSXG r1:DDGXGTCT r2:CXSDTXST r3:TGDDCSGC r4:SGXTGXSX r5:CSCSTDDC r6:TTCDXCSG
#104 Lv08 T10 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=889p(384c)+9o 440ms
  r0:CGDGCCXG r1:DDXXCSCT r2:CXSGSXST r3:TGDXCSGC r4:SGXTGXSX r5:CSCSTDDC r6:TTCDXCSG
#105 Lv08 T11 [combat] reply={"m":7} -> move 7 | tok=901p(384c)+5o 441ms
  r0:GXSTCCXG r1:CSXGCSCT r2:CSSGSXST r3:TDDXCSGC r4:STXTGXSX r5:CSCSTDDC r6:TTCDXCSG
#106 Lv08 T12 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=829p(384c)+9o 410ms
  r0:GXSTXDSG r1:CSXGDSXT r2:CSSGGXST r3:TDDXSSGC r4:STXTGXSX r5:CSCSTDDC r6:TTCDXCSG
#107 Lv08 T13 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=854p(384c)+9o 483ms
  r0:GXSTSGSG r1:CSXGXXST r2:CSSGDCCT r3:TDDXGCGC r4:STXTGDGX r5:CSCSTDDC r6:TTCDXCSG
#108 Lv08 T14 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=837p(384c)+9o 505ms
  r0:GXDGDDSG r1:CGCTSGST r2:CSGGDCCT r3:TDDXGCGC r4:STXTGDGX r5:CSCSTDDC r6:TTCDXCSG
#109 Lv08 T15 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=837p(384c)+9o 407ms
  r0:GXTTCDCC r1:CGDGSDSS r2:CSCTDSST r3:TDDXCXGT r4:STXTSDGX r5:CSCSTGDC r6:TTCDXCSG
#110 Lv08 T16 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=778p(384c)+9o 381ms
  r0:GXTTXGCG r1:CGDGCDCC r2:CSCTDDST r3:TDDXCXGT r4:STXTSDGX r5:CSCSTGDC r6:TTCDXCSG
#111 Lv08 T17 [combat] reply={"m":4} -> move 4 | tok=805p(384c)+5o 495ms
  r0:GXTTXTGX r1:CGDGDGCG r2:CSCTDDTT r3:TDDXCXDT r4:STXTSDCX r5:CSCSTDSC r6:TTCDXCSG
#112 Lv08 T18 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=821p(384c)+9o 419ms
  r0:GXTTXXGX r1:CGDGDCCG r2:CSCTDCTT r3:TDDXCXXT r4:STXTSTCX r5:CSCSTGSC r6:TTCDXCSG
#113 Lv08 T19 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=829p(384c)+9o 473ms
  r0:GXTTSSTX r1:CGDTXXGG r2:CSCGDCCT r3:TDDTDDTT r4:STXTSTCX r5:CSCSTGSC r6:TTCDXCSG
#114 Lv08 T20 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=782p(384c)+9o 427ms
  r0:GXTSCXTX r1:CGDGSSGG r2:CSCTDCCT r3:TDDTDDTT r4:STXGSTCX r5:CSCSTGSC r6:TTCDXCSG
#115 Lv08 T21 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=822p(384c)+9o 498ms
  r0:GTXSDCTX r1:CGDGCXGG r2:CSCTDCCT r3:TDDTDDTT r4:STXGSTCX r5:CSCSTGSC r6:TTCDXCSG
#116 Lv08 T22 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=815p(384c)+9o 478ms
  r0:GTXSSDTX r1:CGDGGXGG r2:CSCTXDCT r3:TDDTXDTT r4:STXGSTCX r5:CSCSTGSC r6:TTCDXCSG
#117 Lv08 T22 [bounty_draft] reply={"p":0} -> pick 0 | tok=681p(384c)+5o 512ms
#118 Lv09 T01 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=933p(384c)+9o 484ms
  r0:TTGGXTXD r1:CCTDDSXC r2:XSGSCSST r3:CTXGDGTG r4:GTGGXXDS r5:TDDCGCXS r6:XXSSCDSG
#119 Lv09 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=922p(384c)+9o 397ms
  r0:CGCGCSGD r1:CXTDDXXC r2:XDGGDTXT r3:CSTDCSSG r4:GTGSDSTS r5:TTXGXCDS r6:XXSSDDSG
#120 Lv09 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=953p(384c)+9o 494ms
  r0:CGCGCSGD r1:CXTDSXXC r2:XDGGXTXT r3:CSTCXSSG r4:GTGSCSTS r5:TTXGXCDS r6:XXSSDDSG
#121 Lv09 T04 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=893p(384c)+9o 407ms
  r0:SGGDDXGD r1:CGXCSGGC r2:CXCGTGXT r3:XDTDTDXG r4:CSTCDTTS r5:GTGGXCDS r6:TTSSDDSG
#122 Lv09 T05 [combat] reply={"m":7} -> move 7 | tok=1019p(384c)+5o 485ms
  r0:XXGGDGCD r1:XGGDTSGC r2:SGCCSXGT r3:SDTGSGXG r4:XSTCTGXS r5:GTGGXCDS r6:TTSSDDSG
#123 Lv09 T06 [combat] reply={"m":0} -> move 0 | tok=967p(384c)+5o 520ms
  r0:XXTXXTDS r1:XGGDTCGC r2:SGCCSSGT r3:SDTGSGCG r4:XSTCTSGS r5:GTGGXCDS r6:TTSSDDSG
#124 Lv09 T06 [bounty_draft] reply={"p":2} -> pick 2 | tok=681p(384c)+5o 476ms
#125 Lv10 T01 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=867p(512c)+9o 565ms
  r0:XGGCDGGX r1:DSDXCTSX r2:GSDXGDXS r3:DCGSCTXT r4:CXTDTGGC r5:CDGXSCCS r6:TTCTTGTD
#126 Lv10 T02 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=855p(384c)+9o 436ms
  r0:SGGCDGGX r1:CSDXCTTS r2:GSDXGDCS r3:XDGSCTGT r4:DXTDTGGC r5:GDGXSCCS r6:TTCTTGTD
#127 Lv10 T03 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=835p(384c)+9o 493ms
  r0:DCGCDGGX r1:DCDXCTTS r2:XGDXGDCS r3:GCGSCTGT r4:CSTDTGGC r5:GSGXSCCS r6:TTCTTGTD
#128 Lv10 T04 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=927p(384c)+9o 498ms
  r0:TTGCDTXG r1:CCGXCGGX r2:SCDXGTTS r3:XDDSCDCS r4:CSTDTTGT r5:GSGXSGGS r6:TTCTTGTD
#129 Lv10 T05 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=817p(384c)+9o 517ms
  r0:TTGSSCTG r1:CCGCSXTX r2:SCDXDDXS r3:XDDXCTCS r4:CSTSGTXT r5:GSGDCDGS r6:TTCXSGCD
#130 Lv10 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=811p(384c)+9o 480ms
  r0:DSXSSDXT r1:TTGGSCTG r2:SCDXDDTS r3:XDDXCTCS r4:CSTSGTXT r5:GSGDCDGS r6:TTCXSGCD
#131 Lv10 T07 [combat] reply={"m":3} -> move 3 | tok=859p(384c)+5o 447ms
  r0:DXGXCDXT r1:TTXTSCTG r2:SCDXDDTS r3:XDDXCTCS r4:CSTSGTXT r5:GSGDCDGS r6:TTCXSGCD
#132 Lv10 T08 [combat] reply={"m":5} -> move 5 | tok=812p(384c)+5o 447ms
  r0:SSCTCDXT r1:DGSDSCTG r2:SXGTDDTS r3:XCDSCTCS r4:CSTSGTXT r5:GSGDCDGS r6:TTCXSGCD
#133 Lv10 T09 [combat] reply={"m":5} -> move 5 | tok=854p(384c)+5o 504ms
  r0:SSCTCXXC r1:DGSDSDXX r2:SXGTDCTD r3:XCDSCDCC r4:CSTSGTXG r5:GSGDCDGT r6:TTCXSGCD
#134 Lv10 T10 [combat] reply={"m":0} -> move 0 | tok=845p(384c)+5o 471ms
  r0:SSCTGXDC r1:DGSDCXDC r2:SXGTSDTX r3:XCDSDDTD r4:CSTSGTXG r5:GSGDCDGT r6:TTCXSGCD
#135 Lv10 T11 [combat] reply={"m":1} -> move 1 | tok=846p(384c)+5o 393ms
  r0:CGTTGXDC r1:DGCDCXDC r2:SXXTSDTX r3:XCDSDDTD r4:CSTSGTXG r5:GSGDCDGT r6:TTCXSGCD
#136 Lv10 T12 [combat] reply={"m":7} -> move 7 | tok=907p(384c)+5o 420ms
  r0:CTXTGXDC r1:CGDDCXDC r2:DGCDSDTX r3:SCDSDDTD r4:CSTSGTXG r5:GSGDCDGT r6:TTCXSGCD
#137 Lv10 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=833p(384c)+9o 386ms
  r0:CTXXTSDC r1:CGDGGXDC r2:DGCGCXTX r3:SCSTSDTD r4:CSTSGTXG r5:GSGDCDGT r6:TTCXSGCD
#138 Lv10 T14 [combat] reply={"m":10} -> move 10 | tok=886p(384c)+5o 426ms
  r0:CTCTTSDC r1:CDXTDTDC r2:DGCDCXTX r3:SCSTSDTD r4:CSTSGTXG r5:GSGDCDGT r6:TTCXSGCD
#139 Lv10 T15 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=855p(384c)+9o 480ms
  r0:CTCTTCGG r1:CDXTDSGS r2:DGCDCSXC r3:SCSTSTCC r4:CSTSGXTD r5:GSGDCDTT r6:TTCXSGCD
#140 Lv10 T16 [combat] reply={"m":3} -> move 3 | tok=857p(384c)+5o 490ms
  r0:TXSGCCGG r1:CTSTDSGS r2:CGCDCSXC r3:DDCTSTCC r4:CCSSGXTD r5:CDTDCDTT r6:TTCXSGCD
#141 Lv10 T17 [combat] reply={"m":0} -> move 0 | tok=882p(384c)+5o 390ms
  r0:TXSTGXXD r1:CTSGCDSC r2:CGCTDCGS r3:DDCDCSXC r4:CCSSGSTD r5:CDTDCDTT r6:TTCXSGCD
#142 Lv10 T18 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=801p(384c)+9o 412ms
  r0:GDDTGXXD r1:CXSGCDSC r2:DTSTDCGS r3:GGCDCSXC r4:TDSSGSTD r5:DDTDCDTT r6:TTCXSGCD
#143 Lv10 T19 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=847p(384c)+9o 519ms
  r0:GDDSTXXD r1:CXDTGDSC r2:DTTGCCGS r3:GGDTCSXC r4:TDCSGSTD r5:DDTDCDTT r6:TTCXSGCD
#144 Lv10 T20 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=767p(384c)+9o 466ms
  r0:GTDDTTCD r1:CXSGGDTC r2:DGDTCXGS r3:GGSCGDXC r4:TDCTXCTD r5:DDTDGDTT r6:TTCXTSCD
#145 Lv10 T21 [combat] reply={"m":3} -> move 3 | tok=810p(384c)+5o 393ms
  r0:CTCDCCSD r1:GTDGGDCC r2:CXSTCXGS r3:DGDCGDXC r4:GGSTXCTD r5:TDCTGDTT r6:TTCXTSCD
#146 Lv10 T22 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=767p(384c)+9o 416ms
  r0:XGCXSTSD r1:CTXXGDCC r2:GTDDCXGS r3:CXSDGDXC r4:DGDSXCTD r5:TDCCGDTT r6:TTCXTSCD
#147 Lv10 T23 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=807p(384c)+9o 798ms
  r0:XGSSGTSD r1:CTGDSDCC r2:GTCDGXGS r3:CXTTCDXC r4:DGCXGCTD r5:TDXCGDTT r6:TTDXTSCD
#148 Lv10 T23 [power_draft] reply={"p":0} -> pick 0 | tok=725p(384c)+5o 487ms
#149 Lv11 T01 [combat] reply={"m":6} -> move 6 | tok=961p(384c)+5o 403ms
  r0:DXGTCSDC r1:STTGGXDX r2:CSXXTTSX r3:SCTDCSTG r4:XCTTDTDC r5:TSGXSTXX r6:GSSXTSXC
#150 Lv11 T02 [combat] reply={"m":7} -> move 7 | tok=978p(384c)+5o 379ms
  r0:DXGTCCGC r1:STTGGSDC r2:CSXXTSDX r3:SCTDCGSX r4:XCTTDTSG r5:TSGXSSDC r6:GSSXTSXC
#151 Lv11 T03 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=990p(384c)+9o 420ms
  r0:DXTTDCGC r1:STGGCSDC r2:CSTGGSDX r3:SCXXTGSX r4:XCTTCDSG r5:TSGGSSDC r6:GSSDTSXC
#152 Lv11 T04 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=970p(384c)+9o 496ms
  r0:DTCCDXGC r1:SXTCTTDC r2:CXTGDXDX r3:SSGSCGSX r4:CCTGCSDG r5:TSGGSDDC r6:GSSDTCXC
#153 Lv11 T05 [combat] reply={"m":6} -> move 6 | tok=1018p(384c)+5o 589ms
  r0:CCTDTXGC r1:DXCTDTDC r2:DTTGTXDX r3:SXXDDGSX r4:CXTXCSDG r5:TSGCSDDC r6:GSSDTCXC
#154 Lv11 T05 [bounty_draft] reply={"p":0} -> pick 0 | tok=708p(384c)+5o 379ms
#155 Lv12 T01 [combat] reply={"t":1,"m":15} -> tmove 1 15 | tok=1115p(384c)+9o 416ms
  r0:TSGDGDST r1:STXGGSCD r2:GSXSSDCD r3:DXDXTXDX r4:CGGDGXGD r5:TGXXTTXT r6:XXSXTCDS
#156 Lv12 T02 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=1010p(384c)+9o 408ms
  r0:GGCTGDST r1:TSGDGSCD r2:STXGSDCD r3:GSXSTXDX r4:DXDXGXGD r5:CGGDTTXT r6:TGSXTCDS
#157 Lv12 T03 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=998p(384c)+9o 705ms
  r0:GGCTGDSD r1:TSGDGSCT r2:STXGSDCG r3:GSXSTXXD r4:DXDXGXGG r5:CGGDTTXX r6:TGSXTCDS
#158 Lv12 T04 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=847p(384c)+9o 381ms
  r0:GTXDGGSD r1:TGCTGTCT r2:SSGDSGCG r3:GTXGTDXD r4:DSDSGSGG r5:CGGDTDTX r6:TGSXTCDS
#159 Lv12 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=851p(384c)+9o 501ms
  r0:GTXDSGSD r1:TGCTDTCT r2:SSGDCXCG r3:GTXGDDXD r4:DSDSCSGG r5:CGGDSDTX r6:TGSXGCDS
#160 Lv12 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=839p(384c)+9o 485ms
  r0:SCXXSGSD r1:GDCGSTCT r2:SSXDTXCG r3:GTXGDDXD r4:DSDSCSGG r5:CGGDSDTX r6:TGSXGCDS
#161 Lv12 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=802p(384c)+9o 500ms
  r0:SCTXTCXD r1:GDDGSGST r2:SSTDSTCG r3:GTCGTXCX r4:DSDSCSGG r5:CGGDSDTX r6:TGSXGCDS
#162 Lv12 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=836p(384c)+9o 479ms
  r0:SCSGTCXD r1:GCTCSGST r2:SSTSSTCG r3:GTCXTXCX r4:DSDSCSGG r5:CGGDSDTX r6:TGSXGCDS
#163 Lv12 T09 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=883p(384c)+9o 431ms
  r0:SCDSSCXD r1:GCSGCGST r2:STTCXSCG r3:GTCXCXCX r4:DSDSCSGG r5:CGGDSDTX r6:TGSXGCDS
#164 Lv12 T10 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=878p(384c)+9o 496ms
  r0:SCDGXDXD r1:GCSSGCST r2:STTGCGCG r3:GTCXDSCX r4:DSDXCXGG r5:CGGDSDTX r6:TGSXGCDS
#165 Lv12 T11 [combat] reply={"m":6} -> move 6 | tok=899p(384c)+5o 481ms
  r0:SGXTDDXD r1:GTGCXCST r2:SCDDGGCG r3:GCSDCSCX r4:DTTCDXGG r5:CTCGCDTX r6:TGDDGCDS
#166 Lv12 T12 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=917p(384c)+9o 871ms
  r0:XGDTDDXD r1:SSCCXCST r2:GCGDGGCG r3:STDDCSCX r4:GGSCDXGG r5:DTTGCDTX r6:GCDDGCDS
#167 Lv12 T13 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=825p(384c)+9o 438ms
  r0:XGDSCCXD r1:SSXXTCXT r2:GCTTCDSG r3:STCDXSCX r4:GGSCDXGG r5:DTTGCDTX r6:GCDDGCDS
#168 Lv12 T14 [combat] reply={"m":4} -> move 4 | tok=866p(384c)+5o 458ms
  r0:SCGXSXXD r1:XGTSSCXT r2:GCDSCDSG r3:STCDCSCX r4:GGSCDXGG r5:DTTGCDTX r6:GCDDGCDS
#169 Lv12 T15 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=886p(384c)+9o 429ms
  r0:SCGXSXXD r1:XGTSXCXT r2:GCDSXDSG r3:STCDGSCX r4:GGSDSXGG r5:DTTGSDTX r6:GCDDGCDS
#170 Lv12 T16 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=832p(384c)+9o 401ms
  r0:SCGCTTSD r1:XGTCDCXT r2:GCDGTDSG r3:STCSGSCX r4:GGSTSXGG r5:DTTGSDTX r6:GCDDGCDS
#171 Lv12 T17 [combat] reply={"m":2} -> move 2 | tok=859p(384c)+5o 492ms
  r0:STXGTTSD r1:GCGCDCXT r2:SGTCTDSG r3:SCDGGSCX r4:XTCSSXGG r5:GDSGSDTX r6:SCDDGCDS
#172 Lv12 T18 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=868p(384c)+9o 504ms
  r0:GDXDCCSD r1:TTXTDTXT r2:XCTXCDSG r3:TCDGTGCX r4:XTCSDXGG r5:GDSGTDTX r6:SCDDGCDS
#173 Lv12 T18 [bounty_draft] reply={"p":1} -> pick 1 | tok=719p(384c)+5o 488ms
#174 Lv13 T01 [combat] reply={"m":9} -> move 9 | tok=1038p(384c)+5o 392ms
  r0:TDXXGSXX r1:DGCCXSTC r2:DSTCGXXG r3:SCXDDCCS r4:SDTCXCGG r5:CXCCDSCC r6:CCDXTDGC
#175 Lv13 T02 [combat] reply={"m":2} -> move 2 | tok=979p(384c)+5o 378ms
  r0:TTXXSSXX r1:TDXDGSTC r2:DGCCGXXG r3:DSTCDCCS r4:SCXDXCGG r5:SDTCDSCC r6:CXDXTDGC
#176 Lv13 T03 [combat] reply={"m":4} -> move 4 | tok=914p(384c)+5o 426ms
  r0:TTXXTDSX r1:TDXDTCGC r2:DGCCSSXG r3:DSTDGSTS r4:SCXDGCGG r5:SDTCDSCC r6:CXDXTDGC
#177 Lv13 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=925p(384c)+9o 474ms
  r0:XSSTXTXG r1:TDXDTGSX r2:DGCCSDGC r3:DSTDGTXG r4:SCXDGDTS r5:SDTCDCGG r6:CXDXTDGC
#178 Lv13 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=891p(384c)+9o 404ms
  r0:TSSGDSXG r1:DTXDXGSX r2:GGCCSDGC r3:XSTDGTXG r4:SCXDGDTS r5:SDTCDCGG r6:CXDXTDGC
#179 Lv13 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=888p(384c)+9o 398ms
  r0:TCGSTSXG r1:DTXCDGSX r2:GGCCSDGC r3:XSTDGTXG r4:SCXCGDTS r5:SDTGDCGG r6:CXDXTDGC
#180 Lv13 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=954p(384c)+9o 411ms
  r0:TCGTXSXG r1:DTXXTSSX r2:GGCGDGGC r3:XSTSSDXG r4:SCXSGTTS r5:SDTGGCGG r6:CXDXTDGC
#181 Lv13 T08 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=1062p(384c)+9o 494ms
  r0:CGCCDDTG r1:TCTCGSXX r2:DTDTTGGC r3:XTGCDDXG r4:SCXSGTTS r5:SDTGGCGG r6:CXDXTDGC
#182 Lv13 T09 [combat] reply={"m":4} -> move 4 | tok=939p(384c)+5o 475ms
  r0:CCSDCGXG r1:TGCSXDTX r2:DCDXDSXC r3:XTGTDDXG r4:SCXSGTTS r5:SDTGGCGG r6:CXDXTDGC
#183 Lv13 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=898p(384c)+9o 489ms
  r0:CCSDTXTG r1:TGCSCGTT r2:DCDXXDDC r3:XTGTDSGG r4:SCXSGTTS r5:SDTGGCGG r6:CXDXTDGC
#184 Lv13 T11 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=879p(384c)+9o 411ms
  r0:XGDDTCCG r1:TGSSTXTT r2:DCDXCGTC r3:XTGTXSGG r4:SCXSGTTS r5:SDTGGCGG r6:CXDXTDGC
#185 Lv13 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=842p(384c)+9o 394ms
  r0:XGDDTGSX r1:TGSSTCTG r2:DCDXCXST r3:XTGTXGXC r4:SCXSGSCG r5:SDTGGTDS r6:CXDXTDCG
#186 Lv13 T13 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=845p(384c)+9o 513ms
  r0:XGXSDXSX r1:TGSDTGTG r2:DCDSTCST r3:XTGTCGXC r4:SCXSGSCG r5:SDTGGTDS r6:CXDXTDCG
#187 Lv13 T13 [bounty_draft] reply={"p":0} -> pick 0 | tok=717p(384c)+5o 394ms
#188 Lv14 T01 [combat] reply={"t":2,"m":9} -> tmove 2 9 | tok=1069p(512c)+9o 398ms
  r0:CGCTDDXC r1:CSSXDCCT r2:TXXDGGSG r3:XXSGGCDD r4:GGCDTXGX r5:GDSTDXXC r6:TDXCDCXC
#189 Lv14 T02 [combat] reply={"t":2,"m":4} -> tmove 2 4 | tok=964p(384c)+9o 410ms
  r0:CGCTGXSD r1:CSSXDDGC r2:TXXDDCST r3:XXSGGCXD r4:GGCDTGCX r5:GDSTDXSC r6:TDXCDCDC
#190 Lv14 T03 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=1001p(384c)+9o 483ms
  r0:CSXTSTGD r1:CGCXTXSC r2:TSSTCSGT r3:XXSDTXSD r4:GGCTSCXX r5:GDSTXXCC r6:TDXCGDDC
#191 Lv14 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=958p(384c)+9o 494ms
  r0:CSXDSTCS r1:CGCXGSXX r2:TSSGSCCD r3:XXSGTCXC r4:GGCXCTST r5:GDSTDXGD r6:TDXCGDDC
#192 Lv14 T05 [combat] reply={"m":0} -> move 0 | tok=965p(384c)+5o 503ms
  r0:CSXTCSDD r1:CGCTDTCS r2:TSSXDCCD r3:XXSDTCXC r4:GGCXCTST r5:GDSTDXGD r6:TDXCGDDC
#193 Lv14 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=827p(384c)+9o 379ms
  r0:CSXTCGDD r1:CGCTDGTS r2:TSSXDTCD r3:XXSDTXXC r4:GGCXCGTT r5:GDSTDXGD r6:TDXCGDDC
#194 Lv14 T07 [combat] reply={"m":0} -> move 0 | tok=903p(384c)+5o 497ms
  r0:XTSXDXDD r1:XCXGSGTS r2:TSXTDGCD r3:TGCTCXXC r4:GGCXCGTT r5:GDSTDXGD r6:TDXCGDDC
#195 Lv14 T08 [combat] reply={"t":1,"m":11} -> tmove 1 11 | tok=983p(384c)+9o 399ms
  r0:XTXCDXDD r1:XCSDSGTS r2:TSGGDGCD r3:TGDSCXXC r4:GGDGCGTT r5:GDSXDXGD r6:TDXCGDDC
#196 Lv14 T09 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=940p(384c)+9o 405ms
  r0:GSDCCXTD r1:XCSDDXDS r2:TSGGSGTD r3:TTDSDGCC r4:GCGGCXXT r5:GSSXCGTD r6:TGXCGXGC
#197 Lv14 T10 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=976p(384c)+9o 412ms
  r0:GSDCCDTD r1:XCDCSXDS r2:TSSDSXTD r3:TTDSCGCC r4:GCGGDXXT r5:GSSXSGTD r6:TGXGDXGC
#198 Lv14 T11 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=901p(384c)+9o 478ms
  r0:GGXTCXTD r1:XCTDCXDS r2:TSSCSTTD r3:TCXCSDCC r4:CSXSCGXT r5:GTCXDGTD r6:TGTGDXGC
#199 Lv14 T11 [bounty_draft] reply={"p":1} -> pick 1 | tok=719p(384c)+5o 398ms
#200 Lv15 T01 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=988p(384c)+9o 507ms
  r0:DTCXDTGX r1:TXXCCXTS r2:GCSXCXST r3:XGDDGTXS r4:TXXCDCTD r5:DCTXGXCS r6:GGTTCGDC
#201 Lv15 T02 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=938p(384c)+9o 490ms
  r0:GDXXGTGX r1:DXCGSXTS r2:CTSDDXST r3:XTSXGTXS r4:TXCGDCTD r5:DCTCGXCS r6:GGTTCGDC
#202 Lv15 T03 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=943p(384c)+9o 496ms
  r0:GTXCGTSG r1:DDCGSXSC r2:CTSDDXTT r3:XTSXGTTX r4:TXCGDCXD r5:DCTCGXCS r6:GGTTCGDC
#203 Lv15 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=993p(384c)+9o 490ms
  r0:GTSTCTSG r1:DTXCDXSC r2:CDCGSXTT r3:XTSGGTTX r4:TTSXSCXD r5:DXTGGXCS r6:GGTTCGDC
#204 Lv15 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=897p(384c)+9o 517ms
  r0:GDSCCTSG r1:DXXGDXSC r2:CSCDSXTT r3:XTSTGTTX r4:TDSCSCXD r5:DXTXGXCS r6:GGTTCGDC
#205 Lv15 T06 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=1006p(384c)+9o 467ms
  r0:XSGXCTSG r1:GGSCDXSC r2:CXCGSXTT r3:XCTDGTTX r4:TTSTSCXD r5:DDTCGXCS r6:GGTTCGDC
#206 Lv15 T07 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=968p(384c)+9o 522ms
  r0:SCTXCTSG r1:XSGCDXSC r2:GGSGSXTT r3:CXXDGTTX r4:XCGSSCXD r5:DDSCGXCS r6:GGCTCGDC
#207 Lv15 T08 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=979p(384c)+9o 493ms
  r0:TXGSCCXS r1:TCTXDSSG r2:XSSCSDSC r3:TCXDGTTX r4:SCGSSGCD r5:DDSCGTCS r6:GGCTCGDC
#208 Lv15 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=959p(384c)+9o 487ms
  r0:CXGSCCXS r1:SCTXDSSG r2:DSSCSDXC r3:XCXDGTXX r4:SCGSSGSD r5:DDSCGTSS r6:GGCTCGTD
#209 Lv15 T10 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=986p(384c)+9o 479ms
  r0:CXGSGXCS r1:SCTXCCSG r2:DSSCSSGC r3:XCXDGTTX r4:SCGSSGSD r5:DDSCGTSS r6:GGCTCGTD
#210 Lv15 T11 [combat] reply={"m":6} -> move 6 | tok=976p(384c)+5o 602ms
  r0:CXGSCCSG r1:SCTSGDTS r2:DSSXGXSG r3:XCXCTSGX r4:SCGDGTTD r5:DDSCCTSS r6:GGCTCGTD
#211 Lv15 T12 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=869p(384c)+9o 507ms
  r0:CXGXSDCG r1:SCGCGCSS r2:DSTGSDTG r3:XXSXDXSX r4:SCGDTSGD r5:DDSCGTSS r6:GGCTXGTD
```

</details>
