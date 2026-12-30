// Bandeirinhas em ordem: a criança descobre a cor que vem depois em um padrão de duas cores e em outro de três. A Vovó Tita, adulta, prende no alto com a vara.
// Varal 1: amarelo, azul (6 lugares). Varal 2: vermelho, amarelo, azul (9 lugares). O Jajá põe uma verde fora de ordem e, no fim, a verde ganha a sua própria ordem.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,p)=>a+(b-a)*p,su=p=>{p=cl(p);return p*p*(3-2*p)},mod=(v,n)=>((v%n)+n)%n;
const tr=(c,cor,w)=>{c.strokeStyle=cor;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke()};
const COR={am:'#ffd52e',az:'#2f8df0',vm:'#f7404f',vd:'#45c25c'},LUZ={am:'#fff0a3',az:'#8cc4ff',vm:'#ff97a0',vd:'#a5eaa9'};
const DUAS=['am','az','am','az','am','az'],TRES=['vm','am','az','vm','am','az','vm','am','az'];
// ---- praça com casinhas de cor clara, para as bandeirinhas aparecerem bem
function casinha(A,x,y,w,h,k,porta,tipo){const c=A.c;A.caixa(x,y-h,w,h+20,6,k,8);if(tipo)A.poli([[x-18,y-h],[x+w/2,y-h-105],[x+w+18,y-h]],'#e9a583',8);else{A.caixa(x-12,y-h-30,w+24,40,8,'#fffaf0',8);for(let i=0;i<4;i++)A.circulo(x+w*(i+.5)/4,y-h-44,13,'#fffaf0',6)}
 const jan=(a,b)=>{A.caixa(a-32,b,64,82,[32,32,4,4],'#fffaf0',7);A.caixa(a-20,b+14,40,56,[20,20,2,2],'#9fd8ee',5);A.linha([[a,b+14],[a,b+70]],'#fffaf0',6)};
 jan(x+w*.3,y-h+45);jan(x+w*.74,y-h+45);A.caixa(x+w/2-38,y-130,76,150,[38,38,0,0],porta,7);A.circulo(x+w/2+20,y-55,6,'#fff0a3',4)}
function praca(A,t){const c=A.c,g=c.createLinearGradient(0,0,0,1200);g.addColorStop(0,'#8fdcf5');g.addColorStop(1,'#f2fcff');c.fillStyle=g;c.fillRect(0,0,1080,1920);
 for(const[x,y,s,v]of[[150,250,.9,10],[850,440,.7,7]])A.grupo(mod(t*v+x+160,1400)-160,y,s,0,()=>{c.fillStyle='#fff';c.beginPath();for(const[a,b,r]of[[-70,10,50],[0,-20,70],[75,10,52]]){c.moveTo(a+r,b);c.arc(a,b,r,0,7)}c.fill();c.beginPath();c.roundRect(-120,5,245,57,28);c.fill()});
 c.beginPath();c.moveTo(0,1920);for(let x=0;x<=1080;x+=30)c.lineTo(x,1010+S(x/210+.5)*45);c.lineTo(1080,1920);c.fillStyle='#c5eab4';c.fill();
 casinha(A,-70,1330,250,250,'#ffe3d3','#c99a86',1);casinha(A,205,1330,225,330,'#e6ddfa','#a594c9',0);casinha(A,455,1330,240,240,'#fdeec8','#c9ad7a',1);casinha(A,720,1330,220,320,'#d6f1ea','#86b8aa',0);casinha(A,960,1330,230,250,'#fddbe6','#cf98ad',1);
 c.fillStyle='#a3dd8d';c.fillRect(0,1325,1080,90);for(let i=0;i<14;i++)A.circulo(i*88-10,1335,34,i%2?'#8fd27c':'#9bd989',0);
 c.fillStyle='#f1dfc0';c.fillRect(0,1400,1080,520);c.fillStyle='#fbf0d9';c.fillRect(0,1396,1080,18);
 for(let j=0;j<5;j++)for(let i=0;i<8;i++){const y=1450+j*96;A.caixa(i*160-90+(j%2)*80,y,138,72,24,(i*3+j)%4?'#ead4b0':'#f7e9ce',0)}}
