// O balanço da Pipa: visto de frente. Para frente = perto de quem assiste (e ela vê longe); para trás = longe (e ela esquece).
// O que ela vê fica atrás de quem assiste: só aparece em pistas no balão, até a resposta.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,p)=>a+(b-a)*p,su=p=>{p=cl(p);return p*p*(3-2*p)},mod=(v,n)=>((v%n)+n)%n;
const tr=(c,k,w)=>{c.strokeStyle=k;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke()};
const BY=600,R=760,D=1300,YC=960,ES=.78,GR=1490; // barra, corda, câmera, horizonte, escala, chão
const esc=z=>1/(1-z/D),proj=(y,z)=>YC+(y-YC)*esc(z);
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
})}
// ---- pipoca, carrinho e pistas
const pip=(A,x,y,s,r=0)=>A.grupo(x,y,s,r,()=>{const q=[[-13,3,13],[12,5,13],[0,-12,14],[2,12,11]];for(const k of q)A.circulo(k[0],k[1],k[2],null,9);for(const k of q)A.circulo(...k,'#fffbe9',0);A.circulo(2,1,6,'#ffd873',0)});
const roda=(A,x,y,r,g)=>{A.circulo(x,y,r,'#ffb52e',9);A.circulo(x,y,r*.68,'#fff6dc',7);A.grupo(x,y,1,g,()=>{for(let i=0;i<3;i++){const a=i*PI/3;A.linha([[C(a)*r*.66,S(a)*r*.66],[-C(a)*r*.66,-S(a)*r*.66]],L,8)}});A.circulo(x,y,r*.2,'#e4574c',7)};
// toldo listrado: largura w, altura h, topo em y
function toldo(A,x,y,w,h){const n=6,a=w*.4;for(let i=0;i<n;i++){const u=i/n,v=(i+1)/n,k=i%2?'#fff':'#ff5d73',x0=x-w/2+u*w,x1=x-w/2+v*w;A.poli([[x-a+u*2*a,y],[x-a+v*2*a,y],[x1,y+h],[x0,y+h]],k,8);const c=A.c;c.beginPath();c.moveTo(x0,y+h);c.arc((x0+x1)/2,y+h,w/n/2,PI,0,true);c.closePath();c.fillStyle=k;c.fill();tr(c,L,8)}}
function saquinho(A,x,y,s,r=0){A.grupo(x,y,s,r,()=>{for(const[a,b]of[[-26,-62],[24,-64],[0,-78],[-8,-58],[14,-52]])pip(A,a,b,.95,a);A.poli([[-46,-50],[46,-50],[34,42],[-34,42]],'#fff',8);for(const k of[-1,0,1])A.poli([[k*28-8,-50],[k*28+8,-50],[k*21+6,42],[k*21-6,42]],'#ff5d73',0);A.poli([[-46,-50],[46,-50],[34,42],[-34,42]],null,8)})}
// carrinho de lado, origem no chão; anda = ângulo das rodas; pula = pipocas pulando
function carrinho(A,x,y,s,t,o={}){const c=A.c;c.save();c.globalAlpha*=.18;A.elipse(x,y+4,215*s,26*s,'#000',0);c.restore();A.grupo(x,y-(o.pulo||0),s,0,()=>{
 for(const k of[L,'#9a6b45']){c.beginPath();c.moveTo(-160,-270);c.quadraticCurveTo(-215,-275,-236,-318);tr(c,k,k===L?32:15)}
 for(const k of[-128,128])A.caixa(k-9,-560,18,300,6,'#ffb52e',7);A.caixa(-130,-520,260,235,10,'rgba(214,243,255,.75)',8);
 c.save();c.beginPath();c.rect(-126,-516,252,228);c.clip();for(let f=0;f<4;f++)for(let i=0;i<8;i++)pip(A,-118+i*34+(f%2)*17,-296-f*24-(f===3?8*S(i*2):0),1.05,i+f);
 for(let i=0;i<7;i++){const u=mod(t*1.1+i*.37,1);pip(A,-96+i*32,-385-S(u*PI)*(60+i%3*28),1,t*3+i)}c.restore();A.linha([[-104,-500],[-104,-430]],'#fff',9);
 A.caixa(-160,-290,320,175,18,'#e4574c',9);A.caixa(-160,-290,320,30,12,'#ffd23f',8);saquinho(A,0,-178,.95);A.estrela(-105,-190,24);A.estrela(105,-190,24);
 toldo(A,0,-640,380,78);A.circulo(0,-655,18,'#ffd23f',7);
 roda(A,-92,-72,70,o.anda||0);roda(A,92,-72,70,o.anda||0)})}
