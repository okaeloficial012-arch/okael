// Fubá e a torre de laranjas. São sempre 5 laranjas: a que o Fubá já usa na cabeça + 4.
const R=50,PASSO=93,FX=540,FY=1620,FS=1.05,JX=175,PX=905,LY=1660,LS=.64;
const laranja=(A,x,y,r=R,rot=0)=>A.grupo(x,y,r/50,rot,()=>{A.circulo(0,0,50,'#ff9f2e',8);A.elipse(-18,-18,13,8,'#ffc879',0,-.7);A.linha([[0,-46],[2,-56]],'#6b4a2f',8);A.elipse(22,-58,22,10,'#58b84b',6,-.4)});
// centro das laranjas da torre (0 = a da cabeça); g = inclinação do Fubá, v = curva da torre
const torre=(t,g,v,n=5)=>{const h=600*FS*(1+Math.sin(t*3)*.012),p=[[FX+Math.sin(g)*h,FY-Math.cos(g)*h]];for(let i=1;i<n;i++){const a=g+v*i,q=p[i-1];p.push([q[0]+Math.sin(a)*PASSO,q[1]-Math.cos(a)*PASSO])}return p};
const fuba=(A,t,g,v,n,o)=>{A.personagem('fuba',FX,FY,FS,{t,giro:g,braco:[-.15+Math.sin(t*6)*Math.abs(v)*5,-.15-Math.sin(t*6)*Math.abs(v)*5],...o});torre(t,g,v,n).forEach(([x,y],i)=>laranja(A,x,y,R,g+v*i))};
const jaja=(A,t,o)=>A.personagem('jaja',JX,LY,LS,{t,...o}),pipa=(A,t,o)=>A.personagem('pipa',PX,LY,LS,{t,...o});
const JC=[JX,LY-640*LS],PC=[PX,LY-655*LS];
const borboleta=(A,x,y,t,s=1)=>A.grupo(x,y,s,Math.sin(t*3)*.12,()=>{const w=.45+.55*Math.abs(Math.sin(t*9));for(const l of[-1,1])A.grupo(0,0,[l*w,1],0,()=>{A.elipse(40,-24,38,30,'#b07cf7',7,-.4);A.elipse(32,22,26,22,'#ff8fc0',7,.4);A.circulo(42,-26,11,'#ffe27a',0)});A.elipse(0,0,10,34,'#3b2a3f',0);A.linha([[-3,-32],[-16,-54]],'#3b2a3f',6);A.linha([[3,-32],[16,-54]],'#3b2a3f',6)});
const numero=(A,n,t)=>A.texto(n,540,370,270*A.quica(t/.6),'#ffd23f');
// voo em arco de a até b
const voo=(A,a,b,p,alto)=>[A.lerp(a[0],b[0],p),A.lerp(a[1],b[1],p)-Math.sin(p*Math.PI)*alto];
const T0=.35,T1=1;// saída e chegada da laranja jogada
const joga=(lado,n,v)=>(A,t,e)=>{A.fundo('campo',t);const p=A.clamp((t-T0)/(T1-T0)),bate=t>T1?Math.exp(-(t-T1)*4)*Math.sin((t-T1)*16)*.05:0,vv=v*Math.sin(t*3)+bate,j=lado==='jaja';
  const b=t<T0?.3:-1.1;jaja(A,t,{boca:j?e.boca:0,braco:j?[.7,b]:.7,olharX:.8,olharY:-.7});pipa(A,t,{boca:j?0:e.boca,braco:j?.7:[b,.7],olharX:-.8,olharY:-.7});
  const corpo=()=>fuba(A,t,0,vv,p<1?n-1:n,{olharX:p<1?(j?-.8:.8):0,olharY:-.7,emocao:p<1?'feliz':'surpreso'});
  if(p<1){const m=j?[JX+155,LY-(t<T0?150:225)]:[PX-155,LY-(t<T0?150:225)];const [x,y]=voo(A,m,torre(t,0,vv,n)[n-1],p,260);laranja(A,x,y,R,p*7*(j?1:-1))}corpo()};
