# Red Rock Showdown — Deadeye Duel

An endless Wild West match-3 RPG built with Vite, TypeScript and Tailwind CSS v4. The browser game uses inline SVG art and synthesized Web Audio with no runtime dependencies.

## Playing a run

The Stranger starts with **180 HP, 18 ATK, no shield and Snap Shot**. You move first on a fresh 8×7 board each level. Select a living enemy to focus fire. Click two adjacent tiles or drag horizontally or vertically to swap. Swaps that fail to make a line of at least three revert without costing a turn.

- **Skulls** deal one hit per clear wave. Count all distinct matched skulls together. Three use 1× ATK, four use 1.45× and five or more use 1.9×. Multiply by `1 + 0.2 × (wave − 1)`, counting even waves without skulls, then round. Enemies use the mean ATK of their living team.
- **Colored tiles** give one charge per matched tile to every matching power on the moving side. Two powers of the same color each get the full amount.
- **Automatic casts** happen after cascades settle, in loadout order, once per ready power per pass. Hero powers spend their cost and retain overflow up to cost minus one. Enemy powers reset to zero. A blast removes tiles without paying out skulls or charge. Matches left after casts start a new cascade and cast pass.
- **Extra turns** come from a line of four or more, intersecting lines or a Star power. Multiple triggers grant one more move together. If casts start another cascade pass, only that last pass’s match bonus counts. The Star bonus persists. The internal AP counter caps at four, but consecutive extra moves can continue.

Defeat the whole wave to earn a reward. HP carries forward, shield and charge reset, and each reward advances hero level by one. Shield stacks and absorbs damage before HP. At zero HP the run ends. BEST tracks the highest level reached, including an uncleared level.

## Bounty upgrades

After every level except multiples of five, pick **one of three** distinct [upgrades](src/data/bounties.ts). Each pick changes one stat for the run. Repeated picks stack. The game then heals you using your updated maximum HP and bounty healing rate. Healing rounds to whole points and stops at full health.

| Upgrade | Stat | Start | Per pick | Limit |
|---|---|---:|---:|---|
| IRON SIGHTS | Attack | 18 | +4 | No cap |
| IRON CONSTITUTION | Maximum HP | 180 | +30 | No cap |
| SALOON TONIC | Bounty healing | 30% | +5 percentage points | 100% |
| HOLLOW POINTS | Hero power multiplier | 1.00× | +0.25× | No cap |

For example, two Tonics raise recovery to 40% on the second pick and all later bounties. At 180 max HP that restores 72 HP. Power drafts and combat heals use their own rates. At 100% healing, Saloon Tonic leaves the pool and the other three upgrades always appear. Hero powers keep their listed gem costs throughout the run.

Two Hollow Points give a 1.50× multiplier. Apply it to hero power damage, healing and shield before rounding each amount separately. It leaves skull hits, reward heals, charge, turns and blast sizes unchanged.

## Power drafts

Each five-level stage ends with three offers in place of a bounty. Taking a card heals **35%**. At levels 5 and 10 you fill slots two and three. From level 15 onward, replace any one slot, even with an equal or lower tier, or **keep all three for +3 ATK and 35% healing**. Keeping grants only the 35% heal.

| Level cleared | Tier I | Tier II | Tier III |
|---|---:|---:|---:|
| 5 | 60% | 35% | 5% |
| 10 | 25% | 50% | 25% |
| 15 | 10% | 45% | 45% |
| 20 and every fifth level after | 0% | 35% | 65% |

These are per-offer target weights. The [draft logic](src/data/abilities.ts) excludes equipped and already offered IDs, falling back to another tier if exhausted. It favors distinct offer colors and, while filling slots, colors you lack. With five colors per tier, the first two drafts always offer three unused colors, so Gold alternatives first appear at level 15.

## Hero powers

Costs are base gems. Damage uses hero ATK against the selected target unless specified. Blast positions are random.

