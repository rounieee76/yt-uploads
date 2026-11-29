// Lived It kit: Poland 1901-1948 (Witold Pilecki). Snowy Karelian town, cavalry field, manor at Sukurcze,
// Warsaw tenements and ruins, the camp (fence, watchtower, blocks, gate without signs), barracks, camp bakery,
// night forest, Italy, prison cell, candles. Own drawings, same flat thick-outline style as bgs.mjs.
import { INK, shade } from './chars.mjs';
import { sky } from './bgs.mjs';
const OL = (w = 5) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const R = (seed) => { let x = seed * 9301 + 49297; return () => ((x = (x * 9301 + 49297) % 233280) / 233280); };
const G = (x, y, s, inner, flip = false, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})">${inner}</g>`;
const ground = (hz, c, lines = '#00000018') => `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="${c}"/>` + Array.from({ length: 6 }, (_, i) => `<path d="M0 ${hz + 18 + i * i * 10} H1920" stroke="${lines}" stroke-width="3"/>`).join('');

// ---------- small pieces ----------
const pine = (x, y, s = 1, c = '#2E4A3A', snow = false) => G(x, y, s, `<rect x="-10" y="-40" width="20" height="40" fill="#4A3424" ${OL(3)}/>` +
  [0, 1, 2].map(i => `<path d="M${-90 + i * 18} ${-40 - i * 70} L0 ${-170 - i * 70} L${90 - i * 18} ${-40 - i * 70}Z" fill="${c}" ${OL(4)}/>` + (snow ? `<path d="M${-50 + i * 10} ${-90 - i * 70} L0 ${-170 - i * 70} L${50 - i * 10} ${-90 - i * 70} Q0 ${-110 - i * 70} ${-50 + i * 10} ${-90 - i * 70}Z" fill="#F2F4F6"/>` : '')).join(''));
const birch = (x, y, s = 1) => G(x, y, s, `<rect x="-12" y="-420" width="24" height="420" fill="#EDE8DE" ${OL(3)}/>` + [60, 140, 230, 320].map(h => `<path d="M-12 ${-h} h14" stroke="${INK}" stroke-width="5"/>`).join('') +
  `<ellipse cx="0" cy="-440" rx="120" ry="110" fill="#6A8A4A" ${OL(4)}/><ellipse cx="-50" cy="-400" rx="70" ry="60" fill="#5A7A3E"/>`);
const logHouse = (x, y, s = 1, lit = false, snow = true) => G(x, y, s, `<rect x="-170" y="-200" width="340" height="200" fill="#7A5434" ${OL()}/>` +
  Array.from({ length: 6 }, (_, i) => `<path d="M-170 ${-30 - i * 32} H170" stroke="#5A3A22" stroke-width="5"/>`).join('') +
  `<path d="M-200 -195 L0 -330 L200 -195Z" fill="${snow ? '#F2F4F6' : '#5A3A2A'}" ${OL()}/><rect x="-60" y="-150" width="70" height="70" fill="${lit ? '#FFD27A' : '#3A4A5A'}" ${OL(4)}/><path d="M-25 -150 V-80 M-60 -115 H10" stroke="${INK}" stroke-width="4"/>` +
  `<rect x="60" y="-120" width="60" height="120" fill="#4A3020" ${OL(4)}/>`);
const church = (x, y, s = 1) => G(x, y, s, `<rect x="-120" y="-300" width="240" height="300" fill="#E8E2D6" ${OL()}/><rect x="-50" y="-460" width="100" height="160" fill="#E8E2D6" ${OL()}/>` +
  `<path d="M-60 -460 Q-70 -540 0 -580 Q70 -540 60 -460Z" fill="#3A6A8A" ${OL()}/><path d="M0 -580 V-640 M-20 -620 H20" stroke="${INK}" stroke-width="7"/>` +
  `<rect x="-30" y="-120" width="60" height="120" rx="30" fill="#5A3A2A" ${OL(4)}/><rect x="-20" y="-420" width="40" height="60" rx="20" fill="#3A4A5A" ${OL(3)}/>`);
