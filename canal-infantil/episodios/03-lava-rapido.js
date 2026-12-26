// O lava-rápido do Jajá: a espuma esconde a cor, e a cada veículo o Jajá fica mais enlameado.
const LAMA='#8b6239',LAMA2='#6f4c2a',LAMA3='#a87b4c',CHAO=1560,CX=560,S=1.12;
const h=i=>{const v=Math.sin(i*127.1+3.7)*43758.5453;return v-Math.floor(v)};
const mancha=(A,x,y,r,i=0)=>{[[0,0,1],[.8,.25,.55],[-.75,.35,.6],[.15,-.7,.5],[-.3,.85,.4]].forEach(([a,b,k])=>A.circulo(x+a*r,y+b*r,r*k,LAMA,0));A.elipse(x-r*.3,y-r*.3,r*.28,r*.16,LAMA3,0,-.5)};
const roda=(A,x,r,g,suja)=>A.grupo(x,-r,1,g,()=>{A.circulo(0,0,r,suja?LAMA2:'#4a4458');A.circulo(0,0,r*.52,suja?LAMA3:'#eef0f5',7);for(let i=0;i<5;i++)A.circulo(Math.cos(i*1.2566)*r*.3,Math.sin(i*1.2566)*r*.3,r*.08,'#4a4458',0)});
const cara=(A,x1,x2,y,my,t,feliz)=>{const c=A.c,p=(t+.8)%2.9<.13;[x1,x2].forEach(x=>{if(p||feliz){c.beginPath();feliz?c.arc(x,y+8,26,Math.PI,Math.PI*2):c.arc(x,y-6,24,0,Math.PI);c.strokeStyle='#3b2a3f';c.lineWidth=10;c.lineCap='round';c.stroke()}
 else{A.circulo(x,y,33,'#fff',7);A.circulo(x+7,y-4,18,'#3b2a3f',0);A.circulo(x,y-12,7,'#fff',0)}});
 c.beginPath();c.arc((x1+x2)/2,my-22,feliz?44:34,Math.PI*.12,Math.PI*.88);if(feliz){c.closePath();c.fillStyle='#a3324a';c.fill()}c.strokeStyle='#3b2a3f';c.lineWidth=9;c.stroke()};
// cada veículo: origem no chão, centro; olhos ficam sempre visíveis
const V={
 carro:{cor:'#f0474f',claro:'#ff7b7b',olhos:[-68,68,-300,-165],alto:400,
  dentro:(x,y)=>y>-235?Math.abs(x)<335:Math.abs(x)<190,
  f(A,cor,cl,vid,suj,g){const c=A.c;c.beginPath();c.moveTo(-235,-215);c.quadraticCurveTo(-195,-400,-120,-400);c.lineTo(115,-400);c.quadraticCurveTo(185,-400,240,-215);c.closePath();c.fillStyle=cor;c.fill();c.strokeStyle='#3b2a3f';c.lineWidth=9;c.lineJoin='round';c.stroke();
   A.caixa(-150,-362,140,122,30,vid,7);A.caixa(8,-362,146,122,30,vid,7);A.caixa(-350,-245,700,170,72,cor);if(!suj)A.caixa(-300,-225,560,22,11,cl,0);A.caixa(300,-205,44,56,20,suj?LAMA3:'#ffe27a',7);A.caixa(-346,-200,28,44,12,suj?LAMA3:'#ffb0a0',7);roda(A,-205,76,g,suj);roda(A,205,76,g,suj)}},
 caminhao:{cor:'#2f86f0',claro:'#7db8ff',olhos:[190,276,-318,-172],alto:460,
  dentro:(x,y)=>x<105?x>-340&&y<-75:x<330&&y>-395,
  f(A,cor,cl,vid,suj,g){A.caixa(-345,-130,680,60,18,suj?LAMA2:'#5d6275');A.caixa(-355,-460,455,355,28,cor);if(!suj)for(let i=0;i<4;i++)A.caixa(-315+i*102,-425,64,285,20,cl,0);
   A.caixa(118,-400,230,305,[50,70,26,26],cor);A.caixa(146,-374,176,128,28,vid,7);A.caixa(310,-160,44,48,16,suj?LAMA3:'#ffe27a',7);[-235,-70,232].forEach(x=>roda(A,x,68,g,suj))}},
 onibus:{cor:'#ffc91f',claro:'#ffe58a',olhos:[118,240,-342,-190],alto:470,
  dentro:(x,y)=>Math.abs(x)<340&&y<-70,
  f(A,cor,cl,vid,suj,g){A.caixa(-360,-475,720,395,68,cor);if(!suj){A.caixa(-300,-452,600,20,10,cl,0);A.caixa(-350,-232,330,24,0,'#f08a24',0)}[-320,-200,-80].forEach(x=>A.caixa(x,-410,104,128,24,vid,7));A.caixa(56,-410,250,136,30,vid,7);A.caixa(318,-190,44,54,18,suj?LAMA3:'#fff6c9',7);A.caixa(-70,-255,86,172,16,suj?LAMA3:'#fff0b8',7);roda(A,-215,72,g,suj);roda(A,205,72,g,suj)}}};
