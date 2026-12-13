# Red Rock Showdown — Deadeye Duel

Wild West Match-3 Tactical RPG built with **Vite**, **TypeScript**, and **Tailwind CSS v4** with zero runtime dependencies, synthesized Web Audio SFX, inline comic-book SVG art, and a headless-compatible combat engine.

---

## Gameplay Overview

- **Shared 8×7 Tactical Board:** Both The Stranger and enemy outlaws take turns swapping adjacent tiles on the same `8×7` grid (`Skull`, `Dynamite`, `Gold`, `Star`, `Tonic`, `Cactus`). Matching **3+ Skulls** fires an immediate revolver attack scaled by `ATK`.
- **Extra Turns:** Landing any **4+ match** or **L/T intersection** triggers `+1 EXTRA TURN`, refunding momentum for combo chains.
- **3-Slot Tiered Power Loadout:** You begin each run with **1 starter power** (`3` slots maximum). Matching colored gems charges your equipped cards; once cascades settle, any fully charged cards **auto-fire**. Clearing **Level 5** and **Level 10** restores `+20% HP` and opens a **3-Choice Tiered Power Draft** to unlock Slots 2 and 3.
- **15-Level Escalation Across 3 Stages:** Focus fire by clicking any living outlaw, collect Bounty stat upgrades after standard levels, and survive 15 escalating encounters culminating in **El Diablo** on Level 15.

---

## 1. Game Setup & Module Architecture

The codebase separates **DOM/Web Audio presentation** from the **headless-ready Match-3 & RPG engine**. Every UI renderer and audio entry point guards against missing `document`/`window` globals so `src/engine/*` and `src/data/*` can run directly in Node for automated balance simulations and headless playtesting.

```mermaid
flowchart TD
  subgraph BrowserUI["Browser UI Layer (DOM-Guarded)"]
    Main["src/main.ts - App Bootstrap & Top-Bar Controls"]
    BoardView["src/ui/board-view.ts - 8x7 Click & Pointer-Drag Input"]
    HUD["src/ui/hud.ts - 15-Pip Stage Banner, 3-Slot Tray & Enemy HUD"]
    Modals["src/ui/modals.ts - Power Draft, Bounty, Field Guide & End Modals"]
    FX["src/ui/fx.ts - Recoil, Muzzle Flash, Card Glow & Callouts"]
  end

  subgraph CoreEngine["Headless-Ready Core Engine & Data (Browser + Node)"]
    Combat["src/engine/combat.ts - Turn Loop, Cascades & Draft Progression"]
    Board["src/engine/board.ts - 8x7 Grid Generation, Match Scan & Gravity"]
    Actions["src/engine/actions.ts - Skull Shots, Shields, Heals & Board Blasts"]
    AI["src/engine/ai.ts - Heuristic Enemy Move Scoring"]
    State["src/engine/state.ts - Central GameState Store & Speed-Scaled Wait"]
    Data["src/data/* - Tier I-III Abilities, 15 Enemy Waves & Bounties"]
    Types["src/types.ts - Shared Types & Constants (15 Levels, 3 Power Slots)"]
  end

  subgraph Media["Synthesized Audio & Inline SVG Art"]
    Audio["src/audio/sound-fx.ts - Web Audio API Synth (Window-Guarded)"]
    Graphics["src/graphics/* - Canyon Backdrop, Hero, 9 Outlaw Palettes & Tile SVGs"]
  end

  Main --> Combat
  Main --> BoardView
  Main --> Modals
  BoardView --> Combat
  Combat --> Board
  Combat --> Actions
  Combat --> AI
  Combat --> Data
  Combat --> HUD
  Combat --> Modals
  Actions --> FX
  Actions --> Audio
  HUD --> Graphics
  BoardView --> Graphics
  Board --> State
  Combat --> State
  Data --> Types
  State --> Types
```

---

## 2. Turn & Cascade Gameplay Loop

Each turn processes tile swaps, cascades, skull shots, gem energy charging, and automatic power execution before checking extra-turn eligibility or advancing through post-encounter drafts.

