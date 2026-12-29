// Amarelinha: oito casas em linha, de 1 a 8, e o céu no fim. Cada um pula do seu jeito; o Jajá, tonto, para em cima do 6; no fim a laranja pula sozinha.
// Mundo: casa n no centro x = n*240; céu em x = CEU; personagens pisam no fundo da casa (CH) e o número fica livre na frente.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,p)=>a+(b-a)*p,su=p=>{p=cl(p);return p*p*(3-2*p)},mod=(v,n)=>((v%n)+n)%n;
const CW=240,CEU=2310,CH=1385,Y0=1345,Y1=1600,ES=.88,EJ=.77,X=n=>n>8?CEU:n*CW-(n<1?40:0);
const COR=['#ff8fa3','#ffb562','#ffe070','#a4e07c','#7fdccb','#86c8ff','#b3a4f7','#f7a3dc'];
// ---- cenário: quintal com cerca branca, árvores e chão de cimento claro
function quintal(A,t,dx){const c=A.c,g=c.createLinearGradient(0,0,0,1150);g.addColorStop(0,'#74cdf7');g.addColorStop(1,'#fff3d6');c.fillStyle=g;c.fillRect(0,0,1080,1920);
 const nv=(x,y,s)=>A.grupo(x,y,s,0,()=>{c.fillStyle='#fff';c.beginPath();for(const[a,b,r]of[[-100,15,55],[-35,-25,74],[50,-15,66],[112,18,48]]){c.moveTo(a+r,b);c.arc(a,b,r,0,7)}c.fill();c.fillRect(-100,10,212,60)});
 for(let i=0;i<4;i++)nv(mod(i*430+t*10-dx*.06,1640)-240,250+(i%2)*330,i%2?.75:1.05);
 for(let i=0;i<6;i++){const x=mod(i*330+60-dx*.28,1980)-320,y=1090,k=i%2?'#6cc56f':'#83d17a';A.caixa(x-18,y-150,36,200,10,'#a77a55',7);const b=[[-70,-190,72],[70,-190,72],[0,-265,92]];for(const q of b)A.circulo(x+q[0],y+q[1],q[2],null,16);for(const q of b)A.circulo(x+q[0],y+q[1],q[2],k,0);if(i%2)for(const[a,d]of[[-60,-200],[20,-290],[70,-180],[0,-215]])A.circulo(x+a,y+d,15,'#ff6b6b',5)}
 c.fillStyle='#7fcd6c';c.fillRect(0,1105,1080,120);
 for(const y of[1010,1100])A.caixa(-20,y,1120,30,0,'#fff',7);
 for(let i=0;i<15;i++){const x=mod(i*90-dx*.5,1350)-120;A.poli([[x,1160],[x,975],[x+28,940],[x+56,975],[x+56,1160]],'#fff',7)}
 for(let i=0;i<4;i++){const x=mod(i*360+200-dx*.5,1440)-150;for(const[a,b,k]of[[-34,-30,'#ff9fc4'],[0,-52,'#ffd23f'],[34,-30,'#ff9fc4']]){A.linha([[x+a*.6,1170],[x+a,1170+b]],'#4d9e52',8);for(let j=0;j<5;j++)A.circulo(x+a+C(j*1.257)*13,1165+b+S(j*1.257)*13,10,k,0);A.circulo(x+a,1165+b,8,'#fff',0)}}
 c.fillStyle='#efd9c3';c.fillRect(0,1200,1080,560);A.linha([[-20,1200],[1100,1200]],'#c9ab90',10);c.fillStyle='#7fcd6c';c.fillRect(0,1760,1080,160);A.linha([[-20,1760],[1100,1760]],'#c9ab90',10);
 for(let i=0;i<10;i++){const x=mod(i*311-dx,1500)-150,y=1235+(i*173)%490;A.linha([[x,y],[x+26,y+3]],'#e0c5ac',7)}
 for(let i=0;i<8;i++){const x=mod(i*271-dx,1300)-100,y=1805+(i*47)%80;for(let k=0;k<5;k++)A.circulo(x+C(k*1.257)*12,y+S(k*1.257)*12,9,['#fff','#ffb3c7','#ffe27a'][i%3],0);A.circulo(x,y,8,'#ffb020',0)}}