| Tier | Power | Color | Cost | Base effect |
|---|---|---|---:|---|
| I | SNAP SHOT | Gold | 6 | 1.65× damage (starter) |
| I | SPUR JAB | Star | 7 | 0.9× damage and extra turn |
| I | DUST CLOAK | Cactus | 6 | Heal 12% and gain 18 shield |
| I | SAWED-OFF | Tonic | 7 | 0.95× damage to each enemy |
| I | FIRECRACKER | Dynamite | 7 | 1.2× damage and 2×2 blast |
| II | DEADEYE | Gold | 11 | 2.6× damage |
| II | QUICK DRAW | Star | 10 | 1.45× damage and extra turn |
| II | TAKE COVER | Cactus | 10 | Heal 22% and gain 35 shield |
| II | BUCKSHOT | Tonic | 11 | 1.5× damage to each enemy |
| II | DYNAMITE TOSS | Dynamite | 11 | 1.95× damage and 3×3 blast |
| III | HIGH NOON | Gold | 15 | 3.8× damage. On kill, hit the next target once for 1.5× |
| III | DESPERADO | Star | 15 | 2.2× damage, extra turn and +3 charge to each other power, capped at its cost |
| III | IRONCLAD GRIT | Cactus | 14 | Heal 38% and gain 65 shield |
| III | GATLING VOLLEY | Tonic | 15 | 2.35× damage to each enemy |
| III | FAN HAMMER | Dynamite | 16 | 2.9× damage and 3×3 blast |

## Automatic Star synergies

The important thing is that **synergies work automatically**, regardless of when powers trigger.

The earliest choice is after level 10. Taking a power that leaves Star and a partner equipped opens a second choice at no cost. Pick **one** bonus from five, or one from all ten if you have all three colors. Any tier works. Taking another power lets you choose again if eligible. Losing the pair removes the bonus. Keeping the loadout preserves it.

```mermaid
flowchart TD
    Draft["Take a power"] --> Star{"Star equipped?"}
    Star -->|No| Off["No synergy"]
    Star -->|Yes| Partners{"Other colors?"}
    Partners -->|Neither| Off
    Partners -->|Tonic| T["Echo Chamber · Snake Oil<br/>Double Trouble · Time Thief · Mirage"]
    Partners -->|Dynamite| D["Long Fuse · Chain Reaction<br/>Borrowed Time · Déjà Boom · Time Bomb"]
    Partners -->|Both| Both["All ten options"]
    T --> Pick["Choose one automatic bonus"]
    D --> Pick
    Both --> Pick
    Pick --> Bank["Bank Star and partner casts in either order"]
    Bank --> Check{"Move settled, both banked<br/>and bonus ready?"}
    Check -->|No| Wait["Keep progress for the next move"]
    Wait --> Bank
    Check -->|Yes| Pay["Apply once or arm the next skull hit"]
    Pay --> Reset["Spend the pair. Bonus hits cannot trigger casts."]
    Reset --> Bank
```

The hero panel shows the selected name, a ★ for a banked Star, the partner color for a banked hit and any progress meter. Hover for the rule and activation count. The choice persists across fights, but all banked progress resets at each new level.

| Partner | Choice | Automatic effect after both casts |
|---|---|---|
| Tonic | Echo Chamber | A Star extra turn pays for a 40% repeat of the volley against all survivors. |
| Tonic | Snake Oil | Count one hit per volley target, up to 5. At 5, spend the meter for one free move. |
| Tonic | Double Trouble | Arm the next skull wave to deal its full hit to every living enemy. Holds one wave. |
| Tonic | Time Thief | Drain each living enemy power by 2 charge per volley target, down to zero. This delays charged attacks only. |
| Tonic | Mirage | A Star extra turn heals you for 30% of the volley's total HP damage, up to max HP. |
| Dynamite | Long Fuse | At the next handoff to enemies, hit all survivors for 25% of the blast hit plus 15 percentage points per earned extra move, up to 70%. |
| Dynamite | Chain Reaction | Two kills from skulls or ordinary powers earn one free move, once per fight. Earlier kills count. |
| Dynamite | Borrowed Time | Deal an additional 25% of the blast hit per earned extra move to the current target, up to 75%. |
| Dynamite | Déjà Boom | Repeat the blast hit at 100% on one random living enemy, without another board clear. |
| Dynamite | Time Bomb | Bank 40% of actual skull and power damage dealt **on** extra moves. At handoff, spend a nonempty bank on one hit against the current target, capped at 3× ATK. |

### Timing and limits

