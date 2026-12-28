// Barquinho de papel: folha, telhadinho, chapéu e barquinho. As dobras seguem a dobradura de verdade (folha A4: 600 x 848).
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mod=(v,n)=>((v%n)+n)%n,mix=(a,b,p)=>a+(b-a)*p,su=p=>{p=cl(p);return p*p*(3-2*p)};
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),tom=(h,f)=>'rgb('+hx(h).map(v=>Math.round(f>0?v+(255-v)*f:v*(1+f))).join(',')+')';
const AM='#5fbcf7',VM='#ff7085';
// ---- a dobradura. etapa k: 0 folha, 1 ao meio, 2 telhadinho, 3 chapéu, 4 losango, 5 triângulo, 6 losango menor, 7 barquinho (frações = dobra acontecendo)
const MEIO=[0,212,212,150,212,106,150,150],BASE=[424,424,424,300,424,212,300,300];
const interp=(l,k)=>{const i=Math.min(l.length-1,k|0),j=Math.min(l.length-1,i+1);return mix(l[i],l[j],k-i)};
function papel(A,x,y,s,k,K,o={}){const c=A.c,i=Math.min(7,k|0),q=su(k-i),cor=K,cla=tom(K,.38),esc=tom(K,-.13),lin=tom(K,-.32),G=C(PI*q);
 A.grupo(x,y,s,o.rot||0,()=>{c.translate(0,-(o.base?interp(BASE,k):interp(MEIO,k)));const P=(p,f=cor,w=9)=>A.poli(p,f,w/Math.min(1,abs(Array.isArray(s)?s[1]:s))**.35),vinco=p=>A.linha(p,lin,5);
  const guia=p=>{if(!o.guia)return;c.save();c.setLineDash([20,20]);c.lineDashOffset=-(o.t||0)*30;A.linha(p,'#fff',9);c.restore()};
  if(i===0){const w=o.onda||0,z=S((o.t||0)*6)*26*w;P([[-300,0],[300,0],[300+z,424-z*.5],[-300+z,424+z*.5]]);if(G>=0)P([[-300,0],[300,0],[300+z,-424*G-z*.5],[-300+z,-424*G+z*.5]]);else P([[-300,0],[300,0],[300+14*S(PI*q),-424*G],[-300-14*S(PI*q),-424*G]],tom(K,-.16*S(PI*q)));
   if(q===0){A.linha([[-286,0],[286,0]],cor,16);guia([[-285,0],[285,0]])}}
  else if(i===1&&q===0){P([[-300,0],[300,0],[300,424],[-300,424]]);for(const d of[-1,1])guia([[d*12,12],[d*285,285]])}
  else if(i===1){P([[0,0],[300,300],[300,424],[-300,424],[-300,300]]);for(const d of[-1,1]){const vx=150+150*G,vy=150-150*G;P([[0,0],[d*300,300],[d*vx,vy]],G>=0?cor:cla);}}
  else if(i===2){const f=su((k-2)/.42),b=su((k-2.42)/.38),d=su((k-2.82)/.17),yf=300+124*C(PI*f),yb=300+124*C(PI*b);const asa=mix(300,176,d);
   P([[-300,300],[300,300],[b>.5?asa:300,yb],[b>.5?-asa:-300,yb]],b>.5?esc:tom(K,-.2));if(f<.5)P([[-300,300],[300,300],[300,yf],[-300,yf]]);
   P([[0,0],[300,300],[-300,300]],cla);A.linha([[0,14],[0,290]],L,7);if(f<.5&&f===0)A.linha([[-290,300],[290,300]],cor,12);if(f>=.5)P([[-300,300],[300,300],[asa,yf],[-asa,yf]],cor);if(k===2)guia([[-280,300],[280,300]])}
  else if(i===3){const a=[mix(300,212,q),mix(300,212,q)],m=mix(300,424,q),b=[mix(176,124,q),mix(176,124,q)],n=mix(176,249,q);P([[0,0],a,[0,m],[-a[0],a[1]]],cla);P([[-a[0],a[1]],[-b[0],b[1]],[0,n],b,a,[0,m]],cor);if(q>.02)A.linha([[0,8],[0,m-8]],L,7);else A.linha([[0,14],[0,168]],L,7)}
  else if(i===4){const y2=212+212*G;P([[0,0],[212,212],[-212,212]],cla);if(G>=0){P([[-212,212],[212,212],[0,y2]],cor);A.linha([[-124,124],[0,249-124*0]],lin,0.01);A.linha([[0,8],[0,y2-8]],L,7)}else{A.linha([[0,8],[0,200]],L,7);P([[-212,212],[212,212],[0,y2]],cor)}}
  else if(i===5){const a=mix(212,150,q),m=mix(212,300,q);P([[0,0],[a,a],[0,m],[-a,a]],cor);if(q>.02)A.linha([[0,8],[0,m-8]],L,7)}
  else{const e=i===7?1:q,tx=285*e,ty=mix(0,118,e),bx=mix(150,128,e),by=mix(150,300,e),n=mix(0,168,e);
   if(e>.02){P([[0,mix(0,-20,e)],[mix(30,128,e),mix(60,190,e)],[-mix(30,128,e),mix(60,190,e)]],cla);A.linha([[0,mix(4,-6,e)],[0,n]],lin,6)}o.meio&&o.meio();
   P([[-tx,ty],[-bx,by],[0,300],[bx,by],[tx,ty],[0,n]],cor);if(e<.98)A.linha([[0,n+6],[0,292]],L,7);else for(const d of[-1,1])vinco([[d*4,176],[d*bx*.86,286]])}})}
