// A estrela-guia: a turma e a Vovó Tita (com a lanterna) seguem uma estrela risonha até a festa.
// Em cada encruzilhada a criança aponta de que lado da TELA a estrela está. No fim, a estrela também estava seguindo a turma.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,p)=>a+(b-a)*p,su=p=>{p=cl(p);return p*p*(3-2*p)},mod=(v,n)=>((v%n)+n)%n;
const tr=(c,cor,w)=>{c.strokeStyle=cor;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke()};
const hop=(t,v=6,h=24)=>abs(S(t*v))*h;
// ---- a turma de costas
const corpo=(A,x,y,rx,ry,cor,fn)=>{const c=A.c;A.elipse(x,y,rx,ry,cor);c.save();c.beginPath();c.ellipse(x,y,rx-4,ry-4,0,0,7);c.clip();fn();c.restore();A.elipse(x,y,rx,ry,null)};
const bra=(A,x,y,l,a,cor)=>A.grupo(l*x,y,1,l*a,()=>A.elipse(l*62,0,68,27,cor));
function costas(A,nome,x,y,s,o={}){const c=A.c,t=o.t||0,b=Array.isArray(o.braco)?o.braco:[o.braco??.7,o.braco??.7],r=1+S(t*3)*.012;c.save();c.globalAlpha*=.18;A.elipse(x,y+6,190*s,30*s,'#000',0);c.restore();
 A.grupo(x,y-(o.pulo||0),[s/r,s*r],o.giro||0,()=>{
  if(nome==='fuba'){A.elipse(-75,-20,52,28,'#8a5a3a');A.elipse(75,-20,52,28,'#8a5a3a');corpo(A,0,-190,168,178,'#c98a55',()=>{});A.elipse(0,-46,26,20,'#a86c40',8);bra(A,130,-235,-1,b[0],'#c98a55');bra(A,130,-235,1,b[1],'#c98a55');
   A.circulo(-128,-560,38,'#a86c40');A.circulo(128,-560,38,'#a86c40');A.caixa(-172,-580,344,285,125,'#c98a55');for(const[a,h]of[[-44,22],[0,34],[44,22]])A.linha([[a,-334-h],[a,-334]],'#a86c40',9);A.circulo(0,-600,36,'#ff9f2e',8);A.elipse(-22,-640,24,11,'#58b84b',6,.5)}
  else if(nome==='jaja'){A.elipse(-70,-18,52,27,'#3d9a45');A.elipse(70,-18,52,27,'#3d9a45');corpo(A,0,-185,142,172,'#5fcb62',()=>{});bra(A,112,-240,-1,b[0],'#5fcb62');bra(A,112,-240,1,b[1],'#5fcb62');
   c.beginPath();c.moveTo(-58,-62);c.quadraticCurveTo(-30,-112,40,-98);c.quadraticCurveTo(170,-92,262,-190+S(t*5)*20);c.quadraticCurveTo(270,-20,60,-14);c.quadraticCurveTo(-40,-6,-58,-62);c.closePath();c.fillStyle='#53b956';c.fill();tr(c,L,9);for(const[a,d]of[[60,-88],[125,-98],[186,-124]])A.poli([[a-20,d-6],[a+4,d-38],[a+24,d-10]],'#3d9a45',6);
   A.circulo(-76,-560,56,'#5fcb62');A.circulo(76,-560,56,'#5fcb62');A.caixa(-178,-462,356,142,70,'#5fcb62');A.caixa(-150,-560,300,200,85,'#5fcb62');A.caixa(-140,-430,280,96,48,'#5fcb62',0);for(let i=0;i<4;i++)A.poli([[-26,-500+i*46],[0,-540+i*46],[26,-500+i*46]],'#3d9a45',7)}
  else{for(const l of[-45,45])A.linha([[l,-70],[l,-12]],'#ff9f2e',17);A.elipse(-55,-10,40,15,'#ff9f2e',7);A.elipse(55,-10,40,15,'#ff9f2e',7);corpo(A,0,-225,150,178,'#39406b',()=>{});for(const i of[-1,1,0])A.grupo(i*24,-70,1,-i*.25,()=>A.elipse(0,14,22,48,'#4d568c',7));bra(A,120,-250,-1,b[0],'#4d568c');bra(A,120,-250,1,b[1],'#4d568c');
   A.grupo(-6,0,1,0,()=>{c.beginPath();c.moveTo(60,-450);c.quadraticCurveTo(235,-440,232,-300);c.quadraticCurveTo(205,-345,60,-345);c.closePath();c.fillStyle='#ff9f2e';c.fill();tr(c,L,9);c.beginPath();c.moveTo(165,-424);c.quadraticCurveTo(235,-400,232,-300);c.quadraticCurveTo(205,-341,165,-345);c.closePath();c.fillStyle=L;c.fill()});
   for(let i=-1;i<2;i++)A.elipse(i*26,-565,13,40,'#39406b',7,i*.5);A.circulo(0,-440,136,'#39406b');A.c.beginPath();A.c.arc(0,-440,104,PI*1.12,PI*1.42);tr(A.c,'#5a64a0',12)}})}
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
  casco(A);for(const a of[-1,0,1])A.linha([[a*62,-400+abs(a)*18],[a*62,-70-abs(a)*18]],'#8a5c30',7);A.elipse(0,-235,198,208,null);chapeu(A)})}
