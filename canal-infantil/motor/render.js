// uso: node render.js ../episodios/01.js [--quadros]   (--quadros: só a folha de quadros em PNG, rápido)
const fs=require('fs'),path=require('path'),os=require('os'),{execFileSync,spawn}=require('child_process');
const {createCanvas}=require('@napi-rs/canvas');const {api,W,H,clamp}=require('./desenho');
const SR=44100,FPS=30,arq=path.resolve(process.argv[2]),ep=require(arq),so=process.argv.includes('--quadros');
const nome=path.basename(arq,'.js'),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'ep-')),saida=path.join(__dirname,'../videos');
const lerWav=f=>{const b=fs.readFileSync(f);let p=12;while(b.toString('ascii',p,p+4)!=='data')p+=8+b.readUInt32LE(p+4);const n=Math.min(b.readUInt32LE(p+4),b.length-p-8)>>1,a=new Float32Array(n);for(let i=0;i<n;i++)a[i]=b.readInt16LE(p+8+i*2)/32768;return a};
(async()=>{
 const falas=[];ep.cenas.forEach((s,i)=>{if(s.fala)falas.push({quem:s.quem||'narrador',texto:s.fala,saida:path.join(tmp,i+'.wav')})});
 fs.writeFileSync(tmp+'/f.json',JSON.stringify(falas));console.log(execFileSync('python3',[path.join(__dirname,'voz.py'),tmp+'/f.json']).toString().trim());
 let T=0;const cenas=ep.cenas.map((s,i)=>{const voz=s.fala?lerWav(path.join(tmp,i+'.wav')):null,dv=voz?voz.length/SR:0;const dur=Math.max(s.min||0,dv+(s.pausa??.45)+.15);const r={...s,voz,dv,dur,ini:T};T+=dur;return r});
 console.log(nome,'duração',T.toFixed(1)+'s');
 const cv=createCanvas(W,H),c=cv.getContext('2d');
 const quadro=t=>{const s=cenas.find(s=>t<s.ini+s.dur)||cenas.at(-1),tt=t-s.ini;let b=0;if(s.voz){const k=Math.floor((tt-.15)*SR);if(k>=0&&k<s.voz.length){let e=0;for(let i=k;i<Math.min(k+1400,s.voz.length);i++)e+=s.voz[i]**2;b=clamp(Math.sqrt(e/1400)*5)}}
  c.save();c.clearRect(0,0,W,H);const A=api(c);s.desenha(A,tt,{p:clamp(tt/s.dur),dur:s.dur,boca:b,T:t,falando:tt>.15&&tt<.15+s.dv});c.restore()};
 if(so){const n=Math.min(12,Math.max(8,cenas.length)),k=createCanvas(270*4,480*3),x=k.getContext('2d');for(let i=0;i<n;i++){quadro(T*(i+.5)/n);x.drawImage(cv,(i%4)*270,((i/4)|0)*480,270,480)}fs.writeFileSync(path.join(saida,nome+'-quadros.png'),k.toBuffer('image/png'));return}
 // áudio: voz + música original sintetizada + efeitos
 const N=Math.ceil(T*SR),mix=new Float32Array(N),mus=new Float32Array(N);
 const nota=(b,t0,f,d,v,tipo)=>{const a=Math.floor(t0*SR);for(let i=0;i<d*SR&&a+i<N;i++){const t=i/SR,e=Math.min(1,t/.008)*Math.exp(-t*(tipo?4:6));if(a+i>=0)b[a+i]+=v*e*(Math.sin(6.2832*f*t)+.3*Math.sin(12.566*f*t)+.12*Math.sin(25.13*f*t))}};
 const hz=m=>440*2**((m-69)/12),mu={bpm:104,tom:60,melodia:[0,4,7,4,9,7,4,null,5,9,7,5,4,2,0,null],baixo:[0,5,7,0],...(ep.musica||{})},bt=60/mu.bpm;
 for(let i=0;i*bt/2<T;i++){const n=mu.melodia[i%mu.melodia.length];if(n!=null)nota(mus,i*bt/2,hz(mu.tom+12+n),.5,.10);if(i%4===0)nota(mus,i*bt/2,hz(mu.tom-12+mu.baixo[(i/4|0)%mu.baixo.length]),.8,.17,1);if(i%4===2)nota(mus,i*bt/2,hz(mu.tom+mu.baixo[(i/4|0)%mu.baixo.length]+7),.25,.05)}
 const fxb=new Float32Array(N);
 const fx={pop:t=>{for(let i=0;i<.09*SR;i++){const k=(t*SR|0)+i,u=i/SR;if(k<N)fxb[k]+=.3*Math.exp(-u*40)*Math.sin(6.2832*(420+5200*u)*u)}},boing:t=>{for(let i=0,f=0;i<.5*SR;i++){const k=(t*SR|0)+i,u=i/SR;f+=6.2832*(190+70*Math.sin(u*45)+160*u)/SR;if(k<N)fxb[k]+=.25*Math.exp(-u*6)*Math.sin(f)}},plim:t=>{[76,79,84].forEach((m,i)=>nota(fxb,t+i*.08,hz(m),.6,.13))},vup:t=>{for(let i=0,f=0;i<.3*SR;i++){const k=(t*SR|0)+i,u=i/SR;f+=6.2832*(250+1400*u)/SR;if(k<N)fxb[k]+=.16*Math.sin(Math.PI*u/.3)*Math.sin(f)}},tum:t=>nota(fxb,t,85,.4,.35)};
 cenas.forEach(s=>{(s.sons||[]).forEach(([n,t])=>{if(!fx[n])throw Error('som desconhecido '+n);fx[n](s.ini+t)});if(s.voz){const a=Math.floor((s.ini+.15)*SR);for(let i=0;i<s.voz.length&&a+i<N;i++)mix[a+i]+=s.voz[i]}});
 let g=1;const pcm=Buffer.alloc(N*2);for(let i=0;i<N;i++){const t=i/SR,f=cenas.some(s=>s.voz&&t>s.ini&&t<s.ini+s.dv+.2)?.27:1;g+=(f-g)*.0004;const y=Math.tanh((mix[i]+fxb[i]*(.15+.85*g)+mus[i]*g*Math.min(1,(T-t)/.6))*.95);pcm.writeInt16LE(y*32000|0,i*2)}
 const h=Buffer.alloc(44);h.write('RIFF');h.writeUInt32LE(36+pcm.length,4);h.write('WAVEfmt ',8);h.writeUInt32LE(16,16);h.writeUInt16LE(1,20);h.writeUInt16LE(1,22);h.writeUInt32LE(SR,24);h.writeUInt32LE(SR*2,28);h.writeUInt16LE(2,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(pcm.length,40);fs.writeFileSync(tmp+'/m.wav',Buffer.concat([h,pcm]));
 const out=path.join(saida,nome+'.mp4'),parcial=path.join(tmp,'v.mp4'),ff=spawn('ffmpeg',['-y','-v','error','-f','rawvideo','-pix_fmt','rgba','-s',`${W}x${H}`,'-r',FPS,'-i','-','-i',tmp+'/m.wav','-af','loudnorm=I=-16:TP=-1.5','-ar','44100','-c:v','libx264','-preset','veryfast','-crf','21','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart','-shortest',parcial],{stdio:['pipe','inherit','inherit']});
 for(let i=0;i<T*FPS;i++){quadro(i/FPS);if(!ff.stdin.write(cv.data()))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();const cod=await new Promise(r=>ff.on('close',r));if(cod)process.exit(cod);fs.copyFileSync(parcial,out+'.tmp');fs.renameSync(out+'.tmp',out);
 cv && (quadro((ep.capa?.t??T*.5)),ep.capa?.texto&&api(c).texto(ep.capa.texto,W/2,330,190,'#ffd23f'),fs.writeFileSync(path.join(saida,nome+'-capa.png'),cv.toBuffer('image/png')));
 fs.rmSync(tmp,{recursive:true});console.log('ok',out)})().catch(e=>{console.error(e);process.exit(1)});
