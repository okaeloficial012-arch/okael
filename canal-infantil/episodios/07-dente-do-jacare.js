// Jajá e a escova gigante
const S=Math.sin,PI=Math.PI,L='#3b2a3f';
const JX=390,JY=1900,JS=1.9;
// origem nos pés do personagem, acompanhando a respiração do motor
const junto=(A,x,y,s,t,fn)=>{const r=1+S(t*3)*.012;A.grupo(x,y,[s/r,s*r],0,fn)};
function banheiro(A,t){const c=A.c;
  c.fillStyle='#bfeaf0';c.fillRect(0,0,1080,1920);
  c.strokeStyle='#a3dbe4';c.lineWidth=6;for(let y=60;y<1500;y+=160){c.beginPath();c.moveTo(0,y);c.lineTo(1080,y);c.stroke();for(let x=(y/160|0)%2*90;x<1100;x+=180){c.beginPath();c.moveTo(x,y);c.lineTo(x,y+160);c.stroke()}}
  c.fillStyle='#f3c9a2';c.fillRect(0,1500,1080,420);A.linha([[0,1500],[1080,1500]],L,8);
  for(let i=0;i<7;i++){const y=1450-((t*(60+i*9)+i*230)%1350);A.circulo(60+(i*173)%980+S(t+i)*25,y,16+i%3*10,'rgba(255,255,255,.55)',4)}}
function banheira(A){A.elipse(120,1850,36,46,'#ffb84d');A.elipse(660,1850,36,46,'#ffb84d');
  const c=A.c;c.beginPath();c.moveTo(20,1530);c.lineTo(760,1530);c.quadraticCurveTo(740,1850,610,1850);c.lineTo(170,1850);c.quadraticCurveTo(40,1850,20,1530);c.closePath();c.fillStyle='#ff8fb0';c.fill();c.strokeStyle=L;c.lineWidth=10;c.stroke();
  A.caixa(-10,1490,800,64,32,'#ffb3ca',10);
  [[120,1700],[270,1770],[400,1680],[540,1770],[640,1660]].forEach(p=>A.circulo(p[0],p[1],20,'#ffc6d8',0))}
// dente: sujeira 0..1
function dente(A,x,y,w,h,baixo,s){const c=A.c,d=baixo?-1:1;c.beginPath();c.moveTo(x-w/2,y);c.lineTo(x+w/2,y);c.quadraticCurveTo(x+w*.42,y+d*h*.8,x,y+d*h);c.quadraticCurveTo(x-w*.42,y+d*h*.8,x-w/2,y);c.closePath();c.fillStyle='#fff';c.fill();
  if(s>0){c.save();c.globalAlpha*=s;c.fillStyle='#f0d36b';c.fill();A.circulo(x-w*.15,y+d*h*.35,5,'#7fa83a',0);A.circulo(x+w*.17,y+d*h*.55,4,'#a8693a',0);c.restore()}
  c.strokeStyle=L;c.lineWidth=5;c.stroke()}
// Bocão. a: abertura 0..1. sujo:{cima,baixo,tras,frente}
function bocao(A,t,a,sujo,brilho){const h=76+a*82,top=-405,bot=top+h,c=A.c;
  A.caixa(-168,top-6,336,h+38,62,'#7bdc75',8);
  A.caixa(-150,top,300,h,Math.min(44,h/2),'#8f2743',7);
  c.save();c.beginPath();c.roundRect(-147,top+3,294,h-6,Math.min(42,h/2));c.clip();
  if(a>.25){A.elipse(0,bot-8,78,50*a,'#ff7f93',5);
    for(const l of[-1,1])for(let k=0;k<2;k++){const x=l*(106-k*30),y=top+h*.5-7+(k?-3:0);A.caixa(x-14,y-15,28,30,9,'#fff',5);if(sujo.tras>0){c.save();c.globalAlpha*=sujo.tras;A.caixa(x-14,y-15,28,30,9,'#f0d36b',5);A.circulo(x,y,5,'#7fa83a',0);c.restore()}}}
  for(let i=0;i<8;i++){const x=-126+i*36,m=i===3||i===4;dente(A,x,top+1,34,40,0,m?sujo.frente:sujo.cima)}
  for(let i=0;i<8;i++){const x=-126+i*36,m=i===3||i===4;dente(A,x,bot-1,34,37,1,m?sujo.frente:sujo.baixo)}
  c.restore();A.caixa(-150,top,300,h,Math.min(44,h/2),null,7);
  if(brilho)[[-90,top+20],[20,bot-18],[104,top+22]].forEach((p,i)=>brilhinho(A,p[0],p[1],24*Math.max(0,S(t*4+i*2)),t))}
