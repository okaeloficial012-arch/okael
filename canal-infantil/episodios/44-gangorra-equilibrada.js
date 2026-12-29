// Gangorra equilibrada: o lado mais pesado desce, pesos iguais equilibram, e tamanho não é peso.
// Ângulo da tábua: positivo = lado direito desce. AM = ângulo em que a ponta encosta no chão.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,p)=>a+(b-a)*p,su=p=>{p=cl(p);return p*p*(3-2*p)},mod=(v,n)=>((v%n)+n)%n;
const PX=540,PY=1430,CH=1600,R=325,AM=.37,TY=1170,ES=.64; // pivô, chão da gangorra, distância dos objetos, ângulo máximo, chão da turma, escala
const tr=(c,k,w)=>{c.strokeStyle=k;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke()};
const ponta=(a,lado)=>[PX+lado*R*C(a)+S(a)*20,PY+lado*R*S(a)-C(a)*20]; // onde o objeto apoia
// a tábua tomba de a0 para a1, bate no chão e quica um pouquinho
const tomba=(u,a0,a1,d=.42)=>{if(u<=0)return a0;if(u<d)return lp(a0,a1,(u/d)**2);const v=u-d;return a1-Math.sign(a1-a0)*abs(S(v*9))*.07*Math.exp(-v*4.5)};
const oscila=(u,a0)=>u<=0?a0:a0*C(u*4.6)*Math.exp(-u*1.5);
// ---- cenário: praça com ipês-amarelos no fim da tarde
function ipe(A,x,y,s,t,i){const c=A.c;A.grupo(x,y,s,0,()=>{for(const[q,w]of[['#7d5a4c',44]]){c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(10,-130,-4,-230);tr(c,q,w);c.beginPath();c.moveTo(4,-130);c.quadraticCurveTo(50,-180,90,-250);tr(c,q,24);c.beginPath();c.moveTo(0,-150);c.quadraticCurveTo(-50,-190,-90,-250);tr(c,q,22)}
 const w=S(t*.8+i)*5,bs=[[-120,-290,88],[120,-295,92],[-60,-390,96],[68,-395,100],[0,-300,110],[4,-455,78]];for(const b of bs)A.circulo(b[0]+w,b[1]+10,b[2],'#e9a825',0);for(const b of bs)A.circulo(b[0]+w,b[1]-6,b[2]-8,'#ffcf3f',0);for(const b of bs)A.circulo(b[0]+w-22,b[1]-30,b[2]*.38,'#ffe27d',0)})}
function praca(A,t){const c=A.c,g=c.createLinearGradient(0,0,0,1150);g.addColorStop(0,'#8fb8f2');g.addColorStop(.55,'#ffd9d6');g.addColorStop(1,'#fff0c9');c.fillStyle=g;c.fillRect(0,0,1080,1920);
 for(const[x,y,s,v]of[[300,230,1,9],[980,590,.75,6],[1500,300,.8,8]])A.grupo(mod(x+t*v,1700)-250,y,s,0,()=>{c.fillStyle='#fff';c.beginPath();for(const[a,b,r]of[[-85,14,48],[-20,-22,70],[62,6,54]]){c.moveTo(a+r,b);c.arc(a,b,r,0,7)}c.fill();c.beginPath();c.roundRect(-133,8,249,54,27);c.fill()});
 const mo=(y,h,k,f,w)=>{c.beginPath();c.moveTo(0,1920);for(let x=0;x<=1080;x+=27)c.lineTo(x,y+S(x/w+f)*h);c.lineTo(1080,1920);c.fillStyle=k;c.fill()};
 mo(930,42,'#c9d7a0',.4,220);mo(1000,24,'#aed283',2.4,260);ipe(A,30,1070,.95,t,0);ipe(A,1050,1060,.9,t,2);ipe(A,560,985,.42,t,4);ipe(A,350,1000,.34,t,5);ipe(A,745,1000,.36,t,6);
 mo(1065,8,'#8ecb66',1,300);for(let i=0;i<26;i++){const x=(i*157)%1080,y=1090+(i*61)%60;A.elipse(x,y,9,5,'#ffd84f',0)}
 c.beginPath();c.ellipse(540,1590,640,165,0,0,7);c.fillStyle='#e9cc97';c.fill();c.beginPath();c.ellipse(540,1590,590,138,0,0,7);c.fillStyle='#f6dfb0';c.fill();
 for(let i=0;i<11;i++){const x=(i*241+60)%1080,y=1790+(i*83)%115;for(let k=0;k<5;k++)A.circulo(x+C(k*PI*.4)*15,y+S(k*PI*.4)*15,10,['#fff','#ff9fc4','#b79cf0'][i%3],0);A.circulo(x,y,9,'#ffb020',0)}
 for(let i=0;i<9;i++){const x=mod(i*173+S(t*.9+i)*40+t*14,1140)-30,y=mod(i*251+t*(52+i%3*16),1250)+420;c.save();c.globalAlpha=.9;A.elipse(x,y,11,7,'#ffcf3f',0,t*1.4+i);c.restore()}}
