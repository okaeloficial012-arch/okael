// Brincadeira de estátua: quando a música para DE VERDADE, todos congelam. A cada parada, uma pose mais engraçada.
// Música parada sincronizada: a melodia e o baixo cobrem o vídeo inteiro (1 passo = 0,25 s) e ficam mudos nos trechos de OFF.
// Por isso cada cena tem duração exata em segundos inteiros ou meios (min) e as poses seguem o mesmo relógio.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,p)=>a+(b-a)*p,su=p=>{p=cl(p);return p*p*(3-2*p)},mod=(v,n)=>((v%n)+n)%n;
const tr=(c,cor,w)=>{c.strokeStyle=cor;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke()};
const OFF=[[3,9],[14.5,20.5],[26,36],[56,59]],toca=T=>!OFF.some(([a,b])=>T>=a-1e-6&&T<b);
// ---- praça. T manda nas notas musicais do rádio
function praca(A,t,T,o={}){const c=A.c,g=c.createLinearGradient(0,0,0,1100);g.addColorStop(0,'#7dd0fa');g.addColorStop(1,'#e8f9ff');c.fillStyle=g;c.fillRect(0,0,1080,1920);
 A.grupo(170,270,1,t*.15,()=>{for(let i=0;i<12;i++){c.rotate(PI/6);A.caixa(-9,105,18,42,9,'#ffd76b',0)}});A.circulo(170,270,88,'#ffe07a',0);
 for(const[x,y,s,v]of[[520,300,.85,26],[1150,520,.6,18]])A.grupo(mod(t*v+x,1400)-160,y,s,0,()=>{c.fillStyle='#fff';c.beginPath();c.arc(-70,10,50,0,7);c.arc(0,-20,70,0,7);c.arc(75,10,52,0,7);c.fill();c.fillRect(-75,5,150,57)});
 const mo=(y,h,k,f)=>{c.beginPath();c.moveTo(0,1920);for(let x=0;x<=1080;x+=30)c.lineTo(x,y+S(x/230+f)*h);c.lineTo(1080,1920);c.fillStyle=k;c.fill()};mo(900,38,'#b5e5a0',1);
 for(const[x,s]of[[60,.95],[430,.7],[640,.82],[1040,.95]])A.grupo(x,985,s,0,()=>{A.caixa(-16,-120,32,130,10,'#b07c54',0);const d=S(t*1.4+x)*5;for(const[a,b,r]of[[0,-190,92],[-62,-140,62],[62,-140,62]])A.circulo(a+d,b,r,'#74c46a',0);A.circulo(-22+d,-215,36,'#8ed481',0)});
 mo(985,10,'#93d97c',3);c.fillStyle='#f6dcb4';c.beginPath();c.ellipse(540,1590,760,440,0,0,7);c.fill();c.beginPath();c.ellipse(540,1590,760,440,0,0,7);tr(c,'#e2c08e',10);c.beginPath();c.ellipse(540,1600,610,330,0,0,7);tr(c,'#efcf9f',12);
 for(let i=0;i<8;i++){const x=[40,130,960,1045,60,1030,250,850][i],y=[1130,1090,1110,1160,1880,1885,1075,1080][i];if(o.limpo&&y<1200)continue;for(let k=0;k<5;k++)A.circulo(x+C(k*PI*.4)*13,y+S(k*PI*.4)*13,9,['#fff','#ffb3c7','#ffe27a'][i%3],0);A.circulo(x,y,8,'#ffb020',0)}}
