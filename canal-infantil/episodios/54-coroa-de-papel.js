// A coroa de papel: quem usa manda numa dança por um minuto. Fubá: bater os pés. Pipa: girar devagar. Jajá: mexer a barriga.
// O vento leva a coroa até a galinha que dormia no fardo desde o começo; ela manda todos para o ninho, e o pintinho nasce com uma coroa de casca de ovo.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,p)=>a+(b-a)*p,su=p=>{p=cl(p);return p*p*(3-2*p)},mod=(v,n)=>((v%n)+n)%n;
const tr=(c,cor,w)=>{c.strokeStyle=cor;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke()};
const TX=(A,s,t,t0,k='#ffd23f',tam=170,y=400)=>{if(t>=t0)A.texto(s,540,y,tam*A.quica((t-t0)/.4),k)};
const PG=(A,s,t,e,tam=170,k='#ffd23f',y=400)=>{if(!e.falando&&t>1)A.texto(s,540,y,tam*(1+S(t*6.283)*.03),k)};
const cam=(A,cx,cy,z,fn)=>A.grupo(540,960,z,0,()=>{const m=540/z,n=960/z;A.c.translate(-cl(cx,m,1080-m),-cl(cy,n,1920-n));fn()});
// ---- a coroa: papel amarelo recortado, corações de giz de cera e fita colante. origem no meio da base
function coroa(A,x,y,s,rot=0){const c=A.c;A.grupo(x,y,s,rot,()=>{A.elipse(0,-52,112,20,'#dba21d',8);
 c.beginPath();c.moveTo(-116,-52);c.lineTo(-124,-128);c.lineTo(-62,-76);c.lineTo(-42,-146);c.lineTo(0,-80);c.lineTo(42,-146);c.lineTo(62,-76);c.lineTo(124,-128);c.lineTo(116,-2);c.quadraticCurveTo(0,30,-116,-2);c.closePath();c.fillStyle='#ffd94a';c.fill();tr(c,L,10);
 c.beginPath();c.moveTo(-106,-30);c.quadraticCurveTo(0,-2,106,-30);tr(c,'#ff7d8b',9);
 for(const[a,b,k]of[[-124,-132,'#63c0f5'],[-42,-150,'#ff7d8b'],[42,-150,'#7ccf6f'],[124,-132,'#b48cf0']])A.circulo(a,b,15,k,7);
 for(const[a,b]of[[-62,-46],[0,-38],[62,-46]]){c.beginPath();c.moveTo(a,b+15);c.bezierCurveTo(a-28,b-6,a-11,b-24,a,b-8);c.bezierCurveTo(a+11,b-24,a+28,b-6,a,b+15);c.fillStyle='#ff5d73';c.fill()}
 A.grupo(96,-20,1,.5,()=>{c.globalAlpha*=.75;A.caixa(-26,-9,52,18,3,'#fff',0)})})}
// ---- turma, com coroa que acompanha a cabeça
const TOPO={fuba:-572,jaja:-630,pipa:-556},OMB={fuba:[130,235,'#c98a55'],jaja:[112,240,'#5fcb62'],pipa:[120,250,'#4d568c']};
const cabeca=(n,x,y,s,o={})=>{const g=o.giro||0,h=TOPO[n]*s;return[x-S(g)*h,y-(o.pulo||0)+C(g)*h]};
// phi: ângulo do giro no lugar (0 = de frente)
function pers(A,n,x,y,s,o={}){const phi=o.phi||0,k=C(phi),w=.55+.45*abs(k),mao=()=>{for(const m of o.maos||[]){const[a,h,q]=OMB[n],p=[x+m[0]*a*s,y-(o.pulo||0)-h*s],W=48*s,g=Math.atan2(m[2]-p[1],m[1]-p[0]);A.linha([p,[m[1],m[2]]],L,W+16);A.circulo(m[1],m[2],W*.6,q,8);A.linha([p,[m[1]-C(g)*W*.2,m[2]-S(g)*W*.2]],q,W)}};mao();A.grupo(x,y,[w*(o.lar||1),1/(o.lar||1)],0,()=>{k>=0?A.personagem(n,0,0,s,o):costas(A,n,0,0,s,o)});
 if(o.rei)A.grupo(x,y-(o.pulo||0),[w*(o.lar||1),1/(o.lar||1)],0,()=>A.grupo(0,0,1,o.giro||0,()=>coroa(A,0,TOPO[n]*s,s*1.02,n==='jaja'?.06:0)))}
