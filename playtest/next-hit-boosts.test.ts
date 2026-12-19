import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility } from '../src/data/abilities';
import { BOUNTY_REWARDS } from '../src/data/bounties';
import { calculateHitDamage, dealDamageToEnemy, dealDamageToHero } from '../src/engine/actions';
import { decodeCheckpoint, encodeCheckpoint } from '../src/engine/checkpoint';
import {
  attemptSwap,
  bootGame,
  chooseBounty,
  fireReadyAbilities,
  playAgain,
  resetGame,
  startEncounter,
  startNewGame,
} from '../src/engine/combat';
import { armPendingHitBoost, state } from '../src/engine/state';
import { initPowerDescriptions, renderAbilityTray, renderEnemies, renderHeroHUD } from '../src/ui/hud';
import { HeadlessPlaytestSession } from './headless';
import { COLS, ROWS, TILE_TYPES, type TileType } from '../src/types';

const RUN_KEY = 'deadeye_current_run';
let storage: Map<string, string>;

test.beforeEach(() => {
  let seed = 42;
  test.mock.method(Math, 'random', () => (seed = seed * 16807 % 2147483647) / 2147483647);
  storage = new Map();
  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    value: {
      localStorage: {
        getItem: (key: string) => storage.get(key) ?? null,
        setItem: (key: string, value: string) => { storage.set(key, value); },
        removeItem: (key: string) => { storage.delete(key); },
      },
    },
  });
  state.instantMode = true;
  state.speedMult = 1;
  state.maxLevelCap = null;
  startNewGame();
});

test.afterEach(() => {
  test.mock.restoreAll();
  Reflect.deleteProperty(globalThis, 'window');
  Reflect.deleteProperty(globalThis, 'document');
  Reflect.deleteProperty(globalThis, 'Element');
});

function calmBoard(): TileType[][] {
  return Array.from({ length: ROWS }, (_, r) =>
    Array.from({ length: COLS }, (_, c) => TILE_TYPES[(r + c) % TILE_TYPES.length]));
}

function skullFreeBoard(): TileType[][] {
  const colors: TileType[] = ['dynamite', 'gold', 'star', 'tonic', 'cactus'];
  return Array.from({ length: ROWS }, (_, r) =>
    Array.from({ length: COLS }, (_, c) => colors[(r + c) % colors.length]));
}

function withSafeRefill(t: test.TestContext): void {
  const refillOrder: TileType[] = ['tonic', 'gold', 'dynamite', 'cactus'];
  let step = 0;
  t.mock.method(Math, 'random', () => {
    const tile = refillOrder[step++ % refillOrder.length];
    return (TILE_TYPES.indexOf(tile) + 0.1) / TILE_TYPES.length;
  });
}

test('central hit calculation rounds once across outgoing +50%, defense and incoming -50%', () => {
  assert.equal(calculateHitDamage(43.5, 0, 0.5, 0.5), 33);
  assert.equal(calculateHitDamage(43.5, 0.1, 0.5, 0.5), 29);
  assert.equal(calculateHitDamage(43.5, 0.1, 0.5, null), 59);
  assert.equal(calculateHitDamage(43.5, 0.1, null, 0.5), 20);
  assert.equal(calculateHitDamage(29.7, 0, 0.5, null), 45);
  assert.equal(calculateHitDamage(1, 0, null, 0.5), 1);
});

test('central damage processing consumes combined offense and defense charges once before shield absorption', () => {
  const enemy = state.enemies[0];
  enemy.hp = enemy.maxHp = 200;
  enemy.shield = 20;
  state.hero.hp = state.hero.maxHp = 180;
  state.hero.shield = 20;
  const heroAtk = createAbility('snap_shot_boost_atk');
  const heroDef = createAbility('spur_jab_boost_defense');
  state.hero.abilities = [heroAtk, heroDef];
  armPendingHitBoost(heroAtk);
  armPendingHitBoost(heroDef);
  const enemyAtk = createAbility('snap_shot_boost_atk');
  const enemyDef = createAbility('firecracker_boost_defense');
  enemy.abilities = [enemyAtk, enemyDef];
  armPendingHitBoost(enemyAtk, enemy);
  armPendingHitBoost(enemyDef, enemy);

  dealDamageToEnemy(enemy, 40, state.hero);
  assert.deepEqual([enemy.shield, enemy.hp], [0, 190]);
  assert.equal(state.hero.pendingHitBoosts.attack, null);
  assert.equal(enemy.pendingHitBoosts.defense, null);
  assert.deepEqual(enemy.pendingHitBoosts.attack, { cardId: 'snap_shot_boost_atk', amount: 0.5 });

  dealDamageToHero(40, enemy);
  assert.deepEqual([state.hero.shield, state.hero.hp], [0, 170]);
  assert.equal(state.hero.pendingHitBoosts.defense, null);
  assert.equal(enemy.pendingHitBoosts.attack, null);

  dealDamageToEnemy(enemy, 40, state.hero);
  dealDamageToHero(40, enemy);
  assert.equal(enemy.hp, 150);
  assert.equal(state.hero.hp, 130);
});

