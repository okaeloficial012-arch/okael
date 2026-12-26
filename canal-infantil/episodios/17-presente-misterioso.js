// O presente que se mexe sozinho: caixa dentro de caixa. O motivo é um brinquedo de corda; nada vivo fica preso.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,abs=Math.abs;
const G={cor:'#ff5d73',tampa:'#ff8193',fita:'#ffd23f'},M={cor:'#3ec1f3',tampa:'#74d6fa',fita:'#ffffff'},P={cor:'#ffd23f',tampa:'#ffe27a',fita:'#b07cf7'};
// pulinhos da caixa: 3 pulos e um descanso, em ciclos de 1,6 s
const pulos=(t,h=46)=>{const u=((t%1.6)+1.6)%1.6;return u<1.05?abs(S(u/.35*PI))*h:0};
const treme=t=>S(t*17)*.045;
const laco=(A,cor)=>{const c=A.c;for(const l of[-1,1]){c.beginPath();c.moveTo(0,0);c.bezierCurveTo(l*40,-85,l*135,-85,l*112,-25);c.bezierCurveTo(l*98,18,l*40,14,0,0);c.closePath();c.fillStyle=cor;c.fill();c.strokeStyle=L;c.lineWidth=9;c.lineJoin='round';c.stroke();A.linha([[l*34,-20],[l*70,-34]],L,6)}A.circulo(0,-8,24,cor,9)};
const tampa=(A,x,y,s,k,rot=0)=>A.grupo(x,y,s,rot,()=>{A.caixa(-250,-86,500,86,18,k.tampa,10);A.caixa(-38,-82,76,78,4,k.fita,0);A.linha([[-38,-82],[-38,-4]],L,7);A.linha([[38,-82],[38,-4]],L,7);A.grupo(0,-88,1,0,()=>laco(A,k.fita))});
// chave de corda: haste para a direita, asas que giram
const chave=(A,x,y,s,g)=>A.grupo(x,y,s,0,()=>{A.caixa(-12,-11,84,22,8,'#b9b4c9',8);const w=.25+.75*abs(Math.cos(g));A.grupo(78,0,[1,w],0,()=>{A.elipse(6,-50,30,44,'#d9d5e6',9);A.elipse(6,50,30,44,'#d9d5e6',9);A.circulo(6,-50,11,'#8b86a3',5);A.circulo(6,50,11,'#8b86a3',5)});A.circulo(80,0,17,'#b9b4c9',8)});
// presente: origem no meio da base. o: aberta (sem tampa), pulo, rot, am, dentro(fn), chave (ângulo)
const presente=(A,x,y,s,k,o={})=>{const pu=o.pulo||0,am=o.am||0;A.c.save();A.c.globalAlpha=.18;A.elipse(x,y+4,270*s*(1-pu/500),26*s,'#000',0);A.c.restore();
 A.grupo(x,y-pu,[s*(1+am),s*(1-am)],o.rot||0,()=>{
  if(o.chave!=null)chave(A,226,-190,1.25,o.chave);
  if(o.aberta){A.poli([[-228,-352],[228,-352],[190,-405],[-190,-405]],'#7b3f56',9);o.dentro&&o.dentro()}
  A.caixa(-230,-355,460,355,16,k.cor,10);A.caixa(-38,-350,76,345,4,k.fita,0);A.linha([[-38,-350],[-38,-5]],L,7);A.linha([[38,-350],[38,-5]],L,7);
  for(const q of[[-160,-250],[-110,-120],[-175,-60],[160,-250],[110,-120],[175,-60]])A.circulo(q[0],q[1],17,'rgba(255,255,255,.6)',0);
  if(!o.aberta)tampa(A,0,-335,1,k)})};
// brinquedo de corda: miniatura sobre uma base com rodinhas e chave
const mini=(A,x,y,s,nome,o={})=>{A.c.save();A.c.globalAlpha=.18;A.elipse(x,y+4,190*s,22*s,'#000',0);A.c.restore();
 A.grupo(x,y-(o.pulo||0),s,o.giro||0,()=>{chave(A,122,-150,1.15,o.g||0);A.c.save();A.personagem(nome,0,-62,1,{t:o.t||0,emocao:o.emocao||'feliz',braco:o.braco??-.6,boca:0});A.c.restore();
  A.caixa(-165,-76,330,46,20,'#b07cf7',10);for(const q of[-105,105]){A.circulo(q,-26,30,'#ffd23f',9);A.circulo(q,-26,8,L,0)}for(const q of[-60,0,60])A.circulo(q,-53,8,'#fff',0)})};
