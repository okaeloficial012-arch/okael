// A Orquestra da Cozinha: panela (1 batida em 2 = TUM TUM), copo de plástico (3 batidas), tampa (1 batida).
// Toda cena dura um número exato de compassos (min), então os sons caem sempre no tempo da música.
const L='#3b2a3f',PI=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs;
const BPM=130,B=60/BPM; // B = 1 tempo; compasso = 4 tempos
const CH=1600;
const bate=(t,hs)=>{let v=0;for(const h of hs){const d=t-h*B;if(d>=0)v=Math.max(v,Math.exp(-d*9));else if(d>-.16)v=Math.max(v,1+d/.16)}return v}; // 1 no instante da batida
const eco=(t,hs,k=6)=>{let v=0;for(const h of hs){const d=t-h*B;if(d>=0)v=Math.max(v,Math.exp(-d*k))}return v};
// ---------- cenário
function cozinha(A,t,noite,pula=0){const c=A.c;c.fillStyle=noite?'#454083':'#fff0cf';c.fillRect(0,0,1080,1400);
 for(let j=0;j<6;j++)for(let i=0;i<8;i++)if((i+j)%2)A.caixa(i*140-20,760+j*110,140,110,0,noite?'#4d4890':'#ffe3b0',0);
 A.caixa(90,215,300,330,22,noite?'#26215c':'#9adcf7');if(noite){A.circulo(285,320,48,'#fff1b8',0);for(const[x,y]of[[140,280],[190,420],[330,460],[150,490],[230,260]])A.circulo(x,y,6,'#fff6c9',0)}else{A.circulo(290,320,46,'#ffd95a',0);c.fillStyle='#fff';for(const[x,y,r]of[[160,440,26],[195,425,34],[232,440,26]]){c.beginPath();c.arc(x,y,r,0,2*PI);c.fill()}}
 A.linha([[240,220],[240,540]],L,9);A.linha([[95,380],[385,380]],L,9);const f=['#ff5d73','#fff'];for(let i=0;i<5;i++){c.beginPath();const x=70+i*68;c.moveTo(x,195);c.lineTo(x+68,195);c.lineTo(x+68,245);c.arc(x+34,245,34,0,PI);c.closePath();c.fillStyle=noite?['#8d3f78','#9d97cf'][i%2]:f[i%2];c.fill();c.strokeStyle=L;c.lineWidth=7;c.stroke()}
 // prateleira com panelinhas e copos de plástico
 const pr=590,h=n=>pula*abs(sin(t/B*PI+n))*22;
 A.caixa(470,pr,560,28,10,noite?'#6d4a7a':'#c98b5e',8);const k=(q,m)=>noite?m:q;
 A.grupo(560,pr-h(0),1,0,()=>{A.caixa(-60,-78,120,78,14,k('#ff9f2e','#9a5f83'),8);A.elipse(0,-80,66,13,k('#ffc06b','#b0759a'),8);A.circulo(0,-100,12,k('#ffd23f','#b99bbb'),7)});
 [['#3ec1f3','#3b6fb8'],['#6bd66b','#4b8f8a'],['#ff5d73','#a34a83']].forEach((q,i)=>A.grupo(695+i*85,pr-h(i+1),1,0,()=>A.poli([[-32,-82],[32,-82],[24,0],[-24,0]],k(...q),8)));
 A.grupo(965,pr-h(2),1,0,()=>{A.caixa(-44,-66,88,66,16,k('#b07cf7','#6b56b8'),8);A.elipse(0,-68,48,10,k('#d3b4ff','#8874cc'),7)});
 // bancada
 A.caixa(-20,1050,1120,46,0,noite?'#6a63a8':'#fff',8);A.caixa(-20,1096,1120,290,0,noite?'#3f5a94':'#7fcfe0',8);for(let i=0;i<4;i++){A.caixa(22+i*265,1124,240,232,16,noite?'#4a69a8':'#a5e3ee',7);A.circulo(i%2?48+i*265:236+i*265,1240,11,noite?'#b99bbb':'#ffd23f',6)}
 c.fillStyle=noite?'#5a3f66':'#e8a76d';c.fillRect(0,1386,1080,540);A.linha([[0,1386],[1080,1386]],L,8);for(let i=0;i<4;i++)A.linha([[0,1480+i*125],[1080,1480+i*125]],noite?'#4d3459':'#d39255',7);for(let j=0;j<5;j++)for(let i=0;i<3;i++){const x=(i*400+j*170)%1120,y=j?1355+j*125:1390;A.linha([[x,y+6],[x,y+118]],noite?'#4d3459':'#d39255',7)}}
