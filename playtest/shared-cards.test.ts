import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility, getAllAbilities } from '../src/data/abilities';
import { dealDamageToEnemy, dealDamageToHero } from '../src/engine/actions';
import { pickBestEnemyMove } from '../src/engine/ai';
import { chargeMatchedCards, choosePower, fireReadyAbilities, startEncounter, startNewGame } from '../src/engine/combat';
import { onCombatEffect } from '../src/engine/effects';
import { state } from '../src/engine/state';
import { COLS, ROWS, TILE_TYPES, type CandidateMove, type TileType } from '../src/types';

function calmBoard(): TileType[][] {
  const pattern: TileType[] = ['skull', 'gold', 'cactus', 'star', 'tonic', 'dynamite'];
  return Array.from({ length: ROWS }, (_, r) =>
    Array.from({ length: COLS }, (_, c) => pattern[(r * 3 + c * 2) % pattern.length]));
}

function setup() {
  state.instantMode = true;
  startNewGame();
  startEncounter(20);
  state.turn = 'enemy';
  state.board = calmBoard();
  return state.enemies;
}

test('all 76 cards mirror damage, prevention, healing, statuses, support, charge and blasts in a duel', async () => {
  const all = getAllAbilities();
  assert.equal(all.length, 76);
  let seed = 7;
  const originalRandom = Math.random;
  for (const { id } of all) {
    const outcomes = [];
    for (const turn of ['player', 'enemy'] as const) {
      seed = 7;
      Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      const [enemy] = setup();
      state.enemies = [enemy];
      state.turn = turn;
      const actor = turn === 'player' ? state.hero : enemy;
      const target = turn === 'player' ? enemy : state.hero;
      actor.atk = 30;
      actor.maxHp = 500;
      actor.hp = 200;
      target.hp = target.maxHp = 500;
      const power = createAbility(id);
      const ally = createAbility('firecracker');
      actor.abilities = [power, ally];
      chargeMatchedCards({ [power.color]: power.max + 2 });
      assert.equal(power.current, power.max + 2);
      ally.current = 0;
      await fireReadyAbilities();
      assert.equal(power.current, 2);
      outcomes.push([
        target.hp, actor.hp, actor.maxHp, actor.provisionalHp, actor.atk,
        actor.abilityMult, actor.defense, actor.shield, structuredClone(actor.status),
        power.current, ally.current, state.pendingExtraTurn,
        structuredClone(turn === 'player' ? state.hero.powerBonuses : state.enemyPowerBonuses),
        structuredClone(state.board),
      ]);
    }
    assert.deepEqual(outcomes[0], outcomes[1], id);
  }
  Math.random = originalRandom;
});

test('cascade waves charge every matching card on living allies once and cap overflow', async () => {
  const enemies = setup();
  for (const e of enemies) e.abilities = [createAbility('firecracker')];
  enemies[2].hp = 0;
  enemies[0].abilities[0].current = 5;
  chargeMatchedCards({ dynamite: 3, skull: 3 });
  chargeMatchedCards({ dynamite: 4 });
  const charges = () => enemies.map(e => e.abilities[0].current);
  assert.deepEqual(charges(), [12, 7, 0]);
  assert.equal(state.hero.abilities[0].current, 0);
  await fireReadyAbilities();
  assert.deepEqual(charges(), [5, 0, 0]);
  // Two living Dynamite Kids each blast the hero once for 16 (before any defense).
  assert.equal(state.hero.hp, 180 - 32);
});

test('unowned colours and Gold tiles never charge the player or grant extra turns', () => {
  startNewGame();
  state.instantMode = true;
  state.turn = 'player';
  chargeMatchedCards({ gold: 6, star: 6, tonic: 6, cactus: 6, skull: 3 });
  assert.deepEqual(state.hero.abilities.map(card => [card.id, card.current]), [['firecracker', 0]]);
  assert.equal(state.pendingExtraTurn, false);
  assert.equal(state.hero.hp, state.hero.maxHp);
});

