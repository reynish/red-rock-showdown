# AGENTS.md

Wild West Match-3 Tactical RPG (`Deadeye Duel`) — Vite, TypeScript, Tailwind CSS v4, zero runtime dependencies.

## Commands

- `npm run dev` — local Vite dev server
- `npm run build` — `tsc --noEmit && vite build` (outputs to `dist/`)
- `npm run preview` — serve production `dist/`
- `npm run playtest:sim` — run fast headless Monte Carlo balance simulations
- `npm run playtest:repl` — headless playtest REPL (`--json` for agent harnesses; see `playtest/README.md` & `.pi/extensions/playtest.ts`)
- `npm run playtest:agents` — stateless multi-persona LLM playtest runner (`tsx playtest/llm_runner.ts`; GUNSLINGER/BULWARK/DEPUTY personas defined, default `--agents balanced` runs all games with DEPUTY for now; auto-loads `.env`)

## Structure (`src/`)

- `types.ts` — shared types and constants (`8x7` board, 6 tile types, endless `5`-level stages via `POWER_UNLOCK_INTERVAL = 5`, `3` hero power slots, `AbilityTier` 1–3)
- `engine/` — `state.ts` (store + speed-scaled/instant `wait`), `board.ts` (grid/match/gravity), `actions.ts` (damage/heal/board blast), `combat.ts` (turn/cascade loop + endless 5-level stage progression, add/replace power drafts & bounty rewards), `ai.ts` (enemy move scoring)
- `data/` — `abilities.ts` (Tier I–III hero powers with stage-scaled draft odds), `enemies.ts` (Stage 1 0-power drifters -> Stage 2 1-power outlaws -> Stage 3+ multi-power elites & endless stage bosses), `bounties.ts`
- `ui/` — `hud.ts` (5-pip current-stage banner with `BEST` tracker + 3-slot tiered ability tray), `board-view.ts` (click/drag swap input), `fx.ts` (animations/callouts), `modals.ts` (bounty, add/replace power draft, field guide & endless end modals) — all guarded with headless DOM/window checks
- `graphics/` — inline SVG art (`backdrop.ts`, `hero-sprites.ts`, `enemy-sprites.ts` with 9 palettes, `tiles.ts`)
- `audio/sound-fx.ts` — Web Audio API synthesizer (window-guarded for headless Node runs)
- `styles/main.css` — `@import "tailwindcss";` + western wood/comic theme

## Conventions

- Keep module imports acyclic: `types -> state -> board/ui -> actions -> data -> modals -> combat -> main`.
- Preserve `typeof document === 'undefined'` / `typeof window === 'undefined'` guards in `ui/` and `audio/` so `engine/` runs headlessly in Node.
- Keep `base: './'` in `vite.config.ts` for GitHub Pages asset paths.
- Run `npm run build` before committing; pushes to `main` auto-deploy `dist/` via `.github/workflows/deploy-pages.yml`.
