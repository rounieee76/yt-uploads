import { char, put } from './chars.mjs';
import { P } from './bgs.mjs';
import { bakery, warehouseFront, N } from './ness.mjs';
import { open, snap, close } from './snap.mjs';
const EN = { hair: 'slick', hairColor: '#6A4A2A', hat: 'fedora', hatColor: '#5A5450', outfit: 'suit', colors: { top: '#3E4A5A', legs: '#343E4C' }, skin: 'light', expr: 'angry', pose: 'cross' };
const txt = (x, y, t, size, fill, rot = 0) => `<g transform="rotate(${rot} ${x} ${y})"><text x="${x}" y="${y}" text-anchor="middle" font-family="Anton" font-size="${size}" fill="none" stroke="#0A0604" stroke-width="${size * 0.16}" stroke-linejoin="round">${t}</text><text x="${x}" y="${y}" text-anchor="middle" font-family="Anton" font-size="${size}" fill="${fill}">${t}</text></g>`;
let s = `<defs><clipPath id="L"><path d="M0 0 H880 L1000 1080 H0Z"/></clipPath><clipPath id="R"><path d="M880 0 H1920 V1080 H1000Z"/></clipPath>
<radialGradient id="g1" cx="0.35" cy="0.55" r="0.6"><stop offset="0" stop-color="#FFB45A" stop-opacity=".6"/><stop offset="1" stop-color="#FFB45A" stop-opacity="0"/></radialGradient>
<radialGradient id="g2" cx="0.62" cy="0.45" r="0.55"><stop offset="0" stop-color="#FFF0C0" stop-opacity=".55"/><stop offset="1" stop-color="#FFF0C0" stop-opacity="0"/></radialGradient></defs>`;
s += `<g clip-path="url(#L)"><g transform="translate(-520 0)">${bakery()}</g><rect x="0" y="20" width="700" height="130" fill="#D8C29A"/><rect width="1920" height="1080" fill="#2A1A10" opacity=".35"/><rect width="1920" height="1080" fill="url(#g1)"/>${P.crib(450, 1110)}${put(char({ age: 'baby', expr: 'angry', skin: 'light', blanket: '#EDE4CE', h: 300 }), 450, 1000, 1.3)}</g>`;
s += `<g clip-path="url(#R)"><g transform="translate(500 0)">${warehouseFront({ smashed: true })}<rect x="440" y="160" width="1040" height="120" fill="#7A4A36"/></g><rect width="1920" height="1080" fill="#0A0A20" opacity=".25"/><rect width="1920" height="1080" fill="url(#g2)"/>`;
s += `${N.steelTruck(1080, 1080, 0.75)}${put(char(EN), 1500, 1560, 2.2)}</g>`;
s += `<path d="M880 0 L1000 1080" stroke="#0A0604" stroke-width="22"/><path d="M880 0 L1000 1080" stroke="#F4E6C8" stroke-width="8"/>`;
s += txt(440, 210, 'AGE 0', 190, '#FFFFFF', -3) + txt(1440, 200, 'UNTOUCHABLE', 150, '#E8302A', 2);
await open(1280 / 1920); await snap(s, process.argv[2] || '/home/claude/lived/ness/out/thumbnail.png', '#000'); await close();
