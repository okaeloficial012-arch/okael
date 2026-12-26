// O Caminhão da Melancia: humor físico, quase sem fala. A melancia redonda sempre rola; a boia resolve.
const L='#3b2a3f',PI=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs;
const CH=1500; // chão da estrada (base das rodas)
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
// altura de uma bola que cai/quica: [t0,duração,altura] por salto
const quique=(t,saltos)=>{for(const[a,d,h]of saltos)if(t>=a&&t<a+d)return h*4*((t-a)/d)*(1-(t-a)/d);return 0};
function melancia(A,x,y,r=120,rot=0,am=0){const c=A.c;A.grupo(x,y,[1+am,1-am],0,()=>A.grupo(0,0,r/120,rot,()=>{
 A.circulo(0,0,120,'#58b84b',0);c.save();c.beginPath();c.arc(0,0,118,0,2*PI);c.clip();
 for(const k of[-88,-30,30,88]){c.beginPath();for(let y=-130;y<=130;y+=10){const q=k*Math.sqrt(Math.max(.03,1-(y/134)**2))+sin(y/11)*7;y===-130?c.moveTo(q,y):c.lineTo(q,y)}c.strokeStyle='#2c7a3c';c.lineWidth=24;c.lineJoin='round';c.stroke()}c.restore();
 A.circulo(0,0,120,null,10);A.elipse(-52,-62,15,30,'rgba(255,255,255,.55)',0,.7);
 c.beginPath();c.moveTo(0,-118);c.quadraticCurveTo(4,-150,30,-146);c.quadraticCurveTo(48,-140,38,-126);c.strokeStyle=L;c.lineWidth=19;c.lineCap='round';c.stroke();c.strokeStyle='#8a6a2c';c.lineWidth=8;c.stroke()}))}
const sombra=(A,x,h,r=110)=>{A.c.save();A.c.globalAlpha=.18;A.elipse(x,CH+4,r*(1-cl(h/1400,0,.7)),20,'#000',0);A.c.restore()};
// caminhão de lado, olhando para a direita. Origem: chão, meio dos eixos. Caçamba: topo em y=-150, de x=-320 a 60.
function caminhao(A,x,y,s,o={}){const c=A.c,t=o.t||0,tr=o.treme?sin(t*42)*3:0;
 A.c.save();A.c.globalAlpha=.18;A.grupo(x,y,s,o.rot||0,()=>A.elipse(-10,6,340,26,'#000',0));A.c.restore();
 A.grupo(x,y-(o.pulo||0),s,(o.rot||0)+(o.inc||0),()=>{A.grupo(0,tr,1,0,()=>{
  o.atras&&o.atras();
  A.caixa(-325,-152,400,64,14,'#e9a94f');for(const q of[-225,-125,-25])A.linha([[q,-140],[q,-100]],'#b97b32',7);
  A.caixa(-300,-92,600,34,12,'#6d6a86');
  c.beginPath();c.roundRect(62,-360,226,276,[70,58,26,18]);c.fillStyle='#ff5d73';c.fill();c.strokeStyle=L;c.lineWidth=10;c.stroke();
  A.caixa(225,-190,102,106,30,'#ff5d73',10);A.caixa(92,-326,170,118,36,'#d3f3ff',9);
  A.caixa(296,-100,46,34,12,'#fff',8);A.circulo(306,-146,22,'#ffe27a',8);
  A.caixa(80,-392,120,34,14,'#ffd23f',9);
  const ox=o.olharX||0,oy=o.olharY||0,sr=o.emocao==='surpreso'?1.15:1,ps=t%3.1<.13;
  for(const q of[140,216]){if(o.emocao==='rindo'||ps){c.beginPath();c.arc(q,-256,26,PI,2*PI);c.strokeStyle=L;c.lineWidth=10;c.lineCap='round';c.stroke()}else{A.circulo(q,-266,34*sr,'#fff',7);A.circulo(q+ox*14,-266+oy*14,19,L,0);A.circulo(q+ox*14-6,-273+oy*14,6,'#fff',0)}}
  A.elipse(106,-184,18,12,'#ffa9a9',0);A.elipse(250,-184,18,12,'#ffa9a9',0);
  if(o.emocao==='surpreso')A.elipse(178,-160,17,23,'#a3324a',8);else if(o.emocao==='rindo'){c.beginPath();c.moveTo(142,-182);c.quadraticCurveTo(178,-172,214,-182);c.quadraticCurveTo(208,-126,178,-126);c.quadraticCurveTo(148,-126,142,-182);c.fillStyle='#a3324a';c.fill();c.lineWidth=8;c.stroke()}else{c.beginPath();o.emocao==='triste'?c.arc(178,-138,30,PI*1.18,PI*1.82):c.arc(178,-190,36,PI*.18,PI*.82);c.strokeStyle=L;c.lineWidth=9;c.lineCap='round';c.stroke()}
  o.frente&&o.frente()});
  for(const q of[-205,190])A.grupo(q,-62,1,o.roda||0,()=>{A.circulo(0,0,64,'#4b4660',10);A.circulo(0,0,34,'#ffd23f',8);for(let i=0;i<4;i++){c.rotate(PI/2);A.linha([[0,10],[0,26]],L,7)}});
 })}
