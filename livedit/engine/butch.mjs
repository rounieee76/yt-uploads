// Lived It kit: Butch Cassidy 1866-1908. Utah sagebrush valley + log cabin, a closed general store at night,
// red-rock canyon hideout (Robbers Roost), stone territorial prison, photographer's studio (Fort Worth, 1900),
// express car blown open, Patagonian ranch under the Andes, Bolivian adobe village + boarding-house room,
// animals (mule, sheep, cow) and paper props (I.O.U. note, pie, letter, pardon, the five-man photo, route map).
// Own drawings, same flat thick-outline style as bgs.mjs. No logos, no real brand marks.
import { INK, shade } from './chars.mjs';
import { sky } from './bgs.mjs';
const OL = (w = 5) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const R = (seed) => { let x = seed * 9301 + 49297; return () => ((x = (x * 9301 + 49297) % 233280) / 233280); };
const G = (x, y, s, inner, flip = false, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})">${inner}</g>`;
const T = (x, y, size, txt, fill = INK, font = 'Playfair', w = 900, anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-weight="${w}" font-size="${size}" fill="${fill}">${txt}</text>`;

const sage = (x, y, s = 1, c = '#8A9A6A') => G(x, y, s, `<path d="M-60 0 Q-80 -40 -50 -60 Q-40 -95 0 -90 Q40 -100 55 -62 Q85 -40 62 0Z" fill="${c}" ${OL(4)}/><path d="M-20 -30 Q0 -50 20 -30" stroke="${shade(c, -0.3)}" stroke-width="4" fill="none"/>`);
const poplar = (x, y, s = 1, c = '#5A7A3A') => G(x, y, s, `<rect x="-10" y="-60" width="20" height="60" fill="#5A3A26" ${OL(3)}/><path d="M0 -380 Q60 -250 46 -110 Q30 -50 0 -50 Q-30 -50 -46 -110 Q-60 -250 0 -380Z" fill="${c}" ${OL(4)}/>`);
const mesa = (x, base, w, h, c) => { // flat-topped butte with vertical cliffs, caprock and talus skirt
  let g = `<path d="M${x - w * 0.06} ${base} Q${x + w * 0.02} ${base - h * 0.32} ${x + w * 0.06} ${base - h * 0.34} L${x + w * 0.08} ${base - h} H${x + w * 0.92} L${x + w * 0.94} ${base - h * 0.34} Q${x + w * 0.98} ${base - h * 0.32} ${x + w * 1.06} ${base}Z" fill="${c}" ${OL(4)}/>`;
  g += `<rect x="${x + w * 0.07}" y="${base - h - 6}" width="${w * 0.86}" height="30" fill="${shade(c, 0.22)}" ${OL(4)}/>`;
  for (let i = 1; i < 7; i++) { const xx = x + w * (0.08 + i * 0.12); g += `<path d="M${xx} ${base - h + 30} L${xx + 6} ${base - h * 0.4}" stroke="${shade(c, -0.25)}" stroke-width="4"/>`; }
  g += `<path d="M${x - w * 0.06} ${base} Q${x + w * 0.5} ${base - h * 0.28} ${x + w * 1.06} ${base}Z" fill="${shade(c, 0.1)}" opacity=".6"/>`;
  return g; };
const tower = (side, hz, c) => { // foreground canyon wall, vertical cliff face
  const L = side === 'L';
  const pts = L ? [[0, 1080], [0, hz - 420], [150, hz - 430], [170, hz - 300], [250, hz - 290], [270, hz - 120], [360, hz - 100], [420, hz + 80], [470, 1080]]
               : [[1920, 1080], [1920, hz - 460], [1770, hz - 470], [1750, hz - 330], [1660, hz - 320], [1640, hz - 140], [1550, hz - 120], [1490, hz + 80], [1440, 1080]];
  let g = `<path d="M${pts.map(p => p.join(' ')).join(' L')}Z" fill="${c}" ${OL(5)}/>`;
  const xs = L ? [40, 100, 200, 300] : [1880, 1820, 1710, 1610];
  xs.forEach((x, i) => { g += `<path d="M${x} ${hz - 400 + i * 100} L${x + (L ? 8 : -8)} ${hz + 200}" stroke="${shade(c, -0.25)}" stroke-width="5"/>`; });
  g += `<path d="M${pts[1][0]} ${pts[1][1]} L${pts[2][0]} ${pts[2][1]}" stroke="${shade(c, 0.25)}" stroke-width="16"/>`;
  return g; };

export function logCabin(x, y, s = 1, lit = false, o = {}) {
  const wood = o.wood || '#8A5A34';
  let g = `<path d="M-300 -250 L0 -420 L300 -250Z" fill="#5A3E2A" ${OL()}/>`;
  g += `<rect x="-270" y="-260" width="540" height="260" fill="${wood}" ${OL()}/>`;
  for (let i = 0; i < 9; i++) g += `<rect x="-282" y="${-252 + i * 28}" width="564" height="24" rx="12" fill="${shade(wood, (i % 2) * 0.06)}" ${OL(3)}/>`;
  g += `<rect x="-60" y="-170" width="110" height="170" fill="#3A2618" ${OL(4)}/><rect x="120" y="-190" width="110" height="90" fill="${lit ? '#F4C76A' : '#4A5A6E'}" ${OL(4)}/><path d="M175 -190 V-100 M120 -145 H230" stroke="${INK}" stroke-width="4"/>`;
  g += `<rect x="150" y="-470" width="50" height="120" fill="#7A6A5A" ${OL(4)}/>`;
  if (o.smoke) g += `<g opacity=".55"><circle cx="180" cy="-520" r="30" fill="#D8D2C8"/><circle cx="210" cy="-580" r="40" fill="#D8D2C8"/><circle cx="250" cy="-650" r="50" fill="#D8D2C8"/></g>`;
  return G(x, y, s, g);
}

export function utahValley(o = {}) { // Circleville: sagebrush valley under snow-capped ranges
  const mode = o.mode || 'day', hz = o.horizon ?? 700, r = R(o.seed || 9);
  let s = sky(mode, { sun: o.sun, moon: o.moon, clouds: true });
  const far = { day: '#8A90A8', dusk: '#7A5A6A', dawn: '#9A8A9A', night: '#2A3050', snow: '#9AA0B0' }[mode] || '#8A90A8';
  s += `<path d="M0 ${hz} L180 ${hz - 260} L360 ${hz - 180} L620 ${hz - 380} L880 ${hz - 220} L1180 ${hz - 420} L1460 ${hz - 240} L1700 ${hz - 360} L1920 ${hz - 200} V${hz}Z" fill="${far}" ${OL(4)}/>`;
  s += `<path d="M560 ${hz - 330} L620 ${hz - 380} L680 ${hz - 330} L650 ${hz - 340} L620 ${hz - 315}Z M1110 ${hz - 360} L1180 ${hz - 420} L1250 ${hz - 360} L1210 ${hz - 372} L1180 ${hz - 345}Z M1650 ${hz - 315} L1700 ${hz - 360} L1750 ${hz - 315}Z" fill="#F2F4F6"/>`;
  const g = { day: '#B8A878', dusk: '#9A7A5A', dawn: '#A89878', night: '#3A3A44', snow: '#E2E6EC' }[mode] || '#B8A878';
  s += `<path d="M0 ${hz} Q500 ${hz - 40} 1000 ${hz - 10} T1920 ${hz - 20} V1080 H0Z" fill="${g}"/>`;
  for (let i = 0; i < 26; i++) { const x = r() * 1920, y = hz + 40 + r() * (1040 - hz); s += sage(x, y, 0.3 + (y - hz) / 900, mode === 'night' ? '#4A5A4A' : '#8A9A6A'); }
  if (o.fence) for (let x = 0; x < 1920; x += 170) s += `<rect x="${x}" y="${hz + 30}" width="12" height="90" fill="#6A4A2E" ${OL(3)}/><path d="M${x} ${hz + 50} h170 M${x} ${hz + 85} h170" stroke="#6A4A2E" stroke-width="8"/>`;
  if (o.cabin) s += logCabin(o.cabin[0], o.cabin[1], o.cabin[2] || 0.8, mode === 'night' || mode === 'dusk', { smoke: true });
  return s;
}

export function canyon(o = {}) { // Robbers Roost: maze of red-rock mesas and canyon walls
  const mode = o.mode || 'day', hz = o.horizon ?? 760;
  let s = sky(mode, { sun: o.sun, moon: o.moon, clouds: mode !== 'night' });
  const rock = { day: '#C2643A', dusk: '#A84A32', dawn: '#B86A4A', night: '#4A3040' }[mode] || '#C2643A';
  s += mesa(380, hz + 40, 420, 300, shade(rock, 0.16)) + mesa(1080, hz + 40, 520, 380, shade(rock, 0.2)) + mesa(-80, hz + 40, 300, 220, shade(rock, 0.14)) + mesa(1700, hz + 40, 320, 240, shade(rock, 0.12));
  s += tower('L', hz, rock) + tower('R', hz, shade(rock, -0.08));
  const sand = { day: '#D8A878', dusk: '#B8805A', dawn: '#C8987A', night: '#4A3A44' }[mode] || '#D8A878';
  s = s.replace(/(<path d="M0 1080)/, `<rect y="${hz + 30}" width="1920" height="${1050 - hz}" fill="${sand}"/>$1`);
  const r = R(17); for (let i = 0; i < 10; i++) s += sage(560 + r() * 800, hz + 110 + r() * 260, 0.35 + r() * 0.3, mode === 'night' ? '#3A4A3A' : '#7A8A5A');
  if (o.fire) s += `<g transform="translate(${o.fire[0]} ${o.fire[1]})"><path d="M-60 10 L60 10" stroke="#5A3A26" stroke-width="16"/><path d="M-40 0 Q-50 -70 0 -120 Q-10 -60 20 -55 Q20 -100 50 -130 Q60 -60 40 0Z" fill="#F08A2A" ${OL(3)}/></g>`;
  return s;
}

export function storeIn(o = {}) { // small frontier general store, closed for the night
  const lit = o.lit;
  let s = `<rect width="1920" height="1080" fill="${lit ? '#A8845A' : '#5A4A44'}"/>`;
  for (let x = 0; x < 1920; x += 64) s += `<path d="M${x} 0 V760" stroke="${lit ? '#8A6A44' : '#4A3A34'}" stroke-width="4"/>`;
  s += `<rect y="760" width="1920" height="320" fill="${lit ? '#6A4A30' : '#3E2E26'}"/>` + Array.from({ length: 5 }, (_, i) => `<path d="M0 ${790 + i * i * 14} H1920" stroke="#00000030" stroke-width="3"/>`).join('');
  // shelves left
  for (let k = 0; k < 3; k++) {
    const y = 220 + k * 170;
    s += `<rect x="60" y="${y}" width="620" height="18" fill="#5A3A26" ${OL(3)}/>`;
    for (let i = 0; i < 8; i++) { const c = ['#C84A3A', '#3A6A9A', '#D8B04A', '#6A8A4A'][(i + k) % 4]; s += `<rect x="${80 + i * 74}" y="${y - 90}" width="58" height="90" rx="6" fill="${c}" ${OL(3)}/><rect x="${80 + i * 74}" y="${y - 62}" width="58" height="30" fill="#F2EADA"/>`; }
  }
  // stack of folded blue jeans
  for (let i = 0; i < 6; i++) s += `<rect x="${1320}" y="${520 - i * 40}" width="240" height="40" rx="8" fill="${shade('#3A5A8A', (i % 2) * 0.08)}" ${OL(3)}/><path d="M1340 ${540 - i * 40} H1540" stroke="#C9A24A" stroke-width="2" stroke-dasharray="8 6"/>`;
  // window with moon
  s += `<rect x="760" y="120" width="420" height="320" fill="${lit ? '#BFD4E0' : '#1E2A48'}" ${OL(6)}/><path d="M970 120 V440 M760 280 H1180" stroke="${INK}" stroke-width="6"/>`;
  if (!lit) s += `<circle cx="1080" cy="200" r="34" fill="#F7EED4"/>`;
  s += `<g transform="translate(970 470) rotate(-4)"><rect x="-110" y="-40" width="220" height="80" fill="#E9D8A8" ${OL(4)}/>${T(0, 16, 46, 'CLOSED', '#A82A2A')}</g>`;
  return s;
}
export function storeCounter(o = {}) { // fg: counter with a pie under a glass dome
  let s = `<rect x="-20" y="${o.y ?? 860}" width="1960" height="260" fill="#6A4028" ${OL()}/><rect x="-20" y="${o.y ?? 860}" width="1960" height="34" fill="#8A5A34" ${OL(4)}/>`;
  if (o.pie !== false) s += B.pie(o.pieX ?? 1500, (o.y ?? 860) + 2, 1.1);
  return s;
}

export function stonePrison(o = {}) { // territorial penitentiary: stone walls, barred windows, yard
  const mode = o.mode || 'storm', hz = o.horizon ?? 820;
  let s = sky(mode, { clouds: true });
  s += `<rect x="260" y="${hz - 430}" width="1400" height="430" fill="#9A9088" ${OL(5)}/>`;
  for (let y = hz - 410; y < hz; y += 46) for (let x = 260 + ((y / 46) % 2) * 50; x < 1660; x += 100) s += `<rect x="${x}" y="${y}" width="96" height="42" fill="none" stroke="#7A7068" stroke-width="3"/>`;
  s += `<path d="M230 ${hz - 430} H1690 L1650 ${hz - 480} H270Z" fill="#6A625A" ${OL(4)}/>`;
  for (let i = 0; i < 8; i++) { const x = 340 + i * 165; s += `<rect x="${x}" y="${hz - 340}" width="70" height="110" fill="#2A2A30" ${OL(4)}/>` + [1, 2, 3].map(k => `<path d="M${x + k * 17.5} ${hz - 340} V${hz - 230}" stroke="#8A8A90" stroke-width="5"/>`).join(''); }
  s += `<rect x="860" y="${hz - 190}" width="200" height="190" fill="#3A2A22" ${OL(5)}/>${T(960, hz - 450, 44, 'PENITENTIARY', '#2A2420')}`;
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="#8A8070"/>`;
  return s;
}

