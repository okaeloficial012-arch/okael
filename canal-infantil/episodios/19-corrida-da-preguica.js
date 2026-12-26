// A corrida da preguiça: a Nina anda devagar, passa a noite no caminho e chega feliz de manhã.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const CH=1560; // chão da pista
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mod=(v,n)=>((v%n)+n)%n;
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
// cor ao longo do dia: h = 0 dia, 1 fim de tarde, 2 noite, 3 nascer do sol, 4 dia
const cor=(l,h)=>{h=cl(h,0,3.999);const i=h|0,f=h-i,a=hex(l[i]),b=hex(l[i+1]);return'rgb('+a.map((v,k)=>Math.round(v+(b[k]-v)*f)).join(',')+')'};
const inter=(l,h)=>{h=cl(h,0,3.999);const i=h|0,f=h-i;return l[i]+(l[i+1]-l[i])*f};
const nuvem=(A,x,y,s,q)=>A.grupo(x,y,s,0,()=>{const c=A.c;c.fillStyle=q;c.beginPath();c.arc(-70,10,50,0,2*PI);c.arc(0,-20,70,0,2*PI);c.arc(75,10,52,0,2*PI);c.fill();c.fillRect(-75,5,150,57)});
function lugar(A,t,h=0,rola=0){const c=A.c,g=c.createLinearGradient(0,0,0,1300);
 g.addColorStop(0,cor(['#8edcff','#8f7bd6','#26215c','#8fa8ee','#8edcff'],h));g.addColorStop(1,cor(['#e6fbff','#ffc08a','#5a4fae','#ffd9a8','#e6fbff'],h));c.fillStyle=g;c.fillRect(0,0,1080,1920);
 const n=cl(1-abs(h-2)*1.4);if(n>0){for(let i=0;i<45;i++){c.globalAlpha=n*(.65+.3*S(t+i));A.circulo((i*667.4)%1080,(i*i*37+i*211)%1050,4+i%4,'#fff6c9',0)}c.globalAlpha=1}
 const sx=h<2?890:190,sy=inter([260,960,1500,1010,270],h);A.grupo(sx,sy,1,t*.15,()=>{for(let i=0;i<12;i++){c.rotate(PI/6);A.caixa(-11,125,22,50,11,'#ffc93c',0)}});A.circulo(sx,sy,105,'#ffd95a',0);
 const ly=290+Math.min(1,abs(h-2)*2.4)*1300;A.circulo(860,ly,100,'#fff1b8',0);A.circulo(830,ly-25,16,'#f3dc92',0);A.circulo(890,ly+30,20,'#f3dc92',0);
 const nc=cor(['#ffffff','#ffd9c9','#6d64b8','#ffe6d6','#ffffff'],h);nuvem(A,(t*14+240)%1400-160,360,.9,nc);nuvem(A,(t*9+820)%1400-160,560,.65,nc);
 const morro=(y,a,l,f,k)=>{c.beginPath();c.moveTo(0,1920);for(let x=0;x<=1080;x+=30)c.lineTo(x,y+S((x+rola*k)/230+f)*a);c.lineTo(1080,1920);c.fillStyle=cor(l,h);c.fill()};
 morro(1130,55,['#a5e08a','#9fb56a','#3d6b5c','#a9cf86','#a5e08a'],1,.15);
 for(let i=0;i<4;i++){const x=mod(i*390+120-rola*.4,1560)-240;A.caixa(x-16,1130,32,130,10,cor(['#a06a42','#8a5a48','#4a3d55','#9a6a4a','#a06a42'],h),0);const f=cor(['#5db85a','#6f9a55','#2f5749','#63ac5c','#5db85a'],h);A.circulo(x,1080,88,f,0);A.circulo(x-58,1130,58,f,0);A.circulo(x+58,1130,58,f,0)}
 morro(1270,22,['#79cf6b','#84a558','#315f4e','#80c06c','#79cf6b'],3,.6);
 // pista de grama aparada com linhas de giz
 c.fillStyle=cor(['#93dd7c','#9fb866','#3f7560','#97cf7e','#93dd7c'],h);c.fillRect(0,1420,1080,270);c.fillStyle=cor(['#84d36f','#90ab5c','#386a57','#89c572','#84d36f'],h);for(let i=0;i<5;i++)c.fillRect(mod(i*280-rola,1400)-200,1420,140,270);
 const gz=cor(['#ffffff','#ffeeda','#b9bde8','#fff3e0','#ffffff'],h);A.linha([[-20,1420],[1100,1420]],gz,12);A.linha([[-20,1690],[1100,1690]],gz,12);
 for(let i=0;i<9;i++){const x=mod((i*271)-rola,1300)-110,y=1745+(i*67)%130;for(let k=0;k<5;k++)A.circulo(x+C(k*2*PI/5)*13,y+S(k*2*PI/5)*13,9,['#fff','#ffb3c7','#ffe27a'][i%3],0);A.circulo(x,y,8,'#ffb020',0)}
 if(n>0){for(let i=0;i<9;i++){c.globalAlpha=n*(.45+.45*S(t*2.4+i*1.9));const x=mod(i*137+S(t*.7+i)*60-rola*.3,1080),y=1010+(i*83)%330+S(t+i*2)*30;A.circulo(x,y,20,'rgba(246,255,140,.35)',0);A.circulo(x,y,8,'#f6ff8c',0)}c.globalAlpha=1}}
