// Greek myth kit for Lived It (Hercules and later myths): temples, monsters, underworld, Olympus. All original drawings.
import { INK, shade, char } from './chars.mjs';
import { sky } from './bgs.mjs';
import { mountains, pine } from './japan.mjs';
const OL = (w = 5) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const R = (seed) => { let x = seed * 9301 + 49297; return () => ((x = (x * 9301 + 49297) % 233280) / 233280); };
const T = (x, y, s = 1, flip = false) => `transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})"`;

// ---------- buildings & places ----------
export function temple(x, y, s = 1, c = '#E9E2D2', roof = '#A8503A') {
  let t = `<g ${T(x, y, s)}><rect x="-340" y="-40" width="680" height="40" fill="${shade(c, -0.12)}" ${OL()}/><rect x="-310" y="-70" width="620" height="32" fill="${shade(c, -0.06)}" ${OL()}/>`;
  for (let i = 0; i < 6; i++) { const cx = -255 + i * 102; t += `<rect x="${cx - 24}" y="-400" width="48" height="330" fill="${c}" ${OL(4)}/><path d="M${cx - 8} -390 V-80" stroke="${shade(c, -0.15)}" stroke-width="5"/><rect x="${cx - 34}" y="-420" width="68" height="22" fill="${shade(c, -0.08)}" ${OL(4)}/>`; }
  t += `<rect x="-320" y="-460" width="640" height="42" fill="${shade(c, -0.05)}" ${OL()}/><path d="M-340 -460 L0 -590 L340 -460Z" fill="${roof}" ${OL()}/><path d="M-250 -472 L0 -566 L250 -472Z" fill="${shade(c, -0.1)}"/></g>`;
  return t;
}
export function thebes(o = {}) { // a Greek city: houses, walls with a gate, a temple on the hill
  const mode = o.mode || 'day', hz = o.horizon ?? 800;
  let s = sky(mode, { sun: o.sun, moon: o.moon, clouds: true }) + mountains(mode, hz - 90);
  s += temple(960, hz - 150, 0.55);
  const r = R(o.seed || 7);
  for (let i = 0; i < 8; i++) { const x = i * 250 - 40 + r() * 30, w = 200, h = 110 + r() * 60, y = hz - 40; s += `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${['#E2D2B0', '#D9C49A', '#EADFC6'][i % 3]}" ${OL(4)}/><path d="M${x - 14} ${y - h} L${x + w / 2} ${y - h - 50} L${x + w + 14} ${y - h}Z" fill="#B8603E" ${OL(4)}/><rect x="${x + 80}" y="${y - 70}" width="44" height="70" fill="#5A3E26" ${OL(3)}/>`; }
  s += `<rect y="${hz - 60}" width="1920" height="70" fill="#B8A486" ${OL(4)}/>` + Array.from({ length: 24 }, (_, i) => `<rect x="${i * 82}" y="${hz - 88}" width="46" height="30" fill="#B8A486" ${OL(3)}/>`).join('');
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="${o.ground || '#B49A6A'}"/>`;
  return s;
}
export function chamber(o = {}) { // palace room: plaster wall, painted frieze, a window, stone floor
  const hz = o.horizon ?? 760, wall = o.wall || '#D9C49A', night = o.night;
  let s = `<rect width="1920" height="${hz}" fill="${night ? shade(wall, -0.45) : wall}"/>`;
  s += `<rect y="0" width="1920" height="70" fill="${night ? '#3A2030' : '#8E2A24'}"/>` + Array.from({ length: 24 }, (_, i) => `<path d="M${i * 80} 70 v-30 h40 v20 h-20" stroke="${night ? '#8A7050' : '#E9DCC0'}" stroke-width="6" fill="none"/>`).join('');
  if (o.window !== false) { const wx = o.window ?? 1450; s += `<path d="M${wx - 130} 520 V260 Q${wx} 140 ${wx + 130} 260 V520Z" fill="${night ? '#16224A' : '#9CC8E6'}" ${OL(6)}/>${night ? `<circle cx="${wx + 30}" cy="300" r="40" fill="#F7EED4"/>` + Array.from({ length: 10 }, (_, i) => `<circle cx="${wx - 100 + (i * 53) % 220}" cy="${240 + (i * 37) % 260}" r="2.5" fill="#F4EEDC"/>`).join('') : ''}`; }
  for (const x of [120, 1800]) s += `<rect x="${x - 40}" y="70" width="80" height="${hz - 70}" fill="${night ? '#6A5A48' : '#EADFC6'}" ${OL(4)}/>`;
  s += `<path d="M-200 ${hz} L2120 ${hz} L2400 1080 L-480 1080Z" fill="${night ? '#3A3028' : '#9A8466'}"/>`;
  for (let i = 0; i < 9; i++) s += `<path d="M${-300 + i * 300} 1080 L${200 + i * 190} ${hz}" stroke="${night ? '#2A221C' : '#8A7456'}" stroke-width="4"/>`;
  return s;
}
export function delphi(o = {}) { // the oracle's dark chamber: a tripod over a crack in the floor, smoke, one shaft of light
  let s = `<rect width="1920" height="1080" fill="#1E1A22"/>`;
  for (let x = 160; x < 1920; x += 400) s += `<rect x="${x - 50}" y="0" width="100" height="820" fill="#3A3440" ${OL(4)}/>`;
  s += `<path d="M0 820 H1920 V1080 H0Z" fill="#2A242C"/><path d="M760 900 Q900 870 960 905 T1180 895" stroke="#FFB45A" stroke-width="10" fill="none" opacity=".8"/>`;
  s += `<path d="M800 0 L1120 0 L1040 820 L880 820Z" fill="#F2D8A0" opacity=".12"/>`;
  return s;
}
export function tripod(x, y, s = 1) {
  return `<g ${T(x, y, s)}><path d="M-90 0 L-40 -230 M90 0 L40 -230 M0 10 L0 -230" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M-90 0 L-40 -230 M90 0 L40 -230 M0 10 L0 -230" stroke="#C99A3A" stroke-width="12" stroke-linecap="round"/><path d="M-120 -250 Q0 -200 120 -250 L100 -300 L-100 -300Z" fill="#C99A3A" ${OL()}/></g>`;
}
export function swamp(o = {}) { // Lerna: murky marsh, dead trees, reeds
  const mode = o.mode || 'dusk', hz = o.horizon ?? 600;
  let s = sky(mode, { clouds: true }) + mountains(mode, hz, {});
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="#3A4A32"/><path d="M0 ${hz + 120} Q600 ${hz + 80} 1100 ${hz + 140} T1920 ${hz + 110} V1080 H0Z" fill="${mode === 'night' ? '#1A2A2A' : '#2E4A44'}" ${OL(4)}/>`;
  const r = R(4);
  for (const tx of [180, 1720]) s += `<path d="M${tx} ${hz + 140} Q${tx + 10} ${hz - 120} ${tx - 30} ${hz - 280} M${tx + 4} ${hz - 60} Q${tx + 90} ${hz - 140} ${tx + 130} ${hz - 220} M${tx - 10} ${hz - 160} Q${tx - 90} ${hz - 220} ${tx - 120} ${hz - 300}" stroke="${INK}" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M${tx} ${hz + 140} Q${tx + 10} ${hz - 120} ${tx - 30} ${hz - 280} M${tx + 4} ${hz - 60} Q${tx + 90} ${hz - 140} ${tx + 130} ${hz - 220} M${tx - 10} ${hz - 160} Q${tx - 90} ${hz - 220} ${tx - 120} ${hz - 300}" stroke="#3A3028" stroke-width="18" fill="none" stroke-linecap="round"/>`;
  for (let i = 0; i < 60; i++) { const x = r() * 1920, y = 960 + r() * 140; s += `<path d="M${x} ${y} q${-6 + r() * 12} -80 ${-10 + r() * 20} -${120 + r() * 80}" stroke="${['#5A6A32', '#4A5A2A', '#7A8A42'][i % 3]}" stroke-width="7" fill="none" stroke-linecap="round"/>`; }
  return s;
}
export function stables(o = {}) { // King Augeas's yard: long stable, piles of dung; o.flood sends two rivers through
  const mode = o.mode || 'day', hz = o.horizon ?? 640;
  let s = sky(mode, { sun: o.sun, clouds: true }) + mountains(mode, hz - 40);
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="#7A6A42"/>`;
  s += `<rect x="260" y="${hz - 200}" width="1400" height="230" fill="#9A6A42" ${OL()}/><path d="M220 ${hz - 200} L960 ${hz - 330} L1700 ${hz - 200}Z" fill="#6A4A2E" ${OL()}/>` + Array.from({ length: 7 }, (_, i) => `<rect x="${330 + i * 190}" y="${hz - 140}" width="110" height="170" fill="#3A2A1E" ${OL(4)}/>`).join('');
  if (o.flood) s += `<path d="M-40 ${hz + 120} Q500 ${hz + 60} 960 ${hz + 160} T1960 ${hz + 120} V${hz + 330} Q1400 ${hz + 400} 960 ${hz + 320} T-40 ${hz + 360}Z" fill="#4A8AAA" ${OL(4)}/>` + Array.from({ length: 14 }, (_, i) => `<path d="M${i * 150} ${hz + 200 + (i % 3) * 30} q40 -20 80 0" stroke="#E9F2F6" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('');
  else { const r = R(6); for (let i = 0; i < 9; i++) { const x = 100 + r() * 1720, y = hz + 180 + r() * 260, w = 90 + r() * 120; s += `<path d="M${x - w} ${y} Q${x} ${y - w * 0.9} ${x + w} ${y}Z" fill="#5A4026" ${OL(4)}/><path d="M${x - 10} ${y - w * 0.9} q-20 -40 0 -70 M${x + 20} ${y - w * 0.8} q20 -40 0 -70" stroke="#8A9A5A" stroke-width="5" fill="none" opacity=".7"/>`; } }
  return s;
}
export function edge(o = {}) { // the far west: ocean at sunset, two great rocks (later called the Pillars of Hercules)
  const hz = o.horizon ?? 620;
  let s = sky(o.mode || 'dusk', { sun: o.sun || [960, 560], clouds: true });
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="#3A4A7A"/>` + Array.from({ length: 12 }, (_, i) => `<path d="M${(i * 173) % 1920} ${hz + 60 + i * 30} h${120 + (i % 3) * 40}" stroke="#F2B48A" stroke-width="6" opacity=".6" stroke-linecap="round"/>`).join('');
  s += `<path d="M0 1080 L0 ${hz - 260} Q120 ${hz - 330} 260 ${hz - 200} L420 1080Z" fill="#5A4A4A" ${OL()}/><path d="M1920 1080 L1920 ${hz - 300} Q1780 ${hz - 360} 1640 ${hz - 220} L1480 1080Z" fill="#5A4A4A" ${OL()}/>`;
  s += `<path d="M300 1080 L700 ${hz + 230} L1300 ${hz + 230} L1640 1080Z" fill="#B89A6A" ${OL(4)}/>`;
  return s;
}
export function garden(o = {}) { // the Hesperides: a glowing garden at the end of the world
  const hz = o.horizon ?? 760;
  let s = sky('dusk', { sun: [1600, 560], clouds: true }) + mountains('dusk', hz - 60);
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="#4A6A3A"/>`;
  s += appleTree(o.tree ?? 1300, hz + 60, 1.25);
  return s;
}
export function appleTree(x, y, s = 1) {
  let t = `<g ${T(x, y, s)}><path d="M-40 0 Q-30 -200 -20 -300 L20 -300 Q30 -200 40 0Z" fill="#6A4A2E" ${OL()}/>`;
  const r = R(12); for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; t += `<circle cx="${Math.cos(a) * 170}" cy="${-420 + Math.sin(a) * 110}" r="${110 + r() * 30}" fill="#3E7A3A" ${OL()}/>`; }
  t += `<circle cx="0" cy="-420" r="170" fill="#4A8A42"/>`;
  for (let i = 0; i < 12; i++) t += `<circle cx="${-220 + r() * 440}" cy="${-540 + r() * 230}" r="22" fill="#F2C23A" ${OL(4)}/><circle cx="${-226 + r() * 0}" cy="-9999" r="1"/>`;
  return t + '</g>';
}
export function underworld(o = {}) { // dark caverns, a black river, ghost lights
  let s = `<rect width="1920" height="1080" fill="#1A1222"/><path d="M0 0 H1920 V200 Q1700 330 1500 220 Q1300 380 1100 230 Q900 360 700 240 Q500 380 300 230 Q150 330 0 220Z" fill="#0E0A14" ${OL(4)}/>`;
  for (let i = 0; i < 9; i++) { const x = 100 + i * 220; s += `<path d="M${x - 40} ${210 + (i % 3) * 30} L${x} ${330 + (i % 2) * 90} L${x + 40} ${210 + (i % 3) * 30}Z" fill="#2A2030" ${OL(4)}/>`; }
  s += `<path d="M0 760 Q960 700 1920 760 V1080 H0Z" fill="#2A2034"/><path d="M0 860 Q700 820 1100 880 T1920 860 V960 Q1300 1000 900 950 T0 980Z" fill="#0A0E1A" ${OL(4)}/>`;
  s += `<path d="M0 760 Q960 700 1920 760" stroke="#C83A2A" stroke-width="10" fill="none" opacity=".4"/>`;
  const r = R(8); for (let i = 0; i < 14; i++) { const x = r() * 1920, y = 420 + r() * 300; s += `<ellipse cx="${x}" cy="${y}" rx="18" ry="30" fill="#9AE0D0" opacity=".25"/><circle cx="${x}" cy="${y - 10}" r="8" fill="#CFF6EC" opacity=".5"/>`; }
  return s;
}
export function oeta(o = {}) { // a bare mountain top above the clouds
  const mode = o.mode || 'dusk';
  let s = sky(mode, { sun: o.sun, clouds: true }) + mountains(mode, 760);
  s += `<path d="M-100 1080 L300 760 Q700 640 960 660 Q1300 650 1640 760 L2020 1080Z" fill="#6A5A4E" ${OL()}/><path d="M-100 1080 L300 760 Q700 700 960 720 Q1300 710 1640 800 L2020 1080Z" fill="#5A4A40"/>`;
  return s;
}
export function olympus(o = {}) { // clouds and golden light, a temple floating on cloud
  let s = `<defs><radialGradient id="olg" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="#FFF4D6"/><stop offset=".5" stop-color="#F2C98A"/><stop offset="1" stop-color="#C98A6A"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#olg)"/>`;
  s += temple(960, 700, 0.9, '#F7F2E6', '#E2B43C');
  const r = R(14); for (let i = 0; i < 16; i++) { const x = r() * 2100 - 100, y = 760 + r() * 320, w = 160 + r() * 200; s += `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * 0.36}" fill="#FFFBF2" ${OL(4)}/>`; }
  s += `<rect y="940" width="1920" height="140" fill="#FFFBF2"/>`;
  return s;
}