export function studio(o = {}) { // photographer's studio: painted backdrop, drapes, rug, camera on tripod
  let s = `<rect width="1920" height="1080" fill="#6A5A4A"/>`;
  s += `<rect x="300" y="80" width="1320" height="760" fill="#A8B0A0" ${OL(5)}/>`;
  s += `<path d="M300 700 Q700 560 960 640 T1620 600 V840 H300Z" fill="#8A9A80"/><path d="M500 840 V360 Q500 320 540 320 H600 Q640 320 640 360 V840" fill="#C8C0B0" ${OL(4)}/><path d="M1300 840 V360 Q1300 320 1340 320 H1400 Q1440 320 1440 360 V840" fill="#C8C0B0" ${OL(4)}/>`;
  s += `<path d="M300 80 Q380 400 320 840 H300Z M1620 80 Q1540 400 1600 840 H1620Z" fill="#7A2A2A" ${OL(4)}/>`;
  s += `<rect y="840" width="1920" height="240" fill="#5A3A2A"/><ellipse cx="960" cy="960" rx="700" ry="90" fill="#8A3A2A" ${OL(4)}/>`;
  if (o.camera) s += B.camera(o.camera[0], o.camera[1], o.camera[2] || 1);
  return s;
}

export function expressCar(x, y, s = 1, blown = false) { // Union Pacific express car, intact or blown open
  let g = `<rect x="-420" y="-320" width="840" height="250" rx="14" fill="#7A3A2A" ${OL()}/><path d="M-440 -320 H440 L420 -356 H-420Z" fill="#3A2A22" ${OL(4)}/>`;
  g += `<rect x="-80" y="-290" width="160" height="200" fill="#5A2A1E" ${OL(4)}/>${T(0, -180, 30, 'EXPRESS', '#E9C46A', 'Oswald', 700)}`;
  g += [-300, 300].map(wx => `<circle cx="${wx - 60}" cy="-50" r="44" fill="#2A2A2E" ${OL(4)}/><circle cx="${wx + 60}" cy="-50" r="44" fill="#2A2A2E" ${OL(4)}/>`).join('');
  if (blown) {
    g += `<path d="M-180 -320 L-120 -380 L-40 -330 L40 -400 L120 -340 L200 -390 L220 -300 L180 -150 L-160 -140Z" fill="#1E1612" ${OL(4)}/>`;
    g += `<path d="M-60 -300 L-10 -240 L40 -310 L70 -230" stroke="#F08A2A" stroke-width="10" fill="none"/>`;
    const r = R(5); for (let i = 0; i < 18; i++) { const a = r() * Math.PI - Math.PI, d = 150 + r() * 320; g += `<rect x="${Math.cos(a) * d}" y="${-300 + Math.sin(a) * d}" width="46" height="24" fill="#9ABA8A" transform="rotate(${r() * 90} ${Math.cos(a) * d} ${-300 + Math.sin(a) * d})" ${OL(2)}/>`; }
  }
  return G(x, y, s, g);
}

