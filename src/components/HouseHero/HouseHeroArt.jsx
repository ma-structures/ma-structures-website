// Hand-drawn SVG plates for the Home hero: distant ridge, near hills with palms,
// a modern two-storey house, and one leaf of an M.A Structures style gate.
// All of them are purely decorative (aria-hidden).

export function Ridge() {
  return (
    <svg viewBox="0 0 2400 520" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path
        fill="#C9D5E3"
        d="M0 300 C120 270 200 240 300 250 C400 260 450 200 560 190 C660 180 720 230 820 220 C940 208 1000 150 1120 140
           C1230 132 1290 196 1400 190 C1500 184 1560 150 1660 156 C1780 164 1840 210 1960 200 C2080 190 2160 160 2260 172
           C2330 180 2370 200 2400 205 L2400 520 L0 520 Z"
      />
      <path
        fill="#A7B8CC"
        d="M0 380 C140 350 240 330 360 340 C480 350 540 300 660 296 C780 292 860 340 980 336 C1100 332 1180 292 1300 290
           C1420 288 1480 330 1600 332 C1720 334 1800 296 1920 300 C2040 304 2120 340 2240 336 C2320 334 2370 320 2400 318
           L2400 520 L0 520 Z"
      />
    </svg>
  )
}

const FROND = "M0 0 Q38 -24 84 8 Q44 -8 0 5 Z"
function Palm({ x, y, s = 1, flip = false }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} fill="#0F1A19">
      <path d="M-6 0 C-9 -60 -11 -130 1 -190 L7 -190 C-1 -130 1 -60 5 0 Z" />
      <g transform="translate(4 -190)">
        {[-38, -8, 22].map((r) => <path key={r} d={FROND} transform={`rotate(${r})`} />)}
        {[-38, -8, 22].map((r) => <path key={"m" + r} d={FROND} transform={`scale(-1 1) rotate(${r})`} />)}
        <path d={FROND} transform="rotate(-78)" />
      </g>
    </g>
  )
}

export function Hills() {
  return (
    <svg viewBox="0 0 3200 720" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <path
        fill="#2E4846"
        d="M0 420 C220 330 420 300 640 352 C860 404 1020 290 1260 270 C1500 250 1640 360 1880 350
           C2120 340 2300 250 2560 262 C2800 274 3000 350 3200 330 L3200 720 L0 720 Z"
      />
      <path
        fill="#203533"
        d="M0 520 C260 460 520 470 760 500 C1000 530 1240 450 1520 456 C1800 462 2000 520 2280 506
           C2560 492 2860 440 3200 470 L3200 720 L0 720 Z"
      />
      <Palm x={420} y={520} s={1.05} />
      <Palm x={520} y={528} s={0.8} flip />
      <Palm x={980} y={512} s={0.95} flip />
      <Palm x={2160} y={512} s={1} />
      <Palm x={2260} y={520} s={0.78} flip />
      <Palm x={2760} y={486} s={0.92} />
      <path fill="#152321" d="M0 610 C600 586 1200 600 1600 596 C2000 592 2600 584 3200 604 L3200 720 L0 720 Z" />
    </svg>
  )
}

