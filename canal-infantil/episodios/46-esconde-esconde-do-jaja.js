// Esconde-esconde do Jajá: primeiro ele esconde só a cabeça, depois a barriga, depois tudo menos o rabo... e no fim quem some é o Fubá.
// Quintal comprido: x do mundo em pixels, chão em CH; a câmera (cx) anda de um esconderijo para o outro.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs,CH=1500;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,p)=>a+(b-a)*p,su=p=>{p=cl(p);return p*p*(3-2*p)},mod=(v,n)=>((v%n)+n)%n;
const tr=(c,k,w)=>{c.strokeStyle=k;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke()};
const MO=0,AV=1350,LE=2700,PA=4050; // moita, árvore, lençol, pátio com a moita do final
// ---- cenário
function quintal(A,t,cx){const c=A.c,g=c.createLinearGradient(0,0,0,1200);g.addColorStop(0,'#7fd3ff');g.addColorStop(1,'#eafbff');c.fillStyle=g;c.fillRect(0,0,1080,1920);
 A.grupo(890,250,1,t*.15,()=>{for(let i=0;i<12;i++){c.rotate(PI/6);A.caixa(-10,112,20,44,10,'#ffc93c',0)}});A.circulo(890,250,94,'#ffd95a',0);
 for(const[x,y,s,v]of[[200,300,.9,12],[900,520,.65,8]])A.grupo(mod(t*v+x-cx*.08,1400)-160,y,s,0,()=>{c.fillStyle='#fff';c.beginPath();for(const[a,b,r]of[[-70,10,50],[0,-20,70],[75,10,52]]){c.moveTo(a+r,b);c.arc(a,b,r,0,7)}c.fill();c.fillRect(-75,5,150,57)});
 const mo=(y,h,k,f,p)=>{c.beginPath();c.moveTo(0,1920);for(let x=0;x<=1080;x+=30)c.lineTo(x,y+S((x+cx*p)/250+f)*h);c.lineTo(1080,1920);c.fillStyle=k;c.fill()};mo(1010,45,'#b7e6a0',1,.2);mo(1090,26,'#9bdc86',3,.35);
 for(let i=-1;i<9;i++){const x=i*150-mod(cx*.7,150);A.caixa(x+18,1050,86,205,10,'#fff3d8',8);A.poli([[x+18,1056],[x+61,1005],[x+104,1056]],'#fff3d8',8)}for(const y of[1105,1185]){c.fillStyle='#ffe2ad';c.fillRect(0,y,1080,30);A.linha([[-9,y],[1090,y]],L,6);A.linha([[-9,y+30],[1090,y+30]],L,6)}
 c.fillStyle='#7ed172';c.fillRect(0,1240,1080,680);A.linha([[-9,1240],[1090,1240]],'#64b85c',9);c.fillStyle='#90dc83';c.beginPath();c.ellipse(540,1620,760,150,0,0,7);c.fill();
 for(let i=0;i<8;i++){const x=mod(i*311-cx,1500)-150,y=1660+(i*97)%200;for(let k=0;k<5;k++)A.circulo(x+C(k*PI*.4)*14,y+S(k*PI*.4)*14,10,['#fff','#ffb3c7','#ffe27a'][i%3],0);A.circulo(x,y,9,'#ffb020',0)}
 for(let i=0;i<9;i++){const x=mod(i*233+90-cx,1500)-150,y=1290+(i*61)%330;for(const d of[-1,0,1])A.linha([[x,y],[x+d*13,y-24]],'#5fb757',6)}}
// moita cheia de folhas: base no chão, 540 x 440 na escala 1
const FO=[[-205,-95,92],[-120,-215,108],[0,-300,122],[125,-215,108],[210,-95,92],[-90,-95,105],[95,-95,105],[0,-160,125]];
function moita(A,x,y,s,t,o={}){const c=A.c;c.save();c.globalAlpha=.16;A.elipse(x,y+6,300*s,30*s,'#000',0);c.restore();A.grupo(x,y,s,(o.mexe||0)*S(t*30)*.02,()=>{const f=(e,k)=>{for(const[a,b,r]of FO)A.circulo(a+S(t*2+a)*3,Math.min(b,-r+4),r+e,k,0)};f(9,L);f(0,o.k||'#4db35a');
 for(const[a,b,r]of FO){c.beginPath();c.arc(a,Math.min(b,-r+4),r*.68,PI*1.1,PI*1.6);tr(c,o.k?'#4fb892':'#7bd181',10)}for(const[a,b]of[[-150,-140],[120,-250],[30,-110],[-40,-330],[190,-70]]){for(let k=0;k<5;k++)A.circulo(a+C(k*PI*.4)*14,b+S(k*PI*.4)*14,11,'#ffd3e2',0);A.circulo(a,b,9,'#ffcf3f',0)}})}
