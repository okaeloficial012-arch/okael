// O banco pintado: a criança vê a tinta fresca antes de todo mundo e avisa "não senta!". Cada um sai com listras de uma cor.
// Banco com três lugares: vermelho (Fubá), amarelo (Pipa) e azul (Jajá). As ripas do encosto carimbam as listras nas costas.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,p)=>a+(b-a)*p,su=p=>{p=cl(p);return p*p*(3-2*p)},mod=(v,n)=>((v%n)+n)%n;
const tr=(c,cor,w)=>{c.strokeStyle=cor;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke()};
const COR={fuba:'#f7404f',pipa:'#ffd52e',jaja:'#2f8df0'},LUGAR={fuba:240,pipa:540,jaja:840},AS=1306; // AS = altura do assento
// ---- pracinha com ipês
const ipe=(A,x,y,s,k,k2,t)=>A.grupo(x,y,s,S(t*.9+x)*.012,()=>{const c=A.c;c.beginPath();c.moveTo(-26,0);c.quadraticCurveTo(-10,-150,-60,-260);c.lineTo(-20,-250);c.lineTo(0,-200);c.lineTo(34,-262);c.lineTo(66,-250);c.quadraticCurveTo(14,-140,28,0);c.closePath();c.fillStyle='#8f6448';c.fill();tr(c,L,8);
 const b=[[-120,-300,78],[-50,-380,92],[60,-385,90],[130,-300,76],[0,-290,96]];for(const q of b)A.circulo(...q,k,16);for(const q of b)A.circulo(q[0],q[1],q[2]-1,k,0);for(let i=0;i<16;i++){const a=i*2.4,r=26+i*9;A.circulo(C(a)*r*1.05,-335+S(a)*r*.55,13,i%2?k2:'#fff',0)}});
function parque(A,t){const c=A.c,g=c.createLinearGradient(0,0,0,1150);g.addColorStop(0,'#79cdf6');g.addColorStop(1,'#e8f9ff');c.fillStyle=g;c.fillRect(0,0,1080,1920);
 for(const[x,y,s,v]of[[220,250,1,11],[900,520,.75,8]])A.grupo(mod(t*v+x+160,1400)-160,y,s,0,()=>{c.fillStyle='#fff';c.beginPath();c.arc(-70,10,50,0,7);c.arc(0,-20,70,0,7);c.arc(75,10,52,0,7);c.fill();c.fillRect(-75,5,150,57)});
 const m=(y,h,k,f,w)=>{c.beginPath();c.moveTo(0,1920);for(let x=0;x<=1080;x+=30)c.lineTo(x,y+S(x/w+f)*h);c.lineTo(1080,1920);c.fillStyle=k;c.fill()};
 m(930,45,'#b9e6a4',.6,240);m(1040,18,'#98d885',2,300);
 ipe(A,95,1130,1.05,'#ff9cc2','#ffd0e2',t);ipe(A,985,1130,1.12,'#ffd24a','#fff0ae',t+2);ipe(A,560,1070,.62,'#ff9cc2','#ffd0e2',t+1);
 for(let i=0;i<12;i++)A.circulo(i*100-10,1200,62,i%2?'#74c56c':'#83d079',0);
 c.fillStyle='#8fd77e';c.fillRect(0,1205,1080,720);c.beginPath();c.ellipse(540,1610,760,235,0,0,7);c.fillStyle='#f0ddbb';c.fill();c.strokeStyle='#d9c094';c.lineWidth=9;c.stroke();
 for(let i=0;i<20;i++){const x=(i*263)%1040+20,y=1470+(i*89)%300;A.elipse(x,y,10+i%3*4,5,i%2?'#e2caa0':'#f9ecd2',0)}
 for(let i=0;i<8;i++){const x=(i*277+60)%1080,y=1845+(i*37)%60;for(let k=0;k<5;k++)A.circulo(x+C(k*PI*.4)*13,y+S(k*PI*.4)*13,9,['#fff','#ffb3c7','#ffe27a'][i%3],0);A.circulo(x,y,8,'#ffb020',0)}
 for(let i=0;i<7;i++){const y=mod(i*271+t*55,1100)+700,x=(i<4?40+i*70:800+i*42)+S(t*1.3+i)*35;if(y<1600)A.elipse(x,y,11,7,i<4?'#ff9cc2':'#ffd24a',0,t+i)}}
