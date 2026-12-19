# Red Rock Showdown

**TL;DR** A Wild West match-3 roguelike with 100 levels, four hero slots and 95 cards shared by heroes and outlaws.

## Install and play offline

Open [Red Rock Showdown](https://reynish.github.io/red-rock-showdown/) online and leave it open for the first download. Use **Install app** in a supported browser or **Share → Add to Home Screen** in Safari on iPhone. Open the installed app online once too, as it may have separate storage.

After setup, reopen the same address or app offline to resume your last saved turn or reset from Settings. Try an offline reload before travelling. Fonts may look different offline. Clearing site data removes saves and the offline copy. To use a downloaded update, close all game tabs and app windows, then reopen.

The production build generates `sw.js` from the finished files, including art for later levels. `npm test` checks the manifest and install requests against a temporary Vite build. The development server does not register the worker.

## Bounty upgrades

After every level except multiples of five, pick **one of three** distinct [upgrades](src/data/bounties.ts). Each pick changes one stat for the run. Repeated picks stack. The game then heals you using your updated maximum HP and bounty healing rate. Healing rounds to whole points and stops at full health.

| Upgrade | Stat | Start | Per pick | Limit |
|---|---|---:|---:|---|
| IRON SIGHTS | Attack | 18 | +4 | No cap |
| IRON CONSTITUTION | Maximum HP | 180 | +30 | No cap |
| SALOON TONIC | Bounty healing | 15% | +5 percentage points | 100% |
| HOLLOW POINTS | Hero power multiplier | 1.00× | +0.25× | No cap |

Saloon Tonic leaves the pool at 100%. Hollow Points scales direct power damage, healing and shield before rounding, without changing skull hits, reward heals or charge costs.

## Power drafts

Equip **one power per color**. Every fifth level from **5 through 95**, all colors can appear. A matching color always replaces its current power, even when you have empty slots. For example, taking another Gold replaces Snap Shot and leaves the next slot open. Each replacement names the outgoing power and asks for confirmation. Cancel to return to the same offers.

A new color fills the next open slot. With four powers, choose which slot a new color replaces or keep your loadout. Taking a card heals **20%** of maximum HP. Keeping gives **+3 ATK and 35% healing** instead.

Each of the three offers independently rolls a tier first, then picks uniformly from eligible cards in that tier excluding equipped and already offered IDs. Offers can share a color. These [odds](src/data/abilities.ts) stay fixed throughout the run.

| Tier | Per offer | Cards per color | Total | Support per cast, if present |
|---|---:|---|---:|---:|
| I | 60% | 1 direct, 4 support, 4 boost | 45 | +10% |
| II | 30% | 4 direct + support, 1 direct + boost, 1 support + boost | 30 | +15% |
| III | 10% | 4 direct + support + boost | 20 | +22% |

## Playing a Run

Pick a target and swap adjacent tiles to match three. Skulls attack and colors charge powers automatically. Match four or more tiles or intersect lines for another turn. Clear level 100 to win.

The hero panel groups active bonuses by duration. **Run** shows bounty upgrades and ATK from keeping a full tray. **Stage** shows support by color for the current five levels. **Duel** shows durable first-cast boosts and armed next-hit charges for the current fight; the focused outlaw’s panel shows its armed next-hit charges, and outlaw portraits list any pending charges in their labels.

### Settings and high scores

Open **Settings** with the gear at the top right to mute sound, toggle 2× speed or read the Field Guide. **Reset game** asks for confirmation before replacing your current run. Resetting keeps your high scores and best level.

The trophy at the top left opens **High scores**. This browser stores your ten highest levels reached on runs that ended in defeat or victory, with the date each run ended. Ties show the newest first. The current run and abandoned runs stay off the list. The separate best-level record includes progress during a run. Older versions saved only that number, so dated scores begin with runs finished after this update.

### Resuming a run

The game saves in this browser’s local storage at the start of each player turn, including extra turns. If you refresh or leave during a swap, cascade or enemy move, reopening the game returns you to the last playable turn. Pending bounty and power drafts also save with the same three offers.

A “Previous game restored” notice shows the level when you return. Confirming a reset replaces the save. Victory and defeat clear it. Your best level stays separate. Saves stay on this device and browser profile. Clearing site data removes them, and blocking site storage prevents autosaving.

## Lifecycle: run > stage > match > turn

Gameplay is nested in four levels, from the whole campaign down to a single swap. The `GameState` singleton in [state.ts](src/engine/state.ts) is the only durable model. Each level has a pure transition module that reads current facts and returns ordered state writes and effects; [combat.ts](src/engine/combat.ts) applies those operations and awaits animations, audio, storage and timers for both browser and headless play.

- **Run** ([run.ts](src/engine/run.ts)) — `active` (combat or draft) or ended (`victory` / `defeat`). `bootGame()` always dispatches `BOOT`: a validated v1 checkpoint resumes at player-ready combat or the pending draft, while a missing or invalid save (`BOOT(null)`) starts a fresh run at level 1. Reset requires idle combat plus confirmation (`CONFIRM_RESET`), and Play Again requires an ended run; both abandon or replace the run without scoring, as does `NEW_RUN`. Only uncapped defeats and uncapped level 100 clears record a high score and one analytics event. Lower caps end in an immediate cap clear without a draft or score.
- **Stage** ([stage.ts](src/engine/stage.ts)) — five consecutive levels (`ceil(encounter / 5)`, stages 1–20). Winning levels 1–4 of a stage opens a bounty draft; winning level 5 clears hero color support before HUD refresh and opens a power draft. Crossing into the next stage on draft pick also clears hero support. Bounty picks apply first, then heal from updated max HP and rate; power picks validate matching-color replacement, open-slot append, or lowest-tier default, keep requires four cards (+35% HP, +3 ATK), and cancelling replacement keeps the same offers (`CANCEL_REPLACEMENT`).
- **Match** ([match.ts](src/engine/match.ts)) — one encounter (`fighting` while `phase === 'combat'`). Entry (via Stage) clears durable duel boosts, pending next-hit charges, unspent temporary HP and legacy defense before resetting hero shield and charge, enemy support, offers, selection, extra-turn flag, side and AP while carrying hero HP, level and loadout. Each check returns `continue`, `won` (all enemies dead), or `lost` (hero HP ≤ 0, which wins priority on simultaneous KO); Stage clears boosts and unused hit charges on both win and loss. Noncombat phases stop resolution without re-emitting outcomes. Both browser HUD clicks and headless calls use `TARGET`, which requires combat and a living enemy, works while busy, preserves focus and select sound, and never saves.
- **Turn** ([turn.ts](src/engine/turn.ts)) — one side's swap and resolution: `player_ready` → `swap_animating` → `clearing` → `casting` → `handoff` → `enemy_thinking` (with `stopped` on match end). `combat.ts` holds the live `TurnState` and a runtime resolution epoch. Only an idle player in combat can swap, and `SWAP`/`MOVE` require integer in-bounds orthogonally adjacent cells; invalid swaps reverse and unlock without spending a turn, running AI or saving. Each clear updates combo and 4+/intersection extra-turn eligibility, applies skulls (consuming the attacker’s pending +50% hit charge on the first hit), charges cards, refills and checks the match. Casting fires ready waves—applying support and durable stat boosts across the wave before direct effects, then arming single-use next-hit charges as each granting cast finishes—and re-enters `clearing` with fresh local combo and extra-turn eligibility if a power creates new matches (retaining `pendingExtraTurn`). Settling consumes either extra source to keep the side and raise AP up to 4 (a capped streak indicator, still written at saturation), or switches sides and sets AP to 1. Dead boards reshuffle without changing sides; enemy turns stay locked and awaited until control returns to `player_ready`, which unlocks and checkpoints. Boot, encounter entry (including draft picks), reset and replay reset turn authority to `player_ready` and invalidate the epoch so any suspended async chain stops after its current wait without mutating the new run.

Checkpoints (version 1 on disk) are written on match entry, settled player control (including extras), and pending drafts. Reloading mid-resolution resumes the last settled checkpoint, including armed next-hit charges and their source card IDs on both sides. Older pre-#22 v1 combat saves (which baked +4 ATK or 10% damage reduction into stats) unwind only those temporary offsets once on load, arm the equivalent single-use next-hit charge for the resumed duel, and leave permanent ATK and already-settled drafts untouched across save round trips and subsequent encounters.

### Run state diagram

```mermaid
stateDiagram-v2
    [*] --> Boot : page load
    Boot --> Active : BOOT with valid v1 save / assign candidate, update BEST if higher, reopen draft if any
    Boot --> Active : BOOT null or invalid save / fresh level 1
    state Active {
        [*] --> Combat
        Combat --> BountyDraft : stage routes non-final win below cap
        Combat --> PowerDraft : stage routes fifth-level win below cap
        BountyDraft --> Combat : valid PICK_BOUNTY / enter next level
        PowerDraft --> Combat : valid PICK_POWER / enter next level
    }
    Active --> ResetConfirm : REQUEST_RESET [phase is combat and not busy]
    ResetConfirm --> Active : CANCEL_RESET / keep current run
    ResetConfirm --> Active : CONFIRM_RESET [phase is combat and not busy] / fresh level 1, no score
    Active --> Active : NEW_RUN / fresh level 1, no score
    Active --> Victory : MATCH_ENDED won [phase is combat and encounter at least effective cap]
    Active --> Defeat : MATCH_ENDED lost [phase is combat and hero HP is 0 or less]
    Victory --> Active : PLAY_AGAIN [phase is victory] / fresh level 1
    Defeat --> Active : PLAY_AGAIN [phase is defeat] / fresh level 1
    note right of Active
        PAGE_SHOW [persisted and not ended] announces restore.
        Fresh runs keep BEST, maxLevelCap, instantMode and speedMult.
    end note
    note right of Victory
        Deletes run save and shows end modal.
        Records high score and analytics only when maxLevelCap is null.
        A lower-cap win is a cap clear with no score or analytics.
    end note
    note right of Defeat
        Deletes run save, plays defeat sound and shows end modal.
        Records high score and analytics only when maxLevelCap is null.
    end note
```

### Stage state diagram

```mermaid
stateDiagram-v2
    [*] --> Playing : ENTER [integer encounter 1 to 100] / clear boosts and hit charges, set stage, save BEST if higher, reset support if stage changed, enter match and save
    Playing --> Playing : CHECK continue
    Playing --> AwaitBounty : CHECK won [below effective cap and not fifth level] / lock, clear boosts and hit charges, victory sound, save BEST, roll 3 bounties, save
    Playing --> AwaitPower : CHECK won [below effective cap and fifth level] / lock, reset stage support, clear boosts and hit charges, victory sound, save BEST, roll 3 powers, save
    Playing --> Ended : CHECK won [encounter at least effective cap] / lock, reset stage support if fifth level, clear boosts and hit charges, save BEST, no offers
    Playing --> Ended : CHECK lost / clear boosts and hit charges, render HUD, lock, no stage-support reset
    AwaitBounty --> Playing : PICK_BOUNTY [valid index and encounter below 100] / apply bounty, heal from updated stats, lv + 1, enter next level
    AwaitPower --> Playing : PICK_POWER take [encounter below 100, valid offer and legal slot] / equip, heal 20%, lv + 1, enter next level
    AwaitPower --> Playing : PICK_POWER keep [encounter below 100, choice -1 and 4 powers equipped] / heal 35%, +3 ATK, lv + 1, enter next level
    AwaitBounty --> AwaitBounty : invalid pick / ignored, same offers
    AwaitPower --> AwaitPower : invalid pick or CANCEL_REPLACEMENT / ignored, same offers
    note right of Playing
        Stage is ceil(encounter / 5), stages 1 to 20.
        CHECK outside combat stops with no writes.
        Entering a new stage clears hero color support.
    end note
```

### Match state diagram

```mermaid
stateDiagram-v2
    [*] --> Fighting : ENTER / reset phase, player side, AP 1, extra flag, lock, selection, offers, enemy support, hero shield and charge, spawn wave, focus first living enemy, init board
    Fighting --> Fighting : CHECK continue [hero alive and any enemy alive]
    Fighting --> Fighting : TARGET [combat and target enemy alive] / set focus, render enemies, no save
    Fighting --> Won : CHECK won [hero alive and all enemies dead]
    Fighting --> Lost : CHECK lost [hero HP is 0 or less, wins simultaneous KO]
    Won --> [*]
    Lost --> [*]
    note right of Fighting
        Fighting is derived from GameState.phase === combat.
        CHECK outside combat stops resolution with no writes or repeated outcome.
        TARGET is allowed while busy and never changes turn or AP.
        Death retargets the first living enemy, or null when all are dead.
        Stage entry and Stage CHECK clear durable boosts, pending hit charges,
        unspent temporary HP and legacy defense via CLEAR_DUEL_BOOSTS.
    end note
```

### Turn state diagram

```mermaid
stateDiagram-v2
    [*] --> PlayerReady
    PlayerReady --> SwapAnimating : SWAP [combat, player side, not busy, integer in-bounds adjacent cells] / lock, clear selection, swap and animate
    SwapAnimating --> PlayerReady : VALIDATED invalid / invalid FX, reverse swap, unlock, no turn, AI or save
    SwapAnimating --> Clearing : VALIDATED valid / combo 0, earnedExtraTurn false
    Clearing --> Clearing : CLEAR [matches found] / combo + 1, latch 4+ or intersection extra, skulls consume first-hit boost, charge, refill, check match
    Clearing --> Casting : EMPTY [no matches]
    Casting --> Casting : ready wave cast / support and durable boosts pre-wave, arm next-hit charge after granting cast
    Casting --> Clearing : NEW_MATCHES [power created matches] / fresh combo and earnedExtraTurn, keep pendingExtraTurn
    Casting --> Handoff : SETTLED [earnedExtraTurn or pendingExtraTurn] / keep side, consume flag, write AP capped at 4 even at saturation
    Casting --> Handoff : SETTLED [no extra source] / switch side, AP 1
    Handoff --> Handoff : MOVES_CHECKED no moves / reshuffle without changing side
    Handoff --> PlayerReady : MOVES_CHECKED moves and player side / unlock, save checkpoint
    Handoff --> EnemyThinking : MOVES_CHECKED moves and enemy side / stay locked
    EnemyThinking --> EnemyThinking : MOVES_CHECKED no moves / regenerate board and retry while locked
    EnemyThinking --> Clearing : MOVE [integer in-bounds adjacent best move swapped] / enemy side, combo 0, earnedExtraTurn false
    SwapAnimating --> Stopped : STOP [match ended]
    Clearing --> Stopped : STOP [match ended]
    Casting --> Stopped : STOP [match ended]
    Handoff --> Stopped : STOP [match ended]
    EnemyThinking --> Stopped : STOP [match ended]
    note right of PlayerReady
        Repeated input while locked and events outside their owning step are ignored.
        STOP bypasses further handoff, reshuffle and player saves.
        Boot, encounter entry (including draft picks), reset and replay reset turn
        authority and invalidate the resolution epoch, aborting suspended chains.
    end note
```

## Shared powers

Each card has as many distinct properties as its tier. The cost depends only on tier and source color. A card without a direct effect skips the entire attack, heal, extra move or blast in the table below.

- **Direct** effects repeat every cast. Damage uses the caster’s ATK and healing uses maximum HP.
- **Support** stacks on every cast. Only direct effects of the target color benefit. All ready support applies before direct effects in that wave, regardless of slot order. Hero support lasts through the stage boss and resets before the power draft, even if you keep your cards. For example, support earned at level 6 still applies at level 10 and expires before level 11. Outlaws share bonuses for the fight.
- **Boosts** trigger on the caster’s first cast of each card per duel, isolated to that caster. **Durable stat boosts** (+0.20× power multiplier or +30 current and maximum HP) apply across the ready wave before any direct effect in that wave, regardless of slot order. **Single-use next-hit boosts** arm **after the granting cast finishes**:
  - **ATK** arms **+50% damage** on the caster’s next outgoing damaging hit.
  - **DEF** arms **−50% damage** on the caster’s next incoming damaging hit, applied before shield absorption.

  Both skull and ability damage qualify. A granting cast never buffs its own direct hit; a boost-only card in an earlier slot can arm a later card in the same wave, while a boost in a later slot leaves its charge for a subsequent hit. Only the **first eligible hit** consumes a charge—multi-hit attacks (such as a Tonic volley across three outlaws or High Noon’s primary hit and spillover) apply the modifier only to the first eligible hit, and later hits deal normal damage. Each caster holds at most one pending charge per hit type, tracked to the exact card that armed it: card tooltips, inspected power details and headless observations show that card as armed, other already-cast same-stat cards as used, and uncast cards as available. Hero and outlaw HUD trays refresh immediately when a charge is armed or consumed, and dead outlaws do not advertise pending charges. All damage multipliers (skull size/combo, power and color support, +50% outgoing, defense, −50% incoming) apply before a single deterministic `Math.max(1, Math.round(...))`, then shield absorbs before temporary HP and regular HP. Unspent temporary HP, unused hit charges and all boosts expire before rewards and at match end.

### Color pairs

Every source can support all four other colors. Read each row across for the **Tier III boost** attached to each target (`ATK` = +50% next outgoing hit, `Defense` = −50% next incoming hit, `Power` = +0.20× power multiplier, `HP` = +30 current and max HP). The same pairs exist as Tier I support only and Tier II direct plus support.

| Source ↓ / Target → | Gold | Star | Cactus | Tonic | Dynamite |
|---|---|---|---|---|---|
| Gold | — | ATK | Defense | Power | HP |
| Star | ATK | — | Defense | Power | HP |
| Cactus | ATK | Defense | — | Power | HP |
| Tonic | ATK | Defense | Power | — | HP |
| Dynamite | ATK | Defense | Power | HP | — |

The two extra Tier II cards per color use these combinations.

| Source | Direct + boost | Support target + boost |
|---|---|---|
| Gold | Deadeye + ATK | Star + defense |
| Star | Quick Draw + defense | Cactus + power |
| Cactus | Take Cover + power | Tonic + HP |
| Tonic | Buckshot + HP | Dynamite + ATK |
| Dynamite | Dynamite Toss + ATK | Gold + defense |

Support scales damage, healing and shield. Three Tier I Tonic → Gold casts give Snap Shot +30% damage. Support never scales skull hits, charge, blast size, extra turns or another support bonus.

### Direct effects and charge costs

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

Both sides equip cards from the same 95-card catalog. Each card uses the same cost, overflow, direct effect and support amount on either side. Every living outlaw charges every matching card from each enemy clear, even when two outlaws have the same card. The enemy AI scores the charge and ready effects for each of them.

- Power damage uses the caster’s ATK. The hero can focus one outlaw, while enemy attacks have one possible target. Tonic hits each opponent once, and High Noon has no second target after killing the hero. Cactus heals and shields its caster.
- Outlaws share one support total per color for their fight. A bonus survives its caster’s death until that team leaves play. Only the hero collects bounties, so enemies start at a 1× power multiplier before duel boosts.
- Star grants the casting side another move. Desperado charges every other card on that side, including copies held by living allies. Support and fresh duel boosts are credited across the whole ready group before the first direct effect, regardless of slot order (with each boost applying only to its caster). Newly charged powers fire in the next wave of that pass.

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

## Difficulty goals

An average level of 25 was the historical target for the endless game. Track the current campaign by milestones instead. Players add powers after levels 5, 10 and 15, start replacing them after 20, and face increasingly strong waves through level 100. Report reaching a milestone separately from clearing it. Only a level 100 clear is victory.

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
├── engine/                  # GameState, v1 checkpoints, run/stage/match/turn machines, combat adapter, board, AI
├── graphics/                # SVG canyon backdrop, hero sprite, 9 outlaw palettes, tile art
├── styles/main.css          # Tailwind CSS v4 + western weathered-wood & comic styling
├── ui/                      # DOM-guarded 5-pip HUD, board input, FX animations, draft modals
├── types.ts                 # Shared TypeScript interfaces & campaign progression constants
└── main.ts                  # Browser bootstrap
```

## Development & Build

```bash
npm ci
npm run dev           # Start local Vite dev server
npm run build         # Type-check game and playtests, then bundle to dist/
npm run playtest:check # Type-check the headless playtest harness
npm test  # Check shared card parity, next-hit and durable boosts, support order, progression, save recovery and scores
npm run preview       # Preview production build locally
```

### Orca worktrees

The `orca.yaml` setup installs dependencies with `npm ci`, then copies `.env` and `.env.*` files from the primary checkout into matching relative paths in each new worktree. It skips `.git` and `node_modules`, preserves files already present in the worktree, and finishes before agent startup.

Set **Settings → Repository → Command source & orca.yaml** to **orca.yaml only** or **Run both** so Orca uses this setup hook.

## Headless Agent Playtesting

Use the [Pi playtest guide](playtest/README.md) for every playtest. DeepSeek Flash (`deepseek/deepseek-flash`) is the default. An explicitly requested comparison can select another model. The selected model makes every decision through the project extension, including targets and drafts. Automated simulations and unit tests do not count as playtests.

Use a fresh Pi process with `DEADEYE_SINGLE_CAMPAIGN=1` per campaign to prevent accidental resets. Set the requested run count and level cap explicitly. Verify the actual provider, model and tool calls before expanding a run. Report errors, usage and costs alongside completed outcomes. Clearing a lower test cap is an early cap clear. Only clearing level 100 wins the campaign.

## CI and Pages releases

GitHub Actions runs `npm ci`, `npm test`, `npm run smoke` and `npm run build` on pull requests, main pushes and manual runs. The job summary shows separate 25- and 100-game heuristic batches with unrestricted tiers and a level 15 cap. Review cap clear rates and average levels for balance changes. Errors and timeouts fail CI. Random win rates have no pass threshold.

Only a successful main build can upload the Pages artifact. Deployments run one at a time and skip outdated commits. To retry, rerun the workflow on the current main commit.

The Field Guide reads the version from `meta[name="game-version"]`. Future analytics can read that element's `content` property. The version metadata itself adds no tracking. Local and PR builds append `-dev` to the package version. To verify a release locally, run `RELEASE_BUILD=true npm run build` in a full checkout and inspect the meta tag in `dist/index.html`.

Releases use package.json major and minor plus the number of commits reachable from HEAD as the patch. The same commit always produces the same version. Merges can skip numbers. Keep main history intact and only advance major/minor. No version commits or tags are needed.
