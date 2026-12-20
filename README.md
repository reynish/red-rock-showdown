# Red Rock Showdown

**TL;DR** A Wild West match-3 roguelike with 100 levels, three hero slots, gold-powered draft rerolls and 76 cards shared by heroes and outlaws across four ability colors.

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

Saloon Tonic leaves the pool at 100%. Hollow Points scales direct power damage, healing, shields and status potency before rounding, without changing skull hits, reward heals or charge costs.

## Gold and power-draft rerolls

Gold is a run wallet, not an ability color. Every `gold` tile cleared by the player — in matches, cascades and Red-blast captures — grants **1 gold**, capped at **25 gold per encounter**. Enemy clears and enemy Red-blast captures grant 0 gold. The per-encounter counter resets on level entry; the wallet persists for the run.

At a power draft, **Reroll all three offers** discards the current screen and rolls three fresh distinct-color offers. Within one draft the price escalates **30 → 50 → 70 → 90 gold**, then stays at **90**. The price resets to 30 at the next power draft. Rerolling forfeits the previous screen without healing. The reroll button stays in view after a purchase. Holding Enter makes one purchase, and rapid taps in the same spot cannot select a new offer. When the next roll costs more than your balance, focus moves to the price explanation. The debit, reroll counter and exact replacement offers are validated and saved together in one synchronous step, so reloading or double input cannot duplicate a roll or charge for an unchanged or invalid screen.

## Power drafts

Equip up to **three powers, one per color**, across four colors: Red (`dynamite`), Blue (`tonic`), Green (`cactus`) and Purple (`star`). You start with Red Tier I **Firecracker** (2×2 blast). Every fifth level from **5 through 95**, three cards of **three distinct colors** are offered. A matching color replaces its current power, even when you have empty slots, and asks for confirmation. Cancel to return to the same offers.

A new color fills the next open slot. With three powers equipped, the draft shows the offers, a paid reroll button and the option to **Keep** your loadout up front. Taking a card heals **20%** of maximum HP. Keeping gives **+3 ATK and 35% healing** instead. With one starter and unchanged draft rewards, Keep first becomes available after **level 15** (previously level 20).

Each offer independently rolls a tier first, then picks uniformly from eligible cards in that tier for its offered color. Already-equipped IDs and duplicate IDs or colors on the same screen are excluded. Support-only and boost-only cards are offered only in slots where the **post-pick** loadout still benefits from them (including same-color swaps). On reroll, discarded-screen IDs are excluded when possible, falling back to eligible direct cards and then relaxing prior-screen exclusions rather than charging for an invalid screen. These [odds](src/data/abilities.ts) stay fixed throughout the run.

| Tier | Per offer | Cards per color | Total | Support per cast, if present |
|---|---:|---|---:|---:|
| I | 60% | 1 direct, 3 support, 4 boost | 32 | +10% |
| II | 30% | 1 direct, 3 direct + support, 1 direct + boost, 1 support + boost (+2 Red focus) | 20 (+2 Red) | +15% |
| III | 10% | 1 direct, 3 direct + support + boost (+2 Red focus) | 12 (+2 Red) | +22% |

Standalone direct cards exist at every tier; Red Tier II and III also have Gold-focused and Cactus-focused blast variants (76 cards total).

## Playing a Run

Pick a target and swap adjacent tiles to match three. Skulls attack and colors charge powers automatically. Match four or more tiles or intersect lines for another turn. Clear level 100 to win.

The hero combat HUD shows current and maximum HP over a proportional health bar, alongside active shield, damage reduction and statuses (Strength, Repeat, Bleed, Weak and Guard). The stage banner shows your **gold wallet** and per-encounter gold progress. During your turn, tap **Stats** or focus the vitals and press Enter or Space to see effective stats, statuses and gold. Press Escape or Close to return.