```mermaid
flowchart TD
  Swap["Active Side Swaps Two Adjacent Tiles"] --> ValidCheck{"Forms 3+ Match?"}
  ValidCheck -->|"No"| Invalid["Shake Tiles & Revert Swap (0 AP Spent)"]
  ValidCheck -->|"Yes"| SpendAP["Consume 1 AP & Lock Input"]

  SpendAP --> ResolveMatch["Resolve Matches: Skulls Deal ATK Damage & Colored Gems Charge Equipped Powers"]
  ResolveMatch --> BonusCheck{"4+ Match or L/T Shape?"}
  BonusCheck -->|"Yes"| FlagExtra["Grant +1 Extra Turn"]
  BonusCheck -->|"No"| Gravity["Apply Gravity & Refill Empty Top Cells"]
  FlagExtra --> Gravity

  Gravity --> CascadeCheck{"New Cascade Match?"}
  CascadeCheck -->|"Yes"| ResolveMatch
  CascadeCheck -->|"No"| AutoFire{"Any Equipped Power at Max Gems?"}

  AutoFire -->|"Yes"| CastPower["Auto-Fire Charged Power (Damage, Heal, Shield, or Board Blast)"]
  CastPower --> BlastCascade{"Did Power Alter Board?"}
  BlastCascade -->|"Yes"| Gravity
  BlastCascade -->|"No"| WaveCheck{"All Outlaws Defeated?"}
  AutoFire -->|"No"| WaveCheck

  WaveCheck -->|"No"| HeroAlive{"Hero HP > 0?"}
  HeroAlive -->|"No"| Defeat["Defeat Modal: Gunned Down"]
  HeroAlive -->|"Yes"| TurnHandoff{"Extra Turn or AP > 0?"}
  TurnHandoff -->|"Yes"| Swap
  TurnHandoff -->|"No"| SwitchSide["Switch Active Turn (Player <-> Enemy AI Scoring)"]
  SwitchSide --> Swap

  WaveCheck -->|"Yes"| FinalCheck{"Cleared Level 15?"}
  FinalCheck -->|"Yes"| Victory["Victory Modal: Legend of the West"]
  FinalCheck -->|"No"| MilestoneCheck{"Cleared Level 5 or Level 10?"}
  MilestoneCheck -->|"Yes"| PowerDraft["Stage Clear: +20% HP & 3-Choice Tiered Power Draft (Unlock New Slot)"]
  MilestoneCheck -->|"No"| BountyDraft["Standard Clear: 3-Choice Bounty Upgrade"]
  PowerDraft --> NextWave["Spawn Next Level Wave"]
  BountyDraft --> NextWave
```

---

## 3. 15-Level Roguelike Progression & Ability Tiers

Runs span **3 distinct 5-level stages**. Enemy mechanical complexity ramps alongside The Stranger's unlocked power slots:

```mermaid
flowchart LR
  Start["Run Start: 1 Starter Power (Slot 1)"] --> S1["Stage 1 (Lv 1-5): 1 Hero Power vs 0-Power Drifters, Rustlers & Brawlers"]
  S1 --> D1["Lv 5 Milestone: +20% HP & Power Draft (Unlock Slot 2)"]
  D1 --> S2["Stage 2 (Lv 6-10): 2 Hero Powers vs 1-Power Seasoned Outlaws"]
  S2 --> D2["Lv 10 Milestone: +20% HP & Power Draft (Unlock Slot 3)"]
  D2 --> S3["Stage 3 (Lv 11-15): 3 Hero Powers vs Multi-Power Elites & El Diablo (Lv 15)"]
```

### Ability Tier Comparison

Hero starts each run with `SNAP SHOT` (`Tier I`, 6 Gold gems). During post-Stage Power Drafts (after Levels 5 and 10), abilities span three risk-reward tiers across the five non-skull gem colors (`Dynamite`, `Gold`, `Star`, `Tonic`, `Cactus`):

| Tier | Badge | Gem Cost | Tactical Profile |
| :--- | :--- | :---: | :--- |
| **Tier I** | `TIER I • QUICK` | **6–7 Gems** | Fast-cycling pokes, reliable shields, and quick tonics that fire multiple times per duel. |
| **Tier II** | `TIER II • HEAVY` | **10–11 Gems** | High-impact burst shots, multi-outlaw AoE blasts, and heavy sustain swings. |
| **Tier III** | `TIER III • LEGENDARY` | **14–16 Gems** | Slow-charging board-shattering explosives and high-noon finishers that swing boss fights. |

Between non-milestone encounters (Levels 1–4, 6–9, and 11–14), clearing a wave awards a **Bounty Upgrade** to boost `ATK`, `Max HP`, ability power scaling, or reduce equipped gem costs.

---

## Project Structure

```text
src/
├── audio/sound-fx.ts        # Synthesized Web Audio SFX engine (headless-safe)
├── data/                    # Tier I-III hero abilities, 15 enemy waves, bounty rewards
├── engine/                  # GameState, 8x7 match-3 board, combat loop, enemy AI
├── graphics/                # SVG canyon backdrop, hero sprite, 9 outlaw palettes, tile art
├── styles/main.css          # Tailwind CSS v4 + western weathered-wood & comic styling
├── ui/                      # DOM-guarded HUD, board input, FX animations, draft modals
├── types.ts                 # Shared TypeScript interfaces & progression constants
└── main.ts                  # Browser bootstrap
```

## Development & Build

```bash
npm install
npm run dev           # Start local Vite dev server
npm run build         # Type-check (tsc --noEmit) and bundle to dist/
npm run preview       # Preview production build locally
npm run playtest:sim  # Run 100 headless Monte Carlo balance simulations
npm run playtest:repl # Interactive headless playtest REPL (human or JSONL)
```

## Headless Agent Playtesting

For low-token automated playtesting and balance auditing with **Pi (`pi`)**, cheap OpenAI/OpenRouter models (`playtest/llm_runner.py`), or batch Monte Carlo simulation, see [playtest/README.md](playtest/README.md).
