import skia, numpy as np, json, math, sys, subprocess
from falas import F,GAP
FIM=sys.argv[1] if len(sys.argv)>1 else 'A'
W,H,FPS=1080,1920,30; OUT='#1b1026'
D=json.load(open('dur.json')); Z=np.load('voz.npz')
L=[f for f in F if f[0] not in ('fA','fB') or f[0]=='f'+FIM]; T={};t=.1
for i,*_ in L: T[i]=t; t+=D[i]+GAP[i]
TOT=t; ids=[l[0] for l in L]; END={i:T[i]+D[i] for i in ids}
ENV={i:np.sqrt(np.convolve(Z[i]**2,np.ones(2000)/2000,'same')) for i in ids}
def boca(q,t):
    for i,w,*_ in L:
        if w==q and T[i]<=t<END[i]: return min(1,ENV[i][min(len(ENV[i])-1,int((t-T[i])*48000))]*3.6)
    return 0
def ease(x): x=min(1,max(0,x)); return x*x*(3-2*x)
def pop(x):
    x=min(1,max(0,x)); return 1+2.7*(x-1)**3+1.7*(x-1)**2
def col(h,a=1): h=h.lstrip('#'); return skia.Color(int(h[:2],16),int(h[2:4],16),int(h[4:6],16),int(255*a))
class C:
    def __init__(s,c): s.c=c
    def _d(s,f,fill,lw,out):
        if fill: f(skia.Paint(AntiAlias=True,Color=col(*fill) if isinstance(fill,tuple) else col(fill)))
        if lw: f(skia.Paint(AntiAlias=True,Color=col(out),Style=skia.Paint.kStroke_Style,StrokeWidth=lw,StrokeJoin=skia.Paint.kRound_Join,StrokeCap=skia.Paint.kRound_Cap))
    def el(s,x,y,rx,ry=None,fill=None,lw=0,out=OUT): ry=ry or rx; s._d(lambda p:s.c.drawOval(skia.Rect.MakeLTRB(x-rx,y-ry,x+rx,y+ry),p),fill,lw,out)
    def rr(s,x,y,w,h,r,fill=None,lw=0,out=OUT): s._d(lambda p:s.c.drawRoundRect(skia.Rect.MakeXYWH(x,y,w,h),r,r,p),fill,lw,out)
    def path(s,d,fill=None,lw=0,out=OUT): p0=skia.Path(); 
    def sv(s,d,fill=None,lw=0,out=OUT):
        p0=skia.Path(); tk=d.replace(',',' ').split(); i=0; n=lambda k:[float(v) for v in tk[i+1:i+1+k]]
        while i<len(tk):
            o=tk[i]
            if o=='M': p0.moveTo(*n(2)); i+=3
            elif o=='L': p0.lineTo(*n(2)); i+=3
            elif o=='Q': p0.quadTo(*n(4)); i+=5
            elif o=='C': p0.cubicTo(*n(6)); i+=7
            else: p0.close(); i+=1
        s._d(lambda p:s.c.drawPath(p0,p),fill,lw,out)
    def ln(s,pts,w,cor): s.sv('M '+' L '.join(f'{a} {b}' for a,b in pts),None,w,cor)
    def at(s,x,y,k=1,rot=0,ky=None): s.c.save(); s.c.translate(x,y); s.c.rotate(rot); s.c.scale(k,ky or k)
    def pop(s): s.c.restore()
TF=skia.Typeface.MakeFromFile('f.ttf')
def larg(s,z): return skia.Font(TF,z).measureText(s)
def tx(g,s,x,y,z,cor='#ffffff',lw=16,anc='m',out=OUT):
    f=skia.Font(TF,z); w=f.measureText(s); x=x-w/2 if anc=='m' else x; b=skia.TextBlob(s,f)
    if lw:
        for dy in (z*.07,0): g.c.drawTextBlob(b,x,y+dy,skia.Paint(AntiAlias=True,Color=col(out),Style=skia.Paint.kStroke_Style,StrokeWidth=lw,StrokeJoin=skia.Paint.kRound_Join))
    g.c.drawTextBlob(b,x,y,skia.Paint(AntiAlias=True,Color=col(cor)))
