// Baile da Feira: caju, banana e maracujá ensinam 3 passinhos. Dança sincronizada com a música por e.T.
const BPM=112,L='#3b2a3f',PI=Math.PI,sin=Math.sin,cos=Math.cos;
const bat=e=>e.T*BPM/60;
function rosto(A,y,o,d=62){const c=A.c,t=o.t||0,pisca=(t+(o.fase||0))%3.3<.13,ox=o.olharX||0,oy=o.olharY||0;
 for(const s of[-1,1]){const x=s*d;
  if(o.emocao==='rindo'||pisca){c.beginPath();o.emocao==='rindo'?c.arc(x,y+10,26,PI,2*PI):c.arc(x,y-6,24,0,PI);c.strokeStyle=L;c.lineWidth=10;c.lineCap='round';c.stroke()}
  else{const k=o.emocao==='surpreso'?1.2:1;A.circulo(x,y,32*k,'#fff',7);A.circulo(x+ox*11,y+oy*11,18,L,0);A.circulo(x+ox*11-6,y+oy*11-7,6,'#fff',0)}
  A.elipse(s*(d+44),y+46,22,14,'#ff8f8f',0)}
 const b=o.boca||0,by=y+52;
 if(b>.08||o.emocao==='surpreso'){const h=b>.08?10+b*42:20;A.elipse(0,by+h*.45,b>.08?32:17,h,'#a3324a',8)}
 else{c.beginPath();o.emocao==='triste'?c.arc(0,by+30,28,PI*1.2,PI*1.8):c.arc(0,by-20,34,PI*.18,PI*.82);c.strokeStyle=L;c.lineWidth=9;c.lineCap='round';c.stroke()}}
