# Game 15 · DEPUTY (Balanced) — CLEARED LV 15

- **Agent:** `DEPUTY` (Balanced persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **CLEARED LV 15** (`victory`, Level `15/15`, Stage `3`)
- **Final Hero:** LV `15` | HP `126/270` | SHD `0` | ATK `44` | Mult `1.75x`
- **Final Powers (3/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] DUST CLOAK` (T1 cactus, 6g) · `[2] FAN HAMMER` (T3 dynamite, 16g)
- **Bounties Picked (12):** `bandolier_charge`, `iron_sights`, `saloon_tonic`, `iron_sights`, `saloon_tonic`, `iron_sights`, `saloon_tonic`, `bandolier_charge`, `bandolier_charge`, `bandolier_charge`, `iron_sights`, `bandolier_charge`
- **Combat Telemetry:** `240` swaps | `74` extra turns | `4907` dmg dealt | `1244` dmg taken
- **LLM Usage & Timing:** `254` decisions (`0` fallbacks) | Prompt `224,999` tok (Cached `97,536` tok, `43.3%`) | Completion `1,946` tok | Total `226,945` tok | `128.13s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 0` — (0,3-1,3) 4D +TURN | Dealt 22 dmg; +1 EXTRA TURN |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 46/68hp | `move 6` — (3,5-3,6) 4G +TURN +4gold | +1 EXTRA TURN |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 46/68hp | `tmove 0 2` — (1,5-1,6) 4S +TURN | +1 EXTRA TURN |
| 4 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 46/68hp | `tmove 0 0` — (1,0-1,1) 3X ~18dmg | Dealt 18 dmg |
| 5 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 28/68hp | `tmove 0 2` — (3,2-3,3) 4X ~26dmg +TURN | Dealt 26 dmg; +1 EXTRA TURN |
| 6 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 2/68hp | `tmove 0 0` — (2,3-2,4) 3S | Took 10 dmg |
| 7 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 2/68hp | `tmove 0 1` — (1,3-1,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 2 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 8 | 1 | `bounty_draft` | 170/180hp 18atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 2 (HP 170->180) |
| 9 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 1` — (2,4-2,5) 4G +TURN +4gold | Dealt 24 dmg; +1 EXTRA TURN |
| 10 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 63/87hp | `move 9` — (5,6-5,7) 4C +TURN | +1 EXTRA TURN |
| 11 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 63/87hp | `tmove 0 4` — (0,6-0,7) 3X ~20dmg | Dealt 20 dmg |
| 12 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 43/87hp | `move 6` — (4,3-5,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg |
| 13 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 5/87hp | `move 1` — (0,2-1,2) 3X ~20dmg | Dealt 5 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 14 | 2 | `bounty_draft` | 180/180hp 20atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 3 (HP 180->180) |
| 15 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 3` — (4,4-4,5) 3X ~24dmg | Dealt 24 dmg; +1 EXTRA TURN |
| 16 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 5` — (3,3-3,4) 5S +TURN | +1 EXTRA TURN |
| 17 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 4` — (3,3-4,3) 3X ~24dmg | Dealt 24 dmg; Took 22 dmg |
| 18 | 3 | `combat` | 158/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 29/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,4-0,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 29 dmg; KO'd DUST DRIFTER |
| 19 | 3 | `combat` | 158/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `move 5` — (2,4-2,5) 5S +TURN | +1 EXTRA TURN |
| 20 | 3 | `combat` | 158/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `move 2` — (1,5-2,5) 4C +TURN | +1 EXTRA TURN |
| 21 | 3 | `combat` | 158/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 1` — (1,3-2,3) 3X ~24dmg | Dealt 24 dmg; Took 11 dmg |
| 22 | 3 | `combat` | 147/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 53/77hp | `tmove 1 2` — (3,5-3,6) 4T +TURN | +1 EXTRA TURN |
| 23 | 3 | `combat` | 147/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 53/77hp | `tmove 1 0` — (0,4-1,4) 3X ~24dmg | Dealt 24 dmg |
| 24 | 3 | `combat` | 147/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 29/77hp | `move 0` — (0,6-1,6) 3S | (0,6-1,6) 3S |
| 25 | 3 | `combat` | 147/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 29/77hp | `tmove 1 6` — (5,6-6,6) 3X ~24dmg | Dealt 24 dmg |
| 26 | 3 | `combat` | 147/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 5/77hp | `move 0` — (0,5-1,5) 3S | (0,5-1,5) 3S |
| 27 | 3 | `combat` | 147/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 5/77hp | `tmove 1 0` — (1,2-1,3) 3X ~24dmg | Dealt 5 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 28 | 3 | `bounty_draft` | 147/180hp 24atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 4 (HP 147->210) |
| 29 | 4 | `combat` | 210/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (3,5-4,5) 3X ~24dmg | Dealt 24 dmg |
| 30 | 4 | `combat` | 210/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 74/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (2,1-2,2) 3T | (2,1-2,2) 3T |
| 31 | 4 | `combat` | 210/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 74/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 4` — (5,1-6,1) 3X ~24dmg | Dealt 24 dmg |
| 32 | 4 | `combat` | 210/210hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 50/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (2,4-3,4) 5G +TURN +5gold | Dealt 29 dmg; +1 EXTRA TURN |
| 33 | 4 | `combat` | 210/210hp 24atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 21/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 13` — (4,2-4,3) 4T +TURN | +1 EXTRA TURN |
| 34 | 4 | `combat` | 210/210hp 24atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 21/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 7` — (3,3-4,3) 4C +TURN | +1 EXTRA TURN |
| 35 | 4 | `combat` | 210/210hp 24atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 21/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,1-0,2) 3T | Took 12 dmg |
| 36 | 4 | `combat` | 198/210hp 24atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 21/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (1,0-1,1) 3D | (1,0-1,1) 3D |
| 37 | 4 | `combat` | 198/210hp 24atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 21/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (3,6-4,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 67 dmg; KO'd CATTLE RUSTLER |
| 38 | 4 | `combat` | 198/210hp 24atk · [0]SNAP SHOT(T1 2/6) | [1]*DUST DRIFTER 35/81hp | `tmove 1 0` — (0,3-0,4) 3S | (0,3-0,4) 3S |
| 39 | 4 | `combat` | 198/210hp 24atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 35/81hp | `tmove 1 9` — (3,2-4,2) 5T +TURN | Cast SNAP SHOT; Dealt 35 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 40 | 4 | `bounty_draft` | 198/210hp 24atk · [0]SNAP SHOT(T1 5/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 5 (HP 198->210) |
| 41 | 5 | `combat` | 210/210hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 2` — [target 1] (0,7-1,7) 3X ~28dmg | Targeted [1] CATTLE RUSTLER; Dealt 28 dmg; Took 14 dmg |
| 42 | 5 | `combat` | 196/210hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 75/103hp | `tmove 1 0` — (1,3-1,4) 3S | Took 14 dmg |
| 43 | 5 | `combat` | 182/210hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 75/103hp | `move 2` — (2,5-2,6) 3G+3S +3gold | (2,5-2,6) 3G+3S +3gold |
| 44 | 5 | `combat` | 182/210hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 75/103hp | `tmove 1 0` — (0,3-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 53 dmg |
| 45 | 5 | `combat` | 182/210hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 22/103hp | `tmove 1 0` — (0,2-0,3) 3D | (0,2-0,3) 3D |
| 46 | 5 | `combat` | 182/210hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 22/103hp | `tmove 1 2` — (2,5-3,5) 3S | Took 14 dmg |
| 47 | 5 | `combat` | 168/210hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 22/103hp | `tmove 1 0` — (1,6-1,7) 3T | (1,6-1,7) 3T |
| 48 | 5 | `combat` | 168/210hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 22/103hp | `tmove 1 1` — (2,3-3,3) 3X ~28dmg | Dealt 22 dmg; KO'd CATTLE RUSTLER |
| 49 | 5 | `combat` | 168/210hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 0` — (5,1-5,2) 3C | Took 18 dmg |
| 50 | 5 | `combat` | 150/210hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 2` — (3,0-3,1) 3D | (3,0-3,1) 3D |
| 51 | 5 | `combat` | 150/210hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 0` — (5,1-6,1) 3G +3gold | (5,1-6,1) 3G +3gold |
| 52 | 5 | `combat` | 150/210hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 1` — (2,3-2,4) 3S | Took 33 dmg |
| 53 | 5 | `combat` | 117/210hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 141/141hp | `move 3` — (1,6-2,6) 5D +TURN | +1 EXTRA TURN |
| 54 | 5 | `combat` | 117/210hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 141/141hp | `move 0` — (2,4-2,5) 3S | (2,4-2,5) 3S |
| 55 | 5 | `combat` | 117/210hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 141/141hp | `move 5` — (3,6-4,6) 4C +TURN | +1 EXTRA TURN |
| 56 | 5 | `combat` | 117/210hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 141/141hp | `move 5` — (3,4-4,4) 4X ~41dmg +TURN | Dealt 41 dmg; +1 EXTRA TURN |
| 57 | 5 | `combat` | 117/210hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 100/141hp | `move 7` — (4,2-4,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 53 dmg; Took 15 dmg |
| 58 | 5 | `combat` | 102/210hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 47/141hp | `move 8` — (3,2-3,3) 5G +TURN +5gold | +1 EXTRA TURN |
| 59 | 5 | `combat` | 102/210hp 28atk · [0]SNAP SHOT(T1 5/6) | [0]*SALOON BRAWLER 47/141hp | `move 0` — (0,0-0,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 47 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 60 | 5 | `power_draft` | 102/210hp 28atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 0` — Drafted DUST CLOAK (T1 cactus) | Drafted DUST CLOAK (T1 cactus); Started Lv 6 (HP 102->144) |
| 61 | 6 | `combat` | 144/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 1 0` — [target 1] (2,0-3,0) 3X ~28dmg | Targeted [1] DUST DRIFTER; Dealt 28 dmg |
| 62 | 6 | `combat` | 144/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]DUST OUTLAW 113/113hp (3/9) · [1]*DUST DRIFTER 62/90hp | `tmove 1 6` — (3,5-4,5) 3X ~28dmg | Dealt 28 dmg |
| 63 | 6 | `combat` | 144/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]DUST OUTLAW 113/113hp (6/9) · [1]*DUST DRIFTER 34/90hp | `tmove 1 5` — (4,3-4,4) 3S | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 64 | 6 | `combat` | 124/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]DUST OUTLAW 113/113hp (0/9) · [1]*DUST DRIFTER 34/90hp | `tmove 1 9` — (6,5-6,6) 3S | +1 EXTRA TURN |
| 65 | 6 | `combat` | 124/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]DUST OUTLAW 113/113hp (0/9) · [1]*DUST DRIFTER 34/90hp | `tmove 1 2` — (2,0-2,1) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 29 HP |
| 66 | 6 | `combat` | 153/210hp +21shd 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]DUST OUTLAW 113/113hp (3/9) · [1]*DUST DRIFTER 34/90hp | `tmove 1 5` — (2,5-3,5) 5S +TURN | +1 EXTRA TURN |
| 67 | 6 | `combat` | 153/210hp +21shd 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]DUST OUTLAW 113/113hp (3/9) · [1]*DUST DRIFTER 34/90hp | `tmove 1 3` — (1,3-1,4) 4X ~41dmg +TURN | Dealt 34 dmg; KO'd DUST DRIFTER; +1 EXTRA TURN |
| 68 | 6 | `combat` | 153/210hp +21shd 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 113/113hp (3/9) | `tmove 0 4` — (2,4-2,5) 3X ~28dmg | Dealt 28 dmg; Took 12 dmg (21 blocked) |
| 69 | 6 | `combat` | 141/210hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DUST OUTLAW 85/113hp (7/9) | `move 1` — (0,1-1,1) 5G +TURN +5gold | +1 EXTRA TURN |
| 70 | 6 | `combat` | 141/210hp 28atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 3/6) | [0]*DUST OUTLAW 85/113hp (7/9) | `move 1` — (1,5-2,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 53 dmg; Took 15 dmg |
| 71 | 6 | `combat` | 126/210hp 28atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6) | [0]*DUST OUTLAW 32/113hp (7/9) | `move 0` — (0,3-0,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 29 HP; +1 EXTRA TURN |
| 72 | 6 | `combat` | 155/210hp +21shd 28atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 32/113hp (7/9) | `tmove 0 0` — (0,3-0,4) 3D | Took 23 dmg (21 blocked) |
| 73 | 6 | `combat` | 132/210hp 28atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6) | [0]*DUST OUTLAW 32/113hp (7/9) | `tmove 0 2` — (2,0-2,1) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 29 HP |
| 74 | 6 | `combat` | 161/210hp +21shd 28atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 32/113hp (7/9) | `tmove 0 1` — (1,4-1,5) 3S | Blocked 15 dmg |
| 75 | 6 | `combat` | 161/210hp +6shd 28atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 32/113hp (7/9) | `tmove 0 5` — (3,3-4,3) 3G +3gold | (3,3-4,3) 3G +3gold |
| 76 | 6 | `combat` | 161/210hp +6shd 28atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 32/113hp (7/9) | `tmove 0 0` — (0,2-1,2) 3X ~28dmg | Dealt 28 dmg |
| 77 | 6 | `combat` | 161/210hp +6shd 28atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6) | [0]*DUST OUTLAW 4/113hp (7/9) | `tmove 0 0` — (2,1-2,2) 3S | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 51 dmg (6 blocked) |
| 78 | 6 | `combat` | 110/210hp 28atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 3/6) | [0]*DUST OUTLAW 4/113hp (0/9) | `tmove 0 0` — (1,0-1,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 4 dmg; KO'd DUST OUTLAW; Cleared Lv 6 -> bounty_draft |
| 79 | 6 | `bounty_draft` | 110/210hp 28atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 7 (HP 110->194) |
| 80 | 7 | `combat` | 194/240hp 28atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 8` — (4,1-5,1) 4G +TURN +4gold | +1 EXTRA TURN |
| 81 | 7 | `combat` | 194/240hp 28atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 9` — (4,5-4,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 53 dmg; Took 15 dmg |
| 82 | 7 | `combat` | 179/240hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 75/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 5` — (3,3-3,4) 3S | (3,3-3,4) 3S |
| 83 | 7 | `combat` | 179/240hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 75/128hp (0/8) · [1]DUST OUTLAW 118/118hp (6/9) | `tmove 0 10` — (5,4-6,4) 3T | Cast DUST CLOAK; Healed 33 HP; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 35 dmg (21 blocked) |
| 84 | 7 | `combat` | 177/240hp 28atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [0]*RATTLER BANDIT 75/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 1` — (3,3-4,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 53 dmg; Took 15 dmg |
| 85 | 7 | `combat` | 162/240hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [0]*RATTLER BANDIT 22/128hp (6/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 1` — (2,5-3,5) 3X ~28dmg | Dealt 22 dmg; KO'd RATTLER BANDIT |
| 86 | 7 | `combat` | 162/240hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 118/118hp (0/9) | `tmove 1 0` — (1,5-2,5) 3S | Took 15 dmg |
| 87 | 7 | `combat` | 147/240hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 118/118hp (0/9) | `move 1` — (2,7-3,7) 3D | (2,7-3,7) 3D |
| 88 | 7 | `combat` | 147/240hp 28atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 118/118hp (0/9) | `tmove 1 1` — (0,6-1,6) 4G +TURN +4gold | +1 EXTRA TURN |
| 89 | 7 | `combat` | 147/240hp 28atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 118/118hp (0/9) | `tmove 1 0` — (0,2-0,3) 3X ~28dmg | Dealt 28 dmg |
| 90 | 7 | `combat` | 147/240hp 28atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 90/118hp (0/9) | `tmove 1 0` — (0,4-1,4) 3S | (0,4-1,4) 3S |
| 91 | 7 | `combat` | 147/240hp 28atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 90/118hp (0/9) | `tmove 1 3` — (4,4-4,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT, DUST CLOAK; Dealt 53 dmg; Healed 33 HP |
| 92 | 7 | `combat` | 180/240hp +21shd 28atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 37/118hp (3/9) | `tmove 1 1` — (2,5-3,5) 3S | Blocked 15 dmg |
| 93 | 7 | `combat` | 180/240hp +6shd 28atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 37/118hp (3/9) | `move 0` — (0,6-1,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 37 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 94 | 7 | `bounty_draft` | 180/240hp +6shd 28atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 8 (HP 180->228) |
| 95 | 8 | `combat` | 228/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 5` — (4,5-4,6) 3X ~32dmg | Dealt 32 dmg; Took 20 dmg |
| 96 | 8 | `combat` | 208/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 108/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 4` — (1,1-2,1) 4T +TURN | +1 EXTRA TURN |
| 97 | 8 | `combat` | 208/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 108/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `move 5` — (3,7-4,7) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 32 HP |
| 98 | 8 | `combat` | 240/240hp +21shd 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 108/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 2` — (3,5-4,5) 3X ~32dmg | Dealt 32 dmg |
| 99 | 8 | `combat` | 240/240hp +21shd 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 76/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 0` — (1,2-1,3) 3X ~32dmg | Dealt 32 dmg; Enemy cast DYNAMITE KID: TNT TOSS, DUST OUTLAW: SIX-SHOOTER; Took 24 dmg (21 blocked) |
| 100 | 8 | `combat` | 216/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 44/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 5` — (5,3-5,4) 3S | Dealt 44 dmg; KO'd DYNAMITE KID |
| 101 | 8 | `combat` | 216/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 124/124hp (4/9) | `tmove 1 0` — (1,0-2,0) 3S | Took 16 dmg |
| 102 | 8 | `combat` | 200/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 124/124hp (4/9) | `tmove 1 0` — (1,2-2,2) 3S | Took 16 dmg |
| 103 | 8 | `combat` | 184/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 124/124hp (4/9) | `move 1` — (2,3-2,4) 3T | Took 16 dmg |
| 104 | 8 | `combat` | 168/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 124/124hp (4/9) | `move 4` — (1,3-2,3) 4D +TURN | +1 EXTRA TURN |
| 105 | 8 | `combat` | 168/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 124/124hp (4/9) | `move 0` — (0,3-1,3) 3S | (0,3-1,3) 3S |
| 106 | 8 | `combat` | 168/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 124/124hp (4/9) | `move 2` — (1,4-2,4) 3S | Took 16 dmg |
| 107 | 8 | `combat` | 152/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 124/124hp (4/9) | `tmove 1 7` — (2,6-3,6) 3G+3S +3gold | (2,6-3,6) 3G+3S +3gold |
| 108 | 8 | `combat` | 152/240hp 32atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [1]*DUST OUTLAW 124/124hp (7/9) | `tmove 1 7` — (4,5-4,6) 3G+3S FIRE:SNAP_SHOT | Cast SNAP SHOT, DUST CLOAK; Dealt 106 dmg; Healed 33 HP; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 15 dmg (21 blocked) |
| 109 | 8 | `combat` | 170/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [1]*DUST OUTLAW 18/124hp (0/9) | `tmove 1 7` — (5,5-6,5) 3X ~32dmg | Dealt 18 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 110 | 8 | `bounty_draft` | 170/240hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | (wave cleared) | `pick 0` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 9 (HP 170->265) |
| 111 | 9 | `combat` | 265/270hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 5` — (3,2-4,2) 5X ~61dmg +TURN | Dealt 61 dmg; +1 EXTRA TURN |
| 112 | 9 | `combat` | 265/270hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 85/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 4` — (2,5-3,5) 4D +TURN | +1 EXTRA TURN |
| 113 | 9 | `combat` | 265/270hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 85/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 5` — (3,2-4,2) 4S +TURN | +1 EXTRA TURN |
| 114 | 9 | `combat` | 265/270hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 85/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 5` — (4,6-4,7) 3X ~32dmg | Dealt 32 dmg |
| 115 | 9 | `combat` | 265/270hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 53/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `move 0` — (0,5-1,5) 3C +3cactus | Took 17 dmg |
| 116 | 9 | `combat` | 248/270hp 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | [0]*DYNAMITE KID 53/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 4` — (4,5-4,6) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 22 HP |
| 117 | 9 | `combat` | 270/270hp +21shd 32atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 53/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 6` — (2,3-2,4) 3X ~32dmg+4G +TURN +4gold | Dealt 32 dmg; +1 EXTRA TURN |
| 118 | 9 | `combat` | 270/270hp +21shd 32atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 0/6) | [0]*DYNAMITE KID 21/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (3/8) | `tmove 0 0` — (0,3-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 21 dmg; KO'd DYNAMITE KID |
| 119 | 9 | `combat` | 270/270hp +21shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 140/140hp (3/8) | `move 7` — (4,4-5,4) 3C +3cactus | (4,4-5,4) 3C +3cactus |
| 120 | 9 | `combat` | 270/270hp +21shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*RATTLER BANDIT 140/140hp (6/8) | `tmove 1 1` — (1,4-2,4) 3X ~32dmg | Dealt 32 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Blocked 18 dmg |
| 121 | 9 | `combat` | 270/270hp +3shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*RATTLER BANDIT 108/140hp (0/8) | `tmove 1 4` — (4,5-4,6) 3G +3gold | (4,5-4,6) 3G +3gold |
| 122 | 9 | `combat` | 270/270hp +3shd 32atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 3/6) | [1]*RATTLER BANDIT 108/140hp (0/8) | `tmove 1 4` — (3,2-4,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 61 dmg; Took 12 dmg (3 blocked) |
| 123 | 9 | `combat` | 258/270hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*RATTLER BANDIT 47/140hp (0/8) | `tmove 1 1` — (0,3-1,3) 4T +TURN | +1 EXTRA TURN |
| 124 | 9 | `combat` | 258/270hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*RATTLER BANDIT 47/140hp (0/8) | `tmove 1 3` — (2,0-2,1) 5S +TURN | +1 EXTRA TURN |
| 125 | 9 | `combat` | 258/270hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*RATTLER BANDIT 47/140hp (0/8) | `tmove 1 0` — (0,0-0,1) 3D | (0,0-0,1) 3D |
| 126 | 9 | `combat` | 258/270hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*RATTLER BANDIT 47/140hp (3/8) | `tmove 1 0` — (3,3-3,4) 3D | (3,3-3,4) 3D |
| 127 | 9 | `combat` | 258/270hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 3/6) | [1]*RATTLER BANDIT 47/140hp (3/8) | `move 0` — (4,3-5,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 12 HP; Blocked 15 dmg |
| 128 | 9 | `combat` | 270/270hp +6shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 47/140hp (3/8) | `tmove 1 0` — (1,0-1,1) 3X ~32dmg | Dealt 32 dmg |
| 129 | 9 | `combat` | 270/270hp +6shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 15/140hp (3/8) | `tmove 1 4` — (3,4-3,5) 3D | (3,4-3,5) 3D |
| 130 | 9 | `combat` | 270/270hp +6shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 15/140hp (6/8) | `move 10` — (4,3-4,4) 3S | (4,3-4,4) 3S |
| 131 | 9 | `combat` | 270/270hp +6shd 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 15/140hp (6/8) | `tmove 1 6` — (4,6-5,6) 3S | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 12 dmg (6 blocked) |
| 132 | 9 | `combat` | 258/270hp 32atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 15/140hp (0/8) | `move 1` — (1,3-1,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 133 | 9 | `combat` | 258/270hp 32atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6) | [1]*RATTLER BANDIT 15/140hp (0/8) | `tmove 1 10` — (4,4-4,5) 3X ~32dmg | Dealt 15 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 134 | 9 | `bounty_draft` | 258/270hp 32atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 10 (HP 258->270) |
| 135 | 10 | `combat` | 270/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 5` — (2,4-3,4) 4T +TURN | +1 EXTRA TURN |
| 136 | 10 | `combat` | 270/270hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 5` — (3,3-3,4) 4C +TURN +4cactus | Cast SNAP SHOT; Dealt 73 dmg; +1 EXTRA TURN |
| 137 | 10 | `combat` | 270/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [0]*CANYON BRUTE 146/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 3` — (1,2-2,2) 4T +TURN | +1 EXTRA TURN |
| 138 | 10 | `combat` | 270/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [0]*CANYON BRUTE 146/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 2` — (2,2-2,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Dealt 95 dmg; Blocked 18 dmg |
| 139 | 10 | `combat` | 270/270hp +5shd 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 51/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 0 2` — (2,3-2,4) 4T +TURN | +1 EXTRA TURN |
| 140 | 10 | `combat` | 270/270hp +5shd 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6) | [0]*CANYON BRUTE 51/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 0 0` — (1,0-1,1) 3S | Took 13 dmg (5 blocked) |
| 141 | 10 | `combat` | 257/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6) | [0]*CANYON BRUTE 51/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `move 9` — (5,1-5,2) 4C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; Dealt 51 dmg; Healed 13 HP; KO'd CANYON BRUTE; +1 EXTRA TURN |
| 142 | 10 | `combat` | 270/270hp +23shd 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 2/6) | [1]*RATTLER BANDIT 146/146hp (0/8) | `tmove 1 0` — (1,2-2,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 73 dmg; Blocked 15 dmg |
| 143 | 10 | `combat` | 270/270hp +8shd 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [1]*RATTLER BANDIT 73/146hp (0/8) | `tmove 1 5` — (4,1-4,2) 5D +TURN | +1 EXTRA TURN |
| 144 | 10 | `combat` | 270/270hp +8shd 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6) | [1]*RATTLER BANDIT 73/146hp (0/8) | `move 4` — (5,2-5,3) 3G +3gold | Cast DUST CLOAK; +1 EXTRA TURN |
| 145 | 10 | `combat` | 270/270hp +31shd 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6) | [1]*RATTLER BANDIT 73/146hp (0/8) | `tmove 1 0` — (0,0-0,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 73 dmg; KO'd RATTLER BANDIT; Cleared Lv 10 -> power_draft |
| 146 | 10 | `power_draft` | 270/270hp +31shd 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6) | (wave cleared) | `pick 2 0` — Drafted FAN HAMMER (T3 dynamite) | Drafted FAN HAMMER (T3 dynamite); Started Lv 11 (HP 270->270) |
| 147 | 11 | `combat` | 270/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 0/16) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 1 7` — [target 1] (1,6-2,6) 4T +TURN | Targeted [1] DUST OUTLAW; +1 EXTRA TURN |
| 148 | 11 | `combat` | 270/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 0/16) | [0]BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]*DUST OUTLAW 140/140hp (0/9) | `tmove 1 1` — (2,6-2,7) 3X ~34dmg | Dealt 34 dmg; Took 46 dmg |
| 149 | 11 | `combat` | 224/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 0/16) | [0]BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]*DUST OUTLAW 106/140hp (0/9) | `tmove 1 0` — (0,5-0,6) 3D +3dynamite | (0,5-0,6) 3D +3dynamite |
| 150 | 11 | `combat` | 224/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 3/16) | [0]BOUNTY HUNTER 188/188hp (3/9,0/9) · [1]*DUST OUTLAW 106/140hp (0/9) | `tmove 1 6` — (4,6-5,6) 3D +3dynamite | (4,6-5,6) 3D +3dynamite |
| 151 | 11 | `combat` | 224/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 6/16) | [0]BOUNTY HUNTER 188/188hp (3/9,3/9) · [1]*DUST OUTLAW 106/140hp (0/9) | `tmove 1 3` — (3,0-4,0) 3S | (3,0-4,0) 3S |
| 152 | 11 | `combat` | 224/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 6/16) | [0]BOUNTY HUNTER 188/188hp (3/9,3/9) · [1]*DUST OUTLAW 106/140hp (0/9) | `tmove 1 0` — (0,1-0,2) 3T | (0,1-0,2) 3T |
| 153 | 11 | `combat` | 224/270hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 6/16) | [0]BOUNTY HUNTER 188/188hp (6/9,3/9) · [1]*DUST OUTLAW 106/140hp (0/9) | `tmove 1 2` — (1,2-1,3) 3D +3dynamite | Dealt 41 dmg; Enemy cast BOUNTY HUNTER: SNIPE, BOUNTY HUNTER: TONIC SWIG; Took 26 dmg |
| 154 | 11 | `combat` | 198/270hp 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 9/16) | [0]BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]*DUST OUTLAW 65/140hp (4/9) | `tmove 1 5` — (5,5-6,5) 3C +3cactus | Cast DUST CLOAK; Healed 42 HP; Blocked 19 dmg |
| 155 | 11 | `combat` | 240/270hp +4shd 34atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 9/16) | [0]BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]*DUST OUTLAW 65/140hp (4/9) | `tmove 1 5` — (4,3-4,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 65 dmg; KO'd DUST OUTLAW |
| 156 | 11 | `combat` | 240/270hp +4shd 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 9/16) | [0]*BOUNTY HUNTER 188/188hp (3/9,0/9) | `tmove 0 1` — (1,3-1,4) 4T +TURN | +1 EXTRA TURN |
| 157 | 11 | `combat` | 240/270hp +4shd 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 9/16) | [0]*BOUNTY HUNTER 188/188hp (3/9,0/9) | `tmove 0 0` — (0,1-1,1) 3X ~34dmg | Dealt 34 dmg |
| 158 | 11 | `combat` | 240/270hp +4shd 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 9/16) | [0]*BOUNTY HUNTER 154/188hp (3/9,3/9) | `tmove 0 1` — (1,5-1,6) 3D +3dynamite | (1,5-1,6) 3D +3dynamite |
| 159 | 11 | `combat` | 240/270hp +4shd 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 12/16) | [0]*BOUNTY HUNTER 154/188hp (3/9,3/9) | `tmove 0 2` — (2,3-2,4) 3C +3cactus | Dealt 41 dmg; Enemy cast BOUNTY HUNTER: SNIPE; Took 50 dmg (4 blocked) |
| 160 | 11 | `combat` | 190/270hp 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]FAN HAMMER(T3 12/16) | [0]*BOUNTY HUNTER 113/188hp (0/9,7/9) | `tmove 0 7` — (3,6-4,6) 4C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 42 HP; +1 EXTRA TURN |
| 161 | 11 | `combat` | 232/270hp +23shd 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]FAN HAMMER(T3 12/16) | [0]*BOUNTY HUNTER 113/188hp (0/9,7/9) | `tmove 0 1` — (0,5-1,5) 4D +TURN FIRE:FAN_HAMMER | Cast FAN HAMMER; Dealt 113 dmg; KO'd BOUNTY HUNTER; Cleared Lv 11 -> bounty_draft |
| 162 | 11 | `bounty_draft` | 232/270hp +23shd 34atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]FAN HAMMER(T3 0/16) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 12 (HP 232->270) |
| 163 | 12 | `combat` | 270/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 0/16) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `move 13` — (5,4-5,5) 5C +TURN +5cactus | +1 EXTRA TURN |
| 164 | 12 | `combat` | 270/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 5/6), [2]FAN HAMMER(T3 0/16) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `tmove 1 1` — [target 1] (1,4-2,4) 4D +TURN +4dynamite | Targeted [1] DYNAMITE KID; Cast DUST CLOAK; +1 EXTRA TURN |
| 165 | 12 | `combat` | 270/270hp +26shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]FAN HAMMER(T3 4/16) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 165/165hp (0/8) | `tmove 1 10` — (6,4-6,5) 3X ~36dmg | Dealt 36 dmg; Took 32 dmg (26 blocked) |
| 166 | 12 | `combat` | 238/270hp 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]FAN HAMMER(T3 4/16) | [0]CANYON BRUTE 237/237hp (7/10) · [1]*DYNAMITE KID 129/165hp (0/8) | `move 11` — (3,5-4,5) 5C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 32 HP; +1 EXTRA TURN |
| 167 | 12 | `combat` | 270/270hp +26shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]FAN HAMMER(T3 4/16) | [0]CANYON BRUTE 237/237hp (7/10) · [1]*DYNAMITE KID 129/165hp (0/8) | `tmove 1 0` — (0,5-1,5) 4X ~52dmg +TURN | Dealt 52 dmg; +1 EXTRA TURN |
| 168 | 12 | `combat` | 270/270hp +26shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]FAN HAMMER(T3 4/16) | [0]CANYON BRUTE 237/237hp (7/10) · [1]*DYNAMITE KID 77/165hp (0/8) | `tmove 1 10` — (4,4-5,4) 4S +TURN | +1 EXTRA TURN |
| 169 | 12 | `combat` | 270/270hp +26shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]FAN HAMMER(T3 4/16) | [0]CANYON BRUTE 237/237hp (7/10) · [1]*DYNAMITE KID 77/165hp (0/8) | `tmove 1 4` — (1,2-2,2) 4G +TURN +4gold | +1 EXTRA TURN |
| 170 | 12 | `combat` | 270/270hp +26shd 36atk · [0]SNAP SHOT(T1 4/6), [1]DUST CLOAK(T1 4/6), [2]FAN HAMMER(T3 4/16) | [0]CANYON BRUTE 237/237hp (7/10) · [1]*DYNAMITE KID 77/165hp (0/8) | `tmove 1 4` — (2,2-2,3) 3X ~36dmg | Cast SNAP SHOT; Dealt 77 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 171 | 12 | `combat` | 270/270hp +26shd 36atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 4/6), [2]FAN HAMMER(T3 4/16) | [0]*CANYON BRUTE 237/237hp (7/10) | `tmove 0 11` — (4,3-4,4) 4C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; +1 EXTRA TURN |
| 172 | 12 | `combat` | 270/270hp +52shd 36atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 2/6), [2]FAN HAMMER(T3 4/16) | [0]*CANYON BRUTE 237/237hp (7/10) | `move 10` — (5,3-6,3) 3D+3T +3dynamite | Cast SNAP SHOT; Dealt 86 dmg; Enemy cast CANYON BRUTE: HEAVY BLAST; Blocked 49 dmg |
| 173 | 12 | `combat` | 270/270hp +3shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 5/16) | [0]*CANYON BRUTE 151/237hp (0/10) | `move 8` — (6,4-6,5) 3D+3T +3dynamite | (6,4-6,5) 3D+3T +3dynamite |
| 174 | 12 | `combat` | 270/270hp +3shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 8/16) | [0]*CANYON BRUTE 151/237hp (3/10) | `tmove 0 6` — (2,6-2,7) 3X ~36dmg+4D +TURN +4dynamite | Cast FAN HAMMER; Dealt 151 dmg; KO'd CANYON BRUTE; Cleared Lv 12 -> bounty_draft |
| 175 | 12 | `bounty_draft` | 270/270hp +3shd 36atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 1/16) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 13 (HP 270->270) |
| 176 | 13 | `combat` | 270/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 0/16) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 13` — (4,5-4,6) 3X ~38dmg | Dealt 38 dmg |
| 177 | 13 | `combat` | 270/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 0/16) | [0]*BOUNTY HUNTER 165/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 7` — (4,3-4,4) 4S +TURN | +1 EXTRA TURN |
| 178 | 13 | `combat` | 270/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]FAN HAMMER(T3 0/16) | [0]*BOUNTY HUNTER 165/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 3` — (1,4-1,5) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Blocked 19 dmg |
| 179 | 13 | `combat` | 270/270hp +10shd 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 0/16) | [0]*BOUNTY HUNTER 165/203hp (0/9,4/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 1` — (0,4-1,4) 5S+3C +TURN +3cactus | +1 EXTRA TURN |
| 180 | 13 | `combat` | 270/270hp +10shd 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]FAN HAMMER(T3 0/16) | [0]*BOUNTY HUNTER 165/203hp (0/9,4/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 5` — (3,2-3,3) 4D +TURN +4dynamite | +1 EXTRA TURN |
| 181 | 13 | `combat` | 270/270hp +10shd 38atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]FAN HAMMER(T3 4/16) | [0]*BOUNTY HUNTER 165/203hp (0/9,4/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 2` — (2,2-2,3) 3G+3S FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 100 dmg; Took 37 dmg (10 blocked) |
| 182 | 13 | `combat` | 233/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]FAN HAMMER(T3 4/16) | [0]*BOUNTY HUNTER 65/203hp (0/9,4/9) · [1]RATTLER BANDIT 164/164hp (6/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 0` — (0,6-1,6) 3X ~38dmg | Dealt 38 dmg; Enemy cast BOUNTY HUNTER: TONIC SWIG, RATTLER BANDIT: VENOM SHOT, DUST OUTLAW: SIX-SHOOTER; Took 38 dmg; Enemy healed 28 HP |
| 183 | 13 | `combat` | 195/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]FAN HAMMER(T3 4/16) | [0]*BOUNTY HUNTER 55/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (4/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 4` — (2,4-2,5) 3S | (2,4-2,5) 3S |
| 184 | 13 | `combat` | 195/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]FAN HAMMER(T3 4/16) | [0]*BOUNTY HUNTER 55/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (7/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 1` — (1,6-2,6) 3S | (1,6-2,6) 3S |
| 185 | 13 | `combat` | 195/270hp 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]FAN HAMMER(T3 4/16) | [0]*BOUNTY HUNTER 55/203hp (3/9,0/9) · [1]RATTLER BANDIT 164/164hp (7/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 11` — (4,3-4,4) 4T +TURN | Cast SNAP SHOT, DUST CLOAK; Dealt 219 dmg; Healed 52 HP; KO'd BOUNTY HUNTER; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 186 | 13 | `combat` | 247/270hp +29shd 38atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 7/16) | [2]*DUST OUTLAW 151/151hp (0/9) | `move 2` — (2,5-2,6) 4T +TURN | +1 EXTRA TURN |
| 187 | 13 | `combat` | 247/270hp +29shd 38atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 7/16) | [2]*DUST OUTLAW 151/151hp (0/9) | `move 0` — (1,5-2,5) 5G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 100 dmg; +1 EXTRA TURN |
| 188 | 13 | `combat` | 247/270hp +29shd 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 7/16) | [2]*DUST OUTLAW 51/151hp (0/9) | `tmove 2 3` — (4,3-4,4) 4T +TURN | +1 EXTRA TURN |
| 189 | 13 | `combat` | 247/270hp +29shd 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]FAN HAMMER(T3 7/16) | [2]*DUST OUTLAW 51/151hp (0/9) | `tmove 2 0` — (4,5-5,5) 3D +3dynamite | Blocked 18 dmg |
| 190 | 13 | `combat` | 247/270hp +11shd 38atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]FAN HAMMER(T3 10/16) | [2]*DUST OUTLAW 51/151hp (0/9) | `tmove 2 1` — (1,4-2,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 51 dmg; KO'd DUST OUTLAW; Cleared Lv 13 -> bounty_draft |
| 191 | 13 | `bounty_draft` | 247/270hp +11shd 38atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]FAN HAMMER(T3 10/16) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 14 (HP 247->270) |
| 192 | 14 | `combat` | 270/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 0/16) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 2 4` — [target 2] (5,5-5,6) 3X ~42dmg | Targeted [2] DYNAMITE KID; Dealt 42 dmg |
| 193 | 14 | `combat` | 270/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 0/16) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]*DYNAMITE KID 135/177hp (0/8) | `tmove 2 0` — (1,2-1,3) 3C +3cactus | (1,2-1,3) 3C +3cactus |
| 194 | 14 | `combat` | 270/270hp 42atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 3/6), [2]FAN HAMMER(T3 0/16) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]*DYNAMITE KID 135/177hp (3/8) | `move 0` — (2,4-3,4) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Took 19 dmg (29 blocked) |
| 195 | 14 | `combat` | 251/270hp 42atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 0/16) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (8/9,0/9) · [2]*DYNAMITE KID 135/177hp (6/8) | `tmove 2 0` — (1,4-1,5) 3D +3dynamite | Enemy cast DYNAMITE KID: TNT TOSS; Took 51 dmg |
| 196 | 14 | `combat` | 200/270hp 42atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 3/16) | [0]CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (8/9,0/9) · [2]*DYNAMITE KID 135/177hp (0/8) | `tmove 2 12` — (6,2-6,3) 3X ~42dmg | Dealt 42 dmg; Enemy cast BOUNTY HUNTER: SNIPE; Took 26 dmg |
| 197 | 14 | `combat` | 174/270hp 42atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 3/16) | [0]CANYON BRUTE 255/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]*DYNAMITE KID 93/177hp (0/8) | `tmove 2 2` — (1,5-2,5) 3D +3dynamite | (1,5-2,5) 3D +3dynamite |
| 198 | 14 | `combat` | 174/270hp 42atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 6/16) | [0]CANYON BRUTE 255/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (3/9,6/9) · [2]*DYNAMITE KID 93/177hp (0/8) | `tmove 2 0` — (0,4-1,4) 3T | Enemy cast BOUNTY HUNTER: TONIC SWIG, CANYON BRUTE: HEAVY BLAST, DYNAMITE KID: TNT TOSS; Took 75 dmg |
| 199 | 14 | `combat` | 99/270hp 42atk · [0]SNAP SHOT(T1 1/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 4/16) | [0]CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (6/9,3/9) · [2]*DYNAMITE KID 93/177hp (0/8) | `tmove 2 10` — (3,3-4,3) 4G +TURN +4gold | Cast DUST CLOAK; Dealt 85 dmg; Healed 52 HP; +1 EXTRA TURN |
| 200 | 14 | `combat` | 151/270hp +29shd 42atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 3/6), [2]FAN HAMMER(T3 4/16) | [0]CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (6/9,3/9) · [2]*DYNAMITE KID 8/177hp (0/8) | `tmove 2 9` — (3,3-3,4) 4S +TURN | Cast SNAP SHOT, DUST CLOAK; Dealt 8 dmg; Healed 52 HP; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 201 | 14 | `combat` | 203/270hp +58shd 42atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 4/16) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (6/9,3/9) | `tmove 0 3` — (1,6-1,7) 3D +3dynamite | +1 EXTRA TURN |
| 202 | 14 | `combat` | 203/270hp +58shd 42atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 5/6), [2]FAN HAMMER(T3 7/16) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (6/9,3/9) | `tmove 0 0` — (1,1-2,1) 3S | (1,1-2,1) 3S |
| 203 | 14 | `combat` | 203/270hp +58shd 42atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 5/6), [2]FAN HAMMER(T3 7/16) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (6/9,6/9) | `tmove 0 0` — (0,1-1,1) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 52 HP; Blocked 22 dmg |
| 204 | 14 | `combat` | 255/270hp +65shd 42atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 2/6), [2]FAN HAMMER(T3 7/16) | [0]*CANYON BRUTE 255/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (6/9,6/9) | `tmove 1 0` — [target 1] (0,1-1,1) 3X ~42dmg | Targeted [1] BOUNTY HUNTER; Dealt 42 dmg; Enemy cast BOUNTY HUNTER: TONIC SWIG; Enemy healed 28 HP |
| 205 | 14 | `combat` | 255/270hp +65shd 42atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 2/6), [2]FAN HAMMER(T3 7/16) | [0]CANYON BRUTE 255/255hp (3/10) · [1]*BOUNTY HUNTER 196/210hp (6/9,0/9) | `tmove 1 0` — (2,1-3,1) 3D +3dynamite | Enemy cast BOUNTY HUNTER: SNIPE; Blocked 26 dmg |
| 206 | 14 | `combat` | 255/270hp +39shd 42atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 2/6), [2]FAN HAMMER(T3 10/16) | [0]CANYON BRUTE 255/255hp (3/10) · [1]*BOUNTY HUNTER 196/210hp (0/9,3/9) | `tmove 1 5` — (4,3-5,3) 3D +3dynamite | Cast DUST CLOAK; Healed 15 HP; +1 EXTRA TURN |
| 207 | 14 | `combat` | 270/270hp +68shd 42atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 13/16) | [0]CANYON BRUTE 255/255hp (3/10) · [1]*BOUNTY HUNTER 196/210hp (0/9,3/9) | `tmove 1 1` — (1,4-2,4) 3D FIRE:FAN_HAMMER | Cast FAN HAMMER; Dealt 195 dmg; Blocked 22 dmg |
| 208 | 14 | `combat` | 270/270hp +46shd 42atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 3/6), [2]FAN HAMMER(T3 0/16) | [0]CANYON BRUTE 255/255hp (3/10) · [1]*BOUNTY HUNTER 1/210hp (0/9,3/9) | `tmove 1 6` — (4,3-4,4) 3G+3C +3gold FIRE:DUST_CLOAK | Cast DUST CLOAK; Dealt 1 dmg; KO'd BOUNTY HUNTER; Blocked 22 dmg |
| 209 | 14 | `combat` | 270/270hp +53shd 42atk · [0]SNAP SHOT(T1 5/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 3/16) | [0]*CANYON BRUTE 255/255hp (3/10) | `move 1` — (1,3-2,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 111 dmg |
| 210 | 14 | `combat` | 270/270hp +53shd 42atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 3/16) | [0]*CANYON BRUTE 144/255hp (6/10) | `move 4` — (3,2-4,2) 4T +TURN | +1 EXTRA TURN |
| 211 | 14 | `combat` | 270/270hp +53shd 42atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 6/16) | [0]*CANYON BRUTE 144/255hp (6/10) | `tmove 0 5` — (2,2-3,2) 3X ~42dmg | Dealt 42 dmg; Blocked 22 dmg |
| 212 | 14 | `combat` | 270/270hp +31shd 42atk · [0]SNAP SHOT(T1 2/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 6/16) | [0]*CANYON BRUTE 102/255hp (6/10) | `tmove 0 8` — (3,5-3,6) 3C +3cactus | Enemy cast CANYON BRUTE: HEAVY BLAST; Blocked 28 dmg |
| 213 | 14 | `combat` | 270/270hp +3shd 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]FAN HAMMER(T3 4/16) | [0]*CANYON BRUTE 102/255hp (0/10) | `move 1` — (2,2-2,3) 3D +3dynamite | Took 23 dmg (3 blocked) |
| 214 | 14 | `combat` | 247/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]FAN HAMMER(T3 7/16) | [0]*CANYON BRUTE 102/255hp (3/10) | `move 4` — (3,7-4,7) 3S | (3,7-4,7) 3S |
| 215 | 14 | `combat` | 247/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]FAN HAMMER(T3 7/16) | [0]*CANYON BRUTE 102/255hp (6/10) | `move 0` — (0,3-1,3) 3T | (0,3-1,3) 3T |
| 216 | 14 | `combat` | 247/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]FAN HAMMER(T3 7/16) | [0]*CANYON BRUTE 102/255hp (9/10) | `tmove 0 0` — (0,2-0,3) 3S | Took 22 dmg |
| 217 | 14 | `combat` | 225/270hp 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 1/6), [2]FAN HAMMER(T3 7/16) | [0]*CANYON BRUTE 102/255hp (9/10) | `move 9` — (4,4-5,4) 5C +TURN FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 45 HP; +1 EXTRA TURN |
| 218 | 14 | `combat` | 270/270hp +29shd 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 7/16) | [0]*CANYON BRUTE 102/255hp (9/10) | `move 5` — (5,3-6,3) 3S+4T +TURN | +1 EXTRA TURN |
| 219 | 14 | `combat` | 270/270hp +29shd 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 7/16) | [0]*CANYON BRUTE 102/255hp (9/10) | `tmove 0 1` — (2,0-3,0) 3S | (2,0-3,0) 3S |
| 220 | 14 | `combat` | 270/270hp +29shd 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 7/16) | [0]*CANYON BRUTE 102/255hp (9/10) | `move 3` — (0,3-1,3) 5D +TURN +5dynamite | +1 EXTRA TURN |
| 221 | 14 | `combat` | 270/270hp +29shd 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 12/16) | [0]*CANYON BRUTE 102/255hp (9/10) | `tmove 0 0` — (2,2-3,2) 4C +TURN +4cactus | +1 EXTRA TURN |
| 222 | 14 | `combat` | 270/270hp +29shd 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 4/6), [2]FAN HAMMER(T3 12/16) | [0]*CANYON BRUTE 102/255hp (9/10) | `tmove 0 2` — (2,7-3,7) 3S | Enemy cast CANYON BRUTE: HEAVY BLAST; Blocked 28 dmg |
| 223 | 14 | `combat` | 270/270hp +1shd 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]FAN HAMMER(T3 10/16) | [0]*CANYON BRUTE 102/255hp (0/10) | `tmove 0 2` — (4,2-5,2) 3X ~42dmg | Dealt 42 dmg |
| 224 | 14 | `combat` | 270/270hp +1shd 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]FAN HAMMER(T3 10/16) | [0]*CANYON BRUTE 60/255hp (3/10) | `tmove 0 2` — (2,2-3,2) 4D +TURN +4dynamite | +1 EXTRA TURN |
| 225 | 14 | `combat` | 270/270hp +1shd 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]FAN HAMMER(T3 14/16) | [0]*CANYON BRUTE 60/255hp (3/10) | `tmove 0 1` — (4,7-5,7) 3D FIRE:FAN_HAMMER | Cast FAN HAMMER; Dealt 60 dmg; KO'd CANYON BRUTE; Cleared Lv 14 -> bounty_draft |
| 226 | 14 | `bounty_draft` | 270/270hp +1shd 42atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 2/6), [2]FAN HAMMER(T3 1/16) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 15 (HP 270->270) |
| 227 | 15 | `combat` | 270/270hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 0/16) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 16` — [target 1] (6,0-6,1) 3X ~44dmg | Targeted [1] DYNAMITE KID; Dealt 44 dmg |
| 228 | 15 | `combat` | 270/270hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 0/16) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]*DYNAMITE KID 139/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 0` — (0,5-1,5) 3T | (0,5-1,5) 3T |
| 229 | 15 | `combat` | 270/270hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 0/16) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,0/10) · [1]*DYNAMITE KID 139/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 0` — (0,6-0,7) 3S | Took 23 dmg |
| 230 | 15 | `combat` | 247/270hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 0/16) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,3/10) · [1]*DYNAMITE KID 139/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `move 2` — (2,0-3,0) 3S | Took 23 dmg |
| 231 | 15 | `combat` | 224/270hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 0/16) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,3/10) · [1]*DYNAMITE KID 139/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 8` — (4,6-5,6) 3G +3gold | (4,6-5,6) 3G +3gold |
| 232 | 15 | `combat` | 224/270hp 44atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 0/16) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,6/10) · [1]*DYNAMITE KID 139/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 1 5` — (3,7-4,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 127 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 233 | 15 | `combat` | 206/270hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 0/16) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,9/10) · [1]*DYNAMITE KID 12/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 2` — (1,2-2,2) 4T +TURN | +1 EXTRA TURN |
| 234 | 15 | `combat` | 206/270hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 0/16) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,9/10) · [1]*DYNAMITE KID 12/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 7` — (3,3-4,3) 3D +3dynamite | Enemy cast EL DIABLO - BANDIT BOSS: DIABLO CURSE; Took 55 dmg |
| 235 | 15 | `combat` | 151/270hp 44atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 3/16) | [0]EL DIABLO - BANDIT BOSS 506/506hp (3/9,0/10) · [1]*DYNAMITE KID 12/183hp (3/8) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 1 0` — (1,4-2,4) 3X ~44dmg | Dealt 12 dmg; KO'd DYNAMITE KID |
| 236 | 15 | `combat` | 151/270hp 44atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 3/16) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (3/9,3/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 0 0` — (1,4-1,5) 3D +3dynamite | (1,4-1,5) 3D +3dynamite |
| 237 | 15 | `combat` | 151/270hp 44atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 6/16) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (6/9,3/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 0 4` — (4,3-4,4) 3T | Took 24 dmg |
| 238 | 15 | `combat` | 127/270hp 44atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 6/16) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (6/9,3/10) · [2]RATTLER BANDIT 176/176hp (6/8) | `tmove 2 6` — [target 2] (4,4-4,5) 3X ~44dmg | Targeted [2] RATTLER BANDIT; Dealt 44 dmg; +1 EXTRA TURN |
| 239 | 15 | `combat` | 127/270hp 44atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 6/16) | [0]EL DIABLO - BANDIT BOSS 506/506hp (6/9,3/10) · [2]*RATTLER BANDIT 132/176hp (6/8) | `tmove 2 9` — (4,1-5,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 127 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 240 | 15 | `combat` | 109/270hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 6/16) | [0]EL DIABLO - BANDIT BOSS 506/506hp (6/9,6/10) · [2]*RATTLER BANDIT 5/176hp (0/8) | `tmove 2 1` — (1,4-2,4) 3X ~44dmg | Dealt 5 dmg; KO'd RATTLER BANDIT; Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY, EL DIABLO - BANDIT BOSS: DIABLO CURSE; Took 85 dmg |
| 241 | 15 | `combat` | 24/270hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]FAN HAMMER(T3 9/16) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (4/9,0/10) | `move 0` — (5,2-5,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 57 HP |
| 242 | 15 | `combat` | 81/270hp +32shd 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]FAN HAMMER(T3 9/16) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (7/9,0/10) | `tmove 0 0` — (1,2-1,3) 3C FIRE:DUST_CLOAK | Cast DUST CLOAK; Healed 57 HP |
| 243 | 15 | `combat` | 138/270hp +64shd 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 9/16) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (7/9,0/10) | `tmove 0 0` — (1,2-2,2) 3D +3dynamite | (1,2-2,2) 3D +3dynamite |
| 244 | 15 | `combat` | 138/270hp +64shd 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 12/16) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (7/9,3/10) | `move 7` — (2,6-2,7) 4T +TURN | +1 EXTRA TURN |
| 245 | 15 | `combat` | 138/270hp +64shd 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 12/16) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (7/9,3/10) | `move 2` — (1,4-1,5) 3D+3S +3dynamite | Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY; Blocked 34 dmg |
| 246 | 15 | `combat` | 138/270hp +30shd 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 15/16) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,3/10) | `tmove 0 2` — (1,5-1,6) 3X ~44dmg | Dealt 44 dmg |
| 247 | 15 | `combat` | 138/270hp +30shd 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 15/16) | [0]*EL DIABLO - BANDIT BOSS 462/506hp (0/9,6/10) | `tmove 0 0` — (2,5-3,5) 4S +TURN | +1 EXTRA TURN |
| 248 | 15 | `combat` | 138/270hp +30shd 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 15/16) | [0]*EL DIABLO - BANDIT BOSS 462/506hp (0/9,6/10) | `move 2` — (2,6-2,7) 3D FIRE:FAN_HAMMER | Cast FAN HAMMER; Dealt 223 dmg |
| 249 | 15 | `combat` | 138/270hp +30shd 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 2/16) | [0]*EL DIABLO - BANDIT BOSS 239/506hp (3/9,6/10) | `move 0` — (0,6-1,6) 3D +3dynamite | (0,6-1,6) 3D +3dynamite |
| 250 | 15 | `combat` | 138/270hp +30shd 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 5/16) | [0]*EL DIABLO - BANDIT BOSS 239/506hp (3/9,9/10) | `move 1` — (3,5-3,6) 4S +TURN | +1 EXTRA TURN |
| 251 | 15 | `combat` | 138/270hp +30shd 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 5/16) | [0]*EL DIABLO - BANDIT BOSS 239/506hp (3/9,9/10) | `tmove 0 3` — (2,5-2,6) 3X ~44dmg | Dealt 44 dmg |
| 252 | 15 | `combat` | 138/270hp +30shd 44atk · [0]SNAP SHOT(T1 3/6), [1]DUST CLOAK(T1 0/6), [2]FAN HAMMER(T3 5/16) | [0]*EL DIABLO - BANDIT BOSS 195/506hp (3/9,9/10) | `tmove 0 5` — (4,4-5,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 127 dmg; Took 12 dmg (30 blocked) |
| 253 | 15 | `combat` | 126/270hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]FAN HAMMER(T3 5/16) | [0]*EL DIABLO - BANDIT BOSS 68/506hp (6/9,9/10) | `move 4` — (5,0-6,0) 3S | (5,0-6,0) 3S |
| 254 | 15 | `combat` | 126/270hp 44atk · [0]SNAP SHOT(T1 0/6), [1]DUST CLOAK(T1 3/6), [2]FAN HAMMER(T3 5/16) | [0]*EL DIABLO - BANDIT BOSS 68/506hp (6/9,9/10) | `tmove 0 2` — (3,2-4,2) 3T | Cast SNAP SHOT; Dealt 68 dmg; KO'd EL DIABLO - BANDIT BOSS; Cleared Lv 15 -> VICTORY! |