const vira=(A,n,x,y,s,o,g)=>{const k=C(PI*cl(g));A.grupo(x,y,[Math.max(.3,abs(k)),1],0,()=>k>0?(n==='vovo'?vovo(A,0,0,s,o):A.personagem(n,0,0,s,o)):n==='vovo'?vovoCostas(A,0,0,s,o):costas(A,n,0,0,s,o))};
// ---- luzes
const brilho=(A,x,y,r,cor,f=.6)=>{const c=A.c,g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${cor},${f})`);g.addColorStop(1,`rgba(${cor},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)};
// estrela risonha. o: boca, emocao (feliz|rindo|surpreso), olharX, olharY, pisc (piscadela), giro, pes
function estrela(A,x,y,r,o={}){const c=A.c,t=o.t||0;brilho(A,x,y,r*2.5,'255,236,150',.55+S(t*2)*.08);
 A.grupo(x,y,r/100,(o.giro||0)+S(t*1.8)*.06,()=>{if(o.pes)for(const d of[-1,1])A.elipse(d*34,96-Math.max(0,S(t*7+(d>0?PI:0)))*14,26,15,'#ff9f2e',8);
  const p=[];for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,q=(i%2?56:98)*(1+(i%2?0:S(t*3+i)*.02));p.push([C(a)*q,S(a)*q])}
  for(const[w,k]of[[46,L],[27,'#ffd84a']]){c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();tr(c,k,w);c.fillStyle='#ffd84a';c.fill()}
  c.beginPath();c.moveTo(-14,-76);c.lineTo(-34,-46);tr(c,'#fff3b0',12);
  for(const d of[-1,1]){const X=d*27,Y=-8;if(o.emocao==='rindo'||(o.pisc&&d>0)||(t%3.1<.12)){c.beginPath();c.arc(X,Y+6,14,PI,2*PI);tr(c,L,8)}else{A.circulo(X,Y,18,'#fff',6);A.circulo(X+(o.olharX||0)*6,Y+(o.olharY||0)*6,11,L,0);A.circulo(X+(o.olharX||0)*6-4,Y+(o.olharY||0)*6-4,4,'#fff',0)}A.elipse(d*52,18,13,9,'#ff9d8a',0)}
  const b=o.boca||0;if(o.emocao==='surpreso'&&b<.1)A.elipse(0,30,9,12,'#a3324a',6);else if(b>.08||o.emocao==='rindo'){const h=12+Math.max(b,.3)*32;c.beginPath();c.moveTo(-21,20);c.quadraticCurveTo(0,26,21,20);c.quadraticCurveTo(17,20+h,0,20+h);c.quadraticCurveTo(-17,20+h,-21,20);c.closePath();c.fillStyle='#a3324a';c.fill();tr(c,L,6)}else{c.beginPath();c.arc(0,12,18,PI*.15,PI*.85);tr(c,L,7)}});
 for(let i=0;i<5;i++){const a=i*1.26+t*.5,q=r*(1.62+S(t*2+i*2)*.1),k=abs(S(t*2.2+i*1.7));A.grupo(x+C(a)*q,y+S(a)*q,k,0,()=>A.poli([[0,-15],[4,-4],[15,0],[4,4],[0,15],[-4,4],[-15,0],[-4,-4]],'#fff6c9',0))}}