const conta=(n,v,festa)=>(A,t,e)=>{A.fundo('campo',t);if(festa)A.confete(t);const k=v*Math.sin(t*3);jaja(A,t,{braco:-.9,emocao:'rindo'});pipa(A,t,{braco:-.9,emocao:'rindo'});fuba(A,t,0,k,n,{boca:e.boca});numero(A,n,t)};
// queda: cada laranja sai do lugar na torre e chega em um destino fixo
const QUEDA=1.5,CHAO=1745;const alvos=[null,[405,CHAO],JC,[675,CHAO],PC];
const pos=(A,i,t,ini)=>{const d=.75+i*.07,p=(t-QUEDA)/d,a=alvos[i];if(p<=0)return ini;if(p<1)return[A.lerp(ini[0],a[0],p)+(i===1?-210:i===3?210:0)*Math.sin(p*Math.PI),A.lerp(ini[1],a[1],p*p)-Math.sin(p*Math.PI)*90];const u=(p-1)*d;let h=0;if(u<.4)h=130*Math.sin(u/.4*Math.PI);else if(u<.65)h=45*Math.sin((u-.4)/.25*Math.PI);return[a[0],a[1]-h]};
const chao=A=>{laranja(A,405,CHAO);laranja(A,675,CHAO)};
const espalhadas=(A,t,j={},p={},f={})=>{A.fundo('campo',t);jaja(A,t,j);laranja(A,JC[0],JC[1]-(j.pulo||0));pipa(A,t,p);laranja(A,PC[0],PC[1]-(p.pulo||0));fuba(A,t,0,0,1,f);chao(A)};
// piquenique
const fatia=(A,x,y,s,rot=0)=>A.grupo(x,y,s,rot,()=>{const c=A.c;c.beginPath();c.arc(0,0,60,0,Math.PI);c.closePath();c.fillStyle='#ff9f2e';c.fill();c.strokeStyle='#3b2a3f';c.lineWidth=8;c.lineJoin='round';c.stroke();c.beginPath();c.arc(0,3,45,0,Math.PI);c.closePath();c.fillStyle='#ffd48a';c.fill();for(const a of[.25,.5,.75])A.linha([[0,5],[Math.cos(a*Math.PI)*42,3+Math.sin(a*Math.PI)*42]],'#ff9f2e',5)});
const mesa=(A,t,j={},p={},f={},festa)=>{A.fundo('campo',t);if(festa)A.confete(t);A.poli([[130,1590],[950,1590],[1060,1850],[20,1850]],'#fff');const c=A.c;c.save();c.beginPath();c.moveTo(130,1590);c.lineTo(950,1590);c.lineTo(1060,1850);c.lineTo(20,1850);c.clip();for(let l=0;l<3;l++)for(let i=0;i<9;i++)if((i+l)%2===0){const y0=1590+l*87,y1=y0+87,X=(q,y)=>{const k=(y-1590)/260;return A.lerp(130,20,k)+q/9*A.lerp(820,1040,k)};A.poli([[X(i,y0),y0],[X(i+1,y0),y0],[X(i+1,y1),y1],[X(i,y1),y1]],'#ff8a8a',0)}c.restore();
  A.personagem('fuba',FX,FY,FS,{t,...f});laranja(A,...torre(t,0,0,1)[0]);jaja(A,t,{braco:[.7,-.7],...j});pipa(A,t,{braco:[-.7,.7],...p});
  fatia(A,JX+140,LY-215+Math.sin(t*7)*8,.85,-.2);fatia(A,PX-140,LY-215+Math.cos(t*7)*8,.85,.2);A.elipse(540,1770,190,42,'#d9f1ff');laranja(A,480,1735);laranja(A,600,1735)};