// giz: contorno com duas passadas levemente tortas
const giz=(A,pts,w=9)=>{A.linha([...pts,pts[0]],'#fff',w);A.c.save();A.c.globalAlpha=.6;A.linha([...pts,pts[0]].map(([a,b],i)=>[a+S(i*5)*5,b+C(i*7)*5]),'#fff',w*.5);A.c.restore()};
// ac(n) = tempo desde que pisaram na casa n (ou negativo); nasce(n) = 0..1 para aparecer no começo
function pista(A,t,ac=()=>-1,nasce=()=>1){const c=A.c;
 {const k=nasce(9),u=ac(9);if(k>0)A.grupo(CEU,(Y0+Y1)/2,k*(1+(u>0&&u<.4?S(u/.4*PI)*.06:0)),0,()=>{const b=[[-125,30,72],[-80,-45,80],[20,-70,92],[110,-30,82],[135,40,66],[0,50,80]];c.beginPath();for(const q of b){c.moveTo(q[0]+q[2]+9,q[1]);c.arc(q[0],q[1],q[2]+9,0,7)}c.fillStyle='#fff';c.fill();c.beginPath();for(const q of b){c.moveTo(q[0]+q[2]-4,q[1]);c.arc(q[0],q[1],q[2]-4,0,7)}c.fillStyle='#a9e2ff';c.fill();A.texto('CÉU',0,72,96,'#fff')})}
 for(let n=1;n<9;n++){const k=nasce(n);if(k<=0)continue;const u=ac(n),q=u>0&&u<.4?S(u/.4*PI):0,x=X(n),h=CW/2-7;A.grupo(x,(Y0+Y1)/2,k*(1+q*.05),0,()=>{const d=(Y1-Y0)/2,p=[[-h,-d],[h,-d],[h,d],[-h,d]];c.globalAlpha=u>0?1:.8;A.poli(p,COR[n-1],0);c.globalAlpha=1;giz(A,p);A.texto(n+'',0,42,150*(1+q*.2),u>0&&u<.7?'#ffe14a':'#fff')})}}
const cena=(A,t,cx,z,fn)=>{quintal(A,t,cx*z);A.grupo(540,1470,z,0,()=>{A.c.translate(-cx,-1470);fn()})};
// ---- desenhar um personagem trocando algumas peças (sem laranja, sem sombra, perna dobrada)
function troca(A,o,fn){const e=A.elipse,l=A.linha;A.elipse=(x,y,rx,ry,k,...r)=>{if(o.semLaranja&&((k==='#ff9f2e'&&y===-600)||k==='#58b84b'))return;if(o.semSombra&&k==='#000')return;if(o.umaPerna&&k==='#ff9f2e'&&x===55)return e(112,-66,36,15,k,7,-.75);e(x,y,rx,ry,k,...r)};
 A.linha=(p,...r)=>{if(o.umaPerna&&p.length===2&&p[0][0]===45&&p[0][1]===-70)return l([[45,-80],[92,-50]],...r);l(p,...r)};fn();A.elipse=e;A.linha=l}