const corpo=(A,x,y,rx,ry,cor,fn)=>{const c=A.c;A.elipse(x,y,rx,ry,cor);c.save();c.beginPath();c.ellipse(x,y,rx-4,ry-4,0,0,7);c.clip();fn();c.restore();A.elipse(x,y,rx,ry,null)};
const bra=(A,x,y,l,a,cor)=>A.grupo(l*x,y,1,l*a,()=>A.elipse(l*62,0,68,27,cor));
function costas(A,nome,x,y,s,o={}){const t=o.t||0,c=A.c,b=Array.isArray(o.braco)?o.braco:[o.braco??.7,o.braco??.7],r=1+S(t*3)*.012;c.save();c.globalAlpha*=.18;A.elipse(x,y+6,190*s,30*s,'#000',0);c.restore();
 A.grupo(x,y-(o.pulo||0),[s/r,s*r],o.giro||0,()=>{
  if(nome==='fuba'){A.elipse(-75,-20,52,28,'#8a5a3a');A.elipse(75,-20,52,28,'#8a5a3a');corpo(A,0,-190,168,178,'#c98a55',()=>{});A.elipse(0,-46,26,20,'#a86c40',8);bra(A,130,-235,-1,b[0],'#c98a55');bra(A,130,-235,1,b[1],'#c98a55');
   A.circulo(-128,-560,38,'#a86c40');A.circulo(128,-560,38,'#a86c40');A.caixa(-172,-580,344,285,125,'#c98a55');for(const[a,h]of[[-44,22],[0,34],[44,22]])A.linha([[a,-334-h],[a,-334]],'#a86c40',9);A.circulo(0,-600,36,'#ff9f2e',8);A.elipse(-22,-640,24,11,'#58b84b',6,.5)}
  else if(nome==='jaja'){A.elipse(-70,-18,52,27,'#3d9a45');A.elipse(70,-18,52,27,'#3d9a45');corpo(A,0,-185,142,172,'#5fcb62',()=>{});bra(A,112,-240,-1,b[0],'#5fcb62');bra(A,112,-240,1,b[1],'#5fcb62');
   c.beginPath();c.moveTo(-58,-62);c.quadraticCurveTo(-30,-112,40,-98);c.quadraticCurveTo(170,-92,262,-190+S(t*5)*20);c.quadraticCurveTo(270,-20,60,-14);c.quadraticCurveTo(-40,-6,-58,-62);c.closePath();c.fillStyle='#53b956';c.fill();tr(c,L,9);for(const[a,d]of[[60,-88],[125,-98],[186,-124]])A.poli([[a-20,d-6],[a+4,d-38],[a+24,d-10]],'#3d9a45',6);
   A.circulo(-76,-560,56,'#5fcb62');A.circulo(76,-560,56,'#5fcb62');A.caixa(-178,-462,356,142,70,'#5fcb62');A.caixa(-150,-560,300,200,85,'#5fcb62');A.caixa(-140,-430,280,96,48,'#5fcb62',0);for(let i=0;i<4;i++)A.poli([[-26,-500+i*46],[0,-540+i*46],[26,-500+i*46]],'#3d9a45',7)}
  else{for(const l of[-45,45])A.linha([[l,-70],[l,-12]],'#ff9f2e',17);A.elipse(-55,-10,40,15,'#ff9f2e',7);A.elipse(55,-10,40,15,'#ff9f2e',7);corpo(A,0,-225,150,178,'#39406b',()=>{});for(const i of[-1,1,0])A.grupo(i*24,-70,1,-i*.25,()=>A.elipse(0,14,22,48,'#4d568c',7));bra(A,120,-250,-1,b[0],'#4d568c');bra(A,120,-250,1,b[1],'#4d568c');
   A.grupo(-6,0,1,0,()=>{c.beginPath();c.moveTo(60,-450);c.quadraticCurveTo(235,-440,232,-300);c.quadraticCurveTo(205,-345,60,-345);c.closePath();c.fillStyle='#ff9f2e';c.fill();tr(c,L,9);c.beginPath();c.moveTo(165,-424);c.quadraticCurveTo(235,-400,232,-300);c.quadraticCurveTo(205,-341,165,-345);c.closePath();c.fillStyle=L;c.fill()});
   for(let i=-1;i<2;i++)A.elipse(i*26,-565,13,40,'#39406b',7,i*.5);A.circulo(0,-440,136,'#39406b');A.c.beginPath();A.c.arc(0,-440,104,PI*1.12,PI*1.42);tr(A.c,'#5a64a0',12)}})}