function arvore(A,x,y,t){const c=A.c;c.save();c.globalAlpha=.16;A.elipse(x,y+6,250,30,'#000',0);c.restore();c.beginPath();c.moveTo(x-225,y+6);c.quadraticCurveTo(x-168,y-60,x-170,y-300);c.lineTo(x-165,y-760);c.lineTo(x+165,y-760);c.lineTo(x+170,y-300);c.quadraticCurveTo(x+168,y-60,x+225,y+6);c.closePath();c.fillStyle='#a87449';c.fill();tr(c,L,10);
 for(const[a,b,d]of[[-90,-130,150],[20,-260,170],[95,-90,130],[-60,-440,120],[90,-470,110]])A.linha([[x+a,y+b],[x+a+6,y+b-d]],'#8d5d38',10);
 const q=[[-300,-760,150],[300,-760,150],[-190,-930,180],[190,-930,180],[0,-1010,200],[0,-790,170]];for(const e of[9,0])for(const[a,b,r]of q)A.circulo(x+a+S(t*1.4+a)*5,y+b,r+e,e?L:'#58bd63',0);for(const[a,b,r]of q){c.beginPath();c.arc(x+a+S(t*1.4+a)*5,y+b,r*.7,PI*1.15,PI*1.6);tr(c,'#86d98b',12)}}
// lençol no varal, encostando na grama
const VA=-590;
function varal(A,x,y,t,fr){const c=A.c;if(!fr){for(const d of[-1,1]){A.linha([[x+d*475,y-20],[x+d*475,y-650]],L,34);A.linha([[x+d*475,y-20],[x+d*475,y-650]],'#c98f5c',18)}return}
 A.linha([[x-475,y-620],[x-280,y+VA-4],[x+280,y+VA-4],[x+475,y-620]],L,9);const w=u=>S(t*2.2+u*7)*10,pts=()=>{c.beginPath();c.moveTo(x-285,y+VA);c.lineTo(x+285,y+VA);c.lineTo(x+292+w(1),y-10);for(let i=12;i>=0;i--){const u=i/12;c.lineTo(x-292+584*u+w(u),y-8+S(u*19+t*2)*7)}c.closePath()};pts();c.fillStyle='#fff6e2';c.fill();c.save();c.clip();
 for(let i=0;i<4;i++){c.beginPath();c.moveTo(x-252+i*150,y+VA);c.quadraticCurveTo(x-252+i*150+w(i*.3)*2,y-300,x-252+i*150+w(i*.25),y);tr(c,'#a9def5',46)}for(let i=0;i<6;i++)A.estrela(x-178+(i%3)*150+w(i*.2),y-440+((i/3)|0)*250,30,'#ffd23f',S(t+i)*.2);c.restore();pts();tr(c,L,10);
 for(const d of[-250,-85,85,250])A.caixa(x+d-10,y+VA-34,20,58,7,'#ff7a8a',7)}
