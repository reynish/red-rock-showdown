// Offline paired diagnostics only. The campaign path also runs against #29.
import { state } from '../src/engine/state';
import { onCombatEffect } from '../src/engine/effects';
import { createAbility } from '../src/data/abilities';
import { HeadlessPlaytestSession } from './headless';
import { act, type DiagnosticPolicy } from './diagnostic-policy';
import { seedCampaign } from './random';
import type { PlaytestSetup } from '../src/types';

type Trial = PlaytestSetup & { swap?: string; slow?: boolean; late?: boolean; solo?: string; fixture?: string };
const session = new HeadlessPlaytestSession({ omitObservation: true, maxLevel: 25, moveOrdering: 'board' });
const runs = Number(process.argv[3] ?? 30);
const seed = 30030;

async function measure(policy: DiagnosticPolicy, index: number, reroll: boolean, trial?: Trial) {
  const restore = seedCampaign(seed, index);
  session.reset();
  if (trial) {
    const { startPlaytest } = await import('../src/engine/combat');
    if (!startPlaytest(trial)) throw Error('Preset rejected');
    if (trial.fixture === 'late') {
      const { getEncounterWave, makeEnemy } = await import('../src/data/enemies');
      state.encounter = state.hero.lv = 60;
      state.stage = 12;
      state.hero.atk = 60;
      state.hero.hp = state.hero.maxHp = 600;
      state.enemies = getEncounterWave(60).map(key => makeEnemy(key, 60));
      state.targetEnemyId = state.enemies[0].id;
    }
    if (trial.fixture === 'wounded') state.hero.hp = 117;
    if (trial.fixture === 'shielded') state.enemies[0].shield = 40;
    if (trial.solo) {
      state.enemies = state.enemies.slice(0, 1);
      state.hero.abilities = [trial.solo, 'shield_t3', 'strength_t3'].map(createAbility);
    }
    if (trial.swap) {
      const card = createAbility(trial.swap);
      const slot = state.hero.abilities.findIndex(c => c.color === card.color);
      if (slot < 0) throw Error('Wrong color');
      state.hero.abilities[slot] = card;
    }
    if (trial.slow) state.hero.abilities[0].max = [0, 11, 15, 18][trial.tier];
    if (trial.late) state.hero.atk = 60;
  }
  let swaps = 0, longest = 0, dry = 0, longestDry = 0, loss = false;
  const opening = state.hero.shield + state.enemies.reduce((sum, enemy) => sum + enemy.shield, 0);
  const ready: Record<string, number> = {};
  let shieldedShots = 0;
  let granted = 0, absorbed = 0, expired = 0, peak = opening, skulls = 0, tiles = 0, refund = 0;
  let cascade = 0, blast = false;
  const first: Record<string, number> = {};
  const offers: string[][] = [], picks: string[] = [], builds = new Set<string>();
  const off = onCombatEffect(e => {
    if (e.type === 'damage') {
      if (e.hpLost) loss = true;
      absorbed += e.absorbed;
      if (blast && e.side === 'player' && e.origin === 'skull') cascade += e.hpLost;
    }
    if (e.type === 'shield') granted += e.granted;
    if (e.type === 'shieldExpired') expired += e.amount;
    peak = Math.max(peak, opening + granted - absorbed - expired);
    if (e.type === 'ready' && e.side === 'player') ready[e.cardId] = (ready[e.cardId] ?? 0) + 1;
    if (e.type === 'cast' && e.side === 'player' && e.color === 'tonic'
      && state.enemies.some(enemy => enemy.id === state.targetEnemyId && enemy.shield > 0)) shieldedShots++;
    if (e.type === 'cast' && e.side === 'player') first[e.cardId] ??= swaps;
    if (e.type === 'blast' && e.side === 'player') {
      blast = true;
      tiles += e.captured;
      skulls += e.capturedByType.skull ?? 0;
      for (const c of state.hero.abilities) refund += e.capturedByType[c.color] ?? 0;
    }
  });
  let result = 'limit';
  while (state.phase !== 'victory' && state.phase !== 'defeat') {
    const combat = state.phase === 'combat';
    const draft = state.phase === 'power_draft';
    const before = state.hero.abilities.map(c => c.id);
    if (combat) {
      if (session.turnsAt(state.encounter) >= 480) break;
      swaps++;
      loss = blast = false;
    } else {
      dry = 0;
      if (draft) {
        offers.push(state.pendingPowers.map(c => c.id));
        if (reroll && !state.powerDraftRerolls && state.gold >= 30 && session.stepReroll().ok) continue;
      }
    }
    if (!await act(session, policy)) throw Error('Illegal action');
    if (combat) {
      dry = loss ? 0 : dry + 1;
      longestDry = Math.max(longestDry, dry);
      longest = Math.max(longest, session.turnsAt(state.encounter));
    }
    if (draft) {
      picks.push(state.hero.abilities.find(c => !before.includes(c.id))?.id ?? 'keep');
      if (state.hero.abilities.length === 3) builds.add(state.hero.abilities.map(c => c.color).sort().join('+'));
    }
  }
  if (state.phase === 'victory' || state.phase === 'defeat') result = state.phase;
  const { realized, turnsPerLevel, rerolls } = session.getTelemetry();
  const cards = Object.values(realized.byCard);
  const net = opening + granted - absorbed - expired;
  if (net !== state.hero.shield + state.enemies.reduce((sum, enemy) => sum + enemy.shield, 0)) {
    throw Error('Shield accounting mismatch');
  }
  console.log(JSON.stringify({ policy, index, trial, reroll, result, level: state.encounter, swaps,
    longest, longestDry, turnsPerLevel, ready, shieldedShots, opening, net, granted, absorbed, expired, peak, skulls, tiles, refund, cascade,
    offers, picks, builds: [...builds], rerolls, first,
    useful: realized.totalDamage + realized.totalHealing + realized.totalPrevention,
    waste: cards.reduce((n,c) => n + c.overkill + c.overheal, 0),
    unused: cards.reduce((n,c) => n + c.unusedStatusExpiries, 0),
    casts: Object.fromEntries(cards.map(c => [c.cardId, c.casts])),
  }));
  off();
  if (trial) (await import('../src/engine/combat')).exitPlaytest();
  restore();
}

