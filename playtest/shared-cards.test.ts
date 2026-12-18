import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility, getAllAbilities } from '../src/data/abilities';
import { dealDamageToEnemy, dealDamageToHero } from '../src/engine/actions';
import { pickBestEnemyMove } from '../src/engine/ai';
import { chargeMatchedCards, choosePower, fireReadyAbilities, startEncounter, startNewGame } from '../src/engine/combat';
import { state } from '../src/engine/state';
import type { CandidateMove, TileType } from '../src/types';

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
        actor.abilityMult, actor.defense, actor.shield, power.current, ally.current,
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