const COR={caju:['#ff6a3d',150,-190],banana:['#ffd93b',112,-215],maracuja:['#f7c325',172,-200]};
function flor(A,x,y,s=1,rot=0){A.grupo(x,y,s,rot,()=>{for(let i=0;i<8;i++)A.grupo(0,0,1,i*PI/4,()=>A.elipse(0,-40,15,30,'#c79bff',6));A.circulo(0,0,26,'#7a3fc0',6);A.circulo(0,0,12,'#ffe27a',0)})}
// o: maos [[x,y],[x,y]] relativas à base do corpo, agacha 0..1, dx quadril, incl, pulo, passo
function fruta(A,tipo,x,y,s,o={}){const c=A.c,[cor,lar,om]=COR[tipo],ag=o.agacha||0,per=135*(1-ag*.72),dx=o.dx||0,pulo=o.pulo||0;
 c.save();c.globalAlpha*=.18;A.elipse(x,y+6,170*s*(1-pulo/900),26*s,'#000',0);c.restore();
 A.grupo(x,y-pulo,s,0,()=>{
  for(const l of[-1,1]){c.beginPath();c.moveTo(l*48+dx,-per-20);c.quadraticCurveTo(l*(62+ag*75),-per*.55,l*62,-16);c.strokeStyle=L;c.lineWidth=20;c.lineCap='round';c.stroke();A.elipse(l*74,-14,46,24,['#3ec1f3','#ff5d73','#6bd66b'][Object.keys(COR).indexOf(tipo)],8)}
  A.grupo(dx,-per,[1+ag*.05,1-ag*.06],o.incl||0,()=>{
   const m=o.maos||[[-215,-120],[215,-120]];
   m.forEach((q,i)=>{const l=i?1:-1,cx=l*(lar+(q[1]<-300?115:45)),cy=q[1]<-300?-330:om+30;
    for(const[k,w]of[[L,34],[cor,17]]){c.beginPath();c.moveTo(l*(lar-30),om+20);c.quadraticCurveTo(cx,cy,q[0],q[1]);c.strokeStyle=k;c.lineWidth=w;c.lineCap='round';c.stroke()}});
   if(tipo==='caju'){
    A.grupo(18,-428,1,-.25,()=>{c.beginPath();c.moveTo(-72,14);c.bezierCurveTo(-90,-62,-20,-96,40,-72);c.bezierCurveTo(98,-50,92,22,46,26);c.bezierCurveTo(16,28,14,-6,-12,4);c.bezierCurveTo(-34,14,-52,42,-72,14);c.closePath();c.fillStyle='#9a7a5a';c.fill();c.strokeStyle=L;c.lineWidth=9;c.stroke();A.elipse(8,-52,26,8,'#c4a582',0,.1)});
    c.beginPath();c.moveTo(0,-428);c.bezierCurveTo(130,-436,120,-300,152,-190);c.bezierCurveTo(182,-60,110,0,0,0);c.bezierCurveTo(-110,0,-182,-60,-152,-190);c.bezierCurveTo(-120,-300,-130,-436,0,-428);c.closePath();
    const g=c.createLinearGradient(0,-430,0,0);g.addColorStop(0,'#ffb52e');g.addColorStop(.45,'#ff7a3d');g.addColorStop(1,'#f0433a');c.fillStyle=g;c.fill();c.strokeStyle=L;c.lineWidth=10;c.stroke();
    A.elipse(-88,-320,14,40,'rgba(255,255,255,.45)',0,.25);rosto(A,-235,o)}
   else if(tipo==='banana'){
    c.beginPath();c.moveTo(34,-520);c.bezierCurveTo(78,-440,132,-330,128,-200);c.bezierCurveTo(124,-70,60,4,-40,0);c.bezierCurveTo(-72,-6,-76,-34,-60,-52);c.bezierCurveTo(-140,-120,-128,-330,-26,-505);c.closePath();c.fillStyle=cor;c.fill();c.strokeStyle=L;c.lineWidth=10;c.lineJoin='round';c.stroke();
    c.beginPath();c.moveTo(18,-470);c.bezierCurveTo(56,-400,98,-310,96,-200);c.strokeStyle='#e8b31e';c.lineWidth=9;c.stroke();
    A.poli([[-34,-498],[-24,-570],[22,-578],[42,-512]],'#8a6a2c',9);
    A.elipse(-20,-10,34,15,'#8a6a2c',7,.1);A.grupo(-4,-285,.86,0,()=>rosto(A,0,o,54))}
   else{
    A.circulo(0,-196,192,cor,10);A.elipse(-116,-300,18,40,'rgba(255,255,255,.5)',0,.7);
    A.elipse(0,-92,112,74,'#fff3c4',8);A.elipse(0,-92,88,54,'#ffa61f',0);
    [[-52,-100],[-26,-72],[-18,-116],[8,-88],[34,-118],[38,-70],[62,-96]].forEach(([a,b])=>{A.elipse(a,b,9,13,L,0,a*.02);A.circulo(a-3,b-4,3,'#fff',0)});
    A.poli([[-6,-384],[-90,-430],[-120,-378],[-60,-362]],'#58b84b',8);if(o.flor!==false)flor(A,30,-404,1,.1);
    rosto(A,-262,o)}
   m.forEach(q=>A.circulo(q[0],q[1],31,'#fff',8));
  })})}
