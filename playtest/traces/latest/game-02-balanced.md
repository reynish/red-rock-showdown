# Game 02 · DEPUTY (Balanced) — DEFEAT @ LV 5

- **Agent:** `DEPUTY` (Balanced persona)
- **Model:** `deepseek-flash` (stateless single-turn)
- **Outcome:** **DEFEAT @ LV 5** (`defeat`, Level `5/15`, Stage `1`)
- **Final Hero:** LV `5` | HP `0/180` | SHD `0` | ATK `28` | Mult `1.45x`
- **Final Powers (1/3):** `[0] SNAP SHOT` (T1 gold, 6g)
- **Bounties Picked (4):** `iron_sights`, `bandolier_charge`, `bandolier_charge`, `bandolier_charge`
- **Combat Telemetry:** `46` swaps | `9` extra turns | `619` dmg dealt | `297` dmg taken
- **LLM Usage & Timing:** `50` decisions (`0` fallbacks) | Prompt `41,232` tok (Cached `19,328` tok, `46.9%`) | Completion `366` tok | Total `41,598` tok | `23.14s`

## Turn-by-Turn Decision Trace

| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |
|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|
| 1 | 1 | `combat` | 180/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 68/68hp | `move 7` — (5,3-5,4) 3G+3S +3gold | Cast SNAP SHOT; Dealt 30 dmg; Took 15 dmg |
| 2 | 1 | `combat` | 165/180hp 18atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 38/68hp | `move 2` — (3,2-3,3) 4S +TURN | Cast SNAP SHOT; Dealt 30 dmg; +1 EXTRA TURN |
| 3 | 1 | `combat` | 165/180hp 18atk · [0]SNAP SHOT(T1 2/6) | [0]*DUST DRIFTER 8/68hp | `tmove 0 5` — (3,1-4,1) 3X ~18dmg | Dealt 8 dmg; KO'd DUST DRIFTER; Cleared Lv 1 -> bounty_draft |
| 4 | 1 | `bounty_draft` | 165/180hp 18atk · [0]SNAP SHOT(T1 2/6) | (wave cleared) | `pick 1` — Picked bounty IRON SIGHTS | Picked bounty IRON SIGHTS; Started Lv 2 (HP 165->180) |
| 5 | 2 | `combat` | 180/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 87/87hp | `move 6` — (2,3-3,3) 3G+3S +3gold | Took 40 dmg |
| 6 | 2 | `combat` | 140/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 87/87hp | `move 0` — (0,5-1,5) 3T | (0,5-1,5) 3T |
| 7 | 2 | `combat` | 140/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 87/87hp | `tmove 0 4` — (2,2-2,3) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 36 dmg; Took 11 dmg |
| 8 | 2 | `combat` | 129/180hp 22atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 51/87hp | `move 5` — (2,3-2,4) 3S | (2,3-2,4) 3S |
| 9 | 2 | `combat` | 129/180hp 22atk · [0]SNAP SHOT(T1 3/6) | [0]*CATTLE RUSTLER 51/87hp | `move 2` — (1,3-2,3) 3X ~22dmg | Cast SNAP SHOT; Dealt 51 dmg; KO'd CATTLE RUSTLER; Cleared Lv 2 -> bounty_draft |
| 10 | 2 | `bounty_draft` | 129/180hp 22atk · [0]SNAP SHOT(T1 0/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 3 (HP 129->174) |
| 11 | 3 | `combat` | 174/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 77/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 9` — (4,2-4,3) 5X ~46dmg +TURN | Dealt 46 dmg; +1 EXTRA TURN |
| 12 | 3 | `combat` | 174/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 31/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 7` — (4,4-4,5) 5C +TURN | Dealt 29 dmg; +1 EXTRA TURN |
| 13 | 3 | `combat` | 174/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [0]*DUST DRIFTER 2/77hp · [1]DUST DRIFTER 77/77hp | `tmove 0 6` — (3,5-4,5) 3X ~24dmg | Dealt 2 dmg; KO'd DUST DRIFTER |
| 14 | 3 | `combat` | 174/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 77/77hp | `move 8` — (4,4-5,4) 3G+4T +TURN +3gold | +1 EXTRA TURN |
| 15 | 3 | `combat` | 174/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 77/77hp | `move 7` — (5,2-6,2) 3D | Took 27 dmg |
| 16 | 3 | `combat` | 147/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 77/77hp | `move 12` — (5,3-5,4) 3D+3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 75 dmg |
| 17 | 3 | `combat` | 147/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 2/77hp | `tmove 1 0` — (1,1-1,2) 3T | (1,1-1,2) 3T |
| 18 | 3 | `combat` | 147/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 2/77hp | `tmove 1 0` — (0,3-1,3) 3S | (0,3-1,3) 3S |
| 19 | 3 | `combat` | 147/180hp 24atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 2/77hp | `tmove 1 2` — (1,3-1,4) 3G +3gold | (1,3-1,4) 3G +3gold |
| 20 | 3 | `combat` | 147/180hp 24atk · [0]SNAP SHOT(T1 3/6) | [1]*DUST DRIFTER 2/77hp | `move 1` — (2,2-3,2) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 2 dmg; KO'd DUST DRIFTER; Cleared Lv 3 -> bounty_draft |
| 21 | 3 | `bounty_draft` | 147/180hp 24atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 4 (HP 147->180) |
| 22 | 4 | `combat` | 180/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 2` — (1,6-1,7) 3S | Took 12 dmg |
| 23 | 4 | `combat` | 168/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `move 7` — (4,3-5,3) 3S | Took 12 dmg |
| 24 | 4 | `combat` | 156/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 98/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 5` — (3,3-3,4) 3X ~26dmg | Dealt 26 dmg |
| 25 | 4 | `combat` | 156/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 72/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 5` — (6,2-6,3) 3X ~26dmg | Dealt 26 dmg |
| 26 | 4 | `combat` | 156/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 46/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (3,5-4,5) 3C | (3,5-4,5) 3C |
| 27 | 4 | `combat` | 156/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 46/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 5` — (2,4-2,5) 3X ~26dmg | Dealt 26 dmg |
| 28 | 4 | `combat` | 156/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 20/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 0` — (0,2-1,2) 3C | (0,2-1,2) 3C |
| 29 | 4 | `combat` | 156/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [0]*CATTLE RUSTLER 20/98hp · [1]DUST DRIFTER 81/81hp | `tmove 0 1` — (0,6-1,6) 3X ~26dmg | Dealt 20 dmg; KO'd CATTLE RUSTLER |
| 30 | 4 | `combat` | 156/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `move 6` — (4,2-4,3) 3S | (4,2-4,3) 3S |
| 31 | 4 | `combat` | 156/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 81/81hp | `tmove 1 4` — (3,2-3,3) 3X ~26dmg | Dealt 26 dmg |
| 32 | 4 | `combat` | 156/180hp 26atk · [0]SNAP SHOT(T1 0/6) | [1]*DUST DRIFTER 55/81hp | `move 7` — (3,4-3,5) 3S | +1 EXTRA TURN |
| 33 | 4 | `combat` | 156/180hp 26atk · [0]SNAP SHOT(T1 4/6) | [1]*DUST DRIFTER 55/81hp | `tmove 1 0` — (2,5-2,6) 3G FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 55 dmg; KO'd DUST DRIFTER; Cleared Lv 4 -> bounty_draft |
| 34 | 4 | `bounty_draft` | 156/180hp 26atk · [0]SNAP SHOT(T1 1/6) | (wave cleared) | `pick 1` — Picked bounty BANDOLIER CHARGE | Picked bounty BANDOLIER CHARGE; Started Lv 5 (HP 156->180) |
| 35 | 5 | `combat` | 180/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `move 5` — (2,3-2,4) 5C +TURN | +1 EXTRA TURN |
| 36 | 5 | `combat` | 180/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]*SALOON BRAWLER 141/141hp · [1]CATTLE RUSTLER 103/103hp | `tmove 1 3` — [target 1] (3,1-4,1) 3X ~28dmg | Targeted [1] CATTLE RUSTLER; Dealt 28 dmg; Took 14 dmg |
| 37 | 5 | `combat` | 166/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 75/103hp | `tmove 1 1` — (1,4-1,5) 3S | Took 17 dmg |
| 38 | 5 | `combat` | 149/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 75/103hp | `tmove 1 1` — (2,6-3,6) 3T | (2,6-3,6) 3T |
| 39 | 5 | `combat` | 149/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 75/103hp | `tmove 1 2` — (2,3-2,4) 3X ~28dmg | Dealt 28 dmg; Took 14 dmg |
| 40 | 5 | `combat` | 135/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 47/103hp | `tmove 1 7` — (4,6-4,7) 3D | (4,6-4,7) 3D |
| 41 | 5 | `combat` | 135/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 47/103hp | `tmove 1 0` — (1,4-2,4) 3D | Took 14 dmg |
| 42 | 5 | `combat` | 121/180hp 28atk · [0]SNAP SHOT(T1 0/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 47/103hp | `tmove 1 2` — (2,3-2,4) 3X ~28dmg | Dealt 28 dmg |
| 43 | 5 | `combat` | 121/180hp 28atk · [0]SNAP SHOT(T1 3/6) | [0]SALOON BRAWLER 141/141hp · [1]*CATTLE RUSTLER 19/103hp | `tmove 1 7` — (5,6-6,6) 4G +TURN FIRE:SNAP_SHOT | Cast SNAP SHOT; Dealt 19 dmg; KO'd CATTLE RUSTLER; +1 EXTRA TURN |
| 44 | 5 | `combat` | 121/180hp 28atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 141/141hp | `tmove 0 4` — (2,1-2,2) 3X ~28dmg | Dealt 28 dmg |
| 45 | 5 | `combat` | 121/180hp 28atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 113/141hp | `move 3` — (2,6-2,7) 3D | (2,6-2,7) 3D |
| 46 | 5 | `combat` | 121/180hp 28atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 113/141hp | `move 1` — (0,1-1,1) 4S +TURN | +1 EXTRA TURN |
| 47 | 5 | `combat` | 121/180hp 28atk · [0]SNAP SHOT(T1 1/6) | [0]*SALOON BRAWLER 113/141hp | `tmove 0 3` — (1,1-2,1) 3D+3T | Took 18 dmg |
| 48 | 5 | `combat` | 103/180hp 28atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 113/141hp | `move 7` — (4,5-4,6) 5C +TURN | +1 EXTRA TURN |
| 49 | 5 | `combat` | 103/180hp 28atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 113/141hp | `tmove 0 0` — (1,6-2,6) 3C | (1,6-2,6) 3C |
| 50 | 5 | `combat` | 103/180hp 28atk · [0]SNAP SHOT(T1 4/6) | [0]*SALOON BRAWLER 113/141hp | `tmove 0 0` — (2,3-2,4) 3T | Took 103 dmg; Defeated on Lv 5 |

<details>
<summary>Board States & Raw JSON Replies by Turn (50 steps)</summary>

```text
#001 Lv01 T01 [combat] reply={"m":7} -> move 7 | tok=822p(384c)+5o 579ms
  r0:CTTCGGTG r1:XDSDGTDS r2:GDCTCSDX r3:STTGXTTD r4:DDSGXXGS r5:SDXSGSSC r6:DGGXCSGC
#002 Lv01 T02 [combat] reply={"m":2} -> move 2 | tok=805p(384c)+5o 484ms
  r0:CTXGDGCG r1:XSSDTSTS r2:GXSDCSDX r3:SGGSGTDD r4:DTSXCSTS r5:SDTDXTGC r6:DGGTCSGC
#003 Lv01 T03 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=890p(384c)+9o 486ms
  r0:CDXDDXCG r1:XTCGDSTS r2:GSDDTSDX r3:SXXDCTDD r4:DTXXCSTS r5:SDTDXTGC r6:DGGTCSGC
#004 Lv01 T03 [bounty_draft] reply={"p":1} -> pick 1 | tok=656p(384c)+5o 415ms
#005 Lv02 T01 [combat] reply={"m":6} -> move 6 | tok=845p(384c)+5o 405ms
  r0:SXTXTGXC r1:TCDTTCTT r2:CGGSXXDS r3:XSDGGTSC r4:DXDSGDGG r5:CCGSXCDT r6:XGTTGCGG
#006 Lv02 T02 [combat] reply={"m":0} -> move 0 | tok=739p(384c)+5o 451ms
  r0:SCDSSTXC r1:GGCDSGTT r2:SDTGDCDS r3:TXTGTXSC r4:DSDDTDGG r5:CCXCXCDT r6:XGTDXCGG
#007 Lv02 T03 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=792p(384c)+9o 430ms
  r0:DDXSSDSG r1:SCDDSGXC r2:GGCGDCDS r3:SDTGTXSC r4:TXTDTDGG r5:DSDXXCDT r6:XGTDXCGG
#008 Lv02 T04 [combat] reply={"m":5} -> move 5 | tok=813p(384c)+5o 478ms
  r0:TGXXSDSG r1:XSGGSGXC r2:SGDSDCDS r3:SDTGTXSC r4:TXTDTDGG r5:DSDXXCDT r6:XGTDXCGG
#009 Lv02 T05 [combat] reply={"m":2} -> move 2 | tok=838p(384c)+5o 489ms
  r0:TGGSSDSG r1:XGXSXGXC r2:SSXXSCDS r3:SDTGCXSC r4:TXTDCDGG r5:DSDXXCDT r6:XGTDXCGG
#010 Lv02 T05 [bounty_draft] reply={"p":1} -> pick 1 | tok=663p(384c)+5o 519ms
#011 Lv03 T01 [combat] reply={"t":0,"m":9} -> tmove 0 9 | tok=942p(512c)+9o 476ms
  r0:DDXXCSCG r1:DCCTXGST r2:SCXCXCXD r3:DTXGDCTG r4:XXTXCGXX r5:SGDGTCCD r6:STXDDCST
#012 Lv03 T02 [combat] reply={"t":0,"m":7} -> tmove 0 7 | tok=872p(384c)+9o 435ms
  r0:SSTXCSCG r1:XXCTXGST r2:DCTCXCXD r3:SCXGDCTG r4:DTCTCGXX r5:SGDGTCCD r6:STXDDCST
#013 Lv03 T03 [combat] reply={"t":0,"m":6} -> tmove 0 6 | tok=877p(384c)+9o 479ms
  r0:SSTXGTSG r1:XXCTCGCT r2:DCTCXGSD r3:SCXGDXTG r4:DTCTGSXX r5:SGDGTSCD r6:STXDDGST
#014 Lv03 T04 [combat] reply={"m":8} -> move 8 | tok=852p(384c)+5o 379ms
  r0:SSTXGTCS r1:XXCTCDSG r2:DCTCXTCT r3:SCXGDCGD r4:DTCTGTTG r5:SGDGTGCD r6:STXDDGST
#015 Lv03 T05 [combat] reply={"m":7} -> move 7 | tok=823p(384c)+5o 400ms
  r0:SSTXSXCS r1:XXCDDTCG r2:DCTXGTST r3:SCXTCDCD r4:DTCCXTGG r5:SGDGDCCD r6:STXDDGST
#016 Lv03 T06 [combat] reply={"m":12} -> move 12 | tok=932p(384c)+5o 491ms
  r0:SDTCTGDS r1:CDDTDXCG r2:DXCTGTCT r3:SDGCSTSD r4:DXTGDDCG r5:SGCDGTGD r6:STXGDGST
#017 Lv03 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=807p(384c)+9o 390ms
  r0:STXXGGDS r1:CCTXSXCG r2:XTCSGTCT r3:SCGSCTSD r4:DXTGDDCG r5:SGCCGTGD r6:STXCSGST
#018 Lv03 T08 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=824p(384c)+9o 438ms
  r0:STXGSSDS r1:CDCSXXCG r2:XGCCGTCT r3:SCGXCTSD r4:DXTGDDCG r5:SGCCGTGD r6:STXCSGST
#019 Lv03 T09 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=826p(384c)+9o 470ms
  r0:STXCGSDS r1:CDCGXXGG r2:XGCCGTCT r3:SCGXCTSD r4:DXTGDDCG r5:SGCCGTGD r6:STXCSGST
#020 Lv03 T10 [combat] reply={"m":1} -> move 1 | tok=803p(384c)+5o 369ms
  r0:STXSTSDS r1:CDXDCXGG r2:XGCGGTCT r3:SCGXCTSD r4:DXTGDDCG r5:SGCCGTGD r6:STXCSGST
#021 Lv03 T10 [bounty_draft] reply={"p":1} -> pick 1 | tok=663p(384c)+5o 408ms
#022 Lv04 T01 [combat] reply={"t":0,"m":2} -> tmove 0 2 | tok=905p(384c)+9o 403ms
  r0:GSDGTDGD r1:TCTTSSXS r2:XDTXSCGD r3:DGGTCXXG r4:DXDSCDTG r5:TSSGGSGD r6:XGGXDSSX
#023 Lv04 T02 [combat] reply={"m":7} -> move 7 | tok=904p(384c)+5o 509ms
  r0:GSGTSXXG r1:TCDGGDGD r2:XDTXSCGD r3:DGGTCXXG r4:DXDSCDTG r5:TSSGGSGD r6:XGGXDSSX
#024 Lv04 T03 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=945p(384c)+9o 393ms
  r0:GSDSDTSG r1:TSGTGDGD r2:XCDGSCGD r3:DDTXCXXG r4:DGGTCDTG r5:TXDGGSGD r6:XGGXDSSX
#025 Lv04 T04 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=798p(384c)+9o 401ms
  r0:GCCSTDGS r1:TSDSXXSG r2:XSGTGTCD r3:DCDGSCDG r4:DDTCCDGT r5:TGGTGSSD r6:XXDXDSSX
#026 Lv04 T05 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=711p(384c)+9o 381ms
  r0:XTDSTDGS r1:GCSSXXSG r2:GCCTGTCD r3:TSDGSCDG r4:XSGCCDGT r5:DCTTGSSD r6:TGGDDSSX
#027 Lv04 T06 [combat] reply={"t":0,"m":5} -> tmove 0 5 | tok=884p(384c)+9o 398ms
  r0:XTCTSTSS r1:GCDTCXGG r2:GCSSXDSD r3:TSCSTXCG r4:XSDTXTDT r5:DCTTGDGD r6:TGGDDSSX
#028 Lv04 T07 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=821p(384c)+9o 493ms
  r0:XSCTXSXS r1:GDDTCTGG r2:GTCSDGSD r3:TTCSTGCG r4:XCDTXSDT r5:DCTTGDGD r6:TGGDDSSX
#029 Lv04 T08 [combat] reply={"t":0,"m":1} -> tmove 0 1 | tok=957p(384c)+9o 404ms
  r0:XSDTXXGS r1:GDTTCSXS r2:GTTSDTGG r3:TTDSTGSD r4:XCDTXGCG r5:DCTTGSGT r6:TGGDDSSX
#030 Lv04 T09 [combat] reply={"m":6} -> move 6 | tok=871p(384c)+5o 479ms
  r0:XSDTCTTS r1:GDXTCSGS r2:GTXSDTGG r3:TDCSTGSD r4:XCSTXGCG r5:DCTTGSGT r6:TGGDDSSX
#031 Lv04 T10 [combat] reply={"t":1,"m":4} -> tmove 1 4 | tok=866p(384c)+9o 417ms
  r0:XSDGSCDC r1:GDXSCDTS r2:GTXSCTGS r3:TDCXDSSD r4:XCTGXGCG r5:DCTXGSGT r6:TGGDDSSX
#032 Lv04 T11 [combat] reply={"m":7} -> move 7 | tok=956p(384c)+5o 488ms
  r0:XSGGSCDC r1:GGXDSDTS r2:GDXGTTGS r3:TTSSGSSD r4:XCTGXGCG r5:DCTXGSGT r6:TGGDDSSX
#033 Lv04 T12 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=878p(384c)+9o 397ms
  r0:XDTXTCDC r1:XSGCSDTS r2:GDXDSTGS r3:TTXGTGSD r4:XCTGXGCG r5:DCTXGSGT r6:TGGDDSSX
#034 Lv04 T12 [bounty_draft] reply={"p":1} -> pick 1 | tok=663p(384c)+5o 391ms
#035 Lv05 T01 [combat] reply={"m":5} -> move 5 | tok=857p(384c)+5o 401ms
  r0:DXCCXXTS r1:GXSCGSTS r2:DCCSCDGD r3:CGGTCDTX r4:XXSGDTSD r5:TCDSCXXG r6:GGTTSDGD
#036 Lv05 T02 [combat] reply={"t":1,"m":3} -> tmove 1 3 | tok=823p(384c)+9o 399ms
  r0:DCGDXXTS r1:GXCXGSTS r2:DXSGSDGD r3:CGGTCDTX r4:XXSGDTSD r5:TCDSCXXG r6:GGTTSDGD
#037 Lv05 T03 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=796p(384c)+9o 502ms
  r0:DTGXSCTS r1:GGCDGSTS r2:DXSGSDGD r3:CCGTCDTX r4:XGSGDTSD r5:TCDSCXXG r6:GGTTSDGD
#038 Lv05 T04 [combat] reply={"t":1,"m":1} -> tmove 1 1 | tok=768p(384c)+9o 497ms
  r0:DTGXXSTS r1:GGCDDGTS r2:DXSGXSGD r3:CCGTCCTX r4:XGSGTGSD r5:TCDSCXXG r6:GGTTSDGD
#039 Lv05 T05 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=772p(384c)+9o 500ms
  r0:DTGCXGDC r1:GGCXDGXS r2:DXSSXSDD r3:CCTXCCGX r4:XGSDTGSD r5:TCDSCXXG r6:GGTTSDGD
#040 Lv05 T06 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=823p(384c)+9o 485ms
  r0:DTGXDGDX r1:GGCSXTCS r2:DXSGDGDD r3:CCTTDSDX r4:XGSDTSSD r5:TCDSCXXG r6:GGTTSDGD
#041 Lv05 T07 [combat] reply={"t":1,"m":0} -> tmove 1 0 | tok=791p(384c)+9o 428ms
  r0:CXSSDGSX r1:DTTXDTTS r2:XXCSXGTD r3:CCSGDSXX r4:XGSDDSCS r5:TCDSCXXG r6:GGTTSDGD
#042 Lv05 T08 [combat] reply={"t":1,"m":2} -> tmove 1 2 | tok=827p(384c)+9o 456ms
  r0:CXTCXGGX r1:DTTDXCSS r2:XXCXCGTD r3:CCSSGTTX r4:XGSDDSXS r5:TCDSCSCG r6:GGTTSDGD
#043 Lv05 T09 [combat] reply={"t":1,"m":7} -> tmove 1 7 | tok=840p(384c)+9o 432ms
  r0:CDTDGGDD r1:SCDDXCGX r2:CXTXCDTD r3:DTCSDGTX r4:XXGCXTXS r5:XGCDGGCG r6:TCDTCDGD
#044 Lv05 T10 [combat] reply={"t":0,"m":4} -> tmove 0 4 | tok=814p(384c)+9o 466ms
  r0:CDTDSCST r1:SCDDGGDD r2:CXTXXCGX r3:DTCSCDTD r4:XXGCDGTX r5:XGCDXTXS r6:TCDTCDCD
#045 Lv05 T11 [combat] reply={"m":3} -> move 3 | tok=819p(384c)+5o 482ms
  r0:CDSSXDCT r1:SCTDXCSD r2:CTDDSCDX r3:DTCSCDTD r4:XXGCDGTX r5:XGCDXTXS r6:TCDTCDCD
#046 Lv05 T12 [combat] reply={"m":1} -> move 1 | tok=837p(384c)+5o 413ms
  r0:SDSSXDCS r1:TSTDXCSG r2:GTDDSCXC r3:DTCSCDTT r4:XXGCDGTX r5:XGCDXTXS r6:TCDTCDCD
#047 Lv05 T13 [combat] reply={"t":0,"m":3} -> tmove 0 3 | tok=825p(384c)+9o 500ms
  r0:CGGTXDCS r1:TDTDXCSG r2:GTDDSCXC r3:DTCSCDTT r4:XXGCDGTX r5:XGCDXTXS r6:TCDTCDCD
#048 Lv05 T14 [combat] reply={"m":7} -> move 7 | tok=873p(384c)+5o 411ms
  r0:SDXCSGTS r1:TGCTXDCG r2:DGXDXCSC r3:DTCSSCDT r4:XXGCCDCX r5:XGCDDGSS r6:TCDTCDCD
#049 Lv05 T15 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=779p(384c)+9o 595ms
  r0:SDXTGDTS r1:TGCCSDCG r2:DGXTXCSC r3:DTCDXGDT r4:XXGSSDDX r5:XGCDDGSS r6:TCDTCDCD
#050 Lv05 T16 [combat] reply={"t":0,"m":0} -> tmove 0 0 | tok=745p(384c)+9o 487ms
  r0:SDXTGXDG r1:TGCCSSGX r2:DGXTXTTS r3:DTCDXCST r4:XXGSSTDX r5:XGCDDGSS r6:TCDTCDCD
```

</details>
