// Lived It kit: Audie Murphy 1925-1971. Texas cotton field + sharecropper shack, small-town gas station,
// recruiting office, troopship, landing beach, Italian mud, Provence hill, snowy Alsace forest with a burning
// tank destroyer, Hollywood sound stage, 1950s bedroom, hotel room, foggy mountain, Arlington rows.
// Own drawings, same flat thick-outline style as bgs.mjs. No logos, no real brand marks.
import { INK, shade } from './chars.mjs';
import { sky } from './bgs.mjs';
const OL = (w = 5) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const R = (seed) => { let x = seed * 9301 + 49297; return () => ((x = (x * 9301 + 49297) % 233280) / 233280); };
const G = (x, y, s, inner, flip = false, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})">${inner}</g>`;
const ground = (hz, c, lines = '#00000018') => `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="${c}"/>` + Array.from({ length: 6 }, (_, i) => `<path d="M0 ${hz + 18 + i * i * 10} H1920" stroke="${lines}" stroke-width="3"/>`).join('');
const OD = '#6E6A48';

// ---------- small pieces ----------
const oak = (x, y, s = 1, c = '#4A6A34', snow = false) => G(x, y, s, `<path d="M-22 0 Q-14 -160 -30 -260 L30 -260 Q14 -160 22 0Z" fill="#5A3E26" ${OL(4)}/>` +
  (snow ? `<path d="M-30 -250 Q-140 -330 -120 -420 M30 -250 Q140 -330 130 -430 M0 -250 V-470 M-60 -330 Q-30 -380 -70 -440 M70 -330 Q30 -380 80 -450" fill="none" stroke="#3A2A1E" stroke-width="14" stroke-linecap="round"/>`
    : `<circle cx="-90" cy="-300" r="110" fill="${c}" ${OL(4)}/><circle cx="90" cy="-310" r="115" fill="${c}" ${OL(4)}/><circle cx="0" cy="-400" r="130" fill="${shade(c, 0.08)}" ${OL(4)}/>`));
const pineS = (x, y, s = 1, c = '#2E4A3A') => G(x, y, s, `<rect x="-10" y="-40" width="20" height="40" fill="#4A3424" ${OL(3)}/>` +
  [0, 1, 2].map(i => `<path d="M${-90 + i * 18} ${-40 - i * 70} L0 ${-170 - i * 70} L${90 - i * 18} ${-40 - i * 70}Z" fill="${c}" ${OL(4)}/><path d="M${-50 + i * 10} ${-90 - i * 70} L0 ${-170 - i * 70} L${50 - i * 10} ${-90 - i * 70} Q0 ${-110 - i * 70} ${-50 + i * 10} ${-90 - i * 70}Z" fill="#F2F4F6"/>`).join(''));
const cottonRow = (y, s, seed) => { const r = R(seed); let o = ''; for (let x = -40; x < 1960; x += 70 * s) { const h = (40 + r() * 20) * s; o += `<path d="M${x} ${y} q${10 * s} ${-h} ${20 * s} 0" fill="#4A6A34" ${OL(2)}/><circle cx="${x + 8 * s}" cy="${y - h * 0.8}" r="${9 * s}" fill="#F7F4EC" ${OL(2)}/><circle cx="${x + 18 * s}" cy="${y - h * 0.6}" r="${7 * s}" fill="#F7F4EC" ${OL(2)}/>`; } return o; };
export const shackHouse = (x, y, s = 1, lit = false) => G(x, y, s, `<rect x="-230" y="-220" width="460" height="220" fill="#8A7A62" ${OL()}/>` +
  Array.from({ length: 11 }, (_, i) => `<path d="M${-230 + i * 42} -220 V0" stroke="#6A5A44" stroke-width="4"/>`).join('') +
  `<path d="M-260 -215 L-200 -330 L210 -320 L270 -210Z" fill="#7A6A5A" ${OL()}/><path d="M-120 -300 l60 4 M40 -310 l70 6" stroke="#5A4A3A" stroke-width="6"/>` +
  `<rect x="-170" y="-170" width="90" height="80" fill="${lit ? '#FFD27A' : '#2E3440'}" ${OL(4)}/><path d="M-125 -170 v80 M-170 -130 h90" stroke="${INK}" stroke-width="4"/>` +
  `<rect x="40" y="-150" width="80" height="150" fill="#4A3424" ${OL(4)}/><rect x="-260" y="-12" width="520" height="16" fill="#5A4A3A" ${OL(3)}/>` +
  `<rect x="150" y="-380" width="40" height="80" fill="#6A5A4A" ${OL(4)}/>`);

