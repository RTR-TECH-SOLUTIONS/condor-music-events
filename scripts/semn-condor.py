import math
# Condor văzut din față, planând: aripi late și drepte, 6 pene primare desfăcute ca degetele la vârf, gulerul alb = gol între cap și corp.
W,H=120,48; cx=60
def f(v): return f"{v:.2f}".rstrip('0').rstrip('.')
def finger(bx,by,ang,length,w):
    # pană ca frunză îngustă: baza lată w, vârf rotunjit
    a=math.radians(ang); ux,uy=math.cos(a),-math.sin(a); px,py=-uy,ux
    tip=(bx+ux*length,by+uy*length)
    b1=(bx+px*w/2,by+py*w/2); b2=(bx-px*w/2,by-py*w/2)
    c1=(bx+ux*length*0.65+px*w*0.42,by+uy*length*0.65+py*w*0.42)
    c2=(bx+ux*length*0.65-px*w*0.42,by+uy*length*0.65-py*w*0.42)
    return (f"M{f(b1[0])} {f(b1[1])} Q{f(c1[0])} {f(c1[1])} {f(tip[0])} {f(tip[1])} "
            f"Q{f(c2[0])} {f(c2[1])} {f(b2[0])} {f(b2[1])}Z")
def wing(sign):
    X=lambda x: cx+sign*(x-cx)
    # aripa: umăr → încheietură (muchia de atac ușor ridicată) → baza penelor → muchia de fugă cu 3 festoane → corp
    pts=f"M{f(X(63))} 21.5 C{f(X(74))} 19.2 {f(X(86))} 17 {f(X(96))} 16.4 L{f(X(99.5))} 16.8 L{f(X(99.5))} 27.8 "
    # muchia de fugă (secundare) cu festoane
    pts+=f"Q{f(X(96))} 30 {f(X(91.5))} 28.2 Q{f(X(87))} 30 {f(X(81))} 28.4 Q{f(X(75))} 30.6 {f(X(69))} 28.8 L{f(X(63))} 28.6 Z"
    out=[pts]
    # 6 primare, de sus în jos: unghiuri din ce în ce mai mici
    for k,(by,ang,L) in enumerate([(17.6,22,15),(20.2,12,16.5),(22.7,3,16.5),(25.1,-6,15),(27.2,-15,12.5)]):
        a=ang if sign>0 else 180-ang
        out.append(finger(X(98.6),by,a,L,2.9))
    return out
paths=[]
paths+=wing(1)+wing(-1)
# corp + coadă scurtă în evantai
paths.append(f"M56.6 21.4 Q60 19.8 63.4 21.4 L63.8 29 Q62.4 31.6 62.6 33.8 L60 32.8 L57.4 33.8 Q57.6 31.6 56.2 29 Z")
# cap cu cioc coroiat (privește spre dreapta)
paths.append("M57.9 16.4 Q58.1 13.2 60.5 13 Q62.9 13.1 63.6 14.8 L65.5 15.9 Q64.4 16.4 63.5 16.6 Q62.8 18.9 60.5 19 Q58.2 18.9 57.9 16.4Z")
svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="3 11 114 24">' + ''.join(f'<path d="{d}"/>' for d in paths) + '</svg>'
open('mark.svg','w').write(svg)
print(len(svg))
