// Conta as conchas: seis conchas na areia, mas a roxa muda de lugar. Dentro dela mora um caranguejo-eremita.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mod=(v,n)=>((v%n)+n)%n,lp=(a,b,p)=>a+(b-a)*p,su=p=>{p=cl(p);return p*p*(3-2*p)};
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,p)=>{const x=hx(a),y=hx(b);return'rgb('+x.map((v,i)=>Math.round(v+(y[i]-v)*cl(p)))+')'};
// praia com restinga ao fundo; rola = deslocamento para a direita em px
function praia(A,t,rola=0){const c=A.c,g=c.createLinearGradient(0,0,0,1050);g.addColorStop(0,'#7fd8ff');g.addColorStop(1,'#e2f8ff');c.fillStyle=g;c.fillRect(0,0,1080,1920);
 A.grupo(880,270,1,t*.15,()=>{for(let i=0;i<12;i++){c.rotate(PI/6);A.caixa(-11,125,22,50,11,'#ffc93c',0)}});A.circulo(880,270,105,'#ffd95a',0);
 for(const[x,y,s,v]of[[200,340,.95,14],[760,560,.65,9]])A.grupo(mod(t*v+x-rola*.05,1400)-160,y,s,0,()=>{c.fillStyle='#fff';c.beginPath();c.arc(-70,10,50,0,7);c.arc(0,-20,70,0,7);c.arc(75,10,52,0,7);c.fill();c.fillRect(-75,5,150,57)});
 c.fillStyle='#37bde2';c.fillRect(0,930,1080,300);for(let k=0;k<3;k++){c.beginPath();for(let x=0;x<=1080;x+=20)c.lineTo(x,965+k*50+S((x+rola*.2)/70+t*1.5+k)*7);c.strokeStyle='#bdf0ff';c.lineWidth=7;c.stroke()}
 const faixa=(y,h,k,f,p)=>{c.beginPath();c.moveTo(0,1920);for(let x=0;x<=1080;x+=20)c.lineTo(x,y+S((x+rola*p)/210+f)*h);c.lineTo(1080,1920);c.fillStyle=k;c.fill()};
 c.save();c.translate(0,S(t*1.1)*6);faixa(1098,10,'#ffffff',1,.45);c.restore();faixa(1118,10,'#f3cf85',1,.45);
 // moitas baixas da restinga
 for(let i=0;i<5;i++){const x=mod(i*330+70-rola*.45,1650)-280,y=1150+(i%2)*14;for(let k=-3;k<=3;k++)A.grupo(x+k*22,y,1,k*.2+S(t*1.6+i+k)*.04,()=>A.elipse(0,-34,13,44-abs(k)*5,['#63b56a','#7fc873'][abs(k)%2],0))}
 faixa(1190,14,'#ffe3a1',2.4,1);
 for(let i=0;i<26;i++){const x=mod(i*211-rola,1300)-110,y=1260+(i*137)%600;A.elipse(x,y,9+i%3*3,5,i%2?'#f0c976':'#fff1c9',0)}}
