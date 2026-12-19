import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility, getAllAbilities } from '../src/data/abilities';
import { dealDamageToEnemy, dealDamageToHero } from '../src/engine/actions';
import { pickBestEnemyMove } from '../src/engine/ai';
import { chargeMatchedCards, choosePower, fireReadyAbilities, startEncounter, startNewGame } from '../src/engine/combat';
import { state } from '../src/engine/state';
import { COLS, ROWS, TILE_TYPES, type CandidateMove, type TileType } from '../src/types';

function setup() {
  state.instantMode = true;
  startNewGame();
  startEncounter(20);
  state.turn = 'enemy';
  return state.enemies;
}

test('all 95 cards mirror damage, defense, support, charge and turn effects in a duel', async () => {
  for (const { id } of getAllAbilities()) {
    const outcomes = [];
    for (const turn of ['player', 'enemy'] as const) {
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
      const ally = createAbility('snap_shot');
      actor.abilities = [power, ally];
      chargeMatchedCards({ [power.color]: power.max + 2 });
      assert.equal(power.current, power.max + 2);
      ally.current = 0;
      await fireReadyAbilities();
      assert.equal(power.current, 2);
      outcomes.push([target.hp, actor.hp, actor.maxHp, actor.provisionalHp, actor.atk,
        actor.abilityMult, actor.defense, actor.shield, actor.pendingHitBoosts, power.current, ally.current,
        state.pendingExtraTurn, turn === 'player' ? state.hero.powerBonuses : state.enemyPowerBonuses]);
    }
    assert.deepEqual(outcomes[0], outcomes[1], id);
  }
});

test('cascade waves charge every matching card on living allies once and cap overflow', async () => {
  const enemies = setup();
  for (const e of enemies) e.abilities = [createAbility('snap_shot')];
  enemies[2].hp = 0;
  enemies[0].abilities[0].current = 5;
  chargeMatchedCards({ gold: 3, skull: 3 });
  chargeMatchedCards({ gold: 4 });
  const charges = () => enemies.map(e => e.abilities[0].current);
  assert.deepEqual(charges(), [12, 7, 0]);
  assert.equal(state.hero.abilities[0].current, 0);
  await fireReadyAbilities();
  assert.deepEqual(charges(), [5, 1, 0]);
  assert.equal(state.hero.hp, 180 - enemies.slice(0, 2).reduce((sum, e) => sum + Math.round(e.atk * 1.65), 0));
});

test('simultaneous support crosses allies, survives caster death and resets with the wave', async () => {
  const [shooter, helper, other] = setup();
  other.abilities = [];
  shooter.atk = 20;
  shooter.abilities = [createAbility('snap_shot')];
  helper.abilities = [createAbility('sawed_off_gold')];
  chargeMatchedCards({ gold: 6, tonic: 7 });
  await fireReadyAbilities();
  assert.equal(state.hero.hp, 144);
  helper.hp = 0;
  chargeMatchedCards({ gold: 6, tonic: 7 });
  await fireReadyAbilities();
  assert.equal(state.hero.hp, 108);
  assert.equal(state.enemyPowerBonuses.gold, 0.10);
  assert.equal(state.hero.powerBonuses.gold, 0);
  startEncounter(21);
  assert.equal(state.enemyPowerBonuses.gold, 0);
});

test('Desperado charges a duplicate on a living teammate and excludes itself and fallen allies', async () => {
  const enemies = setup();
  for (const enemy of enemies) enemy.abilities = [createAbility('desperado_gold')];
  enemies[2].hp = 0;
  enemies[0].abilities[0].current = 15;
  await fireReadyAbilities();
  assert.deepEqual(enemies.map(e => e.abilities[0].current), [0, 3, 0]);
  assert.equal(state.pendingExtraTurn, true);
  state.phase = 'power_draft';
  state.pendingPowers = [createAbility('desperado_gold')];
  choosePower(0);
  state.hero.abilities[1].current = 15;
  await fireReadyAbilities();
  assert.deepEqual(state.hero.abilities.map(a => a.current), [3, 0]);
});

