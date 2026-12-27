// Castelo de areia: cada um faz uma torre, a onda mansa desmancha tudo, eles riem e fazem outro com um caminho para a onda.
// A turma fica sempre na areia seca, longe da água.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,p)=>a+(b-a)*p,sv=p=>{p=cl(p);return p*p*(3-2*p)};
const AR='#f0bf68',AC='#ffd98f',AE='#c98f42',SECA='#ffe3a1',MOL='#eec27c',AG='#5fd0ec';
const nuvem=(A,x,y,s)=>A.grupo(x,y,s,0,()=>{const c=A.c;c.fillStyle='#fff';c.beginPath();c.arc(-70,10,50,0,7);c.arc(0,-20,70,0,7);c.arc(75,10,52,0,7);c.fill();c.fillRect(-75,5,150,57)});
const MAR=900,BEIRA=985; // horizonte e beira da água em repouso
const borda=(x,y,t)=>y+S(x/95+t*1.1)*11+S(x/41-t*1.7)*5;
const faixa=(A,y,t,cor)=>{const c=A.c;c.beginPath();c.moveTo(-20,MAR);for(let x=-20;x<=1100;x+=20)c.lineTo(x,borda(x,y,t));c.lineTo(1100,MAR);c.closePath();c.fillStyle=cor;c.fill()};
// praia vista de frente: mar no fundo. onda = até onde a água desce (y), molhada = até onde a areia está molhada
function praia(A,t,onda=BEIRA,molhada=1060){const c=A.c,g=c.createLinearGradient(0,0,0,MAR);g.addColorStop(0,'#7fd8ff');g.addColorStop(1,'#e2f8ff');c.fillStyle=g;c.fillRect(0,0,1080,MAR);
 A.grupo(890,265,1,t*.15,()=>{for(let i=0;i<12;i++){c.rotate(PI/6);A.caixa(-11,125,22,50,11,'#ffc93c',0)}});A.circulo(890,265,105,'#ffd95a',0);nuvem(A,(t*13+230)%1400-160,320,.9);nuvem(A,(t*8+620)%1400-160,560,.6);
 // barquinho longe
 A.grupo(62+t*4,MAR-2,.62,S(t*1.6)*.05,()=>{A.linha([[0,-10],[0,-120]],L,10);A.poli([[8,-118],[8,-28],[70,-28]],'#ff5d73',7);A.poli([[-8,-100],[-8,-28],[-52,-28]],'#fff',7);A.poli([[-72,-16],[72,-16],[48,22],[-48,22]],'#ffd23f',7)});
 c.fillStyle=SECA;c.fillRect(0,MAR,1080,1100);faixa(A,Math.max(molhada,onda+16),t*.2,MOL);
 for(let i=0;i<26;i++){const y=1330+(i*137)%560,x=(i*283+40)%1080;A.elipse(x,y,9+i%3*4,5,'#f3cf86',0)}
 const wg=c.createLinearGradient(0,MAR,0,Math.max(onda,MAR+90));wg.addColorStop(0,'#2fb5dd');wg.addColorStop(1,AG);faixa(A,onda,t,wg);
 for(let k=0;k<3;k++){const y=MAR+22+k*(onda-MAR-30)/3.2;c.beginPath();for(let x=0;x<=1080;x+=20)c.lineTo(x,y+S(x/70+t*1.5+k*2)*6);c.strokeStyle='#bdf0ff';c.lineWidth=6;c.stroke()}
 c.beginPath();for(let x=-20;x<=1100;x+=20)c.lineTo(x,borda(x,onda,t));c.strokeStyle='#fff';c.lineWidth=20;c.lineCap='round';c.stroke();
 // conchas e palmeira
 for(const[x,y,q]of[[70,1290,'#ffb3c7'],[1010,1250,'#c9b3ff']]){A.grupo(x,y,.8,x>500?.4:-.3,()=>{c.beginPath();c.moveTo(-10,18);c.quadraticCurveTo(-46,-12,-26,-32);c.quadraticCurveTo(0,-50,26,-32);c.quadraticCurveTo(46,-12,10,18);c.closePath();c.fillStyle=q;c.fill();c.strokeStyle=L;c.lineWidth=7;c.stroke();for(const d of[-14,0,14])A.linha([[d*.3,8],[d,-28]],L,4)})}}