// lanterna de mão, pendurada em x,y
function lanterna(A,x,y,s,t){A.grupo(x,y,s,S(t*2.6)*.09,()=>{brilho(A,0,105,300,'255,205,110',.6+S(t*5)*.03);const c=A.c;c.beginPath();c.arc(0,34,32,PI,0);tr(c,L,11);A.poli([[-44,58],[44,58],[26,28],[-26,28]],'#e4574c',9);A.caixa(-38,58,76,94,12,'#fff0a8',9);c.beginPath();c.moveTo(0,76);c.quadraticCurveTo(30,112,0,136);c.quadraticCurveTo(-30,112,0,76);c.fillStyle='#ff9f2e';c.fill();A.elipse(0,122,8,12,'#ffe45e',0);A.caixa(-48,148,96,22,8,'#e4574c',9)})}
// Vovó sempre com a lanterna do lado direito da tela; g = 0 de frente .. 1 de costas
const guia=(A,x,y,s,o,g=0)=>{const b=[Array.isArray(o.braco)?o.braco[0]:.8,-.02];vira(A,'vovo',x,y,s,{...o,braco:b},g);lanterna(A,x+238*s,y-(o.pulo||0)-268*s,s*1.05,o.t||0)};
// ---- noite clara
function ceu(A,t,dx=0){const c=A.c,g=c.createLinearGradient(0,0,0,1300);g.addColorStop(0,'#2f3f9c');g.addColorStop(.5,'#6d6bd0');g.addColorStop(1,'#f2a9cf');c.fillStyle=g;c.fillRect(-60,-60,1200,2040);
 for(let i=0;i<38;i++){c.globalAlpha=.45+.35*S(t*1.2+i*2);A.circulo(mod(i*233-dx*.04,1080),(i*149)%900+30,3+i%3*1.6,'#fff8d6',0)}c.globalAlpha=1}
const morro=(A,y,h,k,f,w,dx=0)=>{const c=A.c;c.beginPath();c.moveTo(-60,1960);for(let x=-60;x<=1140;x+=30)c.lineTo(x,y+S((x+dx)/w+f)*h);c.lineTo(1140,1960);c.fillStyle=k;c.fill()};
const casinha=(A,x,y,s)=>A.grupo(x,y,s,0,()=>{A.caixa(-60,-90,120,90,4,'#e9d9f0',7);A.poli([[-78,-86],[0,-146],[78,-86]],'#c9607a',7);A.caixa(-36,-66,28,30,4,'#ffe27a',5);A.caixa(10,-58,30,58,4,'#8a5a86',5)});
const arvore=(A,x,y,s,k='#4a9a7a')=>A.grupo(x,y,s,0,()=>{A.caixa(-17,-150,34,160,8,'#7a5570',8);for(const w of[9,0])for(const[a,b,r]of[[-62,-165,68],[62,-165,70],[0,-235,84]])A.circulo(a,b,r-(w?0:4),k,w);A.elipse(-26,-262,26,14,'rgba(255,255,255,.22)',0,-.5)});
const moita=(A,x,y,s,k='#5bb286')=>A.grupo(x,y,s,0,()=>{for(const w of[9,0])for(const[a,b,r]of[[-88,-46,56],[88,-46,56],[0,-80,82]])A.circulo(a,b,r-(w?0:4),k,w);A.caixa(-130,-44,260,46,20,k,0);for(const[a,b,q]of[[-70,-60,'#ffd23f'],[-8,-112,'#ff9cc8'],[52,-62,'#fff'],[96,-34,'#ffd23f'],[-26,-34,'#fff']])flor(A,a,b,13,q)});
const flor=(A,x,y,r,k)=>{for(let i=0;i<5;i++)A.circulo(x+C(i*PI*.4)*r*.8,y+S(i*PI*.4)*r*.8,r*.62,k,0);A.circulo(x,y,r*.5,'#ff9f2e',0)};
const vagalumes=(A,t,n=9)=>{for(let i=0;i<n;i++){const x=mod(i*197+S(t*.6+i)*70,1080),y=1010+(i*131)%520+S(t*.9+i*2)*40,k=.5+.5*S(t*2+i*1.7);A.c.save();A.c.globalAlpha=k;brilho(A,x,y,34,'240,255,150',.7);A.circulo(x,y,6,'#f6ffb0',0);A.c.restore()}};
// ---- caminho visto de lado, rolando
function estrada(A,t,dx){ceu(A,t,dx);morro(A,1010,46,'#7d7fc4',.6,230,dx*.1);for(let i=0;i<4;i++)casinha(A,mod(i*430+120-dx*.2,1720)-300,1085+(i%2)*14,.85);morro(A,1110,30,'#5a9fa0',2,280,dx*.25);
 for(let i=0;i<6;i++)arvore(A,mod(i*300+60-dx*.5,1800)-300,1290+(i%2)*20,1.05+(i%3)*.12,['#4a9a7a','#57a97c','#3f8f86'][i%3]);
 const c=A.c;c.fillStyle='#57ab80';c.fillRect(-60,1270,1200,700);for(let i=0;i<9;i++)flor(A,mod(i*210-dx,1890)-200,1335+(i*47)%90,15,['#fff','#ffb3dc','#ffe27a'][i%3]);
 c.fillStyle='#e3c39a';c.fillRect(-60,1480,1200,270);c.fillStyle='#c9a47e';c.fillRect(-60,1738,1200,16);for(let i=0;i<12;i++)A.elipse(mod(i*170-dx,2040)-200,1520+(i*61)%190,20+i%3*8,7,i%2?'#d3b088':'#f1d9b6',0);for(let i=0;i<8;i++)flor(A,mod(i*250-dx*1.1,2000)-200,1810+(i*53)%80,18,['#ffe27a','#fff','#ffb3dc'][i%3]);vagalumes(A,t,6)}