// ---- personagens: braço comprido, chapéu e vovó (mesma Vovó Tita dos episódios de praia)
const OMB={fuba:[130,235,'#c98a55'],jaja:[112,240,'#5fcb62'],pipa:[120,250,'#4d568c']};
const ang=(n,x,y,s,l,tx,ty)=>{const[a,b]=OMB[n];return Math.atan2(ty-(y-b*s),(tx-(x+l*a*s))*l)};
const alcance=(A,n,x,y,s,l,tx,ty)=>{const[a,b,k]=OMB[n],p=[x+l*a*s,y-b*s],w=50*s;A.linha([p,[tx,ty]],L,w+17);A.circulo(tx,ty,w*.62,k,8);A.linha([p,[tx,ty]],k,w)};
const preso=(A,x,y,s,o,fn)=>{const t=o.t||0,r=1+S(t*3)*.012;A.grupo(x,y-(o.pulo||0),[s*(o.vira?-1:1)/r,s*r],(o.giro||0)+(o.andar?S(t*9)*.03:0),fn)};
const jajaChapeu=(A,x,y,s,o,h={})=>{A.personagem('jaja',x,y,s,o);preso(A,x,y,s,o,()=>papel(A,h.x||0,-600-(h.sobe||0),.58,3,AM,{base:1,rot:h.rot||0}))};
function vovo(A,x,y,s,o={}){const c=A.c,t=o.t||0,b=o.braco||[.7,.7],V='#7fcdb8',resp=1+S(t*2.6)*.01;c.save();c.globalAlpha=.18;A.elipse(x,y+6,205*s,30*s,'#000',0);c.restore();
 A.grupo(x,y-(o.pulo||0),[s,s*resp],o.giro||0,()=>{A.elipse(0,-235,198,208,'#a8743f',9);for(let i=0;i<10;i++){const a=i*PI/5+.3;A.elipse(C(a)*172,-235+S(a)*182,20,15,'#c99556',0,a)}
  A.elipse(-78,-22,58,30,V);A.elipse(78,-22,58,30,V);A.elipse(0,-205,146,178,'#f6e3a4');for(const q of[-270,-205,-140])A.linha([[-88,q],[88,q]],'#dcc27a',7);A.linha([[0,-320],[0,-60]],'#dcc27a',7);
  for(const i of[0,1])if(b[i]!=null){const d=i?1:-1;A.grupo(d*135,-275,1,d*b[i],()=>A.elipse(d*62,0,72,29,V))}
  for(const d of[-1,1]){A.circulo(d*132,-485,36,'#fff',8);A.circulo(d*146,-440,28,'#fff',8)}
  A.elipse(0,-445,142,122,V);
  for(const d of[-1,1]){const X=d*56,Y=-458;A.circulo(X,Y,46,'#fff',0);if(o.emocao==='rindo'||t%3.7<.13){c.beginPath();c.arc(X,Y+10,24,PI,2*PI);c.strokeStyle=L;c.lineWidth=10;c.lineCap='round';c.stroke()}else{A.circulo(X+(o.olharX||0)*14,Y+(o.olharY||0)*14,21,L,0);A.circulo(X+(o.olharX||0)*14-7,Y+(o.olharY||0)*14-8,7,'#fff',0)}A.circulo(X,Y,46,null,8);c.beginPath();c.arc(X,Y,46,0,2*PI);c.strokeStyle='#e0559a';c.lineWidth=11;c.stroke();A.elipse(d*106,-398,22,14,'#ff9d9d',0)}
  A.linha([[-10,-462],[10,-462]],'#e0559a',11);A.elipse(-10,-414,6,5,L,0);A.elipse(10,-414,6,5,L,0);
  const q=o.boca||0;if(q>.08||o.emocao==='rindo'){const h=14+Math.max(q,.25)*46;c.beginPath();c.moveTo(-42,-390);c.quadraticCurveTo(0,-380,42,-390);c.quadraticCurveTo(34,-390+h,0,-390+h);c.quadraticCurveTo(-34,-390+h,-42,-390);c.closePath();c.fillStyle='#a3324a';c.fill();c.strokeStyle=L;c.lineWidth=8;c.stroke()}else{c.beginPath();c.arc(0,-408,34,PI*.18,PI*.82);c.strokeStyle=L;c.lineWidth=9;c.lineCap='round';c.stroke()}
  A.elipse(0,-545,222,42,'#ffdf8a');c.beginPath();c.moveTo(-122,-552);c.bezierCurveTo(-118,-690,118,-690,122,-552);c.quadraticCurveTo(0,-528,-122,-552);c.closePath();c.fillStyle='#ffe9a8';c.fill();c.strokeStyle=L;c.lineWidth=9;c.stroke();c.beginPath();c.moveTo(-118,-574);c.quadraticCurveTo(0,-546,118,-574);c.strokeStyle='#ff7aa8';c.lineWidth=26;c.lineCap='butt';c.stroke();})}

