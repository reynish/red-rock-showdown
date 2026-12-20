import { state } from '../src/engine/state';
import { HeadlessPlaytestSession } from './headless';
import { personas, type Persona } from './personas';

// Both the engine and bot use Math.random, so run sequentially.
async function play(persona: Persona, seed: number) {
  const original = Math.random;
  let rngState = seed;
  Math.random = () => {
    rngState = (Math.imul(1664525, rngState) + 1013904223) >>> 0;
    return rngState / 2 ** 32;
  };
  try {
    const session = new HeadlessPlaytestSession({ maxLevel: 15, moveOrdering: 'board' }, persona);
    while (state.phase !== 'victory' && state.phase !== 'defeat') {
      if (state.phase === 'combat' &&
          (session.getTelemetry().turnsPerLevel[state.encounter] ?? 0) >= 120) break;
      await session.stepAuto(1, 'heuristic', 'any');
    }
    const telemetry = session.getTelemetry();
    return {
      seed,
      level: telemetry.levelReached,
      outcome: telemetry.outcome,
      picks: telemetry.powersDrafted,
      bounties: telemetry.bountiesPicked,
    };
  } finally {
    Math.random = original;
  }
}

for (const persona of personas) {
  const games = [];
  for (let seed = 1; seed <= 10; seed++) games.push(await play(persona, seed));
  console.log(JSON.stringify({
    persona,
    clears: games.filter(game => game.outcome === 'victory').length,
    averageLevel: games.reduce((sum, game) => sum + game.level, 0) / games.length,
    games,
  }));
}