const CB=[-135,-270]; // centro da melancia (r=120) sobre a caçamba
// boia: metade de trás e da frente, em volta da melancia
function boiaCorpo(A,x,y,s,parte){const c=A.c;A.grupo(x,y,s,0,()=>{const[a,b]=parte==='tras'?[PI,2*PI]:[0,PI];
 const arco=(de,ate,cor,w)=>{c.beginPath();c.ellipse(0,0,142,34,0,de,ate);c.strokeStyle=cor;c.lineWidth=w;c.lineCap='butt';c.stroke()};
 c.lineCap='round';c.beginPath();c.ellipse(0,0,142,34,0,a,b);c.strokeStyle=L;c.lineWidth=82;c.stroke();c.strokeStyle='#fff';c.lineWidth=64;c.stroke();
 const n=5;for(let i=0;i<n;i+=2)arco(a+PI*i/n,a+PI*(i+1)/n,'#ff5d73',64);})}
function boiaFrente(A,x,y,s,rot=0){A.grupo(x,y,s,rot,()=>{const c=A.c;A.circulo(0,0,100,null,82);for(let i=0;i<8;i++){c.beginPath();c.arc(0,0,100,i*PI/4,(i+1)*PI/4+.01);c.strokeStyle=i%2?'#ff5d73':'#fff';c.lineWidth=64;c.lineCap='butt';c.stroke()}})}
function almofada(A,x,y,s,am=0){A.grupo(x,y,[s*(1+am*.5),s*(1-am)],0,()=>{const c=A.c;c.beginPath();c.moveTo(-150,0);c.quadraticCurveTo(-125,-45,-155,-92);c.quadraticCurveTo(0,-112,155,-92);c.quadraticCurveTo(125,-45,150,0);c.quadraticCurveTo(0,14,-150,0);c.closePath();c.fillStyle='#b9a2ff';c.fill();c.strokeStyle=L;c.lineWidth=10;c.stroke();for(const q of[-70,0,70])A.estrela(q,-46,20,'#fff')})}
function estrada(A,t,rola=0,fundo='fazenda'){const c=A.c;A.fundo(fundo,t);c.fillStyle='#e3b57a';c.fillRect(0,CH-50,1080,230);A.linha([[-20,CH-50],[1100,CH-50]],'#c08d52',10);A.linha([[-20,CH+180],[1100,CH+180]],'#c08d52',10);
 const m=(v,n)=>((v%n)+n)%n;for(let i=0;i<5;i++)A.caixa(m(i*270-rola,1350)-200,CH+78,130,20,10,'#fff3dd',0);for(let i=0;i<5;i++){const x=m(i*300+90-rola,1500)-200;for(const k of[-34,0,34])A.circulo(x+k,CH+262-(k?0:22),36,'#4fb257',0)}}