const graos=(A,pts)=>{for(const[x,y]of pts)A.elipse(x,y,8,5,AE,0)};
const janela=(A,x,y,w,h)=>{const c=A.c;c.beginPath();c.moveTo(x-w/2,y);c.lineTo(x-w/2,y-h+w/2);c.arc(x,y-h+w/2,w/2,PI,0);c.lineTo(x+w/2,y);c.closePath();c.fillStyle='#8a5a2c';c.fill();c.strokeStyle=L;c.lineWidth=7;c.stroke()};
const bandeira=(A,x,y,t,cor='#ff5d73',s=1)=>A.grupo(x,y,s,0,()=>{A.linha([[0,0],[0,-118]],L,11);const c=A.c,o=S(t*6)*9;c.beginPath();c.moveTo(4,-116);c.quadraticCurveTo(45,-128+o,92,-88+o);c.quadraticCurveTo(45,-72-o*.4,4,-56);c.closePath();c.fillStyle=cor;c.fill();c.strokeStyle=L;c.lineWidth=8;c.lineJoin='round';c.stroke()});
// torres: origem no centro da base
const T={
 redonda(A){A.circulo(0,-95,100,AR);A.elipse(-34,-128,26,18,AC,0,-.6);A.circulo(0,-245,76,AR);A.elipse(-26,-270,20,13,AC,0,-.6);A.circulo(0,-358,50,AR);A.elipse(-15,-374,13,9,AC,0,-.6);A.circulo(0,-245,22,'#8a5a2c',7);graos(A,[[40,-70],[-50,-60],[10,-40],[44,-215]])},
 quadrada(A){A.caixa(-95,-190,190,190,6,AR);A.caixa(-72,-340,144,152,6,AR);for(const x of[-72,-22,28])A.caixa(x,-378,44,44,4,AR,8);A.caixa(-80,-176,40,20,4,AC,0);A.caixa(-58,-326,34,18,4,AC,0);A.caixa(-24,-296,48,56,3,'#8a5a2c',7);graos(A,[[50,-120],[-50,-60],[40,-40],[-10,-140]])},
 pontuda(A){A.poli([[-112,0],[112,0],[84,-170],[-84,-170]],AR);A.poli([[-104,-168],[104,-168],[0,-405]],AR);A.poli([[-52,-190],[-24,-190],[-4,-330]],AC,0);janela(A,0,-62,46,70);graos(A,[[60,-120],[-62,-110],[54,-36],[-56,-30],[30,-200]])}};