// ---- bandeirinha: origem no meio da borda de cima
function band(A,x,y,w,k,o={}){const c=A.c,h=w*1.32,b=S(o.f||0)*w*.07;A.grupo(x,y,o.s??1,o.r||0,()=>{
 const forma=()=>{c.beginPath();c.moveTo(-w/2,0);c.lineTo(w/2,0);c.quadraticCurveTo(w/2+b,h*.5,w/2+b*.6,h);c.lineTo(b*.6,h*.74);c.lineTo(-w/2+b*.6,h);c.quadraticCurveTo(-w/2+b,h*.5,-w/2,0);c.closePath()};
 forma();if(k==='?'){c.fillStyle='rgba(255,255,255,.75)';c.fill();c.setLineDash([w*.13,w*.13]);tr(c,L,7);c.setLineDash([]);A.texto('?',0,h*.42,w*.72,'#fff');return}
 c.fillStyle=COR[k];c.fill();c.save();c.clip();c.fillStyle=LUZ[k];c.fillRect(-w,0,w*2,h*.13);c.globalAlpha=.5;c.beginPath();c.moveTo(-w*.32,h*.2);c.quadraticCurveTo(-w*.32+b,h*.45,-w*.32+b,h*.62);tr(c,'#fff',w*.07);c.restore();forma();tr(c,L,8)})}
// ---- varal: a corda faz uma barriga; X = centro de cada lugar
const YC=x=>620+70*(1-((x-540)/510)**2),X=(i,n)=>n===6?140+i*160:124+i*104,LAR=n=>n===6?126:92;
const pop=u=>u<=0?0:A0(u/.45),A0=p=>{p=cl(p);return p>=1?1:1+Math.pow(2,-9*p)*S((p*8-.75)*2*PI/3)};
function postes(A){for(const x of[26,1054]){A.caixa(x-17,572,34,980,14,'#b98258',8);A.circulo(x,566,27,'#fff3dd',8);A.elipse(x,1552,46,14,'rgba(90,60,40,.2)',0)}}
// lista: cores (ou null); o.s(i) escala; o.destaca: índice que balança mais
function varal(A,t,lista,n,o={}){const c=A.c;c.beginPath();for(let x=30;x<=1050;x+=20)c.lineTo(x,YC(x));tr(c,L,15);c.beginPath();for(let x=30;x<=1050;x+=20)c.lineTo(x,YC(x));tr(c,'#fff3dd',6);
 for(let i=0;i<n;i++){const x=X(i,n),y=YC(x),k=lista[i],w=LAR(n);if(k){const s=o.s?o.s(i):1;if(s>0){const d=o.destaca===i;band(A,x,y-4,w,k,{s,f:t*2.6+i*.8,r:S(t*2.1+i*.7)*.03+(d?S(t*9)*.1:0)});if(k!=='?')A.caixa(x-8,y-22,16,34,6,'#e2a873',5)}}}}
