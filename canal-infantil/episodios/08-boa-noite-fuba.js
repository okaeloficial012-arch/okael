// Fubá procura uma posição para dormir
const S=Math.sin,C=Math.cos,PI=Math.PI,L='#3b2a3f';
const FX=540,FY=1440,FS=1.05; // Fubá deitado na cama (vista de cima)
const junto=(A,x,y,s,t,rot,fn)=>{const r=1+S(t*3)*.012;A.grupo(x,y,[s/r,s*r],rot,fn)};
function quarto(A,t,T=0){const c=A.c,g=c.createLinearGradient(0,0,0,1920);g.addColorStop(0,'#34367a');g.addColorStop(1,'#5a4f9c');c.fillStyle=g;c.fillRect(0,0,1080,1920);
  for(let i=0;i<20;i++){c.globalAlpha=.16;A.circulo(60+(i%5)*240+((i/5|0)%2)*120,170+(i/5|0)*250,16,'#fff',0)}c.globalAlpha=1;
  c.fillStyle='#7d5a7c';c.fillRect(0,1290,1080,630);A.linha([[0,1290],[1080,1290]],'#4d3a63',10);
  for(let y=1410;y<1920;y+=130)A.linha([[0,y],[1080,y]],'#6f4e70',6);
  // janela com lua
  c.save();c.translate(0,-110);A.caixa(650,215,320,330,34,'#1f1d55',14);c.save();c.beginPath();c.roundRect(657,222,306,316,28);c.clip();for(let i=0;i<12;i++){c.globalAlpha=.5+.4*S(t*1.2+i*2);A.circulo(675+(i*97)%280,240+(i*61)%280,4+i%3,'#fff6c9',0)}c.globalAlpha=1;
  A.circulo(810,370,84,'#fff1b8',0);A.circulo(780,345,14,'#f5dc8e',0);A.circulo(845,405,18,'#f5dc8e',0);c.restore();A.linha([[810,218],[810,250]],L,8);A.linha([[810,510],[810,542]],L,8);A.caixa(625,535,370,34,14,'#a27bd0',9);c.restore();
  // tapete
  A.elipse(540,1690,500,185,'#4fa7a6',9);A.elipse(540,1690,420,140,'#74c6bd',0);A.elipse(540,1690,300,92,'#4fa7a6',0)}
function cama(A){A.caixa(190,640,700,220,70,'#c07a4e',11);A.caixa(235,685,610,120,44,'#d99a68',0);A.caixa(200,1380,80,110,24,'#a8643d',10);A.caixa(800,1380,80,110,24,'#a8643d',10);
  A.caixa(205,780,670,660,56,'#fdf3e3',11)}
const travesseiro=(A,dy=0)=>{A.caixa(290,800+dy,500,230,90,'#ffffff',10);A.linha([[340,850+dy],[375,875+dy]],'#d9d3ea',8);A.linha([[740,850+dy],[705,875+dy]],'#d9d3ea',8)};
function coberta(A,t,y=1165,ond=0){const c=A.c,o=x=>y+S(x/90+t*2)*(5+ond);c.beginPath();c.moveTo(190,o(190));for(let x=190;x<=890;x+=20)c.lineTo(x,o(x));c.lineTo(900,1420);c.quadraticCurveTo(895,1462,850,1462);c.lineTo(230,1462);c.quadraticCurveTo(185,1462,180,1420);c.closePath();c.fillStyle='#5b8def';c.fill();c.save();c.clip();
  for(let r=0;r<4;r++)for(let k=0;k<6;k++)A.estrela(240+k*125+(r%2)*60,y+125+r*90,22,'#8db4ff',.2*k,0);
  c.beginPath();for(let x=170;x<=910;x+=20)c.lineTo(x,o(x)+28);c.strokeStyle='#dbe8ff';c.lineWidth=62;c.stroke();c.restore();
  c.beginPath();c.moveTo(190,o(190));for(let x=190;x<=890;x+=20)c.lineTo(x,o(x));c.lineTo(900,1420);c.quadraticCurveTo(895,1462,850,1462);c.lineTo(230,1462);c.quadraticCurveTo(185,1462,180,1420);c.closePath();c.strokeStyle=L;c.lineWidth=10;c.stroke()}
