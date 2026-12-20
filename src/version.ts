import pkg from '../package.json' with { type: 'json' };

// Vite injects the same value into the bundle and the game-version meta tag.
// Headless Node runs use the development version without requiring a DOM.
declare const __GAME_VERSION__: string;
export const GAME_VERSION = typeof __GAME_VERSION__ === 'undefined' ? pkg.version + '-dev' : __GAME_VERSION__;

export function scoreVersion(value: unknown): string {
  return typeof value === 'string' && /^\d{1,8}\.\d{1,8}\.\d{1,8}(-dev)?$/.test(value) ? value : 'unknown';
}