test('dead, null or zero-damage targets never consume an outgoing charge, and non-damaging casts keep it armed', async () => {
  const enemy = state.enemies[0];
  const heroAtk = createAbility('snap_shot_boost_atk');
  state.hero.abilities = [heroAtk];
  armPendingHitBoost(heroAtk);
  const armed = { cardId: 'snap_shot_boost_atk', amount: 0.5 };
  dealDamageToEnemy(null, 40, state.hero);
  dealDamageToEnemy(enemy, 0, state.hero);
  enemy.hp = 0;
  dealDamageToEnemy(enemy, 40, state.hero);
  assert.deepEqual(state.hero.pendingHitBoosts.attack, armed);

  enemy.hp = 500;
  state.hero.maxHp = 180;
  state.hero.hp = 100;
  const cloak = createAbility('dust_cloak');
  state.hero.abilities = [cloak];
  cloak.current = cloak.max;
  await fireReadyAbilities();
  assert.equal(state.hero.hp, 100 + Math.round(180 * 0.12));
  assert.deepEqual(state.hero.pendingHitBoosts.attack, armed);
});

test('real attemptSwap: hero 4-skull extra turn boosts only the first skull hit and leaves ATK unchanged', async t => {
  withSafeRefill(t);
  state.hero.atk = 20;
  state.enemies[0].hp = state.enemies[0].maxHp = 5000;
  state.hero.abilities = [createAbility('snap_shot_boost_atk')];
  state.hero.abilities[0].current = 6;
  await fireReadyAbilities();
  assert.deepEqual(state.hero.pendingHitBoosts.attack, { cardId: 'snap_shot_boost_atk', amount: 0.5 });
  assert.equal(state.hero.atk, 20);

  state.board = calmBoard();
  state.board[0][0] = 'skull';
  state.board[0][1] = 'skull';
  state.board[0][3] = 'skull';
  state.board[1][2] = 'skull';

  await attemptSwap(0, 2, 1, 2);
  const firstHit = Math.round(20 * 1.45 * 1.5);
  assert.equal(5000 - state.enemies[0].hp, firstHit);
  assert.equal(state.turn, 'player');
  assert.equal(state.ap, 2);
  assert.equal(state.hero.pendingHitBoosts.attack, null);

  state.board = calmBoard();
  state.board[0].splice(0, 4, 'skull', 'skull', 'star', 'skull');
  await attemptSwap(0, 2, 0, 3);
  assert.equal(5000 - state.enemies[0].hp, firstHit + 20);
});

test('real attemptSwap: outlaw volley consumes the first living armed attacker and hero guard reduces before shield', async t => {
  withSafeRefill(t);
  startEncounter(6);
  const [outlaw, drifter] = state.enemies;
  outlaw.atk = 20;
  drifter.atk = 10;
  outlaw.abilities = [createAbility('snap_shot_boost_atk')];
  outlaw.abilities[0].current = 6;
  state.turn = 'enemy';
  await fireReadyAbilities();
  assert.deepEqual(outlaw.pendingHitBoosts, { attack: { cardId: 'snap_shot_boost_atk', amount: 0.5 }, defense: null });
  assert.equal(outlaw.atk, 20);

  state.hero.hp = state.hero.maxHp = 180;
  state.hero.shield = 10;
  state.hero.abilities = [createAbility('snap_shot_boost_defense')];
  state.hero.abilities[0].current = 6;
  state.turn = 'player';
  await fireReadyAbilities();
  assert.deepEqual(state.hero.pendingHitBoosts.defense, { cardId: 'snap_shot_boost_defense', amount: 0.5 });

  state.board = skullFreeBoard();
  state.board[0].splice(0, 4, 'gold', 'gold', 'dynamite', 'gold');
  state.board[3].splice(0, 4, 'skull', 'skull', 'gold', 'skull');
  await attemptSwap(0, 2, 0, 3);

  const avgAtk = (outlaw.atk + drifter.atk) / 2;
  const guardedVolley = Math.round(avgAtk * 1.5 * 0.5);
  assert.equal(guardedVolley, 11);
  assert.equal(state.hero.shield, 0);
  assert.equal(state.hero.hp, 180 - (guardedVolley - 10));
  assert.equal(state.turn, 'player');
  assert.equal(outlaw.pendingHitBoosts.attack, null);
  assert.equal(state.hero.pendingHitBoosts.defense, null);

  state.board = skullFreeBoard();
  state.board[0].splice(0, 4, 'gold', 'gold', 'dynamite', 'gold');
  state.board[3].splice(0, 4, 'skull', 'skull', 'gold', 'skull');
  await attemptSwap(0, 2, 0, 3);
  assert.equal(state.hero.hp, 180 - (guardedVolley - 10) - avgAtk);
});

test('direct + next-hit boost cards on both sides never buff their granting cast and never re-arm on later casts', async () => {
  for (const side of ['player', 'enemy'] as const) {
    for (const [cardId, mult, stat] of [
      ['deadeye_boost_atk', 2.6, 'attack'],
      ['quickdraw_boost_defense', 1.45, 'defense'],
    ] as const) {
      startNewGame();
      state.instantMode = true;
      startEncounter(20);
      state.enemies = [state.enemies[0]];
      state.turn = side;
      const actor = side === 'player' ? state.hero : state.enemies[0];
      const target = side === 'player' ? state.enemies[0] : state.hero;
      actor.atk = 20;
      actor.abilityMult = 1;
      target.hp = target.maxHp = 5000;
      const card = createAbility(cardId);
      actor.abilities = [card];
      const baseHit = Math.round(20 * mult);
      let expectedTotal = 0;

      for (let cast = 0; cast < 3; cast++) {
        if (cast === 1 && stat === 'defense') {
          if (side === 'player') dealDamageToHero(20, state.enemies[0]);
          else dealDamageToEnemy(state.enemies[0], 20, state.hero);
          assert.equal(actor.pendingHitBoosts.defense, null);
        }
        expectedTotal += cast === 1 && stat === 'attack' ? Math.round(20 * mult * 1.5) : baseHit;
        card.current = card.max;
        await fireReadyAbilities();
        assert.equal(5000 - target.hp, expectedTotal, `${side} ${cardId} total after cast ${cast + 1}`);
        assert.deepEqual(actor.pendingHitBoosts[stat], cast === 0 ? { cardId, amount: 0.5 } : null, `${side} ${cardId} cast ${cast + 1}`);
      }
    }
  }
});

