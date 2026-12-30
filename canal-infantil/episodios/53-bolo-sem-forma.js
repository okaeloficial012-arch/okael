// O bolo sem forma: a massa mole não tem forma nenhuma e imita a forma que cada um quer. A criança dá o nome: quadrado, redondo, estrela.
// No fim os três bolos juntos viram uma tartaruga: quadrado = gramado, estrela = cabeça e quatro patas, redondo = casco. É a cara da Vovó Tita.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,p)=>a+(b-a)*p,su=p=>{p=cl(p);return p*p*(3-2*p)},mod=(v,n)=>((v%n)+n)%n;
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,p)=>{const x=hx(a),y=hx(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*cl(p)).toString(16).padStart(2,'0')).join('')};
const tr=(c,cor,w)=>{c.strokeStyle=cor;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke()};
const TX=(A,s,t,t0,k='#ffd23f',tam=170,y=400)=>{if(t>=t0)A.texto(s,540,y,tam*A.quica((t-t0)/.4),k)};
const PG=(A,s,t,e,tam=170,y=400)=>{if(!e.falando&&t>1)A.texto(s,540,y,tam*(1+S(t*5)*.03),'#ffd23f')};
// ---- as três formas em raio polar, para a massa passar de uma para a outra. pesos: q quadrado, r redondo, e estrela, m mole
const K=.56,s36=S(PI/5),c36=C(PI/5);
const RA={q:a=>.87/Math.max(abs(C(a)),abs(S(a))),r:()=>1,e:a=>{let f=mod(a+PI/2,PI*.4);if(f>PI/5)f=PI*.4-f;return 1.2*K*s36/(K*s36*C(f)+(1-K*c36)*S(f))},m:(a,t)=>.98+.13*S(a*2+t*3)+.09*S(a*3-t*4.1)+.05*S(a*5+t*5)};
const caminho=(c,R,w,t=0,dy=0)=>{c.beginPath();for(let i=0;i<160;i++){const a=-PI/2+i*PI/80;let r=0;for(const k in w)if(w[k])r+=w[k]*RA[k](a,t);c.lineTo(C(a)*r*R,S(a)*r*R+dy)}c.closePath()};
// peça com altura: topo na cor, lateral mais escura para baixo
function solido(A,x,y,R,w,h,cor,lado,o={}){const c=A.c,t=o.t||0;A.grupo(x,y,o.s||1,0,()=>{const rot=o.rot||0,cam=d=>{c.save();c.translate(0,d);c.rotate(rot);caminho(c,R,w,t);c.restore()};
 if(o.sombra!==0){c.save();c.globalAlpha*=.16;cam(h+16);c.fillStyle='#000';c.fill();c.restore()}
 for(let d=h;d>=0;d-=2){cam(d);tr(c,L,18)}for(let d=h;d>=0;d-=4){cam(d);c.fillStyle=lado;c.fill();tr(c,lado,2)}cam(0);c.fillStyle=cor;c.fill();tr(c,L,o.lw||8);if(o.fn){c.save();c.rotate(rot);o.fn();c.restore()}})}