// ---------- props ----------
export const A = {
  rabbit: (x, y, s = 1, flip = false) => G(x, y, s, `<ellipse cx="0" cy="-40" rx="60" ry="40" fill="#9A8A72" ${OL(4)}/><circle cx="50" cy="-75" r="28" fill="#9A8A72" ${OL(4)}/><ellipse cx="44" cy="-130" rx="10" ry="34" fill="#9A8A72" ${OL(4)}/><ellipse cx="64" cy="-126" rx="10" ry="32" fill="#9A8A72" ${OL(4)}/><circle cx="60" cy="-80" r="5" fill="${INK}"/><circle cx="-60" cy="-50" r="16" fill="#F2EEE4" ${OL(3)}/>`, flip),
  hunting: () => `<g transform="rotate(-30)"><rect x="-30" y="-8" width="300" height="14" fill="#3A3A3E" stroke="${INK}" stroke-width="4"/><path d="M-30 -10 L-120 -4 L-130 30 L-30 14Z" fill="#7A5434" stroke="${INK}" stroke-width="4"/></g>`,
  bullet: (x, y, s = 1, rot = 0) => G(x, y, s, `<rect x="-14" y="-40" width="28" height="60" fill="#C9A24A" ${OL(4)}/><path d="M-14 -40 Q0 -80 14 -40Z" fill="#B8742E" ${OL(4)}/>`, false, rot),
  radio: (x, y, s = 1) => G(x, y, s, `<path d="M-160 0 V-180 Q-160 -300 0 -300 Q160 -300 160 -180 V0Z" fill="#7A4E2E" ${OL()}/><path d="M-110 -40 V-170 Q-110 -250 0 -250 Q110 -250 110 -170 V-40Z" fill="#C9B48A" ${OL(4)}/>` +
    [-70, -35, 0, 35, 70].map(dx => `<path d="M${dx} -230 V-60" stroke="#7A5A3A" stroke-width="6"/>`).join('') + `<circle cx="-50" cy="-20" r="14" fill="#3A2A1E"/><circle cx="50" cy="-20" r="14" fill="#3A2A1E"/>`),
  pump: (x, y, s = 1, c = '#B8382E') => G(x, y, s, `<rect x="-60" y="-380" width="120" height="380" rx="14" fill="${c}" ${OL()}/><circle cx="0" cy="-420" r="56" fill="#F2EEE4" ${OL()}/><rect x="-36" y="-300" width="72" height="80" fill="#F2EEE4" ${OL(3)}/><path d="M60 -200 Q120 -200 110 -100" fill="none" stroke="${INK}" stroke-width="10"/><rect x="96" y="-110" width="26" height="60" fill="#3A3A3E" ${OL(3)}/>`),
  paper: (x, y, s = 1, year = '1925', fixed = false, rot = -4) => G(x, y, s, `<rect x="-260" y="-330" width="520" height="660" fill="#F2EAD6" ${OL()}/><text x="0" y="-240" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="46" fill="${INK}">BIRTH RECORD</text>` +
    [-160, -110, -60, 120, 170, 220].map(h => `<path d="M-200 ${h} H200" stroke="#9A907A" stroke-width="6"/>`).join('') +
    `<text x="-200" y="20" font-family="Oswald" font-weight="700" font-size="40" fill="${INK}">BORN:</text><text x="${fixed ? 40 : 60}" y="30" font-family="Oswald" font-weight="700" font-size="${fixed ? 70 : 64}" fill="${fixed ? '#B8241E' : INK}">${year}</text>` +
    (fixed ? `<path d="M30 -40 L220 -40" stroke="#B8241E" stroke-width="0"/>` : ''), false, rot),
  flagUS: (x, y, s = 1, wave = 0) => G(x, y, s, `<rect x="-8" y="-640" width="16" height="640" fill="#C9A24A" ${OL(3)}/><g transform="translate(8 -630)"><rect width="300" height="190" fill="#F3EEE2" ${OL(4)}/>` +
    Array.from({ length: 7 }, (_, i) => `<rect y="${i * 27.1}" width="300" height="13.6" fill="#B8241E"/>`).join('') + `<rect width="130" height="95" fill="#2A3A6E"/>` +
    Array.from({ length: 12 }, (_, i) => `<circle cx="${16 + (i % 4) * 32}" cy="${16 + Math.floor(i / 4) * 30}" r="5" fill="#F3EEE2"/>`).join('') + `<rect width="300" height="190" fill="none" ${OL(4)}/></g>`),
  poster: (x, y, s = 1, text = 'ENLIST') => G(x, y, s, `<rect x="-150" y="-210" width="300" height="420" fill="#E9DCC0" ${OL()}/><rect x="-130" y="-190" width="260" height="250" fill="#2A3A6E"/><circle cx="0" cy="-65" r="70" fill="#F3EEE2"/><path d="M0 -125 l18 40 44 4 -34 28 10 44 -38 -24 -38 24 10 -44 -34 -28 44 -4Z" fill="#B8241E"/>` +
    `<text x="0" y="140" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="64" fill="#B8241E">${text}</text>`),
  scale: (x, y, s = 1) => G(x, y, s, `<rect x="-120" y="-30" width="240" height="30" fill="#8A8E92" ${OL(4)}/><rect x="-14" y="-420" width="28" height="390" fill="#A8ACB0" ${OL(4)}/><rect x="-110" y="-440" width="220" height="40" fill="#C9CCD0" ${OL(4)}/><circle cx="60" cy="-420" r="12" fill="#B8241E"/>`),
  pot: (x, y, s = 1) => G(x, y, s, `<path d="M-120 -150 H120 L100 0 H-100Z" fill="#8A8E92" ${OL()}/><path d="M-150 -150 H150" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="M-40 -170 q20 -60 0 -110 M30 -170 q20 -60 0 -110" fill="none" stroke="#D8D2C8" stroke-width="10" opacity=".7"/>`),
  boat: (x, y, s = 1, men = 0) => G(x, y, s, `<path d="M-360 -150 L330 -150 L300 0 L-330 0Z" fill="#6A7266" ${OL()}/><rect x="250" y="-260" width="90" height="250" fill="#5E665A" ${OL()}/>` +
    Array.from({ length: men }, (_, i) => `<g transform="translate(${-280 + i * 70} -150)"><circle cy="-30" r="30" fill="#E3B48E" ${OL(3)}/><path d="M-36 -40 Q-36 -82 0 -84 Q36 -82 36 -40 Z" fill="${OD}" ${OL(3)}/></g>`).join('') + `<path d="M-360 -150 L330 -150" stroke="${INK}" stroke-width="6"/>`),
  splash: (x, y, s = 1) => G(x, y, s, `<path d="M-120 0 Q-100 -160 -40 -120 Q0 -260 40 -120 Q100 -170 120 0Z" fill="#E8F0F4" ${OL(4)} opacity=".9"/>`),
  blast: (x, y, s = 1) => G(x, y, s, `<path d="M0 -220 L50 -110 L170 -150 L110 -40 L220 20 L90 40 L120 160 L20 80 L-60 190 L-70 60 L-200 80 L-110 -20 L-190 -130 L-60 -100Z" fill="#FFB43A" ${OL(5)}/><path d="M0 -120 L30 -50 L100 -70 L60 0 L110 40 L40 40 L50 100 L0 50 L-40 110 L-40 30 L-110 40 L-60 -10 L-100 -70 L-30 -50Z" fill="#FFF0A8"/>`),
  whiteFlag: (x, y, s = 1, wave = 0) => G(x, y, s, `<rect x="-6" y="-420" width="12" height="420" fill="#8A6A44" ${OL(3)}/><path d="M6 -415 Q80 ${-440 + wave} 170 -410 Q160 -360 170 -300 Q90 ${-330 + wave} 6 -305Z" fill="#F7F4EC" ${OL(4)}/>`),
  cross: (x, y, s = 1) => G(x, y, s, `<rect x="-16" y="-260" width="32" height="260" fill="#F2EEE4" ${OL(4)}/><rect x="-80" y="-210" width="160" height="30" fill="#F2EEE4" ${OL(4)}/><path d="M-30 -270 Q-50 -300 -20 -320 Q20 -300 30 -270Z" fill="${OD}" ${OL(3)}/>`),
  mg: () => `<g><rect x="-40" y="-20" width="300" height="34" rx="6" fill="#2E2E32" stroke="${INK}" stroke-width="4"/><rect x="250" y="-10" width="140" height="14" fill="#3A3A3E" stroke="${INK}" stroke-width="3"/><rect x="-80" y="-30" width="50" height="60" rx="8" fill="#3A3A3E" stroke="${INK}" stroke-width="4"/><path d="M-80 0 L-130 -30 M-80 10 L-130 40" stroke="${INK}" stroke-width="10" stroke-linecap="round"/></g>`,
  phone: () => `<g><rect x="-60" y="-40" width="120" height="80" rx="10" fill="#4A4A32" stroke="${INK}" stroke-width="4"/><path d="M-50 -50 Q0 -90 50 -50" fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round"/></g>`,
  m10: (x, y, s = 1, fire = false, flip = false) => G(x, y, s, `<path d="M-380 -60 L-320 -170 L330 -170 L390 -60Z" fill="#5E6248" ${OL()}/>` +
    `<path d="M-220 -170 L-180 -300 L170 -300 L220 -170Z" fill="#666A4E" ${OL()}/><rect x="170" y="-262" width="420" height="34" rx="10" fill="#4E523E" ${OL()}/><rect x="560" y="-270" width="50" height="50" fill="#3E4232" ${OL(4)}/>` +
    `<circle cx="-40" cy="-235" r="34" fill="#F2EEE4" ${OL(4)}/><path d="M-40 -265 l8 20 22 2 -17 14 5 22 -18 -12 -18 12 5 -22 -17 -14 22 -2Z" fill="#F2EEE4" stroke="${INK}" stroke-width="2"/>` +
    `<rect x="-400" y="-70" width="800" height="90" rx="45" fill="#2E2E2A" ${OL()}/>` + Array.from({ length: 8 }, (_, i) => `<circle cx="${-340 + i * 97}" cy="-25" r="32" fill="#4A4A44" ${OL(4)}/>`).join('') +
    (fire ? `<g opacity=".95"><path d="M-380 -170 Q-410 -290 -330 -350 Q-330 -280 -290 -270 Q-290 -380 -200 -430 Q-220 -320 -160 -290 Q-130 -340 -120 -380 Q-60 -280 -110 -170Z" fill="#FF8A2A" ${OL(4)}/><path d="M-330 -170 Q-350 -250 -300 -290 Q-290 -240 -250 -230 Q-250 -320 -200 -350 Q-210 -270 -170 -250 Q-150 -270 -140 -300 Q-110 -240 -140 -170Z" fill="#FFD25A"/></g>` +
      `<g opacity=".7"><circle cx="-260" cy="-500" r="90" fill="#2A2624"/><circle cx="-200" cy="-600" r="120" fill="#34302C"/><circle cx="-320" cy="-680" r="110" fill="#2A2624"/><circle cx="-230" cy="-800" r="150" fill="#3A3632"/></g>` : ''), flip),
  panzer: (x, y, s = 1, flip = false) => G(x, y, s, `<path d="M-320 -50 L-280 -150 L300 -150 L340 -50Z" fill="#8A8A82" ${OL()}/><rect x="-160" y="-250" width="300" height="100" rx="10" fill="#7A7A72" ${OL()}/><rect x="-520" y="-215" width="380" height="26" rx="10" fill="#6A6A62" ${OL(4)}/>` +
    `<rect x="-340" y="-60" width="680" height="80" rx="40" fill="#2E2E2A" ${OL()}/>` + Array.from({ length: 7 }, (_, i) => `<circle cx="${-290 + i * 97}" cy="-20" r="28" fill="#4A4A44" ${OL(4)}/>`).join(''), flip),
  mohMedal: (x, y, s = 1) => G(x, y, s, `<path d="M-80 -330 H80 L60 -170 H-60Z" fill="#7FB2E0" ${OL(4)}/>` + Array.from({ length: 13 }, (_, i) => `<circle cx="${-50 + (i % 5) * 25}" cy="${-300 + Math.floor(i / 5) * 40}" r="6" fill="#F7F4EC"/>`).join('') +
    `<rect x="-14" y="-170" width="28" height="60" fill="#7FB2E0" ${OL(3)}/><path d="M0 -110 L40 -10 L150 -10 L62 54 L96 160 L0 96 L-96 160 L-62 54 L-150 -10 L-40 -10Z" fill="#E2B43C" ${OL()}/><circle cx="0" cy="40" r="40" fill="#C99A2A" ${OL(4)}/><circle cx="0" cy="40" r="22" fill="#E8C85A"/>`),
  ribbons: (x, y, s = 1) => G(x, y, s, Array.from({ length: 12 }, (_, i) => { const c = ['#7FB2E0', '#2A3A8E', '#B8241E', '#5A2A6A', '#C9A24A', '#2E6A3E'][i % 6]; return `<rect x="${-150 + (i % 4) * 75}" y="${-120 + Math.floor(i / 4) * 44}" width="72" height="40" fill="${c}" ${OL(3)}/><path d="M${-130 + (i % 4) * 75} ${-120 + Math.floor(i / 4) * 44} v40" stroke="#F7F4EC" stroke-width="6"/>`; }).join('')),
  magazine: (x, y, s = 1, rot = -4) => G(x, y, s, `<rect x="-280" y="-380" width="560" height="740" fill="#F2EEE4" ${OL()}/><rect x="-250" y="-350" width="500" height="680" fill="#8FA8B8"/>` +
    `<rect x="-250" y="-350" width="150" height="80" fill="#B8241E"/><circle cx="0" cy="-60" r="150" fill="#E3B48E" ${OL(5)}/><path d="M-150 -80 Q-160 -250 0 -250 Q160 -250 150 -80 Q90 -130 0 -125 Q-90 -130 -150 -80Z" fill="#7A5A3A" ${OL(4)}/>` +
    `<circle cx="-50" cy="-60" r="10" fill="${INK}"/><circle cx="50" cy="-60" r="10" fill="${INK}"/><path d="M-30 10 Q0 30 30 10" fill="none" stroke="${INK}" stroke-width="6"/><path d="M-250 330 L-250 160 Q0 70 250 160 L250 330Z" fill="#6A6440" ${OL(4)}/>` +
    `<text x="0" y="300" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="38" fill="#F7F4EC">JULY 16, 1945</text>`, false, rot),
  book: (x, y, s = 1, rot = -6) => G(x, y, s, `<rect x="-200" y="-280" width="400" height="560" rx="8" fill="#2E3A2A" ${OL()}/><rect x="-200" y="-280" width="40" height="560" fill="#1E2A1E" ${OL(4)}/>` +
    `<text x="20" y="-120" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="60" fill="#E2B43C">TO HELL</text><text x="20" y="-40" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="60" fill="#E2B43C">AND BACK</text>` +
    `<path d="M-100 40 H140" stroke="#E2B43C" stroke-width="5"/><text x="20" y="130" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="40" fill="#E9DCC0">1949</text>`, false, rot),
  camera: (x, y, s = 1, flip = false) => G(x, y, s, `<path d="M-40 0 L0 -260 L40 0 M0 -260 L0 0" stroke="${INK}" stroke-width="14"/><rect x="-140" y="-400" width="260" height="150" rx="12" fill="#2A2A2E" ${OL()}/><circle cx="-60" cy="-450" r="60" fill="#3A3A3E" ${OL()}/><circle cx="60" cy="-450" r="60" fill="#3A3A3E" ${OL()}/><rect x="120" y="-360" width="90" height="70" fill="#3A3A3E" ${OL(4)}/><circle cx="215" cy="-325" r="30" fill="#8FB2D0" ${OL(4)}/>`, flip),
  clapper: (x, y, s = 1, rot = -8) => G(x, y, s, `<rect x="-160" y="-100" width="320" height="200" fill="#1E1E22" ${OL()}/><path d="M-160 -100 L-170 -170 L170 -170 L160 -100Z" fill="#F2EEE4" ${OL(4)}/>` + [-120, -40, 40, 120].map(dx => `<path d="M${dx} -170 L${dx + 40} -100" stroke="${INK}" stroke-width="22"/>`).join('') +
    `<text x="0" y="0" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="44" fill="#F2EEE4">SCENE 1</text><text x="0" y="60" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="40" fill="#F2EEE4">TAKE 1</text>`, false, rot),
  spot: (x, y, s = 1, rot = 0) => G(x, y, s, `<path d="M0 0 L-30 260 M0 0 L30 260 M0 0 V260" stroke="${INK}" stroke-width="10"/><rect x="-90" y="-140" width="180" height="140" rx="20" fill="#3A3A3E" ${OL()}/><ellipse cx="0" cy="-70" rx="60" ry="50" fill="#FFF0C8" ${OL(4)}/>`, false, rot),
  pills: (x, y, s = 1) => G(x, y, s, `<rect x="-60" y="-160" width="120" height="160" rx="12" fill="#B87436" opacity=".9" ${OL()}/><rect x="-66" y="-200" width="132" height="50" rx="8" fill="#F2EEE4" ${OL(4)}/><rect x="-46" y="-110" width="92" height="70" fill="#F2EEE4" ${OL(3)}/>` +
    [[110, -10], [150, -14], [130, -30], [-120, -12]].map(([px, py]) => `<ellipse cx="${px}" cy="${py}" rx="18" ry="10" fill="#E9E0CC" ${OL(3)}/>`).join('')),
  pistol: (x, y, s = 1, rot = 0) => G(x, y, s, `<rect x="-120" y="-30" width="240" height="44" rx="6" fill="#2A2A2E" ${OL(4)}/><path d="M60 10 L100 130 L160 130 L130 10Z" fill="#5A3A22" ${OL(4)}/><path d="M20 14 Q20 60 60 60" fill="none" stroke="${INK}" stroke-width="8"/>`, false, rot),
  pillow: (x, y, s = 1) => G(x, y, s, `<path d="M-300 0 Q-320 -130 -240 -150 Q0 -170 240 -150 Q320 -130 300 0 Q0 20 -300 0Z" fill="#F2EEE4" ${OL()}/><path d="M-200 -70 Q0 -110 200 -70" fill="none" stroke="#C9C2B2" stroke-width="6"/>`),
  dice: (x, y, s = 1) => G(x, y, s, [[-60, 0, -12], [60, -10, 14]].map(([dx, dy, rr]) => `<g transform="translate(${dx} ${dy}) rotate(${rr})"><rect x="-44" y="-44" width="88" height="88" rx="12" fill="#F2EEE4" ${OL(4)}/><circle r="9" fill="${INK}"/><circle cx="-22" cy="-22" r="9" fill="${INK}"/><circle cx="22" cy="22" r="9" fill="${INK}"/></g>`).join('')),
  plane: (x, y, s = 1, flip = false, rot = 0) => G(x, y, s, `<path d="M-300 0 Q-300 -50 -200 -56 L260 -50 Q330 -40 340 0 Q330 30 260 34 L-200 40 Q-300 40 -300 0Z" fill="#E8E2D4" ${OL()}/><path d="M-260 -40 L-330 -140 L-270 -140 L-200 -50Z" fill="#B8241E" ${OL(4)}/>` +
    `<path d="M-60 -10 L-160 -240 L-90 -240 L60 -10Z" fill="#D8D2C4" ${OL(4)}/><path d="M-40 20 L-120 180 L-60 180 L60 20Z" fill="#C9C2B2" ${OL(4)}/>` + [60, 120, 180].map(wx => `<rect x="${wx}" y="-36" width="40" height="28" rx="6" fill="#8FB2D0" ${OL(3)}/>`).join('') +
    `<ellipse cx="-110" cy="-110" rx="40" ry="22" fill="#9A9488" ${OL(4)}/><ellipse cx="-90" cy="90" rx="40" ry="22" fill="#9A9488" ${OL(4)}/>`, flip, rot),
  headstone: (x, y, s = 1, hi = false) => G(x, y, s, `<path d="M-170 0 V-480 Q-170 -540 -110 -540 H110 Q170 -540 170 -480 V0Z" fill="#F4F2EC" ${OL()}/>` +
    `<circle cx="0" cy="-460" r="40" fill="none" stroke="#9A968C" stroke-width="5"/><path d="M0 -488 l8 18 20 2 -15 12 5 20 -18 -11 -18 11 5 -20 -15 -12 20 -2Z" fill="#9A968C"/>` +
    `<text x="0" y="-370" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="36" fill="#3A3A3A">AUDIE L.</text><text x="0" y="-325" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="36" fill="#3A3A3A">MURPHY</text>` +
    `<text x="0" y="-270" text-anchor="middle" font-family="Oswald" font-size="28" fill="#5A5A5A">TEXAS</text><text x="0" y="-230" text-anchor="middle" font-family="Oswald" font-size="26" fill="#5A5A5A">WORLD WAR II</text>` +
    `<text x="0" y="-170" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${hi ? 40 : 30}" fill="${hi ? '#B8241E' : '#3A3A3A'}">JUNE 20 1924</text><text x="0" y="-125" text-anchor="middle" font-family="Oswald" font-size="30" fill="#3A3A3A">MAY 28 1971</text>` +
    `<text x="0" y="-70" text-anchor="middle" font-family="Oswald" font-size="24" fill="#5A5A5A">MEDAL OF HONOR</text>`),
  phoneField: (x, y, s = 1) => G(x, y, s, `<rect x="-110" y="-130" width="220" height="130" rx="10" fill="#5A5438" ${OL()}/><path d="M-70 -150 Q0 -220 70 -150" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><circle cx="0" cy="-65" r="34" fill="#3A3A2A" ${OL(4)}/>`),
  calendar: (x, y, s = 1, top = 'JAN', num = '26') => G(x, y, s, `<rect x="-200" y="-240" width="400" height="460" rx="12" fill="#F2EEE4" ${OL()}/><rect x="-200" y="-240" width="400" height="120" rx="12" fill="#B8241E" ${OL()}/><text x="0" y="-150" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="70" fill="#F2EEE4">${top}</text><text x="0" y="110" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="200" fill="${INK}">${num}</text>`),
  house: (x, y, s = 1, lit = false) => G(x, y, s, `<rect x="-280" y="-250" width="560" height="250" fill="#F2EEE4" ${OL()}/>` + Array.from({ length: 9 }, (_, i) => `<path d="M-280 ${-225 + i * 26} H280" stroke="#C9C2B2" stroke-width="3"/>`).join('') +
    `<path d="M-320 -245 L0 -420 L320 -245Z" fill="#6A7A8A" ${OL()}/>` + [-180, 140].map(wx => `<rect x="${wx}" y="-190" width="80" height="90" fill="${lit ? '#FFD27A' : '#8FB2D0'}" ${OL(4)}/><path d="M${wx + 40} -190 v90 M${wx} -145 h80" stroke="${INK}" stroke-width="4"/>`).join('') +
    `<rect x="-45" y="-170" width="90" height="170" fill="#8E2A24" ${OL(4)}/><path d="M-320 -100 H320" stroke="#F2EEE4" stroke-width="0"/><rect x="-320" y="-8" width="640" height="18" fill="#C9C2B2" ${OL(3)}/>`),
};

