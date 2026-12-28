// O guarda-chuva de todos: chove de leve e sempre cabe mais um. No fim chegam dez formiguinhas em fila.
// Mundo: origem no chão, embaixo do cabo do guarda-chuva; x para a direita, y negativo para cima.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,p)=>a+(b-a)*p,su=p=>{p=cl(p);return p*p*(3-2*p)},mod=(v,n)=>((v%n)+n)%n,rnd=i=>abs(S(i*12.99+1)*437.58)%1;
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,p)=>{const x=hx(a),y=hx(b);return'rgb('+x.map((v,i)=>Math.round(v+(y[i]-v)*cl(p)))+')'};
const ES=.76,HW=450,BY=-610,DH=250,CH=1480; // escala da turma, meia largura do guarda-chuva, borda, altura da cúpula, chão na tela
const cupula=x=>BY-DH*Math.sqrt(Math.max(0,1-(x/HW)**2));
// ---- cenário: sol = 0 chuvinha .. 1 sol
function parque(A,t,sol=0,dx=0){const c=A.c,g=c.createLinearGradient(0,0,0,1200);g.addColorStop(0,mix('#86aed2','#7fd3ff',sol));g.addColorStop(1,mix('#d3e4ee','#e9fbff',sol));c.fillStyle=g;c.fillRect(0,0,1080,1920);
 if(sol>0){c.save();c.globalAlpha=sol;A.grupo(890,250,1,t*.15,()=>{for(let i=0;i<12;i++){c.rotate(PI/6);A.caixa(-10,112,20,46,10,'#ffc93c',0)}});A.circulo(890,250,95,'#ffd95a',0);
  c.globalAlpha=sol*.75;['#ff8a8a','#ffb866','#ffe27a','#9be08a','#7cc8f5','#b9a0f0'].forEach((k,i)=>{c.beginPath();c.arc(430,1200,760-i*34,PI,2*PI);c.strokeStyle=k;c.lineWidth=35;c.stroke()});c.restore()}
 const nv=(x,y,s,k)=>A.grupo(x,y,s,0,()=>{c.fillStyle=k;c.beginPath();for(const[a,b,r]of[[-120,15,62],[-45,-30,80],[45,-20,76],[120,18,58]]){c.moveTo(a+r,b);c.arc(a,b,r,0,7)}c.fill();c.fillRect(-120,10,240,67)});
 c.save();if(sol<1)for(let i=0;i<5;i++)nv(mod(i*290+t*9-dx*.05,1500)-200,190+(i%2)*70-sol*480,1.15,mix(i%2?'#eef4f9':'#dde8f1','#ffffff',sol));c.restore();
 const mo=(y,h,k,f,p)=>{c.beginPath();c.moveTo(0,1920);for(let x=0;x<=1080;x+=30)c.lineTo(x,y+S((x+dx*p)/240+f)*h);c.lineTo(1080,1920);c.fillStyle=k;c.fill()};
 mo(1060,45,mix('#93c8a0','#a5e08a',sol),1,.15);
 for(let i=0;i<4;i++){const x=mod(i*390+110-dx*.3,1560)-240,y=1110+(i%2)*20;A.caixa(x-15,y-90,30,110,8,'#a77a55',0);const k=mix('#6fb283','#6bc766',sol);A.circulo(x,y-150,78,k,0);A.circulo(x-52,y-100,54,k,0);A.circulo(x+52,y-100,54,k,0)}
 mo(1140,18,mix('#7dbd7c','#79cf6b',sol),2.4,.4);c.fillStyle=mix('#e3cfae','#ffe6bd',sol);c.fillRect(0,1270,1080,470);A.linha([[-20,1270],[1100,1270]],mix('#c4ab86','#e2c597',sol),9);A.linha([[-20,1740],[1100,1740]],mix('#c4ab86','#e2c597',sol),9);
 for(let i=0;i<9;i++){const x=mod(i*271-dx,1300)-100,y=1790+(i*97)%110;for(let k=0;k<5;k++)A.circulo(x+C(k*PI*.4)*13,y+S(k*PI*.4)*13,9,['#fff','#ffb3c7','#ffe27a'][i%3],0);A.circulo(x,y,8,'#ffb020',0)}}