- At the end of a player move, after all refill passes, the [synergy engine](src/engine/synergies.ts) checks one banked Star and the latest partner cast. Either can wait across enemy turns. Repeated casts refresh the stored cast. A Star earned earlier still counts for Echo Chamber and Mirage when Tonic fires later. Neither consumes the playable extra turn.
- Damage uses HP actually removed, excluding overkill. Echo uses the largest single hit of the latest volley. Dynamite bonuses use the latest direct blast hit. Bonus damage rounds once, with a minimum of 1, and never clears tiles, recharges powers or feeds another bonus.
- Long Fuse and Borrowed Time count up to three earned extra moves since the fight began or the last payout, including those earned before the partner cast. Time Bomb counts damage on the extra moves themselves, not the move that earned them. These meters can build before the pair completes.
- Snake Oil and Chain Reaction wait until a move would pass control to the enemy. They grant at most one bonus move per uninterrupted player turn sequence. Each activation spends both casts. A fight ending clears unused effects.

## Enemy roster and powers

Levels 1–5 feature Dust Drifter (68 HP / 10 ATK), Cattle Rustler (82 / 11) and Saloon Brawler (112 / 13). These base stats scale from level one. All three rely on skulls alone. A Drifter also joins the level 6 wave.

| First level | Enemy | Base HP / ATK | Power | Color | Base cost | Fixed effect |
|---:|---|---:|---|---|---:|---|
| 6 | Dust Outlaw | 85 / 12 | SIX-SHOOTER | Dynamite | 9 | 20 damage |
| 7 | Rattler Bandit | 92 / 11 | VENOM SHOT | Cactus | 8 | 18 damage |
| 8 | Dynamite Kid | 96 / 13 | TNT TOSS | Dynamite | 8 | 25 damage |
| 10 | Canyon Brute | 138 / 14 | HEAVY BLAST | Gold | 10 | 28 damage and drain 2 charge from every hero power, minimum 0 |
| 11 | Bounty Hunter | 114 / 14 | SNIPE | Star | 9 | 26 damage |
| 11 | Bounty Hunter | 114 / 14 | TONIC SWIG | Tonic | 9 | Heal self for 28 HP |
| 15 | El Diablo | 265 / 18 | DUAL VOLLEY | Dynamite | 9 | 34 damage |
| 15 | El Diablo | 265 / 18 | DIABLO CURSE | Cactus | 10 | 22 damage and heal self for 32 HP |

[Enemy waves and scaling](src/data/enemies.ts) use fixed lineups through level 15. From level 16, four three-enemy squads rotate by level. Every fifth level substitutes El Diablo with two allies, alternating Brute/Hunter and Hunter/Dynamite Kid starting at level 20.

- For level `L`, multiply base HP and ATK by `(1 + 0.015 × (L − 1)) × M`, where `M = 0.75` through level 15 and `0.65` afterward. Round both to whole numbers. The level-16 multiplier drop eases entry into three-enemy endless squads. This scales skull attacks, while enemy power damage and healing remain fixed.
- Enemy costs drop by one at level 16 and by two total at level 21 onward, with a floor of six. Power damage and healing stay fixed. Healing stops at maximum HP.

