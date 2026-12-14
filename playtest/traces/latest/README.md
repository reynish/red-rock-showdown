# Deadeye Duel — 15-Game Stateless Agent Playtest

- **Model:** `deepseek-flash` | **Prompting:** Stateless Single-Turn (`state -> move`, non-thinking JSON) | **Level Cap:** `15` | **Concurrency:** `5` | **Wall Time:** `309.60s`

## Aggregate Summary Metrics

| Metric | Value |
|:-------|------:|
| **Clears / Win Rate (Lv 15 cap)** | **0/15 (0.0%)** |
| **Outcome Breakdown** | 0 cleared · 15 defeated · 0 stopped (step cap 400) |
| **Level Reached (Avg / Median / Best)** | **10.53** / **10.0** / **15** |
| **Avg Swaps / Extra Turns per Game** | 113.9 swaps / 32.1 extra |
| **Avg Damage Dealt / Taken per Game** | 2154 dealt / 505 taken |
| **Total Decisions (Fallbacks)** | 1,852 (0 fallbacks) |
| **Total Tokens (Prompt + Completion)** | **1,400,399** (`1,385,159` prompt + `15,240` completion) |
| **Prompt KV-Cache Hit Rate** | **34.7%** (`480,000` / `1,385,159` prompt tok) |
| **Avg Tokens per Decision** | `747.9` prompt + `8.2` completion |

## 15-Game Trace Index

| Game | Outcome | Lv | Swaps (+Extra) | Dmg Dealt / Taken | Final Powers (3 Slots) | Tokens (Cache%) | Time |
|:-----|:--------|---:|---------------:|------------------:|:-----------------------|----------------:|-----:|
| [Game 01](./game-01.md) | **DEFEAT @ LV 10** | 10/15 | 112 (+30) | 1953 / 549 | SNAP SHOT (T1), DYNAMITE TOSS (T2) | 92,900 (34%) | 92.6s |
| [Game 02](./game-02.md) | **DEFEAT @ LV 10** | 10/15 | 101 (+30) | 1731 / 508 | SNAP SHOT (T1), DYNAMITE TOSS (T2) | 82,598 (34%) | 77.8s |
| [Game 03](./game-03.md) | **DEFEAT @ LV 10** | 10/15 | 144 (+42) | 1807 / 595 | SNAP SHOT (T1), DYNAMITE TOSS (T2) | 112,310 (35%) | 112.0s |
| [Game 04](./game-04.md) | **DEFEAT @ LV 15** | 15/15 | 171 (+40) | 4036 / 674 | SNAP SHOT (T1), DYNAMITE TOSS (T2), QUICK DRAW (T2) | 141,390 (34%) | 134.7s |
| [Game 05](./game-05.md) | **DEFEAT @ LV 11** | 11/15 | 112 (+35) | 2236 / 506 | SNAP SHOT (T1), QUICK DRAW (T2), DYNAMITE TOSS (T2) | 93,897 (34%) | 86.1s |
| [Game 06](./game-06.md) | **DEFEAT @ LV 8** | 8/15 | 81 (+21) | 1305 / 377 | SNAP SHOT (T1), BUCKSHOT (T2) | 65,275 (35%) | 66.7s |
| [Game 07](./game-07.md) | **DEFEAT @ LV 13** | 13/15 | 175 (+46) | 3005 / 727 | SNAP SHOT (T1), QUICK DRAW (T2), DYNAMITE TOSS (T2) | 141,463 (34%) | 137.5s |
| [Game 08](./game-08.md) | **DEFEAT @ LV 10** | 10/15 | 107 (+42) | 1877 / 499 | SNAP SHOT (T1), SPUR JAB (T1) | 88,242 (35%) | 84.7s |
| [Game 09](./game-09.md) | **DEFEAT @ LV 9** | 9/15 | 99 (+32) | 1688 / 388 | SNAP SHOT (T1), DYNAMITE TOSS (T2) | 79,546 (35%) | 77.2s |
| [Game 10](./game-10.md) | **DEFEAT @ LV 10** | 10/15 | 101 (+24) | 1877 / 432 | SNAP SHOT (T1), GATLING VOLLEY (T3) | 83,174 (35%) | 81.1s |
| [Game 11](./game-11.md) | **DEFEAT @ LV 9** | 9/15 | 84 (+19) | 1700 / 376 | SNAP SHOT (T1), FIRECRACKER (T1) | 67,622 (36%) | 66.4s |
| [Game 12](./game-12.md) | **DEFEAT @ LV 12** | 12/15 | 131 (+36) | 2798 / 549 | SNAP SHOT (T1), SPUR JAB (T1), BUCKSHOT (T2) | 109,126 (34%) | 103.8s |
| [Game 13](./game-13.md) | **DEFEAT @ LV 10** | 10/15 | 82 (+25) | 1877 / 421 | SNAP SHOT (T1), QUICK DRAW (T2) | 70,196 (35%) | 67.2s |
| [Game 14](./game-14.md) | **DEFEAT @ LV 8** | 8/15 | 92 (+31) | 1321 / 368 | SNAP SHOT (T1), DYNAMITE TOSS (T2) | 73,903 (36%) | 70.4s |
| [Game 15](./game-15.md) | **DEFEAT @ LV 13** | 13/15 | 117 (+29) | 3091 / 609 | SNAP SHOT (T1), FIRECRACKER (T1), BUCKSHOT (T2) | 98,757 (35%) | 93.8s |

## Level Survival & Death Distribution

| Lv | Stage | Reached | Cleared | Survival % | Defeats | Stopped (Cap) |
|---:|------:|--------:|--------:|-----------:|--------:|--------------:|
| 1 | 1 | 15 | 15 | 100.0% | 0 | 0 |
| 2 | 1 | 15 | 15 | 100.0% | 0 | 0 |
| 3 | 1 | 15 | 15 | 100.0% | 0 | 0 |
| 4 | 1 | 15 | 15 | 100.0% | 0 | 0 |
| 5 | 1 | 15 | 15 | 100.0% | 0 | 0 |
| 6 | 2 | 15 | 15 | 100.0% | 0 | 0 |
| 7 | 2 | 15 | 15 | 100.0% | 0 | 0 |
| 8 | 2 | 15 | 13 | 86.7% | 2 | 0 |
| 9 | 2 | 13 | 11 | 73.3% | 2 | 0 |
| 10 | 2 | 11 | 5 | 33.3% | 6 | 0 |
| 11 | 3 | 5 | 4 | 26.7% | 1 | 0 |
| 12 | 3 | 4 | 3 | 20.0% | 1 | 0 |
| 13 | 3 | 3 | 1 | 6.7% | 2 | 0 |
| 14 | 3 | 1 | 1 | 6.7% | 0 | 0 |
| 15 | 3 | 1 | 0 | 0.0% | 1 | 0 |

## Drafted Power & Bounty Frequencies

| Drafted Power ID | Games Picked | Games Cleared | Clear % |
|:-----------------|-------------:|--------------:|--------:|
| `dynamite_toss` | 8 | 0 | 0.0% |
| `quickdraw` | 4 | 0 | 0.0% |
| `buckshot` | 3 | 0 | 0.0% |
| `firecracker` | 2 | 0 | 0.0% |
| `spur_jab` | 2 | 0 | 0.0% |
| `gatling_volley` | 1 | 0 | 0.0% |

| Bounty ID | Total Picks | Picks in Cleared Runs |
|:----------|------------:|----------------------:|
| `iron_sights` | 62 | 0 |
| `bandolier_charge` | 46 | 0 |
| `saloon_tonic` | 11 | 0 |
| `hollow_points` | 4 | 0 |
