// Corda de roda: dois balançam a corda bem baixinha, ela bate no chão no tempo da música e um pula. A criança bate palmas em cada batida.
// Tudo segue o mesmo tempo B: a corda toca o chão, quem pula está no alto e as mãos se encontram em t = n*B. Todas as cenas duram um número inteiro de tempos.
// A corda só vai de trás para a frente, abaixo da cintura (nunca sobe até o pescoço). Quando está atrás, é desenhada atrás do corpo.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs,B=.7; // ~86 bpm
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,p)=>a+(b-a)*p,su=p=>{p=cl(p);return p*p*(3-2*p)},mod=(v,n)=>((v%n)+n)%n;
const tr=(c,cor,w)=>{c.strokeStyle=cor;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke()};
const G=1400; // chão da corda
// ---- pracinha no fim da tarde
function praca(A,t){const c=A.c,g=c.createLinearGradient(0,0,0,1100);g.addColorStop(0,'#8fd6f5');g.addColorStop(.6,'#ffe9c4');g.addColorStop(1,'#ffd9b0');c.fillStyle=g;c.fillRect(0,0,1080,1920);
 for(const[x,y,s,v]of[[150,560,.75,9],[850,700,.6,7]])A.grupo(mod(t*v+x+160,1400)-160,y,s,0,()=>{c.fillStyle='#fffaf0';c.beginPath();c.arc(-70,10,50,0,7);c.arc(0,-20,70,0,7);c.arc(75,10,52,0,7);c.fill();c.fillRect(-75,5,150,57)});
 // casinhas
 [[-40,250,'#ffc9b8','#e08a78',0],[215,190,'#fff0c2','#e0a45c',60],[410,250,'#c9e6d2','#7bb594',-20],[665,185,'#f7cfe0','#d088a8',50],[855,270,'#cfdcf5','#8a9fd0',0]].forEach(([x,w,k,tk,d],i)=>{const y=860-d;A.caixa(x,y,w,400,4,k,6);if(i%2)A.poli([[x-18,y+6],[x+w/2,y-95],[x+w+18,y+6]],tk,6);else A.caixa(x-14,y-26,w+28,40,10,tk,6);
  for(const q of w>200?[.27,.73]:[.5]){A.caixa(x+w*q-30,y+50,60,76,30,'#fff8e6',6);A.linha([[x+w*q,y+54],[x+w*q,y+122]],L,4)}});
 // árvores e canteiro
 for(const[x,r]of[[40,74],[1045,80]]){A.caixa(x-14,1030,28,150,8,'#9a6b45',6);for(const[a,b,q]of[[-46,10,.72],[46,10,.72],[0,-34,1]])A.circulo(x+a,1010+b,r*q,'#7cc474',6);for(const[a,b,q]of[[-46,10,.72],[46,10,.72],[0,-34,1]])A.circulo(x+a,1010+b,r*q-3,'#7cc474',0)}
 for(let i=0;i<13;i++)A.circulo(i*92,1185,58,i%2?'#8fd07e':'#7cc474',0);
 c.fillStyle='#f3d9b4';c.fillRect(0,1185,1080,740);A.caixa(-20,1172,1120,30,8,'#fff3dd',7);
 c.save();c.beginPath();c.rect(0,1205,1080,720);c.clip();for(const[r,k]of[[700,'#eccda2'],[560,'#f7e2c2'],[420,'#eccda2'],[290,'#f7e2c2']])A.elipse(540,1440,r,r*.36,k,0);
 for(let i=0;i<12;i++){const a=i*PI/6;A.linha([[540+C(a)*430,1440+S(a)*155],[540+C(a)*690,1440+S(a)*248]],'#e0bd8d',6)}c.restore();
 // bandeirinhas
 for(const[y0,q]of[[150,62]]){const f=u=>y0+q*(1-(2*u-1)**2)+S(t*1.5)*4;c.beginPath();for(let i=0;i<=20;i++)c.lineTo(i*54,f(i/20));tr(c,L,6);const cs=['#ff7a86','#ffd23f','#58c4ef','#8fdc7a','#c49af5'];for(let i=0;i<11;i++){const x=40+i*100,y=f(x/1080);A.grupo(x,y,1,S(t*2.2+i)*.08,()=>A.poli([[-30,2],[30,2],[30,64],[0,42],[-30,64]],cs[i%5],5))}}
 // vasos na frente
 for(const[x,k]of[[110,'#ff8fab'],[970,'#ffb03a']]){A.poli([[x-62,1720],[x+62,1720],[x+44,1810],[x-44,1810]],'#d9835a',8);for(const d of[-38,0,38]){A.grupo(x+d,1718,1,S(t*1.8+d)*.06+d*.006,()=>{A.linha([[0,0],[0,-56]],'#5aa84e',9);for(let j=0;j<5;j++)A.circulo(C(j*PI*.4)*17,-70+S(j*PI*.4)*17,13,k,4);A.circulo(0,-70,10,'#fff3b0',0)})}}}