test('Cactus shields only its caster and absorbs incoming damage before HP', async () => {
  const [caster, ally] = setup();
  caster.abilities = [createAbility('dust_cloak')];
  caster.hp = 1;
  caster.abilities[0].current = 6;
  await fireReadyAbilities();
  assert.equal(caster.hp, 1 + Math.round(caster.maxHp * 0.12));
  assert.equal(ally.shield, 0);
  assert.equal(caster.shield, 18);
  const hp = caster.hp;
  dealDamageToEnemy(caster, 23);
  assert.equal(caster.hp, hp - 5);
  assert.equal(caster.shield, 0);
});

test('AI values a shared match that readies multiple allies', () => {
  const enemies = setup();
  for (const enemy of enemies) enemy.abilities = [createAbility('snap_shot')];
  chargeMatchedCards({ gold: 3 });
  const move = (type: TileType): CandidateMove => ({
    r1: 0, r2: 0, c1: 0, c2: 1,
    res: { hasExtraTurn: false, matchedList: [0, 1, 2].map(c => ({ r: 0, c, type })) },
  });
  const gold = move('gold');
  assert.equal(pickBestEnemyMove([move('skull'), gold]), gold);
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
    actor.abilities = ['atk', 'defense', 'abilityMult', 'maxHp'].map(stat => createAbility('snap_shot_boost_' + stat));
    for (let cast = 0; cast < 2; cast++) {
      chargeMatchedCards({ gold: 6 });
      await fireReadyAbilities();
      assert.deepEqual([actor.atk, actor.abilityMult, actor.defense, actor.hp, actor.maxHp], [26, 1.7, 0, 110, 270]);
      assert.deepEqual(actor.pendingHitBoosts, {
        attack: { cardId: 'snap_shot_boost_atk', amount: 0.5 },
        defense: { cardId: 'snap_shot_boost_defense', amount: 0.5 },
      });
    }
    if (side === 'player') dealDamageToHero(20);
    else dealDamageToEnemy(enemy, 20);
    assert.deepEqual([actor.shield, actor.hp, actor.provisionalHp], [0, 105, 25]);
    assert.deepEqual(actor.pendingHitBoosts, {
      attack: { cardId: 'snap_shot_boost_atk', amount: 0.5 },
      defense: null,
    });
    startEncounter(21);
    assert.deepEqual([actor.atk, actor.abilityMult, actor.defense, actor.hp, actor.maxHp, actor.provisionalHp],
      [26, 1.5, 0, 80, 240, 0]);
    assert.equal(actor.boostedCards.size, 0);
    assert.deepEqual(actor.pendingHitBoosts, { attack: null, defense: null });
  });
}

test('spent provisional HP is not deducted twice and boosts expire before bounty healing', async () => {
  const [target] = setup();
  state.turn = 'player';
  state.enemies = [target];
  state.encounter = 21;
  const h = state.hero;
  h.abilities = [createAbility('snap_shot_boost_maxHp'), createAbility('snap_shot')];
  h.abilities[0].current = 6;
  await fireReadyAbilities();
  dealDamageToHero(40);
  target.hp = 1;
  h.abilities[1].current = 6;
  await fireReadyAbilities();
  assert.equal(state.phase, 'bounty_draft');
  assert.deepEqual([h.hp, h.maxHp, h.provisionalHp], [170, 180, 0]);
});

test('High Noon describes spillover only for the hero and omits spillover on enemyDesc', () => {
  const highNoonCards = getAllAbilities().filter((card) => card.id.startsWith('high_noon_'));
  assert.equal(highNoonCards.length, 4);
  for (const card of highNoonCards) {
    assert.match(card.desc, /spillover/i, card.id);
    assert.ok(card.enemyDesc.startsWith('Deals 3.8× ATK damage to the hero.'), `${card.id}: ${card.enemyDesc}`);
    assert.doesNotMatch(card.enemyDesc, /spill/i, card.id);
  }
});