for (const policy of ['lethal-first', 'survival-first'] as const) {
  for (let i = 0; i < runs; i++) {
    if (process.argv[2] === 'campaign') {
      for (const reroll of [false, true]) await measure(policy, i, reroll);
    } else if (process.argv[2] === 'fixtures') {
      const groups = {
        late: ['chain_reaction_t3', 'skull_explosion_t3', 'dynamite_t3'],
        wounded: ['heal_t3', 'shield_t3', 'regeneration_t3', 'guard_t3'],
        shielded: ['snap_shot_t3', 'deadeye_t3', 'high_noon_t3'],
      };
      for (const [fixture, cards] of Object.entries(groups)) {
        for (const swap of cards) await measure(policy, i, false, {
          build: 'survivor', seed: seed + i, kind: 'boss', tier: 3, fixture, swap,
        });
      }
    } else if (process.argv[2] === 'solo') {
      for (const solo of ['snap_shot_t3', 'chain_reaction_t3', 'dynamite_t3', 'skull_explosion_t3']) {
        const trial = { build: 'demolitionist', kind: 'boss', tier: 3, seed: seed + i, solo } as const;
        await measure(policy, i, false, trial);
        if (solo === 'chain_reaction_t3') await measure(policy, i, false, { ...trial, slow: true });
      }
    } else {
      const base = { seed: seed + i, tier: 2, kind: 'boss', build: 'gunslinger' } as const;
      for (const build of ['gunslinger', 'survivor', 'tactician', 'demolitionist'] as const) {
        for (const kind of ['short', 'pack', 'boss'] as const) await measure(policy, i, false, { ...base, build, kind });
      }
      for (const swap of ['shield_t2', 'guard_t2', 'regeneration_t2']) {
        await measure(policy, i, false, { ...base, build: 'survivor', swap });
      }
      for (const tier of [1, 2, 3] as const) {
        for (const slow of [false, true]) await measure(policy, i, false, { ...base, tier, slow });
      }
      for (const late of [false, true]) {
        for (const swap of ['chain_reaction_t3', 'skull_explosion_t3', 'dynamite_t3']) {
          await measure(policy, i, false, { ...base, build: 'survivor', tier: 3, swap, late });
        }
      }
    }
  }
}
session.dispose();