function touca(A,t){const c=A.c;c.beginPath();c.moveTo(-120,-565);c.quadraticCurveTo(-70,-700,40,-705);c.quadraticCurveTo(170,-700,205,-590+S(t*2)*8);c.quadraticCurveTo(140,-640,118,-565);c.closePath();c.fillStyle='#ff8fb0';c.fill();c.strokeStyle=L;c.lineWidth=9;c.stroke();
  A.caixa(-138,-590,276,46,23,'#fff',8);A.circulo(205,-575+S(t*2)*8,30,'#fff',8)}
// deitado não tem sombra: o motor desenha a sombra na 1a elipse, que é pulada aqui
function fuba(A,x,y,s,o){const el=A.elipse;if(!o.sombra)A.elipse=()=>{A.elipse=el};A.personagem('fuba',x,y,s,o);A.elipse=el;junto(A,x,y-(o.pulo||0),s,o.t,o.giro||0,()=>touca(A,o.t))}
// estrelinha de pelúcia, com carinha
function pelucia(A,x,y,r,rot=0,dorme){A.grupo(x,y,r/80,rot,()=>{const c=A.c,p=[];for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,q=i%2?48:84;p.push([C(a)*q,S(a)*q])}
  for(const[w,k]of[[40,L],[22,'#ffd95a']]){c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.strokeStyle=k;c.lineWidth=w;c.lineJoin='round';c.stroke();c.fillStyle='#ffd95a';c.fill()}
  for(const l of[-1,1]){if(dorme)A.linha([[l*22-9,-6],[l*22,0],[l*22+9,-6]],L,6);else A.circulo(l*22,-5,8,L,0);A.elipse(l*38,14,10,7,'#ff9d9d',0)}
  c.beginPath();c.arc(0,8,13,.2,PI-.2);c.strokeStyle=L;c.lineWidth=6;c.stroke()})}
