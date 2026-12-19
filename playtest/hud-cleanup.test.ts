import { initSettings } from '../src/ui/settings';
import { showPowerDraftModal } from '../src/ui/modals';
import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility } from '../src/data/abilities';
import { BOUNTY_REWARDS } from '../src/data/bounties';
import { chargeMatchedCards, fireReadyAbilities, startEncounter, startNewGame } from '../src/engine/combat';
import { state } from '../src/engine/state';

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
  setAttribute: () => void;
  addEventListener: () => void;
  querySelectorAll: () => FakeElement[];
  querySelector: () => FakeElement | null;
}

function bonusText(row: FakeElement): string {
  return row.textContent.replaceAll('\u00a0', ' ');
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
    setAttribute: () => {},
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
    'hero-bonuses',
    'hero-run-bonuses',
    'hero-power-bonuses',
    'hero-duel-bonuses',
    'hero-shield-badge',
    'hero-shield-val',
    'ability-tray',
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

test('HUD separates run upgrades, stage support and duel boosts as each expires', async () => {
  await withMockHudDom(async (el) => {
    state.instantMode = true;
    state.maxLevelCap = null;
    startNewGame();
    const run = el['hero-run-bonuses'];
    const stage = el['hero-power-bonuses'];
    const duel = el['hero-duel-bonuses'];
    assert.ok(run.hidden && stage.hidden && duel.hidden);

    for (const reward of BOUNTY_REWARDS) reward.apply();
    startEncounter(19);
    state.hero.abilities = ['snap_shot_boost_abilityMult', 'sawed_off_gold'].map(createAbility);
    for (const card of state.hero.abilities) card.current = card.max;
    await fireReadyAbilities();
    const upgrades = 'Run · ATK +4 · Max HP +30 · Heal +5% · Power +0.25×';
    assert.ok(!run.hidden && !stage.hidden && !duel.hidden);
    assert.equal(bonusText(run), upgrades);
    assert.equal(bonusText(stage), 'Stage · gold +10%');
    assert.equal(bonusText(duel), 'Duel · Power +0.20×');

    startEncounter(20);
    assert.ok(duel.hidden && !stage.hidden);
    assert.equal(bonusText(stage), 'Stage · gold +10%');
    startEncounter(21);
    assert.ok(stage.hidden && !run.hidden);
    assert.equal(bonusText(run), upgrades);
    startNewGame();
    assert.ok(run.hidden);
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

    // All 4 duel boost stats (ATK, HP, DEF, PWR) plus a lethal direct hit in the same wave.
    h.abilities = [
      createAbility('snap_shot_boost_atk'),
      createAbility('snap_shot_boost_maxHp'),
      createAbility('snap_shot_boost_defense'),
      createAbility('high_noon_tonic'),
    ];

    const lastEnemy = state.enemies[0];
    lastEnemy.hp = 10;
    state.enemies = [lastEnemy];
    state.targetEnemyId = lastEnemy.id;

    chargeMatchedCards({ gold: 15 });
    await fireReadyAbilities();

    assert.equal(state.phase, 'bounty_draft');
    assert.equal(h.boostedCards.size, 0);

    assert.equal(el['hero-atk-val'].textContent, '18');
    assert.equal(el['hero-hp-text'].textContent, '140 / 180');
    assert.equal(el['hero-hp-fill'].style.width, `${(140 / 180) * 100}%`);
    assert.equal(el['hero-bonuses'].textContent, 'Heal 15% · Power 1.00×');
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
      createAbility('snap_shot_boost_atk'),
      createAbility('snap_shot_boost_maxHp'),
      createAbility('snap_shot_boost_defense'),
      createAbility('snap_shot_boost_abilityMult'),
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
      createAbility('snap_shot_boost_atk'),
      createAbility('snap_shot_boost_maxHp'),
      createAbility('high_noon_tonic'),
    ];
    state.enemies = [killer];
    state.targetEnemyId = killer.id;

    // Activate hero boosts first and confirm boosted HUD/tray rendering before defeat.
    state.turn = 'player';
    chargeMatchedCards({ gold: 6 });
    await fireReadyAbilities();
    assert.equal(el['hero-atk-val'].textContent, '22');
    assert.equal(el['hero-hp-text'].textContent, '210 / 210');
    assert.equal(el['hero-bonuses'].textContent, 'Heal 15% · Power 1.20× · DEF 10%');
    assert.ok(el['hero-run-bonuses'].hidden);
    assert.equal(bonusText(el['hero-duel-bonuses']), 'Duel · ATK +4 · Max HP +30 · DEF +10% · Power +0.20×');
    assert.equal(el['ability-tray'].innerHTML.includes('Boost active.'), true);

    // Leave hero at lethal range, then let enemy activate boosts and kill hero in one pass.
    h.hp = 5;
    h.provisionalHp = 0;
    state.turn = 'enemy';
    chargeMatchedCards({ gold: 15 });
    await fireReadyAbilities();

    assert.equal(state.phase, 'defeat');
    assert.equal(h.boostedCards.size, 0);
    assert.equal(killer.boostedCards.size, 0);

    // Hero HUD & ability tray reverted to unboosted values.
    assert.equal(el['hero-atk-val'].textContent, '18');
    assert.equal(el['hero-hp-text'].textContent, '0 / 180');
    assert.equal(el['hero-hp-fill'].style.width, '0%');
    assert.equal(el['hero-bonuses'].textContent, 'Heal 15% · Power 1.00×');
    assert.equal(el['ability-tray'].innerHTML.includes('Boost active.'), false);

    // Living enemy HUD & ability row reverted to unboosted values.
    assert.equal(el['enemy-atk-val'].textContent, String(baseEnemyAtk));
    assert.equal(el['enemy-hp-text'].textContent, `${baseEnemyHp} / ${baseEnemyMaxHp}`);
    assert.equal(el['enemy-hp-fill'].style.width, `${(baseEnemyHp / baseEnemyMaxHp) * 100}%`);
    assert.equal(el['enemy-ability-row'].innerHTML.includes('Boost active.'), false);
  });
});

