// Protetor solar: sai creme demais, Fubá e Jajá ficam branquinhos e não se reconhecem. A criança aponta onde falta espalhar.
const {api}=require('../motor/desenho');
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
// versão "coberta de creme": mesmo desenho do personagem, com as cores da pele trocadas por branco
const BR={'#c98a55':'#fffef9','#a86c40':'#edf2fb','#eec596':'#f4f7fd','#8a5a3a':'#edf2fb','#5fcb62':'#fffef9','#7bdc75':'#f4f7fd','#53b956':'#edf2fb','#3d9a45':'#edf2fb','#e6f7a8':'#f4f7fd','#000':'rgba(0,0,0,0)'};
const clara=c=>api(new Proxy(c,{get:(o,k)=>{const v=o[k];return typeof v==='function'?v.bind(o):v},set:(o,k,v)=>{o[k]=(k==='fillStyle'&&BR[v])||(k==='strokeStyle'&&v==='#c5dd80'?'#d5e0f2':v);return true}}));
const OLHOS={fuba:[88,-468,49],jaja:[76,-565,47]};
// bolota de creme esquecida
function bolota(A,x,y,s=1,t=0){A.grupo(x,y,[s*(1+S(t*4)*.04),s*(1-S(t*4)*.04)],0,()=>{const c=A.c,f=(k)=>{c.beginPath();for(const[a,b,r]of[[-34,8,27],[0,-10,35],[34,8,27],[0,18,26]]){c.moveTo(a+r+k,b);c.arc(a,b,r+k,0,2*PI)}};f(7);c.fillStyle=L;c.fill();f(0);c.fillStyle='#fff';c.fill();c.beginPath();c.arc(2,-6,17,.3,PI*1.35);c.strokeStyle='#c3d3ec';c.lineWidth=7;c.lineCap='round';c.stroke()})}
// personagem com creme: o.creme = raio coberto a partir da barriga (0 a 760); o.bolotas = [[x,y,s]] no espaço do personagem
function P(A,n,x,y,s,o){const c=A.c,t=o.t||0,r=o.creme||0,resp=1+S(t*3)*.012;A.personagem(n,x,y,s,o);
 const no=fn=>A.grupo(x,y-(o.pulo||0),[s*(o.vira?-1:1)/resp,s*resp],o.giro||0,fn);
 if(r>2){const[ox,oy,or]=OLHOS[n];c.save();const m=c.getTransform();c.translate(x,y-(o.pulo||0));c.rotate(o.giro||0);c.scale(s*(o.vira?-1:1)/resp,s*resp);
  c.beginPath();for(let i=0;i<=60;i++){const a=i/60*2*PI,q=r*(1+.07*S(a*7+t*2));i?c.lineTo(C(a)*q,-200+S(a)*q):c.moveTo(C(a)*q,-200+S(a)*q)}c.closePath();c.clip();
  c.beginPath();c.rect(-900,-1200,1800,1700);for(const d of[-1,1]){c.moveTo(d*ox+or,oy);c.arc(d*ox,oy,or,0,2*PI)}c.clip('evenodd');c.setTransform(m);clara(c).personagem(n,x,y,s,o);c.restore();
  // ondinhas de creme
  no(()=>{for(const[a,b,k,g]of[[-60,-215,30,.2],[55,-140,34,1.4],[10,-250,22,2.6],[-40,-95,24,.8],[0,-530,24,PI],[-120,-330,16,.3]])if(Math.hypot(a,b+200)<r-40){c.beginPath();c.arc(a,b,k,g,g+PI*1.1);c.strokeStyle='#b9cbe8';c.lineWidth=9;c.lineCap='round';c.stroke()}
   if(n==='jaja'&&r>600)A.grupo(0,-560,.95,S(t*5)*.06,()=>{for(const[q,w,h]of[[0,62,26],[-34,44,24],[-64,26,20]])A.elipse(0,q,w,h,'#fff',8);A.poli([[-16,-78],[14,-112],[17,-76]],'#fff',7)})})}
 if(o.bolotas)no(()=>o.bolotas.forEach(b=>bolota(A,b[0],b[1],b[2],t)))}