// ---------- places ----------
export function cotton(o = {}) { // Texas cotton field, sharecropper shack, a lone tree; o.mode
  const hz = o.horizon ?? 700, mode = o.mode || 'day';
  let s = sky(mode, { sun: mode === 'dusk' ? [1500, 520] : mode === 'day' ? [1550, 200] : null, clouds: true });
  s += `<path d="M0 ${hz - 40} Q500 ${hz - 90} 1000 ${hz - 50} Q1500 ${hz - 20} 1920 ${hz - 60} V${hz} H0Z" fill="${mode === 'night' ? '#2A3A2E' : '#8A9A5A'}" ${OL(4)}/>`;
  s += oak(1650, hz + 10, 0.8, mode === 'night' ? '#26382A' : '#5A7A3A');
  if (o.shack !== false) s += shackHouse(o.shackX ?? 380, hz + 20, 0.8, mode === 'night');
  s += ground(hz, mode === 'night' ? '#3A3428' : mode === 'dusk' ? '#8A6A4A' : '#A8865A');
  for (let i = 0; i < 6; i++) s += cottonRow(hz + 40 + i * i * 14 + i * 20, 0.5 + i * 0.22, 3 + i);
  return s;
}
export function woods(o = {}) { // Texas creek-bottom woods
  const hz = o.horizon ?? 760, mode = o.mode || 'day';
  let s = sky(mode, { clouds: true });
  for (let i = 0; i < 9; i++) s += oak(-60 + i * 250, hz + 10 - (i % 2) * 30, 0.9 + (i % 3) * 0.15, mode === 'dusk' ? '#5A5A34' : '#4A6A34');
  s += ground(hz, mode === 'dusk' ? '#6A5A34' : '#7A7A44');
  return s;
}
export function shackIn(o = {}) { // inside the shack: plank walls, one window, oil lamp light, a few beds
  const hz = o.horizon ?? 780, night = o.mode === 'night';
  let s = `<rect width="1920" height="${hz}" fill="#7A6450"/>` + Array.from({ length: 24 }, (_, i) => `<path d="M${i * 82} 0 V${hz}" stroke="#5E4A38" stroke-width="5"/>`).join('');
  s += `<rect x="1300" y="180" width="320" height="300" fill="${night ? '#1E2A44' : '#BFD8E8'}" ${OL()}/><path d="M1460 180 V480 M1300 330 H1620" stroke="${INK}" stroke-width="8"/>`;
  s += `<path d="M120 ${hz - 300} H700" stroke="${INK}" stroke-width="6"/>` + [180, 300, 420, 560].map((x, i) => `<path d="M${x} ${hz - 300} q-20 60 0 120 q30 10 50 0 q20 -60 0 -120" fill="${['#8A5A4A', '#5A6A8A', '#B8A07A', '#6A7A5A'][i]}" ${OL(3)}/>`).join('');
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="#5A4636"/>` + Array.from({ length: 6 }, (_, i) => `<path d="M0 ${hz + 20 + i * 50} H1920" stroke="#4A3828" stroke-width="4"/>`).join('');
  return s;
}
export function townStation(o = {}) { // Greenville-style small-town garage, gas pump, general store
  const hz = o.horizon ?? 800, mode = o.mode || 'day';
  let s = sky(mode, { clouds: true });
  s += `<rect x="200" y="${hz - 420}" width="900" height="420" fill="#C9A47A" ${OL()}/><rect x="180" y="${hz - 470}" width="940" height="70" fill="#8E2A24" ${OL()}/><text x="650" y="${hz - 422}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="54" fill="#F2EEE4">GENERAL STORE · GARAGE</text>`;
  s += `<rect x="260" y="${hz - 330}" width="300" height="220" fill="${mode === 'night' ? '#FFD27A' : '#8FB2D0'}" ${OL(4)}/><rect x="700" y="${hz - 300}" width="340" height="300" fill="#4A3A2E" ${OL()}/>` + Array.from({ length: 6 }, (_, i) => `<path d="M700 ${hz - 260 + i * 44} H1040" stroke="#3A2A1E" stroke-width="4"/>`).join('');
  s += `<rect x="1100" y="${hz - 260}" width="760" height="40" fill="#6A5A4A" ${OL(4)}/>` + [1150, 1810].map(x => `<rect x="${x - 10}" y="${hz - 225}" width="20" height="225" fill="#6A5A4A" ${OL(3)}/>`).join('');
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="#A8A08A"/><path d="M0 ${hz + 120} H1920" stroke="#8A826C" stroke-width="6"/>`;
  return s;
}
export function recruit(o = {}) { // recruiting office: posters, a flag, a scale, the desk goes in fg (A.desk via fg)
  const hz = o.horizon ?? 780;
  let s = `<rect width="1920" height="${hz}" fill="#C9BC9A"/><rect y="${hz - 260}" width="1920" height="260" fill="#8A7A5A"/><rect y="${hz - 270}" width="1920" height="14" fill="#6A5A3E"/>`;
  s += A.poster(420, 360, 1.0, 'ENLIST') + A.poster(1500, 360, 1.0, 'JOIN NOW') + A.flagUS(960, hz - 30, 0.75, 10);
  s += `<rect x="760" y="${hz - 680}" width="400" height="80" fill="#2A3A6E" ${OL(4)}/><text x="960" y="${hz - 625}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="44" fill="#F2EEE4">RECRUITING</text>`;
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="#6A5A44"/>` + Array.from({ length: 10 }, (_, i) => `<path d="M${i * 200} ${hz} L${i * 200 - 300} 1080" stroke="#5A4A38" stroke-width="4"/>`).join('');
  return s;
}
export const desk = (y = 760, x0 = 300, x1 = 1620, c = '#6A4A30') => `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="${1080 - y}" fill="${c}" ${OL()}/><rect x="${x0 - 20}" y="${y - 24}" width="${x1 - x0 + 40}" height="34" fill="${shade(c, 0.15)}" ${OL()}/>` +
  `<rect x="${x0 + 160}" y="${y - 60}" width="220" height="40" fill="#F2EAD6" ${OL(3)}/><rect x="${x1 - 260}" y="${y - 90}" width="120" height="70" fill="#2A2A2E" ${OL(4)}/>`;
export function camp(o = {}) { // training camp: barracks, parade ground, flagpole
  const hz = o.horizon ?? 720, mode = o.mode || 'day';
  let s = sky(mode, { sun: [1600, 180], clouds: true });
  for (let i = 0; i < 4; i++) s += `<g transform="translate(${180 + i * 460} ${hz})"><rect x="-190" y="-170" width="380" height="170" fill="#E9E2D2" ${OL()}/><path d="M-210 -165 L0 -250 L210 -165Z" fill="#6A6A5A" ${OL()}/>` + [-130, -50, 30, 110].map(wx => `<rect x="${wx}" y="-130" width="50" height="50" fill="#5A6A7A" ${OL(3)}/>`).join('') + `</g>`;
  s += ground(hz, '#C9B07A', '#00000012');
  return s;
}
export function sea(o = {}) { // open sea with a convoy on the horizon
  const hz = o.horizon ?? 560, mode = o.mode || 'day';
  let s = sky(mode, { clouds: true });
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="${mode === 'night' ? '#1A2A44' : mode === 'dawn' ? '#5A7A9A' : '#3E6A8A'}"/>`;
  for (let i = 0; i < 5; i++) s += G(200 + i * 380, hz + 4, 0.25 + (i % 2) * 0.08, `<path d="M-500 0 L-440 -90 L440 -90 L500 0Z" fill="#6A7280" ${OL(8)}/><rect x="-120" y="-200" width="200" height="110" fill="#5A626E" ${OL(8)}/><rect x="-60" y="-280" width="40" height="80" fill="#4A525E"/>`);
  for (let i = 0; i < 14; i++) s += `<path d="M${(i * 157) % 1920} ${hz + 60 + (i % 5) * 80} q30 -16 60 0 t60 0" fill="none" stroke="#FFFFFF" stroke-opacity=".35" stroke-width="5"/>`;
  return s;
}
export function beach(o = {}) { // landing beach at dawn: smoke, wrecked obstacles, landing craft at the waterline
  const hz = o.horizon ?? 620, mode = o.mode || 'dawn';
  let s = sky(mode, { clouds: true });
  s += `<path d="M0 ${hz - 110} Q400 ${hz - 200} 900 ${hz - 120} Q1400 ${hz - 60} 1920 ${hz - 160} V${hz} H0Z" fill="#7A8A6A" ${OL(4)}/>`;
  for (let i = 0; i < 5; i++) s += `<g opacity=".55"><circle cx="${250 + i * 360}" cy="${hz - 170}" r="${70 + (i % 3) * 25}" fill="#8A847C"/><circle cx="${300 + i * 360}" cy="${hz - 230}" r="${55 + (i % 2) * 20}" fill="#9A948C"/></g>`;
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="#D8C49A"/><path d="M0 ${hz + 170} Q480 ${hz + 140} 960 ${hz + 180} T1920 ${hz + 160} V1080 H0Z" fill="#5A7A8A"/>`;
  s += `<path d="M0 ${hz + 170} Q480 ${hz + 140} 960 ${hz + 180} T1920 ${hz + 160}" fill="none" stroke="#F2F4F6" stroke-width="8"/>`;
  for (const [x, y] of [[300, hz + 90], [820, hz + 60], [1380, hz + 100]]) s += `<path d="M${x - 40} ${y} L${x + 40} ${y - 80} M${x + 40} ${y} L${x - 40} ${y - 80} M${x} ${y} V${y - 90}" stroke="#3A3A3E" stroke-width="12" stroke-linecap="round"/>`;
  if (o.boats !== false) s += A.boat(1550, hz + 250, 0.6, 6) + A.boat(380, hz + 270, 0.5, 5);
  return s;
}
export function mud(o = {}) { // Italian mountains in winter mud and rain, shell craters, a ruined farmhouse
  const hz = o.horizon ?? 700, mode = o.mode || 'storm';
  let s = sky(mode, { clouds: true });
  s += `<path d="M0 ${hz - 120} L260 ${hz - 420} L520 ${hz - 200} L840 ${hz - 480} L1200 ${hz - 180} L1500 ${hz - 400} L1920 ${hz - 160} V${hz} H0Z" fill="#5A6058" ${OL(4)}/>`;
  s += `<g transform="translate(1400 ${hz})"><path d="M-160 0 V-160 L-60 -220 L-20 -150 L60 -200 V0Z" fill="#B8A88A" ${OL()}/><rect x="-110" y="-120" width="50" height="50" fill="#2E2A26" ${OL(3)}/></g>`;
  s += ground(hz, '#5A4A38', '#00000022');
  for (const [x, y, w] of [[300, hz + 150, 200], [900, hz + 260, 260], [1500, hz + 200, 180]]) s += `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * 0.22}" fill="#3A2E24" ${OL(4)}/><ellipse cx="${x}" cy="${y + 6}" rx="${w * 0.7}" ry="${w * 0.12}" fill="#4A5A6A" opacity=".6"/>`;
  return s;
}
export function provence(o = {}) { // dry hill in southern France, pines, a vineyard, a stone wall at the top
  const hz = o.horizon ?? 760, mode = o.mode || 'day';
  let s = sky(mode, { sun: [1550, 180], clouds: true });
  s += `<path d="M0 ${hz} Q600 ${hz - 420} 1100 ${hz - 380} Q1500 ${hz - 350} 1920 ${hz - 120} V${hz} H0Z" fill="#B8A86A" ${OL(4)}/>`;
  s += `<path d="M760 ${hz - 400} H1300" stroke="#9A8E7A" stroke-width="40"/><path d="M760 ${hz - 400} H1300" stroke="${INK}" stroke-width="4" stroke-dasharray="40 10"/>`;
  for (let i = 0; i < 5; i++) s += G(200 + i * 400, hz - 120 + (i % 2) * 40, 0.8, `<rect x="-12" y="-120" width="24" height="120" fill="#5A3E26" ${OL(3)}/><ellipse cx="0" cy="-160" rx="130" ry="60" fill="#3E5A34" ${OL(4)}/>`);
  s += ground(hz, '#C9B07A', '#00000014');
  for (let i = 0; i < 5; i++) s += `<path d="M0 ${hz + 60 + i * 60} H1920" stroke="#6A7A3A" stroke-width="12" stroke-dasharray="30 30"/>`;
  return s;
}
export function alsace(o = {}) { // frozen woods at the edge of a snowy field; village roofs far away; o.fire, o.tanks, o.m10x
  const hz = o.horizon ?? 720, mode = o.mode || 'snow';
  let s = sky(mode, { clouds: mode !== 'night' });
  s += `<g transform="translate(0 ${hz - 40})">` + [[300, 1], [420, 0.8], [520, 1.1], [1450, 0.9], [1560, 1.2]].map(([x, k]) => `<path d="M${x - 50 * k} 0 V${-70 * k} L${x} ${-120 * k} L${x + 50 * k} ${-70 * k} V0Z" fill="#9A8E86" ${OL(3)}/><path d="M${x - 60 * k} ${-66 * k} L${x} ${-126 * k} L${x + 60 * k} ${-66 * k}" fill="none" stroke="#F2F4F6" stroke-width="10"/>`).join('') + `<path d="M980 0 V-200 L1010 -250 L1040 -200 V0Z" fill="#8A7E76" ${OL(3)}/></g>`;
  for (let i = 0; i < 6; i++) s += pineS(-40 + i * 80, hz + 40 + (i % 2) * 20, 1.0 + (i % 3) * 0.12, '#2E4A3A');
  for (let i = 0; i < 4; i++) s += oak(1600 + i * 110, hz + 50, 0.8 + (i % 2) * 0.2, '#000', true);
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="#EEF1F4"/>` + Array.from({ length: 5 }, (_, i) => `<path d="M0 ${hz + 40 + i * i * 22} Q960 ${hz + 20 + i * i * 22} 1920 ${hz + 46 + i * i * 22}" fill="none" stroke="#C9D2DC" stroke-width="4"/>`).join('');
  if (o.tanks) s += A.panzer(1180, hz + 60, 0.42, true) + A.panzer(1600, hz + 110, 0.55, true) + A.panzer(820, hz + 40, 0.32, true);
  if (o.troops) { for (let i = 0; i < 18; i++) { const x = 620 + i * 70, y = hz + 60 + (i % 3) * 22; s += `<g transform="translate(${x} ${y}) scale(0.7)"><circle cy="-80" r="16" fill="#3A3A3E"/><rect x="-14" y="-64" width="28" height="64" fill="#5A5E5A"/></g>`; } }
  if (o.m10x) s += A.m10(o.m10x, hz + 200, o.m10s ?? 0.8, !!o.fire);
  return s;
}
export function soundStage(o = {}) { // Hollywood sound stage: dark walls, a painted western backdrop, lights
  const hz = o.horizon ?? 780;
  let s = `<rect width="1920" height="${hz}" fill="#2A2630"/>` + Array.from({ length: 10 }, (_, i) => `<path d="M${i * 200} 0 V${hz}" stroke="#221E28" stroke-width="8"/>`).join('');
  s += `<rect x="360" y="100" width="1200" height="${hz - 160}" fill="#E8A86A" ${OL()}/><path d="M360 ${hz - 260} L640 ${hz - 520} L820 ${hz - 360} L1060 ${hz - 600} L1320 ${hz - 330} L1560 ${hz - 470} V${hz - 60} H360Z" fill="#B8603A"/><rect x="360" y="${hz - 160}" width="1200" height="100" fill="#C98A4A"/><circle cx="1300" cy="260" r="70" fill="#FFE6A8"/>`;
  s += `<rect x="360" y="100" width="1200" height="${hz - 160}" fill="none" ${OL(8)}/>` + `<path d="M0 60 H1920" stroke="${INK}" stroke-width="14"/>` + [200, 600, 1320, 1720].map(x => `<path d="M${x} 60 V120" stroke="${INK}" stroke-width="6"/><path d="M${x - 50} 120 H${x + 50} L${x + 30} 190 H${x - 30}Z" fill="#3A3A3E" ${OL(4)}/>`).join('');
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="#3A3640"/>`;
  return s;
}
export function premiere(o = {}) { // theatre front at night with searchlights, marquee text, a red carpet crowd
  const hz = o.horizon ?? 820;
  let s = sky('night', {});
  s += [[300, -20], [1620, 20]].map(([x, r]) => `<path d="M${x} ${hz} L${x + r * 20 - 200} 0 L${x + r * 20 + 200} 0Z" fill="#FFF0C8" opacity=".14" transform="rotate(${r} ${x} ${hz})"/>`).join('');
  s += `<rect x="460" y="${hz - 600}" width="1000" height="600" fill="#8E3A2E" ${OL()}/><rect x="400" y="${hz - 380}" width="1120" height="150" fill="#F2E2B0" ${OL()}/>` + Array.from({ length: 28 }, (_, i) => `<circle cx="${420 + i * 40}" cy="${hz - 392}" r="8" fill="#FFE27A"/><circle cx="${420 + i * 40}" cy="${hz - 218}" r="8" fill="#FFE27A"/>`).join('');
  s += `<text x="960" y="${hz - 285}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="76" fill="#8E2A24">${o.text || 'TO HELL AND BACK'}</text>`;
  s += `<rect x="560" y="${hz - 200}" width="800" height="200" fill="#2A1E1A" ${OL()}/>` + [660, 860, 1060, 1260].map(x => `<rect x="${x - 70}" y="${hz - 180}" width="140" height="180" fill="#FFD27A" ${OL(4)}/>`).join('');
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="#4A4448"/><path d="M760 ${hz} L1160 ${hz} L1360 1080 L560 1080Z" fill="#A8282A"/>`;
  return s;
}
export function bedroom(o = {}) { // dark 1950s bedroom, moonlit window; bed via mid
  const hz = o.horizon ?? 760;
  let s = `<rect width="1920" height="${hz}" fill="#2E3448"/>` + Array.from({ length: 16 }, (_, i) => `<path d="M${i * 130 + 60} 0 V${hz}" stroke="#2A3042" stroke-width="30"/>`).join('');
  s += `<rect x="1320" y="140" width="360" height="380" fill="#1A2440" ${OL()}/><circle cx="1500" cy="260" r="50" fill="#F7EED4" opacity=".9"/><path d="M1500 140 V520 M1320 330 H1680" stroke="${INK}" stroke-width="8"/><path d="M1300 130 Q1340 330 1300 540 H1260 V130Z M1700 130 Q1660 330 1700 540 H1740 V130Z" fill="#4A3A5A" ${OL(4)}/>`;
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="#3A3040"/>`;
  return s;
}
export function hotel(o = {}) { // cheap hotel room: lamp, curtains drawn, a neon glow behind them
  const hz = o.horizon ?? 760;
  let s = `<rect width="1920" height="${hz}" fill="#5A4A3E"/>` + Array.from({ length: 30 }, (_, i) => `<path d="M${i * 66} 0 V${hz}" stroke="#4E4036" stroke-width="3"/>`).join('');
  s += `<rect x="1180" y="120" width="520" height="440" fill="#B8384A" opacity=".55"/><path d="M1180 120 Q1240 340 1180 560 H1440 V120Z M1700 120 Q1640 340 1700 560 H1440 V120Z" fill="#6A4A3A" ${OL(4)}/><path d="M1440 120 V560" stroke="${INK}" stroke-width="6"/>`;
  s += `<rect x="240" y="${hz - 260}" width="220" height="260" fill="#4A3424" ${OL()}/><path d="M350 ${hz - 260} V${hz - 400}" stroke="${INK}" stroke-width="8"/><path d="M280 ${hz - 400} L420 ${hz - 400} L390 ${hz - 500} L310 ${hz - 500}Z" fill="#E8D8A8" ${OL(4)}/>`;
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="#4A3A40"/><path d="M0 ${hz} H1920" stroke="${INK}" stroke-width="6"/>`;
  return s;
}
export function mountain(o = {}) { // wooded Virginia mountain in rain and fog
  const hz = o.horizon ?? 820, mode = o.mode || 'storm';
  let s = sky(mode, { clouds: true });
  s += `<path d="M0 ${hz} L300 ${hz - 360} L700 ${hz - 520} L1100 ${hz - 420} L1500 ${hz - 600} L1920 ${hz - 300} V1080 H0Z" fill="#3A4A40" ${OL(4)}/>`;
  for (let i = 0; i < 26; i++) { const x = 40 + i * 74, top = hz - 300 - Math.sin(i / 4) * 160; s += pineS(x, top + 340 + (i % 3) * 40, 0.5, '#24362C').replace(/#F2F4F6/g, '#2E4436'); }
  s += `<rect y="${hz - 400}" width="1920" height="260" fill="#C9CFD8" opacity=".35"/><rect y="${hz - 200}" width="1920" height="200" fill="#C9CFD8" opacity=".25"/>`;
  return s;
}
export function arlington(o = {}) { // green slope with rows of white headstones, a flagstone path
  const hz = o.horizon ?? 600, mode = o.mode || 'day', r = R(31);
  let s = sky(mode, { clouds: true, sun: mode === 'dusk' ? [1500, 420] : null });
  s += `<path d="M0 ${hz} Q600 ${hz - 120} 1200 ${hz - 60} Q1600 ${hz - 30} 1920 ${hz - 90} V1080 H0Z" fill="#5A8A44" ${OL(4)}/>`;
  for (let i = 0; i < 6; i++) s += oak(120 + i * 340, hz - 40 + (i % 2) * 20, 0.6, '#3E6A34');
  for (let row = 0; row < 6; row++) for (let i = 0; i < 16; i++) { const sc = 0.18 + row * 0.07, x = 60 + i * 125 + (row % 2) * 60, y = hz + 30 + row * row * 14 + row * 30; s += G(x, y, sc, `<path d="M-60 0 V-170 Q-60 -200 -30 -200 H30 Q60 -200 60 -170 V0Z" fill="#F4F2EC" ${OL(8)}/>`); }
  if (o.path) s += `<path d="M860 1080 L920 ${hz + 120} L1000 ${hz + 120} L1060 1080Z" fill="#B8AE9A" ${OL(4)}/>` + Array.from({ length: 8 }, (_, i) => `<path d="M${880 - i * 8} ${hz + 160 + i * 50} H${1040 + i * 8}" stroke="#8A826E" stroke-width="4"/>`).join('');
  return s;
}
export function hospital(o = {}) { // army field hospital ward: canvas walls, cots
  const hz = o.horizon ?? 760;
  let s = `<rect width="1920" height="${hz}" fill="#C9C09A"/><path d="M0 0 L960 -60 L1920 0 V120 Q960 60 0 120Z" fill="#B8AE86"/>` + Array.from({ length: 6 }, (_, i) => `<path d="M${160 + i * 320} 0 V${hz}" stroke="#A89E76" stroke-width="12"/>`).join('');
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="#8A7A5A"/>`;
  for (let i = 0; i < 3; i++) s += `<g transform="translate(${260 + i * 700} ${hz + 40}) scale(0.6)"><rect x="-260" y="-80" width="520" height="60" fill="#E9E2D2" ${OL()}/><path d="M-240 -20 V80 M240 -20 V80" stroke="${INK}" stroke-width="10"/></g>`;
  return s;
}