const PT=(()=>{const a=[];let i=0;for(let y=-40;y>-480;y-=58)for(let x=-335;x<=335;x+=66){a.push([x+(h(i)-.5)*34,y+(h(i+90)-.5)*30,50+h(i+40)*20,h(i+300)]);i++}return a})();
const espuma=(A,pts,q,t)=>{const b=pts.map(([x,y,r,o],i)=>[x+Math.sin(t*2+i)*3,y,r*A.quica((q*1.35-o)/.35)]).filter(b=>b[2]>4);
 b.forEach(([x,y,r])=>A.circulo(x,y,r+8,'#7cc7e6',0));b.forEach(([x,y,r])=>A.circulo(x,y,r,'#f4fcff',0));b.forEach(([x,y,r],i)=>{if(i%2)A.circulo(x-r*.25,y-r*.25,r*.42,'#d5f0fb',0);A.circulo(x-r*.35,y-r*.35,r*.16,'#fff',0)})};
// nome, x, sujo, q=quantidade de espuma, g=giro das rodas
const veiculo=(A,nome,x,t,{sujo=false,q=0,g=0,feliz=false,s=S,y=CHAO,pulo=0}={})=>{const v=V[nome];A.c.save();A.c.globalAlpha=.18;A.elipse(x,y+4,390*s,30*s,'#000',0);A.c.restore();
 A.grupo(x,y-pulo,[s,s*(1+Math.sin(t*6)*.008)],0,()=>{v.f(A,sujo?LAMA:v.cor,v.claro,sujo?LAMA3:'#c9f0ff',sujo,g);
  if(sujo){const [a,b,oy]=v.olhos;PT.forEach(([X,Y,r,o],i)=>{if(i%3===0&&Y<-105&&v.dentro(X,Y)&&v.dentro(X+30,Y-35)&&v.dentro(X-30,Y-35)&&!(X>a-90&&X<b+90&&Y<oy+175))A.circulo(X,Y,r*.55,i%2?LAMA2:LAMA3,0)});
   [-250,-60,80].forEach((X,i)=>{if(v.dentro(X,-v.alto+40)){A.circulo(X,-v.alto+4,34-i*4,LAMA);A.caixa(X-46,-v.alto+5,92,38,18,LAMA,0)}})}
  const [a,b,oy,my]=v.olhos;if(q>0)espuma(A,PT.filter(([X,Y])=>v.dentro(X,Y)&&!(X>a-72&&X<b+72&&Y<oy+72&&Y>oy-72)),q,t);
  cara(A,a,b,oy,my,t,feliz)})};