const PES={q:{q:1},r:{r:1},e:{e:1}},CF={q:['#ff8794','#d95a70'],r:['#63c0f5','#3a93cc'],e:['#ffd23f','#dba51f']};
// fôrma de assar vista de cima. cheia 0..1 = massa dentro
const fDentro=(A,k,R,cheia,cor='#ffe9a6',t=0)=>{const c=A.c;for(let i=0;i<20;i++){const a=-PI/2+i*PI/10,r=RA[k](a)*R*(k==='e'?.9:.92);if(k!=='e'||i%2===0)A.circulo(C(a)*r,S(a)*r,R*.035,'#fff',0)}caminho(c,R*.83,PES[k]);c.fillStyle='#e6ebf4';c.fill();tr(c,L,7);if(cheia>0){c.save();caminho(c,R*.83,PES[k]);c.clip();caminho(c,R*.83*cheia,{[k]:cheia,m:1-cheia},t);c.fillStyle=cor;c.fill();c.restore();caminho(c,R*.83,PES[k]);tr(c,L,7)}else{caminho(c,R*.66,PES[k]);tr(c,'#c6cfdf',6)}};
const forma=(A,k,x,y,R,o={})=>solido(A,x,y,R,PES[k],o.h??R*.16,...CF[k],{...o,fn:()=>{fDentro(A,k,R,o.cheia||0,o.cor,o.t);o.fn&&o.fn()}});
// massa mole
const massa=(A,x,y,R,w,t,o={})=>solido(A,x,y,R,w,R*.2,'#ffe9a6','#eec56c',{t,...o,fn:()=>{const c=A.c;c.save();caminho(c,R*.8,w,t);c.clip();A.elipse(-R*.3,-R*.4,R*.26,R*.1,'#fff8dc',0,-.5);for(const[a,b]of[[.3,.2],[-.2,.35],[.1,-.3]])A.circulo(a*R,b*R,R*.05,'#f6d584',0);c.restore()}});
// bolo assado; g 0..1 = cobertura colorida. deco(): enfeites
const COB={q:'#8fdc7a',r:'#b0763f',e:'#7fcdb8'};
const bolo=(A,k,x,y,R,g=0,o={})=>solido(A,x,y,R,PES[k],R*lp(.2,{q:.16,r:.15,e:.09}[k],g),mix('#f0b95f',COB[k],g),mix('#d18d3d','#e0a552',g),{...o,fn:()=>{const c=A.c;if(g<.5)for(let i=0;i<7;i++){const a=i*2.4,r=R*(.15+i*.09);A.circulo(C(a)*r,S(a)*r,R*.035,'#d9973f',0)}
 c.save();c.globalAlpha*=su(g*2-1);
 if(k==='q')for(let i=0;i<20;i++){const a=(i%5-2)*R*.36,b=((i/5|0)-1.5)*R*.46+(i%2)*R*.1;if(i%3===0){for(let j=0;j<5;j++)A.circulo(a+C(j*PI*.4)*R*.05,b+S(j*PI*.4)*R*.05,R*.036,i%2?'#fff':'#ffb3d0',0);A.circulo(a,b,R*.03,'#ffd23f',0)}else A.linha([[a-R*.04,b-R*.05],[a,b+R*.03],[a+R*.05,b-R*.06]],'#5fb851',R*.026)}
 if(k==='r'){const h=n=>[...Array(6)].map((_,i)=>[C(i*PI/3+PI/6)*n,S(i*PI/3+PI/6)*n]);const p=h(R*.42),q=h(R*.84);for(let i=0;i<6;i++)A.linha([p[i],q[i]],'#855226',R*.05);A.poli(p,'#cf985c',0);A.linha([...p,p[0]],'#855226',R*.05);for(let i=0;i<12;i++){const a=i*PI/6;A.circulo(C(a)*R*.88,S(a)*R*.88,R*.06,'#ffe3a8',0)}}
 c.restore();o.fn&&o.fn()}});
// o bolo-tartaruga montado, cara: 0..1
function tartaruga(A,x,y,R,o={}){bolo(A,'q',x,y,R*1.2,1);bolo(A,'e',x,y-R*.02,R*1.06,1,{sombra:0,fn:()=>{const f=o.cara||0;if(f<=0)return;const c=A.c;A.grupo(0,-R*.83,A.quica(f)*1.45,0,()=>{for(const d of[-1,1]){A.circulo(d*R*.12,0,R*.1,'#fff',0);if(o.pisca){c.beginPath();c.arc(d*R*.12,R*.03,R*.055,PI,2*PI);tr(c,L,7)}else A.circulo(d*R*.12+(o.olharX||0)*R*.03,R*.005+(o.olharY||0)*R*.03,R*.052,L,0);c.beginPath();c.arc(d*R*.12,0,R*.1,0,7);tr(c,'#e0559a',8)}c.beginPath();c.arc(0,R*.12,R*.07,PI*.12,PI*.88);tr(c,L,7)})}});
 bolo(A,'r',x,y+R*.16,R*.67,1,{sombra:0});if(o.cara>0)A.grupo(x,y-R*.99-(o.tira||0)*R*.3,R/440*A.quica(o.cara),(o.tira||0)*.16,()=>{A.c.translate(0,545);chapeu(A)})}