test('High Noon primary and spillover consume an armed charge on the first hit only, then arm their own first-cast charge', async () => {
  startNewGame();
  state.instantMode = true;
  startEncounter(20);
  state.turn = 'player';
  const [e0, e1, e2] = state.enemies;
  state.hero.atk = 20;
  state.hero.abilityMult = 1;
  e0.hp = e0.maxHp = 10;
  e1.hp = e1.maxHp = 500;
  e2.hp = e2.maxHp = 500;
  state.targetEnemyId = e0.id;
  const prior = createAbility('snap_shot_boost_atk');
  state.hero.abilities = [prior];
  armPendingHitBoost(prior);

  const highNoon = createAbility('high_noon_star');
  state.hero.abilities = [highNoon];
  highNoon.current = highNoon.max;
  await fireReadyAbilities();

  assert.equal(e0.hp, 0);
  assert.equal(500 - e1.hp, Math.round(20 * 1.5));
  assert.equal(e2.hp, 500);
  assert.deepEqual(state.hero.pendingHitBoosts.attack, { cardId: 'high_noon_star', amount: 0.5 }, 'High Noon arms its own first-cast charge after both hits finish');
});

test('three-target Tonic volleys consume outgoing and incoming charges on only the first eligible hit on both sides', async () => {
  for (const side of ['player', 'enemy'] as const) {
    startNewGame();
    state.instantMode = true;
    startEncounter(20);
    state.turn = side;
    const volley = createAbility('sawed_off');

    if (side === 'player') {
      const actor = state.hero;
      actor.atk = 20;
      actor.abilityMult = 1;
      actor.abilities = [volley];
      const [e0] = state.enemies;
      for (const e of state.enemies) e.hp = e.maxHp = 500;
      armPendingHitBoost(createAbility('snap_shot_boost_atk'));
      e0.abilities = [createAbility('snap_shot_boost_defense')];
      armPendingHitBoost(e0.abilities[0], e0);
      volley.current = volley.max;
      await fireReadyAbilities();

      const raw = 20 * 0.95;
      assert.deepEqual(state.enemies.map(e => 500 - e.hp), [
        Math.round(raw * 1.5 * 0.5),
        Math.round(raw),
        Math.round(raw),
      ]);
      assert.equal(actor.pendingHitBoosts.attack, null);
      assert.equal(e0.pendingHitBoosts.defense, null);
    } else {
      const actor = state.enemies[0];
      actor.atk = 20;
      actor.abilityMult = 1;
      actor.abilities = [volley];
      state.hero.hp = state.hero.maxHp = 500;
      state.hero.shield = 10;
      armPendingHitBoost(createAbility('snap_shot_boost_atk'), actor);
      state.hero.abilities = [createAbility('snap_shot_boost_defense')];
      armPendingHitBoost(state.hero.abilities[0]);
      volley.current = volley.max;
      await fireReadyAbilities();

      assert.equal(state.hero.shield, 0);
      assert.equal(500 - state.hero.hp, Math.round(20 * 0.95 * 1.5 * 0.5) - 10);
      assert.equal(actor.pendingHitBoosts.attack, null);
      assert.equal(state.hero.pendingHitBoosts.defense, null);
    }
  }
});

test('at most one pending charge per type is kept per caster and a later first-cast boost re-arms after consuming', async () => {
  state.hero.atk = 20;
  state.hero.abilityMult = 1;
  const enemy = state.enemies[0];
  enemy.hp = enemy.maxHp = 5000;
  state.targetEnemyId = enemy.id;

  state.hero.abilities = [createAbility('snap_shot_boost_atk'), createAbility('firecracker_boost_atk')];
  armPendingHitBoost(state.hero.abilities[0]);
  armPendingHitBoost(state.hero.abilities[1]);
  assert.deepEqual(state.hero.pendingHitBoosts.attack, { cardId: 'snap_shot_boost_atk', amount: 0.5 });

  startNewGame();
  state.instantMode = true;
  state.hero.atk = 20;
  state.hero.abilityMult = 1;
  const target = state.enemies[0];
  target.hp = target.maxHp = 5000;
  state.targetEnemyId = target.id;
  const first = createAbility('snap_shot_boost_atk');
  const second = createAbility('deadeye_boost_atk');
  state.hero.abilities = [first, second];
  first.current = first.max;
  await fireReadyAbilities();
  assert.deepEqual(state.hero.pendingHitBoosts.attack, { cardId: 'snap_shot_boost_atk', amount: 0.5 });

  second.current = second.max;
  await fireReadyAbilities();
  assert.equal(5000 - target.hp, Math.round(20 * 2.6 * 1.5));
  assert.deepEqual(state.hero.pendingHitBoosts.attack, { cardId: 'deadeye_boost_atk', amount: 0.5 }, 'second card consumes the first charge then arms its own first-cast charge');
});

