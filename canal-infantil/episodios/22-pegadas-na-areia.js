// Pegadas na areia: a turma segue pegadas misteriosas, dá a volta na ilha e descobre que são dela mesma.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,p)=>a+(b-a)*p,sv=p=>{p=cl(p);return p*p*(3-2*p)},mod=(v,n)=>((v%n)+n)%n;
const traco=(c,cor,lw=9)=>{if(cor){c.fillStyle=cor;c.fill()}c.strokeStyle=L;c.lineWidth=lw;c.lineCap=c.lineJoin='round';c.stroke()};
const FUNDO='#c08a4e',BORDA='#fbe3b0';
// formas das pegadas, dedos para cima, ~200 de altura. Fubá: redonda, 3 dedinhos gordos. Jajá: larga com 4 garras. Pipa: 2 dedos para frente e 2 para trás.
const forma=(A,n,cor,m=0)=>{const c=A.c,el=(x,y,rx,ry,r=0)=>{c.beginPath();c.ellipse(x,y,rx+m,ry+m,r,0,2*PI);c.fillStyle=cor;c.fill()},ln=(p,w)=>A.linha(p,cor,w+m*2);
 if(n==='fuba'){el(0,34,62,58);el(-58,-52,24,33,-.4);el(0,-72,25,36);el(58,-52,24,33,.4)}
 else if(n==='jaja'){c.beginPath();c.moveTo(-30-m,98+m);c.quadraticCurveTo(-84-m,10,-62-m,-26-m);c.lineTo(62+m,-26-m);c.quadraticCurveTo(84+m,10,30+m,98+m);c.quadraticCurveTo(0,116+m,-30-m,98+m);c.closePath();c.fillStyle=cor;c.fill();for(const[a,x]of[[-.55,-54],[-.18,-19],[.18,19],[.55,54]]){const u=a-PI/2,q=[x+C(u)*56,-26+S(u)*56];ln([[x,-22],q],30);const w=11+m,g=[x+C(u)*112,-26+S(u)*112],h=[-S(u)*w,C(u)*w];c.beginPath();c.moveTo(q[0]+C(u)*18+h[0],q[1]+S(u)*18+h[1]);c.lineTo(g[0]+C(u)*m,g[1]+S(u)*m);c.lineTo(q[0]+C(u)*18-h[0],q[1]+S(u)*18-h[1]);c.closePath();c.fill()}}
 else{for(const[x,y]of[[-64,-84],[64,-84],[-46,78],[46,78]]){ln([[0,0],[x*.45,y*.55],[x,y]],19);const k=1.25;ln([[x,y],[x*k,y*k]],7)}el(0,0,22,24)}};
// pegada afundada na areia
function pegada(A,n,x,y,s,rot=0,o={}){A.grupo(x,y,s,0,()=>A.grupo(0,0,[1,o.chata||1],0,()=>A.grupo(0,0,1,rot,()=>{const a=A.c.globalAlpha;A.grupo(5,8,1,0,()=>forma(A,n,o.borda||BORDA,7));forma(A,n,o.cor||FUNDO);A.c.globalAlpha=a})))}
// trilha lateral indo para a direita; o Jajá deixa também o risco do rabo
function trilha(A,n,y,s,rola,x0=-200,x1=1280){const P=230,c=A.c;if(n==='jaja'){const l=[];for(let x=x0;x<=x1;x+=20)l.push([x,y+S((x+rola)/60)*9*s*2]);A.linha(l,BORDA,26*s);A.linha(l.map(q=>[q[0],q[1]-3]),FUNDO,15*s)}
 for(let k=Math.floor((x0+rola)/P);k<=Math.ceil((x1+rola)/P);k++){const x=k*P-rola;if(x>x0&&x<x1)pegada(A,n,x,y+(mod(k,2)?1:-1)*52*s*1.4,s,PI/2,{chata:.62})}}