const palma=e=>{const d=Math.abs(sin(PI*bat(e)/2));return{maos:[[-24-d*200,-625+d*150],[24+d*200,-625+d*150]],pulo:0,agacha:.12*(1-d),bate:d<.28}};
const balanca=(e,k=1)=>{const w=sin(PI*bat(e)/2)*k;return{dx:w*62,incl:w*.17,maos:[[-225+w*30,-250-w*110],[225+w*30,-250+w*110]],w}};
const abaixa=(e,a=(1-cos(PI*bat(e)/4))/2)=>{return{agacha:a,maos:[[-235,-150-a*60],[235,-150-a*60]],a}};
const leve=(e,f=0)=>{const w=sin(PI*bat(e)/2+f);return{dx:w*18,incl:w*.04,agacha:.12+.12*cos(PI*bat(e)+f)}};
function faisca(A,x,y,s){for(let i=0;i<8;i++){const a=i*PI/4+.4;A.linha([[x+cos(a)*62*s,y+sin(a)*62*s],[x+cos(a)*105*s,y+sin(a)*105*s]],'#fff',17*s);A.linha([[x+cos(a)*62*s,y+sin(a)*62*s],[x+cos(a)*105*s,y+sin(a)*105*s]],'#ffd23f',9*s)}}
function bandeiras(A,t){for(const[y0,f]of[[70,0],[150,1.5]]){const p=x=>y0+sin(x/1080*PI)*75+sin(t*1.6+f)*5;const q=[];for(let x=0;x<=1080;x+=40)q.push([x,p(x)]);A.linha(q,L,7);for(let i=0;i<9;i++){const x=60+i*120,y=p(x);A.grupo(x,y,1,sin(t*2.2+i+f)*.1,()=>A.poli([[-36,0],[36,0],[36,74],[0,48],[-36,74]],['#ff5d73','#ffd23f','#3ec1f3','#6bd66b','#b07cf7'][(i+(f?2:0))%5],7))}}}
function feira(A,t){const c=A.c;A.fundo('campo',t);A.caixa(120,640,34,640,8,'#a8703f');A.caixa(926,640,34,640,8,'#a8703f');
 c.fillStyle='#7a4c33';c.fillRect(154,760,772,420);
 for(let i=0;i<3;i++){const x=175+i*250;for(let k=0;k<7;k++)A.circulo(x+32+(k%4)*56+(k>3?28:0),k>3?1112:1150,33,['#ff9f2e','#7ccf4a','#ef5361'][i],7);A.caixa(x-4,1150,238,70,10,'#d79a5e');A.linha([[x+14,1185],[x+216,1185]],'#a8703f',6)}
 A.caixa(80,1205,920,150,14,'#c98b5e');for(let i=1;i<5;i++)A.linha([[80+i*184,1222],[80+i*184,1340]],'#a86c40',7);
 for(let i=0;i<8;i++){c.beginPath();const x=60+i*120;c.moveTo(x,600);c.lineTo(x+120,600);c.lineTo(x+120,740);c.arc(x+60,740,60,0,PI);c.closePath();c.fillStyle=i%2?'#fff':'#ff5d73';c.fill();c.strokeStyle=L;c.lineWidth=8;c.stroke()}
 bandeiras(A,t)}
