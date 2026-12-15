import './styles/main.css';
import { SoundFX } from './audio/sound-fx';
import { attemptSwap, startNewGame } from './engine/combat';
import { state } from './engine/state';
import { BACKDROP_SVG } from './graphics/backdrop';
import { HERO_STAGE_HTML } from './graphics/hero-sprites';
import { initBoardInput } from './ui/board-view';
import { initPowerDescriptions } from './ui/hud';
import { hideModal, showFieldGuide } from './ui/modals';

function mountStaticGraphics(): void {
  const backdropRoot = document.getElementById('backdrop-root');
  if (backdropRoot) backdropRoot.innerHTML = BACKDROP_SVG;

  const heroStage = document.getElementById('hero-stage');
  if (heroStage) heroStage.innerHTML = HERO_STAGE_HTML;
}

function bindControls(): void {
  document.getElementById('btn-restart')?.addEventListener('click', () => {
    hideModal();
    startNewGame();
  });

  document.getElementById('btn-mute')?.addEventListener('click', () => {
    const muted = SoundFX.toggleMute();
    document.getElementById('icon-sound-on')?.classList.toggle('hidden', muted);
    document.getElementById('icon-sound-off')?.classList.toggle('hidden', !muted);
    const label = document.getElementById('mute-label');
    if (label) label.textContent = muted ? 'OFF' : 'SFX';
  });

  document.getElementById('btn-speed')?.addEventListener('click', () => {
    state.speedMult = state.speedMult === 1 ? 2 : 1;
    const label = document.getElementById('speed-label');
    if (label) label.textContent = `${state.speedMult}x`;
  });

  document.getElementById('btn-guide')?.addEventListener('click', showFieldGuide);

  initPowerDescriptions();
  initBoardInput((r1, c1, r2, c2) => {
    void attemptSwap(r1, c1, r2, c2);
  });
}

mountStaticGraphics();
bindControls();
startNewGame();
