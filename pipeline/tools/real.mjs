// Real-visual components (documentary style): photos, footage, article/document cards, callouts, circles, chapter cards.
// Every component is positioned absolutely inside the scene stage (1920x1080). Times are absolute seconds (like lib.mjs).
import fs from 'fs';
import { execFileSync } from 'child_process';
import { el, an, at, setExtraCss } from './lib.mjs';

const ROOT = '/home/claude/ce';
export const A = (p) => `file://${ROOT}/hf/a/${p}`;
const SERIF = `file://${ROOT}/tools/node_modules/@fontsource/source-serif-4/files`;
export const realCss = `
@font-face{font-family:S;src:url(${SERIF}/source-serif-4-latin-400-normal.woff2);font-weight:400}
@font-face{font-family:S;src:url(${SERIF}/source-serif-4-latin-600-normal.woff2);font-weight:600}
@keyframes kb{from{transform:scale(var(--s0,1.0)) translate(var(--x0,0),var(--y0,0))}to{transform:scale(var(--s1,1.12)) translate(var(--x1,0),var(--y1,0))}}
@keyframes sweep{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes cardin{from{opacity:0;transform:translateY(60px) scale(.96)}to{opacity:1;transform:none}}
@keyframes flash{0%{opacity:.85}100%{opacity:0}}
`;
setExtraCss(realCss);

// Full-bleed photo with Ken Burns. o: {img, t, dur, s0, s1, x0,y0,x1,y1 (px), fx:'fade'|'cut', shade:0..1, pos:'50% 50%'}
export function photo(o) {
  const { img, t, dur = 5, s0 = 1.02, s1 = 1.14, x0 = 0, y0 = 0, x1 = 0, y1 = 0, shade = 0, pos = '50% 50%' } = o;
  const kb = `animation:kb ${dur}s linear ${at(t)}s both;--s0:${s0};--s1:${s1};--x0:${x0}px;--y0:${y0}px;--x1:${x1}px;--y1:${y1}px`;
  const fade = o.fx === 'fade' ? `animation:${an('fade', t, .35, 'linear')}` : '';
  return `<div class="a" style="left:0;top:0;width:1920px;height:1080px;overflow:hidden;${fade}">
    <div style="position:absolute;inset:0;background:url('${A('img/' + img + '.jpg')}') ${pos}/cover;${kb}"></div>
    ${shade ? `<div style="position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,${shade}) 0%,rgba(0,0,0,0) 55%)"></div>` : ''}</div>`;
}

// Rounded photo card on a light background with soft shadow, slow push. o:{img,t,w,h,left,top,dur,bg}
export function card(o) {
  const { img, t, w = 1300, h = 760, dur = 5, pos = '50% 50%' } = o;
  const left = o.left ?? (1920 - w) / 2, top = o.top ?? (1080 - h) / 2;
  return `<div class="a" style="left:${left}px;top:${top}px;width:${w}px;height:${h}px;border-radius:26px;overflow:hidden;
    box-shadow:0 30px 70px rgba(0,0,0,.28),0 6px 18px rgba(0,0,0,.18);animation:${an('cardin', t, .55)}">
    <div style="position:absolute;inset:0;background:url('${A('img/' + img + '.jpg')}') ${pos}/cover;animation:kb ${dur}s linear ${at(t)}s both;--s0:1.0;--s1:1.08"></div></div>`;
}

// Footage from an extracted JPEG frame sequence. o:{clip, from (s into clip), t, dur, fps=30, s0,s1, tv:true for vintage frame, shade}
export function footage(o) {
  const { clip, from = 0, t, dur, fps = 30, s0 = 1.0, s1 = 1.06, shade = 0 } = o;
  const dir = frames(clip, from, dur + 0.5, fps);
  const spec = JSON.stringify({ dir: `file://${dir}`, t: at(t), fps, n: Math.round((dur + 0.5) * fps) });
  const vignette = o.tv ? `<div style="position:absolute;inset:0;box-shadow:inset 0 0 220px 90px rgba(0,0,0,.85);border-radius:40px"></div>` : '';
  return `<div class="a" style="left:0;top:0;width:1920px;height:1080px;overflow:hidden;background:#000">
    <img data-fr='${spec}' style="position:absolute;inset:0;width:1920px;height:1080px;object-fit:cover;${o.tv ? 'filter:sepia(.25) contrast(1.05) saturate(.9);' : ''}animation:kb ${dur}s linear ${at(t)}s both;--s0:${s0};--s1:${s1}">
    ${vignette}${shade ? `<div style="position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,${shade}),rgba(0,0,0,0) 55%)"></div>` : ''}</div>`;
}
// extract frames once (cached) -> absolute dir
export function frames(clip, from, dur, fps = 30) {
  const dir = `${ROOT}/hf/a/fr/${clip}_${from.toFixed(2)}_${dur.toFixed(2)}`;
  if (!fs.existsSync(`${dir}/00001.jpg`)) {
    fs.mkdirSync(dir, { recursive: true });
    execFileSync('ffmpeg', ['-nostdin', '-loglevel', 'error', '-y', '-ss', String(from), '-t', String(dur), '-i', `${ROOT}/hf/a/vid/${clip}.mp4`,
      '-vf', `fps=${fps},scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080`, '-q:v', '3', `${dir}/%05d.jpg`]);
  }
  return dir;
}