// desmancha: k 0 inteira, 1 montinho
const torre=(A,n,x,y,s=1,k=0,rot=0)=>{if(k<.98)A.grupo(x,y,[s*(1+k*.45),s*(1-k*.93)],rot,()=>T[n](A))};
function monte(A,x,y,w,h){const c=A.c;c.beginPath();c.moveTo(x-w,y);c.bezierCurveTo(x-w*.7,y-h*.5,x-w*.5,y-h,x-w*.18,y-h*.86);c.bezierCurveTo(x,y-h*.7,x+w*.1,y-h*1.25,x+w*.36,y-h*.95);c.bezierCurveTo(x+w*.62,y-h*.8,x+w*.7,y-h*.3,x+w,y);c.quadraticCurveTo(x,y+h*.4,x-w,y);c.closePath();c.fillStyle=AR;c.fill();c.strokeStyle=L;c.lineWidth=9;c.lineJoin='round';c.stroke();graos(A,[[x-w*.4,y-h*.4],[x+w*.3,y-h*.5],[x+w*.05,y-h*.2],[x+w*.55,y-h*.2]])}
// castelo: três torres e a muralha; porta = arco aberto para a água passar
function castelo(A,x,y,s,t,o={}){const k=o.k||0;A.grupo(x,y,s,0,()=>{if(k>.25)monte(A,0,8,330*sv((k-.25)/.5)+1,90*sv((k-.25)/.5)+1);if(k<.98){torre(A,'pontuda',0,-70*(1-k),1.05,k,o.w||0);torre(A,'redonda',-235,0,.92,k,(o.w||0)*1.4);torre(A,'quadrada',235,0,.92,k,(o.w||0)*1.4);
  A.grupo(0,0,[1+k*.4,1-k*.93],0,()=>{A.caixa(-175,-150,350,154,6,AR);for(let i=0;i<5;i++)A.caixa(-172+i*74,-184,48,42,4,AR,8);graos(A,[[-130,-60],[130,-90],[-110,-110],[120,-30]]);
   if(o.porta){const c=A.c;c.beginPath();c.moveTo(-72,6);c.lineTo(-72,-50);c.arc(0,-50,72,PI,0);c.lineTo(72,6);c.closePath();c.fillStyle='#8a5a2c';c.fill();if(o.agua>0){c.save();c.clip();c.fillStyle=AG;c.fillRect(-80,-34*o.agua,160,80);A.linha([[-60,-34*o.agua+4],[60,-34*o.agua+4]],'#fff',7);c.restore()}c.beginPath();c.moveTo(-72,4);c.lineTo(-72,-50);c.arc(0,-50,72,PI,0);c.lineTo(72,4);c.strokeStyle=L;c.lineWidth=10;c.stroke()}else janela(A,0,0,76,104)});
  if(k<.1)bandeira(A,0,-485,t)}})}
// canal cavado na areia, do arco até a lagoa; cheio 0..1
function canal(A,t,cava,cheio){const c=A.c,P=()=>{c.beginPath();c.moveTo(545,1240);c.bezierCurveTo(545,1330,620,1330,620,1440)};
 const lago=(q,cor,lw)=>{if(q>.02)A.elipse(620,1475,138*q,58*q,cor,lw)};c.save();c.lineCap='round';c.beginPath();c.rect(0,1232,1080,40+cava*420);c.clip();P();c.strokeStyle=L;c.lineWidth=110;c.stroke();lago(cl(cava*2-1),MOL,18);P();c.strokeStyle='#cf9a52';c.lineWidth=92;c.stroke();lago(cl(cava*2-1),'#cf9a52',0);
 if(cheio>0){c.beginPath();c.rect(0,1232,1080,cheio*320);c.clip();P();c.strokeStyle=AG;c.lineWidth=76;c.stroke();lago(cl(cheio*2.2-1.1)*.9,AG,0);for(let i=0;i<4;i++){const q=(t*.55+i/4)%1,y=1240+q*200,x=545+75*sv(q);c.globalAlpha=S(q*PI);A.linha([[x-18,y],[x+18,y+4]],'#e6fbff',7)}c.globalAlpha=1;if(cheio>.9)A.linha([[555,1470],[585,1466+S(t*3)*4],[620,1472]],'#e6fbff',7)}c.restore()}
// estrelinha-do-mar que mora na torre e passeia de barquinho
function estrelinha(A,x,y,s,t,o={}){A.grupo(x,y,s,S(t*5)*.08,()=>{const c=A.c,R='#ff7a9c',P=k=>{c.beginPath();for(let i=0;i<5;i++){const a=-PI/2+i*2*PI/5,b=a+PI/5;c.lineTo(C(a)*78*k,S(a)*78*k);c.lineTo(C(b)*44*k,S(b)*44*k)}c.closePath();c.lineJoin='round'};P(1);c.strokeStyle=L;c.lineWidth=36;c.stroke();c.strokeStyle=R;c.lineWidth=18;c.stroke();c.fillStyle=R;c.fill();for(let i=0;i<5;i++){const a=-PI/2+i*2*PI/5;A.circulo(C(a)*66,S(a)*66,6,'#ffc2d0',0)}
 for(const d of[-1,1]){if(o.rindo||t%3.1<.13){c.beginPath();c.arc(d*19,-4,11,PI,2*PI);c.strokeStyle=L;c.lineWidth=7;c.lineCap='round';c.stroke()}else{A.circulo(d*19,-8,16,'#fff',5);A.circulo(d*19+(o.olharX||0)*4,-7,9,L,0)}A.elipse(d*38,12,9,6,'#ffb9c9',0)}c.beginPath();c.arc(0,8,14,.2,PI-.2);c.strokeStyle=L;c.lineWidth=7;c.stroke()})}