const G=(x,y,s,lx,ly,v)=>[x+s*lx*(v?-1:1),y+s*ly];
// frasco sem marca, só com um solzinho. origem no centro
function frasco(A,x,y,s,rot=0,aperta=0){A.grupo(x,y,[s*(1+aperta*.25),s*(1-aperta*.12)],rot,()=>{A.caixa(-26,-142,52,46,10,'#fff',8);A.caixa(-42,-112,84,34,12,'#3ec1f3',8);A.caixa(-72,-84,144,190,36,'#ffb52e',9);A.caixa(-50,-60,18,120,9,'rgba(255,255,255,.55)',0);for(let i=0;i<8;i++){const a=i*PI/4;A.linha([[8+C(a)*42,12+S(a)*42],[8+C(a)*56,12+S(a)*56]],'#fff',10)}A.circulo(8,12,30,'#fff27a',6)})}
// braço comprido da vovó, em coordenadas da tela
function mao(A,x0,y0,x1,y1,s=1){const c=A.c,mx=(x0+x1)/2,my=Math.max(y0,y1)+50*s;for(const[k,w]of[[L,66],['#7fcdb8',48]]){c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(mx,my,x1,y1);c.strokeStyle=k;c.lineWidth=w*s;c.lineCap='round';c.stroke()}A.circulo(x1,y1,38*s,'#7fcdb8',9*s);A.circulo(x1,y1,24*s,'#a3e0cf',0)}
// Vovó Tita, a tartaruga adulta
function vovo(A,x,y,s,o={}){const c=A.c,t=o.t||0,b=o.braco||[.7,.7],V='#7fcdb8',resp=1+S(t*2.6)*.01;c.save();c.globalAlpha=.18;A.elipse(x,y+6,205*s,30*s,'#000',0);c.restore();
 A.grupo(x,y-(o.pulo||0),[s,s*resp],o.giro||0,()=>{A.elipse(0,-235,198,208,'#a8743f',9);for(let i=0;i<10;i++){const a=i*PI/5+.3;A.elipse(C(a)*172,-235+S(a)*182,20,15,'#c99556',0,a)}
  A.elipse(-78,-22,58,30,V);A.elipse(78,-22,58,30,V);A.elipse(0,-205,146,178,'#f6e3a4');for(const q of[-270,-205,-140])A.linha([[-88,q],[88,q]],'#dcc27a',7);A.linha([[0,-320],[0,-60]],'#dcc27a',7);
  for(const i of[0,1])if(b[i]!=null){const d=i?1:-1;A.grupo(d*135,-275,1,d*b[i],()=>A.elipse(d*62,0,72,29,V))}
  for(const d of[-1,1]){A.circulo(d*132,-485,36,'#fff',8);A.circulo(d*146,-440,28,'#fff',8)}
  A.elipse(0,-445,142,122,V);
  for(const d of[-1,1]){const X=d*56,Y=-458;A.circulo(X,Y,46,'#fff',0);if(o.emocao==='rindo'||t%3.7<.13){c.beginPath();c.arc(X,Y+10,24,PI,2*PI);c.strokeStyle=L;c.lineWidth=10;c.lineCap='round';c.stroke()}else{A.circulo(X+(o.olharX||0)*14,Y+(o.olharY||0)*14,21,L,0);A.circulo(X+(o.olharX||0)*14-7,Y+(o.olharY||0)*14-8,7,'#fff',0)}A.circulo(X,Y,46,null,8);c.beginPath();c.arc(X,Y,46,0,2*PI);c.strokeStyle='#e0559a';c.lineWidth=11;c.stroke();A.elipse(d*106,-398,22,14,'#ff9d9d',0)}
  A.linha([[-10,-462],[10,-462]],'#e0559a',11);A.elipse(-10,-414,6,5,L,0);A.elipse(10,-414,6,5,L,0);
  const q=o.boca||0;if(q>.08||o.emocao==='rindo'){const h=14+Math.max(q,.25)*46;c.beginPath();c.moveTo(-42,-390);c.quadraticCurveTo(0,-380,42,-390);c.quadraticCurveTo(34,-390+h,0,-390+h);c.quadraticCurveTo(-34,-390+h,-42,-390);c.closePath();c.fillStyle='#a3324a';c.fill();c.strokeStyle=L;c.lineWidth=8;c.stroke()}else{c.beginPath();c.arc(0,-408,34,PI*.18,PI*.82);c.strokeStyle=L;c.lineWidth=9;c.lineCap='round';c.stroke()}
  A.elipse(0,-545,222,42,'#ffdf8a');c.beginPath();c.moveTo(-122,-552);c.bezierCurveTo(-118,-690,118,-690,122,-552);c.quadraticCurveTo(0,-528,-122,-552);c.closePath();c.fillStyle='#ffe9a8';c.fill();c.strokeStyle=L;c.lineWidth=9;c.stroke();c.beginPath();c.moveTo(-118,-574);c.quadraticCurveTo(0,-546,118,-574);c.strokeStyle='#ff7aa8';c.lineWidth=26;c.lineCap='butt';c.stroke();
  if(o.suja){A.elipse(-20,-664,96,34,'#fff',8);for(const[a,b2,r]of[[-84,-650,30],[60,-655,34],[10,-690,34]])A.circulo(a,b2,r,'#fff',8);A.elipse(-10,-662,84,24,'#fff',0);A.circulo(10,-688,26,'#fff',0);bolota(A,0,-424,.45,t);bolota(A,-108,-392,.6,t+1);bolota(A,108,-392,.6,t+2);bolota(A,20,-230,1.25,t);bolota(A,-70,-130,.9,t+1)}})}