// ---------- instrumentos
function colher(A,x,y,rot,s=1){A.grupo(x,y,s,rot,()=>{A.caixa(-18,-10,215,20,10,'#c98b5e',7);A.elipse(212,0,42,29,'#d9a06b',8);A.elipse(214,-3,24,14,'#c08450',0)})}
function banco(A,x,y,w,h){A.linha([[x-w*.7,y+12],[x-w*.8,y+h]],L,32);A.linha([[x+w*.7,y+12],[x+w*.8,y+h]],L,32);A.linha([[x-w*.7,y+12],[x-w*.8,y+h]],'#c98b5e',17);A.linha([[x+w*.7,y+12],[x+w*.8,y+h]],'#c98b5e',17);A.caixa(x-w,y-14,w*2,34,14,'#e0a56c',8)}
// panela virada para baixo, em cima do banquinho; topo em y-120
function panela(A,x,y,am=0){A.grupo(x,y,[1+am*.05,1-am*.08],0,()=>{for(const l of[-1,1]){A.c.beginPath();A.c.ellipse(l*138,-62,30,19,0,0,2*PI);A.c.strokeStyle=L;A.c.lineWidth=28;A.c.stroke();A.c.strokeStyle='#ff9f2e';A.c.lineWidth=12;A.c.stroke()}
 A.caixa(-132,-122,264,122,24,'#ff5d73',9);A.caixa(-140,-24,280,26,12,'#d93c55',8);A.elipse(0,-120,126,24,'#ff8b9b',9);A.elipse(-92,-70,9,26,'rgba(255,255,255,.6)',0,.1)})}
function copo(A,x,y,s=1){A.grupo(x,y,s,0,()=>{A.poli([[-42,-112],[42,-112],[58,0],[-58,0]],'#3ec1f3',9);A.linha([[-50,-24],[50,-24]],'#fff',11);A.linha([[-26,-90],[-32,-48]],'rgba(255,255,255,.65)',10)})}
const rostinho=(A,y,s,o)=>{const c=A.c;for(const l of[-1,1]){if(o.emo==='rindo'||o.emo==='dorme'){c.beginPath();o.emo==='rindo'?c.arc(l*24*s,y+4*s,13*s,PI,2*PI):c.arc(l*24*s,y-4*s,13*s,0,PI);c.strokeStyle=L;c.lineWidth=6*s;c.lineCap='round';c.stroke()}else{A.circulo(l*24*s,y,18*s,'#fff',5*s);A.circulo(l*24*s+(o.ox||0)*5*s,y,10*s,L,0);A.circulo(l*24*s+(o.ox||0)*5*s-3*s,y-4*s,3.5*s,'#fff',0)}}
 c.beginPath();c.arc(0,y+10*s,15*s,PI*.15,PI*.85);c.strokeStyle=L;c.lineWidth=6*s;c.stroke();for(const l of[-1,1])A.elipse(l*44*s,y+18*s,8*s,5*s,'#ff9d9d',0)};
