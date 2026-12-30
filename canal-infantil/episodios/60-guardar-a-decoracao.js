// Guardar a decoração: cada enfeite vai para a caixa com o desenho igual (estrela, sino, laço). A cor engana, o desenho não.
// Só a Vovó Tita sobe na escada. O último "laço" pula para fora da caixa: era uma borboleta descansando.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,p)=>a+(b-a)*p,su=p=>{p=cl(p);return p*p*(3-2*p)},mod=(v,n)=>((v%n)+n)%n;
const tr=(c,cor,w)=>{c.strokeStyle=cor;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke()};
// ---- enfeites. Origem no centro; uns 130 px de altura na escala 1
const estr=(A,r,q,w)=>{const c=A.c;c.beginPath();for(let i=0;i<=10;i++){const a=-PI/2+i*PI/5,k=i%2?r*.55:r;c[i?'lineTo':'moveTo'](C(a)*k,S(a)*k)}c.closePath();c.fillStyle=q;if(w){tr(c,L,w*2+8);}else tr(c,q,14);c.fill();if(w)tr(c,q,8)};
const TIPO={
 estrela(A,q='#ffd23f'){estr(A,66,q,9);estr(A,34,'rgba(255,255,255,.4)',0);for(const[x,y]of[[-10,-34],[30,-10],[-30,-6],[18,28],[-20,30]])A.circulo(x,y,5,'#fff',0)},
 sino(A,q='#f7b52c',t=0){const c=A.c;A.circulo(S(t*6)*12,62,17,'#e07a2f',8);c.beginPath();c.moveTo(-64,48);c.quadraticCurveTo(-44,24,-42,-14);c.quadraticCurveTo(-40,-64,0,-64);c.quadraticCurveTo(40,-64,42,-14);c.quadraticCurveTo(44,24,64,48);c.closePath();c.fillStyle=q;c.fill();tr(c,L,9);A.linha([[-41,14],[41,14]],'#fff3c4',10);A.linha([[-22,-30],[-24,-4]],'rgba(255,255,255,.75)',10);A.circulo(0,-70,11,q,7)},
 laco(A,q='#ff6fa5',t=0,o={}){const c=A.c;for(const d of[-1,1]){c.beginPath();c.moveTo(d*4,8);c.quadraticCurveTo(d*20,40,d*22,76);c.lineTo(d*40,62);c.lineTo(d*56,68);c.quadraticCurveTo(d*48,28,d*8,2);c.closePath();c.fillStyle=q;c.fill();tr(c,L,8)}
  for(const d of[-1,1]){c.beginPath();c.moveTo(0,0);c.bezierCurveTo(d*34,-62,d*92,-62,d*84,-4);c.bezierCurveTo(d*88,48,d*36,42,0,0);c.closePath();c.fillStyle=q;c.fill();tr(c,L,9);c.beginPath();c.moveTo(d*20,-4);c.quadraticCurveTo(d*44,-24,d*60,-22);tr(c,'rgba(255,255,255,.65)',8)}A.caixa(-17,-19,34,38,12,q,9)},
 // borboleta: ab 0 = parada, parecendo um laço; 1 = asas abertas batendo
 borb(A,q,t=0,o={}){const c=A.c,ab=o.ab||0,f=ab>0?.84+.16*S(t*15):1-.05*abs(S(t*9))*(o.treme||0);
  for(const d of[-1,1])A.grupo(0,0,[d*f,1],0,()=>{c.beginPath();c.moveTo(2,8);c.bezierCurveTo(lp(16,30,ab),10,lp(60,92,ab),lp(22,20,ab),lp(52,72,ab),lp(66,64,ab));c.bezierCurveTo(lp(36,50,ab),lp(76,102,ab),lp(14,14,ab),lp(50,70,ab),2,14);c.closePath();c.fillStyle='#ff9f45';c.fill();tr(c,L,8);
   c.beginPath();c.moveTo(0,0);c.bezierCurveTo(34,lp(-62,-112,ab),lp(92,116,ab),lp(-62,-112,ab),lp(84,104,ab),lp(-4,-24,ab));c.bezierCurveTo(88,lp(48,34,ab),36,lp(42,30,ab),0,4);c.closePath();c.fillStyle='#a66bea';c.fill();tr(c,L,9);A.circulo(lp(52,66,ab),lp(-10,-42,ab),lp(12,18,ab),'#ffe27a',0);A.circulo(lp(34,42,ab),lp(-24,-20,ab),lp(6,9,ab),'#fff',0);if(ab>.3)A.circulo(44,46,10,'#fff3c4',0)});
  if(ab>0){c.save();c.globalAlpha*=ab;for(const d of[-1,1]){c.beginPath();c.moveTo(d*4,-24);c.quadraticCurveTo(d*10,-58,d*30,-68);tr(c,L,7);A.circulo(d*30,-68,7,L,0)}c.restore()}
  A.caixa(-lp(17,13,ab),-lp(19,28,ab),lp(34,26,ab),lp(38,82,ab),12,'#5b3a8e',lp(9,7,ab));if(ab>.4){A.circulo(0,-26,22,'#5b3a8e',7);for(const d of[-1,1]){A.circulo(d*8,-29,6,'#fff',0);A.circulo(d*8,-29,3,L,0)}c.beginPath();c.arc(0,-22,8,.3,PI-.3);tr(c,'#fff',4)}}};