test('v1 checkpoints persist pending hit charges through real bootGame resume and reject corrupt charges', async () => {
  startEncounter(6);
  state.hero.abilities = [createAbility('snap_shot_boost_atk'), createAbility('spur_jab_boost_defense')];
  state.hero.abilities[0].current = 6;
  state.hero.abilities[1].current = 7;
  await fireReadyAbilities();
  state.turn = 'enemy';
  state.enemies[0].abilities = [createAbility('snap_shot_boost_atk')];
  state.enemies[0].abilities[0].current = 6;
  await fireReadyAbilities();
  state.turn = 'player';
  state.isBusy = false;

  const raw = encodeCheckpoint(state);
  startNewGame();
  storage.set(RUN_KEY, raw);
  assert.equal(bootGame(), true);
  assert.deepEqual(state.hero.pendingHitBoosts, {
    attack: { cardId: 'snap_shot_boost_atk', amount: 0.5 },
    defense: { cardId: 'spur_jab_boost_defense', amount: 0.5 },
  });
  assert.deepEqual(state.enemies[0].pendingHitBoosts, {
    attack: { cardId: 'snap_shot_boost_atk', amount: 0.5 },
    defense: null,
  });

  const enemy = state.enemies[0];
  const heroHp = state.hero.hp;
  const enemyHp = enemy.hp;
  dealDamageToEnemy(enemy, 20, state.hero);
  dealDamageToHero(20, enemy);
  assert.equal(enemyHp - enemy.hp, Math.round(20 * 1.5));
  assert.equal(heroHp - state.hero.hp, Math.round(20 * 1.5 * 0.5));
  assert.deepEqual(state.hero.pendingHitBoosts, { attack: null, defense: null });
  assert.deepEqual(enemy.pendingHitBoosts, { attack: null, defense: null });

  for (const bad of [
    [],
    { attack: { cardId: 'snap_shot_boost_atk', amount: 1.5 }, defense: null },
    { attack: { cardId: 'snap_shot_boost_atk', amount: -0.5 }, defense: null },
    { attack: { cardId: 'unknown', amount: 0.5 }, defense: null },
    { attack: { cardId: 'spur_jab_boost_defense', amount: 0.5 }, defense: null },
    { attack: { cardId: 'snap_shot_boost_atk' }, defense: null },
    { attack: '0.5', defense: null },
  ]) {
    const corrupt = JSON.parse(raw);
    corrupt.hero.pendingHitBoosts = bad;
    assert.equal(decodeCheckpoint(JSON.stringify(corrupt)), null, JSON.stringify(bad));
  }
  const corruptActor = JSON.parse(raw);
  corruptActor.enemies[0].pendingHitBoosts = 42;
  assert.equal(decodeCheckpoint(JSON.stringify(corruptActor)), null);
});

test('unused pending charges clear at every phase boundary: draft save, defeat, encounter entry, reset and replay', async () => {
  startEncounter(4);
  state.hero.abilities = [createAbility('snap_shot_boost_atk'), createAbility('spur_jab')];
  state.hero.abilities[0].current = 6;
  state.enemies[0].hp = 1;
  state.enemies[1].hp = 0;
  state.targetEnemyId = state.enemies[0].id;
  await fireReadyAbilities();
  assert.deepEqual(state.hero.pendingHitBoosts.attack, { cardId: 'snap_shot_boost_atk', amount: 0.5 });

  state.hero.abilities[1].current = 7;
  await fireReadyAbilities();
  assert.equal(state.phase, 'bounty_draft');
  assert.deepEqual(state.hero.pendingHitBoosts, { attack: null, defense: null });
  assert.ok(state.enemies.every(e => e.hp <= 0 && e.pendingHitBoosts.attack === null && e.pendingHitBoosts.defense === null));
  const draftSave = decodeCheckpoint(storage.get(RUN_KEY)!);
  assert.ok(draftSave);
  assert.deepEqual(draftSave.hero.pendingHitBoosts, { attack: null, defense: null });

  state.pendingBounties = BOUNTY_REWARDS.slice(0, 3);
  chooseBounty(0);
  assert.equal(state.encounter, 5);
  assert.deepEqual(state.hero.pendingHitBoosts, { attack: null, defense: null });

  armPendingHitBoost(createAbility('snap_shot_boost_defense'));
  startEncounter(6);
  assert.deepEqual(state.hero.pendingHitBoosts, { attack: null, defense: null });

  state.turn = 'enemy';
  state.hero.hp = 5;
  armPendingHitBoost(createAbility('snap_shot_boost_defense'));
  state.enemies[0].hp = 500;
  state.enemies[0].abilities = [createAbility('deadeye_boost_atk')];
  state.enemies[0].abilities[0].current = 11;
  await fireReadyAbilities();
  assert.equal(state.phase, 'defeat');
  assert.equal(state.hero.pendingHitBoosts.defense, null);
  assert.equal(state.enemies[0].pendingHitBoosts.attack, null);

  playAgain();
  assert.deepEqual(state.hero.pendingHitBoosts, { attack: null, defense: null });
  armPendingHitBoost(createAbility('snap_shot_boost_atk'));
  resetGame();
  assert.deepEqual(state.hero.pendingHitBoosts, { attack: null, defense: null });
});

interface StubElement {
  textContent: string;
  innerHTML: string;
  hidden: boolean;
  style: Record<string, string>;
  classList: { add: () => void; remove: () => void };
  setAttribute: (name: string, value: string) => void;
  contains: () => boolean;
  querySelectorAll: () => StubElement[];
  attrs: Record<string, string>;
}