// ---- objetos: origem na base, no meio
function abobora(A){const c=A.c,k='#ff922e';A.linha([[2,-138],[-4,-160],[14,-176]],L,30);A.linha([[2,-138],[-4,-160],[14,-176]],'#6a9a45',14);for(const[x,rx]of[[-62,42],[62,42],[-34,46],[34,46],[0,44]])A.elipse(x,-70,rx,70-abs(x)*.12,k,8);A.elipse(-22,-104,9,20,'#ffc27a',0,.2);A.elipse(-66,-92,7,15,'#ffc27a',0,.3);
 c.beginPath();c.moveTo(16,-146);c.quadraticCurveTo(66,-186,84,-146);c.quadraticCurveTo(52,-122,16,-146);c.closePath();c.fillStyle='#7fc05a';c.fill();tr(c,L,7)}
function travesseiro(A){const c=A.c,p=()=>{c.beginPath();c.moveTo(-104,-8);c.quadraticCurveTo(0,8,104,-8);c.quadraticCurveTo(122,-4,112,-24);c.quadraticCurveTo(98,-56,112,-88);c.quadraticCurveTo(120,-108,102,-102);c.quadraticCurveTo(0,-122,-102,-102);c.quadraticCurveTo(-120,-108,-112,-88);c.quadraticCurveTo(-98,-56,-112,-24);c.quadraticCurveTo(-122,-4,-104,-8);c.closePath()};p();c.fillStyle='#fff';c.fill();c.save();c.clip();for(const x of[-78,-26,26,78])A.linha([[x,-130],[x,20]],'#a9d8ff',20);c.restore();p();tr(c,L,9)}
function elefante(A,o={}){const c=A.c,K='#b7a6e6',K2='#9c89d3',pon=(pts)=>{c.save();c.setLineDash([12,11]);A.linha(pts,'#7a68b5',5);c.restore()};
 for(const d of[-1,1]){A.elipse(d*104,-186,64,72,K,9,d*.25);A.elipse(d*106,-182,40,48,'#ffc1d6',0,d*.25)}
 A.caixa(116,-150,36,28,5,'#fff',6);
 A.elipse(0,-78,92,80,K,9);A.elipse(0,-68,56,54,'#e6defa',0);pon([[0,-112],[0,-24]]);for(const d of[-1,1]){A.elipse(d*92,-96,26,44,K,8,d*-.7);A.circulo(d*74,-34,38,K,9);A.circulo(d*76,-32,20,'#ffc1d6',0)}
 A.elipse(0,-184,88,78,K,9);pon([[0,-258],[0,-214]]);
 for(const d of[-1,1]){A.circulo(d*44,-190,17,L,0);A.circulo(d*44-5,-196,5,'#fff',0);A.elipse(d*66,-156,16,10,'#ff9fbd',0)}
 const q=()=>{c.beginPath();c.moveTo(0,-172);c.quadraticCurveTo(-4,-112,14,-96);c.quadraticCurveTo(38,-82,48,-108)};q();tr(c,L,50);q();tr(c,K,33);for(const[y,x]of[[-146,-1],[-124,3]])A.linha([[x-13,y],[x+13,y]],K2,5);
 A.poli([[0,-98],[-40,-120],[-40,-78]],'#ff7f9f',7);A.poli([[-4,-98],[-40,-120],[-40,-78]],'#ff7f9f',0);}