// Nina, a preguiça. x,y = chão. passo = fase do andar; braco como no motor: -1.4 para cima, 1 para baixo
function nina(A,x,y,s,o={}){const c=A.c,t=o.t||0,b=Array.isArray(o.braco)?o.braco:[o.braco??.95,o.braco??.95],w=o.passo==null?0:S(o.passo),PELO='#a88a6b',ESC='#7d5f49',CLA='#f6e4c6';
 const pisca=t%4.3<.22,resp=1+S(t*2)*.012;
 c.save();c.globalAlpha*=.18;A.elipse(x,y+6,185*s,28*s,'#000',0);c.restore();
 A.grupo(x,y-(o.pulo||0),[s/resp,s*resp],(o.giro||0)+w*.045,()=>{
  for(const d of[-1,1]){const l=Math.max(0,w*d)*42;A.elipse(d*78,-26-l,62,32,PELO,9);for(const k of[-1,0,1])A.elipse(d*78+k*26,-8-l,9,15,'#fff3da',6)}
  A.elipse(0,-180,146,162,PELO,9);A.elipse(0,-158,96,112,'#c9ab88',0);
  for(const[a,q]of[[-34,-205],[30,-190],[-12,-150],[38,-125],[-44,-128]])A.linha([[a-13,q],[a,q+13],[a+13,q]],'#ad8e6d',7);
  const braco=(d,a)=>{const ax=d*112,ay=-262,R=205,hx=ax+d*C(a)*R*.82,hy=ay+S(a)*R,ex=ax+d*(C(a)*R*.5+34),ey=ay+S(a)*R*.42;
   const p=()=>{c.beginPath();c.moveTo(ax,ay);c.quadraticCurveTo(ex,ey,hx,hy);c.lineCap='round'};
   const an=Math.atan2(hy-ey,hx-ex);for(const k of[-.55,0,.55]){const u=an+k,q=[hx+C(u)*24,hy+S(u)*24],z=[hx+C(u)*58,hy+S(u)*58];A.linha([q,z],L,25);A.linha([q,z],'#fff3da',12)}
   p();c.strokeStyle=L;c.lineWidth=74;c.stroke();p();c.strokeStyle=PELO;c.lineWidth=56;c.stroke()};
  braco(-1,b[0]);braco(1,b[1]);
  A.grupo(0,-318,1,(o.cabeca||0),()=>{
   c.beginPath();const pt=[[-168,-90],[-186,-20],[-150,40],[-80,72],[0,80],[80,72],[150,40],[186,-20],[168,-90],[120,-168],[62,-190],[48,-226],[18,-198],[-8,-240],[-34,-198],[-66,-218],[-74,-184],[-126,-162]];
   pt.forEach((q,i)=>{const n=pt[(i+1)%pt.length],m=[(q[0]+n[0])/2,(q[1]+n[1])/2];i?c.quadraticCurveTo(q[0],q[1],m[0],m[1]):c.moveTo(m[0],m[1])});c.quadraticCurveTo(pt[0][0],pt[0][1],(pt[0][0]+pt[1][0])/2,(pt[0][1]+pt[1][1])/2);c.closePath();c.fillStyle=PELO;c.fill();c.strokeStyle=L;c.lineWidth=9;c.lineJoin='round';c.stroke();
   A.elipse(0,-50,138,104,CLA,0);A.elipse(-84,-58,56,34,ESC,0,-.42);A.elipse(84,-58,56,34,ESC,0,.42);
   for(const d of[-1,1]){const X=d*66,Y=-66;if(o.emocao==='rindo'||pisca){c.beginPath();o.emocao==='rindo'?c.arc(X,Y+8,22,PI,2*PI):c.arc(X,Y-4,22,0,PI);c.strokeStyle='#fff';c.lineWidth=10;c.lineCap='round';c.stroke()}
    else{A.circulo(X,Y,28,'#fff',6);const ox=(o.olharX||0)*9,oy=(o.olharY||0)*8+3;A.circulo(X+ox,Y+oy,17,L,0);A.circulo(X+ox-6,Y+oy-6,6,'#fff',0);
     if(o.emocao!=='surpreso'){c.beginPath();c.arc(X,Y,30,PI*1.06,PI*1.94);c.closePath();c.fillStyle=ESC;c.fill();c.strokeStyle=L;c.lineWidth=6;c.stroke()}}}
   A.elipse(-112,-8,24,15,'#ff9d9d',0);A.elipse(112,-8,24,15,'#ff9d9d',0);A.elipse(0,-34,27,18,L,0);A.elipse(-8,-40,8,4,'#8d7a90',0);
   const q=o.boca||0;if(q>.08||o.emocao==='rindo'&&o.boca==null){const k=o.boca==null?.55:q;c.beginPath();c.moveTo(-56,-6);c.quadraticCurveTo(0,8,56,-6);c.quadraticCurveTo(44,12+k*62,0,12+k*62);c.quadraticCurveTo(-44,12+k*62,-56,-6);c.closePath();c.fillStyle='#a3324a';c.fill();c.strokeStyle=L;c.lineWidth=8;c.stroke()}
   else{c.beginPath();c.moveTo(-62,-10);c.quadraticCurveTo(0,40,62,-10);c.strokeStyle=L;c.lineWidth=9;c.lineCap='round';c.stroke()}
   A.grupo(118,-150,1,S(t*1.4)*.1,()=>{for(let i=0;i<5;i++)A.circulo(C(i*2*PI/5-.3)*25,S(i*2*PI/5-.3)*25,19,'#ff8fb8',6);A.circulo(0,0,16,'#ffd23f',6)});
   o.topo&&o.topo()})})}
