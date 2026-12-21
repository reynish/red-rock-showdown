---
name: playtest
description: Play Red Rock Redemption move by move through the project Pi extension using DeepSeek Flash by default. Use for gameplay, balance and explicitly requested model comparisons.
---

# Red Rock Redemption playtests

Follow [the Pi guide](../../../playtest/README.md) and [project instructions](../../../AGENTS.md). Every playtest uses Pi with `.pi/extensions/playtest.ts`. Select DeepSeek Flash (`deepseek/deepseek-flash`) unless the user explicitly selects a different model. Verify the official `https://api.deepseek.com` endpoint and load the key from the ignored source checkout’s `playtest/.env` without exposing it. Never use a proxy or alternate provider as a fallback. Keep comparison results separate.

- Respect the requested count, cap, approval gates and budget. Count the first verification game toward the total. Check Pi's actual model, provider, usage, cost and tool trace before continuing.
- Start each campaign once with `deadeye_new_run` and explicit `maxLevel`. Use 100 for the full campaign. Continue a resumed game from its current observation.
- Have the model choose every move and target using `deadeye_act` with `action: "move"`, `index` and `targetIndex`. The model picks every bounty and power with `action: "pick"` and `index`. Pass `replaceSlot` 0–2 for matching-color slots or replacements on a full tray, or keep a full tray with index −1.
- Allow one decision per observation. Never use scripted or heuristic choices, autoplay or simulation batches as playtests. Report missing credentials, model mismatches, tool failures and budget limits without silent fallback.
- Record anonymized results, including actual model, cap, counts, level reached, deaths, early clears, victories, truncations, usage and errors. Only clearing 100 is a game victory.
