# Game 07 · GUNSLINGER (DPS) — DEFEAT @ LV 7

- **Agent:** `GUNSLINGER` (DPS persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 7** (`defeat`, Level `7/15`, Stage `2`)
- **Final Hero:** LV `7` | HP `0/180` | SHD `0` | ATK `34` | Mult `1.25x`
- **Final Powers (2/3):** `[0] SNAP SHOT` (T1 gold, 6g) · `[1] SAWED-OFF` (T1 tonic, 7g)
- **Bounties Picked (5):** `iron_sights`, `iron_sights`, `iron_sights`, `hollow_points`, `iron_sights`
- **Combat Telemetry:** `59` swaps | `14` extra turns | `1018` dmg dealt | `320` dmg taken
- **LLM Usage & Timing:** `65` decisions (`0` fallbacks) | Prompt `56,392` tok (Cached `25,216` tok, `44.7%`) | Completion `469` tok | Total `56,861` tok | `32.34s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 2` — (3,1-4,1) 3X ~18dmg | Dealt 40 dmg; Took 10 dmg |
| 2 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 28/68hp | `move 5` — (3,4-4,4) 4T +TURN | +1 EXTRA TURN |
| 3 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 28/68hp | `tmove 0 1` — (1,7-2,7) 3S | (1,7-2,7) 3S |
| 4 | 1 | `combat` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 28/68hp | `move 4` — (2,2-2,3) 5X ~34dmg +TURN | Dealt 28 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 5 | 1 | `bounty_draft` | 170/180hp 18atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 2 (HP 170->180) |
| 6 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 2` — (0,2-1,2) 4X ~32dmg +TURN | Dealt 32 dmg; +1 EXTRA TURN |
| 7 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 55/87hp | `tmove 0 10` — (4,7-5,7) 3X ~22dmg | Dealt 22 dmg; Took 11 dmg |
| 8 | 2 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 33/87hp | `move 9` — (4,4-5,4) 3S | (4,4-5,4) 3S |
| 9 | 2 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 33/87hp | `tmove 0 0` — (0,1-1,1) 3X ~22dmg | Dealt 22 dmg |
| 10 | 2 | `combat` | 169/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 11/87hp | `move 6` — (5,4-5,5) 3G +3gold | Took 11 dmg |
| 11 | 2 | `combat` | 158/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 11/87hp | `tmove 0 1` — (1,3-2,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 11 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 12 | 2 | `bounty_draft` | 158/180hp 22atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 3 (HP 158->180) |
| 13 | 3 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `move 0` — (0,4-1,4) 3X ~26dmg | Dealt 26 dmg |
| 14 | 3 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 51/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 10` — (5,4-5,5) 3X ~26dmg+3T | Dealt 26 dmg |
| 15 | 3 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 25/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 1` — (2,5-3,5) 3S | Took 11 dmg |
| 16 | 3 | `combat` | 169/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 25/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 6` — (4,2-5,2) 3S | Took 55 dmg |
| 17 | 3 | `combat` | 114/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 25/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 6` — (3,4-3,5) 4G +TURN +4gold | +1 EXTRA TURN |
| 18 | 3 | `combat` | 114/180hp 26atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 25/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 4` — (2,6-2,7) 3D+3T | (2,6-2,7) 3D+3T |
| 19 | 3 | `combat` | 114/180hp 26atk · [0]SNAP SHOT(T1 4/6) | [0]*DUST DRIFTER 25/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 2` — (2,2-2,3) 4X ~38dmg +TURN | Dealt 25 dmg; KO'd DUST DRIFTER; +1 EXTRA TURN |
| 20 | 3 | `combat` | 114/180hp 26atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 77/77hp | `move 3` — (3,2-4,2) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 43 dmg; Took 11 dmg |
| 21 | 3 | `combat` | 103/180hp 26atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 34/77hp | `tmove 1 5` — (3,3-3,4) 3D+3C | Dealt 34 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 22 | 3 | `bounty_draft` | 103/180hp 26atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 2` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 4 (HP 103->139) |
| 23 | 4 | `combat` | 139/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `move 6` — (4,6-4,7) 4X ~44dmg +TURN | Dealt 44 dmg; +1 EXTRA TURN |
| 24 | 4 | `combat` | 139/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 54/98hp · [1]DUST DRIFTER 81/81hp | `move 11` — (5,5-5,6) 4G +TURN +4gold | +1 EXTRA TURN |
| 25 | 4 | `combat` | 139/180hp 30atk · [0]SNAP SHOT(T1 4/6) | [0]*CATTLE RUSTLER 54/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,2-0,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 50 dmg |
| 26 | 4 | `combat` | 139/180hp 30atk · [0]SNAP SHOT(T1 1/6) | [0]*CATTLE RUSTLER 4/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,7-1,7) 3X ~30dmg | Dealt 4 dmg; KO'd CATTLE RUSTLER |
| 27 | 4 | `combat` | 139/180hp 30atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 81/81hp | `move 1` — (1,0-1,1) 4C +TURN | +1 EXTRA TURN |
| 28 | 4 | `combat` | 139/180hp 30atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 0` — (2,0-3,0) 3T | (2,0-3,0) 3T |
| 29 | 4 | `combat` | 139/180hp 30atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 81/81hp | `move 0` — (2,4-2,5) 3X ~30dmg | Dealt 30 dmg |
| 30 | 4 | `combat` | 139/180hp 30atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 51/81hp | `tmove 1 4` — (3,0-4,0) 3S | (3,0-4,0) 3S |
| 31 | 4 | `combat` | 139/180hp 30atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 51/81hp | `tmove 1 3` — (3,0-4,0) 3X ~30dmg | Dealt 30 dmg |
| 32 | 4 | `combat` | 139/180hp 30atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 21/81hp | `move 0` — (0,1-1,1) 3D | (0,1-1,1) 3D |
| 33 | 4 | `combat` | 139/180hp 30atk · [0]SNAP SHOT(T1 1/6) | [1]*DUST DRIFTER 21/81hp | `tmove 1 4` — (4,2-4,3) 3X ~30dmg | Dealt 21 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 34 | 4 | `bounty_draft` | 139/180hp 30atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 1` — Picked bounty HOLLOW POINTS | Picked bounty HOLLOW POINTS; Started Lv 5 (HP 139->139) |
| 35 | 5 | `combat` | 139/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 0` — (1,3-1,4) 3T+3C | Took 14 dmg |
| 36 | 5 | `combat` | 125/180hp 30atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 5` — (2,3-3,3) 4S +TURN | +1 EXTRA TURN |
| 37 | 5 | `combat` | 125/180hp 30atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 0` — (0,3-1,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 62 dmg |
| 38 | 5 | `combat` | 125/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 79/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 2` — (1,2-1,3) 3S | (1,2-1,3) 3S |
| 39 | 5 | `combat` | 125/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 79/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 6` — (5,0-6,0) 3X ~30dmg | Dealt 30 dmg; Took 17 dmg |
| 40 | 5 | `combat` | 108/180hp 30atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 49/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 2` — (2,5-3,5) 3X ~30dmg | Dealt 30 dmg |
| 41 | 5 | `combat` | 108/180hp 30atk · [0]SNAP SHOT(T1 3/6) | [0]*SALOON BRAWLER 19/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 0 1` — (0,3-0,4) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 19 dmg; KO'd SALOON BRAWLER; Took 25 dmg |
| 42 | 5 | `combat` | 83/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [1]*CATTLE RUSTLER 103/103hp | `move 0` — (0,7-1,7) 3T | Took 45 dmg |
| 43 | 5 | `combat` | 38/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [1]*CATTLE RUSTLER 103/103hp | `move 3` — (1,0-1,1) 3S+4C +TURN | +1 EXTRA TURN |
| 44 | 5 | `combat` | 38/180hp 30atk · [0]SNAP SHOT(T1 0/6) | [1]*CATTLE RUSTLER 103/103hp | `move 5` — (2,1-2,2) 4C +TURN | +1 EXTRA TURN |
| 45 | 5 | `combat` | 38/180hp 30atk · [0]SNAP SHOT(T1 3/6) | [1]*CATTLE RUSTLER 103/103hp | `move 3` — (2,0-2,1) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 62 dmg; +1 EXTRA TURN |
| 46 | 5 | `combat` | 38/180hp 30atk · [0]SNAP SHOT(T1 1/6) | [1]*CATTLE RUSTLER 41/103hp | `move 2` — (2,0-2,1) 4T +TURN | +1 EXTRA TURN |
| 47 | 5 | `combat` | 38/180hp 30atk · [0]SNAP SHOT(T1 1/6) | [1]*CATTLE RUSTLER 41/103hp | `tmove 1 0` — (0,3-0,4) 3S | (0,3-0,4) 3S |
| 48 | 5 | `combat` | 38/180hp 30atk · [0]SNAP SHOT(T1 1/6) | [1]*CATTLE RUSTLER 41/103hp | `move 0` — (0,5-0,6) 3X ~30dmg | Dealt 30 dmg |
| 49 | 5 | `combat` | 38/180hp 30atk · [0]SNAP SHOT(T1 1/6) | [1]*CATTLE RUSTLER 11/103hp | `move 0` — (0,5-1,5) 3T | (0,5-1,5) 3T |
| 50 | 5 | `combat` | 38/180hp 30atk · [0]SNAP SHOT(T1 1/6) | [1]*CATTLE RUSTLER 11/103hp | `tmove 1 7` — (3,4-4,4) 3X ~30dmg | Dealt 11 dmg; KO'd CATTLE RUSTLER; Cleared Lv 5 -> power_draft |
| 51 | 5 | `power_draft` | 38/180hp 30atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 1` — Drafted SAWED-OFF (T1 tonic) | Drafted SAWED-OFF (T1 tonic); Started Lv 6 (HP 38->74) |
| 52 | 6 | `combat` | 74/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]SAWED-OFF(T1 0/7) | [0]*DUST OUTLAW 113/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 3` — (1,2-1,3) 4D +TURN | Cast SNAP SHOT; Dealt 62 dmg; +1 EXTRA TURN |
| 53 | 6 | `combat` | 74/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]SAWED-OFF(T1 0/7) | [0]*DUST OUTLAW 51/113hp (0/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 8` — (5,1-5,2) 3X ~30dmg | Dealt 30 dmg |
| 54 | 6 | `combat` | 74/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]SAWED-OFF(T1 0/7) | [0]*DUST OUTLAW 21/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 0` — (1,0-2,0) 3S | (1,0-2,0) 3S |
| 55 | 6 | `combat` | 74/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]SAWED-OFF(T1 0/7) | [0]*DUST OUTLAW 21/113hp (3/9) · [1]DUST DRIFTER 90/90hp | `tmove 0 5` — (4,5-5,5) 3D | Dealt 21 dmg; KO'd DUST OUTLAW; Took 12 dmg |
| 56 | 6 | `combat` | 62/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]SAWED-OFF(T1 0/7) | [1]*DUST DRIFTER 90/90hp | `tmove 1 3` — (4,3-4,4) 3X ~30dmg | Dealt 30 dmg |
| 57 | 6 | `combat` | 62/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]SAWED-OFF(T1 0/7) | [1]*DUST DRIFTER 60/90hp | `tmove 1 3` — (3,6-3,7) 3D | (3,6-3,7) 3D |
| 58 | 6 | `combat` | 62/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]SAWED-OFF(T1 0/7) | [1]*DUST DRIFTER 60/90hp | `tmove 1 0` — (3,2-4,2) 3G +3gold | (3,2-4,2) 3G +3gold |
| 59 | 6 | `combat` | 62/180hp 30atk · [0]SNAP SHOT(T1 3/6), [1]SAWED-OFF(T1 0/7) | [1]*DUST DRIFTER 60/90hp | `tmove 1 0` — (2,2-2,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 60 dmg; KO'd DUST DRIFTER; Cleared Lv 6 -> bounty_draft |
| 60 | 6 | `bounty_draft` | 62/180hp 30atk · [0]SNAP SHOT(T1 0/6), [1]SAWED-OFF(T1 0/7) | (wave cleared) | `pick 0` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 7 (HP 62->98) |
| 61 | 7 | `combat` | 98/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]SAWED-OFF(T1 0/7) | [0]*RATTLER BANDIT 128/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 1` — (0,2-1,2) 4X ~49dmg +TURN | Dealt 49 dmg; +1 EXTRA TURN |
| 62 | 7 | `combat` | 98/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]SAWED-OFF(T1 0/7) | [0]*RATTLER BANDIT 79/128hp (0/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 1` — (0,7-1,7) 3X ~34dmg | Dealt 34 dmg |
| 63 | 7 | `combat` | 98/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]SAWED-OFF(T1 0/7) | [0]*RATTLER BANDIT 45/128hp (0/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 8` — (3,6-3,7) 3S | (3,6-3,7) 3S |
| 64 | 7 | `combat` | 98/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]SAWED-OFF(T1 0/7) | [0]*RATTLER BANDIT 45/128hp (3/8) · [1]DUST OUTLAW 118/118hp (3/9) | `tmove 0 10` — (4,1-5,1) 3T +3tonic | Enemy cast DUST OUTLAW: SIX-SHOOTER; Took 87 dmg |
| 65 | 7 | `combat` | 11/180hp 34atk · [0]SNAP SHOT(T1 0/6), [1]SAWED-OFF(T1 3/7) | [0]*RATTLER BANDIT 45/128hp (3/8) · [1]DUST OUTLAW 118/118hp (0/9) | `tmove 0 5` — (3,4-3,5) 3S | Enemy cast RATTLER BANDIT: VENOM SHOT; Took 11 dmg; Defeated on Lv 7 |

