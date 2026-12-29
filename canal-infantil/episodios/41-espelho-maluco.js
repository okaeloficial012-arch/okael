// Os espelhos malucos do parque: comprido, largo e de cabeça para baixo. O quarto "espelho" é só uma moldura vazia, com a Pipa do outro lado.
// Mundo: um espelho a cada 1080 px; a câmera anda de um para o outro. O reflexo é o próprio boneco, com os mesmos gestos, deformado linha por linha.
const {createCanvas}=require('../motor/node_modules/@napi-rs/canvas'),{api}=require('../motor/desenho');
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,p)=>a+(b-a)*p,su=p=>{p=cl(p);return p*p*(3-2*p)},mod=(v,n)=>((v%n)+n)%n;
const tr=(c,cor,w)=>{c.strokeStyle=cor;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke()};
const SW=1000,SH=1000,SF=950,Q=1.4,cv2=createCanvas(SW,SH),c2=cv2.getContext('2d'),B=api(c2);
const E=.74,PX=205,CH=1585; // escala e lugar de quem se olha no espelho
// espelhos: x centro, w abertura, topo, base, cor da moldura, r cantos
const M=[{x:765,w:430,top:560,bot:1480,k:'#9b6bea',l:'#c7a6ff',r:70},{x:748,w:540,top:830,bot:1480,k:'#ff9f43',l:'#ffd08a',r:110},{x:755,w:500,top:730,bot:1480,k:'#ff6fa3',l:'#ffb5d0',r:240},{x:755,w:470,top:760,bot:1490,k:'#3fb98a',l:'#92e6c2',r:60}];
// ---- cenário: parque de diversões
function parque(A,t,cam=0){const c=A.c,g=c.createLinearGradient(0,0,0,1200);g.addColorStop(0,'#7fcdf7');g.addColorStop(.7,'#d9f3ff');g.addColorStop(1,'#fff3d2');c.fillStyle=g;c.fillRect(0,0,1080,1920);
 for(const[x,y,s,v]of[[250,300,.95,12],[900,470,.65,8]])A.grupo(mod(t*v+x-cam*.05,1400)-160,y,s,0,()=>{c.fillStyle='#fff';c.beginPath();c.arc(-70,10,50,0,7);c.arc(0,-20,70,0,7);c.arc(75,10,52,0,7);c.fill();c.fillRect(-75,5,150,57)});
 const mo=(y,h,k,f,p)=>{c.beginPath();c.moveTo(0,1920);for(let x=0;x<=1080;x+=30)c.lineTo(x,y+S((x+cam*p)/240+f)*h);c.lineTo(1080,1920);c.fillStyle=k;c.fill()};
 mo(1080,40,'#b9e6a4',1,.12);
 // roda-gigante e tendas bem ao fundo, em tons claros
 for(let k=-1;k<4;k++){const X=k*1500+330-cam*.25;if(X>-400&&X<1500){A.linha([[X,800],[X-110,1120]],'#c2b1dc',16);A.linha([[X,800],[X+110,1120]],'#c2b1dc',16);c.beginPath();c.arc(X,800,205,0,7);tr(c,'#cdbde6',14);for(let i=0;i<8;i++){const a=t*.18+i*PI/4,x=X+C(a)*205,y=800+S(a)*205;A.linha([[X,800],[x,y]],'#d8cbec',7);A.caixa(x-27,y,54,44,16,['#ffb3b8','#ffe39a','#a9dcf5','#bfe8ae'][i%4],0)}A.circulo(X,800,22,'#cdbde6',0)}
  const T=k*1500+1010-cam*.25;if(T>-400&&T<1500){A.caixa(T-150,980,300,160,6,'#fff6e6',0);for(let i=0;i<3;i++)A.caixa(T-150+i*100+25,980,50,160,0,'#ffc4c4',0);A.poli([[T-185,985],[T,810],[T+185,985]],'#ff9f9f',0);A.poli([[T-65,985],[T,810],[T+65,985]],'#fff6e6',0);A.linha([[T,812],[T,765]],'#d99',7);A.poli([[T,765],[T+48+S(t*4)*5,780],[T,797]],'#ffd76b',0)}}
 mo(1165,16,'#8fd67a',2,.4);c.fillStyle='#ffe7bd';c.fillRect(0,1330,1080,440);A.linha([[-20,1330],[1100,1330]],'#e3c48f',9);A.linha([[-20,1770],[1100,1770]],'#e3c48f',9);c.fillStyle='#8fd67a';c.fillRect(0,1775,1080,200);
 for(let i=0;i<12;i++){const x=mod(i*271-cam,1300)-100,y=1370+(i*137)%370;A.elipse(x,y,20,6,'#f1d19c',0)}
 for(let i=0;i<9;i++){const x=mod(i*241+60-cam,1300)-100,y=1815+(i*71)%80;for(let k=0;k<5;k++)A.circulo(x+C(k*PI*.4)*13,y+S(k*PI*.4)*13,9,['#fff','#ffb3c7','#ffe27a'][i%3],0);A.circulo(x,y,8,'#ffb020',0)}
 // bandeirinhas
 const f=x=>205+42*(1-((mod(x,540)-270)/270)**2);c.beginPath();for(let x=-20;x<=1100;x+=20)c.lineTo(x,f(x+cam*.5));tr(c,'#a58bb5',6);
 for(let i=0;i<14;i++){const u=mod(i*90-cam*.5,1260)-90,n=mod(Math.floor((u+cam*.5+5)/90),5),y=f(u+cam*.5);A.poli([[u-27,y],[u+27,y],[u+S(t*3+i)*4,y+52]],['#ff7b8a','#ffd23f','#5cc7f2','#8ad97a','#bd92f5'][n],5)}}
