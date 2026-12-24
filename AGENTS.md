# AGENTS.md

Wild West Match-3 Tactical RPG (`Red Rock Redemption`) — Vite, TypeScript, Tailwind CSS v4, zero runtime dependencies.

## Commands

Use Node 22. Install dependencies manually with `npm ci` when working in a checkout with setup hooks disabled. Orca setup runs `npm ci` and waits for it to finish. Keep discovery and copying of credential files out of setup.

- `npm run dev` starts Vite. `npm run preview` serves the production build.
- `npm run build` typechecks `src/`, typechecks `src/` and `playtest/` together, then builds to `dist/`. `npm run playtest:check` runs the second typecheck. Both TypeScript configs exclude `.pi/`.
- `npm test` runs all regression tests. Run a single file with `node --import tsx --test playtest/analytics.test.ts`.
- `npm run smoke` runs offline heuristic diagnostics.
- `npm run playtest:decisions` is the default entry point for requested model-driven campaigns. Follow the [model-driven playtest guide](playtest/README.md) before launching it.
- `node --import tsx playtest/redesign-diagnostics.ts` runs offline catalog and campaign diagnostics. Pass `all`, `solo`, `pack`, `progression` or `economy` to select the section.
- `node --import tsx playtest/four-build-diagnostics.ts presets 30` runs offline preset diagnostics. Other modes are `campaign`, `solo` and `fixtures`.
- `python3 scripts/measure-traces.py <trace-dir> <output.json>` — ingest numbered campaign traces into curve measurements JSON (stdlib Python 3; defaults: 40 traces, levels 1–100)

## Gameplay and balance playtests

- Follow the [canonical playtest guide](playtest/README.md) for every model-driven playtest. Spend defaults to **$0**, including after gameplay and balance changes. When model-driven playtesting is requested, use OpenRouter Decisions with `perplexity/pplx-decider-flash-v1.3:free` pinned to Perplexity. Verify fresh pricing and the provider and model lock before each set. Disable chat fallback, paid fallback and model or provider substitution. Stop if credentials or quota are unavailable, the route cannot be verified, or current pricing cannot be confirmed at $0.
- Paid routes require separate, explicit user approval for the model and route, campaign count, level cap, total and per-campaign dollar ceilings, and review gates. The paid default under such approval is direct `deepseek/deepseek-flash` at `https://api.deepseek.com`. Require an external hard stop that covers in-flight costs, current pricing and metering. Stop when any of these are unavailable or a ceiling or review gate would be crossed. Paid failures do not authorize retries, replacement games or expansion.
- Follow the protocol for credential access. For approved direct DeepSeek runs, resolve the source checkout's ignored `playtest/.env` through the common Git directory. Stop on ambiguous paths or conflicting inherited credentials. Keep keys out of copies, logs, arguments and commits.
- Run one campaign per invocation with the explicit requested cap (1–100), `includeBoard: true` and `maxMoves: 100`. The Decisions CLI sets these options and enforces single-campaign mode. For approved Pi runs, set `DEADEYE_SINGLE_CAMPAIGN=1` and use the project extension with only `deadeye_new_run` and `deadeye_act` enabled, built-ins disabled, JSON mode, thinking off and the pruning setting recorded. Have the model choose every move, target, bounty, power, replacement, Keep and reroll from observations. Keep smoke, tests and heuristic diagnostics offline and report them separately.
- Verify the route, provider, model, cap, tool calls and cost on the first campaign before expansion. Count verification against the requested campaign count. Track all requests, including failures, tokens, spend and remaining allowance. Reproject cost after each campaign during approved paid work.
- Report each set separately with SHA, runner version where applicable, prompt or rules hash, settings, route evidence, requested, attempted and completed campaigns, tool calls, usage and cost, deaths, lower cap clears, level 100 victories, truncations and errors. Include level distributions, mean and median level reached, denominators, uncertainty and limitations. Reaching level 100 can end in death. Completed campaigns are deaths, lower cap clears and level 100 victories. Track interrupted campaigns and infrastructure failures separately.

### Playtest evidence, charts and freshness

- Every playtest set that feeds the balance charts must have a provenance record in `playtest/curve-manifest.json`: run date, tested SHA/version (`baseSha`), decision model (or heuristic policy + persona/weights), seed set, settings, per-level sample sizes, failures/truncations, scope and provenance (`source`, labels).
- Calibration freeze: `playtest/enemy-curve.ts` parameters and the retired anchors are frozen tuning inputs (`calibration.status: "frozen"`), kept distinct from measurements; ingesting new runs refreshes data and charts only, never tuning inputs.
- Scoping: partial, smoke, older-base or incompatible runs must carry explicit labels (e.g. `"partial"`, `"smoke"`, `"historical:<sha>"`, `"incompatible"`) and must never silently replace comparable evidence; a smaller or capped run set cannot overwrite a full-campaign baseline.
- Staleness: gameplay or data changes that invalidate measurements (engine tables, abilities, board rules) require setting `measurements.stale` to `true` in the manifest (with `"stale"` or `"historical"` in `labels` when engine tables changed) and labeling dependent charts/README numbers stale or historical until a new comparable run set is ingested.
- Commands (run and test in this order when refreshing evidence): ingest `python3 scripts/measure-traces.py <trace-dir> playtest/curve-measurements.json`; refresh charts `npx tsx playtest/balance-charts.ts`; update manifest hashes `npx tsx playtest/evidence-freshness.ts --update`; verify `npx tsx playtest/evidence-freshness.ts` and `npm test`; build `npm run build`. Commit measurements, regenerated charts, `playtest/curve-manifest.json` and README updates together with the provenance summary in the commit message.
- Limits: freshness checks cover committed artifacts only; externally-run playtests that were never ingested are invisible to them. The current baseline's original adapter wall-clock timestamps were not preserved, so its `runDate` is the base-SHA merge date (see `runDateNote`).