// braços para cima, por fora do rosto, segurando algo acima da cabeça (coordenadas do personagem)
const segura=(A,n,x,y,s,o,hx,hy)=>preso(A,x,y,s,o,()=>{const[a,b,k]=OMB[n];for(const d of[-1,1]){const p=[[d*a,-b],[d*246,-b-70],[d*hx,hy]];A.linha(p,L,67);A.circulo(d*hx,hy,31,k,8);A.linha(p,k,49)}});
const joaninha=(A,x,y,s,t)=>A.grupo(x,y,s,S(t*3)*.08,()=>{const c=A.c;for(const d of[-1,1]){A.linha([[d*8,-44],[d*20,-64]],L,6);A.circulo(d*21,-66,5,L,0)}A.circulo(0,-32,22,L,0);c.beginPath();c.arc(0,0,40,PI,2*PI);c.closePath();c.fillStyle='#ff4f5e';c.fill();c.strokeStyle=L;c.lineWidth=7;c.lineJoin='round';c.stroke();A.linha([[0,-36],[0,0]],L,5);for(const d of[-1,1]){A.circulo(d*20,-15,6,L,0);A.circulo(d*8,-40,5,'#fff',0)}});
// ---- varanda com mesa
function varanda(A,t){const c=A.c;c.fillStyle='#c9efe2';c.fillRect(0,0,1080,1920);for(let i=0;i<9;i++){c.fillStyle='#bbe7d8';c.fillRect(i*135,0,62,1500)}c.fillStyle='#dba876';c.fillRect(0,1440,1080,480);A.caixa(-20,1425,1120,30,4,'#fff',9);
 A.caixa(330,560,420,400,26,'#8fdcff',12);c.save();c.beginPath();c.roundRect(336,566,408,388,22);c.clip();A.circulo(640,650,46,'#ffd95a',0);A.elipse(mod(t*12,520)+290,690,60,24,'#fff',0);A.elipse(430,990,200,110,'#8fd97f',0);A.elipse(690,1000,190,120,'#79cf6b',0);c.restore();A.linha([[540,566],[540,954]],'#fff',16);A.linha([[336,760],[744,760]],'#fff',16);A.caixa(300,944,480,34,12,'#fff',9);
 c.beginPath();c.moveTo(-10,140);c.quadraticCurveTo(540,250,1090,140);c.strokeStyle='#fff';c.lineWidth=8;c.stroke();for(let i=0;i<9;i++){const x=60+i*120,u=x/1080,y=140+4*u*(1-u)*55;A.grupo(x,y,1,S(t*2+i)*.08,()=>A.poli([[-38,0],[38,0],[0,70]],['#ff7085','#ffd23f','#6cc5ff','#8fdc6a'][i%4],7))}}