const OBJ={ab:abobora,tr:travesseiro,el:elefante};
const obj=(A,n,x,y,rot=0,s=1)=>A.grupo(x,y,s,rot,()=>OBJ[n](A));
// ---- joaninha voando ou pousada (origem nos pés)
function joaninha(A,x,y,s,t,voa,o={}){const c=A.c;A.grupo(x,y,s,o.giro||0,()=>{if(voa)for(const d of[-1,1])A.grupo(d*8,-44,1,d*(.55+S(t*46)*.4),()=>A.elipse(d*42,-6,44,18,'rgba(255,255,255,.85)',5));else for(const x of[-22,0,22])A.linha([[x,-12],[x*1.3,0]],L,7);
 c.beginPath();c.arc(-6,-12,42,PI,2*PI);c.closePath();c.fillStyle='#f0423f';c.fill();tr(c,L,8);A.linha([[-6,-52],[-6,-14]],L,6);for(const[a,b,r]of[[-28,-28,7],[14,-28,7],[-18,-42,5],[8,-42,5]])A.circulo(a,b,r,L,0);
 A.circulo(42,-28,23,L,0);for(const[a,b]of[[38,62],[54,72]]){A.linha([[a-4,-46],[b-10,-66]],L,6);A.circulo(b-10,-68,6,'#ffd23f',4)}
 A.circulo(37,-32,9,'#fff',0);A.circulo(54,-32,9,'#fff',0);if(o.ri){for(const q of[37,54]){A.circulo(q,-32,9.5,L,0);c.beginPath();c.arc(q,-30,6,PI,2*PI);tr(c,'#fff',4)}}else{A.circulo(39,-31,5,L,0);A.circulo(56,-31,5,L,0)}c.beginPath();c.arc(46,-20,7,.2,PI-.2);tr(c,'#fff',4)})}
// ---- gangorra com os objetos em cima. esq/dir = lista de objetos já apoiados
function gangorra(A,a,esq=[],dir=[],fx){const c=A.c;c.save();c.globalAlpha=.16;A.elipse(PX,CH+6,440,26,'#000',0);c.restore();
 A.poli([[PX-96,CH],[PX+96,CH],[PX+22,PY-6],[PX-22,PY-6]],'#ff7f6b',10);A.linha([[PX-52,CH-42],[PX+52,CH-42]],'#ffd9a0',12);
 A.grupo(PX,PY,1,a,()=>{for(const d of[-1,1])A.caixa(d*R-92,-28,184,22,10,'#5db7ee',8);A.caixa(-430,-15,860,32,16,'#ffd166',9);A.linha([[-396,-3],[396,-3]],'#ffe7a8',6);for(const d of[-1,1]){A.caixa(d*418-13,-46,26,44,10,'#ff7f6b',8)}
  for(const[l,d]of[[esq,-1],[dir,1]])for(const n of l)typeof n==='string'?A.grupo(d*R,-28,1,0,()=>OBJ[n](A)):n(d*R)});
 A.circulo(PX,PY,25,'#fff3dd',9);A.circulo(PX,PY,8,L,0);fx&&fx()}