// ---- conchas: origem no meio da base, ~150 x 140. O caranguejo-eremita mora na roxa (casa 4 da fila)
const OUT=(c,cor,w=9)=>{c.fillStyle=cor;c.fill();c.strokeStyle=L;c.lineWidth=w;c.lineJoin=c.lineCap='round';c.stroke()};
function leque(A,k,k2){const c=A.c;A.caixa(-30,-22,60,24,9,k2,8);c.beginPath();c.moveTo(-18,-8);for(let i=0;i<=5;i++){const a=PI+.12+i*(PI-.24)/5,b=a+(PI-.24)/10,p=[C(a)*72,-46+S(a)*78];if(!i)c.lineTo(...p);if(i<5){const a2=a+(PI-.24)/5;c.quadraticCurveTo(C(b)*90,-46+S(b)*98,C(a2)*72,-46+S(a2)*78)}}c.lineTo(18,-8);c.closePath();OUT(c,k);for(let i=1;i<5;i++){const a=PI+.12+i*(PI-.24)/5;A.linha([[C(a)*14,-22],[C(a)*62,-46+S(a)*66]],k2,7)}}
function espiral(A,k,k2){const c=A.c;for(const[x,y,r]of[[-62,-126,17],[-38,-100,33]])A.circulo(x,y,r,k,9);A.circulo(2,-62,64,k,9);c.beginPath();for(let i=0;i<=30;i++){const a=-2.5+i*.2,r=44-i*1.05;const p=[-6+C(a)*r,-72+S(a)*r];i?c.lineTo(...p):c.moveTo(...p)}c.strokeStyle=k2;c.lineWidth=9;c.lineCap='round';c.stroke();A.linha([[-58,-108],[-30,-124]],k2,7);A.elipse(36,-38,29,35,'#fff0d6',8,.15);A.elipse(39,-35,17,23,'#6b3f56',0,.15)}
const K=[['leque','#ff8fb0','#e0607f'],['espiral','#6fc3f7','#2f8fd0'],['leque','#ffd84f','#e0a820'],['espiral','#b98cf2','#7f4fc4'],['leque','#ff9f4d','#dd6f1e'],['espiral','#7fd67a','#3f9f48']];
const concha=(A,i,x,y,s=1,rot=0)=>{A.c.save();A.c.globalAlpha*=.16;A.elipse(x,y+3,84*s,13*s,'#000',0);A.c.restore();A.grupo(x,y,s,rot,()=>(K[i][0]==='leque'?leque:espiral)(A,K[i][1],K[i][2]))};
const X=i=>140+i*160,Y=1600,R=3; // fila; R = casa da roxa
// caranguejo-eremita: sai 0..1 = quanto aparece; pes = mostra só os pezinhos
function eremita(A,x,y,s,o={}){const c=A.c,t=o.t||0,q=o.sai||0,w=o.anda?S(t*16):0,pe=Math.max(q,o.pes||0),CO='#ff8a5c',CE='#e8623c',top=(o.pulo||0)+pe*16*s;c.save();c.globalAlpha*=.16;A.elipse(x+20*s,y+3,100*s,13*s,'#000',0);c.restore();A.grupo(x,y-top,s*(1),(o.rot||0)+w*.03,()=>{
 if(pe>.02)for(let i=0;i<4;i++){const px=[-44,-14,40,74][i],l=(i%2?w:-w)*9;A.linha([[px*.7+10,-18],[px,-14+14*pe],[px+(i>1?14:-14)*pe+l,-6+22*pe-Math.max(0,l)]],L,17);A.linha([[px*.7+10,-18],[px,-14+14*pe],[px+(i>1?14:-14)*pe+l,-6+22*pe-Math.max(0,l)]],CE,8)}
 espiral(A,K[R][1],K[R][2]);
 if(q>.02){const bx=lp(39,56,q),by=lp(-35,-42,q);A.grupo(bx,by,q,0,()=>{
  const g=o.garra??.3;for(const l of[-1,1]){const ex=l*66,ey=-6-g*34;A.linha([[l*34,6],[ex,ey+16]],L,24);A.linha([[l*34,6],[ex,ey+16]],CO,13);A.grupo(ex+l*4,ey,1,l*(.35+S(t*7+l)*.12*g),()=>{c.beginPath();c.moveTo(0,22);c.bezierCurveTo(-32,14,-32,-26,-12,-44);c.lineTo(0,-16);c.lineTo(14,-42);c.bezierCurveTo(34,-22,30,14,0,22);c.closePath();OUT(c,CE,8)})}
  for(const l of[-1,1]){A.linha([[l*14,-22],[l*19,-56]],L,19);A.linha([[l*14,-22],[l*19,-56]],CO,9)}A.elipse(0,0,46,37,CO,8);
  for(const l of[-1,1]){const ox=l*21,oy=-64;if(o.rindo||t%3.1<.13){A.circulo(ox,oy,19,CO,7);c.beginPath();c.arc(ox,oy+4,9,PI,2*PI);c.strokeStyle=L;c.lineWidth=6;c.stroke()}else{A.circulo(ox,oy,20,'#fff',7);A.circulo(ox+(o.olharX||0)*6,oy+(o.olharY||0)*6,11,L,0);A.circulo(ox+(o.olharX||0)*6-4,oy+(o.olharY||0)*6-4,4,'#fff',0)}}
  A.elipse(-29,4,9,6,'#ff5f6d',0);A.elipse(29,4,9,6,'#ff5f6d',0);const b=o.boca||0;if(b>.08||o.rindo){const k=Math.max(b,o.rindo?.5:0);c.beginPath();c.moveTo(-15,4);c.quadraticCurveTo(0,9,15,4);c.quadraticCurveTo(12,8+k*26,0,8+k*26);c.quadraticCurveTo(-12,8+k*26,-15,4);c.closePath();OUT(c,'#a3324a',6)}else{c.beginPath();c.arc(0,1,13,.3,PI-.3);c.strokeStyle=L;c.lineWidth=6;c.stroke()}})}})}
