// Documentary-style sample: cold open of the mattress video rebuilt with real photos, real footage and quoted documents.
import fs from 'fs';
import { photo, card, footage, snippet, tag, circle, cap, chapter, flash } from './real.mjs';

const LOG = JSON.parse(fs.readFileSync('/home/claude/ce/research/assets.json'));
const credit = (...names) => 'Photos: ' + names.map(n => { const a = LOG.find(x => x.name === n); return `${a.author.split(' from ')[0]} (${a.licence})`; }).join(' · ') + ', via Wikimedia Commons';

export default function scenes(Q, E) {
  const S = [];
  const add = (cue, o) => S.push({ cue, bg: '#000', mark: false, cam: false, ...o });
  const WHITE = '#F4F3EF';

  add(0, { body: () => photo({ img: 'mf_storefront', t: 0, dur: 2.2, s0: 1.18, s1: 1.04, pos: '50% 40%' }), src: credit('mf_storefront') });
  add("You've driven past it", { body: () => { const t = Q("You've driven past it"); return footage({ clip: 'drive_night', from: 2, t, dur: 3.2, s0: 1.05, s1: 1.12 }); } });
  add('The lights are on.', { body: () => { const t = Q('The lights are on.'); return photo({ img: 'mf_manteca', t, dur: 1.4, s0: 1.0, s1: 1.1, pos: '50% 60%' }); }, src: credit('mf_manteca') });
  add('The beds are made.', { body: () => { const t = Q('The beds are made.'); return photo({ img: 'showroom2', t, dur: 1.3, s0: 1.25, s1: 1.15, x0: -80, x1: -40, pos: '70% 70%' }); }, src: credit('showroom2') });
  add('And there is nobody inside.', { body: () => { const t = Q('And there is nobody inside.');
    return photo({ img: 'mf_chipotle', t, dur: 2.8, s0: 1.0, s1: 1.15, pos: '62% 55%', shade: .6 }) + cap({ text: 'Nobody inside.', t: Q('nobody inside') }); }, src: credit('mf_chipotle') });

  add("Maybe there's a sign", { body: () => { const t = Q("Maybe there's a sign");
    return photo({ img: 'gob_miami', t, dur: 3.3, s0: 1.0, s1: 1.18, y1: 30 }); }, src: credit('gob_miami') });
  add("It's been there for years.", { body: () => { const t = Q("It's been there for years.");
    return photo({ img: 'gob_nyc', t, dur: 2.7, s0: 1.05, s1: 1.15 }) + tag({ text: 'FOR YEARS', left: 1180, top: 760, t: t + .3, size: 56 }); }, src: credit('gob_nyc') });

  // rapid storefront montage on the question
  add('So how is it still open?', { body: () => { const t = Q('So how is it still open?');
    const imgs = ['mf_fivetowns', 'mf_modesto', 'mf_missionbbq', 'mf_chattanooga'];
    return imgs.map((m, i) => `<div class="a" style="left:0;top:0;width:1920px;height:1080px;opacity:0;animation:fade .01s linear ${(t - Q._s + i * .42).toFixed(2)}s both">${photo({ img: m, t: t + i * .42, dur: 2, s0: 1.08, s1: 1.0 })}</div>`).join('')
      + cap({ text: 'So how is it<br>still open?', left: 90, top: 700, size: 96, t: t + .2 }); },
    src: credit('mf_fivetowns', 'mf_modesto', 'mf_missionbbq', 'mf_chattanooga') });

  add('Most people have heard the theory.', { body: () => { const t = Q('Most people have heard the theory.');
    return footage({ clip: 'cash_flip', from: 1, t, dur: 2.2, s0: 1.0, s1: 1.1, shade: .55 }) + cap({ text: 'The theory:', t: t + .1, size: 70, top: 840 }); } });
  add('The store is a front.', { body: () => { const t = Q('The store is a front.');
    return photo({ img: 'mf_fivetowns', t, dur: 1.6, s0: 1.2, s1: 1.3, pos: '55% 45%', shade: .6 }) + cap({ text: 'A front.', t, size: 110, top: 800 }); }, src: credit('mf_fivetowns') });
  add("It's laundering money.", { body: () => { const t = Q("It's laundering money.");
    return footage({ clip: 'money_counter', from: 3, t, dur: 2.4, s0: 1.05, s1: 1.15, shade: .55 }) + cap({ text: 'Laundering money?', t, size: 110, top: 800, color: '#FFC94A' }); } });

  // documents on white: three quick quoted sources
  add('We looked at the real numbers', { bg: WHITE, body: () => { const t = Q('We looked at the real numbers');
    const a = Q('the bankruptcy court filings'), b = Q('and the annual report');
    return `<div class="a" style="left:0;top:0;width:1920px;height:1080px;background:${WHITE}"></div>` +
      `<div class="a" style="left:0;top:0;width:1920px;height:1080px;animation:out .01s linear ${(a - Q._s).toFixed(2)}s both">` + snippet({ t, brand: 'NPR', brandColor: '#D6202A', top: 260,
        html: 'Mattress Firm grew so fast that some of its stores ended up <mark>across the street from each other</mark>.',
        by: 'Planet Money (paraphrased)', date: 'December 13, 2018', hlAt: t + .5 }) + `</div>` +
      `<div class="a" style="left:0;top:0;width:1920px;height:1080px;opacity:0;animation:fade .01s linear ${(a - Q._s).toFixed(2)}s both,out .01s linear ${(b - Q._s).toFixed(2)}s forwards">` + snippet({ t: a, brand: 'CNBC', brandColor: '#0A5BB8', top: 300,
        html: '<mark>Mattress Firm files for Chapter 11 bankruptcy protection</mark>', by: 'CNBC headline', date: 'October 5, 2018', hlAt: a + .35 }) + `</div>` +
      `<div class="a" style="left:0;top:0;width:1920px;height:1080px;opacity:0;animation:fade .01s linear ${(b - Q._s).toFixed(2)}s both">` + snippet({ t: b, brand: 'SOMNIGROUP 2025 RESULTS', brandColor: '#1F2A44', top: 280,
        html: 'Mattress Firm net sales: <mark>$3,505.4 million</mark><br>Gross margin: 33.4%<br>Operating margin: 5.4%', by: 'Somnigroup International, FY2025 results', date: 'February 17, 2026', hlAt: b + .9 }) + `</div>`; } });

  add('And the real answer is stranger', { body: () => { const t = Q('And the real answer is stranger');
    return photo({ img: 'mf_hq', t, dur: 2.8, s0: 1.0, s1: 1.12, shade: .55 }) + cap({ text: 'Stranger than the rumor.', t: Q('stranger than the rumor'), size: 84 }); }, src: credit('mf_hq') });

  add('Today we follow one $1,500 mattress', { body: () => { const t = Q('Today we follow one $1,500 mattress');
    return photo({ img: 'showroom2', t, dur: 2.6, s0: 1.3, s1: 1.4, x0: -140, x1: -170, y0: -60, y1: -70, pos: '85% 80%' }) + tag({ text: '$1,500', left: 1080, top: 520, t: Q('one $1,500 mattress'), size: 90 }); }, src: credit('showroom2') });
  add('dollar by dollar', { body: () => { const t = Q('dollar by dollar');
    return footage({ clip: 'cash_flip', from: 5, t, dur: 2.0, s0: 1.1, s1: 1.18 }) + cap({ text: 'Dollar by dollar.', t, size: 84 }); } });

  add('Who gets paid', { body: () => { const t = Q('Who gets paid');
    return footage({ clip: 'money_counter', from: 9, t, dur: 1.7, s0: 1.0, s1: 1.08, shade: .5 }) + cap({ text: 'Who gets paid', t, size: 84 }); } });
  add('how few customers it actually needs', { body: () => { const t = Q('how few customers it actually needs');
    return photo({ img: 'mf_chattanooga', t, dur: 2.0, s0: 1.05, s1: 1.15, shade: .5 }) + cap({ text: 'How few customers it needs', t, size: 84 }); }, src: credit('mf_chattanooga') });
  add("and who's really behind", { body: () => { const t = Q("and who's really behind");
    return photo({ img: 'mf_hq', t, dur: 2.2, s0: 1.2, s1: 1.05, shade: .5 }) + cap({ text: "Who's really behind it", t, size: 84 }); }, src: credit('mf_hq') });
  add('And at the end', { body: () => { const t = Q('And at the end');
    return photo({ img: 'mw_albany', t, dur: 1.6, s0: 1.0, s1: 1.08, shade: .4 }); }, src: credit('mw_albany') });
  add('the price you should actually pay', { body: () => { const t = Q('the price you should actually pay');
    return photo({ img: 'showroom2', t, dur: 5.5, s0: 1.05, s1: 1.22, pos: '60% 60%', shade: .6 }) + tag({ text: '$ ?', left: 1200, top: 430, t: t + .6, size: 110 }) + cap({ text: 'What you should <span style="color:#FFC94A">actually</span> pay', t, size: 84 }); }, src: credit('showroom2') });
  return S;
}