export function andes(o = {}) { // Cholila valley, Patagonia: green valley, river, poplars, snowy Andes
  const mode = o.mode || 'day', hz = o.horizon ?? 700;
  let s = sky(mode, { sun: o.sun, clouds: true });
  const far = { day: '#6A7A9A', dusk: '#6A4A6A', dawn: '#8A7A9A', night: '#2A3050' }[mode] || '#6A7A9A';
  s += `<path d="M0 ${hz} L220 ${hz - 420} L420 ${hz - 300} L700 ${hz - 520} L980 ${hz - 330} L1260 ${hz - 560} L1560 ${hz - 340} L1780 ${hz - 470} L1920 ${hz - 360} V${hz}Z" fill="${far}" ${OL(4)}/>`;
  s += [[220, 420], [700, 520], [1260, 560], [1780, 470]].map(([x, h]) => `<path d="M${x - 110} ${hz - h + 120} L${x} ${hz - h} L${x + 120} ${hz - h + 130} L${x + 50} ${hz - h + 100} L${x - 20} ${hz - h + 140} L${x - 60} ${hz - h + 100}Z" fill="#F4F6F8"/>`).join('');
  const g = { day: '#7AA05A', dusk: '#6A6A44', dawn: '#8A9A6A', night: '#2A3A34' }[mode] || '#7AA05A';
  s += `<path d="M0 ${hz} Q600 ${hz - 50} 1200 ${hz - 10} T1920 ${hz - 30} V1080 H0Z" fill="${g}"/>`;
  s += `<path d="M1920 ${hz + 60} Q1400 ${hz + 120} 1200 ${hz + 220} T600 1080 H860 Q1100 ${hz + 300} 1500 ${hz + 180} T1920 ${hz + 120}Z" fill="#6A9ABA" ${OL(3)}/>`;
  for (let i = 0; i < 7; i++) s += poplar(80 + i * 120 + (i % 2) * 30, hz + 30 + (i % 3) * 10, 0.55, mode === 'night' ? '#2A4A30' : '#4A7A3A');
  if (o.cabin) s += logCabin(o.cabin[0], o.cabin[1], o.cabin[2] || 0.7, mode === 'night' || mode === 'dusk', { smoke: true });
  if (o.fence) for (let x = 0; x < 1920; x += 170) s += `<rect x="${x}" y="${hz + 60}" width="12" height="80" fill="#6A4A2E" ${OL(3)}/><path d="M${x} ${hz + 80} h170 M${x} ${hz + 110} h170" stroke="#6A4A2E" stroke-width="7"/>`;
  return s;
}

