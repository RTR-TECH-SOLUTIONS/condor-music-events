# Semnul din sigla nouă (cerută de Florin pe 5 dec 2026: „un logo mai bun decât cel pe care l-am făcut”):
# două aripi de condor cu penele desfăcute, în jurul unui disc de vinil, ca în sigla lor veche, dar desenat curat.
# Rulare: python3 scripts/semn-condor.py  → scrie căile aripilor; ele sunt copiate în src/components/Semn.astro.
import math, sys, json
def f(v): return f"{v:.2f}".rstrip('0').rstrip('.')
def wing(cx, P):
    tips = P['tips']; rt = P['root_top']; rb = P['root_bot']; A = P['anchor']
    X = lambda x: cx + x
    d = f"M{f(X(rt[0]))} {f(rt[1])} C{f(X(P['c1'][0]))} {f(P['c1'][1])} {f(X(P['c2'][0]))} {f(P['c2'][1])} {f(X(tips[0][0]))} {f(tips[0][1])} "
    n = len(tips)
    for k in range(n - 1):
        (x1, y1), (x2, y2) = tips[k], tips[k + 1]
        mx, my = (x1 + x2) / 2, (y1 + y2) / 2
        dep = P['depth'][k] if isinstance(P['depth'], list) else P['depth']
        vx, vy = mx + (A[0] - mx) * dep, my + (A[1] - my) * dep
        # tip k -> notch: concave curve; notch -> tip k+1: almost straight (long edge of the next feather)
        qx, qy = x1 + (vx - x1) * 0.55 + (A[0]-x1)*0.04, y1 + (vy - y1) * 0.55 + P['sag']
        d += f"Q{f(X(qx))} {f(qy)} {f(X(vx))} {f(vy)} "
        lx, ly = vx + (x2 - vx) * 0.5 + P['bow'], vy + (y2 - vy) * 0.5 - P['bow']*0.3
        d += f"Q{f(X(lx))} {f(ly)} {f(X(x2))} {f(y2)} "
    d += f"Q{f(X(P['rb_c'][0]))} {f(P['rb_c'][1])} {f(X(rb[0]))} {f(rb[1])} "
    d += f"Q{f(X(P['root_c'][0]))} {f(P['root_c'][1])} {f(X(rt[0]))} {f(rt[1])}Z"
    return d
def mirror(d, cx):
    import re
    toks = re.findall(r'[A-Za-z]|-?\d+(?:\.\d+)?', d); out = []; i = 0
    while i < len(toks):
        t = toks[i]
        if t.isalpha(): out.append(t); i += 1; continue
        x, y = toks[i:i+2]; out += [f(2*cx - float(x)), y]; i += 2
    return ' '.join(out)
VAR = {
 'w1': dict(root_top=(5, 40), root_bot=(5, 64), c1=(36, 22), c2=(78, 4), anchor=(8, 58),
            tips=[(114, 0), (108, 14), (99, 27), (87, 39), (72, 49), (55, 57), (36, 63)],
            depth=[.34, .32, .3, .28, .26, .24], sag=0, bow=0, rb_c=(18, 68), root_c=(0, 52)),
 'w2': dict(root_top=(5, 36), root_bot=(5, 62), c1=(30, 16), c2=(70, -2), anchor=(4, 60),
            tips=[(118, -6), (113, 9), (105, 23), (93, 36), (78, 47), (60, 56), (40, 62)],
            depth=[.42, .4, .38, .35, .32, .28], sag=-1.5, bow=1.2, rb_c=(20, 68), root_c=(1, 49)),
 'w3': dict(root_top=(5, 44), root_bot=(5, 62), c1=(40, 30), c2=(80, 18), anchor=(6, 58),
            tips=[(118, 16), (110, 28), (98, 38), (84, 46), (67, 53), (48, 58), (30, 62)],
            depth=[.4, .38, .36, .33, .3, .26], sag=-1, bow=1, rb_c=(16, 66), root_c=(1, 53)),
}
P = dict(VAR['w2'])
P.update(root_bot=(5, 58), rb_c=(24, 63), root_c=(0, 46))
cx, gap, r, cy, ring = 130, 11, 17.5, 40, 2.6
sh = lambda p: (p[0] + gap, p[1])
for k in ('root_top', 'root_bot', 'c1', 'c2', 'anchor', 'rb_c', 'root_c'):
    P[k] = sh(P[k])
P['tips'] = [sh(t) for t in P['tips']]
d = wing(cx, P); dm = mirror(d, cx)
print('dreapta:', d); print('stânga:', dm)