test('simultaneous support crosses allies, survives caster death and resets with the wave', async () => {
  const [shooter, helper, other] = setup();
  other.abilities = [];
  shooter.abilities = [createAbility('firecracker')];
  helper.abilities = [createAbility('sawed_off_dynamite')];
  chargeMatchedCards({ dynamite: 7, tonic: 7 });
  await fireReadyAbilities();
  assert.equal(state.hero.hp, 180 - 18);
  helper.hp = 0;
  chargeMatchedCards({ dynamite: 7, tonic: 7 });
  await fireReadyAbilities();
  assert.equal(state.hero.hp, 180 - 36);
  assert.equal(state.enemyPowerBonuses.dynamite, 0.10, 'banked support survives caster death without re-casting');
  assert.equal(state.hero.powerBonuses.dynamite, 0);
  startEncounter(21);
  assert.equal(state.enemyPowerBonuses.dynamite, 0);
});

test('Blue shields and Guard protect only the caster, applying Guard before shield without stacking', async () => {
  const [caster, ally] = setup();
  state.hero.hp = state.hero.maxHp = 200;
  caster.abilities = [createAbility('sawed_off')];
  caster.hp = 100;
  caster.shield = 0;
  caster.abilities[0].current = 7;
  await fireReadyAbilities();
  assert.equal(ally.shield, 0);
  assert.equal(ally.status.guard, 0);
  assert.equal(caster.shield, 18);
  assert.equal(caster.status.guard, 0.5);

  // Recasting before being hit takes max Guard (50%), never multiplies to 75%.
  caster.abilities[0].current = 7;
  await fireReadyAbilities();
  assert.equal(caster.status.guard, 0.5);
  assert.equal(caster.shield, 36);

  // 40 hit halved to 20 by Guard, 18 absorbed by shield -> 2 HP lost, Guard consumed.
  caster.shield = 18;
  dealDamageToEnemy(caster, 40);
  assert.equal(caster.hp, 98);
  assert.equal(caster.shield, 0);
  assert.equal(caster.status.guard, 0);
  // Next 10 hit is unguarded: 10 HP lost.
  dealDamageToEnemy(caster, 10);
  assert.equal(caster.hp, 88);
  assert.equal(caster.shield, 0);
});

test('AI values a shared match that readies multiple allies', () => {
  const enemies = setup();
  for (const enemy of enemies) enemy.abilities = [createAbility('firecracker')];
  const move = (type: TileType): CandidateMove => ({
    r1: 0, r2: 0, c1: 0, c2: 1,
    res: { hasExtraTurn: false, matchedList: [0, 1, 2].map(c => ({ r: 0, c, type })) },
  });
  const dynamite = move('dynamite');
  assert.equal(pickBestEnemyMove([move('skull'), dynamite]), dynamite);
});

for (const side of ['player', 'enemy'] as const) {
  test(side + ' boosts stack across cards once, protect provisional HP and expire without removing progression', async () => {
    const [enemy] = setup();
    state.enemies = [enemy];
    state.turn = side;
    const actor = side === 'player' ? state.hero : enemy;
    actor.atk = 26;
    actor.abilityMult = 1.5;
    actor.maxHp = 240;
    actor.hp = 80;
    actor.shield = 5;
    actor.abilities = [
      createAbility('firecracker_boost_atk'),
      createAbility('sawed_off_boost_defense'),
      createAbility('dust_cloak_boost_maxHp'),
      createAbility('spur_jab_boost_abilityMult'),
    ];
    for (let cast = 0; cast < 2; cast++) {
      chargeMatchedCards({ dynamite: 7, tonic: 7, cactus: 6, star: 7 });
      await fireReadyAbilities();
      assert.deepEqual([actor.atk, actor.abilityMult, actor.defense, actor.hp, actor.maxHp], [30, 1.7, 0.1, 110, 270]);
    }
    if (side === 'player') dealDamageToHero(20);
    else dealDamageToEnemy(enemy, 20);
    assert.deepEqual([actor.shield, actor.hp, actor.provisionalHp], [0, 97, 17]);
    startEncounter(21);
    assert.deepEqual([actor.atk, actor.abilityMult, actor.defense, actor.hp, actor.maxHp, actor.provisionalHp],
      [26, 1.5, 0, 80, 240, 0]);
    assert.equal(actor.boostedCards.size, 0);
  });
}

