// Lived It kit: Bumpy Johnson, Charleston & Harlem 1905-1968 (Charleston street with live oaks, Harlem brownstones,
// jazz-club street, pool hall, numbers bank back room, YMCA-style brick front with a street chess table,
// Alcatraz island, three-tier cellhouse, police station, all-night restaurant, parade/funeral street, props).
// Own drawings, same flat thick-outline style as bgs.mjs.
import { INK, shade } from './chars.mjs';
import { sky, skyline } from './bgs.mjs';
const OL = (w = 5) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const R = (seed) => { let x = seed * 9301 + 49297; return () => ((x = (x * 9301 + 49297) % 233280) / 233280); };
const G = (x, y, s, inner, flip = false, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})">${inner}</g>`;
const floor = (hz, c, lines = '#00000022') => `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="${c}"/>` + Array.from({ length: 7 }, (_, i) => `<path d="M0 ${hz + 16 + i * i * 9} H1920" stroke="${lines}" stroke-width="4"/>`).join('');
const night = (m) => m === 'night' || m === 'dusk';

// ---------- props ----------
const slip = (x, y, s = 1, n = '7 2 4', rot = -5) => G(x, y, s, `<rect x="-90" y="-50" width="180" height="100" fill="#F4ECD6" ${OL(4)}/><text x="0" y="16" text-anchor="middle" font-family="Anton" font-size="52" fill="#2A2420">${n}</text><path d="M-70 34 H70" stroke="#B8A888" stroke-width="3"/>`, false, rot);
const chessBoard = (x, y, s = 1) => { let b = `<path d="M-220 0 L-160 -110 L160 -110 L220 0Z" fill="#E9DCC0" ${OL(4)}/>`; for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) if ((r + c) % 2) { const t = r / 4, t2 = (r + 1) / 4; const xl = (k, tt) => -220 + 60 * tt + (440 - 120 * tt) * k / 8; b += `<path d="M${xl(c, t)} ${-t * 110} L${xl(c + 1, t)} ${-t * 110} L${xl(c + 1, t2)} ${-t2 * 110} L${xl(c, t2)} ${-t2 * 110}Z" fill="#4A3424"/>`; }
  const piece = (px, py, c, k = 1) => `<g transform="translate(${px} ${py}) scale(${k})"><path d="M-12 0 Q-14 -14 -6 -20 Q-14 -30 0 -40 Q14 -30 6 -20 Q14 -14 12 0Z" fill="${c}" ${OL(3)}/></g>`;
  b += piece(-120, -20, '#F6F0E0') + piece(-60, -50, '#F6F0E0', 0.9) + piece(40, -30, '#1E1A18') + piece(110, -70, '#1E1A18', 0.85) + `<g transform="translate(0 -60) scale(1.4)"><path d="M-12 0 Q-14 -14 -6 -20 L-8 -40 H8 L6 -20 Q14 -14 12 0Z" fill="#1E1A18" ${OL(3)}/><path d="M0 -40 V-54 M-6 -48 H6" ${OL(3)}/></g>`;
  return G(x, y, s, b); };