def hue(t,o=0):
    import colorsys; r=colorsys.hsv_to_rgb((t*.35+o)%1,.65,1); return '#%02x%02x%02x'%tuple(int(v*255) for v in r)
# ---------------- personagens (cabeca em 0,0)
def olhos(g,t,sep,y,r,olha=(0,0),pisca=0,meia=0,pele='#fff'):
    b=((t+pisca)%2.7)<.1
    for s in(-1,1):
        x=s*sep
        if b: g.ln([(x-r*.8,y),(x+r*.8,y)],9,OUT); continue
        g.el(x,y,r,r*1.08,'#ffffff',8); g.el(x+olha[0]*r*.42,y+olha[1]*r*.42,r*.40,r*.44,OUT); g.el(x+olha[0]*r*.42-r*.13,y+olha[1]*r*.42-r*.16,r*.12,None,'#ffffff')
        if meia:
            g.c.save(); g.c.clipRect(skia.Rect.MakeLTRB(x-r-6,y-r*1.2,x+r+6,y-r*1.08+2*r*meia)); g.el(x,y,r,r*1.08,pele,8); g.c.restore(); yy=y-r*1.08+2*r*meia; h=math.sqrt(max(0,1-((yy-y)/(r*1.08))**2))*r; g.ln([(x-h,yy),(x+h,yy)],8,OUT)
def bocaf(g,m,x,y,w,humor='ok'):
    if m>.12:
        h=14+58*m; g.sv(f'M {x-w} {y} Q {x} {y-10} {x+w} {y} Q {x+w*.8} {y+h*1.3} {x} {y+h*1.35} Q {x-w*.8} {y+h*1.3} {x-w} {y} Z','#6d1535',8)
        g.c.save(); g.c.clipRect(skia.Rect.MakeLTRB(x-w,y-6,x+w,y+h*1.2)); g.el(x,y+h*1.35,w*.55,h*.5,'#ff7a8a'); g.rr(x-w*.66,y-8,w*1.32,18,6,'#ffffff'); g.c.restore()
    elif humor=='ok': g.sv(f'M {x-w*.8} {y} Q {x} {y+34} {x+w*.8} {y}',None,9)
    elif humor=='triste': g.sv(f'M {x-w*.7} {y+22} Q {x} {y-14} {x+w*.7} {y+22}',None,9)
    else: g.ln([(x-w*.6,y+8),(x+w*.6,y+4)],9,OUT)
def fone(g,a,b,rx,topo,y=10,rgb=None,luz='#ffffff',mic=True,orelhas=False):
    g.sv(f'M {-rx} {y} C {-rx-10} {topo} {rx+10} {topo} {rx} {y}',None,50,OUT); g.sv(f'M {-rx} {y} C {-rx-10} {topo} {rx+10} {topo} {rx} {y}',None,32,a); 
    if rgb: g.sv(f'M {-rx} {y-20} C {-rx-6} {topo+14} {rx+6} {topo+14} {rx} {y-20}',None,8,rgb)
    for s in(-1,1):
        g.rr(s*rx-38,y-62,76,136,34,b,9); g.rr(s*rx-22,y-42,44,96,20,a,0)
        if rgb: g.el(s*rx,y+6,15,None,None,8,rgb)
        if orelhas: g.sv(f'M {s*rx*.86} {topo*.62} L {s*rx*.80} {topo*.62-92} L {s*rx*.36} {topo*.82} Z',b,9)
    if mic: g.sv(f'M {-rx} {y+60} Q {-rx+8} {y+150} {-rx*.45} {y+142}',None,20,OUT); g.sv(f'M {-rx} {y+60} Q {-rx+8} {y+150} {-rx*.45} {y+142}',None,9,a); g.el(-rx*.42,y+141,24,18,rgb or OUT,8)
