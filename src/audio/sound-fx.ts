type WebkitWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
};

let ctx: AudioContext | null = null;
let muted = false;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (muted) return null;
  if (!ctx) {
    const AC = window.AudioContext || (window as WebkitWindow).webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') {
    void ctx.resume();
  }
  return ctx;
}

function tone(
  freq: number,
  type: OscillatorType,
  dur: number,
  vol = 0.12,
  slide: number | null = null,
): void {
  const c = getCtx();
  if (!c) return;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, c.currentTime);
  if (slide) osc.frequency.exponentialRampToValueAtTime(slide, c.currentTime + dur);
  g.gain.setValueAtTime(vol, c.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + dur);
  osc.connect(g);
  g.connect(c.destination);
  osc.start();
  osc.stop(c.currentTime + dur);
}

function noiseBurst(dur: number, vol = 0.18, highpass = 600): void {
  const c = getCtx();
  if (!c) return;
  const bufferSize = Math.floor(c.sampleRate * dur);
  const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;

  const noise = c.createBufferSource();
  noise.buffer = buffer;

  const filter = c.createBiquadFilter();
  filter.type = 'highpass';
  filter.frequency.value = highpass;

  const g = c.createGain();
  g.gain.setValueAtTime(vol, c.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + dur);

  noise.connect(filter);
  filter.connect(g);
  g.connect(c.destination);
  noise.start();
}

export const SoundFX = {
  isMuted: () => muted,
  toggleMute(): boolean {
    muted = !muted;
    return muted;
  },
  select: () => tone(560, 'triangle', 0.05, 0.08, 680),
  swap: () => tone(310, 'triangle', 0.08, 0.08, 430),
  invalid: () => tone(150, 'sawtooth', 0.14, 0.09, 100),
  match: (combo: number, tier: number, multiple: boolean) => {
    const f = 515 * 2 ** (Math.min(combo - 1, 6) / 6);
    tone(f, 'triangle', 0.12, 0.11, f * 1.25);
    setTimeout(() => tone(f * 1.5, 'sine', 0.1, 0.07), 40);
    if (tier >= 1 || multiple) setTimeout(() => tone(f * 2, 'sine', 0.16, 0.06), 80);
    if (tier >= 2 || multiple) setTimeout(() => tone(f * 2.5, 'sine', 0.2, 0.045), 120);
  },
  gunshot: () => {
    noiseBurst(0.14, 0.24, 900);
    tone(180, 'sawtooth', 0.11, 0.14, 55);
  },
  boom: () => {
    noiseBurst(0.32, 0.28, 180);
    tone(110, 'square', 0.28, 0.16, 38);
  },
  heal: () => {
    tone(523, 'sine', 0.14, 0.1, 659);
    setTimeout(() => tone(784, 'sine', 0.2, 0.1), 85);
  },
  shield: () => {
    tone(440, 'triangle', 0.16, 0.1, 660);
    setTimeout(() => tone(880, 'sine', 0.18, 0.07), 60);
  },
  status: () => {
    tone(220, 'sawtooth', 0.18, 0.09, 165);
    setTimeout(() => tone(277, 'triangle', 0.2, 0.08), 70);
  },
  extraTurn: () => {
    [330, 440, 554, 659].forEach((f, i) => {
      setTimeout(() => tone(f, 'triangle', 0.18, 0.12, f * 1.03), i * 65);
    });
  },
  victory: () => {
    [392, 494, 587, 784].forEach((f, i) => {
      setTimeout(() => tone(f, 'triangle', 0.26, 0.13), i * 110);
    });
  },
  defeat: () => {
    [293, 261, 220, 174].forEach((f, i) => {
      setTimeout(() => tone(f, 'sawtooth', 0.3, 0.1), i * 140);
    });
  },
};
