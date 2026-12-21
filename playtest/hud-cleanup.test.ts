import { renderAbilityTray, renderEnemies, renderTopHUD } from '../src/ui/hud';
import { initSettings } from '../src/ui/settings';
import { showFieldGuide, showHeroStats, showPowerDraftModal } from '../src/ui/modals';
import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility, rollPowerDraftChoices } from '../src/data/abilities';
import { BOUNTY_REWARDS } from '../src/data/bounties';
import {
  attemptSwap,
  bootGame,
  chargeMatchedCards,
  fireReadyAbilities,
  rerollPowerDraft,
  startEncounter,
  startNewGame,
} from '../src/engine/combat';
import { calculateSkullHit, dealDamageToHero, tickRegen } from '../src/engine/actions';
import { decodeCheckpoint, encodeCheckpoint } from '../src/engine/checkpoint';
import { initBoard } from '../src/engine/board';
import { installRandom } from '../src/engine/random';
import { summarizeHero } from '../src/ui/hero-display';
import { state } from '../src/engine/state';
import { COLS, ROWS, TILE_TYPES, type TileType } from '../src/types';

test.beforeEach(() => {
  let seed = 42;
  test.mock.method(Math, 'random', () => (seed = (seed * 16807) % 2147483647) / 2147483647);
});

test.afterEach(() => {
  test.mock.restoreAll();
});

interface FakeElement {
  id: string;
  textContent: string;
  innerHTML: string;
  title: string;
  hidden: boolean;
  style: { width: string };
  classList: {
    classes: Set<string>;
    add: (...names: string[]) => void;
    remove: (...names: string[]) => void;
  };
  dataset: Record<string, string>;
  parentElement: { scrollTop: number } | null;
  contains: () => boolean;
  attributes: Record<string, string>;
  setAttribute: (name: string, value: string) => void;
  addEventListener: () => void;
  querySelectorAll: () => FakeElement[];
  querySelector: () => FakeElement | null;
}

function createFakeElement(id: string): FakeElement {
  const classes = new Set<string>();
  return {
    id,
    textContent: '',
    innerHTML: '',
    title: '',
    hidden: false,
    style: { width: '' },
    classList: {
      classes,
      add: (...names: string[]) => names.forEach((n) => classes.add(n)),
      remove: (...names: string[]) => names.forEach((n) => classes.delete(n)),
    },
    dataset: {},
    parentElement: null,
    contains: () => false,
    attributes: {},
    setAttribute(name, value) { this.attributes[name] = value; },
    addEventListener: () => {},
    querySelectorAll: () => [],
    querySelector: () => null,
  };
}

async function withMockHudDom(fn: (elements: Record<string, FakeElement>) => Promise<void>): Promise<void> {
  const ids = [
    'hero-hp-fill',
    'hero-hp-text',
    'hero-atk-val',
    'btn-hero-stats',
    'stage-banner-text',
    'encounter-pips',
    'gold-wallet',
    'gold-wallet-val',
    'hero-shield-badge',
    'hero-status-badges',
    'ability-tray',
    'next-power',
    'enemy-stage',
    'enemy-shield-badge',
    'enemy-status-badge',
    'enemy-ability-row',
    'enemy-name',
    'enemy-atk-val',
    'enemy-hp-fill',
    'enemy-hp-text',
    'modal-overlay',
    'modal-content',
  ] as const;

  const elements: Record<string, FakeElement> = {};
  for (const id of ids) elements[id] = createFakeElement(id);
  elements['modal-content'].parentElement = { scrollTop: 0 };

  const prevDescriptor = Object.getOwnPropertyDescriptor(globalThis, 'document');
  Object.defineProperty(globalThis, 'document', {
    configurable: true,
    writable: true,
    value: {
      querySelectorAll: () => [],
      getElementById: (id: string) => elements[id] ?? null,
    },
  });

  try {
    await fn(elements);
  } finally {
    if (prevDescriptor) {
      Object.defineProperty(globalThis, 'document', prevDescriptor);
    } else {
      delete (globalThis as Record<string, unknown>).document;
    }
  }
}

