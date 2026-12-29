// A bola que não para: ela pula por todos os cantos do parque e ninguém segura. Quando todos desistem, ela volta sozinha para o bambolê e para... e aí quem não para de pular é a turma.
// Bola: caminho feito de toques no chão [t, x, y do chão, altura do pulo até o próximo toque]. Ela passa na altura das pernas, atrás ou ao lado, nunca no rosto.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,p)=>a+(b-a)*p,su=p=>{p=cl(p);return p*p*(3-2*p)},mod=(v,n)=>((v%n)+n)%n;
// ---- parque todo cercado por arbustos; dx = câmera
function parque(A,t,dx=0){const c=A.c,g=c.createLinearGradient(0,0,0,1100);g.addColorStop(0,'#7ccdf5');g.addColorStop(1,'#eafbe9');c.fillStyle=g;c.fillRect(0,0,1080,1920);
 const X=880-dx*.03;A.grupo(X,270,1,t*.12,()=>{for(let i=0;i<12;i++){c.rotate(PI/6);A.caixa(-10,118,20,44,10,'#ffd451',0)}});A.circulo(X,270,98,'#ffe07a',0);
 for(let i=0;i<3;i++)A.grupo(mod(i*520+90+t*11-dx*.06,1560)-220,420+(i%2)*190,i%2?.7:1,0,()=>{c.fillStyle='#fff';c.beginPath();for(const[a,b,r]of[[-85,12,50],[-15,-22,72],[70,5,56]]){c.moveTo(a+r,b);c.arc(a,b,r,0,7)}c.fill();c.fillRect(-88,8,162,53)});
 const mo=(y,h,k,f,p)=>{c.beginPath();c.moveTo(0,1920);for(let x=0;x<=1080;x+=30)c.lineTo(x,y+S((x+dx*p)/230+f)*h);c.lineTo(1080,1920);c.fillStyle=k;c.fill()};mo(890,46,'#bfe6a8',1,.12);
 for(let i=0;i<5;i++){const x=mod(i*310+40-dx*.3,1550)-230,y=960;A.caixa(x-14,y-40,28,130,8,'#a77a55',0);if(i%2)A.poli([[x-85,y+10],[x,y-230],[x+85,y+10]],'#7cc48a',0);else{A.circulo(x,y-120,84,'#8fd07f',0);A.circulo(x-52,y-60,56,'#8fd07f',0);A.circulo(x+52,y-60,56,'#8fd07f',0)}}
 c.fillStyle='#4fae62';c.strokeStyle=L;c.lineWidth=16;const ar=[];for(let i=0;i<12;i++)ar.push([mod(i*118-dx*.6,1416)-150,1035+(i%3)*8,82]);for(const q of ar){c.beginPath();c.arc(...q,0,7);c.stroke()}for(const q of ar){c.beginPath();c.arc(...q,0,7);c.fill()}c.fillRect(0,1035,1080,120);
 for(const q of ar)for(const[a,b]of[[-30,-30],[28,-8],[-8,30]]){A.circulo(q[0]+a,q[1]+b,8,'#ffb3cf',0)}
 c.fillStyle='#93db74';c.fillRect(0,1120,1080,800);A.linha([[-20,1120],[1100,1120]],L,8);
 for(let i=0;i<4;i++){c.fillStyle='rgba(255,255,255,.13)';c.beginPath();c.ellipse(mod(i*430-dx,1720)-300,1290+i*165,250,46,0,0,7);c.fill()}
 for(let i=0;i<16;i++){const x=mod(i*197-dx,1500)-150,y=1180+(i*281)%700;if(i%3)for(const d of[-10,0,10])A.linha([[x+d*.4,y],[x+d,y-22]],'#6fc05b',6);else{for(let k=0;k<5;k++)A.circulo(x+C(k*1.257)*12,y+S(k*1.257)*12,9,['#fff','#ffb3c7','#ffe27a'][i%4%3],0);A.circulo(x,y,8,'#ffb020',0)}}}
