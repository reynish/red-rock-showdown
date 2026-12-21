type Source = 'board' | 'blast' | 'chain' | 'enemy' | 'identity' | 'power' | 'bounty' | 'policy';
type Generator = (source: Source) => number;
let generator: Generator | undefined;

export function draw(source: Source): number {
  return generator ? generator(source) : Math.random();
}

// The engine has one active game. Diagnostics install a scoped generator for it.
export function installRandom(generatorForRun: Generator): () => void {
  const previous = generator;
  generator = generatorForRun;
  return () => { generator = previous; };
}

// Deterministic Mulberry32 stream for the opt-in playtest mode (#30): the same
// seed replays the same boards, identities and random targets.
export function installSeededRandom(seed: number): () => void {
  let a = seed >>> 0;
  return installRandom(() => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  });
}