test('hero display summary reflects bounty upgrades, shield and statuses across restore and reset', async () => {
  await withMockHudDom(async (el) => {
    state.instantMode = true;
    state.maxLevelCap = null;
    startNewGame();
    assert.equal(el['hero-atk-val'].textContent, '18');
    assert.equal(el['hero-hp-text'].textContent, '180 / 180');
    assert.ok(el['hero-shield-badge'].hidden && el['hero-status-badges'].hidden);

    for (const reward of BOUNTY_REWARDS) reward.apply();
    startEncounter(19);
    const h = state.hero;
    h.abilities = ['shield_t1', 'snap_shot_t1'].map(createAbility);
    h.status.guard = 0.35;
    h.status.guardHits = 2;
    h.status.guardSource = 'guard_t1';
    for (const card of h.abilities) card.current = card.max;
    await fireReadyAbilities();

    const summary = summarizeHero(h);
    assert.deepEqual(summary, {
      hp: 180, maxHp: 210, hpPercent: (180 / 210) * 100,
      atk: 22, shield: Math.round(210 * 0.05 * 1.25), abilityMult: 1.25, bountyHealPct: 20,
    });
    assert.equal(el['hero-atk-val'].textContent, '22');
    assert.equal(el['hero-shield-badge'].textContent, `Shield ${Math.round(210 * 0.05 * 1.25)}`);
    assert.equal(el['hero-status-badges'].textContent, 'GUARD 35% ×2');
    assert.match(el['btn-hero-stats'].attributes['aria-label'], /Attack 22\. Shield 13\. GUARD 35% ×2/);

    initBoard();
    const restored = decodeCheckpoint(encodeCheckpoint(state));
    assert.ok(restored);
    assert.deepEqual(summarizeHero(restored.hero), summary);

    startEncounter(20);
    assert.ok(el['hero-shield-badge'].hidden && el['hero-status-badges'].hidden);
    assert.equal(summarizeHero(h).shield, 0);
    startNewGame();
    assert.equal(el['hero-atk-val'].textContent, '18');
  });
});

test('reward screen repaints hero HUD and ability tray with cleared shield and statuses', async () => {
  await withMockHudDom(async (el) => {
    state.instantMode = true;
    state.maxLevelCap = null;
    startNewGame();
    startEncounter(2);

    const h = state.hero;
    h.hp = 140;
    h.abilities = [createAbility('shield_t1'), createAbility('dynamite_t1')];
    state.enemies = [state.enemies[0]];
    state.enemies[0].hp = 5;
    state.targetEnemyId = state.enemies[0].id;
    state.board = Array.from({ length: 7 }, (_, r) =>
      Array.from({ length: 8 }, (_, c) => (['skull', 'gold', 'cactus', 'star', 'tonic', 'dynamite'] as const)[(r * 3 + c * 2) % 6]));

    chargeMatchedCards({ cactus: 7, dynamite: 7 });
    await fireReadyAbilities();

    assert.equal(state.phase, 'bounty_draft');
    assert.equal(h.shield, 0);
    assert.equal(h.status.guard, 0);
    assert.equal(el['hero-atk-val'].textContent, '18');
    assert.equal(el['hero-hp-text'].textContent, '140 / 180');
    assert.ok(el['hero-shield-badge'].hidden && el['hero-status-badges'].hidden);
    assert.ok(
      el['modal-content'].innerHTML.includes('HP 140/180 · ATK 18 · Heal 15% · Power 1.00×'),
      `expected bounty modal to match hero HUD, got:\n${el['modal-content'].innerHTML}`,
    );
    assert.doesNotMatch(el['ability-tray'].innerHTML, /GUARD|Support|Boost/);
  });
});

