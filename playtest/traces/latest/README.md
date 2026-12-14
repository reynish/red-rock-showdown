# Deadeye Duel — 15-Game Stateless Agent Playtest

- **Model:** `deepseek-flash` | **Prompting:** Stateless Single-Turn (`state -> move`, non-thinking JSON) | **Level Cap:** `15` | **Concurrency:** `5` | **Wall Time:** `347.52s`
- **Agents:** **GUNSLINGER** (`dps`) x5 + **BULWARK** (`tank`) x5 + **DEPUTY** (`balanced`) x5 (games split round-robin across personas)

## Aggregate Summary Metrics

| Metric | Value |
|:-------|------:|
| **Clears / Win Rate (Lv 15 cap)** | **5/15 (33.3%)** |
| **Outcome Breakdown** | 5 cleared · 10 defeated · 0 stopped (step cap 400) |
| **Level Reached (Avg / Median / Best)** | **11.40** / **10.0** / **15** |
| **Avg Swaps / Extra Turns per Game** | 184.8 swaps / 54.1 extra |
| **Avg Damage Dealt / Taken per Game** | 2952 dealt / 1003 taken |
| **Total Decisions (Fallbacks)** | 2,928 (0 fallbacks) |
| **Total Tokens (Prompt + Completion)** | **2,641,503** (`2,621,147` prompt + `20,356` completion) |
| **Prompt KV-Cache Hit Rate** | **43.4%** (`1,136,512` / `2,621,147` prompt tok) |
| **Avg Tokens per Decision** | `895.2` prompt + `7.0` completion |

## Per-Agent Persona Breakdown

| Agent Persona | Games | Clears (Win Rate) | Lv Reached (Avg / Best) | Avg Dmg Dealt / Taken | Tokens |
|:--------------|------:|------------------:|------------------------:|----------------------:|-------:|
| **GUNSLINGER** (`dps`) | 5 | **0/5 (0.0%)** | 8.4 / 10 | 1476 / 401 | 402,636 |
| **BULWARK** (`tank`) | 5 | **4/5 (80.0%)** | 14.0 / 15 | 4384 / 1879 | 1,524,658 |
| **DEPUTY** (`balanced`) | 5 | **1/5 (20.0%)** | 11.8 / 15 | 2997 / 729 | 714,209 |

## 15-Game Trace Index

| Game | Agent | Outcome | Lv | Swaps (+Extra) | Dmg Dealt / Taken | Final Powers (3 Slots) | Tokens (Cache%) | Time |
|:-----|:------|:--------|---:|---------------:|------------------:|:-----------------------|----------------:|-----:|
| [Game 01](./game-01-dps.md) | GUNSLINGER | **DEFEAT @ LV 9** | 9/15 | 95 (+22) | 1591 / 428 | SNAP SHOT (T1), DYNAMITE TOSS (T2) | 89,589 (45%) | 49.9s |
| [Game 02](./game-02-tank.md) | BULWARK | **DEFEAT @ LV 10** | 10/15 | 241 (+64) | 2020 / 1456 | SNAP SHOT (T1), DUST CLOAK (T1) | 225,397 (44%) | 114.5s |
| [Game 03](./game-03-balanced.md) | DEPUTY | **DEFEAT @ LV 15** | 15/15 | 184 (+57) | 4330 / 827 | SNAP SHOT (T1), DUST CLOAK (T1), GATLING VOLLEY (T3) | 179,493 (43%) | 90.3s |
| [Game 04](./game-04-dps.md) | GUNSLINGER | **DEFEAT @ LV 8** | 8/15 | 75 (+23) | 1219 / 378 | SNAP SHOT (T1), DESPERADO (T3) | 70,517 (46%) | 38.6s |
| [Game 05](./game-05-tank.md) | BULWARK | **CLEARED LV 15** | 15/15 | 316 (+88) | 4963 / 1774 | SNAP SHOT (T1), DUST CLOAK (T1), QUICK DRAW (T2) | 306,929 (42%) | 151.3s |
| [Game 06](./game-06-balanced.md) | DEPUTY | **DEFEAT @ LV 12** | 12/15 | 171 (+51) | 2747 / 886 | SNAP SHOT (T1), DUST CLOAK (T1), GATLING VOLLEY (T3) | 157,569 (45%) | 85.1s |
| [Game 07](./game-07-dps.md) | GUNSLINGER | **DEFEAT @ LV 8** | 8/15 | 90 (+20) | 1321 / 408 | SNAP SHOT (T1), BUCKSHOT (T2) | 85,632 (45%) | 46.0s |
| [Game 08](./game-08-tank.md) | BULWARK | **CLEARED LV 15** | 15/15 | 364 (+111) | 5053 / 2394 | SNAP SHOT (T1), TAKE COVER (T2), QUICK DRAW (T2) | 348,593 (42%) | 175.6s |
| [Game 09](./game-09-balanced.md) | DEPUTY | **CLEARED LV 15** | 15/15 | 195 (+58) | 4883 / 1057 | SNAP SHOT (T1), BUCKSHOT (T2), TAKE COVER (T2) | 184,832 (44%) | 96.6s |
| [Game 10](./game-10-dps.md) | GUNSLINGER | **DEFEAT @ LV 10** | 10/15 | 100 (+32) | 2077 / 460 | SNAP SHOT (T1), SPUR JAB (T1) | 94,453 (46%) | 49.3s |
| [Game 11](./game-11-tank.md) | BULWARK | **CLEARED LV 15** | 15/15 | 347 (+98) | 4911 / 2139 | SNAP SHOT (T1), DUST CLOAK (T1), QUICK DRAW (T2) | 333,398 (43%) | 166.4s |
| [Game 12](./game-12-balanced.md) | DEPUTY | **DEFEAT @ LV 9** | 9/15 | 121 (+39) | 1591 / 514 | SNAP SHOT (T1), SPUR JAB (T1) | 110,016 (45%) | 60.5s |
| [Game 13](./game-13-dps.md) | GUNSLINGER | **DEFEAT @ LV 7** | 7/15 | 65 (+21) | 1170 / 333 | SNAP SHOT (T1), QUICK DRAW (T2) | 62,445 (45%) | 32.4s |
| [Game 14](./game-14-tank.md) | BULWARK | **CLEARED LV 15** | 15/15 | 318 (+94) | 4971 / 1632 | SNAP SHOT (T1), DUST CLOAK (T1), QUICK DRAW (T2) | 310,341 (42%) | 155.0s |
| [Game 15](./game-15-balanced.md) | DEPUTY | **DEFEAT @ LV 8** | 8/15 | 90 (+33) | 1433 / 361 | SNAP SHOT (T1), QUICK DRAW (T2) | 82,299 (46%) | 44.7s |