function brilhinho(A,x,y,r){if(r<2)return;const p=[];for(let i=0;i<8;i++){const a=i*PI/4-PI/2,q=i%2?r*.3:r;p.push([x+Math.cos(a)*q,y+S(a)*q])}A.poli(p,'#fff36b',3)}
// cabeça da escova na origem, cerdas para cima (d=-1) ou para baixo (d=1)
function cabecaEscova(A,x,y,s,d,cor,pasta){A.grupo(x,y,[s,s*-d],0,()=>{for(let i=0;i<7;i++)A.caixa(-96+i*28,-62,26,74,8,i%2?'#fff':'#8fe3ff',5);A.caixa(-116,0,232,42,20,cor,8);
  if(pasta){A.circulo(-60,-72,26,'#fff',6);A.circulo(-15,-80,30,'#9df0c8',6);A.circulo(35,-76,27,'#fff',6);A.circulo(72,-70,20,'#9df0c8',6)}})}
function cabo(A,x0,y0,x1,y1,w,cor){const c=A.c;for(const[q,k]of[[w+18,L],[w,cor]]){c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(x0+(x1-x0)*.6,y0,x1,y1);c.strokeStyle=k;c.lineWidth=q;c.lineCap='round';c.stroke()}
  c.beginPath();c.moveTo(x0+(x1-x0)*.5,y0+(y1-y0)*.22);c.quadraticCurveTo(x0+(x1-x0)*.75,y0+(y1-y0)*.42,x1,y1);c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=w*.25;c.stroke()}
// escova reta inteira, cerdas para cima, cabeça à esquerda
const escovaReta=(A,x,y,s,rot,cor,pasta)=>A.grupo(x,y,s,rot,()=>{A.caixa(90,4,520,34,17,cor,8);A.caixa(330,12,240,16,8,'rgba(255,255,255,.55)',0);cabecaEscova(A,0,0,1,-1,cor,pasta)});
function espuma(A,t,pts,g){pts.forEach(([x,y,r],i)=>{const q=r*A.clamp(g*1.6-i*.05)*(1+.06*S(t*5+i*1.7));if(q>3){A.circulo(x,y,q,'#fff',6);A.circulo(x-q*.3,y-q*.3,q*.2,'#c9f0ff',0)}})}
const ESP=[[95,1300,42],[690,1320,40],[120,1390,52],[655,1405,54],[190,1450,48],[590,1462,46],[280,1478,40],[500,1480,42],[390,1486,46],[60,1455,38],[715,1460,36]];
const SUJO={cima:1,baixo:1,tras:1,frente:1},LIMPO={cima:0,baixo:0,tras:0,frente:0};
// corta os pés, que apareciam por baixo da banheira
function jajao(A,t,o){const c=A.c;c.save();c.globalAlpha=.18;A.elipse(JX,1896,350,34,'#000',0);c.restore();c.save();c.beginPath();c.rect(-600,-400,2400,2200);c.clip();A.personagem('jaja',JX,JY,JS,{t,braco:.9,...o,boca:0});c.restore();junto(A,JX,JY,JS,t,()=>bocao(A,t,o.a??1,o.sujo||SUJO,o.brilho));banheira(A)}
const FX=905,FY=1740,FS=.78,MX=752,MY=1522;
// Fubá empurra a escova gigante; (ex,ey) é o centro da cabeça da escova
function escovando(A,t,e,{ex,ey,d,quem='fuba',a=1,sujo,espumaG,emocao='feliz'}){banheiro(A,t);jajao(A,t,{a,sujo,emocao:'rindo'});
  espuma(A,t,ESP,espumaG);cabo(A,ex+90,ey+(d<0?16:-16),MX,MY,36,'#7a5cf0');cabecaEscova(A,ex,ey,1.05,d,'#7a5cf0');
  A.personagem(quem,FX,FY,FS,{t,boca:e.boca,braco:[quem==='pipa'?-.35:-.45,.5+S(t*10)*.2],olharX:-1,olharY:-.6,emocao})}