const chessTable = (x, y, s = 1) => G(x, y, s, `<rect x="-200" y="-150" width="400" height="26" fill="#7A6A5A" ${OL(4)}/><rect x="-16" y="-124" width="32" height="124" fill="#5A4A3A" ${OL(4)}/><rect x="-90" y="-8" width="180" height="16" fill="#5A4A3A" ${OL(3)}/>` + chessBoard(0, -150, 0.7));
const turkey = (x, y, s = 1) => G(x, y, s, `<ellipse cx="0" cy="-10" rx="150" ry="22" fill="#E9E2D2" ${OL(4)}/><path d="M-110 -20 Q-120 -110 -20 -120 Q90 -124 110 -40 Q110 -20 90 -20Z" fill="#C9813A" ${OL()}/><path d="M-60 -90 Q-20 -110 30 -96" stroke="#E8B070" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M90 -40 Q150 -60 160 -90" ${OL(12)}/><path d="M90 -40 Q150 -60 160 -90" stroke="#D89A5A" stroke-width="6" fill="none"/><circle cx="162" cy="-96" r="12" fill="#F2EAD6" ${OL(3)}/>`);
const poem = (x, y, s = 1, rot = -4) => G(x, y, s, `<rect x="-150" y="-200" width="300" height="400" fill="#F4ECD6" ${OL(5)}/>` + Array.from({ length: 9 }, (_, i) => `<path d="M-110 ${-150 + i * 38} q${30 + (i * 37) % 60} -6 ${170 - (i * 23) % 80} 0" stroke="#4A3A60" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('') + `<g transform="translate(120 150) rotate(40)"><rect x="-8" y="-120" width="16" height="140" fill="#E8B83A" ${OL(3)}/><path d="M-8 20 L0 44 L8 20Z" fill="#E9C9A0" ${OL(3)}/></g>`, false, rot);
const plate = (x, y, s = 1) => G(x, y, s, `<ellipse cx="0" cy="0" rx="130" ry="30" fill="#F2EEE6" ${OL(4)}/><ellipse cx="-40" cy="-8" rx="50" ry="16" fill="#F0E2B0" ${OL(3)}/><path d="M10 -10 Q30 -46 70 -30 Q90 -20 70 -4 Q40 4 10 -10Z" fill="#B86A2A" ${OL(3)}/><path d="M66 -28 L96 -40" ${OL(8)}/><path d="M66 -28 L96 -40" stroke="#F2EAD6" stroke-width="4"/>` +
  `<g transform="translate(190 -6)"><path d="M-34 0 L-30 -60 H30 L34 0Z" fill="#F2EEE6" ${OL(4)}/><ellipse cx="0" cy="-60" rx="30" ry="8" fill="#5A3420" ${OL(3)}/><path d="M32 -46 q26 4 22 22 q-4 14 -26 10" fill="none" ${OL(4)}/><path d="M-10 -80 q-10 -20 4 -36 M10 -80 q-10 -20 4 -36" stroke="#E9E6E0" stroke-width="4" fill="none" opacity=".7"/></g>`);
const casket = (x, y, s = 1) => G(x, y, s, `<path d="M-330 0 L-360 -110 L-300 -170 L300 -170 L360 -110 L330 0Z" fill="#3A2418" ${OL()}/><path d="M-300 -170 L300 -170 L330 -130 L-330 -130Z" fill="#5A3A28" ${OL(4)}/><rect x="-280" y="-90" width="560" height="14" fill="#C9A24A" ${OL(3)}/>` + Array.from({ length: 5 }, (_, i) => `<circle cx="${-200 + i * 100}" cy="-190" r="34" fill="${['#E8E2F0', '#C9302A', '#F2EAD6', '#C9302A', '#E8E2F0'][i]}" ${OL(3)}/>`).join(''));
const wreath = (x, y, s = 1) => G(x, y, s, `<circle r="110" fill="none" stroke="#2E5A34" stroke-width="54"/><circle r="110" fill="none" ${OL(4)}/><circle r="84" fill="none" ${OL(4)}/>` + Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5; return `<circle cx="${Math.cos(a) * 110}" cy="${Math.sin(a) * 110}" r="16" fill="#F2EAD6" ${OL(3)}/>`; }).join('') + `<path d="M-30 100 L-60 200 L-20 180 M30 100 L60 200 L20 180" fill="none" stroke="#7A1E1E" stroke-width="16"/>`);
const tree = (x, y, s = 1, lit = true) => G(x, y, s, `<path d="M0 -420 L130 -200 L70 -200 L180 -40 L-180 -40 L-70 -200 L-130 -200Z" fill="#2E6A3A" ${OL()}/><rect x="-24" y="-40" width="48" height="50" fill="#6A4A2E" ${OL(4)}/>` + (lit ? [[-40, -280, '#FFD46A'], [50, -230, '#E84A3A'], [-80, -140, '#6AB0FF'], [90, -110, '#FFD46A'], [0, -170, '#E84A3A'], [-120, -70, '#FFD46A'], [130, -60, '#6AB0FF']].map(([cx, cy, c]) => `<circle cx="${cx}" cy="${cy}" r="12" fill="${c}" ${OL(2)}/>`).join('') : '') + `<path d="M0 -450 l10 22 24 2 -18 16 6 24 -22 -12 -22 12 6 -24 -18 -16 24 -2Z" fill="#FFD46A" ${OL(3)}/>`);
const banner = (x, y, w = 900, c = '#C9302A', txt = 'WELCOME HOME') => `<path d="M${x - w / 2} ${y} Q${x} ${y + 60} ${x + w / 2} ${y} L${x + w / 2} ${y + 110} Q${x} ${y + 170} ${x - w / 2} ${y + 110}Z" fill="${c}" ${OL(5)}/><text x="${x}" y="${y + 110}" text-anchor="middle" font-family="Anton" font-size="72" fill="#F6EEDC">${txt}</text>`;
const confetti = (seed = 4, n = 60) => { const r = R(seed); return Array.from({ length: n }, () => `<rect x="${r() * 1920}" y="${r() * 700}" width="14" height="22" fill="${['#E84A3A', '#FFD46A', '#6AB0FF', '#F2EAD6', '#5AC07A'][Math.floor(r() * 5)]}" transform="rotate(${r() * 90} ${0} ${0})" opacity=".9"/>`).join(''); };
const roofCops = (y = 300, xs = [180, 520, 1420, 1760]) => xs.map((x) => `<g transform="translate(${x} ${y})"><rect x="-22" y="-90" width="44" height="90" rx="10" fill="#14182A"/><circle cx="0" cy="-110" r="24" fill="#14182A"/><path d="M-30 -126 H30 L22 -146 H-22Z" fill="#14182A"/></g>`).join('');
const stool = (x, y, s = 1) => G(x, y, s, `<rect x="-8" y="-130" width="16" height="130" fill="#B8BCC4" ${OL(3)}/><ellipse cx="0" cy="-136" rx="46" ry="14" fill="#C9302A" ${OL(4)}/><ellipse cx="0" cy="0" rx="40" ry="10" fill="#8A8E96" ${OL(3)}/>`);
const adding = (x, y, s = 1) => G(x, y, s, `<path d="M-90 0 L-70 -90 L70 -90 L90 0Z" fill="#2A2A30" ${OL(4)}/>` + Array.from({ length: 12 }, (_, i) => `<circle cx="${-50 + (i % 4) * 33}" cy="${-70 + Math.floor(i / 4) * 22}" r="8" fill="#E9E2D2" ${OL(2)}/>`).join('') + `<path d="M90 -60 q40 -10 40 20" ${OL(6)}/><rect x="-40" y="-150" width="80" height="60" fill="#F4ECD6" ${OL(3)}/>`);
const nameplate = (x, y, s = 1, txt = '1117') => G(x, y, s, `<rect x="-120" y="-40" width="240" height="80" fill="#1E2024" ${OL(4)}/><text x="0" y="22" text-anchor="middle" font-family="Anton" font-size="60" fill="#F2EEE6">${txt}</text>`);
const boat = (x, y, s = 1) => G(x, y, s, `<path d="M-160 0 L160 0 L120 50 L-130 50Z" fill="#3A3A42" ${OL(4)}/><rect x="-40" y="-50" width="90" height="50" fill="#5A5A62" ${OL(4)}/>`);
export const H = { slip, chessBoard, chessTable, turkey, poem, plate, casket, wreath, tree, banner, confetti, roofCops, stool, adding, nameplate, boat };

// ---------- settings ----------
const oak = (x, y, s = 1) => G(x, y, s, `<path d="M-30 0 Q-20 -160 -60 -260 Q-180 -300 -320 -280 M-20 -200 Q60 -280 260 -300 M-40 -250 Q-30 -360 40 -420" fill="none" stroke="#4A3828" stroke-width="40" stroke-linecap="round"/><path d="M-30 0 Q-20 -160 -60 -260" fill="none" stroke="#5A4434" stroke-width="30"/>` +
  [[-280, -330, 130], [-120, -380, 150], [60, -440, 160], [220, -340, 140], [-20, -300, 120]].map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#3E5A34" ${OL(4)}/>`).join('') +
  Array.from({ length: 12 }, (_, i) => { const mx = -300 + i * 50; return `<path d="M${mx} ${-280 - (i % 3) * 30} q-6 60 4 110 q-8 40 0 80" stroke="#9AA28A" stroke-width="12" fill="none" stroke-linecap="round" opacity=".85"/>`; }).join(''));
