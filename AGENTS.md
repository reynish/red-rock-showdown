# AGENTS.md

Wild West Match-3 Tactical RPG (`Deadeye Duel`) — Vite, TypeScript, Tailwind CSS v4, zero runtime dependencies.

## Commands

- `npm run dev` — local Vite dev server
- `npm run build` — `tsc --noEmit && vite build` (outputs to `dist/`)
- `npm run preview` — serve production `dist/`

## Structure (`src/`)

- `types.ts` — shared types and board constants (`8x7`, 6 tile types)
- `engine/` — `state.ts` (store + speed-scaled `wait`), `board.ts` (grid/match/gravity), `actions.ts` (damage/heal/board blast), `combat.ts` (turn/cascade loop), `ai.ts` (enemy move scoring)
- `data/` — `abilities.ts`, `enemies.ts` (outlaws + 10 encounter waves), `bounties.ts`
- `ui/` — `hud.ts`, `board-view.ts` (click/drag swap input), `fx.ts` (animations/callouts), `modals.ts`
- `graphics/` — inline SVG art (`backdrop.ts`, `hero-sprites.ts`, `enemy-sprites.ts`, `tiles.ts`)
- `audio/sound-fx.ts` — Web Audio API synthesizer
- `styles/main.css` — `@import "tailwindcss";` + western wood/comic theme

## Conventions

- Keep module imports acyclic: `types -> state -> board/ui -> actions -> data -> modals -> combat -> main`.
- Keep `base: './'` in `vite.config.ts` for GitHub Pages asset paths.
- Run `npm run build` before committing; pushes to `main` auto-deploy `dist/` via `.github/workflows/deploy-pages.yml`.
