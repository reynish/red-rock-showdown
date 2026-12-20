import { createAbility, isValidDraftScreen, productivePowerSlots, rollPowerDraftChoices } from '../src/data/abilities';
import { getEncounterWave } from '../src/data/enemies';
import { decodeCheckpoint, encodeCheckpoint } from '../src/engine/checkpoint';
import { startEncounter } from '../src/engine/combat';
import { state } from '../src/engine/state';
import { GAME_LEVEL_CAP, MAX_HERO_POWERS, POWER_UNLOCK_INTERVAL, type HeroAbility } from '../src/types';
import { act, type DiagnosticPolicy } from './diagnostic-policy';
import { HeadlessPlaytestSession } from './headless';
import { pairedStats } from './paired-stats';
import { seedCampaign } from './random';

export type { DiagnosticPolicy };

export interface PairedComparisonOptions {
  bossLevel?: number;
  pairs?: number;
  seed?: number;
  maxTurns?: number;
  policy?: DiagnosticPolicy;
  scenario?: 'solo' | 'pack' | 'progression';
  heroHpFraction?: number;
  baseLoadout?: string[];
  abilityMult?: number;
  atk?: number;
}

type Outcome = 'clear' | 'death' | 'invalid' | 'stalled' | 'truncated' | 'draft';

async function playTo(session: HeadlessPlaytestSession, policy: DiagnosticPolicy,
  level: number, maxTurns: number, draft = false, solo = false): Promise<Outcome> {
  while (true) {
    if (state.phase === 'defeat') return 'death';
    if (state.encounter === level && state.hero.hp > 0 && state.enemies.length &&
        state.enemies.every(e => e.hp === 0)) {
      if (draft && state.phase === 'power_draft') return 'draft';
      if (!draft && state.phase === 'victory') return 'clear';
    }
    if (state.encounter > level || state.phase === 'victory') return 'invalid';
    if (state.phase === 'combat' && session.turnsAt(state.encounter) >= maxTurns) return 'truncated';
    if (solo && state.encounter === level && state.enemies.length > 1) {
      state.enemies = [state.enemies.find(e => e.isBoss) ?? state.enemies[0]];
      state.targetEnemyId = state.enemies[0].id;
    }
    if (!await act(session, policy)) return 'stalled';
  }
}

function armStats() {
  return { invalid: 0, stalled: 0, truncated: 0, death: 0, clear: 0, casts: 0, zeroCast: 0,
    unused: 0, bleedHits: 0, weakHits: 0, useful: 0 };
}

