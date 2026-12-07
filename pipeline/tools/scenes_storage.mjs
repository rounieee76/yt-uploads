// "Storage Units Want You to Forget You Rented One" — documentary edit.
// Real photos (Wikimedia Commons), real footage (Mixkit), public-domain films (Prelinger / Internet Archive),
// quoted documents and viewer comments, and the money animations rendered in Remotion (mg_* clips).
// Every visual event that should make a sound registers it with fx(); the list is written to work/sfx_events.json.
import fs from 'fs';
import { photo, card, footage, snippet, tag, circle, cap, chapter, flash } from './real.mjs';
import { el, at, an } from './lib.mjs';

const ROOT = '/home/claude/ce';
const LOG = JSON.parse(fs.readFileSync(`${ROOT}/research/assets.json`));
const MG = JSON.parse(fs.readFileSync(`${ROOT}/work/mg_cues.json`));
const credit = (...names) => {
  const parts = names.map(n => { const a = LOG.find(x => x.name === n); if (!a) return null;
    if (a.source === 'Internet Archive') return `${a.title} (public domain, Internet Archive)`;
    if (a.source === 'Mixkit') return null;
    return `${a.author.split(' from ')[0].slice(0, 40)} (${a.licence})`; }).filter(Boolean);
  return parts.length ? 'Images: ' + parts.join(' · ') : '';
};
const EV = [];
const fx = (t, name, cls = 'B') => { EV.push([+t.toFixed(3), name, cls]); return t; };
process.on('exit', () => fs.writeFileSync(`${ROOT}/work/sfx_events.json`, JSON.stringify(EV)));

// layer that appears (hard cut) at time t on top of what came before
const L = (t, html) => `<div class="a" style="left:0;top:0;width:1920px;height:1080px;overflow:hidden;opacity:0;animation:fade .01s linear ${at(t)}s both">${html}</div>`;
// quick sequence of shots: [[t, html], ...] — the first is shown from the scene start
const seq = (shots) => shots.map(([t, h], i) => i === 0 ? h : L(t, h)).join('');
const WHITE = '#F4F1EC', BRAND = '#E2531B';
// YouTube-style viewer comment card (no names or avatars: the words are the point)
const comment = (o) => {
  const { t, text, likes, top = 300, w = 1180 } = o;
  fx(t, 'msg', 'B');
  return `<div class="a" style="left:${(1920 - w) / 2}px;top:${top}px;width:${w}px;background:#fff;border-radius:28px;padding:44px 52px;box-shadow:0 30px 80px rgba(0,0,0,.35);animation:${an('cardin', t, .5)}">
    <div style="display:flex;align-items:center;gap:18px;margin-bottom:20px"><div style="width:62px;height:62px;border-radius:50%;background:#c9c2b8"></div>
    <div style="font:700 30px M;color:#606060">Viewer comment · YouTube</div></div>
    <div style="font:500 50px/1.32 M;color:#0f0f0f">${text}</div>
    ${likes ? `<div style="font:700 30px M;color:#606060;margin-top:22px">👍 ${likes}</div>` : ''}</div>`;
};
const dim = (t, a = .55) => `<div class="a" style="left:0;top:0;width:1920px;height:1080px;background:rgba(0,0,0,${a});animation:${an('fade', t, .3)}"></div>`;
const mg = (name) => { const [a, b] = MG.WIN[name]; return { cue: a, mg: name, body: () => footage({ clip: 'mg_' + name, from: 0.034, t: a, dur: b - a + .4, s0: 1, s1: 1 }) }; };