const poca=(A,x,y,r,t)=>{A.elipse(x,y,r,r*.2,'#8ccbea',0);A.elipse(x-r*.2,y-r*.04,r*.5,r*.07,'#c8ebfa',0);const u=mod(t*.9+x,1);A.c.save();A.c.globalAlpha=1-u;A.c.beginPath();A.c.ellipse(x+r*.25,y,r*.5*u+4,r*.1*u+1,0,0,7);A.c.strokeStyle='#fff';A.c.lineWidth=4;A.c.stroke();A.c.restore()};
const gota=(A,x,y,s=1)=>{const c=A.c;c.beginPath();c.moveTo(x,y-24*s);c.bezierCurveTo(x+5*s,y-10*s,x+10*s,y-2*s,x+10*s,y+5*s);c.arc(x,y+5*s,10*s,0,PI);c.bezierCurveTo(x-10*s,y-2*s,x-5*s,y-10*s,x,y-24*s);c.closePath();c.fillStyle='#58baf0';c.fill();c.strokeStyle='#2f7fbd';c.lineWidth=3;c.stroke()};
// chuvinha leve: cada gota para no que estiver embaixo dela. alvo(x,i) = altura onde bate
function chuva(A,t,x0,x1,topo,alvo,n,f=1){const c=A.c;for(let i=0;i<n;i++){const x=lp(x0,x1,(i*.618+.13)%1),y1=alvo(x,i);if(y1==null||rnd(i+50)>f)continue;const q=mod(t*720/(y1-topo)+rnd(i),1)/.9;if(q<1)gota(A,x,lp(topo,y1-10,q),.95);else{const u=(q-1)/.112;c.save();c.globalAlpha=1-u*.8;for(const d of[-1,0,1])A.circulo(x+d*(8+u*20),y1-6-S(u*PI)*(d?16:26),5,'#58baf0',0);c.restore()}}}
// ---- guarda-chuva. ab = 0 fechado .. 1 aberto
function guarda(A,ab,ty=0){const c=A.c,w=HW*lp(.1,1,ab),h=DH*lp(1.5,1,ab),by=BY;A.grupo(0,ty,1,0,()=>{A.caixa(-10,by-20,20,-by-190,8,'#fff3dd',8);
 for(const[q,k]of[[27,L],[12,'#ff9f2e']]){c.beginPath();c.moveTo(0,-250);c.lineTo(0,-165);c.arc(-30,-165,30,0,PI);c.strokeStyle=k;c.lineWidth=q;c.lineCap='round';c.stroke()}
 A.linha([[0,by-h],[0,by-h-36]],L,24);A.linha([[0,by-h],[0,by-h-36]],'#ff9f2e',10);
 const xs=[-1,-.66,-.24,.24,.66,1].map(q=>q*w);const tr=()=>{c.beginPath();c.ellipse(0,by,w,h,0,PI,2*PI);for(let i=5;i>0;i--)c.quadraticCurveTo((xs[i]+xs[i-1])/2,by-46*(ab*.8+.2),xs[i-1],by);c.closePath()};
 tr();c.fillStyle='#ff5d73';c.fill();c.save();c.clip();c.lineWidth=9;c.strokeStyle=L;for(const[q,k]of[[.66,'#ffd23f'],[.24,'#ff5d73']]){c.beginPath();c.ellipse(0,by,w*q,h,0,0,2*PI);c.fillStyle=k;c.fill();c.stroke()}c.globalAlpha=.35;c.beginPath();c.ellipse(-w*.45,by-h*.62,w*.2,h*.1,-.5,0,7);c.fillStyle='#fff';c.fill();c.restore();tr();c.strokeStyle=L;c.lineWidth=10;c.lineJoin='round';c.stroke()})}
