// Contar de dois em dois: a turma pendura as meias aos pares, uma verde fica sozinha e a outra está no pezinho da centopeia Bia, atrás da moita.
// Conta certa: varal = vermelhas 2, amarelas 4, azuis 6 e UMA verde. Na Bia: 5 partes do corpo x 2 pezinhos = 10 (8 meias + 2 sapatos do Jajá).
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,p)=>a+(b-a)*p,su=p=>{p=cl(p);return p*p*(3-2*p)},mod=(v,n)=>((v%n)+n)%n;
const tr=(c,cor,w)=>{c.strokeStyle=cor;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke()};
const COR={r:['#f7505f','#ffd3d8'],y:['#ffcb2e','#fff6cf'],b:['#3f9cf0','#d5ecff'],g:['#35b768','#d3f7dc']};
// ---- meia: origem no meio do elástico, pé para a direita (vira = -1 para a esquerda). ~116 x 172
function meia(A,x,y,s,k,rot=0,vira=1){const c=A.c,[q,cl2]=COR[k];A.grupo(x,y,[s*vira,s],rot,()=>{
 const f=()=>{c.beginPath();c.moveTo(-32,0);c.lineTo(32,0);c.lineTo(32,82);c.quadraticCurveTo(80,92,82,128);c.quadraticCurveTo(82,168,44,168);c.lineTo(4,168);c.quadraticCurveTo(-34,166,-34,118);c.closePath()};
 f();c.fillStyle=q;c.fill();c.save();f();c.clip();A.elipse(80,134,34,46,cl2,0);A.elipse(-28,152,32,34,cl2,0);
 if(k==='r')for(const i of[0,1])A.linha([[-40,50+i*34],[40,50+i*34]],cl2,13);
 if(k==='y')for(const[a,b]of[[-14,48],[14,66],[-12,88],[16,108],[34,142]])A.circulo(a,b,8,cl2,0);
 if(k==='b')A.estrela(2,74,23,cl2);if(k==='b')c.stroke();
 if(k==='g')for(const i of[0,1])A.linha([[-36,60+i*34],[-18,44+i*34],[0,60+i*34],[18,44+i*34],[36,60+i*34]],cl2,9);c.restore();
 f();tr(c,L,9);A.caixa(-37,-8,74,34,10,cl2,8)})}
const sapato=(A,x,y,s,rot=0)=>A.grupo(x,y,s,rot,()=>{const c=A.c;c.beginPath();c.moveTo(38,-88);c.lineTo(-22,-88);c.quadraticCurveTo(-26,-50,-66,-46);c.quadraticCurveTo(-100,-40,-98,-10);c.lineTo(42,-10);c.closePath();c.fillStyle='#ff8a2b';c.fill();tr(c,L,9);A.caixa(-104,-16,152,22,10,'#fff',8);A.elipse(8,-90,34,12,'#a34a1c',7);for(const i of[0,1])A.linha([[-34+i*16,-54-i*14],[-12+i*12,-42-i*16]],'#fff',8)});
// ---- quintal
function quintal(A,t){const c=A.c,g=c.createLinearGradient(0,0,0,1250);g.addColorStop(0,'#86d6fb');g.addColorStop(1,'#f3fbe6');c.fillStyle=g;c.fillRect(0,0,1080,1920);
 for(const[x,y,s,v]of[[150,235,.95,10],[820,300,.7,7]])A.grupo(mod(t*v+x+180,1440)-180,y,s,0,()=>{c.fillStyle='#fff';c.beginPath();c.arc(-70,10,50,0,7);c.arc(0,-20,70,0,7);c.arc(75,10,52,0,7);c.fill();c.fillRect(-75,5,150,57)});
 const m=(y,h,k,f,w)=>{c.beginPath();c.moveTo(0,1920);for(let x=0;x<=1080;x+=30)c.lineTo(x,y+S(x/w+f)*h);c.lineTo(1080,1920);c.fillStyle=k;c.fill()};
 m(985,42,'#c4e9ab',.5,230);for(const[x,y,r,k]of[[70,960,110,'#7ccb74'],[190,1010,80,'#8fd77e'],[950,970,120,'#74c56c'],[1060,1020,90,'#8fd77e']])A.circulo(x,y,r,k,0);
 for(let i=0;i<12;i++){const x=i*98-10;A.poli([[x,1230],[x,1040],[x+39,1000],[x+78,1040],[x+78,1230]],i%2?'#ffe2b8':'#fff0d6',0);c.save();c.globalAlpha=.35;A.poli([[x,1230],[x,1040],[x+39,1000],[x+78,1040],[x+78,1230]],null,6);c.restore()}
 c.save();c.globalAlpha=.9;A.caixa(-20,1090,1120,26,0,'#f2cf9c',0);c.restore();
 c.fillStyle='#8ed67a';c.fillRect(0,1200,1080,720);m(1420,22,'#7fcb6c',2,260);
 for(let i=0;i<26;i++){const x=(i*271)%1060+10,y=1290+(i*167)%560;A.linha([[x-9,y-15],[x,y],[x+9,y-17]],'#68b45a',6)}
 for(let i=0;i<9;i++){const x=(i*251+50)%1080,y=1690+(i*83)%200;for(let k=0;k<5;k++)A.circulo(x+C(k*PI*.4)*15,y+S(k*PI*.4)*15,10,['#fff','#ffb3c7','#ffe27a'][i%3],0);A.circulo(x,y,9,'#ffb020',0)}}