test('spent provisional HP is not deducted twice and boosts expire before bounty healing', async () => {
  const [target] = setup();
  state.turn = 'player';
  state.enemies = [target];
  state.encounter = 21;
  state.board = calmBoard();
  const h = state.hero;
  h.abilities = [createAbility('dust_cloak_boost_maxHp'), createAbility('firecracker')];
  h.abilities[0].current = 6;
  await fireReadyAbilities();
  dealDamageToHero(40);
  target.hp = 1;
  h.abilities[1].current = 7;
  await fireReadyAbilities();
  assert.equal(state.phase, 'bounty_draft');
  assert.deepEqual([h.hp, h.maxHp, h.provisionalHp], [170, 180, 0]);
});

test('Purple Repeat duplicates attack damage once without recursive procs, double blasts or double healing', async () => {
  // Skull hit repeated once: 18 + 18 = 36.
  {
    const [enemy] = setup();
    state.enemies = [enemy];
    state.turn = 'player';
    enemy.hp = enemy.maxHp = 200;
    state.hero.atk = 18;
    state.hero.abilities = [createAbility('quickdraw')];
    state.hero.abilities[0].current = 10;
    await fireReadyAbilities();
    assert.equal(state.hero.status.repeat, true);
    const events: number[] = [];
    const off = onCombatEffect(e => { if (e.type === 'damage') events.push(e.hpLost); });
    dealDamageToEnemy(enemy, 18);
    off();
    assert.deepEqual(events, [18, 18]);
    assert.equal(enemy.hp, 200 - 36);
    assert.equal(state.hero.status.repeat, false);
  }

  // Lethal first hit does not spill repeat damage into overkill.
  {
    const [enemy] = setup();
    state.enemies = [enemy];
    state.turn = 'player';
    enemy.hp = enemy.maxHp = 10;
    state.hero.status.repeat = true;
    state.hero.status.repeatSource = 'quickdraw';
    dealDamageToEnemy(enemy, 18);
    assert.equal(enemy.hp, 0);
  }

  // Green healing is never repeated.
  {
    const [enemy] = setup();
    state.enemies = [enemy];
    state.turn = 'player';
    state.hero.hp = 50;
    state.hero.maxHp = 180;
    state.hero.abilities = [createAbility('quickdraw'), createAbility('dust_cloak')];
    state.hero.abilities[0].current = 10;
    state.hero.abilities[1].current = 6;
    await fireReadyAbilities();
    assert.equal(state.hero.hp, 50 + Math.round(180 * 0.12));
    assert.equal(state.hero.status.repeat, true, 'non-damaging heal does not consume Repeat');
  }

  // Red blast damages each enemy twice but clears the board only once.
  {
    const [e0, e1] = setup();
    state.enemies = [e0, e1];
    state.turn = 'player';
    e0.hp = e0.maxHp = 200;
    e1.hp = e1.maxHp = 200;
    state.hero.abilities = [createAbility('quickdraw'), createAbility('firecracker')];
    state.hero.abilities[0].current = 10;
    state.hero.abilities[1].current = 7;
    const initialBoard = calmBoard();
    state.board = initialBoard.map(row => [...row]);
    await fireReadyAbilities();
    assert.equal(e0.hp, 200 - 32);
    assert.equal(e1.hp, 200 - 32);
    assert.equal(state.hero.status.repeat, false);
  }
});