const nuvem=(A,x,y,s)=>A.grupo(x,y,s,0,()=>{const c=A.c;c.fillStyle='#fff';c.beginPath();c.arc(-70,10,50,0,2*PI);c.arc(0,-20,70,0,2*PI);c.arc(75,10,52,0,2*PI);c.fill();c.fillRect(-75,5,150,57)});
function coqueiro(A,x,y,s,t){A.grupo(x,y,s,0,()=>{const c=A.c,k=S(t*1.6)*12,tr=()=>{c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-30,-320,55+k,-600)};tr();c.lineCap='round';c.strokeStyle=L;c.lineWidth=62;c.stroke();tr();c.strokeStyle='#b67d4f';c.lineWidth=45;c.stroke();for(let i=1;i<8;i++){const p=i/8,q=1-p,X=2*q*p*-30+p*p*(55+k),Y=2*q*p*-320+p*p*-600;A.linha([[X-17,Y],[X+17,Y-7]],'#8f5d39',7)}copa(A,55+k,-600,t)})}
const copa=(A,x,y,t)=>A.grupo(x,y,1,0,()=>{const c=A.c;for(const[a,l]of[[-2.75,250],[-.35,250],[-2.2,270],[-.95,270],[-1.57,230]]){const u=a+S(t*1.8+a)*.05,ex=C(u)*l,ey=S(u)*l+95;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(C(u)*l*.6-12,S(u)*l*.6-75,ex,ey);c.quadraticCurveTo(C(u)*l*.5+16,S(u)*l*.5+20,0,0);c.closePath();traco(c,'#4fbf5a',8)}A.circulo(-22,16,27,'#8a5c3b',7);A.circulo(24,22,27,'#8a5c3b',7)});
function balde(A,x,y,s,r=0){A.grupo(x,y,s,r,()=>{const c=A.c;c.beginPath();c.arc(0,-150,78,PI*1.02,PI*1.98);c.strokeStyle=L;c.lineWidth=22;c.stroke();c.strokeStyle='#ffd23f';c.lineWidth=9;c.stroke();A.poli([[-92,-150],[92,-150],[66,0],[-66,0]],'#ff5d73',9);A.elipse(0,-150,92,20,'#c93f56',9);A.estrela(0,-72,36,'#ffd23f')})}
// praia clara, rola = quanto a câmera andou
function praia(A,t,rola=0,o={}){const c=A.c,g=c.createLinearGradient(0,0,0,1050);g.addColorStop(0,'#7fd8ff');g.addColorStop(1,'#dff7ff');c.fillStyle=g;c.fillRect(0,0,1080,1920);
 if(!o.semSol){A.grupo(940,215,1,t*.15,()=>{for(let i=0;i<12;i++){c.rotate(PI/6);A.caixa(-11,125,22,50,11,'#ffc93c',0)}});A.circulo(940,215,105,'#ffd95a',0)}nuvem(A,mod(t*12+240-rola*.05,1400)-160,350,.9);nuvem(A,mod(t*8+800-rola*.05,1400)-160,560,.65);
 c.fillStyle='#2fb5dd';c.fillRect(0,1010,1080,400);for(let k=0;k<3;k++){c.beginPath();for(let x=0;x<=1080;x+=20)c.lineTo(x,1060+k*62+S((x+rola*.4)/70+t*1.5+k)*8);c.strokeStyle='#bdf0ff';c.lineWidth=7;c.stroke()}
 const m=S(t*.9)*14;for(const[d,k]of[[0,'#ffffff'],[17,'#eac083'],[58,'#ffe0a0']]){c.beginPath();c.moveTo(0,1920);for(let x=0;x<=1080;x+=30)c.lineTo(x,1225+d+(d<55?m:0)+S((x+rola)/210+1)*16);c.lineTo(1080,1920);c.fillStyle=k;c.fill()}
 for(let i=0;i<24;i++)A.elipse(mod(i*283+70-rola,1200)-60,1340+(i*137)%550,9,5,'#e6bd78',0)}
