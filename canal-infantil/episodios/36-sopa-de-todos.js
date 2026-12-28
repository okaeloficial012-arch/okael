// Sopa de todos: panela de brinquedo no tapete, sem fogo e sem nada de verdade para comer. Começa sem graça e fica colorida quando cada um põe um legume de brinquedo. No fim, o Jajá põe o próprio chapéu como tempero.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mod=(v,n)=>((v%n)+n)%n,lp=(a,b,p)=>a+(b-a)*p,su=p=>{p=cl(p);return p*p*(3-2*p)};
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,p)=>{const x=hx(a),y=hx(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*cl(p)).toString(16).padStart(2,'0')).join('')};
const tx=(A,s,x,y,tam,cor)=>A.texto(s,x,y,tam,cor,870);
// quarto de brincar: bandeirinhas, cabana, estante de brinquedos e tapete
function sala(A,t){const c=A.c,g=c.createLinearGradient(0,0,0,1180);g.addColorStop(0,'#c9efe4');g.addColorStop(1,'#e6f9ef');c.fillStyle=g;c.fillRect(0,0,1080,1920);for(let i=0;i<40;i++)A.circulo((i%5)*230+((i/5|0)%2)*115+20,110+(i/5|0)*150,9,'#b4e3d5',0);
 // bandeirinhas
 const y=x=>150+70*S(x/1080*PI);c.beginPath();for(let x=-10;x<=1090;x+=20)c.lineTo(x,y(x));c.strokeStyle=L;c.lineWidth=7;c.stroke();for(let i=0;i<9;i++){const x=60+i*120,b=S(t*2+i)*5;A.poli([[x-38,y(x-38)],[x+38,y(x+38)],[x+b,y(x)+82]],['#ff7d8b','#ffd23f','#5cb8f0','#7ccf6f','#b48cf0'][i%5],7)}
 // cabana
 A.poli([[745,1180],[930,560],[1115,1180]],'#ffcf70',9);A.poli([[815,1180],[930,790],[1045,1180]],'#8a5fb8',8);A.poli([[745,1180],[930,560],[880,880],[830,1180]],'#ffe2a3',8);A.linha([[930,560],[905,515]],'#b0764a',14);A.linha([[930,560],[955,515]],'#b0764a',14);for(const[a,b]of[[800,1080],[846,960],[1052,1090]])A.estrela(a,b,17,'#ff8fa3');
 // estante
 A.caixa(40,620,300,560,16,'#d99a63',9);for(let i=0;i<3;i++)A.caixa(62,645+i*178,256,155,8,'#b87a48',6);
 A.circulo(125,752,44,'#ff7d8b',7);A.linha([[86,740],[164,764]],'#fff',9);A.caixa(200,722,66,74,6,'#5cb8f0',7);A.caixa(212,664,46,58,6,'#ffd23f',7);
 for(let i=0;i<4;i++)A.caixa(84+i*36,860+(i%2)*14,32,114-(i%2)*14,5,['#7ccf6f','#ffd23f','#ff7d8b','#b48cf0'][i],6);A.poli([[245,974],[275,890],[305,974]],'#ff9f45',6);
 A.circulo(98,1128,24,'#ffd23f',6);A.circulo(282,1128,24,'#7ccf6f',6);
 // chão
 c.fillStyle='#e9b985';c.fillRect(0,1180,1080,760);c.fillStyle='#fff';c.fillRect(0,1172,1080,18);c.strokeStyle='#d6a06c';c.lineWidth=6;for(let k=0;k<5;k++){c.beginPath();c.moveTo(0,1290+k*140);c.lineTo(1080,1290+k*140);c.stroke();for(let i=0;i<3;i++){const x=150+i*400+(k%2)*200;c.beginPath();c.moveTo(x,1290+k*140);c.lineTo(x,1430+k*140);c.stroke()}}
 A.elipse(540,1640,560,185,'#7ab8ee',9);A.elipse(540,1640,480,150,'#a9d5f8',0);A.elipse(540,1640,390,118,'#7ab8ee',0)}