// a turma em volta do presente
const turma=(A,t,o={})=>{const b=o.braco??.5,q=(n,i)=>({t:t+i*.4,emocao:o.emo||'feliz',braco:b,boca:o.quem===n?o.boca:0,pulo:o.pula?abs(S(t*6+i))*40:0,olharX:[.8,0,-.8][i],olharY:o.oy??.7,...(o[n]||{})});
 A.personagem('pipa',540,o.py||1350,.8,q('pipa',1));A.personagem('fuba',180,1580,.8,q('fuba',0));A.personagem('jaja',900,1580,.8,q('jaja',2))};
const BX=540,BY=1720;
const ondas=(A,x,y,t,cor='#fff')=>{const c=A.c;for(let i=0;i<3;i++){const k=(t*1.1+i/3)%1;c.save();c.globalAlpha=1-k;for(const[w,k2]of[[20,L],[10,cor]]){c.beginPath();c.arc(x,y,40+k*110,-PI*.95,-PI*.35);c.strokeStyle=k2;c.lineWidth=w;c.lineCap='round';c.stroke()}c.restore()}};
const bolo=A=>{A.elipse(0,92,130,22,'#fff',9);A.caixa(-98,-6,196,94,16,'#f6c28b',9);A.c.beginPath();const c=A.c;c.moveTo(-98,30);c.lineTo(-98,-10);c.quadraticCurveTo(-98,-34,-70,-34);c.lineTo(70,-34);c.quadraticCurveTo(98,-34,98,-10);c.lineTo(98,30);for(const x of[49,0,-49,-98])c.quadraticCurveTo(x+24,62,x,30);c.closePath();c.fillStyle='#ff9ec4';c.fill();c.strokeStyle=L;c.lineWidth=9;c.lineJoin='round';c.stroke();A.circulo(0,-62,28,'#ff4f5e',8);A.linha([[4,-88],[16,-110]],'#4a9a45',9)};
const carrinho=(A,t)=>{chave(A,84,-6,.75,t*4);A.caixa(-70,-78,125,80,30,'#d3f3ff',9);A.caixa(-112,-22,210,74,26,'#6bd66b',9);for(const q of[-62,52]){A.circulo(q,56,31,'#4b4660',9);A.circulo(q,56,11,'#ffd23f',0)}};
const danca=(t,v=1)=>({giro:S(t*7)*.13*v,pulo:abs(S(t*7))*46*v,braco:[-.5+S(t*7)*.7*v,-.5-S(t*7)*.7*v]});
module.exports={titulo:'O presente que pula sozinho! 🎁',
descricao:'Chegou um presente que pula sozinho! Ouça as três pistas com a Turma do Fubá e tente adivinhar o que tem lá dentro. Cuidado para não se confundir: dentro da caixa tem outra caixa, e outra!\n#desenhoinfantil #adivinha #surpresa',
capa:{texto:'O QUE É?',t:2.05},musica:{bpm:116,tom:60,melodia:[0,null,3,null,7,null,3,null,8,null,7,null,5,3,2,null,0,null,3,null,7,10,12,null,10,7,8,5,7,null,null,null],baixo:[0,0,8,7,0,0,5,7]},cenas:[
// 1. gancho
{quem:'narrador',fala:'Esse presente está pulando sozinho!',min:3.7,sons:[['tum',.35],['tum',.7],['tum',1.05],['tum',1.95],['tum',2.3],['tum',2.65],['boing',.05],['boing',1.65]],desenha(A,t,e){A.fundo('quarto',t);const p=pulos(t);turma(A,t,{emo:t%1.6<1.05?'surpreso':'feliz',braco:t%1.6<1.05?-.6:.3,fuba:{pulo:p*.5},jaja:{pulo:p*.5}});presente(A,BX,BY,1,G,{pulo:p,rot:p?treme(t):0,am:p<4?.03:0})}},
// 3 a 5. pistas
{quem:'pipa',fala:'Primeira pista: a caixa é bem grande!',pausa:.45,sons:[['vup',.9],['plim',2]],desenha(A,t,e){A.fundo('quarto',t);const k=A.suave((t-.8)/1.2),p=t>2.3?pulos(t-2.3,30):0,h=470*k;presente(A,730,1640,1,G,{pulo:p,rot:p?treme(t):0});
 A.personagem('pipa',235,1640,1,{t,boca:e.boca,olharX:.8,olharY:.1-k*.6,braco:[.6,t<.8?.3:-.1-k*.5]});if(k>0){A.caixa(440,1636-h,48,h,8,'#fff27a',8);for(let y=40;y<h-10;y+=40)A.linha([[446,1636-y],[y%80?460:472,1636-y]],L,6)}A.caixa(426,1592,76,50,14,'#ff9f2e',8);
 A.texto('GRANDE',540,440,180*A.quica((t-1.9)/.6),'#ffd23f')}},
{quem:'jaja',fala:'Segunda pista: faz barulho de relógio!',pausa:.4,sons:[['pop',.2],['pop',.6],['pop',1],['pop',1.4],['pop',1.8],['pop',2.2],['pop',2.6],['pop',3]],desenha(A,t,e){A.fundo('quarto',t);const k=A.suave(t/.5);presente(A,360,1640,1,G,{rot:S(t*7.85)*.02});ondas(A,330,1130,t,'#ffd23f');
 A.personagem('jaja',850,1640,1,{t,boca:e.boca,giro:-.1*k,olharX:-.9,olharY:.3,braco:[-.5,.6]});const r=t>1.7?A.quica((t-1.7)/.5):0;
 A.grupo(300,880,r,S(t*7.85)*.05,()=>{for(const l of[-1,1])A.circulo(l*70,-108,34,'#ffd23f',9);A.circulo(0,0,120,'#ff9f2e',11);A.circulo(0,0,90,'#fff',8);for(let i=0;i<12;i+=3)A.circulo(Math.cos(i*PI/6)*70,S(i*PI/6)*70,7,L,0);A.linha([[0,0],[0,-52]],L,12);A.grupo(0,0,1,Math.floor(t*2.5)*PI/6,()=>A.linha([[0,0],[44,0]],'#ff5d73',10));A.circulo(0,0,11,L,0)});A.texto('TIC TAC',540,440,170*r,'#fff')}},
{quem:'fuba',fala:'Terceira pista: ela pula e balança!',pausa:.6,sons:[['boing',1.2],['tum',1.55],['tum',1.9],['tum',2.25],['boing',2.6],['tum',2.95]],desenha(A,t,e){A.fundo('quarto',t);const a=t-1.2,p=a>0?abs(S(a/.35*PI))*70:0,g=a>0?S(a/.35*PI)*.09:0;presente(A,745,1640,1,G,{pulo:p*.8,rot:g});
 A.personagem('fuba',245,1640,1,{t,boca:e.boca,pulo:p,giro:g,braco:a>0?[-.7+g*4,-.7-g*4]:[.6,-.2],olharX:.7,emocao:'feliz'});if(a>0)for(const l of[-1,1])for(const j of[0,1])A.linha([[745+l*(275+j*26),1400-j*20-p*.6],[745+l*(275+j*26),1480+j*20-p*.6]],'#fff',10)}},
// 6. pergunta 1
{quem:'narrador',fala:'O que tem na caixa?',pausa:3,sons:[['pop',.1]],desenha(A,t,e){A.fundo('quarto',t);const p=pulos(t,34),o=!e.falando&&t>1;turma(A,t,{oy:o?-.1:.6,fuba:o?{olharX:0,braco:[.5,-1+S(t*5)*.15]}:{},jaja:o?{olharX:0,braco:[-1+S(t*5)*.15,.5]}:{}});presente(A,BX,BY,1,G,{pulo:p,rot:p?treme(t):0});A.texto('O QUE É?',540,430,185+S(t*5)*6,'#ffd23f')}},
// 7. abre: outra caixa
{quem:'fuba',fala:'Dentro tem outra caixa!',pausa:.5,sons:[['vup',.2],['pop',.75],['boing',1.1]],desenha(A,t,e){A.fundo('quarto',t);const k=A.clamp((t-.25)/.9),ab=t>.25,q=A.quica((t-.6)/.7),p=t>1.7?pulos(t-1.7,22):0;
 if(ab&&k<1)tampa(A,BX+k*560,BY-335-S(k*PI*.62)*900,1,G,k*1.6);
 turma(A,t,{quem:'fuba',boca:e.boca,emo:t>.3?'surpreso':'feliz',braco:t>.3?-.8:.2,fuba:{emocao:'feliz',braco:t<.5?[.5,.1]:-.9}});
 presente(A,BX,BY,1,G,{aberta:ab,dentro:()=>presente(A,0,A.lerp(-10,-205,q)-p,.66,M,{rot:p?treme(t):0})})}},
// 8. a azul também pula
{quem:'pipa',fala:'E essa caixa também pula!',min:3.15,sons:[['boing',.05],['tum',.45],['tum',.9],['tum',1.35],['tum',1.8],['tum',2.25],['tum',2.7]],desenha(A,t,e){A.fundo('quarto',t);const n=t/.45,x=540+S(t*1.75)*250,p=abs(S(n*PI))*85,l=A.clamp((x-540)/250,-1,1);
 A.personagem('pipa',540,1440,.8,{t,boca:e.boca,olharX:l,olharY:.8,braco:-.5});A.personagem('fuba',165,1440,.76,{t,olharX:.5+l*.5,olharY:.8,emocao:'feliz',braco:.3});A.personagem('jaja',915,1440,.76,{t,olharX:-.5+l*.5,olharY:.8,emocao:'rindo',braco:.3});
 presente(A,x,1750,.68,M,{pulo:p,rot:S(n*PI)*.1,am:p<10?.06:0})}},
// 9. abre de novo
{quem:'jaja',fala:'Tem mais uma caixa aqui!',pausa:.7,sons:[['vup',.2],['pop',.7],['boing',1.05]],desenha(A,t,e){A.fundo('quarto',t);const s=.82,k=A.clamp((t-.25)/.9),ab=t>.25,q=A.quica((t-.55)/.7),p=t>1.6?pulos(t-1.6,26):0;
 if(ab&&k<1)tampa(A,BX-k*560,BY-335*s-S(k*PI*.62)*900,s,M,-k*1.6);
 turma(A,t,{py:1430,quem:'jaja',boca:e.boca,emo:t>.3?'surpreso':'feliz',braco:t>.3?-.8:.2,jaja:{emocao:'feliz',braco:t<.5?[.1,.5]:-.9},fuba:{emocao:t>1.2?'rindo':'surpreso'}});
 presente(A,BX,BY,s,M,{aberta:ab,dentro:()=>presente(A,0,A.lerp(-10,-220,q)-p,.6,P,{rot:p?treme(t):0})})}},
// 10. pergunta 2: a chave
{quem:'narrador',fala:'Olha a chave! É um bolo ou um brinquedo?',pausa:2.9,sons:[['plim',.2],['pop',2.05],['pop',2.75]],desenha(A,t,e){A.fundo('liso',t,'#8fdcc6');const p=pulos(t,30),a=A.quica((t-2)/.5),b=A.quica((t-2.7)/.5);
 [[275,a,bolo],[805,b,()=>carrinho(A,t)]].forEach(([x,k,f],i)=>A.grupo(x,650,k*(1+S(t*4+i*2)*.03),0,()=>{A.circulo(0,0,205,'#fff',12);A.grupo(i?-22:0,0,i?1:1.15,0,()=>f(A))}));
 if(!e.falando&&t>1)A.texto('QUAL?',540,370,140,'#ffd23f');
 A.personagem('fuba',215,1560,.86,{t,olharX:.8,olharY:.5,braco:[.6,-.2]});presente(A,650,1600,.95,P,{pulo:p,rot:p?treme(t)*.8:0,chave:t*4.5})}},
// 11. revela
{quem:'pipa',fala:'É um brinquedo de corda!',pausa:.9,min:2.9,sons:[['vup',.15],['plim',.6],['boing',.7]],desenha(A,t,e){A.fundo('quarto',t);if(t>.6)A.confete(t);const k=A.clamp((t-.15)/.85),q=A.quica((t-.45)/.7),d=danca(t,t>1?.45:0);
 if(t>.15&&k<1)tampa(A,BX+k*560,BY-335*.85-S(k*PI*.62)*950,.85,P,k*1.6);
 turma(A,t,{py:1430,quem:'pipa',boca:e.boca,emo:t>.5?'surpreso':'feliz',braco:t>.3?-.85:.3,pipa:{emocao:'feliz'}});
 presente(A,BX,BY,.85,P,{aberta:t>.15,dentro:()=>mini(A,0,A.lerp(-40,-232,q),.42,'fuba',{t,g:t*4.5,giro:d.giro,braco:d.braco})})}},
{quem:'fuba',fala:'É um Fubá bem pequenininho!',pausa:.8,min:3,sons:[['boing',.1],['plim',1.3]],desenha(A,t,e){A.fundo('liso',t,'#ffb3c7');const d=danca(t,.7);A.personagem('fuba',300,1600,1.15,{t,boca:e.boca,emocao:'feliz',olharX:.9,olharY:.5,braco:[-.9+S(t*8)*.15,-.35]});
 mini(A,790,1600,.62,'fuba',{t,g:t*4.5,...d});A.texto('MINI FUBÁ',540,440,165*A.quica((t-.9)/.6),'#ffd23f')}},
// 13. dança e a corda acaba: todo mundo para junto
{quem:'narrador',fala:'Vamos dançar igual a ele!',min:4.4,sons:[['plim',.1],['tum',.45],['tum',.9],['tum',1.35],['tum',1.8],['tum',2.25],['tum',2.7]],desenha(A,t,e){A.fundo('quarto',t);const v=t<3?1:Math.max(0,1-(t-3)/1.2),tt=t<3?t:3+(1-v*v)*.6,d=danca(tt,1);if(t<3)A.confete(t,30);
 const pr=t>4.2;['fuba','pipa','jaja'].forEach((n,i)=>A.personagem(n,[180,540,900][i],[1540,1440,1540][i],.8,{t,...d,pulo:d.pulo*(v>.02?1:.0),emocao:pr?'surpreso':'feliz',olharY:pr?.7:.2,olharX:[.6,0,-.6][i]}));
 mini(A,540,1740,.55,'fuba',{t:tt,g:tt*4.5,...d,pulo:d.pulo*v})}},
{quem:'jaja',fala:'Acabou a corda dele!',min:4,sons:[['pop',1.7],['pop',2],['pop',2.3],['plim',2.6],['boing',2.7]],desenha(A,t,e){A.fundo('quarto',t);const g=t<1.6?0:t<2.6?(t-1.6)*9:9+(t-2.6)*5,v=t>2.7?1:0,d=danca(t-2.7,v),par=[-.75,-.25];
 A.personagem('pipa',250,1500,.95,{t,emocao:v?'rindo':'feliz',olharX:.8,olharY:.3,braco:v?d.braco:par,giro:d.giro,pulo:d.pulo});
 A.personagem('jaja',868,1665,.95,{t,boca:e.boca,olharX:-.7,olharY:.6,braco:v?d.braco:[t>1.5&&t<2.7?1.22+S(t*18)*.12:.5,.6],giro:v?d.giro:t>1.5?-.05:0,pulo:d.pulo});
 mini(A,540,1740,.68,'fuba',{t,g,...d,braco:v?d.braco:par})}},
// 15. fecho: a caixa grande pula de novo
{quem:'fuba',fala:'A caixa grande pulou de novo!',min:3.3,sons:[['tum',.35],['tum',.7],['tum',1.05],['boing',1.6],['tum',1.95],['tum',2.3],['tum',2.65]],desenha(A,t,e){A.fundo('quarto',t);const p=pulos(t,60);turma(A,t,{quem:'fuba',boca:e.boca,emo:'surpreso',braco:-.4,fuba:{emocao:'feliz',braco:[.5,-.3]}});presente(A,BX,BY,1,G,{pulo:p,rot:p?treme(t):0,aberta:true});}},
{quem:'pipa',fala:'Agora tem a turma toda!',min:4,sons:[['vup',.05],['pop',.3],['pop',.6],['plim',1.1]],desenha(A,t,e){A.fundo('quarto',t);A.confete(t);turma(A,t,{py:1350,quem:'pipa',boca:e.boca,emo:'rindo',braco:-.9,pula:true,pipa:{emocao:'feliz'}});const d=danca(t,1),ks=[A.clamp((t-.2)/.7),1,A.clamp((t-.5)/.7)],um=(n,i)=>{const k=ks[i];if(k>0)mini(A,540+(i-1)*285*k,(i===1?1760:A.lerp(1560,1760,k))-(k<1?S(k*PI)*230:0),.46*(i===1?1:.45+.55*k),n,{t:t+i*.3,g:t*4.5,...d,pulo:k<1?0:d.pulo})};
 const T3=['jaja','fuba','pipa'];presente(A,540,1640,.85,G,{aberta:true,dentro:()=>A.grupo(0,0,1/.85,0,()=>A.grupo(-540,-1640,1,0,()=>T3.forEach((n,i)=>i!==1&&ks[i]<.4&&um(n,i))))});T3.forEach((n,i)=>(i===1||ks[i]>=.4)&&um(n,i));if(t>1.9)A.texto('FIM!',540,430,200*A.quica((t-1.9)/.6),'#ffd23f')}}]};