// tampa de frente (na mão)
function tampaFrente(A,x,y,r,rot=0){A.grupo(x,y,r/120,rot,()=>{A.circulo(0,0,120,'#ffd23f',10);A.circulo(0,0,92,'#ffe27a',0);A.circulo(0,0,92,null,6);A.elipse(-52,-52,12,30,'rgba(255,255,255,.8)',0,.75);A.circulo(0,0,30,'#ff5d73',9);A.circulo(-9,-9,8,'rgba(255,255,255,.7)',0)})}
// tampa girando no chão feito moeda. (x,y)=apoio no chão, inc=inclinação, f=fase; a bolinha tem um rostinho
function tampaGira(A,x,y,r,f,inc,o={}){const c=A.c,p=.42,si=sin(inc),ci=cos(inc),nx=si*cos(f),nz=si*sin(f),up=ci*cos(p)-nz*sin(p),dot=ci*sin(p)+nz*cos(p),rot=Math.atan2(nx,up),m=Math.max(.13,abs(dot)),cy=y-r*si*.93-r*.1;
 c.save();c.globalAlpha=.2;A.elipse(x,y+4,r*(.55+.45*ci),r*.2,'#000',0);c.restore();
 const kx=x+nx*r*.34,ky=cy-up*r*.34,bola=()=>{A.linha([[x,cy],[kx,ky]],L,r*.2);A.circulo(kx,ky,r*.36,'#ff5d73',9);A.c.save();A.c.translate(kx,ky);rostinho(A,-r*.05,r/170,o);if(o.coroa)A.poli([[-r*.24,-r*.27],[-r*.3,-r*.58],[-r*.12,-r*.42],[0,-r*.66],[r*.12,-r*.42],[r*.3,-r*.58],[r*.24,-r*.27]],'#ffd23f',7);A.c.restore()};
 const disco=()=>{A.elipse(x-nx*9,cy+up*9,r,r*m,'#d9a21f',9,rot);A.elipse(x,cy,r,r*m,'#ffd23f',9,rot);A.elipse(x,cy,r*.76,r*.76*m,dot>0?'#ffe27a':'#f0bd2e',5,rot)};
 if(dot>0){disco();bola()}else{bola();disco()}}