// ---- varal: corda em arco entre dois postes; peças = [tecla, x, salto 0..1, mostra 0..1]
const VY=540,cy=x=>VY+46*(1-((x-540)/500)**2),PX=['r','r','y','y','b','b','g','g'].map((k,i)=>[k,100+((i/2)|0)*250+(i%2)*106]);
const pregador=(A,x,y)=>{A.caixa(x-9,y-24,18,46,6,'#e6a35c',6)};
function varal(A,t,pecas,o={}){for(const x of[20,1060]){A.caixa(x-13,VY-60,26,780,10,'#b97f52',8);A.circulo(x,VY-66,19,'#ff8fa3',7)}
 const p=[];for(let x=20;x<=1060;x+=26)p.push([x,cy(x)]);A.linha(p,L,15);A.linha(p,'#fff',7);
 for(const[k,x,h=0]of pecas){A.grupo(x,cy(x)-h,1,S(t*2.2+x*.01)*.05,()=>meia(A,0,6,.84,k));if(!o.semPreg)pregador(A,x,cy(x)-h)}}
const cesto=(A,x,y,s,rot,frente)=>A.grupo(x,y,s,rot,()=>{if(!frente){A.elipse(0,-150,150,40,'#8a5a34',9);return}const c=A.c,f=()=>{c.beginPath();c.moveTo(-150,-150);c.quadraticCurveTo(0,-90,150,-150);c.lineTo(118,-6);c.quadraticCurveTo(0,22,-118,-6);c.closePath()};f();c.fillStyle='#e2a663';c.fill();c.save();c.clip();for(let j=0;j<4;j++)for(let i=0;i<8;i++)A.caixa(-150+i*42+(j%2)*21,-128+j*36,30,15,6,'#c98a48',0);c.restore();f();tr(c,L,9);c.beginPath();c.moveTo(-150,-150);c.quadraticCurveTo(0,-90,150,-150);tr(c,L,24);c.beginPath();c.moveTo(-150,-150);c.quadraticCurveTo(0,-90,150,-150);tr(c,'#f3c084',11)});
// ---- Bia, a centopeia: cabeça à esquerda, 5 partes, 2 pezinhos em cada. o.calca(i,l) = o que está no pé; o.n = números já contados
const SEG=['#ff9ec4','#ffb877','#ff9ec4','#ffb877','#ff9ec4'];
function bia(A,o){const c=A.c,t=o.t,{hx,xs,y}=o,s=o.s||1,Y=i=>y-168*s-abs(S(t*3+i*.8))*6*s-(o.salto?o.salto(i):0);c.save();c.globalAlpha=.16;A.elipse((hx+xs[4])/2,y+6,(xs[4]-hx)/2+110,20,'#000',0);c.restore();
 {const q=xs.map((x,i)=>[x,Y(i)]);A.linha(q,L,58*s);A.linha(q,'#d9688f',42*s)}
 for(let i=4;i>=0;i--){const x=xs[i],by=Y(i);for(const l of[0,1]){const k=o.calca(i,l),ab=k==='sapato'?56:33,fx=x+(l?ab:-ab)*s,passo=o.anda?Math.max(0,S(t*13+i*1.3+l*PI)):0,fy=y-passo*20*s-(o.salto?o.salto(i):0);
   A.linha([[x+(l?28:-28)*s,by+50*s],[fx,fy-(k?70:14)*s]],L,24*s);A.linha([[x+(l?28:-28)*s,by+50*s],[fx,fy-(k?70:14)*s]],'#d9688f',10*s);
   if(!k)A.elipse(fx-6*s,fy-11*s,25*s,15*s,'#d9688f',7);else if(k==='sapato')sapato(A,fx+10*s,fy,.78*s);else meia(A,fx+6*s,fy-88*s,.52*s,k,0,-1)}
  A.circulo(x,by,78*s,SEG[i],9);c.save();c.globalAlpha=.5;A.elipse(x-30*s,by-44*s,20*s,11*s,'#fff',0,-.5);c.restore();
  if(o.n&&o.n(i)>0)A.texto(String(i*2+2),x,by+6*s,96*s*A.quica(o.n(i)),'#fff')}
 // cabeça
 A.grupo(hx,y-205*s-(o.salto?o.salto(0):0)+S(t*3)*4,s,(o.giro||0)+S(t*2)*.03,()=>biaCabeca(A,o))}
