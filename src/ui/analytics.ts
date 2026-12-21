import { GAME_VERSION } from '../version';
import { loadHighScores } from '../engine/scores';
import { GAME_LEVEL_CAP, type GameState } from '../types';

const container = 'GTM-TRRKX62P';
const tagUrl = `https://www.googletagmanager.com/gtm.js?id=${container}`;

type WebPage = Pick<Window, 'location' | 'navigator' | 'document'> & {
  gtag?: (...args: unknown[]) => void;
  dataLayer?: unknown[];
  Capacitor?: { isNativePlatform?: () => boolean };
  cordova?: unknown;
  ReactNativeWebView?: unknown;
  electron?: unknown;
};

// Only the browser entry point installs reporting. The headless engine never does.
let page: WebPage | undefined;
let reportedHero: GameState['hero'] | undefined;

export function initWebAnalytics(browser: WebPage, production: boolean): void {
  page = undefined;
  try {
    if (!production || browser.location.origin !== 'https://reynish.github.io'
      || !browser.location.pathname.startsWith('/red-rock-showdown/')
      || browser.navigator.webdriver || browser.Capacitor?.isNativePlatform?.()
      || browser.cordova || browser.ReactNativeWebView || browser.electron
      || /Electron\/|HeadlessChrome|; wv\)/i.test(browser.navigator.userAgent)) return;

    const doc = browser.document;
    const queue = browser.dataLayer ??= [];
    browser.gtag ??= function () { queue.push(arguments); };
    // Reuse an existing container and its consent configuration, even while loading.
    if (!doc.querySelector(`script[src="${tagUrl}"]`)) {
      browser.gtag('js', new Date());
      const script = doc.createElement('script');
      script.async = true;
      script.src = tagUrl;
      doc.head.appendChild(script);
    }
    page = browser;
  } catch {
    // Blocked tags must never prevent the game from starting.
  }
}

// Only send the top completed level and its validated release, never the
// score history, dates, board, player identifiers or other saved data.
function report(event: 'game_open' | 'post_score', params: Record<string, string | number>): void {
  try {
    const best = loadHighScores()[0];
    page?.gtag?.('event', event, {
      send_to: 'G-80ZRS73GD6',
      game_version: GAME_VERSION,
      ...params,
      ...(best && { high_score: best.level, high_score_game_version: best.gameVersion }),
    });
  } catch {
    // Analytics must never interrupt gameplay.
  }
}

export function reportGameOpen(run: GameState, resumed: boolean): void {
  if (!page || run.playtest || run.instantMode || run.maxLevelCap !== null) return;
  report('game_open', { run_start: resumed ? 'resumed' : 'fresh' });
}

export function reportRunEnd(run: GameState): void {
  if (!page || run.playtest || run.instantMode || run.maxLevelCap !== null || reportedHero === run.hero) return;
  if (run.phase !== 'defeat' && !(run.phase === 'victory' && run.encounter === GAME_LEVEL_CAP)) return;

  // startNewGame creates a fresh hero, including after a same-score replay.
  reportedHero = run.hero;
  report('post_score', { score: run.encounter, run_outcome: run.phase });
}