// caracol amigo, virado para a direita
function caracol(A,x,y,s,t,dorme){A.grupo(x,y,s,0,()=>{const c=A.c,k=dorme?0:S(t*4)*6;c.beginPath();c.moveTo(-105-k,0);c.quadraticCurveTo(-60,-34,20,-32);c.quadraticCurveTo(52,-34,56,-92);c.quadraticCurveTo(84,-128,112,-92);c.quadraticCurveTo(122,0,70,0);c.closePath();c.fillStyle='#ffd08a';c.fill();c.strokeStyle=L;c.lineWidth=8;c.lineJoin='round';c.stroke();
 A.circulo(-18,-78,62,'#c58bf2',8);c.beginPath();for(let i=0;i<=40;i++){const a=i*.29,r=48-i*1.15;const q=[-18+C(a)*r,-78+S(a)*r];i?c.lineTo(...q):c.moveTo(...q)}c.strokeStyle='#8a4fc0';c.lineWidth=9;c.lineCap='round';c.stroke();
 for(const d of[-14,16]){A.linha([[84+d*.6,-108],[84+d*1.5,-146]],L,8);if(dorme)A.linha([[76+d*1.5,-150],[92+d*1.5,-150]],L,9);else{A.circulo(84+d*1.5,-152,14,'#fff',6);A.circulo(88+d*1.5,-152,6,L,0)}}
 c.beginPath();c.arc(92,-72,15,.1,PI*.8);c.strokeStyle=L;c.lineWidth=6;c.stroke()})}