export function adobeTown(o = {}) { // San Vicente, Bolivia: adobe houses on a bare high plain
  const mode = o.mode || 'night', hz = o.horizon ?? 760;
  let s = sky(mode, { moon: o.moon, sun: o.sun, clouds: mode !== 'night' });
  const hill = { day: '#9A8A6A', dusk: '#7A5A4A', night: '#2A2A40' }[mode] || '#2A2A40';
  s += `<path d="M0 ${hz - 120} Q300 ${hz - 330} 640 ${hz - 220} Q980 ${hz - 380} 1320 ${hz - 240} Q1660 ${hz - 340} 1920 ${hz - 180} V${hz} H0Z" fill="${hill}" ${OL(4)}/>`;
  const wall = { day: '#C8A07A', dusk: '#A87A5A', night: '#5A4A50' }[mode] || '#5A4A50';
  const houses = o.houses || [[120, 380, 260], [520, 420, 230], [1320, 460, 250], [1720, 360, 220]];
  for (const [x, w, h] of houses) {
    s += `<rect x="${x - w / 2}" y="${hz - h}" width="${w}" height="${h}" fill="${wall}" ${OL(5)}/><path d="M${x - w / 2 - 20} ${hz - h} H${x + w / 2 + 20}" stroke="#5A3A26" stroke-width="18"/>`;
    s += `<rect x="${x - 40}" y="${hz - 140}" width="80" height="140" fill="#3A2A22" ${OL(4)}/><rect x="${x + w / 4 - 10}" y="${hz - h + 60}" width="54" height="54" fill="${mode === 'night' ? '#F4C76A' : '#3A2A22'}" ${OL(4)}/>`;
  }
  if (o.inn !== false) { const x = o.innX ?? 960; s += `<rect x="${x - 300}" y="${hz - 300}" width="600" height="300" fill="${shade(wall, 0.06)}" ${OL(6)}/><path d="M${x - 330} ${hz - 300} H${x + 330}" stroke="#5A3A26" stroke-width="22"/><rect x="${x - 60}" y="${hz - 170}" width="120" height="170" fill="#2A1E18" ${OL(5)}/><rect x="${x + 150}" y="${hz - 220}" width="80" height="80" fill="${mode === 'night' ? '#F4C76A' : '#3A2A22'}" ${OL(4)}/><path d="M${x + 190} ${hz - 220} V${hz - 140} M${x + 150} ${hz - 180} H${x + 230}" stroke="${INK}" stroke-width="4"/>`; }
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="${{ day: '#B89A6A', dusk: '#8A6A4A', night: '#3A3444' }[mode] || '#3A3444'}"/>`;
  return s;
}
export function adobeIn(o = {}) { // boarding-house room: adobe walls, candle niche, small barred window, bench
  let s = `<rect width="1920" height="1080" fill="#8A6A4E"/>`;
  const r = R(21); for (let i = 0; i < 40; i++) s += `<ellipse cx="${r() * 1920}" cy="${r() * 760}" rx="${30 + r() * 60}" ry="${8 + r() * 10}" fill="#7A5A40" opacity=".5"/>`;
  s += `<path d="M0 60 H1920" stroke="#4A3022" stroke-width="40"/>` + Array.from({ length: 9 }, (_, i) => `<rect x="${i * 230 + 40}" y="30" width="30" height="60" fill="#3A2418"/>`).join('');
  s += `<rect y="780" width="1920" height="300" fill="#5A4030"/>`;
  s += `<rect x="1380" y="220" width="220" height="200" fill="#1E2240" ${OL(6)}/>` + [1, 2, 3].map(k => `<path d="M${1380 + k * 55} 220 V420" stroke="#4A4A52" stroke-width="8"/>`).join('');
  s += `<path d="M380 360 Q440 300 500 360 V460 H380Z" fill="#4A3022" ${OL(4)}/><rect x="428" y="400" width="24" height="60" fill="#F2EADA" ${OL(2)}/><path d="M440 400 Q428 380 440 364 Q452 380 440 400Z" fill="#FFC85A"/>`;
  s += `<rect x="200" y="660" width="560" height="40" fill="#6A4028" ${OL(4)}/><rect x="230" y="700" width="30" height="90" fill="#5A3A22"/><rect x="700" y="700" width="30" height="90" fill="#5A3A22"/>`;
  return s;
}

export function mule(x, y, s = 1, c = '#6A5040', flip = false, o = {}) {
  const leg = (lx) => `<rect x="${lx - 14}" y="-160" width="28" height="160" rx="10" fill="${c}" ${OL(4)}/><rect x="${lx - 16}" y="-18" width="32" height="18" rx="5" fill="#2A1A14"/>`;
  let g = `${leg(-120)}${leg(100)}<ellipse cx="-10" cy="-210" rx="180" ry="85" fill="${c}" ${OL()}/>${leg(-80)}${leg(130)}`;
  g += `<path d="M120 -250 Q160 -320 190 -380 L250 -360 L280 -290 Q240 -270 200 -250 L170 -200Z" fill="${c}" ${OL()}/>`;
  g += `<path d="M190 -380 L170 -470 L215 -390Z M215 -385 L235 -470 L245 -380Z" fill="${c}" ${OL(4)}/>`;
  g += `<ellipse cx="272" cy="-300" rx="26" ry="20" fill="${shade(c, 0.3)}" ${OL(3)}/><circle cx="228" cy="-340" r="7" fill="${INK}"/><path d="M-190 -230 Q-240 -180 -220 -110" stroke="${INK}" stroke-width="10" fill="none"/>`;
  if (o.pack) g += `<rect x="-120" y="-330" width="200" height="110" rx="12" fill="#A88A5A" ${OL(4)}/><path d="M-120 -280 H80" stroke="#5A3A26" stroke-width="8"/>`;
  if (o.brand) g += `<circle cx="-60" cy="-215" r="30" fill="none" stroke="#2A1A14" stroke-width="6"/><path d="M-76 -198 L-60 -236 L-44 -198 M-70 -210 H-50" stroke="#2A1A14" stroke-width="6" fill="none"/>`;
  return G(x, y, s, g, flip);
}
export function sheep(x, y, s = 1, flip = false) {
  return G(x, y, s, `<rect x="-50" y="-60" width="14" height="60" fill="#3A3030"/><rect x="30" y="-60" width="14" height="60" fill="#3A3030"/><path d="M-90 -80 Q-110 -150 -50 -160 Q-20 -200 30 -170 Q90 -180 90 -110 Q100 -50 40 -50 H-60 Q-110 -40 -90 -80Z" fill="#F2EEE4" ${OL(4)}/><ellipse cx="100" cy="-130" rx="34" ry="26" fill="#3A3030" ${OL(3)}/><circle cx="110" cy="-136" r="5" fill="#F2EEE4"/>`, flip);
}
export function cow(x, y, s = 1, c = '#7A4A2A', flip = false) {
  return G(x, y, s, `<rect x="-110" y="-120" width="26" height="120" fill="${c}" ${OL(3)}/><rect x="80" y="-120" width="26" height="120" fill="${c}" ${OL(3)}/><rect x="-150" y="-260" width="300" height="160" rx="60" fill="${c}" ${OL(4)}/><ellipse cx="-40" cy="-200" rx="50" ry="36" fill="#F2EEE4"/><path d="M140 -250 L230 -240 L240 -160 L170 -150Z" fill="${c}" ${OL(4)}/><ellipse cx="235" cy="-165" rx="28" ry="20" fill="#E9B8A8" ${OL(3)}/><path d="M170 -250 Q150 -290 130 -280 M210 -248 Q230 -290 250 -280" stroke="#E9E0C8" stroke-width="8" fill="none"/><circle cx="200" cy="-215" r="6" fill="${INK}"/>`, flip);
}

export const B = {
  note: (x, y, s = 1, rot = -6) => G(x, y, s, `<rect x="-150" y="-100" width="300" height="200" fill="#F2EADA" ${OL(4)}/>${T(0, -30, 46, 'I.O.U.', INK)}<path d="M-110 20 H110 M-110 50 H80" stroke="#5A4A3A" stroke-width="5"/>${T(60, 86, 26, 'R. L. P.', '#3A3A6A', 'Playfair', 700)}`, false, rot),
  pie: (x, y, s = 1) => G(x, y, s, `<ellipse cx="0" cy="0" rx="120" ry="28" fill="#F2F2F0" ${OL(4)}/><path d="M-100 -4 Q-100 -60 0 -64 Q100 -60 100 -4Z" fill="#D8A050" ${OL(4)}/><path d="M-60 -40 L-20 -50 M10 -54 L50 -40 M-30 -24 L20 -30" stroke="#8A5A2A" stroke-width="5"/>`),
  blueberryPie: (x, y, s = 1) => G(x, y, s, `<ellipse cx="0" cy="0" rx="130" ry="32" fill="#F2F2F0" ${OL(4)}/><path d="M-110 -4 Q-110 -50 0 -56 Q110 -50 110 -4Z" fill="#D8A050" ${OL(4)}/><path d="M-80 -20 L80 -40 M-80 -40 L80 -20" stroke="#4A3A7A" stroke-width="12"/><circle cx="0" cy="-30" r="12" fill="#4A3A7A"/>`),
  jeans: (x, y, s = 1) => G(x, y, s, `<path d="M-60 -160 H60 L70 160 H20 L0 -40 L-20 160 H-70Z" fill="#3A5A8A" ${OL(4)}/><path d="M-60 -130 H60" stroke="#C9A24A" stroke-width="3" stroke-dasharray="8 6"/>`),
  letter: (x, y, s = 1, rot = 4) => G(x, y, s, `<rect x="-170" y="-110" width="340" height="220" fill="#F2EADA" ${OL(4)}/><path d="M-170 -110 L0 20 L170 -110" stroke="${INK}" stroke-width="4" fill="none"/><rect x="100" y="-90" width="50" height="60" fill="#C84A3A" ${OL(3)}/>`, false, rot),
  pardon: (x, y, s = 1) => G(x, y, s, `<rect x="-200" y="-270" width="400" height="540" fill="#F2E6C8" ${OL(5)}/>${T(0, -200, 40, 'PARDON')}${T(0, -150, 22, 'STATE OF WYOMING', '#3A2A22', 'Oswald', 600)}` + Array.from({ length: 8 }, (_, i) => `<path d="M-150 ${-90 + i * 34} H150" stroke="#8A7A6A" stroke-width="4"/>`).join('') + `<circle cx="110" cy="200" r="44" fill="#B83A2A" ${OL(4)}/><path d="M-160 210 Q-110 170 -60 210 T30 200" stroke="#2A2A5A" stroke-width="5" fill="none"/>`),
  photo5: (x, y, s = 1, rot = -3) => { // five men in suits and bowler hats, sepia studio photo
    let g = `<rect x="-330" y="-230" width="660" height="460" fill="#F2EADA" ${OL(5)}/><rect x="-300" y="-200" width="600" height="380" fill="#B8A07A"/>`;
    [[-200, 40, 1], [0, 40, 1], [200, 40, 1], [-100, -40, 0.95], [100, -40, 0.95]].forEach(([px, py, k]) => {
      g += `<g transform="translate(${px} ${py}) scale(${k})"><path d="M-70 140 Q-70 40 0 30 Q70 40 70 140Z" fill="#3A2E26"/><path d="M-14 36 L0 80 L14 36Z" fill="#F2EADA"/><circle cx="0" cy="0" r="34" fill="#D8B08A"/><ellipse cx="0" cy="-26" rx="46" ry="9" fill="#2A2420"/><path d="M-30 -26 Q-30 -70 0 -70 Q30 -70 30 -26Z" fill="#2A2420"/><path d="M-14 12 Q0 18 14 12" stroke="#5A3A26" stroke-width="5" fill="none"/></g>`;
    });
    g += T(0, 216, 26, 'FORT WORTH, 1900', '#5A4A3A', 'Oswald', 600);
    return G(x, y, s, g, false, rot);
  },
  camera: (x, y, s = 1) => G(x, y, s, `<path d="M-90 0 L0 -260 L90 0 M0 -260 V0" stroke="#5A3A26" stroke-width="12" fill="none"/><rect x="-110" y="-380" width="200" height="130" fill="#4A3A2A" ${OL(4)}/><path d="M90 -360 L170 -390 V-240 L90 -270Z" fill="#2A2420" ${OL(4)}/><circle cx="175" cy="-315" r="30" fill="#5A6A7A" ${OL(4)}/><path d="M-110 -380 Q-200 -300 -150 -180" fill="#1E1A18" stroke="${INK}" stroke-width="4"/>`),
  dynamite: (x, y, s = 1) => G(x, y, s, [-40, 0, 40].map(dx => `<rect x="${dx - 18}" y="-120" width="36" height="120" rx="6" fill="#C83A2A" ${OL(3)}/>`).join('') + `<path d="M-60 -60 H60" stroke="#5A3A26" stroke-width="10"/><path d="M0 -120 Q20 -170 60 -180" stroke="${INK}" stroke-width="4" fill="none"/><circle cx="62" cy="-182" r="10" fill="#FFC85A"/>`),
  moneySack: (x, y, s = 1, txt = '$') => G(x, y, s, `<path d="M-90 0 Q-130 -120 -40 -170 L-60 -210 H60 L40 -170 Q130 -120 90 0Z" fill="#C8B080" ${OL(5)}/><path d="M-50 -190 H50" stroke="#5A3A26" stroke-width="10"/>${T(0, -60, 70, txt, '#3A5A2A')}`),
  map: (x, y, s = 1, step = 3) => { // Americas route: Utah -> New York -> Buenos Aires -> Cholila -> Bolivia
    let g = `<rect x="-420" y="-300" width="840" height="600" fill="#BFD4E0" ${OL(5)}/>`;
    g += `<path d="M-400 -280 L-60 -290 L40 -240 L20 -170 L-40 -120 L-80 -60 L-110 -30 L-60 0 L-30 20 L-50 26 L-130 -20 L-200 -70 L-300 -130 L-400 -190Z" fill="#C8B888" ${OL(4)}/>`;
    g += `<path d="M-30 34 L90 24 L200 90 L190 150 L130 210 L80 270 L40 292 L20 230 L10 160 L-20 100Z" fill="#C8B888" ${OL(4)}/>`;
    const pts = { utah: [-260, -180], ny: [-20, -200], ba: [140, 170], cho: [50, 240], bol: [70, 90] };
    const seq = [['utah', 'ny'], ['ny', 'ba'], ['ba', 'cho'], ['cho', 'bol']].slice(0, step);
    seq.forEach(([a, b]) => { const [x1, y1] = pts[a], [x2, y2] = pts[b]; g += `<path d="M${x1} ${y1} Q${(x1 + x2) / 2 + 90} ${(y1 + y2) / 2 - 20} ${x2} ${y2}" stroke="#A82A2A" stroke-width="7" stroke-dasharray="16 10" fill="none"/>`; });
    const lab = { utah: ['UTAH', -22, 'end'], ny: ['NEW YORK', 22, 'start'], ba: ['BUENOS AIRES', 22, 'start'], cho: ['CHOLILA', -22, 'end'], bol: ['BOLIVIA', 22, 'start'] };
    const shown = new Set(seq.flat()); if (!shown.size) shown.add('utah');
    for (const k of shown) { const [px, py] = pts[k], [t, dx, an] = lab[k]; g += `<circle cx="${px}" cy="${py}" r="12" fill="#A82A2A" ${OL(3)}/>${T(px + dx, py + 10, 30, t, INK, 'Oswald', 700, an)}`; }
    return G(x, y, s, g);
  },
  wanted: (x, y, s = 1, name = 'BUTCH CASSIDY', rot = -3) => G(x, y, s, `<rect x="-200" y="-280" width="400" height="560" fill="#E9D8A8" ${OL(5)}/>${T(0, -200, 72, 'WANTED')}<rect x="-130" y="-170" width="260" height="220" fill="#B89A6A" ${OL(3)}/><circle cx="0" cy="-90" r="56" fill="#8A6A4A"/><path d="M-62 -110 Q-60 -170 0 -172 Q60 -170 62 -110 L100 -104 Q0 -84 -100 -104Z" fill="#4A3A2A"/><path d="M-110 50 Q0 -40 110 50Z" fill="#5A4030"/>${T(0, 125, name.length > 12 ? 38 : 46, name, INK, 'Oswald', 700)}${T(0, 205, 64, 'REWARD', '#8E2A24', 'Anton', 400)}`, false, rot),
  bill: (x, y, s = 1, n = '5') => G(x, y, s, `<rect x="-260" y="-120" width="520" height="240" rx="10" fill="#B8CCA0" ${OL(5)}/><rect x="-230" y="-92" width="460" height="184" rx="6" fill="none" stroke="#5A7A4A" stroke-width="5"/><circle cx="0" cy="0" r="70" fill="#D8E4C4" ${OL(4)}/>${T(0, 30, 90, n, '#3A5A2A', 'Anton', 400)}${T(-180, -40, 56, n, '#3A5A2A', 'Anton', 400)}${T(180, 80, 56, n, '#3A5A2A', 'Anton', 400)}`, false, -4),
  hatFloor: (x, y, s = 1, c = '#4A3E32') => G(x, y, s, `<ellipse cx="0" cy="0" rx="120" ry="26" fill="${c}" ${OL(4)}/><path d="M-60 -4 Q-62 -60 0 -64 Q62 -60 60 -4Z" fill="${shade(c, 0.1)}" ${OL(4)}/>`),
  flash: (x, y, s = 1) => G(x, y, s, `<path d="M0 -60 L14 -16 L60 -20 L22 6 L40 50 L0 22 L-40 50 L-22 6 L-60 -20 L-14 -16Z" fill="#FFB848" ${OL(3)}/>`),
  dna: (x, y, s = 1) => G(x, y, s, `<rect x="-200" y="-260" width="400" height="520" fill="#F2F4F6" ${OL(5)}/>` + Array.from({ length: 11 }, (_, i) => { const yy = -210 + i * 40, dx = Math.sin(i * 0.7) * 90; return `<path d="M${-dx} ${yy} H${dx}" stroke="#8A9AB0" stroke-width="6"/><circle cx="${-dx}" cy="${yy}" r="10" fill="#3A6A9A"/><circle cx="${dx}" cy="${yy}" r="10" fill="#C84A3A"/>`; }).join('') + `<g transform="rotate(-14)"><rect x="-170" y="150" width="340" height="80" fill="none" stroke="#B82A2A" stroke-width="8"/>${T(0, 208, 52, 'NO MATCH', '#B82A2A')}</g>`),
  candle: (x, y, s = 1) => G(x, y, s, `<rect x="-14" y="-80" width="28" height="80" fill="#F2EADA" ${OL(3)}/><path d="M0 -80 Q-16 -110 0 -136 Q16 -110 0 -80Z" fill="#FFC85A"/>`),
  cross: (x, y, s = 1) => G(x, y, s, `<rect x="-12" y="-200" width="24" height="200" fill="#6A4A30" ${OL(3)}/><rect x="-70" y="-160" width="140" height="22" fill="#6A4A30" ${OL(3)}/><ellipse cx="0" cy="6" rx="110" ry="24" fill="#5A4A3A"/>`),
  coins: (x, y, s = 1) => G(x, y, s, Array.from({ length: 12 }, (_, i) => `<ellipse cx="${(i % 6) * 40 - 100}" cy="${-Math.floor(i / 6) * 16 - (i % 2) * 6}" rx="22" ry="8" fill="#D8D8DC" ${OL(2)}/>`).join('')),
};