const pizza=(A,x,y,r,g)=>A.grupo(x,y,1,g,()=>{A.circulo(0,0,r,'#e0a052',9);A.circulo(0,0,r*.8,'#ffd95a',0);for(let i=0;i<3;i++){const a=i*PI/3;A.linha([[C(a)*r*.8,S(a)*r*.8],[-C(a)*r*.8,-S(a)*r*.8]],'#d98d3a',6)}for(let i=0;i<6;i++){const a=i*PI/3+.52;A.circulo(C(a)*r*.5,S(a)*r*.5,r*.15,'#e4574c',6)}});
function zebra(A,x,y,s,t){A.grupo(x,y,s,S(t*3)*.05,()=>{const c=A.c;for(const d of[-1,1])A.elipse(d*62,-96,24,46,'#fff',8,d*.45);for(let i=0;i<5;i++)A.elipse(-32+i*16,-108-(i===2?14:i%2?8:0),13,34,i%2?'#fff':L,6);A.elipse(0,-20,84,98,'#fff',9);c.save();c.beginPath();c.ellipse(0,-20,80,94,0,0,7);c.clip();for(const d of[-1,1])for(const q of[-72,-30,12])A.poli([[d*92,q-14],[d*92,q+14],[d*52,q+4]],L,0);A.poli([[-13,-120],[13,-120],[0,-64]],L,0);c.restore();A.elipse(0,52,64,46,'#d9c7d6',9);for(const d of[-1,1]){A.circulo(d*32,-20,17,L,0);A.circulo(d*32-5,-26,6,'#fff',0);A.elipse(d*22,44,7,9,L,0)}c.beginPath();c.arc(0,58,22,.3,PI-.3);tr(c,L,7)})}
const PISTA={duas:(A,x,y,t)=>{for(const d of[-1,1])roda(A,x+d*105,y,82,t*2.2)},rodas:(A,x,y,t)=>{for(const d of[-1,1])roda(A,x+d*62,y,56,t*2.2)},toldo:(A,x,y,t,k=1)=>A.grupo(x,y-12,k,S(t*4)*.03,()=>toldo(A,0,-62,360,86)),bolas:(A,x,y,t,k=1)=>{for(let i=0;i<5;i++){const h=abs(S(t*4.4+i*1.1));A.circulo(x+(i-2)*92*k,y+62*k-h*100*k,34*k+3,'#fffbe9',8)}},pizza:(A,x,y,t)=>pizza(A,x,y,102,t*.7),zebra:(A,x,y,t)=>zebra(A,x,y+14,1.02,t),saco:(A,x,y,t)=>saquinho(A,x,y+22,1.55,S(t*4)*.06),duvida:(A,x,y,t)=>A.grupo(x,y+6,1,S(t*4)*.1,()=>A.texto('?',0,0,210,'#ffd23f'))};
// balão de pensamento; k = 0..1 aparecendo; ate = [x,y] perto da cabeça
function balao(A,k,ate,fn,o={}){if(k<=0)return;const x=540,y=o.y||440,rx=o.rx||300,ry=o.ry||138,c=A.c,q=A.quica(k);
 for(let i=0;i<3;i++){const u=(i+.35)/3;A.circulo(lp(ate[0],x+150,u*.95),lp(ate[1],y+ry+14,u),(11+i*8)*cl(k*3-i),'#fff',7)}
 A.grupo(x,y,q,0,()=>{const n=o.rx?18:14,b=[];for(let i=0;i<n;i++){const a=i*2*PI/n;b.push([C(a)*(rx-40),S(a)*(ry-34),62+(i%2)*10])}for(const z of b)A.circulo(...z,null,18);A.elipse(0,0,rx-20,ry-10,'#fff',0);for(const z of b)A.circulo(...z,'#fff',0);fn(0,0)})}