<details>
<summary>Board States & Raw JSON Replies by Turn (65 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":2} -> move 2 | tok=849p(512c)+5o 396ms
  r0:CGDXCTTX r1:DXDTDSTS r2:GGSCCXSG r3:XGXTSTCC r4:DXTXTSGT r5:SCCDSGTX r6:XSTSDSDG
#002 Lv01 T02 [combat] reply={"m":5} -> move 5 | tok=857p(384c)+5o 497ms
  r0:SGXGCTTX r1:CCTTDSTS r2:DCXCCXSG r3:GSTTSTCC r4:DDTXTSGT r5:SCCDSGTX r6:XSTSDSDG
#003 Lv01 T03 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=831p(384c)+9o 501ms
  r0:SGGXSCTX r1:CCXGCTTS r2:DCTTDSSG r3:GSXCCXCC r4:DDTXSSGT r5:SCCDSGTX r6:XSTSDSDG
#004 Lv01 T04 [combat] reply={"m":4} -> move 4 | tok=918p(384c)+5o 472ms
  r0:STTXDDXX r1:CCTXTDDX r2:DCXGSCDG r3:GSSXDTXC r4:DDXXSSGT r5:SCCDSGTX r6:XSTSDSDG
#005 Lv01 T04 [bounty_draft] reply={"p":0} -> pick 0 | tok=689p(384c)+5o 485ms
#006 Lv02 T01 [combat] reply={"m":2} -> move 2 | tok=983p(512c)+5o 486ms
  r0:DXXTSDCD r1:XXDXCGDS r2:XDTSTTXX r3:GDDXDDXX r4:XCGTSGTC r5:CXSSGCSX r6:DTGDDGXT
#007 Lv02 T02 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=900p(384c)+9o 426ms
  r0:GCXDSDCD r1:DXDTCGDS r2:XDTSTTXX r3:GDDXDDXX r4:XCGTSGTC r5:CXSSGCSX r6:DTGDDGXT
#008 Lv02 T03 [combat] reply={"m":9} -> move 9 | tok=877p(384c)+5o 482ms
  r0:CDCCXCCG r1:XGCDSDDS r2:GCXSCGXX r3:GDDXDDXD r4:XCGTSGTS r5:CXSSGCSC r6:DTGDDGXT
#009 Lv02 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=788p(384c)+9o 509ms
  r0:CXGGSDDG r1:XDXSXDDS r2:GGCDSGXX r3:GDXSCDXD r4:XCDXDGTS r5:CXGTGCSC r6:DTGDDGXT
#010 Lv02 T05 [combat] reply={"m":6} -> move 6 | tok=814p(384c)+5o 504ms
  r0:DSTGSDDG r1:TGDSXDDS r2:CDCDSGXX r3:GDXSCDXD r4:XCDXDGTS r5:CXGTGCSC r6:DTGDDGXT
#011 Lv02 T06 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=865p(384c)+9o 498ms
  r0:DSTXCXTG r1:TGDGCTDG r2:CDCSGGSS r3:GDXDCGXD r4:XCDSCCTS r5:CXGXDCSC r6:DTGTCGXT
#012 Lv02 T06 [bounty_draft] reply={"p":1} -> pick 1 | tok=683p(384c)+5o 461ms
#013 Lv03 T01 [combat] reply={"m":0} -> move 0 | tok=857p(384c)+5o 494ms
  r0:DTDGCXXD r1:CXCGXXCD r2:XCTDCTSS r3:DSSGDCXT r4:GXTSSXGD r5:XXTTXCDT r6:DDGXSCGG
#014 Lv03 T02 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=918p(384c)+9o 527ms
  r0:DTDGTSSD r1:CXCGCXCD r2:XCTDCCSS r3:DSSGDCXT r4:GXTSSXGD r5:XXTTXTDT r6:DDGXSXGG
#015 Lv03 T03 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=769p(384c)+9o 484ms
  r0:DTDDSTSD r1:CXDSXXCD r2:XCGGTTSS r3:DSTDCSXT r4:GXSGDXGD r5:XXTSSCDT r6:DDGXSCGG
#016 Lv03 T04 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=830p(384c)+9o 494ms
  r0:DTDDSCSC r1:CXDSXGSD r2:XCGGTTCD r3:DSTDCGTT r4:GXSGDTGD r5:XXTSSCDT r6:DDGXSCGG
#017 Lv03 T05 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=899p(384c)+9o 483ms
  r0:TCSXDCTG r1:CTGTGDTS r2:XCTGGSDT r3:DSDSTGSD r4:GXTDGCCD r5:XXTGDCGC r6:DDGXSXDT
#018 Lv03 T06 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=849p(384c)+9o 484ms
  r0:TCSXXCTG r1:CTGTCDTS r2:XCTGCSDT r3:DSDSGTSD r4:GXTDDCCD r5:XXTGDCGC r6:DDGXSXDT
#019 Lv03 T07 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=958p(384c)+9o 512ms
  r0:TXXCSCTX r1:CSXSXDCD r2:XCDXCSXX r3:DCXGGTSG r4:GXGDDCCS r5:XXDGDCGC r6:DDGXSXDT
#020 Lv03 T08 [combat] reply={"m":3} -> move 3 | tok=898p(384c)+5o 502ms
  r0:TXDCSCTX r1:CSXSXDCD r2:XCCDCSXX r3:DCSGGTSG r4:GXGDDCCS r5:XXDGDCGC r6:DDGXSXDT
#021 Lv03 T09 [combat] reply={"t":1,"m":5} -> tmove 1 5 | tok=943p(384c)+9o 486ms
  r0:TXSSXGTT r1:CSDCSCTX r2:XCXSSDCD r3:DCCDCTSG r4:GXSDDCCS r5:XXDGDCGC r6:DDGXSXDT
#022 Lv03 T09 [bounty_draft] reply={"p":2} -> pick 2 | tok=683p(384c)+5o 501ms
#023 Lv04 T01 [combat] reply={"m":6} -> move 6 | tok=962p(384c)+5o 506ms
  r0:TCGXTTGX r1:GSDGCSGS r2:GCTGTSXD r3:CGSXGGXX r4:DDGCCGSX r5:DDXTSCXD r6:CGDTTGDX
#024 Lv04 T02 [combat] reply={"m":11} -> move 11 | tok=988p(384c)+5o 490ms
  r0:TCGXTTSX r1:GSDGCSXS r2:GCTGTSTD r3:CGSXGGCX r4:DDGCCGGS r5:DDXTSCGD r6:CGDTTGDX
#025 Lv04 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=836p(384c)+9o 503ms
  r0:TCGXTTSX r1:GSDGCDXS r2:GCTGTXTD r3:CGSXGSCX r4:DDGCCTGS r5:DDXTSSCD r6:CGDTTSDX
#026 Lv04 T04 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=825p(384c)+9o 485ms
  r0:TCXSDDSX r1:GSDSTXXS r2:GCTXCXTD r3:CGSDTDCX r4:DDGXGTGS r5:DDXCCDCD r6:CGDTSXDX
#027 Lv04 T05 [combat] reply={"m":1} -> move 1 | tok=808p(384c)+5o 507ms
  r0:GCXSDTSG r1:CSDSTDSS r2:XCTXCXTD r3:TCSDTDCX r4:DDGXGTGS r5:DDXCCDCD r6:CGDTSXDX
#028 Lv04 T06 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=792p(384c)+9o 513ms
  r0:GCXSDTSG r1:SGDSTDSS r2:XTTXCXTD r3:TSSDTDCX r4:DDGXGTGS r5:DDXCCDCD r6:CGDTSXDX
#029 Lv04 T07 [combat] reply={"m":0} -> move 0 | tok=811p(384c)+5o 462ms
  r0:DTDSDTSG r1:GSCSTDSS r2:GCXXCXTD r3:SGDDTDCX r4:XSSXGTGS r5:DDGCCDCD r6:CGXTSXDX
#030 Lv04 T08 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=793p(384c)+9o 416ms
  r0:DTGXDSSD r1:GSDSDTTG r2:GCCSTDSS r3:SGDDTCTD r4:XSSXGDCX r5:DDGCCTGS r6:CGXTSXCX
#031 Lv04 T09 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=825p(384c)+9o 487ms
  r0:GSXXDSSD r1:XTGSDTTG r2:XSDSTDSS r3:DCCDTCTD r4:XGDXGDCX r5:DDGCCTGS r6:CGXTSXCX
#032 Lv04 T10 [combat] reply={"m":0} -> move 0 | tok=864p(384c)+5o 513ms
  r0:DTDGDSSD r1:GDSXDTTG r2:XCGSTDSS r3:GCXCTCTD r4:DGGXGDCX r5:DDGCCTGS r6:CGXTSXCX
#033 Lv04 T11 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=791p(384c)+9o 494ms
  r0:XGSGDSSD r1:GTCXDTTG r2:XCSSTDSS r3:GCDCTCTD r4:DGSXGDCX r5:DDXCCTGS r6:CGXTSXCX
#034 Lv04 T11 [bounty_draft] reply={"p":1} -> pick 1 | tok=688p(384c)+5o 485ms
#035 Lv05 T01 [combat] reply={"m":0} -> move 0 | tok=881p(384c)+5o 509ms
  r0:TGDTCGGC r1:CDGCTDDT r2:CSSTCXTG r3:DSDSXCTS r4:DGTTCCXG r5:GDXCGSDD r6:XDXDGCGS
#036 Lv05 T02 [combat] reply={"m":5} -> move 5 | tok=887p(384c)+5o 513ms
  r0:TGDSDCXC r1:CDGGTDDT r2:CSSGSGTG r3:DSDSDCTS r4:DGTTCCXG r5:GDXCGSDD r6:XDXDGCGS
#037 Lv05 T03 [combat] reply={"m":0} -> move 0 | tok=929p(384c)+5o 486ms
  r0:TTSGGTDC r1:CGDSXCXT r2:CDGGTGTG r3:DSDGDCTS r4:DGTTCCXG r5:GDXCGSDD r6:XDXDGCGS
#038 Lv05 T04 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=868p(384c)+9o 519ms
  r0:CCGTGTDC r1:TTSGXCXT r2:CGDSTGTG r3:CSGSDCTS r4:DGTTCCXG r5:GDXCGSDD r6:XDXDGCGS
#039 Lv05 T05 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=856p(384c)+9o 476ms
  r0:DXCSGTDC r1:GCSSXCXT r2:DGGDTGTG r3:XSDXDCTS r4:XGTGCCXG r5:GDXCGSDD r6:XDXDGCGS
#040 Lv05 T06 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=945p(384c)+9o 492ms
  r0:DGTGDDGC r1:GTSGCTDT r2:XXGDXGXG r3:DCCDXXTS r4:GGCGCTXG r5:DDTSGGDD r6:GDXDGSGS
#041 Lv05 T07 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=870p(384c)+9o 492ms
  r0:DGTTGGTC r1:GTSGSCXT r2:XXGGXCGG r3:DCCDCTDS r4:GGCGXGTG r5:DDTSCTXD r6:GDXDGSDS
#042 Lv05 T08 [combat] reply={"m":0} -> move 0 | tok=918p(384c)+5o 493ms
  r0:SCXCSTTC r1:CCSCSDXT r2:DDXSTTGG r3:DCCDCGDS r4:GGCGXCGG r5:DDTSCCXD r6:GDXDGSDS
#043 Lv05 T09 [combat] reply={"m":3} -> move 3 | tok=1010p(384c)+5o 512ms
  r0:DCXCSTXS r1:CSCSSDXC r2:SCTSTTGG r3:SCCDCGDS r4:GGCGXCGG r5:DDTSCCXD r6:GDXDGSDS
#044 Lv05 T10 [combat] reply={"m":5} -> move 5 | tok=1006p(384c)+5o 487ms
  r0:TGXCSTXS r1:GGCSSDXC r2:GCTSTTGG r3:DGCDCGDS r4:GGCGXCGG r5:DDTSCCXD r6:GDXDGSDS
#045 Lv05 T11 [combat] reply={"m":3} -> move 3 | tok=939p(384c)+5o 478ms
  r0:XTDCSTXS r1:TGCSSDXC r2:GTXSTTGG r3:DGCDCGDS r4:GGXGXCGG r5:DDTSCCXD r6:GDXDGSDS
#046 Lv05 T12 [combat] reply={"m":2} -> move 2 | tok=892p(384c)+5o 417ms
  r0:XSDCSTXS r1:TTCSSDXC r2:TSXSTTGG r3:DTCDCGDS r4:GTXGXCGG r5:DDTSCCXD r6:GDXDGSDS
#047 Lv05 T13 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=844p(384c)+9o 487ms
  r0:XGDCSTXS r1:TXCSSDXC r2:SDXSTTGG r3:DSCDCGDS r4:GSXGXCGG r5:DDTSCCXD r6:GDXDGSDS
#048 Lv05 T14 [combat] reply={"m":0} -> move 0 | tok=837p(384c)+5o 500ms
  r0:XGDTCXTC r1:TXCSSTXS r2:SDXCTDXC r3:DSCDCTGG r4:GSXGXCDS r5:DDTSCCXD r6:GDXDGSDS
#049 Lv05 T15 [combat] reply={"m":0} -> move 0 | tok=848p(384c)+5o 476ms
  r0:XGDTXTGG r1:TXCSSDSS r2:SDXCDTSC r3:DSCDCTGG r4:GSXGXCDS r5:DDTSCCXD r6:GDXDGSDS
#050 Lv05 T16 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=951p(384c)+9o 564ms
  r0:XGCTCDGT r1:TXDDXGSX r2:SDCTXTGG r3:DSXSSGSC r4:GSXGXSDS r5:DDTSCXXD r6:GDXDGSDS
#051 Lv05 T16 [power_draft] reply={"p":1} -> pick 1 | tok=721p(384c)+5o 450ms
#052 Lv06 T01 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=1072p(384c)+9o 510ms
  r0:CTGDDTTC r1:STDCGSXS r2:GSDDGGSD r3:SGGDTGSS r4:TXSGTTGD r5:CCXSGDXT r6:TXSGSXTT
#053 Lv06 T02 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=963p(384c)+9o 488ms
  r0:CDSSGCTC r1:STGSDTXS r2:GTCDGSSD r3:SSDTTGSS r4:TXSGTTGD r5:CCXSGDXT r6:TXSGSXTT
#054 Lv06 T03 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=836p(384c)+9o 393ms
  r0:CXGXGCXX r1:SGCDSCDC r2:GCTDSXTS r3:STGSGCXD r4:SGCSDTSD r5:CTSGTDXT r6:TDCGGXTT
#055 Lv06 T04 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=854p(384c)+9o 505ms
  r0:CXCSTCXX r1:TGCDSCDC r2:XCTCDXTS r3:CTGXGCXD r4:GGCDDTSD r5:CTSGTDXT r6:TDCGGXTT
#056 Lv06 T05 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=806p(384c)+9o 500ms
  r0:CCSGTTSX r1:TGCSSGGC r2:XCTDTCDC r3:CTGCSDTS r4:GGCXDXXD r5:CTSGGCSD r6:TDCGGXXT
#057 Lv06 T06 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=813p(384c)+9o 493ms
  r0:CCSGCSDX r1:TGCGCDXC r2:XCTDXTSC r3:CTGCTCDS r4:GGCDSDTD r5:CTSGGCSD r6:TDCGGXXT
#058 Lv06 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=770p(384c)+9o 481ms
  r0:CSSGCSDT r1:TXGGCDXG r2:XXTDXTSS r3:CTGCTCSX r4:GGCDSDTC r5:CTSGGCSC r6:TDCGGXXT
#059 Lv06 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=792p(384c)+9o 510ms
  r0:TGDGCSDT r1:CDSGCDXG r2:TTGDXTSS r3:XDTCTCSX r4:CSCDSDTC r5:CXSGGCSC r6:DXCGGXXT
#060 Lv06 T08 [bounty_draft] reply={"p":0} -> pick 0 | tok=709p(384c)+5o 490ms
#061 Lv07 T01 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=1048p(384c)+9o 508ms
  r0:SXDXXDTX r1:TXXGCDTG r2:STSCGSCX r3:XTXCDGSX r4:DSTTSTCS r5:GDDXSTGS r6:DGSDDXDT
#062 Lv07 T02 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=1007p(384c)+9o 492ms
  r0:SDXDXDTX r1:TXDGCDTG r2:STSCGSCX r3:XTXCDGSX r4:DSTTSTCS r5:GDDXSTGS r6:DGSDDXDT
#063 Lv07 T03 [combat] reply={"t":0,"m":8} -> tmove 0 8 | tok=968p(384c)+9o 532ms
  r0:SSDDXDTT r1:TDXDCDTG r2:SXDGGSCX r3:XTSCDGSG r4:DTXCSTCS r5:GSTTSTGS r6:DGSXDXDT
#064 Lv07 T04 [combat] reply={"t":0,"m":10} -> tmove 0 10 | tok=1009p(384c)+9o 461ms
  r0:SSDDXDTX r1:TDXDCDTD r2:SXDGGSXD r3:XTSCDGGT r4:DTXCSTCG r5:GSTTSTGX r6:DGSXDXDT
#065 Lv07 T05 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=902p(384c)+9o 523ms
  r0:DTCGSGTT r1:GSGCDXXS r2:SGTGCTSD r3:TCTDDSXT r4:DTCCSTCG r5:GSXCSTGX r6:DGSXDXDT
```

</details>