// ---- corda
const fita=(A,f,n=36,w=20)=>{const c=A.c,p=()=>{c.beginPath();for(let i=0;i<=n;i++)c.lineTo(...f(i/n))};p();tr(c,L,w+14);p();tr(c,'#ff6b7d',w);c.save();p();c.lineCap='butt';c.lineJoin='round';c.strokeStyle='#fff3dd';c.lineWidth=w;c.setLineDash([26,34]);c.stroke();c.restore()};
const R=138,TH=.87;
const meioY=(th)=>G+8+R*S(th)*.5-R*(1-C(th));
const corda=(A,a,b,th)=>fita(A,u=>{const w=1-Math.pow(abs(2*u-1),2.6);return[lp(a[0],b[0],u),lp(lp(a[1],b[1],u),meioY(th),w)]});
const MAO={fuba:[130,235,'#c98a55'],jaja:[112,240,'#5fcb62'],pipa:[120,250,'#4d568c']},ST=.66,SP=.76;
// quem bate a corda; lado -1 esquerda, 1 direita. devolve a posição da mão de dentro
function batedor(A,nome,lado,ph,t,o={}){const v=nome==='jaja'?lado<0:nome==='pipa'?lado>0:false,x=540+lado*(nome==='jaja'?335:400),a=.42+.14*S(PI*ph)*(o.amp??1),i=(lado<0)===v?0:1,b=[1.15,1.15];b[i]=a;const pu=o.pulo||0;
 A.personagem(nome,x,G-20,ST,{t:t+lado,vira:v,olharX:-lado*(v?-1:1)*.9,olharY:o.olharY??.1,boca:o.boca||0,emocao:o.emocao||'feliz',braco:b,pulo:pu});
 const[mx,my,k]=MAO[nome],h=[x-lado*(mx+C(a)*112)*ST,G-20-pu+(-my+S(a)*112)*ST];return{h,k}}
const punho=(A,{h,k},lado)=>{A.grupo(h[0],h[1],1,lado*-.35,()=>A.caixa(-13,-34,26,68,12,'#ffd23f',7));A.circulo(h[0],h[1],20,k,7)};
// distância até a batida mais próxima -> altura do pulo (no alto quando a corda toca o chão)
const alto=(d,H=125)=>H*Math.max(0,1-(d/.27)**2);
const dist=t=>{const q=mod(t,B);return Math.min(q,B-q)};
// ---- mãozinhas que batem palma no tempo
function maos(A,t,x=540,y=590,s=1,dd){const d=dd??dist(t),ab=Math.pow(cl(d/(B/2)),.7),c=A.c;
 if(d<.13){for(let i=0;i<8;i++){const a=i*PI/4+.4,r=135+d*330;A.linha([[x+C(a)*r*s,y+S(a)*r*.86*s],[x+C(a)*(r+38)*s,y+S(a)*(r+38)*.86*s]],'#fff',13*s)}}
 for(const l of[-1,1])A.grupo(x+l*(38+ab*92)*s,y,[-l*s,s],-l*(.05+ab*.32)*-1,()=>{// mão vista de lado, dedos para cima
  A.caixa(-46,62,66,56,14,'#58c4ef',8);for(let i=0;i<4;i++)A.grupo(-34+i*19,-12,1,-.10+i*.05,()=>A.caixa(-13,-84+abs(i-1.4)*9,26,100,13,'#ffd9a0',7));
  A.caixa(-50,-28,80,100,30,'#ffd9a0',8);A.caixa(-41,-34,62,40,8,'#ffd9a0',0);A.grupo(20,26,1,.75,()=>A.caixa(-13,-62,27,70,13,'#ffd9a0',7));A.elipse(8,34,18,20,'#ffd9a0',0)})}