// ---- cozinha: parede, janela, prateleira, azulejos
function parede(A,t){const c=A.c,g=c.createLinearGradient(0,0,0,1200);g.addColorStop(0,'#ffdcc2');g.addColorStop(1,'#fff0dc');c.fillStyle=g;c.fillRect(0,0,1080,1920);for(let i=0;i<48;i++){const x=(i%6)*200+((i/6|0)%2)*100-10,y=60+(i/6|0)*125;A.circulo(x,y,9,'#ffc9a6',0)}
 // janela com o quintal
 A.caixa(70,560,370,400,20,'#a5e3fb',11);c.save();c.beginPath();c.roundRect(75,565,360,390,16);c.clip();A.circulo(140+mod(t*7,420),650,34,'#fff',0);A.circulo(180+mod(t*7,420),640,46,'#fff',0);A.circulo(225+mod(t*7,420),655,32,'#fff',0);A.circulo(150,960,130,'#94d982',0);A.circulo(370,985,150,'#7ecb70',0);c.restore();A.linha([[255,565],[255,955]],L,20);A.linha([[255,565],[255,955]],'#fff',9);A.linha([[75,770],[435,770]],L,20);A.linha([[75,770],[435,770]],'#fff',9);A.caixa(70,560,370,400,20,null,11);
 for(const d of[0,1])A.grupo(d?448:62,540,[d?-1:1,1],0,()=>{c.beginPath();c.moveTo(-14,0);c.lineTo(165,0);c.quadraticCurveTo(120,190,S(t*1.3)*6,250);c.lineTo(-14,250);c.closePath();c.fillStyle='#ff9aa9';c.fill();tr(c,L,8);for(const[a,b]of[[25,50],[85,45],[40,120],[95,110],[20,190]])A.circulo(a,b,10,'#ffd7dd',0)});A.linha([[25,538],[485,538]],L,24);A.linha([[25,538],[485,538]],'#b87a48',11);
 {const y=x=>95+75*S(x/1080*PI);c.beginPath();for(let x=-10;x<=1090;x+=20)c.lineTo(x,y(x));tr(c,L,7);for(let i=0;i<9;i++){const x=60+i*120,b=S(t*2+i)*5;A.poli([[x-38,y(x-38)],[x+38,y(x+38)],[x+b,y(x)+82]],['#ff8794','#ffd23f','#63c0f5'][i%3],7)}}
 // prateleira com potes
 A.caixa(585,800,440,30,10,'#c98a55',9);for(const[x,q,h]of[[655,'#7cc8f5',120],[785,'#ffd23f',90],[905,'#9be08a',130]]){A.caixa(x-46,800-h,92,h-4,18,q,8);A.caixa(x-52,780-h,104,28,10,'#fff3dd',8);A.caixa(x-28,800-h*.66,56,h*.34,8,'#fff',0)}A.circulo(982,768,27,'#ff7d6b',7);A.elipse(988,735,15,8,'#5dbb5a',5,-.5);
 // azulejos
 for(let y=0;y<3;y++)for(let x=0;x<10;x++)A.caixa(x*110-5,1010+y*110,102,102,8,(x+y)%2?'#bfe6ee':'#fff',0)}
