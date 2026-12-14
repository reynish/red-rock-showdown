# Game 04 · GUNSLINGER (DPS) — DEFEAT @ LV 8

- **Agent:** `GUNSLINGER` (DPS persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 8** (`defeat`, Level `8/15`, Stage `2`)
- **Final Hero:** LV `8` | HP `0/180` | SHD `0` | ATK `34` | Mult `1.55x`
- **Final Powers (2/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] QUICK DRAW` (T2 star, 10g)
- **Bounties Picked (6):** `iron_sights`, `bandolier_charge`, `iron_sights`, `bandolier_charge`, `iron_sights`, `hollow_points`
- **Combat Telemetry:** `78` swaps | `13` extra turns | `1181` dmg dealt | `333` dmg taken
- **LLM Usage & Timing:** `85` decisions (`0` fallbacks) | Prompt `72,326` tok (Cached `32,256` tok, `44.6%`) | Completion `621` tok | Total `72,947` tok | `43.53s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `tmove 0 14` — (5,4-6,4) 3X ~18dmg+3D | Dealt 18 dmg |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 0` — (1,0-2,0) 3D | (1,0-2,0) 3D |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 50/68hp | `tmove 0 3` — (3,2-3,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg |
| 4 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 20/68hp | `tmove 0 0` — (3,1-3,2) 3C | (3,1-3,2) 3C |
| 5 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 20/68hp | `move 0` — (5,5-6,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 20 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 6 | 1 | `bounty_draft` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 2 (HP 180->180) |
| 7 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 0` — (0,3-1,3) 3X ~22dmg | Dealt 22 dmg |
| 8 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 65/87hp | `tmove 0 0` — (3,1-3,2) 3C | +1 EXTRA TURN |
| 9 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 65/87hp | `tmove 0 0` — (1,0-1,1) 3C | (1,0-1,1) 3C |
| 10 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 65/87hp | `tmove 0 2` — (3,5-4,5) 3D | (3,5-4,5) 3D |
| 11 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 65/87hp | `move 2` — (1,4-2,4) 3X ~22dmg+3G +3gold | Cast SNAP SHOT; Dealt 58 dmg |
| 12 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 7/87hp | `move 5` — (3,1-3,2) 3X ~22dmg | Dealt 7 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 13 | 2 | `bounty_draft` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 3 (HP 180->180) |
| 14 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 13` — (5,2-6,2) 3S | (5,2-6,2) 3S |
| 15 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 11` — (4,1-4,2) 5C +TURN | +1 EXTRA TURN |
| 16 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 0` — (0,4-1,4) 3C | (0,4-1,4) 3C |
| 17 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 11` — (6,3-6,4) 3X ~24dmg | Dealt 24 dmg; Took 11 dmg |
| 18 | 3 | `combat` | 169/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 17` — (5,2-6,2) 3S | (5,2-6,2) 3S |
| 19 | 3 | `combat` | 169/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 53/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 4` — (3,0-3,1) 3X ~24dmg | Dealt 24 dmg |
| 20 | 3 | `combat` | 169/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 29/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 9` — (5,4-6,4) 3D | (5,4-6,4) 3D |
| 21 | 3 | `combat` | 169/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 29/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 3` — (1,2-2,2) 3D | Took 11 dmg |
| 22 | 3 | `combat` | 158/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 29/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 2` — (3,1-3,2) 3D | (3,1-3,2) 3D |
| 23 | 3 | `combat` | 158/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 29/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 1` — (2,0-2,1) 3S | (2,0-2,1) 3S |
| 24 | 3 | `combat` | 158/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 29/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 0` — (0,6-1,6) 3G +3gold | (0,6-1,6) 3G +3gold |
| 25 | 3 | `combat` | 158/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 29/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 2` — (4,0-4,1) 3X ~24dmg | Dealt 24 dmg; Took 24 dmg |
| 26 | 3 | `combat` | 134/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 5/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 7` — (4,3-4,4) 3X ~24dmg | Dealt 5 dmg; KO'd DUST DRIFTER |
| 27 | 3 | `combat` | 134/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 77/77hp | `move 2` — (5,3-5,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg |
| 28 | 3 | `combat` | 134/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 31/77hp | `tmove 1 0` — (0,3-0,4) 3G +3gold | (0,3-0,4) 3G +3gold |
| 29 | 3 | `combat` | 134/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 31/77hp | `tmove 1 0` — (1,0-2,0) 3X ~24dmg | Dealt 24 dmg |
| 30 | 3 | `combat` | 134/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 7/77hp | `tmove 1 2` — (0,4-0,5) 3G+3S FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 7 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 31 | 3 | `bounty_draft` | 134/180hp 24atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 4 (HP 134->170) |
| 32 | 4 | `combat` | 170/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 4` — (2,2-2,3) 3X ~28dmg | Dealt 28 dmg |
| 33 | 4 | `combat` | 170/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 70/98hp · [1]DUST DRIFTER 81/81hp | `move 1` — (1,3-2,3) 3X ~28dmg | Dealt 28 dmg; Took 26 dmg |
| 34 | 4 | `combat` | 144/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 42/98hp · [1]DUST DRIFTER 81/81hp | `move 0` — (0,2-0,3) 3X ~28dmg | Dealt 28 dmg |
| 35 | 4 | `combat` | 144/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 14/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,2-0,3) 3X ~28dmg | Dealt 14 dmg; KO'd CATTLE RUSTLER; Took 15 dmg |
| 36 | 4 | `combat` | 129/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 81/81hp | `move 0` — (2,4-3,4) 3D | (2,4-3,4) 3D |
| 37 | 4 | `combat` | 129/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 81/81hp | `move 0` — (0,6-1,6) 3T | (0,6-1,6) 3T |
| 38 | 4 | `combat` | 129/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 81/81hp | `move 5` — (4,4-4,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 53 dmg; +1 EXTRA TURN |
| 39 | 4 | `combat` | 129/180hp 28atk · [0]SNAP SHOT(T1 5/6) | [1]*DUST DRIFTER 28/81hp | `move 9` — (4,7-5,7) 3X ~28dmg | Dealt 28 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 40 | 4 | `bounty_draft` | 129/180hp 28atk · [0]SNAP SHOT(T1 5/6) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 5 (HP 129->174) |
| 41 | 5 | `combat` | 174/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 6` — (2,6-3,6) 5C +TURN | +1 EXTRA TURN |
| 42 | 5 | `combat` | 174/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 5` — (2,3-3,3) 3X ~30dmg+3T | Dealt 30 dmg |
| 43 | 5 | `combat` | 174/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 111/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 3` — (2,5-3,5) 3X ~30dmg | Dealt 30 dmg |
| 44 | 5 | `combat` | 174/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 81/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 2` — (0,3-1,3) 3X ~30dmg | Dealt 30 dmg |
| 45 | 5 | `combat` | 174/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 51/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 0` — (1,6-2,6) 3C | (1,6-2,6) 3C |
| 46 | 5 | `combat` | 174/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 51/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 3` — (3,5-3,6) 3S | Took 14 dmg |
| 47 | 5 | `combat` | 160/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 51/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 0` — (0,4-1,4) 3S | (0,4-1,4) 3S |
| 48 | 5 | `combat` | 160/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 51/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 0` — (0,5-1,5) 3S | (0,5-1,5) 3S |
| 49 | 5 | `combat` | 160/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 51/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 4` — (4,6-4,7) 3X ~30dmg | Dealt 30 dmg; Took 14 dmg |
| 50 | 5 | `combat` | 146/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 21/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 0` — (0,4-1,4) 3T | (0,4-1,4) 3T |
| 51 | 5 | `combat` | 146/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 21/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 7` — (4,4-5,4) 5S +TURN | +1 EXTRA TURN |
| 52 | 5 | `combat` | 146/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 21/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 9` — (4,2-4,3) 4G +TURN +4gold | +1 EXTRA TURN |
| 53 | 5 | `combat` | 146/180hp 30atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 21/141hp · [1]CATTLE RUSTLER 103/103hp | `move 7` — (3,2-4,2) 3T | Took 14 dmg |
| 54 | 5 | `combat` | 132/180hp 30atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 21/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 5` — (3,4-3,5) 3X ~30dmg | Dealt 63 dmg; KO'd SALOON BRAWLER; Took 39 dmg |
| 55 | 5 | `combat` | 93/180hp 30atk · [0]SNAP SHOT(T1 4/6) | [1]*CATTLE RUSTLER 61/103hp | `move 8` — (3,6-3,7) 4S +TURN | Cast SNAP SHOT; Dealt 61 dmg; KO'd CATTLE RUSTLER; Cleared Lv 5 -> power_draft |
| 56 | 5 | `power_draft` | 93/180hp 30atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 0` — Drafted QUICK DRAW (T2 star) | Drafted QUICK DRAW (T2 star); Started Lv 6 (HP 93->129) |
| 57 | 6 | `combat` | 129/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (0,2-1,2) 3S +3star | (0,2-1,2) 3S +3star |
| 58 | 6 | `combat` | 129/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 5` — (1,5-1,6) 3S +3star | Took 28 dmg |
| 59 | 6 | `combat` | 101/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 6/10) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 5` — (1,3-2,3) 3D | (1,3-2,3) 3D |
| 60 | 6 | `combat` | 101/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 6/10) | [0]*DUST OUTLAW 113/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (1,4-2,4) 3X ~30dmg | Dealt 30 dmg |
| 61 | 6 | `combat` | 101/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 6/10) | [0]*DUST OUTLAW 83/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 2` — (0,5-1,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 64 dmg |
| 62 | 6 | `combat` | 101/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 9/10) | [0]*DUST OUTLAW 19/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (5,4-5,5) 3T | (5,4-5,5) 3T |
| 63 | 6 | `combat` | 101/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 9/10) | [0]*DUST OUTLAW 19/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 5` — (4,5-4,6) 4S +TURN FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 76 dmg; KO'd DUST OUTLAW; +1 EXTRA TURN |
| 64 | 6 | `combat` | 101/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | [1]*DUST DRIFTER 33/90hp | `tmove 1 0` — (2,6-2,7) 3T | +1 EXTRA TURN |
| 65 | 6 | `combat` | 101/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 7/10) | [1]*DUST DRIFTER 33/90hp | `move 1` — (2,4-3,4) 3T | (2,4-3,4) 3T |
| 66 | 6 | `combat` | 101/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 7/10) | [1]*DUST DRIFTER 33/90hp | `tmove 1 0` — (2,2-3,2) 3C | (2,2-3,2) 3C |
| 67 | 6 | `combat` | 101/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 7/10) | [1]*DUST DRIFTER 33/90hp | `move 0` — (0,2-0,3) 3S FIRE:QUICK_DRAW | Dealt 33 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 68 | 6 | `bounty_draft` | 101/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 10/10) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 7 (HP 101->137) |
| 69 | 7 | `combat` | 137/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 4` — (2,1-2,2) 5S +TURN +5star | +1 EXTRA TURN |
| 70 | 7 | `combat` | 137/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 5/10) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 5` — (2,1-2,2) 4X ~49dmg +TURN | Dealt 49 dmg; +1 EXTRA TURN |
| 71 | 7 | `combat` | 137/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 5/10) | [0]*RATTLER BANDIT 79/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 0` — (0,2-1,2) 3X ~34dmg | Dealt 34 dmg; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 53 dmg |
| 72 | 7 | `combat` | 84/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 5/10) | [0]*RATTLER BANDIT 45/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 7` — (4,1-5,1) 3X ~34dmg | Dealt 34 dmg; +1 EXTRA TURN |
| 73 | 7 | `combat` | 84/180hp 34atk · [0]SNAP SHOT(T1 4/6), [1]QUICK DRAW(T2 8/10) | [0]*RATTLER BANDIT 11/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 3` — (1,2-2,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 11 dmg; KO'd RATTLER BANDIT |
| 74 | 7 | `combat` | 84/180hp 34atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 8/10) | [1]*DUST OUTLAW 118/118hp (6/9) | `move 7` — (3,5-3,6) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 64 dmg; +1 EXTRA TURN |
| 75 | 7 | `combat` | 84/180hp 34atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 1/10) | [1]*DUST OUTLAW 54/118hp (6/9) | `move 5` — (3,3-4,3) 3T+3C | Dealt 41 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 76 | 7 | `combat` | 64/180hp 34atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 1/10) | [1]*DUST OUTLAW 13/118hp (0/9) | `tmove 1 0` — (0,1-0,2) 3C | (0,1-0,2) 3C |
| 77 | 7 | `combat` | 64/180hp 34atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 1/10) | [1]*DUST OUTLAW 13/118hp (3/9) | `tmove 1 0` — (1,5-2,5) 3G +3gold | Took 18 dmg |
| 78 | 7 | `combat` | 46/180hp 34atk · [0]SNAP SHOT(T1 4/6), [1]QUICK DRAW(T2 1/10) | [1]*DUST OUTLAW 13/118hp (3/9) | `move 8` — (5,3-5,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 13 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 79 | 7 | `bounty_draft` | 46/180hp 34atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 1/10) | (wave cleared) | `pick 1` — Picked bounty HOLLOW POINTS | Picked bounty HOLLOW POINTS; Started Lv 8 (HP 46->46) |
| 80 | 8 | `combat` | 46/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 2` — (2,3-3,3) 5C +TURN | +1 EXTRA TURN |
| 81 | 8 | `combat` | 46/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 0` — (2,0-3,0) 3S +3star | Took 17 dmg |
| 82 | 8 | `combat` | 29/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (2,2-3,2) 3D | (2,2-3,2) 3D |
| 83 | 8 | `combat` | 29/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 0` — (0,3-1,3) 3S +3star | (0,3-1,3) 3S +3star |
| 84 | 8 | `combat` | 29/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 6/10) | [0]*DYNAMITE KID 140/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 0` — (0,7-1,7) 3G +3gold | Took 17 dmg |
| 85 | 8 | `combat` | 12/180hp 34atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 6/10) | [0]*DYNAMITE KID 140/140hp (7/8) · [1]DUST OUTLAW 124/124hp (7/9) | `tmove 0 0` — (0,5-1,5) 3T | Took 12 dmg; Defeated on Lv 8 |

<details>
<summary>Board States & Raw JSON Replies by Turn (85 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"t":0,"m":14} -> tmove 0 14 | tok=945p(0c)+9o 476ms
  r0:DGGCCTDS r1:TDCSDSCG r2:SGDTTDSD r3:SDSTGSGS r4:XSDCXCSC r5:DDXXDGXT r6:TGTDXDTX
#002 Lv01 T02 [combat] reply={"m":0} -> move 0 | tok=848p(384c)+5o 472ms
  r0:XGCXDCTS r1:DGCTDCDS r2:TDDGXTCG r3:SGGSDSSD r4:SDDTTDGC r5:XSSTGCXT r6:TGTCXGTX
#003 Lv01 T03 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=839p(384c)+9o 508ms
  r0:STSXDCTS r1:XDCGDCDS r2:TTCGXTCG r3:SCGXDSSD r4:SDDTTDGC r5:XSSGGCXT r6:TGCSXGTX
#004 Lv01 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=784p(384c)+9o 519ms
  r0:STSTGSTS r1:XDCGGCDS r2:TTCXTDTG r3:SCXXCSSD r4:SDDTTDGC r5:XSSGGCXT r6:TGCSXGTX
#005 Lv01 T05 [combat] reply={"m":0} -> move 0 | tok=727p(384c)+5o 453ms
  r0:TGCSGSTS r1:STDTGCDS r2:XDCXTDTG r3:TTGXCSSD r4:SXSTTDGC r5:XDDGGCXT r6:TGCSXGTX
#006 Lv01 T05 [bounty_draft] reply={"p":1} -> pick 1 | tok=683p(384c)+5o 422ms
#007 Lv02 T01 [combat] reply={"m":0} -> move 0 | tok=838p(384c)+5o 757ms
  r0:CGGCXXDS r1:TSDXTGCT r2:SSXTGTTX r3:TXCGTXDS r4:SCSSCGGD r5:GCTCDSTS r6:GDTXGDXC
#008 Lv02 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=735p(384c)+9o 508ms
  r0:CGGCSGTS r1:TSDTXCTT r2:SSXCSDCX r3:TXCGTXDS r4:SCSSCGGD r5:GCTCDSTS r6:GDTXGDXC
#009 Lv02 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=763p(384c)+9o 481ms
  r0:XXGTSGTS r1:CXGCXCTT r2:TCDTSDCX r3:SCXCTXDS r4:TGXGCGGD r5:GSTCDSTS r6:GDTXGDXC
#010 Lv02 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=803p(384c)+9o 506ms
  r0:XGGSGDSS r1:XCGSSGDT r2:TCDGXCSX r3:SXXTSDCS r4:TGXCTXDD r5:GSTTDSTS r6:GDTXGDXC
#011 Lv02 T05 [combat] reply={"m":2} -> move 2 | tok=879p(384c)+5o 490ms
  r0:XGGSCGXD r1:XCGSGXXS r2:TCDGXGST r3:SXXTSCSX r4:TGXCTXCS r5:GSTTDSTS r6:GDTXGDXC
#012 Lv02 T06 [combat] reply={"m":5} -> move 5 | tok=852p(384c)+5o 500ms
  r0:XDDTSGGD r1:XCTDDCDX r2:TCGCDGDT r3:SXDSCCGX r4:TGXTSXCS r5:GSXCDSTS r6:GDTXGDXC
#013 Lv02 T06 [bounty_draft] reply={"p":0} -> pick 0 | tok=688p(384c)+5o 482ms
#014 Lv03 T01 [combat] reply={"m":13} -> move 13 | tok=970p(384c)+5o 561ms
  r0:SGCDCGTS r1:STCSCGSD r2:DCDGGTXC r3:XGTTSSCD r4:XCCGXCGC r5:SCSXSCCS r6:DTCSSTGG
#015 Lv03 T02 [combat] reply={"m":11} -> move 11 | tok=1015p(384c)+5o 572ms
  r0:SGSDCGTS r1:STGSXGSD r2:DCCDCTXC r3:XDCSCSCD r4:XCTTSCGC r5:SCCGXCCS r6:DTCXSTGG
#016 Lv03 T03 [combat] reply={"m":0} -> move 0 | tok=940p(384c)+5o 492ms
  r0:SGXDCGTS r1:STDSXGSD r2:DCXDCTXC r3:XDTSCSCD r4:XTDTSCGC r5:SCSGXCCS r6:DTGXSTGG
#017 Lv03 T04 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=916p(384c)+9o 476ms
  r0:SGXSTTGS r1:STDDTGSD r2:DCXSDGXC r3:XDTDSTCD r4:XTDTXCGC r5:SCSGXCCS r6:DTGXSTGG
#018 Lv03 T05 [combat] reply={"t":0,"m":17} -> tmove 0 17 | tok=1014p(384c)+9o 613ms
  r0:SXCGCTGS r1:SXTCDGSD r2:DGDCTGXC r3:XTCTDTCD r4:XCDGTCGC r5:SCSGDCCS r6:DTGSSTGG
#019 Lv03 T06 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=957p(384c)+9o 474ms
  r0:SDGCXDGS r1:SXSGGTSD r2:DXCXCGXC r3:XGTGDGCD r4:XTDCDCGC r5:SCDGTCCS r6:DTGGDTGG
#020 Lv03 T07 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=882p(384c)+9o 488ms
  r0:SXGCXCXS r1:SXSGGTGD r2:DDCXCCTC r3:GDTGDDGD r4:XTDCDTSC r5:SCDGTCXS r6:DTGGDTGG
#021 Lv03 T08 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=867p(384c)+9o 516ms
  r0:SXGTTGGS r1:SXDTGDXD r2:DDCCSCGC r3:GDTTXCGD r4:XTDSXDSC r5:SCDGCTXS r6:DTGXTTGG
#022 Lv03 T09 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=806p(384c)+9o 491ms
  r0:TSTDGDGS r1:CGCGTDXD r2:SDGSSCGC r3:GDTTXCGD r4:XTDSXDSC r5:SCDGCTXS r6:DTGXTTGG
#023 Lv03 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=791p(384c)+9o 494ms
  r0:TSXDXDGS r1:CSCTGDXD r2:SGDDTCGC r3:GDCGXCGD r4:XTXSXDSC r5:SGDGCTXS r6:DTGXTTGG
#024 Lv03 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=773p(384c)+9o 491ms
  r0:TGDCXDGS r1:CCSGGDXD r2:GCXDTCGC r3:GXCTXCGD r4:XDCGXDSC r5:STXSCTXS r6:DTDXTTGG
#025 Lv03 T12 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=773p(384c)+9o 496ms
  r0:TGCCXDXD r1:CCSGGDTS r2:GXXDTCGC r3:GXDTXCXD r4:XDSGXDSC r5:STXSCTXS r6:DTDXTTGG
#026 Lv03 T13 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=938p(384c)+9o 624ms
  r0:DSDGXTXD r1:DSTSDTCD r2:GDCCSSDC r3:XXDSCXGT r4:CXCXSGGS r5:TGTGXSSD r6:TGSSXTSS
#027 Lv03 T14 [combat] reply={"m":2} -> move 2 | tok=763p(384c)+5o 456ms
  r0:DSDGDCSD r1:DSTCSTXD r2:GDCSDTCC r3:XXDGXSDT r4:CXCCXXGS r5:TGTGDGGD r6:TGSSCTSS
#028 Lv03 T15 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=744p(384c)+9o 434ms
  r0:GSDGXGGD r1:XSTCDCSD r2:GGCSSTXC r3:XXDGDTCT r4:CXCCXSDS r5:TGTDXXGD r6:TGSSCTSS
#029 Lv03 T16 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=751p(384c)+9o 477ms
  r0:GXGTXCSD r1:XSDXDCSD r2:GSTCSTXC r3:XGCSDTCT r4:XXDGXSDS r5:TGTDXXGD r6:TGSSCTSS
#030 Lv03 T17 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=923p(384c)+9o 537ms
  r0:XTTSGSGG r1:DTCXSSTT r2:SSGTSDST r3:CTGSXGGC r4:SDXSDCDS r5:DSGTCCGS r6:XGTCXTTG
#031 Lv03 T17 [bounty_draft] reply={"p":2} -> pick 2 | tok=682p(384c)+5o 446ms
#032 Lv04 T01 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=888p(384c)+9o 510ms
  r0:SCSXTCCS r1:SSTTDCGG r2:TGCXXSGC r3:SGXTCSCD r4:TCXSTCDS r5:CSDCGGXG r6:CDGDTCDC
#033 Lv04 T02 [combat] reply={"m":1} -> move 1 | tok=903p(384c)+5o 486ms
  r0:SDGCTCCS r1:SCDXDCGG r2:TSXTXSGC r3:SGTCCSCD r4:TGSTTCDS r5:CCTSGGXG r6:CSGCTCDC
#034 Lv04 T03 [combat] reply={"m":0} -> move 0 | tok=898p(384c)+5o 496ms
  r0:XXGXTTSS r1:TDSCXGTG r2:XCGDTCSC r3:GGDCDSDD r4:TGSTTSDS r5:CCTSGGXG r6:CSGCTCDC
#035 Lv04 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=849p(384c)+9o 500ms
  r0:DSXGXXGC r1:TDSCGDTS r2:XCGDXDSG r3:GGDCTGXC r4:TGSTDCCD r5:CCTSTSTX r6:CSGCTCSC
#036 Lv04 T05 [combat] reply={"m":0} -> move 0 | tok=786p(384c)+5o 423ms
  r0:TXXSCTGC r1:DSGDCTTS r2:TDGDXDSG r3:XCSCDGXC r4:TGDCSCCD r5:CCTDGSTX r6:CSGCXCSC
#037 Lv04 T06 [combat] reply={"m":0} -> move 0 | tok=817p(384c)+5o 464ms
  r0:TXXDTTGC r1:DSGSDSTS r2:TDGDGDSG r3:XCSCXGXC r4:TGDCSCCD r5:CCTDGSTX r6:CSGCXCSC
#038 Lv04 T07 [combat] reply={"m":5} -> move 5 | tok=826p(384c)+5o 541ms
  r0:TXXDGDXC r1:DSGSCGGS r2:TDGDDSGG r3:XCSCGDSC r4:TGDSXGXD r5:CCTDGSTX r6:CSGCXCSC
#039 Lv04 T08 [combat] reply={"m":9} -> move 9 | tok=867p(384c)+5o 476ms
  r0:TXXCGSXC r1:DSGSSTXS r2:TDGDSSGG r3:XCSCDDSC r4:TGDSCXXD r5:CCTDDSTX r6:CSGCXCSC
#040 Lv04 T08 [bounty_draft] reply={"p":0} -> pick 0 | tok=691p(384c)+5o 565ms
#041 Lv05 T01 [combat] reply={"m":6} -> move 6 | tok=912p(384c)+5o 429ms
  r0:TSCTDXXS r1:CTCTXTSS r2:DCGXTGCT r3:GXXTCCTX r4:DDSDXDCG r5:CSSGGSCD r6:TDCGCTTC
#042 Lv05 T02 [combat] reply={"m":5} -> move 5 | tok=864p(384c)+5o 562ms
  r0:TSCTTCGC r1:CTCTDXTS r2:DCGXXTST r3:GXXTTGXX r4:DDSDXDSG r5:CSSGGSTD r6:TDCGCTTC
#043 Lv05 T03 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=855p(384c)+9o 410ms
  r0:TCXDTGGX r1:CSCGDCGC r2:DTCDXXSS r3:GCGSTGXX r4:DDSDXDSG r5:CSSGGSTD r6:TDCGCTTC
#044 Lv05 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=899p(384c)+9o 407ms
  r0:TCXSXDGG r1:CSCXTSCX r2:DTCCXCGC r3:GCGSTGSS r4:DDSDXDSG r5:CSSGGSTD r6:TDCGCTTC
#045 Lv05 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=786p(384c)+9o 504ms
  r0:TGTGCDGG r1:CSXSTSCX r2:DTXCXCGC r3:GCGSTGSS r4:DDSDXDSG r5:CSSGGSTD r6:TDCGCTTC
#046 Lv05 T06 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=816p(384c)+9o 484ms
  r0:TGTGCCTS r1:CSXSTSDD r2:DTXCXDSG r3:GCGSTSXX r4:DDSDXDSG r5:CSSGGSTD r6:TDCGCTTC
#047 Lv05 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=846p(384c)+9o 507ms
  r0:TGTGSCDS r1:CSXSCSXD r2:DTXCXDGG r3:GCGSCTTX r4:DDSDTDDG r5:CSSGGSTD r6:TDCGCTTC
#048 Lv05 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=865p(384c)+9o 504ms
  r0:TGTSXGSS r1:CSXGTSTT r2:DTXCCGXD r3:GCGSXCCG r4:DDSDCDDX r5:CSSGGSXG r6:TDCGCTGC
#049 Lv05 T09 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=813p(384c)+9o 485ms
  r0:TGTSTSXG r1:CSXGXDST r2:DTXCTGTD r3:GCGSCGXG r4:DDSCXCCX r5:CSSGGSXG r6:TDCGCTGC
#050 Lv05 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=869p(384c)+9o 512ms
  r0:TSDTDTDX r1:CGDTTSGT r2:DTTGXDSD r3:GCGCTGXG r4:DDSSXGSC r5:CSSGGSTG r6:TDCGCTGC
#051 Lv05 T11 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=868p(384c)+9o 515ms
  r0:TSDXCDDX r1:CGDTDSGT r2:DTTGXDSD r3:GCGCTCXG r4:DDSSXSSC r5:CSSGSDTG r6:TDCGCTGC
#052 Lv05 T12 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=889p(384c)+9o 476ms
  r0:TSCTDXDX r1:CGDXCDDT r2:DTDTDSGD r3:GCTGXDSG r4:DDGCTCXC r5:CSSGXDTG r6:TDCGCTGC
#053 Lv05 T13 [combat] reply={"m":7} -> move 7 | tok=850p(384c)+5o 486ms
  r0:TSCTDXDX r1:CGDSCDDT r2:DTDXDSGD r3:GCTGXDSG r4:DDCTTCXC r5:CSSXXDTG r6:TDCTCTGC
#054 Lv05 T14 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=869p(384c)+9o 508ms
  r0:TSXXGCXX r1:CGGTSGDT r2:DTCCXSGD r3:GCDTSXSG r4:DDCGXGXC r5:CSSXTDTG r6:TDCTGTGC
#055 Lv05 T15 [combat] reply={"m":8} -> move 8 | tok=935p(384c)+5o 512ms
  r0:SXDDXDCG r1:TXSSCGSX r2:CSTTGCST r3:DGGSSTTS r4:GTCGXSSC r5:CSSGXDTG r6:TDCSGTGC
#056 Lv05 T15 [power_draft] reply={"p":0} -> pick 0 | tok=714p(384c)+5o 507ms
#057 Lv06 T01 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=911p(384c)+9o 554ms
  r0:DXSTXGGC r1:SSTDXCSX r2:XGCCTSTC r3:TCCSGSDC r4:SSXDGCSG r5:DTGDTTSS r6:CXXTCGCC
#058 Lv06 T02 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=947p(384c)+9o 489ms
  r0:GGTGXGGC r1:DSDTXCSX r2:XXTDTSTC r3:TGCSGSDC r4:SSXDGCSG r5:DTGDTTSS r6:CXXTCGCC
#059 Lv06 T03 [combat] reply={"m":5} -> move 5 | tok=903p(384c)+5o 417ms
  r0:GGTGTDCT r1:DSDTDTGX r2:XXTDSTTD r3:TGCSGGDD r4:SSXDGCSG r5:DTGDTTSS r6:CXXTCGCC
#060 Lv06 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=836p(384c)+9o 537ms
  r0:XGDTDTGT r1:DSCSXDCX r2:XXTSGTGD r3:TGCDXGDD r4:SSXCXCSG r5:DTGSTTSS r6:CXXTCGCC
#061 Lv06 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=873p(384c)+9o 581ms
  r0:XGDXSGCX r1:DSCSGSGT r2:XXTSTDCX r3:TGCDGTGD r4:SSXCGCSG r5:DTGSTTSS r6:CXXTCGCC
#062 Lv06 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=801p(384c)+9o 484ms
  r0:XGDDTGTC r1:DSCXXSSX r2:XXTSTCCT r3:TGCDGDCX r4:SSXCGTGD r5:DTGSTCSG r6:CXXTGTSS
#063 Lv06 T07 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=904p(384c)+9o 478ms
  r0:XGDDTGXC r1:DSCXXSSX r2:XXTSTCGT r3:TGCDGGSX r4:SSXCGSGD r5:DTGSCCSG r6:CXXTGDSS
#064 Lv06 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=807p(384c)+9o 603ms
  r0:XGDDTGGC r1:DSCXXSTX r2:XXTSTCDT r3:TGCDGGTX r4:SSXCGGSD r5:DTGSCCSG r6:CXXTGDGS
#065 Lv06 T09 [combat] reply={"m":1} -> move 1 | tok=817p(384c)+5o 493ms
  r0:XGDDTDXC r1:DSCXTGSX r2:XXTSXSTD r3:TGCDTCDX r4:SSXCGGDD r5:DTGSCCTG r6:CXXTGDGS
#066 Lv06 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=815p(384c)+9o 493ms
  r0:XGCSXGXC r1:DSCXCGSX r2:XXTSCSTD r3:TGCDXCDX r4:SSXCGGDD r5:DTGSCCTG r6:CXXTGDGS
#067 Lv06 T11 [combat] reply={"m":0} -> move 0 | tok=901p(384c)+5o 506ms
  r0:XGGSXGXS r1:DSSXCGSX r2:XXSSCSTD r3:TGTDXCXC r4:SSXCGGDX r5:DTGSCCTG r6:CXXTGDGS
#068 Lv06 T11 [bounty_draft] reply={"p":2} -> pick 2 | tok=709p(384c)+5o 482ms
#069 Lv07 T01 [combat] reply={"m":4} -> move 4 | tok=979p(384c)+5o 498ms
  r0:CXXGXCGS r1:STSTCDTT r2:GSXSSCSG r3:CGSGXSXT r4:CCXSTDDG r5:SXTTGSXS r6:TDDXSCGD
#070 Lv07 T02 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=929p(384c)+9o 498ms
  r0:CXTXTCGS r1:STXGXDTT r2:GXTTCCSG r3:CGXGXSXT r4:CCXSTDDG r5:SXTTGSXS r6:TDDXSCGD
#071 Lv07 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=861p(384c)+9o 512ms
  r0:CXCXTCGS r1:STXGXDTT r2:GTCTCCSG r3:CGXGXSXT r4:CCTSTDDG r5:SXTTGSXS r6:TDDXSCGD
#072 Lv07 T04 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=901p(384c)+9o 503ms
  r0:GTSGTTGS r1:SDGDGCTT r2:STSCTCSG r3:GTCDCSXT r4:CGXXTDDG r5:SXDTGSXS r6:TDDXSCGD
#073 Lv07 T05 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=917p(384c)+9o 474ms
  r0:TDCXTTGS r1:TTSGGCTT r2:CDGDTCSG r3:GTSCCSXT r4:CTCDTDDG r5:SGDTGSXS r6:TDDXSCGD
#074 Lv07 T06 [combat] reply={"m":7} -> move 7 | tok=915p(384c)+5o 512ms
  r0:TDTXXTDD r1:TTCXDTDS r2:CDSDGCGG r3:GTSCTCST r4:CTCTCSXG r5:SGDTGSXS r6:TDDXSCGD
#075 Lv07 T07 [combat] reply={"m":5} -> move 5 | tok=892p(384c)+5o 487ms
  r0:TDTXXGDD r1:TTCXDSDS r2:CDSDGCGG r3:GTSCTTCT r4:CTCTCTXG r5:SGDTGCXS r6:TDDXSCGD
#076 Lv07 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=845p(384c)+9o 496ms
  r0:TCTSSGTX r1:TDCXXGDS r2:CDCCXSGG r3:GTSSDCCT r4:CTSDGTXG r5:SGDTGCXS r6:TDDXSCGD
#077 Lv07 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=861p(384c)+9o 516ms
  r0:XXGSSGTX r1:TDTXXGDS r2:CDGCXSGG r3:GTCSDCCT r4:CTTSGTXG r5:SGTTGCXS r6:TDSXSCGD
#078 Lv07 T10 [combat] reply={"m":8} -> move 8 | tok=907p(384c)+5o 486ms
  r0:XXTTDTCX r1:TDDSSGTX r2:CDSCXSDS r3:GCGSDCCT r4:CTTSGTXG r5:SGGTGCXS r6:TDSXSCGD
#079 Lv07 T10 [bounty_draft] reply={"p":1} -> pick 1 | tok=709p(384c)+5o 514ms
#080 Lv08 T01 [combat] reply={"m":2} -> move 2 | tok=979p(384c)+5o 607ms
  r0:XXCSCDGC r1:TSSTXCTS r2:GCDCGXDD r3:SCCGDSDC r4:GGSCDTGT r5:TXCCSTTC r6:DTCSTXSC
#081 Lv08 T02 [combat] reply={"m":0} -> move 0 | tok=903p(384c)+5o 464ms
  r0:XTDSCDGC r1:TXCTXCTS r2:GSSGGXDD r3:SCDSDSDC r4:GGSTDTGT r5:TXCGSTTC r6:DTCSTXSC
#082 Lv08 T03 [combat] reply={"m":0,"t":0} -> tmove 0 0 | tok=861p(384c)+9o 523ms
  r0:GXDSCDGC r1:TSDTXCTS r2:TCCGGXDD r3:GCDSDSDC r4:GGSTDTGT r5:TXCGSTTC r6:DTCSTXSC
#083 Lv08 T04 [combat] reply={"m":0} -> move 0 | tok=882p(384c)+5o 472ms
  r0:GXCSCGTD r1:TSSTXDGG r2:TCDGGCTD r3:GCCSDXDD r4:GGSTDSDC r5:TXCGSTGS r6:DTCSTXSD
#084 Lv08 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=850p(384c)+9o 504ms
  r0:GSTTCGGD r1:TXCTXDTG r2:TCDGGCDT r3:GCCSDXTD r4:GGSTDSGC r5:TXCGSTGS r6:DTCSTXSD
#085 Lv08 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=847p(384c)+9o 522ms
  r0:GSTTCXTT r1:TXCTDTCD r2:TCDGGCXG r3:GCCSDXDS r4:GGSTDSGC r5:TXCGSTGS r6:DTCSTXSD
```

</details>