// ---- legumes de brinquedo: têm emenda no meio (daqueles que grudam e desgrudam). origem no centro
const LEG={
cenoura(A){const c=A.c;for(const q of[-.5,0,.5])A.grupo(0,-88,1,q,()=>A.elipse(0,-42,17,50,q?'#5dbb5a':'#74cc6a',7));c.beginPath();c.moveTo(0,130);c.bezierCurveTo(-34,90,-66,-20,-62,-62);c.bezierCurveTo(-56,-104,56,-104,62,-62);c.bezierCurveTo(66,-20,34,90,0,130);c.closePath();c.fillStyle='#ff9233';c.fill();c.strokeStyle=L;c.lineWidth=9;c.lineJoin='round';c.stroke();
 for(const[a,b,d]of[[-54,-46,-20],[52,-28,22],[-38,42,-10],[32,66,8]])A.linha([[a,b],[d,b+7]],'#d96a14',7);A.linha([[-36,-66],[-40,-34]],'#ffc98c',10);emenda(A,-53,53,8,'#fff1dc')},
batata(A){const c=A.c;c.beginPath();c.moveTo(-118,22);c.bezierCurveTo(-128,-40,-70,-66,-24,-62);c.bezierCurveTo(14,-60,30,-90,74,-76);c.bezierCurveTo(128,-58,130,10,108,44);c.bezierCurveTo(84,82,38,68,0,82);c.bezierCurveTo(-52,98,-110,80,-118,22);c.closePath();c.fillStyle='#d9a45b';c.fill();c.strokeStyle=L;c.lineWidth=9;c.lineJoin='round';c.stroke();A.elipse(-46,-42,30,14,'#f0cd92',0,-.5);for(const[a,b]of[[-62,18],[44,-38],[66,24],[-28,52],[30,48]]){A.elipse(a,b,11,7,'#a8742f',0,.3);A.linha([[a-13,b-9],[a+9,b-11]],'#a8742f',4)}c.save();c.translate(2,0);c.rotate(PI/2+.25);emenda(A,-70,76,0,'#fbe9c4');c.restore()},
beterraba(A){const c=A.c;for(const[q,k]of[[-.55,'#5dbb5a'],[.55,'#5dbb5a'],[0,'#74cc6a']])A.grupo(0,-66,1,q,()=>{A.elipse(0,-72,27,54,k,7);A.linha([[0,8],[0,-100]],'#d8316f',9)});c.beginPath();c.moveTo(0,138);c.bezierCurveTo(-10,100,-22,90,-52,74);c.bezierCurveTo(-116,34,-96,-72,0,-72);c.bezierCurveTo(96,-72,116,34,52,74);c.bezierCurveTo(22,90,10,100,0,138);c.closePath();c.fillStyle='#9c3190';c.fill();c.strokeStyle=L;c.lineWidth=9;c.lineJoin='round';c.stroke();A.elipse(-44,-28,14,24,'#d083c6',0,.6);for(const b of[48,66])A.linha([[-30,b],[26,b+3]],'#75206b',6);emenda(A,-87,87,12,'#f3cfe6')}};
const emenda=(A,a,b,y,k)=>A.linha([[a,y],[b,y]],k,7);
const legume=(A,n,x,y,s=1,rot=0)=>A.grupo(x,y,s,rot,()=>LEG[n](A));
const pedrinha=(A,x,y,s,i,rot=0)=>A.grupo(x,y,s,rot,()=>{A.elipse(0,0,52,38,['#b9b4c6','#a5b3c4','#c6b8ae'][i%3],8);A.elipse(-16,-14,15,7,'#e9e6f0',0,-.4)});
// ---- panela. PX,PY = centro da boca; antes(): dentro, atrás da borda da frente
const PX=540,PY=1335,RX=285,RY=78;
function panela(A,t,o={}){const c=A.c,K='#ff7a59',cor=o.cor||'#8fdcf5',g=(o.mexe||0);A.c.save();A.c.globalAlpha=.2;A.elipse(PX,1690,310,46,'#000',0);A.c.restore();
 for(const l of[-1,1]){c.beginPath();c.ellipse(PX+l*300,1450,52,42,0,0,7);c.strokeStyle=L;c.lineWidth=42;c.stroke();c.strokeStyle='#ffd23f';c.lineWidth=24;c.stroke()}
 A.elipse(PX,PY,RX,RY,'#c9502f',10);c.save();c.beginPath();c.ellipse(PX,PY,RX-16,RY-13,0,0,7);c.clip();
 A.elipse(PX,PY+16,RX-10,RY-10,cor,0);c.globalAlpha=.6;for(let k=0;k<3;k++){const q=mod(t*.35+k/3,1);c.beginPath();c.ellipse(PX,PY+16,(RX-20)*(.25+q*.75),(RY-16)*(.25+q*.75),0,g?t*4+k*2:0,(g?4.6:6.3)+(g?t*4+k*2:0));c.strokeStyle='#fff';c.lineWidth=5*(1-q)+1;c.stroke()}c.restore();
 (o.dentro||[]).forEach(([n,a,d,i])=>{const w=a+(g?g:0),x=PX+C(w)*d*(RX-75),y=PY+12+S(w)*d*(RY-34)+S(t*2.6+a*3)*4;if(n==='pedra')pedrinha(A,x,y,.62,i);else legume(A,n,x,y-8,n==='batata'?.52:.54,(n==='batata'?.1:1.15)+S(t*2+a)*.1+(i||0))});
 o.meio&&o.meio();
 const corpo=()=>{c.beginPath();c.moveTo(PX-RX,PY);c.ellipse(PX,PY,RX,RY,0,PI,0,true);c.bezierCurveTo(PX+RX+4,PY+210,PX+RX-20,PY+350,PX+RX-90,PY+352);c.lineTo(PX-RX+90,PY+352);c.bezierCurveTo(PX-RX+20,PY+350,PX-RX-4,PY+210,PX-RX,PY);c.closePath()};corpo();c.fillStyle=K;c.fill();c.save();corpo();c.clip();for(let i=0;i<9;i++)A.circulo(PX-250+(i%5)*125+((i/5|0)*62),PY+165+(i/5|0)*95-abs((i%5)-2+(i/5|0)*.5)*14,22,'#ffb199',0);A.elipse(PX-215,PY+180,16,90,'#ffa58a',0,-.05);c.restore();corpo();c.strokeStyle=L;c.lineWidth=10;c.lineJoin='round';c.stroke();
 for(const[w,k]of[[34,L],[17,'#ffd23f']]){c.beginPath();c.ellipse(PX,PY,RX+2,RY+2,0,PI*.99,PI*.01,true);c.strokeStyle=k;c.lineWidth=w;c.lineCap='round';c.stroke()}}
