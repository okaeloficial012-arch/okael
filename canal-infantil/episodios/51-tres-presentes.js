// Os três presentes: Dia de Reis na casa da Vovó Tita. Cada amigo fez um presente com as próprias mãos (desenho, dança e abraço)
// e a criança descobre de quem é cada um por uma pista. No fim, a Vovó também costurou o dela: uma camiseta para três.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,p)=>a+(b-a)*p,su=p=>{p=cl(p);return p*p*(3-2*p)},mod=(v,n)=>((v%n)+n)%n;
const tr=(c,cor,w)=>{c.strokeStyle=cor;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke()};
const FITA=['#ff5d73','#ffd23f','#3ec1f3','#6bd66b','#b07cf7','#ff9f2e'];
const hop=(t,v=6,h=24)=>abs(S(t*v))*h;
// ---- Vovó Tita, a tartaruga adulta (mesma dos outros episódios)
const V='#7fcdb8';
const chapeu=A=>{const c=A.c;A.elipse(0,-545,222,42,'#ffdf8a');c.beginPath();c.moveTo(-122,-552);c.bezierCurveTo(-118,-690,118,-690,122,-552);c.quadraticCurveTo(0,-528,-122,-552);c.closePath();c.fillStyle='#ffe9a8';c.fill();tr(c,L,9);c.beginPath();c.moveTo(-118,-574);c.quadraticCurveTo(0,-546,118,-574);c.strokeStyle='#ff7aa8';c.lineWidth=26;c.lineCap='butt';c.stroke()};
const casco=A=>{A.elipse(0,-235,198,208,'#a8743f',9);for(let i=0;i<10;i++){const a=i*PI/5+.3;A.elipse(C(a)*172,-235+S(a)*182,20,15,'#c99556',0,a)}};
function vovo(A,x,y,s,o={}){const c=A.c,t=o.t||0,b=Array.isArray(o.braco)?o.braco:[o.braco??.7,o.braco??.7],resp=1+S(t*2.6)*.01;c.save();c.globalAlpha*=.18;A.elipse(x,y+6,205*s,30*s,'#000',0);c.restore();
 A.grupo(x,y-(o.pulo||0),[s,s*resp],o.giro||0,()=>{casco(A);A.elipse(-78,-22,58,30,V);A.elipse(78,-22,58,30,V);A.elipse(0,-205,146,178,'#f6e3a4');for(const q of[-270,-205,-140])A.linha([[-88,q],[88,q]],'#dcc27a',7);A.linha([[0,-320],[0,-60]],'#dcc27a',7);
  for(const i of[0,1]){const d=i?1:-1;A.grupo(d*135,-275,1,d*b[i],()=>A.elipse(d*62,0,72,29,V))}
  for(const d of[-1,1]){A.circulo(d*132,-485,36,'#fff',8);A.circulo(d*146,-440,28,'#fff',8)}A.elipse(0,-445,142,122,V);
  for(const d of[-1,1]){const X=d*56,Y=-458;A.circulo(X,Y,46,'#fff',0);if(o.emocao==='rindo'||t%3.7<.13){c.beginPath();c.arc(X,Y+10,24,PI,2*PI);tr(c,L,10)}else{A.circulo(X+(o.olharX||0)*14,Y+(o.olharY||0)*14,21,L,0);A.circulo(X+(o.olharX||0)*14-7,Y+(o.olharY||0)*14-8,7,'#fff',0)}A.circulo(X,Y,46,null,8);c.beginPath();c.arc(X,Y,46,0,2*PI);tr(c,'#e0559a',11);A.elipse(d*106,-398,22,14,'#ff9d9d',0)}
  A.linha([[-10,-462],[10,-462]],'#e0559a',11);A.elipse(-10,-414,6,5,L,0);A.elipse(10,-414,6,5,L,0);
  const q=o.boca||0;if(q>.08||o.emocao==='rindo'){const h=14+Math.max(q,.25)*46;c.beginPath();c.moveTo(-42,-390);c.quadraticCurveTo(0,-380,42,-390);c.quadraticCurveTo(34,-390+h,0,-390+h);c.quadraticCurveTo(-34,-390+h,-42,-390);c.closePath();c.fillStyle='#a3324a';c.fill();tr(c,L,8)}else{c.beginPath();c.arc(0,-408,34,PI*.18,PI*.82);tr(c,L,9)}chapeu(A)})}