// ---- quintal com castelo de caixas de papelão
function quintal(A,t){const c=A.c,g=c.createLinearGradient(0,0,0,1200);g.addColorStop(0,'#86d3f7');g.addColorStop(1,'#fdf6df');c.fillStyle=g;c.fillRect(0,0,1080,1920);
 for(const[x,y,s,v]of[[150,560,.8,10],[820,230,1,8]])A.grupo(mod(t*v+x+160,1400)-160,y,s,0,()=>{c.fillStyle='#fff';c.beginPath();c.arc(-70,10,50,0,7);c.arc(0,-20,70,0,7);c.arc(75,10,52,0,7);c.fill();c.fillRect(-75,5,150,57)});
 const m=(y,h,k,f,w)=>{c.beginPath();c.moveTo(0,1920);for(let x=0;x<=1080;x+=30)c.lineTo(x,y+S(x/w+f)*h);c.lineTo(1080,1920);c.fillStyle=k;c.fill()};m(980,45,'#c3e8a8',1,240);m(1090,16,'#a5dc8b',2,300);
 // cerca
 for(let i=0;i<13;i++)A.poli([[i*90-28,1215],[i*90-28,1030],[i*90,1000],[i*90+28,1030],[i*90+28,1215]],'#fffaf0',6);
 c.fillStyle='#8fd77e';c.fillRect(0,1205,1080,720);
 // castelo
 const K='#dcae74',E='#c08d52',risco=(p,k,w=7)=>A.linha(p,k,w);
 A.caixa(290,820,500,400,6,K,9);for(let i=0;i<5;i++)A.caixa(300+i*102,775,62,58,4,K,8);A.caixa(296,822,488,22,0,K,0);
 for(const x of[165,745]){A.caixa(x,700,170,520,6,'#e6bd87',9);for(let i=0;i<3;i++)A.caixa(x-10+i*66,655,58,60,4,'#e6bd87',8);A.caixa(x+6,702,158,20,0,'#e6bd87',0);risco([[x+85,735],[x+85,1200]],E,5);A.caixa(x+48,790,74,100,36,'#8fdcff',8);risco([[x+85,795],[x+85,885]],'#fff',7);risco([[x+50,842],[x+120,842]],'#fff',7);for(const[a,b]of[[28,960],[110,990],[44,1090],[118,1120]])risco([[x+a,b],[x+a+28,b]],E,6);
  const q=x===165?'#ff7d8b':'#b48cf0',f=S(t*4+x)*10;risco([[x+85,650],[x+85,545]],L,12);c.beginPath();c.moveTo(x+88,548);c.quadraticCurveTo(x+130,540+f,x+172,580+f);c.quadraticCurveTo(x+130,586-f*.4,x+88,612);c.closePath();c.fillStyle=q;c.fill();tr(c,L,7)}
 for(const[a,b]of[[380,900],[640,890],[400,1050],[650,1040]])risco([[a,b],[a+40,b]],E,6);A.grupo(540,900,1,0,()=>A.estrela(0,0,38,'#ff9fc4',S(t)*.1));
 c.beginPath();c.moveTo(445,1220);c.lineTo(445,1060);c.arc(540,1060,95,PI,0);c.lineTo(635,1220);c.closePath();c.fillStyle='#8a5b3a';c.fill();tr(c,L,9);
 A.linha([[-10,1212],[1090,1212]],'#7cc96d',10);
 // tapete vermelho
 A.elipse(540,1610,560,215,'#d9485c',9);A.elipse(540,1600,505,180,'#ff7384',0);c.beginPath();c.ellipse(540,1600,460,155,0,0,7);tr(c,'#ffd23f',10);
 for(let i=0;i<9;i++){const x=(i*227+40)%1080,y=i%2?1868:1300+(i%3)*18;if(i%2===0&&(x<250||x>200&&x<880))continue;for(let k=0;k<5;k++)A.circulo(x+C(k*PI*.4)*13,y+S(k*PI*.4)*13,9,['#fff','#ffb3c7','#ffe27a'][i%3],0);A.circulo(x,y,8,'#ffb020',0)}}