test('card copy and hero/enemy HUD show armed and used next-hit effects', async () => {
  const atkCard = createAbility('snap_shot_boost_atk');
  const defCard = createAbility('snap_shot_boost_defense');
  assert.match(atkCard.desc, /\+50% damage on the caster’s next outgoing hit \(skulls or powers\) after this cast, once per duel/);
  assert.match(defCard.enemyDesc, /-50% damage on the caster’s next incoming hit \(skulls or powers\) after this cast, once per duel/);

  const elements = new Map<string, StubElement>();
  const stub = (): StubElement => ({
    textContent: '', innerHTML: '', hidden: false, style: {}, attrs: {},
    classList: { add() {}, remove() {} },
    setAttribute(name, value) { this.attrs[name] = value; },
    contains: () => false,
    querySelectorAll: () => [],
  });
  for (const id of [
    'hero-hp-fill', 'hero-hp-text', 'hero-atk-val', 'hero-bonuses', 'hero-run-bonuses',
    'hero-power-bonuses', 'hero-duel-bonuses', 'hero-shield-badge', 'hero-shield-val',
    'ability-tray', 'enemy-stage', 'enemy-power-bonuses', 'enemy-duel-bonuses',
    'enemy-shield-badge', 'enemy-ability-row', 'enemy-name', 'enemy-atk-val',
    'enemy-hp-fill', 'enemy-hp-text',
  ]) elements.set(id, stub());
  Object.defineProperty(globalThis, 'document', {
    configurable: true,
    value: {
      getElementById: (id: string) => elements.get(id) ?? null,
      querySelectorAll: () => [],
    },
  });

  state.hero.abilities = [atkCard, defCard];
  state.enemies = [state.enemies[0]];
  state.enemies[0].abilities = [createAbility('snap_shot_boost_atk')];
  state.targetEnemyId = state.enemies[0].id;
  for (const card of state.hero.abilities) card.current = card.max;
  state.enemies[0].abilities[0].current = 6;
  state.turn = 'enemy';
  await fireReadyAbilities();
  state.turn = 'player';
  await fireReadyAbilities();

  renderHeroHUD();
  renderAbilityTray();
  renderEnemies();

  const duelText = elements.get('hero-duel-bonuses')!.textContent.replaceAll('\u00a0', ' ');
  assert.equal(duelText, 'Duel · Next hit +50% · Next hit taken -50%');
  assert.equal(elements.get('hero-duel-bonuses')!.hidden, false);
  assert.match(elements.get('ability-tray')!.innerHTML, /Next hit \+50% armed\./);
  assert.match(elements.get('ability-tray')!.innerHTML, /Next hit -50% armed\./);

  const enemyDuelText = elements.get('enemy-duel-bonuses')!.textContent.replaceAll('\u00a0', ' ');
  assert.equal(enemyDuelText, 'Duel · Next hit +50%');
  assert.equal(elements.get('enemy-duel-bonuses')!.hidden, false);
  assert.match(elements.get('enemy-stage')!.innerHTML, /Next hit \+50%/);
  assert.match(elements.get('enemy-ability-row')!.innerHTML, /Next hit \+50% armed\./);

  dealDamageToEnemy(state.enemies[0], 20, state.hero);
  dealDamageToHero(20, state.enemies[0]);
  assert.equal(elements.get('hero-duel-bonuses')!.hidden, true);
  assert.equal(elements.get('enemy-duel-bonuses')!.hidden, true);
  assert.match(elements.get('ability-tray')!.innerHTML, /Boost used\./);
  assert.match(elements.get('enemy-ability-row')!.innerHTML, /Boost used\./);
});

test('full shield absorption consumes both hit charges while leaving HP and provisional HP untouched', () => {
  const enemy = state.enemies[0];
  enemy.hp = enemy.maxHp = 200;
  enemy.provisionalHp = 0;
  enemy.shield = 100;
  const heroAtk = createAbility('snap_shot_boost_atk');
  const heroDef = createAbility('spur_jab_boost_defense');
  state.hero.abilities = [heroAtk, heroDef];
  armPendingHitBoost(heroAtk);
  armPendingHitBoost(heroDef);
  enemy.abilities = [createAbility('snap_shot_boost_defense')];
  armPendingHitBoost(enemy.abilities[0], enemy);

  dealDamageToEnemy(enemy, 40, state.hero);
  assert.deepEqual([enemy.shield, enemy.hp, enemy.provisionalHp], [70, 200, 0]);
  assert.equal(state.hero.pendingHitBoosts.attack, null);
  assert.equal(enemy.pendingHitBoosts.defense, null);

  state.hero.hp = state.hero.maxHp = 180;
  state.hero.provisionalHp = 0;
  state.hero.shield = 100;
  armPendingHitBoost(heroAtk);
  armPendingHitBoost(heroDef);
  enemy.abilities = [createAbility('snap_shot_boost_atk')];
  armPendingHitBoost(enemy.abilities[0], enemy);

  dealDamageToHero(40, enemy);
  assert.deepEqual([state.hero.shield, state.hero.hp, state.hero.provisionalHp], [70, 180, 0]);
  assert.equal(state.hero.pendingHitBoosts.defense, null);
  assert.equal(enemy.pendingHitBoosts.attack, null);
});