// trio andando sobre as trilhas; pistas y: jajá 1530, pipa 1650, fubá 1790
const PY={jaja:1500,pipa:1640,fuba:1800};
const trilhas=(A,r,x0,x1)=>{for(const n of['jaja','pipa','fuba'])trilha(A,n,PY[n],{jaja:.52,pipa:.52,fuba:.62}[n],r,x0,x1)};
function lupa(A,x,y,s,rot){A.grupo(x,y,s,rot,()=>{A.caixa(-15,70,30,130,13,'#e4574c',9);A.circulo(0,0,82,'rgba(214,243,255,.35)',26);A.c.beginPath();A.c.arc(0,0,82,0,7);A.c.strokeStyle='#ffd23f';A.c.lineWidth=13;A.c.stroke();A.linha([[-36,-28],[-14,-48]],'#fff',11)})}
function tartaruguinha(A,x,y,s,t,o={}){A.grupo(x,y,s,0,()=>{const c=A.c,V='#7ed67a',an=o.andar?S(t*18)*.35:0,ac=o.oi?-1.9+S(t*9)*.25:.25;c.save();c.globalAlpha=.16;A.elipse(0,8,170,20,'#000',0);c.restore();
 A.poli([[118,-34],[172,-14],[112,-10]],V,8);A.grupo(82,-28,1,.5+an,()=>A.elipse(16,14,44,22,V,8));
 c.beginPath();c.moveTo(-122,-26);c.bezierCurveTo(-112,-190,112,-190,126,-26);c.quadraticCurveTo(0,8,-122,-26);c.closePath();traco(c,'#c98a4b',9);c.beginPath();c.moveTo(-122,-26);c.quadraticCurveTo(0,8,126,-26);c.strokeStyle='#f3d08a';c.lineWidth=13;c.lineCap='round';c.stroke();
 for(const[a,b,r]of[[2,-98,30],[-56,-70,21],[62,-70,21]]){c.beginPath();for(let i=0;i<6;i++)c.lineTo(a+C(i*PI/3)*r,b+S(i*PI/3)*r*.85);c.closePath();traco(c,'#e8b36b',6)}
 A.grupo(-74,-34,1,-.5-an,()=>A.grupo(0,0,1,o.oi?-ac*.5:0,()=>A.elipse(-34,14,52,23,V,8)));
 A.circulo(-138,-104,72,V,9);for(const d of[-1,1]){const X=-146+d*30;if(o.rindo){c.beginPath();c.arc(X,-112,15,PI,2*PI);c.strokeStyle=L;c.lineWidth=8;c.lineCap='round';c.stroke()}else{A.circulo(X,-118,23,'#fff',6);A.circulo(X+(o.ox||0)*7,-118+(o.oy||0)*7,13,L,0);A.circulo(X+(o.ox||0)*7-4,-123+(o.oy||0)*7,5,'#fff',0)}A.elipse(-146+d*50,-88,12,8,'#ff9d9d',0)}
 c.beginPath();c.moveTo(-166,-88);c.quadraticCurveTo(-146,-82,-126,-88);c.quadraticCurveTo(-130,-60,-146,-60);c.quadraticCurveTo(-162,-60,-166,-88);c.closePath();traco(c,'#a3324a',6)})}
// balão de pensamento
function balao(A,x,y,s,px,py,fn){if(s<=0)return;for(const[q,r]of[[.12,15],[.36,24],[.62,34]])A.circulo(lp(px,x,q),lp(py,y+170,q),r*s,'#fff',7);A.grupo(x,y,s,0,()=>{const c=A.c;c.beginPath();for(let i=0;i<9;i++){const a=i*2*PI/9;c.moveTo(C(a)*280+105,S(a)*165);c.arc(C(a)*280,S(a)*165,105,0,2*PI)}c.strokeStyle=L;c.lineWidth=18;c.stroke();c.fillStyle='#fff';c.fill();A.elipse(0,0,300,190,'#fff',0);fn()})}
// dragão bonzinho de chinelo
function dragao(A,t){A.grupo(0,S(t*6)*8-6,.95,S(t*6)*.05,()=>{const c=A.c;c.beginPath();c.moveTo(60,130);c.quadraticCurveTo(230,150,235,30);c.quadraticCurveTo(170,80,90,50);traco(c,'#a77bea',8);A.poli([[210,40],[262,36],[232,-10]],'#ffd23f',7);
 for(const d of[-1,1]){c.beginPath();c.moveTo(d*60,20);c.quadraticCurveTo(d*150,-90,d*205,-20);c.quadraticCurveTo(d*160,-10,d*150,40);c.quadraticCurveTo(d*110,20,d*66,60);c.closePath();traco(c,'#ffb3d1',8)}
 for(const d of[-1,1]){A.elipse(d*48,165,46,24,'#a77bea',8);A.elipse(d*48,186,58,14,'#3ec1f3',7);A.linha([[d*48-30,180],[d*48,152],[d*48+30,180]],'#ff5d73',11)}
 A.elipse(0,80,92,92,'#b98df5',8);A.elipse(0,92,58,66,'#ffe9b0',0);for(const d of[-1,1])A.poli([[d*30-16,-128],[d*30+16,-128],[d*42,-172]],'#ffd23f',7);A.caixa(-88,-138,176,150,66,'#b98df5',8);for(const d of[-1,1]){A.circulo(d*36,-82,21,'#fff',6);A.circulo(d*36,-80,12,L,0);A.elipse(d*62,-42,14,9,'#ff9d9d',0);A.elipse(d*14,-48,5,4,L,0)}c.beginPath();c.arc(0,-40,26,.2,PI-.2);c.strokeStyle=L;c.lineWidth=7;c.lineCap='round';c.stroke()})}
