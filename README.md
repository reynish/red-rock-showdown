# Red Rock Redemption

A 100-level Wild West match-3 RPG built with Vite, TypeScript and Tailwind CSS v4. The browser game uses inline SVG art and synthesized Web Audio with no runtime dependencies.

## Playing a run

The Stranger starts with **180 HP, 18 ATK, no shield and Snap Shot**. You move first on a fresh 8×7 board each level. Select a living enemy to focus fire. Click two adjacent tiles or drag horizontally or vertically to swap. Swaps that fail to make a line of at least three revert without costing a turn.

- **Skulls** deal one hit per clear wave. Count all distinct matched skulls together. Three use 1× ATK, four use 1.45× and five or more use 1.9×. Multiply by `1 + 0.2 × (wave − 1)`, counting even waves without skulls, then round. Enemies use the mean ATK of their living team.
- **Colored tiles** give one charge per matched tile to every matching power on the moving side. Two powers of the same color each get the full amount.
- **Automatic casts** happen after cascades settle, in loadout order, once per ready power per pass. Both sides spend the listed cost and retain overflow up to cost minus one. A blast removes tiles without paying out skulls or charge. Matches left after casts start a new cascade and cast pass.
- **Extra turns** come from a line of four or more, intersecting lines or a direct Star power. Multiple triggers grant one more move together. If casts start another cascade pass, only that last pass’s match bonus counts. The Star bonus persists. The internal AP counter caps at four, but consecutive extra moves can continue.

Defeat the whole wave to earn a reward through level 99. Clearing level 100 ends the run with **GAME VICTORY** immediately, without another draft. Dying there is a loss. HP carries forward, shield and charge reset, and each reward advances hero level by one. Shield stacks and absorbs damage before HP. At zero HP the run ends. BEST tracks the highest level reached, including an uncleared level.

## Bounty upgrades

After every level except multiples of five, pick **one of three** distinct [upgrades](src/data/bounties.ts). Each pick changes one stat for the run. Repeated picks stack. The game then heals you using your updated maximum HP and bounty healing rate. Healing rounds to whole points and stops at full health.

| Upgrade | Stat | Start | Per pick | Limit |
|---|---|---:|---:|---|
| IRON SIGHTS | Attack | 18 | +4 | No cap |
| IRON CONSTITUTION | Maximum HP | 180 | +30 | No cap |
| SALOON TONIC | Bounty healing | 15% | +5 percentage points | 100% |
| HOLLOW POINTS | Hero power multiplier | 1.00× | +0.25× | No cap |

For example, two Tonics raise recovery to 25% on the second pick and all later bounties. At 180 max HP that restores 45 HP. Power drafts and combat heals use their own rates. At 100% healing, Saloon Tonic leaves the pool and the other three upgrades always appear. Hero powers keep their listed gem costs throughout the run.

Two Hollow Points give a 1.50× multiplier. Apply it to hero power damage, healing and shield before rounding each amount separately. It leaves skull hits, reward heals, charge, turns and blast sizes unchanged.

## Power drafts

Clear levels **5, 10 and 15** to add a second, third and fourth power alongside Snap Shot. Every fifth level from **20 through 95**, replace any one slot (including Snap Shot) or keep all four. Taking a card heals **20%** of maximum HP. Keeping gives **+3 ATK and 35% healing** instead.

Each of the three offers independently rolls a tier first, then picks uniformly from that tier excluding equipped and already offered IDs. Different cards can share a color. These [odds](src/data/abilities.ts) stay fixed throughout the run.

| Tier | Per offer | Cards | Support per activation |
|---|---:|---:|---:|
| I | 60% | 5 direct and 20 support-only | +10% |
| II | 30% | 20 direct with support | +15% |
| III | 10% | 20 direct with support | +22% |

## Shared powers and automatic support

Each of the five colors has 13 cards. At Tier I, choose the standalone effect below or one of four support-only variants targeting any one of the other colors. The variants cost the same and skip the entire direct effect. Each Tier II and III row represents four cards that combine the listed effect with one of those four support targets.

