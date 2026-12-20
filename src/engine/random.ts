type Source = 'board' | 'blast' | 'enemy' | 'identity' | 'power' | 'bounty' | 'policy';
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