const vao=(c,m,q=0)=>{c.beginPath();c.roundRect(m.x-m.w/2-q,m.top-q,m.w+2*q,m.bot-m.top+2*q,m.r+q)};
// moldura com luzinhas
function moldura(A,m,t,vazio){const c=A.c;c.save();c.beginPath();c.rect(-3000,-3000,9000,9000);c.roundRect(m.x-m.w/2,m.top,m.w,m.bot-m.top,m.r);c.clip('evenodd');
 for(const d of[-1,1])A.poli([[m.x+d*m.w*.3-34,m.bot+30],[m.x+d*m.w*.3+34,m.bot+30],[m.x+d*m.w*.36+44,m.bot+78],[m.x+d*m.w*.36-44,m.bot+78]],m.k,9);
 vao(c,m,48);c.fillStyle=m.k;c.fill();tr(c,L,10);vao(c,m,14);c.fillStyle=m.l;c.fill();c.restore();vao(c,m);tr(c,L,9);
 const a=m.w/2+31,h=(m.bot-m.top)/2+31,cy=(m.top+m.bot)/2,r=m.r+31,p=[];const W=2*(a-r),H=2*(h-r),q=PI*r/2,P=2*(W+H)+4*q,n=Math.round(P/118);
 for(let i=0;i<n;i++){let d=i*P/n,x,y;const an=(cx,cy,g)=>[cx+C(g)*r,cy+S(g)*r];if(d<W)[x,y]=[-a+r+d,-h];else if((d-=W)<q)[x,y]=an(a-r,-h+r,-PI/2+d/r);else if((d-=q)<H)[x,y]=[a,-h+r+d];else if((d-=H)<q)[x,y]=an(a-r,h-r,d/r);else if((d-=q)<W)[x,y]=[a-r-d,h];else if((d-=W)<q)[x,y]=an(-a+r,h-r,PI/2+d/r);else if((d-=q)<H)[x,y]=[-a,h-r-d];else[x,y]=an(-a+r,-h+r,PI+(d-H)/r);p.push([m.x+x,cy+y])}
 p.forEach(([x,y],i)=>A.circulo(x,y,13,S(t*2.2+i*PI)>0?'#fff7c9':'#ffe07a',5));A.estrela(m.x,m.top-46,50,'#ffd23f',S(t*1.6)*.12)}
