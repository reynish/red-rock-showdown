# AGENTS.md

Wild West Match-3 Tactical RPG (`Red Rock Redemption`) — Vite, TypeScript, Tailwind CSS v4, zero runtime dependencies.

## Commands

- `npm run dev` — local Vite dev server
- `npm run build` — `tsc --noEmit && tsc --noEmit -p tsconfig.playtest.json && vite build` (outputs to `dist/`)
- `npm run preview` — serve production `dist/`
- `npm run playtest:check` — headless playtest typecheck (`tsconfig.playtest.json`); run model-driven Pi playtests via `.pi/extensions/playtest.ts` (see `playtest/README.md`)
- `python3 scripts/measure-traces.py <trace-dir> <output.json>` — ingest numbered campaign traces into curve measurements JSON (stdlib Python 3; defaults: 40 traces, levels 1–100)

## Gameplay and balance playtests

- For every playtest, including after gameplay or balance changes, use the real [Pi harness](playtest/README.md) with `.pi/extensions/playtest.ts`. Default to direct DeepSeek Flash (`deepseek/deepseek-flash`). Use another model only when explicitly requested, and report comparisons separately.
- Use the official `https://api.deepseek.com` endpoint for Flash. Load `DEEPSEEK_API_KEY` securely from the ignored `playtest/.env` in the source checkout. Never print, log, copy or commit secrets. Stop if direct access is unavailable.
- Have the selected model choose every move, target, bounty, power and replacement or keep decision from the current observation. Use `deadeye_new_run` and `deadeye_act`. Never substitute heuristic or random batches, direct simulation, autoplay, scripted choices, unit tests or typechecks for a playtest.
- Use `DEADEYE_SINGLE_CAMPAIGN=1` in each isolated Pi campaign. Honor the requested campaign count and level cap exactly. Set the cap explicitly. Count verification games toward the total. Respect budgets and review gates. Verify the actual endpoint, provider, model, cap and tool calls on the first game before expanding. Track usage and cost. If blocked, report the problem without silently switching models or methods.
- Report each set separately with model, settings, attempts, completed games, deaths, cap clears, level 100 victories, truncations and errors. Distinguish reaching a level from clearing it. Include mean level reached, relevant distributions, comparisons and limitations. Never count failed requests or interrupted games as deaths.

### Playtest evidence, charts and freshness

- Every playtest set that feeds the balance charts must have a provenance record in `playtest/curve-manifest.json`: run date, tested SHA/version (`baseSha`), decision model (or heuristic policy + persona/weights), seed set, settings, per-level sample sizes, failures/truncations, scope and provenance (`source`, labels).
- Calibration freeze: `playtest/enemy-curve.ts` parameters and the retired anchors are frozen tuning inputs (`calibration.status: "frozen"`), kept distinct from measurements; ingesting new runs refreshes data and charts only, never tuning inputs.
- Scoping: partial, smoke, older-base or incompatible runs must carry explicit labels (e.g. `"partial"`, `"smoke"`, `"historical:<sha>"`, `"incompatible"`) and must never silently replace comparable evidence; a smaller or capped run set cannot overwrite a full-campaign baseline.
- Staleness: gameplay or data changes that invalidate measurements (engine tables, abilities, board rules) require setting `measurements.stale` to `true` in the manifest (with `"stale"` or `"historical"` in `labels` when engine tables changed) and labeling dependent charts/README numbers stale or historical until a new comparable run set is ingested.
- Commands (run and test in this order when refreshing evidence): ingest `python3 scripts/measure-traces.py <trace-dir> playtest/curve-measurements.json`; refresh charts `npx tsx playtest/balance-charts.ts`; update manifest hashes `npx tsx playtest/evidence-freshness.ts --update`; verify `npx tsx playtest/evidence-freshness.ts` and `npm test`; build `npm run build`. Commit measurements, regenerated charts, `playtest/curve-manifest.json` and README updates together with the provenance summary in the commit message.
- Limits: freshness checks cover committed artifacts only; externally-run playtests that were never ingested are invisible to them. The current baseline's original adapter wall-clock timestamps were not preserved, so its `runDate` is the base-SHA merge date (see `runDateNote`).

## Structure (`src/`)