// ---- banco. pint = 0..1 quanto do amarelo já foi pintado; marca = quem já sentou (sobra menos tinta ali)
function banco(A,t,o={}){const c=A.c,mk=o.marca||'';A.elipse(540,1500,500,34,'rgba(80,60,40,.18)',0);
 for(const x of[90,390,690,990]){A.caixa(x-14,930,28,560,12,'#5b5570',8)}
 const ripa=(x,y,h,q,n,i)=>{A.caixa(x+8,y,284,h,14,q,8);c.save();c.globalAlpha=.55;A.caixa(x+26,y+10,150-i*22,9,5,'#fff',0);c.restore();if(mk.includes(n)){c.save();c.globalAlpha=.5;A.caixa(x+60,y+8,180,h-16,16,'#fff3dd',0);c.restore()}};
 [['fuba',90],['pipa',390],['jaja',690]].forEach(([n,x])=>{const q=COR[n],m=n[0];for(let i=0;i<3;i++)ripa(x,955+i*92,68,q,m,i);
  if(n==='pipa'&&o.pint!=null&&o.pint<1){const w=276*(1-o.pint);A.caixa(x+12+276-w,959,w,60,8,'#d8a878',0)}
  A.poli([[x+6,1262],[x+294,1262],[x+296,1312],[x+4,1312]],q,8);if(mk.includes(m)){c.save();c.globalAlpha=.5;A.elipse(x+150,1287,105,17,'#fff3dd',0);c.restore()}A.caixa(x+2,1310,296,48,10,q,8);
  // pinguinhos escorrendo
  [[50,30],[130,18],[225,36]].forEach(([d,h],i)=>{const e=h+10*S(t*1.1+i+x);c.beginPath();c.moveTo(x+d-11,1354);c.lineTo(x+d-9,1354+e);c.arc(x+d,1354+e,10,PI,0,true);c.lineTo(x+d+11,1354);c.closePath();c.fillStyle=q;c.fill()});});
 for(const x of[90,390,690,990])A.caixa(x-12,1352,24,142,8,'#5b5570',8);
 for(const x of[90,990])A.linha([[x,1130],[x,1262]],'#5b5570',18)}
// ---- placa no chão, na frente do banco
function placa(A,t,o={}){const z=o.z||1;A.grupo(o.x??650,o.y??1730,z,(o.mexe?S(t*16)*.05:0)+(o.rot||0),()=>{A.elipse(0,2,200,20,'rgba(80,60,40,.2)',0);A.linha([[-120,-60],[-150,0]],L,26);A.linha([[-120,-60],[-150,0]],'#a9764c',13);A.linha([[120,-60],[150,0]],L,26);A.linha([[120,-60],[150,0]],'#a9764c',13);
 A.caixa(-205,-268,410,226,24,'#fff7e2',11);A.caixa(-188,-251,376,192,16,null,6);A.texto('TINTA',0,-189,82,'#ffd23f');A.texto('FRESCA',0,-98,82,'#ffd23f')})}