// fila com 6 lugares; rox = função que desenha a roxa no lugar dela (ou nada)
const fila=(A,t,o={})=>{for(let i=0;i<6;i++)if(i!==R){const p=o.pulo?o.pulo(i):0;concha(A,i,X(i),Y-p,.95)}};
const roxa=(A,p=0,rot=0)=>concha(A,R,X(R),Y-p,.95,rot);
const num=(A,n,x,t,k='#ffd23f')=>{const q=A.quica(t/.35);if(t>0)A.texto(n+'',x,Y-205,128*q,k)};
const salto=t=>t>0&&t<.4?S(t/.4*PI)*46:0;
function castelo(A,x=905,y=1330){const k='#f5c66b',k2='#d99f45';A.c.save();A.c.globalAlpha=.16;A.elipse(x,y+6,165,20,'#000',0);A.c.restore();const am=(x0,y0,n,w)=>{for(let i=0;i<n;i++)A.caixa(x0+i*w*1.6,y0-24,w,34,5,k,8)};
 am(x-58,y-240,4,24);A.caixa(x-64,y-240,128,240,10,k,9);am(x-138,y-128,2,30);am(x+58,y-128,2,30);A.caixa(x-145,y-128,290,132,12,k,9);A.c.beginPath();A.c.moveTo(x-30,y);A.c.lineTo(x-30,y-46);A.c.arc(x,y-46,30,PI,0);A.c.lineTo(x+30,y);A.c.closePath();OUT(A.c,'#a86c40',8);A.elipse(x,y-180,18,24,'#a86c40',8);for(const[a,b]of[[-104,-74],[-88,-28],[96,-84],[108,-36],[60,-70]])A.elipse(x+a,y+b,10,5,k2,0)}