function mesa(A,y){const c=A.c;c.fillStyle='#e2a869';c.fillRect(0,y,1080,1920-y);c.save();c.beginPath();c.rect(0,y,1080,1920-y);c.clip();for(let i=0;i<5;i++)for(let j=0;j<7;j++)if((i+j)%2)A.caixa(j*160-20,y+i*160,160,160,0,'#eab87d',0);c.restore();A.linha([[-20,y],[1100,y]],L,34);A.linha([[-20,y],[1100,y]],'#fff3dd',17)}
// ---- turma
const OMB={fuba:[130,235,'#c98a55'],jaja:[112,240,'#5fcb62'],pipa:[120,250,'#4d568c'],tita:[135,275,'#7fcdb8']};
function pers(A,n,x,y,s,o={}){const m=o.mao;let b=o.braco??.7;b=Array.isArray(b)?[...b]:[b,b];let p,w=48*s;if(m){const[a,h]=OMB[n];p=[x+m[0]*a*s,y-(o.pulo||0)-h*s];b[m[0]<0?0:1]=Math.atan2(m[2]-p[1],m[0]*(m[1]-p[0]))}const q={...o,braco:b};n==='tita'?vovo(A,x,y,s,q):A.personagem(n,x,y,s,q);
 if(m){const k=OMB[n][2],g=Math.atan2(m[2]-p[1],m[1]-p[0]);A.linha([p,[m[1],m[2]]],L,w+16);A.circulo(m[1],m[2],w*.6,k,8);A.linha([p,[m[1]-C(g)*w*.2,m[2]-S(g)*w*.2]],k,w)}}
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
  const q=o.boca||0;if(q>.08||o.emocao==='rindo'){const h=14+Math.max(q,.25)*46;c.beginPath();c.moveTo(-42,-390);c.quadraticCurveTo(0,-380,42,-390);c.quadraticCurveTo(34,-390+h,0,-390+h);c.quadraticCurveTo(-34,-390+h,-42,-390);c.closePath();c.fillStyle='#a3324a';c.fill();tr(c,L,8)}else{c.beginPath();c.arc(0,-408,34,PI*.18,PI*.82);tr(c,L,9)}A.grupo(0,-(o.tira||0)*90,1,(o.tira||0)*.16,()=>chapeu(A))})}
// três atrás da mesa
const TRIO=[['fuba',200],['jaja',545],['pipa',860]];
const trio=(A,t,o=()=>({}),y=1385,s=.78)=>TRIO.forEach(([n,x],i)=>pers(A,n,x,y,s,{t:t+i*1.3,...o(n,x,i)}));
const MY=1265; // borda da mesa nas cenas de grupo
// cena em que um mostra a forma que quer. k = forma
const ONDE={q:['fuba',285,1,765],r:['jaja',285,1,765],e:['pipa',790,-1,330]};
function quer(A,t,e,k,o){parede(A,t);const[n,x,l,fx0]=ONDE[k],s=n==='pipa'?1.08:1.12,R=o.R||185;let fx=fx0,fy=1010+S(t*2.6)*12,rot=S(t*2)*.05,z=A.quica((t+.1)/.45),hold=true;
 if(k==='r'&&!o.resp){hold=false;z=1;fy=1480-R*1.16;const u=t<1.1?lp(1330,fx0,1-(1-cl(t/1.1))**2):fx0+S((t-1.1)*2.6)*95;fx=u;rot=(u-fx0)/R}
 pers(A,n,x,1700,s,{t,boca:e.boca,olharX:l*.75,olharY:hold?-.1:.4,emocao:o.resp&&!e.falando&&t>1.5?'rindo':'feliz',braco:.6,pulo:o.resp?S(cl((t-.1)/.5)*PI)*40:0,mao:hold?[l,fx-l*(k==='e'?20:0),fy+R*(k==='e'?.72:.98)]:[l,Math.min(fx-R*.93,745),fy+30]});
 mesa(A,1480);massa(A,540,1710,118,o.w||PES[k],t,{s:1+S(t*9)*.025});
 A.c.save();A.c.globalAlpha=.6;if(hold)A.circulo(fx,fy,R*1.42,'#fffbe6',0);A.c.restore();
 forma(A,k,fx,fy,R,{s:Math.max(.01,z),rot,sombra:0,fn:()=>o.fn&&o.fn(R)});}