const TX=(A,s,t,t0,k='#ffd23f',tam=165,y=430,x=540)=>{if(t>=t0)A.texto(s,x,y,tam*A.quica((t-t0)/.35),k)};
// ---- a brincadeira. o: pula (nome), esq, dir, boca:{nome:valor}, dx, ph/dd (corda desacelerando), amp, todos (batedores também pulam), sem (sem mãozinhas)
function roda(A,t,e,o){const ph=o.ph??t/B,d=o.dd??dist(t),am=o.amp??1,th=TH*am*S(PI*ph),bo=o.boca||{};praca(A,e.T);if(o.festa)A.confete(t+2,30);
 const pt=o.todos?alto(d,60):0,m1=batedor(A,o.esq,-1,ph,e.T,{boca:bo[o.esq],amp:am,pulo:pt,olharY:o.ol,emocao:o.emo}),m2=batedor(A,o.dir,1,ph,e.T,{boca:bo[o.dir],amp:am,pulo:pt,olharY:o.ol,emocao:o.emo});
 if(am>.4&&d<.16)for(const l of[-1,1])for(let i=0;i<3;i++){const c=A.c;c.save();c.globalAlpha=.8*(1-d/.16);A.circulo(540+l*(95+i*34+d*200),G+16-i*7-d*90,15-i*3,'#fff8e8',0);c.restore()}
 const atras=th<0&&!(o.pula&&alto(d)>50);if(atras)corda(A,m1.h,m2.h,th);
 if(o.pula){const h=alto(d,125*(o.alt??1)),q=h>0?-.03*h/125:.07*S(cl((d-.27)/(B/2-.27))*PI);A.grupo(540+(o.dx||0),G+6,[1+q,1-q],0,()=>A.personagem(o.pula,0,0,SP,{t:e.T,boca:bo[o.pula]||0,pulo:h,braco:lp(.75,-.55,h/125),emocao:o.emoP||'feliz',olharX:o.ox||0,olharY:o.oy||0}))}
 if(!atras)corda(A,m1.h,m2.h,th);punho(A,m1,-1);punho(A,m2,1);
 if(!o.sem)maos(A,t,540,645,1,o.dd)}
// ---- sons: corda no chão, com ou sem palmas
const bat=(n,palma=1,i0=0)=>Array.from({length:n-i0},(_,i)=>[['tum',(i+i0)*B],...(palma?[['pop',(i+i0)*B],['pop',(i+i0)*B+.02]]:[])]).flat();
const N=n=>({pausa:0,min:n*B});
// passo para o lado, sempre durante um pulo: chega na batida n
const passo=(t,n,d)=>d*su((t-(n*B-.27))/.54);
// corda desacelerando: três batidas cada vez mais espaçadas
const TF=3.4,QF=1.62,fren=t=>t<TF?3*(1-Math.pow(1-t/TF,QF)):3,TB=[0,1,2].map(n=>TF*(1-Math.pow(1-n/3,1/QF)));
// ---- corda deitada e, depois, enroladinha para dormir: k = 0 esticada .. 1 enrolada
const deitada=(A,t,k=0)=>{const w=lp(360,60,k),f=u=>[540+lp(-w,w,u),1575+S(u*PI*5+.4)*lp(30,8,k)*(1+S(t*2)*.05)];fita(A,f,44,26);for(const u of[0,1]){const p=f(u);A.grupo(p[0]+(u?26:-26),p[1],1,PI/2+(u?-.15:.15),()=>A.caixa(-16,-40,32,80,14,'#ffd23f',7))}};
function ninho(A,t,k,man){if(k<=0)return;const c=A.c,r=1+S(t*2.4)*.018;A.elipse(540,1668,265*k,40*k,'rgba(90,50,40,.2)',0);A.grupo(540,1660,[k*(2-r),k*r],0,()=>{
 for(const l of[-1,1])A.grupo(l*255,-32,1,l*1.25,()=>A.caixa(-19,-46,38,92,17,'#ffd23f',8));
 for(const[y,x,h]of[[-45,232,50],[-112,190,46]]){A.elipse(0,y,x,h,'#ff6b7d',9);c.save();c.beginPath();c.ellipse(0,y,x-4,h-4,0,0,7);c.clip();for(let i=-4;i<5;i++)A.grupo(i*62,y,1,.35,()=>A.caixa(-13,-90,26,180,0,'#fff3dd',0));c.restore();A.elipse(0,y,x,h,null,9)}
 A.elipse(0,-196,152,86,'#ff6b7d',9);for(const l of[-1,1]){c.save();c.beginPath();c.ellipse(0,-196,147,81,0,0,7);c.clip();A.grupo(l*128,-196,1,l*.25,()=>A.caixa(-12,-120,24,240,0,'#fff3dd',0));c.restore();c.beginPath();c.arc(l*52,-212,25,0,PI);tr(c,L,10);A.elipse(l*88,-172,21,14,'#ffb3b3',0)}A.elipse(0,-196,152,86,null,9);
 A.poli([[-86,-258],[60,-272],[128,-318]],'#7fb6f2',8);A.grupo(-13,-262,1,-.1,()=>A.caixa(-88,-13,176,30,15,'#fff',7));A.circulo(134,-316,19,'#ffe07a',7);const q=Math.max(0,S(t*2.4));A.elipse(0,-168,11+q*8,8+q*11,'#a3324a',7);
 if(man>0){c.save();c.translate((1-man)*620,-(1-man)*170);A.poli([[-215,-122],[-110,-106],[0,-100],[110,-106],[215,-122],[262,10],[130,22],[0,26],[-130,22],[-262,10]],'#7fb6f2',9);c.beginPath();c.moveTo(-213,-108);c.quadraticCurveTo(0,-72,213,-108);tr(c,'#fff',20);for(const[x,y]of[[-165,-40],[-60,-28],[60,-28],[165,-40],[0,2]])A.estrela(x,y,20,'#ffe07a',.2);c.restore()}});
 if(k>=1)for(let i=0;i<3;i++){const u=mod(t*.42+i/3,1);c.save();c.globalAlpha=S(u*PI);A.texto('Z',790+u*150+S(u*6)*12,1560-u*130,50+u*50,'#fff');c.restore()}}