const cenario=(A,t,agua=0)=>{A.fundo('campo',t);A.caixa(-20,1190,1120,760,0,'#d9dfe8');for(let i=0;i<4;i++)A.linha([[0,1290+i*170],[1080,1290+i*170]],'#c3ccd9',7);A.linha([[0,1190],[1080,1190]]);
 [54,1026].forEach(x=>A.caixa(x-30,430,60,790,20,'#fff'));[54,1026].forEach(x=>{for(let i=0;i<5;i++)A.caixa(x-26,560+i*130,52,55,0,'#ff8fa3',0)});
 // escovona giratória
 A.linha([[880,590],[880,1200]],'#8993a8',22);for(let i=0;i<9;i++){const k=Math.sin(t*(agua?14:2)+i*.9)*14;A.caixa(800+k,650+i*56,160,60,30,i%2?'#7de0d0':'#45bfb0',7)}
 A.caixa(24,440,1032,140,44,'#ffd23f');A.texto('LAVA-RÁPIDO',540,514,112,'#fff');
 for(let i=0;i<5;i++)A.caixa(240+i*140,580,46,30,8,'#8993a8',7);
 if(agua)for(let i=0;i<60;i++){const y=620+((t*900+h(i)*820)%820);A.c.globalAlpha=.8*agua;A.elipse(225+(i%5)*140+(h(i+3)-.5)*(40+(y-620)*.16),y,9,24,'#3fb4e6',0)}A.c.globalAlpha=1};
const JX=265,JY=1215,JS=.92;
const LM=[[-62,-175,36],[95,-480,20],[60,-120,34],[-150,-235,24],[48,-235,34],[-135,-498,20],[160,-225,26],[0,-160,44],[-10,-520,24],[-72,-90,34],[-162,-362,20],[158,-365,20],[95,-180,32],[-98,-250,30],[10,-80,38]];
const lamaJaja=(A,n,x=JX,y=JY,s=JS)=>A.grupo(x,y,s,0,()=>LM.slice(0,n).forEach((m,i)=>mancha(A,m[0],m[1],m[2],i)));
const jaja=(A,t,e,n,o={})=>{A.personagem('jaja',JX,JY,JS,{t,boca:e.boca,olharX:.5,olharY:.5,braco:[-.6+Math.sin(t*6)*.2,-.3],...o});lamaJaja(A,n)};
const balde=(A,x,y)=>{A.poli([[x-62,y-110],[x+62,y-110],[x+46,y],[x-46,y]],'#ff8f3f');[[-40,-118,30],[0,-132,36],[38,-116,29]].forEach(([a,b,r])=>A.circulo(x+a,y+b,r,'#f4fcff',6))};
// respingos de lama que voam do veículo até o Jajá
const respingo=(A,t,t0,n=12)=>{const u=(t-t0)/.55;if(u<0||u>1)return;for(let i=0;i<n;i++){const a=h(i)*.3,v=A.clamp(u*1.2-a);if(v>0&&v<1)A.circulo(A.lerp(430+i*22,150+h(i+9)*250,v),A.lerp(1420,930+h(i+5)*170,v)-Math.sin(v*Math.PI)*230,15+h(i+2)*20,LAMA,6)}};
const brilho=(A,t)=>[[130,1130],[960,1110],[350,1010],[900,1500],[180,1480]].forEach(([x,y],i)=>{const r=34*Math.abs(Math.sin(t*3+i*1.3));if(r>9)A.estrela(x,y,r,'#fff6b0',t+i)});
const VELO=.75; // segundos para entrar
const chega=(nome,antes,depois)=>(A,t,e)=>{cenario(A,t);jaja(A,t,e,t>VELO+.45?depois:antes,t>VELO+.1&&t<VELO+1.1?{emocao:'surpreso',braco:-1}:{});
 const p=A.suave(t/VELO),f=t>VELO?Math.exp(-(t-VELO)*5)*Math.sin((t-VELO)*22)*26:0;veiculo(A,nome,A.lerp(-560,CX,p)+f,t,{sujo:true,g:-(1-p)*13});respingo(A,t,VELO-.05)};
