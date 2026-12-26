// Guarda-brinquedos: cada coisa no seu cesto... e o Jajá vai junto com as pelúcias. Cestos sempre abertos.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const CX=[200,540,880],CY=1690,CS=1.0; // blocos, pelúcias, bolas
function sala(A,t,limpo){A.fundo('quarto',t);
 A.caixa(110,560,330,250,18,'#fff3dd');A.caixa(135,585,280,200,10,'#aee6b0',6);A.circulo(345,640,26,'#ffd23f',0);A.c.save();A.c.beginPath();A.c.rect(138,588,274,194);A.c.clip();A.elipse(210,800,130,90,'#6fc46f',0);A.elipse(360,810,120,70,'#5ab05f',0);A.c.restore();
 A.linha([[0,1400],[1080,1400]],'#a56d45',12);if(limpo)for(let i=0;i<6;i++){const q=.5+.5*S(t*3+i*1.7);A.estrela([90,1000,560,480,1010,70][i],[900,760,200,700,1100,1180][i],16+q*20,'#ffd23f',t+i)}}
function bloco(A,x,y,s,cor=0,rot=0){const[f,u,d]=[['#ff6b6b','#ff9c94','#d94c52'],['#4fb4f2','#8fd2fb','#2f8fcc'],['#ffc93c','#ffe183','#dfa31f'],['#6bd06b','#a0e79a','#46a94c']][cor%4];
 A.grupo(x,y,s,rot,()=>{A.poli([[-60,-105],[-28,-140],[88,-140],[56,-105]],u,8);A.poli([[56,-105],[88,-140],[88,-28],[56,6]],d,8);A.caixa(-60,-105,116,111,10,f,8);
  if(cor%4===0)A.estrela(-2,-48,34,'#fff');else if(cor%4===1)A.circulo(-2,-50,27,'#fff',6);else if(cor%4===2)A.poli([[-2,-82],[32,-24],[-36,-24]],'#fff',6);else A.caixa(-28,-77,52,52,6,'#fff',6)})}
// pelúcia sentada: olhos de botão e costura na barriga. x,y = base
function pelucia(A,x,y,s,tipo='urso',rot=0){const[p,b]={urso:['#d99a5b','#ffe2b8'],coelho:['#d9c8f5','#fff'],gato:['#ffb36b','#fff0d6'],elefante:['#9ec5e8','#dff0ff'],panda:['#ffffff','#f1ecf7']}[tipo],m=tipo==='panda'?'#6a6080':p;
 A.grupo(x,y,s,rot,()=>{const c=A.c;
  if(tipo==='coelho')for(const d of[-1,1]){A.elipse(d*36,-268,23,62,p,8,d*.16);A.elipse(d*36,-262,10,42,'#ffb8d0',0,d*.16)}
  if(tipo==='urso'||tipo==='panda')for(const d of[-1,1]){A.circulo(d*62,-222,30,m,8);A.circulo(d*62,-222,14,b,0)}
  if(tipo==='gato')for(const d of[-1,1])A.poli([[d*82,-262],[d*20,-232],[d*78,-180]],p,8);
  if(tipo==='elefante')for(const d of[-1,1]){A.elipse(d*92,-172,46,56,p,8);A.elipse(d*92,-172,26,36,'#ffc6d6',0)}
  for(const d of[-1,1])A.elipse(d*66,-82,24,44,m,8,-d*.6);
  A.elipse(0,-68,70,66,p,8);A.elipse(0,-60,42,42,b,0);A.linha([[0,-92],[0,-34]],'#b98a6a',5);for(const k of[-80,-62,-44])A.linha([[-9,k],[9,k]],'#b98a6a',5);
  for(const d of[-1,1]){A.elipse(d*56,-20,34,27,m,8);A.elipse(d*58,-18,18,14,b,0)}
  A.elipse(0,-172,84,72,p,8);if(tipo!=='elefante')A.elipse(0,-148,38,29,b,0);
  for(const d of[-1,1]){A.circulo(d*36,-184,15,L,0);A.circulo(d*36-5,-190,6,'#fff',0);A.elipse(d*58,-150,13,9,'#ff9db0',0)}
  if(tipo==='elefante'){for(const[w,q]of[[42,L],[27,p]]){c.beginPath();c.moveTo(0,-160);c.quadraticCurveTo(-6,-112,26,-104);c.strokeStyle=q;c.lineWidth=w;c.lineCap='round';c.stroke()}}
  else{A.elipse(0,-160,11,8,L,0);c.beginPath();c.arc(-9,-148,9,.1,PI-.3);c.moveTo(18,-147);c.arc(9,-148,9,.3,PI-.1);c.strokeStyle=L;c.lineWidth=5;c.stroke()}})}