// ---- costas da turma, com as listras do banco. k = 0..1 listras aparecendo
const faixa=(A,ys,w,h,cores)=>ys.forEach((y,i)=>{const c=A.c,q=Array.isArray(cores)?cores[i]:cores;c.beginPath();c.moveTo(-w,y-h/2+3);c.bezierCurveTo(-w*.4,y-h/2-6,w*.3,y-h/2+7,w,y-h/2-2);c.lineTo(w,y+h/2+2);c.bezierCurveTo(w*.4,y+h/2-7,-w*.3,y+h/2+7,-w,y+h/2-3);c.closePath();c.fillStyle=q;c.fill();c.save();c.globalAlpha*=.45;A.linha([[-w*.45,y-h*.18],[w*.1,y-h*.14]],'#fff',6);c.restore()});
const corpo=(A,x,y,rx,ry,cor,fn)=>{const c=A.c;A.elipse(x,y,rx,ry,cor);c.save();c.beginPath();c.ellipse(x,y,rx-4,ry-4,0,0,7);c.clip();fn();c.restore();A.elipse(x,y,rx,ry,null)};
const bra=(A,x,y,l,a,cor)=>A.grupo(l*x,y,1,l*a,()=>A.elipse(l*62,0,68,27,cor));
function costas(A,nome,x,y,s,o={}){const c=A.c,t=o.t||0,b=Array.isArray(o.braco)?o.braco:[o.braco??.7,o.braco??.7],q=COR[nome],r=1+S(t*3)*.012;c.save();c.globalAlpha*=.18;A.elipse(x,y+6,190*s,30*s,'#000',0);c.restore();
 A.grupo(x,y-(o.pulo||0),[s/r,s*r],o.giro||0,()=>{
  if(nome==='fuba'){A.elipse(-75,-20,52,28,'#8a5a3a');A.elipse(75,-20,52,28,'#8a5a3a');corpo(A,0,-190,168,178,'#c98a55',()=>faixa(A,[-255,-182,-109],175,44,q));A.elipse(0,-46,26,20,'#a86c40',8);bra(A,130,-235,-1,b[0],'#c98a55');bra(A,130,-235,1,b[1],'#c98a55');
   A.circulo(-128,-560,38,'#a86c40');A.circulo(128,-560,38,'#a86c40');A.caixa(-172,-580,344,285,125,'#c98a55');for(const[a,h]of[[-44,22],[0,34],[44,22]])A.linha([[a,-334-h],[a,-334]],'#a86c40',9);A.circulo(0,-600,36,'#ff9f2e',8);A.elipse(-22,-640,24,11,'#58b84b',6,.5)}
  else if(nome==='jaja'){A.elipse(-70,-18,52,27,'#3d9a45');A.elipse(70,-18,52,27,'#3d9a45');corpo(A,0,-185,142,172,'#5fcb62',()=>faixa(A,[-268,-200,-132],150,42,q));bra(A,112,-240,-1,b[0],'#5fcb62');bra(A,112,-240,1,b[1],'#5fcb62');
   c.beginPath();c.moveTo(-58,-62);c.quadraticCurveTo(-30,-112,40,-98);c.quadraticCurveTo(170,-92,262,-190+S(t*5)*20);c.quadraticCurveTo(270,-20,60,-14);c.quadraticCurveTo(-40,-6,-58,-62);c.closePath();c.fillStyle='#53b956';c.fill();tr(c,L,9);for(const[a,d]of[[60,-88],[125,-98],[186,-124]])A.poli([[a-20,d-6],[a+4,d-38],[a+24,d-10]],'#3d9a45',6);
   A.circulo(-76,-560,56,'#5fcb62');A.circulo(76,-560,56,'#5fcb62');A.caixa(-178,-462,356,142,70,'#5fcb62');A.caixa(-150,-560,300,200,85,'#5fcb62');A.caixa(-140,-430,280,96,48,'#5fcb62',0);for(let i=0;i<4;i++)A.poli([[-26,-500+i*46],[0,-540+i*46],[26,-500+i*46]],'#3d9a45',7)}
  else{for(const l of[-45,45])A.linha([[l,-70],[l,-12]],'#ff9f2e',17);A.elipse(-55,-10,40,15,'#ff9f2e',7);A.elipse(55,-10,40,15,'#ff9f2e',7);corpo(A,0,-225,150,178,'#39406b',()=>faixa(A,[-270,-198,-126],158,42,q));for(const i of[-1,1,0])A.grupo(i*24,-70,1,-i*.25,()=>A.elipse(0,14,22,48,'#4d568c',7));bra(A,120,-250,-1,b[0],'#4d568c');bra(A,120,-250,1,b[1],'#4d568c');
   A.grupo(-6,0,1,0,()=>{c.beginPath();c.moveTo(60,-450);c.quadraticCurveTo(235,-440,232,-300);c.quadraticCurveTo(205,-345,60,-345);c.closePath();c.fillStyle='#ff9f2e';c.fill();tr(c,L,9);c.beginPath();c.moveTo(165,-424);c.quadraticCurveTo(235,-400,232,-300);c.quadraticCurveTo(205,-341,165,-345);c.closePath();c.fillStyle=L;c.fill()});
   for(let i=-1;i<2;i++)A.elipse(i*26,-565,13,40,'#39406b',7,i*.5);A.circulo(0,-440,136,'#39406b');A.c.beginPath();A.c.arc(0,-440,104,PI*1.12,PI*1.42);tr(A.c,'#5a64a0',12)}})}