function ondas(A,x,y,v,cor='#ffd23f',R=150){if(v<.06)return;const d=1-v;for(let i=0;i<8;i++){const a=i*PI/4+PI/8,r=R*(.75+d*.7);A.linha([[x+cos(a)*r,y+sin(a)*r*.8],[x+cos(a)*(r+55*v),y+sin(a)*(r+55*v)*.8]],L,20*v+5);A.linha([[x+cos(a)*r,y+sin(a)*r*.8],[x+cos(a)*(r+55*v),y+sin(a)*(r+55*v)*.8]],cor,11*v+2)}}
function notas(A,t,n=5){for(let i=0;i<n;i++){const k=(t*.35+i/n)%1,x=[95,985,60,1010,120][i%5]+sin(t*2+i)*18,y=1150-k*560;A.c.save();A.c.globalAlpha=A.clamp(Math.min(k*6,(1-k)*5));A.grupo(x,y,.9,sin(t*3+i)*.2,()=>{A.linha([[16,0],[16,-78],[52,-60]],L,20);A.linha([[16,0],[16,-78],[52,-60]],['#ff5d73','#3ec1f3','#6bd66b','#b07cf7','#ff9f2e'][i%5],9);A.elipse(0,0,24,18,['#ff5d73','#3ec1f3','#6bd66b','#b07cf7','#ff9f2e'][i%5],8,-.3)});A.c.restore()}}
// ---------- músicos (v = força da batida 0..1)
const mao=(ox,oy,a,l)=>[l*(ox+122*cos(a)),oy+122*sin(a)];
function fubaPanela(A,x,s,t,v,o={},y=CH){const a=A.lerp(-.55,.2,v),p={t,braco:[a,a],...o};A.personagem('fuba',x,y,s,p);A.grupo(x,y,s,0,()=>{banco(A,0,-62,128,58);panela(A,0,-76,v);for(const l of[-1,1]){const[hx,hy]=mao(130,-235,a,l);A.grupo(hx,hy,[-l,1],0,()=>colher(A,0,0,A.lerp(-1.65,.2,v),.78));A.elipse(hx,hy,29,24,'#c98a55',7)}})}
function jajaCopo(A,x,s,t,v,o={},y=CH){const a=A.lerp(-.5,.12,v),p={t,braco:[.6,a],...o};A.personagem('jaja',x,y,s,p);A.grupo(x,y,s,0,()=>{const[hx,hy]=mao(112,-240,a,1);banco(A,170,-92,115,92);copo(A,hx-52,-106-A.lerp(105,0,v),1);A.elipse(hx-4,-106-A.lerp(105,0,v)-66,34,25,'#5fcb62',8,-.2)})}
function pipaTampa(A,x,s,t,v,tr=0,o={},y=CH){const a=A.lerp(-.2,.3,v),p={t,braco:[.55,a],...o};x+=sin(t*55)*7*tr;A.personagem('pipa',x,y,s,p);A.grupo(x,y,s,0,()=>{tampaFrente(A,-122,-150+sin(t*50)*5*tr,112,sin(t*47)*.05*tr);A.elipse(-222,-178,30,40,'#4d568c',8,-.5);const[hx,hy]=mao(120,-250,a,1);A.grupo(hx,hy,[-1,1],0,()=>colher(A,0,0,A.lerp(-2,.16,v),1.08));A.elipse(hx,hy,29,24,'#4d568c',7)})}
// mãos batendo palma + bolinhas que contam as batidas
function palmas(A,t,hs,y=600){const v=bate(t,hs),d=A.lerp(95,34,v),c=A.c;for(const l of[-1,1])A.grupo(540+l*d,y,[l,1],A.lerp(.32,.06,v),()=>{for(let i=0;i<3;i++)A.grupo(8+i*4,-54+i*3,1,-.12+i*.12,()=>A.caixa(-16+i*13,-78+abs(i-1)*12,32,100,16,'#ffd9a8',8));c.beginPath();c.roundRect(-26,-55,84,112,34);c.fillStyle='#ffd9a8';c.fill();c.strokeStyle=L;c.lineWidth=8;c.stroke();A.caixa(-20,-52,70,60,20,'#ffd9a8',0);A.caixa(-20,50,70,42,12,'#ff5d73',8)});ondas(A,540,y-20,eco(t,hs,7),'#ffd23f',150)}
function conta(A,t,hs,y){hs.forEach((h,i)=>{const on=t>=h*B,x=540+(i-(hs.length-1)/2)*110;A.circulo(x,y,on?38+10*Math.exp(-(t-h*B)*8):30,on?'#6bd66b':'#fff',9);if(on)A.linha([[x-15,y+1],[x-4,y+13],[x+17,y-12]],'#fff',10)})}
// vez de quem toca (hs) e depois vez da criança (cr): a turma para e espera
const vez=(quem,fala,hs,cr,comp,som,toca)=>({quem:'narrador',fala,pausa:0,min:comp*4*B,sons:[...hs.map(h=>[som,h*B]),['plim',comp*4*B-.62]].slice(0,hs.length+(comp>2?1:0)),desenha(A,t,e){cozinha(A,t);const minha=t>(hs.at(-1)+.7)*B,fim=t>(cr.at(-1)+.3)*B;A.caixa(250,462,580,366,46,'#fff',9);toca(A,t,hs,{emocao:fim?'rindo':'feliz',olharY:minha?-.15:0});
 if(minha){A.texto('SUA VEZ!',540,345,160*A.quica((t-(hs.at(-1)+.7)*B)/.4),'#a8f07a',860);palmas(A,t,cr,622);conta(A,t,cr,764)}else{A.texto(hs.length+(hs.length>1?' BATIDAS':' BATIDA'),540,345,160*A.quica(t/.4),'#ffd23f',860);conta(A,t,hs,764);const v=bate(t,hs);som==='tum'?A.grupo(540,675,.95,0,()=>panela(A,0,0,v)):som==='pop'?copo(A,540,665-(1-v)*40,1.15):tampaFrente(A,540+sin(t*50)*6*eco(t,hs,3),600,85)}}});