module.exports={titulo:'Fubá e a Torre de Laranjas | Conte até 5!',descricao:'O Fubá quer equilibrar 5 laranjas na cabeça. Conte de 1 a 5 com a Turma do Fubá e descubra onde as laranjas vão parar!',capa:{texto:'VAI CAIR?',t:1.05},musica:{bpm:112,tom:60,melodia:[0,4,7,null,9,7,4,null,5,4,2,4,0,null,7,null],baixo:[0,5,7,0]},cenas:[
{quem:'fuba',fala:'Eita, eita! Será que vai cair?',pausa:.2,sons:[['boing',0],['boing',1.4]],desenha(A,t,e){A.fundo('campo',t);const s=Math.sin(t*4.5);jaja(A,t,{braco:-1.1,emocao:'surpreso',olharX:.7,olharY:-.9});pipa(A,t,{braco:-1.1,emocao:'surpreso',olharX:-.7,olharY:-.9});fuba(A,t,s*.07,-s*.1,5,{boca:e.boca,olharY:-.9,olharX:-s})}},
{quem:'fuba',fala:'Conta comigo! Já tem uma na cabeça.',pausa:.2,sons:[['vup',0]],desenha(A,t,e){A.fundo('campo',t);jaja(A,t,{pulo:Math.abs(Math.sin(t*5))*35});pipa(A,t,{pulo:Math.abs(Math.cos(t*5))*35});fuba(A,t,0,0,1,{boca:e.boca,braco:[.7,-1.1+Math.sin(t*7)*.15]})}},
{quem:'fuba',fala:'Uma laranja!',pausa:.2,min:1.4,sons:[['plim',.1]],desenha:conta(1,0)},
{quem:'jaja',fala:'Mais uma! Agora são duas!',min:2,pausa:.2,sons:[['vup',T0],['pop',T1],['plim',T1+.1]],desenha(A,t,e){joga('jaja',2,.01)(A,t,e);if(t>T1)numero(A,2,t-T1)}},
{quem:'pipa',fala:'Agora coloca a minha!',pausa:.2,min:1.7,sons:[['vup',T0],['pop',T1]],desenha:joga('pipa',3,.02)},
{quem:'fuba',fala:'Quantas laranjas tem?',pausa:3,desenha(A,t,e){A.fundo('campo',t);const k=.03*Math.sin(t*3);jaja(A,t,{olharX:.8,olharY:-.8});pipa(A,t,{olharX:-.8,olharY:-.8});fuba(A,t,0,k,3,{boca:e.boca,olharY:-.5});A.texto('QUANTAS?',540,400,150+Math.sin(t*5)*8,'#fff');}},
{quem:'fuba',fala:'Três laranjas! Muito bem!',pausa:.2,min:1.6,sons:[['plim',.1]],desenha:conta(3,.03)},
{quem:'jaja',fala:'Mais uma! Agora são quatro!',pausa:.2,min:2,sons:[['vup',T0],['pop',T1],['plim',T1+.1]],desenha(A,t,e){joga('jaja',4,.04)(A,t,e);if(t>T1)numero(A,4,t-T1)}},
{quem:'pipa',fala:'O que vem depois do quatro?',pausa:3,desenha(A,t,e){A.fundo('campo',t);const s=Math.sin(t*3);jaja(A,t,{olharX:.8,olharY:-.8});const p=A.clamp((t-e.dur+.65)/.65);pipa(A,t,{boca:e.boca,braco:[-1,.7]});laranja(A,...voo(A,[PX-150,LY-235],torre(t,s*.02,-s*.05)[4],p,200),R,-p*7);fuba(A,t,s*.02,-s*.05,4,{olharY:-.8,olharX:p?.6:0});A.texto('4...',540,370,230,'#ffd23f')}},
{quem:'fuba',fala:'Cinco laranjas! Conseguimos!',min:2.2,pausa:.2,sons:[['pop',.1],['plim',.2]],desenha:conta(5,.03,1)},
{quem:'fuba',fala:'Agora ninguém se mexe...',min:3.9,pausa:.3,sons:[['pop',1.45],['boing',QUEDA+.1],['tum',2.32],['pop',2.45],['tum',2.5],['pop',2.6]],desenha(A,t,e){A.fundo('campo',t);const cai=t>QUEDA,g=cai?Math.sin((t-QUEDA)*12)*.08*Math.exp(-(t-QUEDA)*2):Math.sin(t*5)*.012,v=-g*1.2+(cai?0:.12*A.suave((t-1.2)/.3)*Math.sin(t*30)*.3),ini=torre(Math.min(t,QUEDA),cai?0:g,cai?0:v);
  const ok=t>QUEDA+1;jaja(A,t,{emocao:ok?'feliz':'surpreso',olharX:.8,olharY:-.9,braco:cai?-.6:.7});pipa(A,t,{emocao:ok?'feliz':'surpreso',olharX:-.8,olharY:-.9,braco:cai?-.6:.7});
  A.personagem('fuba',FX,FY,FS,{t,giro:g,boca:e.boca,emocao:cai?'surpreso':'feliz',olharY:-.9,braco:cai?[-.9+Math.sin(t*22)*.35,-.9-Math.sin(t*22)*.35]:-.1});laranja(A,...torre(t,g,0,1)[0],R,g);
  for(let i=1;i<5;i++){const [x,y]=pos(A,i,t,ini[i]);laranja(A,x,y,R,cai&&t<QUEDA+.75+i*.07?(t-QUEDA)*(i%2?-8:8):0)}
  const q=A.suave(t/1.4),f=cai?t-QUEDA:0,tp=ini[4];borboleta(A,A.lerp(980,tp[0],q)+f*70,A.lerp(560,tp[1]-92,q)-Math.sin(q*Math.PI)*60-f*40,cai||q<1?t:0,1.1)}},
{quem:'fuba',fala:'Tem uma laranja para cada um!',pausa:.2,sons:[['plim',.2]],desenha(A,t,e){const r=i=>Math.abs(Math.sin(t*7+i))*28;espalhadas(A,t,{emocao:'rindo',pulo:r(0),braco:-.5},{emocao:'rindo',pulo:r(1),braco:-.5},{emocao:'rindo',boca:e.boca,braco:[.4,.4]})}},
{quem:'pipa',fala:'E essas duas são para você!',pausa:.2,sons:[['pop',.3],['pop',.7]],desenha(A,t,e){espalhadas(A,t,{braco:-.8},{boca:e.boca,braco:[-.3+Math.sin(t*6)*.15,.7]},{emocao:'rindo'});}},
{quem:'jaja',fala:'Dividir é muito mais gostoso!',pausa:.2,desenha(A,t,e){mesa(A,t,{boca:e.boca},{emocao:'rindo'},{emocao:'feliz',olharX:-.8})}},
{quem:'fuba',fala:'Mas cadê a minha laranja?',pausa:2.7,sons:[['boing',.1]],desenha(A,t,e){const l=Math.sin(t*2.6);mesa(A,t,{emocao:'rindo'},{emocao:'rindo'},{boca:e.boca,olharX:l,olharY:.4,braco:-.1+Math.sin(t*4)*.15,giro:0});A.texto('CADÊ?',540,480,190+Math.sin(t*5)*8,'#fff');}},
{quem:'fuba',fala:'Olha! Está na minha cabeça!',pausa:.8,min:3,sons:[['plim',.1]],desenha(A,t,e){const r=Math.abs(Math.sin(t*7))*30;mesa(A,t,{emocao:'rindo'},{emocao:'rindo'},{emocao:'rindo',boca:e.boca,braco:-1.1},1);A.estrela(330,860,34*A.quica(t/.5),'#ffd23f',t);A.estrela(750,860,34*A.quica(t/.5),'#ffd23f',-t)}}]};