test('same-stat boost cards track the actual armed source card in HUD, headless snapshots and Pi observations', async () => {
  const session = new HeadlessPlaytestSession({ maxLevel: 15 });
  const dom = installInspectableHudDom();
  state.hero.atk = 20;
  state.enemies[0].hp = state.enemies[0].maxHp = 5000;
  state.targetEnemyId = state.enemies[0].id;
  const goldBoost = createAbility('snap_shot_boost_atk');
  const dynamiteBoost = createAbility('firecracker_boost_atk');
  state.hero.abilities = [goldBoost, dynamiteBoost];

  goldBoost.current = goldBoost.max;
  await fireReadyAbilities();

  let powers = session.getSnapshot().hero.powers;
  assert.deepEqual(powers.map(p => [p.boostActive, p.boostArmed]), [[true, true], [false, false]]);
  let observation = session.formatObservation();
  assert.match(observation, /GOLD_·_ATTACK\([^)]*nextHit\+50%\(armed\)\)/);
  assert.match(observation, /DYNAMITE_·_ATTACK\([^)]*nextHit\+50%\(first cast\)\)/);
  assert.match(dom.inspect('snap_shot_boost_atk').innerHTML, /Next hit \+50% armed\./);
  assert.doesNotMatch(dom.inspect('firecracker_boost_atk').innerHTML, /armed\.|Boost used\./);

  dealDamageToEnemy(state.enemies[0], 20, state.hero);
  powers = session.getSnapshot().hero.powers;
  assert.deepEqual(powers.map(p => [p.boostActive, p.boostArmed]), [[true, false], [false, false]]);
  assert.match(session.formatObservation(), /GOLD_·_ATTACK\([^)]*nextHit\+50%\(used\)\)/);

  dynamiteBoost.current = dynamiteBoost.max;
  await fireReadyAbilities();
  powers = session.getSnapshot().hero.powers;
  assert.deepEqual(powers.map(p => [p.boostActive, p.boostArmed]), [[true, false], [true, true]]);
  observation = session.formatObservation();
  assert.match(observation, /GOLD_·_ATTACK\([^)]*nextHit\+50%\(used\)\)/);
  assert.match(observation, /DYNAMITE_·_ATTACK\([^)]*nextHit\+50%\(armed\)\)/);
  assert.match(dom.inspect('snap_shot_boost_atk').innerHTML, /Boost used\./);
  assert.doesNotMatch(dom.inspect('snap_shot_boost_atk').innerHTML, /armed\./);
  assert.match(dom.inspect('firecracker_boost_atk').innerHTML, /Next hit \+50% armed\./);

  const enemy = state.enemies[0];
  state.turn = 'enemy';
  const enemyFirst = createAbility('snap_shot_boost_defense');
  const enemySecond = createAbility('firecracker_boost_defense');
  enemy.abilities = [enemyFirst, enemySecond];
  enemyFirst.current = enemyFirst.max;
  await fireReadyAbilities();

  const enemyPowers = session.getSnapshot().enemies[0].abilities;
  assert.deepEqual(enemyPowers.map(p => [p.boostActive, p.boostArmed]), [[true, true], [false, false]]);
  assert.match(session.formatObservation(), /Outlaws:.*nextHit-50%\(armed\).*nextHit-50%\(first cast\)/);
  const enemyRow = dom.elements.get('enemy-ability-row')!.innerHTML;
  assert.equal((enemyRow.match(/Next hit -50% armed\./g) ?? []).length, 1);

  dealDamageToEnemy(enemy, 20, state.hero);
  enemySecond.current = enemySecond.max;
  await fireReadyAbilities();
  const rearmedEnemyPowers = session.getSnapshot().enemies[0].abilities;
  assert.deepEqual(rearmedEnemyPowers.map(p => [p.boostActive, p.boostArmed]), [[true, false], [true, true]]);
  assert.match(session.formatObservation(), /Outlaws:.*nextHit-50%\(used\).*nextHit-50%\(armed\)/);
  const rearmedEnemyRow = dom.elements.get('enemy-ability-row')!.innerHTML;
  assert.equal((rearmedEnemyRow.match(/Next hit -50% armed\./g) ?? []).length, 1);
  assert.equal((rearmedEnemyRow.match(/Boost used\./g) ?? []).length, 1);
});

