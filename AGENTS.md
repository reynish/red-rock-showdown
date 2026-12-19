# AGENTS.md

Wild West Match-3 Tactical RPG (`Red Rock Redemption`) — Vite, TypeScript, Tailwind CSS v4, zero runtime dependencies.

## Commands

- `npm run dev` — local Vite dev server
- `npm run build` — `tsc --noEmit && tsc --noEmit -p tsconfig.playtest.json && vite build` (outputs to `dist/`)
- `npm run preview` — serve production `dist/`
- `npm run playtest:check` — headless playtest typecheck (`tsconfig.playtest.json`); run model-driven Pi playtests via `.pi/extensions/playtest.ts` (see `playtest/README.md`)

## Gameplay and balance playtests

- For every playtest, including after gameplay or balance changes, use the real [Pi harness](playtest/README.md) with `.pi/extensions/playtest.ts`. Default to direct DeepSeek Flash (`deepseek/deepseek-flash`). Use another model only when explicitly requested, and report comparisons separately.
- Use the official `https://api.deepseek.com` endpoint for Flash. Load `DEEPSEEK_API_KEY` securely from the ignored `playtest/.env` in the source checkout. Never print, log, copy or commit secrets. Stop if direct access is unavailable.
- Have the selected model choose every move, target, bounty, power and replacement or keep decision from the current observation. Use `deadeye_new_run` and `deadeye_act`. Never substitute heuristic or random batches, direct simulation, autoplay, scripted choices, unit tests or typechecks for a playtest.
- Use `DEADEYE_SINGLE_CAMPAIGN=1` in each isolated Pi campaign. Honor the requested campaign count and level cap exactly. Set the cap explicitly. Count verification games toward the total. Respect budgets and review gates. Verify the actual endpoint, provider, model, cap and tool calls on the first game before expanding. Track usage and cost. If blocked, report the problem without silently switching models or methods.
- Report each set separately with model, settings, attempts, completed games, deaths, cap clears, level 100 victories, truncations and errors. Distinguish reaching a level from clearing it. Include mean level reached, relevant distributions, comparisons and limitations. Never count failed requests or interrupted games as deaths.

## Structure (`src/`)

- `types.ts` — shared types and constants (`8x7` board, 6 tile types, 20 `5`-level stages via `POWER_UNLOCK_INTERVAL = 5`, `4` hero power slots, `AbilityTier` 1–3)
- `engine/` — `state.ts` (sole durable `GameState` store + speed-scaled/instant `wait` + runtime resolution epoch), `board.ts` (grid/match/gravity), `actions.ts` (damage/heal/board blast), `turn.ts` / `match.ts` / `stage.ts` / `run.ts` (pure nested lifecycle transitions returning ordered writes/effects), `combat.ts` (adapter wiring all four machines into browser & headless entry points via `bootGame`, `attemptSwap`, drafts, `resetGame` and `playAgain`), `checkpoint.ts` (v1 saves using `stage.ts` derivation), `ai.ts` (enemy move scoring)
- `data/` — `abilities.ts` (Tier I–III shared powers with fixed draft odds), `enemies.ts` (Stage 1 0-power drifters -> Stage 2 1-power outlaws -> Stage 3+ multi-power elites & stage bosses), `bounties.ts`
- `ui/` — `hud.ts` (5-pip current-stage banner with `BEST` tracker + 4-slot tiered ability tray), `board-view.ts` (click/drag swap input), `fx.ts` (animations/callouts), `modals.ts` (bounty, add/replace power draft, field guide & victory/defeat modals) — all guarded with headless DOM/window checks
- `graphics/` — inline SVG art (`backdrop.ts`, `hero-sprites.ts`, `enemy-sprites.ts` with 9 palettes, `tiles.ts`)
- `audio/sound-fx.ts` — Web Audio API synthesizer (window-guarded for headless Node runs)
- `styles/main.css` — `@import "tailwindcss";` + western wood/comic theme

## Conventions

- Keep a single shared catalog. Hero and enemy cards must use identical IDs, costs, charge, overflow, direct effects, support and caster stat rules. No enemy-only cards. Resolve support and fresh durable duel stat boosts (`abilityMult`, `maxHp`) across the ready wave before direct effects in either slot order, including support between living allies (while keeping each duel boost isolated to its caster).
- Each color has nine Tier I cards (one direct, four directional support, four duel boosts), all three distinct two-property combinations at Tier II and all three properties at Tier III. Apply each card’s durable stat boost once per duel across the ready wave before direct effects. Single-use next-hit boosts (`nextAttack` +50% outgoing, `nextDefense` −50% incoming before shield) arm after the granting cast finishes, apply once to the first subsequent eligible skull or ability hit, keep at most one pending charge per type per caster tracked to its source card ID, refresh hero/enemy trays on arm and consume, and clear unused charges along with all duel boosts before rewards without changing permanent progression (pre-#22 v1 combat saves unwind temporary +4 ATK / 10% DR offsets once on decode).
- Test every card on both sides, including charge and overflow, support order, damage reduction, provisional HP and duel resets.

- Update README.md in the same change as gameplay, balance, UI, architecture or workflow changes. Check commands against package scripts and verify card counts, properties, pair matrix, rewards, costs, limits and availability against the implementation.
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