test('High Noon spillover hits the next outlaw once on lethal, never chains, skips on non-lethal, and ends cleanly for enemies', async () => {
  // Lethal primary with 3 living enemies: primary dies, target advances, 2nd takes exact 1.5x ATK, 3rd takes 0.
  {
    const [e0, e1, e2] = setup();
    state.turn = 'player';
    state.hero.atk = 20;
    state.hero.abilityMult = 1;
    e0.hp = e0.maxHp = 10;
    e1.hp = e1.maxHp = 500;
    e2.hp = e2.maxHp = 500;
    state.targetEnemyId = e0.id;
    const card = createAbility('high_noon_cactus'); // defense boost keeps ATK/abilityMult exact
    state.hero.abilities = [card];
    card.current = card.max;
    await fireReadyAbilities();
    assert.equal(e0.hp, 0);
    assert.equal(state.targetEnemyId, e1.id);
    assert.equal(e1.hp, 500 - Math.round(20 * 1.5));
    assert.equal(e2.hp, 500);
  }

  // Spillover killing the 2nd outlaw does not chain to the 3rd outlaw.
  {
    const [e0, e1, e2] = setup();
    state.turn = 'player';
    state.hero.atk = 20;
    state.hero.abilityMult = 1;
    e0.hp = e0.maxHp = 10;
    e1.hp = e1.maxHp = 10;
    e2.hp = e2.maxHp = 500;
    state.targetEnemyId = e0.id;
    const card = createAbility('high_noon_cactus');
    state.hero.abilities = [card];
    card.current = card.max;
    await fireReadyAbilities();
    assert.equal(e0.hp, 0);
    assert.equal(e1.hp, 0);
    assert.equal(state.targetEnemyId, e2.id);
    assert.equal(e2.hp, 500);
  }

  // Non-lethal High Noon hits only the primary outlaw with 0 spillover.
  {
    const [e0, e1, e2] = setup();
    state.turn = 'player';
    state.hero.atk = 20;
    state.hero.abilityMult = 1;
    e0.hp = e0.maxHp = 500;
    e1.hp = e1.maxHp = 500;
    e2.hp = e2.maxHp = 500;
    state.targetEnemyId = e0.id;
    const card = createAbility('high_noon_cactus');
    state.hero.abilities = [card];
    card.current = card.max;
    await fireReadyAbilities();
    assert.equal(e0.hp, 500 - Math.round(20 * 3.8));
    assert.equal(e1.hp, 500);
    assert.equal(e2.hp, 500);
    assert.equal(state.targetEnemyId, e0.id);
  }

  // Enemy lethal High Noon cleanly ends the duel in defeat.
  {
    const [enemy] = setup();
    state.enemies = [enemy];
    state.turn = 'enemy';
    enemy.atk = 20;
    state.hero.hp = 10;
    const card = createAbility('high_noon_cactus');
    enemy.abilities = [card];
    card.current = card.max;
    await fireReadyAbilities();
    assert.equal(state.hero.hp, 0);
    assert.equal(state.phase, 'defeat');
  }
});

