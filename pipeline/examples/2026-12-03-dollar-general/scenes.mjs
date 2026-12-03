// Scene list for "Dollar General Keeps 18¢ of Your $5. Why Is the FTC Suing?"
// Palette: small-town dollar store — near-black, store yellow; lime for money kept, red for overcharges/losses.
import { C, el, text, kicker, count, doc, person, usmap, bars, cardStack, stamp, line, hl } from './lib.mjs';

export default function scenes(Q, E) {
  const S = [];
  const BG = '#0C0C0A', PANEL = '#1A1A15', STEEL = '#2C2C24', Y = '#FFD23F', YD = '#C9A21E';
  const add = (cue, o) => S.push({ cue, bg: BG, ...o });
  const rel = (t) => Math.max(0, t - Q._s).toFixed(2);
  const chip = (s, o) => el(`<div style="display:inline-block;padding:20px 32px;border-radius:999px;background:${o.bg || PANEL};border:3px solid ${o.bd || C.dim};font-size:${o.size || 40}px;font-weight:800;color:${o.color || C.paper}">${s}</div>`, { fx: 'pop', dur: .45, ...o });
  const chapter = (n, title, sub) => () =>
    el(`<div style="width:1920px;height:1080px;background:${Y}"></div>`, { left: 0, top: 0, in: Q._s, fx: 'wipe', dur: .5 }) +
    text(n, { left: 140, top: 330, size: 54, color: C.ink, w: 900, in: Q._s + .15, css: 'letter-spacing:.14em' }) +
    text(title, { left: 140, top: 420, size: 132, color: C.ink, w: 900, in: Q._s + .3 }) +
    (sub ? text(sub, { left: 144, top: 760, size: 44, color: STEEL, w: 700, in: Q._s + .6 }) : '');
  const box = (html, o) => el(`<div style="width:${o.w}px;${o.h ? `height:${o.h}px;` : ''}background:${o.bg || PANEL};border-radius:14px;padding:${o.pad || 36}px;border:3px solid ${o.bd || '#33332A'}">${html}</div>`, { fx: 'up', ...o });
  const quote = (q, who, o) => el(`<div style="width:${o.w || 1400}px;border-left:14px solid ${o.bar || Y};padding:20px 0 20px 50px">
    <div style="font-size:${o.size || 66}px;font-weight:800;color:${C.paper};line-height:1.15">${q}</div>
    <div style="font-size:32px;font-weight:700;color:${C.gray};margin-top:26px">${who}</div></div>`, { fx: 'left', ...o });

  // ── drawings (generic, no logos) ──
  const store = (w = 560) => `<svg width="${w}" height="${w * .6}" viewBox="0 0 560 336">
    <rect x="20" y="96" width="520" height="220" fill="#24241D"/><rect x="0" y="40" width="560" height="74" fill="${Y}"/>
    <rect x="40" y="58" width="300" height="38" rx="4" fill="${C.ink}" opacity=".85"/>
    <rect x="60" y="150" width="170" height="120" fill="#F7E7A0" opacity=".85"/><rect x="330" y="150" width="170" height="120" fill="#F7E7A0" opacity=".85"/>
    <rect x="245" y="160" width="70" height="156" fill="#0B0B08"/><rect x="0" y="316" width="560" height="20" fill="#3A3A30"/></svg>`;
  const road = (t) => el(`<div style="width:1920px;height:150px;background:#1B1B17"></div>
    <div class="a" style="left:0;top:66px;width:1920px;height:0;border-top:10px dashed ${Y};opacity:.8"></div>`, { left: 0, top: 860, in: t, fx: 'fade' });
  const tag = (price, o = {}) => el(`<div style="width:${o.w || 360}px;background:${C.white};border-top:16px solid ${Y};padding:20px 26px;box-shadow:0 16px 0 rgba(0,0,0,.3)">
    <div style="font-size:24px;font-weight:800;color:#555;letter-spacing:.08em">${o.item || 'SHELF PRICE'}</div>
    <div style="font-size:${o.size || 110}px;font-weight:900;color:${C.ink};line-height:1">${price}</div></div>`, { fx: 'pop', ...o });
  const receipt = (rows, o = {}) => el(`<div style="width:${o.w || 440}px;background:#F4F1E6;padding:30px 34px 40px;font-family:monospace;clip-path:polygon(0 0,100% 0,100% 96%,95% 100%,90% 96%,85% 100%,80% 96%,75% 100%,70% 96%,65% 100%,60% 96%,55% 100%,50% 96%,45% 100%,40% 96%,35% 100%,30% 96%,25% 100%,20% 96%,15% 100%,10% 96%,5% 100%,0 96%)">
    <div style="font-size:26px;font-weight:800;color:#333;text-align:center;letter-spacing:.2em;margin-bottom:18px">RECEIPT</div>
    ${rows.map(([a, b, c]) => `<div style="display:flex;justify-content:space-between;font-size:${o.fs || 32}px;font-weight:700;color:${c || '#222'};margin:8px 0"><span>${a}</span><span>${b}</span></div>`).join('')}</div>`, { fx: 'up', ...o });
  const bread = (w = 260) => `<svg width="${w}" height="${w * .7}" viewBox="0 0 260 182"><path d="M30 80 Q30 20 130 20 Q230 20 230 80 L220 170 L40 170 Z" fill="#E2A65A"/><path d="M60 60 Q130 30 200 60" stroke="#B87A35" stroke-width="8" fill="none"/><rect x="40" y="100" width="180" height="40" fill="${Y}" opacity=".9"/></svg>`;
  const towels = (w = 200) => `<svg width="${w}" height="${w * 1.2}" viewBox="0 0 200 240"><rect x="20" y="20" width="160" height="200" rx="16" fill="#F4F4EE"/><rect x="20" y="80" width="160" height="70" fill="${C.blue}"/><ellipse cx="100" cy="20" rx="80" ry="14" fill="#DADAD2"/><ellipse cx="100" cy="20" rx="24" ry="6" fill="#9A9A90"/></svg>`;
  const bill5 = (w = 520) => `<svg width="${w}" height="${w * .43}" viewBox="0 0 520 224"><rect width="520" height="224" rx="12" fill="#6F8F5A"/><rect x="14" y="14" width="492" height="196" rx="8" fill="none" stroke="#C8D8B0" stroke-width="5"/>
    <circle cx="260" cy="112" r="62" fill="#5A774A" stroke="#C8D8B0" stroke-width="4"/><text x="260" y="134" text-anchor="middle" font-family="M" font-weight="900" font-size="64" fill="#E6F0D2">5</text>
    <text x="50" y="72" font-family="M" font-weight="900" font-size="48" fill="#E6F0D2">5</text><text x="440" y="190" font-family="M" font-weight="900" font-size="48" fill="#E6F0D2">5</text></svg>`;
  const coin = (s, c = C.lime, d = 120) => `<div style="width:${d}px;height:${d}px;border-radius:50%;background:${c};display:flex;align-items:center;justify-content:center;font-size:${d * .34}px;font-weight:900;color:${C.ink}">${s}</div>`;
  const town = (o) => {
    const { x = 120, y = 560, n = 9, t, hi = -1 } = o; let h = '';
    for (let i = 0; i < n; i++) { const bh = 110 + (i * 53 % 90);
      h += `<div class="a" style="left:${i * 190}px;top:${220 - bh}px;width:150px;height:${bh}px;background:${i === hi ? Y : STEEL};border-radius:6px 6px 0 0;animation:pop .35s ease ${rel(t + i * .1)}s both"></div>`; }
    return el(h + `<div class="a" style="left:-40px;top:220px;width:${n * 190 + 40}px;height:10px;background:#3A3A30"></div>`, { left: x, top: y });
  };
  const dots = (o) => { // grid of store dots
    const { x, y, cols = 20, rows = 8, t, c = Y, size = 22, gap = 14, hiTo = -1, hiC = C.lime, hiAt } = o; let h = '';
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) { const i = r * cols + k;
      h += `<div class="a" style="left:${k * (size + gap)}px;top:${r * (size + gap)}px;width:${size}px;height:${size}px;border-radius:4px;background:${c};animation:pop .3s ease ${rel(t + i * .006)}s both"></div>`;
      if (i < hiTo) h += `<div class="a" style="left:${k * (size + gap)}px;top:${r * (size + gap)}px;width:${size}px;height:${size}px;border-radius:4px;background:${hiC};animation:fade .3s ease ${rel(hiAt + i * .004)}s both"></div>`; }
    return el(h, { left: x, top: y });
  };

  // the $5 as one bar; slices appear at their own times
  const SL = [
    { k: 'goods', v: 3.467, c: '#8A8A7A', lb: 'Products · warehouses · trucks', amt: '$3.47' },
    { k: 'run', v: 1.275, c: Y, lb: 'Running stores + company', amt: '$1.28' },
    { k: 'int', v: .027, c: C.blue, lb: 'Interest', amt: '3¢' },
    { k: 'tax', v: .053, c: C.red, lb: 'Income tax', amt: '5¢' },
    { k: 'kept', v: .177, c: C.lime, lb: 'Kept', amt: '18¢' }];
  const TOT = SL.reduce((a, s) => a + s.v, 0);
  const fiveBar = (o) => {
    const { x = 160, y = 470, w = 1600, h = 150, times = {}, dimOthers } = o; let h2 = '', cx = 0;
    for (const s of SL) { const sw = w * s.v / TOT, t = times[s.k];
      if (t !== undefined) h2 += `<div class="a" style="left:${cx}px;top:0;width:${sw + .5}px;height:${h}px;background:${s.c};opacity:${dimOthers && dimOthers !== s.k ? .3 : 1};transform-origin:left;animation:grow .6s cubic-bezier(.2,.8,.2,1) ${rel(t)}s both"></div>`;
      cx += sw; }
    const frame = `<div class="a" style="left:-6px;top:-6px;width:${w + 12}px;height:${h + 12}px;border:4px solid #44443A;border-radius:8px"></div>`;
    return el(frame + h2, { left: x, top: y });
  };
  const RES = 'Dollar General FY2025 results (52 weeks to Jan 30 2026), SEC 8-K Mar 12 2026';
  const CMP = 'FTC et al. v. Dollar General, No. 3:26-cv-01693 (M.D. Tenn., filed Oct 26 2026) — allegations';

  // ───────────── COLD OPEN ─────────────
  add(0, { body: () => {
    const k = Q('and the company keeps about');
    return el(bill5(560), { left: 1220, top: 190, in: 0, fx: 'pop', dur: .4 }) +
      text('YOU SPEND', { left: 120, top: 200, size: 40, color: C.gray, in: 0, css: 'letter-spacing:.14em' }) +
      text('$5', { left: 110, top: 250, size: 300, color: Y, w: 900, in: Q('You spend $5'), fx: 'pop' }) +
      text('at Dollar General', { left: 130, top: 560, size: 64, in: Q('at Dollar General') }) +
      text('the company keeps about', { left: 1220, top: 520, size: 44, color: C.gray, in: k }) +
      text('18¢', { left: 1200, top: 580, size: 260, color: C.lime, w: 900, in: Q('18 cents'), fx: 'pop' }); },
    src: RES + ' — net income 3.54% of sales' });

  add("That's not a guess from nowhere", { body: () => {
    const t = Q("That's not a guess");
    return fiveBar({ x: 160, y: 300, w: 1600, h: 140, times: { goods: t, run: t, int: t, tax: t, kept: t + .2 }, dimOthers: 'kept' }) +
      text('$5', { left: 160, top: 180, size: 70, color: Y, in: t }) +
      text('18¢ ↓', { left: 1640, top: 190, size: 60, color: C.lime, in: t + .4 }) +
      text("Dollar General's own full-year numbers", { left: 160, top: 560, size: 64, in: Q("It's Dollar General's own") }) +
      text('every step of the math, shown', { left: 160, top: 660, size: 52, color: C.gray, in: Q("we'll show every step") }); },
    src: RES });

  add('And yet, in October', { body: () => {
    const t = Q('And yet, in October');
    return text('OCTOBER 26, 2026', { left: 120, top: 150, size: 40, color: C.red, in: t, css: 'letter-spacing:.14em' }) +
      text(`The ${hl('FTC', Y)} + ${hl('20 states', Y)}`, { left: 120, top: 220, size: 110, in: t + .3 }) +
      text('sued Dollar General', { left: 120, top: 360, size: 90, in: Q('sued it') }) +
      tag('$3.95', { left: 180, top: 560, w: 340, item: 'SHELF', in: Q('at the register'), size: 96 }) +
      receipt([['MILK', '$4.25', C.red]], { left: 640, top: 600, w: 420, in: Q('than the shelf said') }) +
      text('alleged ↑', { left: 1100, top: 700, size: 48, color: C.red, in: Q('than the shelf said') + .3 }); },
    src: CMP + '; example from a consumer complaint quoted in ¶55' });

  add('Picture the store', { body: () => {
    const t = Q('Picture the store');
    return road(t) + el(`<div style="width:1920px;height:560px;background:linear-gradient(#1C2230,#0C0C0A)"></div>`, { left: 0, top: 0, in: t, fx: 'fade' }) +
      el(store(760), { left: 580, top: 400, in: t + .1, fx: 'up' }) +
      text('a small yellow box', { left: 120, top: 120, size: 80, color: Y, in: Q("It's a small yellow box") }) +
      text('off a two-lane road', { left: 120, top: 220, size: 60, in: Q('off a two-lane road') }) +
      text('a few miles from anything else', { left: 120, top: 300, size: 48, color: C.gray, in: Q('a few miles from anything') }); } });

  add('You grab a loaf of bread', { body: () => {
    const t = Q('You grab a loaf of bread');
    return el(bread(380), { left: 300, top: 300, in: t + .2, fx: 'pop' }) +
      el(towels(260), { left: 820, top: 260, in: Q('a pack of paper towels'), fx: 'pop' }) +
      text('bread', { left: 380, top: 600, size: 52, color: C.gray, in: t + .3 }) +
      text('paper towels', { left: 790, top: 600, size: 52, color: C.gray, in: Q('a pack of paper towels') + .1 }) +
      tag('$3.95', { left: 1300, top: 300, w: 380, item: 'SHELF TAG', in: Q('The tag on the shelf') }); } });

  add('The receipt, sometimes', { body: () => {
    const t = Q('The receipt, sometimes');
    return tag('$3.95', { left: 260, top: 300, w: 400, item: 'SHELF TAG', in: t - .1 }) +
      text('≠', { left: 790, top: 300, size: 240, color: C.red, w: 900, in: Q('says another'), fx: 'pop' }) +
      receipt([['ITEM', '$4.25', C.red], ['', '', ''], ['TOTAL', '...', '#222']], { left: 1080, top: 260, w: 460, in: t + .2 }); } });

  add('It feels like a business this cheap', { body: () =>
    text('A business this cheap', { left: 120, top: 260, size: 96, in: Q('It feels like a business') }) +
    text("can't be making much money.", { left: 120, top: 380, size: 84, color: C.gray, in: Q("can't be making much") }) +
    stamp("IT ISN'T — PER DOLLAR", { left: 520, top: 640, in: Q("It isn't, per dollar"), size: 64 }) });

  add('But it does it more than 20,000 times', { body: () => {
    const t = Q('But it does it more than 20,000');
    return count({ left: 120, top: 160, from: 0, to: 20000, pre: '', suf: '+', t: t, dur: 1.6, size: 180, color: Y }) +
      text('stores', { left: 130, top: 360, size: 64, in: t + .3 }) +
      dots({ x: 120, y: 480, cols: 46, rows: 8, t: t + .1, size: 22, gap: 14 }) +
      text('in towns most big chains skip', { left: 820, top: 380, size: 52, color: C.gray, in: Q('in towns most big chains') }); },
    src: RES + ' — 20,893 stores' });

  add("So today we're following one $5 basket", { body: () => {
    const t = Q("So today we're following");
    return text('TODAY', { left: 120, top: 140, size: 36, color: Y, in: t, css: 'letter-spacing:.14em' }) +
      text('Follow one $5 basket, cent by cent', { left: 120, top: 200, size: 80, in: t + .1 }) +
      ['What the products really cost', 'Who collects rent on every store', 'Why a few cents at the register matter'].map((s, i) =>
        text(`${i + 1}. ${s}`, { left: 140, top: 380 + i * 120, size: 60, color: i === 2 ? Y : C.paper, in: Q(["what the products really cost", 'who collects rent', 'why a few cents'][i]) })).join('') +
      el(bill5(320), { left: 1460, top: 800, in: t + .2, fx: 'pop' }); } });

  add('And at the end, the one thing', { body: () =>
    text('And at the end…', { left: 120, top: 260, size: 80, color: C.gray, in: Q('And at the end, the one thing') }) +
    text(`the one thing on your ${hl('receipt', Y)}`, { left: 120, top: 380, size: 96, in: Q('the one thing on your receipt') }) +
    text('you should always check', { left: 120, top: 500, size: 96, in: Q('you should always check') }) +
    receipt([['BREAD', '?'], ['TOWELS', '?'], ['TOTAL', '$5.00']], { left: 1360, top: 640, w: 400, in: Q('you should always check') + .2 }) });

  // ───────────── HISTORY ─────────────
  add("It's 1939, in Scottsville", { mark: false, body: chapter('01', 'Nothing over<br>a dollar') });

  add('A farmer named J.L. Turner', { body: () => {
    const t = Q('A farmer named J.L. Turner');
    return text('1939', { left: 120, top: 110, size: 90, color: Y, in: t - .4, fx: 'left' }) +
      usmap({ x: 640, y: 160, scale: .95, in: t - .4, states: [{ s: 'Kentucky', t: t }], pins: [{ city: 'Scottsville', label: 'Scottsville, KY', t: t + .3, dy: 52 }] }) +
      person({ name: 'J.L. Turner & son Cal', role: 'J.L. Turner and Son, Wholesale', initials: 'JT', size: 170, color: Y, left: 120, top: 740, in: t + .2 }) +
      text('buys goods, sells to small-town stores', { left: 120, top: 260, size: 36, color: C.gray, in: Q('buying up goods'), css: 'width:520px' }) +
      chip('$5,000 each', { left: 120, top: 400, in: Q('They each put in'), color: Y }); },
    src: 'dg.com company history; Cal Turner Jr., Vanderbilt News, Nov 19 2018' });

  add('Cal keeps noticing the big department', { body: () => {
    const t = Q('Cal keeps noticing');
    return usmap({ x: 640, y: 160, scale: .95, in: t, states: ['Kentucky', 'Tennessee'], stateAt: t, pins: [{ city: 'Nashville', label: 'Nashville', t: Q('in Nashville'), dy: 48 }, { city: 'Louisville', label: 'Louisville', t: Q('and Louisville') }] }) +
      text('Big-city department stores', { left: 120, top: 140, size: 60, in: t, css: 'width:620px' }) +
      el(`<div style="width:520px;background:${C.paper};padding:28px 34px;transform:rotate(-3deg)"><div style="font-size:24px;font-weight:800;color:#666;letter-spacing:.1em">NEWSPAPER AD (illustration)</div>
        <div style="font-size:84px;font-weight:900;color:${C.red};line-height:1">DOLLAR DAYS</div><div style="font-size:30px;font-weight:700;color:#333;margin-top:10px">every month · full color</div></div>`, { left: 120, top: 560, in: Q('called Dollar Days'), fx: 'pop' }) +
      text('If they can afford the ads… the sales must pay.', { left: 120, top: 900, size: 40, color: Y, in: Q('He figures that'), css: 'width:1500px' }); },
    src: 'dg.com company history' });

  add('So on June 1st, 1955', { body: () => {
    const t = Q('So on June 1st, 1955');
    return text('JUNE 1, 1955', { left: 120, top: 140, size: 90, color: Y, in: t }) +
      usmap({ x: 640, y: 200, scale: .9, in: t, states: ['Kentucky'], stateAt: t, pins: [{ city: 'Springfield', label: 'Springfield, KY', t: Q('in Springfield, Kentucky') }] }) +
      text('a struggling family store…', { left: 120, top: 280, size: 52, color: C.gray, in: Q('a struggling family store'), css: 'width:560px' }) +
      text('One price:', { left: 120, top: 520, size: 70, in: Q('One price for everything') }) +
      text('$1', { left: 110, top: 600, size: 300, color: C.lime, w: 900, in: Q('a dollar.'), fx: 'pop' }); },
    src: 'dg.com company history; Cal Turner Jr., Vanderbilt News, Nov 19 2018' });

  add('Sometimes that meant two pairs', { body: () => {
    const t = Q('Sometimes that meant two pairs');
    return text('2 pairs of socks', { left: 160, top: 260, size: 80, in: t }) + text('$1', { left: 1100, top: 230, size: 120, color: C.lime, in: t + .2, fx: 'pop' }) +
      text('3 plates', { left: 160, top: 420, size: 80, in: Q('or three plates') }) + text('$1', { left: 1100, top: 390, size: 120, color: C.lime, in: Q('or three plates') + .2, fx: 'pop' }) +
      text(`He calls it ${hl('Dollar General.', Y)}`, { left: 160, top: 700, size: 110, in: Q('He calls it') }); } });

  add('Now jump to January 2026', { body: () => {
    const t = Q('Now jump to January 2026');
    return text('JANUARY 2026', { left: 120, top: 120, size: 44, color: Y, in: t, css: 'letter-spacing:.14em' }) +
      count({ left: 120, top: 220, from: 0, to: 20893, t: Q('Dollar General has 20,893'), dur: 1.4, size: 150, color: C.paper }) + text('stores', { left: 130, top: 390, size: 48, color: C.gray, in: Q('Dollar General has 20,893') + .2 }) +
      count({ left: 760, top: 220, from: 0, to: 42.7, dec: 1, pre: '$', suf: 'B', t: Q('$42.7 billion'), dur: 1.2, size: 150, color: Y }) + text('yearly sales', { left: 770, top: 390, size: 48, color: C.gray, in: Q('$42.7 billion') + .2 }) +
      count({ left: 1380, top: 220, from: 0, to: 1.5, dec: 1, pre: '$', suf: 'B', t: Q('$1.5 billion in profit'), dur: 1, size: 150, color: C.lime }) + text('profit', { left: 1390, top: 390, size: 48, color: C.gray, in: Q('$1.5 billion in profit') + .2 }) +
      el(store(460), { left: 1300, top: 600, in: t + .3, fx: 'up' }); },
    src: RES });

  add('Most prices are no longer a dollar', { body: () => {
    const t = Q('Most prices are no longer');
    return el(`<div style="font-size:200px;font-weight:900;color:${C.gray};position:relative;display:inline-block">$1<div style="position:absolute;left:0;top:48%;height:16px;background:${C.red};width:0;animation:strike .4s ease ${rel(t + .6)}s both"></div></div>`, { left: 160, top: 260, in: t }) +
      text('most prices today:', { left: 700, top: 260, size: 56, color: C.gray, in: Q("The company says they're typically") }) +
      text(`typically ${hl('$10 or less', Y)}`, { left: 700, top: 340, size: 100, in: Q("The company says they're typically") + .2 }) +
      tag('$1.25', { left: 700, top: 560, w: 300, item: 'EXAMPLE TAG', in: Q('$10 or less'), size: 80 }) + tag('$4.50', { left: 1060, top: 560, w: 300, item: 'EXAMPLE TAG', in: Q('$10 or less') + .2, size: 80 }) + tag('$9.95', { left: 1420, top: 560, w: 300, item: 'EXAMPLE TAG', in: Q('$10 or less') + .4, size: 80 }); },
    src: 'Dollar General 10-K, Item 1 (“typically $10 or less”); tags are illustrative' });

  add('And by its own count, about 75%', { body: () => {
    const t = Q('And by its own count');
    return count({ left: 120, top: 220, from: 0, to: 75, suf: '%', t: Q('about 75%'), dur: 1.2, size: 260, color: Y }) +
      text('of Americans live within', { left: 130, top: 520, size: 60, in: t + .4 }) +
      text('5 miles of one', { left: 130, top: 600, size: 90, color: C.paper, in: Q('within five miles') }) +
      el(`<svg width="560" height="560" viewBox="0 0 560 560"><circle cx="280" cy="280" r="250" fill="none" stroke="${Y}" stroke-width="6" stroke-dasharray="20 14"/><circle cx="280" cy="280" r="26" fill="${Y}"/><text x="280" y="380" text-anchor="middle" font-family="M" font-weight="800" font-size="34" fill="${C.gray}">5 miles</text></svg>`, { left: 1200, top: 220, in: t + .2, fx: 'pop' }) +
      chip(`+589 opened`, { left: 120, top: 800, in: Q('it opened 589 stores'), color: C.lime }) +
      chip(`−290 closed`, { left: 520, top: 800, in: Q('and closed 290'), color: C.red }); },
    src: 'DG Newsroom “Fast Facts” (company claim); ' + RES });

  // ───────────── PARADOX ─────────────
  add("Here's the strange part", { mark: false, body: chapter('02', 'The number they<br>really watch') });

  add('About 80% of Dollar General stores', { body: () => {
    const t = Q('About 80% of Dollar General stores');
    return count({ left: 120, top: 150, from: 0, to: 80, suf: '%', t, dur: 1, size: 200, color: Y }) +
      text('of stores are in towns of', { left: 130, top: 380, size: 52, in: t + .3 }) + text('20,000 people or fewer', { left: 130, top: 450, size: 70, color: Y, in: Q('towns of 20,000') }) +
      town({ x: 120, y: 620, n: 9, t: t + .5, hi: 4 }); },
    src: 'Dollar General 10-K, Item 1' });

  add('And 82% of what it sells', { body: () => {
    const t = Q('And 82% of what it sells');
    return bars({ items: [{ label: 'Consumables', value: 82, show: '82%', color: Y, t: t + .2 }, { label: 'Seasonal', value: 10, show: '10%', color: C.gray, t: t + .5 }, { label: 'Home', value: 5, show: '5%', color: C.gray, t: t + .6 }, { label: 'Apparel', value: 3, show: '3%', color: C.gray, t: t + .7 }], max: 82, x: 160, y: 250, h: 500, bw: 200, gap: 90 }) +
      ['Paper towels', 'Cleaning spray', 'Snacks', 'Milk', 'Pet food'].map((s, i) => chip(s, { left: 1360, top: 220 + i * 120, in: Q(['Paper towels,', 'cleaning spray', 'snacks,', 'milk,', 'pet food'][i]), color: Y, size: 36 })).join(''); },
    src: RES + ' — sales by category (consumables $35.05B of $42.72B)' });

  add('Those are the things you need every week', { body: () =>
    text('What you need every week', { left: 120, top: 200, size: 80, in: Q('Those are the things you need') }) +
    text('= the LOWEST margins in the store', { left: 120, top: 320, size: 64, color: C.red, in: Q("they're the lowest-margin") }) +
    text('Higher margins: seasonal + home', { left: 120, top: 520, size: 64, color: C.lime, in: Q('The higher margins are in') }) +
    chip('holiday decorations', { left: 120, top: 640, in: Q('the holiday decorations'), size: 36 }) + chip('storage bins', { left: 640, top: 640, in: Q('the storage bins'), size: 36 }) +
    text("…but that's not why you walk in.", { left: 120, top: 820, size: 64, color: Y, in: Q("But that's not why you walk in") }),
    src: 'Dollar General 10-K (MD&A: seasonal and home typically carry higher gross margins)' });

  add('So the number Dollar General really cares', { body: () => {
    const t = Q('So the number Dollar General really cares');
    return el(`<div style="font-size:84px;font-weight:800;color:${C.gray};position:relative;display:inline-block">how much you spend<div style="position:absolute;left:0;top:48%;height:10px;background:${C.red};width:0;animation:strike .4s ease ${rel(Q("It's how often you come back") - .3)}s both"></div></div>`, { left: 120, top: 260, in: t + .3 }) +
      text(`how ${hl('often', Y)} you come back`, { left: 120, top: 420, size: 120, in: Q("It's how often you come back") }) +
      chip('Visits +1.6%', { left: 120, top: 660, in: Q('customer visits at its existing stores'), color: C.lime, size: 48 }) +
      chip('Avg basket +1.4%', { left: 640, top: 660, in: Q('and the average basket rose'), color: C.lime, size: 48 }); },
    src: RES + ' — same-store traffic and average ticket' });

  add('A chain that keeps pennies per basket', { body: () => {
    const t = Q('A chain that keeps pennies');
    const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
    return text('Pennies per basket…', { left: 120, top: 160, size: 80, in: t }) +
      days.map((d, i) => el(`<div style="width:190px;height:220px;background:${PANEL};border-radius:12px;border:3px solid ${i === 1 ? Y : '#33332A'};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px"><div style="font-size:30px;font-weight:800;color:${C.gray}">${d}</div><div style="width:60px;height:60px;border-radius:8px;background:${i === 1 ? Y : 'transparent'}"></div></div>`, { left: 120 + i * 240, top: 380, in: t + .3 + i * .1, fx: 'pop' })).join('') +
      text('needs you back next week', { left: 120, top: 700, size: 72, color: Y, in: Q('needs you back next week') }) +
      text('not one giant trip a month', { left: 120, top: 800, size: 52, color: C.gray, in: Q('not one giant shopping trip') }); } });

  add('Do the math across the whole chain', { body: () => {
    const t = Q('Do the math across');
    return text('Each store, per year', { left: 120, top: 160, size: 52, color: C.gray, in: t }) +
      count({ left: 120, top: 230, from: 0, to: 2.0, dec: 1, pre: '≈ $', suf: 'M', t: Q('each store sells about $2 million'), dur: 1, size: 180, color: Y }) +
      text('Per day', { left: 1000, top: 160, size: 52, color: C.gray, in: Q("That's roughly $5,600") }) +
      count({ left: 1000, top: 230, from: 0, to: 5600, pre: '≈ $', t: Q("That's roughly $5,600"), dur: 1.2, size: 180, color: C.paper }) +
      text('one small basket at a time', { left: 120, top: 520, size: 64, in: Q('one small basket at a time') }) +
      el(store(380), { left: 1360, top: 640, in: t + .3, fx: 'up' }); },
    src: 'Our arithmetic: $42.72B ÷ 20,893 stores ÷ 364 days' });

  add('We tried to find out how much of that goes', { body: () => {
    const t = Q('We tried to find out');
    return text('How much goes to the people working inside?', { left: 120, top: 180, size: 72, in: t, css: 'width:1500px' }) +
      box(`<div style="font-size:30px;font-weight:800;color:${C.gray};letter-spacing:.1em">FY2025 RESULTS · INCOME STATEMENT</div>
        ${['Net sales', 'Cost of goods sold', 'SG&A', 'Store wages'].map((r, i) => `<div style="display:flex;justify-content:space-between;font-size:44px;font-weight:700;color:${i === 3 ? C.red : C.paper};margin-top:22px"><span>${r}</span><span>${i === 3 ? 'not broken out' : '✓'}</span></div>`).join('')}`,
        { left: 120, top: 420, w: 1100, in: Q("Dollar General doesn't break out") }) +
      text('keep that gap in mind ↺', { left: 120, top: 880, size: 52, color: Y, in: Q('So keep that gap in mind') }); },
    src: RES });

  // ───────────── FOLLOW ─────────────
  add("Now let's follow the money", { mark: false, body: chapter('03', 'Follow one<br>$5 basket') });

  add('This is a rough model', { body: () => {
    const t = Q('This is a rough model');
    return stamp('ROUGH MODEL · ESTIMATES', { left: 160, top: 150, in: t, size: 60, color: Y }) +
      text('Dollar General’s last full year (to Jan 30, 2026)', { left: 160, top: 470, size: 56, in: Q("We take Dollar General's last full year") }) +
      text('shrunk to one $5 basket', { left: 160, top: 560, size: 56, color: Y, in: Q('shrink it down to one $5 basket') }) +
      el(bill5(380), { left: 1300, top: 620, in: Q('shrink it down to one $5 basket') + .3, fx: 'pop' }); },
    src: RES });

  add('Back in that little yellow store', { body: () => {
    const t = Q('Back in that little yellow store');
    return el(store(620), { left: 1180, top: 160, in: t, fx: 'up' }) +
      el(bread(300), { left: 160, top: 260, in: Q('your bread and paper towels'), fx: 'pop' }) +
      el(towels(220), { left: 560, top: 220, in: Q('your bread and paper towels') + .2, fx: 'pop' }) +
      text(`= ${hl('$5', Y)}`, { left: 160, top: 560, size: 170, in: Q('come to $5') }) +
      text("Here's where it goes ↓", { left: 160, top: 800, size: 60, color: C.gray, in: Q("Here's where it goes") }); } });

  add('The first and biggest slice is the stuff', { body: () => {
    const t = Q('The first and biggest slice'), r = Q('All of that is about');
    return text('Slice 1 · the stuff itself', { left: 160, top: 150, size: 64, in: t }) +
      fiveBar({ x: 160, y: 300, times: { goods: t + .3 } }) +
      ['the bread', 'the paper towels', 'the warehouses', 'the trucks'].map((s, i) => chip(s, { left: 160 + i * 400, top: 520, in: Q(['The bread,', 'the paper towels, the warehouses', 'the warehouses', 'and the trucks'][i]) + (i === 1 ? .1 : 0), size: 34 })).join('') +
      text('$3.47', { left: 160, top: 650, size: 200, color: C.paper, w: 900, in: Q('$3.47') - .1, fx: 'pop' }) +
      text('69.3% of sales', { left: 760, top: 740, size: 48, color: C.gray, in: r + .5 }); },
    src: RES + ' — cost of goods sold 69.34%' });

  add('That share went down', { body: () => {
    const t = Q('That share went down');
    return bars({ items: [{ label: 'FY2024', value: 70.41, show: '70.4%', color: C.gray, t: t + .1 }, { label: 'FY2025', value: 69.34, show: '69.3%', color: '#8A8A7A', t: t + .4 }], max: 72, x: 160, y: 360, h: 460, bw: 220, gap: 120 }) +
      text('goods’ share of every dollar', { left: 160, top: 130, size: 44, color: C.gray, in: t }) +
      chip('less stolen or damaged', { left: 1000, top: 360, in: Q('less was stolen or damaged'), color: C.lime }) +
      chip('higher markups', { left: 1000, top: 500, in: Q('marked prices up a little more'), color: Y }); },
    src: RES + ' — “lower shrink, higher inventory markups and lower inventory damages”' });

  add('Slice two is running the store', { body: () => {
    const t = Q('Slice two is running');
    return text('Slice 2 · running the store + the company', { left: 160, top: 150, size: 60, in: t }) +
      fiveBar({ x: 160, y: 300, times: { goods: t, run: t + .4 } }) +
      ['the people at the register', 'lights + coolers', 'repairs', 'ads', 'headquarters'].map((s, i) => chip(s, { left: [160, 800, 1250, 160, 480][i], top: [500, 500, 500, 610, 610][i], in: Q(['The people at the register', 'the lights and the coolers', 'repairs,', 'ads,', 'and headquarters'][i]), size: 34 })).join('') +
      text('wages · power · repairs · ads · HQ', { left: 160, top: 780, size: 44, color: C.gray, in: Q('and headquarters') + .4 }); },
    src: RES + ' — SG&A 25.50% of sales' });

  add('Together, about $1.28', { body: () => {
    const t = Q('Together, about $1.28');
    return fiveBar({ x: 160, y: 260, times: { goods: t, run: t } }) +
      text('Slice 2', { left: 160, top: 470, size: 52, color: C.gray, in: t }) +
      text('$1.28', { left: 150, top: 540, size: 260, color: Y, w: 900, in: Q('about $1.28') + .2, fx: 'pop' }) +
      box(`<div style="font-size:48px;font-weight:800;color:${C.paper}">+ part of the <span style="color:${Y}">rent</span></div><div style="font-size:32px;font-weight:600;color:${C.gray};margin-top:10px">we'll come back to it</div>`, { left: 1000, top: 600, w: 700, in: Q('Part of the rent is hiding') }); },
    src: RES + ' — SG&A 25.50% of sales' });

  add("Slice three is interest", { body: () => {
    const t = Q('Slice three is interest'), u = Q('Slice four is income tax');
    return fiveBar({ x: 160, y: 300, times: { goods: t, run: t, int: t + .4, tax: u + .3 } }) +
      text('Slice 3 · interest on debt', { left: 160, top: 520, size: 60, color: C.blue, in: t }) + text('3¢', { left: 1000, top: 480, size: 140, color: C.blue, in: Q('About 3 cents'), fx: 'pop' }) +
      text('Slice 4 · income tax', { left: 160, top: 720, size: 60, color: C.red, in: u }) + text('5¢', { left: 1000, top: 680, size: 140, color: C.red, in: Q('About 5 cents'), fx: 'pop' }); },
    src: RES + ' — interest 0.54%, income tax 1.06% of sales' });

  add('And what Dollar General actually keeps', { body: () => {
    const t = Q('And what Dollar General actually keeps');
    return fiveBar({ x: 160, y: 260, times: { goods: t, run: t, int: t, tax: t, kept: Q('is about 18 cents') }, dimOthers: 'kept' }) +
      text('What Dollar General keeps', { left: 160, top: 480, size: 60, in: t + .2 }) +
      text('18¢', { left: 150, top: 560, size: 300, color: C.lime, w: 900, in: Q('is about 18 cents'), fx: 'pop' }) +
      stamp('REMEMBER IT', { left: 1100, top: 640, in: Q('Remember that number'), size: 70, color: C.lime }); },
    src: RES + ' — net income 3.54% of sales (our arithmetic)' });

  add('Spread across a whole store', { body: () => {
    const t = Q('Spread across a whole store');
    return el(store(520), { left: 120, top: 300, in: t, fx: 'up' }) +
      text('per store, per year', { left: 820, top: 220, size: 44, color: C.gray, in: t + .1 }) +
      count({ left: 820, top: 280, from: 0, to: 72000, pre: '≈ $', t: Q("it's about $72,000"), dur: 1.2, size: 150, color: C.lime }) +
      text('per day', { left: 820, top: 500, size: 44, color: C.gray, in: Q('roughly $200 a day') }) +
      count({ left: 820, top: 560, from: 0, to: 200, pre: '≈ $', t: Q('roughly $200 a day'), dur: .8, size: 150, color: C.lime }); },
    src: 'Our arithmetic: $1.512B net income ÷ 20,893 stores' });

  add('And it moves', { body: () => {
    const t = Q('And it moves');
    return bars({ items: [{ label: 'FY2024', value: 13.9, show: '14¢', color: C.gray, t: t + .2 }, { label: 'FY2025', value: 17.7, show: '18¢', color: C.lime, t: t + .5 }], max: 20, x: 160, y: 260, h: 480, bw: 240, gap: 140 }) +
      text('kept per $5', { left: 160, top: 150, size: 48, color: C.gray, in: t }) +
      text('+4¢', { left: 1100, top: 300, size: 200, color: Y, in: Q('Four cents sounds tiny'), fx: 'pop' }) +
      text('≈ a quarter of the profit', { left: 1100, top: 560, size: 56, in: Q('four cents is almost a quarter') }); },
    src: RES + ' — net income 2.77% (FY2024) vs 3.54% (FY2025)' });

  // ───────────── TWIST ─────────────
  add('So who really wins on your $5', { mark: false, body: chapter('04', 'Who really wins') });

  add('Start with the landlord', { body: () => {
    const t = Q('Start with the landlord');
    return text('The landlord', { left: 120, top: 160, size: 110, color: Y, in: t }) +
      el(store(620), { left: 1120, top: 220, in: t + .2, fx: 'up' }) +
      text('Most stores: leased, not owned', { left: 120, top: 360, size: 60, in: Q('Most Dollar General stores') }) +
      el(`<div style="width:760px;background:${C.paper};padding:30px 36px;transform:rotate(-2deg)"><div style="font-size:26px;font-weight:800;color:#666;letter-spacing:.12em">LEASE (illustration)</div><div style="font-size:60px;font-weight:900;color:${C.ink}">Term: up to 15 years</div></div>`, { left: 120, top: 560, in: Q("They're leased"), fx: 'pop' }); },
    src: 'Dollar General 10-K, Item 2 (“Most of our stores are located in leased premises”)' });

  add("Last year, the company's lease cost", { body: () => {
    const t = Q("Last year, the company's lease cost");
    return text('Lease cost, FY2025', { left: 120, top: 150, size: 52, color: C.gray, in: t }) +
      el(store(560), { left: 1240, top: 620, in: t, fx: 'up', dur: .4 }) +
      el(`<div style="width:520px;background:${C.paper};padding:26px 32px;transform:rotate(-3deg)"><div style="font-size:24px;font-weight:800;color:#666;letter-spacing:.12em">RENT (illustration)</div><div style="font-size:54px;font-weight:900;color:${C.ink}">PAY TO: LANDLORD</div></div>`, { left: 140, top: 640, in: t + .2, fx: 'pop' }) +
      count({ left: 120, top: 220, from: 0, to: 1.99, dec: 2, pre: '$', suf: 'B', t: Q('$1.99 billion'), dur: 1, size: 170, color: Y }) +
      text('per $5 basket', { left: 1000, top: 150, size: 52, color: C.gray, in: Q('On a $5 basket') }) +
      text('23¢', { left: 1000, top: 210, size: 220, color: Y, w: 900, in: Q('about 23 cents'), fx: 'pop' }) +
      text('our arithmetic: $1.99B ÷ $42.72B × $5', { left: 1000, top: 470, size: 36, color: C.gray, in: Q('about 23 cents') + .5 }); },
    src: 'DG FY2025 10-K lease note (operating lease cost $1.99B, in COGS and SG&A); our arithmetic per $5' });

  add('The landlords collect more', { body: () => {
    const t = Q('The landlords collect more');
    return text('Per $5 basket', { left: 120, top: 150, size: 56, color: C.gray, in: t }) +
      el(`<div style="display:flex;align-items:flex-end;gap:120px">
        <div style="text-align:center"><div style="width:260px;height:${23 * 14}px;background:${Y};transform-origin:bottom;animation:growy .7s ease ${rel(Q('The landlords collect more'))}s both"></div><div style="font-size:40px;font-weight:800;color:${C.paper};margin-top:14px">Landlords 23¢</div></div>
        <div style="text-align:center"><div style="width:260px;height:${18 * 14}px;background:${C.lime};transform-origin:bottom;animation:growy .7s ease ${rel(Q('The landlords collect more') + .3)}s both"></div><div style="font-size:40px;font-weight:800;color:${C.paper};margin-top:14px">DG keeps 18¢</div></div></div>`, { left: 600, top: 300, in: t }) +
      text(`Landlords get ${hl('more', Y)}.`, { left: 120, top: 860, size: 80, in: Q('than Dollar General keeps') }); },
    src: 'DG FY2025 10-K lease note (operating lease cost $1.99B, in COGS and SG&A); our arithmetic per $5' });

  add("And then there's the register", { body: () => {
    const t = Q("And then there's the register");
    return text('…and then there’s the register.', { left: 120, top: 200, size: 90, in: t }) +
      receipt([['BREAD', '$2.00'], ['TOWELS', '$3.00'], ['TOTAL', '$5.00']], { left: 1300, top: 360, w: 440, in: t + .3 }) +
      tag('$5.00', { left: 160, top: 480, w: 380, item: 'WHAT THE SHELF SAID', in: t + .5, size: 100 }); } });

  add('On October 26th, the FTC', { body: () => {
    const t = Q('On October 26th');
    return doc({ left: 120, top: 120, w: 1100, in: t, issuer: 'U.S. District Court, Middle District of Tennessee', date: 'FILED 10/26/26', kind: 'COMPLAINT · CASE 3:26-cv-01693',
      title: 'Federal Trade Commission, et al. v. Dollar General Corporation',
      lines: ['Plaintiffs: the FTC and 20 states', 'Alleged: charged more at the register', 'than prices on shelves and in ads'], hlIdx: 1, hlAt: Q('They allege that') + .4 }) +
      text('20 states', { left: 1320, top: 200, size: 80, color: Y, in: Q('the FTC and 20 states filed') }) + text('+ the FTC', { left: 1320, top: 300, size: 60, in: Q('the FTC and 20 states filed') + .3 }); },
    src: CMP });

  add('These are allegations', { body: () => {
    const t = Q('These are allegations');
    return stamp('ALLEGATIONS', { left: 420, top: 300, in: t, size: 110, color: C.red }) +
      text('nothing has been proven in court', { left: 420, top: 600, size: 64, color: C.paper, in: Q('nothing has been proven') }); },
    src: CMP });

  add('The complaint says it logged', { body: () => {
    const t = Q('The complaint says it logged');
    return text('“Did not honor marked price” complaints', { left: 120, top: 160, size: 56, in: t }) +
      count({ left: 120, top: 250, from: 0, to: 29265, t: Q('at least 29,265'), dur: 1.6, size: 200, color: C.red }) +
      text('Jan 2023 – Mar 2026 · per the complaint', { left: 130, top: 480, size: 44, color: C.gray, in: Q('from 2023 to early 2026') }) +
      dots({ x: 120, y: 600, cols: 46, rows: 5, t: t + .3, size: 22, gap: 14, c: '#5A2A24' }); },
    src: CMP + ' ¶9, ¶54' });

  add('In one undercover purchase', { body: () => {
    const t = Q('In one undercover purchase');
    return usmap({ x: 1100, y: 120, scale: .6, in: t, states: ['Ohio'], stateAt: t, pins: [{ city: 'Cleveland', label: 'Cleveland', t: t + .3 }] }) +
      text('Undercover buy · Cleveland store', { left: 120, top: 150, size: 56, in: t }) +
      dots({ x: 120, y: 300, cols: 15, rows: 4, t: t + .3, size: 44, gap: 16, c: C.gray, hiTo: 13, hiC: C.red, hiAt: Q('13 of 58 items') }) +
      text(`${hl('13', C.red)} of 58 items rang up differently`, { left: 120, top: 560, size: 60, in: Q('13 of 58 items') }) +
      text('Net overcharge:', { left: 120, top: 700, size: 52, color: C.gray, in: Q('The net overcharge on that trip') }) +
      text('$3.25', { left: 560, top: 660, size: 140, color: C.red, w: 900, in: Q('was $3.25'), fx: 'pop' }); },
    src: CMP + ' ¶53 (Jan–Apr 2026 undercover purchases)' });

  add('In one customer complaint, eggs', { body: () => {
    const t = Q('In one customer complaint, eggs');
    return text('EGGS · one customer’s complaint', { left: 120, top: 160, size: 48, color: C.gray, in: t, css: 'letter-spacing:.06em' }) +
      tag('$5.10', { left: 200, top: 320, w: 420, item: 'SHELF TAG', in: Q('eggs tagged at $5.10') }) +
      text('→', { left: 760, top: 360, size: 160, color: C.gray, in: Q('rang up at $6.35') - .2 }) +
      receipt([['EGGS', '$6.35', C.red]], { left: 1000, top: 340, w: 460, in: Q('rang up at $6.35') }); },
    src: CMP + ' ¶55 (consumer complaint, Feb 2025)' });

  add("North Carolina's attorney general", { body: () => {
    const t = Q("North Carolina's attorney general");
    return quote('“Sometimes it’s a dime. Sometimes it’s a quarter.”', 'Jeff Jackson, North Carolina Attorney General · AP, Oct 27 2026', { left: 160, top: 250, in: t + .2, w: 1500, size: 76 }) +
      el(coin('10¢', '#B8B8AE', 150), { left: 300, top: 640, in: Q("Sometimes it's a dime"), fx: 'pop' }) +
      el(coin('25¢', '#D8D8CE', 190), { left: 560, top: 620, in: Q("Sometimes it's a quarter"), fx: 'pop' }); },
    src: 'AP via ABC11, Oct 27 2026' });

  add('Now remember the 18 cents', { body: () => {
    const t = Q('Now remember the 18 cents');
    return text('On a $5 basket', { left: 120, top: 160, size: 60, color: C.gray, in: t }) +
      el(`<div style="display:flex;align-items:flex-end;gap:140px">
        <div style="text-align:center"><div style="width:300px;height:${18 * 16}px;background:${C.lime};transform-origin:bottom;animation:growy .6s ease ${rel(t + .1)}s both"></div><div style="font-size:44px;font-weight:800;color:${C.paper};margin-top:14px">DG keeps 18¢</div></div>
        <div style="text-align:center"><div style="width:300px;height:${25 * 16}px;background:${C.red};transform-origin:bottom;animation:growy .6s ease ${rel(Q('One quarter on a $5 basket'))}s both"></div><div style="font-size:44px;font-weight:800;color:${C.paper};margin-top:14px">one 25¢ overcharge</div></div></div>`, { left: 300, top: 300, in: t }) +
      text('25¢ > 18¢', { left: 1300, top: 400, size: 130, color: Y, w: 900, in: Q('is more than the company keeps'), fx: 'pop' }); },
    src: 'Our arithmetic (illustration, not an allegation about any basket)' });

  add("To be clear, we're not saying", { body: () => {
    const t = Q("To be clear, we're not saying");
    return text('To be clear:', { left: 120, top: 150, size: 60, color: C.gray, in: t }) +
      text('the profit does NOT come from overcharges', { left: 120, top: 230, size: 72, in: t + .2, css: 'width:1600px' }) +
      quote('“Our goal is 100% accuracy between shelf and register prices in every store.”', 'Dollar General statement · FOX Business, Oct 29 2026', { left: 120, top: 470, in: Q('Dollar General says its goal'), w: 1500, size: 56, bar: C.lime }) +
      chip('“will defend this litigation vigorously”', { left: 120, top: 820, in: Q('it will fight the case'), size: 36 }); },
    src: 'Dollar General statement via FOX Business, Oct 29 2026' });

  add('But it has settled before', { body: () => {
    const t = Q('But it has settled before');
    return cardStack({ x: 120, y: 200, w: 520, h: 560, gap: 50, items: [
      { top: 'PENNSYLVANIA · DEC 2025', title: '$1.55 million', body: 'State said DG failed more than 40% of pricing inspections, 2019–2023. No admission of wrongdoing.', t: Q('In Pennsylvania last year'), stamp: 'SETTLED' },
      { top: 'OHIO · 2023', title: '$1 million', body: 'Butler County tests found error rates up to 88%. $750K to food banks. DG denied liability.', t: Q('In Ohio, it paid $1 million'), stamp: 'SETTLED' },
      { top: 'FTC COMPLAINT · ¶11', title: '7 settlements', body: 'With six state AGs or agencies, 2019–2026, over $6 million in penalties (as alleged).', t: Q('without admitting'), stamp: 'ALLEGED', stampColor: C.amber }] }) +
      text('It has settled before.', { left: 120, top: 100, size: 64, in: t }) +
      stamp('SETTLED', { left: 160, top: 800, in: t + .1, size: 60, color: C.red }); },
    src: 'Pennsylvania AG, Dec 9 2025; Ohio AG / Journal-News; FTC complaint ¶11' });

  add('So why would tags and registers drift', { body: () => {
    const t = Q('So why would tags');
    return tag('$3.95', { left: 200, top: 260, w: 360, item: 'SHELF', in: t }) + receipt([['ITEM', '$4.25', C.red]], { left: 1200, top: 280, w: 420, in: t + .2 }) +
      text('?', { left: 860, top: 220, size: 300, color: Y, in: t + .4, fx: 'pop' }) +
      text(`the gap we couldn’t measure: ${hl('the people', Y)}`, { left: 120, top: 760, size: 72, in: Q("the gap we couldn't measure") }); } });

  add('A typical store runs on a manager', { body: () => {
    const t = Q('A typical store runs on');
    const ppl = ['Manager', 'Assistant', 'Assistant', 'Associate', 'Associate', 'Associate'];
    return text('A typical store’s staff', { left: 120, top: 140, size: 60, in: t }) +
      ppl.map((p, i) => el(`<div style="text-align:center"><svg width="150" height="180" viewBox="0 0 150 180"><circle cx="75" cy="50" r="38" fill="${i ? C.gray : Y}"/><path d="M15 180 Q15 100 75 100 Q135 100 135 180Z" fill="${i ? C.gray : Y}"/></svg><div style="font-size:28px;font-weight:700;color:${C.paper}">${p}</div></div>`, { left: 140 + i * 280, top: 260, in: t + .15 * i, fx: 'pop' })).join('') +
      quote('stores “frequently too thinly staffed” to print and hang new price labels', 'FTC complaint ¶45 — allegation', { left: 140, top: 600, in: Q('too thinly staffed'), w: 1600, size: 54, bar: C.red }); },
    src: 'Dollar General 10-K, Item 1 (typical store staff); ' + CMP + ' ¶45' });

  add('In a business that keeps 18 cents, labor', { body: () =>
    text('Keep 18¢ per $5…', { left: 120, top: 260, size: 90, in: Q('In a business that keeps 18 cents') }) +
    el(coin('18¢', C.lime, 300), { left: 1440, top: 140, in: Q('In a business that keeps 18 cents'), fx: 'pop' }) +
    text(`…and labor is the easiest cost to ${hl('squeeze.', C.red)}`, { left: 120, top: 420, size: 80, in: Q('labor is the easiest cost'), css: 'width:1700px' }) +
    text('(our view)', { left: 120, top: 640, size: 40, color: C.gray, in: Q('labor is the easiest cost') + .6 }) });

  // ───────────── PAYOFF ─────────────
  add('So, one more time, your $5', { mark: false, body: chapter('05', 'So should you<br>shop there?') });

  add('About $3.47 for the products', { body: () => {
    const T = { goods: Q('About $3.47 for the products'), run: Q('About $1.28 to run'), int: Q('About 3 cents of interest'), tax: Q('about 5 cents of income tax'), kept: Q('And about 18 cents for Dollar General') };
    const lab = (k, s, c, x, y) => text(s, { left: x, top: y, size: 44, color: c, in: T[k] + .3 });
    return text('Your $5 at Dollar General (our estimate)', { left: 120, top: 150, size: 60, in: T.goods - .3 }) +
      fiveBar({ x: 160, y: 330, times: T }) +
      lab('goods', '$3.47 products, warehouses, trucks', C.paper, 200, 520) +
      lab('run', '$1.28 running stores + company', Y, 200, 600) +
      text('incl. ≈23¢ to landlords', { left: 200, top: 680, size: 40, color: C.gray, in: Q('with the landlords taking') }) +
      lab('int', '3¢ interest', C.blue, 1180, 520) + lab('tax', '5¢ income tax', '#E07A6E', 1180, 600) +
      text('18¢', { left: 1500, top: 720, size: 200, color: C.lime, w: 900, in: T.kept + .3, fx: 'pop' }); },
    src: RES + '; lease note; our arithmetic' });

  add('Is it still worth shopping there', { body: () =>
    text('Still worth shopping there?', { left: 120, top: 160, size: 90, in: Q('Is it still worth shopping') }) +
    text('Often the closest store by miles', { left: 120, top: 320, size: 60, color: C.lime, in: Q("it's the closest store by miles") }) +
    text('Small packs, hard-to-beat prices nearby', { left: 120, top: 410, size: 60, color: C.lime, in: Q('the prices on small packs') }) +
    el(store(520), { left: 1240, top: 560, in: Q('Is it still worth shopping') + .3, fx: 'up' }) });

  add('But in a business this thin', { body: () =>
    text('In a business this thin…', { left: 120, top: 200, size: 80, in: Q('But in a business this thin') }) +
    text('a few cents at the register', { left: 120, top: 330, size: 70, color: Y, in: Q('a few cents at the register') }) +
    chip('good year', { left: 120, top: 500, in: Q('a good year'), color: C.lime, size: 50 }) + chip('bad year', { left: 520, top: 500, in: Q('and a bad one'), color: C.red, size: 50 }) +
    stamp('CHECK', { left: 1300, top: 640, in: Q('Which is exactly why you should check'), size: 110, color: Y }) });

  add('And for Dollar General, your trust', { body: () =>
    text('Trust at the register', { left: 120, top: 260, size: 100, color: Y, in: Q('And for Dollar General, your trust') }) +
    text('is the whole model.', { left: 120, top: 390, size: 100, in: Q('is the whole model') }) +
    text(`It only works if you come ${hl('back.', C.lime)}`, { left: 120, top: 600, size: 80, in: Q('It only works if you come back') }) });

  add("So here's the one thing to do", { body: () => {
    const t = Q("So here's the one thing");
    return text('The one thing to do', { left: 120, top: 120, size: 70, color: Y, in: t }) +
      el(`<svg width="300" height="300" viewBox="0 0 300 300"><circle cx="130" cy="130" r="95" fill="none" stroke="${Y}" stroke-width="22"/><path d="M200 200 L280 280" stroke="${Y}" stroke-width="30" stroke-linecap="round"/></svg>`, { left: 1480, top: 140, in: t, fx: 'pop' }) +
      tag('$3.95', { left: 160, top: 280, w: 380, item: '1 · SHELF TAG', in: Q('Look at the shelf tag') }) +
      receipt([['ITEM', '$3.95', '#2F7A12'], ['', ''], ['TOTAL', '$5.00']], { left: 700, top: 260, w: 440, in: Q('then look at the receipt') }) +
      text('2 · before you leave', { left: 700, top: 200, size: 40, color: C.gray, in: Q('then look at the receipt') + .2 }) +
      chip('3 · No match? Say so at the counter.', { left: 160, top: 720, in: Q("If they don't match"), size: 44, color: Y }) +
      text('Ohio settlement: cashiers honor the lower shelf price', { left: 160, top: 860, size: 40, color: C.gray, in: Q('In Ohio, a court-approved') }); },
    src: 'Ohio Butler County settlement order (2023), via Journal-News' });

  add('Because on a $5 basket, the most important', { body: () => {
    const t = Q('Because on a $5 basket');
    return el(`<div style="font-size:84px;font-weight:800;color:${C.gray};position:relative;display:inline-block">the number on the sign<div style="position:absolute;left:0;top:48%;height:10px;background:${C.red};width:0;animation:strike .4s ease ${rel(Q("It's on your receipt") - .3)}s both"></div></div>`, { left: 120, top: 300, in: Q("isn't on the sign") - .2 }) +
      text(`It's on your ${hl('receipt.', Y)}`, { left: 120, top: 470, size: 130, in: Q("It's on your receipt") }) +
      text('On a $5 basket…', { left: 120, top: 160, size: 60, color: C.gray, in: t }) +
      el(bill5(360), { left: 1440, top: 140, in: t, fx: 'pop', dur: .4 }) +
      receipt([['BREAD', '$2.00'], ['TOWELS', '$3.00'], ['TOTAL', '$5.00']], { left: 1360, top: 520, w: 460, in: Q("It's on your receipt") - .1 }); } });

  add('Next time on Money Encode', { body: () => {
    const t = Q('Next time on Money Encode');
    const unit = (x, c) => `<div class="a" style="left:${x}px;top:0;width:260px;height:300px;background:${c};border:6px solid #44443A">${Array.from({ length: 9 }, (_, i) => `<div style="height:6px;background:#00000033;margin-top:${i ? 24 : 26}px"></div>`).join('')}</div>`;
    return el(`<div style="position:relative;width:900px;height:320px">${unit(0, '#3A6FB0')}${unit(300, '#D04A3A')}${unit(600, '#3A6FB0')}</div>`, { left: 900, top: 600, in: t, fx: 'up', dur: .5 }) +
      text('NEXT ON MONEY ENCODE', { left: 120, top: 200, size: 44, color: Y, in: t, css: 'letter-spacing:.14em' }) +
      text(`A ${hl('$150')} storage unit:<br>how much does the owner keep?`, { left: 120, top: 280, size: 96, in: t + .3 }); } });

  return S;
}
