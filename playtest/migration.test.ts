import assert from 'node:assert/strict';
import test from 'node:test';
import { LEGACY_RUN_BACKUP_KEY, bootGame, choosePower, confirmLoadoutMigration, startNewGame } from '../src/engine/combat';
import { decodeCheckpoint, encodeCheckpoint } from '../src/engine/checkpoint';
import { initBoard } from '../src/engine/board';
import { state } from '../src/engine/state';

const RUN_KEY = 'deadeye_current_run';
let storage: Map<string, string>;
const writes: string[] = [];

function calmBoard() {
  initBoard();
  return state.board;
}

function makeV1Save(options: {
  encounter?: number;
  phase?: 'combat' | 'bounty_draft' | 'power_draft';
  heroCards?: { id: string; current?: number }[];
  boostedCards?: string[];
  hp?: number;
  maxHp?: number;
  provisionalHp?: number;
  goldBonus?: number;
  pendingPowers?: string[];
} = {}): string {
  const encounter = options.encounter ?? 7;
  const phase = options.phase ?? 'combat';
  const combat = phase === 'combat';
  const waveSize = encounter === 7 ? 2 : encounter === 5 ? 2 : 1;
  return JSON.stringify({
    version: 1,
    encounter,
    phase,
    ap: combat ? 2 : 1,
    speedMult: 2,
    board: calmBoard(),
    enemyPowerBonuses: { gold: 0, star: 0, cactus: 0, tonic: 0, dynamite: 0 },
    targetEnemyId: combat ? 'enemy-7-a1' : null,
    hero: {
      lv: encounter,
      hp: options.hp ?? 180,
      maxHp: options.maxHp ?? 180,
      atk: 18,
      shield: 0,
      abilityMult: 1,
      defense: 0,
      provisionalHp: options.provisionalHp ?? 0,
      abilities: (options.heroCards ?? [{ id: 'snap_shot', current: 4 }]).map(c => ({ current: 0, ...c })),
      boostedCards: options.boostedCards ?? [],
      bountyHealPct: 15,
      powerBonuses: { gold: options.goldBonus ?? 0, star: 0, cactus: 0, tonic: 0, dynamite: 0 },
    },
    enemies: Array.from({ length: waveSize }, (_, i) => ({
      lv: encounter,
      hp: combat ? 50 : 0,
      maxHp: 75,
      atk: 12,
      shield: 0,
      abilityMult: 1,
      defense: 0,
      provisionalHp: 0,
      abilities: [],
      boostedCards: [],
      id: `enemy-${encounter}-a${i + 1}`,
    })),
    pendingBounties: phase === 'bounty_draft' ? ['saloon_tonic', 'iron_sights', 'iron_constitution'] : [],
    pendingPowers: options.pendingPowers ?? [],
  });
}

test.beforeEach(() => {
  let seed = 42;
  test.mock.method(Math, 'random', () => (seed = (seed * 16807) % 2147483647) / 2147483647);
  storage = new Map();
  writes.length = 0;
  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    value: {
      localStorage: {
        getItem: (key: string) => storage.get(key) ?? null,
        setItem: (key: string, value: string) => { writes.push(key); storage.set(key, value); },
        removeItem: (key: string) => { writes.push(`del:${key}`); storage.delete(key); },
      },
    },
  });
  state.instantMode = true;
  state.speedMult = 1;
  state.maxLevelCap = null;
  state.bestEncounter = 12;
  startNewGame();
});

test.afterEach(() => {
  test.mock.restoreAll();
  Reflect.deleteProperty(globalThis, 'window');
});

test('v1 four-power loadout with Gold retains the three non-Gold cards without a prompt', () => {
  const raw = makeV1Save({
    heroCards: [
      { id: 'snap_shot', current: 3 },
      { id: 'firecracker', current: 2 },
      { id: 'dust_cloak', current: 1 },
      { id: 'sawed_off', current: 5 },
    ],
    goldBonus: 0.22,
  });
  const restored = decodeCheckpoint(raw);
  assert.ok(restored);
  assert.equal(restored.pendingMigration, null);
  assert.deepEqual(restored.hero.abilities.map(c => [c.id, c.current]), [
    ['firecracker', 2],
    ['dust_cloak', 1],
    ['sawed_off', 5],
  ]);
  assert.equal(restored.hero.powerBonuses.dynamite, 0, 'retired Gold card does not transfer stage support');
});

test('v1 Gold cards map to Red first, then an unused colour of the same tier, moving Gold support', () => {
  const toRed = decodeCheckpoint(makeV1Save({
    heroCards: [{ id: 'snap_shot', current: 4 }, { id: 'dust_cloak_boost_maxHp' }],
    boostedCards: ['dust_cloak_boost_maxHp'],
    goldBonus: 0.15,
  }));
  assert.ok(toRed);
  assert.deepEqual(toRed.hero.abilities.map(c => c.id), ['firecracker', 'dust_cloak_boost_maxHp']);
  assert.equal(toRed.hero.powerBonuses.dynamite, 0.15);

  const toBlue = decodeCheckpoint(makeV1Save({
    heroCards: [{ id: 'firecracker' }, { id: 'deadeye_cactus', current: 6 }],
  }));
  assert.ok(toBlue);
  assert.deepEqual(toBlue.hero.abilities.map(c => [c.id, c.current]), [
    ['firecracker', 0],
    ['buckshot_cactus', 6],
  ]);
});

