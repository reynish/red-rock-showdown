---
name: playtest
description: Play Red Rock Redemption move by move through the project Pi extension using DeepSeek Flash through OpenRouter by default. Use for gameplay, balance and explicitly requested model comparisons.
---

# Red Rock Redemption playtests

Follow [the Pi guide](../../../playtest/README.md) and [project instructions](../../../AGENTS.md). Every playtest uses Pi with `.pi/extensions/playtest.ts`. Select DeepSeek Flash through OpenRouter (`openrouter` provider, `~deepseek/deepseek-flash-latest` model) unless the user explicitly selects a different provider or model. Pi configures the official `https://openrouter.ai/api/v1` endpoint automatically. Load `OPENROUTER_API_KEY` from the ignored source checkout’s `playtest/.env`, its private Orca-created worktree copy or Pi’s saved OpenRouter credentials without exposing it. Never use an alternate provider as a fallback. Keep comparison results separate.

- Respect the requested count, cap, approval gates and budget. Count the first verification game toward the total. Check Pi's actual model, provider, usage, cost and tool trace before continuing.
- Start each campaign once with `deadeye_new_run` and explicit `maxLevel`. Use 100 for the full campaign. Continue a resumed game from its current observation.
- Have the model choose every move and target using `deadeye_act` with `action: "move"`, `index` and `targetIndex`. The model picks every bounty and power with `action: "pick"` and `index`. For a matching color, set `replaceSlot` to the indicated slot even with open slots. On a full tray choose `replaceSlot` 0–3 or keep with index −1.
- Allow one decision per observation. Never use scripted or heuristic choices, autoplay or simulation batches as playtests. Report missing credentials, model mismatches, tool failures and budget limits without silent fallback.
- For Jev or Gemini Decision, use `/playtest-classifier <model-id> <level-cap> <max-decisions>` instead of the chat loop. The driver sends structured state and every legal action as one typed choice, validates the selection, and records cumulative usage, cost and elapsed time at decisions 10, 100 and 200. Omit thinking controls for classifiers.
- For chat-model cost comparisons, accumulate assistant spending through successful moves and draft picks, including inspection and rejected-call costs. Use `DEADEYE_MAX_DECISIONS` for a hard limit.
- Record anonymized results, including actual model, cap, counts, level reached, deaths, early clears, victories, truncations, usage and errors. Only clearing 100 is a game victory.
