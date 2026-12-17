import os,re,numpy as np
from PIL import Image,ImageDraw,ImageChops
Hd="M208 171L303 151L303 378C330 345 360 325 398 325C455 325 491 365 491 425L491 555C491 578 505 585 537 585L537 604L396 604L396 585C425 585 438 575 438 555L438 440C438 385 415 363 378 363C345 363 320 385 303 420L303 552C303 577 320 585 351 585L351 604L205 604L205 585C235 585 248 575 248 552L248 230C248 200 232 189 208 189Z"
Pd="M450 436L543 405C545 410 546 420 546 430L546 455C565 420 600 405 635 405C705 405 750 465 750 545C750 630 695 692 620 692C590 692 565 682 547 666L547 765C547 780 565 787 600 787L600 805L455 805L455 787C480 787 491 778 491 762L491 470C491 452 475 448 450 448Z"
Cd="M546 490C560 455 585 437 615 437C665 437 695 485 695 550C695 620 665 665 620 665C590 665 562 650 546 622Z"
Fd="M450 436L543 405L546 455L491 470C491 452 475 448 450 448Z"
def pts(d):
    out=[];cur=None
    for c,a in re.findall(r'([MLCZ])([^MLCZ]*)',d):
        v=list(map(float,a.split()));q=list(zip(v[::2],v[1::2]))
        if c=='M': cur=q[0];out.append(cur)
        elif c=='Z': q=[out[0]];c='L'
        if c=='L': P=[cur,q[0]]
        elif c=='C': P=[cur]+q
        else: continue
        for i in range(1,41):
            t=i/40;r=P
            while len(r)>1: r=[((1-t)*a[0]+t*b[0],(1-t)*a[1]+t*b[1]) for a,b in zip(r,r[1:])]
            out.append(r[0])
        cur=P[-1]
    return np.array(out)
SH={k:pts(v) for k,v in dict(h=Hd,p=Pd,c=Cd,f=Fd).items()}
DARK,LIL=(74,68,83),(175,158,205)
N,S=400,3; M=N*S; K=M/1000
DISC=(248,247,250); R=470
def T(a,dy=0): return [tuple(x) for x in (a-[478,478])*K+[M/2,M/2+dy*K]]
def cl(t): return min(max(t,0),1)
def io(t): t=cl(t); return 4*t**3 if t<.5 else 1-(2-2*t)**3/2
def spring(t):
    return 0 if t<=0 else float(np.exp(-7*t)*np.cos(13*t))
def trace(d,a,f,col,width):
    a=np.array(a); L=np.r_[0,np.cumsum(np.hypot(*np.diff(a,axis=0).T))]
    q=a[L<=f*L[-1]]
    if len(q)>1 and f>.02:
        d.line([tuple(x) for x in q],fill=col,width=width,joint='curve')
        x,y=q[-1];r=width*1.1*(f<.98); d.ellipse([x-r,y-r,x+r,y+r],fill=col)
def fade(layer,a):
    r,g_,b,al=layer.split(); return Image.merge('RGBA',(r,g_,b,al.point(lambda v:int(v*a))))
def frame(t):
    im=Image.new('RGBA',(M,M),(0,0,0,0))
    out=io((t-3.5)/.5)
    g=io((t-1.5)/.6)*(1-out)
    if g>0:
        disc=Image.new('RGBA',(M,M),(0,0,0,0)); r=R*K*(.6+.4*g)
        ImageDraw.Draw(disc).ellipse([M/2-r,M/2-r,M/2+r,M/2+r],fill=DISC)
        im=Image.alpha_composite(im,fade(disc,g))
    fill=io((t-1.3)/.45)*(1-out)
    pop=spring(t-1.55)*(t>1.55)
    dyh=-14*pop*(t<3.5); dyp=14*pop*(t<3.5)
    if fill>0:
        layer=Image.new('RGBA',(M,M),(0,0,0,0)); d=ImageDraw.Draw(layer)
        d.polygon(T(SH['p'],dyp),fill=LIL); d.polygon(T(SH['c'],dyp),fill=(0,0,0,0))
        d.polygon(T(SH['h'],dyh),fill=DARK); d.polygon(T(SH['f'],dyp),fill=LIL)
        im=Image.alpha_composite(im,fade(layer,fill))
    line=1-io((t-1.45)/.35)
    if t>3.5: line=1
    if line>0 and t<4.0 or t<1.8:
        over=Image.new('RGBA',(M,M),(0,0,0,0)); d=ImageDraw.Draw(over)
        def prog(a,b):
            return io((t-a)/(b-a)) if t<3.5 else 1-io((t-3.55)/.4)
        trace(d,T(SH['h'],dyh),prog(.1,1.3),LIL,4*S)
        for k,a,b in (('p',.35,1.45),('c',.8,1.45)):
            trace(d,T(SH[k],dyp),prog(a,b),LIL,4*S)
        im=Image.alpha_composite(im,fade(over,cl(line)))
    return im.resize((N,N),Image.LANCZOS)
o=''
open(o+'hp_logo.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 956 956"><path fill="#AF9ECD" fill-rule="evenodd" d="{Pd}{Cd}"/><path fill="#4A4453" d="{Hd}"/><path fill="#AF9ECD" d="{Fd}"/></svg>')
g=[frame(i/30) for i in range(120)]
g[0].save(o+'hp_vector.webp',save_all=True,append_images=g[1:],duration=33,loop=0,lossless=True,quality=100,method=6)
