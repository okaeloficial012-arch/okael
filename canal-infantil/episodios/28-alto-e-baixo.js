// Alto e baixo: a gaivota Gigi voa alto, o siri Tito anda baixo. Um quer o lugar do outro, e um montinho de areia resolve.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const traco=(c,cor,w)=>{c.strokeStyle=cor;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke()};
function olho(A,x,y,r,o){const c=A.c;if(o.emocao==='rindo'||((o.t||0)+.6)%3.3<.13){c.beginPath();c.arc(x,y+r*.3,r*.75,PI,2*PI);traco(c,L,9);return}const k=o.emocao==='surpreso'?1.2:1;A.circulo(x,y,r*k,'#fff',7);A.circulo(x+(o.olharX||0)*r*.38,y+(o.olharY||0)*r*.38,r*.56,L,0);A.circulo(x+(o.olharX||0)*r*.38-r*.2,y+(o.olharY||0)*r*.38-r*.22,r*.2,'#fff',0)}
const bocao=(A,y,w,o)=>{const c=A.c,q=o.boca||0;c.beginPath();if(q>.08||o.emocao==='rindo'){const h=12+Math.max(q,.3)*w*.7;c.moveTo(-w/2,y);c.quadraticCurveTo(0,y+8,w/2,y);c.quadraticCurveTo(w*.42,y+h,0,y+h);c.quadraticCurveTo(-w*.42,y+h,-w/2,y);c.closePath();c.fillStyle='#a3324a';c.fill();traco(c,L,8)}else{c.arc(0,y-w*.22,w*.45,PI*.18,PI*.82);traco(c,L,9)}};
// gaivota Gigi. x,y = chão (ou altura do pé quando voa). o.voa: asas abertas; o.senta: 0..1 baixa o corpo na areia; o.asa: ângulo das asas fechadas
function gigi(A,x,y,s,o={}){const c=A.c,t=o.t||0,v=o.voa,f=o.senta||0,resp=1+S(t*3)*.012;if(!v){c.save();c.globalAlpha=.18;A.elipse(x,y+6,170*s,28*s,'#000',0);c.restore()}
 A.grupo(x,y-(o.pulo||0),[s*(1+f*.04)/resp,s*resp],o.giro||0,()=>{const by=f*78;
  if(v)for(const d of[-1,1])A.grupo(d*38,-95,1,d*-.15+S(t*5+d)*.12,()=>{A.linha([[0,0],[0,50]],L,20);A.linha([[0,0],[0,50]],'#ff9f2e',9);A.elipse(d*8,56,26,12,'#ff9f2e',7)});
  else for(const d of[-1,1]){const p=o.andar?Math.max(0,S(t*11)*d)*26:0;A.linha([[d*46,-95],[d*50,-16-p]],L,22);A.linha([[d*46,-95],[d*50,-16-p]],'#ff9f2e',10);A.elipse(d*(62+f*50),-12-p,42,15,'#ff9f2e',7)}
  A.grupo(0,by,1,0,()=>{
   if(v){const a=S(t*(o.ritmo||7));for(const d of[-1,1])A.grupo(d*92,-255,[d,1],0,()=>{const ty=-150-a*150;const p=()=>{c.beginPath();c.moveTo(-20,-45);c.quadraticCurveTo(110,-120-a*70,268,ty);c.quadraticCurveTo(230,ty+88+a*20,140,ty*.35+62);c.quadraticCurveTo(70,58,-20,58);c.closePath()};p();c.fillStyle='#aebfd6';c.fill();c.save();c.clip();c.beginPath();c.moveTo(196,ty-90);c.lineTo(330,ty-120);c.lineTo(330,ty+160);c.lineTo(196,ty+130);c.closePath();c.fillStyle='#4a5273';c.fill();c.restore();p();traco(c,L,9)})}
   A.elipse(0,-205,132,150,'#fff');A.elipse(0,-180,88,104,'#eef4fb',0);for(const[a,b]of[[-28,-190],[22,-165],[-8,-130]])A.linha([[a-13,b],[a,b+11],[a+13,b]],'#cbd8e8',7);
   if(!v)for(const d of[-1,1])A.grupo(d*112,-275,1,d*(o.asa??1.2),()=>{A.elipse(d*66,0,82,34,'#aebfd6');A.elipse(d*122,0,24,17,'#4a5273',0)});
   A.linha([[-14,-520],[-22,-552]],L,10);A.linha([[4,-522],[8,-560]],L,10);
   A.circulo(0,-410,122,'#fff');olho(A,-52,-430,32,o);olho(A,52,-430,32,o);A.elipse(-88,-378,24,15,'#ff9d9d',0);A.elipse(88,-378,24,15,'#ff9d9d',0);
   const q=o.boca||0,h=q>.08?q*52:o.emocao==='rindo'?20:0;if(h>4){c.beginPath();c.moveTo(-34,-368);c.quadraticCurveTo(0,-330+h*1.5,34,-368);c.closePath();c.fillStyle='#d9541e';c.fill();traco(c,L,8)}
   c.beginPath();c.moveTo(-50,-385);c.quadraticCurveTo(0,-428,50,-385);c.quadraticCurveTo(26,-350,0,-326);c.quadraticCurveTo(-26,-350,-50,-385);c.closePath();c.fillStyle='#ffc93c';c.fill();traco(c,L,8);A.circulo(0,-347,8,'#ff5d4a',0)})})}