def teo(g,t,m,hum='neutro',olha=(0,0),pel='#e9b48a'):
    g.sv('M -330 640 Q -330 330 -110 290 L 110 290 Q 330 330 330 640 Z','#7fc241',10); g.sv('M -120 288 Q 0 400 120 288 L 120 330 Q 0 460 -120 330 Z','#5c9a2a',9)
    for s in(-1,1): g.ln([(s*52,372),(s*58,480)],10,'#f7f3e6')
    g.rr(-58,190,116,150,30,'#cf9468',9)
    g.sv('M -165 -120 Q -180 130 -110 215 Q 0 285 110 215 Q 180 130 165 -120 Z',pel,10)
    for x,y in((-104,86),(-84,104),(-112,112),(104,86),(84,104),(112,112)): g.el(x,y,6,None,'#c57f58')
    olhos(g,t,68,8,52,olha,0,.42 if hum=='vint' else 0,pel)
    for s in(-1,1): g.ln([(s*110,-76+(16 if hum=='medo' else 0)),(s*36,-76-(16 if hum=='medo' else 0))],16,'#2a1a1a')
    g.sv('M -6 40 Q 26 78 -10 82',None,8,'#a96a45'); bocaf(g,m,0,138,54,'triste' if hum in('medo','triste') else 'ok' if hum=='vint' else 'n')
    # cabelo tigela
    g.sv('M -188 -10 Q -215 -245 0 -262 Q 215 -245 188 -10 Q 172 -60 158 -92 Q 60 -128 0 -100 Q -80 -132 -158 -92 Q -172 -60 -188 -10 Z','#3a2430',10); g.sv('M -120 -196 Q -40 -236 40 -226',None,14,'#6a4658')
    # fone velho: arco torto, fita
    g.sv('M -186 20 C -200 -330 190 -350 196 -30',None,38,OUT); g.sv('M -186 20 C -200 -330 190 -350 196 -30',None,22,'#cbbf9d')
    g.rr(-222,-34,66,120,26,'#a89a74',9); g.rr(-208,-14,38,80,16,'#e6dcbb')
    sw=8*math.sin(t*5); g.ln([(196,-30),(214+sw,60)],6,'#d8433b'); g.at(216+sw,104,1,18+sw); g.rr(-32,-50,64,108,24,'#a89a74',9); g.rr(-18,-32,36,72,14,'#e6dcbb'); g.pop()
    for x,y,r in((-40,-272,-10),(118,-222,38)): g.at(x,y,1,r); g.rr(-40,-30,80,60,4,'#dfe7ee',7); g.ln([(-22,-22),(-22,22)],4,'#aab8c4'); g.ln([(20,-22),(20,22)],4,'#aab8c4'); g.pop()
def bia(g,t,m,hum='ok',olha=(0,0),pel='#7d4a31'):
    for s in(-1,1): g.el(s*186,-196,112,104,'#22131f',10); g.sv(f'M {s*186-50} -236 Q {s*186} -276 {s*186+46} -238',None,12,'#5b3550')
    g.sv('M -320 640 Q -330 350 -110 296 L 110 296 Q 330 350 320 640 Z','#ff5d8f',10); g.sv('M -70 296 L 0 470 L 70 296 Z','#fff1c9',9); g.ln([(0,470),(0,640)],10,OUT); g.ln([(-230,440),(-60,520)],22,'#ffd23f'); g.ln([(230,440),(60,520)],22,'#ffd23f')
    g.rr(-54,190,108,150,30,'#653822',9)
    g.sv('M -178 -60 Q -190 120 -96 205 Q 0 262 96 205 Q 190 120 178 -60 Q 160 -232 0 -232 Q -160 -232 -178 -60 Z',pel,10)
    g.sv('M -184 -30 Q -190 -250 0 -254 Q 190 -250 184 -30 Q 150 -150 0 -168 Q -150 -150 -184 -30 Z','#22131f',9); g.ln([(0,-250),(0,-172)],6,'#5b3550')
    olhos(g,t,80,6,50,olha,1.1)
    for s in(-1,1): g.el(s*80,6,72,68,None,13,'#ffd23f'); g.ln([(s*122,-88-(8 if hum=='brava' else -4)),(s*42,-88+(18 if hum=='brava' else -8))],15,'#22131f')
    g.ln([(-10,0),(10,0)],13,'#ffd23f'); g.sv('M -16 70 Q 0 86 16 70',None,8,'#4c2413'); bocaf(g,m,0,122,56,'ok' if hum=='ok' else 'n')
    fone(g,'#f4f0ff','#8f6bff',196,-346,20,orelhas=True)