export function House() {
  const grooves = Array.from({ length: 8 }, (_, i) => 326 + i * 6)
  const slats = Array.from({ length: 7 }, (_, i) => 240 + i * 9)
  return (
    <svg viewBox="0 0 760 560" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="hhGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE7B3" />
          <stop offset="1" stopColor="#F0A456" />
        </linearGradient>
        <linearGradient id="hhGlowDim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F6D49A" />
          <stop offset="1" stopColor="#C9853F" />
        </linearGradient>
        <linearGradient id="hhWood" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8E5C37" />
          <stop offset="1" stopColor="#6A4125" />
        </linearGradient>
        <radialGradient id="hhSpot" cx="0.5" cy="0" r="1">
          <stop offset="0" stopColor="#FFE2A6" stopOpacity="0.85" />
          <stop offset="1" stopColor="#FFE2A6" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* rooftop stair headroom */}
      <rect x="430" y="100" width="120" height="48" fill="#E4DCCF" />
      <rect x="424" y="92" width="132" height="10" fill="#2F3236" />

      {/* left first-floor box with parapet */}
      <rect x="20" y="170" width="300" height="190" fill="#EEE8DE" />
      <rect x="10" y="158" width="320" height="14" fill="#2F3236" />
      <rect x="50" y="226" width="176" height="84" fill="url(#hhGlow)" />
      <rect x="50" y="226" width="176" height="84" fill="none" stroke="#1E2023" strokeWidth="4" />
      <rect x="108" y="226" width="3" height="84" fill="#1E2023" />
      <rect x="166" y="226" width="3" height="84" fill="#1E2023" />
      {slats.map((x) => <rect key={x} x={x} y="196" width="5" height="146" fill="#3A3D42" />)}
      <rect x="20" y="352" width="300" height="10" fill="#CFC7BA" />

      {/* car porch (ground floor, left) */}
      <rect x="50" y="362" width="240" height="176" fill="#2A2D31" />
      <ellipse cx="110" cy="372" rx="60" ry="70" fill="url(#hhSpot)" />
      <ellipse cx="230" cy="372" rx="60" ry="70" fill="url(#hhSpot)" />
      <rect x="196" y="420" width="52" height="118" fill="url(#hhWood)" />
      <rect x="240" y="470" width="3" height="16" fill="#E0B25A" />
      <rect x="40" y="360" width="16" height="178" fill="#ECE6DC" />
      <rect x="284" y="360" width="16" height="178" fill="#E2DBCF" />

      {/* wood feature wall */}
      <rect x="320" y="120" width="52" height="418" fill="url(#hhWood)" />
      {grooves.map((x) => <rect key={x} x={x} y="120" width="1.5" height="418" fill="rgba(0,0,0,.2)" />)}

      {/* right block, first floor with recessed balcony */}
      <rect x="372" y="170" width="358" height="194" fill="#EEE8DE" />
      <rect x="392" y="196" width="320" height="168" fill="#D8CFC1" />
      <rect x="410" y="214" width="190" height="150" fill="url(#hhGlow)" />
      <rect x="410" y="214" width="190" height="150" fill="none" stroke="#1E2023" strokeWidth="4" />
      <rect x="503" y="214" width="3" height="150" fill="#1E2023" />
      <rect x="622" y="232" width="74" height="96" fill="url(#hhGlowDim)" />
      <rect x="622" y="232" width="74" height="96" fill="none" stroke="#1E2023" strokeWidth="4" />

      {/* roof overhang with soffit lights */}
      <rect x="350" y="146" width="402" height="24" fill="#2F3236" />
      {[430, 540, 650].map((x) => <circle key={x} cx={x} cy="174" r="2.5" fill="#FFE7B3" />)}

      {/* floor slab and glass balcony railing */}
      <rect x="360" y="362" width="390" height="20" fill="#F4EFE7" />
      <rect x="360" y="380" width="390" height="4" fill="#BFB6A8" />
      <rect x="380" y="300" width="366" height="62" fill="rgba(196,222,236,.28)" stroke="rgba(255,255,255,.55)" strokeWidth="2" />
      <rect x="380" y="298" width="366" height="4" fill="#9AA4AD" />

      {/* right block, ground floor living with sliding glass */}
      <rect x="372" y="384" width="358" height="154" fill="#EEE8DE" />
      {[430, 520, 610, 690].map((x) => <ellipse key={x} cx={x} cy="388" rx="40" ry="46" fill="url(#hhSpot)" />)}
      <rect x="392" y="404" width="320" height="134" fill="url(#hhGlow)" />
      <rect x="392" y="404" width="320" height="134" fill="none" stroke="#1E2023" strokeWidth="5" />
      {[472, 552, 632].map((x) => <rect key={x} x={x} y="404" width="4" height="134" fill="#1E2023" />)}

      {/* planters */}
      <rect x="716" y="502" width="30" height="36" fill="#3A3D42" />
      <ellipse cx="731" cy="494" rx="20" ry="16" fill="#4E6B3D" />
      <ellipse cx="724" cy="482" rx="10" ry="12" fill="#5D7D48" />

      {/* plinth, flush with the bottom edge */}
      <rect x="0" y="536" width="760" height="24" fill="#CFC6B8" />
      <rect x="0" y="536" width="760" height="3" fill="#B3A998" />
    </svg>
  )
}

// One gate leaf plus its pillar, drawn as the LEFT half; `mirror` flips it for the right.
export function GateLeaf({ mirror = false }) {
  const grain = Array.from({ length: 18 }, (_, i) => 232 + i * 20)
  return (
    <svg viewBox="0 0 560 800" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`hhGateWood${mirror ? 'R' : 'L'}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7B4A2A" />
          <stop offset="1" stopColor="#5A3420" />
        </linearGradient>
      </defs>
      <g transform={mirror ? 'translate(560 0) scale(-1 1)' : undefined}>
        {/* pillar with lamp */}
        <rect x="0" y="0" width="64" height="800" fill="#ECE6DC" />
        <rect x="56" y="0" width="8" height="800" fill="#D2CABD" />
        <rect x="18" y="40" width="28" height="44" fill="#FFE3A8" />
        <rect x="14" y="36" width="36" height="6" fill="#2F3236" />
        {/* leaf: black frame, light top panel, wood centre, grey bottom (like the real gates) */}
        <rect x="64" y="40" width="496" height="760" fill="#17181A" />
        <rect x="86" y="62" width="452" height="150" fill="#E9E7E3" />
        <rect x="86" y="226" width="452" height="376" fill={`url(#hhGateWood${mirror ? 'R' : 'L'})`} />
        {grain.map((y) => <rect key={y} x="86" y={y} width="452" height="1.5" fill="rgba(0,0,0,.18)" />)}
        <rect x="86" y="616" width="452" height="162" fill="#A6AAAE" />
        {/* brass star handle on the meeting edge */}
        <g transform="translate(520 330)" fill="#C9A45A">
          <path d="M0 -16 L4 -4 L16 0 L4 4 L0 16 L-4 4 L-16 0 L-4 -4 Z" />
        </g>
        <rect x="548" y="40" width="12" height="760" fill="#0E0F10" />
      </g>
    </svg>
  )
}