test('legacy pre-#22 mid-combat v1 save unwinds temporary ATK/DEF once, preserves permanent ATK across the next match, and leaves old drafts intact', async () => {
  startEncounter(7);
  state.hero.lv = 7;
  state.hero.atk = 25;
  state.hero.abilities = [
    createAbility('snap_shot'),
    createAbility('spur_jab_boost_atk'),
    createAbility('firecracker_boost_defense'),
  ];
  state.enemies[0].abilities = [createAbility('snap_shot_boost_atk')];
  const legacy = JSON.parse(encodeCheckpoint(state));
  delete legacy.hero.pendingHitBoosts;
  delete legacy.enemies[0].pendingHitBoosts;
  legacy.hero.atk = 29;
  legacy.hero.defense = 0.1;
  legacy.hero.boostedCards = ['spur_jab_boost_atk', 'firecracker_boost_defense'];
  legacy.enemies[0].atk = 12;
  legacy.enemies[0].boostedCards = ['snap_shot_boost_atk'];
  const legacyRaw = JSON.stringify(legacy);

  storage.set(RUN_KEY, legacyRaw);
  assert.equal(bootGame(), true);
  assert.equal(state.hero.atk, 25);
  assert.equal(state.hero.defense, 0);
  assert.deepEqual(state.hero.pendingHitBoosts, {
    attack: { cardId: 'spur_jab_boost_atk', amount: 0.5 },
    defense: { cardId: 'firecracker_boost_defense', amount: 0.5 },
  });
  assert.equal(state.enemies[0].atk, 8);
  assert.deepEqual(state.enemies[0].pendingHitBoosts.attack, { cardId: 'snap_shot_boost_atk', amount: 0.5 });

  const roundTrip = encodeCheckpoint(state);
  startNewGame();
  storage.set(RUN_KEY, roundTrip);
  assert.equal(bootGame(), true);
  assert.equal(state.hero.atk, 25, 'save round trip never double-unwinds permanent ATK');
  assert.equal(state.enemies[0].atk, 8, 'save round trip never double-unwinds enemy ATK');
  assert.deepEqual(state.hero.pendingHitBoosts, {
    attack: { cardId: 'spur_jab_boost_atk', amount: 0.5 },
    defense: { cardId: 'firecracker_boost_defense', amount: 0.5 },
  });

  state.enemies[0].hp = 1;
  state.enemies.slice(1).forEach(enemy => { enemy.hp = 0; });
  state.targetEnemyId = state.enemies[0].id;
  state.hero.abilities[0].current = 6;
  await fireReadyAbilities();
  assert.equal(state.phase, 'bounty_draft');
  assert.equal(state.hero.atk, 25);
  assert.deepEqual(state.hero.pendingHitBoosts, { attack: null, defense: null });

  state.pendingBounties = [BOUNTY_REWARDS[1], BOUNTY_REWARDS[0], BOUNTY_REWARDS[2]];
  chooseBounty(0);
  assert.equal(state.encounter, 8);
  assert.equal(state.hero.atk, 25, 'duel boost never leaks into the next encounter');
  assert.deepEqual(state.hero.pendingHitBoosts, { attack: null, defense: null });

  for (const phase of ['bounty_draft', 'power_draft'] as const) {
    startEncounter(phase === 'bounty_draft' ? 7 : 5);
    state.hero.atk = 25;
    state.enemies.forEach(enemy => { enemy.hp = 0; });
    state.targetEnemyId = null;
    state.phase = phase;
    state.isBusy = true;
    state.pendingBounties = phase === 'bounty_draft' ? BOUNTY_REWARDS.slice(0, 3) : [];
    state.pendingPowers = phase === 'power_draft'
      ? ['dust_cloak', 'sawed_off_gold', 'spur_jab'].map(createAbility)
      : [];
    const oldDraft = JSON.parse(encodeCheckpoint(state));
    delete oldDraft.hero.pendingHitBoosts;
    delete oldDraft.enemies[0].pendingHitBoosts;
    const restored = decodeCheckpoint(JSON.stringify(oldDraft));
    assert.ok(restored, phase);
    assert.equal(restored.hero.atk, 25);
    assert.deepEqual(restored.hero.pendingHitBoosts, { attack: null, defense: null });
    assert.deepEqual(restored.enemies[0].pendingHitBoosts, { attack: null, defense: null });
  }
});

class MockHudElement {
  id = '';
  textContent = '';
  hidden = false;
  style: Record<string, string> = {};
  attrs: Record<string, string> = {};
  parentElement: MockHudElement | null = null;
  children: MockHudElement[] = [];
  classSet = new Set<string>();
  private html = '';

  classList = {
    add: (...names: string[]) => names.forEach(n => this.classSet.add(n)),
    remove: (...names: string[]) => names.forEach(n => this.classSet.delete(n)),
    contains: (name: string) => this.classSet.has(name),
  };

  get innerHTML(): string { return this.html; }
  set innerHTML(value: string) {
    this.html = value;
    this.children = [];
    if (this.id === 'ability-tray') {
      for (const match of value.matchAll(/<button[^>]*id="ability-card-([^"]+)"[^>]*>([\s\S]*?)<\/button>/g)) {
        const card = new MockHudElement();
        card.id = `ability-card-${match[1]}`;
        card.classSet.add('ability-card');
        card.parentElement = this;
        const tooltip = new MockHudElement();
        const tipMatch = /<span class="card-tooltip"[^>]*>([\s\S]*)<\/span>\s*$/.exec(match[2]);
        tooltip.innerHTML = tipMatch ? tipMatch[1] : '';
        card.children = [tooltip];
        this.children.push(card);
      }
    }
  }

  setAttribute(name: string, value: string) { this.attrs[name] = value; }
  contains(target: unknown): boolean {
    return target === this || this.children.some(child => child.contains(target));
  }
  closest(selector: string): MockHudElement | null {
    if (selector === 'button.ability-card' && this.classSet.has('ability-card')) return this;
    return this.parentElement?.closest(selector) ?? null;
  }
  querySelector(selector: string): MockHudElement | null {
    return selector === '.card-tooltip' ? this.children[0] ?? null : null;
  }
  querySelectorAll(): MockHudElement[] { return []; }
}

function installInspectableHudDom() {
  const elements = new Map<string, MockHudElement>();
  for (const id of [
    'hero-hp-fill', 'hero-hp-text', 'hero-atk-val', 'hero-bonuses', 'hero-run-bonuses',
    'hero-power-bonuses', 'hero-duel-bonuses', 'hero-shield-badge', 'hero-shield-val',
    'ability-tray', 'enemy-stage', 'enemy-power-bonuses', 'enemy-duel-bonuses',
    'enemy-shield-badge', 'enemy-ability-row', 'enemy-name', 'enemy-atk-val',
    'enemy-hp-fill', 'enemy-hp-text', 'power-description',
  ]) {
    const el = new MockHudElement();
    el.id = id;
    elements.set(id, el);
  }
  const docListeners = new Map<string, ((event: { target: unknown }) => void)[]>();
  Object.defineProperty(globalThis, 'Element', { configurable: true, value: MockHudElement });
  Object.defineProperty(globalThis, 'document', {
    configurable: true,
    value: {
      getElementById: (id: string) => elements.get(id) ?? null,
      querySelectorAll: () => [],
      addEventListener: (type: string, fn: (event: { target: unknown }) => void) => {
        const list = docListeners.get(type) ?? [];
        list.push(fn);
        docListeners.set(type, list);
      },
    },
  });
  initPowerDescriptions();
  return {
    elements,
    inspect(cardId: string) {
      const card = elements.get('ability-tray')!.children.find(c => c.id === `ability-card-${cardId}`);
      assert.ok(card, `expected tray card ${cardId}`);
      for (const fn of docListeners.get('click') ?? []) fn({ target: card });
      return elements.get('power-description')!;
    },
  };
}

