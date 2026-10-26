// Illustrated model for the opening walk (used until a real video is added to public/intro/).
// Parts carry data-walk so the hero timeline can animate a walk cycle:
// legs swing around the hip, arms around the shoulder, the upper body bobs.
const NAVY = '#141A4A';
const FAR = '#0D1136';
const SLEEVE = '#252E73';
const HAIR = '#0A0D2A';
const PINK = '#D12F70';

const LEG = 'M112 250 L130 250 C129 330 128 380 127 420 Q126 470 124.5 548 L115.5 548 Q114 470 113 420 C112 380 111.5 330 112 250 Z';
const SHOE = 'M114 545 L126 545 L127.5 586 L124.5 586 L121.5 566 L104 586 Q96 590 98 583 Q107 571 114 545 Z';
const ARM = 'M113 106 Q122 101 132 106 L130 220 Q128.5 248 126.5 266 L116 266 Q114.5 248 114 220 Z';
const COAT = 'M100 102 C92 106 88 116 87 132 C86 150 88 172 92 205 L74 420 Q120 434 170 418 L141 205 C145 168 147 130 141 112 C137 104 129 100 120 100 Z';
const HEAD = 'M128 12 C110 9 98 20 97 36 L95.5 45 L88.5 55 Q90 57.5 95 58.5 L94 62 Q97.5 63.5 95 66.5 Q97 72 101 75 C106 79 114 80 120 78 L136 70 C146 62 148 44 144 32 C141 20 136 14 128 12 Z';
const NECK = 'M106 72 L124 72 Q126 88 129 103 L107 105 Q108 88 106 72 Z';

export const WALK_PIVOTS = { hip: '121 262', shoulder: '122 112' };

export function WalkerFigure() {
  return (
    <svg className="walker__svg" viewBox="0 0 240 600" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="walker-coat" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1F2766" /><stop offset=".55" stopColor={NAVY} /><stop offset="1" stopColor="#0F1440" />
        </linearGradient>
      </defs>
      <ellipse cx="120" cy="590" rx="58" ry="5" fill={NAVY} opacity=".12" />
      <g data-walk="leg-far" fill={FAR}><path d={LEG} /><path d={SHOE} /></g>
      <g data-walk="bob">
        <g data-walk="arm-back" fill={FAR}><path d={ARM} /><ellipse cx="121.3" cy="274" rx="6" ry="10" /></g>
      </g>
      <g data-walk="leg-near" fill={NAVY}>
        <path d={LEG} /><path d={SHOE} /><path d="M121.5 566 L124.5 586 L127.5 586 L126 566 Z" fill={PINK} />
      </g>
      <g data-walk="bob">
        <path d={COAT} fill="url(#walker-coat)" />
        <path d="M100 104 L109 150 L94 206" fill="none" stroke="#2B347A" strokeWidth="2" />
        <path d="M90 197 L143 197 L142.3 211 L91.6 211 Z" fill="#0B0F33" />
        <rect x="98" y="198" width="9" height="12" rx="2" fill="none" stroke={PINK} strokeWidth="2" />
        <path d={NECK} fill={NAVY} />
        <path d={HEAD} fill={NAVY} />
        <path d="M128 12 C114 10 103 18 100 30 C112 22 126 22 140 30 C142 40 143 52 139 64 L136 70 C146 62 148 44 144 32 C141 20 136 14 128 12 Z" fill={HAIR} />
        <ellipse cx="149" cy="50" rx="11" ry="12.5" fill={HAIR} />
        <g data-walk="arm-front">
          <path d={ARM} fill={SLEEVE} />
          <ellipse cx="121.3" cy="274" rx="6" ry="10" fill={NAVY} />
          <path d="M109 289 Q121 263 133 289" fill="none" stroke={PINK} strokeWidth="3.5" />
          <rect x="100" y="286" width="42" height="34" rx="6" fill={PINK} />
          <rect x="100" y="286" width="42" height="9" rx="4" fill="#B02560" />
        </g>
      </g>
    </svg>
  );
}
