# Deadeye Duel — 15-Game Stateless Agent Playtest

- **Model:** `deepseek-flash` | **Prompting:** Stateless Single-Turn (`state -> move`, non-thinking JSON) | **Level Cap:** `15` | **Concurrency:** `5` | **Wall Time:** `339.69s`
- **Agents:** **GUNSLINGER** (`dps`) x5 + **BULWARK** (`tank`) x5 + **DEPUTY** (`balanced`) x5 (games split round-robin across personas)

## Aggregate Summary Metrics

| Metric | Value |
|:-------|------:|
| **Clears / Win Rate (Lv 15 cap)** | **3/15 (20.0%)** |
| **Outcome Breakdown** | 3 cleared · 10 defeated · 2 stopped (step cap 400) |
| **Level Reached (Avg / Median / Best)** | **11.20** / **10.0** / **15** |
| **Avg Swaps / Extra Turns per Game** | 184.0 swaps / 52.1 extra |
| **Avg Damage Dealt / Taken per Game** | 2818 dealt / 947 taken |
| **Total Decisions (Fallbacks)** | 2,913 (0 fallbacks) |
| **Total Tokens (Prompt + Completion)** | **2,610,903** (`2,590,333` prompt + `20,570` completion) |
| **Prompt KV-Cache Hit Rate** | **43.2%** (`1,120,000` / `2,590,333` prompt tok) |
| **Avg Tokens per Decision** | `889.2` prompt + `7.1` completion |

## Per-Agent Persona Breakdown

| Agent Persona | Games | Clears (Win Rate) | Lv Reached (Avg / Best) | Avg Dmg Dealt / Taken | Tokens |
|:--------------|------:|------------------:|------------------------:|----------------------:|-------:|
| **GUNSLINGER** (`dps`) | 5 | **0/5 (0.0%)** | 7.8 / 9 | 1247 / 374 | 389,231 |
| **BULWARK** (`tank`) | 5 | **0/5 (0.0%)** | 13.2 / 15 | 3556 / 1375 | 1,299,404 |
| **DEPUTY** (`balanced`) | 5 | **3/5 (60.0%)** | 12.6 / 15 | 3650 / 1092 | 922,268 |

## 15-Game Trace Index

| Game | Agent | Outcome | Lv | Swaps (+Extra) | Dmg Dealt / Taken | Final Powers (3 Slots) | Tokens (Cache%) | Time |
|:-----|:------|:--------|---:|---------------:|------------------:|:-----------------------|----------------:|-----:|
| [Game 01](./game-01-dps.md) | GUNSLINGER | **DEFEAT @ LV 8** | 8/15 | 91 (+23) | 1441 / 412 | SNAP SHOT (T1), GATLING VOLLEY (T3) | 86,379 (44%) | 51.1s |
| [Game 02](./game-02-tank.md) | BULWARK | **DEFEAT @ LV 15** | 15/15 | 252 (+79) | 4564 / 1412 | SNAP SHOT (T1), TAKE COVER (T2), QUICK DRAW (T2) | 247,792 (41%) | 136.1s |
| [Game 03](./game-03-balanced.md) | DEPUTY | **CLEARED LV 15** | 15/15 | 254 (+75) | 4939 / 1565 | SNAP SHOT (T1), TAKE COVER (T2), QUICK DRAW (T2) | 239,031 (43%) | 137.2s |
| [Game 04](./game-04-dps.md) | GUNSLINGER | **DEFEAT @ LV 8** | 8/15 | 78 (+13) | 1181 / 333 | SNAP SHOT (T1), QUICK DRAW (T2) | 72,947 (45%) | 43.5s |
| [Game 05](./game-05-tank.md) | BULWARK | **DEFEAT @ LV 10** | 10/15 | 159 (+49) | 1809 / 733 | SNAP SHOT (T1), SPUR JAB (T1) | 151,233 (43%) | 85.3s |
| [Game 06](./game-06-balanced.md) | DEPUTY | **DEFEAT @ LV 10** | 10/15 | 147 (+50) | 2022 / 846 | SNAP SHOT (T1), SPUR JAB (T1) | 133,722 (45%) | 77.8s |
| [Game 07](./game-07-dps.md) | GUNSLINGER | **DEFEAT @ LV 7** | 7/15 | 59 (+14) | 1018 / 320 | SNAP SHOT (T1), SAWED-OFF (T1) | 56,861 (45%) | 32.3s |
| [Game 08](./game-08-tank.md) | BULWARK | **STOPPED @ LV 15 (CAP 400)** | 15/15 | 386 (+104) | 4444 / 1932 | SNAP SHOT (T1), TAKE COVER (T2) | 365,601 (43%) | 205.7s |
| [Game 09](./game-09-balanced.md) | DEPUTY | **DEFEAT @ LV 8** | 8/15 | 111 (+31) | 1389 / 435 | SNAP SHOT (T1), DYNAMITE TOSS (T2) | 101,035 (45%) | 59.7s |
| [Game 10](./game-10-dps.md) | GUNSLINGER | **DEFEAT @ LV 7** | 7/15 | 86 (+22) | 1003 / 377 | SNAP SHOT (T1), FAN HAMMER (T3) | 79,221 (46%) | 46.8s |
| [Game 11](./game-11-tank.md) | BULWARK | **STOPPED @ LV 15 (CAP 400)** | 15/15 | 386 (+109) | 4597 / 1989 | SNAP SHOT (T1), DUST CLOAK (T1), DESPERADO (T3) | 368,205 (42%) | 203.6s |
| [Game 12](./game-12-balanced.md) | DEPUTY | **CLEARED LV 15** | 15/15 | 237 (+67) | 4995 / 1369 | SNAP SHOT (T1), DUST CLOAK (T1), QUICK DRAW (T2) | 221,535 (44%) | 127.5s |
| [Game 13](./game-13-dps.md) | GUNSLINGER | **DEFEAT @ LV 9** | 9/15 | 99 (+27) | 1591 / 428 | SNAP SHOT (T1), QUICK DRAW (T2) | 93,823 (44%) | 57.4s |
| [Game 14](./game-14-tank.md) | BULWARK | **DEFEAT @ LV 11** | 11/15 | 175 (+45) | 2368 / 808 | SNAP SHOT (T1), IRONCLAD GRIT (T3), QUICK DRAW (T2) | 166,573 (43%) | 94.0s |
| [Game 15](./game-15-balanced.md) | DEPUTY | **CLEARED LV 15** | 15/15 | 240 (+74) | 4907 / 1244 | SNAP SHOT (T1), DUST CLOAK (T1), FAN HAMMER (T3) | 226,945 (43%) | 128.1s |

