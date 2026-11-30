import { char, put } from './chars.mjs';
import { P } from './bgs.mjs';
import { cotton, shackIn, alsace, A } from './audie.mjs';
import { open, snap, close } from './snap.mjs';
const AM = { hair: 'short', hairColor: '#A8743E', outfit: 'gi', hat: 'm1', hatColor: '#5E6244', skin: 'light', expr: 'angry', h: 440, pose: 'hold', holding: `<g transform="rotate(-10)">${A.mg()}</g>` };
const txt = (x, y, t, size, fill, rot = 0) => `<g transform="rotate(${rot} ${x} ${y})"><text x="${x}" y="${y}" text-anchor="middle" font-family="Anton" font-size="${size}" fill="none" stroke="#0A0604" stroke-width="${size * 0.16}" stroke-linejoin="round">${t}</text><text x="${x}" y="${y}" text-anchor="middle" font-family="Anton" font-size="${size}" fill="${fill}">${t}</text></g>`;
let s = `<defs><clipPath id="L"><path d="M0 0 H880 L1000 1080 H0Z"/></clipPath><clipPath id="R"><path d="M880 0 H1920 V1080 H1000Z"/></clipPath>
<radialGradient id="g1" cx="0.3" cy="0.6" r="0.6"><stop offset="0" stop-color="#FFB45A" stop-opacity=".6"/><stop offset="1" stop-color="#FFB45A" stop-opacity="0"/></radialGradient>
<radialGradient id="g2" cx="0.62" cy="0.65" r="0.55"><stop offset="0" stop-color="#FF8A3A" stop-opacity=".55"/><stop offset="1" stop-color="#FF8A3A" stop-opacity="0"/></radialGradient></defs>`;
s += `<g clip-path="url(#L)">${shackIn({ mode: 'night' })}<rect width="1920" height="1080" fill="#2A1A10" opacity=".25"/><rect width="1920" height="1080" fill="url(#g1)"/>${P.crib(440, 1110)}${put(char({ age: 'baby', expr: 'angry', skin: 'light', blanket: '#C9B89A', h: 300 }), 440, 1000, 1.3)}</g>`;
s += `<g clip-path="url(#R)">${alsace({ mode: 'dusk', tanks: true })}<rect width="1920" height="1080" fill="#1A1020" opacity=".15"/>${A.m10(1420, 1180, 1.35, true)}<rect width="1920" height="1080" fill="url(#g2)"/>`;
s += `${put(char(AM), 1470, 1060, 1.55)}</g>`;
s += `<path d="M880 0 L1000 1080" stroke="#0A0604" stroke-width="22"/><path d="M880 0 L1000 1080" stroke="#F4E6C8" stroke-width="8"/>`;
s += txt(400, 210, 'AGE 0', 190, '#FFFFFF', -3) + txt(1440, 200, 'ALONE VS 250', 150, '#E8302A', 2);
await open(1280 / 1920); await snap(s, process.argv[2] || '/home/claude/lived/audie/out/thumbnail.png', '#000'); await close();
