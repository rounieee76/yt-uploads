import statistics as st, json, sys
sys.path.insert(0, __file__.rsplit('/',1)[0])
from data import BARRY, MARGIN, SWAY, BTB
out=[]
for name,rows in [("Barry Explains",BARRY),("MarginExplained",MARGIN[1:]),("Swaypreneur",SWAY),("Behind the Bill",BTB)]:
    vs=[r[1] for r in rows]; med=st.median(vs); q=st.quantiles(vs,n=4)
    n3=sum(v>=3*med for v in vs)
    print(f"\n{name}: n={len(rows)} median {med:,.0f}  middle half {q[0]:,.0f}-{q[2]:,.0f}  {n3} of {len(rows)} >=3x")
    for t,v,d,l,c in sorted(rows,key=lambda r:-r[1]):
        m=v/med; flag="OUTLIER" if m>=3 else ("flop" if m<0.5 else "")
        print(f"  {m:6.1f}x {v:>8,} l={l:<4} c={c:<4} 2026-{d} {t} {flag}")
        out.append(dict(channel=name,title=t,views=v,date="2026-"+d,likes=l,comments=c,median=med,mult=round(m,2)))
# ladder-format split on Barry
lad=[r[1] for r in BARRY if "Every Level" in r[0]]; oth=[r[1] for r in BARRY if "Every Level" not in r[0]]
print("\nBarry 'Every Level' n=%d median %s | others n=%d median %s"%(len(lad),st.median(lad),len(oth),st.median(oth)))
every=["Supermarkets","Coffee","Fast Food","Pizza","Gyms","Credit Cards","Banks","Insurance","Power","Hospitals","Landlords","Payday"]
ev=[(r[0],r[1]) for r in BARRY if any(k in r[0] for k in every)]
print("Barry everyday-bill topics:",sorted(v for _,v in ev), "median", st.median(v for _,v in ev))
json.dump(out,open(__file__.rsplit('/',1)[0]+"/scored.json","w"),indent=1)