function biaCabeca(A,o){const c=A.c,t=o.t;for(const l of[-1,1]){c.beginPath();c.moveTo(l*38,-80);c.quadraticCurveTo(l*46,-130,l*72+S(t*4+l)*6,-150);tr(c,L,20);c.beginPath();c.moveTo(l*38,-80);c.quadraticCurveTo(l*46,-130,l*72+S(t*4+l)*6,-150);tr(c,'#ff7fae',8);A.circulo(l*72+S(t*4+l)*6,-154,17,'#ffd23f',7)}
 A.circulo(0,0,100,'#ffb3d1',9);for(const l of[-1,1]){const X=l*37,ri=o.emo==='rindo',pi=t%3.3<.13;if(ri||pi){c.beginPath();c.arc(X,-8,21,PI,2*PI);tr(c,L,9)}else{A.circulo(X,-14,30,'#fff',7);A.circulo(X+(o.olharX||0)*9,-14+(o.olharY||0)*9,18,L,0);A.circulo(X+(o.olharX||0)*9-6,-20+(o.olharY||0)*9,6,'#fff',0)}A.elipse(l*70,26,17,11,'#ff7f9f',0)}
 const b=o.boca||0;if(b>.08){A.elipse(0,40,25,8+b*24,'#a3324a',7)}else{c.beginPath();c.arc(0,22,24,PI*.15,PI*.85);tr(c,L,8)}}
