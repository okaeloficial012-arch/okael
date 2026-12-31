from kokoro_onnx import Kokoro
import numpy as np,json
from scipy.signal import resample_poly
from falas import F
k=Kokoro('../inj/k.onnx','../inj/v.bin'); o={};d={}
# voz, velocidade, fator de tom (>1 mais agudo)
V={'bia':('pf_dora',1.08,1.10),'teo':('pm_alex',1.02,1.09),'vo':('pf_dora',1.17,.87)}
for i,q,f,_ in F:
    v,s,p=V[q]; a,sr=k.create(f,voice=v,speed=s/p,lang='pt-br')
    a=resample_poly(a,int(200/p),100)            # 48 kHz ja com o tom mudado
    if q=='vo': x=np.arange(len(a)); a=np.interp(x+26*np.sin(2*np.pi*5.6*x/48000),x,a)*(1+.10*np.sin(2*np.pi*5.6*x/48000))
    z=np.where(abs(a)>.012)[0]; a=a[max(0,z[0]-500):z[-1]+2500]; a=a/abs(a).max(); o[i]=a.astype(np.float32); d[i]=len(a)/48000
np.savez('voz.npz',**o); json.dump(d,open('dur.json','w')); print({a:round(b,1) for a,b in d.items()}, sum(d.values()))
