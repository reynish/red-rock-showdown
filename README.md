# Red Rock Showdown

**TL;DR** A Wild West match-3 roguelike with 100 levels, three hero slots, gold-powered draft rerolls and 42 cards shared by heroes and outlaws across four ability colors.

## Try the four builds locally

Use Node 22 on this draft branch. Run **npm ci**, then **npm run dev** and open the local address Vite prints. Use a fresh browser profile or port to keep experimental v4 checkpoints separate from older local builds. The published game does not include this experiment.

On your turn, open **Settings → Playtest builds**. Choose a trio, tier and encounter, then press **Start**. All presets have 18 ATK, 180 HP, 1× power and level 15 opponents. Short has one Dust Outlaw, Pack has three outlaws, and Boss has El Diablo with two allies. Seed 30030 is the default. **New seed** increments it. For an equal comparison leave the seed, tier and encounter unchanged when switching builds. Different actions and random hits can diverge after the opening board.

| Build | Starting trio | Gives up |
|---|---|---|
| Gunslinger | Chain Reaction, High Noon, Bleed | Healing and protection |
| Survivor | Dynamite, Snap Shot, Heal | Status effects |
| Tactician | Deadeye, Guard, Weak | Area damage |
| Demolitionist | Dynamite, Shield, Strength | Dedicated single-target shots |

Replay from the result screen or switch via Settings. **Exit playtest** resumes the suspended campaign. Refresh returns to the ordinary checkpoint. The preset does not write a save, BEST, scores or analytics. To compare normal progression, stay in the campaign and draft after every fifth clear. Rotate starting builds between testers. Before showing scores, ask what they gave up, which trio they would pick again, which card they would swap and why. See [offline comparisons and screenshots](docs/four-build/README.md).

## Install and play offline

New installs request fullscreen on Android Chrome. On iPhone and iPad, the Home Screen app opens in standalone mode and the system status bar may remain visible. Existing Android installs can keep the previous display mode until Chrome updates the installed app. Browser tabs are unchanged.

