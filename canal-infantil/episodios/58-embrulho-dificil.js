// O embrulho difícil: como se embrulha um guarda-chuva aberto? O papel nunca basta, a criança escolhe o tamanho certo e o embrulho fica com o formato exato do presente.
// A tesoura fica só na mão da Vovó Tita, que é adulta. A fita gruda no papel e no canto da mesa e vira um laço; nunca encosta em ninguém.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,p)=>a+(b-a)*p,su=p=>{p=cl(p);return p*p*(3-2*p)};
const tr=(c,cor,w)=>{c.strokeStyle=cor;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke()};
const LIL={k:'#a98bf0',e:'#ffe27a',d:'#8b6bd8'},ROSA={k:'#ff9cc2',e:'#fff',d:'#e0709c'},VERDE={k:'#7fd6a8',e:'#fff',d:'#4fae80'},FITA='#ffd23f';
const pop=u=>{const p=cl(u/.45);return p<=0?0:p>=1?1:1+Math.pow(2,-9*p)*S((p*8-.75)*2*PI/3)},mola=(u,f=22)=>u>0?Math.exp(-u*4.5)*S(u*f):0;
// ---- papel de presente com estrelinhas: folha com origem no centro
const estampa=(A,x0,y0,x1,y1,p,g=78,r=15)=>{for(let j=0,y=y0;y<y1;y+=g,j++)for(let x=x0+(j%2)*g*.5,i=0;x<x1;x+=g,i++)(i+j)%2?A.circulo(x,y,r*.5,p.e,0):(()=>{const q=[];for(let k=0;k<10;k++){const a=-PI/2+k*PI/5,R=k%2?r*.48:r;q.push([x+C(a)*R,y+S(a)*R])}A.poli(q,p.e,0)})()};
function folha(A,x,y,w,h,p,o={}){const c=A.c;A.grupo(x,y,o.s??1,o.r||0,()=>{A.caixa(-w/2,-h/2,w,h,6,p.k,9);c.save();c.beginPath();c.rect(-w/2+5,-h/2+5,w-10,h-10);c.clip();estampa(A,-w/2+26,-h/2+34,w/2,h/2,p,o.g||78,o.g?11:15);c.restore();A.poli([[w/2-34,h/2],[w/2,h/2-34],[w/2-30,h/2-30]],p.d,6)})}
// ---- guarda-chuva aberto: origem na ponta de baixo do cabo. emb = embrulhado, com o mesmo formato
const copa=c=>{c.beginPath();c.moveTo(-330,-560);c.bezierCurveTo(-310,-745,-150,-830,0,-830);c.bezierCurveTo(150,-830,310,-745,330,-560);for(let i=0;i<4;i++){const x=330-i*165;c.quadraticCurveTo(x-82,-622,x-165,-560)}c.closePath()};
const cabo=(c,g)=>{c.beginPath();c.moveTo(0,-640);c.lineTo(0,-58);c.arc(-42,-58,42,0,PI)};
function guarda(A,x,y,s,o={}){const c=A.c,q=o.mola||0;if(o.sombra!==0)A.elipse(x-20*s,y,130*s,14*s,'rgba(60,40,60,.2)',0);
 A.grupo(x,y,[s*(1+q*.12),s*(1-q*.12)],o.giro||0,()=>{
  if(o.emb){cabo(c);tr(c,L,72);cabo(c);tr(c,LIL.k,54);for(let i=0;i<7;i++){const Y=-120-i*62;A.linha([[-22,Y],[4,Y-16],[22,Y-6]],LIL.d,6)}for(let i=0;i<4;i++)A.circulo(i%2?9:-9,-150-i*124,7,LIL.e,0);A.caixa(-38,-196,76,34,5,FITA,7);
   c.save();c.translate(0,0);copa(c);c.fillStyle=LIL.k;c.fill();c.save();c.clip();estampa(A,-300,-800,330,-560,LIL,84,20);c.globalAlpha=.55;for(const X of[-165,0,165]){c.beginPath();c.moveTo(0,-830);c.quadraticCurveTo(X*1.02,-770,X,-560);tr(c,LIL.d,8)}for(const[a,b,d,f]of[[-250,-610,-205,-660],[-100,-630,-60,-690],[90,-610,120,-670],[230,-600,215,-660],[-120,-770,-60,-740],[70,-770,130,-740]])A.linha([[a,b],[(a+d)/2+14,(b+f)/2],[d,f]],LIL.d,6);c.restore();copa(c);tr(c,L,11);
   A.linha([[0,-832],[0,-866]],L,44);A.linha([[0,-832],[0,-866]],LIL.k,27);c.restore();
   for(const[a,b,r,k]of[[-205,-655,-.5,0],[20,-745,.12,1],[212,-650,.55,2]]){const z=o.fitas==null?1:pop(o.fitas-k*.55);if(z>0)A.grupo(a,b,z,r,()=>{A.poli([[-52,-17],[52,-17],[46,-6],[52,6],[46,17],[-52,17],[-46,6],[-52,-6]],FITA,7);A.linha([[-30,-6],[20,-6]],'#fff0a3',6)})}}
  else{A.linha([[0,-640],[0,-130]],L,30);A.linha([[0,-640],[0,-130]],'#dfe5ec',14);c.beginPath();c.moveTo(0,-150);c.lineTo(0,-58);c.arc(-42,-58,42,0,PI);tr(c,L,46);c.beginPath();c.moveTo(0,-150);c.lineTo(0,-58);c.arc(-42,-58,42,0,PI);tr(c,'#ffb03b',28);A.linha([[0,-832],[0,-862]],L,28);A.linha([[0,-832],[0,-862]],'#ffb03b',12);
   copa(c);c.fillStyle='#ff5d73';c.fill();c.save();c.clip();for(const d of[-1,1]){c.beginPath();c.moveTo(0,-830);c.quadraticCurveTo(d*168,-770,d*165,-540);c.lineTo(0,-540);c.closePath();c.fillStyle=d<0?'#ff7d8f':'#ff6f83';c.fill()}for(const[a,b,r]of[[-250,-620,20],[-110,-690,25],[-70,-595,17],[60,-740,18],[90,-630,24],[245,-630,21],[180,-720,17],[-195,-730,15],[-10,-660,14]])A.circulo(a,b,r,'#fff',0);for(const X of[-165,0,165]){c.beginPath();c.moveTo(0,-830);c.quadraticCurveTo(X*1.02,-770,X,-560);tr(c,L,7)}c.restore();copa(c);tr(c,L,11)}
  o.fn&&o.fn()})}