// chapéu de cozinheiro do Jajá. origem na base
const chapeu=(A,x,y,s,rot=0,k='#ffffff')=>A.grupo(x,y,s,rot,()=>{const d=mix(k,'#b7a9c9',.35);for(const[a,b,r]of[[-62,-108,52],[62,-108,52],[0,-138,64]])A.circulo(a,b,r+5,L,0);for(const[a,b,r]of[[-62,-108,52],[62,-108,52],[0,-138,64]])A.circulo(a,b,r-4,k,0);A.caixa(-72,-86,144,86,12,k,9);A.caixa(-50,-120,100,60,20,k,0);for(const q of[-30,0,30])A.linha([[q,-62],[q,-28]],d,6)});
const colher=(A,x,y,s,rot)=>A.grupo(x,y,s,rot,()=>{A.caixa(-11,-250,22,250,10,'#e0a869',8);A.elipse(0,20,38,50,'#e0a869',8);A.elipse(0,22,22,32,'#bf8347',0)});
// ---- turma em volta da panela
const POS={jaja:[170,1530,.74],fuba:[526,1415,.76],pipa:[915,1530,.74]};
const OMB={fuba:[130,235,'#c98a55'],jaja:[112,240,'#5fcb62'],pipa:[120,250,'#4d568c']};
const boneco=(A,n,t,o={})=>{const[x0,y,s]=o.pos||POS[n],x=x0+(o.dx||0),v=n==='pipa';A.personagem(n,x,y,s,{t:t+x0/300,...o,...(v?{vira:true,olharX:-(o.olharX||0)}:{})});if(n==='jaja'&&!o.semChapeu){const g=(o.giro||0),pu=o.pulo||0;chapeu(A,x+S(g)*606*s,y-pu-C(g)*606*s,.95*s,g)}};
const mao=(A,n,l,tx,ty,o={})=>{const[x0,y,s]=o.pos||POS[n],x=x0+(o.dx||0),[a,b,k]=OMB[n],p=[x+l*a*s,y-b*s],w=48*s,g=Math.atan2(ty-p[1],tx-p[0]);A.linha([p,[tx,ty]],L,w+16);A.circulo(tx,ty,w*.6,k,8);A.linha([p,[tx-C(g)*w*.2,ty-S(g)*w*.2]],k,w)};
const pinga=(A,q,k,n=8)=>{if(q>0&&q<1)for(let i=0;i<n;i++){const a=(i-(n-1)/2)/n*2.4,x=PX+S(a)*(60+q*230),y=PY-20-S(q*PI)*(60+(i%3)*22)+q*40;A.circulo(x,y,13*(1-q*.5),k,6)}};
const arco=(a,b,q,h)=>[lp(a[0],b[0],q),lp(a[1],b[1],q)-S(q*PI)*h];
const CORES=['#8fdcf5','#ffc36b','#ffd98a','#ff9cc4'];
const COM=[['cenoura',2.5,.85,0],['batata',.3,.8,0],['beterraba',4.6,.75,.4]];
// cena de resposta: quem joga, o legume voa, cai e a sopa muda de cor. n = quantos legumes já estão dentro
function joga(A,t,e,q,leg,n,txt,cor){sala(A,t);const T0=1.05,T1=1.75,k=cl((t-T0)/(T1-T0)),l=q==='pipa'?-1:1,P=POS[q],gx=q==='jaja'?349:712,DX=(q==='jaja'?35:-45)*su(t/.4),ini=[gx,930],o=i=>({dx:i==='fuba'?DX:0,olharX:q===i?(i==='pipa'?-.8:.8):(P[0]-POS[i][0])/500,olharY:t>T0?.7:.1,emocao:t>T1+.1&&!(q===i&&e.falando)?'rindo':'feliz',boca:q===i?e.boca:0,pulo:t>T1?abs(S((t-T1)*7))*22:0,braco:t>T1?-.5:.6});
 const c0=CORES[n],c1=CORES[n+1],pr=su((t-T1)/.7);const D=COM.slice(0,n),h=t<T0?[ini[0],ini[1]+S(t*7)*10]:[lp(gx,gx+(gx<540?12:-20),k*k*k),lp(930,PY+30,k*k)-S(cl(k*2)*PI)*60];
 const mo=()=>t<T0&&mao(A,q,l,h[0],h[1]+(leg==='batata'?72:100),{dx:q==='fuba'?DX:0});if(q==='pipa')mo();for(const i of['jaja','pipa','fuba'])boneco(A,i,t,o(i));if(q!=='pipa')mo(); // o braço da Pipa passa atrás do bico

 panela(A,t,{cor:mix(c0,c1,pr),dentro:t>T1?[...D,COM[n]]:D,meio:()=>{if(k<1){legume(A,leg,h[0],h[1],lp(.8,.5,k),k*.3*l)}}});if(k<1&&h[1]<PY-90)legume(A,leg,h[0],h[1],lp(.8,.5,k),k*.3*l);
 pinga(A,(t-T1)/.7,c0);if(t>.35)tx(A,txt,540,440,165*A.quica((t-.35)/.5),cor)}
