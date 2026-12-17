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

export function reportRunEnd(run: GameState): void {
  if (!page || run.instantMode || run.maxLevelCap !== null || reportedHero === run.hero) return;
  if (run.phase !== 'defeat' && !(run.phase === 'victory' && run.encounter === GAME_LEVEL_CAP)) return;

  // startNewGame creates a fresh hero, including after a same-score replay.
  reportedHero = run.hero;
  try {
    page.gtag?.('event', 'post_score', {
      send_to: 'G-80ZRS73GD6',
      score: run.encounter,
      run_outcome: run.phase,
    });
  } catch {
    // A failed analytics callback must not interfere with the end modal.
  }
}
