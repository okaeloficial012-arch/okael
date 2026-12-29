// A fila do escorregador: o Jajá está apressado e aprende a esperar contando e cantando. O caracol educado é o primeiro, mas deixa todos passarem.
// Mundo: y = 0 no chão, negativo para cima. A fila fica à esquerda da escada; o escorregador desce para a direita.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,p)=>a+(b-a)*p,su=p=>{p=cl(p);return p*p*(3-2*p)},mod=(v,n)=>((v%n)+n)%n;
const G=1470,ES=.62,H=560,DEG=H/6; // chão na tela, escala da turma, altura da plataforma, altura de cada degrau (5 degraus + plataforma)
const D=[-392,-618,-846,-1074],CD=['#ff8fa3','#ffd23f','#7cc8f5','#9be08a']; // lugares da fila pintados no chão
const tr=(c,k,w)=>{c.strokeStyle=k;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke()};
// ---- escorregador
const BZ=[[232,-H],[450,-480],[520,-66],[845,-62]];
const cur=p=>{const q=1-p,k=[q*q*q,3*q*q*p,3*q*p*p,p*p*p];return[0,1].map(i=>BZ.reduce((s,b,j)=>s+b[i]*k[j],0))};
const ang=p=>{const a=cur(cl(p-.01)),b=cur(cl(p+.01));return Math.atan2(b[1]-a[1],b[0]-a[0])};
const curva=(c,dy=0)=>{c.beginPath();c.moveTo(BZ[0][0],BZ[0][1]+dy);c.bezierCurveTo(BZ[1][0],BZ[1][1]+dy,BZ[2][0],BZ[2][1]+dy,BZ[3][0],BZ[3][1]+dy)};
const degX=h=>-172+h*.36;
function escTras(A,t,luz=-1){const c=A.c;
 for(const x of[-2,214]){A.caixa(x-15,-985,30,985,8,'#ffb03b',8)}
 for(const[x,p]of[[475,.42],[700,.74]]){const y=cur(p)[1];A.caixa(x-13,y,26,-y,8,'#ffb03b',8)}
 // telhado listrado
 A.poli([[-75,-975],[107,-1112],[289,-975]],'#ff5d73',9);A.poli([[28,-975],[107,-1112],[186,-975]],'#fff3dd',7);A.caixa(-84,-990,382,32,16,'#ff8fa3',8);A.circulo(107,-1118,17,'#ffd23f',7);
 // escada: cinco degraus
 for(const d of[-62,62])A.linha([[degX(0)+d,0],[degX(H)+d,-H]],L,36);
 for(let i=1;i<6;i++){const h=i*DEG,x=degX(h),on=i<=luz;A.caixa(x-62,-h-13,124,28,10,on?'#ffe45e':'#fff3dd',8)}
 for(const d of[-62,62])A.linha([[degX(0)+d,-4],[degX(H)+d,-H]],'#3ea9e0',19);
 A.caixa(-34,-H-6,280,34,10,'#ffb03b',8);
 curva(c,-40);tr(c,L,50);curva(c,-40);tr(c,'#2f97cf',33);curva(c,-12);tr(c,'#8fdcff',46)}
function escFrente(A){const c=A.c;for(const x of[44,90,136,182])A.linha([[x,-H-100],[x,-H]],L,20);for(const x of[44,90,136,182])A.linha([[x,-H-100],[x,-H]],'#fff3dd',8);A.linha([[14,-H-100],[204,-H-100]],L,32);A.linha([[14,-H-100],[204,-H-100]],'#3ea9e0',16);
 curva(c,6);tr(c,L,72);curva(c,6);tr(c,'#4fc0f5',54);curva(c,-6);tr(c,'#a9e6ff',9)}