test('defeat screen repaints hero and living enemy HUD/trays with expired shields and statuses', async () => {
  await withMockHudDom(async (el) => {
    state.instantMode = true;
    state.maxLevelCap = null;
    startNewGame();
    startEncounter(20);

    const h = state.hero;
    h.hp = 5;
    h.abilities = [createAbility('dynamite_t1')];

    const killer = state.enemies[0];
    killer.hp = 150;
    killer.maxHp = 200;
    killer.abilities = [createAbility('shield_t3'), createAbility('dynamite_t3')];
    state.enemies = [killer];
    state.targetEnemyId = killer.id;
    state.board = Array.from({ length: 7 }, (_, r) =>
      Array.from({ length: 8 }, (_, c) => (['skull', 'gold', 'cactus', 'star', 'tonic', 'dynamite'] as const)[(r * 3 + c * 2) % 6]));

    state.turn = 'enemy';
    chargeMatchedCards({ cactus: 15, dynamite: 16 });
    await fireReadyAbilities();

    assert.equal(state.phase, 'defeat');
    assert.equal(h.hp, 0);
    assert.equal(killer.shield, 0);
    assert.equal(killer.status.guard, 0);
    assert.equal(el['hero-hp-text'].textContent, '0 / 180');
    assert.equal(el['hero-hp-fill'].style.width, '0%');
    assert.ok(el['hero-shield-badge'].hidden && el['hero-status-badges'].hidden);
    assert.equal(el['enemy-atk-val'].textContent, String(killer.atk));
    assert.equal(el['enemy-hp-text'].textContent, '150 / 200');
    assert.equal(el['enemy-shield-badge'].hidden, true);
    assert.equal(el['enemy-status-badge'].hidden, true);
  });
});

test('Blue draft cards and Field Guide show damage names, icons and no boost/support text', async () => {
  await withMockHudDom(async (el) => {
    startNewGame();
    state.hero.abilities = ['snap_shot_t1', 'deadeye_t1', 'high_noon_t1'].map(createAbility);
    renderAbilityTray();
    for (const id of ['snap_shot_t1', 'deadeye_t1', 'high_noon_t1']) {
      assert.ok(el['ability-tray'].innerHTML.includes(`./art/powers/${id}.webp`), id);
    }
    assert.doesNotMatch(el['ability-tray'].innerHTML, /SAWED-OFF|BUCKSHOT|GATLING|Support|Boost/i);

    showPowerDraftModal(['snap_shot_t1', 'deadeye_t1', 'high_noon_t1'].map(createAbility), () => {});
    for (const name of ['SNAP SHOT', 'DEADEYE', 'HIGH NOON']) {
      assert.ok(el['modal-content'].innerHTML.includes(name), name);
    }
    assert.doesNotMatch(el['modal-content'].innerHTML, /SAWED-OFF|BUCKSHOT|GATLING|productive/i);

    showFieldGuide();
    const guide = el['modal-content'].innerHTML;
    assert.match(guide, /42 powers/);
    assert.match(guide, /15% of ATK per captured skull plus 5% per other tile/);
    assert.match(guide, /Snap Shot \(55\/85\/120% of ATK\), Deadeye \(60\/90\/120%, bypassing Shield\) and High Noon/);
    assert.doesNotMatch(guide, /first-cast|Duel boosts|Stage support|team bonuses/i);
  });
});

test('Red replacement waits for confirmation and cancellation keeps the draft open', async () => {
  await withMockHudDom(async (el) => {
    state.hero.abilities = [createAbility('dynamite_t1')];
    const content = el['modal-content'];
    const pick = new EventTarget();
    const dialog = Object.assign(new EventTarget(), {
      innerHTML: '', returnValue: '', setAttribute() {}, showModal() {}, remove() {},
    });
    Object.assign(document, { createElement: () => dialog });
    Object.assign(content, { append() {}, querySelectorAll: () => [pick] });
    const picks: unknown[][] = [];
    const offer = createAbility('dynamite_t2');
    showPowerDraftModal([offer], (...args) => picks.push(args));
    assert.match(content.innerHTML, /REPLACE DYNAMITE/);
    pick.dispatchEvent(new Event('click'));
    assert.ok(dialog.innerHTML.includes(offer.name));
    assert.match(dialog.innerHTML, /DYNAMITE/);
    assert.equal(picks.length, 0);
    dialog.returnValue = 'cancel';
    dialog.dispatchEvent(new Event('close'));
    assert.equal(picks.length, 0);
    assert.equal(el['modal-overlay'].classList.classes.has('hidden'), false);
    pick.dispatchEvent(new Event('click'));
    dialog.returnValue = 'replace';
    dialog.dispatchEvent(new Event('close'));
    assert.deepEqual(picks, [[0, 0]]);
  });
});