const G=1610; // chão
const cenas=[
{quem:'narrador',fala:'Olha! As frutas estão dançando!',pausa:.2,min:3.6,sons:[['pop',.15],['pop',.5],['pop',.85],['plim',1.4]],desenha(A,t,e){feira(A,t);
  [['caju',185,0],['maracuja',885,.35],['banana',540,.7]].forEach(([n,x,d],i)=>{const q=A.clamp((t-d+.35)/.55),ar=sin(q*PI)*260;if(q<=0)return;fruta(A,n,x,A.lerp(1240,n==='banana'?G+30:G-40,q),n==='banana'?1.05:.95,{t,fase:i,emocao:'rindo',...balanca(e,.7),maos:[[-165,-130-sin(PI*bat(e)/2)*60],[165,-130+sin(PI*bat(e)/2)*60]],pulo:ar})});
  if(t>1.2)A.texto('BAILE DA FEIRA',540,410,150*A.quica((t-1.2)/.6),'#ffd23f',860)}},
{quem:'pipa',fala:'O meu passinho é palma no alto!',pausa:.2,sons:[['boing',0]],desenha(A,t,e){feira(A,t);fruta(A,'banana',165,1500,.6,{t,fase:1,...leve(e),olharX:1});fruta(A,'maracuja',925,1500,.62,{t,fase:2,...leve(e,1),olharX:-1});
  const m=palma(e);fruta(A,'caju',540,G,1.25,{t,boca:e.boca,...m});if(m.bate)faisca(A,540,G-1.25*(135+610),1)}},
{quem:'narrador',fala:'Agora você! Bate palma!',pausa:2.8,sons:[['plim',.05]],desenha(A,t,e){feira(A,t);const m=palma(e);
  [['caju',205],['banana',540],['maracuja',875]].forEach(([n,x],i)=>{fruta(A,n,x,G,.88,{t,fase:i,emocao:e.falando?'feliz':'rindo',...m,maos:m.maos.map(q=>[q[0]*.78,q[1]-(n==='banana'?55:0)])});if(m.bate)faisca(A,x,G-.88*(135+625+(n==='banana'?55:0)),.62)});A.texto('PALMA!',540,430,200,'#ffd23f')}},
{quem:'jaja',fala:'Eu balanço para cá e para lá!',pausa:.2,sons:[['boing',0],['vup',2]],desenha(A,t,e){feira(A,t);const m=balanca(e,1+e.p*.7);fruta(A,'caju',122,1500,.62,{t,fase:1,emocao:e.p>.8?'surpreso':'feliz',dx:m.w*20,incl:m.w*.12,olharX:1});fruta(A,'maracuja',955,1500,.62,{t,fase:2,emocao:e.p>.8?'surpreso':'feliz',dx:m.w*20,incl:m.w*.12,olharX:-1});
  fruta(A,'banana',540,G,1.12,{t,boca:e.boca,...m,maos:[[-165+m.w*10,-230-m.w*140],[165+m.w*10,-230+m.w*140]]})}},
{quem:'narrador',fala:'Balança com a gente!',pausa:2.8,sons:[['plim',.05]],desenha(A,t,e){feira(A,t);const m=balanca(e);
  [['caju',215],['banana',540],['maracuja',865]].forEach(([n,x],i)=>fruta(A,n,x,G,.82,{t,fase:i,emocao:e.falando?'feliz':'rindo',...m}));A.texto('BALANÇA!',540+m.w*50,430,190,'#a8f07a',860)}},
{quem:'fuba',fala:'Mas eu não tenho passinho!',pausa:.2,sons:[['tum',.05]],desenha(A,t,e){feira(A,t);fruta(A,'caju',122,1500,.62,{t,fase:1,olharX:1});fruta(A,'banana',955,1500,.58,{t,fase:2,olharX:-1});
  fruta(A,'maracuja',540,G,1.3,{t,boca:e.boca,emocao:'triste',olharY:.5,maos:[[-60+sin(t*6)*8,-150],[60-sin(t*6)*8,-150]].map((q,i)=>[(i?1:-1)*215,-60+sin(t*3+i)*10])})}},
// a flor cai duas vezes; abaixar para pegar vira o passinho
...['Olha, minha florzinha caiu!','Essa não! Caiu de novo!'].map((fala,k)=>({quem:'fuba',fala,min:3.2+k*.1,sons:[['pop',.4],['boing',2.6]],desenha(A,t,e){feira(A,t);const u=t<3.2?t:0,s=1.3,x=540,ri=k&&t>.4;t+=k*3.2;
  const ag=A.suave((u-1)/.7)*(1-A.suave((u-2.3)/.5)),cai=A.clamp((u-.4)/.55),pega=u>1.8,na=u<.4||u>2.8;
  fruta(A,'caju',122,1500,.62,{t,fase:1,emocao:ri?'rindo':'feliz',olharX:1});fruta(A,'banana',955,1500,.58,{t,fase:2,emocao:ri?'rindo':'feliz',olharX:-1});
  const sobe=A.suave((u-2.3)/.5);const my=A.lerp(-55,-400,sobe),mx=A.lerp(228,165,sobe);
  fruta(A,'maracuja',x,G,s,{t,boca:e.boca,flor:na,agacha:ag,emocao:u<.95&&u>.4?'surpreso':'feliz',olharX:na?0:.8,olharY:na?0:.8,maos:[[-225,-120-ag*50],pega&&!na?[mx,my]:[225,-120+ag*70]]});
  if(!na){if(!pega){const q=cai*cai;flor(A,A.lerp(x+30*s,x+300,cai),A.lerp(G-539*s,G-50,q)-sin(cai*PI)*60,s,cai*5)}else flor(A,x+mx*s,G-(135*(1-ag*.72)-my*(1-ag*.06))*s-34,s*.95,5+sobe)}}})),
{quem:'pipa',fala:'Olha! Isso é um passinho!',pausa:.3,sons:[['plim',0],['boing',1.2]],desenha(A,t,e){feira(A,t);const m=abaixa(e);fruta(A,'banana',185,G-60,.78,{t,fase:2,emocao:'rindo',...leve(e)});fruta(A,'caju',895,G-60,.85,{t,fase:1,boca:e.boca,olharX:-1,maos:[[-215,-250+sin(t*8)*20],[215,-330+sin(t*8)*20]]});
  fruta(A,'maracuja',540,G,1.05,{t,emocao:'rindo',...m});A.estrela(540,520,70*A.quica(t/.6),'#ffd23f',t)}},
{quem:'narrador',fala:'Agora você! Abaixa e sobe!',pausa:3,sons:[['plim',.05]],desenha(A,t,e){feira(A,t);
  // desce quando a voz diz "abaixa" e sobe quando diz "sobe"; na pausa repete uma vez devagar
  const dv=e.dur-3.15,t1=.15+dv*.53,t2=.15+dv*.75,u=t-e.dur+2.7,m=abaixa(e,A.suave((t-t1)/.55)*(1-A.suave((t-t2)/.6))+A.suave(u/.9)*(1-A.suave((u-1.2)/.9)));
  [['caju',205],['maracuja',540],['banana',875]].forEach(([n,x],i)=>fruta(A,n,x,G,.86,{t,fase:i,emocao:e.falando?'feliz':'rindo',...m,maos:m.maos.map(q=>[q[0]*.9,q[1]])}));if(t>t1)A.texto(t<t2||u>0&&u<1.2?'ABAIXA!':'SOBE!',540,430+m.a*50,200,'#8fd8ff')}},
...[['pipa','Palma, palma, palma no ar!','PALMA!','#ffd23f',palma,0],['jaja','Balança pra cá, balança pra lá!','BALANÇA!','#a8f07a',balanca,1],['fuba','Abaixa, abaixa, bem devagar!','ABAIXA!','#8fd8ff',e=>abaixa(e,(1-cos(PI*Math.min(1,e.p/.85)))/2),2]].map(([quem,fala,tx,cor,mov,k])=>({quem,fala,pausa:.1,sons:[['plim',0]],desenha(A,t,e){palco(A,t,e,k);const m=mov(e);
  ['caju','banana','maracuja'].forEach((n,i)=>fruta(A,n,215+i*325,1640,.84,{t,fase:i,boca:i===k?e.boca:0,emocao:i===k?'feliz':'rindo',...m,maos:m.maos.map(q=>[q[0]*.8,q[1]-(n==='banana'&&mov===palma?55:0)])}));A.texto(tx,540,430,190,cor,860)}})),
{quem:'narrador',fala:'A feira toda vai dançar! Tchau!',pausa:.4,sons:[['boing',0],['plim',.6],['pop',2.1]],desenha(A,t,e){palco(A,t,e,3);A.confete(t,34);
  ['caju','banana','maracuja'].forEach((n,i)=>fruta(A,n,215+i*325,1640,.84,{t,fase:i,emocao:'rindo',...leve(e,i),pulo:Math.abs(sin(PI*bat(e)/2))*45,maos:[[-200,-150],[205+sin(t*8)*35,-340]]}));t<2.1?A.texto('DANÇA!',540,430,190,'#a8f07a'):A.texto('TCHAU!',540,430,200*A.quica((t-2.1)/.5),'#ffd23f')}}];
