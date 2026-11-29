import { room, street, sky, P } from '/home/claude/lived/kit/bgs.mjs';
import { char, put } from '/home/claude/lived/kit/chars.mjs';
import { cemetery } from '/home/claude/lived/kit/mob.mjs';
import { horse } from '/home/claude/lived/kit/west.mjs';
import { olonets, field, manor, warsaw, camp, gate, barracks, campBakery, forest, italy, cell, memorial, Z } from '/home/claude/lived/kit/poland.mjs';

// ---- cast (one look per person, all through the video) ----
const SK = 'light';
const WP = { hair: 'slick', hairColor: '#6A4A2E', outfit: 'uhlan', hat: 'rogatywka', hatColor: '#6E7252', skin: SK, expr: 'neutral' };
const WP_N = { ...WP, hat: 'none' };
const WP_CIV = { hair: 'slick', hairColor: '#6A4A2E', outfit: 'coat', hat: 'fedora', hatColor: '#4A4640', skin: SK, expr: 'neutral' };
const WP_FARM = { hair: 'slick', hairColor: '#6A4A2E', outfit: 'shirt', skin: SK, expr: 'smile' };
const WP_SUIT = { hair: 'slick', hairColor: '#6A4A2E', outfit: 'suit', skin: SK, expr: 'smile' };
const WP_CAMP = { hair: 'shaved', outfit: 'camp', number: '4859', hat: 'prisoncap', hatColor: '#3A4870', skin: SK, expr: 'neutral', stubble: true };
const WP_KID = { age: 'kid', hair: 'short', hairColor: '#8A6A44', outfit: 'kid', skin: SK, expr: 'smile' };
const WP_TEEN = { age: 'teen', hair: 'short', hairColor: '#7A5A3A', outfit: 'teen', hat: 'cap', hatColor: '#5E6246', skin: SK, expr: 'neutral' };
const WP_FIGHT = { hair: 'slick', hairColor: '#6A4A2E', outfit: 'insurgent', hat: 'stahl', hatColor: '#6A6A5A', skin: SK, expr: 'angry' };
const JULIAN = { hair: 'grey', hairColor: '#8A847C', mustache: true, outfit: 'coat', hat: 'cap', hatColor: '#3A4A3A', skin: SK, expr: 'neutral', h: 470 };
const LUDWIKA = { hair: 'bun', hairColor: '#5A3E2A', outfit: 'dress', colors: { top: '#5A4A6A', legs: '#5A4A6A' }, skin: SK, h: 430, expr: 'smile' };
const MARIA = { hair: 'bun', hairColor: '#8A5A3A', outfit: 'gown', skin: SK, h: 420, expr: 'smile' };
const KID = (o = {}) => ({ age: 'kid', hair: 'short', hairColor: '#8A6A44', outfit: 'kid', skin: SK, expr: 'smile', ...o });
const GUARD = (o = {}) => ({ hair: 'short', outfit: 'guard', hat: 'stahl', hatColor: '#5E625A', skin: SK, expr: 'angry', ...o });
const PRIS = (o = {}) => ({ hair: 'shaved', outfit: 'camp', number: String(o.n || 3012), hat: 'prisoncap', hatColor: '#3A4870', skin: SK, expr: 'sad', stubble: true, ...o });
const JAN = PRIS({ n: 5430, hairColor: '#4A3A2A' }), EDWARD = PRIS({ n: 12969 });
const SECPOL = (o = {}) => ({ hair: 'short', outfit: 'secpol', hat: 'peaked', hatColor: '#5E6248', bandColor: '#8E2A24', skin: SK, expr: 'smirk', ...o });
const OFFICER = (o = {}) => ({ hair: 'short', hairColor: '#4A3A2A', mustache: true, outfit: 'uhlan', hat: 'rogatywka', hatColor: '#6E7252', skin: SK, expr: 'neutral', ...o });
const JUDGE = { hair: 'bald', hairColor: '#6A6A6A', outfit: 'robe', skin: SK, expr: 'angry', glasses: true };
const SERAF = { hair: 'grey', hairColor: '#9A948A', mustache: true, outfit: 'coat', skin: SK, expr: 'shock', h: 460 };
const CIV = (o = {}) => ({ hair: 'short', outfit: 'coat', hat: 'cap', hatColor: '#3A3A40', skin: SK, expr: 'shock', ...o });

// ---- light presets ----
const NIGHT_IN = (lamps, rim = ['#FFB45A', -5, 0, 0.9]) => ({ amb: ['#2E3C6E', 0.5], lights: lamps, rim });
const NIGHT_OUT = (lamps = [], rim = ['#9FC0FF', 5, 0, 0.7]) => ({ amb: ['#223460', 0.55], lights: lamps, rim });
const DAY_IN = (sun, rim = ['#FFE2A8', -5, 0, 0.6]) => ({ amb: ['#F2D8B0', 0.12], lights: sun ? [sun] : [], rim, rays: sun ? [sun[0], sun[1], '#FFE6B0', 0.35] : null });
const DAY_OUT = (sun = [1600, 180]) => ({ amb: ['#F2C890', 0.12], lights: [[sun[0], sun[1], 900, '#FFE6B0', 0.3, 0]], rim: ['#FFE6B0', 6, 0, 0.7] });
const DUSK = (lamps = []) => ({ amb: ['#C8784A', 0.3], lights: lamps, rim: ['#FFB070', -6, 0, 0.9] });
const SNOW = { amb: ['#9AB0D0', 0.25], lights: [[1500, 200, 900, '#E8F0FF', 0.25, 0]], rim: ['#E8F0FF', 5, 0, 0.6] };
const GREY = { amb: ['#4A5470', 0.45], lights: [[1500, 200, 800, '#C8D0E0', 0.25, 0]], rim: ['#C8D0E0', 5, 0, 0.5] };
const DARK = (x = 960, y = 300, c = '#FFB45A') => ({ amb: ['#2A2A40', 0.32], lights: [[x, y, 900, c, 0.5, 0]], rim: [c, 6, 0, 1.1] });
const PORTRAIT = (c = '#FFB45A') => ({ amb: ['#2A2A40', 0.35], lights: [[600, 300, 800, c, 0.5, 0]], rim: [c, -8, 0, 1.3] });
const COLDP = { amb: ['#2A3450', 0.45], lights: [[600, 300, 800, '#9FC0FF', 0.4, 0]], rim: ['#9FC0FF', -8, 0, 1.1] };
const SEARCH = { amb: ['#1A2240', 0.6], lights: [[1500, 300, 900, '#FFF6C8', 0.45, 0.15]], rim: ['#FFF6C8', 6, 0, 0.9] };
const BULB = { amb: ['#1E1E26', 0.55], lights: [[700, 170, 650, '#FFE8A0', 0.55, 0.12]], rim: ['#FFE8A0', -6, 0, 1.0] };
const OVEN = { amb: ['#3A2A40', 0.35], lights: [[1400, 620, 800, '#FF9A3A', 0.55, 0.35]], rim: ['#FFB45A', 6, 0, 1.0] };
const FIRE = { amb: ['#3A1A14', 0.35], lights: [[960, 600, 1000, '#FF8A3A', 0.6, 0.6]], rim: ['#FF9A4A', -6, 0, 1.1] };
const FLASH = { amb: ['#F2D8B0', 0.15], lights: [[600, 400, 300, '#FFFFFF', 0.6, 0.9], [1300, 400, 300, '#FFFFFF', 0.6, 0.9]] };
const CANDLE = { amb: ['#1A1420', 0.5], lights: [[960, 760, 900, '#FFC86A', 0.55, 0.25]], rim: ['#FFC86A', 6, 0, 1.0] };
const warm = (x, y, r = 520, k = 0.55, fl = 0.3) => [x, y, r, '#FFB45A', k, fl];
const C = (c, x, y, s = 1, flip = false) => ({ c, x, y, s, flip });
const BLACK = (c = '#14121A') => `<rect width="1920" height="1080" fill="${c}"/>`;
const PARLOR = (mode = 'day') => room({ wall: '#7A6A52', pattern: 'damask', floor: '#5A3E2A', windows: [{ x: 1300, y: 150, w: 420, h: 400, mode, view: 'yard', curtain: '#6A2A24' }], frames: [{ x: 320, y: 230, w: 200, h: 150, art: 'landscape' }] });
const HQ = (mode = 'night') => room({ wall: '#4A4A44', pattern: 'panel', floor: '#3A2E24', windows: [{ x: 1350, y: 150, w: 380, h: 380, mode, view: 'city' }] });
const COURT = () => room({ wall: '#5A4A3A', pattern: 'panel', floor: '#3A2E24', windows: [{ x: 120, y: 120, w: 260, h: 500, mode: 'day', view: 'city' }, { x: 1540, y: 120, w: 260, h: 500, mode: 'day', view: 'city' }] }) + put(char(JUDGE), 960, 440, 0.55) + P.bench(960, 680, 1000);
const BABY = '<g transform="scale(1.6)"><ellipse cx="0" cy="-10" rx="46" ry="30" fill="#EDE4CE" stroke="#24170F" stroke-width="4"/><circle cx="-30" cy="-26" r="22" fill="#F2C9A4" stroke="#24170F" stroke-width="4"/></g>';
const BOOK = '<g transform="rotate(-10)"><rect x="-60" y="-80" width="120" height="150" rx="6" fill="#7A2A24" stroke="#24170F" stroke-width="4"/><rect x="-50" y="-70" width="100" height="18" fill="#C9A24A"/></g>';
const RIFLE = Z.rifle();
const LANCE = '<g transform="rotate(-8)"><rect x="-6" y="-520" width="12" height="640" fill="#8A6A44" stroke="#24170F" stroke-width="3"/><path d="M-14 -520 L0 -590 L14 -520Z" fill="#C9C4BC" stroke="#24170F" stroke-width="3"/><path d="M6 -510 L60 -495 L6 -470Z" fill="#F3EEE2" stroke="#24170F" stroke-width="3"/><path d="M6 -490 L60 -495 L6 -470Z" fill="#C9302A"/></g>';
const DEPTH = { fg: 1.0, fgdark: 0.95 };