function bola(A,x,y,r,tipo=0,rot=0){A.grupo(x,y,r/60,rot,()=>{const c=A.c,q=[['#ff5d73','#fff'],['#3ec1f3','#ffd23f'],['#b07cf7','#a8f07a']][tipo%3];A.circulo(0,0,60,q[1],0);for(let i=0;i<3;i++){const a=i*2*PI/3;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(C(a+.35)*38,S(a+.35)*38,C(a)*60,S(a)*60);c.arc(0,0,60,a,a+PI/3);c.quadraticCurveTo(C(a+PI/3+.35)*38,S(a+PI/3+.35)*38,0,0);c.closePath();c.fillStyle=q[0];c.fill();c.strokeStyle=L;c.lineWidth=5;c.stroke()}A.circulo(0,0,60,null,8);A.circulo(0,0,11,'#fff',5);A.elipse(-26,-34,12,7,'rgba(255,255,255,.75)',0,-.7)})}
// cesto aberto de vime. x,y = chão; fn desenha o que está dentro (origem na boca do cesto)
function cesto(A,x,y,s,k,fn,mexe=0){const c=A.c,[p,q]=[['#6cc0f5','#4a9fd8'],['#ff9ec2','#e8779f'],['#ffd257','#e6b02f']][k];
 c.save();c.globalAlpha*=.18;A.elipse(x,y+4,165*s,24*s,'#000',0);c.restore();
 A.grupo(x,y,[s*(1+mexe),s*(1-mexe)],0,()=>{A.elipse(0,-230,152,32,'#6a4a52',9);
  if(fn){c.save();c.beginPath();c.rect(-700,-1500,1400,1270);c.moveTo(-150,-231);c.lineTo(150,-231);c.lineTo(120,-10);c.lineTo(-120,-10);c.closePath();c.clip();A.grupo(0,-230,1,0,fn);c.restore()}
  const corpo=()=>{c.beginPath();c.moveTo(-152,-230);c.bezierCurveTo(-140,-188,140,-188,152,-230);c.lineTo(126,-14);c.quadraticCurveTo(0,20,-126,-14);c.closePath()};corpo();c.fillStyle=p;c.fill();c.save();c.clip();
  for(let i=0;i<6;i++)for(let j=0;j<9;j++)A.caixa(-170+j*42+(i%2)*21,-198+i*38,30,14,7,q,0);c.restore();corpo();c.strokeStyle=L;c.lineWidth=9;c.lineJoin='round';c.stroke();
  for(const[w,z]of[[32,L],[17,p]]){c.beginPath();c.moveTo(-152,-230);c.bezierCurveTo(-140,-188,140,-188,152,-230);c.strokeStyle=z;c.lineWidth=w;c.lineCap='round';c.stroke()}
  A.circulo(0,-98,66,'#fff',8);if(k===0)bloco(A,-8,-60,.58,1);else if(k===1)pelucia(A,0,-52,.43,'urso');else bola(A,0,-98,40,0,.3)})}