test('v1 four non-Gold powers preserve the raw save until the player confirms three, back up once and survive repeated reloads', () => {
  const raw = makeV1Save({
    heroCards: [
      { id: 'firecracker', current: 3 },
      { id: 'spur_jab', current: 2 },
      { id: 'dust_cloak', current: 5 },
      { id: 'sawed_off', current: 1 },
    ],
  });
  storage.set(RUN_KEY, raw);
  writes.length = 0;

  assert.equal(bootGame(), true);
  assert.ok(state.pendingMigration);
  assert.equal(state.isBusy, true);
  assert.equal(state.pendingMigration.cards.length, 4);
  assert.equal(storage.get(RUN_KEY), raw, 'original v1 save untouched before confirmation');
  assert.equal(storage.get(LEGACY_RUN_BACKUP_KEY), undefined);
  assert.equal(writes.length, 0, 'no write occurs before confirmation');

  assert.equal(confirmLoadoutMigration(9), false);
  assert.equal(storage.get(RUN_KEY), raw);

  assert.equal(confirmLoadoutMigration(1), true);
  assert.equal(state.pendingMigration, null);
  assert.equal(state.isBusy, false);
  assert.deepEqual(state.hero.abilities.map(c => [c.id, c.current]), [
    ['firecracker', 3],
    ['dust_cloak', 5],
    ['sawed_off', 1],
  ]);
  assert.equal(storage.get(LEGACY_RUN_BACKUP_KEY), raw, 'original v1 payload backed up before v2 write');
  assert.ok(writes.indexOf(LEGACY_RUN_BACKUP_KEY) < writes.indexOf(RUN_KEY));
  const savedV2 = storage.get(RUN_KEY)!;
  assert.equal(JSON.parse(savedV2).version, 2);

  // Repeated reloads resume the confirmed v2 run directly without re-prompting or rewriting the backup.
  assert.equal(bootGame(), true);
  assert.equal(state.pendingMigration, null);
  assert.deepEqual(state.hero.abilities.map(c => c.id), ['firecracker', 'dust_cloak', 'sawed_off']);
  assert.equal(storage.get(LEGACY_RUN_BACKUP_KEY), raw);
  assert.equal(encodeCheckpoint(state), savedV2);
});

test('retiring a boosted card during v1 migration removes its active stats without double deduction', () => {
  const raw = makeV1Save({
    heroCards: [
      { id: 'firecracker' },
      { id: 'spur_jab' },
      { id: 'dust_cloak_boost_maxHp' },
      { id: 'sawed_off' },
    ],
    boostedCards: ['dust_cloak_boost_maxHp'],
    hp: 210,
    maxHp: 210,
    provisionalHp: 30,
  });
  storage.set(RUN_KEY, raw);
  assert.equal(bootGame(), true);
  assert.equal(state.hero.maxHp, 210);
  assert.equal(confirmLoadoutMigration(2), true);
  assert.deepEqual(
    [state.hero.maxHp, state.hero.hp, state.hero.provisionalHp, state.hero.boostedCards.size],
    [180, 180, 0, 0],
  );
});

test('v1 four non-Gold powers in a power draft keep exact offers after trimming', () => {
  const raw = makeV1Save({
    encounter: 5,
    phase: 'power_draft',
    heroCards: [
      { id: 'firecracker' },
      { id: 'spur_jab' },
      { id: 'dust_cloak' },
      { id: 'sawed_off' },
    ],
    pendingPowers: ['dynamite_toss_tonic', 'cover_dynamite', 'quickdraw'],
  });
  storage.set(RUN_KEY, raw);
  assert.equal(bootGame(), true);
  assert.ok(state.pendingMigration);
  assert.equal(state.phase, 'power_draft');
  assert.equal(confirmLoadoutMigration(3), true);
  assert.deepEqual(state.pendingPowers.map(c => c.id), ['dynamite_toss_tonic', 'cover_dynamite', 'quickdraw']);
  assert.equal(state.phase, 'power_draft');
  choosePower(1);
  assert.equal(state.encounter, 6);
  assert.deepEqual(state.hero.abilities.map(c => c.id), ['firecracker', 'spur_jab', 'cover_dynamite']);
});

test('corrupt v1 saves are rejected without overwriting storage or BEST', () => {
  const valid = JSON.parse(makeV1Save());
  for (const bad of [
    { ...valid, board: [] },
    { ...valid, hero: { ...valid.hero, abilities: [{ id: 'not_a_card', current: 0 }] } },
    { ...valid, hero: { ...valid.hero, abilities: [
      { id: 'firecracker', current: 0 },
      { id: 'dynamite_toss', current: 0 },
      { id: 'cover', current: 0 },
      { id: 'buckshot', current: 0 },
    ] } },
  ]) {
    assert.equal(decodeCheckpoint(JSON.stringify(bad)), null);
  }
  assert.equal(state.bestEncounter, 12);
});
