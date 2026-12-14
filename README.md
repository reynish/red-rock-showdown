# Red Rock Showdown — Deadeye Duel

Wild West Match-3 Tactical RPG built with **Vite**, **TypeScript**, and **Tailwind CSS v4** with zero runtime dependencies, synthesized Web Audio SFX, inline comic-book SVG art, and a headless-compatible endless roguelike combat engine.

---

## Gameplay Overview

- **Shared 8×7 Tactical Board:** Both The Stranger and enemy outlaws take turns swapping adjacent tiles on the same `8×7` grid (`Skull`, `Dynamite`, `Gold`, `Star`, `Tonic`, `Cactus`). Matching **3+ Skulls** fires an immediate revolver attack scaled by `ATK`.
- **Extra Turns:** Landing any **4+ match** or **L/T intersection** triggers `+1 EXTRA TURN`, refunding momentum for combo chains.
- **3-Slot Tiered Power Loadout & Slot-Upgrade Drafts:** Begin each run with **1 starter power** (`3` slots maximum). Matching colored gems charges equipped cards, which **auto-fire** once cascades settle. Clearing **every 5th level** restores `+20% HP` and opens a **3-Choice Tiered Power Draft**—unlocking Slots 2 and 3 at Levels 5 and 10, then letting you **replace/upgrade** existing slots (or keep your loadout for `+35% HP & +3 ATK`) at Levels 15, 20, 25, and beyond.
- **Endless 5-Level Stage Loop:** Focus fire by clicking any living outlaw, track your progress on the **5-pip current-stage banner** (with your personal `BEST` record), collect Bounty upgrades between milestones, and survive endless escalating stages and bosses.

---

## 1. Game Setup & Module Architecture

The codebase separates **DOM/Web Audio presentation** from the **headless-ready Match-3 & RPG engine**. Every UI renderer and audio entry point guards against missing `document`/`window` globals so `src/engine/*` and `src/data/*` can run directly in Node for automated balance simulations and headless playtesting.

```mermaid
flowchart TD
  subgraph BrowserUI["Browser UI Layer (DOM-Guarded)"]
    Main["src/main.ts - App Bootstrap & Top-Bar Controls"]
    BoardView["src/ui/board-view.ts - 8x7 Click & Pointer-Drag Input"]
    HUD["src/ui/hud.ts - 5-Pip Stage Banner, 3-Slot Tray & Enemy HUD"]
    Modals["src/ui/modals.ts - Add/Replace Power Draft, Bounty, Guide & End Modals"]
    FX["src/ui/fx.ts - Recoil, Muzzle Flash, Card Glow & Callouts"]
  end

  subgraph CoreEngine["Headless-Ready Core Engine & Data (Browser + Node)"]
    Combat["src/engine/combat.ts - Turn Loop, Cascades & Endless Stage Progression"]
    Board["src/engine/board.ts - 8x7 Grid Generation, Match Scan & Gravity"]
    Actions["src/engine/actions.ts - Skull Shots, Shields, Heals & Board Blasts"]
    AI["src/engine/ai.ts - Heuristic Enemy Move Scoring"]
    State["src/engine/state.ts - Central GameState Store & Speed-Scaled Wait"]
    Data["src/data/* - Tier I-III Abilities, Endless Waves & Bounties"]
    Types["src/types.ts - Shared Types & Constants (5-Lv Stages, 3 Power Slots)"]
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

Each turn processes tile swaps, cascades, skull shots, gem energy charging, and automatic power execution before checking extra-turn eligibility or advancing through post-encounter Bounty and 5th-level Power Drafts.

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
  HeroAlive -->|"No"| Defeat["End Modal: Gunned Down (Stage, Level, Best & Final Powers)"]
  HeroAlive -->|"Yes"| TurnHandoff{"Extra Turn or AP > 0?"}
  TurnHandoff -->|"Yes"| Swap
  TurnHandoff -->|"No"| SwitchSide["Switch Active Turn (Player <-> Enemy AI Scoring)"]
  SwitchSide --> Swap

  WaveCheck -->|"Yes"| CapCheck{"Reached Optional maxLevelCap?"}
  CapCheck -->|"Yes"| Victory["Victory Modal: Legend of the West"]
  CapCheck -->|"No"| MilestoneCheck{"Every 5th Level Cleared? (Lv 5, 10, 15, 20...)"}
  MilestoneCheck -->|"Yes"| SlotCheck{"Equipped Powers < 3?"}
  SlotCheck -->|"Yes (Lv 5 & 10)"| AddDraft["Power Draft: +20% HP & Add New Power Slot (2/3 or 3/3)"]
  SlotCheck -->|"No (3/3 Full)"| SwapDraft["Power Draft: +20% HP & Swap/Upgrade Slot (or Keep Loadout for +35% HP & +3 ATK)"]
  MilestoneCheck -->|"No"| BountyDraft["Standard Clear: 3-Choice Bounty Upgrade"]

  AddDraft --> NextWave["Advance Encounter & Spawn Next Endless Wave"]
  SwapDraft --> NextWave
  BountyDraft --> NextWave
  NextWave --> Swap
```