const plateia=(A,t,o={})=>{for(const[n,x]of[['fuba',190],['pipa',500],['jaja',840]])A.personagem(n,x,1390,.68,{t:t+x,braco:.9,olharX:(540-x)/330,olharY:1,...o,...(o[n]||{})})};
const V=e=>e.boca;
const cenas=[
// 1. gancho: já começa pulando
{quem:'fuba',fala:'Vamos pular corda no ritmo!',...N(6),sons:bat(6,0),desenha(A,t,e){roda(A,t,e,{pula:'fuba',esq:'jaja',dir:'pipa',boca:{fuba:V(e)},sem:1,emoP:e.falando?'feliz':'rindo'});if(dist(t)<.3)A.texto('TUM!',540,520,210*(1-dist(t)*.9),'#ffd23f')}},
// 2. a vez das palmas
{quem:'narrador',fala:'Agora bata palmas com a corda!',...N(10),sons:bat(10),desenha(A,t,e){roda(A,t,e,{pula:'fuba',esq:'jaja',dir:'pipa',emoP:t>4?'rindo':'feliz'});TX(A,'PALMAS!',t,3*B)}},
// 3. versinho do Fubá: vai para lá
{quem:'pipa',fala:'Vai pulando o seu Fubá, um pulinho para lá!',...N(10),sons:bat(10),desenha(A,t,e){roda(A,t,e,{pula:'fuba',esq:'jaja',dir:'pipa',boca:{pipa:V(e)},dx:passo(t,5,48),ox:t>2.6?.8:0,emoP:t>4?'rindo':'feliz'});TX(A,'PARA LÁ!',t,5*B-.1)}},
// 4. versinho do Jajá: vem para cá
{quem:'fuba',fala:'Vem pulando o seu Jajá, um pulinho para cá!',...N(10),sons:bat(10),desenha(A,t,e){roda(A,t,e,{pula:'jaja',esq:'fuba',dir:'pipa',boca:{fuba:V(e)},dx:passo(t,5,-48),ox:t>2.6?-.8:0,emoP:t>4?'rindo':'feliz'});TX(A,'PARA CÁ!',t,5*B-.1,'#a8f07a')}},
// 5. pergunta: rima
{quem:'narrador',fala:'Que nome rima com Jajá?',...N(8),sons:[['plim',.1]],desenha(A,t,e){praca(A,e.T);const p=[['pipa',175,.68],['fuba',905,.68]];for(const[n,x,s]of p)A.personagem(n,x,1390,s,{t:e.T+x,olharX:n==='pipa'?.6:-.6,olharY:.3,braco:.8,pulo:alto(dist(t+B/2),24)});A.personagem('jaja',530,1610,.92,{t:e.T,braco:[-.1+S(t*4)*.2,-.1-S(t*4)*.2],pulo:alto(dist(t),30)});if(!e.falando&&t>1)A.texto('RIMA COM JAJÁ?',540,470,118*(1+S(t*5)*.03),'#ffd23f')}},
// 6. Fubá rima com Jajá
{quem:'narrador',fala:'Jajá rima com Fubá!',...N(5),sons:[['plim',.15],['pop',2*B],['pop',3*B],['pop',4*B]],desenha(A,t,e){praca(A,e.T);A.confete(t,34);const h=alto(dist(t),70);A.personagem('fuba',345,1560,.98,{t:e.T,pulo:h,emocao:'rindo',braco:[.7,-.6]});A.personagem('jaja',770,1560,.98,{t:e.T,pulo:h,emocao:'rindo',braco:[-.6,.7]});TX(A,'JAJÁ!',t,.15,'#a8f07a',190,440);TX(A,'FUBÁ!',t,2*B,'#ffc27a',190,650)}},
// 7. versinho da Pipa: todos
{quem:'jaja',fala:'Vem pulando a dona Pipa, toda a turma participa!',...N(11),sons:bat(11),desenha(A,t,e){roda(A,t,e,{pula:'pipa',esq:'fuba',dir:'jaja',boca:{jaja:V(e)},todos:t>4*B+.35,festa:t>4*B,emoP:t>4*B?'rindo':'feliz',emo:t>5.4?'rindo':'feliz'});TX(A,'TODA A TURMA!',t,5*B-.1,'#ffd23f',122)}},
// 8. a corda vai parando
{quem:'narrador',fala:'Olhe, a corda ficou bem devagar!',...N(6),sons:TB.flatMap(q=>[['tum',q],['pop',q]]).concat([['tum',TF]]),desenha(A,t,e){const f=fren(t),d=Math.min(...TB.map(q=>abs(t-q)));roda(A,t,e,{pula:'pipa',esq:'fuba',dir:'jaja',ph:f,dd:d,amp:lp(1,.3,su(t/TF)),alt:lp(1,.45,t/TF),ol:.9,oy:t>2?1:.3,sem:1});if(d<.35&&t<TF)maos(A,t,540,645,1,d);else maos(A,t,540,645,1,B/2)}},
// 9. pergunta
{quem:'fuba',fala:'Por que a corda parou?',...N(7),sons:[['vup',.1]],desenha(A,t,e){praca(A,e.T);plateia(A,e.T,{fuba:{boca:V(e)}});deitada(A,t);if(!e.falando&&t>1)A.texto('POR QUÊ?',540,470,180*(1+S(t*5)*.03),'#ffd23f')}},
// 10. foi dormir
{quem:'narrador',fala:'Ela cansou e foi dormir!',...N(8),sons:[['vup',.1],['boing',.65],['vup',2.1],['plim',3.7]],desenha(A,t,e){praca(A,e.T);plateia(A,e.T,{emocao:t>3?'rindo':t>.6&&t<1.6?'surpreso':'feliz',pulo:0,giro:S(t*2)*.02});const k=su(t/.55);if(k<1)deitada(A,t,k);ninho(A,t,A.quica((t-.45)/.6),su((t-2.05)/.7));TX(A,'FIM!',t,3.7,'#ffd23f',210,470)}}];
const ME=[0,4,7,4,9,7,4,null, 5,9,7,5,4,null,2,null, 0,4,7,4,9,null,7,null, 5,4,2,4,0,null,null,null];
module.exports={titulo:'Pular corda batendo palmas 👏',
descricao:'A corda bate no chão, a turma pula e você marca o ritmo com palmas! O Fubá, o Jajá e a Pipa ganham versinhos com rima, até a corda ficar cansada e parar. Na brincadeira de verdade, corda é sempre com um adulto por perto, bem baixinha e só no chão.\n#desenhoinfantil #ritmo #turmadofubá',
capa:{texto:'PULA!',t:19*B+.02},musica:{bpm:60/B,tom:60,melodia:ME,baixo:[0,5,7,0]},cenas};