const CHAO=[135,1560];
const noChao=(A,t)=>pelucia(A,CHAO[0],CHAO[1],78,-.25+S(t*2)*.05);
function zzz(A,t){for(let i=0;i<3;i++){const p=(t*.22+i/3)%1;A.c.globalAlpha=S(p*PI);A.texto('Z',790+p*90+S(t+i)*12,850-p*170,60+p*50,'#cfe0ff')}A.c.globalAlpha=1}
const tatas=(A,x,y,s=1)=>{for(const l of[-1,1])A.elipse(x+l*62*s,y,44*s,30*s,'#c98a55',8,l*-.35)};
// na cama, embaixo da coberta
function deitado(A,t,o={}){cama(A);travesseiro(A);fuba(A,FX+(o.dx||0),FY,FS,{t,braco:.9,...o});coberta(A,t,1140+(o.cy||0),o.ond||0);if(o.abraco){pelucia(A,540,1218+(o.cy||0),84,0,o.emocao==='dormindo');tatas(A,540,1273+(o.cy||0),1.15)}}
const bocejo=(t,a,d)=>t>a&&t<a+d?S((t-a)/d*PI):0;
module.exports={titulo:'Boa Noite, Fubá',descricao:'Uma historinha calma para a hora de dormir. O Fubá tenta dormir de três jeitos engraçados, até lembrar quem está faltando.',
// capa: último quadro (o texto já está na cena), sem o escurecimento
capa:{texto:'',t:9999},musica:{bpm:58,tom:57,melodia:[7,null,4,null,0,null,4,null,5,null,2,null,4,null,null,null,7,null,9,null,7,null,4,null,2,null,4,null,0,null,null,null],baixo:[0,5,7,0]},cenas:[
{quem:'narrador',fala:'O Fubá está com muito sono.',pausa:.4,sons:[['boing',.1]],desenha(A,t,e){quarto(A,t);cama(A);travesseiro(A);coberta(A,t,1165);const b=bocejo(t,.5,2.2);
  A.grupo(540,1740,1+.12*(1-A.suave(t/1)),0,()=>fuba(A,0,0,1.25,{t,sombra:true,boca:b*1.1,emocao:b>.35?'rindo':'feliz',braco:[.8-b*2,.8-b*2],giro:S(t*1.5)*.03}));pelucia(A,165,1600,84,-.1)}},
{quem:'fuba',fala:'Boa noite, estrelinha! Vou dormir.',pausa:.5,sons:[['pop',.1]],desenha(A,t,e){quarto(A,t);const q=A.suave((e.p-.62)/.3);deitado(A,t,{boca:e.boca,olharX:e.p<.6?-1:0,emocao:e.p>.72?'dormindo':'feliz'});
  // a estrelinha escorrega devagar da beirada da cama
  pelucia(A,A.lerp(255,CHAO[0],q),A.lerp(1110,CHAO[1],q*q),78,A.lerp(0,-.25,q)-S(q*PI)*.5)}},
{quem:'narrador',fala:'Vira para lá, vira para cá, e nada!',pausa:.3,sons:[['vup',.9],['vup',2]],desenha(A,t,e){quarto(A,t);const v=S(t*2.6);deitado(A,t,{dx:v*55,giro:v*.13,olharX:v,olharY:-.2,ond:9,emocao:'triste'});noChao(A,t)}},
{quem:'fuba',fala:'Vou dormir de ponta-cabeça!',pausa:.4,sons:[['vup',.1],['boing',.7]],desenha(A,t,e){quarto(A,t);cama(A);travesseiro(A);const g=A.suave(t/.8);
  A.grupo(540,1125,1,PI*g,()=>fuba(A,0,335,1,{t,boca:e.boca,braco:.4}));noChao(A,t);A.texto('PONTA-CABEÇA!',540,560,130*A.quica((t-.5)/.5),'#ffd23f',860)}},
{quem:'narrador',fala:'Assim dá para dormir?',pausa:2.5,sons:[['pop',.4]],desenha(A,t,e){quarto(A,t);cama(A);travesseiro(A);const w=S(t*5);
  A.grupo(540,1125,1,PI+S(t*1.6)*.04,()=>fuba(A,0,335,1,{t,andar:true,emocao:e.falando?'feliz':'surpreso',olharX:w,olharY:.5,braco:[.4+w*.2,.4-w*.2]}));noChao(A,t);if(!e.falando&&t>1)A.texto('DORMIU?',540,560,140*A.quica((e.p-.5)*6),'#8fd8ff')}},
{quem:'fuba',fala:'Não! Agora bem esparramado!',pausa:1.1,sons:[['vup',.1],['vup',2.45],['pop',3.5]],desenha(A,t,e){quarto(A,t);cama(A);travesseiro(A);const q=A.suave((e.p-.6)/.28);
  noChao(A,t);fuba(A,A.lerp(250,235,q),A.lerp(1130,1265,q),1,{t,giro:PI/2+S(q*PI)*.12,boca:e.boca,emocao:e.p>.6?'surpreso':'feliz',braco:[-.9,-.9]});e.p>.85?A.texto('OPA!',540,560,170*A.quica((e.p-.85)/.1),'#ffd23f'):A.texto('ESPARRAMADO!',540,560,130*A.quica(t/.5),'#a8f07a',860)}},
{quem:'fuba',fala:'E enroladinho, igual panqueca?',pausa:.3,sons:[['vup',.2],['vup',1.1]],desenha(A,t,e){quarto(A,t);cama(A);travesseiro(A);noChao(A,t);panqueca(A,t,S(t*2.4)*95,e.boca,'feliz',S(t*2.4))}},
{quem:'narrador',fala:'E assim, ele dorme?',pausa:2.5,desenha(A,t,e){quarto(A,t);cama(A);travesseiro(A);noChao(A,t);panqueca(A,t,S(t*1.8)*70,0,e.falando?'feliz':'surpreso',C(t*4),S(t*4));if(!e.falando&&t>1)A.texto('DORMIU?',540,560,140*A.quica((e.p-.4)*6),'#8fd8ff')}},
{quem:'fuba',fala:'Não! Falta a minha estrelinha!',pausa:.3,sons:[['pop',.1]],desenha(A,t,e){quarto(A,t);deitado(A,t,{boca:e.boca,emocao:'triste',olharX:S(t*2.5),braco:.8});noChao(A,t)}},
{quem:'narrador',fala:'Você está vendo a estrelinha?',pausa:2.8,desenha(A,t,e){quarto(A,t);deitado(A,t,{emocao:'surpreso',olharX:S(t*1.8),olharY:.3});const d=A.suave((e.p-.6)/.2);
  A.c.globalAlpha=.45*d;A.circulo(CHAO[0],CHAO[1],135+S(t*4)*10,'#fff3a8',0);A.c.globalAlpha=1;pelucia(A,CHAO[0],CHAO[1]-Math.abs(S(t*3))*26*d,78,-.25+S(t*3)*.12*(1+d));A.texto('CADÊ?',540,560,150*A.quica(t/.5),'#ffd23f')}},
{quem:'fuba',fala:'Vem cá, minha estrelinha!',pausa:.6,sons:[['plim',.2]],desenha(A,t,e){quarto(A,t);const q=A.suave(t/1.5);deitado(A,t,{boca:e.boca,emocao:q>.95&&!e.falando?'rindo':'feliz',olharX:-1+q,olharY:1});
  pelucia(A,A.lerp(CHAO[0],540,q),A.lerp(CHAO[1],1218,q)-S(q*PI)*190,A.lerp(78,84,q),-.25*(1-q)+q*PI*2);if(q>.85)tatas(A,540,1273,1.15)}},
{quem:'narrador',fala:'Respira bem fundo, e solta o ar.',pausa:2.2,desenha(A,t,e){quarto(A,t);const r=S(A.clamp(e.p)*PI*2-PI/2)*.5+.5;deitado(A,t,{abraco:true,cy:-26*r,emocao:e.p>.5?'dormindo':'feliz',olharY:.3});veu(A,.1*e.p)}},
{quem:'narrador',fala:'Boa noite, Fubá.',pausa:.9,desenha(A,t,e){quarto(A,t);deitado(A,t,{abraco:true,cy:-9+S(t*1.3)*9,emocao:'dormindo'});veu(A,.1+.12*e.p);zzz(A,t)}},
{quem:'narrador',fala:'E boa noite para você.',pausa:1.8,desenha(A,t,e){quarto(A,t);deitado(A,t,{abraco:true,cy:-9+S(t*1.3)*9,emocao:'dormindo'});if(t<e.dur+1)veu(A,.22+.22*A.suave(e.p));zzz(A,t);A.c.globalAlpha=A.suave(t/1.5);A.texto('BOA NOITE',540,560,140,'#fff1b8');A.c.globalAlpha=1}}]};
function veu(A,a){A.c.save();A.c.globalAlpha=a;A.c.fillStyle='#14123f';A.c.fillRect(0,0,1080,1920);A.c.restore()}
// Fubá enrolado na coberta, só rosto e pés de fora
function panqueca(A,t,dx,boca,emocao,ox,oy=0){const x=540+dx,g=dx/600;fuba(A,x,FY-30,FS,{t,giro:g,boca,emocao,olharX:ox,olharY:oy,braco:1.3});
  junto(A,x,FY-30,FS,t,g,()=>{const c=A.c;c.beginPath();c.roundRect(-205,-292,410,262,80);c.fillStyle='#5b8def';c.fill();c.save();c.clip();for(let i=-3;i<5;i++){const k=i*110+((dx*1.4)%110+110)%110;A.linha([[k-60,-300],[k+30,-20]],'#8db4ff',30)}c.restore();
    c.beginPath();c.roundRect(-205,-292,410,262,80);c.strokeStyle=L;c.lineWidth=10;c.stroke();A.caixa(-190,-306,380,54,27,'#dbe8ff',9)})}
