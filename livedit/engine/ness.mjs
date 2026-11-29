// Lived It kit: Eliot Ness, Chicago & Cleveland 1903-1957 (Norwegian bakery, university quad, Prohibition brewery,
// wiretap basement, Dearborn Station, moonshine hills, Cleveland city hall, shantytown, Pennsylvania small town,
// 1950s kitchen, cemetery pond). Own drawings, same flat thick-outline style as bgs.mjs.
import { INK, shade } from './chars.mjs';
import { sky, skyline } from './bgs.mjs';
const OL = (w = 5) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const R = (seed) => { let x = seed * 9301 + 49297; return () => ((x = (x * 9301 + 49297) % 233280) / 233280); };
const G = (x, y, s, inner, flip = false, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})">${inner}</g>`;
const floor = (hz, c, lines = '#00000022') => `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="${c}"/>` + Array.from({ length: 7 }, (_, i) => `<path d="M0 ${hz + 16 + i * i * 9} H1920" stroke="${lines}" stroke-width="4"/>`).join('');

// ---------- props ----------
const loaf = (x, y, s = 1, c = '#C98A44') => G(x, y, s, `<path d="M-46 0 Q-50 -34 0 -38 Q50 -34 46 0Z" fill="${c}" ${OL(4)}/><path d="M-22 -30 l10 18 M0 -34 l10 20 M22 -30 l10 18" stroke="${shade(c, -0.25)}" stroke-width="5" stroke-linecap="round"/>`);
const flourSack = (x, y, s = 1) => G(x, y, s, `<path d="M-60 0 Q-70 -110 -40 -150 L40 -150 Q70 -110 60 0Z" fill="#EDE4CE" ${OL()}/><path d="M-40 -150 Q0 -175 40 -150" fill="none" ${OL(4)}/><text x="0" y="-60" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="30" fill="#5A4A3A">FLOUR</text>`);
export const N = {
  loaf, flourSack,
  oven: (x, y, s = 1, lit = true) => G(x, y, s, `<path d="M-260 0 V-300 Q-260 -420 0 -430 Q260 -420 260 -300 V0Z" fill="#9A4A34" ${OL()}/>` +
    Array.from({ length: 6 }, (_, r) => Array.from({ length: 6 }, (_, c) => `<rect x="${-250 + c * 85 + (r % 2) * 40}" y="${-60 - r * 60}" width="80" height="54" fill="none" stroke="#7A3424" stroke-width="3"/>`).join('')).join('') +
    `<path d="M-120 -40 V-170 Q-120 -230 0 -232 Q120 -230 120 -170 V-40Z" fill="${lit ? '#FF9A3A' : '#2A1A14'}" ${OL()}/>` + (lit ? `<path d="M-90 -40 Q-60 -120 -20 -60 Q0 -150 30 -60 Q70 -120 90 -40Z" fill="#FFD46A"/>` : '') +
    `<rect x="-150" y="-50" width="300" height="24" fill="#5A4A40" ${OL(4)}/>`),
  peel: (x, y, s = 1, rot = 0) => G(x, y, s, `<rect x="-6" y="-260" width="12" height="260" fill="#C9A06A" ${OL(3)}/><path d="M-50 -330 H50 L40 -260 H-40Z" fill="#D8B47A" ${OL(4)}/>`, false, rot),
  diploma: (x, y, s = 1, rot = -6) => G(x, y, s, `<rect x="-140" y="-90" width="280" height="180" fill="#F4ECD6" ${OL()}/><text x="0" y="-30" text-anchor="middle" font-family="Playfair" font-weight="900" font-size="30" fill="#5A2A1E">UNIVERSITY</text><text x="0" y="8" text-anchor="middle" font-family="Playfair" font-size="24" fill="#5A2A1E">of CHICAGO · 1925</text><path d="M-90 40 H90" stroke="#8A7A64" stroke-width="3"/><circle cx="90" cy="60" r="26" fill="#A8282A" ${OL(3)}/><path d="M80 82 l-10 30 M100 82 l10 30" stroke="#A8282A" stroke-width="10"/>`, false, rot),
  headset: (x, y, s = 1) => G(x, y, s, `<path d="M-60 0 Q-64 -80 0 -84 Q64 -80 60 0" fill="none" ${OL(10)}/><rect x="-80" y="-20" width="34" height="50" rx="12" fill="#2A2A30" ${OL(4)}/><rect x="46" y="-20" width="34" height="50" rx="12" fill="#2A2A30" ${OL(4)}/>`),
  junction: (x, y, s = 1) => G(x, y, s, `<rect x="-130" y="-170" width="260" height="340" rx="8" fill="#6A6A64" ${OL()}/><rect x="-110" y="-150" width="220" height="300" fill="#4A4A46" ${OL(3)}/>` +
    Array.from({ length: 10 }, (_, i) => `<circle cx="${-80 + (i % 5) * 40}" cy="${-110 + Math.floor(i / 5) * 60}" r="9" fill="#C9A24A" ${OL(2)}/>`).join('') +
    [['#C9302A', -80], ['#2E5A9A', -40], ['#E8C24A', 0], ['#3A8A4A', 40]].map(([c, dx]) => `<path d="M${dx} -100 Q${dx + 10} 40 ${dx * 2} 320" fill="none" stroke="${c}" stroke-width="7"/>`).join('')),
  still: (x, y, s = 1, smoke = true) => G(x, y, s, `<path d="M-90 0 Q-130 -40 -110 -130 Q-60 -200 0 -200 Q60 -200 110 -130 Q130 -40 90 0Z" fill="#C87A3A" ${OL()}/><path d="M-60 -150 Q-20 -175 40 -160" fill="none" stroke="#F0B070" stroke-width="10" stroke-linecap="round"/>` +
    `<rect x="-30" y="-250" width="60" height="56" fill="#B86A2E" ${OL(4)}/><path d="M20 -236 Q200 -260 240 -140" fill="none" ${OL(14)}/><path d="M20 -236 Q200 -260 240 -140" fill="none" stroke="#C87A3A" stroke-width="7"/>` +
    `<rect x="190" y="-140" width="120" height="140" rx="10" fill="#6A4A2E" ${OL()}/><path d="M190 -100 H310 M190 -50 H310" stroke="#4A3220" stroke-width="5"/>` +
    `<path d="M-110 0 L-80 40 M110 0 L80 40" ${OL(8)}/><path d="M-70 40 Q-40 10 0 36 Q40 10 70 40Z" fill="#FF8A3A" ${OL(3)}/>` + (smoke ? `<path d="M0 -260 Q-30 -320 10 -360 Q50 -400 10 -460" fill="none" stroke="#D8D2C8" stroke-width="22" stroke-linecap="round" opacity=".55"/>` : '')),
  jug: (x, y, s = 1) => G(x, y, s, `<path d="M-40 0 Q-56 -60 -30 -90 L-16 -110 H16 L30 -90 Q56 -60 40 0Z" fill="#D8C8A8" ${OL()}/><rect x="-14" y="-128" width="28" height="20" fill="#7A5A3A" ${OL(3)}/><text x="0" y="-36" text-anchor="middle" font-family="Anton" font-size="34" fill="#3A2A20">XXX</text>`),
  postcard: (x, y, s = 1, rot = -5, text = 'I WILL SEE YOU') => G(x, y, s, `<rect x="-190" y="-120" width="380" height="240" fill="#EDE4CC" ${OL()}/><path d="M40 -100 V100" stroke="#8A7A64" stroke-width="3"/><rect x="110" y="-100" width="60" height="70" fill="#C9302A" ${OL(3)}/><path d="M60 0 H170 M60 40 H170 M60 80 H150" stroke="#8A7A64" stroke-width="3"/>` +
    `<text x="-75" y="-40" text-anchor="middle" font-family="Playfair" font-style="italic" font-weight="700" font-size="26" fill="#5A1E16">${text}</text><path d="M-160 0 Q-120 -10 -80 4 T0 0 M-160 40 Q-110 30 -60 44 T10 36" fill="none" stroke="#5A1E16" stroke-width="3"/>`, false, rot),
  book: (x, y, s = 1, rot = -4) => G(x, y, s, `<rect x="-150" y="-210" width="300" height="420" rx="6" fill="#1E1E22" ${OL()}/><rect x="-150" y="-210" width="30" height="420" fill="#2E2E34" ${OL(4)}/>` +
    `<text x="15" y="-110" text-anchor="middle" font-family="Anton" font-size="40" fill="#E8D49A">THE</text><text x="15" y="-40" text-anchor="middle" font-family="Anton" font-size="56" fill="#C9302A">UNTOUCH-</text><text x="15" y="20" text-anchor="middle" font-family="Anton" font-size="56" fill="#C9302A">ABLES</text>` +
    `<path d="M-90 70 H120" stroke="#E8D49A" stroke-width="3"/><text x="15" y="130" text-anchor="middle" font-family="Oswald" font-size="26" fill="#E8D49A">ELIOT NESS</text><text x="15" y="166" text-anchor="middle" font-family="Oswald" font-size="20" fill="#B8A87A">with OSCAR FRALEY</text>`, false, rot),
  typewriter: (x, y, s = 1) => G(x, y, s, `<path d="M-170 0 L-150 -110 H150 L170 0Z" fill="#2A2A30" ${OL()}/><rect x="-130" y="-150" width="260" height="44" rx="14" fill="#3A3A42" ${OL(4)}/><rect x="-100" y="-260" width="200" height="120" fill="#F6F0E0" ${OL(4)}/><path d="M-70 -230 H70 M-70 -205 H50 M-70 -180 H60" stroke="#8A8478" stroke-width="3"/>` +
    Array.from({ length: 3 }, (_, r) => Array.from({ length: 9 }, (_, c) => `<circle cx="${-120 + c * 30 + r * 8}" cy="${-80 + r * 26}" r="10" fill="#E9E2D2" ${OL(2)}/>`).join('')).join('')),
  polygraph: (x, y, s = 1) => G(x, y, s, `<rect x="-200" y="-150" width="400" height="150" rx="10" fill="#5A4A3A" ${OL()}/><rect x="-170" y="-130" width="340" height="80" fill="#F4ECD6" ${OL(3)}/><path d="M-160 -100 l30 -12 l20 30 l25 -40 l20 44 l25 -30 l30 22 l20 -40 l25 50 l30 -24 l25 10" fill="none" stroke="#C9302A" stroke-width="4"/><path d="M-160 -70 q40 -16 80 0 t80 0 t80 0 t80 0" fill="none" stroke="#2E4A8A" stroke-width="4"/>` +
    [-140, -90, 90, 140].map(dx => `<circle cx="${dx}" cy="-24" r="14" fill="#C9A24A" ${OL(3)}/>`).join('')),
  radio: (x, y, s = 1) => G(x, y, s, `<rect x="-110" y="-150" width="220" height="150" rx="14" fill="#6A4A2E" ${OL()}/><rect x="-90" y="-130" width="110" height="80" rx="40" fill="#C9A06A" ${OL(3)}/><circle cx="60" cy="-110" r="18" fill="#3A2A20" ${OL(3)}/><circle cx="60" cy="-60" r="18" fill="#3A2A20" ${OL(3)}/><path d="M-60 -150 L-100 -260 M40 -150 L90 -270" ${OL(5)}/>`),
  pattyBox: (x, y, s = 1) => G(x, y, s, `<path d="M-160 0 V-150 L-120 -190 H200 L160 -150 V0Z" fill="#D8C8A8" ${OL()}/><path d="M-160 -150 H160 L200 -190 M160 -150 V0" fill="none" ${OL(4)}/><text x="0" y="-80" text-anchor="middle" font-family="Anton" font-size="44" fill="#A8282A">FROZEN</text><text x="0" y="-30" text-anchor="middle" font-family="Anton" font-size="36" fill="#3A2A20">BURGER PATTIES</text>`),
  safeBox: (x, y, s = 1) => G(x, y, s, `<rect x="-150" y="-300" width="300" height="300" rx="10" fill="#3A4A44" ${OL()}/><rect x="-120" y="-270" width="240" height="240" rx="6" fill="#4A5A54" ${OL(4)}/><circle cx="0" cy="-150" r="56" fill="#C9C4BC" ${OL(4)}/><circle cx="0" cy="-150" r="14" fill="${INK}"/><path d="M0 -206 V-190 M56 -150 H40 M-56 -150 H-40" ${OL(3)}/>`),
  ballotBoard: (x, y, s = 1) => G(x, y, s, `<rect x="-300" y="-220" width="600" height="300" fill="#F4ECD6" ${OL()}/><text x="0" y="-160" text-anchor="middle" font-family="Anton" font-size="44" fill="#1E1E22">CLEVELAND MAYOR · 1947</text>` +
    `<text x="-270" y="-80" font-family="Oswald" font-weight="700" font-size="48" fill="#1E1E22">BURKE</text><rect x="-60" y="-120" width="320" height="50" fill="#2E4A8A" ${OL(3)}/>` +
    `<text x="-270" y="20" font-family="Oswald" font-weight="700" font-size="48" fill="#1E1E22">NESS</text><rect x="-60" y="-20" width="160" height="50" fill="#C9302A" ${OL(3)}/>`),
  urn: (x, y, s = 1) => G(x, y, s, `<path d="M-60 0 Q-90 -90 -50 -150 L-40 -180 H40 L50 -150 Q90 -90 60 0Z" fill="#6A6A70" ${OL()}/><rect x="-46" y="-210" width="92" height="34" rx="8" fill="#5A5A60" ${OL(4)}/><path d="M-60 -90 H60" stroke="#C9A24A" stroke-width="6"/>`),
  phone: (x, y, s = 1) => G(x, y, s, `<rect x="-14" y="-200" width="28" height="200" fill="#1E1E22" ${OL(4)}/><ellipse cx="0" cy="0" rx="70" ry="22" fill="#1E1E22" ${OL(4)}/><path d="M-20 -200 Q-26 -250 0 -256 Q26 -250 20 -200Z" fill="#1E1E22" ${OL(4)}/><path d="M60 -140 q30 -30 0 -60" fill="none" ${OL(6)}/><rect x="50" y="-230" width="30" height="110" rx="12" fill="#1E1E22" ${OL(4)}/>`),
  steelTruck: (x, y, s = 1, flip = false) => G(x, y, s, // 1930 ten-ton truck, side view, heavy steel bumper at the front (right)
    `<rect x="-520" y="-330" width="560" height="250" fill="#5A5A50" ${OL()}/>` + Array.from({ length: 6 }, (_, i) => `<path d="M${-500 + i * 90} -320 V-90" stroke="#4A4A42" stroke-width="5"/>`).join('') +
    `<path d="M50 -90 V-300 H230 L300 -200 H380 Q420 -200 420 -160 V-90Z" fill="#2E4A3A" ${OL()}/><path d="M80 -280 H210 L260 -200 H80Z" fill="#9FB8C8" ${OL(4)}/>` +
    `<rect x="300" y="-190" width="110" height="80" fill="#24342A" ${OL(4)}/>` + Array.from({ length: 5 }, (_, i) => `<path d="M${310 + i * 20} -185 V-115" stroke="#6A7A6A" stroke-width="4"/>`).join('') +
    `<rect x="-540" y="-100" width="980" height="34" fill="#2A2A2E" ${OL(4)}/><rect x="420" y="-170" width="70" height="120" rx="6" fill="#8A8E96" ${OL(6)}/><path d="M430 -150 H480 M430 -110 H480 M430 -70 H480" stroke="#5A5E66" stroke-width="5"/>` +
    [-400, -250, 300].map(wx => `<circle cx="${wx}" cy="-50" r="62" fill="#1E1E22" ${OL()}/><circle cx="${wx}" cy="-50" r="26" fill="#6A6A70" ${OL(4)}/>`).join(''), flip),
  bigDoors: (x, y, s = 1, smashed = false) => G(x, y, s, smashed
    ? `<rect x="-300" y="-520" width="600" height="520" fill="#FFF0C0"/><path d="M-300 -520 L-420 -460 L-430 40 L-300 0Z" fill="#7A5A3A" ${OL()}/><path d="M300 -520 L440 -440 L460 60 L300 0Z" fill="#7A5A3A" ${OL()}/>` +
      `<path d="M-420 -300 L-340 -330 M-425 -150 L-330 -170 M440 -300 L330 -330 M450 -140 L330 -160" stroke="#5A3E26" stroke-width="10"/><path d="M-260 -40 l40 -60 l20 50 M200 -30 l30 -70 l40 60" fill="#7A5A3A" ${OL(4)}/>`
    : `<rect x="-300" y="-520" width="600" height="520" fill="#7A5A3A" ${OL()}/><path d="M0 -520 V0" ${OL(6)}/><path d="M-300 -520 L0 0 M0 -520 L-300 0 M300 -520 L0 0 M0 -520 L300 0" stroke="#5A3E26" stroke-width="12"/><rect x="-24" y="-290" width="48" height="60" fill="#3A3A40" ${OL(4)}/>`),
};

