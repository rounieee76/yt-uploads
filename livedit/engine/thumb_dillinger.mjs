import { char, put } from './chars.mjs';
import { room, P } from './bgs.mjs';
import { theater, D } from './dill.mjs';
import { open, snap, close } from './snap.mjs';
const JD = { hair: 'slick', hairColor: '#5A3A22', hat: 'fedora', hatColor: '#6A5A48', outfit: 'suit', colors: { top: '#5A5048', legs: '#4A423C' }, skin: 'light', pocketSquare: true, expr: 'smirk', pose: 'stand' };
const txt = (x, y, t, size, fill, rot = 0) => `<g transform="rotate(${rot} ${x} ${y})"><text x="${x}" y="${y}" text-anchor="middle" font-family="Anton" font-size="${size}" fill="none" stroke="#0A0604" stroke-width="${size * 0.16}" stroke-linejoin="round">${t}</text><text x="${x}" y="${y}" text-anchor="middle" font-family="Anton" font-size="${size}" fill="${fill}">${t}</text></g>`;
let s = `<defs><clipPath id="L"><path d="M0 0 H880 L1000 1080 H0Z"/></clipPath><clipPath id="R"><path d="M880 0 H1920 V1080 H1000Z"/></clipPath>
<radialGradient id="g1" cx="0.3" cy="0.5" r="0.6"><stop offset="0" stop-color="#FFB45A" stop-opacity=".7"/><stop offset="1" stop-color="#FFB45A" stop-opacity="0"/></radialGradient>
<radialGradient id="g2" cx="0.7" cy="0.55" r="0.6"><stop offset="0" stop-color="#E8302A" stop-opacity=".5"/><stop offset="1" stop-color="#E8302A" stop-opacity="0"/></radialGradient><filter id="glow"><feGaussianBlur stdDeviation="18"/></filter></defs>`;
s += `<g clip-path="url(#L)">${room({ wall: '#8A6A4A', pattern: 'damask', floor: '#5A3E2A', horizon: 820 })}<rect width="1920" height="1080" fill="#2A1A10" opacity=".35"/><rect width="1920" height="1080" fill="url(#g1)"/>${P.crib(460, 1110)}${put(char({ age: 'baby', expr: 'angry', skin: 'light', blanket: '#C9B89A', h: 300 }), 460, 1000, 1.3)}${P.oilLamp(150, 760, 1.4)}<ellipse cx="150" cy="580" rx="140" ry="140" fill="#FFC870" opacity=".35" filter="url(#glow)"/></g>`;
s += `<g clip-path="url(#R)"><g transform="translate(560 120) scale(0.85)">${theater({ mode: 'night' })}</g><rect width="1920" height="1080" fill="#0A0A20" opacity=".4"/><rect width="1920" height="1080" fill="url(#g2)"/>`;
s += `${put(char(JD), 1420, 1560, 2.2)}${D.tommy(1560, 930, 1.5, -32)}</g>`;
s += `<path d="M880 0 L1000 1080" stroke="#0A0604" stroke-width="22"/><path d="M880 0 L1000 1080" stroke="#F4E6C8" stroke-width="8"/>`;
s += txt(440, 210, 'AGE 0', 190, '#FFFFFF', -3) + txt(1430, 190, 'PUBLIC ENEMY #1', 128, '#E8302A', 2);
await open(1280 / 1920); await snap(s, process.argv[2] || '/home/claude/lived/dillinger/out/thumbnail.png', '#000'); await close();