// White "article snippet" card (quoted text from a real source, phrase highlighted). o:{brand, brandColor, html (use <mark>..</mark>), by, date, t, hlAt, w}
export function snippet(o) {
  const { t, w = 1250, brand = '', brandColor = '#E03A2F', by = '', date = '', hlAt = t + 1 } = o;
  const body = o.html.replace(/<mark>(.*?)<\/mark>/g, (m, s) => `<span style="position:relative;white-space:nowrap"><span style="position:absolute;left:-4px;right:-4px;top:4px;bottom:0;background:#FFC94A;transform-origin:left;animation:sweep .5s ease ${at(hlAt)}s both;z-index:-1"></span>${s}</span>`);
  return `<div class="a" style="left:${(1920 - w) / 2}px;top:${o.top ?? 230}px;width:${w}px;animation:${an('fade', t, .4)}">
    ${brand ? `<div style="font:900 84px M;color:${brandColor};text-align:center;letter-spacing:.02em;margin-bottom:34px">${brand}</div>` : ''}
    <div style="font:400 58px/1.4 S;color:#1a1a1a;position:relative;z-index:0">${body}</div>
    <div style="font:700 28px M;color:${brandColor};margin-top:30px;text-transform:uppercase;letter-spacing:.06em">${by}</div>
    <div style="font:600 26px M;color:#777;margin-top:4px">${date}</div></div>`;
}

// Real screenshot (image file) shown as a document with a highlight box swept over [x,y,w,h] (image px) + camera push.
export function shot(o) {
  const { img, t, w = 1500, iw, ih, box, hlAt = t + 1.2 } = o;
  const s = w / iw, h = ih * s;
  const hb = box ? `<div style="position:absolute;left:${box[0] * s}px;top:${box[1] * s}px;width:${box[2] * s}px;height:${box[3] * s}px;background:rgba(255,201,74,.55);mix-blend-mode:multiply;transform-origin:left;animation:sweep .55s ease ${at(hlAt)}s both"></div>` : '';
  return `<div class="a" style="left:${(1920 - w) / 2}px;top:${o.top ?? Math.max(60, (1080 - h) / 2)}px;width:${w}px;height:${h}px;box-shadow:0 24px 60px rgba(0,0,0,.25);animation:${an('cardin', t, .5)}">
    <img src="${A('docs/' + img)}" style="width:100%;height:100%">${hb}</div>`;
}

// Name / number label with curved arrow. o:{text, left, top, t, color, arrowTo:[dx,dy] from label left}
export function tag(o) {
  const { text, left, top, t, color = '#F59E0B', size = 40, arrow } = o;
  const arr = arrow ? `<svg class="a" style="left:${arrow.x}px;top:${arrow.y}px;overflow:visible" width="10" height="10"><path d="${arrow.d}" fill="none" stroke="#E0342B" stroke-width="7" stroke-linecap="round" style="--len:600;stroke-dasharray:600;animation:draw .5s ease ${at(t)}s both"/></svg>` : '';
  return arr + `<div class="a" style="left:${left}px;top:${top}px;background:${color};color:#111;font:800 ${size}px M;padding:10px 22px;border-radius:6px;box-shadow:0 8px 24px rgba(0,0,0,.3);animation:${an('pop', t + .25, .4)}">${text}</div>`;
}

// Hand-drawn red ellipse around a region. o:{cx,cy,rx,ry,t}
export function circle(o) {
  const { cx, cy, rx, ry, t, color = '#E0342B' } = o;
  const len = Math.round(2 * Math.PI * Math.max(rx, ry) * 1.1);
  return `<svg class="a" style="left:0;top:0;overflow:visible" width="1920" height="1080"><path d="M ${cx - rx} ${cy} a ${rx} ${ry} -4 1 1 ${rx * 2} 4 a ${rx} ${ry} -4 1 1 ${-rx * 2 + 10} -10" fill="none" stroke="${color}" stroke-width="9" stroke-linecap="round" style="--len:${len};stroke-dasharray:${len};animation:draw .6s ease ${at(t)}s both"/></svg>`;
}

// Big caption text with dark backing (for photo scenes). o:{text,left,top,size,t,color,bg}
export function cap(o) {
  const { text, left = 90, top = 820, size = 78, t, color = '#fff', bg = 'rgba(0,0,0,.0)' } = o;
  return el(`<div style="font:900 ${size}px/1.05 M;color:${color};letter-spacing:-.01em;text-shadow:0 4px 24px rgba(0,0,0,.65);background:${bg};padding:${bg.endsWith('.0)') ? 0 : '8px 18px'}">${text}</div>`, { left, top, in: t, fx: o.fx || 'up', dur: .45 });
}

// Chapter card: brand colour, kicker + title, optional photo cards on the right.
export function chapter(o) {
  const { n, title, t, color = '#C8102E', img } = o;
  return el(`<div style="width:1920px;height:1080px;background:${color}"></div>`, { left: 0, top: 0, in: t, fx: 'fade', dur: .25 }) +
    el(`<div style="font:700 34px M;color:rgba(255,255,255,.85);letter-spacing:.16em">CHAPTER ${n}</div>`, { left: 140, top: 400, in: t + .15 }) +
    el(`<div style="font:900 96px/1.02 M;color:#fff;width:980px">${title}</div>`, { left: 140, top: 460, in: t + .3 }) +
    (img ? card({ img, t: t + .35, w: 640, h: 760, left: 1160, top: 160, dur: 3 }) : '');
}

// Flash transition overlay at time t
export const flash = (t) => `<div class="a" style="left:0;top:0;width:1920px;height:1080px;background:#fff;opacity:0;animation:flash .25s linear ${at(t)}s both;z-index:40"></div>`;