const vai=(t,v=9,w=130)=>S(t*v)*w;
module.exports={titulo:'Jajá e a Escova Gigante',descricao:'O Jajá tem tantos dentes que a escovinha não dá conta! A Turma do Fubá traz uma escova gigante e um versinho para escovar em cima, embaixo, atrás e na frente.',
capa:{texto:'QUANTO DENTE!',t:5},musica:{bpm:112,tom:60,melodia:[0,null,4,7,9,7,4,null,5,null,9,12,9,7,5,null,7,null,4,7,4,2,0,null,2,4,5,7,4,2,0,null],baixo:[0,5,7,0]},cenas:[
{quem:'jaja',fala:'Nossa! Quanto dente eu tenho!',pausa:.1,sons:[['boing',0],['plim',.6]],desenha(A,t,e){banheiro(A,t);const a=A.quica(t/.6);
  const z=1.12-.12*A.suave(t/1.2);A.grupo(JX,1150,z,0,()=>A.grupo(-JX,-1150,1,0,()=>jajao(A,t,{a:Math.max(0,a)*(.7+.3*e.boca),olharX:.7*S(t*3),emocao:'feliz'})));
  A.texto('QUANTO DENTE!',540,480,150*A.quica(t/.5),'#ffd23f',860)}},
{quem:'fuba',fala:'Olha! Tem comida grudada!',pausa:.15,sons:[['vup',0],['pop',.5]],desenha(A,t,e){banheiro(A,t);jajao(A,t,{a:.85,olharX:1,olharY:.6});
  const p=A.suave(t/.5); 
  A.personagem('fuba',A.lerp(1300,FX,p),FY,FS,{t,boca:e.boca,andar:t<.5,emocao:t<1?'surpreso':'feliz',olharX:-1,olharY:-.4,braco:[-.5+S(t*7)*.15,.6]})}},
{quem:'jaja',fala:'Essa escovinha vai demorar um ano!',pausa:.15,sons:[['pop',.1],['pop',.9],['pop',1.7]],desenha(A,t,e){banheiro(A,t);jajao(A,t,{a:.45+.55*e.boca,olharX:-.1,olharY:1});
  const x=300+(t*55)%180;A.grupo(x,1212+S(t*16)*7,.42,.2,()=>escovaReta(A,0,0,1,0,'#ff6b4a'));
  A.personagem('fuba',FX,FY,FS,{t,emocao:'feliz',olharX:-1,olharY:-.5,braco:[.3,-1+S(t*9)*.2]})}},
{quem:'pipa',fala:'Escova pequena ou grande?',pausa:2.7,sons:[['pop',.7],['pop',1.5]],desenha(A,t,e){banheiro(A,t);
  const q=!e.falando&&t>1,b=i=>q&&Math.floor(t*1.6)%2===i?1.12:1;
  A.caixa(80,640,300,440,50,'#fff3b8',10);A.caixa(430,560,560,540,60,'#d9f7c4',10);
  A.grupo(230,860,b(0)*A.quica((t-.65)/.5),0,()=>escovaReta(A,-85,48,.32,-.5,'#ff6b4a'));A.grupo(710,830,b(1)*A.quica((t-1.45)/.5),0,()=>escovaReta(A,-160,130,.72,-.62,'#7a5cf0'));
  A.texto('PEQUENA',230,1140,76,'#ffd23f');A.texto('GRANDE',710,1160,110,'#a8f07a');
  A.personagem('pipa',540,1790,.82,{t,boca:e.boca,braco:q?[-1,-1]:[-.6+S(t*7)*.2,-.6-S(t*7)*.2],olharX:S(t*2)*.8,olharY:-1})}},
{quem:'fuba',fala:'A grande! Uma escova gigante!',pausa:.2,min:2.8,sons:[['plim',0],['tum',.5],['tum',1],['tum',1.5]],desenha(A,t,e){banheiro(A,t);const x=A.lerp(900,0,A.suave(t/1.4)),b=Math.abs(S(t*8))*16,anda=t<1.5;
  A.texto('GIGANTE!',540,560,200*A.quica(t/.6),'#ffd23f');
  A.personagem('fuba',310+x,1680,.92,{t,boca:e.boca,andar:anda,braco:[-1.35,-1.35],pulo:anda?b:0});A.personagem('pipa',800+x,1680,.92,{t,andar:anda,braco:[-1.35,-1.35],emocao:'rindo',pulo:anda?b:0});
  escovaReta(A,250+x,990-(anda?b:0),1.65,S(t*5)*.015,'#7a5cf0',true)}},
{quem:'fuba',fala:'Em cima, em cima, escova com rima!',pausa:.1,sons:[['vup',0],['vup',.7],['vup',1.4]],desenha(A,t,e){escovando(A,t,e,{ex:JX+vai(t),ey:1235,d:-1,sujo:{...SUJO,cima:1-A.clamp(e.p*1.3)},espumaG:e.p*.35});A.texto('EM CIMA',540,480,180*A.quica(t/.5),'#ffd23f')}},
{quem:'pipa',fala:'Embaixo, embaixo, tem bolha em cacho!',pausa:.1,sons:[['vup',0],['pop',.8],['pop',1.2],['pop',1.6]],desenha(A,t,e){escovando(A,t,e,{ex:JX+vai(t),ey:1290,d:1,quem:'pipa',sujo:{...SUJO,cima:0,baixo:1-A.clamp(e.p*1.3)},espumaG:.35+e.p*.25});A.texto('EMBAIXO',540,480,180*A.quica(t/.5),'#8fd8ff');
  [[0,0],[70,20],[35,75],[-35,70],[0,140]].forEach(([x,y],i)=>A.circulo(900+x,(860-t*25)+y,44*A.quica((t-.4-i*.2)/.4),'rgba(255,255,255,.75)',6))}},
{quem:'fuba',fala:'Lá atrás, lá atrás, a escova é capaz!',pausa:.1,sons:[['vup',0],['vup',.9]],desenha(A,t,e){const l=e.p<.5?1:-1;escovando(A,t,e,{ex:JX+l*170+vai(t,11,28),ey:1282,d:-1,sujo:{cima:0,baixo:0,tras:1-A.clamp(e.p*1.25),frente:1},espumaG:.6+e.p*.2});A.texto('LÁ ATRÁS',540,480,180*A.quica(t/.5),'#a8f07a')}},
{quem:'pipa',fala:'Falta um lugar! Você sabe qual?',pausa:3,sons:[['boing',0]],desenha(A,t,e){banheiro(A,t);jajao(A,t,{a:.05,sujo:{...LIMPO,frente:1},olharX:S(t*2),olharY:.4});espuma(A,t,ESP,.8);
  if(!e.falando&&t>1){const y=1330+S(t*7)*14;A.poli([[JX-24,y+145],[JX+24,y+145],[JX+24,y+72],[JX+62,y+72],[JX,y],[JX-62,y+72],[JX-24,y+72]],'#ff5d73',9)}
  A.texto('QUAL FALTA?',540,480,160*A.quica(t/.5),'#ffd23f',860);A.personagem('pipa',FX,FY,FS,{t,boca:e.boca,braco:[-.5+S(t*6)*.15,.6],olharX:-1,olharY:-.7})}},
{quem:'fuba',fala:'Na frente, na frente, que brilho no dente!',pausa:.15,sons:[['plim',0],['vup',.6],['plim',2]],desenha(A,t,e){const f=A.clamp(e.p*1.4);escovando(A,t,e,{ex:JX+vai(t,12,60),ey:1262,d:-1,a:.05,sujo:{...LIMPO,frente:1-f},espumaG:.8+e.p*.2});A.texto('NA FRENTE',540,480,180*A.quica(t/.5),'#ffb3ca')}},
{quem:'jaja',fala:'Eu vou espirrar! Atchim!',pausa:.6,sons:[['boing',1.9],['pop',2.05],['pop',2.25],['pop',2.45]],desenha(A,t,e){const at=1.9;e={...e,p:t<at?t/at/2:.5+(t-at)/(e.dur-at)/2};banheiro(A,t);const g=A.clamp((e.p-.5)/.3),x=e.p<.5?S(t*22)*8*e.p*2:0;
  A.grupo(x,0,1,0,()=>jajao(A,t,{a:e.p<.5?.2+e.p:1,sujo:LIMPO,emocao:e.p<.5?'feliz':'rindo',olharY:.8}));A.personagem('fuba',FX,FY,FS,{t,emocao:e.p<.5?'feliz':'surpreso',olharX:-1,braco:-.9});
  if(g<=0)espuma(A,t,ESP,1);else for(let i=0;i<34;i++){const a=i*2.4,d=(150+(i*83)%900)*A.suave(g*.8+.2)*(1+(e.p-.5)*.3),px=JX+Math.cos(a)*d,py=1360+S(a)*d*.95+g*g*60;const noRosto=(Math.abs(px-JX)<330&&py>690&&py<1420)||(Math.abs(px-FX)<190&&py>1200&&py<1570);if(!noRosto)A.circulo(px,py,24+(i*17)%46,'#fff',6)}
  if(g>0)A.texto('ATCHIM!',540,480,210*A.quica(g*1.2),'#ffd23f')}},
{quem:'pipa',fala:'Olha! Uma barba de espuma!',pausa:.2,sons:[['pop',.1],['pop',.4],['plim',2]],desenha(A,t,e){banheiro(A,t);
  const barba=(x,y,s,yy,chapeu,w)=>A.grupo(x,y,s,0,()=>{[[-1,-.2],[1,-.2],[-.62,.35],[.62,.35],[-.2,.62],[.25,.62],[0,1.15]].forEach(([a,b],i)=>A.circulo(a*w,yy+b*62,38*A.quica((t-i*.05)/.4),'#fff',6));[[-60,0],[0,-22],[60,0],[0,30]].forEach(([a,b])=>A.circulo(a,chapeu+b,40,'#fff',6))});
  A.personagem('fuba',255,1500,.82,{t,emocao:'rindo',braco:-.6});barba(255,1500,.82,-268,-622,95);
  A.personagem('jaja',825,1500,.82,{t,emocao:'rindo',braco:-.6});barba(825,1500,.82,-282,-655,110);
  A.personagem('pipa',540,1790,1.05,{t,boca:e.boca,braco:-.8+S(t*8)*.2,pulo:0});barba(540,1790,1.05,-262,-600,100);
  A.texto('BARBA!',540,560,190*A.quica(t/.5),'#8fd8ff')}},
{quem:'jaja',fala:'Meus dentes estão brilhando!',pausa:.2,sons:[['plim',0],['plim',1.8]],desenha(A,t,e){banheiro(A,t);jajao(A,t,{a:.1+.7*e.boca,sujo:LIMPO,brilho:true,emocao:t<1?'feliz':'rindo'});[[120,760],[690,740],[860,1000]].forEach((p,i)=>brilhinho(A,p[0],p[1],60+30*S(t*5+i)));
  A.personagem('fuba',FX,FY,FS,{t,emocao:'rindo',braco:-1+S(t*8)*.2,pulo:Math.abs(S(t*5))*40});A.texto('LIMPINHO!',540,480,170*A.quica(t/.5),'#a8f07a')}},
{quem:'fuba',fala:'Agora é a sua vez de escovar!',pausa:.9,sons:[['pop',0],['plim',2.2]],desenha(A,t,e){banheiro(A,t);if(!e.falando&&t>1)A.confete(t,30);const nomes=['jaja','fuba','pipa'],X=[260,540,820],Y=[1500,1800,1500],Z=[.8,.95,.8];
  [0,2,1].forEach(i=>{const d=S(t*8+i),lado=i===0?-1:1,pu=!e.falando&&t>1?Math.abs(S(t*5+i))*35:0,mx=X[i]+lado*200*Z[i],my=Y[i]-325*Z[i]+d*18-pu;A.personagem(nomes[i],X[i],Y[i],Z[i],{t,boca:i===1?e.boca:0,emocao:i===1?'feliz':'rindo',braco:i===0?[-.7+d*.12,.6]:[.6,-.7+d*.12],pulo:pu});
    A.grupo(mx,my,.4,PI/2+lado*.2,()=>escovaReta(A,-330,0,1,0,['#ff6b4a','#7a5cf0','#22b573'][i],true))});
  A.texto('SUA VEZ!',540,500,200*A.quica(t/.5),'#ffd23f')}}]};