// ---- bola: vermelha com faixa e estrela
const bolaD=(A,x,y,r,rot,sx=1,sy=1)=>A.grupo(x,y,[sx,sy],0,()=>{const c=A.c;A.circulo(0,0,r,'#ff5a5f',0);c.save();c.beginPath();c.arc(0,0,r,0,7);c.clip();c.rotate(rot);A.caixa(-r*1.2,-r*.42,r*2.4,r*.84,0,'#fff',r*.09);A.estrela(0,0,r*.4,'#ffd23f');for(const[a,b]of[[-.5,-.72],[.5,-.72],[-.5,.72],[.5,.72]])A.circulo(r*a,r*b,r*.12,'#ffd23f',0);c.restore();c.save();c.globalAlpha=.35;A.elipse(-r*.42,-r*.5,r*.24,r*.13,'#fff',0,-.7);c.restore();c.beginPath();c.arc(0,0,r,0,7);c.strokeStyle=L;c.lineWidth=9;c.stroke()});
function onde(t,pts){let i=0;while(i<pts.length-2&&t>=pts[i+1][0])i++;const a=pts[i],b=pts[i+1],u=cl((t-a[0])/(b[0]-a[0])),h=a[3]||0,p=4*u*(1-u)*h,d=Math.min(t-a[0],b[0]-t);return{x:lp(a[1],b[1],u),g:lp(a[2],b[2],u),alt:p,am:h>25&&d<.09?1-Math.max(d,0)/.09:0}}
function bola(A,q,r=78,rot){const c=A.c;c.save();c.globalAlpha=.2*(1-cl(q.alt/900));A.elipse(q.x,q.g+4,r*(1-cl(q.alt/1400)),r*.2,'#000',0);c.restore();bolaD(A,q.x,q.g-q.alt-r*(1-q.am*.2),r,rot??q.x/r*.8,1+q.am*.16,1-q.am*.2)}
const pula=(t0,x,y,h,d,n)=>Array.from({length:n},(_,i)=>[t0+i*d,x,y,h]);
function bambole(A,x,y,r=175){const c=A.c;for(const[k,w]of[[L,34],['#48b9f0',19]]){c.beginPath();c.ellipse(x,y,r,r*.3,0,0,7);c.strokeStyle=k;c.lineWidth=w;c.stroke()}for(let i=0;i<8;i++){c.beginPath();c.ellipse(x,y,r,r*.3,0,i*PI/4,i*PI/4+.32);c.strokeStyle='#fff';c.lineWidth=17;c.stroke()}}
const arvore=(A,x,y,t)=>{A.elipse(x,y+4,130,22,'rgba(0,0,0,.15)',0);A.poli([[x-42,y],[x-30,y-330],[x+30,y-330],[x+42,y]],'#b07c50',9);const b=[[-120,-390,105],[120,-390,105],[-65,-520,112],[70,-520,112],[0,-430,120]];for(const q of b)A.circulo(x+q[0],y+q[1],q[2],null,20);for(const q of b)A.circulo(x+q[0],y+q[1],q[2],'#5cba5f',0);for(const[a,d]of[[-120,-400],[-40,-540],[70,-470],[130,-380],[0,-390]])A.linha([[x+a-22,y+d],[x+a,y+d+12],[x+a+22,y+d]],'#7fd07c',8)};
// escorregador: x = pé da escada; degraus em ESC; rampa até x+720
const DG=[[-10,0],[25,-120],[60,-240],[95,-360]];
function escorrega(A,x,y){const c=A.c;A.elipse(x+330,y+8,420,26,'rgba(0,0,0,.13)',0);for(const a of[130,250])A.caixa(x+a,y-400,24,400,8,'#ffb13c',8);
 A.linha([[x-20,y],[x+118,y-480]],L,30);A.linha([[x-20,y],[x+118,y-480]],'#ffb13c',14);for(const[a,b]of DG.slice(1))A.caixa(x+a-62,y+b,112,24,10,'#ffd76a',8);
 const f=w=>{c.beginPath();c.moveTo(x+255,y-400);c.bezierCurveTo(x+420,y-385,x+440,y-50,x+720,y-40);c.lineWidth=w};c.lineCap='round';f(66);c.strokeStyle=L;c.stroke();f(48);c.strokeStyle='#ff7fa5';c.stroke();f(16);c.strokeStyle='#ffb3c9';c.stroke();
 A.caixa(x+95,y-415,190,32,10,'#ffd76a',9);A.linha([[x+118,y-480],[x+118,y-415]],L,28);A.linha([[x+118,y-480],[x+118,y-415]],'#ffb13c',13)}
