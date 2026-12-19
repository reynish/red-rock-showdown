# Red Rock Redemption Pi playtests

Every playtest runs the [project extension](../.pi/extensions/playtest.ts) in Pi. The model reads the current board, legal moves, hero powers, charge meters, enemy shields and team bonuses. It chooses every move, focus target, bounty, power and replacement. The [headless session](headless.ts) executes those choices in the game engine.

Use **DeepSeek Flash** by default. Use Pi’s direct `deepseek` provider, model `deepseek-flash`, at `https://api.deepseek.com`. Do not route Flash through a proxy or aggregator. Use another provider or model only for an explicitly requested comparison. Check availability with `pi --list-models deepseek` and verify credentials without printing them. Stop and report any configuration problem. Do not silently substitute another model or a bot.

Keep `DEEPSEEK_API_KEY` in the source checkout’s ignored `playtest/.env`. In a linked worktree, point `ENV_FILE` at that original file. Do not copy the file, print its contents or pass the key as a CLI argument. Check the active provider URL against [DeepSeek’s official model listing](https://api-docs.deepseek.com/quick_start/pricing/). Never use a proxy or another provider as a fallback.

## Run one campaign

From the repository root, set the requested cap explicitly. Use 100 for a full campaign. This example uses a single ephemeral Pi session and limits available tools to starting and playing one game.

```bash
ENV_FILE="$(git rev-parse --path-format=absolute --git-common-dir)/../playtest/.env"
CAP=100
PROVIDER=deepseek
MODEL=deepseek-flash
DEADEYE_SINGLE_CAMPAIGN=1 node --env-file="$ENV_FILE" "$(command -v pi)" --no-session --no-extensions --no-skills --no-context-files --no-mcp \
  --no-builtin-tools -e ./.pi/extensions/playtest.ts \
  --tools deadeye_new_run,deadeye_act \
  --provider "$PROVIDER" --model "$MODEL" --thinking off --mode json \
  --system-prompt "$(cat playtest/prompts/playtester-system.md)" \
  -p "Play exactly one campaign capped at level $CAP. Stop at defeat or cap clear."
```

With `DEADEYE_SINGLE_CAMPAIGN=1`, `deadeye_act` requires starting the campaign with `deadeye_new_run` first so an early state check cannot lock the default cap, and a repeated start returns the current observation without resetting the board. It also enables cache-friendly epoch context pruning via Pi's `context` hook (retaining the opening prompt and pruning to the last 2 turns whenever history exceeds 32 turns, keeping full traces on disk; set `DEADEYE_PRUNE_CONTEXT=0` to disable). Use a fresh Pi process for each campaign. If your Pi executable is a shell wrapper, pass the underlying Pi JavaScript entry point to Node.

For an explicit comparison, set `PROVIDER` and `MODEL` to the requested Pi identifiers. Keep the same observation settings and cap. Report each model separately. Use the [playtester prompt](prompts/playtester-system.md) and [Pi skill](../.pi/skills/playtest/SKILL.md) for the protocol.

## Verify each run

1. Respect the requested count, cap, spending limits and review gates. Count the first verification campaign toward the total. For multiple campaigns, use isolated sessions. Verify the first game's tool trace and cost before starting the remainder.
2. Inspect Pi JSON events for the actual endpoint, assistant provider, model, token usage and reported cost. Verify a single `deadeye_new_run` with the requested `maxLevel`, then model-generated `deadeye_act` calls. Set `includeBoard: true` and `maxMoves: 100` for complete legal choices in board order.
3. In combat the model selects `action: "move"`, a legal `index` and a living `targetIndex`. An omitted target retains focus. At drafts the model selects `action: "pick"` and an index from 0 to 2. For a matching color, select the indicated replacement slot even with open slots. New colors fill an open slot. With four powers, select a slot to replace or index −1 to keep. Never preselect a sequence of moves.
4. For long runs, use Pi's context hook to retain the current observation and instructions while discarding obsolete boards. Keep anonymized checkpoints with run identity, seed, decisions, outcome and usage. Resume interrupted campaigns from verified state without counting a fresh game. Never save credentials in reports.
5. Report attempts, completions, cap, model, tool usage, errors, costs and level distribution. Separate deaths, early cap clears, level 100 wins, truncations and infrastructure failures. Reaching level 100 alone is not victory. Include the mean and median level reached and uncertainty for rare outcomes.

## Other checks

`npm run playtest:check` verifies TypeScript. Unit tests exercise specific rules. The diagnostic helpers `deadeye_batch_sim`, `/playtest-sim`, `runBatchSimulation` and `stepAuto` use non-model policies. None qualifies as a playtest. Never invoke them as a fallback or alongside an active campaign because the harness shares game state.