// ampulheta: a = 0 cheia em cima .. 1 vazia
function ampulheta(A,x,y,s,a,rot=0){const c=A.c;A.elipse(x,y+4,80*s,12*s,'rgba(60,80,40,.2)',0);A.grupo(x,y-105*s,s,rot,()=>{const v=()=>{c.beginPath();c.moveTo(-52,-88);c.bezierCurveTo(-52,-30,-9,-22,-9,0);c.bezierCurveTo(-9,22,-52,30,-52,88);c.lineTo(52,88);c.bezierCurveTo(52,30,9,22,9,0);c.bezierCurveTo(9,-22,52,-30,52,-88);c.closePath()};v();c.fillStyle='#e6f8ff';c.fill();c.save();v();c.clip();c.fillStyle='#ffb84d';c.fillRect(-60,lp(-68,0,a),120,-lp(-68,0,a));c.beginPath();c.moveTo(-60,90);c.lineTo(-60,lp(90,58,a));c.quadraticCurveTo(0,lp(88,10,a),60,lp(90,58,a));c.lineTo(60,90);c.fill();if(a<1&&a>0)A.linha([[0,0],[0,80]],'#ffb84d',6);c.restore();v();tr(c,L,8);A.caixa(-70,-108,140,24,10,'#b07cf7',8);A.caixa(-70,84,140,24,10,'#b07cf7',8)})}
const ninho=(A,x,y,s,frente)=>A.grupo(x,y,s,0,()=>{const c=A.c;if(!frente){A.elipse(0,-62,205,52,'#c99636',9);return}c.beginPath();c.moveTo(-205,-62);c.quadraticCurveTo(0,28,205,-62);c.quadraticCurveTo(196,34,96,40);c.lineTo(-96,40);c.quadraticCurveTo(-196,34,-205,-62);c.closePath();c.fillStyle='#f0c65a';c.fill();tr(c,L,9);for(const[a,b,d,f]of[[-160,-20,-60,18],[-100,20,20,4],[-20,26,90,2],[60,20,170,-26],[-60,-2,30,8],[-130,8,-90,26],[100,6,150,8]])A.linha([[a,b],[d,f]],'#c99636',7);for(const[a,b,d,f]of[[-196,-40,-236,-66],[192,-36,236,-52],[-170,8,-214,22],[168,12,210,30]]){A.linha([[a,b],[d,f]],L,17);A.linha([[a,b],[d,f]],'#f0c65a',7)}});
// ---- galinha. origem no fundo do ninho
function galinha(A,x,y,s,o={}){const c=A.c,t=o.t||0,b=o.boca||0,r=1+S(t*2.4)*.014,dorme=o.dorme;ninho(A,x,y,s,0);A.grupo(x,y-(o.pulo||0),[s/r,s*r],o.giro||0,()=>{
 for(const q of[.95,.6,.25])A.grupo(118,-130,1,q,()=>A.elipse(48,-46,30,66,'#ffe6cf',8,.6));
 A.elipse(0,-125,158,122,'#fffaf0');const as=(d,a)=>A.grupo(d*118,-160,1,d*a,()=>{A.elipse(d*24,38,46,72,'#ffe6cf',8,-d*.35)});as(-1,o.asa||0);as(1,o.asa||0);
 for(const[a,d]of[[-28,-352],[4,-368],[34,-350]])A.circulo(a,d,25,'#ff5d6c',8);A.circulo(0,-262,92,'#fffaf0');A.c.fillStyle='#fffaf0';A.c.fillRect(-74,-226,148,60);
 for(const d of[-1,1]){const X=d*42,Y=-278;if(dorme||mod(t,3.1)<.13){c.beginPath();c.arc(X,Y-4,19,.1*PI,.9*PI);tr(c,L,9)}else if(o.ri){c.beginPath();c.arc(X,Y+8,19,PI,2*PI);tr(c,L,9)}else{A.circulo(X,Y,26,'#fff',7);A.circulo(X+(o.olharX||0)*9,Y+(o.olharY||0)*9,15,L,0);A.circulo(X+(o.olharX||0)*9-5,Y-6+(o.olharY||0)*9,5,'#fff',0)}A.elipse(d*66,-238,17,11,'#ff9d9d',0)}
 A.elipse(0,-194,17,24,'#ff5d6c',7);if(b>.08)A.poli([[-20,-232],[20,-232],[0,-206+b*26]],'#d9541e',7);A.poli([[-30,-240],[0,-262],[30,-240],[0,-220]],'#ff9f2e',8);
 if(o.rei)coroa(A,0,-330,.86,-.05)});ninho(A,x,y,s,1);
 if(dorme)for(let i=0;i<3;i++){const u=mod(t*.4+i/3,1);c.save();c.globalAlpha=S(u*PI);A.texto('Z',x+(70+u*60)*s,y-(330+u*150)*s,(40+u*34)*s*1.3,'#fff');c.restore()}}
const FX=895,FY=1290;
const fardo=A=>{A.elipse(FX,FY+4,170,18,'rgba(60,80,40,.2)',0);A.caixa(FX-150,FY-120,300,124,16,'#f4cf6b',9);for(const x of[-75,75])A.linha([[FX+x,FY-114],[FX+x,FY-2]],'#c4722f',11);for(const[a,b]of[[-120,-80],[-30,-90],[20,-40],[100,-70],[-110,-30],[110,-24]])A.linha([[FX+a,FY+b],[FX+a+24,FY+b+6]],'#d6a83f',6)};
const HX=FX,HY=FY-150,HS=.66;
// ovo e pintinho. abre 0..1
function ovo(A,x,y,s,rot=0,o={}){const c=A.c;A.grupo(x,y,s,rot,()=>{if(!o.metade){A.elipse(0,-78,64,80,'#fff6e3',9);for(const[a,b,r]of[[-26,-104,9],[24,-70,11],[-14,-46,8],[22,-122,7]])A.circulo(a,b,r,'#f3c9a0',0);A.elipse(-28,-120,10,18,'#fff',0,.4);if(o.racha)A.linha([[-60,-84],[-36,-100],[-14,-78],[10,-100],[34,-78],[60,-92]],L,7)}
 else{c.beginPath();c.moveTo(-64,-80);c.lineTo(-38,-60);c.lineTo(-14,-84);c.lineTo(12,-60);c.lineTo(38,-84);c.lineTo(64,-74);c.bezierCurveTo(66,26,-66,26,-64,-80);c.closePath();c.fillStyle='#fff6e3';c.fill();tr(c,L,9);A.circulo(20,-34,10,'#f3c9a0',0);A.circulo(-26,-26,8,'#f3c9a0',0)}})}