export function forest(o = {}) { // Arcadian woods: pines on hills
  const mode = o.mode || 'day', hz = o.horizon ?? 720;
  let s = sky(mode, { sun: o.sun, clouds: true }) + mountains(mode, hz - 60);
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="${mode === 'snow' ? '#E6EAF0' : '#5A7A3A'}"/>`;
  const r = R(o.seed || 3); for (let i = 0; i < 9; i++) s += pine(60 + i * 230 + r() * 60, hz + 20 + r() * 30, 0.42 + r() * 0.15, mode === 'snow' ? '#3A5A4A' : '#2E5A32');
  if (mode === 'snow') for (let i = 0; i < 9; i++) s += `<ellipse cx="${60 + i * 230}" cy="${hz + 30}" rx="120" ry="24" fill="#F4F6FA"/>`;
  return s;
}
export function bolt(s = 1) { return `<path transform="scale(${s})" d="M-10 -120 L40 -30 L5 -30 L50 90 L-40 -10 L0 -10 L-30 -120Z" fill="#FFD24A" ${OL(4)}/>`; }

// ---------- creatures (origin = feet/ground centre, facing right) ----------
export function snake(x, y, s = 1, c = '#4A7A3A', flip = false, o = {}) {
  const d = shade(c, -0.3);
  return `<g ${T(x, y, s, flip)}><path d="M-160 0 Q-80 -60 -40 0 Q0 60 40 0 Q80 -70 60 -150 Q50 -210 110 -230" fill="none" stroke="${INK}" stroke-width="44" stroke-linecap="round"/><path d="M-160 0 Q-80 -60 -40 0 Q0 60 40 0 Q80 -70 60 -150 Q50 -210 110 -230" fill="none" stroke="${c}" stroke-width="32" stroke-linecap="round"/><path d="M-150 2 Q-80 -50 -40 6 Q0 56 40 6" fill="none" stroke="${d}" stroke-width="8" stroke-dasharray="14 14"/><ellipse cx="128" cy="-236" rx="46" ry="30" fill="${c}" ${OL()}/><circle cx="140" cy="-248" r="9" fill="#F2D23A" ${OL(3)}/><circle cx="142" cy="-248" r="3.5" fill="${INK}"/>${o.limp ? '' : `<path d="M172 -232 l30 -4 m-30 4 l28 10" stroke="#C83A2A" stroke-width="5" stroke-linecap="round"/>`}</g>`;
}
export function lion(x, y, s = 1, o = {}) {
  const c = o.c || '#D9A24A', m = o.mane || '#8A4A1E', d = shade(c, -0.25);
  const leg = (lx) => `<rect x="${lx - 26}" y="-170" width="52" height="170" rx="20" fill="${c}" ${OL()}/><ellipse cx="${lx + 6}" cy="-8" rx="36" ry="18" fill="${c}" ${OL(4)}/>`;
  let t = `<g ${T(x, y, s, o.flip)}><path d="M-250 -230 Q-330 -260 -320 -360" stroke="${INK}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M-250 -230 Q-330 -260 -320 -360" stroke="${c}" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="-320" cy="-370" r="22" fill="${m}" ${OL(4)}/>`;
  t += leg(-200) + leg(110) + `<ellipse cx="-40" cy="-220" rx="250" ry="110" fill="${c}" ${OL()}/><ellipse cx="-60" cy="-170" rx="170" ry="40" fill="${d}" opacity=".3"/>` + leg(-140) + leg(170);
  t += `<g transform="translate(220 -300)">`;
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; t += `<ellipse cx="${Math.cos(a) * 105}" cy="${Math.sin(a) * 105}" rx="62" ry="40" transform="rotate(${a * 57.3} ${Math.cos(a) * 105} ${Math.sin(a) * 105})" fill="${m}" ${OL(4)}/>`; }
  t += `<circle r="112" fill="${m}"/><circle r="92" fill="${c}" ${OL()}/><circle cx="-62" cy="-78" r="22" fill="${c}" ${OL(4)}/><circle cx="62" cy="-78" r="22" fill="${c}" ${OL(4)}/>`;
  t += o.dead ? `<path d="M-44 -16 l24 24 m0 -24 l-24 24 M20 -16 l24 24 m0 -24 l-24 24" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>` : `<path d="M-48 -26 L-14 -16 M48 -26 L14 -16" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><circle cx="-32" cy="-4" r="10" fill="${INK}"/><circle cx="32" cy="-4" r="10" fill="${INK}"/>`;
  t += o.roar ? `<path d="M-40 34 Q0 20 40 34 Q36 92 0 96 Q-36 92 -40 34Z" fill="#7A1E16" ${OL(4)}/><path d="M-30 36 l8 18 l8 -16 M22 36 l8 18 l-16 -2" fill="#fff" ${OL(2)}/><path d="M-22 22 L0 34 L22 22 L0 12Z" fill="#3A2418" ${OL(3)}/>` : `<path d="M-22 22 L0 34 L22 22 L0 12Z" fill="#3A2418" ${OL(3)}/><path d="M0 34 V50 M0 50 Q-20 64 -34 52 M0 50 Q20 64 34 52" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  return t + '</g></g>';
}
export function hydra(x, y, s = 1, o = {}) {
  const c = o.c || '#3E7A5A', d = shade(c, -0.3), n = o.heads ?? 7, burnt = o.burnt || 0;
  let t = `<g ${T(x, y, s)}><ellipse cx="0" cy="-60" rx="330" ry="150" fill="${c}" ${OL()}/><path d="M-260 -40 Q-420 -10 -470 -120" stroke="${INK}" stroke-width="70" fill="none" stroke-linecap="round"/><path d="M-260 -40 Q-420 -10 -470 -120" stroke="${c}" stroke-width="56" fill="none" stroke-linecap="round"/>`;
  for (let i = 0; i < n; i++) {
    const k = n === 1 ? 0.5 : i / (n - 1), bx = -200 + k * 400, hx = -520 + k * 1040, hy = -430 - Math.sin(k * Math.PI) * 220, mx = (bx + hx) / 2 + (k - 0.5) * -120, my = -300 - Math.sin(k * Math.PI) * 60;
    const p = `M${bx} -150 Q${mx} ${my} ${hx} ${hy}`, stump = i < burnt;
    t += `<path d="${p}" stroke="${INK}" stroke-width="58" fill="none" stroke-linecap="round"/><path d="${p}" stroke="${c}" stroke-width="44" fill="none" stroke-linecap="round"/>`;
    if (stump) t += `<circle cx="${hx}" cy="${hy}" r="28" fill="#2A1A14" ${OL(4)}/><path d="M${hx - 14} ${hy - 20} q14 -50 28 0" fill="#F08A2A" ${OL(3)}/>`;
    else t += `<g transform="translate(${hx} ${hy}) rotate(${(k - 0.5) * 50})"><ellipse rx="64" ry="42" fill="${c}" ${OL()}/><path d="M30 10 Q80 20 96 6 Q80 40 30 34Z" fill="#7A1E16" ${OL(3)}/><path d="M40 12 l8 12 l8 -10" fill="#fff"/><circle cx="8" cy="-16" r="11" fill="#F2D23A" ${OL(3)}/><circle cx="11" cy="-16" r="4.5" fill="${INK}"/><path d="M-30 -36 l-10 -30 l24 18 M-6 -40 l0 -30 l16 24" fill="${d}" ${OL(3)}/></g>`;
  }
  return t + `<path d="M-300 -10 Q0 40 300 -10" stroke="${d}" stroke-width="10" fill="none" opacity=".5"/></g>`;
}
function quad(c, o = {}) { // generic four-legged body, facing right; returns svg in local space (feet at 0)
  const d = shade(c, -0.25), L = o.leg || 170, bw = o.bw || 220, bh = o.bh || 95, by = -L - bh * 0.4;
  const leg = (lx, a) => `<g transform="translate(${lx} ${-L - 10}) rotate(${a})"><rect x="-17" y="0" width="34" height="${L + 10}" rx="12" fill="${c}" ${OL(4)}/><rect x="-19" y="${L - 10}" width="38" height="22" rx="6" fill="${o.hoof || '#2A1A14'}"/></g>`;
  const g = o.gallop ? [-24, 26, 22, -26] : [0, 0, 0, 0];
  return { s: leg(-bw * 0.65, g[0]) + leg(bw * 0.55, g[2]) + `<ellipse cx="0" cy="${by}" rx="${bw}" ry="${bh}" fill="${c}" ${OL()}/><ellipse cx="-10" cy="${by + bh * 0.45}" rx="${bw * 0.6}" ry="${bh * 0.3}" fill="${d}" opacity=".35"/>` + leg(-bw * 0.45, g[1]) + leg(bw * 0.75, g[3]), by, bw, bh };
}
export function deer(x, y, s = 1, o = {}) {
  const c = o.c || '#B8763E', q = quad(c, { leg: 190, bw: 170, bh: 70, gallop: o.run });
  return `<g ${T(x, y, s, o.flip)}>${q.s}<path d="M130 ${q.by - 30} L210 ${q.by - 190} L250 ${q.by - 170} L190 ${q.by}Z" fill="${c}" ${OL()}/><ellipse cx="250" cy="${q.by - 200}" rx="62" ry="36" fill="${c}" ${OL()}/><circle cx="262" cy="${q.by - 212}" r="7" fill="${INK}"/><path d="M220 ${q.by - 230} q-30 -60 -10 -110 m10 50 q-40 -10 -50 -40 M240 ${q.by - 232} q20 -70 70 -100 m-40 40 q40 0 60 -20" stroke="${INK}" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M220 ${q.by - 230} q-30 -60 -10 -110 m10 50 q-40 -10 -50 -40 M240 ${q.by - 232} q20 -70 70 -100 m-40 40 q40 0 60 -20" stroke="#F2C23A" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-170 ${q.by - 20} q-30 -20 -20 -50" stroke="${INK}" stroke-width="16" fill="none" stroke-linecap="round"/></g>`;
}
export function boar(x, y, s = 1, o = {}) {
  const c = o.c || '#5A3A2A', q = quad(c, { leg: 110, bw: 230, bh: 120 });
  let t = `<g ${T(x, y, s, o.flip)}>${q.s}`;
  for (let i = 0; i < 9; i++) t += `<path d="M${-160 + i * 38} ${q.by - 100} l14 -46 l14 44" fill="${shade(c, -0.35)}" ${OL(3)}/>`;
  t += `<path d="M170 ${q.by - 60} Q300 ${q.by - 40} 330 ${q.by + 10} Q300 ${q.by + 70} 170 ${q.by + 70}Z" fill="${c}" ${OL()}/><ellipse cx="330" cy="${q.by + 20}" rx="26" ry="34" fill="#C98A7A" ${OL(4)}/><path d="M290 ${q.by + 50} q30 -10 40 -60" stroke="${INK}" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M290 ${q.by + 50} q30 -10 40 -60" stroke="#F7F2E6" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="250" cy="${q.by - 20}" r="9" fill="#C83A2A" ${OL(3)}/><path d="M200 ${q.by - 70} l20 -40 l14 46" fill="${c}" ${OL(4)}/>`;
  return t + '</g>';
}
export function bull(x, y, s = 1, o = {}) {
  const c = o.c || '#F2ECDD', q = quad(c, { leg: 150, bw: 240, bh: 120 });
  return `<g ${T(x, y, s, o.flip)}>${q.s}<path d="M170 ${q.by - 80} Q300 ${q.by - 100} 340 ${q.by - 20} Q340 ${q.by + 60} 260 ${q.by + 70} L170 ${q.by + 40}Z" fill="${c}" ${OL()}/><path d="M270 ${q.by - 90} q-20 -70 -70 -80 M310 ${q.by - 80} q40 -60 20 -110" stroke="${INK}" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M270 ${q.by - 90} q-20 -70 -70 -80 M310 ${q.by - 80} q40 -60 20 -110" stroke="#E9DCC0" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="290" cy="${q.by - 30}" r="9" fill="${INK}"/><ellipse cx="320" cy="${q.by + 40}" rx="30" ry="24" fill="#D9A08A" ${OL(4)}/><path d="M-240 ${q.by - 20} q-40 30 -30 110" stroke="${INK}" stroke-width="14" fill="none" stroke-linecap="round"/></g>`;
}
export function cerberus(x, y, s = 1, o = {}) {
  const c = o.c || '#4A3A4E', q = quad(c, { leg: 170, bw: 250, bh: 110, hoof: '#1A1418' });
  let t = `<g ${T(x, y, s, o.flip)}>${q.s}<path d="M-250 ${q.by} Q-360 ${q.by - 40} -380 ${q.by - 150}" stroke="${INK}" stroke-width="40" fill="none" stroke-linecap="round"/><path d="M-250 ${q.by} Q-360 ${q.by - 40} -380 ${q.by - 150}" stroke="#4A6A3A" stroke-width="26" fill="none" stroke-linecap="round"/>`;
  for (const [hx, hy, a] of [[200, q.by - 230, -25], [310, q.by - 150, 0], [210, q.by - 50, 25]]) {
    t += `<path d="M130 ${q.by - 20} L${hx - 30} ${hy}" stroke="${INK}" stroke-width="90" stroke-linecap="round"/><path d="M130 ${q.by - 20} L${hx - 30} ${hy}" stroke="${c}" stroke-width="76" stroke-linecap="round"/>`;
    t += `<g transform="translate(${hx} ${hy}) rotate(${a})"><ellipse rx="78" ry="56" fill="${c}" ${OL()}/><path d="M40 -10 L130 4 L128 40 L40 44Z" fill="${c}" ${OL()}/><path d="M60 40 L128 40 M70 40 l8 16 l8 -16 M100 40 l8 16 l8 -16" stroke="#F7F2E6" stroke-width="5" fill="none"/><ellipse cx="128" cy="6" rx="12" ry="10" fill="${INK}"/><path d="M-40 -40 L-70 -110 L-10 -56Z" fill="${c}" ${OL(4)}/><circle cx="20" cy="-16" r="12" fill="#E23A2A" ${OL(3)}/><circle cx="23" cy="-16" r="5" fill="#FFD24A"/></g>`;
  }
  return t + '</g>';
}
export function horseM(x, y, s = 1, o = {}) { // man-eating mare: dark, wild mane, red eyes
  const c = o.c || '#3A2A2A', q = quad(c, { leg: 170, bw: 200, bh: 90, gallop: o.run });
  return `<g ${T(x, y, s, o.flip)}>${q.s}<path d="M140 ${q.by - 40} Q190 ${q.by - 120} 220 ${q.by - 190} L270 ${q.by - 170} Q250 ${q.by - 100} 210 ${q.by + 10}Z" fill="${c}" ${OL()}/><path d="M220 ${q.by - 190} Q240 ${q.by - 230} 300 ${q.by - 230} Q370 ${q.by - 220} 380 ${q.by - 170} Q378 ${q.by - 140} 340 ${q.by - 140} L270 ${q.by - 140}Z" fill="${c}" ${OL()}/><circle cx="300" cy="${q.by - 195}" r="10" fill="#E23A2A"/><path d="M340 ${q.by - 150} l10 10 l10 -10 l10 10" stroke="#F7F2E6" stroke-width="5" fill="none"/><path d="M150 ${q.by - 70} Q180 ${q.by - 170} 230 ${q.by - 210}" stroke="#C83A2A" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M-200 ${q.by - 30} Q-290 ${q.by + 10} -270 ${q.by + 110}" stroke="#C83A2A" stroke-width="24" fill="none" stroke-linecap="round"/></g>`;
}
export function centaur(x, y, s = 1, human = {}, o = {}) { // horse body + clipped human upper body (char options in `human`)
  const c = o.c || '#7A4A2A', q = quad(c, { leg: 170, bw: 210, bh: 90, gallop: o.run });
  const H = human.h || 640, id = `cn${Math.round(x)}${Math.round(y)}`;
  const top = char({ ...human, h: H });
  return `<g ${T(x, y, s, o.flip)}><defs><clipPath id="${id}"><rect x="-400" y="${-H - 200}" width="800" height="${H * 0.64 + 200 + 30}"/></clipPath></defs>${q.s}<path d="M-200 ${q.by - 20} Q-290 ${q.by + 20} -270 ${q.by + 120}" stroke="#2A1A14" stroke-width="22" fill="none" stroke-linecap="round"/><g transform="translate(150 ${q.by - 40 + H * 0.36})"><g clip-path="url(#${id})">${top}</g></g><ellipse cx="150" cy="${q.by - 30}" rx="80" ry="40" fill="${c}" ${OL(4)}/></g>`;
}