const c4=n=>n*4*B;
const trio=(A,t,hF,hJ,hP,o={})=>{pipaTampa(A,540,.7,t,bate(t,hP),eco(t,hP,3),o.pipa,CH-190);fubaPanela(A,225,.86,t,bate(t,hF),o.fuba,CH+60);jajaCopo(A,775,.86,t,bate(t,hJ),o.jaja,CH+60)};
const seg=(...bs)=>bs; // tempos
const cenas=[
{quem:'narrador',fala:'A cozinha virou uma orquestra!',pausa:0,min:c4(2),sons:[['tum',0],['pop',B],['pop',1.5*B],['pop',2*B],['plim',3*B],['tum',4*B],['pop',5*B],['pop',5.5*B],['pop',6*B],['plim',7*B]],desenha(A,t,e){cozinha(A,t,0,1);notas(A,t+2);const q=(i)=>({emocao:'rindo',pulo:0});trio(A,t,seg(0,4,8),seg(1,1.5,2,5,5.5,6),seg(3,7),{fuba:q(),jaja:q(),pipa:q()});A.texto('ORQUESTRA!',540,430,165*A.quica((t+.12)/.5),'#ffd23f',860)}},
{quem:'fuba',fala:'Eu toco a panela assim!',pausa:0,min:c4(2),sons:[['tum',4*B],['tum',6*B]],desenha(A,t,e){cozinha(A,t);const h=[4,6];fubaPanela(A,540,1.25,t,bate(t,h),{boca:e.boca,emocao:t>4*B?'rindo':'feliz'});ondas(A,540,CH-250,eco(t,h),'#ffd23f',210);if(t>4*B)A.texto(t>6*B?'TUM, TUM!':'TUM!',540,480,190*A.quica((t-(t>6*B?6:4)*B+.08)/.35),'#ffd23f',860)}},
vez('fuba','Agora bate duas vezes!',[4,6],[8,10],3,'tum',(A,t,h,o)=>{fubaPanela(A,540,1.12,t,bate(t,h),{...o});ondas(A,540,CH-225,eco(t,h),'#ffd23f',190)}),
{quem:'jaja',fala:'Eu toco o copo assim!',pausa:0,min:c4(2),sons:[['pop',4*B],['pop',5*B],['pop',6*B]],desenha(A,t,e){cozinha(A,t);const h=[4,5,6],n=h.filter(q=>t>=q*B).length;jajaCopo(A,480,1.25,t,bate(t,h),{boca:e.boca,emocao:n?'rindo':'feliz'});ondas(A,480+190*1.25,CH-140,eco(t,h),'#8fd8ff',120);if(n)A.texto(Array(n).fill('POC').join(' ')+'!',540,480,180*A.quica((t-h[n-1]*B+.08)/.3),'#8fd8ff',860)}},
vez('jaja','Agora bate três vezes!',[4,5,6],[8,9,10],3,'pop',(A,t,h,o)=>{jajaCopo(A,490,1.12,t,bate(t,h),{...o});ondas(A,490+190*1.12,CH-125,eco(t,h),'#8fd8ff',110)}),
{quem:'pipa',fala:'E eu toco a tampa!',pausa:0,min:c4(2),sons:[['plim',4*B]],desenha(A,t,e){cozinha(A,t);const h=[4];pipaTampa(A,560,1.32,t,bate(t,h),eco(t,h,1.5),{boca:e.boca,emocao:t>4*B?'surpreso':'feliz'});ondas(A,560-160,CH-200,eco(t,h,2.2),'#ffd23f',185);if(t>4*B)A.texto('PLIM!',540+sin(t*50)*7*eco(t,h,1.5),480,210*A.quica((t-4*B+.08)/.35),'#ffd23f',860)}},
vez('pipa','Agora bate uma vez!',[4],[7],2,'plim',(A,t,h,o)=>{pipaTampa(A,560,1.15,t,bate(t,h),eco(t,h,3),{...o});ondas(A,560-140,CH-175,eco(t,h,3),'#ffd23f',165)}),
// a tampa escapa e gira
{quem:'pipa',fala:'A minha tampa escapou!',pausa:0,min:c4(2),sons:[['vup',.05],['plim',.75],['boing',1.5]],desenha(A,t,e){cozinha(A,t);const q=A.clamp(t/.75),r=A.clamp((t-.75)/.6),x=A.lerp(430,540,q)+(t>.75?sin(t*2)*40:0),ox=A.clamp((x-540)/90,-1,1);
 A.personagem('pipa',800,1500,.95,{t,boca:e.boca,emocao:'surpreso',olharX:-.7,olharY:.8,braco:[-.8+sin(t*9)*.2,-.8-sin(t*9)*.2]});A.personagem('fuba',250,1500,.95,{t,emocao:t>.75?'surpreso':'feliz',olharX:.6,olharY:.8,braco:.2});
 if(q<1)tampaFrente(A,x,A.lerp(1420,1590,q*q)-sin(q*PI)*170,130,q*5);else tampaGira(A,x,1730,A.lerp(130,165,r),t*13,.95)}},
{quem:'narrador',fala:'Será que ela vai parar?',pausa:0,min:c4(3),sons:[['boing',.05]],desenha(A,t,e){cozinha(A,t);const k=e.p,f=22+t*13-t*t*.7,inc=A.lerp(.95,.34,A.suave(k*1.1)),x=540+sin(t*2)*40*(1-k);
 for(const[n,px,l]of[['fuba',190,1],['pipa',540,0],['jaja',870,-1]])A.personagem(n,px,1500,n==='pipa'?.84:.9,{t:t+px,emocao:k>.75?'surpreso':'feliz',olharX:l*.7+cos(f)*.3,olharY:.85,braco:.4,giro:l*.07*A.suave(k*1.3)+sin(f)*.025});
 tampaGira(A,x,1740,165,f,inc,{ox:cos(f)});A.texto('VAI PARAR?',540,430,155*A.quica(t/.5),'#ffd23f',860)}},
{quem:'jaja',fala:'Não! Ela quer dançar mais!',pausa:0,min:c4(2),sons:[['vup',.1],['boing',.6],['boing',1.6]],desenha(A,t,e){cozinha(A,t);const inc=A.lerp(.34,1.05,A.quica(t/.7)),f=80+t*17,x=540+sin(t*3.2)*230,pu=abs(sin(t*5))*60;
 for(const[n,px]of[['fuba',190],['pipa',540],['jaja',870]])A.personagem(n,px,1500,n==='pipa'?.84:.9,{t:t+px,boca:n==='jaja'?e.boca:0,emocao:n==='jaja'&&e.falando?'feliz':'rindo',braco:-.7+sin(t*8+px)*.3,pulo:abs(sin(t/B*PI/2+px))*30,olharY:.7});
 tampaGira(A,x,1750-pu,165,f,inc,{emo:'rindo'});for(let i=0;i<3;i++){const k=(t*2+i/3)%1;A.c.save();A.c.globalAlpha=1-k;A.elipse(x,1762,170+k*110,26+k*22,null,9);A.c.restore()}}},
// todos juntos: TUM (1), poc poc poc (2, 2e, 3), PLIM (4)
{quem:'narrador',fala:'Vamos tocar todos juntos!',pausa:0,min:c4(4),sons:[1,2,3].flatMap(k=>[['tum',4*k*B],['pop',(4*k+1)*B],['pop',(4*k+1.5)*B],['pop',(4*k+2)*B],['plim',(4*k+3)*B]]),desenha(A,t,e){cozinha(A,t,0,t>c4(1)?1:0);if(t>c4(1))notas(A,t);const ks=[1,2,3],hF=ks.map(k=>4*k),hJ=ks.flatMap(k=>[4*k+1,4*k+1.5,4*k+2]),hP=ks.map(k=>4*k+3),rir={emocao:e.falando?'feliz':'rindo'};
 A.personagem('pipa',540,CH-150,.74,{t,...rir,braco:[bate(t,hP)*-.9+.2,bate(t,hP)*-.9+.2],pulo:bate(t,hP)*45});fubaPanela(A,215,.84,t,bate(t,hF),rir,CH+10);jajaCopo(A,785,.84,t,bate(t,hJ),rir,CH+10);
 ondas(A,215,CH-150,eco(t,hF),'#ffd23f',140);ondas(A,785+160,CH-85,eco(t,hJ,9),'#8fd8ff',80);ondas(A,540,1690,eco(t,hP),'#ffd23f',200);tampaGira(A,540,1800,150,t*15,.95,{emo:'rindo'});
 if(t<c4(1))A.texto('TODOS JUNTOS!',540,430,140*A.quica(t/.5),'#a8f07a',860);else{const b=(t/B)%4,w=b<1?['TUM!','#ffd23f',0]:b<3?['POC POC POC!','#8fd8ff',1]:['PLIM!','#ff9db0',3];A.texto(w[0],540,430,(w[2]===1?150:200)*A.quica((b-w[2])*B/.3+.15),w[1],860)}}},
{quem:'fuba',fala:'A tampa é a estrela do show!',pausa:0,min:c4(2),sons:[['plim',.1],['boing',1.2],['plim',2.4]],desenha(A,t,e){const c=A.c;cozinha(A,t);c.save();c.globalAlpha=.35;c.beginPath();c.moveTo(430,-20);c.lineTo(650,-20);c.lineTo(900,1640);c.lineTo(180,1640);c.closePath();c.fillStyle='#fff6b8';c.fill();c.restore();A.confete(t+3,34);
 for(const[n,px]of[['fuba',165],['jaja',905]])A.personagem(n,px,1440,.8,{t:t+px,boca:n==='fuba'?e.boca:0,emocao:n==='fuba'&&e.falando?'feliz':'rindo',braco:-.8+sin(t*9)*.25,pulo:abs(sin(t*6+px))*30,olharX:n==='fuba'?.8:-.8});
 A.personagem('pipa',540,1330,.7,{t,emocao:'rindo',braco:-.8-sin(t*9)*.25,pulo:abs(sin(t*6))*30});
 A.elipse(540,1690,330,70,'#b07cf7',10);A.elipse(540,1668,330,66,'#d3b4ff',10);tampaGira(A,540,1680-abs(sin(t*4))*26,205,t*12,.8,{emo:'rindo',coroa:1});
 for(let i=0;i<5;i++)A.estrela(180+i*180,430+(i%2)*85+sin(t*3+i)*12,(48+sin(t*5+i)*6)*A.quica((t-i*.1)/.5),['#ffd23f','#ff9db0','#8fd8ff'][i%3],sin(t*2+i)*.3)}},
// de noite, todos dormem e a tampa continua
{quem:'narrador',fala:'E a tampa girou a noite toda!',pausa:0,min:c4(2)+.6,sons:[['plim',2.55]],desenha(A,t,e){cozinha(A,t,1);for(const[n,px,g]of[['jaja',820,-.09],['pipa',540,.05],['fuba',230,.1]])A.personagem(n,px,1530,n==='pipa'?.84:.92,{t:t*.6+px,emocao:'dormindo',braco:.95,giro:g+sin(t*1.5+px)*.02});
 for(let i=0;i<3;i++){const k=(t*.4+i/3)%1;A.c.save();A.c.globalAlpha=1-k;A.texto('z',690+k*60+i*10,1010-k*230,60+k*60,'#cfe0ff');A.c.restore()}
 tampaGira(A,540+sin(t*1.7)*60,1760,160,t*13,.95,{emo:'rindo'});if(t>2.5)A.texto('FIM!',540,420,210*A.quica((t-2.5)/.5),'#ffd23f')}}];
module.exports={titulo:'A Orquestra da Cozinha 🥁 Bate junto!',
descricao:'O Fubá toca a panela, o Jajá toca o copo de plástico e a Pipa toca a tampa. Bata palmas nas pausas: duas vezes, três vezes, uma vez! Mas a tampa escapa, gira sem parar e vira a estrela do show. Música original da Turma do Fubá.\n#TurmaDoFubá #RitmoInfantil #DesenhoInfantil',
capa:{texto:'',t:3.55},musica:{bpm:BPM,tom:60,melodia:[0,null,7,5,4,null,2,4,7,null,9,7,null,4,2,null,5,null,4,5,9,null,7,null,2,4,null,2,0,null,null,null],baixo:[0,0,7,0,5,0,7,0]},cenas};