// galinha gigante ao lado de um coqueirinho
function galinha(A,t){A.grupo(-205,190,.32,0,()=>coqueiro(A,0,0,1,t));A.grupo(45,30+S(t*7)*7,1.02,S(t*7)*.05,()=>{const c=A.c;for(const d of[-1,1])A.linha([[d*32,110],[d*32,155],[d*32-22,164],[d*32,155],[d*32+24,164]],'#ff9f2e',11);c.beginPath();c.moveTo(80,20);c.quadraticCurveTo(190,-60,200,20);c.quadraticCurveTo(190,80,90,90);c.closePath();traco(c,'#fff3dd',8);A.elipse(0,40,122,92,'#fffaf0',8);for(const x of[-26,0,26])A.circulo(x-20,-172+abs(x)*.4,20,'#ff5d73',7);A.elipse(-20,-80,74,86,'#fffaf0',8);A.elipse(30,50,62,38,'#ffe9c4',7,.2+S(t*9)*.2);for(const d of[-1,1]){A.circulo(-20+d*28,-98,16,'#fff',6);A.circulo(-20+d*28,-97,9,L,0)}A.elipse(-20,-32,13,20,'#ff5d73',6);A.poli([[-46,-72],[6,-72],[-20,-40]],'#ffb02e',7)})}
// quadro de perto: areia vista de cima com a pegada grande
function lousa(A,n,k,t){if(k<=0)return;A.grupo(540,745,k,0,()=>{const c=A.c;A.caixa(-385,-285,770,570,70,'#ffe9bd',12);c.save();c.beginPath();c.roundRect(-379,-279,758,558,64);c.clip();for(let i=0;i<26;i++)A.elipse(-370+(i*173)%740,-265+(i*97)%540,8,5,'#ecc98a',0);if(n==='jaja'){const l=[];for(let y=-320;y<=320;y+=20)l.push([S(y/45)*22,y]);A.linha(l,'#fff6dc',56);A.linha(l.map(q=>[q[0]-3,q[1]-3]),FUNDO,34);pegada(A,n,-222,75,1.15,-.08,{borda:'#fff6dc'});pegada(A,n,222,-35,1.15,.08,{borda:'#fff6dc'})}
 else{const q=n==='pipa'?1.6:1.5;pegada(A,n,-165,65,q,-.06,{borda:'#fff6dc'});pegada(A,n,165,-55,q,.06,{borda:'#fff6dc'})}c.restore()})}