const dBlocos=(A,n=4)=>()=>[[-72,44,.95,0,-.15],[70,40,.95,1,.12],[0,6,.95,2,.05],[4,60,.9,3,0]].slice(0,n).forEach(([x,y,s,k,r])=>bloco(A,x,y,s,k,r));
const dBolas=(A,n=3)=>()=>[[-72,-10,60,0],[74,-6,58,1],[0,-34,62,2]].slice(0,n).forEach(([x,y,r,k])=>bola(A,x,y,r,k,k+.4));
const dPel=(A,l)=>()=>l.forEach(([x,y,s,k,r])=>pelucia(A,x,y,s,k,r));
const PELS=[[-84,70,.78,'coelho',-.22],[86,70,.78,'gato',.2],[0,92,.85,'urso',0]];
// Jajá sentado no tapete, com as solas dos pés para a frente
function sentado(A,x,y,s,o){A.personagem('jaja',x,y+34*s,s,o);for(const d of[-1,1]){A.elipse(x+d*82*s,y-22*s,50*s,58*s,'#53b956',8);A.elipse(x+d*82*s,y-18*s,28*s,34*s,'#a9e88f',0)}}
const cai=(t,t0,h=1500)=>{const u=t-t0;return u<0?h*(1):u<.35?h*(1-(u/.35)**2):u<.65?60*4*((u-.35)/.3)*(1-(u-.35)/.3):0};
const arcoP=(A,p,x0,y0,x1,y1,h)=>[A.lerp(x0,x1,p),A.lerp(y0,y1,p)-S(p*PI)*h];
const trio=(A,t,o=[{},{},{}],y=1420,s=.8)=>['jaja','fuba','pipa'].forEach((n,i)=>A.personagem(n,CX[i],y,s,{t:t+i,olharY:.5,...o[i]}));
const poeira=(A,x,y,t,d=1)=>{for(let i=0;i<4;i++){const q=(t*2+i/4)%1;A.c.save();A.c.globalAlpha=.8*(1-q);A.circulo(x-d*q*150,y-q*50,16+q*30,'#fff8ea',0);A.c.restore()}};
const BOCA=CY-230*CS;
const cenas=[
// 1. chuva de brinquedos e o Fubá no meio da bagunça
{quem:'fuba',fala:'Quanto brinquedo espalhado no chão!',min:3.8,sons:[['boing',.1],['tum',.35],['tum',.7],['tum',1.1],['pop',1.5]],desenha(A,t,e){sala(A,t);const g=k=>cai(t,k);
 pelucia(A,95,1600,1,'panda',-.1);bola(A,215,1390-g(.3),60,1,t<1?t*5:5);pelucia(A,930,1500-g(.15),1.05,'elefante',.1);bloco(A,330,1470-g(.5),1,3,-.1);
 const p=A.quica(cl(t/.55));A.personagem('fuba',540,A.lerp(1990,1610,p),1.12,{t,boca:e.boca,braco:-.85+S(t*7)*.2,olharX:S(t*2.4),emocao:t<.6?'surpreso':'feliz'});
 const m=t<.5?S(t*50)*5:0;pelucia(A,255+m,1690,1.15,'coelho',-.14);pelucia(A,830-m,1700,1.15,'gato',.14);bloco(A,440,1705,1.15,0,-.12);bloco(A,655,1700,1.15,1,.1);bola(A,545,1700,74,0,5.6);bloco(A,110,1790-g(.7),1.1,2,.15);pelucia(A,970,1820-g(.45),1,'urso',.12);bola(A,300,1790-g(1),62,2,t<1.6?t*4:6.4);
 A.texto('QUE BAGUNÇA!',540,440,170*A.quica((t-.4)/.5),'#ffd23f')}},
// 2. três cestos
{quem:'pipa',fala:'Vamos guardar nos três cestos!',min:3.4,sons:[['tum',.55],['tum',1.05],['tum',1.55],['plim',2.2]],desenha(A,t,e){sala(A,t);trio(A,t,[{emocao:t>1.7?'rindo':'feliz'},{emocao:t>1.7?'rindo':'feliz'},{boca:e.boca,braco:[-.9+S(t*8)*.2,.6],olharY:0}]);
 [0,1,2].forEach(k=>{const u=t-(.5+k*.5);if(u>0)cesto(A,CX[k],CY,CS*A.quica(u/.6),k)})}},
// 3. pergunta: bloco
{quem:'fuba',fala:'Em qual cesto vai o bloco?',pausa:2.8,sons:[['pop',.2]],desenha(A,t,e){sala(A,t);A.personagem('jaja',165,1400,.7,{t,olharX:.8,braco:.6});A.personagem('pipa',900,1400,.7,{t:t+1,olharX:-.8,braco:.6});A.personagem('fuba',540,1420,.98,{t,boca:e.boca,braco:.12,olharX:S(t*1.8),olharY:.5});
 bloco(A,532,1290+S(t*3)*8,1.25*A.quica(t/.4),0,S(t*2.2)*.08);[0,1,2].forEach(k=>cesto(A,CX[k],CY,CS,k,null,.03*S(t*4+k*2)));if(!e.falando&&t>1)A.texto('QUAL CESTO?',540,440,150,'#fff')}},
// 4. blocos
{quem:'narrador',fala:'No cesto dos blocos!',min:3.2,sons:[['vup',.1],['tum',.7],['tum',1.15],['tum',1.6],['tum',2.05],['plim',2.3]],desenha(A,t){sala(A,t);const n=t<.7?0:t<1.15?1:t<1.6?2:t<2.05?3:4,u=n?t-[.7,1.15,1.6,2.05][n-1]:9;
 trio(A,t,[{olharY:.8,emocao:n>3?'rindo':'feliz',braco:n>3?-1:.5},{olharX:-.8,braco:n<4?[-.7+S(t*14)*.4,-.7-S(t*14)*.4]:-1,emocao:n>3?'rindo':'feliz'},{olharX:-.8,emocao:n>3?'rindo':'feliz',braco:n>3?-1:.5}]);
 cesto(A,CX[1],CY,CS,1);cesto(A,CX[2],CY,CS,2);cesto(A,CX[0],CY,CS,0,dBlocos(A,n),u<.4?.1*Math.exp(-u*8)*C(u*24):0);
 [.15,.6,1.05,1.5].forEach((a,i)=>{const p=(t-a)/.55;if(p<1){const[x,y]=arcoP(A,cl(p),440+i*150,1870,CX[0],BOCA+30,270);bloco(A,x,y,1.05,i,-cl(p)*2*PI)}});if(t>.7)A.texto('BLOCOS!',540,440,190*A.quica((t-.7)/.5),'#8fd2fb')}},
// 5. pergunta: ursinho
{quem:'pipa',fala:'Em qual cesto vai o ursinho?',pausa:2.8,sons:[['pop',.2]],desenha(A,t,e){sala(A,t);A.personagem('jaja',165,1400,.7,{t,olharX:.8,braco:.6});A.personagem('fuba',905,1400,.7,{t:t+1,olharX:-.8,braco:.6});A.personagem('pipa',530,1420,.98,{t,boca:e.boca,braco:.12,olharX:S(t*1.8),olharY:.5});
 pelucia(A,530,1385+S(t*3)*6,.84*A.quica(t/.4),'urso',S(t*2.2)*.12);[0,1,2].forEach(k=>cesto(A,CX[k],CY,CS,k,k?null:dBlocos(A),.03*S(t*4+k*2)));if(!e.falando&&t>1)A.texto('QUAL CESTO?',540,440,150,'#fff')}},
// 6. pelúcias
{quem:'narrador',fala:'No cesto das pelúcias!',min:2.9,sons:[['vup',.1],['boing',.95],['plim',1.2]],desenha(A,t){sala(A,t);const ok=t>.95,u=t-.95;trio(A,t,[{olharX:.8,emocao:ok?'rindo':'feliz',braco:ok?-1:.5},{olharY:.9,braco:ok?-1.05:.4,emocao:ok?'rindo':'feliz'},{olharX:-.8,braco:ok?-1:[-.9,.5],emocao:ok?'rindo':'feliz'}]);
 cesto(A,CX[0],CY,CS,0,dBlocos(A));cesto(A,CX[2],CY,CS,2);cesto(A,CX[1],CY,CS,1,ok?dPel(A,[[0,A.lerp(40,84,A.quica(u/.5)),.9,'urso',0]]):null,ok?.13*Math.exp(-u*6)*C(u*22):0);
 if(!ok){const[x,y]=arcoP(A,cl(t/.95),850,1880,CX[1],BOCA+60,250);pelucia(A,x,y,.92,'urso',-t/.95*2*PI)}if(ok)A.texto('PELÚCIAS!',540,440,180*A.quica(u/.5),'#ffb3d0')}},
// 7. pergunta: bola
{quem:'jaja',fala:'Em qual cesto vai a bola?',pausa:2.7,sons:[['pop',.2],['boing',2.3],['boing',3.2],['boing',4.1]],desenha(A,t,e){sala(A,t);A.personagem('fuba',165,1400,.7,{t,olharX:.8,braco:.6});A.personagem('pipa',900,1400,.7,{t:t+1,olharX:-.8,braco:.6});A.personagem('jaja',540,1420,.98,{t,boca:e.boca,braco:.12,olharX:S(t*1.8),olharY:.5});
 bola(A,540,1235-abs(S(t*3.5))*30,82*A.quica(t/.4),0,t*1.2);[0,1,2].forEach(k=>cesto(A,CX[k],CY,CS,k,k===0?dBlocos(A):k===1?dPel(A,[[0,84,.9,'urso',0]]):null,.03*S(t*4+k*2)));if(!e.falando&&t>1)A.texto('QUAL CESTO?',540,440,150,'#fff')}},
// 8. bolas: quicam na cabeça do Fubá e caem no cesto
{quem:'narrador',fala:'No cesto das bolas!',min:3.7,sons:[['vup',.1],['boing',.6],['tum',1.2],['boing',1.3],['tum',1.9],['boing',2],['tum',2.6],['plim',2.75]],desenha(A,t){sala(A,t);const n=t<1.2?0:t<1.9?1:t<2.6?2:3,u=n?t-[1.2,1.9,2.6][n-1]:9,hit=[.6,1.3,2].some(a=>t>a&&t<a+.2),ok=n>2;
 [['pipa',385],['jaja',140],['fuba',645]].forEach(([n,x],i)=>A.personagem(n,x,1420,.7,{t:t+i,emocao:ok?'rindo':i===2&&hit?'surpreso':'feliz',olharX:i===2?0:.8,olharY:i===2?-.8:-.3,braco:ok?-1:i===1?-1-abs(S(t*4.5))*.3:.5}));
 cesto(A,CX[0],CY,CS,0,dBlocos(A));cesto(A,CX[1],CY,CS,1,dPel(A,[[0,84,.9,'urso',0]]));cesto(A,CX[2],CY,CS,2,dBolas(A,n),u<.4?.1*Math.exp(-u*8)*C(u*24):0);
 [0,.7,1.4].forEach((a,i)=>{const w=t-a;let x,y;if(w>0&&w<.6){[x,y]=arcoP(A,w/.6,150,900,645,865,130)}else if(w>=.6&&w<1.2)[x,y]=arcoP(A,(w-.6)/.6,645,865,CX[2],BOCA,260);if(x)bola(A,x,y,68,i,w*6)});if(t>1.2)A.texto('BOLAS!',540,440,200*A.quica((t-1.2)/.5),'#ffe183')}},
// 9. o Jajá senta parado entre as pelúcias
{quem:'jaja',fala:'Vou descansar aqui um pouquinho.',min:3.9,sons:[['boing',.35],['pop',2.9]],desenha(A,t,e){sala(A,t);const d=cl(t/.35),pz=t>2.9;pelucia(A,190,1560,1.25,'elefante',-.05);pelucia(A,900,1560,1.25,'coelho',.05);
 sentado(A,540,1640-(1-d*d)*260,1.15,{t:pz?0:t,boca:e.boca,braco:[.85,.85],pisca:t>3.35&&t<3.5,olharX:pz?0:S(t*2)*.6,giro:pz?0:S(t*2)*.03});pelucia(A,265,1740,1.2,'panda',.08);pelucia(A,815,1740,1.2,'gato',-.08)}},
// 10. tudo muito rápido: levam a pilha inteira de pelúcias, com o Jajá no meio
{quem:'narrador',fala:'Rápido, turma! Falta bem pouco!',min:6.1,sons:[['vup',.1],['tum',1.05],['tum',1.2],['vup',1.3],['pop',2.35],['vup',2.8],['boing',4.1],['tum',4.8],['pop',5.2]],desenha(A,t){sala(A,t);
 // primeira viagem: elefante e gato; na segunda, a pilha inteira
 const q=(a,b)=>A.suave((t-a)/(b-a)),fx=t<1.1?A.lerp(160,360,q(.1,.9)):t<2.3?A.lerp(360,160,q(1.15,1.9)):t<4.1?A.lerp(160,360,q(2.8,4)):A.lerp(360,140,q(4.02,4.4)),px=fx+272;
 const vai=t>.1&&t<.9||t>2.8&&t<4,volta=t>1.15&&t<1.9||t>4.02&&t<4.4,K=1.42,bx=800,by=1740,boc=by-230*K,sol=(t-4.1)/.7,dentro=sol>=1,pega=t>2.35,sb=q(2.35,2.65);
 const m=[1.05,1.2,4.8].map(a=>t>a?.08*Math.exp(-(t-a)*7)*C((t-a)*24):0).reduce((a,b)=>a+b,0);
 const jj={t:dentro?t:0,emocao:pega&&t<4.95?'surpreso':'feliz',braco:dentro?.8:.2,olharX:dentro?0:.5,pisca:t>5.2&&t<5.35||t>5.6&&t<5.75};
 const JS=.62,vv=sol>.6; // vv: já passando pela boca do cesto
 let x=A.lerp(265,t<4?(fx+px)/2:496,sb),y=A.lerp(1740,1015,sb)+(vai&&pega?S(t*20)*6:0),z=A.lerp(.72,.66,sb);if(sol>0){const p=cl(sol);[x,y]=arcoP(A,p,496,1015,bx,boc+150*K,300);z=A.lerp(.66,JS*K,p)}
 const pilha=()=>{A.personagem('jaja',x,y,z,jj);const ab=158-58*A.suave(sol*1.6);pelucia(A,x-ab,y,.85,'coelho',-.13);pelucia(A,x+ab,y,.85,'panda',.13)};
 if(vai){poeira(A,fx-60,1440,t);poeira(A,px-60,1440,t+.2)}if(volta){poeira(A,fx+60,1440,t,-1);poeira(A,px+60,1440,t+.2,-1)}
 if(pega&&sb<1)pilha();
 [['fuba',fx],['pipa',px]].forEach(([n,X],i)=>A.personagem(n,X,1440,.66,{t:t+i*.3,andar:vai||volta,braco:t<1||t>2.3&&sol<.3?-1.1:.4,olharX:volta?(dentro||t>4?.9:-.9):.9,emocao:t>4.8?'rindo':'feliz'}));
 const lst=[[0,84,.8,'urso',0]];if(t>1.05)lst.push([-92,62,.72,'elefante',-.2]);if(t>1.2)lst.push([96,62,.72,'gato',.2]);
 cesto(A,bx,by,K,1,()=>{dPel(A,lst)();if(vv)A.grupo(-bx/K,-boc/K,1/K,0,pilha)},m);
 [['elefante',fx,.75,1.05,-92],['gato',px,.9,1.2,96]].forEach(([n,X,a,b,d])=>{if(t<a)pelucia(A,X,1000,.82,n,S(t*18)*.06);else if(t<b){const[u,v]=arcoP(A,(t-a)/(b-a),X,1000,bx+d*K,boc+62*K,330);pelucia(A,u,v,.9,n,0)}});
 if(!pega){pelucia(A,85,1760,.85,'coelho',-.05);sentado(A,265,1740,.72,{t:0,braco:.85,pisca:t>1.5&&t<1.65});pelucia(A,450,1760,.85,'panda',.05)}
 if(pega&&sb>=1&&!vv)pilha()}},
// 11. cadê o Jajá? a criança vê, a turma não
{quem:'fuba',fala:'Tudo guardado! Cadê o Jajá?',pausa:3,sons:[['pop',2.7],['pop',4]],desenha(A,t,e){final(A,t,{busca:true,boca:e.boca});if(t>1.6)A.texto('CADÊ O JAJÁ?',540,440,160*A.quica((t-1.6)/.5),'#a8f07a')}},
// 12. achou!
{quem:'jaja',fala:'Estou aqui! Virei uma pelúcia!',min:4,sons:[['boing',.1],['plim',.3],['boing',2.9]],desenha(A,t,e){final(A,t,{boca:e.boca,achou:true,ri:!e.falando&&t>1});A.texto('ACHOU!',540,440,200*A.quica(t/.5),'#a8f07a')}},
// 13. quarto arrumado
{quem:'pipa',fala:'Quarto arrumado! Você ajudou muito!',min:4.7,sons:[['plim',.1],['boing',3.1],['plim',3.2]],desenha(A,t,e){sala(A,t,true);const f=t>3.1;if(f)A.confete(t,40);const y=CY-10;
 cesto(A,150,1450,.62,0,dBlocos(A));cesto(A,930,1450,.62,2,dBolas(A));
 cesto(A,540,1500,1.1,1,()=>{dPel(A,[[-104,50,.62,'elefante',-.25],[104,50,.62,'panda',.25]])();A.personagem('fuba',0,190-(f?abs(S(t*7))*30:0),.7,{t,emocao:f||t<1?'rindo':'feliz',braco:f?-1:-.3})});
 A.personagem('jaja',230,1735,.92,{t:t+1,emocao:'rindo',braco:[.35,.35],olharX:.5});pelucia(A,230,1700,.82,'urso',S(t*3)*.06);A.personagem('pipa',835,1735,.92,{t,boca:e.boca,emocao:f?'rindo':'feliz',braco:f?-1:[-.6+S(t*5)*.3,.6],pulo:f?abs(S(t*7))*30:0});
 if(f)A.texto('FIM!',540,440,210*A.quica((t-3.1)/.6),'#ffd23f')}}];