// correr atrás da melancia só no gramado, nunca na estrada
function gramado(A,t,rola=0){A.fundo('fazenda',t);for(let i=0;i<5;i++){const x=(((i*300+90-rola)%1500)+1500)%1500-200;for(const k of[-34,0,34])A.circulo(x+k,CH+262-(k?0:22),36,'#4fb257',0)}}
const lombada=(A,x)=>{A.c.beginPath();A.c.ellipse(x,CH+4,85,46,0,PI,2*PI);A.c.closePath();A.c.fillStyle='#b98a55';A.c.fill();A.c.strokeStyle=L;A.c.lineWidth=9;A.c.stroke()};
const poeira=(A,x,y,t,n=3)=>{for(let i=0;i<n;i++){const q=(t*1.8+i/n)%1;A.c.save();A.c.globalAlpha=.7*(1-q);A.circulo(x-q*150,y-q*50-i*8,18+q*32,'#fff3dd',0);A.c.restore()}};
const S=1.25;
const cenas=[
// 1. gancho: lombada, melancia voa
{quem:'narrador',min:4.2,sons:[['vup',.1],['tum',1.45],['boing',1.6],['tum',2.35],['tum',2.85],['pop',3.3]],desenha(A,t,e){const v=560,te=2.3,rola=v*(t<te?t:te+.35*A.suave((t-te)/.7));estrada(A,t,rola);lombada(A,585+(1.45-0)*v-rola+190*0);
 const x=585,pu=quique(t,[[1.45,.4,80],[1.95,.22,22]]),f=t-1.55;
 const no=f<0,mx=x+CB[0]*S-A.clamp(f,0,9)*330,ar=f<0?0:f<.8?A.lerp(CH+CB[1]*S,CH-120*1.1,f/.8)-sin(f/.8*PI)*430:CH-132-quique(f,[[.8,.5,120],[1.3,.35,45]]);
 if(!no)sombra(A,mx,CH-ar);
 caminhao(A,x,CH,S,{t,roda:rola/75,pulo:pu,inc:t>1.45&&t<1.85?-.07*sin((t-1.45)/.4*PI):0,treme:t<te,emocao:t>1.6?'surpreso':'feliz',olharX:t>1.6?-1:.6,olharY:t>1.6&&t<2.4?-.6:0,atras:()=>no&&melancia(A,CB[0],CB[1],120,sin(t*9)*.05)});
 if(t<te)poeira(A,x-400,CH-30,t);if(!no)melancia(A,mx,ar,132,-f*2.8)}},
// 2. perseguição, a melancia para no feno
{quem:'fuba',fala:'Olha lá! A melancia rolou!',min:4.2,sons:[['vup',0],['tum',2.5],['pop',3]],desenha(A,t,e){const q=A.clamp(t/2.5),rola=-700*A.suave(q);gramado(A,t,rola);
 const fx=A.lerp(-520,150,A.suave((t-1.2)/1.3));for(const[a,b]of[[0,0],[0,-120]])A.caixa(fx-130,CH-130+b,240,122,18,'#ffd35c');for(const b of[0,-120])for(const k of[-60,20])A.linha([[fx+k,CH-122+b],[fx+k,CH-20+b]],'#d79a2b',9);
 const mx=A.lerp(460,390,A.suave(t/2.5)),h=quique(t,[[0,.5,70],[.5,.5,70],[1,.5,70],[1.5,.5,50],[2.5,.4,45]]);sombra(A,mx,h);melancia(A,mx,CH-122-h,125,rola/125,t>2.5&&t<2.65?-.12:0);
 const an=t<2.5;poeira(A,mx+150,CH-20,-t+9,an?3:0);
 A.personagem('jaja',965,CH+20-70,.62,{t:t+.2,andar:an,braco:-.9,olharX:-1});A.personagem('fuba',A.lerp(715,675,q),CH+30,.8,{t,boca:e.boca,andar:an,braco:an?[-1+sin(t*14)*.2,-1-sin(t*14)*.2]:.4,olharX:-1,emocao:an?'surpreso':'feliz'});A.texto('ROLOU!',540,440,190*A.quica(t/.6),'#ffd23f')}},
// 3. empurra na rampa: escorrega uma vez, sobe na segunda
{quem:'narrador',min:4.8,sons:[['vup',.2],['boing',1.7],['vup',2.4],['tum',3.5],['plim',3.7]],desenha(A,t,e){estrada(A,t);const tx=745,s=.98,rx0=175,rx1=tx-318*s,ry1=CH-152*s;
 ['jaja','pipa'].forEach((n,i)=>A.personagem(n,[215,470][i],CH-330,.56,{t:t+i,emocao:t>3.5?'rindo':'feliz',olharX:.6,olharY:.8,braco:t>3.5?-1:-.4+sin(t*9+i)*.4,pulo:t>3.5?abs(sin(t*7+i))*40:0}));
 const k=t<1.5?A.suave(t/1.5)*.62:t<2.2?.62*(1-A.suave((t-1.5)/.7)):A.suave((t-2.2)/1.3)*1.0;
 const cx=tx+CB[0]*s,cy=CH+CB[1]*s,topo=rx1+20,mx0=rx0+145;let mx,my;const xx=A.lerp(mx0,cx,k),R=118;
 mx=xx;const ram=cl((xx-rx0-60)/(rx1-rx0-60));my=A.lerp(CH-R,cy,ram);
 caminhao(A,tx,CH,s,{t,emocao:t>3.5?'rindo':'feliz',olharX:-1,inc:t>3.5?sin((t-3.5)*22)*.02*Math.exp(-(t-3.5)*4):0,atras:()=>{}});
 A.poli([[rx0,CH+4],[rx1+14,ry1],[rx1+14,ry1+30],[rx0+70,CH+4]],'#c98b5e');
 melancia(A,mx,my,R,(xx-mx0)/R);
 const px=Math.min(xx-190,rx1-105),pr=cl((px-rx0)/(rx1-rx0)),emp=t<3.45;A.personagem('fuba',px,CH+24-pr*70,.72,{t,andar:emp&&(t<1.5||t>2.2),braco:emp?[.2,-.15]:-1,giro:emp?.08:0,olharX:1,emocao:t>1.5&&t<2.2?'surpreso':t>3.5?'rindo':'feliz'})}},
// 4. ladeira
{quem:'narrador',min:3.7,sons:[['vup',.1],['boing',1.9],['vup',2.1],['tum',2.9]],desenha(A,t,e){const c=A.c,an=-.27,k=Math.tan(-an),gy=x=>1560-k*(x-540);A.fundo('fazenda',t);A.poli([[-30,gy(-30)],[1110,gy(1110)],[1110,1960],[-30,1960]],'#5fbf5a',0);A.poli([[-30,gy(-30)],[1110,gy(1110)],[1110,gy(1110)+120],[-30,gy(-30)+120]],'#e3b57a',0);A.linha([[-30,gy(-30)],[1110,gy(1110)]],'#c08d52',12);
 for(let i=0;i<6;i++)A.grupo(60+i*200,gy(60+i*200)+66,1,an,()=>A.caixa(-50,-9,100,18,9,'#fff3dd',0));
 const x=t<2.1?A.lerp(-260,640,A.suave(t/2.1)):A.lerp(640,655,A.suave((t-2.1)/.5)),s=1.1,f=A.clamp((t-1.9)/1.7),caiu=t>1.9;
 const lx=CB[0]-f*f*1500,naCac=lx>-330,ly=naCac?CB[1]:A.lerp(CB[1],-128,cl((-330-lx)/170))-abs(sin(f*13))*35*(1-f);
 caminhao(A,x,gy(x),s,{t,rot:an,roda:x/68,treme:t<2.1,emocao:caiu?'surpreso':'feliz',olharX:caiu?-1:1,olharY:caiu?.4:-.5});
 A.grupo(x,gy(x),s,an,()=>melancia(A,lx,ly,120,(lx-CB[0])/120));if(t<2)poeira(A,x-330,gy(x-330)-10,t)}},
// 5. vai e volta
{quem:'jaja',fala:'Ah, não! Rolou de novo!',min:4.5,sons:[['vup',.1],['tum',1.9],['boing',2],['vup',2.15]],desenha(A,t,e){gramado(A,t);const ida=t<2.05,q=ida?t/2.2:(t-2.05)/2.45,vai=d=>ida?A.lerp(1150,-1250,q)+d:A.lerp(-110,2350,q)-d;
 const mx=vai(0),h=abs(sin(t*6))*90;sombra(A,mx,h);melancia(A,mx,CH-122-h,125,mx/125);
 ['jaja','fuba','pipa'].forEach((n,i)=>{const x=vai(330+i*300);A.personagem(n,x,CH+30-(i===1?55:0),.7,{t:t+i*.3,boca:i?0:e.boca,andar:true,vira:ida,olharX:n==='pipa'?1:1,emocao:i===1?'surpreso':'feliz',braco:[-1+sin(t*13+i)*.25,-1-sin(t*13+i)*.25]})});
 A.texto(ida?'PEGA!':'OPA!',540,440,200,'#a8f07a')}},
// 6. almofada vira pula-pula
{quem:'narrador',min:5.8,sons:[['plim',.1],['boing',.9],['boing',1.7],['boing',2.7],['vup',2.8],['tum',4.5],['pop',4.7]],desenha(A,t,e){estrada(A,t);const tx=670,s=1.02,mx=tx+CB[0]*s,pl=[[-.9,1.8,560],[.9,.8,230],[1.7,1,400]];
 const h=t<2.7?quique(t,pl):0,am=t<2.7?Math.max(0,1-h/60)*.4*(t>.8?1:0):Math.max(0,.4*Math.exp(-(t-2.7)*7)*cos((t-2.7)*22));
 const k=A.clamp((t-2.7)/1.8),voa=t>=2.7&&k<1,fx=205,colo=t>=4.5,wob=colo?sin((t-4.5)*11)*.12*Math.exp(-(t-4.5)*2.2):0;
 A.personagem('pipa',945,CH-330,.5,{t,emocao:colo?'rindo':'feliz',olharX:-.6,olharY:-.6,vira:true});
 caminhao(A,tx,CH,s,{t,emocao:colo?'rindo':t>2.7?'surpreso':'feliz',olharX:-.8,olharY:colo?0:-.9,inc:am*.06,frente:()=>almofada(A,CB[0],-150,1.02,am)});
 if(voa)melancia(A,A.lerp(mx,fx,k),A.lerp(CH-(150+92+100)*s,CH-120,k)-sin(k*PI)*820,A.lerp(120,112,k),k*9);
 A.personagem('fuba',fx+wob*160,CH+40,.88,{t,giro:wob,olharX:colo?0:.5,olharY:colo?.8:-1,emocao:colo?'rindo':t>2.7?'surpreso':'feliz',braco:colo?[.35,.35]:-.95});
 if(colo){melancia(A,fx+wob*110,CH+40-150,112,.4+wob);A.elipse(fx-104+wob*110,CH-100,46,24,'#c98a55',8,.7);A.elipse(fx+104+wob*110,CH-100,46,24,'#c98a55',8,-.7)}
 else if(!voa)melancia(A,mx,CH-(150+92*(1-am)+112)*s-h,120,t*.5,am*.3);
 if(t>.88&&t<2.6)A.texto('BOING!',540,380,180*(.9+.1*cos(t*8)),'#c9b8ff')}},
// 7. pergunta
{quem:'pipa',fala:'O que segura a melancia? A bola ou a boia?',pausa:3.2,sons:[['pop',0],['pop',2.55],['pop',3.15]],desenha(A,t,e){A.fundo('campo',t);const a=A.quica((t-2.5)/.6),b=A.quica((t-3.1)/.6),m=k=>1+sin(t*4+k)*.03;
 A.grupo(275,660,a*m(0),0,()=>{A.circulo(0,0,200,'#fff',12);A.circulo(0,0,120,'#3ec1f3',10);const c=A.c;c.save();c.beginPath();c.arc(0,0,115,0,2*PI);c.clip();for(let i=0;i<6;i+=2){c.beginPath();c.moveTo(0,0);c.arc(0,0,125,i*PI/3+.3,(i+1)*PI/3+.3);c.closePath();c.fillStyle='#ffd23f';c.fill();c.lineWidth=7;c.strokeStyle=L;c.stroke()}c.restore();A.circulo(0,0,120,null,10);A.circulo(0,0,24,'#fff',7)});
 A.grupo(775,660,b*m(2),0,()=>{A.circulo(0,0,200,'#fff',12);boiaFrente(A,0,0,.98,t*.3)});
 A.personagem('pipa',650,CH+60,.95,{t,boca:e.boca,braco:[-.9+sin(t*5)*.15,-.7],olharX:sin(t*1.7),olharY:-.8});melancia(A,250,CH-70,135,sin(t*2)*.18);
 if(!e.falando&&t>1)A.texto('QUAL?',540,350,150,'#ffd23f')}},
// 8. a boia
{quem:'fuba',fala:'É a boia! A boia segura!',min:4.4,sons:[['plim',.1],['pop',.7],['vup',1.3],['tum',2],['boing',2.05],['plim',2.8]],desenha(A,t,e){estrada(A,t);const tx=560,s=1.25,b=A.suave(t/.7),q=A.clamp((t-1.2)/.8),w=t>2?sin((t-2)*13)*.13*Math.exp(-(t-2)*1.6):0;
 ['jaja','fuba','pipa'].forEach((n,i)=>A.personagem(n,[130,645,925][i],CH-330,.6,{t:t+i,boca:i===1?e.boca:0,emocao:t>2.6&&i!==1?'rindo':'feliz',olharY:t>2.6?0:.7,braco:t>2.6?-1.05:-.3,pulo:t>2.6?abs(sin(t*6+i))*45:0}));
 const by=A.lerp(-1000,-190,b);
 caminhao(A,tx,CH,s,{t,emocao:t>2.4?'rindo':'feliz',olharX:-1,olharY:-.5,inc:w*.1,atras:()=>{boiaCorpo(A,CB[0],by,1,'tras');if(t>1.2)melancia(A,CB[0]+w*60,A.lerp(-1100,-285,q*q),120,w)},frente:()=>{boiaCorpo(A,CB[0],by,1,'frente')}});
 A.texto('BOIA!',540,440,200*A.quica((t-2.05)/.6),'#ff9fae')}},
// 9. teste nas lombadas
{quem:'narrador',fala:'Será que ela vai cair?',pausa:3.6,sons:[['vup',.1],['tum',1.5],['boing',1.55],['tum',2.5],['boing',2.55],['tum',3.5],['boing',3.55],['plim',4.3]],desenha(A,t,e){const v=620,rola=v*t;estrada(A,t,rola);let pu=0,w=0,x=560;for(const tb of[1.5,2.5,3.5]){lombada(A,x+30+(tb-t)*v);pu+=quique(t,[[tb,.42,90],[tb+.42,.2,20]]);if(t>tb)w+=sin((t-tb)*15)*.2*Math.exp(-(t-tb)*3.2)}
 const ok=t>4.3;caminhao(A,x,CH,S,{t,roda:rola/75,pulo:pu,inc:pu/90*-.05,treme:!pu,emocao:ok?'rindo':'feliz',olharX:-1,atras:()=>{boiaCorpo(A,CB[0],-190,1,'tras');melancia(A,CB[0]+w*90,-285-pu*.35,120,w)},frente:()=>boiaCorpo(A,CB[0],-190-pu*.12,1,'frente')});poeira(A,x-400,CH-30,t);
 if(ok)A.texto('NÃO CAIU!',540,440,190*A.quica((t-4.3)/.5),'#a8f07a',860)}},
// 10. entrega na praia, todo mundo come
{quem:'jaja',fala:'A melancia chegou na praia!',min:3.1,sons:[['vup',0],['plim',1.1]],desenha(A,t,e){A.fundo('praia',t);const x=A.lerp(-500,560,A.suave(t/1.1)),ch=t>1.1;['fuba','jaja','pipa'].forEach((n,i)=>A.personagem(n,190+i*350,1405,.74,{t:t+i,boca:i===1?e.boca:0,emocao:i===1?'feliz':'rindo',braco:-1,pulo:abs(sin(t*6+i))*50}));
 caminhao(A,x,1710,1.05,{t,roda:x/75,treme:!ch,emocao:ch?'rindo':'feliz',atras:()=>{boiaCorpo(A,CB[0],-190,1,'tras');melancia(A,CB[0],-285,120,sin(t*5)*.05)},frente:()=>boiaCorpo(A,CB[0],-190,1,'frente')});if(ch)A.confete(t);A.texto('CHEGOU!',540,440,190*A.quica(t/.6),'#ffd23f')}},
{quem:'fuba',fala:'Que delícia de melancia!',min:4,sons:[['pop',.6],['pop',1.5],['pop',2.4],['plim',3.3]],desenha(A,t,e){A.fundo('praia',t);const n=t<.6?0:t<1.5?1:t<2.4?2:3;['jaja','pipa','fuba'].forEach((nm,i)=>{const x=[190,890,540][i],y=[CH-60,CH-60,CH+90][i],s=[.8,.8,1.08][i],m=t-[.6,1.5,2.4][Math.max(0,n-1)],mor=n&&m<.25;
  A.personagem(nm,x,y,s,{t:t+i*.4,boca:i===2&&e.falando?e.boca:mor?.7:0,emocao:t>1?'rindo':'feliz',braco:[.25,.25],vira:nm==='pipa'});
  A.grupo(x,y-150*s,s*1.05,sin(t*3+i)*.05,()=>fatia(A,n))});
 for(let i=0;i<n*3;i++){const k=(t*1.3+i*.37)%1;if(t<3.2)A.elipse(540+(i%2?1:-1)*(90+k*120),CH-260-sin(k*PI)*120+k*150,9,13,L,0,k*5)}}},
// 12. fecho: agora é o coco
{quem:'pipa',fala:'Essa não! Agora o coco caiu!',min:4.6,sons:[['vup',0],['boing',1.1],['tum',1.9],['boing',2.3],['plim',2.9]],desenha(A,t,e){A.fundo('praia',t);const x=A.lerp(-300,640,A.suave(t/1.1)),s=1.02,y=1710,q=A.clamp((t-1.1)/.8),r=A.clamp((t-1.9)/.6),fim=t>2.5;
 ['fuba','jaja','pipa'].forEach((n,i)=>A.personagem(n,190+i*350,1405,.74,{t:t+i,boca:i===2?e.boca:0,emocao:t>2.5&&!(i===2&&e.falando)?'rindo':i===2?'feliz':t>1.1?'surpreso':'feliz',olharX:-.4,olharY:.8,braco:fim?-.9:.4,pulo:fim?abs(sin(t*7+i))*35:0}));
 const cx0=x+CB[0]*s,cy0=y-232*s,alvo=[x-450,y-55],cx=q<1?A.lerp(cx0,330,q):A.lerp(330,alvo[0],r),cy=q<1?A.lerp(cy0,y-75,q)-sin(q*PI)*230:A.lerp(y-75,alvo[1]-45,r)-sin(r*PI)*170;
 caminhao(A,x,y,s,{t,roda:x/70,emocao:fim?'rindo':t>1.1?'surpreso':'feliz',olharX:-1,treme:t<1.1});boiaCorpo(A,alvo[0],alvo[1],.8,'tras');coco(A,t<1.1?cx0:cx,t<1.1?cy0:cy,80,-(q*4+r*2.3)+(fim?sin(t*6)*.08:0));boiaCorpo(A,alvo[0],alvo[1],.8,'frente');
 if(fim){A.texto('FIM!',540,440,210*A.quica((t-2.5)/.6),'#ffd23f');A.confete(t,30)}}}];
