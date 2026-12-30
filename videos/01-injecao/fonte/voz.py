from kokoro_onnx import Kokoro
import numpy as np,json,sys
from falas import *
k=Kokoro('k.onnx','v.bin'); v=sys.argv[1]; out=[];d=[]
for c,_,f in FALAS:
    a,sr=k.create(limpa(f),voice=v,speed=1.12,lang='pt-br')
    nz=np.where(abs(a)>.01)[0]; a=a[max(0,nz[0]-400):nz[-1]+1500]
    out.append(a); d.append(len(a)/sr)
np.savez(f'voz_{v}.npz',*out); json.dump(d,open(f'dur_{v}.json','w')); print(v,round(sum(d),1),[round(x,1) for x in d])
