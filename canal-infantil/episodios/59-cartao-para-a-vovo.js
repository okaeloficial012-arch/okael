// Um cartão para a Vovó Tita: cada um desenha uma parte do retrato e a criança olha a vovó pela janela para dizer o que falta.
// O retrato é todo feito de riscos de giz de cera (listas de pontos), assim o lápis gigante acompanha a ponta do risco.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,p)=>a+(b-a)*p,su=p=>{p=cl(p);return p*p*(3-2*p)},mod=(v,n)=>((v%n)+n)%n;
const tr=(c,cor,w)=>{c.strokeStyle=cor;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke()};
// ---- giz de cera
const elo=(cx,cy,rx,ry,w=.04,a0=-1.6,v=1.05,f=3)=>{const p=[];for(let i=0;i<=48;i++){const a=a0+i/48*2*PI*v,r=1+S(a*f+cx)*w+S(a*7+cy)*w*.4;p.push([cx+C(a)*rx*r,cy+S(a)*ry*r])}return p};
const zig=(cx,cy,rx,ry,n)=>{const p=[];for(let i=0;i<=n;i++){const y=-ry+2*ry*i/n,x=rx*Math.sqrt(Math.max(0,1-(y/ry)**2))*(i%2?1:-1)*(.93+.05*S(i*2.3));p.push([cx+x,cy+y])}return p};
const cam=(p,k)=>{let T=0;const d=[0];for(let i=1;i<p.length;i++)d.push(T+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const q=T*cl(k),o=[p[0]];for(let i=1;i<p.length;i++){if(d[i]<=q)o.push(p[i]);else{const u=(q-d[i-1])/(d[i]-d[i-1]);o.push([lp(p[i-1][0],p[i][0],u),lp(p[i-1][1],p[i][1],u)]);break}}return o};
const comp=p=>p.reduce((s,q,i)=>i?s+Math.hypot(q[0]-p[i-1][0],q[1]-p[i-1][1]):0,0);
const risco=(A,p,q,w)=>{if(p.length<2)return;A.linha(p,q,w);A.c.save();A.c.setLineDash([w*.8,w*1.7,w*.3,w]);A.linha(p.map(([x,y])=>[x-w*.18,y-w*.2]),'rgba(255,255,255,.3)',w*.22);A.c.restore()};
// desenha uma lista de riscos [pontos,cor,grossura] até a fração k e devolve onde está a ponta
function riscos(A,l,k){const T=l.map(r=>comp(r[0])+40),tot=T.reduce((a,b)=>a+b,0);let q=tot*cl(k),pt=l[0][0][0],cor=l[0][1];l.forEach((r,i)=>{if(q<=0)return;const p=cam(r[0],q/T[i]*1.0001);risco(A,p,r[1],r[2]);pt=p.at(-1);cor=r[1];q-=T[i]});return[pt,cor]}
const PARTE={
 cabeca:[[zig(10,-62,140,120,13),'#97dcc8',21],[elo(10,-62,152,130,.03),'#2f8f78',12]],
 corpo:[[zig(0,168,92,92,9),'#f8dc84',23],[elo(0,168,100,102,.04),'#c79a2e',11],[elo(-58,292,44,24,.06),'#2f8f78',12],[elo(62,300,56,20,.06),'#2f8f78',12],[[[-86,100],[-150,60],[-205,74],[-228,50],[-205,74],[-232,86]],'#2f8f78',13],[[[90,104],[150,150],[196,128],[222,104],[196,128],[226,136]],'#2f8f78',13]],
 cabelo:[[elo(-156,-62,26,28,.1,0,1.7),'#a5aed2',11],[elo(176,-34,32,28,.1,2,1.7),'#a5aed2',11]],
 olhos:[[elo(-44,-98,10,10,0),L,17],[elo(76,-92,15,15,0),L,20]],
 casco:[[zig(-14,150,205,172,13),'#d39a5a',27],[elo(-14,150,214,182,.045,-2,1.06,4),'#8a5427',15],[elo(-172,120,20,22,.1),'#ff8a3d',12],[elo(150,215,26,22,.1),'#ff8a3d',12],[elo(-140,232,17,17,.1),'#ffd23f',12],[elo(160,58,15,17,.1),'#ffd23f',12]],
 oculos:[[elo(-52,-100,70,64,.07,0,1.05,9),'#ef4f9b',14],[[[18,-104],[32,-116],[44,-104]],'#ef4f9b',13],[[[44,-146],[130,-138],[136,-54],[50,-48],[42,-148]],'#ef4f9b',14],[[[134,-116],[170,-142],[192,-126],[214,-154],[238,-136]],'#ef4f9b',13]],
 chapeu:[[zig(28,-262,72,66,9),'#ffe07a',20],[[[-50,-172],[-60,-262],[-22,-330],[22,-300],[66,-336],[112,-262],[104,-186]],'#d99a1c',13],[[[-182,-146],[-60,-188],[60,-200],[206,-222]],'#d99a1c',22],[[[-52,-216],[20,-234],[106,-240]],'#ef4f9b',22],[elo(128,-250,40,40,.32,0,1.02,5),'#ff5d73',13],[elo(128,-250,10,10,.1),'#ffb020',14]]};
const SOR=[[[[-168,-46],[-140,-8],[-100,18],[-56,26]],'#ff7a1a',22],[[[-52,8],[-8,30],[40,32],[84,16]],'#1f9e46',22],[[[88,34],[136,16],[176,-20],[196,-68]],'#2f5fe0',22]];
function retrato(A,r){const c=A.c,pt={};if(r.casco>0)pt.casco=riscos(A,PARTE.casco,r.casco);
 if(r.casco>0){A.elipse(10,-62,146,124,'#fffaf0',0);A.elipse(0,168,96,98,'#fffaf0',0)}
 for(const n of['corpo','cabeca','cabelo','olhos']){const k=r[n]??1;if(k>0)pt[n]=riscos(A,PARTE[n],k)}
 if(r.oculos>0)pt.oculos=riscos(A,PARTE.oculos,r.oculos);
 if(r.sorriso>0)pt.sorriso=SOR.map(q=>riscos(A,[q],r.sorriso));
 if(r.chapeu>0)pt.chapeu=riscos(A,PARTE.chapeu,r.chapeu);return pt}
const CHEIO={casco:1,oculos:1,sorriso:1,chapeu:1};
// ---- retrato maluco que a Vovó fez deles
const mv=(l,dx,dy)=>l.map(([p,q,w])=>[p.map(([x,y])=>[x+dx,y+dy]),q,w]);
const MALUCO=[
 // Fubá: a laranja é maior do que ele
 ...mv([[zig(0,-206,104,90,9),'#ffb04a',23],[elo(0,-206,114,98,.04),'#ee7d12',13],[[[4,-302],[40,-328],[70,-310],[10,-300]],'#35a853',13],
 [zig(0,0,74,92,9),'#d29a66',21],[elo(0,0,84,100,.06),'#7d4d2c',12],[elo(-84,-76,18,18,.1),'#7d4d2c',11],[elo(86,-80,28,30,.1),'#7d4d2c',11],[elo(-30,-34,15,15,0),L,10],[elo(36,-40,28,28,.05),L,10],[elo(-28,-32,4,4,0),L,10],[elo(40,-38,9,9,0),L,12],[[[-50,18],[-20,46],[24,48],[62,12]],L,11],[[[-32,100],[-38,200],[-72,204]],'#7d4d2c',12],[[[34,100],[38,138],[72,140]],'#7d4d2c',12]],-222,52),
 // Pipa: corpo pequeno e bico gigante
 [zig(0,92,60,84,8),'#5560a8',20],[elo(0,92,68,92,.06),'#2d3363',12],[[[-22,184],[-30,266],[-58,272]],'#ff8a2b',12],[[[22,184],[30,240],[58,242]],'#ff8a2b',12],[[[-64,70],[-112,30],[-90,76],[-128,86],[-74,108]],'#2d3363',12],
 [[[20,18],[60,-120],[170,-196],[290,-180],[334,-70],[300,-88],[180,-100],[90,-40],[36,34]],'#e8661a',15],[[[44,-10],[88,-46],[74,-82],[132,-74],[122,-128],[182,-108],[176,-172],[232,-112],[238,-168],[282,-104],[292,-150],[314,-98]],'#ffb04a',22],
 [elo(-34,14,34,34,.05),L,11],[elo(-30,16,8,8,0),L,13],[elo(24,18,17,17,.05),L,10],[elo(26,18,4,4,0),L,11],[[[-46,-26],[-74,-90]],'#2d3363',12],[[[-24,-26],[-26,-110]],'#2d3363',12],[[[-2,-22],[22,-84]],'#2d3363',12],
 // Jajá: seis pernas, dentes tortos e rabo em caracol
 [zig(196,100,96,58,7),'#85da80',22],[elo(196,100,106,66,.05),'#2b8a3a',12],...[112,146,180,214,248,280].map((x,i)=>[[[x,156],[x+(i%2?10:-10),206+i%3*22],[x+(i%2?28:-28),210+i%3*22]],'#2b8a3a',11]),
 [elo(150,22,26,26,.06),L,10],[elo(154,24,7,7,0),L,12],[elo(222,10,17,17,.06),L,10],[elo(222,12,4,4,0),L,11],[[[114,94],[132,122],[150,96],[170,124],[188,98],[208,126],[228,98],[250,122],[270,92]],L,11],[Array.from({length:34},(_,i)=>{const a=i*.36,r=54-i*1.35;return[300+C(a)*r*.62,-2+S(a)*r]}),'#2b8a3a',13]];
// ---- Vovó Tita (mesma dos outros episódios); oc = quanto entorta os óculos e o chapéu
const V='#7fcdb8';
const chapeu=A=>{const c=A.c;A.elipse(0,-545,222,42,'#ffdf8a');c.beginPath();c.moveTo(-122,-552);c.bezierCurveTo(-118,-690,118,-690,122,-552);c.quadraticCurveTo(0,-528,-122,-552);c.closePath();c.fillStyle='#ffe9a8';c.fill();tr(c,L,9);c.beginPath();c.moveTo(-118,-574);c.quadraticCurveTo(0,-546,118,-574);c.strokeStyle='#ff7aa8';c.lineWidth=26;c.lineCap='butt';c.stroke()};
const casco=A=>{A.elipse(0,-235,198,208,'#a8743f',9);for(let i=0;i<10;i++){const a=i*PI/5+.3;A.elipse(C(a)*172,-235+S(a)*182,20,15,'#c99556',0,a)}};
function vovo(A,x,y,s,o={}){const c=A.c,t=o.t||0,b=Array.isArray(o.braco)?o.braco:[o.braco??.7,o.braco??.7],resp=1+S(t*2.6)*.01,oc=o.oc||0;c.save();c.globalAlpha*=.18;A.elipse(x,y+6,205*s,30*s,'#000',0);c.restore();
 A.grupo(x,y-(o.pulo||0),[s,s*resp],o.giro||0,()=>{casco(A);A.elipse(-78,-22,58,30,V);A.elipse(78,-22,58,30,V);A.elipse(0,-205,146,178,'#f6e3a4');for(const q of[-270,-205,-140])A.linha([[-88,q],[88,q]],'#dcc27a',7);A.linha([[0,-320],[0,-60]],'#dcc27a',7);
  for(const i of[0,1]){const d=i?1:-1;A.grupo(d*135,-275,1,d*b[i],()=>A.elipse(d*62,0,72,29,V))}
  for(const d of[-1,1]){A.circulo(d*132,-485,36,'#fff',8);A.circulo(d*146,-440,28,'#fff',8)}A.elipse(0,-445,142,122,V);
  for(const d of[-1,1]){const X=d*56,Y=-458;A.circulo(X,Y,46,'#fff',0);if(o.emocao==='rindo'||t%3.7<.13){c.beginPath();c.arc(X,Y+10,24,PI,2*PI);tr(c,L,10)}else{A.circulo(X+(o.olharX||0)*14,Y+(o.olharY||0)*14,21,L,0);A.circulo(X+(o.olharX||0)*14-7,Y+(o.olharY||0)*14-8,7,'#fff',0)}A.elipse(d*106,-398,22,14,'#ff9d9d',0)}
  A.grupo(0,-458,1,oc,()=>{for(const d of[-1,1]){A.circulo(d*56,0,46,null,17);c.beginPath();c.arc(d*56,0,46,0,2*PI);tr(c,'#e0559a',11)}A.linha([[-10,-4],[10,-4]],'#e0559a',11)});A.elipse(-10,-414,6,5,L,0);A.elipse(10,-414,6,5,L,0);
  const q=o.boca||0;if(q>.08||o.emocao==='rindo'){const h=14+Math.max(q,.25)*46;c.beginPath();c.moveTo(-42,-390);c.quadraticCurveTo(0,-380,42,-390);c.quadraticCurveTo(34,-390+h,0,-390+h);c.quadraticCurveTo(-34,-390+h,-42,-390);c.closePath();c.fillStyle='#a3324a';c.fill();tr(c,L,8)}else{c.beginPath();c.arc(0,-408,34,PI*.18,PI*.82);tr(c,L,9)}A.grupo(0,-545,1,-oc*.7,()=>{A.c.translate(0,545);chapeu(A)})})}
// ---- sala de desenho, com a janela para o jardim
const JX=205,JY=725; // centro da janela
function regador(A,x,y,s,t){A.grupo(x,y,s,.25,()=>{A.linha([[44,-20],[108,-62]],L,26);A.linha([[44,-20],[108,-62]],'#5aa9e6',12);A.poli([[94,-86],[128,-56],[112,-40],[84,-66]],'#5aa9e6',8);A.caixa(-50,-60,98,92,16,'#5aa9e6',9);A.c.beginPath();A.c.arc(-50,-16,30,PI*.5,PI*1.5);tr(A.c,L,10)});for(let i=0;i<6;i++){const u=mod(t*1.3+i/6,1);A.elipse(x+(118+(i%3)*12+u*26)*s,y+(-20+u*150)*s,6*s+1,10*s+1,'#7fd0f7',0)}}
const flor=(A,x,y,s,q,t)=>{A.linha([[x,y],[x+S(t+x)*3,y-60*s]],'#3f9a4c',8*s);for(let k=0;k<6;k++)A.circulo(x+S(t+x)*3+C(k*PI/3)*17*s,y-64*s+S(k*PI/3)*17*s,12*s,q,0);A.circulo(x+S(t+x)*3,y-64*s,10*s,'#ffb020',0)};
function sala(A,T,o={}){const c=A.c;c.fillStyle='#ffe2c4';c.fillRect(0,0,1080,1920);for(let i=0;i<10;i++){c.fillStyle='#ffd8b2';c.fillRect(i*120,0,60,1330)}
 // varal de bandeirinhas de papel lá no alto
 c.beginPath();c.moveTo(-10,120);c.quadraticCurveTo(540,215,1090,120);tr(c,'#b98a6a',7);for(let i=0;i<9;i++){const u=(i+.5)/9,x=1080*u,y=120+4*u*(1-u)*47;A.poli([[x-38,y],[x+38,y],[x+S(T*1.5+i)*5,y+66]],['#ff8fa3','#7cc8f5','#ffd23f','#9be08a'][i%4],0)}
 c.fillStyle='#c08a5c';c.fillRect(0,1330,1080,600);for(let i=0;i<6;i++)A.linha([[0,1420+i*100],[1080,1420+i*100]],'#b17c50',6);A.caixa(-20,1308,1120,36,6,'#fff3dd',8);
 A.elipse(560,1650,600,180,'#8ccbe0',0);A.elipse(560,1650,540,152,'#a9dcec',0);
 // janela
 c.save();c.beginPath();c.rect(JX-165,JY-225,330,450);c.clip();const g=c.createLinearGradient(0,JY-225,0,JY+225);g.addColorStop(0,'#86d3f7');g.addColorStop(1,'#e6fae0');c.fillStyle=g;c.fillRect(JX-165,JY-225,330,450);A.circulo(JX-100,JY+120,110,'#8fd487',0);A.circulo(JX+110,JY+130,120,'#7cc977',0);c.fillStyle='#8fd77e';c.fillRect(JX-165,JY+140,330,100);
 if(o.vovo!==0){vovo(A,JX-22+(o.dx||0),JY+205,.5,{t:T,olharX:.7,olharY:.8,braco:[.8,.05],...o.jan});regador(A,JX+87+(o.dx||0),JY+72,.42,T)}
 [[-140,'#ff8fb0'],[-104,'#fff'],[62,'#ffd6e4'],[100,'#ff8fb0'],[140,'#fff']].forEach(([x,q])=>flor(A,JX+x,JY+228,.8,q,T));c.restore();
 A.caixa(JX-165,JY-225,330,450,16,null,22);c.beginPath();c.roundRect(JX-165,JY-225,330,450,16);tr(c,'#fff',12);A.caixa(JX-190,JY+222,380,34,10,'#fff',8)}
// cavalete com o cartão. r = partes do retrato; tre = tremida
const CC=[700,835];
function cartao(A,o={}){const g=o.g||0,z=o.z||1;let pt;const[x,y]=o.em||CC;
 if(!o.solto){for(const[a,b]of[[[x-130,y-380],[x-250,1440]],[[x+130,y-380],[x+250,1440]]]){A.linha([a,b],L,40);A.linha([a,b],'#b9804e',23)}A.linha([[x-270,y+382],[x+270,y+382]],L,50);A.linha([[x-270,y+382],[x+270,y+382]],'#d09a63',32)}
 A.grupo(x,y,z,g,()=>{A.caixa(-290,-356,610,724,14,'#e9a3bd',9);A.caixa(-304,-368,608,728,14,'#fffaf0',10);A.caixa(-286,-350,572,692,10,null,0);for(let i=0;i<4;i++){const h=[[-262,-326],[262,-326],[-262,318],[262,318]][i];coracao(A,h[0],h[1],.5,'#ff8fa3',0)}pt=retrato(A,o.r||{})});
 return q=>{const c=C(g)*z,s=S(g)*z;return[x+q[0]*c-q[1]*s,y+q[0]*s+q[1]*c]}}
function coracao(A,x,y,s,q,w=8){A.grupo(x,y,s,0,()=>{const c=A.c;c.beginPath();c.moveTo(0,34);c.bezierCurveTo(-70,-14,-34,-58,0,-24);c.bezierCurveTo(34,-58,70,-14,0,34);c.closePath();c.fillStyle=q;c.fill();if(w)tr(c,L,w)})}
// ---- quem desenha
const OM={fuba:[130,235],jaja:[112,240],pipa:[120,250]},PEL={fuba:'#c98a55',jaja:'#5fcb62',pipa:'#4d568c'};
const mao=(n,x,y,s,d,a)=>[x+d*s*(OM[n][0]+112*C(a)),y-s*OM[n][1]+s*112*S(a)];
function lapis(A,p,h,q){const d=Math.hypot(p[0]-h[0],p[1]-h[1]),l=Math.max(430,d+70),a=Math.atan2(h[1]-p[1],h[0]-p[0]);A.grupo(p[0],p[1],1,a,()=>{A.poli([[0,0],[50,-21],[50,21]],'#fff3dd',8);A.poli([[0,0],[24,-10],[24,10]],q,0);A.caixa(48,-25,l-48,50,12,q,9);A.caixa(82,-21,26,42,0,'#fff',0);A.caixa(l-62,-21,20,42,0,'#fff',0);A.linha([[125,-11],[l-90,-11]],'rgba(255,255,255,.45)',7)})}
// n desenha a ponta p (na tela) com a cor q; ang do braço fixo no alto
function artista(A,n,x,y,s,p,q,o={}){const an=o.ang??-.75,h=mao(n,x,y-(o.pulo||0),s,1,an);lapis(A,p,h,q);A.personagem(n,x,y,s,{olharX:cl((p[0]-x)/260,-1,1),olharY:-.9,braco:[.6,an],...o});A.circulo(h[0],h[1],27*s+6,PEL[n],7)}
const olha=(A,t,l,o={})=>l.forEach(([n,x,v,op],j)=>A.personagem(n,x,1640,.6,{t:t+j*1.3,vira:v,olharX:v?-.5:.5,olharY:-.8,braco:.6,pulo:abs(S(t*4+j))*10,...o,...op}));
const falta=(A,t,e,x,y,rx,ry)=>{if(t<.5)return;const c=A.c,k=1+S(t*6)*.05;c.save();c.setLineDash([26,24]);c.lineDashOffset=-t*50;c.beginPath();c.ellipse(CC[0]+x,CC[1]+y,rx*k,ry*k,0,0,7);tr(c,'#fff',26);tr(c,'#e6005c',13);c.restore();if(!e.falando&&t>1)A.texto('O QUE FALTA?',540,350,132*(1+S(t*5)*.03),'#ffd23f')};
const pt=(A,pp,k)=>{let r;A.c.save();A.c.globalAlpha=0;r=riscos(A,pp,k);A.c.restore();return r};
// cena de pergunta: os três olham o retrato
const pergunta=(A,t,e,r,z,ordem)=>{sala(A,e.T);cartao(A,{r});olha(A,t,ordem);falta(A,t,e,...z)};
const TRIO=[['fuba',165,false],['jaja',500,false],['pipa',890,true]];
const cenas=[
// 1. gancho: o lápis gigante faz a cabeça
{quem:'pipa',fala:'Vamos fazer um cartão surpresa!',min:3.2,sons:[['vup',.1],['vup',.9],['vup',1.7],['plim',2.8]],desenha(A,t,e){const k=.12+cl(t/2.5)*.88,ps=['cabeca','cabelo','corpo','olhos'],W=[.38,.1,.44,.08];let a=0,cur;const r={};ps.forEach((n,i)=>{const u=cl((k-a)/W[i]);r[n]=u;if(u>0)cur=[n,u];a+=W[i]});sala(A,e.T);const f=cartao(A,{r,g:S(t*13)*.006}),[p,q]=pt(A,PARTE[cur[0]],cur[1]),P=f(p);olha(A,t,[['fuba',150,false],['jaja',900,false]]);artista(A,'pipa',lp(430,520,cl((P[0]-450)/500)),1690,.76,P,q,{t,boca:e.boca,giro:S(t*12)*.02,pulo:abs(S(t*7))*16})}},
// 2. a modelo está na janela
{quem:'narrador',fala:'Olhe a Vovó Tita pela janela!',min:3,sons:[['pop',.2],['plim',1.2]],desenha(A,t,e){const z=1+.85*su((t-.1)/.8)*(1-su((t-e.dur+.55)/.5)),k=(z-1)/.85;A.grupo(0,lp(0,860-JY*1.85,k),z,0,()=>{sala(A,e.T,{jan:{emocao:t>2?'rindo':'feliz',olharX:t>1.4?0:.7,olharY:t>1.4?.1:.8}});cartao(A,{r:{}});olha(A,t,TRIO,{olharX:0})})}},
// 3. pergunta: casco
{quem:'narrador',fala:'O que falta nas costas dela?',pausa:2.6,sons:[['pop',.4]],desenha(A,t,e){pergunta(A,t,e,{},[-10,150,236,196],TRIO)}},
// 4. o Fubá faz o casco
{quem:'fuba',fala:'O casco! Vou fazer bem grande!',min:3.8,sons:[['plim',.1],['vup',.4],['vup',1.2],['vup',2],['pop',2.9],['pop',3.2]],desenha(A,t,e){const k=cl((t-.25)/3.2);sala(A,e.T);const f=cartao(A,{r:{casco:k},g:S(t*15)*.006}),[p,q]=pt(A,PARTE.casco,k),P=f(p);olha(A,t,[['pipa',150,false],['jaja',905,false]]);artista(A,'fuba',lp(420,590,cl((P[0]-480)/440)),1690,.76,P,q,{t,boca:e.boca,giro:S(t*12)*.03,emocao:t>3.5?'rindo':'feliz'})}},
// 5. pergunta: óculos
{quem:'narrador',fala:'O que falta para ela enxergar?',pausa:2.6,sons:[['pop',.4]],desenha(A,t,e){pergunta(A,t,e,{casco:1},[18,-98,190,86],[['pipa',150,false],['fuba',500,false],['jaja',885,false]])}},
// 6. o Jajá faz os óculos, e o rabo balança o cavalete
{quem:'jaja',fala:'Os óculos! Meu rabo balançou tudo!',min:4.2,sons:[['plim',.1],['boing',.9],['boing',1.6],['boing',2.3],['pop',3.2]],desenha(A,t,e){const k=cl((t-.3)/3),b=t>.7&&t<3.2?1:0;sala(A,e.T);const f=cartao(A,{r:{casco:1,oculos:k},g:S(t*21)*.028*b}),[p,q]=pt(A,PARTE.oculos,k),P=f(p);olha(A,t,[['pipa',150,false],['fuba',925,false]],{emocao:b?'surpreso':t>3.2?'rindo':'feliz'});artista(A,'jaja',510+S(t*21)*8*b,1690,.76,P,q,{t:t*(1+b*.0),boca:e.boca,giro:S(t*21)*.05*b,emocao:t>3.4&&!e.falando?'rindo':'feliz'})}},
// 7. pergunta: sorriso
{quem:'narrador',fala:'Ela está feliz! O que falta na boca?',pausa:2.6,sons:[['pop',.4]],desenha(A,t,e){pergunta(A,t,e,{casco:1,oculos:1},[12,8,176,62],TRIO)}},
// 8. o sorriso em três pedaços
{quem:'fuba',fala:'O sorriso! Cada um faz um pedaço!',min:3.8,sons:[['plim',.1],['vup',1.2],['vup',1.7],['vup',2.2],['plim',3.3]],desenha(A,t,e){const k=cl((t-.9)/2.2);sala(A,e.T);const f=cartao(A,{r:{casco:1,oculos:1,sorriso:k},g:S(t*13)*.005}),n=['fuba','jaja','pipa'],X=[230,560,850];const l=n.map((m,i)=>{const[p,q]=pt(A,[SOR[i]],Math.max(.001,k));return[m,f(p),q]});l.forEach(([m,P,q],i)=>artista(A,m,X[i],1690,.68,P,q,{t:t+i,boca:i?0:e.boca,ang:i===2?-.95:-.8,vira:false,pulo:0,emocao:t>3.3&&!(i===0&&e.falando)?'rindo':'feliz'}))}},
// 9. pergunta: chapéu
{quem:'narrador',fala:'E na cabeça, o que falta?',pausa:2.6,sons:[['pop',.4]],desenha(A,t,e){pergunta(A,t,e,{casco:1,oculos:1,sorriso:1},[20,-262,170,84],TRIO)}},
// 10. a Pipa voa e faz o chapéu
{quem:'pipa',fala:'O chapéu! Eu desenho voando!',min:3.6,sons:[['vup',.2],['plim',.5],['vup',1.3],['vup',2.1],['pop',2.9],['pop',3.4]],desenha(A,t,e){const k=cl((t-.5)/2.5),v=su(t/.6);sala(A,e.T);const f=cartao(A,{r:{casco:1,oculos:1,sorriso:1,chapeu:k}}),[p,q]=pt(A,PARTE.chapeu,k),P=f(p);const x=lp(480,300,v)+S(t*3)*12,y=lp(1640,1262,v)+S(t*5)*14,h=mao('pipa',x,y,.62,1,-.5);lapis(A,P,h,q);A.personagem('pipa',x,1640,.62,{t,pulo:1640-y,boca:e.boca,olharX:.8,olharY:-.7,braco:[S(t*22)*.8,-.5],giro:.05});A.circulo(h[0],h[1],23,PEL.pipa,7);olha(A,t,[['fuba',165,false],['jaja',860,false]])}},
// 11. ficou torto
{quem:'jaja',fala:'Ficou torto! Será que ela gosta?',min:3.5,sons:[['boing',.4],['pop',1.6]],desenha(A,t,e){sala(A,e.T,{vovo:t<1.6?1:0,dx:-360*su((t-.3)/1.1),jan:{olharX:-.6,olharY:.2,giro:t>.3?S(t*11)*.03:0}});cartao(A,{r:CHEIO,g:-.05*A.quica(t/.8)});olha(A,t,[['fuba',165,false,{olharX:-.4,olharY:-.6}],['pipa',890,true,{olharX:.6}]],{emocao:'feliz'});A.personagem('jaja',515,1690,.76,{t,boca:e.boca,olharX:S(t*2)*.6,olharY:t<1.6?-.9:0,giro:-.1*su(t/.6),braco:[-.2,.4]})}},
// 12. a Vovó chega e fica igual ao retrato
{quem:'tita',fala:'Sou eu! Que retrato mais lindo!',min:3.85,sons:[['tum',.2],['tum',.55],['plim',1.1],['boing',2.5]],desenha(A,t,e){sala(A,e.T,{vovo:0});cartao(A,{r:CHEIO,g:-.05});const k=A.quica((t-2.4)/.6);vovo(A,lp(-230,232,su(t/1)),1500,.92,{t,boca:e.boca,olharX:t<2.4?.9:0,olharY:t<2.4?-.6:0,braco:[1.15,t>2.4?.2:-.3],oc:-.3*k,giro:t<1?S(t*12)*.03:-.05*k,emocao:t>2.5&&!e.falando?'rindo':'feliz'});if(t>1)for(let i=0;i<5;i++){const u=mod(t*.5+i/5,1);A.c.save();A.c.globalAlpha=1-u;coracao(A,[60,390,180,330,480][i]+S(t*2+i)*14,lp(860,480,u),.7+i%2*.3,'#ff6b8f',7);A.c.restore()}baixo(A,t,t>2.5?'rindo':'feliz')}},
// 13. ela também fez um
{quem:'tita',fala:'Eu também desenhei vocês três!',min:3.1,sons:[['pop',.3],['vup',1.9]],desenha(A,t,e){sala(A,e.T,{vovo:0});cartao(A,{r:CHEIO,g:-.05});vovo(A,232,1500,.92,{t,boca:e.boca,oc:-.3,olharX:.5,olharY:.6,braco:[1.15,.1]});const z=su((t-.2)/.5);A.grupo(700,1010+(1-z)*30,.62*Math.max(.02,z),.04+S(t*9)*.02,()=>{A.caixa(-390,-370,780,740,16,'#8fd0f2',11);A.caixa(-345,-325,690,650,12,'#b5e2f8',6);coracao(A,0,0,3.2,'#ff8fa3',5)});baixo(A,t,'surpreso')}},
// 14. final
{quem:'jaja',fala:'Somos nós, ainda mais malucos!',min:4.5,sons:[['vup',.05],['plim',.4],['boing',1.4],['boing',2.4],['plim',3.2]],desenha(A,t,e){sala(A,e.T,{vovo:0});A.confete(t,30);const w=su(t/.45),f=t>2.5;vovo(A,214,1500,.84,{t,emocao:f?'rindo':'feliz',olharX:.7,oc:-.3,braco:[1.1,f?-.45:-.1],pulo:f?abs(S(t*6))*12:0});A.grupo(736,800,.79*Math.max(.05,abs(C((1-w)*PI*.5))),.03+S(t*3)*.012,()=>{A.caixa(-378,-372,776,744,16,'#8fd0f2',10);A.caixa(-388,-384,776,744,16,'#fffaf0',11);A.grupo(8,20,1.02,0,()=>MALUCO.forEach(r=>risco(A,...r)))});
 baixo(A,t,f?'rindo':'feliz',{jaja:e.boca},f);if(t>3.1)A.texto('FIM!',540,340,190*A.quica((t-3.1)/.5),'#ffd23f')}}];
// a turma na frente, embaixo
function baixo(A,t,em,b={},pula){[['fuba',400,false],['jaja',640,false],['pipa',925,true]].forEach(([n,x,v],i)=>A.personagem(n,x,1760,.56,{t:t+i,vira:v,boca:b[n]||0,emocao:b[n]>.08?'feliz':em,olharX:v?.5:-.5,olharY:-.7,braco:pula?-.5+S(t*9+i)*.2:.5,pulo:pula?abs(S(t*6+i))*22:0}))}
module.exports={titulo:'Um cartão para a Vovó Tita 💌',
descricao:'A turma faz um cartão surpresa, e cada um desenha uma parte do retrato da Vovó Tita. Olhe a vovó pela janela e diga o que falta! O retrato fica torto, engraçado e cheio de carinho, e a vovó também tem uma surpresa.\n#desenhoinfantil #desenhar #turmadofubá',
capa:{texto:'QUEM É?',t:44.4},musica:{bpm:108,tom:60,melodia:[0,null,4,null,7,null,5,4,2,null,5,null,9,null,7,null,4,null,7,9,12,null,9,7,5,4,2,null,0,null,null,null],baixo:[0,7,2,5,0,9,5,0]},cenas};