<details>
<summary>Board States & Raw JSON Replies by Turn (254 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":0} -> move 0 | tok=845p(384c)+5o 385ms
  r0:TGXDSSXX r1:XDDXDCGG r2:GSSGSSGD r3:TTXCDGSS r4:XDGXTGGC r5:GDCTDXTC r6:DTGXSSTX
#002 Lv01 T02 [combat] reply={"m":6} -> move 6 | tok=834p(384c)+5o 508ms
  r0:TCDGGSXX r1:XGXXTCGG r2:GSSGSSGD r3:TTXCDGSS r4:XDGXTGGC r5:GDCTDXTC r6:DTGXSSTX
#003 Lv01 T03 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=824p(384c)+9o 487ms
  r0:TCDGGSSX r1:XGXXTCSG r2:GSSGSSDD r3:TTXCDSTS r4:XDGXTGXC r5:GDCTDXTC r6:DTGXSSTX
#004 Lv01 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=747p(384c)+9o 492ms
  r0:TCDGGCSX r1:XGXXTTCG r2:GSSGSXDD r3:TTXCDCTS r4:XDGXTGXC r5:GDCTDXTC r6:DTGXSSTX
#005 Lv01 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=785p(384c)+9o 521ms
  r0:TCXDGCSX r1:GCDXTTCG r2:GSSXSXDD r3:TTXCDCTS r4:XDGXTGXC r5:GDCTDXTC r6:DTGXSSTX
#006 Lv01 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=742p(384c)+9o 542ms
  r0:TCXGGCSX r1:GCDGTTCG r2:GSSXSXDD r3:TTCXDCTS r4:XDGDTGXC r5:GDCTDXTC r6:DTGXSSTX
#007 Lv01 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=826p(384c)+9o 527ms
  r0:TSTSXSSX r1:GCXTGCCG r2:GCDGTTDD r3:TTCGDCTS r4:XDGDTGXC r5:GDCTDXTC r6:DTGXSSTX
#008 Lv01 T07 [bounty_draft] reply={"p":2} -> pick 2 | tok=661p(384c)+5o 507ms
#009 Lv02 T01 [combat] reply={"m":1} -> move 1 | tok=828p(384c)+5o 493ms
  r0:TSXXGCGX r1:CGTTGXDS r2:DDSDSGXT r3:XSSDGDCD r4:DCDGTDCT r5:XGGXDTGC r6:TDCCSSCC
#010 Lv02 T02 [combat] reply={"m":9} -> move 9 | tok=854p(384c)+5o 474ms
  r0:TSSCGCGX r1:CGGTCXDS r2:DDSDCSXT r3:XSSDGDCD r4:DCDGTDCT r5:XGGXDTGC r6:TDCCSSCC
#011 Lv02 T03 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=895p(384c)+9o 523ms
  r0:TSSCGCGX r1:CGGTCXXS r2:DDSDCSXT r3:XSSDGDGD r4:DCDGTDGT r5:XGGXDTDG r6:TDCCSSXC
#012 Lv02 T04 [combat] reply={"m":6} -> move 6 | tok=854p(384c)+5o 591ms
  r0:TSSCXCDD r1:CGGTTXCS r2:DDSDTSDT r3:XSSDGDGD r4:DCDGTDGT r5:XGGXDTDG r6:TDCCSSXC
#013 Lv02 T05 [combat] reply={"m":1} -> move 1 | tok=883p(384c)+5o 715ms
  r0:TCCXXCDD r1:CGXSTXCS r2:DGGDTSDT r3:XDSDGDGD r4:DSSCTDGT r5:XCXTDTDG r6:TDCCSSXC
#014 Lv02 T05 [bounty_draft] reply={"p":0} -> pick 0 | tok=653p(384c)+5o 462ms
#015 Lv03 T01 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=784p(384c)+9o 493ms
  r0:GXDSGDCS r1:CGDSCSTC r2:SGCGXTCD r3:SDCCXGGD r4:DXXSGXTS r5:TXTSCTCG r6:CTDGDXXT
#016 Lv03 T02 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=860p(384c)+9o 485ms
  r0:GXTGGTTS r1:CGDSTDCC r2:SGDSXSTD r3:SDCGSTCD r4:DXXSCGTS r5:TXTSDTCG r6:CTDGDXXT
#017 Lv03 T03 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=847p(384c)+9o 513ms
  r0:GXTDGTTS r1:CGDGTDCC r2:SGDCXSTD r3:SDCXGTCD r4:DXXDCGTS r5:TXTGDTCG r6:CTDGDXXT
#018 Lv03 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=808p(384c)+9o 478ms
  r0:DDSXDGXS r1:GTSSGDCC r2:CCTDGSTD r3:SGGCDTCD r4:SGTCCGTS r5:TXTGDTCG r6:CTDGDXXT
#019 Lv03 T05 [combat] reply={"m":5} -> move 5 | tok=860p(384c)+5o 486ms
  r0:DGXSSDXS r1:GDGXSXCC r2:CTSSCSTD r3:SCGDGTCD r4:SGSCTGTS r5:TXSGDTCG r6:CTDGDXXT
#020 Lv03 T06 [combat] reply={"m":2} -> move 2 | tok=855p(384c)+5o 516ms
  r0:DGTDXDXS r1:GDXSCXCC r2:CTGXGCTD r3:SCGDGTCD r4:SGSCTGTS r5:TXSGDTCG r6:CTDGDXXT
#021 Lv03 T07 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=897p(384c)+9o 504ms
  r0:DGTDXDTD r1:GDXSXDXS r2:CTGXGXTD r3:SCGDGTCD r4:SGSCTGTS r5:TXSGDTCG r6:CTDGDXXT
#022 Lv03 T08 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=833p(384c)+9o 507ms
  r0:DGXDTXCD r1:GDTDXDTS r2:CTGSGDTD r3:SCGDGTCD r4:SGSCTGTS r5:TXSGDTCG r6:CTDGDXXT
#023 Lv03 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=822p(384c)+9o 489ms
  r0:DGXDTXXD r1:GDTDXDGS r2:CTGSGDSD r3:SCGDGCDD r4:SGSCTGCS r5:TXSGDTCG r6:CTDGDXXT
#024 Lv03 T10 [combat] reply={"m":0} -> move 0 | tok=817p(384c)+5o 485ms
  r0:DGXDTGSD r1:GDTDTSCS r2:CTGSGTXD r3:SCGDGSXD r4:SGSCTGGS r5:TXSGDTSG r6:CTDGDXXT
#025 Lv03 T11 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=798p(384c)+9o 505ms
  r0:DGXDTSDC r1:GDTDTDSS r2:CTGSGGCT r3:SCGDGTXS r4:SGSCTSXT r5:TXSGDTSS r6:CTDGDXXT
#026 Lv03 T12 [combat] reply={"m":0} -> move 0 | tok=840p(384c)+5o 492ms
  r0:DGXXTSXC r1:GDTCTDSS r2:CTGXGGDT r3:SCGSGTDS r4:SGSCTSST r5:TXSGDTCS r6:CTDGDXST
#027 Lv03 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=828p(384c)+9o 502ms
  r0:DGXCDXXG r1:GDTXTGXC r2:CTXCTDDT r3:SCGSGTDS r4:SGSCTSST r5:TXSGDTCS r6:CTDGDXST
#028 Lv03 T13 [bounty_draft] reply={"p":1} -> pick 1 | tok=655p(384c)+5o 496ms
#029 Lv04 T01 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=883p(384c)+9o 507ms
  r0:XGTCTDDT r1:GCSTGXCT r2:DSSCDGGD r3:CTGCXCXC r4:DTXTCXDX r5:SDTSSDDX r6:XXTCGCGT
#030 Lv04 T02 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=841p(384c)+9o 516ms
  r0:XGGTSSGT r1:GCSTGCDT r2:DSTCGXCD r3:CTGSDGGC r4:DTXTCCDX r5:SDTSSDDX r6:XXTCGCGT
#031 Lv04 T03 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=784p(384c)+9o 484ms
  r0:XTGTSSGT r1:GSSTGCDT r2:DCSCGXCD r3:GXGSDGGC r4:DXXTCCDX r5:SDTSSDDX r6:XXTCGCGT
#032 Lv04 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=807p(384c)+9o 490ms
  r0:XXDCSSGT r1:GDDTGCDT r2:DCTCGXCD r3:GTGGDGGC r4:DSXTCCDX r5:SCTSSDDX r6:XDTCGCGT
#033 Lv04 T05 [combat] reply={"t":0,"m":13} -> tmove 0 13 | tok=917p(384c)+9o 488ms
  r0:XTCCSDST r1:GDDCSSGT r2:DCDTGCDD r3:GTTCDXCC r4:DSXTCCDX r5:SCTSSDDX r6:XDTCGCGT
#034 Lv04 T06 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=913p(384c)+9o 524ms
  r0:XTXCSDST r1:GDTCSSGT r2:DCGTGCDD r3:GTCCDXCC r4:DSCXCCDX r5:SCDSSDDX r6:XDDCGCGT
#035 Lv04 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=808p(384c)+9o 467ms
  r0:XTXTTSXG r1:GDXCSDDT r2:DCTCSDGT r3:GTGTGSDD r4:DSCXDXSX r5:SCDSSDGX r6:XDDCGCGT
#036 Lv04 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=804p(384c)+9o 530ms
  r0:DSGDTSXG r1:GDTCGDDT r2:DCTCXDGT r3:GTGTGSDD r4:DSCXDXSX r5:SCDSSDGX r6:XDDCGCGT
#037 Lv04 T09 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=765p(384c)+9o 487ms
  r0:CSGDTDTX r1:TGTCGSXG r2:XCTCXDDT r3:GTGTGSGT r4:DSCXDXSX r5:SCDSSDGX r6:XDDCGCGT
#038 Lv04 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=761p(384c)+9o 484ms
  r0:CSGSTSSD r1:TGTDTGCX r2:XCTCGGCG r3:GTGCXSST r4:DSCTGCTT r5:SCDXSDDX r6:XDDCGCST
#039 Lv04 T11 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=889p(384c)+9o 496ms
  r0:CSGTXSGD r1:TGTGSDDX r2:XCTXGGDG r3:GTGTXSST r4:DSTDGCTT r5:SCDXSDDX r6:XDDCGCST
#040 Lv04 T11 [bounty_draft] reply={"p":2} -> pick 2 | tok=662p(384c)+5o 496ms
#041 Lv05 T01 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=839p(384c)+9o 527ms
  r0:TCTXSSGX r1:SCGSCGGT r2:STTSCCSX r3:GGXXTGDX r4:DDSTXXCD r5:DSCGXTDG r6:SSDTDSXC
#042 Lv05 T02 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=869p(384c)+9o 540ms
  r0:TCTDSXGC r1:SCGXSSGC r2:STTSCGSD r3:GGXSCCDT r4:DDSTTGCD r5:DSCGXTDG r6:SSDTDSXC
#043 Lv05 T03 [combat] reply={"m":2} -> move 2 | tok=840p(384c)+5o 531ms
  r0:TCTCTSGC r1:SCGDSSGC r2:STTCCGSD r3:GGXDCCDT r4:DDSTTGCD r5:DSCGXTDG r6:SSDTDSXC
#044 Lv05 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=812p(384c)+9o 499ms
  r0:TCTGXDTG r1:SCGCGSTX r2:STTDSTDT r3:GGXDCXST r4:DDSTTGDC r5:DSCGXTSG r6:SSDTDSXC
#045 Lv05 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=835p(384c)+9o 521ms
  r0:TDDXDDTG r1:SSTCXSTX r2:SDTDSTDT r3:GCXDCXST r4:DCDTTGDC r5:DTCGXTSG r6:SGDTDSXC
#046 Lv05 T06 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=791p(384c)+9o 572ms
  r0:TDXDTDTG r1:SSTGDGTX r2:SDTCXSDT r3:GCXDSTST r4:DCDDCXDC r5:DTCGXGSG r6:SGDTDSXC
#047 Lv05 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=864p(384c)+9o 601ms
  r0:TDXDGSDG r1:SSTGSDTX r2:SDTCDGTT r3:GCXDXTDT r4:DCDDTCDC r5:DTCGDGSG r6:SGDTDSXC
#048 Lv05 T08 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=748p(384c)+9o 517ms
  r0:TDXSGSDX r1:SSTDSDXX r2:SDTXCGTS r3:GCXDXTDG r4:DCDGTCDC r5:DTCGDGSG r6:SGDTDSXC
#049 Lv05 T09 [combat] reply={"m":0} -> move 0 | tok=700p(384c)+5o 478ms
  r0:TDXDCSDX r1:SSXDGDXX r2:SDTCSGTS r3:GCTXCTDG r4:DCGSTCDC r5:DTCGDGSG r6:SGDTDSXC
#050 Lv05 T10 [combat] reply={"m":2} -> move 2 | tok=795p(384c)+5o 483ms
  r0:TTSDCSDX r1:SCXDGDXX r2:SGCCSGTS r3:GDXXCTDG r4:DSCSTCDC r5:DDGGDGSG r6:SGDTDSXC
#051 Lv05 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=722p(384c)+9o 479ms
  r0:GCGSCSDX r1:DTSDGDXX r2:TGXDSGTS r3:GGXXCTDG r4:DSCSTCDC r5:SDGGDGSG r6:TGDTDSXC
#052 Lv05 T12 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=747p(384c)+9o 543ms
  r0:DDCSCSDX r1:GXCSGDXX r2:DCGDSGTS r3:TTSDCTDG r4:GGXXTCDC r5:DGXCDGSG r6:TDDTDSXC
#053 Lv05 T13 [combat] reply={"m":3} -> move 3 | tok=829p(384c)+5o 560ms
  r0:TSXTDDTD r1:GXTGGSDX r2:DCSSDDTS r3:TTSDCTDG r4:GGXXTCDC r5:DGXCDGSG r6:TDDTDSXC
#054 Lv05 T14 [combat] reply={"m":0} -> move 0 | tok=764p(384c)+5o 502ms
  r0:TSXTCXTD r1:GXTGDDCX r2:DCSSGSGS r3:TTSDCTTG r4:GGXXTCTC r5:DGXCDGSG r6:TDDTDSXC
#055 Lv05 T15 [combat] reply={"m":5} -> move 5 | tok=855p(384c)+5o 490ms
  r0:TSGDDXTD r1:GXXDDSGD r2:DCTTXTTX r3:TTSGCXCS r4:GGXXCCTC r5:DGXCDGSG r6:TDDTDSXC
#056 Lv05 T16 [combat] reply={"m":5} -> move 5 | tok=835p(384c)+5o 515ms
  r0:TSGDSCGS r1:GXXDDXTD r2:DCTTDSGD r3:TTSGXTTX r4:GGXXCXTS r5:DGXCDGSG r6:TDDTDSXC
#057 Lv05 T17 [combat] reply={"m":7} -> move 7 | tok=865p(384c)+5o 482ms
  r0:XGSDDSGS r1:TSCSSCTD r2:GXGDDXGD r3:DCXDDSTX r4:GGSGCTTS r5:DGXCDGSG r6:TDDTDSXC
#058 Lv05 T18 [combat] reply={"m":8} -> move 8 | tok=1020p(384c)+5o 506ms
  r0:CGDXDSGS r1:XGXDGCTD r2:TSGXGXGD r3:GGCGTSTX r4:DCGSCTTS r5:DGCCDGSG r6:TDDTDSXC
#059 Lv05 T19 [combat] reply={"m":0} -> move 0 | tok=885p(384c)+5o 492ms
  r0:GXCXDSGS r1:CGSDGCTD r2:XGXXGXGD r3:TSDCTSTX r4:DCXSCTTS r5:DGCCDGSG r6:TDDTDSXC
#060 Lv05 T19 [power_draft] reply={"p":0} -> pick 0 | tok=694p(384c)+5o 494ms
#061 Lv06 T01 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=851p(384c)+9o 494ms
  r0:XCCGSTXG r1:XDXSDDSC r2:CDTTCXTT r3:XXCCGDTT r4:CTCSSXDG r5:SXXTDDSS r6:CCXTDXDC
#062 Lv06 T02 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=894p(384c)+9o 511ms
  r0:DCGGTTDG r1:TDCGSTXC r2:GDXSSDST r3:CXTTDXTT r4:CTCSGDTG r5:SXXTSXSS r6:CCXTDXDC
#063 Lv06 T03 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=882p(384c)+9o 492ms
  r0:CDGTCSGT r1:TGCGTDDG r2:GCXSSCDC r3:CXTTSCXT r4:CTCSDDSG r5:SXXTGTTS r6:CCXTSDSC
#064 Lv06 T04 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=897p(384c)+9o 480ms
  r0:CDGDTTDS r1:TGCSDDTT r2:GCXDCSGG r3:CXTGCCXT r4:CTCTDDSG r5:SXXGGTTS r6:CCXSSDSC
#065 Lv06 T05 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=899p(384c)+9o 414ms
  r0:CDGXXSCG r1:TGCDTSDS r2:GCXSDDGG r3:CXTDCSXT r4:CTCGCCSG r5:SXXTDDTS r6:CCXGGTDC
#066 Lv06 T06 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=893p(384c)+9o 482ms
  r0:XDGCXSCG r1:XGCXTSDS r2:SGXSSDGG r3:CXTXCSXT r4:TTCGCCSG r5:SXXTDDTS r6:CCXGGTDC
#067 Lv06 T07 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=983p(384c)+9o 491ms
  r0:XDGXDXCG r1:XGCCXGDS r2:SGXXTXGG r3:CXTXCDXT r4:TTCGCCSG r5:SXXTDDTS r6:CCXGGTDC
#068 Lv06 T08 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=867p(384c)+9o 500ms
  r0:XDGTDXCG r1:XGCSCGDS r2:SGXXTXGG r3:CXTSCDXT r4:TTCGCCSG r5:SXXTDDTS r6:CCXGGTDC
#069 Lv06 T09 [combat] reply={"m":1} -> move 1 | tok=993p(384c)+5o 498ms
  r0:DGXDXXCG r1:XDGGCGDS r2:SGGTCTGG r3:CGCSSCXT r4:TXTSXCSG r5:STCGTDTS r6:CCXGGTDC
#070 Lv06 T10 [combat] reply={"m":1} -> move 1 | tok=940p(384c)+5o 507ms
  r0:DSTCXXCG r1:XCXDCGDS r2:SCGTCTGG r3:CDCSSCXT r4:TXTSXCSG r5:STCGTDTS r6:CCXGGTDC
#071 Lv06 T11 [combat] reply={"m":0} -> move 0 | tok=915p(384c)+5o 479ms
  r0:DSTCDSTS r1:XCXDCXCG r2:SCGTCTDS r3:CDCSSCXT r4:TXTSXCSG r5:STCGTDTS r6:CCXGGTDC
#072 Lv06 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=895p(384c)+9o 401ms
  r0:DSXCDCXS r1:XCXDXSCG r2:SCGDSXDS r3:CDCSSCXT r4:TXTSXCSG r5:STCGTDTS r6:CCXGGTDC
#073 Lv06 T13 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=873p(384c)+9o 531ms
  r0:DXSXDCXS r1:CSSCGSCG r2:SCGDSXDS r3:CDCGSCXT r4:TXTDXCSG r5:STCGTDTS r6:CCXGGTDC
#074 Lv06 T14 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=827p(384c)+9o 568ms
  r0:GXSXDCXS r1:CSCCGSCG r2:DGXDSXDS r3:DDCGSCXT r4:TXTDXCSG r5:STCGTDTS r6:CCXGGTDC
#075 Lv06 T15 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=873p(384c)+9o 507ms
  r0:GXSSXTCS r1:CSCCSGCG r2:DGXDSXDS r3:DDCGDCXT r4:TXTDXCSG r5:STCGTDTS r6:CCXGGTDC
#076 Lv06 T16 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=827p(384c)+9o 490ms
  r0:TDXGXTCS r1:GXSXSGCG r2:CSCGSXDS r3:DGXSDCXT r4:DDCCXCSG r5:TXTDTDTS r6:STXDGTDC
#077 Lv06 T17 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=788p(384c)+9o 502ms
  r0:TDSXTTCS r1:GDSGXGCG r2:CSCGTXDS r3:DGXSDCXT r4:DDCCXCSG r5:TXTDTDTS r6:STXDGTDC
#078 Lv06 T18 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=908p(384c)+9o 510ms
  r0:CGGCSTCS r1:TGTDDGCG r2:GSDGGXDS r3:GSGGDCXT r4:DXCSXCSG r5:TSTDTDTS r6:STXDGTDC
#079 Lv06 T18 [bounty_draft] reply={"p":1} -> pick 1 | tok=689p(384c)+5o 591ms
#080 Lv07 T01 [combat] reply={"m":8} -> move 8 | tok=959p(384c)+5o 476ms
  r0:CCDTGXTD r1:XCSSGCCD r2:XTTSTSCC r3:CSGTSXGD r4:GTGGXGDD r5:DGCDCTGC r6:SSDGTXSX
#081 Lv07 T02 [combat] reply={"m":9} -> move 9 | tok=924p(384c)+5o 506ms
  r0:STTSGXTD r1:CCDTGCCD r2:XCSSTSCC r3:XTTSSXGD r4:CSGTXGDD r5:DTCDCTGC r6:SSDGTXSX
#082 Lv07 T03 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=921p(384c)+9o 406ms
  r0:STTDTCCD r1:CCGCSXTD r2:XCTGSCXC r3:XTTSXDTD r4:CSGTDDCD r5:DTCDCTCC r6:SSDGTXSX
#083 Lv07 T04 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=946p(384c)+9o 490ms
  r0:STTGGCCD r1:CCGDGCTD r2:XCTCSXXC r3:XTTGCCTD r4:CSGXGDCD r5:DTCTCTCC r6:SSDGTXSX
#084 Lv07 T05 [combat] reply={"m":1,"t":0} -> tmove 0 1 | tok=891p(384c)+9o 508ms
  r0:STXDTCXG r1:CCGCGCGS r2:XCTDSXTC r3:XTXCGGXC r4:CSGGSSTX r5:DTCXGDCC r6:SSDGCXSX
#085 Lv07 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=799p(384c)+9o 482ms
  r0:STXSGTGT r1:CCGDXTDC r2:XCTCTSXX r3:XTXDSXTT r4:CSGCSSTG r5:DTCXGDCS r6:SSDGCXSX
#086 Lv07 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=814p(384c)+9o 499ms
  r0:STXSGTTD r1:CCGDXSSD r2:XCTCTTDC r3:XTXDSSTT r4:CSGCSSTG r5:DTCXGDCS r6:SSDGCXSX
#087 Lv07 T08 [combat] reply={"m":1} -> move 1 | tok=786p(384c)+5o 476ms
  r0:STXSGGCG r1:CCGDCSTD r2:XCTCTGSD r3:XTXDSDDC r4:CSGCSTTG r5:DTCXGDCS r6:SSDGCXSX
#088 Lv07 T09 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=829p(384c)+9o 426ms
  r0:STXSGXGX r1:CCGDGGDG r2:XCTCTSTD r3:XTXDSGSC r4:CSGCSTTG r5:DTCXGDCS r6:SSDGCXSX
#089 Lv07 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=775p(384c)+9o 484ms
  r0:STXSXXSG r1:CCGDGXDX r2:XCTCTSTD r3:XTXDSGSC r4:CSGCSTTG r5:DTCXGDCS r6:SSDGCXSX
#090 Lv07 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=768p(384c)+9o 522ms
  r0:STSGSCGG r1:CCGDTSSX r2:XCTCGXDD r3:XTXDTGTC r4:CSGCSTTG r5:DTCXGDCS r6:SSDGCXSX
#091 Lv07 T12 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=797p(384c)+9o 510ms
  r0:STSGSDSG r1:CCGDCSDX r2:XCTCTCGD r3:XTXDGXDC r4:CSGCSGTG r5:DTCXGDCS r6:SSDGCXSX
#092 Lv07 T13 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=842p(384c)+9o 481ms
  r0:STGCXDSG r1:CCSSCDXX r2:XCTDCSCG r3:XTXDSXSC r4:CSGCCSTG r5:DTCXTDCS r6:SSDGCXSX
#093 Lv07 T14 [combat] reply={"m":0} -> move 0 | tok=917p(384c)+5o 504ms
  r0:STGXXGTG r1:CCSCTGGS r2:XCTSGDCG r3:XTXDGXCC r4:CSGCXSTG r5:DTCXTDCS r6:SSDGCXSX
#094 Lv07 T14 [bounty_draft] reply={"p":0} -> pick 0 | tok=682p(384c)+5o 482ms
#095 Lv08 T01 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=869p(384c)+9o 523ms
  r0:TDXCGTDT r1:TGSTCXSC r2:SDTSCDDX r3:SGDDGTSC r4:TXDGGDXG r5:GSGCSXDC r6:DCSXGXGC
#096 Lv08 T02 [combat] reply={"m":4} -> move 4 | tok=965p(384c)+5o 466ms
  r0:TDXCGGDT r1:TGTTCCSC r2:STTSCXDX r3:SGCDGTSC r4:TXSGGXDG r5:GSGCSDDC r6:DCSXGTGC
#097 Lv08 T03 [combat] reply={"m":5} -> move 5 | tok=909p(384c)+5o 532ms
  r0:DTCXGXGT r1:TDXCGGSC r2:SGTSCXDX r3:SGCDGTSC r4:TXSGGXDG r5:GSGCSDDC r6:DCSXGTGC
#098 Lv08 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=866p(384c)+9o 484ms
  r0:DTCXSCSC r1:TDXCGXSX r2:SGTSCXTG r3:SGCDGTGT r4:TXSGGXSC r5:GSGCSDSX r6:DCSXGTGG
#099 Lv08 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=816p(384c)+9o 472ms
  r0:DTXDGGSC r1:TDCXSTSX r2:SGXCGXTG r3:SGTSCCGT r4:TXCDGTSC r5:GSSCSDSX r6:DCSXGTGG
#100 Lv08 T06 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=864p(384c)+9o 497ms
  r0:SGDSGGSC r1:TDDCSTSX r2:SGGCGXTG r3:STTSCCGT r4:TXCDGTSC r5:GSSCSDSX r6:DCSXGTGG
#101 Lv08 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=804p(384c)+9o 489ms
  r0:XGDGSCSC r1:STSTDXSX r2:TDXSSTTG r3:SSDCGXGT r4:SXGSGTSC r5:GXCDCDSX r6:DCSXGTGG
#102 Lv08 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=789p(384c)+9o 499ms
  r0:CSDGSCSC r1:GXSTDXSX r2:TXXSSTTG r3:SGDCGXGT r4:TTGSGTSC r5:GDCDCDSX r6:DCSXGTGG
#103 Lv08 T09 [combat] reply={"m":1} -> move 1 | tok=825p(384c)+5o 500ms
  r0:CTSGDCSC r1:GSDGSXSX r2:TGXTDTTG r3:SGDCGXGT r4:TTGSGTSC r5:GDCDCDSX r6:DCSXGTGG
#104 Lv08 T10 [combat] reply={"m":4} -> move 4 | tok=902p(384c)+5o 490ms
  r0:CTSGTSDC r1:GSDGDDSX r2:TGXDSXSG r3:SGDCGCGT r4:TTGSGTSC r5:GDCDCDSX r6:DCSXGTGG
#105 Lv08 T11 [combat] reply={"m":0} -> move 0 | tok=908p(384c)+5o 497ms
  r0:CTXSXCDC r1:GSSGTSSX r2:TGXGSXSG r3:SGDCGCGT r4:TTGSGTSC r5:GDCDCDSX r6:DCSXGTGG
#106 Lv08 T12 [combat] reply={"m":2} -> move 2 | tok=904p(384c)+5o 510ms
  r0:CGGDXCDC r1:TXXGTSSX r2:TCXGSXSG r3:SCDCGCGT r4:TTGSGTSC r5:GDCDCDSX r6:DCSXGTGG
#107 Lv08 T13 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=974p(384c)+9o 507ms
  r0:CGGDXSGC r1:TXXGCGDX r2:TCXGTGSG r3:SCDCGCGT r4:TTGSGTSC r5:GDCDCDSX r6:DCSXGTGG
#108 Lv08 T14 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=872p(384c)+9o 487ms
  r0:CGDXXDSS r1:TXGDXXSC r2:TCXGTSCC r3:SCXGDSTX r4:TTDCDGST r5:GDGSXTGX r6:DCSXTTGG
#109 Lv08 T15 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=854p(384c)+9o 481ms
  r0:CGDXSXGG r1:TGSDDSTS r2:TCCGCXTC r3:SCDGTTCX r4:TTDCGDST r5:GDGSTXSX r6:DCSXXTCG
#110 Lv08 T15 [bounty_draft] reply={"p":0} -> pick 0 | tok=681p(384c)+5o 490ms
#111 Lv09 T01 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=953p(384c)+9o 526ms
  r0:GSSCDGCD r1:CCTDDTXG r2:XCSSXTDX r3:GSXSSDDX r4:XXDXXCXG r5:TTDGCSCD r6:TSGXDSCT
#112 Lv09 T02 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=985p(384c)+9o 505ms
  r0:CSSTGGCD r1:GSSCDTXG r2:CCTDDTDX r3:XCSSXDDX r4:GSDSSCXG r5:TTDGCSCD r6:TSGXDSCT
#113 Lv09 T03 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=974p(384c)+9o 482ms
  r0:CSSCSCXD r1:GSSTGGCG r2:CCTCDTXX r3:XCSSXTDX r4:GSDSSCXG r5:TTDGCSCD r6:TSGXDSCT
#114 Lv09 T04 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=859p(384c)+9o 504ms
  r0:CTGSTCXD r1:GSTCSGCG r2:CSXTGTXX r3:XCTCDTDX r4:GCDSXCXG r5:TTDGCSCD r6:TSGXDSCT
#115 Lv09 T05 [combat] reply={"m":0} -> move 0 | tok=848p(384c)+5o 484ms
  r0:CDGSTCXX r1:GCTCSGCC r2:SGXTGTXC r3:XTTCDTDD r4:GSDSXCGG r5:TTDGCSCD r6:TSGXDSCT
#116 Lv09 T06 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=853p(384c)+9o 506ms
  r0:CDGSTDTT r1:GCTCSGXX r2:SGXTGTCS r3:XTTCDTDD r4:GSDSXCGG r5:TTDGCSCD r6:TSGXDSCT
#117 Lv09 T07 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=987p(384c)+9o 645ms
  r0:DDGXGTCG r1:SDXXGGSG r2:XSGGXTDT r3:SXTGGDGD r4:GSTCTSSX r5:DTDCGCSD r6:SDGSDDTC
#118 Lv09 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=918p(384c)+9o 422ms
  r0:DDGGTTCG r1:SDXCGGSG r2:XSGDTTDT r3:SXTGSDGD r4:GSTCTSSX r5:DTDCGCSD r6:SDGSDDTC
#119 Lv09 T09 [combat] reply={"m":7} -> move 7 | tok=901p(384c)+5o 512ms
  r0:DDGSCSXG r1:SDXCXSCG r2:XSGDSTST r3:SXTGGTDD r4:GSTCCDGX r5:DTDCGCSD r6:SDGSDDTC
#120 Lv09 T10 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=836p(384c)+9o 510ms
  r0:DDGDCCSG r1:SDXSDXXG r2:XSGCXGST r3:SXTDSTDD r4:GSTGGTGX r5:DTDCGDSD r6:SDGSDDTC
#121 Lv09 T11 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=832p(384c)+9o 488ms
  r0:DDGTGSDG r1:SDXDCXSG r2:XSGSDGST r3:SXTDSTDD r4:GSTGGTGX r5:DTDCGDSD r6:SDGSDDTC
#122 Lv09 T12 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=861p(384c)+9o 489ms
  r0:DDXXTXDG r1:SDTTGSSG r2:XSGDCXST r3:SXGSDGDD r4:GSXDSTTX r5:DDGCGDSD r6:SDGSDDTC
#123 Lv09 T13 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=878p(384c)+9o 499ms
  r0:CTTXTXDG r1:DSSTGSSG r2:SDCDCXST r3:SSCSDGDD r4:GSTDSTTX r5:DDGCGDSD r6:SDXSDDTC
#124 Lv09 T14 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=864p(384c)+9o 497ms
  r0:CSDGTXDG r1:DSSXGSSG r2:SDCDCXST r3:SSCSDGDD r4:GSTDSTTX r5:DDGCGDSD r6:SDXSDDTC
#125 Lv09 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=831p(384c)+9o 496ms
  r0:CDDGTXDG r1:DXSXGSSG r2:DDCDCXST r3:SGCSDGDD r4:GDTDSTTX r5:DDGCGDSD r6:SCXSDDTC
#126 Lv09 T16 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=789p(384c)+9o 487ms
  r0:DSTGTXDG r1:XGDXGSSG r2:GTSDCXST r3:SCCSDGDD r4:GXTDSTTX r5:DGGCGDSD r6:SCXSDDTC
#127 Lv09 T17 [combat] reply={"m":0} -> move 0 | tok=745p(384c)+5o 534ms
  r0:XDCSTXDG r1:DSTDGSSG r2:XGDXCXST r3:GTSGSGDD r4:SCCXSTTX r5:DXTCGDSD r6:SCXSDDTC
#128 Lv09 T18 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=785p(384c)+9o 472ms
  r0:XTGCTXDG r1:DXGSGSSG r2:XDCSCXST r3:GSTDSGDD r4:SGDXSTTX r5:DTSGGDSD r6:SCTSDDTC
#129 Lv09 T19 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=802p(384c)+9o 409ms
  r0:TTGTTXDG r1:SDGSGSSG r2:DDCSCXST r3:GSTCDGDD r4:SGDXSTTX r5:DTSGGDSD r6:SCTSDDTC
#130 Lv09 T20 [combat] reply={"m":10} -> move 10 | tok=926p(384c)+5o 494ms
  r0:TTCDGDGT r1:SDSTTXDG r2:DDSSGSSG r3:GSTSGXST r4:SGDXSTTX r5:DTSGGDSD r6:SCTSDDTC
#131 Lv09 T21 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=841p(384c)+9o 540ms
  r0:TTSCGDGT r1:SDCSTXDG r2:DDXCGSSG r3:GSTDGXST r4:SGDTXTTX r5:DTSGGDSD r6:SCTSDDTC
#132 Lv09 T22 [combat] reply={"m":1} -> move 1 | tok=845p(384c)+5o 441ms
  r0:TTSXGDST r1:SDSGTXTG r2:DDXTGSSG r3:GSTDGXGT r4:SGDTXTDX r5:DTSGGDTD r6:SCTSDDTC
#133 Lv09 T23 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=946p(384c)+9o 411ms
  r0:TTSXTTGT r1:SDSTDDSG r2:DDXTTXTG r3:GSTDDXGT r4:SGDTXTDX r5:DTSGGDTD r6:SCTSDDTC
#134 Lv09 T23 [bounty_draft] reply={"p":2} -> pick 2 | tok=687p(384c)+5o 384ms
#135 Lv10 T01 [combat] reply={"m":5} -> move 5 | tok=1034p(384c)+5o 404ms
  r0:DXSGCSSC r1:XXTTCGGS r2:STCTXTTG r3:SDXCTGGT r4:DCGSCSCD r5:GGCSSGTX r6:SCCXCSGT
#136 Lv10 T02 [combat] reply={"m":5} -> move 5 | tok=1034p(384c)+5o 589ms
  r0:DXSTDCGG r1:XXTGCGTS r2:STCTCSTC r3:SDXCXGGT r4:DCGSCSCD r5:GGCSSGTX r6:SCCXCSGT
#137 Lv10 T03 [combat] reply={"m":3} -> move 3 | tok=1053p(384c)+5o 491ms
  r0:DXSCGTGG r1:XXTTSCTS r2:STCTTSTC r3:SDXXTGGT r4:DCGSDSCD r5:GGCSSGTX r6:SCCXCSGT
#138 Lv10 T04 [combat] reply={"m":2} -> move 2 | tok=988p(384c)+5o 402ms
  r0:DCDCDTGG r1:XXSCGCTS r2:SXCTSSTC r3:SDXXTGGT r4:DCGSDSCD r5:GGCSSGTX r6:SCCXCSGT
#139 Lv10 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=958p(384c)+9o 510ms
  r0:DCGDTSCG r1:XSDSTDGS r2:SXTTGCTC r3:SDXCTGGT r4:DCGGDSCD r5:GGCSSGTX r6:SCCGCSGT
#140 Lv10 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=954p(384c)+9o 503ms
  r0:DCGDTSCG r1:XSDSXDGS r2:SXTGGCTC r3:SDXCSGGT r4:DCGGDSCD r5:GGCSSGTX r6:SCCGCSGT
#141 Lv10 T07 [combat] reply={"m":9} -> move 9 | tok=1011p(384c)+5o 474ms
  r0:XSGDTSCG r1:XSDSXDGS r2:CDTGGCTC r3:TCDCSGGT r4:SCGGDSCD r5:GGCSSGTX r6:SCCGCSGT
#142 Lv10 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=902p(384c)+9o 519ms
  r0:XDTDTSCG r1:GCGSXDGS r2:GXDGGCTC r3:CXTCSGGT r4:TDDGDSCD r5:SXGSSGTX r6:SDCGCSGT
#143 Lv10 T09 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=908p(384c)+9o 508ms
  r0:XDCGCSCG r1:GTTDTDGS r2:GDDSXCTC r3:CDTCSGGT r4:TCDGDSCD r5:SDGSSGTX r6:SDCGCSGT
#144 Lv10 T10 [combat] reply={"m":4} -> move 4 | tok=836p(384c)+5o 582ms
  r0:XCCGCSCG r1:GSTDTDGS r2:GTDSXCTC r3:CSTCSGGT r4:TDCGDSCD r5:SDGSSGTX r6:STCGCSGT
#145 Lv10 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=832p(384c)+9o 484ms
  r0:XGTSGSCG r1:GSGSGDGS r2:GTCTSCTC r3:CSTSTGGT r4:TDDCXSCD r5:SDTGSGTX r6:STCDDSGT
#146 Lv10 T11 [power_draft] reply={"p":2,"r":0} -> pick 2 0 | tok=720p(384c)+9o 501ms
#147 Lv11 T01 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=998p(384c)+9o 524ms
  r0:SSGDXTDX r1:TXCSTSTX r2:XGTSTTCT r3:XGCXXSXT r4:SXSGTCXG r5:GCXGDDTS r6:GGDCCXSX
#148 Lv11 T02 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=887p(384c)+9o 494ms
  r0:SSGDGXCS r1:TXCSXTDX r2:XGTSTSCX r3:XGCXXSXT r4:SXSGTCXG r5:GCXGDDTS r6:GGDCCXSX
#149 Lv11 T03 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=941p(384c)+9o 506ms
  r0:GSGDDTDC r1:GXCSGTSS r2:XGTSTSCC r3:SGCXXSCT r4:TSSGTCDG r5:GCXGDDTS r6:GGDCCXSX
#150 Lv11 T04 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=907p(384c)+9o 485ms
  r0:GSGCSSTC r1:GXCSGXTS r2:XGTSTSCC r3:SGCXXGCT r4:TSSGTCDG r5:GCXGDDTS r6:GGDCCXSX
#151 Lv11 T05 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=895p(384c)+9o 477ms
  r0:GSGDTCSC r1:GXCCXTSS r2:XGTSGXDC r3:SGCXTSDC r4:TSSGXGCG r5:GCXGTCTS r6:GGDCCXSX
#152 Lv11 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=909p(384c)+9o 491ms
  r0:XSTDTCSC r1:TTDCXTSS r2:GTGSGXDC r3:GGCXTSDC r4:XDTGXGCG r5:TSXGTCTS r6:GXDCCXSX
#153 Lv11 T07 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=898p(384c)+9o 521ms
  r0:TSDDTCSC r1:XTXDXTSS r2:TSDCGXDC r3:GGCXTSDC r4:XDTGXGCG r5:TSXGTCTS r6:GXDCCXSX
#154 Lv11 T08 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=900p(384c)+9o 478ms
  r0:TDCTCCSC r1:TXSDTCSS r2:XGCCGXDC r3:GGCXTSDC r4:XDTGXGCG r5:TSXGTCTS r6:GXDCCXSX
#155 Lv11 T09 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=938p(384c)+9o 502ms
  r0:TDCDSDSC r1:TXCGDTSS r2:XGSTCXDC r3:GGCDTXDC r4:XDCCGSCG r5:TSTGTGTS r6:GXDGTXSX
#156 Lv11 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=903p(384c)+9o 413ms
  r0:TDXTCSXT r1:TXCGTDST r2:XGCTDXDC r3:GGSTCXDT r4:XDCDTSCG r5:TSCGCGTS r6:GXDDTXSX
#157 Lv11 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=895p(384c)+9o 498ms
  r0:TDXXCSXT r1:TXCGGDST r2:XGCCDXDC r3:GGSTCXDT r4:XDCDTSCG r5:TSCGCGTS r6:GXDDTXSX
#158 Lv11 T12 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=880p(384c)+9o 491ms
  r0:TCSXCSXG r1:TDCGGDSG r2:XGCCDXDS r3:GGSTCXDC r4:XDCDTSCG r5:TSCGCGTS r6:GXDDTXSX
#159 Lv11 T13 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=819p(384c)+9o 509ms
  r0:TSCSXSCG r1:TDDXCSDG r2:XGGCDXTS r3:GGSTCXXC r4:XDCDTSCG r5:TSCGCGTS r6:GXDDTXSX
#160 Lv11 T14 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=987p(384c)+9o 586ms
  r0:TSCSSDXG r1:TDDSTTCG r2:XGGDSDDS r3:GGSXCCTC r4:XDCDXGCG r5:TSCGCCTS r6:GXDDTXSX
#161 Lv11 T15 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=902p(384c)+9o 701ms
  r0:TSCSDXDD r1:TDDSSDXG r2:XGGDTTCG r3:GGSXSDDS r4:XDCDXGTG r5:TSCGCCTS r6:GXDDTXSX
#162 Lv11 T15 [bounty_draft] reply={"p":0} -> pick 0 | tok=718p(384c)+5o 465ms
#163 Lv12 T01 [combat] reply={"m":13} -> move 13 | tok=1050p(384c)+5o 406ms
  r0:TGDDCXTX r1:GSTTXDSD r2:XSXCXTGS r3:CXSXCSXC r4:TTGXCCGG r5:XGCCGCDX r6:TGTDDXGD
#164 Lv12 T02 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=1008p(384c)+9o 520ms
  r0:TGCSCXTX r1:GSDDSDSD r2:XSTTDTGS r3:CXXCCSXC r4:TTSXXCGG r5:XGGXXGDX r6:TGTDDXGD
#165 Lv12 T03 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=981p(384c)+9o 502ms
  r0:TGTCXGTX r1:GSCSCXSD r2:XSTTSTGS r3:CXXCCSXC r4:TTSXXCGG r5:XGGXXGDX r6:TGTDDXGD
#166 Lv12 T04 [combat] reply={"m":11} -> move 11 | tok=1064p(384c)+5o 458ms
  r0:TTDXCGXX r1:GGTCCTTD r2:XSCXGTXS r3:CSTCCSCC r4:TTSSCCTG r5:XGGTSDSX r6:TGTDCDXD
#167 Lv12 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=983p(384c)+9o 432ms
  r0:TTXCTXDD r1:GGDGXGXX r2:XSTXCTTD r3:CSTXGTXS r4:TTSSCSTG r5:XGGTSDSX r6:TGTDCDXD
#168 Lv12 T06 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=993p(384c)+9o 511ms
  r0:TTXCDCDX r1:GGDGTGDD r2:XSTXCTTD r3:CSTXGTXS r4:TTSSCSTG r5:XGGTSDSX r6:TGTDCDXD
#169 Lv12 T07 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=1049p(384c)+9o 490ms
  r0:CGCCXCDX r1:TTGCDCDD r2:GGXGTGTD r3:XSDXCTXS r4:CSTXGTTG r5:XGGTCDSX r6:TGTDCDXD
#170 Lv12 T08 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=1037p(384c)+9o 526ms
  r0:TTGGXCDX r1:CGCCDCDD r2:TTXCTGTD r3:XSDXCTXS r4:CSTXGTTG r5:XGGTCDSX r6:TGTDCDXD
#171 Lv12 T09 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=998p(384c)+9o 455ms
  r0:TTGDXCDX r1:CGCDDCDD r2:TTCTTGTD r3:XSDXCTXS r4:CSTCGTTG r5:XGGTCDSX r6:TGTDCDXD
#172 Lv12 T10 [combat] reply={"m":10} -> move 10 | tok=979p(384c)+5o 511ms
  r0:TTGDGCDX r1:CGCDXCDD r2:TTCTDGTD r3:XSDXDTXS r4:CSTGXTTG r5:XGGTDDSX r6:TGTDTDXD
#173 Lv12 T11 [combat] reply={"m":8} -> move 8 | tok=909p(384c)+5o 483ms
  r0:TSGDXXGG r1:CDCSXGDX r2:TTSTTSTD r3:XTCGTCXS r4:CSCGXGTG r5:XSDCDTSX r6:TGTTDTDD
#174 Lv12 T12 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=976p(384c)+9o 505ms
  r0:TSCSDDSD r1:CDGDXDTD r2:TTCSXXDX r3:XTSTTSTD r4:CSCGTCXS r5:XSCGXGTG r6:TGDCDTSX
#175 Lv12 T12 [bounty_draft] reply={"p":0} -> pick 0 | tok=720p(384c)+5o 504ms
#176 Lv13 T01 [combat] reply={"m":13} -> move 13 | tok=1098p(384c)+5o 482ms
  r0:SDXSTCDX r1:XTGTCDST r2:TXTSTCDG r3:CGTXXGSG r4:SCGCSDXT r5:CGCGTXGX r6:DDCGXXTG
#177 Lv13 T02 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=1021p(384c)+9o 542ms
  r0:SDCCTTDX r1:XTDCCSST r2:TXSSTCDG r3:CGXSXCSG r4:SCGTSDDT r5:CGTSTCGX r6:DDTXXGTG
#178 Lv13 T03 [combat] reply={"m":3} -> move 3 | tok=1043p(384c)+5o 453ms
  r0:SDCDTTDX r1:XTDDCSST r2:TXSGTCDG r3:CGXDXCSG r4:SCGDTDDT r5:CGTXTCGX r6:DDTXXGTG
#179 Lv13 T04 [combat] reply={"m":1} -> move 1 | tok=1067p(384c)+5o 778ms
  r0:SDCCSDDX r1:XTDDCSST r2:TXSDSTDG r3:CGDGSCSG r4:SCGDTDDT r5:CGTXSCGX r6:DDTXXGTG
#180 Lv13 T05 [combat] reply={"m":5} -> move 5 | tok=1077p(384c)+5o 520ms
  r0:SDSTSCXX r1:XTDDSDDT r2:TXSDXTDG r3:CGDGTCSG r4:SCGDTDDT r5:CGTXSCGX r6:DDTXXGTG
#181 Lv13 T06 [combat] reply={"m":2,"t":0} -> tmove 0 2 | tok=1053p(384c)+9o 480ms
  r0:SDXXDCXX r1:XTDSSDDT r2:TXSGXTDG r3:CGGSTCSG r4:SCGTTDDT r5:CGTXSCGX r6:DDTXXGTG
#182 Lv13 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=1071p(384c)+9o 542ms
  r0:SSCTGXSX r1:XGXTTGXT r2:TDGDSTDG r3:CGGTTCSG r4:SCDTTDDT r5:CGTCSCGX r6:DDTTXGTG
#183 Lv13 T08 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=978p(384c)+9o 478ms
  r0:SCXCSGDD r1:GGTGSSTT r2:SSDDXSSG r3:XGCTTGDG r4:TDXCGSST r5:CGGTSCGX r6:SGGTXGTG
#184 Lv13 T09 [combat] reply={"m":1} -> move 1 | tok=916p(384c)+5o 480ms
  r0:SXSXTGDD r1:GGTGSSTT r2:SSDDXXSG r3:XGCTTGDG r4:TDXCGSST r5:CGGTSCGX r6:SGGTXGTG
#185 Lv13 T10 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=1151p(384c)+9o 504ms
  r0:SXSXXDTD r1:GGTGDTDT r2:SSDDTGDG r3:XGCTXXTG r4:TDXCTGDT r5:CGGTGCGX r6:SGGTXGTG
#186 Lv13 T11 [combat] reply={"m":2} -> move 2 | tok=921p(384c)+5o 479ms
  r0:SXTSDCTD r1:GXSCXGTT r2:SGTTSTDG r3:XSDTDGTG r4:TGCGTGDT r5:CDXTCCGX r6:SGGDXGTG
#187 Lv13 T12 [combat] reply={"m":0} -> move 0 | tok=933p(384c)+5o 497ms
  r0:SXTSDCCD r1:GXSCXGXT r2:SGTTSDGG r3:XSDTDGXG r4:TGCGTGDT r5:CDXTCCGX r6:SGGDXGTG
#188 Lv13 T13 [combat] reply={"t":2,"m":3} -> tmove 2 3 | tok=891p(384c)+9o 416ms
  r0:SXTSDGCX r1:GXSCXSCD r2:SGTTSCXT r3:XSDTDCXG r4:TGCGTDDT r5:CDXTCCGX r6:SGGDXGTG
#189 Lv13 T14 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=819p(384c)+9o 486ms
  r0:SXTXGGCX r1:GXSCDGCD r2:SGTGXSXT r3:XSDCSCXG r4:TGCXDCDT r5:CDXSGDGX r6:SGGDXGTG
#190 Lv13 T15 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=866p(384c)+9o 541ms
  r0:SXTXSTTX r1:GXSCGCGD r2:SGTGDGTT r3:XSDCXSTG r4:TGCXSCCT r5:CDXSGCCG r6:SGGDXGTG
#191 Lv13 T15 [bounty_draft] reply={"p":2} -> pick 2 | tok=713p(384c)+5o 661ms
#192 Lv14 T01 [combat] reply={"t":2,"m":4} -> tmove 2 4 | tok=913p(384c)+9o 520ms
  r0:DXGCGXDD r1:SDXXGGTS r2:GGCTXDSX r3:GGCSGDDX r4:XTSDXCTS r5:TDSXXCXD r6:XXGDDTGG
#193 Lv14 T02 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=872p(384c)+9o 466ms
  r0:DXGDCSDD r1:SDXCCXTS r2:GGCXTGSX r3:GGCTCDDX r4:XTSSXDTS r5:TDSDXCCD r6:XXGDDTGG
#194 Lv14 T03 [combat] reply={"m":0} -> move 0 | tok=837p(384c)+5o 515ms
  r0:SDTDCSDD r1:XCTXCXTS r2:SSCXTGSX r3:GGDTCDDX r4:XTSSXDTS r5:TDSDXCCD r6:XXGDDTGG
#195 Lv14 T04 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=893p(384c)+9o 490ms
  r0:SCCGTCTD r1:XCTSDSDD r2:SSTDXGTX r3:GGCXGDDX r4:XTDTCDTS r5:TDSDTCCD r6:XXGDDTGG
#196 Lv14 T05 [combat] reply={"t":2,"m":12} -> tmove 2 12 | tok=1042p(384c)+9o 489ms
  r0:SCCSTTGS r1:XCTTSCTD r2:SSTGXGTX r3:GGCGGDDX r4:XTTSCDTS r5:TDSDTCCD r6:XXGXDTGG
#197 Lv14 T06 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=962p(384c)+9o 519ms
  r0:GTSSTGTS r1:SGCTCDGD r2:XCTTCCTX r3:SSTGXDDX r4:GGCSCDTS r5:XTTDTCCD r6:TDSGDTGG
#198 Lv14 T07 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=945p(384c)+9o 492ms
  r0:SXDDXTTS r1:GTSSTCGD r2:SGTTCXTX r3:XCCGXGDX r4:GGCSCCTS r5:XTTDTCCD r6:TDSGDTGG
#199 Lv14 T08 [combat] reply={"t":2,"m":10} -> tmove 2 10 | tok=1084p(384c)+9o 462ms
  r0:CSXDCCDS r1:SSXSCXGD r2:SXCTSCTX r3:XTGSGGDX r4:GCCGCCTS r5:XGCSXCCD r6:TDSGXTGG
#200 Lv14 T09 [combat] reply={"t":2,"m":9} -> tmove 2 9 | tok=1060p(384c)+9o 510ms
  r0:CGCCGGDS r1:SSDDGXGD r2:SXSSCTTX r3:XTDTSTDX r4:GCTSCCTS r5:XGCSXXCD r6:TDSGXTGG
#201 Lv14 T10 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=883p(384c)+9o 492ms
  r0:CGCGTTDS r1:SSDXGCCD r2:SXSTCDDX r3:XTDDGXTX r4:GCTGCTDS r5:XGCDXXCD r6:TDSGXTGG
#202 Lv14 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=853p(384c)+9o 471ms
  r0:CGCGTCCS r1:SSDXGTGS r2:SXSTCDTX r3:XTDDGXTX r4:GCTGCTDS r5:XGCDXXCD r6:TDSGXTGG
#203 Lv14 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=829p(384c)+9o 527ms
  r0:SCXGTCDS r1:CGCXGTTS r2:SXDTCDTX r3:XTDDGXCX r4:GCTGCDGS r5:XGCDXXCD r6:TDSGXTGG
#204 Lv14 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=845p(384c)+9o 488ms
  r0:DXSDTCDS r1:SGXXGTTS r2:SDCTCDTX r3:XTDDGXCX r4:GCTGCDGS r5:XGCDXXCD r6:TDSGXTGG
#205 Lv14 T14 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=831p(384c)+9o 491ms
  r0:DCGDDXGS r1:SGSDGCDS r2:SDCTCDTX r3:XTDDGXCX r4:GCTGCDGS r5:XGCDXXCD r6:TDSGXTGG
#206 Lv14 T15 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=904p(384c)+9o 502ms
  r0:DTCDDXGS r1:SDGCGCDS r2:SCGDCDTX r3:XGSDGXCX r4:GCCGCDGS r5:XGCDXXCD r6:TDSGXTGG
#207 Lv14 T16 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=932p(384c)+9o 509ms
  r0:DGCCSXGS r1:STCCDCDS r2:SDGDGDTX r3:XCGXCXCX r4:GGSDGDGS r5:XGCGXXCD r6:TDSGXTGG
#208 Lv14 T17 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=952p(384c)+9o 495ms
  r0:DDCSXXGS r1:SDDCTCDS r2:SXGXSXTX r3:XGTTGCCX r4:GTTGCXGS r5:XDGCGDCD r6:TCGCXTGG
#209 Lv14 T18 [combat] reply={"m":1} -> move 1 | tok=932p(384c)+5o 463ms
  r0:DGDCTSGS r1:SDCGTDDS r2:SXGSGCTX r3:XGTXCXCX r4:GTTGTCGS r5:XDGXSDCD r6:TCGTXTGG
#210 Lv14 T19 [combat] reply={"m":4} -> move 4 | tok=986p(384c)+5o 514ms
  r0:DGDTDSGS r1:SDXCTDDS r2:SXCSTCTX r3:XGTXCXCX r4:GTDTTCGS r5:XDCXSDCD r6:TCTTXTGG
#211 Lv14 T20 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=990p(384c)+9o 509ms
  r0:DSDGTGSS r1:SGDTCSGS r2:SDXCDCTX r3:XXCSSXCX r4:GGDXCCGS r5:XDCXSDCD r6:TCTTXTGG
#212 Lv14 T21 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=1046p(384c)+9o 502ms
  r0:GCCSTGSS r1:TDGGCSGS r2:CGDXDCTX r3:SCGGSXCX r4:GGSTCCGS r5:XDCCSDCD r6:TCTSTTGG
#213 Lv14 T22 [combat] reply={"m":1} -> move 1 | tok=865p(384c)+5o 508ms
  r0:GDSTTCSS r1:TGCSCGGS r2:CSDXDDTX r3:SCCGSGXX r4:GDSTCSGS r5:XDCCSDCD r6:TCTSTTGG
#214 Lv14 T23 [combat] reply={"m":4} -> move 4 | tok=958p(384c)+5o 482ms
  r0:GDSSTDGD r1:TGCTTGSS r2:CSXSCXGS r3:SCCGSCTX r4:GDSTCCSS r5:XDCCSDCD r6:TCTSTTGG
#215 Lv14 T24 [combat] reply={"m":0} -> move 0 | tok=957p(384c)+5o 519ms
  r0:GDSSTTGG r1:TGCTTDGD r2:CSXSCXSS r3:SCCGSCTD r4:GDSTCCSX r5:XDCCSDCD r6:TCTSTTGG
#216 Lv14 T25 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=957p(384c)+9o 483ms
  r0:GDSXDDCX r1:TGCSTDGD r2:CSXSCXSS r3:SCCGSCTD r4:GDSTCCSX r5:XDCCSDCD r6:TCTSTTGG
#217 Lv14 T26 [combat] reply={"m":9} -> move 9 | tok=1036p(384c)+5o 484ms
  r0:GDGTTCCX r1:TGXTDSGD r2:CSCDTCSS r3:SCCGSXTD r4:GDSTCCSX r5:XDCCSCCD r6:TCTSTTGG
#218 Lv14 T27 [combat] reply={"m":5} -> move 5 | tok=894p(384c)+5o 494ms
  r0:GDSCDXSX r1:TGGTTCCD r2:CSXTDSGS r3:SCCDTCSD r4:GDCGSXTX r5:XDSTSCSD r6:TCTSTTGG
#219 Lv14 T28 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=842p(384c)+9o 420ms
  r0:GDSCDDSX r1:TGTGGXCD r2:CSSCDCGS r3:SCGTTSSD r4:GDXTDCTX r5:XDCDTXSD r6:TCCGSCGG
#220 Lv14 T29 [combat] reply={"m":3} -> move 3 | tok=920p(384c)+5o 482ms
  r0:CDDXDDSX r1:GDSDGXCD r2:TGCTDCGS r3:CCGCTSSD r4:GDXGDCTX r5:XDCDTXSD r6:TCCGSCGG
#221 Lv14 T30 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=821p(384c)+9o 508ms
  r0:CXTCGTSX r1:GDSXGXCD r2:TGCTDCGS r3:CCGCTSSD r4:GDXGDCTX r5:XDCDTXSD r6:TCCGSCGG
#222 Lv14 T31 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=870p(384c)+9o 504ms
  r0:TDCTGTSX r1:CXTCGXCD r2:GDSXDCGS r3:TGGTTSSD r4:GDXGDCTX r5:XDCDTXSD r6:TCCGSCGG
#223 Lv14 T32 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=866p(384c)+9o 475ms
  r0:TTDDGTXS r1:CGCTGTSX r2:GDTCDXCD r3:TTSXTCGD r4:GDXTDCTX r5:XXCDTXSD r6:TCCGSCGG
#224 Lv14 T33 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=941p(384c)+9o 502ms
  r0:CGXTGTXS r1:XSCTGTSX r2:XDXDDXCD r3:CTDTTCGD r4:TDSXDCTX r5:DDCDTXSD r6:GCCGSCGG
#225 Lv14 T34 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=845p(384c)+9o 484ms
  r0:CDTDCTXS r1:XGXCGTSX r2:XSCTGXCD r3:CTXSTCGD r4:TDSXDCTX r5:DDCDTXSD r6:GCCGSCGG
#226 Lv14 T34 [bounty_draft] reply={"p":1} -> pick 1 | tok=721p(384c)+5o 524ms
#227 Lv15 T01 [combat] reply={"t":1,"m":16} -> tmove 1 16 | tok=1117p(384c)+9o 491ms
  r0:GXGGTTXC r1:XCCTGDTS r2:DGGXGGCS r3:SDTSTCSG r4:XSSDGGTT r5:XCGGCXGG r6:TXTDSXDG
#228 Lv15 T02 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=977p(384c)+9o 489ms
  r0:SGDSDTXC r1:STGSTDTS r2:XXCTGGCS r3:SCCXTCSG r4:XDTDGGTT r5:DCGGCXGG r6:STTDSXDG
#229 Lv15 T03 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=1000p(384c)+9o 486ms
  r0:SGDSGXSC r1:STGSCCXS r2:XXCTDGCS r3:SCCXTCSG r4:XDTDGGTT r5:DCGGCXGG r6:STTDSXDG
#230 Lv15 T04 [combat] reply={"m":2} -> move 2 | tok=986p(384c)+5o 496ms
  r0:SGDSTXTD r1:STGSGGXG r2:XXCTDGCT r3:SCCXTCSG r4:XDTDGGTT r5:DCGGCXGG r6:STTDSXDG
#231 Lv15 T05 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=990p(384c)+9o 513ms
  r0:SGDSTXTD r1:TTGSGGXG r2:TCCTDGCT r3:GCCXTCSG r4:GDTDGGTT r5:DCGGCXGG r6:STTDSXDG
#232 Lv15 T06 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=942p(384c)+9o 519ms
  r0:SDDSTTCD r1:TCGSTXTG r2:TTCTGGXT r3:GGCXDGCG r4:GTTDTCST r5:DDGGCXTG r6:STTDSXDG
#233 Lv15 T07 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=1003p(384c)+9o 481ms
  r0:SDCSCGCD r1:TGTSTXCC r2:TTGTGGXS r3:GGDXDGCD r4:GTTDTCSG r5:DDGGCXTT r6:STTDSXDT
#234 Lv15 T08 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=1010p(384c)+9o 528ms
  r0:CSCXCGCD r1:SDCSTXCC r2:TGGSGGXS r3:GGDXDGCD r4:GTTDTCSG r5:DDGGCXTT r6:STTDSXDT
#235 Lv15 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=876p(384c)+9o 543ms
  r0:CGXCDCSS r1:CSTDXTCD r2:SDCSTXXS r3:TGCSGDCD r4:GTTXTCSG r5:DDGGCXTT r6:STTDSXDT
#236 Lv15 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=875p(384c)+9o 507ms
  r0:CGXCDSDS r1:CSTDDCDD r2:SDCSTTCS r3:TGCSGDGD r4:GTTXTSSG r5:DDGGCXTT r6:STTDSXDT
#237 Lv15 T11 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=888p(384c)+9o 495ms
  r0:CGXGXDTT r1:CSTCCSDS r2:SDCSTTCT r3:TGCSGDGD r4:GTTXTSSG r5:DDGGCXTT r6:STTDSXDT
#238 Lv15 T12 [combat] reply={"t":2,"m":6} -> tmove 2 6 | tok=935p(384c)+9o 511ms
  r0:CSSTCDTT r1:CDDXCSDS r2:SSTCTTCT r3:TDCSGDGD r4:GGCSXSSG r5:DDGGCXTT r6:STTDSXDT
#239 Lv15 T13 [combat] reply={"t":2,"m":9} -> tmove 2 9 | tok=1064p(384c)+9o 496ms
  r0:CSSCXCDG r1:CDDTCGDT r2:SSTXCXXS r3:TDCCTDDT r4:GGCSGTCD r5:DDGGCDGG r6:STTDSDDT
#240 Lv15 T14 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=1007p(384c)+9o 495ms
  r0:CCDTGCDG r1:CSSCXGDT r2:SDDTCXXS r3:TSTXTDDT r4:GDCCGTCD r5:DDCSCDGG r6:STTDSDDT
#241 Lv15 T15 [combat] reply={"m":0} -> move 0 | tok=802p(384c)+5o 485ms
  r0:XDTCGSCC r1:CCGTSSTT r2:CTDCGCXG r3:TGSTSDDT r4:GCTXGDTS r5:DSCSCCGD r6:STTDSTDT
#242 Lv15 T16 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=876p(384c)+9o 498ms
  r0:XDTTSSXG r1:CCGCGDTT r2:CTDTSCXG r3:TGSCGTDT r4:GCTTSSTS r5:DSSXGSGD r6:STTDSCTT
#243 Lv15 T17 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=908p(384c)+9o 509ms
  r0:XCTTSSXG r1:XDGDGDTT r2:CTDGSCXG r3:TGSCGTDT r4:GCTTSSTS r5:DSSXGSGD r6:STTDSCTT
#244 Lv15 T18 [combat] reply={"m":7} -> move 7 | tok=972p(384c)+5o 498ms
  r0:DSGGDDTG r1:XSGDDSXT r2:XDTXSDTG r3:TGSCSCXT r4:GCTTGTDT r5:DSSXGSGD r6:STTDSCTT
#245 Lv15 T19 [combat] reply={"m":2} -> move 2 | tok=912p(384c)+5o 481ms
  r0:DSGGDDTT r1:XSGDDSXT r2:XDTXSDGG r3:TGSCSCXS r4:GCTTGTDG r5:DSSXGSGD r6:STTDSCTT
#246 Lv15 T20 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=893p(384c)+9o 488ms
  r0:DSGGSCTS r1:XSGDXXTT r2:XDTXDSXT r3:TGSCSCXS r4:GCTTGTDG r5:DSSXGSGD r6:STTDSCTT
#247 Lv15 T21 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=840p(384c)+9o 519ms
  r0:DSGGSXST r1:XSGDXTGD r2:XDTXDSDT r3:TGSCSCSS r4:GCTTGTDG r5:DSSXGSGD r6:STTDSCTT
#248 Lv15 T22 [combat] reply={"m":2} -> move 2 | tok=889p(384c)+5o 471ms
  r0:DSGGCSTC r1:XSGDSXST r2:XDTXXTGD r3:TGSCDCDT r4:GCTTGTDG r5:DSSXGSGD r6:STTDSCTT
#249 Lv15 T23 [combat] reply={"m":0} -> move 0 | tok=932p(384c)+5o 502ms
  r0:DSGCDDTC r1:XSGTTGDT r2:XDTXXTCG r3:TGSGCSTT r4:GCTDSXSG r5:DSSXGSGD r6:STTDSCTT
#250 Lv15 T24 [combat] reply={"m":1} -> move 1 | tok=918p(384c)+5o 504ms
  r0:DSGTGXXD r1:XSGCTGSC r2:XDTXXGSG r3:TGSGCSTT r4:GCTDSXSG r5:DSSXGSGD r6:STTDSCTT
#251 Lv15 T25 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=884p(384c)+9o 501ms
  r0:DSGTGXGD r1:XSGCTGTC r2:XDTXXGXG r3:TGSGCTDT r4:GCTDSXXG r5:DSSXGSGD r6:STTDSCTT
#252 Lv15 T26 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=926p(384c)+9o 506ms
  r0:DSGDCCGS r1:XSGTCCGD r2:XDTCSXTC r3:TGSGXTDT r4:GCTDGXXG r5:DSSXTGGD r6:STTDCCTT
#253 Lv15 T27 [combat] reply={"m":4} -> move 4 | tok=904p(384c)+5o 479ms
  r0:DSGXTDTD r1:XSGGSXCC r2:XDTDGSGC r3:TGSTCCGT r4:GCTGSXTG r5:DSSDTTDD r6:STTDCCTT
#254 Lv15 T28 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=847p(384c)+9o 493ms
  r0:DSTXTGSS r1:DSGGSDTD r2:XXGDGXCC r3:XDTTCSGC r4:TGSGSCGT r5:GCTDTXTG r6:DTTDCCDD
```

</details>