// vira de costas: g = 0 de frente .. 1 de costas
const gira=(A,nome,x,y,s,o,g)=>{const k=C(PI*cl(g));A.grupo(x,y,[Math.max(.16,abs(k)),1],0,()=>k>0?(nome==='tita'?vovo:(a,X,Y,Z,O)=>a.personagem(nome,X,Y,Z,O))(A,0,0,s,o):nome==='tita'?vovoCostas(A,0,0,s,o):costas(A,nome,0,0,s,o))};
// ---- Vovó Tita, a tartaruga adulta (mesma dos outros episódios)
const V='#7fcdb8';
const chapeu=A=>{const c=A.c;A.elipse(0,-545,222,42,'#ffdf8a');c.beginPath();c.moveTo(-122,-552);c.bezierCurveTo(-118,-690,118,-690,122,-552);c.quadraticCurveTo(0,-528,-122,-552);c.closePath();c.fillStyle='#ffe9a8';c.fill();tr(c,L,9);c.beginPath();c.moveTo(-118,-574);c.quadraticCurveTo(0,-546,118,-574);c.strokeStyle='#ff7aa8';c.lineWidth=26;c.lineCap='butt';c.stroke()};
const casco=A=>{A.elipse(0,-235,198,208,'#a8743f',9);for(let i=0;i<10;i++){const a=i*PI/5+.3;A.elipse(C(a)*172,-235+S(a)*182,20,15,'#c99556',0,a)}};
function vovo(A,x,y,s,o={}){const c=A.c,t=o.t||0,b=Array.isArray(o.braco)?o.braco:[o.braco??.7,o.braco??.7],resp=1+S(t*2.6)*.01;c.save();c.globalAlpha*=.18;A.elipse(x,y+6,205*s,30*s,'#000',0);c.restore();
 A.grupo(x,y-(o.pulo||0),[s,s*resp],o.giro||0,()=>{casco(A);A.elipse(-78,-22,58,30,V);A.elipse(78,-22,58,30,V);A.elipse(0,-205,146,178,'#f6e3a4');for(const q of[-270,-205,-140])A.linha([[-88,q],[88,q]],'#dcc27a',7);A.linha([[0,-320],[0,-60]],'#dcc27a',7);
  for(const i of[0,1]){const d=i?1:-1;A.grupo(d*135,-275,1,d*b[i],()=>A.elipse(d*62,0,72,29,V))}
  for(const d of[-1,1]){A.circulo(d*132,-485,36,'#fff',8);A.circulo(d*146,-440,28,'#fff',8)}A.elipse(0,-445,142,122,V);
  for(const d of[-1,1]){const X=d*56,Y=-458;A.circulo(X,Y,46,'#fff',0);if(o.emocao==='rindo'||t%3.7<.13){c.beginPath();c.arc(X,Y+10,24,PI,2*PI);tr(c,L,10)}else{A.circulo(X+(o.olharX||0)*14,Y+(o.olharY||0)*14,21,L,0);A.circulo(X+(o.olharX||0)*14-7,Y+(o.olharY||0)*14-8,7,'#fff',0)}A.circulo(X,Y,46,null,8);c.beginPath();c.arc(X,Y,46,0,2*PI);tr(c,'#e0559a',11);A.elipse(d*106,-398,22,14,'#ff9d9d',0)}
  A.linha([[-10,-462],[10,-462]],'#e0559a',11);A.elipse(-10,-414,6,5,L,0);A.elipse(10,-414,6,5,L,0);
  const q=o.boca||0;if(q>.08||o.emocao==='rindo'){const h=14+Math.max(q,.25)*46;c.beginPath();c.moveTo(-42,-390);c.quadraticCurveTo(0,-380,42,-390);c.quadraticCurveTo(34,-390+h,0,-390+h);c.quadraticCurveTo(-34,-390+h,-42,-390);c.closePath();c.fillStyle='#a3324a';c.fill();tr(c,L,8)}else{c.beginPath();c.arc(0,-408,34,PI*.18,PI*.82);tr(c,L,9)}chapeu(A)})}