const poeira=(A,x,y,t,n=4)=>{for(let i=0;i<n;i++){const q=mod(t*2+i/n,1);A.c.save();A.c.globalAlpha=.75*(1-q);A.circulo(x-q*190,y-q*60-i*6,18+q*38,'#fffbe8',0);A.c.restore()}};
// arco de chegada: postes e faixa xadrez
function arco(A,x,y=1440,s=1){A.grupo(x,y,s,0,()=>{for(const d of[-1,1]){A.caixa(d*265-20,-720,40,725,14,'#ff5d73',9);for(let i=0;i<4;i++)A.caixa(d*265-20,-650+i*170,40,60,0,'#fff',6);A.circulo(d*265,-735,30,'#ffd23f',9)}
 A.caixa(-285,-700,570,120,16,'#fff',9);const c=A.c;c.save();c.beginPath();c.roundRect(-280,-695,560,110,12);c.clip();for(let i=0;i<14;i++)for(let j=0;j<3;j++)if((i+j)%2)A.caixa(-280+i*40,-695+j*37,40,37,0,L,0);c.restore()})}
const corre=t=>[-.9+S(t*15)*.3,-.9-S(t*15)*.3];
const zz=(A,x,y,t)=>{for(let i=0;i<3;i++){const q=mod(t*.4+i/3,1);A.c.save();A.c.globalAlpha=Math.sin(q*PI);A.texto('Z',x+q*70+S(q*6)*12,y-q*190,44+q*42,'#cfe0ff');A.c.restore()}};
const JA=2.6;
const cenas=[
// 1. largada: o Jajá dispara, a Nina começa a levantar o pé
{quem:'narrador',fala:'O jacaré e a preguiça vão correr!',min:4.2,sons:[['pop',.1],['boing',JA],['vup',JA+.05],['plim',3.5]],desenha(A,t){lugar(A,t);const foi=t-JA,c=A.c;
 for(let i=0;i<2;i++)for(let j=0;j<10;j++)A.caixa(900+i*27,1426+j*26,27,26,0,(i+j)%2?L:'#fff',0);
 const jx=foi<0?285:285-50*A.suave(foi/.15)+Math.max(0,foi-.15)**2*4600;
 if(jx<1500){poeira(A,jx-130,1450,t,foi<0?4:6);A.personagem('jaja',jx,1470,.86,{t,andar:true,braco:corre(t),olharX:1,emocao:'feliz',giro:foi>0?.12:S(t*30)*.015})}
 if(foi>0&&foi<1.5)poeira(A,420+foi*400,1450,foi*.6,6);
 const k=A.suave((foi-.4)/1.1);nina(A,690+k*45,1670,.98,{t,passo:k*1.4,braco:[.95,.95-k*.9],olharX:foi>.3?1:.2,emocao:foi>.2&&foi<.9?'surpreso':'feliz'});
 if(t>.15&&foi<0)A.texto('PREPARA!',540,440,170*A.quica((t-.15)/.5),'#ffd23f');if(foi>=0)A.texto('JÁ!',540,440,260*A.quica(foi/.5),'#a8f07a')}},
// 2. apresentação da Nina, com a folhinha
{quem:'nina',fala:'Sou a preguiça Nina e ando devagar.',min:3.8,sons:[['pop',2.4]],desenha(A,t,e){lugar(A,t,0,t*12);
 const q=cl(t/2.4),fx=560+S(q*11)*170*(1-q),fy=A.lerp(240,-1,q)+0;nina(A,520,1650,1.4,{t,boca:e.boca,passo:t*1.7,braco:[.95,-.5+S(t*1.5)*.35],olharY:-.7*(1-q),emocao:'feliz'});
 const gy=A.lerp(230,872,q);folha(A,q<1?fx:520+S(t*1.7)*30,q<1?gy:872,1.1,q<1?S(q*11+1)*.7:.1)}},
// 3. rápido!
{quem:'jaja',fala:'Corra no lugar bem rápido comigo!',pausa:2.6,sons:[['vup',.1],['boing',2.2],['boing',3],['boing',3.8],['boing',4.6]],desenha(A,t,e){lugar(A,t,0,t*950);poeira(A,330,1560,t,6);
 for(let i=0;i<5;i++){const x=mod(i*310-t*1700,1500)-200;A.linha([[x,820+i*115],[x+150,820+i*115]],'rgba(255,255,255,.7)',10)}
 A.personagem('jaja',540,1600,1.32,{t:t*1.5,boca:e.boca,andar:true,braco:corre(t),pulo:abs(S(t*13))*32,giro:.06,olharX:.6});A.texto('RÁPIDO!',540+S(t*30)*6,440,180*A.quica(t/.5),'#ffd23f')}},
// 4. devagar... o caracol passa e vira companheiro
{quem:'nina',fala:'Agora mexa bem devagar, igual a mim!',pausa:2.8,sons:[['pop',.2]],desenha(A,t,e){lugar(A,t,0,t*22);
 const w=t*1.35;nina(A,560,1610,1.3,{t,boca:e.boca,passo:w,braco:[.1+S(w)*.95,.1-S(w)*.95],olharX:t>2.4?.5*S(t*.8):0,olharY:t>3?.8:0,emocao:'feliz'});
 caracol(A,A.lerp(-160,900,cl(t/6.1)),1735,1.15,t);A.texto('DEVAGAR...',540,440+S(t*1.4)*14,165*A.suave(t/1),'#a5e8ff')}},
// 5. o Jajá chega
{quem:'jaja',fala:'Eu já cheguei! Cadê a Nina?',min:3.4,sons:[['vup',0],['tum',.75],['plim',.8]],desenha(A,t,e){lugar(A,t);arco(A,560);const q=A.suave(t/.8),x=A.lerp(-250,560,q);
 A.personagem('pipa',930,1510,.72,{t,emocao:'rindo',braco:-.9+S(t*12)*.3,olharX:-1});A.personagem('fuba',175,1510,.72,{t:t+1,emocao:'rindo',braco:-.9-S(t*12)*.3});if(t<.85)poeira(A,x-140,1630,t,6);
 A.personagem('jaja',x,1660,1.02,{t,boca:e.boca,andar:t<.8,braco:t<.8?corre(t):[-1,.5],olharX:t>1.6?-1:0,giro:t<.8?.1:t<1.2?-.12*S((t-.8)/.4*PI):0})}},
// 6. espera até o pôr do sol
{quem:'fuba',fala:'Será que a Nina ainda vem?',pausa:2.6,min:4.9,sons:[['tum',2.4],['tum',2.9],['tum',3.4],['pop',3.5]],desenha(A,t,e){const h=1.35*A.suave(t/(e.dur*.95));lugar(A,t,h);arco(A,540);
 const sono=t>3.3;A.personagem('jaja',200,1590,.82,{t,olharX:-1,braco:t<2?[.7,-1.05]:.8,giro:S(t*6)*.02});
 A.personagem('fuba',540,1630,.9,{t:t+2,boca:e.boca,olharX:-1,braco:[-.8,-.8+S(t*2)*.1]});
 A.personagem('pipa',875,1590,.82,{t:t+1,olharX:-.8,boca:sono?.9*S(cl((t-3.3)/1.2)*PI):0,pisca:sono&&t<4.5,braco:sono&&t<4.5?[.7,-1.1]:.7});}},
// 7. a noite da Nina
{quem:'nina',fala:'Que noite linda! Estou quase chegando.',min:4,sons:[['plim',.1],['plim',3.2]],desenha(A,t,e){lugar(A,t,2,t*20);const w=t*1.5;
 nina(A,540,1640,1.25,{t,boca:e.boca,passo:w,braco:[.5+S(w)*.4,-.75-S(t*1.2)*.15],olharX:.5,olharY:-1,emocao:'feliz',topo:()=>caracol(A,-30,-196,.62,t,true)})}},
// 8. a turma dorme na chegada
{quem:'narrador',fala:'A turma dormiu esperando por ela.',min:3.3,sons:[['pop',.1]],desenha(A,t){lugar(A,t,2);arco(A,540);const r=S(t*2)*.03;
 A.personagem('jaja',240,1650,.86,{t,emocao:'dormindo',giro:.07+r,braco:.9});A.personagem('pipa',845,1650,.86,{t,emocao:'dormindo',giro:-.07-r,braco:.9});A.personagem('fuba',540,1660,.92,{t,emocao:'dormindo',braco:.9});
 const c=A.c,o=S(t*2)*8;const pano=()=>{c.beginPath();c.moveTo(75,1478+o);c.quadraticCurveTo(300,1440-o,540,1462+o);c.quadraticCurveTo(790,1440-o,1005,1478+o);c.lineTo(1020,1690);c.quadraticCurveTo(540,1725,60,1690);c.closePath()};pano();c.fillStyle='#ff8fa8';c.fill();c.save();c.clip();for(let i=0;i<14;i++)A.circulo(110+(i%7)*145+(i>6?70:0),1540+(i>6?95:0),22,'#ffd0da',0);c.restore();pano();c.strokeStyle=L;c.lineWidth=10;c.stroke();
 zz(A,330,1020,t);zz(A,640,1000,t+.8);zz(A,900,1040,t+1.6)}},
// 9. amanhece
{quem:'fuba',fala:'O sol nasceu! Olha a Nina ali!',min:3.7,sons:[['plim',.1],['pop',1.9],['boing',2.1]],desenha(A,t,e){lugar(A,t,A.lerp(2.3,3.6,A.suave(t/2.2)));const v=t>1.9;
 arco(A,690,1440,.98);nina(A,150+t*9,1475,.52,{t,passo:t*1.7,braco:[.6,-.8+S(t*2)*.3]});caracol(A,285+t*9,1475,.5,t);
 [['jaja',470,1640],['fuba',700,1670],['pipa',925,1640]].forEach(([n,x,y],i)=>A.personagem(n,x,y,.8,{t:t+i,boca:i===1?e.boca:0,olharX:v?-1:0,emocao:i!==1&&t<1.1+i*.2?'dormindo':v&&i!==1?'surpreso':'feliz',braco:v?(i===1?[-.5,.5]:-1):[.8,-1+t*.6],pulo:v?abs(S((t-1.9)*8+i))*55*cl((3.7-t)*2.5):0}))}},
// 10. torcida
{quem:'pipa',fala:'Vamos torcer! Diga: vai, Nina!',pausa:2.5,sons:[['pop',.1],['boing',2.3],['boing',3.3],['boing',4.3]],desenha(A,t,e){lugar(A,t,4,t*25);
 [['jaja',190],['fuba',540],['pipa',890]].forEach(([n,x],i)=>{const b=-1.05+S(t*10+i)*.3,pu=abs(S(t*6.5+i))*50,y=1410;A.personagem(n,x,y,.72,{t:t+i,boca:i===2?e.boca:0,emocao:i===2&&e.falando?'feliz':'rindo',braco:b,pulo:pu});
  for(const d of[-1,1]){const hx=x+d*(125+C(b)*118)*.72,hy=y-pu+(-240+S(b)*118)*.72;for(let k=0;k<9;k++)A.linha([[hx,hy],[hx+C(k*.7+t*3)*46,hy+S(k*.7+t*3)*46]],['#ff5d73','#3ec1f3','#ffd23f'][i],13);A.circulo(hx,hy,15,'#fff',5)}});
 const w=t*1.6;nina(A,430+t*22,1775,.9,{t,passo:w,braco:[.3+S(w)*.6,.3-S(w)*.6],emocao:t>3?'rindo':'feliz'});caracol(A,750+t*22,1785,.8,t);
 A.texto('VAI, NINA!',540,440,170*A.quica((t-.9)/.5)*(1+.04*S(t*9)),'#ff9fc4')}},
// 11. a fita estica... e a Nina chega
{quem:'narrador',min:4.1,sons:[['tum',.6],['tum',1.2],['tum',1.8],['boing',2.4],['plim',2.5],['plim',3.2]],desenha(A,t){lugar(A,t,4);if(t>2.4)A.confete(t,45);arco(A,540,1440,1.12);const foi=t>2.4,k=A.suave(t/2.4);
 [['jaja',135],['pipa',945]].forEach(([n,x],i)=>A.personagem(n,x,1450,.62,{t:t+i,olharX:i?-1:1,emocao:foi?'rindo':'surpreso',braco:foi?-1:.2,pulo:foi?abs(S(t*8+i))*60:0}));A.personagem('fuba',930,1760,.62,{t,emocao:foi?'rindo':'surpreso',olharX:-1,braco:foi?-1:.2,pulo:foi?abs(S(t*8+2))*50:0});
 const nx=A.lerp(330,540,k),s=.98;nina(A,nx,1660,s,{t,passo:foi?null:t*2,braco:foi?-1:[.8,.95],emocao:foi?'rindo':'feliz',pulo:foi?abs(S((t-2.4)*3))*22:0,olharX:.7});
 const c=A.c,y0=1395;for(const[w,q]of[[34,L],[20,'#ff5d73']]){c.lineCap='round';c.strokeStyle=q;c.lineWidth=w;if(!foi){c.beginPath();c.moveTo(243,y0+20);c.quadraticCurveTo(nx,y0+60+k*150,837,y0+20);c.stroke()}else{const f=cl((t-2.4)/.5);for(const d of[-1,1]){c.beginPath();c.moveTo(540+d*297,y0+20);c.quadraticCurveTo(540+d*(297+S(t*6)*20),y0+110,540+d*(200+f*70+S(t*5)*18),y0+110+f*110);c.stroke()}}}
 if(foi)A.texto('CHEGOU!',540,440,190*A.quica((t-2.4)/.6),'#ffd23f')}},
// 12. cada um no seu ritmo: toca aqui em câmera lenta
{quem:'jaja',fala:'Cada um tem o seu ritmo!',min:3.6,sons:[['pop',.2],['tum',2.5],['plim',2.55]],desenha(A,t,e){lugar(A,t,4);const k=A.suave(t/2.5),ok=t>2.5;if(ok){const q=cl((t-2.5)/.6);for(let i=0;i<7;i++){const a=-PI/2+(i-3)*.42;A.estrela(505+C(a)*(120+q*330),1130+S(a)*(120+q*330),62*(1-q*.35),'#ffd23f',q*2+i)}}A.personagem('jaja',250,1640,1.06,{t,boca:e.boca,braco:[.6,-.35],olharX:1,emocao:ok&&!e.falando?'rindo':'feliz'});
 nina(A,835,1640,1.12,{t,braco:[A.lerp(1.1,-.07,k),1.25],olharX:-.8,emocao:ok?'rindo':'feliz'});}},
// 13. outra vez?
{quem:'nina',fala:'Eu adorei! Vamos correr outra vez?',min:5,sons:[['pop',.1],['boing',2.7],['plim',3.5]],desenha(A,t,e){lugar(A,t,4);const s=t>2.6&&t<3.4,f=t>=3.4;if(f)A.confete(t,30);
 [['jaja',185],['fuba',540],['pipa',890]].forEach(([n,x],i)=>A.personagem(n,x,1400,.76,{t:t+i,emocao:s?'surpreso':f?'rindo':'feliz',olharX:[.6,0,-.6][i],olharY:s?.5:.3,braco:s?-.2:f?-1:.6,pulo:s?60*S((t-2.6)/.8*PI):f?abs(S(t*6+i))*30:0}));
 nina(A,560,1775,.98,{t,boca:e.boca,braco:f?-.75:[.9,-.6+S(t*2)*.2],emocao:f?'rindo':'feliz'});caracol(A,150+t*34,1805,.95,t);
 if(f)A.texto('FIM!',540,440,210*A.quica((t-3.4)/.6),'#ffd23f')}}];
function folha(A,x,y,s,r){A.grupo(x,y,s,r,()=>{const c=A.c;c.beginPath();c.moveTo(-60,0);c.quadraticCurveTo(0,-48,62,0);c.quadraticCurveTo(0,42,-60,0);c.closePath();c.fillStyle='#6bcf5f';c.fill();c.strokeStyle=L;c.lineWidth=8;c.lineJoin='round';c.stroke();A.linha([[-78,4],[34,0]],'#3a8a3c',6)})}
module.exports={titulo:'A corrida da preguiça 🦥',
descricao:'O Jajá corre muito rápido e a preguiça Nina anda bem devagar. Mexa o corpo com os dois, primeiro rápido e depois devagar! Será que a Nina vai chegar? Uma história sobre respeitar o ritmo de cada um. #desenhoinfantil #preguiça #turmadofubá',
capa:{texto:'DEVAGAR!',t:7.6},musica:{bpm:112,tom:60,melodia:[0,null,4,7,null,4,9,null,7,null,5,4,null,2,0,null,4,null,7,9,null,7,12,null,9,7,5,null,4,2,0,null],baixo:[0,5,7,0,9,5,7,0]},cenas};
