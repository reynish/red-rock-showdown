# Red Rock Redemption model-driven playtests

## Authorization and spending

**The default is $0.** Run a campaign only when explicitly requested. Use OpenRouter's dedicated Decisions endpoint with `perplexity/pplx-decider-flash-v1.3:free` pinned to Perplexity. Confirm the requested campaign count, encounter cap and any review gates before starting. Gameplay changes, available credentials and a failed free route do not authorize spending.

A paid alternative requires separate explicit approval for its model and route, campaign count, cap, total dollar ceiling, per-campaign dollar ceiling and review gates. If using an estimate, get explicit approval for the amount as a hard ceiling. For budgeted Pi runs the default route is direct `deepseek/deepseek-flash` at `https://api.deepseek.com`. Comparisons require separate approval and reports for each set. Stop if authorization, direct access, pricing, metering or an applicable enforceable limit cannot be verified. Pi and the project extension provide no dollar limiter. Paid runs require an external hard stop that covers in-flight costs. Prompt instructions, tool counts and post-run estimates cannot enforce a dollar ceiling.

For either route, stop on mismatched evidence or at a review gate. A failed request, quota error, interruption or blocked route grants no authority to retry, replace games, switch routes, expand concurrently or run comparisons. Get fresh approval for changes.

## Default free campaign

From the repository root, with Node 22 and dependencies installed, make `OPENROUTER_API_KEY` available through the environment using your credential manager. Keep it out of command arguments, logs and reports. A missing key blocks the run. The command starts at most one campaign in a fresh process. Supply the approved cap from 1 through 100.

```bash
npm run playtest:decisions -- 100
```

The [Decisions adapter](decisions.ts) checks live route metadata for the exact free model and sole Perplexity endpoint with zero advertised pricing before starting. It sends inference requests only to `https://openrouter.ai/api/v1/decisions`, pins Perplexity, disables routing fallback and applies zero prompt, completion and request price ceilings. It checks each result for canonical model `perplexity/pplx-decider-flash-v1.3-20261112`, Perplexity provider, zero actual cost, token usage and a legal, untruncated answer before applying any action. Missing or changed evidence stops the campaign. This command uses the same [headless controller](pi-controller.ts) as the [Pi extension](../.pi/extensions/playtest.ts). It does not launch Pi or access a chat endpoint.

Decisions receives the current snapshot and the set of legal actions, including each legal swap paired with each living target. The model selects one action per observation. When there is a sole legal action, the choice list also permits stopping so the model still makes the decision. JSON lines record pricing verification, settings, controller calls under their Pi tool names, sanitized usage and outcomes. Capture the trace for review. Interrupt with Ctrl-C to stop. Use separate invocations for additional authorized campaigns after reviewing the first.

The CLI records valid input tokens, output tokens and cost independently, including when a response reports an error. A `null` usage field means the value is unknown. The usage summary reports the sum of known values and how many requests supplied each field in `usageCoverage`. `meteredRequests` counts responses that supplied all three. Check coverage against the total request count before treating a sum as a campaign total.

## Budgeted Pi campaign

Use these instructions only after meeting the paid approval and external hard-stop requirements above. Verify current pricing and direct access independently of launch flags, using the provider configuration of the installed Pi version and the provider's official service information. Confirm actual provider, resolved model and destination with trusted runtime or transport evidence before sending campaign inference. Do not assume a Pi JSON event reports the endpoint. Do not route Flash through a proxy or substitute another model.

For direct DeepSeek, keep `DEEPSEEK_API_KEY` in the ignored, untracked `playtest/.env` in the original source checkout. Resolve it from the common Git directory in a standard checkout, including when working in a linked worktree. Stop if the common directory does not resolve uniquely to the source checkout's `.git`, the expected file resolves elsewhere, or another credential source conflicts. Never copy the file, print or log credentials, commit them or pass them as CLI arguments.

After all checks, run from the repository root in a clean environment. Set the approved cap explicitly and set `PI_ENTRY` to the verified Pi JavaScript entry point. Use the underlying JavaScript file if the executable on PATH is a wrapper.

```bash
(
  set -eu
  set +x
  : "${PI_ENTRY:?set the verified Pi JavaScript entry point}"
  : "${CAP:?set the approved cap from 1 through 100}"
  [[ "$CAP" =~ ^([1-9]|[1-9][0-9]|100)$ ]] || exit 1
  [[ ! -v DEEPSEEK_API_KEY ]] || exit 1
  common_dir="$(git rev-parse --path-format=absolute --git-common-dir)"
  source_root="$(realpath -e -- "$common_dir/..")"
  [[ "$(realpath -e -- "$common_dir")" == "$source_root/.git" ]] || exit 1
  env_file="$source_root/playtest/.env"
  [[ "$(realpath -e -- "$env_file")" == "$env_file" && -f "$env_file" ]] || exit 1
  git -C "$source_root" check-ignore -q -- playtest/.env || exit 1
  DEADEYE_SINGLE_CAMPAIGN=1 DEADEYE_PRUNE_CONTEXT=1 \
    node --env-file="$env_file" "$PI_ENTRY" \
    --no-session --no-extensions --no-skills --no-context-files --no-mcp \
    --no-builtin-tools -e ./.pi/extensions/playtest.ts \
    --tools deadeye_new_run,deadeye_act \
    --provider deepseek --model deepseek-flash --thinking off --mode json \
    --system-prompt "$(cat playtest/prompts/playtester-system.md)" \
    -p "Play exactly one campaign. Start with maxLevel: $CAP, includeBoard: true and maxMoves: 100."
)
```