## Level Survival & Death Distribution

| Lv | Stage | Reached | Cleared | Survival % | Defeats | Stopped (Cap) |
|---:|------:|--------:|--------:|-----------:|--------:|--------------:|
| 1 | 1 | 15 | 15 | 100.0% | 0 | 0 |
| 2 | 1 | 15 | 15 | 100.0% | 0 | 0 |
| 3 | 1 | 15 | 15 | 100.0% | 0 | 0 |
| 4 | 1 | 15 | 15 | 100.0% | 0 | 0 |
| 5 | 1 | 15 | 15 | 100.0% | 0 | 0 |
| 6 | 2 | 15 | 15 | 100.0% | 0 | 0 |
| 7 | 2 | 15 | 14 | 93.3% | 1 | 0 |
| 8 | 2 | 14 | 11 | 73.3% | 3 | 0 |
| 9 | 2 | 11 | 9 | 60.0% | 2 | 0 |
| 10 | 2 | 9 | 7 | 46.7% | 2 | 0 |
| 11 | 3 | 7 | 7 | 46.7% | 0 | 0 |
| 12 | 3 | 7 | 6 | 40.0% | 1 | 0 |
| 13 | 3 | 6 | 6 | 40.0% | 0 | 0 |
| 14 | 3 | 6 | 6 | 40.0% | 0 | 0 |
| 15 | 3 | 6 | 5 | 33.3% | 1 | 0 |

## Drafted Power & Bounty Frequencies

| Drafted Power ID | Games Picked | Games Cleared | Clear % |
|:-----------------|-------------:|--------------:|--------:|
| `dust_cloak` | 6 | 3 | 50.0% |
| `quickdraw` | 6 | 4 | 66.7% |
| `buckshot` | 2 | 1 | 50.0% |
| `cover` | 2 | 2 | 100.0% |
| `gatling_volley` | 2 | 0 | 0.0% |
| `spur_jab` | 2 | 0 | 0.0% |
| `desperado` | 1 | 0 | 0.0% |
| `dynamite_toss` | 1 | 0 | 0.0% |

| Bounty ID | Total Picks | Picks in Cleared Runs |
|:----------|------------:|----------------------:|
| `iron_sights` | 48 | 13 |
| `bandolier_charge` | 42 | 17 |
| `saloon_tonic` | 41 | 30 |
| `hollow_points` | 3 | 0 |