// vidro + reflexo. o.kx largura, o.ky altura (negativo = cabeça para baixo), o.w tremida, fig(B)
function espelho(A,m,t,o,fig){const c=A.c;c.save();vao(c,m);c.clip();const g=c.createLinearGradient(m.x-m.w/2,m.top,m.x+m.w/2,m.bot);g.addColorStop(0,'#d3efff');g.addColorStop(.5,'#eefaff');g.addColorStop(1,'#bfe3fa');c.fillStyle=g;c.fillRect(m.x-m.w/2-5,m.top-5,m.w+10,m.bot-m.top+10);
 const fl=m.bot-46;c.fillStyle='#e6dcc4';c.fillRect(m.x-m.w/2,fl-34,m.w,120);A.linha([[m.x-m.w/2,fl-34],[m.x+m.w/2,fl-34]],'#cfc0a0',6);
 for(const[d,w]of[[-.2,58],[.06,22]]){const x=m.x+d*m.w;A.poli([[x+150,m.top],[x+150+w,m.top],[x-150+w,fl-37],[x-150,fl-37]],'rgba(255,255,255,.6)',0)}
 if(fig){c2.clearRect(0,0,SW,SH);c2.save();c2.translate(SW/2,SF);c2.scale(Q,Q);fig(B);c2.restore();
  const{kx=1,ky=1,w=0}=o,neg=ky<0,k=Math.max(abs(ky),.02),h0=neg?m.top+30:fl;
  for(let y=m.top-3;y<m.bot;y+=3){const v=(neg?y-h0:h0-y)/k,sy=SF-v*Q;if(sy<0||sy>SH-3)continue;const u=v/480,fx=kx*(1+(o.barriga||0)*S(cl(u)*PI)),wd=SW/Q*fx,dx=w*34*S(y*.021+t*17);c.drawImage(cv2,0,sy,SW,Math.max(1,3*Q/k),m.x-wd/2+dx,y,wd,3)}}
 c.restore()}
const eu=(n,s,o)=>A=>A.personagem(n,0,0,s,o);
// quem se olha: boneco à esquerda + reflexo espelhado (vira)
const boing=(t,t0)=>t<t0?0:A_q((t-t0)/.75),A_q=p=>{p=cl(p);return p===1?1:1+Math.pow(2,-7*p)*S((p*7-.75)*2*PI/3)};
const DEF=[k=>({kx:lp(1,.66,k),ky:lp(1,1.64,k)}),k=>({kx:lp(1,1.5,k),ky:lp(1,.92,k),barriga:.22*k}),k=>({kx:1.12,ky:lp(1.12,-1.12,k)})];
// o: i (espelho), cam, n, op (opções do boneco), k deformação, w tremida, x (posição de quem chega), antes: quem fica no espelho anterior
function sala(A,t,o){const c=A.c,cam=o.cam??o.i*1080;parque(A,t,cam);
 for(let j=0;j<4;j++){const X=j*1080-cam;if(X<-1079||X>1079)continue;c.save();c.translate(X,0);const m=M[j],q=o[j];if(j<3){const p=q&&q.op;espelho(A,m,t,q?{...DEF[j](q.k),w:q.w||0}:{},p&&(q.ref??1)?eu(q.n,E*(q.re||1),{...p,vira:!p.vira}):null)}else if(q&&q.atras)q.atras(A);
  moldura(A,m,t);if(q&&q.op)A.personagem(q.n,q.x??PX,CH,E*1.04,q.op);if(q&&q.frente)q.frente(A);c.restore()}}