function pintinho(A,x,y,s,o={}){const c=A.c,t=o.t||0,up=o.sobe??1;A.grupo(x,y,s,0,()=>{A.grupo(0,-70-up*66-(o.pulo||0),1,S(t*5)*.07,()=>{for(const d of[-1,1])A.grupo(d*50,28,1,d*(o.asa||0),()=>A.elipse(d*16,8,26,17,'#ffc928',7));A.circulo(0,0,60,'#ffdf4d',9);for(const d of[-1,1]){if(o.ri||mod(t,2.7)<.12){c.beginPath();c.arc(d*24,-4,11,PI,2*PI);tr(c,L,7)}else{A.circulo(d*24,-8,12,L,0);A.circulo(d*24-4,-12,4,'#fff',0)}A.elipse(d*42,14,10,7,'#ff9d9d',0)}A.poli([[-14,8],[14,8],[0,24]],'#ff8a2b',6);
 // a casca de cima, virada: as pontas parecem uma coroa
 A.grupo(0,-40,1,.05,()=>{c.beginPath();c.moveTo(-52,4);c.lineTo(-60,-52);c.lineTo(-32,-24);c.lineTo(-18,-66);c.lineTo(2,-26);c.lineTo(22,-66);c.lineTo(34,-24);c.lineTo(60,-50);c.lineTo(52,4);c.quadraticCurveTo(0,20,-52,4);c.closePath();c.fillStyle='#fff6e3';c.fill();tr(c,L,8);for(const[a,b]of[[-28,-8],[4,-2],[32,-8]])A.circulo(a,b,6,'#f3c9a0',0)})})});ovo(A,x,y,s,0,{metade:1})}