test('Dynamite board blasts clear exact 2x2 and 3x3 areas on both sides while non-direct cards leave the board untouched', async () => {
  const rowTiles: readonly TileType[] = ['skull', 'dynamite', 'gold', 'star', 'tonic'];
  const refillTile: TileType = 'cactus';
  const refillRand = (TILE_TYPES.indexOf(refillTile) + 0.5) / TILE_TYPES.length;
  const makeBoard = (): TileType[][] =>
    Array.from({ length: ROWS }, (_, r) => Array.from({ length: COLS }, () => rowTiles[r % rowTiles.length]));

  const cases: readonly [string, 2 | 3][] = [
    ['firecracker', 2],
    ['dynamite_toss_gold', 3],
    ['fan_hammer_gold', 3],
  ];

  for (const [cardId, size] of cases) {
    for (const side of ['player', 'enemy'] as const) {
      const [enemy] = setup();
      state.enemies = [enemy];
      state.turn = side;
      const actor = side === 'player' ? state.hero : enemy;
      const target = side === 'player' ? enemy : state.hero;
      target.hp = target.maxHp = 500;

      const card = createAbility(cardId);
      actor.abilities = [card];
      card.current = card.max;

      const initial = makeBoard();
      state.board = initial.map((row) => [...row]);

      const r0 = 2;
      const c0 = 3;
      const originalRandom = Math.random;
      let calls = 0;
      Math.random = () => {
        calls++;
        if (calls === 1) return (r0 + 0.1) / (ROWS - size + 1);
        if (calls === 2) return (c0 + 0.1) / (COLS - size + 1);
        return refillRand;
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
          if (actual === refillTile) refilledCount++;
          const inBlastCol = c >= c0 && c < c0 + size;
          if (!inBlastCol) {
            assert.equal(actual, initial[r][c], `${cardId} (${side}) untouched col (${r},${c})`);
          } else if (r < size) {
            assert.equal(actual, refillTile, `${cardId} (${side}) refilled top (${r},${c})`);
          } else if (r < r0 + size) {
            assert.equal(actual, initial[r - size][c], `${cardId} (${side}) gravity drop (${r},${c})`);
          } else {
            assert.equal(actual, initial[r][c], `${cardId} (${side}) below blast (${r},${c})`);
          }
        }
      }
      assert.equal(refilledCount, size * size, `${cardId} (${side}) refilled cell count`);
    }
  }

  // Non-direct Dynamite cards must leave state.board completely untouched on both sides.
  for (const cardId of ['firecracker_gold', 'firecracker_boost_atk', 'dynamite_toss_gold_boost_defense']) {
    for (const side of ['player', 'enemy'] as const) {
      const [enemy] = setup();
      state.enemies = [enemy];
      state.turn = side;
      const actor = side === 'player' ? state.hero : enemy;
      const card = createAbility(cardId);
      actor.abilities = [card];
      card.current = card.max;
      const initial = makeBoard();
      state.board = initial.map((row) => [...row]);
      await fireReadyAbilities();
      assert.deepEqual(state.board, initial, `${cardId} (${side}) should not alter board`);
    }
  }
});

test('Cactus support scales healing and shield on both sides across slot orders, casts, and living allies', async () => {
  // Player side: both slot orders + stacking across casts.
  for (const supportFirst of [false, true]) {
    setup();
    state.turn = 'player';
    const h = state.hero;
    h.maxHp = 200;
    h.hp = 50;
    h.shield = 0;
    const direct = createAbility('dust_cloak');
    const support = createAbility('snap_shot_cactus');
    h.abilities = supportFirst ? [support, direct] : [direct, support];

    chargeMatchedCards({ cactus: 6, gold: 6 });
    await fireReadyAbilities();
    assert.equal(h.powerBonuses.cactus, 0.10);
    const hpAfter1 = 50 + Math.round(200 * 0.12 * 1.10);
    const shieldAfter1 = Math.round(18 * 1.10);
    assert.equal(h.hp, hpAfter1);
    assert.equal(h.shield, shieldAfter1);

    chargeMatchedCards({ cactus: 6, gold: 6 });
    await fireReadyAbilities();
    assert.equal(h.powerBonuses.cactus, 0.20);
    assert.equal(h.hp, hpAfter1 + Math.round(200 * 0.12 * 1.20));
    assert.equal(h.shield, shieldAfter1 + Math.round(18 * 1.20));
  }

  // Enemy side: living ally casts Cactus support simultaneously with caster's Cactus card in either enemy order.
  for (const allyFirst of [false, true]) {
    const [e0, e1] = setup();
    const caster = allyFirst ? e1 : e0;
    const ally = allyFirst ? e0 : e1;
    state.enemies = [e0, e1];
    state.turn = 'enemy';

    caster.maxHp = 200;
    caster.hp = 50;
    caster.shield = 0;
    caster.abilities = [createAbility('dust_cloak')];

    ally.maxHp = 200;
    ally.hp = 50;
    ally.shield = 0;
    ally.abilities = [createAbility('snap_shot_cactus')];

    chargeMatchedCards({ cactus: 6, gold: 6 });
    await fireReadyAbilities();

    assert.equal(state.enemyPowerBonuses.cactus, 0.10);
    assert.equal(state.hero.powerBonuses.cactus, 0);
    assert.equal(caster.hp, 50 + Math.round(200 * 0.12 * 1.10));
    assert.equal(caster.shield, Math.round(18 * 1.10));
    assert.equal(ally.hp, 50);
    assert.equal(ally.shield, 0);
  }
});
