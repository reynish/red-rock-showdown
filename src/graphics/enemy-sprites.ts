import type { EnemySpriteType } from '../types';

const treatments: Record<EnemySpriteType, string> = {
  drifter: 'sepia(.35)', rustler: 'hue-rotate(22deg)', brawler: 'saturate(.4)',
  outlaw: 'none', rattler: 'hue-rotate(45deg)', dynakid: 'hue-rotate(-20deg)',
  hunter: 'grayscale(.7) contrast(1.2)', brute: 'brightness(.8)', boss: 'none',
};

export function enemySprite(type: EnemySpriteType): string {
  const art = type === 'boss' ? 'boss' : 'outlaw';
  return `<img src="./art/${art}.webp" draggable="false" alt="" style="filter:${treatments[type]}">`;
}