// ---- moita comprida
const moita=(A,t)=>{for(const[x,y,r]of[[420,1330,120],[560,1260,150],[730,1230,170],[900,1270,150],[1040,1340,130]])A.circulo(x,y,r,L,18);const b=[[420,1330,120],[560,1260,150],[730,1230,170],[900,1270,150],[1040,1340,130]];A.caixa(312,1330,860,190,60,'#4fae58',9);for(const[x,y,r]of b)A.circulo(x,y,r,'#4fae58',0);A.caixa(318,1336,850,176,56,'#4fae58',0);for(const[x,y,r]of b)A.circulo(x-r*.25,y-r*.25,r*.52,'#62c065',0);for(let i=0;i<13;i++){const x=375+(i*157)%680,y=1240+(i*83)%230;for(let k=0;k<5;k++)A.circulo(x+C(k*PI*.4)*12,y+S(k*PI*.4)*12,9,i%2?'#fff':'#ffb3c7',0);A.circulo(x,y,8,'#ffb020',0)}};
// ---- contagem no varal
const placaN=(A,s,x,y,u)=>u>0&&A.texto(s,x,y,150*A.quica(u),'#ffe45e');
const abre=(t,v=6,h=20)=>abs(S(t*v))*h;
const trio=(A,t,y,s,f={},j={},p={})=>{A.personagem('fuba',180,y,s,{t,...f});A.personagem('jaja',500,y,s*.97,{t:t+2,...j});A.personagem('pipa',860,y,s*.97,{t:t+1,...p})};
const TRES=PX.slice(0,7),VAZIO=[];
const ORD=['g','r','y','b'];const veste=(i,l)=>i<4?ORD[i]:null;
const XS=i=>300+i*158;const xsN=[0,1,2,3,4].map(XS);
const PASSO=.78;
const cenas=[
// 1. gancho: o cesto dá um pulo e as meias voam (7: duas vermelhas, duas amarelas, duas azuis e só uma verde)
{quem:'jaja',fala:'Quantas meias misturadas neste cesto!',pausa:.3,min:3.6,sons:[['boing',.05],['pop',.25],['pop',.45],['pop',.65],['boing',1.8],['pop',2],['pop',2.2]],desenha(A,t,e){quintal(A,e.T);const u=mod(t,1.8)/1.8,h=S(cl(u*4)*PI)*60;
 cesto(A,540,1690-h,1.5,S(t*9)*.05,0);[['r',-1.25,1],['b',-.8,.72],['y',-.35,1.05],['g',.02,.86],['b',.4,1.12],['r',.82,.76],['y',1.25,.98]].forEach(([k,d,v],i)=>{const q=cl((u-.06-i*.012)/.86);if(q>0&&q<1){const x=540+d*330*S(q*PI/2*1.25),y=1420-S(q*PI)*900*v;meia(A,x,y,1.05,k,q*5*(i%2?1:-1)+i)}});
 A.personagem('fuba',175,1370,.66,{t,emocao:'surpreso',olharX:.6,olharY:-.8,braco:-.5});A.personagem('pipa',870,1370,.66,{t:t+1,emocao:'rindo',braco:-.4+S(t*10)*.2});A.personagem('jaja',540,1570,1.02,{t,boca:e.boca,olharX:S(t*4)*.8,olharY:-.6,emocao:'feliz',braco:[-.55+S(t*14)*.2,-.55-S(t*14)*.2],giro:S(t*9)*.03});cesto(A,540,1690-h,1.5,S(t*9)*.05,1)}},
// 2. duas iguais = dupla
{quem:'fuba',fala:'Cada meia tem a sua dupla!',pausa:.3,min:3.3,sons:[['vup',.3],['boing',1.2],['plim',1.3]],desenha(A,t,e){quintal(A,e.T);const k=su((t-.2)/1),p=t>1.25?abre(t-1.25,6,46):0;A.personagem('fuba',540,1640,1.15,{t,boca:e.boca,olharY:-.5,braco:-.75});
 for(const l of[0,1])meia(A,lp(l?940:70,l?585:400,k),500-S(k*PI)*70-p,1.5,'r',lp(l?1.2:-1.2,0,k)+(k>=1?S(t*8)*.05:0));if(t>1.25)for(let i=0;i<6;i++)A.estrela([190,250,170,880,840,915][i],[480,640,760,470,640,760][i],22+8*S(t*6+i),'#ffd23f',t);if(t>1.3)A.texto('DUPLA!',540,350,170*A.quica((t-1.3)/.45),'#ffd23f')}},
// 3. olhos
{quem:'fuba',fala:'Os meus olhos também são uma dupla!',pausa:.3,min:3.4,sons:[['pop',1],['pop',1.6],['plim',2.1]],desenha(A,t,e){quintal(A,e.T);const s=2.05,y=1800;A.personagem('fuba',540,y,s,{t,boca:e.boca,olharX:S(t*3)*.8,pisca:false});[-88,88].forEach((d,i)=>{const u=t-1-i*.6;if(u>0){const c=A.c,r=88*A.quica(u/.4);c.save();c.beginPath();c.arc(540+d*s,y-468*s,Math.max(r,.1),0,7);tr(c,'#fff',20);c.beginPath();c.arc(540+d*s,y-468*s,Math.max(r,.1),0,7);tr(c,i?'#3f9cf0':'#f7505f',11);c.restore()}});if(t>2.05)A.texto('2 OLHOS',540,390,180*A.quica((t-2.05)/.4),'#ffd23f')}},
// 4. pergunta: asas
{quem:'narrador',fala:'Quantas asas a Pipa tem?',pausa:2.8,sons:[['vup',.2],['pop',2.5]],desenha(A,t,e){quintal(A,e.T);A.personagem('pipa',540,1620,1.5,{t,braco:.55+S(t*3)*.12,olharY:-.1,pulo:0});if(!e.falando&&t>1)A.texto('QUANTAS?',540,410,175*(1+S(t*5)*.03),'#fff')}},
// 5. duas asas
{quem:'pipa',fala:'Tenho duas asas, outra dupla!',pausa:.3,min:3.4,sons:[['vup',.4],['vup',.8],['plim',1.2],['vup',1.7],['vup',2.2]],desenha(A,t,e){quintal(A,e.T);const f=S(t*13)*.55;A.personagem('pipa',540,1640,1.4,{t,boca:e.boca,braco:-.25+f,pulo:60+S(t*13)*26});for(const l of[-1,1])for(let i=0;i<2;i++)A.linha([[540+l*(395+i*50),1200+i*40],[540+l*(405+i*52),1300+i*40]],'#fff',14);if(t>.95)A.texto('2 ASAS',540,410,190*A.quica((t-.95)/.4),'#ffd23f')}},
// 6. contagem 1: 2, 4, 6 no varal e a sétima, sozinha
{quem:'narrador',fala:'Vamos contar de dois em dois!',pausa:3,sons:[['pop',.1]],desenha(A,t,e){const u=t-(e.dur-2.85),n=u<0?0:Math.min(3,Math.floor(u/.9)+1),f=u-(n-1)*.9;quintal(A,e.T);const pul=i=>n===i+1&&f<.45?S(f/.45*PI)*34:0;varal(A,t,TRES.map(([k,x],i)=>[k,x,pul((i/2)|0)]));
 [2,4,6].forEach((v,i)=>{if(n>i)placaN(A,String(v),145+i*252,855,(u-i*.9)/.35)});const p=n&&f<.5?S(f/.5*PI)*40:0;trio(A,t,1620,.8,{olharY:-.9,braco:-.4,pulo:p},{olharY:-.9,braco:-.4,pulo:p},{olharY:-.9,braco:-.3,pulo:p})}},
// 7. sobrou uma
{quem:'jaja',fala:'Só tem uma meia verde aqui!',pausa:.3,min:3.3,sons:[['boing',.4],['pop',1.6]],desenha(A,t,e){quintal(A,e.T);const c=A.c;varal(A,t,TRES.map(([k,x],i)=>[k,x,i===6?abre(t,5,26):0]));const x=PX[7][1];c.save();c.setLineDash([16,16]);c.globalAlpha=.9;A.caixa(x-46,cy(x)+4,100,160,26,null,8);c.setLineDash([]);c.restore();if(t>.6)A.texto('?',x+4,cy(x)+88,120*A.quica((t-.6)/.4),'#fff');
 A.personagem('fuba',165,1560,.76,{t,olharX:.8,olharY:-.8,emocao:'surpreso'});A.personagem('pipa',865,1560,.76,{t:t+1,olharX:.2,olharY:-.9});A.personagem('jaja',505,1680,.95,{t,boca:e.boca,olharX:.6,olharY:-.9,braco:[.5,-1]})}},
// 8. pergunta: onde está? A pontinha aparece ao lado da moita
{quem:'narrador',fala:'Onde está a outra meia verde?',pausa:2.8,sons:[['pop',.1],['vup',2.7]],desenha(A,t,e){quintal(A,e.T);const m=S(t*7)*(mod(t,1.6)<.8?1:0);A.personagem('pipa',880,1230,.72,{t,olharX:S(t*2),olharY:-.6});escondida(A,t,m);moita(A,t);A.personagem('fuba',165,1290,.62,{t,olharX:S(t*2.3)*.9,olharY:-.7,braco:[-.8,.6]});A.personagem('jaja',640,1850,.8,{t:t+1,olharX:S(t*2.6)*.9,olharY:.7,braco:[-.6,.6]});if(!e.falando&&t>1)A.texto('ONDE ESTÁ?',540,410,160*(1+S(t*5)*.03),'#fff')}},
// 9. atrás da moita tem alguém
{quem:'fuba',fala:'Achei a meia atrás da moita!',pausa:.3,min:3.6,sons:[['tum',.2],['tum',.5],['vup',2.2],['boing',2.45],['plim',2.8]],desenha(A,t,e){quintal(A,e.T);const h=t>2.3?A.quica((t-2.3)/.6):0,su2=t>2.45;if(h>0)A.grupo(700,lp(1330,985,h),1.5,S(t*3)*.05,()=>biaCabeca(A,{t,olharX:-.7,olharY:.5}));escondida(A,t,S(t*9));moita(A,t);const k=su(t/.9);A.personagem('fuba',lp(330,500,k),1850,.9,{t,boca:e.boca,andar:k<1,olharX:su2?.4:-.9,olharY:su2?-.8:.3,emocao:su2&&!e.falando?'surpreso':'feliz',braco:su2?-.7:[-.2,.6],pulo:su2?S(cl((t-2.45)/.4)*PI)*60:0});A.personagem('jaja',850,1840,.7,{t,olharX:su2?-.3:-.8,olharY:su2?-1:0,emocao:su2?'surpreso':'feliz',braco:su2?-.7:.5})}},
// 10. Bia: um pezinho com meia e nove sem
{quem:'bia',fala:'Eu estava com frio nos pezinhos!',pausa:.3,min:3.4,sons:[['pop',.2],['plim',1.6]],desenha(A,t,e){quintal(A,e.T);varal(A,t,TRES);trio(A,t,1290,.66,{olharX:.3,olharY:.8},{olharX:.3,olharY:.8,braco:.3},{olharY:.8});const tre=S(t*42)*3;bia(A,{t,hx:135+tre,xs:xsN.map(x=>x+tre),y:1660,s:.98,boca:e.boca,olharY:-.1,calca:(i,l)=>i===0&&l===0?'g':null})}},
// 11. as meias voam do varal para os pezinhos
{quem:'pipa',fala:'Então pode usar as nossas meias!',pausa:.3,min:3.75,sons:[...[0,1,2,3,4,5,6].flatMap(i=>[['vup',1.1+i*.32],['pop',1.55+i*.32]])],desenha(A,t,e){quintal(A,e.T);const al=[['g',0,1],['r',1,0],['r',1,1],['y',2,0],['y',2,1],['b',3,0],['b',3,1]],de=[6,0,1,2,3,4,5],q=i=>cl((t-1.1-i*.32)/.45);varal(A,t,TRES.filter((p,j)=>q(de.indexOf(j))<=0));
 const voa=tras=>al.forEach(([k,i,l],j)=>{const u=q(j);if(u>0&&u<1){const x0=TRES[de[j]][1],x1=xsN[i]+(l?33:-33),y=lp(cy(x0)+6,1574,u*u);if(y<1240===tras)meia(A,lp(x0,x1,u)+S(u*PI)*30,y,lp(.84,.51,u),k,u*2*PI,-1)}});voa(true);
 trio(A,t,1290,.66,{olharY:.5,braco:-.3},{olharY:.5,braco:-.3},{boca:e.boca,braco:-.5+S(t*8)*.2,olharY:.2});bia(A,{t,hx:135,xs:xsN,y:1660,s:.98,emo:t>1.4?'rindo':'feliz',calca:(i,l)=>{if(i===0&&l===0)return'g';const j=al.findIndex(a=>a[1]===i&&a[2]===l);return j>=0&&q(j)>=1?al[j][0]:null}});voa(false)}},
// 12. contagem 2: 2, 4, 6, 8
{quem:'narrador',fala:'Agora conte de dois em dois!',pausa:3.4,sons:[['pop',.1]],desenha(A,t,e){const u=t-(e.dur-3.3),n=i=>i<4?(u-i*PASSO)/.35:0;quintal(A,e.T);varal(A,t,VAZIO);trio(A,t,1290,.66,{olharY:.8},{olharY:.8},{olharY:.8});const k=u<0?-1:Math.min(3,Math.floor(u/PASSO));bia(A,{t,hx:135,xs:xsN,y:1660,s:.98,calca:veste,n,salto:i=>i===k&&u-k*PASSO<.4?S((u-k*PASSO)/.4*PI)*24:0,olharX:.6});if(k>=0)A.texto(String(k*2+2),540,390,240*A.quica((u-k*PASSO)/.35),'#ffe45e')}},
// 13. e dez com os sapatos do Jajá
{quem:'jaja',fala:'Nos dois últimos, os meus sapatos!',pausa:.3,min:3.7,sons:[['vup',1.5],['tum',2.1],['tum',2.4],['plim',2.7]],desenha(A,t,e){quintal(A,e.T);varal(A,t,VAZIO);if(t>2.6)A.confete(t,26);A.personagem('fuba',180,1290,.66,{t,olharX:.6,olharY:.8,emocao:t>2.6?'rindo':'feliz',pulo:t>2.6?abre(t):0});A.personagem('pipa',478,1290,.64,{t:t+1,olharX:.5,olharY:.8,emocao:t>2.6?'rindo':'feliz',pulo:t>2.6?abre(t+.2):0});
 A.personagem('jaja',840,1290,.7,{t,boca:e.boca,olharY:t>1.5?.9:0,braco:t<1.5?-.35:.5});const q=l=>cl((t-1.5-l*.3)/.6);bia(A,{t,hx:135,xs:xsN,y:1660,s:.98,calca:(i,l)=>i<4?ORD[i]:q(l)>=1?'sapato':null,n:i=>i<4?9:(t-2.6)/.4,olharX:.8,olharY:t<2.6?-.3:0,emo:t>2.8?'rindo':'feliz',salto:i=>i===4&&t>2.6?S(cl((t-2.6)/.4)*PI)*30:0});
 for(const l of[0,1]){const u=q(l);if(u<1){const x0=835+(l?115:-115),x1=xsN[4]+(l?56:-56)+10;sapato(A,lp(x0,x1,su(u*1.9)),lp(1150,1660,u*u)-S(u*PI)*40,.78,S(u*PI)*.4)}}if(t>2.6)A.texto('10!',540,390,260*A.quica((t-2.6)/.4),'#ffe45e')}},
// 14. piada: os sapatos são pesados. A frente anda, o corpo estica... e a ponta chega num pulo só
{quem:'bia',fala:'Agora estou quentinha da cabeça aos pés!',pausa:.3,min:5,sons:[['tum',.4],['tum',.8],['tum',1.2],['vup',2.3],['boing',2.75],['plim',3.7],['pop',4.2]],desenha(A,t,e){quintal(A,e.T);varal(A,t,VAZIO);const f=t>3.1;if(f)A.confete(t,34);const es=su((t-.2)/2),vo=cl((t-2.3)/.45),hx=lp(430,112,es),rx=lp(lp(930,985,es),762,su(vo)),z=lp(lp(.98,.84,es),.95,vo),b=t>2.75?Math.exp(-(t-2.75)*4)*S((t-2.75)*20)*26:0;
 const o=(k)=>f?{emocao:'rindo',braco:-.6,pulo:abre(t+k,6,34)}:{olharX:0,olharY:.8,emocao:t>1.7?'surpreso':'feliz'};trio(A,t,1290,.66,o(0),o(.3),o(.6));
 const x0=hx+lp(lp(120,142,es),130,vo),xs=[0,1,2,3,4].map(i=>lp(x0,rx+b,i/4));bia(A,{t,hx,xs,y:1660,s:z,boca:e.boca,anda:t<2.2,emo:f&&!e.falando?'rindo':'feliz',olharX:t>1.4&&t<2.4?.8:0,calca:(i,l)=>i<4?ORD[i]:'sapato',salto:i=>(vo>0&&vo<1&&i>=3?S(vo*PI)*(i===4?150:60):0)+(f&&!e.falando?abre(t-i*.08,5,22):0)});if(t>3.7)A.texto('FIM!',540,390,240*A.quica((t-3.7)/.45),'#ffd23f')}}];
// a pontinha da meia (e do pezinho) ao lado da moita
function escondida(A,t,m){A.grupo(262,1512,1.15,m*.08,()=>{A.linha([[95,-190],[28,-150]],L,32);A.linha([[95,-190],[28,-150]],'#d9688f',16);meia(A,22,-160,.95,'g',0,-1)})}
module.exports={titulo:'Contar de dois em dois com meias 🧦',
descricao:'As meias da turma andam em dupla: dois, quatro, seis... e uma meia verde ficou sozinha! Chame um adulto para brincar junto, ajude a procurar o par e conte de dois em dois até oito com a centopeia Bia. No final, ela chega a dez com um par de sapatos bem pesado.\n#desenhoinfantil #contar #turmadofubá',
capa:{texto:'2, 4, 6, 8!',t:44},musica:{bpm:116,tom:60,melodia:[0,null,0,4,7,null,7,null,9,null,9,7,4,null,null,null,5,null,5,9,7,null,4,null,2,4,2,-1,0,null,null,null],baixo:[0,0,5,0,5,0,7,0]},cenas};
