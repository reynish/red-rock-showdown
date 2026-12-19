# OpenRouter decision-model playtest comparison

Run date: 2026-12-19. Twenty attempts per model with fresh ephemeral Pi processes, Node 22.24.0 and Pi 1.10.0. Every campaign used a level-100 cap, at most 200 successful gameplay decisions, `includeBoard: true`, `maxMoves: 100`, and no heuristic, autoplay or fallback choices.

Costs are OpenRouter-reported when available. Time is wall time from Pi session creation to the final report. A decision is a successful move or draft pick; rejected or failed requests count toward requests and spending but not decisions. Random boards are unseeded, so level comparisons are descriptive rather than controlled matchups.

## Aggregate statistics

| Model | Attempts | Valid | Deaths | Decision-limit | Errors | Mean level (valid) | Median | Range | Mean decisions | Mean swaps | Total cost | Mean cost/valid | Total time | Mean time/valid | Total tokens |
|:---|---:|---:|---:|---:|---:|---:|---:|:---|---:|---:|---:|---:|---:|---:|---:|
| Jev | 20 | 20 | 6 | 14 | 0 | 18.95 | 19.0 | 15–22 | 191.8 | 173.9 | $0.302412642 | $0.015120632 | 782.458s | 39.123s | 15,236,467 |
| Gemini Decision | 20 | 19 | 10 | 9 | 1 | 19.63 | 20.0 | 14–24 | 176.0 | 157.4 | $0.689540300 | $0.036163226 | 804.399s | 42.132s | 6,895,403 |

Valid campaigns exclude adapter/API errors from level and per-campaign means. Total cost, total time and total tokens include every attempt, including the failed Gemini adapter-verification attempt. Deaths are game outcomes only; failed requests and decision-limit truncations are not deaths.

## Cost and time checkpoints

Each row covers only campaigns that reached that decision checkpoint.

| Model | Decision | Campaigns | Mean cumulative cost | Total cost at checkpoint | Mean elapsed time | Mean cumulative tokens |
|:---|---:|---:|---:|---:|---:|---:|
| Jev | 10 | 20 | $0.000605570 | $0.012111393 | 2.514s | 30,216 |
| Jev | 100 | 20 | $0.006900992 | $0.138019833 | 20.406s | 346,814 |
| Jev | 200 | 14 | $0.015944784 | $0.223226976 | 40.665s | 803,317 |
| Gemini Decision | 10 | 20 | $0.001747785 | $0.034955700 | 2.954s | 17,477 |
| Gemini Decision | 100 | 19 | $0.018856095 | $0.358265800 | 23.871s | 188,560 |
| Gemini Decision | 200 | 9 | $0.041294478 | $0.371650300 | 47.660s | 412,944 |

## Level distribution

| Model | Levels reached (valid campaigns) |
|:---|:---|
| Jev | 15: 3, 17: 2, 19: 7, 20: 2, 21: 5, 22: 1 |
| Gemini Decision | 14: 1, 15: 2, 17: 2, 18: 1, 19: 2, 20: 5, 22: 2, 23: 1, 24: 3 |

## Earlier single-run Jev/Qwen benchmark

These are the previously verified single campaigns, retained as a separate baseline rather than mixed into the new 20-campaign aggregates.

| Decisions | Jev cost | Qwen cost | Cost ratio Q/J | Jev time | Qwen time | Time ratio Q/J | Jev tokens | Qwen tokens |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 10 | $0.000515907 | $0.001353252 | 2.62x | 3.167s | 7.142s | 2.26x | 25,593 | 43,851 |
| 100 | $0.007117131 | $0.026676936 | 3.75x | 20.037s | 88.832s | 4.43x | 359,032 | 3,570,904 |
| 200 | $0.016222269 | $0.073198392 | 4.51x | 39.312s | 174.365s | 4.44x | 818,908 | 13,343,404 |

