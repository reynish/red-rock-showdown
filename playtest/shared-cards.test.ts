import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility, getAllAbilities } from '../src/data/abilities';
import { dealDamageToEnemy } from '../src/engine/actions';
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

test('all 65 cards mirror damage, defense, support, charge and turn effects in a duel', async () => {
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
      power.current = power.max + 2;
      await fireReadyAbilities();
      outcomes.push([target.hp, actor.hp, actor.shield, power.current, ally.current,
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
