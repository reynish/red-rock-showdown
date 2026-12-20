import { installRandom } from '../src/engine/random';
import { state } from '../src/engine/state';

// Hash each stream key independently, then advance only that stream (Mulberry32).
export function seedCampaign(seed: number, index: number): () => void {
  const streams = new Map<string, number>();
  return installRandom(source => {
    const key = `${seed >>> 0}/${index}/${state.encounter}/${source}`;
    let value = streams.get(key);
    if (value === undefined) {
      value = 2166136261;
      for (const c of key) value = Math.imul(value ^ c.charCodeAt(0), 16777619);
    }
    value = (value + 0x6D2B79F5) | 0;
    streams.set(key, value);
    let t = Math.imul(value ^ (value >>> 15), value | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  });
}