test('a full draft shows Keep up front and asks for a slot after selecting a new color', async () => {
  await withMockHudDom(async (el) => {
    state.hero.abilities = ['dynamite_t1', 'strength_t1', 'heal_t1'].map(createAbility);
    const content = el['modal-content'];
    const offer = new EventTarget();
    const keep = new EventTarget();
    const dialog = Object.assign(new EventTarget(), {
      innerHTML: '', returnValue: '', setAttribute() {}, showModal() {}, remove() {},
    });
    Object.assign(content, { append() {}, querySelector: (selector: string) => selector === '#btn-keep-loadout' ? keep : null, querySelectorAll: () => [offer] });
    Object.assign(document, { createElement: () => dialog });
    const picks: unknown[][] = [];
    const show = () => showPowerDraftModal([createAbility('snap_shot_t1')], (...args) => picks.push(args));

    show();
    assert.match(content.innerHTML, /Keep your powers · Heal 35% and gain 3 ATK/);
    assert.doesNotMatch(content.innerHTML, /Which power will you replace/);
    offer.dispatchEvent(new Event('click'));
    assert.match(dialog.innerHTML, /Which power will you replace/);
    assert.match(dialog.innerHTML, /value="2">Replace HEAL/);
    assert.deepEqual(picks, []);
    dialog.returnValue = '2';
    dialog.dispatchEvent(new Event('close'));
    assert.deepEqual(picks, [[0, 2]]);
  });
});

test('settings only resets a settled run after explicit confirmation', async () => {
  await withMockHudDom(async el => {
    state.phase = 'combat';
    state.isBusy = true;
    const settings = new EventTarget();
    const reset = new EventTarget();
    const status = { textContent: '' };
    const dialog = Object.assign(new EventTarget(), {
      returnValue: '', setAttribute() {}, showModal() {}, remove() {},
    });
    Object.assign(document, {
      getElementById: (id: string) => id === 'btn-settings' ? settings : el[id],
      createElement: () => dialog,
    });
    let prompts = 0;
    Object.assign(el['modal-content'], {
      querySelector: (selector: string) => {
        if (selector === '#btn-restart') return reset;
        if (selector === '#reset-status') return status;
        return null;
      },
      append: () => { prompts++; },
    });
    let resets = 0;
    initSettings(() => { resets++; });
    settings.dispatchEvent(new Event('click'));
    reset.dispatchEvent(new Event('click'));
    assert.equal(prompts, 0);
    assert.equal(resets, 0);

    state.isBusy = false;
    reset.dispatchEvent(new Event('click'));
    assert.equal(prompts, 1);
    assert.equal(resets, 0);
    dialog.returnValue = 'cancel';
    dialog.dispatchEvent(new Event('close'));
    assert.equal(resets, 0);

    reset.dispatchEvent(new Event('click'));
    dialog.returnValue = 'reset';
    dialog.dispatchEvent(new Event('close'));
    assert.equal(resets, 1);
  });
});