// ---------- props ----------
export const M = {
  cradle: (x, y, s = 1) => `<g ${T(x, y, s)}><path d="M-200 -160 Q-210 0 0 10 Q210 0 200 -160Z" fill="#C99A3A" ${OL()}/><path d="M-200 -160 Q0 -120 200 -160" stroke="${INK}" stroke-width="6" fill="none"/><circle cx="0" cy="-70" r="46" fill="none" stroke="#8A6A2A" stroke-width="10"/><path d="M-170 0 L-200 40 M170 0 L200 40" stroke="${INK}" stroke-width="14" stroke-linecap="round"/></g>`,
  jar: (x, y, s = 1) => `<g ${T(x, y, s)}><path d="M-150 -330 Q-260 -180 -170 0 L170 0 Q260 -180 150 -330Z" fill="#B8603E" ${OL()}/><ellipse cx="0" cy="-330" rx="150" ry="34" fill="#8A4A2E" ${OL()}/><path d="M-200 -200 Q0 -170 200 -200 M-190 -120 Q0 -90 190 -120" stroke="#E9C49A" stroke-width="10" fill="none"/><path d="M-190 -160 Q0 -130 190 -160" stroke="${INK}" stroke-width="6" fill="none" stroke-dasharray="18 22"/></g>`,
  pyre: (x, y, s = 1, lit = false) => { let t = `<g ${T(x, y, s)}>`; for (let i = 0; i < 6; i++) t += `<rect x="${-260 + (i % 2) * 20}" y="${-50 - i * 44}" width="${520 - (i % 2) * 40}" height="40" rx="18" fill="${['#7A5A3A', '#6A4A2E'][i % 2]}" ${OL(4)}/>`; if (lit) t += `<path d="M-240 -40 Q-260 -260 -150 -380 Q-120 -280 -60 -330 Q-40 -480 40 -560 Q60 -420 120 -380 Q200 -440 180 -300 Q260 -260 240 -40Z" fill="#F08A2A" ${OL(4)}/><path d="M-140 -60 Q-160 -220 -60 -280 Q-20 -200 20 -360 Q80 -260 120 -240 Q160 -160 140 -60Z" fill="#FFD24A"/>`; return t + '</g>'; },
  heavens: (x, y, s = 1) => { const r = R(21); let t = `<g ${T(x, y, s)}><circle r="300" fill="#1E2E6A" ${OL(7)}/><circle r="300" fill="none" stroke="#3E5AA6" stroke-width="40" opacity=".5"/>`; for (let i = 0; i < 40; i++) { const a = r() * 6.28, d = r() * 270; t += `<circle cx="${Math.cos(a) * d}" cy="${Math.sin(a) * d}" r="${2 + r() * 4}" fill="#F4EEDC"/>`; } return t + `<ellipse rx="330" ry="70" fill="none" stroke="#E2B43C" stroke-width="10" transform="rotate(-18)"/></g>`; },
  robe: (x, y, s = 1, glow = false) => `<g ${T(x, y, s)}><path d="M-120 -260 L-40 -280 Q0 -250 40 -280 L120 -260 L180 -140 L120 -120 L110 0 L-110 0 L-120 -120 L-180 -140Z" fill="#F2ECDD" ${OL()}/><path d="M-110 -40 H110" stroke="#A8282A" stroke-width="14"/>${glow ? `<path d="M-80 -200 q30 40 0 80 q-30 40 10 90 M40 -220 q30 50 -10 90 q-20 40 20 90" stroke="#7A2A6A" stroke-width="12" fill="none" opacity=".7" stroke-linecap="round"/>` : ''}</g>`,
  spindle: () => `<g><path d="M0 -40 V100" stroke="${INK}" stroke-width="10"/><path d="M0 -40 V100" stroke="#C99A5A" stroke-width="5"/><ellipse cx="0" cy="-10" rx="36" ry="28" fill="#F2ECDD" ${OL(3)}/><circle cx="0" cy="90" r="12" fill="#8A6A3A" ${OL(3)}/></g>`,
  club: (len = 300) => `<g transform="rotate(-20)"><path d="M-10 40 L-22 ${-len} Q0 ${-len - 50} 30 ${-len} L14 40Z" fill="#8A5A2E" ${OL(5)}/><circle cx="2" cy="${-len * 0.6}" r="9" fill="#5A3A1E"/><circle cx="-6" cy="${-len * 0.85}" r="8" fill="#5A3A1E"/></g>`,
  bow: (len = 300) => `<g><path d="M0 ${-len / 2} Q-90 0 0 ${len / 2}" stroke="${INK}" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M0 ${-len / 2} Q-90 0 0 ${len / 2}" stroke="#8A5A2E" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M0 ${-len / 2} V${len / 2}" stroke="#F2ECDD" stroke-width="3"/></g>`,
  arrow: (glow = false) => `<g><path d="M-120 0 H120" stroke="${INK}" stroke-width="10"/><path d="M-120 0 H120" stroke="#C99A5A" stroke-width="5"/><path d="M120 -14 L160 0 L120 14Z" fill="${glow ? '#5AC85A' : '#C9C4BC'}" ${OL(3)}/><path d="M-120 0 l-24 -16 M-120 0 l-24 16" stroke="#A8282A" stroke-width="8"/>${glow ? `<circle cx="160" cy="0" r="30" fill="#5AC85A" opacity=".35"/>` : ''}</g>`,
  lyre: () => `<g><path d="M-50 40 Q-80 -60 -50 -120 M50 40 Q80 -60 50 -120" stroke="${INK}" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M-50 40 Q-80 -60 -50 -120 M50 40 Q80 -60 50 -120" stroke="#C99A3A" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M-60 -100 H60" stroke="${INK}" stroke-width="12"/><path d="M-50 40 Q0 70 50 40" fill="#8A5A2E" ${OL(4)}/>${[-24, -8, 8, 24].map(x => `<path d="M${x} -100 V45" stroke="#F2ECDD" stroke-width="3"/>`).join('')}</g>`,
  apple: () => `<g><circle r="26" fill="#F2C23A" ${OL(4)}/><path d="M0 -26 q4 -14 14 -18" stroke="${INK}" stroke-width="5" fill="none"/></g>`,
  snakeHeld: (c = '#4A7A3A') => `<g transform="rotate(10)"><path d="M0 0 Q60 40 40 110 Q20 170 70 200" stroke="${INK}" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M0 0 Q60 40 40 110 Q20 170 70 200" stroke="${c}" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M0 0 Q-30 -30 -70 -20" stroke="${INK}" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M0 0 Q-30 -30 -70 -20" stroke="${c}" stroke-width="20" fill="none" stroke-linecap="round"/><ellipse cx="-80" cy="-22" rx="26" ry="17" fill="${c}" ${OL(4)}/><path d="M-90 -28 l8 6 m0 -6 l-8 6" stroke="${INK}" stroke-width="3"/></g>`,
};