const mesa=A=>{const c=A.c;A.caixa(-40,1130,1160,900,40,'#f0bd84',12);A.caixa(-40,1130,1160,44,22,'#fbd3a2',0);for(let i=0;i<4;i++){const y=1270+i*165;A.linha([[60+i*90,y],[430+i*90,y]],'#e2a96c',8);A.linha([[700-i*60,y+70],[1000-i*40,y+70]],'#e2a96c',8)}};
const LG={jaja:[190,1235,.76],fuba:[540,1215,.76],pipa:[880,1235,.76]};
// turma atrás da mesa; maos = [[lado,x,y],...] mãos do Fubá sobre o papel
function turma(A,t,o={},maos=[]){varanda(A,t);for(const n of['jaja','pipa','fuba']){const[x,y,s]=LG[n],p={t:t+x*.01,olharX:(540-x)/420,olharY:.8,braco:.45,boca:o.quem===n?o.boca:0,...(o.todos||{}),...(o[n]||{})};if(n==='fuba'&&maos.length){p.braco=[1.35,1.35]}if(n==='jaja'&&o.chapeu)jajaChapeu(A,x,y,s,p,o.chapeu);else A.personagem(n,x,y,s,p)}mesa(A)}
const mao=(A,maos)=>{const[x,y,s]=LG.fuba;for(const[l,a,b]of maos)alcance(A,'fuba',x,y,s,l,a,b)};
const sombraP=(A,y,w)=>{A.c.save();A.c.globalAlpha=.14;A.elipse(548,y,w,34,'#000',0);A.c.restore()};
const PX=540,PY=1510,PE=.86;
const texto=(A,s,t,t0,cor='#ffd23f',tam=180,y=440)=>{if(t>t0)A.texto(s,540,y,tam*A.quica((t-t0)/.5),cor)};
// pergunta: a dobradura se balança e a criança adivinha
const pergunta=(k,K,txt,extra={})=>(A,t,e)=>{turma(A,t,{todos:{olharY:.8+S(t*2)*.1},...extra});sombraP(A,PY+BASE[k]*PE-MEIO[k]*PE+10,250);papel(A,PX,PY-abs(S(t*3))*16,PE*1.06,k,K,{rot:S(t*3)*.05});if(!e.falando&&t>1)A.texto(txt,540,440,165*(1+S(t*5)*.03),'#ffd23f')};
// ---- quintal com bacia rasa
function quintal(A,t){A.fundo('campo',t)}
const BX=540,BY=1520;
function bacia(A,t,dentro){const c=A.c;c.save();c.globalAlpha=.18;A.elipse(BX,BY+120,470,60,'#000',0);c.restore();c.beginPath();c.moveTo(BX-470,BY);c.quadraticCurveTo(BX-430,BY+215,BX,BY+225);c.quadraticCurveTo(BX+430,BY+215,BX+470,BY);c.closePath();c.fillStyle='#b48cf5';c.fill();c.strokeStyle=L;c.lineWidth=11;c.lineJoin='round';c.stroke();
 A.elipse(BX,BY,470,142,'#cdb0ff',11);A.elipse(BX,BY+14,420,112,'#7fd8f7',8);c.save();c.beginPath();c.ellipse(BX,BY+14,416,108,0,0,2*PI);c.clip();for(let i=0;i<3;i++){const q=mod(t*.35+i/3,1);c.globalAlpha=(1-q)*.9;c.beginPath();c.ellipse(dentro.x,dentro.y,120+q*300,(120+q*300)*.25,0,0,2*PI);c.strokeStyle='#e4faff';c.lineWidth=8;c.stroke()}c.restore();c.globalAlpha=1;
 papel(A,dentro.x,dentro.y+S(t*3)*5,.62,7,VM,{base:1,rot:S(t*2.6)*.05+(dentro.rot||0),meio:()=>joaninha(A,-190,150,1.25,t)});A.elipse(dentro.x,dentro.y+3,104,15,'#a9e8fb',0);A.linha([[dentro.x-104,dentro.y+4],[dentro.x+104,dentro.y+4]],'#e4faff',7)}