function vovoCostas(A,x,y,s,o={}){const c=A.c,t=o.t||0,b=o.braco||[.7,.7];c.save();c.globalAlpha*=.18;A.elipse(x,y+6,205*s,30*s,'#000',0);c.restore();A.grupo(x,y-(o.pulo||0),s,o.giro||0,()=>{A.elipse(-78,-22,58,30,V);A.elipse(78,-22,58,30,V);A.poli([[-18,-34],[18,-34],[0,6]],V,8);for(const i of[0,1]){const d=i?1:-1;A.grupo(d*150,-275,1,d*b[i],()=>A.elipse(d*62,0,72,29,V))}
  A.elipse(0,-445,142,122,V);for(const[a,d,r]of[[-118,-470,42],[118,-470,42],[-72,-420,50],[72,-420,50],[0,-400,56]])A.circulo(a,d,r,'#fff',8);
  casco(A);for(const a of[-1,0,1])A.linha([[a*62,-400+abs(a)*18],[a*62,-70-abs(a)*18]],'#8a5c30',7);corpo(A,0,-235,198,208,null,()=>faixa(A,[-318,-235,-152],205,56,[COR.fuba,COR.pipa,COR.jaja]));chapeu(A)})}
// ---- tinta espirrando para os lados quando alguém senta
const espirra=(A,x,y,q,u)=>{if(u<0||u>.75)return;for(let i=0;i<12;i++){const l=i%2?1:-1,v=.6+(i*37%10)/14,w=abs(S(i*7.3+1)),X=x+l*(125+(x===540?u*(20+w*80):u*(120+w*330))),Y=y+20-w*60-u*(330+v*330)+u*u*1200;A.circulo(X,Y,(24-i%4*4)*(1-u*.7),q,6)}};
const NS=(A,t,e,t0=1.1)=>{if(!e.falando&&t>t0)A.texto('NÃO SENTA!',540,420,156*(1+S(t*7)*.04),'#ff6b78')};
const TX=(A,s,t,t0,k='#ffd23f',tam=170,y=420)=>{if(t>=t0)A.texto(s,540,y,tam*A.quica((t-t0)/.4),k)};
// quase sentando: vai de costas para o banco, balança e hesita
const quase=(t,t0)=>{const u=Math.max(0,t-t0);return{y:-su(u/.9)*105+S(u*2.6)*14*(u>.9?1:0),giro:S(u*5.2)*.03}};
// senta em t0, levanta em t1: devolve posição e escala
const Y0=1600,SC=.78;
function sentar(t,t0,t1){const a=su((t-t0)/.42),b=su((t-t1)/.42),k=a-b;return{y:lp(Y0-105*(t<t1?1:0),AS,k)-(S(cl((t-t0)/.42)*PI)*70+S(cl((t-t1)/.42)*PI)*70),s:lp(.86,SC,k),k}}
const cena=(A,e,o={})=>{parque(A,e.T);banco(A,e.T,o)};
const cenas=[
// 1. gancho: a última pincelada
{quem:'narrador',fala:'Este banco tem tinta fresca!',min:3.3,sons:[['vup',.1],['vup',.75],['plim',1.6],['pop',2]],desenha(A,t,e){parque(A,e.T);const p=cl((t+.25)/1.75),x=402+276*p,vai=su((t-2.4)/1);vovo(A,lp(640,1330,vai),1195,.86,{t,olharX:t<1.6?-.4:0,olharY:t<1.6?.9:0,emocao:t>1.6?'rindo':'feliz',braco:[t<1.8?.2:.7,.7],giro:vai>0&&vai<1?S(t*9)*.03:0});banco(A,e.T,{pint:p});
 if(t<2)A.grupo(x,992+S(t*12)*7,1,-1.3,()=>{A.caixa(-14,-190,28,130,12,'#c98a55',8);A.caixa(-32,-76,64,30,6,'#c8ced8',7);A.poli([[-30,-46],[30,-46],[24,8],[0,20],[-24,8]],COR.pipa,8);A.circulo(0,-140,24,V,8)});
 for(let i=0;i<5;i++)A.estrela([150,320,200,760,930][i],[990,1170,1290,1080,1185][i],(t*1.4+i*.4)%2<.8?26*S(((t*1.4+i*.4)%2)/.8*PI):0,'#fff',t);placa(A,t,{z:1.12*A.quica((t-.05)/.5+.55),mexe:t>1.6&&t<2.6})}},
// 2. o Fubá não olha para a placa
{quem:'fuba',fala:'Que banco bonito para sentar!',min:2.9,sons:[['tum',.2],['tum',.55],['tum',.9]],desenha(A,t,e){cena(A,e);placa(A,t);A.personagem('fuba',lp(-120,240,su(t/1.2)),Y0,.86,{t,boca:e.boca,andar:t<1.15,olharX:t<1.2?.6:.3,olharY:-1,braco:[.6,t>1.2?-.5+S(t*7)*.2:.6]})}},
// 3. a criança avisa
{quem:'narrador',fala:'Avise o Fubá: não senta!',pausa:2.8,sons:[['pop',2.7],['pop',3.5],['pop',4.3]],desenha(A,t,e){cena(A,e);const q=quase(t,1.6);A.personagem('fuba',240,Y0+q.y,.86,{t,emocao:t>1.2?'dormindo':'feliz',olharY:-1,giro:q.giro,braco:.5+S(t*5)*.2});placa(A,t,{mexe:t>2.6});NS(A,t,e)}},
// 4. sentou
{quem:'narrador',fala:'O Fubá sentou na tinta vermelha!',min:3.3,sons:[['vup',.05],['boing',.45],['pop',.5],['pop',.6]],desenha(A,t,e){cena(A,e);const q=sentar(t,.02,99),u=t-.42;A.personagem('fuba',240,q.y,q.s*(1+(u>0?.05*Math.exp(-u*5)*S(u*22):0)),{t,emocao:u>0&&u<2.1?'surpreso':u>0?'feliz':'dormindo',olharX:u>.5?S(t*5):0,olharY:u>.5?.7:0,braco:u>0?-.3:.5});espirra(A,240,1250,COR.fuba,u);placa(A,t)}},
// 5. as costas do Fubá
{quem:'fuba',fala:'As minhas costas ficaram listradas!',min:3.5,sons:[['vup',.25],['plim',.75],['boing',1.8]],desenha(A,t,e){cena(A,e,{marca:'f'});gira(A,'fuba',480,1720,1.3,{t,boca:e.boca,emocao:t>3?'rindo':'surpreso',braco:[-.2,-.2],giro:t>.8&&t<3?S(t*8)*.045:0},t<2.9?su((t-.2)/.5):1-su((t-2.95)/.5));}},
// 6. o Jajá
{quem:'jaja',fala:'Eu também quero sentar no banco!',pausa:2.8,sons:[['tum',.2],['tum',.55],['tum',.9],['pop',3],['pop',3.8]],desenha(A,t,e){cena(A,e,{marca:'f'});gira(A,'fuba',215,1640,.86,{t,emocao:'surpreso',giro:S(t*6)*.04},cl(.5-1.6*C(t*2.2)));const q=quase(t,2.3);A.personagem('jaja',lp(1330,815,su(t/1.2)),Y0+q.y,.82,{t,vira:t<1.15,boca:e.boca,andar:t<1.15,emocao:t>2.2?'dormindo':'feliz',olharY:-.8,giro:q.giro,braco:.5+S(t*5)*.2});placa(A,t,{mexe:t>2.4,x:510,y:1860,z:.85});NS(A,t,e)}},
// 7. listras azuis
{quem:'narrador',fala:'E o Jajá ficou com listras azuis!',min:3.9,sons:[['vup',.05],['boing',.45],['pop',.5],['vup',1.35],['vup',1.9],['plim',2.3]],desenha(A,t,e){senta1(A,t,e,'jaja','f','fj',[['fuba',215]])}},
// 8. a Pipa ri tanto que precisa sentar
{quem:'pipa',fala:'Que engraçado! Vou sentar para rir!',pausa:2.7,sons:[['pop',.2],['pop',.5],['pop',.8],['pop',3.6],['pop',4.4]],desenha(A,t,e){cena(A,e,{marca:'fj'});const q=quase(t,3),h=t<3?abs(S(t*7))*16:0;A.personagem('pipa',520,Y0-30+q.y,.8,{t,boca:e.boca,emocao:'rindo',pulo:h,giro:S(t*7)*.05,braco:[.9+S(t*9)*.2,.9-S(t*9)*.2]});costas(A,'fuba',212,1690,.82,{t,giro:S(t*6)*.04,braco:.5});costas(A,'jaja',835,1690,.8,{t:t+1,giro:-S(t*6)*.04,braco:.5});placa(A,t,{x:510,y:1860,z:.85,mexe:t>3});NS(A,t,e)}},
// 9. listras amarelas
{quem:'narrador',fala:'A Pipa ganhou listras amarelas!',min:3.9,sons:[['vup',.05],['boing',.45],['pop',.5],['vup',1.35],['vup',1.9],['plim',2.3]],desenha(A,t,e){senta1(A,t,e,'pipa','fj','fjp',[['fuba',160],['jaja',850]])}},
// 10. pergunta: lembrar quem é quem
{quem:'narrador',fala:'Quem ficou com listras azuis?',pausa:2.8,sons:[['pop',.1]],desenha(A,t,e){cena(A,e,{marca:'fjp'});fila(A,t,{});placa(A,t,{x:510,y:1860,z:.85});if(!e.falando&&t>1)A.texto('LISTRAS AZUIS?',540,430,122*(1+S(t*5)*.03),'#7cc4ff')}},
// 11. resposta
{quem:'jaja',fala:'Sou eu, o Jajá listrado!',min:2.6,sons:[['boing',.1],['plim',.5]],desenha(A,t,e){cena(A,e,{marca:'fjp'});A.confete(t,30);fila(A,t,{g:su((t-.05)/.4),boca:e.boca,p:S(cl((t-.05)/.6)*PI)*90});placa(A,t,{x:510,y:1860,z:.85});TX(A,'JAJÁ!',t,.2,'#7cc4ff',210)}},
// 12. tinta lavável
{quem:'tita',fala:'Esta tinta é lavável, sai com água!',min:3.6,sons:[['tum',.2],['pop',1.2],['pop',1.6],['plim',2.6]],desenha(A,t,e){cena(A,e,{marca:'fjp'});vovo(A,470,1640,1.12,{t,boca:e.boca,braco:[.5,-.15+S(t*5)*.12],olharX:.2});balde(A,820,1700,1.25,t);placa(A,t,{x:510,y:1860,z:.85});}},
// 13. o time
{quem:'fuba',fala:'Agora somos um time todo listrado!',min:3.6,sons:[['boing',1.1],['vup',1.7],['plim',2.2]],desenha(A,t,e){cena(A,e,{marca:'fjp'});A.confete(t,34);time(A,t,e.boca,su((t-1.6)/.5));placa(A,t,{x:510,y:1860,z:.85});TX(A,'TIME LISTRADO!',t,2,'#ffd23f',124)}},
// 14. a Vovó Tita também
{quem:'narrador',fala:'E a Vovó Tita também sentou!',min:4.6,sons:[['tum',.2],['vup',1],['boing',1.5],['plim',2.6],['plim',3.3]],desenha(A,t,e){cena(A,e,{marca:'fjp'});const f=t>1.6;if(f)A.confete(t,36);const p=t>2.4?abs(S(t*6)):0;A.personagem('fuba',165,1520,.62,{t,olharX:.9,emocao:t>2.2?'rindo':f?'surpreso':'feliz',pulo:p*20,braco:t>2.4?-.6:.6});A.personagem('jaja',888,1520,.56,{t,olharX:-.9,emocao:t>2.2?'rindo':f?'surpreso':'feliz',pulo:p*20,braco:t>2.4?-.6:.6});A.personagem('pipa',145,1790,.56,{t:t+1,olharX:.9,emocao:t>2.2?'rindo':f?'surpreso':'feliz',pulo:p*20,braco:t>2.4?-.5:.6});
 gira(A,'tita',545,1750,1.18,{t,emocao:'rindo',braco:[.3,.3],giro:t>1.6?S(t*6)*.045:0},su((t-.95)/.6));placa(A,t,{x:900,y:1860,z:.72});TX(A,'FIM!',t,3.3,'#ffd23f',220)}}];
