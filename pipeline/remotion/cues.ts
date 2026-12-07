// Voice clock for the storage video: every time comes from a phrase in work/timeline.json (copied to src/tl.json).
import TL from '../tl.json';

type Sen = {text: string; start: number; end: number};
const SEN = (TL as {sentences: Sen[]}).sentences;
const norm = (s: string) => s.replace(/[’']/g, "'");
export const MISSING: string[] = [];
/** time at the start of a phrase: sentence start + share of characters before it */
export const Q = (phrase: string): number => {
  const p = norm(phrase);
  for (const s of SEN) {
    const k = norm(s.text).indexOf(p);
    if (k >= 0) return +(s.start + (s.end - s.start) * (k / s.text.length)).toFixed(3);
  }
  MISSING.push(phrase);
  return 0;
};
/** end of the sentence holding a phrase */
export const E = (phrase: string): number => {
  const p = norm(phrase);
  for (const s of SEN) if (norm(s.text).includes(p)) return s.end;
  MISSING.push(phrase);
  return 0;
};

/** the money animation windows [from, to) in voice seconds. Each is rendered on its own and spliced into the video. */
export const WIN: Record<string, [number, number]> = {
  m80: [Q('He rented a small unit'), Q('Thousands of people liked')],
  homes: [Q('About one in ten households'), Q('We have some of the biggest')],
  unit: [Q('So you pay $150'), Q('To see where it goes')],
  slice: [Q('The first slice pays'), Q('Property tax, the person')],
  split: [Q("That's only about 22 cents"), Q('Why so high?')],
  ins: [Q('In 2025, Public Storage collected'), Q('But here\'s the part most')],
  trap: [Q('They advertise a low move-in'), Q('One viewer wrote')],
  charge: [Q("So it's easier to let the card"), Q("And that's the real business.")],
  tenure: [Q('At Extra Space, one of the two'), Q('Now do the math on that')],
  math: [Q('Now do the math on that'), Q('Plus the increases.')],
  grandma: [Q('The family estimated'), Q('And if you stop paying')],
  deal: [Q('In July 2026, Public Storage'), Q('Think about what that means.')],
  test: [Q('First, do the replacement test.'), Q('Second, call and ask')],
  match: [Q("If it's lower than what you pay"), Q('Third, check if your home')],
};

// pad every window end so the last spliced frame never falls outside its scene
for (const k of Object.keys(WIN)) WIN[k] = [WIN[k][0], WIN[k][1] + 0.25];

/** sound cue sheet: [time, sound file in audio/sfx, class A-D]. Every animation in Money.tsx has its sound here, on the
 *  same time expression it uses, so picture and sound cannot drift apart. */
export const SFX: [number, string, string][] = [];
export const sfx = (t: number, name: string, cls = 'B') => { SFX.push([+t.toFixed(3), name, cls]); return t; };

/* ---------- every animated moment, named. s() = time + its sound ---------- */
const s = sfx;
export const K = {
  // $80 a month for almost a year
  m80_in: s(WIN.m80[0], 'whoosh', 'A'),
  m80_tag: s(Q('$80 a month') , 'pop'),
  m80_year: Q('He kept it for almost a year'),
  m80_paid: s(Q("he'd paid about $900"), 'coins_clink', 'A'),
  m80_worth: s(Q("that wasn't worth $900"), 'error'),
  // households + square feet
  homes_in: s(WIN.homes[0], 'whoosh', 'A'),
  homes_one: s(Q('one in ten households') + 0.6, 'pop'),
  homes_us: s(Q("And it's a very American thing"), 'flick'),
  sq_us: s(Q('The U.S. has around seven'), 'pop'),
  sq_us_n: s(Q('seven square feet'), 'blip', 'C'),
  sq_uk: s(Q('The U.K. has less than one'), 'pop2'),
  // the 10x10 for $150
  unit_in: s(WIN.unit[0], 'whoosh', 'A'),
  unit_price: s(Q('$150 for a 10 by 10'), 'coins', 'B'),
  unit_size: s(Q('10 by 10'), 'marker', 'C'),
  // first slice
  slice_in: s(WIN.slice[0], 'whoosh', 'A'),
  slice_bar: s(WIN.slice[0] + 0.35, 'card', 'B'),
  slice_cut: s(Q('pays to run the place'), 'marker'),
  // the split
  split_in: s(WIN.split[0], 'flick', 'A'),
  split_22: s(Q('22 cents'), 'pop'),
  split_33: s(Q('Around $33'), 'coins', 'C'),
  split_rest: s(Q('And the rest?'), 'select'),
  split_117: s(Q('About $117'), 'coins_clink', 'A'),
  split_note: s(Q("That's the profit the building"), 'paper', 'C'),
  split_78: s(Q('kept about 78 cents'), 'hit', 'A'),
  split_cmp: s(Q('Remember the mattress store'), 'whoosh', 'A'),
  split_5: s(Q('It kept about 5 cents'), 'pop'),
  split_78b: s(Q('A storage unit keeps closer to 78'), 'coins_clink', 'A'),
  // tenant insurance
  ins_in: s(WIN.ins[0], 'whoosh', 'A'),
  ins_250: s(Q('about $250 million'), 'coins', 'B'),
  ins_58: s(Q('about $58 million'), 'error', 'B'),
  ins_192: s(Q('It kept about $192 million'), 'coins_clink', 'A'),
  // move-in rate then the raise
  trap_in: s(WIN.trap[0], 'whoosh', 'A'),
  trap_low: s(Q('a low move-in rate'), 'pop'),
  trap_up1: s(Q('Then they raise it'), 'tick', 'C'),
  trap_up2: s(Q('Then they raise it') + 0.7, 'tick', 'D'),
  trap_up3: s(Q("once you're settled"), 'tick', 'D'),
  trap_rep: s(Q('One industry report found'), 'paper_slide', 'B'),
  trap_15: s(Q('about 15 percent higher'), 'hit', 'A'),
  // the card keeps getting charged
  ch_in: s(WIN.charge[0], 'whoosh', 'A'),
  ch_1: s(Q('let the card get charged') + 0.4, 'atm_key', 'B'),
  ch_2: s(Q('Again.'), 'atm_key', 'B'),
  ch_3: s(Q('And again.'), 'atm_key', 'B'),
  ch_4: s(Q('And again.') + 0.45, 'atm_key', 'C'),
  ch_5: s(Q('And again.') + 0.85, 'atm_key', 'D'),
  // how long people stay
  ten_in: s(WIN.tenure[0], 'whoosh', 'A'),
  ten_64: s(Q('about 64 percent'), 'pop'),
  ten_46: s(Q('Almost half have stayed'), 'pop2'),
  ten_19: s(Q('the average stay is now about 19 months'), 'hit', 'A'),
  // the $3,600
  math_in: s(WIN.math[0], 'flick', 'A'),
  math_run: s(Q('Two years is $3,600'), 'coins_handle', 'B'),
  math_total: s(Q('$3,600'), 'coins_clink', 'A'),
  // grandma
  gm_in: s(WIN.grandma[0], 'whoosh', 'A'),
  gm_paid: s(Q("she'd paid about $25,000"), 'money_bag', 'A'),
  gm_worth: s(Q('worth maybe a thousand'), 'pop', 'B'),
  // the deal
  deal_in: s(WIN.deal[0], 'whoosh', 'A'),
  deal_ns: s(Q('National Storage Affiliates'), 'pop', 'B'),
  deal_amt: s(Q('$10.5 billion'), 'hit', 'A'),
  deal_loc: s(Q('more than 4,500 locations'), 'pop2', 'B'),
  // replacement test
  test_in: s(WIN.test[0], 'whoosh', 'A'),
  test_rent: s(Q('If the rent you'), 'pop'),
  test_buy: s(Q('more than it would cost to buy'), 'pop2'),
  test_verdict: s(Q("it's time to sell it"), 'ok', 'A'),
  // ask them to match
  match_in: s(WIN.match[0], 'whoosh', 'A'),
  match_ask: s(Q('ask them to match it'), 'select', 'B'),
  match_ok: s(Q('A customer who might leave'), 'confirm', 'A'),
};
