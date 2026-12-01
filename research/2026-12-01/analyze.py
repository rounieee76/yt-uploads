import re, statistics as st, json
from data import CH
pats = [
 ("Comeuppance: <Brand> Is (Finally) Getting What They Deserve / Paying the Price", r"getting what they deserve|paying the price|got what they deserved"),
 ("Caught: <Brand> Just Got Caught... Americans Knew Something Was Wrong", r"just got caught"),
 ("Mass loss: Millions of Americans LOSE Everything on <X> — And No One Is Stopping It", r"millions of americans (lose|are)"),
 ("Decline: Why Nobody/No One... Anymore / Used to Be the King. What Happened?", r"anymore|used to be the king|what happened"),
 ("Generosity paradox: Why <Brand> Gives You So Much / Can Sell So Cheap / Wants You to Eat Unlimited", r"gives you|so cheap|unlimited|don.t care how much|so many fries|enough food"),
 ("Dark business: The Dark/Dirty/Secret Business of <Brand>", r"(dark|dirty|secret) business"),
 ("Self-destruct: How <Brand> (Almost) Destroyed Itself / Blew Up / Buried", r"destroyed|blew up|buried|deleted itself"),
]
rows=[]; summary={}
for ch, vids in CH.items():
    med = st.median(v for _,v,_ in vids)
    for t,v,d in vids:
        p = next((n for n,rx in pats if re.search(rx,t,re.I)),"Other")
        rows.append(dict(channel=ch,title=t,views=v,date="2026-"+d,median=med,mult=round(v/med,2),pattern=p))
    summary[ch]=med
for ch,m in summary.items(): print(f"{ch}: median {m:,.0f}")
print()
def q(xs):
    xs=sorted(xs); n=len(xs)
    if n<4: return xs[0],st.median(xs),xs[-1]
    qs=st.quantiles(xs,n=4); return qs[0],qs[1],qs[2]
print("PATTERN | n | channels | median mult | IQR | hit rate >=3x")
pat_stats=[]
for n,_ in pats+[("Other",None)]:
    m=[r["mult"] for r in rows if r["pattern"]==n]
    if not m: continue
    chs=len({r["channel"] for r in rows if r["pattern"]==n})
    lo,md,hi=q(m); hit=sum(x>=3 for x in m)/len(m)
    pat_stats.append(dict(pattern=n,n=len(m),channels=chs,median=round(md,2),q1=round(lo,2),q3=round(hi,2),hit3=round(hit,2)))
    print(f"{n[:70]} | {len(m)} | {chs} | {md:.2f} | {lo:.2f}-{hi:.2f} | {hit:.0%}")
print("\nTOP OUTLIERS (>=3x)")
for r in sorted(rows,key=lambda r:-r["mult"]):
    if r["mult"]>=3: print(f'{r["mult"]:>5}x {r["views"]:>9,} | {r["channel"][:22]} | {r["title"]}')
json.dump(dict(rows=rows,pattern_stats=pat_stats,medians=summary),open("outlier_db.json","w"),indent=1)