const cenas=[
// 1. gancho: a folha dança sozinha na mesa
{quem:'fuba',fala:'Esta folha vai virar um brinquedo!',min:3.5,pausa:.8,sons:[['vup',.1],['boing',.6],['boing',1.4],['vup',2.1],['plim',2.7]],desenha(A,t,e){turma(A,t,{quem:'fuba',boca:e.boca,todos:{emocao:t<1.2?'surpreso':'feliz'},fuba:{braco:t>1?-.3+S(t*8)*.2:.4}});const g=cl((t-2)/.6),p=t<2?abs(S(t*4))*60:S(g*PI)*90;sombraP(A,PY+345,240-p);papel(A,PX,PY+20-p,[.78*(C(g*2*PI)||.01),.78],0,AM,{t,onda:t<2.6?1:.25,rot:t<2?S(t*4)*.12:0});if(t>2.6)texto(A,'VIRAR O QUÊ?',t,2.6,'#ffd23f',150)}},
// 2. ao meio
{quem:'pipa',fala:'Dobramos a folha no meio.',min:3.1,pausa:.7,sons:[['vup',.9],['pop',2]],desenha(A,t,e){const k=cl((t-.8)/1.25),q=su(k),y=mix(PY,PY,q),on=t>.5&&t<2.3,vy=PY-(424*C(PI*q)+212*q)*PE,m=[[-1,PX-170,vy+34*C(PI*q)],[1,PX+170,vy+34*C(PI*q)]];turma(A,t,{quem:'pipa',boca:e.boca},on?m:[]);sombraP(A,PY+mix(370,190,q),250);papel(A,PX,y,PE,k>=1?1:k,AM,{t,guia:k===0});if(on)mao(A,m)}},
// 3. pontas
{quem:'pipa',fala:'As duas pontas vão para o meio.',min:3.2,pausa:.6,sons:[['vup',.9],['pop',2]],desenha(A,t,e){const k=cl((t-.8)/1.25),q=su(k),G=C(PI*q),on=t>.5&&t<2.3,m=[-1,1].map(d=>[d,PX+d*(150+150*G*.86+(G<0?24:0))*PE,PY+(150-150*G*.86-212)*PE]);turma(A,t,{quem:'pipa',boca:e.boca},on?m:[]);sombraP(A,PY+190,250);papel(A,PX,PY,PE,1+Math.min(k,.9999),AM,{t,guia:k===0});if(on)mao(A,m)}},
// 4. pergunta
{quem:'narrador',fala:'Com o que isso se parece?',pausa:2.6,sons:[['pop',.1]],desenha:pergunta(2,AM,'PARECE O QUÊ?')},
// 5. telhadinho
{quem:'jaja',fala:'Parece o telhado de uma casinha!',min:3.3,pausa:.7,sons:[['plim',.2],['boing',.5],['pop',1.5],['pop',2.2]],desenha(A,t,e){turma(A,t,{quem:'jaja',boca:e.boca,jaja:{braco:[.45,-.1+S(t*7)*.15]},todos:{emocao:'feliz'}});const k=A.quica((t-.35)/.6),y=PY-55;sombraP(A,1795,250);if(k>0)A.grupo(PX,y+60,[1,k],0,()=>{A.caixa(-205,0,410,225,10,'#fff3dd',10);A.caixa(-48,92,96,133,12,'#8a5a3a',9);A.circulo(26,160,7,'#ffd23f',0);for(const d of[-1,1]){A.caixa(d*135-38,100,76,70,10,'#8fdcff',8);if(d>0&&t>1.5)A.c.save(),A.c.beginPath(),A.c.rect(97,60,76,110),A.c.clip(),joaninha(A,135,170-0+(1-A.quica((t-1.5)/.4))*60,.8,t),A.c.restore()}});papel(A,PX,y,PE,2,AM);texto(A,'TELHADINHO!',t,1.3,'#a8f07a',155)}},
// 6. abas
{quem:'pipa',fala:'Dobramos as abas para cima.',min:3.6,pausa:.8,sons:[['vup',.8],['pop',1.55],['vup',1.65],['pop',2.35],['pop',2.75]],desenha(A,t,e){const k=cl((t-.7)/2.2),f=su(k/.42),on=t>.4&&t<1.8,yb=PY+(300+110*C(PI*f)-212)*PE,m=[[-1,PX-190,yb],[1,PX+190,yb]];turma(A,t,{quem:'pipa',boca:e.boca},on?m:[]);sombraP(A,PY+mix(190,140,k),250);papel(A,PX,PY,PE,2+Math.min(k,.9999),AM,{t,guia:k===0});if(on)mao(A,m)}},
// 7. pergunta
{quem:'narrador',fala:'E agora, o que ele virou?',pausa:2.6,sons:[['pop',.1]],desenha:pergunta(3,AM,'VIROU O QUÊ?')},
// 8. chapéu do Jajá
{quem:'jaja',fala:'Virou um chapéu para mim!',min:3.2,pausa:.9,sons:[['vup',.3],['plim',1.1],['boing',2]],desenha(A,t,e){varanda(A,t);const q=su((t-.3)/.7),s=1.45,x=540,y=1690,h=(1-q)*170,o={t,boca:e.boca,olharY:q<1?-1:0,emocao:t>1.9&&!e.falando?'rindo':'feliz',giro:t>1.2?S(t*4)*.05:0,braco:q<1?-.55:[-.35+S(t*7)*.2,-.35-S(t*7)*.2]};jajaChapeu(A,x,y,s,o,{sobe:h});if(q<1)segura(A,'jaja',x,y,s,o,204,-612-h);texto(A,'CHAPÉU!',t,1.15,'#a8f07a',170,400)}},
// 9. não devolve
{quem:'pipa',fala:'Eu ainda vou dobrar mais, Jajá!',min:3.9,pausa:1.4,sons:[['pop',.1],['boing',2.9],['boing',3.4],['boing',3.8]],desenha(A,t,e){varanda(A,t);const n=t>2.8,x=365,y=1640,s=1.12,g=n?S((t-2.8)*11)*.09:0,o={t,vira:true,olharX:n?0:-.7,emocao:n?'feliz':'surpreso',giro:g,braco:n?-.55:.8};A.personagem('pipa',842,1610,.88,{t,boca:e.boca,olharX:-.9,braco:[-.1+S(t*7)*.15,.6]});jajaChapeu(A,x,y,s,o,{});if(n)segura(A,'jaja',x,y,s,o,196,-618);texto(A,'NÃO, NÃO!',t,2.9,'#ffd23f',170)}},
// 10. outra folha
{quem:'fuba',fala:'Tudo bem, eu dobro outra folha!',min:3.8,pausa:.9,sons:[['pop',.2],['vup',.8],['pop',1.4],['vup',1.5],['pop',2.1],['vup',2.2],['pop',3]],desenha(A,t,e){const k=t<.8?0:t<1.4?(t-.8)/.6:t<1.5?1:t<2.1?1+(t-1.5)/.6:t<2.2?2:t<3.1?2+(t-2.2)/.9:3;const v=1-A.quica(t/.5);turma(A,t,{quem:'fuba',boca:e.boca,chapeu:{},jaja:{emocao:'rindo'}});sombraP(A,PY+(interp(BASE,k)-interp(MEIO,k))*PE*.95+8,250);papel(A,PX+v*700,PY,PE*mix(.92,1,cl(k)),k,VM,{t});const i=k|0,f=k-i;if(f>0&&i<3){const G=C(PI*su(f)),m=i===0?[150,-424*G-212*su(f)]:i===1?[150+130*G,-62-130*G]:[190,88+110*C(PI*su((k-2)/.42))];for(const d of[-1,1])mao(A,[[d,PX+d*m[0]*PE,PY+m[1]*PE]])}}},
// 11. abre, dobra, abre
{quem:'pipa',fala:'E agora, o que vai virar?',min:5.4,pausa:2.6,sons:[['vup',.3],['pop',1],['vup',1.15],['pop',1.8],['vup',2],['pop',2.6]],desenha(A,t,e){const k=t<.3?3:t<1?3+(t-.3)/.7:t<1.15?4:t<1.85?4+(t-1.15)/.7:t<2?5:t<2.7?5+(t-2)/.7:6,u=t>3;turma(A,t,{quem:'pipa',boca:e.boca,chapeu:{}});const z=PE*mix(1,1.4,cl((k-3)/3));sombraP(A,PY+(interp(BASE,k)-interp(MEIO,k))*z+8,190);papel(A,PX,PY-(u?abs(S(t*3))*14:0),z,k,VM,{rot:u?S(t*3)*.05:0});if(!e.falando&&t>2.5)A.texto('VAI VIRAR...',540,440,160*(1+S(t*5)*.03),'#ffd23f')}},
// 12. puxa!
{quem:'fuba',fala:'Abrindo as pontas, virou um barquinho!',min:4,pausa:1,sons:[['vup',.8],['pop',1.7],['plim',2.1]],desenha(A,t,e){const k=cl((t-.7)/1.1),q=su(k),z=PE*1.4,on=t>.35&&t<2.3,m=[-1,1].map(d=>[d,PX+d*(28+262*q)*z,PY+(mix(18,122,q)-150)*z]);turma(A,t,{quem:'fuba',boca:e.boca,chapeu:{},todos:{emocao:t>2.1?'rindo':'feliz'},fuba:{emocao:'feliz'}},on?m:[]);if(t>2.1)estrelas(A,t);sombraP(A,PY+150*z+8,190);papel(A,PX,PY-(t>2.3?abs(S(t*5))*22:0),z,6+q,VM,{rot:t>2.3?S(t*5)*.05:0});if(on)mao(A,m);texto(A,'BARQUINHO!',t,2.1,'#a8f07a',160)}},
// 13. navega na bacia rasa, com a vovó
{quem:'narrador',fala:'Com a vovó por perto, vamos soprar!',min:5.75,pausa:2.8,sons:[['plim',.2],['vup',3],['vup',3.9],['vup',4.8]],desenha(A,t,e){quintal(A,t);const u=Math.max(0,t-2.7),q=su(u/2.8),s=u>0;vovo(A,805,1290,.95,{t,olharX:-.4,olharY:.6,braco:[.6,.8]});A.personagem('fuba',490,1300,.74,{t,olharY:.8,olharX:.1,braco:.6,emocao:s&&u>1.5?'rindo':'feliz'});jajaChapeu(A,190,1395,.78,{t:t+1,olharX:.7,olharY:.8,braco:s?-.3:.5});A.personagem('pipa',912,1430,.62,{t:t+2,olharX:-.8,olharY:.6,braco:s?-.3:.5});
 bacia(A,t,{x:mix(335,755,q),y:1545+S(q*PI)*26,rot:s?.05*S(u*5):0});if(s)for(let i=0;i<4;i++){const f=mod(t*1.1+i/4,1),X=40+f*560,Y=1690+i*36;A.c.save();A.c.globalAlpha=S(f*PI);A.c.beginPath();A.c.moveTo(X-120,Y);A.c.quadraticCurveTo(X-60,Y-26,X,Y);A.c.quadraticCurveTo(X+45,Y+22,X+95,Y-6);A.c.strokeStyle='#fff';A.c.lineWidth=12;A.c.lineCap='round';A.c.stroke();A.c.restore()}if(!e.falando&&t>1.5)A.texto('SOPRE!',540,400,185*(1+S(t*8)*.04),'#a5e8ff')}},
// 14. o barco também é um chapéu
{quem:'fuba',fala:'O barco também é um chapéu!',min:4.8,pausa:2,sons:[['vup',.2],['plim',.9],['boing',2.4],['plim',3.4]],desenha(A,t,e){quintal(A,t);const f=t>3.3;if(f)A.confete(t+2,32);const ri=t>2.4,x=505,y=1500,s=1.0,q=su((t-.15)/.6),o={t,boca:e.boca,emocao:ri?'rindo':'feliz',braco:q<1?-.55:[-.45+S(t*7)*.2,-.45-S(t*7)*.2],pulo:f?abs(S(t*6))*24:0,olharY:q<1?-1:0};
 vovo(A,895,1270,.78,{t,emocao:ri?'rindo':'feliz',olharX:-.6,olharY:0,braco:[.7,.7]});A.personagem('fuba',x,y,s,o);preso(A,x,y,s,o,()=>papel(A,0,-566-(1-q)*150,.72,7,VM,{base:1,rot:S(t*2.5)*.03,meio:()=>q>=1&&A.grupo(-168,128,1.15,0,()=>{A.circulo(0,0,40,'#ff9f2e',8);A.elipse(22,-42,24,11,'#58b84b',6,-.5)})}));if(q<1)segura(A,'fuba',x,y,s,o,176,-612-(1-q)*150);
 jajaChapeu(A,185,1630,.86,{t:t+1,olharX:.8,olharY:-.9,emocao:t>1.1&&!ri?'surpreso':f?'rindo':'feliz',braco:ri?-.5:.5,pulo:f?abs(S(t*6+1))*20:0});A.personagem('pipa',855,1650,.78,{t:t+2,olharX:-.8,olharY:-.7,emocao:ri?'rindo':'feliz',braco:ri?-.4:.5,pulo:f?abs(S(t*6+2))*20:0});joaninha(A,540,1700-abs(S(t*4))*20,1.3,t);if(f)texto(A,'FIM!',t,3.3,'#ffd23f',210,400)}}];
const estrelas=(A,t)=>{for(let i=0;i<8;i++){const a=i*PI/4+t*.4;A.estrela(540+C(a)*410,1500+S(a)*215,24+9*S(t*6+i),i%2?'#fff':'#ffe45e',t)}};
module.exports={titulo:'O barquinho de papel do Fubá ⛵',
descricao:'A folha vira telhadinho, vira chapéu e vira barquinho! Adivinhe cada dobra com a turma. Só que o Jajá gostou tanto do chapéu que não quer devolver. Para brincar com o barquinho na bacia, use só um pouquinho de água e fique sempre com um adulto por perto.\n#desenhoinfantil #dobradura #turmadofubá',
capa:{texto:'É CHAPÉU?',t:54.7},musica:{bpm:108,tom:65,melodia:[0,null,4,5,7,null,4,null,9,null,7,5,4,null,null,null,2,null,4,5,7,null,9,null,12,null,9,7,5,null,null,null],baixo:[0,0,5,0,7,7,5,0]},cenas};
