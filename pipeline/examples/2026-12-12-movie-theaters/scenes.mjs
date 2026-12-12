// Scene list for "Movie Theaters Want Your $8 Popcorn, Not Your $10 Ticket"
// Palette: cinema at night — near-black, velvet crimson seats, marquee gold, popcorn cream; lime = money kept, red = Hollywood's cut / losses.
import { C, el, text, kicker, count, doc, stamp, line, hl } from './lib.mjs';

export default function scenes(Q, E) {
  const S = [];
  const BGC = '#0D0A0C', BG = 'radial-gradient(ellipse 90% 85% at 50% 35%, #2B1C24 0%, #0D0A0C 78%)', PANEL = '#1C1418', STEEL = '#3A2A31', VEL = '#8E1B2C', G = '#FFC845', CREAM = '#FFF1D2';
  const add = (cue, o) => S.push({ cue, bg: BG, ...o });
  const rel = (t) => Math.max(0, t - Q._s).toFixed(2);
  const chip = (s, o) => el(`<div style="display:inline-block;padding:20px 32px;border-radius:999px;background:${o.bg || PANEL};border:3px solid ${o.bd || C.dim};font-size:${o.size || 40}px;font-weight:800;color:${o.color || C.paper}">${s}</div>`, { fx: 'pop', dur: .45, ...o });
  const chapter = (n, title, sub) => () =>
    el(`<div style="width:1920px;height:1080px;background:${G}"></div>`, { left: 0, top: 0, in: Q._s, fx: 'wipe', dur: .5 }) +
    text(n, { left: 140, top: 330, size: 54, color: C.ink, w: 900, in: Q._s + .15, css: 'letter-spacing:.14em' }) +
    text(title, { left: 140, top: 420, size: 128, color: C.ink, w: 900, in: Q._s + .3 }) +
    (sub ? text(sub, { left: 144, top: 780, size: 44, color: VEL, w: 800, in: Q._s + .6 }) : '');
  const box = (html, o) => el(`<div style="width:${o.w}px;${o.h ? `height:${o.h}px;` : ''}background:${o.bg || PANEL};border-radius:14px;padding:${o.pad || 36}px;border:3px solid ${o.bd || STEEL};color:${C.paper}">${html}</div>`, { fx: 'up', ...o });

  // ── drawings (generic, no logos) ──
  const bucket = (w = 300, label = '') => `<svg width="${w}" height="${w * 1.25}" viewBox="0 0 240 300">
    ${Array.from({ length: 11 }, (_, i) => `<circle cx="${30 + i * 18}" cy="${70 - (i % 3) * 14}" r="${24 + (i % 2) * 6}" fill="${i % 3 ? CREAM : '#F7DC8C'}"/>`).join('')}
    <circle cx="80" cy="34" r="22" fill="${CREAM}"/><circle cx="150" cy="30" r="24" fill="#F7DC8C"/><circle cx="118" cy="20" r="20" fill="${CREAM}"/>
    <path d="M14 80 L226 80 L196 296 L44 296 Z" fill="${C.white}"/>
    ${[0, 1, 2, 3].map(i => `<path d="M${30 + i * 52} 80 L${56 + i * 52} 80 L${54 + i * 38} 296 L${36 + i * 38} 296 Z" fill="#D7263D"/>`).join('')}
    ${label ? `<rect x="58" y="150" width="124" height="60" rx="8" fill="${C.ink}"/><text x="120" y="192" text-anchor="middle" font-family="M" font-weight="900" font-size="34" fill="${G}">${label}</text>` : ''}</svg>`;
  const cup = (w = 170) => `<svg width="${w}" height="${w * 1.6}" viewBox="0 0 170 272"><rect x="96" y="0" width="12" height="60" fill="#E9E2D0" transform="rotate(12 102 30)"/>
    <path d="M10 40 L160 40 L140 270 L30 270 Z" fill="#2B6CB0"/><rect x="4" y="30" width="162" height="22" rx="8" fill="#E9E2D0"/><path d="M40 120 L130 120 L126 170 L44 170Z" fill="#fff" opacity=".85"/></svg>`;
  const candy = (w = 180) => `<svg width="${w}" height="${w * .9}" viewBox="0 0 180 162"><rect x="10" y="10" width="160" height="142" rx="10" fill="${G}"/><rect x="24" y="44" width="132" height="70" rx="8" fill="#6B2A9E"/><circle cx="60" cy="79" r="14" fill="#FF5B4A"/><circle cx="92" cy="79" r="14" fill="#3AA0FF"/><circle cx="124" cy="79" r="14" fill="${C.lime}"/></svg>`;
  const ticket = (price, o = {}) => el(`<div style="position:relative;width:${o.w || 620}px;height:${o.h || 300}px;background:${o.bg || G};border-radius:22px;display:flex;align-items:center;-webkit-mask:radial-gradient(circle at 0 50%,transparent 34px,#000 35px) left/51% 100% no-repeat,radial-gradient(circle at 100% 50%,transparent 34px,#000 35px) right/51% 100% no-repeat">
    <div style="position:absolute;left:${(o.w || 620) * .7}px;top:24px;bottom:24px;border-left:5px dashed ${C.ink}55"></div>
    <div style="margin-left:70px"><div style="font-size:${(o.h || 300) * .1}px;font-weight:900;letter-spacing:.2em;color:${C.ink}aa">${o.lab || 'ADMIT ONE'}</div>
    <div style="font-size:${(o.h || 300) * .38}px;font-weight:900;color:${C.ink};line-height:1">${price}</div></div>
    <div style="position:absolute;left:${(o.w || 620) * .74}px;font-size:${(o.h || 300) * .09}px;font-weight:900;color:${C.ink}99;transform:rotate(-90deg);letter-spacing:.2em">CINEMA</div></div>`, { fx: 'pop', ...o });
  const marquee = (w = 1100, word = 'NOW SHOWING', t0 = 0) => {
    const bulbs = Array.from({ length: 22 }, (_, i) => `<circle cx="${40 + i * 48}" cy="22" r="9" fill="${G}" style="animation:pulse 1s ease-in-out ${(-(i % 2) * .5).toFixed(2)}s infinite"/>`).join('');
    return `<svg width="${w}" height="${w * .5}" viewBox="0 0 1100 550">
    <rect x="0" y="0" width="1100" height="300" rx="10" fill="#2A1218"/>${bulbs}${bulbs.replace(/cy="22"/g, 'cy="278"')}
    <rect x="60" y="60" width="980" height="180" fill="${CREAM}"/><text x="550" y="178" text-anchor="middle" font-family="M" font-weight="900" font-size="92" fill="${C.ink}">${word}</text>
    <rect x="100" y="300" width="900" height="250" fill="#1A1014"/><rect x="160" y="350" width="200" height="200" fill="${G}" opacity=".55"/><rect x="450" y="350" width="200" height="200" fill="${G}" opacity=".7"/><rect x="740" y="350" width="200" height="200" fill="${G}" opacity=".55"/></svg>`;
  };
  const seats = (o) => { // rows of velvet seats facing a screen
    const { x = 0, y = 560, rows = 4, cols = 14, t, lit = [] } = o; let h = '';
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) { const i = r * cols + k;
      h += `<div class="a" style="left:${k * 132 + r * 10}px;top:${r * 120}px;width:110px;height:96px;border-radius:26px 26px 8px 8px;background:${lit.includes(i) ? G : VEL};animation:pop .3s ease ${rel(t + i * .008)}s both"></div>`; }
    return el(h, { left: x, top: y });
  };
  const reel = (w = 220, spin = true) => `<svg width="${w}" height="${w}" viewBox="0 0 220 220" style="${spin ? 'animation:spin 4s linear infinite' : ''}"><circle cx="110" cy="110" r="104" fill="#5A5F66"/><circle cx="110" cy="110" r="22" fill="#2A2E33"/>${[0, 60, 120, 180, 240, 300].map(a => `<circle cx="${110 + 62 * Math.cos(a * Math.PI / 180)}" cy="${110 + 62 * Math.sin(a * Math.PI / 180)}" r="26" fill="#2A2E33"/>`).join('')}</svg>`;
  const bldg = (label, c, w = 360) => `<div style="width:${w}px;text-align:center"><svg width="${w}" height="${w * .75}" viewBox="0 0 360 270"><rect x="20" y="70" width="320" height="200" fill="${c}"/><path d="M0 80 L180 0 L360 80Z" fill="${c}" opacity=".8"/>${[0, 1, 2, 3].map(i => `<rect x="${50 + i * 75}" y="110" width="40" height="120" fill="#00000044"/>`).join('')}</svg>
    <div style="font-size:40px;font-weight:900;color:${C.paper};margin-top:12px;letter-spacing:.06em">${label}</div></div>`;
  const people = (n, c, t, size = 34, gap = 12) => Array.from({ length: n }, (_, i) => `<div class="a" style="left:${i * (size + gap)}px;top:0;width:${size}px;height:${size * 2}px;animation:up .35s ease ${rel(t + i * .05)}s both"><div style="width:${size * .7}px;height:${size * .7}px;margin:0 auto;border-radius:50%;background:${c}"></div><div style="width:${size}px;height:${size * 1.2}px;margin-top:4px;border-radius:${size / 2}px ${size / 2}px 6px 6px;background:${c}"></div></div>`).join('');
  const coin = (s, c = C.lime, d = 120) => `<div style="width:${d}px;height:${d}px;border-radius:50%;background:${c};display:flex;align-items:center;justify-content:center;font-size:${d * .3}px;font-weight:900;color:${C.ink}">${s}</div>`;
  // a price bar split into slices; each slice appears at its own time
  const splitBar = (o) => {
    const { x = 160, y = 420, w = 1600, h = 150, total, slices } = o; let s = '', cx = 0;
    for (const sl of slices) { const sw = w * sl.v / total;
      if (sl.t !== undefined) s += `<div class="a" style="left:${cx}px;top:0;width:${sw + .5}px;height:${h}px;background:${sl.c};opacity:${sl.dim ? .3 : 1};transform-origin:left;animation:grow .6s cubic-bezier(.2,.8,.2,1) ${rel(sl.t)}s both"></div>` +
        (sl.lb ? `<div class="a" style="left:${cx + 6}px;top:${h + 22}px;width:${Math.max(sw, 200)}px;font-size:${sl.fs || 34}px;font-weight:800;color:${sl.lc || sl.c};animation:fade .4s ease ${rel(sl.t + .3)}s both">${sl.lb}</div>` : '') +
        (sl.amt ? `<div class="a" style="left:${cx}px;top:${h / 2 - 34}px;width:${sw}px;text-align:center;font-size:${sl.as || 56}px;font-weight:900;color:${sl.ac || C.ink};animation:fade .4s ease ${rel(sl.t + .35)}s both">${sl.amt}</div>` : '');
      cx += sw; }
    return el(`<div class="a" style="left:-6px;top:-6px;width:${w + 12}px;height:${h + 12}px;border:4px solid #4A3840;border-radius:8px"></div>` + s, { left: x, top: y });
  };
  const RES = 'Cinemark Holdings Q4 & FY2025 results (8-K, Feb 2026), U.S. segment; per-visit math = our estimate';
  const K10 = 'Cinemark Holdings 2025 Form 10-K';
  const SMI = 'Smithsonian Magazine, "Why Do We Eat Popcorn at the Movies?" (Oct 3 2013), citing Andrew F. Smith, Popped Culture';
  const DJ = 'Dow Jones Newswires via Fox Business, Nov 1 2017; Marketplace, Nov 7 2017';
  setCss();

  // ───────────── COLD OPEN ─────────────
  add(0, { body: () => {
    const h = Q('and the theater hands about');
    return text('AVERAGE CINEMARK TICKET · U.S. · 2025', { left: 120, top: 120, size: 34, color: C.gray, in: 0, css: 'letter-spacing:.12em' }) +
      ticket('$10.52', { left: 120, top: 200, w: 760, h: 340, in: 0, dur: .4 }) +
      el(`<div style="font-size:110px;font-weight:900;color:${C.red}">→</div>`, { left: 960, top: 290, in: h, fx: 'left' }) +
      text('to Hollywood', { left: 1140, top: 250, size: 50, color: C.gray, in: h + .2 }) +
      text('$6.10', { left: 1130, top: 310, size: 220, color: C.red, w: 900, in: Q('$6.10 of it'), fx: 'pop' }) +
      splitBar({ x: 120, y: 700, w: 1680, h: 110, total: 10.52, slices: [{ v: 6.10, c: C.red, t: Q('$6.10 of it') + .2, amt: '58%', as: 52 }, { v: 4.42, c: G, t: Q('$6.10 of it') + .4 }] }); },
    src: RES });

  add('Then you walk to the counter', { body: () => {
    const t = Q('Then you walk to the counter'), w = Q('wants');
    return el(bucket(300), { left: 1080, top: 300, in: t, fx: 'pop' }) +
      el(cup(170), { left: 1420, top: 370, in: t + .3, fx: 'pop' }) +
      el(candy(200), { left: 1620, top: 560, in: t + .6, fx: 'pop' }) +
      text('AT THE COUNTER · AVERAGE PER VISIT', { left: 120, top: 160, size: 32, color: C.gray, in: t, css: 'letter-spacing:.12em' }) +
      text('$8.30', { left: 110, top: 210, size: 260, color: G, w: 900, in: Q('and spend $8.30'), fx: 'pop' }) +
      text('popcorn · drink · candy', { left: 130, top: 500, size: 54, in: Q('on popcorn') }) +
      text(`the money they ${hl('actually want', C.lime)}`, { left: 120, top: 700, size: 84, in: Q("That's the money the theater") }) +
      el(`<div style="width:420px;height:420px;border-radius:50%;border:10px solid ${C.lime}"></div>`, { left: 1020, top: 280, in: w, fx: 'pop' }); },
    src: RES + ' (concession revenue per patron)' });

  add('Picture it', { body: () => {
    const t = Q('Picture it');
    return el(`<div style="width:1920px;height:1080px;background:linear-gradient(#141228,${BGC} 70%)"></div>`, { left: 0, top: 0, in: t, fx: 'fade' }) +
      el(marquee(1100, 'NOW SHOWING'), { left: 410, top: 280, in: t + .1, fx: 'up' }) +
      text('FRIDAY NIGHT', { left: 120, top: 110, size: 64, color: G, in: Q("It's Friday night") }) +
      text('a big multiplex off the highway', { left: 120, top: 190, size: 48, in: Q('at a big multiplex') }) +
      el(`<div style="width:1920px;height:90px;background:#1B1720"></div>`, { left: 0, top: 990, in: t, fx: 'fade' }); } });

  add('The lobby smells like butter', { body: () => {
    const t = Q('The lobby smells like butter'), l = Q('and the line for snacks');
    return text('the lobby smells like butter', { left: 120, top: 110, size: 64, color: G, in: t }) +
      box(`<div style="font-size:44px;font-weight:900;color:${G}">SNACKS</div>`, { left: 120, top: 300, w: 340, in: l, pad: 30 }) +
      el(people(17, CREAM, l + .2), { left: 500, top: 310 }) +
      box(`<div style="font-size:44px;font-weight:900;color:${C.gray}">TICKETS</div>`, { left: 120, top: 560, w: 340, in: Q('longer than the line for tickets'), pad: 30 }) +
      el(people(5, C.gray, Q('longer than the line for tickets') + .2), { left: 500, top: 570 }) +
      text(`17 vs 5 · illustration`, { left: 120, top: 820, size: 30, color: C.dim, in: l + 1 }); } });

  add('You pay for a large popcorn', { body: () => {
    const t = Q('You pay for a large popcorn');
    return el(bucket(330), { left: 260, top: 260, in: t, fx: 'pop' }) + el(cup(190), { left: 640, top: 360, in: Q('and a soda'), fx: 'pop' }) +
      el(`<div style="width:520px;background:#F4F1E6;padding:30px 34px 40px;font-family:monospace">
        <div style="font-size:26px;font-weight:800;color:#333;text-align:center;letter-spacing:.2em;margin-bottom:18px">CONCESSIONS</div>
        <div style="display:flex;justify-content:space-between;font-size:34px;font-weight:700;color:#222;margin:10px 0"><span>LG POPCORN</span><span>$ ??</span></div>
        <div style="display:flex;justify-content:space-between;font-size:34px;font-weight:700;color:#222;margin:10px 0"><span>LG SODA</span><span>$ ??</span></div></div>`, { left: 1150, top: 300, in: Q('and a soda') + .3 }) +
      text("you barely look at the price", { left: 1150, top: 620, size: 46, color: C.gray, in: Q('and you barely look') }); } });

  add('It feels like the theater is ripping', { body: () => {
    const t = Q('It feels like the theater');
    return text('It feels like a rip-off', { left: 120, top: 300, size: 120, in: t }) +
      text('…at the counter', { left: 120, top: 460, size: 90, color: C.red, in: Q('at the counter.') }) +
      el(bucket(260), { left: 1460, top: 300, in: t, fx: 'pop' }); } });

  add("It's the other way around", { body: () => {
    const t = Q("It's the other way around"), b = Q('The movie is the bait');
    return text("It's the other way around.", { left: 120, top: 140, size: 76, color: C.gray, in: t }) +
      el(reel(200), { left: 120, top: 330, in: b, fx: 'pop' }) +
      text(`The movie is the ${hl('bait', G)}.`, { left: 380, top: 380, size: 100, in: b }) +
      el(bucket(190), { left: 140, top: 600, in: Q('and the counter is the business'), fx: 'pop' }) +
      text(`The counter is the ${hl('business', C.lime)}.`, { left: 380, top: 640, size: 100, in: Q('and the counter is the business') }); } });

  add("Today we're following one night", { body: () => {
    const t = Q("Today we're following one night");
    return text('FOLLOW ONE NIGHT AT THE MOVIES', { left: 120, top: 150, size: 44, color: G, in: t, css: 'letter-spacing:.12em' }) +
      text('Cinemark', { left: 120, top: 230, size: 170, w: 900, in: Q('through Cinemark') }) +
      text('one of the biggest theater chains in the U.S.', { left: 130, top: 430, size: 50, color: C.gray, in: Q('one of the biggest theater chains') }) +
      text(`${hl('dollar', C.lime)} by ${hl('dollar', C.lime)}`, { left: 120, top: 560, size: 110, in: Q('dollar by dollar.') }) +
      el(coin('$', C.lime, 150), { left: 1500, top: 560, in: Q('dollar by dollar.'), fx: 'pop' }); } });

  add("We'll see how much Hollywood takes", { body: () => {
    const t = Q("We'll see how much Hollywood takes");
    return chip("1 · Hollywood's cut", { left: 120, top: 200, in: t, size: 54, color: C.red }) +
      chip('2 · what the popcorn really costs', { left: 120, top: 340, in: Q('what that popcorn really costs'), size: 54, color: G }) +
      chip('3 · who pays for the building', { left: 120, top: 480, in: Q('who pays for the building'), size: 54 }) +
      text('what the company keeps of your night:', { left: 120, top: 680, size: 56, color: C.gray, in: Q('And at the end') }) +
      text('?', { left: 1500, top: 600, size: 240, color: C.lime, w: 900, in: Q('the company actually keeps'), fx: 'pop' }); } });

  // ───────────── 01 HISTORY ─────────────
  add("Here's the strange part", { mark: false, body: chapter('01', 'Theaters used<br>to ban popcorn') });

  add('In the silent era', { body: () => {
    const t = Q('In the silent era');
    const carpet = `<div style="width:1920px;height:260px;background:repeating-linear-gradient(45deg,${VEL} 0 40px,#6E1422 40px 80px)"></div>`;
    return text('THE SILENT ERA', { left: 120, top: 110, size: 40, color: G, in: t, css: 'letter-spacing:.14em' }) +
      text('a classy crowd', { left: 120, top: 180, size: 90, in: Q('theaters want a classy crowd') }) +
      el(carpet, { left: 0, top: 820, in: Q('beautiful carpets'), fx: 'wipe', dur: .7 }) +
      text('beautiful carpets', { left: 120, top: 320, size: 70, color: G, in: Q('beautiful carpets') }) +
      el(bucket(200), { left: 1400, top: 420, in: Q('Food historians say'), fx: 'pop' }) +
      el(`<svg width="280" height="280" viewBox="0 0 280 280"><path d="M30 30 L250 250 M250 30 L30 250" stroke="${C.red}" stroke-width="30" stroke-linecap="round"/></svg>`, { left: 1360, top: 400, in: Q('crushed into those rugs'), fx: 'pop' }) +
      text('no popcorn on the rugs', { left: 120, top: 460, size: 56, color: C.red, in: Q('crushed into those rugs') }); },
    src: SMI });

  add('Some theaters even asked people', { body: () => {
    const t = Q('Some theaters even asked');
    return el(`<div style="width:900px;background:${CREAM};border:10px solid ${C.ink};outline:6px solid ${G};padding:50px 60px;text-align:center">
      <div style="font-size:40px;font-weight:800;color:${VEL};letter-spacing:.14em">COAT ROOM</div>
      <div style="font-size:96px;font-weight:900;color:${C.ink};line-height:1.05;margin-top:16px">CHECK YOUR<br>POPCORN HERE</div></div>`, { left: 510, top: 250, in: t + .2, fx: 'pop' }) +
      text('(paraphrased)', { left: 510, top: 760, size: 32, color: C.gray, in: t + .6 }) +
      text('like a hat', { left: 1500, top: 820, size: 56, color: G, in: Q('like a hat'), fx: 'pop' }); },
    src: SMI });

  add('Then two things change the math', { body: () => {
    const t = Q('Then two things change the math'), y = Q('In 1927, films start to talk');
    const strip = `<div style="display:flex;gap:16px;background:#222;padding:22px">${[0, 1, 2, 3, 4].map(i => `<div style="width:170px;height:120px;background:${i === 2 ? G : '#555'}"></div>`).join('')}</div>`;
    return text('two things change the math', { left: 120, top: 110, size: 60, color: C.gray, in: t }) +
      count({ from: 1915, to: 1927, comma: false, size: 220, color: G, t: y, left: 120, top: 210, dur: 1 }) +
      text('films start to talk', { left: 130, top: 460, size: 70, in: Q('films start to talk') }) +
      el(strip, { left: 980, top: 250, in: y + .2, fx: 'left' }) +
      text('no title cards to read', { left: 130, top: 580, size: 52, color: C.gray, in: Q('read the title cards') }) +
      text(`→ ${hl('90 million', G)} a week by 1930`, { left: 130, top: 720, size: 64, in: Q('and the crowds get much bigger') }) +
      el(people(14, CREAM, Q('and the crowds get much bigger') + .2, 40, 14), { left: 130, top: 840 }); },
    src: SMI });

  add('Then comes the Great Depression', { body: () => {
    const t = Q('Then comes the Great Depression');
    return el(`<div style="width:1920px;height:1080px;background:#16130F"></div>`, { left: 0, top: 0, in: t, fx: 'fade' }) +
      text('THE GREAT', { left: 120, top: 300, size: 160, color: C.gray, w: 900, in: t + .1 }) +
      text('DEPRESSION', { left: 120, top: 460, size: 160, color: CREAM, w: 900, in: t + .3 }) +
      text('1930s', { left: 1500, top: 330, size: 90, color: G, in: t + .5 }); } });

  add('People are broke', { body: () => {
    const t = Q('People are broke');
    const bag = `<svg width="260" height="340" viewBox="0 0 260 340">${Array.from({ length: 7 }, (_, i) => `<circle cx="${50 + i * 26}" cy="${60 - (i % 2) * 18}" r="26" fill="${CREAM}"/>`).join('')}<path d="M30 70 L230 70 L210 330 L50 330Z" fill="#E9DEC4"/><path d="M30 70 L230 70" stroke="#C9B98F" stroke-width="10"/></svg>`;
    return text('people are broke', { left: 120, top: 150, size: 80, color: C.gray, in: t }) +
      text('a movie is still cheap', { left: 120, top: 270, size: 80, in: Q('but a movie is still cheap') }) +
      el(bag, { left: 1250, top: 260, in: Q('a bag of popcorn'), fx: 'pop' }) +
      text(`a bag: ${hl('5¢–10¢', G)}`, { left: 120, top: 520, size: 120, in: Q('five to ten cents') }); },
    src: SMI });

  add('Street vendors push', { body: () => {
    const t = Q('Street vendors push');
    const cart = `<svg width="420" height="420" viewBox="0 0 420 420"><rect x="60" y="60" width="300" height="220" rx="10" fill="#B8332F"/><rect x="90" y="90" width="240" height="150" fill="#FFF6DC" opacity=".9"/>${Array.from({ length: 12 }, (_, i) => `<circle cx="${110 + (i % 6) * 40}" cy="${200 - Math.floor(i / 6) * 40}" r="18" fill="${CREAM}"/>`).join('')}<path d="M180 60 L180 20 L240 20" stroke="#888" stroke-width="10" fill="none"/><circle cx="120" cy="330" r="50" fill="#333"/><circle cx="300" cy="330" r="50" fill="#333"/><rect x="40" y="280" width="340" height="16" fill="#6B1F1C"/></svg>`;
    return el(marquee(820, 'TALKIES'), { left: 1020, top: 250, in: t, fx: 'fade' }) +
      el(cart, { left: 380, top: 470, in: t + .2, fx: 'left' }) +
      text('steam popcorn carts', { left: 120, top: 140, size: 72, color: G, in: t }) +
      text('right up to the doors', { left: 120, top: 240, size: 56, in: Q('right up to the theater doors') }); },
    src: SMI + '; first steam popcorn machine: Charles Cretors, 1885' });

  add('At first, the owners charge the vendors', { body: () => {
    const t = Q('At first, the owners charge');
    return el(bldg('THEATER OWNER', VEL, 380), { left: 1300, top: 300, in: t, fx: 'up' }) +
      box(`<div style="font-size:40px;font-weight:900;color:${CREAM}">VENDOR</div><div style="font-size:30px;font-weight:700;color:${C.gray};margin-top:8px">sells in the lobby</div>`, { left: 140, top: 380, w: 420, in: t + .2 }) +
      el(`<div style="width:600px;height:10px;background:${G}"></div><div style="position:absolute;right:-20px;top:-28px;font-size:60px;color:${G};font-weight:900">▶</div>`, { left: 620, top: 470, in: Q('a daily fee'), fx: 'wipe' }) +
      text('daily fee', { left: 760, top: 380, size: 56, color: G, in: Q('a daily fee') }) +
      text('“lobby privileges”', { left: 140, top: 160, size: 72, in: Q('to sell in the lobby') }); },
    src: SMI });

  add('Then they realize', { body: () => {
    const t = Q('Then they realize');
    return box(`<div style="font-size:40px;font-weight:900;color:${C.gray};position:relative;display:inline-block">VENDOR<div style="position:absolute;left:0;top:45%;height:8px;background:${C.red};width:0;animation:strike .4s ease ${rel(Q('cut out the vendor'))}s both"></div></div>`, { left: 140, top: 380, w: 420, in: t }) +
      el(bldg('THEATER OWNER', VEL, 380), { left: 1300, top: 300, in: t, fx: 'fade' }) +
      el(bucket(220), { left: 900, top: 360, in: Q('sell it themselves'), fx: 'pop' }) +
      stamp('CUT OUT THE MIDDLEMAN', { left: 120, top: 690, in: Q('sell it themselves') + .3, size: 64, color: G }); },
    src: SMI });

  add('One Dallas theater chain', { body: () => {
    const t = Q('One Dallas theater chain'), two = Q('Two years later'), red = Q('The five fancy ones');
    let g = '';
    for (let i = 0; i < 85; i++) { const fancy = i >= 80, r = Math.floor(i / 17), k = i % 17;
      g += `<div class="a" style="left:${k * 62}px;top:${r * 62}px;width:48px;height:48px;border-radius:6px;background:${fancy ? '#7A5BC7' : G};animation:pop .3s ease ${rel(t + .2 + i * .012)}s both"></div>`;
      if (!fancy) g += `<div class="a" style="left:${k * 62}px;top:${r * 62}px;width:48px;height:48px;border-radius:6px;background:${C.lime};animation:fade .3s ease ${rel(two + .4 + i * .01)}s both"></div>`;
      else g += `<div class="a" style="left:${k * 62}px;top:${r * 62}px;width:48px;height:48px;border-radius:6px;background:${C.red};animation:fade .3s ease ${rel(red + .2)}s both"></div>`; }
    return text('A DALLAS CHAIN · AS TOLD BY HISTORIAN ANDREW F. SMITH', { left: 120, top: 110, size: 30, color: C.gray, in: t, css: 'letter-spacing:.1em' }) +
      el(g, { left: 120, top: 200 }) +
      text(`${hl('80', G)} theaters: popcorn machines`, { left: 120, top: 560, size: 56, in: Q('about 80 of its theaters') }) +
      text(`${hl('5', '#A98BF0')} fanciest: no popcorn`, { left: 120, top: 640, size: 56, in: Q('but keeps them out') }) +
      text('2 YEARS LATER', { left: 1280, top: 200, size: 50, color: C.gray, in: two }) +
      text('↑ more money', { left: 1280, top: 280, size: 70, color: C.lime, in: Q('are making more money') }) +
      text('↓ in the red', { left: 1280, top: 380, size: 70, color: C.red, in: red }); },
    src: SMI + ' (chain not named)' });

  add('By 1945', { body: () => {
    const t = Q('By 1945');
    return text('1945', { left: 120, top: 140, size: 200, color: G, w: 900, in: t, fx: 'pop' }) +
      el(`<svg width="520" height="520" viewBox="0 0 520 520"><circle cx="260" cy="260" r="230" fill="${STEEL}"/><path d="M260 260 L260 30 A230 230 0 0 1 260 490Z" fill="${G}" style="transform-origin:260px 260px;animation:pop .6s ease ${rel(Q('more than half') + .1)}s both"/></svg>`, { left: 1250, top: 260, in: Q('more than half'), fx: 'fade' }) +
      text(hl('more than half', G), { left: 120, top: 420, size: 96, in: Q('more than half') }) +
      text("of America's popcorn", { left: 120, top: 540, size: 66, in: Q('more than half') + .2 }) +
      text('is eaten at the movies', { left: 120, top: 630, size: 66, in: Q('is eaten at the movies') }); },
    src: SMI });

  add('Theaters even start advertising', { body: () => {
    const t = Q('Theaters even start advertising'), y = Q('In 1957, a cartoon ad');
    const dance = Array.from({ length: 5 }, (_, i) => `<div class="a" style="left:${i * 150}px;top:0;animation:pulse .8s ease-in-out ${(-i * .16).toFixed(2)}s infinite">${i % 2 ? cup(80) : candy(100)}</div>`).join('');
    return el(`<div style="width:1300px;height:640px;background:#EDE6D3;border:16px solid #2B2024"></div>`, { left: 310, top: 120, in: t, fx: 'fade' }) +
      text('snacks, on the screen', { left: 380, top: 170, size: 60, color: C.ink, in: t + .2 }) +
      text('1957', { left: 380, top: 270, size: 120, color: VEL, w: 900, in: y }) +
      text('“Let’s All Go to the Lobby”', { left: 380, top: 410, size: 64, color: C.ink, in: Q("called Let's All Go to the Lobby") }) +
      el(dance, { left: 560, top: 540, in: Q('with dancing snacks') , fx: 'fade' }) +
      chip('National Film Registry', { left: 380, top: 850, in: Q("It's now in the National Film Registry"), size: 44, color: G }) +
      text('part of the show', { left: 1100, top: 860, size: 60, color: C.lime, in: Q('part of the show') }); },
    src: SMI + '; Library of Congress National Film Registry (added 2000)' });

  add('Cinemark comes much later', { body: () => {
    const t = Q('Cinemark comes much later');
    return el(`<svg width="1300" height="820" viewBox="0 0 1300 820"><path d="${mapNation()}" fill="${PANEL}" stroke="${C.dim}" stroke-width="2"/><path d="${mapState('Texas')}" fill="${VEL}" style="animation:fade .6s ease ${rel(Q('out of Texas'))}s both"/></svg>`, { left: 560, top: 180, in: t, fx: 'fade' }) +
      text('1984', { left: 120, top: 180, size: 200, color: G, w: 900, in: Q('It opens its first U.S. theater') }) +
      text('first U.S. theater', { left: 130, top: 420, size: 60, in: Q('It opens its first U.S. theater') + .2 }) +
      text('Texas', { left: 130, top: 510, size: 60, color: G, in: Q('out of Texas') }); },
    src: K10 });

  add('Today it runs 303 theaters', { body: () => {
    const t = Q('Today it runs 303 theaters');
    return text('CINEMARK · U.S. · END OF 2025', { left: 120, top: 110, size: 34, color: C.gray, in: t, css: 'letter-spacing:.12em' }) +
      count({ to: 303, size: 200, color: G, t: t + .2, left: 120, top: 170 }) + text('theaters', { left: 130, top: 390, size: 50, in: t + .4 }) +
      count({ to: 4241, size: 200, color: CREAM, t: Q('with 4,241 screens'), left: 700, top: 170 }) + text('screens', { left: 710, top: 390, size: 50, in: Q('with 4,241 screens') + .2 }) +
      text('HQ: Plano, Texas', { left: 1400, top: 250, size: 50, color: C.gray, in: Q('still based in Plano') }) +
      count({ to: 120.3, dec: 1, size: 200, color: C.lime, t: Q('In 2025, its U.S. theaters sold'), left: 120, top: 520, suf: 'M' }) +
      text('visits in 2025', { left: 130, top: 740, size: 60, in: Q('million visits') }) +
      text('same deal as the 1930s owners', { left: 900, top: 620, size: 56, color: G, in: Q('And it runs on the same deal') }); },
    src: K10 + '; ' + RES });

  // ───────────── 02 WHO OWNS YOUR TICKET ─────────────
  add('When you buy a ticket', { mark: false, body: chapter('02', 'Who owns<br>your ticket?') });

  add("Mostly, you're not", { body: () => {
    const t = Q("Mostly, you're not");
    return ticket('$10.52', { left: 120, top: 260, w: 700, h: 320, in: t - .3 }) +
      el(`<div style="font-size:84px;font-weight:900;color:${C.gray};position:relative;display:inline-block">THE THEATER<div style="position:absolute;left:0;top:45%;height:10px;background:${C.red};width:0;animation:strike .4s ease ${rel(t + .3)}s both"></div></div>`, { left: 960, top: 300, in: t - .2 }) +
      el(bldg('STUDIO', '#3B4A6B', 300), { left: 1000, top: 520, in: Q('Theaters rent each movie'), fx: 'up' }) +
      el(reel(160), { left: 1420, top: 600, in: Q('Theaters rent each movie') + .2, fx: 'pop' }) +
      text('RENT = a cut of every ticket', { left: 120, top: 720, size: 58, color: G, in: Q('and the rent is a cut') }); } });

  add('Cinemark says most of its film deals', { body: () => {
    const t = Q('Cinemark says most of its film deals');
    return doc({ issuer: 'Cinemark Holdings, Inc.', date: 'FY2025', kind: 'FORM 10-K', title: 'Film Rentals', w: 1050,
      lines: ['“The majority of film rental rates are negotiated', 'on a sliding scale formula.”'], hlIdx: 1, hlAt: Q('a sliding scale') , left: 120, top: 200, in: t }) +
      text('a % of the box office,<br>set in advance', { left: 1250, top: 330, size: 46, color: G, in: Q('a percentage of the box office') }); },
    src: K10 + ', Item 1' });

  add('A 2017 Dow Jones report', { body: () => {
    const t = Q('A 2017 Dow Jones report');
    const bar = (lb, v, c, tt, x) => el(`<div style="position:relative;width:260px;height:520px"><div style="position:absolute;bottom:0;width:260px;height:${520 * v / 100}px;background:${c};transform-origin:bottom;animation:growy .8s cubic-bezier(.2,.8,.2,1) ${rel(tt)}s both"></div><div style="position:absolute;bottom:${520 * v / 100 + 16}px;width:260px;text-align:center;font-size:66px;font-weight:900;color:${c};animation:fade .4s ease ${rel(tt + .5)}s both">~${v}%</div><div style="position:absolute;top:540px;width:340px;margin-left:-40px;text-align:center;font-size:34px;font-weight:800;color:${C.paper};animation:fade .4s ease ${rel(tt)}s both">${lb}</div></div>`, { left: x, top: 260 });
    return text('SHARE OF TICKET SALES TO THE STUDIO', { left: 120, top: 120, size: 34, color: C.gray, in: t, css: 'letter-spacing:.12em' }) +
      bar('typical release', 55, '#D96B5F', Q('about 55% to the studio'), 220) +
      bar('big hits', 60, C.red, Q('around 60% on big hits'), 620) +
      ticket('$10.52', { left: 1150, top: 620, w: 560, h: 240, in: t + .1 }) +
      text('…and one movie asked for more', { left: 1060, top: 420, size: 54, color: G, in: Q('And for one movie') }); },
    src: DJ });

  add("In late 2017, Disney's terms", { body: () => {
    const t = Q("In late 2017, Disney's terms");
    return text('STAR WARS: THE LAST JEDI · 2017 · AS REPORTED', { left: 120, top: 110, size: 34, color: C.gray, in: t, css: 'letter-spacing:.1em' }) +
      count({ from: 0, to: 65, suf: '%', size: 260, color: C.red, t: t + .1, dur: Math.max(1.4, Q('were reported at about 65%') - t), left: 120, top: 180 }) +
      text('of ticket sales to Disney', { left: 130, top: 470, size: 56, in: Q('were reported at about 65%') + .2 }) +
      box(`<div style="font-size:34px;font-weight:800;color:${C.gray}">BIGGEST ROOM</div><div style="font-size:80px;font-weight:900;color:${G}">4 weeks</div>`, { left: 1100, top: 200, w: 620, in: Q('Theaters also had to keep it') }) +
      box(`<div style="font-size:34px;font-weight:800;color:${C.gray}">BREAK THE RULES</div><div style="font-size:80px;font-weight:900;color:${C.red}">+5%</div>`, { left: 1100, top: 470, w: 620, in: Q('Break the rules') }) +
      text('small theaters: “a burden”', { left: 120, top: 640, size: 60, color: C.gray, in: Q('Small theaters called the terms') }); },
    src: DJ });

  add('So the thing you think', { body: () => {
    const t = Q('So the thing you think');
    return el(reel(260), { left: 160, top: 300, in: Q('the movie'), fx: 'pop' }) +
      text('the movie', { left: 480, top: 330, size: 90, in: Q('the movie') }) +
      text('= what it barely profits from', { left: 480, top: 450, size: 60, color: C.red, in: Q('is the one thing') }) +
      el(bucket(220), { left: 1500, top: 620, in: Q('What it really needs from you'), fx: 'pop' }) +
      text(`what it needs: a reason to walk past the ${hl('counter', C.lime)}`, { left: 160, top: 760, size: 54, in: Q('is a reason to walk past') }); } });

  // ───────────── 03 FOLLOW ONE NIGHT ─────────────
  add("So let's follow the money", { mark: false, body: chapter('03', 'Follow one<br>night out', 'Cinemark U.S. · full year 2025') });

  add("We used Cinemark's own full-year results", { body: () => {
    const t = Q("We used Cinemark's own");
    const row = (a, b, c = C.paper) => `<div style="display:flex;justify-content:space-between;font-size:38px;font-weight:700;color:${c};margin:10px 0"><span>${a}</span><span>${b}</span></div>`;
    return box(`<div style="font-size:26px;font-weight:800;color:${C.gray};letter-spacing:.12em;margin-bottom:16px">CINEMARK U.S. · 2025 · $ MILLIONS</div>` +
      row('Tickets', '1,266.0') + row('Concessions', '998.2') + row('Ads, fees, other', '238.0') + row('Film rent + advertising', '733.8', C.red) + row('Concession supplies', '188.3') +
      row('Wages', '342.3') + row('Leases', '244.8') + row('Utilities + other', '377.5'), { left: 120, top: 160, w: 900, in: t }) +
      text('÷', { left: 1120, top: 330, size: 200, color: G, in: Q('divided it by') }) +
      count({ to: 120.3, dec: 1, suf: 'M', size: 150, color: G, t: Q('the 120.3 million visits'), left: 1260, top: 360 }) +
      text('visits', { left: 1270, top: 530, size: 50, in: Q('the 120.3 million visits') + .3 }) +
      stamp('ESTIMATE', { left: 1240, top: 700, in: Q('This is a rough model'), size: 80, color: G }); },
    src: RES });

  add('One honest catch first', { body: () => {
    const t = Q('One honest catch first');
    return text('one honest catch', { left: 120, top: 110, size: 70, color: G, in: t }) +
      box(`<div style="font-size:44px;font-weight:900">popcorn + soda + candy</div><div style="font-size:32px;color:${C.gray};margin-top:10px;font-weight:700">one line, not split</div>`, { left: 120, top: 250, w: 760, in: Q("Cinemark doesn't split popcorn") }) +
      box(`<div style="font-size:44px;font-weight:900">film rent + its own ads</div><div style="font-size:32px;color:${C.gray};margin-top:10px;font-weight:700">also one line</div>`, { left: 960, top: 250, w: 760, in: Q('and its film rent line also includes') }) +
      el(bucket(220), { left: 160, top: 560, in: Q('We tried to find the cost'), fx: 'pop' }) +
      text('cost of one bucket?', { left: 460, top: 620, size: 70, in: Q('We tried to find the cost') }) +
      text('no filing gives it', { left: 460, top: 720, size: 60, color: C.red, in: Q('no filing gives it') }); },
    src: K10 });

  add('Start with the ticket', { body: () => {
    const t = Q('Start with the ticket'), f = Q('Film rent and advertising come to'), k = Q('The theater is left with about');
    return text('THE TICKET', { left: 160, top: 160, size: 44, color: C.gray, in: t, css: 'letter-spacing:.14em' }) +
      text('$10.52', { left: 150, top: 210, size: 150, color: G, w: 900, in: Q('$10.52.') }) +
      splitBar({ x: 160, y: 470, w: 1600, h: 160, total: 10.52, slices: [
        { v: 6.10, c: C.red, t: f, lb: 'film rent + advertising', amt: '$6.10', ac: C.white },
        { v: 4.42, c: C.lime, t: k, lb: 'left for the theater', amt: '$4.42' }] }) +
      text('58% gone', { left: 1240, top: 250, size: 110, color: C.red, in: Q("That's 58% of the ticket") }) +
      text('before the lights go down', { left: 1240, top: 370, size: 40, color: C.gray, in: Q('before anyone turns on the lights') }); },
    src: RES });

  add('Now the counter', { body: () => {
    const t = Q('Now the counter'), f = Q('The popcorn, the cups'), k = Q('So the counter leaves about');
    return text('THE COUNTER', { left: 160, top: 160, size: 44, color: C.gray, in: t, css: 'letter-spacing:.14em' }) +
      text('$8.30', { left: 150, top: 210, size: 150, color: G, w: 900, in: Q('$8.30.') }) +
      splitBar({ x: 160, y: 470, w: 1600 * 8.30 / 10.52, h: 160, total: 8.30, slices: [
        { v: 1.57, c: C.gray, t: f, lb: 'the food itself', amt: '$1.57' },
        { v: 6.73, c: C.lime, t: k, lb: 'left for the theater', amt: '$6.73' }] }) +
      text('under 19%', { left: 1240, top: 250, size: 110, color: CREAM, in: Q("That's under 19%") }) +
      text('remember: $6.73', { left: 1300, top: 800, size: 54, color: C.lime, in: Q('Remember that number'), fx: 'pop' }); },
    src: RES + ' (concession supplies)' });

  add("That's not a secret inside the industry", { body: () => {
    const t = Q("That's not a secret inside");
    return text('not a secret', { left: 120, top: 120, size: 70, color: C.gray, in: t }) +
      el(bucket(170), { left: 1640, top: 30, in: t + .1, fx: 'pop' }) +
      box(`<div style="font-size:30px;font-weight:800;color:${C.gray}">TIME, 2012 (via Smithsonian)</div><div style="font-size:96px;font-weight:900;color:${G}">~85%</div><div style="font-size:34px;font-weight:700">profit on concessions</div>`, { left: 120, top: 280, w: 760, in: Q('Back in 2012, Time put') }) +
      box(`<div style="font-size:30px;font-weight:800;color:${C.gray}">CINEMARK U.S., 2025</div><div style="font-size:96px;font-weight:900;color:${C.lime}">~81%</div><div style="font-size:34px;font-weight:700">left after food costs</div>`, { left: 980, top: 280, w: 760, in: Q("Cinemark's own cost line says") }) +
      text('13 years later', { left: 980, top: 720, size: 50, color: C.gray, in: Q('thirteen years later') }); },
    src: SMI + '; ' + RES });

  add('Look at those two side by side', { body: () => {
    const t = Q('Look at those two side by side'), m = Q('but the snacks leave the theater');
    const col = (x, lb, paid, kept, tt) => el(`<div style="position:relative;width:420px;height:560px">
      <div style="position:absolute;bottom:0;left:0;width:180px;height:${paid * 40}px;background:${G};opacity:.55;transform-origin:bottom;animation:growy .7s ease ${rel(tt)}s both"></div>
      <div style="position:absolute;bottom:${paid * 40 + 12}px;left:0;width:180px;text-align:center;font-size:44px;font-weight:900;color:${G};animation:fade .4s ease ${rel(tt + .4)}s both">$${paid.toFixed(2)}</div>
      <div style="position:absolute;bottom:0;left:220px;width:180px;height:${kept * 40}px;background:${C.lime};transform-origin:bottom;animation:growy .7s ease ${rel(m)}s both"></div>
      <div style="position:absolute;bottom:${kept * 40 + 12}px;left:220px;width:180px;text-align:center;font-size:44px;font-weight:900;color:${C.lime};animation:fade .4s ease ${rel(m + .4)}s both">$${kept.toFixed(2)}</div>
      <div style="position:absolute;top:580px;width:420px;text-align:center;font-size:40px;font-weight:900;color:${C.paper}">${lb}</div></div>`, { left: x, top: 150 });
    return col(160, 'TICKET', 10.52, 4.42, t) + col(700, 'COUNTER', 8.30, 6.73, t + .3) +
      text(`${hl('■', G)} you paid  ${hl('■', C.lime)} theater keeps`, { left: 160, top: 90, size: 34, in: t }) +
      chip('ads before the movie', { left: 1250, top: 200, in: Q('ads before the movie'), size: 38 }) +
      chip('game rooms', { left: 1250, top: 320, in: Q('game rooms'), size: 38 }) +
      chip('online fees', { left: 1250, top: 440, in: Q('and online fees'), size: 38 }) +
      text('+$1.98', { left: 1260, top: 560, size: 130, color: C.lime, w: 900, in: Q('That adds about $1.98'), fx: 'pop' }) +
      text('per visit', { left: 1270, top: 710, size: 44, color: C.gray, in: Q('That adds about $1.98') + .2 }); },
    src: RES + '; other revenue mix: ' + K10 });

  add('So the theater has about $13.13', { body: () => {
    const t = Q('So the theater has about $13.13');
    return text('LEFT TO RUN THE BUILDING', { left: 160, top: 150, size: 40, color: C.gray, in: t, css: 'letter-spacing:.12em' }) +
      text('$13.13', { left: 150, top: 200, size: 150, color: C.lime, w: 900, in: t }) +
      splitBar({ x: 160, y: 470, w: 1600, h: 160, total: 13.13, slices: [
        { v: 2.85, c: '#5B8DEF', t: Q('Staff wages take about'), lb: 'staff', amt: '$2.85' },
        { v: 2.03, c: VEL, t: Q('Rent to the landlord'), lb: 'landlord', amt: '$2.03', ac: C.white },
        { v: 3.14, c: '#7A6A72', t: Q('Power, repairs, cleaning'), lb: 'power, repairs…', amt: '$3.14' },
        { v: 1.27, c: STEEL, t: Q('Head office and other costs'), lb: 'HQ (est.)', lc: C.gray, amt: '$1.27', ac: C.white, as: 44 },
        { v: 3.84, c: C.lime, t: Q('Head office and other costs') + 1.6, amt: '$3.84' }] }); },
    src: RES + '; HQ = gap to U.S. adjusted EBITDA (our estimate)' });

  add('That leaves about $3.84', { body: () => {
    const t = Q('That leaves about $3.84'), w = Q('Then the screens, seats and projectors'), i = Q('Interest on its debt'), y = Q("And at the end of the year");
    return text('$3.84', { left: 120, top: 150, size: 150, color: C.lime, w: 900, in: t }) +
      text('before wear, interest and taxes', { left: 130, top: 330, size: 44, color: C.gray, in: Q('before the building wears out') }) +
      chip('− $1.05 wear on screens, seats', { left: 120, top: 460, in: w, size: 40, color: C.red }) +
      chip('− 74¢ interest', { left: 120, top: 580, in: i, size: 40, color: C.red }) +
      el(bldg('THE BUILDING', VEL, 420), { left: 1250, top: 260, in: w, fx: 'up' }); },
    src: RES + '; consolidated D&A $201.9M, interest $142.3M (our per-visit math)' });

  add('And at the end of the year', { body: () => {
    const y = Q('And at the end of the year');
    return text('CINEMARK · WHOLE COMPANY · 2025', { left: 120, top: 140, size: 36, color: C.gray, in: y, css: 'letter-spacing:.12em' }) +
      count({ to: 138.2, dec: 1, pre: '$', suf: 'M', size: 130, color: G, t: y + .1, dur: Math.max(1.4, Q('kept $138.2 million') - y), left: 120, top: 220 }) +
      text('profit', { left: 130, top: 370, size: 50, in: Q('kept $138.2 million') + .3 }) +
      text('÷ 193M visits', { left: 120, top: 470, size: 90, in: Q('on 193 million visits') }) +
      text('incl. Latin America', { left: 130, top: 590, size: 36, color: C.gray, in: Q('on 193 million visits') + .3 }) +
      text('72¢', { left: 1100, top: 260, size: 340, color: C.lime, w: 900, in: Q('a visit.'), fx: 'pop' }) +
      text('kept per visit', { left: 1140, top: 640, size: 56, in: Q('a visit.') + .3 }); },
    src: RES + '; consolidated net income attributable $138.2M, attendance 193.0M' });

  // ───────────── 04 TWIST ─────────────
  add('So if the ticket barely pays', { mark: false, body: chapter('04', 'Why they want<br>you in the seat') });

  add('Because a seat is a customer', { body: () => {
    const t = Q('Because a seat is a customer');
    return seats({ x: 140, y: 560, rows: 3, cols: 7, t, lit: [10] }) +
      el(`<div style="width:540px;height:12px;background:${G}"></div><div style="position:absolute;right:-20px;top:-30px;font-size:64px;color:${G};font-weight:900">▶</div>`, { left: 1100, top: 700, in: t + .5, fx: 'wipe' }) +
      el(bucket(240), { left: 1600, top: 520, in: t + .9, fx: 'pop' }) +
      text(`a seat = a customer at the ${hl('counter', C.lime)}`, { left: 140, top: 220, size: 80, in: t }); } });

  add('And the counter keeps growing', { body: () => {
    const t = Q('And the counter keeps growing');
    return text('CINEMARK U.S. · 2024 → 2025', { left: 120, top: 120, size: 36, color: C.gray, in: t, css: 'letter-spacing:.12em' }) +
      box(`<div style="font-size:34px;font-weight:800;color:${C.gray}">TICKET</div><div style="font-size:80px;font-weight:900;color:${G}">$10.03 → $10.52</div><div style="font-size:44px;font-weight:800">+49¢</div>`, { left: 120, top: 200, w: 820, in: t + .2 }) +
      box(`<div style="font-size:34px;font-weight:800;color:${C.gray}">COUNTER, PER VISIT</div><div style="font-size:80px;font-weight:900;color:${C.lime}">$7.89 → $8.30</div><div style="font-size:44px;font-weight:800">+41¢ · record</div>`, { left: 1000, top: 200, w: 820, in: Q('Spending at the counter rose') }) +
      chip('price increases', { left: 120, top: 620, in: Q('Cinemark credits price increases'), size: 44 }) +
      chip('more people buying', { left: 560, top: 620, in: Q('more people buying'), size: 44 }) +
      chip('more merchandise', { left: 1080, top: 620, in: Q('and more merchandise'), size: 44 }); },
    src: RES + '; drivers per ' + K10 });

  add('Cinemark sells a subscription', { body: () => {
    const t = Q('Cinemark sells a subscription');
    return el(`<div style="width:640px;height:400px;border-radius:28px;background:linear-gradient(135deg,${VEL},#3A0C16);padding:44px;box-shadow:0 30px 0 rgba(0,0,0,.3)">
      <div style="font-size:30px;font-weight:800;color:${G};letter-spacing:.16em">MONTHLY PLAN</div><div style="font-size:84px;font-weight:900;color:${C.white};margin-top:20px">Movie Club</div>
      <div style="font-size:30px;font-weight:700;color:${CREAM};margin-top:90px">MEMBER · 0000 0000</div></div>`, { left: 120, top: 200, in: t, fx: 'pop' }) +
      text('$10.99', { left: 880, top: 160, size: 150, color: G, w: 900, in: Q('In Texas') }) + text('/month in Texas', { left: 1430, top: 230, size: 44, in: Q('In Texas') + .2 }) +
      text('up to $12.99 elsewhere', { left: 890, top: 330, size: 44, color: C.gray, in: Q('up to $12.99') }) +
      chip('1 two-D ticket a month', { left: 890, top: 440, in: Q('You get one two-D ticket'), size: 40 }) +
      chip('no online fees', { left: 890, top: 550, in: Q('no online fees'), size: 40 }) +
      chip('20% off concessions', { left: 1270, top: 550, in: Q('and 20% off concessions'), size: 40, color: C.lime }) +
      text('+ tax · prices Dec 2026', { left: 890, top: 680, size: 32, color: C.gray, in: Q('up to $12.99') + .3 }); },
    src: 'cinemark.com/movieclub & Movie Club FAQ (Dec 2026 prices, before tax)' });

  add('Nearly 1.5 million people pay for it', { body: () => {
    const t = Q('Nearly 1.5 million people pay for it'), b = Q('and they bring in about');
    return count({ to: 1.5, dec: 1, pre: '~', suf: 'M', size: 200, color: CREAM, t, left: 120, top: 220 }) +
      text('Movie Club members', { left: 130, top: 450, size: 56, in: t + .3 }) +
      el(`<svg width="520" height="520" viewBox="0 0 520 520"><circle cx="260" cy="260" r="230" fill="${STEEL}"/><path d="M260 260 L260 30 A230 230 0 0 1 478.7 331Z" fill="${C.lime}" style="transform-origin:260px 260px;animation:pop .6s ease ${rel(b + .2)}s both"/></svg>`, { left: 1180, top: 220, in: b, fx: 'fade' }) +
      text(`~${hl('30%', C.lime)} of Cinemark's U.S. box office`, { left: 120, top: 640, size: 64, in: b }); },
    src: K10 });

  add("Read that deal again", { body: () => {
    const t = Q("Read that deal again");
    return text("from the theater's side", { left: 120, top: 120, size: 64, color: C.gray, in: t }) +
      ticket('TICKET', { left: 120, top: 260, w: 560, h: 240, in: t + .1 }) +
      text('→ mostly the studio', { left: 720, top: 330, size: 64, color: C.red, in: Q('mostly to the studio') }) +
      text('COUNTER AT 20% OFF · OUR MATH', { left: 120, top: 600, size: 32, color: C.gray, in: Q('The discount is on the popcorn') , css: 'letter-spacing:.1em' }) +
      text(`$8.30 → $6.64 − $1.57 food = ${hl('~$5.07 left', C.lime)}`, { left: 120, top: 660, size: 66, in: Q('because the popcorn still makes money') }); },
    src: RES + ' (our estimate)' });

  add('And the ads before the trailers', { body: () => {
    const t = Q('And the ads before the trailers');
    return el(`<div style="width:1100px;height:560px;background:#EDE6D3;border:16px solid #2B2024;display:flex;align-items:center;justify-content:center"><div style="font-size:150px;font-weight:900;color:${C.ink};margin-top:-120px">AD</div></div>`, { left: 410, top: 100, in: t, fx: 'fade' }) +
      seats({ x: 200, y: 760, rows: 2, cols: 12, t }) +
      text('screen ads: their own business', { left: 120, top: 40, size: 50, color: G, in: t + .3 }) +
      box(`<div style="font-size:34px;font-weight:800;color:${C.gray}">DEAL WITH NATIONAL CINEMEDIA</div><div style="font-size:84px;font-weight:900;color:${C.lime}">→ 2041</div>`, { left: 1180, top: 700, w: 640, in: Q('through a deal with National CineMedia') }) +
      stamp('NOT AN ACCIDENT', { left: 560, top: 470, in: Q('are not an accident'), size: 80, color: C.red }); },
    src: K10 + ' (exhibitor services agreement term)' });

  add("Here's who really wins your night out", { body: () => {
    const t = Q("Here's who really wins");
    const row = (y, lb, v, amt, c, tt) => el(`<div style="display:flex;align-items:center;gap:30px"><div style="width:360px;font-size:46px;font-weight:900;color:${C.paper};text-align:right">${lb}</div>
      <div style="height:110px;width:${v * 180}px;background:${c};transform-origin:left;animation:grow .7s cubic-bezier(.2,.8,.2,1) ${rel(tt)}s both"></div><div style="font-size:72px;font-weight:900;color:${c};animation:fade .4s ease ${rel(tt + .4)}s both">${amt}</div></div>`, { left: 80, top: y });
    return text('WHO WINS YOUR NIGHT OUT · PER VISIT (EST.)', { left: 120, top: 110, size: 36, color: C.gray, in: t, css: 'letter-spacing:.12em' }) +
      row(230, 'Hollywood', 6.10, '$6.10', C.red, Q('Hollywood takes the biggest')) +
      row(420, 'staff + landlord', 4.88, '$4.88', '#5B8DEF', Q('The landlord and the staff')) +
      row(610, 'the theater', 0.72, '72¢', C.lime, Q('The theater lives on the counter')) +
      text('for a movie it already made', { left: 470, top: 350, size: 32, color: C.gray, in: Q('for a movie it already made') }); },
    src: RES + '; our per-visit model' });

  // ───────────── 05 PAYOFF ─────────────
  add("So let's put your night back together", { mark: false, body: chapter('05', 'Is the popcorn<br>worth it?') });

  add('$10.52 for the ticket', { body: () => {
    const t = Q('$10.52 for the ticket'), a = Q('About $6.10 goes to Hollywood');
    return text(`${hl('$10.52', G)} ticket + ${hl('$8.30', G)} counter + $1.98 ads & fees`, { left: 160, top: 160, size: 60, in: t }) +
      splitBar({ x: 160, y: 380, w: 1600, h: 170, total: 20.80, slices: [
        { v: 6.10, c: C.red, t: a, lb: 'Hollywood', amt: '$6.10', ac: C.white, fs: 30 },
        { v: 1.57, c: C.gray, t: Q('$1.57 to the food'), lb: 'food', amt: '', fs: 30 },
        { v: 2.85, c: '#5B8DEF', t: Q('$2.85 to the staff'), lb: 'staff', amt: '$2.85', fs: 30 },
        { v: 2.03, c: VEL, t: Q('$2.03 to the landlord'), lb: 'landlord', amt: '', ac: C.white, fs: 30 },
        { v: 7.53, c: '#5A4A52', t: Q('and the rest to power'), lb: 'power, repairs, HQ, interest, wear, tax*', amt: '', fs: 30, lc: C.gray },
        { v: 0.72, c: C.lime, t: Q('The company keeps about') }] }) +
      text('72¢', { left: 1500, top: 640, size: 200, color: C.lime, w: 900, in: Q('The company keeps about') + .3, fx: 'pop' }) +
      text('* rough model: U.S. costs, company-wide profit', { left: 160, top: 860, size: 30, color: C.gray, in: Q('and the rest to power') + .3 }); },
    src: RES + '; our estimate' });

  add('So is the popcorn a rip-off', { body: () => {
    const t = Q('So is the popcorn a rip-off');
    return text('a rip-off?', { left: 120, top: 120, size: 90, in: t }) +
      stamp('ON MARKUP: YES', { left: 120, top: 280, in: Q('On markup, yes'), size: 80, color: C.red }) +
      text('food costs < ⅕ of the price', { left: 120, top: 540, size: 60, color: G, in: Q('The food costs the theater under a fifth') }) +
      el(bucket(260), { left: 1440, top: 180, in: t, fx: 'pop' }) +
      text(`without it, the $10.52 ticket doesn't ${hl('keep the lights on', C.red)}`, { left: 120, top: 700, size: 58, in: Q('But without that markup') }); } });

  add('If you go once a month', { body: () => {
    const t = Q('If you go once a month'), s = Q('If you skip the counter');
    return box(`<div style="font-size:34px;font-weight:800;color:${C.gray}">ONCE A MONTH?</div><div style="font-size:60px;font-weight:900;color:${G};margin-top:8px">club ≈ one ticket</div><div style="font-size:40px;font-weight:800;margin-top:8px">and −20% at the counter</div>`, { left: 120, top: 160, w: 820, in: t }) +
      box(`<div style="font-size:34px;font-weight:800;color:${C.gray}">SKIP THE COUNTER? (OUR MODEL)</div><div style="font-size:44px;font-weight:800;margin-top:12px">$4.42 ticket + $1.98 ads/fees</div><div style="font-size:44px;font-weight:800">vs $9.29 building costs</div><div style="font-size:90px;font-weight:900;color:${C.red};margin-top:8px">≈ −$2.89</div>`, { left: 1000, top: 160, w: 820, in: s }) +
      text('Hollywood still gets paid: $6.10', { left: 1000, top: 760, size: 50, color: C.red, in: Q('and Hollywood still gets paid') }); },
    src: RES + '; our estimate' });

  add('Next time on Money Encode', { body: () => {
    const t = Q('Next time on Money Encode');
    const engine = `<svg width="420" height="300" viewBox="0 0 420 300"><path d="M60 120 L120 120 L140 80 L280 80 L300 120 L360 120 L360 240 L60 240Z" fill="#FFB020"/><rect x="20" y="150" width="40" height="60" fill="#FFB020"/><rect x="360" y="150" width="40" height="60" fill="#FFB020"/><rect x="170" y="40" width="80" height="40" fill="#FFB020"/></svg>`;
    return el(engine, { left: 1300, top: 400, in: t, fx: 'pop' }) +
      text('NEXT ON MONEY ENCODE', { left: 120, top: 200, size: 44, color: G, in: t, css: 'letter-spacing:.14em' }) +
      text('a free check engine scan…', { left: 120, top: 280, size: 90, in: Q('the auto parts store') }) +
      text(`…and the ${hl('$200', C.lime)} part`, { left: 120, top: 400, size: 90, in: Q('and the $200 part') }); } });

  add('This is Money Encode', { mark: false, body: () => {
    const t = Q('This is Money Encode');
    const DL = ['XXX', 'X..', 'XXX', '..X', 'XXX'].join('').split('').map(ch => `<b style="width:34px;height:34px;background:${ch === 'X' ? C.lime : 'transparent'}"></b>`).join('');
    return el(`<div style="display:grid;grid-template-columns:repeat(3,34px);gap:8px">${DL}</div>`, { left: 880, top: 260, in: t, fx: 'pop' }) +
      text('MONEY ENCODE', { left: 0, top: 560, size: 90, align: 'center', css: 'width:1920px;letter-spacing:.12em', in: t + .2 }) +
      text('Follow the money.', { left: 0, top: 690, size: 60, color: G, align: 'center', css: 'width:1920px', in: Q('Follow the money.') }); } });

  return S;
}

// map helpers (read usmap.json directly)
import fs from 'fs';
const MAPD = JSON.parse(fs.readFileSync(new URL('./usmap.json', import.meta.url)));
function mapNation() { return MAPD.nation; }
function mapState(n) { return MAPD.states[n]; }
import { setExtraCss } from './lib.mjs';
function setCss() { setExtraCss('@keyframes spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}'); }
