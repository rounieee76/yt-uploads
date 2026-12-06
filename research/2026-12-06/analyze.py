import statistics as st, sys
sys.path.insert(0, '.')
from data import BD, MOGUL, DANO
for name, rows in [("Business Decoded", BD), ("Mogulnomics", MOGUL), ("TheDanocracy (long)", DANO)]:
    v = sorted(r[1] for r in rows)
    med = st.median(v); q = st.quantiles(v, n=4) if len(v) > 3 else (v[0], med, v[-1])
    print(f"\n{name}: n={len(v)} median={med:,.0f} middle half {q[0]:,.0f}-{q[2]:,.0f}; >=3x: {sum(x>=3*med for x in v)}")
    for t, views, d, l, c in sorted(rows, key=lambda r: -r[1]):
        flag = " PAID?" if views > 20000 and (l / views < 0.002 and c < 5) else ""
        print(f"  {views/med:6.1f}x {views:>9,} {d} L{l} C{c}  {t}{flag}")