// ---- laço gigante feito de fita
function laco(A,x,y,s,r=0){const c=A.c;A.grupo(x,y,s,r,()=>{for(const l of[-1,1]){A.poli([[l*8,8],[l*120,150],[l*158,118],[l*178,160],[l*150,40]],'#f2b92a',9)}
 for(const l of[-1,1]){c.beginPath();c.moveTo(0,0);c.bezierCurveTo(l*90,-190,l*330,-190,l*300,-20);c.bezierCurveTo(l*285,100,l*100,80,0,0);c.closePath();c.fillStyle=FITA;c.fill();tr(c,L,11);c.beginPath();c.moveTo(l*70,-22);c.bezierCurveTo(l*130,-110,l*245,-120,l*240,-34);c.bezierCurveTo(l*225,26,l*130,22,l*70,-22);c.closePath();c.fillStyle='#e0a11f';c.fill();tr(c,L,8);A.linha([[l*272,-70],[l*268,-20]],'#fff3b8',10)}A.caixa(-46,-50,92,92,28,'#ffdf6b',10);A.linha([[-14,-26],[-14,18]],'#e0a11f',7);A.linha([[14,-26],[14,18]],'#e0a11f',7)})}
const LX=(o,s=1,r=0)=>({...o,emb:true}),topo=(A,s,r)=>laco(A,0,-862,s,r);
const rolo=(A,x,y,s,g=0)=>A.grupo(x,y,s,g,()=>{A.circulo(0,0,52,FITA,9);A.circulo(0,0,28,'#fff3dd',8);A.linha([[-34,-18],[-18,-34]],'#fff3b8',7)});
const fita=(A,p,w=26)=>{A.linha(p,L,w+14);A.linha(p,FITA,w);};
// ---- sala
function sala(A,t){const c=A.c;c.fillStyle='#cdeee6';c.fillRect(0,0,1080,1920);for(let i=0;i<9;i++){c.fillStyle='#dcf5ef';c.fillRect(i*136-10,0,68,1920)}
 const quadro=(x,y,w,h,fn)=>{A.linha([[x,y-34],[x+w/2,y-70],[x+w,y-34]],'#a5896f',6);A.caixa(x,y-40,w,h,10,'#e9b872',8);A.caixa(x+18,y-22,w-36,h-36,4,'#fff8e8',6);A.grupo(x+w/2,y-40+h/2,1,0,fn)};
 quadro(36,640,150,170,()=>{A.circulo(0,8,34,'#ff9f2e',7);A.elipse(16,-30,18,9,'#58b84b',5,-.5)});quadro(894,640,150,170,()=>{A.poli([[-40,34],[-6,-26],[14,10],[24,-6],[44,34]],'#7fd6a8',6);A.circulo(26,-28,11,FITA,5)});
 c.fillStyle='#fff8ec';c.fillRect(0,1290,1080,170);c.fillStyle='#e2d3bd';c.fillRect(0,1284,1080,12);for(let i=0;i<7;i++)A.caixa(i*160-26,1320,132,100,8,'#f6ead6',0);
 c.fillStyle='#d9a06c';c.fillRect(0,1450,1080,480);c.fillStyle='#c78c59';c.fillRect(0,1450,1080,9);for(let j=1;j<6;j++)A.linha([[0,1450+j*84],[1080,1450+j*84]],'#cb9260',5);for(let i=0;i<11;i++)A.linha([[(i*217)%1060,1450+(i%5)*84+8],[(i*217)%1060,1450+(i%5+1)*84-8]],'#cb9260',5);
 A.elipse(540,1765,520,120,'#ffb8a1',0);A.elipse(540,1765,440,92,'#ffcfbd',0)}