The three-slot tray shows each equipped power’s matching gem and charge count. A power fires automatically at full charge. Matching unowned colors or Gold never charges your powers. Select an equipped power to see its calculated impact and the factors behind it. Red blasts clear a 2×2, 3×3 or 4×4 board area and deal capture damage once to every living outlaw, without granting charge or extra turns from captures. Blue grants shield plus Guard against the next hit. Green restores maximum-HP healing. Purple applies Strength, Repeat (damage only), Bleed and Weak. Skull hits show size and combo multipliers beside the hit when they apply. Enemy skulls use the living outlaws’ average ATK.

### Settings and high scores

Open **Settings** with the gear at the top right to mute sound, toggle 2× speed or read the Field Guide. **Reset game** asks for confirmation before replacing your current run. Resetting keeps your high scores and best level.

The trophy at the top left opens **High scores**. This browser stores your ten highest levels reached on runs that ended in defeat or victory, with each end date and game version. Earlier records without a version show “unknown”. Ties show the newest first. The current run and abandoned runs stay off the list. The separate best-level record includes progress during a run. Older versions saved only that number, so dated scores begin with runs finished after this update.

### Resuming a run

The game saves version 2 checkpoints in this browser’s local storage at the start of each player turn, including extra turns. If you refresh or leave during a swap, cascade or enemy move, reopening the game returns you to the last playable turn. Pending bounty and power drafts save the exact offers, gold wallet, encounter gold counter and draft reroll counter, along with active duel statuses.

Every checkpoint includes a schema number (`version`) and a separate release string (`gameVersion`). Both must match to resume. An update to a different release, a missing version or an invalid checkpoint starts a new level 1 run. BEST and completed scores survive updates. A higher BEST records the release that earned it. Ties and lower levels preserve its origin.

A “Previous game restored” notice shows the level when you return. Confirming a reset replaces the save. Victory and defeat clear it. Your best level and high scores stay separate and are preserved across releases. Saves stay on this device and browser profile. Clearing site data removes them, and blocking site storage prevents autosaving.

## Lifecycle: run > stage > match > turn

Gameplay is nested in four levels, from the whole campaign down to a single swap. The `GameState` singleton in [state.ts](src/engine/state.ts) is the only durable model. Each level has a pure transition module that reads current facts and returns ordered state writes and effects; [combat.ts](src/engine/combat.ts) applies those operations and awaits animations, audio, storage and timers for both browser and headless play.