test('stats are read-only during player input and never replace a draft or interrupt resolution', async () => {
  await withMockHudDom(async (el) => {
    startNewGame();
    const modal = el['modal-content'];
    modal.innerHTML = 'Offers';
    for (const phase of ['power_draft', 'bounty_draft'] as const) {
      state.phase = phase;
      showHeroStats();
      assert.equal(modal.innerHTML, 'Offers');
    }
    state.phase = 'combat';
    state.turn = 'enemy';
    showHeroStats();
    assert.equal(modal.innerHTML, 'Offers');
    state.turn = 'player';
    state.isBusy = true;
    showHeroStats();
    assert.equal(modal.innerHTML, 'Offers');
    state.isBusy = false;
    const h = state.hero;
    h.abilities = ['dynamite_t1', 'heal_t1', 'strength_t1'].map(createAbility);
    h.bountyHealPct = 30;
    dealDamageToHero(10);
    const before = encodeCheckpoint(state);
    showHeroStats();
    assert.deepEqual(encodeCheckpoint(state), before);
    const text = modal.innerHTML.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
    assert.match(text, /Stats HP 170 \/ 180 Attack 18 Power ×1.00 Shield 0 Statuses None Gold wallet 0 \(0\/25 this encounter\) After bounty pick Heal 30%/);
    assert.doesNotMatch(text, /Damage reduction|TempHP|Provisional|Color support|Boosts/i);
  });
});

test('equipped powers show only their current direct scaling across the four roles', async () => {
  await withMockHudDom(async (el) => {
    startNewGame();
    const h = state.hero;
    const tray = el['ability-tray'];
    h.abilities = [createAbility('dynamite_t1')];
    h.abilities[0].current = 3;
    renderAbilityTray();
    assert.equal(el['next-power'].textContent, 'Next power after Lv 5');
    assert.match(tray.innerHTML, /3\/7/);
    assert.match(tray.innerHTML, /Fires automatically at 7 dynamite gems/);
    assert.match(tray.innerHTML, /Deals 15% of ATK per captured skull \+ 5% of ATK per other tile to each outlaw/);
    assert.match(tray.innerHTML, /Full 2×2 blast deals 4–11 per outlaw before modifiers/);
    assert.doesNotMatch(tray.innerHTML, /Power ×|DYNAMITE ×/);
    h.abilityMult = 1.25;
    h.abilities = ['dynamite_t3', 'heal_t1', 'strength_t1', 'shield_t1'].map(createAbility);
    renderAbilityTray();
    assert.ok(el['next-power'].hidden);
    assert.match(tray.innerHTML, /Deals 15% of ATK per captured skull \+ 5% of ATK per other tile to each outlaw/);
    assert.match(tray.innerHTML, /Full 4×4 blast deals 18–54 per outlaw before modifiers/);
    assert.match(tray.innerHTML, /Max HP 180 × 8% · Power ×1.25/);
    assert.match(tray.innerHTML, /Restores up to 18 HP/);
    assert.match(tray.innerHTML, /Next attack deals \+38% damage to every target hit/);
    assert.match(tray.innerHTML, /Adds 11 stacking Shield/);
    assert.equal(tray.innerHTML.match(/Power ×/g)?.length, 4);
    const enemy = state.enemies[0];
    enemy.abilities = [createAbility('dynamite_t3')];
    renderEnemies();
    assert.ok(el['enemy-ability-row'].innerHTML.includes('15% of ATK per captured skull'));
    assert.doesNotMatch(el['enemy-ability-row'].innerHTML, /Power ×|support/i);
  });
});

test('skull feedback carries the same unrounded size and combo factors as the hit', () => {
  assert.deepEqual(calculateSkullHit(18, 3), { atk: 18, sizeMult: 1, comboMult: 1, damage: 18 });
  assert.deepEqual(calculateSkullHit(30, 4, 2), { atk: 30, sizeMult: 1.45, comboMult: 1.2, damage: 43.5 * 1.2 });
  assert.equal(calculateSkullHit(18, 6).sizeMult, 1.9);
});

