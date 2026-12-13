export const HERO_STAGE_HTML = `
  <!-- Cyan Arcane-Star Aura Ring -->
  <svg id="hero-aura" class="arcane-aura absolute w-[220px] h-[220px] sm:w-[270px] sm:h-[270px] bottom-[10%] pointer-events-none opacity-95" viewBox="0 0 300 300">
    <circle cx="150" cy="150" r="126" fill="none" stroke="#67e8f9" stroke-width="4" stroke-dasharray="14 8" opacity="0.85"/>
    <circle cx="150" cy="150" r="106" fill="none" stroke="#a5f3fc" stroke-width="2" opacity="0.7"/>
    <g fill="none" stroke="#e0f2fe" stroke-width="2.5">
      <polygon points="150,12 157,30 176,30 160,41 166,59 150,48 134,59 140,41 124,30 143,30"/>
      <polygon points="150,240 157,258 176,258 160,269 166,287 150,276 134,287 140,269 124,258 143,258"/>
      <polygon points="32,126 39,144 58,144 42,155 48,173 32,162 16,173 22,155 6,144 25,144"/>
      <polygon points="268,126 275,144 294,144 278,155 284,173 268,162 252,173 258,155 242,144 261,144"/>
    </g>
  </svg>

  <!-- Custom SVG: THE STRANGER -->
  <div id="hero-sprite-wrap" class="relative z-10 w-[170px] sm:w-[215px] max-h-[46vh] flex items-end justify-center">
    <svg viewBox="0 0 220 260" class="w-full h-auto drop-shadow-[0_10px_8px_rgba(0,0,0,0.6)]">
      <ellipse cx="95" cy="248" rx="58" ry="10" fill="rgba(26,17,11,0.45)"/>
      <g stroke="#1a110b" stroke-width="3.5" stroke-linejoin="round">
        <path d="M62 215 L52 244 L82 246 L84 218 Z" fill="#4a2b17"/>
        <path d="M108 215 L118 244 L148 244 L132 215 Z" fill="#4a2b17"/>
        <path d="M72 150 L58 220 L84 222 L96 168 L112 220 L136 218 L122 150 Z" fill="#2c4f73"/>
        <rect x="68" y="142" width="58" height="14" rx="3" fill="#5c341a"/>
        <rect x="90" y="141" width="14" height="16" rx="2" fill="#e6b44c"/>
        <path d="M65 82 L126 84 L142 146 L112 158 L84 152 L48 142 Z" fill="#3a6b48"/>
        <path d="M56 120 L135 124" stroke="#d9a34a" stroke-width="4"/>
        <path d="M52 132 L138 136" stroke="#c8432b" stroke-width="3"/>
        <path d="M116 96 L160 98 L158 114 L114 114 Z" fill="#d9c4a3"/>
        <circle cx="160" cy="105" r="8" fill="#e6b08a"/>
        <path d="M162 98 L200 94 L201 102 L176 105 L172 117 L161 114 Z" fill="#7c8794"/>
        <rect x="172" y="96" width="12" height="8" rx="1" fill="#4e5863"/>
        <circle cx="96" cy="64" r="19" fill="#e6b08a"/>
        <path d="M80 68 Q96 86 112 68 L110 78 Q96 88 82 78 Z" fill="#4a2e1b"/>
        <line x1="106" y1="73" x2="119" y2="75" stroke="#5c341a" stroke-width="3"/>
        <circle cx="120" cy="75" r="2" fill="#f97316" stroke="none"/>
        <rect x="98" y="59" width="4" height="3" fill="#1a110b" stroke="none"/>
        <rect x="106" y="59" width="4" height="3" fill="#1a110b" stroke="none"/>
        <ellipse cx="96" cy="49" rx="44" ry="9" fill="#5c361d"/>
        <path d="M68 48 L76 24 Q96 18 116 24 L124 48 Z" fill="#734526"/>
        <path d="M71 42 L121 42" stroke="#d9a34a" stroke-width="4"/>
      </g>
      <g id="hero-muzzle-flash" opacity="0">
        <polygon points="200,96 218,84 212,96 220,104 206,102 204,114 198,101" fill="#fef08a" stroke="#f97316" stroke-width="2"/>
      </g>
    </svg>
  </div>
`;