- **Run** ([run.ts](src/engine/run.ts)) — `active` (combat or draft) or ended (`victory` / `defeat`). `bootGame()` always dispatches `BOOT`: a validated checkpoint for this schema and release resumes at player-ready combat or the pending draft. A missing or invalid save (`BOOT(null)`) starts a fresh run at level 1. Reset requires idle combat plus confirmation (`CONFIRM_RESET`), and Play Again requires an ended run; both abandon or replace the run without scoring, as does `NEW_RUN`. Only uncapped defeats and uncapped level 100 clears record a high score and one analytics event. Lower caps end in an immediate cap clear without a draft or score.
- **Stage** ([stage.ts](src/engine/stage.ts)) — five consecutive levels (`ceil(encounter / 5)`, stages 1–20). Winning levels 1–4 of a stage opens a bounty draft; winning level 5 clears hero color support before HUD refresh and opens a power draft with three distinct productive offers and a reset reroll counter. Crossing into the next stage on draft pick also clears hero support. Bounty picks apply first, then heal from updated max HP and rate; power picks validate productive matching-color replacement, open-slot append, or lowest-tier default, keep requires three cards (+35% HP, +3 ATK), and cancelling replacement keeps the same offers (`CANCEL_REPLACEMENT`). `REROLL_POWER` requires `power_draft`, sufficient gold and a changed valid offer screen, then atomically debits gold, increments the draft reroll counter, replaces the offers and saves.
- **Match** ([match.ts](src/engine/match.ts)) — one encounter (`fighting` while `phase === 'combat'`). Entry resets duel boosts and statuses, hero shield and charge, the per-encounter gold counter, enemy support, offers, selection, extra-turn flag, side and AP while carrying hero HP, level, wallet and loadout. Each check returns `continue`, `won` (all enemies dead), or `lost` (hero HP ≤ 0, which wins priority on simultaneous KO); noncombat phases stop resolution without re-emitting outcomes. Both browser HUD clicks and headless calls use `TARGET`, which requires combat and a living enemy, works while busy, preserves focus and select sound, and never saves.
- **Turn** ([turn.ts](src/engine/turn.ts)) — one side's swap and resolution: `player_ready` → `swap_animating` → `clearing` → `casting` → `handoff` → `enemy_thinking` (with `stopped` on match end). `combat.ts` holds the live `TurnState` and a runtime resolution epoch. Only an idle player in combat can swap, and `SWAP`/`MOVE` require integer in-bounds orthogonally adjacent cells; invalid swaps reverse and unlock without spending a turn, running AI or saving. Each clear updates combo and 4+/intersection extra-turn eligibility, applies skulls, awards player gold (capped at 25/encounter), charges equipped cards of the active side, refills and checks the match. Casting fires ready waves, emits realized-effect events (`effects.ts`), and re-enters `clearing` with fresh local combo and extra-turn eligibility if a power or blast refill creates new matches (retaining `pendingExtraTurn`). Settling consumes either extra source to keep the side and raise AP up to 4 (a capped streak indicator, still written at saturation), or ticks Weak on the outgoing side, switches sides and sets AP to 1. Dead boards reshuffle without changing sides; enemy turns stay locked and awaited until control returns to `player_ready`, which unlocks and checkpoints. Boot, encounter entry (including draft picks), reset and replay reset turn authority to `player_ready` and invalidate the epoch so any suspended async chain stops after its current wait without mutating the new run.

Checkpoints (version 2 on disk) are written on match entry, settled player control (including extras), pending drafts and confirmed rerolls. Reloading mid-resolution resumes the last settled checkpoint.

### Run state diagram

```mermaid
stateDiagram-v2
    [*] --> Boot : page load
    Boot --> Active : BOOT with valid current-schema and same-release save / assign candidate, update BEST if higher, reopen draft if any
    Boot --> Active : BOOT missing, invalid, unversioned or incompatible save / fresh level 1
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
    [*] --> Playing : ENTER [integer encounter 1 to 100] / set stage, save BEST if higher, reset support if stage changed, enter match and save
    Playing --> Playing : CHECK continue
    Playing --> AwaitBounty : CHECK won [below effective cap and not fifth level] / lock, expire shields with attribution, clear boosts and statuses, victory sound, save BEST, roll 3 bounties, save
    Playing --> AwaitPower : CHECK won [below effective cap and fifth level] / lock, reset stage support, expire shields with attribution, clear boosts and statuses, victory sound, save BEST, reset rerolls, roll 3 distinct productive powers, save
    Playing --> Ended : CHECK won [encounter at least effective cap] / lock, reset stage support if fifth level, expire shields with attribution, clear boosts and statuses, save BEST, no offers
    Playing --> Ended : CHECK lost / expire shields with attribution, clear boosts and statuses, render HUD, lock, no stage-support reset
    AwaitBounty --> Playing : PICK_BOUNTY [valid index and encounter below 100] / apply bounty, heal from updated stats, lv + 1, enter next level
    AwaitPower --> Playing : PICK_POWER take [encounter below 100, valid offer and productive slot] / equip, heal 20%, lv + 1, enter next level
    AwaitPower --> Playing : PICK_POWER keep [encounter below 100, choice -1 and 3 powers equipped] / heal 35%, +3 ATK, lv + 1, enter next level
    AwaitPower --> AwaitPower : REROLL_POWER [gold >= price and changed valid screen] / debit gold, increment rerolls, set offers, save
    AwaitBounty --> AwaitBounty : invalid pick / ignored, same offers
    AwaitPower --> AwaitPower : invalid pick, insufficient gold, unchanged offers or CANCEL_REPLACEMENT / ignored, no charge
    note right of Playing
        Stage is ceil(encounter / 5), stages 1 to 20.
        CHECK outside combat stops with no writes.
        Entering a new stage clears hero color support.
    end note
```