## Level Survival & Death Distribution

| Lv | Stage | Reached | Cleared | Survival % | Defeats | Stopped (Cap) |
|---:|------:|--------:|--------:|-----------:|--------:|--------------:|
| 1 | 1 | 15 | 15 | 100.0% | 0 | 0 |
| 2 | 1 | 15 | 15 | 100.0% | 0 | 0 |
| 3 | 1 | 15 | 15 | 100.0% | 0 | 0 |
| 4 | 1 | 15 | 15 | 100.0% | 0 | 0 |
| 5 | 1 | 15 | 15 | 100.0% | 0 | 0 |
| 6 | 2 | 15 | 15 | 100.0% | 0 | 0 |
| 7 | 2 | 15 | 13 | 86.7% | 2 | 0 |
| 8 | 2 | 13 | 10 | 66.7% | 3 | 0 |
| 9 | 2 | 10 | 9 | 60.0% | 1 | 0 |
| 10 | 2 | 9 | 7 | 46.7% | 2 | 0 |
| 11 | 3 | 7 | 6 | 40.0% | 1 | 0 |
| 12 | 3 | 6 | 6 | 40.0% | 0 | 0 |
| 13 | 3 | 6 | 6 | 40.0% | 0 | 0 |
| 14 | 3 | 6 | 6 | 40.0% | 0 | 0 |
| 15 | 3 | 6 | 3 | 20.0% | 1 | 2 |

## Drafted Power & Bounty Frequencies

| Drafted Power ID | Games Picked | Games Cleared | Clear % |
|:-----------------|-------------:|--------------:|--------:|
| `quickdraw` | 6 | 2 | 33.3% |
| `cover` | 3 | 1 | 33.3% |
| `dust_cloak` | 3 | 2 | 66.7% |
| `fan_hammer` | 2 | 1 | 50.0% |
| `spur_jab` | 2 | 0 | 0.0% |
| `desperado` | 1 | 0 | 0.0% |
| `dynamite_toss` | 1 | 0 | 0.0% |
| `gatling_volley` | 1 | 0 | 0.0% |
| `ironclad_grit` | 1 | 0 | 0.0% |
| `sawed_off` | 1 | 0 | 0.0% |

| Bounty ID | Total Picks | Picks in Cleared Runs |
|:----------|------------:|----------------------:|
| `bandolier_charge` | 43 | 15 |
| `saloon_tonic` | 43 | 10 |
| `iron_sights` | 39 | 11 |
| `hollow_points` | 3 | 0 |
| `quick_holster` | 3 | 0 |
