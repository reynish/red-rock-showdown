# Deadeye Duel — 15-Game Stateless Agent Playtest

- **Model:** `deepseek-flash` | **Prompting:** Stateless Single-Turn (`state -> move`, non-thinking JSON) | **Level Cap:** `15` | **Concurrency:** `5` | **Wall Time:** `338.52s`
- **Agents:** **DEPUTY** (`balanced`) x15 (games split round-robin across personas)

## Aggregate Summary Metrics

| Metric | Value |
|:-------|------:|
| **Clears / Win Rate (Lv 15 cap)** | **4/15 (26.7%)** |
| **Outcome Breakdown** | 4 cleared · 11 defeated · 0 stopped (step cap 400) |
| **Level Reached (Avg / Median / Best)** | **12.20** / **15.0** / **15** |
| **Avg Swaps / Extra Turns per Game** | 182.5 swaps / 47.9 extra |
| **Avg Damage Dealt / Taken per Game** | 3432 dealt / 1051 taken |
| **Total Decisions (Fallbacks)** | 2,906 (0 fallbacks) |
| **Total Tokens (Prompt + Completion)** | **2,553,251** (`2,530,897` prompt + `22,354` completion) |
| **Prompt KV-Cache Hit Rate** | **44.2%** (`1,119,488` / `2,530,897` prompt tok) |
| **Avg Tokens per Decision** | `870.9` prompt + `7.7` completion |

## Per-Agent Persona Breakdown

| Agent Persona | Games | Clears (Win Rate) | Lv Reached (Avg / Best) | Avg Dmg Dealt / Taken | Tokens |
|:--------------|------:|------------------:|------------------------:|----------------------:|-------:|
| **DEPUTY** (`balanced`) | 15 | **4/15 (26.7%)** | 12.2 / 15 | 3432 / 1051 | 2,553,251 |

## 15-Game Trace Index

| Game | Agent | Outcome | Lv | Swaps (+Extra) | Dmg Dealt / Taken | Final Powers (3 Slots) | Tokens (Cache%) | Time |
|:-----|:------|:--------|---:|---------------:|------------------:|:-----------------------|----------------:|-----:|
| [Game 01](./game-01-balanced.md) | DEPUTY | **DEFEAT @ LV 15** | 15/15 | 223 (+65) | 4225 / 1421 | SNAP SHOT (T1), TAKE COVER (T2), QUICK DRAW (T2) | 210,551 (44%) | 107.9s |
| [Game 02](./game-02-balanced.md) | DEPUTY | **DEFEAT @ LV 5** | 5/15 | 46 (+9) | 619 / 297 | SNAP SHOT (T1) | 41,598 (47%) | 23.1s |
| [Game 03](./game-03-balanced.md) | DEPUTY | **DEFEAT @ LV 15** | 15/15 | 197 (+56) | 4607 / 1168 | SNAP SHOT (T1), TAKE COVER (T2), DYNAMITE TOSS (T2) | 186,617 (44%) | 97.3s |
| [Game 04](./game-04-balanced.md) | DEPUTY | **DEFEAT @ LV 15** | 15/15 | 261 (+76) | 4455 / 1472 | SNAP SHOT (T1), TAKE COVER (T2), SPUR JAB (T1) | 241,565 (44%) | 128.6s |
| [Game 05](./game-05-balanced.md) | DEPUTY | **CLEARED LV 15** | 15/15 | 247 (+57) | 4939 / 1658 | SNAP SHOT (T1), DUST CLOAK (T1), DYNAMITE TOSS (T2) | 232,569 (44%) | 120.4s |
| [Game 06](./game-06-balanced.md) | DEPUTY | **DEFEAT @ LV 9** | 9/15 | 120 (+28) | 1707 / 621 | SNAP SHOT (T1), SPUR JAB (T1) | 109,524 (45%) | 59.3s |
| [Game 07](./game-07-balanced.md) | DEPUTY | **DEFEAT @ LV 6** | 6/15 | 72 (+13) | 891 / 351 | SNAP SHOT (T1), SPUR JAB (T1) | 63,977 (47%) | 35.5s |
| [Game 08](./game-08-balanced.md) | DEPUTY | **DEFEAT @ LV 7** | 7/15 | 104 (+31) | 1151 / 453 | SNAP SHOT (T1), SPUR JAB (T1) | 92,752 (46%) | 51.9s |
| [Game 09](./game-09-balanced.md) | DEPUTY | **DEFEAT @ LV 15** | 15/15 | 221 (+48) | 4901 / 1423 | SNAP SHOT (T1), GATLING VOLLEY (T3), DUST CLOAK (T1) | 212,773 (43%) | 109.8s |
| [Game 10](./game-10-balanced.md) | DEPUTY | **CLEARED LV 15** | 15/15 | 268 (+76) | 4879 / 1310 | SNAP SHOT (T1), IRONCLAD GRIT (T3), DESPERADO (T3) | 250,022 (44%) | 132.9s |
| [Game 11](./game-11-balanced.md) | DEPUTY | **CLEARED LV 15** | 15/15 | 234 (+70) | 4967 / 1300 | SNAP SHOT (T1), DUST CLOAK (T1), DESPERADO (T3) | 223,096 (43%) | 116.2s |
| [Game 12](./game-12-balanced.md) | DEPUTY | **CLEARED LV 15** | 15/15 | 197 (+44) | 4883 / 1066 | SNAP SHOT (T1), DUST CLOAK (T1), GATLING VOLLEY (T3) | 185,058 (45%) | 100.8s |
| [Game 13](./game-13-balanced.md) | DEPUTY | **DEFEAT @ LV 7** | 7/15 | 99 (+25) | 1089 / 537 | SNAP SHOT (T1), QUICK DRAW (T2) | 88,814 (46%) | 51.0s |
| [Game 14](./game-14-balanced.md) | DEPUTY | **DEFEAT @ LV 15** | 15/15 | 283 (+73) | 4627 / 1657 | SNAP SHOT (T1), DUST CLOAK (T1), DESPERADO (T3) | 259,288 (45%) | 138.3s |
| [Game 15](./game-15-balanced.md) | DEPUTY | **DEFEAT @ LV 14** | 14/15 | 166 (+47) | 3539 / 1030 | SNAP SHOT (T1), DUST CLOAK (T1), BUCKSHOT (T2) | 155,047 (45%) | 84.4s |

