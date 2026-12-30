import numpy as np, soundfile as sf
from scipy.signal import resample_poly,butter,sosfilt
from cena import *
SR=48000; N=int(TOT*SR)+SR//2; vo=np.zeros(N); fx=np.zeros(N); mu=np.zeros(N); r=np.random.RandomState(1)
z=np.load('voz_pm_alex.npz')
def put(b,t,a,g=1):
    i=int(max(0,t)*SR); a=a[:max(0,N-i)]; b[i:i+len(a)]+=a*g
for i,t in enumerate(T0): put(vo,t,resample_poly(z[f'arr_{i}'],2,1))
def env(d,a=.005,k=5): x=np.arange(int(d*SR))/SR; return x,np.minimum(x/a,1)*np.exp(-k*x/d)
def tom(f0,f1,d,q=0,k=4):
    x,e=env(d,k=k); f=f0*(f1/f0)**(x/d); p=2*np.pi*np.cumsum(f)/SR; s=np.sin(p); return (np.sign(s)*.4 if q else s)*e
def ruido(d,lo,hi,k=4,a=.01): x,e=env(d,a,k); return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),r.randn(len(x)))*e*2
s=st
for k in TR: put(fx,s(k)-.12,ruido(.35,500,5000,3,.1),.22)
put(fx,s('pele')+.5,ruido(.12,1500,9000),.6); put(fx,s('pele')+.5,tom(300,70,.18),.6)
for i in range(6): put(fx,s('pele')+1.1+i*.13,tom(1400+200*(i%2),1300,.07,1),.16)
put(fx,s('gordura'),ruido(1.4,150,900,2,.2),.3); put(fx,s('musculo')+.05,tom(180,60,.25),.6); put(fx,s('musculo')+.2,ruido(.6,200,1200),.25)
for i in range(16): put(fx,s('liquido')+.5+i*.13,tom(300+r.randint(500),900+r.randint(500),.09),.16)
put(fx,s('saida')+.1,ruido(1.0,600,6000,1.5,.5),.2); put(fx,s('saida')+1.2,tom(200,900,.12),.45)
for i in range(30): put(fx,s('plaquetas')+.7+i*.05,tom(700+i*25,900+i*25,.05,1),.13)
for j in range(4):
    for h in range(4): put(fx,s('briga')+1.55+j*.62+h*.13,tom(260+h*50,620+h*70,.1,1),.24)
for i in range(6): put(fx,s('dor')+i*.5,tom(75,45,.25),.55)
for i in range(22): put(fx,s('ingua')+1.7+i*.1,tom(900+90*(i%5),1300+90*(i%5),.06),.13)
put(fx,s('guarda')+1.95,tom(900,900,.09,1),.25); put(fx,s('guarda')+2.08,tom(1200,1200,.16,1),.25); put(fx,s('guarda')+2.3,tom(200,60,.3),.6)
for i,f in enumerate((523,659,784,1047)): put(fx,s('fim')+i*.08,tom(f,f,.22,1),.2)
bt=60/112/2; ac=[(45,57,60,64),(41,53,57,60),(48,55,60,64),(43,55,59,62)]; hz=lambda m:440*2**((m-69)/12)
for i in range(int(TOT/bt)):
    c=ac[(i//8)%4]; put(mu,i*bt,tom(hz(c[1+i%3]+12),hz(c[1+i%3]+12),.2,1),.16)
    if i%2==0: put(mu,i*bt,tom(hz(c[0]),hz(c[0]),.3),.55)
    if i%4==0: put(mu,i*bt,tom(130,45,.16),.8)
    if i%4==2: put(mu,i*bt,ruido(.09,2000,9000),.22)
vo/=abs(vo).max(); e=np.convolve(abs(vo),np.ones(4800)/4800,'same'); duck=1-.55*np.clip(e*9,0,1)
m=vo*.85+fx*.38*(.6+.4*duck)+mu*.2*duck; m[-SR//2:]*=np.linspace(1,0,SR//2); sf.write('mix.wav',m/abs(m).max()*.9,SR)
