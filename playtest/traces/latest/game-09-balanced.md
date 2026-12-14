# Game 09 · DEPUTY (Balanced) — CLEARED LV 15

- **Agent:** `DEPUTY` (Balanced persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **CLEARED LV 15** (`victory`, Level `15/15`, Stage `3`)
- **Final Hero:** LV `15` | HP `218/240` | SHD `0` | ATK `50` | Mult `1.6x`
- **Final Powers (3/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] BUCKSHOT` (T2 tonic, 11g) · `[2] TAKE COVER` (T2 cactus, 10g)
- **Bounties Picked (12):** `iron_sights`, `iron_sights`, `bandolier_charge`, `iron_sights`, `iron_sights`, `saloon_tonic`, `saloon_tonic`, `bandolier_charge`, `iron_sights`, `bandolier_charge`, `iron_sights`, `bandolier_charge`
- **Combat Telemetry:** `195` swaps | `58` extra turns | `4883` dmg dealt | `1057` dmg taken
- **LLM Usage & Timing:** `209` decisions (`0` fallbacks) | Prompt `183,167` tok (Cached `80,384` tok, `43.9%`) | Completion `1,665` tok | Total `184,832` tok | `96.60s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `tmove 0 5` — (2,3-3,3) 4X ~26dmg +TURN | Dealt 26 dmg; +1 EXTRA TURN |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 42/68hp | `move 9` — (4,5-5,5) 5G +TURN +5gold | +1 EXTRA TURN |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 5/6) | [0]*DUST DRIFTER 42/68hp | `move 5` — (4,4-5,4) 4T +TURN | +1 EXTRA TURN |
| 4 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 5/6) | [0]*DUST DRIFTER 42/68hp | `tmove 0 5` — (5,1-5,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; Took 10 dmg |
| 5 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 2/6) | [0]*DUST DRIFTER 12/68hp | `move 0` — (0,2-1,2) 3G +3gold | (0,2-1,2) 3G +3gold |
| 6 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 5/6) | [0]*DUST DRIFTER 12/68hp | `tmove 0 1` — (3,0-4,0) 3X ~18dmg | Dealt 12 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 7 | 1 | `bounty_draft` | 170/180hp 18atk · [0]SNAP SHOT(T1 5/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 2 (HP 170->180) |
| 8 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 12` — (3,2-4,2) 4X ~32dmg +TURN | Dealt 32 dmg; +1 EXTRA TURN |
| 9 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 55/87hp | `move 13` — (5,5-5,6) 3X ~22dmg | Dealt 22 dmg; Took 11 dmg |
| 10 | 2 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 33/87hp | `tmove 0 0` — (1,3-2,3) 3C | Took 21 dmg |
| 11 | 2 | `combat` | 148/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 33/87hp | `move 0` — (0,6-0,7) 3D | (0,6-0,7) 3D |
| 12 | 2 | `combat` | 148/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 33/87hp | `move 5` — (3,4-3,5) 3G +3gold | Took 11 dmg |
| 13 | 2 | `combat` | 137/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 33/87hp | `move 3` — (2,2-3,2) 5S +TURN | +1 EXTRA TURN |
| 14 | 2 | `combat` | 137/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 33/87hp | `tmove 0 0` — (1,3-2,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 33 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 15 | 2 | `bounty_draft` | 137/180hp 22atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 3 (HP 137->173) |
| 16 | 3 | `combat` | 173/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 3` — (2,1-2,2) 3D+3T | Took 13 dmg |
| 17 | 3 | `combat` | 160/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (1,0-2,0) 3X ~26dmg | Dealt 26 dmg |
| 18 | 3 | `combat` | 160/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 51/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 2` — (1,3-1,4) 3S | (1,3-1,4) 3S |
| 19 | 3 | `combat` | 160/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 51/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (3,2-3,3) 3C | (3,2-3,3) 3C |
| 20 | 3 | `combat` | 160/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 51/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (2,3-3,3) 3X ~26dmg | Dealt 26 dmg |
| 21 | 3 | `combat` | 160/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 25/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (1,5-1,6) 3X ~26dmg | Dealt 25 dmg; KO'd DUST DRIFTER |
| 22 | 3 | `combat` | 160/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (0,3-1,3) 3C | (0,3-1,3) 3C |
| 23 | 3 | `combat` | 160/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 0` — (1,3-1,4) 3X ~26dmg | Dealt 26 dmg |
| 24 | 3 | `combat` | 160/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 51/77hp | `tmove 1 3` — (3,3-3,4) 3X ~26dmg | Dealt 26 dmg |
| 25 | 3 | `combat` | 160/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 25/77hp | `tmove 1 0` — (1,4-2,4) 3C | (1,4-2,4) 3C |
| 26 | 3 | `combat` | 160/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 25/77hp | `tmove 1 0` — (0,4-1,4) 3T | (0,4-1,4) 3T |
| 27 | 3 | `combat` | 160/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 25/77hp | `tmove 1 0` — (0,2-0,3) 3T | (0,2-0,3) 3T |
| 28 | 3 | `combat` | 160/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 25/77hp | `tmove 1 3` — (2,6-3,6) 3D | (2,6-3,6) 3D |
| 29 | 3 | `combat` | 160/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 25/77hp | `tmove 1 1` — (1,3-2,3) 3S | (1,3-2,3) 3S |
| 30 | 3 | `combat` | 160/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 25/77hp | `tmove 1 0` — (1,6-2,6) 3G+3C +3gold | (1,6-2,6) 3G+3C +3gold |
| 31 | 3 | `combat` | 160/180hp 26atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 25/77hp | `tmove 1 3` — (3,3-3,4) 3X ~26dmg+3G FIRE:SNAP_SHOT | Dealt 25 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 32 | 3 | `bounty_draft` | 160/180hp 26atk · [0]SNAP SHOT(T1 6/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 4 (HP 160->180) |
| 33 | 4 | `combat` | 180/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `move 1` — (1,6-1,7) 3X ~28dmg | Dealt 28 dmg; Took 12 dmg |
| 34 | 4 | `combat` | 168/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 70/98hp · [1]DUST DRIFTER 81/81hp | `move 4` — (3,1-4,1) 3D | Took 16 dmg |
| 35 | 4 | `combat` | 152/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 70/98hp · [1]DUST DRIFTER 81/81hp | `move 11` — (2,4-3,4) 5G +TURN +5gold | +1 EXTRA TURN |
| 36 | 4 | `combat` | 152/180hp 28atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 70/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 11` — (6,0-6,1) 3S | (6,0-6,1) 3S |
| 37 | 4 | `combat` | 152/180hp 28atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 70/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,1-1,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 53 dmg; Took 12 dmg |
| 38 | 4 | `combat` | 140/180hp 28atk · [0]SNAP SHOT(T1 2/6) | [0]*CATTLE RUSTLER 17/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (2,5-3,5) 3D | (2,5-3,5) 3D |
| 39 | 4 | `combat` | 140/180hp 28atk · [0]SNAP SHOT(T1 2/6) | [0]*CATTLE RUSTLER 17/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (3,3-4,3) 3S | (3,3-4,3) 3S |
| 40 | 4 | `combat` | 140/180hp 28atk · [0]SNAP SHOT(T1 2/6) | [0]*CATTLE RUSTLER 17/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,2-1,2) 3D+3S | Took 12 dmg |
| 41 | 4 | `combat` | 128/180hp 28atk · [0]SNAP SHOT(T1 2/6) | [0]*CATTLE RUSTLER 17/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,1-0,2) 3T | (0,1-0,2) 3T |
| 42 | 4 | `combat` | 128/180hp 28atk · [0]SNAP SHOT(T1 2/6) | [0]*CATTLE RUSTLER 17/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 2` — (2,4-3,4) 3G +3gold | (2,4-3,4) 3G +3gold |
| 43 | 4 | `combat` | 128/180hp 28atk · [0]SNAP SHOT(T1 5/6) | [0]*CATTLE RUSTLER 17/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 4` — (6,4-6,5) 3X ~28dmg | Dealt 17 dmg; KO'd CATTLE RUSTLER |
| 44 | 4 | `combat` | 128/180hp 28atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 1` — (0,2-1,2) 3X ~28dmg | Dealt 28 dmg; Took 11 dmg |
| 45 | 4 | `combat` | 117/180hp 28atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 53/81hp | `tmove 1 1` — (2,2-3,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 53 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 46 | 4 | `bounty_draft` | 117/180hp 28atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 5 (HP 117->153) |
| 47 | 5 | `combat` | 153/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 2` — [target 1] (0,6-1,6) 4T +TURN | Targeted [1] CATTLE RUSTLER; +1 EXTRA TURN |
| 48 | 5 | `combat` | 153/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 103/103hp | `tmove 1 6` — (4,0-4,1) 3X ~32dmg | Dealt 32 dmg |
| 49 | 5 | `combat` | 153/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 71/103hp | `tmove 1 0` — (0,4-1,4) 3X ~32dmg | Dealt 32 dmg |
| 50 | 5 | `combat` | 153/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 39/103hp | `tmove 1 8` — (6,4-6,5) 3C | (6,4-6,5) 3C |
| 51 | 5 | `combat` | 153/180hp 32atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 39/103hp | `tmove 1 3` — (2,6-2,7) 3X ~32dmg | Dealt 32 dmg |
| 52 | 5 | `combat` | 153/180hp 32atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 7/103hp | `tmove 1 2` — (1,4-1,5) 4C +TURN | +1 EXTRA TURN |
| 53 | 5 | `combat` | 153/180hp 32atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 7/103hp | `tmove 1 0` — (0,5-1,5) 3S | Took 14 dmg |
| 54 | 5 | `combat` | 139/180hp 32atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 7/103hp | `tmove 1 2` — (3,3-3,4) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 7 dmg; KO'd CATTLE RUSTLER; +1 EXTRA TURN |
| 55 | 5 | `combat` | 139/180hp 32atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 3` — (3,2-3,3) 3X ~32dmg+3S | Dealt 32 dmg |
| 56 | 5 | `combat` | 139/180hp 32atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 109/141hp | `move 4` — (3,0-4,0) 3S | (3,0-4,0) 3S |
| 57 | 5 | `combat` | 139/180hp 32atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 109/141hp | `move 4` — (4,2-4,3) 4T +TURN | +1 EXTRA TURN |
| 58 | 5 | `combat` | 139/180hp 32atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 109/141hp | `move 2` — (1,2-1,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 59 | 5 | `combat` | 139/180hp 32atk · [0]SNAP SHOT(T1 5/6) | [0]*SALOON BRAWLER 109/141hp | `tmove 0 1` — (3,3-4,3) 3X ~32dmg+3C | Dealt 32 dmg; Took 33 dmg |
| 60 | 5 | `combat` | 106/180hp 32atk · [0]SNAP SHOT(T1 5/6) | [0]*SALOON BRAWLER 77/141hp | `tmove 0 0` — (0,4-1,4) 3X ~32dmg | Dealt 32 dmg |
| 61 | 5 | `combat` | 106/180hp 32atk · [0]SNAP SHOT(T1 5/6) | [0]*SALOON BRAWLER 45/141hp | `tmove 0 7` — (4,2-4,3) 4S +TURN | +1 EXTRA TURN |
| 62 | 5 | `combat` | 106/180hp 32atk · [0]SNAP SHOT(T1 5/6) | [0]*SALOON BRAWLER 45/141hp | `move 2` — (1,4-2,4) 4C +TURN | +1 EXTRA TURN |
| 63 | 5 | `combat` | 106/180hp 32atk · [0]SNAP SHOT(T1 5/6) | [0]*SALOON BRAWLER 45/141hp | `move 3` — (3,1-4,1) 4C +TURN | +1 EXTRA TURN |
| 64 | 5 | `combat` | 106/180hp 32atk · [0]SNAP SHOT(T1 5/6) | [0]*SALOON BRAWLER 45/141hp | `move 2` — (2,3-3,3) 5D +TURN | +1 EXTRA TURN |
| 65 | 5 | `combat` | 106/180hp 32atk · [0]SNAP SHOT(T1 5/6) | [0]*SALOON BRAWLER 45/141hp | `move 3` — (3,3-4,3) 4S +TURN | Cast SNAP SHOT; Dealt 45 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 66 | 5 | `power_draft` | 106/180hp 32atk · [0]SNAP SHOT(T1 4/6) | (wave cleared) | `pick 0` — Drafted BUCKSHOT (T2 tonic) | Drafted BUCKSHOT (T2 tonic); Started Lv 6 (HP 106->142) |
| 67 | 6 | `combat` | 142/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 5` — (4,1-4,2) 3X ~32dmg | Dealt 32 dmg |
| 68 | 6 | `combat` | 142/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [0]*DUST OUTLAW 81/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 3` — (3,3-3,4) 4T +TURN +4tonic | +1 EXTRA TURN |
| 69 | 6 | `combat` | 142/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 4/11) | [0]*DUST OUTLAW 81/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 7` — (3,5-3,6) 5C +TURN | +1 EXTRA TURN |
| 70 | 6 | `combat` | 142/180hp 32atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 4/11) | [0]*DUST OUTLAW 81/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 8` — (4,1-4,2) 4S +TURN | +1 EXTRA TURN |
| 71 | 6 | `combat` | 142/180hp 32atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 4/11) | [0]*DUST OUTLAW 81/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 5` — (3,7-4,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 61 dmg; Took 48 dmg |
| 72 | 6 | `combat` | 94/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 4/11) | [0]*DUST OUTLAW 20/113hp (7/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 2` — (2,2-2,3) 3S | Took 14 dmg |
| 73 | 6 | `combat` | 80/180hp 32atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 4/11) | [0]*DUST OUTLAW 20/113hp (7/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 8` — (4,3-4,4) 3D+4T +TURN +4tonic | +1 EXTRA TURN |
| 74 | 6 | `combat` | 80/180hp 32atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 8/11) | [0]*DUST OUTLAW 20/113hp (7/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 1` — (3,4-4,4) 5S +TURN | +1 EXTRA TURN |
| 75 | 6 | `combat` | 80/180hp 32atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 8/11) | [0]*DUST OUTLAW 20/113hp (7/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (1,3-2,3) 3T FIRE:BUCKSHOT | Cast BUCKSHOT; Dealt 75 dmg; KO'd DUST OUTLAW; Took 12 dmg |
| 76 | 6 | `combat` | 68/180hp 32atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 0/11) | [1]*DUST DRIFTER 35/90hp | `tmove 1 0` — (0,4-1,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 35 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 77 | 6 | `bounty_draft` | 68/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 7 (HP 68->104) |
| 78 | 7 | `combat` | 104/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 5` — (5,1-5,2) 4X ~52dmg +TURN | Dealt 52 dmg; +1 EXTRA TURN |
| 79 | 7 | `combat` | 104/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [0]*RATTLER BANDIT 76/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 6` — (4,5-5,5) 4T +TURN +4tonic | +1 EXTRA TURN |
| 80 | 7 | `combat` | 104/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 4/11) | [0]*RATTLER BANDIT 76/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 1` — (2,4-2,5) 3D | (2,4-2,5) 3D |
| 81 | 7 | `combat` | 104/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 4/11) | [0]*RATTLER BANDIT 76/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `move 2` — (3,2-4,2) 4G +TURN +4gold | +1 EXTRA TURN |
| 82 | 7 | `combat` | 104/180hp 36atk · [0]SNAP SHOT(T1 4/6), [1]BUCKSHOT(T2 4/11) | [0]*RATTLER BANDIT 76/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 0` — (0,3-0,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 68 dmg |
| 83 | 7 | `combat` | 104/180hp 36atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 4/11) | [0]*RATTLER BANDIT 8/128hp (3/8) · [1]DUST OUTLAW 118/118hp (6/9) | `tmove 0 11` — (3,2-4,2) 3X ~36dmg | Dealt 8 dmg; KO'd RATTLER BANDIT; Took 22 dmg |
| 84 | 7 | `combat` | 82/180hp 36atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 4/11) | [1]*DUST OUTLAW 118/118hp (6/9) | `tmove 1 2` — (1,5-2,5) 4S +TURN | +1 EXTRA TURN |
| 85 | 7 | `combat` | 82/180hp 36atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 7/11) | [1]*DUST OUTLAW 118/118hp (6/9) | `tmove 1 4` — (3,0-3,1) 3S | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 35 dmg |
| 86 | 7 | `combat` | 47/180hp 36atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 7/11) | [1]*DUST OUTLAW 118/118hp (0/9) | `move 6` — (3,5-4,5) 4T +TURN FIRE:BUCKSHOT | Cast BUCKSHOT; Dealt 62 dmg; +1 EXTRA TURN |
| 87 | 7 | `combat` | 47/180hp 36atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 0/11) | [1]*DUST OUTLAW 56/118hp (0/9) | `tmove 1 7` — (2,2-3,2) 4S +TURN | +1 EXTRA TURN |
| 88 | 7 | `combat` | 47/180hp 36atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 0/11) | [1]*DUST OUTLAW 56/118hp (0/9) | `tmove 1 7` — (4,3-5,3) 3X ~36dmg | Dealt 36 dmg; Took 15 dmg |
| 89 | 7 | `combat` | 32/180hp 36atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 0/11) | [1]*DUST OUTLAW 20/118hp (0/9) | `tmove 1 10` — (6,5-6,6) 3S | (6,5-6,6) 3S |
| 90 | 7 | `combat` | 32/180hp 36atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 0/11) | [1]*DUST OUTLAW 20/118hp (3/9) | `move 2` — (1,3-1,4) 4T +TURN +4tonic | +1 EXTRA TURN |
| 91 | 7 | `combat` | 32/180hp 36atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 4/11) | [1]*DUST OUTLAW 20/118hp (3/9) | `tmove 1 2` — (1,4-2,4) 3X ~36dmg | Dealt 20 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 92 | 7 | `bounty_draft` | 32/180hp 36atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 4/11) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 8 (HP 32->106) |
| 93 | 8 | `combat` | 106/210hp 36atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 7` — (3,4-4,4) 6X ~68dmg +TURN | Dealt 68 dmg; +1 EXTRA TURN |
| 94 | 8 | `combat` | 106/210hp 36atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [0]*DYNAMITE KID 72/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 6` — (5,4-6,4) 4G +TURN +4gold | Dealt 72 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 95 | 8 | `combat` | 106/210hp 36atk · [0]SNAP SHOT(T1 4/6), [1]BUCKSHOT(T2 0/11) | [1]*DUST OUTLAW 124/124hp (0/9) | `tmove 1 6` — (3,6-3,7) 3S | (3,6-3,7) 3S |
| 96 | 8 | `combat` | 106/210hp 36atk · [0]SNAP SHOT(T1 4/6), [1]BUCKSHOT(T2 0/11) | [1]*DUST OUTLAW 124/124hp (3/9) | `tmove 1 1` — (2,4-3,4) 3G+3T FIRE:SNAP_SHOT +3tonic | Cast SNAP SHOT; Dealt 68 dmg |
| 97 | 8 | `combat` | 106/210hp 36atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 3/11) | [1]*DUST OUTLAW 56/124hp (6/9) | `move 7` — (5,4-6,4) 3S | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 98 | 8 | `combat` | 86/210hp 36atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 3/11) | [1]*DUST OUTLAW 56/124hp (0/9) | `tmove 1 0` — (0,0-0,1) 3S | Took 19 dmg |
| 99 | 8 | `combat` | 67/210hp 36atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 3/11) | [1]*DUST OUTLAW 56/124hp (3/9) | `tmove 1 2` — (2,1-2,2) 3T +3tonic | (2,1-2,2) 3T +3tonic |
| 100 | 8 | `combat` | 67/210hp 36atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 9/11) | [1]*DUST OUTLAW 56/124hp (3/9) | `tmove 1 6` — (3,4-4,4) 3T FIRE:BUCKSHOT | Cast BUCKSHOT; Dealt 56 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 101 | 8 | `bounty_draft` | 67/210hp 36atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 1/11) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 9 (HP 67->151) |
| 102 | 9 | `combat` | 151/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `move 5` — (5,4-6,4) 3S+3T +3tonic | Dealt 82 dmg; +1 EXTRA TURN |
| 103 | 9 | `combat` | 151/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 3/11) | [0]*DYNAMITE KID 64/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 8` — (3,5-4,5) 3D+4C +TURN | +1 EXTRA TURN |
| 104 | 9 | `combat` | 151/240hp 36atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 3/11) | [0]*DYNAMITE KID 64/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 0` — (1,4-2,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 64 dmg; KO'd DYNAMITE KID; Took 15 dmg |
| 105 | 9 | `combat` | 136/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 3/11) | [1]*RATTLER BANDIT 140/140hp (0/8) | `tmove 1 1` — (1,3-1,4) 4D+3C +TURN | +1 EXTRA TURN |
| 106 | 9 | `combat` | 136/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 3/11) | [1]*RATTLER BANDIT 140/140hp (0/8) | `tmove 1 5` — (3,1-4,1) 3X ~36dmg | Dealt 36 dmg |
| 107 | 9 | `combat` | 136/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 3/11) | [1]*RATTLER BANDIT 104/140hp (0/8) | `tmove 1 6` — (2,5-3,5) 3S | (2,5-3,5) 3S |
| 108 | 9 | `combat` | 136/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 3/11) | [1]*RATTLER BANDIT 104/140hp (4/8) | `tmove 1 3` — (0,6-1,6) 3T +3tonic | (0,6-1,6) 3T +3tonic |
| 109 | 9 | `combat` | 136/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 6/11) | [1]*RATTLER BANDIT 104/140hp (4/8) | `tmove 1 5` — (4,5-5,5) 3X ~36dmg | Dealt 36 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 110 | 9 | `combat` | 118/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 6/11) | [1]*RATTLER BANDIT 68/140hp (3/8) | `tmove 1 9` — (5,5-6,5) 3G+3S +3gold | (5,5-6,5) 3G+3S +3gold |
| 111 | 9 | `combat` | 118/240hp 36atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 6/11) | [1]*RATTLER BANDIT 68/140hp (6/8) | `tmove 1 3` — (1,6-1,7) 3X ~36dmg | Dealt 36 dmg |
| 112 | 9 | `combat` | 118/240hp 36atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 6/11) | [1]*RATTLER BANDIT 32/140hp (6/8) | `tmove 1 1` — (1,2-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 32 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 113 | 9 | `bounty_draft` | 118/240hp 36atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 6/11) | (wave cleared) | `pick 2` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 10 (HP 118->178) |
| 114 | 10 | `combat` | 178/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 1 11` — [target 1] (3,5-4,5) 4C +TURN | Targeted [1] RATTLER BANDIT; +1 EXTRA TURN |
| 115 | 10 | `combat` | 178/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 146/146hp (0/8) | `tmove 1 0` — (0,2-1,2) 3X ~38dmg | Dealt 38 dmg; Took 18 dmg |
| 116 | 10 | `combat` | 160/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 108/146hp (0/8) | `tmove 1 5` — (3,1-3,2) 4D +TURN | +1 EXTRA TURN |
| 117 | 10 | `combat` | 160/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 108/146hp (0/8) | `tmove 1 4` — (4,5-4,6) 3T +3tonic | (4,5-4,6) 3T +3tonic |
| 118 | 10 | `combat` | 160/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 3/11) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 108/146hp (3/8) | `tmove 1 0` — (0,2-1,2) 3G +3gold | (0,2-1,2) 3G +3gold |
| 119 | 10 | `combat` | 160/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 3/11) | [0]CANYON BRUTE 219/219hp (6/10) · [1]*RATTLER BANDIT 108/146hp (3/8) | `tmove 1 1` — (0,6-1,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 82 dmg |
| 120 | 10 | `combat` | 160/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 3/11) | [0]CANYON BRUTE 219/219hp (6/10) · [1]*RATTLER BANDIT 26/146hp (6/8) | `tmove 1 3` — (1,4-1,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 121 | 10 | `combat` | 160/240hp 38atk · [0]SNAP SHOT(T1 4/6), [1]BUCKSHOT(T2 3/11) | [0]CANYON BRUTE 219/219hp (6/10) · [1]*RATTLER BANDIT 26/146hp (6/8) | `tmove 1 3` — (1,2-2,2) 4C +TURN | +1 EXTRA TURN |
| 122 | 10 | `combat` | 160/240hp 38atk · [0]SNAP SHOT(T1 4/6), [1]BUCKSHOT(T2 3/11) | [0]CANYON BRUTE 219/219hp (6/10) · [1]*RATTLER BANDIT 26/146hp (6/8) | `tmove 1 0` — (0,5-0,6) 3T +3tonic | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 123 | 10 | `combat` | 142/240hp 38atk · [0]SNAP SHOT(T1 4/6), [1]BUCKSHOT(T2 6/11) | [0]CANYON BRUTE 219/219hp (6/10) · [1]*RATTLER BANDIT 26/146hp (0/8) | `tmove 1 0` — (0,3-0,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 26 dmg; KO'd RATTLER BANDIT |
| 124 | 10 | `combat` | 142/240hp 38atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 6/11) | [0]*CANYON BRUTE 219/219hp (9/10) | `tmove 0 0` — (0,6-0,7) 3S | (0,6-0,7) 3S |
| 125 | 10 | `combat` | 142/240hp 38atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 6/11) | [0]*CANYON BRUTE 219/219hp (9/10) | `tmove 0 0` — (3,4-3,5) 3X ~38dmg | Dealt 84 dmg |
| 126 | 10 | `combat` | 142/240hp 38atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 6/11) | [0]*CANYON BRUTE 135/219hp (9/10) | `tmove 0 0` — (1,4-2,4) 3S | (1,4-2,4) 3S |
| 127 | 10 | `combat` | 142/240hp 38atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 6/11) | [0]*CANYON BRUTE 135/219hp (9/10) | `tmove 0 4` — (5,7-6,7) 3X ~38dmg | Dealt 38 dmg; Took 20 dmg |
| 128 | 10 | `combat` | 122/240hp 38atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 6/11) | [0]*CANYON BRUTE 97/219hp (9/10) | `tmove 0 0` — (1,3-2,3) 3X ~38dmg | Dealt 38 dmg; Enemy cast CANYON BRUTE: HEAVY BLAST; Took 28 dmg |
| 129 | 10 | `combat` | 94/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 4/11) | [0]*CANYON BRUTE 59/219hp (3/10) | `move 7` — (3,5-4,5) 4T +TURN +4tonic | +1 EXTRA TURN |
| 130 | 10 | `combat` | 94/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 8/11) | [0]*CANYON BRUTE 59/219hp (3/10) | `tmove 0 10` — (4,6-4,7) 5S +TURN | +1 EXTRA TURN |
| 131 | 10 | `combat` | 94/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 8/11) | [0]*CANYON BRUTE 59/219hp (3/10) | `tmove 0 4` — (2,2-2,3) 3T FIRE:BUCKSHOT | Cast BUCKSHOT; Dealt 59 dmg; KO'd CANYON BRUTE; Cleared Lv 10 -> power_draft |
| 132 | 10 | `power_draft` | 94/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11) | (wave cleared) | `pick 1` — Drafted TAKE COVER (T2 cactus) | Drafted TAKE COVER (T2 cactus); Started Lv 11 (HP 94->142) |
| 133 | 11 | `combat` | 142/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11), [2]TAKE COVER(T2 0/10) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 0 4` — (2,5-2,6) 5D +TURN | +1 EXTRA TURN |
| 134 | 11 | `combat` | 142/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11), [2]TAKE COVER(T2 3/10) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 1 2` — [target 1] (0,2-1,2) 3D+3S | Targeted [1] DUST OUTLAW; Took 19 dmg |
| 135 | 11 | `combat` | 123/240hp 38atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11), [2]TAKE COVER(T2 3/10) | [0]BOUNTY HUNTER 188/188hp (3/9,5/9) · [1]*DUST OUTLAW 140/140hp (3/9) | `tmove 1 2` — (3,4-4,4) 3X ~38dmg | Dealt 38 dmg; +1 EXTRA TURN |
| 136 | 11 | `combat` | 123/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 8/11), [2]TAKE COVER(T2 6/10) | [0]BOUNTY HUNTER 188/188hp (3/9,5/9) · [1]*DUST OUTLAW 102/140hp (3/9) | `tmove 1 1` — (0,1-1,1) 4C +TURN FIRE:TAKE_COVER | Cast TAKE COVER; Healed 69 HP; +1 EXTRA TURN |
| 137 | 11 | `combat` | 192/240hp +46shd 38atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 8/11), [2]TAKE COVER(T2 0/10) | [0]BOUNTY HUNTER 188/188hp (3/9,5/9) · [1]*DUST OUTLAW 102/140hp (3/9) | `tmove 1 4` — (2,4-2,5) 3X ~38dmg | Dealt 38 dmg |
| 138 | 11 | `combat` | 192/240hp +46shd 38atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 8/11), [2]TAKE COVER(T2 3/10) | [0]BOUNTY HUNTER 188/188hp (3/9,5/9) · [1]*DUST OUTLAW 64/140hp (6/9) | `tmove 1 1` — (1,2-2,2) 3T FIRE:BUCKSHOT | Cast BUCKSHOT; Dealt 138 dmg; KO'd DUST OUTLAW |
| 139 | 11 | `combat` | 192/240hp +46shd 38atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 0/11), [2]TAKE COVER(T2 3/10) | [0]*BOUNTY HUNTER 114/188hp (6/9,5/9) | `tmove 0 4` — (1,6-1,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 82 dmg; Enemy cast BOUNTY HUNTER: SNIPE; Blocked 26 dmg |
| 140 | 11 | `combat` | 192/240hp +20shd 38atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11), [2]TAKE COVER(T2 3/10) | [0]*BOUNTY HUNTER 32/188hp (0/9,8/9) | `tmove 0 10` — (6,6-6,7) 3G +3gold | Blocked 20 dmg |
| 141 | 11 | `combat` | 192/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 6/11), [2]TAKE COVER(T2 6/10) | [0]*BOUNTY HUNTER 32/188hp (0/9,8/9) | `tmove 0 4` — (4,4-5,4) 3T +3tonic | Dealt 32 dmg; KO'd BOUNTY HUNTER; Cleared Lv 11 -> bounty_draft |
| 142 | 11 | `bounty_draft` | 192/240hp 38atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 12/11), [2]TAKE COVER(T2 9/10) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 12 (HP 192->240) |
| 143 | 12 | `combat` | 240/240hp 42atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11), [2]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `move 4` — (4,2-4,3) 4G+3S +TURN +4gold | +1 EXTRA TURN |
| 144 | 12 | `combat` | 240/240hp 42atk · [0]SNAP SHOT(T1 4/6), [1]BUCKSHOT(T2 0/11), [2]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `tmove 1 0` — [target 1] (0,5-0,6) 3D | Targeted [1] DYNAMITE KID; Took 40 dmg |
| 145 | 12 | `combat` | 200/240hp 42atk · [0]SNAP SHOT(T1 4/6), [1]BUCKSHOT(T2 0/11), [2]TAKE COVER(T2 0/10) | [0]CANYON BRUTE 237/237hp (3/10) · [1]*DYNAMITE KID 165/165hp (0/8) | `tmove 1 3` — (2,4-2,5) 3X ~42dmg | Dealt 42 dmg; Took 35 dmg |
| 146 | 12 | `combat` | 165/240hp 42atk · [0]SNAP SHOT(T1 4/6), [1]BUCKSHOT(T2 0/11), [2]TAKE COVER(T2 0/10) | [0]CANYON BRUTE 237/237hp (9/10) · [1]*DYNAMITE KID 123/165hp (4/8) | `tmove 1 0` — (0,2-0,3) 3S | (0,2-0,3) 3S |
| 147 | 12 | `combat` | 165/240hp 42atk · [0]SNAP SHOT(T1 4/6), [1]BUCKSHOT(T2 3/11), [2]TAKE COVER(T2 0/10) | [0]CANYON BRUTE 237/237hp (9/10) · [1]*DYNAMITE KID 123/165hp (4/8) | `move 4` — (5,2-5,3) 4C +TURN +4cactus | +1 EXTRA TURN |
| 148 | 12 | `combat` | 165/240hp 42atk · [0]SNAP SHOT(T1 4/6), [1]BUCKSHOT(T2 6/11), [2]TAKE COVER(T2 8/10) | [0]CANYON BRUTE 237/237hp (9/10) · [1]*DYNAMITE KID 123/165hp (4/8) | `tmove 1 1` — (2,1-3,1) 3X ~42dmg | Dealt 42 dmg; Enemy cast DYNAMITE KID: TNT TOSS; Took 45 dmg |
| 149 | 12 | `combat` | 120/240hp 42atk · [0]SNAP SHOT(T1 4/6), [1]BUCKSHOT(T2 6/11), [2]TAKE COVER(T2 8/10) | [0]CANYON BRUTE 237/237hp (9/10) · [1]*DYNAMITE KID 81/165hp (0/8) | `tmove 1 3` — (0,5-1,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 81 dmg; KO'd DYNAMITE KID |
| 150 | 12 | `combat` | 120/240hp 42atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 6/11), [2]TAKE COVER(T2 8/10) | [0]*CANYON BRUTE 237/237hp (9/10) | `move 0` — (0,4-0,5) 3C FIRE:TAKE_COVER | Cast TAKE COVER; Dealt 59 dmg; Healed 69 HP |
| 151 | 12 | `combat` | 189/240hp +46shd 42atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 6/11), [2]TAKE COVER(T2 1/10) | [0]*CANYON BRUTE 178/237hp (9/10) | `tmove 0 0` — (1,5-1,6) 3T +3tonic | Enemy cast CANYON BRUTE: HEAVY BLAST; Blocked 28 dmg |
| 152 | 12 | `combat` | 189/240hp +18shd 42atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 7/11), [2]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 178/237hp (0/10) | `tmove 0 0` — (0,6-0,7) 3S | (0,6-0,7) 3S |
| 153 | 12 | `combat` | 189/240hp +18shd 42atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 7/11), [2]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 178/237hp (0/10) | `tmove 0 0` — (0,3-0,4) 3X ~42dmg | Dealt 42 dmg |
| 154 | 12 | `combat` | 189/240hp +18shd 42atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 7/11), [2]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 136/237hp (0/10) | `tmove 0 4` — (4,2-4,3) 3S | (4,2-4,3) 3S |
| 155 | 12 | `combat` | 189/240hp +18shd 42atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 7/11), [2]TAKE COVER(T2 3/10) | [0]*CANYON BRUTE 136/237hp (0/10) | `tmove 0 3` — (2,2-3,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 90 dmg; +1 EXTRA TURN |
| 156 | 12 | `combat` | 189/240hp +18shd 42atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 7/11), [2]TAKE COVER(T2 8/10) | [0]*CANYON BRUTE 46/237hp (0/10) | `tmove 0 2` — (1,6-2,6) 3X ~42dmg | Dealt 42 dmg |
| 157 | 12 | `combat` | 189/240hp +18shd 42atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 7/11), [2]TAKE COVER(T2 8/10) | [0]*CANYON BRUTE 4/237hp (0/10) | `tmove 0 2` — (4,2-5,2) 3T +3tonic | (4,2-5,2) 3T +3tonic |
| 158 | 12 | `combat` | 189/240hp +18shd 42atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 10/11), [2]TAKE COVER(T2 8/10) | [0]*CANYON BRUTE 4/237hp (3/10) | `tmove 0 6` — (2,3-3,3) 3T FIRE:BUCKSHOT | Cast BUCKSHOT; Dealt 4 dmg; KO'd CANYON BRUTE; Cleared Lv 12 -> bounty_draft |
| 159 | 12 | `bounty_draft` | 189/240hp +18shd 42atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 2/11), [2]TAKE COVER(T2 8/10) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 13 (HP 189->240) |
| 160 | 13 | `combat` | 240/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11), [2]TAKE COVER(T2 0/10) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 0 0` — (0,1-0,2) 3X ~44dmg | Dealt 44 dmg |
| 161 | 13 | `combat` | 240/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11), [2]TAKE COVER(T2 0/10) | [0]*BOUNTY HUNTER 159/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 1` — (0,2-1,2) 3S | (0,2-1,2) 3S |
| 162 | 13 | `combat` | 240/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11), [2]TAKE COVER(T2 0/10) | [0]*BOUNTY HUNTER 159/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `move 4` — (3,2-4,2) 4T +TURN +4tonic | +1 EXTRA TURN |
| 163 | 13 | `combat` | 240/240hp 44atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 4/11), [2]TAKE COVER(T2 0/10) | [0]*BOUNTY HUNTER 159/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (3/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 0` — (0,1-1,1) 3T +3tonic | Took 27 dmg |
| 164 | 13 | `combat` | 213/240hp 44atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 7/11), [2]TAKE COVER(T2 0/10) | [0]*BOUNTY HUNTER 159/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (6/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 2` — (1,0-1,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 105 dmg |
| 165 | 13 | `combat` | 213/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 7/11), [2]TAKE COVER(T2 0/10) | [0]*BOUNTY HUNTER 54/203hp (7/9,0/9) · [1]RATTLER BANDIT 164/164hp (6/8) · [2]DUST OUTLAW 151/151hp (3/9) | `tmove 0 2` — (5,1-6,1) 3T +3tonic | (5,1-6,1) 3T +3tonic |
| 166 | 13 | `combat` | 213/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 10/11), [2]TAKE COVER(T2 0/10) | [0]*BOUNTY HUNTER 54/203hp (7/9,0/9) · [1]RATTLER BANDIT 164/164hp (6/8) · [2]DUST OUTLAW 151/151hp (6/9) | `tmove 0 2` — (2,2-3,2) 4C +TURN +4cactus | Cast BUCKSHOT; Dealt 246 dmg; KO'd BOUNTY HUNTER; +1 EXTRA TURN |
| 167 | 13 | `combat` | 213/240hp 44atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 4/11), [2]TAKE COVER(T2 4/10) | [1]*RATTLER BANDIT 68/164hp (6/8) · [2]DUST OUTLAW 55/151hp (6/9) | `tmove 1 0` — (0,5-1,5) 3D | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 168 | 13 | `combat` | 193/240hp 44atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 4/11), [2]TAKE COVER(T2 4/10) | [1]*RATTLER BANDIT 68/164hp (6/8) · [2]DUST OUTLAW 55/151hp (0/9) | `tmove 2 7` — [target 2] (5,3-5,4) 3S | Targeted [2] DUST OUTLAW; Cast SNAP SHOT; Dealt 55 dmg; KO'd DUST OUTLAW; Took 17 dmg |
| 169 | 13 | `combat` | 176/240hp 44atk · [0]SNAP SHOT(T1 5/6), [1]BUCKSHOT(T2 10/11), [2]TAKE COVER(T2 7/10) | [1]*RATTLER BANDIT 68/164hp (6/8) | `tmove 1 8` — (5,6-6,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 68 dmg; KO'd RATTLER BANDIT; Cleared Lv 13 -> bounty_draft |
| 170 | 13 | `bounty_draft` | 176/240hp 44atk · [0]SNAP SHOT(T1 2/6), [1]BUCKSHOT(T2 10/11), [2]TAKE COVER(T2 10/10) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 14 (HP 176->224) |
| 171 | 14 | `combat` | 224/240hp 48atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11), [2]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 255/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `move 3` — (2,3-2,4) 3X ~48dmg | Dealt 48 dmg; Took 22 dmg |
| 172 | 14 | `combat` | 202/240hp 48atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11), [2]TAKE COVER(T2 0/10) | [0]*CANYON BRUTE 207/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (0/9,0/9) · [2]DYNAMITE KID 177/177hp (0/8) | `tmove 2 5` — [target 2] (4,2-4,3) 3T +3tonic | Targeted [2] DYNAMITE KID; Took 22 dmg |
| 173 | 14 | `combat` | 180/240hp 48atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 3/11), [2]TAKE COVER(T2 3/10) | [0]CANYON BRUTE 207/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (5/9,3/9) · [2]*DYNAMITE KID 177/177hp (3/8) | `tmove 2 0` — (0,3-0,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 115 dmg; Took 22 dmg |
| 174 | 14 | `combat` | 158/240hp 48atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 3/11), [2]TAKE COVER(T2 3/10) | [0]CANYON BRUTE 207/255hp (6/10) · [1]BOUNTY HUNTER 210/210hp (5/9,3/9) · [2]*DYNAMITE KID 62/177hp (3/8) | `tmove 2 7` — (3,4-4,4) 3S | Enemy cast BOUNTY HUNTER: SNIPE; Took 26 dmg |
| 175 | 14 | `combat` | 132/240hp 48atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 3/11), [2]TAKE COVER(T2 3/10) | [0]CANYON BRUTE 207/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]*DYNAMITE KID 62/177hp (3/8) | `tmove 2 2` — (2,1-2,2) 5C +TURN +5cactus | +1 EXTRA TURN |
| 176 | 14 | `combat` | 132/240hp 48atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 3/11), [2]TAKE COVER(T2 8/10) | [0]CANYON BRUTE 207/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]*DYNAMITE KID 62/177hp (3/8) | `tmove 2 7` — (6,4-6,5) 3G +3gold | Cast TAKE COVER; Healed 77 HP; Blocked 22 dmg |
| 177 | 14 | `combat` | 209/240hp +29shd 48atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 3/11), [2]TAKE COVER(T2 1/10) | [0]CANYON BRUTE 207/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]*DYNAMITE KID 62/177hp (3/8) | `tmove 2 4` — (2,3-2,4) 3S+3T +3tonic | (2,3-2,4) 3S+3T +3tonic |
| 178 | 14 | `combat` | 209/240hp +29shd 48atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 6/11), [2]TAKE COVER(T2 1/10) | [0]CANYON BRUTE 207/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (3/9,6/9) · [2]*DYNAMITE KID 62/177hp (6/8) | `tmove 2 7` — (5,1-6,1) 3S | Enemy cast DYNAMITE KID: TNT TOSS, BOUNTY HUNTER: TONIC SWIG; Blocked 25 dmg |
| 179 | 14 | `combat` | 209/240hp +4shd 48atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 6/11), [2]TAKE COVER(T2 1/10) | [0]CANYON BRUTE 207/255hp (9/10) · [1]BOUNTY HUNTER 210/210hp (3/9,0/9) · [2]*DYNAMITE KID 62/177hp (0/8) | `tmove 2 0` — (0,6-1,6) 3D | Enemy cast CANYON BRUTE: HEAVY BLAST; Took 24 dmg (4 blocked) |
| 180 | 14 | `combat` | 185/240hp 48atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 4/11), [2]TAKE COVER(T2 0/10) | [0]CANYON BRUTE 207/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) · [2]*DYNAMITE KID 62/177hp (0/8) | `tmove 2 0` — (0,6-1,6) 3T+3C +3tonic +3cactus | Took 22 dmg |
| 181 | 14 | `combat` | 163/240hp 48atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 7/11), [2]TAKE COVER(T2 3/10) | [0]CANYON BRUTE 207/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (3/9,3/9) · [2]*DYNAMITE KID 62/177hp (0/8) | `tmove 2 1` — (0,4-1,4) 3S+3C +3cactus | Took 22 dmg |
| 182 | 14 | `combat` | 141/240hp 48atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 7/11), [2]TAKE COVER(T2 6/10) | [0]CANYON BRUTE 207/255hp (0/10) · [1]BOUNTY HUNTER 210/210hp (6/9,3/9) · [2]*DYNAMITE KID 62/177hp (0/8) | `tmove 2 0` — (0,1-1,1) 3S | (0,1-1,1) 3S |
| 183 | 14 | `combat` | 141/240hp 48atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 7/11), [2]TAKE COVER(T2 6/10) | [0]CANYON BRUTE 207/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (6/9,3/9) · [2]*DYNAMITE KID 62/177hp (0/8) | `tmove 2 10` — (5,6-5,7) 3X ~48dmg | Dealt 48 dmg; Enemy cast BOUNTY HUNTER: SNIPE; Took 26 dmg |
| 184 | 14 | `combat` | 115/240hp 48atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 7/11), [2]TAKE COVER(T2 9/10) | [0]CANYON BRUTE 207/255hp (3/10) · [1]BOUNTY HUNTER 210/210hp (0/9,3/9) · [2]*DYNAMITE KID 14/177hp (3/8) | `tmove 2 1` — (0,3-1,3) 4T +TURN FIRE:BUCKSHOT | Cast BUCKSHOT; Dealt 222 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 185 | 14 | `combat` | 115/240hp 48atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 0/11), [2]TAKE COVER(T2 9/10) | [0]*CANYON BRUTE 103/255hp (3/10) · [1]BOUNTY HUNTER 106/210hp (0/9,3/9) | `tmove 1 0` — [target 1] (2,2-2,3) 3C FIRE:TAKE_COVER | Targeted [1] BOUNTY HUNTER; Cast TAKE COVER; Healed 77 HP; Blocked 22 dmg |
| 186 | 14 | `combat` | 192/240hp +29shd 48atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 0/11), [2]TAKE COVER(T2 2/10) | [0]CANYON BRUTE 103/255hp (3/10) · [1]*BOUNTY HUNTER 106/210hp (0/9,3/9) | `tmove 1 5` — (3,1-4,1) 4D+3G +TURN +3gold | +1 EXTRA TURN |
| 187 | 14 | `combat` | 192/240hp +29shd 48atk · [0]SNAP SHOT(T1 4/6), [1]BUCKSHOT(T2 0/11), [2]TAKE COVER(T2 2/10) | [0]CANYON BRUTE 103/255hp (3/10) · [1]*BOUNTY HUNTER 106/210hp (0/9,3/9) | `tmove 1 0` — (0,1-1,1) 3C +3cactus | (0,1-1,1) 3C +3cactus |
| 188 | 14 | `combat` | 192/240hp +29shd 48atk · [0]SNAP SHOT(T1 4/6), [1]BUCKSHOT(T2 0/11), [2]TAKE COVER(T2 5/10) | [0]CANYON BRUTE 103/255hp (3/10) · [1]*BOUNTY HUNTER 106/210hp (3/9,3/9) | `tmove 1 0` — (0,2-0,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 106 dmg; KO'd BOUNTY HUNTER |
| 189 | 14 | `combat` | 192/240hp +29shd 48atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 0/11), [2]TAKE COVER(T2 5/10) | [0]*CANYON BRUTE 103/255hp (6/10) | `tmove 0 3` — (4,1-4,2) 3X ~48dmg | Dealt 48 dmg |
| 190 | 14 | `combat` | 192/240hp +29shd 48atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 0/11), [2]TAKE COVER(T2 5/10) | [0]*CANYON BRUTE 55/255hp (9/10) | `tmove 0 4` — (3,3-3,4) 3S+3C +3cactus | Dealt 55 dmg; KO'd CANYON BRUTE; Cleared Lv 14 -> bounty_draft |
| 191 | 14 | `bounty_draft` | 192/240hp +29shd 48atk · [0]SNAP SHOT(T1 1/6), [1]BUCKSHOT(T2 0/11), [2]TAKE COVER(T2 8/10) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 15 (HP 192->240) |
| 192 | 15 | `combat` | 240/240hp 50atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11), [2]TAKE COVER(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 1` — [target 1] (0,2-0,3) 5C +TURN +5cactus | Targeted [1] DYNAMITE KID; +1 EXTRA TURN |
| 193 | 15 | `combat` | 240/240hp 50atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 0/11), [2]TAKE COVER(T2 5/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (0/9,0/10) · [1]*DYNAMITE KID 183/183hp (0/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 7` — (2,4-3,4) 3X ~50dmg | Dealt 50 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT, EL DIABLO - BANDIT BOSS: DIABLO CURSE; Took 116 dmg |
| 194 | 15 | `combat` | 124/240hp 50atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 3/11), [2]TAKE COVER(T2 5/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (6/9,0/10) · [1]*DYNAMITE KID 133/183hp (6/8) · [2]RATTLER BANDIT 176/176hp (5/8) | `tmove 1 5` — (4,4-4,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 132 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 195 | 15 | `combat` | 106/240hp 50atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 3/11), [2]TAKE COVER(T2 5/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (6/9,3/10) · [1]*DYNAMITE KID 1/183hp (6/8) · [2]RATTLER BANDIT 176/176hp (0/8) | `tmove 1 7` — (5,7-6,7) 3X ~50dmg | Dealt 1 dmg; KO'd DYNAMITE KID |
| 196 | 15 | `combat` | 106/240hp 50atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 3/11), [2]TAKE COVER(T2 5/10) | [0]*EL DIABLO - BANDIT BOSS 506/506hp (6/9,6/10) · [2]RATTLER BANDIT 176/176hp (3/8) | `tmove 2 3` — [target 2] (2,0-2,1) 4T +TURN +4tonic | Targeted [2] RATTLER BANDIT; +1 EXTRA TURN |
| 197 | 15 | `combat` | 106/240hp 50atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 7/11), [2]TAKE COVER(T2 5/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (6/9,6/10) · [2]*RATTLER BANDIT 176/176hp (3/8) | `tmove 2 0` — (1,1-2,1) 3D | Took 24 dmg |
| 198 | 15 | `combat` | 82/240hp 50atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 7/11), [2]TAKE COVER(T2 5/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (6/9,6/10) · [2]*RATTLER BANDIT 176/176hp (3/8) | `tmove 2 0` — (1,2-2,2) 3C +3cactus | Took 24 dmg |
| 199 | 15 | `combat` | 58/240hp 50atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 7/11), [2]TAKE COVER(T2 8/10) | [0]EL DIABLO - BANDIT BOSS 506/506hp (6/9,6/10) · [2]*RATTLER BANDIT 176/176hp (3/8) | `tmove 2 0` — (0,2-0,3) 5T +TURN FIRE:BUCKSHOT | Cast BUCKSHOT; Dealt 240 dmg; +1 EXTRA TURN |
| 200 | 15 | `combat` | 58/240hp 50atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 1/11), [2]TAKE COVER(T2 8/10) | [0]EL DIABLO - BANDIT BOSS 386/506hp (6/9,6/10) · [2]*RATTLER BANDIT 56/176hp (3/8) | `tmove 2 3` — (3,2-3,3) 3G+3S FIRE:SNAP_SHOT | Cast SNAP SHOT, TAKE COVER; Dealt 56 dmg; Healed 84 HP; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 201 | 15 | `combat` | 142/240hp +56shd 50atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 1/11), [2]TAKE COVER(T2 3/10) | [0]*EL DIABLO - BANDIT BOSS 386/506hp (6/9,6/10) | `move 1` — (0,2-1,2) 4S +TURN | +1 EXTRA TURN |
| 202 | 15 | `combat` | 142/240hp +56shd 50atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 1/11), [2]TAKE COVER(T2 6/10) | [0]*EL DIABLO - BANDIT BOSS 386/506hp (6/9,6/10) | `move 0` — (0,2-1,2) 4C +TURN FIRE:TAKE_COVER | Cast TAKE COVER; Healed 84 HP; +1 EXTRA TURN |
| 203 | 15 | `combat` | 226/240hp +112shd 50atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 1/11), [2]TAKE COVER(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 386/506hp (6/9,6/10) | `move 6` — (2,1-2,2) 4D +TURN | +1 EXTRA TURN |
| 204 | 15 | `combat` | 226/240hp +112shd 50atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 1/11), [2]TAKE COVER(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 386/506hp (6/9,6/10) | `move 0` — (0,3-1,3) 3X ~50dmg | Dealt 50 dmg; Enemy cast EL DIABLO - BANDIT BOSS: DUAL VOLLEY; Blocked 98 dmg |
| 205 | 15 | `combat` | 226/240hp +14shd 50atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 1/11), [2]TAKE COVER(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 336/506hp (0/9,9/10) | `move 5` — (4,2-4,3) 3S+3T +3tonic | Enemy cast EL DIABLO - BANDIT BOSS: DIABLO CURSE; Took 8 dmg (14 blocked); Enemy healed 32 HP |
| 206 | 15 | `combat` | 218/240hp 50atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 4/11), [2]TAKE COVER(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 368/506hp (0/9,0/10) | `tmove 0 2` — (1,6-1,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 132 dmg |
| 207 | 15 | `combat` | 218/240hp 50atk · [0]SNAP SHOT(T1 0/6), [1]BUCKSHOT(T2 4/11), [2]TAKE COVER(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 236/506hp (3/9,0/10) | `move 7` — (4,2-4,3) 5T +TURN +5tonic | Cast BUCKSHOT; Dealt 180 dmg; +1 EXTRA TURN |
| 208 | 15 | `combat` | 218/240hp 50atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 1/11), [2]TAKE COVER(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 56/506hp (3/9,0/10) | `move 5` — (2,3-2,4) 4D+3T +TURN +3tonic | +1 EXTRA TURN |
| 209 | 15 | `combat` | 218/240hp 50atk · [0]SNAP SHOT(T1 3/6), [1]BUCKSHOT(T2 4/11), [2]TAKE COVER(T2 0/10) | [0]*EL DIABLO - BANDIT BOSS 56/506hp (3/9,0/10) | `tmove 0 9` — (3,3-4,3) 3D+3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 56 dmg; KO'd EL DIABLO - BANDIT BOSS; Cleared Lv 15 -> VICTORY! |

<details>
<summary>Board States & Raw JSON Replies by Turn (209 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=927p(384c)+9o 482ms
  r0:XSCSTXCT r1:TGDSDDCD r2:DCTXGGTT r3:TXXTXTDT r4:TCTGGCGG r5:XCCGTGXT r6:XGDXCSSC
#002 Lv01 T02 [combat] reply={"m":9} -> move 9 | tok=903p(384c)+5o 518ms
  r0:DTTDGXCT r1:XXGSTDCD r2:TDCSDGTT r3:DCDTGTDT r4:TSTGGCGG r5:XGCGTGXT r6:XGDXCSSC
#003 Lv01 T03 [combat] reply={"m":5} -> move 5 | tok=790p(384c)+5o 450ms
  r0:DTTCSXDX r1:XXGDGXCS r2:TDCSTDCT r3:DCDSDGTD r4:TSTTGTDT r5:XGCGTCXD r6:XGDXCSSC
#004 Lv01 T04 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=784p(384c)+9o 413ms
  r0:DTSXCTDX r1:XXTCSXCS r2:TDGDGXCT r3:DCCSTDTD r4:TSDSDGDT r5:XGCGGCXD r6:XGDXCSSC
#005 Lv01 T05 [combat] reply={"m":0} -> move 0 | tok=818p(384c)+5o 480ms
  r0:GGTSGTDX r1:DTGSCXCS r2:TDTCSXCT r3:DCGDGDTD r4:TSCSTGDT r5:XCDSDCXD r6:XGDXCSSC
#006 Lv01 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=789p(384c)+9o 431ms
  r0:GGCSGTDX r1:XSTSCXCS r2:TCTCSXCT r3:XCGDGDTD r4:TSCSTGDT r5:XCDSDCXD r6:XGDXCSSC
#007 Lv01 T06 [bounty_draft] reply={"p":1} -> pick 1 | tok=664p(384c)+5o 455ms
#008 Lv02 T01 [combat] reply={"m":12} -> move 12 | tok=968p(384c)+5o 406ms
  r0:CCSDXSDD r1:GTTCTCSD r2:GCDCCTCT r3:CXCXXCSD r4:SDXCDGXG r5:DSDGGXDG r6:CTCDCTXS
#009 Lv02 T02 [combat] reply={"m":13} -> move 13 | tok=910p(384c)+5o 406ms
  r0:CCDXDTDD r1:GCSTCTSD r2:GTTXXCCT r3:CCDSTTSD r4:SDCDDGXG r5:DSDGGXDG r6:CTCDCTXS
#010 Lv02 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=759p(384c)+9o 480ms
  r0:SCGTSDSD r1:DSDCDTXD r2:GGDTCCXT r3:GDSXXTDD r4:STTSTGSG r5:DSDGGDCG r6:CTCDCTSS
#011 Lv02 T04 [combat] reply={"m":0} -> move 0 | tok=834p(384c)+5o 444ms
  r0:SDSXSTDC r1:SCGXGGSD r2:GGDTSTXD r3:GDSTDGGT r4:STTSGDSG r5:DSDGGTCG r6:CTCDCTSS
#012 Lv02 T05 [combat] reply={"m":5} -> move 5 | tok=842p(384c)+5o 438ms
  r0:SDSSGGCS r1:SCXXSTSS r2:GGDTSTXD r3:GDSTDGGT r4:STTSGDSG r5:DSDGGTCG r6:CTCDCTSS
#013 Lv02 T06 [combat] reply={"m":3} -> move 3 | tok=847p(384c)+5o 398ms
  r0:SDSXGDCS r1:SCSGDGSS r2:GGDSSTXD r3:GDSTGDGT r4:STTSSDSG r5:DSDGSTCG r6:CTCDCTSS
#014 Lv02 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=812p(384c)+9o 510ms
  r0:SDGTDDCS r1:SCSXGGSS r2:GGXGDTXD r3:GDDTGDGT r4:STTSSDSG r5:DSDGSTCG r6:CTCDCTSS
#015 Lv02 T07 [bounty_draft] reply={"p":1} -> pick 1 | tok=653p(384c)+5o 402ms
#016 Lv03 T01 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=824p(384c)+9o 510ms
  r0:XDGXCGTX r1:GDGCSDXG r2:DTDTTGCS r3:XTDSSTTD r4:XCCTXCSG r5:SGCCXSXC r6:GXXTSTXG
#017 Lv03 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=769p(384c)+9o 519ms
  r0:CGTSGGTX r1:XXSXCDXG r2:DCGCSGCS r3:XTDSSTTD r4:XCCTXCSG r5:SGCCXSXC r6:GXXTSTXG
#018 Lv03 T03 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=810p(384c)+9o 494ms
  r0:DGCCGGTX r1:GGTSCDXG r2:GXSXSGCS r3:CCGCSTTD r4:DTDSXCSG r5:SGCTXSXC r6:GXXTSTXG
#019 Lv03 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=715p(384c)+9o 460ms
  r0:XDDXSGTX r1:GGTCCDXG r2:DXSXSGCS r3:CCGCGTTD r4:DTDSXCSG r5:SGCTXSXC r6:GXXTSTXG
#020 Lv03 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=768p(384c)+9o 395ms
  r0:TCDXXCTX r1:XDDXSGXG r2:GGTCCDCS r3:DXSXSTTD r4:DTDSXCSG r5:SGCTXSXC r6:GXXTSTXG
#021 Lv03 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=747p(384c)+9o 390ms
  r0:TCDSCSTX r1:XDDXXCXG r2:GGTXSGDS r3:DXSCSTTD r4:DTDSXCSG r5:SGCTXSXC r6:GXXTSTXG
#022 Lv03 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=746p(384c)+9o 510ms
  r0:TCDXCCTX r1:XDDCDSCG r2:GGTXTGDS r3:DXSCGTTD r4:DTDSXCSG r5:SGCTXSXC r6:GXXTSTXG
#023 Lv03 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=722p(384c)+9o 394ms
  r0:TTSXGCTX r1:XCDGXSCG r2:GGTXTGDS r3:DXSCGTTD r4:DTDSXCSG r5:SGCTXSXC r6:GXXTSTXG
#024 Lv03 T09 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=769p(384c)+9o 403ms
  r0:TTSGSCTX r1:XCDDGSCG r2:GGTGDTDS r3:DXCXSTTD r4:DTDGXCSG r5:SGCSXSXC r6:GXXDSTXG
#025 Lv03 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=731p(384c)+9o 512ms
  r0:TTDSGDTX r1:TTSGXCCG r2:XCDDCSDS r3:DXCSSTTD r4:DTDGGCSG r5:SGCSDSXC r6:GXXDSTXG
#026 Lv03 T11 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=747p(384c)+9o 464ms
  r0:TTDXTSCX r1:TTSSXTTG r2:XCDGGDDS r3:DXCDXTTD r4:DTDGGCSG r5:SGCSDSXC r6:GXXDSTXG
#027 Lv03 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=748p(384c)+9o 402ms
  r0:TTDTDTGX r1:TTSXCSCG r2:XCDSXSDS r3:DXCGGDTD r4:DTDDXTSG r5:SGCGGCXC r6:GXXDDTXG
#028 Lv03 T13 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=794p(384c)+9o 528ms
  r0:CSCDGTGX r1:TCSXCSCG r2:XCDSXSDS r3:DXCGGDTD r4:DTDDXTSG r5:SGCGGCXC r6:GXXDDTXG
#029 Lv03 T14 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=792p(384c)+9o 485ms
  r0:DTSDGSDC r1:TSSXCTGX r2:XCDSXSCG r3:DXCGGSTS r4:DTDDXTSG r5:SGCGGCXC r6:GXXDDTXG
#030 Lv03 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=755p(384c)+9o 470ms
  r0:DCSGGDDC r1:TTSDCCGX r2:XCDXXGCG r3:DXCGGSTS r4:DTDDXTTG r5:SGCGGCXC r6:GXXDDTXG
#031 Lv03 T16 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=800p(384c)+9o 540ms
  r0:DGDTTSSG r1:TCSGGTSC r2:XTSDXDDX r3:DCDXGSTS r4:TXCGXTTG r5:SGCGGCXC r6:GXXDDTXG
#032 Lv03 T16 [bounty_draft] reply={"p":1} -> pick 1 | tok=664p(384c)+5o 451ms
#033 Lv04 T01 [combat] reply={"m":1} -> move 1 | tok=912p(512c)+5o 572ms
  r0:SDTTXDXD r1:DSGTGGSX r2:CTGXTGXS r3:XDCXXDDG r4:DSDSCXGX r5:GSGSGDXX r6:SXTGGXST
#034 Lv04 T02 [combat] reply={"m":4} -> move 4 | tok=880p(384c)+5o 442ms
  r0:SDTTXSTG r1:DSGTGDSD r2:CTGXTGSS r3:XDCXXGGS r4:DSDSCDDG r5:GSGSGDGX r6:SXTGGXST
#035 Lv04 T03 [combat] reply={"m":11} -> move 11 | tok=1032p(384c)+5o 405ms
  r0:GCSDGSTG r1:SDSGXDSD r2:DSTSGGSS r3:CTGGTGGS r4:XSGDXDDG r5:GSCSCDGX r6:SXTSGXST
#036 Lv04 T04 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=881p(384c)+9o 518ms
  r0:GCGDXCGG r1:SDSDGSTD r2:DSSGXDSS r3:CTTSTGSS r4:XSGDXDDG r5:GSCSCDGX r6:SXTSGXST
#037 Lv04 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=821p(384c)+9o 445ms
  r0:GXGDXCTG r1:SGSDGTCD r2:DDSGXDXS r3:CCTSTGGS r4:XDGDXDDG r5:GSCSCDGX r6:XTTSGXST
#038 Lv04 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=794p(384c)+9o 417ms
  r0:CTDDXCTG r1:SCSDGTCD r2:DDSGXDXS r3:CCTSTGGS r4:XDGDXDDG r5:GSCSCDGX r6:XTTSGXST
#039 Lv04 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=726p(384c)+9o 406ms
  r0:CTDDXTTS r1:SCSDGCTG r2:DDSGXDCD r3:CCTSTSXS r4:XDGDXCGS r5:GSCSCTDX r6:XTTSGXST
#040 Lv04 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=814p(384c)+9o 501ms
  r0:CTSDDTTS r1:SCDTXCTG r2:DDSTGDCD r3:CCSDXSXS r4:XDTGTCGS r5:GSGTXTDX r6:XTTGGXST
#041 Lv04 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=773p(384c)+9o 482ms
  r0:CTCGDTTS r1:SCTSDCTG r2:DDTGGDCD r3:CCSDGSXS r4:XDGTTCGS r5:GSSTXTDX r6:XTGDGXST
#042 Lv04 T10 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=776p(384c)+9o 496ms
  r0:CCGGCTTS r1:SCXSCCTG r2:DDXGTGCD r3:CCSDGSXS r4:XDGTTCGS r5:GSSTXTDX r6:XTGDGXST
#043 Lv04 T11 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=781p(384c)+9o 500ms
  r0:CCGSXGDS r1:SCXGXDTG r2:DDXSSCTD r3:CCSDCSXS r4:XDGTXCGS r5:GSSTXTDX r6:XTGDGXST
#044 Lv04 T12 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=765p(384c)+9o 584ms
  r0:CDXSXSDS r1:SSGCCGTG r2:DDXSDDTD r3:CDXGDCXS r4:XCSSXSGS r5:GDGDXCDX r6:XTGDCGST
#045 Lv04 T13 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=771p(384c)+9o 496ms
  r0:DXCSXSDS r1:CTXCCGTG r2:DGGSDDTD r3:CGTGDCXS r4:XCSSXSGS r5:GDGDXCDX r6:XTGDCGST
#046 Lv04 T13 [bounty_draft] reply={"p":1} -> pick 1 | tok=653p(384c)+5o 609ms
#047 Lv05 T01 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=901p(384c)+9o 511ms
  r0:DXGCTTST r1:SXXTGSTD r2:DSGSXCGD r3:XGDGTCSG r4:XDTGSDSX r5:SXGXDCCD r6:DXCCXCCX
#048 Lv05 T02 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=902p(384c)+9o 539ms
  r0:DXGCXCDX r1:SXXTGSSD r2:DSGSXCGD r3:XGDGTCSG r4:XDTGSDSX r5:SXGXDCCD r6:DXCCXCCX
#049 Lv05 T03 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=895p(384c)+9o 446ms
  r0:DGGDXCDX r1:SCXXGSSD r2:DTSTXCGD r3:XXDCTCSG r4:DXTTSDSX r5:SSGXDCCD r6:DGCCXCCX
#050 Lv05 T04 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=848p(384c)+9o 395ms
  r0:DGGTGCGX r1:SCGDGSTD r2:DTSTXCGD r3:XXDCTCDG r4:DXTTSDGX r5:SSGXDCCD r6:DGCCXCCX
#051 Lv05 T05 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=827p(384c)+9o 934ms
  r0:DGTTCCXC r1:SCSTGSDS r2:DTGDGCXT r3:XXSTXCGX r4:DXDCTDTX r5:SSTTSCCD r6:DGGXDXCX
#052 Lv05 T06 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=809p(384c)+9o 445ms
  r0:DGCGXCXG r1:SCTSCSDG r2:DTSXGCTC r3:XXSSXCGC r4:DXDGCDTS r5:SSTDSCCD r6:DGGXDXCX
#053 Lv05 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=790p(384c)+9o 544ms
  r0:DGCGXSXG r1:SCTSSCDG r2:DTSXGDTC r3:XXSSXCGC r4:DXDGCDTS r5:SSTDSCCD r6:DGGXDXCX
#054 Lv05 T08 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=817p(384c)+9o 466ms
  r0:DGCSSTXG r1:SCTGDCDG r2:DTSGCDTC r3:XXSSGCGC r4:DXDGCDTS r5:SSTDSCCD r6:DGGXDXCX
#055 Lv05 T09 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=820p(384c)+9o 501ms
  r0:DGDXXTXG r1:SCCTSCDG r2:DTTSDDTC r3:XXSXCCGC r4:DXDSCDTS r5:SSTDSCCD r6:DGGXDXCX
#056 Lv05 T10 [combat] reply={"m":4} -> move 4 | tok=860p(384c)+5o 520ms
  r0:CGDGXTXG r1:GGDGSCDG r2:GCCSDDTC r3:STTXCCGC r4:DXDTCDTS r5:SSTDSCCD r6:SGGXDXCX
#057 Lv05 T11 [combat] reply={"m":4} -> move 4 | tok=831p(384c)+5o 456ms
  r0:GTXGXTXG r1:DCGGSCDG r2:XGTSDDTC r3:CGTXCCGC r4:SXCTCDTS r5:CSTDSCCD r6:DGGXDXCX
#058 Lv05 T12 [combat] reply={"m":2} -> move 2 | tok=946p(384c)+5o 429ms
  r0:GTGGXTXG r1:DCCGSCDG r2:XGGSDDTC r3:CGGXCCGC r4:SXXCCDTS r5:CSGDSCCD r6:DGGXDXCX
#059 Lv05 T13 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=817p(384c)+9o 485ms
  r0:GTTGXTXG r1:DCXCSCDG r2:XGTSDDTC r3:CGDXCCGC r4:SXXCCDTS r5:CSGDSCCD r6:DGGXDXCX
#060 Lv05 T14 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=842p(384c)+9o 390ms
  r0:TCXXCTXG r1:GTGTXTDG r2:DSTGSCTC r3:CTTCDDGC r4:SCDSCDTS r5:CTSDSCCD r6:DCGXDXCX
#061 Lv05 T15 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=885p(384c)+9o 493ms
  r0:TCTDDTXG r1:GTXTCTDG r2:DSSCSCTC r3:CTSCDDGC r4:SCDSCDTS r5:CTSDSCCD r6:DCGXDXCX
#062 Lv05 T16 [combat] reply={"m":2} -> move 2 | tok=942p(384c)+5o 494ms
  r0:TCCDDTXG r1:GTSTCTDG r2:DSCCSCTC r3:CTCCDDGC r4:SCTDCDTS r5:CTXDSCCD r6:DCGXDXCX
#063 Lv05 T17 [combat] reply={"m":3} -> move 3 | tok=880p(384c)+5o 528ms
  r0:TCGSCCXG r1:GTCDDTDG r2:DSSTSTTC r3:CTCCDDGC r4:SCTDCDTS r5:CTXDSCCD r6:DCGXDXCX
#064 Lv05 T18 [combat] reply={"m":2} -> move 2 | tok=837p(384c)+5o 484ms
  r0:CDXGCCXG r1:TCGSDTDG r2:GTCDSTTC r3:DSSTDDGC r4:STTDCDTS r5:CTXDSCCD r6:DCGXDXCX
#065 Lv05 T19 [combat] reply={"m":3} -> move 3 | tok=845p(384c)+5o 379ms
  r0:CDXXCDXG r1:TCGGCCDG r2:GTCDDTTC r3:DSSGSTGC r4:STTSCDTS r5:CTXTSCCD r6:DCGXDXCX
#066 Lv05 T19 [power_draft] reply={"p":0} -> pick 0 | tok=692p(384c)+5o 412ms
#067 Lv06 T01 [combat] reply={"m":5} -> move 5 | tok=882p(384c)+5o 480ms
  r0:DSDTGSXC r1:XDSCGCXC r2:CCSTXCST r3:DCTCTSCG r4:DTXDXDDC r5:CXSTSDXG r6:XXGSDCGG
#068 Lv06 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=921p(384c)+9o 416ms
  r0:GDCTGSXC r1:DSDCGCXC r2:XXSTXCST r3:CDSCTSCG r4:DSTTXDDC r5:CCSTSDXG r6:XCGSDCGG
#069 Lv06 T03 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=963p(384c)+9o 487ms
  r0:GDCDGSXC r1:DSDSGCXC r2:XXSDXCST r3:CDSCCSCG r4:DSTTXDDC r5:CCSCSDXG r6:XCGSDCGG
#070 Lv06 T04 [combat] reply={"m":8} -> move 8 | tok=954p(384c)+5o 390ms
  r0:GDCCXTXC r1:DSDDXDXC r2:XXSSTGST r3:CDSDXSSG r4:DSTTXDDC r5:CCSCSDXG r6:XCGSDCGG
#071 Lv06 T05 [combat] reply={"m":5} -> move 5 | tok=910p(384c)+5o 496ms
  r0:GDXCXTXC r1:DSDDXDXC r2:XXGSTGST r3:CDSDXSSG r4:DTCTXDDC r5:CCDCSDXG r6:XCGSDCGG
#072 Lv06 T06 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=887p(384c)+9o 526ms
  r0:XGGXDTXT r1:SGCSXDXT r2:STSCCGSG r3:XGGSXSSC r4:CDSDTDDC r5:DTDTSDXT r6:XCGSDCGC
#073 Lv06 T07 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=937p(384c)+9o 491ms
  r0:SSDSSGXT r1:XGTGDTXT r2:STCTSGSG r3:XGGTXSSC r4:CDSDTDDC r5:DTDTSDXT r6:XCGSDCGC
#074 Lv06 T08 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=889p(384c)+9o 495ms
  r0:SSDTGXTT r1:XGTDSGXT r2:STCCDTXG r3:XGGTSGSC r4:CDSSXSSC r5:DTDGSDXT r6:XCGSDCGC
#075 Lv06 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=865p(384c)+9o 479ms
  r0:SSDXDSDT r1:XGDTGXTT r2:STTDSGXG r3:XGCCDTXC r4:CDGTXGSC r5:DTDGSDXT r6:XCGSDCGC
#076 Lv06 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=870p(384c)+9o 374ms
  r0:STTCDGGC r1:XSDXGSTT r2:SGDDSGCG r3:XGCCDTDC r4:CDGTXGSC r5:DTDGSDXT r6:XCGSDCGC
#077 Lv06 T10 [bounty_draft] reply={"p":2} -> pick 2 | tok=678p(384c)+5o 492ms
#078 Lv07 T01 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=935p(384c)+9o 430ms
  r0:CTXTDDGD r1:SSDCCDGX r2:XSDGCSTS r3:TTXXDCGX r4:GGXSDTGC r5:TXSTTGTS r6:XCXCDDXT
#079 Lv07 T02 [combat] reply={"m":6,"t":0} -> tmove 0 6 | tok=926p(384c)+9o 386ms
  r0:CTCTDDGD r1:SSXCCDGX r2:XSDGCSTS r3:TTGXDCGX r4:GGXSDTGC r5:TSDTTGTS r6:XCDCDDXT
#080 Lv07 T03 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=895p(384c)+9o 407ms
  r0:CTCGDSTD r1:SSXTCDGX r2:XSDCCDGS r3:TTGGDSTX r4:GGXXDCGC r5:TSDSCGGS r6:XCDCCDXT
#081 Lv07 T04 [combat] reply={"m":2} -> move 2 | tok=854p(384c)+5o 479ms
  r0:CTCTGDTD r1:SSXGDSGX r2:XSDTSDGS r3:TTGCTCTX r4:GGXGSSGC r5:TSDXTCGS r6:XCCSSGXT
#082 Lv07 T05 [combat] reply={"m":0,"t":0} -> tmove 0 0 | tok=900p(384c)+9o 492ms
  r0:SGGTGDTD r1:CTCTDSGX r2:SSXGSDGS r3:XSDTTCTX r4:TTXCSSGC r5:TSDXTCGS r6:XCCSSGXT
#083 Lv07 T06 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=1028p(384c)+9o 511ms
  r0:XCSXTDTD r1:SXXSTSGX r2:SSXXSDGS r3:XSDTTCTX r4:TTXCSSGC r5:TSDXTCGS r6:XCCSSGXT
#084 Lv07 T07 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=882p(384c)+9o 500ms
  r0:CCGXTDTD r1:SCTSTSGX r2:SSGXSDSS r3:XSSTTCTX r4:TTDCSSGC r5:TSDXTCGS r6:XCCSSXTT
#085 Lv07 T08 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=818p(384c)+9o 400ms
  r0:CCGXSGSG r1:SCTSCDTD r2:SSGXTDGX r3:XSSTXCTX r4:TTDCSSGC r5:TSDXTCGS r6:XCCSSXTT
#086 Lv07 T09 [combat] reply={"m":6} -> move 6 | tok=905p(384c)+5o 491ms
  r0:SCGXDXGX r1:TCTSSGXD r2:CSGXCGDG r3:CXSTTCTX r4:TTDCDTTX r5:TSDXTCGS r6:XCCSSXST
#087 Lv07 T10 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=917p(384c)+9o 459ms
  r0:SCGTCDDX r1:TCTXDXGD r2:CSGSSGXG r3:CXSXCGDX r4:TTDCDCTX r5:TSDXTCGS r6:XCCSSXST
#088 Lv07 T11 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=875p(384c)+9o 469ms
  r0:STDCDSTX r1:TCGTCXGD r2:CCTXDGXG r3:CXGXCGDX r4:TTDCDCTX r5:TSDXTCGS r6:XCCSSXST
#089 Lv07 T12 [combat] reply={"t":1,"m":10} -> tmove 1 10 | tok=899p(384c)+9o 471ms
  r0:STDTDSTT r1:TCGTCXGC r2:CCTDDGGD r3:CXGCCGDX r4:TTDTDCTD r5:TSDCTCGS r6:XCCSSXST
#090 Lv07 T13 [combat] reply={"m":2} -> move 2 | tok=924p(384c)+5o 501ms
  r0:SXGTDGTT r1:TTDXTSGC r2:CCGTCXGD r3:CCTTDGDX r4:TXGDCGTD r5:TTDCDCGS r6:XSDTTCXT
#091 Lv07 T14 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=924p(384c)+9o 515ms
  r0:SXGCDGTT r1:TTDTXSGC r2:CCGXCXGD r3:CCTTDGDX r4:TXGDCGTD r5:TTDCDCGS r6:XSDTTCXT
#092 Lv07 T14 [bounty_draft] reply={"p":1} -> pick 1 | tok=681p(384c)+5o 456ms
#093 Lv08 T01 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=1087p(384c)+9o 525ms
  r0:SXTCCXST r1:DXTXCGSD r2:XCCSSDTS r3:SGSXXTDS r4:DGXXGXSX r5:CXXGXGGC r6:TTDGXDTD
#094 Lv08 T02 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=887p(384c)+9o 508ms
  r0:SXSDDTST r1:DXTCGXSD r2:XCTXTGTS r3:SGCSCDDS r4:DGSXCTSX r5:CXXGSGGC r6:TTDGGDTD
#095 Lv08 T03 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=849p(384c)+9o 492ms
  r0:SXXTTCCT r1:DTSSDTSD r2:XDTDGXSS r3:SCTCTGTS r4:DGCXCDDX r5:CGSSCTSC r6:TTDGSDTD
#096 Lv08 T04 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=826p(384c)+9o 509ms
  r0:SXXTTGGX r1:DTSSTCDT r2:XDTDGXCS r3:SCTCTGGT r4:DGCXCDDX r5:CGSSCTSC r6:TTDGSDTD
#097 Lv08 T05 [combat] reply={"m":7} -> move 7 | tok=856p(384c)+5o 473ms
  r0:SXDGGDSX r1:DTXSCDGT r2:XDTTSGCS r3:SCTCTXCT r4:DGCXCDDX r5:CGSSCTSC r6:TTDGSDTD
#098 Lv08 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=837p(384c)+9o 620ms
  r0:SXSSTDGX r1:DTDTCGST r2:XDXSDGCS r3:SCTTSXCT r4:DGTCTDDX r5:CGCXCTSC r6:TTDGCDTD
#099 Lv08 T07 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=879p(384c)+9o 468ms
  r0:DDGCTDGX r1:XTCTCGST r2:DTXSDGCS r3:SCTTSXCT r4:DGTCTDDX r5:CGCXCTSC r6:TTDGCDTD
#100 Lv08 T08 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=875p(384c)+9o 521ms
  r0:SXSGTDGX r1:XCXCCGST r2:DSCSDGCS r3:SCTTSXCT r4:DCSCTDDX r5:CXGXCTSC r6:TTDGCDTD
#101 Lv08 T08 [bounty_draft] reply={"p":1} -> pick 1 | tok=689p(384c)+5o 467ms
#102 Lv09 T01 [combat] reply={"m":5} -> move 5 | tok=879p(384c)+5o 411ms
  r0:DSXGXCGC r1:GSCDXSTS r2:DTGSCCTD r3:XCDTDDST r4:SXGSDSCC r5:TCTSTSCS r6:XXTTSGXS
#103 Lv09 T02 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=948p(384c)+9o 402ms
  r0:DSTGCGGC r1:GSXDGCTS r2:DTCGGSTD r3:XCGDDCST r4:SXDSCDCC r5:TCGTDSCS r6:XXTSDGXS
#104 Lv09 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=926p(384c)+9o 390ms
  r0:DSTCDXGD r1:GSTDGSGC r2:DTXGCGTS r3:XCCDCCTD r4:SXDSGSST r5:TCGTDSCS r6:XXTSDGXS
#105 Lv09 T04 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=946p(384c)+9o 404ms
  r0:DSTDTGGD r1:GSTCDCGC r2:DTXDCSTS r3:XCCDCCTD r4:SXDSGSST r5:TCGTDSCS r6:XXTSDGXS
#106 Lv09 T05 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=918p(384c)+9o 401ms
  r0:DTGDSGGD r1:GSTCDCGC r2:DSTTGSTS r3:XTXGTCTD r4:SXDSGSST r5:TCGTDSCS r6:XXTSDGXS
#107 Lv09 T06 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=894p(384c)+9o 486ms
  r0:GSGDSGCX r1:DTGCDCDD r2:GSTTGSTT r3:DSTGTCGD r4:STDSGSGC r5:TCGTDSCS r6:XXTSDGXD
#108 Lv09 T07 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=871p(384c)+9o 500ms
  r0:GSTSXGTX r1:DTGCSCXD r2:GSGDSGTT r3:DSTCDGTD r4:STDSGSGC r5:TCGTDXCS r6:XXTSDGXD
#109 Lv09 T08 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=863p(384c)+9o 479ms
  r0:GSTSGCCX r1:DTGCDGSD r2:GSGDDCTT r3:DSTCTGCD r4:STDSXSXC r5:TCGTSXCS r6:XXTSSGXD
#110 Lv09 T09 [combat] reply={"t":1,"m":9} -> tmove 1 9 | tok=894p(384c)+9o 394ms
  r0:GSTXDCCD r1:DTGSGCGX r2:GSGDDTDD r3:DSTCDGST r4:STDSTGTD r5:TCGTSSCS r6:XXTSSGXD
#111 Lv09 T10 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=895p(384c)+9o 412ms
  r0:GSTGSDTD r1:DTGGXXCX r2:GSTDDSGD r3:DSGXCCDT r4:STGSDSSD r5:TCTDGGTS r6:XXGSSCXD
#112 Lv09 T11 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=964p(384c)+9o 487ms
  r0:GSDGSSTD r1:DTCGSDTC r2:GSGDDSGD r3:DSGXCCDT r4:STTSDSSD r5:TCGDGGTS r6:XXGSSCXD
#113 Lv09 T11 [bounty_draft] reply={"p":2} -> pick 2 | tok=687p(384c)+5o 408ms
#114 Lv10 T01 [combat] reply={"t":1,"m":11} -> tmove 1 11 | tok=1032p(384c)+9o 387ms
  r0:TTXXSSGT r1:GXCSGCTD r2:SGDTCGTC r3:GDSSDCCX r4:TDXCCTCG r5:XXGTGSGS r6:XSXCDSDS
#115 Lv10 T02 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=958p(384c)+9o 390ms
  r0:TTXSCDCT r1:GXCXSSGD r2:SGDSGCTC r3:GDSTCGTX r4:TDXSDTCG r5:XXGTGSGS r6:XSXCDSDS
#116 Lv10 T03 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=861p(384c)+9o 399ms
  r0:DTXGTCCT r1:TCGTCDGD r2:GDCSGCTC r3:SGDTCGTX r4:GDSSDTCG r5:TDXTGSGS r6:XSGCDSDS
#117 Lv10 T04 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=851p(384c)+9o 423ms
  r0:DGXGTCCT r1:TCGTCDGD r2:GXCSGCTC r3:STGTCGTX r4:GTSSDTCG r5:TCXTGSGS r6:XSGCDSDS
#118 Lv10 T05 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=866p(384c)+9o 464ms
  r0:DGXGTXSC r1:TCGTCSGT r2:GXCSGXGD r3:STGTCDDC r4:GTSSDCTX r5:TCXTGDGG r6:XSGCDSDS
#119 Lv10 T06 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=895p(384c)+9o 401ms
  r0:DGDCSTGS r1:TCXSGSSC r2:GXCCGXGT r3:STGDTXGD r4:GTSSCDDC r5:TCXTGCTX r6:XSGCCSDS
#120 Lv10 T07 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=882p(384c)+9o 406ms
  r0:DGDDGGTS r1:TCXCTGDC r2:GXCSGTST r3:STGCGXSD r4:GTSDTXDC r5:TCXSCDTX r6:XSGTGSDS
#121 Lv10 T08 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=864p(384c)+9o 395ms
  r0:DGDDCGTS r1:TCXCCTDC r2:GXCSGTST r3:STGCXXSD r4:GTSDTXDC r5:TCXSCDTX r6:XSGTGSDS
#122 Lv10 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=801p(384c)+9o 378ms
  r0:DTCGSGTS r1:TGDDCTDC r2:GXXSGTST r3:STGCXXSD r4:GTSDTXDC r5:TCXSCDTX r6:XSGTGSDS
#123 Lv10 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=815p(384c)+9o 410ms
  r0:DTCGCGGS r1:TGDDSDGD r2:GXXSGDST r3:STGCXXSD r4:GTSDTXDC r5:TCXSCDTX r6:XSGTGSDS
#124 Lv10 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=799p(384c)+9o 386ms
  r0:DTCCSSGS r1:TGDDSDXD r2:GXXSGDST r3:STGCXXSD r4:GTSDTXDC r5:TCXSCDTX r6:XSGTGSDS
#125 Lv10 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=803p(384c)+9o 414ms
  r0:DTCCGXGS r1:TGDDSTTG r2:GXXSGCTD r3:STGCXCDT r4:GTSDTXSD r5:TCXSCXXC r6:XSGTGTSX
#126 Lv10 T13 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=789p(384c)+9o 411ms
  r0:DTCCGDCC r1:TGDDSXTD r2:GXXSGSCX r3:STGCCTGS r4:GTSDTTSG r5:TCXSCCXC r6:XSGTGTSX
#127 Lv10 T14 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=810p(384c)+9o 400ms
  r0:DTCXSXCC r1:TGDCGCTD r2:GXXDGGCX r3:STGCCXGS r4:GTSDTDSG r5:TCXSCXXC r6:XSGTGCSX
#128 Lv10 T15 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=874p(384c)+9o 474ms
  r0:DTCDSCTC r1:TGDXSCXC r2:GXXCGTCD r3:STGDGSTX r4:GTSDTGGS r5:TCXSCDSG r6:XSGTGCSC
#129 Lv10 T16 [combat] reply={"m":7} -> move 7 | tok=942p(384c)+5o 504ms
  r0:DXXCGTCC r1:DDGTDCTC r2:TTCDSCXD r3:SSCTSTCX r4:GDSTTSTS r5:TCXSCDSG r6:XSGTGCSC
#130 Lv10 T17 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=947p(384c)+9o 398ms
  r0:DXXSCTCC r1:DDGCGTCC r2:TTCTDCTD r3:SSCDSCXX r4:GDSTSSCS r5:TCXSCDSG r6:XSGTGCSC
#131 Lv10 T18 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=869p(384c)+9o 486ms
  r0:DXXSGCTX r1:DDGCCGDC r2:TTCTGTCC r3:SSCDDTXD r4:GDSTSCCX r5:TCXSCDTG r6:XSGTGCXC
#132 Lv10 T18 [power_draft] reply={"p":1} -> pick 1 | tok=718p(384c)+5o 475ms
#133 Lv11 T01 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=995p(384c)+9o 427ms
  r0:DDSCXDSG r1:DCCTGDTT r2:GXSDDGDG r3:GXTTCTDC r4:STCSXCCT r5:XTXDXDSX r6:TSDDGDTG
#134 Lv11 T02 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=993p(384c)+9o 399ms
  r0:DTDSSDSG r1:DDSCXCTT r2:GXSTGDGG r3:GXTTCTDC r4:STCSXCCT r5:XTXDXDSX r6:TSDDGDTG
#135 Lv11 T03 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=910p(384c)+9o 388ms
  r0:CSCGSTCG r1:DCGGSDST r2:GDTXCCTG r3:GTGCXDGC r4:SDSTGTDT r5:XSCSXDSX r6:TSXDXGTG
#136 Lv11 T04 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=999p(384c)+9o 426ms
  r0:CSCCTCTG r1:DCGTDXGT r2:GDTDXSCG r3:GTGGDXTC r4:SDSXTDGT r5:XSCSCXSX r6:TSXDGGTG
#137 Lv11 T05 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=979p(384c)+9o 471ms
  r0:CSSTTCTG r1:DSGTDXGT r2:GDTDXSCG r3:GTGGDXTC r4:SDSXTDGT r5:XSCSCXSX r6:TSXDGGTG
#138 Lv11 T06 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=1040p(384c)+9o 502ms
  r0:CSSGSXTG r1:DSGTTSGT r2:GDTTDCCG r3:GTGGSTTC r4:SDSXTDGT r5:XSCSCXSX r6:TSXDGGTG
#139 Lv11 T07 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=1009p(384c)+9o 395ms
  r0:CSTGTSTG r1:DSCTTXGT r2:GDCTDCCG r3:GTXGSTTC r4:SDSXTDGT r5:XSCSCXSX r6:TSXDGGTG
#140 Lv11 T08 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=949p(384c)+9o 393ms
  r0:CGSSTSTS r1:CSTGTXTS r2:DSCTDCCD r3:GDCGSTTC r4:GTXXTDGT r5:XDCSCXSX r6:TSXDGGTG
#141 Lv11 T09 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=833p(384c)+9o 383ms
  r0:CCTTXCTX r1:CSTCGCXD r2:DSCGTDSS r3:GDDTTSCS r4:GTCGDSGD r5:XDTSTDGX r6:TSXDCXST
#142 Lv11 T09 [bounty_draft] reply={"p":0} -> pick 0 | tok=705p(384c)+5o 539ms
#143 Lv12 T01 [combat] reply={"m":4} -> move 4 | tok=894p(384c)+5o 458ms
  r0:TXCSXTDT r1:CXDCSDCS r2:TTCGTDDC r3:CDSGXGTD r4:SXGSCGGX r5:CGSGTXTD r6:DXCTSSGX
#144 Lv12 T02 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=892p(384c)+9o 403ms
  r0:TXSGXTDT r1:CXSXSDCS r2:TTCGTDDC r3:CDCXXGTD r4:SXDSCGGX r5:CGCCTXTD r6:DXCTSSGX
#145 Lv12 T03 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=993p(384c)+9o 449ms
  r0:TXSCXGDS r1:CXSCXDCS r2:TTCGSXDC r3:CDCGTCTD r4:SXDSCTGX r5:CGCCTXTD r6:DXCTSSGX
#146 Lv12 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=882p(384c)+9o 437ms
  r0:TTXSCGXC r1:CXSCCXTS r2:TTSSTGDS r3:CDCCDSTD r4:SXCSTCGX r5:CGDSDXTD r6:DXCTSSGX
#147 Lv12 T05 [combat] reply={"m":4} -> move 4 | tok=902p(384c)+5o 411ms
  r0:DCDDCGXC r1:TTXCCXTS r2:CXDSTGDS r3:CDCXDSTD r4:SXCCTCGX r5:CGDCDXTD r6:DXCTSSGX
#148 Lv12 T06 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=951p(384c)+9o 390ms
  r0:SXTGCGXC r1:DDTDCXTS r2:CXGSTGDS r3:CDXXDSTD r4:SXDCTCGX r5:CGXDDXTD r6:DXDTSSGX
#149 Lv12 T07 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=969p(384c)+9o 412ms
  r0:CDSDCGXC r1:SSDGGXTS r2:DGDGCGDS r3:CSTDTSTD r4:CSTSDCGX r5:SXGCTXTD r6:CDGTSSGX
#150 Lv12 T08 [combat] reply={"m":0} -> move 0 | tok=866p(384c)+5o 381ms
  r0:CTSXGCXC r1:SGDDCXTS r2:DGDGCGDS r3:CDTDTSTD r4:CSTSDCGX r5:XGGCTXTD r6:CDGTSSGX
#151 Lv12 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=827p(384c)+9o 421ms
  r0:XTDTCDXC r1:DGSTTGTS r2:CGDGDGDS r3:CDTDTSTD r4:SSTSDCGX r5:DGGCTXTD r6:XDGTSSGX
#152 Lv12 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=853p(384c)+9o 471ms
  r0:XTDXDTST r1:DGSTCDXS r2:CGDGDGDS r3:CDTDTSTD r4:SSTSDCGX r5:DGGCTXTD r6:XDGTSSGX
#153 Lv12 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=835p(384c)+9o 482ms
  r0:XTDXCXXS r1:DGSTDXTD r2:CGDGCGXC r3:CDTDTSTD r4:SSTSDCGX r5:DGGCTXTD r6:XDGTSSGX
#154 Lv12 T12 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=838p(384c)+9o 428ms
  r0:XCCSXCDS r1:DTDCDXTD r2:CGSTCGXC r3:CGTGTSTD r4:SSTSDCGX r5:DGGCTXTD r6:XDGTSSGX
#155 Lv12 T13 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=863p(384c)+9o 494ms
  r0:GCCGXCDS r1:XSCCDXTD r2:DXGXCGXC r3:CGDGTSTD r4:CDTSDCGX r5:DTGTCXTD r6:XDGGSSGX
#156 Lv12 T14 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=834p(384c)+9o 382ms
  r0:GSSTSCDS r1:XCDDXXTD r2:DSTGDGXC r3:CXDXTSTD r4:CDTSDCGX r5:DTGTCXTD r6:XDGGSSGX
#157 Lv12 T15 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=845p(384c)+9o 573ms
  r0:GSSTXGXS r1:XCDDSCGD r2:DSTGDGTC r3:CXDXTSDD r4:CDTSDCDX r5:DTGTCXGD r6:XDGGSSGX
#158 Lv12 T16 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=976p(384c)+9o 436ms
  r0:GTDCXTXS r1:XSXSXCCD r2:DCSTSCTC r3:CSTGTSDD r4:CXDXDCDX r5:DDGSCXGD r6:XDGGSSGX
#159 Lv12 T16 [bounty_draft] reply={"p":1} -> pick 1 | tok=712p(384c)+5o 485ms
#160 Lv13 T01 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=932p(384c)+9o 386ms
  r0:DXSGCDDC r1:SCXSGTSC r2:TTXDXTDT r3:SSCTCGCX r4:DTDXSDCT r5:XDDXDXTG r6:GDTTCDGD
#161 Lv13 T02 [combat] reply={"m":1} -> move 1 | tok=912p(384c)+5o 404ms
  r0:GGSGCDDC r1:DSTSGTSC r2:SCXDXTDT r3:TTCTCGCX r4:SSCXSDCT r5:XTDXDXTG r6:GDTTCDGD
#162 Lv13 T03 [combat] reply={"m":4} -> move 4 | tok=978p(384c)+5o 390ms
  r0:GTCGCDDC r1:DGCGGTSC r2:SXGDXTDT r3:TTDTCGCX r4:SSTXSDCT r5:XTDXDXTG r6:GDTTCDGD
#163 Lv13 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=895p(384c)+9o 400ms
  r0:TXTXCDDC r1:GTCGGTSC r2:DGCTXTDT r3:SXGDCGCX r4:SSDXSDCT r5:XTDXDXTG r6:GDTTCDGD
#164 Lv13 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=924p(384c)+9o 418ms
  r0:SGSXGDDC r1:GSTSCTSC r2:DGCTXTDT r3:SXGDCGCX r4:SSDXSDCT r5:XTDXDXTG r6:GDTTCDGD
#165 Lv13 T06 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=892p(384c)+9o 489ms
  r0:GSSCGDDC r1:GCTXCTSC r2:DGCTXTDT r3:TXGDCGCX r4:DSDXSDCT r5:XTDXDXTG r6:GDTTCDGD
#166 Lv13 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=902p(384c)+9o 481ms
  r0:GDTXGCDC r1:GSSXGDSC r2:DCTCCTDT r3:TGCXXTCX r4:DXGTCGCT r5:XSDXSXTG r6:GDDXCDGD
#167 Lv13 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=895p(384c)+9o 427ms
  r0:GXTTDCDC r1:GDTSGDSC r2:DSSDGTDT r3:TGTGXTCX r4:DXGDCGCT r5:XSDXSXTG r6:GDDXCDGD
#168 Lv13 T09 [combat] reply={"t":2,"m":7} -> tmove 2 7 | tok=920p(384c)+9o 490ms
  r0:GXCTXGCC r1:GDTSSCSC r2:DSSDTTDT r3:TGTGXTCX r4:DXTGCGCT r5:XSSXSXTG r6:GDTXCDGD
#169 Lv13 T10 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=922p(384c)+9o 415ms
  r0:TTDTGXCC r1:DDCXCSSC r2:SXSDXGDT r3:TCDSSCCX r4:DXXGXTCT r5:XXTDCGTG r6:GDSGCDGD
#170 Lv13 T10 [bounty_draft] reply={"p":1} -> pick 1 | tok=711p(384c)+5o 469ms
#171 Lv14 T01 [combat] reply={"m":3} -> move 3 | tok=992p(384c)+5o 373ms
  r0:DGTXSSDT r1:SGCXCTGD r2:GXDDXCDT r3:SSCGGCCG r4:GSTGXTXS r5:TDTXSXDX r6:SXSCGXGG
#172 Lv14 T02 [combat] reply={"t":2,"m":5} -> tmove 2 5 | tok=932p(384c)+9o 512ms
  r0:DGTCSSDT r1:SGCGCGGD r2:GXDSDCDT r3:SSCGGSCG r4:GSTGTTXS r5:TDTXSCDX r6:SXSCGCGG
#173 Lv14 T03 [combat] reply={"m":0,"t":2} -> tmove 2 0 | tok=1028p(384c)+9o 398ms
  r0:DGTGSGGC r1:SGCGCTXX r2:GXTCSSTT r3:SSCDSTDX r4:GSDGXSXS r5:TDTXDCDX r6:SXSCGCGG
#174 Lv14 T04 [combat] reply={"t":2,"m":7} -> tmove 2 7 | tok=975p(384c)+9o 406ms
  r0:DGTSSDSX r1:SGCGCTXS r2:GXTCSSTG r3:SSCDSTDC r4:GSDGXSSX r5:TDTXDCDT r6:SXSCGCGG
#175 Lv14 T05 [combat] reply={"t":2,"m":2} -> tmove 2 2 | tok=967p(384c)+9o 492ms
  r0:DDTSTDST r1:SXCGCDTX r2:XCTCCTXG r3:SSCDSSTC r4:GSDGXTDX r5:TDTXDCDT r6:SXSCGCGG
#176 Lv14 T06 [combat] reply={"t":2,"m":7} -> tmove 2 7 | tok=958p(384c)+9o 528ms
  r0:DDTDTDST r1:SXCSTDTX r2:XTTGCTXG r3:SSTDSSTC r4:GSDGXTDX r5:TDTXDCDT r6:SXSCGCGG
#177 Lv14 T07 [combat] reply={"t":2,"m":4} -> tmove 2 4 | tok=951p(384c)+9o 457ms
  r0:DDTTGDCD r1:SXCDTGDC r2:XTTSTSST r3:SSTGCDTG r4:GSDDSTTC r5:TDTGXSDX r6:SXSXDTDT
#178 Lv14 T08 [combat] reply={"t":2,"m":7} -> tmove 2 7 | tok=970p(384c)+9o 423ms
  r0:DGDSDGTD r1:SSXDXDCC r2:XDCCGGDT r3:SXCDCDTG r4:GSTGSTTC r5:TSTGXSDX r6:SXSXDTDT
#179 Lv14 T09 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=895p(384c)+9o 497ms
  r0:DSGCXDXD r1:DGXSXGDC r2:SSXCGGTD r3:XDCDCDTG r4:SXCGSTCC r5:GSTGXSDX r6:TXTXDTDT
#180 Lv14 T10 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=890p(384c)+9o 371ms
  r0:DSGCSTCT r1:DGXSXCTC r2:SSXCXGGD r3:XDCDCDSG r4:SXCGSCXC r5:GSTGXSDX r6:TXTXDTDT
#181 Lv14 T11 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=993p(384c)+9o 424ms
  r0:DSGXCSSD r1:DGSCSCGX r2:SSXCXGGD r3:XDCDCDSG r4:SXCGSCXC r5:GSTGXSDX r6:TXTXDTDT
#182 Lv14 T12 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=1019p(384c)+9o 471ms
  r0:STSDCGXD r1:DSTCSDGX r2:DGGCSGGD r3:XDCDCDSG r4:SXCGSCXC r5:GSTGXSDX r6:TXTXDTDT
#183 Lv14 T13 [combat] reply={"t":2,"m":10} -> tmove 2 10 | tok=996p(384c)+9o 395ms
  r0:CTGDCGGD r1:DTTCSDCX r2:DGGCSGDD r3:XDCDCDXS r4:SXCGSCXC r5:GSTGXSDX r6:TXTXDTDT
#184 Lv14 T14 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=927p(384c)+9o 506ms
  r0:CTGTXXSS r1:DTTDTXTC r2:DGGCSGGD r3:XDCDCDCX r4:SXCGSGTD r5:GSTGXSGS r6:TXTXDTDT
#185 Lv14 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=847p(384c)+9o 489ms
  r0:CSXSDXSS r1:DTGDXXTC r2:DGGCSGGD r3:XDCDCDCX r4:SXCGSGTD r5:GSTGXSGS r6:TXTXDTDT
#186 Lv14 T16 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=942p(384c)+9o 407ms
  r0:SGDSDXSS r1:CSXDXXTC r2:DTCGSGGD r3:DGDDCDCX r4:SDGGSGTD r5:GSTGXSGS r6:TXTXDTDT
#187 Lv14 T17 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=875p(384c)+9o 416ms
  r0:GXCCDXSS r1:XCDCXXTC r2:CGDSSGGD r3:DSXDCDCX r4:STCGSGTD r5:GSTGXSGS r6:TXTXDTDT
#188 Lv14 T18 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=842p(384c)+9o 481ms
  r0:GGCGDXSS r1:XSDCXXTC r2:CGDSSGGD r3:DTXDCDCX r4:TXCGSGTD r5:GGTGXSGS r6:TXTXDTDT
#189 Lv14 T19 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=820p(384c)+9o 496ms
  r0:TDGCDXSS r1:SGCCXXTC r2:XSDSSGGD r3:CGDDCDCX r4:DTXGSGTD r5:TXCTXSGS r6:TXTXDTDT
#190 Lv14 T20 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=866p(384c)+9o 384ms
  r0:TTCDDXSS r1:SSGCXXTC r2:XSCCSGGD r3:CGDSCDCX r4:DSTGSGTD r5:TXCTXSGS r6:TSTXDTDT
#191 Lv14 T20 [bounty_draft] reply={"p":0} -> pick 0 | tok=711p(384c)+5o 393ms
#192 Lv15 T01 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=1108p(384c)+9o 440ms
  r0:CCTCTGCX r1:XSCGCTGX r2:TDCCXCTC r3:DTXXGDTC r4:DCCGTXCS r5:GSSXDGCT r6:CTXTCGDX
#193 Lv15 T02 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=1007p(384c)+9o 570ms
  r0:STCTTGCX r1:XSCGCTGX r2:TDGCXCTC r3:DTXXGDTC r4:DCCGTXCS r5:GSSXDGCT r6:CTXTCGDX
#194 Lv15 T03 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=969p(384c)+9o 514ms
  r0:XTDGSSCX r1:GSXSCDGX r2:TTXSCXTC r3:STCGXSTC r4:XCCGGCCS r5:GSSXDGCT r6:CTXTCGDX
#195 Lv15 T04 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=967p(384c)+9o 482ms
  r0:XTDGSTCG r1:GSXSCTGC r2:TTXSCDTG r3:STCGXSTX r4:XCCGCDSX r5:GSSXDXCT r6:CTXTCSDX
#196 Lv15 T05 [combat] reply={"t":2,"m":3} -> tmove 2 3 | tok=931p(384c)+9o 502ms
  r0:XDCGSTCS r1:GTDGCTGS r2:TSXSCDTG r3:STXSXSTG r4:XTCGGDSC r5:GSSXDXCG r6:CTXTCSDT
#197 Lv15 T06 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=889p(384c)+9o 498ms
  r0:XSCGSTCS r1:GDDGCTGS r2:STXSCDTG r3:SDXSXSTG r4:XDCGGDSC r5:GSSXDXCG r6:CTXTCSDT
#198 Lv15 T07 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=954p(384c)+9o 477ms
  r0:XGCGSTCS r1:GDCGCTGS r2:SSXSCDTG r3:SSCSXSTG r4:XTCGGDSC r5:GSSXDXCG r6:CTXTCSDT
#199 Lv15 T08 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=1038p(384c)+9o 420ms
  r0:XCTSTTCS r1:GDCTSTGS r2:SSDTCDTG r3:SSGSCSTG r4:XTCGXDSC r5:GSTGDXCG r6:CTCTCSDT
#200 Lv15 T09 [combat] reply={"t":2,"m":3} -> tmove 2 3 | tok=951p(384c)+9o 511ms
  r0:XCSTDXCS r1:GDCDSTGS r2:SSDTCDTG r3:SSGSCSTG r4:XTCGXDSC r5:GSTGDXCG r6:CTCTCSDT
#201 Lv15 T10 [combat] reply={"m":1} -> move 1 | tok=1007p(384c)+5o 464ms
  r0:GSDSSXCS r1:XCSCCTGS r2:GDGSDDTG r3:SSDTCSTG r4:XTCDXDSC r5:GSTTDXCG r6:CTCTCSDT
#202 Lv15 T11 [combat] reply={"m":0} -> move 0 | tok=998p(384c)+5o 403ms
  r0:GGCXDXCS r1:XCDCCTGS r2:GDGSDDTG r3:SSDTCSTG r4:XTCDXDSC r5:GSTTDXCG r6:CTCTCSDT
#203 Lv15 T12 [combat] reply={"m":6} -> move 6 | tok=1043p(384c)+5o 419ms
  r0:GDDSXXCS r1:XGDXDTGS r2:GDGSDDTG r3:SSDTCSTG r4:XTCDXDSC r5:GSTTDXCG r6:CTCTCSDT
#204 Lv15 T13 [combat] reply={"m":0} -> move 0 | tok=1030p(384c)+5o 465ms
  r0:XTSSXXCS r1:GDSXDTGS r2:XGTSDDTG r3:GGCTCSTG r4:XTCDXDSC r5:GSTTDXCG r6:CTCTCSDT
#205 Lv15 T14 [combat] reply={"m":5} -> move 5 | tok=1006p(384c)+5o 525ms
  r0:DSGSCDCS r1:GCTTGTGS r2:DXSSDDTG r3:CTGSCSTG r4:CDSTXDSC r5:GTTDDXCG r6:CSTTCSDT
#206 Lv15 T15 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=957p(384c)+9o 381ms
  r0:DDSCGDCS r1:GSCTSTGS r2:DXSTDDTG r3:CTGSCSTG r4:CDTTXDSC r5:GTSDDXCG r6:CSGTCSDT
#207 Lv15 T16 [combat] reply={"m":7} -> move 7 | tok=1003p(384c)+5o 497ms
  r0:DDSXGSCD r1:GSCCGDSC r2:DXSTSTTS r3:CTGTDDTS r4:CDTSCSSC r5:GTSTXXCG r6:CSGTCSDT
#208 Lv15 T17 [combat] reply={"m":5} -> move 5 | tok=1108p(384c)+5o 417ms
  r0:DDGDGDDT r1:GSSDTGDD r2:DXCTDTCC r3:CTGDTDTS r4:CDSGDDSC r5:GTSGCSCG r6:CSGCCSDT
#209 Lv15 T18 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=1047p(384c)+9o 470ms
  r0:DDGDGDDT r1:GSSGXGDD r2:DXCCTTCC r3:CTGDGDTS r4:CDSGDDSC r5:GTSGCSCG r6:CSGCCSDT
```

</details>