The earlier Jev run reached level 19 and Qwen reached level 20, both at the 200-decision limit. Qwen's 32 defeated-target requests cost $0.007964484. Its post-limit response and final report added $0.001083336, bringing complete logged spend to $0.074281728 and elapsed time to 177.834s.

## Per-campaign statistics

### Jev (`~typesafe/jev-latest`)

| Campaign | Status | Game outcome | Level | Decisions | Requests | Swaps | Powers | Bounties | Cost | Time | Tokens | Error |
|---:|:---|:---|---:|---:|---:|---:|---:|---:|---:|---:|---:|:---|
| 1 | decision_limit | in_progress | 19 | 200 | 200 | 182 | 3 | 15 | $0.015369459 | 39.334s | 774,064 | — |
| 2 | completed | defeat | 19 | 188 | 188 | 170 | 3 | 15 | $0.014965734 | 40.531s | 754,372 | — |
| 3 | decision_limit | in_progress | 20 | 200 | 200 | 181 | 3 | 16 | $0.016380588 | 40.907s | 825,417 | — |
| 4 | completed | defeat | 15 | 158 | 158 | 144 | 2 | 12 | $0.011681376 | 35.145s | 588,483 | — |
| 5 | decision_limit | in_progress | 22 | 200 | 200 | 179 | 3 | 17 | $0.015664677 | 44.292s | 789,216 | — |
| 6 | decision_limit | in_progress | 19 | 200 | 200 | 182 | 3 | 15 | $0.016191294 | 39.001s | 816,465 | — |
| 7 | completed | defeat | 20 | 186 | 186 | 167 | 3 | 16 | $0.015142554 | 37.165s | 765,354 | — |
| 8 | completed | defeat | 15 | 169 | 169 | 155 | 2 | 12 | $0.012156774 | 32.132s | 612,152 | — |
| 9 | decision_limit | in_progress | 19 | 200 | 200 | 182 | 3 | 15 | $0.015651237 | 37.562s | 787,885 | — |
| 10 | decision_limit | in_progress | 19 | 200 | 200 | 182 | 3 | 15 | $0.016487688 | 41.015s | 831,536 | — |
| 11 | decision_limit | in_progress | 21 | 200 | 200 | 180 | 3 | 16 | $0.016811907 | 39.001s | 851,122 | — |
| 12 | decision_limit | in_progress | 21 | 200 | 200 | 180 | 4 | 16 | $0.016332141 | 39.248s | 822,759 | — |
| 13 | decision_limit | in_progress | 17 | 200 | 200 | 184 | 3 | 13 | $0.015873270 | 43.824s | 798,642 | — |
| 14 | decision_limit | in_progress | 21 | 200 | 200 | 180 | 4 | 16 | $0.016556547 | 40.088s | 835,605 | — |
| 15 | decision_limit | in_progress | 21 | 200 | 200 | 180 | 3 | 16 | $0.016354338 | 43.030s | 824,547 | — |
| 16 | decision_limit | in_progress | 17 | 200 | 200 | 184 | 3 | 13 | $0.014989170 | 43.167s | 753,344 | — |
| 17 | decision_limit | in_progress | 21 | 200 | 200 | 180 | 3 | 16 | $0.015463896 | 40.041s | 778,059 | — |
| 18 | completed | defeat | 15 | 159 | 159 | 145 | 2 | 12 | $0.011419716 | 33.693s | 573,326 | — |
| 19 | decision_limit | in_progress | 19 | 200 | 200 | 182 | 3 | 15 | $0.015100764 | 38.816s | 757,784 | — |
| 20 | completed | defeat | 19 | 177 | 177 | 159 | 3 | 15 | $0.013819512 | 34.466s | 696,335 | — |

### Gemini Decision (`~google/gemini-decision-latest`)

