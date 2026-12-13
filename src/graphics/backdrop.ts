export const BACKDROP_SVG = `
  <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" class="w-full h-full">
    <defs>
      <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#87b5c9"/>
        <stop offset="38%" stop-color="#e8c38c"/>
        <stop offset="72%" stop-color="#f2a65a"/>
        <stop offset="100%" stop-color="#d67a42"/>
      </linearGradient>
      <linearGradient id="groundGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#e5bc82"/>
        <stop offset="45%" stop-color="#d39e62"/>
        <stop offset="100%" stop-color="#a86d3b"/>
      </linearGradient>
      <linearGradient id="mesaGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#c96b3b"/>
        <stop offset="100%" stop-color="#8c4223"/>
      </linearGradient>
    </defs>

    <!-- Sunset Sky -->
    <rect width="1600" height="620" fill="url(#skyGrad)"/>

    <!-- Soft Desert Clouds -->
    <g fill="#fff2d6" opacity="0.55">
      <path d="M120 140 Q170 110 240 125 Q290 100 350 130 Q390 135 370 155 L110 155 Z"/>
      <path d="M1120 110 Q1190 80 1280 100 Q1350 78 1430 110 Q1470 118 1445 135 L1100 135 Z"/>
      <path d="M620 165 Q680 140 760 155 Q810 145 840 168 L600 168 Z"/>
    </g>

    <!-- Distant Canyon Mesas (Right & Center) -->
    <path d="M980 560 L1040 420 L1140 410 L1180 465 L1250 320 L1390 310 L1445 385 L1520 355 L1600 410 L1600 600 L950 600 Z" fill="url(#mesaGrad)" stroke="#5c2c16" stroke-width="3"/>
    <path d="M1250 320 L1320 320 L1305 460 L1215 470 Z" fill="#a84f29" opacity="0.55"/>
    <path d="M1445 385 L1520 355 L1560 540 L1430 550 Z" fill="#7d361a" opacity="0.45"/>

    <!-- Dusty Ground -->
    <rect y="565" width="1600" height="335" fill="url(#groundGrad)"/>
    <path d="M0 565 L1600 565" stroke="#8a5229" stroke-width="4"/>

    <!-- Ground Dust Lines -->
    <g stroke="#b07440" stroke-width="3" stroke-linecap="round" opacity="0.5">
      <line x1="90" y1="680" x2="290" y2="680"/>
      <line x1="1200" y1="710" x2="1490" y2="710"/>
      <line x1="480" y1="780" x2="720" y2="780"/>
    </g>

    <!-- Left Wooden Frontier Saloon -->
    <g stroke="#2a160c" stroke-width="3.5" stroke-linejoin="round">
      <rect x="-10" y="250" width="320" height="360" fill="#8f5b34"/>
      <polygon points="-10,250 40,185 270,185 310,250" fill="#7a4a27"/>
      <g stroke="#4d2c15" stroke-width="2" opacity="0.65">
        <line x1="45" y1="250" x2="45" y2="610"/>
        <line x1="95" y1="250" x2="95" y2="610"/>
        <line x1="145" y1="250" x2="145" y2="610"/>
        <line x1="195" y1="250" x2="195" y2="610"/>
        <line x1="245" y1="250" x2="245" y2="610"/>
      </g>
      <polygon points="-10,415 355,455 355,478 -10,445" fill="#633a1e"/>
      <rect x="20" y="445" width="16" height="170" fill="#5c351a"/>
      <rect x="175" y="458" width="16" height="157" fill="#5c351a"/>
      <rect x="320" y="472" width="16" height="143" fill="#5c351a"/>
      <rect x="40" y="285" width="65" height="90" fill="#3a2315"/>
      <rect x="48" y="293" width="49" height="74" fill="#d99b4e" opacity="0.45"/>
      <line x1="72" y1="285" x2="72" y2="375" stroke="#2a160c" stroke-width="3"/>
      <line x1="40" y1="330" x2="105" y2="330" stroke="#2a160c" stroke-width="3"/>

      <rect x="175" y="285" width="65" height="90" fill="#3a2315"/>
      <rect x="183" y="293" width="49" height="74" fill="#d99b4e" opacity="0.45"/>
      <line x1="207" y1="285" x2="207" y2="375" stroke="#2a160c" stroke-width="3"/>
      <line x1="175" y1="330" x2="240" y2="330" stroke="#2a160c" stroke-width="3"/>

      <rect x="70" y="485" width="85" height="125" fill="#2d180c"/>
      <rect x="75" y="510" width="36" height="78" rx="4" fill="#a86a3a"/>
      <rect x="114" y="510" width="36" height="78" rx="4" fill="#a86a3a"/>
    </g>

    <!-- Right Wooden Outpost Shack -->
    <g stroke="#2a160c" stroke-width="3" stroke-linejoin="round" opacity="0.9">
      <rect x="1420" y="420" width="190" height="175" fill="#82522e"/>
      <polygon points="1400,425 1610,400 1610,425 1400,445" fill="#5c361a"/>
      <rect x="1465" y="470" width="55" height="65" fill="#3a2214"/>
    </g>
  </svg>

  <!-- Drifting Tumbleweed -->
  <svg class="tumbleweed absolute bottom-[18%] left-0 w-12 h-12 opacity-75" viewBox="0 0 64 64" fill="none" stroke="#6e4422" stroke-width="2.5">
    <circle cx="32" cy="32" r="24"/>
    <path d="M12 24 Q32 8 52 26 M10 38 Q32 56 54 36 M22 10 Q40 32 20 54 M42 10 Q24 32 44 54"/>
  </svg>
`;