// ---- ovelha fofinha, de pé, mesma altura da turma
function ovelha(A,s,o){const c=A.c,t=o.t||0,b=o.braco??.9,e=o.emo||'feliz',la='#fff8ec';c.save();c.globalAlpha*=.18;A.elipse(0,6,190*s,30*s,'#000',0);c.restore();A.grupo(0,-(o.pulo||0),s,o.giro||0,()=>{const pe=o.andar?S(t*9)*22:0;
 A.elipse(-62,-20-Math.max(0,pe),44,25,'#6b5566');A.elipse(62,-20-Math.max(0,-pe),44,25,'#6b5566');
 const bl=[];for(let i=0;i<11;i++){const a=i*2*PI/11;bl.push([C(a)*118,-195+S(a)*112,58+S(t*4+i)*3])}for(const q of bl)A.circulo(q[0],q[1],q[2],null,20);for(const q of bl)A.circulo(...q,la,0);A.elipse(0,-195,130,130,la,0);
 for(const[x,y]of[[-60,-230],[30,-180],[-30,-120],[75,-250],[85,-140]]){c.beginPath();c.arc(x,y,20,PI*.1,PI*1.1);c.strokeStyle='#e6d6c4';c.lineWidth=7;c.lineCap='round';c.stroke()}
 for(const l of[-1,1])A.grupo(l*120,-235,1,l*b,()=>A.elipse(l*50,0,52,24,'#6b5566'));
 for(const l of[-1,1])A.grupo(l*108,-480,1,l*(.35+S(t*3)*.06),()=>{A.elipse(l*42,0,56,27,'#6b5566');A.elipse(l*44,2,32,13,'#ffb3c0',0)});
 A.elipse(0,-430,122,124,'#7d6577');for(const x of[-46,46]){if(e==='rindo'||t%3.1<.13){c.beginPath();c.arc(x,-440,25,PI,2*PI);c.strokeStyle='#fff';c.lineWidth=10;c.lineCap='round';c.stroke()}else{A.circulo(x,-448,33,'#fff',7);A.circulo(x+(o.olharX||0)*11,-448+(o.olharY||0)*11,19,L,0);A.circulo(x+(o.olharX||0)*11-7,-455+(o.olharY||0)*11,7,'#fff',0)}}
 A.elipse(-82,-398,20,13,'#ff9db0',0);A.elipse(82,-398,20,13,'#ff9db0',0);A.elipse(0,-392,17,11,'#ffb3c0',6);c.beginPath();c.arc(0,-374,20,PI*.12,PI*.88);c.strokeStyle='#fff';c.lineWidth=8;c.stroke();
 const tp=[[-72,-535,44],[0,-560,56],[72,-535,44]];for(const q of tp)A.circulo(...q,null,20);for(const q of tp)A.circulo(...q,la,0)})}
// ---- formiguinha de perfil, olhando para a esquerda
function formiga(A,x,y,s,o={}){const c=A.c,t=o.t||0,k='#d9534a',d='#a93a3a';A.elipse(x,y+2,58*s,8*s,'rgba(0,0,0,.14)',0);A.grupo(x,y-(o.pulo||0),s,0,()=>{for(let i=-1;i<2;i++){const w=o.andar?S(t*14+i*2)*10:0;A.linha([[6+i*13,-38],[4+i*24+w,-16],[i*27+w-4,-2]],L,8)}
 A.elipse(42,-46,33,26,k,7);A.elipse(50,-54,12,7,'#f28a7c',0);A.elipse(4,-42,17,15,d,7);
 const a=S(t*5+x)*.1;A.grupo(-34,-82,1,a,()=>{A.linha([[-10,0],[-22,-34]],L,6);A.linha([[8,0],[10,-36]],L,6);A.circulo(-22,-36,7,'#ffd23f',5);A.circulo(10,-38,7,'#ffd23f',5)});A.circulo(-32,-58,31,k,7);
 if(o.rindo||(t+x*.01)%2.7<.12)for(const q of[-44,-18]){c.beginPath();c.arc(q,-60,7,PI,2*PI);c.strokeStyle=L;c.lineWidth=5;c.lineCap='round';c.stroke()}else for(const q of[-44,-18]){A.circulo(q,-63,10,'#fff',4);A.circulo(q-(o.cima?0:3),-63-(o.cima?4:0),5.5,L,0)}
 c.beginPath();c.arc(-32,-49,9,PI*.1,PI*.9);c.strokeStyle=L;c.lineWidth=5;c.lineCap='round';c.stroke()})}