// ---- cena padrão: rei no centro, dois na frente, galinha dormindo no fardo. cada um: [nome,opções]
const RX=540,RY=1500,RS=.93,LX=195,DX=866,LY=1745,LS=.66;
const base=(A,t,o={})=>{quintal(A,t);ampulheta(A,95,1330,1,o.amp??0,o.vira||0);fardo(A);if(o.gal!==0)galinha(A,HX,HY,HS,{t,dorme:1,...o.gal})};
const raios=(A,x,y,t)=>{const c=A.c;c.save();c.translate(x,y);c.rotate(t*.4);c.globalAlpha=.4;for(let i=0;i<12;i++){c.rotate(PI/6);c.beginPath();c.moveTo(0,0);c.lineTo(-60,-520);c.lineTo(60,-520);c.fillStyle='#fff3a6';c.fill()}c.restore()};
const poeira=(A,x,y,s,u)=>{if(u<0||u>1)return;A.c.save();A.c.globalAlpha=.75*(1-u);for(const d of[-1,1])for(let i=0;i<3;i++)A.circulo(x+d*(80+i*34+u*70)*s,y-(10+i*8+u*26)*s,(20-i*3)*s*(1+u*.5),'#fff',0);A.c.restore()};
// passos no tempo de 0,5 s
const bate=t=>{const f=mod(t,.5)/.5,i=Math.floor(t/.5);return{pulo:S(f*PI)*34,giro:(i%2?1:-1)*S(f*PI)*.09,braco:i%2?[-.2,.7]:[.7,-.2],f}};
const barriga=t=>({lar:1+S(t*4*PI)*.075,giro:S(t*2*PI)*.075,braco:[.95,.95]});
const troca=(A,p0,p1,u)=>{const x=lp(p0[0],p1[0],u),y=lp(p0[1],p1[1],u)-S(u*PI)*150;return[x,y]};
const folhas=(A,t,k=1)=>{for(let i=0;i<9;i++){const x=mod(i*157+t*520,1400)-160,y=520+(i*131)%620+S(t*3+i)*50;A.elipse(x,y,20,10,['#7ccf6f','#ffb84d','#5fbd74'][i%3],5,t*4+i)}for(let i=0;i<4;i++){const x=mod(i*330+t*700,1700)-350,y=600+i*165;A.c.beginPath();A.c.moveTo(x-150,y);A.c.quadraticCurveTo(x-40,y-34,x+40,y);A.c.quadraticCurveTo(x+100,y+22,x+130,y-14);tr(A.c,'rgba(255,255,255,.85)',11)}};
const NX=[190,540,888],NY=1775,NS=.7,FILA=['fuba','jaja','pipa'];
const chocam=(A,t,o)=>FILA.forEach((n,i)=>{const[x,y]=[NX[i],NY],q=o(n,i)||{},u=q.entra??1;ninho(A,x,y,NS,0);const X=lp(q.de?.[0]??x,x,su(u)),Y=lp(q.de?.[1]??y,y,su(u));pers(A,n,X,Y+lp(0,16,u)-(q.sobe||0),.64,{t:t+i*1.1,...q,pulo:(q.pulo||0)+S(cl(u)*PI)*110});if(u>=.95&&!q.semOvo)ovo(A,x,y-22,.76,q.ovo||0,{racha:q.racha});ninho(A,x,y,NS,1)});
const cenas=[
// 1. gancho: o Fubá põe a coroa
{quem:'narrador',fala:'Quem usa a coroa manda na dança!',min:3.4,sons:[['plim',.1],['vup',.9],['pop',1.5],['plim',1.6]],desenha(A,t,e){quintal(A,t);raios(A,540,900,t);ampulheta(A,95,1330,1,0);fardo(A);galinha(A,HX,HY,HS,{t,dorme:1});const k=su((t-.8)/.7),f=t>1.5,p=f?abs(S(t*6))*26:0,h=TOPO.fuba*RS,cy=lp(RY-790,RY+h,k);
 pers(A,'fuba',RX,RY,RS,{t,olharY:f?0:-1,emocao:f?'rindo':'feliz',pulo:p,braco:f?-.6:.7,maos:f?[]:[[-1,RX-128,cy-22],[1,RX+128,cy-22]],rei:f});if(!f)coroa(A,RX,cy,RS*1.02,S(t*7)*.05*(1-k));
 pers(A,'pipa',LX,LY,LS,{t,olharX:.6,olharY:-.8,emocao:f?'rindo':'feliz',pulo:p*.7,braco:f?-.5:.6});pers(A,'jaja',DX,LY,LS,{t:t+1,olharX:-.6,olharY:-.8,emocao:f?'rindo':'feliz',pulo:p*.7,braco:f?-.5:.6})}},
// 2. rei Fubá: bater os pés
{quem:'fuba',fala:'Eu mando bater os pés!',pausa:3,sons:[1,2,3,4,5,6,7,8,9,10].map(i=>['tum',i*.5]),desenha(A,t,e){base(A,t,{amp:cl(t/e.dur*.95)});const q=bate(t),j=!e.falando&&t>1;poeira(A,RX,RY,RS,q.f*1.6);pers(A,'fuba',RX,RY,RS,{t,boca:e.boca,...q,rei:1,olharY:.1});for(const[n,x]of[['pipa',LX],['jaja',DX]]){if(j)poeira(A,x,LY,LS,q.f*1.6);pers(A,n,x,LY,LS,{t:t+x,olharX:j?0:(n==='pipa'?.6:-.6),olharY:j?0:-.7,emocao:j?'rindo':'feliz',...(j?q:{})})}PG(A,'BATA OS PÉS!',t,e,150)}},
// 3. passa a coroa para a Pipa
{quem:'fuba',fala:'Meu minuto acabou! Agora é a Pipa!',min:3.6,pausa:.3,sons:[['plim',.1],['vup',1.5],['pop',2.2],['plim',2.4]],desenha(A,t,e){base(A,t,{amp:t<.5?1:0,vira:t<.8?su((t-.2)/.6)*PI:0});const u=su((t-1.5)/.7);
 pers(A,'fuba',RX,RY,RS,{t,boca:e.boca,olharX:-.6,olharY:.4,rei:u<=0,braco:u>0&&u<1?[-.7,.6]:.6,emocao:'feliz'});pers(A,'pipa',LX,LY,LS,{t:t+1,olharX:u<=0?.6:0,olharY:u<1?-.8:0,emocao:u>=1?'rindo':'feliz',rei:u>=1,braco:u>=1?-.5:.6,pulo:t>2.3?abs(S((t-2.3)*6))*34:0});pers(A,'jaja',DX,LY,LS,{t:t+2,olharX:-.7,olharY:t>2.2?0:-.5,emocao:t>2.4?'rindo':'feliz'});if(u>0&&u<1){const[x,y]=troca(A,cabeca('fuba',RX,RY,RS),cabeca('pipa',LX,LY,LS),u);coroa(A,x,y,lp(RS,LS,u),S(u*PI*2)*.25)}}},
// 4. rainha Pipa: girar devagar
{quem:'pipa',fala:'Eu mando girar bem devagar!',pausa:3.15,sons:[['pop',.1],['vup',2.4],['vup',3.4],['vup',4.4]],desenha(A,t,e){base(A,t,{amp:cl(t/e.dur*.95)});const u=t-(e.dur-3.2),phi=u>0?Math.min(1,u/3.1)*2*PI:0,j=u>0,q={phi:j?phi:0,braco:j?.25:.5,giro:0,pulo:0};pers(A,'pipa',RX,RY,RS,{t,boca:e.boca,...q,phi:j?phi:S(t*3)*.35,rei:1});for(const[n,x]of[['fuba',LX],['jaja',DX]])pers(A,n,x,LY,LS,{t:t+x,olharX:j?0:(n==='fuba'?.6:-.6),olharY:j?0:-.7,...q});PG(A,'GIRE DEVAGAR!',t,e,126)}},
// 5. pergunta: quem falta
{quem:'narrador',fala:'Quem ainda não usou a coroa?',pausa:2.7,sons:[['plim',.1]],desenha(A,t,e){base(A,t,{amp:0});almofada(A,540,1330,t);const h=i=>abs(S(t*3+i*1.05))*16;[['fuba',195,1690],['jaja',535,1760],['pipa',866,1690]].forEach(([n,x,y],i)=>pers(A,n,x,y,.68,{t:t+i,olharX:S(t*1.6+i)*.4,olharY:-.6,pulo:h(i),braco:.6}));PG(A,'QUEM FALTA?',t,e,150)}},
// 6. rei Jajá
{quem:'jaja',fala:'Faltava o grande rei Jajá!',min:2.8,sons:[['plim',.1],['boing',.5],['tum',1.1]],desenha(A,t,e){quintal(A,t);raios(A,540,900,t);ampulheta(A,95,1330,1,0);fardo(A);galinha(A,HX,HY,HS,{t,dorme:1});pers(A,'jaja',RX,RY,RS,{t,boca:e.boca,rei:1,braco:[-.6+S(t*6)*.2,-.6-S(t*6)*.2],pulo:S(cl((t-.3)/.7)*PI)*80,giro:S(t*4)*.03});for(const[n,x]of[['fuba',LX],['pipa',DX]])pers(A,n,x,LY,LS,{t:t+x,olharX:n==='fuba'?.6:-.8,olharY:-.7,emocao:t>1.2?'rindo':'feliz',braco:-.3+S(t*10+x)*.3})}},
// 7. mexer a barriga
{quem:'jaja',fala:'Eu mando mexer a barriga!',pausa:3,sons:[['boing',.3],['boing',2.5],['boing',3.5],['boing',4.5]],desenha(A,t,e){base(A,t,{amp:cl(t/e.dur*.95)});const j=!e.falando&&t>1,q=barriga(t);pers(A,'jaja',RX,RY,RS,{t,boca:e.boca,...q,rei:1});for(const[n,x]of[['fuba',LX],['pipa',DX]])pers(A,n,x,LY,LS,{t:t+x,olharX:j?0:n==='fuba'?.6:-.8,olharY:j?0:-.7,emocao:j?'rindo':'feliz',...(j?q:{})});PG(A,'MEXA A BARRIGA!',t,e,116)}},
// 8. o vento
{quem:'narrador',fala:'O vento levou a coroa embora!',min:3,sons:[['vup',.2],['vup',.7],['vup',1.3],['vup',2]],desenha(A,t,e){base(A,t,{amp:1});const u=su((t-.4)/2.2),v=u>0?u:0,p0=cabeca('jaja',RX,RY,RS),x=lp(p0[0],420,v)+S(v*PI*2)*175,y=lp(p0[1],690,v)-S(v*PI)*150;folhas(A,t);
 pers(A,'jaja',RX,RY,RS,{t,olharX:v>0?cl((x-540)/200,-1,1):0,olharY:v>0?-1:0,rei:v<=0,emocao:v>0?'surpreso':'feliz',braco:v>0?[-.9,-.9]:.7,giro:S(t*4)*.03});for(const[n,q]of[['fuba',LX],['pipa',DX]])pers(A,n,q,LY,LS,{t:t+q,olharX:cl((x-q)/400,-1,1),olharY:-1,emocao:v>0?'surpreso':'feliz',braco:v>0?-.4:.6});if(v>0)coroa(A,x,y,RS,v*PI*2+S(t*5)*.1)}},
// 9. pergunta: onde vai pousar
{quem:'narrador',fala:'Em quem ela vai pousar?',pausa:2.7,sons:[['plim',.1]],desenha(A,t,e){base(A,t,{amp:1});const x=420+S(t*1.7)*230,y=690+S(t*3.4)*36;pers(A,'jaja',RX,RY,RS,{t,olharX:cl((x-540)/220,-1,1),olharY:-1,braco:[-.9,-.9]});for(const[n,q]of[['fuba',LX],['pipa',DX]])pers(A,n,q,LY,LS,{t:t+q,olharX:cl((x-q)/400,-1,1),olharY:-1,braco:-.5});coroa(A,x,y,RS,C(t*1.7)*.28);PG(A,'EM QUEM?',t,e,170,'#ffd23f',420)}},
// 10a. a coroa desce flutuando, de leve, e pousa na galinha, que ainda dorme
{quem:'galinha',min:1.5,sons:[['plim',1.25]],desenha(A,t,e){cam(A,720,1010,1.5,()=>{const u=su(t/1.25);base(A,t,{amp:1});for(const[n,x,y,s]of[['jaja',RX,RY,RS],['fuba',LX,LY,LS],['pipa',DX,LY,LS]])pers(A,n,x,y,s,{t,olharX:n==='pipa'?.2:.8,olharY:-.8});coroa(A,lp(HX-215,HX,u)+S(u*PI*2)*22,lp(700,HY-330*HS,u),lp(RS*.8,HS*.86,u),lp(-.35,-.05,u)+S(u*PI*2)*.14)})}},
// 10. a galinha acorda rainha e manda todos para o ninho
{quem:'galinha',fala:'Eu mando todos para o ninho!',min:3.7,sons:[['pop',.05],['boing',2],['boing',2.25],['boing',2.5]],desenha(A,t,e){const zz=su((t-1.1)/.7),z=1+.5*(1-zz);cam(A,lp(720,540,zz),lp(1010,960,zz),z,()=>{const ok=t>.05,de={fuba:[LX,LY],jaja:[RX,RY],pipa:[DX,LY]};base(A,t,{amp:1,gal:{dorme:!ok,rei:1,boca:e.boca,olharX:ok?-.4:0,asa:ok?-.5-S(t*9)*.35:0,pulo:S(cl((t-.05)/.35)*PI)*20}});
 if(t>1.5)chocam(A,t,(n,i)=>({entra:cl((t-1.75-i*.25)/.5),de:de[n],olharX:n==='jaja'?.4:.5,olharY:-.5,emocao:'feliz'}));else for(const n of['jaja','fuba','pipa'])pers(A,n,...de[n],n==='jaja'?RS:LS,{t,olharX:n==='pipa'?.2:.8,olharY:-.8,emocao:ok&&t<1.35?'surpreso':'feliz'})})}},
// 11. silêncio: a criança fica quietinha
{quem:'galinha',fala:'E agora ninguém faz barulho!',pausa:2.7,sons:[['pop',.1]],desenha(A,t,e){base(A,t,{amp:1,gal:{dorme:0,rei:1,boca:e.boca,olharX:-.5,olharY:.4,asa:e.falando?-.4-S(t*8)*.2:0}});const j=!e.falando&&t>1;chocam(A,t,(n,i)=>({olharX:j?S(t*1.4)*.7:.4,olharY:j?0:-.4,braco:.95,ovo:n==='jaja'&&t>e.dur-1.2?S(t*26)*.09:0}));PG(A,'BEM QUIETINHO',t,e,122,'#bfe8ff')}},
// 12. o ovo mexe
{quem:'narrador',fala:'O ovo mexeu! Quem será?',pausa:2.7,sons:[['tum',.2],['tum',.9],['tum',2.6],['tum',3.4],['pop',4.2]],desenha(A,t,e){const k=su(t/.8);cam(A,540,lp(960,1520,k),lp(1,1.04,k),()=>{base(A,t,{amp:1,gal:{dorme:0,rei:1,olharX:-.8,olharY:.7}});const m=mod(t,1.2)<.75;chocam(A,t,(n,i)=>({olharX:(540-NX[i])/350,olharY:1,braco:n==='jaja'?[-.1,-.1]:.9,emocao:n==='jaja'&&t<1.6?'surpreso':'feliz',ovo:n==='jaja'&&m?S(t*30)*.13:0,racha:n==='jaja'&&t>1.2}))});PG(A,'QUEM É?',t,e,180)}},
// 13. o pintinho já nasce com coroa
{quem:'narrador',fala:'Um pintinho! E já nasceu com coroa!',min:4.6,sons:[['pop',.2],['plim',.3],['boing',1.8],['plim',2.4],['plim',3.5]],desenha(A,t,e){const k=su((t-2.6)/.8);cam(A,540,lp(1520,960,k),lp(1.04,1,k),()=>{quintal(A,t);A.confete(t,34);ampulheta(A,95,1330,1,1);fardo(A);const f=t>.8,p=t>2.6;galinha(A,HX,HY,HS,{t,rei:1,ri:f,asa:f?-.6-S(t*10)*.3:0,pulo:f?abs(S(t*6))*14:0});chocam(A,t,(n,i)=>({olharX:(540-NX[i])/350,olharY:1,braco:f?-.5+S(t*8+i)*.2:-.1,emocao:f?'rindo':'surpreso',pulo:p&&i!==1?abs(S(t*6+i))*20:0,semOvo:n==='jaja',sobe:n==='jaja'?62*su(t/.4):0}));
 pintinho(A,NX[1],NY-22,.84,{t,sobe:A.quica((t-.15)/.5),asa:-.4-S(t*14)*.5,ri:p&&mod(t,1.6)<.7,pulo:p?abs(S(t*7))*8:0});ninho(A,NX[1],NY,NS,1)});TX(A,'FIM!',t,3.5,'#ffd23f',210)}}];