def vo(g,t,m,hum='ok',olha=(0,0),pel='#c98d63',semfone=False):
    g.sv('M -340 640 Q -340 350 -110 300 L 110 300 Q 340 350 340 640 Z','#2b8f8a',10)
    for i in range(-6,7):
        x=i*52; y=360+abs(i)*20; g.el(x,y,30,None,'#f6e3c0',7); g.el(x,y,10,None,'#e8785a')
    g.el(0,-262,96,84,'#e9e6ef',10); g.sv('M -50 -270 Q 0 -320 50 -276',None,9,'#b7b1c6')
    g.rr(-54,190,108,150,30,'#a86f49',9)
    g.sv('M -190 -40 Q -205 130 -110 205 Q 0 256 110 205 Q 205 130 190 -40 Q 170 -220 0 -220 Q -170 -220 -190 -40 Z',pel,10)
    g.sv('M -196 -6 Q -215 -238 0 -246 Q 215 -238 196 -6 Q 168 -128 60 -168 Q 0 -120 -60 -168 Q -168 -128 -196 -6 Z','#e9e6ef',10); g.sv('M -140 -130 Q -90 -200 -20 -212',None,9,'#b7b1c6'); g.sv('M 140 -130 Q 90 -200 20 -212',None,9,'#b7b1c6')
    olhos(g,t,78,4,46,olha,.6,.30 if hum=='craque' else 0,pel)
    for s in(-1,1):
        g.sv(f'M {s*20} -22 Q {s*26} -52 {s*84} -52 L {s*170} -78 Q {s*158} 58 {s*82} 62 Q {s*22} 58 {s*20} -22 Z',None,13,'#d8335f'); g.sv(f'M {s*128} 92 Q {s*146} 122 {s*128} 150',None,7,'#94603d'); g.el(s*112,100,30,20,('#e8785a',.55))
        g.ln([(s*120,-92-(4 if hum=='ok' else -10)),(s*44,-84+(16 if hum=='craque' else -8))],12,'#cfc9da')
    g.ln([(-20,-14),(20,-14)],13,'#d8335f'); g.sv('M -20 72 Q 0 92 20 72',None,8,'#94603d'); bocaf(g,m,0,126,54)
    if not semfone: fone(g,'#2a2140','#4a3a78',208,-366,16,rgb=hue(t))