// ---- turma embaixo do guarda-chuva. n = quantos já couberam (1..4, contínuo)
const POS={f:[-150,-178,-118,-112],j:[700,190,170,116],p:[-690,-690,-345,-322],o:[700,700,700,345]},SX=[1,1,.95,.82],ORD={f:1,j:2,p:3,o:4};
const em=(v,n)=>{n=cl(n,1,4)-1;const i=Math.min(2,n|0);return lp(v[i],v[i+1],n-i)};
// o: n, cam:[x,z], sol, ab, bate (tempo desde a última chegada), f/j/p/o = expressões; ve = quem existe na cena
function turma(A,t,o){const c=A.c,n=o.n||1,[cx,z]=o.cam,sol=o.sol||0,ve=o.ve||'f',ch=o.ch||CH;parque(A,t,sol,cx*z);
 const u=o.bate??-1,trem=u>0?Math.exp(-u*5)*C(u*17):0,base=em(SX,n);A.grupo(540,ch,z,0,()=>{c.translate(-cx,0);
 poca(A,-700,95,95,t);poca(A,720,120,110,t);A.elipse(0,12,425,66,mix('#f0dfc2','#ffeccb',sol),0);
 const x=k=>em(POS[k],n)+(k!=='f'&&n<ORD[k]-.9?(POS[k][0]>0?1:-1)*(o.fora||0):0),pe=(k,fn)=>{const q=n>=ORD[k]-.02?base*(1-.16*trem):1;A.grupo(x(k),0,[q,1/Math.sqrt(q)],0,()=>fn({t:t+ORD[k]*.8,braco:1.15,giro:n>3?em([0,0,0,k==='p'?.05:k==='o'?-.05:0],n)*(1+S(t*4)*.35)*(k==='p'?-1:1):0,...o[k]}))};
 guarda(A,o.ab??1,-abs(trem)*18);
 if(ve.includes('p'))pe('p',q=>A.personagem('pipa',0,0,ES,q));if(ve.includes('j'))pe('j',q=>A.personagem('jaja',0,0,ES,q));if(ve.includes('o'))pe('o',q=>ovelha(A,ES,q));
 pe('f',q=>A.personagem('fuba',0,0,ES,{...q,braco:[1.15,1.3]}));
 {const q=base*(1-.16*trem),p=[x('f')+130*ES*q,-235*ES/Math.sqrt(q)-(o.f?.pulo||0)],h=[0,-222-abs(trem)*18],g=Math.atan2(h[1]-p[1],h[0]-p[0]);A.linha([p,h],L,53);A.circulo(h[0],h[1],23,'#c98a55',8);A.linha([p,[h[0]-C(g)*8,h[1]-S(g)*8]],'#c98a55',35)}
 if(sol<1&&(o.ab??1)>.5){const esp=['j','p','o'].filter(k=>ve.includes(k)&&n<ORD[k]-.5).map(x),bico=n>2.9&&n<3.5&&ve.includes('p');chuva(A,t+3,-900,900,-1480/z,(X,i)=>{if(abs(X)<HW-4)return cupula(X)-4;if(bico&&X<-448&&X>-505)return-275;for(const q of esp)if(abs(X-q)<135)return-470;return 20+rnd(i+9)*200},46,1-sol)}});
 o.txt&&A.texto(...o.txt)}