| Campaign | Status | Game outcome | Level | Decisions | Requests | Swaps | Powers | Bounties | Cost | Time | Tokens | Error |
|---:|:---|:---|---:|---:|---:|---:|---:|---:|---:|---:|---:|:---|
| 1 | error | in_progress | 2 | 12 | 13 | 11 | 0 | 1 | $0.002439000 | 3.900s | 24,390 | Classifier request 13 error: System One API error (400): {"error":{"message":"Google Decisions needs between 2 and 255 choices; question \"decision\" has 1. google/gemini-decision-2 accepts text and image_url, input_audio, video_url, file parts in `state` and noul, choice and score questions","code":400}} |
| 2 | completed | defeat | 15 | 137 | 137 | 123 | 2 | 12 | $0.027308100 | 34.414s | 273,081 | — |
| 3 | completed | defeat | 17 | 140 | 140 | 124 | 3 | 13 | $0.027969200 | 32.817s | 279,692 | — |
| 4 | completed | defeat | 17 | 124 | 124 | 108 | 3 | 13 | $0.023753500 | 32.668s | 237,535 | — |
| 5 | decision_limit | in_progress | 24 | 200 | 200 | 177 | 3 | 19 | $0.042565900 | 45.674s | 425,659 | — |
| 6 | decision_limit | in_progress | 22 | 200 | 200 | 179 | 3 | 17 | $0.043258200 | 48.823s | 432,582 | — |
| 7 | decision_limit | in_progress | 24 | 200 | 200 | 177 | 3 | 19 | $0.041082400 | 55.709s | 410,824 | — |
| 8 | decision_limit | in_progress | 24 | 200 | 200 | 177 | 3 | 19 | $0.042812100 | 46.495s | 428,121 | — |
| 9 | decision_limit | in_progress | 22 | 200 | 200 | 179 | 4 | 17 | $0.041365500 | 47.713s | 413,655 | — |
| 10 | completed | defeat | 20 | 183 | 183 | 164 | 3 | 16 | $0.038653500 | 40.471s | 386,535 | — |
| 11 | decision_limit | in_progress | 20 | 200 | 200 | 181 | 3 | 16 | $0.039303000 | 47.529s | 393,030 | — |
| 12 | decision_limit | in_progress | 23 | 200 | 200 | 178 | 4 | 18 | $0.041672100 | 46.007s | 416,721 | — |
| 13 | completed | defeat | 19 | 193 | 193 | 175 | 3 | 15 | $0.039976900 | 46.205s | 399,769 | — |
| 14 | completed | defeat | 20 | 167 | 167 | 148 | 3 | 16 | $0.034439600 | 40.905s | 344,396 | — |
| 15 | completed | defeat | 14 | 130 | 130 | 117 | 2 | 11 | $0.025376100 | 29.684s | 253,761 | — |
| 16 | completed | defeat | 20 | 176 | 176 | 157 | 3 | 16 | $0.037477700 | 45.433s | 374,777 | — |
| 17 | decision_limit | in_progress | 20 | 200 | 200 | 181 | 3 | 16 | $0.041161800 | 46.221s | 411,618 | — |
| 18 | completed | defeat | 15 | 135 | 135 | 121 | 2 | 12 | $0.026839000 | 30.500s | 268,390 | — |
| 19 | completed | defeat | 19 | 159 | 159 | 141 | 3 | 15 | $0.033657400 | 38.458s | 336,574 | — |
| 20 | decision_limit | in_progress | 18 | 200 | 200 | 183 | 3 | 14 | $0.038429300 | 44.773s | 384,293 | — |

## Protocol notes

- Jev receives one typed choice containing every legal move/target or draft/replacement/keep combination.
- Gemini Decision 2 requires 2–255 choices per question. It receives separate move and target questions where necessary; a single legal action is paired with an explicit execute/stop choice. A model-selected stop is reported as `model_stop`, not as a death or adapter error.
- The first Gemini attempt hit the single-choice API restriction after 12 valid decisions. That error is included in attempt, cost and time totals but excluded from valid-campaign level means. The adapter was corrected before campaign 2.
- Qwen is a chat model using the existing `deadeye_new_run`/`deadeye_act` loop. Jev and Gemini use `/playtest-classifier` and incur no startup-chat inference.
- Full per-decision traces were used for validation but are omitted from this report to keep it reviewable.