# ---------------- jogo (vista 1080x820)
def boneco(g,x,y,cor,t,k=1,vira=1,tipo='',passo=0):
    b=6*abs(math.sin(t*9)) if passo else 0
    g.el(x,y+4,60*k,14*k,('#000000',.25)); g.at(x,y-b*k,k*vira,0,k)
    for s in(-1,1): g.rr(s*24-16,-34+(8*s*math.sin(t*9) if passo else 0),32,36,10,OUT)
    g.rr(-52,-150,104,126,44,cor,9)
    if tipo=='ini': g.rr(-52,-126,104,42,10,OUT); g.el(12,-105,10,12,'#ffffff'); g.el(36,-105,10,12,'#ffffff'); g.ln([(-50,-108),(-84,-92),(-96,-104)],12,cor)
    else: g.el(14,-108,13,16,'#ffffff',5); g.el(40,-108,11,15,'#ffffff',5); g.el(18,-106,6,None,OUT); g.el(44,-106,6,None,OUT)
    if tipo=='teo': g.sv('M -54 -118 Q -50 -176 0 -174 Q 52 -176 56 -124 Q 0 -146 -54 -118 Z','#3a2430',7)
    if tipo=='bia':
        for s in(-1,1): g.el(s*46,-164,28,None,'#22131f',7)
    if tipo=='vo': g.el(0,-176,30,26,'#e9e6ef',7); g.sv('M -54 -112 Q -50 -170 0 -166 Q 52 -170 56 -118 Q 0 -140 -54 -112 Z','#e9e6ef',7)
    g.pop()
def martelo(g,x,y,rot,k=1): g.at(x,y,k,rot); g.rr(-9,-120,18,130,8,'#f6e3c0',7); g.rr(-62,-178,124,74,22,'#ff5d8f',9); g.rr(-62,-160,20,40,6,'#ffd23f'); g.rr(42,-160,20,40,6,'#ffd23f'); g.pop()
def tag(g,x,y,s,cor,k=1,rot=-3,z=54,ct='#ffffff'):
    g.at(x,y,k,rot); w=larg(s,z)+50; g.rr(-w/2,-z*.78,w,z*1.36,18,cor,9); tx(g,s,0,z*.24,z,ct,0); g.pop()
def mapa(g,t):
    g.c.save(); g.c.clipRect(skia.Rect.MakeXYWH(0,0,W,850)); g.rr(0,0,W,850,0,'#5a48b0'); g.el(860,250,120,None,'#ffd98a')
    for x,h in((40,300),(210,420),(400,340),(610,460),(800,360),(960,430)): g.rr(x-60,700-h,170,h,10,'#4a3a98'); [g.rr(x-36+j*52,700-h+34+i*70,28,34,4,'#7d6bd8') for i in range(4) for j in range(3) if (i+j+x)%3]
    g.rr(0,690,W,170,0,'#8fd18a'); g.rr(0,690,W,16,0,'#5fa865'); 
    for i in range(9): g.el(60+i*130,770+(i%3)*22,26,8,'#7cc078')
    for i in range(4): g.rr(0,690-(4-i)*62,(i+1)*78,62,4,'#c9b7ff',8)     # escada
    g.pop()
def caixa(g,x): g.rr(x-85,560,170,170,8,'#e0a35a',10); g.ln([(x-70,575),(x+70,715)],14,'#b87838'); g.ln([(x+70,575),(x-70,715)],14,'#b87838'); g.rr(x-85,560,170,170,8,None,10)
def estrela(g,x,y,q):
    for a in range(9): r0,r1=50+150*q,90+190*q; g.ln([(x+r0*math.cos(a*.7),y+r0*math.sin(a*.7)),(x+r1*math.cos(a*.7),y+r1*math.sin(a*.7))],16*(1-q)+2,'#ffd23f')
BONK=END['a4']+.38; GOLPE=[END['g1']+.12,END['g2']+.12,END['g3']+.12]
def jogo1(g,t):
    mapa(g,t); caixa(g,960)
    boneco(g,270+30*math.sin(t*1.2),760,'#ff5d8f',t,1,1,'bia',1)
    ex=np.interp(t,[0,T['a2'],T['a4'],BONK-.35,BONK],[930,850,780,742,735]); q=t-BONK
    if q<0: boneco(g,560,760,'#7fc241',t,1.15,-1,'teo'); 
    else: g.at(560,760,1); g.c.scale(1.5,max(.22,1-q*8)); boneco(g,0,0,'#7fc241',0,1.15,-1,'teo'); g.pop()
    boneco(g,ex,760,'#e0483e',t,1.15,-1,'ini',t<BONK-.4)
    rot=np.interp(t,[0,BONK-.35,BONK-.12,BONK,BONK+.5],[15,20,48,-72,-60]); martelo(g,ex-52,680,rot,1.1)
    if t<BONK and (t*3)%1<.65: tx(g,'!',ex,555,110,'#ffd23f',18)
    if 0<q<.35: estrela(g,560,690,q/.35)