const pul=(t,v=6,h=26)=>abs(S(t*v))*h;
const perg=(A,s,t,e,tam=140)=>{if(!e.falando&&t>1)A.texto(s,540,405,tam*(1+S(t*5)*.03),'#ffd23f')};
const P=[0,1.08],P3=[-55,1],JW=[205,.8],PW=[-200,.8],OW=[175,.78],cam=(a,b,k)=>[lp(a[0],b[0],k),lp(a[1],b[1],k)];
// tempo de cada número dentro da fala (a voz pode mudar de duração)
const conta=(t,e,pausa,n)=>{const d=e.dur-pausa-.15,r=[];for(let i=0;i<n;i++)r.push(t-(.12+d*(i+.12)/n));return r};
function fila(A,t,e,i0,pan){const T=t+i0*2;turma(A,T,{n:4,cam:[pan*120,.86],ch:1290,ve:'fjpo',f:{olharX:.2,olharY:1},j:{olharX:-.2,olharY:1},p:{olharX:.3,olharY:1,vira:true},o:{olharY:1}});
 const q=i0?[0,1,2,3,4].map(i=>t-(e.dur-3.3+i*.58)):conta(t,e,.55,5);for(let i=0;i<10;i++){const x=150+i*196-pan*980,u=i<i0?9:i<i0+5?q[i-i0]:-1;if(x<-120||x>1200)continue;poca(A,x+90,1700,46,T+i);formiga(A,x+8,1640,1.34,{t:T+i,cima:u>0,pulo:u>0&&u<.4?S(u/.4*PI)*46:0,rindo:u>0&&u<.7});if(u>0)A.texto(i+1+'',x-34,1450,135*A.quica(u/.35),i<5?'#ffd23f':'#a8f07a')}
 chuva(A,T,0,1080,1200,(X,i)=>1690+rnd(i)*90,9)}