test('Purple Bleed triggers on next Y attacks received and Weak reduces damage over Y turns', async () => {
  const [enemy] = setup();
  state.enemies = [enemy];
  state.turn = 'player';
  state.hero.hp = state.hero.maxHp = 200;
  enemy.hp = enemy.maxHp = 200;
  state.hero.abilities = [createAbility('desperado')];
  state.hero.abilities[0].current = 15;
  await fireReadyAbilities();
  assert.equal(enemy.status.bleedDamage, 5);
  assert.equal(enemy.status.bleedAttacks, 3);
  assert.equal(enemy.status.weakAmount, 5);
  assert.equal(enemy.status.weakTurns, 2);

  // Three attacks received trigger +5 Bleed each; the fourth does not.
  dealDamageToEnemy(enemy, 10);
  dealDamageToEnemy(enemy, 10);
  dealDamageToEnemy(enemy, 10);
  dealDamageToEnemy(enemy, 10);
  assert.equal(enemy.hp, 200 - (15 * 3 + 10));
  assert.equal(enemy.status.bleedAttacks, 0);

  // Weakened enemy deals 5 less on skull attacks until two enemy turns settle.
  state.turn = 'enemy';
  dealDamageToHero(18, { caster: enemy, origin: 'skull' });
  assert.equal(state.hero.hp, 200 - 13);
});

test('Dynamite board blasts clear exact 2x2, 3x3 and 4x4 areas on both sides while non-direct cards leave the board untouched', async () => {
  const cases: readonly [string, 2 | 3 | 4, 'random' | 'skull'][] = [
    ['firecracker', 2, 'random'],
    ['dynamite_toss_tonic', 3, 'skull'],
    ['fan_hammer_tonic', 4, 'skull'],
  ];

  for (const [cardId, size, focus] of cases) {
    for (const side of ['player', 'enemy'] as const) {
      const [enemy] = setup();
      state.enemies = [enemy];
      state.turn = side;
      const actor = side === 'player' ? state.hero : enemy;
      const target = side === 'player' ? enemy : state.hero;
      target.hp = target.maxHp = 500;
      if (side === 'player') state.gold = 0;

      const card = createAbility(cardId);
      actor.abilities = [card];
      card.current = card.max;

      // Fill with gold, then place 6 skulls inside the (2,3) window so focused blasts pick it.
      const initial: TileType[][] = Array.from({ length: ROWS }, () => Array.from({ length: COLS }, () => 'gold' as TileType));
      for (let r = 2; r < 2 + size; r++) {
        for (let c = 3; c < 3 + size && c < COLS; c++) {
          if ((r + c) % 2 === 0) initial[r][c] = 'skull';
        }
      }
      state.board = initial.map((row) => [...row]);

      const r0 = focus === 'random' ? 2 : 2;
      const c0 = 3;
      const originalRandom = Math.random;
      let calls = 0;
      Math.random = () => {
        calls++;
        if (focus === 'random' && calls === 1) return (r0 + 0.1) / (ROWS - size + 1);
        if (focus === 'random' && calls === 2) return (c0 + 0.1) / (COLS - size + 1);
        return 0.99; // refill cactus
      };
      try {
        await fireReadyAbilities();
      } finally {
        Math.random = originalRandom;
      }

      let refilledCount = 0;
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const actual = state.board[r][c];
          if (actual === 'cactus') refilledCount++;
          const inBlastCol = c >= c0 && c < c0 + size;
          if (!inBlastCol) {
            assert.equal(actual, initial[r][c], `${cardId} (${side}) untouched col (${r},${c})`);
          } else if (r < size) {
            assert.equal(actual, 'cactus', `${cardId} (${side}) refilled top (${r},${c})`);
          } else if (r < r0 + size) {
            assert.equal(actual, initial[r - size][c], `${cardId} (${side}) gravity drop (${r},${c})`);
          } else {
            assert.equal(actual, initial[r][c], `${cardId} (${side}) below blast (${r},${c})`);
          }
        }
      }
      assert.equal(refilledCount, size * size, `${cardId} (${side}) refilled cell count`);

      let capturedGold = 0;
      for (let r = r0; r < r0 + size; r++) {
        for (let c = c0; c < c0 + size; c++) {
          if (initial[r][c] === 'gold') capturedGold++;
        }
      }
      if (side === 'player') {
        assert.equal(state.gold, capturedGold, `${cardId} player-captured gold pays wallet`);
      } else {
        assert.equal(state.gold, 0, `${cardId} enemy-captured gold pays nothing`);
      }
      assert.equal(state.pendingExtraTurn, false, `${cardId} grants no extra turns`);
    }
  }

  // Non-direct Dynamite cards must leave state.board completely untouched on both sides.
  for (const cardId of ['firecracker_tonic', 'firecracker_boost_atk', 'dynamite_toss_cactus_boost_defense']) {
    for (const side of ['player', 'enemy'] as const) {
      const [enemy] = setup();
      state.enemies = [enemy];
      state.turn = side;
      const actor = side === 'player' ? state.hero : enemy;
      const card = createAbility(cardId);
      actor.abilities = [card];
      card.current = card.max;
      const initial = calmBoard();
      state.board = initial.map((row) => [...row]);
      await fireReadyAbilities();
      assert.deepEqual(state.board, initial, `${cardId} (${side}) should not alter board`);
    }
  }
});