// um senta, levanta e mostra as costas; os outros olham dos lados (de costas também)
function senta1(A,t,e,nome,m0,m1,out){const X=LUGAR[nome]-(nome==='jaja'?10:0),q=sentar(t,.02,1.35),u=t-.42,des=t>1.35?su((t-1.35)/.42):0;cena(A,e,{marca:t>1.4?m1:m0});
 const lado=()=>{for(const[n,x]of out)gira(A,n,x,1690,.72,{t:t+x,emocao:t>2.2?'rindo':t>.4?'surpreso':'feliz',olharX:(X-x)/500,olharY:-.4,pulo:t>2.4?abs(S(t*6))*14:0,braco:.5},0)};
 const x=lp(X,nome==='jaja'?760:490,des),y=q.y+des*(nome==='jaja'?60:-10),s=lp(q.s,nome==='jaja'?1:.84,des);
 gira(A,nome,x,y,s*(1+(u>0&&u<1?.05*Math.exp(-u*5)*S(u*22):0)),{t,emocao:t<.4?'dormindo':'surpreso',olharX:S(t*5),olharY:.6,braco:u>0?-.25:.5,giro:t>2.3?S(t*8)*.05:0},su((t-1.85)/.45));espirra(A,X,1250,COR[nome],u);lado();placa(A,t,{x:510,y:1860,z:.85});}