const post = (x, top, bot) => `<path d="M${x} ${bot} V${top} q0 -40 -40 -60" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M${x} ${bot} V${top} q0 -40 -40 -60" fill="none" stroke="#A8A49A" stroke-width="12" stroke-linecap="round"/><circle cx="${x - 30}" cy="${top - 50}" r="9" fill="#F4E9B0" ${OL(3)}/>`;
const wire = (x0, x1, top, bot, n = 7) => Array.from({ length: n }, (_, i) => { const y = top + (bot - top) * i / (n - 1); return `<path d="M${x0} ${y} Q${(x0 + x1) / 2} ${y + 14} ${x1} ${y}" fill="none" stroke="#2A2A2E" stroke-width="3"/>` + Array.from({ length: Math.floor((x1 - x0) / 46) }, (_, k) => `<path d="M${x0 + 20 + k * 46 - 6} ${y - 6} l12 12 M${x0 + 20 + k * 46 + 6} ${y - 6} l-12 12" stroke="#2A2A2E" stroke-width="3"/>`).join(''); }).join('');
export function fence(hz, o = {}) { // double barbed-wire fence along the horizon, concrete posts with curved tops and lamps
  const top = hz - (o.h ?? 330); let s = '';
  for (let x = -40; x < 2000; x += 260) s += post(x, top, hz + 10);
  s += wire(-40, 1960, top + 10, hz - 10, 9);
  return s;
}
export function tower(x, y, s = 1, light = false) { // wooden guard tower
  return G(x, y, s, `<path d="M-90 0 L-60 -420 M90 0 L60 -420 M-80 -140 L70 -300 M80 -140 L-70 -300" stroke="${INK}" stroke-width="16"/><path d="M-90 0 L-60 -420 M90 0 L60 -420" stroke="#6A4A2E" stroke-width="9"/>` +
    `<rect x="-110" y="-540" width="220" height="130" fill="#7A5634" ${OL()}/><rect x="-90" y="-525" width="180" height="60" fill="${light ? '#2A2A30' : '#1E1E22'}" ${OL(3)}/><path d="M-140 -540 L0 -620 L140 -540Z" fill="#4A3A2E" ${OL()}/>` +
    (light ? `<path d="M80 -500 L620 -40 L240 -10Z" fill="#FFF6C8" opacity=".22"/><circle cx="80" cy="-500" r="20" fill="#FFF6C8" ${OL(3)}/>` : ''));
}
const block = (x, y, w = 520, h = 300, c = '#9A4A34') => `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${c}" ${OL()}/>` +
  Array.from({ length: Math.floor(h / 24) }, (_, i) => `<path d="M${x} ${y - h + 24 * (i + 1)} H${x + w}" stroke="${shade(c, -0.18)}" stroke-width="2"/>`).join('') +
  Array.from({ length: Math.floor(w / 110) }, (_, k) => [0, 1].map(r => `<rect x="${x + 30 + k * 110}" y="${y - h + 40 + r * 130}" width="60" height="80" fill="#2A2E36" ${OL(3)}/><path d="M${x + 60 + k * 110} ${y - h + 40 + r * 130} v80" stroke="#6A6A70" stroke-width="3"/>`).join('')).join('') +
  `<path d="M${x - 16} ${y - h} L${x + w / 2} ${y - h - 70} L${x + w + 16} ${y - h}Z" fill="#5A3A30" ${OL()}/>`;