// quem desce: sentado, pés na frente. p = 0 no alto .. 1 embaixo
const PEC={fuba:['#c98a55','#8a5a3a'],jaja:['#5fcb62','#3d9a45'],pipa:['#ff9f2e','#ff9f2e']};
function desce(A,n,p,o){const[x,y]=cur(p),a=ang(p),T=[C(a),S(a)],N=[S(a),-C(a)],c=A.c;c.save();c.beginPath();c.moveTo(-60,-H);c.lineTo(...BZ[0]);c.bezierCurveTo(...BZ[1],...BZ[2],...BZ[3]);c.lineTo(1300,-62);c.lineTo(1300,-1500);c.lineTo(-60,-1500);c.closePath();c.clip();A.personagem(n,x,y+926,ES,{...o,pulo:900,giro:a*.28-.12,vira:n==='jaja'});c.restore();
 for(const k of[1,0]){const b=[x+T[0]*26+N[0]*26,y+T[1]*26+N[1]*26],f=[x+T[0]*(128+k*22)+N[0]*42,y+T[1]*(128+k*22)+N[1]*42];A.linha([b,f],L,n==='pipa'?24:46);A.linha([b,f],PEC[n][0],n==='pipa'?10:30);A.elipse(f[0]+N[0]*10,f[1]+N[1]*10,19,30,PEC[n][1],8,a+.15)}}
// ---- caracol educado, de perfil, olhando para a direita. chapeu 0..1 = cumprimento
function caracol(A,x,y,s,o={}){const c=A.c,t=o.t||0,h=o.chapeu||0,bo=o.boca||0,est=1+S(t*(o.anda?5:2.4))*(o.anda?.05:.015);A.elipse(x,y+4,140*s,14*s,'rgba(0,0,0,.15)',0);
 A.grupo(x,y-(o.pulo||0),[s*est,s/est],o.giro||0,()=>{const nod=h*.13;
  const hast=(dx,k)=>{const top=[dx*1.3+(o.olharX||0)*8+h*8,-86+S(t*2.6+k)*4];A.linha([[dx,0],top],L,24);A.linha([[dx,0],top],'#ffd694',10);
   if(o.ri||(t+.5)%3.3<.13){A.circulo(top[0],top[1]-10,26,'#ffd694',8);c.beginPath();o.ri?c.arc(top[0],top[1]-4,14,PI,2*PI):c.arc(top[0],top[1]-14,14,0,PI);tr(c,L,8)}else{A.circulo(top[0],top[1]-10,27,'#fff',8);A.circulo(top[0]+(o.olharX||0)*9,top[1]-10+(o.olharY||0)*9,15,L,0);A.circulo(top[0]+(o.olharX||0)*9-5,top[1]-16+(o.olharY||0)*9,5,'#fff',0)}};
  A.grupo(100,-165,1,nod,()=>{hast(-34,0);hast(40,1)});
  c.beginPath();c.moveTo(-150,-2);c.quadraticCurveTo(-70,-52,0,-48);c.quadraticCurveTo(48,-52,44,-120);c.quadraticCurveTo(44,-194,104,-194);c.quadraticCurveTo(170,-192,168,-134);c.quadraticCurveTo(166,-98,138,-84);c.quadraticCurveTo(150,-24,146,-2);c.closePath();c.fillStyle='#ffd694';c.fill();tr(c,L,9);
  A.elipse(134,-112,17,11,'#ff9d9d',0);c.beginPath();if(bo>.08){c.ellipse(118,-126,17,8+bo*20,0,0,7);c.fillStyle='#a3324a';c.fill();tr(c,L,7)}else{c.arc(120,-140,22,PI*.12,PI*.85);tr(c,L,8)}
  A.circulo(-34,-122,92,'#ff8fb0',10);c.beginPath();for(let i=0;i<=60;i++){const u=i/60,a=.7+u*PI*4.3,r=lp(70,5,u);c.lineTo(-34+C(a)*r,-122+S(a)*r)}tr(c,'#cf5583',12);A.elipse(-66,-176,22,11,'#ffc4d6',0,-.6);
  A.grupo(103+h*20,-190-h*62,1,.08+h*.5,()=>{A.caixa(-22,-50,44,52,8,'#5a4fae',8);A.caixa(-20,-20,40,12,2,'#ffd23f',0);A.caixa(-38,-6,76,15,8,'#5a4fae',7)})})}