## Structure

- `src/types.ts` defines the 8×7 board, six tile types, four ability colors, five-level stages, three hero power slots and shared combat types and constants.
- `src/engine/` holds the game state, board, status effects, combat actions, AI and lifecycle. `state.ts` owns `GameState`, active-side charge, speed-scaled or instant waits and the resolution epoch. `turn.ts`, `match.ts`, `stage.ts` and `run.ts` return ordered writes and effects. `combat.ts` applies them for browser and headless entry points. `power-amount.ts` handles power scaling, Weak and Regeneration math. `random.ts` supplies scoped random draws and seeded draws for presets and diagnostics.
- `src/engine/checkpoint.ts` validates release-scoped v4 saves. `storage.ts` wraps browser storage and `scores.ts` handles finished-run scores. `src/version.ts` exposes the version injected by Vite for checkpoints, the UI and analytics.
- `src/data/` holds the shared ability catalog and draft rules, enemy waves, bounties and four-build presets in `playtest-builds.ts`.
- `src/ui/` contains the HUD, board inputs, match UI, hero display, animations, modals, settings and analytics. Preserve the DOM and window guards in UI and `src/audio/sound-fx.ts` so the engine can run headlessly.
- `src/graphics/` provides filtered WebP character sprites, WebP power icons and SVG tiles. The street backdrop is CSS and WebP. `src/styles/main.css` imports Tailwind, and `cast.css` and `match.css` cover cast and match effects.
- `index.html` loads `src/main.ts`, the browser entry point. `vite.config.ts` configures the build and version metadata. `build/sw.js` is the offline service worker source. Keep `base: './'` for GitHub Pages asset paths.
- `playtest/headless.ts` exposes the headless game, `playtest/pi-controller.ts` adapts it to the tools used by `playtest/decisions.ts` and the Pi extension at `.pi/extensions/playtest.ts`.

Keep runtime imports acyclic. With arrows from importer to dependency, examples include `run → stage`, `stage → match` and `stage → data/abilities`, `state → match`, `data/abilities → ui/hud` and `data/abilities → audio/sound-fx`, and `ui/settings → combat`. The Run, Stage, Match and Turn lifecycle nesting describes transition behavior independently of the module graph.

## Conventions

- Keep a single shared catalog of 42 cards across four ability colors: Red `dynamite`, Blue `tonic`, Green `cactus`, Purple `star` — three Red, three Blue, four Green and four Purple cards per tier (Gold is run currency for draft rerolls, never an ability color). Hero and enemy cards must use identical IDs, costs, charge, overflow, direct effects and caster stat rules. No enemy-only cards, first-cast stat boosts, directional colour support or alternate blast-focus variants.
- Each card fires once per cast pass and retains overflow up to `max - 1`; powers newly readied by Red-blast captures fire in the next pass, which bounds Red self-charge to one cast per pass. Heroes equip up to three cards (`MAX_HERO_POWERS = 3`), one per color. Dynamite blasts (2×2 / 3×3 / 4×4) pick the most-skull window with row-major tie-breaks and deal 15% ATK per captured skull plus 5% ATK per other captured tile to each living opponent before modifiers; captures charge the active side's eligible colours once and award player gold once (capped), without a bonus skull attack or extra turns. Expire shield and unused statuses before rewards without changing permanent progression. Keep `playtest/ability-score.ts` and paired diagnostics out of bot draft policy, enemy AI and tier odds.
- Test every card on both sides, including charge and overflow, cast order, bounded self-charge, Guard mitigation, skull ties and zero-skull boards, and duel resets.

- Update [README.md](README.md) in the same change as gameplay, balance, UI, architecture or workflow changes. Keep this guide, the [model-driven playtest guide](playtest/README.md), the [skill](.pi/skills/playtest/SKILL.md) and the [system prompt](playtest/prompts/playtester-system.md) in sync when their shared rules change. Check commands against package scripts and verify card counts, properties, rewards, costs, limits and availability against the implementation. The README card-table regression test checks costs, base effects and theoretical scores against the shared catalog and diagnostic scoring.
- Whenever lifecycle terminology, states, transitions, guards, or persistence behavior change, update the Mermaid `stateDiagram-v2` diagrams in `README.md` (`Run`, `Stage`, `Match`, and `Turn` state diagrams) and the lifecycle regression tests (`playtest/turn.test.ts`, `playtest/match.test.ts`, `playtest/stage.test.ts`, `playtest/run.test.ts`, `playtest/lifecycle.test.ts`) in the same change.

## CI and release checklist

- Use Node 22 and `npm ci`. Run `npm test` and `npm run build` before committing. Keep regression tests deterministic.
- For gameplay or balance changes run `npm run smoke`. CI runs unseeded batches of 25 and then 100 heuristic games capped at level 15 with any tier. Compare completed denominators, variation across batches and reported 120-turn-per-level truncations. A stall fails the diagnostic, and the CI smoke step fails on its ten-minute timeout. Review both batch summaries before merging.
- For release changes run `RELEASE_BUILD=true npm run build` twice with full Git history. In each build, check the Field Guide and HTML `game-version` meta tag against package major.minor and `git rev-list --count HEAD` in `major.minor.commit-count` format. Preserve main history and avoid automated version commits.
- Check the PR with `gh pr checks`. The [Pages workflow](.github/workflows/deploy-pages.yml) deploys `dist/` after a successful non-PR build on `main` and checks that the built commit is still current on `main`.