test('real attemptSwap to settled player_ready refreshes hero tray and click-inspected details on arming and consumption without manual renders', async t => {
  withSafeRefill(t);
  const dom = installInspectableHudDom();
  const trayHtml = () => dom.elements.get('ability-tray')!.innerHTML;
  const bonusText = () => dom.elements.get('hero-duel-bonuses')!.textContent.replaceAll('\u00a0', ' ');

  // 1. Arming via a real 4-Star extra-turn swap firing Spur Jab · Attack.
  state.hero.atk = 20;
  state.enemies[0].hp = state.enemies[0].maxHp = 5000;
  const spurBoost = createAbility('spur_jab_boost_atk');
  spurBoost.current = 3;
  state.hero.abilities = [spurBoost];
  state.board = skullFreeBoard();
  state.board[0][0] = 'star';
  state.board[0][1] = 'star';
  state.board[0][2] = 'gold';
  state.board[0][3] = 'star';
  state.board[1][2] = 'star';

  await attemptSwap(0, 2, 1, 2);
  assert.equal(state.isBusy, false);
  assert.equal(state.turn, 'player');
  assert.equal(state.ap, 2);
  assert.equal(bonusText(), 'Duel · Next hit +50%');
  assert.match(trayHtml(), /Next hit \+50% armed\./);
  assert.doesNotMatch(trayHtml(), /Boost used\./);
  const armedDetails = dom.inspect('spur_jab_boost_atk');
  assert.equal(armedDetails.hidden, false);
  assert.match(armedDetails.innerHTML, /Next hit \+50% armed\./);

  // 2. Outgoing consumption via a real 4-Skull extra-turn swap.
  state.board = calmBoard();
  state.board[0][0] = 'skull';
  state.board[0][1] = 'skull';
  state.board[0][3] = 'skull';
  state.board[1][2] = 'skull';
  await attemptSwap(0, 2, 1, 2);
  assert.equal(state.isBusy, false);
  assert.equal(state.turn, 'player');
  assert.equal(dom.elements.get('hero-duel-bonuses')!.hidden, true);
  assert.match(trayHtml(), /Boost used\./);
  assert.doesNotMatch(trayHtml(), /armed\./);
  assert.match(dom.inspect('spur_jab_boost_atk').innerHTML, /Boost used\./);

  // 3. Incoming consumption when an outlaw power fires during the awaited enemy turn.
  startEncounter(6);
  const [outlaw] = state.enemies;
  state.enemies = [outlaw];
  outlaw.atk = 20;
  outlaw.abilities = [createAbility('snap_shot')];
  outlaw.abilities[0].current = 6;
  const guard = createAbility('snap_shot_boost_defense');
  guard.current = guard.max;
  state.hero.abilities = [guard];
  state.turn = 'player';
  await fireReadyAbilities();
  assert.match(trayHtml(), /Next hit -50% armed\./);

  state.board = skullFreeBoard();
  state.board[0].splice(0, 4, 'gold', 'gold', 'dynamite', 'gold');
  state.board[3].splice(0, 4, 'tonic', 'tonic', 'gold', 'tonic');
  await attemptSwap(0, 2, 0, 3);
  assert.equal(state.isBusy, false);
  assert.equal(state.turn, 'player');
  assert.equal(state.hero.pendingHitBoosts.defense, null);
  assert.equal(dom.elements.get('hero-duel-bonuses')!.hidden, true);
  assert.match(trayHtml(), /Boost used\./);
  assert.doesNotMatch(trayHtml(), /armed\./);
  assert.match(dom.inspect('snap_shot_boost_defense').innerHTML, /Boost used\./);
});

test('dead outlaw portraits omit pending hit charges from accessibility labels', async () => {
  const elements = new Map<string, StubElement>();
  const stub = (): StubElement => ({
    textContent: '', innerHTML: '', hidden: false, style: {}, attrs: {},
    classList: { add() {}, remove() {} },
    setAttribute(name, value) { this.attrs[name] = value; },
    contains: () => false,
    querySelectorAll: () => [],
  });
  for (const id of ['enemy-stage', 'enemy-power-bonuses', 'enemy-duel-bonuses', 'enemy-shield-badge', 'enemy-ability-row', 'enemy-name', 'enemy-atk-val', 'enemy-hp-fill', 'enemy-hp-text']) {
    elements.set(id, stub());
  }
  Object.defineProperty(globalThis, 'document', {
    configurable: true,
    value: { getElementById: (id: string) => elements.get(id) ?? null, querySelectorAll: () => [] },
  });

  const enemy = state.enemies[0];
  enemy.abilities = [createAbility('snap_shot_boost_atk')];
  armPendingHitBoost(enemy.abilities[0], enemy);
  renderEnemies();
  assert.match(elements.get('enemy-stage')!.innerHTML, /Next hit \+50%/);

  enemy.hp = 0;
  renderEnemies();
  assert.match(elements.get('enemy-stage')!.innerHTML, /0 of \d+ HP"/);
  assert.doesNotMatch(elements.get('enemy-stage')!.innerHTML, /Next hit/);
});