const imita=(t,de,k,t0=.7,d=.6)=>{const p=su((t-t0)/d);return{[de]:1-p,[k]:(1-p?0:0)+p}};
const balao=(A,x,y,k,t,sz=1)=>A.grupo(x,y+S(t*2.4+x)*8,sz,0,()=>{const c=A.c;const b=[[-70,-20,72],[0,-62,76],[72,-18,72],[45,48,68],[-48,50,68]];for(const q of b)A.circulo(...q,'#fff',16);for(const q of b)A.circulo(q[0],q[1],q[2],'#fff',0);A.circulo(0,0,90,'#fff',0);A.circulo(10,150,17,'#fff',7);forma(A,k,0,-6,72,{sombra:0,rot:S(t*3)*.08})});
const cenas=[
// 1. gancho: a massa mole dança na mesa
{quem:'narrador',fala:'Este bolo ainda está sem forma!',min:3.1,pausa:.3,sons:[['boing',.1],['pop',.8],['boing',1.4],['pop',2.2]],desenha(A,t,e){parede(A,t);trio(A,t,n=>({emocao:t<1.9?'surpreso':'rindo',olharY:.9,olharX:n==='fuba'?.5:n==='pipa'?-.6:0,braco:t<1.9?-.3:.5+S(t*8)*.2}));mesa(A,MY);const k=S(t*8)*.09;massa(A,540+S(t*3)*36,1590,215*(1+.12*S(t*2.1)),{m:1},t*1.6,{s:[1+k,1-k]})}},
// 2 e 3. quadrado
{quem:'fuba',fala:'Eu quero assim! Que forma é?',pausa:2.7,sons:[['pop',.1],['boing',.8]],desenha(A,t,e){quer(A,t,e,'q',{w:imita(t,'m','q')});PG(A,'QUE FORMA?',t,e,150)}},
{quem:'fuba',fala:'É um quadrado, com quatro lados!',min:3.3,pausa:.25,sons:[['plim',.15],['pop',1.2],['pop',1.6],['pop',2],['pop',2.4]],desenha(A,t,e){quer(A,t,e,'q',{resp:1,fn:R=>{const a=R*.87,p=[[-a,-a],[a,-a],[a,a],[-a,a]];for(let i=0;i<4;i++){const k=su((t-1.2-i*.4)/.3);if(k>0){const u=p[i],v=p[(i+1)%4],w=[lp(u[0],v[0],k),lp(u[1],v[1],k)];A.linha([u,w],L,34);A.linha([u,w],'#fff27a',18)}}}});TX(A,'QUADRADO!',t,.15,'#ff9ba7',165)}},
// 4 e 5. redondo
{quem:'jaja',fala:'O meu rola! Que forma é?',pausa:2.7,sons:[['vup',.1],['tum',1.1],['boing',1.2]],desenha(A,t,e){quer(A,t,e,'r',{w:imita(t,'q','r')});PG(A,'E ESTA?',t,e,170)}},
{quem:'jaja',fala:'É redondo, igual a uma roda!',min:3.1,sons:[['plim',.15],['vup',1.1]],desenha(A,t,e){quer(A,t,e,'r',{resp:1,fn:R=>{const k=su((t-1)/1.1);if(k>0)for(const[q,w]of[[L,34],['#fff27a',18]]){A.c.beginPath();A.c.arc(0,0,R,-PI/2,-PI/2+k*2*PI);tr(A.c,q,w)}}});TX(A,'REDONDO!',t,.15,'#7cc8f5',170)}},
// 6 e 7. estrela
{quem:'pipa',fala:'E a minha? Que forma é?',pausa:2.7,sons:[['pop',.1],['boing',.8]],desenha(A,t,e){quer(A,t,e,'e',{w:imita(t,'r','e')});PG(A,'E A DELA?',t,e,170)}},
{quem:'pipa',fala:'É uma estrela bem pontuda!',min:3.1,sons:[['plim',.15],['pop',.7],['pop',1.05],['pop',1.4],['pop',1.75],['pop',2.1]],desenha(A,t,e){quer(A,t,e,'e',{resp:1,fn:R=>{for(let i=0;i<5;i++){const a=-PI/2+i*PI*.4,k=(t-.7-i*.35)/.35;if(k>0)A.circulo(C(a)*R*1.13,S(a)*R*1.13,30*A.quica(k),'#fff27a',8)}}});TX(A,'ESTRELA!',t,.15,'#ffd23f',180)}},
// 8. ninguém decide
{quem:'jaja',fala:'Quadrado, redondo ou estrela?',pausa:2.6,sons:[['pop',.2],['pop',.9],['pop',1.6],['boing',2.6],['boing',3.6]],desenha(A,t,e){parede(A,t);const T0=[.15,.85,1.55],K3=['q','r','e'];trio(A,t,(n,x,i)=>({boca:n==='jaja'?e.boca:0,olharY:-.7,olharX:e.falando?0:S(t*3+i)*.7,braco:-.2+S(t*7+i)*.25,pulo:abs(S(t*5+i*1.1))*16}));K3.forEach((k,i)=>{if(t>T0[i])balao(A,[190,540,875][i],690,k,t,A.quica((t-T0[i])/.45))});mesa(A,MY);
 const q=t/.8,i=Math.floor(q)%3,p=su((q%1)/.45),w={q:0,r:0,e:0};w[K3[i]]+=p;w[K3[(i+2)%3]]+=1-p;const g=S((q%1)*PI*4)*.07*(1-q%1);massa(A,540,1600,185,w,t,{s:[1+g,1-g],rot:S(t*4)*.07});PG(A,'QUAL DELES?',t,e,150)}},
// 9. a ideia da Vovó: uma massa para as três
{quem:'tita',fala:'Tem massa para todas as formas!',min:3.2,sons:[['plim',.2],['vup',1.3],['pop',1.8],['vup',1.8],['pop',2.3],['vup',2.3],['pop',2.8]],desenha(A,t,e){parede(A,t);const ri=t>2.9;pers(A,'jaja',330,1400,.58,{t,vira:true,olharX:-.5,olharY:.6,emocao:ri?'rindo':'feliz',pulo:ri?abs(S(t*7))*18:0});pers(A,'fuba',125,1420,.58,{t:t+1,olharX:.6,olharY:.6,emocao:ri?'rindo':'feliz',pulo:ri?abs(S(t*7+1))*18:0});pers(A,'pipa',930,1420,.56,{t:t+2,olharX:-.8,olharY:.6,emocao:ri?'rindo':'feliz',pulo:ri?abs(S(t*7+2))*18:0});
 const T=[1.3,1.8,2.3],K3=['q','r','e'],X=[205,540,875],i=T.filter(v=>t>=v).length;
 pers(A,'tita',640,1470,.92,{t,boca:e.boca,olharX:-.3,olharY:t>1?.8:0,braco:[t<1?-.3+S(t*7)*.2:.55,.55],emocao:'feliz'});mesa(A,MY);
 K3.forEach((k,j)=>forma(A,k,X[j],1690,128,{cheia:su((t-T[j]-.45)/.4),t:t*2}));
 const q=Math.max(0,1-su((t-1.25)/1.3)*1);if(q>.05)massa(A,540,1395,84*Math.sqrt(q),{m:1},t*1.6,{sombra:0});
 T.forEach((v,j)=>{const u=(t-v)/.5;if(u>0&&u<1){const x=lp(540,X[j],u),y=lp(1400,1690,u)-S(u*PI)*70;massa(A,x,y,48,{m:1},t*2,{sombra:0})}})}},
// 10. o forno é da Vovó; a turma espera longe, atrás da mesinha
{quem:'tita',fala:'O forno é quente! Quem mexe é a vovó!',min:3.45,sons:[['tum',.1],['plim',2.9]],desenha(A,t,e){forno(A,t,e)}},
// 11. junta os três bolos já frios
{quem:'fuba',fala:'Agora os bolos estão frios! Vamos juntar!',min:4.1,sons:[['vup',1.3],['pop',1.8],['vup',2.1],['pop',2.6],['vup',2.9],['pop',3.4],['plim',3.7]],desenha(A,t,e){parede(A,t);trio(A,t,(n,x,i)=>({boca:n==='fuba'?e.boca:0,olharY:.9,olharX:(540-x)/500,braco:t>3.5?-.5:.5,pulo:t>3.5?abs(S(t*7+i))*20:0}));mesa(A,MY);const R=235,m=(t0)=>su((t-t0)/.55),a=m(1.3),b=m(2.1),d=m(2.9),h=p=>S(p*PI)*120;
 const Q=()=>bolo(A,'q',lp(205,540,a),lp(1580,1590,a)-h(a)*.3,lp(118,R*1.2,a),a),E=()=>bolo(A,'e',lp(540,540,b),lp(1580,1590-R*.02,b)-h(b),lp(118,R*1.06,b),b,{sombra:b>.9?0:1}),D=()=>bolo(A,'r',lp(875,540,d),lp(1580,1590+R*.16,d)-h(d),lp(118,R*.67,d),d,{sombra:d>.9?0:1});
 Q();E();D()}},
// 12. pergunta final
{quem:'narrador',fala:'Que bicho o bolo virou?',pausa:2.75,sons:[['pop',.1]],desenha(A,t,e){parede(A,t);trio(A,t,(n,x,i)=>({olharY:.9,olharX:(540-x)/500,braco:n==='jaja'?[.6,-.9]:.6,giro:S(t*2.4+i)*.06}));mesa(A,MY);tartaruga(A,540,1590,235*(1+S(t*3)*.012));PG(A,'QUE BICHO?',t,e,155)}},
// 13. resposta
{quem:'jaja',fala:'É uma tartaruga! Parece a Vovó!',min:3.4,pausa:.25,sons:[['plim',.2],['pop',.25],['boing',1.9],['tum',2.2]],desenha(A,t,e){parede(A,t);A.confete(t,30);trio(A,t,(n,x,i)=>({boca:n==='jaja'?e.boca:0,emocao:n==='jaja'?'feliz':'rindo',olharY:t<2?.8:0,braco:-.5+S(t*8+i)*.2,pulo:abs(S(t*6+i))*22}));mesa(A,MY);tartaruga(A,540,1590,235,{cara:cl((t-.2)/.5),pisca:mod(t,1.7)<.15,olharY:-.6});TX(A,'TARTARUGA!',t,.2,'#8fe3cc',155)}},
// 14. a Vovó e o bolo tiram o chapéu juntos
{quem:'tita',fala:'Que bolo lindo! Ele é a minha cara!',min:4.35,sons:[['plim',.2],['boing',2.9],['pop',3.4],['plim',3.8]],desenha(A,t,e){parede(A,t);A.confete(t,34);const f=t>2.9,h=su((t-2.7)/.3)*(1-su((t-3.7)/.35));pers(A,'jaja',292,1400,.52,{t:t+2,vira:true,olharX:-.8,olharY:.2,emocao:f?'rindo':'feliz',braco:.9,pulo:f?abs(S(t*6+2))*20:0});pers(A,'fuba',108,1400,.54,{t,olharX:.7,olharY:.2,emocao:f?'rindo':'feliz',braco:f?-.5:.6,pulo:f?abs(S(t*6))*20:0});pers(A,'pipa',935,1400,.54,{t:t+1,olharX:-.9,olharY:.2,emocao:f?'rindo':'feliz',braco:f?-.5:.6,pulo:f?abs(S(t*6+1))*20:0});
 pers(A,'tita',600,1470,.94,{t,boca:e.boca,olharX:0,olharY:f?.7:.5,braco:[.6,.6],tira:h,giro:S(t*3)*.03});mesa(A,MY);
 tartaruga(A,540,1590,235,{cara:1,tira:h,pisca:f&&t<3.9||mod(t,2.1)<.13,olharY:-.7});TX(A,'FIM!',t,3.5,'#ffd23f',210)}}];