---

## 3. Endless Stage & Tier Odds Escalation

Runs progress through **endless 5-level stages**. The top HUD tracks steps `1..5` within the current stage, culminating in a diamond/star Stage Finale & Power Draft every 5th level while enemy mechanical complexity and Tier III Legendary draft odds scale upward:

```mermaid
flowchart LR
  Start["Run Start: 1 Starter Power (Slot 1/3)"] --> S1["Stage 1 Lv 1-5: 1 Power vs 0-Power Drifters"]
  S1 --> D1["Lv 5 Draft: +20% HP & Unlock Slot 2/3"]
  D1 --> S2["Stage 2 Lv 6-10: 2 Powers vs 1-Power Outlaws"]
  S2 --> D2["Lv 10 Draft: +20% HP & Unlock Slot 3/3"]
  D2 --> S3["Stage 3 Lv 11-15: 3 Powers vs Multi-Power Elites & El Diablo"]
  S3 --> D3["Lv 15, 20, 25... Endless Bosses & Slot-Upgrade Drafts with up to 65% Tier III Legendary Odds"]
  D3 -->|"Next 5-Level Stage"| D3
```

### Ability Tiers & Stage Draft Probability Progression

The Stranger begins each run with `SNAP SHOT` (`Tier I`, 6 Gold gems). Every 5 levels, Power Draft choices roll across five non-skull gem colors (`Dynamite`, `Gold`, `Star`, `Tonic`, `Cactus`) with Tier weights shifting toward **Legendary Tier III** abilities in deeper stages:

| Tier | Badge | Gem Cost | Stage 1 Clear (Lv 5) | Stage 2 Clear (Lv 10) | Stage 3 Clear (Lv 15) | Stage 4+ Clears (Lv 20, 25+ Cap) | Tactical Profile |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Tier I** | `TIER I • QUICK` | **6–7 Gems** | `55%` | `30%` | `15%` | `5%` | Fast-cycling pokes, reliable shields, and quick tonics. |
| **Tier II** | `TIER II • HEAVY` | **10–11 Gems** | `35%` | `45%` | `40%` | `30%` | High-impact burst shots, multi-outlaw AoE blasts, and heavy sustain. |
| **Tier III** | `TIER III • LEGENDARY` | **14–16 Gems** | `10%` | `25%` | `45%` | **Up to `65%`** | Board-shattering explosives and high-noon finishers for endless bosses. |

Between 5th-level milestones (steps `1–4` of each stage), clearing an encounter awards a **Bounty Upgrade** to boost `ATK`, `Max HP`, ability power scaling, or trim equipped gem costs.

---

## Project Structure

```text
src/
├── audio/sound-fx.ts        # Synthesized Web Audio SFX engine (headless-safe)
├── data/                    # Tier I-III hero abilities, endless enemy waves, bounty rewards
├── engine/                  # GameState, 8x7 match-3 board, combat loop, enemy AI
├── graphics/                # SVG canyon backdrop, hero sprite, 9 outlaw palettes, tile art
├── styles/main.css          # Tailwind CSS v4 + western weathered-wood & comic styling
├── ui/                      # DOM-guarded 5-pip HUD, board input, FX animations, draft modals
├── types.ts                 # Shared TypeScript interfaces & endless progression constants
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

For low-token automated playtesting and balance auditing with **Pi (`pi`)**, cheap OpenAI/OpenRouter models (`playtest/llm_runner.ts`), or batch Monte Carlo simulation, see [playtest/README.md](playtest/README.md).