test('top HUD gold wallet and X/25 tooltip stay live across matches, blasts, cap, rerolls, reload and reset', async () => {
  await withMockHudDom(async (el) => {
    const RUN_KEY = 'deadeye_current_run';
    const storage = new Map<string, string>();
    let runWrites = 0;
    const prevWindow = Object.getOwnPropertyDescriptor(globalThis, 'window');
    Object.defineProperty(globalThis, 'window', {
      configurable: true,
      value: {
        localStorage: {
          getItem: (key: string) => storage.get(key) ?? null,
          setItem: (key: string, value: string) => {
            if (key === RUN_KEY) runWrites++;
            storage.set(key, value);
          },
          removeItem: (key: string) => storage.delete(key),
        },
      },
    });

    const assertWallet = (gold: number, earned: number) => {
      assert.equal(state.gold, gold);
      assert.equal(state.goldEarnedThisEncounter, earned);
      assert.equal(el['gold-wallet-val'].textContent, String(gold));
      assert.ok(
        el['gold-wallet'].title.includes(`(${earned}/25 earned this encounter)`),
        `expected tooltip to show ${earned}/25, got: ${el['gold-wallet'].title}`,
      );
    };

    try {
      state.maxLevelCap = null;
      startNewGame();
      assertWallet(0, 0);

      // A three-gold match refills into a second three-gold match.
      startEncounter(1);
      assertWallet(0, 0);
      const calm: TileType[][] = Array.from({ length: ROWS }, (_, r) =>
        Array.from({ length: COLS }, (_, c) => TILE_TYPES[(r * 3 + c * 2) % TILE_TYPES.length]));
      calm[0].splice(0, 4, 'gold', 'gold', 'star', 'gold');
      state.board = calm;
      const refill: TileType[] = ['gold', 'gold', 'gold', 'skull', 'gold', 'tonic'];
      const restoreRandom = installRandom(source => {
        const tile = source === 'board' ? refill.shift() : undefined;
        return tile ? (TILE_TYPES.indexOf(tile) + 0.5) / TILE_TYPES.length : Math.random();
      });
      try {
        await attemptSwap(0, 2, 0, 3);
        assertWallet(6, 6);
      } finally {
        restoreRandom();
      }

      // Dynamite 4x4 capture awards only the remaining 3 gold up to the 25 cap.
      state.turn = 'player';
      state.enemies.forEach(e => { e.hp = e.maxHp = 500; });
      state.gold = 22;
      state.goldEarnedThisEncounter = 22;
      state.hero.abilities = [createAbility('dynamite_t3')];
      state.hero.abilities[0].current = 16;
      state.board = Array.from({ length: ROWS }, () => Array.from({ length: COLS }, () => 'gold' as TileType));
      renderTopHUD();
      assertWallet(22, 22);
      await fireReadyAbilities();
      assertWallet(25, 25);

      // Further captures at the cap neither add gold nor corrupt the tooltip.
      state.turn = 'player';
      state.hero.abilities[0].current = 16;
      state.board = Array.from({ length: ROWS }, () => Array.from({ length: COLS }, () => 'gold' as TileType));
      await fireReadyAbilities();
      assertWallet(25, 25);

      // Enemy captures pay nothing and leave the player HUD unchanged.
      startEncounter(5);
      assertWallet(25, 0);
      state.turn = 'enemy';
      state.enemies[0].abilities = [createAbility('dynamite_t3')];
      state.enemies[0].abilities[0].current = 16;
      state.board = Array.from({ length: ROWS }, () => Array.from({ length: COLS }, () => 'gold' as TileType));
      await fireReadyAbilities();
      assertWallet(25, 0);

      // Draft reroll debits 200 -> 170 once and updates the top HUD behind the modal.
      state.phase = 'power_draft';
      state.isBusy = true;
      state.enemies.forEach(e => { e.hp = 0; });
      state.targetEnemyId = null;
      state.gold = 200;
      state.goldEarnedThisEncounter = 12;
      state.powerDraftRerolls = 0;
      state.pendingPowers = rollPowerDraftChoices(state.hero.abilities);
      renderTopHUD();
      assertWallet(200, 12);

      const writesBeforeReroll = runWrites;
      assert.equal(rerollPowerDraft(), true);
      assertWallet(170, 12);
      assert.equal(runWrites, writesBeforeReroll + 1, 'reroll persists debit, counter and offers in one save');
      const rerolledOffers = state.pendingPowers.map(card => card.id);

      // Insufficient gold cannot debit again or write another checkpoint.
      state.gold = 20;
      renderTopHUD();
      const writesBeforeReject = runWrites;
      assert.equal(rerollPowerDraft(), false);
      assertWallet(20, 12);
      assert.equal(runWrites, writesBeforeReject);

      // Reload restores the exact rerolled wallet, offers and counter without extra writes.
      const writesBeforeReload = runWrites;
      assert.equal(bootGame(), true);
      assert.equal(state.powerDraftRerolls, 1);
      assert.deepEqual(state.pendingPowers.map(card => card.id), rerolledOffers);
      assertWallet(170, 12);
      assert.equal(runWrites, writesBeforeReload);

      // Encounter entry resets the per-encounter tooltip while keeping the wallet; new run resets both.
      startEncounter(6);
      assertWallet(170, 0);
      startNewGame();
      assertWallet(0, 0);
    } finally {
      if (prevWindow) Object.defineProperty(globalThis, 'window', prevWindow);
      else Reflect.deleteProperty(globalThis, 'window');
    }
  });
});

