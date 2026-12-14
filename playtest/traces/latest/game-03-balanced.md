# Game 03 · DEPUTY (Balanced) — CLEARED LV 15

- **Agent:** `DEPUTY` (Balanced persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **CLEARED LV 15** (`victory`, Level `15/15`, Stage `3`)
- **Final Hero:** LV `15` | HP `203/300` | SHD `0` | ATK `42` | Mult `1.6x`
- **Final Powers (3/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] TAKE COVER` (T2 cactus, 10g) · `[2] QUICK DRAW` (T2 star, 10g)
- **Bounties Picked (12):** `saloon_tonic`, `iron_sights`, `bandolier_charge`, `saloon_tonic`, `bandolier_charge`, `iron_sights`, `iron_sights`, `saloon_tonic`, `iron_sights`, `saloon_tonic`, `bandolier_charge`, `bandolier_charge`
- **Combat Telemetry:** `254` swaps | `75` extra turns | `4939` dmg dealt | `1565` dmg taken
- **LLM Usage & Timing:** `268` decisions (`0` fallbacks) | Prompt `236,967` tok (Cached `102,528` tok, `43.3%`) | Completion `2,064` tok | Total `239,031` tok | `137.15s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `tmove 0 1` — (1,6-1,7) 3X ~18dmg | Dealt 18 dmg; Took 10 dmg |
| 2 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 7` — (5,5-6,5) 3S | Dealt 22 dmg; Took 10 dmg |
| 3 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 28/68hp | `move 14` — (5,3-6,3) 4D +TURN | +1 EXTRA TURN |
| 4 | 1 | `combat` | 160/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 28/68hp | `move 8` — (2,5-3,5) 3X ~18dmg+3C | Dealt 18 dmg; Took 44 dmg |
| 5 | 1 | `combat` | 116/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 10/68hp | `tmove 0 0` — (0,3-0,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 10 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 6 | 1 | `bounty_draft` | 116/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 2 (HP 116->190) |
| 7 | 2 | `combat` | 190/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 1` — (1,6-2,6) 3X ~18dmg | Dealt 18 dmg; Took 11 dmg |
| 8 | 2 | `combat` | 179/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 69/87hp | `move 0` — (0,0-1,0) 3X ~18dmg | Dealt 18 dmg |
| 9 | 2 | `combat` | 179/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 51/87hp | `move 10` — (5,3-6,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; Took 24 dmg |
| 10 | 2 | `combat` | 155/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 21/87hp | `tmove 0 6` — (4,2-4,3) 3X ~18dmg | Dealt 18 dmg; Took 24 dmg |
| 11 | 2 | `combat` | 131/210hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 3/87hp | `move 6` — (3,2-3,3) 3G+3T +3gold | (3,2-3,3) 3G+3T +3gold |
| 12 | 2 | `combat` | 131/210hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 3/87hp | `tmove 0 7` — (5,7-6,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 3 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 13 | 2 | `bounty_draft` | 131/210hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 3 (HP 131->173) |
| 14 | 3 | `combat` | 173/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 4` — (2,1-2,2) 4X ~32dmg +TURN | Dealt 32 dmg; +1 EXTRA TURN |
| 15 | 3 | `combat` | 173/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 45/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 13` — (5,6-5,7) 5S +TURN | +1 EXTRA TURN |
| 16 | 3 | `combat` | 173/210hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 45/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 1` — (0,3-0,4) 5D +TURN | Cast SNAP SHOT; Dealt 45 dmg; KO'd DUST DRIFTER; +1 EXTRA TURN |
| 17 | 3 | `combat` | 173/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (2,6-3,6) 3C | Took 11 dmg |
| 18 | 3 | `combat` | 162/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `move 0` — (1,4-1,5) 3S | (1,4-1,5) 3S |
| 19 | 3 | `combat` | 162/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (3,2-4,2) 3T | (3,2-4,2) 3T |
| 20 | 3 | `combat` | 162/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `move 0` — (0,0-0,1) 3G +3gold | Took 11 dmg |
| 21 | 3 | `combat` | 151/210hp 22atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 3` — (3,2-4,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 36 dmg |
| 22 | 3 | `combat` | 151/210hp 22atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 41/77hp | `tmove 1 0` — (4,6-5,6) 3G +3gold | (4,6-5,6) 3G +3gold |
| 23 | 3 | `combat` | 151/210hp 22atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 41/77hp | `tmove 1 0` — (2,3-3,3) 3X ~22dmg | Dealt 22 dmg; Took 24 dmg |
| 24 | 3 | `combat` | 127/210hp 22atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 19/77hp | `move 1` — (1,2-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 19 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 25 | 3 | `bounty_draft` | 127/210hp 22atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 4 (HP 127->180) |
| 26 | 4 | `combat` | 180/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 4` — (3,6-3,7) 4G +TURN +4gold | +1 EXTRA TURN |
| 27 | 4 | `combat` | 180/210hp 24atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 2` — (2,6-3,6) 3X ~24dmg | Dealt 24 dmg; Took 12 dmg |
| 28 | 4 | `combat` | 168/210hp 24atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 74/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (1,4-1,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg |
| 29 | 4 | `combat` | 168/210hp 24atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 28/98hp · [1]DUST DRIFTER 81/81hp | `move 4` — (2,3-3,3) 4D +TURN | +1 EXTRA TURN |
| 30 | 4 | `combat` | 168/210hp 24atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 28/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 5` — (3,1-4,1) 3S | (3,1-4,1) 3S |
| 31 | 4 | `combat` | 168/210hp 24atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 28/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 7` — (4,6-4,7) 3X ~24dmg | Dealt 24 dmg |
| 32 | 4 | `combat` | 168/210hp 24atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 4/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (2,2-2,3) 3D | (2,2-2,3) 3D |
| 33 | 4 | `combat` | 168/210hp 24atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 4/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 6` — (4,1-5,1) 4T +TURN | +1 EXTRA TURN |
| 34 | 4 | `combat` | 168/210hp 24atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 4/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 4` — (4,1-5,1) 4G +TURN +4gold | Dealt 4 dmg; KO'd CATTLE RUSTLER; +1 EXTRA TURN |
| 35 | 4 | `combat` | 168/210hp 24atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 4` — (2,2-3,2) 4T +TURN | +1 EXTRA TURN |
| 36 | 4 | `combat` | 168/210hp 24atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 6` — (2,5-2,6) 3X ~24dmg | Dealt 24 dmg |
| 37 | 4 | `combat` | 168/210hp 24atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 57/81hp | `move 2` — (1,0-1,1) 4C +TURN | Dealt 34 dmg; +1 EXTRA TURN |
| 38 | 4 | `combat` | 168/210hp 24atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 23/81hp | `move 1` — (1,6-1,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 23 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 39 | 4 | `bounty_draft` | 168/210hp 24atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 5 (HP 168->240) |
| 40 | 5 | `combat` | 240/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 2` — [target 1] (1,1-1,2) 3X ~24dmg | Targeted [1] CATTLE RUSTLER; Dealt 24 dmg; Took 14 dmg |
| 41 | 5 | `combat` | 226/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 79/103hp | `tmove 1 9` — (4,4-4,5) 3G +3gold | Took 34 dmg |
| 42 | 5 | `combat` | 192/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 79/103hp | `tmove 1 4` — (3,4-4,4) 3X ~24dmg+3C | Dealt 24 dmg; Took 14 dmg |
| 43 | 5 | `combat` | 178/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 55/103hp | `tmove 1 1` — (3,3-4,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg |
| 44 | 5 | `combat` | 178/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 9/103hp | `tmove 1 0` — (1,6-1,7) 3T | (1,6-1,7) 3T |
| 45 | 5 | `combat` | 178/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 9/103hp | `tmove 1 0` — (1,6-1,7) 3X ~24dmg+3G +3gold | Dealt 9 dmg; KO'd CATTLE RUSTLER |
| 46 | 5 | `combat` | 178/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 141/141hp | `move 4` — (5,2-6,2) 3S+3T | Took 15 dmg |
| 47 | 5 | `combat` | 163/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 2` — (3,3-4,3) 4C +TURN | Dealt 29 dmg; +1 EXTRA TURN |
| 48 | 5 | `combat` | 163/240hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 112/141hp | `move 0` — (1,3-2,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg |
| 49 | 5 | `combat` | 163/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 66/141hp | `tmove 0 0` — (1,3-2,3) 3S | Took 15 dmg |
| 50 | 5 | `combat` | 148/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 66/141hp | `tmove 0 0` — (1,4-2,4) 3C | (1,4-2,4) 3C |
| 51 | 5 | `combat` | 148/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 66/141hp | `move 6` — (2,6-2,7) 4T +TURN | +1 EXTRA TURN |
| 52 | 5 | `combat` | 148/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 66/141hp | `tmove 0 4` — (2,6-2,7) 4D +TURN | +1 EXTRA TURN |
| 53 | 5 | `combat` | 148/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 66/141hp | `tmove 0 0` — (1,3-1,4) 3T | (1,3-1,4) 3T |
| 54 | 5 | `combat` | 148/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 66/141hp | `tmove 0 0` — (1,4-1,5) 3S | Dealt 55 dmg; +1 EXTRA TURN |
| 55 | 5 | `combat` | 148/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 11/141hp | `tmove 0 8` — (5,3-5,4) 3T | (5,3-5,4) 3T |
| 56 | 5 | `combat` | 148/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 11/141hp | `tmove 0 10` — (5,6-5,7) 3S | (5,6-5,7) 3S |
| 57 | 5 | `combat` | 148/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 11/141hp | `tmove 0 0` — (0,2-1,2) 3T | Took 33 dmg |
| 58 | 5 | `combat` | 115/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 11/141hp | `move 2` — (0,3-1,3) 4S +TURN | +1 EXTRA TURN |
| 59 | 5 | `combat` | 115/240hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 11/141hp | `move 0` — (0,3-1,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 60 | 5 | `combat` | 115/240hp 24atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 11/141hp | `tmove 0 9` — (5,2-5,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 11 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 61 | 5 | `power_draft` | 115/240hp 24atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 1` — Drafted TAKE COVER (T2 cactus) | Drafted TAKE COVER (T2 cactus); Started Lv 6 (HP 115->163) |
| 62 | 6 | `combat` | 163/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 6` — (2,6-3,6) 5X ~46dmg +TURN | Dealt 46 dmg; +1 EXTRA TURN |
| 63 | 6 | `combat` | 163/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DUST OUTLAW 67/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 3` — (2,1-3,1) 3X ~24dmg | Dealt 24 dmg; Took 28 dmg |
| 64 | 6 | `combat` | 135/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DUST OUTLAW 43/113hp (4/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 8` — (5,3-5,4) 3D | (5,3-5,4) 3D |
| 65 | 6 | `combat` | 135/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DUST OUTLAW 43/113hp (7/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 1` — (2,1-3,1) 3D | Took 41 dmg |
| 66 | 6 | `combat` | 94/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DUST OUTLAW 43/113hp (7/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 4` — (2,4-2,5) 3G +3gold | (2,4-2,5) 3G +3gold |
| 67 | 6 | `combat` | 94/240hp 24atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10) | [0]*DUST OUTLAW 43/113hp (7/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (0,3-0,4) 3T | (0,3-0,4) 3T |
| 68 | 6 | `combat` | 94/240hp 24atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10) | [0]*DUST OUTLAW 43/113hp (7/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 3` — (5,2-5,3) 3S | Cast SNAP SHOT; Dealt 43 dmg; KO'd DUST OUTLAW; Took 12 dmg |
| 69 | 6 | `combat` | 82/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [1]*DUST DRIFTER 90/90hp | `move 8` — (3,3-4,3) 4D +TURN | +1 EXTRA TURN |
| 70 | 6 | `combat` | 82/240hp 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10) | [1]*DUST DRIFTER 90/90hp | `move 2` — (2,6-3,6) 4C +TURN FIRE:TAKE_COVER | Cast TAKE COVER; Healed 61 HP; +1 EXTRA TURN |
| 71 | 6 | `combat` | 143/240hp +40shd 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [1]*DUST DRIFTER 90/90hp | `move 5` — (2,3-3,3) 4X ~35dmg +TURN | Dealt 35 dmg; +1 EXTRA TURN |
| 72 | 6 | `combat` | 143/240hp +40shd 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [1]*DUST DRIFTER 55/90hp | `move 14` — (4,5-5,5) 5S +TURN | +1 EXTRA TURN |
| 73 | 6 | `combat` | 143/240hp +40shd 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [1]*DUST DRIFTER 55/90hp | `tmove 1 0` — (1,0-1,1) 3X ~24dmg | Dealt 24 dmg |
| 74 | 6 | `combat` | 143/240hp +40shd 24atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 6/10) | [1]*DUST DRIFTER 31/90hp | `tmove 1 6` — (3,7-4,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 31 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 75 | 6 | `bounty_draft` | 143/240hp +40shd 24atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 7 (HP 143->203) |
| 76 | 7 | `combat` | 203/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 10` — (5,5-6,5) 3X ~26dmg+3G +3gold | Dealt 26 dmg; Took 15 dmg |
| 77 | 7 | `combat` | 188/240hp 26atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10) | [0]*RATTLER BANDIT 102/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 4` — (2,4-3,4) 3X ~26dmg | Dealt 26 dmg; Took 15 dmg |
| 78 | 7 | `combat` | 173/240hp 26atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10) | [0]*RATTLER BANDIT 76/128hp (3/8) · [1]DUST OUTLAW 118/118hp (8/9) | `tmove 0 4` — (3,3-3,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg |
| 79 | 7 | `combat` | 173/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*RATTLER BANDIT 20/128hp (6/8) · [1]DUST OUTLAW 118/118hp (8/9) | `tmove 0 1` — (3,2-3,3) 3X ~26dmg+3D | Dealt 20 dmg; KO'd RATTLER BANDIT; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 35 dmg |
| 80 | 7 | `combat` | 138/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [1]*DUST OUTLAW 118/118hp (0/9) | `move 3` — (3,6-4,6) 3X ~26dmg | Dealt 26 dmg; Took 15 dmg |
| 81 | 7 | `combat` | 123/240hp 26atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10) | [1]*DUST OUTLAW 92/118hp (0/9) | `move 0` — (0,4-0,5) 3X ~26dmg | Dealt 26 dmg |
| 82 | 7 | `combat` | 123/240hp 26atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 6/10) | [1]*DUST OUTLAW 66/118hp (3/9) | `move 1` — (1,3-1,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg |
| 83 | 7 | `combat` | 123/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [1]*DUST OUTLAW 10/118hp (3/9) | `tmove 1 1` — (2,0-2,1) 4T +TURN | +1 EXTRA TURN |
| 84 | 7 | `combat` | 123/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [1]*DUST OUTLAW 10/118hp (3/9) | `tmove 1 5` — (5,2-6,2) 3G +3gold | (5,2-6,2) 3G +3gold |
| 85 | 7 | `combat` | 123/240hp 26atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 6/10) | [1]*DUST OUTLAW 10/118hp (3/9) | `tmove 1 0` — (0,0-0,1) 3S | (0,0-0,1) 3S |
| 86 | 7 | `combat` | 123/240hp 26atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 6/10) | [1]*DUST OUTLAW 10/118hp (3/9) | `tmove 1 0` — (3,2-4,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 10 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 87 | 7 | `bounty_draft` | 123/240hp 26atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 8 (HP 123->171) |
| 88 | 8 | `combat` | 171/240hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 2` — (1,5-2,5) 3X ~30dmg | Dealt 30 dmg |
| 89 | 8 | `combat` | 171/240hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 110/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 0` — (1,6-2,6) 3S | (1,6-2,6) 3S |
| 90 | 8 | `combat` | 171/240hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 110/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 9` — (4,4-4,5) 3S | Took 17 dmg |
| 91 | 8 | `combat` | 154/240hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 110/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 2` — (2,1-3,1) 3G +3gold | (2,1-3,1) 3G +3gold |
| 92 | 8 | `combat` | 154/240hp 30atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 110/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 1` — (0,2-1,2) 4S +TURN | +1 EXTRA TURN |
| 93 | 8 | `combat` | 154/240hp 30atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 110/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 2` — (1,2-1,3) 3X ~30dmg | Dealt 30 dmg |
| 94 | 8 | `combat` | 154/240hp 30atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10) | [0]*DYNAMITE KID 80/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 1` — (1,1-1,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 64 dmg |
| 95 | 8 | `combat` | 154/240hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*DYNAMITE KID 16/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 8` — (5,3-6,3) 3X ~30dmg | Dealt 16 dmg; KO'd DYNAMITE KID; Took 16 dmg |
| 96 | 8 | `combat` | 138/240hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [1]*DUST OUTLAW 124/124hp (8/9) | `move 3` — (2,0-2,1) 5C +TURN +5cactus | +1 EXTRA TURN |
| 97 | 8 | `combat` | 138/240hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 8/10) | [1]*DUST OUTLAW 124/124hp (8/9) | `tmove 1 3` — (1,4-2,4) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 69 HP; Blocked 32 dmg |
| 98 | 8 | `combat` | 207/240hp +14shd 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10) | [1]*DUST OUTLAW 124/124hp (8/9) | `move 12` — (5,3-5,4) 3S | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 6 dmg (14 blocked) |
| 99 | 8 | `combat` | 201/240hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10) | [1]*DUST OUTLAW 124/124hp (0/9) | `tmove 1 0` — (1,1-1,2) 3S | Dealt 68 dmg; +1 EXTRA TURN |
| 100 | 8 | `combat` | 201/240hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10) | [1]*DUST OUTLAW 56/124hp (0/9) | `tmove 1 1` — (2,4-3,4) 3D | (2,4-3,4) 3D |
| 101 | 8 | `combat` | 201/240hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10) | [1]*DUST OUTLAW 56/124hp (0/9) | `move 4` — (3,3-3,4) 3T | Took 19 dmg |
| 102 | 8 | `combat` | 182/240hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [1]*DUST OUTLAW 56/124hp (3/9) | `tmove 1 2` — (1,1-1,2) 3X ~30dmg | Dealt 30 dmg |
| 103 | 8 | `combat` | 182/240hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [1]*DUST OUTLAW 26/124hp (6/9) | `tmove 1 6` — (3,4-3,5) 4S +TURN | +1 EXTRA TURN |
| 104 | 8 | `combat` | 182/240hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [1]*DUST OUTLAW 26/124hp (6/9) | `tmove 1 2` — (0,4-0,5) 5S +TURN | +1 EXTRA TURN |
| 105 | 8 | `combat` | 182/240hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [1]*DUST OUTLAW 26/124hp (6/9) | `tmove 1 6` — (3,5-4,5) 3G +3gold | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 106 | 8 | `combat` | 162/240hp 30atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 4/10) | [1]*DUST OUTLAW 26/124hp (0/9) | `tmove 1 4` — (4,1-4,2) 4T +TURN | +1 EXTRA TURN |
| 107 | 8 | `combat` | 162/240hp 30atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 4/10) | [1]*DUST OUTLAW 26/124hp (0/9) | `tmove 1 6` — (3,1-4,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 26 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 108 | 8 | `bounty_draft` | 162/240hp 30atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 9 (HP 162->210) |
| 109 | 9 | `combat` | 210/240hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 8` — (4,2-4,3) 4X ~49dmg +TURN | Dealt 49 dmg; +1 EXTRA TURN |
| 110 | 9 | `combat` | 210/240hp 34atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10) | [0]*DYNAMITE KID 97/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 8` — (3,5-4,5) 3C +3cactus | Enemy cast DYNAMITE KID: TNT TOSS; Took 85 dmg |
| 111 | 9 | `combat` | 125/240hp 34atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10) | [0]*DYNAMITE KID 97/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 0` — (0,2-0,3) 3X ~34dmg | Dealt 34 dmg |
| 112 | 9 | `combat` | 125/240hp 34atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10) | [0]*DYNAMITE KID 63/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 1` — (3,4-4,4) 3D | Took 17 dmg |
| 113 | 9 | `combat` | 108/240hp 34atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10) | [0]*DYNAMITE KID 63/146hp (3/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 9` — (6,1-6,2) 3C +3cactus | Cast SNAP SHOT; Dealt 63 dmg; KO'd DYNAMITE KID; Took 15 dmg |
| 114 | 9 | `combat` | 93/240hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [1]*RATTLER BANDIT 140/140hp (3/8) | `move 2` — (2,3-3,3) 3C +3cactus | Took 15 dmg |
| 115 | 9 | `combat` | 78/240hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10) | [1]*RATTLER BANDIT 140/140hp (3/8) | `move 0` — (1,3-1,4) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 69 HP |
| 116 | 9 | `combat` | 147/240hp +46shd 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 2/10) | [1]*RATTLER BANDIT 140/140hp (6/8) | `move 2` — (1,4-2,4) 4C +TURN +4cactus | +1 EXTRA TURN |
| 117 | 9 | `combat` | 147/240hp +46shd 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [1]*RATTLER BANDIT 140/140hp (6/8) | `move 11` — (5,2-6,2) 4S +TURN | +1 EXTRA TURN |
| 118 | 9 | `combat` | 147/240hp +46shd 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [1]*RATTLER BANDIT 140/140hp (6/8) | `move 2` — (1,0-1,1) 4G +TURN +4gold | +1 EXTRA TURN |
| 119 | 9 | `combat` | 147/240hp +46shd 34atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 6/10) | [1]*RATTLER BANDIT 140/140hp (6/8) | `move 5` — (5,2-6,2) 3G+3T FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 73 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Blocked 33 dmg |
| 120 | 9 | `combat` | 147/240hp +13shd 34atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 6/10) | [1]*RATTLER BANDIT 67/140hp (0/8) | `tmove 1 3` — (5,4-5,5) 3X ~34dmg | Dealt 34 dmg |
| 121 | 9 | `combat` | 147/240hp +13shd 34atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 6/10) | [1]*RATTLER BANDIT 33/140hp (0/8) | `tmove 1 0` — (1,2-1,3) 3D | Took 2 dmg (13 blocked) |
| 122 | 9 | `combat` | 145/240hp 34atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 6/10) | [1]*RATTLER BANDIT 33/140hp (0/8) | `tmove 1 0` — (1,4-1,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 33 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 123 | 9 | `bounty_draft` | 145/240hp 34atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 9/10) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 10 (HP 145->240) |
| 124 | 10 | `combat` | 240/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 6` — (3,2-3,3) 4C +TURN +4cactus | Dealt 48 dmg; +1 EXTRA TURN |
| 125 | 10 | `combat` | 240/270hp 34atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 4/10) | [0]*CANYON BRUTE 171/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 1 4` — [target 1] (5,3-6,3) 3X ~34dmg+3S | Targeted [1] RATTLER BANDIT; Dealt 34 dmg; Took 18 dmg |
| 126 | 10 | `combat` | 222/270hp 34atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 4/10) | [0]CANYON BRUTE 171/219hp (3/10) · [1]*RATTLER BANDIT 112/146hp (4/8) | `move 0` — (0,5-1,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 73 dmg |
| 127 | 10 | `combat` | 222/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10) | [0]CANYON BRUTE 171/219hp (3/10) · [1]*RATTLER BANDIT 39/146hp (7/8) | `tmove 1 1` — (1,2-1,3) 3C +3cactus | Took 18 dmg |
| 128 | 10 | `combat` | 204/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 7/10) | [0]CANYON BRUTE 171/219hp (3/10) · [1]*RATTLER BANDIT 39/146hp (7/8) | `tmove 1 2` — (1,3-1,4) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 66 HP |
| 129 | 10 | `combat` | 270/270hp +46shd 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]CANYON BRUTE 171/219hp (3/10) · [1]*RATTLER BANDIT 39/146hp (7/8) | `tmove 1 0` — (1,2-1,3) 3T | Enemy cast RATTLER BANDIT: VENOM SHOT; Blocked 39 dmg |
| 130 | 10 | `combat` | 270/270hp +7shd 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]CANYON BRUTE 171/219hp (7/10) · [1]*RATTLER BANDIT 39/146hp (3/8) | `tmove 1 0` — (0,4-1,4) 3D | Took 11 dmg (7 blocked) |
| 131 | 10 | `combat` | 259/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10) | [0]CANYON BRUTE 171/219hp (7/10) · [1]*RATTLER BANDIT 39/146hp (3/8) | `tmove 1 0` — (2,4-3,4) 3G +3gold | +1 EXTRA TURN |
| 132 | 10 | `combat` | 259/270hp 34atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10) | [0]CANYON BRUTE 171/219hp (7/10) · [1]*RATTLER BANDIT 39/146hp (3/8) | `tmove 1 1` — (2,4-3,4) 3X ~34dmg | Dealt 34 dmg |
| 133 | 10 | `combat` | 259/270hp 34atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10) | [0]CANYON BRUTE 171/219hp (7/10) · [1]*RATTLER BANDIT 5/146hp (6/8) | `tmove 1 0` — (0,6-0,7) 3S | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 134 | 10 | `combat` | 241/270hp 34atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10) | [0]CANYON BRUTE 171/219hp (7/10) · [1]*RATTLER BANDIT 5/146hp (0/8) | `tmove 1 4` — (6,4-6,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 5 dmg; KO'd RATTLER BANDIT; Took 20 dmg |
| 135 | 10 | `combat` | 221/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 3/10) | [0]*CANYON BRUTE 171/219hp (7/10) | `tmove 0 0` — (0,3-1,3) 3T | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 28 dmg |
| 136 | 10 | `combat` | 193/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10) | [0]*CANYON BRUTE 171/219hp (0/10) | `move 1` — (1,4-2,4) 4C +TURN +4cactus | +1 EXTRA TURN |
| 137 | 10 | `combat` | 193/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 5/10) | [0]*CANYON BRUTE 171/219hp (0/10) | `tmove 0 3` — (1,2-1,3) 4X ~49dmg+3G +TURN +3gold | Dealt 49 dmg; +1 EXTRA TURN |
| 138 | 10 | `combat` | 193/270hp 34atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 5/10) | [0]*CANYON BRUTE 122/219hp (0/10) | `move 8` — (4,5-4,6) 3D | Took 24 dmg |
| 139 | 10 | `combat` | 169/270hp 34atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 5/10) | [0]*CANYON BRUTE 122/219hp (3/10) | `move 1` — (2,5-3,5) 3C +3cactus | Took 20 dmg |
| 140 | 10 | `combat` | 149/270hp 34atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 8/10) | [0]*CANYON BRUTE 122/219hp (3/10) | `tmove 0 0` — (0,6-1,6) 3T | Cast TAKE COVER; Healed 77 HP; +1 EXTRA TURN |
| 141 | 10 | `combat` | 226/270hp +46shd 34atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10) | [0]*CANYON BRUTE 122/219hp (3/10) | `move 4` — (4,5-4,6) 3S | (4,5-4,6) 3S |
| 142 | 10 | `combat` | 226/270hp +46shd 34atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10) | [0]*CANYON BRUTE 122/219hp (3/10) | `tmove 0 2` — (4,2-4,3) 3S+3C +3cactus | Blocked 20 dmg |
| 143 | 10 | `combat` | 226/270hp +26shd 34atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 6/10) | [0]*CANYON BRUTE 122/219hp (3/10) | `tmove 0 6` — (3,6-3,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 73 dmg |
| 144 | 10 | `combat` | 226/270hp +26shd 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10) | [0]*CANYON BRUTE 49/219hp (3/10) | `move 7` — (3,1-4,1) 3G +3gold | +1 EXTRA TURN |
| 145 | 10 | `combat` | 226/270hp +26shd 34atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 6/10) | [0]*CANYON BRUTE 49/219hp (3/10) | `move 1` — (1,4-2,4) 3T | (1,4-2,4) 3T |
| 146 | 10 | `combat` | 226/270hp +26shd 34atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 6/10) | [0]*CANYON BRUTE 49/219hp (3/10) | `tmove 0 8` — (5,5-6,5) 3X ~34dmg | Dealt 34 dmg; Blocked 20 dmg |
| 147 | 10 | `combat` | 226/270hp +6shd 34atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 6/10) | [0]*CANYON BRUTE 15/219hp (3/10) | `move 3` — (1,5-2,5) 3G FIRE:SNAP_SHOT | Dealt 15 dmg; KO'd CANYON BRUTE; Cleared Lv 10 -> power_draft |
| 148 | 10 | `power_draft` | 226/270hp +6shd 34atk · [0]SNAP SHOT(T1 6/6), [1]TAKE COVER(T2 12/10) | (wave cleared) | `pick 1 0` — Drafted QUICK DRAW (T2 star) | Drafted QUICK DRAW (T2 star); Started Lv 11 (HP 226->270) |
| 149 | 11 | `combat` | 270/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `move 9` — (5,1-5,2) 4T +TURN | +1 EXTRA TURN |
| 150 | 11 | `combat` | 270/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 4/10) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 1 8` — [target 1] (4,3-4,4) 5C +TURN +5cactus | Targeted [1] DUST OUTLAW; +1 EXTRA TURN |
| 151 | 11 | `combat` | 270/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 4/10) | [0]BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]*DUST OUTLAW 140/140hp (0/9) | `move 9` — (4,6-4,7) 3S +3star | Took 19 dmg |
| 152 | 11 | `combat` | 251/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 7/10) | [0]BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]*DUST OUTLAW 140/140hp (0/9) | `tmove 1 4` — (1,2-1,3) 5S +TURN FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 118 dmg; +1 EXTRA TURN |
| 153 | 11 | `combat` | 251/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 2/10) | [0]BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]*DUST OUTLAW 22/140hp (0/9) | `tmove 1 3` — (2,7-3,7) 3X ~34dmg | Dealt 22 dmg; KO'd DUST OUTLAW |
| 154 | 11 | `combat` | 251/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 2/10) | [0]*BOUNTY HUNTER 188/188hp (0/9,3/9) | `move 2` — (1,4-1,5) 3S +3star | (1,4-1,5) 3S +3star |
| 155 | 11 | `combat` | 251/270hp 34atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 5/10) | [0]*BOUNTY HUNTER 188/188hp (0/9,3/9) | `move 1` — (1,0-2,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 73 dmg |
| 156 | 11 | `combat` | 251/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 5/10) | [0]*BOUNTY HUNTER 115/188hp (3/9,3/9) | `tmove 0 0` — (1,3-1,4) 3X ~34dmg | Dealt 34 dmg |
| 157 | 11 | `combat` | 251/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 5/10) | [0]*BOUNTY HUNTER 81/188hp (6/9,3/9) | `tmove 0 0` — (0,2-1,2) 3T | Enemy cast BOUNTY HUNTER: SNIPE; Took 26 dmg |
| 158 | 11 | `combat` | 225/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 5/10) | [0]*BOUNTY HUNTER 81/188hp (0/9,3/9) | `tmove 0 6` — (2,6-3,6) 3D | (2,6-3,6) 3D |
| 159 | 11 | `combat` | 225/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 5/10) | [0]*BOUNTY HUNTER 81/188hp (0/9,6/9) | `move 3` — (1,4-2,4) 4C +TURN +4cactus | +1 EXTRA TURN |
| 160 | 11 | `combat` | 225/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10), [2]QUICK DRAW(T2 5/10) | [0]*BOUNTY HUNTER 81/188hp (0/9,6/9) | `tmove 0 5` — (2,1-3,1) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 45 HP; Blocked 20 dmg |
| 161 | 11 | `combat` | 270/270hp +26shd 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 2/10), [2]QUICK DRAW(T2 5/10) | [0]*BOUNTY HUNTER 81/188hp (0/9,6/9) | `tmove 0 3` — (2,1-2,2) 3X ~34dmg | Dealt 81 dmg; KO'd BOUNTY HUNTER; Cleared Lv 11 -> bounty_draft |
| 162 | 11 | `bounty_draft` | 270/270hp +26shd 34atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 2/10), [2]QUICK DRAW(T2 5/10) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 12 (HP 270->270) |
| 163 | 12 | `combat` | 270/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `tmove 0 0` — (2,3-2,4) 3X ~38dmg+3S +3star | Dealt 38 dmg |
| 164 | 12 | `combat` | 270/270hp 38atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 199/237hp (3/10) · [1]DYNAMITE KID 165/165hp (0/8) | `tmove 1 0` — [target 1] (0,2-1,2) 3X ~38dmg | Targeted [1] DYNAMITE KID; Dealt 38 dmg |
| 165 | 12 | `combat` | 270/270hp 38atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 3/10) | [0]CANYON BRUTE 199/237hp (3/10) · [1]*DYNAMITE KID 127/165hp (3/8) | `tmove 1 2` — (5,2-6,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 82 dmg; Took 20 dmg |
| 166 | 12 | `combat` | 250/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 3/10) | [0]CANYON BRUTE 199/237hp (3/10) · [1]*DYNAMITE KID 45/165hp (3/8) | `tmove 1 5` — (6,3-6,4) 3X ~38dmg | Dealt 38 dmg |
| 167 | 12 | `combat` | 250/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 3/10) | [0]CANYON BRUTE 199/237hp (3/10) · [1]*DYNAMITE KID 7/165hp (6/8) | `tmove 1 2` — (4,5-4,6) 3S +3star | Enemy cast DYNAMITE KID: TNT TOSS; Took 25 dmg |
| 168 | 12 | `combat` | 225/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 6/10) | [0]CANYON BRUTE 199/237hp (3/10) · [1]*DYNAMITE KID 7/165hp (0/8) | `tmove 1 2` — (0,4-1,4) 4T +TURN | +1 EXTRA TURN |
| 169 | 12 | `combat` | 225/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 6/10) | [0]CANYON BRUTE 199/237hp (3/10) · [1]*DYNAMITE KID 7/165hp (0/8) | `tmove 1 2` — (0,3-0,4) 3X ~38dmg | Dealt 7 dmg; KO'd DYNAMITE KID |
| 170 | 12 | `combat` | 225/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 199/237hp (3/10) | `tmove 0 0` — (0,0-1,0) 3S +3star | (0,0-1,0) 3S +3star |
| 171 | 12 | `combat` | 225/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 9/10) | [0]*CANYON BRUTE 199/237hp (6/10) | `tmove 0 1` — (0,2-1,2) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 72 dmg; +1 EXTRA TURN |
| 172 | 12 | `combat` | 225/270hp 38atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 2/10) | [0]*CANYON BRUTE 127/237hp (6/10) | `move 2` — (2,1-3,1) 4C +TURN +4cactus | Cast SNAP SHOT; Dealt 82 dmg; +1 EXTRA TURN |
| 173 | 12 | `combat` | 225/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 2/10) | [0]*CANYON BRUTE 45/237hp (6/10) | `tmove 0 1` — (4,3-4,4) 3T | (4,3-4,4) 3T |
| 174 | 12 | `combat` | 225/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 5/10) | [0]*CANYON BRUTE 45/237hp (9/10) | `tmove 0 4` — (5,5-5,6) 3X ~38dmg | Dealt 38 dmg; Enemy cast CANYON BRUTE: HEAVY BLAST; Took 28 dmg |
| 175 | 12 | `combat` | 197/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 7/237hp (0/10) | `tmove 0 0` — (0,5-1,5) 3T | (0,5-1,5) 3T |
| 176 | 12 | `combat` | 197/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 7/237hp (3/10) | `tmove 0 0` — (2,0-2,1) 3X ~38dmg | Dealt 7 dmg; KO'd CANYON BRUTE; Cleared Lv 12 -> bounty_draft |
| 177 | 12 | `bounty_draft` | 197/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 6/10) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 13 (HP 197->300) |
| 178 | 13 | `combat` | 300/300hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 10` — (3,7-4,7) 3X ~38dmg | Dealt 38 dmg |
| 179 | 13 | `combat` | 300/300hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*BOUNTY HUNTER 165/203hp (3/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 6` — (3,1-3,2) 3S +3star | Took 47 dmg |
| 180 | 13 | `combat` | 253/300hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 165/203hp (3/9,3/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 3` — (2,0-2,1) 4G +TURN +4gold | +1 EXTRA TURN |
| 181 | 13 | `combat` | 253/300hp 38atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 165/203hp (3/9,3/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 2` — (1,0-1,1) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 82 dmg; +1 EXTRA TURN |
| 182 | 13 | `combat` | 253/300hp 38atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 3/10) | [0]*BOUNTY HUNTER 83/203hp (3/9,3/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 2` — (1,4-1,5) 3S +3star | Took 19 dmg |
| 183 | 13 | `combat` | 234/300hp 38atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 6/10) | [0]*BOUNTY HUNTER 83/203hp (6/9,6/9) · [1]RATTLER BANDIT 164/164hp (4/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 3` — (3,1-3,2) 3X ~38dmg | Dealt 38 dmg; Enemy cast BOUNTY HUNTER: TONIC SWIG; Enemy healed 28 HP |
| 184 | 13 | `combat` | 234/300hp 38atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 9/10) | [0]*BOUNTY HUNTER 73/203hp (6/9,0/9) · [1]RATTLER BANDIT 164/164hp (4/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 2` — (1,5-2,5) 3X ~38dmg | Dealt 38 dmg |
| 185 | 13 | `combat` | 234/300hp 38atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 9/10) | [0]*BOUNTY HUNTER 35/203hp (6/9,0/9) · [1]RATTLER BANDIT 164/164hp (4/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 6` — (4,4-4,5) 3D | Enemy cast BOUNTY HUNTER: SNIPE; Took 53 dmg |
| 186 | 13 | `combat` | 181/300hp 38atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 9/10) | [0]*BOUNTY HUNTER 35/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (7/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 6` — (5,4-6,4) 4T +TURN | +1 EXTRA TURN |
| 187 | 13 | `combat` | 181/300hp 38atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 9/10) | [0]*BOUNTY HUNTER 35/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (7/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 11` — (5,6-5,7) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 35 dmg; KO'd BOUNTY HUNTER; +1 EXTRA TURN |
| 188 | 13 | `combat` | 181/300hp 38atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 2/10) | [1]*RATTLER BANDIT 164/164hp (7/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 6` — (3,2-4,2) 4C +TURN +4cactus | +1 EXTRA TURN |
| 189 | 13 | `combat` | 181/300hp 38atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 7/10), [2]QUICK DRAW(T2 2/10) | [1]*RATTLER BANDIT 164/164hp (7/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 5` — (2,2-2,3) 4T +TURN | +1 EXTRA TURN |
| 190 | 13 | `combat` | 181/300hp 38atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 7/10), [2]QUICK DRAW(T2 2/10) | [1]*RATTLER BANDIT 164/164hp (7/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 5` — (1,4-2,4) 4S +TURN +4star | +1 EXTRA TURN |
| 191 | 13 | `combat` | 181/300hp 38atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 7/10), [2]QUICK DRAW(T2 6/10) | [1]*RATTLER BANDIT 164/164hp (7/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 1 4` — (4,3-4,4) 3X ~38dmg | Cast TAKE COVER; Dealt 38 dmg; Healed 86 HP |
| 192 | 13 | `combat` | 267/300hp +46shd 38atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 6/10) | [1]*RATTLER BANDIT 126/164hp (7/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 1 0` — (0,1-1,1) 3X ~38dmg+3T | Dealt 38 dmg; Blocked 18 dmg |
| 193 | 13 | `combat` | 267/300hp +28shd 38atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 6/10) | [1]*RATTLER BANDIT 88/164hp (7/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 1 1` — (1,2-2,2) 3S +3star | Blocked 18 dmg |
| 194 | 13 | `combat` | 267/300hp +10shd 38atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 9/10) | [1]*RATTLER BANDIT 88/164hp (7/8) · [2]DUST OUTLAW 151/151hp (6/9) | `move 1` — (0,5-1,5) 3T+3C +3cactus | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 10 dmg (10 blocked) |
| 195 | 13 | `combat` | 257/300hp 38atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 9/10) | [1]*RATTLER BANDIT 88/164hp (7/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 1 0` — (1,3-2,3) 3C +3cactus | Took 18 dmg |
| 196 | 13 | `combat` | 239/300hp 38atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 9/10) | [1]*RATTLER BANDIT 88/164hp (7/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 1 0` — (2,2-3,2) 3T | Took 18 dmg |
| 197 | 13 | `combat` | 221/300hp 38atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 9/10) | [1]*RATTLER BANDIT 88/164hp (7/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 1 2` — (3,3-3,4) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 82 dmg; +1 EXTRA TURN |
| 198 | 13 | `combat` | 221/300hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 9/10) | [1]*RATTLER BANDIT 6/164hp (7/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 1 3` — (3,3-3,4) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 6 dmg; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 199 | 13 | `combat` | 221/300hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10), [2]QUICK DRAW(T2 5/10) | [2]*DUST OUTLAW 151/151hp (0/9) | `move 0` — (0,2-1,2) 3X ~38dmg | Dealt 38 dmg |
| 200 | 13 | `combat` | 221/300hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10), [2]QUICK DRAW(T2 5/10) | [2]*DUST OUTLAW 113/151hp (3/9) | `move 3` — (1,6-1,7) 4T +TURN | +1 EXTRA TURN |
| 201 | 13 | `combat` | 221/300hp 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10), [2]QUICK DRAW(T2 5/10) | [2]*DUST OUTLAW 113/151hp (3/9) | `move 4` — (2,7-3,7) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 79 HP; Blocked 18 dmg |
| 202 | 13 | `combat` | 300/300hp +28shd 38atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 2/10), [2]QUICK DRAW(T2 5/10) | [2]*DUST OUTLAW 113/151hp (3/9) | `tmove 2 4` — (4,1-5,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 82 dmg; Blocked 18 dmg |
| 203 | 13 | `combat` | 300/300hp +10shd 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 2/10), [2]QUICK DRAW(T2 8/10) | [2]*DUST OUTLAW 31/151hp (3/9) | `move 0` — (0,2-1,2) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 31 dmg; KO'd DUST OUTLAW; Cleared Lv 13 -> bounty_draft |
| 204 | 13 | `bounty_draft` | 300/300hp +10shd 38atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 1/10) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 14 (HP 300->300) |
| 205 | 14 | `combat` | 300/300hp 40atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 2 8` — [target 2] (4,6-4,7) 3X ~40dmg | Targeted [2] DYNAMITE KID; Dealt 40 dmg; Took 22 dmg |
| 206 | 14 | `combat` | 278/300hp 40atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]CANYON BRUTE 255/255hp (7/10) · [1]BOUNTY HUNTER 210/210hp (3/9,4/9) · [2]*DYNAMITE KID 137/177hp (4/8) | `tmove 2 3` — (2,6-2,7) 3G+3C +3gold +3cactus | Enemy cast DYNAMITE KID: TNT TOSS, CANYON BRUTE: HEAVY BLAST, BOUNTY HUNTER: TONIC SWIG; Took 53 dmg |
| 207 | 14 | `combat` | 225/300hp 40atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 1/10), [2]QUICK DRAW(T2 0/10) | [0]CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (7/9,0/9) · [2]*DYNAMITE KID 137/177hp (3/8) | `tmove 2 0` — (0,2-1,2) 3D | (0,2-1,2) 3D |
| 208 | 14 | `combat` | 225/300hp 40atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 1/10), [2]QUICK DRAW(T2 0/10) | [0]CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (7/9,3/9) · [2]*DYNAMITE KID 137/177hp (3/8) | `tmove 2 0` — (1,5-2,5) 3X ~40dmg | Dealt 40 dmg; Enemy cast BOUNTY HUNTER: SNIPE; Took 48 dmg |
| 209 | 14 | `combat` | 177/300hp 40atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 1/10), [2]QUICK DRAW(T2 0/10) | [0]CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]*DYNAMITE KID 97/177hp (3/8) | `move 2` — (0,4-1,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 210 | 14 | `combat` | 177/300hp 40atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 1/10), [2]QUICK DRAW(T2 0/10) | [0]CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]*DYNAMITE KID 97/177hp (3/8) | `tmove 2 0` — (1,5-2,5) 3T | (1,5-2,5) 3T |
| 211 | 14 | `combat` | 177/300hp 40atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 1/10), [2]QUICK DRAW(T2 3/10) | [0]CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) · [2]*DYNAMITE KID 97/177hp (3/8) | `tmove 2 0` — (2,2-3,2) 3G+3T FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 96 dmg; Took 22 dmg |
| 212 | 14 | `combat` | 155/300hp 40atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 1/10), [2]QUICK DRAW(T2 3/10) | [0]CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) · [2]*DYNAMITE KID 1/177hp (3/8) | `move 4` — (1,3-1,4) 4C +TURN +4cactus | +1 EXTRA TURN |
| 213 | 14 | `combat` | 155/300hp 40atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 3/10) | [0]CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) · [2]*DYNAMITE KID 1/177hp (3/8) | `tmove 2 1` — (0,2-0,3) 5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 1 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 214 | 14 | `combat` | 155/300hp 40atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) | `tmove 0 0` — (0,2-1,2) 3S +3star | Cast SNAP SHOT; Dealt 96 dmg; +1 EXTRA TURN |
| 215 | 14 | `combat` | 155/300hp 40atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 159/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) | `tmove 0 1` — (1,0-1,1) 4C +TURN +4cactus | +1 EXTRA TURN |
| 216 | 14 | `combat` | 155/300hp 40atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 159/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) | `tmove 0 1` — (2,0-2,1) 4D +TURN | +1 EXTRA TURN |
| 217 | 14 | `combat` | 155/300hp 40atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 9/10), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 159/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) | `move 0` — (1,1-1,2) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 96 HP; Blocked 22 dmg |
| 218 | 14 | `combat` | 251/300hp +29shd 40atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 2/10), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 159/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) | `tmove 0 2` — (3,5-3,6) 3C +3cactus | Blocked 22 dmg |
| 219 | 14 | `combat` | 251/300hp +7shd 40atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 5/10), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 159/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (6/9,6/9) | `tmove 0 4` — (5,0-6,0) 3C +3cactus | (5,0-6,0) 3C +3cactus |
| 220 | 14 | `combat` | 251/300hp +7shd 40atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 8/10), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 159/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (6/9,6/9) | `tmove 0 0` — (1,1-1,2) 3T | (1,1-1,2) 3T |
| 221 | 14 | `combat` | 251/300hp +7shd 40atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 8/10), [2]QUICK DRAW(T2 6/10) | [0]*CANYON BRUTE 159/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (6/9,6/9) | `tmove 0 5` — (2,0-2,1) 3X ~40dmg | Dealt 40 dmg; Enemy cast BOUNTY HUNTER: SNIPE; Took 45 dmg (7 blocked) |
| 222 | 14 | `combat` | 206/300hp 40atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 8/10), [2]QUICK DRAW(T2 9/10) | [0]*CANYON BRUTE 119/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (0/9,6/9) | `tmove 0 0` — (1,2-2,2) 3C FIRE:TAKE_COVER | Cast TAKE COVER, QUICK DRAW; Dealt 84 dmg; Healed 94 HP; +1 EXTRA TURN |
| 223 | 14 | `combat` | 300/300hp +51shd 40atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10), [2]QUICK DRAW(T2 2/10) | [0]*CANYON BRUTE 35/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (0/9,6/9) | `tmove 0 0` — (1,6-1,7) 3D | Enemy cast BOUNTY HUNTER: TONIC SWIG |
| 224 | 14 | `combat` | 300/300hp +51shd 40atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 1/10), [2]QUICK DRAW(T2 2/10) | [0]*CANYON BRUTE 35/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) | `tmove 0 0` — (2,5-3,5) 3S +3star | Enemy cast CANYON BRUTE: HEAVY BLAST; Blocked 28 dmg |
| 225 | 14 | `combat` | 300/300hp +23shd 40atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 3/10) | [0]*CANYON BRUTE 35/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) | `tmove 0 1` — (2,6-3,6) 3X ~40dmg | Dealt 35 dmg; KO'd CANYON BRUTE |
| 226 | 14 | `combat` | 300/300hp +23shd 40atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 3/10) | [1]*BOUNTY HUNTER 210/210hp (0/9,3/9) | `tmove 1 8` — (3,3-3,4) 3X ~40dmg | Dealt 40 dmg; Blocked 22 dmg |
| 227 | 14 | `combat` | 300/300hp +1shd 40atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 3/10) | [1]*BOUNTY HUNTER 170/210hp (0/9,3/9) | `tmove 1 4` — (4,7-5,7) 3G +3gold | (4,7-5,7) 3G +3gold |
| 228 | 14 | `combat` | 300/300hp +1shd 40atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 3/10) | [1]*BOUNTY HUNTER 170/210hp (0/9,6/9) | `move 0` — (0,4-0,5) 3X ~40dmg | Dealt 40 dmg |
| 229 | 14 | `combat` | 300/300hp +1shd 40atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 3/10) | [1]*BOUNTY HUNTER 130/210hp (0/9,6/9) | `move 0` — (3,6-4,6) 3C +3cactus | Took 21 dmg (1 blocked) |
| 230 | 14 | `combat` | 279/300hp 40atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 3/10) | [1]*BOUNTY HUNTER 130/210hp (0/9,6/9) | `tmove 1 5` — (5,4-6,4) 3X ~40dmg | Dealt 40 dmg; Enemy cast BOUNTY HUNTER: TONIC SWIG; Enemy healed 28 HP |
| 231 | 14 | `combat` | 279/300hp 40atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 3/10) | [1]*BOUNTY HUNTER 118/210hp (3/9,0/9) | `tmove 1 3` — (3,2-3,3) 4D +TURN | +1 EXTRA TURN |
| 232 | 14 | `combat` | 279/300hp 40atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 3/10) | [1]*BOUNTY HUNTER 118/210hp (3/9,0/9) | `tmove 1 1` — (4,1-4,2) 3S +3star | (4,1-4,2) 3S +3star |
| 233 | 14 | `combat` | 279/300hp 40atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 6/10) | [1]*BOUNTY HUNTER 118/210hp (3/9,0/9) | `move 1` — (1,3-2,3) 4T +TURN | +1 EXTRA TURN |
| 234 | 14 | `combat` | 279/300hp 40atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 6/10) | [1]*BOUNTY HUNTER 118/210hp (3/9,0/9) | `tmove 1 7` — (3,2-3,3) 3X ~40dmg | Cast QUICK DRAW; Dealt 118 dmg; KO'd BOUNTY HUNTER; Cleared Lv 14 -> bounty_draft |
| 235 | 14 | `bounty_draft` | 279/300hp 40atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 6/10), [2]QUICK DRAW(T2 1/10) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 15 (HP 279->300) |
| 236 | 15 | `combat` | 300/300hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `move 5` — (5,4-6,4) 4C +TURN +4cactus | +1 EXTRA TURN |
| 237 | 15 | `combat` | 300/300hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 0` — [target 1] (0,4-0,5) 3X ~42dmg | Targeted [1] DYNAMITE KID; Dealt 42 dmg; Took 23 dmg |
| 238 | 15 | `combat` | 277/300hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 0/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,0/10) · [1]*DYNAMITE KID 141/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 2` — (3,0-3,1) 3X ~42dmg | Dealt 42 dmg; Took 27 dmg |
| 239 | 15 | `combat` | 250/300hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 0/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,3/10) · [1]*DYNAMITE KID 99/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 0` — (1,1-2,1) 3S +3star | (1,1-2,1) 3S +3star |
| 240 | 15 | `combat` | 250/300hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 3/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,6/10) · [1]*DYNAMITE KID 99/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 1 0` — (0,2-1,2) 3X ~42dmg | Dealt 42 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 241 | 15 | `combat` | 232/300hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 6/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,9/10) · [1]*DYNAMITE KID 57/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 0` — (0,5-0,6) 3S +3star | (0,5-0,6) 3S +3star |
| 242 | 15 | `combat` | 232/300hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 9/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,9/10) · [1]*DYNAMITE KID 57/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 0` — (6,4-6,5) 3G +3gold | Enemy cast EL DIABLO - BANDIT BOSS: DIABLO CURSE; Took 22 dmg |
| 243 | 15 | `combat` | 210/300hp 42atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 9/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (6/9,0/10) · [1]*DYNAMITE KID 57/183hp (6/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 3` — (5,2-6,2) 4S +TURN FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 57 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 244 | 15 | `combat` | 210/300hp 42atk · [0]SNAP SHOT(T1 3/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 3/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (6/9,0/10) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 2 0` — [target 2] (1,3-1,4) 3G FIRE:SNAP_SHOT | Targeted [2] RATTLER BANDIT; Cast SNAP SHOT; Dealt 111 dmg; Took 24 dmg |
| 245 | 15 | `combat` | 186/300hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 3/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (6/9,0/10) · [2]*RATTLER BANDIT 65/176hp (3/8) | `tmove 2 2` — (3,0-4,0) 3D | (3,0-4,0) 3D |
| 246 | 15 | `combat` | 186/300hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 3/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (6/9,0/10) · [2]*RATTLER BANDIT 65/176hp (3/8) | `tmove 2 2` — (2,6-2,7) 3S +3star | Took 24 dmg |
| 247 | 15 | `combat` | 162/300hp 42atk · [0]SNAP SHOT(T1 0/6), [1]TAKE COVER(T2 4/10), [2]QUICK DRAW(T2 6/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (6/9,3/10) · [2]*RATTLER BANDIT 65/176hp (6/8) | `tmove 2 5` — (3,6-3,7) 4G +TURN +4gold | +1 EXTRA TURN |
| 248 | 15 | `combat` | 162/300hp 42atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 7/10), [2]QUICK DRAW(T2 6/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (6/9,3/10) · [2]*RATTLER BANDIT 65/176hp (6/8) | `tmove 2 6` — (4,6-4,7) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Healed 106 HP; +1 EXTRA TURN |
| 249 | 15 | `combat` | 268/300hp +56shd 42atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 6/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (6/9,3/10) · [2]*RATTLER BANDIT 65/176hp (6/8) | `tmove 2 8` — (4,6-4,7) 4S +TURN FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 65 dmg; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 250 | 15 | `combat` | 268/300hp +56shd 42atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (6/9,3/10) | `tmove 0 0` — (1,1-1,2) 3X ~42dmg | Dealt 42 dmg |
| 251 | 15 | `combat` | 268/300hp +56shd 42atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 464/506hp (6/9,3/10) | `move 2` — (2,3-2,4) 3T | (2,3-2,4) 3T |
| 252 | 15 | `combat` | 268/300hp +56shd 42atk · [0]SNAP SHOT(T1 4/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 464/506hp (6/9,3/10) | `tmove 0 2` — (5,3-5,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 111 dmg; Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY; Blocked 34 dmg |
| 253 | 15 | `combat` | 268/300hp +22shd 42atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 353/506hp (0/9,3/10) | `move 5` — (3,5-4,5) 3S+3T +3star | (3,5-4,5) 3S+3T +3star |
| 254 | 15 | `combat` | 268/300hp +22shd 42atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 3/10) | [0]*EL DIABLO - BANDIT BOSS 353/506hp (0/9,6/10) | `tmove 0 0` — (0,3-1,3) 4C +TURN +4cactus | +1 EXTRA TURN |
| 255 | 15 | `combat` | 268/300hp +22shd 42atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 7/10), [2]QUICK DRAW(T2 6/10) | [0]*EL DIABLO - BANDIT BOSS 353/506hp (0/9,6/10) | `tmove 0 6` — (3,4-4,4) 3S +3star | Cast TAKE COVER; Dealt 59 dmg; Healed 32 HP |
| 256 | 15 | `combat` | 300/300hp +78shd 42atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 9/10) | [0]*EL DIABLO - BANDIT BOSS 294/506hp (0/9,9/10) | `tmove 0 2` — (2,3-2,4) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 97 dmg; +1 EXTRA TURN |
| 257 | 15 | `combat` | 300/300hp +78shd 42atk · [0]SNAP SHOT(T1 1/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 2/10) | [0]*EL DIABLO - BANDIT BOSS 197/506hp (0/9,9/10) | `move 5` — (2,6-2,7) 4G +TURN +4gold | +1 EXTRA TURN |
| 258 | 15 | `combat` | 300/300hp +78shd 42atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 2/10) | [0]*EL DIABLO - BANDIT BOSS 197/506hp (0/9,9/10) | `move 2` — (2,1-3,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 111 dmg; Took 17 dmg (78 blocked) |
| 259 | 15 | `combat` | 283/300hp 42atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 2/10) | [0]*EL DIABLO - BANDIT BOSS 86/506hp (0/9,9/10) | `tmove 0 0` — (0,1-1,1) 3S +3star | Enemy cast EL DIABLO - BANDIT BOSS: DIABLO CURSE; Took 22 dmg; Enemy healed 32 HP |
| 260 | 15 | `combat` | 261/300hp 42atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 5/10) | [0]*EL DIABLO - BANDIT BOSS 118/506hp (0/9,0/10) | `tmove 0 0` — (1,2-2,2) 3T | (1,2-2,2) 3T |
| 261 | 15 | `combat` | 261/300hp 42atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 5/10) | [0]*EL DIABLO - BANDIT BOSS 118/506hp (3/9,0/10) | `tmove 0 0` — (2,2-3,2) 3T | Took 29 dmg |
| 262 | 15 | `combat` | 232/300hp 42atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 5/10) | [0]*EL DIABLO - BANDIT BOSS 118/506hp (3/9,0/10) | `move 1` — (2,4-3,4) 5D +TURN | +1 EXTRA TURN |
| 263 | 15 | `combat` | 232/300hp 42atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 5/10) | [0]*EL DIABLO - BANDIT BOSS 118/506hp (3/9,0/10) | `tmove 0 2` — (4,3-4,4) 3S +3star | Took 29 dmg |
| 264 | 15 | `combat` | 203/300hp 42atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 8/10) | [0]*EL DIABLO - BANDIT BOSS 118/506hp (3/9,0/10) | `tmove 0 1` — (1,4-2,4) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 97 dmg; +1 EXTRA TURN |
| 265 | 15 | `combat` | 203/300hp 42atk · [0]SNAP SHOT(T1 2/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 1/10) | [0]*EL DIABLO - BANDIT BOSS 21/506hp (3/9,0/10) | `tmove 0 1` — (0,3-0,4) 3G +3gold | (0,3-0,4) 3G +3gold |
| 266 | 15 | `combat` | 203/300hp 42atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 1/10) | [0]*EL DIABLO - BANDIT BOSS 21/506hp (3/9,3/10) | `tmove 0 1` — (0,3-1,3) 3S +3star | (0,3-1,3) 3S +3star |
| 267 | 15 | `combat` | 203/300hp 42atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 0/10), [2]QUICK DRAW(T2 4/10) | [0]*EL DIABLO - BANDIT BOSS 21/506hp (6/9,6/10) | `tmove 0 3` — (0,5-1,5) 5D+3C +TURN +3cactus | +1 EXTRA TURN |
| 268 | 15 | `combat` | 203/300hp 42atk · [0]SNAP SHOT(T1 5/6), [1]TAKE COVER(T2 3/10), [2]QUICK DRAW(T2 7/10) | [0]*EL DIABLO - BANDIT BOSS 21/506hp (6/9,6/10) | `tmove 0 0` — (0,3-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 21 dmg; KO'd EL DIABLO - BANDIT BOSS; Cleared Lv 15 -> VICTORY! |

<details>
<summary>Board States & Raw JSON Replies by Turn (268 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=902p(0c)+9o 482ms
  r0:TXGSXGDT r1:DSCDXXCX r2:TDXCTSCX r3:DGGCXXSG r4:TDSXCSXX r5:CGDGGDTD r6:TTDXDSCC
#002 Lv01 T02 [combat] reply={"m":7} -> move 7 | tok=803p(384c)+5o 490ms
  r0:TXGSCDCG r1:DSCDXSXT r2:TDXCTGDC r3:DGGCXSCX r4:TDSXCSSG r5:CGDGGDTD r6:TTDXDSCC
#003 Lv01 T03 [combat] reply={"m":14} -> move 14 | tok=974p(384c)+5o 618ms
  r0:TCTCTTXG r1:DXGXXCCT r2:TSCXCXDC r3:DDXTTDCX r4:TDSSDDSG r5:CGDDTSTD r6:TTDCDDCC
#004 Lv01 T04 [combat] reply={"m":8} -> move 8 | tok=900p(384c)+5o 471ms
  r0:TCSXXCXG r1:DXTCTTCT r2:TSGXXCDC r3:DDCXCXCX r4:TDXTTDSG r5:CGSSDDTD r6:TTDCTSCC
#005 Lv01 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=803p(384c)+9o 688ms
  r0:TCSGDSTS r1:DXTTGXDX r2:TSGSGTCG r3:DDCDXSGT r4:TDXTGTDG r5:CGSSCCDD r6:TTDCDSCC
#006 Lv01 T05 [bounty_draft] reply={"p":2} -> pick 2 | tok=664p(384c)+5o 474ms
#007 Lv02 T01 [combat] reply={"m":1} -> move 1 | tok=927p(384c)+5o 502ms
  r0:XSSTXTCC r1:GTSDSSXX r2:TXXGTGCG r3:XGSGSTXG r4:CDGXGSXS r5:GSGCGDCT r6:CTXGXSGG
#008 Lv02 T02 [combat] reply={"m":0} -> move 0 | tok=978p(384c)+5o 482ms
  r0:GXXTXTXC r1:XSXDSSCX r2:GTDGTGTG r3:TGTGSTSG r4:CDGXGSDS r5:GSGCGDTT r6:CTXGXSGG
#009 Lv02 T03 [combat] reply={"m":10} -> move 10 | tok=891p(384c)+5o 514ms
  r0:DDGXXTXC r1:GSXXSSCX r2:STDDTGTG r3:TGTTSTSG r4:CDXDGSDS r5:GSGCGDTT r6:CTXGXSGG
#010 Lv02 T04 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=810p(384c)+9o 471ms
  r0:XDGCTXSC r1:GXDGSCCS r2:SSDXDTCX r3:TTGTSSTG r4:CGGXSGDG r5:GSXDGDTT r6:CTXCXSGG
#011 Lv02 T05 [combat] reply={"m":6} -> move 6 | tok=898p(384c)+5o 516ms
  r0:STDTTXSC r1:GDCCSCCS r2:SSGGDTCX r3:TTGTSSTG r4:CGDGSGDG r5:GSDDGDTT r6:CTGCXSGG
#012 Lv02 T06 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=807p(384c)+9o 499ms
  r0:XGDSCXSC r1:STSSXCCS r2:GDCCGTCX r3:SSGTCSTG r4:CGDCTGDG r5:GSDDGDTT r6:CTGCXSGG
#013 Lv02 T06 [bounty_draft] reply={"p":1} -> pick 1 | tok=653p(384c)+5o 479ms
#014 Lv03 T01 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=917p(384c)+9o 519ms
  r0:SXDCGTTX r1:TXCDGDTG r2:GSXDTTGC r3:DXTSCDSS r4:DTDTDDSG r5:XXGCSSDS r6:XCGXGTXT
#015 Lv03 T02 [combat] reply={"t":0,"m":13} -> tmove 0 13 | tok=924p(384c)+9o 514ms
  r0:SDDCGTTX r1:TXCDGDTG r2:GSSDTTGC r3:DSTSCDSS r4:DTDTDDSG r5:XXGCSSDS r6:XCGXGTXT
#016 Lv03 T03 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=894p(384c)+9o 471ms
  r0:SDDCDXSX r1:TXCDXXGG r2:GSSDTCXC r3:DSTSTSCS r4:DTDTCDTG r5:XXGCDTGD r6:XCGXGTXT
#017 Lv03 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=763p(384c)+9o 513ms
  r0:SSTDSDSX r1:TCGSSXGG r2:GXGXTCXC r3:DSTSTSCS r4:DTDTCDTG r5:XXGCDTGD r6:XCGXGTXT
#018 Lv03 T05 [combat] reply={"m":0} -> move 0 | tok=774p(384c)+5o 476ms
  r0:SSTDSGST r1:TCGSSDSS r2:GXGXTXGG r3:DSTSTSXS r4:DTDTCDTG r5:XXGCDTGD r6:XCGXGTXT
#019 Lv03 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=749p(384c)+9o 499ms
  r0:SSTDSXGD r1:TCGSDCST r2:GXGXTCGG r3:DSTSTDXS r4:DTDTCGDG r5:XXGCDXGD r6:XCGXGSXT
#020 Lv03 T07 [combat] reply={"m":0} -> move 0 | tok=778p(384c)+5o 471ms
  r0:GDGGSXGD r1:XXTDDCST r2:GCGSTCGG r3:DXGXTDXS r4:DSDSCGDG r5:XXGCDXGD r6:XCGXGSXT
#021 Lv03 T08 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=794p(384c)+9o 420ms
  r0:DGDCSXGD r1:DXTDDCST r2:GCGSTCGG r3:DXGXTDXS r4:DSDSCGDG r5:XXGCDXGD r6:XCGXGSXT
#022 Lv03 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=703p(384c)+9o 480ms
  r0:XDTCSXGD r1:SXGDDCST r2:DCTSTCGG r3:GXDXTDXS r4:DSTSCGDG r5:XXGCDXGD r6:XCDXGSXT
#023 Lv03 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=747p(384c)+9o 409ms
  r0:XDTCTGXD r1:SXGSDTCT r2:DCTSXXGD r3:GXDXTCST r4:DSTSTCGG r5:XXGCCXXS r6:XCDXGSXT
#024 Lv03 T11 [combat] reply={"m":1} -> move 1 | tok=808p(384c)+5o 572ms
  r0:XDTXXCXD r1:SXGCGGST r2:DCTXDTCD r3:GXDCXGGT r4:DSTGTDSG r5:XXGCGCGS r6:XCDXGSXT
#025 Lv03 T11 [bounty_draft] reply={"p":1} -> pick 1 | tok=662p(384c)+5o 442ms
#026 Lv04 T01 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=823p(384c)+9o 538ms
  r0:TSGGDGXX r1:TTCGDDST r2:SCCSSCCG r3:GSXSTGGX r4:SXDXTCTG r5:TGCCGDSG r6:TXGTDDXD
#027 Lv04 T02 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=798p(384c)+9o 546ms
  r0:TSGGDSXT r1:TTCGDGXT r2:SCCSSDSG r3:GSXSTGXG r4:SXDXTCTX r5:TGCCGDST r6:TXGTDDXD
#028 Lv04 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=814p(384c)+9o 483ms
  r0:TSSTDSCT r1:TSGGDGXT r2:STCTSDXG r3:GCCSTGSG r4:SSDSTCTX r5:TGCCGDST r6:TXGTDDXD
#029 Lv04 T04 [combat] reply={"m":4} -> move 4 | tok=890p(384c)+5o 498ms
  r0:TSDGGCCT r1:TSGTGSXT r2:STDSDDXG r3:GCSDXGSG r4:SSDTDCTX r5:TGCCGDST r6:TXGTDDXD
#030 Lv04 T05 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=886p(384c)+9o 507ms
  r0:TSGDSDCT r1:TSDGGCXT r2:STGTGSXG r3:GCSSXGSG r4:SSDTDCTX r5:TGCCGDST r6:TXGTDDXD
#031 Lv04 T06 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=874p(384c)+9o 499ms
  r0:TGTCGSTT r1:TSGDSDCT r2:SSDGGCXG r3:GTGTGSXG r4:SCDTXGSX r5:TGCCDCTT r6:TXGTGDSX
#032 Lv04 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=797p(384c)+9o 474ms
  r0:TGDTGSTT r1:TSTCGDGT r2:SSGDSCXG r3:GTDTGSTG r4:SCDTXGCS r5:TGCCDCTT r6:TXGTGDSX
#033 Lv04 T08 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=862p(384c)+9o 412ms
  r0:TTDGGSTT r1:TCDXXDGT r2:SSXXGCXG r3:GSGGSSTG r4:STDTXGCS r5:TGTTDCTT r6:TXGCGDSX
#034 Lv04 T09 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=877p(384c)+9o 488ms
  r0:XGCTGSTT r1:TTDGXDGT r2:TCDXGCXG r3:SSXXSSTG r4:GSGGXGCS r5:SGDTDCTT r6:TXGCGDSX
#035 Lv04 T10 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=830p(384c)+9o 523ms
  r0:CTTDDSTT r1:XGCXGDGT r2:TTCTXCXG r3:TCTGGSTG r4:SSGXSGCS r5:SSCTDCTT r6:TXGCGDSX
#036 Lv04 T11 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=863p(384c)+9o 470ms
  r0:TTGTDSTT r1:CTTDGDGT r2:XGCXXCXG r3:TCCGGSTG r4:SSGXSGCS r5:SSCTDCTT r6:TXGCGDSX
#037 Lv04 T12 [combat] reply={"m":2} -> move 2 | tok=851p(384c)+5o 449ms
  r0:TCTCCSTT r1:CTXXDSGT r2:XCXDGDCG r3:TCCGGSTG r4:SSGXSGCS r5:SSCTDCTT r6:TXGCGDSX
#038 Lv04 T13 [combat] reply={"m":1} -> move 1 | tok=817p(384c)+5o 452ms
  r0:DSTCCSTT r1:TCXXDSGT r2:XTSDGDCG r3:TCCGGSTG r4:SSGXSGCS r5:SSCTDCTT r6:TXGCGDSX
#039 Lv04 T13 [bounty_draft] reply={"p":0} -> pick 0 | tok=655p(384c)+5o 480ms
#040 Lv05 T01 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=844p(384c)+9o 521ms
  r0:XXTDCDDT r1:SCXTSDDG r2:XXCDGXSS r3:DSDTXTTG r4:DXXCDGXS r5:XTTXGTTC r6:GTSDGXDG
#041 Lv05 T02 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=854p(384c)+9o 479ms
  r0:CTTDCDDT r1:XSTTSDDG r2:STCDGXSS r3:XCCTXTTG r4:DSDCDGXS r5:DTTXGTTC r6:GTSDGXDG
#042 Lv05 T03 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=860p(384c)+9o 521ms
  r0:CCDDXDTT r1:XXSGTSDG r2:STCSGDSS r3:XSTXCXTG r4:DTCCXTXS r5:DSDDSDTC r6:GTSTGTDG
#043 Lv05 T04 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=799p(384c)+9o 480ms
  r0:CSCGSDDT r1:XXDTCTXT r2:STSDXGCG r3:XSCGTTDG r4:DTTSGGTS r5:DSDDSDDC r6:GTSTGTDG
#044 Lv05 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=776p(384c)+9o 503ms
  r0:CSCSXGDT r1:XXDGXSXT r2:STSTSCTG r3:XSCDCTTG r4:DTTSXGDS r5:DSDDSDXC r6:GTSTGTCG
#045 Lv05 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=760p(384c)+9o 483ms
  r0:CSCSXGDT r1:XXDGXSGX r2:STSTSCXG r3:XSCDCTXG r4:DTTSXGDS r5:DSDDSXSC r6:GTSTGTCG
#046 Lv05 T07 [combat] reply={"m":4} -> move 4 | tok=806p(384c)+5o 501ms
  r0:CXTCXGDT r1:XSCSXSTG r2:SXDGSCGX r3:XTSTCTDT r4:DSCDXGDS r5:STTSSXSC r6:GTSTGTCG
#047 Lv05 T08 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=775p(384c)+9o 500ms
  r0:TTSGSGDT r1:CTXDTSTG r2:XCTGXCGX r3:SSGCXTDT r4:XCCGCGDS r5:DTDTXXSC r6:GTCDGTCG
#048 Lv05 T09 [combat] reply={"m":0} -> move 0 | tok=778p(384c)+5o 490ms
  r0:TTGDXGDT r1:CSSGCSTG r2:XDXDDCGX r3:SCTGSTDT r4:XSGGSGDS r5:DTDTTXSC r6:GTCDGTCG
#049 Lv05 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=762p(384c)+9o 513ms
  r0:GTXGXGDT r1:CSSCCSTG r2:XDXSDCGX r3:SCTTSTDT r4:XSGCSGDS r5:DTTXTXSC r6:GTCGGTCG
#050 Lv05 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=730p(384c)+9o 495ms
  r0:GGCTDGDT r1:CTSGCSTG r2:XDXCDCGX r3:SCTTSTDT r4:XSGCSGDS r5:DTTXTXSC r6:GTCGGTCG
#051 Lv05 T12 [combat] reply={"m":6} -> move 6 | tok=838p(384c)+5o 495ms
  r0:SGCTTGTT r1:CTCSTCDT r2:XDSTDSTX r3:SCXGDSDT r4:XSGCSGDS r5:DTTXTXSC r6:GTCGGTCG
#052 Lv05 T13 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=810p(384c)+9o 493ms
  r0:SGCTTGTC r1:CTCSTCDC r2:XDSTDSXD r3:SCXGDSDS r4:XSGCSGDS r5:DTTXTXSC r6:GTCGGTCG
#053 Lv05 T14 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=777p(384c)+9o 503ms
  r0:SGCTTGGC r1:CTCSTCSC r2:XDSTDSXX r3:SCXGDSTS r4:XSGCSGTS r5:DTTXTXSC r6:GTCGGTCG
#054 Lv05 T15 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=804p(384c)+9o 475ms
  r0:SGCTSTSC r1:CTCGSCSC r2:XDSTDSXX r3:SCXGDSTS r4:XSGCSGTS r5:DTTXTXSC r6:GTCGGTCG
#055 Lv05 T16 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=838p(384c)+9o 529ms
  r0:SGCTSSGG r1:CTCGCCSC r2:XDSTDTSC r3:SCXGDTTS r4:XSGCSGTS r5:DTTXTXSC r6:GTCGGTCG
#056 Lv05 T17 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=857p(384c)+9o 465ms
  r0:STGTSDGG r1:CGTXGDGC r2:XTCGDTSC r3:SDSTDTTS r4:XCXGSGTS r5:DSGCXXSC r6:GTCGGTCG
#057 Lv05 T18 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=909p(384c)+9o 519ms
  r0:STGTSDGT r1:CGTXGDGC r2:XTCGDTST r3:SDSTDTTD r4:XCXGSGTC r5:DSGCXXCD r6:GTCGGTGG
#058 Lv05 T19 [combat] reply={"m":2} -> move 2 | tok=987p(384c)+5o 476ms
  r0:SGCSGDGT r1:CCSTSSGC r2:XTCDSTST r3:SDSTDTTD r4:XCXGSGTC r5:DSGCXXCD r6:GTCGGTGG
#059 Lv05 T20 [combat] reply={"m":0} -> move 0 | tok=905p(384c)+5o 516ms
  r0:CTCGCTGT r1:SGGTGDGC r2:XTSDSTST r3:SDSTDTTD r4:XCXGSGTC r5:DSGCXXCD r6:GTCGGTGG
#060 Lv05 T21 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=908p(384c)+9o 507ms
  r0:CSDSTTGT r1:STCTCDGC r2:XTSDSTST r3:SDSTDTTD r4:XCXGSGTC r5:DSGCXXCD r6:GTCGGTGG
#061 Lv05 T21 [power_draft] reply={"p":1} -> pick 1 | tok=693p(384c)+5o 475ms
#062 Lv06 T01 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=1101p(384c)+9o 523ms
  r0:CXSCGCCX r1:DXDXSDST r2:SDDCXGXT r3:TXSCDXCX r4:XSDSSGXG r5:TTSDTCXD r6:CCTTDXDX
#063 Lv06 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=938p(384c)+9o 587ms
  r0:CXSCGSCD r1:DXDXSCGX r2:SDDCXDTT r3:TXSCDGCT r4:XSDSSGSG r5:TTSDTCCD r6:CCTTDXDX
#064 Lv06 T03 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=887p(384c)+9o 479ms
  r0:CSCDXSCD r1:DDSTDCGX r2:SGSTGDTT r3:TGDSSGCT r4:XSTGDGSG r5:TTSDTCCD r6:CCTTDXDX
#065 Lv06 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=787p(384c)+9o 478ms
  r0:TXCGTSCD r1:CSSXGCGX r2:DTDGSDTT r3:SDSXCGCT r4:TGGTXGSG r5:XSCSDCCD r6:CCDTSXDX
#066 Lv06 T05 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=867p(384c)+9o 520ms
  r0:CTDTCSCD r1:XDDCTCGX r2:CCSCGDTT r3:STSXCGCT r4:TGGTXGSG r5:XSCSDCCD r6:CCDTSXDX
#067 Lv06 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=796p(384c)+9o 469ms
  r0:XGSTGDXD r1:CTDCTXTD r2:XDDCTSTX r3:CCSXDCCT r4:STSTXTSG r5:TGGSDSCD r6:XSDTSXDX
#068 Lv06 T07 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=822p(384c)+9o 430ms
  r0:XGSGCDGD r1:CTDCCXGD r2:XDDCSSCX r3:CCSXDCXC r4:STSTXTSG r5:TGGSDSCD r6:XSDTSXDX
#069 Lv06 T08 [combat] reply={"m":8} -> move 8 | tok=909p(384c)+5o 466ms
  r0:TSXDXSGD r1:XCCGSXGD r2:CGCXCSCX r3:XTGDSCXC r4:CDDGDTSG r5:SCDCDSCD r6:XSSTSXDX
#070 Lv06 T09 [combat] reply={"m":2} -> move 2 | tok=898p(384c)+5o 413ms
  r0:TGSTTSGD r1:TXGDXXGD r2:XSXGSSCX r3:XGCXCCXC r4:CTGGSTSG r5:SCDCDSCD r6:XSSTSXDX
#071 Lv06 T10 [combat] reply={"m":5} -> move 5 | tok=1016p(384c)+5o 508ms
  r0:TGSTDTSS r1:TXGDTSGD r2:XSXGXXGD r3:XGCXSSXX r4:CTGGSTSG r5:SCDCDSCD r6:XSSTSXDX
#072 Lv06 T11 [combat] reply={"m":14} -> move 14 | tok=1035p(384c)+5o 486ms
  r0:TGGSXGSS r1:TXSTDTGD r2:XSGDTSGD r3:XGCGSSXX r4:CTGGSTSG r5:SCDCDSCD r6:XSSTSXDX
#073 Lv06 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=985p(384c)+9o 490ms
  r0:TGGTXDSS r1:TXSSTDSD r2:XSGTXXGD r3:XGCGTGGX r4:CTGGSTXG r5:SCDCDTCD r6:XSSTSXDX
#074 Lv06 T13 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=920p(384c)+9o 498ms
  r0:TGSDXDSS r1:TXDTTDSD r2:STSSXXGD r3:TSGTTGGX r4:CTCGSTXG r5:SCDCDTCD r6:XSSTSXDX
#075 Lv06 T13 [bounty_draft] reply={"p":1} -> pick 1 | tok=687p(384c)+5o 620ms
#076 Lv07 T01 [combat] reply={"m":10} -> move 10 | tok=958p(384c)+5o 477ms
  r0:XCXDCTGD r1:TDDXCSGT r2:DSXDXCCX r3:TTCSSTXT r4:SGXXSGGS r5:GSTGGXSC r6:CCGTTGXX
#077 Lv07 T02 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=905p(384c)+9o 515ms
  r0:SSTGDSDC r1:TCSXCDGD r2:DSXXCTGT r3:TTCDXSCX r4:SGXSSCXT r5:GSTXSTGS r6:CCGTTGSC
#078 Lv07 T03 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=948p(384c)+9o 465ms
  r0:SSXDSCSC r1:TCCXXCDC r2:DSSXDXGT r3:TTCCGSGX r4:SGDGCTXT r5:GSTGSTGS r6:CCGTTGSC
#079 Lv07 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=846p(384c)+9o 509ms
  r0:SSDDSCSC r1:TSCGXCDC r2:DCDTDXGT r3:TTXDCSGX r4:SGDXCTXT r5:GSTXSTGS r6:CCGTTGSC
#080 Lv07 T05 [combat] reply={"m":3} -> move 3 | tok=887p(384c)+5o 473ms
  r0:TSXSXDXC r1:SXTGSCDC r2:TCXDXCGT r3:DCDTDXGX r4:GXTGCSXT r5:GCCDCTGS r6:CCGTSGSC
#081 Lv07 T06 [combat] reply={"m":0} -> move 0 | tok=960p(384c)+5o 506ms
  r0:TSDSXGXX r1:STGGSDCC r2:TCGDXCDC r3:DCDTDCST r4:GXTGCSXT r5:GCCDCTDS r6:CCGTSGSC
#082 Lv07 T07 [combat] reply={"m":1} -> move 1 | tok=973p(384c)+5o 495ms
  r0:TSXGDTTG r1:STDSGDCG r2:TCGGSCDX r3:DCGTXCST r4:GXTGCSXT r5:GCCDCTDS r6:CCGTSGSC
#083 Lv07 T08 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=848p(384c)+9o 530ms
  r0:TDGCDTTG r1:TSXGSDCG r2:STDXSCDX r3:TCGTXCST r4:DCGGCSXT r5:GXTDCTDS r6:GCGTSGSC
#084 Lv07 T09 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=833p(384c)+9o 472ms
  r0:SDGCDTTG r1:GSXGSDCG r2:TSDXSCDX r3:XCGTXCST r4:DCGGCSXT r5:GXTDCTDS r6:GCGTSGSC
#085 Lv07 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=788p(384c)+9o 512ms
  r0:SDXCDCTG r1:GSTGSGCG r2:TSCXSDDX r3:XCGTXTST r4:DCXGSDXT r5:GXDDCTDS r6:GCTTSGSC
#086 Lv07 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=819p(384c)+9o 487ms
  r0:DTXCDCTG r1:GSTGSGCG r2:TXCXSDDX r3:XGGTXTST r4:DGXGSDXT r5:GSDDCTDS r6:GXTTSGSC
#087 Lv07 T11 [bounty_draft] reply={"p":1} -> pick 1 | tok=678p(384c)+5o 676ms
#088 Lv08 T01 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=914p(384c)+9o 526ms
  r0:SSXDGCCX r1:TGGTSXTX r2:CXCCTSSG r3:XGCCSXXS r4:GGDXGXXG r5:CTTDSCDT r6:TSGSXXDS
#089 Lv08 T02 [combat] reply={"m":0} -> move 0 | tok=905p(384c)+5o 492ms
  r0:CTDDGGCX r1:SSXTSSTX r2:TGGCTDSG r3:CXCCSCXS r4:XGCXGSXG r5:GGDDSCDT r6:CSGSXXDS
#090 Lv08 T03 [combat] reply={"m":9} -> move 9 | tok=954p(384c)+5o 500ms
  r0:CTCSSXGX r1:SSXTSSCX r2:TGGCGDTG r3:CXCCSCXS r4:XGCXGSXG r5:GGDDSCDT r6:CSGSXXDS
#091 Lv08 T04 [combat] reply={"m":2} -> move 2 | tok=912p(384c)+5o 582ms
  r0:CTCSCCTG r1:SSXTDSCX r2:TGGCXDTG r3:CXCCSCXS r4:XGCXSGXG r5:GGDDGCDT r6:CSGSXXDS
#092 Lv08 T05 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=843p(384c)+9o 514ms
  r0:CGSXCCTG r1:SSCSCSCX r2:TSXTDDTG r3:CTGCXSXS r4:XSCXSGXG r5:GXDDGCDT r6:CSGSXXDS
#093 Lv08 T06 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=822p(384c)+9o 507ms
  r0:CTXSCCTG r1:CGCXCSCX r2:TSXTDDTG r3:CTGCXSXS r4:XSCXSGXG r5:GXDDGCDT r6:CSGSXXDS
#094 Lv08 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=802p(384c)+9o 511ms
  r0:CTCSDCTG r1:CGTSCSCX r2:TSGTDDTG r3:CTGGXSXS r4:XSDXSGXG r5:GXDDGCDT r6:CSGSXXDS
#095 Lv08 T08 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=904p(384c)+9o 552ms
  r0:CTGCDCTG r1:CTCSCSCX r2:SXTSDDTG r3:CXSTXSXS r4:XCDGSGXG r5:GSSXGCDT r6:CXDDXXDS
#096 Lv08 T09 [combat] reply={"m":3} -> move 3 | tok=934p(384c)+5o 508ms
  r0:CXSDDSGG r1:CSGXCXGX r2:SCTTGCCG r3:CTSXDSXS r4:CTDTXSXG r5:GSSGSGDT r6:CXDDGCDS
#097 Lv08 T10 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=921p(384c)+9o 504ms
  r0:SXSDDSGG r1:DSGXCXGX r2:DSTTGCCG r3:GTSXDSXS r4:CTDTXSXG r5:GSSGSGDT r6:CXDDGCDS
#098 Lv08 T11 [combat] reply={"m":12} -> move 12 | tok=936p(384c)+5o 480ms
  r0:SXSXTTCX r1:DSGDSDDG r2:DSTXCSTX r3:GTSTDTTS r4:CTDTDTGG r5:GSSGSGDT r6:CXDDGCDS
#099 Lv08 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=848p(384c)+9o 511ms
  r0:SXGCSDSX r1:DXSXGTCG r2:DSGCTDDX r3:GSTXDSTS r4:CTSTSTGG r5:GTDTGGDT r6:CXDDGCDS
#100 Lv08 T13 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=837p(384c)+9o 498ms
  r0:SXDXSDSX r1:DTGCGTCG r2:DGGCTDDX r3:GSTXDSTS r4:CTSTSTGG r5:GTDTGGDT r6:CXDDGCDS
#101 Lv08 T14 [combat] reply={"m":4} -> move 4 | tok=882p(384c)+5o 509ms
  r0:SXDCGTXX r1:DTGTSDSG r2:DGGTGTCX r3:GSXXTSTS r4:CTSCSTGG r5:GTDCGGDT r6:CXDDGCDS
#102 Lv08 T15 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=883p(384c)+9o 585ms
  r0:SXGTDSXX r1:DTXDSTSG r2:DXGCGDCX r3:GSGXSSTS r4:CTDSSTGG r5:GTDTGGDT r6:CXGDGCDS
#103 Lv08 T16 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=881p(384c)+9o 497ms
  r0:SXSSXSXX r1:DCTTDTSG r2:DCSDSDCX r3:GSTCGSTS r4:CTGXSTGG r5:GTTSSGDT r6:CXGTGCDS
#104 Lv08 T17 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=934p(384c)+9o 506ms
  r0:SXSSCSXX r1:DCTTSTSG r2:DCSDSDCX r3:GSTCGGTS r4:CTGXXTGG r5:GTTSDGDT r6:CXGTGCDS
#105 Lv08 T18 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=914p(384c)+9o 503ms
  r0:SXSDDCXX r1:DCTTDTSG r2:DCSDSDCX r3:GSTCGGTS r4:CTGXXTGG r5:GTTSDGDT r6:CXGTGCDS
#106 Lv08 T19 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=850p(384c)+9o 470ms
  r0:SXSCTSTG r1:DCSDXCXX r2:DCTTXTSG r3:GSTCGDCX r4:CTGXXTTS r5:GTTSDGDT r6:CXGTGCDS
#107 Lv08 T20 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=910p(384c)+9o 509ms
  r0:SXCCTSTG r1:DCGDXCXX r2:DCCTXTSG r3:GSGCGDCX r4:CGSXXTTS r5:GTSSDGDT r6:CXGTGCDS
#108 Lv08 T20 [bounty_draft] reply={"p":2} -> pick 2 | tok=686p(384c)+5o 502ms
#109 Lv09 T01 [combat] reply={"m":8} -> move 8 | tok=930p(384c)+5o 490ms
  r0:TSGTCXTG r1:SGGXDSDX r2:SDXGCTSX r3:DGDXDCTG r4:DCXSTXCC r5:SCTXDDGS r6:GSCXCXST
#110 Lv09 T02 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=917p(384c)+9o 510ms
  r0:TGCXCXTG r1:SSGDDSDX r2:SDXDCTSX r3:DGDGDCTG r4:DCSTTXCC r5:SCTXDDGS r6:GSCGCXST
#111 Lv09 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=843p(384c)+9o 478ms
  r0:TGXDXXSC r1:SSCCGDCG r2:SDGSXSDX r3:DGXDDSTX r4:DCSGTXSG r5:SCTXDDGS r6:GSCGDXST
#112 Lv09 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=844p(384c)+9o 517ms
  r0:GGDSCTSC r1:GSCCGDCG r2:DSGSXSDX r3:TGXDDSTX r4:SCSGTXSG r5:SCTXDDGS r6:GSCGDXST
#113 Lv09 T05 [combat] reply={"m":9} -> move 9 | tok=899p(384c)+5o 492ms
  r0:GGDSXXSC r1:GSCCDSCG r2:DSGSTSDX r3:TGXDCTTX r4:SCSGGDSG r5:SCTXDSGS r6:GSCGTSST
#114 Lv09 T06 [combat] reply={"m":2} -> move 2 | tok=994p(384c)+5o 891ms
  r0:SXCGXXSC r1:GCTSDSCG r2:GDDCTSDX r3:DGCSCTTX r4:TXGDGDSG r5:SSTGDSGS r6:GGSGTSST
#115 Lv09 T07 [combat] reply={"m":0} -> move 0 | tok=911p(384c)+5o 477ms
  r0:SXCTXCDC r1:GCCGCSSG r2:GDTSTDCX r3:DGDSDCDX r4:TXGDGXDG r5:SSTGDCGS r6:GGSGTXST
#116 Lv09 T08 [combat] reply={"m":2} -> move 2 | tok=998p(384c)+5o 409ms
  r0:SGSGTTDC r1:GXCCGCSG r2:GDTDCSCX r3:DGDSXCDX r4:TXGTGXDG r5:SSTSTCGS r6:GGSSTXST
#117 Lv09 T09 [combat] reply={"m":11} -> move 11 | tok=913p(384c)+5o 520ms
  r0:SGDTXTDC r1:GXSGTTSG r2:GDTDGSCX r3:DGDSXCDX r4:TXGTGXDG r5:SSTSTCGS r6:GGSSTXST
#118 Lv09 T10 [combat] reply={"m":2} -> move 2 | tok=922p(384c)+5o 480ms
  r0:GGCCXCDC r1:SGDTXTSG r2:GXSGGSCX r3:GDTDXCDX r4:DGDSGXDG r5:TXGTTCGS r6:GGTSTXST
#119 Lv09 T11 [combat] reply={"m":5} -> move 5 | tok=853p(384c)+5o 498ms
  r0:SGCCXCDC r1:XSDTXTSG r2:GXSGGSCX r3:SDTDXCDX r4:DGDSGXDG r5:TXGTTCGS r6:GGTSTXST
#120 Lv09 T12 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=799p(384c)+9o 503ms
  r0:DTTGGCDC r1:SGDXGTSG r2:XSCTDSCX r3:GXDGTCDX r4:SDSDTXDG r5:DGTSXCGS r6:TXDSTXST
#121 Lv09 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=809p(384c)+9o 487ms
  r0:DTTDGGDC r1:SGDXTTSG r2:XSCDXGCX r3:GXDGSCDX r4:SDSDGTDG r5:DGTSCSGS r6:TXDSTCST
#122 Lv09 T14 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=802p(384c)+9o 486ms
  r0:DTTCXGDC r1:SGTSGTSG r2:XSCDTGCX r3:GXDGSCDX r4:SDSDGTDG r5:DGTSCSGS r6:TXDSTCST
#123 Lv09 T14 [bounty_draft] reply={"p":1} -> pick 1 | tok=680p(384c)+5o 394ms
#124 Lv10 T01 [combat] reply={"m":6} -> move 6 | tok=994p(384c)+5o 506ms
  r0:TTDSGTCX r1:XGCSXGDT r2:DSXCGTCX r3:CTCDGGDC r4:STGCCTCC r5:SDXCXDDG r6:GCTXSSGD
#125 Lv10 T02 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=872p(384c)+9o 524ms
  r0:TTSDXCCX r1:XGDDXTDT r2:DSCTGGCX r3:CTDCGTDC r4:STGSCTCC r5:SDXSXDDG r6:GCTXSSGD
#126 Lv10 T03 [combat] reply={"m":0} -> move 0 | tok=943p(384c)+5o 471ms
  r0:TTDGGSTX r1:XTDCCGDT r2:DGCTXTCX r3:CTCDGSDC r4:STDTCTCC r5:SDGCXTDG r6:GCTSCDGD
#127 Lv10 T04 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=950p(384c)+9o 506ms
  r0:TTDXCTTS r1:XTDCCDTX r2:DGCTXSDT r3:CTCDGTCX r4:STDTTSDC r5:SDGCXTDG r6:GCTSCDGD
#128 Lv10 T05 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=928p(384c)+9o 500ms
  r0:DSTCSTTS r1:TDGGCDTX r2:XGTCCSDT r3:CTDDGTCX r4:SGXTTSDC r5:SDGCXTDG r6:GCTSCDGD
#129 Lv10 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=807p(384c)+9o 487ms
  r0:DSTSXGXS r1:TDGTSDTS r2:XGTDGTTX r3:CTDCCDDT r4:SGXDGSCX r5:SDGCXSDC r6:GCTSCTGG
#130 Lv10 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=842p(384c)+9o 535ms
  r0:DTCTDGXS r1:TSGDTDTS r2:XDSGXTTX r3:CGXTGDDT r4:STXDCSCX r5:SDGCXSDC r6:GCTSCTGG
#131 Lv10 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=800p(384c)+9o 1461ms
  r0:DTCCGDGS r1:TSGCTDXS r2:XDSGXGTT r3:CGXTGDDT r4:STXDCSCX r5:SDGCXSDC r6:GCTSCTGG
#132 Lv10 T09 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=805p(384c)+9o 513ms
  r0:DTCXDSGC r1:TSGCTCGS r2:XDSCGXXS r3:CGXTXSDT r4:STXDCTCX r5:SDGCXXDC r6:GCTSCTGG
#133 Lv10 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=793p(384c)+9o 471ms
  r0:DTXTXTSC r1:TSGCDSGS r2:XDSGTCGS r3:CGXTGSDT r4:STXDCTCX r5:SDGCXXDC r6:GCTSCTGG
#134 Lv10 T11 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=835p(384c)+9o 534ms
  r0:DTXTSTCS r1:TSGCTSGD r2:XDSGCCGG r3:CGXTXSDT r4:STXDDTCX r5:SDGXTXDC r6:GCTSGTGG
#135 Lv10 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=771p(384c)+9o 480ms
  r0:DTGTSGSC r1:TSCCTTCS r2:XDXGCSGD r3:CGXTXCGG r4:STGDDSDT r5:SDSGTTCX r6:GCTSTXDC
#136 Lv10 T13 [combat] reply={"m":1} -> move 1 | tok=871p(384c)+5o 491ms
  r0:DTGXDCXC r1:TSCCSCSS r2:XDXGCSDD r3:CGXTXCSG r4:STGDDSDT r5:SDSGTTCX r6:GCTSTXDC
#137 Lv10 T14 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=913p(384c)+9o 527ms
  r0:DTXGXSXC r1:TSGXDCSS r2:XDXGSSDD r3:CGXTXCSG r4:STGDDSDT r5:SDSGTTCX r6:GCTSTXDC
#138 Lv10 T15 [combat] reply={"m":8} -> move 8 | tok=860p(384c)+5o 473ms
  r0:DTGTXSXC r1:TSDTDCSS r2:XDXGSSDD r3:CGCTXCSG r4:STGDDSDT r5:SDSGTTCX r6:GCTSTXDC
#139 Lv10 T16 [combat] reply={"m":1} -> move 1 | tok=882p(384c)+5o 481ms
  r0:DDCCXSGC r1:TTCSDGTC r2:XSGDCCXD r3:CDDSTDDG r4:SGCDDCST r5:SDSCXCCX r6:GCTSTXDC
#140 Lv10 T17 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=809p(384c)+9o 500ms
  r0:DDCCTTGC r1:TTCSDCTC r2:XSGDCCXD r3:CDDSTSDG r4:SGCDDGST r5:SDSCXDCX r6:GCTSTXDC
#141 Lv10 T18 [combat] reply={"m":4} -> move 4 | tok=813p(384c)+5o 620ms
  r0:DDCCTTDC r1:TTCSDCGC r2:XSGDCSXD r3:CDDSTSDG r4:SGCDDGST r5:SDSCXDCX r6:GCTSTXDC
#142 Lv10 T19 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=789p(384c)+9o 570ms
  r0:DDCDTTDC r1:TTCDDCGC r2:XSGTCXXD r3:CDSCTTDG r4:SGCSDCGT r5:SDSCXDCX r6:GCTSTXDC
#143 Lv10 T20 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=866p(384c)+9o 417ms
  r0:DDCCTDGC r1:TTDGTTDC r2:XSGCDCGD r3:CDCDTTDG r4:SGCDDCGT r5:SDGTXDCX r6:GCTSTXDC
#144 Lv10 T21 [combat] reply={"m":7} -> move 7 | tok=983p(384c)+5o 489ms
  r0:DDTXXGSC r1:TDCTTDGC r2:XTDCTTCD r3:DSGGDCCD r4:SGCDTTGT r5:SDGTXCCX r6:GCTSTXDC
#145 Lv10 T22 [combat] reply={"m":1} -> move 1 | tok=945p(384c)+5o 477ms
  r0:SCDDSTSC r1:TGTTXGGC r2:XGCXTDCD r3:DTDCDCCD r4:SSCDTTGT r5:SDGTXCCX r6:GCTSTXDC
#146 Lv10 T23 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=901p(384c)+9o 517ms
  r0:SCSCDTSC r1:TGDDXGGC r2:XGCXXDCD r3:DTDCDCCD r4:SSCDTTGT r5:SDGXXCCX r6:GCTSDXDC
#147 Lv10 T24 [combat] reply={"m":3} -> move 3 | tok=914p(384c)+5o 477ms
  r0:SCSXDTCC r1:TGDDSGCC r2:XGCCDTSD r3:DTDDXGDD r4:SSCCDGST r5:SDGDTTGX r6:GCTSDCDC
#148 Lv10 T24 [power_draft] reply={"p":1,"r":0} -> pick 1 0 | tok=716p(384c)+9o 423ms
#149 Lv11 T01 [combat] reply={"m":9} -> move 9 | tok=982p(384c)+5o 590ms
  r0:STDXTXTC r1:GXSCDGTG r2:TSTDXGSC r3:GTSCDTTX r4:TTGGSCCS r5:CCTGCDDG r6:STSSCGXX
#150 Lv11 T02 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=983p(384c)+9o 509ms
  r0:XSSDTXTC r1:SSDXDGTG r2:GCSCXGSC r3:TDTDDTTX r4:GDSCSCCS r5:TTGGCDDG r6:CXCGCGXX
#151 Lv11 T03 [combat] reply={"m":9} -> move 9 | tok=985p(384c)+5o 462ms
  r0:XSSDCGTC r1:SSDXSXDG r2:GCSCDGSC r3:TDTDTGSX r4:GDSSDTTS r5:TTGGXDDG r6:CXCGDGXX
#152 Lv11 T04 [combat] reply={"m":4,"t":1} -> tmove 1 4 | tok=1069p(384c)+9o 501ms
  r0:XSSDTXSS r1:SSDSCDTG r2:GCSCDXXC r3:TDTDTGTX r4:GDSSDTDT r5:TTGGXDDG r6:CXCGDGXX
#153 Lv11 T05 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=941p(384c)+9o 510ms
  r0:SGGTSXSS r1:CTGTTDTG r2:GSSDCXXC r3:TCXCTGTX r4:GDSSDTDT r5:TTGGXDDG r6:CXCGDGXX
#154 Lv11 T06 [combat] reply={"m":2} -> move 2 | tok=946p(384c)+5o 502ms
  r0:SGCCGDTG r1:CGGTSXSS r2:GSSDCDTG r3:TCXCTGTC r4:GDSSDTDT r5:TTGGXDDG r6:CXCGDGXX
#155 Lv11 T07 [combat] reply={"m":1} -> move 1 | tok=907p(384c)+5o 508ms
  r0:SGCCGCTS r1:CGGTXDCS r2:GSSDCDDX r3:TCXCTGXC r4:GDSSDTDT r5:TTGGXDDG r6:CXCGDGXX
#156 Lv11 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=922p(384c)+9o 471ms
  r0:STSCGCTS r1:TXXTXDCS r2:CGCDCDDX r3:TCXCTGXC r4:GDSSDTDT r5:TTGGXDDG r6:CXCGDGXX
#157 Lv11 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=963p(384c)+9o 524ms
  r0:SXTGGCTS r1:TTDCTDCS r2:CGCDCDDX r3:TCXCTGXC r4:GDSSDTDT r5:TTGGXDDG r6:CXCGDGXX
#158 Lv11 T10 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=948p(384c)+9o 496ms
  r0:SSXGGCTS r1:GXDCTDCS r2:CGCDCDDX r3:TCXCTGXC r4:GDSSDTDT r5:TTGGXDDG r6:CXCGDGXX
#159 Lv11 T11 [combat] reply={"m":3} -> move 3 | tok=976p(384c)+5o 502ms
  r0:SSXGGDXT r1:GXDCTCCS r2:CGCDCDXS r3:TCXCTDTX r4:GDSSDGCC r5:TTGGXDXG r6:CXCGDGXX
#160 Lv11 T12 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=955p(384c)+9o 466ms
  r0:SSXXSGGT r1:GXDGGTXS r2:CGCDTGXS r3:TCXCTCTX r4:GDSSDGCC r5:TTGGXDXG r6:CXCGDGXX
#161 Lv11 T13 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=903p(384c)+9o 498ms
  r0:XGDXSGDT r1:SSXGGTCS r2:GXDDTGXS r3:TGXCTCGT r4:GDSSDGCC r5:TTGGXDXG r6:CXCGDGXX
#162 Lv11 T13 [bounty_draft] reply={"p":2} -> pick 2 | tok=707p(384c)+5o 490ms
#163 Lv12 T01 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=866p(384c)+9o 509ms
  r0:CDGCXSGD r1:SGGCSDTC r2:SXXSXCXC r3:TDXGSDGX r4:CCDSGSCG r5:STGDXTSC r6:DXTTDCST
#164 Lv12 T02 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=862p(384c)+9o 496ms
  r0:CXXGSSGD r1:SXTXDDTC r2:SDCCTCXC r3:TGSCXDGX r4:CDXGGSCG r5:SCDSXTSC r6:DXGDDCST
#165 Lv12 T03 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=825p(384c)+9o 498ms
  r0:CGCXXSGD r1:SXDXSDTC r2:SDTGDCXC r3:TGCCTDGX r4:CDSCXSCG r5:SCXGGTSC r6:DXGSXCST
#166 Lv12 T04 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=873p(384c)+9o 632ms
  r0:SDGCDSGD r1:CCSTXDTC r2:SGDGSCXC r3:SDDXDDGX r4:TGTGTSCG r5:SDSCXTSC r6:DXXSXCST
#167 Lv12 T05 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=824p(384c)+9o 476ms
  r0:SSCCXTGD r1:CDGTDSTC r2:SCSCXDXC r3:SGGTSCGX r4:TDDXTSCG r5:SGTGXTSC r6:DDSCSCST
#168 Lv12 T06 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=947p(384c)+9o 505ms
  r0:SSCCTTDD r1:CDGTXTTC r2:SCSCXSTC r3:SGGTSCGX r4:TDDXTCTG r5:SGTGXTXC r6:DDSCSCGT
#169 Lv12 T07 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=882p(384c)+9o 482ms
  r0:SSCXGCSD r1:CDGCXTDC r2:SCSCXSTC r3:SGGTSCGX r4:TDDXTCTG r5:SGTGXTXC r6:DDSCSCGT
#170 Lv12 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=852p(384c)+9o 474ms
  r0:SSGTTCSD r1:CDGSDTDC r2:SCSCGSTC r3:SGGTSCGX r4:TDDXTCTG r5:SGTGXTXC r6:DDSCSCGT
#171 Lv12 T09 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=837p(384c)+9o 504ms
  r0:DGSTTCSD r1:XSGSDTDC r2:CDGCGSTC r3:CCSTSCGX r4:TDDXTCTG r5:SGTGXTXC r6:DDSCSCGT
#172 Lv12 T10 [combat] reply={"m":2} -> move 2 | tok=860p(384c)+5o 487ms
  r0:DGGXTCSD r1:XGGTDTDC r2:CDCCGSTC r3:CCSTSCGX r4:TDDXTCTG r5:SGTGXTXC r6:DDSCSCGT
#173 Lv12 T11 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=834p(384c)+9o 482ms
  r0:GSXSTCSD r1:DGXXDTDC r2:XGTTGSTC r3:CDSTSCGX r4:TDDXTCTG r5:SGTGXTXC r6:DDSCSCGT
#174 Lv12 T12 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=854p(384c)+9o 518ms
  r0:GCGDXCSD r1:DSDSTTDC r2:XGXSDSTC r3:CGXTGCGX r4:TDTSXCTG r5:SGTXXTXC r6:DDSCSCGT
#175 Lv12 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=932p(384c)+9o 477ms
  r0:GCXSDTXD r1:DSGTTSXC r2:XGDDSSDC r3:CGXSXDSX r4:TDXSDCTG r5:SGTTGTTC r6:DDTCXCGT
#176 Lv12 T14 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=905p(384c)+9o 511ms
  r0:GXXSGTXD r1:DXSTGSXC r2:XSDCDSDC r3:CCXSXDSX r4:TDXTDCTG r5:SGTTGTTC r6:DDTCXCGT
#177 Lv12 T14 [bounty_draft] reply={"p":1} -> pick 1 | tok=708p(384c)+5o 528ms
#178 Lv13 T01 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=1047p(384c)+9o 484ms
  r0:CDTXTSXD r1:GXSTGTXS r2:GGSSTDCG r3:CSXXSDDX r4:TSCCSTSC r5:GTXGDCTX r6:TSDTGGCX
#179 Lv13 T02 [combat] reply={"m":6} -> move 6 | tok=1044p(384c)+5o 477ms
  r0:CDTXTGGT r1:GXSTXSXG r2:GGSTCTXX r3:CSXXTDCS r4:TSCCGTSS r5:GTXGDCTG r6:TSDTGGCC
#180 Lv13 T03 [combat] reply={"m":3} -> move 3 | tok=1062p(384c)+5o 489ms
  r0:CGSCCGGT r1:GGSSDSXG r2:GDDCTTXX r3:CGGTCDCS r4:TSCCGTSS r5:GTXGDCTG r6:TSDTGGCC
#181 Lv13 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=1041p(384c)+9o 476ms
  r0:CGSCCGGT r1:GDSSDSXG r2:DGDCTTXX r3:CGGTCDCS r4:TSCCGTSS r5:GTXGDCTG r6:TSDTGGCC
#182 Lv13 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=1009p(384c)+9o 402ms
  r0:CTSCCGGT r1:DXSSDSXG r2:DSDCTTXX r3:CGGTCDCS r4:TSCCGTSS r5:GTXGDCTG r6:TSDTGGCC
#183 Lv13 T06 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=993p(384c)+9o 502ms
  r0:CGSTCGGT r1:DGXXCDXG r2:DSXCTTXX r3:CXDDTDCS r4:TCCXGTSS r5:GGXGDCTG r6:TSDTGGCC
#184 Lv13 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=1068p(384c)+9o 497ms
  r0:CGTTCSGT r1:DGDXCXXG r2:DSTCTTXX r3:CDTDDGCS r4:TCCXGDSS r5:GGXGDCTG r6:TSDTGGCC
#185 Lv13 T08 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=1000p(384c)+9o 625ms
  r0:SGTTCDSD r1:TGDXCSGT r2:XSTCTTXG r3:CCTDDGCS r4:TCCXGDSS r5:GGXGDCTG r6:TSDTGGCC
#186 Lv13 T09 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=951p(384c)+9o 458ms
  r0:SGTTSCTT r1:TGDXGXTS r2:XSTCXDSD r3:CCTDSDGT r4:TCCXSSXG r5:GGXGTDCS r6:TSDTGTTG
#187 Lv13 T10 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=1025p(384c)+9o 520ms
  r0:SGTSTGDT r1:TGDTSCTS r2:XSTXGXTD r3:CCTCXDST r4:TCCDSDGG r5:GGXXSSXS r6:TSDGGDCG
#188 Lv13 T11 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=981p(384c)+9o 527ms
  r0:SGTSXCDT r1:TGDTTSDS r2:XSTXSXTD r3:CCTCGCTT r4:TCCDXGSG r5:GGXXSCGX r6:TSDGGXCG
#189 Lv13 T12 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=976p(384c)+9o 442ms
  r0:GTCCXCDT r1:SGTSTSDS r2:TGDTSXTD r3:XSTXGCTT r4:TCTDXGSG r5:GGXXSCGX r6:TSDGGXCG
#190 Lv13 T13 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=996p(384c)+9o 509ms
  r0:GTGCXCDT r1:SGSSTSDS r2:TGTDSXTD r3:XSDXGCTT r4:TCCDXGSG r5:GGXXSCGX r6:TSDGGXCG
#191 Lv13 T14 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=922p(384c)+9o 829ms
  r0:GTTSGTDT r1:SGGCXCDS r2:TGTDTXTD r3:XSDXGCTT r4:TCCDXGSG r5:GGXXSCGX r6:TSDGGXCG
#192 Lv13 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=961p(384c)+9o 459ms
  r0:GTXXGTDT r1:SXTTXCDS r2:TTSGTXTD r3:XGTCGCTT r4:TSDCSGSG r5:GGXTSCGX r6:TSDGGXCG
#193 Lv13 T16 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=964p(384c)+9o 498ms
  r0:GGXDTCDT r1:SSDXGTDS r2:TTSGTCTD r3:XGTCGCTT r4:TSDCSGSG r5:GGXTSCGX r6:TSDGGXCG
#194 Lv13 T17 [combat] reply={"m":1} -> move 1 | tok=980p(384c)+5o 486ms
  r0:DTSTTCDT r1:GGDDGTDS r2:TTDGTCTD r3:XGTCGCTT r4:TSDCSGSG r5:GGXTSCGX r6:TSDGGXCG
#195 Lv13 T18 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=865p(384c)+9o 546ms
  r0:DTCXXSDT r1:GGSCXGDS r2:TTDGTCTD r3:XGTCGDTT r4:TSDCSGSG r5:GGXTSCGX r6:TSDGGXCG
#196 Lv13 T19 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=897p(384c)+9o 464ms
  r0:DTCGXSDT r1:GGSXSGDS r2:TTDGTCTD r3:XGTDGDTT r4:TSDGSGSG r5:GGXTSCGX r6:TSDGGXCG
#197 Lv13 T20 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=955p(384c)+9o 518ms
  r0:XDXCSSDT r1:DTCGSGDS r2:GGSGTCTD r3:XGDDGDTT r4:TSDGSGSG r5:GGXTSCGX r6:TSDGGXCG
#198 Lv13 T21 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=920p(384c)+9o 473ms
  r0:XDXDSSDT r1:DTCCSGDS r2:GGSGTCTD r3:XGDSDDTT r4:TSDCSGSG r5:GGXTSCGX r6:TSDGGXCG
#199 Lv13 T22 [combat] reply={"m":0} -> move 0 | tok=930p(384c)+5o 481ms
  r0:XDSXXSDT r1:DTXDTGDS r2:GGSGGCTD r3:XGDDXDTT r4:TSDCXGSG r5:GGXTTCGX r6:TSDGGXCG
#200 Lv13 T23 [combat] reply={"m":3} -> move 3 | tok=958p(384c)+5o 516ms
  r0:XDGSXSXT r1:DTSDTGTS r2:GGSGGCCT r3:XGDDXDTT r4:TSDCXGSG r5:GGXTTCGX r6:TSDGGXCG
#201 Lv13 T24 [combat] reply={"m":4} -> move 4 | tok=935p(384c)+5o 464ms
  r0:XDGSXSXD r1:DTSDTGSX r2:GGSGGCCG r3:XGDDXDTC r4:TSDCXGSG r5:GGXTTCGX r6:TSDGGXCG
#202 Lv13 T25 [combat] reply={"t":2,"m":4} -> tmove 2 4 | tok=889p(384c)+9o 454ms
  r0:XDGDGTTX r1:DTSSXDXD r2:GGSDTSSG r3:XGDDXDTC r4:TSDCXGST r5:GGXTTCDC r6:TSDGGXCS
#203 Lv13 T26 [combat] reply={"m":0} -> move 0 | tok=965p(384c)+5o 452ms
  r0:XGDSSTTX r1:DCSSDDXD r2:GCGDDSSG r3:XTSDGDTC r4:TTDCTGST r5:GSXTTCDC r6:TSDGGXCS
#204 Lv13 T26 [bounty_draft] reply={"p":0} -> pick 0 | tok=713p(384c)+5o 505ms
#205 Lv14 T01 [combat] reply={"t":2,"m":8} -> tmove 2 8 | tok=988p(384c)+9o 520ms
  r0:DGSGGDDG r1:GTCDSSGG r2:CXGTCGCC r3:SXGGDGCD r4:CDTTXXSX r5:TTGTCDGG r6:TCCDXCTC
#206 Lv14 T02 [combat] reply={"t":2,"m":3} -> tmove 2 3 | tok=957p(384c)+9o 586ms
  r0:CSDTXDTG r1:DDCGTDDG r2:GTSDSSGC r3:CTGTCGCD r4:SXSGDGCS r5:CDCTCDGG r6:TCCDXCTC
#207 Lv14 T03 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=914p(384c)+9o 492ms
  r0:CSDTGTSS r1:DDCGXTXS r2:GTSDTCCG r3:CTGTCCSD r4:SXSGDGXS r5:CDCTCDXG r6:TCCDXCTC
#208 Lv14 T04 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=922p(384c)+9o 500ms
  r0:SXXTGDSS r1:CSCGXTXS r2:GTSDCXCG r3:CTGTCCSD r4:SXSGDGXS r5:CDCTCDXG r6:TCCDXCTC
#209 Lv14 T05 [combat] reply={"m":2} -> move 2 | tok=995p(384c)+5o 483ms
  r0:SSGGTGCS r1:CSCGGDTS r2:GTSDCTCG r3:CTGTCCSD r4:SXSGDGXS r5:CDCTCDXG r6:TCCDXCTC
#210 Lv14 T06 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=938p(384c)+9o 516ms
  r0:SSCCXXCS r1:CSCGTDTS r2:GTSDCTCG r3:CTGTCCSD r4:SXSGDGXS r5:CDCTCDXG r6:TCCDXCTC
#211 Lv14 T07 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=947p(384c)+9o 479ms
  r0:SGCCGSTD r1:CDCGXXCS r2:GGTDCDCG r3:CTGTCCSD r4:SXSGDGXS r5:CDCTCDXG r6:TCCDXCTC
#212 Lv14 T08 [combat] reply={"m":4} -> move 4 | tok=1155p(384c)+5o 575ms
  r0:DGGSCGTD r1:SSGCGSCS r2:CGCGCDCG r3:CDCDCCSD r4:SXSGDGXS r5:CDCTCDXG r6:TCCDXCTC
#213 Lv14 T09 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=1142p(384c)+9o 529ms
  r0:DGGSGGTD r1:SSGGXSCS r2:CGCGSDCG r3:CDCDTCSD r4:SXSGDGXS r5:CDCTCDXG r6:TCCDXCTC
#214 Lv14 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=958p(384c)+9o 492ms
  r0:DGSXTGTD r1:SSGTXSCS r2:CGCGSDCG r3:CDCDTCSD r4:SXSGDGXS r5:CDCTCDXG r6:TCCDXCTC
#215 Lv14 T11 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=1002p(384c)+9o 504ms
  r0:CDSXTGTD r1:DCGTXSCS r2:CGCGSDCG r3:CDCDTCSD r4:SXSGDGXS r5:CDCTCDXG r6:TCCDXCTC
#216 Lv14 T12 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=951p(384c)+9o 733ms
  r0:GDSXTGTD r1:XDGTXSCS r2:DGCGSDCG r3:TDCDTCSD r4:SXSGDGXS r5:CDCTCDXG r6:TCCDXCTC
#217 Lv14 T13 [combat] reply={"m":0} -> move 0 | tok=922p(384c)+5o 443ms
  r0:GTSXTGTD r1:XCGTXSCS r2:GTCGSDCG r3:TGCDTCSD r4:SXSGDGXS r5:CDCTCDXG r6:TCCDXCTC
#218 Lv14 T14 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=880p(384c)+9o 502ms
  r0:GTDSCGTD r1:XGCTTSCS r2:GTDGSDCG r3:TGSDTCSD r4:SXSGDGXS r5:CDCTCDXG r6:TCCDXCTC
#219 Lv14 T15 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=897p(384c)+9o 507ms
  r0:GTDSCXDS r1:XGCTTGGD r2:GTDGSDGG r3:TGSDTSXD r4:SXSGDGCS r5:CDCTCDXG r6:TCCDXCTC
#220 Lv14 T16 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=883p(384c)+9o 495ms
  r0:CXSSCCTG r1:GTDTTXDS r2:XGCGSDGD r3:GTDDTSXD r4:TGSGDGCS r5:SXSTCDXG r6:TDCDXCTC
#221 Lv14 T17 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=934p(384c)+9o 489ms
  r0:CDCXSCTG r1:GXSSCXDS r2:XCCGSDGD r3:TXDDTSXD r4:TDSGDGCS r5:SXSTCDXG r6:TDCDXCTC
#222 Lv14 T18 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=907p(384c)+9o 529ms
  r0:CXCDSCTG r1:GGCTSXDS r2:CTXCCDGD r3:TCGGTSXD r4:TDDGDGCS r5:SXCTCDXG r6:TDCDXCTC
#223 Lv14 T19 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=901p(384c)+9o 485ms
  r0:CXTTCCTG r1:GGCDSXDS r2:CTXTGDGD r3:TCGGTSXD r4:TDDGDGCS r5:SXCTCDXG r6:TDCDXCTC
#224 Lv14 T20 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=880p(384c)+9o 490ms
  r0:DSCGDCTT r1:CXTXCXSG r2:TGCSSDGD r3:CTXXCSXG r4:GCGTTGCS r5:CXCSCDXG r6:SDCDXCTC
#225 Lv14 T21 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=916p(384c)+9o 499ms
  r0:DSCDDGTT r1:CXTGDCST r2:TGCXCXDX r3:CTXXCDXT r4:GCGTTGCS r5:CXCSCDXG r6:SDCDXCTC
#226 Lv14 T22 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=1007p(384c)+9o 527ms
  r0:DSCDCCTD r1:CXTGXXCX r2:TGCXXGTG r3:CTXXSCSG r4:GCGTDGCS r5:CXCSTDXG r6:SDCDXCTC
#227 Lv14 T23 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=856p(384c)+9o 446ms
  r0:DSCGTXTD r1:CXTDSCCX r2:TGCGXGTG r3:CTXSCCSG r4:GCGTDGCS r5:CXCSTDXG r6:SDCDXCTC
#228 Lv14 T24 [combat] reply={"m":0} -> move 0 | tok=858p(384c)+5o 436ms
  r0:DSCGXDXX r1:CXTDSCCX r2:TGCGXGTG r3:CTXSCCSD r4:GCGTDGCX r5:CXCSTDXS r6:SDCDXCTC
#229 Lv14 T25 [combat] reply={"m":0} -> move 0 | tok=781p(384c)+5o 460ms
  r0:GSCGDTGT r1:CXTDSCCX r2:TGCGXGTG r3:DTXSCCSD r4:CGGTDGCX r5:TXCSTDXS r6:SDCDXCTC
#230 Lv14 T26 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=861p(384c)+9o 505ms
  r0:CXDSXSCX r1:SDSGCCGT r2:GGXDTDXC r3:DTDDXTTS r4:TTGSXXCC r5:XSTGDTCT r6:XSSTXDSS
#231 Lv14 T27 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=874p(384c)+9o 510ms
  r0:DCTCXSCX r1:CXDCTSGT r2:SDDTGCXC r3:DTXDGDTS r4:TTDDXTCC r5:XSGSCXCT r6:XSSGDDSS
#232 Lv14 T28 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=891p(384c)+9o 486ms
  r0:CDTCXSCX r1:DCXCTSGT r2:CXDTGCXC r3:SDCXGDTS r4:DTSDXTCC r5:XSGSCXCT r6:XSSGDDSS
#233 Lv14 T29 [combat] reply={"m":1} -> move 1 | tok=855p(384c)+5o 502ms
  r0:DSXCXSCX r1:CTTCTSGT r2:DGXTGCXC r3:SDDXGDTS r4:DCTDXTCC r5:XXGSCXCT r6:XDSGDDSS
#234 Lv14 T30 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=940p(384c)+9o 478ms
  r0:DSGSTSCX r1:CSXDXSGT r2:DGXXGCXC r3:SDDXGDTS r4:DCTDXTCC r5:XXGSCXCT r6:XDSGDDSS
#235 Lv14 T30 [bounty_draft] reply={"p":2} -> pick 2 | tok=715p(384c)+5o 513ms
#236 Lv15 T01 [combat] reply={"m":5} -> move 5 | tok=956p(384c)+5o 488ms
  r0:GDGDSXCG r1:XXCDSXSG r2:DXCCGDGS r3:DDXSTCSC r4:SCTTXGCG r5:DDGGCTST r6:SSGCTCCD
#237 Lv15 T02 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=981p(384c)+9o 515ms
  r0:GDGXXTSG r1:XXCDSXCG r2:DXCDSXSS r3:DDXCGDGC r4:SCTSTCSG r5:DDGTXGCT r6:SSGGTTSD
#238 Lv15 T03 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=958p(384c)+9o 512ms
  r0:STSXTXSG r1:XCGDSXCG r2:XGCDSCSS r3:DXCCGDGC r4:SCTSTCSG r5:DDGTXGCT r6:SSGGTTSD
#239 Lv15 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=958p(384c)+9o 516ms
  r0:TSXGTXSG r1:DSXDSXCG r2:STSDSCSS r3:GDCCGDGC r4:XCTSTCSG r5:DDGTXGCT r6:SSGGTTSD
#240 Lv15 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=921p(384c)+9o 483ms
  r0:DSXTTXSG r1:TGSGSXCG r2:DSXDSCSS r3:GTXDGDGC r4:XDTSTCSG r5:DDGTXGCT r6:SSGGTTSD
#241 Lv15 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=919p(384c)+9o 485ms
  r0:DSDCGSTG r1:TGTGSXSG r2:DSCDTXSS r3:GTSDGDGC r4:XDTSTCSG r5:DDGTXGCT r6:SSGGTTSD
#242 Lv15 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=841p(384c)+9o 506ms
  r0:DSDTCSSG r1:TGTCGTTG r2:DSCGSXCS r3:GTSDTXGC r4:XDTDGDSG r5:DDGSTCCT r6:SSGGXGSD
#243 Lv15 T08 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=942p(384c)+9o 525ms
  r0:DXTGGDSG r1:DSDXCSSG r2:TGDTGXCS r3:DSTGSXGC r4:GTCDTDSG r5:XDSTGCCT r6:SSGSTXSD
#244 Lv15 T09 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=889p(384c)+9o 530ms
  r0:CTSXGDSG r1:DXTGCSSG r2:DSDXGXCS r3:TGDTSXGC r4:DSTGTDSG r5:GTCDGCCT r6:XDGTTXSD
#245 Lv15 T10 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=863p(384c)+9o 505ms
  r0:CTSCDCGG r1:DXTXTGSG r2:DSDCXDCS r3:TGDTSXGC r4:DSTGTDSG r5:GTCDGCCT r6:XDGTTXSD
#246 Lv15 T11 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=884p(384c)+9o 498ms
  r0:STSCDCSG r1:SXTXTCSG r2:TSDCXDCS r3:CGDTSXGC r4:TSTGTDSG r5:GTCDGCCT r6:XDGTTXSD
#247 Lv15 T12 [combat] reply={"t":2,"m":5} -> tmove 2 5 | tok=934p(384c)+9o 513ms
  r0:STSCXCCT r1:SXTXDDXG r2:TSDCTCSG r3:CGDTSDGC r4:TSTGTDSG r5:GTCDGCCT r6:XDGTTXSD
#248 Lv15 T13 [combat] reply={"t":2,"m":6} -> tmove 2 6 | tok=957p(384c)+9o 499ms
  r0:STSCXTSG r1:SXTXDDXD r2:TSDCTCSX r3:CGDTSDCT r4:TSTGTDSC r5:GTCDGCCS r6:XDGTTXSD
#249 Lv15 T14 [combat] reply={"t":2,"m":8} -> tmove 2 8 | tok=975p(384c)+9o 494ms
  r0:STSCDSGS r1:SXTXXTTG r2:TSDCTCXX r3:CGDTSDST r4:TSTGTDXS r5:GTCDGCSS r6:XDGTTXSD
#250 Lv15 T15 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=858p(384c)+9o 496ms
  r0:STSCDSDS r1:SXTXXTDG r2:TSDCTCGX r3:CGDTSDTT r4:TSTGTDGX r5:GTCDGCTS r6:XDGTTXXD
#251 Lv15 T16 [combat] reply={"m":2} -> move 2 | tok=864p(384c)+5o 510ms
  r0:TGCGDSDS r1:CTSTDTDG r2:GTDCTCGX r3:CGDTSDTT r4:TSTGTDGX r5:GTCDGCTS r6:XDGTTXXD
#252 Lv15 T17 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=825p(384c)+9o 477ms
  r0:GXCSDSDS r1:CDSTDTDG r2:GXDXCCGX r3:CGDGSDTT r4:TSTGTDGX r5:GTCDGCTS r6:XDGTTXXD
#253 Lv15 T18 [combat] reply={"m":5} -> move 5 | tok=932p(384c)+5o 411ms
  r0:GXSXGGDS r1:CDCDDXDG r2:GXSCCSGX r3:CGDSCSTT r4:TSDSSTGX r5:GTCXDCTS r6:XDGTTXXD
#254 Lv15 T19 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=919p(384c)+9o 490ms
  r0:GXSCDSGC r1:CDCXCCTS r2:GXSDDGSG r3:CGDCSXGX r4:TSDSGSGX r5:GTCXDDTS r6:XDGTTXXD
#255 Lv15 T20 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=900p(384c)+9o 501ms
  r0:GXTCXCGC r1:CDGXDSTS r2:GXTDDGSG r3:CGDCSXGX r4:TSDSGSGX r5:GTCXDDTS r6:XDGTTXXD
#256 Lv15 T21 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=927p(384c)+9o 489ms
  r0:CSGGXXGC r1:GDTSTCTS r2:GXGSXSSG r3:CGTXDGGX r4:TSDCGXGX r5:GTCXDDTS r6:XDGTTXXD
#257 Lv15 T22 [combat] reply={"m":5} -> move 5 | tok=983p(384c)+5o 491ms
  r0:CSGGXXCC r1:GDTSXXGS r2:GXGXTCTG r3:CGTXDGGX r4:TSDCGXGX r5:GTCXDDTS r6:XDGTTXXD
#258 Lv15 T23 [combat] reply={"m":2} -> move 2 | tok=896p(384c)+5o 495ms
  r0:CSGGXXDC r1:GDTSXXCS r2:GXGXTCST r3:CGTXDGDX r4:TSDCGXCX r5:GTCXDDTS r6:XDGTTXXD
#259 Lv15 T24 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=873p(384c)+9o 523ms
  r0:STSCDXDC r1:CSTXSXCS r2:GDSTTCST r3:CXTGDGDX r4:TSDSGXCX r5:GTCCDDTS r6:XDGTTXXD
#260 Lv15 T25 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=853p(384c)+9o 486ms
  r0:XSDCDXDC r1:CTTXSXCS r2:SDSTTCST r3:GXTGDGDX r4:TSDSGXCX r5:GTCCDDTS r6:XDGTTXXD
#261 Lv15 T26 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=808p(384c)+9o 602ms
  r0:XCTSTXDC r1:CTTCDXCS r2:SSGXSCST r3:GXTGDGDX r4:TSDSGXCX r5:GTCCDDTS r6:XDGTTXXD
#262 Lv15 T27 [combat] reply={"m":1} -> move 1 | tok=859p(384c)+5o 482ms
  r0:XCGSSTDC r1:CTCSTXCS r2:SSTCDXST r3:GXDXSDDX r4:TSDSDCCX r5:GTCCDDTS r6:XDGTTXXD
#263 Lv15 T28 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=832p(384c)+9o 486ms
  r0:XCGSCXGC r1:CTCSDTDS r2:SSTCDXCT r3:GXDXSXSX r4:TSDSTCCX r5:GTCCSDTS r6:XDGTTXXD
#264 Lv15 T29 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=855p(384c)+9o 516ms
  r0:XCGSXTGC r1:CTCSTSDS r2:SSTCSDCT r3:GXDXCTSX r4:TSDTDCCX r5:GTCCDDTS r6:XDGTTXXD
#265 Lv15 T30 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=866p(384c)+9o 481ms
  r0:XCGGDGGC r1:CTCSXTDS r2:SSTCTDCT r3:GXDXCTSX r4:TSDTDCCX r5:GTCCDDTS r6:XDGTTXXD
#266 Lv15 T31 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=841p(384c)+9o 526ms
  r0:DXDDSSXC r1:XTGSXTDS r2:SSTCTDCT r3:GXDXCTSX r4:TSDTDCCX r5:GTCCDDTS r6:XDGTTXXD
#267 Lv15 T32 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=958p(384c)+9o 508ms
  r0:DXDGDDCC r1:XTGDDCXS r2:SSTCXDTT r3:GXDXTDCX r4:TSDTDTSX r5:GTCCDDTS r6:XDGTTXXD
#268 Lv15 T33 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=909p(384c)+9o 449ms
  r0:DXDXGGDT r1:XTGGDSXS r2:SSTCXSTT r3:GXDXTTCX r4:TSDTDTSX r5:GTCCDDTS r6:XDGTTXXD
```

</details>