// siri Tito. garras: -1 (para cima) .. 1 (para baixo)
function tito(A,x,y,s,o={}){const c=A.c,t=o.t||0,g=o.garras??-.2,an=o.andar?1:.12,resp=1+S(t*3.3)*.015;if(!o.semSombra){c.save();c.globalAlpha=.18;A.elipse(x,y+6,200*s*(1-cl((o.pulo||0)/600)),26*s,'#000',0);c.restore()}
 A.grupo(x,y-(o.pulo||0),[s/resp,s*resp],o.giro||0,()=>{
  for(const d of[-1,1])for(let i=0;i<3;i++){const w=S(t*16+i*2+(d>0?1:0))*16*an,p=[[d*(95-i*8),-70+i*8],[d*(185-i*34),-88+i*18+w*.4],[d*(212-i*42)+w,-4]];A.linha(p,L,27);A.linha(p,'#e8553a',12)}
  for(const d of[-1,1]){const a=g+S(t*4+d)*.05,ax=d*128,ay=-120,hx=ax+d*C(a)*98,hy=ay+S(a)*105-20;c.beginPath();c.moveTo(ax,ay);c.quadraticCurveTo(ax+d*60,ay+20,hx,hy);traco(c,L,38);traco(c,'#ff7355',20);
   A.grupo(hx,hy,[d,1],a*.6-.5,()=>{const ab=.24+.2*S(t*6+d);for(const q of[-1,1])A.grupo(0,0,1,q*ab,()=>{c.beginPath();c.moveTo(-26,q*4);c.quadraticCurveTo(-6,q*66,80,q*22);c.quadraticCurveTo(40,q*14,26,0);c.closePath();c.fillStyle='#ff7355';c.fill();traco(c,L,8)});A.circulo(-6,0,27,'#ff7355',0)})}
  for(const d of[-1,1]){A.linha([[d*50,-165],[d*56,-232]],L,28);A.linha([[d*50,-165],[d*56,-232]],'#ff7355',12)}
  c.beginPath();c.moveTo(-160,-120);c.bezierCurveTo(-150,-215,150,-215,160,-120);c.bezierCurveTo(150,-20,-150,-20,-160,-120);c.closePath();c.fillStyle='#ff7355';c.fill();traco(c,L,9);A.elipse(0,-72,92,24,'#ffb394',0);for(const[a,b,r]of[[-104,-140,11],[-82,-162,7],[104,-140,11],[82,-162,7]])A.circulo(a,b,r,'#ffa287',0);
  if(o.emocao==='rindo'||(t+.6)%3.3<.13)for(const d of[-1,1])A.circulo(d*58,-252,37,'#ff7355',8);olho(A,-58,-252,37,o);olho(A,58,-252,37,o);A.elipse(-92,-108,24,15,'#ff9fae',0);A.elipse(92,-108,24,15,'#ff9fae',0);bocao(A,-122,74,o)})}
