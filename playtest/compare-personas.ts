import assert from 'node:assert/strict';
import { state } from '../src/engine/state';
import { activeSynergy, availableSynergies, synergyTriggers } from '../src/engine/synergies';
import { HeadlessPlaytestSession } from './headless';
import { personas, type Persona } from './personas';

// Mulberry32. Both the engine and bot use Math.random, so run sequentially.
function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let x = Math.imul(seed ^ (seed >>> 15), seed | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

async function play(persona: Persona, seed: number) {
  const original = Math.random;
  Math.random = seeded(seed);
  try {
    // Construction starts a fresh game. Level 15 ends before a replacement draft.
    const session = new HeadlessPlaytestSession({ maxLevel: 15, moveOrdering: 'board' }, persona);
    let offered = false;
    let targetOffered = false;
    let activations = 0;
    let acquired = '';
    while (state.phase !== 'victory' && state.phase !== 'defeat') {
      const phase = state.phase;
      if (phase === 'combat') {
        assert.ok((session.getTelemetry().turnsPerLevel[state.encounter] ?? 0) < 120);
        assert.ok(session.getLegalMoves().length > 0);
      }
      if (phase === 'power_draft') {
        const options = state.pendingPowers.flatMap(card =>
          availableSynergies([...state.hero.abilities, card]));
        offered ||= options.length > 0;
        targetOffered ||= options.some(s => s.name === persona);
      }
      const before = synergyTriggers;
      await session.stepAuto(1, 'heuristic', 'any');
      if (phase === 'combat') activations += synergyTriggers - before;
      if (activeSynergy) acquired = activeSynergy.name;
    }
    const t = session.getTelemetry();
    assert.equal(t.levelReached, state.encounter);
    assert.ok(!acquired || offered);
    assert.ok(!activations || acquired);
    return { seed, level: t.levelReached, clear: state.phase === 'victory', offered, targetOffered,
      acquired, activations, bounties: t.bountiesPicked };
  } finally {
    Math.random = original;
  }
}

function counts(items: string[]) {
  const result: Record<string, number> = {};
  for (const item of items) if (item) result[item] = (result[item] ?? 0) + 1;
  return result;
}

for (const persona of personas) {
  const games = [];
  for (let seed = 1; seed <= 10; seed++) games.push(await play(persona, seed));
  const target = persona === 'Time Bomb' || persona === 'Echo Chamber';
  console.log(JSON.stringify({
    persona, runs: games.length, clears: games.filter(g => g.clear).length,
    averageLevel: games.reduce((sum, g) => sum + g.level, 0) / games.length,
    cleared10: games.filter(g => g.level > 10).length,
    opportunities: games.filter(g => g.offered).length,
    acquired: games.filter(g => g.acquired).length,
    activatedGames: games.filter(g => g.activations).length,
    activations: games.reduce((sum, g) => sum + g.activations, 0),
    targetOpportunities: target ? games.filter(g => g.targetOffered).length : undefined,
    picks: counts(games.map(g => g.acquired)),
    triggers: counts(games.flatMap(g => Array<string>(g.activations).fill(g.acquired))),
    bounties: counts(games.flatMap(g => g.bounties)),
    levelsBySeed: games.map(g => g.level),
  }));
}
