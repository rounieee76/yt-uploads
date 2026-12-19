// Scene list for "Your $1,199 Cruise Ticket Doesn't Pay for the Cruise"
// Palette: night at sea — deep navy, ship white, sunset coral, deck gold; lime = money kept, red = costs/shortfall.
import { C, el, text, count, stamp, hl, person, setExtraCss } from './lib.mjs';

export default function scenes(Q, E) {
  const S = [];
  const BG = 'radial-gradient(ellipse 95% 85% at 50% 30%, #12304F 0%, #06121F 75%)', PANEL = '#0F2236', STEEL = '#25486B',
    CO = '#FF7A59', G = '#FFC845', SEA = '#0B3A5E', SHIP = '#F4F6F8';
  const add = (cue, o) => S.push({ cue, bg: BG, ...o });
  const rel = (t) => Math.max(0, t - Q._s).toFixed(2);
  setExtraCss('@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}@keyframes wave{from{transform:translateX(0)}to{transform:translateX(-240px)}}@keyframes tilt{from{transform:rotate(0)}to{transform:rotate(-6deg)}}@keyframes shine{0%,100%{opacity:.35}50%{opacity:1}}');
  const chip = (s, o) => el(`<div style="display:inline-block;padding:20px 32px;border-radius:999px;background:${o.bg || PANEL};border:3px solid ${o.bd || STEEL};font-size:${o.size || 40}px;font-weight:800;white-space:nowrap;color:${o.color || C.paper}">${s}</div>`, { fx: 'pop', dur: .45, ...o });
  const chapter = (n, title, sub) => () =>
    el(`<div style="width:1920px;height:1080px;background:${CO}"></div>`, { left: 0, top: 0, in: Q._s, fx: 'wipe', dur: .5 }) +
    text(n, { left: 140, top: 330, size: 54, color: C.ink, w: 900, in: Q._s + .15, css: 'letter-spacing:.14em' }) +
    text(title, { left: 140, top: 420, size: 128, color: C.ink, w: 900, in: Q._s + .3 }) +
    (sub ? text(sub, { left: 144, top: 790, size: 42, color: '#2A0F08', w: 800, in: Q._s + .6 }) : '');
  const box = (html, o) => el(`<div style="width:${o.w}px;${o.h ? `height:${o.h}px;` : ''}background:${o.bg || PANEL};border-radius:14px;padding:${o.pad || 36}px;border:3px solid ${o.bd || STEEL};color:${C.paper}">${html}</div>`, { fx: 'up', ...o });
  const coin = (s, c = C.lime, d = 120) => `<div style="width:${d}px;height:${d}px;border-radius:50%;background:${c};display:flex;align-items:center;justify-content:center;font-size:${d * .3}px;font-weight:900;color:${C.ink}">${s}</div>`;

  // ── drawings (generic, no logos) ──
  const ship = (w = 900, o = {}) => {
    const win = Array.from({ length: 22 }, (_, i) => `<rect x="${150 + i * 30}" y="190" width="16" height="12" rx="3" fill="${o.lit ? G : '#9FB3C8'}"/><rect x="${170 + i * 28}" y="150" width="14" height="10" rx="3" fill="${o.lit ? G : '#9FB3C8'}"/>`).join('');
    const balc = Array.from({ length: 16 }, (_, i) => `<rect x="${200 + i * 34}" y="112" width="22" height="12" rx="3" fill="${o.lit ? '#FFE3A0' : '#BFD0E0'}"/>`).join('');
    return `<svg width="${w}" height="${w * .36}" viewBox="0 0 1000 360">
    <path d="M40 220 L960 220 L900 320 L110 320 Z" fill="${o.hull || '#16324F'}"/><rect x="40" y="214" width="920" height="12" fill="${CO}"/>
    <path d="M120 220 L180 90 L860 90 L900 220 Z" fill="${SHIP}"/><path d="M230 90 L270 40 L720 40 L760 90 Z" fill="#E6EBF0"/>
    <path d="M600 40 L620 -4 L690 -4 L700 40 Z" fill="${CO}"/>${win}${balc}
    <rect x="330" y="60" width="300" height="10" rx="4" fill="#9FB3C8"/></svg>`;
  };
  const sea = (t, y = 860) => el(`<div style="width:2400px;height:240px;background:${SEA};animation:wave 6s linear ${rel(t)}s infinite both"><svg width="2400" height="40" viewBox="0 0 2400 40" style="position:absolute;top:-20px">${Array.from({ length: 20 }, (_, i) => `<path d="M${i * 120} 20 Q${i * 120 + 30} 0 ${i * 120 + 60} 20 T${i * 120 + 120} 20" fill="none" stroke="#2C6E9E" stroke-width="6"/>`).join('')}</svg></div>`, { left: 0, top: y, in: t, fx: 'fade' });
  const keycard = (w = 360, o = {}) => `<svg width="${w}" height="${w * 1.6}" viewBox="0 0 360 576">
    <path d="M120 0 L170 250 M240 0 L190 250" stroke="${CO}" stroke-width="22" stroke-linecap="round"/><rect x="155" y="230" width="50" height="40" rx="8" fill="#9FB3C8"/>
    <rect x="20" y="260" width="320" height="300" rx="26" fill="${SHIP}"/><rect x="20" y="260" width="320" height="80" rx="26" fill="${SEA}"/><rect x="20" y="310" width="320" height="30" fill="${SEA}"/>
    <text x="180" y="315" text-anchor="middle" font-family="M" font-weight="900" font-size="34" fill="${G}">GUEST</text>
    <text x="50" y="410" font-family="M" font-weight="800" font-size="30" fill="#33465A">CABIN 7214</text>
    <text x="50" y="455" font-family="M" font-weight="700" font-size="26" fill="#6B7C8D">${o.line || 'CHARGE TO ROOM'}</text>
    <rect x="50" y="490" width="120" height="36" rx="6" fill="${G}"/></svg>`;
  const plate = (w = 260) => `<svg width="${w}" height="${w * .7}" viewBox="0 0 260 182"><ellipse cx="130" cy="110" rx="125" ry="66" fill="#E8EEF4"/><ellipse cx="130" cy="104" rx="92" ry="46" fill="#fff"/>
    <circle cx="100" cy="96" r="24" fill="#F2B84B"/><circle cx="150" cy="92" r="20" fill="#7CC36B"/><rect x="118" y="104" width="54" height="22" rx="8" fill="#D9653B"/></svg>`;
  const glass = (w = 160) => `<svg width="${w}" height="${w * 1.5}" viewBox="0 0 160 240"><path d="M10 10 L150 10 L80 110 Z" fill="${CO}"/><path d="M30 10 L130 10 L80 82Z" fill="#FFB199"/><rect x="74" y="108" width="12" height="100" fill="#DDE6EE"/><rect x="34" y="206" width="92" height="14" rx="7" fill="#DDE6EE"/><circle cx="128" cy="22" r="18" fill="${C.lime}"/></svg>`;
  const drop = (w = 140, c = '#2B2B2B') => `<svg width="${w}" height="${w * 1.3}" viewBox="0 0 140 182"><path d="M70 0 C70 0 0 90 0 120 A70 62 0 0 0 140 120 C140 90 70 0 70 0Z" fill="${c}"/><ellipse cx="46" cy="118" rx="12" ry="22" fill="#ffffff33"/></svg>`;
  const people = (n, c, t, size = 34, gap = 12) => Array.from({ length: n }, (_, i) => `<div class="a" style="left:${i * (size + gap)}px;top:0;width:${size}px;height:${size * 2}px;animation:up .35s ease ${rel(t + i * .04)}s both"><div style="width:${size * .7}px;height:${size * .7}px;margin:0 auto;border-radius:50%;background:${c}"></div><div style="width:${size}px;height:${size * 1.2}px;margin-top:4px;border-radius:${size / 2}px ${size / 2}px 6px 6px;background:${c}"></div></div>`).join('');
  const docCard = (o) => el(`<div style="width:${o.w || 900}px;background:${C.paper};padding:46px 56px 52px;border-radius:6px;box-shadow:0 30px 0 rgba(0,0,0,.25)">
    <div style="display:flex;justify-content:space-between;font-size:20px;font-weight:800;letter-spacing:.16em;color:#6B7065">${o.kind}<span>${o.date}</span></div>
    <div style="height:3px;background:#22261F;margin:16px 0 22px"></div>
    <div style="font-size:24px;font-weight:700;color:#6B7065;margin-bottom:8px">${o.issuer}</div>
    <div style="font-size:38px;font-weight:800;color:#11140F;line-height:1.25">${o.body}</div></div>`, { fx: 'up', ...o });
  const mark = (s, c, t) => `<span style="position:relative;display:inline-block"><b style="position:absolute;left:-6px;right:-6px;top:4px;bottom:4px;background:${c};opacity:.8;transform-origin:left;animation:grow .7s cubic-bezier(.2,.8,.2,1) ${rel(t)}s both"></b><span style="position:relative">${s}</span></span>`;

  // the week's cost bar: scale $1,447, dashed line at the $1,199 ticket; slices appear at their own times
  const SL = [
    { k: 'go', v: 229, c: '#5B8DEF', lb: 'agents · flights · ports · card fees' },
    { k: 'food', v: 103, c: '#7CC36B', lb: 'food' },
    { k: 'crew', v: 178, c: '#3FB6A8', lb: 'crew pay' },
    { k: 'fuel', v: 124, c: '#8D8D8D', lb: 'fuel' },
    { k: 'run', v: 269, c: '#6C7A89', lb: 'running the ship' },
    { k: 'hq', v: 234, c: '#B08BE0', lb: 'ads & head office' },
    { k: 'wear', v: 192, c: '#C9A26B', lb: 'wear' },
    { k: 'bank', v: 118, c: C.red, lb: 'interest' }];
  const costBar = (times, o = {}) => {
    const { x = 140, y = 520, w = 1640, h = 130 } = o; let s = '', cx = 0;
    for (const sl of SL) { const sw = w * sl.v / 1447, t = times[sl.k];
      if (t !== undefined) s += `<div class="a" style="left:${cx}px;top:0;width:${sw + .5}px;height:${h}px;background:${sl.c};transform-origin:left;animation:grow .6s cubic-bezier(.2,.8,.2,1) ${rel(t)}s both"></div>` +
        `<div class="a" style="left:${cx}px;top:${h / 2 - 26}px;width:${sw}px;text-align:center;font-size:${sw > 120 ? 44 : 34}px;font-weight:900;color:${C.ink};animation:fade .4s ease ${rel(t + .3)}s both">$${sl.v}</div>` +
        (o.labels !== false && o.focus === sl.k ? `<div class="a" style="left:${Math.min(cx, w - 520)}px;top:${h + 24}px;width:900px;font-size:36px;font-weight:800;color:${sl.c};animation:fade .4s ease ${rel(t + .3)}s both">${sl.lb}</div>` : '');
      cx += sw; }
    const tx = w * 1199 / 1447;
    return el(`<div class="a" style="left:-6px;top:-6px;width:${w + 12}px;height:${h + 12}px;border:4px solid ${STEEL};border-radius:8px"></div>` + s +
      `<div class="a" style="left:${tx}px;top:-70px;height:${h + 90}px;border-left:6px dashed ${G}"></div><div class="a" style="left:${tx - 330}px;top:-120px;width:320px;text-align:right;font-size:34px;font-weight:900;color:${G}">your ticket $1,199</div>`, { left: x, top: y });
  };
  const ticket = (price, o = {}) => el(`<div style="position:relative;width:${o.w || 700}px;height:${o.h || 320}px;background:${o.bg || G};border-radius:22px;display:flex;align-items:center;-webkit-mask:radial-gradient(circle at 0 50%,transparent 34px,#000 35px) left/51% 100% no-repeat,radial-gradient(circle at 100% 50%,transparent 34px,#000 35px) right/51% 100% no-repeat">
    <div style="position:absolute;left:${(o.w || 700) * .72}px;top:24px;bottom:24px;border-left:5px dashed ${C.ink}55"></div>
    <div style="margin-left:70px"><div style="font-size:${(o.h || 320) * .09}px;font-weight:900;letter-spacing:.18em;color:${C.ink}aa">${o.lab || '7 NIGHTS'}</div>
    <div style="font-size:${(o.h || 320) * .36}px;font-weight:900;color:${C.ink};line-height:1">${price}</div></div>
    <div style="position:absolute;left:${(o.w || 700) * .76}px;font-size:${(o.h || 320) * .085}px;font-weight:900;color:${C.ink}99;transform:rotate(-90deg);letter-spacing:.2em">CABIN</div></div>`, { fx: 'pop', ...o });

  const K10 = 'Carnival Corporation & plc Form 10-K, fiscal 2025 (year to Nov 30, 2025)';
  const EST = K10 + '; per-passenger-week math = our estimate (line ÷ 101.7M passenger days × 7)';
  const HIST = 'Cruise Critic, "Carnival Cruise Line History"; Cruise Hive, "The Original Mardi Gras"';

  // ───────────── COLD OPEN ─────────────
  add(0, { body: () => {
    const d = Q("and that ticket doesn't even pay");
    return text('AVERAGE CARNIVAL TICKET · 7 NIGHTS · 2025', { left: 120, top: 110, size: 34, color: C.gray, in: 0, css: 'letter-spacing:.12em' }) +
      ticket('$1,199', { left: 120, top: 190, in: 0, dur: .4 }) +
      el(ship(760, { lit: true }), { left: 1060, top: 330, in: .3, fx: 'right' }) + sea(.3, 900) +
      stamp(`DOESN'T PAY<br>FOR THE CRUISE`, { left: 140, top: 600, in: d, size: 64, color: C.red }); },
    src: EST });

  add('By our math', { body: () => {
    const t = Q('By our math'), n = Q('$1,447 on you');
    return text('what the ship spends on you in a week', { left: 120, top: 150, size: 48, color: C.gray, in: t }) +
      count({ from: 1199, to: 1447, pre: '$', size: 240, color: C.red, t: n, left: 110, top: 220, dur: 1.2 }) +
      text('vs your ticket: $1,199', { left: 130, top: 500, size: 64, color: G, in: n + .6 }) +
      text('our estimate from the 2025 annual report', { left: 130, top: 600, size: 36, color: C.gray, in: n + .9 }) +
      el(coin('−$', C.red, 220), { left: 1420, top: 300, in: n + .4, fx: 'pop' }); },
    src: EST });

  add('So why does the biggest cruise company', { body: () => {
    const t = Q('So why does the biggest cruise company');
    return el(ship(1300, { lit: true }), { left: 310, top: 330, in: t, fx: 'up' }) + sea(t, 800) +
      text('the biggest cruise company in the world', { left: 120, top: 130, size: 58, in: t + .2 }) +
      text('?', { left: 1640, top: 90, size: 260, color: G, w: 900, in: Q('keep selling them'), fx: 'pop' }); } });

  add('Picture it', { body: () => {
    const t = Q('Picture it'), k = Q('with a plastic card');
    return el(`<div style="width:1920px;height:1080px;background:linear-gradient(#FF9A6B,#7A3F6B 45%,#12304F 80%)"></div>`, { left: 0, top: 0, in: t, fx: 'fade' }) +
      el(`<div style="width:240px;height:240px;border-radius:50%;background:#FFD27A"></div>`, { left: 1080, top: 150, in: t, fx: 'fade' }) +
      el(ship(1100), { left: 80, top: 420, in: t + .1, fx: 'up' }) + sea(t, 820) +
      text('SUNDAY AFTERNOON · MIAMI', { left: 120, top: 110, size: 52, color: C.white, in: Q("It's Sunday afternoon"), css: 'letter-spacing:.1em' }) +
      text('up the gangway…', { left: 120, top: 190, size: 46, color: C.white, in: Q('walking up the gangway') }) +
      el(keycard(300), { left: 1450, top: 330, in: k, fx: 'pop' }); } });

  add('That card opens your cabin door', { body: () => {
    const t = Q('That card opens your cabin door'), p = Q('and it pays for everything');
    return el(keycard(360), { left: 140, top: 180, in: t, fx: 'pop' }) +
      text('opens your cabin', { left: 640, top: 300, size: 80, in: t + .2 }) +
      text(`pays for ${hl('everything', G)} on board`, { left: 640, top: 440, size: 80, in: p }) +
      el(`<div style="width:900px;height:10px;background:${G}"></div>`, { left: 640, top: 580, in: p + .3, fx: 'wipe' }); } });

  add('The buffet is included', { body: () => {
    const t = Q('The buffet is included');
    const row = (s, tt, y) => el(`<div style="display:flex;align-items:center;gap:30px"><div style="width:80px;height:80px;border-radius:50%;background:${C.lime};display:flex;align-items:center;justify-content:center;font-size:56px;font-weight:900;color:${C.ink}">✓</div><div style="font-size:72px;font-weight:800;color:${C.paper}">${s}</div></div>`, { left: 140, top: y, in: tt, fx: 'left' });
    return text('INCLUDED IN THE FARE', { left: 140, top: 110, size: 40, color: G, in: t, css: 'letter-spacing:.14em' }) +
      row('the buffet', t, 220) + row('the shows', Q('The shows are included'), 380) + row('the pool & the ice cream machine', Q('The pool and the ice cream'), 540) +
      el(plate(380), { left: 1360, top: 220, in: t + .2, fx: 'pop' }); } });

  add('It feels like you found the cheapest', { body: () => {
    const t = Q('It feels like you found');
    return text('the cheapest vacation', { left: 120, top: 330, size: 130, in: t }) +
      text('in America?', { left: 120, top: 490, size: 130, color: G, in: Q('vacation in America') }); } });

  add('You did.', { body: () => {
    const t = Q('You did.');
    return text('You did.', { left: 120, top: 300, size: 150, in: t }) +
      text(`And that's ${hl('the plan', C.lime)}.`, { left: 120, top: 500, size: 120, in: Q("And that's exactly the plan") }); } });

  add("Today we're following one Carnival ticket", { body: () => {
    const t = Q("Today we're following one Carnival ticket");
    return text('FOLLOW ONE TICKET', { left: 120, top: 140, size: 46, color: G, in: t, css: 'letter-spacing:.14em' }) +
      docCard({ kind: 'ANNUAL REPORT · FORM 10-K', date: 'FISCAL 2025', issuer: 'Carnival Corporation & plc', body: 'Consolidated Statements of Income', left: 120, top: 240, w: 860, in: Q("through the company's 2025 annual report") }) +
      text(`${hl('dollar', C.lime)} by ${hl('dollar', C.lime)}`, { left: 1040, top: 400, size: 90, in: Q('dollar by dollar') }) +
      el(coin('$', C.lime, 150), { left: 1480, top: 600, in: Q('dollar by dollar') + .2, fx: 'pop' }); } });

  add("We'll see who gets paid", { body: () => {
    const t = Q("We'll see who gets paid");
    return chip('1 · who gets paid before you board', { left: 120, top: 180, in: t, size: 52, color: '#9CC3FF' }) +
      chip('2 · what your food really costs', { left: 120, top: 320, in: Q('what your food really costs'), size: 52, color: C.lime }) +
      chip('3 · where the missing money comes from', { left: 120, top: 460, in: Q('where the missing money'), size: 52, color: G }) +
      ''; } });

  add('And at the end, how much income tax', { body: () => {
    const t = Q('And at the end'), d = Q("It's less than a dollar");
    return text('the income tax on', { left: 120, top: 200, size: 70, color: C.gray, in: t }) +
      text('your whole week at sea', { left: 120, top: 300, size: 100, in: Q('on your whole week at sea') }) +
      text('&lt; $1', { left: 110, top: 480, size: 300, color: C.lime, w: 900, in: d, fx: 'pop' }) +
      el(ship(700, { lit: true }), { left: 1100, top: 560, in: t + .3, fx: 'right' }); },
    src: K10 + '; per-week figure = our estimate' });

  // ───────────── 01 HISTORY ─────────────
  add('The story starts in 1972', { mark: false, body: chapter('01', 'The Fun Ship<br>on a sandbar', 'Carnival Cruise Line, 1972') });

  add('with a businessman named Ted Arison', { body: () => {
    const t = Q('with a businessman named Ted Arison');
    return person({ name: 'Ted Arison', role: 'founder, Carnival Cruise Line (1972)', initials: 'TA', color: CO, left: 140, top: 200, in: t }) +
      text('+ a used ocean liner', { left: 140, top: 620, size: 70, color: G, in: Q('and a used ocean liner') }); },
    src: HIST });

  add('The ship had sailed for Canadian Pacific', { body: () => {
    const t = Q('The ship had sailed for Canadian Pacific'), r = Q('Arison renames it Mardi Gras');
    return el(ship(1000, { hull: '#2B2B2B' }), { left: 460, top: 420, in: t, fx: 'up' }) + sea(t, 800) +
      text('EMPRESS OF CANADA', { left: 120, top: 150, size: 80, color: C.gray, in: Q('as the Empress of Canada') }) +
      el(`<div style="width:820px;height:10px;background:${C.red}"></div>`, { left: 120, top: 195, in: r, fx: 'wipe' }) +
      text('MARDI GRAS', { left: 120, top: 260, size: 110, color: G, w: 900, in: r + .3, fx: 'pop' }); },
    src: HIST });

  add('On its very first cruise', { body: () => {
    const t = Q('On its very first cruise'), a = Q('it runs aground');
    return el(`<div style="width:1920px;height:200px;background:#D9C08A;border-radius:50% 50% 0 0"></div>`, { left: 0, top: 860, in: a, fx: 'up' }) +
      el(`<div style="transform-origin:60% 90%;animation:tilt .8s ease-out ${rel(a)}s both">${ship(1000)}</div>`, { left: 420, top: 480, in: t, fx: 'fade' }) +
      text('FIRST CRUISE · 1972', { left: 120, top: 110, size: 44, color: G, in: t, css: 'letter-spacing:.12em' }) +
      count({ from: 0, to: 530, suf: ' passengers', size: 90, color: C.paper, t: Q('with about 530 passengers'), left: 120, top: 180, dur: .9 }) +
      text('aground on a sandbar outside the Port of Miami', { left: 120, top: 330, size: 50, color: C.red, in: a }); },
    src: HIST });

  add('Rivals start calling it', { body: () => {
    const t = Q('Rivals start calling it');
    return text('what rivals called it:', { left: 120, top: 220, size: 56, color: C.gray, in: t }) +
      text('“Mardi Gras<br>on the Rocks”', { left: 120, top: 330, size: 150, color: G, w: 900, in: Q('Mardi Gras on the Rocks'), fx: 'pop' }) +
      text('(as reported)', { left: 130, top: 700, size: 34, color: C.gray, in: t + .6 }); },
    src: HIST });

  add("Arison doesn't have the cash", { body: () => {
    const t = Q("Arison doesn't have the cash"), f = Q('Old wooden furniture');
    return box(`<div style="font-size:40px;font-weight:800;color:${C.gray}">NEW FURNITURE, NEW CARPETS…</div><div style="font-size:84px;font-weight:900;color:${C.red};margin-top:10px">no cash</div>`, { left: 120, top: 180, w: 820, in: t }) +
      text('so the work happens at sea', { left: 120, top: 520, size: 60, in: Q('so the work gets done') }) +
      el(`<svg width="520" height="420" viewBox="0 0 520 420"><rect x="60" y="120" width="400" height="60" rx="10" fill="#C9CED6" style="animation:shine 1.2s ease-in-out infinite"/><rect x="80" y="180" width="40" height="200" fill="#B7BDC6"/><rect x="400" y="180" width="40" height="200" fill="#B7BDC6"/><rect x="60" y="20" width="400" height="110" rx="14" fill="#DDE2E8" style="animation:shine 1.2s ease-in-out .3s infinite"/></svg>`, { left: 1200, top: 300, in: f, fx: 'pop' }) +
      text('wood covered in tin foil', { left: 1150, top: 760, size: 46, color: '#C9CED6', in: f + .3 }); },
    src: HIST });

  add("So he sells something the ship can't run out of", { body: () => {
    const t = Q("So he sells something");
    return text("something the ship can't run out of:", { left: 120, top: 220, size: 64, color: C.gray, in: t }) +
      text('FUN', { left: 110, top: 330, size: 380, color: G, w: 900, in: Q('Fun.'), fx: 'pop' }); },
    src: HIST });

  add('The crew keeps the drinks pouring', { body: () => {
    const t = Q('The crew keeps the drinks pouring'), b = Q('the band keeps playing'), f = Q("the first of Carnival's Fun Ships");
    const notes = ['♪', '♫', '♪'].map((n, i) => `<div class="a" style="left:${i * 110}px;top:${(i % 2) * 40}px;font-size:110px;color:${C.lime};animation:bob 1.4s ease-in-out ${(-i * .4).toFixed(1)}s infinite">${n}</div>`).join('');
    return el(glass(220), { left: 160, top: 260, in: t, fx: 'pop' }) +
      el(notes, { left: 560, top: 300, in: b, fx: 'fade' }) +
      el(`<div style="padding:26px 60px;background:${CO};border-radius:14px;font-size:96px;font-weight:900;color:${C.ink};letter-spacing:.06em">FUN SHIPS</div>`, { left: 960, top: 380, in: f, fx: 'pop' }) +
      text('drinks pouring', { left: 120, top: 640, size: 52, in: t + .3 }) + text('band playing', { left: 560, top: 640, size: 52, in: b + .2 }); },
    src: HIST });

  add('Then the 1973 oil crisis', { body: () => {
    const t = Q('Then the 1973 oil crisis'), r = Q('and the Mardi Gras still sails full');
    return count({ from: 1972, to: 1973, comma: false, size: 200, color: G, t, left: 120, top: 150, dur: .6 }) +
      text('oil crisis: fuel costs soar', { left: 130, top: 380, size: 62, color: C.red, in: Q('sends fuel costs') }) +
      el(drop(200, '#3A3A3A'), { left: 1340, top: 160, in: t + .3, fx: 'pop' }) +
      el(`<div style="font-size:200px;font-weight:900;color:${C.red}">↑</div>`, { left: 1580, top: 140, in: Q('through the roof'), fx: 'up' }) +
      text(`…and the ship still sails ${hl('full', C.lime)}`, { left: 120, top: 560, size: 70, in: r }); },
    src: HIST });

  add('People will pay for a party', { body: () => {
    const t = Q('People will pay for a party');
    return el(people(20, CO, t, 44, 16), { left: 140, top: 520 }) +
      text('People pay for a party', { left: 120, top: 220, size: 100, in: t }) +
      text('even on an old ship', { left: 120, top: 360, size: 64, color: C.gray, in: Q('even when the ship is old') }); } });

  add('That idea changes the math', { body: () => {
    const t = Q('That idea changes the math'), l = Q('The old ocean liners sold'), p = Q('Carnival sells a floating party'), b = Q('and a party has a bar');
    return text('that changes the math of cruising', { left: 120, top: 110, size: 56, color: C.gray, in: t }) +
      box(`<div style="font-size:34px;font-weight:800;color:${C.gray}">OLD OCEAN LINERS</div><div style="font-size:72px;font-weight:900;margin-top:12px">a way across the sea</div>`, { left: 120, top: 260, w: 800, in: l }) +
      box(`<div style="font-size:34px;font-weight:800;color:${G}">CARNIVAL</div><div style="font-size:72px;font-weight:900;margin-top:12px">a floating party</div>`, { left: 1000, top: 260, w: 800, in: p, bd: G }) +
      el(glass(150), { left: 1050, top: 600, in: b, fx: 'pop' }) +
      text(`…and a party has a ${hl('bar', C.lime)}`, { left: 1240, top: 680, size: 64, in: b }); } });

  add("Arison's son Micky", { body: () => {
    const t = Q("Arison's son Micky");
    return person({ name: 'Micky Arison', role: 'chief executive from 1979', initials: 'MA', color: G, left: 140, top: 320, in: t }); },
    src: 'Cruise Critic, "Carnival Cruise Line History"' });

  add('Today the company runs 94 ships', { body: () => {
    const t = Q('Today the company runs 94 ships');
    const fleet = Array.from({ length: 94 }, (_, i) => `<div class="a" style="left:${(i % 19) * 92}px;top:${Math.floor(i / 19) * 56}px;width:76px;height:30px;background:${SHIP};border-radius:4px 4px 16px 16px;animation:pop .3s ease ${rel(t + .2 + i * .012)}s both"></div>`).join('');
    const brands = ['Carnival Cruise Line', 'Princess', 'Holland America', 'Cunard', 'Costa', 'AIDA', 'P&O Cruises', 'Seabourn'];
    return count({ from: 0, to: 94, suf: ' ships', size: 150, color: G, t, left: 120, top: 90, dur: 1 }) +
      el(fleet, { left: 120, top: 290 }) +
      text('8 brands', { left: 1120, top: 130, size: 90, in: Q('under eight brands') }) +
      brands.map((b, i) => chip(b, { left: 120 + (i % 4) * 430, top: 640 + Math.floor(i / 4) * 120, in: Q('from Carnival Cruise Line') + i * .25, size: 34 })).join(''); },
    src: K10 + ' (ships at Nov 30, 2025)' });

  add('In 2025 it carried 13.6 million', { body: () => {
    const t = Q('In 2025 it carried 13.6 million');
    return count({ from: 0, to: 13.6, dec: 1, suf: 'M', size: 260, color: C.lime, t, left: 120, top: 180, dur: 1.1 }) +
      text('passengers carried in 2025', { left: 130, top: 470, size: 60, in: t + .4 }) +
      text('“the largest global cruise company”', { left: 130, top: 640, size: 56, color: G, in: Q('it calls itself the largest') }) +
      text('(its own description)', { left: 130, top: 730, size: 34, color: C.gray, in: Q('it calls itself the largest') + .4 }); },
    src: K10 });

  add('And Americans keep coming back', { body: () => {
    const t = Q('And Americans keep coming back'), a = Q('AAA expected a record');
    return text('AMERICANS ON OCEAN CRUISES · 2026 FORECAST', { left: 120, top: 120, size: 38, color: G, in: t, css: 'letter-spacing:.1em' }) +
      count({ from: 0, to: 21.7, dec: 1, suf: ' million', size: 200, color: C.paper, t: a, left: 110, top: 190, dur: 1.2 }) +
      el(people(30, '#9CC3FF', a, 40, 14), { left: 120, top: 560 }) +
      chip('a record', { left: 1440, top: 260, in: a + .8, size: 50, color: C.lime }); },
    src: 'AAA cruise forecast, Oct 20 2025 (20.7M in 2025)' });

  // ───────────── 02 PARADOX ─────────────
  add("Here's the number a cruise company watches most", { mark: false, body: chapter('02', 'More than<br>100% full') });

  add("It isn't the ticket price", { body: () => {
    const t = Q("It isn't the ticket price"), f = Q("It's how full the ship is");
    return text('the ticket price', { left: 120, top: 250, size: 100, color: C.gray, in: t }) +
      el(`<div style="width:820px;height:12px;background:${C.red}"></div>`, { left: 110, top: 310, in: t + .5, fx: 'wipe' }) +
      text(`how ${hl('full', G)} the ship is`, { left: 120, top: 460, size: 120, in: f }); } });

  add("In 2025, Carnival's ships sailed", { body: () => {
    const t = Q("In 2025, Carnival's ships sailed"), n = Q('105% full');
    return text('OCCUPANCY · 2025', { left: 120, top: 120, size: 44, color: G, in: t, css: 'letter-spacing:.14em' }) +
      count({ from: 0, to: 105, suf: '%', size: 300, color: C.lime, t: n, left: 110, top: 190, dur: 1.2 }) +
      el(`<div style="width:1500px;height:70px;border:5px solid ${STEEL};border-radius:40px;overflow:hidden"><div style="width:100%;height:100%;background:${C.lime};transform-origin:left;animation:grow 1.2s cubic-bezier(.2,.8,.2,1) ${rel(n)}s both"></div></div>`, { left: 120, top: 620, in: t }) +
      el(`<div style="width:8px;height:120px;background:${C.paper}"></div>`, { left: 120 + 1500 / 1.05, top: 595, in: n }) +
      text('100%', { left: 120 + 1500 / 1.05 - 60, top: 730, size: 40, in: n }); },
    src: K10 });

  add("That's not a typo", { body: () => {
    const t = Q("That's not a typo"), c = Q('The count assumes two people per cabin'), k = Q('every kid on a bunk bed');
    const bed = (x, y, c2, tt) => el(`<div style="width:300px;height:110px;background:${c2};border-radius:14px"></div>`, { left: x, top: y, in: tt, fx: 'pop' });
    return text('not a typo', { left: 120, top: 120, size: 70, in: t }) +
      el(`<div style="width:900px;height:560px;border:6px solid ${STEEL};border-radius:18px"></div>`, { left: 900, top: 260, in: c, fx: 'fade' }) +
      bed(960, 700, '#9CC3FF', c) + bed(1360, 700, '#9CC3FF', c + .2) +
      text('2 = 100%', { left: 120, top: 330, size: 90, color: '#9CC3FF', in: c + .3 }) +
      bed(1160, 380, G, k) + text('+ bunk', { left: 1180, top: 300, size: 44, color: G, in: k }) +
      text(`3 = ${hl('150%', G)}`, { left: 120, top: 470, size: 90, in: k + .3 }); },
    src: K10 + ' (lower berths assume two passengers per cabin)' });

  add('Why does that matter so much', { body: () => {
    const t = Q('Why does that matter so much'), b = Q('Because a ship costs almost the same');
    return text('Why does it matter?', { left: 120, top: 120, size: 80, in: t }) +
      el(ship(760, { lit: true }), { left: 120, top: 380, in: b, fx: 'up' }) + text('full', { left: 140, top: 700, size: 54, color: C.lime, in: b + .2 }) +
      el(ship(760), { left: 1040, top: 380, in: b + .3, fx: 'up' }) + text('half empty', { left: 1060, top: 700, size: 54, color: C.gray, in: Q('whether it') }) +
      text('≈ same cost to sail', { left: 120, top: 830, size: 64, color: G, in: Q('half empty.') + .1 }); } });

  add('The fuel still burns', { body: () => {
    const t = Q('The fuel still burns');
    return chip('⛽ fuel still burns', { left: 160, top: 220, in: t, size: 64 }) +
      chip('👥 crew still gets paid', { left: 160, top: 400, in: Q('The crew still gets paid'), size: 64 }) +
      chip('🏦 loan payment still due', { left: 160, top: 580, in: Q('The loan payment is still due'), size: 64, color: C.red }); } });

  add('So the cruise line will cut the fare', { body: () => {
    const t = Q('So the cruise line will cut the fare');
    return text('cut the fare…', { left: 120, top: 180, size: 100, in: t }) +
      count({ from: 1499, to: 699, pre: '$', size: 200, color: G, t: t + .3, left: 120, top: 330, dur: 1.6 }) +
      text('(illustration)', { left: 130, top: 580, size: 34, color: C.gray, in: t + .5 }) +
      text(`…until every bed is ${hl('taken', C.lime)}`, { left: 120, top: 680, size: 80, in: Q('until every bed is taken') }); } });

  add('We tried to find what one passenger', { body: () => {
    const t = Q('We tried to find what one passenger'), n = Q("and the company doesn't publish");
    return docCard({ kind: 'ANNUAL REPORT · FORM 10-K', date: 'FISCAL 2025', issuer: 'Carnival Corporation & plc', body: 'Cost per passenger: <span style="color:#C0392B">not disclosed</span>', left: 120, top: 220, w: 980, in: t }) +
      text('?', { left: 1400, top: 200, size: 400, color: G, w: 900, in: n, fx: 'pop' }); },
    src: K10 });

  add('So we built a rough model', { body: () => {
    const t = Q('So we built a rough model'), d = Q('dividing each cost');
    return text('OUR ROUGH MODEL', { left: 120, top: 140, size: 46, color: G, in: t, css: 'letter-spacing:.14em' }) +
      text('each cost line, 2025', { left: 120, top: 260, size: 80, in: d }) +
      el(`<div style="width:1100px;height:8px;background:${C.paper}"></div>`, { left: 120, top: 380, in: d + .3, fx: 'wipe' }) +
      text('÷ 101.7 million passenger days', { left: 120, top: 420, size: 80, color: '#9CC3FF', in: Q('by the days passengers spent') }) +
      text('× 7 = one passenger, one week', { left: 120, top: 560, size: 64, color: C.lime, in: Q('by the days passengers spent') + .8 }) +
      stamp('ESTIMATE', { left: 1150, top: 700, in: Q('Treat every slice as an estimate'), size: 80, color: G }); },
    src: EST });

  // ───────────── 03 FOLLOW ─────────────
  add("In 2025, Carnival's passengers spent", { mark: false, body: chapter('03', 'Follow one<br>$1,199 ticket', 'Carnival Corp. · fiscal 2025 · 101.7 million passenger days') });

  add('and they paid $17.4 billion', { body: () => {
    const t = Q('and they paid $17.4 billion');
    return text('ticket money, 2025', { left: 120, top: 140, size: 56, color: C.gray, in: t }) +
      count({ from: 0, to: 17.4, dec: 1, pre: '$', suf: 'B', size: 250, color: G, t, left: 110, top: 210, dur: 1 }) +
      text('÷ 101.7M passenger days', { left: 130, top: 500, size: 60, in: t + .8 }); },
    src: K10 });

  add('That works out to about $171 a day', { body: () => {
    const t = Q('That works out to about $171 a day'), w = Q('or $1,199 for a seven-night cruise');
    return text('$171', { left: 120, top: 200, size: 220, color: G, w: 900, in: t, fx: 'pop' }) + text('a day', { left: 680, top: 300, size: 80, in: t + .2 }) +
      text('× 7 nights =', { left: 120, top: 520, size: 80, in: w }) +
      ticket('$1,199', { left: 760, top: 460, w: 640, h: 290, in: w + .3 }); },
    src: EST });

  add("That's an average across eight cruise lines", { body: () => {
    const t = Q("That's an average across eight cruise lines");
    return text('AN AVERAGE ACROSS 8 LINES', { left: 120, top: 140, size: 46, color: G, in: t, css: 'letter-spacing:.12em' }) +
      el(`<div style="width:1600px;height:40px;border-radius:20px;background:linear-gradient(90deg,#3FB6A8,${G},${CO})"></div>`, { left: 160, top: 420, in: t + .2, fx: 'wipe' }) +
      text('cheap Bahamas weekends', { left: 160, top: 500, size: 48, color: '#3FB6A8', in: Q('from cheap Bahamas weekends') }) +
      text('luxury Seabourn', { left: 1360, top: 500, size: 48, color: CO, in: Q('to luxury Seabourn') }) +
      el(`<div style="width:16px;height:120px;background:${C.paper}"></div>`, { left: 840, top: 380, in: t + .6, fx: 'pop' }) +
      text('average', { left: 790, top: 300, size: 40, in: t + .6 }) +
      text('your fare may be much lower', { left: 160, top: 700, size: 64, in: Q('so your fare may be much lower') }); } });

  add("Now let's spend it", { body: () => {
    const t = Q("Now let's spend it");
    return ticket('$1,199', { left: 610, top: 300, w: 700, h: 320, in: t }) +
      text("now let's spend it", { left: 0, top: 740, size: 70, align: 'center', css: 'width:1920px', in: t + .3 }); } });

  add('The first slice leaves before you even board', { body: () => {
    const t = Q('The first slice leaves'), n = Q('$229.');
    return text('SLICE 1 · BEFORE YOU BOARD', { left: 140, top: 140, size: 44, color: '#9CC3FF', in: t, css: 'letter-spacing:.12em' }) +
      text('$229', { left: 140, top: 200, size: 190, color: '#9CC3FF', w: 900, in: n, fx: 'pop' }) +
      costBar({ go: n }, { focus: 'go' }); },
    src: EST });

  add("That's the travel agent's commission", { body: () => {
    const t = Q("That's the travel agent's commission");
    const items = [["🧾 travel agent's commission", t], ['✈ flights booked for guests', Q('flights the cruise line books')], ['⚓ port fees', Q('port fees')], ['💳 card fees', Q('and card fees')]];
    return items.map(([s, tt], i) => chip(s, { left: 140 + (i % 2) * 860, top: 260 + Math.floor(i / 2) * 200, in: tt, size: 50 })).join('') +
      text('$229 a week, per passenger (estimate)', { left: 140, top: 720, size: 54, color: '#9CC3FF', in: t + .5 }); },
    src: K10 + ': "Commissions, transportation and other"; per week = our estimate' });

  add('The second slice is you', { body: () => {
    const t = Q('The second slice is you');
    return text('SLICE 2 · YOU, AND THE PEOPLE WHO SERVE YOU', { left: 140, top: 140, size: 44, color: C.lime, in: t, css: 'letter-spacing:.1em' }) +
      el(plate(360), { left: 140, top: 260, in: t + .2, fx: 'pop' }) +
      el(people(6, '#3FB6A8', Q('and the people who serve you'), 60, 24), { left: 700, top: 300 }); } });

  add('Your food costs Carnival about $103', { body: () => {
    const t = Q('Your food costs Carnival about $103'), d = Q("That's under $15 a day");
    return el(plate(420), { left: 1300, top: 160, in: t, fx: 'pop' }) +
      text('FOOD · PER PASSENGER', { left: 140, top: 140, size: 40, color: C.lime, in: t, css: 'letter-spacing:.12em' }) +
      text('$103', { left: 140, top: 190, size: 190, color: C.lime, w: 900, in: Q('about $103'), fx: 'pop' }) + text('a week', { left: 620, top: 290, size: 60, in: Q('for the whole week') }) +
      text('≈ $14.74 a day', { left: 140, top: 420, size: 70, color: G, in: d }) +
      costBar({ go: t - 2, food: t + .3 }, { focus: 'food', y: 700, h: 110 }); },
    src: EST + '; Food $1,499M' });

  add("The crew's pay adds about $178", { body: () => {
    const t = Q("The crew's pay adds");
    return text('CREW PAY', { left: 140, top: 140, size: 40, color: '#3FB6A8', in: t, css: 'letter-spacing:.12em' }) +
      text('+$178', { left: 140, top: 190, size: 190, color: '#3FB6A8', w: 900, in: Q('about $178'), fx: 'pop' }) +
      el(people(8, '#3FB6A8', t, 60, 22), { left: 1050, top: 260 }) +
      costBar({ go: t - 3, food: t - 3, crew: t + .3 }, { focus: 'crew', y: 700, h: 110 }); },
    src: EST + '; Payroll and related $2,589M' });

  add('So the endless buffet', { body: () => {
    const t = Q('So the endless buffet'), s = Q('is one of the smallest costs');
    return text('the endless buffet', { left: 120, top: 160, size: 90, in: t }) +
      text('“a steal”', { left: 120, top: 290, size: 70, color: C.gray, in: Q('the thing that feels like a steal') }) +
      text(`one of the ${hl('smallest', C.lime)} costs on the ship`, { left: 120, top: 460, size: 80, in: s }) +
      el(plate(300), { left: 1450, top: 200, in: t, fx: 'pop' }); } });

  add('Third, the ship has to move', { body: () => {
    const t = Q('Third, the ship has to move');
    return text('SLICE 3 · MOVING THE SHIP', { left: 140, top: 140, size: 44, color: C.gray, in: t, css: 'letter-spacing:.12em' }) +
      el(`<div style="animation:bob 2s ease-in-out infinite">${ship(1100, { lit: true })}</div>`, { left: 400, top: 380, in: t, fx: 'right' }) + sea(t, 800); } });

  add('Fuel takes about $124', { body: () => {
    const t = Q('Fuel takes about $124'), m = Q("Carnival's fleet burned 2.8 million");
    return el(drop(170, '#3A3A3A'), { left: 140, top: 180, in: t, fx: 'pop' }) +
      text('$124', { left: 380, top: 180, size: 170, color: '#BBBBBB', w: 900, in: Q('about $124'), fx: 'pop' }) + text('fuel, per week', { left: 380, top: 360, size: 50, in: t + .3 }) +
      count({ from: 0, to: 2.8, dec: 1, suf: 'M metric tons', size: 80, color: G, t: m, left: 1050, top: 230, dur: 1 }) + text('burned by the fleet in 2025', { left: 1050, top: 340, size: 40, color: C.gray, in: m + .3 }) +
      costBar({ go: t - 3, food: t - 3, crew: t - 3, fuel: t + .3 }, { focus: 'fuel', y: 700, h: 110 }); },
    src: EST + '; Fuel $1,808M' });

  add('Then about $269 more keeps the ship running', { body: () => {
    const t = Q('Then about $269 more');
    const its = [['🔧 repairs', Q('repairs')], ['⚓ port services', Q('port services')], ['📄 insurance', Q('insurance')], ['…everything else', Q('and everything else on board')]];
    return text('+$269', { left: 140, top: 150, size: 170, color: '#9AA9B8', w: 900, in: Q('about $269'), fx: 'pop' }) + text('running the ship', { left: 760, top: 230, size: 60, in: t + .3 }) +
      its.map(([s, tt], i) => chip(s, { left: 140 + i * 420, top: 430, in: tt, size: 40 })).join('') +
      costBar({ go: t - 3, food: t - 3, crew: t - 3, fuel: t - 3, run: t + .3 }, { focus: 'run', y: 700, h: 110 }); },
    src: EST + '; Other operating $3,904M' });

  add('Fourth, about $234 pays for advertising', { body: () => {
    const t = Q('Fourth, about $234');
    const bld = `<svg width="380" height="420" viewBox="0 0 380 420"><rect x="40" y="40" width="300" height="380" fill="#5A6B8A"/>${Array.from({ length: 24 }, (_, i) => `<rect x="${70 + (i % 4) * 66}" y="${70 + Math.floor(i / 4) * 56}" width="40" height="34" fill="${G}" opacity=".8"/>`).join('')}</svg>`;
    return text('SLICE 4 · ADS & HEAD OFFICE', { left: 140, top: 140, size: 44, color: '#B08BE0', in: t, css: 'letter-spacing:.12em' }) +
      text('$234', { left: 140, top: 190, size: 190, color: '#B08BE0', w: 900, in: t + .3, fx: 'pop' }) +
      el(bld, { left: 1500, top: 90, in: Q('the head office in Miami'), fx: 'up' }) + text('Miami', { left: 1610, top: 520, size: 50, in: Q('the head office in Miami') + .2 }) +
      costBar({ go: t - 3, food: t - 3, crew: t - 3, fuel: t - 3, run: t - 3, hq: t + .3 }, { focus: 'hq', y: 720, h: 110 }); },
    src: EST + '; Selling and administrative $3,402M' });

  add('And fifth, the ship and the bank', { body: () => {
    const t = Q('And fifth, the ship and the bank');
    return text('SLICE 5', { left: 140, top: 160, size: 50, color: '#C9A26B', in: t, css: 'letter-spacing:.14em' }) +
      text('the ship', { left: 140, top: 260, size: 130, in: Q('the ship and the bank') }) + text(`& the ${hl('bank', C.red)}`, { left: 140, top: 420, size: 130, in: Q('and the bank') }); } });

  add('A cruise ship slowly wears out', { body: () => {
    const t = Q('A cruise ship slowly wears out'), n = Q('that wear costs about $192');
    return el(`<div style="filter:grayscale(.7)">${ship(900)}</div>`, { left: 900, top: 250, in: t, fx: 'fade' }) +
      text('wear on the ship', { left: 140, top: 160, size: 60, color: '#C9A26B', in: t }) +
      text('$192', { left: 140, top: 240, size: 190, color: '#C9A26B', w: 900, in: n, fx: 'pop' }) +
      costBar({ go: t - 3, food: t - 3, crew: t - 3, fuel: t - 3, run: t - 3, hq: t - 3, wear: n + .2 }, { focus: 'wear', y: 700, h: 110 }); },
    src: EST + '; Depreciation and amortization $2,790M' });

  add("Then there's the debt", { body: () => {
    const t = Q("Then there's the debt"), d = Q('Carnival owed $27.4 billion');
    return text('TOTAL DEBT · NOV 30, 2025', { left: 140, top: 200, size: 44, color: C.red, in: t, css: 'letter-spacing:.12em' }) +
      count({ from: 0, to: 27.4, dec: 1, pre: '$', suf: ' billion', size: 210, color: C.red, t: d, left: 130, top: 270, dur: 1.2 }); },
    src: K10 + ', Note 5 (total debt $27,383M)' });

  add('Interest and refinancing took about', { body: () => {
    const t = Q('Interest and refinancing took about'), n = Q('$118 of your ticket');
    return text('interest + refinancing', { left: 140, top: 160, size: 60, color: C.red, in: t }) +
      text('$118', { left: 140, top: 240, size: 190, color: C.red, w: 900, in: n, fx: 'pop' }) +
      costBar({ go: t - 3, food: t - 3, crew: t - 3, fuel: t - 3, run: t - 3, hq: t - 3, wear: t - 3, bank: n + .2 }, { focus: 'bank', y: 700, h: 110 }); },
    src: EST + '; net interest $1,298M + debt extinguishment $409M' });

  add('Add it up', { body: () => {
    const t = Q('Add it up'), n = Q('your week costs about $1,447'), y = Q('Your ticket brought in $1,199');
    return costBar({ go: t, food: t + .1, crew: t + .2, fuel: t + .3, run: t + .4, hq: t + .5, wear: t + .6, bank: t + .7 }, { y: 520, labels: false }) +
      count({ from: 0, to: 1447, pre: '$', size: 170, color: C.red, t: n, left: 140, top: 150, dur: 1 }) + text('your week', { left: 150, top: 350, size: 56, in: n + .2 }) +
      text('ticket: $1,199', { left: 1180, top: 210, size: 64, color: G, in: y }) +
      ''; },
    src: EST });

  add("Per day, that's $171 coming in", { body: () => {
    const t = Q("Per day, that's $171"), o = Q('and about $207 going out');
    return text('PER PASSENGER, PER DAY', { left: 120, top: 140, size: 44, color: C.gray, in: t, css: 'letter-spacing:.12em' }) +
      el(`<div style="width:${1400 * 171 / 207}px;height:150px;background:${G};transform-origin:left;animation:grow .7s cubic-bezier(.2,.8,.2,1) ${rel(t + .2)}s both"></div>`, { left: 120, top: 300 }) +
      text('$171 in', { left: 150, top: 330, size: 90, color: C.ink, w: 900, in: t + .5 }) +
      el(`<div style="width:1400px;height:150px;background:${C.red};transform-origin:left;animation:grow .7s cubic-bezier(.2,.8,.2,1) ${rel(o)}s both"></div>`, { left: 120, top: 520 }) +
      text('$207 out', { left: 150, top: 550, size: 90, color: C.ink, w: 900, in: o + .3 }); },
    src: EST });

  add('By our math, the ticket comes up about $250', { body: () => {
    const t = Q('By our math, the ticket comes up'), s = Q('$250 short');
    return text('the ticket comes up', { left: 120, top: 180, size: 80, in: t }) +
      text('−$250', { left: 110, top: 280, size: 300, color: C.red, w: 900, in: s, fx: 'pop' }) +
      text('short, every week', { left: 130, top: 620, size: 70, in: s + .4 }) +
      stamp('REMEMBER THIS', { left: 1200, top: 650, in: Q('Remember that number'), size: 60, color: G }); },
    src: EST });

  // ───────────── 04 TWIST ─────────────
  add('So where does the missing money come from', { mark: false, body: chapter('04', 'The card on<br>your lanyard') });

  add('From the card on your lanyard', { body: () => {
    const t = Q('From the card on your lanyard');
    return el(keycard(420), { left: 740, top: 60, in: t, fx: 'pop' }) +
      el(`<div style="width:520px;height:520px;border-radius:50%;border:10px solid ${C.lime};animation:ring 1.6s ease-out ${rel(t + .4)}s infinite"></div>`, { left: 700, top: 360, in: t + .3, fx: 'fade' }); } });

  add('In 2025, Carnival earned $9.2 billion', { body: () => {
    const t = Q('In 2025, Carnival earned $9.2 billion');
    return text('ONBOARD AND OTHER REVENUE · 2025', { left: 120, top: 150, size: 44, color: C.lime, in: t, css: 'letter-spacing:.12em' }) +
      count({ from: 0, to: 9.2, dec: 1, pre: '$', suf: ' billion', size: 210, color: C.lime, t, left: 110, top: 220, dur: 1.1 }) +
      text('its own name for it: “onboard and other”', { left: 130, top: 520, size: 52, color: C.gray, in: Q('from what it calls onboard') }); },
    src: K10 });

  add('The annual report lists what that means', { body: () => {
    const t = Q('The annual report lists what that means');
    const its = [['🍹 drinks', 'means: drinks'], ['🎰 the casino', 'drinks, the casino'], ['🏝 shore excursions', 'shore excursions, internet'], ['📶 internet', 'internet, the spa'], ['💆 the spa', 'the spa, specialty'], ['🍣 specialty restaurants', 'specialty restaurants, shops'], ['🛍 shops', 'shops and photos'], ['📷 photos', 'and photos']];
    return text('what the 10-K lists', { left: 120, top: 110, size: 50, color: C.gray, in: t }) +
      its.map(([s, q], i) => chip(s, { left: 120 + (i % 3) * 560, top: 240 + Math.floor(i / 3) * 190, in: Q(q), size: 42, bd: C.lime })).join(''); },
    src: K10 + ', Item 1 (onboard and other goods and services)' });

  add('Spread across every passenger', { body: () => {
    const t = Q('Spread across every passenger'), n = Q("that's about $633 a week");
    return el(keycard(300), { left: 1440, top: 140, in: t, fx: 'pop' }) +
      text('ON THE CARD · PER PASSENGER', { left: 120, top: 150, size: 44, color: C.lime, in: t, css: 'letter-spacing:.12em' }) +
      count({ from: 0, to: 633, pre: '$', size: 260, color: C.lime, t: n, left: 110, top: 220, dur: 1 }) +
      text('a week (average)', { left: 130, top: 520, size: 64, in: n + .4 }); },
    src: EST });

  add('Selling it costs Carnival about $194', { body: () => {
    const t = Q('Selling it costs Carnival about $194');
    return box(`<div style="font-size:36px;font-weight:800;color:${C.gray}">SPENT ON BOARD</div><div style="font-size:110px;font-weight:900;color:${C.lime}">$633</div>`, { left: 120, top: 200, w: 520, in: t }) +
      box(`<div style="font-size:36px;font-weight:800;color:${C.gray}">COST OF SELLING IT</div><div style="font-size:110px;font-weight:900;color:${C.red}">−$194</div>`, { left: 700, top: 200, w: 560, in: Q('about $194') }) +
      text('drinks, tours and casino dealers aren\'t free', { left: 120, top: 560, size: 56, color: C.gray, in: Q('because drinks, tours') }); },
    src: EST + '; Onboard and other costs $2,816M' });

  add('That leaves about $440 of profit', { body: () => {
    const t = Q('That leaves about $440'), f = Q('enough to fill the $250 hole');
    return text('$440', { left: 120, top: 160, size: 240, color: C.lime, w: 900, in: t, fx: 'pop' }) + text('onboard profit, per week', { left: 130, top: 420, size: 56, in: t + .3 }) +
      el(`<div style="width:520px;height:160px;background:${C.red};border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:84px;font-weight:900;color:${C.ink}">−$250</div>`, { left: 1200, top: 220, in: f, fx: 'pop' }) +
      el(`<div style="width:520px;height:160px;background:${C.lime};border-radius:12px;transform-origin:left;animation:grow .8s cubic-bezier(.2,.8,.2,1) ${rel(f + .6)}s both"></div>`, { left: 1200, top: 220 }) +
      text('…and then some', { left: 1200, top: 430, size: 60, color: C.lime, in: Q('and then some') }); },
    src: EST });

  add('Some passengers spend almost nothing on board', { body: () => {
    const t = Q('Some passengers spend almost nothing'), o = Q('Others buy a drinks package');
    return box(`<div style="font-size:36px;font-weight:800;color:${C.gray}">CAREFUL PASSENGER</div><div style="font-size:96px;font-weight:900;margin-top:10px">≈ $0</div><div style="font-size:34px;color:${C.gray};margin-top:6px">on the card</div>`, { left: 120, top: 220, w: 760, in: t }) +
      box(`<div style="font-size:36px;font-weight:800;color:${G}">BIG SPENDER</div><div style="font-size:46px;font-weight:800;margin-top:14px;line-height:1.4">🍹 drinks package<br>🏝 excursions<br>🎰 a night at the casino</div>`, { left: 1000, top: 220, w: 800, in: o, bd: G }); } });

  add('The big spenders quietly cover the gap', { body: () => {
    const t = Q('The big spenders quietly cover the gap');
    return text('the big spenders', { left: 120, top: 260, size: 110, color: G, in: t }) +
      text('cover the gap for the careful ones', { left: 120, top: 420, size: 80, in: Q('cover the gap for the careful') }) +
      el(glass(200), { left: 1560, top: 520, in: t + .3, fx: 'pop' }); } });

  add("Onboard sales were 34%", { body: () => {
    const t = Q('Onboard sales were 34%');
    return el(`<svg width="460" height="460" viewBox="0 0 42 42" style="transform:rotate(-90deg)"><circle cx="21" cy="21" r="15.9" fill="none" stroke="${STEEL}" stroke-width="7"/><circle cx="21" cy="21" r="15.9" fill="none" stroke="${C.lime}" stroke-width="7" stroke-dasharray="34 66" style="--len:34;stroke-dashoffset:34;animation:draw 1s ease ${rel(t + .2)}s both"/></svg>`, { left: 1280, top: 220, in: t, fx: 'fade' }) +
      count({ from: 0, to: 34, suf: '%', size: 240, color: C.lime, t, left: 120, top: 200, dur: 1 }) +
      text('of cruise revenue came from on board (2025)', { left: 130, top: 480, size: 52, in: t + .4 }) +
      text(`the cheap fare is the ${hl('door', G)}`, { left: 130, top: 680, size: 80, in: Q("It's the door") }); },
    src: K10 + ': "In 2025, we earned 34% of our cruise revenues from onboard and other…"' });

  add('Carnival even built its own stop', { body: () => {
    const t = Q('Carnival even built its own stop'), c = Q('Celebration Key, on Grand Bahama');
    return el(`<div style="width:1920px;height:1080px;background:linear-gradient(#5BC0EB 0%,#9FE2F7 55%,#F3D9A4 56%,#E8C98A 100%)"></div>`, { left: 0, top: 0, in: t, fx: 'fade' }) +
      el(`<svg width="240" height="300" viewBox="0 0 240 300"><rect x="110" y="90" width="20" height="210" fill="#8B5A2B"/><path d="M120 90 Q40 60 0 110 Q60 80 120 100 Q180 80 240 110 Q200 60 120 90Z" fill="#2E8B57"/></svg>`, { left: 1500, top: 330, in: t + .2, fx: 'up' }) +
      text('Celebration Key', { left: 120, top: 150, size: 110, color: C.ink, w: 900, in: c }) +
      text('Grand Bahama · opened July 2025', { left: 130, top: 290, size: 52, color: '#1B3A57', in: Q('opened in July 2025') }) +
      text('run by the cruise company itself', { left: 130, top: 370, size: 52, color: '#1B3A57', in: Q('a port destination the company runs') }) +
      el(keycard(230), { left: 300, top: 560, in: Q('So even a day at the beach'), fx: 'pop' }) +
      text('same card', { left: 600, top: 800, size: 60, color: C.ink, in: Q('ring up on the same card') }); },
    src: K10 + ' (owned or operated destinations)' });

  add("Now take what's left", { body: () => {
    const t = Q("Now take what's left");
    const term = (s, c, tt, x) => text(s, { left: x, top: 330, size: 110, color: c, w: 900, in: tt, fx: 'pop' });
    return text('ticket − costs + onboard profit', { left: 120, top: 150, size: 60, color: C.gray, in: t }) +
      term('$1,199', G, Q('The ticket,'), 120) + term('−$1,447', C.red, Q('minus the costs'), 560) + term('+$440', C.lime, Q('plus the onboard profit'), 1130) +
      text('≈', { left: 120, top: 560, size: 120, in: Q('Carnival keeps about') }) +
      text('$190 kept', { left: 260, top: 560, size: 150, color: C.lime, w: 900, in: Q('$190 from your week'), fx: 'pop' }); },
    src: EST + ' (net income $2,760M ÷ 101.7M × 7)' });

  add("And here's the part most passengers never hear", { body: () => {
    const t = Q("And here's the part most passengers");
    return text('the part most passengers', { left: 120, top: 330, size: 100, in: t }) +
      text('never hear', { left: 120, top: 470, size: 130, color: G, in: Q('never hear') }); } });

  add('Carnival made $2.77 billion before tax', { body: () => {
    const t = Q('Carnival made $2.77 billion'), x = Q('Its income tax bill was');
    return text('INCOME BEFORE TAXES · 2025', { left: 120, top: 130, size: 42, color: G, in: t, css: 'letter-spacing:.12em' }) +
      count({ from: 0, to: 2.77, dec: 2, pre: '$', suf: ' billion', size: 160, color: C.paper, t, left: 110, top: 190, dur: 1 }) +
      text('INCOME TAX', { left: 120, top: 470, size: 42, color: G, in: x, css: 'letter-spacing:.12em' }) +
      text('$12 million', { left: 110, top: 530, size: 200, color: C.lime, w: 900, in: Q('$12 million'), fx: 'pop' }); },
    src: K10 + ', consolidated statement of income' });

  add("That's under half of one percent", { body: () => {
    const t = Q("That's under half of one percent"), c = Q('or about 83 cents');
    return text('0.43%', { left: 120, top: 180, size: 240, color: C.lime, w: 900, in: t, fx: 'pop' }) + text('tax rate', { left: 900, top: 290, size: 70, in: t + .3 }) +
      text('83¢', { left: 120, top: 520, size: 240, color: G, w: 900, in: c, fx: 'pop' }) + text('per passenger, per week', { left: 640, top: 630, size: 60, in: c + .3 }); },
    src: K10 + '; $12M ÷ $2,772M; per week = our estimate' });

  add('How? Carnival Corporation is incorporated in Panama', { body: () => {
    const t = Q('How?'), p = Q('is incorporated in Panama'), m = Q('its headquarters is in Miami');
    return text('How?', { left: 120, top: 130, size: 110, in: t }) +
      box(`<div style="font-size:34px;font-weight:800;color:${C.gray}">INCORPORATED IN</div><div style="font-size:110px;font-weight:900;color:${G}">Panama</div><div style="font-size:30px;color:${C.gray}">since 1974</div>`, { left: 120, top: 320, w: 760, in: p }) +
      box(`<div style="font-size:34px;font-weight:800;color:${C.gray}">HEADQUARTERS</div><div style="font-size:110px;font-weight:900">Miami</div><div style="font-size:30px;color:${C.gray}">Florida</div>`, { left: 1000, top: 320, w: 760, in: m }); },
    src: K10 + ', Item 1 ("incorporated in Panama in 1974") and cover page' });

  add('Its ships are registered in places like', { body: () => {
    const t = Q('Its ships are registered');
    const fl = [['The Bahamas', 'the Bahamas'], ['Bermuda', 'Bermuda'], ['Panama', 'Panama, Italy'], ['Italy', 'Italy'], ['the Netherlands', 'the Netherlands'], ['the UK', 'and the UK']];
    return text('WHERE THE SHIPS ARE REGISTERED', { left: 120, top: 130, size: 44, color: G, in: t, css: 'letter-spacing:.12em' }) +
      fl.map(([s, q], i) => chip(`⚑ ${s}`, { left: 120 + (i % 3) * 600, top: 300 + Math.floor(i / 3) * 200, in: Q(q), size: 50 })).join('') +
      text('not one of them is the U.S.', { left: 120, top: 760, size: 56, color: C.gray, in: Q('and the UK') + .5 }); },
    src: 'Carnival Form 10-K (FY2022), Item 1: ships "registered, or flagged, in The Bahamas, Bermuda, Italy, the Netherlands, Panama and the UK"' });

  add('Under a part of the U.S. tax code called Section 883', { body: () => {
    const t = Q('Under a part of the U.S. tax code'), r = Q('from countries that return the favor');
    return text('U.S. tax code', { left: 120, top: 150, size: 60, color: C.gray, in: t }) +
      text('Section 883', { left: 120, top: 230, size: 180, color: G, w: 900, in: Q('called Section 883'), fx: 'pop' }) +
      text('foreign ships, from countries that return the favor →', { left: 120, top: 520, size: 52, in: r }) +
      text('no U.S. income tax on that business', { left: 120, top: 620, size: 64, color: C.lime, in: Q('can skip U.S. income tax') }); },
    src: 'Carnival Form 10-K (FY2022), Note 8 Taxation ("equivalent exemption jurisdiction")' });

  add("The company's own filing says", { body: () => {
    const t = Q("The company's own filing says"), h = Q('substantially all');
    return docCard({ kind: 'FORM 10-K · NOTE: TAXATION', date: 'FY2022', issuer: 'Carnival Corporation & plc', w: 1300, left: 300, top: 260, in: t,
      body: `“Accordingly, ${mark("substantially all of Carnival Corporation's income is exempt from U.S. federal income", C.lime, h + .2)} and branch profit taxes.”` }); },
    src: 'Carnival Form 10-K FY2022, Note 8 (exact quote); FY2025 income tax expense $12M' });

  add('Its British brands, like Cunard', { body: () => {
    const t = Q('Its British brands, like Cunard'), x = Q('which taxes the size of the ships');
    return chip('Cunard', { left: 120, top: 200, in: t, size: 56 }) + chip('P&O Cruises', { left: 480, top: 200, in: Q('and P&O Cruises'), size: 56 }) +
      text('UK tonnage tax', { left: 120, top: 380, size: 130, color: G, w: 900, in: Q("use the UK's tonnage tax") }) +
      text(`taxes the ${hl('size of the ships', C.paper)}, not the ${hl('profit', C.lime)}`, { left: 120, top: 580, size: 64, color: C.gray, in: x }); },
    src: 'Carnival Form 10-K FY2022, Note 8 (UK tonnage tax)' });

  add("It's all legal", { body: () => {
    const t = Q("It's all legal");
    return stamp('LEGAL', { left: 160, top: 260, in: t, size: 130, color: C.lime }) +
      text('…and written right into the annual report', { left: 120, top: 640, size: 64, in: Q("And it's written right into") }); } });

  // ───────────── 05 PAYOFF ─────────────
  add("So let's put your $1,199 back together", { mark: false, body: chapter('05', 'Is a cruise<br>worth it?') });

  add('$229 to agents, flights and ports', { body: () => {
    const t = Q('$229 to agents'), f = Q('$281 for your food'), r = Q('$393 to run the ship'), h = Q('$234 for ads'), w = Q('$310 for wear');
    const lines = [['$229 agents · flights · ports', '#9CC3FF', t], ['$281 food + crew', '#3FB6A8', f], ['$393 running the ship', '#9AA9B8', r], ['$234 ads + head office', '#B08BE0', h], ['$310 wear + the bank', C.red, w]];
    return costBar({ go: t, food: f, crew: f + .2, fuel: r, run: r + .2, hq: h, wear: w, bank: w + .2 }, { y: 200, labels: false }) +
      lines.map(([s, c, tt], i) => text(s, { left: 140 + (i % 2) * 860, top: 440 + Math.floor(i / 2) * 110, size: 52, color: c, in: tt })).join(''); },
    src: EST });

  add("That's $1,447, about $250 more", { body: () => {
    const t = Q("That's $1,447, about $250 more"), c = Q('Then the card on your lanyard spends $633'), k = Q('and Carnival keeps about $440');
    return text('$1,447 cost', { left: 120, top: 140, size: 90, color: C.red, in: t }) + text('$1,199 ticket → −$250', { left: 120, top: 250, size: 70, color: G, in: t + .5 }) +
      el(keycard(220), { left: 1500, top: 120, in: c, fx: 'pop' }) +
      text('$633 on the card', { left: 120, top: 420, size: 90, color: C.lime, in: c }) + text('→ $440 profit', { left: 120, top: 530, size: 70, color: C.lime, in: k }); },
    src: EST });

  add('It walks away with about $190', { body: () => {
    const t = Q('It walks away with about'), x = Q('And the income tax on all of that');
    return text('Carnival keeps', { left: 120, top: 180, size: 70, color: C.gray, in: t }) +
      text('$190', { left: 110, top: 250, size: 260, color: C.lime, w: 900, in: Q('$190.'), fx: 'pop' }) +
      text('income tax on it:', { left: 1000, top: 300, size: 60, color: C.gray, in: x }) +
      text('83¢', { left: 1000, top: 380, size: 200, color: G, w: 900, in: Q('About 83 cents'), fx: 'pop' }); },
    src: EST });

  add('So, is a cruise worth it for you?', { body: () => {
    const t = Q('So, is a cruise worth it'), s = Q('If you skip the drinks');
    return text('Is a cruise worth it for you?', { left: 120, top: 140, size: 84, in: t }) +
      box(`<div style="font-size:34px;font-weight:800;color:${C.gray}">SKIP DRINKS · CASINO · INTERNET?</div><div style="font-size:62px;font-weight:900;margin-top:10px">you're the passenger</div><div style="font-size:62px;font-weight:900;color:${C.red}">the model loses money on</div>`, { left: 120, top: 360, w: 1300, in: s }); } });

  add('But Carnival still wants you on board', { body: () => {
    const t = Q('But Carnival still wants you on board'), x = Q('the extra cost of one more guest');
    return text('…but they still want you', { left: 120, top: 130, size: 84, in: t }) +
      text('the ship sails anyway', { left: 120, top: 260, size: 60, color: C.gray, in: Q('The ship sails anyway') }) +
      box(`<div style="font-size:34px;font-weight:800;color:${C.gray}">EXTRA COST OF ONE MORE GUEST (OUR MODEL)</div><div style="font-size:48px;font-weight:800;margin-top:12px">food $103 + agent, flights, ports $229</div><div style="font-size:110px;font-weight:900;color:${G}">≈ $330</div>`, { left: 120, top: 380, w: 1200, in: x }) +
      text('vs $1,199 ticket', { left: 1360, top: 560, size: 56, color: C.lime, in: Q('about $330 for the week') }); },
    src: EST });

  add('Your cheap ticket really is a good deal', { body: () => {
    const t = Q('Your cheap ticket really is a good deal'), b = Q('The bar tab is where');
    return ticket('a good deal', { left: 120, top: 180, w: 1100, h: 280, lab: 'YOUR CHEAP TICKET', in: t }) +
      el(glass(220), { left: 1180, top: 480, in: b, fx: 'pop' }) +
      text(`the ${hl('bar tab', C.red)} isn't`, { left: 120, top: 640, size: 110, in: b }); } });

  add('Next time on Money Encode', { body: () => {
    const t = Q('Next time on Money Encode');
    const chick = `<svg width="420" height="320" viewBox="0 0 420 320"><ellipse cx="210" cy="190" rx="170" ry="110" fill="#C9792E"/><ellipse cx="180" cy="160" rx="90" ry="50" fill="#E09A4F"/><ellipse cx="90" cy="250" rx="40" ry="26" fill="#B8692A"/><ellipse cx="330" cy="250" rx="40" ry="26" fill="#B8692A"/></svg>`;
    return el(chick, { left: 1300, top: 380, in: t, fx: 'pop' }) +
      text('NEXT ON MONEY ENCODE', { left: 120, top: 200, size: 44, color: G, in: t, css: 'letter-spacing:.14em' }) +
      text(`a ${hl('$4.99', C.lime)} rotisserie chicken`, { left: 120, top: 280, size: 90, in: Q('we follow a $4.99 rotisserie chicken') }) +
      text('who really makes money on it?', { left: 120, top: 420, size: 64, color: C.gray, in: Q('rotisserie chicken') + 1.5 }); } });

  return S;
}
