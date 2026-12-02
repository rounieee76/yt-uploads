// Scene list for "Why Gas Stations Barely Make Money on Your $3.50 Gallon"
// Palette: night forecourt — near-black blue, sodium-amber price LEDs; lime for money kept, red for taxes/losses.
import { C, el, text, kicker, count, doc, person, usmap, bars, cardStack, stamp, line, hl } from './lib.mjs';

export default function scenes(Q, E) {
  const S = [];
  const add = (cue, o) => S.push({ cue, bg: NIGHT, ...o });
  const A = C.amber, NIGHT = '#090D12', PANEL = '#131A22', STEEL = '#26303B';
  const rel = (t) => Math.max(0, t - Q._s).toFixed(2);
  const chip = (s, o) => el(`<div style="display:inline-block;padding:20px 32px;border-radius:999px;background:${o.bg || PANEL};border:3px solid ${o.bd || C.dim};font-size:${o.size || 40}px;font-weight:800;color:${o.color || C.paper}">${s}</div>`, { fx: 'pop', dur: .45, ...o });
  const chapter = (n, title, sub) => () =>
    el(`<div style="width:1920px;height:1080px;background:${A}"></div>`, { left: 0, top: 0, in: Q._s, fx: 'wipe', dur: .5 }) +
    text(n, { left: 140, top: 330, size: 54, color: C.ink, w: 900, in: Q._s + .15, css: 'letter-spacing:.14em' }) +
    text(title, { left: 140, top: 420, size: 132, color: C.ink, w: 900, in: Q._s + .3 }) +
    (sub ? text(sub, { left: 144, top: 760, size: 44, color: STEEL, w: 700, in: Q._s + .6 }) : '');
  const box = (html, o) => el(`<div style="width:${o.w}px;${o.h ? `height:${o.h}px;` : ''}background:${o.bg || PANEL};border-radius:14px;padding:${o.pad || 36}px;border:3px solid ${o.bd || '#24303B'}">${html}</div>`, { fx: 'up', ...o });
  const quote = (q, who, o) => el(`<div style="width:${o.w || 1400}px;border-left:14px solid ${o.bar || A};padding:20px 0 20px 50px">
    <div style="font-size:${o.size || 66}px;font-weight:800;color:${C.paper};line-height:1.15">${q}</div>
    <div style="font-size:32px;font-weight:700;color:${C.gray};margin-top:26px">${who}</div></div>`, { fx: 'left', ...o });

  // ── drawings ──
  // gas pump with LED display; numbers drawn by count() overlays placed by the caller
  const pump = (w = 520, glow = A) => `<svg width="${w}" height="${w * 1.7}" viewBox="0 0 520 884">
    <rect x="60" y="40" width="340" height="800" rx="26" fill="#1C2530"/><rect x="60" y="40" width="340" height="70" rx="26" fill="${glow}"/>
    <rect x="95" y="150" width="270" height="300" rx="10" fill="#05080A" stroke="#2E3A46" stroke-width="4"/>
    <text x="115" y="178" font-family="M" font-weight="700" font-size="22" fill="${C.gray}">TOTAL</text>
    <text x="115" y="268" font-family="M" font-weight="700" font-size="22" fill="${C.gray}">GALLONS</text>
    <text x="115" y="358" font-family="M" font-weight="700" font-size="22" fill="${C.gray}">PRICE / GAL</text>
    <rect x="120" y="500" width="220" height="60" rx="8" fill="#2B3642"/><rect x="140" y="520" width="180" height="20" rx="4" fill="#0B0F12"/>
    <rect x="95" y="610" width="270" height="170" rx="12" fill="#232D38"/>
    <text x="230" y="710" text-anchor="middle" font-family="M" font-weight="900" font-size="54" fill="${glow}">87</text>
    <path d="M400 300 Q470 300 470 380 L470 620 Q470 660 440 660" fill="none" stroke="#11161B" stroke-width="22" stroke-linecap="round"/>
    <rect x="400" y="250" width="60" height="120" rx="10" fill="#2B3642"/><rect x="0" y="840" width="520" height="44" fill="#1A222B"/></svg>`;
  const card = (w = 360, c = C.blue) => `<svg width="${w}" height="${w * .63}" viewBox="0 0 360 227"><rect width="360" height="227" rx="22" fill="${c}"/><rect x="0" y="44" width="360" height="40" fill="#0B0F12" opacity=".55"/>
    <rect x="30" y="112" width="58" height="44" rx="8" fill="${A}"/><rect x="30" y="180" width="200" height="16" rx="8" fill="${C.paper}" opacity=".7"/></svg>`;
  const store = (w = 520, sign = 'PIZZA · COFFEE · FUEL') => `<svg width="${w}" height="${w * .62}" viewBox="0 0 520 322">
    <rect x="20" y="90" width="480" height="220" fill="#1F2A35"/><rect x="0" y="60" width="520" height="40" fill="${A}"/>
    <text x="260" y="88" text-anchor="middle" font-family="M" font-weight="900" font-size="26" fill="${C.ink}">${sign}</text>
    <rect x="50" y="140" width="170" height="120" fill="#F7D774" opacity=".85"/><rect x="300" y="140" width="170" height="120" fill="#F7D774" opacity=".85"/>
    <rect x="230" y="160" width="60" height="150" fill="#0B1015"/><rect x="0" y="310" width="520" height="12" fill="#2A3642"/></svg>`;
  const pizza = (w = 360) => `<svg width="${w}" height="${w}" viewBox="0 0 360 360"><path d="M180 30 L330 320 Q180 360 30 320 Z" fill="#F3C25A"/>
    <path d="M30 320 Q180 360 330 320 L318 296 Q180 332 42 296 Z" fill="#C9852F"/>
    <circle cx="180" cy="140" r="22" fill="${C.red}"/><circle cx="140" cy="230" r="24" fill="${C.red}"/><circle cx="225" cy="250" r="22" fill="${C.red}"/><circle cx="190" cy="295" r="16" fill="${C.red}"/></svg>`;
  const town = (o) => { // row of small-town buildings popping in
    const { x = 120, y = 560, n = 9, t, hi = -1 } = o; let h = '';
    for (let i = 0; i < n; i++) { const bh = 120 + (i * 53 % 90);
      h += `<div class="a" style="left:${i * 190}px;top:${220 - bh}px;width:150px;height:${bh}px;background:${i === hi ? A : STEEL};border-radius:6px 6px 0 0;animation:pop .35s ease ${rel(t + i * .12)}s both"></div>`; }
    return el(h + `<div class="a" style="left:-40px;top:220px;width:${n * 190 + 40}px;height:10px;background:#2E3A46"></div>`, { left: x, top: y });
  };
  // the $3.50 gallon as one horizontal bar; slices appear at their own times
  const SL = [
    { k: 'oil', v: 2.56, c: '#6E7A86', lb: 'Oil · refinery · pipeline · truck', amt: '$2.56' },
    { k: 'tax', v: .517, c: C.red, lb: 'Taxes', amt: '52¢' },
    { k: 'card', v: .056, c: C.blue, lb: 'Card fees', amt: '6¢' },
    { k: 'ops', v: .278, c: A, lb: 'Running the station', amt: '28¢' },
    { k: 'itax', v: .022, c: '#B0453A', lb: 'Income tax', amt: '2¢' },
    { k: 'kept', v: .070, c: C.lime, lb: 'Kept', amt: '7¢' }];
  const TOT = SL.reduce((a, s) => a + s.v, 0);
  const gallonBar = (o) => { // o.times: {k: t}; slices without time are hidden; o.labels: show labels under the big ones
    const { x = 160, y = 470, w = 1600, h = 150, times = {}, dimOthers } = o; let h2 = '', cx = 0;
    for (const s of SL) { const sw = w * s.v / TOT, t = times[s.k];
      if (t !== undefined) h2 += `<div class="a" style="left:${cx}px;top:0;width:${sw + .5}px;height:${h}px;background:${s.c};opacity:${dimOthers && dimOthers !== s.k ? .3 : 1};transform-origin:left;animation:grow .6s cubic-bezier(.2,.8,.2,1) ${rel(t)}s both"></div>`;
      cx += sw; }
    const frame = `<div class="a" style="left:-6px;top:-6px;width:${w + 12}px;height:${h + 12}px;border:4px solid #3A4754;border-radius:8px"></div>`;
    return el(frame + h2, { left: x, top: y });
  };
  const sliceX = (k, x = 160, w = 1600) => { let cx = 0; for (const s of SL) { const sw = w * s.v / TOT; if (s.k === k) return x + cx + sw / 2; cx += sw; } };

  // ───────────── COLD OPEN ─────────────
  add(0, { body: () =>
    el(pump(470), { left: 1240, top: 120, in: 0, fx: 'fade', dur: .4 }) +
    count({ left: 1345, top: 459, from: 2.99, to: 3.50, dec: 2, pre: '$', t: .2, dur: 1.2, size: 48, color: A }) +
    text('THIS WEEK · US AVERAGE, REGULAR', { left: 120, top: 200, size: 34, color: C.gray, in: .1, css: 'letter-spacing:.12em' }) +
    text('$3.50', { left: 112, top: 260, size: 260, color: A, w: 900, in: Q('costs about $3.50'), fx: 'pop' }) +
    text('a gallon', { left: 130, top: 540, size: 64, in: Q('costs about $3.50') + .4 }),
    src: 'EIA Gasoline and Diesel Fuel Update, week of Nov 30 2026 ($3.505)' });

  add('You fill up 12 gallons', { body: () => {
    const t = Q('You fill up 12 gallons');
    return el(pump(470), { left: 1240, top: 120, in: t, fx: 'fade', dur: .3 }) +
      count({ left: 1345, top: 295, from: 0, to: 42, dec: 2, pre: '$', t: t + .1, dur: 2.2, size: 48, color: A }) +
      count({ left: 1345, top: 377, from: 0, to: 12, dec: 3, t: t + .1, dur: 2.2, size: 48, color: A }) +
      text('$3.50', { left: 1345, top: 459, size: 48, color: A, in: t }) +
      text('12 gallons', { left: 120, top: 260, size: 120, in: t + .2 }) +
      text(`${hl('$42', A)} leaves your card`, { left: 120, top: 420, size: 96, in: Q('$42 leaves your card') }) +
      el(card(300), { left: 130, top: 600, in: Q('$42 leaves your card') + .2, fx: 'left' }); } });

  add('And out of every $3.50 gallon', { body: () => {
    const t = Q('And out of every $3.50 gallon'), k = Q('keeps about 7 cents');
    return text('Out of every $3.50 gallon…', { left: 120, top: 170, size: 84, in: t }) +
      text('the station keeps about', { left: 120, top: 330, size: 64, color: C.gray, in: Q('the station you just bought') }) +
      text('7¢', { left: 110, top: 400, size: 380, color: C.lime, w: 900, in: k, fx: 'pop' }) +
      gallonBar({ x: 760, y: 560, w: 1000, h: 120, times: { oil: t + .2, tax: t + .2, card: t + .2, ops: t + .2, itax: t + .2, kept: k }, dimOthers: 'kept' }) +
      text('our estimate ↓', { left: 1440, top: 470, size: 34, color: C.lime, in: Q("That's our estimate") }) +
      text('from one big chain’s own filings · math shown later', { left: 760, top: 730, size: 34, color: C.gray, in: Q('built from one big chain') }); },
    src: 'Our estimate from Casey’s FY2026 results (12 months to Apr 30 2026)' });

  add('Picture the pump at night', { body: () => {
    const t = Q('Picture the pump at night'), s = Q('The numbers spin');
    return el(`<div style="width:1920px;height:220px;background:${A};opacity:.92"></div>`, { left: 0, top: 0, in: t, fx: 'down' }) +
      el(pump(430), { left: 300, top: 250, in: t + .1, fx: 'up' }) + el(pump(430), { left: 1150, top: 250, in: t + .25, fx: 'up' }) +
      count({ left: 395, top: 405, from: 0, to: 40.25, dec: 2, pre: '$', t: s, dur: 3.2, size: 44, color: A }) +
      count({ left: 1245, top: 405, from: 0, to: 33.60, dec: 2, pre: '$', t: s + .3, dur: 3, size: 44, color: A }) +
      text('past $30… then $40', { left: 120, top: 60, size: 96, color: C.ink, w: 900, in: Q('the total climbs past') }); } });

  add('It feels like the station is the one', { body: () =>
    text('It feels like the station', { left: 120, top: 260, size: 96, in: Q('It feels like the station') }) +
    text('is getting rich.', { left: 120, top: 380, size: 96, color: A, in: Q('is the one getting rich') }) +
    stamp("IT ISN'T", { left: 1100, top: 640, in: Q("It isn't."), size: 90 }) });

  add('The gas is the ad', { body: () =>
    el(pump(330), { left: 220, top: 280, in: Q('The gas is the ad'), fx: 'left' }) +
    text(`The gas is the ${hl('ad.', A)}`, { left: 640, top: 360, size: 84, in: Q('The gas is the ad') }) +
    el(store(520), { left: 1240, top: 620, in: Q('The store is the business'), fx: 'up' }) +
    text(`The store is the ${hl('business.')}`, { left: 640, top: 500, size: 84, in: Q('The store is the business') }) });

  add('So today we\'re following one', { body: () => {
    const t = Q("So today we're following");
    return text('TODAY', { left: 120, top: 140, size: 36, color: A, in: t, css: 'letter-spacing:.14em' }) +
      text('Follow one $3.50 gallon, cent by cent', { left: 120, top: 200, size: 76, in: t + .1 }) +
      ['Who takes the biggest cut', 'Who gets paid for your card', 'Why a gas station sells pizza'].map((s, i) =>
        text(`${i + 1}. ${s}`, { left: 140, top: 380 + i * 120, size: 60, color: i === 2 ? A : C.paper, in: Q(['who takes the biggest cut', 'who gets paid just because', 'why a gas station chain'][i]) })).join('') +
      el(pizza(220), { left: 1560, top: 600, in: Q('biggest pizza sellers'), fx: 'pop' }); } });

  add('And at the end, the one number', { body: () =>
    text('And at the end…', { left: 120, top: 280, size: 80, color: C.gray, in: Q('And at the end, the one number') }) +
    text(`the one number that decides`, { left: 120, top: 400, size: 96, in: Q('the one number that decides') }) +
    text(`whether the station ${hl('wins', C.lime)} or ${hl('loses', C.red)} on you`, { left: 120, top: 520, size: 80, in: Q('wins or loses on you') }) +
    text('?', { left: 1600, top: 220, size: 360, color: A, w: 900, in: Q('wins or loses on you') + .3, fx: 'pop' }) });

  // ───────────── CASEY'S ─────────────
  add("It's 1968, in Boone, Iowa", { mark: false, body: chapter('01', 'A gas station<br>that sells pizza') });

  add('A man named Don Lamberti', { body: () => {
    const t = Q('A man named Don Lamberti');
    return text('1968', { left: 120, top: 110, size: 90, color: A, in: t - .4, fx: 'left' }) +
      usmap({ x: 640, y: 160, scale: .95, in: t - .4, states: [{ s: 'Iowa', t: t }], pins: [{ city: 'Boone', label: 'Boone, Iowa', t: t + .3 }, { city: 'Des Moines', label: 'Des Moines', t: Q('in Des Moines'), dy: 48 }] }) +
      person({ name: 'Don Lamberti', role: 'buys a Square Deal Oil Co. station', initials: 'DL', size: 180, color: A, left: 120, top: 760, in: t + .2 }) +
      text('9 years running a station turned convenience store', { left: 120, top: 260, size: 36, color: C.gray, in: Q("He's done this before"), css: 'width:520px' }); },
    src: 'Casey’s 50th-anniversary release (2018); Wikipedia, “Casey’s”' });

  add('He names the new one after', { body: () =>
    text('named after his friend and', { left: 120, top: 230, size: 60, color: C.gray, in: Q('He names the new one') }) +
    text('gasoline supplier, K.C. Fish', { left: 120, top: 310, size: 76, in: Q('his friend and gasoline supplier') }) +
    text('K.C. → “Casey”', { left: 120, top: 470, size: 110, color: A, in: Q('K.C. Fish') + .5 }) +
    el(`<div style="padding:26px 60px;background:${C.red};border-radius:12px;font-size:150px;font-weight:900;color:${C.paper};letter-spacing:.02em">CASEY’S</div>`, { left: 120, top: 680, in: Q("Casey's.") , fx: 'pop' }),
    src: 'Wikipedia, “Casey’s” (company history)' });

  add('Then he makes an unusual choice', { body: () =>
    text('An unusual choice', { left: 120, top: 140, size: 84, in: Q('Then he makes an unusual choice') }) +
    text(`not big cities →`, { left: 120, top: 290, size: 60, color: C.gray, in: Q('Instead of chasing big cities') }) +
    town({ x: 160, y: 420, n: 9, t: Q('goes from small town to small town') }) +
    text('“…from small town to small town, building Casey’s.”', { left: 120, top: 790, size: 46, color: C.paper, in: Q('One of its executives') }) +
    text('— Tom Brennan, Casey’s chief merchandising officer, to Fortune (2026)', { left: 120, top: 860, size: 28, color: C.gray, in: Q('One of its executives') + .3 }),
    src: 'Fortune, Aug 29 2026' });

  add('Today, about two thirds of its stores', { body: () =>
    count({ left: 120, top: 220, from: 0, to: 2, suf: ' in 3', t: Q('Today, about two thirds'), size: 220, color: A }) +
    text('Casey’s stores are in places with', { left: 130, top: 500, size: 56, color: C.gray, in: Q('are in places with') }) +
    text(`${hl('20,000', A)} people or fewer`, { left: 120, top: 580, size: 100, in: Q('20,000 people or fewer') }) +
    el(Array.from({ length: 3 }, (_, i) => `<div class="a" style="left:${i * 170}px;top:0;width:140px;height:140px;border-radius:50%;background:${i < 2 ? A : STEEL}"></div>`).join(''), { left: 1300, top: 260, in: Q('Today, about two thirds'), fx: 'pop' }),
    src: 'Casey’s, “Celebrate 40 years of Casey’s pizza” (2026)' });

  add('And in 1984, Casey', { body: () => {
    const t = Q('And in 1984');
    return text('1984', { left: 120, top: 140, size: 150, color: A, w: 900, in: t }) +
      el(pizza(420), { left: 1280, top: 240, in: Q("starts selling pizza"), fx: 'pop' }) +
      text(`Casey’s starts selling ${hl('pizza', A)}`, { left: 120, top: 340, size: 84, in: Q('starts selling pizza') }) +
      text('1985: made from scratch, in the store', { left: 120, top: 520, size: 60, color: C.paper, in: Q('A year later') }); },
    src: 'Casey’s company blog (2026); Fortune, Aug 29 2026' });

  add('In a lot of those towns', { body: () =>
    town({ x: 160, y: 260, n: 9, t: Q('In a lot of those towns'), hi: 4 }) +
    el(pizza(130), { left: 935, top: 300, in: Q('In a lot of those towns') + .9, fx: 'pop' }) +
    text('no national pizza chain down the road', { left: 120, top: 600, size: 64, color: C.gray, in: Q("there's no Domino") }) +
    text(`~${hl('half', A)} of Casey’s stores: no national pizza competitor nearby`, { left: 120, top: 720, size: 54, in: Q("Casey's says about half"), css: 'width:1600px' }) +
    text('— company, to Fortune (2026)', { left: 120, top: 860, size: 30, color: C.gray, in: Q("Casey's says about half") + .3 }),
    src: 'Fortune, Aug 29 2026' });

  add('Now jump to April 2026', { body: () => {
    const t = Q('Now jump to April 2026');
    return text('APRIL 2026 · FISCAL YEAR', { left: 120, top: 130, size: 40, color: A, in: t, css: 'letter-spacing:.12em' }) +
      [['2,944', 'stores', 'Casey\'s has 2,944 stores', C.paper], ['$17.6B', 'revenue', '$17.6 billion in yearly revenue', C.paper], ['$714M', 'profit', '$714 million in profit', C.lime]].map(([n, l, q, c], i) =>
        box(`<div class="t" style="font-size:96px;color:${c}">${n}</div><div style="font-size:36px;font-weight:700;color:${C.gray};margin-top:10px">${l}</div>`, { left: 120 + i * 570, top: 280, w: 520, in: Q(q) })).join('') +
      text('#3 convenience store chain in the US', { left: 120, top: 640, size: 60, in: Q('third-largest convenience store chain') }); },
    src: 'Casey’s FY2026 results (Jun 9 2026); Wikipedia, “Casey’s”' });

  add("And by Bank of America's count", { body: () =>
    text('Bank of America Research, measured by prepared food & fountain drink sales:', { left: 120, top: 150, size: 40, color: C.gray, in: Q("And by Bank of America") , css: 'width:1500px' }) +
    text('#5', { left: 110, top: 280, size: 360, color: A, w: 900, in: Q('fifth-largest pizza chain in the United States'), fx: 'pop' }) +
    text('pizza chain in America', { left: 650, top: 420, size: 84, in: Q('fifth-largest pizza chain in the United States') + .2 }) +
    el(pizza(260), { left: 1500, top: 620, in: Q('A gas station company'), fx: 'pop' }) +
    text(`A gas station company. ${hl('Fifth in pizza.', A)}`, { left: 120, top: 760, size: 72, in: Q('A gas station company') }),
    src: 'Fortune, Aug 29 2026 (BofA Research, confirmed by Casey’s)' });

  // ───────────── PARADOX ─────────────
  add("Here's the strange part", { mark: false, body: chapter('02', 'The number they<br>really watch') });

  add('Across the whole industry, fuel is 65%', { body: () =>
    text('US convenience stores, 2025', { left: 120, top: 110, size: 46, color: C.gray, in: Q('Across the whole industry, fuel is') }) +
    bars({ x: 380, y: 260, h: 480, bw: 300, gap: 420, max: 70, items: [
      { label: 'Fuel: share of SALES', value: 65, show: '65%', t: Q('fuel is 65%'), color: '#6E7A86' },
      { label: 'Fuel: share of GROSS PROFIT', value: 38.8, show: '38.8%', t: Q('But it brings in only'), color: A }] }),
    src: 'NACS, “U.S. Convenience In-Store Sales Top $340 Billion” (Apr 15 2026)' });

  add('The other 61% comes from inside', { body: () =>
    text(`${hl('61%', C.lime)} of gross profit comes from inside`, { left: 120, top: 150, size: 76, in: Q('The other 61%') }) +
    ['coffee', 'energy drinks', 'cigarettes', 'hot food'].map((s, i) => chip(s, { left: 120 + i * 420, top: 360, in: Q(['the coffee', 'the energy drinks', 'the cigarettes', 'the hot food'][i]), bd: A })).join('') +
    el(store(560), { left: 1260, top: 560, in: Q('The other 61%') + .3, fx: 'up' }),
    src: 'NACS, Apr 15 2026 (100% − 38.8%)' });

  add('And the biggest piece of that is food', { body: () =>
    text('Foodservice, 2025', { left: 120, top: 130, size: 46, color: C.gray, in: Q('And the biggest piece of that is food') }) +
    bars({ x: 380, y: 260, h: 460, bw: 300, gap: 420, max: 45, items: [
      { label: 'share of in-store SALES', value: 28.5, show: '28.5%', t: Q('foodservice is 28.5%'), color: '#6E7A86' },
      { label: 'share of in-store GROSS PROFIT', value: 38.9, show: '38.9%', t: Q('but 38.9% of in-store'), color: A }] }) +
    el(pizza(200), { left: 1580, top: 700, in: Q('The hot case by the register'), fx: 'pop' }),
    src: 'NACS, Apr 15 2026' });

  add('So the number a gas station really cares', { body: () =>
    text('What a gas station really watches:', { left: 120, top: 200, size: 60, color: C.gray, in: Q('So the number a gas station') }) +
    el(`<div style="font-size:84px;font-weight:800;color:${C.gray};position:relative;display:inline-block">gallons you pump<div style="position:absolute;left:0;top:48%;height:10px;background:${C.red};width:0;animation:strike .4s ease ${rel(Q("isn't how many gallons") + 1.2)}s both"></div></div>`, { left: 120, top: 330, in: Q("isn't how many gallons") }) +
    text(`whether you ${hl('walk through the door', A)}`, { left: 120, top: 500, size: 96, in: Q("It's whether you walk through") }) +
    el(`<div style="width:220px;height:360px;background:#F7D774;border:14px solid ${STEEL};border-radius:6px"></div>`, { left: 1580, top: 650, in: Q("It's whether you walk through") + .3, fx: 'up' }) });

  add('We tried to find out how many', { body: () =>
    text('How many people who buy gas also go inside?', { left: 120, top: 200, size: 72, in: Q('We tried to find out'), css: 'width:1600px' }) +
    stamp('NOT PUBLISHED', { left: 220, top: 520, in: Q("Casey's doesn't publish that number"), color: C.red, size: 76 }) +
    text('Casey’s · NACS (the industry trade group)', { left: 160, top: 760, size: 44, color: C.gray, in: Q('and neither does NACS') }),
    src: 'Casey’s FY2026 results; NACS Apr 15 2026 release — no such figure' });

  add('What NACS does publish is this', { body: () =>
    text('Average US convenience store, 2025', { left: 120, top: 140, size: 50, color: C.gray, in: Q('What NACS does publish') }) +
    count({ left: 120, top: 250, from: 0, to: 45160, t: Q('rang up about 45,000'), size: 240, color: C.paper, dur: 1.6 }) +
    text('transactions a month', { left: 130, top: 520, size: 64, in: Q('transactions a month') }) +
    text('▼ 2.7%', { left: 120, top: 650, size: 140, color: C.red, w: 900, in: Q('And that number fell'), fx: 'pop' }) +
    text('Fewer people are coming in.', { left: 760, top: 700, size: 60, color: C.gray, in: Q('Fewer people are coming in') }) +
    text('keep this in mind →', { left: 1350, top: 160, size: 40, color: A, in: Q('Keep that in mind') }),
    src: 'NACS, Apr 15 2026 (45,160 per store per month, −2.7%)' });

  // ───────────── FOLLOW ONE GALLON ─────────────
  add("Now let's follow the money", { mark: false, body: chapter('03', 'Follow one<br>$3.50 gallon') });

  add('This is a rough model', { body: () => {
    const t = Q('This is a rough model');
    return stamp('ROUGH MODEL', { left: 1180, top: 140, in: t, color: A, size: 60 }) +
      text('treat every slice as an estimate', { left: 120, top: 200, size: 56, color: C.gray, in: Q('treat every slice') }) +
      box(`<div class="t" style="font-size:120px;color:${A}">$3.50</div><div style="font-size:34px;font-weight:700;color:${C.gray};margin-top:8px">US average, week of Nov 30 2026 (EIA)</div>`, { left: 120, top: 400, w: 760, in: Q("this week's national average") }) +
      box(`<div class="t" style="font-size:72px;color:${C.paper}">Casey’s</div><div style="font-size:34px;font-weight:700;color:${C.gray};margin-top:8px">full year to April 30 2026</div>`, { left: 960, top: 400, w: 760, in: Q("and Casey's numbers for its last") }); },
    src: 'EIA weekly retail price; Casey’s FY2026 results' });

  add('The first and biggest slice', { body: () => {
    const t = Q('The first and biggest slice'), g = Q('Together, about 2 dollars and 56');
    return text('$3.50', { left: 120, top: 300, size: 70, color: A, in: t }) +
      gallonBar({ x: 160, y: 420, times: { oil: g } }) +
      ['crude oil', 'refinery', 'pipeline', 'tanker truck'].map((s, i) => chip(s, { left: 160 + i * 360, top: 650, in: Q(['The crude oil', 'the refinery', 'the pipeline', 'and the tanker truck'][i]), size: 36 })).join('') +
      text('before the gas reaches the station', { left: 420, top: 300, size: 52, color: C.gray, in: t + .4 }) +
      text('≈ $2.56', { left: 160, top: 790, size: 120, color: C.paper, w: 900, in: g, fx: 'pop' }); },
    src: 'Our estimate: $3.50 − 51.7¢ taxes − 42.6¢ Casey’s margin; EIA Sept 2026 breakdown (crude 52%)' });

  add("In September, the government's own breakdown", { body: () => {
    const t = Q("In September, the government's own breakdown");
    return text('What we paid for in a gallon of regular, September 2026 ($4.36)', { left: 120, top: 130, size: 44, color: C.gray, in: t, css: 'width:1680px' }) +
      bars({ x: 200, y: 300, h: 440, bw: 240, gap: 160, max: 55, items: [
        { label: 'Crude oil', value: 52, show: '52%', t: t + .3, color: A },
        { label: 'Refining', value: 25, show: '25%', t: t + .6, color: '#6E7A86' },
        { label: 'Distribution & marketing', value: 11, show: '11%', t: t + .9, color: '#6E7A86' },
        { label: 'Taxes', value: 12, show: '12%', t: t + 1.2, color: C.red }] }) +
      text(`crude alone ≈ ${hl('half', A)}`, { left: 1300, top: 900, size: 52, in: Q('put crude oil alone') }); },
    src: 'EIA Gasoline and Diesel Fuel Update, Sept 2026 breakdown' });

  add('Slice two is taxes', { body: () => {
    const t = Q('Slice two is taxes');
    return gallonBar({ x: 160, y: 420, times: { oil: t, tax: Q('Federal and state together') } }) +
      text('Slice 2: taxes', { left: 120, top: 120, size: 76, color: C.red, in: t }) +
      text(`Federal ${hl('18.4¢', C.red)} · unchanged since 1993`, { left: 120, top: 230, size: 52, in: Q('The federal government takes') }) +
      text(`Average state ${hl('33.3¢', C.red)}`, { left: 120, top: 310, size: 52, in: Q('The average state adds') }) +
      text('≈ 52¢', { left: sliceX('tax') - 90, top: 640, size: 120, color: C.red, w: 900, in: Q('The average state adds') + 1.2, fx: 'pop' }); },
    src: 'EIA, Today in Energy, Feb 12 2026 (state avg 33.3¢, Jan 1 2026); EIA FAQ (federal 18.4¢)' });

  add("In California it's almost 71 cents", { body: () => {
    const t = Q("In California it's almost 71 cents");
    return text('State gasoline tax, Jan 1 2026', { left: 120, top: 110, size: 46, color: C.gray, in: t }) +
      usmap({ x: 760, y: 170, scale: .9, in: t, states: [{ s: 'California', t: t + .2 }, { s: 'Alaska', t: Q("in Alaska it's 9") }] }) +
      text(`California ${hl('70.9¢', C.red)}`, { left: 120, top: 300, size: 64, in: t + .3 }) +
      text(`Alaska ${hl('9.0¢', C.lime)}`, { left: 120, top: 400, size: 64, in: Q("in Alaska it's 9") }) +
      text('why your price ≠ the average', { left: 120, top: 520, size: 44, color: C.gray, in: Q('which is a big part') }) +
      text(`Federal + state ≈ ${hl('52¢', C.red)}`, { left: 120, top: 860, size: 80, in: Q('Federal and state together'), fx: 'pop' }); },
    src: 'EIA, Today in Energy, Feb 12 2026' });

  add('And here\'s something most drivers', { body: () =>
    text(`Convenience stores sell ~${hl('80%', A)} of America’s fuel`, { left: 120, top: 150, size: 68, in: Q('Convenience stores sell about 80%') }) +
    text('average price', { left: 120, top: 300, size: 44, color: C.gray, in: Q('their average price fell') }) +
    text(`$3.30 → ${hl('$3.11', A)}`, { left: 120, top: 360, size: 110, in: Q('their average price fell') }) +
    text('fuel sales ▼ 5.4% to $476.3B', { left: 120, top: 520, size: 64, color: C.red, in: Q('so their fuel sales fell') }) +
    text('gallons ▲ 0.5%', { left: 120, top: 610, size: 64, color: C.lime, in: Q('even though they sold slightly more') }) +
    text('The station mostly passes the price along.', { left: 120, top: 780, size: 60, in: Q("The station doesn't set most") }),
    src: 'NACS, Apr 15 2026 (2024 vs 2025)' });

  add("What's left for the station is the fuel margin", { body: () => {
    const t = Q("What's left for the station");
    return gallonBar({ x: 160, y: 420, times: { oil: t, tax: t, card: t + .4, ops: t + .4, itax: t + .4, kept: t + .4 }, dimOthers: 'none' }) +
      el(`<div style="width:${1600 * .426 / TOT + 12}px;height:170px;border:6px solid ${A};border-radius:8px"></div>`, { left: 160 + 1600 * (2.56 + .517) / TOT - 6, top: 410, in: t + .5, fx: 'pop' }) +
      text('The station’s fuel margin', { left: 120, top: 160, size: 70, in: t }) +
      count({ left: 1050, top: 640, from: 0, to: 42.6, dec: 1, suf: '¢', t: Q('it averaged 42.6 cents'), size: 170, color: A }) +
      text('Casey’s average, FY2026', { left: 1060, top: 840, size: 40, color: C.gray, in: Q('it averaged 42.6 cents') + .3 }) +
      text('…and it pays for everything.', { left: 120, top: 700, size: 56, in: Q('the station has to pay for everything') }); },
    src: 'Casey’s FY2026 results: fuel margin 42.6¢/gal (excl. credit card fees)' });

  // zoomed station bar (42.6¢)
  const zoom = (times, o = {}) => {
    const parts = [['card', 5.6, C.blue, 'Card fees', '≈ 6¢'], ['ops', 27.8, A, 'Running the station', '≈ 28¢'], ['itax', 2.2, '#B0453A', 'Income tax', '≈ 2¢'], ['kept', 7.0, C.lime, 'Kept', '≈ 7¢']];
    let cx = 0, h = '';
    for (const [k, v, c, lb, amt] of parts) { const w = 1600 * v / 42.6, t = times[k];
      if (t !== undefined) h += `<div class="a" style="left:${cx}px;top:0;width:${w}px;height:150px;background:${c};transform-origin:left;animation:grow .6s cubic-bezier(.2,.8,.2,1) ${rel(t)}s both"></div>
        <div class="a" style="left:${k === 'itax' ? cx - 160 : cx}px;top:${k === 'itax' ? -100 : 170}px;width:${Math.max(w, 200)}px;${k === 'itax' ? 'text-align:right;' : ''}font-size:30px;font-weight:800;color:${c};animation:fade .4s ease ${rel(t + .3)}s both">${amt}<br><span style="font-size:24px;color:${C.gray};font-weight:700">${lb}</span></div>`;
      cx += w; }
    return el(`<div class="a" style="left:-6px;top:-6px;width:1612px;height:162px;border:4px solid ${A};border-radius:8px"></div>` + h, { left: 160, top: o.y || 420 }) +
      text('42.6¢ the station gets', { left: 160, top: (o.y || 420) - 70, size: 40, color: A, in: Q._s });
  };

  add('First, your card', { body: () => {
    const t = Q('First, your card');
    return el(card(320), { left: 1400, top: 90, in: t, fx: 'left' }) +
      text(`Casey’s card fees: ${hl('$279M', C.blue)} a year`, { left: 120, top: 150, size: 64, in: Q('Casey\'s paid $279 million') }) +
      text('≈ 1.6% of every dollar → ≈ 6¢ a gallon', { left: 120, top: 250, size: 50, color: C.gray, in: Q('about 1.6% of every dollar') }) +
      zoom({ card: Q('roughly 6 cents on a $3.50') }); },
    src: 'Casey’s FY2026: credit card fees $278.7M on $17.56B revenue; our estimate per gallon' });

  add('Then the store itself', { body: () => {
    const t = Q('Then the store itself');
    return text('Then the store itself', { left: 120, top: 120, size: 70, in: t }) +
      ['the cashiers', 'electricity', 'land & building', 'pumps & tanks', 'loan interest'].map((s, i) => chip(s, { left: 120 + (i % 5) * 340, top: 220, in: Q(['The people at the register', 'the electricity', 'the land and the building', 'the pumps and the underground', 'and the interest on the loans'][i]), size: 30, bd: A })).join('') +
      zoom({ card: t, ops: Q("that's about 28 cents"), itax: Q('Then income tax') }, { y: 470 }) +
      text('fuel’s fair share of costs, by gross profit (our estimate)', { left: 160, top: 800, size: 38, color: C.gray, in: Q('If we give the fuel side') }); },
    src: 'Our allocation: Casey’s FY2026 opex + D&A + interest × fuel’s 34.6% share of gross profit ÷ 3.52B gallons' });

  add('And what Casey\'s actually keeps', { body: () => {
    const t = Q("And what Casey's actually keeps"), k = Q('after everything, is about 7 cents');
    return zoom({ card: t, ops: t, itax: t, kept: k }, { y: 300 }) +
      text('7¢', { left: 1200, top: 560, size: 300, color: C.lime, w: 900, in: k + .6, fx: 'pop' }) +
      text('REMEMBER THIS NUMBER', { left: 160, top: 640, size: 54, color: A, in: Q('Remember that number'), css: 'letter-spacing:.06em' }) +
      text(`12 gallons, $42 → ≈ ${hl('84¢', C.lime)} kept`, { left: 160, top: 760, size: 64, in: Q('On your 12-gallon') }); },
    src: 'Our estimate: Casey’s FY2026 net income × fuel’s share of gross profit ÷ gallons ≈ 7.0¢' });

  add('And it moves', { body: () =>
    text('Casey’s fuel margin', { left: 120, top: 120, size: 56, color: C.gray, in: Q('And it moves') }) +
    bars({ x: 380, y: 260, h: 440, bw: 300, gap: 420, max: 45, items: [
      { label: 'FY2025', value: 38.7, show: '38.7¢', t: Q('A year earlier'), color: '#6E7A86' },
      { label: 'FY2026', value: 42.6, show: '42.6¢', t: Q('A year earlier') + .5, color: A }] }) +
    text(`+4¢ on a 7¢ profit = ${hl('everything', A)}`, { left: 200, top: 840, size: 64, in: Q('Four cents doesn') }),
    src: 'Casey’s FY2026 results (FY2025 38.7¢, FY2026 42.6¢)' });

  // ───────────── TWIST ─────────────
  add('So who really wins on a gallon', { mark: false, body: chapter('04', 'Who really wins') });

  add('Not the station', { body: () =>
    text('Per $3.50 gallon (estimate)', { left: 120, top: 110, size: 46, color: C.gray, in: Q('Not the station') }) +
    bars({ x: 280, y: 260, h: 480, bw: 280, gap: 260, max: 55, items: [
      { label: 'Governments', value: 51.7, show: '52¢', t: Q('Governments take about 52'), color: C.red },
      { label: 'Card companies', value: 5.6, show: '6¢', t: Q('The card companies take about 6'), color: C.blue },
      { label: 'Casey’s keeps', value: 7, show: '7¢', t: Q('Not the station') + .3, color: C.lime }] }) +
    text('7× more', { left: 1450, top: 300, size: 90, color: C.red, in: Q('more than seven times') }) +
    text('without pumping a drop', { left: 1180, top: 900, size: 40, color: C.gray, in: Q('without pumping a drop') }),
    src: 'EIA tax data; Casey’s FY2026; our estimates' });

  add('Across the whole industry, card fees', { body: () =>
    el(card(360), { left: 1360, top: 300, in: Q('card fees hit a record'), fx: 'left' }) +
    text('US convenience stores, card fees, 2025', { left: 120, top: 220, size: 48, color: C.gray, in: Q('card fees hit a record') }) +
    count({ left: 120, top: 330, from: 0, to: 21.3, dec: 1, pre: '$', suf: 'B', t: Q('card fees hit a record'), size: 260, color: C.blue }) +
    text('a record', { left: 130, top: 640, size: 64, in: Q('a record $21.3') }),
    src: 'NACS, Apr 15 2026' });

  add("But here's the twist", { body: () =>
    text('The twist', { left: 120, top: 200, size: 60, color: A, in: Q("But here's the twist") }) +
    text('It isn’t trying to win on gas.', { left: 120, top: 330, size: 92, color: C.gray, in: Q("isn't really trying to win") }) +
    text(`It’s trying to win on ${hl('you.', A)}`, { left: 120, top: 480, size: 120, in: Q("It's trying to win on you") }) });

  add('Inside a Casey\'s, prepared food', { body: () =>
    text('Gross margin', { left: 120, top: 110, size: 50, color: C.gray, in: Q("Inside a Casey's") }) +
    bars({ x: 380, y: 240, h: 500, bw: 300, gap: 420, max: 65, items: [
      { label: 'Pizza & fountain drinks', value: 58.6, show: '58.6%', t: Q('carry a 58.6% gross margin'), color: A },
      { label: 'A $3.50 gallon', value: 12.2, show: '≈12%', t: Q('the fuel margin works out'), color: '#6E7A86' }] }) +
    el(pizza(200), { left: 1600, top: 160, in: Q("Inside a Casey's"), fx: 'pop' }),
    src: 'Casey’s FY2026 (prepared food & dispensed beverage margin 58.6%); 42.6¢ ÷ $3.50' });

  add('So do the math', { body: () => {
    const t = Q('So do the math');
    return text('Same gross profit, two ways', { left: 120, top: 110, size: 56, color: C.gray, in: t }) +
      el(pump(260), { left: 160, top: 230, in: Q('Your whole $42 fill-up'), fx: 'up' }) +
      text('$42 fill-up', { left: 480, top: 300, size: 70, in: Q('Your whole $42 fill-up') }) +
      text(`→ ${hl('$5.11', C.lime)} gross profit`, { left: 480, top: 400, size: 70, in: Q('5 dollars and 11 cents') }) +
      el(pizza(240), { left: 170, top: 680, in: Q('To make that same money inside'), fx: 'pop' }) +
      text(`${hl('$8.72', A)} of pizza & drinks`, { left: 480, top: 700, size: 70, in: Q('8 dollars and 72 cents') }) +
      text(`→ ${hl('$5.11', C.lime)} gross profit`, { left: 480, top: 800, size: 70, in: Q('8 dollars and 72 cents') + .6 }); },
    src: 'Our arithmetic: 12 × 42.6¢ = $5.11; $5.11 ÷ 58.6% = $8.72' });

  add('The gas gets you to stop', { body: () =>
    text('The gas gets you to stop.', { left: 120, top: 300, size: 100, color: C.gray, in: Q('The gas gets you to stop') }) +
    text(`The ${hl('pizza', A)} pays the bills.`, { left: 120, top: 460, size: 120, in: Q('The pizza pays the bills') }) });

  add('You can see it in the totals', { body: () =>
    text('Casey’s gross profit, FY2026', { left: 120, top: 110, size: 52, color: C.gray, in: Q('You can see it in the totals') }) +
    bars({ x: 380, y: 240, h: 480, bw: 300, gap: 420, max: 2.8, items: [
      { label: 'Inside the store', value: 2.68, show: '$2.68B', t: Q('$2.68 billion of gross profit'), color: A },
      { label: 'Fuel', value: 1.5, show: '$1.50B', t: Q('and $1.5 billion from fuel'), color: '#6E7A86' }] }) +
    text(`inside: ~${hl('36%', C.paper)} of revenue → ~${hl('62%', A)} of gross profit`, { left: 200, top: 860, size: 52, in: Q('Inside sales were just over') }),
    src: 'Casey’s FY2026 results (inside $6.34B of $17.56B revenue; GP $2.68B of $4.32B)' });

  add('Now remember those 45,000', { body: () =>
    text('45,160 transactions / store / month', { left: 120, top: 200, size: 64, in: Q('Now remember those 45,000') }) +
    text('▼ 2.7%', { left: 120, top: 300, size: 140, color: C.red, w: 900, in: Q('Now remember those 45,000') + .6, fx: 'pop' }) +
    text('The real danger:', { left: 120, top: 520, size: 56, color: C.gray, in: Q("That's the real danger") }) +
    el(`<div style="font-size:60px;font-weight:800;color:${C.gray};position:relative;display:inline-block">a cheaper station across the street<div style="position:absolute;left:0;top:48%;height:8px;background:${C.red};width:0;animation:strike .4s ease ${rel(Q('Fewer people walking in') - .2)}s both"></div></div>`, { left: 120, top: 610, in: Q('Not a cheaper station') }) +
    text(`fewer people ${hl('walking in', A)}`, { left: 120, top: 740, size: 100, in: Q('Fewer people walking in') }),
    src: 'NACS, Apr 15 2026' });

  // ───────────── PAYOFF ─────────────
  add('So, one more time', { mark: false, body: chapter('05', 'So is cheap gas<br>worth chasing?') });

  add('About 2 dollars and 56 cents for the oil', { body: () => {
    const T = { oil: Q('About 2 dollars and 56 cents for'), tax: Q('About 52 cents in taxes'), card: Q('About 6 cents to the card'), ops: Q('About 28 cents to run'), itax: Q('about 2 cents in income tax'), kept: Q('And about 7 cents for the company') };
    const lab = (k, s, c, x, y) => text(s, { left: x, top: y, size: 44, color: c, in: T[k] + .3 });
    return text('Your $3.50 gallon (our estimate)', { left: 120, top: 150, size: 60, in: Q._s }) +
      gallonBar({ x: 160, y: 360, times: T }) +
      lab('oil', '$2.56 oil, refinery, truck', C.paper, 200, 560) +
      lab('tax', '52¢ taxes', C.red, 1240, 280) +
      lab('card', '6¢ cards', C.blue, 1160, 560) +
      lab('ops', '28¢ running the station', A, 1160, 640) +
      lab('itax', '2¢ income tax', '#D06A5E', 1160, 720) +
      text('7¢', { left: 1560, top: 760, size: 200, color: C.lime, w: 900, in: T.kept + .3, fx: 'pop' }); },
    src: 'EIA; Casey’s FY2026 results; our allocation' });

  add('Is it worth driving across town', { body: () =>
    text('Save 10¢ a gallon?', { left: 120, top: 160, size: 90, in: Q('Is it worth driving across town') }) +
    text(`12 gallons × 10¢ = ${hl('$1.20', C.lime)}`, { left: 120, top: 320, size: 84, in: Q("On 12 gallons, that's $1.20") }) +
    text('Most of the price is set before the station sees the gas.', { left: 120, top: 480, size: 52, color: C.gray, in: Q('most of the price was set') }) +
    text('You’re mostly shopping oil prices and taxes.', { left: 120, top: 570, size: 52, color: C.gray, in: Q('Shopping around is smart') }) +
    box(`<div style="display:flex;gap:60px;font-size:54px;font-weight:900"><span style="color:${C.lime}">CASH $3.45</span><span style="color:${C.paper}">CREDIT $3.50</span></div><div style="font-size:28px;font-weight:700;color:${C.gray};margin-top:10px">example sign · the gap is the card fee</div>`, { left: 120, top: 700, w: 900, in: Q('Some stations post a lower price for cash') }) });

  add("And here's the thing", { body: () =>
    text('The station doesn’t mind you hunting for cheap gas.', { left: 120, top: 180, size: 64, color: C.gray, in: Q("The station doesn't mind"), css: 'width:1600px' }) +
    el(`<div style="font-size:84px;font-weight:800;color:${C.gray};position:relative;display:inline-block">the price on the sign<div style="position:absolute;left:0;top:48%;height:10px;background:${C.red};width:0;animation:strike .4s ease ${rel(Q("It's whether you walk inside") - .3)}s both"></div></div>`, { left: 120, top: 380, in: Q('the price on the sign') }) +
    text(`whether you ${hl('walk inside.', A)}`, { left: 120, top: 560, size: 120, in: Q("It's whether you walk inside") }) +
    el(store(420), { left: 1360, top: 640, in: Q("It's whether you walk inside") + .4, fx: 'up' }) });

  add('Next time on Money Encode', { body: () =>
    text('NEXT ON MONEY ENCODE', { left: 120, top: 300, size: 44, color: A, in: Q('Next time on Money Encode'), css: 'letter-spacing:.14em' }) +
    text(`A ${hl('$5')} basket at Dollar General:<br>how much does the store keep?`, { left: 120, top: 380, size: 96, in: Q('a $5 basket at Dollar General') }) });

  return S;
}