const southHouse = (x, hz, w, c, porch = true) => `<rect x="${x}" y="${hz - 420}" width="${w}" height="420" fill="${c}" ${OL()}/>` + Array.from({ length: 10 }, (_, i) => `<path d="M${x} ${hz - 400 + i * 40} H${x + w}" stroke="${shade(c, -0.12)}" stroke-width="3"/>`).join('') +
  `<path d="M${x - 30} ${hz - 420} L${x + w / 2} ${hz - 560} L${x + w + 30} ${hz - 420}Z" fill="${shade(c, -0.35)}" ${OL()}/>` +
  [0.25, 0.75].map((k) => `<rect x="${x + w * k - 40}" y="${hz - 380}" width="80" height="110" fill="#3A4E66" ${OL(4)}/><rect x="${x + w * k - 60}" y="${hz - 380}" width="20" height="110" fill="#2E4A3A" ${OL(3)}/><rect x="${x + w * k + 40}" y="${hz - 380}" width="20" height="110" fill="#2E4A3A" ${OL(3)}/>`).join('') +
  (porch ? `<rect x="${x - 20}" y="${hz - 220}" width="${w + 40}" height="24" fill="${shade(c, 0.1)}" ${OL(4)}/>` + Array.from({ length: 5 }, (_, i) => `<rect x="${x + i * (w / 4) - 8}" y="${hz - 200}" width="16" height="200" fill="#F2EEE6" ${OL(3)}/>`).join('') + `<rect x="${x + w / 2 - 50}" y="${hz - 180}" width="100" height="180" fill="#5A3A28" ${OL(4)}/><rect x="${x - 20}" y="${hz - 70}" width="${w + 40}" height="16" fill="#F2EEE6" ${OL(3)}/>` : '');