const nota=(A,x,y,s,r,k,dup)=>A.grupo(x,y,s,r,()=>{const f=(q,w)=>{A.linha([[16,0],[16,-62]],q,w);if(dup){A.linha([[70,-10],[70,-72]],q,w);A.linha([[16,-62],[70,-72]],q,w+6)}else A.linha([[16,-62],[40,-44]],q,w)};f(L,20);A.elipse(0,0,19,14,k,8,-.3);if(dup)A.elipse(54,-10,19,14,k,8,-.3);f(k,8)});
// rádio em cima de um banquinho: pula e solta notas só quando a música toca
function radio(A,x,y,s,T,t){const on=toca(T),c=A.c,b=on?abs(S(T*2*PI)):0;A.grupo(x,y,s,0,()=>{c.save();c.globalAlpha=.16;A.elipse(0,4,170,24,'#000',0);c.restore();for(const d of[-1,1])A.linha([[d*100,-90],[d*120,-6]],L,34);for(const d of[-1,1])A.linha([[d*100,-90],[d*120,-6]],'#b9794a',18);A.caixa(-150,-122,300,40,14,'#d3935f');
 A.grupo(0,-122,[1+b*.03,1-b*.05],0,()=>{c.beginPath();c.moveTo(-90,-190);c.quadraticCurveTo(0,-275,90,-190);tr(c,L,26);tr(c,'#ffd23f',11);A.caixa(-150,-200,300,200,34,'#ff6b7d');A.caixa(-52,-182,104,44,12,on?'#fff3b8':'#cfc3c9',7);A.linha([[-34+(on?S(T*4)*8+34:0),-174],[-34+(on?S(T*4)*8+34:0),-146]],'#ff6b7d',6);
  for(const d of[-1,1]){A.circulo(d*88,-84,54,'#fff3dd',8);A.circulo(d*88,-84,30+b*7,'#5d4a63',6);A.circulo(d*88,-84,11,'#fff3dd',0)}A.circulo(0,-100,15,'#ffd23f',6);A.circulo(0,-50,15,'#5cc7f2',6)});
 if(on)for(let i=0;i<4;i++){const q=mod(T*.5+i/4,1);if(!toca(T-q*2))continue;c.save();c.globalAlpha=cl(q*6)*cl((1-q)*4);nota(A,[-120,30,100,-30][i]+S(q*6+i)*26,-350-q*260,.95,S(q*5+i)*.25,['#ffd23f','#ff8fb0','#7be08a','#6fd0ff'][i],i%2);c.restore()}})}
// ---- o coala: é uma estátua de verdade, por isso nunca se mexe, nem quando a música toca. o.vaso = quanto o vaso saiu da frente (0..1)
function coala(A,x,y,s,o={}){const c=A.c,P='#b4bac6',P2='#979eac',P3='#d5d9e1';A.grupo(x,y,s,0,()=>{c.save();c.globalAlpha=.16;A.elipse(0,6,220,30,'#000',0);c.restore();
 A.caixa(-150,-250,300,206,10,'#dcd3c6');A.caixa(-172,-300,344,54,14,'#efe7da');A.caixa(-176,-52,352,56,14,'#efe7da');A.caixa(-122,-206,244,112,14,'#ffd76b',8);A.texto('ESTÁTUA',0,-146,62,'#fff',214);
 A.grupo(0,-300,1,0,()=>{// pose de bailarina: um pé no alto, braços abertos
  A.linha([[50,-95],[140,-92]],L,76);A.linha([[50,-95],[140,-92]],P,58);A.elipse(166,-104,28,46,P2,9,.15);A.elipse(-28,-20,52,27,P2);A.linha([[-24,-90],[-26,-34]],L,80);A.linha([[-24,-90],[-26,-36]],P,62);A.elipse(0,-165,112,118,P);A.elipse(0,-148,70,82,P3,0);
  for(const d of[-1,1])A.grupo(d*92,-226,1,d*-.62,()=>A.elipse(d*66,0,72,28,P));
  for(const d of[-1,1]){A.circulo(d*138,-458,72,P);A.circulo(d*140,-454,42,P3,0)}A.elipse(0,-392,150,128,P);
  for(const d of[-1,1]){A.circulo(d*66,-412,31,'#fff',7);A.circulo(d*66,-412,18,L,0);A.circulo(d*66-6,-419,6.5,'#fff',0);A.elipse(d*102,-352,24,15,'#c6a9b4',0)}
  A.elipse(0,-380,34,48,'#6d7482',8);A.elipse(-9,-402,9,14,'#8f96a5',0);c.beginPath();c.arc(0,-336,30,PI*.15,PI*.85);tr(c,L,9);
  for(const[a,b]of[[-52,-500],[-28,-508],[-64,-190],[52,-210],[92,-330]])A.circulo(a,b,6,P2,0)});
 // vaso de rodinhas com arbusto, na frente do pedestal
 const v=o.vaso||0;A.grupo(-v*1100,18,1,-(v>0&&v<1?.03:0),()=>{for(const[a,b,r]of[[-150,-190,82],[150,-190,82],[-80,-255,84],[80,-255,84],[0,-270,86],[0,-180,110]])A.circulo(a,b,r,null,18);for(const[a,b,r]of[[-150,-190,82],[150,-190,82],[-80,-255,84],[80,-255,84],[0,-270,86],[0,-180,110]])A.circulo(a,b,r,'#4fae5c',0);
  for(const[a,b]of[[-160,-215],[-90,-270],[-20,-215],[60,-285],[120,-215],[190,-190],[-215,-170],[20,-330]]){for(let k=0;k<5;k++)A.circulo(a+C(k*PI*.4)*15,b+S(k*PI*.4)*15,11,(a+b)%20?'#ffd0dd':'#fff',0);A.circulo(a,b,9,'#ffb020',0)}
  for(const d of[-1,1])A.grupo(d*120,-6,1,v*-26,()=>{A.circulo(0,0,25,'#5d4a63',8);A.linha([[-12,0],[12,0]],'#b9a9c0',6)});A.poli([[-205,-150],[205,-150],[172,-22],[-172,-22]],'#e08a5a');A.caixa(-222,-178,444,44,14,'#f2a06f')})})}