const perg=(A,s,t,e,tam=140)=>{if(!e.falando&&t>1)A.texto(s,540,410,tam*(1+S(t*5)*.03),'#ffd23f',900)};
const diz=(A,s,t,t0,k,tam=170)=>{if(t>t0)A.texto(s,540,410,tam*A.quica((t-t0)/.45),k,900)};
const dec=(t,t0)=>t<t0?0:Math.exp(-(t-t0)*3.2);
const imit=(t)=>{const f=[[.7,.7],[.7,-.9],[-.9,.7],[-.9,-.9]],i=t<0?0:Math.floor(t/.8),k=su((t-i*.8)/.28),a=f[i%4],b=f[(i+3)%4];return i<=0?f[0]:[lp(b[0],a[0],k),lp(b[1],a[1],k)]};
const cenas=[
// 1. gancho: o reflexo estica
{quem:'fuba',fala:'Olhem só este espelho maluco!',min:3.5,sons:[['tum',.15],['tum',.45],['vup',.75],['boing',.95],['plim',2.2]],desenha(A,t,e){const an=t<.6;sala(A,t,{i:0,0:{n:'fuba',k:boing(t,.8),w:dec(t,.8),x:lp(-20,PX,su(t/.65)),ref:t>.25,op:{t:t+.3,boca:e.boca,andar:an,olharX:1,olharY:-.2,emocao:t>.85&&t<1.8?'surpreso':'feliz',braco:t>.85?[.5,-.35+S(t*8)*.15]:.6,pulo:t>.85&&t<1.35?S((t-.85)/.5*PI)*40:0}}})}},
{quem:'narrador',fala:'Como o Fubá ficou no espelho?',pausa:2.9,sons:[['pop',.1]],desenha(A,t,e){sala(A,t+4,{i:0,0:{n:'fuba',k:1,w:.05,op:{t:t+1,olharX:.9+S(t*2)*.1,olharY:S(t*1.6)*.5,braco:[.6,-.1+S(t*2.4)*.7],giro:S(t*1.8)*.05}}});perg(A,'COMO FICOU?',t,e)}},
{quem:'fuba',fala:'Eu fiquei bem comprido!',min:3.4,sons:[['plim',.9],['boing',1.9],['boing',2.5]],desenha(A,t,e){sala(A,t+9,{i:0,0:{n:'fuba',k:1,w:t>1.8?.12:.04,op:{t:t+2,boca:e.boca,olharX:e.falando?0:.8,braco:-.7+S(t*9)*.2,pulo:t>1.7?abs(S((t-1.7)*5.2))*22:0,emocao:t>1.9&&!e.falando?'rindo':'feliz'}}});diz(A,'COMPRIDO!',t,.8,'#d9b8ff')}},
// 2. Jajá: largo
{quem:'jaja',fala:'Agora é a minha vez!',min:3.4,sons:[['tum',.2],['tum',.5],['tum',.8],['vup',1.5],['boing',1.7]],desenha(A,t,e){const q=su(t/1.05);sala(A,t+13,{cam:1080*q,0:{n:'fuba',k:1,op:{t,olharX:1}},1:{n:'jaja',k:boing(t,1.6),w:dec(t,1.6),op:{t:t+.3,boca:e.boca,andar:t<1.1,olharX:e.falando&&t<1.5?.4:1,emocao:t>1.65&&t<2.6?'surpreso':'feliz',braco:t>1.65?-.3:.6,pulo:t>1.65&&t<2.15?S((t-1.65)/.5*PI)*40:0}}})}},
{quem:'narrador',fala:'E o Jajá, como ele ficou?',pausa:2.9,sons:[['pop',.1]],desenha(A,t,e){sala(A,t+17,{i:1,1:{n:'jaja',k:1,w:.05,op:{t:t+1,olharX:.9,olharY:S(t*1.6)*.4,braco:[-.1-S(t*2.4)*.6,-.1+S(t*2.4)*.6],giro:S(t*1.8)*.05}}});perg(A,'COMO FICOU?',t,e)}},
{quem:'jaja',fala:'Eu fiquei bem largo!',min:3.4,sons:[['plim',.9],['boing',1.6],['boing',2.2],['boing',2.8]],desenha(A,t,e){const d=t>1.3;sala(A,t+22,{i:1,1:{n:'jaja',k:1,w:.05,op:{t:t+2,boca:e.boca,olharX:e.falando?0:.8,braco:d?[-.4+S(t*10)*.4,-.4-S(t*10)*.4]:-.5,giro:d?S(t*10)*.09:0,pulo:d?abs(S(t*5.2))*24:0,emocao:d&&!e.falando?'rindo':'feliz'}}});diz(A,'LARGO!',t,.8,'#ffcf7a',190)}},
// 3. trocam de espelho: quem muda é o espelho
{quem:'fuba',fala:'O espelho muda, e a gente continua igual!',min:4.3,sons:[['vup',.1],['boing',.5],['boing',2.6],['plim',3.2]],desenha(A,t,e){parque(A,t+26,540);const ma={x:285,w:380,top:560,bot:1120,k:'#ff9f43',l:'#ffd08a',r:80},mb={x:800,w:310,top:560,bot:1120,k:'#9b6bea',l:'#c7a6ff',r:60},k=boing(t,.3),w=dec(t,.3),p=i=>t>2.5?abs(S((t-2.5)*5.2+i*.5))*30:0;
 const f={t:t+1,boca:e.boca,braco:-.45+S(t*6)*.25,pulo:p(0),emocao:t>2.8&&!e.falando?'rindo':'feliz'},j={t:t+2,braco:-.45-S(t*6)*.25,pulo:p(1),emocao:t>2.8&&!e.falando?'rindo':'feliz'};
 espelho(A,ma,t,{...DEF[1](k),kx:lp(1,1.38,k),w},eu('fuba',.58,{...f,vira:true}));moldura(A,ma,t);espelho(A,mb,t,{kx:lp(1,.7,k),ky:lp(1,1.45,k),w},eu('jaja',.52,{...j,vira:true}));moldura(A,mb,t);A.personagem('fuba',285,1690,.72,f);A.personagem('jaja',770,1690,.72,j)}},
// 4. Pipa: de cabeça para baixo
{quem:'pipa',fala:'Agora eu também quero olhar!',min:3.6,sons:[['tum',.2],['tum',.5],['tum',.8],['vup',1.75],['boing',1.95]],desenha(A,t,e){const q=su(t/1.05),u=t>1.95&&t<2.45?S((t-1.95)/.5*PI):0;sala(A,t+31,{cam:1080+1080*q,2:{n:'pipa',k:su((t-1.7)/.4),w:dec(t,1.95)*.8*(t>1.95),op:{t:t+.3,boca:e.boca,andar:t<1.1,olharX:1,emocao:t>1.9?'surpreso':'feliz',braco:t>1.95?-.4:.6,pulo:u*45}}})}},
{quem:'narrador',fala:'E a Pipa, como ela ficou?',pausa:2.9,sons:[['pop',.1]],desenha(A,t,e){sala(A,t+35,{i:2,2:{n:'pipa',k:1,w:.04,op:{t:t+1,olharX:.9,olharY:S(t*1.6)*.4,braco:[.5,-.1+S(t*2.4)*.7],giro:S(t*1.9)*.13}}});perg(A,'COMO FICOU?',t,e)}},
{quem:'pipa',fala:'Eu fiquei de cabeça para baixo!',min:4,sons:[['plim',1.1],['boing',2.2],['boing',2.8],['boing',3.4]],desenha(A,t,e){const h=t>2;sala(A,t+40,{i:2,2:{n:'pipa',k:1,w:.04,op:{t:t+2,boca:e.boca,olharX:e.falando?0:.8,braco:-.4+S(t*9)*.35,pulo:h?abs(S((t-2)*5.2))*70:0,emocao:h&&!e.falando?'rindo':'feliz'}}});diz(A,'CABEÇA PARA BAIXO!',t,1,'#ffb5d0',150)}},
// 5. o último "espelho"
{quem:'jaja',fala:'Olhem, eu ganhei um bico enorme!',min:4,sons:[['tum',.2],['tum',.5],['tum',.8],['boing',1.4],['pop',2.6]],desenha(A,t,e){const q=su(t/1.05),b=t>1.3?[lp(.7,-.5,su((t-2.3)/.3)),.7]:.7,o=u=>({t:u+1,braco:u>1.3?[.7,lp(.7,-.75,su((u-2.4)/.3))]:.7,emocao:u>1.35&&u<2.2?'surpreso':'feliz',pulo:u>1.35&&u<1.8?S((u-1.35)/.45*PI)*36:0});
 sala(A,t+44,{cam:2160+1080*q,3:{n:'jaja',op:{...o(t),boca:e.boca,andar:t<1.1,olharX:.9},atras:A=>A.personagem('pipa',M[3].x,1470,.8,{...o(t-.16),vira:true,olharX:.7})}})}},
{quem:'narrador',fala:'Será que é um espelho mesmo?',pausa:3.2,sons:[['pop',.8],['pop',1.6],['pop',2.4],['pop',4]],desenha(A,t,e){const o=u=>({t:u+3,braco:imit(u),giro:S(u*3.9)*.06});sala(A,t+48,{i:3,3:{n:'jaja',op:{...o(t),olharX:.9},atras:A=>A.personagem('pipa',M[3].x,1470,.8,{...o(t-.2),vira:true,olharX:.7,emocao:'feliz'})}});perg(A,'É ESPELHO?',t,e,150)}},
{quem:'pipa',fala:'Surpresa! Eu estou do outro lado!',min:5,sons:[['vup',.35],['boing',.85],['pop',2.3],['plim',3.4]],desenha(A,t,e){const k=su((t-.3)/.6),d=t>2.6&&!e.falando,fr=t>.52,pp=A=>A.personagem('pipa',lp(M[3].x,665,k),lp(1470,1725,k),lp(.8,.84,k),{t:t+1,vira:true,boca:e.boca,olharX:.6,pulo:S(k*PI)*150+(d?abs(S(t*5.2))*24:0),braco:t<1?-.7:d?-.5+S(t*9)*.3:.2,emocao:d?'rindo':'feliz'}),f=su((t-1.9)/.6);
 sala(A,t+54,{i:3,3:{n:'jaja',x:lp(PX,180,k),op:{t,olharX:.8,olharY:.2,braco:t>.4?-.4:.6,emocao:t>.4&&t<1.9?'surpreso':d?'rindo':'feliz',pulo:t>.9&&t<1.4?S((t-.9)/.5*PI)*36:d?abs(S(t*5.2+.6))*24:0},
  atras:A=>{if(f>0){A.personagem('fuba',lp(1130,M[3].x+30,f),1462,.8,{t,andar:f<1,braco:f<1?.5:[-.6,-.6+S(t*9)*.3],emocao:d?'rindo':'feliz',olharX:-.4})}if(!fr)pp(A)},frente:A=>fr&&pp(A)}});diz(A,'FIM!',t,3.4,'#ffd23f',200)}}];
module.exports={titulo:'O espelho maluco do parque 🪞',
descricao:'No parque, cada espelho faz uma surpresa: um deixa comprido, outro deixa largo e outro vira tudo de cabeça para baixo. Diga em voz alta como cada amigo ficou! E o último espelho, será que é espelho mesmo? Passeie no parque sempre com um adulto por perto.\n#desenhoinfantil #opostos #turmadofubá',
capa:{texto:'COMO FICOU?',t:2.9},musica:{bpm:112,tom:62,melodia:[0,null,4,null,7,9,7,null,5,null,9,null,7,null,4,null,2,null,5,null,9,7,5,null,4,2,0,null,7,null,0,null],baixo:[0,0,5,0,2,7,0,7]},cenas};
