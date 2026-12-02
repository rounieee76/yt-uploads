import statistics as st, json, sys
sys.path.insert(0, __file__.rsplit('/',1)[0])
from data import BD, BOSS, HC
out=[]
for name,rows in [("Business Decoded",BD),("Boss Talks Money",BOSS),("The Hidden Cut",HC)]:
    med=st.median(v for _,v,_,_ in rows)
    q=st.quantiles([v for _,v,_,_ in rows],n=4)
    print(f"\n{name}: n={len(rows)} median {med:,.0f}  middle half {q[0]:,.0f}-{q[2]:,.0f}")
    for t,v,d,c in sorted(rows,key=lambda r:-r[1]):
        m=v/med; flag="OUTLIER" if m>=3 else ("flop" if m<0.5 else "")
        print(f"  {m:6.1f}x {v:>8,} c={c:<4} 2026-{d} {t} {flag}")
        out.append(dict(channel=name,title=t,views=v,date="2026-"+d,comments=c,median=med,mult=round(m,2)))
json.dump(out,open(__file__.rsplit('/',1)[0]+"/scored.json","w"),indent=1)