// ---- poses. b = braços, g = giro, p = pulo, l = perna levantada [lado, x, y] a partir do quadril (0 = no chão)
const N0={b:[.7,.7],g:0,p:0,l:0,lx:0,ly:0};
const mix=(a,b,k)=>({b:[lp(a.b[0],b.b[0],k),lp(a.b[1],b.b[1],k)],g:lp(a.g,b.g,k),x:lp(a.x||0,b.x||0,k),p:lp(a.p,b.p,k),l:k<.5?a.l:b.l,lx:lp(a.l?a.lx:0,b.l?b.lx:0,k),ly:lp(a.l?a.ly:0,b.l?b.ly:0,k)});
const PE={fuba:[75,130,'#8a5a3a','#c98a55',52,28],jaja:[70,120,'#3d9a45','#5fcb62',52,27],pipa:[45,95,'#ff9f2e','#ff9f2e',40,15]};
// desenha o boneco; se uma perna está no ar, troca o pé do chão por uma perna esticada. rosto(A) = detalhes por cima do rosto
function bon(A,n,x,y,s,q,o={},rosto){x+=q.x||0;const e0=A.elipse,l0=A.linha,[px,,kp,kc,rx,ry]=PE[n],d=q.l,pd=()=>{const h=[d*(n==='pipa'?45:62),-100],f=[d*(px+q.lx),-20-q.ly];l0([h,f],L,n==='pipa'?17:64);l0([h,f],kc,n==='pipa'?0.01:46);if(n==='pipa')l0([h,f],'#ff9f2e',17);e0(f[0]+d*10,f[1],rx,ry,kp,n==='pipa'?7:9,-d*cl(q.ly/160)*1.1)};
 if(d){let feito=0;A.elipse=(X,Y,a,b,...r)=>{if(Math.sign(X)===d&&a===rx&&b===ry&&Y>-30){if(!feito++)pd();return}e0(X,Y,a,b,...r)};A.linha=(p,k,w)=>{if(n==='pipa'&&w===17&&p[0][0]===d*45&&p[1][1]===-12)return;l0(p,k,w)}}
 A.personagem(n,x,y,s,{...o,braco:q.b,giro:q.g,pulo:q.p});A.elipse=e0;A.linha=l0;
 if(rosto)A.grupo(x,y-q.p,[s*(o.vira?-1:1),s],q.g,()=>rosto(A))}
