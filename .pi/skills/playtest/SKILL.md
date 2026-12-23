---
name: playtest
description: Play Red Rock Redemption one model-selected action at a time. Default to free Perplexity Decisions for explicitly requested campaigns. Use paid Pi only with separate budget approval.
---

# Red Rock Redemption playtests

Follow the [canonical playtest guide](../../../playtest/README.md) and [project instructions](../../../AGENTS.md). Spend $0 by default. For an explicitly requested campaign, use `npm run playtest:decisions -- <cap>` with the approved cap from 1 through 100. The command verifies zero prices and pins OpenRouter's dedicated Decisions endpoint to Perplexity and `perplexity/pplx-decider-flash-v1.3:free`. Stop if the free route cannot be verified or used. Never fall back to chat, a different model, paid inference, or a bot.

Paid Pi requires separate approval for model and route, count, cap, both dollar ceilings and review gates, plus an external hard stop covering in-flight costs. The default budgeted Pi route is direct DeepSeek Flash at `https://api.deepseek.com`. Use the credential and isolated launch procedure in the guide. Verify actual routing and effective tools.

- Start exactly once per campaign using explicit `maxLevel`, `includeBoard: true` and `maxMoves: 100`. Use one model-selected action per observation for moves, targets, bounties, powers, replacements, Keep and gold rerolls.
- Count verification toward the requested total. Review the first campaign's verified settings, trace, usage and costs before expanding. Record every request and any missing usage. Stop at the first failure, mismatch or review gate. Get fresh approval for changes.
- Use the report template in the guide. Count completed deaths, lower cap clears and level 100 victories separately. Record interruptions and errors separately, and distinguish levels reached from clears.