Support adds percentage points to a run-long bonus for the target color, even if you have no direct card of that color yet. Replacing either card preserves the bonus. A new run resets it. All ready cards contribute support before direct effects resolve in slot order. Cards newly charged by Desperado resolve in a following wave, once per card per pass.

Support-only cards use the source and target colors as their name. In the tray, **Support → Gold** means support only. **Buckshot + Gold** means the volley also boosts Gold. For example, each Tier I Tonic → Gold activation adds 10% to Gold power damage without firing a volley. After three casts, Snap Shot deals `1.65 × ATK × Hollow Points multiplier × 1.30`, rounded once. Tier II and III Tonic → Gold also hit every enemy. Cactus bonuses scale both healing and shield. Support never increases skull damage, extra turns, blast size, charge or the size of another support bonus.

Costs are gems of the source color. Damage uses hero ATK against the selected target unless specified. Blast positions are random.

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

## Enemy roster and powers

Levels 1–5 feature Dust Drifter (68 HP / 10 ATK), Cattle Rustler (82 / 11) and Saloon Brawler (112 / 13). These base stats scale from level one. All three rely on skulls alone. A Drifter also joins the level 6 wave.

Both sides equip cards from the same 65-card catalog. Each card uses the same cost, overflow, direct effect and support amount on either side. Every living outlaw charges every matching card from each enemy clear, even when two outlaws have the same card. The enemy AI scores the charge and ready effects for each of them.

- Power damage uses the caster’s ATK. The hero can focus one outlaw, while enemy attacks have one possible target. Tonic hits each opponent once, and High Noon has no second target after killing the hero. Cactus heals and shields its caster.
- Outlaws share one support total per color for their fight. A bonus survives its caster’s death until that team leaves play. The hero’s bonuses last the run. Only the hero collects bounties, so enemies use the starting 1× power multiplier.
- Star grants the casting side another move. Desperado charges every other card on that side, including copies held by living allies. Support is credited across the whole ready group before the first direct effect. Newly charged powers fire in the next wave of that pass.

| First level | Enemy | Base HP / ATK | Initial loadout | Tier II from | Tier III from |
|---:|---|---:|---|---:|---:|
| 6 | Dust Outlaw | 85 / 12 | Sawed-Off | 31 | 71 |
| 7 | Rattler Bandit | 92 / 11 | Dust Cloak | 36 | 76 |
| 8 | Dynamite Kid | 96 / 13 | Firecracker | 26 | 66 |
| 10 | Canyon Brute | 138 / 14 | Snap Shot | 21 | 61 |
| 11 | Bounty Hunter | 114 / 14 | Sawed-Off and Gold → Tonic support only | 21 | 61 |
| 15 | El Diablo | 265 / 18 | Firecracker and Spur Jab | 20 | 60 |

The upgrade levels apply on the enemy’s next appearance. Upgraded Outlaws, Rattlers and Kids support Gold. Brutes support Tonic with a Hunter and Dynamite with two Kids. Hunters pair Tonic and Gold, and El Diablo pairs Dynamite and Star. Both cards in each upgraded pair support each other.

[Enemy waves and scaling](src/data/enemies.ts) use fixed lineups through level 15. From level 16, four three-enemy squads rotate by level. Every fifth level substitutes El Diablo with two allies, alternating Brute/Hunter and Hunter/Dynamite Kid starting at level 20.

| Level | HP multiplier | ATK multiplier |
|---:|---:|---:|
| 1 | 0.75× | 0.65× |
| 10 | 0.85× | 0.70× |
| 20 | 0.95× | 0.72× |
| 35 | 1.18× | 0.79× |
| 50 | 1.48× | 0.89× |
| 65 | 2.10× | 1.15× |
| 80 | 3.00× | 1.60× |
| 100 | 4.00× | 2.00× |

Interpolate each multiplier linearly between rows. Multiply base HP and ATK before rounding. Gem costs change only when the equipped card changes.

See [combat resolution](src/engine/combat.ts) for turn and reward timing and [actions](src/engine/actions.ts) for damage, shield and blast handling.

## Web score distribution