test('Weak previews cap at full suppression and explain extra turns and pack volleys', async () => {
  await withMockHudDom(async el => {
    startNewGame();
    state.hero.abilityMult = 2.25;
    state.hero.abilities = [createAbility('weak_t3'), createAbility('snap_shot_t1')];
    renderAbilityTray();
    const text = el['ability-tray'].innerHTML;
    assert.match(text, /Target deals 100% less damage/);
    assert.match(text, /Extra turns count/);
    assert.match(text, /first living outlaw/);
    assert.match(text, /before modifiers to one outlaw/);
    assert.doesNotMatch(text, /113%/);
  });
});

for (const side of ['player', 'enemy'] as const) {
  test(`Weak on the ${side} updates the HUD on cast, countdown and expiry`, async () => {
    await withMockHudDom(async el => {
      state.instantMode = true;
      startNewGame();
      startEncounter(1);
      const enemy = state.enemies[0];
      const heroTarget = side === 'player';
      const target = heroTarget ? state.hero : enemy;
      const badge = el[heroTarget ? 'hero-status-badges' : 'enemy-status-badge'];
      const check = (turns: number) => {
        const text = turns ? `WEAK −50% (${turns}T)` : '';
        assert.equal(target.status.weakTurns, turns);
        assert.equal(badge.textContent, text);
        assert.equal(badge.hidden, !turns);
        if (heroTarget) {
          const label = el['btn-hero-stats'].attributes['aria-label'];
          if (turns) assert.ok(label.endsWith(text), label);
          else assert.doesNotMatch(label, /WEAK/);
        }
      };
      await createAbility('weak_t3').execute({ caster: heroTarget ? enemy : undefined });
      check(2);
      for (const turns of [1, 0]) {
        state.board = Array.from({ length: ROWS }, (_, r) =>
          Array.from({ length: COLS }, (_, c) => TILE_TYPES[(r * 3 + c * 2) % TILE_TYPES.length]));
        if (heroTarget) {
          // Five Gold keeps control with the hero for both extra turns.
          state.board[0].splice(0, 5, 'gold', 'gold', 'star', 'gold', 'gold');
          state.board[1][2] = 'gold';
          await attemptSwap(0, 2, 1, 2);
        } else {
          // Three Gold hands control to the enemy for an ordinary response.
          state.board[0].splice(0, 4, 'gold', 'gold', 'star', 'gold');
          await attemptSwap(0, 2, 0, 3);
        }
        assert.equal(state.turn, 'player');
        check(turns);
      }
    });
  });
}

test('Regeneration I preview matches the stored tick at the 13.5 HP rounding boundary', async () => {
  await withMockHudDom(async el => {
    state.instantMode = true;
    startNewGame();
    const hero = state.hero;
    hero.hp = 100;
    hero.abilityMult = 2.5;
    const card = createAbility('regeneration_t1');
    hero.abilities = [card];
    renderAbilityTray();
    await card.execute({});
    tickRegen('player');
    assert.equal(hero.hp, 114);
    assert.match(el['ability-tray'].innerHTML, /Restores 14 HP at the start/);
  });
});
