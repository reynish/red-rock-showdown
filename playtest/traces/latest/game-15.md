# Game 15 — DEFEAT @ LV 13

- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 13** (`defeat`, Level `13/15`, Stage `3`)
- **Final Hero:** LV `13` | HP `0/210` | SHD `0` | ATK `50` | Mult `1.3x`
- **Final Powers (3/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] FIRECRACKER` (T1 dynamite, 7g) · `[2] BUCKSHOT` (T2 tonic, 11g)
- **Bounties Picked (10):** `bandolier_charge`, `iron_sights`, `iron_sights`, `iron_sights`, `iron_sights`, `iron_sights`, `saloon_tonic`, `bandolier_charge`, `iron_sights`, `iron_sights`
- **Combat Telemetry:** `117` swaps | `29` extra turns | `3091` dmg dealt | `609` dmg taken
- **LLM Usage & Timing:** `129` decisions (`0` fallbacks) | Prompt `97,696` tok (Cached `34,560` tok, `35.4%`) | Completion `1,061` tok | Total `98,757` tok | `93.80s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `tmove 0 7` — (5,6-5,7) 3X ~18dmg | Dealt 18 dmg |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `tmove 0 0` — (0,2-1,2) 3G +3gold | (0,2-1,2) 3G +3gold |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 50/68hp | `tmove 0 3` — (5,5-6,5) 3X ~18dmg | Dealt 18 dmg; Took 14 dmg |
| 4 | 1 | `combat` | 166/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 32/68hp | `tmove 0 7` — (5,6-6,6) 4S +TURN | +1 EXTRA TURN |
| 5 | 1 | `combat` | 166/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 32/68hp | `tmove 0 2` — (1,4-1,5) 4T +TURN | +1 EXTRA TURN |
| 6 | 1 | `combat` | 166/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 32/68hp | `tmove 0 0` — (1,3-2,3) 3X ~18dmg | Dealt 18 dmg |
| 7 | 1 | `combat` | 166/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 14/68hp | `tmove 0 4` — (2,4-3,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 14 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 8 | 1 | `bounty_draft` | 166/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 2 (HP 166->180) |
| 9 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `tmove 0 4` — (4,2-4,3) 3X ~20dmg | Dealt 20 dmg |
| 10 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 67/87hp | `tmove 0 5` — (4,4-5,4) 3G +3gold | Took 11 dmg |
| 11 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 67/87hp | `tmove 0 3` — (2,7-3,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg |
| 12 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 29/87hp | `move 5` — (3,3-4,3) 4T +TURN | +1 EXTRA TURN |
| 13 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 29/87hp | `tmove 0 0` — (2,6-3,6) 3X ~20dmg | Dealt 20 dmg |
| 14 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 9/87hp | `tmove 0 0` — (3,1-4,1) 3S | (3,1-4,1) 3S |
| 15 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 9/87hp | `tmove 0 3` — (2,3-3,3) 5D +TURN | +1 EXTRA TURN |
| 16 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 9/87hp | `move 0` — (0,1-0,2) 3X ~20dmg | Dealt 9 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 17 | 2 | `bounty_draft` | 169/180hp 20atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 3 (HP 169->180) |
| 18 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 8` — (5,3-6,3) 5X ~46dmg+3G +TURN +3gold | Dealt 46 dmg; +1 EXTRA TURN |
| 19 | 3 | `combat` | 180/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 31/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 11` — (4,5-5,5) 3X ~24dmg+3T | Dealt 31 dmg; KO'd DUST DRIFTER; Took 11 dmg |
| 20 | 3 | `combat` | 169/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 77/77hp | `tmove 1 3` — (3,3-4,3) 3X ~24dmg | Dealt 24 dmg |
| 21 | 3 | `combat` | 169/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 53/77hp | `move 0` — (1,0-1,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 46 dmg |
| 22 | 3 | `combat` | 169/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 7/77hp | `tmove 1 1` — (0,4-1,4) 3X ~24dmg+3C | Dealt 7 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 23 | 3 | `bounty_draft` | 169/180hp 24atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 4 (HP 169->180) |
| 24 | 4 | `combat` | 180/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 7` — (2,5-2,6) 3X ~28dmg+3T | Dealt 28 dmg; Took 20 dmg |
| 25 | 4 | `combat` | 160/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 70/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (3,1-4,1) 5D +TURN | +1 EXTRA TURN |
| 26 | 4 | `combat` | 160/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 70/98hp · [1]DUST DRIFTER 81/81hp | `move 0` — (0,3-1,3) 3T | (0,3-1,3) 3T |
| 27 | 4 | `combat` | 160/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 70/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (2,4-2,5) 3X ~28dmg+3S | Dealt 28 dmg; Took 12 dmg |
| 28 | 4 | `combat` | 148/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 42/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (1,1-1,2) 3G +3gold | (1,1-1,2) 3G +3gold |
| 29 | 4 | `combat` | 148/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 42/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,0-0,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 42 dmg; KO'd CATTLE RUSTLER |
| 30 | 4 | `combat` | 148/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 4` — (6,6-6,7) 3G +3gold | (6,6-6,7) 3G +3gold |
| 31 | 4 | `combat` | 148/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 5` — (4,7-5,7) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 53 dmg |
| 32 | 4 | `combat` | 148/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 28/81hp | `move 2` — (1,6-2,6) 3D+3C | (1,6-2,6) 3D+3C |
| 33 | 4 | `combat` | 148/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 28/81hp | `tmove 1 4` — (5,4-5,5) 3X ~28dmg | Dealt 28 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 34 | 4 | `bounty_draft` | 148/180hp 28atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 5 (HP 148->180) |
| 35 | 5 | `combat` | 180/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 2` — [target 1] (2,2-2,3) 5X ~61dmg +TURN | Targeted [1] CATTLE RUSTLER; Dealt 61 dmg; +1 EXTRA TURN |
| 36 | 5 | `combat` | 180/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 42/103hp | `tmove 1 0` — (0,3-1,3) 5C +TURN | +1 EXTRA TURN |
| 37 | 5 | `combat` | 180/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 42/103hp | `tmove 1 4` — (4,6-4,7) 5S +TURN | +1 EXTRA TURN |
| 38 | 5 | `combat` | 180/180hp 32atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 42/103hp | `tmove 1 0` — (2,0-2,1) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 42 dmg; KO'd CATTLE RUSTLER |
| 39 | 5 | `combat` | 180/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 0` — (3,2-4,2) 3D | (3,2-4,2) 3D |
| 40 | 5 | `combat` | 180/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 7` — (5,5-6,5) 3S | (5,5-6,5) 3S |
| 41 | 5 | `combat` | 180/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 3` — (2,3-2,4) 3D | (2,3-2,4) 3D |
| 42 | 5 | `combat` | 180/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 6` — (5,0-5,1) 3G +3gold | Took 15 dmg |
| 43 | 5 | `combat` | 165/180hp 32atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 6` — (5,6-6,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 61 dmg; Took 21 dmg |
| 44 | 5 | `combat` | 144/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 80/141hp | `tmove 0 3` — (2,4-3,4) 3G +3gold | (2,4-3,4) 3G +3gold |
| 45 | 5 | `combat` | 144/180hp 32atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 80/141hp | `tmove 0 4` — (4,3-5,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 61 dmg |
| 46 | 5 | `combat` | 144/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 19/141hp | `tmove 0 0` — (2,0-2,1) 3S | (2,0-2,1) 3S |
| 47 | 5 | `combat` | 144/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 19/141hp | `tmove 0 5` — (3,3-4,3) 4S +TURN | +1 EXTRA TURN |
| 48 | 5 | `combat` | 144/180hp 32atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 19/141hp | `tmove 0 3` — (2,1-2,2) 3X ~32dmg | Dealt 19 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 49 | 5 | `power_draft` | 144/180hp 32atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Drafted FIRECRACKER (T1 dynamite) | Drafted FIRECRACKER (T1 dynamite); Started Lv 6 (HP 144->180) |
| 50 | 6 | `combat` | 180/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 0/7) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 10` — (4,2-5,2) 3X ~32dmg | Dealt 32 dmg |
| 51 | 6 | `combat` | 180/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 0/7) | [0]*DUST OUTLAW 81/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `move 0` — (0,3-1,3) 3X ~32dmg | Dealt 32 dmg |
| 52 | 6 | `combat` | 180/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 0/7) | [0]*DUST OUTLAW 49/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (0,4-1,4) 3S | (0,4-1,4) 3S |
| 53 | 6 | `combat` | 180/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 0/7) | [0]*DUST OUTLAW 49/113hp (6/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (2,0-3,0) 3G +3gold | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 54 | 6 | `combat` | 160/180hp 32atk · [0]SNAP SHOT(T1 3/6), [1]FIRECRACKER(T1 0/7) | [0]*DUST OUTLAW 49/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (1,4-1,5) 3T | (1,4-1,5) 3T |
| 55 | 6 | `combat` | 160/180hp 32atk · [0]SNAP SHOT(T1 3/6), [1]FIRECRACKER(T1 0/7) | [0]*DUST OUTLAW 49/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (0,4-0,5) 3D +3dynamite | (0,4-0,5) 3D +3dynamite |
| 56 | 6 | `combat` | 160/180hp 32atk · [0]SNAP SHOT(T1 3/6), [1]FIRECRACKER(T1 3/7) | [0]*DUST OUTLAW 49/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `move 0` — (5,4-5,5) 3C | Took 14 dmg |
| 57 | 6 | `combat` | 146/180hp 32atk · [0]SNAP SHOT(T1 3/6), [1]FIRECRACKER(T1 3/7) | [0]*DUST OUTLAW 49/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 1` — (1,5-2,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 49 dmg; KO'd DUST OUTLAW; Took 12 dmg |
| 58 | 6 | `combat` | 134/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 3/7) | [1]*DUST DRIFTER 90/90hp | `tmove 1 2` — (2,7-3,7) 3D +3dynamite | (2,7-3,7) 3D +3dynamite |
| 59 | 6 | `combat` | 134/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 6/7) | [1]*DUST DRIFTER 90/90hp | `tmove 1 0` — (0,2-1,2) 3X ~32dmg | Dealt 32 dmg |
| 60 | 6 | `combat` | 134/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 6/7) | [1]*DUST DRIFTER 58/90hp | `tmove 1 5` — (5,5-5,6) 4D +TURN FIRE:FIRECRACKER | Cast FIRECRACKER; Dealt 44 dmg; +1 EXTRA TURN |
| 61 | 6 | `combat` | 134/180hp 32atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 6/7) | [1]*DUST DRIFTER 14/90hp | `tmove 1 5` — (4,5-5,5) 4G+3T +TURN +4gold | Cast FIRECRACKER; Dealt 14 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 62 | 6 | `bounty_draft` | 134/180hp 32atk · [0]SNAP SHOT(T1 4/6), [1]FIRECRACKER(T1 2/7) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 7 (HP 134->170) |
| 63 | 7 | `combat` | 170/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 0/7) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 7` — (5,1-5,2) 3X ~36dmg+3T | Dealt 36 dmg |
| 64 | 7 | `combat` | 170/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 0/7) | [0]*RATTLER BANDIT 92/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 6` — (5,4-6,4) 4T +TURN | +1 EXTRA TURN |
| 65 | 7 | `combat` | 170/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 0/7) | [0]*RATTLER BANDIT 92/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 3` — (2,4-2,5) 3X ~36dmg | Dealt 36 dmg |
| 66 | 7 | `combat` | 170/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 0/7) | [0]*RATTLER BANDIT 56/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 4` — (3,1-3,2) 3X ~36dmg | Dealt 36 dmg; Took 15 dmg |
| 67 | 7 | `combat` | 155/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 0/7) | [0]*RATTLER BANDIT 20/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 0` — (0,6-0,7) 3D +3dynamite | (0,6-0,7) 3D +3dynamite |
| 68 | 7 | `combat` | 155/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 3/7) | [0]*RATTLER BANDIT 20/128hp (6/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 2` — (2,2-2,3) 3D +3dynamite | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 69 | 7 | `combat` | 137/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 6/7) | [0]*RATTLER BANDIT 20/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 0` — (0,3-0,4) 3X ~36dmg | Dealt 20 dmg; KO'd RATTLER BANDIT |
| 70 | 7 | `combat` | 137/180hp 36atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 6/7) | [1]*DUST OUTLAW 118/118hp (3/9) | `tmove 1 4` — (4,3-4,4) 5G +TURN +5gold | Cast SNAP SHOT, FIRECRACKER; Dealt 118 dmg; KO'd DUST OUTLAW; Cleared Lv 7 -> bounty_draft |
| 71 | 7 | `bounty_draft` | 137/180hp 36atk · [0]SNAP SHOT(T1 2/6), [1]FIRECRACKER(T1 2/7) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 8 (HP 137->173) |
| 72 | 8 | `combat` | 173/180hp 40atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 0/7) | [0]*DYNAMITE KID 140/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (0,2-0,3) 3X ~40dmg | Dealt 40 dmg; Took 17 dmg |
| 73 | 8 | `combat` | 156/180hp 40atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 0/7) | [0]*DYNAMITE KID 100/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 2` — (2,5-3,5) 3D +3dynamite | Took 17 dmg |
| 74 | 8 | `combat` | 139/180hp 40atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 3/7) | [0]*DYNAMITE KID 100/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `move 5` — (2,5-2,6) 3D +3dynamite | (2,5-2,6) 3D +3dynamite |
| 75 | 8 | `combat` | 139/180hp 40atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 6/7) | [0]*DYNAMITE KID 100/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 7` — (4,1-4,2) 4G +TURN +4gold | +1 EXTRA TURN |
| 76 | 8 | `combat` | 139/180hp 40atk · [0]SNAP SHOT(T1 4/6), [1]FIRECRACKER(T1 6/7) | [0]*DYNAMITE KID 100/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (0,6-1,6) 3S | (0,6-1,6) 3S |
| 77 | 8 | `combat` | 139/180hp 40atk · [0]SNAP SHOT(T1 4/6), [1]FIRECRACKER(T1 6/7) | [0]*DYNAMITE KID 100/140hp (0/8) · [1]DUST OUTLAW 124/124hp (0/9) | `tmove 0 0` — (0,1-0,2) 3S | (0,1-0,2) 3S |
| 78 | 8 | `combat` | 139/180hp 40atk · [0]SNAP SHOT(T1 4/6), [1]FIRECRACKER(T1 6/7) | [0]*DYNAMITE KID 100/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 1` — (2,2-3,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 76 dmg; Took 44 dmg |
| 79 | 8 | `combat` | 95/180hp 40atk · [0]SNAP SHOT(T1 1/6), [1]FIRECRACKER(T1 6/7) | [0]*DYNAMITE KID 24/140hp (3/8) · [1]DUST OUTLAW 124/124hp (3/9) | `tmove 0 0` — (0,1-1,1) 3T | (0,1-1,1) 3T |
| 80 | 8 | `combat` | 95/180hp 40atk · [0]SNAP SHOT(T1 1/6), [1]FIRECRACKER(T1 6/7) | [0]*DYNAMITE KID 24/140hp (6/8) · [1]DUST OUTLAW 124/124hp (6/9) | `tmove 0 3` — (2,3-2,4) 3X ~40dmg | Dealt 24 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 81 | 8 | `combat` | 95/180hp 40atk · [0]SNAP SHOT(T1 1/6), [1]FIRECRACKER(T1 6/7) | [1]*DUST OUTLAW 124/124hp (6/9) | `tmove 1 3` — (2,3-3,3) 4T +TURN | +1 EXTRA TURN |
| 82 | 8 | `combat` | 95/180hp 40atk · [0]SNAP SHOT(T1 1/6), [1]FIRECRACKER(T1 6/7) | [1]*DUST OUTLAW 124/124hp (6/9) | `tmove 1 1` — (2,1-2,2) 3D FIRE:FIRECRACKER | Cast FIRECRACKER; Dealt 55 dmg |
| 83 | 8 | `combat` | 95/180hp 40atk · [0]SNAP SHOT(T1 1/6), [1]FIRECRACKER(T1 2/7) | [1]*DUST OUTLAW 69/124hp (6/9) | `tmove 1 1` — (2,4-3,4) 3S | Took 22 dmg |
| 84 | 8 | `combat` | 73/180hp 40atk · [0]SNAP SHOT(T1 1/6), [1]FIRECRACKER(T1 2/7) | [1]*DUST OUTLAW 69/124hp (6/9) | `tmove 1 1` — (2,4-2,5) 3D+3S +3dynamite | Dealt 64 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 20 dmg |
| 85 | 8 | `combat` | 53/180hp 40atk · [0]SNAP SHOT(T1 4/6), [1]FIRECRACKER(T1 5/7) | [1]*DUST OUTLAW 5/124hp (0/9) | `tmove 1 8` — (4,1-5,1) 3X ~40dmg | Dealt 5 dmg; KO'd DUST OUTLAW; Cleared Lv 8 -> bounty_draft |
| 86 | 8 | `bounty_draft` | 53/180hp 40atk · [0]SNAP SHOT(T1 4/6), [1]FIRECRACKER(T1 5/7) | (wave cleared) | `pick 1` — Picked bounty SALOON TONIC | Picked bounty SALOON TONIC; Started Lv 9 (HP 53->127) |
| 87 | 9 | `combat` | 127/210hp 40atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 0/7) | [0]*DYNAMITE KID 146/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 2` — (1,4-2,4) 4D +TURN +4dynamite | Cast FIRECRACKER; Dealt 127 dmg; +1 EXTRA TURN |
| 88 | 9 | `combat` | 127/210hp 40atk · [0]SNAP SHOT(T1 4/6), [1]FIRECRACKER(T1 0/7) | [0]*DYNAMITE KID 19/146hp (0/8) · [1]RATTLER BANDIT 140/140hp (0/8) | `tmove 0 8` — (3,1-4,1) 3X ~40dmg | Dealt 19 dmg; KO'd DYNAMITE KID; Enemy cast RATTLER BANDIT: VENOM SHOT; Took 18 dmg |
| 89 | 9 | `combat` | 109/210hp 40atk · [0]SNAP SHOT(T1 4/6), [1]FIRECRACKER(T1 0/7) | [1]*RATTLER BANDIT 140/140hp (3/8) | `tmove 1 14` — (4,5-5,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 76 dmg; Took 15 dmg |
| 90 | 9 | `combat` | 94/210hp 40atk · [0]SNAP SHOT(T1 1/6), [1]FIRECRACKER(T1 0/7) | [1]*RATTLER BANDIT 64/140hp (3/8) | `tmove 1 12` — (5,6-6,6) 4D +TURN +4dynamite | +1 EXTRA TURN |
| 91 | 9 | `combat` | 94/210hp 40atk · [0]SNAP SHOT(T1 1/6), [1]FIRECRACKER(T1 4/7) | [1]*RATTLER BANDIT 64/140hp (3/8) | `tmove 1 6` — (4,3-4,4) 3X ~40dmg+3D FIRE:FIRECRACKER | Dealt 64 dmg; KO'd RATTLER BANDIT; Cleared Lv 9 -> bounty_draft |
| 92 | 9 | `bounty_draft` | 94/210hp 40atk · [0]SNAP SHOT(T1 1/6), [1]FIRECRACKER(T1 7/7) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 10 (HP 94->147) |
| 93 | 10 | `combat` | 147/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 0/7) | [0]*CANYON BRUTE 219/219hp (0/10) · [1]RATTLER BANDIT 146/146hp (0/8) | `tmove 1 2` — [target 1] (2,3-3,3) 3X ~42dmg | Targeted [1] RATTLER BANDIT; Dealt 42 dmg; Took 18 dmg |
| 94 | 10 | `combat` | 129/210hp 42atk · [0]SNAP SHOT(T1 3/6), [1]FIRECRACKER(T1 0/7) | [0]CANYON BRUTE 219/219hp (0/10) · [1]*RATTLER BANDIT 104/146hp (0/8) | `tmove 1 4` — (2,6-2,7) 3D +3dynamite | Dealt 50 dmg; Took 18 dmg |
| 95 | 10 | `combat` | 111/210hp 42atk · [0]SNAP SHOT(T1 3/6), [1]FIRECRACKER(T1 3/7) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 54/146hp (0/8) | `tmove 1 0` — (2,3-3,3) 3S | Took 18 dmg |
| 96 | 10 | `combat` | 93/210hp 42atk · [0]SNAP SHOT(T1 3/6), [1]FIRECRACKER(T1 3/7) | [0]CANYON BRUTE 219/219hp (3/10) · [1]*RATTLER BANDIT 54/146hp (7/8) | `tmove 1 7` — (4,2-4,3) 4D+3G +TURN FIRE:SNAP_SHOT FIRE:FIRECRACKER | Cast SNAP SHOT, FIRECRACKER; Dealt 120 dmg; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 97 | 10 | `combat` | 93/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 0/7) | [0]*CANYON BRUTE 153/219hp (3/10) | `tmove 0 4` — (0,5-1,5) 4D +TURN +4dynamite | +1 EXTRA TURN |
| 98 | 10 | `combat` | 93/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 4/7) | [0]*CANYON BRUTE 153/219hp (3/10) | `move 1` — (0,1-1,1) 4S+3T +TURN | +1 EXTRA TURN |
| 99 | 10 | `combat` | 93/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 4/7) | [0]*CANYON BRUTE 153/219hp (3/10) | `tmove 0 11` — (4,7-5,7) 5C +TURN | Dealt 50 dmg; +1 EXTRA TURN |
| 100 | 10 | `combat` | 93/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 4/7) | [0]*CANYON BRUTE 103/219hp (3/10) | `tmove 0 3` — (4,6-5,6) 3X ~42dmg | Dealt 42 dmg |
| 101 | 10 | `combat` | 93/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 4/7) | [0]*CANYON BRUTE 61/219hp (6/10) | `tmove 0 0` — (1,0-1,1) 3T | (1,0-1,1) 3T |
| 102 | 10 | `combat` | 93/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 4/7) | [0]*CANYON BRUTE 61/219hp (6/10) | `tmove 0 3` — (1,2-1,3) 3S | (1,2-1,3) 3S |
| 103 | 10 | `combat` | 93/210hp 42atk · [0]SNAP SHOT(T1 3/6), [1]FIRECRACKER(T1 4/7) | [0]*CANYON BRUTE 61/219hp (6/10) | `tmove 0 3` — (4,6-4,7) 3S | (4,6-4,7) 3S |
| 104 | 10 | `combat` | 93/210hp 42atk · [0]SNAP SHOT(T1 3/6), [1]FIRECRACKER(T1 4/7) | [0]*CANYON BRUTE 61/219hp (9/10) | `tmove 0 9` — (5,6-6,6) 5C +TURN | Cast FIRECRACKER; Dealt 61 dmg; KO'd CANYON BRUTE; Cleared Lv 10 -> power_draft |
| 105 | 10 | `power_draft` | 93/210hp 42atk · [0]SNAP SHOT(T1 3/6), [1]FIRECRACKER(T1 0/7) | (wave cleared) | `pick 1 1` — Drafted BUCKSHOT (T2 tonic) | Drafted BUCKSHOT (T2 tonic); Started Lv 11 (HP 93->135) |
| 106 | 11 | `combat` | 135/210hp 42atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 0/7), [2]BUCKSHOT(T2 0/11) | [0]*BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]DUST OUTLAW 140/140hp (0/9) | `tmove 1 7` — [target 1] (4,0-4,1) 4G +TURN +4gold | Targeted [1] DUST OUTLAW; +1 EXTRA TURN |
| 107 | 11 | `combat` | 135/210hp 42atk · [0]SNAP SHOT(T1 4/6), [1]FIRECRACKER(T1 0/7), [2]BUCKSHOT(T2 3/11) | [0]BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]*DUST OUTLAW 140/140hp (0/9) | `tmove 1 1` — (3,4-3,5) 3X ~42dmg | Dealt 42 dmg; Took 19 dmg |
| 108 | 11 | `combat` | 116/210hp 42atk · [0]SNAP SHOT(T1 4/6), [1]FIRECRACKER(T1 3/7), [2]BUCKSHOT(T2 3/11) | [0]BOUNTY HUNTER 188/188hp (0/9,0/9) · [1]*DUST OUTLAW 98/140hp (0/9) | `tmove 1 3` — (4,4-5,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 90 dmg; Took 19 dmg |
| 109 | 11 | `combat` | 97/210hp 42atk · [0]SNAP SHOT(T1 1/6), [1]FIRECRACKER(T1 3/7), [2]BUCKSHOT(T2 3/11) | [0]BOUNTY HUNTER 188/188hp (0/9,4/9) · [1]*DUST OUTLAW 8/140hp (0/9) | `tmove 1 6` — (4,5-5,5) 3D +3dynamite | Cast FIRECRACKER; Dealt 74 dmg; KO'd DUST OUTLAW; +1 EXTRA TURN |
| 110 | 11 | `combat` | 97/210hp 42atk · [0]SNAP SHOT(T1 4/6), [1]FIRECRACKER(T1 2/7), [2]BUCKSHOT(T2 3/11) | [0]*BOUNTY HUNTER 122/188hp (0/9,4/9) | `move 2` — (1,3-1,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 90 dmg; Took 28 dmg |
| 111 | 11 | `combat` | 69/210hp 42atk · [0]SNAP SHOT(T1 1/6), [1]FIRECRACKER(T1 2/7), [2]BUCKSHOT(T2 6/11) | [0]*BOUNTY HUNTER 32/188hp (0/9,7/9) | `tmove 0 0` — (1,4-1,5) 3X ~42dmg | Dealt 32 dmg; KO'd BOUNTY HUNTER; Cleared Lv 11 -> bounty_draft |
| 112 | 11 | `bounty_draft` | 69/210hp 42atk · [0]SNAP SHOT(T1 1/6), [1]FIRECRACKER(T1 2/7), [2]BUCKSHOT(T2 6/11) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 12 (HP 69->111) |
| 113 | 12 | `combat` | 111/210hp 46atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 0/7), [2]BUCKSHOT(T2 0/11) | [0]*CANYON BRUTE 237/237hp (0/10) · [1]DYNAMITE KID 165/165hp (0/8) | `tmove 1 12` — [target 1] (4,1-4,2) 4T +TURN +4tonic | Targeted [1] DYNAMITE KID; +1 EXTRA TURN |
| 114 | 12 | `combat` | 111/210hp 46atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 0/7), [2]BUCKSHOT(T2 4/11) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 165/165hp (0/8) | `tmove 1 4` — (2,5-2,6) 3X ~46dmg | Dealt 46 dmg; Took 20 dmg |
| 115 | 12 | `combat` | 91/210hp 46atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 0/7), [2]BUCKSHOT(T2 4/11) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 119/165hp (0/8) | `tmove 1 6` — (4,2-4,3) 3S | +1 EXTRA TURN |
| 116 | 12 | `combat` | 91/210hp 46atk · [0]SNAP SHOT(T1 3/6), [1]FIRECRACKER(T1 4/7), [2]BUCKSHOT(T2 7/11) | [0]CANYON BRUTE 237/237hp (0/10) · [1]*DYNAMITE KID 119/165hp (0/8) | `tmove 1 0` — (0,4-1,4) 3X ~46dmg+4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 119 dmg; KO'd DYNAMITE KID; +1 EXTRA TURN |
| 117 | 12 | `combat` | 91/210hp 46atk · [0]SNAP SHOT(T1 1/6), [1]FIRECRACKER(T1 4/7), [2]BUCKSHOT(T2 7/11) | [0]*CANYON BRUTE 237/237hp (0/10) | `tmove 0 2` — (1,1-1,2) 3D+3T FIRE:FIRECRACKER +3tonic | Cast FIRECRACKER, BUCKSHOT; Dealt 208 dmg |
| 118 | 12 | `combat` | 91/210hp 46atk · [0]SNAP SHOT(T1 1/6), [1]FIRECRACKER(T1 0/7), [2]BUCKSHOT(T2 2/11) | [0]*CANYON BRUTE 29/237hp (0/10) | `tmove 0 2` — (0,4-1,4) 4T +TURN +4tonic | +1 EXTRA TURN |
| 119 | 12 | `combat` | 91/210hp 46atk · [0]SNAP SHOT(T1 1/6), [1]FIRECRACKER(T1 0/7), [2]BUCKSHOT(T2 6/11) | [0]*CANYON BRUTE 29/237hp (0/10) | `tmove 0 0` — (1,3-1,4) 3S | Took 21 dmg |
| 120 | 12 | `combat` | 70/210hp 46atk · [0]SNAP SHOT(T1 1/6), [1]FIRECRACKER(T1 0/7), [2]BUCKSHOT(T2 6/11) | [0]*CANYON BRUTE 29/237hp (0/10) | `tmove 0 0` — (2,5-3,5) 3C | (2,5-3,5) 3C |
| 121 | 12 | `combat` | 70/210hp 46atk · [0]SNAP SHOT(T1 1/6), [1]FIRECRACKER(T1 0/7), [2]BUCKSHOT(T2 6/11) | [0]*CANYON BRUTE 29/237hp (3/10) | `tmove 0 5` — (2,6-3,6) 4T +TURN +4tonic | +1 EXTRA TURN |
| 122 | 12 | `combat` | 70/210hp 46atk · [0]SNAP SHOT(T1 1/6), [1]FIRECRACKER(T1 0/7), [2]BUCKSHOT(T2 10/11) | [0]*CANYON BRUTE 29/237hp (3/10) | `tmove 0 1` — (1,6-2,6) 3T FIRE:BUCKSHOT | Cast BUCKSHOT; Dealt 29 dmg; KO'd CANYON BRUTE; Cleared Lv 12 -> bounty_draft |
| 123 | 12 | `bounty_draft` | 70/210hp 46atk · [0]SNAP SHOT(T1 1/6), [1]FIRECRACKER(T1 0/7), [2]BUCKSHOT(T2 2/11) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 13 (HP 70->112) |
| 124 | 13 | `combat` | 112/210hp 50atk · [0]SNAP SHOT(T1 0/6), [1]FIRECRACKER(T1 0/7), [2]BUCKSHOT(T2 0/11) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `move 5` — (3,2-4,2) 5G +TURN +5gold | +1 EXTRA TURN |
| 125 | 13 | `combat` | 112/210hp 50atk · [0]SNAP SHOT(T1 5/6), [1]FIRECRACKER(T1 0/7), [2]BUCKSHOT(T2 0/11) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]DUST OUTLAW 151/151hp (0/9) | `tmove 2 1` — [target 2] (0,1-0,2) 3X ~50dmg | Targeted [2] DUST OUTLAW; Dealt 50 dmg; Took 19 dmg |
| 126 | 13 | `combat` | 93/210hp 50atk · [0]SNAP SHOT(T1 5/6), [1]FIRECRACKER(T1 0/7), [2]BUCKSHOT(T2 0/11) | [0]BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (0/8) · [2]*DUST OUTLAW 101/151hp (0/9) | `tmove 2 0` — (0,2-1,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 101 dmg; KO'd DUST OUTLAW; Took 20 dmg |
| 127 | 13 | `combat` | 73/210hp 50atk · [0]SNAP SHOT(T1 2/6), [1]FIRECRACKER(T1 0/7), [2]BUCKSHOT(T2 0/11) | [0]*BOUNTY HUNTER 203/203hp (0/9,0/9) · [1]RATTLER BANDIT 164/164hp (4/8) | `tmove 1 1` — [target 1] (0,2-1,2) 3T +3tonic | Targeted [1] RATTLER BANDIT; (0,2-1,2) 3T +3tonic |
| 128 | 13 | `combat` | 73/210hp 50atk · [0]SNAP SHOT(T1 2/6), [1]FIRECRACKER(T1 0/7), [2]BUCKSHOT(T2 3/11) | [0]BOUNTY HUNTER 203/203hp (3/9,4/9) · [1]*RATTLER BANDIT 164/164hp (4/8) | `tmove 1 6` — (3,7-4,7) 3S | Took 20 dmg |
| 129 | 13 | `combat` | 53/210hp 50atk · [0]SNAP SHOT(T1 2/6), [1]FIRECRACKER(T1 0/7), [2]BUCKSHOT(T2 3/11) | [0]BOUNTY HUNTER 203/203hp (3/9,4/9) · [1]*RATTLER BANDIT 164/164hp (4/8) | `tmove 1 6` — (3,4-4,4) 3D +3dynamite | Dealt 114 dmg; Enemy cast BOUNTY HUNTER: TONIC SWIG, RATTLER BANDIT: VENOM SHOT; Took 53 dmg; Defeated on Lv 13 |

<details>
<summary>Board States & Raw JSON Replies by Turn (129 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=735p(512c)+9o 1123ms
  r0:TCGTDGGX r1:XSSDCGDT r2:DCGDTXTX r3:GDGSCGSS r4:TCCDXTCX r5:DCCTDTXD r6:XSGXTDTX
#002 Lv01 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=657p(384c)+9o 863ms
  r0:TCGDSXTX r1:XSSTCSTC r2:DCGDDGGC r3:GDGSCGDX r4:TCCDTXTT r5:DCCTCGSX r6:XSGXXTCS
#003 Lv01 T03 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=639p(384c)+9o 1000ms
  r0:TCGDSGTX r1:XSSTCXTC r2:DCXDDGGC r3:GDSSCXDX r4:TCCDTSTT r5:DCCTCXSX r6:XSGXXTCS
#004 Lv01 T04 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=711p(256c)+9o 680ms
  r0:TCGGDTCC r1:XSSXTGGX r2:DCXCTDXC r3:GDSDCSGC r4:TCCTTDCT r5:DCCSCXSX r6:XSGDSSCS
#005 Lv01 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=735p(256c)+9o 956ms
  r0:TCGGTXTC r1:XSSXDTCC r2:DCXCTGGX r3:GDSDTDXC r4:TCCTCSGC r5:DCCSTDCT r6:XSGDCXCX
#006 Lv01 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=737p(256c)+9o 668ms
  r0:TCGGCXTC r1:XSSXCDCC r2:DCXCXGGX r3:GDSDGDXC r4:TCCTCSGC r5:DCCSTDCT r6:XSGDCXCX
#007 Lv01 T07 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=684p(256c)+9o 511ms
  r0:TCDGSXTG r1:XSGGCDCC r2:DCSCCGGT r3:GDSDGDXC r4:TCCTCSGX r5:DCCSTDCT r6:XSGDCXCX
#008 Lv01 T07 [bounty_draft] reply={"p":0} -> pick 0 | tok=556p(256c)+5o 504ms
#009 Lv02 T01 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=675p(384c)+9o 524ms
  r0:CTCTGXDG r1:XDCSCGTG r2:GDXTDCTS r3:CSCDTSSX r4:CDGXGSTT r5:TSXSCGGS r6:SSXDTCTC
#010 Lv02 T02 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=700p(384c)+9o 616ms
  r0:CCGDGXDG r1:XDSSCGTG r2:GTSTDCTS r3:CSXDTSSX r4:CTTGGSTT r5:TCXSCGGS r6:SCCDTCTC
#011 Lv02 T03 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=804p(384c)+9o 854ms
  r0:CCGDCDDS r1:XDSSTSCT r2:GTSTGTXG r3:CSXDDGSS r4:CTTGTSSG r5:TCXSCSCG r6:SCCDTCDC
#012 Lv02 T04 [combat] reply={"m":5} -> move 5 | tok=866p(256c)+5o 508ms
  r0:CCGGCCGC r1:XDSDXXDS r2:GTSSCXCC r3:CSXTTSXS r4:CTTGTSST r5:TCXSCTCS r6:SCCDTCDC
#013 Lv02 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=793p(256c)+9o 674ms
  r0:CDDSTCGC r1:XCGGCXDS r2:GDSDXXCC r3:CTSSCSXS r4:CSXGTSST r5:TCXSCTCS r6:SCCDTCDC
#014 Lv02 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=753p(256c)+9o 577ms
  r0:CDDSXDXC r1:XCGGCTGS r2:GDSDTXDC r3:CTSSDSCS r4:CSXGTSST r5:TCXSCTCS r6:SCCDTCDC
#015 Lv02 T07 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=762p(256c)+9o 641ms
  r0:DSXDXDXC r1:XGXDCTGS r2:SDDSTXDC r3:CDSDDSCS r4:XTXGTSST r5:TCXSCTCS r6:SCCDTCDC
#016 Lv02 T08 [combat] reply={"m":0} -> move 0 | tok=806p(256c)+5o 653ms
  r0:DXSTXDXC r1:XSXSCTGS r2:SGXXTXDC r3:CDSSDSCS r4:XTXGTSST r5:TCXSCTCS r6:SCCDTCDC
#017 Lv02 T08 [bounty_draft] reply={"p":2} -> pick 2 | tok=548p(256c)+5o 887ms
#018 Lv03 T01 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=809p(384c)+9o 540ms
  r0:TCDSCTXX r1:GGCXCXXD r2:DCDTTSCC r3:GTTSXXSD r4:SXSSCTST r5:STGXGTXT r6:GXXGXXDD
#019 Lv03 T02 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=819p(256c)+9o 736ms
  r0:TGTCTGXX r1:GCSCXSXD r2:DGDSCXCC r3:GCCXCSSD r4:STDTTXST r5:SXTSXTXT r6:GTSSCTDD
#020 Lv03 T03 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=700p(256c)+9o 549ms
  r0:TGXSCCDX r1:GCSTDGTD r2:DGDCGGXC r3:GCCXTSCD r4:STDSXXST r5:SXTDTSST r6:GTSCXTDD
#021 Lv03 T04 [combat] reply={"m":0} -> move 0 | tok=761p(256c)+5o 780ms
  r0:TGSXDXDX r1:GSXDCCTD r2:DGSSDGXC r3:GDDTGGCD r4:SGDSTSST r5:SCXDTSST r6:GGSCXTDD
#022 Lv03 T05 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=727p(256c)+9o 729ms
  r0:TGSXCXDX r1:SDXCXCTD r2:DGSSDGXC r3:GDDTGGCD r4:SGDSTSST r5:SCXDTSST r6:GGSCXTDD
#023 Lv03 T05 [bounty_draft] reply={"p":2} -> pick 2 | tok=548p(256c)+5o 639ms
#024 Lv04 T01 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=888p(384c)+9o 683ms
  r0:DGXTXDXT r1:GDDGSTXC r2:SDGDSXTT r3:SSXXCTTC r4:XXSCTDGC r5:STCTCCGT r6:TSXDXSDG
#025 Lv04 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=797p(256c)+9o 550ms
  r0:GSSTTXDT r1:TGXSGCDC r2:TTCGXSXT r3:CDXTSSTC r4:DGDGSDGC r5:GDGDCDGT r6:TDXDXSDG
#026 Lv04 T03 [combat] reply={"m":0} -> move 0 | tok=781p(256c)+5o 1075ms
  r0:GGTDTXDT r1:GXSTGCDC r2:TCXGXSXT r3:TSCTSSTC r4:CGXGSDGC r5:GTGDCDGT r6:TGXDXSDG
#027 Lv04 T04 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=784p(256c)+9o 612ms
  r0:GGDCCXDD r1:GXSDGCDC r2:TCXGXSXX r3:TSCTSSTS r4:CGXGSDGC r5:GTGDCDGC r6:TGXDXSDG
#028 Lv04 T05 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=721p(256c)+9o 614ms
  r0:GCSCDSCD r1:GGSCTXDD r2:TXGDXCDC r3:TCGGTSTS r4:CSDTCDGC r5:GTSDCDGC r6:TGCDXSDG
#029 Lv04 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=694p(256c)+9o 802ms
  r0:GTGGDCST r1:GSGCTSCG r2:TXTDXXDC r3:TCSGTSTS r4:CSDTCDGC r5:GTSDCDGC r6:TGCDXSDG
#030 Lv04 T07 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=657p(256c)+9o 931ms
  r0:GSGXDCST r1:TSGCTSCG r2:XXTDXXDC r3:GCSGTSTS r4:CSDTCDGC r5:GTSDCDGC r6:TGCDXSDG
#031 Lv04 T08 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=707p(256c)+9o 834ms
  r0:GSGXDDCS r1:TSGCTCDD r2:XXTDXSDG r3:GCSGTXSG r4:CSDTCDCT r5:GTSDCDDG r6:TGCDXSTD
#032 Lv04 T09 [combat] reply={"m":2} -> move 2 | tok=749p(256c)+5o 739ms
  r0:GSGXSGCS r1:TSGCDDCS r2:XXTDTCDC r3:GCSGXSDS r4:CSDTTXSD r5:GTSCCDCT r6:TGCDXSTD
#033 Lv04 T10 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=680p(256c)+9o 594ms
  r0:GSGGCSTG r1:TSGXTXGG r2:XXTCSXCS r3:GCSDTGDT r4:CSDGXSSD r5:GTSTTXDT r6:TGCDXSTD
#034 Lv04 T10 [bounty_draft] reply={"p":2} -> pick 2 | tok=559p(256c)+5o 624ms
#035 Lv05 T01 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=800p(384c)+9o 1178ms
  r0:XTDXDCDG r1:GCDXCCDG r2:GSXGSTXS r3:TCXXSTCS r4:TSDXCGSD r5:SGCGCXSS r6:GSDTSCGS
#036 Lv05 T02 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=800p(384c)+9o 552ms
  r0:XTDCDCDG r1:GCDGCCDG r2:GSGCSTXS r3:TCXCSTCS r4:TSDDCGSD r5:SGCGCXSS r6:GSDTSCGS
#037 Lv05 T03 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=741p(384c)+9o 786ms
  r0:XTDXTCDG r1:GCDXDCDG r2:GSGGSTXS r3:TCXGSTCS r4:TSDDCGSD r5:SGCGCXSS r6:GSDTSCGS
#038 Lv05 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=684p(256c)+9o 546ms
  r0:XTDXTCDX r1:GCDXDCDT r2:GSGGSTXT r3:TCXGSTCS r4:TSDDCGDT r5:SGCGCXSG r6:GSDTSCGT
#039 Lv05 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=656p(256c)+9o 571ms
  r0:XTCGTCDX r1:GTDCDCDT r2:SCDSSTXT r3:TCXCSTCS r4:TSDDCGDT r5:SGCGCXSG r6:GSDTSCGT
#040 Lv05 T06 [combat] reply={"m":7} -> move 7 | tok=716p(256c)+5o 800ms
  r0:XCGDTCDX r1:GTCGDCDT r2:STDCGTXT r3:TCDSTTCS r4:TSXDDGDT r5:SGCGSXSG r6:GSDTSSGT
#041 Lv05 T07 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=738p(256c)+9o 794ms
  r0:XXGDGXCX r1:GCCGTCDT r2:SDDCDCDT r3:TCDSGTXS r4:TTXDTTCT r5:GTCGDGDG r6:GCDTSXGT
#042 Lv05 T08 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=707p(256c)+9o 561ms
  r0:GCTDGXCX r1:DXGDTCDT r2:SCCGCCDT r3:XCDSGTXS r4:GTXDTTCT r5:SGCGDGDG r6:GCDTSXGT
#043 Lv05 T09 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=692p(256c)+9o 806ms
  r0:SCTDGXCX r1:SSGDTCDT r2:XCCGCCDT r3:GCDSGTXS r4:DTXDTTCT r5:SSCGDGDG r6:XCDTSXGT
#044 Lv05 T10 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=705p(256c)+9o 648ms
  r0:SCTDDGDC r1:SSGDTTSG r2:XCCGCGXT r3:GCDSGDCT r4:DTXDTDXS r5:SSCGDSCT r6:XCDTSXDT
#045 Lv05 T11 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=676p(256c)+9o 878ms
  r0:STXTSSDC r1:SCTCDGST r2:XSGGTTXD r3:GCSGCDCC r4:DTXCTDXG r5:SSCGDSCS r6:XCDTSXDT
#046 Lv05 T12 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=717p(256c)+9o 1129ms
  r0:STXSXSDC r1:SCTDDGST r2:XSGGCTXD r3:GCSTSDCC r4:DTXSDDXG r5:SSCSDSCS r6:XCDTSXDT
#047 Lv05 T13 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=756p(256c)+9o 477ms
  r0:CTXSXTDC r1:TCTDDTST r2:TXGGCDXD r3:GCSTSSCC r4:DTXSDGXG r5:SSCSSTCS r6:XCDTSXDT
#048 Lv05 T14 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=731p(256c)+9o 769ms
  r0:CTXGDSTC r1:TCXSXTST r2:TXTDDTXD r3:GCGGCDCC r4:DTXTDGXG r5:SSCSSTCS r6:XCDTSXDT
#049 Lv05 T14 [power_draft] reply={"p":2} -> pick 2 | tok=588p(256c)+5o 530ms
#050 Lv06 T01 [combat] reply={"m":10} -> move 10 | tok=846p(256c)+5o 486ms
  r0:TXCCXCSD r1:GGTCSTDT r2:SCDGGDGG r3:CXCSCDSC r4:CCXSSTXD r5:TDGXXCDD r6:CTCCSSXT
#051 Lv06 T02 [combat] reply={"m":0} -> move 0 | tok=778p(256c)+5o 473ms
  r0:GDCXXCSD r1:TXGSXXTT r2:GGCTSDGG r3:SCTGGCSC r4:CXDSCTXD r5:TDGSSCDD r6:CTCCSSXT
#052 Lv06 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=756p(256c)+9o 1057ms
  r0:GXCDXSSD r1:TDCSSCTT r2:GXGDXCGG r3:SGCSSDSC r4:CCTTGCXD r5:TXDGCTDD r6:TDGSSCXT
#053 Lv06 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=726p(256c)+9o 499ms
  r0:GXCDTSDD r1:TDTSXCTT r2:GXSDXCGG r3:SGGSSDSC r4:CCTTGCXD r5:TXDGCTDD r6:TDGSSCXT
#054 Lv06 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=693p(256c)+9o 657ms
  r0:CSDDGSDD r1:GXCTTCTT r2:TDCXXCGG r3:SXTSXDSC r4:CCTTGCXD r5:TXDGCTDD r6:TDGSSCXT
#055 Lv06 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=668p(256c)+9o 652ms
  r0:CSDDGDXT r1:GXCTCSGD r2:TDCXXCGG r3:SXTSXDSC r4:CCTTGCXD r5:TXDGCTDD r6:TDGSSCXT
#056 Lv06 T07 [combat] reply={"m":0} -> move 0 | tok=649p(256c)+5o 1064ms
  r0:CSGDSXXT r1:GXCTCSXD r2:TDCXXCGG r3:SXTSXDSC r4:CCTTGCXD r5:TXDGCTDD r6:TDGSSCXT
#057 Lv06 T08 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=740p(256c)+9o 548ms
  r0:CSGXTXXT r1:GXCDSGXD r2:TDCTCDGG r3:SXTSXDSC r4:CCTTGSXD r5:TXDGTCDD r6:TDGSSDXT
#058 Lv06 T09 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=712p(256c)+9o 1089ms
  r0:CSGXTCTD r1:GXCDSXCT r2:TDCTCDTD r3:SXTSXDGC r4:CCTTGSSD r5:TXDGTCDD r6:TDGSSDXT
#059 Lv06 T10 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=691p(256c)+9o 745ms
  r0:CSXSDCTS r1:GXGXTXCS r2:TDCDSDTC r3:SXCTCDGD r4:CCTSXSST r5:TXDGGCDC r6:TDGSSDXT
#060 Lv06 T11 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=744p(256c)+9o 573ms
  r0:CCXSXDDS r1:GSGSDCTS r2:TDCDTXCC r3:SXCTSDTD r4:CCTXCDGT r5:TXDGGCDC r6:TDGSSDXT
#061 Lv06 T12 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=811p(256c)+9o 988ms
  r0:CCXTCDTD r1:GSGGDCXD r2:TDCSXSDG r3:SXCSDCTT r4:CCTDTGTD r5:TXDGGTGT r6:TDGSSXXT
#062 Lv06 T12 [bounty_draft] reply={"p":0} -> pick 0 | tok=579p(256c)+5o 603ms
#063 Lv07 T01 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=814p(256c)+9o 553ms
  r0:CXXDCSSD r1:GXDGTXTD r2:DSTSGDCG r3:DTSTCTST r4:CTCTCCGX r5:DXTXXSCG r6:CGGCGTTS
#064 Lv07 T02 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=803p(256c)+9o 926ms
  r0:CGCTXSSD r1:GGTDCXTD r2:DTXDXDCG r3:DSDGGTST r4:CXTSCCGX r5:DXSTTSCG r6:CSCTGTTS
#065 Lv07 T03 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=804p(256c)+9o 502ms
  r0:CGCCTDXD r1:GGTTXSSD r2:DTXDCXTG r3:DSDDXDCT r4:CXTGGTSX r5:DXSSCCGG r6:CSCTGSCS
#066 Lv07 T04 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=786p(256c)+9o 514ms
  r0:CDXCDDXD r1:GGDGGSSD r2:DGCCGCTG r3:STXDTDCT r4:CXTGGTSX r5:DXSSCCGG r6:CSCTGSCS
#067 Lv07 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=784p(256c)+9o 548ms
  r0:CXSCDDXD r1:GGDGGSSD r2:DSCCGCTG r3:SDTDTDCT r4:CGTGGTSX r5:DGSSCCGG r6:CSCTGSCS
#068 Lv07 T06 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=790p(256c)+9o 663ms
  r0:CXGSXCDX r1:GGSDXSSD r2:DSDCTSTG r3:SDTDTDCT r4:CGTGGTSX r5:DGSSCCGG r6:CSCTGSCS
#069 Lv07 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=844p(256c)+9o 547ms
  r0:CSCXSXTX r1:CXSDXCDD r2:DSCTXSSG r3:SDTSTSTT r4:CGTGTDCX r5:DGSSGTSG r6:CSCTGSGS
#070 Lv07 T08 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=763p(256c)+9o 506ms
  r0:CGGSTDTX r1:CXGTSXDD r2:DSCDGSSG r3:SDCSGSTT r4:CGTGTDCX r5:DGSSGTSG r6:CSCTGSGS
#071 Lv07 T08 [bounty_draft] reply={"p":1} -> pick 1 | tok=581p(256c)+5o 952ms
#072 Lv08 T01 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=892p(256c)+9o 592ms
  r0:TTCXXDTG r1:XDXXDDGC r2:DGXCTSDS r3:TXDCTSTX r4:XGCGDGTG r5:SCSGSGST r6:SXCXXSSC
#073 Lv08 T02 [combat] reply={"m":2} -> move 2 | tok=816p(256c)+5o 651ms
  r0:GSSTTXXG r1:XDTCGDTC r2:DGGXXDGS r3:TXGCDSDX r4:XGDCTSTG r5:SCCGTGTT r6:SCSGDGSC
#074 Lv08 T03 [combat] reply={"m":5} -> move 5 | tok=839p(256c)+5o 562ms
  r0:GSSTSSDG r1:XDTCTXDC r2:DGGXGDTS r3:TXGCXSGX r4:XGDCTSTG r5:SCCGTGTT r6:SCSGDGSC
#075 Lv08 T04 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=813p(256c)+9o 778ms
  r0:GSSCSSCG r1:XDTCTXSC r2:DGGXGTCS r3:TXGTXSGX r4:XGDCTSTG r5:SCGXTGTT r6:SCSGDGSC
#076 Lv08 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=709p(256c)+9o 657ms
  r0:GSTCSSCG r1:XDCCTXSC r2:DGSXGTCS r3:TXGTXSGX r4:XDSCTSTG r5:SCTXTGTT r6:SCSGDGSC
#077 Lv08 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=706p(256c)+9o 520ms
  r0:GSDSSDSG r1:XDTCTXCC r2:DGSXGTCS r3:TXGTXSGX r4:XDSCTSTG r5:SCTXTGTT r6:SCSGDGSC
#078 Lv08 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=713p(256c)+9o 869ms
  r0:GXTGXDSG r1:XTTCTXCC r2:GGSXGTCS r3:TXGTXSGX r4:XDSCTSTG r5:SCTXTGTT r6:SCSGDGSC
#079 Lv08 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=768p(256c)+9o 792ms
  r0:SGTTDDSG r1:GTDGCXCC r2:TXTXGTCS r3:TDSTXSGX r4:XDSCTSTG r5:SCTXTGTT r6:SCSGDGSC
#080 Lv08 T09 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=762p(256c)+9o 819ms
  r0:SDSSTGGX r1:GGDGXDSG r2:TXTXGTCS r3:TDSTXSGX r4:XDSCTSTG r5:SCTXTGTT r6:SCSGDGSC
#081 Lv08 T10 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=760p(256c)+9o 930ms
  r0:SDCCSGGX r1:GGDGTDSG r2:TXTGTTCS r3:TDSTSSGX r4:XDSCGSTG r5:SCTXCGTT r6:SCSGDGSC
#082 Lv08 T11 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=751p(256c)+9o 608ms
  r0:SDDSSXGX r1:GGCCSGSG r2:TXDGTDCS r3:TDSGSSGX r4:XDSCGSTG r5:SCTXCGTT r6:SCSGDGSC
#083 Lv08 T12 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=738p(256c)+9o 599ms
  r0:TGCSSXGX r1:GXXCSGSG r2:SDTGTDCS r3:TDDGSSGX r4:XGCCGSTG r5:SCXXCGTT r6:SCTGDGSC
#084 Lv08 T13 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=700p(256c)+9o 835ms
  r0:TGDXTSGX r1:GXCCDGSG r2:SDXSSDCS r3:TDTGDSGX r4:XGDSTSTG r5:SCXXCGTT r6:SCTGDGSC
#085 Lv08 T14 [combat] reply={"t":1,"m":8} -> tmove 1 8 | tok=803p(256c)+9o 686ms
  r0:TSDSTGGX r1:GSCCSCSG r2:STXSGGCS r3:TGTGCSGX r4:XXGSTXTG r5:SCXXCGTT r6:SCTGDSSC
#086 Lv08 T14 [bounty_draft] reply={"p":1} -> pick 1 | tok=581p(256c)+5o 725ms
#087 Lv09 T01 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=916p(256c)+9o 993ms
  r0:CGTXCGSS r1:CXDDCDSD r2:SXGGDCXS r3:CGDXCDDG r4:SXDSSGXX r5:CDGCTSGG r6:TGCGDXDD
#088 Lv09 T02 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=870p(256c)+9o 582ms
  r0:CGGCCSGS r1:CXCCTTSD r2:SXTSXDSS r3:CGDDXCXG r4:SXDSSGXX r5:CDGCTSGG r6:TGCGDXDD
#089 Lv09 T03 [combat] reply={"t":1,"m":14} -> tmove 1 14 | tok=884p(256c)+9o 988ms
  r0:CXSGCSGS r1:XSCCDTSD r2:XCGCTDSS r3:SCSSXCXG r4:CXXDXGXX r5:DDGCTSGG r6:TDCGDXDD
#090 Lv09 T04 [combat] reply={"t":1,"m":12} -> tmove 1 12 | tok=857p(256c)+9o 914ms
  r0:CXSGCGXC r1:XSCCDSDD r2:XCGCTTXS r3:SCSSXDDS r4:CXXDXCSG r5:DDGCTSDX r6:TDCGDDSD
#091 Lv09 T05 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=790p(256c)+9o 502ms
  r0:CXXSTSCT r1:XSSGDGXC r2:XCGCDSDD r3:SCSSTTXS r4:CXXDXDDS r5:DDGCXCSG r6:TDCGTSSX
#092 Lv09 T05 [bounty_draft] reply={"p":0} -> pick 0 | tok=589p(256c)+5o 503ms
#093 Lv10 T01 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=748p(256c)+9o 714ms
  r0:GXDDGSGG r1:SCGSGXDS r2:TSCXSCGD r3:CGSCXXTS r4:XTDTDCCS r5:SXCCDGXC r6:TXDTGCTS
#094 Lv10 T02 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=798p(256c)+9o 531ms
  r0:GSDGXXDC r1:STGDGSDS r2:TXCSGXGD r3:CXSCSCTS r4:TCDTDCCS r5:SSCCDGXC r6:TGDTGCTS
#095 Lv10 T03 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=720p(256c)+9o 1046ms
  r0:GSDGXTSC r1:STGDCTTC r2:TXCSXXDG r3:CXSCSCTS r4:TCDTDCCS r5:SSCCDGXC r6:TGDTGCTS
#096 Lv10 T04 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=837p(256c)+9o 996ms
  r0:GSDXDXSC r1:STDTTDTC r2:TXTGXCDG r3:CXDGDXTS r4:TCGDSCCS r5:SSDTSGXC r6:TGDTGCTS
#097 Lv10 T05 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=902p(256c)+9o 568ms
  r0:GSTTDXDD r1:STSSTDTX r2:TXSXXCSC r3:CXTSDXTC r4:TCDCSCCS r5:SSDGSGXC r6:TGTXGCTS
#098 Lv10 T06 [combat] reply={"m":1} -> move 1 | tok=915p(256c)+5o 639ms
  r0:GSTTGGCG r1:STSSTXTX r2:TXSXXCSC r3:CXTSDXTC r4:TCDCSCCS r5:SSDGSGXC r6:TGTXGCTS
#099 Lv10 T07 [combat] reply={"t":0,"m":11} -> tmove 0 11 | tok=850p(256c)+9o 724ms
  r0:TTSDGGCG r1:GTGCTXTX r2:TXSXXCSC r3:CXTSDXTC r4:TCDCSCCS r5:SSDGSGXC r6:TGTXGCTS
#100 Lv10 T08 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=708p(256c)+9o 599ms
  r0:TTSSTDGX r1:GTGDGSCC r2:TXSCTGTX r3:CXTSDCSG r4:TCDCSXTX r5:SSDGSGXS r6:TGTXGCTS
#101 Lv10 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=711p(256c)+9o 659ms
  r0:TTSCXTCD r1:GTGSTDGX r2:TXSDGDCC r3:CXTCTSTX r4:TCDSDGSG r5:SSDCSCTS r6:TGTXSCTS
#102 Lv10 T10 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=741p(256c)+9o 940ms
  r0:STSCCTCD r1:TGGSSDGX r2:TXSDTDCC r3:CXTCXSTX r4:TCDDTGSG r5:SSDCGCTS r6:TGTXTCTS
#103 Lv10 T11 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=683p(256c)+9o 827ms
  r0:GDDCCTCD r1:GTGCSDGX r2:DXSDTDCC r3:SXTCXSTX r4:CCDDTGSG r5:SSDCGCTS r6:TGTXTCTS
#104 Lv10 T12 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=804p(256c)+9o 1042ms
  r0:GDDCTSTD r1:GTGCCTTD r2:DXSDSDGS r3:SXTCTDCD r4:CCDDXSCX r5:SSDCTCGC r6:TGTXTCCX
#105 Lv10 T12 [power_draft] reply={"p":1,"r":1} -> pick 1 1 | tok=618p(256c)+9o 679ms
#106 Lv11 T01 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=855p(256c)+9o 982ms
  r0:XCCGXDXG r1:TCTDTDSC r2:XDSGSGGC r3:DGDTXGXT r4:GCDCDXDG r5:DGSSTXGT r6:CGDTCSSC
#107 Lv11 T02 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=801p(256c)+9o 554ms
  r0:TGSGXDXG r1:XDCDTDSC r2:XTSGSGGC r3:DCDTXGXT r4:CXDCDXDG r5:DGSSTXGT r6:CDDTCSSC
#108 Lv11 T03 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=840p(256c)+9o 965ms
  r0:TGSGXXSS r1:XDCDTXTG r2:XTSGTDSC r3:DCDTSTGT r4:CXDCGDXG r5:DGSSTGGT r6:CDDTCSSC
#109 Lv11 T04 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=841p(256c)+9o 589ms
  r0:TGSGTSDS r1:XDCDGGSG r2:XTSGXDTC r3:DCDTSDST r4:CXDCCSGG r5:DGSSXDXT r6:CDDTCSSC
#110 Lv11 T05 [combat] reply={"m":2} -> move 2 | tok=929p(256c)+5o 804ms
  r0:XTSTTGSD r1:GGCCGTXX r2:TGSGCSSG r3:DCDGTTDC r4:CXDTGTST r5:DGSSXGTT r6:CDDTCGSC
#111 Lv11 T06 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=873p(256c)+9o 618ms
  r0:XTSDXTSD r1:GGCXXSXX r2:TGSDCGSG r3:DCDXSSDC r4:CXDTGTST r5:DGSSXGTT r6:CDDTCGSC
#112 Lv11 T06 [bounty_draft] reply={"p":1} -> pick 1 | tok=606p(256c)+5o 797ms
#113 Lv12 T01 [combat] reply={"t":1,"m":12} -> tmove 1 12 | tok=1030p(256c)+9o 540ms
  r0:CSDGSGDS r1:DGXSTDCD r2:GTDGSXCX r3:TTXSCXXG r4:SDTXDCXX r5:GTTDTDCT r6:CXSSCTTD
#114 Lv12 T02 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=993p(256c)+9o 710ms
  r0:CCDGSGDS r1:DTXSTDCD r2:GDDGSXCX r3:TXXSCXXG r4:SSDXDCXX r5:GGTDTDCT r6:CXSSCTTD
#115 Lv12 T03 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=891p(256c)+9o 684ms
  r0:CTDGSGGS r1:DCDGTDTD r2:GTXSSCTX r3:TDDGCXDG r4:SSDSDCCX r5:GGTDTDCT r6:CXSSCTTD
#116 Lv12 T04 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=890p(256c)+9o 634ms
  r0:DTCDGXXS r1:CDTGXGGD r2:DTDSSDTX r3:GCDSTCTG r4:TTXGSXDX r5:GGTDTDCT r6:CXSSCTTD
#117 Lv12 T05 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=879p(256c)+9o 709ms
  r0:DTCTSTDS r1:CDTDXXSD r2:DTDSSDTX r3:GCDSTCTG r4:TTXGSXDX r5:GGTDTDCT r6:CXSSCTTD
#118 Lv12 T06 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=761p(256c)+9o 540ms
  r0:DTXTSTTD r1:CGCDTTGC r2:DXDSXDDS r3:GCCSTCST r4:TTXGSXDX r5:GGTDTDGG r6:CXSSCTSD
#119 Lv12 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=701p(256c)+9o 931ms
  r0:DTXCGCTD r1:CGCDSTGC r2:DXDSXDDS r3:GCCSTCST r4:TTXGSXDX r5:GGTDTDGG r6:CXSSCTSD
#120 Lv12 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=683p(256c)+9o 958ms
  r0:DSXDTCSX r1:CTCSGCTC r2:DGCCXTGS r3:GXDDTCST r4:TTXGSXDX r5:GGTDTDGG r6:CXSSCTSD
#121 Lv12 T09 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=800p(256c)+9o 943ms
  r0:DSXDDGTX r1:CTCSTTSC r2:DGCCXXTS r3:GXDDTTST r4:TTXGSXDX r5:GGTDTDGG r6:CXSSCTSD
#122 Lv12 T10 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=714p(256c)+9o 582ms
  r0:DSXDSDXG r1:CTCSDGTX r2:DGCCTTSC r3:GXDDXXSS r4:TTXGSXDX r5:GGTDTDGG r6:CXSSCTSD
#123 Lv12 T10 [bounty_draft] reply={"p":1} -> pick 1 | tok=604p(256c)+5o 599ms
#124 Lv13 T01 [combat] reply={"m":5} -> move 5 | tok=915p(256c)+5o 866ms
  r0:GXTTDSTG r1:GXGCXGXT r2:CDGCDTXS r3:GGTSDDCD r4:XXGGXSCG r5:XCCSCXGS r6:TCCTXXCS
#125 Lv13 T02 [combat] reply={"t":2,"m":1} -> tmove 2 1 | tok=919p(256c)+9o 944ms
  r0:CGXTDSTG r1:GXXCXGXT r2:GXCCDTXS r3:CDTSDDCD r4:XXTGXSCG r5:XCCSCXGS r6:TCCTXXCS
#126 Lv13 T03 [combat] reply={"t":2,"m":0} -> tmove 2 0 | tok=823p(256c)+9o 627ms
  r0:CTGTSSTG r1:GGXCTGXT r2:GXCCTTXS r3:CDTSDDCD r4:XXTGXSCG r5:XCCSDCGS r6:TCCTDXCS
#127 Lv13 T04 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=808p(256c)+9o 667ms
  r0:GTCTSTDD r1:CSTCSSCG r2:GXCCTGXT r3:CDTSTTCS r4:XXTGXSTG r5:XCCSDGXS r6:TCCTDXXS
#128 Lv13 T05 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=822p(256c)+9o 574ms
  r0:GGCGXXDD r1:CSSTGCCG r2:GXCDGTXT r3:CDCTDGCS r4:XXTGXSTG r5:XCCSDGXS r6:TCCTDXXS
#129 Lv13 T06 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=815p(256c)+9o 1130ms
  r0:GGCGTSCD r1:CSSTSCCT r2:GXCDSTXS r3:CDCTDGCD r4:XXTGXSTG r5:XCCSDGXT r6:TCCTDXXG
```

</details>
