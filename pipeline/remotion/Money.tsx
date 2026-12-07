import React from 'react';
import {useCurrentFrame} from 'remotion';
import {At, Chip, Check, Cross, H, Label, Mark, P, Scene, Beat, Strike, TCtx, clamp, ein, epop, lerp, prog, outCubic, useT} from '../kit';
import {C, F, SH, inkA, MUTE} from '../theme';
import {K, WIN, Q} from './cues';
import TL from '../tl.json';

/* Money animations for "Storage Units Want You to Forget You Rented One".
 * One composition on the voice clock (t = frame/30). Each WIN[...] window is rendered on its own and spliced into
 * the documentary edit, so these are the only drawn shots: money, numbers and comparisons. Everything else is real. */
export const MONEY_SECONDS = (TL as {duration: number}).duration;

const usd = (n: number, d = 0) => '$' + n.toLocaleString('en-US', {minimumFractionDigits: d, maximumFractionDigits: d});
/** a number that runs from a to b between t0 and t0+d */
const run = (t: number, t0: number, d: number, a: number, b: number) => lerp(a, b, outCubic(prog(t, t0, d)));
const Big: React.FC<{children: React.ReactNode; size?: number; color?: string}> = ({children, size = 200, color = C.ink}) => (
  <div style={{fontFamily: F.head, fontWeight: 900, fontSize: size, lineHeight: 1, letterSpacing: '-0.03em', color, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums'}}>{children}</div>
);
const Src: React.FC<{children: React.ReactNode; color?: string}> = ({children, color = MUTE}) => (
  <div style={{position: 'absolute', left: 60, top: 938, fontFamily: F.body, fontWeight: 600, fontSize: 21, color}}>{children}</div>
);
/** orange roll-up door: the motif of the whole video */
const Door: React.FC<{w?: number; open?: number; children?: React.ReactNode}> = ({w = 300, open = 0, children}) => {
  const h = w * 0.9;
  return (
    <div style={{position: 'relative', width: w, height: h, background: '#3a2a20', borderRadius: 10, overflow: 'hidden', boxShadow: SH.tile}}>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'flex-end', justifyContent: 'center'}}>{children}</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: h * (1 - open), background: `repeating-linear-gradient(180deg, ${C.brand} 0 ${h / 12 - 3}px, #D85A14 ${h / 12 - 3}px ${h / 12}px)`}} />
    </div>
  );
};
const House: React.FC<{size?: number; color?: string}> = ({size = 120, color = inkA(0.2)}) => (
  <svg width={size} height={size} viewBox="0 0 100 100"><path d="M10 48 L50 12 L90 48 L80 48 L80 90 L20 90 L20 48 Z" fill={color} /><rect x="42" y="62" width="16" height="28" fill={C.bg} /></svg>
);
const Coin: React.FC<{d: number; children: React.ReactNode; color?: string}> = ({d, children, color = C.accent}) => (
  <div style={{width: d, height: d, borderRadius: '50%', background: color, boxShadow: `inset 0 -${d * 0.05}px 0 rgba(0,0,0,.18), ${SH.tile}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.head, fontWeight: 900, fontSize: d * 0.36, color: C.ink}}>{children}</div>
);

/* $80 a month, almost a year, about $900 */
const M80: React.FC = () => {
  const t = useT();
  const [from, to] = WIN.m80;
  const months = 11;
  const step = (K.m80_paid - K.m80_year - 0.4) / months;
  const filled = clamp(Math.floor((t - K.m80_year) / step) + 1, 0, months);
  const total = t < K.m80_paid ? filled * 80 : 900;
  return (
    <Scene from={from} to={to}>
      <At x={960} y={120} at={from + 0.05} kind="drop"><Label size={28}>One viewer's storage unit</Label></At>
      <At x={360} y={470} at={from + 0.1}><Door w={330} /></At>
      <At x={360} y={720} at={K.m80_tag} kind="pop"><Chip dark size={44}>$80 / month</Chip></At>
      {Array.from({length: months}).map((_, i) => {
        const at = K.m80_year + i * step;
        const x = 760 + (i % 6) * 180, y = 330 + Math.floor(i / 6) * 200;
        return (
          <At key={i} x={x} y={y} at={at} kind="pop">
            <div style={{width: 150, height: 160, borderRadius: 22, background: C.card, boxShadow: SH.tile, overflow: 'hidden', textAlign: 'center'}}>
              <div style={{background: C.red, color: '#fff', fontFamily: F.body, fontWeight: 700, fontSize: 22, padding: '8px 0', letterSpacing: '.1em'}}>{['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV'][i]}</div>
              <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 48, marginTop: 24, color: C.ink}}>$80</div>
            </div>
          </At>
        );
      })}
      <At x={1360} y={800} at={K.m80_year} kind="rise">
        <div style={{display: 'flex', alignItems: 'baseline', gap: 26}}>
          <Label size={30}>Paid so far</Label>
          <Big size={150} color={t >= K.m80_paid ? C.red : C.ink}>{t >= K.m80_paid ? <Mark at={K.m80_paid} dur={0.4}>~{usd(total)}</Mark> : usd(total)}</Big>
        </div>
      </At>
      <At x={360} y={860} at={K.m80_worth} kind="rise">
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}><Cross size={48} /><H size={46}>Stuff inside: worth less</H></div>
      </At>
    </Scene>
  );
};

/* one in ten households, then 7 sq ft vs under 1 */
const Homes: React.FC = () => {
  const t = useT();
  const [from, to] = WIN.homes;
  return (
    <Scene from={from} to={to}>
      <Beat from={from} to={K.homes_us}>
        <At x={960} y={170} at={from + 0.05} kind="drop"><Label size={28}>American households</Label></At>
        {Array.from({length: 10}).map((_, i) => (
          <At key={i} x={330 + i * 140} y={470} at={from + 0.1 + i * 0.07} kind="pop">
            <House size={130} color={i === 6 && t >= K.homes_one ? C.brand : inkA(0.18)} />
          </At>
        ))}
        <At x={1170} y={600} at={K.homes_one} kind="pop"><Door w={110} /></At>
        <At x={960} y={790} at={K.homes_one} kind="rise"><H size={92}><Mark at={K.homes_one + 0.2}>1 in 10</Mark> rents a storage unit</H></At>
      </Beat>
      <Beat from={K.homes_us} to={to}>
        <At x={960} y={130} at={K.homes_us} kind="drop"><Label size={28}>Storage space per person</Label></At>
        <At x={700} y={520} at={K.sq_us}>
          <div style={{width: 420, height: 420, background: C.brand, borderRadius: 18, boxShadow: SH.card, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Big size={150} color="#fff">{t >= K.sq_us_n ? '~7' : ''}</Big>
          </div>
        </At>
        <At x={700} y={800} at={K.sq_us} kind="rise"><H size={56}>U.S. <span style={{color: MUTE, fontWeight: 800}}>sq ft</span></H></At>
        <At x={1300} y={668} at={K.sq_uk}>
          <div style={{width: 124, height: 124, background: C.blue, borderRadius: 10, boxShadow: SH.card}} />
        </At>
        <At x={1300} y={545} at={K.sq_uk} kind="rise"><Big size={84} color={C.blue}>&lt;1</Big></At>
        <At x={1300} y={800} at={K.sq_uk} kind="rise"><H size={56}>U.K. <span style={{color: MUTE, fontWeight: 800}}>sq ft</span></H></At>
        <Src>Sources: Self Storage Association 2023 demand study; Savills (Oct 2026)</Src>
      </Beat>
    </Scene>
  );
};

/* $150 for a 10x10 */
const Unit: React.FC = () => {
  const t = useT();
  const [from, to] = WIN.unit;
  const o = ein(t, K.unit_size, 0.8);
  return (
    <Scene from={from} to={to} variant="deep">
      <At x={620} y={540} at={from + 0.05}><Door w={460} open={0.0} /></At>
      <At x={620} y={260} at={K.unit_size} kind="fade"><div style={{width: 460 * o, height: 6, background: '#fff', borderRadius: 3}} /></At>
      <At x={620} y={222} at={K.unit_size} kind="rise"><Label size={30} color="rgba(255,255,255,.75)">10 ft × 10 ft</Label></At>
      <At x={1310} y={470} at={K.unit_price} kind="pop"><Big size={260} color={C.accent}>$150</Big></At>
      <At x={1310} y={640} at={K.unit_price + 0.15} kind="rise"><H size={56} color="#fff">every month</H></At>
    </Scene>
  );
};

/** the $150 bar, split into "running the place" and "what's left" */
const Bar: React.FC<{run1: number; run2?: number; label2?: boolean}> = ({run1, run2, label2}) => {
  const t = useT();
  const W = 1500, x0 = 210, y = 430, h = 150;
  const a = run1 < 0 ? 0 : clamp(prog(t, run1, 0.6));
  const b = run2 === undefined ? 0 : clamp(prog(t, run2, 0.8));
  return (
    <>
      <div style={{position: 'absolute', left: x0, top: y, width: W, height: h, borderRadius: 26, background: C.card, boxShadow: SH.card, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: W * 0.22 * outCubic(a), background: C.red}} />
        <div style={{position: 'absolute', left: W * 0.22, top: 0, bottom: 0, width: W * 0.78 * outCubic(b), background: C.green}} />
      </div>
      <div style={{position: 'absolute', left: x0, top: y - 74, fontFamily: F.head, fontWeight: 900, fontSize: 52, color: C.ink}}>$150 / month</div>
      {label2 ? null : null}
    </>
  );
};

const Slice: React.FC = () => {
  const [from, to] = WIN.slice;
  return (
    <Scene from={from} to={to}>
      <At x={960} y={150} at={from + 0.05} kind="drop"><Label size={28}>Where your $150 goes · rough estimate</Label></At>
      <At x={960} y={505} at={from + 0.1} kind="fade"><div style={{width: 1, height: 1}} /></At>
      <Bar run1={K.slice_cut} />
      <At x={375} y={720} at={K.slice_cut} kind="rise"><H size={50} color={C.red}>Running the place</H></At>
    </Scene>
  );
};

const Split: React.FC = () => {
  const t = useT();
  const [from, to] = WIN.split;
  return (
    <Scene from={from} to={to}>
      <Beat from={from} to={K.split_78}>
        <At x={960} y={150} at={from} kind="none"><Label size={28}>Where your $150 goes · rough estimate</Label></At>
        <Bar run1={from - 5} run2={K.split_rest} />
        <At x={375} y={720} at={from} kind="none"><H size={50} color={C.red}>Running the place</H></At>
        <At x={375} y={800} at={K.split_22} kind="rise"><H size={64}><Mark at={K.split_22 + 0.1}>22¢</Mark> per $1</H></At>
        <At x={375} y={505} at={K.split_33} kind="pop"><Big size={84} color="#fff">$33</Big></At>
        <At x={1170} y={505} at={K.split_117} kind="pop"><Big size={110} color="#fff">{usd(Math.round(run(t, K.split_117, 0.9, 33, 117)))}</Big></At>
        <At x={1170} y={720} at={K.split_rest + 0.3} kind="rise"><H size={50} color={C.greenText}>What's left over</H></At>
        <At x={1170} y={812} at={K.split_note} kind="rise"><P size={34} color={MUTE} style={{textAlign: 'center', whiteSpace: 'nowrap'}}>before interest and head-office costs</P></At>
      </Beat>
      <Beat from={K.split_78} to={K.split_cmp}>
        <At x={960} y={160} at={K.split_78} kind="drop"><Label size={28}>Public Storage · established locations · 2025</Label></At>
        <At x={960} y={500} at={K.split_78}><Coin d={430}>78¢</Coin></At>
        <At x={960} y={820} at={K.split_78 + 0.25} kind="rise"><H size={68}>kept as operating profit, <Mark at={K.split_78 + 0.8}>per $1</Mark></H></At>
        <Src>Source: Public Storage 2025 annual results (same-store net operating income margin)</Src>
      </Beat>
      <Beat from={K.split_cmp} to={to}>
        <At x={960} y={150} at={K.split_cmp} kind="drop"><Label size={28}>Kept from every $1</Label></At>
        <At x={560} y={520} at={K.split_5}><Coin d={130} color="#C9C2B8">5¢</Coin></At>
        <At x={560} y={800} at={K.split_5} kind="rise"><H size={56}>Mattress store</H></At>
        <At x={1300} y={500} at={K.split_78b}><Coin d={440}>78¢</Coin></At>
        <At x={1300} y={800} at={K.split_78b} kind="rise"><H size={56}><Mark at={K.split_78b + 0.3}>Storage unit</Mark></H></At>
      </Beat>
    </Scene>
  );
};

/* tenant insurance: $250M in, $58M out, $192M kept */
const Ins: React.FC = () => {
  const t = useT();
  const [from, to] = WIN.ins;
  const bar = (at: number, w: number, color: string) => ({width: w * outCubic(prog(t, at, 0.7)), height: 110, borderRadius: 18, background: color, boxShadow: SH.tile});
  return (
    <Scene from={from} to={to}>
      <At x={960} y={140} at={from + 0.05} kind="drop"><Label size={28}>Public Storage · tenant protection plans · 2025</Label></At>
      <div style={{position: 'absolute', left: 520, top: 300}}>
        {t >= K.ins_250 ? <div style={bar(K.ins_250, 1000, C.accent)} /> : null}
      </div>
      <At x={420} y={355} at={K.ins_250} kind="left" anchor="right"><H size={46}>Collected</H></At>
      <At x={1560} y={355} at={K.ins_250 + 0.3} kind="pop" anchor="left"><Big size={84}>{usd(Math.round(run(t, K.ins_250, 0.8, 0, 250)))}M</Big></At>
      <div style={{position: 'absolute', left: 520, top: 470}}>
        {t >= K.ins_58 ? <div style={bar(K.ins_58, 1000 * 58 / 250, C.red)} /> : null}
      </div>
      <At x={420} y={525} at={K.ins_58} kind="left" anchor="right"><H size={46}>Paid out</H></At>
      <At x={800} y={525} at={K.ins_58 + 0.3} kind="pop" anchor="left"><Big size={84} color={C.red}>$58M</Big></At>
      <div style={{position: 'absolute', left: 520, top: 640}}>
        {t >= K.ins_192 ? <div style={bar(K.ins_192, 1000 * 192 / 250, C.green)} /> : null}
      </div>
      <At x={420} y={695} at={K.ins_192} kind="left" anchor="right"><H size={46}>Kept</H></At>
      <At x={1330} y={695} at={K.ins_192 + 0.3} kind="pop" anchor="left"><Big size={84} color={C.greenText}>$192M</Big></At>
      <At x={960} y={860} at={K.ins_192 + 0.6} kind="rise"><H size={52}>About <Mark at={K.ins_192 + 1}>77¢ of every $1</Mark> stays with the company</H></At>
      <Src>Source: Public Storage 2025 Form 10-K (tenant reinsurance)</Src>
    </Scene>
  );
};

/* move-in rate, then raises; existing customers pay ~15% more than advertised */
const Trap: React.FC = () => {
  const t = useT();
  const [from, to] = WIN.trap;
  const steps = [K.trap_up1, K.trap_up2, K.trap_up3];
  const lvl = steps.filter((s) => t >= s).length;
  const x0 = 260, base = 760;
  const ys = [0, 70, 130, 200];
  const pts: string[] = [`M ${x0} ${base - 40}`];
  for (let i = 0; i < 4; i++) {
    const y = base - 40 - ys[Math.min(i, lvl)];
    pts.push(`L ${x0 + i * 300} ${y} L ${x0 + (i + 1) * 300} ${y}`);
  }
  const draw = clamp(prog(t, K.trap_low, 0.8));
  return (
    <Scene from={from} to={to}>
      <At x={960} y={140} at={from + 0.05} kind="drop"><Label size={28}>Your monthly rent</Label></At>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={x0} y1={base} x2={x0 + 1240} y2={base} stroke={inkA(0.25)} strokeWidth={4} />
        <path d={pts.join(' ')} fill="none" stroke={C.red} strokeWidth={14} strokeLinejoin="round" strokeDasharray={3000} strokeDashoffset={3000 * (1 - draw)} />
      </svg>
      <At x={x0 + 150} y={base - 110} at={K.trap_low} kind="pop"><Chip size={34} bg={C.green} color="#fff">Move-in deal</Chip></At>
      {steps.map((s, i) => <At key={i} x={x0 + (i + 1) * 300 + 150} y={base - 110 - ys[i + 1]} at={s} kind="pop"><Chip size={30} dark>▲ raise</Chip></At>)}
      <At x={1640} y={360} at={K.trap_rep} kind="pop">
        <div style={{width: 400, padding: '30px 34px', borderRadius: 28, background: C.card, boxShadow: SH.card, textAlign: 'center'}}>
          <Big size={130} color={C.red}>{t >= K.trap_15 ? '+15%' : '?'}</Big>
          <P size={28} color={MUTE} style={{marginTop: 10}}>what existing customers pay vs. advertised prices</P>
        </div>
      </At>
      <Src>Source: TractIQ self-storage REIT report (Q3), via CRE Daily</Src>
    </Scene>
  );
};

/* the card keeps getting charged */
const Charge: React.FC = () => {
  const [from, to] = WIN.charge;
  const hits = [K.ch_1, K.ch_2, K.ch_3, K.ch_4, K.ch_5];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May'];
  return (
    <Scene from={from} to={to} variant="deep">
      <At x={960} y={130} at={from + 0.05} kind="drop"><Label size={28} color="rgba(255,255,255,.6)">Your card</Label></At>
      {hits.map((h, i) => (
        <At key={i} x={960} y={270 + i * 140} at={h} kind="left">
          <div style={{width: 900, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '22px 36px', borderRadius: 22, background: 'rgba(255,255,255,.08)', border: '1px solid rgba(255,255,255,.12)'}}>
            <span style={{fontFamily: F.body, fontWeight: 700, fontSize: 36, color: 'rgba(255,255,255,.8)'}}>STORAGE · {months[i]}</span>
            <span style={{fontFamily: F.head, fontWeight: 900, fontSize: 50, color: C.accent}}>−$150.00</span>
          </div>
        </At>
      ))}
    </Scene>
  );
};

/* how long customers stay */
const Tenure: React.FC = () => {
  const t = useT();
  const [from, to] = WIN.tenure;
  const row = (y: number, at: number, pct: number, label: string) => (
    <>
      <At x={250} y={y} at={at} kind="left" anchor="left"><H size={50}>{label}</H></At>
      <div style={{position: 'absolute', left: 250, top: y + 50, width: 1420, height: 80, borderRadius: 20, background: C.card, boxShadow: SH.tile, overflow: 'hidden', opacity: t >= at ? 1 : 0}}>
        <div style={{height: '100%', width: `${pct * outCubic(prog(t, at, 0.9))}%`, background: C.brand}} />
      </div>
      <At x={1600} y={y} at={at + 0.3} kind="pop"><Big size={84}>{Math.round(pct * outCubic(prog(t, at, 0.9)))}%</Big></At>
    </>
  );
  return (
    <Scene from={from} to={to}>
      <Beat from={from} to={K.ten_19}>
        <At x={960} y={140} at={from + 0.05} kind="drop"><Label size={28}>Extra Space Storage customers who have stayed</Label></At>
        {row(330, K.ten_64, 64, 'More than 1 year')}
        {row(600, K.ten_46, 46, 'More than 2 years')}
        <Src>Source: Extra Space Storage Q1 2026 earnings call</Src>
      </Beat>
      <Beat from={K.ten_19} to={to}>
        <At x={960} y={150} at={K.ten_19} kind="drop"><Label size={28}>Average stay, 30,000+ facilities · Storable, Q1 2026</Label></At>
        <At x={960} y={430} at={K.ten_19}><Big size={300}><Mark at={K.ten_19 + 0.4}>19</Mark></Big></At>
        <At x={960} y={650} at={K.ten_19 + 0.2} kind="rise"><H size={80}>months</H></At>
        <div style={{position: 'absolute', left: 960 - (19 * 64) / 2, top: 760, display: 'flex', gap: 14}}>
          {Array.from({length: 19}).map((_, i) => <div key={i} style={{width: 50, height: 50, borderRadius: 12, background: t >= K.ten_19 + 0.3 + i * 0.07 ? C.brand : inkA(0.1)}} />)}
        </div>
      </Beat>
    </Scene>
  );
};

/* $150 x 24 = $3,600 */
const Math24: React.FC = () => {
  const t = useT();
  const [from, to] = WIN.math;
  const per = (K.math_total + 0.9 - K.math_run) / 24;
  const n = clamp(Math.floor((t - K.math_run) / per) + 1, 0, 24);
  return (
    <Scene from={from} to={to}>
      <At x={960} y={140} at={from + 0.05} kind="drop"><Label size={28}>$150 a month, for two years</Label></At>
      <div style={{position: 'absolute', left: 300, top: 260, display: 'grid', gridTemplateColumns: 'repeat(12, 100px)', gap: 12}}>
        {Array.from({length: 24}).map((_, i) => (
          <div key={i} style={{height: 100, borderRadius: 16, background: i < n ? C.accent : inkA(0.08), boxShadow: i < n ? SH.soft : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 30, color: C.ink, transform: `scale(${i < n ? lerp(0.7, 1, epop(t, K.math_run + i * per, 0.3)) : 1})`}}>{i < n ? '$150' : ''}</div>
        ))}
      </div>
      <At x={960} y={760} at={from + 0.1} kind="rise"><Big size={230} color={t >= K.math_total + 0.9 ? C.red : C.ink}>{usd(n * 150)}</Big></At>
    </Scene>
  );
};

/* grandma: about $25,000 paid for about $1,000 of stuff */
const Grandma: React.FC = () => {
  const t = useT();
  const [from, to] = WIN.grandma;
  return (
    <Scene from={from} to={to}>
      <At x={960} y={140} at={from + 0.05} kind="drop"><Label size={28}>One family's estimate · 15 years in storage</Label></At>
      <At x={600} y={500} at={K.gm_paid}>
        <div style={{width: 780, height: 470, borderRadius: 36, background: C.red, boxShadow: SH.card, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
          <Label size={30} color="rgba(255,255,255,.8)">Paid in rent</Label>
          <Big size={140} color="#fff">~{usd(Math.round(run(t, K.gm_paid, 1.0, 0, 25000) / 100) * 100)}</Big>
        </div>
      </At>
      <At x={1440} y={590} at={K.gm_worth}>
        <div style={{width: 300, height: 230, borderRadius: 30, background: C.card, boxShadow: SH.card, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
          <Label size={24}>Stuff inside</Label>
          <Big size={84}>~$1,000</Big>
        </div>
      </At>
      <Src>From a viewer comment under The Hustle's self-storage video</Src>
    </Scene>
  );
};

/* the deal */
const Deal: React.FC = () => {
  const t = useT();
  const [from, to] = WIN.deal;
  const dots = Math.round(450 * outCubic(prog(t, K.deal_loc, 1.4)));
  return (
    <Scene from={from} to={to} variant="deep">
      <At x={960} y={130} at={from + 0.05} kind="drop"><Label size={28} color="rgba(255,255,255,.6)">July 2026</Label></At>
      <At x={560} y={300} at={from + 0.15}><Chip size={48} bg={C.brand} color="#fff">Public Storage</Chip></At>
      <At x={960} y={300} at={K.deal_ns} kind="pop"><H size={70} color="#fff">+</H></At>
      <At x={1390} y={300} at={K.deal_ns} kind="pop"><Chip size={48}>National Storage Affiliates</Chip></At>
      <At x={960} y={490} at={K.deal_amt}><Big size={190} color={C.accent}>$10.5 billion</Big></At>
      <div style={{position: 'absolute', left: 360, top: 650, width: 1200, display: 'flex', flexWrap: 'wrap', gap: 6}}>
        {Array.from({length: dots}).map((_, i) => <div key={i} style={{width: 14, height: 14, borderRadius: 3, background: C.brand}} />)}
      </div>
      <At x={960} y={980} at={K.deal_loc + 0.4} kind="rise"><H size={46} color="#fff">4,500+ locations <span style={{color: 'rgba(255,255,255,.55)', fontWeight: 700}}>(each square = 10)</span></H></At>
    </Scene>
  );
};

/* the replacement test */
const Test: React.FC = () => {
  const t = useT();
  const [from, to] = WIN.test;
  const tilt = lerp(0, -7, outCubic(prog(t, K.test_buy, 0.7)));
  return (
    <Scene from={from} to={to}>
      <At x={960} y={140} at={from + 0.05} kind="drop"><Label size={28}>Tip 1 · the replacement test</Label></At>
      <div style={{position: 'absolute', left: 360, top: 540, width: 1200, height: 14, borderRadius: 7, background: C.ink, transform: `rotate(${-tilt}deg)`, transformOrigin: '50% 50%'}} />
      <div style={{position: 'absolute', left: 940, top: 548, width: 40, height: 300, background: C.ink, borderRadius: 8}} />
      <At x={560} y={420 - tilt * 8} at={K.test_rent}>
        <div style={{width: 420, padding: '30px 0', borderRadius: 28, background: C.red, boxShadow: SH.card, textAlign: 'center'}}>
          <Label size={26} color="rgba(255,255,255,.85)">Rent this year</Label><Big size={110} color="#fff">$1,800</Big>
        </div>
      </At>
      <At x={1360} y={420 + tilt * 8} at={K.test_buy}>
        <div style={{width: 420, padding: '30px 0', borderRadius: 28, background: C.card, boxShadow: SH.card, textAlign: 'center'}}>
          <Label size={26}>Buy it all again</Label><Big size={110}>less?</Big>
        </div>
      </At>
      <At x={960} y={930} at={K.test_verdict} kind="rise"><H size={60}><Mark at={K.test_verdict + 0.2}>Sell it, donate it, or bring it home.</Mark></H></At>
    </Scene>
  );
};

/* ask them to match the new-customer rate */
const Match: React.FC = () => {
  const [from, to] = WIN.match;
  return (
    <Scene from={from} to={to}>
      <At x={960} y={140} at={from + 0.05} kind="drop"><Label size={28}>Tip 2 · ask for the new-customer rate</Label></At>
      <At x={600} y={470} at={from + 0.15}>
        <div style={{width: 520, padding: '34px 0', borderRadius: 30, background: C.card, boxShadow: SH.card, textAlign: 'center'}}>
          <Label size={28}>What you pay</Label><Big size={130}><Strike at={K.match_ok}>$165</Strike></Big>
        </div>
      </At>
      <At x={1320} y={470} at={from + 0.45}>
        <div style={{width: 520, padding: '34px 0', borderRadius: 30, background: C.green, boxShadow: SH.card, textAlign: 'center'}}>
          <Label size={28} color="rgba(255,255,255,.85)">New customers pay</Label><Big size={130} color="#fff">$119</Big>
        </div>
      </At>
      <At x={960} y={780} at={K.match_ask} kind="pop"><Chip dark size={52} icon={<Check size={46} />}>"Can you match it?"</Chip></At>
      <Src>Example prices for illustration</Src>
    </Scene>
  );
};

export const Money: React.FC = () => {
  const t = useCurrentFrame() / 30;
  return (
    <TCtx.Provider value={t}>
      <div style={{position: 'absolute', inset: 0, background: '#000'}}>
        <M80 /><Homes /><Unit /><Slice /><Split /><Ins /><Trap /><Charge /><Tenure /><Math24 /><Grandma /><Deal /><Test /><Match />
      </div>
    </TCtx.Provider>
  );
};
void [Q, epop];