const enf=(A,n,x,y,s,t,q,rot=0,o)=>A.grupo(x,y,s,rot,()=>TIPO[n](A,q,t,o));
// desenho da etiqueta: só o contorno cheio, numa cor só
const ICO={estrela(A){estr(A,58,'#4b3f8f',0)},sino(A){const c=A.c,q='#4b3f8f';A.circulo(0,56,14,q,0);c.beginPath();c.moveTo(-60,44);c.quadraticCurveTo(-42,22,-40,-14);c.quadraticCurveTo(-38,-60,0,-60);c.quadraticCurveTo(38,-60,40,-14);c.quadraticCurveTo(42,22,60,44);c.closePath();c.fillStyle=q;c.fill();A.circulo(0,-62,11,q,0);A.linha([[-34,16],[34,16]],'#fff',8)},
 laco(A){const c=A.c,q='#4b3f8f';for(const d of[-1,1]){A.poli([[0,6],[d*18,62],[d*32,52],[d*48,54],[d*14,2]],q,0);c.beginPath();c.moveTo(0,0);c.bezierCurveTo(d*34,-60,d*88,-60,d*80,-4);c.bezierCurveTo(d*84,46,d*36,40,0,0);c.closePath();c.fillStyle=q;c.fill()}A.caixa(-15,-17,30,34,10,'#fff',0);A.caixa(-10,-12,20,24,8,q,0)}};
// ---- quintal de manhã, com o caramanchão
function quintal(A,T){const c=A.c,g=c.createLinearGradient(0,0,0,1200);g.addColorStop(0,'#8fdcf5');g.addColorStop(1,'#fff6d8');c.fillStyle=g;c.fillRect(0,0,1080,1920);
 for(const[x,y,s,v]of[[200,640,.8,9],[800,760,.6,7]])A.grupo(mod(x+T*v+160,1400)-160,y,s,0,()=>{c.fillStyle='#fff';c.beginPath();c.arc(-70,10,50,0,7);c.arc(0,-20,70,0,7);c.arc(75,10,52,0,7);c.fill();c.fillRect(-75,5,150,57)});
 for(const[x,y,r,q]of[[90,1010,150,'#9edb8d'],[330,1050,130,'#8bd07d'],[600,1030,160,'#a7e096'],[860,1050,140,'#8bd07d'],[1040,1000,150,'#9edb8d']])A.circulo(x,y,r,q,0);
 // muro baixo com vasos
 A.caixa(-20,1090,1120,130,0,'#f7c9a3',0);A.caixa(-20,1072,1120,34,8,'#fff3dd',8);for(let i=0;i<8;i++)for(let j=0;j<2;j++)A.caixa(i*150-60+(j%2)*75,1122+j*48,110,30,8,'#efb98f',0);
 // piso de lajotas
 c.fillStyle='#e9a57c';c.fillRect(0,1215,1080,710);for(let j=0;j<6;j++){const y=1215+j*j*14+j*62;A.linha([[0,y],[1080,y]],'#d98f66',6)}for(let i=-6;i<=6;i++)A.linha([[540+i*110,1215],[540+i*260,1920]],'#d98f66',6);
 for(let i=0;i<26;i++){const x=(i*.618034%1)*1060+10,y=1240+(i*.7548777%1)*660;A.grupo(x,y,1,i,()=>A.caixa(-10,-6,20,12,3,['#ff5d73','#ffd23f','#3ec1f3','#6bd66b','#b07cf7'][i%5],0))}
 // caramanchão de madeira com folhas
 for(const x of[24,1056]){A.caixa(x-26,440,52,790,8,'#b9804e',8)}
 A.caixa(-30,430,1140,54,10,'#cf9760',9);for(let i=0;i<9;i++)A.caixa(20+i*125,404,36,40,6,'#b9804e',7);
 for(let i=0;i<22;i++){const x=i*52-8,y=424+S(i*2.3)*12;A.elipse(x,y,30,16,i%2?'#5bb868':'#74cc72',0,S(T+i)*.12+(i%3-1)*.5)}}
