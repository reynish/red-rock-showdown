import type { EnemySpriteType } from '../types';

interface OutlawPalette {
  coat: string;
  hat: string;
  scarf: string;
  skin: string;
}

const OUTLAW_PALETTES: Record<Exclude<EnemySpriteType, 'boss'>, OutlawPalette> = {
  drifter: { coat: '#a68966', hat: '#785f41', scarf: '#c28e5c', skin: '#e5b892' },
  rustler: { coat: '#5c5338', hat: '#423925', scarf: '#854d0e', skin: '#dca880' },
  brawler: { coat: '#374151', hat: '#1f2937', scarf: '#881337', skin: '#d69e76' },
  outlaw:  { coat: '#6b4730', hat: '#4d301d', scarf: '#b91c1c', skin: '#e2ad84' },
  rattler: { coat: '#3f6212', hat: '#365314', scarf: '#eab308', skin: '#d9a47c' },
  dynakid: { coat: '#991b1b', hat: '#5c2818', scarf: '#f97316', skin: '#e8b690' },
  hunter:  { coat: '#334155', hat: '#1e293b', scarf: '#0284c7', skin: '#dfb08a' },
  brute:   { coat: '#57534e', hat: '#44403c', scarf: '#9333ea', skin: '#d49a70' },
};

export function getEnemySVG(type: EnemySpriteType): string {
  if (type === 'boss') {
    return `
      <svg viewBox="0 0 220 250" class="w-full h-auto drop-shadow-[0_10px_8px_rgba(0,0,0,0.65)]">
        <ellipse cx="110" cy="238" rx="68" ry="11" fill="rgba(26,17,11,0.5)"/>
        <g stroke="#1a110b" stroke-width="3.5" stroke-linejoin="round">
          <path d="M72 162 L62 232 L92 234 L106 180 L122 234 L152 232 L142 162 Z" fill="#2d2420"/>
          <path d="M62 84 L158 84 L172 182 L138 176 L110 154 L82 176 L48 182 Z" fill="#6e4427"/>
          <path d="M76 88 L142 156" stroke="#c89643" stroke-width="10"/>
          <path d="M144 88 L78 156" stroke="#c89643" stroke-width="10"/>
          <polygon points="88,82 132,82 110,108" fill="#c82828"/>
          <path d="M64 108 L34 94 L22 72 L30 68 L44 88 L68 96 Z" fill="#94a3b8"/>
          <path d="M156 108 L186 94 L198 72 L190 68 L176 88 L152 96 Z" fill="#94a3b8"/>
          <circle cx="110" cy="64" r="20" fill="#d99b72"/>
          <path d="M94 72 Q110 64 126 72 Q118 82 110 75 Q102 82 94 72 Z" fill="#1a110b"/>
          <rect x="100" y="59" width="5" height="3" fill="#1a110b" stroke="none"/>
          <rect x="115" y="59" width="5" height="3" fill="#1a110b" stroke="none"/>
          <ellipse cx="110" cy="48" rx="64" ry="13" fill="#8a5a32"/>
          <path d="M76 46 L90 16 Q110 10 130 16 L144 46 Z" fill="#a67041"/>
          <path d="M78 40 L142 40" stroke="#c82828" stroke-width="5"/>
        </g>
      </svg>`;
  }

  const palette = OUTLAW_PALETTES[type] ?? OUTLAW_PALETTES.outlaw;
  return `
    <svg viewBox="0 0 180 230" class="w-full h-auto drop-shadow-[0_8px_6px_rgba(0,0,0,0.6)]">
      <ellipse cx="90" cy="218" rx="48" ry="9" fill="rgba(26,17,11,0.45)"/>
      <g stroke="#1a110b" stroke-width="3.5" stroke-linejoin="round">
        <path d="M62 148 L56 212 L80 214 L90 166 L100 214 L124 212 L118 148 Z" fill="#3a332d"/>
        <path d="M56 84 L124 84 L132 152 L48 152 Z" fill="${palette.coat}"/>
        <polygon points="72,84 108,84 90,108" fill="${palette.scarf}"/>
        <path d="M60 98 L24 102 L26 114 L62 114 Z" fill="${palette.coat}"/>
        <path d="M24 98 L4 94 L4 102 L22 106 L22 116 L30 114 Z" fill="#94a3b8"/>
        <circle cx="90" cy="64" r="18" fill="${palette.skin}"/>
        <rect x="78" y="60" width="4" height="3" fill="#1a110b" stroke="none"/>
        <rect x="88" y="60" width="4" height="3" fill="#1a110b" stroke="none"/>
        <ellipse cx="90" cy="49" rx="38" ry="8" fill="${palette.hat}"/>
        <path d="M68 48 L74 26 Q90 20 106 26 L112 48 Z" fill="${palette.hat}"/>
      </g>
    </svg>`;
}