// ---------- props ----------
export const Z = {
  pine, birch, logHouse, church, tower,
  horse: (x, y, s = 1, c = '#6A4A2A', flip = false, rider = '') => G(x, y, s, `<path d="M-170 -230 Q-200 -330 -100 -340 L120 -340 Q200 -340 220 -300 L320 -400 Q350 -420 360 -390 L370 -330 Q360 -300 330 -300 L250 -230 Q230 -200 180 -200 L-120 -200Z" fill="${c}" ${OL()}/>` +
    [[-140, 0], [-90, 1], [130, 0], [180, 1]].map(([lx, k]) => `<path d="M${lx} -220 L${lx + (k ? 10 : -10)} -20" stroke="${INK}" stroke-width="28" stroke-linecap="round"/><path d="M${lx} -220 L${lx + (k ? 10 : -10)} -20" stroke="${c}" stroke-width="18" stroke-linecap="round"/><rect x="${lx - 16 + (k ? 10 : -10)}" y="-26" width="32" height="20" fill="${INK}"/>`).join('') +
    `<path d="M-170 -300 Q-260 -260 -230 -140" fill="none" stroke="${INK}" stroke-width="26" stroke-linecap="round"/><path d="M-170 -300 Q-260 -260 -230 -140" fill="none" stroke="${shade(c, -0.35)}" stroke-width="16" stroke-linecap="round"/>` +
    `<path d="M220 -330 Q260 -380 300 -400" stroke="${shade(c, -0.35)}" stroke-width="22"/><circle cx="340" cy="-372" r="6" fill="${INK}"/>` + rider, flip),
  lance: (x, y, s = 1, rot = -70) => G(x, y, s, `<rect x="-6" y="-700" width="12" height="700" fill="#8A6A44" ${OL(3)}/><path d="M-14 -700 L0 -780 L14 -700Z" fill="#C9C4BC" ${OL(3)}/><path d="M6 -690 L70 -670 L6 -640 L70 -620 L6 -600Z" fill="#F3EEE2" ${OL(3)}/><path d="M6 -645 L70 -645 L70 -620 L6 -600Z" fill="#C9302A"/>`, false, rot),
  tank: (x, y, s = 1, flip = false) => G(x, y, s, `<path d="M-300 -40 L-260 -140 L260 -140 L300 -40Z" fill="#5A5E52" ${OL()}/><rect x="-170" y="-230" width="260" height="100" rx="14" fill="#646858" ${OL()}/><rect x="80" y="-200" width="280" height="22" fill="#4A4E44" ${OL(4)}/>` +
    `<rect x="-310" y="-50" width="620" height="70" rx="35" fill="#2E2E2A" ${OL()}/>` + Array.from({ length: 7 }, (_, i) => `<circle cx="${-260 + i * 86}" cy="-15" r="24" fill="#4A4A44" ${OL(3)}/>`).join(''), flip),
  map: (x, y, s = 1) => G(x, y, s, `<rect x="-420" y="-280" width="840" height="560" fill="#EDE4CC" ${OL()}/>` +
    `<path d="M-400 -260 H-60 L-40 100 L-400 120Z" fill="#9AA8C8" ${OL(4)}/><text x="-230" y="-120" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="40" fill="${INK}">GERMANY</text>` +
    `<path d="M-60 -260 H400 V160 L80 150 L-40 100Z" fill="#C8A09A" ${OL(4)}/><text x="200" y="-120" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="40" fill="${INK}">RUSSIA</text>` +
    `<path d="M-400 120 L-40 100 L80 150 L400 160 V260 H-400Z" fill="#C8C49A" ${OL(4)}/><text x="0" y="225" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="40" fill="${INK}">AUSTRIA</text>` +
    `<path d="M-160 -60 Q-60 -140 60 -60 Q120 40 0 80 Q-140 90 -160 -60Z" fill="none" stroke="#C9302A" stroke-width="7" stroke-dasharray="18 12"/><text x="-40" y="20" text-anchor="middle" font-family="Playfair" font-style="italic" font-weight="900" font-size="44" fill="#C9302A">Poland?</text>`),
  medal: (x, y, s = 1) => G(x, y, s, `<rect x="-30" y="-200" width="60" height="110" fill="#C9302A" ${OL(4)}/><rect x="-10" y="-200" width="20" height="110" fill="#F3EEE2"/>` +
    `<path d="M-30 -90 L30 -90 L24 -40 L90 -46 L90 46 L24 40 L30 100 L-30 100 L-24 40 L-90 46 L-90 -46 L-24 -40Z" fill="#B8B4AA" ${OL()}/><circle cx="0" cy="0" r="30" fill="#8A8678" ${OL(4)}/>`),
  easel: (x, y, s = 1) => G(x, y, s, `<path d="M-120 0 L-40 -520 M120 0 L40 -520 M0 0 L0 -480" stroke="${INK}" stroke-width="16"/><path d="M-120 0 L-40 -520 M120 0 L40 -520" stroke="#8A6A44" stroke-width="8"/>` +
    `<rect x="-180" y="-500" width="360" height="280" fill="#F3EEE2" ${OL()}/><rect x="-160" y="-480" width="320" height="140" fill="#9FC8E8"/><path d="M-160 -340 Q-60 -400 40 -350 Q120 -390 160 -360 V-240 H-160Z" fill="#7AA25A"/><rect x="-40" y="-380" width="80" height="50" fill="#F3EEE2" ${OL(3)}/><path d="M-50 -380 L0 -410 L50 -380Z" fill="#B8584A" ${OL(3)}/>` +
    `<rect x="-200" y="-230" width="400" height="20" fill="#8A6A44" ${OL(4)}/>`),
  idCard: (x, y, s = 1, name = 'TOMASZ SERAFIŃSKI', rot = -5) => G(x, y, s, `<rect x="-300" y="-190" width="600" height="380" rx="14" fill="#D8CDB0" ${OL()}/><rect x="-270" y="-150" width="170" height="220" fill="#9A9484" ${OL(4)}/><circle cx="-185" cy="-70" r="50" fill="#C8B49A" ${OL(3)}/><path d="M-260 70 Q-185 -20 -110 70Z" fill="#5A5448" ${OL(3)}/>` +
    `<text x="80" y="-110" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="38" fill="${INK}">KENNKARTE</text><path d="M-60 -80 H260" stroke="${INK}" stroke-width="3"/>` +
    `<text x="80" y="-10" text-anchor="middle" font-family="Playfair" font-weight="900" font-size="34" fill="#5A1E16">${name}</text>` + [40, 80, 120].map(h => `<path d="M-60 ${h} H${200 - h} " stroke="#8A7A64" stroke-width="5"/>`).join('') +
    `<circle cx="200" cy="120" r="44" fill="none" stroke="#5A2A6A" stroke-width="5" opacity=".7"/>`, false, rot),
  report: (x, y, s = 1, rot = 4, title = 'REPORT') => G(x, y, s, [2, 1, 0].map(i => `<rect x="${-220 + i * 14}" y="${-290 - i * 10}" width="440" height="580" fill="${i ? '#E2D8BE' : '#F3EEDC'}" ${OL()}/>`).join('') +
    `<text x="0" y="-200" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="54" fill="${INK}">${title}</text>` + Array.from({ length: 12 }, (_, i) => `<path d="M-180 ${-130 + i * 34} H${150 - (i % 4) * 30}" stroke="#5A4A3A" stroke-width="5"/>`).join('') +
    `<path d="M60 220 q30 -30 60 0 t60 0" fill="none" stroke="${INK}" stroke-width="4"/>`, false, rot),
  number: (x, y, s = 1, n = '4859') => G(x, y, s, `<rect x="-360" y="-160" width="720" height="320" fill="#F3EEE2" ${OL(8)}/><text x="0" y="80" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="240" fill="${INK}">${n}</text>`),
  key: (x, y, s = 1, rot = -20) => G(x, y, s, `<circle cx="-110" cy="0" r="56" fill="#C9A24A" ${OL()}/><circle cx="-110" cy="0" r="24" fill="#1E1E22"/><rect x="-60" y="-16" width="230" height="32" fill="#C9A24A" ${OL()}/><path d="M120 16 V60 H150 V16 M80 16 V48 H100 V16" fill="#C9A24A" ${OL(4)}/>`, false, rot),
  phonePole: (x, y, s = 1, cut = false) => G(x, y, s, `<rect x="-14" y="-620" width="28" height="620" fill="#6A4A2E" ${OL(4)}/><rect x="-90" y="-580" width="180" height="20" fill="#6A4A2E" ${OL(3)}/>` +
    (cut ? `<path d="M80 -575 Q200 -540 260 -480" fill="none" stroke="${INK}" stroke-width="5"/><path d="M-80 -575 Q-200 -560 -300 -560" fill="none" stroke="${INK}" stroke-width="5"/><path d="M250 -490 l20 -30 l10 26 l26 -12" fill="#FFE27A" ${OL(2)}/>` : `<path d="M80 -575 Q400 -540 800 -575 M-80 -575 Q-400 -540 -800 -575" fill="none" stroke="${INK}" stroke-width="5"/>`)),
  candle: (x, y, s = 1) => G(x, y, s, `<rect x="-30" y="-120" width="60" height="120" fill="#C9302A" ${OL(4)}/><rect x="-30" y="-120" width="60" height="30" fill="#F3EEE2" opacity=".85"/><path d="M0 -125 Q-18 -160 0 -200 Q18 -160 0 -125Z" fill="#FFD27A" ${OL(3)}/><circle cx="0" cy="-150" r="70" fill="#FFD27A" opacity=".18"/>`),
  bread: (x, y, s = 1) => G(x, y, s, `<path d="M-60 0 Q-66 -48 0 -54 Q66 -48 60 0Z" fill="#B87436" ${OL(4)}/><path d="M-26 -42 l12 22 M4 -48 l12 24 M32 -40 l10 20" stroke="${shade('#B87436', -0.3)}" stroke-width="5"/>`),
  bowl: (x, y, s = 1) => G(x, y, s, `<path d="M-70 -30 Q-70 30 0 34 Q70 30 70 -30Z" fill="#7A7E86" ${OL(4)}/><ellipse cx="0" cy="-30" rx="70" ry="16" fill="#9A8A64" ${OL(3)}/>`),
  rifle: () => `<g transform="rotate(-35)"><rect x="-20" y="-10" width="260" height="16" fill="#5A3A22" stroke="${INK}" stroke-width="4"/><rect x="100" y="-14" width="200" height="10" fill="#3A3A3E" stroke="${INK}" stroke-width="3"/></g>`,
  flag: (x, y, s = 1, wave = 0) => G(x, y, s, `<rect x="-8" y="-600" width="16" height="600" fill="#6A4A2E" ${OL(3)}/><path d="M8 -590 Q120 ${-610 + wave} 260 -590 V-470 Q120 ${-490 + wave} 8 -470Z" fill="#F3EEE2" ${OL(4)}/><path d="M8 -530 Q120 ${-550 + wave} 260 -530 V-470 Q120 ${-490 + wave} 8 -470Z" fill="#C9302A"/>`),
};