// Fubá com chapéu de areia; a laranja fica em cima do chapéu
function fubaChapeu(A,x,y,s,o){A.personagem('fuba',x,y,s,o);A.grupo(x,y-(o.pulo||0),s,o.giro||0,()=>{A.circulo(0,-742,34,'#ff9f2e',8);A.elipse(21,-780,23,11,'#58b84b',6,-.5);A.poli([[-112,-566],[112,-566],[84,-674],[-84,-674]],AR,9);for(const q of[-84,-26,32])A.caixa(q,-712,52,44,5,AR,8);A.caixa(-128,-582,256,30,14,AR,9);A.estrela(0,-624,27,'#3ec1f3');graos(A,[[-62,-608],[60,-640],[52,-600]])})}
// só o que está atrás do montinho (corta o corpo na linha da areia)
const atrasDoMonte=(A,y,fn)=>{A.c.save();A.c.beginPath();A.c.rect(0,0,1080,y);A.c.clip();fn();A.c.restore()};
function balde(A,x,y,s,rot,cor){A.grupo(x,y,s,rot,()=>{const c=A.c;c.beginPath();c.arc(0,-95,84,PI*1.02,PI*1.98);c.strokeStyle=L;c.lineWidth=20;c.stroke();c.strokeStyle='#fff';c.lineWidth=8;c.stroke();A.poli([[-92,-95],[92,-95],[66,85],[-66,85]],cor,10);A.caixa(-104,-116,208,32,14,cor,9);A.estrela(0,5,36,'#ffd23f')})}
function pa(A,x,y,s,rot){A.grupo(x,y,s,rot,()=>{A.caixa(-10,-120,20,130,9,'#ffd23f',8);A.caixa(-36,-140,72,26,12,'#ffd23f',8);const c=A.c;c.beginPath();c.moveTo(-40,8);c.lineTo(40,8);c.quadraticCurveTo(44,70,0,98);c.quadraticCurveTo(-44,70,-40,8);c.closePath();c.fillStyle='#ff5d73';c.fill();c.strokeStyle=L;c.lineWidth=8;c.stroke()})}
// a turma na frente, na areia seca
const POS={jaja:[180,1770],fuba:[540,1800],pipa:[890,1770]};
const trio=(A,t,fn,s=.72)=>['jaja','pipa','fuba'].forEach((n,i)=>{const o=fn(n,i);if(o)A.personagem(n,...POS[n],s,{t:t+i,...o})});
const CX=545,CY=1240;
// uma pessoa faz a sua torre: o balde sai voando para o lado e aparece a torre
function faz(A,t,e,n,tipo,cor,px,tx,extra){praia(A,t+px);const k=(t-1)/.65,up=sv(k),bate=t<1?abs(S(t*PI/.5))*.05:0,Y=1600,s=1.15,ok=A.quica(k);
 if(t>.95)A.grupo(tx,Y,[2-Math.min(1,.55+ok*.45),Math.min(1.15,.55+ok*.45)],0,()=>torre(A,tipo,0,0,s*1.05));
 if(up<1)A.grupo(tx,Y-up*620,[1+bate,1-bate],PI,()=>balde(A,up*20,85,1.75*1,up*.5*(px<tx?-1:1),cor));
 A.personagem(n,px,1640,1.02,{t,boca:e.boca,vira:px>tx,olharX:.8,olharY:t<1?.5:-.1,emocao:t>1&&t<1.5?'surpreso':'feliz',braco:t<1?[.5,.05]:[.5,-.65+S(t*6)*.15],pulo:t>1.3?abs(S((t-1.3)*5))*30:0});extra&&extra(tx,Y)}