// ---- parque
function parque(A,t,dx){const c=A.c,g=c.createLinearGradient(0,0,0,1250);g.addColorStop(0,'#74cdf0');g.addColorStop(1,'#f1fbe3');c.fillStyle=g;c.fillRect(0,0,1080,1920);
 for(const[x,y,s,v]of[[200,250,1,11],[900,560,.75,8],[1400,330,.85,10]])A.grupo(mod(x+t*v-dx*.06,1700)-250,y,s,0,()=>{c.fillStyle='#fff';c.beginPath();for(const[a,b,r]of[[-85,14,48],[-20,-22,70],[62,6,54]]){c.moveTo(a+r,b);c.arc(a,b,r,0,7)}c.fill();c.beginPath();c.roundRect(-133,8,249,54,27);c.fill()});
 const mo=(y,h,k,f,w,p)=>{c.beginPath();c.moveTo(0,1920);for(let x=0;x<=1080;x+=27)c.lineTo(x,y+S((x+dx*p)/w+f)*h);c.lineTo(1080,1920);c.fillStyle=k;c.fill()};
 mo(1030,48,'#bfe6a6',.6,250,.12);
 for(let i=0;i<6;i++){const x=mod(i*330+60-dx*.3,1980)-240,y=1100+(i%3)*16,k=['#5fbd74','#79c95f','#56b28a'][i%3];A.caixa(x-16,y-150,32,190,8,'#a77a55',0);A.circulo(x,y-185,88,k,0);A.circulo(x-62,y-118,62,k,0);A.circulo(x+62,y-118,62,k,0);A.circulo(x-22,y-205,24,'rgba(255,255,255,.2)',0)}
 mo(1190,14,'#8fd672',2,310,.45);
 // cerquinha colorida
 c.save();c.translate(-mod(dx*.6,120),0);for(let i=0;i<11;i++){const x=i*120;A.linha([[x-60,1212],[x+60,1212]],'#fff',14)}for(let i=0;i<22;i++)A.poli([[i*60-16,1262],[i*60-16,1180],[i*60,1160],[i*60+16,1180],[i*60+16,1262]],'#fff',0);c.restore();
 c.fillStyle='#7ccb60';c.fillRect(0,1255,1080,700)}
const moita=(A,dx)=>{const c=A.c;for(let i=0;i<9;i++){const x=mod(i*190-dx*1.25,1710)-300,y=1900+(i%2)*26;A.circulo(x,y,118,'#4fae58',0);A.circulo(x-24,y-34,64,'#62c065',0);for(let k=0;k<3;k++){const a=x-46+k*46,b=y-52+(k%2)*44;A.circulo(a,b,13,['#fff','#ffd23f','#ff9fc4'][(i+k)%3],0);A.circulo(a,b,5,'#ff8a2b',0)}}};
const flores=(A)=>{for(let i=0;i<17;i++){const x=-1500+i*173,y=265+(i*97)%190;for(let k=0;k<5;k++)A.circulo(x+C(k*PI*.4)*15,y+S(k*PI*.4)*15,10,['#fff','#ffb3c7','#ffe27a'][i%3],0);A.circulo(x,y,9,'#ffb020',0)}};
const nota=(A,x,y,s,k,r)=>A.grupo(x,y,s,r,()=>{A.linha([[16,0],[16,-62],[44,-48]],L,19);A.elipse(0,2,21,16,k,8,-.3);A.linha([[16,0],[16,-60],[42,-48]],k,7)});
// o: cam, luz, fila[[nome,x,op]], sobe{n,h,op}, plat, rider{n,p,op}, frente[[nome,x,op]], car (op do caracol na fila ou null)
function cena(A,t,o){const c=A.c,[cx,z]=o.cam;parque(A,t,cx*z);A.grupo(540,G,z,0,()=>{c.translate(-cx,0);flores(A);
 A.caixa(-1262,-62,1080,130,65,'#f2d9ab',0);D.forEach((x,i)=>{A.elipse(x,6,98,27,'#fff',0);A.elipse(x,6,84,21,CD[i],0)});
 A.elipse(760,24,330,66,'#f0cf8e',0);A.elipse(740,16,280,46,'#fae0a8',0);
 escTras(A,t,o.luz);const R=o.rider;
 if(o.sobe){const{n,h,op}=o.sobe;A.personagem(n,degX(h)+(h>=H?(op.dx||0):0),-h+900,ES,{t,...op,pulo:900+(op.pulo||0)})}
 if(R){if(R.n==='caracol'){const[x,y]=cur(R.p),a=ang(R.p);if(R.rastro!==0){const q=[];for(let i=0;i<=30;i++)q.push(cur(R.p*i/30));c.save();c.globalAlpha=.8;A.linha(q.map(v=>[v[0],v[1]-32]),'#fff',10);c.restore()}caracol(A,x+S(a)*24,y-C(a)*24,.84,{t,...R.op,giro:a})}else desce(A,R.n,R.p,{t,...R.op})}
 if(o.folha)o.folha();escFrente(A);
 for(const[n,x,op={}]of o.fila||[])A.personagem(n,x,0,ES,{t:t+abs(x)*.01,vira:n==='jaja',braco:.95,...op});
 if(o.chao)A.personagem(o.chao[0],o.chao[1],o.chao[3]||0,ES,{t,...o.chao[2]});
 if(o.car)caracol(A,D[0],8,.84,{t,olharX:.6,...o.car});
 for(const[n,x,op={}]of o.frente||[])A.personagem(n,x,160,ES,{t:t+x*.01,...op});o.fx&&o.fx()});moita(A,cx*z);
 o.txt&&A.texto(...o.txt)}