// canto do forno, com piso e linha amarela: turma pequena e longe
function forno(A,t,e){const c=A.c;parede(A,t);c.fillStyle='#f0c79a';c.fillRect(0,1240,1080,700);for(let i=0;i<8;i++)A.linha([[540+(i-3.5)*170,1240],[540+(i-3.5)*330,1920]],'#e3b483',6);for(const y of[1330,1470,1680])A.linha([[0,y],[1080,y]],'#e3b483',6);A.linha([[0,1240],[1080,1240]],L,22);A.linha([[0,1240],[1080,1240]],'#fff',10);
 // turma longe, atrás da mesinha
 [['fuba',62],['jaja',160],['pipa',258]].forEach(([n,x],i)=>pers(A,n,x,1330,.31,{t:t+i,vira:n==='jaja'&&false,olharX:.8,olharY:0,braco:.8,pulo:abs(S(t*4+i))*8}));A.caixa(-20,1250,370,30,10,'#c98a55',8);for(const x of[24,318])A.caixa(x-13,1280,26,78,6,'#b0764a',7);
 // linha de segurança no piso
 c.beginPath();c.ellipse(800,1590,470,215,0,0,PI*1.5);tr(c,'#ffd23f',26);
 // fogão
 A.elipse(850,1605,235,26,'rgba(80,50,30,.2)',0);A.caixa(645,935,410,660,26,'#ff9aa9',11);A.caixa(645,935,410,120,26,'#fff3dd',11);for(const x of[715,785,925,985]){A.circulo(x,995,22,'#7cc8f5',7);A.linha([[x,995],[x+C(t*0+x)*12,995+S(x)*12]],L,6)}A.circulo(855,995,38,'#fff',8);const ha=-PI/2+t*3.2;A.linha([[855,995],[855+C(ha)*25,995+S(ha)*25]],L,7);A.linha([[855,995],[855+C(ha/6)*15,995+S(ha/6)*15]],'#ff5d73',7);
 A.caixa(685,1100,330,410,22,'#ffc2ca',10);A.linha([[720,1140],[980,1140]],L,30);A.linha([[720,1140],[980,1140]],'#e6ebf4',15);A.caixa(712,1185,276,280,18,'#5b3040',10);
 c.save();c.beginPath();c.roundRect(717,1190,266,270,14);c.clip();const g=c.createRadialGradient(850,1330,20,850,1330,210);g.addColorStop(0,'#ffcf6b');g.addColorStop(1,'#e8773f');c.fillStyle=g;c.fillRect(700,1180,300,300);A.linha([[700,1330],[1000,1330]],'#a4532f',9);A.linha([[700,1452],[1000,1452]],'#a4532f',9);const k=su((t-.3)/2.4),cor=mix('#ffe9a6','#e0a04c',k);
 [['q',780,1262],['r',918,1262],['e',850,1392]].forEach(([n,x,y])=>forma(A,n,x,y,47,{cheia:1,cor,sombra:0,fn:()=>{caminho(c,47*(.72+.16*k),PES[n]);c.fillStyle=cor;c.fill();tr(c,L,5)}}));c.restore();A.caixa(712,1185,276,280,18,null,10);
 for(const x of[690,1010])A.caixa(x-18,1590,36,30,6,'#5b5570',7);
 pers(A,'tita',578,1720,.94,{t,boca:e.boca,olharX:t>2.4?.9:-.1,olharY:t>2.4?-.1:0,emocao:t>2.9?'rindo':'feliz',braco:[-.55+S(t*6)*.12,.75]});
 // luvas de cozinha
 }
module.exports={titulo:'O bolo sem forma da turma 🎂',
descricao:'A massa está pronta, mas ninguém decide a forma do bolo! Diga o nome de cada uma e descubra que bicho aparece quando os três bolos se juntam. Quem cuida do forno é a Vovó Tita, que é adulta, e a turma espera longe.\n#desenhoinfantil #formas #turmadofubá',
capa:{texto:'QUE BICHO?',t:46.1},musica:{bpm:116,tom:60,melodia:[0,null,4,7,null,4,5,null,9,null,7,null,5,4,2,null,4,null,7,9,null,7,5,null,4,2,4,2,0,null,null,null],baixo:[0,5,7,0,5,0,7,0]},cenas};
