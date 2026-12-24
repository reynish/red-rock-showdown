# Red Rock Showdown

A Wild West match-3 roguelike with 100 levels, three hero power slots, gold rerolls and 42 cards shared by heroes and outlaws. **Red Rock Showdown** is the repository and install manifest name. **Red Rock Redemption** is the HTML title and the name used by the Pi harness. The harness uses the `deadeye_*` tool identifiers.

## Install and play offline

Open [Red Rock Showdown](https://reynish.github.io/red-rock-showdown/) online and leave it open for the first download. Use **Install app** in a supported browser or **Share → Add to Home Screen** in Safari on iPhone. Open the installed app online once too, as it may have separate storage.

New installs request fullscreen on Android Chrome. On iPhone and iPad, the Home Screen app opens in standalone mode and the system status bar may remain visible. Existing Android installs can keep the previous display mode until Chrome updates the installed app. Browser tabs are unchanged.

After setup, reopen the same address or app offline to resume your last saved turn or reset from Settings. Try an offline reload before travelling. Fonts may look different offline. Clearing site data removes saves and the offline copy. On an online reload or return to the tab, the browser checks for updates. Once the worker has cached and verified the entire build, it reopens controlled game tabs on that build. An incomplete download leaves the previous build playable.

The production build generates `sw.js` from the finished files, including art for later levels. `npm test` checks the manifest and install requests against a temporary Vite build. The development server does not register the worker.

## Local quick start

Use Node 22 and run these commands from the checkout. Open the local URL Vite prints.

```bash
npm ci
npm run dev
```

[Four-build presets](#try-the-four-builds-locally) · [How to play](#playing-a-run) · [Power catalog](#shared-powers) · [Lifecycle](#lifecycle-run--stage--match--turn) · [Developer commands](#development--build) · [Model-driven playtesting](#headless-agent-playtesting)

## Try the four builds locally

During an idle player turn, open **Settings → Playtest builds**. Choose a trio, tier and encounter, then press **Start**. Every preset starts at level 15 with 18 ATK, 180 HP and 1× power. The opponents below appear in wave order.

| Preset | Opponents |
|---|---|
| Short | Dust Outlaw |
| Pack | Bounty Hunter, Rattler Bandit, Dust Outlaw |
| Boss | El Diablo, Dynamite Kid, Rattler Bandit |

Seed 30030 is the default. **New seed** increments it. To compare builds, hold seed, tier and encounter fixed. Different actions and random hits can diverge after the opening board.

| Build | Starting trio | Gives up |
|---|---|---|
| Gunslinger | Chain Reaction, High Noon, Bleed | Healing and protection |
| Survivor | Dynamite, Snap Shot, Heal | Status effects |
| Tactician | Deadeye, Guard, Weak | Area damage |
| Demolitionist | Dynamite, Shield, Strength | Dedicated single-target shots |

The result screen offers **Rerun · same seed**, **Rerun · new seed**, **Change build** and **Exit playtest**. During a preset, use Settings to switch builds on an idle turn or exit. Exit restores the suspended campaign. Refreshing loads the campaign from its compatible checkpoint if it was successfully saved. Presets write no campaign checkpoint, BEST, finished score or analytics. Same-origin development builds can share the same release key. Use a separate browser profile or port to isolate saves when comparing builds. See the [#30 offline diagnostics and screenshots](docs/four-build/README.md).

## Bounty upgrades

After clearing a level below the effective cap that is not a multiple of five, pick **one of three** distinct [upgrades](src/data/bounties.ts). Each pick changes one stat for the run. Repeated picks stack. The game then heals you using your updated maximum HP and bounty healing rate. Healing rounds to whole points and stops at full health.

| Upgrade | Stat | Start | Per pick | Limit |
|---|---|---:|---:|---|
| IRON SIGHTS | Attack | 18 | +4 | No cap |
| IRON CONSTITUTION | Maximum HP | 180 | +30 | No cap |
| SALOON TONIC | Bounty healing | 15% | +5 percentage points | 100% |
| HOLLOW POINTS | Hero power multiplier | 1.00× | +0.25× | No cap |

Saloon Tonic leaves the pool at 100%. Hollow Points scales direct power damage, healing, shields and status potency before rounding, without changing skull hits, reward heals or charge costs.

## Gold and power-draft rerolls

Gold is a run wallet, not an ability color. Every `gold` tile cleared by the player — in matches, cascades and Red-blast captures — grants **1 gold**, capped at **25 gold per encounter**. Enemy clears and enemy Red-blast captures grant 0 gold. The per-encounter counter resets on level entry; the wallet persists for the run.

At a power draft, **Reroll all three offers** discards the current screen and rolls three fresh distinct-color offers. Within one draft the price escalates **30 → 50 → 70 → 90 gold**, then stays at **90**. The price resets to 30 at the next power draft. Rerolling forfeits the previous screen without healing. The reroll button stays in view after a purchase. Holding Enter makes one purchase, and rapid taps in the same spot cannot select a new offer. When the next roll costs more than your balance, focus moves to the price explanation. The debit, reroll counter and exact replacement offers are applied together in one synchronous step and saved when browser storage is writable. An unchanged or invalid screen leaves the wallet and offers intact.

## Power drafts

Equip up to **three powers, one per color**, across four colors: Red (`dynamite`), Blue (`tonic`), Green (`cactus`) and Purple (`star`). You start with Red Tier I **Dynamite** (2×2 blast). After clearing a multiple of five below the effective cap (levels **5 through 95** in the full campaign), you get three offers of **three distinct colors**. A matching color replaces its current power, even when you have empty slots, and asks for confirmation. Cancel to return to the same offers.

A new color fills the next open slot. With a full tray, taking a fourth color opens a choice of which slot to replace. Selecting the slot confirms the swap. Cancel returns to the same screen. If a caller omits the slot, the engine picks the first eligible slot of the lowest equipped tier when several are legal. The Pi model chooses its replacement explicitly.

A full tray also gives the **Keep** option alongside the offers and gold reroll. Taking a card heals **20%** of maximum HP. Keeping gives **+3 ATK and 35% healing**. Taking new colors at levels 5 and 10 fills the tray before the level 15 draft, where Keep can first appear. Matching replacements can delay it.

Each offer independently rolls a tier first, then picks uniformly from eligible cards in that tier for its offered color. Already-equipped IDs and duplicate IDs or colors on the same screen are excluded. On reroll, discarded-screen IDs are excluded when possible, falling back to other unowned tiers and then relaxing prior-screen exclusions rather than charging for an invalid screen. Every color always has at least two unowned cards, so reduced pools still produce three distinct-color offers. These [odds](src/data/abilities.ts) stay fixed throughout the run.

| Tier | Per offer | Cards per color | Total |
|---|---:|---|---:|
| I | 60% | 3 Red, 3 Blue, 4 Green, 4 Purple | 14 |
| II | 30% | 3 Red, 3 Blue, 4 Green, 4 Purple | 14 |
| III | 10% | 3 Red, 3 Blue, 4 Green, 4 Purple | 14 |

The shared catalog has **42 cards** (14 abilities × three tiers), with no first-cast stat boosts, directional color support or alternate blast-focus variants.

## Playing a Run

Pick a target and swap adjacent tiles to match three. Skulls attack and colors charge powers automatically. A line of four or more or intersecting match lines can earn another turn for the acting side. Ordinary cascades can earn it too. When a cast creates new matches, `NEW_MATCHES` restarts the combo count and local extra-turn eligibility while preserving an already-pending extra turn. Clear level 100 to win.

The hero combat HUD shows current and maximum HP over a proportional health bar, alongside active shield and statuses (Strength, Double Attack, Bleed, Weak, Regeneration and Guard). Weak appears immediately on the affected hero or selected enemy. The badge counts down after each affected turn, including extra turns, and clears on expiry. The accessible Stats label mirrors the hero’s badge. The stage banner updates your **gold wallet** immediately as you earn gold or buy a reroll. The wallet tooltip shows how much of the 25-gold allowance you’ve earned in the current encounter. On an idle player turn, tap **Stats** or focus the vitals and press Enter or Space to see HP, ATK, power multiplier, shield, statuses, gold and bounty heal rate. Press Escape or Close to return.

The three-slot tray shows each equipped power’s matching gem and charge count. A power fires automatically at full charge, once per cast wave, and keeps excess charge up to one below full. Matching unowned colors or Gold never charges your powers. Select an equipped power to see its calculated impact and the factors behind it. Dynamite captures charge equipped colors and pay player gold once without a bonus skull attack or extra turns. Refill cascades resolve normally. Blue focuses damage, Green heals or protects and Purple modifies hits. Each simultaneous clear pools its matched skulls into one hit. Totals of 3, 4 and 5+ use 1×, 1.45× and 1.9× ATK, with a separate combo multiplier that adds 20 percentage points per cascade step after the first. The HUD shows applicable size and combo multipliers. Enemy volleys use the living outlaws’ average ATK and the first living outlaw’s caster statuses.

### Settings and high scores

During combat, open **Settings** with the gear at the top right to mute sound, toggle 2× speed or read the Field Guide. **Reset game** asks for confirmation before replacing your current run. Resetting keeps your high scores and best level. Mute and speed preferences are stored separately from the campaign.

During combat, the trophy at the top left opens **High scores**. Writable browser storage keeps the ten highest levels reached in finished campaigns, including defeats, with the end date and game version. Ties sort newest first. Unversioned records show “unknown”. Current, abandoned and preset runs are excluded. The separate **BEST** record updates only on reaching a strictly higher level, keeps the release that earned it, and includes progress in unfinished runs. The stage banner tooltip shows the current level and BEST, and the defeat dialog shows both.

### Resuming a run

With writable local storage, the game saves version 4 checkpoints at the start of each player turn, including extra turns. If you refresh or leave during a swap, cascade or enemy move, reopening the game returns you to the last saved playable turn. Pending bounty and power drafts save the exact offers, wallet, encounter gold counter and draft reroll counter. Active duel effects persist in combat saves. Encounter settlement clears them before refreshing the HUD or showing rewards, so draft saves contain no active duel effects.

Every checkpoint includes a schema number (`version`) and a separate release string (`gameVersion`). Both must match to resume. Each release uses its own local storage key so older tabs cannot replace or delete a newer run. Where Web Locks are available, tabs boot one at a time during an update. Boot imports a compatible save from the former shared key when the release key is absent. An update to a different release, a missing version or an invalid checkpoint starts a new level 1 run. BEST and completed scores survive updates. A higher BEST records the release that earned it. Ties and lower levels preserve its origin.

A “Previous game restored” notice shows the level when you return. Confirming a reset replaces the save. Victory and defeat clear it. Your best level and high scores stay separate and are preserved across releases. Saves stay on this device and browser profile. Clearing site data removes them. Reload recovery requires writable browser storage when the checkpoint is made and readable storage when it is restored.

## Lifecycle: run > stage > match > turn

Gameplay is nested in four levels, from the whole campaign down to a single swap. The `GameState` singleton in [state.ts](src/engine/state.ts) is the only durable model. Each level has a pure transition module that reads current facts and returns ordered state writes and effects; [combat.ts](src/engine/combat.ts) applies those operations and awaits animations, audio, storage and timers for both browser and headless play.

- **Run** ([run.ts](src/engine/run.ts)) — `active` (combat or draft) or ended (`victory` / `defeat`). `bootGame()` always dispatches `BOOT`: a validated checkpoint for this schema and release resumes at player-ready combat or the pending draft. A missing or invalid save (`BOOT(null)`) starts a fresh run at level 1. Reset requires idle combat plus confirmation (`CONFIRM_RESET`), and Play Again requires an ended run; both abandon or replace the run without scoring, as does `NEW_RUN`. Uncapped defeats and uncapped level 100 clears record a high score when storage is writable and queue an analytics event on eligible web clients. Lower caps end in an immediate cap clear without a draft or score.
- **Stage** ([stage.ts](src/engine/stage.ts)) — five consecutive levels (`ceil(encounter / 5)`, stages 1–20). Below the effective cap, winning steps 1–4 opens a bounty draft and winning step 5 opens a power draft with three distinct unowned offers and a reset reroll counter. At every encounter entry and on either outcome, shields and unused statuses expire before the next HUD refresh or reward. At the cap, a clear ends the run without offers. Bounty picks apply first, then heal from updated max HP and rate; power picks validate matching-color replacement, open-slot append, or lowest-tier default, keep requires three cards (+35% HP, +3 ATK), and cancelling replacement keeps the same offers (`CANCEL_REPLACEMENT`). `REROLL_POWER` requires `power_draft`, sufficient gold and a changed valid offer screen, then atomically debits gold, increments the draft reroll counter, replaces the offers and saves.
- **Match** ([match.ts](src/engine/match.ts)) — one encounter (`fighting` while `phase === 'combat'`). Stage entry clears shields and unused statuses (`CLEAR_DUEL_EFFECTS`) and match entry resets hero shield and charge, the per-encounter gold counter, offers, selection, extra-turn flag, side and AP while carrying hero HP, level, wallet and loadout. Each check returns `continue`, `won` (all enemies dead), or `lost` (hero HP ≤ 0, which wins priority on simultaneous KO); noncombat phases stop resolution without re-emitting outcomes. Both browser HUD clicks and headless calls use `TARGET`, which requires combat and a living enemy, works while busy, preserves focus and select sound, and never saves.
- **Turn** ([turn.ts](src/engine/turn.ts)) — one side's swap and resolution: `player_ready` → `swap_animating` → `clearing` → `casting` → `handoff` → `enemy_thinking` (with `stopped` on match end). `combat.ts` holds the live `TurnState` and a runtime resolution epoch. Only an idle player in combat can swap, and `SWAP`/`MOVE` require integer in-bounds orthogonally adjacent cells; invalid swaps reverse and unlock without spending a turn, running AI or saving. Each clear updates combo and 4+/intersection extra-turn eligibility, applies skulls, awards player gold (capped at 25/encounter), charges equipped cards of the active side, refills and checks the match. Casting fires ready waves (each card at most once per pass, with blast-captured tiles charging the active side before the next pass), emits realized-effect events (`effects.ts`), and re-enters `clearing` with fresh local combo and extra-turn eligibility if a power or blast refill creates new matches (retaining `pendingExtraTurn`). Settling ticks Weak once on the acting side. It consumes either extra source to keep the side and raise AP up to 4 (a capped streak indicator, still written at saturation), or switches sides and sets AP to 1. Regeneration then ticks on the side about to move. Dead boards reshuffle without changing sides; enemy turns stay locked and awaited until control returns to `player_ready`, which unlocks and checkpoints. Boot, encounter entry, preset start or exit, reset and replay reset turn authority to `player_ready` and invalidate the epoch so any suspended async chain stops after its current wait without mutating the new run.

Campaign checkpoints (version 4 on disk) validate armed effects against the source card and the caster’s attainable multiplier. A saved Weak above 100% from an earlier same-release build restores at 100% if its original product was valid. Checkpoints are written on match entry, settled player control (including extras), pending drafts and confirmed rerolls. With a valid stored checkpoint, reloading mid-resolution resumes the last settled checkpoint.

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

Hollow Points scales direct power damage, healing, shields and Purple potency. Guard, base skull damage, reward heals and gem costs stay fixed. Strength, Bleed and Weak can still modify skull hits. Keep each Red or Blue hit fractional through modifiers, including summed blast damage per foe. Round max-HP effects once per activation. Strength and Bleed multiply the hit, followed by Weak, Guard, rounding and shield. A positive raw hit rounds to at least 1 before shield. Full Weak reduces the hit to zero and still spends applicable Guard and Bleed charges. Deadeye skips shield only. Recasting Guard keeps the larger reduction and the larger remaining hit count. Other armed statuses overwrite their previous values, and shield pools stack. Strength affects all primary hits of a chain or blast. A repeat can spend another Bleed or Guard charge but cannot repeat captures or trigger itself. On an area attack it targets the first survivor in wave order. For a chain it attempts only the first hit, so a lethal opening hit spends the repeat. Enemy skull damage uses the living team's average ATK with the first living outlaw as caster.

Dynamite breaks skull ties in reading order. Skull Explosion consumes skulls in reading order. Chain Reaction draws uniformly before every hit. Regeneration ticks at the start of each own turn including extras. It scales the healing fraction by power at cast time, then multiplies by maximum HP and rounds each tick to the nearest whole HP (minimum 1). Weak reduces only the marked actor’s damage, up to 100% (zero damage). It expires after two affected-side turns, including extra turns. A pack skull volley uses the first living outlaw’s statuses even when another outlaw is focused. Marking a later outlaw affects its own powers and only affects volleys once it leads the pack.

### Direct effects, costs and theoretical scores

[Scoring](playtest/ability-score.ts) uses 50 × useful HP divided by cost at 18 ATK and 180 HP. The last column shows Short, Pack, Boss and the rounded mean of unrounded scores. These are theoretical estimates from [issue 30](https://github.com/reynish/red-rock-showdown/issues/30) at 1× power. The Boss model has one opponent; the Boss preset has three.

| Scenario | Opponents | Turns left | Outgoing hit | Incoming hit | Missing HP |
|---|---:|---:|---:|---:|---:|
| Short | 1 | 1 | 16 | 14 | 18 |
| Pack | 3 | 2 | 18 | 16 | 45 |
| Boss | 1 | 3 | 26 | 24 | 63 |

The model assumes one-third of each Dynamite window is skulls, enough skulls to reach Skull Explosion’s cap, and 40% of High Noon shots hitting below half HP. It counts expected extra damage, prevented HP loss and healing, bounded by the modeled turns or missing HP where applicable. It leaves out capture tempo, charge availability and interactions between cards. Scores are diagnostic only.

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

Both sides equip cards from the same 42-card catalog. Each card uses the same cost, overflow and direct effect on either side. Every living outlaw charges every matching card from each enemy clear or enemy Red-blast capture, even when two outlaws have the same card. The enemy AI scores charge and ready effects for each living outlaw and downweights ready heals at 70% HP or higher.

Only the hero receives bounties and gold. Enemies use a 1× power multiplier. Single- and multi-color loadouts coexist in a wave. Canyon Brute adds Shield at Tier II. Each row upgrades at the indicated level.

| First level | Enemy | Base HP / ATK | Powers | Tier II | Tier III |
|---:|---|---:|---|---:|---:|
| 6 | Dust Outlaw | 85 / 12 | Shield | 31 | 71 |
| 7 | Rattler Bandit | 92 / 11 | Heal | 36 | 76 |
| 8 | Dynamite Kid | 96 / 13 | Dynamite | 26 | 66 |
| 10 | Canyon Brute | 138 / 14 | Dynamite, adds Shield at II | 21 | 61 |
| 11 | Bounty Hunter | 114 / 14 | Strength and Shield | 21 | 61 |
| 15 | El Diablo | 265 / 18 | Dynamite and Strength | 20 | 60 |

[Enemy waves and scaling](src/data/enemies.ts) use fixed lineups through level 15, ending with El Diablo, Dynamite Kid and Rattler Bandit. From level 16, four three-enemy squads rotate by level. Every fifth level substitutes El Diablo with two allies, alternating Brute/Hunter and Hunter/Dynamite Kid starting at level 20.

Each level 1–100 has explicit HP and ATK multipliers in the per-level tables in [`src/data/enemies.ts`](src/data/enemies.ts) (`ENEMY_HP_MULTIPLIERS` and `ENEMY_ATK_MULTIPLIERS`, looked up with level floored and clamped to 1–100, and non-finite levels clamped to level 100). The tables are generated by [`playtest/enemy-curve.ts`](playtest/enemy-curve.ts) from the frozen calibration input [`playtest/curve-calibration.json`](playtest/curve-calibration.json), measured from a 40-campaign baseline at commit `6140398` (decision model `perplexity/pplx-decider-flash-v1.3:free`, median level 97, 19 wins). The HP target is measured player damage per turn times a target encounter length (`8 + 0.045 × level` turns, ×1.18 at boss finales); non-boss levels are step-limited (×0.88–1.20 per level), while boss levels are exempt from the HP step limiter and floored at 0.9× the retired curve. The ATK target starts from a threat budget — post-mitigation incoming damage as a fraction `phi = 0.10 + 0.80 × level/100` (×1.15 at bosses) of the median hero pool ×1.10 sustain, realized through the measured damage-per-ATK conversion `kappa` — combined by minimum with burst and attrition terms and then floored at the retired ATK curve before limiting: burst and attrition are pre-floor design targets; a plausible Strength-boosted 4x4 blast reaches ≈2.96x ATK (theoretical 4.44x), so realized hits can exceed the 2.66 design constant; the retired floor can raise per-fight incoming above the attrition target. Increases ramp in from level 21 over 25 levels so stages 1–4 match the retired ATK curve, with ATK step-limited ×0.90–1.12 per level on the pre-ramp ratio, followed by a post-pipeline midgame ATK softening over levels 36–61 (max 8% reduction, held at 41–55) adopted from the `858ff48` free replay (0/40 wins, deaths concentrated L41–50). Each HP multiplier cancels its wave's base-HP step, so multipliers are not themselves monotone even though non-boss group HP grows smoothly. Multiply base HP and ATK by the level's entry before rounding. Gem costs change only when the equipped card changes. Static balance charts for future tuning live in [docs/balance](docs/balance/README.md), regenerated offline from live engine tables and [playtest/curve-measurements.json](playtest/curve-measurements.json) (mutable latest evidence) with provenance footers from [playtest/curve-manifest.json](playtest/curve-manifest.json).

Mutable latest evidence ([playtest/curve-measurements.json](playtest/curve-measurements.json), separate from the frozen calibration input above) holds the current observed evidence: the dbb4022 free replay (tested SHA `dbb402214a6b9510671faa2928d72e497ab176a5`), 40 campaigns, 1 win (95% Wilson 0.4–12.9%), median level 45, 1,988 encounters, full level coverage with n=1 at 86–100 (only seed 24230026 reached levels 86–100 and supplies every observation there). Per-level snapshot `n` equals terminal reach (`run.perLevelReach`) at every level with zero coverage gaps; `n` is snapshot coverage, never a death-rate denominator. The `incoming_per_turn_med` proxy excludes shield expiry at duel boundaries (tracked separately in `shield_expiry_per_fight_*`); it is a net proxy and last-action changes after the final combat snapshot can be lost — e.g. L46 median incoming per turn is 2.21 (was 4.55 with draft shield expiry mixed in). On the pressure chart both at-risk shares are estimates: orange projects with frozen calibration kappa from `curve-calibration.json` (L49 ≈28.8% at 28.82%) rather than replay row kappa, and levels with 0<n<5 rest on 1–4 campaigns.

| Build | Wins / campaigns | Median level reached | Notes |
|---|---:|---:|---|
| `6140398` | 19/40 | 97 | Frozen calibration baseline (prior record retained under manifest `predecessors`) |
| `858ff48` | 0/40 | 44.5 | Pre-softening curve; L41–50 deaths are a concentration associated with attrition (15/27 entrants, 17.0 HP mean bounty shortfall conditional on 155 bounty clears) |
| `dbb4022` | 1/40 | 45 | Current curve with 8% midgame ATK softening (replayed under `858ff48` rules prefix); 1,988 encounters reconciled |

**Balance framing (owner decision required):** the stored Decisions batches went **19/40 wins, median L97 (`6140398`) → 0/40 wins, median L44.5 (`858ff48`) → 1/40 wins, median L45 (`dbb4022`)**; the current 95% Wilson win interval is **0.4–12.9% versus 32.9–62.5%** for the `6140398` baseline. ALL results are at the tested model skill (`perplexity/pplx-decider-flash-v1.3:free`) with no assumed human win target. The difficulty increase from the retired curve is not owner-approved balance: it awaits an explicit owner decision. These numbers describe one model's play, not human outcomes.

All three batches used seeds `24230001–24230040` and decision model `perplexity/pplx-decider-flash-v1.3:free` (free Decisions, $0 spend): shared seeds, diverging decisions — these comparisons are descriptive, not causal. Against `858ff48` on matched seeds, reached levels improved on 15 seeds, fell on 23 and tied on 2 (median paired delta −1.5) — descriptive only; seeds do not control Decisions divergence.

In `858ff48` then `dbb4022` order, stage 6–7 deaths were 6/39 on 858ff48, then 7/40 on dbb4022 (against 0/37 on `6140398`), while L41–50 conditional death rate fell from 55.6% (`858ff48`) to 46.2% (`dbb4022`) and mean bounty shortfall narrowed from 17.0 to 12.4 HP (conditional on 155 and 159 bounty clears respectively) in that same order. Open uncertainty: the L56–61 mean bounty shortfall was 2.1 HP (`858ff48`) then 29.3 HP (`dbb4022`) on 8 then 10 entrants, with deaths 2/8 on 858ff48 vs 2/10 on dbb4022 — small samples, flagged for the next tuning review rather than settled evidence of a later death shift.

![Enemy pressure by level: estimated turns to clear and hero HP pool at risk per fight, observed and frozen-kappa projected estimates](docs/balance/pressure-turns-risk.svg)

Chart links: [enemy ATK vs player ATK](docs/balance/enemy-atk-vs-player.svg) · [enemy HP vs player damage](docs/balance/enemy-hp-vs-player-damage.svg) · [pressure, turns and at-risk share](docs/balance/pressure-turns-risk.svg) · [snapshot sample coverage, terminal reach and hero max HP](docs/balance/reach-sample-bias.svg) · [balance tuning guide](docs/balance/README.md).

See [combat resolution](src/engine/combat.ts) for turn and reward timing and [actions](src/engine/actions.ts) for damage, shield and blast handling.

## Web score distribution

The production [GitHub Pages game](https://reynish.github.io/red-rock-showdown/) uses the existing Google Tag Manager container `GTM-TRRKX62P`. The [web integration](src/ui/analytics.ts) queues one [GA4 `post_score` event](https://developers.google.com/analytics/devguides/collection/ga4/reference/events#post_score) through the existing Google tag in `window.dataLayer` on defeat or victory. A `game_open` event also records each page startup. Both events include the running version and, when available, the highest completed score stored on this browser.

| Parameter | Type | Meaning |
|---|---|---|
| `game_version` | String | Running release on both events |
| `high_score`, `high_score_game_version` | Number, string | Highest completed level and its original release, or `unknown` for an unversioned score. Omitted when no score is stored |
| `run_start` | String | `fresh` or `resumed` on `game_open` |
| `score` | Number | Final level reached in this run, 1–100, independent of the BEST record |
| `run_outcome` | String | `defeat` or `victory`. Both can have score 100 |

The game records the finished score locally before queuing the event when storage is writable. Restarting before the end, closing the page and intermediate rewards do not post scores. Local development, other hosts, automated browsers, native wrappers and headless Pi runs are excluded. If the Pages URL changes, update the origin and path check. Tag Manager controls consent and delivery. The game does not override consent or retry blocked events.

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
├── graphics/                # Filtered WebP sprites, power icons and inline SVG tile art
├── styles/main.css          # Tailwind CSS v4, WebP canyon backdrop and western styling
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
npm run playtest:check # Type-check src and playtest (the .pi extension is outside this project)
npm test              # Run the automated regression suites
npm run smoke         # CI heuristic batches (25 and 100 runs capped at level 15)
node --import tsx playtest/redesign-diagnostics.ts # Seeded scoring, boss fights, progression and reroll comparisons
node --import tsx playtest/four-build-diagnostics.ts presets 30 # Seeded preset diagnostics
npm run preview       # Preview production build locally
```

The [historical #28/#29 diagnostic methods and results](docs/ability-redesign-assumptions.md#ability-diagnostics) separate isolated fights from campaigns that resume from the same level 10 draft. Append `solo`, `pack`, `progression` or `economy` to the diagnostics command to run one section. The economy section tracks clears at 15 and 25 in the same campaigns. Invalid and censored outcomes are excluded from paired clear estimates. The four-build CLI also accepts `campaign`, `solo` or `fixtures` in place of `presets`. Run a single suite with `node --import tsx --test playtest/analytics.test.ts`. These offline diagnostics are separate from presets played in the browser and model-driven campaigns.

### Orca worktrees

The `orca.yaml` setup runs `npm ci` and waits for setup to finish before agent startup. Credentials are managed separately under the [playtest guide](playtest/README.md).

Set **Settings → Repository → Command source & orca.yaml** to **orca.yaml only** or **Run both** so Orca uses this setup hook.

## Headless Agent Playtesting

Model-driven playtests default to the **$0** OpenRouter Decisions route with `perplexity/pplx-decider-flash-v1.3:free` pinned to Perplexity. Follow the [model-driven playtest guide](playtest/README.md) for route verification and the `npm run playtest:decisions` command. Stop if the credentials, quota, zero price or provider lock cannot be verified. The route permits neither chat nor paid fallback or model substitution. Paid alternatives, including direct DeepSeek Flash, require separate explicit approval of the model and route, campaign count, cap, total and per-campaign spend limits, and review gates. Approved paid runs require an external hard spending stop. The project extension makes no dollar guarantees.

Run each requested campaign in a fresh Decisions CLI process. For separately approved Pi campaigns, use an isolated Pi process with `DEADEYE_SINGLE_CAMPAIGN=1`. Set the campaign count and level cap explicitly. The selected model chooses each move, target, draft, slot replacement, Keep and gold reroll from the current observation through `deadeye_new_run` and `deadeye_act`. Verify the effective route and tool calls on the first campaign before expanding, and count that campaign toward the total. Report attempts, completed outcomes, errors, usage and spend. Distinguish reaching a level from clearing it. A lower-cap clear is a test outcome, and only a level 100 clear is victory.

Check the Decisions usage summary for per-field coverage before reporting campaign totals. Unknown usage is recorded separately from verified zero.

## CI and Pages releases

GitHub Actions runs `npm ci`, `npm test`, `npm run smoke` and `npm run build` on pull requests, main pushes and manual runs. The job summary shows separate 25- and 100-game heuristic batches with unrestricted tiers and a level 15 cap. Review completed denominators, variance and 120-player-swap truncations alongside clear rates and mean level. Stalls and the ten-minute smoke-step timeout fail CI. Random win rates have no pass threshold.

Only a successful main build can upload the Pages artifact. Deployments run one at a time and skip outdated commits. To retry, rerun the workflow on the current main commit.

Vite supplies the same build version to `meta[name="game-version"]`, the Field Guide, checkpoints, score records and analytics. Local and PR builds append `-dev` to the package version. To verify a release locally, run `RELEASE_BUILD=true npm run build` twice in a full-history checkout. Compare the meta tag in `dist/index.html` and the Field Guide with package major.minor and `git rev-list --count HEAD` each time.

Releases use package.json major and minor plus the number of commits reachable from HEAD as the patch. The same commit always produces the same version. Merges can skip numbers. Keep main history intact and only advance major/minor. No version commits or tags are needed.