const MY=1560; // onde o presente fica em cima da mesa
function mesa(A,dx=0){A.grupo(dx,0,1,0,()=>{for(const x of[92,944])A.caixa(x,1640,44,215,10,'#b8743f',9);A.caixa(74,1590,932,70,10,'#c98348',9);A.poli([[130,1480],[950,1480],[1030,1602],[50,1602]],'#e9ab6c',10);A.linha([[180,1512],[560,1512]],'#f5c48e',9);A.linha([[640,1560],[900,1560]],'#f5c48e',9)})}
const SF=.74,PY=1692;
const dupla=(A,t,e,quem,f={},p={})=>{A.personagem('fuba',190,PY,SF,{t,olharX:.6,olharY:-.4,boca:quem==='fuba'?e.boca:0,braco:.5,...f});A.personagem('pipa',880,PY,SF,{t:t+1,olharX:-.7,olharY:-.4,boca:quem==='pipa'?e.boca:0,braco:.5,...p})};
const TX=(A,s,t,t0,k='#ffd23f',tam=165,y=400)=>{if(t>=t0)A.texto(s,540,y,tam*A.quica((t-t0)/.4),k)};
const perg=(A,s,t,e,k='#ffd23f',tam=160)=>{if(!e.falando&&t>1)A.texto(s,540,400,tam*(1+S(t*5)*.03),k)};
// ---- corredor: o Jajá espera de olhos fechados; pela porta aparece a sala
function corredor(A,t,dentro){const c=A.c;c.fillStyle='#ffdcae';c.fillRect(0,0,1080,1920);for(let j=0;j<9;j++)for(let i=0;i<7;i++)A.circulo(i*180+(j%2)*90,130+j*160,15,'#ffcf94',0);c.fillStyle='#fff3df';c.fillRect(0,1300,1080,200);c.fillStyle='#e9c79a';c.fillRect(0,1294,1080,12);
 c.fillStyle='#b98a6a';c.fillRect(0,1500,1080,420);c.fillStyle='#a37656';c.fillRect(0,1500,1080,9);for(let j=1;j<5;j++)A.linha([[0,1500+j*90],[1080,1500+j*90]],'#ad7f5f',5);
 A.caixa(560,610,480,900,[26,26,0,0],'#e9964f',10);c.save();c.beginPath();c.roundRect(598,648,404,862,[12,12,0,0]);c.clip();c.fillStyle='#cdeee6';c.fillRect(598,648,404,700);for(let i=0;i<4;i++){c.fillStyle='#dcf5ef';c.fillRect(610+i*110,648,55,700)}c.fillStyle='#d9a06c';c.fillRect(598,1340,404,200);c.fillStyle='#fff8ec';c.fillRect(598,1240,404,100);dentro();c.restore();c.beginPath();c.roundRect(598,648,404,862,[12,12,0,0]);tr(c,L,9);A.elipse(330,1765,300,60,'rgba(255,240,220,.35)',0)}