def jogo2(g,t):
    mapa(g,t); al=[(118,508),(252,630),(865,762)]; gt=GOLPE
    alv=0 if t<gt[0]+.2 else 2
    vx=np.interp(t,[T['g1'],gt[0]-.1,gt[0]+.25,gt[1]-.1,9e9],[620,370,370,745,745]); vira=-1 if t<gt[0]+.25 else 1
    if t>gt[1]+.3: vira=1
    quando=[gt[0],gt[0]+.18,gt[1]]
    for n,(x,y) in enumerate(al):
        q=t-quando[n]
        if q<0: boneco(g,x,y+(0 if n<2 else 0),'#e0483e',t+n,.9,1 if n<2 else -1,'ini')
        elif q<.8: g.at(x+(-1 if n<2 else 1)*q*300,y-600*q+700*q*q,1,q*700); boneco(g,0,60,'#e0483e',0,.9,1,'ini'); g.pop()
        if 0<q<.3: estrela(g,x,y-70,q/.3)
    caixa(g,960); boneco(g,vx,762,'#2b8f8a',t,1.2,vira,'vo',(T['g1']<t<gt[0]-.1) or gt[0]+.25<t<gt[1]-.1)
    r=min((abs(t-q) for q in quando)); martelo(g,vx+vira*62,680,vira*(80 if r<.1 else 15),1.1)
    n=sum(t>q for q in quando)
    if n: 
        u=min(1,(t-quando[n-1])/.2); tag(g,800,250,f'ELIMINOU +{n}','#ff5d8f',pop(u),-4,64)
    if t>gt[2]-.1:
        u=pop((t-gt[2]+.1)/.3); tag(g,540,430,'VITÓRIA!','#ffd23f',u,-4,150,OUT); rr=np.random.RandomState(2)
        for i in range(60): x=rr.uniform(0,W); y=(rr.uniform(-800,0)+(t-gt[2]+.1)*900); g.at(x+30*math.sin(t*5+i),y,1,t*300+i*40); g.rr(-10,-16,20,32,4,['#ff5d8f','#ffd23f','#7fe0d6','#ffffff'][i%4]); g.pop()
def sala(g,cor1,cor2,t):
    g.rr(0,850,W,1070,0,cor1)
    for i in range(7):
        for j in range(8): g.el(60+i*170+(j%2)*85,900+j*140,20,None,cor2)
    g.rr(0,838,W,20,0,OUT); g.rr(0,1690,W,240,0,'#2a1c3c'); g.rr(0,1682,W,12,0,OUT)
FALA={'bia':(bia,'#5b3fa8','#6a4cba','BIA','#ff5d8f'),'teo':(teo,'#276b6b','#307b7a','TÉO','#5c9a2a'),'vo':(vo,'#c4503f','#d05f4c','VÓ CIDA','#2b8f8a')}
def quem(t):
    c=ids[0]
    for i in ids:
        if t>=T[i]-.08: c=i
    return c
