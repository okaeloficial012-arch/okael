import numpy as np, json, math, sys, re, subprocess
from PIL import Image, ImageDraw, ImageFont
from scipy.spatial import cKDTree
from falas import FALAS
W,H=270,480; FPS=30
DUR=json.load(open('dur_pm_alex.json')); GAP=[.15,.3,.1,.35,.5,.35,.5,.6,.35,.5,.5,.9]
T0=[];t=.12
for d,g in zip(DUR,GAP): T0.append(t); t+=d+g
TOT=t; ID={f[0]:i for i,f in enumerate(FALAS)}
def st(n): return max(0,T0[ID[n]]-.12)
def hexc(s): return tuple(int(s[i:i+2],16) for i in (0,2,4))
B4=np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])/16.
def dith(v,pal,x0=0,y0=0):
    h,w=v.shape; pal=np.array([hexc(p) for p in pal],np.uint8)
    b=np.tile(B4,(h//4+1,w//4+1))[:h,:w]
    return pal[np.clip(np.floor(np.clip(v,0,.999)*(len(pal)-1)+b*.9),0,len(pal)-1).astype(int)]
def ease(x): x=min(1,max(0,x)); return x*x*(3-2*x)
OUT=hexc('1d1030')
# ---------- mundo do tecido
TW,TH=330,1040; CX=165; SK=170; DE=200; FA=296; MU=480
def tecido():
    r=np.random.RandomState(7); im=np.zeros((TH,TW,3),np.uint8)
    Y,X=np.mgrid[0:TH,0:TW].astype(float)
    # ar
    im[:]=dith(.25+Y/420+.06*np.sin(X/40),['0d2b3a','11394a','16495a','1d5c6a'])
    for i in range(46):
        x,y=r.randint(0,TW),r.randint(0,SK-8); im[y:y+1+i%2,x:x+1+i%2]=hexc('3f8f95')
    def voro(m,sx,sy,pal,edge,cols,seed,nuc=None,jit=.38):
        q=np.random.RandomState(seed); gx,gy=np.meshgrid(np.arange(-sx,TW+2*sx,sx),np.arange(-sy,TH+2*sy,sy))
        gx=gx+(np.arange(gx.shape[0])%2)[:,None]*sx/2
        P=np.c_[(gx+q.uniform(-jit,jit,gx.shape)*sx).ravel(),(gy+q.uniform(-jit,jit,gx.shape)*sy).ravel()]
        S=np.array([1,sx/sy]); d,i=cKDTree(P*S).query(np.c_[X[m],Y[m]]*S,k=2)
        e=d[:,1]-d[:,0]; o=(np.c_[X[m],Y[m]]-P[i[:,0]])/[sx,sy]
        v=.62-.62*(o[:,0]+o[:,1])+.05*q.rand(len(P))[i[:,0]]
        full=np.zeros((TH,TW)); full[m]=v; c=dith(full,pal)[m]
        c[e<edge*2.2]=hexc(cols[1]); c[e<edge]=hexc(cols[0])
        hl=(abs(o[:,0]+.2)<.07)&(abs(o[:,1]+.2)<.07); c[hl]=hexc(cols[2])
        if nuc: 
            n=((o[:,0]*sx-1)**2+(o[:,1]*sy*1.3-1)**2)<nuc[1]; c[n]=hexc(nuc[0])
        im[m]=c
    wob=2.5*np.sin(X/17)+1.5*np.sin(X/7+1)
    ep=(Y>=SK+wob*.4)&(Y<DE+wob*2.2)
    voro(ep,13,8,['8a4a35','a9603f','c67b4e','e09a66'],.9,['6b3230','96523a','f6c08a'],3,('7a3b3a',3))
    im[(Y>=SK+wob*.4)&(Y<SK+4+wob*.4)]=hexc('f2b684'); im[(Y>=SK+wob*.4-1)&(Y<SK+wob*.4)]=OUT
    dm=(Y>=DE+wob*2.2)&(Y<FA+wob)
    v=.5+.28*np.sin((Y+5*np.sin(X/19)+3*np.sin(X/8+Y/30))/3.1)+.16*np.sin(X/23+Y/13)
    im[dm]=dith(v,['7b2a55','983a63','b85074','d56e86','eb9199'])[dm]
    im[(Y>=DE+wob*2.2)&(Y<DE+2+wob*2.2)]=hexc('5a1f49')
    fat=(Y>=FA+wob)&(Y<MU+wob); voro(fat,38,34,['c98a4b','e2ad5c','f3cc78','fbe39c','fff4c8'],1.3,['8a4b3c','b8743f','ffffff'],5)
    # musculo: fibras inclinadas
    mu=Y>=MU+wob; g=Y-.28*X+4*np.sin(X/31)+2*np.sin(X/13+Y/50); P=17
    idx=np.floor(g/P); f=g/P-idx
    v=.28+.75*np.sin(np.pi*np.clip(f*1.05-.02,0,1))-.32*f+.06*np.sin(idx*2.4)
    s=np.sin((X+.28*Y)/1.35+idx*1.7); v=v+.10*np.sign(s)
    c=dith(v,['4a1238','741d49','9c2d58','c04464','dc6674','f08f8a']); c[(f<.09)]=hexc('2f0b2b'); im[mu]=c[mu]
    im[(Y>=MU+wob-3)&(Y<MU+wob)]=hexc('f0c9c4'); im[(Y>=MU+wob-4)&(Y<MU+wob-3)|(Y>=MU+wob)&(Y<MU+wob+1)]=OUT
    I=Image.fromarray(im); D=ImageDraw.Draw(I)
    for k in range(95):
        x,yy=r.randint(4,TW-8),r.randint(MU+14,TH-10); ii=round((yy-.28*x+4*math.sin(x/31))/P); y=ii*P+.28*x-4*math.sin(x/31)
        if y<MU+10: continue
        D.ellipse((x-5,y-2,x+5,y+3),fill=hexc('5b3a9e'),outline=hexc('2f0b2b')); D.point((x-2,y),fill=hexc('a78be0'))
    # vasos
    def tubo(pts,w,cols):
        for c,ww in zip(cols,(w+3,w,max(1,w-4))): D.line(pts,fill=hexc(c),width=ww,joint='curve')
    tubo([(x,268+7*math.sin(x/22)) for x in range(-5,TW+5,3)],10,['3d0f33','b01e3c','e8485a'])
    tubo([(x,284+5*math.sin(x/30+2)) for x in range(-5,TW+5,3)],8,['1a1440','35519c','5f86cf'])
    tubo([(x,570+.28*(x-165)+4*math.sin(x/20)) for x in range(-5,TW+5,3)],15,['2f0b2b','a31938','d93a50'])
    for x in range(0,TW,11): D.ellipse((x,566+.28*(x-165)+4*math.sin(x/20),x+6,570+.28*(x-165)+4*math.sin(x/20)),fill=hexc('ff8a86'))
    # pelos
    for x in (58,268):
        D.ellipse((x-9,228,x+9,262),fill=hexc('8f3f5c'),outline=hexc('4c1a40')); D.ellipse((x-5,245,x+5,260),fill=hexc('e59a86'),outline=hexc('4c1a40'))
        D.line([(x,250),(x+2,205),(x+8,165),(x+18,135)],fill=hexc('3a1d22'),width=3)
    return np.array(I)
NERVO=[[(122,300),(120,270),(126,248),(140,232),(150,214)],[(126,248),(112,232),(106,212)],[(140,232),(134,212)]]
# ---------- sprites
def blob(D,x,y,r,t,humor='bravo',olho=(0,0),capa=True):
    n=26; p=[]
    for i in range(n):
        a=i/n*math.tau; q=r*(1+.07*math.sin(3*a+t*5)+.05*math.sin(5*a-t*4)); p.append((x+q*math.cos(a),y+q*.95*math.sin(a)))
    D.polygon([(a+0,b+2) for a,b in p],fill=OUT); D.polygon([((a-x)*1.09+x,(b-y)*1.09+y) for a,b in p],fill=OUT)
    D.polygon(p,fill=hexc('4fb8c9')); D.polygon([((a-x)*.86+x-r*.06,(b-y)*.86+y-r*.09) for a,b in p],fill=hexc('8fe6e0')); D.ellipse((x-r*.62,y-r*.62,x-r*.3,y-r*.38),fill=(255,255,255))
    e=max(2,r*.17); ex,ey=olho
    for s in(-1,1):
        cx=x+s*r*.32; D.ellipse((cx-e,y-e*1.2,cx+e,y+e*1.2),fill=(255,255,255),outline=OUT); D.rectangle((cx+ex-1,y+ey-1,cx+ex+1,y+ey+2),fill=OUT)
        if humor=='bravo': D.line((cx-s*e*-1.2,y-e*2.1,cx-s*e*1.2,y-e*1.1),fill=OUT,width=2)
    if humor=='come': m=r*(.18+.14*abs(math.sin(t*14))); D.ellipse((x-r*.3,y+r*.28,x+r*.3,y+r*.28+m*2),fill=hexc('7a1f4a'),outline=OUT)
    else: D.arc((x-r*.25,y+r*.12,x+r*.25,y+r*.5),20,160,fill=OUT,width=2)
    if capa: # capacete amarelo
        D.pieslice((x-r*.72,y-r*1.28,x+r*.72,y-r*.05),180,360,fill=hexc('ffc93c'),outline=OUT); D.rectangle((x-r*.88,y-r*.68,x+r*.88,y-r*.55),fill=hexc('e8912d'),outline=OUT)
        D.rectangle((x-2,y-r*1.1,x+2,y-r*.82),fill=(255,255,255)); D.rectangle((x-4,y-r*.99,x+4,y-r*.93),fill=(255,255,255))
def virus(D,x,y,r,t,k=0):
    for i in range(8):
        a=i/8*math.tau+t*1.2+k; a1,b1=x+math.cos(a)*(r+4),y+math.sin(a)*(r+4); D.line((x,y,a1,b1),fill=OUT,width=3); D.line((x,y,a1,b1),fill=hexc('ff9a3d'),width=1); D.rectangle((a1-1,b1-1,a1+1,b1+1),fill=hexc('ffd27a'),outline=None)
    D.ellipse((x-r-1,y-r-1,x+r+1,y+r+1),fill=OUT); D.ellipse((x-r,y-r,x+r,y+r),fill=hexc('e0532f')); D.ellipse((x-r+1,y-r+1,x+r*.4,y+r*.3),fill=hexc('ff8b45'))
    if r>=5: D.point([(x-2,y-1),(x-2,y),(x+2,y-1),(x+2,y)],fill=OUT); D.line((x-2,y+3,x+2,y+3),fill=OUT)
def hemacia(D,x,y,r=4): D.ellipse((x-r-1,y-r,x+r+1,y+r),fill=hexc('7d1230')); D.ellipse((x-r,y-r+1,x+r,y+r-1),fill=hexc('e0384c')); D.ellipse((x-r*.4,y-r*.3,x+r*.4,y+r*.4),fill=hexc('a81c3a'))
def plaqueta(D,x,y,a,r=6):
    p=[(x+math.cos(a+i*math.tau/12)*(r if i%2 else r*.5),y+math.sin(a+i*math.tau/12)*(r if i%2 else r*.5)) for i in range(12)]
    D.polygon([(u+(1 if u>x else -1),v+(1 if v>y else -1)) for u,v in p],fill=OUT); D.polygon(p,fill=hexc('ffd75e')); D.point((x-1,y-1),fill=(255,255,255))
def anti(D,x,y,a,s=6,c='6ff0ff'):
    f=lambda u,v:(x+u*math.cos(a)-v*math.sin(a),y+u*math.sin(a)+v*math.cos(a))
    L=[(f(0,s),f(0,0)),(f(0,0),f(-s*.7,-s*.8)),(f(0,0),f(s*.7,-s*.8))]
    for q in L: D.line(q,fill=OUT,width=5)
    for q in L: D.line(q,fill=hexc(c),width=2)
# ---------- agulha
def agulha(D,x,tip,cheio=0,flui=False,t=0):
    top=tip-520; w=5
    D.polygon([(x-w-1,top),(x+w+1,top),(x+w+1,tip-14),(x-w-1,tip+2)],fill=OUT)
    D.polygon([(x-w,top),(x+w,top),(x+w,tip-14),(x-w,tip)],fill=hexc('9fb4c8'))
    D.rectangle((x-w,top,x-w+2,tip-5),fill=hexc('eef6ff')); D.rectangle((x+w-2,top,x+w,tip-14),fill=hexc('5f7691'))
    D.line((x,top,x,tip-8),fill=hexc('38e0d0') if flui else hexc('6f87a2'),width=2)
    if flui:
        for i in range(30):
            y=top+((i*18+t*260)%(520)); 
            if y<tip-10: D.rectangle((x-1,y,x+1,y+4),fill=(230,255,250))
    D.rectangle((x-13,top-26,x+13,top),fill=hexc('2f7fd0'),outline=OUT); D.rectangle((x-22,top-190,x+22,top-26),fill=hexc('cfeaf2'),outline=OUT)
    D.rectangle((x-19,top-150+cheio*110,x+19,top-28),fill=hexc('38e0d0'))
WORLD=None
def tissue(t):
    global WORLD
    if WORLD is None: WORLD=tecido()
    s={k:st(k) for k in ID}
    # ponta da agulha
    pts=[(s['pele'],110),(s['pele']+.55,SK-4),(s['pele']+.8,SK+4),(s['pele']+1.5,232),(s['gordura'],262),(s['musculo'],470),(s['musculo']+.9,640),(s['saida']+.15,640),(s['saida']+1.25,60)]
    tip=np.interp(t,[p[0] for p in pts],[p[1] for p in pts]); fora=t>s['saida']+1.2; saindo=t>s['saida']+.15
    # camera
    if t<s['saida']+.15: cy=max(0,tip-285)
    else:
        a=ease((t-s['saida']-.3)/1.3); cy=(640-285)*(1-a)+0*a
    if t>=s['plaquetas']: cy=40+18*ease((t-s['plaquetas'])/2)
    if t>=s['briga']: cy=58+(395-58)*ease((t-s['briga'])/1.0)
    sh=0
    if 0<t-(s['pele']+.55)<.3: sh=3*math.sin(t*90)
    cx=30+4*math.sin(t*.9)+sh; cx=int(round(cx)); cy=int(round(cy))
    Y,X=np.mgrid[cy:cy+H,cx:cx+W].astype(float)
    # deformacoes
    dep=0
    if s['liquido']+.5<t: dep=ease((t-s['liquido']-.5)/(DUR[4]-.4))
    if t>s['briga']: dep*=1
    R=52*dep; dcx,dcy=CX,650
    dx,dy=X-dcx,(Y-dcy)*1.25; d=np.sqrt(dx*dx+dy*dy)+1e-6; ins=d<R
    k=np.sqrt(np.maximum(d*d-R*R*.98,0))/d
    SX=np.where(d>0,dcx+dx*k,X); SY=dcy+dy*k/1.25
    if not fora:
        den=0
        if tip>SK-6: den=15*ease((tip-SK+6)/14)*(1 if tip<SK+10 else max(.25,1-(tip-SK-10)/60))
        if saindo: den=-7*max(0,1-(t-s['saida'])/1.2)
        if tip>SK-6: SY=SY-den*np.exp(-((X-CX)/22)**2)*np.exp(-((Y-SK)/55)**2)
    hw=6 if saindo or tip>SK+4 else 0
    # tunel
    heal=0
    if saindo:
        w=5.2+1.4*np.sin(Y/6)+.9*np.sin(Y/2.6+1)
    # empurra tecido pro lado
    A=np.clip(np.round(SY),0,TH-1).astype(int); Bx=np.clip(np.round(SX),0,TW-1).astype(int)
    im=WORLD[A,Bx].copy()
    if R>1:
        v=.55-.35*(dx+dy)/max(R,1)+.12*np.sin(X/5+t*5)*np.sin(Y/6-t*4)
        fl=dith(v,['127a86','1ba3a5','38e0d0','8ff7e4','d8fff6']); im[ins]=fl[ins]; ed=(d>=R-2)&(d<R+1); im[ed]=OUT; ed=(d>=R-4)&(d<R-2); im[ed]=hexc('d8fff6')
    if saindo:
        m=(abs(X-CX)<w)&(Y>max(SK-1,0))&(Y<602)&(Y>tip-0); e=(abs(X-CX)<w+1.6)&(Y>SK)&(Y<604)&(Y>tip)
        im[e]=hexc('2a0820'); vv=.4+.3*np.sin(Y/4-t*3)+.2*(X-CX)/6; im[m]=dith(vv,['4a0c26','7d1230','a81c3a'])[m]
    I=Image.fromarray(im); D=ImageDraw.Draw(I); P=lambda x,y:(x-cx,y-cy)
    # nervo
    dorN=max(0,1-abs(t-(s['pele']+1.9))/1.0) if t<s['gordura']+1 else 0
    if cy<330:
        for L in NERVO:
            L=[P(*q) for q in L]; D.line(L,fill=OUT,width=6,joint='curve'); D.line(L,fill=hexc('ffe45c') if dorN>.05 and int(t*16)%2 else hexc('d9b13b'),width=3,joint='curve')
        if dorN>.05:
            for i in range(9):
                a=i/9*math.tau+t*3; q=14+10*((t*3+i*.37)%1); x,y=P(150,214); D.line((x+q*math.cos(a),y+q*math.sin(a),x+(q+7)*math.cos(a),y+(q+7)*math.sin(a)),fill=hexc('fff3a0'),width=2)
            k=(t*1.3)%1
            for j in range(3):
                kk=(k+j/3)%1; pth=NERVO[0][::-1]; q=kk*(len(pth)-1); i=min(int(q),len(pth)-2); f=q-i; x,y=P(pth[i][0]*(1-f)+pth[i+1][0]*f,pth[i][1]*(1-f)+pth[i+1][1]*f); D.ellipse((x-4,y-4,x+4,y+4),fill=(255,255,255),outline=OUT)
    if not fora: agulha(D,CX-cx,tip-cy,cheio=dep,flui=s['liquido']+.2<t<s['saida'],t=t)
    # pele rasgada: lascas
    ph=t-(s['pele']+.75)
    if 0<ph<.7:
        for i in range(10):
            a=-math.pi*(i+.5)/10; x,y=P(CX+math.cos(a)*(12+70*ph),SK+math.sin(a)*70*ph+140*ph*ph); D.rectangle((x,y,x+3,y+3),fill=hexc('f2b684'),outline=OUT)
    # gotas de liquido saindo da agulha
    if s['liquido']+.4<t<s['saida']:
        for i in range(12):
            a=i*2.4; q=((t*1.4+i*.31)%1)*R*.85; x,y=P(CX+q*math.cos(a),650+q*.75*math.sin(a)); D.ellipse((x-3,y-3,x+3,y+3),fill=(230,255,250),outline=hexc('127a86'))
    rr=np.random.RandomState(4)
    # sangue no tunel e plaquetas
    if saindo and t<s['briga']+1:
        for i in range(34):
            y0=rr.uniform(SK+6,560); x0=rr.uniform(-4,4); y=y0-((t*18)%40 if t<s['plaquetas']+1 else 20)
            if SK<y and y>tip+8: hemacia(D,*P(CX+x0,y),3)
        if t<s['plaquetas']+1.2:
            u=ease((t-s['saida']-1.2)/.6); r=8*u
            if r>2: x,y=P(CX,SK-r*.6); D.ellipse((x-r-1,y-r-1,x+r+1,y+r+1),fill=OUT); D.ellipse((x-r,y-r,x+r,y+r),fill=hexc('c9203f')); D.ellipse((x-r*.5,y-r*.6,x-r*.1,y-r*.2),fill=hexc('ffb0b0'))
    if t>=s['plaquetas']-.1:
        for i in range(30):
            t1=s['plaquetas']+i*.05; f=ease((t-t1)/.75); sx=CX+(-1 if i%2 else 1)*rr.uniform(120,190); sy=265+rr.uniform(-14,14); ex=CX+rr.uniform(-7,7); ey=SK+3+i*4.2
            x=sx+(ex-sx)*f; y=sy+(ey-sy)*f-24*math.sin(f*math.pi); plaqueta(D,*P(x,y),i+t*4*(1-f),6)
        f=ease((t-s['plaquetas']-1.3)/.7)
        if f>0:
            for i in range(int(22*f)): y=SK+4+i*5.5; a=P(CX-9,y+rr.uniform(-5,5)); b=P(CX+9,y+rr.uniform(-5,5)); D.line((a,b),fill=hexc('fff0c8'),width=1)
    # briga
    if t>s['briga']-.1:
        tb=t-s['briga']; N=16; V=[]
        for i in range(N): a=i*2.399; q=9+42*math.sqrt((i+.5)/N); V.append((CX+q*math.cos(a),650+q*.8*math.sin(a)))
        ordem=[[0,4,8,12],[1,5,9,13],[2,6,10,14],[3,7,11,15]]; ini=[(-20,560),(350,600),(-20,740),(350,760)]
        T1=1.55; passo=.62; comeu={}
        for h in range(4):
            for j,v in enumerate(ordem[h]): comeu[v]=T1+j*passo+h*.13
        for i,(x,y) in enumerate(V):
            if tb<comeu[i]: 
                ap=ease(tb/.3); virus(D,*P(x+2*math.sin(t*4+i),y+2*math.cos(t*3+i)),max(1,6*ap),t,i)
            elif tb<comeu[i]+.25:
                q=(tb-comeu[i])/.25*16; x,y=P(x,y)
                for a in range(6): D.rectangle((x+q*math.cos(a*1.05),y+q*math.sin(a*1.05),x+q*math.cos(a*1.05)+2,y+q*math.sin(a*1.05)+2),fill=hexc('fff3a0'))
        for h in range(4):
            tt=[.5]+[comeu[v] for v in ordem[h]]; xs=[ini[h][0]]+[V[v][0] for v in ordem[h]]; ys=[ini[h][1]]+[V[v][1] for v in ordem[h]]
            fx=[CX-42,CX+44,CX-40,CX+42][h]; fy=[612,618,688,694][h]; tt.append(tt[-1]+.6); xs.append(fx); ys.append(fy)
            x,y=np.interp(tb,tt,xs),np.interp(tb,tt,ys); prox=min(abs(tb-q) for q in tt[1:5])
            blob(D,*P(x,y+2*math.sin(t*6+h)),19,t+h,'come' if prox<.25 else ('bravo' if tb<tt[4] else 'ok'))
    # regua de profundidade
    if s['pele']+.6<t<s['saida']+.1:
        mm=max(0,(tip-SK)/ (640-SK)*20); D.rectangle((8,190,14,350),fill=OUT); D.rectangle((10,192,12,192+int(156*min(1,mm/20))),fill=hexc('38e0d0'))
        for i in range(5): D.line((8,190+i*40,19,190+i*40),fill=(255,255,255))
        txt(D,22,186+int(156*min(1,mm/20)),f'{mm/10:.1f} CM'.replace('.',','),8,'fff',anc='l')
    lab=None
    if s['gordura']<t<s['musculo']: lab=('GORDURA',228,430)
    if s['musculo']+.5<t<s['liquido']: lab=('MÚSCULO',228,560)
    if lab and SK<lab[2]-cy<380: chip(D,lab[1]-cx+10,lab[2]-cy,lab[0])
    return I
# ---------- personagem
def rosto(t,modo):
    s={k:st(k) for k in ID}; Y,X=np.mgrid[0:H,0:W].astype(float)
    im=dith(.55-.45*np.hypot(X-135,Y-250)/260+0*X,['0d2b3a','134253','1a5a68','24747b'])
    I=Image.fromarray(im); D=ImageDraw.Draw(I)
    for x in range(0,W,30): D.line((x,0,x,400),fill=hexc('123c4c'))
    for y in range(10,400,30): D.line((0,y,W,y),fill=hexc('123c4c'))
    D.rectangle((0,400,W,H),fill=hexc('0b2230')); D.line((0,400,W,400),fill=OUT,width=3)
    # cartaz
    D.rectangle((14,170,56,226),fill=hexc('e9f5ef'),outline=OUT,width=2); D.rectangle((31,180,39,206),fill=hexc('e0384c')); D.rectangle((22,189,48,197),fill=hexc('e0384c')); D.line((22,214,48,214),fill=hexc('8fb0b0'),width=2)
    ox=0; tremor=0
    if modo=='ini': tremor=math.sin(t*38)*1.2
    x0=(88 if modo=='ini' else 104)+tremor; y0=242+2*math.sin(t*3)
    pel,som,luz='c57a4d','9a5439','e6a06a'
    # tronco
    D.polygon([(x0-68,480),(x0-72,360),(x0-52,322),(x0-20,306),(x0+20,306),(x0+58,320),(x0+76,360),(x0+76,480)],fill=OUT)
    D.polygon([(x0-65,480),(x0-69,361),(x0-50,325),(x0-19,309),(x0+19,309),(x0+55,323),(x0+66,360),(x0+66,480)],fill=hexc('6b45b8'))
    D.polygon([(x0-65,480),(x0-69,361),(x0-55,332),(x0-46,400),(x0-44,480)],fill=hexc('4d2f91'))
    # raio na camiseta
    D.polygon([(x0+4,372),(x0-14,404),(x0-2,404),(x0-8,432),(x0+14,396),(x0+2,396)],fill=hexc('ffc93c'),outline=OUT)
    # braco direito da tela
    dor=modo=='dor'
    D.ellipse((x0+34,318,x0+90,384),fill=OUT); D.polygon([(x0+44,352),(x0+90,352),(x0+88,480),(x0+48,480)],fill=OUT)
    D.ellipse((x0+37,321,x0+87,381),fill=hexc(pel)); D.polygon([(x0+47,352),(x0+87,352),(x0+85,480),(x0+51,480)],fill=hexc(pel))
    D.polygon([(x0+47,362),(x0+58,372),(x0+61,480),(x0+51,480)],fill=hexc(som)); D.arc((x0+42,326,x0+82,376),285,350,fill=hexc(luz),width=3)
    # manga
    D.polygon([(x0+30,322),(x0+52,316),(x0+74,326),(x0+62,344),(x0+40,362)],fill=hexc('6b45b8'),outline=OUT); D.line((x0+62,344,x0+40,362),fill=hexc('9a78e0'),width=3)
    pc=(x0+84,360)
    if dor:
        p=.5+.5*math.sin(t*9)
        for r,c in((22+4*p,'d8504a'),(14+3*p,'f0605a'),(7+2*p,'ffb09a')):
            m=Image.new('1',(W,H)); ImageDraw.Draw(m).ellipse((pc[0]-10-r,pc[1]-r,pc[0]-10+r,pc[1]+r),fill=1); ma=np.array(m)&(X<x0+87)&(((X.astype(int)+Y.astype(int))%2==0)|(r<16)); a=np.array(I); a[ma]=hexc(c); I=Image.fromarray(a); 
        D=ImageDraw.Draw(I)
        for i in range(3):
            q=(t*1.2+i/3)%1; x,y=pc[0]+8+q*22,pc[1]-16+i*16; D.line([(x,y),(x+5,y-5),(x+7,y+3),(x+13,y-3)],fill=hexc('ffc93c'),width=2)
    # pescoco e cabeca
    D.rectangle((x0-16,280,x0+16,314),fill=hexc(som),outline=OUT); D.pieslice((x0-19,298,x0+19,326),0,180,fill=hexc(som),outline=OUT)
    D.ellipse((x0-58,y0-6,x0-40,y0+20),fill=hexc(som),outline=OUT,width=2); D.ellipse((x0+40,y0-6,x0+58,y0+20),fill=hexc(pel),outline=OUT,width=2)
    D.rounded_rectangle((x0-50,y0-58,x0+50,y0+54),30,fill=OUT); D.rounded_rectangle((x0-47,y0-55,x0+47,y0+51),28,fill=hexc(som)); D.rounded_rectangle((x0-39,y0-55,x0+47,y0+47),28,fill=hexc(pel)); 
    # cabelo cacheado
    for i in range(13):
        a=math.pi+i/12*math.pi; x,y=x0+50*math.cos(a),y0-24+38*math.sin(a); D.ellipse((x-15,y-15,x+15,y+15),fill=OUT)
    for i in range(13):
        a=math.pi+i/12*math.pi; x,y=x0+50*math.cos(a),y0-24+38*math.sin(a); D.ellipse((x-13,y-13,x+13,y+13),fill=hexc('3b2140')); D.arc((x-8,y-9,x+7,y+6),190,300,fill=hexc('7a4a80'),width=2)
    D.rectangle((x0-36,y0-52,x0+36,y0-32),fill=hexc('3b2140'))
    for x in range(-34,36,12): D.ellipse((x0+x-8,y0-42,x0+x+8,y0-26),fill=hexc('3b2140'))
    # olhos
    medo=modo=='ini'; fechado=dor or (modo=='fim' and (t%2.2)<.12)
    for sg in(-1,1):
        cx=x0+sg*19; cy=y0-2
        if fechado and dor: D.line([(cx-sg*-8,cy-6),(cx-sg*4,cy),(cx-sg*-8,cy+6)],fill=OUT,width=3)
        elif fechado: D.line((cx-8,cy,cx+8,cy),fill=OUT,width=3)
        else:
            r=12 if medo else 10; D.ellipse((cx-r,cy-r,cx+r,cy+r),fill=(255,255,255),outline=OUT,width=2); px=5 if medo else 0; q=3 if medo else 5; D.ellipse((cx+px-q,cy-q+1,cx+px+q,cy+q+1),fill=OUT); D.point((cx+px-1,cy-1),fill=(255,255,255))
        yy=y0-20; dl=5 if medo or dor else 0; D.line((cx-sg*9,yy-dl,cx+sg*9,yy+dl),fill=hexc('3b2140'),width=4)
    D.arc((x0-6,y0+8,x0+6,y0+18),20,160,fill=hexc(som),width=3)
    if medo:
        D.line([(x0-16+i*5,y0+31+(3 if i%2 else -3)) for i in range(8)],fill=OUT,width=3)
        q=(t*1.1)%1; x,y=x0-36,y0-20+q*34; D.ellipse((x-4,y,x+4,y+9),fill=hexc('7fe0ff'),outline=OUT); D.polygon([(x-3,y+2),(x,y-6),(x+3,y+2)],fill=hexc('7fe0ff'))
    elif dor: D.arc((x0-13,y0+24,x0+13,y0+42),200,340,fill=OUT,width=3)
    else:
        D.pieslice((x0-18,y0+12,x0+18,y0+42),0,180,fill=hexc('7a1f3a'),outline=OUT,width=2); D.rectangle((x0-13,y0+28,x0+13,y0+31),fill=(255,255,255))
        for sg in(-1,1): D.ellipse((x0+sg*33-7,y0+12,x0+sg*33+7,y0+20),fill=hexc('e07a62'))
    if modo!='ini': # curativo
        bx,by=x0+68,358; D.rounded_rectangle((bx-14,by-8,bx+14,by+8),6,fill=hexc('ffd9a0'),outline=OUT,width=2); D.rectangle((bx-5,by-5,bx+5,by+5),fill=hexc('fff2d8')); 
        D.point([(bx-2,by-1),(bx+2,by-1)],fill=OUT); D.line((bx-2,by+2,bx+2,by+2),fill=OUT)
    if modo=='ini':
        f=ease(t/max(.1,s['pele'])); nx=pc[0]+30-31*f+1.5*math.sin(t*20); y=pc[1]-6
        D.rectangle((nx,y-2,nx+34,y+1),fill=hexc('dfeeff'),outline=OUT); D.rectangle((nx+34,y-8,nx+42,y+7),fill=hexc('2f7fd0'),outline=OUT); D.rectangle((nx+42,y-15,nx+110,y+14),fill=hexc('cfeaf2'),outline=OUT,width=2); D.rectangle((nx+45,y-10,nx+90,y+10),fill=hexc('38e0d0')); D.line((nx+45,y-9,nx+88,y-9),fill=(255,255,255),width=2)
        for i in range(5): D.line((nx+50+i*9,y+4,nx+50+i*9,y+10),fill=OUT)
    if modo=='fim':
        tb=t-s['fim']; f=ease(tb/.5); blob(D,218,440-150*f+3*math.sin(t*5),24,t,'ok',(0,0))
    return I
def ingua(t):
    tb=t-st('ingua'); Y,X=np.mgrid[0:H,0:W].astype(float)
    im=dith(.5+.3*np.sin(X/21+Y/33)*np.sin(Y/19-X/50),['2b0f3a','3a1749','4a2058','5a2a68'])
    e=((X-135)/112)**2+((Y-290)/118)**2+.10*np.sin(np.arctan2(Y-290,X-135)*3)
    m=e<1.12; im[m]=OUT; m=e<1.05; im[m]=dith(1.0-.75*e+.1*np.sin(X/4)*np.sin(Y/4),['7a4fa0','9a6cc0','bb90d8','d8b6ea'])[m]
    I=Image.fromarray(im); D=ImageDraw.Draw(I)
    D.line([(0,300),(28,292),(34,290)],fill=OUT,width=22); D.line([(-2,300),(28,292),(38,290)],fill=hexc('9a6cc0'),width=17)
    D.line([(236,290),(270,282)],fill=OUT,width=22); D.line([(232,290),(272,282)],fill=hexc('9a6cc0'),width=17)
    C=[(135,215),(78,262),(192,262),(82,335),(188,335),(135,372)]
    for i,(x,y) in enumerate(C):
        D.ellipse((x-25,y-23,x+25,y+23),fill=hexc('5d3a8c'),outline=OUT,width=2); at=tb>1.1+i*.12
        for j in range(9):
            a=j*2.4+t*(.8 if at else .2); q=4+15*math.sqrt(j/9); u,v=x+q*math.cos(a),y+q*math.sin(a); D.ellipse((u-5,v-5,u+5,v+5),fill=hexc('ffe08a' if at else 'c8a6e8'),outline=OUT); D.point((u,v),fill=OUT)
    if tb>1.7:
        for i in range(70):
            t1=1.7+i*.033; q=(tb-t1)*62
            if q>0:
                a=i*2.399; x,y=C[i%6]; x+=q*math.cos(a); y+=q*math.sin(a); anti(D,x,y,a+t*2,5)
    f=ease(tb/1.2); x,y=-25+160*f,300-8*f+3*math.sin(t*7)
    D.line((x+20,y+8,x+20,y-34),fill=OUT,width=3); D.rectangle((x+20,y-36,x+44,y-16),fill=hexc('fff2d8'),outline=OUT); virus(D,x+32,y-26,4,0); blob(D,x,y,20,t,'ok',(1,0))
    if tb>.9: chip(D,135,425,'ÍNGUA')
    return I
def guarda(t):
    tb=t-st('guarda'); Y,X=np.mgrid[0:H,0:W].astype(float); wv=5*np.sin(X/28+t*1.5)
    im=dith(.35+.25*np.sin((Y+wv)/26)+.12*np.sin(X/40-t*3),['4d0f2c','6b1735','86203f','a02b49']); 
    top=175+wv; bot=405-wv
    m=(Y<top)|(Y>bot); g=np.where(Y<top,top-Y,Y-bot); c=dith(.85-g/70+.15*np.sin(X/9+np.floor(g/14)*2)*(1),['3a1038','6a2050','98365f','c9587a','ea8f93']); im[m]=c[m]; im[abs(Y-top)<2]=OUT; im[abs(Y-bot)<2]=OUT
    I=Image.fromarray(im); D=ImageDraw.Draw(I); r=np.random.RandomState(3)
    for i in range(20): v=r.uniform(38,62); hemacia(D,(r.uniform(0,310)+t*v)%310-20,r.uniform(195,388),7)
    vx,vy=np.interp(tb,[.6,2.1,9],[300,196,186]),np.interp(tb,[0,2.1,9],[250,292,294]); pr=tb>1.9
    for i in range(12):
        a=i/12*math.tau; hx,hy=70+34*math.cos(a+t*.7),300+44*math.sin(a+t*.7); f=ease((tb-1.7-i*.05)/.5); ex,ey=vx+23*math.cos(a),vy+23*math.sin(a); x,y=hx+(ex-hx)*f,hy+(ey-hy)*f; aa=(1-f)*(t*2+i)+f*(a-math.pi/2) if f<1 else a-math.pi/2; anti(D,x,y,aa,6)
    virus(D,vx+(2*math.sin(t*50) if pr else 0),vy,13,t if not pr else 0)
    blob(D,70,300+3*math.sin(t*4),32,t,'bravo' if tb>.8 else 'ok',(2,0))
    if tb>2.2:
        x,y=vx+18,vy-40; D.rounded_rectangle((x-14,y-10,x+16,y+9),4,fill=(255,255,255),outline=OUT); txt(D,x+1,y-4,'EITA',8,'1d1030',anc='m',ol=0) if False else D.text((x-3,y-7),'!',font=F(16),fill=hexc('e0384c'))
    chip(D,70,358,'MEMÓRIA'); return I
# ---------- texto
_f={}
def F(s):
    if s not in _f: _f[s]=ImageFont.truetype('ps.ttf',s)
    return _f[s]
import unicodedata
def cru(D,x,y,s,size,cor):
    u=size//8; b=''.join(c for c in unicodedata.normalize('NFD',s) if not unicodedata.combining(c))
    D.text((x,y),b,font=F(size),fill=cor); R=lambda a,b,w: D.rectangle((X0+a*u,y+b*u,X0+(a+w)*u-1,y+(b+1)*u-1),fill=cor)
    for i,c in enumerate(s):
        X0=x+i*size
        for m in unicodedata.normalize('NFD',c)[1:]:
            if m=='\u0301': R(4,-3,2);R(3,-2,2)
            if m=='\u0300': R(2,-3,2);R(3,-2,2)
            if m=='\u0302': R(3,-3,2);R(2,-2,1);R(5,-2,1)
            if m=='\u0303': R(2,-3,2);R(5,-3,1);R(1,-2,1);R(4,-2,2)
            if m=='\u0327': R(3,7,2);R(2,8,2)
def txt(D,x,y,s,size,cor,anc='m',ol=2):
    D.fontmode='1'; w=D.textlength(s,font=F(size)); x=x-w/2 if anc=='m' else x; x=int(x);y=int(y)
    cor=(255,255,255) if cor=='fff' else hexc(cor)
    if ol: 
        for a in range(-ol,ol+1):
            for b in range(-ol,ol+2): cru(D,x+a,y+b,s,size,OUT)
    cru(D,x,y,s,size,cor)
def chip(D,x,y,s):
    D.fontmode='1'; w=D.textlength(s,font=F(8)); D.rectangle((x-w/2-5,y-8,x+w/2+4,y+7),fill=OUT,outline=(255,255,255)); cru(D,int(x-w/2),y-3,s,8,(255,255,255))
COR={'y':'ffd75e','r':'ff6b6b','c':'6ff0ff','g':'8df08a'}
def legenda(D,t):
    i=max(k for k in range(len(T0)) if t>=T0[k]-.12)
    ws=[]
    for w in FALAS[i][2].split():
        m=re.match(r'(.*?)/([yrcg])(.*)',w); ws.append((m[1]+m[3],COR[m[2]]) if m else (w,'fff'))
    L=np.array([len(w)+1.5 for w,_ in ws]); tm=T0[i]+np.r_[0,np.cumsum(L)[:-1]]/L.sum()*DUR[i]
    pg=[];ln=[[]]
    for k,(w,c) in enumerate(ws):   # paginas de ate 2 linhas de 15
        if sum(len(ws[q][0])+1 for q in ln[-1])+len(w)>15:
            if len(ln)==2: pg.append(ln); ln=[[]]
            else: ln.append([])
        ln[-1].append(k)
        if w[-1] in '.,!' and k<len(ws)-1: pg.append(ln); ln=[[]]
    if ln!=[[]]: pg.append(ln)
    cur=pg[0]
    for p in pg:
        if t>=tm[p[0][0]]-.05: cur=p
    y=84
    for l in cur:
        full=' '.join(ws[k][0].upper().rstrip('.,') for k in l); x=135-len(full)*8
        for k in l:
            w=ws[k][0].upper().rstrip('.,')
            if t>=tm[k]-.05 or (i==0 and k<5): txt(D,x,y-(3 if t<tm[k]+.05 else 0),w,16,ws[k][1],anc='l')
            x+=16*(len(w)+1)
        y+=27
    s=FALAS[i][1]; w=len(s)*8+14; D.rectangle((135-w/2,54,135+w/2,70),fill=hexc('ffc93c'),outline=OUT,width=2); D.text((int(135-len(s)*4),59),s,font=F(8),fill=OUT)
TR=['pele','dor','ingua','guarda','fim']
def quadro(n):
    t=n/FPS
    if t<st('pele'): I=rosto(t,'ini')
    elif t<st('dor'): I=tissue(t)
    elif t<st('ingua'): I=rosto(t,'dor')
    elif t<st('guarda'): I=ingua(t)
    elif t<st('fim'): I=guarda(t)
    else: I=rosto(t,'fim')
    for k in TR:  # transicao em mosaico
        d=abs(t-st(k))
        if d<.13: q=[12,8,5,3][min(3,int(d/.033))]; I=I.resize((W//q,H//q),0).resize((W,H),0)
    D=ImageDraw.Draw(I); D.fontmode='1'; legenda(D,t); return I
if __name__=='__main__':
    if sys.argv[1]=='sheet':
        ts=[float(x) for x in sys.argv[2:]]; S=Image.new('RGB',(W*len(ts[:6]),H*((len(ts)+5)//6)))
        for i,t in enumerate(ts): S.paste(quadro(int(t*FPS)),(W*(i%6),H*(i//6)))
        S.save('s.png'); print(TOT,[round(x,1) for x in T0])
    else:
        a,n=int(sys.argv[1]),int(sys.argv[2]); N=int(TOT*FPS); lo,hi=N*a//n,N*(a+1)//n
        p=subprocess.Popen(f'ffmpeg -v error -y -f rawvideo -pix_fmt rgb24 -s {W}x{H} -r {FPS} -i - -vf scale=1080:1920:flags=neighbor -c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p -threads 1 p{a}.mp4',shell=True,stdin=subprocess.PIPE)
        for k in range(lo,hi): p.stdin.write(quadro(k).tobytes())
        p.stdin.close(); p.wait()