### Match state diagram

```mermaid
stateDiagram-v2
    [*] --> Fighting : ENTER / reset phase, player side, AP 1, extra flag, lock, selection, offers, enemy support, hero shield, charge and encounter gold counter, spawn wave, focus first living enemy, init board
    Fighting --> Fighting : CHECK continue [hero alive and any enemy alive]
    Fighting --> Fighting : TARGET [combat and target enemy alive] / set focus, render enemies, no save
    Fighting --> Won : CHECK won [hero alive and all enemies dead] / stage expires shields before reward save
    Fighting --> Lost : CHECK lost [hero HP is 0 or less, wins simultaneous KO]
    Won --> [*]
    Lost --> [*]
    note right of Fighting
        Fighting is derived from GameState.phase === combat.
        CHECK outside combat stops resolution with no writes or repeated outcome.
        TARGET is allowed while busy and never changes turn or AP.
        Death retargets the first living enemy, or null when all are dead.
    end note
```

### Turn state diagram

```mermaid
stateDiagram-v2
    [*] --> PlayerReady
    PlayerReady --> SwapAnimating : SWAP [combat, player side, not busy, integer in-bounds adjacent cells] / lock, clear selection, swap and animate
    SwapAnimating --> PlayerReady : VALIDATED invalid / invalid FX, reverse swap, unlock, no turn, AI or save
    SwapAnimating --> Clearing : VALIDATED valid / combo 0, earnedExtraTurn false
    Clearing --> Clearing : CLEAR [matches found] / combo + 1, latch 4+ or intersection extra, skulls, player gold capped at 25, active-side charge, refill, check match
    Clearing --> Casting : EMPTY [no matches]
    Casting --> Clearing : NEW_MATCHES [power or blast refill created matches] / fresh combo and earnedExtraTurn, keep pendingExtraTurn
    Casting --> Handoff : SETTLED [earnedExtraTurn or pendingExtraTurn] / keep side, consume flag, write AP capped at 4 even at saturation
    Casting --> Handoff : SETTLED [no extra source] / tick Weak on outgoing side, switch side, AP 1
    Handoff --> Handoff : MOVES_CHECKED no moves / reshuffle without changing side
    Handoff --> PlayerReady : MOVES_CHECKED moves and player side / unlock, save checkpoint with game version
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

Standalone direct cards exist at Tiers I–III; support and boost variants carry as many distinct properties as their tier. The cost depends only on tier and source color. A card without a direct effect skips the role effect below while still applying its support and/or first-cast boost.

- **Direct** effects repeat every cast. Power and support multipliers scale blast capture damage (Red), shield (Blue), maximum-HP healing (Green) and Strength/Bleed/Weak potency (Purple), rounding once per target after summing. Guard percentage, blast size and Repeat count do not scale.
- **Support** stacks on every cast. Only direct effects of the target color benefit. All ready support applies before direct effects in that wave, regardless of slot order. Hero support lasts through the stage boss and resets before the power draft, even if you keep your cards. Outlaws share bonuses for the fight.
- **Boosts** apply to the caster once per card per duel. All fresh duel boosts in a ready wave apply to their casters before any direct effect in that wave, regardless of slot order, while remaining isolated to each card’s caster. Choose from +4 ATK, 10 percentage points of damage reduction, +0.20× power multiplier or +30 current and maximum HP. Damage reduction applies before Guard and shield, then temporary HP absorbs damage before regular HP. Unspent temporary HP, boosts, shield and statuses expire before rewards or the next encounter.

### Color pairs

Every source can support the other three colors. Read each row across for the **Tier III boost** attached to each target. The same pairs exist as Tier I support only and Tier II direct plus support.

| Source ↓ / Target → | Red (Dynamite) | Blue (Tonic) | Green (Cactus) | Purple (Star) |
|---|---|---|---|---|
| Red | — | ATK | Defense | Power |
| Blue | Defense | — | Power | HP |
| Green | Power | HP | — | ATK |
| Purple | HP | ATK | Defense | — |

The two extra Tier II cards per color use these combinations.

| Source | Direct + boost | Support target + boost |
|---|---|---|
| Red | Dynamite Toss + ATK | Cactus + defense |
| Blue | Buckshot + defense | Star + power |
| Green | Take Cover + power | Dynamite + HP |
| Purple | Quick Draw + HP | Tonic + ATK |

Red Tier II (`dynamite_toss_gold_focus`, `dynamite_toss_cactus_focus`) and Tier III (`fan_hammer_gold_focus`, `fan_hammer_cactus_focus`) also include standalone Gold-focused and Cactus-focused blast variants that prefer the window with the most of that tile (deterministic row-major tie-breaks). Support never scales skull hits, charge, blast size, Guard percentage, Repeat count or another support bonus.

### Direct effects and charge costs

| Tier | Power | Color | Cost | Base effect |
|---|---|---|---:|---|
| I | FIRECRACKER | Red | 7 | Random 2×2 blast; 4 damage per captured gem to every living outlaw (starter) |
| I | SAWED-OFF | Blue | 7 | Gain 18 shield and 50% Guard on the next incoming hit |
| I | DUST CLOAK | Green | 6 | Heal 12% of maximum HP |
| I | SPUR JAB | Purple | 7 | Strength: +8 damage on the caster’s next attack |
| II | DYNAMITE TOSS | Red | 11 | Skull-favored 3×3 blast; 3 damage per captured gem to every living outlaw |
| II | BUCKSHOT | Blue | 11 | Gain 35 shield and 60% Guard on the next incoming hit |
| II | TAKE COVER | Green | 10 | Heal 22% of maximum HP |
| II | QUICK DRAW | Purple | 10 | Repeat: the caster’s next attack deals its damage twice (damage only) |
| III | FAN HAMMER | Red | 16 | Skull-favored 4×4 blast; 2.5 damage per captured gem to every living outlaw |
| III | GATLING VOLLEY | Blue | 15 | Gain 60 shield and 70% Guard on the next incoming hit |
| III | IRONCLAD GRIT | Green | 14 | Heal 38% of maximum HP |
| III | DESPERADO | Purple | 15 | Bleed (+5 damage on the next 3 attacks received) and Weak (−5 outgoing damage for 2 turns) on the target |

## Enemy roster and powers

Levels 1–5 feature Dust Drifter (68 HP / 10 ATK), Cattle Rustler (82 / 11) and Saloon Brawler (112 / 13). These base stats scale from level one. All three rely on skulls alone. A Drifter also joins the level 6 wave.

Both sides equip cards from the same 76-card catalog. Each card uses the same cost, overflow, direct effect and support amount on either side. Every living outlaw charges every matching card from each enemy clear, even when two outlaws have the same card. The enemy AI scores the charge and ready effects for each of them, avoiding full-HP heals.

- Red blasts hit every living opponent with capture damage once per cast without charging powers or granting extra turns. Blue shields and Guards its caster. Green heals its caster. Purple Strength and Repeat buff the caster’s next attack, while Desperado inflicts Bleed and Weak on its focused opponent (the hero, when cast by an outlaw).
- Outlaws share one support total per color for their fight. A bonus survives its caster’s death until that team leaves play. Only the hero collects bounties and gold, so enemies start at a 1× power multiplier before duel boosts.
- Support and fresh duel boosts are credited across the whole ready group before the first direct effect, regardless of slot order (with each boost applying only to its caster). Newly charged powers fire in the next wave of that pass.

| First level | Enemy | Base HP / ATK | Initial loadout | Tier II from | Tier III from |
|---:|---|---:|---|---:|---:|
| 6 | Dust Outlaw | 85 / 12 | Sawed-Off | Buckshot → Star (31) | Gatling Volley → Star (71) |
| 7 | Rattler Bandit | 92 / 11 | Dust Cloak | Take Cover → Red (36) | Ironclad Grit → Red (76) |
| 8 | Dynamite Kid | 96 / 13 | Firecracker | Dynamite Toss → Blue (26) | Fan Hammer → Blue (66) |
| 10 | Canyon Brute | 138 / 14 | Firecracker | Dynamite Toss and Buckshot (21) | Fan Hammer and Gatling Volley (61) |
| 11 | Bounty Hunter | 114 / 14 | Spur Jab and Sawed-Off → Star | Quick Draw and Buckshot → Star (21) | Desperado and Gatling Volley → Star (61) |
| 15 | El Diablo | 265 / 18 | Firecracker and Spur Jab | Dynamite Toss → Star and Quick Draw → Red (20) | Fan Hammer → Star and Desperado → Red (60) |

Every wave’s support cards have a living direct-effect partner of the target color in that wave.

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

An average level of 25 was the historical target for the endless game. Track the current campaign by milestones instead. Players add powers after levels 5 and 10, fill their third slot and unlock Keep after level 15, replace or keep from level 20 onward, and face increasingly strong waves through level 100. Report reaching a milestone separately from clearing it. Only a level 100 clear is victory.

## Web score distribution

The production [GitHub Pages game](https://reynish.github.io/red-rock-showdown/) uses the existing Google Tag Manager container `GTM-TRRKX62P`. The [web integration](src/ui/analytics.ts) queues one [GA4 `post_score` event](https://developers.google.com/analytics/devguides/collection/ga4/reference/events#post_score) through the existing Google tag in `window.dataLayer` on defeat or victory. A `game_open` event also records each page startup. Both events include the running version and, when available, the highest completed score stored on this browser.

| Parameter | Type | Meaning |
|---|---|---|
| `game_version` | String | Running release on both events |
| `high_score`, `high_score_game_version` | Number, string | Highest completed level and its original release, or `unknown` for an unversioned score. Omitted when no score is stored |
| `run_start` | String | `fresh` or `resumed` on `game_open` |
| `score` | Number | Final level reached in this run, 1–100, independent of the BEST record |
| `run_outcome` | String | `defeat` or `victory`. Both can have score 100 |

Restarting before the end, closing the page and intermediate rewards do not post scores. Local development, other hosts, automated browsers, native wrappers and headless Pi runs are excluded. If the Pages URL changes, update the origin and path check. Tag Manager controls consent and delivery. The game does not override consent or retry blocked events.

The game targets the existing GA4 destination `G-80ZRS73GD6` via `gtag` and `send_to`. Do not add a second GA4 event tag or another loader for this event.

1. In GA4 **Admin → Custom definitions**, register [event-scoped dimensions](https://support.google.com/analytics/answer/14239696) for `score`, `run_outcome`, `game_version`, `high_score_game_version` and `run_start` if equivalent dimensions are unavailable. Keep the score numeric in the event.
2. In **Explore → Free form**, filter **Event name** to `post_score`, put the score dimension in rows and **Event count** in values. Filter by `game_version` for the running release or `high_score_game_version` for record provenance. Use outcome as columns to separate level-100 losses from victories. Counts represent completed runs, including repeat plays by the same person.

Run `node --import tsx --test playtest/analytics.test.ts` to check the event against an isolated data layer and fake script loader without contacting Google.

## Project Structure

```text
src/
├── audio/sound-fx.ts        # Synthesized Web Audio SFX engine (headless-safe)
├── data/                    # Tier I-III four-role abilities, 100 levels of enemy waves, bounty rewards
├── engine/                  # GameState, release-scoped v2 checkpoints, lifecycle machines, effects bus, combat, board, AI
├── graphics/                # SVG canyon backdrop, hero sprite, 9 outlaw palettes, tile art
├── styles/main.css          # Tailwind CSS v4 + western weathered-wood & comic styling
├── ui/                      # DOM-guarded 5-pip HUD + gold wallet, board input, FX animations, draft/reroll modals
├── types.ts                 # Shared TypeScript interfaces, statuses & campaign progression constants
└── main.ts                  # Browser bootstrap
playtest/
├── ability-score.ts         # Diagnostic expected useful effect/gem + realized per-10-swap tracker
├── paired-diagnostics.ts    # Paired stress tests and level 10 checkpoint forks
└── redesign-diagnostics.ts  # CLI report for scoring, reroll economy and paired clears
```

## Development & Build

```bash
npm ci
npm run dev           # Start local Vite dev server
npm run build         # Type-check game and playtests, then bundle to dist/
npm run playtest:check # Type-check the headless playtest harness
npm test  # Check shared card parity, four roles, gold rerolls, release compatibility, progression and scores
npm run smoke         # CI heuristic batches (25 and 100 runs capped at level 15)
node --import tsx playtest/redesign-diagnostics.ts # Seeded scoring, boss fights, progression and reroll comparisons
npm run preview       # Preview production build locally
```

The [diagnostic methods and results](docs/ability-redesign-assumptions.md#ability-diagnostics) separate isolated fights from campaigns that resume from the same level 10 draft. Append `solo`, `pack`, `progression` or `economy` to the diagnostics command to run one section. The economy section tracks clears at 15 and 25 in the same campaigns. Invalid and censored outcomes are excluded from paired clear estimates.

### Orca worktrees

The `orca.yaml` setup installs dependencies with `npm ci`, then copies `.env` and `.env.*` files from the primary checkout into matching relative paths in each new worktree. It skips `.git` and `node_modules`, preserves files already present in the worktree, and finishes before agent startup.

Set **Settings → Repository → Command source & orca.yaml** to **orca.yaml only** or **Run both** so Orca uses this setup hook.

## Headless Agent Playtesting

Use the [Pi playtest guide](playtest/README.md) for every playtest. DeepSeek Flash (`deepseek/deepseek-flash`) is the default. An explicitly requested comparison can select another model. The selected model makes every decision through the project extension, including targets and drafts. Automated simulations and unit tests do not count as playtests.

Use a fresh Pi process with `DEADEYE_SINGLE_CAMPAIGN=1` per campaign to prevent accidental resets. Set the requested run count and level cap explicitly. Verify the actual provider, model and tool calls before expanding a run. Report errors, usage and costs alongside completed outcomes. Clearing a lower test cap is an early cap clear. Only clearing level 100 wins the campaign.

## CI and Pages releases

GitHub Actions runs `npm ci`, `npm test`, `npm run smoke` and `npm run build` on pull requests, main pushes and manual runs. The job summary shows separate 25- and 100-game heuristic batches with unrestricted tiers and a level 15 cap. Review cap clear rates and average levels for balance changes. Errors and timeouts fail CI. Random win rates have no pass threshold.

Only a successful main build can upload the Pages artifact. Deployments run one at a time and skip outdated commits. To retry, rerun the workflow on the current main commit.

Vite supplies the same build version to `meta[name="game-version"]`, the Field Guide, checkpoints, score records and analytics. Local and PR builds append `-dev` to the package version. To verify a release locally, run `RELEASE_BUILD=true npm run build` in a full checkout and inspect the meta tag in `dist/index.html`.

Releases use package.json major and minor plus the number of commits reachable from HEAD as the patch. The same commit always produces the same version. Merges can skip numbers. Keep main history intact and only advance major/minor. No version commits or tags are needed.