const cenas=[
// 1. gancho: balde vira, sai a torre e a surpresa
{quem:'fuba',fala:'Vamos fazer um castelo de areia!',min:3.7,pausa:.8,sons:[['vup',0],['tum',.75],['pop',1.5],['plim',1.6]],desenha(A,t,e){praia(A,t);const q=cl(t/.75),up=sv((t-1.35)/.6),X=730,Y=1610,ok=A.quica((t-1.4)/.6);
 if(t>1.35)A.grupo(X,Y,[1.45-.3*ok,.5+.65*ok],0,()=>T.quadrada(A));const by=t<.75?mix(1050,Y-150,q*q):Y-150-up*640,rot=t<.75?PI*q:PI;if(up<1)balde(A,X,by,1.75,rot,'#3ec1f3');
 if(t>.75&&t<1.35)for(let i=0;i<8;i++){const u=(t-.75)/.6;A.circulo(X+(i-3.5)*60*(1+u),Y-S(u*PI)*(60+i%3*30),13*(1-u*.5),AR,5)}
 if(t>1.6)for(let i=0;i<5;i++)A.estrela(X+C(t+i*1.26)*225,Y-215+S(t+i*1.26)*245,24+5*S(t*6+i),'#ffd23f',t);
 A.personagem('fuba',300,1650,1.08,{t:t+.4,boca:e.boca,olharX:.8,olharY:t<1.4?.4:-.1,emocao:t>1.35&&t<1.9?'surpreso':'feliz',braco:[t>1.6?-.7:.3,t<1.35?.0:-.75+S(t*8)*.2]})}},
{quem:'fuba',fala:'A minha torre é bem redonda!',min:3.1,pausa:.6,sons:[['tum',.5],['vup',1],['plim',1.3]],desenha(A,t,e){faz(A,t,e,'fuba','redonda','#ff9f2e',290,740)}},
{quem:'pipa',fala:'A minha torre é bem quadrada!',min:3.1,pausa:.6,sons:[['tum',.5],['vup',1],['plim',1.3]],desenha(A,t,e){faz(A,t,e,'pipa','quadrada','#b07cf7',760,310)}},
// 4. a do Jajá vem com um morador
{quem:'jaja',fala:'E a minha torre é pontuda!',min:3.7,pausa:.9,sons:[['tum',.5],['vup',1],['plim',1.3],['pop',2.3]],desenha(A,t,e){faz(A,t,e,'jaja','pontuda','#6bd66b',290,750,(x,y)=>{const q=A.quica((t-2.2)/.5);if(q>0)estrelinha(A,x,y-405*1.2-q*52,.95*q,t,{rindo:t>2.9,olharX:-1})})}},
// 5. pergunta das formas
{quem:'narrador',fala:'Qual delas é a torre redonda?',pausa:2.75,sons:[['pop',.1],['pop',.35],['pop',.6]],desenha(A,t,e){praia(A,t);[['pontuda',190],['quadrada',540],['redonda',890]].forEach(([n,x],i)=>torre(A,n,x,1340,1.2*A.quica((t-i*.25)/.5)+.01,0,S(t*2.5+i*2)*.025));
 trio(A,t,(n,i)=>({olharX:S(t*1.6),olharY:-.9,braco:n==='fuba'?[.6,.6]:.6}),.66);if(!e.falando&&t>1)A.texto('REDONDA?',540,440,170*(1+S(t*5)*.03),'#ffd23f')}},
// 6. resposta e juntar as três
{quem:'fuba',fala:'É esta! Agora vamos juntar tudo!',min:4.7,pausa:1.3,sons:[['plim',.3],['vup',2.2],['tum',2.9],['boing',3],['plim',3.4]],desenha(A,t,e){praia(A,t);const q=sv((t-2.1)/.8),f=t>2.9,b=t<2?abs(S(t*5))*50:0;
 if(!f){torre(A,'pontuda',mix(190,CX,q),mix(1340,CY-80,q),mix(1.2,1.1,q));torre(A,'quadrada',mix(540,CX+247,q),mix(1340,CY,q)-S(q*PI)*90,mix(1.2,.97,q));if(t<2)for(let i=0;i<5;i++)A.estrela(890+C(t*2+i*1.26)*150,1120+S(t*2+i*1.26)*240,22,'#ffd23f',t);torre(A,'redonda',mix(890,CX-247,q),mix(1340,CY,q)-b-S(q*PI)*220,mix(1.2,.97,q))}
 else{const k=A.quica((t-2.9)/.6);A.grupo(CX,CY,[1.18-.18*k,.75+.25*k],0,()=>castelo(A,0,0,1.05,t))}
 trio(A,t,(n,i)=>({boca:n==='fuba'?e.boca:0,olharX:n==='jaja'?.5:n==='pipa'?-.5:0,olharY:-1,emocao:f&&n!=='fuba'?'rindo':'feliz',braco:f?-.75+S(t*8+i)*.2:n==='fuba'?[.5,t<2?-.75:.3]:.5,pulo:f?abs(S((t-2.9)*6+i))*28:0}),.66)}},
// 7. a onda mansa chega e desmancha
{quem:'narrador',fala:'Uma onda bem mansinha chegou perto...',min:4.7,pausa:1.6,sons:[['vup',1.2],['vup',2.4],['pop',2.9],['pop',3.2],['pop',3.5]],desenha(A,t,e){const vai=sv((t-.5)/2.3),volta=sv((t-3.4)/1.2),y=mix(mix(BEIRA,1285,vai),BEIRA,volta),k=sv((t-2.3)/1.5);praia(A,t,y,t>2.8?1300:1060);castelo(A,CX,CY,1.05,t,{k,w:t>1.9?S(t*11)*.02:0});
 // espuma por cima da base enquanto a água passa
 if(y>CY-30){const c=A.c,a=cl((y-CY+30)/60);c.save();c.globalAlpha=a*.75;c.beginPath();for(let x=-20;x<=1100;x+=20)c.lineTo(x,borda(x,CY-26,t+2));for(let x=1100;x>=-20;x-=20)c.lineTo(x,borda(x,y,t));c.closePath();c.fillStyle=AG;c.fill();c.restore();c.beginPath();for(let x=-20;x<=1100;x+=20)c.lineTo(x,borda(x,y,t));c.strokeStyle='#fff';c.lineWidth=20;c.lineCap='round';c.stroke()}
 if(k>.1&&k<1)A.grupo(CX+k*60,mix(CY-510,CY-75,k*k),1,k*1.2,()=>bandeira(A,0,0,t));if(k>=1)A.grupo(CX+60,CY-75,1,1.2,()=>bandeira(A,0,0,t));
 trio(A,t,(n,i)=>({olharX:n==='jaja'?.5:n==='pipa'?-.5:0,olharY:-1,emocao:t>1.5?'surpreso':'feliz',braco:t>2.5?-.5:.5}),.66)}},
// 8. um segundo de susto triste
{min:1.6,sons:[['tum',.2]],desenha(A,t){praia(A,t+5,BEIRA+S(t)*8,1300);resto(A,t);trio(A,t,(n,i)=>({olharX:n==='jaja'?.5:n==='pipa'?-.5:0,olharY:-.5,emocao:'triste',braco:1,giro:S(t*2+i)*.03}),.72)}},
// ... e o Fubá aparece atrás do montinho com um chapéu de areia
{quem:'pipa',fala:'Olha o Fubá de chapéu de areia!',min:4,pausa:1.5,sons:[['pop',.1],['boing',.3],['plim',.8]],desenha(A,t,e){praia(A,t+6.6,BEIRA+S(t+1.6)*8,1300);const r=t>.7;resto(A,t+1.6,()=>{const q=A.quica((t-.05)/.5);if(q>0)atrasDoMonte(A,CY+4,()=>fubaChapeu(A,CX,mix(CY+640,CY+190,q),.82,{t,emocao:t>1.6?'rindo':'feliz',braco:r?[-.75+S(t*9)*.2,-.75-S(t*9)*.2]:-.3,giro:r?S(t*9)*.06:0}))});
 trio(A,t+1.6,(n,i)=>n==='fuba'?null:({boca:n==='pipa'?e.boca:0,olharX:n==='jaja'?.5:n==='pipa'?-.5:0,olharY:-1,emocao:t<.7?'surpreso':n==='pipa'&&e.falando?'feliz':'rindo',braco:r?[-.2+S(t*10+i)*.25,-.2-S(t*10+i)*.25]:.2,pulo:r?abs(S((t-.7)*7+i*r))*24:0}),.72)}},
// 9. recomeçar
{quem:'jaja',fala:'Dá para fazer tudo de novo!',min:3,pausa:.6,sons:[['pop',.1],['boing',1.6]],desenha(A,t,e){praia(A,t+9,BEIRA,1300);atrasDoMonte(A,CY+4,()=>fubaChapeu(A,CX+290,CY+140,.6,{t:t+1,braco:-.5+S(t*7)*.15,emocao:t>1.5?'rindo':'feliz',olharX:-.5}));monte(A,CX+275,CY+8,250,84);
 A.personagem('jaja',360,1680,1.18,{t,boca:e.boca,olharX:.3,braco:[.6,-.55+S(t*7)*.12],pulo:t>1.5?abs(S((t-1.5)*6))*40:0,emocao:'feliz'});balde(A,840,1610,1.15,S(t*5)*.06,'#3ec1f3');pa(A,1000,1590,.95,.25+S(t*5+1)*.06)}},
// 10. pergunta
{quem:'fuba',fala:'Mas por onde a onda pode passar?',pausa:2.75,sons:[['pop',.1]],desenha(A,t,e){praia(A,t+12,BEIRA+30*S(t*1.3),1200);castelo(A,CX+130,CY,.95,t);fubaChapeu(A,300,1740,1,{t,boca:e.boca,olharX:e.falando?.2:S(t*1.6)*.8,olharY:e.falando?0:-.7,braco:[.6,-.3+S(t*3)*.12],giro:S(t*1.6)*.04});
 if(!e.falando&&t>1){A.texto('POR ONDE?',540,440,165*(1+S(t*5)*.03),'#ffd23f',880)}}},
// 11. solução: porta e caminho
{quem:'pipa',fala:'Por um caminho no meio do castelo!',min:4.1,pausa:1,sons:[['plim',.2],['pop',.9],['pop',1.4],['pop',1.9],['pop',2.4],['plim',3]],desenha(A,t,e){praia(A,t+16,BEIRA,1100);const q=cl((t-.8)/2);canal(A,t,q+.001,0);const k=A.quica((t-.2)/.5);A.grupo(CX,CY,[1,1],0,()=>castelo(A,0,0,1.05,t,{porta:k>.1}));
 if(t<2.9)for(let i=0;i<6;i++){const u=(t*1.6+i/6)%1,x0=545+75*sv(q),y0=1250+q*220;if(t>.8)A.circulo(x0+(i%2?1:-1)*(60+u*70),y0-S(u*PI)*70,11,AR,5)}
 if(t>.8&&t<2.9)pa(A,545+75*sv(q),1235+q*200,.8,S(t*13)*.35);cantos(A,t,(n,i)=>({boca:n==='pipa'?e.boca:0,olharX:n==='pipa'?-.8:.8,olharY:-.4+q*.5,emocao:t>3&&n!=='pipa'?'rindo':'feliz',braco:t>3?-.6:.4}))}},
// 12. chama a onda com a criança
{quem:'narrador',fala:'Diga comigo: pode passar, onda!',pausa:2.6,sons:[['pop',.1],['vup',2.6],['vup',3.6],['plim',4.6]],desenha(A,t,e){const y=mix(BEIRA,1175,sv((t-1.8)/1.6)),ch=cl((t-3.1)/1.7);praia(A,t+20,y,1200);canal(A,t,1,ch);castelo(A,CX,CY,1.05,t,{porta:1,agua:cl((t-2.9)/.4)});
 cantos(A,t,(n,i)=>({olharX:n==='pipa'?-.7:.7,olharY:t>2.5?-.5:-.8,boca:!e.falando&&t<4.6?.45+.45*S(t*9):0,braco:[-.55+S(t*6+i)*.25,-.55-S(t*6+i)*.25],emocao:'feliz'}));if(!e.falando&&t>1)A.texto('PODE PASSAR!',540,400,140*(1+S(t*6)*.03),'#a5e8ff',880)}},
// 13. fecho: o castelo ficou e a estrelinha passeia de barquinho
{quem:'fuba',fala:'A onda passou e o castelo ficou!',min:5.1,pausa:2.3,sons:[['plim',.2],['vup',.8],['boing',2.4],['plim',3.1]],desenha(A,t,e){const f=t>3;praia(A,t+26,1175-90*sv((t-1)/3),1200);if(f)A.confete(t,32);canal(A,t,1,1);castelo(A,CX,CY,1.05,t,{porta:1,agua:1});const q=sv((t-.3)/2.4),x=545+75*sv(q*1.05),y=mix(1262,1478,q),s=mix(.5,.95,q)*sv(t/.4);
 A.grupo(x,y,s,S(t*4)*.07,()=>{estrelinha(A,0,-62,.8,t,{rindo:f,olharX:-.6});A.poli([[-105,-26],[105,-26],[72,26],[-72,26]],'#ff5d73',10);A.linha([[-84,-2],[84,-2]],'#fff',10)});
 cantos(A,t,(n,i)=>({boca:n==='fuba'?e.boca:0,olharX:n==='pipa'?-.7:.7,olharY:-.1,emocao:n==='fuba'&&!f?'feliz':'rindo',braco:f?-.75+S(t*8+i)*.2:.2,pulo:f?abs(S(t*6+i))*30:0}));if(f)A.texto('FIM!',540,420,210*A.quica((t-3)/.6),'#ffd23f')}}];