const jajaE=(A,t,o)=>A.personagem('jaja',318,1745,1,{t,vira:true,emocao:'dormindo',braco:[.4,.4],...o});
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
// ---- tesoura de pontas redondas, aberta para a direita; ab = abertura
const tesoura=(A,x,y,s,ab)=>A.grupo(x,y,s,0,()=>{for(const d of[-1,1])A.grupo(0,0,1,d*ab,()=>{A.caixa(-6,-13+d*4,150,24,12,'#dfe5ec',7);A.linha([[-6,0],[-58,-d*26]],L,30);A.linha([[-6,0],[-58,-d*26]],'#ff7aa8',14)});for(const d of[-1,1])A.grupo(0,0,1,d*ab,()=>{A.circulo(-86,-d*40,34,'#ff7aa8',8);A.circulo(-86,-d*40,17,'#fff',7)});A.circulo(0,0,10,'#8b86a3',6)});
const cenas=[
// 1. gancho: o papel escorrega e o guarda-chuva faz mola
{quem:'narrador',fala:'Como se embrulha um guarda-chuva?',min:3.3,sons:[['vup',.1],['pop',.75],['boing',1.55],['vup',1.7],['boing',2.3]],desenha(A,t,e){sala(A,t);const v=t<1.5?0:su((t-1.5)/1.1),q=su(t/.75);guarda(A,540,1560,1,{mola:mola(t-.75)*.7+mola(t-1.5)*1.6,giro:mola(t-1.5,9)*.09,sombra:0});folha(A,lp(540,900,v)+S(t*3)*8,lp(330,790,q)-S(v*PI)*130+v*170,330,230,LIL,{r:mola(t-.75)*.1+v*1.9,s:1-.25*v});
 dupla(A,t,e,'',{emocao:t>1.5?'surpreso':'feliz',braco:t<.9?-.7:-.3,olharY:-.8},{emocao:t>1.5?'surpreso':'feliz',braco:t<.9?-.7:-.3,olharY:-.8});mesa(A);guardaCabo(A,540,MY,1);}},
// 2. é surpresa para o Jajá
{quem:'fuba',fala:'É uma surpresa para o Jajá!',min:3,sons:[['pop',.2],['plim',1.5]],desenha(A,t,e){corredor(A,t,()=>{guarda(A,905,1440,.62,{sombra:0});A.personagem('fuba',752,1500,.62,{t,boca:e.boca,olharX:-.7,olharY:.2,braco:[.5,-.4],pulo:abs(S(t*4))*8})});jajaE(A,t,{giro:S(t*3)*.03,pulo:abs(S(t*5))*12})}},
// 3. papel pequeno
{quem:'pipa',fala:'Este papel só cobre o cabo!',min:3.4,sons:[['vup',.2],['pop',.7],['boing',2.1]],desenha(A,t,e){sala(A,t);const k=su((t-.15)/.6);guarda(A,540,MY,1,{sombra:0,mola:mola(t-2.1)*1.4});dupla(A,t,e,'pipa',{emocao:t>2.1?'surpreso':'feliz',olharY:t>1.9?-.7:.6},{braco:[t<.8?-.1:-.5,.5],olharY:t>1.9?-.8:.5});mesa(A);guardaCabo(A,540,MY,1);folha(A,lp(640,524,k),lp(1480,1500,k),148,176,ROSA,{g:44,r:lp(.5,-.06,k),s:pop(t-.05)*(1+mola(t-.75)*.1)});TX(A,'SÓ O CABO',t,1.5,'#ff9cc2',150)}},
// 4. papel comprido e fino
{quem:'fuba',fala:'Este papel é comprido e fino!',min:3.35,sons:[['vup',.2],['pop',.85],['boing',2.4],['vup',2.5]],desenha(A,t,e){sala(A,t);const k=su((t-.15)/.7),f=t>2.4?su((t-2.4)/.8):0;guarda(A,540,MY,1,{sombra:0,mola:mola(t-.85)*.5+mola(t-2.4)*1.5});
 A.grupo(540,MY-lp(420,0,k)-S(f*PI*.7)*170,1,f*.16,()=>{const c=A.c,p=()=>{c.beginPath();c.moveTo(-306,-470);c.bezierCurveTo(-306,-868,306,-868,306,-470)};c.lineCap='butt';p();c.strokeStyle=L;c.lineWidth=112;c.lineCap='butt';c.stroke();p();c.strokeStyle=VERDE.k;c.lineWidth=94;c.stroke();for(let i=0;i<11;i++){const u=(i+.5)/11,q=1-u,X=-306*q*q*q-918*q*q*u+918*q*u*u+306*u*u*u,Y=-470*(q*q*q+u*u*u)-2604*(q*q*u+q*u*u);i%2?A.estrela(X,Y,17,'#fff'):A.circulo(X,Y,9,'#fff',0)}for(const d of[-1,1])A.linha([[d*306-54,-472],[d*306+54,-472]],L,9)});
 dupla(A,t,e,'fuba',{braco:t<1?-.6:[.5,-.3],olharY:-.8},{emocao:t>2.4?'surpreso':'feliz',olharY:-.8,braco:t<1?-.6:.5});mesa(A);guardaCabo(A,540,MY,1)}},
// 5. pergunta 1: que papel serve
{quem:'narrador',fala:'Qual papel cobre tudo?',pausa:3,sons:[['pop',.1],['pop',.5],['pop',.9]],desenha(A,t,e){sala(A,t);const b=i=>Math.min(1.04,pop(t-.05-i*.4))*(1+.05*Math.max(0,S(t*4-i*1.3)));folha(A,178,950,150,170,ROSA,{g:44,s:b(0),r:S(t*2)*.03});folha(A,400,850,100,620,VERDE,{g:52,s:b(1),r:S(t*2+1)*.02});folha(A,765,850,470,620,LIL,{s:b(2),r:S(t*2+2)*.015});
 guarda(A,545,1760,.6,{giro:S(t*2.5)*.03});A.personagem('fuba',185,1760,.72,{t,olharX:e.falando?.3:0,olharY:e.falando?-.8:0,braco:[.5,-.5]});A.personagem('pipa',880,1760,.72,{t:t+1,olharX:e.falando?-.4:0,olharY:e.falando?-.8:0,braco:[-.5,.5]});perg(A,'QUAL PAPEL?',t,e,'#ffd23f',150)}},
// 6. o grande, e a tesoura é da Vovó
{quem:'tita',fala:'É o papel grande! Só eu uso a tesoura!',min:4.1,sons:[['plim',.2],['vup',1.5],['pop',2],['pop',2.4],['pop',2.8],['pop',3.2]],desenha(A,t,e){sala(A,t);guarda(A,500,MY,1,{sombra:0});const x=lp(570,690,cl((t-1.5)/2.2)),cort=t>1.5,ab=cort?.12+.16*abs(S(t*8)):.2;A.personagem('fuba',150,PY,.66,{t,olharX:.8,olharY:.4,emocao:t<1.2?'rindo':'feliz',braco:.6});A.personagem('pipa',905,PY,.66,{t:t+1,olharX:-.8,olharY:.4,emocao:t<1.2?'rindo':'feliz',braco:.6});
 vovo(A,470,1722,.93,{t,boca:e.boca,olharX:.5,olharY:.7,braco:[.9,1.3]});mesa(A);const c=A.c,d=(x-300)*.06;
 // folha grande sobre a mesa: a parte da frente se separa por onde a tesoura passou
 A.poli([[262,1492],[846,1492],[862,1546],[240,1546]],LIL.k,8);A.poli([[240,1552+d],[x,1548],[862,1548],[872,1800],[222,1800+d]],LIL.k,9);c.save();c.beginPath();c.moveTo(246,1572+d);c.lineTo(856,1560);c.lineTo(866,1792);c.lineTo(230,1792);c.closePath();c.clip();estampa(A,270,1600,860,1800,LIL,84,20);c.restore();for(let i=0;i<7;i++)A.circulo(310+i*86,1520,7,LIL.e,0);if(x<840)c.setLineDash([16,16]),A.linha([[x+70,1548],[856,1548]],'#fff',7),c.setLineDash([]);
 A.linha([[588,1470],[x-88,1524]],L,66);A.linha([[588,1470],[x-88,1524]],'#7fcdb8',48);tesoura(A,x,1540,.92,ab);TX(A,'O GRANDE!',t,.5,'#c9b2ff',165)}},
// 7. o Jajá está curioso
{quem:'jaja',fala:'Turma, eu já posso olhar?',min:2.7,sons:[['tum',.2],['tum',.6],['tum',1],['tum',1.4]],desenha(A,t,e){corredor(A,t,()=>esconde(A,t,'surpreso'));jajaE(A,t,{boca:e.boca,pulo:abs(S(t*7.5))*34,giro:S(t*7.5)*.03})}},
// 8. a criança avisa
{quem:'narrador',fala:'Avise o Jajá: ainda não!',pausa:2.8,sons:[['vup',.2],['pop',2.7],['pop',3.6]],desenha(A,t,e){corredor(A,t,()=>esconde(A,t,t<e.dur-1.3?'surpreso':'feliz'));const ab=t>.3&&t<e.dur-1.35;jajaE(A,t,{emocao:ab?'feliz':'dormindo',olharX:ab?-lp(-.5,.45,su((t-.3)/3)):0,giro:ab?.05:S(t*3)*.03,braco:[.4,.4]});perg(A,'AINDA NÃO!',t,e,'#ff7d8f')}},
// 9. a fita gruda no papel
{quem:'fuba',fala:'Agora eu vou colar com a fita!',min:3.4,sons:[['plim',.1],['pop',1],['pop',1.55],['pop',2.1]],desenha(A,t,e){sala(A,t);const u=t-1,h=[365,1452];guarda(A,540,MY,1,{sombra:0,emb:1,fitas:u,mola:(mola(t)+mola(u)+mola(u-.55)+mola(u-1.1))*.35});const i=u<0?0:u<.55?1:2,P=[[335,905],[560,815],[752,910]][i];if(u<1.1&&t>.35)fita(A,[h,[lp(h[0],P[0],i===0?su((t-.35)/.6):1),lp(h[1],P[1],i===0?su((t-.35)/.6):1)]],20);dupla(A,t,e,'fuba',{braco:[.5,-.6],olharY:-.7,emocao:u>1.4&&!e.falando?'rindo':'feliz'},{olharY:-.8,emocao:'feliz',braco:u>1.2?-.6:.4});mesa(A);guardaCabo(A,540,MY,1,1);rolo(A,...h,.9,t*3)}},
// 10. a fita gruda no canto da mesa
{quem:'pipa',fala:'A fita colou no canto da mesa!',min:3.4,sons:[['pop',.25],['boing',.8],['boing',1.5],['boing',2.2],['boing',2.9]],desenha(A,t,e){sala(A,t);const g=S(t*8.6)*(t>.5?1:0),dx=g*7;guarda(A,540+dx,MY,1,{sombra:0,emb:1,giro:g*.015});const h=[700+g*16,1442];dupla(A,t,e,'pipa',{emocao:'surpreso',olharX:.2,olharY:.9,braco:[-.9,-.4]},{braco:[-.5+g*.08,.4],giro:.07+g*.04,olharX:-.8,olharY:.7,emocao:'feliz'});mesa(A,dx);guardaCabo(A,540+dx,MY,1,1);
 const c=A.c,q=()=>{c.beginPath();c.moveTo(...h);c.quadraticCurveTo(400,1540-g*22,72+dx,1598)};q();tr(c,L,46);q();tr(c,FITA,32);q();tr(c,'#fff0a3',6);A.poli([[38+dx,1580],[116+dx,1572],[122+dx,1604],[92+dx,1640],[40+dx,1640]],FITA,9);rolo(A,...h,1,g*.5);for(const a of[-2.5,-2,-1.5])A.linha([[62+dx+C(a)*66,1590+S(a)*66],[62+dx+C(a)*(96+g*8),1590+S(a)*(96+g*8)]],'#fff',10);TX(A,'COLOU!',t,.9)}},
// 11. e vira um laço gigante
{quem:'narrador',fala:'A fita fez um laço enorme!',min:3.3,sons:[['vup',.05],['vup',.35],['boing',.8],['plim',1.2]],desenha(A,t,e){sala(A,t);if(t>.9)A.confete(t,28);const k=pop(t-.75);guarda(A,540,MY,1,{sombra:0,emb:1,mola:mola(t-.75)*.9,fn:()=>{if(k>0)topo(A,k*.98,mola(t-.8,14)*.12)}});
 const c=A.c;if(t<.8){const a=su(t/.75),n=30;c.beginPath();for(let i=0;i<=n;i++){const u=cl(a*1.35-i/n*.45),X=lp(480,540,u)+S(u*9)*lp(150,60,u),Y=lp(1400,700,u);i?c.lineTo(X,Y):c.moveTo(X,Y)}tr(c,L,40);tr(c,FITA,26)}
 dupla(A,t,e,'',{emocao:t<.8?'surpreso':'rindo',olharY:-.9,braco:-.6},{emocao:t<.8?'surpreso':'rindo',olharY:-.9,braco:-.6});mesa(A);guardaCabo(A,540,MY,1,1);TX(A,'QUE LAÇO!',t,1.3,'#ffd23f',160)}},
// 12. orgulhosos: ninguém vai adivinhar
{quem:'fuba',fala:'Pronto! Assim ninguém vai adivinhar!',min:3.9,sons:[['plim',.1],['boing',2]],desenha(A,t,e){sala(A,t);guarda(A,540,MY,1,{sombra:0,emb:1,giro:S(t*2.4)*.025,fn:()=>topo(A,.98,S(t*2.4+1)*.03)});dupla(A,t,e,'fuba',{olharX:t<1?.6:0,olharY:t<1?-.6:0,braco:[.4,-.5],giro:S(t*3)*.02},{emocao:t>1.2?'rindo':'feliz',braco:[-.5,.4],pulo:abs(S(t*4))*8});mesa(A);guardaCabo(A,540,MY,1,1);for(let i=0;i<5;i++)A.estrela([230,850,300,790,540][i],[830,800,980,960,640][i]-20,28*Math.max(0,S(t*3+i*1.3)),'#fff',t)}},
// 13. pergunta final: a criança já sabe
{quem:'narrador',fala:'O que será que tem aí dentro?',pausa:2.8,sons:[['tum',.2],['tum',.5],['pop',1]],desenha(A,t,e){sala(A,t);const a=su(t/.8);trio(A,t,{jaja:{emocao:t<.9?'dormindo':'feliz',olharX:-.6,olharY:-.8,andar:t<.75,braco:[.5,t>1.5?-.6+S(t*5)*.12:.5]},fuba:{olharX:e.falando?-.6:0,olharY:e.falando?-.2:0,emocao:'feliz'},pipa:{olharX:e.falando?-.8:0,emocao:t>1.8?'rindo':'feliz'}},lp(-200,300,a));perg(A,'O QUE É?',t,e,'#ffd23f',185)}},
// 14. adivinhou
{quem:'jaja',fala:'É um guarda-chuva! Eu adivinhei!',min:3.4,sons:[['boing',.15],['plim',.5],['boing',1.9]],desenha(A,t,e){sala(A,t);A.confete(t,34);trio(A,t,{jaja:{boca:e.boca,pulo:abs(S(t*5))*46,braco:-.7,olharX:-.3},fuba:{emocao:'surpreso',olharX:-.7,braco:t>.5?-.5:.5},pipa:{emocao:'surpreso',olharX:-.8,braco:t>.5?-.5:.5}},300)}},
// 15. piada final: ninguém entende como, com todo mundo debaixo do embrulho
{quem:'fuba',fala:'Nossa! Como foi que ele descobriu?',min:4.3,sons:[['boing',.1],['plim',1.6],['boing',3],['plim',3.5]],desenha(A,t,e){sala(A,t);const r=t>3?1:0;guarda(A,540,1785,1.27,{emb:1,giro:S(t*2.6)*.018,mola:mola(t)*.5+mola(t-3)*.4,fn:()=>topo(A,.8,S(t*3)*.04)});
 vovo(A,942,1735,.57,{t,braco:1.15,emocao:'rindo',giro:S(t*7)*.02,olharX:-.4});A.personagem('jaja',192,1745,.62,{t:t+1,vira:true,emocao:'rindo',pulo:abs(S(t*5))*18,braco:-.5});A.personagem('fuba',434,1790,.68,{t,boca:e.boca,olharX:t<1.3?-.6:S(t*2)*.4,olharY:t>1.3?-.5:0,emocao:r?'rindo':'feliz',braco:t>1.4&&!r?[-.3,-.3]:.5,pulo:r*abs(S(t*6))*22});A.personagem('pipa',670,1790,.6,{t:t+2,emocao:r?'rindo':e.falando?'surpreso':'feliz',olharX:-.4,braco:t>1.4&&!r?-.3:.5,pulo:r*abs(S(t*6+1))*22});TX(A,'FIM!',t,3.2,'#ffd23f',190,345)}}];
