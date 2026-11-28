// Lived It kit: Depression-era Midwest 1903-1934 (Indiana farm town, ball field, battleship, banks, jails,
// Tucson hotel, a lodge in the north woods, a Chicago movie palace). Own drawings, same flat style as bgs.mjs.
import { INK, shade } from './chars.mjs';
import { sky, skyline, sea } from './bgs.mjs';
const OL = (w = 5) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const R = (seed) => { let x = seed * 9301 + 49297; return () => ((x = (x * 9301 + 49297) % 233280) / 233280); };
const G = (x, y, s, inner, flip = false) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${inner}</g>`;

// ---------- places ----------
export function ballfield(o = {}) { // small-town diamond, wooden fence, bleachers
  const mode = o.mode || 'day', hz = o.horizon ?? 600;
  let s = sky(mode, { sun: o.sun ?? (mode === 'day' ? [1600, 160] : null), clouds: true });
  s += `<path d="M0 ${hz - 40} Q500 ${hz - 110} 1000 ${hz - 60} T1920 ${hz - 70} V${hz} H0Z" fill="#6A8A4A"/>`;
  s += `<rect y="${hz - 70}" width="1920" height="70" fill="#7A5A3A" ${OL(4)}/>` + Array.from({ length: 25 }, (_, i) => `<path d="M${i * 80} ${hz - 70} V${hz}" stroke="#5A4028" stroke-width="3"/>`).join('');
  s += `<rect x="1340" y="${hz - 70}" width="360" height="40" fill="#F2E8C8" ${OL(3)}/><text x="1520" y="${hz - 40}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="28" fill="#8E2A24">MOORESVILLE</text>`;
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="#6E9A4A"/>`;
  for (let i = 0; i < 8; i++) s += `<rect y="${hz + i * 60}" width="1920" height="30" fill="#78A452" opacity=".6"/>`;
  s += `<path d="M960 ${hz + 120} L1500 ${hz + 330} L960 1080 L420 ${hz + 330}Z" fill="#C4935A" ${OL(4)}/><path d="M960 ${hz + 190} L1360 ${hz + 340} L960 ${hz + 470} L560 ${hz + 340}Z" fill="#6E9A4A"/>`;
  s += [[960, hz + 120], [1500, hz + 330], [420, hz + 330]].map(([x, y]) => `<rect x="${x - 18}" y="${y - 12}" width="36" height="24" fill="#F6F2E6" ${OL(3)}/>`).join('');
  s += `<ellipse cx="960" cy="${hz + 340}" rx="50" ry="16" fill="#B8844A" ${OL(3)}/>`;
  if (o.bleachers !== false) { for (let k = 0; k < 4; k++) s += `<rect x="40" y="${hz - 30 + k * 40}" width="${360 - k * 30}" height="40" fill="${shade('#8A6A44', -k * 0.05)}" ${OL(3)}/>`; }
  return s;
}
export function battleship(x, y, s = 1, flip = false) { // grey dreadnought, generic
  let b = `<path d="M-760 -20 L-700 -150 L760 -150 L840 -110 L760 -20Z" fill="#7A828C" ${OL()}/><rect x="-700" y="-60" width="1460" height="16" fill="#5A626C"/>`;
  b += `<rect x="-420" y="-260" width="560" height="110" fill="#8A929C" ${OL()}/><rect x="-260" y="-380" width="220" height="120" fill="#8A929C" ${OL()}/><rect x="-210" y="-460" width="120" height="80" fill="#6A727C" ${OL(4)}/>`;
  b += [-120, 120].map(dx => `<path d="M${dx - 4} -460 L${dx - 20} -700 L${dx + 20} -700 L${dx + 4} -460" fill="#5A626C" ${OL(3)}/><rect x="${dx - 40}" y="-720" width="80" height="34" fill="#6A727C" ${OL(3)}/>`).join('');
  b += `<rect x="40" y="-300" width="80" height="150" fill="#5A5A60" ${OL(4)}/><rect x="40" y="-310" width="80" height="16" fill="#2A2A2E"/>`;
  b += [[-600, 1], [-480, 1], [380, -1], [520, -1]].map(([tx, d]) => `<ellipse cx="${tx}" cy="-160" rx="70" ry="34" fill="#6A727C" ${OL(4)}/><rect x="${d > 0 ? tx - 220 : tx}" y="-176" width="220" height="14" fill="#4A525C" ${OL(3)}/><rect x="${d > 0 ? tx - 220 : tx}" y="-150" width="220" height="14" fill="#4A525C" ${OL(3)}/>`).join('');
  for (let i = 0; i < 14; i++) b += `<circle cx="${-560 + i * 90}" cy="-100" r="9" fill="#2A2E34"/>`;
  return G(x, y, s, b, flip);
}
export function navyDock(o = {}) { // Boston navy yard: water, ship, a long pier
  const mode = o.mode || 'day', hz = o.horizon ?? 600;
  let s = sea({ mode, horizon: hz, clouds: true });
  s += skyline(mode, { y: hz - 30, tall: 120, color: '#8A96A6' });
  s += battleship(o.shipX ?? 1150, hz + 120, o.shipS ?? 0.75);
  s += `<path d="M0 ${hz + 240} L1920 ${hz + 300} V1080 H0Z" fill="#7A6A58" ${OL(4)}/>` + Array.from({ length: 18 }, (_, i) => `<path d="M${i * 110} ${hz + 246 + i * 3} L${i * 110 - 60} 1080" stroke="#5A4E40" stroke-width="4"/>`).join('');
  s += [200, 700, 1400].map(bx => `<rect x="${bx}" y="${hz + 200}" width="40" height="70" rx="10" fill="#3A3430" ${OL(3)}/>`).join('');
  return s;
}
export function grocery(o = {}) { // small Indianapolis grocery, 1900s
  const hz = o.horizon ?? 760;
  let s = `<rect width="1920" height="${hz}" fill="#C9A878"/>` + Array.from({ length: 20 }, (_, i) => `<path d="M${i * 100} 0 V${hz}" stroke="#B8966A" stroke-width="4"/>`).join('');
  for (let row = 0; row < 3; row++) { const y = 200 + row * 150; s += `<rect x="60" y="${y}" width="1800" height="18" fill="#6A4A2E" ${OL(3)}/>`; const r = R(row + 3); for (let x = 90; x < 1840; x += 70) { const c = ['#B8382A', '#E8C24A', '#4A7A5A', '#3A5A8A', '#E9E2D2'][Math.floor(r() * 5)]; const h = 60 + r() * 50; s += r() < 0.5 ? `<rect x="${x}" y="${y - h}" width="48" height="${h}" rx="4" fill="${c}" ${OL(3)}/><rect x="${x}" y="${y - h * 0.6}" width="48" height="${h * 0.3}" fill="#F2EEE0" opacity=".8"/>` : `<path d="M${x} ${y} L${x + 6} ${y - h * 0.8} Q${x + 24} ${y - h - 10} ${x + 42} ${y - h * 0.8} L${x + 48} ${y}Z" fill="#C9A86A" ${OL(3)}/>`; } }
  s += `<rect x="760" y="60" width="400" height="80" rx="8" fill="#2E4A3A" ${OL(4)}/><text x="960" y="118" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="48" fill="#F6E7B8">GROCERIES</text>`;
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="#7A5634"/>` + Array.from({ length: 6 }, (_, i) => `<path d="M0 ${hz + 20 + i * 54} H1920" stroke="#5E4026" stroke-width="4"/>`).join('');
  return s;
}
export const counter = (y = 700, c = '#7A5030') => `<rect x="-20" y="${y}" width="1960" height="40" fill="${shade(c, 0.15)}" ${OL()}/><rect x="-20" y="${y + 40}" width="1960" height="${1080 - y}" fill="${c}" ${OL()}/>` + Array.from({ length: 8 }, (_, i) => `<rect x="${i * 250 + 40}" y="${y + 80}" width="180" height="${Math.min(240, 1000 - y)}" fill="${shade(c, -0.12)}" ${OL(3)}/>`).join('');
export function bankHall(o = {}) { // marble hall with columns; put tellerCage in fg
  const hz = o.horizon ?? 800;
  let s = `<rect width="1920" height="${hz}" fill="#D8CFBE"/>` + Array.from({ length: 8 }, (_, i) => `<rect y="${i * 110}" width="1920" height="4" fill="#C4BAA6"/>`).join('');
  s += [160, 640, 1280, 1760].map(x => `<rect x="${x - 60}" y="0" width="120" height="${hz}" fill="#EDE6D8" ${OL(4)}/><rect x="${x - 80}" y="${hz - 40}" width="160" height="40" fill="#C9C0AE" ${OL(4)}/><rect x="${x - 80}" y="60" width="160" height="40" fill="#C9C0AE" ${OL(4)}/>` + [-30, 0, 30].map(d => `<path d="M${x + d} 100 V${hz - 40}" stroke="#D2C8B6" stroke-width="5"/>`).join('')).join('');
  s += `<rect x="700" y="200" width="520" height="90" rx="6" fill="#3A3A40" ${OL(4)}/><text x="960" y="262" text-anchor="middle" font-family="Playfair" font-weight="900" font-size="54" fill="#E8D49A">${o.name || 'BANK'}</text>`;
  s += `<rect x="800" y="320" width="320" height="240" fill="#3A3E46" ${OL(5)}/><circle cx="960" cy="440" r="80" fill="#6A6E76" ${OL(5)}/><path d="M960 380 V500 M900 440 H1020" stroke="${INK}" stroke-width="7"/>`;
  s += `<path d="M-200 ${hz} L2120 ${hz} L2400 1080 L-480 1080Z" fill="#8A7E6E"/>` + Array.from({ length: 10 }, (_, i) => `<path d="M${i * 220 - 40} ${hz} L${i * 300 - 400} 1080" stroke="#7A6E5E" stroke-width="4"/>`).join('');
  return s;
}
export function jailBlock(o = {}) { // corridor in front of a row of cells
  const hz = o.horizon ?? 800, lit = o.lit ?? true;
  let s = `<rect width="1920" height="${hz}" fill="#9A968C"/>` + Array.from({ length: 9 }, (_, i) => `<path d="M0 ${i * 100} H1920" stroke="#8A867C" stroke-width="4"/>`).join('');
  for (let c = 0; c < 3; c++) { const x0 = 90 + c * 600; s += `<rect x="${x0}" y="160" width="520" height="${hz - 160}" fill="#4A4A4E" ${OL(5)}/><rect x="${x0 + 40}" y="${hz - 170}" width="300" height="60" fill="#8A8A84" ${OL(3)}/>`; for (let x = x0 + 20; x < x0 + 520; x += 60) s += `<rect x="${x}" y="160" width="16" height="${hz - 160}" fill="#2E3036" ${OL(3)}/>`; s += `<rect x="${x0}" y="300" width="520" height="16" fill="#2E3036" ${OL(3)}/><rect x="${x0}" y="160" width="520" height="22" fill="#2E3036" ${OL(3)}/>`; }
  if (lit) s += [390, 990, 1590].map(x => `<path d="M${x} 0 V60" stroke="#1A1410" stroke-width="4"/><circle cx="${x}" cy="76" r="16" fill="#FFF0B8"/>`).join('');
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="#6E6A62"/><rect y="${hz}" width="1920" height="10" fill="#4A4640"/>`;
  return s;
}
export function hotelFire(o = {}) { // Tucson 1934: desert sky, palms, a three-storey brick hotel
  const hz = o.horizon ?? 820, fire = o.fire ?? true;
  let s = sky(o.mode || 'dawn', { clouds: false });
  s += `<path d="M0 ${hz - 200} L200 ${hz - 300} L420 ${hz - 220} L700 ${hz - 340} L1000 ${hz - 240} L1300 ${hz - 320} L1600 ${hz - 230} L1920 ${hz - 290} V${hz} H0Z" fill="#B48A7A"/>`;
  s += `<rect x="520" y="${hz - 520}" width="880" height="520" fill="#A85A3A" ${OL()}/><rect x="500" y="${hz - 540}" width="920" height="30" fill="#7A3E2A" ${OL(4)}/>`;
  s += `<rect x="560" y="${hz - 610}" width="340" height="70" fill="#EFE2C4" ${OL(4)}/><text x="730" y="${hz - 560}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="44" fill="#7A2E24">HOTEL</text>`;
  for (let f = 0; f < 3; f++) for (let i = 0; i < 7; i++) { const x = 570 + i * 120, y = hz - 490 + f * 150, burn = fire && f === 2 - 2 && i > 2; s += `<rect x="${x}" y="${y}" width="70" height="96" fill="${burn ? '#F49A3A' : '#3A4E66'}" ${OL(4)}/>`; }
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="#C9AE8A"/><rect y="${hz}" width="1920" height="40" fill="#8A847C" ${OL(3)}/>`;
  s += [260, 1640].map(px => `<path d="M${px} ${hz} Q${px + 20} ${hz - 200} ${px - 10} ${hz - 400}" stroke="#6A4A2A" stroke-width="24" fill="none"/>` + [-60, -20, 20, 60, 100].map(a => `<path d="M${px - 10} ${hz - 400} q${a * 1.5} -40 ${a * 3} 10" stroke="#3E6A3A" stroke-width="26" fill="none" stroke-linecap="round"/>`).join('')).join('');
  if (fire) s += [[1150, hz - 600, 1.2], [1300, hz - 640, 1.0], [1380, hz - 580, 0.9]].map(([x, y, k]) => `<g opacity=".75"><circle cx="${x}" cy="${y}" r="${90 * k}" fill="#5A5048"/><circle cx="${x + 60}" cy="${y - 70}" r="${70 * k}" fill="#6A6058"/><circle cx="${x - 50}" cy="${y - 120}" r="${60 * k}" fill="#7A7068"/></g>`).join('') + [1020, 1140, 1260, 1360].map(x => `<path d="M${x} ${hz - 500} q20 -60 0 -100 q30 30 30 70 q10 -30 30 -40 q0 60 -30 70Z" fill="#F4B23A" opacity=".9"/>`).join('');
  return s;
}
export function cactus(x, y, s = 1) { return G(x, y, s, `<path d="M-30 0 V-300 Q0 -340 30 -300 V0Z" fill="#4A7A4A" ${OL(4)}/><path d="M-30 -140 H-90 V-230 Q-70 -260 -50 -230 V-180 H-30" fill="#4A7A4A" ${OL(4)}/><path d="M30 -180 H90 V-260 Q70 -290 50 -260 V-220 H30" fill="#4A7A4A" ${OL(4)}/>`); }
export function northWoods(o = {}) { // pine forest, lake and a log lodge (Wisconsin, 1934)
  const mode = o.mode || 'night', hz = o.horizon ?? 720, r = R(o.seed || 31);
  let s = sky(mode, { moon: o.moon ?? (mode === 'night' ? [1600, 160] : null), clouds: mode !== 'night' });
  const pine = (x, y, h, c) => `<path d="M${x} ${y - h} L${x - h * 0.28} ${y - h * 0.45} L${x - h * 0.16} ${y - h * 0.45} L${x - h * 0.36} ${y} L${x + h * 0.36} ${y} L${x + h * 0.16} ${y - h * 0.45} L${x + h * 0.28} ${y - h * 0.45}Z" fill="${c}"/>`;
  const far = mode === 'night' ? '#16223A' : '#3A5A4A', near = mode === 'night' ? '#0E1626' : '#2A4436';
  for (let x = -40; x < 1960; x += 70) s += pine(x + r() * 30, hz - 20, 240 + r() * 160, far);
  if (o.lake !== false) s += `<rect y="${hz - 30}" width="1920" height="60" fill="${mode === 'night' ? '#22345A' : '#5A8AAA'}"/>`;
  s += `<rect y="${hz + 20}" width="1920" height="${1080 - hz}" fill="${mode === 'night' ? '#1A2430' : '#5A6A3A'}"/>`;
  if (o.lodge !== false) {
    const lx = o.lodgeX ?? 960, ly = hz + 120, lit = '#F4C76A';
    s += `<g transform="translate(${lx} ${ly}) scale(${o.lodgeS ?? 1})"><rect x="-460" y="-300" width="920" height="300" fill="#6A4428" ${OL()}/>` + Array.from({ length: 11 }, (_, i) => `<path d="M-460 ${-280 + i * 27} H460" stroke="#4A2E1A" stroke-width="5"/>`).join('');
    s += `<path d="M-520 -290 L0 -520 L520 -290Z" fill="#3A2A22" ${OL()}/><rect x="-80" y="-460" width="160" height="110" fill="${lit}" ${OL(4)}/><path d="M0 -460 V-350 M-80 -405 H80" stroke="${INK}" stroke-width="5"/>`;
    s += [-360, -220, 160, 300].map(x => `<rect x="${x}" y="-220" width="90" height="110" fill="${lit}" ${OL(4)}/><path d="M${x + 45} -220 V-110 M${x} -165 H${x + 90}" stroke="${INK}" stroke-width="4"/>`).join('');
    s += `<rect x="-60" y="-170" width="120" height="170" fill="#3A2416" ${OL(4)}/><rect x="-200" y="-470" width="70" height="200" fill="#6A6A66" ${OL(4)}/>`;
    s += `<rect x="-300" y="-560" width="600" height="56" fill="#2A1E16" ${OL(4)}/><text x="0" y="-520" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="36" fill="#E8C878">LITTLE BOHEMIA</text></g>`;
  }
  for (let x = -60; x < 1980; x += 260) if (x < 360 || x > 1560) s += pine(x + r() * 40, 1100, 560 + r() * 200, near);
  return s;
}
export function theater(o = {}) { // Chicago movie palace front with vertical sign, marquee and an alley on the left
  const mode = o.mode || 'night', hz = o.horizon ?? 800;
  let s = sky(mode, { moon: o.moon });
  s += `<rect x="0" y="0" width="340" height="${hz}" fill="#14141C"/><rect x="0" y="${hz - 520}" width="340" height="520" fill="#0C0C12"/>`;
  s += `<rect x="340" y="40" width="1580" height="${hz - 40}" fill="#7A3E30" ${OL()}/>` + Array.from({ length: 20 }, (_, i) => `<path d="M340 ${70 + i * 36} H1920" stroke="#6A3428" stroke-width="3"/>`).join('');
  for (let i = 0; i < 4; i++) s += `<rect x="${1360 + i * 130}" y="170" width="70" height="110" fill="#F4C76A" ${OL(4)}/><rect x="${420 + i * 130}" y="170" width="70" height="110" fill="${i % 2 ? '#F4C76A' : '#1A2238'}" ${OL(4)}/>`;
  // vertical sign
  s += `<rect x="905" y="105" width="120" height="330" rx="16" fill="#F2E6C4" ${OL(6)}/>` + 'BIOGRAPH'.split('').map((ch, i) => `<text x="965" y="${148 + i * 38}" text-anchor="middle" font-family="Anton" font-size="36" fill="#B8282A">${ch}</text>`).join('');
  // marquee
  const bulbs = (x0, y0, w, h) => { let b = ''; for (let x = x0 + 20; x < x0 + w; x += 40) b += `<circle cx="${x}" cy="${y0 + 12}" r="8" fill="#FFF0B8"/><circle cx="${x}" cy="${y0 + h - 12}" r="8" fill="#FFF0B8"/>`; return b; };
  s += `<path d="M420 430 L1580 430 L1640 570 L360 570Z" fill="#E8D8B0" ${OL(6)}/>` + bulbs(400, 420, 1220, 160);
  s += `<text x="1000" y="490" text-anchor="middle" font-family="Anton" font-size="52" fill="${INK}">${o.line1 || 'MANHATTAN MELODRAMA'}</text><text x="1000" y="550" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="40" fill="#8E2A24">${o.line2 || 'CLARK GABLE'}</text>`;
  s += `<rect x="440" y="570" width="1120" height="${hz - 570}" fill="#2A1A16" ${OL(4)}/>` + [520, 760, 1240, 1480].map(x => `<rect x="${x - 70}" y="610" width="140" height="${hz - 610}" fill="#5A3A2A" ${OL(4)}/><rect x="${x - 50}" y="630" width="100" height="${hz - 670}" fill="#E8A84A" opacity=".7"/>`).join('');
  s += `<path d="M900 ${hz} V640 Q1000 590 1100 640 V${hz}Z" fill="#C9A24A" ${OL(4)}/><rect x="930" y="660" width="140" height="70" fill="#F4D58A" ${OL(3)}/>`;
  s += `<rect y="${hz}" width="1920" height="70" fill="#5A5654" ${OL(4)}/><rect y="${hz + 70}" width="1920" height="${1080 - hz - 70}" fill="#22252C"/>`;
  s += `<rect x="0" y="${hz}" width="340" height="70" fill="#3A3634"/>`;
  return s;
}
export function cinema(o = {}) { // inside the dark auditorium, rows of heads, the screen glows
  let s = `<rect width="1920" height="1080" fill="#1A1218"/><path d="M0 0 H1920 V200 Q960 120 0 200Z" fill="#2A1A20"/>`;
  s += `<rect x="360" y="140" width="1200" height="520" fill="#C9D2DC" ${OL(6)}/><rect x="300" y="110" width="80" height="600" fill="#6A1A20" ${OL(4)}/><rect x="1540" y="110" width="80" height="600" fill="#6A1A20" ${OL(4)}/>`;
  s += `<g opacity=".55"><rect x="360" y="460" width="1200" height="200" fill="#5A6470"/><rect x="700" y="300" width="80" height="220" fill="#3A424C"/><circle cx="740" cy="270" r="40" fill="#3A424C"/><rect x="1100" y="320" width="80" height="200" fill="#3A424C"/><circle cx="1140" cy="290" r="38" fill="#3A424C"/></g>`;
  for (let row = 0; row < 3; row++) for (let i = 0; i < 10; i++) { const x = 60 + i * 200 + (row % 2) * 100, y = 780 + row * 110; s += `<ellipse cx="${x}" cy="${y - 50}" rx="${44 + row * 6}" ry="${50 + row * 6}" fill="#0C080C"/><rect x="${x - 90}" y="${y}" width="180" height="200" rx="20" fill="#3A1A20"/>`; }
  return s;
}
export function morgue(o = {}) { // tiled room, sheet-covered table
  let s = `<rect width="1920" height="760" fill="#C9D2CC"/>` + Array.from({ length: 24 }, (_, i) => `<path d="M${i * 80} 0 V760" stroke="#B4BEB8" stroke-width="3"/>`).join('') + Array.from({ length: 10 }, (_, i) => `<path d="M0 ${i * 80} H1920" stroke="#B4BEB8" stroke-width="3"/>`).join('');
  s += `<path d="M960 0 V120" stroke="#1A1410" stroke-width="4"/><path d="M880 180 Q960 110 1040 180Z" fill="#3A4A3A" ${OL(4)}/><circle cx="960" cy="186" r="18" fill="#FFF0B8"/>`;
  s += `<rect y="760" width="1920" height="320" fill="#8A928C"/>`;
  return s;
}
export const slab = (x, y, s = 1) => G(x, y, s, `<rect x="-420" y="-30" width="840" height="40" fill="#B8BCC0" ${OL(4)}/><rect x="-360" y="10" width="30" height="200" fill="#8A8E92" ${OL(3)}/><rect x="330" y="10" width="30" height="200" fill="#8A8E92" ${OL(3)}/><path d="M-400 -30 Q-380 -120 -260 -110 Q-100 -150 100 -120 Q300 -140 400 -30Z" fill="#F2F2EE" ${OL(4)}/>`);

// ---------- props ----------
export const D = {
  woodGun: (x, y, s = 1, rot = 0) => G(x, y, s, `<g transform="rotate(${rot})"><path d="M-20 -20 H190 V18 H40 L30 100 H-30 L-20 18Z" fill="#3E3228" ${OL(5)}/><path d="M-20 -20 H190 V-6 H-20Z" fill="#7A5E44"/><path d="M0 -2 Q60 6 120 -2 M-10 40 q10 20 0 40" stroke="#6A5038" stroke-width="3" fill="none"/><path d="M10 40 h20 M0 70 h20" stroke="#6A5440" stroke-width="4"/><circle cx="175" cy="-24" r="6" fill="#8A8A90"/><circle cx="150" cy="-24" r="6" fill="#8A8A90"/></g>`),
  tommy: (x, y, s = 1, rot = 0) => G(x, y, s, `<g transform="rotate(${rot})"><rect x="-200" y="-18" width="150" height="40" rx="8" fill="#6A4028" ${OL(4)}/><rect x="-60" y="-24" width="220" height="40" fill="#2A2A2E" ${OL(4)}/><rect x="150" y="-16" width="120" height="18" fill="#2A2A2E" ${OL(3)}/><circle cx="20" cy="40" r="44" fill="#2A2A2E" ${OL(4)}/><rect x="80" y="14" width="40" height="60" rx="8" fill="#6A4028" ${OL(3)}/></g>`),
  bat: (x, y, s = 1, rot = -30) => G(x, y, s, `<g transform="rotate(${rot})"><path d="M-12 0 L-26 -360 Q0 -390 26 -360 L12 0Z" fill="#D8B07A" ${OL(4)}/><rect x="-14" y="0" width="28" height="60" fill="#3A2A20" ${OL(3)}/></g>`),
  ball: (x, y, s = 1) => G(x, y, s, `<circle r="34" fill="#F6F2E6" ${OL(4)}/><path d="M-20 -26 Q-6 0 -20 26 M20 -26 Q6 0 20 26" stroke="#B8282A" stroke-width="4" fill="none"/>`),
  vest: (x, y, s = 1) => G(x, y, s, `<path d="M-120 -200 L-60 -230 Q0 -190 60 -230 L120 -200 L130 60 L-130 60Z" fill="#5A5A48" ${OL(5)}/>` + [-80, -20, 40].map(dy => `<path d="M-120 ${dy} H120" stroke="#3E3E30" stroke-width="5"/>`).join('') + [[-50, -100], [40, -40], [-10, 20]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="12" fill="#2A2A22"/><circle cx="${a}" cy="${b}" r="20" fill="none" stroke="#8A8A70" stroke-width="3"/>`).join('')),
  cigar: (x, y, s = 1) => G(x, y, s, `<rect x="-60" y="-10" width="120" height="22" rx="10" fill="#6A4028" ${OL(3)}/><circle cx="64" cy="1" r="16" fill="#F4A23A" opacity=".9"/><circle cx="64" cy="1" r="34" fill="#FFD27A" opacity=".3"/>`),
  match: (x, y, s = 1) => G(x, y, s, `<rect x="-4" y="0" width="8" height="90" fill="#E8D8A8" ${OL(2)}/><path d="M0 -40 q22 20 8 40 q-8 10 -16 0 q-14 -20 8 -40Z" fill="#F4B23A"/><circle cy="-6" r="70" fill="#FFD27A" opacity=".25"/>`),
  hand: (x, y, s = 1, burnt = false) => G(x, y, s, `<path d="M-90 200 L-100 -20 Q-110 -60 -80 -60 Q-60 -60 -60 -20 L-56 -140 Q-56 -170 -30 -170 Q-6 -170 -6 -140 L-4 -170 Q0 -200 26 -200 Q50 -200 50 -170 L52 -140 Q56 -170 80 -166 Q104 -160 102 -130 L96 20 Q140 -40 160 -10 Q170 10 140 50 L80 200Z" fill="#E8B48A" ${OL(5)}/>` + (burnt ? [[-80, -50], [-32, -150], [22, -180], [78, -150]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="18" ry="16" fill="#B8382A" opacity=".75"/>`).join('') : [[-80, -50], [-32, -150], [22, -180], [78, -150]].map(([a, b]) => `<path d="M${a - 10} ${b} q10 -12 20 0 M${a - 12} ${b + 8} q12 -14 24 0" stroke="#A8744A" stroke-width="2" fill="none"/>`).join(''))),
  magazine: (x, y, s = 1, rot = -6) => G(x, y, s, `<g transform="rotate(${rot})"><rect x="-170" y="-230" width="340" height="460" fill="#E8C24A" ${OL(5)}/><rect x="-170" y="-230" width="340" height="110" fill="#B8282A" ${OL(4)}/><text x="0" y="-190" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="40" fill="#F6F0E0">TRUE</text><text x="0" y="-140" text-anchor="middle" font-family="Anton" font-size="44" fill="#F6F0E0">DETECTIVE</text>` + [-90, 0, 90].map(dx => `<rect x="${dx - 40}" y="-80" width="80" height="100" fill="#8A7A64" ${OL(3)}/><circle cx="${dx}" cy="-46" r="20" fill="#5A4A3A"/><path d="M${dx - 32} 20 Q${dx} -16 ${dx + 32} 20Z" fill="#3A2E24"/>`).join('') + `<rect x="-130" y="60" width="260" height="14" fill="#5A4A2A"/><rect x="-130" y="96" width="200" height="14" fill="#5A4A2A"/></g>`),
  bags: (x, y, s = 1) => G(x, y, s, `<rect x="-200" y="-150" width="220" height="150" rx="12" fill="#6A4A30" ${OL(4)}/><rect x="-130" y="-180" width="80" height="34" rx="10" fill="none" ${OL(6)}/><rect x="20" y="-120" width="200" height="120" rx="12" fill="#3A3A44" ${OL(4)}/><rect x="90" y="-146" width="60" height="30" rx="10" fill="none" ${OL(6)}/>`),
  poster: (x, y, s = 1, name = 'JOHN DILLINGER', amount = '$10,000') => G(x, y, s, `<g transform="rotate(-3)"><rect x="-200" y="-280" width="400" height="560" fill="#EFE8D6" ${OL(5)}/><text x="0" y="-205" text-anchor="middle" font-family="Anton" font-size="62" fill="${INK}">WANTED</text><rect x="-130" y="-170" width="260" height="220" fill="#B8AE9A" ${OL(3)}/><circle cx="0" cy="-80" r="60" fill="#7A6E5E"/><path d="M-110 50 Q0 -40 110 50Z" fill="#4A4038"/><text x="0" y="120" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="40" fill="${INK}">${name}</text><text x="0" y="205" text-anchor="middle" font-family="Anton" font-size="66" fill="#8E2A24">${amount}</text></g>`),
  photo: (x, y, s = 1, rot = 4) => G(x, y, s, `<g transform="rotate(${rot})"><rect x="-220" y="-170" width="440" height="340" fill="#F2EEE4" ${OL(5)}/><rect x="-190" y="-140" width="380" height="250" fill="#8A8478"/><circle cx="-60" cy="-60" r="34" fill="#4A4640"/><path d="M-120 110 Q-60 -10 0 110Z" fill="#3A3630"/><circle cx="60" cy="-50" r="32" fill="#5A5650"/><path d="M0 110 Q60 0 120 110Z" fill="#2E2A26"/><path d="M-20 10 L30 -10" stroke="#3A3630" stroke-width="14" stroke-linecap="round"/></g>`),
  ether: (x, y, s = 1) => G(x, y, s, `<rect x="-40" y="-140" width="80" height="140" rx="10" fill="#8A6A3A" opacity=".85" ${OL(4)}/><rect x="-24" y="-170" width="48" height="34" fill="#3A3A3A" ${OL(3)}/><rect x="-36" y="-100" width="72" height="50" fill="#F2EEE4" ${OL(2)}/><text x="0" y="-66" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="22" fill="${INK}">ETHER</text>`),
  ford: (x, y, s = 1, c = '#1E2228', flip = false) => G(x, y, s, `<path d="M-320 -60 L-320 -150 Q-310 -170 -260 -170 L-170 -170 L-130 -290 L130 -290 L180 -170 L290 -160 Q340 -150 340 -100 L340 -60Z" fill="${c}" ${OL()}/><path d="M-110 -270 L-150 -180 L-10 -180 L-10 -270Z M10 -270 L10 -180 L160 -180 L120 -270Z" fill="#9FB4C8" ${OL(4)}/><rect x="300" y="-150" width="40" height="70" fill="#C9C9C0" ${OL(3)}/><circle cx="330" cy="-180" r="18" fill="#F4E6A8" ${OL(3)}/>` + [-200, 200].map(cx => `<circle cx="${cx}" cy="-50" r="62" fill="#1A1A1E" ${OL(4)}/><circle cx="${cx}" cy="-50" r="26" fill="#8A8A90"/>`).join(''), flip),
  ballot: (x, y, s = 1) => G(x, y, s, `<rect x="-200" y="-260" width="400" height="520" fill="#F2EEE4" ${OL(5)}/><text x="0" y="-200" text-anchor="middle" font-family="Playfair" font-weight="900" font-size="38" fill="${INK}">PETITION</text>` + Array.from({ length: 13 }, (_, i) => `<path d="M-160 ${-150 + i * 30} q30 -14 60 0 t60 0 t60 ${i % 3 ? -6 : 6} t40 0" stroke="#3A4A8A" stroke-width="4" fill="none"/>`).join('')),
};