const onda=(A,t,lista,n,h=22)=>varal(A,t,lista,n,{s:i=>1+.09*Math.max(0,S(t*6-i*.9))});
// ---- turma
const PX={fuba:195,jaja:530,pipa:862},PE=1742,ES=.64,PELE={fuba:'#c98a55',jaja:'#5fcb62',pipa:'#4d568c',tita:'#7fcdb8'};
// segura a bandeirinha na frente da barriga, com as duas mãos
function segura(A,x,y,s,nome,k,o={}){A.grupo(x,y-(o.pulo||0),s,o.giro||0,()=>{const w=nome==='tita'?236:220,Y=nome==='tita'?-318:-292;band(A,0,Y,w,k,{f:(o.t||0)*2,s:o.s??1});if(k!=='?')for(const d of[-1,1])A.elipse(d*w*.5,Y+24,34,28,PELE[nome],8)})}
function um(A,n,x,y,s,o,k,ks=1){A.personagem(n,x,y,s,{...o,braco:k?1.75:o.braco});if(k)segura(A,x,y,s,n,k,{...o,s:ks})}
function turma(A,t,o={},m={}){['fuba','jaja','pipa'].forEach((n,i)=>um(A,n,PX[n],PE,ES,{t:t+i*.6,olharY:-.7,olharX:[.35,0,-.35][i],braco:.6,...(o[n]||{})},m[n]))}
// ---- a Vovó prende com a vara. tip = lugar da ponta; lado -1 vara à esquerda dela, 1 à direita
const VY=1500,VS=.84;
function vara(A,vx,lado,tip,vy=VY){const h=[vx+lado*192,vy-322];A.linha([[h[0]+(h[0]-tip[0])*.25,h[1]+(h[1]-tip[1])*.25],tip],L,24);A.linha([[h[0]+(h[0]-tip[0])*.25,h[1]+(h[1]-tip[1])*.25],tip],'#e2a873',11);A.circulo(tip[0],tip[1],17,'#ff7aa8',7)}
const vov=(A,t,vx,lado,o={})=>vovo(A,vx,VY,VS,{t,olharY:-.7,olharX:lado*.5,...o,braco:lado<0?[-.95,o.livre??.7]:[o.livre??.7,-.95]});
// a bandeirinha sobe por trás de todos, com a ponta da vara
const sobe=(u,de,i,n,barr)=>{const k=su(u),x=X(i,n);return[lp(de[0],x,k)+S(k*PI)*barr,lp(de[1],YC(x)-4,k)]};
const TX=(A,s,t,t0,k='#ffd23f',tam=170,y=400)=>{if(t>=t0)A.texto(s,540,y,tam*A.quica((t-t0)/.4),k)};
const perg=(A,s,t,e)=>{if(!e.falando&&t>1)A.texto(s,540,400,160*(1+S(t*5)*.03),'#ffd23f')};
const conta=(t,T)=>T.filter(v=>t>=v).length;
// narração do padrão: a vara vai de lugar em lugar e a bandeirinha abre junto com o nome da cor
function padrao(A,t,T,lista,n,ladoDe,o={}){const k=conta(t,T),i=Math.min(k,T.length-1),j=Math.max(0,i-1),u=k>=T.length?1:su((t-(T[k]-.42))/.36),ld=q=>ladoDe(q),vx=q=>cl(X(q,n)-ld(q)*192,175,905);
 const a=k===0?0:j,x=lp(vx(a),vx(i),u),lado=u>.5?ld(i):ld(a),tip=[lp(X(a,n),X(i,n),u),lp(YC(X(a,n)),YC(X(i,n)),u)-10+S(u*PI)*18];
 vara(A,x,lado,tip);varal(A,t,lista.map((c,q)=>q<T.length?c:null),n,{s:q=>pop(t-T[q]+.02)});vov(A,t,x,lado,{boca:0,pulo:abs(S(u*PI*2))*10})}
const LD=[-1,-1,-1,1,1,1],LT=[-1,-1,-1,-1,1,1,1,1,1];
const T3=[.18,1.21,2.07,2.93,3.79],T7=[2.02,2.98,3.94,4.75,5.2,5.65];
const ERR=['vm','am','az','vm','am','az','vm','vd','az'];
const vento=(A,t)=>{for(let i=0;i<6;i++){const x=mod(i*260+t*820,1500)-250,y=520+i*112;const c=A.c;c.save();c.globalAlpha=.75;c.beginPath();c.moveTo(x-150,y);c.bezierCurveTo(x-60,y-30,x+20,y+26,x+90,y-6);if(i%2)c.bezierCurveTo(x+150,y-40,x+120,y-84,x+82,y-58);tr(c,'#fff',11);c.restore()}};
function cesta(A,x,y,s,cores){A.grupo(x,y,s,0,()=>{A.elipse(0,2,170,20,'rgba(90,60,40,.2)',0);cores.forEach((k,i)=>band(A,-88+i*176/(cores.length-1),-218+abs(i-(cores.length-1)/2)*16,82,k,{r:(i-(cores.length-1)/2)*.16}));
 A.poli([[-150,-130],[150,-130],[118,0],[-118,0]],'#e2a35f',9);for(let j=0;j<3;j++)for(let i=0;i<7;i++)A.caixa(-126+i*37+(j%2)*10,-104+j*34,24,15,6,j%2?'#c98544':'#f3c084',0);A.caixa(-168,-150,336,34,17,'#f0b673',8)})}