// ---- o rabo do Jajá, sozinho: nasce em x,y e aponta para a esquerda (rot gira)
function rabo(A,x,y,s,rot,t){const c=A.c,q=S(t*9)*34;A.grupo(x,y,s,rot,()=>{c.beginPath();c.moveTo(40,-62);c.bezierCurveTo(-70,-66,-150,-60+q*.3,-262,-96+q);c.bezierCurveTo(-215,10+q*.6,-90,62,40,66);c.closePath();c.fillStyle='#53b956';c.fill();tr(c,L,10);for(const[a,h]of[[-20,40],[-85,32],[-150,22]])A.linha([[a,-h+q*(-a)/420],[a-8,h*.7+q*(-a)/420]],'#3d9a45',9)})}
// Jajá de quatro, com a cabeça enfiada na moita (à direita). x = centro do corpo, y = chão
function bumbum(A,x,y,s,t){const c=A.c,b=S(t*9)*.035;c.save();c.globalAlpha=.18;A.elipse(x+10,y+6,225*s,28*s,'#000',0);c.restore();rabo(A,x-120*s,y-(250+abs(S(t*4.5))*10)*s,s*1.05,.28,t);A.grupo(x,y,s,b,()=>{A.elipse(105,-30,50,30,'#3d9a45');A.elipse(150,-90,36,70,'#5fcb62',9,-.25);A.elipse(125,-175,150,112,'#5fcb62',9,.2);A.elipse(-20,-190,178,160,'#5fcb62');A.elipse(60,-105,120,58,'#e6f7a8',0,.12);A.elipse(-78,-24,66,32,'#3d9a45');A.elipse(-50,-98,82,84,'#6dd66f',9);A.elipse(-95,-262,46,26,'#8be58b',0,-.5)})}
const folha=(A,x,y,s,r)=>A.grupo(x,y,s,r,()=>{A.elipse(0,0,40,20,'#4db35a',7);A.linha([[-26,0],[28,0]],'#7bd181',5)});
const riso=(t,k=5.5,h=20)=>abs(S(t*k))*h;
const perg=(A,s,t,e,tam=165,y=360)=>{if(!e.falando&&t>1)A.texto(s,540,y,tam*(1+S(t*5)*.03),'#ffd23f')};
// mundo: fn desenha com x do mundo e y = chão CH
function mundo(A,t,cx,fn){quintal(A,t,cx);A.grupo(540-cx,0,1,0,fn)}
const P=(A,n,x,y,s,o)=>A.personagem(n,x,y,s,o);
const procura=t=>({olharX:S(t*2.1),olharY:S(t*1.3)*.4-.1});
const CB=42; // câmera da moita
const moitaCena=(A,t,fn,mexe=0)=>mundo(A,t,CB,()=>{fn();moita(A,MO+300,CH,1,t,{mexe})});
const cenas=[
// 1. gancho: enfia só a cabeça
{quem:'jaja',fala:'Aqui ninguém vai me ver!',min:3.2,sons:[['vup',.6],['boing',.95],['boing',2.1]],desenha(A,t,e){moitaCena(A,t,()=>{if(t<.62)P(A,'jaja',MO-130,CH+10,.9,{t,boca:e.boca,vira:true,olharX:-.7,braco:[-.3,-.3],emocao:'rindo'});else{const k=su((t-.62)/.3);bumbum(A,lp(MO-230,MO-110,k),CH+16,1,t)}},t>.7&&t<1.4?1:0)}},
// 2. o Fubá conta
{quem:'fuba',fala:'Um, dois, três! Lá vou eu!',min:3.2,pausa:.35,sons:[['pop',.2],['pop',.65],['pop',1.1],['plim',1.8]],desenha(A,t,e){const d=e.dur-.5,a=t>d*.55;mundo(A,t+4,-1250,()=>{P(A,'fuba',-1250,CH,1.12,{t:t+4,boca:e.boca,emocao:a?'feliz':'dormindo',braco:a?[-.9,-.9]:[.9,.9],giro:a?0:S(t*7)*.03,pulo:a?riso(t,6,26):0,olharX:a?.6:0})})}},
// 3. pergunta 1
{quem:'narrador',fala:'Onde o Jajá se escondeu?',pausa:2.6,sons:[['boing',2.2],['boing',3.2]],desenha(A,t,e){moitaCena(A,t+8,()=>{P(A,'fuba',MO+330,1262,.68,{t:t+8,olharX:.9,olharY:-.2,braco:[.6,-1+S(t*3)*.1],vira:t%2.6>1.3});bumbum(A,MO-110,CH+16,1,t+8)});perg(A,'CADÊ ELE?',t,e)}},
// 4. achou
{quem:'fuba',fala:'Olhe o rabo do Jajá ali!',min:3.6,pausa:.5,sons:[['plim',.1],['vup',1.7],['boing',2]],desenha(A,t,e){const k=su((t-1.7)/.35);mundo(A,t+13,CB,()=>{P(A,'fuba',MO+330,1262,.68,{t:t+13,boca:e.boca,olharX:-.8,olharY:.7,braco:[.6,-.9],pulo:t<1?riso(t,8,24):0,emocao:!e.falando&&t>1?'rindo':'feliz'});if(k<=0)bumbum(A,MO-110,CH+16,1,t+13);moita(A,MO+300,CH,1,t+13,{mexe:k>0&&k<1?1:0});
 if(k>0){const h=S(k*PI)*40;P(A,'jaja',MO-190,CH+10,.9,{t:t+13,vira:true,emocao:t<2.7?'surpreso':'feliz',olharX:-.6,olharY:-.3,braco:t<2.7?[-.6,-.6]:.7,pulo:h,pisca:false});folha(A,MO-225,CH-545-h,1,-.4+S(t*4)*.1);folha(A,MO-150,CH-555-h,.9,.5)}})}},
// 5. agora esconde a barriga também: corre até a árvore
{quem:'jaja',fala:'Agora escondo a barriga também!',min:3.2,pausa:.5,sons:[['tum',.3],['tum',.65],['tum',1],['tum',1.35],['tum',1.7],['tum',2.05]],desenha(A,t,e){const k=su(t/(e.dur-.35)),x=lp(MO-190,AV,k);mundo(A,t+17,lp(CB,AV,k),()=>{moita(A,MO+300,CH-40,1,t+17);P(A,'jaja',x,CH-15,lp(.9,.8,k),{t:t+17,boca:e.boca,vira:true,andar:k<1,braco:[.9,.9]});arvore(A,AV,CH,t+17)})}},
// 6. pergunta 2
{quem:'pipa',fala:'Cadê o Jajá desta vez?',pausa:2.6,sons:[['pop',.5],['boing',2.2],['boing',3.2]],desenha(A,t,e){const T=t+21,k=A.quica((t-.45)/.4);mundo(A,T,AV,()=>{if(k>0)rabo(A,AV-lp(-60,130,k),CH-150,1.05,.12,T);arvore(A,AV,CH,T);P(A,'pipa',AV+345,CH+50,.68,{t:T,boca:e.boca,...procura(t),olharX:.3+S(t*2)*.6,braco:[.7,-.6+S(t*3)*.2]})});perg(A,'CADÊ ELE?',t,e)}},
// 7. achou de novo
{quem:'pipa',fala:'Esse rabo é do Jajá!',min:3.4,pausa:.6,sons:[['plim',.1],['vup',1.8],['boing',2]],desenha(A,t,e){const T=t+26,k=su((t-1.8)/.4),a=su(t/.9);mundo(A,T,AV,()=>{if(k<=0)rabo(A,AV-130,CH-150,1.05,.12,T);else if(k<1)P(A,'jaja',AV-lp(0,290,k),CH+10,.8,{t:T,vira:true,emocao:t<2.9?'surpreso':'rindo',braco:[-.5,.6],olharX:-.8,pisca:false});arvore(A,AV,CH,T);P(A,'pipa',AV+lp(345,330,a),CH+50,.68,{t:T,boca:e.boca,vira:true,olharX:.9,braco:[.7,-.5],pulo:t<1?riso(t,8,22):0,emocao:!e.falando&&t>1?'rindo':'feliz'});if(k>=1)P(A,'jaja',AV-290,CH+10,.8,{t:T,vira:true,emocao:t<2.9?'surpreso':'rindo',braco:[-.5,.6],olharX:-.8,pisca:false})})}},
// 8. agora esconde tudo: corre até o lençol
{quem:'jaja',fala:'Agora escondo tudo, até o rabo!',min:3.2,pausa:.5,sons:[['tum',.3],['tum',.65],['tum',1],['tum',1.35],['tum',1.7],['tum',2.05]],desenha(A,t,e){const T=t+30,k=su(t/(e.dur-.15)),x=lp(AV-290,LE,k);mundo(A,T,lp(AV,LE,k),()=>{arvore(A,AV,CH-40,T);varal(A,LE,CH-10,T,0);P(A,'jaja',x,lp(CH+10,CH-20,k),.8,{t:T,boca:e.boca,vira:true,andar:k<1,braco:[.9,.9]});varal(A,LE,CH-10,T,1)})}},
// 9. pergunta 3: o rabo aparece em cima do varal
{quem:'narrador',fala:'E agora, onde ele está?',pausa:2.6,sons:[['pop',.5],['boing',2.2],['boing',3.2]],desenha(A,t,e){lencol(A,t+34,{rabo:A.quica((t-.45)/.4),f:{...procura(t)},p:{...procura(t+1.5)}});perg(A,'CADÊ ELE?',t,e)}},
// 10. o rabo dá tchau
{quem:'fuba',fala:'O rabo está dando tchau!',min:3.7,pausa:1.3,sons:[['plim',.1],['vup',2],['boing',2.4]],desenha(A,t,e){const k=su((t-2)/.5);lencol(A,t+39,{rabo:k>0?1-k*2:1,sai:k,f:{boca:e.boca,olharX:.6,olharY:-.6,pulo:t<1?riso(t,8,18):0,emocao:!e.falando&&t>1.5?'rindo':'feliz',braco:[.6,-1]},p:{vira:true,olharX:.6,olharY:-.6,emocao:t>1.6?'rindo':'feliz'}})}},
// 11. pergunta 4: sumiu... está atrás do Fubá (o rabo só aparece depois da pergunta)
{quem:'fuba',fala:'Agora ele sumiu! Você está vendo?',pausa:2.9,sons:[['vup',.1],['boing',1]],desenha(A,t,e){const T=t+48,u=t-(e.dur-2.9),v=u<1.5,k=u<0?0:su((v?u:u-1.6)/.3)*(1-su((u-1.25)/.25)*(v?1:0)),l=u<0?null:-.9;final(A,T,{f:[-85,{boca:e.boca,...(l?{olharX:l}:procura(t)),braco:[1.15,1.15]}],p:[-385,{olharX:u>0?.9:S(t*2)*.8,olharY:-.2}],atras:u>0?[1,k]:null});perg(A,'CADÊ ELE?',t,e)}},
// 12. o Jajá aparece; o Fubá dá uns passinhos para trás, passa por trás da moita e some
{quem:'jaja',fala:'Eu estava atrás do Fubá!',min:3.9,pausa:1.5,sons:[['vup',.1],['plim',.4],['tum',1.4],['tum',1.7],['tum',2],['vup',2.7]],desenha(A,t,e){const T=t+54,k=su((t-1.5)/1.1),q=su(t/.3),d=su((t-2.7)/.45);final(A,T,{f:[t<1.5?lp(-90,95,su(t/.4)):lp(95,350,k),{emocao:t<1.4?'surpreso':'rindo',andar:t>1.4&&k<1,olharX:-.8,braco:1.1,pisca:false},t<.05?40:lp(-1,-70,q)],desce:d,j:[lp(-90,-130,su(t/.4)),{boca:e.boca,emocao:!e.falando&&t>1?'rindo':'feliz',braco:t<1.6?[-.9,-.9]:.8,pulo:S(cl(t/.5)*PI)*50,olharX:-.3},lp(20,40,su(t/.3)),t<.22],p:[-385,{emocao:'rindo',olharX:.7}],mexe:t>2.5&&t<3.2?1:0})}},
// 13. pergunta 5: só a laranja de fora
{quem:'pipa',fala:'Ué, e cadê o Fubá?',pausa:2.7,sons:[['pop',.1],['boing',2.2],['boing',3.3]],desenha(A,t,e){const T=t+58,m=mod(t,1.1)<.35?1:0;final(A,T,{f:[350,{},-70],desce:1,oi:abs(S(t*2.85))*16,j:[-130,{olharX:S(t*2),olharY:-.4,braco:[-.2,-.2]},40],p:[-385,{boca:e.boca,olharX:-S(t*2),olharY:-.3,braco:[-.3,-.3]}],mexe:m});perg(A,'E O FUBÁ?',t,e)}},
// 15. fim
{quem:'fuba',fala:'Eu me escondi sem querer!',min:3.9,pausa:1.9,sons:[['vup',.1],['boing',.35],['plim',2.4],['pop',2.7]],desenha(A,t,e){const T=t+63,k=su(t/.45),f=t>2.3;final(A,T,{festa:f,f:[350,{boca:e.boca,emocao:!e.falando&&t>1?'rindo':'feliz',pulo:150*k+S(k*PI)*40+(f?riso(t,5,16):0),braco:-.5},-70],desce:1-k,j:[-130,{emocao:t>.5?'rindo':'surpreso',pulo:t>.6?riso(t,5.5,20):0,braco:[.8,-.8]},40],p:[-385,{emocao:'rindo',pulo:riso(t+.3,5.5,20)}],mexe:t<.5?1:0,folha:k});if(f)A.texto('FIM!',540,400,210*A.quica((t-2.3)/.6),'#ffd23f')}}];
function lencol(A,T,o){mundo(A,T,LE,()=>{varal(A,LE,CH-10,T,0);if(o.rabo>0)rabo(A,LE+20,CH+lp(VA+260,VA-5,o.rabo),.95,PI/2-.15+S(T*7)*.22,T);if(o.sai>0&&o.sai<1)P(A,'jaja',LE+lp(0,20,o.sai),CH-20,.8,{t:T});varal(A,LE,CH-10,T,1);
 if(o.sai>0)A.grupo(0,0,1,0,()=>{const c=A.c;c.save();c.beginPath();c.rect(LE-600,0,1200,CH-10+VA-4);c.clip();P(A,'jaja',LE,CH-20,.8,{t:T,vira:true,emocao:o.sai>=1?'rindo':'feliz',pulo:lp(60,345,o.sai)});c.restore();for(const d of[-1,1])if(o.sai>.8)A.elipse(LE+d*185,CH-10+VA,34,24,'#5fcb62',8)});
 P(A,'fuba',LE-375,CH+70,.6,{t:T,...o.f});P(A,'pipa',LE+385,CH+70,.58,{t:T,...o.p})})}
