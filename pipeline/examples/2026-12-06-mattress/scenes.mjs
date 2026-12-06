// Scene list for "Nobody Buys Mattresses. So Why Are These Stores Still Open?"
// Palette: night strip mall — deep navy, warm window light, faded sale-banner red; lime for money kept.
import { C, el, text, count, doc, stamp, line, hl } from './lib.mjs';

export default function scenes(Q, E) {
  const S = [];
  const BG = '#0A0E17', PANEL = '#141B2B', STEEL = '#26304A', WARM = '#FFE3A3', RED = '#E2483A', FADED = '#C9776C', CREAM = '#F3EEE3';
  const add = (cue, o) => S.push({ cue, bg: BG, ...o });
  const rel = (t) => Math.max(0, t - Q._s).toFixed(2);
  const chip = (s, o) => el(`<div style="display:inline-block;padding:20px 32px;border-radius:999px;background:${o.bg || PANEL};border:3px solid ${o.bd || C.dim};font-size:${o.size || 40}px;font-weight:800;color:${o.color || C.paper}">${s}</div>`, { fx: 'pop', dur: .45, ...o });
  const chapter = (n, title, sub) => () =>
    el(`<div style="width:1920px;height:1080px;background:${WARM}"></div>`, { left: 0, top: 0, in: Q._s, fx: 'wipe', dur: .5 }) +
    text(n, { left: 140, top: 330, size: 54, color: C.ink, w: 900, in: Q._s + .15, css: 'letter-spacing:.14em' }) +
    text(title, { left: 140, top: 420, size: 124, color: C.ink, w: 900, in: Q._s + .3 }) +
    (sub ? text(sub, { left: 144, top: 760, size: 44, color: STEEL, w: 700, in: Q._s + .6 }) : '');
  const box = (html, o) => el(`<div style="width:${o.w}px;${o.h ? `height:${o.h}px;` : ''}background:${o.bg || PANEL};border-radius:14px;padding:${o.pad || 36}px;border:3px solid ${o.bd || '#2A3550'}">${html}</div>`, { fx: 'up', ...o });
  const quote = (q, who, o) => el(`<div style="width:${o.w || 1400}px;border-left:14px solid ${o.bar || WARM};padding:20px 0 20px 50px">
    <div style="font-size:${o.size || 62}px;font-weight:800;color:${C.paper};line-height:1.15">${q}</div>
    <div style="font-size:30px;font-weight:700;color:${C.gray};margin-top:26px">${who}</div></div>`, { fx: 'left', ...o });

  // ── drawings (generic, no logos) ──
  const bed = (w = 300, c = CREAM) => `<svg width="${w}" height="${w * .5}" viewBox="0 0 300 150">
    <rect x="10" y="40" width="280" height="70" rx="18" fill="${c}"/><rect x="10" y="88" width="280" height="22" rx="8" fill="#D9D2C2"/>
    <rect x="28" y="22" width="80" height="34" rx="14" fill="#FFFFFF"/><rect x="192" y="22" width="80" height="34" rx="14" fill="#FFFFFF"/>
    <rect x="20" y="110" width="14" height="30" fill="#6B5A44"/><rect x="266" y="110" width="14" height="30" fill="#6B5A44"/></svg>`;
  // storefront at night; opts: lit (window glow), beds, banner (faded sale banner), sign text
  const storefront = (o = {}) => {
    const { w = 1200, lit = true, beds = true, banner = true, sign = 'MATTRESSES' } = o;
    const glow = lit ? WARM : '#2B3247';
    const bedRow = beds ? [0, 1, 2].map(i => `<g transform="translate(${170 + i * 300},420) scale(.85)"><rect x="10" y="40" width="280" height="62" rx="16" fill="${CREAM}"/><rect x="28" y="24" width="80" height="30" rx="12" fill="#fff"/><rect x="192" y="24" width="80" height="30" rx="12" fill="#fff"/><rect x="10" y="88" width="280" height="16" rx="6" fill="#D2CAB8"/></g>`).join('') : '';
    const ban = banner ? `<g transform="rotate(-2 600 300)"><rect x="110" y="250" width="980" height="110" fill="${FADED}" opacity=".92"/>
      <path d="M1090 250 l-40 0 l40 40z" fill="#8E4F47"/><text x="600" y="328" text-anchor="middle" font-family="M" font-weight="900" font-size="64" fill="#F6E8E2" opacity=".9" letter-spacing="3">GOING OUT OF BUSINESS</text></g>` : '';
    return `<svg width="${w}" height="${w * .62}" viewBox="0 0 1200 744">
      <rect x="0" y="60" width="1200" height="140" fill="#1B2335"/><rect x="40" y="90" width="560" height="80" rx="8" fill="#0B0F1A"/>
      <text x="320" y="148" text-anchor="middle" font-family="M" font-weight="900" font-size="56" fill="${lit ? '#EAF2FF' : '#5B6680'}" letter-spacing="6">${sign}</text>
      <rect x="0" y="200" width="1200" height="480" fill="#171E2E"/>
      <rect x="60" y="230" width="1080" height="400" fill="${glow}" opacity="${lit ? .95 : 1}"/>
      <rect x="60" y="560" width="1080" height="70" fill="${lit ? '#EBD39A' : '#252C40'}"/>
      ${bedRow}
      <rect x="590" y="230" width="12" height="400" fill="#171E2E"/>${ban}
      <rect x="0" y="680" width="1200" height="64" fill="#101522"/></svg>`;
  };
  const sky = (t) => el(`<div style="width:1920px;height:1080px;background:linear-gradient(#0A0E17 0%,#121A2C 60%,#0A0E17 100%)"></div>`, { left: 0, top: 0, in: t, fx: 'fade', dur: .3 });
  const lot = (t) => el(`<div style="width:1920px;height:200px;background:#0E131F"></div>
    ${[0, 1, 2, 3, 4, 5].map(i => `<div class="a" style="left:${120 + i * 300}px;top:60px;width:10px;height:120px;background:#E8E3D4;opacity:.5;transform:skewX(-30deg)"></div>`).join('')}`, { left: 0, top: 880, in: t, fx: 'fade' });
  const tag = (price, o = {}) => el(`<div style="width:${o.w || 380}px;background:${C.white};border-top:16px solid ${o.bc || RED};padding:20px 26px;box-shadow:0 16px 0 rgba(0,0,0,.3)">
    <div style="font-size:24px;font-weight:800;color:#555;letter-spacing:.08em">${o.item || 'PRICE'}</div>
    <div style="font-size:${o.size || 110}px;font-weight:900;color:${C.ink};line-height:1;position:relative;display:inline-block">${price}${o.strikeAt !== undefined ? `<b style="position:absolute;left:-6px;top:46%;height:12px;background:${RED};animation:strike .5s ease ${rel(o.strikeAt)}s both"></b>` : ''}</div></div>`, { fx: 'pop', ...o });
  const personIcon = (c = C.paper, s = 120) => `<svg width="${s}" height="${s * 1.4}" viewBox="0 0 100 140"><circle cx="50" cy="30" r="24" fill="${c}"/><path d="M10 140 Q10 66 50 66 Q90 66 90 140Z" fill="${c}"/></svg>`;
  const cup = (s = 60) => `<svg width="${s}" height="${s}" viewBox="0 0 60 60"><path d="M10 14 L50 14 L45 56 L15 56Z" fill="#C8A27A"/><rect x="8" y="8" width="44" height="8" rx="3" fill="#F3EEE3"/></svg>`;
  const factory = (w = 420, c = '#9FB3D9') => `<svg width="${w}" height="${w * .7}" viewBox="0 0 420 294">
    <path d="M20 280 L20 140 L110 90 L110 140 L200 90 L200 140 L290 90 L290 280Z" fill="${c}"/><rect x="310" y="40" width="44" height="240" fill="${c}"/>
    <rect x="290" y="150" width="110" height="130" fill="${c}"/><rect x="50" y="190" width="50" height="40" fill="${BG}"/><rect x="140" y="190" width="50" height="40" fill="${BG}"/><rect x="230" y="190" width="40" height="40" fill="${BG}"/>
    <circle cx="332" cy="22" r="16" fill="#5B6680" opacity=".6"/><circle cx="350" cy="0" r="12" fill="#5B6680" opacity=".4"/></svg>`;
  const shop = (w = 300, c = WARM) => `<svg width="${w}" height="${w * .8}" viewBox="0 0 300 240"><rect x="0" y="20" width="300" height="50" fill="#2B3654"/><rect x="10" y="70" width="280" height="160" fill="#1B2335"/><rect x="30" y="95" width="240" height="110" fill="${c}"/><rect x="0" y="230" width="300" height="10" fill="#0E131F"/></svg>`;
  const dots = (o) => {
    const { x, y, cols = 20, rows = 8, t, c = WARM, size = 20, gap = 12, n = cols * rows, hiFrom = -1, hiTo = -1, hiC = RED, hiAt } = o; let h = '';
    for (let i = 0; i < n; i++) { const r = Math.floor(i / cols), k = i % cols;
      h += `<div class="a" style="left:${k * (size + gap)}px;top:${r * (size + gap)}px;width:${size}px;height:${size}px;border-radius:4px;background:${c};animation:pop .3s ease ${rel(t + i * (1.2 / n))}s both"></div>`;
      if (i >= hiFrom && i < hiTo) h += `<div class="a" style="left:${k * (size + gap)}px;top:${r * (size + gap)}px;width:${size}px;height:${size}px;border-radius:4px;background:${hiC};animation:fade .3s ease ${rel(hiAt + (i - hiFrom) * (1 / (hiTo - hiFrom)))}s both"></div>`; }
    return el(h, { left: x, top: y });
  };

  // the $1,500 as one bar
  const SL = [
    { k: 'cost', v: 66.6, c: '#8C97B0', lb: 'Bed · delivery · store rent', amt: '~$1,000' },
    { k: 'ops', v: 28.0, c: '#F2B544', lb: 'Salespeople · ads · HQ', amt: '~$420' },
    { k: 'kept', v: 5.4, c: C.lime, lb: 'Store profit', amt: '~$81' }];
  const bar = (o) => {
    const { x = 160, y = 470, w = 1600, h = 150, times = {}, dim } = o; let h2 = '', cx = 0;
    for (const s of SL) { const sw = w * s.v / 100, t = times[s.k];
      if (t !== undefined) h2 += `<div class="a" style="left:${cx}px;top:0;width:${sw + .5}px;height:${h}px;background:${s.c};opacity:${dim && dim !== s.k ? .3 : 1};transform-origin:left;animation:grow .6s cubic-bezier(.2,.8,.2,1) ${rel(t)}s both"></div>`;
      cx += sw; }
    return el(`<div class="a" style="left:-6px;top:-6px;width:${w + 12}px;height:${h + 12}px;border:4px solid #33405E;border-radius:8px"></div>` + h2, { left: x, top: y });
  };
  const RES = 'Somnigroup International FY2025 results, Feb 17 2026 (Mattress Firm segment, Feb 5–Dec 31 2025)';
  const MODEL = 'Our estimate: Mattress Firm 2025 margins applied to a $1,500 sale — ' + RES;

  // ───────────── COLD OPEN ─────────────
  add(0, { body: () => sky(0) + lot(0) +
    el(storefront({ w: 1300, banner: false, beds: false, lit: false }), { left: 310, top: 120, in: 0, fx: 'fade', dur: .4 }) +
    text("There's one near you.", { left: 120, top: 60, size: 64, in: Q("There's a mattress store near you"), fx: 'down' }) +
    text("You've driven past it a hundred times.", { left: 120, top: 150, size: 46, color: C.gray, in: Q("You've driven past it") }) });

  add('The lights are on.', { body: () => {
    const t = Q('The lights are on.');
    return sky(t) + lot(t) +
      el(storefront({ w: 1300, banner: false, beds: false, lit: true }), { left: 310, top: 120, in: t, fx: 'fade', dur: .3 }) +
      el(storefront({ w: 1300, banner: false, beds: true, lit: true }), { left: 310, top: 120, in: Q('The beds are made.'), fx: 'fade', dur: .3 }) +
      text('LIGHTS ON', { left: 120, top: 60, size: 54, color: WARM, in: t, css: 'letter-spacing:.12em' }) +
      text('BEDS MADE', { left: 560, top: 60, size: 54, color: WARM, in: Q('The beds are made.'), css: 'letter-spacing:.12em' }) +
      stamp('NOBODY INSIDE', { left: 640, top: 520, in: Q('And there is nobody inside.') + .5, size: 76 }); } });

  add("Maybe there's a sign in the window", { body: () => {
    const t = Q("Maybe there's a sign");
    return sky(t) + lot(t) + el(storefront({ w: 1300, banner: true, beds: true }), { left: 310, top: 120, in: t, fx: 'fade', dur: .3 }) +
      text('since', { left: 120, top: 50, size: 48, color: C.gray, in: Q("It's been there for years.") }) +
      count({ left: 290, top: 20, from: 2026, to: 2019, comma: false, t: Q("It's been there for years."), dur: 1.4, size: 110, color: WARM }); } });

  add('So how is it still open?', { body: () => {
    const t = Q('So how is it still open?');
    return text('So how is it', { left: 160, top: 300, size: 110, in: t }) +
      text(`still ${hl('OPEN?', WARM)}`, { left: 160, top: 440, size: 220, w: 900, in: t + .5, fx: 'pop' }); } });

  add('Most people have heard the theory.', { body: () => {
    const t = Q('Most people have heard the theory.');
    return text('The theory:', { left: 160, top: 180, size: 64, color: C.gray, in: t }) +
      chip('the store is a front', { left: 160, top: 340, size: 60, in: Q('The store is a front.') }) +
      stamp('MONEY LAUNDERING?', { left: 360, top: 560, in: Q("It's laundering money."), size: 92 }); } });

  add('We looked at the real numbers', { body: () => {
    const t = Q('We looked at the real numbers');
    const card = (top, title, i, at) => box(`<div style="font-size:22px;font-weight:800;letter-spacing:.14em;color:${C.gray}">${top}</div><div style="font-size:46px;font-weight:900;color:${C.paper};margin-top:16px;line-height:1.1">${title}</div>`, { w: 500, h: 300, left: 120 + i * 560, top: 380, in: at });
    return text('What we checked', { left: 120, top: 200, size: 64, in: t }) +
      card('SALES DATA', 'The real numbers', 0, t + .3) +
      card('U.S. BANKRUPTCY COURT', 'The 2018 filing', 1, Q('the bankruptcy court filings')) +
      card('2025 ANNUAL REPORT', 'The owner of the biggest chain', 2, Q('and the annual report')); } });

  add('And the real answer is stranger', { body: () => {
    const t = Q('And the real answer is stranger');
    return text('The real answer is', { left: 160, top: 320, size: 96, in: t }) +
      text(`${hl('stranger', WARM)} than the rumor.`, { left: 160, top: 450, size: 120, w: 900, in: Q('stranger than the rumor') }); } });

  add('Today we follow one $1,500 mattress', { body: () => {
    const t = Q('Today we follow one $1,500 mattress');
    return el(bed(560), { left: 160, top: 300, in: t, fx: 'pop' }) +
      tag('$1,500', { left: 900, top: 280, w: 520, size: 140, item: 'ONE MATTRESS', in: t + .4 }) +
      text('dollar by dollar →', { left: 900, top: 620, size: 64, color: C.lime, in: Q('dollar by dollar') }); } });

  add('Who gets paid', { body: () => {
    const t = Q('Who gets paid');
    return text('1. Who gets paid', { left: 160, top: 260, size: 80, in: t }) +
      text('2. How few customers it needs', { left: 160, top: 400, size: 80, in: Q('how few customers it actually needs') }) +
      text(`3. Who's ${hl('really', WARM)} behind the stores`, { left: 160, top: 540, size: 80, in: Q("and who's really behind") }); } });

  add('And at the end, the price you should actually pay.', { body: () => {
    const t = Q('And at the end');
    return text('At the end:', { left: 160, top: 240, size: 64, color: C.gray, in: t }) +
      text('the price you should', { left: 160, top: 340, size: 96, in: Q('the price you should actually pay') }) +
      text(`${hl('actually', C.lime)} pay`, { left: 160, top: 460, size: 150, w: 900, in: Q('the price you should actually pay') + .4 }) +
      tag('$ ???', { left: 1300, top: 300, w: 420, item: 'YOUR PRICE', bc: C.lime, in: Q('the price you should actually pay') + .6 }); } });

  // ───────────── 01 THE RUMOR ─────────────
  add("The rumor didn't come from nowhere.", { body: chapter('01', 'The money\nlaundering theory'.replace('\n', '<br>'), 'Where the rumor came from'), mark: false });

  add('In just five years, one chain', { body: () => {
    const t = Q('In just five years');
    return text('Mattress Firm stores', { left: 120, top: 120, size: 56, color: C.gray, in: t }) +
      count({ left: 120, top: 190, from: 700, to: 3500, t: Q('went from about 700 stores'), dur: 2.2, size: 200, color: WARM }) +
      text('in about 5 years', { left: 140, top: 420, size: 52, in: Q('to about 3,500') }) +
      dots({ x: 900, y: 160, cols: 25, rows: 28, n: 700, size: 18, gap: 10, t: Q('went from about 700 stores') }); },
    src: 'Bloomberg, Nov 28 2018 ("from about 700 locations to 3,500 in five years")' });

  add('It bought its rivals', { body: () => {
    const t = Q('It bought its rivals');
    const card = (name, yr, i, at) => box(`<div style="font-size:24px;font-weight:800;letter-spacing:.14em;color:${C.gray}">BOUGHT ${yr}</div><div style="font-size:56px;font-weight:900;color:${C.paper};margin-top:16px">${name}</div>`, { w: 520, h: 220, left: 120 + i * 570, top: 420, in: at });
    return text('It bought its rivals', { left: 120, top: 200, size: 80, in: t }) +
      card('Mattress Giant', '2012', 0, Q('Mattress Giant')) + card('Sleep Train', '2014', 1, Q('Sleep Train')) + card("Sleepy's", '2016', 2, Q("Sleepy's")); },
    src: 'AP / CBS News, Oct 5 2018; company announcements' });

  add('Suddenly there were Mattress Firms across the street', { body: () => {
    const t = Q('Suddenly there were Mattress Firms');
    return el(`<div style="width:1920px;height:120px;background:#1A2133"></div><div class="a" style="left:0;top:52px;width:1920px;border-top:10px dashed ${WARM};opacity:.6"></div>`, { left: 0, top: 520, in: t, fx: 'fade' }) +
      el(shop(420), { left: 200, top: 170, in: t + .1, fx: 'down' }) + el(shop(420), { left: 1300, top: 660, in: Q('across the street from other') , fx: 'up' }) +
      text('Mattress Firm', { left: 230, top: 110, size: 42, in: t + .2 }) + text('…and another Mattress Firm', { left: 900, top: 990, size: 42, in: Q('across the street from other') + .2 }); },
    src: 'NPR Planet Money, Dec 13 2018' });

  add('Then it got weirder.', { body: () =>
    text('Then it got', { left: 160, top: 340, size: 110, in: Q('Then it got weirder.') }) +
    text('weirder.', { left: 160, top: 480, size: 180, color: WARM, w: 900, in: Q('Then it got weirder.') + .5, fx: 'pop' }) });

  add('In 2016, a South African company', { body: () => {
    const t = Q('In 2016, a South African company');
    return text('AUGUST 2016', { left: 140, top: 160, size: 40, color: WARM, in: t, css: 'letter-spacing:.14em' }) +
      text('Steinhoff (South Africa)', { left: 140, top: 230, size: 84, in: Q('called Steinhoff') }) +
      text('agrees to buy Mattress Firm for', { left: 140, top: 350, size: 56, color: C.gray, in: Q('agreed to buy Mattress Firm') }) +
      count({ left: 140, top: 440, from: 0, to: 3.8, dec: 1, pre: '$', suf: ' billion', t: Q('for $3.8 billion'), dur: 1.2, size: 170, color: C.lime }); },
    src: 'Steinhoff deal announcement, Aug 2016 (reported by AP)' });

  add("A year later, Steinhoff's CEO quit.", { body: () => {
    const t = Q("A year later, Steinhoff's CEO quit.");
    return text('DECEMBER 2017', { left: 140, top: 150, size: 40, color: RED, in: t, css: 'letter-spacing:.14em' }) +
      text("Steinhoff's CEO resigns", { left: 140, top: 220, size: 84, in: t + .3 }) +
      count({ left: 140, top: 380, from: 0, to: 7.4, dec: 1, pre: '$', suf: ' billion', t: Q('Auditors later found about $7.4 billion'), dur: 1.4, size: 170, color: RED }) +
      text('in fake or irregular transactions (PwC investigation, 2009–2017)', { left: 150, top: 600, size: 44, color: C.gray, in: Q('in fake or irregular deals') }); },
    src: 'Bloomberg, Dec 5 2017; Reuters, Mar 15 2019 (PwC investigation summary)' });

  add('So there was a real scandal.', { body: () => {
    const t = Q('So there was a real scandal.');
    return box(`<div style="font-size:28px;font-weight:800;color:${C.lime};letter-spacing:.12em">REAL</div><div style="font-size:54px;font-weight:900;color:${C.paper};margin-top:16px;line-height:1.15">Accounting fraud at the parent company</div>`, { w: 760, h: 360, left: 120, top: 300, in: Q('It was accounting fraud') }) +
      box(`<div style="font-size:28px;font-weight:800;color:${RED};letter-spacing:.12em">NOT SHOWN</div><div style="font-size:54px;font-weight:900;color:${C.paper};margin-top:16px;line-height:1.15">Cash washed through mattress stores</div>`, { w: 760, h: 360, left: 1020, top: 300, in: Q('not cash being washed') }) +
      text('A real scandal…', { left: 120, top: 160, size: 70, in: t }) +
      stamp('NO EVIDENCE', { left: 1120, top: 720, in: Q('found no evidence of money laundering'), size: 70 }); },
    src: 'NPR Planet Money, Dec 13 2018: reporters found no evidence of money laundering' });

  add("And here's the part the theory gets backwards.", { body: () => {
    const t = Q("And here's the part the theory");
    return text('The part the theory', { left: 160, top: 250, size: 90, in: t }) + text('gets backwards', { left: 160, top: 360, size: 140, color: WARM, w: 900, in: Q('gets backwards') }) +
      text("If they were fronts, they'd never close.", { left: 160, top: 620, size: 64, color: C.gray, in: Q('If those stores were fronts') }); } });

  add('In October 2018, Mattress Firm filed', { body: () => {
    const t = Q('In October 2018');
    return doc({ left: 160, top: 120, w: 1100, kind: 'CHAPTER 11', date: 'OCT 5, 2018', issuer: 'Mattress Firm, Inc. — CEO Steve Stagner', title: 'Mattress Firm files for bankruptcy',
      lines: ['"…we will exit up to 700 stores in certain markets', 'where we have too many locations in close', 'proximity to each other."'], hlIdx: 1, hlAt: Q('It said it had too many stores'), in: t }) +
      text('“cannibalization”', { left: 1300, top: 760, size: 56, color: RED, in: Q('stealing sales from each other') }); },
    src: 'Mattress Firm statement, Oct 5 2018 (Post-Gazette, CNBC); bankruptcy filing cited "cannibalization"' });

  add('and moved to close up to 700 of them', { body: () => {
    const t = Q('and moved to close up to 700');
    return text('Up to', { left: 120, top: 160, size: 56, color: C.gray, in: t }) +
      count({ left: 120, top: 220, from: 0, to: 700, t: t, dur: 1.2, size: 200, color: RED }) +
      text('stores to close', { left: 130, top: 450, size: 56, in: t + .3 }) +
      dots({ x: 900, y: 140, cols: 30, rows: 28, n: 840, size: 16, gap: 9, t: t, hiFrom: 0, hiTo: 168, hiAt: t + .6 }); },
    src: 'Mattress Firm, Oct 5 2018 (1 dot ≈ 4 stores; ~3,400 stores at filing)' });

  add('So too many mattress stores can fail.', { body: () => {
    const t = Q('So too many mattress stores can fail.');
    return text('Too many stores', { left: 160, top: 260, size: 100, in: t }) + text('CAN fail.', { left: 160, top: 380, size: 150, color: RED, w: 900, in: Q('can fail') }) +
      text(`The ones still open are ${hl('making money', C.lime)} somehow.`, { left: 160, top: 640, size: 60, in: Q('Which means the ones still open') }); } });

  // ───────────── 02 THREE CUSTOMERS A DAY ─────────────
  add('Think about how often you buy a mattress.', { body: chapter('02', 'Three customers<br>a day', 'How few sales a store needs'), mark: false });

  add('Maybe once every eight, ten years.', { body: () => {
    const t = Q('Maybe once every eight');
    const yrs = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
    return el(`<div style="width:1640px;height:6px;background:#33405E"></div>` + yrs.map(i => `<div class="a" style="left:${i * 82}px;top:-14px;width:4px;height:34px;background:#33405E"></div>`).join(''), { left: 140, top: 640, in: t, fx: 'fade' }) +
      [0, 9, 18].map((y, i) => el(bed(220), { left: 140 + y * 82 - 100, top: 480, in: t + .3 + i * .5, fx: 'pop' })).join('') +
      text('one mattress every 8–10 years', { left: 140, top: 760, size: 60, in: Q('ten years') }); } });

  add('A coffee shop needs hundreds', { body: () => {
    const t = Q('A coffee shop needs hundreds');
    let cups = ''; for (let i = 0; i < 120; i++) cups += `<div class="a" style="left:${(i % 15) * 52}px;top:${Math.floor(i / 15) * 56}px;animation:pop .3s ease ${rel(t + i * .01)}s both">${cup(44)}</div>`;
    return text('Coffee shop: hundreds a day', { left: 120, top: 140, size: 54, in: t }) + el(cups, { left: 120, top: 260 }) +
      text('Mattress store: a few', { left: 1060, top: 140, size: 54, color: WARM, in: Q("A mattress store doesn't") }) +
      el(bed(300), { left: 1160, top: 360, in: Q("A mattress store doesn't") + .3, fx: 'pop' }); } });

  add('One public radio team asked store operators', { body: () => {
    const t = Q('One public radio team');
    return text('On a weekday…', { left: 140, top: 160, size: 70, in: Q('On a weekday') }) +
      box(`<div style="font-size:30px;font-weight:800;color:${C.gray};letter-spacing:.12em">OPEN</div><div style="font-size:120px;font-weight:900;color:${C.paper}">12 h</div>`, { w: 520, h: 300, left: 140, top: 340, in: Q('a store that\'s open twelve hours') }) +
      el(bed(300) + bed(300), { left: 820, top: 380, in: Q('might sell only a couple'), fx: 'pop' }) +
      text('“a couple of mattresses”', { left: 820, top: 640, size: 60, color: WARM, in: Q('might sell only a couple') + .3 }); },
    src: 'NPR Planet Money, "Why Are There So Many Mattress Stores?", Dec 13 2018' });

  add('A Rice University professor', { body: () => {
    const t = Q('A Rice University professor');
    return text('Store owners told a Rice University professor:', { left: 140, top: 200, size: 52, color: C.gray, in: t }) +
      text(`${hl('12–20', WARM)} mattresses`, { left: 140, top: 300, size: 150, w: 900, in: Q('a dozen to 20 mattresses') }) +
      text('a month, just to cover costs', { left: 150, top: 500, size: 70, in: Q('just to cover costs') }); },
    src: 'Freakonomics Radio, "Are We in a Mattress-Store Bubble?" (Utpal Dholakia, Rice University)' });

  add("Now let's check that against Mattress Firm's own numbers.", { body: () => {
    const t = Q("Now let's check that");
    return text('Mattress Firm, 2025 (Feb 5 – Dec 31)', { left: 140, top: 160, size: 48, color: C.gray, in: t }) +
      count({ left: 140, top: 240, from: 0, to: 3.5, dec: 1, pre: '$', suf: ' billion', t: Q('it sold about $3.5 billion'), dur: 1.2, size: 150, color: C.lime }) +
      text('in sales', { left: 150, top: 420, size: 56, in: Q('of beds and bedding') }) +
      text('÷', { left: 1100, top: 260, size: 150, color: C.gray, in: Q('through roughly 2,150 stores') }) +
      count({ left: 1220, top: 240, from: 0, to: 2150, pre: '~', t: Q('through roughly 2,150 stores'), dur: 1, size: 150, color: WARM }) +
      text('stores', { left: 1230, top: 420, size: 56, in: Q('through roughly 2,150 stores') }); },
    src: RES + '; store count: Somnigroup Q3 2026 earnings call' });

  add("That's roughly $5,000 a store", { body: () => {
    const t = Q("That's roughly $5,000 a store");
    return text('per store, per day', { left: 140, top: 160, size: 52, color: C.gray, in: t }) +
      count({ left: 140, top: 230, from: 0, to: 5000, pre: '~$', t: t, dur: 1.2, size: 190, color: C.lime }) +
      text('=', { left: 140, top: 520, size: 120, color: C.gray, in: Q('About three mattresses') }) +
      [0, 1, 2].map(i => el(bed(330), { left: 280 + i * 380, top: 520, in: Q('About three mattresses') + i * .3, fx: 'pop' })).join('') +
      text('× $1,500', { left: 1460, top: 560, size: 80, color: WARM, in: Q('at $1,500') }); },
    src: 'Our estimate: $3.5B over ~329 days ÷ ~2,150 stores (sales include bedding and online)' });

  add('So when you walk in', { body: () => {
    const t = Q('So when you walk in');
    return sky(t) + el(storefront({ w: 900, banner: false, beds: true }), { left: 960, top: 220, in: t, fx: 'fade', dur: .3 }) +
      el(personIcon(C.lime, 90), { left: 1370, top: 470, in: Q("you're the only customer"), fx: 'pop' }) +
      text("You're not a sign", { left: 100, top: 220, size: 70, in: Q("you're not a sign") }) + text('the store is dying.', { left: 100, top: 310, size: 70, in: Q("you're not a sign") + .3 }) +
      text(`You might be ${hl('1/3', C.lime)}`, { left: 100, top: 520, size: 90, in: Q('You might be one-third') }) + text('of its whole day.', { left: 100, top: 630, size: 70, in: Q('of its whole day') }); } });

  // ───────────── 03 FOLLOW YOUR $1,500 ─────────────
  add('So you hand over $1,500.', { body: chapter('03', 'Follow your<br>$1,500', 'Where the money goes'), mark: false });

  add("We're using Mattress Firm's 2025 results", { body: () => {
    const t = Q("We're using Mattress Firm's 2025 results");
    return doc({ left: 160, top: 110, w: 1180, kind: 'FY2025 RESULTS', date: 'FEB 17, 2026', issuer: 'Somnigroup International (owner of Mattress Firm)', title: 'Mattress Firm segment, 2025',
      lines: ['Net sales: $3,505.4 million', 'Gross margin: 33.4%', 'Operating margin: 5.4%'], hlIdx: 2, hlAt: t + 1.6, in: t }) +
      stamp('ESTIMATE', { left: 1380, top: 640, in: Q('This is a rough model'), size: 70, color: WARM }); },
    src: RES });

  add('The first and biggest slice', { body: () => {
    const t = Q('The first and biggest slice');
    return text('$1,500', { left: 160, top: 200, size: 80, color: C.paper, in: t }) +
      bar({ x: 160, y: 330, w: 1600, h: 150, times: { cost: t + .3 } }) +
      chip('the mattress', { left: 160, top: 560, size: 40, in: Q('The mattress, getting it') }) +
      chip('delivery', { left: 520, top: 560, size: 40, in: Q('getting it to your house') }) +
      chip('the store’s rent', { left: 800, top: 560, size: 40, in: Q("the store's rent") }) +
      count({ left: 160, top: 690, from: 0, to: 1000, pre: '~$', t: Q('Roughly $1,000'), dur: 1, size: 150, color: '#C9D2E6' }) +
      text('≈ two-thirds', { left: 760, top: 730, size: 64, color: C.gray, in: Q("That's about two-thirds") }); },
    src: MODEL + '; store occupancy moved into cost of sales (Q4 2025 call)' });

  add('The next slice pays for everyone', { body: () => {
    const t = Q('The next slice pays for everyone');
    return text('$1,500', { left: 160, top: 200, size: 80, in: t - .2 }) +
      bar({ x: 160, y: 330, w: 1600, h: 150, times: { cost: t - .2, ops: t + .3 }, dim: 'ops' }) +
      chip('the salesperson', { left: 160, top: 560, size: 40, in: Q('The salesperson') }) +
      chip('TV ads', { left: 560, top: 560, size: 40, in: Q('the TV ads') }) +
      chip('sale banners', { left: 790, top: 560, size: 40, in: Q("the Presidents' Day sale banners") }) +
      chip('headquarters', { left: 1130, top: 560, size: 40, in: Q('headquarters') }) +
      count({ left: 160, top: 690, from: 0, to: 420, pre: '~$', t: Q('Around $420'), dur: 1, size: 150, color: '#F2B544' }) +
      text('28¢ of every $1', { left: 760, top: 730, size: 64, color: C.gray, in: Q("That's about 28 cents") }); },
    src: MODEL });

  add("And what's left for the store?", { body: () => {
    const t = Q("And what's left for the store?");
    return text("What's left for the store?", { left: 160, top: 180, size: 70, in: t }) +
      bar({ x: 160, y: 330, w: 1600, h: 150, times: { cost: t - .2, ops: t - .2, kept: Q('About 5 cents on the dollar') }, dim: 'kept' }) +
      text('remember this number', { left: 1250, top: 230, size: 40, color: C.gray, in: Q('Remember this number') }) +
      count({ left: 160, top: 560, from: 0, to: 81, pre: '~$', t: Q('Roughly $81'), dur: 1, size: 260, color: C.lime }) +
      text('5¢ of every $1', { left: 900, top: 660, size: 70, color: C.gray, in: Q('About 5 cents on the dollar') }); },
    src: MODEL });

  add("That's it. The store everyone thinks is a scam", { body: () => {
    const t = Q("The store everyone thinks is a scam");
    return bar({ x: 160, y: 420, w: 1600, h: 150, times: { cost: t - .4, ops: t - .4, kept: t - .4 } }) +
      text('~$1,000', { left: 180, top: 320, size: 60, color: '#C9D2E6', in: t - .4 }) +
      text('~$420', { left: 1250, top: 320, size: 56, color: '#F2B544', in: t - .4 }) +
      text('$81', { left: 1650, top: 600, size: 70, color: C.lime, in: t }) +
      text('The “scam” store keeps', { left: 160, top: 160, size: 70, in: t }) +
      text('about $81.', { left: 160, top: 640, size: 120, color: C.lime, w: 900, in: Q('keeps about $81') }); },
    src: MODEL });

  add('So why does the price tag say $3,000', { body: () => {
    const t = Q('So why does the price tag say $3,000');
    return tag('$3,000', { left: 300, top: 260, w: 560, size: 150, item: 'LIST PRICE', in: t, strikeAt: Q('Because the tag is built to be cut.') + .3 }) +
      tag('$1,500', { left: 1060, top: 360, w: 520, size: 150, item: 'SALE!', bc: C.lime, in: Q('built to be cut') + .5 }) +
      text('The tag is built to be cut.', { left: 300, top: 760, size: 70, color: WARM, in: Q('Because the tag is built') }); } });

  add('Consumer Reports has said', { body: () => {
    const t = Q('Consumer Reports has said');
    return quote('Markups are big enough that stores can cut 50% or more in their frequent sales.', 'Consumer Reports (paraphrased), "The right mattress at the right price," 2016', { left: 160, top: 300, w: 1500, in: t }); },
    src: 'Consumer Reports, Feb 2016 issue' });

  add("Which is why there's a sale for Presidents' Day", { body: () => {
    const t = Q("Which is why there's a sale");
    const sale = (s, i, at) => chip(`${s} SALE`, { left: 160 + (i % 2) * 820, top: 280 + Math.floor(i / 2) * 230, size: 60, bg: RED, bd: RED, color: C.white, in: at });
    return sale("PRESIDENTS' DAY", 0, Q("Presidents' Day")) + sale('MEMORIAL DAY', 1, Q('Memorial Day')) + sale('4TH OF JULY', 2, Q('the Fourth of July')) + sale('LABOR DAY', 3, Q('and Labor Day')); } });

  add('And good luck comparing prices.', { body: () => {
    const t = Q('And good luck comparing prices.');
    return text('Good luck comparing prices.', { left: 140, top: 130, size: 70, in: t }) +
      el(bed(380), { left: 760, top: 330, in: Q('Serta, one of the biggest brands') , fx: 'pop' }) +
      tag('“Cloud Luxe”', { left: 140, top: 560, w: 560, size: 70, item: 'STORE A', bc: WARM, in: Q('give its mattresses their own showroom name') }) +
      tag('“Royal Rest”', { left: 1220, top: 560, w: 560, size: 70, item: 'STORE B (SAME BED)', bc: WARM, in: Q('The same bed can have a different name') }) +
      text('names are illustrations', { left: 760, top: 960, size: 30, color: C.gray, in: Q('The same bed can have') }); },
    src: 'Serta help center: "We allow retailers to choose and add a different showroom name"' });

  // ───────────── 04 WHO REALLY WINS ─────────────
  add("Here's the twist.", { body: chapter('04', 'Who really wins', 'The twist'), mark: false });

  add('If the store keeps only $81', { body: () => {
    const t = Q('If the store keeps only $81');
    return text('The store keeps $81…', { left: 140, top: 160, size: 70, color: C.lime, in: t }) +
      text('so why want MORE stores?', { left: 140, top: 260, size: 70, in: Q('why would anyone want more') }) +
      el(shop(360), { left: 200, top: 480, in: Q("Because the store isn't the real business."), fx: 'up' }) +
      text('→', { left: 680, top: 520, size: 160, color: C.gray, in: Q('The factory is.') }) +
      el(factory(480, WARM), { left: 900, top: 420, in: Q('The factory is.'), fx: 'pop' }) +
      text('THE FACTORY', { left: 1420, top: 560, size: 64, color: WARM, in: Q('The factory is.') + .3 }); } });

  add('In February 2025, Tempur Sealy', { body: () => {
    const t = Q('In February 2025, Tempur Sealy');
    return text('FEBRUARY 5, 2025', { left: 140, top: 140, size: 40, color: WARM, in: t, css: 'letter-spacing:.14em' }) +
      text('Tempur Sealy', { left: 140, top: 210, size: 100, in: t + .2 }) +
      text('Tempur-Pedic · Sealy · Stearns & Foster', { left: 145, top: 340, size: 44, color: C.gray, in: Q('the company behind Tempur-Pedic') }) +
      text('buys Mattress Firm for', { left: 140, top: 440, size: 64, in: Q('finished buying Mattress Firm') }) +
      count({ left: 140, top: 530, from: 0, to: 5, pre: '~$', suf: ' billion', t: Q('for about $5 billion'), dur: 1, size: 160, color: C.lime }) +
      chip('new name: Somnigroup', { left: 1150, top: 560, size: 46, in: Q('It renamed itself Somnigroup.') }); },
    src: 'Cleary Gottlieb, Feb 5 2025; Retail Dive' });

  add("So the world's biggest bedding company", { body: () => {
    const t = Q("So the world's biggest bedding company");
    return el(`<div style="width:1500px;height:620px;border:6px dashed ${WARM};border-radius:30px"></div>`, { left: 210, top: 240, in: t, fx: 'fade' }) +
      text('ONE OWNER', { left: 260, top: 180, size: 50, color: WARM, in: t, css: 'letter-spacing:.14em' }) +
      el(factory(460), { left: 300, top: 360, in: t + .3, fx: 'pop' }) + text('makes the beds', { left: 320, top: 720, size: 48, in: t + .3 }) +
      text('→', { left: 860, top: 420, size: 170, color: C.gray, in: Q("now owns America's biggest") }) +
      el(shop(420), { left: 1150, top: 380, in: Q("now owns America's biggest"), fx: 'pop' }) + text('sells the beds', { left: 1170, top: 720, size: 48, in: Q("now owns America's biggest") + .2 }); } });

  add('Look at how differently the two halves earn.', { body: () => {
    const t = Q('Look at how differently');
    const col = (x, lbl, v, c, at) => el(`<div style="position:absolute;left:0;top:${560 - v * 22}px;width:300px;height:${v * 22}px;background:${c};transform-origin:bottom;animation:growy .7s ease ${rel(at)}s both"></div>
      <div class="t" style="position:absolute;left:0;top:${560 - v * 22 - 120}px;width:300px;text-align:center;font-size:90px;color:${c};animation:fade .4s ease ${rel(at + .4)}s both">${v}¢</div>
      <div style="position:absolute;left:-60px;top:590px;width:420px;text-align:center;font-size:36px;font-weight:700;color:${C.paper};animation:fade .4s ease ${rel(at)}s both">${lbl}</div>`, { left: x, top: 220 });
    return text('Operating profit per $1 of sales, 2025', { left: 140, top: 110, size: 48, color: C.gray, in: t }) +
      col(460, 'Mattress Firm stores', 5.4, C.lime, Q('The stores kept about 5 cents')) +
      col(1160, "Tempur Sealy's N. American factories & brands", 20.5, WARM, Q("Tempur Sealy's North American factories")); },
    src: RES + ' (Tempur Sealy North America operating margin 20.5%)' });

  add('So if the store paid around $700', { body: () => {
    const t = Q('So if the store paid around $700');
    return text('If the store paid ~$700 for the bed…', { left: 140, top: 140, size: 60, in: t }) +
      box(`<div style="font-size:30px;font-weight:800;color:${C.gray};letter-spacing:.1em">STORE KEEPS</div><div style="font-size:150px;font-weight:900;color:${C.lime}">$81</div>`, { w: 640, h: 330, left: 140, top: 330, in: t + .3 }) +
      box(`<div style="font-size:30px;font-weight:800;color:${C.gray};letter-spacing:.1em">MAKER COULD KEEP</div><div style="font-size:150px;font-weight:900;color:${WARM}">~$145</div>`, { w: 640, h: 330, left: 900, top: 330, in: Q("the maker's profit on it") }) +
      stamp('ESTIMATE', { left: 1240, top: 740, in: Q('That $700 is our assumption'), size: 54, color: C.gray }) +
      text('almost double', { left: 920, top: 720, size: 56, color: WARM, in: Q('Almost double what the store kept') }); },
    src: 'Our estimate: assumed $700 store cost × 20.5% maker operating margin; ' + RES });

  add("That's why every store is worth keeping open", { body: () => {
    const t = Q("That's why every store is worth keeping open");
    return sky(t) + el(storefront({ w: 950, banner: false, beds: true }), { left: 900, top: 200, in: t, fx: 'fade', dur: .3 }) +
      text('Every store =', { left: 100, top: 200, size: 70, in: Q('Each one is a showroom.') }) +
      text('a showroom', { left: 100, top: 300, size: 100, color: WARM, w: 900, in: Q('Each one is a showroom.') }) +
      stamp('FLOOR SPACE', { left: 120, top: 560, in: Q('Floor space where you lie down'), size: 64, color: C.lime }) +
      text("for their brands, nobody else's", { left: 100, top: 760, size: 48, color: C.gray, in: Q("and nobody else's") }); } });

  add("And the plan isn't fewer stores.", { body: () => {
    const t = Q("And the plan isn't fewer stores.");
    return text("The plan isn't fewer stores.", { left: 140, top: 140, size: 70, in: t }) +
      count({ left: 140, top: 260, from: 2150, to: 2500, pre: '', suf: '+', t: Q('to more than 2,500'), dur: 1.4, size: 200, color: WARM }) +
      text('Mattress Firm stores (target)', { left: 150, top: 480, size: 50, color: C.gray, in: Q('to more than 2,500') }) +
      dots({ x: 960, y: 240, cols: 25, rows: 20, n: 500, size: 18, gap: 10, t: Q('growing from about 2,150'), c: '#5B6680', hiFrom: 430, hiTo: 500, hiC: WARM, hiAt: Q('to more than 2,500') }); },
    src: 'Somnigroup Q3 2026 earnings call (CEO Scott Thompson); 1 dot = 5 stores' });

  // ───────────── 05 PAYOFF ─────────────
  add('So, back to that empty store near you.', { body: chapter('05', 'What you should<br>actually pay', 'Back to the empty store'), mark: false });

  add("It's not a front.", { body: () => {
    const t = Q("It's not a front.");
    return sky(t) + el(storefront({ w: 850, banner: true, beds: true }), { left: 1010, top: 240, in: t, fx: 'fade', dur: .3 }) +
      stamp('NOT A FRONT', { left: 120, top: 220, in: t, size: 70, color: C.lime }) +
      text('It needs ~3 customers a day', { left: 120, top: 480, size: 54, in: Q('It needs about three customers') }) +
      [0, 1, 2].map(i => el(personIcon(WARM, 90), { left: 140 + i * 130, top: 600, in: Q('three customers a day') + i * .25, fx: 'pop' })).join(''); } });

  add('Of your $1,500, about $1,000', { body: () => {
    const t = Q('Of your $1,500');
    return text('Your $1,500', { left: 160, top: 180, size: 70, in: t }) +
      bar({ x: 160, y: 330, w: 1600, h: 150, times: { cost: Q('about $1,000 covers the bed'), ops: Q('$420 covers the people'), kept: Q("and about $81 is the store's profit") } }) +
      text('~$1,000 bed · delivery · building', { left: 160, top: 540, size: 48, color: '#C9D2E6', in: Q('about $1,000 covers the bed') }) +
      text('~$420 people · ads', { left: 160, top: 620, size: 48, color: '#F2B544', in: Q('$420 covers the people') }) +
      text('~$81 store profit', { left: 160, top: 700, size: 48, color: C.lime, in: Q("and about $81 is the store's profit") }) +
      el(factory(300, WARM), { left: 1400, top: 560, in: Q('And the company that made the bed'), fx: 'pop' }) +
      text('maker: maybe the most', { left: 1250, top: 800, size: 40, color: WARM, in: Q('may be the one making the most') }); },
    src: MODEL });

  add('What does that mean for you?', { body: () => {
    const t = Q('What does that mean for you?');
    const item = (n, s, top, at) => text(`<span style="color:${C.lime}">${n}</span>&nbsp; ${s}`, { left: 160, top, size: 64, in: at });
    return text('What it means for you', { left: 160, top: 130, size: 56, color: C.gray, in: t }) +
      item('✓', 'Never pay the number on the tag', 260, Q('Never pay the number on the tag.')) +
      item('✓', 'Compare by brand line + firmness', 400, Q("Compare beds by the brand's product line")) +
      item('✓', 'Negotiate', 540, Q('And negotiate.')) +
      text('A store that needs 3 sales today does not want you to walk out.', { left: 160, top: 720, size: 46, color: WARM, in: Q('A store that needs only three sales') }); },
    src: 'Consumer Reports (negotiate; sales of 50%+); Serta (compare by product line and comfort level)' });

  add('Now I want to know.', { body: () => {
    const t = Q('Now I want to know.');
    return sky(t) + el(storefront({ w: 1000, banner: true, beds: true }), { left: 860, top: 220, in: t, fx: 'fade', dur: .3 }) +
      box(`<div style="font-size:34px;font-weight:800;color:${C.gray}">COMMENTS</div><div style="font-size:60px;font-weight:900;color:${C.paper};line-height:1.15;margin-top:14px">How long has yours been “going out of business”?</div>`, { w: 720, left: 100, top: 260, in: Q('How long has the mattress store') }); } });

  add('Next time, the $150 a month', { body: () => {
    const t = Q('Next time, the $150 a month');
    const door = `<svg width="520" height="520" viewBox="0 0 520 520"><rect x="20" y="40" width="480" height="460" fill="#2B3654"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<rect x="40" y="${70 + i * 42}" width="440" height="30" fill="#E2483A" opacity=".85"/>`).join('')}<rect x="220" y="470" width="80" height="14" fill="#111"/></svg>`;
    return text('NEXT TIME', { left: 140, top: 180, size: 44, color: C.gray, in: t, css: 'letter-spacing:.14em' }) +
      text('$150/month', { left: 140, top: 250, size: 150, color: WARM, w: 900, in: t + .2 }) +
      text('for a storage unit.', { left: 150, top: 440, size: 70, in: Q('for a storage unit') }) +
      text("Who's really cashing it?", { left: 150, top: 560, size: 70, color: C.lime, in: Q("and who's really cashing it") }) +
      el(door, { left: 1240, top: 260, in: Q('for a storage unit'), fx: 'up' }); } });

  return S;
}