test('Gold replacement waits for confirmation and cancellation keeps the draft open', async () => {
  await withMockHudDom(async (el) => {
    state.hero.abilities = [createAbility('snap_shot')];
    const content = el['modal-content'];
    const pick = new EventTarget();
    const dialog = Object.assign(new EventTarget(), {
      innerHTML: '', returnValue: '', setAttribute() {}, showModal() {}, remove() {},
    });
    Object.assign(document, { createElement: () => dialog });
    Object.assign(content, { append() {}, querySelectorAll: () => [pick] });
    const picks: unknown[][] = [];
    const offer = createAbility('snap_shot_star');
    showPowerDraftModal([offer], (...args) => picks.push(args));
    assert.match(content.innerHTML, /REPLACE SNAP SHOT/);
    pick.dispatchEvent(new Event('click'));
    assert.ok(dialog.innerHTML.includes(offer.name));
    assert.match(dialog.innerHTML, /SNAP SHOT/);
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

test('replacement confirmation compares outgoing and incoming cards with draft details', async () => {
  await withMockHudDom(async (el) => {
    state.hero.abilities = [createAbility('snap_shot_boost_atk'), createAbility('sawed_off')];
    const content = el['modal-content'];
    const pick = new EventTarget();
    const dialog = Object.assign(new EventTarget(), {
      innerHTML: '', className: '', returnValue: '', attributes: {} as Record<string, string>,
      setAttribute(name: string, value: string) { this.attributes[name] = value; },
      showModal() {}, remove() {},
    });
    Object.assign(document, { createElement: () => dialog });
    Object.assign(content, { append() {}, querySelectorAll: () => [pick] });
    const picks: unknown[][] = [];
    const current = state.hero.abilities[0];
    const offer = createAbility('deadeye_tonic');
    showPowerDraftModal([offer], (...args) => picks.push(args));
    assert.match(content.innerHTML, /Direct effect \+ support for <span class="capitalize">tonic<\/span>/);
    pick.dispatchEvent(new Event('click'));

    assert.equal(dialog.attributes['aria-labelledby'], 'confirm-power-title');
    assert.equal(dialog.attributes['aria-describedby'], 'confirm-power-summary');
    assert.match(dialog.className, /power-confirm-dialog/);
    assert.match(dialog.innerHTML, /REMOVE · SLOT 1/);
    assert.match(dialog.innerHTML, /ADD · SLOT 1/);
    for (const card of [current, offer]) {
      assert.ok(dialog.innerHTML.includes(card.name), `missing card name ${card.name}`);
      assert.ok(dialog.innerHTML.includes(card.desc), `missing card description ${card.name}`);
      assert.ok(dialog.innerHTML.includes(`⚡ ${card.max} ${card.color.toUpperCase()} GEMS`), `missing cost for ${card.name}`);
      assert.ok(dialog.innerHTML.includes(card.icon), `missing icon for ${card.name}`);
    }
    assert.match(dialog.innerHTML, /Tier I/);
    assert.match(dialog.innerHTML, /Tier II/);
    assert.match(dialog.innerHTML, /Duel boost only · first cast/);
    assert.match(dialog.innerHTML, /Direct effect \+ support for <span class="capitalize">tonic<\/span>/);
    assert.match(dialog.innerHTML, /Only one gold power is allowed\./);
    assert.match(dialog.innerHTML, /<button type="submit" autofocus[^>]*value="cancel">Cancel<\/button>/);
    assert.match(dialog.innerHTML, /<form method="dialog"/);

    dialog.returnValue = 'replace';
    dialog.dispatchEvent(new Event('close'));
    assert.deepEqual(picks, [[0, 0]]);
  });
});

test('new-color power fills an empty slot without opening replacement confirmation', async () => {
  await withMockHudDom(async (el) => {
    state.hero.abilities = [createAbility('snap_shot')];
    const content = el['modal-content'];
    const pick = new EventTarget();
    let dialogsCreated = 0;
    Object.assign(document, {
      createElement: () => {
        dialogsCreated++;
        return { innerHTML: '', setAttribute() {}, showModal() {}, remove() {} };
      },
    });
    Object.assign(content, { append() {}, querySelectorAll: () => [pick] });
    const picks: unknown[][] = [];
    showPowerDraftModal([createAbility('spur_jab')], (...args) => picks.push(args));
    assert.match(content.innerHTML, /ADD TO SLOT 2/);
    pick.dispatchEvent(new Event('click'));
    assert.equal(dialogsCreated, 0);
    assert.deepEqual(picks, [[0]]);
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