test('Blue support scales shield on both sides across slot orders, casts, and living allies', async () => {
  for (const supportFirst of [false, true]) {
    setup();
    state.turn = 'player';
    const h = state.hero;
    h.shield = 0;
    const direct = createAbility('sawed_off');
    const support = createAbility('firecracker_tonic');
    h.abilities = supportFirst ? [support, direct] : [direct, support];

    chargeMatchedCards({ tonic: 7, dynamite: 7 });
    state.board = calmBoard();
    await fireReadyAbilities();
    assert.equal(h.powerBonuses.tonic, 0.10);
    assert.equal(h.shield, Math.round(18 * 1.10));

    chargeMatchedCards({ tonic: 7, dynamite: 7 });
    state.board = calmBoard();
    await fireReadyAbilities();
    assert.equal(h.powerBonuses.tonic, 0.20);
    assert.equal(h.shield, Math.round(18 * 1.10) + Math.round(18 * 1.20));
  }

  for (const allyFirst of [false, true]) {
    const [e0, e1] = setup();
    const caster = allyFirst ? e1 : e0;
    const ally = allyFirst ? e0 : e1;
    state.enemies = [e0, e1];
    state.turn = 'enemy';

    caster.shield = 0;
    caster.abilities = [createAbility('sawed_off')];
    ally.shield = 0;
    ally.abilities = [createAbility('firecracker_tonic')];

    chargeMatchedCards({ tonic: 7, dynamite: 7 });
    await fireReadyAbilities();

    assert.equal(state.enemyPowerBonuses.tonic, 0.10);
    assert.equal(state.hero.powerBonuses.tonic, 0);
    assert.equal(caster.shield, Math.round(18 * 1.10));
    assert.equal(ally.shield, 0);
  }
});

test('drafted replacement keeps one card per color and advances cleanly', () => {
  setup();
  state.turn = 'player';
  state.phase = 'power_draft';
  state.pendingPowers = [createAbility('dynamite_toss_tonic')];
  choosePower(0, 0);
  assert.equal(state.hero.abilities.length, 1);
  assert.equal(state.hero.abilities[0].id, 'dynamite_toss_tonic');
});

test('unused TILE_TYPES export remains six board tiles with Gold as currency', () => {
  assert.deepEqual([...TILE_TYPES], ['skull', 'dynamite', 'gold', 'star', 'tonic', 'cactus']);
});