// ---- câmera: [centro x, centro y, zoom]
const cam=(A,[x,y,z],fn)=>A.grupo(540,960,z,0,()=>{A.c.translate(-x,-y);fn()});
const vai=(a,b,k)=>a.map((v,i)=>lp(v,b[i],su(k)));
const TODA=[540,960,1];
// ---- chita: pano florido
const FL=[['#ffd23f','#ff9f2e'],['#fff','#ffd23f'],['#ff9cc8','#fff3a8']];
function florida(A,x,y,r,i){const[a,b]=FL[mod(i,3)];for(const g of[.5,2.6,4.7])A.grupo(x,y,1,g+i,()=>A.elipse(r*1.35,0,r*.55,r*.26,'#3f9d57',0));for(let k=0;k<5;k++)A.circulo(x+C(k*PI*.4+i)*r*.62,y+S(k*PI*.4+i)*r*.62,r*.48,a,0);A.circulo(x,y,r*.36,b,0)}
// caminho() abre o path; recebe o fundo florido recortado
function chita(A,caminho,x0,y0,x1,y1,cor='#e8455f',r=44){const c=A.c;c.save();caminho();c.fillStyle=cor;c.fill();c.clip();let i=0;for(let y=y0+30;y<y1+60;y+=r*2.5,i++)for(let x=x0+(i%2)*r*1.5;x<x1+60;x+=r*3)florida(A,x,y,r,i+((x-x0)/(r*3)|0));c.restore();caminho();tr(c,L,10)}
// ---- terreiro enfeitado com fitas
const fita=(A,x,y,h,cor,t,w=17)=>{const c=A.c;c.beginPath();for(let i=0;i<=8;i++)c.lineTo(x+S(t*2+x*.02+i*.5)*i*1.6,y+h*i/8);tr(c,cor,w)};
const vaso=(A,x,y)=>{for(const[a,b,k]of[[-34,-120,0],[30,-128,1],[0,-168,2]]){A.linha([[x,y-60],[x+a,y+b]],'#3f9d57',9);florida(A,x+a,y+b,30,k)}A.poli([[x-46,y-74],[x+46,y-74],[x+34,y],[x-34,y]],'#d9764a',8);A.caixa(x-54,y-90,108,26,9,'#e88a5c',8)};
function janela(A,x,y){A.caixa(x-85,y,170,200,8,'#7d4a63',9);A.caixa(x-85,y,60,200,6,'#3b8fd8',8);A.caixa(x+25,y,60,200,6,'#3b8fd8',8);for(const d of[-73,37])for(let i=0;i<4;i++)A.linha([[x+d,y+36+i*42],[x+d+36,y+36+i*42]],'#2a70b2',7);A.caixa(x-98,y+196,196,24,8,'#fff',8)}
function terreiro(A,t,o={}){const c=A.c,g=c.createLinearGradient(0,0,0,1300);g.addColorStop(0,'#ffb48a');g.addColorStop(.55,'#ffdca0');g.addColorStop(1,'#fff3cf');c.fillStyle=g;c.fillRect(-60,-60,1200,2040);
 for(const[x,y,s,v]of[[150,270,.95,11],[840,430,.7,8]])A.grupo(mod(x+t*v+160,1400)-160,y,s,0,()=>{c.fillStyle='rgba(255,250,240,.9)';c.beginPath();for(const[a,b,r]of[[-70,10,50],[0,-20,70],[75,10,52]]){c.moveTo(a+r,b);c.arc(a,b,r,0,7)}c.fill();c.fillRect(-75,5,150,57)});
 c.beginPath();c.moveTo(-60,1960);for(let x=-60;x<=1140;x+=30)c.lineTo(x,985+S(x/210+1)*50);c.lineTo(1140,1960);c.fillStyle='#b5d98a';c.fill();
 for(const[x,y,s]of[[30,1010,1],[1060,1000,1.1]]){A.caixa(x-22*s,y-40,44*s,360,14,'#9a6a4c',8);for(const[a,b,r]of[[-85,-90,95],[80,-95,100],[0,-190,115]])A.circulo(x+a*s,y+b*s,r*s,'#5fb667',9);for(const[a,b,r]of[[-85,-90,91],[80,-95,96],[0,-190,111],[0,-90,95]])A.circulo(x+a*s,y+b*s,r*s,'#5fb667',0);for(const[a,b]of[[-90,-60],[70,-60],[-20,-150],[50,-215],[-110,-130]])A.elipse(x+a*s,y+b*s,17,22,'#ffb03b',6)}
 // casa
 A.caixa(150,640,780,700,6,'#fff6e4',10);c.fillStyle='#3b8fd8';c.fillRect(155,1262,770,74);A.linha([[155,1260],[925,1260]],L,7);
 A.poli([[85,668],[190,500],[890,500],[995,668]],'#d9694a',11);for(let i=0;i<4;i++)for(let k=0;k<13;k++){const y=536+i*36,m=(540-(190-(y-500)*.62));const x=540+(k-6)/6.6*m;c.beginPath();c.arc(x,y,24,PI*.12,PI*.88);tr(c,'#b84f35',7)}A.caixa(72,650,936,34,14,'#b84f35',9);
 janela(A,268,880);janela(A,812,880);
 // porta
 A.caixa(428,860,224,480,8,'#5d3d52',10);const p=o.porta??1;if(p<1){const w=212*(1-p);A.caixa(434,866,Math.max(w,14),468,6,'#3b8fd8',8);if(w>90){A.caixa(434+w*.16,900,w*.68,170,8,'#2f7cc0',7);A.caixa(434+w*.16,1110,w*.68,180,8,'#2f7cc0',7);A.circulo(434+w*.88,1092,13,'#ffd23f',6)}}else A.caixa(404,866,30,468,6,'#2f7cc0',8);
 // chão
 c.fillStyle='#eebd8c';c.fillRect(-60,1336,1200,700);A.linha([[-60,1336],[1140,1336]],'#c98f62',9);for(let i=0;i<30;i++){const x=(i*263)%1120-10,y=1375+(i*89)%520;A.elipse(x,y,16+i%3*8,6,i%2?'#e2aa76':'#f8d0a4',0)}
 vaso(A,365,1345);vaso(A,715,1345);
 // fitas do beiral
 for(let i=0;i<19;i++)fita(A,108+i*48,690,74+(i*37)%52,FITA[i%6],t);A.linha([[90,690],[990,690]],L,8);for(let i=0;i<7;i++)florida(A,120+i*140,692,25,i);
 // estandarte da folia, com estrela
 if(o.estandarte!==0){A.linha([[72,790],[72,1400]],L,22);A.linha([[72,790],[72,1400]],'#a9764c',11);A.poli([[8,830],[136,830],[136,1030],[72,990],[8,1030]],'#8a5cd6',8);A.estrela(72,905,42,'#ffd23f',S(t)*.08);A.caixa(-4,814,152,24,10,'#ffd23f',7);for(const[i,x]of[[0,2],[1,18],[2,126],[3,142]])fita(A,x,838,250-abs(72-x),FITA[i],t,11)}
 // pétalas no ar
 for(let i=0;i<10;i++){const y=mod(i*271+t*60,1300)+560,x=(i*197)%1080+S(t*1.3+i)*35;A.elipse(x,y,12,7,FITA[i%6],0,t+i)}}