// cena de pergunta: de perto, o personagem mostra o legume
function mostra(A,t,e,q,leg,txt){A.grupo(q==='pipa'?-316:0,-300,1.3,0,()=>sala(A,t));
 const m=q==='pipa'?-1:1,pos=q==='pipa'?[795,1660,1.1]:[540-m*225,1660,1.22],X=540+m*215,Y=1080+S(t*2.4)*14,o={pos,olharX:e.falando?.7*m:S(t*1.5)*.5,olharY:.1,braco:.6,emocao:'feliz'};A.c.save();A.c.globalAlpha=.55;A.circulo(X,Y,235,'#fff7d6',0);A.c.restore();for(let i=0;i<7;i++){const a=i*PI*2/7+t*.35;A.estrela(X+C(a)*232,Y+S(a)*232,20,'#ffd23f',t)}
 boneco(A,q,t,o);legume(A,leg,X,Y,1.45*A.quica((t+.12)/.5),S(t*2)*.09);mao(A,q,m,X-m*30,Y+(leg==='batata'?150:185),{pos});if(!e.falando&&t>1)tx(A,txt,540,440,165*(1+S(t*5)*.03),'#ffd23f')}
const HX=362,PED=[['pedra',2.6,.7,0],['pedra',.2,.75,1],['pedra',1.3,.55,2]];
const cenas=[
// 1. gancho: as pedrinhas pulam para dentro da panela de brinquedo
{quem:'fuba',fala:'Vamos fazer uma sopa de faz de conta!',min:4,sons:[['pop',.4],['pop',.95],['pop',1.5],['boing',1.9]],desenha(A,t,e){sala(A,t);const TT=[.4,.95,1.5];for(const i of['jaja','pipa','fuba'])boneco(A,i,t,{boca:i==='fuba'?e.boca:0,olharX:i==='jaja'?.7:i==='pipa'?-.7:0,olharY:t<1.8?.8:.2,emocao:t>1.8&&i!=='fuba'?'rindo':'feliz',braco:i==='fuba'?[-.3+S(t*6)*.2,-.3-S(t*6)*.2]:t>1.8?-.5:.6,pulo:t>1.8?abs(S(t*6))*20:0});
 const voa=TT.map((T,i)=>{const k=cl((t-T+.6)/.6),a=[[400,1730],[545,1750],[680,1730]][i];return[k,...arco(a,[PX+(i-1)*110,PY+25],k,240)]}),D=PED.filter((_,i)=>t>=TT[i]);
 panela(A,t,{dentro:D,meio:()=>voa.forEach(([k,x,y],i)=>{if(k<1&&k>.6)pedrinha(A,x,y,.62,i,k*6)})});voa.forEach(([k,x,y],i)=>{if(k<1&&(k<=.6||y<PY-60))pedrinha(A,x,y,.8,i,k*6)});TT.forEach((T,i)=>pinga(A,(t-T)/.5,CORES[0],5));if(t>2)tx(A,'FAZ DE CONTA!',540,440,140*A.quica((t-2)/.5),'#ffd23f')}},
// 2. sem graça
{quem:'pipa',fala:'Só tem água e pedrinhas! Que sem graça!',min:4,sons:[['pop',.1],['boing',2.4]],desenha(A,t,e){A.c.save();const z=1.22;A.c.translate(540,1290);A.c.scale(z,z);A.c.translate(-540,-1250);sala(A,t);const f=t>2.3;for(const i of['jaja','pipa','fuba'])boneco(A,i,t,{boca:i==='pipa'?e.boca:0,olharX:i==='jaja'?.8:i==='pipa'?-.8:0,olharY:1,emocao:f&&i!=='pipa'?'triste':'feliz',braco:.8,pos:i==='pipa'?[868,1530,.7]:i==='jaja'?[212,1530,.7]:undefined});panela(A,t,{dentro:PED});A.c.restore();if(f)tx(A,'SEM GRAÇA!',540,440,160*A.quica((t-2.3)/.5),'#c9d6ea')}},
// 3. pedrinha não se come
{quem:'fuba',fala:'E pedrinha não se come! Vou tirar daqui!',min:4.3,sons:[['pop',.2],['boing',2.1],['boing',2.6],['boing',3.1]],desenha(A,t,e){sala(A,t);const TT=[2.1,2.6,3.1],nao=t<2?S(t*9):0;for(const i of['jaja','pipa','fuba'])boneco(A,i,t,{boca:i==='fuba'?e.boca:0,olharX:i==='fuba'?(t<2?nao*.6:.7):i==='jaja'?.7:t<2?-.7:0,olharY:t>2?.8:.1,giro:i==='fuba'?nao*.05:0,braco:i==='fuba'?(t<2?[.6,-.9+S(t*12)*.25]:[.6,.2]):.6});
 panela(A,t,{dentro:PED.filter((_,i)=>t<TT[i])});cesto(A,900,1740,()=>TT.forEach((T,i)=>{const k=cl((t-T)/.6);if(k>=1)pedrinha(A,900+(i-1)*62,1668-(i===1?16:0),.72,i)}));TT.forEach((T,i)=>{const k=cl((t-T)/.6);if(k>0&&k<1){const[x,y]=arco([PX+60,PY],[900+(i-1)*62,1655],k,150);pedrinha(A,x,y,.72,i,k*5)}});if(t>.6)tx(A,'NÃO SE COME!',540,440,150*A.quica((t-.6)/.5),'#ff9d9d')}},
{quem:'narrador',fala:'Qual é este legume laranja?',pausa:2.7,sons:[['plim',.1]],desenha(A,t,e){mostra(A,t,e,'jaja','cenoura','QUAL É?')}},
{quem:'jaja',fala:'É a cenoura! Ela é de brinquedo!',min:3.5,sons:[['plim',.35],['vup',1.05],['tum',1.75],['pop',1.8]],desenha(A,t,e){joga(A,t,e,'jaja','cenoura',0,'CENOURA!','#ffb45c')}},
{quem:'narrador',fala:'Parece uma pedrinha, mas o que é?',pausa:2.7,sons:[['plim',.1]],desenha(A,t,e){mostra(A,t,e,'pipa','batata','O QUE É?')}},
{quem:'pipa',fala:'É uma batata! Ela vai para a panela!',min:3.4,sons:[['plim',.35],['vup',1.05],['tum',1.75],['pop',1.8]],desenha(A,t,e){joga(A,t,e,'pipa','batata',1,'BATATA!','#f3cf8f')}},
{quem:'narrador',fala:'E como se chama este legume roxo?',pausa:2.7,sons:[['plim',.1]],desenha(A,t,e){mostra(A,t,e,'fuba','beterraba','COMO SE CHAMA?')}},
{quem:'fuba',fala:'Beterraba! Olhe, a sopa ficou rosa!',min:3.7,sons:[['plim',.35],['vup',1.05],['tum',1.75],['pop',1.8],['plim',2.3]],desenha(A,t,e){joga(A,t,e,'fuba','beterraba',2,'BETERRABA!','#ff9cc4')}},
// 10. mexer
{quem:'narrador',fala:'Agora mexa a sopa com a gente!',pausa:2.5,sons:[['vup',.2],['tum',2.2],['tum',2.9],['tum',3.6],['tum',4.3]],desenha(A,t,e){sala(A,t);const w=t*4.2;for(const i of['jaja','pipa','fuba'])boneco(A,i,t,{olharX:C(w)*.6,olharY:.7,emocao:i==='fuba'?'feliz':'rindo',giro:S(w)*.05,braco:.5});
 const P=[-150,0,150].map((d,i)=>[PX+d+C(w+i)*48,PY+22+S(w+i)*22]),R=[-.35,.05,.35],H=P.map(([x,y],i)=>[x+S(R[i])*92,y-C(R[i])*92]);panela(A,t,{cor:CORES[3],dentro:COM,mexe:w,meio:()=>P.forEach(([x,y],i)=>colher(A,x,y,.62,R[i]))});['jaja','fuba','pipa'].forEach((n,i)=>mao(A,n,n==='pipa'?-1:1,H[i][0],H[i][1]));
 tx(A,'MEXA, MEXA!',540,440,160*(1+S(t*8)*.03),'#a8f07a')}},
// 11. moral
{quem:'pipa',fala:'Ficou linda porque todos ajudaram!',min:3.7,sons:[['plim',.2],['plim',1.9]],desenha(A,t,e){sala(A,t);if(t>1.7)A.confete(t,30);for(const i of['jaja','pipa','fuba'])boneco(A,i,t,{boca:i==='pipa'?e.boca:0,olharX:0,olharY:.1,emocao:i==='pipa'&&e.falando?'feliz':'rindo',braco:-.6+S(t*7)*.15,pulo:t>1.7?abs(S(t*6))*26:0});panela(A,t,{cor:CORES[3],dentro:COM});if(t>1.7)tx(A,'TODOS JUNTOS!',540,440,140*A.quica((t-1.7)/.5),'#ffd23f')}},
// 12. o tempero do Jajá
{quem:'jaja',fala:'Falta só o meu tempero secreto!',min:4.3,sons:[['pop',.1],['vup',2.4],['tum',3.05],['boing',3.15]],desenha(A,t,e){sala(A,t);const T0=2.4,T1=3.05,pg=su((t-1.4)/.4),k=cl((t-T0)/(T1-T0)),a=[170,1530-606*.74],m=[349,1010],h=t<T0?[lp(a[0],m[0],pg),lp(a[1],m[1],pg)-S(pg*PI)*40]:[lp(m[0],HX,k*k*k),lp(m[1],PY+40,k*k)-S(cl(k*2)*PI)*60];
 for(const i of['jaja','pipa','fuba'])boneco(A,i,t,{semChapeu:true,dx:i==='fuba'?45*su(t/.5):0,boca:i==='jaja'?e.boca:0,olharX:i==='jaja'?.8:t>1.5?-.7:-.5,olharY:t>T0?.8:.1,emocao:t>T1&&i!=='jaja'?'surpreso':i==='jaja'&&t>T1?'rindo':'feliz',braco:t>T1&&i!=='jaja'?-.7:.6});
 if(t>.9&&t<T0)mao(A,'jaja',1,lp(330,h[0]+4,su((t-1.4)/.4)),lp(1330,h[1]+6,su((t-.9)/.5)));if(k<1&&h[1]<PY-60)chapeu(A,h[0],h[1],lp(.7,.62,k),k*.4);
 panela(A,t,{cor:CORES[3],dentro:COM,meio:()=>{if(k<1)chapeu(A,h[0],h[1],.62,k*.4);else chapeu(A,HX,PY+46-abs(S((t-T1)*5))*18*cl(1-(t-T1)),.7,S(t*3)*.1)}});pinga(A,(t-T1)/.7,CORES[3],10);if(t>T1+.1)tx(A,'PLOFT!',540,440,180*A.quica((t-T1-.1)/.5),'#ff9cc4')}},
// 13. fim
{quem:'fuba',fala:'Jajá, chapéu não é tempero!',min:4.6,sons:[['pop',.1],['vup',1.7],['boing',2.5],['plim',2.8]],desenha(A,t,e){sala(A,t);const f=t>2.5,q=cl((t-1.7)/.8);if(f)A.confete(t,36);const pj=f?abs(S(t*6))*24:0,gj=f?S(t*6)*.05:0;for(const i of['jaja','pipa','fuba'])boneco(A,i,t,{semChapeu:true,dx:i==='fuba'?45:0,boca:i==='fuba'?e.boca:0,olharX:i==='fuba'?-.7:i==='jaja'?.5:-.7,olharY:i==='jaja'&&!f?.6:.1,emocao:f?'rindo':i==='jaja'?'surpreso':'feliz',braco:f?-.6:i==='fuba'?[.2,.7]:.6,pulo:pj,giro:i==='jaja'?gj:0});
 const fim=[170+S(gj)*448,1530-C(gj)*448-pj],q1=su(q/.5),q2=su((q-.5)/.5),v=q<.5?[lp(HX,349,q1),lp(PY+40,950,q1)]:[lp(349,fim[0],q2),lp(950,fim[1],q2)-S(q2*PI)*50],K='#ff9cc4';panela(A,t,{cor:CORES[3],dentro:COM,meio:()=>{if(v[1]>PY-70)chapeu(A,v[0],v[1]+S(t*3)*5,.7,S(t*3)*.1,mix('#ffffff',K,t/1.6))}});if(v[1]<=PY-70)chapeu(A,v[0],v[1],.7,q<1?-S(q*PI)*.4:gj,K);if(q>=1)for(const d of[-1,1]){const g=mod(t*.9+d*.2,1);A.c.save();A.c.globalAlpha=1-g;A.circulo(170+d*150,1080+g*170,9,K,5);A.c.restore()}
 if(t>2.75)tx(A,'FIM!',540,440,210*A.quica((t-2.75)/.6),'#ffd23f')}}];