const cenas=[
// 1. gancho: o guarda-chuva enorme abre
{quem:'fuba',fala:'Meu guarda-chuva é bem grandão!',min:3.3,sons:[['pop',.15],['boing',.55],['plim',1]],desenha(A,t,e){const ab=t<.5?0:A.quica((t-.5)/.6);turma(A,t+.4,{n:1,cam:P,ab:cl(ab,0,1.12),f:{boca:e.boca,emocao:t>.5&&t<1.1?'surpreso':'feliz',olharY:t<1.4?-1:0,olharX:t<1.4?.6:.2,pulo:t>.5&&t<1?S((t-.5)*2*PI)*45:0}});if(t<.55)chuva(A,t+3,0,1080,-20,(X,i)=>abs(X-420)<150?null:1500+rnd(i)*200,22)}},
// 2. o Jajá chega molhado e pergunta
{quem:'jaja',fala:'Estou molhado! Será que cabe mais um?',pausa:2.7,sons:[['tum',.2],['tum',.6],['boing',1.1]],desenha(A,t,e){turma(A,t+4,{n:1,cam:cam(P,JW,su(t/.7)),ve:'fj',fora:260*(1-su(t/.8)),f:{olharX:e.falando?.9:0},j:{boca:e.boca,andar:t<.8,braco:[-1.05,-1.05],olharX:e.falando?-.8:0,giro:t>.9?S(t*22)*.025:0}});perg(A,'CABE MAIS UM?',t,e)}},
// 4. cabe!
{quem:'fuba',fala:'Cabe sim! Pode vir, Jajá!',min:3.2,sons:[['vup',.5],['boing',1.25],['plim',1.5]],desenha(A,t,e){const k=su((t-.4)/.9);turma(A,t+12,{n:1+k,bate:t-1.2,cam:cam(JW,P,su((t-.5)/1)),ve:'fj',f:{boca:e.boca,olharX:.8,emocao:t>2.6&&!e.falando?'rindo':'feliz'},j:{andar:t>.4&&t<1.3,braco:t<1.2?-.6:1.1,olharX:-.8,emocao:t>1.4?'rindo':'feliz',pulo:t>1.25&&t<1.6?S((t-1.25)/.35*PI)*22:0}})}},
// 5. a Pipa chega e pergunta
{quem:'pipa',fala:'E eu? Será que cabe mais uma?',pausa:2.7,sons:[['tum',.2],['tum',.5],['pop',.8]],desenha(A,t,e){turma(A,t+16,{n:2,cam:cam(P,PW,su(t/.7)),ve:'fjp',fora:260*(1-su(t/.8)),f:{olharX:e.falando?-.9:0},j:{olharX:e.falando?-.9:0},p:{boca:e.boca,andar:t<.8,olharX:e.falando?.8:0,braco:[-.7+S(t*9)*.15,.8]}});perg(A,'CABE A PIPA?',t,e,150)}},
// 7. só o bico fica de fora
{quem:'pipa',fala:'Cabe sim! Só o bico ficou de fora!',min:3.9,sons:[['vup',.1],['boing',.85],['pop',2],['pop',2.5],['pop',3]],desenha(A,t,e){const k=su(t/.9);turma(A,t+24,{n:2+k,bate:t-.8,cam:cam(PW,P3,su(t/1)),ve:'fjp',f:{olharX:-.8,emocao:t>3.2?'rindo':t<1.5&&t>.8?'surpreso':'feliz'},j:{olharX:-.8,emocao:t>3.2?'rindo':'feliz'},p:{vira:t>.3,boca:e.boca,andar:t<.8,olharX:t>.3?.75:0,olharY:t>1.6?.5:0,braco:1.2}})}},
// 8. a ovelha chega
{quem:'fuba',fala:'Agora veio uma ovelha! Será que cabe?',pausa:2.7,sons:[['boing',.2],['boing',.7],['pop',1.1]],desenha(A,t,e){turma(A,t+28,{n:3,cam:cam(P3,OW,su(t/.7)),ve:'fjpo',fora:260*(1-su(t/1)),f:{boca:e.boca,olharX:e.falando?.9:0},j:{olharX:.8,emocao:t>1&&t<2.4?'surpreso':'feliz'},p:{vira:true,olharX:-.8},o:{andar:t<1,pulo:t<1?pul(t,6.28,40):0,olharX:e.falando?-.8:0,braco:t>1.1?-.6+S(t*7)*.2:.9,giro:S(t*3)*.03}});perg(A,'ELA CABE?',t,e,160)}},
// 10. apertou
{quem:'jaja',fala:'Nossa, apertou a minha barriga!',min:3.9,sons:[['vup',.1],['boing',.85],['boing',1.6],['boing',2.35],['plim',3.2]],desenha(A,t,e){const k=su(t/.9),b=t<1.6?t-.8:t<2.35?t-1.6:t-2.35;turma(A,t+36,{n:3+k,bate:b,cam:cam(OW,P,su(t/1)),ve:'fjpo',f:{olharX:.6,emocao:t>1&&t<2.6?'surpreso':t>3?'rindo':'feliz'},j:{boca:e.boca,olharX:.5,olharY:.4,emocao:!e.falando&&t>1?'rindo':'feliz'},p:{vira:true,olharX:-.7,emocao:t>1&&t<2.6?'surpreso':t>3?'rindo':'feliz'},o:{olharX:-.6,andar:t<.8,emo:t>1.2?'rindo':'feliz'}})}},
// 11. dez formiguinhas em fila
{quem:'narrador',fala:'Um, dois, três, quatro, cinco!',pausa:.55,desenha(A,t,e){fila(A,t,e,0,0)}},
{quem:'narrador',fala:'Agora você conta o resto!',pausa:3.3,desenha(A,t,e){fila(A,t,e,5,su(t/.5))}},
// 12. pergunta 4: as dez na frente, na chuvinha
{quem:'fuba',fala:'Será que cabem dez formiguinhas?',pausa:3,sons:[['pop',.1]],desenha(A,t,e){formigas(A,t+40,0,{f:{boca:e.boca,olharY:e.falando?.9:0},ol:e.falando?.9:0});perg(A,'CABEM?',t,e,170)}},
// 13. cabem todos
{quem:'fuba',fala:'Cabem sim! Sempre cabe mais um!',min:4.4,sons:[['vup',.2],['pop',.5],['pop',.7],['pop',.9],['pop',1.1],['pop',1.3],['pop',1.5],['pop',1.7],['pop',1.9],['pop',2.1],['pop',2.3],['plim',2.8]],desenha(A,t,e){formigas(A,t+44,t,{f:{boca:e.boca,olharY:t<2.5?.9:0,emocao:t>3&&!e.falando?'rindo':'feliz'},ol:t<2.5?.9:0,ri:t>3,txt:t>2.9?['CABEM TODOS!',540,405,140*A.quica((t-2.9)/.5),'#a8f07a']:null})}},
// 14. fim
{quem:'narrador',fala:'A chuva parou, e ninguém quis sair!',min:4.4,sons:[['plim',.6],['boing',2.6],['plim',3.4]],desenha(A,t,e){formigas(A,t+48,99,{sol:su((t-.1)/1.3),f:{olharY:t<2?-.8:0},ol:t<2?-.8:0,ri:t>2.6,pula:t>3.2,txt:t>3.3?['FIM!',540,400,200*A.quica((t-3.3)/.6),'#ffd23f']:null})}}];
// turma apertada + as dez formiguinhas: u = tempo desde que começam a entrar (0 = todas lá na frente)
function formigas(A,t,u,o){const r=o.ri?{emocao:'rindo'}:{},p=o.pula?pul(t,6,20):0;turma(A,t,{n:4,cam:[0,1.02],ve:'fjpo',sol:o.sol,ch:1420,bate:u>2.3&&u<9?u-2.3:-1,f:{pulo:p,...o.f,...(u>9?r:{})},j:{olharY:o.ol,pulo:p,...r},p:{vira:true,olharY:o.ol,pulo:p,...r},o:{olharY:o.ol,emo:o.ri?'rindo':'feliz',pulo:p},txt:o.txt});
 for(let i=0;i<10;i++){const k=su((u-.4-i*.2)/.55),fx=(i-4.5)/4.5,x=540+(i-4.5)*lp(98,90,k),y=lp(1690,1540-fx*fx*46,k);formiga(A,x,y,.7,{t:t+i*.3,cima:!o.ri,andar:k>0&&k<1,rindo:o.ri,pulo:(k>0&&k<1?S(k*PI)*36:0)+(o.pula?pul(t+i*.13,6,22):0)})}
 if(u<2.4)chuva(A,t,40,1040,1560,(X,i)=>1705+rnd(i)*70,u?6:12)}
module.exports={titulo:'O guarda-chuva de todos ☔',
descricao:'Começou uma chuvinha leve, e o Fubá tem um guarda-chuva bem grande. A cada amigo que chega, responda com a gente: cabe mais um? No final, conte as dez formiguinhas em fila. Em dia de chuva, brinque sempre com um adulto por perto.\n#desenhoinfantil #amizade #turmadofubá',
capa:{texto:'CABE MAIS UM?',t:33.2},musica:{bpm:108,tom:60,melodia:[0,null,4,7,null,4,9,null,7,null,5,4,null,2,4,null,0,null,4,7,null,9,12,null,9,7,5,2,0,null,null,null],baixo:[0,9,5,7,0,9,7,0]},cenas};