// ---- varal com prendedores
const varal=(A,y,x0,x1,pr)=>{const c=A.c;c.beginPath();c.moveTo(-60,y-34);c.quadraticCurveTo(540,y+30,1140,y-34);tr(c,L,9);for(const x of pr)A.caixa(x-10,y-30,20,60,7,'#e6b377',7)};
// ---- o desenho do Fubá: a Vovó com uma laranja na cabeça
function desenho(A,x,y,z,rot=0){A.grupo(x,y,z,rot,()=>{const c=A.c;A.caixa(-215,-255,430,510,10,'#fffdf5',10);const g=(p,k,w=13)=>A.linha(p,k,w);
 c.save();c.beginPath();c.rect(-208,-248,416,496);c.clip();A.circulo(-160,-195,42,'#ffd23f',0);for(let i=0;i<7;i++){const a=i*.42-.4;g([[-160+C(a)*58,-195+S(a)*58],[-160+C(a)*86,-195+S(a)*86]],'#ffb020',9)}
 for(let i=0;i<9;i++)g([[-210+i*52,240],[-190+i*52,205],[-172+i*52,240]],'#58b84b',10);
 // corpo e casco
 c.beginPath();c.ellipse(4,112,104,98,0,0,7);c.fillStyle='#d8a06a';c.fill();tr(c,'#8a5c30',11);c.beginPath();c.ellipse(4,118,66,72,.05,0,7);c.fillStyle='#fbeab0';c.fill();
 for(const d of[-1,1]){g([[d*92,72],[d*150,40+d*8]],'#5fbfa4',24);g([[d*44,206],[d*46,222]],'#5fbfa4',30)}
 c.beginPath();c.ellipse(0,-34,82,70,-.04,0,7);c.fillStyle='#8fdcc6';c.fill();tr(c,'#4aa58c',11);
 for(const d of[-1,1]){c.beginPath();c.arc(d*32,-42,25,0,7);c.fillStyle='#fff';c.fill();tr(c,'#e0559a',9);A.circulo(d*32,-42,9,L,0)}c.beginPath();c.arc(0,-22,32,.35,PI-.35);tr(c,'#c9385c',9);
 g([[-128,-92],[128,-98]],'#f2c94c',24);c.beginPath();c.moveTo(-70,-98);c.quadraticCurveTo(-60,-160,0,-158);c.quadraticCurveTo(62,-160,70,-100);c.closePath();c.fillStyle='#ffe28a';c.fill();tr(c,'#f2c94c',10);
 // a pista
 A.circulo(2,-192,40,'#ff8a1f',0);c.beginPath();c.arc(2,-192,40,0,7);tr(c,'#d9650c',9);A.elipse(32,-232,26,11,'#58b84b',0,-.5);
 for(const[a,b]of[[150,-150],[168,-60]]){c.beginPath();c.moveTo(a,b+24);c.bezierCurveTo(a-52,b-14,a-18,b-42,a,b-12);c.bezierCurveTo(a+18,b-42,a+52,b-14,a,b+24);c.fillStyle='#ff5d73';c.fill()}c.restore()})}