function cesto(A,x,y,f){A.elipse(x,y-88,140,34,'#b0763f',9);f();const c=A.c;c.beginPath();c.moveTo(x-140,y-88);c.ellipse(x,y-88,140,34,0,PI,0,true);c.lineTo(x+108,y+8);c.quadraticCurveTo(x,y+34,x-108,y+8);c.closePath();c.fillStyle='#dca364';c.fill();c.strokeStyle=L;c.lineWidth=9;c.lineJoin='round';c.stroke();for(const q of[-70,0,70])A.linha([[x+q,y-46],[x+q*.85,y+10]],'#b0763f',7);A.linha([[x-122,y-26],[x,y-8],[x+122,y-26]],'#b0763f',7)}
module.exports={titulo:'A sopa de todos 🥕',
descricao:'A sopa de faz de conta começou só com água e pedrinhas de brinquedo. Diga o nome de cada legume e veja a panela ficar colorida, porque todos ajudaram! É tudo brincadeira: pedrinha e brinquedo não se comem, e na cozinha de verdade só com um adulto junto.\n#desenhoinfantil #legumes #turmadofubá',
capa:{texto:'QUE SOPA!',t:49.6},musica:{bpm:112,tom:60,melodia:[0,4,7,null,9,null,7,null,5,9,12,null,7,null,null,null,5,null,9,5,4,null,7,4,2,4,5,2,0,null,null,null],baixo:[0,0,5,0,5,0,7,0]},cenas};
