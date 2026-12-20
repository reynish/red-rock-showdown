# Red Rock Redemption Pi playtests

Every playtest runs the [project extension](../.pi/extensions/playtest.ts) in Pi. The model reads the current board, legal moves, hero powers, charge meters, enemy shields and team bonuses. It chooses every move, focus target, bounty, power and replacement. The [headless session](headless.ts) executes those choices in the game engine.

Use **DeepSeek Flash through OpenRouter** by default. Use Pi’s `openrouter` provider with model `~deepseek/deepseek-flash-latest`. Pi configures the official `https://openrouter.ai/api/v1` endpoint automatically for this provider. Use another provider or model only for an explicitly requested comparison. Check availability with `pi --list-models deepseek-flash-latest` and verify credentials without printing them. Stop and report any configuration problem. Do not silently substitute another model, provider or bot.

Keep `OPENROUTER_API_KEY` in the source checkout’s ignored `playtest/.env` or its private Orca-created worktree copy, or use Pi’s saved OpenRouter credentials. Check readiness with `pi auth check --provider openrouter --json`. If the env file is unavailable in a linked worktree, point `ENV_FILE` at the original file. Never print its contents, pass the key as a CLI argument or commit it. Verify the active provider URL against [OpenRouter’s API documentation](https://openrouter.ai/docs/quickstart). Never fall back to another provider.

## Run one campaign

From the repository root, set the requested cap explicitly. Use 100 for a full campaign. This example uses a single ephemeral Pi session and limits available tools to starting and playing one game.

```bash
ENV_FILE="$(git rev-parse --path-format=absolute --git-common-dir)/../playtest/.env"
CAP=100
PROVIDER=openrouter
MODEL='~deepseek/deepseek-flash-latest'
DEADEYE_SINGLE_CAMPAIGN=1 node --env-file="$ENV_FILE" "$(command -v pi)" --no-session --no-extensions --no-skills --no-context-files --no-mcp \
  --no-builtin-tools -e ./.pi/extensions/playtest.ts \
  --tools deadeye_new_run,deadeye_act \
  --provider "$PROVIDER" --model "$MODEL" --thinking off --mode json \
  --system-prompt "$(cat playtest/prompts/playtester-system.md)" \
  -p "Play exactly one campaign capped at level $CAP. Stop at defeat or cap clear."
```

With `DEADEYE_SINGLE_CAMPAIGN=1`, `deadeye_act` requires starting the campaign with `deadeye_new_run` first so an early state check cannot lock the default cap, and a repeated start returns the current observation without resetting the board. It also enables cache-friendly epoch context pruning via Pi's `context` hook (retaining the opening prompt and pruning to the last 2 turns whenever history exceeds 32 turns, keeping full traces on disk; set `DEADEYE_PRUNE_CONTEXT=0` to disable). Use a fresh Pi process for each campaign. If your Pi executable is a shell wrapper, pass the underlying Pi JavaScript entry point to Node.

For an explicit comparison, set `PROVIDER` and `MODEL` to the requested Pi identifiers. Use `deepseek/deepseek-v4.1-flash-1214` for the 2026-12-14 DeepSeek release and `qwen/qwen4-35b-a3b` for the 2026-12-03 Qwen release; OpenRouter’s longer dated names are canonical aliases, not the IDs in Pi’s chat catalog. Both support `--thinking off`. Keep the same observation settings and cap. Set `DEADEYE_MAX_DECISIONS=200` when a hard gameplay-decision limit is required. Report each model separately. Use the [playtester prompt](prompts/playtester-system.md) and [Pi skill](../.pi/skills/playtest/SKILL.md) for the protocol.

## Decision models

Jev and Gemini Decision return typed judgments instead of assistant tool calls. Use the classifier driver in the same Pi extension; it supplies structured observations and one typed choice covering every legal move/target or draft/replacement/keep combination, validates the answer, and then calls the existing controller. Do not pass classifier IDs to the chat-model command above.

```bash
MODEL='qwen/qwen4-35b-a3b'
DEADEYE_SINGLE_CAMPAIGN=1 node --env-file="$ENV_FILE" "$(command -v pi)" --no-session --no-extensions --no-skills --no-context-files --no-mcp \
  --no-builtin-tools -e ./.pi/extensions/playtest.ts \
  --provider openrouter --model "$MODEL" --mode json \
  -p "/playtest-classifier ~typesafe/jev-latest 100 200"
```

The startup chat model initializes Pi but receives no prompt and incurs no chat inference. The command arguments are the OpenRouter classifier ID, level cap and maximum gameplay decisions. The classifier defaults to Jev when called without arguments. Use `~google/gemini-decision-latest` for Gemini Decision. The driver records provider-reported usage, cumulative cost and elapsed wall time after decisions 10, 100 and 200 when reached. Classifier failures, invalid answers and decision-limit stops are reported separately from deaths. Do not set a thinking level for classifiers.

Gemini Decision 2 accepts 2–255 choices per question. The driver uses separate move and target questions where needed to stay within that limit. When only one legal action exists, it offers explicit execute and `end_campaign` choices; a model-selected stop is reported as `model_stop` rather than a death or infrastructure error.

For chat-model cost comparisons, accumulate assistant usage through each successful mutating `deadeye_act`. Count moves and draft picks toward N, include inspection and rejected-call spending in cumulative cost, and record cost and elapsed wall time at decisions 10, 100 and 200. This compares spend and latency for completed gameplay decisions rather than treating `deadeye_new_run` or state inspection as a turn.

## Verify each run

1. Respect the requested count, cap, spending limits and review gates. Count the first verification campaign toward the total. For multiple campaigns, use isolated sessions. Verify the first game's tool trace and cost before starting the remainder.
2. For chat models, inspect Pi JSON events for the actual endpoint, assistant provider, model, token usage and reported cost. Verify a single `deadeye_new_run` with the requested `maxLevel`, then model-generated `deadeye_act` calls. Set `includeBoard: true` and `maxMoves: 100` for complete legal choices in board order. For classifiers, inspect `deadeye-classifier-start`, checkpoint and final custom events; verify the requested model and caps, valid typed choices, cumulative usage and terminal telemetry.
3. In combat the chat model selects `action: "move"`, a legal `index` and a living `targetIndex`. An omitted target retains focus. At drafts it selects `action: "pick"` and an index from 0 to 2. For a matching color, set `replaceSlot` to the indicated slot even with open slots. New colors fill an open slot. With four powers, set `replaceSlot` to a slot from 0 to 3 or use index −1 to keep. Missing indices and multiple game actions from one assistant response are rejected. A classifier must select one of the enumerated typed-choice keys before its action executes. Never preselect a sequence of moves.
4. For long runs, use Pi's context hook to retain the current observation and instructions while discarding obsolete boards. Keep anonymized checkpoints with run identity, seed, decisions, outcome and usage. Resume interrupted campaigns from verified state without counting a fresh game. Never save credentials in reports.
5. Report attempts, completions, cap, model, tool usage, errors, costs and level distribution. Separate deaths, early cap clears, level 100 wins, truncations and infrastructure failures. Reaching level 100 alone is not victory. Include the mean and median level reached and uncertainty for rare outcomes.

## Other checks

`npm run playtest:check` verifies TypeScript. Unit tests exercise specific rules. The diagnostic helpers `deadeye_batch_sim`, `/playtest-sim`, `runBatchSimulation` and `stepAuto` use non-model policies. None qualifies as a playtest. Never invoke them as a fallback or alongside an active campaign because the harness shares game state.