const olhos=(A,ex,ey,r,ox,oy)=>{for(const d of[-1,1]){A.circulo(d*ex,ey,r,'#fff',8);A.circulo(d*ex-d*r*ox,ey+r*oy,r*.5,L,0);A.circulo(d*ex-d*r*ox-r*.14,ey+r*oy-r*.16,r*.15,'#fff',0)}};
const lingua=(A,x,y,w)=>A.grupo(x,y,1,w,()=>{A.caixa(-24,-6,48,74,24,'#ff8fa8',8);A.linha([[0,10],[0,38]],'#e0637f',5)});
// ---- danças: tudo no compasso (1 tempo = 0,5 s)
const danca=(d,n,T)=>{const u=T*2*PI,i={fuba:0,jaja:1,pipa:2}[n],a=S(u/2+(d===3?i*.9:0)),h=abs(S(u/2));
 if(d===1)return{...N0,b:[-.2+a*.6,-.2-a*.6],g:a*.09,p:h*34};
 if(d===2)return{...N0,b:[-.75+S(u)*.35,-.75+S(u)*.35],g:a*.12,p:h*30,l:a>0?1:-1,lx:abs(a)*48,ly:abs(a)*44};
 return{...N0,b:[-.3+S(u+i)*.75,-.3-S(u+i)*.75],g:S(u/2+i)*.16,p:abs(S(u/2+i))*50}};
// ---- paradas
const POSE={1:{fuba:{...N0,b:[-.95,-.95]},jaja:{...N0,b:[-1,.35],g:-.08},pipa:{...N0,b:[-.1,-.1],g:.06}},
 2:{fuba:{b:[-.15,-.55],g:-.1,x:12,p:0,l:1,lx:95,ly:95},jaja:{b:[-1.15,-1.15],g:.02,p:0,l:-1,lx:70,ly:70},pipa:{b:[-.6,-.1],g:.1,p:0,l:-1,lx:62,ly:62}},
 3:{fuba:{b:[.2,-1.1],g:.1,p:0,l:-1,lx:88,ly:120},jaja:{b:[-1.2,.1],g:-.2,x:62,p:0,l:1,lx:95,ly:90},pipa:{b:[-1.1,.4],g:.19,x:-14,p:0,l:-1,lx:80,ly:92}},
 4:{fuba:{b:[-.62,-.62],g:0,p:0,l:1,lx:90,ly:85},jaja:{b:[-.62,-.62],g:0,p:0,l:1,lx:85,ly:85},pipa:{b:[-.62,-.62],g:0,p:0,l:1,lx:75,ly:85}}};