// ---------- places ----------
export function olonets(o = {}) { // snowy Karelian town by a frozen lake, onion-dome church, log houses
  const hz = o.horizon ?? 780, mode = o.mode || 'snow';
  let s = sky(mode, {});
  s += `<path d="M0 ${hz - 160} Q400 ${hz - 260} 800 ${hz - 190} Q1300 ${hz - 120} 1920 ${hz - 220} V${hz} H0Z" fill="#3A5A4E" ${OL(4)}/>`;
  for (let i = 0; i < 18; i++) s += pine(30 + i * 110, hz - 150 + (i % 3) * 14, 0.45 + (i % 2) * 0.1, '#2E4A3A', true);
  s += church(1450, hz - 30, 0.9);
  s += logHouse(420, hz + 10, 1.0, mode === 'night') + logHouse(860, hz - 20, 0.75, true) + logHouse(1180, hz + 30, 0.85);
  s += ground(hz, '#EEF1F4', '#C9D2DC');
  return s;
}
export function field(o = {}) { // open plain, smoke on the horizon (1920 / 1939)
  const hz = o.horizon ?? 700, mode = o.mode || 'day';
  let s = sky(mode, {});
  s += `<path d="M0 ${hz - 80} Q500 ${hz - 160} 1000 ${hz - 90} Q1500 ${hz - 30} 1920 ${hz - 110} V${hz} H0Z" fill="#7A8A5A" ${OL(4)}/>`;
  for (let i = 0; i < 6; i++) s += `<g opacity=".55"><circle cx="${200 + i * 320}" cy="${hz - 120 - (i % 2) * 40}" r="${60 + (i % 3) * 20}" fill="#B8B0A4"/><circle cx="${250 + i * 320}" cy="${hz - 170 - (i % 2) * 40}" r="${50 + (i % 2) * 20}" fill="#C9C2B8"/></g>`;
  if (o.tanks) s += Z.tank(1500, hz + 10, 0.55, true) + Z.tank(1200, hz - 10, 0.4, true);
  s += ground(hz, mode === 'dusk' ? '#6A6A3A' : '#8A9A5A');
  return s;
}
export function manor(o = {}) { // white manor with a columned porch, fields and birches (Sukurcze)
  const hz = o.horizon ?? 760, mode = o.mode || 'day';
  let s = sky(mode, {});
  s += `<path d="M0 ${hz - 120} Q600 ${hz - 200} 1200 ${hz - 130} Q1600 ${hz - 90} 1920 ${hz - 150} V${hz} H0Z" fill="#8AAA5A" ${OL(4)}/>`;
  s += birch(220, hz + 20, 0.9) + birch(1780, hz + 40, 1.0) + birch(1620, hz + 10, 0.7);
  const x = 960, w = 900, y = hz + 30;
  s += `<rect x="${x - w / 2}" y="${y - 330}" width="${w}" height="330" fill="#F2EEE4" ${OL()}/><path d="M${x - w / 2 - 30} ${y - 325} L${x} ${y - 470} L${x + w / 2 + 30} ${y - 325}Z" fill="#B8584A" ${OL()}/>`;
  for (let k = 0; k < 6; k++) { const wx = x - w / 2 + 50 + k * 150; if (k === 2 || k === 3) continue; s += `<rect x="${wx}" y="${y - 260}" width="80" height="140" fill="${mode === 'night' ? '#FFD27A' : '#6A8AA8'}" ${OL(4)}/><path d="M${wx + 40} ${y - 260} v140 M${wx} ${y - 190} h80" stroke="${INK}" stroke-width="4"/>`; }
  s += `<path d="M${x - 180} ${y - 330} L${x} ${y - 420} L${x + 180} ${y - 330}Z" fill="#F2EEE4" ${OL()}/>` + [-150, -50, 50, 150].map(cx => `<rect x="${x + cx - 16}" y="${y - 330}" width="32" height="330" fill="#FBF8F0" ${OL(4)}/>`).join('') + `<rect x="${x - 50}" y="${y - 170}" width="100" height="170" fill="#6A4A2E" ${OL(4)}/>`;
  s += ground(hz, '#7A9A4A', '#00000014');
  s += Array.from({ length: 9 }, (_, i) => `<circle cx="${120 + i * 210}" cy="${hz + 90 + (i % 2) * 20}" r="${12}" fill="#E8C24A" ${OL(3)}/>`).join('');
  return s;
}
export function warsaw(o = {}) { // tenement street; o.ruins for 1944, o.mode
  const hz = o.horizon ?? 800, mode = o.mode || 'day', r = R(o.seed || 5);
  let s = sky(mode, {});
  const cols = ['#C9B48A', '#B8A07A', '#D8C8A4', '#A89070', '#C4A882'];
  for (let i = 0; i < 6; i++) {
    const x = -60 + i * 340, h = 560 + (i % 3) * 60, c = cols[i % 5];
    const top = hz - h;
    let face = `<rect x="${x}" y="${top}" width="330" height="${h}" fill="${o.ruins ? shade(c, -0.25) : c}" ${OL()}/>`;
    for (let rr = 0; rr < 5; rr++) for (let k = 0; k < 3; k++) { const wx = x + 40 + k * 95, wy = top + 50 + rr * 105; if (wy > hz - 120) continue; const dark = o.ruins ? r() < 0.7 : mode === 'night' ? r() < 0.4 : false; face += `<rect x="${wx}" y="${wy}" width="58" height="76" fill="${dark ? '#1E1A18' : mode === 'night' ? '#FFD27A' : '#5A6A7A'}" ${OL(3)}/>`; }
    if (o.ruins) { const cut = top + 80 + r() * 200; face = `<g>${face}</g><path d="M${x - 5} ${top - 5} H${x + 335} V${cut + r() * 60} L${x + 250} ${cut - 30} L${x + 180} ${cut + 70} L${x + 90} ${cut} L${x - 5} ${cut + 50}Z" fill="${mode === 'night' ? '#14101A' : '#8A7A6A'}"/>`; }
    s += face + `<rect x="${x + 130}" y="${hz - 130}" width="70" height="130" fill="#4A3424" ${OL(4)}/>`;
  }
  if (o.ruins) s += Array.from({ length: 5 }, (_, i) => `<g opacity=".6"><circle cx="${200 + i * 380}" cy="${hz - 650 + (i % 2) * 80}" r="110" fill="#5A5452"/><circle cx="${260 + i * 380}" cy="${hz - 720 + (i % 2) * 80}" r="80" fill="#6A6460"/></g>`).join('') +
    `<path d="M300 ${hz + 60} L520 ${hz - 40} L760 ${hz + 20} L980 ${hz - 50} L1220 ${hz + 40} L1300 ${hz + 120} H260Z" fill="#7A6A5A" ${OL()}/>`;
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="#8A8278"/>` + Array.from({ length: 6 }, (_, i) => `<path d="M0 ${hz + 20 + i * i * 9} H1920" stroke="#6A6258" stroke-width="3"/>`).join('');
  return s;
}
export function camp(o = {}) { // brick blocks behind a double barbed-wire fence, a watchtower (no signs, no symbols)
  const hz = o.horizon ?? 760, mode = o.mode || 'storm';
  let s = sky(mode, {});
  s += block(-80, hz - 60, 560, 320) + block(560, hz - 70, 620, 340) + block(1260, hz - 60, 560, 320);
  s += tower(o.towerX ?? 1700, hz + 20, 0.9, mode === 'night');
  s += fence(hz + 40, { h: 380 });
  s += `<rect y="${hz + 40}" width="1920" height="${1040 - hz}" fill="#6A5E50"/>` + Array.from({ length: 9 }, (_, i) => `<ellipse cx="${100 + i * 220}" cy="${hz + 120 + (i % 3) * 70}" rx="${80 + (i % 2) * 40}" ry="14" fill="#4E463C"/>`).join('');
  return s;
}
export function gate(o = {}) { // the gate: iron double gate in the fence, sentry box, lamp (no lettering)
  const hz = o.horizon ?? 780, mode = o.mode || 'night';
  let s = sky(mode, {});
  s += block(-120, hz - 80, 520, 300, '#8A4432') + block(1500, hz - 80, 540, 300, '#8A4432');
  s += fence(hz, { h: 360 });
  s += `<path d="M640 ${hz} V${hz - 420} Q960 ${hz - 560} 1280 ${hz - 420} V${hz}" fill="none" stroke="${INK}" stroke-width="30"/><path d="M640 ${hz} V${hz - 420} Q960 ${hz - 560} 1280 ${hz - 420} V${hz}" fill="none" stroke="#3A3A3E" stroke-width="18"/>`;
  s += Array.from({ length: 16 }, (_, i) => `<path d="M${670 + i * 38} ${hz} V${hz - 400}" stroke="#2A2A2E" stroke-width="8"/>`).join('') + `<path d="M660 ${hz - 200} H1260 M660 ${hz - 380} H1260" stroke="#2A2A2E" stroke-width="10"/>`;
  s += `<rect x="1320" y="${hz - 260}" width="150" height="260" fill="#6A6E66" ${OL()}/><path d="M1300 ${hz - 260} L1395 ${hz - 330} L1490 ${hz - 260}Z" fill="#4A4E46" ${OL()}/>`;
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="#5A5248"/>`;
  return s;
}
export function barracks(o = {}) { // inside a block: three-tier wooden bunks, one small window
  const hz = o.horizon ?? 820;
  let s = `<rect width="1920" height="${hz}" fill="#6A5A4A"/>` + Array.from({ length: 30 }, (_, i) => `<path d="M${i * 66} 0 V${hz}" stroke="#5A4A3C" stroke-width="3"/>`).join('');
  s += `<rect x="860" y="120" width="200" height="160" fill="${o.mode === 'night' ? '#2A3A5A' : '#9FB0C0'}" ${OL()}/><path d="M960 120 V280 M860 200 H1060" stroke="${INK}" stroke-width="6"/>`;
  for (const bx of [-60, 1300]) for (let t = 0; t < 3; t++) { const y = hz - 40 - t * 230; s += `<rect x="${bx}" y="${y - 30}" width="680" height="34" fill="#8A6A44" ${OL()}/><path d="M${bx} ${y - 30} q340 -40 680 0" fill="#9A8A6A" ${OL(3)}/>`; }
  for (const bx of [-50, 600, 1310, 1960]) s += `<rect x="${bx}" y="${hz - 760}" width="28" height="760" fill="#7A5A3A" ${OL(4)}/>`;
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="#4A3C30"/>`;
  return s;
}
export function campBakery(o = {}) { // bakery outside the fence: brick ovens, loaves, a back door
  const hz = o.horizon ?? 800;
  let s = `<rect width="1920" height="${hz}" fill="#7A4A34"/>` + Array.from({ length: 24 }, (_, i) => `<path d="M0 ${i * 36} H1920" stroke="#6A3C2A" stroke-width="3"/>`).join('');
  s += `<path d="M1100 ${hz} V${hz - 340} Q1100 ${hz - 520} 1400 ${hz - 520} Q1700 ${hz - 520} 1700 ${hz - 340} V${hz}Z" fill="#8A4A32" ${OL()}/><path d="M1250 ${hz - 60} V${hz - 230} Q1250 ${hz - 330} 1400 ${hz - 330} Q1550 ${hz - 330} 1550 ${hz - 230} V${hz - 60}Z" fill="#FF9A3A" ${OL()}/><path d="M1280 ${hz - 60} Q1330 ${hz - 200} 1380 ${hz - 90} Q1420 ${hz - 240} 1470 ${hz - 90} Q1510 ${hz - 180} 1530 ${hz - 60}Z" fill="#FFE27A"/>`;
  s += `<rect x="120" y="${hz - 420}" width="200" height="420" fill="#4A3020" ${OL()}/><circle cx="290" cy="${hz - 210}" r="12" fill="#C9A24A" ${OL(3)}/>`;
  for (let row = 0; row < 2; row++) { const y = hz - 360 + row * 150; s += `<rect x="420" y="${y}" width="560" height="18" fill="#5A3A22" ${OL(3)}/>` + Array.from({ length: 5 }, (_, k) => Z.bread(480 + k * 110, y, 0.9)).join(''); }
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="#5A4636"/>`;
  return s;
}
export function forest(o = {}) { // night pine forest, a river, stars
  const hz = o.horizon ?? 760, mode = o.mode || 'night';
  let s = sky(mode, { stars: true });
  for (let i = 0; i < 16; i++) s += pine(-40 + i * 130, hz + 10 - (i % 3) * 20, 0.9 + (i % 4) * 0.12, mode === 'night' ? '#1E3A30' : '#2E5A3E');
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="${mode === 'night' ? '#1A2A24' : '#3E5A3A'}"/><path d="M0 ${hz + 120} Q500 ${hz + 60} 960 ${hz + 140} T1920 ${hz + 110} V${hz + 210} Q1400 ${hz + 260} 960 ${hz + 220} T0 ${hz + 230}Z" fill="${mode === 'night' ? '#2A3E5E' : '#6A8AAA'}" ${OL(4)}/>`;
  return s;
}
export function italy(o = {}) { // sunny hills, cypresses, army tents
  const hz = o.horizon ?? 760;
  let s = sky('day', {});
  s += `<path d="M0 ${hz - 160} Q500 ${hz - 300} 1000 ${hz - 180} Q1500 ${hz - 80} 1920 ${hz - 220} V${hz} H0Z" fill="#A8B060" ${OL(4)}/>`;
  for (let i = 0; i < 7; i++) s += G(150 + i * 270, hz - 60 - (i % 2) * 40, 0.8, `<path d="M0 0 Q-50 -120 0 -330 Q50 -120 0 0Z" fill="#2E4A2E" ${OL(4)}/>`);
  for (let i = 0; i < 3; i++) s += G(500 + i * 420, hz + 30, 1, `<path d="M-200 0 L0 -220 L200 0Z" fill="#8A8A5A" ${OL()}/><path d="M0 -220 V0" stroke="${INK}" stroke-width="5"/><path d="M-40 0 L0 -120 L40 0Z" fill="#4A4A30"/>`);
  s += ground(hz, '#C9B87A');
  return s;
}
export function cell(o = {}) { // bare prison cell: stone walls, high barred window, bulb
  const hz = o.horizon ?? 820;
  let s = `<rect width="1920" height="${hz}" fill="#5A5E62"/>` + Array.from({ length: 14 }, (_, i) => `<path d="M0 ${i * 64} H1920" stroke="#4A4E52" stroke-width="3"/>` + Array.from({ length: 10 }, (_, k) => `<path d="M${(k * 200 + (i % 2) * 100)} ${i * 64} v64" stroke="#4A4E52" stroke-width="3"/>`).join('')).join('');
  s += `<rect x="1300" y="140" width="260" height="200" fill="${o.mode === 'day' ? '#9FB0C0' : '#1E2A44'}" ${OL()}/>` + [1340, 1390, 1440, 1490, 1530].map(x => `<path d="M${x} 140 V340" stroke="${INK}" stroke-width="10"/>`).join('');
  s += `<path d="M700 0 V150" stroke="${INK}" stroke-width="4"/><circle cx="700" cy="170" r="22" fill="#FFE8A0" ${OL(3)}/>`;
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="#3A3E42"/>`;
  return s;
}
export function memorial(o = {}) { // dark night, rows of lit candles
  let s = `<rect width="1920" height="1080" fill="#14121A"/>`;
  for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) s += Z.candle(160 + i * 200 + (r % 2) * 100, 820 + r * 90, 0.7 + r * 0.15);
  return s;
}
