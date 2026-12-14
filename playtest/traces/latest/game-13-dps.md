# Game 13 · GUNSLINGER (DPS) — DEFEAT @ LV 7

- **Agent:** `GUNSLINGER` (DPS persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 7** (`defeat`, Level `7/15`, Stage `2`)
- **Final Hero:** LV `7` | HP `0/180` | SHD `0` | ATK `30` | Mult `1.55x`
- **Final Powers (2/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] QUICK DRAW` (T2 star, 10g)
- **Bounties Picked (5):** `bandolier_charge`, `iron_sights`, `iron_sights`, `bandolier_charge`, `hollow_points`
- **Combat Telemetry:** `65` swaps | `21` extra turns | `1170` dmg dealt | `333` dmg taken
- **LLM Usage & Timing:** `71` decisions (`0` fallbacks) | Prompt `61,978` tok (Cached `27,648` tok, `44.6%`) | Completion `467` tok | Total `62,445` tok | `32.44s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 17` — (5,1-6,1) 3X ~18dmg | Dealt 18 dmg; +1 EXTRA TURN |
| 2 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 50/68hp | `move 0` — (1,2-1,3) 3X ~18dmg+3G +3gold | Dealt 18 dmg |
| 3 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 3/6) | [0]*DUST DRIFTER 32/68hp | `move 8` — (4,3-4,4) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 30 dmg; +1 EXTRA TURN |
| 4 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 1/6) | [0]*DUST DRIFTER 2/68hp | `move 3` — (1,3-2,3) 3G+4T +TURN +3gold | +1 EXTRA TURN |
| 5 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 2/68hp | `move 6` — (3,3-3,4) 5D +TURN | +1 EXTRA TURN |
| 6 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 2/68hp | `move 0` — (0,4-1,4) 3D | (0,4-1,4) 3D |
| 7 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 2/68hp | `move 8` — (5,3-6,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 2 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 8 | 1 | `bounty_draft` | 180/180hp 18atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 2 (HP 180->180) |
| 9 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 0` — (1,4-2,4) 3X ~20dmg | Dealt 20 dmg |
| 10 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 67/87hp | `move 4` — (4,1-4,2) 3D+3S | (4,1-4,2) 3D+3S |
| 11 | 2 | `combat` | 180/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 67/87hp | `move 8` — (5,3-6,3) 3X ~20dmg | Dealt 20 dmg; Took 11 dmg |
| 12 | 2 | `combat` | 169/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 47/87hp | `move 4` — (2,6-2,7) 3S | Took 11 dmg |
| 13 | 2 | `combat` | 158/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 47/87hp | `move 3` — (0,6-1,6) 4C +TURN | +1 EXTRA TURN |
| 14 | 2 | `combat` | 158/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 47/87hp | `move 11` — (6,4-6,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 38 dmg; Took 11 dmg |
| 15 | 2 | `combat` | 147/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 9/87hp | `tmove 0 2` — (2,0-3,0) 3S | (2,0-3,0) 3S |
| 16 | 2 | `combat` | 147/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 9/87hp | `tmove 0 0` — (1,3-1,4) 3S | (1,3-1,4) 3S |
| 17 | 2 | `combat` | 147/180hp 20atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 9/87hp | `tmove 0 0` — (0,5-0,6) 3G +3gold | (0,5-0,6) 3G +3gold |
| 18 | 2 | `combat` | 147/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 9/87hp | `tmove 0 0` — (2,1-3,1) 3C | Took 11 dmg |
| 19 | 2 | `combat` | 136/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 9/87hp | `tmove 0 0` — (0,1-0,2) 3T | (0,1-0,2) 3T |
| 20 | 2 | `combat` | 136/180hp 20atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 9/87hp | `move 4` — (2,4-3,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 9 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 21 | 2 | `bounty_draft` | 136/180hp 20atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 3 (HP 136->172) |
| 22 | 3 | `combat` | 172/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 2` — (1,4-2,4) 4D +TURN | Cast SNAP SHOT; Dealt 77 dmg; KO'd DUST DRIFTER; +1 EXTRA TURN |
| 23 | 3 | `combat` | 172/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 77/77hp | `move 4` — (2,5-3,5) 3X ~24dmg | Dealt 24 dmg; Took 47 dmg |
| 24 | 3 | `combat` | 125/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 53/77hp | `move 11` — (4,4-5,4) 3S | (4,4-5,4) 3S |
| 25 | 3 | `combat` | 125/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 53/77hp | `move 3` — (2,2-2,3) 4T +TURN | +1 EXTRA TURN |
| 26 | 3 | `combat` | 125/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 53/77hp | `move 1` — (2,2-2,3) 3X ~24dmg | Dealt 24 dmg |
| 27 | 3 | `combat` | 125/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 29/77hp | `tmove 1 3` — (4,6-5,6) 4D +TURN | +1 EXTRA TURN |
| 28 | 3 | `combat` | 125/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 29/77hp | `tmove 1 0` — (2,7-3,7) 3T | (2,7-3,7) 3T |
| 29 | 3 | `combat` | 125/180hp 24atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 29/77hp | `tmove 1 5` — (5,5-5,6) 3C | (5,5-5,6) 3C |
| 30 | 3 | `combat` | 125/180hp 24atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 29/77hp | `tmove 1 0` — (1,3-2,3) 3T | Took 11 dmg |
| 31 | 3 | `combat` | 114/180hp 24atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 29/77hp | `move 0` — (0,1-0,2) 3S | (0,1-0,2) 3S |
| 32 | 3 | `combat` | 114/180hp 24atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 29/77hp | `move 9` — (3,6-4,6) 3G FIRE:SNAP_SHOT | Dealt 29 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 33 | 3 | `bounty_draft` | 114/180hp 24atk · [0]SNAP SHOT(T1 7/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 4 (HP 114->150) |
| 34 | 4 | `combat` | 150/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `move 7` — (3,2-4,2) 4T +TURN | +1 EXTRA TURN |
| 35 | 4 | `combat` | 150/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 3` — (4,3-5,3) 3G+3C FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 98 dmg; KO'd CATTLE RUSTLER |
| 36 | 4 | `combat` | 150/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 3` — (2,4-2,5) 3X ~28dmg | Dealt 28 dmg; Took 31 dmg |
| 37 | 4 | `combat` | 119/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 53/81hp | `move 11` — (3,4-4,4) 4G +TURN +4gold | +1 EXTRA TURN |
| 38 | 4 | `combat` | 119/180hp 28atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 53/81hp | `move 8` — (5,6-6,6) 4T +TURN | +1 EXTRA TURN |
| 39 | 4 | `combat` | 119/180hp 28atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 53/81hp | `tmove 1 3` — (3,0-3,1) 3D+3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 53 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 40 | 4 | `bounty_draft` | 119/180hp 28atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 0` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 5 (HP 119->164) |
| 41 | 5 | `combat` | 164/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 1` — [target 1] (0,4-1,4) 5X ~57dmg +TURN | Targeted [1] CATTLE RUSTLER; Dealt 57 dmg; +1 EXTRA TURN |
| 42 | 5 | `combat` | 164/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 46/103hp | `tmove 1 6` — (2,0-2,1) 3X ~30dmg+3D | Dealt 46 dmg; KO'd CATTLE RUSTLER; Took 37 dmg |
| 43 | 5 | `combat` | 127/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 4` — (1,4-2,4) 3D+3T | (1,4-2,4) 3D+3T |
| 44 | 5 | `combat` | 127/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 3` — (3,3-3,4) 4S +TURN | +1 EXTRA TURN |
| 45 | 5 | `combat` | 127/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp | `move 2` — (3,4-3,5) 3X ~30dmg+3G +3gold | Dealt 30 dmg |
| 46 | 5 | `combat` | 127/180hp 30atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 111/141hp | `move 1` — (2,1-2,2) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 64 dmg; +1 EXTRA TURN |
| 47 | 5 | `combat` | 127/180hp 30atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 47/141hp | `tmove 0 2` — (3,0-3,1) 3X ~30dmg | Dealt 30 dmg; Took 18 dmg |
| 48 | 5 | `combat` | 109/180hp 30atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 17/141hp | `tmove 0 0` — (0,3-0,4) 3T | (0,3-0,4) 3T |
| 49 | 5 | `combat` | 109/180hp 30atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 17/141hp | `tmove 0 0` — (3,1-4,1) 3C | (3,1-4,1) 3C |
| 50 | 5 | `combat` | 109/180hp 30atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 17/141hp | `tmove 0 3` — (2,3-3,3) 3X ~30dmg | Dealt 17 dmg; KO'd SALOON BRAWLER; Cleared Lv 5 -> power_draft |
| 51 | 5 | `power_draft` | 109/180hp 30atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 1` — Drafted QUICK DRAW (T2 star) | Drafted QUICK DRAW (T2 star); Started Lv 6 (HP 109->145) |
| 52 | 6 | `combat` | 145/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 14` — (4,3-4,4) 4X ~44dmg+3S +TURN +3star | Dealt 44 dmg; +1 EXTRA TURN |
| 53 | 6 | `combat` | 145/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 6/10) | [0]*DUST OUTLAW 69/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `move 5` — (4,5-4,6) 3G+3C +3gold | Cast SNAP SHOT; Dealt 64 dmg; Took 14 dmg |
| 54 | 6 | `combat` | 131/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 6/10) | [0]*DUST OUTLAW 5/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (0,3-1,3) 3X ~30dmg+3C | Dealt 5 dmg; KO'd DUST OUTLAW |
| 55 | 6 | `combat` | 131/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 6/10) | [1]*DUST DRIFTER 90/90hp | `move 1` — (2,5-2,6) 3S +3star | Took 12 dmg |
| 56 | 6 | `combat` | 119/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 9/10) | [1]*DUST DRIFTER 90/90hp | `move 0` — (0,4-0,5) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 57 dmg; +1 EXTRA TURN |
| 57 | 6 | `combat` | 119/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 2/10) | [1]*DUST DRIFTER 33/90hp | `move 0` — (0,4-1,4) 4C +TURN | +1 EXTRA TURN |
| 58 | 6 | `combat` | 119/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 2/10) | [1]*DUST DRIFTER 33/90hp | `move 0` — (0,2-1,2) 3S +3star | +1 EXTRA TURN |
| 59 | 6 | `combat` | 119/180hp 30atk · [0]SNAP SHOT(T1 4/6), [1]QUICK DRAW(T2 5/10) | [1]*DUST DRIFTER 33/90hp | `tmove 1 2` — (2,2-3,2) 3X ~30dmg | Dealt 30 dmg |
| 60 | 6 | `combat` | 119/180hp 30atk · [0]SNAP SHOT(T1 4/6), [1]QUICK DRAW(T2 5/10) | [1]*DUST DRIFTER 3/90hp | `move 5` — (4,0-5,0) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 3 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 61 | 6 | `bounty_draft` | 119/180hp 30atk · [0]SNAP SHOT(T1 1/6), [1]QUICK DRAW(T2 5/10) | (wave cleared) | `pick 1` — Picked bounty HOLLOW POINTS | Picked bounty HOLLOW POINTS; Started Lv 7 (HP 119->119) |
| 62 | 7 | `combat` | 119/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `move 1` — (0,4-1,4) 4X ~44dmg +TURN | Dealt 44 dmg; +1 EXTRA TURN |
| 63 | 7 | `combat` | 119/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*RATTLER BANDIT 84/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 0` — (0,3-0,4) 3X ~30dmg | Dealt 30 dmg; Took 15 dmg |
| 64 | 7 | `combat` | 104/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 0/10) | [0]*RATTLER BANDIT 54/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 0` — (1,2-1,3) 3S +3star | (1,2-1,3) 3S +3star |
| 65 | 7 | `combat` | 104/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 3/10) | [0]*RATTLER BANDIT 54/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 2` — (2,6-2,7) 3S +3star | Enemy cast RATTLER BANDIT: VENOM SHOT, DUST OUTLAW: SIX-SHOOTER; Took 85 dmg |
| 66 | 7 | `combat` | 19/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 6/10) | [0]*RATTLER BANDIT 54/128hp (5/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 1` — (4,1-5,1) 3S +3star | (4,1-5,1) 3S +3star |
| 67 | 7 | `combat` | 19/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 9/10) | [0]*RATTLER BANDIT 54/128hp (5/8) · [1]DUST OUTLAW 118/118hp (7/9) | `tmove 0 1` — (1,2-2,2) 3S FIRE:QUICK_DRAW | Cast QUICK DRAW; Dealt 54 dmg; KO'd RATTLER BANDIT; +1 EXTRA TURN |
| 68 | 7 | `combat` | 19/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 2/10) | [1]*DUST OUTLAW 118/118hp (7/9) | `tmove 1 0` — (0,1-0,2) 3S +3star | (0,1-0,2) 3S +3star |
| 69 | 7 | `combat` | 19/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 5/10) | [1]*DUST OUTLAW 118/118hp (7/9) | `tmove 1 2` — (3,4-3,5) 4S +TURN +4star | +1 EXTRA TURN |
| 70 | 7 | `combat` | 19/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]QUICK DRAW(T2 9/10) | [1]*DUST OUTLAW 118/118hp (7/9) | `tmove 1 2` — (2,5-3,5) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 77 dmg; Took 15 dmg |
| 71 | 7 | `combat` | 4/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]QUICK DRAW(T2 9/10) | [1]*DUST OUTLAW 41/118hp (7/9) | `move 1` — (0,3-1,3) 3X ~30dmg | Dealt 30 dmg; Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 4 dmg; Defeated on Lv 7 |

<details>
<summary>Board States & Raw JSON Replies by Turn (71 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":17} -> move 17 | tok=1051p(512c)+5o 406ms
  r0:SDGXSTDD r1:DXGXGTCS r2:TDDSCCDX r3:TSGCCTCX r4:GCTGXCDS r5:TXCGGTCD r6:XCXCCDCG
#002 Lv01 T02 [combat] reply={"m":0} -> move 0 | tok=916p(384c)+5o 379ms
  r0:TSCGTSDT r1:SDXGDSCS r2:DDGXSDDX r3:TXGXGCCX r4:TDDSCTDS r5:GSGGXTCD r6:TCTGGDCG
#003 Lv01 T03 [combat] reply={"m":8} -> move 8 | tok=993p(384c)+5o 389ms
  r0:GTSGDTGT r1:TDTXTTDS r2:SDXTDCCX r3:TXCGSDDX r4:TDDSGTDS r5:GSGGXTCD r6:TCTGGDCG
#004 Lv01 T04 [combat] reply={"m":3} -> move 3 | tok=904p(384c)+5o 475ms
  r0:GTSGDTGT r1:TDTGTTDS r2:SDXTDCCX r3:TXCGSDDX r4:TDDGSTDS r5:GSGXXTCD r6:TCTTGDCG
#005 Lv01 T05 [combat] reply={"m":6} -> move 6 | tok=896p(384c)+5o 413ms
  r0:GTCDXGGT r1:TDSXDTDS r2:SDXCDCCX r3:TXCDSDDX r4:TDDGSTDS r5:GSGXXTCD r6:TCTTGDCG
#006 Lv01 T06 [combat] reply={"m":0} -> move 0 | tok=815p(384c)+5o 398ms
  r0:GTCDSDXT r1:TDSXDGGS r2:SDXCTTDX r3:TXCSXCCX r4:TDDGSTDS r5:GSGXXTCD r6:TCTTGDCG
#007 Lv01 T07 [combat] reply={"m":8} -> move 8 | tok=852p(384c)+5o 405ms
  r0:GCCTSGXT r1:TTCCSGGS r2:SDSXTTDX r3:TDXCXCCX r4:TXCSSTDS r5:GDDGXTCD r6:CSGXGDCG
#008 Lv01 T07 [bounty_draft] reply={"p":0} -> pick 0 | tok=688p(384c)+5o 478ms
#009 Lv02 T01 [combat] reply={"m":0} -> move 0 | tok=936p(512c)+5o 406ms
  r0:TCDCSDST r1:CSTSGXXS r2:GDGCXCTX r3:SDTXCTXG r4:TSDGSGTC r5:GSCDGTDS r6:CCGGCDTT
#010 Lv02 T02 [combat] reply={"m":4} -> move 4 | tok=878p(384c)+5o 390ms
  r0:TCDXSXTT r1:CSTTSDSS r2:GDGXGCTX r3:SDTCCTXG r4:TSDSSGTC r5:GSCCDTDS r6:CCGXCDTT
#011 Lv02 T03 [combat] reply={"m":8} -> move 8 | tok=861p(384c)+5o 408ms
  r0:SDDCSXDD r1:CSGTSDST r2:GCDCCXTS r3:SCDXSDSX r4:TSGXSCTG r5:GSTCGTXC r6:CCGXCGTS
#012 Lv02 T04 [combat] reply={"m":4} -> move 4 | tok=890p(384c)+5o 481ms
  r0:SGCTCGXX r1:SSGSCGST r2:GCDCSXTS r3:SCDCTDSX r4:TSGTGCTG r5:GSTCGTXC r6:CCGCCGTS
#013 Lv02 T05 [combat] reply={"m":3} -> move 3 | tok=953p(512c)+5o 407ms
  r0:SGCTCCSC r1:SSGSCGCX r2:GCDCSGST r3:SCDCTDDT r4:TSGTGCTG r5:GSTCGTXC r6:CCGCCGTS
#014 Lv02 T06 [combat] reply={"m":11} -> move 11 | tok=894p(384c)+5o 414ms
  r0:SGCTDGXX r1:SSGSCTSX r2:GCDCSCST r3:SCDCTDDT r4:TSGTGCTG r5:GSTCGTXC r6:CCGCCGTS
#015 Lv02 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=813p(384c)+9o 493ms
  r0:SGCDGXGX r1:SSCTSCSX r2:GCGCXGST r3:SCDSGTDT r4:TSDTDCGG r5:GSGSTSTC r6:CCGCGCTS
#016 Lv02 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=754p(384c)+9o 467ms
  r0:CGDDGXGX r1:XSSTSCSX r2:XGCCXGST r3:GCDSGTDT r4:TSDTDCGG r5:GSGSTSTC r6:CCGCGCTS
#017 Lv02 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=801p(384c)+9o 413ms
  r0:CTXGGXGX r1:XTCSTCSX r2:XGCCXGST r3:CCDSGTDT r4:TDDTDCGG r5:GXGSTSTC r6:CCGCGCTS
#018 Lv02 T10 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=781p(384c)+9o 506ms
  r0:CTXXCCXX r1:XTCSTCXX r2:XGCCXGST r3:CCDSGTDT r4:TDDTDCGG r5:GXGSTSTC r6:CCGCGCTS
#019 Lv02 T11 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=780p(384c)+9o 493ms
  r0:CCTDTCXX r1:XTTXCCXX r2:XTCSTGST r3:CGDSGTDT r4:TDDTDCGG r5:GXGSTSTC r6:CCGCGCTS
#020 Lv02 T12 [combat] reply={"m":4} -> move 4 | tok=882p(384c)+5o 473ms
  r0:CTCTTCXX r1:XTTDCCXX r2:XCCGTGST r3:CGDDGTDT r4:TDDXDCGG r5:GXGTTSTC r6:CCGCGCTS
#021 Lv02 T12 [bounty_draft] reply={"p":2} -> pick 2 | tok=683p(384c)+5o 410ms
#022 Lv03 T01 [combat] reply={"m":2} -> move 2 | tok=1076p(384c)+5o 488ms
  r0:SXXGCGGT r1:SSDGDXGS r2:GCXDSDDG r3:XTGGCGGX r4:TXTCCDDG r5:TTDSTXTT r6:GCSDDTGC
#023 Lv03 T02 [combat] reply={"m":4} -> move 4 | tok=968p(384c)+5o 488ms
  r0:SSTXCTGT r1:SSDTCGTS r2:GCXCSXCG r3:XTGGCGXX r4:TXTCCDDG r5:TTDSTXTT r6:GCSDDTGC
#024 Lv03 T03 [combat] reply={"m":11} -> move 11 | tok=928p(384c)+5o 511ms
  r0:SSTTGTCX r1:SSTXCTTD r2:GCDTDCCD r3:XTGGDDGS r4:TXTCSXCG r5:TTDSCSDG r6:GCSDDXGC
#025 Lv03 T04 [combat] reply={"m":3} -> move 3 | tok=916p(384c)+5o 542ms
  r0:CDGTGSCX r1:SSTTGTTD r2:SSTXCTCD r3:GCDTDCGS r4:XXGGDDCG r5:TTDCCXDG r6:GCSDDXGC
#026 Lv03 T05 [combat] reply={"m":1} -> move 1 | tok=861p(384c)+5o 449ms
  r0:CDGTGSCX r1:SSTXGTTD r2:SSXTCTCD r3:GCDXDCGS r4:XXGGDDCG r5:TTDCCXDG r6:GCSDDXGC
#027 Lv03 T06 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=805p(384c)+9o 410ms
  r0:CDGTTDCD r1:SSXCGSCT r2:SSTGGTTS r3:GCDCDTGX r4:XXGGDDCD r5:TTDCCXDD r6:GCSDDXCS
#028 Lv03 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=815p(384c)+9o 421ms
  r0:CDGTCSGD r1:SSXCTDCD r2:SSTGGSCT r3:GCDCGTTS r4:XXGGDTGX r5:TTDCCXCD r6:GCSDDXCS
#029 Lv03 T08 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=803p(384c)+9o 480ms
  r0:CDGTCCSX r1:SSXGTSGD r2:SSTDGDCD r3:GCDTCSCS r4:XXGCDTGX r5:TTDCCXCD r6:GCSDDXCS
#030 Lv03 T09 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=803p(384c)+9o 453ms
  r0:CDCDSXSX r1:SSXTCTGD r2:SSTGTSSD r3:GCDDGDCS r4:XXGTCSGX r5:TTDCDTXD r6:GCSDDXCS
#031 Lv03 T10 [combat] reply={"m":0} -> move 0 | tok=832p(384c)+5o 405ms
  r0:CDSTTXGS r1:SSCDSTGD r2:SSXGCSSD r3:GCDDGDCS r4:XXGTCSGX r5:TTDCDTXD r6:GCSDDXCS
#032 Lv03 T11 [combat] reply={"m":9} -> move 9 | tok=903p(384c)+5o 493ms
  r0:CSSXGXSS r1:STDDXTGD r2:SSCDXXGD r3:GCXGCDCS r4:XXDDGSGX r5:TTGTCTXD r6:GCSCDXCS
#033 Lv03 T11 [bounty_draft] reply={"p":2} -> pick 2 | tok=691p(384c)+5o 403ms
#034 Lv04 T01 [combat] reply={"m":7} -> move 7 | tok=956p(384c)+5o 397ms
  r0:CSCGTSTG r1:CGGXTXGC r2:GXXSDSSD r3:GTDTTGDX r4:DSTGCCGD r5:DGGCDTCT r6:TCCXXCTD
#035 Lv04 T02 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=865p(384c)+9o 519ms
  r0:DSTCGSTG r1:CDGGTXGC r2:CSCXTSSD r3:GXXSDGDX r4:DSDGCCGD r5:DGGCDTCT r6:TCCXXCTD
#036 Lv04 T03 [combat] reply={"m":3} -> move 3 | tok=869p(384c)+5o 456ms
  r0:DXTGCGXD r1:CSCCTSTC r2:CSXXGXSD r3:GDGSTSDX r4:DSCGDGGD r5:DSDSDTCT r6:TCCXXCTD
#037 Lv04 T04 [combat] reply={"m":11} -> move 11 | tok=983p(384c)+5o 443ms
  r0:DDGTCGXD r1:CSCDSSTC r2:CSTGXGSD r3:GDGSGSDX r4:DSCGCGGD r5:DSDSTTCT r6:TCCXXCTD
#038 Lv04 T05 [combat] reply={"m":8} -> move 8 | tok=868p(384c)+5o 462ms
  r0:DDGCXSSD r1:CSCTCGXC r2:CSTDSSTD r3:GDGGXGSX r4:DSCSCSDD r5:DSDSTTCT r6:TCCXXCTD
#039 Lv04 T06 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=892p(384c)+9o 542ms
  r0:DDGCSGTS r1:CSCTXSSD r2:CSTDCGXC r3:GDGGSSTD r4:DSCSXGSX r5:DSDSCSDD r6:TCCXXCCD
#040 Lv04 T06 [bounty_draft] reply={"p":0} -> pick 0 | tok=690p(384c)+5o 454ms
#041 Lv05 T01 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=1112p(384c)+9o 526ms
  r0:CCXDXGTX r1:CDXXGXXD r2:DXDGTTXG r3:XDDXCXSD r4:XXTSCXTC r5:GCDSGCCT r6:TGCDXDCX
#042 Lv05 T02 [combat] reply={"t":1,"m":6} -> tmove 1 6 | tok=1005p(384c)+9o 480ms
  r0:CCGXDCDX r1:CDXDGGTD r2:DXDGTTXG r3:XDDXCXSD r4:XXTSCXTC r5:GCDSGCCT r6:TGCDXDCX
#043 Lv05 T03 [combat] reply={"m":4} -> move 4 | tok=836p(384c)+5o 389ms
  r0:XTDCSDDX r1:CSTTDXTD r2:TGDDTXTG r3:XCDXCGSD r4:SXTSCDTC r5:GCDSGGCT r6:TGCDXDCX
#044 Lv05 T04 [combat] reply={"m":3} -> move 3 | tok=858p(384c)+5o 392ms
  r0:XTDCCDSX r1:CSGXSXTD r2:TGDSDXTG r3:XCDXSGSD r4:SXTSGDTC r5:GCDSGGCT r6:TGCDXDCX
#045 Lv05 T05 [combat] reply={"m":2} -> move 2 | tok=857p(384c)+5o 405ms
  r0:XTDGCDSX r1:CSGXSXTD r2:TGDTDXTG r3:XCDGXGSD r4:SXTCGDTC r5:GCDXGGCT r6:TGCDXDCX
#046 Lv05 T06 [combat] reply={"m":1} -> move 1 | tok=878p(384c)+5o 397ms
  r0:XTGGTDSX r1:CSGXDTTD r2:TGXTGSTG r3:XCGGCCSD r4:SXTCSDTC r5:GCDXGCCT r6:TGCDXSCX
#047 Lv05 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=829p(384c)+9o 399ms
  r0:XTCGTDSX r1:CSTXDTTD r2:TXDTGSTG r3:XCGGCCSD r4:SXTCSDTC r5:GCDXGCCT r6:TGCDXSCX
#048 Lv05 T08 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=850p(384c)+9o 377ms
  r0:XTTXTDSX r1:CTCGDTTD r2:DSTXGSTG r3:XCDTCCSD r4:SSTCSDTC r5:GCDXGCCT r6:TGCDXSCX
#049 Lv05 T09 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=851p(384c)+9o 506ms
  r0:XSGSXDSX r1:CTXGDTTD r2:DSDXGSTG r3:XCGDCCSD r4:SSCCSDTC r5:GCDXGCCT r6:TGCDXSCX
#050 Lv05 T10 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=862p(384c)+9o 535ms
  r0:XCXCXDSX r1:CCGSDTTD r2:DXXGGSTG r3:XCDXCCSD r4:STGDSDTC r5:GCDXGCCT r6:TGCDXSCX
#051 Lv05 T10 [power_draft] reply={"p":1} -> pick 1 | tok=721p(384c)+5o 469ms
#052 Lv06 T01 [combat] reply={"t":0,"m":14} -> tmove 0 14 | tok=1111p(384c)+9o 478ms
  r0:GDTSXTDT r1:TDGCSSGG r2:XTSXCGTG r3:CXSXSCGC r4:SGGSXSCS r5:GDGXSCGG r6:DTCDTCSD
#053 Lv06 T02 [combat] reply={"m":5} -> move 5 | tok=898p(384c)+5o 392ms
  r0:GDTTXCDT r1:TDGTCXGG r2:XTSSDTTG r3:CXSDGSGC r4:SGGXSGCS r5:GDGXXCGG r6:DTCDTCSD
#054 Lv06 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=891p(384c)+9o 399ms
  r0:GDTXCCDS r1:TDGCXXST r2:XTSTCTCG r3:CXSSDTDC r4:SGGDGCGS r5:GDGXSTTG r6:DTCDTSSD
#055 Lv06 T04 [combat] reply={"m":1} -> move 1 | tok=882p(384c)+5o 388ms
  r0:GDDGTCXS r1:TDGCDCST r2:XTSTTSDG r3:CXSSDCSC r4:SGGDCTCS r5:GDGXDTDG r6:DTCDGCGD
#056 Lv06 T05 [combat] reply={"m":0} -> move 0 | tok=890p(384c)+5o 423ms
  r0:GDDGSCSS r1:TDGCDCCT r2:XTSTTDSG r3:CXSSDGGC r4:SGGDCTCS r5:GDGXDTDG r6:DTCDGCGD
#057 Lv06 T06 [combat] reply={"m":0} -> move 0 | tok=904p(384c)+5o 505ms
  r0:GDDGCDSX r1:TDGCDCCT r2:XTSTTDSG r3:CXSSDGGC r4:SGGDCTCS r5:GDGXDTDG r6:DTCDGCGD
#058 Lv06 T07 [combat] reply={"m":0} -> move 0 | tok=893p(384c)+5o 470ms
  r0:GCSSGCTX r1:TDGGDCST r2:XTSTTDSG r3:CXSSDGGC r4:SGGDCTCS r5:GDGXDTDG r6:DTCDGCGD
#059 Lv06 T08 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=882p(384c)+9o 519ms
  r0:GCXSGCTX r1:TDXGDCST r2:XTDTTDSG r3:CXXSDGGC r4:SGGDCTCS r5:GDTXDTDG r6:DTCDGCGD
#060 Lv06 T09 [combat] reply={"m":5} -> move 5 | tok=900p(384c)+5o 382ms
  r0:GCSSGXCS r1:TDCGDCTX r2:XTDTTCST r3:CXDSDDSC r4:SGGDCTCS r5:GDTXDTDG r6:DTCDGCGD
#061 Lv06 T09 [bounty_draft] reply={"p":1} -> pick 1 | tok=709p(384c)+5o 402ms
#062 Lv07 T01 [combat] reply={"m":1} -> move 1 | tok=972p(384c)+5o 404ms
  r0:SCDXCXXG r1:CDSCXSXD r2:XGDSGGCS r3:XCXDDGST r4:SSTCGSSC r5:GXXCXXGG r6:GXCSSXTX
#063 Lv07 T02 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=935p(384c)+9o 494ms
  r0:SCDXSXXG r1:CDSCCSXD r2:XGDSGGCS r3:XCXDDGST r4:SSTCGSSC r5:GXXCXXGG r6:GXCSSXTX
#064 Lv07 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=910p(384c)+9o 473ms
  r0:SCSGDXCG r1:CCDSCSXD r2:XDSCGGCS r3:XGDSDGST r4:SCXDGSSC r5:GSTCCXGG r6:GXCSSXTX
#065 Lv07 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=874p(384c)+9o 417ms
  r0:SCGCSXCG r1:CCDGDSXD r2:XDTDCGCS r3:XGXCGGST r4:SCDSDSSC r5:GSXDGXGG r6:GXTSSXTX
#066 Lv07 T05 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=847p(384c)+9o 490ms
  r0:CGGDSGCC r1:SDDGXGST r2:XXSCDCXG r3:XGDCTSDD r4:SCSGTTGT r5:GSGGXXCC r6:GTTSDGTX
#067 Lv07 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=848p(384c)+9o 463ms
  r0:DSGDGGCC r1:TTSDSGST r2:CDXTXCXG r3:SCSCTSDD r4:XXSCTTGT r5:XCDGXXCC r6:GTTSDGTX
#068 Lv07 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=921p(384c)+9o 496ms
  r0:CSCDGGCC r1:SXSDSGST r2:DSSTXCXG r3:CDTCTSDD r4:SCGCTTGT r5:XCDGXXCC r6:GTTSDGTX
#069 Lv07 T08 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=821p(384c)+9o 441ms
  r0:CCGDTGCC r1:SXCDSGST r2:DSGXSCXG r3:CDTCGSDD r4:SCGCSTGT r5:XCDGXXCC r6:GTTSDGTX
#070 Lv07 T09 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=838p(384c)+9o 476ms
  r0:CCGDXGCC r1:SXCDTGST r2:DSGXXCXG r3:CDTCSGDD r4:SCGCTTGT r5:XCDGXXCC r6:GTTSDGTX
#071 Lv07 T10 [combat] reply={"m":1} -> move 1 | tok=848p(384c)+5o 502ms
  r0:CCGXXGCC r1:SXCDXXST r2:DSGDTDSG r3:CDTCSCDD r4:SCGCTTGT r5:XCDGXXCC r6:GTTSDGTX
```

</details>