// ---- pracinha
const arv=(A,x,y,s,k='#6cc56b')=>A.grupo(x,y,s,0,()=>{A.caixa(-20,-130,40,135,10,'#a3724a',8);const q=[[0,-235,92],[-78,-170,66],[78,-170,66]];for(const z of q)A.circulo(...z,null,17);for(const z of q)A.circulo(...z,k,0);A.circulo(-30,-262,20,'#8bd985',0);A.circulo(60,-190,14,'#8bd985',0)});
function praca(A,t){A.fundo('campo',t);arv(A,40,1215,.8);arv(A,1010,1230,.9,'#7bcf70');arv(A,730,1165,.42,'#7bcf70');arv(A,420,1170,.38)}
// um personagem sentado no balanço. o.th = ângulo; quem = 'pipa' | 'fuba' | null
const ZX=x=>596+(x-540)*.86,ZY=y=>1520+(y-1500)*.86;
const cab=(th,quem)=>{const z=R*S(th),s=esc(z)*ES;return[ZX(540+110*s),ZY(proj(BY+R*C(th),z)-(quem==='fuba'?640:570)*s)]};
const balanco=(A,t,o)=>A.grupo(596,1520,.86,0,()=>{A.c.translate(-540,-1500);bal(A,t,o)});
function bal(A,t,o){const c=A.c,z=R*S(o.th),s=esc(z),Y=proj(BY+R*C(o.th),z),k=ES*s;
 A.elipse(540,1510,345,112,'#f0d9a4',0);A.elipse(540,1510,295,88,'#f8e6bb',0);
 const pos=(x0,x1,y1)=>{A.linha([[x0,BY],[x1,y1]],L,40);A.linha([[x0,BY],[x1,y1]],'#4aa3e0',23)};
 for(const d of[-1,1])pos(540+d*390,540+d*335,1415);
 c.save();c.globalAlpha=.2;A.elipse(540,lp(GR,proj(GR,z),.4),200*k,26*k,'#000',0);c.restore();
 for(const d of[-1,1]){const p=[[540+d*176,BY],[540+d*225*k,Y+8*k]];A.linha(p,L,18);A.linha(p,'#e9b872',8)}
 A.grupo(540,Y,k,0,()=>{if(o.quem){c.save();c.beginPath();c.rect(-600,-900,1200,902);c.clip();A.personagem(o.quem,0,62,1,{t,braco:o.quem==='fuba'?[-.02,-.02]:[-.05,-.05],...o.e});c.restore()}
  A.caixa(-245,-8,490,42,14,'#ffb52e',9);A.linha([[-205,6],[120,6]],'#ffd884',7);
  if(o.quem){const u=cl((o.th+.25)/.8),yf=lp(118,62,su(u)),kf=lp(.85,1.4,u);if(o.quem==='pipa')for(const d of[-1,1]){A.linha([[d*46,28],[d*52,yf]],L,28);A.linha([[d*46,28],[d*52,yf]],'#ff9f2e',13);A.elipse(d*56,yf+8,42*kf,lp(16,32,u),'#ff9f2e',8);for(const q of[-1,1])A.linha([[d*56+q*13*kf,yf+4],[d*56+q*17*kf,yf+22]],'#d97a14',5)}
   else for(const d of[-1,1]){A.elipse(d*76,yf-28,40,44,'#c98a55',9);A.elipse(d*78,yf+4,48*kf,lp(26,44,u),'#8a5a3a',9);if(u>.4)A.elipse(d*78,yf+8,28*kf,22*u,'#a8734e',0)}}});
 for(const d of[-1,1])pos(540+d*390,540+d*455,1590);
 A.linha([[118,BY],[962,BY]],L,48);A.linha([[118,BY],[962,BY]],'#ff7a59',30);A.linha([[140,BY-6],[940,BY-6]],'#ffa88f',6);for(const d of[-1,1])A.circulo(540+d*176,BY+4,18,'#ffd23f',8)}