// o que sobrou do castelo
function resto(A,t,atras){atras&&atras();monte(A,CX,CY+8,331,91);A.grupo(CX+60,CY-75,1,1.2,()=>bandeira(A,0,0,t))}
// turma nos cantos, deixando o caminho da água livre
function cantos(A,t,fn){[['jaja',150,1560,.62],['pipa',905,1700,.66],['fuba',360,1850,.62]].forEach(([n,x,y,s],i)=>(n==='fuba'?fubaChapeu.bind(null,A):A.personagem.bind(A,n))(x,y,s,{t:t+i,vira:false,...fn(n,i)}))}
module.exports={titulo:'Castelo de areia 🏖️',
descricao:'Uma torre redonda, uma quadrada e uma pontuda viram um castelo só. A onda mansa desmancha tudo, a turma ri e faz outro, agora com um caminho para a água passar. Na praia, brinque na areia sempre com um adulto por perto.\n#desenhoinfantil #praia #turmadofubá',
capa:{texto:'CASTELO!',t:22.6},musica:{bpm:120,tom:65,melodia:[0,4,null,7,9,null,7,null,5,null,9,7,5,4,null,null,2,5,null,9,11,null,9,null,7,null,4,2,0,null,null,null],baixo:[0,0,5,0,2,7,0,7]},cenas};
