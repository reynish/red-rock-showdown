/// <reference types="vite/client" />
import './styles/main.css';
import { initWebAnalytics, reportGameOpen } from './ui/analytics';
import { initSettings } from './ui/settings';
import { attemptSwap, bootGame, resetGame, RUN_KEY } from './engine/combat';
import { transitionRun } from './engine/run';
import { state } from './engine/state';
import { HERO_STAGE_HTML } from './graphics/hero-sprites';
import { initBoardInput } from './ui/board-view';
import { initPowerDescriptions } from './ui/hud';
import { hideModal, showHeroStats, showHighScores } from './ui/modals';

function mountStaticGraphics(): void {
  const heroStage = document.getElementById('hero-stage');
  if (heroStage) heroStage.innerHTML = HERO_STAGE_HTML;
}

const notice = document.getElementById('restore-notice');
let noticeTimer: number;

function showRestoreNotice(encounter: number): void {
  if (!notice) return;
  notice.textContent = `Previous game restored · Level ${encounter}`;
  window.clearTimeout(noticeTimer);
  noticeTimer = window.setTimeout(() => { notice.textContent = ''; }, 3500);
}

function bindControls(): void {
  document.getElementById('btn-high-scores')?.addEventListener('click', showHighScores);
  document.getElementById('btn-hero-stats')?.addEventListener('click', showHeroStats);
  initSettings(() => {
    if (notice) notice.textContent = '';
    hideModal();
    resetGame();
  });

  initPowerDescriptions();
  initBoardInput((r1, c1, r2, c2) => {
    void attemptSwap(r1, c1, r2, c2);
  });
}

initWebAnalytics(window, import.meta.env.PROD && import.meta.env.MODE === 'production');
mountStaticGraphics();

function startGame(): void {
  bindControls();
  const resumed = bootGame();
  reportGameOpen(state, resumed);
  if (resumed) showRestoreNotice(state.encounter);
}

// Activation can reopen several tabs at once. Let the first create the new
// checkpoint before the others read it. Storage may be disabled by the browser.
if (navigator.locks) {
  void navigator.locks.request(RUN_KEY, startGame).catch(error => {
    if (error.name === 'SecurityError') startGame();
    else throw error;
  });
} else {
  startGame();
}

// Back/forward cache restores the live page without running startup again.
window.addEventListener('pageshow', event => {
  const step = transitionRun(state, { type: 'PAGE_SHOW', persisted: event.persisted });
  if (step.kind !== 'announce') return;
  for (const effect of step.effects) {
    if (effect.type === 'ANNOUNCE_RESTORE') showRestoreNotice(effect.encounter);
  }
});

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(registration => {
    // A tab restored from the background may not trigger a navigation check.
    const check = () => {
      if (!document.hidden) void registration.update().catch(() => {}); // Offline.
    };
    document.addEventListener('visibilitychange', check);
    window.addEventListener('online', check);
    window.addEventListener('pageshow', event => { if (event.persisted) check(); });
  }).catch(error => {
    console.warn('Offline installation unavailable', error);
  });
}