const rampa=(x,y,u)=>{const v=1-u,f=(a,b,c,d)=>v*v*v*a+3*v*v*u*b+3*v*u*u*c+u*u*u*d;return{x:x+f(255,420,440,720),g:y+f(-400,-385,-50,-40)-26,alt:0,am:0}};
function balde(A,x,y,s,rot,dentro){const c=A.c;A.grupo(x,y,s,rot,()=>{A.elipse(0,-190,112,30,'#2f86b8',9);if(dentro)dentro();c.beginPath();c.moveTo(-112,-190);c.quadraticCurveTo(0,-146,112,-190);c.lineTo(84,-12);c.quadraticCurveTo(0,14,-84,-12);c.closePath();c.fillStyle='#4fb6ea';c.fill();c.strokeStyle=L;c.lineWidth=9;c.lineJoin='round';c.stroke();A.linha([[-98,-118],[-60,-105],[0,-99],[60,-105],[98,-118]],'#fff',14);A.estrela(0,-56,28,'#ffd23f')})}
// sentado: o corpo baixa e as perninhas ficam para a frente
const sentado=(A,n,x,y,s,o)=>{A.grupo(x,y,[1.03,.93],0,()=>A.personagem(n,0,0,s,o));const k={fuba:'#8a5a3a',jaja:'#3d9a45',pipa:'#ff9f2e'}[n];for(const d of[-1,1]){A.elipse(x+d*92*s,y-8*s,50*s,62*s,k,8,d*.25);A.elipse(x+d*96*s,y-2*s,24*s,32*s,'rgba(255,255,255,.35)',0,d*.25)}};
const olha=(x,q,k=420)=>cl((q.x-x)/k,-1,1),TX=(A,s,t,t0,tam=190,k='#ffd23f',y=430)=>{if(t>t0)A.texto(s,540,y,tam*A.quica((t-t0)/.35),k)};
const perg=(A,s,t,e,tam=136)=>{if(!e.falando&&t>1)A.texto(s,540,440,tam*(1+S(t*5)*.03),'#ffd23f')};
const cai=(ps)=>ps.map(p=>p[0]);
// caminhos
const P1=[...pula(-.2,540,1650,250,.62,4),[2.28,540,1650,300],[3.25,1330,1650,0]];
const P2=[[-.3,-140,1560,170],[.4,150,1560,200],[1,330,1560,190],[1.55,530,1560,170],[2.05,530,1560,170],[2.55,530,1560,60],[2.95,530,1470,150],[3.5,850,1500,200],[4.2,1250,1500,0]];
const P4=[[-.2,-200,1560,300],[.6,60,1560,330],[1.35,300,1375,0],[1.5,300,1375,0]];
const EX=640,EY=1450;
const P5=(d)=>pula(0,430,1560,210,.55,Math.ceil(d/.55)+1);
const P6=[[0,430,1560,300],[.55,EX+15,EY-125,200],[1.05,EX+45,EY-245,200],[1.55,EX+85,EY-365,170],[2.05,EX+185,EY-415,120],[2.5,EX+185,EY-415,120],[2.95,EX+215,EY-415,60],[3.3,EX+245,EY-415,0],[3.4,EX+255,EY-426,0]];
const cenas=[
// 1. gancho
{quem:'narrador',fala:'Esta bola não para de pular!',min:3.3,sons:[['boing',.42],['boing',1.04],['boing',1.66],['boing',2.28],['vup',2.4]],desenha(A,t,e){parque(A,t);const q=onde(t,P1),o={t,olharY:lp(1,-.1,q.alt/300)};A.personagem('fuba',190,1190,.66,{...o,olharX:olha(190,q),braco:.4,emocao:t>2.5?'surpreso':'feliz'});A.personagem('pipa',540,1165,.62,{...o,olharX:olha(540,q),braco:-.3+S(t*10)*.2});A.personagem('jaja',860,1190,.66,{...o,olharX:olha(860,q),braco:.4,emocao:t>2.5?'surpreso':'feliz'});bambole(A,540,1650,200);bola(A,q,118,t*3)}},
// 2. o abraço do Fubá
{quem:'fuba',fala:'Eu vou dar um abraço nela!',min:4.5,sons:[['boing',.4],['boing',1],['boing',1.55],['boing',2.05],['vup',2.5],['pop',2.95],['boing',3.5]],desenha(A,t,e){parque(A,t+4);const q=onde(t,P2),ab=su((t-2.4)/.2),atras=t>2.55;if(atras)bola(A,q);
 A.personagem('fuba',540,1480,1.05,{t,boca:e.boca,braco:t<2.4?-.35+S(t*8)*.08:lp(-.35,t>3.9?.6:2.35,t>3.9?1:ab),giro:t>2.4&&t<3.6?S(t*6)*.05:0,olharX:t<2.4?olha(540,q,500):t>3.3?1:0,olharY:t<2.4?1:.7,emocao:t>2.45&&t<3.25?'rindo':t>3.6?'surpreso':'feliz',pisca:t>2.4?false:undefined});if(!atras)bola(A,q)}},
// 3. a criança diz pega
{quem:'narrador',fala:'Quando a bola passar, diga: pega!',pausa:3.3,sons:[['pop',.2],['boing',2.84],['boing',3.19],['boing',3.59],['boing',3.99],['boing',5.09],['boing',5.44],['boing',5.79]],desenha(A,t,e){const u=t-(e.dur-3.3);parque(A,t+9);
 const ida=[[-.1,-200,1560,190],[.35,130,1560,190],[.75,480,1560,190],[1.15,830,1560,190],[1.55,1230,1560,190],[1.95,1630,1560,0]],volta=[[1.9,1250,1610,190],[2.25,900,1610,190],[2.6,550,1610,190],[2.95,200,1610,190],[3.32,-170,1610,0]];
 if(u<0){const o={t,olharX:-.9,olharY:.3};A.personagem('jaja',760,1420,.86,{...o,braco:-.4});A.personagem('fuba',340,1420,.86,{...o,braco:.4});const k=onde(t,[...pula(0,95,1590,130,.6,7),[4.2,95,1590,0]]);bola(A,k)}
 else{const v=u>1.9,q=onde(u,v?volta:ida);A.personagem('pipa',540,1280,.6,{t,vira:q.x<540,olharX:abs(q.x-540)/500,olharY:.7,braco:-.45+S(t*22)*.45,pulo:300+S(t*5)*18});
  if(!v){A.personagem('jaja',q.x-330,1480,.72,{t,andar:true,braco:[-.1,-.5],olharX:1,olharY:.6})}
  else{A.personagem('fuba',q.x+330,1480,.72,{t,andar:true,braco:[-.5,-.1],olharX:-1,olharY:.6});}
  bola(A,q);const w=v?u-1.9:u;if(u>=0)A.texto('PEGA!',540,440,210*A.quica(w/.35)*(1+S(t*12)*.02),v?'#a8f07a':'#ffd23f')}}},
// 4. o balde pulador do Jajá
{quem:'jaja',fala:'Vou pegar com o meu balde!',min:5.2,sons:[['boing',.6],['tum',1.35],['plim',1.5],['boing',2.4],['boing',2.95],['boing',3.5],['pop',4.05],['vup',4.1]],desenha(A,t,e){parque(A,t+14);const den=t>=1.35&&t<4.05,h=t>1.9&&t<4.1?abs(S((t-1.85)/.55*PI))*120:0,sh=t>1.5&&t<1.9?S(t*60)*5:0,bx=300+sh,by=1580-h;
 A.personagem('jaja',650,1520,1.04,{t,boca:e.boca,pulo:h*.8,giro:h?-.05+S(t*11)*.04:0,braco:[h||t<2?-.05:.3,h?-.9:.5],olharX:t>4.1?-1:-.85,olharY:t>4.1?-.2:.7,emocao:t>1.95&&!(t>4.4)?'surpreso':t>1.4&&t<1.95?'rindo':'feliz'});
 const q=onde(t,P4);if(t<1.35)bola(A,{...q,am:0});
 balde(A,bx,by,1.08,h?S(t*11)*.08:0,den?()=>bolaD(A,0,-205-(h?12*S(t*23):0),74,t*2):null);
 if(t>=4.05){const u=(t-4.05)/1.05,k=onde(t,[[4.05,300,1370,150],[4.5,90,1600,190],[5.1,-240,1600,0]]);bola(A,k)}}},
// 5. pergunta: para onde ela vai?
{quem:'narrador',fala:'Para onde ela vai? Para a árvore ou para o escorregador?',pausa:3.1,sons:[['pop',.1]],desenha(A,t,e){cam(A,t+20,110,()=>{arvore(A,165,1430,t);escorrega(A,EX,EY);const q=onde(t,P5(e.dur));
 A.c.save();A.c.globalAlpha=.9;const m=S(t*5)*12;for(const d of[-1,1])A.grupo(430+d*(118+m),1590,[d,1],0,()=>A.poli([[-30,-20],[22,-20],[22,-46],[72,0],[22,46],[22,20],[-30,20]],'#ffd23f',8));A.c.restore();A.personagem('fuba',82,1800,.55,{t,olharX:.8,olharY:-.7,braco:[.6,.2+S(t*4)*.15]});A.personagem('jaja',960,1800,.55,{t,vira:true,olharX:.9,olharY:-.7,braco:[.6,.2-S(t*4)*.15]});bola(A,q,78,S(t*2.9)*.6)},.78);perg(A,'PARA ONDE?',t,e,150)}},
// 6. escada acima
{quem:'pipa',fala:'Ela foi para o escorregador!',min:3.4,sons:[['boing',.05],['boing',.55],['boing',1.05],['boing',1.55],['boing',2.05],['pop',2.5]],desenha(A,t,e){const k=su((t-.2)/2);cam(A,t+27,lp(110,620,k),()=>{arvore(A,165,1430,t);escorrega(A,EX,EY);A.personagem('fuba',82,1800,.55,{t,olharX:.9,olharY:-.8,braco:.6});A.personagem('jaja',960,1800,.55,{t,olharX:.4,olharY:-.9,braco:.6,emocao:t>1.6?'surpreso':'feliz'});bola(A,onde(t,P6),72);A.personagem('pipa',1475,1530,.76,{t,vira:true,boca:e.boca,braco:t>1.6?-.7:.2+S(t*8)*.2,olharX:.9,olharY:-.7})},lp(.78,1,k))}},
// 7. por baixo da Pipa
{quem:'pipa',fala:'Agora ela não escapa de mim!',min:4.2,sons:[['vup',1.5],['boing',1.95],['boing',2.65],['pop',3.3]],desenha(A,t,e){const T0=1.5,q=t<T0?onde(t,[...pula(0,EX+215,EY-415,70,.38,4),[T0,EX+255,EY-426,0]]):t<2.3?rampa(EX,EY,su((t-T0)/.8)*.5+cl((t-T0)/.8)*.5):onde(t,[[2.3,EX+720,EY-66,0],[2.4,EX+760,1560,40],[2.65,1475,1575,25],[3,1650,1575,120],[3.6,2150,1575,0]]);
 const dx=620,j=t>1.95&&t<3.25?S((t-1.95)/1.3*PI)*330:0;cam(A,t+31,dx,()=>{arvore(A,165,1430,t);escorrega(A,EX,EY);A.personagem('jaja',960,1800,.55,{t,olharX:.8,olharY:-.4,braco:.6,emocao:t>2.6&&!(t>3.8)?'rindo':'feliz'});bola(A,q,72,q.x/60);A.personagem('pipa',1475,1530,.76,{t,vira:t<2.75,boca:e.boca,pulo:j,braco:j?-.9:t<1.95?[-.5+S(t*7)*.12,-.5-S(t*7)*.12]:.6,olharX:.9,olharY:t<2?-.4:1,emocao:t>2.3&&t<3.6?'surpreso':'feliz'})})}},
// 8. todos juntos
{quem:'fuba',fala:'Todos juntos! Um, dois, três!',min:5.4,sons:[['boing',.5],['boing',1],['boing',1.5],['boing',2],['boing',2.5],['vup',3.2],['pop',3.4],['boing',3.8],['boing',4.35]],desenha(A,t,e){parque(A,t+37);const G=3.2,k=su((t-G)/.28),pu=t>G&&t<G+.3?S((t-G)/.3*PI)*60:0;
 const q=onde(t,[...pula(0,540,1600,130,.5,6),[3,540,1600,70],[3.4,540,1600,120],[3.8,330,1640,190],[4.35,120,1640,190],[4.95,-240,1640,0]]),o={t,pulo:pu,pisca:t>G?false:undefined},b=[lp(-.5,2.2,k)],em=t>3.4&&t<4.2?'rindo':t>=4.2?'surpreso':'feliz',oy=t<G?1:.6;
 A.personagem('pipa',lp(190,278,k),1450,.72,{...o,vira:true,braco:[.4,lp(-.3,.1,k)],olharX:t>=4.2?.6:-.8,olharY:oy,emocao:em});A.personagem('jaja',lp(870,802,k),1450,.74,{...o,braco:[lp(-.3,.1,k),.5],olharX:t>=4.2?-1:-.8,olharY:oy,emocao:em});
 A.personagem('fuba',540,1430,.78,{...o,boca:e.boca,braco:lp(-.4,.15,k),olharX:t>=4.2?-1:0,olharY:oy,emocao:em});bola(A,q)}},
// 9. cansaram
{quem:'jaja',fala:'Estou cansado! Vou descansar um pouco.',min:3.5,sons:[['tum',.35],['tum',.5],['tum',.65]],desenha(A,t,e){parque(A,t+43);const q=onde(t,[...pula(0,95,1690,150,.6,9)]);senta(A,t,su(t/.45),{j:{boca:e.boca},b:{olharX:0,olharY:.3}});bola(A,q);}},
// 10. pergunta: será que ela para?
{quem:'narrador',fala:'E agora? Será que a bola vai parar?',pausa:2.9,sons:[['boing',.6],['boing',1.2],['boing',1.8]],desenha(A,t,e){parque(A,t+48);const n=Math.ceil(e.dur/.6)+1,xs=[95,95,200,370,540,720,880,960,820,680,540],P=xs.map((x,i)=>[i*.6,x,1690,170]);P.push([xs.length*.6,540,1690,170],[(xs.length+1)*.6,540,1690,170]);const q=onde(t,P);const f=n=>({olharX:olha(n,q,300),olharY:1});bambole(A,540,1690);senta(A,t,1,{f:f(540),j:f(840),p:{olharX:-olha(215,q,300),olharY:1}});bola(A,q);perg(A,'ELA VAI PARAR?',t,e,118)}},
// 11. parou
{quem:'narrador',fala:'Ela voltou para casa e parou!',min:3.9,sons:[['boing',.5],['boing',.95],['pop',1.33],['pop',1.63],['pop',1.85],['plim',2.5]],desenha(A,t,e){parque(A,t+55);bambole(A,540,1690);const q=onde(t,[[0,540,1690,160],[.5,540,1690,115],[.95,540,1690,75],[1.33,540,1690,42],[1.63,540,1690,20],[1.85,540,1690,8],[2,540,1690,0],[99,540,1690,0]]),o={olharX:0,olharY:1,emocao:t>2&&t<2.9?'surpreso':'feliz'};senta(A,t,1,{f:o,j:{...o,olharX:-.8},p:{...o,olharX:-.8}});bola(A,q,78,lp(.6,0,su(t/2.2)));if(t>2.3)for(let i=0;i<6;i++)A.estrela(540+C(i*1.05+t)*150,1610+S(i*1.05+t)*105,18+5*S(t*5+i),['#fff','#ffd23f'][i%2],t+i)}},
// 12. fim: a bola parou, e agora quem não para é a turma
{quem:'fuba',fala:'Agora quem pula somos nós!',min:4.4,sons:[['boing',.45],['boing',1.05],['boing',1.65],['boing',2.25],['plim',2.8],['boing',3.45],['boing',4.05]],desenha(A,t,e){parque(A,t+59);bambole(A,540,1690);if(t<.4)senta(A,t,1-su(t/.4),{f:{boca:e.boca,olharY:.6}});
 else for(const[q,x,y,s,d]of[['pipa',215,1420,.76,.2],['jaja',840,1420,.76,.4],['fuba',540,1400,.8,0]]){const u=t-.45-d,h=u>0?abs(S(u/.6*PI)):0;A.personagem(q,x,y,s,{t:t+x,vira:q==='pipa',boca:q==='fuba'?e.boca:0,pulo:h*130,braco:lp(.7,-.6,h),emocao:q==='fuba'&&t<2.4?'feliz':'rindo'})}
 bola(A,{x:540,g:1690,alt:0,am:0},78,0);if(t>2.7)A.texto('FIM!',540,430,220*A.quica((t-2.7)/.5),'#ffd23f')}}];