function brilhos(A,x,y,rx,ry,t,n=6){for(let i=0;i<n;i++){const a=i*2*PI/n+t*.5;A.estrela(x+C(a)*rx,y+S(a)*ry,22+12*S(t*6+i*2),i%2?'#fff':'#ffe45e',t)}}
function guarda(A,x,y,s){A.grupo(x,y,s,.06,()=>{const c=A.c;A.caixa(-11,-560,22,570,8,'#fff',8);const cs=['#ff5d73','#fff','#ffd23f','#fff','#ff5d73'];for(let i=0;i<5;i++){c.beginPath();c.moveTo(0,-740);const a=-300+i*120,b=a+120;c.quadraticCurveTo(a*.95,-720,a,-520);c.quadraticCurveTo((a+b)/2,-560,b,-520);c.quadraticCurveTo(b*.95,-720,0,-740);c.closePath();c.fillStyle=cs[i];c.fill();c.strokeStyle=L;c.lineWidth=8;c.lineJoin='round';c.stroke()}A.circulo(0,-745,15,'#ffd23f',7)})}
function castelo(A,x,y,s,k=1){A.grupo(x,y,[s,s*k],0,()=>{const K='#f2c069';for(const d of[-1,1]){A.caixa(d*120-48,-190,96,190,8,K);for(let i=0;i<3;i++)A.caixa(d*120-48+i*36,-216,24,34,4,K,7)}A.caixa(-85,-130,170,130,6,K);A.caixa(-50,-250,100,130,8,K);for(let i=0;i<3;i++)A.caixa(-50+i*38,-276,24,34,4,K,7);A.linha([[0,-270],[0,-350]],L,9);A.poli([[0,-350],[62,-328],[0,-304]],'#ff5d73',7);A.c.beginPath();A.c.moveTo(-28,0);A.c.lineTo(-28,-50);A.c.arc(0,-50,28,PI,0);A.c.lineTo(28,0);A.c.closePath();A.c.fillStyle='#a5722f';A.c.fill();A.c.strokeStyle=L;A.c.lineWidth=8;A.c.stroke();A.circulo(-120,-110,15,'#a5722f',6);A.circulo(120,-110,15,'#a5722f',6)})}
function balde(A,x,y,s,rot=0){A.grupo(x,y,s,rot,()=>{const c=A.c;c.beginPath();c.arc(0,-80,56,PI,0);c.strokeStyle=L;c.lineWidth=10;c.stroke();A.poli([[-64,-84],[64,-84],[46,10],[-46,10]],'#ff5d73',9);A.estrela(0,-36,26,'#ffd23f')})}
const dv=(e,pausa)=>e.dur-pausa-.15;
const texto=(A,s,t,t0,cor='#ffd23f',tam=180,y=420)=>{if(t>t0)A.texto(s,540,y,tam*A.quica((t-t0)/.6),cor)};
const NARIZ=[0,-418,.92],ORELHA=[126,-568,.95],BRACO=[-182,-222,.95];
// esfregadinha circular da mão da vovó
const esfrega=(A,vx,vy,vs,alvo,t)=>mao(A,vx-135*vs,vy-275*vs,alvo[0]+S(t*13)*24+14,alvo[1]+C(t*13)*15,vs*.86);
const cenas=[
// 1. a turma corre para brincar e a vovó aparece com o protetor
{quem:'vovo',fala:'Antes de brincar, protetor solar!',min:3.5,pausa:.6,sons:[['vup',.05],['pop',.75],['boing',1.15],['plim',1.6]],desenha(A,t,e){A.fundo('praia',t);const k=A.quica((t-.55)/.7);if(t>.55)vovo(A,540,1400+(1-Math.min(1,k))*520,1.12,{t,boca:e.boca,braco:[.75,null],olharY:.3});if(t>.55){const Y=(1-Math.min(1,k))*520;mao(A,690,1092+Y,868,1075+Y,1.05);frasco(A,885,990+Y,1.05,S(t*5)*.1);if(t>1.3)brilhos(A,885,980+Y,125,185,t,6)}
 [['jaja',205,0],['fuba',540,.12],['pipa',845,.24]].forEach(([n,x,d],i)=>{const q=A.suave((t+.85-d)/1.35),an=q<.97;A.personagem(n,A.lerp(x-900,x,q),1710,.68,{t:t+i,andar:an,emocao:an?'rindo':t<1.9?'surpreso':'feliz',olharY:an?0:-.8,olharX:an?0:[.5,.1,-.5][i],braco:an?[-.7+S(t*14)*.3,-.7-S(t*14)*.3]:.6,giro:an?.06:0})});texto(A,'PROTETOR!',t,1.5)}},
// 2. quem passa é o adulto, longe dos olhos
{quem:'vovo',fala:'Quem passa é o adulto, longe dos olhos.',min:4,pausa:.5,sons:[['pop',.3],['pop',1],['pop',1.7]],desenha(A,t,e){A.fundo('praia',t);guarda(A,315,1420,.95);const J=[330,1640,1.12],Vx=800,Vy=1620,Vs=1.1,k=A.suave((t-1.7)/.5),b=G(...J,70,-190),r=G(...J,136,-398),m=[A.lerp(b[0],r[0],k),A.lerp(b[1],r[1],k)];vovo(A,Vx,Vy,Vs,{t,boca:e.boca,olharX:-.7,braco:[null,1.15]});
 P(A,'jaja',...J,{t,vira:false,emocao:'dormindo',braco:[.7,1.1],giro:S(t*3)*.02,bolotas:[[-60,-150,.6*(1-A.suave((t-.8)/1))+.01]].filter(q=>q[2]>.05)});esfrega(A,Vx,Vy,Vs,m,t*.8);frasco(A,975,1420,.75,.08);if(t>2)A.texto('LONGE DOS OLHOS',540,430,130*A.quica((t-2)/.5),'#fff')}},
// 3. sai creme demais
{quem:'fuba',fala:'Vovó, passa muito, muito creme!',min:5,pausa:2.05,sons:[['tum',1.7],['tum',2.1],['vup',2.6],['boing',2.75],['vup',3.2],['boing',4.3]],desenha(A,t,e){A.fundo('praia',t);const f=cl((t-2.6)/1.7),on=t>2.6&&t<4.3,inc=t>1.7&&t<2.6?abs(S((t-1.7)*7.5)):0,c=A.c;vovo(A,540,1500,1.05,{t,braco:[.95,.95],emocao:t>4.3?'rindo':'feliz',olharY:.8});
 const o=t>2.3?'rindo':'feliz',r=f*760;P(A,'fuba',205,1690,.82,{t,boca:e.boca,emocao:e.falando?'feliz':o,olharX:.8,olharY:-.3,creme:r,braco:t>2.6?-.6+S(t*9)*.2:[.5,-.5],pulo:t<1.6?abs(S(t*7))*28:0});P(A,'jaja',850,1690,.82,{t:t+1,vira:true,emocao:o,olharX:.8,creme:r,braco:t>2.6?-.6-S(t*9)*.2:.6});
 const w=on?S(t*50)*.05:0;frasco(A,540,1410,1.2,w,on?.6+.3*S(t*20):inc*.7);if(on)for(const d of[-1,1])for(let i=0;i<15;i++){const q=(t*1.9+i/15)%1,x=540+d*q*300,y=1235-S(q*PI)*45+q*q*285;A.circulo(x,y,27+8*S(i*3),'#fff',6)}if(on)for(const d of[-1,1])for(let i=0;i<30;i++){const q=(t*1.9+i/30)%1;A.circulo(540+d*q*300,1235-S(q*PI)*45+q*q*285,21,'#fff',0)}
 if(t>2.6)texto(A,'OPA!',t,2.7,'#fff',220)}},
// 4. um não reconhece o outro
{quem:'jaja',fala:'Que fantasminha engraçado é esse?',min:3.6,pausa:.8,sons:[['pop',.1],['boing',1.4],['boing',2.6]],desenha(A,t,e){A.fundo('praia',t);const b=A.lerp(.7,-1.05,(1-C(t*3.6))/2),g=S(t*3.6)*.07;P(A,'fuba',285,1640,1,{t,creme:760,olharX:.8,emocao:e.falando?'surpreso':'rindo',braco:[b,A.lerp(.7,-.6,(1-C(t*3.6))/2)],giro:g});P(A,'jaja',795,1640,1,{t:t+1,vira:true,creme:760,boca:e.boca,olharX:.8,emocao:'feliz',braco:[b,A.lerp(.7,-.6,(1-C(t*3.6))/2)],giro:-g})}},
// 5. procura o amigo que está na frente dele
{quem:'fuba',fala:'Fantasminha, você viu o Jajá?',min:3.8,pausa:1.25,sons:[['pop',.1],['boing',2.4],['boing',2.9]],desenha(A,t,e){A.fundo('praia',t);const l=t>2.3;P(A,'fuba',285,1640,1,{t,creme:760,boca:e.boca,olharX:l?.8:S(t*3.2),olharY:l?0:-.2,braco:[-.35,l?.3:.5],emocao:'feliz',giro:S(t*3.2)*.04});P(A,'jaja',795,1640,1,{t:t+1,vira:true,creme:760,emocao:l?'rindo':'surpreso',olharX:.8,braco:l?[-1,-1]:[.7,.7],pulo:l?abs(S((t-2.3)*6.3))*50:0});if(l)texto(A,'SOU EU!',t,2.4)}},
// 6. pergunta: quem tem a laranja?
{quem:'narrador',fala:'Quem tem uma laranja na cabeça?',pausa:2.9,sons:[['pop',.2]],desenha(A,t,e){A.fundo('praia',t);A.personagem('pipa',500,1350,.72,{t,olharX:S(t*2)*.9,olharY:.4,emocao:'surpreso',braco:[-.4,.6]});P(A,'fuba',270,1700,.92,{t,creme:760,olharX:.6,olharY:-.4,braco:.6,giro:S(t*3)*.05});P(A,'jaja',815,1700,.92,{t:t+1,vira:true,creme:760,olharX:.6,olharY:-.4,braco:.6,giro:-S(t*3)*.05});if(!e.falando&&t>1)A.texto('QUEM É?',540,420,185*(1+S(t*5)*.03),'#ffd23f')}},
// 7. é o Fubá
{quem:'pipa',fala:'É o Fubá, todo branquinho!',min:3,pausa:.6,sons:[['plim',.1],['boing',1.2],['boing',2]],desenha(A,t,e){A.fundo('praia',t);A.confete(t,34);A.personagem('pipa',255,1560,.92,{t,boca:e.boca,olharX:.8,braco:[.6,-.35]});P(A,'fuba',760,1650,1.12,{t,creme:760,emocao:'rindo',braco:-.9+S(t*9)*.25,pulo:abs(S(t*5))*45});texto(A,'FUBÁ!',t,.35,'#ffb04a',210)}},
// 8. a vovó espalha
{quem:'vovo',fala:'Agora eu espalho o creme bem direitinho.',min:3.8,pausa:.8,sons:[['pop',.4],['pop',1.2],['pop',2],['plim',3]],desenha(A,t,e){A.fundo('praia',t);const V=[540,1480,1.05],r=760*(1-A.suave((t-.5)/2.7));vovo(A,...V,{t,boca:e.boca,braco:[null,null],olharX:S(t*2)*.6,olharY:.6});const F=[205,1690,.82],J=[850,1690,.82],o={emocao:'rindo',braco:.75};
 P(A,'fuba',...F,{t,...o,creme:r,giro:S(t*7)*.03,bolotas:[NARIZ,ORELHA]});P(A,'jaja',...J,{t:t+1,...o,vira:true,creme:r,giro:-S(t*7)*.03,bolotas:[BRACO]});
 for(const d of[-1,1])mao(A,540+d*135*1.05,1480-275*1.05,540+d*(255+S(t*9)*30),1545+C(t*9)*42);if(t>2.9){brilhos(A,205,1430,170,335,t,5);brilhos(A,850,1430,180,335,t+1,5)}}},
// 9. onde falta?
{quem:'narrador',fala:'Onde ainda falta espalhar o creme?',pausa:2.8,sons:[['pop',.2]],desenha(A,t,e){perto(A,t,{bol:[NARIZ,ORELHA],olharX:S(t*2.2)*.7});if(!e.falando&&t>1)A.texto('APONTE!',540,420,185*(1+S(t*6)*.04),'#ffd23f')}},
// 10. nariz
{quem:'vovo',fala:'Achou o nariz! Onde mais?',pausa:2.6,sons:[['plim',.2],['pop',.6],['pop',1]],desenha(A,t,e){const f=t<1.5;perto(A,t,{bol:[...(t<1.15?[[NARIZ[0],NARIZ[1],NARIZ[2]*(1-A.suave((t-.35)/.8))+.02]]:[]),ORELHA],boca:e.boca,alvo:f&&t>.1?NARIZ:null,ri:f,olharX:.3});if(f)texto(A,'NARIZ!',t,.25,'#a8f07a',200);else if(!e.falando)A.texto('APONTE!',540,420,185*(1+S(t*6)*.04),'#ffd23f')}},
// 11. orelha, e a câmera passa para o Jajá
{quem:'vovo',fala:'Achou a orelha! Agora, no Jajá?',pausa:2.6,sons:[['plim',.2],['pop',.6],['vup',1.45]],desenha(A,t,e){const k=A.suave((t-1.45)/.6),c=A.c;A.fundo('praia',t);c.save();c.translate(-1080*k,0);if(k<1)perto(A,t,{sem:1,bol:t<1.1?[[ORELHA[0],ORELHA[1],ORELHA[2]*(1-A.suave((t-.3)/.8))+.02]]:[],boca:e.boca,alvo:t>.1&&t<1.35?ORELHA:null,ri:1});c.translate(1080,0);if(k>0)perto(A,t,{sem:1,quem:'jaja',bol:[BRACO],boca:e.boca,olharX:S(t*2.2)*.6});c.restore();if(t<1.5)texto(A,'ORELHA!',t,.25,'#a8f07a',200);else if(!e.falando)A.texto('APONTE!',540,420,185*(1+S(t*6)*.04),'#ffd23f')}},
// 12. braço
{quem:'vovo',fala:'Achou o braço! Muito bem!',min:3.1,pausa:.6,sons:[['plim',.2],['pop',.6],['plim',2]],desenha(A,t,e){perto(A,t,{quem:'jaja',bol:t<1.15?[[BRACO[0],BRACO[1],BRACO[2]*(1-A.suave((t-.35)/.8))+.02]]:[],boca:e.boca,alvo:t>.1&&t<1.5?BRACO:null,ri:1});if(t>1.6)brilhos(A,425,1530,340,230,t,8);texto(A,'BRAÇO!',t,.25,'#a8f07a',200)}},
// 13. brincadeira na areia; agora a fantasminha é a vovó
{quem:'fuba',fala:'Vovó, a fantasminha agora é você!',min:4.7,pausa:1.9,sons:[['pop',.2],['boing',2],['boing',2.7],['plim',3]],desenha(A,t,e){A.fundo('praia',t);const f=t>2.9;if(f)A.confete(t,34);vovo(A,540,1440,1.08,{t,suja:1,emocao:t>1.9?'rindo':'feliz',olharY:t<1.9?.6:0,braco:t>1.9?[-.6+S(t*8)*.2,-.6-S(t*8)*.2]:[.7,.7],pulo:f?abs(S(t*5))*25:0});
 const l=t>2.2;A.personagem('fuba',190,1680,.74,{t,boca:e.boca,olharX:.8,olharY:-.7,emocao:l?'rindo':'feliz',braco:[.6,-.6]});A.personagem('jaja',885,1690,.74,{t:t+1,vira:true,olharX:.8,olharY:-.6,emocao:l?'rindo':'feliz',braco:l?-.8:.5,pulo:l?abs(S(t*6))*30:0});castelo(A,540,1730,.88);balde(A,750,1790,.8,.1);if(f)texto(A,'FIM!',t,2.95,'#ffd23f',200,390)}}];