// cena final: Pipa, Fubá, Jajá e a moita; Fubá e Jajá podem ficar atrás dela
// desce = 0 em pé .. 1 agachado atrás da moita (só a laranja aparece)
function final(A,T,o){const c=A.c,sf=.76,jj=()=>o.j&&P(A,'jaja',o.j[0],CH+(o.j[2]??20),.68,{t:T,...o.j[1]}),[fx,fo,fy=40]=o.f,d=o.desce||0;quintal(A,T,PA);if(o.festa)A.confete(T,34);A.grupo(540,0,1,0,()=>{
 const fub=()=>{if(d>=1)return;c.save();if(d>0||fo.pulo>60){c.beginPath();c.rect(-540,0,1080,CH-110);c.clip()}P(A,'fuba',fx,CH+fy+d*170,sf,{t:T,...fo});if(o.folha)folha(A,fx-85,CH+fy+d*170-(fo.pulo||0)-440,.8*o.folha,-.5);c.restore()};
 const lar=()=>{if(d<.6)return;A.grupo(350,CH-428-(o.oi||0)+(1-d)*20,sf,0,()=>{A.circulo(0,0,36,'#ff9f2e',8);A.elipse(22,-40,24,11,'#58b84b',6,-.5)})},m=()=>moita(A,350,CH+10,1,T,{mexe:o.mexe,k:'#1f8a6d'});
 if(o.j?.[3])jj();if(fy<0){fub();lar();m()}else{m();if(o.atras){const[l,k]=o.atras;rabo(A,fx+l*lp(-40,92,k),CH-125,1,PI-.95,T);P(A,'jaja',fx+l*62*k,CH+20,.64,{t:T,vira:l<0,braco:1.3,olharX:.8,emocao:'rindo'})}fub()}
 if(!o.j?.[3])jj();P(A,'pipa',o.p[0],CH+60,.62,{t:T,...o.p[1]})})}
module.exports={titulo:'Esconde-esconde do Jajá 🐊',
descricao:'O Jajá escondeu a cabeça e jura que ninguém está vendo o resto! Ajude o Fubá e a Pipa a achar o Jajá em cada esconderijo e, no final, descubra quem se escondeu sem querer. Para brincar em casa, escolham lugares abertos e seguros, com um adulto por perto.\n#desenhoinfantil #escondeesconde #turmadofubá',
capa:{texto:'CADÊ ELE?',t:2.6},musica:{bpm:116,tom:62,melodia:[0,null,0,4,null,7,null,4,5,null,5,9,null,7,null,null,9,null,7,5,null,4,null,2,4,2,null,7,0,null,null,null],baixo:[0,0,5,5,7,0,7,0]},cenas};