const coracao=(A,x,y,r,cor='#ff5d73',lw=8,rot=0)=>A.grupo(x,y,r/50,rot,()=>{const c=A.c;c.beginPath();c.moveTo(0,46);c.bezierCurveTo(-92,-20,-42,-78,0,-30);c.bezierCurveTo(42,-78,92,-20,0,46);c.closePath();c.fillStyle=cor;c.fill();if(lw)tr(c,L,lw);A.elipse(-24,-26,11,7,'rgba(255,255,255,.7)',0,-.6)});
const pena=(A,x,y,z,rot)=>A.grupo(x,y,z,rot,()=>{const c=A.c;c.beginPath();c.moveTo(0,120);c.bezierCurveTo(-78,60,-62,-80,8,-150);c.bezierCurveTo(74,-70,66,60,0,120);c.closePath();c.fillStyle='#4d568c';c.fill();tr(c,L,9);for(let i=0;i<5;i++){A.linha([[0,70-i*36],[-32+i*3,44-i*36]],'#7d87c4',7);A.linha([[0,70-i*36],[34-i*3,44-i*36]],'#7d87c4',7)}A.linha([[0,175],[4,-120]],'#fff3dd',9)});
// carta fechada (com a pena) ou aberta; ab = 0..1
function carta(A,x,y,z,rot,ab=0){A.grupo(x,y,z,rot,()=>{const c=A.c;if(ab>0){const h=300*ab;A.caixa(-190,-120-h,380,h+160,14,'#fffdf5',10);if(ab>.6){coracao(A,0,-275,74*A.quica((ab-.6)/.4));}}
 A.caixa(-235,-150,470,310,18,ab?'#ffc3d6':'#ffb3cb',10);if(ab){A.poli([[-228,-142],[0,40],[228,-142],[228,150],[-228,150]],'#ffb3cb',9)}else A.poli([[-228,-142],[228,-142],[0,42]],'#ffd0df',9);if(!ab)coracao(A,0,30,38)})}
const perg=(A,s,t,e,tam=170,cor='#ffd23f')=>{if(!e.falando&&t>1)A.texto(s,540,340,tam*(1+S(t*5)*.03),cor)};
const TX=(A,s,t,t0,k='#ffd23f',tam=170,y=345)=>{if(t>=t0)A.texto(s,540,y,tam*A.quica((t-t0)/.4),k)};
// a turma enfileirada, disfarçando
const disf=(A,t,y=1700,s=.74)=>{const o=(i)=>({t:t+i*1.1,olharX:S(t*2.2+i*2.1),olharY:-.35,braco:[.95,.95],giro:S(t*2.2+i*2)*.03,pisca:false});A.personagem('fuba',195,y,s,o(0));A.personagem('jaja',520,y,s*.98,o(1));A.personagem('pipa',845,y,s,o(2))};
// ---- pano pendurado: ab = 0 fechado .. 1 puxado para a esquerda
function cortina(A,t,ab=0){const c=A.c,x0=235,x1=lp(850,330,ab),y0=770,y1=1490,n=12;const cam2=()=>{c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y0);for(let i=0;i<=n;i++)c.lineTo(x1+S(t*5+i*.6)*(5+i)*(1-ab*.5),lp(y0,y1,i/n));for(let i=0;i<=n;i++){const u=1-i/n;c.lineTo(lp(x0,x1,u),y1+S(u*PI*8+t*4)*13)}c.closePath()};
 chita(A,cam2,x0,y0,860,y1,'#e8455f',50);for(let i=1;i<6;i++){const x=lp(x0,x1,i/6);c.save();c.globalAlpha=.16;A.linha([[x,y0+20],[x+S(t*3+i)*12,y1-20]],'#5a0f25',16);c.restore()}}
