import { char, put } from './chars.mjs';
import { P } from './bgs.mjs';
import { charleston, alcatraz } from './harlem.mjs';
import { open, snap, close } from './snap.mjs';
const BU = { hair: 'short', hairColor: '#141010', mustache: true, hat: 'fedora', hatColor: '#4A4A52', outfit: 'suit', skin: 'dark', expr: 'angry', pose: 'cross', pocketSquare: true };
const txt = (x, y, t, size, fill, rot = 0) => `<g transform="rotate(${rot} ${x} ${y})"><text x="${x}" y="${y}" text-anchor="middle" font-family="Anton" font-size="${size}" fill="none" stroke="#0A0604" stroke-width="${size * 0.16}" stroke-linejoin="round">${t}</text><text x="${x}" y="${y}" text-anchor="middle" font-family="Anton" font-size="${size}" fill="${fill}">${t}</text></g>`;
let s = `<defs><clipPath id="L"><path d="M0 0 H880 L1000 1080 H0Z"/></clipPath><clipPath id="R"><path d="M880 0 H1920 V1080 H1000Z"/></clipPath>
<radialGradient id="g1" cx="0.35" cy="0.6" r="0.6"><stop offset="0" stop-color="#FFB45A" stop-opacity=".6"/><stop offset="1" stop-color="#FFB45A" stop-opacity="0"/></radialGradient>
<radialGradient id="g2" cx="0.7" cy="0.5" r="0.55"><stop offset="0" stop-color="#FFD8A0" stop-opacity=".5"/><stop offset="1" stop-color="#FFD8A0" stop-opacity="0"/></radialGradient></defs>`;
s += `<g clip-path="url(#L)"><g transform="translate(-300 0)">${charleston({ mode: 'dusk', sun: [900, 560] })}</g><rect width="1920" height="1080" fill="#2A1A10" opacity=".3"/><rect width="1920" height="1080" fill="url(#g1)"/>${P.crib(450, 1110)}${put(char({ age: 'baby', expr: 'angry', skin: 'dark', blanket: '#EDE4CE', bump: true, hairColor: '#141010', h: 300 }), 450, 1000, 1.3)}</g>`;
s += `<g clip-path="url(#R)"><g transform="translate(300 40)">${alcatraz({ mode: 'night', moon: [600, 200], x: 600, s: 0.9 })}</g><rect width="1920" height="1080" fill="#0A0A20" opacity=".2"/><rect width="1920" height="1080" fill="url(#g2)"/>`;
s += `${put(char(BU), 1480, 1580, 2.25)}</g>`;
s += `<path d="M880 0 L1000 1080" stroke="#0A0604" stroke-width="22"/><path d="M880 0 L1000 1080" stroke="#F4E6C8" stroke-width="8"/>`;
s += txt(440, 210, 'AGE 0', 190, '#FFFFFF', -3) + txt(1450, 190, 'KING OF HARLEM', 136, '#E8302A', 2);
await open(1280 / 1920); await snap(s, process.argv[2] || '/home/claude/lived/bumpy/out/thumbnail.png', '#000'); await close();