// montinho de areia: base em y, altura h
function monte(A,x,y,h,l=300){if(h<3)return;const c=A.c;c.save();c.globalAlpha=.15;A.elipse(x,y+4,l*1.06,30,'#000',0);c.restore();const p=()=>{c.beginPath();c.moveTo(x-l,y);c.bezierCurveTo(x-l*.72,y-h*.12,x-l*.68,y-h,x-l*.36,y-h);c.lineTo(x+l*.36,y-h);c.bezierCurveTo(x+l*.68,y-h,x+l*.72,y-h*.12,x+l,y);c.quadraticCurveTo(x,y+34,x-l,y);c.closePath()};p();c.fillStyle='#f0be6a';c.fill();c.save();p();c.clip();A.elipse(x-l*.1,y-h*.2,l*.62,h*.16,'#f7cf87',0,-.08);for(let i=0;i<16;i++)A.circulo(x-l*.7+(i*97)%(l*1.4),y-h*.9+(i*61)%(h*.9+1),6,'#d79f4a',0);c.restore();p();traco(c,L,10)}
function concha(A,x,y,s,rot=0){A.grupo(x,y,s,rot,()=>{const c=A.c;c.beginPath();c.moveTo(-22,0);c.bezierCurveTo(-100,-40,-70,-120,0,-122);c.bezierCurveTo(70,-120,100,-40,22,0);c.closePath();c.fillStyle='#ffb3cf';c.fill();traco(c,L,9);for(const q of[-38,-13,13,38])A.linha([[q*.35,-14],[q,-94]],'#ee82ab',7);A.caixa(-26,-12,52,20,8,'#ff93ba',8)})}
function pa(A,x,y,s,rot){A.grupo(x,y,s,rot,()=>{A.caixa(-9,-120,18,120,8,'#3ec1f3',8);A.caixa(-32,-138,64,24,11,'#3ec1f3',8);const c=A.c;c.beginPath();c.moveTo(-36,-6);c.lineTo(36,-6);c.lineTo(34,46);c.quadraticCurveTo(0,92,-34,46);c.closePath();c.fillStyle='#ffd23f';c.fill();traco(c,L,9)})}
function barco(A,x,y,s,t){A.grupo(x,y+S(t*2)*5,s,S(t*2)*.05,()=>{A.linha([[0,-20],[0,-190]],L,10);A.poli([[10,-185],[105,-45],[10,-45]],'#fff',8);A.poli([[-10,-160],[-72,-45],[-10,-45]],'#ff8fb8',8);A.poli([[-110,-28],[110,-28],[72,28],[-72,28]],'#ff5d73',9)})}
// braços compridos para cima, com as mãos acima da cabeça
const PELE={fuba:'#c98a55',jaja:'#5fcb62',pipa:'#4d568c'};
function bracos(A,n,s,u,t){const c=A.c;A.grupo(0,0,s,0,()=>{for(const d of[-1,1]){const w=S(t*8+d)*10*u,p=()=>{c.beginPath();c.moveTo(d*122,-238);c.quadraticCurveTo(d*A.lerp(190,272,u),A.lerp(-215,-380,u),d*A.lerp(245,222,u)+w,A.lerp(-190,-690,u))};p();traco(c,L,66);p();traco(c,PELE[n],48)}})}
const T3=[['jaja',195,0],['fuba',540,20],['pipa',862,0]];
// turma imitando: k de -1 (abaixado) a 1 (esticado, na ponta dos pés)
function turma(A,t,e,k,quem,y=1660,s=.84,o={}){T3.forEach(([n,x,d],i)=>{const up=Math.max(0,k),dn=Math.max(0,-k),q=n===quem;A.grupo(x,y+d,[1-up*.05+dn*.09,1+up*.07-dn*.3],0,()=>{if(up>.1&&n==='pipa')bracos(A,n,s,up,t+i);A.personagem(n,0,0,s,{t:t+i,boca:q?e.boca:0,emocao:q&&e.falando?'feliz':abs(k)>.7?'rindo':'feliz',braco:k>=0?A.lerp(.7,-1.12,up):A.lerp(.7,1.05,dn),olharY:k>0?-.6:k<0?.5:0,...o});if(up>.1&&n!=='pipa')bracos(A,n,s,up,t+i)})})}
const mar=(A,t)=>{A.fundo('praia',t);barco(A,(150+t*12)%1200,1105,.55,t)};
const alto=(A,t,y=420)=>{if(t>0)A.texto('ALTO!',540,A.lerp(900,y,A.quica(t/.8)),200*cl(t/.15,.05),'#ffe45e')};
const baixo=(A,t,y=900)=>{if(t>0)A.texto('BAIXO!',540,A.lerp(420,y,A.suave(t/.45)),200*cl(t/.15,.05),'#ff9d7a')};
const dv=(e,pausa)=>e.dur-pausa-.15;
const pul=(t,l)=>{for(const[a,d,h]of l)if(t>=a&&t<a+d)return h*4*((t-a)/d)*(1-(t-a)/d);return 0};
const MX=660,MY=1690,MH=330;
const cenas=[
// 1. lá em cima e cá embaixo
{quem:'narrador',fala:'Lá no alto, a gaivota. Cá embaixo, o siri!',min:4.1,pausa:.4,sons:[['vup',.05],['plim',.4],['pop',2.65],['pop',2.95],['pop',3.25]],desenha(A,t,e){mar(A,t);const q=A.suave(t/1.1),gx=A.lerp(310,540,q)+S(t*1.3)*60*q;gigi(A,gx,A.lerp(1180,980,q)+S(t*3)*22,.92,{t,voa:1,giro:(1-q)*.18,emocao:'rindo'});const an=t<3.6;tito(A,540+C(t*1.55)*205,1745,1.02,{t,andar:an,garras:-.4+S(t*7)*.3,emocao:t>2?'rindo':'feliz',olharX:-S(t*1.55),olharY:-.3});
 const tb=.15+dv(e,.4)*.56;if(t>.35)A.texto('ALTO',540,345,170*A.quica((t-.35)/.6),'#ffe45e');if(t>tb)A.texto('BAIXO',540,1300,170*A.quica((t-tb)/.6),'#ff9d7a')}},
// 2. braços para cima
{quem:'pipa',fala:'Vamos imitar! Braços para cima!',pausa:2.6,sons:[['pop',.1],['vup',1.5],['boing',3.4],['boing',4.4]],desenha(A,t,e){mar(A,t);const k=A.suave((t-1.45)/.45);gigi(A,540+S(t*1.4)*150,930-k*30+S(t*3)*18,.6,{t,voa:1,emocao:'rindo'});turma(A,t,e,k*(1-.12*(1+C(t*6))/2),'pipa',1660,.68);alto(A,t-1.5,340)}},
// 3. agachando
{quem:'jaja',fala:'Agora abaixe, bem baixinho!',pausa:2.6,sons:[['pop',.1],['vup',.9],['boing',2.9],['boing',3.9]],desenha(A,t,e){mar(A,t);const k=A.suave((t-.9)/.5);turma(A,t,e,A.lerp(.5,-1+.1*(1+C(t*6))/2,k),'jaja',1580,.79);tito(A,540+S(t*2)*260,1815,.72,{t,andar:true,garras:.4,emocao:'rindo'});baixo(A,t-.95)}},
// 4. pergunta 1
{quem:'narrador',fala:'Quem está lá no alto agora?',pausa:2.8,sons:[['pop',.2]],desenha(A,t,e){mar(A,t);gigi(A,540+S(t*1.2)*130,1040+S(t*3)*20,.8,{t,voa:1});turma(A,t,e,0,'',1560,.6,{olharX:S(t*2)*.7});tito(A,540-S(t*1.4)*160,1790,.95,{t,andar:true,olharX:-C(t*1.4)});if(!e.falando&&t>1)A.texto('QUEM É?',540,400,185*(1+S(t*5)*.03),'#ffd23f')}},
// 5. o siri quer subir
{quem:'siri',fala:'A gaivota! Eu também quero subir!',min:4.2,pausa:1.1,sons:[['plim',.2],['boing',1.5],['tum',2.05],['boing',2.4],['tum',2.95],['boing',3.3],['tum',4]],desenha(A,t,e){mar(A,t);gigi(A,300+S(t*1.3)*40,900+S(t*3)*18,.68,{t,voa:1,olharX:.5,olharY:.8,emocao:t<1?'rindo':'feliz'});const p=pul(t,[[1.5,.55,70],[2.4,.55,105],[3.3,.7,150]]);tito(A,600,1690,1.5,{t,boca:e.boca,garras:p>5?-1.15:-.6,pulo:p,olharY:-.9,olharX:-.4,andar:p>5,emocao:p>60?'surpreso':'feliz'})}},
// 6. a gaivota quer ficar baixinha
{quem:'gaivota',fala:'E eu queria ficar bem baixinha!',min:3.8,pausa:1.4,sons:[['vup',.05],['pop',1.2],['pop',1.6],['pop',2],['boing',2.7],['tum',2.95]],desenha(A,t,e){mar(A,t);const an=t>1&&t<2.6,x=500+(an?S((t-1)*3.93)*110:0),f=t<1?0:t<2.6?.45:A.quica((t-2.6)/.6);gigi(A,x,1640,1.3,{t,boca:e.boca,andar:an,senta:f,giro:an?S(t*11)*.09:0,asa:t<1?1.2:.35+S(t*11)*.25*(an?1:.15),olharY:t<1?.6:0,olharX:t>1?.6:0,emocao:t>2.6&&t<3?'surpreso':t>3?'rindo':'feliz'});tito(A,850,1790,.72,{t,andar:an,olharX:-.8,olharY:-.6,emocao:t>2.8?'rindo':'feliz',garras:-.5})}},
// 7. a ideia: o montinho
{quem:'fuba',fala:'Já sei! Um montinho de areia!',min:4,pausa:1,sons:[['plim',.1],['tum',1.3],['tum',2.1],['tum',2.9],['boing',3.6]],desenha(A,t,e){mar(A,t);const n=[1.3,2.1,2.9].reduce((a,q)=>a+A.quica((t-q)/.5)/3,0),h=MH*n,b=t>1&&t<3.4?abs(S((t-1.3)*PI/.8)):0;monte(A,MX,MY,h);tito(A,MX,MY-h+(h>3?6:0),.95,{t,semSombra:h>3,garras:-.4-n*.7,emocao:n>.9?'rindo':n>.02?'surpreso':'feliz',olharX:-.4});
 const fx=215;A.personagem('fuba',fx,1660,.86,{t,boca:e.boca,olharX:.8,olharY:t>1?.4:0,braco:[.6,t<1?-1:-.15+b*.4],emocao:t>3.5?'rindo':'feliz',giro:b*.05});if(t>.9){const q=A.quica((t-.9)/.4);pa(A,445,1505+b*24,.95*q,-.9+b*.5)}if(b>.75)for(let i=0;i<6;i++)A.circulo(MX-250+i*22-b*30,MY-60-i*19-b*30,9+i%3*3,'#f0be6a',5)}},
// 8. o siri lá no alto
{quem:'siri',fala:'Agora eu estou bem alto!',min:3.3,pausa:1,sons:[['plim',.1],['boing',1.6],['boing',2.4]],desenha(A,t,e){A.fundo('praia',t);barco(A,A.lerp(120,330,t/5),1120,.95,t);baleia(A,860,1120,.8,t);monte(A,540,1790,520,440);const p=abs(S(t*4))*34;tito(A,540,1277,1.25,{t,semSombra:true,boca:e.boca,garras:-1.05+S(t*8)*.15,pulo:p,emocao:e.falando?'feliz':'rindo',olharX:S(t*2)*.8});if(t>.9)A.texto('ALTO!',540,430,200*A.quica((t-.9)/.6),'#ffe45e')}},
// 9. a gaivota aqui embaixo
{quem:'gaivota',fala:'Eu estou baixinha! Olha a conchinha!',min:3.9,pausa:.85,sons:[['pop',.2],['pop',2],['boing',2.2],['plim',3.2]],desenha(A,t,e){mar(A,t);const o=t>1.8;gigi(A,360,1700,1.25,{t,boca:e.boca,senta:1.25,asa:1.05,olharX:o?.9:.1,olharY:o?.6:0,giro:o?.05:0,emocao:t>3.6?'rindo':'feliz'});const w=t>2.1?S((t-2.1)*16)*.12*Math.exp(-(t-2.1)*.9):0;if(t>3.1)minhoquinha(A,815,1640,A.quica((t-3.1)/.5),t);concha(A,815,1740,1.55*(1+abs(w)*.4),w);if(o)for(let i=0;i<4;i++)A.estrela(815+C(i*1.57+t)*165,1610+S(i*1.57+t)*175,20+6*S(t*6+i),'#fff27a',t);if(t>.9)A.texto('BAIXO!',540,900,190*A.quica((t-.9)/.6),'#ff9d7a')}},
// 10. pergunta 2: trocaram de lugar
{quem:'narrador',fala:'E agora, quem está no alto?',pausa:2.8,sons:[['pop',.2]],desenha(A,t,e){mar(A,t);juntos(A,t,e,{});if(!e.falando&&t>1)A.texto('QUEM É?',540,420,185*(1+S(t*5)*.03),'#ffd23f')}},
// 11. o siri! e o jogo de subir e descer
{quem:'fuba',fala:'É ele, o siri! Para cima! Agora, para baixo!',pausa:2.6,sons:[['plim',1.65],['vup',2.25],['vup',4.25]],desenha(A,t,e){mar(A,t);const D=dv(e,2.6),a=D*.42,b=D*.81,u=t-D-.3;let k=t<a?0:t<b?A.suave((t-a)/.35):A.lerp(1,-1,A.suave((t-b)/.4)),up=t>=a&&t<b,t0=up?a:b;if(u>0){const i=Math.min(1,Math.floor(u/1.2)),q=u-i*1.2;up=i%2===0;t0=D+.3+i*1.2;k=A.lerp(up?-1:1,up?1:-1,A.suave(q/.35))}turma(A,t,e,k,'fuba',1470,.66);
 monte(A,270,1820,200,230);tito(A,270,1626,.72,{t,semSombra:true,garras:-k*1.1,emocao:'rindo',pulo:Math.max(0,k)*30});gigi(A,800,1815,.56,{t,senta:Math.max(0,-k)*1.1,asa:A.lerp(.9,-1.05,(k+1)/2),emocao:'rindo'});
 if(t>=a){if(up)A.texto('CIMA!',540,A.lerp(620,380,A.suave((t-t0)/.3)),200,'#ffe45e');else A.texto('BAIXO!',540,A.lerp(520,760,A.suave((t-t0)/.3)),200,'#ff9d7a')}}},
// 12. escorrega e os dois se encontram
{quem:'siri',fala:'Ser alto é bom, ser baixo também!',min:4.6,pausa:1.8,sons:[['pop',.2],['vup',2.4],['tum',3.2],['plim',3.3]],desenha(A,t,e){mar(A,t);const f=t>3.3;if(f)A.confete(t,34);juntos(A,t,e,{desce:cl((t-2.4)/.85),festa:f});if(f)A.texto('FIM!',540,420,210*A.quica((t-3.3)/.6),'#ffd23f')}}];
function minhoquinha(A,x,y,k,t){/* tatuíra amiga espiando por trás da concha */A.grupo(x,y-k*95,1,S(t*3)*.08,()=>{for(const d of[-1,1])A.linha([[d*20,-30],[d*42,-74]],L,8);A.elipse(0,0,58,56,'#c9b6e8',8);for(const d of[-1,1]){A.circulo(d*21,-10,14,'#fff',5);A.circulo(d*21-3,-7,7,L,0)}A.c.beginPath();A.c.arc(0,10,14,.2,PI-.2);traco(A.c,L,7)})}
function baleia(A,x,y,s,t){A.grupo(x,y+S(t*1.7)*8,s,0,()=>{const c=A.c;for(const d of[-1,1]){c.beginPath();c.moveTo(-20,-92);c.quadraticCurveTo(-20+d*8,-175-S(t*5)*12,-20+d*52,-150);traco(c,'#fff',12)}c.beginPath();c.moveTo(-135,20);c.bezierCurveTo(-140,-120,70,-125,105,-20);c.quadraticCurveTo(125,-40,118,-88);c.quadraticCurveTo(150,-92,158,-66);c.quadraticCurveTo(190,-88,204,-62);c.quadraticCurveTo(190,-10,150,20);c.closePath();c.fillStyle='#4f7fd6';c.fill();traco(c,L,9);A.circulo(-82,-32,13,'#fff',5);A.circulo(-85,-31,6,L,0);c.beginPath();c.arc(-98,-14,18,.3,1.7);traco(c,L,6);A.elipse(10,24,190,14,'#bdf0ff',0)})}
// siri no montinho, gaivota sentada na areia; no fim a turma chega pelos lados
function juntos(A,t,e,o){const d=o.desce||0,q=d*d*(3-2*d),mx=700,my=1740,H=430,ch=A.suave((t-2.5)/.8);
 if(o.desce!=null&&ch>0)[['jaja',150,-1],['fuba',420,-1],['pipa',830,1]].forEach(([n,x,l],i)=>A.personagem(n,x+l*(1-ch)*750,1390,.58,{t:t+i,andar:ch<1,olharY:.5,emocao:'rindo',braco:-.9+S(t*8+i)*.2,pulo:o.festa?abs(S(t*5+i))*35:0}));
 monte(A,mx,my,H,315);const sx=mx-q*125,sy=my-H+6+(d>0?A.lerp(0,H+85,Math.pow(q,1.3)):0);gigi(A,215,1760,1,{t,senta:1.2,asa:o.festa?1+S(t*9)*.2:1.05,olharX:.7,olharY:o.festa?0:-.7,emocao:o.festa?'rindo':'feliz'});
 tito(A,sx,sy,1,{t,semSombra:d<1,boca:o.desce==null?0:e.boca,garras:d>0?-1.05:-.5+S(t*3)*.2,giro:d>0&&d<1?-.35*S(d*PI):0,emocao:d>0?'rindo':'feliz',olharX:-.4})}
module.exports={titulo:'Alto ou baixo? 🦀',
descricao:'A gaivota voa alto e o siri anda baixo, mas cada um queria estar no lugar do outro! Levante os braços e abaixe junto com a turma para descobrir quem está no alto. Na praia, brinque sempre com um adulto por perto.\n#desenhoinfantil #opostos #turmadofubá',
capa:{texto:'ALTO OU BAIXO?',t:22.6},musica:{bpm:120,tom:60,melodia:[0,4,7,12,null,7,null,4,0,null,-1,0,2,null,null,null,5,9,12,null,9,5,null,2,4,2,0,null,-5,null,0,null],baixo:[0,5,0,7,5,0,7,0]},cenas};