export default function scenes(Q, E) {
  const S = [];
  const add = (cue, o) => S.push({ cue, bg: '#000', mark: false, cam: false, ...o });
  const addMG = (name) => { const m = mg(name); add(m.cue, { body: m.body }); };

  /* ---------------- OPEN ---------------- */
  add(0, { body: () => seq([
    [0, footage({ clip: 'padlock_door', from: 2, t: 0, dur: 1.4, s0: 1.15, s1: 1.05 })],
    [fx(0.6, 'whoosh', 'A') + 0.0, photo({ img: 'ss_generic', t: 0.6, dur: 3.4, s0: 1.0, s1: 1.14, pos: '60% 50%' })],
    [fx(Q('hundreds of orange doors'), 'shutter', 'C'), photo({ img: 'ps_doors', t: Q('hundreds of orange doors'), dur: 2.6, s0: 1.1, s1: 1.3, x1: -60 })],
  ]), src: credit('ss_generic', 'ps_doors') });
  add('Behind one of them', { body: () => { const t = Q('Behind one of them');
    fx(t, 'metal_door_slide', 'B');
    return photo({ img: 'unit_empty', t, dur: 4.6, s0: 1.35, s1: 1.0 }) + cap({ text: '3 years untouched', t: Q("haven't sat on"), size: 70 }); }, src: credit('unit_empty') });
  add('And every single month', { body: () => { const t = Q('And every single month');
    fx(Q('you pay for it'), 'atm_key', 'B');
    return footage({ clip: 'card_machine', from: 1, t, dur: 3.8, s0: 1.0, s1: 1.12 }) + tag({ text: 'every month', left: 1150, top: 640, t: Q('you pay for it'), size: 60 }); } });
  add('One guy on YouTube', { bg: '#1b1b1b', body: () => { const t = Q('One guy on YouTube');
    return footage({ clip: 'pd_ozzie_garage', from: 0, t, dur: 2.4, s0: 1.05, s1: 1.1, tv: true }) + dim(t + .3, .6) +
      comment({ t: t + .5, text: '“$80 a month for nearly a year… about $900 to store stuff that wasn’t worth $900.”', likes: '5.9K', top: 300 }); }, src: 'Comment paraphrased from Wendover Productions’ self-storage video' });
  addMG('m80');
  add('Thousands of people liked', { bg: '#1b1b1b', body: () => { const t = Q('Thousands of people liked');
    fx(t + .6, 'pop', 'B');
    return footage({ clip: 'pd_ozzie_box', from: 0, t, dur: 3.6, s0: 1.0, s1: 1.1, tv: true }) +
      tag({ text: '👍 5,900 likes', left: 1180, top: 160, t: t + .35, size: 58 }) + cap({ text: 'Because they’ve done it too.', t: Q("Because they've done it too"), size: 76 }); }, src: credit('pd_ozzie_box') });
  add('Today we follow one $150', { body: () => { const t = Q('Today we follow one $150');
    fx(Q('$150 storage payment'), 'coins', 'B');
    return footage({ clip: 'bills_count', from: 1, t, dur: 3.4, s0: 1.05, s1: 1.18, shade: .5 }) + tag({ text: '$150', left: 1240, top: 380, t: Q('$150 storage payment'), size: 120 }); } });
  add('Where it goes', { body: () => { const a = Q('Where it goes'), b = Q('why your price keeps going up'), c = Q("why these companies really don't");
    fx(a, 'flick', 'C'); fx(b, 'flick', 'C'); fx(c, 'key_lock', 'B');
    return seq([
      [a, footage({ clip: 'money_counter', from: 2, t: a, dur: b - a + .3, s0: 1.0, s1: 1.1, shade: .5 }) + cap({ text: 'Where it goes', t: a, size: 84 })],
      [b, photo({ img: 'ps_lie', t: b, dur: c - b + .3, s0: 1.05, s1: 1.18, shade: .55 }) + cap({ text: 'Why the price keeps rising', t: b, size: 84 })],
      [c, footage({ clip: 'padlock_shed', from: 1, t: c, dur: 3.6, s0: 1.1, s1: 1.0, shade: .55 }) + cap({ text: 'Why they don’t want you to leave', t: c, size: 84 })],
    ]); }, src: credit('ps_lie') });
  add('And at the end, how to stop', { body: () => { const t = Q('And at the end, how to stop');
    return footage({ clip: 'packing_finish', from: 2, t, dur: 4.6, s0: 1.0, s1: 1.1, shade: .5 }) + cap({ text: 'How to stop paying for it', t: Q('how to stop paying'), size: 84 }); } });
  // title card
  add(E('a room full of things you forgot') + .05, { bg: '#000', body: () => { const t = E('a room full of things you forgot') + .05;
    fx(t + .1, 'hit', 'A');
    return photo({ img: 'ss_garages', t, dur: 3.8, s0: 1.2, s1: 1.05, shade: .75 }) +
      el(`<div style="font:900 104px/1.02 M;color:#fff;width:1500px;text-shadow:0 6px 30px rgba(0,0,0,.6)">Storage Units Want You to <span style="color:#FF8A3D">Forget</span> You Rented One</div>`, { left: 120, top: 560, in: t + .1, fx: 'up', dur: .5 }); }, src: credit('ss_garages') });

  /* ---------------- SCALE ---------------- */
  add('First, how big is this?', { body: () => { const t = Q('First, how big is this?');
    return chapter({ n: 1, title: 'How big is this?', t, color: BRAND, img: 'ps_atlanta' }) + `<span>${fx(t, 'whoosh', 'A') && ''}</span>`; }, src: credit('ps_atlanta') });
  add('There are about 52,000', { body: () => { const t = Q('There are about 52,000');
    fx(Q('52,000'), 'pop', 'B');
    return photo({ img: 'ps_atlanta', t, dur: 4.2, s0: 1.0, s1: 1.25, x1: -40 }) + tag({ text: '52,000 facilities', left: 1100, top: 700, t: Q('52,000') - .2, size: 64 }); }, src: credit('ps_atlanta') });
  add("That's roughly four times", { bg: WHITE, cam: true, zoom: 1.06, body: () => { const t = Q("That's roughly four times");
    fx(t, 'card', 'B'); fx(t + .45, 'card', 'B'); fx(Q('four times') + .3, 'pop2', 'B');
    return `<div class="a" style="left:0;top:0;width:1920px;height:1080px;background:${WHITE}"></div>` +
      card({ img: 'ss_building', t, w: 820, h: 560, left: 120, top: 220 }) + card({ img: 'mcd_indy', t: t + .45, w: 820, h: 560, left: 980, top: 220 }) +
      el(`<div style="font:900 60px M;color:#16100C">Storage facilities<br><span style="color:${BRAND}">~52,000</span></div>`, { left: 140, top: 810, in: t + .2 }) +
      el(`<div style="font:900 60px M;color:#16100C">McDonald’s (U.S.)<br><span style="color:#C8102E">~13,000</span></div>`, { left: 1000, top: 810, in: t + .6 }) +
      tag({ text: '≈ 4×', left: 850, top: 120, t: Q('four times'), size: 96 }); }, src: credit('ss_building', 'mcd_indy') + ' · Counts: Self-Storage Almanac 2023' });
  addMG('homes');
  add('We have some of the biggest', { body: () => { const t = Q('We have some of the biggest'), b = Q('and we still rent extra rooms');
    fx(b, 'flick', 'C');
    return seq([
      [t, footage({ clip: 'pd_house', from: 5, t, dur: b - t + .3, s0: 1.0, s1: 1.12, tv: true })],
      [b, footage({ clip: 'pd_shoppers', from: 4, t: b, dur: 3.4, s0: 1.05, s1: 1.15, tv: true, shade: .4 }) + cap({ text: 'and we still rent extra rooms', t: b, size: 74 })],
    ]); }, src: credit('pd_house', 'pd_shoppers') });

  /* ---------------- FOLLOW ---------------- */
  add(E('rent extra rooms for our stuff') + .02, { body: () => { const t = E('rent extra rooms for our stuff') + .02; return chapter({ n: 2, title: 'Follow the $150', t: t - .01, color: BRAND, img: 'unit_empty' }) + `${fx(t, 'whoosh', 'A') && ''}`; }, src: credit('unit_empty') });
  // replace the chapter card quickly with the money animation of the 10x10
  addMG('unit');
  add('To see where it goes', { body: () => { const t = Q('To see where it goes'), p = Q('Public Storage, the biggest');
    fx(p, 'shutter', 'C');
    return seq([
      [t, footage({ clip: 'bills_fall', from: 2, t, dur: p - t + .3, s0: 1.0, s1: 1.08 })],
      [p, photo({ img: 'ps_montebello', t: p, dur: 4, s0: 1.05, s1: 1.2, pos: '40% 50%' }) + tag({ text: 'Public Storage', left: 1150, top: 160, t: p, size: 60 })],
    ]); }, src: credit('ps_montebello') });
  add('and its 2025 annual results', { bg: WHITE, cam: true, zoom: 1.06, body: () => { const t = Q('and its 2025 annual results');
    fx(t + .1, 'paper_slide', 'B'); fx(t + 1.2, 'marker', 'C');
    return `<div class="a" style="left:0;top:0;width:1920px;height:1080px;background:${WHITE}"></div>` +
      snippet({ t, brand: 'PUBLIC STORAGE · FY2025', brandColor: BRAND, top: 250,
        html: 'Same-store revenues: $3.76 billion<br>Same-store net operating income margin: <mark>about 78%</mark>', by: 'Public Storage, fourth-quarter and full-year 2025 results', date: 'February 12, 2026', hlAt: t + 1.2 }); } });
  add('This is a rough model', { body: () => { const t = Q('This is a rough model');
    fx(Q('treat every number as an estimate'), 'tap', 'C');
    return footage({ clip: 'receipts', from: 2, t, dur: 3.6, s0: 1.0, s1: 1.1, shade: .55 }) + cap({ text: 'Every number here = <span style="color:#FFC94A">estimate</span>', t: Q('treat every number'), size: 76 }); } });
  addMG('slice');
  add('Property tax, the person', { body: () => {
    const a = Q('Property tax'), b = Q('the person at the front desk'), c = Q('cameras'), d = Q('repairs'), e = Q('ads.');
    [a, b, c, d, e].forEach(x => fx(x, 'flick', 'D'));
    return seq([
      [a, footage({ clip: 'paper_stack', from: 1, t: a, dur: b - a + .3, s0: 1.05, s1: 1.12, shade: .5 }) + cap({ text: 'Property tax', t: a, size: 76 })],
      [b, photo({ img: 'ps_office', t: b, dur: c - b + .3, s0: 1.1, s1: 1.2, shade: .5 }) + cap({ text: 'Staff', t: b, size: 76 })],
      [c, footage({ clip: 'cctv', from: 2, t: c, dur: d - c + .3, s0: 1.0, s1: 1.1, shade: .5 }) + cap({ text: 'Cameras', t: c, size: 76 })],
      [d, footage({ clip: 'pd_ozzie_garage', from: 3, t: d, dur: e - d + .3, s0: 1.0, s1: 1.08, tv: true, shade: .5 }) + cap({ text: 'Repairs', t: d, size: 76 })],
      [e, photo({ img: 'ss_generic', t: e, dur: 1.4, s0: 1.2, s1: 1.3, pos: '60% 40%', shade: .5 }) + cap({ text: 'Ads', t: e, size: 76 })],
    ]); }, src: credit('ps_office', 'ss_generic', 'pd_ozzie_garage') });
  addMG('split');
  add('Why so high?', { body: () => { const t = Q('Why so high?'), b = Q('No product, no kitchen');
    return seq([
      [t, photo({ img: 'unit_empty', t, dur: b - t + .3, s0: 1.0, s1: 1.15 }) + cap({ text: 'Nothing to sell.', t: Q('almost nothing to sell'), size: 90 })],
      [fx(b, 'flick', 'C'), photo({ img: 'ss_nola', t: b, dur: 3, s0: 1.05, s1: 1.15, shade: .5 }) + cap({ text: 'No product. No kitchen. No shelves.', t: b, size: 70 })],
    ]); }, src: credit('unit_empty', 'ss_nola') });
  add('You bring the stuff', { body: () => { const t = Q('You bring the stuff'), b = Q('you carry the boxes'), c = Q('you even bring your own lock');
    fx(c + .5, 'key_lock', 'B');
    return seq([
      [t, footage({ clip: 'moving_in', from: 1, t, dur: b - t + .3, s0: 1.0, s1: 1.1 })],
      [fx(b, 'flick', 'D'), footage({ clip: 'pd_ozzie_box', from: 12, t: b, dur: c - b + .3, s0: 1.05, s1: 1.1, tv: true })],
      [c, footage({ clip: 'padlock_door', from: 5, t: c, dur: 3.2, s0: 1.1, s1: 1.2 })],
    ]); }, src: credit('pd_ozzie_box') });
  add('The customer does all the heavy lifting', { body: () => { const t = Q('The customer does all the heavy lifting');
    fx(Q('Literally.'), 'thud', 'B');
    return footage({ clip: 'couple_table', from: 1, t, dur: 3.2, s0: 1.0, s1: 1.1, shade: .5 }) + cap({ text: 'Literally.', t: Q('Literally.'), size: 100 }); } });
  add("And then there's the add-on", { body: () => { const t = Q("And then there's the add-on"), b = Q('Most places push');
    fx(b + .4, 'paper', 'C');
    return seq([
      [t, photo({ img: 'ps_office', t, dur: b - t + .3, s0: 1.2, s1: 1.3, pos: '30% 60%', shade: .5 }) + cap({ text: 'The add-on', t, size: 84 })],
      [b, footage({ clip: 'paper_stack', from: 4, t: b, dur: 4.8, s0: 1.0, s1: 1.12, shade: .55 }) + tag({ text: '“Protection plan” + a few $ / month', left: 260, top: 760, t: Q('protection plan'), size: 56 })],
    ]); }, src: credit('ps_office') });
  addMG('ins');

  /* ---------------- TRAP ---------------- */
  add("But here's the part most", { body: () => { const t = Q("But here's the part most"); fx(t, 'whoosh', 'A'); return chapter({ n: 3, title: 'The price you keep paying', t, color: BRAND, img: 'ps_doors' }); }, src: credit('ps_doors') });
  add('The price that gets you in the door', { body: () => { const t = Q('The price that gets you in the door');
    fx(Q('is not the price'), 'error', 'C');
    return photo({ img: 'es_miami', t, dur: 4, s0: 1.0, s1: 1.15, shade: .55 }) + cap({ text: 'The price that gets you in ≠ the price you keep', t: Q('is not the price'), size: 70 }); }, src: credit('es_miami') });
  add('The industry has a name for it', { bg: WHITE, cam: true, zoom: 1.06, body: () => { const t = Q('The industry has a name for it');
    fx(t + .1, 'paper_slide', 'B'); fx(Q('Existing customer rate increases'), 'marker', 'B');
    return `<div class="a" style="left:0;top:0;width:1920px;height:1080px;background:${WHITE}"></div>` +
      snippet({ t, brand: 'INDUSTRY TERM', brandColor: BRAND, top: 330, html: '<mark>Existing customer rate increases</mark> (ECRIs)', by: 'Used across self-storage REIT earnings calls', date: '', hlAt: Q('Existing customer rate increases') }); } });
  addMG('trap');
  add('One viewer wrote', { bg: '#1b1b1b', body: () => { const t = Q('One viewer wrote');
    fx(Q('$66 a month to $140') + .2, 'error', 'B');
    return footage({ clip: 'calendar_cross', from: 1, t, dur: 6.4, s0: 1.0, s1: 1.1 }) + dim(t + .2, .6) +
      comment({ t: t + .35, text: '“Three months in, my unit went from <span style=\'background:#FFC94A\'>$66 to $140</span> a month.”', top: 330 }); }, src: 'Comment paraphrased from Wendover Productions’ self-storage video' });
  add('And most people just pay it.', { body: () => { const t = Q('And most people just pay it.'), b = Q('The same report says');
    fx(t + .3, 'atm_key', 'B');
    return seq([
      [t, footage({ clip: 'card_phone', from: 2, t, dur: b - t + .3, s0: 1.0, s1: 1.1 })],
      [b, footage({ clip: 'paper_stack', from: 6, t: b, dur: 4, s0: 1.05, s1: 1.12, shade: .55 }) + cap({ text: '“Little resistance” to increases', t: Q('little resistance'), size: 76 })],
    ]); } });
  add('Why? Because moving out', { body: () => { const t = Q('Why? Because moving out'), b = Q("You'd need a truck"), c = Q('a friend'), d = Q('and somewhere to put it all');
    fx(b, 'flick', 'C'); fx(c, 'flick', 'D'); fx(d, 'flick', 'D');
    return seq([
      [t, footage({ clip: 'packing_box', from: 2, t, dur: b - t + .3, s0: 1.0, s1: 1.1, shade: .5 }) + cap({ text: 'A whole weekend.', t: Q('a whole weekend'), size: 90 })],
      [b, photo({ img: 'uhaul', t: b, dur: c - b + .3, s0: 1.1, s1: 1.2 })],
      [c, footage({ clip: 'couple_table', from: 4, t: c, dur: d - c + .3, s0: 1.05, s1: 1.1 })],
      [d, footage({ clip: 'pd_suitcase', from: 8, t: d, dur: 2.8, s0: 1.0, s1: 1.08, tv: true })],
    ]); }, src: credit('uhaul', 'pd_suitcase') });
  addMG('charge');

  /* ---------------- FORGET ---------------- */
  add("And that's the real business.", { body: () => { const t = Q("And that's the real business."); fx(t, 'whoosh', 'A'); return chapter({ n: 4, title: 'The real business', t, color: BRAND, img: 'es_silver' }); }, src: credit('es_silver') });
  addMG('tenure');
  addMG('math');
  add('Plus the increases.', { body: () => { const t = Q('Plus the increases.'), b = Q('For a couch');
    return seq([
      [t, footage({ clip: 'calendar_mark', from: 3, t, dur: b - t + .3, s0: 1.0, s1: 1.1, shade: .5 }) + cap({ text: '+ the increases', t, size: 84 })],
      [fx(b, 'shutter', 'C'), photo({ img: 'ss_dolly', t: b, dur: 3.2, s0: 1.0, s1: 1.15, pos: '50% 55%' }) + cap({ text: 'A couch. Some boxes. A lamp.', t: b, size: 76 })],
    ]); }, src: credit('ss_dolly') });
  add('One commenter found out', { bg: '#1b1b1b', body: () => { const t = Q('One commenter found out');
    return footage({ clip: 'pd_ozzie_garage', from: 5, t, dur: 4.4, s0: 1.0, s1: 1.1, tv: true }) + dim(t + .2, .6) +
      comment({ t: t + .35, text: '“My grandma kept a storage unit for <span style=\'background:#FFC94A\'>15 years</span>.”', top: 360 }); }, src: 'Comment paraphrased from The Hustle’s self-storage video' });
  addMG('grandma');
  add('And if you stop paying', { body: () => { const t = Q('And if you stop paying'), b = Q('Storage companies can sell it at auction');
    fx(b + .4, 'thud', 'B');
    return seq([
      [t, photo({ img: 'ss_garages', t, dur: b - t + .3, s0: 1.15, s1: 1.0, shade: .5 }) + cap({ text: 'Stop paying…', t, size: 84 })],
      [b, footage({ clip: 'pd_shoppers', from: 14, t: b, dur: 3.6, s0: 1.05, s1: 1.12, tv: true, shade: .5 }) + cap({ text: '…and it can be <span style="color:#FFC94A">sold at auction</span>', t: Q('sell it at auction'), size: 76 })],
    ]); }, src: credit('ss_garages', 'pd_shoppers') });
  add('In 2017, Extra Space agreed', { bg: WHITE, cam: true, zoom: 1.06, body: () => { const t = Q('In 2017, Extra Space agreed');
    fx(t + .1, 'paper_slide', 'B'); fx(Q('$5 million settlement'), 'marker', 'B'); fx(Q('155,000'), 'marker', 'C');
    return `<div class="a" style="left:0;top:0;width:1920px;height:1080px;background:${WHITE}"></div>` +
      snippet({ t, brand: 'NEW JERSEY LAW JOURNAL', brandColor: '#1F2A44', top: 240,
        html: 'Extra Space Storage agreed to a <mark>$5.08 million settlement</mark> over claims that the belongings of about <mark>155,000 customers</mark> were sold at auction too early.', by: 'Law.com / New Jersey Law Journal (paraphrased)', date: 'July 14, 2017', hlAt: Q('$5 million settlement') }); } });
  add('It shows how fast', { body: () => { const t = Q('It shows how fast');
    fx(t + .3, 'metal_slide', 'B');
    return photo({ img: 'unit_empty', t, dur: 4, s0: 1.0, s1: 1.25, shade: .55 }) + cap({ text: 'Gone.', t: Q('can disappear'), size: 110 }); }, src: credit('unit_empty') });

  /* ---------------- WINNERS ---------------- */
  add("So who's collecting all of this?", { body: () => { const t = Q("So who's collecting all of this?"); fx(t, 'whoosh', 'A'); return chapter({ n: 5, title: 'Who’s collecting?', t, color: BRAND, img: 'ps_lie' }); }, src: credit('ps_lie') });
  add('Mostly a few giant companies.', { body: () => { const t = Q('Mostly a few giant companies.');
    const g = .55; [0, 1, 2].forEach(i => fx(t + i * g, 'shutter', 'C'));
    return seq([
      [t, photo({ img: 'ps_lie', t, dur: 1.2, s0: 1.1, s1: 1.15 })],
      [t + g, photo({ img: 'es_night', t: t + g, dur: 1.2, s0: 1.1, s1: 1.15 })],
      [t + 2 * g, photo({ img: 'cs_gaines', t: t + 2 * g, dur: 1.6, s0: 1.1, s1: 1.2 })],
    ]); }, src: credit('ps_lie', 'es_night', 'cs_gaines') });
  addMG('deal');
  add('Think about what that means.', { body: () => { const t = Q('Think about what that means.'), b = Q("Their best customer isn't"), c = Q("It's the one who never visits");
    fx(c, 'thud', 'B');
    return seq([
      [t, footage({ clip: 'cctv', from: 6, t, dur: b - t + .3, s0: 1.0, s1: 1.1 })],
      [b, footage({ clip: 'dolly', from: 0, t: b, dur: c - b + .3, s0: 1.0, s1: 1.08, shade: .5 }) + cap({ text: 'Not the one who visits every week', t: b, size: 70 })],
      [c, photo({ img: 'ps_doors', t: c, dur: 4, s0: 1.3, s1: 1.1, shade: .6 }) + cap({ text: 'The one who <span style="color:#FFC94A">never visits</span>, and never cancels.', t: c, size: 76 })],
    ]); }, src: credit('ps_doors') });

  /* ---------------- PAYOFF ---------------- */
  add('So, back to that orange door.', { body: () => { const t = Q('So, back to that orange door.'); fx(t, 'whoosh', 'A');
    return photo({ img: 'ss_generic', t, dur: 5.4, s0: 1.14, s1: 1.0, pos: '60% 50%', shade: .55 }) + cap({ text: 'How to stop being their favorite customer', t: Q("Here's how to stop"), size: 74 }); }, src: credit('ss_generic') });
  addMG('test');
  add('Second, call and ask', { body: () => { const t = Q('Second, call and ask'); fx(t + .3, 'select', 'C');
    return footage({ clip: 'phone_insure', from: 3, t, dur: 3.8, s0: 1.0, s1: 1.1, shade: .55 }) + cap({ text: 'Call. Ask the new-customer price.', t, size: 76 }); } });
  addMG('match');
  add('Third, check if your home', { body: () => { const t = Q('Third, check if your home'); fx(Q('already covers'), 'marker', 'C');
    return footage({ clip: 'paper_stack', from: 2, t, dur: 6, s0: 1.0, s1: 1.1, shade: .55 }) + cap({ text: 'Check your home or renters insurance first', t: Q('already covers'), size: 70 }); } });
  add('Now I want to know.', { bg: '#1b1b1b', body: () => { const t = Q('Now I want to know.');
    return photo({ img: 'unit_empty', t, dur: 6, s0: 1.0, s1: 1.1 }) + dim(t + .2, .6) +
      comment({ t: Q('How long have you had your unit'), text: 'How long have you had your unit… and <span style=\'background:#FFC94A\'>what’s actually in it?</span>', top: 330 }); }, src: credit('unit_empty') });
  add('Next time, the car dealership', { body: () => { const t = Q('Next time, the car dealership'); fx(t, 'whoosh', 'A'); fx(Q('your car loan'), 'pop', 'B');
    return photo({ img: 'dealer_1960', t, dur: 6, s0: 1.0, s1: 1.15, shade: .55 }) + tag({ text: 'NEXT: the car dealership', left: 120, top: 140, t, size: 64 }) + cap({ text: 'Where your car loan money really goes', t: Q('your car loan'), size: 72 }); }, src: credit('dealer_1960') });
  return S;
}