// os três de costas, lado a lado; g: o Jajá vira de frente
function fila(A,t,o){costas(A,'fuba',202,1640,.86,{t,braco:.8,giro:S(t*3)*.02});costas(A,'pipa',860,1640,.84,{t:t+1,braco:.95,giro:-S(t*3)*.02});gira(A,'jaja',510,1640,.86,{t:t+2,braco:o.g?-.6:.8,emocao:'feliz',boca:o.boca,pulo:o.p||0,giro:o.g?0:S(t*3)*.02},1-(o.g||0))}
// pose do time: de frente e depois todos viram juntos
function time(A,t,boca,g){const p=t>1&&t<1.6?S((t-1)/.6*PI)*60:t>2.3?abs(S(t*6))*24:0,f=(n,x,b)=>gira(A,n,x,1640,.85,{t,boca:n==='fuba'?boca:0,emocao:n==='fuba'?'feliz':'rindo',braco:g>.5?[-.55,-.55]:b,pulo:p},g);f('fuba',202,[.7,-.55]);f('pipa',860,[-.4,.7]);f('jaja',510,[-.5,-.5])}
// balde de água com esponja e bolhas
function balde(A,x,y,s,t){A.grupo(x,y,s,0,()=>{const c=A.c;A.elipse(0,4,110,16,'rgba(80,60,40,.2)',0);c.beginPath();c.arc(0,-150,100,PI,0);tr(c,L,12);A.elipse(0,-150,104,30,'#5cc3ef',9);for(let i=0;i<7;i++)A.circulo(-72+i*24,-158-(i%2)*14,21,'#fff',6);A.poli([[-104,-148],[104,-148],[76,0],[-76,0]],'#ff8fab',10);A.elipse(0,-150,104,30,null,0);A.linha([[-70,-120],[-52,-28]],'#ffd0dc',12);
 A.grupo(8,-196+S(t*3)*5,1,-.12,()=>{A.caixa(-52,-34,104,62,16,'#ffd94d',9);for(const[a,b,r]of[[-26,-12,7],[8,4,9],[28,-16,6]])A.circulo(a,b,r,'#e6b52e',0)});for(let i=0;i<6;i++){const u=mod(t*.45+i/6,1),X=-80+i*32+S(t*2+i)*14,Y=-215-u*300;c.save();c.globalAlpha=1-u;A.circulo(X,Y,13+i%3*7,'rgba(210,243,255,.7)',5);A.circulo(X-5,Y-6,4,'#fff',0);c.restore()}})}
module.exports={titulo:'Não senta! Tinta fresca no banco 🎨',
descricao:'A placa avisa que a tinta do banco está fresca, mas ninguém lê! Ajude a turma: avise bem alto antes de cada um sentar e lembre quem ficou com cada cor. Quem pintou foi a Vovó Tita, que é adulta, com tinta lavável que sai com água.\n#desenhoinfantil #cores #turmadofubá',
capa:{texto:'CUIDADO!',t:8.3},musica:{bpm:112,tom:62,melodia:[0,null,4,2,0,null,-3,null,2,null,5,4,2,null,-1,null,4,null,7,5,4,2,0,null,5,4,2,-1,0,null,null,null],baixo:[0,9,2,7,0,9,7,0]},cenas};