export async function comparePairedBossPicks(
  cardA: HeroAbility | string, cardB: HeroAbility | string, options: PairedComparisonOptions = {},
) {
  const bossLevel = options.bossLevel ?? 5;
  const pairs = options.pairs ?? 100;
  const seed = options.seed ?? 12345;
  const maxTurns = options.maxTurns ?? 240;
  const policy = options.policy ?? 'lethal-first';
  const scenario = options.scenario ?? 'pack';
  const progression = scenario === 'progression';
  const draftLevel = progression ? 10 : bossLevel - 1;
  if (!Number.isInteger(bossLevel) || bossLevel <= 1 || bossLevel > GAME_LEVEL_CAP ||
      bossLevel % POWER_UNLOCK_INTERVAL || draftLevel >= bossLevel ||
      !Number.isInteger(pairs) || pairs < 1 || !Number.isInteger(maxTurns) || maxTurns < 1) {
    throw new RangeError('Invalid boss, campaign count or turn limit');
  }
  const a = createAbility(typeof cardA === 'string' ? cardA : cardA.id);
  const b = createAbility(typeof cardB === 'string' ? cardB : cardB.id);
  if (a.tier !== b.tier) throw new Error('Picks must have the same tier');
  const loadout = progression ? [] : options.baseLoadout ?? ['firecracker'];
  const colors = new Set(loadout.map(id => createAbility(id).color));
  if (!progression && (colors.size !== loadout.length || colors.size > MAX_HERO_POWERS)) {
    throw new Error('Invalid base tray');
  }
  const armA = armStats(), armB = armStats();
  const preDraft = { death: 0, invalid: 0, stalled: 0, truncated: 0 };
  const outcomesA: (boolean | null)[] = [], outcomesB: (boolean | null)[] = [];
  const through15A: (boolean | null)[] = [], through15B: (boolean | null)[] = [];
  const sameSlot: boolean[] = [];
  const session = new HeadlessPlaytestSession({ omitObservation: true, maxLevel: bossLevel, moveOrdering: 'board' });
  try {
    for (let i = 0; i < pairs; i++) {
      let saved: string | undefined;
      if (progression) {
        const restore = seedCampaign(seed, i);
        try {
          session.reset();
          const result = await playTo(session, policy, draftLevel, maxTurns, true);
          if (result !== 'draft') {
            if (result === 'clear') throw new Error('Unexpected early victory');
            preDraft[result]++;
            continue;
          }
          saved = encodeCheckpoint(state);
        } finally { restore(); }
      }
      const slots: (number | undefined)[] = [];
      async function arm(id: string, stats: ReturnType<typeof armStats>): Promise<boolean | null> {
        const through15 = stats === armA ? through15A : through15B;
        through15.push(null);
        const restore = seedCampaign(seed, i);
        try {
          session.reset();
          if (saved) {
            const snapshot = decodeCheckpoint(saved);
            if (!snapshot) throw new Error(`Failed to restore campaign ${i}`);
            Object.assign(state, snapshot);
          } else {
            startEncounter(draftLevel);
            state.hero.lv = draftLevel;
            state.hero.atk = options.atk ?? 18;
            state.hero.abilityMult = options.abilityMult ?? 1;
            state.hero.abilities = loadout.map(createAbility);
            state.hero.hp = Math.max(1, Math.round(state.hero.maxHp * (options.heroHpFraction ?? 0.65)));
            state.enemies.forEach(e => { e.hp = 0; });
            state.targetEnemyId = null;
            state.pendingPowers = rollPowerDraftChoices(state.hero.abilities);
            state.phase = 'power_draft';
            state.isBusy = true;
          }
          const picked = createAbility(id);
          const tray = state.hero.abilities;
          const slot = productivePowerSlots(tray, picked)[0];
          slots.push(slot);
          if (slot === undefined || tray.some(c => c.id === id)) {
            stats.invalid++;
            return null;
          }
          // Intervene on just one offer. Keep a valid three-color screen.
          const others = state.pendingPowers.filter(c => c.color !== picked.color);
          state.pendingPowers = [picked, ...others.slice(0, 2)];
          if (!isValidDraftScreen(state.pendingPowers, tray)) {
            stats.invalid++;
            return null;
          }
          const choice = session.stepDraftChoice(0, slot);
          if (!choice.ok || state.encounter !== draftLevel + 1 || choice.phase !== 'combat' ||
              state.hero.abilities[slot]?.id !== id) {
            stats.invalid++;
            return null;
          }
          const result = await playTo(session, policy, bossLevel, maxTurns, false, scenario === 'solo');
          if (result === 'draft') throw new Error('Unexpected draft endpoint');
          stats[result]++;
          if (state.encounter > 15 || (state.encounter === 15 && result === 'clear')) through15[through15.length - 1] = true;
          else if (result === 'death') through15[through15.length - 1] = false;
          if (result !== 'clear' && result !== 'death') return null;
          const card = session.getTelemetry().realized.byCard[id];
          stats.casts += card?.casts ?? 0;
          if (!card?.casts) stats.zeroCast++;
          stats.unused += card?.unusedStatusExpiries ?? 0;
          stats.bleedHits += card?.triggers.bleed ?? 0;
          stats.weakHits += card?.triggers.weak ?? 0;
          if (card) stats.useful += card.damage + card.healing + card.shieldAbsorbed + card.prevention;
          return result === 'clear';
        } finally { restore(); }
      }
      outcomesA.push(await arm(a.id, armA));
      outcomesB.push(await arm(b.id, armB));
      sameSlot.push(slots[0] === slots[1]);
    }
  } finally { session.dispose(); }
  const matched = (_: unknown, index: number) => sameSlot[index];
  return {
    bossLevel, waveSize: scenario === 'solo' ? 1 : getEncounterWave(bossLevel).length,
    scenario, policy, cardA: a.id, cardB: b.id, pairs, preDraft, armA, armB,
    truncationsA: armA.truncated, truncationsB: armB.truncated,
    through15: progression && bossLevel >= 15 ? pairedStats(through15A, through15B) : undefined,
    samePartners: pairedStats(outcomesA.filter(matched), outcomesB.filter(matched)),
    ...pairedStats(outcomesA, outcomesB),
  };
}

export type PairedComparisonResult = Awaited<ReturnType<typeof comparePairedBossPicks>>;