// fio e enfeites pendurados. l = [[tipo,cor,x,compr]]
const PEND=[['estrela','#ffd23f'],['sino','#f7b52c'],['laco','#ff6fa5'],['borb','']];
const pend=(A,T,l,k=0)=>l.forEach(([n,q],i)=>{const x=665-150*i-150*k,h=i%2?118:165,a=S(T*1.7+i*1.3)*.06;A.grupo(x,482,1,a,()=>{A.linha([[0,0],[0,h-60]],L,6);enf(A,n,0,h,.82,T,q)})});
// ---- caixas de papelão, todas da mesma cor. d = conteúdo (desenha com origem na boca)
const BX={estrela:200,sino:540,laco:880},BY=1650,BH=250,BW=290;
function caixaTras(A,x,m=0){const c=A.c;c.save();c.globalAlpha=.18;A.elipse(x,BY+8,190,24,'#000',0);c.restore();A.grupo(x,BY,[1+m,1-m],0,()=>{A.poli([[-BW/2,-BH],[-BW/2+34,-BH-46],[BW/2-34,-BH-46],[BW/2,-BH]],'#9a6b43',8)})}
function caixaFrente(A,n,m=0,luz=0){const x=BX[n];A.grupo(x,BY,[1+m,1-m],0,()=>{A.poli([[-BW/2,-BH],[-BW/2+34,-BH-46],[-BW/2-22,-BH-62],[-BW/2-50,-BH-14]],'#e2b27c',8);A.poli([[BW/2,-BH],[BW/2-34,-BH-46],[BW/2+22,-BH-62],[BW/2+50,-BH-14]],'#e2b27c',8);
 A.caixa(-BW/2,-BH,BW,BH,10,'#d9a56b',10);A.caixa(-BW/2+8,-BH+8,BW-16,20,4,'#c99257',0);if(luz)A.caixa(-96,-214,192,184,22,'#ffe45e',9);A.caixa(-84,-202,168,160,16,'#fff',luz?6:8);A.grupo(0,-122,(n==='estrela'?1.05:n==='sino'?.95:.86)*(1+luz*.03*S(luz*6)),0,()=>ICO[n](A))})}
// pilha de enfeites dentro da caixa, com as pontas aparecendo
const MONTE={estrela:[['estrela','#ffd23f',-60,.3],['estrela','#6cc6f7',55,-.25]],sino:[['sino','#f7b52c',-55,-.2],['sino','#e86f6f',60,.25]],laco:[['laco','#ff6fa5',-55,-.15],['laco','#ffd23f',62,.2]]};
// o: cheias 'esl', mexe{n:v}, ar = fn entre fundo e frente, luz = nome
function caixas(A,t,o={}){const m=o.mexe||{};for(const n of['estrela','sino','laco']){caixaTras(A,BX[n],m[n]);}
 for(const n of['estrela','sino','laco'])if((o.cheias||'').includes(n[0]))for(const[k,q,dx,r]of MONTE[n])enf(A,k,BX[n]+dx,BY-BH-14,.72,0,q,r);
 o.ar&&o.ar();for(const n of['estrela','sino','laco'])caixaFrente(A,n,m[n],o.luz===n?t:0)}