const esfrega=(nome,n)=>(A,t,e)=>{cenario(A,t,1);jaja(A,t,e,n,{braco:[-.9+Math.sin(t*13)*.4,-.9-Math.sin(t*13)*.4]});const q=A.clamp(t/1.5);veiculo(A,nome,CX+Math.sin(t*20)*4,t,{sujo:true,q});balde(A,130,1690)};
// espuma já rala: dá para espiar a cor
const pergunta=(nome,n)=>(A,t,e)=>{cenario(A,t);jaja(A,t,e,n,{braco:[.6,-1],olharX:e.falando?0:.6,olharY:e.falando?0:.5});veiculo(A,nome,CX,t,{q:A.lerp(1,.4,A.clamp(e.p*1.8))});balde(A,130,1690);A.texto('QUE COR É?',540,335,150*(1+Math.sin(t*5)*.03),'#fff')};
const juntos=(nome,n)=>(A,t,e)=>t<1.6?esfrega(nome,n)(A,t,e):pergunta(nome,n)(A,t,{...e,p:(t-1.6)/(e.dur-1.6)});
const revela=(nome,n,txt)=>(A,t,e)=>{cenario(A,t);const sai=A.clamp((t-(e.dur-.75))/.75),x=CX+sai*sai*1150;jaja(A,t,e,n,{braco:-.9,emocao:e.falando?'feliz':'rindo'});
 veiculo(A,nome,x,t,{q:A.lerp(.4,0,A.clamp(t/.45)),feliz:true,g:sai*sai*14,pulo:Math.abs(Math.sin(t*6))*28*(1-sai)});if(!sai)brilho(A,t);
 for(let i=0;i<16;i++){const u=t/1.1-h(i)*.2;if(u>0&&u<.8)A.circulo(CX+Math.cos(i*2.4)*(120+u*430),1250+Math.sin(i*2.4)*(80+u*300)-u*160,(18+h(i)*26)*(1-u),'#e6f8ff',5)}
 A.texto(txt,540,335,185*A.quica(t/.5),V[nome].cor,840)};
