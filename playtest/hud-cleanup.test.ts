import { renderAbilityTray, renderEnemies } from '../src/ui/hud';
import { initSettings } from '../src/ui/settings';
import { showHeroStats, showPowerDraftModal } from '../src/ui/modals';
import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility } from '../src/data/abilities';
import { BOUNTY_REWARDS } from '../src/data/bounties';
import { chargeMatchedCards, fireReadyAbilities, startEncounter, startNewGame } from '../src/engine/combat';
import { calculateSkullHit, dealDamageToHero } from '../src/engine/actions';
import { decodeCheckpoint, encodeCheckpoint } from '../src/engine/checkpoint';
import { summarizeHero } from '../src/ui/hero-display';
import { applyDuelBoost, state } from '../src/engine/state';

interface FakeElement {
  id: string;
  textContent: string;
  innerHTML: string;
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
  // Intentionally omit FX IDs (hero-sprite-wrap, hero-muzzle-flash, callout-layer,
  // hero-stage, enemy-wrap-*, board-grid) so no stray FX timers are scheduled.
  const ids = [
    'hero-hp-fill',
    'hero-hp-text',
    'hero-atk-val',
    'btn-hero-stats',
    'hero-atk-bonus',
    'hero-shield-badge',
    'hero-mitigation-badge',
    'ability-tray',
    'next-power',
    'enemy-stage',
    'enemy-power-bonuses',
    'enemy-shield-badge',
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

test('hero display summary preserves run upgrades, stage support and match boosts across restore and reset', async () => {
  await withMockHudDom(async (el) => {
    state.instantMode = true;
    state.maxLevelCap = null;
    startNewGame();
    assert.equal(el['hero-atk-val'].textContent, '18');
    assert.equal(el['hero-hp-text'].textContent, '180 / 180');
    assert.ok(el['hero-atk-bonus'].hidden && el['hero-shield-badge'].hidden && el['hero-mitigation-badge'].hidden);

    for (const reward of BOUNTY_REWARDS) reward.apply();
    startEncounter(19);
    const h = state.hero;
    h.abilities = ['firecracker_boost_atk', 'sawed_off_dynamite'].map(createAbility);
    for (const card of h.abilities) card.current = card.max;
    await fireReadyAbilities();

    const summary = summarizeHero(h);
    assert.deepEqual(summary.run, { atk: 22, maxHp: 210, abilityMult: 1.25, bountyHealPct: 20 });
    assert.equal(summary.stageSupport.dynamite, 0.1);
    assert.equal(summary.match.atk, 4);
    assert.equal(el['hero-atk-val'].textContent, '22');
    assert.equal(el['hero-atk-bonus'].textContent, '+4');
    assert.match(el['btn-hero-stats'].attributes['aria-label'], /Attack 26, including 4 this match/);

    const restored = decodeCheckpoint(encodeCheckpoint(state));
    assert.ok(restored);
    assert.deepEqual(summarizeHero(restored.hero), summary);

    startEncounter(20);
    assert.ok(el['hero-atk-bonus'].hidden);
    assert.equal(summarizeHero(h).stageSupport.dynamite, 0.1);
    startEncounter(21);
    assert.equal(summarizeHero(h).stageSupport.dynamite, 0);
    assert.deepEqual(summarizeHero(h).run, summary.run);
    startNewGame();
    assert.equal(el['hero-atk-val'].textContent, '18');
  });
});

test('compact HUD sums match ATK and updates shield, mitigation and provisional health', async () => {
  await withMockHudDom(async (el) => {
    state.instantMode = true;
    startNewGame();
    const h = state.hero;
    for (const id of ['firecracker_boost_atk', 'sawed_off_boost_atk', 'firecracker_boost_maxHp', 'firecracker_boost_defense']) {
      applyDuelBoost(createAbility(id));
    }
    h.shield = 35;

    dealDamageToHero(11.6); // 10 after mitigation and rounding, entirely absorbed.
    assert.equal(el['hero-atk-val'].textContent, '18');
    assert.equal(el['hero-atk-bonus'].textContent, '+8');
    assert.equal(el['hero-hp-text'].textContent, '210 / 210');
    assert.equal(el['hero-shield-badge'].textContent, 'Shield 25');
    assert.equal(el['hero-mitigation-badge'].textContent, 'DMG −10%');

    dealDamageToHero(40); // 36 arrives at the shield, leaving 11 for HP.
    assert.ok(el['hero-shield-badge'].hidden);
    assert.equal(el['hero-hp-text'].textContent, '199 / 210');
    assert.equal(el['hero-hp-fill'].style.width, `${(199 / 210) * 100}%`);
    assert.equal(summarizeHero(h).match.provisionalHp, 19);
  });
});

test('reward screen repaints hero HUD and ability tray with unboosted stats matching the bounty modal', async () => {
  await withMockHudDom(async (el) => {
    state.instantMode = true;
    state.maxLevelCap = null;
    startNewGame();
    startEncounter(2);

    const h = state.hero;
    h.hp = 140;
    h.maxHp = 180;
    h.atk = 18;
    h.bountyHealPct = 15;
    h.abilityMult = 1;
    h.defense = 0;

    // Three duel boosts plus a lethal Red blast in the same wave.
    h.abilities = [
      createAbility('firecracker_boost_atk'),
      createAbility('firecracker_boost_maxHp'),
      createAbility('firecracker'),
    ];

    const lastEnemy = state.enemies[0];
    lastEnemy.hp = 10;
    state.enemies = [lastEnemy];
    state.targetEnemyId = lastEnemy.id;
    state.board = Array.from({ length: 7 }, (_, r) =>
      Array.from({ length: 8 }, (_, c) => (['skull', 'gold', 'cactus', 'star', 'tonic', 'dynamite'] as const)[(r * 3 + c * 2) % 6]));

    chargeMatchedCards({ dynamite: 21 });
    await fireReadyAbilities();

    assert.equal(state.phase, 'bounty_draft');
    assert.equal(h.boostedCards.size, 0);

    assert.equal(el['hero-atk-val'].textContent, '18');
    assert.equal(el['hero-hp-text'].textContent, '140 / 180');
    assert.equal(el['hero-hp-fill'].style.width, `${(140 / 180) * 100}%`);
    assert.ok(el['hero-atk-bonus'].hidden && el['hero-mitigation-badge'].hidden);
    assert.ok(
      el['modal-content'].innerHTML.includes('HP 140/180 · ATK 18 · Heal 15% · Power 1.00×'),
      `expected bounty modal to match unboosted hero HUD, got:\n${el['modal-content'].innerHTML}`,
    );
    assert.equal(el['ability-tray'].innerHTML.includes('Boost active.'), false);
  });
});

test('defeat screen repaints hero and living enemy HUD/trays with unboosted stats and clears Boost active.', async () => {
  await withMockHudDom(async (el) => {
    state.instantMode = true;
    state.maxLevelCap = null;
    startNewGame();
    startEncounter(20);

    const h = state.hero;
    h.hp = 180;
    h.maxHp = 180;
    h.atk = 18;
    h.bountyHealPct = 15;
    h.abilityMult = 1;
    h.defense = 0;
    h.abilities = [
      createAbility('firecracker_boost_atk'),
      createAbility('firecracker_boost_maxHp'),
      createAbility('firecracker_boost_defense'),
    ];

    const killer = state.enemies[0];
    const baseEnemyAtk = 20;
    const baseEnemyHp = 150;
    const baseEnemyMaxHp = 200;
    killer.atk = baseEnemyAtk;
    killer.hp = baseEnemyHp;
    killer.maxHp = baseEnemyMaxHp;
    killer.abilityMult = 1;
    killer.defense = 0;
    killer.abilities = [
      createAbility('spur_jab_boost_atk'),
      createAbility('spur_jab_boost_maxHp'),
      createAbility('fan_hammer_tonic'),
    ];
    state.enemies = [killer];
    state.targetEnemyId = killer.id;
    state.board = Array.from({ length: 7 }, (_, r) =>
      Array.from({ length: 8 }, (_, c) => (['skull', 'gold', 'cactus', 'star', 'tonic', 'dynamite'] as const)[(r * 3 + c * 2) % 6]));

    // Activate hero boosts first and confirm boosted HUD/tray rendering before defeat.
    state.turn = 'player';
    chargeMatchedCards({ dynamite: 21 });
    await fireReadyAbilities();
    assert.equal(el['hero-atk-val'].textContent, '18');
    assert.equal(el['hero-atk-bonus'].textContent, '+4');
    assert.equal(el['hero-hp-text'].textContent, '210 / 210');
    assert.equal(el['hero-mitigation-badge'].textContent, 'DMG −10%');
    assert.equal(el['ability-tray'].innerHTML.includes('Boost active.'), true);

    // Leave hero at lethal range, then let enemy activate boosts and kill hero in one pass.
    h.hp = 5;
    h.provisionalHp = 0;
    state.turn = 'enemy';
    chargeMatchedCards({ star: 14, dynamite: 16 });
    await fireReadyAbilities();

    assert.equal(state.phase, 'defeat');
    assert.equal(h.boostedCards.size, 0);
    assert.equal(killer.boostedCards.size, 0);

    // Hero HUD & ability tray reverted to unboosted values.
    assert.equal(el['hero-atk-val'].textContent, '18');
    assert.equal(el['hero-hp-text'].textContent, '0 / 180');
    assert.equal(el['hero-hp-fill'].style.width, '0%');
    assert.ok(el['hero-atk-bonus'].hidden && el['hero-mitigation-badge'].hidden);
    assert.equal(el['ability-tray'].innerHTML.includes('Boost active.'), false);

    // Living enemy HUD & ability row reverted to unboosted values.
    assert.equal(el['enemy-atk-val'].textContent, String(baseEnemyAtk));
    assert.equal(el['enemy-hp-text'].textContent, `${baseEnemyHp} / ${baseEnemyMaxHp}`);
    assert.equal(el['enemy-hp-fill'].style.width, `${(baseEnemyHp / baseEnemyMaxHp) * 100}%`);
    assert.equal(el['enemy-ability-row'].innerHTML.includes('Boost active.'), false);
  });
});

test('Red replacement waits for confirmation and cancellation keeps the draft open', async () => {
  await withMockHudDom(async (el) => {
    state.hero.abilities = [createAbility('firecracker')];
    const content = el['modal-content'];
    const pick = new EventTarget();
    const dialog = Object.assign(new EventTarget(), {
      innerHTML: '', returnValue: '', setAttribute() {}, showModal() {}, remove() {},
    });
    Object.assign(document, { createElement: () => dialog });
    Object.assign(content, { append() {}, querySelectorAll: () => [pick] });
    const picks: unknown[][] = [];
    const offer = createAbility('dynamite_toss_tonic');
    showPowerDraftModal([offer], (...args) => picks.push(args));
    assert.match(content.innerHTML, /REPLACE FIRECRACKER/);
    pick.dispatchEvent(new Event('click'));
    assert.ok(dialog.innerHTML.includes(offer.name));
    assert.match(dialog.innerHTML, /FIRECRACKER/);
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
    state.hero.abilities = ['firecracker', 'spur_jab', 'dust_cloak'].map(createAbility);
    const content = el['modal-content'];
    const offer = new EventTarget();
    const keep = new EventTarget();
    const dialog = Object.assign(new EventTarget(), {
      innerHTML: '', returnValue: '', setAttribute() {}, showModal() {}, remove() {},
    });
    Object.assign(document, { createElement: () => dialog });
    Object.assign(content, { append() {}, querySelector: (selector: string) => selector === '#btn-keep-loadout' ? keep : null, querySelectorAll: () => [offer] });
    const picks: unknown[][] = [];
    const show = () => showPowerDraftModal([createAbility('sawed_off')], (...args) => picks.push(args));

    show();
    assert.match(content.innerHTML, /Keep your powers · Heal 35% and gain 3 ATK/);
    assert.doesNotMatch(content.innerHTML, /Which power will you replace/);
    offer.dispatchEvent(new Event('click'));
    assert.match(dialog.innerHTML, /Which power will you replace/);
    assert.match(dialog.innerHTML, /value="2">Replace DUST CLOAK/);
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
    h.abilities = ['firecracker_boost_atk', 'dust_cloak_boost_maxHp', 'spur_jab_boost_defense'].map(createAbility);
    for (const card of h.abilities) applyDuelBoost(card);
    h.powerBonuses.dynamite = 0.22;
    h.bountyHealPct = 30;
    dealDamageToHero(10);
    const before = encodeCheckpoint(state);
    showHeroStats();
    assert.deepEqual(encodeCheckpoint(state), before);
    const text = modal.innerHTML.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
    assert.match(text, /Stats HP 201 \/ 210 Attack 22 Power ×1.00 Shield 0 Damage reduction 10% Statuses None Gold wallet 0 \(0\/25 this encounter\) After bounty pick Heal 30%/);
    assert.doesNotMatch(text, /This run/i);
    assert.doesNotMatch(text, /Color support/i);
    assert.doesNotMatch(text, /Boosts this match|Provisional HP/);
  });
});

test('equipped powers show only their current direct scaling across the four roles', async () => {
  await withMockHudDom(async (el) => {
    startNewGame();
    const h = state.hero;
    const tray = el['ability-tray'];
    h.abilities = [createAbility('firecracker')];
    h.abilities[0].current = 3;
    renderAbilityTray();
    assert.equal(el['next-power'].textContent, 'Next power after Lv 5');
    assert.doesNotMatch(tray.innerHTML, /locked-ability/);
    assert.match(tray.innerHTML, /3\/7/);
    assert.match(tray.innerHTML, /Fires automatically at 7 dynamite gems/);
    assert.match(tray.innerHTML, /Deals 4 damage per captured gem to each outlaw/);
    assert.match(tray.innerHTML, /Full blast deals 16 per outlaw before defenses/);
    assert.doesNotMatch(tray.innerHTML, /Power ×|DYNAMITE ×/);
    h.abilityMult = 1.25;
    h.powerBonuses.dynamite = 0.1;
    h.powerBonuses.cactus = 0.22;
    h.abilities = ['fan_hammer_tonic', 'dust_cloak', 'spur_jab', 'sawed_off_dynamite'].map(createAbility);
    renderAbilityTray();
    assert.ok(el['next-power'].hidden);
    assert.match(tray.innerHTML, /Deals 3 damage per captured gem to each outlaw/);
    assert.match(tray.innerHTML, /Full blast deals 55 per outlaw before defenses/);
    assert.match(tray.innerHTML, /Max HP 180 × 0.12 · Power ×1.25 · CACTUS ×1.22/);
    assert.match(tray.innerHTML, /Restores up to 33 HP/);
    assert.match(tray.innerHTML, /Next attack deals \+10 damage/);
    assert.equal(tray.innerHTML.match(/Power ×/g)?.length, 4);
    const enemy = state.enemies[0];
    enemy.abilities = [createAbility('fan_hammer_tonic')];
    state.enemyPowerBonuses.dynamite = 0.15;
    renderEnemies();
    assert.ok(el['enemy-ability-row'].innerHTML.includes('DYNAMITE ×1.15'));
    assert.doesNotMatch(el['enemy-ability-row'].innerHTML, /Power ×/);
  });
});

test('skull feedback carries the same unrounded size and combo factors as the hit', () => {
  assert.deepEqual(calculateSkullHit(18, 3), { atk: 18, sizeMult: 1, comboMult: 1, damage: 18 });
  assert.deepEqual(calculateSkullHit(30, 4, 2), { atk: 30, sizeMult: 1.45, comboMult: 1.2, damage: 43.5 * 1.2 });
  assert.equal(calculateSkullHit(18, 6).sizeMult, 1.9);
});