// ---- escada de abrir, só para a Vovó
function escada(A,x,y,h=440){A.linha([[x-78,y-h],[x-78,y-h-190],[x+78,y-h-190],[x+78,y-h]],L,28);A.linha([[x-78,y-h],[x-78,y-h-190],[x+78,y-h-190],[x+78,y-h]],'#a884cf',13);A.linha([[x-70,y-h],[x-135,y+4]],L,30);A.linha([[x+70,y-h],[x+135,y+4]],L,30);for(const d of[-1,1]){A.linha([[x+d*36,y-h],[x+d*70,y-40]],'#8d6bb0',14)}for(let i=1;i<4;i++){const u=i/4,w=lp(135,70,u);A.caixa(x-w,y-h*u-12,w*2,26,8,'#ffd9a0',8)}A.linha([[x-70,y-h],[x-135,y+4]],'#a884cf',15);A.linha([[x+70,y-h],[x+135,y+4]],'#a884cf',15);A.caixa(x-88,y-h-18,176,34,10,'#ffd9a0',9)}
// ---- Vovó Tita (mesma dos outros episódios)
const V='#7fcdb8';
const chapeu=A=>{const c=A.c;A.elipse(0,-545,222,42,'#ffdf8a');c.beginPath();c.moveTo(-122,-552);c.bezierCurveTo(-118,-690,118,-690,122,-552);c.quadraticCurveTo(0,-528,-122,-552);c.closePath();c.fillStyle='#ffe9a8';c.fill();tr(c,L,9);c.beginPath();c.moveTo(-118,-574);c.quadraticCurveTo(0,-546,118,-574);c.strokeStyle='#ff7aa8';c.lineWidth=26;c.lineCap='butt';c.stroke()};
const casco=A=>{A.elipse(0,-235,198,208,'#a8743f',9);for(let i=0;i<10;i++){const a=i*PI/5+.3;A.elipse(C(a)*172,-235+S(a)*182,20,15,'#c99556',0,a)}};
function vovo(A,x,y,s,o={}){const c=A.c,t=o.t||0,b=Array.isArray(o.braco)?o.braco:[o.braco??.7,o.braco??.7],resp=1+S(t*2.6)*.01;if(!o.semSombra){c.save();c.globalAlpha*=.18;A.elipse(x,y+6,205*s,30*s,'#000',0);c.restore()}
 A.grupo(x,y-(o.pulo||0),[s,s*resp],o.giro||0,()=>{casco(A);A.elipse(-78,-22,58,30,V);A.elipse(78,-22,58,30,V);A.elipse(0,-205,146,178,'#f6e3a4');for(const q of[-270,-205,-140])A.linha([[-88,q],[88,q]],'#dcc27a',7);A.linha([[0,-320],[0,-60]],'#dcc27a',7);
  for(const i of[0,1]){const d=i?1:-1;A.grupo(d*135,-275,1,d*b[i],()=>A.elipse(d*62,0,72,29,V))}
  for(const d of[-1,1]){A.circulo(d*132,-485,36,'#fff',8);A.circulo(d*146,-440,28,'#fff',8)}A.elipse(0,-445,142,122,V);
  for(const d of[-1,1]){const X=d*56,Y=-458;A.circulo(X,Y,46,'#fff',0);if(o.emocao==='rindo'||t%3.7<.13){c.beginPath();c.arc(X,Y+10,24,PI,2*PI);tr(c,L,10)}else{A.circulo(X+(o.olharX||0)*14,Y+(o.olharY||0)*14,21,L,0);A.circulo(X+(o.olharX||0)*14-7,Y+(o.olharY||0)*14-8,7,'#fff',0)}A.circulo(X,Y,46,null,8);c.beginPath();c.arc(X,Y,46,0,2*PI);tr(c,'#e0559a',11);A.elipse(d*106,-398,22,14,'#ff9d9d',0)}
  A.linha([[-10,-462],[10,-462]],'#e0559a',11);A.elipse(-10,-414,6,5,L,0);A.elipse(10,-414,6,5,L,0);
  const q=o.boca||0;if(q>.08||o.emocao==='rindo'){const h=14+Math.max(q,.25)*46;c.beginPath();c.moveTo(-42,-390);c.quadraticCurveTo(0,-380,42,-390);c.quadraticCurveTo(34,-390+h,0,-390+h);c.quadraticCurveTo(-34,-390+h,-42,-390);c.closePath();c.fillStyle='#a3324a';c.fill();tr(c,L,8)}else{c.beginPath();c.arc(0,-408,34,PI*.18,PI*.82);tr(c,L,9)}chapeu(A)})}