const PJ=[540,1610,1.15];
const patio=(A,t)=>{cenario(A,t);veiculo(A,'carro',190,t,{s:.36,y:1222,feliz:true});veiculo(A,'onibus',465,t,{s:.36,y:1222,feliz:true})};
const EJ=(()=>{const a=[];let i=0;for(let y=-20;y>-330;y-=52)for(let x=-165;x<=165;x+=55){const k=1-Math.pow(Math.abs(y+175)/210,3)*.45;a.push([x*k+(h(i)-.5)*20,y,40+h(i+7)*14,h(++i+50)])};[[-95,-630],[-45,-655],[5,-672],[55,-655],[100,-628],[25,-715]].forEach(([x,y])=>a.push([x,y,42,h(++i+50)]));return a})();
module.exports={titulo:'O Lava-Rápido do Jajá: que cor está escondida?',
descricao:'Os carros chegam cobertos de lama ao lava-rápido do Jajá! Adivinhe a cor escondida na espuma: vermelho, azul e amarelo. Mas, no fim, quem é que está sujo?',
capa:{texto:'QUE COR É?',t:3.2},musica:{bpm:112,tom:62,melodia:[0,null,4,7,9,7,4,2,0,null,4,7,5,4,2,null],baixo:[0,5,7,0]},cenas:[
{quem:'jaja',fala:'Olha só, que carro sujo!',pausa:.1,sons:[['vup',0],['tum',.75],['pop',1.1]],desenha:chega('carro',0,2)},
{quem:'jaja',fala:'Muita água, muita espuma, vamos esfregar!',pausa:.2,sons:[['pop',.2],['pop',.5],['pop',.8],['pop',1.1],['pop',1.4]],desenha:esfrega('carro',2)},
{quem:'jaja',fala:'Que cor está escondida aqui?',pausa:2.7,sons:[['boing',0]],desenha:pergunta('carro',2)},
{quem:'jaja',fala:'É vermelho! O carro é vermelho!',pausa:.2,sons:[['plim',0]],desenha:revela('carro',2,'VERMELHO')},
{quem:'jaja',fala:'Olha! Chegou um caminhão!',pausa:.1,sons:[['vup',0],['tum',.75],['pop',1.1]],desenha:chega('caminhao',2,6)},
{quem:'jaja',fala:'E agora? Que cor é essa?',pausa:2.7,sons:[['pop',.2],['pop',.5],['pop',.8],['pop',1.1],['pop',1.4]],desenha:juntos('caminhao',6)},
{quem:'jaja',fala:'É azul! O caminhão é azul!',pausa:.2,sons:[['plim',0]],desenha:revela('caminhao',6,'AZUL')},
{quem:'jaja',fala:'Lá vem o ônibus! Quanta lama!',pausa:.1,sons:[['vup',0],['tum',.75],['pop',1.1],['pop',1.2]],desenha:chega('onibus',6,15)},
{quem:'jaja',fala:'Vamos esfregar! Que cor é essa?',pausa:2.7,sons:[['pop',.2],['pop',.5],['pop',.8],['pop',1.1],['pop',1.4]],desenha:juntos('onibus',15)},
{quem:'jaja',fala:'É amarelo! O ônibus é amarelo!',pausa:.2,sons:[['plim',0]],desenha:revela('onibus',15,'AMARELO')},
{quem:'fuba',fala:'Mas alguém ainda está sujo. Você sabe quem é?',pausa:2.6,sons:[['boing',.1]],desenha(A,t,e){patio(A,t);A.personagem('jaja',725,1600,1.05,{t,emocao:'feliz',braco:[.7,.7],olharX:e.falando?-.8:Math.sin(t*3),olharY:0});lamaJaja(A,15,725,1600,1.05);
 A.personagem('fuba',A.lerp(-250,215,A.suave(t/.5)),1770,.82,{t,boca:e.boca,andar:t<.5,olharX:.8,braco:[.7,-.35+Math.sin(t*7)*.12]});A.texto('QUEM ESTÁ SUJO?',540,335,140,'#fff',860)}},
{quem:'jaja',fala:'Sou eu! Que bagunça!',pausa:.2,sons:[['tum',.1],['boing',.5]],desenha(A,t,e){patio(A,t);A.personagem('fuba',215,1770,.82,{t,emocao:'rindo'});const s=1.05*(1+.08*A.quica(t/.4));A.personagem('jaja',725,1600,s,{t,boca:e.boca,emocao:t<.7?'surpreso':'feliz',olharY:t<1?.8:0,braco:[-1,-1]});lamaJaja(A,15,725,1600,s)}},
{quem:'pipa',fala:'Vai para a espuma, Jajá!',pausa:.4,sons:[['vup',0],['pop',.4],['pop',.6],['pop',.8],['pop',1],['pop',1.3]],desenha(A,t,e){cenario(A,t,1);A.personagem('jaja',...PJ,{t,emocao:'rindo',braco:[-.7+Math.sin(t*14)*.4,-.7-Math.sin(t*14)*.4]});if(t<1.4)lamaJaja(A,15,...PJ);A.grupo(...PJ,0,()=>espuma(A,EJ,A.clamp(t/1.4),t));
 A.personagem('pipa',A.lerp(1300,900,A.suave(t/.4)),1740,.72,{t,boca:e.boca,vira:true,braco:[.6,-.5+Math.sin(t*14)*.4]});A.personagem('fuba',165,1740,.66,{t,emocao:'rindo',braco:[.6,-.5+Math.sin(t*14)*.4]})}},
{quem:'jaja',fala:'Eu sou verde! Verde e cheiroso!',pausa:.8,sons:[['plim',0],['boing',.6],['plim',2.4]],desenha(A,t,e){cenario(A,t);A.confete(t,34);A.personagem('jaja',...PJ,{t,boca:e.boca,emocao:e.falando?'feliz':'rindo',braco:-1,pulo:Math.abs(Math.sin(t*5))*50});const q=.95-t/.5;if(q>0)A.grupo(...PJ,0,()=>espuma(A,EJ,q,t));
 A.personagem('pipa',900,1740,.72,{t,emocao:'rindo',vira:true,pulo:Math.abs(Math.sin(t*5+1))*40});A.personagem('fuba',165,1740,.66,{t,emocao:'rindo',pulo:Math.abs(Math.sin(t*5+2))*40});A.texto('VERDE',540,335,190*A.quica(t/.5),'#6fe070')}}]};