const trio=(A,t,f)=>[['jaja',205,1500,.8],['pipa',860,1500,.8],['fuba',535,1660,.92]].forEach(([n,x,y,s],i)=>f(n,x,y,s,i));
// sola do pé levantada, igual à pegada
const solaDe=(A,n,x,y,s,rot)=>{const cor={fuba:['#8a5a3a','#d9a277'],jaja:['#3d9a45','#c9f08a'],pipa:['#ff9f2e','#ff9f2e']}[n];A.grupo(x,y,s,rot,()=>{forma(A,n,L,9);forma(A,n,cor[1]);if(n!=='pipa')forma(A,n,cor[1])})};
const cenas=[
// 1. gancho: freada em frente às pegadas
{quem:'fuba',fala:'Olha! Pegadas misteriosas na areia!',pausa:.35,sons:[['vup',0],['boing',.75],['pop',1],['pop',1.25],['pop',1.5]],desenha(A,t,e){praia(A,t,0,{semSol:1});coqueiro(A,960,1330,.95,t);const q=sv(t/.8),b=t>.75?A.quica((t-.75)/.6):0;
 [['jaja',180,1500,.82],['pipa',800,1500,.82],['fuba',500,1560,.95]].forEach(([n,x,y,s],i)=>A.personagem(n,lp(x-900,x,q),y,s,{t:t+i,andar:t<.75,boca:n==='fuba'?e.boca:0,emocao:t>.8&&n!=='fuba'?'surpreso':'feliz',olharY:t>.8?1:0,olharX:t<.8?1:n==='jaja'?.4:n==='pipa'?-.4:0,braco:t<.8?[.2,.5]:-.4+S(t*6)*.1,giro:t<.8?.08:t<1.15?-.12*S((t-.8)/.35*PI):0,pulo:t>.8&&t<1.2?60*S((t-.8)/.4*PI):0}));
 const z=1+.08*S(t*5)*(b>0);[['jaja',150],['pipa',370],['fuba',590],['jaja',810],['pipa',985]].forEach(([n,x],i)=>pegada(A,n,x,1745+(i%2)*45,.85*(t<.75?1:1+.12*Math.max(0,S((t-.9-i*.15)*4))*(t-.9-i*.15>0&&t-.9-i*.15<.78)),PI/2-.15,{chata:.7}))}},
// 2. detetives
{quem:'pipa',fala:'Vamos descobrir de quem elas são!',min:3.2,sons:[['pop',.2],['tum',.8],['tum',1.5],['tum',2.2],['tum',2.9]],desenha(A,t,e){const r=t*330;praia(A,t,r);coqueiro(A,mod(1200-r*.8,1700)-250,1300,.9,t);trilhas(A,r);anda(A,t,{pipa:e.boca},.3,false,()=>balde(A,1230-r,1810,.95));}},
// 3. pista 1: garras e rabo
{quem:'narrador',fala:'Pista um: tem garras e um risco de rabo!',min:3.6,pausa:.5,sons:[['pop',.1],['plim',.5],['pop',1.6]],desenha(A,t,e){pista(A,t,e,'jaja',0)}},
{quem:'narrador',fala:'Quem tem garras e um rabo comprido?',pausa:2.6,sons:[['pop',.1]],desenha(A,t,e){pista(A,t,e,'jaja',1)}},
// 4. palpite bobo do Jajá
{quem:'jaja',fala:'Já sei! É um dragão de chinelo!',min:3.7,pausa:.6,sons:[['pop',.6],['boing',1.2],['boing',2.4]],desenha(A,t,e){praia(A,t,800);trilhas(A,800);A.personagem('jaja',330,1640,1.05,{t,boca:e.boca,braco:[.6,-1],olharX:.5,olharY:-.8});A.personagem('fuba',800,1700,.85,{t:t+1,emocao:t>2?'rindo':'surpreso',olharX:-.8,olharY:-.5,braco:.4});balao(A,590,640,A.quica((t-.5)/.6),420,1010,()=>dragao(A,t))}},
// 5. pista 2: dois dedos para frente e dois para trás
{quem:'narrador',fala:'Pista dois: esta tem pés de passarinho!',pausa:.3,sons:[['pop',.1],['plim',.5]],desenha(A,t,e){pista(A,t,e,'pipa',0)}},
{quem:'narrador',fala:'Quem da turma tem bico e penas?',pausa:2.6,sons:[['pop',.1]],desenha(A,t,e){pista(A,t,e,'pipa',1)}},
// 6. palpite da Pipa
{quem:'pipa',fala:'Só pode ser uma galinha gigante!',min:3.5,pausa:.9,sons:[['pop',.6],['boing',1.4],['boing',2.4]],desenha(A,t,e){praia(A,t,1500);trilhas(A,1500);A.personagem('pipa',330,1640,1.05,{t,boca:e.boca,braco:[.6,-1],olharX:.5,olharY:-.8});A.personagem('jaja',800,1700,.85,{t:t+1,emocao:t>2?'rindo':'surpreso',olharX:-.6,olharY:-.5,braco:.4});balao(A,590,640,A.quica((t-.5)/.6),420,1010,()=>galinha(A,t))}},
// 7. o balde passa de novo
{quem:'fuba',fala:'Este balde eu já vi antes!',min:3.7,pausa:.7,sons:[['tum',.3],['tum',1],['boing',2.3]],desenha(A,t,e){const r=2000+Math.min(t,2.2)*700,an=t<2.2;praia(A,t,r);const bx=3540+840-r;coqueiro(A,bx-1050,1300,.9,t);coqueiro(A,bx-250,1300,.9,t);trilhas(A,r);anda(A,t,{fuba:e.boca},an?.3:0,!an,()=>{for(const x of[bx-1100,bx])balde(A,x,1810,.95,x===bx&&t>2.2?S(t*9)*.06:0)})}},
// 8. vista de cima: volta completa na ilha
{quem:'narrador',fala:'A turma deu a volta na ilha toda!',min:4,sons:[['vup',.1],['plim',2.9]],desenha(A,t){ilha(A,t,sv(t/2.9))}},
// 9. o pé encaixa
{quem:'fuba',fala:'Olha! O meu pé coube certinho!',min:3.9,pausa:.7,sons:[['pop',.2],['boing',2],['plim',2.6]],desenha(A,t,e){encaixe(A,t,e)}},
// 10. eram eles
{quem:'jaja',fala:'As pegadas são nossas mesmo!',min:3.4,pausa:.9,sons:[['boing',.3],['plim',.8],['pop',1.6]],desenha(A,t,e){praia(A,t,3000);A.confete(t,34);const k=A.quica((t-.2)/.6);
 [['jaja',190],['fuba',540],['pipa',880]].forEach(([n,x],i)=>{const o={t:t+i,boca:n==='jaja'?e.boca:0,emocao:n==='jaja'?'feliz':'rindo',braco:-.8+S(t*6+i)*.2};pegada(A,n,x,1735,1.05,0,{chata:.85});A.personagem(n,x,1540,.86,o);pe(A,n,x,1540,.86,t+i,k)})}},
// 11. última pergunta: pegadinhas
{quem:'pipa',fala:'Então, de quem são estas pequenininhas?',pausa:2.6,sons:[['pop',.2],['pop',1],['pop',1.3],['pop',1.6]],desenha(A,t,e){praia(A,t,3300);trio(A,t,(n,x,y,s,i)=>A.personagem(n,x,y-60,s*.95,{t:t+i,boca:n==='pipa'?e.boca:0,olharY:1,olharX:S(t*1.2),emocao:n==='pipa'?'feliz':'surpreso',braco:.4}));mini(A,1000,cl(t/1.8));if(!e.falando&&t>1)A.texto('DE QUEM?',540,420,170*(1+S(t*5)*.03),'#ffd23f')}},
// 12. era a tartaruguinha
{quem:'narrador',fala:'Era uma tartaruguinha seguindo a turma!',min:4.2,pausa:.8,sons:[['boing',.1],['plim',.5],['pop',3]],desenha(A,t,e){praia(A,t,3300);const f=t>2.9;if(f)A.confete(t,30);trio(A,t,(n,x,y,s,i)=>A.personagem(n,x,y-60,s*.95,{t:t+i,emocao:t<.9?'surpreso':'rindo',olharY:1,braco:t<.9?-.3:-.8+S(t*7+i)*.2,pulo:t>1?abs(S(t*5+i))*28:0}));mini(A,1000,1);const q=sv(t/.9);tartaruguinha(A,lp(1330,885,q),1830,1.05,t,{andar:t<.9,oi:t>.9,ox:-.5,oy:-.4});if(f)A.texto('FIM!',540,420,200*A.quica((t-3)/.6),'#ffd23f')}}];
// pegadinhas da tartaruguinha: nadadeiras dos dois lados
function mini(A,x1,p){for(let i=0;i<9;i++){const x=90+i*72;if(i/9>p||x>x1)continue;for(const d of[-1,1]){const a=d>0?30:0;A.linha([[x+a+4,1804+d*18],[x+a+30,1804+d*40]],BORDA,20);A.linha([[x+a,1800+d*18],[x+a+26,1800+d*36]],FUNDO,16)}}}
function anda(A,t,boca,k,parou,meio){const a=!parou;[['jaja',190,.76],['pipa',825,.76],['fuba',500,.86]].forEach(([n,x,s],i)=>{if(i===2&&meio)meio();A.personagem(n,x,PY[n]-(n==='pipa'?60:0),s,{t:t+i*.3,andar:a,boca:boca[n]||0,braco:n==='pipa'&&a?[.6,-.35]:parou&&n==='fuba'?[.6,-.7]:[.5,.5],olharX:parou?.8:.7,olharY:.8,emocao:parou&&n!=='fuba'?'surpreso':'feliz'})});if(a)lupa(A,975,PY.pipa-250+S(t*9)*8,.62,-.35)}
// cena de pista: pegada grande em cima e turma embaixo, com o dono distraído
function pista(A,t,e,n,q){const u=q?t+4:t;praia(A,u,0,{semSol:1});lousa(A,n,q?1:A.quica(t/.55),t);const y=1700;
 [['jaja',205],['fuba',540],['pipa',860]].forEach(([m,x],i)=>{const dono=m===n&&q;A.personagem(m,x,y+(i===1?40:0),.84,{t:u+i,olharY:dono&&t>2.6?0:-1,olharX:dono&&t>2.6?.9*S(t*2):[.5,0,-.5][i],braco:dono&&t>2.6?[.6,-1.1+S(t*9)*.15]:.6})});
 if(!q)A.texto(n==='jaja'?'PISTA 1':'PISTA 2',540,350,150*A.quica((t-.2)/.5),'#ffd23f');else if(!e.falando&&t>1)A.texto('DE QUEM É?',540,350,150*(1+S(t*5)*.03),'#ffd23f')}