// plano próximo: um da turma e a vovó ao lado
function perto(A,t,o){const n=o.quem||'fuba',X=n==='jaja'?425:360,Y=1660,E=1.3,V=[840,1600,1.02];if(!o.sem)A.fundo('praia',t);vovo(A,...V,{t,boca:o.boca,olharX:-.8,emocao:'feliz',braco:[o.alvo?null:1.1,1.2]});P(A,n,X,Y,E,{t:t+.5,vira:n==='jaja',emocao:o.ri?'rindo':'feliz',olharX:o.olharX||0,braco:n==='jaja'?[.28,.8]:.8,bolotas:o.bol});if(o.alvo)esfrega(A,...V,G(X,Y,E,o.alvo[0],o.alvo[1],n==='jaja'),t)}
module.exports={titulo:'Fantasminha na praia? 🧴',
descricao:'Saiu creme demais do frasco, e o Fubá e o Jajá ficaram tão branquinhos que um não reconheceu o outro! Ajude a Vovó Tita a achar onde ainda falta espalhar o protetor. Na praia, quem passa o protetor solar é o adulto, sempre longe dos olhos.\n#desenhoinfantil #praia #turmadofubá',
capa:{texto:'QUEM É?',t:14.5},musica:{bpm:116,tom:62,melodia:[0,null,4,7,null,9,7,null,4,5,null,2,4,null,null,null,0,4,null,7,12,null,9,7,5,null,4,2,0,null,null,null],baixo:[0,0,5,7,0,9,5,7]},cenas};