## Level Survival & Death Distribution

| Lv | Stage | Reached | Cleared | Survival % | Defeats | Stopped (Cap) |
|---:|------:|--------:|--------:|-----------:|--------:|--------------:|
| 1 | 1 | 15 | 15 | 100.0% | 0 | 0 |
| 2 | 1 | 15 | 15 | 100.0% | 0 | 0 |
| 3 | 1 | 15 | 15 | 100.0% | 0 | 0 |
| 4 | 1 | 15 | 15 | 100.0% | 0 | 0 |
| 5 | 1 | 15 | 14 | 93.3% | 1 | 0 |
| 6 | 2 | 14 | 13 | 86.7% | 1 | 0 |
| 7 | 2 | 13 | 11 | 73.3% | 2 | 0 |
| 8 | 2 | 11 | 11 | 73.3% | 0 | 0 |
| 9 | 2 | 11 | 10 | 66.7% | 1 | 0 |
| 10 | 2 | 10 | 10 | 66.7% | 0 | 0 |
| 11 | 3 | 10 | 10 | 66.7% | 0 | 0 |
| 12 | 3 | 10 | 10 | 66.7% | 0 | 0 |
| 13 | 3 | 10 | 10 | 66.7% | 0 | 0 |
| 14 | 3 | 10 | 9 | 60.0% | 1 | 0 |
| 15 | 3 | 9 | 4 | 26.7% | 5 | 0 |

## Drafted Power & Bounty Frequencies

| Drafted Power ID | Games Picked | Games Cleared | Clear % |
|:-----------------|-------------:|--------------:|--------:|
| `dust_cloak` | 6 | 3 | 50.0% |
| `spur_jab` | 4 | 0 | 0.0% |
| `cover` | 3 | 0 | 0.0% |
| `desperado` | 3 | 2 | 66.7% |
| `dynamite_toss` | 2 | 1 | 50.0% |
| `gatling_volley` | 2 | 1 | 50.0% |
| `quickdraw` | 2 | 0 | 0.0% |
| `buckshot` | 1 | 0 | 0.0% |
| `ironclad_grit` | 1 | 1 | 100.0% |

| Bounty ID | Total Picks | Picks in Cleared Runs |
|:----------|------------:|----------------------:|
| `bandolier_charge` | 65 | 19 |
| `iron_sights` | 46 | 17 |
| `saloon_tonic` | 33 | 12 |