function coco(A,x,y,r,rot){A.grupo(x,y,r/80,rot,()=>{A.circulo(0,0,80,'#9a6438',10);for(const[a,b,k]of[[-40,30,.5],[45,25,-.6],[-5,52,0],[50,-28,.7],[-55,-15,1]])A.grupo(a,b,1,k,()=>A.linha([[-10,0],[10,0]],'#6d4222',7));for(const[a,b]of[[-20,-40],[18,-42],[0,-14]])A.circulo(a,b,10,L,0)})}
// fatia triangular com casca embaixo; n = mordidas já dadas na ponta
function fatia(A,n){const c=A.c;c.save();for(const[a,b,r]of[[0,-132,66],[-42,-62,56],[46,-52,56]].slice(0,n)){c.beginPath();c.rect(-200,-260,400,460);c.moveTo(a+r,b);c.arc(a,b,r,0,2*PI);c.clip('evenodd')}
 const f=(k,cor)=>{c.beginPath();c.moveTo(0,-140*k);c.lineTo(132*k,50*k);c.quadraticCurveTo(0,112*k,-132*k,50*k);c.closePath();c.fillStyle=cor;c.fill()};f(1,'#3f9e48');c.strokeStyle=L;c.lineWidth=10;c.lineJoin='round';c.stroke();
 c.beginPath();c.moveTo(0,-132);c.lineTo(116,34);c.quadraticCurveTo(0,86,-116,34);c.closePath();c.fillStyle='#e9f7c9';c.fill();c.beginPath();c.moveTo(0,-130);c.lineTo(104,18);c.quadraticCurveTo(0,66,-104,18);c.closePath();c.fillStyle='#ff5566';c.fill();
 for(const[a,b]of[[0,-66],[-34,-18],[34,-18],[0,8],[-64,14],[64,14]])A.elipse(a,b,6,10,L,0);c.restore()}
module.exports={titulo:'O Caminhão da Melancia: ela sempre rola!',
descricao:'O caminhãozinho só quer entregar uma melancia, mas ela é redonda e sempre rola para fora! O que será que segura a melancia? Uma história engraçada, quase sem palavras, da Turma do Fubá.',
capa:{texto:'ROLOU!',t:2},musica:{bpm:126,tom:60,melodia:[0,null,4,null,7,4,0,null,2,null,5,null,9,5,2,null,4,7,4,7,12,null,7,null,5,4,2,-1,0,null,null,null],baixo:[0,0,2,7,0,0,7,0]},cenas};