const TOPO=[905,1330-258];
const LUG=[['jaja',150],['fuba',400],['pipa',650]];
const turma=(A,t,o={})=>LUG.forEach(([n,x],i)=>A.personagem(n,x,1330,.7,{t:t+i*1.1,braco:.6,...(o.todos||{}),...(o[n]||{}),pulo:o.pulo?o.pulo(i):0}));
const conta=d=>k=>.15+d*k; // instante de cada palavra dentro da fala
const F6=[.055,.16,.27,.39,.53,.69],F5=[.055,.155,.27,.375,.5];
const cenas=[
// 1. gancho: uma das conchas dá um passinho quando ninguém olha
{quem:'fuba',fala:'Eu achei seis conchas bonitas!',min:4.4,sons:[['pop',.2],['boing',2.5],['boing',2.95],['boing',4.05]],desenha(A,t,e){praia(A,t);const v=t>3.3,a=t>3.3&&t<3.9;A.personagem('fuba',540,1400,1.12,{t,boca:e.boca,olharX:t<2.3?S(t*2)*.6:v?.55:-1,olharY:v?1:t<2.3?.9:-.2,emocao:a||v?'surpreso':'feliz',braco:t<2.3?[-.3+S(t*5)*.2,.4]:[.4,.4]});fila(A,t);
 const p=su((t-2.4)/.45)*34+su((t-2.85)/.45)*34-su((t-3.95)/.4)*68,h=[2.4,2.85,3.95].reduce((s,q)=>s+(t>q&&t<q+.43?S((t-q)/.43*PI)*44:0),0);A.grupo(0,p*1.45,1,0,()=>roxa(A,h,h/44*.12))}},
// 2. primeira conta
{quem:'narrador',fala:'Um, dois, três, quatro, cinco, seis conchas!',min:4.4,pausa:.7,desenha(A,t,e){praia(A,t);castelo(A);const T=F6.map(conta(dv(e,.7)));turma(A,t,{todos:{olharY:.8,emocao:t>T[5]+.5?'rindo':'feliz'},pulo:i=>t>T[5]+.4?abs(S(t*7+i))*26:0});fila(A,t,{pulo:i=>salto(t-T[i])});roxa(A,salto(t-T[3]));T.forEach((q,i)=>num(A,i+1,X(i),t-q));if(t>T[5]+.4)A.texto('6 CONCHAS!',540,440,170*A.quica((t-T[5]-.4)/.4),'#ffd23f')}},
// 3. enquanto o Jajá fala, a roxa foge para o castelo
{quem:'jaja',fala:'Agora sou eu que vou contar!',min:4.1,sons:[['boing',1],['vup',2.4],['boing',2.95],['plim',3.6]],desenha(A,t,e){praia(A,t);castelo(A);const f=t>1;turma(A,t,{jaja:{boca:e.boca,braco:[-.9+S(t*7)*.2,-.6],emocao:'feliz',pulo:0},fuba:{olharX:-1,emocao:'feliz'},pipa:{olharX:-1,emocao:'feliz'}});const lug=foge(t);if(t>1)marca(A);fila(A,t);if(!f)roxa(A);else{concha(A,R,lug[0],lug[1],lp(.95,.8,cl((t-1)/2)),S(t*13)*.07*(t<3.6))}}},
// 4. só cinco!
{quem:'jaja',fala:'Um, dois, três, quatro, cinco. Só tem cinco?',min:4.9,pausa:.8,sons:[['boing',3.85]],desenha(A,t,e){praia(A,t);castelo(A);const T=F5.map(conta(dv(e,.8))),s=t>T[4]+1.2;turma(A,t,{todos:{olharY:.9,emocao:s?'surpreso':'feliz',braco:s?-.3:.6},jaja:{boca:e.boca,olharY:.9,olharX:cl((X([0,1,2,4,5][T.filter(q=>t>q).length-1]||0)-150)/500),emocao:s?'surpreso':'feliz',braco:s?-.4:[.5,.1]}});marca(A,s);noTopo(A,0);[0,1,2,4,5].forEach((k,i)=>{concha(A,k,X(k),Y-salto(t-T[i]),.95);num(A,i+1,X(k),t-T[i])});if(s)A.texto('SÓ 5?',540,440,190*A.quica((t-T[4]-1.2)/.4),'#ffd23f')}},
// 5. procura
{quem:'narrador',fala:'Onde está a concha roxa?',pausa:3,sons:[['pop',.1],['boing',3.3]],desenha(A,t,e){praia(A,t);castelo(A);turma(A,t,{todos:{braco:.4},jaja:{olharX:S(t*2.2),olharY:.6,giro:S(t*2.2)*.05},fuba:{olharX:-S(t*2.2),olharY:.4,giro:-S(t*2.2)*.05,braco:[-.95,.4]},pipa:{olharX:-1,olharY:.8,giro:-.04}});marca(A,true);noTopo(A,t>3.1&&t<3.9?S(t*24)*.1:0);fila(A,t);if(!e.falando&&t>1)A.texto('CADÊ A ROXA?',540,440,130*(1+S(t*5)*.03),'#d3b1ff')}},
// 6. achou, ela volta
{quem:'pipa',fala:'Eu achei! Ela subiu no castelo!',min:3.9,sons:[['plim',.1],['vup',2.3],['boing',2.85],['tum',3.4]],desenha(A,t,e){praia(A,t);castelo(A);turma(A,t,{todos:{olharX:1,olharY:t<2.4?-.2:.8,emocao:t<1?'surpreso':'feliz',braco:.4},pipa:{boca:e.boca,olharX:1,olharY:t<2.4?-.2:.8,braco:[.5,-.35],emocao:'feliz'}});if(t<3.35)marca(A);fila(A,t);const k=cl((t-2.3)/1.1);if(k<=0)noTopo(A,S(t*5)*.05);else {const a=cl(k/.5),b=cl((k-.5)/.5);concha(A,R,b?lp(925,X(R),b):lp(TOPO[0],925,a),b?lp(1445,Y,b)-S(b*PI)*25:lp(TOPO[1],1445,a*a)-S(a*PI)*50,lp(.8,.95,k),b<1?-b*2*PI:0)};if(t>3.45)A.texto('VOLTOU!',540,440,180*A.quica((t-3.45)/.4),'#a8f07a')}},
// 7. fingem dormir; aparecem uns pezinhos
{quem:'fuba',fala:'Vamos fingir que estamos dormindo!',min:4.6,sons:[['pop',2.7],['boing',3.1],['boing',3.7]],desenha(A,t,e){praia(A,t);castelo(A);const z=t>1.5&&!e.falando,esp=t>3.8;turma(A,t,{todos:{emocao:z&&!esp?'dormindo':esp?'surpreso':'feliz',olharY:.9,braco:.85,giro:z?S(t*2)*.03:0},fuba:{boca:e.boca,emocao:z&&!esp?'dormindo':esp?'surpreso':'feliz',olharY:.9,olharX:.4,braco:.85}});fila(A,t);const p=cl((t-2.7)/.3)*(1-cl((t-4.1)/.15)),d=su((t-3)/.5)*30-su((t-3.55)/.5)*30;eremita(A,X(R)+d,Y,.95,{t,pes:p,anda:t>3&&t<4.05})}},
// 8. quem mora ali?
{quem:'narrador',fala:'Quem será que mora aí dentro?',pausa:2.8,sons:[['pop',.1],['boing',2.8]],desenha(A,t,e){perto(A,t,{olharX:.0});const m=S(t*9)*.02*(t%1.6<.5);casa(A,m);const s=3.4,cx=490+39*s,cy=1660-35*s;if(t%2.2>.16)for(const q of[-21,21]){A.circulo(cx+q,cy-8,17,'#fff',0);A.circulo(cx+q+S(t*1.7)*5,cy-8,9,L,0)}if(!e.falando&&t>1)A.texto('QUEM É?',540,440,170*(1+S(t*5)*.03),'#ffd23f')}},
// 9. o eremita
{quem:'narrador',fala:'É um carã guejo bem simpático!'/* grafia só para a voz não embolar */,min:3.9,pausa:.8,sons:[['boing',.35],['plim',.7],['pop',2.6]],desenha(A,t,e){perto(A,t,{s:t<1.5?'surpreso':'rindo',pulo:t>1.5});const q=A.quica((t-.3)/.7);eremita(A,480,1660,3.4,{t:t+.3,sai:cl(q,0,1.08),garra:t>1?.6+S(t*8)*.5:.1,rindo:t>2.8,olharX:S(t*2)*.6,olharY:-.4});if(t>.9)A.texto('CARANGUEJO!',540,440,132*A.quica((t-.9)/.5),'#ffb08a')}},
// 10. ele fala
{quem:'nico',fala:'Olá! Esta concha é a minha casa!',min:3.8,pausa:.5,sons:[['pop',.1]],desenha(A,t,e){perto(A,t+4,{});eremita(A,480,1660,3.4,{t:t+.3,sai:1,boca:e.boca,garra:.4+S(t*6)*.4,olharY:-.1,pulo:abs(S(t*5))*18})}},
// 11. todos contam
{quem:'pipa',fala:'Conte as seis conchas com a gente!',pausa:3.7,sons:[0,1,2,3,4,5].map(i=>['pop',2.85+i*.5]),desenha(A,t,e){const T=N6(e);praia(A,t);castelo(A);turma(A,t,{todos:{olharY:.7,emocao:t>T[5]+.4?'rindo':'feliz',braco:.3+S(t*5)*.2},pipa:{boca:e.boca,olharY:e.falando?0:.7,braco:e.falando?-.5:.3,emocao:t>T[5]+.4?'rindo':'feliz'}});fila(A,t,{pulo:i=>salto(t-T[i])});eremita(A,X(R)-16,Y,.8,{t,sai:1,garra:t>T[3]?.7:.1,rindo:t>T[3],pulo:salto(t-T[3])});T.forEach((q,i)=>num(A,i+1,X(i),t-q))}},
// 12. o caranguejo conta os amigos
{quem:'nico',fala:'E eu contei três amigos novos!',min:4.8,sons:[['pop',.5],['pop',1.1],['pop',1.7],['plim',3]],desenha(A,t,e){praia(A,t);const f=t>2.9;if(f)A.confete(t,34);LUG.forEach(([n],i)=>{const x=[190,540,870][i],q=t-.5-i*.6;A.personagem(n,x,1330,.8,{t:t+i,emocao:f?'rindo':q>0?'surpreso':'feliz',olharX:[.5,0,-.4][i],olharY:.8,braco:f?-.8:.5,pulo:salto(q)+(f?abs(S(t*6+i))*30:0)});if(q>0&&!f)A.texto(i+1+'',x,735,130*A.quica(q/.35),'#ffd23f')});eremita(A,510,1690,2.1,{t,sai:1,boca:e.boca,rindo:f,garra:.7+S(t*8)*.4,olharY:-.8,olharX:cl(t<.5?0:t<1.1?-1:t<1.7?0:1,-1,1),pulo:f?abs(S(t*6))*24:0});if(f)A.texto('FIM!',540,440,210*A.quica((t-2.9)/.6),'#ffd23f')}}];
// duração da voz da cena (sem supor o valor): só vale quando a cena segue a voz
function dv(e,p){return Math.max(1,e.dur-.15-p)}
const N6=e=>[0,1,2,3,4,5].map(i=>e.dur-3.7+.2+i*.5);
const foge=t=>{const u=t-1,P=[[X(R),Y],[665,1462],[1000,1440],[1010,1330-150],TOPO],T=[0,.7,1.4,1.95,2.6];for(let i=0;i<4;i++)if(u<T[i+1]){const k=cl((u-T[i])/(T[i+1]-T[i]));return[lp(P[i][0],P[i+1][0],k),lp(P[i][1],P[i+1][1],k)-(i>1?S(k*PI)*120:abs(S(k*PI*3))*20)]}return TOPO};
const noTopo=(A,r)=>A.grupo(TOPO[0],TOPO[1],.8,r,()=>espiral(A,K[R][1],K[R][2]));
const marca=(A,q)=>{A.elipse(X(R),Y-6,62,16,'#e6bd6c',0);A.elipse(X(R),Y-3,44,9,'#d6a552',0);if(q)A.texto('?',X(R),Y-85,130,'#d3b1ff')};
function perto(A,t,o){praia(A,t);[['jaja',185,1290,.78],['pipa',885,1290,.72],['fuba',545,1230,.78]].forEach(([n,x,y,s],i)=>A.personagem(n,x,y,s,{t:t+i,vira:n==='pipa',olharX:n==='pipa'?.4:[.6,0,0][i],olharY:.9,emocao:o.s||'feliz',braco:o.pulo?-.6:.6,pulo:o.pulo?abs(S(t*6+i))*24:0}))}
const casa=(A,r)=>concha(A,R,490,1660,3.4,r);
module.exports={titulo:'Conta as conchas de 1 a 6 🐚',
descricao:'O Fubá achou seis conchas na praia, mas a conta não fecha: uma concha sai andando! Conte de 1 a 6 com a turma e descubra quem mora na concha roxa. Na praia, vá com um adulto e deixe as conchas na areia, porque elas podem ser a casa de alguém.\n#desenhoinfantil #contar #turmadofubá',
capa:{texto:'CADÊ A ROXA?',t:21},musica:{bpm:110,tom:64,melodia:[0,null,2,4,null,7,4,null,9,null,7,4,null,2,4,null,5,null,4,2,null,0,2,null,4,null,7,null,0,null,null,null],baixo:[0,9,5,7,0,9,7,0]},cenas};