function palco(A,t,e,k){const m=k===1?balanca(e):null;A.fundo('campo',t);bandeiras(A,t);A.caixa(45,1130,990,250,14,'#b97f4e');for(let i=1;i<6;i++)A.linha([[45+i*165,1165],[45+i*165,1365]],'#a8703f',7);A.caixa(20,1085,1040,64,14,'#c98b5e');for(let i=1;i<6;i++)A.linha([[20+i*173,1100],[20+i*173,1134]],'#a86c40',7);['fuba','jaja','pipa'].forEach((n,i)=>A.personagem(n,190+i*350+(m?m.w*25:0),1095,.62,{t,emocao:'rindo',braco:k===0?-1.1+Math.abs(sin(PI*bat(e)/2))*.6:k===3?[-.9,-.9+sin(t*8)*.3]:.3,giro:m?m.w*.1:0}))}
module.exports={titulo:'Baile da Feira! Dance com o Caju, a Banana e o Maracujá',
descricao:'O Caju bate palma, a Banana balança e o Maracujá descobre o passinho dele sem querer. Dance junto: palma, balança, abaixa e sobe! História e música originais da Turma do Fubá.',
capa:{texto:'DANÇA!',t:6.4},musica:{bpm:BPM,tom:62,melodia:[7,null,7,9,7,4,2,4,5,null,5,7,5,2,0,null,4,4,7,null,9,9,7,null,5,4,2,4,0,null,0,null],baixo:[0,0,5,5,0,7,5,0]},cenas};