// ---- encruzilhada vista de trás da turma: um caminho para cada lado da tela
const pt=(l,u)=>{const q=1-u;return[540+l*u*u*425,q*q*1740+2*q*u*1330+u*u*1118]};
const larg=u=>lp(250,30,Math.pow(u,.75));
function trilha(A,l,cor,ex){const c=A.c;c.beginPath();const P=[];for(let i=0;i<=24;i++){const u=i/24;P.push([...pt(l,u),larg(u)+ex])}c.moveTo(540-290-ex,1960);for(const[x,y,w]of P)c.lineTo(x-w,y);for(const[x,y,w]of P.reverse())c.lineTo(x+w,y+(l>0?6:0));c.lineTo(540+290+ex,1960);c.closePath();c.fillStyle=cor;c.fill()}
function encruza(A,t,v=0){const c=A.c;ceu(A,t);morro(A,1035,40,'#7d7fc4',v,210);morro(A,1105,16,'#5a9fa0',2+v,260);c.fillStyle='#57ab80';c.fillRect(-60,1118,1200,900);
 for(const l of[-1,1])trilha(A,l,'#b98f6d',10);for(const l of[-1,1])trilha(A,l,'#e6c79f',0);
 for(let i=0;i<9;i++)A.elipse(400+(i*173)%290,1520+(i*89)%360,18,6,i%2?'#d3b088':'#f3dfc0',0);
 // meio: árvores e a placa das duas direções
 if(v%2){moita(A,440,1185,.62,'#7ccb98');moita(A,650,1190,.68,'#6cbf8a')}else{arvore(A,450,1205,.62);arvore(A,632,1205,.68,'#57a97c')}
 A.linha([[540,1330],[540,1150]],L,30);A.linha([[540,1330],[540,1150]],'#a9764c',16);for(const l of[-1,1])A.grupo(540,l<0?1165:1225,1,0,()=>{A.poli([[-l*40,-26],[l*74,-26],[l*108,0],[l*74,26],[-l*40,26]],'#ffe0a3',8);A.circulo(l*20,0,6,'#a9764c',0)});
 moita(A,60,1500,1.05,'#7ccb98');moita(A,1020,1500,1.05,'#7ccb98');for(let i=0;i<10;i++){const x=i%2?70+(i*61)%190:1010-(i*67)%190;flor(A,x,1300+(i*97)%130,14,['#fff','#ffb3dc','#ffe27a'][i%3])}vagalumes(A,t,8)}
// turma na encruzilhada. g = virada (0 de frente, 1 de costas); u = caminhada pelo lado l (0..1)
const LUG={fuba:[125,1700,.54,1],vovo:[340,1650,.62,0],pipa:[660,1700,.53,2],jaja:[880,1700,.52,3]};
function turma(A,t,o={}){const L2=Object.entries(LUG).map(([n,[x,y,s,i]])=>{const w=cl((o.u||0)-i*.13),m=su(w/.35),q=pt(o.l||1,cl(w)),z=lp(1,.34,Math.pow(w,.85));return{n,x:lp(x,q[0],m),y:lp(y,q[1]+20,m),s:s*z,w}}).sort((a,b)=>a.y-b.y);
 for(const p of L2){const an=p.w>0&&(o.u||0)<1,q={t:t+p.x*.002,braco:[.95,.95],...(o.op?.[p.n]||{}),...o.todos,pulo:(an?hop(t,9,22*p.s):0)+(o.pulo||0),giro:an?S(t*9)*.04:0};p.n==='vovo'?guia(A,p.x,p.y,p.s,q,o.g||0):vira(A,p.n,p.x,p.y,p.s,q,o.g||0)}}