const fila=[['jaja',188,'vd'],['fuba',400,'am'],['pipa',602,'vd']],FS=.6,FY=1700;
const cenas=[
// 1. gancho: o vento bagunça tudo
{quem:'fuba',fala:'O vento misturou as bandeirinhas!',min:3.3,sons:[['vup',.05],['vup',.6],['vup',1.2],['vup',1.8],['pop',2.7]],desenha(A,t,e){praca(A,e.T);postes(A);varal(A,t,[],6);vento(A,t);
 const Q=['am','vm','az','vd','am','az','vm','am','az','vd'];Q.forEach((k,i)=>{const a=t*2.5+i*2*PI/10,vai=su((t-2.3-i*.05)/.7),x=lp(540+C(a)*(400-i%3*40),540,vai),y=lp(890+S(a)*(270-i%2*60),1640,vai);band(A,x,y-50,100,k,{r:S(t*5+i)*.55,f:t*8+i,s:vai>=1?0:1-.3*vai})});
 [['pipa',860,.7],['fuba',215,.7]].forEach(([n,x,s],i)=>A.personagem(n,x,1700,s,{t:t+i,boca:n==='fuba'?e.boca:0,emocao:n==='pipa'&&t<2.6?'surpreso':'feliz',braco:t<2.5?-.7+S(t*11+i)*.3:.4,olharX:C(t*2.5),olharY:t<2.6?-.8:.3,giro:t<2.4?S(t*6+i)*.05:0}));
 cesta(A,540,1810,1,t>2.75?['am','vm','az','vd','am']:[])}},
// 2. o padrão de duas cores
{quem:'narrador',fala:'Amarelo, azul, amarelo, azul, amarelo!',min:5.2,sons:T3.map(v=>['pop',v]),desenha(A,t,e){praca(A,e.T);postes(A);const k=conta(t,T3);padrao(A,t,T3,DUAS,6,i=>LD[i]);turma(A,t,Object.fromEntries(['fuba','jaja','pipa'].map(n=>[n,{olharX:lp(-.6,.6,cl(k/5)),pulo:k?S(cl((t-T3[k-1])/.4)*PI)*24:0,braco:.4}])))}},
// 3. pergunta 1
{quem:'narrador',fala:'Qual é a cor que vem depois?',pausa:2.9,sons:[['pop',.1]],desenha(A,t,e){praca(A,e.T);postes(A);vara(A,732,1,[930,1010]);onda(A,t,[...DUAS.slice(0,5),'?'],6);vov(A,t,732,1,{olharX:e.falando?.6:0,olharY:e.falando?-.7:0});turma(A,t,{fuba:{olharX:.7,giro:S(t*4)*.03},jaja:{olharX:0,olharY:-.1,braco:[.5,-.9+S(t*5)*.12]},pipa:{olharX:-.5,giro:-S(t*4)*.03}},{fuba:'am',pipa:'az'});perg(A,'QUAL COR?',t,e)}},
// 4. azul
{quem:'pipa',fala:'A cor azul! Ficou tudo em ordem!',min:3.9,sons:[['vup',.2],['pop',1.05],['plim',1.4]],desenha(A,t,e){praca(A,e.T);if(t>1.1)A.confete(t,30);postes(A);const u=(t-.15)/.9,p=sobe(u,[880,1550],5,6,60);vara(A,740,1,u<1?[Math.max(935,p[0]),Math.min(p[1],1000)]:[940,YC(940)-10]);if(u<1){varal(A,t,DUAS.slice(0,5),6);band(A,...p,126,'az',{f:t*6})}else onda(A,t,DUAS,6);vov(A,t,740,1,{emocao:u>1.2?'rindo':'feliz'});const h=n=>u>1?abs(S(t*6+n))*24:0;turma(A,t,{fuba:{emocao:u>1?'rindo':'feliz',pulo:h(0),braco:u>1?-.6:.6},jaja:{emocao:u>1?'rindo':'feliz',pulo:h(1),braco:u>1?-.6:.6},pipa:{boca:e.boca,pulo:h(2),braco:-.5}});TX(A,'AZUL!',t,1.05,'#7cc4ff',200)}},
// 5. o padrão de três cores
{quem:'narrador',fala:'Agora são três cores: vermelho, amarelo, azul!',min:6.5,sons:T7.map(v=>['pop',v]),desenha(A,t,e){praca(A,e.T);postes(A);const k=conta(t,T7);padrao(A,t,T7,TRES,9,i=>LT[i]);turma(A,t,Object.fromEntries(['fuba','jaja','pipa'].map((n,i)=>[n,{olharX:lp(-.6,.3,cl(k/6)),pulo:k&&(k-1)%3===i?S(cl((t-T7[k-1])/.45)*PI)*50:0,braco:k&&(k-1)%3===i?-.6:.6}])),{fuba:t>T7[0]?'vm':null,jaja:t>T7[1]?'am':null,pipa:t>T7[2]?'az':null});if(t<2)TX(A,'3 CORES',t,.8,'#ffd23f',190)}},
// 6. pergunta 2
{quem:'narrador',fala:'E agora, qual cor vem depois?',pausa:2.9,sons:[['pop',.1]],desenha(A,t,e){praca(A,e.T);postes(A);vara(A,556,1,[735,1010]);onda(A,t,[...TRES.slice(0,6),'?'],9);vov(A,t,556,1,{olharX:e.falando?.5:0,olharY:e.falando?-.7:0});turma(A,t,{fuba:{olharX:.7},jaja:{olharX:0,olharY:-.1,giro:S(t*4)*.04},pipa:{olharX:-.3}},{fuba:'am',jaja:'az',pipa:'vm'});perg(A,'QUAL COR?',t,e)}},
// 7. vermelha; o Jajá quer escolher e manda uma verde
{quem:'jaja',fala:'É a vermelha! Agora deixa comigo!',min:4.1,sons:[['vup',.2],['pop',1.05],['plim',1.1],['boing',2.1],['vup',2.6],['pop',3.5]],desenha(A,t,e){praca(A,e.T);postes(A);const u=(t-.15)/.9,v=(t-2.6)/.9,p=sobe(u,[880,1550],6,9,40),q=sobe(v,[600,1500],7,9,120),m=su((t-1.4)/.6),vx=lp(556,660,m),tip=v>0?(v<1?[Math.max(q[0],vx+190),Math.min(q[1],1000)]:[852,YC(852)-10]):u<1?[Math.max(748,p[0]),Math.min(p[1],1000)]:[lp(748,850,m),lp(YC(748)-10,1000,m)];
 vara(A,vx,1,tip);varal(A,t,[...TRES.slice(0,6),u>=1?'vm':null,v>=1?'vd':null],9,{destaca:v>=1?7:-1});if(u<1)band(A,...p,92,'vm',{f:t*6});if(v>0&&v<1)band(A,...q,92,'vd',{f:t*6});vov(A,t,vx,1,{emocao:v>0?'rindo':'feliz'});
 turma(A,t,{jaja:{boca:e.boca,olharY:t>1.6&&t<2.6?.2:-.6,pulo:t>1.9&&t<2.6?abs(S(t*9))*30:0,emocao:v>.9?'rindo':'feliz'},fuba:{emocao:v>.95?'surpreso':'feliz'},pipa:{emocao:v>.95?'surpreso':'feliz'}},{jaja:t>1.95&&v<=0?'vd':null})}},
// 8. pergunta 3: qual está errada
{quem:'narrador',fala:'Uma cor está errada! Você achou?',pausa:2.8,sons:[['pop',.3],['boing',1]],desenha(A,t,e){praca(A,e.T);postes(A);vara(A,756,1,[950,1010]);varal(A,t,ERR,9,{s:i=>i===8?pop(t-.3):1+.09*Math.max(0,S(t*5-i*.9))});vov(A,t,756,1,{olharX:e.falando?-.2:0,olharY:e.falando?-.8:0,giro:S(t*3)*.02});turma(A,t,{fuba:{olharX:e.falando?.7:0,olharY:e.falando?-.8:0,braco:[.6,-.9+S(t*5)*.12]},jaja:{olharX:S(t*1.7)*.9,olharY:-.1,braco:.9,giro:S(t*2)*.05},pipa:{olharX:e.falando?-.3:0,olharY:e.falando?-.8:0,braco:[-.9+S(t*5)*.12,.6]}});perg(A,'QUAL É?',t,e)}},
// 9. foi o Jajá
{quem:'jaja',fala:'Eu que coloquei! O verde é a minha cor!',min:3.7,sons:[['vup',.05],['boing',.7],['plim',1.7]],desenha(A,t,e){praca(A,e.T);postes(A);const u=su(t/.7),l=[...ERR];l[7]=u>.35?'?':null;varal(A,t,l,9);if(u<1)band(A,lp(852,560,u)+S(u*PI)*190,lp(680,1420,u),lp(92,230,u),'vd',{f:t*8,r:S(t*8)*.2});
 A.personagem('fuba',165,1520,.56,{t,emocao:t>1.2?'rindo':'feliz',olharX:.8,olharY:.2,braco:.5});A.personagem('pipa',895,1520,.56,{t:t+1,emocao:t>1.2?'rindo':'feliz',olharX:-.8,olharY:.2,braco:.5});
 um(A,'jaja',525,1745,1.08,{t,boca:e.boca,emocao:t>3?'rindo':'feliz',olharY:t<.6?-.4:0,giro:t>.8?S(t*5)*.05:0,pulo:t>1.6?abs(S(t*5))*18:0,braco:.4},u>=1?'vd':null)}},
// 10. a amarela no lugar
{quem:'pipa',fala:'Agora sim, a amarela no lugar certo!',min:3.6,sons:[['vup',.3],['pop',1.35],['plim',1.6]],desenha(A,t,e){praca(A,e.T);if(t>1.4)A.confete(t,30);postes(A);const u=(t-.35)/1,p=sobe(u,[880,1550],7,9,70),l=[...TRES];if(u<1)l[7]=null;vara(A,652,1,u<1?[Math.max(845,p[0]),Math.min(p[1],1000)]:[852,YC(852)-10]);if(u<1){varal(A,t,l,9);band(A,...p,92,'am',{f:t*6})}else onda(A,t,l,9);vov(A,t,652,1,{emocao:u>1.2?'rindo':'feliz'});const f=u>1;turma(A,t,{fuba:{emocao:f?'rindo':'feliz',pulo:f?abs(S(t*6))*22:0,braco:f?-.6:.6},jaja:{emocao:f?'rindo':'feliz',pulo:f?abs(S(t*6+1))*22:0},pipa:{boca:e.boca,pulo:f?abs(S(t*6+2))*22:0,braco:f?-.5:.6}},{jaja:'vd'});TX(A,'EM ORDEM!',t,1.4,'#ffd23f',165)}},
// 11. a turma vira varal: verde, amarelo, verde...
{quem:'narrador',fala:'Que cor está faltando na fila?',pausa:3,sons:[['boing',.15],['boing',.6],['boing',1.05],['pop',1.55]],desenha(A,t,e){praca(A,e.T);postes(A);varal(A,t,TRES,9);const T=[.12,.57,1.02],f=t-(e.dur-3);
 fila.forEach(([n,x,k],i)=>um(A,n,x,FY,FS,{t:t+i,vira:n==='jaja',olharX:f>0?0:n==='jaja'?-.5:.5,pulo:S(cl((t-T[i])/.45)*PI)*70,giro:f>0?S(t*3)*.04:0,braco:.6},t>=T[i]?k:null,pop(t-T[i]+.02)));
 if(t>1.5){const s=pop(t-1.5);A.elipse(905,FY+4,110,16,'rgba(90,60,40,.18)',0);band(A,905,FY-300,190,'?',{s:s*(1+S(t*5)*.03)})}perg(A,'QUAL COR?',t,e)}},
// 12. piada final: a Vovó completa a ordem e todos balançam como no varal
{quem:'fuba',fala:'A Vovó Tita trouxe a amarela!',min:4.4,sons:[['tum',.1],['tum',.4],['tum',.7],['boing',1.05],['plim',1.5],['pop',2.7],['plim',3.2]],desenha(A,t,e){praca(A,e.T);if(t>1.2)A.confete(t,36);postes(A);onda(A,t,TRES,9);const x=lp(1330,884,su(t/1.05)),b=t>1.8,g=b?S((t-1.8)*3.6)*.06:0,h=i=>b?Math.max(0,S((t-1.8)*5+i*PI))*46:0;
 const V2={t,emocao:t>1?'rindo':'feliz',olharX:-.4,giro:t<1.05?S(t*12)*.04:g,pulo:h(3)+(t>1.05&&t<1.5?S((t-1.05)/.45*PI)*50:0)};vovo(A,x,FY,.64,{...V2,braco:1.75});segura(A,x,FY,.64,'tita','am',V2);
 fila.forEach(([n,x,k],i)=>um(A,n,x,FY,FS,{t:t+i,vira:n==='jaja',boca:n==='fuba'?e.boca:0,emocao:n!=='fuba'&&t>1.1?'rindo':'feliz',olharX:t<1.6?(n==='jaja'?-.9:.9):0,giro:g,pulo:h(i),braco:.6},k));TX(A,'FIM!',t,3.2,'#ffd23f',210)}}];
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
module.exports={titulo:'Bandeirinhas: qual cor vem depois? 🎏',
descricao:'O vento misturou as bandeirinhas da praça! Descubra com a Turma do Fubá qual cor vem depois, primeiro com duas cores e depois com três, e ache a que ficou fora de ordem. Quem prende tudo no alto é a Vovó Tita, que é adulta.\n#desenhoinfantil #cores #turmadofubá',
capa:{texto:'QUAL COR?',t:10.3},musica:{bpm:116,tom:60,melodia:[0,null,4,null,7,null,4,null,9,null,7,null,4,2,0,null,5,null,9,null,7,null,4,null,2,4,5,2,0,null,null,null],baixo:[0,0,5,0,5,0,7,0]},cenas};