const LUG={jaja:[180,1590],fuba:[535,1665],pipa:[850,1590]},ORD=['jaja','pipa','fuba'],ES=.75;
// turma em cena: pose(n) devolve a pose; op(n) as opções; ro(n) o rosto
function cena(A,t,T,o){praca(A,T,T);radio(A,205,1045,.72,T,t);coala(A,832,1075,.56,{});for(const n of ORD)bon(A,n,LUG[n][0]+(o.dx?o.dx(n):0),LUG[n][1],ES*(o.es||1),o.pose(n),o.op(n),o.ro&&o.ro(n));o.extra&&o.extra()}
const dancando=(d,T,e,quem,ex={})=>({pose:n=>danca(d,n,T),op:n=>({t:T,boca:n===quem?e.boca:0,emocao:n!==quem&&d>1?'rindo':'feliz',...ex})});
// congelado: entra na pose em 0,12 s e para; só os olhos espiam. tf = relógio parado (sem piscar)
const gelo=(d0,k,t,T0,o={})=>({pose:n=>{const q=mix(danca(d0,n,T0-.001),POSE[k][n],su(t/.12)),w=o.treme?o.treme(n):0;return{...q,g:q.g+w}},op:n=>({t:1.2,pisca:false,emocao:t<.6?'surpreso':'feliz',...(o.op?o.op(n):{})}),ro:o.ro});
const parou=(A,t,s='PAROU!',k='#ff8fa0')=>{if(t<1.9)A.texto(s,540,430,200*A.quica(t/.3),k)};
const vez=(A,t,e,s,k=1)=>{if(!e.falando&&t>1.9)A.texto(s,540,430,150*A.quica((t-1.9)/.3),'#ffd23f',900)};
const lado=(t,a,b,v)=>su((t-a)/.15)*(1-su((t-b)/.15))*v;
// ---- borboleta
function borb(A,x,y,s,r,t,pousada){const c=A.c,f=pousada?.62+S(t*5)*.22:.3+.7*abs(S(t*15));A.grupo(x,y,s,r,()=>{for(const d of[-1,1])A.grupo(0,0,[d*f,1],0,()=>{A.elipse(36,-46,38,32,'#8f7bf0',7,-.6);A.circulo(40,-50,12,'#ffe27a',0);A.elipse(28,-6,26,22,'#ff9fd0',7,.5);A.circulo(29,-6,8,'#fff',0)});for(const d of[-1,1]){c.beginPath();c.moveTo(0,-46);c.quadraticCurveTo(d*4,-70,d*18,-78);tr(c,L,6);A.circulo(d*18,-78,5,L,0)}A.linha([[0,-46],[0,10]],L,19);A.linha([[0,-44],[0,8]],'#6b4d86',8)})}
const NAR=[0,-448]; // onde ela pousa no Fubá: em cima do focinho, entre os olhos e o nariz
const nariz=(x,y,s,g)=>[x+(NAR[0]*C(g)-NAR[1]*S(g))*s,y+(NAR[0]*S(g)+NAR[1]*C(g))*s];
const vesgo=(q=1)=>A=>olhos(A,88,-468,37,.42*q,.28*q);
// boca apertada, segurando o riso (f = força)
const segura=(f,t)=>A=>{vesgo()(A);const c=A.c;A.caixa(-60,-394,120,58,26,'#a86c40',0);c.beginPath();for(let i=0;i<=20;i++){const x=-44+i*4.4;c.lineTo(x,-364+S(i*.95+t*22*f)*(3+f*5))}tr(c,L,9);for(const d of[-1,1])A.elipse(d*(134+f*7),-398,30+f*13,20+f*10,'#ff8d8d',0)};
const D=n=>({min:n,pausa:0});
const cenas=[
// 0-3 dança
{quem:'fuba',fala:'Vamos brincar de estátua!',...D(3),desenha(A,t,e){cena(A,t,t,dancando(1,t,e,'fuba'))}},
// 3-9 parada 1
{quem:'narrador',fala:'A música parou, ninguém se mexe!',...D(6),sons:[['pop',3.9],['pop',4.9]],desenha(A,t,e){cena(A,t,3+t,gelo(1,1,t,3,{op:n=>({olharX:n==='jaja'?lado(t,3.9,5.6,.9):n==='pipa'?lado(t,4.9,5.6,-.9):0})}));parou(A,t);vez(A,t,e,'NÃO SE MEXA!')}},
// 9-14.5 dança 2 (2,8 s só de música para a criança dançar)
{quem:'pipa',fala:'Agora, dance com a gente!',...D(5.5),desenha(A,t,e){cena(A,t,9+t,dancando(2,9+t,e,'pipa'));if(!e.falando&&t>1)A.texto('DANCE!',540,430,190*(1+abs(S(t*2*PI))*.06),'#8ff08a')}},
// 14.5-20.5 parada 2: num pé só; o Jajá quase cai
{quem:'narrador',fala:'Parou outra vez! Vire uma estátua!',...D(6),sons:[['boing',3.5],['boing',4.3],['pop',5.2]],desenha(A,t,e){const w=u=>u<0?0:Math.exp(-u*3)*S(u*13)*.13;cena(A,t,14.5+t,gelo(2,2,t,14.5,{treme:n=>n==='jaja'?w(t-3.5)+w(t-4.3):0,op:n=>({olharX:n==='jaja'?(t>3.5&&t<5?S(t*9)*.8:0):t>4&&t<5.4?(n==='pipa'?-.9:-.8):0,emocao:n==='jaja'&&t>3.5&&t<5?'surpreso':t<.6?'surpreso':'feliz'})}));parou(A,t);vez(A,t,e,'ESTÁTUA!')}},
// 20.5-26 dança 3
{quem:'jaja',fala:'Agora, mexa bem os braços!',...D(5.5),desenha(A,t,e){cena(A,t,20.5+t,dancando(3,20.5+t,e,'jaja'));if(!e.falando&&t>1)A.texto('DANCE!',540,430,190*(1+abs(S(t*2*PI))*.06),'#8ff08a')}},
// 26-30.5 parada 3: a mais engraçada, e chega a borboleta
{quem:'narrador',fala:'Parou! E chegou uma borboleta!',...D(4.5),sons:[['vup',1.2],['vup',2.4],['plim',3.65]],desenha(A,t,e){const T=26+t,q=POSE[3].fuba,al=nariz(LUG.fuba[0],LUG.fuba[1],ES,q.g),k=su((t-.9)/2.7),X=lp(-90,al[0],k)+S(k*PI*2)*190,Y=lp(760,al[1],k)-S(k*PI)*230+S(t*7)*14*(1-k),po=k>=1;
 cena(A,t,T,{...gelo(3,3,t,26,{op:n=>n==='fuba'?{olharX:cl((X-540)/260,-1,1),olharY:-.4}:{olharX:n==='pipa'&&t>1.4?-.7:0},ro:n=>n==='jaja'?A=>{olhos(A,76,-565,41,.42,.1);lingua(A,0,-372,.1)}:n==='fuba'&&po?vesgo(su((t-3.6)/.2)):null}),extra:()=>borb(A,X,Y,po?.66:1.05-.39*su((t-2.8)/.8),po?q.g:S(t*4)*.25,t,po)});if(t<.9)parou(A,t)}},
// 30.5-36 vai rir?
{quem:'narrador',fala:'Será que o Fubá vai rir?',...D(5.5),sons:[['pop',.3],['boing',2.6],['boing',3.5],['boing',4.3],['pop',5]],desenha(A,t,e){const T=30.5+t,f=.15+.85*cl(t/5.5),imp=[2.6,3.5,4.3].reduce((a,b)=>a+(t>b?Math.exp(-(t-b)*4):0),0),g=.06+S(t*34)*.012*f+S(t*20)*.035*imp,x=540,y=1880,s=1.62;praca(A,T,T,{limpo:1});radio(A,175,1060,.8,T,t);
 bon(A,'fuba',x,y,s,{b:[.2,-1.05+S(t*30)*.03*f],g,p:imp*12,l:0,lx:0,ly:0},{t:1.2,pisca:false},segura(f,t));const al=nariz(x,y-imp*12,s,g);borb(A,al[0],al[1],1.12,g,t,true);if(!e.falando&&t>1)A.texto('VAI RIR?',540,430,170*(1+S(t*5)*.03),'#ffd23f')}},
// 36-40 a gargalhada, e a música volta
{quem:'fuba',fala:'Que cócegas no meu nariz!',...D(4),sons:[['boing',.05],['vup',.2],['boing',2.9],['boing',3.4]],desenha(A,t,e){const T=36+t,al=nariz(LUG.fuba[0],1665,ES,.1),k=su(t/1.6);cena(A,t,T,{pose:n=>{const i=ORD.indexOf(n),r=t<(n==='fuba'?0:.9)?POSE[3][n]:{...N0,b:[-.1+S(t*13+i)*.35,-.1-S(t*13+i)*.35],g:S(t*8+i)*.1,p:abs(S(t*7+i))*34};return n==='fuba'?r:mix(POSE[3][n],r,su((t-.9)/.2))},op:n=>n==='fuba'?{t:T,boca:Math.max(e.boca,e.falando?0:.45+.3*S(t*22)),emocao:'rindo'}:{t:T,emocao:t<.9?'surpreso':'rindo',boca:t>1?.4+.3*S(t*20+(n==='pipa'?1:0)):0,olharX:n==='jaja'?.8:-.8},extra:()=>borb(A,lp(al[0],930,k)+S(t*5)*20,lp(al[1],560,k)-S(k*PI)*260+S(t*6)*14,lp(.66,.95,k),S(t*4)*.25,t)})}},
// 40-44 todos dançam, o coala não
{quem:'pipa',fala:'Olhem, o coala nem piscou!',...D(4),sons:[['pop',.2],['plim',2.2]],desenha(A,t,e){const T=40+t,c=A.c,k=su((t-.9)/1.3),z=lp(1,1.45,k),fx=lp(540,760,k),fy=lp(960,985,k);c.save();c.translate(540,960);c.scale(z,z);c.translate(-cl(fx,540/z,1080-540/z),-fy);const q=dancando(1,T,e,'pipa');cena(A,t,T,{pose:q.pose,op:n=>({...q.op(n),emocao:'feliz',vira:n==='pipa',olharX:n==='pipa'?-.4:.8,olharY:-1})});c.restore()}},
// 44-49 pergunta
{quem:'narrador',fala:'Por que ele não se mexe?',...D(5),sons:[['pop',.1],['pop',3]],desenha(A,t,e){perto(A,t,44+t,0,{});if(!e.falando&&t>1)A.texto('POR QUÊ?',540,400,165*(1+S(t*5)*.03),'#ffd23f')}},
// 49-53 a resposta
{quem:'jaja',fala:'Ele é uma estátua mesmo!',...D(4),sons:[['vup',.15],['tum',2.2],['tum',2.5],['plim',2.9]],desenha(A,t,e){perto(A,t,49+t,su((t-.1)/1),{ri:t>2.8,su:t>.7&&t<2.2,boca:e.boca,toc:t>2&&t<2.75?abs(S((t-2.05)/.3*PI)):0})}},
// 53-59 todos fazem a pose do coala
{quem:'narrador',fala:'Agora, faça a pose do coala!',...D(6),sons:[['plim',3.05],['pop',4.4]],desenha(A,t,e){const T=53+t,g=t>=3,po=n=>g?mix(danca(2,n,55.999),POSE[4][n],su((t-3)/.12)):danca(2,n,T);praca(A,T,T,{limpo:1});if(!g||t<5.9)A.confete(T,26);radio(A,165,1050,.62,T,t);coala(A,560,1175,.72,{vaso:1});
 for(const n of ORD){const[x,y]={jaja:[190,1640],pipa:[850,1640],fuba:[525,1735]}[n];bon(A,n,x,y,.72,po(n),g?{t:1.2,pisca:false,olharX:lado(t,4.4,5.5,n==='jaja'?.7:n==='pipa'?-.7:0),olharY:0}:{t:T,emocao:t>1.9?'rindo':'feliz'})}if(g)A.texto('FIM!',540,400,200*A.quica((t-3)/.4),'#ffd23f')}}];
