import type { TileType } from '../types';

export const TILE_SVG: Record<TileType, string> = {
  skull: `
    <svg viewBox="0 0 64 64" class="w-[88%] h-[88%] drop-shadow-[0_2px_2px_rgba(0,0,0,0.75)]">
      <rect x="4" y="4" width="56" height="56" rx="12" fill="#3b302a" stroke="#1a110b" stroke-width="3.5"/>
      <path d="M16 32 C16 17, 48 17, 48 32 C48 40, 44 43, 42 46 L42 52 L22 52 L22 46 C20 43, 16 40, 16 32 Z" fill="#f3e6cf" stroke="#1a110b" stroke-width="3"/>
      <circle cx="25" cy="32" r="5" fill="#1a110b"/>
      <circle cx="39" cy="32" r="5" fill="#1a110b"/>
      <path d="M32 37 L29 43 L35 43 Z" fill="#1a110b"/>
      <line x1="27" y1="47" x2="27" y2="52" stroke="#1a110b" stroke-width="2.5"/>
      <line x1="32" y1="47" x2="32" y2="52" stroke="#1a110b" stroke-width="2.5"/>
      <line x1="37" y1="47" x2="37" y2="52" stroke="#1a110b" stroke-width="2.5"/>
    </svg>`,
  dynamite: `
    <svg viewBox="0 0 64 64" class="w-[90%] h-[90%] drop-shadow-[0_2px_2px_rgba(0,0,0,0.75)]">
      <polygon points="32,4 58,23 48,58 16,58 6,23" fill="#dc2626" stroke="#1a110b" stroke-width="3.5" stroke-linejoin="round"/>
      <polygon points="32,10 51,25 44,52 20,52 13,25" fill="#ef4444" opacity="0.6"/>
      <g transform="rotate(-25 32 34)" stroke="#1a110b" stroke-width="2.2">
        <rect x="21" y="21" width="7" height="26" rx="2" fill="#991b1b"/>
        <rect x="28" y="19" width="8" height="28" rx="2" fill="#b91c1c"/>
        <rect x="36" y="21" width="7" height="26" rx="2" fill="#991b1b"/>
        <rect x="20" y="30" width="24" height="5" fill="#27272a"/>
      </g>
      <path d="M29 19 Q34 11 40 13" fill="none" stroke="#fef08a" stroke-width="2.5"/>
      <circle cx="41" cy="13" r="3.5" fill="#fde047"/>
    </svg>`,
  gold: `
    <svg viewBox="0 0 64 64" class="w-[90%] h-[90%] drop-shadow-[0_2px_2px_rgba(0,0,0,0.75)]">
      <polygon points="21,5 43,5 59,21 59,43 43,59 21,59 5,43 5,21" fill="#eab308" stroke="#1a110b" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="32" cy="32" r="19" fill="#facc15" stroke="#a16207" stroke-width="2.5"/>
      <path d="M32 20 C39 20, 43 26, 41 33 C39 39, 32 42, 26 39 C22 36, 22 29, 27 27 C31 25, 35 28, 34 32" fill="none" stroke="#92400e" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
  star: `
    <svg viewBox="0 0 64 64" class="w-[90%] h-[90%] drop-shadow-[0_2px_2px_rgba(0,0,0,0.75)]">
      <polygon points="32,4 56,18 56,46 32,60 8,46 8,18" fill="#9333ea" stroke="#1a110b" stroke-width="3.5" stroke-linejoin="round"/>
      <polygon points="32,10 50,21 50,43 32,54 14,43 14,21" fill="#a855f7" opacity="0.6"/>
      <polygon points="32,14 37,25 49,26 40,34 43,46 32,40 21,46 24,34 15,26 27,25" fill="#fde047" stroke="#1a110b" stroke-width="2.5" stroke-linejoin="round"/>
    </svg>`,
  tonic: `
    <svg viewBox="0 0 64 64" class="w-[88%] h-[88%] drop-shadow-[0_2px_2px_rgba(0,0,0,0.75)]">
      <rect x="6" y="6" width="52" height="52" rx="11" fill="#2563eb" stroke="#1a110b" stroke-width="3.5"/>
      <rect x="12" y="12" width="40" height="40" rx="7" fill="#3b82f6" opacity="0.65"/>
      <g transform="rotate(28 32 32)" stroke="#1a110b" stroke-width="2.5">
        <rect x="27" y="14" width="10" height="7" rx="2" fill="#d97706"/>
        <path d="M27 21 L22 30 L22 46 Q22 50 26 50 L38 50 Q42 50 42 46 L42 30 L37 21 Z" fill="#93c5fd"/>
        <path d="M24 36 L40 36 L40 46 Q40 48 38 48 L26 48 Q24 48 24 46 Z" fill="#f59e0b" stroke="none"/>
      </g>
    </svg>`,
  cactus: `
    <svg viewBox="0 0 64 64" class="w-[90%] h-[90%] drop-shadow-[0_2px_2px_rgba(0,0,0,0.75)]">
      <path d="M10 12 L54 12 L54 36 C54 48, 42 56, 32 60 C22 56, 10 48, 10 36 Z" fill="#16a34a" stroke="#1a110b" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M16 17 L48 17 L48 35 C48 44, 39 50, 32 54 C25 50, 16 44, 16 35 Z" fill="#22c55e" opacity="0.55"/>
      <g fill="#bbf7d0" stroke="#1a110b" stroke-width="2.4" stroke-linejoin="round">
        <rect x="28" y="18" width="8" height="30" rx="4"/>
        <path d="M28 33 L20 33 L20 24 C20 22 24 22 24 24 L24 29 L28 29 Z"/>
        <path d="M36 30 L44 30 L44 21 C44 19 40 19 40 21 L40 26 L36 26 Z"/>
      </g>
    </svg>`,
};
