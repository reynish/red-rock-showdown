/// <reference types="vite/client" />
import './styles/main.css';
import { initWebAnalytics } from './ui/analytics';
import { initSettings } from './ui/settings';
import { attemptSwap, restoreGame, startNewGame } from './engine/combat';
import { state } from './engine/state';
import { HERO_STAGE_HTML } from './graphics/hero-sprites';
import { initBoardInput } from './ui/board-view';
import { initPowerDescriptions } from './ui/hud';
import { hideModal, showHighScores } from './ui/modals';

function mountStaticGraphics(): void {
  const heroStage = document.getElementById('hero-stage');
  if (heroStage) heroStage.innerHTML = HERO_STAGE_HTML;
}

const notice = document.getElementById('restore-notice');
let noticeTimer: number;

function announceRestore(): void {
  if (!notice || state.phase === 'victory' || state.phase === 'defeat') return;
  notice.textContent = `Previous game restored · Level ${state.encounter}`;
  window.clearTimeout(noticeTimer);
  noticeTimer = window.setTimeout(() => { notice.textContent = ''; }, 3500);
}

function bindControls(): void {
  document.getElementById('btn-high-scores')?.addEventListener('click', showHighScores);
  initSettings(() => {
    if (notice) notice.textContent = '';
    hideModal();
    startNewGame();
  });

  initPowerDescriptions();
  initBoardInput((r1, c1, r2, c2) => {
    void attemptSwap(r1, c1, r2, c2);
  });
}

initWebAnalytics(window, import.meta.env.PROD && import.meta.env.MODE === 'production');
mountStaticGraphics();
bindControls();
if (restoreGame()) {
  announceRestore();
} else {
  startNewGame();
}

// Back/forward cache restores the live page without running startup again.
window.addEventListener('pageshow', event => {
  if (event.persisted) announceRestore();
});

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(error => {
    console.warn('Offline installation unavailable', error);
  });
}