// plano do coala de perto, com a turma em volta. v = vaso saindo
function perto(A,t,T,v,o){praca(A,T,T,{limpo:1});radio(A,150,1055,.62,T,t);const h=abs(S(T*PI*2))*8,m=n=>({t:T+(n==='pipa'?1:0),emocao:o.ri?'rindo':o.su?'surpreso':'feliz'}),p=o.ri?abs(S(T*2*PI))*26:h;
 bon(A,'jaja',885,1330,.62,{...N0,b:[.6,o.toc?-.1:.4],p,g:0},{...m('jaja'),vira:false,boca:o.boca||0,olharX:-.8,olharY:-.4});
 const nw=o.toc||0;coala(A,540,1600,1.02,{vaso:v});
 bon(A,'fuba',165,1700,.72,{...N0,b:[.6,lp(.3,-.3+nw*.35,nw?1:0)],p:p*.8},{...m('fuba'),olharX:.8,olharY:-.8});bon(A,'pipa',905,1740,.7,{...N0,b:[.5,.5],p:p*.9},{...m('pipa'),vira:true,olharX:.7,olharY:-.9})}
// guarda: se a voz mudar e ficar mais longa que a cena, a música sairia do lugar
for(const s of cenas){const d=s.desenha;s.desenha=(A,t,e)=>{if(e.dur>s.min+.01)throw Error('fala mais longa que a cena ('+e.dur.toFixed(2)+' s): "'+s.fala+'"');d(A,t,e)}}
// ---- música: 236 passos de 0,25 s = 59 s; muda nos trechos OFF
const ME=[0,4,7,4,9,7,4,null,5,9,12,9,7,null,4,null,2,5,9,5,7,4,0,null,7,7,9,11,12,null,7,null],BA=[0,5,7,0,2,7,0,7],MU=-Infinity; // MU = frequência zero, sem som
const melodia=[...Array(236)].map((_,i)=>toca(i/4)&&toca((i+1)/4)?ME[i%32]:null),baixo=[...Array(59)].map((_,i)=>toca(i)&&toca(i+.5)?BA[i%8]:MU);
module.exports={titulo:'Estátua! A música parou 🦋',
descricao:'A música toca e todo mundo dança. A música para e ninguém se mexe! Brinque junto: dance, vire uma estátua e tente não rir quando a borboleta pousar no nariz do Fubá. Descubra também por que o coala é tão bom nessa brincadeira.\n#desenhoinfantil #brincadeira #turmadofubá',
capa:{texto:"",t:18.3},musica:{bpm:120,tom:60,melodia,baixo},cenas};