// ---- mãos e lançamentos
const OM={fuba:[130,235],jaja:[112,240],pipa:[120,250]};
const mao=(n,x,y,s,d,a)=>[x+d*s*(OM[n][0]+112*C(a)),y-s*OM[n][1]+s*112*S(a)];
const arco=(a,b,h,u)=>[lp(a[0],b[0],u),lp(a[1],b[1],u)-4*h*u*(1-u)];
const boca=n=>[BX[n],BY-BH+30];
const Y=1470,SC=.8; // chão e escala da turma, atrás das caixas
const QC=(A,t,e)=>{if(!e.falando&&t>1)A.texto('QUAL CAIXA?',540,330,150*(1+S(t*5)*.03),'#ffd23f')};
// quem segura mostra o enfeite; os outros olham
const outros=(A,t,l,o={})=>l.forEach(([n,x,v,op],i)=>A.personagem(n,x,Y-20,.62,{t:t+i*1.3+1,vira:v,braco:1,pulo:abs(S(t*3.6+i))*8,...o,...op}));
function segura(A,n,x,t,k,q,o={},s=1){const h=mao(n,x,Y,SC,o.lado||1,-.35);A.personagem(n,x,Y,SC,{t,braco:(o.lado||1)>0?[.9,-.35]:[-.35,.9],...o});const p=[h[0]+(o.lado||1)*44,h[1]-34+S(t*4)*5];enf(A,k,p[0],p[1],s,t,q,S(t*3)*.08);return p}
const brilho=(A,x,y,t,r=150)=>{for(let i=0;i<6;i++){const a=-PI+(i+.5)*PI/6;A.estrela(x+C(a)*r,y+S(a)*r*.8,14+10*abs(S(t*5+i*2)),i%2?'#fff':'#ffe45e',t)}};
const EX=850;
const naEscada=(A,t,o={})=>{escada(A,EX,1290);vovo(A,EX,838,.5,{t,semSombra:1,olharX:-.7,olharY:.4,braco:[.3,.6],...o})};
const cenas=[
// 1. gancho: o Jajá virou enfeite
{quem:'jaja',fala:'Olhem, eu virei enfeite de festa!',min:3.2,sons:[['plim',.05],['boing',.5],['plim',1],['boing',1.5],['plim',2],['boing',2.5]],desenha(A,t,e){quintal(A,e.T);A.confete(t,26);pend(A,e.T,PEND);const x=535,s=1.2,p=abs(S(t*6))*46,g=S(t*6)*.07,b=[-.45+S(t*12)*.25,-.45-S(t*12)*.25];
 A.personagem('fuba',165,1335,.56,{t,emocao:'rindo',braco:-.3+S(t*9)*.2});A.personagem('pipa',912,1335,.56,{t,vira:true,emocao:'rindo',braco:-.3+S(t*9)*.2});A.personagem('jaja',x,1745,s,{t,boca:e.boca,pulo:p,giro:g,braco:b,emocao:e.falando?'feliz':'rindo'});
 A.grupo(x,1745-p,s,g,()=>{enf(A,'estrela',0,-150,.95,t,'#6cc6f7',S(t*6)*.2);enf(A,'laco',-128,-625,.72,t,'#ffd23f',-.3);enf(A,'laco',128,-625,.72,t,'#ff6fa5',.3);for(const d of[-1,1]){const a=b[d<0?0:1],h=[d*(112+118*C(a)),-240+118*S(a)];enf(A,'sino',h[0]+d*8,h[1]+62,.8,t*2+d,d<0?'#f7b52c':'#e86f6f',S(t*12)*.25)}})}},
// 2. hora de guardar
{quem:'tita',fala:'A festa acabou, vamos guardar tudo!',min:3.4,sons:[['tum',.2],['tum',.6],['pop',1.3],['pop',1.6],['pop',1.9]],desenha(A,t,e){quintal(A,e.T);pend(A,e.T,PEND);outros(A,t,[['fuba',125,false,{olharX:.8}],['pipa',330,false,{olharX:.8}],['jaja',612,false,{olharX:.8}]]);vovo(A,lp(1250,868,su(t/.9)),1420,.74,{t,boca:e.boca,olharX:-.5,olharY:.3,braco:[.75+S(t*4)*.15,1]});
 const k=[1.2,1.5,1.8].map(z=>A.quica((t-z)/.5));['estrela','sino','laco'].forEach((n,i)=>{if(k[i]>0)A.grupo(BX[n],BY,Math.max(.02,k[i]),0,()=>{A.c.translate(-BX[n],-BY);caixaTras(A,BX[n]);caixaFrente(A,n)})})}},
// 3. a escada é só da Vovó
{quem:'tita',fala:'Na escada, só a Vovó sobe!',min:3.5,sons:[['tum',.5],['tum',.9],['tum',1.3],['plim',2.5]],desenha(A,t,e){quintal(A,e.T);const u=cl((t-.2)/1.4),y=u>=1?838:lp(1290,838,(Math.floor(u*4)+su(cl((u*4%1)*1.4)))/4);const pegou=t>2.5;pend(A,e.T,pegou?PEND.slice(1):PEND,pegou?1-su((t-2.7)/.6):0);escada(A,EX,1290);
 vovo(A,EX,y,.5,{t,semSombra:1,boca:e.boca,giro:u<1?S(t*13)*.03:0,olharX:t>1.7?-.8:0,olharY:t>1.7?-.3:.2,braco:[t>1.7?-.45:.4,.5]});if(pegou){const w=su((t-2.5)/.3);enf(A,'estrela',lp(665,708,w),lp(647,690,w),.82,t,'#ffd23f')}
 outros(A,t,[['fuba',125,false,{olharX:.7}],['pipa',330,false,{olharX:.7}],['jaja',612,false,{olharX:.6}]],{olharY:-.8});caixas(A,t)}},
// 4. pergunta 1: estrela
{quem:'narrador',fala:'Em qual caixa vai a estrela?',pausa:2.6,sons:[['pop',.3]],desenha(A,t,e){quintal(A,e.T);pend(A,e.T,PEND.slice(1));naEscada(A,t);outros(A,t,[['pipa',130,false,{olharX:.8}],['jaja',935,true,{olharX:.6}]]);segura(A,'fuba',440,t,'estrela','#ffd23f',{olharX:.6,olharY:.2});caixas(A,t);QC(A,t,e)}},
// 5. resposta: pelo desenho
{quem:'fuba',fala:'Na caixa que tem a estrela desenhada!',min:3.9,sons:[['pop',.2],['vup',1.5],['plim',2.1],['vup',2.3],['plim',2.9]],desenha(A,t,e){quintal(A,e.T);pend(A,e.T,PEND.slice(1));naEscada(A,t,{emocao:t>2.2?'rindo':'feliz'});outros(A,t,[['pipa',622,false,{olharX:0}],['jaja',962,true,{olharX:.7}]],{emocao:t>2.2?'rindo':'feliz',olharY:.4});
 const jo=t>1.5,h=mao('fuba',415,Y,SC,-1,-.35),p=[h[0]-30,h[1]-34];A.personagem('fuba',415,Y,SC,{t,boca:e.boca,olharX:-.8,olharY:.5,braco:[jo?.2:-.35,.6],emocao:t>2.9&&!e.falando?'rindo':'feliz'});
 const u=cl((t-1.5)/.55),v=cl((t-2.25)/.55),m=(t>2.05&&t<2.35?S((t-2.05)/.3*PI)*.07:0)+(t>2.8&&t<3.1?S((t-2.8)/.3*PI)*.07:0);caixas(A,t,{cheias:'',luz:'estrela',mexe:{estrela:m},ar:()=>{
  if(v>0){const q=arco([60,1180],[BX.estrela+55,BY-BH-14],60,su(v));enf(A,'estrela',q[0],q[1],lp(.9,.72,v),t,'#6cc6f7',v<1?t*6*(1-v):-.25)}
  const q=arco(p,[BX.estrela-60,BY-BH-14],70,su(u));enf(A,'estrela',q[0],q[1],lp(1,.72,u),t,'#ffd23f',u<1?u*6.28:.3)}});if(t>2.1)brilho(A,BX.estrela,BY-BH-60,t)}},
// 6. pergunta 2: sino
{quem:'narrador',fala:'E o sino, vai em qual caixa?',pausa:2.6,sons:[['pop',.3]],desenha(A,t,e){quintal(A,e.T);pend(A,e.T,PEND.slice(2));naEscada(A,t);outros(A,t,[['fuba',130,false,{olharX:.8}],['pipa',935,true,{olharX:.8}]]);segura(A,'jaja',440,t,'sino','#f7b52c',{olharX:.6,olharY:.2});caixas(A,t,{cheias:'e'});QC(A,t,e)}},
// 7. o Jajá erra e a caixa devolve
{quem:'jaja',fala:'Nesta aqui? A caixa devolveu!',min:3.9,sons:[['vup',.7],['tum',1.2],['boing',1.65],['pop',2.5]],desenha(A,t,e){quintal(A,e.T);pend(A,e.T,PEND.slice(2));naEscada(A,t,{emocao:t>2?'rindo':'feliz'});outros(A,t,[['fuba',130,false,{olharX:.8}],['pipa',345,false,{olharX:.6}]],{emocao:t>1.8?'rindo':'feliz'});
 const X=655,h=mao('jaja',X,Y,SC,1,-.35),p=[h[0]+34,h[1]-34],b=boca('laco'),u=cl((t-.7)/.5),v=cl((t-1.7)/.85);A.personagem('jaja',X,Y,SC,{t,vira:false,boca:e.boca,olharX:.8,olharY:v>0&&v<.7?-.8:.4,emocao:v>0&&!e.falando?'surpreso':'feliz',braco:[.6,u>0&&v<.9?.1:-.35]});
 const m=t>1.2&&t<1.7?S((t-1.2)/.5*PI)*.14:t>=1.7&&t<2.1?-S((t-1.7)/.4*PI)*.12:0;caixas(A,t,{cheias:'e',mexe:{laco:m},ar:()=>{let q,r=0;if(v<=0){q=arco(p,[b[0],b[1]+40],60,su(u));r=u*2}else{q=arco([b[0],b[1]+40],p,430,v);q[0]=v<.65?lp(b[0],940,su(v/.5)):lp(940,p[0],su((v-.65)/.35));r=v*6.28}if(v<.12)enf(A,'sino',q[0],q[1],1,t,'#f7b52c',r)}});if(v>=.12){let q=arco([b[0],b[1]+40],p,430,v);q[0]=v<.65?lp(b[0],940,su(v/.5)):lp(940,p[0],su((v-.65)/.35));enf(A,'sino',q[0],q[1],1,t,'#f7b52c',v*6.28)}}},
// 8. certo
{quem:'pipa',fala:'É a caixa que tem o sino desenhado!',min:3.3,sons:[['pop',.2],['vup',1],['plim',1.6],['vup',1.7],['plim',2.3]],desenha(A,t,e){quintal(A,e.T);pend(A,e.T,PEND.slice(2));naEscada(A,t,{emocao:t>2?'rindo':'feliz'});A.personagem('fuba',130,Y-20,.62,{t,braco:1,olharX:.8,emocao:t>1.6?'rindo':'feliz'});A.personagem('pipa',318,Y-20,.62,{t,boca:e.boca,olharX:.8,olharY:.3,braco:[.6,-.2]});
 const X=780,h=mao('jaja',X,Y,SC,-1,-.35),p=[h[0]-30,h[1]-34],u=cl((t-1)/.55),v=cl((t-1.7)/.55);A.personagem('jaja',X,Y,SC,{t,olharX:-.8,olharY:.5,emocao:t>2?'rindo':'feliz',braco:[u>0?.2:-.35,.6]});const m=(t>1.55&&t<1.85?S((t-1.55)/.3*PI)*.07:0)+(t>2.25&&t<2.55?S((t-2.25)/.3*PI)*.07:0);
 caixas(A,t,{cheias:'e',luz:'sino',mexe:{sino:m},ar:()=>{if(v>0){const q=arco([p[0]-20,p[1]+10],[BX.sino+60,BY-BH-14],70,su(v));enf(A,'sino',q[0],q[1],lp(1,.72,v),t,'#e86f6f',v*.25)}const q=arco(p,[BX.sino-55,BY-BH-14],90,su(u));enf(A,'sino',q[0],q[1],lp(1,.72,u),t,'#f7b52c',-.2*u)}});if(t>1.6)brilho(A,BX.sino,BY-BH-60,t)}},
// 9. pergunta 3: a cor engana
{quem:'narrador',fala:'Em qual caixa vai o laço amarelo?',pausa:2.6,sons:[['pop',.3]],desenha(A,t,e){quintal(A,e.T);pend(A,e.T,[PEND[3]]);naEscada(A,t);outros(A,t,[['fuba',738,false,{olharX:-.8}],['jaja',958,true,{olharX:.8}]]);segura(A,'pipa',412,t,'laco','#ffd23f',{olharX:-.7,olharY:.2,lado:-1});caixas(A,t,{cheias:'es'});QC(A,t,e)}},
// 10. laço na caixa do laço; o último é roxo
{quem:'fuba',fala:'Na caixa do laço, pelo desenho!',min:3.5,sons:[['pop',.2],['vup',1],['plim',1.6],['vup',1.8],['plim',2.4]],desenha(A,t,e){quintal(A,e.T);pend(A,e.T,[PEND[3]]);naEscada(A,t,{emocao:t>2?'rindo':'feliz'});A.personagem('jaja',135,Y-20,.62,{t,braco:1,olharX:.8,emocao:t>1.6?'rindo':'feliz'});A.personagem('fuba',390,Y-20,.64,{t,boca:e.boca,olharX:.8,olharY:.3,braco:[.6,-.2]});
 const X=640,h=mao('pipa',X,Y,SC,1,.4),p=[h[0]+52,h[1]-8],u=cl((t-1)/.55),v=cl((t-1.8)/.55);A.personagem('pipa',X,Y,SC,{t,olharX:.8,olharY:.5,emocao:t>2.2?'rindo':'feliz',braco:[.6,u>0?.6:.4]});const m=(t>1.55&&t<1.85?S((t-1.55)/.3*PI)*.07:0)+(t>2.35&&t<2.65?S((t-2.35)/.3*PI)*.07:0);
 caixas(A,t,{cheias:'es',luz:'laco',mexe:{laco:m},ar:()=>{if(v>0){const q=arco(p,[BX.laco-55,BY-BH-14],40,su(v));enf(A,'laco',q[0],q[1],lp(1,.72,v),t,'#ff6fa5',-.15*v)}const q=arco(p,[BX.laco+62,BY-BH-14],50,su(u));enf(A,'laco',q[0],q[1],lp(1,.72,u),t,'#ffd23f',.2*u)}});if(t>1.6)brilho(A,BX.laco,BY-BH-60,t,160)}},
// 11. o laço roxo não quer ficar
{quem:'jaja',fala:'Este laço roxo pulou para fora!',min:3.9,sons:[['vup',.4],['tum',1],['boing',1.6],['pop',2.4]],desenha(A,t,e){quintal(A,e.T);naEscada(A,t,{olharX:t<1?-.6:.2,olharY:.8});outros(A,t,[['fuba',130,false,{olharX:.8}],['pipa',335,false,{olharX:.8}]],{olharY:.3,emocao:t>1.6?'surpreso':'feliz'});const X=625;
 const h=mao('jaja',X,Y,SC,1,.05),p=[h[0]+30,h[1]-10],b=boca('laco'),u=cl((t-.4)/.6),v=cl((t-1.6)/.7);A.personagem('jaja',X,Y,SC,{t,boca:e.boca,olharX:.8,olharY:.3,emocao:v>0&&!e.falando?'surpreso':'feliz',braco:[.6,u>0?.4:.05]});const m=t>1&&t<1.6?S(t*30)*.03:t>=1.6&&t<2?-S((t-1.6)/.4*PI)*.1:0;
 let q=v<=0?arco(p,[b[0],b[1]-30],50,su(u)):arco([b[0],b[1]-30],POUSO,190,v);const des=()=>enf(A,'borb',q[0],q[1],1,t,'',v<=0?0:S(v*PI)*.5,{treme:v>=1?1:0});caixas(A,t,{cheias:'esl',mexe:{laco:m},ar:()=>{if(v<.15)des()}});if(v>=.15)des()}},
// 12. pergunta 4
{quem:'narrador',fala:'Será que é mesmo um laço?',pausa:2.6,sons:[['pop',.3],['pop',2.6],['pop',3.6]],desenha(A,t,e){const k=su(t/.8),z=1+.6*k;A.grupo(1080-1080*z,-745*k,z,0,()=>{quintal(A,e.T);naEscada(A,t,{olharX:.2,olharY:.8});outros(A,t,[['fuba',130-90*k,false,{olharX:.8}],['pipa',335-90*k,false,{olharX:.8}]],{olharY:.3});A.personagem('jaja',625,Y,SC,{t,olharX:.8,olharY:.3,braco:[.6,.4]});caixas(A,t,{cheias:'esl'});const j=S(cl(mod(t,1.1)/.4)*PI)*14;enf(A,'borb',POUSO[0],POUSO[1]-j,1,t,'',S(t*9)*.05,{treme:1})});if(!e.falando&&t>1)A.texto('É UM LAÇO?',540,705,140*(1+S(t*5)*.03),'#ffd23f')}},
// 13. revelação
{quem:'pipa',fala:'É uma borboleta que estava dormindo!',min:3.8,sons:[['plim',.2],['vup',.9],['vup',1.6],['plim',2.5]],desenha(A,t,e){quintal(A,e.T);naEscada(A,t,{olharX:-.6,olharY:t<1.4?.8:.2,emocao:t<2?'feliz':'rindo'});const v=cl((t-.5)/3),ab=su((t-.1)/.35),w=su(v),bz=(a,b,c,d)=>(1-w)**3*a+3*(1-w)**2*w*b+3*(1-w)*w*w*c+w**3*d,x=bz(POUSO[0],930,700,400),y=bz(POUSO[1],860,820,720)+S(t*4)*16*ab;
 A.personagem('fuba',132,Y,.68,{t,olharX:cl((x-160)/400),olharY:-.8,emocao:t<1.2?'surpreso':'feliz',braco:-.3});A.personagem('pipa',352,Y,.7,{t,boca:e.boca,olharX:cl((x-400)/300,-1,1),olharY:-.8,braco:-.35});A.personagem('jaja',676,Y,.7,{t,olharX:cl((x-670)/300,-1,1),olharY:-.8,emocao:t<1.2?'surpreso':'feliz',braco:.3});caixas(A,t,{cheias:'esl'});
 for(let i=0;i<7;i++){const u=mod(t*.7+i/7,1);A.estrela(x+S(i*3)*90*u,y+40+u*110,13*(1-u)+2,'#fff3a8',t+i)}enf(A,'borb',x,y,lp(1,1.45,su(v)),t,'',S(t*3)*.12,{ab})}},
// 14. final: virou o laço do chapéu
{quem:'tita',fala:'Virou o laço do meu chapéu!',min:4.4,sons:[['vup',.1],['plim',1.1],['boing',1.5],['plim',2.9]],desenha(A,t,e){quintal(A,e.T);A.confete(t,28);const f=t>2.6,s=1.22,X=540,Yv=1500,alvo=[X+118,Yv-590*s],u=su(t/1.1),pou=t>1.1;vovo(A,X,Yv,s,{t,boca:e.boca,olharX:pou?.5:.4,olharY:-.9,emocao:f&&!e.falando?'rindo':'feliz',braco:[.5+S(t*6)*.1,.5-S(t*6)*.1]});
 const x=lp(900,alvo[0],u),y=lp(560,alvo[1],u)-S(u*PI)*60,ab=pou?(mod(t,1.7)<.45?S(mod(t,1.7)/.45*PI)*.5:0):1-su((t-.8)/.3)*1;enf(A,'borb',x,y,lp(1.05,1.3,ab),t,'',.2*u,{ab,treme:0});
 [['fuba',165,false],['jaja',500,false],['pipa',900,true]].forEach(([n,x,v],i)=>A.personagem(n,x,1760,.6,{t:t+i,vira:v,olharX:v?.5:.4,olharY:-.9,emocao:t>1.5?'rindo':'feliz',braco:t>1.5?-.5+S(t*9+i)*.2:.4,pulo:t>1.5?abs(S(t*6+i))*22:0}));if(t>2.8)A.texto('FIM!',540,320,190*A.quica((t-2.8)/.5),'#ffd23f')}}];
const POUSO=[880,1262];
module.exports={titulo:'Cada enfeite na sua caixa ⭐',
descricao:'A festa acabou e a turma guarda os enfeites. Olhe o desenho da etiqueta e escolha a caixa: estrela, sino ou laço? Um laço roxo não quer ficar guardado, descubra por quê! Na escada só sobe a Vovó Tita, que é adulta.\n#desenhoinfantil #organizar #turmadofubá',
capa:{texto:'',t:13.5},musica:{bpm:114,tom:65,melodia:[0,4,null,7,null,4,5,null,9,null,7,5,null,4,2,null,4,null,0,2,null,5,4,null,7,5,2,null,0,null,null,null],baixo:[0,5,9,7,0,2,7,0]},cenas};