def falante(g,t,i):
    q=dict((a,b) for a,b,*_ in L)[i]; fn,c1,c2,nome,cn=FALA[q]; t0=T[i]-.08
    ant=ids.index(i)-1; novo=ant<0 or L[ant][1]!=q
    k=pop((t-t0)/.22) if novo and i!='a1' else 1; sala(g,c1,c2,t); m=boca(q,t)
    hum={'a1':'brava','a3':'brava','b1':'brava','h1':'ok','a4':'neutro','b2':'vint','h2':'triste','g1':'craque','g2':'craque','g3':'craque'}.get(i,'neutro' if q=='teo' else 'ok')
    ol={'a1':(0,-.9),'a2':(.8*math.sin(t*7),0),'a3':(0,-.9),'a4':(-.3,-.8),'b1':(.6,0),'b2':(-.8,0),'g1':(-.5,-.9),'g2':(.7,-.9),'g3':(0,0),'h1':(0,-.8),'h2':(.8,.3),'c1':(-.7,.1)}.get(i,(0,0))
    if i=='a4' and t>BONK-.1: hum='medo'; ol=(0,-.9)
    y=1370+7*math.sin(t*4)-14*m; g.at(540,y+(1-k)*300,1.02,1.4*math.sin(t*3)+(2*m)); fn(g,t,m,hum,ol); g.pop()
    tag(g,170,1640,nome,cn,1,-3,46)
def legenda(g,t,i,y=880):
    s=dict((a,d) for a,_,_,d in L)[i]; ws=[];on=False
    for w in s.split(' '):
        a=w.startswith('*'); w2=w.strip('*'); 
        if a: on=True
        ws.append((w2,on)); 
        if w.endswith('*'): on=False
    z=84; ls=[[]]; 
    for w in ws:
        if ls[-1] and larg(' '.join(x[0] for x in ls[-1]+[w]),z)>860: ls.append([])
        ls[-1].append(w)
    n=sum(len(w[0])+2 for w in ws); acc=0; y0=y-(len(ls)-1)*46
    for li,l in enumerate(ls):
        x=540-larg(' '.join(w[0] for w in l),z)/2
        for w,o in l:
            ta=T[i]+acc/n*D[i]*.92; acc+=len(w)+2
            if t>=ta-.05 or i=='a1': tx(g,w,x,y0+li*96-(10*(1-min(1,(t-ta+.05)/.1)) if i!='a1' else 0),z,'#ffd23f' if o else '#ffffff',22,'l')
            x+=larg(w+' ',z)
def produto(g,t):
    t0=T['p1']-.08; g.rr(0,0,W,H,0,'#2d1f5e'); 
    for r in range(9,0,-1): g.el(540,900,r*130+40*math.sin(t*2),None,'#372873' if r%2 else '#2d1f5e')
    k=pop((t-t0)/.35); g.at(540,930+14*math.sin(t*3),1.75*k,5*math.sin(t*1.8)); fone(g,'#2a2140','#4a3a78',208,-366,16,rgb=hue(t))
    for s in(-1,1): g.rr(s*170-24,-40,48,116,22,'#6f5ab0',8)
    g.pop()
    tx(g,'FONE GAMER',540,330,140,'#ffd23f',28)
    if T['p1']+.5<t:
        for s in(-1,1):
            for j in range(3): q=(t*1.5+j/3)%1; r=90+150*q; x=540+s*365; g.c.drawArc(skia.Rect.MakeLTRB(x-r,960-r,x+r,960+r),-40 if s>0 else 140,80,False,skia.Paint(AntiAlias=True,Color=col(hue(t),1-q),Style=skia.Paint.kStroke_Style,StrokeWidth=14))
        tag(g,540,640,'SOM DOS 2 LADOS','#2b8f8a',pop((t-T['p1']-.5)/.25),-3,60)
    if t>T['p2']: tag(g,650,1225,'MICROFONE','#ff5d8f',pop((t-T['p2'])/.25),3,60)
    if t>T['p3']: tag(g,540,1070,'COBRE A ORELHA','#e8785a',pop((t-T['p3'])/.25),-2,60)
    tx(g,'imagem ilustrativa',540,1395,34,'#c9b7ff',0)
