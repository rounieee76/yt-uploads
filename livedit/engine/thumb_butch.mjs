import { char, put } from './chars.mjs';
import { P } from './bgs.mjs';
import { prairie, rails, W } from './west.mjs';
import { utahValley, logCabin, expressCar, B } from './butch.mjs';
import { open, snap, close } from './snap.mjs';
const REV = '<g transform="rotate(-80)"><rect x="-8" y="-10" width="70" height="16" rx="4" fill="#3A3A40" stroke="#24170F" stroke-width="3"/><rect x="-26" y="-6" width="26" height="34" rx="6" fill="#6A4028" stroke="#24170F" stroke-width="3"/></g>';
const BC = { hair: 'short', hairColor: '#8A5A34', hat: 'cowboy', hatColor: '#6A5A44', outfit: 'cowboy', skin: 'light', expr: 'grin', h: 470, pose: 'point', holding: REV, holdHand: 'right' };
const txt = (x, y, t, size, fill, rot = 0) => `<g transform="rotate(${rot} ${x} ${y})"><text x="${x}" y="${y}" text-anchor="middle" font-family="Anton" font-size="${size}" fill="none" stroke="#0A0604" stroke-width="${size * 0.16}" stroke-linejoin="round">${t}</text><text x="${x}" y="${y}" text-anchor="middle" font-family="Anton" font-size="${size}" fill="${fill}">${t}</text></g>`;
let s = `<defs><clipPath id="L"><path d="M0 0 H880 L1000 1080 H0Z"/></clipPath><clipPath id="R"><path d="M880 0 H1920 V1080 H1000Z"/></clipPath>
<radialGradient id="g1" cx="0.3" cy="0.6" r="0.6"><stop offset="0" stop-color="#FFB45A" stop-opacity=".55"/><stop offset="1" stop-color="#FFB45A" stop-opacity="0"/></radialGradient>
<radialGradient id="g2" cx="0.7" cy="0.5" r="0.55"><stop offset="0" stop-color="#FF8A3A" stop-opacity=".6"/><stop offset="1" stop-color="#FF8A3A" stop-opacity="0"/></radialGradient></defs>`;
s += `<g clip-path="url(#L)">${utahValley({ mode: 'dusk', sun: [200, 560], cabin: [640, 720, 0.75] })}<rect width="1920" height="1080" fill="#2A1A10" opacity=".2"/><rect width="1920" height="1080" fill="url(#g1)"/>${put(char({ age: 'baby', expr: 'angry', skin: 'light', blanket: '#C9B89A', h: 300 }), 420, 1040, 1.35)}</g>`;
s += `<g clip-path="url(#R)">${prairie({ mode: 'night', horizon: 760 })}${rails(900)}${expressCar(1560, 960, 1.0, true)}${P.smokeCloud(1600, 480, 2.4, '#B8A8A0')}${W.fire(1560, 720, 1.5)}<rect width="1920" height="1080" fill="url(#g2)"/>`;
s += `${put(char(BC), 1300, 1080, 1.6)}</g>`;
s += `<path d="M880 0 L1000 1080" stroke="#0A0604" stroke-width="22"/><path d="M880 0 L1000 1080" stroke="#F4E6C8" stroke-width="8"/>`;
s += txt(400, 210, 'AGE 0', 190, '#FFFFFF', -3) + txt(1440, 200, 'TRAIN ROBBER', 160, '#E8302A', 2);
await open(1280 / 1920); await snap(s, process.argv[2] || '/home/claude/lived/butch/out/thumbnail.png', '#000'); await close();