export function charleston(o = {}) { // Charleston, SC, 1900s-1910s: dirt street, wooden houses with porches, live oaks with moss
  const mode = o.mode || 'day', hz = o.horizon ?? 800;
  let s = sky(mode, { sun: o.sun, moon: o.moon, clouds: true });
  s += `<rect y="${hz - 140}" width="1920" height="140" fill="#6A7A4A"/>`;
  s += southHouse(80, hz, 460, '#C9B89A') + southHouse(700, hz, 420, '#9AB0B8') + southHouse(1300, hz, 480, '#D8C28A');
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="#B89A6A"/>` + Array.from({ length: 6 }, (_, i) => `<path d="M${i * 340} ${hz + 60 + (i % 3) * 70} q140 -16 280 0" stroke="#9A7E52" stroke-width="6" fill="none"/>`).join('');
  s += oak(o.oak ?? 1720, hz + 30, 1.25) + oak(o.oak2 ?? 220, hz + 40, 1.05);
  return s;
}
export function brownstones(o = {}) { // Harlem row of brownstones with stoops and cornices; o.club adds a jazz-club marquee
  const mode = o.mode || 'day', hz = o.horizon ?? 800;
  let s = sky(mode, { moon: o.moon, sun: o.sun, clouds: o.clouds });
  s += skyline(mode, { y: hz - 560, tall: 220 });
  const r = R(o.seed || 5); let x = -30; let k = 0;
  while (x < 1960) {
    const w = 330, c = shade(o.wall || '#7A4A34', (r() - 0.5) * 0.18), top = hz - 640;
    s += `<rect x="${x}" y="${top}" width="${w}" height="640" fill="${c}" ${OL()}/><rect x="${x - 10}" y="${top - 30}" width="${w + 20}" height="40" fill="${shade(c, -0.3)}" ${OL(4)}/>` + Array.from({ length: 6 }, (_, i) => `<rect x="${x + 10 + i * 54}" y="${top + 10}" width="30" height="14" fill="${shade(c, -0.2)}"/>`).join('');
    for (let row = 0; row < 3; row++) for (let col = 0; col < 3; col++) { const wx = x + 40 + col * 95, wy = top + 70 + row * 140; const lit = night(mode) && r() < 0.5; s += `<rect x="${wx - 6}" y="${wy - 12}" width="78" height="14" fill="${shade(c, 0.25)}" ${OL(3)}/><rect x="${wx}" y="${wy}" width="66" height="100" fill="${lit ? '#F4C76A' : mode === 'night' ? '#1A2238' : '#3A4E66'}" ${OL(4)}/><path d="M${wx + 33} ${wy} V${wy + 100} M${wx} ${wy + 50} H${wx + 66}" stroke="${INK}" stroke-width="3"/>`; }
    // stoop
    const sx = x + w - 120;
    s += `<rect x="${sx - 10}" y="${hz - 230}" width="110" height="160" fill="#3A2418" ${OL(4)}/><path d="M${sx - 40} ${hz - 70} L${sx + 130} ${hz - 70} L${sx + 170} ${hz} L${sx - 80} ${hz}Z" fill="${shade(c, -0.1)}" ${OL(4)}/>` + Array.from({ length: 4 }, (_, i) => `<path d="M${sx - 40 - i * 10} ${hz - 70 + i * 18} H${sx + 130 + i * 10}" stroke="${INK}" stroke-width="3"/>`).join('');
    if (o.club && k === (o.clubAt ?? 2)) {
      s += `<rect x="${x + 10}" y="${hz - 330}" width="${w - 20}" height="90" fill="#2A1A2E" ${OL(5)}/><text x="${x + w / 2}" y="${hz - 266}" text-anchor="middle" font-family="Anton" font-size="64" fill="${night(mode) ? '#FFD46A' : '#C9A24A'}">${o.club}</text>` + Array.from({ length: 12 }, (_, i) => `<circle cx="${x + 26 + i * 25}" cy="${hz - 340}" r="8" fill="${night(mode) ? '#FFE08A' : '#E9E2D2'}" ${OL(2)}/>`).join('');
    }
    x += w; k++;
  }
  s += `<rect y="${hz}" width="1920" height="70" fill="${o.walk || '#8A8480'}" ${OL(4)}/><rect y="${hz + 70}" width="1920" height="${1080 - hz - 70}" fill="${mode === 'night' ? '#22252C' : '#5A5652'}"/>`;
  if (o.wet) s += `<rect y="${hz + 70}" width="1920" height="${1080 - hz - 70}" fill="#8AA0C0" opacity=".12"/>`;
  for (const lx of o.lamps || []) s += `<rect x="${lx - 9}" y="${hz - 430}" width="18" height="470" fill="#1A1A20" ${OL(3)}/><rect x="${lx - 22}" y="${hz - 460}" width="44" height="34" fill="#F4D58A" ${OL(4)}/>`;
  return s;
}
export function poolHall(o = {}) { // smoky pool hall: green tables, hanging lamps, cue rack
  const hz = o.horizon ?? 700;
  let s = `<rect width="1920" height="${hz}" fill="#4A3A2E"/>` + Array.from({ length: 16 }, (_, i) => `<path d="M${i * 130} 0 V${hz}" stroke="#3E3026" stroke-width="5"/>`).join('');
  s += `<rect x="180" y="200" width="300" height="300" fill="#5A4030" ${OL(4)}/>` + Array.from({ length: 8 }, (_, i) => `<path d="M${210 + i * 34} 230 V480" stroke="#C9A06A" stroke-width="8" stroke-linecap="round"/>`).join('');
  s += `<rect x="1300" y="160" width="420" height="260" fill="#2E2A28" ${OL(4)}/><path d="M1330 200 H1690 M1330 260 H1600 M1330 320 H1650" stroke="#E9E6DC" stroke-width="6" opacity=".6"/>`;
  s += floor(hz, '#3A2C22');
  return s;
}
export const poolTable = (x, y, s = 1, lamp = true) => G(x, y, s, `<path d="M-420 0 L-360 -130 L360 -130 L420 0Z" fill="#2E6A3E" ${OL()}/><path d="M-440 0 H440 V50 H-440Z" fill="#5A3420" ${OL()}/><rect x="-400" y="50" width="50" height="150" fill="#4A2A18" ${OL(4)}/><rect x="350" y="50" width="50" height="150" fill="#4A2A18" ${OL(4)}/>` +
  [[-120, -60, '#E8C24A'], [-60, -80, '#C9302A'], [0, -50, '#2E4A9A'], [80, -90, '#1E1A18'], [200, -40, '#F2EEE6']].map(([cx, cy, c]) => `<circle cx="${cx}" cy="${cy}" r="18" fill="${c}" ${OL(3)}/>`).join('') +
  (lamp ? `<path d="M0 -700 V-430" stroke="#1A1410" stroke-width="5"/><path d="M-200 -380 L-150 -440 H150 L200 -380Z" fill="#2E5A3A" ${OL(4)}/>` : ''));
export function numbersBank(o = {}) { // back room where the numbers slips are counted
  const hz = o.horizon ?? 720;
  let s = `<rect width="1920" height="${hz}" fill="#6A5A44"/>` + Array.from({ length: 20 }, (_, i) => `<path d="M0 ${i * 40} H1920" stroke="#5E5040" stroke-width="3"/>`).join('');
  s += `<rect x="1350" y="140" width="380" height="300" fill="#2A3040" ${OL(5)}/><rect x="1350" y="140" width="380" height="300" fill="#000" opacity=".25"/><path d="M1540 140 V440" ${OL(5)}/>`;
  s += `<rect x="200" y="160" width="700" height="320" fill="#3A2E24" ${OL(4)}/>` + Array.from({ length: 24 }, (_, i) => `<rect x="${220 + (i % 8) * 84}" y="${180 + Math.floor(i / 8) * 96}" width="70" height="40" fill="#F4ECD6" ${OL(2)}/>`).join('');
  s += floor(hz, '#4A3A2C');
  return s;
}
export function ymca(o = {}) { // big brick building on 135th Street (generic), tall arched windows, sidewalk
  const mode = o.mode || 'day', hz = o.horizon ?? 800;
  let s = sky(mode, { sun: o.sun, clouds: true });
  s += `<rect x="-20" y="80" width="1960" height="${hz - 80}" fill="#9A5A40" ${OL()}/>` + Array.from({ length: 30 }, (_, i) => `<path d="M-20 ${100 + i * 24} H1940" stroke="#8A4E36" stroke-width="3"/>`).join('');
  for (let row = 0; row < 3; row++) for (let c = 0; c < 8; c++) { const wx = 70 + c * 235, wy = 140 + row * 170; s += `<path d="M${wx} ${wy + 120} V${wy + 30} Q${wx + 55} ${wy - 20} ${wx + 110} ${wy + 30} V${wy + 120}Z" fill="${mode === 'night' ? '#F4C76A' : '#3A4E66'}" ${OL(4)}/><rect x="${wx - 10}" y="${wy + 118}" width="130" height="14" fill="#D8C8A8" ${OL(3)}/>`; }
  s += `<rect x="1560" y="${hz - 260}" width="280" height="260" fill="#3A2418" ${OL(5)}/><path d="M1560 ${hz - 260} Q1700 ${hz - 340} 1840 ${hz - 260}" fill="#D8C8A8" ${OL(4)}/>`;
  s += `<rect y="${hz}" width="1920" height="70" fill="#8A8480" ${OL(4)}/><rect y="${hz + 70}" width="1920" height="${1080 - hz - 70}" fill="#5A5652"/>`;
  return s;
}
export function alcatraz(o = {}) { // the island prison in the bay: cellhouse on top, lighthouse, water tower, fog, city far away
  const mode = o.mode || 'dusk', hz = o.horizon ?? 640;
  let s = sky(mode, { sun: o.sun, moon: o.moon, clouds: true });
  s += `<path d="M0 ${hz - 40} L200 ${hz - 70} L320 ${hz - 50} L460 ${hz - 90} L600 ${hz - 60} L800 ${hz - 80} L1000 ${hz - 40} L1920 ${hz - 60} V${hz} H0Z" fill="${mode === 'night' ? '#2A3048' : '#7A8498'}" opacity=".8"/>`;
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="${mode === 'night' ? '#1A2438' : '#3E5A74'}"/>` + Array.from({ length: 14 }, (_, i) => `<path d="M${(i * 173) % 1920} ${hz + 40 + i * 28} q50 -12 100 0 q50 12 100 0" stroke="${mode === 'night' ? '#3A4A6A' : '#7A9AB8'}" stroke-width="5" fill="none"/>`).join('');
  const ix = o.x ?? 1000, iy = hz + 90, k = o.s ?? 1;
  s += G(ix, iy, k, `<path d="M-620 0 Q-560 -120 -420 -150 L-300 -230 L300 -240 L440 -160 Q580 -120 640 0Z" fill="#7A6A52" ${OL()}/><path d="M-560 -40 Q-300 -80 0 -70 Q300 -80 600 -40" stroke="#5A4E3E" stroke-width="10" fill="none"/>` +
    `<rect x="-280" y="-400" width="560" height="170" fill="#D8D2C2" ${OL()}/>` + Array.from({ length: 12 }, (_, i) => `<rect x="${-260 + i * 44}" y="-370" width="24" height="90" fill="${mode === 'night' ? '#F4C76A' : '#4A5060'}" ${OL(2)}/>`).join('') +
    `<rect x="-300" y="-420" width="600" height="24" fill="#B8B2A2" ${OL(4)}/><rect x="320" y="-520" width="50" height="280" fill="#E9E6E0" ${OL(4)}/><rect x="306" y="-560" width="78" height="50" fill="${mode === 'night' ? '#FFE08A' : '#D8D2C2'}" ${OL(4)}/><path d="M300 -560 L345 -600 L390 -560Z" fill="#3A3A40" ${OL(3)}/>` +
    `<rect x="-480" y="-330" width="20" height="120" fill="#5A5A60" ${OL(3)}/><rect x="-400" y="-330" width="20" height="120" fill="#5A5A60" ${OL(3)}/><rect x="-500" y="-400" width="140" height="80" fill="#9A9690" ${OL(4)}/>` +
    `<rect x="-200" y="-230" width="340" height="80" fill="#C9C2B2" ${OL(4)}/>`);
  if (mode === 'night' && o.beam !== false) s += `<path d="M${ix + 345 * k} ${iy - 535 * k} L${ix + 1200 * k} ${iy - 700 * k} L${ix + 1200 * k} ${iy - 520 * k}Z" fill="#FFF2B0" opacity=".18"/>`;
  return s;
}
export function cellhouse(o = {}) { // inside: three tiers of cells, catwalks, skylight
  const hz = o.horizon ?? 900;
  let s = `<rect width="1920" height="1080" fill="#B8B4AA"/><rect x="560" y="0" width="800" height="120" fill="#D8E2EA" ${OL(4)}/>` + Array.from({ length: 8 }, (_, i) => `<path d="M${560 + i * 100} 0 V120" ${OL(4)}/>`).join('');
  const block = (x0, x1, flip) => { let b = ''; for (let t = 0; t < 3; t++) { const y = 200 + t * 230; b += `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="210" fill="#8A8A86" ${OL(4)}/>`; for (let c = x0 + 20; c < x1 - 120; c += 150) { b += `<rect x="${c}" y="${y + 20}" width="120" height="180" fill="#2A2A2E" ${OL(3)}/>` + Array.from({ length: 6 }, (_, i) => `<path d="M${c + 10 + i * 20} ${y + 20} V${y + 200}" stroke="#9A9EA4" stroke-width="6"/>`).join(''); } b += `<rect x="${x0 - 10}" y="${y + 200}" width="${x1 - x0 + 20}" height="18" fill="#6A6A68" ${OL(3)}/><path d="M${x0} ${y + 170} H${x1}" stroke="#4A4A4A" stroke-width="4"/>`; } return b; };
  s += block(-20, 640) + block(1280, 1940);
  s += `<path d="M640 ${hz} L1280 ${hz} L1500 1080 L420 1080Z" fill="#9A968E"/><rect y="${hz}" width="640" height="${1080 - hz}" fill="#7A7670"/><rect x="1280" y="${hz}" width="640" height="${1080 - hz}" fill="#7A7670"/>`;
  s += `<path d="M640 200 L640 ${hz} M1280 200 L1280 ${hz}" ${OL(4)}/>`;
  return s;
}
export function cell(o = {}) { // small cell: bunk, sink, a shelf of books, bars in front go in fg
  const hz = o.horizon ?? 780;
  let s = `<rect width="1920" height="${hz}" fill="#C2BCB0"/>` + Array.from({ length: 12 }, (_, i) => `<path d="M0 ${i * 70} H1920" stroke="#B0AA9E" stroke-width="3"/>`).join('');
  s += `<rect x="300" y="300" width="460" height="16" fill="#6A5A4A" ${OL(3)}/>` + Array.from({ length: 9 }, (_, i) => `<rect x="${320 + i * 46}" y="${226 + (i % 3) * 8}" width="36" height="${74 - (i % 3) * 8}" fill="${['#7A2E2A', '#2E4A6A', '#5A6A3A', '#8A6A3A'][i % 4]}" ${OL(3)}/>`).join('');
  s += `<rect x="1400" y="440" width="140" height="90" rx="10" fill="#E9E6E0" ${OL(4)}/><rect x="1460" y="530" width="20" height="200" fill="#B8BCC4" ${OL(3)}/>`;
  s += floor(hz, '#8A867E');
  return s;
}
export function station(o = {}) { // precinct house: high sergeant's desk, bench, notice board, globe lamps
  const hz = o.horizon ?? 760;
  let s = `<rect width="1920" height="${hz}" fill="#6E7A6A"/><rect y="${hz - 300}" width="1920" height="300" fill="#4E5A4A"/>`;
  s += `<rect x="200" y="170" width="380" height="260" fill="#C9A87A" ${OL(4)}/>` + Array.from({ length: 6 }, (_, i) => `<rect x="${225 + (i % 3) * 115}" y="${190 + Math.floor(i / 3) * 120}" width="95" height="100" fill="#F4ECD6" ${OL(2)}/>`).join('');
  s += `<rect x="1380" y="120" width="380" height="380" fill="#2A3040" ${OL(5)}/><path d="M1570 120 V500 M1380 310 H1760" ${OL(5)}/><circle cx="1000" cy="140" r="46" fill="#F4E8B0" ${OL(4)}/><path d="M1000 0 V94" stroke="#1A1410" stroke-width="5"/>`;
  s += floor(hz, '#5A544C');
  return s;
}
export const sergeantDesk = (x, y, s = 1) => G(x, y, s, `<rect x="-360" y="-300" width="720" height="300" fill="#5A3A24" ${OL()}/><rect x="-380" y="-320" width="760" height="30" fill="#7A5236" ${OL(4)}/>` + Array.from({ length: 4 }, (_, i) => `<rect x="${-330 + i * 170}" y="-260" width="140" height="220" fill="none" stroke="#3E2818" stroke-width="5"/>`).join(''));
export function diner(o = {}) { // all-night Harlem restaurant (Wells-type): counter, stools, booths, big front window
  const hz = o.horizon ?? 740, mode = o.mode || 'night';
  let s = `<rect width="1920" height="${hz}" fill="#C9B48A"/><rect y="${hz - 280}" width="1920" height="280" fill="#7A3A2E"/>` + Array.from({ length: 24 }, (_, i) => `<rect x="${i * 80}" y="${hz - 280}" width="40" height="280" fill="#6A3026"/>`).join('');
  s += `<rect x="1180" y="110" width="660" height="400" fill="${mode === 'night' ? '#141A2E' : '#9AB8D0'}" ${OL(6)}/><path d="M1510 110 V510" ${OL(5)}/>` + (mode === 'night' ? `<circle cx="1700" cy="220" r="30" fill="#F4E8B0" opacity=".6"/><rect x="1260" y="380" width="200" height="130" fill="#2A3048"/>` : '');
  if (o.sign !== false) s += `<text x="1510" y="${100}" text-anchor="middle" font-family="Anton" font-size="0" fill="none"></text>`;
  s += `<rect x="560" y="150" width="600" height="80" rx="8" fill="#2A1A14" ${OL(4)}/><text x="860" y="208" text-anchor="middle" font-family="Anton" font-size="50" fill="#FFD46A">${o.title || 'CHICKEN &amp; WAFFLES'}</text>`;
  s += [300, 520, 740].map((x) => `<path d="M${x} 0 V250" stroke="#1A1410" stroke-width="4"/><path d="M${x - 50} 300 Q${x} 230 ${x + 50} 300Z" fill="#F4E8B0" ${OL(3)}/>`).join('');
  s += floor(hz, '#E9E2D2', '#00000030') + Array.from({ length: 24 }, (_, i) => `<rect x="${i * 80 + ((i % 2) * 40)}" y="${hz + 40}" width="40" height="40" fill="#2A2420" opacity=".35"/>`).join('');
  return s;
}
export const booth = (x, y, s = 1, c = '#8E2A24') => G(x, y, s, `<rect x="-260" y="-300" width="80" height="300" rx="16" fill="${c}" ${OL()}/><rect x="180" y="-300" width="80" height="300" rx="16" fill="${c}" ${OL()}/>`);
export function parade(o = {}) { // Harlem avenue packed with people (parade or funeral); banner, confetti, rooftop figures
  const mode = o.mode || 'day';
  let s = brownstones({ mode, wall: o.wall || '#7A4A34', seed: o.seed || 9, horizon: 760 });
  if (o.cops) s += roofCops(118);
  if (o.banner) s += banner(960, 150, 1000, '#C9302A', o.banner);
  return s;
}
export const crowdFront = (y = 1080, n = 22, seed = 6, colors = ['#2A2026', '#3A2E2A', '#4A3A3A', '#2E3448', '#5A3A2E'], skins = ['#6E4630', '#9A6440', '#C98E62', '#5A3A28']) => { const r = R(seed); let s = ''; for (let i = 0; i < n; i++) { const x = i * (1960 / n) - 20 + r() * 30, h = 180 + r() * 90, c = colors[i % colors.length]; s += `<rect x="${x - 46}" y="${y - h}" width="92" height="${h}" rx="30" fill="${c}" ${OL(4)}/><circle cx="${x}" cy="${y - h - 30}" r="38" fill="${skins[Math.floor(r() * skins.length)]}" ${OL(4)}/>` + (r() < 0.5 ? `<path d="M${x - 50} ${y - h - 46} H${x + 50} M${x - 34} ${y - h - 46} Q${x} ${y - h - 96} ${x + 34} ${y - h - 46}" fill="${shade(c, -0.2)}" ${OL(4)}/>` : ''); } return s; };
export function trainCar(o = {}) { // inside a segregated-era day coach heading north: wooden seats, window with fields going by
  const hz = o.horizon ?? 760;
  let s = `<rect width="1920" height="${hz}" fill="#6A4A34"/>`;
  for (const wx of [160, 760, 1360]) s += `<rect x="${wx}" y="160" width="420" height="300" rx="20" fill="#9AC0D8" ${OL(6)}/><rect x="${wx}" y="380" width="420" height="80" fill="#6A8A4A"/><path d="M${wx + 40} 380 l60 -50 60 50 M${wx + 220} 380 l40 -30 40 30" fill="#4A6A3A"/>`;
  s += `<rect y="0" width="1920" height="60" fill="#4A3424"/><rect y="${hz - 160}" width="1920" height="160" fill="#5A3A28"/>`;
  s += floor(hz, '#3A2A20');
  return s;
}