- `types.ts` — shared types and constants (`8x7` board, 6 tile types, 4 ability colors, 20 `5`-level stages via `POWER_UNLOCK_INTERVAL = 5`, `3` hero power slots, `AbilityTier` 1–3, statuses, gold/reroll constants)
- `engine/` — `state.ts` (sole durable `GameState` store + active-side charge + speed-scaled/instant `wait` + runtime resolution epoch), `board.ts` (grid/match/gravity), `effects.ts` (status helpers + combat effect event bus), `actions.ts` (status-aware damage/heal/shield/Guard/skull-focused Red blasts with capture charge/gold awards), `turn.ts` / `match.ts` / `stage.ts` / `run.ts` (pure nested lifecycle transitions returning ordered writes/effects), `combat.ts` (adapter wiring all four machines into browser & headless entry points via `bootGame`, `attemptSwap`, drafts, `rerollPowerDraft`, `resetGame` and `playAgain`), `checkpoint.ts` (v4 saves scoped to the current game release), `ai.ts` (enemy move scoring)
- `data/` — `abilities.ts` (42 Tier I–III shared powers with fixed draft odds and matching-colour slot rules), `enemies.ts` (Stage 1 0-power drifters -> Stage 2 1-power outlaws -> Stage 3+ multi-power elites & stage bosses), `bounties.ts`
- `ui/` — `hud.ts` (5-pip current-stage banner with `BEST` tracker + gold wallet + 3-slot tiered ability tray & status badges), `board-view.ts` (click/drag swap input), `fx.ts` (animations/callouts), `modals.ts` (bounty, power draft with paid reroll, field guide & victory/defeat modals) — all guarded with headless DOM/window checks
- `graphics/` — inline SVG art (`backdrop.ts`, `hero-sprites.ts`, `enemy-sprites.ts` with 9 palettes, `tiles.ts`)
- `audio/sound-fx.ts` — Web Audio API synthesizer (window-guarded for headless Node runs)
- `styles/main.css` — `@import "tailwindcss";` + western wood/comic theme

## Conventions

- Keep a single shared catalog of 42 cards across four ability colors: Red `dynamite`, Blue `tonic`, Green `cactus`, Purple `star` — three Red, three Blue, four Green and four Purple cards per tier (Gold is run currency for draft rerolls, never an ability color). Hero and enemy cards must use identical IDs, costs, charge, overflow, direct effects and caster stat rules. No enemy-only cards, first-cast stat boosts, directional colour support or alternate blast-focus variants.
- Each card fires once per cast pass and retains overflow up to `max - 1`; powers newly readied by Red-blast captures fire in the next pass, which bounds Red self-charge to one cast per pass. Heroes equip up to three cards (`MAX_HERO_POWERS = 3`), one per color. Dynamite blasts (2×2 / 3×3 / 4×4) pick the most-skull window with row-major tie-breaks and deal 15% ATK per captured skull plus 5% ATK per other captured tile to each living opponent before modifiers; captures charge the active side's eligible colours once and award player gold once (capped), without a bonus skull attack or extra turns. Expire shield and unused statuses before rewards without changing permanent progression. Keep `playtest/ability-score.ts` and paired diagnostics out of bot draft policy, enemy AI and tier odds.
- Test every card on both sides, including charge and overflow, cast order, bounded self-charge, Guard mitigation, skull ties and zero-skull boards, and duel resets.

- Update README.md in the same change as gameplay, balance, UI, architecture or workflow changes. Check commands against package scripts and verify card counts, properties, rewards, costs, limits and availability against the implementation.
- Whenever lifecycle terminology, states, transitions, guards, or persistence behavior change, update the Mermaid `stateDiagram-v2` diagrams in `README.md` (`Run`, `Stage`, `Match`, and `Turn` state diagrams) and the lifecycle regression tests (`playtest/turn.test.ts`, `playtest/match.test.ts`, `playtest/stage.test.ts`, `playtest/run.test.ts`, `playtest/lifecycle.test.ts`) in the same change.

- Keep module imports acyclic: `types -> match -> stage -> run` and `types -> turn`; `types -> state -> board/ui -> actions -> data -> modals -> combat -> main`.
- Preserve `typeof document === 'undefined'` / `typeof window === 'undefined'` guards in `ui/` and `audio/` so `engine/` runs headlessly in Node.
- Keep `base: './'` in `vite.config.ts` for GitHub Pages asset paths.
- Pushes to `main` auto-deploy `dist/` via `.github/workflows/deploy-pages.yml`.

## CI and release checklist

- Use Node 22 and `npm ci`. Run `npm test` and `npm run build` before committing. Keep regression tests deterministic.
- For gameplay or balance changes run `npm run smoke` and review the separate 25 and 100 heuristic batches capped at 15. These CI diagnostics are separate from Pi playtests. GitHub Actions also runs both on every PR and main build. Inspect the job summary before merging.
- For release changes verify `RELEASE_BUILD=true npm run build` twice with full history. Compare the Field Guide and game-version meta tag against package major.minor and `git rev-list --count HEAD`. Preserve main history and avoid automated version commits.
- Check the PR with `gh pr checks`. Only the current main commit may deploy through the gated Pages job.