// o cabo desenhado de novo na frente da mesa, para o presente ficar apoiado em cima dela
function guardaCabo(A,x,y,s,emb){const c=A.c;c.save();c.beginPath();c.rect(0,y-125*s,1080,200);c.clip();A.elipse(x-20*s,y+2,110*s,14*s,'rgba(90,50,30,.28)',0);guarda(A,x,y,s,{emb,sombra:0});c.restore()}
// pela porta: o Fubá tenta esconder o guarda-chuva atrás do papel
function esconde(A,t,em){guarda(A,880,1450,.6,{sombra:0});folha(A,880,1290,190,230,LIL,{r:S(t*9)*.06});A.personagem('fuba',735,1500,.6,{t,emocao:em,olharX:-.8,olharY:.2,braco:[-.4,-.1+S(t*9)*.1],pulo:abs(S(t*7))*8})}
function trio(A,t,o,jx){guarda(A,540,1765,1.06,{emb:1,giro:S(t*2.2)*.015,fn:()=>topo(A,.9,S(t*2.6)*.03)});A.personagem('fuba',730,1745,.68,{t,...o.fuba});A.personagem('pipa',918,1785,.62,{t:t+1,...o.pipa});A.personagem('jaja',jx,1785,.76,{t,vira:true,...o.jaja})}
module.exports={titulo:'Que presente difícil de embrulhar! 🎁',
descricao:'Como se embrulha um guarda-chuva aberto? Ajude a Turma do Fubá a escolher o papel do tamanho certo e a guardar a surpresa do Jajá. A tesoura fica só com a Vovó Tita, que é adulta. No fim, será que alguém adivinha o presente?\n#desenhoinfantil #tamanhos #turmadofubá',
capa:{texto:'O QUE É?',t:46.2},musica:{bpm:118,tom:64,melodia:[0,null,2,4,null,7,null,4,5,null,4,2,null,0,null,null,-3,null,0,2,null,4,null,7,9,7,5,4,2,null,0,null],baixo:[0,0,5,0,9,5,7,0]},cenas};