// a Vovó Tita fica de pé, do lado de fora, longe do vaivém
const tita=(A,t,o={})=>vovo(A,100,1470,.4,{t,braco:[.8,.8],olharX:.8,...o});
// ida: chega na frente e fica flutuando um pouquinho; volta: o contrário
const ida=t=>t<1.15?lp(-.56,.5,su(t/1.15)):.5+.07*su((t-1.15)/2.4),volta=t=>t<1.15?lp(.57,-.5,su(t/1.15)):-.5-.06*su((t-1.15)/3);
function vai(A,t,e,o){const th=o.th;praca(A,o.T);tita(A,o.T);balanco(A,o.T,{th,quem:o.quem||'pipa',e:{boca:e.boca,...o.e}});if(o.pista)balao(A,(t-o.em)/.45,cab(th,o.quem),(x,y)=>PISTA[o.pista](A,x,y,t))}
const pensa=t=>({olharX:S(t*1.7)*.8,olharY:-.7});
const frente=(fala,pista,T,em,min=3.2)=>({quem:'pipa',fala,min,pausa:.45,sons:[['vup',.1],['plim',em]],desenha(A,t,e){vai(A,t,e,{th:ida(t),T:T+t,pista,em,e:{olharY:-.35,emocao:t>.8&&t<1.35?'surpreso':'feliz'}})}});
// ---- grupo com o carrinho na frente e o balanço lá atrás
function longe(A,T,o){praca(A,T);A.grupo(330,1235,.56,0,()=>{A.c.translate(-540,-1490);bal(A,T,{th:o.th,quem:o.quem,e:o.e});o.fora&&o.fora()});vovo(A,o.vx??830,1290,.46,{t:T,braco:[.7,.7],...o.v})}
const cenas=[
{quem:'pipa',fala:'Eu vi uma coisa lá longe!',min:2.8,pausa:.6,sons:[['vup',.05],['plim',1.1]],desenha(A,t,e){vai(A,t,e,{th:ida(t+.25),T:t,e:{olharY:-.35,emocao:t>.6&&t<1.1?'surpreso':'feliz'}})}},
{quem:'pipa',fala:'Agora eu já esqueci tudo!',min:3.2,pausa:.6,sons:[['vup',.1],['boing',1.1]],desenha(A,t,e){vai(A,t,e,{th:volta(t),T:3+t,pista:'duvida',em:1.1,e:t>1?pensa(t):{olharY:-.2}})}},
{quem:'narrador',fala:'A vovó está de olho. Balance também!',pausa:3.05,sons:[['vup',.1],['vup',3.4]],desenha(A,t,e){const n=Math.max(1,Math.round(e.dur/3.2)),u=t/e.dur*n,th=-.56*C(u*2*PI),f=mod(u,1);praca(A,6+t);tita(A,6+t,{emocao:e.falando&&t<2?'rindo':undefined,braco:[.8,-.8+S(t*8)*.2]});balanco(A,6+t,{th,quem:'pipa',e:{emocao:'rindo'}});
 if(!e.falando&&t>1)A.texto(f<.5?'PARA FRENTE!':'PARA TRÁS!',540,420,150*(f<.5?lp(.8,1.12,su(f*2)):lp(1.12,.8,su(f*2-1))),f<.5?'#ffd23f':'#a8f07a')}},
frente('Olha! Tem duas rodas!','duas',12,1.1),
{quem:'pipa',fala:'Será que era uma pizza?',pausa:2.7,sons:[['vup',.1],['boing',1.1]],desenha(A,t,e){vai(A,t,e,{th:volta(t),T:16+t,pista:'pizza',em:1.1,e:t>1?pensa(t):{}});}},
frente('Pizza não! O teto tem listras!','toldo',22,1.3),
{quem:'pipa',fala:'Já sei! Era uma zebra!',min:3.2,pausa:.6,sons:[['vup',.1],['boing',1.1]],desenha(A,t,e){vai(A,t,e,{th:volta(t),T:26+t,pista:'zebra',em:1.1,e:t>1.9?{emocao:'rindo'}:{}});}},
frente('Zebra não! Tem bolinhas pulando!','bolas',30,1.3),
{quem:'narrador',fala:'O que será que a Pipa viu?',pausa:2.9,sons:[['vup',.1],['pop',.7],['pop',1.2],['pop',1.7]],desenha(A,t,e){const th=volta(t);praca(A,34+t);tita(A,34+t);balanco(A,34+t,{th,quem:'pipa',e:pensa(t)});const k=i=>A.quica((t-.6-i*.5)/.4);balao(A,(t-.3)/.4,cab(th),()=>{A.grupo(-262,0,k(0)*.92,0,()=>PISTA.rodas(A,0,0,t));A.grupo(-22,4,k(1),0,()=>PISTA.toldo(A,0,0,t,.52));A.grupo(236,0,k(2),0,()=>PISTA.bolas(A,0,0,t,.6))},{y:560,rx:440,ry:125});if(!e.falando&&t>1)A.texto('O QUE É?',540,345,150*(1+S(t*5)*.03),'#ffd23f')}},
{quem:'pipa',fala:'É um carrinho de pipoca!',min:3.7,pausa:1,sons:[['plim',.1],['pop',.9],['pop',1.2],['pop',1.5],['pop',1.8],['pop',2.1],['pop',2.4]],desenha(A,t,e){praca(A,38+t);const c=A.c;// o que a Pipa vê: o caminho e o carrinho chegando
 c.beginPath();c.moveTo(500,1150);c.bezierCurveTo(420,1300,120,1500,-60,1920);c.lineTo(1140,1920);c.bezierCurveTo(960,1500,660,1300,580,1150);c.closePath();c.fillStyle='#f3dcab';c.fill();tr(c,'#d9ba7e',9);
 const k=su(t/2.6),s=lp(.3,.86,k),y=lp(1210,1530,k),b=abs(S(t*9))*8*(1-k*.6),an=t<2.5;A.personagem('jaja',540-325*s,y,s*.86,{t,vira:true,andar:an,braco:[.2,-.2],emocao:t>2.7?'rindo':'feliz'});A.personagem('fuba',540+335*s,y,s*.82,{t,andar:an,braco:[.6,-1+S(t*8)*.25],emocao:t>2.7?'rindo':'feliz'});carrinho(A,540,y+10*s,s,t,{anda:k*9,pulo:b})}},
{quem:'pipa',fala:'Espero o balanço parar e desço!',min:4.2,pausa:1.4,sons:[['vup',.1],['tum',1.5],['vup',2.7],['plim',3.2]],desenha(A,t,e){const T=42+t,k=su(t/1.5),dx=-820*(1-k),u=cl((t-2.7)/.5),th=u>0?0:.4*Math.exp(-t*1)*C(t*3.2)*(1-su((t-1.9)/.7));
 longe(A,T,{th,quem:u>0?null:'pipa',e:{boca:e.boca,olharY:.4},v:{olharX:-.6,emocao:t>3.2?'rindo':undefined},fora:u>0?()=>A.personagem('pipa',lp(540,640,su(u)),lp(1408,1560,su(u)),lp(ES,.95,u),{t:T,boca:e.boca,pulo:S(u*PI)*36,braco:u<1?.2:-.7+S(t*8)*.2,emocao:u<1?'feliz':'rindo'}):null});
 const g=t>3.2?'rindo':'feliz';A.personagem('fuba',165+dx,1600,.6,{t:T,andar:k<1,olharX:.6,olharY:-.4,braco:[.8,k<1?.5:-.9+S(t*8)*.2],emocao:g});A.personagem('jaja',480+dx,1600,.6,{t:T,vira:true,andar:k<1,olharY:-.5,braco:k<1?[-.1,-.1]:[.8,-.1],emocao:g});carrinho(A,810+dx,1610,.66,T,{anda:k*12,pulo:k<1?abs(S(t*9))*6:0})}},
{quem:'fuba',fala:'Eu vou pedir uma pipoca!',min:3.2,pausa:.6,sons:[['vup',.1],['plim',1.6]],desenha(A,t,e){vai(A,t,e,{quem:'fuba',th:ida(t),T:50+t,pista:'saco',em:1.6,e:{olharY:-.2}})}},
{quem:'fuba',fala:'Voltei! O que eu ia pedir?',pausa:2.7,sons:[['vup',.1],['boing',1.1]],desenha(A,t,e){vai(A,t,e,{quem:'fuba',th:volta(t),T:54+t,pista:'duvida',em:1.1,e:t>1?pensa(t):{}})}},
{quem:'narrador',fala:'Era pipoca, e tem para todos!',min:4.2,pausa:1.4,sons:[['plim',.1],['pop',.5],['pop',.8],['pop',1.1],['boing',1.5],['pop',1.9],['pop',2.2],['plim',2.6]],desenha(A,t,e){const T=60+t,p=k=>abs(S(t*5.5+k))*18;longe(A,T,{th:0,quem:'fuba',e:{emocao:t>.6?'rindo':'surpreso'},v:{emocao:'rindo'}});A.personagem('pipa',178,1590,.62,{t:T,emocao:'rindo',braco:[.7,.35],pulo:p(0)});A.personagem('jaja',522,1590,.62,{t:T,vira:true,emocao:'rindo',braco:[-.05,.7],pulo:p(1)});carrinho(A,815,1600,.66,t*1.6+3,{});
 saquinho(A,322,1502-p(0),.62,S(t*5)*.08);if(t>2.5)A.texto('FIM!',540,420,210*A.quica((t-2.5)/.6),'#ffd23f')}}];
module.exports={titulo:'O balanço da Pipa esquecida 🍿',
descricao:'Lá na frente, a Pipa vê uma coisa de longe. Quando o balanço volta, ela já esqueceu! Balance o corpo junto, para frente e para trás, siga as pistas e adivinhe o que era. No balanço, sente, segure firme e tenha sempre um adulto por perto; pipoca também é só com o adulto.\n#desenhoinfantil #adivinha #turmadofubá',
capa:{texto:'O QUE É?',t:2.2},musica:{bpm:96,tom:60,melodia:[0,null,4,null,7,null,4,null,9,null,7,null,4,null,null,null,5,null,9,null,7,null,4,null,2,null,4,null,0,null,null,null],baixo:[0,0,9,9,5,0,7,0]},cenas};