// ilha redonda vista de cima com as três trilhas em volta
function ilha(A,t,p){const c=A.c;c.fillStyle='#2fb5dd';c.fillRect(0,0,1080,1920);for(let i=0;i<16;i++){const x=(i*283)%1080,y=(i*431)%1920;c.beginPath();c.moveTo(x-50,y);c.quadraticCurveTo(x-25,y-18+S(t*2+i)*6,x,y);c.quadraticCurveTo(x+25,y+18,x+50,y);c.strokeStyle='#7fdcf5';c.lineWidth=8;c.lineCap='round';c.stroke()}
 const X=540,Y=960,bl=(r,k)=>{c.beginPath();for(let a=0;a<=64;a++){const u=a/64*2*PI,q=r+S(u*3)*12+S(u*5+1)*8;c.lineTo(X+C(u)*q,Y+S(u)*q)}c.closePath();c.fillStyle=k;c.fill()};bl(505+S(t*2)*6,'#ffffff');bl(488,'#eac083');bl(468,'#ffe0a0');bl(190,'#8fd97f');
 for(const[x,y,r]of[[-70,-50,0],[75,20,1],[-20,85,2]])A.grupo(X+x,Y+y,.5,0,()=>{for(let i=0;i<7;i++){const u=i*2*PI/7+r+S(t*1.5+i)*.05;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(C(u+.35)*100,S(u+.35)*100,C(u)*170,S(u)*170);c.quadraticCurveTo(C(u-.35)*100,S(u-.35)*100,0,0);c.closePath();traco(c,'#4fbf5a',9)}A.circulo(-14,4,24,'#8a5c3b',7);A.circulo(20,12,24,'#8a5c3b',7)});
 const OF={pipa:-.55,fuba:0,jaja:.38},a0=PI/2,fim=a0-p*2*PI*.985,N={pipa:[255,34,.24],fuba:[330,26,.3],jaja:[410,22,.28]};
 for(const n in N){const[r,q,s]=N[n],fm=fim+OF[n],a1=a0+OF[n];if(n==='jaja'){c.beginPath();c.arc(X,Y,r,fm,a1);c.strokeStyle=FUNDO;c.lineWidth=7;c.stroke()}for(let i=0;i<q;i++){const u=a1-i/q*2*PI;if(u<fm+.12)continue;const rr=r+(i%2?15:-15);pegada(A,n,X+C(u)*rr,Y+S(u)*rr,s,u-PI,{})}}
 balde(A,165,1290,.42);
 for(const[n,s]of[['pipa',.23],['jaja',.24],['fuba',.26]]){const[r]=N[n],u=fim+OF[n],x=X+C(u)*r,y=Y+S(u)*r;A.personagem(n,x,y+45,s,{t,andar:p<.99,emocao:p<.99?'feliz':'surpreso',olharX:0,braco:p<.99?.5:-.8})}
 if(p>=.99)A.texto('A VOLTA TODA!',540,340,140*A.quica((t-2.9)/.5),'#ffd23f')}