// quarto arrumado com o Jajá dentro do cesto aberto das pelúcias
function final(A,t,o){sala(A,t,!o.busca);const v=o.achou,k=1.5,by=1760;
 cesto(A,120,1450,.6,0,dBlocos(A));cesto(A,960,1450,.6,2,dBolas(A));
 const q=S(t*2.2);A.personagem('fuba',235,1500,.74,{t,boca:o.busca?o.boca:0,emocao:v?'rindo':'feliz',olharX:v?.8:-.9,olharY:v?.2:q*.8,braco:v?-.9:[-.95,.5],pulo:v?abs(S(t*7))*30:0,giro:v?0:-.05+q*.04});A.personagem('pipa',855,1500,.74,{t:t+1,emocao:v?'rindo':'feliz',olharX:v?-.8:.9,olharY:v?.2:-q*.8,braco:v?-.9:[.5,-.95],pulo:v?abs(S(t*7+1))*30:0,giro:v?0:.05-q*.04});
 cesto(A,540,by,k,1,()=>{dPel(A,[[0,40,.6,'urso',0],[-104,40,.62,'elefante',-.25],[104,40,.62,'gato',.25]])();
  A.personagem('jaja',0,v?120-abs(S(t*6))*18:140,.72,{t:v?t:0,boca:v?o.boca:0,emocao:v&&o.ri?'rindo':'feliz',braco:v?-1.05+S(t*9)*.2:.8,olharX:v?0:S(t*1.6)*.9,pisca:!v&&(t%1.3<.13)});pelucia(A,-112,150,.6,'coelho',-.15);pelucia(A,112,150,.6,'panda',.15)},v?.03*S(t*12):0)}
module.exports={titulo:'Guarda-brinquedos: cadê o Jajá? 🧸',
descricao:'O quarto está uma bagunça! Ajude a turma a escolher o cesto certo para os blocos, as pelúcias e as bolas. Mas, na pressa, alguém foi guardado junto com os ursinhos. Será que você descobre quem? #desenhoinfantil #guardarbrinquedos #turmadofubá',
capa:{texto:'',t:45.8},musica:{bpm:122,tom:62,melodia:[0,4,7,null,9,7,4,null,5,null,9,7,5,null,2,null,4,7,12,null,11,9,7,null,5,4,2,7,0,null,null,null],baixo:[0,0,5,7,0,9,7,0]},cenas};