// seta grandona, apontando para o lado l
const seta=(A,x,y,l,z,t)=>A.grupo(x+l*S(t*6)*18,y,[z*l,z],0,()=>{A.poli([[-150,-36],[30,-36],[30,-92],[165,0],[30,92],[30,36],[-150,36]],'#ff8a3d',13);A.linha([[-122,-10],[44,-10]],'#ffc48f',12)});
const nuvem=(A,x,y,s,k='#f3efff')=>A.grupo(x,y,s,0,()=>{for(const w of[10,0]){for(const[a,b,r]of[[-110,10,66],[-30,-38,88],[72,-14,76],[132,22,52]])A.circulo(a,b,r-(w?0:5),k,w);if(w)A.caixa(-170,14,350,62,31,k,w)}A.caixa(-164,10,338,60,30,k,0);A.elipse(-50,-66,34,16,'#fff',0,-.4)});
const LD=815,LE=265,EY=640; // estrela do lado direito, do lado esquerdo, altura
const TX=(A,s,t,t0,k='#ffd23f',tam=170,y=350)=>{if(t>=t0)A.texto(s,540,y,tam*A.quica((t-t0)/.4),k)};
const perg=(A,s,t,e,tam=165)=>{if(!e.falando&&t>1)A.texto(s,540,350,tam*(1+S(t*4)*.025),'#ffd23f')};
// resposta: fala de frente apontando, a turma vira e segue pelo lado certo
function segue(A,t,e,l,quem,v,est){encruza(A,e.T,v);estrela(A,(l>0?LD:LE)+0,EY+S(t*1.8)*10,122,{t,emocao:'rindo',olharY:.6,...est});const g=su((t-1.9)/.45),u=cl((t-2.25)/1.7);
 const ap=n=>({braco:l>0?[.95,-.5+S(t*7)*.12]:[-.5+S(t*7)*.12,.95],olharX:l*.8,olharY:-.7,boca:n===quem?e.boca:0,emocao:n===quem?'feliz':'rindo'});
 turma(A,t,{g,u,l,op:{fuba:ap('fuba'),pipa:ap('pipa'),jaja:ap('jaja'),vovo:{olharX:l*.8,olharY:-.7}}});if(t>.35)seta(A,l>0?430:650,EY+10,l,1.05*A.quica((t-.35)/.4),t);TX(A,l>0?'DIREITA!':'ESQUERDA!',t,.35,'#ffd23f',165)}
// caminhada de lado: a Vovó vai na frente com a lanterna
function fila(A,t,e,o={}){const V=330,dx=(o.dx0||0)+t*V;estrada(A,e.T,dx);estrela(A,455+S(t*.9)*40,600+S(t*1.8)*14,132,{t,olharX:.1,olharY:.9,emocao:o.ri?'rindo':'feliz',...o.est});
 const w=i=>({t:t+i*.23,andar:true,olharX:.7,olharY:-.5,braco:[.7+S(t*9+i)*.25,.7-S(t*9+i)*.25],pulo:hop(t+i*.2,9,12)});
 A.personagem('jaja',548,1640,.58,{...w(1),olharX:.1,olharY:-1,emocao:'feliz',...(o.jaja||{})});if(o.depois)o.depois(dx);guia(A,770,1650,.76,{...w(0),andar:0,giro:S(t*9)*.025,olharY:0,...(o.vovo||{})});A.personagem('pipa',318,1655,.57,{...w(2),...(o.pipa||{})});A.personagem('fuba',122,1650,.55,{...w(3),braco:[.95,.8]})}
// ---- a festa: casa enfeitada, luzinhas e mesa
function festa(A,t){const c=A.c;ceu(A,t);morro(A,1040,40,'#7d7fc4',1,230);arvore(A,60,1330,1.5);arvore(A,1025,1330,1.5,'#57a97c');c.fillStyle='#57ab80';c.fillRect(-60,1290,1200,700);
 A.grupo(540,1336,.86,0,()=>{A.caixa(150,-1,0,0,0,null,0);A.caixa(-390,-650,780,650,6,'#fff0dc',10);c.fillStyle='#3b8fd8';c.fillRect(-385,-74,770,74);A.poli([[-455,-640],[-350,-800],[350,-800],[455,-640]],'#d9694a',11);for(let i=0;i<4;i++)for(let k=0;k<13;k++){c.beginPath();c.arc((k-6)/6.6*(368+i*22),-766+i*35,23,PI*.12,PI*.88);tr(c,'#b84f35',7)}A.caixa(-468,-658,936,34,14,'#b84f35',9);
  for(const x of[-262,262]){brilho(A,x,-340,230,'255,224,120',.5);A.caixa(x-85,-440,170,200,8,'#ffe27a',9);A.linha([[x,-436],[x,-244]],L,8);A.linha([[x-80,-340],[x+80,-340]],L,8);A.caixa(x-98,-244,196,24,8,'#fff',8)}A.caixa(-112,-476,224,476,8,'#ffd86b',10);brilho(A,0,-200,300,'255,240,170',.5)});
 c.beginPath();c.ellipse(540,1640,760,300,0,0,7);c.fillStyle='#e6c79f';c.fill();brilho(A,540,1560,620,'255,225,150',.45);
 // luzinhas em dois varais
 for(const[y,q]of[[640,70],[800,60]]){c.beginPath();const P=i=>{const u=i/10;return[-20+u*1120,y+S(u*PI*2+PI)*0+abs(S(u*PI*2))*q]};for(let i=0;i<=60;i++){const u=i/60;c.lineTo(-20+u*1120,y+abs(S(u*PI*2))*q)}tr(c,L,6);for(let i=0;i<=10;i++){const[x,Y]=P(i);const on=.7+.3*S(t*2.4+i*1.9),k=['255,120,140','255,220,90','110,210,255','150,235,130'][i%4];c.save();c.globalAlpha=on;brilho(A,x,Y+22,62,k,.75);c.restore();A.circulo(x,Y+22,17,`rgb(${k})`,6)}}}