function cam(A,t,dx,fn,z=1){parque(A,t,dx);A.grupo(540,1450,z,0,()=>{A.c.translate(-dx-540,-1450);fn()})}
// a turma sentada na grama; k = 0 em pé .. 1 sentada
function senta(A,t,k,o){for(const[n,q,x,y,s]of[['p','pipa',215,1420,.76],['j','jaja',840,1420,.76],['f','fuba',540,1400,.8]]){const a={t:t+x,braco:.85,vira:n==='p',...(o.b||{}),...(o[n]||{})};if(k<.6)A.personagem(q,x,y,s,{...a,pulo:(1-k)*40});else sentado(A,q,x,y,s,a)}}
module.exports={titulo:'A bola que não para de pular 🔴',
descricao:'Uma bola sai pulando pelo parque e ninguém consegue segurar: nem com abraço, nem com balde. Diga pega quando ela passar e adivinhe para onde ela vai. Brinque de bola sempre longe da rua e com um adulto por perto.\n#desenhoinfantil #brincadeira #turmadofubá',
capa:{texto:'PEGA!',t:17.35},musica:{bpm:122,tom:62,melodia:[0,7,null,4,0,7,null,4,2,9,null,5,2,9,null,null,4,null,7,11,12,null,7,null,5,4,2,-1,0,null,null,null],baixo:[0,0,2,2,4,0,7,0]},cenas};
