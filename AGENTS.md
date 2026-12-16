# AGENTS.md

Wild West Match-3 Tactical RPG (`Red Rock Redemption`) — Vite, TypeScript, Tailwind CSS v4, zero runtime dependencies.

## Commands

- `npm run dev` — local Vite dev server
- `npm run build` — `tsc --noEmit && tsc --noEmit -p tsconfig.playtest.json && vite build` (outputs to `dist/`)
- `npm run preview` — serve production `dist/`
- `npm run playtest:check` — headless playtest typecheck (`tsconfig.playtest.json`); run agent playtests & Monte Carlo sims via `.pi/extensions/playtest.ts` (see `playtest/README.md`)

## Gameplay and balance playtests

- Whenever you change gameplay mechanics or balance, simulate multiple games with the existing headless harness (see [playtest/README.md](playtest/README.md)). Use Pi's `deadeye_batch_sim` or call `runBatchSimulation` from `playtest/headless.ts`. A typecheck alone does not exercise gameplay.
- Start with 25 heuristic runs capped at level 15. If the results look good, run a separate 100-game final smoke test with the same settings. Report each batch separately. Adjust settings for additional runs as needed to exercise the changed mechanic. When feasible, run the previous version with the same settings for comparison.
- Share the results with the user. Include run count, level cap, bot policy, tier preference, and relevant outcomes such as win rate at the cap, average level reached or deaths by level. Explain what changed relative to the baseline, what it suggests for balance, and any limitations such as random variation, bot behavior or too few runs reaching the affected level.

## Structure (`src/`)

- `types.ts` — shared types and constants (`8x7` board, 6 tile types, endless `5`-level stages via `POWER_UNLOCK_INTERVAL = 5`, `3` hero power slots, `AbilityTier` 1–3)
- `engine/` — `state.ts` (store + speed-scaled/instant `wait`), `board.ts` (grid/match/gravity), `actions.ts` (damage/heal/board blast), `combat.ts` (turn/cascade loop + endless 5-level stage progression, add/replace power drafts & bounty rewards), `ai.ts` (enemy move scoring)
- `data/` — `abilities.ts` (Tier I–III hero powers with stage-scaled draft odds), `enemies.ts` (Stage 1 0-power drifters -> Stage 2 1-power outlaws -> Stage 3+ multi-power elites & endless stage bosses), `bounties.ts`
- `ui/` — `hud.ts` (5-pip current-stage banner with `BEST` tracker + 3-slot tiered ability tray), `board-view.ts` (click/drag swap input), `fx.ts` (animations/callouts), `modals.ts` (bounty, add/replace power draft, field guide & endless end modals) — all guarded with headless DOM/window checks
- `graphics/` — inline SVG art (`backdrop.ts`, `hero-sprites.ts`, `enemy-sprites.ts` with 9 palettes, `tiles.ts`)
- `audio/sound-fx.ts` — Web Audio API synthesizer (window-guarded for headless Node runs)
- `styles/main.css` — `@import "tailwindcss";` + western wood/comic theme

## Conventions

- The important thing is that **synergies work automatically**, regardless of when powers trigger.

- Keep README.md current in the same change as any gameplay, balance, UI, architecture or workflow change. Verify reward and ability tables against the implementation, including values, limits and availability.

- Keep module imports acyclic: `types -> state -> board/ui -> actions -> data -> modals -> combat -> main`.
- Preserve `typeof document === 'undefined'` / `typeof window === 'undefined'` guards in `ui/` and `audio/` so `engine/` runs headlessly in Node.
- Keep `base: './'` in `vite.config.ts` for GitHub Pages asset paths.
- Run `npm run build` before committing; pushes to `main` auto-deploy `dist/` via `.github/workflows/deploy-pages.yml`.

## CI and release checklist

- Use Node 22 and `npm ci`. Run `npm test` and `npm run build` before committing. Keep regression tests deterministic.
- For gameplay or balance changes run `npm run smoke` and review both batches as described above. GitHub Actions also runs both on every PR and main build. Inspect the job summary before merging.
- For release changes verify `RELEASE_BUILD=true npm run build` twice with full history. Compare the Field Guide and game-version meta tag against package major.minor and `git rev-list --count HEAD`. Preserve main history and avoid automated version commits.
- Check the PR with `gh pr checks`. Only the current main commit may deploy through the gated Pages job.
