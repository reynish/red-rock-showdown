# Red Rock Showdown — Deadeye Duel

Wild West Match-3 Tactical RPG built with Vite, TypeScript, and Tailwind CSS.

## Gameplay

- **Shared 8×7 Board:** Click or drag adjacent tiles to swap. Matching **3+ Skulls** fires an immediate shot scaled by ATK.
- **Auto-Trigger Abilities:** Matching colored gems charges 5 ability cards (`Deadeye`, `Quick Draw`, `Cover`, `Buckshot`, `Fan Hammer`). Full cards auto-fire once cascades settle.
- **Extra Turns:** Any **4+ match** or L/T intersection grants `+1 EXTRA TURN`.
- **10-Encounter Run:** Focus fire by clicking living outlaws, pick bounty upgrades between encounters, and defeat **El Diablo** on Encounter 10.

## Project Structure

```text
src/
├── audio/sound-fx.ts        # Synthesized Web Audio SFX engine
├── data/                    # Hero abilities, enemy waves, bounty rewards
├── engine/                  # State, 8x7 match-3 board, combat loop, enemy AI
├── graphics/                # SVG backdrop, hero/enemy sprites, tile art
├── styles/main.css          # Tailwind CSS + western wood/comic styling
├── ui/                      # HUD, board input/rendering, animations, modals
├── types.ts                 # Shared TypeScript interfaces
└── main.ts                  # Application bootstrap
```

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
