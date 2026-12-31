from cena import *
import soundfile as sf
from scipy.signal import butter,sosfilt
SR=48000; N=int(TOT*SR); vo_=np.zeros(N); fx=np.zeros(N); mu=np.zeros(N); r=np.random.RandomState(1)
def put(b,t,a,g=1): i=int(max(0,t)*SR); a=a[:max(0,N-i)]; b[i:i+len(a)]+=a*g
for i in ids: put(vo_,T[i],Z[i]/np.sqrt((Z[i][abs(Z[i])>.03]**2).mean()),.16)
def tom(f0,f1,d,q=0,k=4): x=np.arange(int(d*SR))/SR; p=2*np.pi*np.cumsum(f0*(f1/f0)**(x/d))/SR; s=np.sin(p); return (np.sign(s)*.4 if q else s)*np.minimum(x/.004,1)*np.exp(-k*x/d)
def rui(d,lo,hi,k=4,a=.008): x=np.arange(int(d*SR))/SR; return 2*sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),r.randn(len(x)))*np.minimum(x/a,1)*np.exp(-k*x/d)
def bonk(t): put(fx,t,tom(420,110,.28),.7); put(fx,t,rui(.08,800,6000),.5); put(fx,t+.03,tom(900,1500,.12),.25)
for i in range(9): put(fx,.2+i*.6 if .2+i*.6<BONK-.5 else 0,tom(150,90,.06),.12)
put(fx,BONK-.3,rui(.28,500,4000,1,.2),.3); bonk(BONK)
for j,f in enumerate((392,370,349,262)): put(fx,BONK+.25+j*.13,tom(f,f*.98,.2 if j<3 else .4,1),.28)
for a,b in zip(ids,ids[1:]): 
    if dict((q[0],q[1]) for q in L)[a]!=dict((q[0],q[1]) for q in L)[b]: put(fx,T[b]-.1,tom(500,900,.06),.16)
put(fx,T['c1']-.1,rui(.45,400,5000,2,.25),.3); put(fx,T['p1']-.12,rui(.4,500,7000,2,.2),.3)
for j,f in enumerate((523,659,784,1047)): put(fx,T['p1']+j*.06,tom(f,f,.25,1),.16)
for k in ('p1','p2','p3'): put(fx,T[k]+(.5 if k=='p1' else 0),tom(700,1400,.09),.35)
for q in (GOLPE[0],GOLPE[0]+.18,GOLPE[1]): bonk(q)
for j,f in enumerate((523,523,523,659,784,1047)): put(fx,GOLPE[2]-.1+[0,.1,.2,.3,.42,.56][j],tom(f,f,.3,1),.22)
put(fx,T[ids[-1]]+(.4 if FIM=='B' else .9),tom(800,1600,.1),.35)
bt=60/126/2; ac=[(41,53,57,60),(43,55,58,62),(45,57,60,64),(36,55,60,64)]; hz=lambda m:440*2**((m-69)/12)
for i in range(int(TOT/bt)):
    t=i*bt
    if BONK-.1<t<BONK+1: continue
    c=ac[(i//8)%4]
    if i%8 in(0,3,6): put(mu,t,tom(hz(c[0]),hz(c[0]),.28),.6)
    if i%8 in(2,5): [put(mu,t,tom(hz(m+12),hz(m+12),.13,1),.09) for m in c[1:]]
    if i%4==0: put(mu,t,tom(140,45,.15),.8)
    if i%4==2: put(mu,t,rui(.1,1500,9000),.3)
    if t>T['g1']-.1 and i%2: put(mu,t,rui(.03,6000,14000),.2)
e=np.convolve(abs(vo_),np.ones(4800)/4800,'same'); du=1-.5*np.clip(e*12,0,1)
m=vo_+fx*.24*(.5+.5*du)+mu*.10*du; m=np.tanh(m*1.3); m[-9600:]*=np.linspace(1,0,9600); sf.write(f'm{FIM}.wav',m/abs(m).max()*.9,SR)