const poeira=(A,x,u)=>{if(u>0&&u<.6)for(const d of[-1,-.5,.5,1]){A.c.save();A.c.globalAlpha=1-u/.6;A.circulo(x+d*(60+u*170),CH-14-u*50*abs(d),16+u*24,'#fff',0);A.c.restore()}};
const seta=(A,x,y,d,k,t)=>A.grupo(x,y+S(t*6)*12*d,[1,d],0,()=>A.poli([[-24,-62],[24,-62],[24,0],[62,0],[0,66],[-62,0],[-24,0]],k,10));
const turma=(A,t,l)=>{for(const[n,x,o={}]of l)A.personagem(n,x,TY+(o.dy||0),ES,{t:t+x*.01,braco:.8,...o})};
const perg=(A,s,t,e,tam=170)=>{if(!e.falando&&t>1)A.texto(s,540,390,tam*(1+S(t*5)*.03),'#ffd23f')};
const hop=(t,v=6,h=26)=>abs(S(t*v))*h;
const XE=PX-R-20,XD=PX+R; // quem fica atrás de cada ponta
// objeto baixando das mãos até a ponta levantada
const baixa=(A,n,x0,y0,a,lado,k)=>{const[x,y]=ponta(a,lado);obj(A,n,lp(x0,x,k),lp(y0,y,k),lp(0,a,k))};
const cenas=[
// 1. gancho: a abóbora desce e o travesseiro sai voando
{quem:'narrador',fala:'O travesseiro saiu voando!',min:3.8,sons:[['tum',.75],['vup',.8],['boing',.95],['pop',2.75]],desenha(A,t,e){const u=t-.7,a=tomba(u,AM,-AM,.24),v=u-.2,TV=1.85;praca(A,t);const ar=v>0&&v<TV;
 turma(A,t,[['fuba',XE,{braco:t<.7?.35:-.6,olharX:t>.9?.9:0,olharY:t<.8?.8:-.7,emocao:t>.8&&t<2.9?'surpreso':'feliz',pulo:t>.7&&t<1?S((t-.7)/.3*PI)*30:0}],['jaja',555,{olharX:t<.8?-.7:.8,olharY:t<.8?.5:lp(-1,.4,cl(v/TV)),emocao:t>2.9?'rindo':t>.9?'surpreso':'feliz',braco:t>.9?-.4:.7}]]);
 gangorra(A,a,t>=.7?['ab']:[],ar?[]:['tr']);poeira(A,PX-R,u-.24);if(t<.7)baixa(A,'ab',XE,TY-10,AM,-1,su((t-.05)/.62));
 if(ar){const[x0,y0]=ponta(AM,1),[x1,y1]=ponta(-AM,1),q=v/TV;obj(A,'tr',lp(x0,x1,q),lp(y0,y1,q)-S(q*PI)*0-4*q*(1-q)*860,S(q*PI)*0+q*2*PI)}}},
// 2. a regra
{quem:'fuba',fala:'O lado mais pesado sempre desce!',min:3.7,sons:[['tum',.4],['plim',1.3]],desenha(A,t,e){praca(A,t+4);turma(A,t,[['fuba',XE,{boca:e.boca,olharX:.2,olharY:t>1?0:.7,braco:[.7,-.3+S(t*7)*.2]}],['pipa',535,{olharX:t<1.4?-.7:.6,olharY:.5}],['jaja',XD,{olharY:.7,olharX:-.2}]]);gangorra(A,-AM,['ab'],['tr']);
 const k=A.quica((t-.4)/.4),q=A.quica((t-1.3)/.4);if(t>.4){A.texto('PESADO',265,390,118*k,'#ffb35c',400);A.grupo(265,560,k,0,()=>seta(A,0,0,1,'#ff922e',t))}if(t>1.3){A.texto('LEVE',815,390,118*q,'#bfe4ff',400);A.grupo(815,560,q,0,()=>seta(A,0,0,-1,'#7cc8f5',t))}}},
// 3. pergunta 1: duas abóboras iguais
{quem:'pipa',fala:'E se forem duas abóboras iguais?',pausa:2.8,sons:[['pop',.2]],desenha(A,t,e){praca(A,t+8);turma(A,t,[['fuba',XE,{olharY:.6,olharX:.4}],['pipa',535,{boca:e.boca,olharX:.6,olharY:.4,braco:[.7,-.2+S(t*6)*.15]}],['jaja',XD,{braco:.25,olharX:-.5,olharY:.5,giro:S(t*3)*.02}]]);gangorra(A,-AM,['ab'],[]);obj(A,'ab',XD,TY-6+S(t*3)*3);perg(A,'E AGORA?',t,e,180)}},
// 4. equilibra
{quem:'jaja',fala:'As duas pesam igual e equilibram!',min:4.3,sons:[['tum',.6],['boing',.75],['boing',1.6],['plim',2.9]],desenha(A,t,e){const u=t-.6,a=oscila(u,-AM);praca(A,t+13);turma(A,t,[['fuba',XE,{olharY:.6,olharX:.4,emocao:t>.8&&t<2?'surpreso':t>3?'rindo':'feliz',braco:t>3?-.6:.8}],['pipa',535,{olharY:.6,olharX:S(u*4.6)*.8,braco:t>3?-.6:.8}],['jaja',XD,{boca:e.boca,olharX:-.3,olharY:.6,braco:t<.6?.25:t>3?-.6:.5}]]);
 gangorra(A,a,['ab'],t>=.6?['ab']:[]);if(t<.6)baixa(A,'ab',XD,TY-6,-AM,1,su(t/.58));if(t>2.9){A.texto('IGUAL!',540,390,190*A.quica((t-2.9)/.45),'#a8f07a')}}},
// 5. chega um elefantinho de pelúcia enorme
{quem:'fuba',fala:'Este elefantinho é bem grandão!',min:3.5,sons:[['tum',.15],['tum',.5],['tum',.85],['boing',1.2]],desenha(A,t,e){const k=su(t/1.1),x=lp(1300,XD+10,k);praca(A,t+18);turma(A,t,[['pipa',XE,{olharX:.8,emocao:t>.6&&t<1.9?'surpreso':'feliz'}],['jaja',540,{olharX:.8,olharY:.3,emocao:t>.6&&t<1.9?'surpreso':'feliz',braco:t>.6?-.2:.7}],['fuba',x,{boca:e.boca,andar:t<1.1,braco:.2,pulo:t>1.1?hop(t,6,10):0}]]);gangorra(A,-AM,['ab'],[]);segura(A,x,t)}},
// 6. pergunta 2
{quem:'narrador',fala:'Qual lado vai descer agora?',pausa:3,sons:[['pop',.1]],desenha(A,t,e){praca(A,t+22);turma(A,t,[['pipa',XE,{olharX:.3+S(t*2)*.5,olharY:.6}],['jaja',540,{olharX:S(t*2.4)*.9,olharY:.6,braco:[.7,-.9]}],['fuba',XD+10,{braco:.2,olharX:-.4,olharY:.4}]]);gangorra(A,-AM,['ab'],[]);segura(A,XD+10,t);perg(A,'QUAL LADO?',t,e,152)}},
// 7. a abóbora continua embaixo
{quem:'pipa',fala:'O elefantinho ficou lá no alto!',min:3.8,sons:[['pop',.6],['boing',.75],['plim',2.2]],desenha(A,t,e){const u=t-.6,a=-AM+(u>0?abs(S(u*8))*.06*Math.exp(-u*2.4):0),p=t>.8&&t<2.2?'surpreso':'feliz';praca(A,t+28);turma(A,t,[['pipa',XE,{boca:e.boca,olharX:.8,braco:[.7,t>1?-.5:.7]}],['jaja',540,{olharX:.8,olharY:.3,emocao:p,braco:t>.8?-.3:.6}],['fuba',XD+10,{olharY:.8,olharX:-.1,emocao:p,braco:t<.6?.2:.6}]]);gangorra(A,a,['ab'],t>=.6?['el']:[]);if(t<.6)baixa(A,'el',XD+10,1240,-AM,1,su(t/.58))}},
// 8. nem com o travesseiro
{quem:'jaja',fala:'O travesseiro também é bem leve!',min:4,sons:[['vup',.4],['pop',1.1],['boing',1.25],['pop',2.6],['pop',3]],desenha(A,t,e){const u=t-1.1,a=-AM+(u>0?abs(S(u*8))*.05*Math.exp(-u*2.4):0),k=su((t-.35)/.75),[x,y]=ponta(a,1),apo=t>=1.1;praca(A,t+32);turma(A,t,[['pipa',XE,{olharX:.8,olharY:.4,emocao:t>2.6?'rindo':'feliz'}],['jaja',540,{boca:e.boca,olharX:.6,olharY:.6,braco:t<.9?.2:t>2.4?[.6,-.9+S(t*9)*.15]:.6,giro:t>1.6?S(t*4)*.03:0}],['fuba',XD+10,{olharY:.7,olharX:-.2,emocao:t>1.2&&t<2.2?'surpreso':t>2.6?'rindo':'feliz'}]]);
 gangorra(A,a,['ab'],['el',...(apo?[xx=>A.grupo(xx-14,-30,.78,-.06,()=>travesseiro(A))]:[])]);if(!apo)obj(A,'tr',lp(540,x-22,k),lp(TY-14,y+2,k)-S(k*PI)*30,lp(0,a,k),lp(.9,.78,k))}},
// 9. grande, mas leve: o Fubá levanta com uma mão só
{quem:'fuba',fala:'Ele é grande, mas é bem leve!',min:4.1,sons:[['vup',.4],['boing',1.2],['boing',1.95],['boing',2.7],['plim',1.3]],desenha(A,t,e){const k=su((t-.2)/.8),j=t>1.1?abs(S((t-1.1)*4.2))*55:0,[x,y]=ponta(-AM,1),FX=590;praca(A,t+36);A.personagem('jaja',235,TY,ES,{t,olharX:.9,olharY:-.1,braco:t>1?-.3:.6,emocao:t>1.2&&t<2.2?'surpreso':t>2.6?'rindo':'feliz'});
 gangorra(A,-AM,['ab'],[]);const mx=FX+158,my=lp(y,968,k)-j*.35;obj(A,'el',lp(x,mx+78,k),my-j*.65-6,lp(-AM,0,k)+(t>1.1?S((t-1.1)*4.2)*.06:0),lp(1,1.08,k));
 A.personagem('fuba',FX,TY,ES,{t,boca:e.boca,braco:[.7,lp(.3,-.72,k)-j*.004],olharX:.7,olharY:k>.5?-.4:.4});if(t>1.3)A.texto('LEVE!',540,390,180*A.quica((t-1.3)/.4),'#bfe4ff',600)}},
// 10. a criança faz força junto
{quem:'narrador',fala:'Agora, faça força com o Fubá!',pausa:3,sons:[['pop',.1],['tum',2.8],['tum',3.7],['tum',4.6]],desenha(A,t,e){const u=cl((t-(e.dur-3))/2.6),k=su(u)*.75+S(t*3)*.02,tre=u>0&&u<1?S(t*60)*3.5:0,Y=1500,s=.76;praca(A,t+41);const f=n=>({t:t+n,emocao:'feliz',braco:lp(1.05,.3,k)+(u>0?S(t*50)*.02:0),olharY:.7,giro:tre*.004});
 A.personagem('pipa',190,Y-20,s,{...f(1),olharX:.7});A.personagem('jaja',835,Y-20,s,{...f(2),olharX:-.7});A.personagem('fuba',525,Y+40,s,f(0));A.grupo(525+tre,lp(Y+66,Y-22,k),1.1,0,()=>abobora(A));
 if(u>0&&u<1)for(let i=0;i<4;i++){const v=mod(t*1.3+i*.25,1),d=i%2?1:-1;A.c.save();A.c.globalAlpha=1-v;A.circulo(525+d*(165+v*50),Y-330-S(v*PI)*50-i*18,10,'#8ed6ff',5);A.c.restore()}
 if(u>0)A.texto('FORÇA!',540,390,(180+S(t*8)*6)*cl(A.quica(u*8),0,1.2),'#ffd23f')}},
// 11. equilíbrio: silêncio
{quem:'fuba',fala:'Agora, ninguém se mexe!',min:3.1,sons:[['pop',.2],['boing',1.9]],desenha(A,t,e){praca(A,t+47);turma(A,t,parados(t,{boca:e.boca}));gangorra(A,S(t*2.2)*.012,['ab'],['ab'])}},
// 12. pergunta 3: chega a joaninha
{quem:'narrador',fala:'A joaninha vai pousar. Qual lado vai descer?',pausa:2.8,sons:[['vup',.3],['vup',1.1],['pop',2]],desenha(A,t,e){praca(A,t+50);const[x,y]=voo(t),o={olharX:0};turma(A,t,parados(t,o,[x,y]));gangorra(A,S(t*2.2)*.012,['ab'],['ab']);joaninha(A,x,y,1.45,t,true);perg(A,'QUAL LADO?',t,e,152)}},
// 13. ela desempata
{quem:'jaja',fala:'A joaninha desempatou a gangorra!',min:4.6,sons:[['pop',.55],['boing',1.1],['tum',2.15],['boing',2.4],['plim',3.4]],desenha(A,t,e){const u=t-.8,a=tomba(u,0,AM,1.35),ri=t>2.4,q=su(t/.55);praca(A,t+57);if(t>3.3)A.confete(t,26);
 turma(A,t,[['fuba',XE,{olharX:.8,olharY:.5,emocao:ri?'rindo':t>.9?'surpreso':'feliz',braco:ri?-.7:.8,pulo:ri?hop(t,6,24):0}],['pipa',535,{olharX:.7,olharY:.7,emocao:ri?'rindo':t>.9?'surpreso':'feliz',braco:ri?-.7:.8,pulo:ri?hop(t+.2,6,24):0}],['jaja',XD,{boca:e.boca,olharY:.8,emocao:ri&&!e.falando?'rindo':'feliz',braco:ri?-.7:.5,pulo:ri?hop(t+.4,6,20):0}]]);
 const v=voo(9),alvo=[PX+R+10,PY-28-134];gangorra(A,a,['ab'],['ab',...(t>=.55?[xx=>joaninha(A,xx-34,-28-139,1.45,t,false,{ri})]:[])]);if(t<.55)joaninha(A,lp(v[0],PX+R-34,q),lp(v[1],PY-167,q),1.45,t,true);poeira(A,PX+R,u-1.35);if(t>3.4)A.texto('FIM!',540,390,200*A.quica((t-3.4)/.5),'#ffd23f')}}];