const perg=(s,t,e,tam=170,x=540)=>!e.falando&&t>1?[s,x,400,tam*(1+S(t*5)*.03),'#ffd23f']:null;
const cam=(a,b,k)=>[lp(a[0],b[0],su(k)),lp(a[1],b[1],su(k))],hop=(t,v=6,h=26)=>abs(S(t*v))*h;
const TODO=[-185,.49],FILA=[-705,.92],SC=[445,.87],PERTO=[-375,1.05];
const JV=x=>-x; // o Jajá está virado: olhar para a direita da tela é negativo
const poeira=(A,x,t)=>{for(let i=0;i<4;i++){const u=mod(t*2+i*.25,1);A.c.save();A.c.globalAlpha=.7*(1-u);A.circulo(x-60-u*90,-8-u*36-(i%2)*14,12+u*20,'#fff',0);A.c.restore()}};
// passa por trás do caracol e chega na escada
const passa=(t,t0,x0)=>{const k=su((t-t0)/1);return{x:lp(x0,degX(0),k),anda:k>0&&k<1}};
// descida: espera no alto até t0, escorrega e pula para fora
function descida(A,t,e,n,t0,o){const u=(t-t0)/1.25,p=u<=0?0:cl(u*u*(1.6-.6*u)),f=t-t0-1.3,k=cl(f/.45);
 cena(A,t,{cam:SC,...o,rider:f<0?{n,p,op:{boca:e.boca,braco:u>0?-.9+S(t*18)*.12:.3,olharX:n==='jaja'?JV(.7):.7,olharY:u>0?.5:.3,emocao:u>0&&!e.falando?'rindo':'feliz',...o.op}}:null,
  chao:f>=0?[n,lp(845,925,su(k)),{boca:e.boca,vira:n==='jaja',pulo:S(k*PI)*70+(k>=1?hop(t-t0-1.75,7,24):0),braco:-.8,emocao:e.falando?'feliz':'rindo'},lp(-40,30,su(k))]:null})}