See [combat resolution](src/engine/combat.ts) for turn and reward timing and [actions](src/engine/actions.ts) for damage, shield and blast handling.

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
npm run build         # Type-check game and playtests, then bundle to dist/
npm run playtest:check # Type-check the headless playtest harness
npm test              # Board, combat, draft, bounty, persona and synergy tests
npm run smoke         # Separate 25-game and 100-game simulations
npm run preview       # Preview production build locally
```

## Headless Agent Playtesting

The default Generalist heuristic adds 32 points for completing a pair when filling an open slot with unrestricted tier preference. The Generalist samples one eligible synergy uniformly after a qualifying pick. Check actual synergy exposure when reading results, since runs ending by level 10 never play with one.

For low-token automated playtesting and Monte Carlo balance auditing with **Pi (`pi`)** via the native extension (`.pi/extensions/playtest.ts`), see [playtest/README.md](playtest/README.md).

### Compare five local personas

Run `node --import tsx playtest/compare-personas.ts` after installing dependencies. This uses the local [headless harness](playtest/headless.ts) with no model API or inference cost. It runs ten games per persona with the same starting seeds 1–10, normal drafts, unrestricted tiers, a level 15 victory cap and a safety limit of 120 player moves per level. The bot and engine share a random stream, so different decisions can change later offers and boards even with the same seed.

| Persona | Draft and synergy choices | Combat priorities | Favored bounties |
|---|---|---|---|
| Generalist | Existing heuristic, random eligible synergy | Original move scoring | Original scoring, including Tonic at low HP |
| Synergy Hunter | Complete and retain either Star pair, random eligible synergy | Star, Tonic and Dynamite charge | Hollow Points |
| Time Bomb | Seek Star + Dynamite and select Time Bomb | Extra moves, pair charge and skull damage on extra moves with Time Bomb | Iron Sights |
| Echo Chamber | Seek Star + Tonic and select Echo Chamber | Star and Tonic charge, especially against groups | Hollow Points |
| Survivalist | Prefer Cactus healing and shields, then Star. Select Mirage when eligible | Cactus charge, defensive casts and denying enemy charge | Saloon Tonic and Iron Constitution |

[Persona scoring](playtest/personas.ts) changes only bot decisions. Specialists fall back to a random eligible synergy when their preferred one is unavailable. The level cap ends play before the first replacement draft, so retention is covered separately by a unit test.

#### First seeded comparison

| Persona | Cleared 10 | Pair offered | Pair taken | Games activated | Activations | Cleared 15 | Mean level reached |
|---|---:|---:|---:|---:|---:|---:|---:|
| Generalist | 3 | 0 | 0 | 0 | 0 | 3 | 10.8 |
| Synergy Hunter | 3 | 3 | 3 | 1 | 1 | 0 | 9.1 |
| Time Bomb | 0 | 0 | 0 | 0 | 0 | 0 | 8.1 |
| Echo Chamber | 2 | 2 | 2 | 1 | 2 | 0 | 8.3 |
| Survivalist | 3 | 0 | 0 | 0 | 0 | 2 | 9.1 |

Each row covers ten games. An offer counts when a card could complete a pair with the actual equipped cards. Activations count engine payouts or arming events, including repeated activations within a fight. The script also reports named target opportunities, choices, triggers, bounty counts and level reached by seed.

Synergy Hunter activated Borrowed Time once. Its other picks, Time Thief and Time Bomb, never activated. Echo Chamber fired twice in one game. Only 11 of 50 games cleared level 10, the first chance to complete a pair. This small sample measures access to builds better than their relative strength.

## CI and Pages releases

GitHub Actions runs `npm ci`, `npm test`, `npm run smoke` and `npm run build` on pull requests, main pushes and manual runs. The job summary shows separate 25- and 100-game heuristic batches with unrestricted tiers and a level 15 cap. Review win rates and average levels for balance changes. Errors and timeouts fail CI. Random win rates have no pass threshold.

Only a successful main build can upload the Pages artifact. Deployments run one at a time and skip outdated commits. To retry, rerun the workflow on the current main commit.

The Field Guide reads the version from `meta[name="game-version"]`. Future analytics can read that element's `content` property. The version metadata itself adds no tracking. Local and PR builds append `-dev` to the package version. To verify a release locally, run `RELEASE_BUILD=true npm run build` in a full checkout and inspect the meta tag in `dist/index.html`.

Releases use package.json major and minor plus the number of commits reachable from HEAD as the patch. The same commit always produces the same version. Merges can skip numbers. Keep main history intact and only advance major/minor. No version commits or tags are needed.

### Progression balance verification

The progression targets are at least 23/25 heuristic runs reaching level 15 with three equipped powers, and at least 13/25 reaching level 30. Players start with one power and fill slots by choosing cards after clearing levels 5 and 10. Skipping a draft can leave a slot empty.

Run `node --import tsx playtest/progression.mjs` for seeds 1–25 and add `26` for fresh seeds 26–50. Both use unrestricted tiers, a level 80 cap and 120 moves per level. The bot and game share a seeded random stream. Each run reports its final equipped power count and endpoint.

With the current balance, both seed batches reached level 15 with three powers in 25/25 runs and level 30 in 13/25. Their average endpoints were 36.24 and 36.88, with 3 and 1 cap victories respectively. These small bot samples support the progression targets, while cap victories censor the averages and human play can differ.

## Tag Manager

The page loads Google Tag Manager container `GTM-TRRKX62P` asynchronously and initializes `window.dataLayer` and `gtag` using the supplied snippet. Tags configured in that container control data collection.