const laranja=(A,x,y,s,o={})=>A.grupo(x,y,[s*(o.lx||1),s*(o.ly||1)],o.rot||0,()=>{A.circulo(0,0,36,'#ff9f2e',8);A.elipse(-13,-11,8,5,'#ffd08a',0,-.6);A.elipse(22,-40,24,11,'#58b84b',6,-.5)});
const sombra=(A,x,y,r)=>{A.c.save();A.c.globalAlpha=.18;A.elipse(x,y,r,r*.17,'#000',0);A.c.restore()};
function fuba(A,x,y,s,o={}){troca(A,{semLaranja:1},()=>A.personagem('fuba',x,y,s,o));if(!o.semL)laranja(A,x+(o.lx||0),y-(o.pulo||0)-600*s-(o.solta||0),s,{rot:o.lr||0})}
const pirueta=(A,x,y,s,a,o)=>{const k=C(a);sombra(A,x,y+6,170*s);troca(A,{semSombra:1},()=>A.grupo(x,y-(o.pulo||0),[(abs(k)<.13?.13*Math.sign(k||1):k),1],0,()=>A.personagem('jaja',0,0,s,{...o,pulo:0})))};
const pipa1=(A,x,y,s,o)=>troca(A,{umaPerna:1},()=>A.personagem('pipa',x,y,s,{giro:-.07+S((o.t||0)*6)*.03,...o}));
// ---- pulos: ls = instantes em que pisa em cada casa a partir de n0+1; d = duração do voo
function pulos(t,n0,ls,d=.38,h=120){let r={x:X(n0),pulo:0,n:n0,u:t+9,ar:0};for(let i=0;i<ls.length;i++){const q=(t-ls[i]+d)/d;if(q<=0)break;if(q<1){r={x:lp(X(n0+i),X(n0+i+1),q),pulo:S(q*PI)*h,n:n0+i,u:-1,v:i?t-ls[i-1]:-1,ar:q};break}r={x:X(n0+i+1),pulo:0,n:n0+i+1,u:t-ls[i],v:t-ls[i],ar:0}}return r}
const acende=(t,n0,ls)=>n=>{const i=n-n0-1;return i>=0&&i<ls.length?t-ls[i]:-1};
const numero=(A,r)=>{if(r.v>=0&&r.n>0&&r.n<9&&r.v<1.2)A.texto(r.n+'',540,480,250*A.quica(r.v/.2),COR[r.n-1])};
const perg=(A,s,t,e,tam=140)=>{if(!e.falando&&t>1)A.texto(s,540,440,tam*(1+S(t*5)*.03),'#ffd23f')};
const falaN=(e,pausa,n,k=n)=>Array.from({length:k},(_,i)=>.3+(e.dur-pausa-.3)*i/n);
const serie=(t0,d,n)=>Array.from({length:n},(_,i)=>t0+i*d);
const fim4=e=>serie(e.dur-3.15,.75,4);
const coelho=(r,o={})=>({pulo:r.pulo,solta:r.pulo*.42,lr:r.pulo*.004,braco:r.ar?-.75:.2,...o});
const J6=serie(1.35,.52,6),P5=serie(1.5,.5,5),LF=[1.05];
const atras=(A,t,o={})=>fuba(A,-340,CH-15,ES,{t,olharX:.9,...o});
const cenas=[
// 1. gancho: as casas pipocam no chão e o Fubá se prepara
{quem:'fuba',fala:'Vou pular igual a um coelho!',min:3.4,sons:[['pop',.1],['pop',.25],['pop',.4],['pop',.55],['pop',.7],['pop',.85],['pop',1],['pop',1.15],['boing',1.5],['boing',2.15]],desenha(A,t,e){const z=lp(.41,.92,su((t-1.1)/.9));cena(A,t,540/z-300,z,()=>{pista(A,t,n=>t-.1-(n-1)*.15,n=>A.quica((t-.1-(n-1)*.15)/.35));
 const u=t>1.5&&t<2.8?mod(t-1.5,.65)/.65:0,p=S(u*PI)*95,r=pulos(t,0,[e.dur+.3],.42);const q=r.ar?r:{pulo:p,ar:p>4,x:X(0)};fuba(A,q.x,CH,ES,{t,boca:e.boca,olharX:.6,...coelho(q)})})}},
// 2. um a quatro com o narrador
{quem:'narrador',fala:'Um, dois, três, quatro!',pausa:.6,sons:[['boing',.3],['boing',.89],['boing',1.48],['boing',2.06]],desenha(A,t,e){const l=falaN(e,.6,4),r=pulos(t,0,l,.42);cena(A,t+4,r.x+250,.92,()=>{pista(A,t,acende(t,0,l));fuba(A,r.x,CH,ES,{t,olharX:.6,...coelho(r)})});numero(A,r)}},
// 3. a criança conta de cinco a oito
{quem:'narrador',fala:'Agora é você quem conta!',pausa:3.3,sons:[['boing',2.19],['boing',2.94],['boing',3.69],['boing',4.44]],desenha(A,t,e){const l=fim4(e),r=pulos(t,4,l,.42);cena(A,t+8,r.x+lp(250,60,su((t-1)/4)),.92,()=>{pista(A,t,acende(t,4,l));fuba(A,r.x,CH,ES,{t,olharX:.6,...coelho(r)})});numero(A,r)}},
// 4. céu
{quem:'fuba',fala:'Eu cheguei até o céu!',min:3.3,sons:[['boing',.5],['plim',.85]],desenha(A,t,e){const l=[.8],r=pulos(t,8,l,.5,190);cena(A,t+13,lp(X(8)+60,CEU-70,su(t/.8)),.92,()=>{pista(A,t,acende(t,8,l));const q=t>1.1&&!e.falando?abs(S(t*6))*40:0;if(t>.8)for(let i=0;i<7;i++)A.estrela(CEU+C(i*.9+t)*300,CH-330+S(i*.9+t)*330,22+6*S(t*5+i),['#ffd23f','#fff'][i%2],t+i);fuba(A,r.x,CH,ES,{t,boca:e.boca,olharX:0,...coelho({pulo:r.pulo+q,ar:t>.4}),emocao:!e.falando&&t>1?'rindo':'feliz'})})}},
// 5. o Jajá pula girando
{quem:'jaja',fala:'Eu vou pular girando!',min:4.9,sons:[...J6.flatMap(a=>[['vup',a-.36]]),['boing',1.35],['boing',2.39],['boing',3.43]],desenha(A,t,e){const r=pulos(t,0,J6,.4,130),f=J6[5],k=su((t-f+.4)/.4),a=t<J6[0]-.4?0:r.ar?(r.ar)*2*PI:0;const y=lp(CH,1592,r.n>=5?(r.ar||(r.n===6?1:0)):0),sp=t>f?(t-f)*7*(1-cl((t-f)/1.4)):0;cena(A,t+17,r.x+lp(30,120,su(t/1.4)),.92,()=>{pista(A,t,acende(t,0,J6.slice(0,5)));atras(A,t);pirueta(A,r.x-(r.n===6?28:0),y,EJ,a+(t>f?2*PI*su((t-f)/.75):0),{t,boca:e.boca,pulo:r.pulo,braco:t>.9?-.2:.6,olharX:.4})})}},
// 6. tonto
{quem:'jaja',fala:'Eu girei e fiquei tonto!',min:3.4,sons:[['boing',.2],['boing',1.4],['boing',2.5]],desenha(A,t,e){const z=lp(.92,1.3,su(t/.6));cena(A,t+22,X(6)+lp(120,20,su(t/.6)),z,()=>{pista(A,t);const w=Math.min(1,t*2);A.grupo(X(6)-28,1592,1,S(t*3.6)*.11*w,()=>{A.personagem('jaja',0,0,EJ,{t,boca:e.boca,braco:[-.1+S(t*3.6)*.4,-.1-S(t*3.6)*.4],olharX:C(t*7),olharY:S(t*7)});for(let i=0;i<5;i++){const a=t*2.6+i*1.257;A.estrela(C(a)*150,-540+S(a)*26,21*w,['#ffd23f','#fff'][i%2],t*2+i)}})})}},
// 7. a Pipa pula com uma perna só, até o cinco
{quem:'pipa',fala:'Eu pulo com uma perna só!',min:3.95,sons:P5.map(a=>['boing',a]),desenha(A,t,e){const r=pulos(t,0,P5,.36);cena(A,t+26,lp(0,X(4)-20,su((t-1.1)/2.4)),.92,()=>{pista(A,t,acende(t,0,P5));atras(A,t);pipa1(A,r.x-82*su((r.x-X(4))/CW),CH,ES,{t,boca:e.boca,pulo:r.pulo,braco:r.ar?-.7:.1+S(t*6)*.2,olharX:.5});tonto6(A,t,{})})}},
// 8. pergunta: que número falta?
{quem:'pipa',fala:'Um número sumiu! Qual está faltando?',pausa:3.1,sons:[['pop',.2]],desenha(A,t,e){cena(A,t+30,lp(X(4)-20,X(6),su(t/.8)),lp(.92,.88,su(t/.8)),()=>{pista(A,t);pipa1(A,X(5)-82,CH,ES,{t,boca:e.boca,braco:[.1,.1],olharX:S(t*3)*.9,olharY:.9,emocao:t<1?'surpreso':'feliz'});tonto6(A,t,{olharX:S(t*2)*.9,olharY:.4})});perg(A,'QUAL FALTA?',t,e,150)}},
// 9. é o seis
{quem:'jaja',fala:'Era o número seis! Eu estava em cima dele!',min:3.9,sons:[['vup',.15],['boing',.75],['plim',.8]],desenha(A,t,e){const q=su((t-.1)/.65);cena(A,t+36,X(6),.88,()=>{pista(A,t,n=>n===6&&t>.6?mod(t-.6,.9)+.001:-1);pipa1(A,X(5)-82,CH,ES,{t,braco:t>.8?-.5:.1,olharX:.6,olharY:.8,emocao:t>1?'rindo':'feliz'});if(t>.6)for(let i=0;i<6;i++){const u=mod(t*.9+i/6,1),a=PI+(i+.5)*PI/6;A.c.save();A.c.globalAlpha=1-u;A.estrela(X(6)+C(i*1.05)*(60+u*90),1500+S(i*1.05)*(40+u*80),20,'#fff',t+i);A.c.restore()}
 A.personagem('jaja',lp(X(6)-28,X(7)+45,q),lp(1592,CH,q),EJ,{t,boca:e.boca,pulo:S(q*PI)*170,braco:t<.8?-.7:[.75+S(t*8)*.12,.5],olharX:-.7,olharY:.8,emocao:t>2.7&&!e.falando?'rindo':'feliz'})});if(t>.7)A.texto('6',540,480,260*A.quica((t-.7)/.35),COR[5])}},
// 10. a Pipa termina
{quem:'narrador',fala:'Seis, sete, oito! A Pipa conseguiu!',min:3.9,sons:[['boing',.3],['boing',.9],['boing',1.4],['plim',2.3]],desenha(A,t,e){const l=[.32,.95,1.5,2.3],r=pulos(t,5,l,.4,t>1.6?190:125);cena(A,t+40,lp(X(6),CEU+15,su(t/2.1)),.88,()=>{pista(A,t,acende(t,5,l));A.personagem('jaja',lp(X(7)+45,CEU+400,su(t/1.5)),CH-70*su(t/.4),EJ*.97,{t,andar:t<1.5,vira:t>1.6,olharX:.7,braco:t>2.3?-.8:.4,emocao:t>2.3?'rindo':'feliz',pulo:t>2.3?abs(S(t*6))*40:0});pipa1(A,r.x-82*(1-su((r.x-X(5))/CW)),CH,ES,{t,pulo:r.pulo,braco:r.ar?-.8:-.1,olharX:.4,emocao:t>2.4?'rindo':'feliz'})});numero(A,r)}},
// 11. quem falta pular? a laranja treme
{quem:'narrador',fala:'Quem ainda não pulou?',pausa:2.8,sons:[['pop',1.9],['pop',2.7],['pop',3.5]],desenha(A,t,e){const u=t>1.7?mod(t-1.7,.8):9,h=u<.35?S(u/.35*PI)*60:0;cena(A,t+44,70,1.12,()=>{pista(A,t);fuba(A,10,CH,ES*1.1,{t,braco:[.6,-.2+S(t*3)*.08],olharX:S(t*1.6)*.8,olharY:u<.5?-.9:0,solta:h,lr:u<.5?S(u*30)*.2:0})});perg(A,'QUEM FALTA?',t,e,146)}},
// 12. a laranja pula sozinha
{quem:'fuba',fala:'Olhe a minha laranja pulando sozinha!',min:5.4,sons:[['vup',.35],...serie(1.05,.42,8).map(a=>['boing',a]),['plim',4.75]],desenha(A,t,e){const l=serie(1.05,.42,8).concat(4.75),r=pulos(t,0,l,t>4.1?.6:t<1.05?.75:.34,t>4.1?330:150),q=t<.3?0:su((t-.3)/.75);cena(A,t+49,Math.max(110,t<1.05?110:r.x+lp(190,-60,su((t-1)/3.4))),.92,()=>{pista(A,t,acende(t,0,l));
 if(t>3.2){A.personagem('jaja',X(8)-20,CH-130,EJ,{t,olharX:cl((r.x-X(8)+20)/300,-1,1),olharY:.7,braco:.3,emocao:t>4.8?'rindo':'surpreso'});}
 fuba(A,X(0),CH,ES,{t,boca:e.boca,semL:1,olharX:.8,olharY:t<.6?-.8:.6,braco:t<1.2?-.7:.2,emocao:t<1&&!e.falando?'surpreso':'feliz'});
 const hx=X(0),hy=CH-600*ES,cy=1470,ly=t<1.05?lp(hy,CH+10,q*q)-S(q*PI)*150:CH+10-r.pulo,lx=t<1.05?lp(hx,X(1),q):r.x,sq=t>1.05&&r.u>=0&&r.u<.1?1-.25*S(r.u/.1*PI):1;if(t>1)sombra(A,lx,CH+52,45);laranja(A,lx,ly,1.15,{rot:t<.3?0:r.ar*2*PI,ly:sq,lx:2-sq})});if(t>1.05&&r.n<9)numero(A,r)}},
// 13. fim: a laranja no céu
{quem:'narrador',fala:'Até a laranja chegou ao céu!',min:4.3,sons:[['plim',.2],['pop',1.6],['pop',2.2],['plim',2.8]],desenha(A,t,e){quintal(A,t+55,CEU*.92);A.confete(t+3,34);A.grupo(540,1470,.98,0,()=>{A.c.translate(-CEU,-1470);pista(A,t,n=>n===9?mod(t,.62)+.001:-1);const p=i=>abs(S(t*5+i*.5))*26,o={t,olharY:.8,braco:-.65,emocao:t>1.4?'rindo':'feliz'};
 fuba(A,CEU-345,CH-90,.8,{...o,semL:1,olharX:.6,pulo:p(0)});A.personagem('jaja',CEU-12,CH-150,.74,{...o,pulo:p(1),braco:.4});A.personagem('pipa',CEU+378,CH-90,.8,{...o,vira:true,olharX:.6,pulo:p(2)});
 const u=mod(t,.62)/.62;sombra(A,CEU,1500,70);laranja(A,CEU,1425-S(u*PI)*70,1.75,{rot:S(t*5)*.25,ly:u<.12?.84:1,lx:u<.12?1.12:1})});if(t>2.6)A.texto('FIM!',540,430,230*A.quica((t-2.6)/.5),'#ffd23f')}}];
// Jajá tonto parado bem em cima do seis, escondendo o número
function tonto6(A,t,o){A.personagem('jaja',X(6)-28+S(t*2.4)*5,1592,EJ,{t,giro:S(t*2.4)*.025,braco:.75,olharX:C(t*4)*.7,olharY:S(t*4)*.6,...o})}
module.exports={titulo:'Amarelinha: que número sumiu? 🍊',
descricao:'A turma pula amarelinha de 1 a 8, e cada um pula do seu jeito. Conte os pulos com o Fubá e descubra que número sumiu. No final, alguém bem redondinho também quer pular até o céu! Para brincar em casa, chame um adulto e escolha um chão liso, longe da rua.\n#desenhoinfantil #números #turmadofubá',
capa:{texto:'CADÊ?',t:30},musica:{bpm:116,tom:60,melodia:[0,null,4,null,7,4,9,null,7,null,5,4,2,null,null,null,2,null,5,null,9,5,11,null,12,null,7,4,0,null,null,null],baixo:[0,0,5,7,2,7,0,0]},cenas};