const poste=A=>{for(const x of[205,885]){A.linha([[x,720],[x,1540]],L,30);A.linha([[x,720],[x,1540]],'#a9764c',16);A.circulo(x,712,22,'#ffd23f',8)}A.linha([[205,762],[885,762]],L,12)};
function rabo(A,t){const c=A.c,w=S(t*7)*44;c.beginPath();c.moveTo(770,1430);c.bezierCurveTo(900,1470,985,1400,975+w*.4,1170+w);c.bezierCurveTo(930+w*.3,1240+w*.6,880,1270,770,1260);c.closePath();c.fillStyle='#53b956';c.fill();tr(c,L,11);for(const[x,y,r]of[[858,1262,-.1],[905,1236+w*.3,-.5],[940+w*.2,1200+w*.7,-.8]])A.grupo(x,y,1,r,()=>A.poli([[-24,8],[0,-30],[24,8]],'#3d9a45',7))}
// ---- camiseta para três. d = quanto cada ponta puxa para fora
function trio(A,t,o={}){const c=A.c,s=.7,y=o.y||1650,d=o.d||0,X=[300-d,552,785+d*.8],b=o.boca||{},em=o.emocao||'feliz',P=o.pulo||[0,0,0],g=o.giro||0;
 const br=[1.25,1.25];['jaja','fuba','pipa'].forEach(n=>{const i={fuba:0,jaja:1,pipa:2}[n];A.personagem(n,X[i],y,s,{t:t+i,boca:b[n]||0,emocao:Array.isArray(em)?em[i]:em,braco:br,pulo:P[i],olharX:(o.ox||[0,0,0])[i],olharY:(o.oy||0),giro:g,andar:o.anda,pisca:false})});
 const T=i=>y-P[i]-206,B=i=>y-P[i]-30,xl=X[0]-128,xr=X[2]+112;
 // braços de fora, saindo das mangas
 const aL=o.braco??.1,aR=o.braco??.1;A.grupo(xl+6,T(0)+38,1,-aL,()=>A.elipse(-66,0,50,20,'#c98a55'));A.grupo(xr-6,T(2)+38,1,aR,()=>A.elipse(66,0,50,20,'#4d568c'));
 const f=()=>{c.beginPath();c.moveTo(X[0]-82,T(0));c.quadraticCurveTo(X[0],T(0)+34,X[0]+82,T(0)+2);c.quadraticCurveTo((X[0]+X[1])/2,(T(0)+T(1))/2+16,X[1]-82,T(1));c.quadraticCurveTo(X[1],T(1)+30,X[1]+82,T(1));c.quadraticCurveTo((X[1]+X[2])/2,(T(1)+T(2))/2+16,X[2]-78,T(2));c.quadraticCurveTo(X[2],T(2)+34,X[2]+78,T(2));
  c.lineTo(xr+34+S(aR)*0,T(2)+18+S(aR)*30);c.lineTo(xr+22,T(2)+78+S(aR)*30);c.lineTo(xr,T(2)+70);c.lineTo(xr+6,B(2));c.quadraticCurveTo(X[1],B(1)+34,xl-6,B(0));c.lineTo(xl,T(0)+70);c.lineTo(xl-22,T(0)+78+S(aL)*30);c.lineTo(xl-34,T(0)+18+S(aL)*30);c.closePath()};
 chita(A,f,xl-40,Math.min(T(0),T(1),T(2)),xr+40,y,'#3b8fd8',34);
 for(const i of[0,1,2]){c.beginPath();c.moveTo(X[i]-80,T(i));c.quadraticCurveTo(X[i],T(i)+34,X[i]+80,T(i));tr(c,L,24);c.beginPath();c.moveTo(X[i]-80,T(i));c.quadraticCurveTo(X[i],T(i)+34,X[i]+80,T(i));tr(c,'#ffd23f',11)}}