Verify the effective tool inventory exposes only `deadeye_new_run` and `deadeye_act`. Record the effective pruning setting. With single-campaign mode enabled, pre-start actions are blocked and a repeated start returns the current observation. With pruning enabled, the hook retains the opening user message and drops old assistant/tool groups in strides of 30 above 32 groups. Use `DEADEYE_PRUNE_CONTEXT=0` to disable it. Capture sanitized trace evidence explicitly. The ephemeral session does not guarantee a trace on disk. The controller has no seed or cross-process restore for these campaigns. Batch helpers can destroy an active session.

## Decisions and verification

- Start once with `deadeye_new_run` using explicit `maxLevel`, `includeBoard: true` and `maxMoves: 100`. The respective tool defaults are 15, false and 24. Use 100 for a full game. Zero stores a null cap and changes metadata.
- For every fresh observation the model selects one `deadeye_act` call. In combat send `action: "move"` with the legal `index` and intended living `targetIndex`. An omitted target retains focus in Pi. At a bounty or power draft use `action: "pick"` with the offer index. For a matching color, explicitly send its sole `replaceSlot` even if the tray has room. A new color takes an open slot or requires selecting an occupied slot on a full tray. In the observation, `r:N` is the only allowed slot when a single slot is listed. `r:0|1|2` lists alternatives for a new color on a full tray. Use index −1 to Keep only a full tray. Use `action: "reroll"` only during a power draft with sufficient gold. Prices within a draft rise 30 → 50 → 70 → 90 gold, stay at 90, then reset at the next draft.
- Move tags predict immediate matches. Cascades and casts can change the eventual result. Use sanitized controller details for cumulative gold, power picks and bounties. The model's final text is optional evidence.
- Count the first verification campaign toward the approved count. Verify actual route, model, cap and tool trace on that campaign, and check its usage and costs before expanding. Track every request including failures, tokens, actual spend and remaining allowance as the campaign runs. After the first game and after each subsequent game, project the spend for the remaining campaigns using observed costs. Stop before exceeding either ceiling, on missing evidence or at a review gate.
- Walk these checks offline with dummy evidence when changing the protocol.

| Case | Expected result |
| --- | --- |
| No authorization | No launch or model request |
| Free route fails or loses zero pricing | No further calls or replacement |
| Usage or spend meter is lost | No further calls or unverified action |
| Projected spend exceeds either approved ceiling | No next campaign |
| Provider, model, cap, or tool trace mismatches | Stop and retain the error for review |
| Defeat at level 100 | One completed death and one reach at 100, zero victories or cap clears |

## Report one set at a time

| Field | What to record |
| --- | --- |
| Reproducibility | Commit SHA, runner and version (Pi version for Pi), selected prompt or rules hash, cap, board/move settings, thinking and pruning settings where applicable |
| Route | Requested and verified model/provider/endpoint, verification and pricing evidence, any mismatch |
| Authorization and usage | Approved counts, ceilings and gates, requested and attempted inference requests including failures, metered requests, input/output/cache tokens where available, actual cost and remaining allowance |
| Games and tools | Requested, attempted and completed campaigns, counts for each tool, deaths, lower-cap clears, level 100 victories, safety truncations, infrastructure failures and other errors |
| Levels and evidence | Distribution, mean and median level reached, separate clear counts, sample sizes and denominators, uncertainty and limitations |

Count a campaign attempt when its game starts. Track preflight or model-request failures separately. Completed games equal deaths plus clears below 100 plus level 100 victories. A death at 100 reached 100. Safety interruptions are truncations. Infrastructure or metering failures go in errors without double counting them as deaths or truncations. State which games contributed to each distribution and rate.

## Other checks

`npm run playtest:check` verifies TypeScript. Unit tests cover [single-campaign behavior](single-campaign.test.ts), [headless rules](headless.test.ts), [Decisions safeguards](decisions.test.ts), [the four roles](roles.test.ts), [the shared card catalog](shared-cards.test.ts), [gold and rerolls](economy.test.ts), [v4 checkpoints](checkpoint.test.ts) and [ability scoring](ability-score.test.ts).

`npm run smoke`, batch simulation helpers, [ability scoring](ability-score.ts), [paired diagnostics](paired-diagnostics.ts) and `node --import tsx playtest/redesign-diagnostics.ts` are offline diagnostics. Use a model for every decision in a playtest. Never invoke diagnostic batch helpers as a fallback or alongside an active campaign because they share game state. Ability scoring and paired diagnostics stay outside bot draft policy, enemy AI and tier odds.

See the [four-build diagnostic report](../docs/four-build/README.md) for seeded offline comparisons, limitations and reproduction steps.