const S0=.85;
const cenas=[
// 1. gancho: o Jajá corre sem sair do lugar, e a câmera mostra a fila
{quem:'jaja',fala:'Eu quero descer agora mesmo!',min:3.3,sons:[['tum',.1],['tum',.35],['tum',.6],['tum',.85],['tum',1.1],['tum',1.35],['vup',1.5]],desenha(A,t,e){cena(A,t,{cam:cam([D[3]+20,1.5],TODO,(t-1.4)/1.2),fila:[['pipa',D[1],{olharX:.3}],['fuba',D[2],{olharX:-.5}],['jaja',D[3],{boca:e.boca,andar:true,pulo:hop(t,12,34),braco:[-.5+S(t*18)*.4,-.5-S(t*18)*.4],olharX:JV(.8),olharY:-.2}]],car:{},fx:()=>poeira(A,D[3],t)})}},
// 2. pergunta 1
{quem:'narrador',fala:'Quem é o primeiro da fila?',pausa:2.5,sons:[['pop',.1]],desenha(A,t,e){cena(A,t+4,{cam:cam(TODO,FILA,t/.9),fila:[['pipa',D[1],{olharX:.2}],['fuba',D[2],{olharX:.2}],['jaja',D[3],{pulo:hop(t,8,16),olharX:JV(.4),braco:-.2+S(t*9)*.2}]],car:{olharX:.2},txt:perg('QUEM É?',t,e,190)})}},
// 3. o caracol cede a vez (1)
{quem:'caracol',fala:'Sou eu! Mas a Pipa pode ir!',min:3.9,sons:[['plim',.2],['boing',1.2],['tum',2],['tum',2.3],['tum',2.6]],desenha(A,t,e){const T0=1.8,q=passa(t,T0,D[1]),h=S(cl((t-1.1)/1.4)*PI),s=t>3?su((t-3)/.6)*DEG:0;cena(A,t+9,{cam:cam([-560,1],PERTO,t/.8),sobe:q.x>degX(0)-2?{n:'pipa',h:s,op:{braco:[-.6,-.2],olharX:.3,olharY:-.6}}:null,fila:[...(q.x>degX(0)-2?[]:[['pipa',q.x,{andar:q.anda,pulo:S(su((t-T0)/1)*PI)*70,olharX:t<1.9?.3:.8,olharY:t<1.9?.6:0,braco:q.anda?.6:-.3,emocao:'feliz'}]]),['fuba',D[2],{olharX:.6}]],car:{boca:e.boca,chapeu:h,olharX:t<2?-.8:.4,olharY:-.4}})}},
// 4. a Pipa desce sentada
{quem:'pipa',fala:'Desço sentada e olhando para a frente!',min:3.45,sons:[['vup',S0+.1],['boing',S0+1.35],['plim',S0+1.7]],desenha(A,t,e){descida(A,t+13,e,'pipa',S0+13,{})}},
// 5. pergunta 2
{quem:'jaja',fala:'Agora já é a minha vez?',pausa:2.5,sons:[['tum',.1],['tum',.4]],desenha(A,t,e){const k=su(t/.6);cena(A,t+18,{cam:[-640,1.03],fila:[['fuba',lp(D[2],D[1],k),{andar:k<1,olharX:e.falando?-.7:0}],['jaja',lp(D[3],D[2],k),{boca:e.boca,andar:k<1,giro:.05+S(t*3)*.05,pulo:t>.6?hop(t,7,16):0,olharX:JV(.7),braco:[-.3,-.3]}]],car:{olharX:-.5,olharY:-.3},txt:perg('VEZ DELE?',t,e,170)})}},
// 6. o caracol cede a vez (2)
{quem:'caracol',fala:'Ainda não! Pode ir, Fubá!',min:3.6,sons:[['plim',.2],['boing',1.1],['tum',1.9],['tum',2.2],['tum',2.5]],desenha(A,t,e){const T0=1.7,q=passa(t,T0,D[1]),h=S(cl((t-1)/1.4)*PI),na=q.x>degX(0)-2;cena(A,t+24,{cam:cam([-640,1.03],[-510,1.05],t/.8),sobe:na?{n:'fuba',h:0,op:{braco:[-.6,-.2],olharY:-.6}}:null,fila:[...(na?[]:[['fuba',q.x,{andar:q.anda,pulo:S(su((t-T0)/1)*PI)*70,olharX:.7,olharY:t<1.8?.6:0,braco:q.anda?.6:-.3}]]),['jaja',lp(D[2],D[1]-20,su((t-2.4)/.8)),{andar:t>2.4&&t<3.2,olharX:JV(.6),emocao:t>.5&&t<1.3?'surpreso':'feliz',braco:.4}]],car:{boca:e.boca,chapeu:h,olharX:t<2.1?-.8:.4,olharY:-.4}})}},
// 7. jeito 1: contar os degraus com a criança (a contagem fica na pausa)
{quem:'jaja',fala:'Vou contar os degraus!',pausa:3.5,sons:[['pop',.1]],desenha(A,t,e){const u=t-(e.dur-3.45),q=u/.6,i=cl(Math.floor(q)+1,0,5),f=q<0?0:q%1,h=q<0?0:q<5?(i-1+su(f/.45))*DEG:lp(5*DEG,H,su((q-5)/.6));
 cena(A,t+28,{cam:[-285,.95],luz:q<0?0:i,sobe:{n:'fuba',h,op:{braco:i%2?[-.8,-.2]:[-.2,-.8],olharY:-.5,dx:0,pulo:q>0&&q<5?S(cl(f/.45)*PI)*12:0}},fila:[['jaja',D[1]-20,{boca:e.boca,olharX:JV(.7),olharY:-.5,braco:[-.3,.5],pulo:q>0&&q<5?S(cl(f/.5)*PI)*20:0}]],car:{olharX:.5,olharY:-.7},txt:q>=0?[i+'',700,390,230*A.quica(q<5?(q-i+1)*2:1),'#ffe45e']:null})}},
// 8. o Fubá desce
{quem:'fuba',fala:'Um de cada vez! Lá vou eu!',min:3.45,sons:[['vup',S0+.2],['boing',S0+1.45],['plim',S0+1.8]],desenha(A,t,e){descida(A,t+36,e,'fuba',S0+36.1,{frente:[['pipa',150,{olharX:.7,olharY:-.7,braco:-.4+S(t*12)*.3}]]})}},
// 9. jeito 2: cantar baixinho com a criança
{quem:'jaja',fala:'Agora eu canto bem baixinho!',pausa:2.6,sons:[['pop',.1]],desenha(A,t,e){const u=t-(e.dur-2.6),b=u>0?abs(S(u*PI/.6)):0;cena(A,t+42,{cam:cam([-510,1.05],[-505,1.3],t/.8),fila:[['jaja',D[1]-20,{boca:e.boca||b*.3,olharX:JV(.4),giro:S(t*3.5)*.06,braco:[.2+S(t*3.5)*.25,.2-S(t*3.5)*.25],emocao:u>0?'dormindo':'feliz'}]],car:{ri:u>0,giro:S(t*3.5)*.04,olharX:-.6,olharY:-.4},fx:()=>{if(u>0)for(let i=0;i<5;i++){const v=(u-i*.55)/1.6;if(v>0&&v<1){A.c.save();A.c.globalAlpha=v>.75?(1-v)*4:1;nota(A,-510+(i%3)*60+S(v*6+i)*22,-300-v*260,1.15*A.quica(v*4),CD[i%4],S(v*5)*.2);A.c.restore()}}},txt:u>0?['LÁ, LÁ, LÁ',540,400,130*(1+S(t*5.2)*.04),'#fff']:null})}},
// 10. pergunta 3
{quem:'narrador',fala:'De quem é a vez agora?',pausa:2.5,sons:[['pop',.1]],desenha(A,t,e){cena(A,t+48,{cam:cam([-505,1.3],[-440,1.1],t/.6),fila:[['jaja',D[1]-20,{olharX:0,braco:.5,pulo:hop(t,4,10)}]],car:{olharX:.1},txt:perg('DE QUEM É?',t,e,135,465)})}},
// 11. o caracol cede a vez (3)
{quem:'caracol',fala:'É a minha! Mas o Jajá pode ir!',min:3.8,sons:[['plim',.2],['boing',1.2],['tum',2.1],['tum',2.4],['tum',2.7]],desenha(A,t,e){const T0=1.9,q=passa(t,T0,D[1]-20),h=S(cl((t-1.1)/1.4)*PI);const s=t>3.05?su((t-3.05)/.6)*DEG:0,na=q.x>degX(0)-2;cena(A,t+53,{cam:[-440,1.1],sobe:na?{n:'jaja',h:s,op:{vira:true,braco:[-.5,-.8],olharY:-.6,emocao:'rindo'}}:null,fila:na?[]:[['jaja',q.x,{andar:q.anda,pulo:S(su((t-T0)/1)*PI)*70,olharX:JV(.8),olharY:t<2?.5:0,emocao:t>1.2&&t<2?'surpreso':'feliz',braco:q.anda?-.4:-.1}]],car:{boca:e.boca,chapeu:h,olharX:t<2.3?-.8:.4,olharY:-.4}})}},
// 12. o Jajá desce
{quem:'jaja',fala:'Esperei e chegou a minha vez!',min:3.45,sons:[['vup',S0+.1],['boing',S0+1.35],['plim',S0+1.7],['pop',S0+2]],desenha(A,t,e){descida(A,t+58,e,'jaja',S0+58,{frente:[['pipa',5,{olharX:.7,olharY:-.7,braco:-.4+S(t*12)*.3}],['fuba',265,{olharX:.7,olharY:-.6,braco:-.4-S(t*12)*.3}]]})}},
// 13. o caracol, enfim: agora quem espera é a turma toda. Uma folha passa na frente dele
{quem:'jaja',fala:'Já contei até cem, e o caracol ainda vem!',min:4.2,sons:[['plim',.1],['tum',.8],['tum',1.4],['vup',2.4],['tum',2.9],['pop',3.4]],desenha(A,t,e){const u=(t-2.3)/1.1,q=trio(t,{});q[0][2]={olharX:.6,olharY:-.6,braco:.6,giro:S(t*1.6)*.05};if(t>1.6)q[1][2]={emocao:'dormindo',giro:.05+S(t*1.6)*.05,braco:.9};q[2][2]={boca:e.boca,olharX:.6,olharY:-.7,braco:[-.1,.4],pulo:!e.falando?hop(t,5,12):0};
 const fo=(x,y,r)=>A.grupo(x,y,1.25,r,()=>{A.elipse(0,0,34,17,'#ff9f45',7);A.linha([[-44,0],[22,0]],'#c9672a',6)});
 cena(A,t+63,{cam:SC,rider:{n:'caracol',p:.1+t*.03,op:{anda:1,olharX:.7,olharY:u>.1?.5:0}},frente:q,folha:()=>{if(u>0&&u<1){const p=cl(.12+u*u*.88),[x,y]=cur(p);fo(x+20*u,y-60-S(u*PI)*230,ang(p)+S(t*7)*.3)}else if(u>=1)fo(872,-20,.1)}})}},
// 14. piada final
{quem:'caracol',fala:'Nossa, como eu fui rápido!',min:4.2,sons:[['plim',.2],['boing',2],['pop',2.3],['plim',3]],desenha(A,t,e){const f=t>2.1,q=trio(t,f?{emocao:'rindo',braco:-.7,pulo:hop(t,6,24)}:{olharY:.1,olharX:.8,emocao:t<.6?'surpreso':'feliz'});cena(A,t+73,{cam:cam(SC,[470,.9],t/1.2),rider:{n:'caracol',p:lp(.9,.985,su(t/1.2)),op:{boca:e.boca,anda:t<1.2,olharX:-.4,chapeu:S(cl((t-1.7)/1.5)*PI),ri:f&&!e.falando,pulo:0}},frente:q,fx:0,txt:t>2.8?['FIM!',540,320,200*A.quica((t-2.8)/.5),'#ffd23f']:null})}}];
function trio(t,o){return[['pipa',5],['fuba',265],['jaja',510]].map(([n,x],i)=>[n,x,{olharX:.7,olharY:-.7,...o,pulo:o.pulo?hop(t+i*.17,6,24):0}])}
module.exports={titulo:'A fila do escorregador 🐌',
descricao:'O Jajá está com muita pressa, mas no escorregador cada um tem a sua vez. Conte os degraus, cante baixinho e diga de quem é a vez! No final, chega a hora do caracol mais educado do parquinho. No parque, brinque sempre com um adulto por perto.\n#desenhoinfantil #esperaravez #turmadofubá',
capa:{texto:'MINHA VEZ!',t:47.9},musica:{bpm:112,tom:62,melodia:[0,null,4,null,7,4,null,7,9,null,7,null,4,null,2,null,5,null,9,null,7,4,null,0,2,4,5,2,0,null,null,null],baixo:[0,0,5,7,5,0,7,0]},cenas};