function mesa(A,x,y,s){A.grupo(x,y,s,0,()=>{for(const d of[-150,150])A.caixa(d-13,-150,26,150,6,'#a9764c',8);A.poli([[-205,-190],[205,-190],[220,-80],[-220,-80]],'#ff8fab',9);for(let i=0;i<7;i++)A.circulo(-168+i*56,-126,11,'#fff',0);A.caixa(-215,-206,430,30,12,'#ffd0dc',9);
 A.elipse(-60,-212,112,16,'#fff',8);A.caixa(-140,-300,160,86,16,'#d98a4e',9);A.caixa(-144,-316,168,42,20,'#fff3dd',8);A.circulo(-60,-332,18,'#ff5d73',7);A.poli([[84,-300],[168,-300],[158,-210],[94,-210]],'#ffb13d',8);A.elipse(126,-300,43,11,'#ffd98a',7)})}
const folhas=(A,x,y,s,g)=>A.grupo(x,y,s,g,()=>{for(const[a,b,r]of[[-70,6,-.7],[70,6,.7],[-34,-18,-.3],[34,-18,.3],[0,-26,0]])A.elipse(a,b,20,38,'#5bb286',7,r);flor(A,-48,8,18,'#ff9cc8');flor(A,46,6,18,'#ffd23f')});
const cenas=[
// 1. gancho: a estrela bem de perto ri e pisca; a câmera abre e mostra a turma
{quem:'narrador',fala:'A estrela sabe o caminho da festa!',min:3.4,sons:[['plim',.1],['pop',1],['plim',1.6]],desenha(A,t,e){const k=su((t-1.1)/1),z=lp(2.1,1,k);A.grupo(540,lp(860,960,k),z,0,()=>{A.c.translate(-540,lp(-640,-960,k));estrada(A,e.T,0);estrela(A,540,640,150,{t,emocao:t>.35&&t<1?'rindo':'feliz',pisc:t>2.4&&t<2.9,olharY:k>.5?.8:0,giro:t<1?S(t*12)*.07:0});
 const o=i=>({t:t+i,olharX:[0,.7,-.2,-.7][i],olharY:-1,braco:.8,emocao:'feliz'});if(k>0){A.personagem('fuba',165,1650,.62,o(1));guia(A,405,1610,.72,o(0));A.personagem('pipa',690,1660,.58,o(2));A.personagem('jaja',905,1650,.52,o(3))}})}},
// 3. juntos, com um adulto
{quem:'vovo',fala:'Vamos juntos, com a minha lanterna!',min:3.4,sons:[['tum',.3],['tum',1],['tum',1.7],['tum',2.4]],desenha(A,t,e){fila(A,t,e,{vovo:{boca:e.boca,emocao:'feliz'},jaja:{olharX:.7,olharY:-.5}})}},
// 4. encruzilhada 1: estrela à direita
{quem:'narrador',fala:'Dois caminhos! Onde está a estrela?',pausa:2.9,sons:[['pop',.1],['pop',.6]],desenha(A,t,e){encruza(A,e.T,0);estrela(A,LD,EY+S(t*1.8)*10,122,{t,olharY:.5});turma(A,t,{op:{fuba:{olharX:S(t*2.2)},pipa:{olharX:-S(t*2.2)},jaja:{olharX:S(t*2.2+1)},vovo:{olharX:0}}});perg(A,'ONDE ESTÁ?',t,e)}},
{quem:'fuba',fala:'Do lado direito da tela! Vamos lá!',min:4.1,sons:[['plim',.35],['vup',1.9],['tum',2.4],['tum',2.8],['tum',3.2],['tum',3.6]],desenha(A,t,e){segue(A,t,e,1,'fuba',0)}},
// 6. o Jajá anda olhando só para cima e atravessa a moita
{quem:'narrador',fala:'E o Jajá só olha para a estrela!',min:4.1,sons:[['tum',.3],['tum',.9],['vup',1.75],['pop',2],['pop',2.2],['boing',2.6],['plim',3]],desenha(A,t,e){const xb=310+(1.95-t)*430,f=t>2.1,ri=t>2.5;estrada(A,e.T,1500+t*330);estrela(A,560+S(t*.9)*40,600+S(t*1.8)*14,132,{t,olharX:-.4,olharY:.9,emocao:ri?'rindo':'feliz'});
 const w=i=>({t:t+i*.23,andar:true,olharX:ri?-.8:.7,olharY:0,emocao:ri?'rindo':'feliz',braco:[.7+S(t*9+i)*.25,.7-S(t*9+i)*.25],pulo:hop(t+i*.2,9,10)});
 guia(A,852,1560,.62,{...w(0),andar:0,giro:S(t*9)*.025});A.personagem('fuba',668,1570,.46,w(3));A.personagem('pipa',505,1575,.46,w(2));
 const pj=hop(t+.23,9,14);A.personagem('jaja',300,1770,.84,{...w(1),pulo:pj,olharX:f?.2:.35,olharY:f?0:-1,emocao:f&&t<3.1?'surpreso':'feliz'});if(f)folhas(A,300,1770-pj-545,1.05*A.quica((t-2.1)/.35),S(t*9)*.04);
 if(xb>-260)moita(A,xb,1800,1.85,'#6cbf8a');const u=(t-1.8)/.9;if(u>0&&u<1)for(let i=0;i<10;i++){const l=i%2?1:-1;A.c.save();A.c.globalAlpha=1-u;A.elipse(xb+l*(170+i*30*u),1600-u*(190+i*26)+u*u*260,13,25,i%3?'#5bb286':'#ffd23f',6,i+t*4);A.c.restore()}vagalumes(A,t+3,6)}},
// 7. encruzilhada 2: estrela à esquerda
{quem:'narrador',fala:'Mais dois caminhos! Aponte para a estrela!',pausa:2.9,sons:[['pop',.1],['pop',.6]],desenha(A,t,e){encruza(A,e.T,1);estrela(A,LE,EY+S(t*1.8)*10,122,{t:t+1,olharY:.5});turma(A,t,{op:{fuba:{olharX:-S(t*2.2)},pipa:{olharX:S(t*2.2)},jaja:{olharX:-S(t*2.2+1)},vovo:{olharX:0}}});perg(A,'APONTE!',t,e,185)}},
{quem:'pipa',fala:'Do lado esquerdo da tela! Vamos lá!',min:4.1,sons:[['plim',.35],['vup',1.9],['tum',2.4],['tum',2.8],['tum',3.2],['tum',3.6]],desenha(A,t,e){segue(A,t,e,-1,'pipa',1)}},
// 9. encruzilhada 3: escondida atrás da nuvem da direita (a ponta e o brilho aparecem)
{quem:'narrador',fala:'Ela se escondeu! Atrás de qual nuvem?',pausa:2.9,sons:[['vup',.2],['pop',.8]],desenha(A,t,e){encruza(A,e.T,2);const k=su(t/.6),r=S(t*9)*.05;estrela(A,LD,lp(500,EY-22,k)+S(t*7)*5,122,{t,emocao:'rindo',giro:r});nuvem(A,LE,EY+30,1.02);nuvem(A,lp(1350,LD,k),EY+42+S(t*7)*3,1.02);turma(A,t,{op:{fuba:{olharX:S(t*2.2),olharY:-.4},pipa:{olharX:-S(t*2.2),olharY:-.4},jaja:{olharX:S(t*2.2+1),olharY:-.4},vovo:{olharX:0}}});perg(A,'QUAL NUVEM?',t,e,150)}},
{quem:'estrela',fala:'Vocês me acharam do lado direito!',min:4.1,sons:[['boing',.1],['plim',.4],['vup',1.9],['tum',2.4],['tum',2.8],['tum',3.2],['tum',3.6]],desenha(A,t,e){const k=su(t/.45);segue(A,t,e,1,'',2,{boca:e.boca,emocao:e.falando?'feliz':'rindo'});if(k<1)nuvem(A,LE-k*480,EY+30,1.02);if(k<1)nuvem(A,LD+k*480,EY+42,1.02)}},
// 11. chegada
{quem:'vovo',fala:'Chegamos à festa, todos juntos!',min:3.2,sons:[['plim',.2],['pop',.9],['pop',1.2],['pop',1.5],['plim',2]],desenha(A,t,e){festa(A,e.T);A.confete(t+2,24);estrela(A,540,lp(330,560,su(t/1)),130,{t,emocao:'rindo'});const k=su(t/1.1);A.grupo(lp(-900,0,k),0,1,0,()=>grupoF(A,t,{an:k<1,op:{vovo:{boca:e.boca},fuba:{emocao:'rindo',braco:-.5},pipa:{emocao:'rindo',braco:-.5},jaja:{emocao:'rindo',braco:-.5}},dan:k>=1}))}},
// 12. a pergunta do Fubá
{quem:'fuba',fala:'Estrela, como você sabia o caminho?',min:3.1,pausa:.6,sons:[['pop',.1],['pop',2.5]],desenha(A,t,e){festa(A,e.T);const s=t>2.4;estrela(A,540,560+S(t*1.8)*10,130,{t,olharX:s?S(t*7)*.9:-.7,olharY:s?-.2:.7,emocao:s?'surpreso':'feliz'});grupoF(A,t,{op:{fuba:{boca:e.boca,braco:[.8,-.7],olharX:.6,olharY:-1},pipa:{olharX:-.1,olharY:-1},jaja:{olharX:-.6,olharY:-1},vovo:{olharX:.1,olharY:-1}}})}},
// 13. piada
{quem:'estrela',fala:'Eu não sabia! Eu só segui vocês!',min:3.9,sons:[['boing',.1],['boing',2.4],['pop',2.6],['pop',2.75]],desenha(A,t,e){festa(A,e.T);const f=t>2.3;estrela(A,540,570+S(t*1.8)*10,lp(130,165,su(t/.5)),{t,boca:e.boca,emocao:f?'rindo':'feliz',olharY:.5});const q={olharY:-1,emocao:f?'surpreso':'feliz',pulo:f?S(cl((t-2.3)/.4)*PI)*50:0,braco:f?-.2:.8};grupoF(A,t,{op:{fuba:{...q,olharX:.6},pipa:q,jaja:{...q,olharX:-.6},vovo:{olharY:-1}}})}},
// 14. final: a estrela desce para a festa
{quem:'jaja',fala:'Mas nós estávamos seguindo você!',min:4,sons:[['vup',.7],['boing',1.6],['plim',2.5]],desenha(A,t,e){festa(A,e.T);A.confete(t+2,34);const k=su((t-.7)/1),r={emocao:'rindo',braco:-.5+S(t*6)*.3};grupoF(A,t,{dan:t>1.7,estrela:()=>estrela(A,lp(540,850,k),lp(570,1040,k)-S(k*PI)*60-(t>1.7?hop(t,5,30):0),lp(165,125,k),{t,emocao:'rindo'}),op:{fuba:r,pipa:r,jaja:{...r,boca:e.boca,emocao:e.falando?'feliz':'rindo'},vovo:{emocao:'rindo'}}});TX(A,'FIM!',t,2.5,'#ffd23f',220)}}];
// a turma na festa: Vovó atrás, mesa ao lado, os três na frente
function grupoF(A,t,o={}){const m=(n,i)=>{const q=o.op?.[n]||{};return{t:t+i*1.3,braco:.8,...q,andar:o.an,pulo:(q.pulo||0)+(o.dan?hop(t+i*.17,5,20):0)}};if(!o.an)mesa(A,820,1475,.82);guia(A,415,1430,.8,m('vovo',0));o.estrela&&o.estrela();A.personagem('fuba',160,1720,.64,m('fuba',1));A.personagem('jaja',878,1730,.54,m('jaja',3));A.personagem('pipa',o.op?.pipa?.x||600,1740,.6,m('pipa',2))}
module.exports={titulo:'A estrela que mostra o caminho ⭐',
descricao:'A turma quer chegar à festa e segue uma estrela risonha, sempre junto com a Vovó Tita e a lanterna dela. Em cada encruzilhada, aponte na tela onde a estrela está: direita ou esquerda? No fim, a estrela conta um segredo engraçado.\n#desenhoinfantil #direitaeesquerda #turmadofubá',
capa:{texto:'ONDE ESTÁ?',t:7.6},musica:{bpm:84,tom:60,melodia:[0,null,4,null,7,null,4,null,9,null,7,null,4,null,null,null,5,null,9,null,7,null,4,null,2,null,4,2,0,null,null,null],baixo:[0,9,5,7,0,5,7,0]},cenas};