// passo de dança: vai e volta, mesmo passo para todos
const passo=t=>({dx:S(t*3.5)*42,giro:S(t*3.5)*.09,pulo:abs(S(t*7))*26,braco:[-.4+S(t*3.5)*.75,-.4-S(t*3.5)*.75]});
const cenas=[
// 1. gancho: a porta abre e a Vovó sai dançando
{quem:'narrador',fala:'Hoje é Dia de Reis, dia de festa!',min:3.3,sons:[['vup',.1],['boing',.5],['pop',1.1],['pop',1.3],['pop',1.5],['plim',1.9]],desenha(A,t,e){const k=su((t-.35)/.8),s=t>1.1;terreiro(A,t,{porta:su(t/.4)});A.confete(t+3,s?34:0);const p=passo(t),u=i=>A.quica((t-1.05-i*.2)/.5);
 A.personagem('jaja',lp(1300,888,u(1)),1560,.66,{t,vira:true,emocao:'rindo',braco:-.6,pulo:hop(t,6,20)});A.personagem('fuba',lp(-200,192,u(0)),1690,.72,{t,emocao:'rindo',braco:[-.5,-.5],pulo:hop(t+.2,6,20)});
 vovo(A,540+p.dx*k*.6,lp(1335,1610,k),lp(.66,.98,k),{t,emocao:'rindo',braco:k>.6?p.braco:[.6,.6],giro:p.giro*k,pulo:p.pulo*k});A.personagem('pipa',lp(1350,850,u(2)),1850,.64,{t,emocao:'rindo',braco:-.5,pulo:hop(t+.4,6,20)});TX(A,'DIA DE REIS!',t,1.3,'#ffd23f',165,360)}},
// 2. os três fizeram os presentes
{quem:'pipa',fala:'Nós mesmos fizemos três presentes!',min:3.3,sons:[['pop',.8],['pop',1.15],['pop',1.5]],desenha(A,t,e){terreiro(A,t+4);const o=i=>({t:t+i,braco:t>.8+i*.35?-.6:.6,pulo:t>.8+i*.35?S(cl((t-.8-i*.35)/.45)*PI)*70:0,olharY:-.4});A.personagem('fuba',210,1690,.77,o(0));A.personagem('jaja',530,1690,.75,o(1));A.personagem('pipa',840,1690,.75,{...o(2),boca:e.boca});
 for(let i=0;i<3;i++){const q=A.quica((t-.8-i*.35)/.45);if(q>0)A.grupo(270+i*270,850+S(t*3+i)*12,q,S(t*2.5+i)*.08,()=>{A.circulo(0,0,98,['#ff8fab','#8fdcff','#a8e88a'][i],11);A.texto((i+1)+'',0,6,140,'#fff')})}}},
// 3. primeiro presente: o desenho
{quem:'vovo',fala:'Olha só, um desenho com uma laranja!',min:3,sons:[['vup',.1],['plim',1.4]],desenha(A,t,e){cam(A,vai([540,1060,1.12],[575,1080,1.16],t/2.5),()=>{terreiro(A,t+8,{estandarte:0});vovo(A,335,1640,1,{t,boca:e.boca,olharX:.8,olharY:0,braco:[1.15,-.25]});desenho(A,752,1240+S(t*2.4)*8,1.02*A.quica((t+.1)/.5),.05+S(t*2)*.02)})}},
// 4. pergunta 1
{quem:'narrador',fala:'Quem fez este desenho para ela?',pausa:2.9,sons:[['pop',.1]],desenha(A,t,e){terreiro(A,t+12);varal(A,505,0,0,[]);desenho(A,540,788+S(t*2)*3,1.12,S(t*2)*.015);for(const x of[385,695])A.caixa(x-11,478,22,66,7,'#e6b377',7);disf(A,t+1);perg(A,'DE QUEM É?',t,e)}},
// 5. resposta: Fubá
{quem:'fuba',fala:'O desenho é meu, com lápis de cera!',min:3.3,sons:[['boing',.1],['plim',.5]],desenha(A,t,e){terreiro(A,t+18);A.confete(t,30);desenho(A,775,860,.86,.06+S(t*2)*.02);vovo(A,800,1700,.92,{t,emocao:'rindo',braco:[-.2+S(t*10)*.2,-.2+S(t*10)*.2],olharX:-.8});
 A.personagem('fuba',300,1720,1.06,{t,boca:e.boca,emocao:e.falando?'feliz':'rindo',braco:[-.4+S(t*6)*.2,-.75],pulo:S(cl(t/.6)*PI)*110});A.grupo(478,1720-S(cl(t/.6)*PI)*110-385,1.1,.35+S(t*5)*.08,()=>{A.caixa(-20,-95,40,130,8,'#ff8a1f',8);A.poli([[-20,-95],[20,-95],[8,-134],[-8,-134]],'#ff8a1f',8);A.caixa(-20,-62,40,60,2,'#fff3dd',7)});TX(A,'FUBÁ!',t,.25,'#ffd23f',210)}},
// 6. pergunta 2: o rabo que dança atrás do pano
{quem:'narrador',fala:'E de quem é este rabo que dança?',pausa:2.9,sons:[['vup',.1],['pop',.6],['pop',1.05],['pop',1.5]],desenha(A,t,e){terreiro(A,t+22,{estandarte:0});for(const i of[0,1])A.elipse(500+i*150,1535-Math.max(0,S(t*7+i*PI))*34,66,34,'#3d9a45',9);rabo(A,t);poste(A);cortina(A,t);vovo(A,215,1800,.82,{t,olharX:.9,olharY:-.2,braco:[1.1,.3],giro:S(t*3.5)*.03});perg(A,'QUEM É?',t,e,185)}},
// 7. resposta: Jajá
{quem:'jaja',fala:'O meu presente é uma dança!',min:3.2,sons:[['vup',.1],['plim',.5],['boing',1]],desenha(A,t,e){terreiro(A,t+28,{estandarte:0});A.confete(t,30);const p=passo(t);poste(A);A.personagem('jaja',600+p.dx*.6,1620,1.02,{t,boca:e.boca,emocao:e.falando?'feliz':'rindo',braco:p.braco,giro:p.giro,pulo:p.pulo});cortina(A,t,su(t/.55));vovo(A,215,1800,.82,{t,olharX:.9,olharY:-.2,emocao:t>.5?'rindo':'feliz',braco:[1.1,-.2+S(t*9)*.2]});TX(A,'JAJÁ!',t,.4,'#8ff08a',210)}},
// 8. dançar junto
{quem:'narrador',fala:'Dance com o Jajá e com a Vovó!',pausa:3.3,sons:[['tum',.2],['tum',1.1],['tum',2],['tum',2.9],['tum',3.8],['tum',4.7]],desenha(A,t,e){terreiro(A,t+32);const p=passo(t),o={t,braco:p.braco,giro:p.giro,pulo:p.pulo,emocao:'rindo'};vovo(A,290+p.dx,1610,.96,o);A.personagem('jaja',705+p.dx,1640,.86,{...o,t:t});if(!e.falando&&t>1)A.texto('DANCE!',540,350,200*(1+S(t*7)*.04),'#ffd23f')}},
// 10. pergunta 3
{quem:'narrador',fala:'De quem é a carta com pena azul?',pausa:2.9,sons:[['pop',.1]],desenha(A,t,e){terreiro(A,t+42);varal(A,585,0,0,[]);A.grupo(0,S(t*2)*3,1,0,()=>{carta(A,470,745,.98,-.03+S(t*2)*.015);pena(A,775,790,1.25,.12+S(t*2.6)*.06)});for(const x of[330,600,785])A.caixa(x-11,564,22,64,7,'#e6b377',7);disf(A,t+3);perg(A,'DE QUEM É?',t,e)}},
// 11. resposta: Pipa
{quem:'pipa',fala:'É minha! E a carta vale um abraço!',min:3.4,sons:[['boing',.1],['plim',.4],['vup',1.3],['pop',1.8]],desenha(A,t,e){terreiro(A,t+48);A.confete(t,30);A.personagem('pipa',330,1720,1.08,{t,boca:e.boca,emocao:e.falando?'feliz':'rindo',braco:[-.5+S(t*9)*.25,-.5-S(t*9)*.25],pulo:S(cl(t/.6)*PI)*120});carta(A,800,1420,.82,.04+S(t*2)*.02,su((t-1.3)/.5));TX(A,'PIPA!',t,.25,'#9fd8ff',210)}},
// 12. o abraço
{quem:'vovo',fala:'O melhor presente não se compra!',min:3.5,sons:[['tum',.2],['plim',.8],['pop',1.6],['pop',2.2],['pop',2.8]],desenha(A,t,e){cam(A,[540,960,1],()=>{terreiro(A,t+52);const k=su(t/.6),w=S(t*2.4)*.035;for(let i=0;i<7;i++){const u=mod(t*.33+i/7,1);A.c.save();A.c.globalAlpha=cl(S(u*PI)*1.6);coracao(A,150+i*130+S(t*2+i)*20,1080-u*380,30+i%3*10,['#ff5d73','#ff8fab','#ffd23f'][i%3],7,S(t*2+i)*.2);A.c.restore()}
 A.personagem('jaja',lp(1250,838,k),1650,.66,{t,emocao:'rindo',braco:[-.05,.9],giro:-.09*k+w});A.personagem('fuba',lp(-170,212,k),1660,.7,{t,emocao:'rindo',braco:[.9,-.05],giro:.09*k+w});
 vovo(A,528,1660,.98,{t,boca:e.boca,emocao:e.falando?'feliz':'rindo',braco:[1.15,1.15],giro:w});A.personagem('pipa',528,lp(1900,1735,k),.64,{t,emocao:'rindo',braco:[-.3,-.3],giro:w});for(const d of[-1,1])A.grupo(528+d*88,1622,1,-d*.35,()=>A.elipse(0,0,74,30,V))})}},
// 13. a Vovó também fez um
{quem:'vovo',fala:'E eu também costurei uma surpresa!',min:3.4,sons:[['vup',.1],['boing',1.6],['boing',2.2]],desenha(A,t,e){terreiro(A,t+58);const c=A.c;for(const[n,x,y,s]of[['fuba',185,1600,.66],['pipa',850,1600,.64]])A.personagem(n,x,y,s,{t:t+x,olharX:n==='fuba'?.8:-.8,olharY:.2,braco:[-.1,-.1],emocao:t>1.4?'surpreso':'feliz',pulo:hop(t+x,4,10)});vovo(A,510,1640,1.04,{t,boca:e.boca,braco:[.75,.75],olharY:.3});
 const q=1+S(t*9)*.03,y=1500+S(t*2.4)*6;A.grupo(510,y,[q,2-q],0,()=>{for(let i=0;i<3;i++){const Y=60-i*62;chita(A,()=>{c.beginPath();c.roundRect(-172+i*7,Y-34,344-i*14,66,30)},-180,Y-40,180,Y+30,'#3b8fd8',26)}});for(const d of[-1,1])A.elipse(510+d*176,y+8,30,44,V);A.personagem('jaja',870,1870,.56,{t,vira:true,olharX:.8,olharY:-.6,emocao:t>1.4?'surpreso':'feliz'})}},
// 14. a camiseta
{quem:'narrador',fala:'Uma camiseta só para os três!',min:4.2,sons:[['vup',.05],['plim',.3],['boing',2.2],['boing',3]],desenha(A,t,e){terreiro(A,t+62);A.confete(t,30);const u=cl((t-1.7)/1.2),d=t<1.7?0:t<2.9?su(u)*42:42*Math.exp(-(t-2.9)*4)*C((t-2.9)*15),q=t<.45?S(t/.45*PI)*90:0;vovo(A,540,1390,.74,{t,emocao:'rindo',braco:[-.3+S(t*9)*.2,-.3-S(t*9)*.2]});
 trio(A,t,{y:1740,d,emocao:t>1.8&&t<3.2?['feliz','surpreso','feliz']:t<.5?'surpreso':'rindo',pulo:[q,q,q],ox:[-.8,S(t*9)*.7,.8],anda:t>1.7&&t<2.9,braco:t>1.7&&t<2.9?-.5:.1})}},
// 15. final
{quem:'fuba',fala:'Agora o nosso abraço não acaba mais!',min:4,sons:[['tum',.2],['pop',1],['plim',2.5]],desenha(A,t,e){terreiro(A,t+68);A.confete(t+3,38);const w=t*6;vovo(A,540,1390,.74,{t,emocao:'rindo',braco:[-.4,-.4],giro:S(t*3)*.05});trio(A,t,{y:1740,emocao:[e.falando?'feliz':'rindo','rindo','rindo'],boca:{fuba:e.boca},pulo:[0,1,2].map(i=>Math.max(0,S(w-i*1.1))*46),braco:-.4+S(t*6)*.3});TX(A,'FIM!',t,2.5,'#ffd23f',220,340)}}];
module.exports={titulo:'Três presentes no Dia de Reis 🎁',
descricao:'No Dia de Reis, 6 de janeiro, a turma leva três presentes feitos à mão para a Vovó Tita. Descubra de quem é cada um pela pista e dance junto! No fim, a Vovó mostra a surpresa que ela mesma costurou.\n#desenhoinfantil #diadereis #turmadofubá',
capa:{texto:'DE QUEM É?',t:10.6},musica:{bpm:116,tom:60,melodia:[0,null,4,7,null,7,9,7,5,null,4,2,4,null,0,null,0,null,4,7,null,7,12,9,7,5,4,2,0,null,null,null],baixo:[0,0,5,7,0,5,7,0]},cenas};