export default [
  // ---------------- PROLOGUE ----------------
  { id: 'p01', cue: '@0', bg: () => gate({ mode: 'night' }), chars: [C({ ...WP_CIV, expr: 'neutral' }, 960, 1060, 0.85)], light: SEARCH, fx: ['fog'], cam: 'in', tag: 'AUSCHWITZ, 1940', big: 'VOLUNTEER' },
  { id: 'p02', cue: 'On purpose.', bg: () => BLACK(), chars: [C({ ...WP_CIV, expr: 'smirk' }, 960, 1400, 2.4)], light: PORTRAIT(), cam: 'crash', big: 'ON PURPOSE' },
  { id: 'p03', cue: "You'd survive two and a half years inside.", bg: () => camp({ mode: 'storm' }), chars: [C({ ...WP_CAMP, expr: 'sad' }, 960, 1060, 1.0)], light: GREY, fx: ['rain'], cam: 'in', tag: '2½ YEARS INSIDE' },
  { id: 'p04', cue: "You'd smuggle the truth out to the whole world.", bg: () => BLACK(), mid: () => Z.report(960, 560, 1.2, 4), light: DARK(960, 300), fx: ['dust'], cam: 'in' },
  { id: 'p05', cue: "Then you'd break out through a bakery door.", bg: () => campBakery(), chars: [C({ ...WP_CAMP, expr: 'shock', pose: 'run' }, 700, 1060, 1.0)], light: OVEN, fx: ['embers'], cam: 'crash', shake: 0.3, big: 'ESCAPE' },
  { id: 'p06', cue: 'And the people who finally kill you?', bg: () => cell({ mode: 'night' }), chars: [C({ ...WP_N, outfit: 'coat', expr: 'sad', bandage: true }, 960, 1080, 1.05)], light: BULB, cam: 'in' },
  { id: 'p07', cue: 'Not the Nazis.', bg: () => BLACK(), chars: [C(GUARD({ pose: 'cross' }), 960, 1400, 2.4)], light: COLDP, cam: 'crash', big: 'NOT THE NAZIS' },
  { id: 'p08', cue: 'Your own country.', bg: () => BLACK(), chars: [C(SECPOL({ pose: 'cross' }), 960, 1400, 2.4)], light: PORTRAIT('#FF6A4A'), cam: 'crash', shake: 0.2, big: 'HIS OWN COUNTRY' },
  { id: 'p10', cue: "You're a baby in a cold Russian town near the Finnish border.", bg: () => olonets({ mode: 'snow' }), mid: () => P.crib(960, 960), chars: [C({ age: 'baby', expr: 'sleep', skin: SK, blanket: '#C9B89A' }, 960, 880, 1.1)], light: SNOW, fx: ['snow'], cam: 'in', tag: 'AGE 0' },
  { id: 'p11', cue: 'No sword. No horse. Not even a country.', bg: () => BLACK(), mid: () => Z.map(960, 560, 1.2), light: DARK(960, 300), cam: 'in', big: 'NO COUNTRY' },
  { id: 'p12', cue: "You're born on May 13th, 1901, in Olonets.", bg: () => olonets({ mode: 'snow' }), chars: [C({ ...JULIAN, expr: 'smile' }, 760, 1040, 1.05), C({ ...LUDWIKA, pose: 'hold', holding: BABY }, 1100, 1040, 1.0, true)], light: SNOW, fx: ['snow'], cam: 'panR', tag: 'OLONETS, 1901' },
  { id: 'p13', cue: 'Your family is Polish.', bg: () => PARLOR('night'), chars: [C({ ...JULIAN }, 760, 1040, 1.05), C({ ...LUDWIKA, pose: 'hold', holding: BABY }, 1100, 1040, 1.0, true)], light: NIGHT_IN([warm(960, 400, 700, 0.5, 0.3)]), cam: 'in' },
  { id: 'p14', cue: "But Poland doesn't exist on the map.", bg: () => BLACK(), mid: () => Z.map(960, 560, 1.3), light: DARK(960, 300), cam: 'in', tag: '1901' },
  { id: 'p15', cue: 'Russia, Germany and Austria carved it up long ago.', bg: () => BLACK(), mid: () => Z.map(960, 560, 1.6), light: DARK(960, 300), cam: 'crash', big: 'CARVED UP' },
  { id: 'p16', cue: 'Your grandfather fought the Russians in the uprising of 1863.', bg: () => field({ mode: 'dusk' }), chars: [C(OFFICER({ hair: 'grey', hairColor: '#9A948A', outfit: 'coat', pose: 'point', expr: 'shout' }), 900, 1040, 1.05)], light: DUSK(), fx: ['dust'], cam: 'panR', tag: 'UPRISING, 1863' },
  { id: 'p17', cue: 'So the Tsar took his land and sent the family deep into Russia.', bg: () => olonets({ mode: 'storm' }), chars: [C(CIV({ hair: 'grey', expr: 'sad', hat: 'none' }), 700, 1040, 1.0), C({ ...LUDWIKA, h: 420, expr: 'sad', hair: 'bun', hairColor: '#7A6A5A' }, 960, 1040, 0.95), C(KID({ expr: 'sad' }), 1180, 1050, 0.9, true)], light: GREY, fx: ['snow'], cam: 'panL', tag: 'EXILE' },
  { id: 'p18', cue: "That's why you're born here", bg: () => olonets({ mode: 'night' }), light: NIGHT_OUT([warm(420, 900, 300, 0.4, 0.2)]), fx: ['snow'], cam: 'out', tag: '1,000 MILES FROM HOME' },

  // ---------------- I ----------------
  { id: 'c1a', cue: 'Your father, Julian, is a forest inspector.', bg: () => forest({ mode: 'day' }), chars: [C({ ...JULIAN, pose: 'point' }, 900, 1040, 1.1)], light: SNOW, fx: ['snow'], cam: 'in', tag: 'JULIAN PILECKI' },
  { id: 'c1b', cue: 'Your mother, Ludwika, raises five kids.', bg: () => PARLOR('day'), chars: [C({ ...LUDWIKA, pose: 'hips' }, 560, 1040, 1.05), C(KID({ age: 'teen', outfit: 'teen', hair: 'bob', hairColor: '#7A5A3A' }), 800, 1040, 0.95), C(KID({ hair: 'bob', hairColor: '#9A7A4A' }), 1000, 1040, 0.85), C({ ...WP_KID }, 1190, 1040, 0.85, true), C(KID({ hairColor: '#6A4A2E' }), 1380, 1040, 0.8, true)], light: DAY_IN([1500, 350, 800, '#FFE6B0', 0.4]), cam: 'panR', tag: 'LUDWIKA · 5 KIDS' },
  { id: 'c1c', cue: 'And every night, she reads to you.', bg: () => PARLOR('night'), mid: () => P.oilLamp(1250, 700, 1), chars: [C({ ...LUDWIKA, pose: 'hold', holding: BOOK }, 820, 1040, 1.05), C({ ...WP_KID, expr: 'smile' }, 1100, 1050, 0.9, true)], light: NIGHT_IN([warm(1250, 640, 600, 0.6, 0.35)]), cam: 'in', tag: 'EVERY NIGHT' },
  { id: 'c1d', cue: 'Old Polish novels about knights, cavalry and lost battles.', bg: () => field({ mode: 'dusk' }), mid: () => horse(600, 990, 0.8, '#5A3A22', false, { gallop: true }) + horse(1250, 960, 0.7, '#7A5A3A', true, { gallop: true }), light: DUSK(), fx: ['dust'], cam: 'panR', big: 'KNIGHTS' },
  { id: 'c1e', cue: "Heroes who never give up, even when it's hopeless.", bg: () => BLACK(), chars: [C({ ...WP_KID, expr: 'grin' }, 960, 1300, 2.2)], light: PORTRAIT(), cam: 'in' },
  { id: 'c1f', cue: 'Remember those stories.', bg: () => BLACK(), mid: () => put(BOOK, 960, 560, 3), light: DARK(960, 400), cam: 'in', hold: true },
  { id: 'c1g', cue: 'In 1910, your mother takes the kids to Vilnius', bg: () => warsaw({ mode: 'day' }), chars: [C({ ...LUDWIKA, pose: 'hold', holding: put(P.hat(0, 0, 0.6, '#5A3A2A'), 0, 0, 1) }, 760, 1040, 1.0), C({ ...WP_KID }, 1000, 1050, 0.85), C(KID({ hair: 'bob' }), 1180, 1050, 0.82, true)], light: DAY_OUT(), cam: 'panR', tag: 'VILNIUS, 1910' },
  { id: 'c1h', cue: 'Your father stays behind with his trees.', bg: () => forest({ mode: 'day' }), chars: [C({ ...JULIAN, expr: 'sad' }, 1100, 1040, 1.0, true)], light: SNOW, fx: ['snow'], cam: 'out' },
  { id: 'c1i', cue: 'At thirteen, you join the scouts.', bg: () => forest({ mode: 'day' }), chars: [C({ ...WP_TEEN, pose: 'wave', expr: 'grin' }, 760, 1040, 1.0), C({ ...WP_TEEN, hairColor: '#4A3A2A', pose: 'cross' }, 1060, 1040, 0.95, true), C({ ...WP_TEEN, hairColor: '#9A7A4A', expr: 'smile' }, 1300, 1040, 0.92, true)], light: DAY_OUT([400, 160]), cam: 'in', tag: 'AGE 13' },
  { id: 'c1j', cue: 'Secret scouts.', bg: () => forest({ mode: 'night' }), chars: [C({ ...WP_TEEN, expr: 'smirk', pose: 'cross' }, 960, 1300, 2.0)], light: FIRE, fx: ['embers'], cam: 'crash', big: 'SECRET' },
  { id: 'c1k', cue: 'Because in the Russian Empire, even a Polish scout troop is illegal.', bg: () => forest({ mode: 'night' }), chars: [C({ ...WP_TEEN, expr: 'worried' }, 760, 1040, 1.0), C({ ...WP_TEEN, hairColor: '#4A3A2A', expr: 'worried' }, 1160, 1040, 0.95, true)], light: FIRE, fx: ['embers'], cam: 'in', tag: 'ILLEGAL' },

  // ---------------- II ----------------
  { id: 'c2a', cue: 'In 1918, the impossible happens.', bg: () => BLACK(), mid: () => Z.flag(960, 900, 1.1, 30), light: DARK(960, 300), cam: 'in', big: '1918' },
  { id: 'c2b', cue: 'And Poland comes back to life after a hundred and twenty years.', bg: () => warsaw({ mode: 'day' }), mid: () => Z.flag(420, 900, 0.9, 20) + Z.flag(1520, 900, 0.9, -20) + P.crowd(1060, 16, '#3A3430', 7), light: DAY_OUT(), fx: ['dust'], cam: 'up', tag: 'POLAND IS BACK', big: '123 YEARS' },
  { id: 'c2c', cue: 'It lasts about five minutes before the Red Army marches in.', bg: () => field({ mode: 'dusk' }), light: FIRE, fx: ['dust', 'embers'], cam: 'crash', shake: 0.3, big: 'RED ARMY' },
  { id: 'c2d', cue: "You're seventeen. You grab a rifle anyway.", bg: () => warsaw({ mode: 'dusk' }), chars: [C({ ...WP_TEEN, hat: 'rogatywka', hatColor: '#6E7252', expr: 'angry', pose: 'hold', holding: RIFLE }, 960, 1060, 1.05)], light: DUSK(), cam: 'in', tag: 'AGE 17' },
  { id: 'c2e', cue: "By 1920, you're a lancer in the cavalry.", bg: () => field({ mode: 'day' }), mid: () => horse(1250, 990, 0.9, '#5A3A22', true), chars: [C({ ...WP, pose: 'hold', holding: LANCE, expr: 'grin' }, 720, 1060, 1.05)], light: DAY_OUT(), cam: 'in', tag: 'LANCER, 1920' },
  { id: 'c2f', cue: 'You ride in the Battle of Warsaw', bg: () => field({ mode: 'dusk' }), mid: () => [260, 720, 1180, 1640].map((x, i) => horse(x, 990 + (i % 2) * 30, 0.7, ['#5A3A22', '#7A5A3A', '#3A2A1E', '#6A4A2A'][i], false, { gallop: true })).join(''), light: FIRE, fx: ['dust'], cam: 'panR', shake: 0.25, tag: 'BATTLE OF WARSAW, 1920' },
  { id: 'c2g', cue: "You're nineteen.", bg: () => BLACK(), chars: [C({ ...WP, expr: 'smirk' }, 960, 1400, 2.4)], light: PORTRAIT(), cam: 'in', tag: 'AGE 19' },
  { id: 'c2h', cue: "And you've already won the Cross of Valour.", bg: () => BLACK(), mid: () => Z.medal(960, 600, 2.2), light: DARK(960, 300, '#FFE6B0'), fx: ['dust'], cam: 'in' },
  { id: 'c2i', cue: 'Twice.', bg: () => BLACK(), mid: () => Z.medal(760, 600, 1.8) + Z.medal(1160, 600, 1.8), light: DARK(960, 300, '#FFE6B0'), cam: 'crash', big: 'TWICE' },

  // ---------------- III ----------------
  { id: 'c3a', cue: 'When the war ends, you do something strange for a war hero.', bg: () => field({ mode: 'day' }), chars: [C({ ...WP, pose: 'shrug', expr: 'smirk' }, 960, 1060, 1.05)], light: DAY_OUT(), cam: 'in' },
  { id: 'c3b', cue: 'You go home and become a farmer.', bg: () => manor({ mode: 'day' }), chars: [C({ ...WP_FARM, pose: 'hips', expr: 'grin' }, 760, 1060, 1.05)], light: DAY_OUT([400, 160]), cam: 'out', big: 'FARMER' },
  { id: 'c3c', cue: 'In 1926, you take over the family estate at Sukurcze.', bg: () => manor({ mode: 'day' }), light: DAY_OUT([400, 160]), fx: ['dust'], cam: 'panR', tag: 'SUKURCZE, 1926' },
  { id: 'c3d', cue: 'A white manor. Fields. Horses.', bg: () => manor({ mode: 'day' }), mid: () => horse(1450, 1000, 0.75, '#7A5A3A', true), chars: [C({ ...WP_FARM }, 700, 1060, 1.0)], light: DAY_OUT([400, 160]), cam: 'in' },
  { id: 'c3e', cue: 'You paint. You write poems.', bg: () => manor({ mode: 'day' }), mid: () => Z.easel(1250, 1040, 0.95), chars: [C({ ...WP_FARM, pose: 'reach', expr: 'smile' }, 860, 1060, 1.05)], light: DAY_OUT([400, 160]), cam: 'in', tag: 'PAINTER · POET' },
  { id: 'c3f', cue: "You're good at it.", bg: () => BLACK(), mid: () => Z.easel(960, 980, 1.4), light: DARK(960, 400, '#FFE6B0'), cam: 'in' },
  { id: 'c3g', cue: 'Then you meet Maria, the village schoolteacher.', bg: () => room({ wall: '#C9B89A', pattern: 'panel', floor: '#6A4A30', windows: [{ x: 1300, y: 150, w: 420, h: 400, mode: 'day', view: 'yard' }] }), chars: [C({ ...MARIA, pose: 'point' }, 860, 1040, 1.05), C({ ...WP_SUIT, expr: 'grin' }, 1250, 1040, 1.05, true)], light: DAY_IN([1500, 350, 800, '#FFE6B0', 0.4]), cam: 'in', tag: 'MARIA' },
  { id: 'c3h', cue: 'You marry her on April 7th, 1931.', bg: () => manor({ mode: 'day' }), chars: [C({ ...WP_SUIT, expr: 'grin' }, 840, 1060, 1.05), C({ ...MARIA, outfit: 'dress', colors: { top: '#F3EEE2', legs: '#F3EEE2' }, pose: 'hold', holding: P.flowers(0, 0, 0.6) }, 1100, 1060, 1.0, true)], light: DAY_OUT([400, 160]), fx: ['dust'], cam: 'in', tag: 'APRIL 7, 1931' },
  { id: 'c3i', cue: 'Your son Andrzej is born the next year.', bg: () => manor({ mode: 'day' }), chars: [C({ ...WP_SUIT }, 640, 1060, 1.05), C(KID({ hairColor: '#7A5A3A', expr: 'grin' }), 880, 1060, 0.75), C(KID({ hair: 'bob', hairColor: '#9A7A4A' }), 1060, 1060, 0.7, true), C({ ...MARIA }, 1300, 1060, 1.0, true)], light: DAY_OUT([400, 160]), cam: 'panR', tag: 'ANDRZEJ & ZOFIA' },
  { id: 'c3j', cue: 'These are the best years of your life.', bg: () => manor({ mode: 'dusk' }), chars: [C({ ...WP_SUIT, pose: 'hug' }, 860, 1060, 1.0), C({ ...MARIA }, 1100, 1060, 0.95, true)], light: DUSK(), fx: ['dust'], cam: 'out' },
  { id: 'c3k', cue: "You just don't know it yet.", bg: () => manor({ mode: 'night' }), light: NIGHT_OUT([warm(960, 700, 500, 0.4, 0.1)]), cam: 'in', hold: true },

  // ---------------- IV ----------------
  { id: 'c4a', cue: 'September 1st, 1939.', bg: () => BLACK(), light: FLASH, cam: 'crash', shake: 0.4, flash: 0.5, big: 'SEPT 1, 1939' },
  { id: 'c4b', cue: 'Germany invades Poland.', bg: () => field({ mode: 'dusk', tanks: true }), light: FIRE, fx: ['dust', 'embers'], cam: 'panL', shake: 0.3, tag: 'INVASION' },
  { id: 'c4c', cue: 'You lead a cavalry platoon against tanks.', bg: () => field({ mode: 'dusk', tanks: true }), mid: () => horse(420, 1000, 0.8, '#5A3A22'), chars: [C({ ...WP, expr: 'shout', pose: 'point' }, 820, 1060, 1.05)], light: FIRE, fx: ['dust'], cam: 'in', tag: 'HORSES VS TANKS' },
  { id: 'c4d', cue: "On September 17th, the Soviets invade from the other side.", bg: () => BLACK(), mid: () => Z.map(960, 560, 1.3), light: FIRE, cam: 'crash', shake: 0.2, big: 'TWO INVASIONS' },
  { id: 'c4e', cue: 'Poland is gone in five weeks.', bg: () => warsaw({ mode: 'dusk', ruins: true }), light: FIRE, fx: ['embers', 'dust'], cam: 'out', tag: '5 WEEKS' },
  { id: 'c4f', cue: "Now it's inside the Soviet Union.", bg: () => manor({ mode: 'storm' }), light: GREY, fx: ['rain'], cam: 'out', big: 'GONE' },
  { id: 'c4g', cue: 'Most men would hide and wait for it to end.', bg: () => warsaw({ mode: 'night' }), chars: [C(CIV({ expr: 'worried' }), 600, 1040, 0.95), C(CIV({ hat: 'none', hair: 'bob', outfit: 'dress', expr: 'worried' }), 1320, 1040, 0.9, true)], light: NIGHT_OUT(), cam: 'panR' },
  { id: 'c4h', cue: 'You go to Warsaw.', bg: () => warsaw({ mode: 'night' }), chars: [C({ ...WP_CIV, pose: 'pockets' }, 960, 1060, 1.05)], light: NIGHT_OUT([warm(1400, 400, 500, 0.3, 0.2)]), fx: ['fog'], cam: 'in', tag: 'WARSAW, 1939' },
  { id: 'c4i', cue: 'On November 9th, 1939', bg: () => HQ('night'), fg: () => P.table(960, 860, 700, '#5A3A24') + P.papers(860, 850, 4), chars: [C(OFFICER({ hat: 'none' }), 620, 1000, 1.0), C({ ...WP_CIV, hat: 'none', pose: 'point' }, 960, 1000, 1.05), C(OFFICER({ hat: 'none', hairColor: '#2A2A2A', mustache: false, expr: 'smirk' }), 1300, 1000, 1.0, true)], light: NIGHT_IN([warm(960, 500, 700, 0.55, 0.2)]), cam: 'in', tag: 'THE SECRET POLISH ARMY', depth: DEPTH },

  // ---------------- PAUSE ----------------
  { id: 'pz1', cue: 'Quick pause.', bg: () => BLACK(), chars: [C({ ...WP_CIV, expr: 'smile' }, 960, 1400, 2.4)], light: PORTRAIT(), cam: 'in' },
  { id: 'pz2', cue: 'Who should live next?', bg: () => BLACK(), light: DARK(), cam: 'crash', big: 'WHO NEXT?' },
  { id: 'pz3', cue: 'And subscribe', bg: () => gate({ mode: 'night' }), light: SEARCH, fx: ['fog'], cam: 'in' },

  // ---------------- V ----------------
  { id: 'c5a', cue: 'By 1940, rumours are coming out of a new German camp', bg: () => HQ('night'), chars: [C(OFFICER({ hat: 'none', expr: 'worried' }), 760, 1040, 1.0), C({ ...WP_CIV, hat: 'none', expr: 'worried' }, 1150, 1040, 1.05, true)], light: NIGHT_IN([warm(960, 400, 600, 0.45, 0.25)]), cam: 'in', tag: '1940' },
  { id: 'c5b', cue: 'The Germans call it Auschwitz.', bg: () => gate({ mode: 'night' }), light: SEARCH, fx: ['fog'], cam: 'in', tag: 'AUSCHWITZ' },
  { id: 'c5c', cue: 'People go in. Almost nobody comes out.', bg: () => camp({ mode: 'night' }), light: SEARCH, fx: ['fog'], cam: 'panR' },
  { id: 'c5e', cue: 'So you make a suggestion.', bg: () => HQ('night'), chars: [C(OFFICER({ hat: 'none', expr: 'shock' }), 700, 1040, 1.0), C({ ...WP_CIV, hat: 'none', pose: 'up', expr: 'neutral' }, 1150, 1040, 1.05, true)], light: NIGHT_IN([warm(960, 400, 600, 0.45, 0.25)]), cam: 'in' },
  { id: 'c5f', cue: 'And that someone should be you.', bg: () => BLACK(), chars: [C({ ...WP_CIV, hat: 'none', expr: 'neutral' }, 960, 1400, 2.4)], light: PORTRAIT(), cam: 'crash', big: 'ME.' },
  { id: 'c5g', cue: 'Your bosses give you fake papers.', bg: () => BLACK(), mid: () => Z.idCard(960, 560, 1.3), light: DARK(960, 300, '#FFE6B0'), fx: ['dust'], cam: 'in' },
  { id: 'c5h', cue: 'Remember that name.', bg: () => BLACK(), mid: () => Z.idCard(960, 560, 1.7, 'TOMASZ SERAFIŃSKI', 0), light: DARK(960, 300, '#FFE6B0'), cam: 'in', hold: true },
  { id: 'c5i', cue: 'On September 19th, 1940', bg: () => warsaw({ mode: 'day' }), mid: () => P.truck(1350, 1000, 0.9), chars: [C(GUARD({ pose: 'point', expr: 'shout' }), 900, 1050, 1.0, true), C(GUARD({ pose: 'hold', holding: RIFLE }), 1650, 1050, 0.95, true)], light: GREY, cam: 'panR', tag: 'WARSAW, SEPT 19, 1940', big: 'ROUNDUP' },
  { id: 'c5j', cue: 'Everyone runs.', bg: () => warsaw({ mode: 'day' }), chars: [C(CIV({ pose: 'run' }), 500, 1050, 0.95), C(CIV({ pose: 'run', hat: 'fedora', hatColor: '#4A4640' }), 800, 1050, 0.9), C(CIV({ pose: 'run', hat: 'none', hair: 'bob', outfit: 'dress' }), 1150, 1050, 0.9)], light: GREY, fx: ['dust'], cam: 'panL', shake: 0.2 },
  { id: 'c5k', cue: 'You walk straight into the roundup.', bg: () => warsaw({ mode: 'day' }), mid: () => P.truck(1450, 1000, 0.9), chars: [C({ ...WP_CIV, pose: 'pockets', expr: 'neutral' }, 760, 1060, 1.05), C(GUARD({ pose: 'point', expr: 'shout' }), 1180, 1050, 1.0, true)], light: GREY, cam: 'in', big: 'HE WALKS IN' },
  { id: 'c5l', cue: 'Read that again. You walk in.', bg: () => BLACK(), chars: [C({ ...WP_CIV, expr: 'neutral' }, 960, 1400, 2.4)], light: COLDP, cam: 'in', hold: true },
  { id: 'c5m', cue: 'Two days of beatings in a Warsaw barracks.', bg: () => cell({ mode: 'night' }), chars: [C({ ...WP_CIV, hat: 'none', expr: 'sad', bandage: true }, 900, 1080, 1.0), C(GUARD({ pose: 'fist' }), 1300, 1060, 1.0, true)], light: BULB, cam: 'in', shake: 0.25, tag: '2 DAYS' },
  { id: 'c5n', cue: 'Then a night train.', bg: () => forest({ mode: 'night' }), mid: () => P.train(1100, 900, 0.9), light: NIGHT_OUT([warm(1100, 700, 400, 0.3, 0.3)]), fx: ['fog'], cam: 'panL' },
  { id: 'c5o', cue: 'And on the night of September 21st', bg: () => gate({ mode: 'night' }), chars: [C({ ...WP_CIV, hat: 'none', expr: 'sad' }, 960, 1080, 0.8)], light: SEARCH, fx: ['fog'], cam: 'in', tag: 'SEPT 21, 1940', hold: true },

  // ---------------- VI ----------------
  { id: 'c6a', cue: 'They shave your head.', bg: () => barracks({ mode: 'day' }), chars: [C({ ...WP_CAMP, hat: 'none', expr: 'sad' }, 900, 1060, 1.05), C(GUARD({ hat: 'none', hair: 'short', pose: 'hold', holding: P.razor(0, 0, 0.6) }), 1280, 1060, 1.0, true)], light: GREY, cam: 'in' },
  { id: 'c6b', cue: 'And they take your name.', bg: () => BLACK(), mid: () => Z.idCard(960, 560, 1.4, 'TOMASZ SERAFIŃSKI', 0), light: COLDP, cam: 'out', big: 'NO NAME' },
  { id: 'c6c', cue: "From now on, you're number 4859.", bg: () => BLACK(), mid: () => Z.number(960, 560, 1.2), light: COLDP, cam: 'crash', shake: 0.2 },
  { id: 'c6d', cue: 'Remember that number.', bg: () => BLACK(), chars: [C({ ...WP_CAMP, expr: 'neutral' }, 960, 1400, 2.4)], light: COLDP, cam: 'in', hold: true },
  { id: 'c6e', cue: 'Hunger. Beatings. Roll calls in the freezing rain.', bg: () => camp({ mode: 'storm' }), chars: [0, 1, 2, 3, 4].map(i => C(PRIS({ n: 4100 + i * 77 }), 400 + i * 200, 1040, 0.85)).concat([C(GUARD({ pose: 'point', expr: 'shout' }), 1550, 1050, 0.95, true)]), light: GREY, fx: ['rain'], cam: 'panR', tag: 'ROLL CALL' },
  { id: 'c6f', cue: 'You nearly die from a beating.', bg: () => camp({ mode: 'storm' }), chars: [C({ ...WP_CAMP, pose: 'sit', expr: 'sad', bandage: true }, 900, 1080, 1.0), C(GUARD({ pose: 'fist' }), 1280, 1060, 1.0, true)], light: GREY, fx: ['rain'], cam: 'in', shake: 0.3 },
  { id: 'c6g', cue: 'Then you nearly die from pneumonia.', bg: () => barracks({ mode: 'night' }), chars: [C({ ...WP_CAMP, hat: 'none', pose: 'sit', expr: 'sleep' }, 960, 1080, 1.0)], light: COLDP, cam: 'in' },
  { id: 'c6h', cue: 'You keep going.', bg: () => camp({ mode: 'dawn' }), chars: [C({ ...WP_CAMP, expr: 'neutral' }, 960, 1060, 1.05)], light: DUSK(), cam: 'up', big: 'KEEP GOING' },
  { id: 'c6i', cue: 'You build a secret army inside the camp', bg: () => barracks({ mode: 'night' }), chars: [C(PRIS({ n: 3101, expr: 'neutral' }), 640, 1060, 0.95), C({ ...WP_CAMP, pose: 'point' }, 960, 1060, 1.0), C(PRIS({ n: 2234, expr: 'neutral' }), 1280, 1060, 0.95, true)], light: NIGHT_IN([warm(960, 500, 500, 0.4, 0.4)]), cam: 'in', tag: 'THE CAMP UNDERGROUND' },
  { id: 'c6j', cue: 'They steal food and medicine.', bg: () => barracks({ mode: 'night' }), chars: [C(PRIS({ n: 3101, expr: 'smirk', pose: 'hold', holding: Z.bread(0, 0, 0.8) }), 800, 1060, 1.0), C(PRIS({ n: 5577, expr: 'shock' }), 1150, 1060, 0.95, true)], light: NIGHT_IN([warm(960, 500, 500, 0.4, 0.4)]), cam: 'in' },
  { id: 'c6k', cue: 'And they get the truth out.', bg: () => BLACK(), mid: () => Z.report(960, 560, 1.2, -3), light: DARK(960, 300, '#FFE6B0'), fx: ['dust'], cam: 'in' },
  { id: 'c6l', cue: 'Your first report leaves the camp in October 1940', bg: () => gate({ mode: 'day' }), chars: [C(CIV({ hat: 'none', hair: 'shaved', expr: 'worried', pose: 'pockets' }), 960, 1060, 0.95)], light: GREY, cam: 'in', tag: 'OCTOBER 1940' },
  { id: 'c6m', cue: 'The man who used to write poems now writes the most important pages of the war.', bg: () => BLACK(), mid: () => Z.easel(620, 980, 1.0) + Z.report(1300, 560, 0.9, 3), light: DARK(960, 300, '#FFE6B0'), cam: 'panR' },
  { id: 'c6n', cue: 'this place is becoming a factory of death.', bg: () => camp({ mode: 'night' }), light: SEARCH, fx: ['fog'], cam: 'in', big: 'DO SOMETHING' },
  { id: 'c6o', cue: 'Once, you get a chance to escape through the sewers.', bg: () => camp({ mode: 'night' }), chars: [C({ ...WP_CAMP, expr: 'worried' }, 700, 1060, 1.0)], light: SEARCH, fx: ['fog'], cam: 'in' },
  { id: 'c6p', cue: 'You give your place to a man in more danger than you.', bg: () => barracks({ mode: 'night' }), chars: [C({ ...WP_CAMP, pose: 'reach', expr: 'smile' }, 820, 1060, 1.0), C(PRIS({ n: 7024, expr: 'shock' }), 1160, 1060, 0.95, true)], light: NIGHT_IN([warm(960, 500, 500, 0.4, 0.3)]), cam: 'in' },
  { id: 'c6q', cue: 'You even plan an uprising to free the whole camp.', bg: () => barracks({ mode: 'night' }), chars: [C(PRIS({ pose: 'fist', expr: 'angry' }), 600, 1060, 0.95), C({ ...WP_CAMP, pose: 'fist', expr: 'angry' }, 960, 1060, 1.0), C(PRIS({ n: 9011, pose: 'fist', expr: 'angry' }), 1320, 1060, 0.95, true)], light: FIRE, cam: 'in', big: 'UPRISING' },
  { id: 'c6r', cue: 'You wait for the signal from outside.', bg: () => camp({ mode: 'night' }), chars: [C({ ...WP_CAMP, expr: 'worried' }, 960, 1060, 0.95)], light: SEARCH, cam: 'out' },
  { id: 'c6s', cue: 'It never comes.', bg: () => BLACK(), chars: [C({ ...WP_CAMP, expr: 'sad' }, 960, 1400, 2.4)], light: COLDP, cam: 'in', hold: true },

  // ---------------- VII ----------------
  { id: 'c7a', cue: 'By 1943, the Gestapo is hunting your network.', bg: () => camp({ mode: 'night' }), chars: [C(GUARD({ pose: 'point', expr: 'shout' }), 700, 1050, 1.0), C(GUARD({ pose: 'hold', holding: RIFLE }), 1150, 1050, 0.95, true)], light: SEARCH, cam: 'panR', tag: '1943' },
  { id: 'c7b', cue: 'Your friends are disappearing.', bg: () => barracks({ mode: 'night' }), light: COLDP, fx: ['dust'], cam: 'out' },
  { id: 'c7c', cue: 'If you stay, you die.', bg: () => BLACK(), chars: [C({ ...WP_CAMP, expr: 'worried' }, 960, 1400, 2.4)], light: COLDP, cam: 'crash', big: 'STAY = DIE' },
  { id: 'c7d', cue: 'So you get yourself and two friends, Jan and Edward, onto the night shift at the camp bakery.', bg: () => campBakery(), chars: [C(JAN, 600, 1060, 0.95), C({ ...WP_CAMP, pose: 'cross' }, 960, 1060, 1.0), C(EDWARD, 1320, 1060, 0.95, true)], light: OVEN, fx: ['embers'], cam: 'in', tag: 'JAN · WITOLD · EDWARD' },
  { id: 'c7e', cue: "It's outside the main fence.", bg: () => camp({ mode: 'night' }), light: SEARCH, fx: ['fog'], cam: 'out' },
  { id: 'c7f', cue: 'On the night of April 26th, 1943, you cut the phone line.', bg: () => forest({ mode: 'night' }), mid: () => Z.phonePole(960, 1000, 1.1, true), light: NIGHT_OUT(), cam: 'in', tag: 'APRIL 26, 1943' },
  { id: 'c7g', cue: 'You open the back door with a copied key.', bg: () => BLACK(), mid: () => Z.key(960, 560, 2.2), light: DARK(960, 300, '#FFE6B0'), cam: 'crash' },
  { id: 'c7h', cue: 'And three men in striped uniforms run into the dark.', bg: () => forest({ mode: 'night' }), chars: [C({ ...JAN, pose: 'run', expr: 'shock' }, 600, 1060, 0.9), C({ ...WP_CAMP, pose: 'run', expr: 'angry' }, 900, 1060, 0.95), C({ ...EDWARD, pose: 'run', expr: 'shock' }, 1200, 1060, 0.9)], light: NIGHT_OUT(), fx: ['fog'], cam: 'panR', shake: 0.2, big: 'RUN' },
  { id: 'c7i', cue: 'You run for days.', bg: () => forest({ mode: 'dawn' }), chars: [C({ ...WP_CAMP, hat: 'none', pose: 'run', expr: 'worried' }, 960, 1060, 0.95)], light: DUSK(), cam: 'panL', tag: 'DAYS' },
  { id: 'c7j', cue: 'the man who opens the door is Tomasz Serafiński.', bg: () => olonets({ mode: 'night' }), chars: [C({ ...WP_CAMP, hat: 'none', expr: 'neutral' }, 760, 1060, 1.0), C({ ...SERAF }, 1150, 1060, 1.0, true)], light: NIGHT_OUT([warm(1150, 700, 500, 0.5, 0.3)]), cam: 'in' },
  { id: 'c7k', cue: 'The real one.', bg: () => BLACK(), chars: [C({ ...SERAF, expr: 'smile' }, 960, 1400, 2.4)], light: PORTRAIT(), cam: 'crash', big: 'THE REAL ONE' },
  { id: 'c7l', cue: "The man whose name you've been wearing in hell.", bg: () => BLACK(), mid: () => Z.idCard(960, 560, 1.6, 'TOMASZ SERAFIŃSKI', 0), light: DARK(960, 300, '#FFE6B0'), cam: 'in', hold: true },
  { id: 'c7m', cue: "You've spent two years and seven months inside Auschwitz.", bg: () => camp({ mode: 'storm' }), light: GREY, fx: ['rain'], cam: 'out', tag: '2 YEARS · 7 MONTHS' },
  { id: 'c7n', cue: 'You write it all down.', bg: () => HQ('night'), fg: () => P.desk(960, 860, 700) + P.papers(820, 840, 5) + P.oilLamp(1200, 840, 0.8), chars: [C({ ...WP_CIV, hat: 'none' }, 960, 1000, 1.05)], light: NIGHT_IN([warm(1200, 760, 500, 0.6, 0.3)]), cam: 'in', depth: DEPTH },
  { id: 'c7o', cue: 'And the reaction from your own commanders?', bg: () => HQ('day'), chars: [C(OFFICER({ hat: 'none', pose: 'cross', expr: 'neutral' }), 1200, 1040, 1.0, true), C({ ...WP_CIV, hat: 'none', expr: 'neutral', pose: 'hold', holding: Z.report(0, 0, 0.25, 0) }, 760, 1040, 1.05)], light: DAY_IN([1500, 300, 800, '#FFE6B0', 0.3]), cam: 'in' },
  { id: 'c7p', cue: 'Too risky. No attack.', bg: () => HQ('day'), chars: [C(OFFICER({ hat: 'none', pose: 'shrug', expr: 'smirk' }), 1200, 1040, 1.0, true), C({ ...WP_CIV, hat: 'none', expr: 'angry', pose: 'fist' }, 760, 1040, 1.05)], light: DAY_IN([1500, 300, 800, '#FFE6B0', 0.3]), cam: 'crash', big: 'NO ATTACK' },

  // ---------------- VIII ----------------
  { id: 'c8a', cue: 'August 1944. Warsaw rises against the Germans.', bg: () => warsaw({ mode: 'dusk', ruins: true }), mid: () => Z.flag(1500, 900, 0.9, 25), chars: [C({ ...WP_FIGHT, pose: 'up', expr: 'shout' }, 800, 1060, 1.05)], light: FIRE, fx: ['embers', 'dust'], cam: 'up', tag: 'WARSAW UPRISING, 1944' },
  { id: 'c8b', cue: 'You fight in the streets for two months.', bg: () => warsaw({ mode: 'night', ruins: true }), chars: [C({ ...WP_FIGHT, pose: 'hold', holding: RIFLE }, 760, 1060, 1.05), C({ ...WP_FIGHT, hairColor: '#2A2A2A', hat: 'cap', hatColor: '#3A3A30', expr: 'shout', pose: 'point' }, 1150, 1060, 1.0, true)], light: FIRE, fx: ['embers', 'dust'], cam: 'panR', shake: 0.3, tag: '63 DAYS' },
  { id: 'c8c', cue: "The city is crushed. You're taken prisoner again.", bg: () => warsaw({ mode: 'storm', ruins: true }), chars: [C({ ...WP_FIGHT, hat: 'none', pose: 'up', expr: 'sad' }, 800, 1060, 1.0), C(GUARD({ pose: 'hold', holding: RIFLE }), 1200, 1060, 1.0, true)], light: GREY, fx: ['dust'], cam: 'in' },
  { id: 'c8d', cue: 'In the German prison camp, the young soldiers start calling you Daddy.', bg: () => barracks({ mode: 'day' }), chars: [C({ ...WP_FIGHT, hat: 'none', expr: 'smile', outfit: 'coat' }, 960, 1060, 1.05), C({ ...WP_TEEN, hat: 'none', expr: 'grin' }, 620, 1060, 0.92), C({ ...WP_TEEN, hat: 'none', hairColor: '#C9A86A', expr: 'grin' }, 1300, 1060, 0.9, true)], light: GREY, cam: 'in', tag: 'MURNAU POW CAMP', big: '"DADDY"' },
  { id: 'c8e', cue: 'You share your food. You keep them alive.', bg: () => barracks({ mode: 'day' }), chars: [C({ ...WP_FIGHT, hat: 'none', outfit: 'coat', expr: 'smile', pose: 'reach' }, 820, 1060, 1.05), C({ ...WP_TEEN, hat: 'none', expr: 'smile', pose: 'hold', holding: Z.bread(0, 0, 0.7) }, 1160, 1060, 0.92, true)], light: GREY, cam: 'in' },
  { id: 'c8f', cue: 'In 1945, the war ends.', bg: () => BLACK(), mid: () => Z.flag(960, 900, 1.1, 30), light: DARK(960, 300, '#FFE6B0'), cam: 'in', big: '1945' },
  { id: 'c8g', cue: "You're free, in Italy, with the Polish army.", bg: () => italy(), chars: [C({ ...WP, expr: 'grin', pose: 'hips' }, 900, 1060, 1.05)], light: DAY_OUT(), fx: ['dust'], cam: 'in', tag: 'ITALY, 1945' },
  { id: 'c8h', cue: 'You could stay there forever.', bg: () => italy(), chars: [C({ ...WP_N, expr: 'smile', pose: 'pockets' }, 900, 1060, 1.0)], light: DAY_OUT(), cam: 'out' },
  { id: 'c8i', cue: 'Instead, you write your full report about Auschwitz.', bg: () => BLACK(), mid: () => Z.report(960, 560, 1.3, -2, 'REPORT W'), light: DARK(960, 300, '#FFE6B0'), fx: ['dust'], cam: 'in' },
  { id: 'c8j', cue: "But now Stalin's men are running it.", bg: () => warsaw({ mode: 'storm', ruins: true }), chars: [C(SECPOL({ pose: 'cross' }), 760, 1060, 1.0), C(SECPOL({ pose: 'point', expr: 'angry' }), 1160, 1060, 1.0, true)], light: GREY, cam: 'in', big: 'NOT FREE' },
  { id: 'c8k', cue: 'So in the autumn of 1945, you sneak back in', bg: () => warsaw({ mode: 'night', ruins: true }), chars: [C({ ...WP_CIV, pose: 'pockets' }, 960, 1060, 1.05)], light: NIGHT_OUT(), fx: ['fog'], cam: 'in', tag: 'WARSAW, 1945' },
  { id: 'c8l', cue: 'In 1946, your general orders you to leave.', bg: () => HQ('night'), chars: [C({ ...WP_CIV, hat: 'none', pose: 'hold', holding: P.envelope(), expr: 'worried' }, 960, 1040, 1.05)], light: NIGHT_IN([warm(1300, 400, 500, 0.45, 0.2)]), cam: 'in', tag: 'ORDER: LEAVE' },
  { id: 'c8m', cue: 'You refuse.', bg: () => BLACK(), chars: [C({ ...WP_CIV, hat: 'none', expr: 'angry' }, 960, 1400, 2.4)], light: PORTRAIT(), cam: 'crash', big: 'NO.' },

  // ---------------- IX ----------------
  { id: 'c9a', cue: 'On May 8th, 1947, the communist secret police arrest you.', bg: () => warsaw({ mode: 'night' }), chars: [C(SECPOL({ pose: 'reach', expr: 'angry' }), 700, 1060, 1.0), C({ ...WP_CIV, expr: 'shock' }, 1060, 1060, 1.05, true), C(SECPOL({ pose: 'hold', holding: RIFLE }), 1400, 1060, 1.0, true)], light: NIGHT_OUT([[960, 600, 600, '#FF4A4A', 0.25, 0.4]]), cam: 'crash', shake: 0.3, tag: 'MAY 8, 1947' },
  { id: 'c9b', cue: 'And this time, the torture is worse than anything before.', bg: () => cell({ mode: 'night' }), chars: [C({ ...WP_CIV, hat: 'none', expr: 'sad', bandage: true, pose: 'sit' }, 960, 1080, 1.0)], light: BULB, cam: 'in', shake: 0.15 },
  { id: 'c9c', cue: 'When Maria finally visits', bg: () => cell({ mode: 'day' }), chars: [C({ ...MARIA, expr: 'sad' }, 760, 1060, 1.0), C({ ...WP_CIV, hat: 'none', expr: 'sad', bandage: true }, 1150, 1060, 1.05, true)], light: COLDP, cam: 'in', tag: 'MARIA' },
  { id: 'c9d', cue: "That's how bad it is.", bg: () => BLACK(), chars: [C({ ...MARIA, expr: 'sad' }, 960, 1360, 2.2)], light: COLDP, cam: 'in', hold: true },
  { id: 'c9e', cue: "In March 1948, there's a show trial.", bg: () => COURT(), chars: [C({ ...WP_CIV, hat: 'none', expr: 'neutral' }, 960, 1080, 0.95)], light: DAY_IN([600, 300, 900, '#FFF0D8', 0.35]), cam: 'in', tag: 'MARCH 1948' },
  { id: 'c9f', cue: 'They call you a spy and a traitor.', bg: () => COURT(), chars: [C(SECPOL({ pose: 'point', expr: 'shout' }), 1300, 1060, 1.0, true), C({ ...WP_CIV, hat: 'none', expr: 'neutral' }, 760, 1060, 1.0)], light: DAY_IN([600, 300, 900, '#FFF0D8', 0.35]), cam: 'crash', big: 'TRAITOR' },
  { id: 'c9g', cue: 'Survivors from the camp beg for mercy.', bg: () => COURT(), chars: [C(CIV({ hat: 'none', expr: 'sad', pose: 'reach' }), 700, 1060, 0.95), C(CIV({ hat: 'none', hair: 'grey', expr: 'sad', pose: 'reach' }), 1000, 1060, 0.95), C(CIV({ hat: 'none', hair: 'bob', outfit: 'dress', expr: 'sad', pose: 'reach' }), 1300, 1060, 0.9, true)], light: DAY_IN([600, 300, 900, '#FFF0D8', 0.35]), cam: 'panR' },
  { id: 'c9h', cue: 'The answer is no.', bg: () => BLACK(), chars: [C({ ...JUDGE }, 960, 1400, 2.4)], light: PORTRAIT('#FF6A4A'), cam: 'crash', big: 'DEATH' },
  { id: 'c9i', cue: 'And at the trial, you say the line you lived by:', bg: () => COURT(), chars: [C({ ...WP_CIV, hat: 'none', expr: 'neutral' }, 960, 1060, 1.05)], light: DAY_IN([600, 300, 900, '#FFF0D8', 0.35]), cam: 'in' },
  { id: 'c9j', cue: "you tried to live so that, when you die, you'd feel joy, not fear.", bg: () => BLACK(), chars: [C({ ...WP_CIV, hat: 'none', expr: 'smile' }, 960, 1400, 2.4)], light: PORTRAIT(), cam: 'in', big: 'JOY, NOT FEAR', hold: true },
  { id: 'c9k', cue: 'On May 25th, 1948, at nine thirty in the evening', bg: () => cell({ mode: 'night' }), light: BULB, cam: 'in', tag: 'MAY 25, 1948 · 9:30 PM', hold: true },
  { id: 'c9l', cue: 'Just like the guards did at Auschwitz.', bg: () => camp({ mode: 'night' }), light: SEARCH, fx: ['fog'], cam: 'out' },
  { id: 'c9m', cue: 'The story goes, your last words were: long live free Poland.', bg: () => BLACK(), mid: () => Z.flag(960, 900, 1.1, 30), light: DARK(960, 300, '#FFE6B0'), cam: 'in', big: 'FREE POLAND', hold: true },

  // ---------------- END ----------------
  { id: 'e1', cue: 'They bury you in secret.', bg: () => cemetery({ mode: 'night' }), light: NIGHT_OUT(), fx: ['fog'], cam: 'out' },
  { id: 'e2', cue: 'Just like number 4859.', bg: () => BLACK(), mid: () => Z.number(960, 560, 1.2), light: COLDP, cam: 'in', hold: true },
  { id: 'e3', cue: "Your family isn't officially told how you died until 1990.", bg: () => PARLOR('day'), chars: [C({ ...MARIA, hair: 'bun', hairColor: '#C9C4BC', expr: 'sad' }, 960, 1040, 1.0)], light: DAY_IN([1500, 350, 800, '#FFE6B0', 0.35]), cam: 'in', tag: '1990' },
  { id: 'e4', cue: 'Your body has never been found.', bg: () => cemetery({ mode: 'day' }), light: GREY, cam: 'out' },
  { id: 'e5', cue: 'You lost your home. Your freedom. Your family. Your life.', bg: () => manor({ mode: 'dusk' }), light: DUSK(), fx: ['dust'], cam: 'out' },
  { id: 'e6', cue: 'You walked into Auschwitz when everyone else was running.', bg: () => gate({ mode: 'night' }), chars: [C({ ...WP_CIV, expr: 'neutral' }, 960, 1080, 0.8)], light: SEARCH, fx: ['fog'], cam: 'in' },
  { id: 'e7', cue: "Remember your mother's stories about heroes who never give up?", bg: () => PARLOR('night'), mid: () => P.oilLamp(1250, 700, 1), chars: [C({ ...LUDWIKA, pose: 'hold', holding: BOOK }, 820, 1040, 1.05), C({ ...WP_KID, expr: 'smile' }, 1100, 1050, 0.9, true)], light: NIGHT_IN([warm(1250, 640, 600, 0.6, 0.35)]), cam: 'in' },
  { id: 'e8', cue: 'You became one.', bg: () => memorial(), light: CANDLE, cam: 'out', tag: 'WITOLD PILECKI · 1901–1948', big: 'A HERO' },
  { id: 'e9', cue: 'If you knew what was behind that gate, would you walk in?', bg: () => gate({ mode: 'night' }), light: SEARCH, fx: ['fog'], cam: 'in', big: 'WOULD YOU?', hold: true },
];