function voo(t){const k=su(t/2.1);const x=lp(-90,PX+R-30,k),y=lp(1100,1205,k)-S(k*PI)*12;const w=su((t-1.8)/.5);return[x+S(t*2.2)*16*w,y+S(t*3.4)*(1-w)*14+S(t*3)*9*w]}
// todos paradinhos, só os olhos se mexem
function parados(t,o,alvo){const ol=x=>alvo?{olharX:cl((alvo[0]-x)/300,-1,1),olharY:cl((alvo[1]-900)/250,-.8,.8)}:{olharX:S(t*2.2+x)*.8,olharY:.5};return[['fuba',XE,{braco:-.05,...ol(XE),...o,...(alvo?ol(XE):{})}],['pipa',535,{braco:-.05,...ol(535)}],['jaja',XD,{braco:-.05,...ol(XD)}]]}
function segura(A,x,t){obj(A,'el',x,1240+S(t*3)*3,S(t*3)*.02);for(const d of[-1,1])A.elipse(x+d*108,1172,24,19,'#c98a55',8,d*-.5)}
module.exports={titulo:'Gangorra equilibrada ⚖️',
descricao:'Abóbora, travesseiro e um elefantinho de pelúcia enorme: qual lado da gangorra vai descer? A turma descobre que o mais pesado desce, que pesos iguais equilibram e que tamanho não é peso. Responda antes de a tábua mexer e brinque no parque com um adulto por perto.\n#desenhoinfantil #ciênciaparacrianças #turmadofubá',
capa:{texto:'QUEM DESCE?',t:22.2},musica:{bpm:104,tom:60,melodia:[0,null,7,null,0,null,7,4,5,null,9,null,5,4,2,null,4,null,11,null,7,null,4,null,2,4,5,7,0,null,null,null],baixo:[0,7,5,0,4,0,7,0]},cenas};