The production [GitHub Pages game](https://reynish.github.io/red-rock-showdown/) uses the existing Google Tag Manager container `GTM-TRRKX62P`. The [web integration](src/ui/analytics.ts) queues one [GA4 `post_score` event](https://developers.google.com/analytics/devguides/collection/ga4/reference/events#post_score) through the existing Google tag in `window.dataLayer` on defeat or victory. The event contains two parameters.

| Parameter | Type | Meaning |
|---|---|---|
| `score` | Number | Final level reached in this run, 1–100, independent of the BEST record |
| `run_outcome` | String | `defeat` or `victory`. Both can have score 100 |

Restarting before the end, closing the page and intermediate rewards do not post scores. Local development, other hosts, automated browsers, native wrappers and headless Pi runs are excluded. If the Pages URL changes, update the origin and path check. Tag Manager controls consent and delivery. The game does not override consent or retry blocked events.

The game targets the existing GA4 destination `G-80ZRS73GD6` via `gtag` and `send_to`. Do not add a second GA4 event tag or another loader for this event.

1. In GA4 **Admin → Custom definitions**, register [event-scoped dimensions](https://support.google.com/analytics/answer/14239696) for `score` and `run_outcome` if equivalent dimensions are unavailable. Keep the score numeric in the event.
2. In **Explore → Free form**, filter **Event name** to `post_score`, put the score dimension in rows and **Event count** in values. Use outcome as columns to separate level-100 losses from victories. Counts represent completed runs, including repeat plays by the same person.

Run `node --import tsx --test playtest/analytics.test.ts` to check the event against an isolated data layer and fake script loader without contacting Google.

## Project Structure

```text
src/
├── audio/sound-fx.ts        # Synthesized Web Audio SFX engine (headless-safe)
├── data/                    # Tier I-III hero abilities, 100 levels of enemy waves, bounty rewards
├── engine/                  # GameState, 8x7 match-3 board, combat loop, enemy AI
├── graphics/                # SVG canyon backdrop, hero sprite, 9 outlaw palettes, tile art
├── styles/main.css          # Tailwind CSS v4 + western weathered-wood & comic styling
├── ui/                      # DOM-guarded 5-pip HUD, board input, FX animations, draft modals
├── types.ts                 # Shared TypeScript interfaces & campaign progression constants
└── main.ts                  # Browser bootstrap
```

## Development & Build

```bash
npm install
npm run dev           # Start local Vite dev server
npm run build         # Type-check game and playtests, then bundle to dist/
npm run playtest:check # Type-check the headless playtest harness
npm test  # Check bounties, drafts and both synergy orders
npm run preview       # Preview production build locally
```

## Headless Agent Playtesting

Use the [Pi playtest guide](playtest/README.md) for every playtest. DeepSeek Flash (`deepseek/deepseek-flash`) is the default. An explicitly requested comparison can select another model. The selected model makes every decision through the project extension, including targets and drafts. Automated simulations and unit tests do not count as playtests.

Set the requested run count and level cap explicitly. Verify the actual provider, model and tool calls before expanding a run. Report errors, usage and costs alongside completed outcomes. Clearing a lower test cap is an early cap clear. Only clearing level 100 wins the campaign.

## CI and Pages releases

GitHub Actions runs `npm ci`, `npm test`, `npm run smoke` and `npm run build` on pull requests, main pushes and manual runs. The job summary shows separate 25- and 100-game heuristic batches with unrestricted tiers and a level 15 cap. Review cap clear rates and average levels for balance changes. Errors and timeouts fail CI. Random win rates have no pass threshold.

Only a successful main build can upload the Pages artifact. Deployments run one at a time and skip outdated commits. To retry, rerun the workflow on the current main commit.

The Field Guide reads the version from `meta[name="game-version"]`. Future analytics can read that element's `content` property. The version metadata itself adds no tracking. Local and PR builds append `-dev` to the package version. To verify a release locally, run `RELEASE_BUILD=true npm run build` in a full checkout and inspect the meta tag in `dist/index.html`.

Releases use package.json major and minor plus the number of commits reachable from HEAD as the patch. The same commit always produces the same version. Merges can skip numbers. Keep main history intact and only advance major/minor. No version commits or tags are needed.