function almofada(A,x,y,t){const c=A.c;A.caixa(x-105,y-90,210,95,14,'#e6bd87',9);A.linha([[x,y-85],[x,y]],'#c08d52',5);c.beginPath();c.moveTo(x-140,y-150);c.quadraticCurveTo(x,y-175,x+140,y-150);c.quadraticCurveTo(x+122,y-115,x+140,y-78);c.quadraticCurveTo(x,y-60,x-140,y-78);c.quadraticCurveTo(x-122,y-115,x-140,y-150);c.closePath();c.fillStyle='#b48cf0';c.fill();tr(c,L,9);coroa(A,x,y-152+S(t*3)*3,.95,0);for(const[i,[a,b]]of[[-190,-330],[185,-300],[0,-390]].entries())A.estrela(x+a,y+b,20*(.7+.3*S(t*4+i*2)),'#fff3a6',t)}
module.exports={titulo:'A coroa de papel: quem manda? 👑',
descricao:'Quem usa a coroa de papel manda por um minuto e inventa uma dança! Bata os pés, gire bem devagar e mexa a barriga com a turma. Mas o vento leva a coroa até alguém que ninguém esperava. Para girar, escolha um lugar livre, com um adulto por perto.\n#desenhoinfantil #dança #turmadofubá',
capa:{texto:'QUEM MANDA?',t:2.2},musica:{bpm:120,tom:60,melodia:[0,null,0,4,7,null,4,null,5,null,5,9,7,null,null,null,4,null,4,5,7,null,9,null,7,5,4,2,0,null,null,null],baixo:[0,7,5,0,0,5,7,0]},cenas};