Open [Red Rock Showdown](https://reynish.github.io/red-rock-showdown/) online and leave it open for the first download. Use **Install app** in a supported browser or **Share → Add to Home Screen** in Safari on iPhone. Open the installed app online once too, as it may have separate storage.

After setup, reopen the same address or app offline to resume your last saved turn or reset from Settings. Try an offline reload before travelling. Fonts may look different offline. Clearing site data removes saves and the offline copy. On an online reload or return to the tab, the browser checks for updates. Once the worker has cached and verified the entire build, it reopens controlled game tabs on that build. An incomplete download leaves the previous build playable.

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

Equip up to **three powers, one per color**, across four colors: Red (`dynamite`), Blue (`tonic`), Green (`cactus`) and Purple (`star`). You start with Red Tier I **Dynamite** (2×2 blast). Every fifth level from **5 through 95**, three cards of **three distinct colors** are offered. A matching color replaces its current power, even when you have empty slots, and asks for confirmation. Cancel to return to the same offers.

A new color fills the next open slot. With three powers equipped, the draft shows the offers, a paid reroll button and the option to **Keep** your loadout up front. Taking a card heals **20%** of maximum HP. Keeping gives **+3 ATK and 35% healing** instead. With one starter and unchanged draft rewards, Keep first becomes available after **level 15** (previously level 20).

Each offer independently rolls a tier first, then picks uniformly from eligible cards in that tier for its offered color. Already-equipped IDs and duplicate IDs or colors on the same screen are excluded. On reroll, discarded-screen IDs are excluded when possible, falling back to other unowned tiers and then relaxing prior-screen exclusions rather than charging for an invalid screen. Every color always has at least two unowned cards, so reduced pools still produce three distinct-color offers. These [odds](src/data/abilities.ts) stay fixed throughout the run.

| Tier | Per offer | Cards per color | Total |
|---|---:|---|---:|
| I | 60% | 3 Red, 3 Blue, 4 Green, 4 Purple | 14 |
| II | 30% | 3 Red, 3 Blue, 4 Green, 4 Purple | 14 |
| III | 10% | 3 Red, 3 Blue, 4 Green, 4 Purple | 14 |

The shared catalog has **42 cards** (14 abilities × three tiers), with no first-cast stat boosts, directional color support or alternate blast-focus variants.

## Playing a Run

Pick a target and swap adjacent tiles to match three. Skulls attack and colors charge powers automatically. Match four or more tiles or intersect lines for another turn. Clear level 100 to win.

The hero combat HUD shows current and maximum HP over a proportional health bar, alongside active shield and statuses (Strength, Double Attack, Bleed, Weak, Regeneration and Guard). Weak appears immediately on the affected hero or selected enemy. The badge counts down after each affected turn, including extra turns, and clears on expiry. The accessible Stats label mirrors the hero’s badge. The stage banner updates your **gold wallet** immediately as you earn gold or buy a reroll. The wallet tooltip shows how much of the 25-gold allowance you’ve earned in the current encounter. During your turn, tap **Stats** or focus the vitals and press Enter or Space to see effective stats, statuses and gold. Press Escape or Close to return.

The three-slot tray shows each equipped power’s matching gem and charge count. A power fires automatically at full charge, once per cast wave, and keeps excess charge up to one below full. Matching unowned colors or Gold never charges your powers. Select an equipped power to see its calculated impact and the factors behind it. Dynamite captures charge equipped colors and pay player gold once without a bonus skull attack or extra turns. Refill cascades resolve normally. Blue focuses damage, Green heals or protects and Purple modifies hits. Skull hits show size and combo multipliers beside the hit when they apply. Enemy skulls use the living outlaws’ average ATK.

### Settings and high scores

Open **Settings** with the gear at the top right to mute sound, toggle 2× speed or read the Field Guide. **Reset game** asks for confirmation before replacing your current run. Resetting keeps your high scores and best level. Mute and speed preferences are stored separately from the campaign.

The trophy at the top left opens **High scores**. This browser stores your ten highest levels reached on runs that ended in defeat or victory, with each end date and game version. Earlier records without a version show “unknown”. Ties show the newest first. The current run and abandoned runs stay off the list. The separate best-level record includes progress during a run. Older versions saved only that number, so dated scores begin with runs finished after this update.

### Resuming a run

The game saves version 4 checkpoints in this browser’s local storage at the start of each player turn, including extra turns. If you refresh or leave during a swap, cascade or enemy move, reopening the game returns you to the last playable turn. Pending bounty and power drafts save the exact offers, gold wallet, encounter gold counter and draft reroll counter, along with active duel statuses. Earlier saves start a fresh run.

Every checkpoint includes a schema number (`version`) and a separate release string (`gameVersion`). Both must match to resume. Each release uses its own local storage key so older tabs cannot replace or delete a newer run. Where Web Locks are available, tabs boot one at a time during an update. Boot imports a compatible save from the former shared key when the release key is absent. An update to a different release, a missing version or an invalid checkpoint starts a new level 1 run. BEST and completed scores survive updates. A higher BEST records the release that earned it. Ties and lower levels preserve its origin.

A “Previous game restored” notice shows the level when you return. Confirming a reset replaces the save. Victory and defeat clear it. Your best level and high scores stay separate and are preserved across releases. Saves stay on this device and browser profile. Clearing site data removes them, and blocking site storage prevents autosaving.

## Lifecycle: run > stage > match > turn

Gameplay is nested in four levels, from the whole campaign down to a single swap. The `GameState` singleton in [state.ts](src/engine/state.ts) is the only durable model. Each level has a pure transition module that reads current facts and returns ordered state writes and effects; [combat.ts](src/engine/combat.ts) applies those operations and awaits animations, audio, storage and timers for both browser and headless play.

- **Run** ([run.ts](src/engine/run.ts)) — `active` (combat or draft) or ended (`victory` / `defeat`). `bootGame()` always dispatches `BOOT`: a validated checkpoint for this schema and release resumes at player-ready combat or the pending draft. A missing or invalid save (`BOOT(null)`) starts a fresh run at level 1. Reset requires idle combat plus confirmation (`CONFIRM_RESET`), and Play Again requires an ended run; both abandon or replace the run without scoring, as does `NEW_RUN`. Only uncapped defeats and uncapped level 100 clears record a high score and one analytics event. Lower caps end in an immediate cap clear without a draft or score.
- **Stage** ([stage.ts](src/engine/stage.ts)) — five consecutive levels (`ceil(encounter / 5)`, stages 1–20). Winning levels 1–4 of a stage opens a bounty draft; winning level 5 expires shields and unused statuses before HUD refresh and opens a power draft with three distinct unowned offers and a reset reroll counter. Bounty picks apply first, then heal from updated max HP and rate; power picks validate matching-color replacement, open-slot append, or lowest-tier default, keep requires three cards (+35% HP, +3 ATK), and cancelling replacement keeps the same offers (`CANCEL_REPLACEMENT`). `REROLL_POWER` requires `power_draft`, sufficient gold and a changed valid offer screen, then atomically debits gold, increments the draft reroll counter, replaces the offers and saves.
- **Match** ([match.ts](src/engine/match.ts)) — one encounter (`fighting` while `phase === 'combat'`). Stage entry clears shields and unused statuses (`CLEAR_DUEL_EFFECTS`) and match entry resets hero shield and charge, the per-encounter gold counter, offers, selection, extra-turn flag, side and AP while carrying hero HP, level, wallet and loadout. Each check returns `continue`, `won` (all enemies dead), or `lost` (hero HP ≤ 0, which wins priority on simultaneous KO); noncombat phases stop resolution without re-emitting outcomes. Both browser HUD clicks and headless calls use `TARGET`, which requires combat and a living enemy, works while busy, preserves focus and select sound, and never saves.
- **Turn** ([turn.ts](src/engine/turn.ts)) — one side's swap and resolution: `player_ready` → `swap_animating` → `clearing` → `casting` → `handoff` → `enemy_thinking` (with `stopped` on match end). `combat.ts` holds the live `TurnState` and a runtime resolution epoch. Only an idle player in combat can swap, and `SWAP`/`MOVE` require integer in-bounds orthogonally adjacent cells; invalid swaps reverse and unlock without spending a turn, running AI or saving. Each clear updates combo and 4+/intersection extra-turn eligibility, applies skulls, awards player gold (capped at 25/encounter), charges equipped cards of the active side, refills and checks the match. Casting fires ready waves (each card at most once per pass, with blast-captured tiles charging the active side before the next pass), emits realized-effect events (`effects.ts`), and re-enters `clearing` with fresh local combo and extra-turn eligibility if a power or blast refill creates new matches (retaining `pendingExtraTurn`). Settling ticks Weak once on the acting side. It consumes either extra source to keep the side and raise AP up to 4 (a capped streak indicator, still written at saturation), or switches sides and sets AP to 1. Regeneration then ticks on the side about to move. Dead boards reshuffle without changing sides; enemy turns stay locked and awaited until control returns to `player_ready`, which unlocks and checkpoints. Boot, encounter entry, preset start or exit, reset and replay reset turn authority to `player_ready` and invalidate the epoch so any suspended async chain stops after its current wait without mutating the new run.

Campaign checkpoints (version 4 on disk) validate armed effects against the source card and the caster’s attainable multiplier. A saved Weak above 100% from an earlier same-release build restores at 100% if its original product was valid. Checkpoints are written on match entry, settled player control (including extras), pending drafts and confirmed rerolls. Reloading mid-resolution resumes the last settled checkpoint.

### Run state diagram

```mermaid
stateDiagram-v2
    [*] --> Boot : prefer release key over shared save
    Boot --> Combat : BOOT fresh or restored combat
    Boot --> BountyDraft : BOOT saved bounty
    Boot --> PowerDraft : BOOT saved powers and rerolls
    Combat --> BountyDraft : non-fifth clear below cap
    Combat --> PowerDraft : fifth clear below cap
    BountyDraft --> Combat : valid PICK_BOUNTY
    PowerDraft --> Combat : valid PICK_POWER
    state "Preset (playtest + combat)" as Preset
    state "Result (playtest + victory or defeat)" as Result
    state "Reset dialog (still combat)" as ResetConfirm
    Combat --> Preset : START_PLAYTEST [idle] / suspend run
    Preset --> Result : CHECK won or lost
    Result --> Preset : START_PLAYTEST
    Preset --> Combat : EXIT_PLAYTEST / resume
    Result --> Combat : EXIT_PLAYTEST / resume
    Preset --> Preset : Replace
    Combat --> ResetConfirm : REQUEST_RESET [idle]
    ResetConfirm --> Combat : CANCEL_RESET / keep run
    ResetConfirm --> Combat : CONFIRM_RESET [idle] / fresh
    Combat --> Victory : MATCH_ENDED won at effective cap
    Combat --> Defeat : MATCH_ENDED lost
    Victory --> Combat : PLAY_AGAIN / fresh
    Defeat --> Combat : PLAY_AGAIN / fresh
    note right of Boot
        Resume requires valid schema and release, otherwise start at level 1.
        Restore updates BEST if higher. NEW_RUN starts fresh from any phase.
        PAGE_SHOW announces persisted active campaign restores.
    end note
    note right of Preset
        Replace dispatches START_PLAYTEST while idle.
        Result to Preset dispatches START_PLAYTEST for replay or a changed setup.
        Clear duel effects and lock on win or loss.
        No stage advancement, save, score or analytics.
        Exit restores the suspended run and its random source.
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
    [*] --> Playing : ENTER [integer encounter 1 to 100] / clear duel effects, set stage, save BEST if higher, enter match and save for this release
    Playing --> AwaitBounty : CHECK won [below effective cap and not fifth level] / lock, clear shields and unused statuses, victory sound, save BEST, roll 3 bounties, save
    Playing --> AwaitPower : CHECK won [below effective cap and fifth level] / lock, clear shields and unused statuses, victory sound, save BEST, reset rerolls, roll 3 distinct unowned powers, save
    Playing --> Ended : CHECK won [encounter at least effective cap] / lock, clear shields and unused statuses, render HUD, victory sound, save BEST, no offers
    Playing --> Ended : CHECK lost / clear shields and unused statuses, render HUD, lock
    AwaitBounty --> Playing : PICK_BOUNTY [valid index and encounter below 100] / apply bounty, heal from updated stats, lv + 1, enter next level
    AwaitPower --> Playing : PICK_POWER take [encounter below 100, valid offer and legal slot] / equip, heal 20%, lv + 1, enter next level
    AwaitPower --> Playing : PICK_POWER keep [encounter below 100, choice -1 and 3 powers equipped] / heal 35%, +3 ATK, lv + 1, enter next level
    AwaitPower --> AwaitPower : REROLL_POWER [gold >= price and changed valid screen] / debit gold, increment rerolls, set offers, save
    AwaitBounty --> AwaitBounty : invalid pick / ignored, same offers
    note right of AwaitPower
        Invalid pick, insufficient gold, unchanged offers or CANCEL_REPLACEMENT leave offers and gold intact.
    end note
    note right of Playing
        CHECK continue keeps Playing without writes.
        The adapter bypasses Stage in presets and clears duel effects on both outcomes.
        Stage is ceil(encounter / 5), stages 1 to 20.
        CHECK outside combat stops with no writes.
        CLEAR_DUEL_EFFECTS expires shields and unused statuses only.
    end note
```

### Match state diagram

```mermaid
stateDiagram-v2
    [*] --> Fighting : ENTER / reset phase, player side, AP 1, extra flag, lock, selection, offers, hero shield, charge and encounter gold counter, spawn wave, focus first living enemy, init board
    Fighting --> Won : CHECK won [hero alive and all enemies dead]
    Fighting --> Lost : CHECK lost [hero HP is 0 or less, wins simultaneous KO]
    Won --> [*]
    Lost --> [*]
    note right of Fighting
        Restored matches require a compatible release checkpoint.
        CHECK reports an outcome without writes. Continue while hero and any enemy live.
        Stage or the preset adapter clears duel effects on either terminal outcome.
        Preset wins and losses go directly to local results.
        Fighting is derived from GameState.phase === combat.
        CHECK outside combat stops resolution with no writes or repeated outcome.
        TARGET keeps Fighting and focuses a living foe even while busy, renders enemies and never saves or changes turn or AP.
        Death retargets the first living enemy, or null when all are dead.
    end note
```

### Turn state diagram

```mermaid
stateDiagram-v2
    [*] --> PlayerReady : new turn or compatible release restore
    PlayerReady --> SwapAnimating : SWAP [combat, player side, not busy, integer in-bounds adjacent cells] / lock, clear selection, swap and animate
    SwapAnimating --> PlayerReady : VALIDATED invalid / invalid FX, reverse swap, unlock, no turn, AI or save
    SwapAnimating --> Clearing : VALIDATED valid / combo 0, earnedExtraTurn false
    Clearing --> Clearing : CLEAR
    Clearing --> Casting : EMPTY
    Casting --> Clearing : NEW_MATCHES
    Casting --> Handoff : SETTLED [earnedExtraTurn or pendingExtraTurn] / tick Weak, keep side, consume flag, write AP capped at 4, tick Regeneration
    Casting --> Handoff : SETTLED [no extra source] / tick Weak on outgoing side, switch side, tick Regeneration, AP 1
    note right of Clearing
        CLEAR stays in Clearing and resolves matches, combo, extra turns, skulls, gold, charge and refill.
        EMPTY means no matches remain. NEW_MATCHES after refill resets combo and earned extra but keeps pendingExtraTurn.
    end note
    note right of Casting
        Spend the wave first. Stop executing on a terminal hit. Blast captures charge the active
        side's eligible colours and pay player gold once (capped); newly
        readied cards fire in the next pass.
    end note
    Handoff --> Handoff : MOVES_CHECKED no moves / reshuffle without changing side
    Handoff --> PlayerReady : MOVES_CHECKED moves and player side / unlock, save only in campaign
    Handoff --> EnemyThinking : MOVES_CHECKED moves and enemy side / stay locked
    EnemyThinking --> EnemyThinking : MOVES_CHECKED no moves / regenerate board and retry while locked
    EnemyThinking --> Clearing : MOVE [integer in-bounds adjacent best move swapped] / enemy side, combo 0, earnedExtraTurn false
    Clearing --> Stopped : STOP [match ended]
    Casting --> Stopped : STOP [match ended]
    note right of PlayerReady
        Repeated input while locked and events outside their owning step are ignored.
        STOP bypasses further handoff, reshuffle and player saves.
        Only Clearing and Casting dispatch STOP at runtime.
        Boot, encounter entry, reset, replay and preset start or exit reset directly to PlayerReady.
        The changed epoch cancels suspended work, including exits during a swap.
    end note
```

## Shared powers

At wave start each ready card spends charge. Cards execute in tray order, at most once per pass. A lethal early hit cancels later executions in the wave. Captures can ready another card for the next pass. A card keeps overflow up to cost minus one when spent. Leftover shields, unspent buffs and debuffs expire at encounter end.

Hollow Points scales direct damage, healing, shields and Purple potency. Guard stays fixed. Keep each Red or Blue hit fractional through modifiers, including summed blast damage per foe. Round max-HP effects once per activation. Strength and Bleed multiply the hit, followed by Weak, Guard, rounding and shield. Deadeye skips shield only. Recasting refreshes a status. Strength affects all primary hits of a chain or blast. A repeat can spend another Bleed or Guard charge but cannot repeat captures or trigger itself. On an area attack it targets the first survivor in wave order. For a chain it attempts only the first hit, so a lethal opening hit spends the repeat. Enemy skull damage uses the living team's average ATK with the first living outlaw as caster.

Dynamite breaks skull ties in reading order. Skull Explosion consumes skulls in reading order. Chain Reaction draws uniformly before every hit. Regeneration ticks at the start of each own turn including extras. It scales the healing fraction by power at cast time, then multiplies by maximum HP and rounds each tick to the nearest whole HP (minimum 1). Weak reduces only the marked actor’s damage, up to 100% (zero damage). It expires after two affected-side turns, including extra turns. A pack skull volley uses the first living outlaw’s statuses even when another outlaw is focused. Marking a later outlaw affects its own powers and only affects volleys once it leads the pack.

### Direct effects, costs and theoretical scores

[Scoring](playtest/ability-score.ts) uses 50 × useful HP divided by cost at 18 ATK and 180 HP. The last column shows Short, Pack, Boss and the rounded mean of unrounded scores. These are estimates from [issue 30](https://github.com/reynish/red-rock-showdown/issues/30), separate from observed encounters.

| Card and tier | Gems | Base effect | Scores |
|---|---:|---|---|
| DYNAMITE 1 | 7 | Blasts the 2×2 area with the most skulls. Deals 15% of ATK per captured skull and 5% per other captured tile to every living outlaw. Captures charge equipped colours and collect Gold, without a skull shot or extra turn. | 43 / 129 / 43 / 71 |
| DYNAMITE 2 | 11 | Blasts the 3×3 area with the most skulls. Deals 15% of ATK per captured skull and 5% per other captured tile to every living outlaw. Captures charge equipped colours and collect Gold, without a skull shot or extra turn. | 61 / 184 / 61 / 102 |
| DYNAMITE 3 | 16 | Blasts the 4×4 area with the most skulls. Deals 15% of ATK per captured skull and 5% per other captured tile to every living outlaw. Captures charge equipped colours and collect Gold, without a skull shot or extra turn. | 75 / 225 / 75 / 125 |
| SKULL EXPLOSION 1 | 6 | Detonates up to 2 skulls on the board and deals 40% of ATK to the focused outlaw, plus 20% of ATK per detonated skull. Fires even with zero skulls. Detonated skulls are not regular attacks. | 120 / 120 / 120 / 120 |
| SKULL EXPLOSION 2 | 9 | Detonates up to 3 skulls on the board and deals 60% of ATK to the focused outlaw, plus 20% of ATK per detonated skull. Fires even with zero skulls. Detonated skulls are not regular attacks. | 120 / 120 / 120 / 120 |
| SKULL EXPLOSION 3 | 12 | Detonates up to 4 skulls on the board and deals 80% of ATK to the focused outlaw, plus 20% of ATK per detonated skull. Fires even with zero skulls. Detonated skulls are not regular attacks. | 120 / 120 / 120 / 120 |
| CHAIN REACTION 1 | 6 | Hits 2 times for 60% of ATK each. Each hit strikes a random living outlaw; repeats are allowed and one survivor takes every remaining hit. | 180 / 180 / 180 / 180 |
| CHAIN REACTION 2 | 8 | Hits 3 times for 60% of ATK each. Each hit strikes a random living outlaw; repeats are allowed and one survivor takes every remaining hit. | 203 / 203 / 203 / 203 |
| CHAIN REACTION 3 | 11 | Hits 4 times for 60% of ATK each. Each hit strikes a random living outlaw; repeats are allowed and one survivor takes every remaining hit. | 196 / 196 / 196 / 196 |
| SNAP SHOT 1 | 5 | Deals 55% of ATK to one outlaw. | 99 / 99 / 99 / 99 |
| SNAP SHOT 2 | 7 | Deals 85% of ATK to one outlaw. | 109 / 109 / 109 / 109 |
| SNAP SHOT 3 | 9 | Deals 120% of ATK to one outlaw. | 120 / 120 / 120 / 120 |
| DEADEYE 1 | 6 | Deals 60% of ATK to one outlaw, bypassing Shield. | 90 / 90 / 90 / 90 |
| DEADEYE 2 | 8 | Deals 90% of ATK to one outlaw, bypassing Shield. | 101 / 101 / 101 / 101 |
| DEADEYE 3 | 10 | Deals 120% of ATK to one outlaw, bypassing Shield. | 108 / 108 / 108 / 108 |
| HIGH NOON 1 | 7 | Deals 65% of ATK to one outlaw, plus 50% more damage when the target is below half HP. | 100 / 100 / 100 / 100 |
| HIGH NOON 2 | 10 | Deals 100% of ATK to one outlaw, plus 50% more damage when the target is below half HP. | 108 / 108 / 108 / 108 |
| HIGH NOON 3 | 13 | Deals 145% of ATK to one outlaw, plus 50% more damage when the target is below half HP. | 120 / 120 / 120 / 120 |
| HEAL 1 | 7 | Restores 8% of maximum HP to the caster. | 100 / 100 / 100 / 100 |
| HEAL 2 | 10 | Restores 14% of maximum HP to the caster. | 90 / 125 / 125 / 113 |
| HEAL 3 | 13 | Restores 20% of maximum HP to the caster. | 69 / 138 / 138 / 115 |
| REGENERATION 1 | 5 | Restores 3% of maximum HP at the start of each of the caster’s next 3 turns. | 50 / 100 / 150 / 100 |
| REGENERATION 2 | 8 | Restores 5% of maximum HP at the start of each of the caster’s next 3 turns. | 56 / 113 / 169 / 113 |
| REGENERATION 3 | 12 | Restores 8% of maximum HP at the start of each of the caster’s next 3 turns. | 58 / 117 / 175 / 117 |
| SHIELD 1 | 7 | Adds 5% of maximum HP as Shield. Shield stacks within an encounter and expires at the end of the fight. | 64 / 64 / 64 / 64 |
| SHIELD 2 | 10 | Adds 8% of maximum HP as Shield. Shield stacks within an encounter and expires at the end of the fight. | 70 / 70 / 70 / 70 |
| SHIELD 3 | 12 | Adds 12% of maximum HP as Shield. Shield stacks within an encounter and expires at the end of the fight. | 58 / 92 / 92 / 81 |
| GUARD 1 | 5 | Reduces the next 2 incoming hits by 35%. Guard applies before Shield. | 49 / 112 / 168 / 110 |
| GUARD 2 | 8 | Reduces the next 2 incoming hits by 55%. Guard applies before Shield. | 48 / 110 / 165 / 108 |
| GUARD 3 | 10 | Reduces the next 2 incoming hits by 75%. Guard applies before Shield. | 53 / 120 / 180 / 118 |
| BLEED 1 | 3 | The focused outlaw takes +15% damage on the next 3 hits it receives. | 40 / 90 / 195 / 108 |
| BLEED 2 | 5 | The focused outlaw takes +25% damage on the next 3 hits it receives. | 40 / 90 / 195 / 108 |
| BLEED 3 | 7 | The focused outlaw takes +40% damage on the next 3 hits it receives. | 46 / 103 / 223 / 124 |
| STRENGTH 1 | 3 | The caster’s next attack deals +30% damage to every target it hits. | 80 / 90 / 130 / 100 |
| STRENGTH 2 | 5 | The caster’s next attack deals +55% damage to every target it hits. | 88 / 99 / 143 / 110 |
| STRENGTH 3 | 7 | The caster’s next attack deals +85% damage to every target it hits. | 97 / 109 / 158 / 121 |
| DOUBLE ATTACK 1 | 5 | The caster’s next attack hits the same target again for 50% of the original hit. | 80 / 90 / 130 / 100 |
| DOUBLE ATTACK 2 | 7 | The caster’s next attack hits the same target again for 75% of the original hit. | 86 / 96 / 139 / 107 |
| DOUBLE ATTACK 3 | 9 | The caster’s next attack hits the same target again for 100% of the original hit. | 89 / 100 / 144 / 111 |
| WEAK 1 | 3 | The focused outlaw deals 20% less damage for its next 2 turns, including extras. | 47 / 107 / 160 / 104 |
| WEAK 2 | 5 | The focused outlaw deals 35% less damage for its next 2 turns, including extras. | 49 / 112 / 168 / 110 |
| WEAK 3 | 7 | The focused outlaw deals 50% less damage for its next 2 turns, including extras. | 50 / 114 / 171 / 112 |

## Enemy roster and powers

Levels 1–5 feature Dust Drifter (68 HP / 10 ATK), Cattle Rustler (82 / 11) and Saloon Brawler (112 / 13). These base stats scale from level one. All three rely on skulls alone. A Drifter also joins the level 6 wave.

Both sides equip cards from the same 42-card catalog. Each card uses the same cost, overflow and direct effect on either side. Every living outlaw charges every matching card from each enemy clear or enemy Red-blast capture, even when two outlaws have the same card. The enemy AI scores the charge and ready effects for each of them, avoiding full-HP heals.

Only the hero receives bounties and gold. Enemies use a 1× power multiplier. Each loadout below upgrades to the next tier at the indicated level.

| First level | Enemy | Base HP / ATK | Powers | Tier II | Tier III |
|---:|---|---:|---|---:|---:|
| 6 | Dust Outlaw | 85 / 12 | Shield | 31 | 71 |
| 7 | Rattler Bandit | 92 / 11 | Heal | 36 | 76 |
| 8 | Dynamite Kid | 96 / 13 | Dynamite | 26 | 66 |
| 10 | Canyon Brute | 138 / 14 | Dynamite, adds Shield at II | 21 | 61 |
| 11 | Bounty Hunter | 114 / 14 | Strength and Shield | 21 | 61 |
| 15 | El Diablo | 265 / 18 | Dynamite and Strength | 20 | 60 |

[Enemy waves and scaling](src/data/enemies.ts) use fixed lineups through level 15. From level 16, four three-enemy squads rotate by level. Every fifth level substitutes El Diablo with two allies, alternating Brute/Hunter and Hunter/Dynamite Kid starting at level 20.

Each level 1–100 has explicit HP and ATK multipliers in the per-level tables in [`src/data/enemies.ts`](src/data/enemies.ts) (`ENEMY_HP_MULTIPLIERS` and `ENEMY_ATK_MULTIPLIERS`, looked up with level floored and clamped to 1–100, and non-finite levels clamped to level 100). The tables are generated by [`playtest/enemy-curve.ts`](playtest/enemy-curve.ts) from [`playtest/curve-measurements.json`](playtest/curve-measurements.json), measured from a 40-campaign baseline at commit `6140398` (decision model `perplexity/pplx-decider-flash-v1.3:free`, median level 97, 19 wins). The HP target is measured player damage per turn times a target encounter length (`8 + 0.045 × level` turns, ×1.18 at boss finales); non-boss levels are step-limited (×0.88–1.20 per level), while boss levels are exempt from the step limiter and floored at 0.9× the retired curve. The ATK target is a threat budget — post-mitigation incoming damage as a fraction `phi = 0.10 + 0.80 × level/100` (×1.15 at bosses) of the median hero pool ×1.10 sustain, realized through the measured damage-per-ATK conversion `kappa` — capped so the worst single hit stays ≤ 25% of the median hero pool and per-fight incoming stays ≤ 1.35× the bounty heal; increases ramp in from level 21 over 25 levels so stages 1–4 match the retired ATK curve, with ATK step-limited ×0.90–1.12 per level above the retired floor. Each HP multiplier cancels its wave's base-HP step, so multipliers are not themselves monotone even though non-boss group HP grows smoothly. Multiply base HP and ATK by the level's entry before rounding. Gem costs change only when the equipped card changes. Static balance charts for future tuning — enemy ATK vs player ATK, HP vs player damage potential, pressure measures, and reach/sample-size — live in [docs/balance](docs/balance/README.md), regenerated offline from the engine and playtest/curve-measurements.json.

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
├── data/                    # 42 Tier I-III four-role abilities, 100 levels of enemy waves, bounty rewards
├── engine/                  # GameState, release-scoped v4 checkpoints, lifecycle machines, effects bus, combat, board, AI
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
npm test  # Check 42-card parity, capture-charge blasts, gold rerolls, v4 checkpoints, progression and scores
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