// perna levantada mostrando a sola (perna atrás, sola na frente)
const pePos=(n,x,y,s,k)=>[x+s*(n==='pipa'?70:80),y-s*lp(20,125,k)];
function pe(A,n,x,y,s,t,k){if(k<=.02)return;const[X,Y]=pePos(n,x,y,s,k),cor={fuba:'#c98a55',jaja:'#5fcb62',pipa:'#ff9f2e'}[n];const w=n==='pipa'?20:62;A.linha([[x+s*50,y-s*70],[X,Y]],L,w*s+18);A.linha([[x+s*50,y-s*70],[X,Y]],cor,w*s);solaDe(A,n,X,Y,s*.82*k,.12+S(t*4)*.06)}
// Fubá compara a sola com a pegada e pisa nela
function encaixe(A,t,e){praia(A,t,2800);const k=t<1.7?A.quica((t-.1)/.5):1-sv((t-1.8)/.5),ok=t>2.4; for(const X of[435,645])pegada(A,'fuba',X,1745,1.12,0,{chata:.85,borda:ok?'#ffd23f':0});
 for(const[n,xx]of[['jaja',150],['pipa',930]])A.personagem(n,xx,1450,.68,{t:t+xx,emocao:ok?'rindo':'surpreso',olharX:n==='jaja'?.8:-.8,olharY:.8,braco:ok?-.9:.3});
 if(ok)for(let i=0;i<8;i++){const a=i*PI/4,q=cl((t-2.4)/.5);A.estrela(540+C(a)*(250+q*110),1740+S(a)*(80+q*45),34*(1-q*.35),'#ffd23f',q*2+i)}
 const y=lp(1600,1735,sv((t-1.8)/.6)),o={t,boca:e.boca,braco:ok?-.8:[.3,.3],olharY:ok?0:1,olharX:.4,giro:ok?0:-.04};A.personagem('fuba',540,y,1.28,o);if(ok)for(const X of[435,645])A.grupo(X,1745,[1.12,.95],0,()=>{forma(A,'fuba',L,4);forma(A,'fuba','#8a5a3a',-4)});if(!ok)pe(A,'fuba',540,y,1.28,t,Math.max(0,k));if(ok)A.texto('ENCAIXOU!',540,420,165*A.quica((t-2.4)/.5),'#ffd23f')}
module.exports={titulo:'De quem são as pegadas? 👣',
descricao:'A turma achou pegadas misteriosas na areia. Uma tem garras, outra parece de passarinho, e uma é bem redonda. Olhe o formato, siga as pistas e descubra de quem são! Na praia de verdade, passeie sempre com um adulto.\n#desenhoinfantil #adivinhação #turmadofubá',
capa:{texto:'DE QUEM É?',t:2.6},musica:{bpm:112,tom:62,melodia:[0,null,3,null,7,null,3,null,5,null,7,5,3,null,0,null,0,null,3,null,7,10,7,null,5,3,2,null,0,null,null,null],baixo:[0,0,5,0,3,5,7,0]},cenas};