// ---------- places ----------
export function bakery(o = {}) { // Norwegian family bakery, Roseland, 1900s
  const hz = o.horizon ?? 760, mode = o.mode || 'day';
  let s = `<rect width="1920" height="${hz}" fill="#D8C29A"/>` + Array.from({ length: 24 }, (_, i) => `<path d="M${i * 80} 0 V${hz}" stroke="#C9B088" stroke-width="3"/>`).join('');
  s += `<rect y="${hz - 160}" width="1920" height="160" fill="#8A6040"/>`;
  s += N.oven(1450, hz, 1, mode !== 'cold');
  for (let row = 0; row < 3; row++) { const y = 220 + row * 140; s += `<rect x="80" y="${y}" width="800" height="18" fill="#6A4A2E" ${OL(3)}/>`; for (let k = 0; k < 7; k++) s += loaf(150 + k * 110, y, 1, ['#C98A44', '#B87436', '#D89A52'][(k + row) % 3]); }
  s += `<rect x="560" y="40" width="440" height="90" rx="8" fill="#2E3A5A" ${OL(4)}/><text x="780" y="104" text-anchor="middle" font-family="Playfair" font-weight="900" font-size="54" fill="#F6E7B8">BAKERY</text>`;
  s += floor(hz, '#8A6844');
  s += flourSack(1100, hz + 40, 1) + flourSack(1000, hz + 60, 0.85);
  return s;
}
export function quad(o = {}) { // gothic university quad (generic), graduation day
  const mode = o.mode || 'day', hz = o.horizon ?? 700;
  let s = sky(mode, { sun: mode === 'day' ? [1650, 150] : null, clouds: true });
  const stone = '#B8AC94';
  s += `<rect x="260" y="200" width="1400" height="${hz - 200}" fill="${stone}" ${OL()}/>`;
  s += [260, 760, 1160, 1660].map(x => `<path d="M${x - 60} ${hz} V160 L${x} 60 L${x + 60} 160 V${hz}Z" fill="${shade(stone, -0.08)}" ${OL()}/>`).join('');
  for (let i = 0; i < 8; i++) { const x = 360 + i * 160; s += `<path d="M${x} ${hz - 60} V320 Q${x + 40} 260 ${x + 80} 320 V${hz - 60}Z" fill="${mode === 'day' ? '#4A5A6E' : '#F4C76A'}" ${OL(4)}/><path d="M${x + 40} 290 V${hz - 60} M${x} 440 H${x + 80}" stroke="${INK}" stroke-width="3"/>`; }
  s += `<path d="M840 ${hz} V420 Q960 300 1080 420 V${hz}Z" fill="#5A3A28" ${OL()}/>`;
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="#6E9A4A"/><path d="M760 ${hz} L1160 ${hz} L1500 1080 L420 1080Z" fill="#C9BCA0"/>`;
  return s;
}
export function brewery(o = {}) { // hidden brewery inside a warehouse: copper vats, pipes, barrels
  const hz = o.horizon ?? 800;
  let s = `<rect width="1920" height="${hz}" fill="#4A3E36"/>` + Array.from({ length: 14 }, (_, r) => Array.from({ length: 16 }, (_, c) => `<rect x="${c * 124 + (r % 2) * 62}" y="${r * 58}" width="118" height="52" fill="#54463C"/>`).join('')).join('');
  s += `<path d="M0 120 H1920 M0 160 H1920" stroke="#2A2420" stroke-width="18"/>`;
  [[360, 1.0], [860, 1.15], [1400, 1.0]].forEach(([x, k]) => {
    s += G(x, hz - 20, k, `<rect x="-180" y="-460" width="360" height="440" rx="30" fill="#B8703A" ${OL()}/><ellipse cx="0" cy="-460" rx="180" ry="40" fill="#C98A4A" ${OL()}/><path d="M-130 -400 V-60" stroke="#E0A060" stroke-width="16" stroke-linecap="round" opacity=".7"/>` +
      [-300, -160].map(dy => `<rect x="-186" y="${dy}" width="372" height="18" fill="#7A4A24" ${OL(3)}/>`).join('') + `<path d="M0 -500 V-640" ${OL(16)}/><path d="M0 -500 V-640" stroke="#8A5A30" stroke-width="8"/><path d="M-200 -20 L-170 0 M200 -20 L170 0" ${OL(10)}/>`);
  });
  s += `<path d="M0 260 H1920" ${OL(18)}/><path d="M0 260 H1920" stroke="#8A5A30" stroke-width="10"/>`;
  s += floor(hz, '#4A443E');
  if (o.beer) s += `<path d="M300 ${hz + 60} Q900 ${hz + 20} 1600 ${hz + 120} L1700 1080 L200 1080Z" fill="#C98A3A" opacity=".55"/>`;
  return s;
}
export function warehouseFront(o = {}) { // South Wabash: brick warehouse with the fake trucking sign
  const mode = o.mode || 'night', hz = o.horizon ?? 820;
  let s = sky(mode, {}) + skyline(mode, { y: 420, tall: 300 });
  s += `<rect x="200" y="120" width="1520" height="${hz - 120}" fill="#7A4A36" ${OL()}/>` + Array.from({ length: 22 }, (_, r) => `<path d="M200 ${140 + r * 32} H1720" stroke="#6A3E2C" stroke-width="3"/>`).join('');
  s += `<rect x="460" y="170" width="1000" height="100" fill="#EDE4CC" ${OL()}/><text x="960" y="240" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="56" fill="#3A2A20">OLD RELIABLE TRUCKING CO.</text>`;
  s += [320, 1500].map(x => `<rect x="${x}" y="330" width="100" height="140" fill="${mode === 'night' ? '#F4C76A' : '#3A4E66'}" ${OL(4)}/>`).join('');
  s += N.bigDoors(960, hz, 1, !!o.smashed);
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="${mode === 'night' ? '#22252C' : '#5A5652'}"/><rect y="${hz}" width="1920" height="24" fill="#6A6460" ${OL(3)}/>`;
  return s;
}
export function basement(o = {}) { // cold basement where the wiretap men listen
  const hz = o.horizon ?? 780;
  let s = `<rect width="1920" height="${hz}" fill="#5E5E5A"/>` + Array.from({ length: 9 }, (_, r) => Array.from({ length: 9 }, (_, c) => `<rect x="${c * 220 + (r % 2) * 110 - 40}" y="${r * 90}" width="212" height="84" fill="#666662" ${OL(2)}/>`).join('')).join('');
  s += `<path d="M0 90 H1920 M0 150 H1920" ${OL(22)}/><path d="M0 90 H1920 M0 150 H1920" stroke="#7A7A80" stroke-width="12"/>`;
  s += `<rect x="1550" y="140" width="220" height="110" fill="#2A3040" ${OL(4)}/><rect x="1550" y="140" width="220" height="110" fill="#3A4A6A" opacity=".5"/>`;
  s += N.junction(330, 400, 1);
  s += floor(hz, '#4A4A46');
  return s;
}
export function station(o = {}) { // Dearborn Station platform: long passenger train, clock, roof trusses
  const hz = o.horizon ?? 760;
  let s = `<rect width="1920" height="${hz}" fill="#5A5048"/>`;
  s += Array.from({ length: 7 }, (_, i) => `<path d="M${i * 320} 0 L${i * 320 + 160} 220 L${i * 320 + 320} 0" fill="none" stroke="#3A322C" stroke-width="12"/>`).join('') + `<rect y="210" width="1920" height="20" fill="#3A322C"/>`;
  s += `<circle cx="1660" cy="330" r="70" fill="#F4ECD6" ${OL()}/><path d="M1660 330 V285 M1660 330 L1690 345" ${OL(6)}/>`;
  // train cars
  for (let i = 0; i < 3; i++) { const x = -100 + i * 760; s += `<rect x="${x}" y="360" width="720" height="300" rx="16" fill="#2E3A30" ${OL()}/><rect x="${x}" y="360" width="720" height="40" fill="#24302A"/>` + Array.from({ length: 6 }, (_, k) => `<rect x="${x + 40 + k * 110}" y="420" width="80" height="90" rx="6" fill="#F4C76A" ${OL(4)}/>`).join('') + `<rect x="${x}" y="600" width="720" height="16" fill="#C9A24A"/><text x="${x + 360}" y="580" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="34" fill="#C9A24A">DIXIE FLYER</text>`; }
  s += `<rect y="660" width="1920" height="${hz - 660}" fill="#2A2420"/>`;
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="#8A8278"/><rect y="${hz}" width="1920" height="22" fill="#E8C24A" ${OL(3)}/>`;
  return s;
}
export function hills(o = {}) { // Appalachian moonshine hills, wooded
  const mode = o.mode || 'day', hz = o.horizon ?? 700;
  let s = sky(mode, { sun: mode === 'day' ? [1600, 160] : null, clouds: true });
  s += `<path d="M0 ${hz - 260} Q400 ${hz - 420} 800 ${hz - 280} T1920 ${hz - 300} V${hz} H0Z" fill="${mode === 'night' ? '#1E2A3A' : '#6A8A6A'}"/>`;
  s += `<path d="M0 ${hz - 120} Q500 ${hz - 260} 1000 ${hz - 140} T1920 ${hz - 160} V${hz} H0Z" fill="${mode === 'night' ? '#18241E' : '#4A6A3A'}"/>`;
  const r = R(o.seed || 7);
  for (let i = 0; i < 22; i++) { const x = r() * 1920, y = hz - 40 - r() * 160, h = 140 + r() * 120; s += `<path d="M${x} ${y - h} L${x - h * 0.3} ${y} H${x + h * 0.3}Z" fill="${mode === 'night' ? '#122018' : shade('#2E5A2E', r() * 0.15)}" ${OL(3)}/>`; }
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="${mode === 'night' ? '#2A2418' : '#6A5A3A'}"/>` + Array.from({ length: 12 }, () => `<ellipse cx="${r() * 1920}" cy="${hz + 40 + r() * 300}" rx="${30 + r() * 50}" ry="8" fill="#00000022"/>`).join('');
  return s;
}
export function cityHall(o = {}) { // Cleveland City Hall office: tall windows over Lake Erie
  const hz = o.horizon ?? 780, mode = o.mode || 'day';
  let s = `<rect width="1920" height="${hz}" fill="#6A5440"/>` + Array.from({ length: 12 }, (_, i) => `<rect x="${i * 160 + 10}" y="40" width="140" height="${hz - 200}" fill="#74604A" ${OL(2)}/>`).join('');
  s += `<rect x="1100" y="110" width="700" height="470" fill="${mode === 'night' ? '#1A2238' : '#9FC4DE'}" ${OL()}/>`;
  s += `<rect x="1100" y="${mode === 'night' ? 400 : 400}" width="700" height="180" fill="${mode === 'night' ? '#14304A' : '#3A7AA0'}"/><rect x="1100" y="396" width="700" height="8" fill="#FFF" opacity=".35"/>`;
  s += `<path d="M1333 110 V580 M1566 110 V580 M1100 340 H1800" ${OL(8)}/>`;
  s += `<rect x="420" y="220" width="300" height="220" fill="#F4ECD6" ${OL()}/><text x="570" y="290" text-anchor="middle" font-family="Playfair" font-weight="900" font-size="30" fill="#3A2A20">CITY OF</text><text x="570" y="340" text-anchor="middle" font-family="Playfair" font-weight="900" font-size="36" fill="#3A2A20">CLEVELAND</text><path d="M480 380 H660" stroke="#8A7A64" stroke-width="4"/>`;
  s += `<rect x="820" y="140" width="30" height="300" fill="#4A3A2A" ${OL(3)}/><path d="M850 150 H1020 Q1000 200 1020 250 H850Z" fill="#2E4A8A" ${OL(4)}/>` + [0, 1, 2].map(k => `<path d="M850 ${165 + k * 30} H${1010 - k * 6}" stroke="#F4ECD6" stroke-width="10"/>`).join('');
  s += floor(hz, '#4A3424');
  return s;
}
export function shantytown(o = {}) { // shacks in a rail ravine under a bridge; o.fire burns them
  const mode = o.mode || 'night', hz = o.horizon ?? 720;
  let s = sky(mode, {}) + skyline(mode, { y: 360, tall: 260 });
  s += `<path d="M0 220 H1920 V270 H0Z" fill="#3A3A44" ${OL()}/>` + Array.from({ length: 8 }, (_, i) => `<path d="M${i * 280 + 40} 270 V${hz - 60}" stroke="#2E2E36" stroke-width="40"/><path d="M${i * 280 + 40} 270 V${hz - 60}" ${OL(3)}/>`).join('');
  s += `<path d="M0 ${hz - 140} Q600 ${hz - 220} 1100 ${hz - 120} T1920 ${hz - 150} V${hz} H0Z" fill="${mode === 'night' ? '#2A2A24' : '#6A6448'}"/>`;
  const r = R(o.seed || 5), cols = ['#6A5A48', '#7A6A54', '#5A4E44', '#8A7458'];
  for (let i = 0; i < 9; i++) { const x = 60 + i * 210 + r() * 40, w = 150 + r() * 50, h = 110 + r() * 60, y = hz - 10 + r() * 30;
    s += `<path d="M${x} ${y} V${y - h} L${x + w * 0.5} ${y - h - 40} L${x + w} ${y - h + 10} V${y}Z" fill="${cols[i % 4]}" ${OL(4)}/><path d="M${x - 10} ${y - h + 4} L${x + w * 0.5} ${y - h - 46} L${x + w + 12} ${y - h + 14}" fill="none" stroke="#3A3A3E" stroke-width="14"/><rect x="${x + w * 0.35}" y="${y - h * 0.6}" width="${w * 0.3}" height="${h * 0.6}" fill="#2A2018" ${OL(3)}/>`;
    if (o.fire && i % 2 === 0) s += `<path d="M${x + 10} ${y - h} Q${x + 40} ${y - h - 180} ${x + w * 0.5} ${y - h - 90} Q${x + w * 0.7} ${y - h - 220} ${x + w - 10} ${y - h}Z" fill="#FF8A2A" opacity=".9"/><path d="M${x + 40} ${y - h} Q${x + w * 0.5} ${y - h - 120} ${x + w - 40} ${y - h}Z" fill="#FFD46A"/>`; }
  s += `<rect y="${hz + 30}" width="1920" height="${1050 - hz}" fill="${mode === 'night' ? '#1E1E1A' : '#5A5440'}"/>`;
  s += `<path d="M0 ${hz + 160} H1920 M0 ${hz + 200} H1920" stroke="#5A5A60" stroke-width="10"/>` + Array.from({ length: 24 }, (_, i) => `<rect x="${i * 84}" y="${hz + 150}" width="20" height="64" fill="#4A3A2A"/>`).join('');
  return s;
}
export function townPA(o = {}) { // Coudersport-type small town main street with hills behind
  const mode = o.mode || 'day', hz = o.horizon ?? 800;
  let s = sky(mode, { sun: mode === 'day' ? [1650, 150] : null, clouds: true });
  s += `<path d="M0 420 Q480 260 960 380 T1920 360 V${hz} H0Z" fill="${mode === 'dusk' ? '#5A4A5A' : '#5A7A4A'}"/>`;
  const r = R(o.seed || 2), cols = ['#E8DCC4', '#C9A07A', '#B8C4CE', '#D8B48A', '#9AB08A'];
  for (let i = 0; i < 6; i++) { const x = 40 + i * 320, w = 280, h = 280 + r() * 120, c = cols[i % 5];
    s += `<rect x="${x}" y="${hz - 80 - h}" width="${w}" height="${h}" fill="${c}" ${OL()}/><path d="M${x - 10} ${hz - 80 - h} L${x + w / 2} ${hz - 160 - h} L${x + w + 10} ${hz - 80 - h}Z" fill="${shade(c, -0.35)}" ${OL()}/>` +
      [0, 1].map(k => `<rect x="${x + 40 + k * 130}" y="${hz - h + 10}" width="70" height="90" fill="${mode === 'day' ? '#3A4E66' : '#F4C76A'}" ${OL(3)}/>`).join('') + `<rect x="${x + 100}" y="${hz - 190}" width="80" height="110" fill="#5A3A28" ${OL(3)}/>`; }
  s += `<rect y="${hz - 80}" width="1920" height="40" fill="#8A8478" ${OL(3)}/><rect y="${hz - 40}" width="1920" height="${1120 - hz}" fill="#5A5652"/>`;
  if (o.sign) s += `<rect x="760" y="${hz - 470}" width="400" height="80" fill="#2E4A3A" ${OL(4)}/><text x="960" y="${hz - 414}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="44" fill="#F6E7B8">${o.sign}</text>`;
  return s;
}
export function kitchen(o = {}) { // 1950s kitchen with a sink under a window
  const hz = o.horizon ?? 760, mode = o.mode || 'day';
  let s = `<rect width="1920" height="${hz}" fill="#D8E2D2"/>` + Array.from({ length: 12 }, (_, r) => Array.from({ length: 30 }, (_, c) => `<rect x="${c * 66}" y="${360 + r * 40}" width="62" height="36" fill="#E8EEE4"/>`).join('')).join('');
  s += `<rect x="780" y="110" width="420" height="300" fill="${mode === 'night' ? '#1A2238' : '#9FC4DE'}" ${OL()}/><path d="M990 110 V410 M780 260 H1200" ${OL(6)}/><path d="M760 100 Q800 200 780 300 L760 300Z M1220 100 Q1180 200 1200 300 L1220 300Z" fill="#C9302A" ${OL(3)}/>`;
  s += `<rect x="560" y="470" width="860" height="${hz - 470}" fill="#F2F2EC" ${OL()}/><rect x="540" y="450" width="900" height="34" fill="#E9E2D2" ${OL(4)}/><rect x="840" y="456" width="300" height="22" fill="#9AA0A8" ${OL(3)}/><path d="M990 450 V400 Q990 380 1020 380" fill="none" ${OL(10)}/>`;
  s += [600, 760, 1180, 1300].map(x => `<rect x="${x}" y="520" width="110" height="${hz - 560}" fill="#E8EEE4" ${OL(3)}/>`).join('');
  s += `<rect x="1520" y="180" width="300" height="${hz - 180}" rx="30" fill="#F2F2EC" ${OL()}/><path d="M1520 420 H1820" ${OL(4)}/><rect x="1780" y="260" width="16" height="100" rx="6" fill="#9AA0A8" ${OL(3)}/>`;
  s += `<rect x="120" y="140" width="320" height="180" fill="#C9A06A" ${OL()}/>` + [0, 1, 2].map(k => `<rect x="${150 + k * 100}" y="160" width="70" height="140" fill="#E9E2D2" ${OL(3)}/>`).join('');
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="#E8E2D2"/>` + Array.from({ length: 30 }, (_, i) => Array.from({ length: 5 }, (_, r) => (i + r) % 2 ? `<rect x="${i * 66}" y="${hz + r * 66}" width="66" height="66" fill="#C9302A" opacity=".55"/>` : '').join('')).join('');
  return s;
}
export function pond(o = {}) { // quiet cemetery pond (Lake View–style), trees, a stone
  const mode = o.mode || 'day', hz = o.horizon ?? 620;
  let s = sky(mode, { sun: mode === 'dusk' ? [1500, 380] : mode === 'day' ? [1600, 160] : null, clouds: true });
  s += `<path d="M0 ${hz - 120} Q480 ${hz - 200} 960 ${hz - 130} T1920 ${hz - 140} V${hz} H0Z" fill="${mode === 'dusk' ? '#4A5A3A' : '#5A7A4A'}"/>`;
  const r = R(4);
  for (let i = 0; i < 9; i++) { const x = r() * 1920, y = hz - 60, h = 200 + r() * 160; s += `<rect x="${x - 10}" y="${y - h * 0.4}" width="20" height="${h * 0.4 + 20}" fill="#4A3424" ${OL(3)}/><ellipse cx="${x}" cy="${y - h * 0.6}" rx="${h * 0.32}" ry="${h * 0.36}" fill="${shade(mode === 'dusk' ? '#3A5A2E' : '#4A7A3A', r() * 0.2 - 0.1)}" ${OL(4)}/>`; }
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="${mode === 'dusk' ? '#5A6A3A' : '#6E9A4A'}"/>`;
  s += `<ellipse cx="960" cy="${hz + 200}" rx="760" ry="150" fill="${mode === 'dusk' ? '#C88A5A' : '#5A9AC0'}" ${OL()}/><ellipse cx="960" cy="${hz + 190}" rx="600" ry="90" fill="#FFFFFF" opacity=".18"/>`;
  s += [[300, hz + 380], [1640, hz + 360]].map(([x, y]) => `<path d="M${x - 50} ${y} V${y - 100} Q${x} ${y - 150} ${x + 50} ${y - 100} V${y}Z" fill="#A8A49C" ${OL(4)}/>`).join('');
  return s;
}
export function ravine(o = {}) { // Kingsbury Run at night: rail cut, fog, distant lights (nothing shown)
  const hz = o.horizon ?? 640;
  let s = sky('night', {}) + skyline('night', { y: 380, tall: 240 });
  s += `<path d="M0 ${hz - 200} L520 ${hz} L1400 ${hz} L1920 ${hz - 220} V1080 H0Z" fill="#1E2420"/><path d="M0 ${hz - 200} L520 ${hz} L1400 ${hz} L1920 ${hz - 220}" fill="none" ${OL(4)}/>`;
  s += `<path d="M700 ${hz} L300 1080 M1220 ${hz} L1620 1080" stroke="#6A6A70" stroke-width="12"/>` + Array.from({ length: 10 }, (_, i) => { const t = i / 9, y = hz + 20 + t * t * 420, w = 520 + t * 1300; return `<rect x="${960 - w / 2}" y="${y}" width="${w}" height="${8 + t * 18}" fill="#3A2E24"/>`; }).join('');
  return s;
}