def quadro(n):
    t=n/FPS; sf=quadro.s; g=C(sf.getCanvas()); g.c.save(); i=quem(t); f=i[0]
    q=t-BONK
    if 0<q<.3: g.c.translate(16*math.sin(q*90)*(1-q/.3),12*math.cos(q*80)*(1-q/.3))
    for z in GOLPE[:2]:
        if 0<t-z<.2: g.c.translate(10*math.sin(t*100),8*math.cos(t*90))
    if f=='p': produto(g,t); legenda(g,t,i,1585)
    else:
        if f in 'abc': jogo1(g,min(t,BONK+.6) if t>BONK+.6 else t)
        else: jogo2(g,t)
        if f=='b' or f=='c': g.rr(0,0,W,850,0,('#1b1026',.6)); tag(g,540,430,'ELIMINADO','#e0483e',1,-5,130)
        if f=='c':  # a vo invade a tela do teo
            sala(g,*FALA['teo'][1:3],t); u=ease((t-T['c1']+.1)/.5); g.at(540-520*u,1370,1.02,-10*u); teo(g,t,0,'medo',(.9,0)); g.pop(); g.at(1250-640*u,1370+7*math.sin(t*4)-14*boca('vo',t),1.02,2*math.sin(t*3)); vo(g,t,boca('vo',t),'ok',(-.7,0)); g.pop(); tag(g,850,1640,'VÓ CIDA','#2b8f8a',pop((t-T['c1']-.3)/.3),-3,46)
        else: falante(g,t,i)
        if 0<=q<.95 and f=='a': 
            if q<.08: g.rr(0,0,W,H,0,('#ffffff',.85))
            tag(g,540,430,'ELIMINADO','#e0483e',pop(q/.2),-5,130); g.pop() if False else None
        if not(f=='a' and q>-.05) and t<END[i]+.45: legenda(g,t,i)
        if i=='fB' and t>T['fB']+.4: 
            g.at(540,650,pop((t-T['fB']-.4)/.3)*(1+.03*math.sin(t*9))); g.rr(-330,-62,660,124,30,'#ff7a1a',11); tx(g,'CARRINHO LARANJA',0,24,68,'#ffffff',0); g.pop()
        if i=='fA' and t>T['fA']+.9:
            g.at(540,650,pop((t-T['fA']-.9)/.3)*(1+.03*math.sin(t*9))); g.rr(-250,-58,500,116,30,'#ffffff',11); tx(g,'EU  ou  MINHA VÓ',0,20,56,'#d8335f',0); g.pop()
    g.c.restore(); r='PUBLICIDADE · CONTEÚDO FEITO COM IA' if FIM=='B' else 'CONTEÚDO FEITO COM IA'
    w=larg(r,30); g.rr(40,140,w+36,50,12,('#1b1026',.8)); tx(g,r,58,175,30,'#ffffff',0,'l')
    return sf.makeImageSnapshot().toarray(colorType=skia.kRGBA_8888_ColorType)[:,:,:3]
quadro.s=skia.Surface(W,H)
if __name__=='__main__':
    if sys.argv[2]=='sheet':
        from PIL import Image
        ts=[float(x) for x in sys.argv[3:]]; S=Image.new('RGB',(270*min(7,len(ts)),480*((len(ts)+6)//7)))
        for k,t in enumerate(ts): S.paste(Image.fromarray(quadro(int(t*FPS))).resize((270,480)),(270*(k%7),480*(k//7)))
        S.save('s.png'); print(round(TOT,1),{a:round(b,1) for a,b in T.items()},round(BONK,1))
    else:
        a,n=int(sys.argv[2]),int(sys.argv[3]); N=int(TOT*FPS)
        p=subprocess.Popen(f'ffmpeg -v error -y -f rawvideo -pix_fmt rgb24 -s {W}x{H} -r {FPS} -i - -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -threads 1 p{FIM}{a}.mp4',shell=True,stdin=subprocess.PIPE)
        for k in range(N*a//n,N*(a+1)//n): p.stdin.write(np.ascontiguousarray(quadro(k)).tobytes())
        p.stdin.close(); p.wait()
