// O Eco da Caverna: o Jajá fala, o eco repete, até que o eco começa a responder diferente. É a Pipa! A criança brinca de ser o eco.
const L='#3b2a3f',PI=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs,CH=1500;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
// câmera: aproxima no ponto (fx,fy) sem mostrar a borda do cenário
function cam(A,z,fx,fy,fn){const c=A.c;c.save();c.translate(A.clamp(540-fx*z,1080-1080*z,0),A.clamp(960-fy*z,1920-1920*z,0));c.scale(z,z);fn();c.restore()}
const cristal=(A,x,y,w,h,rot,cor,luz)=>A.grupo(x,y,1,rot,()=>{A.poli([[-w/2,0],[-w/2,-h*.7],[0,-h],[w/2,-h*.7],[w/2,0]],cor,9);A.poli([[-w*.2,-8],[-w*.2,-h*.68],[0,-h*.88],[w*.02,-8]],luz,0)});
const arco=(c,w,h)=>{c.beginPath();c.moveTo(-w,6);c.lineTo(-w,-h*.55);c.bezierCurveTo(-w,-h*1.13,w,-h*1.13,w,-h*.55);c.lineTo(w,6);c.closePath()};
// caverna clara; origem no chão, no meio da boca. dentro(): desenho atrás dos cristais da frente
function caverna(A,x,y,s,t,o={}){const c=A.c;A.grupo(x,y,s,0,()=>{
 c.beginPath();c.moveTo(-440,8);c.bezierCurveTo(-480,-190,-420,-330,-385,-430);c.bezierCurveTo(-400,-610,-270,-690,-205,-730);c.bezierCurveTo(-130,-880,110,-890,190,-765);c.bezierCurveTo(320,-740,400,-600,385,-450);c.bezierCurveTo(450,-330,480,-170,440,8);c.closePath();
 c.fillStyle='#b99aec';c.fill();c.strokeStyle=L;c.lineWidth=11;c.lineJoin='round';c.stroke();
 for(const[a,b,r,q]of[[-350,-250,42,60],[355,-240,40,66],[-285,-560,44,34],[250,-640,48,34],[0,-790,70,30],[-355,-70,38,30],[365,-60,36,28]])A.elipse(a,b,r,q,'#cdb4f5',0);
 // musgo e flores em cima
 c.beginPath();c.moveTo(-212,-722);c.bezierCurveTo(-130,-895,115,-900,196,-762);c.quadraticCurveTo(150,-735,118,-775);c.quadraticCurveTo(75,-735,35,-782);c.quadraticCurveTo(-15,-740,-60,-778);c.quadraticCurveTo(-110,-725,-140,-758);c.quadraticCurveTo(-180,-705,-212,-722);c.closePath();c.fillStyle='#74cf66';c.fill();c.lineWidth=9;c.stroke();
 for(const[a,b,k]of[[-120,-815,'#ff8fb0'],[5,-838,'#ffd23f'],[120,-808,'#fff']]){for(let i=0;i<5;i++)A.circulo(a+cos(i*1.257+t*.4)*17,b+sin(i*1.257+t*.4)*17,13,k,0);A.circulo(a,b,10,'#ff9f2e',0)}
 // interior claro
 arco(c,238,610);const g=c.createLinearGradient(0,-600,0,0);g.addColorStop(0,'#ffd0ea');g.addColorStop(.5,'#fff0b8');g.addColorStop(1,'#ffdf8d');c.fillStyle=g;c.fill();c.save();c.clip();
 for(let i=0;i<4;i++){c.beginPath();c.arc(0,-250,110+((i*62+t*22)%248),0,2*PI);c.globalAlpha=.4;c.strokeStyle='#fff';c.lineWidth=14;c.stroke();c.globalAlpha=1}
 cristal(A,-165,-10,62,250,-.1,'#7fdcf5','#d5f8ff');cristal(A,170,-10,66,280,.09,'#ff9cc4','#ffd9e8');cristal(A,95,-10,52,170,.02,'#8fe39a','#d8fbd9');
 for(const[a,b]of[[-150,70],[-50,110],[55,85],[150,120]]){A.linha([[a,-620],[a,-590+b+sin(t*2+a)*8]],'#c79a5a',6);A.estrela(a,-575+b+sin(t*2+a)*8,27,['#ffd23f','#ff9f2e'][abs(a)>100?0:1],sin(t*2+a)*.2)}
 o.dentro&&o.dentro();
 A.elipse(0,25,300,60,'#f3c46f',0);c.restore();arco(c,238,610);c.strokeStyle=L;c.lineWidth=11;c.stroke();
 // cristais da frente: escondem quem está dentro
 if(o.frente!==false){cristal(A,-70,20,120,150,-.12,'#6fd3f2','#d5f8ff');cristal(A,75,20,130,165,.1,'#ff8fbd','#ffd9e8');cristal(A,0,28,130,195,0,'#ffc93c','#fff0b0')}
 cristal(A,-262,20,70,140,-.2,'#8fe39a','#d8fbd9');cristal(A,268,20,70,150,.2,'#9db8ff','#dfe8ff')})}
const chao=(A,t)=>{A.fundo('campo',t);A.elipse(620,CH+40,620,85,'#eed29a',0)};
// ondas de som de (x0,y0) até (x1,y1), k 0..1
function ondas(A,x0,y0,x1,y1,k,cor){const c=A.c,a=Math.atan2(y1-y0,x1-x0);for(let i=0;i<4;i++){const q=k*1.35-i*.1;if(q<=0||q>=1)continue;c.save();c.globalAlpha=sin(q*PI);c.translate(A.lerp(x0,x1,q),A.lerp(y0,y1,q));c.rotate(a);c.beginPath();c.arc(-70,0,95,-.62,.62);c.lineCap='round';c.strokeStyle=L;c.lineWidth=27;c.stroke();c.strokeStyle=cor;c.lineWidth=14;c.stroke();c.restore()}}
function banana(A,x,y,s,rot=0){A.grupo(x,y,s,rot,()=>{const c=A.c;c.beginPath();c.moveTo(-104,-62);c.quadraticCurveTo(-70,78,96,42);c.quadraticCurveTo(116,34,104,14);c.quadraticCurveTo(0,20,-68,-76);c.closePath();c.fillStyle='#ffdd3c';c.fill();c.strokeStyle=L;c.lineWidth=10;c.lineJoin='round';c.stroke();c.beginPath();c.moveTo(-72,-40);c.quadraticCurveTo(-20,34,76,30);c.strokeStyle='#e8b01e';c.lineWidth=8;c.lineCap='round';c.stroke();A.poli([[-108,-60],[-100,-100],[-78,-102],[-66,-74]],'#8a6a2c',8);A.circulo(103,28,10,'#8a6a2c',5)})}
function abacaxi(A,x,y,s,rot=0){A.grupo(x,y,s,rot,()=>{const c=A.c;for(const[a,h]of[[-.75,85],[.75,85],[-.38,115],[.38,115],[0,135]])A.grupo(0,-88,1,a,()=>{c.beginPath();c.moveTo(-22,8);c.quadraticCurveTo(-28,-h*.6,0,-h);c.quadraticCurveTo(28,-h*.6,22,8);c.closePath();c.fillStyle='#4fb257';c.fill();c.strokeStyle=L;c.lineWidth=8;c.lineJoin='round';c.stroke()});
 A.elipse(0,0,82,102,'#ffb52e',0);c.save();c.beginPath();c.ellipse(0,0,80,100,0,0,2*PI);c.clip();for(let i=-4;i<5;i++){A.linha([[i*44-110,-110],[i*44+110,110]],'#d98a1c',6);A.linha([[i*44+110,-110],[i*44-110,110]],'#d98a1c',6)}c.restore();A.elipse(0,0,82,102,null,10)})}
function pena(A,x,y,s,rot=0){A.grupo(x,y,s,rot,()=>{const c=A.c;c.beginPath();c.moveTo(0,80);c.bezierCurveTo(-60,40,-52,-60,8,-104);c.bezierCurveTo(56,-50,50,40,0,80);c.closePath();c.fillStyle='#4d568c';c.fill();c.strokeStyle=L;c.lineWidth=9;c.lineJoin='round';c.stroke();A.linha([[4,-70],[0,120]],'#fff',6);for(const y of[-30,5,40])A.linha([[1,y+14],[24,y-6]],'#7f89c4',6)})}
const balao=(A,x,y,r,fn)=>{A.circulo(x,y,r,'#fff',10);A.grupo(x,y,r/150,0,fn)};
const JX=225,JS=.85,BY=CH+20-392*JS,CX=725,CZ=.76,CY=CH-250; // boca do Jajá e centro da caverna
const jaja=(A,o)=>A.personagem('jaja',o.x??JX,CH+20,JS,{olharX:.9,...o});
const pipaDentro=(A,t,e,k,o={})=>()=>A.personagem('pipa',o.x||0,A.lerp(330,-25,k),.82,{t,boca:e.boca,...o});
const cenas=[
// 1. gancho: o OI! voa para dentro da caverna
{quem:'jaja',fala:'Oi, caverna! Eu sou o Jajá!',min:3.2,pausa:.5,sons:[['vup',.5],['plim',1.9]],desenha(A,t,e){chao(A,t);caverna(A,CX,CH,CZ,t);const k=cl((t-.45)/1.5),q=A.suave(k);
 jaja(A,{t,boca:e.boca,braco:[.3,-.8+sin(t*8)*.15],pulo:abs(sin(cl(t/.4)*PI))*50});ondas(A,JX+130,BY,CX,CY,k,'#a8f07a');ondas(A,JX+130,BY,CX,CY,cl((t-1.5)/1.4),'#a8f07a');
 if(k<1)A.texto('OI!',A.lerp(JX+130,CX,q),A.lerp(BY-60,CY,q)-sin(q*PI)*330,A.lerp(110,215,sin(q*PI))*A.quica(t/.5),'#a8f07a')}},
// 2. o OI! volta e empurra o Jajá
{quem:'pipa',fala:'Eu sou o Jajá!',min:3.3,pausa:.6,sons:[['vup',.2],['boing',1.65],['pop',2.1]],desenha(A,t,e){chao(A,t);caverna(A,CX,CH,CZ,t);const k=cl((t-.15)/1.5),q=k*k,f=t-1.65,b=f>0?Math.exp(-f*2.2):0;
 jaja(A,{t,x:JX-(f>0?45*sin(cl(f/.7)*PI):0),giro:f>0?-.22*sin(f*13)*b:0,pulo:f>0?90*sin(cl(f/.45)*PI):0,emocao:'surpreso',braco:f>0?-.9:.4});
 ondas(A,CX,CY,JX+150,BY,k,'#ffb3dc');ondas(A,CX,CY,JX+150,BY,cl((t-1.3)/1.4),'#ffb3dc');
 if(k<1)A.texto('JAJÁ!',A.lerp(CX,JX+340,q),A.lerp(CY,BY-40,q)-sin(q*PI)*330,A.lerp(80,190,sin(k*PI*.8)),'#ffb3dc');else if(f<1){for(let i=0;i<6;i++){const a=i*1.05,r=70+f*190;A.c.globalAlpha=1-cl(f);A.estrela(JX+150+cos(a)*r,BY-90+sin(a)*r,30,'#ffd23f',f*4);A.c.globalAlpha=1}}}},
// 3. que legal
{quem:'jaja',fala:'Que legal! O eco repete tudo!',min:2.7,sons:[['boing',.1],['boing',1.1]],desenha(A,t,e){cam(A,1.1,900,1250,()=>{chao(A,t);caverna(A,CX,CH,CZ,t);A.personagem('jaja',360,CH+110,1.02,{t,boca:e.boca,braco:-1+sin(t*10)*.25,pulo:abs(sin(t*3))*80,olharX:.2})})}},
// 4. a criança é o eco
{quem:'jaja',fala:'Agora é a sua vez! Repete: banana amarela!',pausa:3.3,sons:[['pop',2.3],['plim',5]],desenha(A,t,e){A.fundo('liso',t,'#8fdcc9');const m=A.quica((t-2.2)/.6),fala=!e.falando&&t>1.5;
 if(m>0)balao(A,540,690,A.clamp(195*m*(fala?1+abs(sin(t*4.2))*.09:1),1,230),()=>banana(A,0,10,1.05,sin(t*4)*.16));
 A.personagem('jaja',540,1630,1.05,{t,boca:e.boca,braco:fala?[.5,-.72+sin(t*3)*.08]:[-.4+sin(t*6)*.3,-.4-sin(t*6)*.3],olharX:0,giro:fala?.05:0});
 if(fala)A.texto('SUA VEZ!',540,390,160*(1+sin(t*5)*.03),'#ffd23f')}},
// 5. banana entra
{quem:'jaja',fala:'Eu gosto muito de banana!',min:3,pausa:.5,sons:[['pop',.2],['vup',1.3]],desenha(A,t,e){chao(A,t);caverna(A,CX,CH,CZ,t);const k=A.suave((t-1.2)/1.3);jaja(A,{t,boca:e.boca,braco:[.4,-.7]});ondas(A,JX+130,BY,CX,CY,cl((t-.9)/1.6),'#a8f07a');
 if(k<1)balao(A,A.lerp(JX+190,CX,k),A.lerp(BY-370,CY,k)-sin(k*PI)*120,120*A.quica(t/.5)*(1-k*.75)+.1,()=>banana(A,0,8,1,sin(t*5)*.15))}},
// 6. sai abacaxi, que pousa no chão ao lado do Jajá
{quem:'pipa',fala:'Eu gosto muito de abacaxi!',min:3.6,pausa:.7,sons:[['vup',.9],['boing',2.35],['pop',2.75]],desenha(A,t,e){chao(A,t);caverna(A,CX,CH,CZ,t);const k=cl((t-.85)/1.5),f=t-2.35,am=f>0?sin(f*16)*Math.exp(-f*3.5):0,q=(a,d,h)=>f>a&&f<a+d?h*4*((f-a)/d)*(1-(f-a)/d):0,h=q(0,.4,80)+q(.4,.25,25),px=475,py=CH-15;
 jaja(A,{t,emocao:t>.6?'surpreso':'feliz',olharY:f>-.3?.7:t>.9?-.6:0,olharX:.9,pulo:q(0,.35,30),braco:f>0?[-.5,-.5]:.5});ondas(A,CX,CY,JX+170,BY,cl(t/1.7),'#ffb3dc');
 if(t>.8){if(f>0){A.c.save();A.c.globalAlpha=.2;A.elipse(px,py+88,75,14,'#000',0);A.c.restore()}abacaxi(A,A.lerp(CX,px,k),A.lerp(CY,py,k)-sin(k*PI)*430-h,A.lerp(.3,.85,k),k<1?-k*2*PI:am*.18)}}},
// 7. não falei abacaxi
{quem:'jaja',fala:'Mas eu não falei abacaxi!',min:3,sons:[['boing',.2]],desenha(A,t,e){A.fundo('liso',t,'#ffc48a');A.personagem('jaja',355,1660,1.2,{t,boca:e.boca,emocao:e.boca>.1?'feliz':'surpreso',olharX:.9,olharY:.4,giro:sin(t*5)*.03,braco:[-.5+sin(t*7)*.2,-.1+sin(t*7)*.12]});
 A.c.save();A.c.globalAlpha=.18;A.elipse(800,1664,140,22,'#000',0);A.c.restore();abacaxi(A,800,1500,1.6,sin(t*5)*.05)}},
// 8 e 9. barriga e bico
{quem:'jaja',fala:'Eu tenho uma barriga redonda!',min:2.8,sons:[['tum',1.4],['tum',1.8],['tum',2.2]],desenha(A,t,e){chao(A,t);caverna(A,CX,CH,CZ,t);const b=t>1.3?abs(sin((t-1.4)*PI/.4)):0;ondas(A,JX+130,BY,CX,CY,cl((t-.5)/1.8),'#a8f07a');jaja(A,{t,boca:e.boca,braco:t>1.3?[.9,-.6]:[.4,-.6],giro:-.06,pulo:b*28})}},
{quem:'pipa',fala:'Eu tenho um bico laranja!',min:3.4,pausa:.9,sons:[['vup',1.1],['plim',1.6]],desenha(A,t,e){cam(A,A.lerp(1,1.04,A.suave(t/3)),900,1250,()=>{chao(A,t);caverna(A,CX,CH,CZ,t);const k=cl((t-1)/2.4);ondas(A,CX,CY,JX+170,BY,cl(t/1.7),'#ffb3dc');jaja(A,{t,emocao:'surpreso',olharY:t>1?-.5:0,braco:t>1?[.6,-.3]:.5});
 if(t>.95)pena(A,A.lerp(CX-60,430,k)+sin(t*4)*35*k,A.lerp(CY,1010,k)-sin(k*PI)*260,A.lerp(.4,1,cl(k*2)),sin(t*3.2)*.5)})}},
// 10. pergunta
{quem:'jaja',fala:'Quem tem bico laranja? Você já sabe?',pausa:3.4,sons:[['pop',.2]],desenha(A,t,e){A.fundo('campo',t);caverna(A,540,1390,1.02,t);A.personagem('jaja',285,1690,.95,{t,boca:e.boca,olharX:e.falando?0:.8,olharY:e.falando?0:-.6,braco:[.5,-.55+sin(t*3)*.12]});pena(A,560+sin(t*2)*40,1230+cos(t*2.6)*18,1,sin(t*2)*.35+.2);
 if(!e.falando&&t>1)A.texto('QUEM É?',540,390,170*(1+sin(t*5)*.03),'#ffd23f')}},
// 11. revelação
{quem:'pipa',fala:'Surpresa! Sou eu, a Pipa!',min:3.6,pausa:.7,sons:[['boing',.1],['plim',.3],['boing',1.6]],desenha(A,t,e){cam(A,1.1,900,1220,()=>{chao(A,t);A.confete(t,46);const k=A.quica(t/.7);caverna(A,CX,CH,CZ,t,{dentro:pipaDentro(A,t,e,k,{braco:-1.05+sin(t*9)*.25,pulo:t>1?abs(sin(t*5))*35:0,olharX:-.3})});jaja(A,{x:300,t,emocao:'surpreso',braco:-.9,pulo:70*sin(cl(t/.5)*PI)})})}},
// 12. criança de novo
{quem:'pipa',fala:'Repete com a gente: tchau, caverna!',pausa:3.2,sons:[['pop',.1]],desenha(A,t,e){chao(A,t);caverna(A,540,CH-60,1,t);const v=!e.falando&&t>1,b=-1+sin(t*9)*.3;A.personagem('jaja',300,CH+120,.98,{t:t+1,boca:0,emocao:v?'rindo':'feliz',braco:[b,.5],olharX:v?0:.6});A.personagem('pipa',775,CH+120,.98,{t,boca:e.boca,braco:[.5,b],olharX:v?0:-.2});
 if(v)A.texto('TCHAU!',540,390,190*(1+sin(t*5)*.03),'#ffd23f')}},
// 13. outro eco: agora é o Fubá
{quem:'fuba',fala:'Tchau, turma! Até amanhã!',min:5.2,sons:[['vup',.2],['boing',2.3],['plim',2.5]],desenha(A,t,e){chao(A,t);const f=t>2.2;if(t>2.9)A.confete(t,34);const k=A.quica((t-2.2)/.7);
 caverna(A,540,CH-60,1,t,{dentro:()=>k>0&&A.personagem('fuba',0,A.lerp(330,-85,k),.72,{t,emocao:t>3?'rindo':'feliz',braco:-1+sin(t*8)*.25})});ondas(A,540,1080,270,1330,cl(t/1.9),'#ffd9a0');
 A.personagem('jaja',185,CH+130,.86,{t:t+1,emocao:t>3?'rindo':'surpreso',olharX:.9,olharY:-.4,braco:t>3?-.8+sin(t*9)*.2:f?-.6:.4,pulo:f?60*sin(cl((t-2.2)/.5)*PI):0});A.personagem('pipa',870,CH+130,.86,{t,vira:true,emocao:t>3?'rindo':'surpreso',olharX:.9,olharY:-.4,braco:t>3?-.8+sin(t*9+1)*.2:f?-.6:.4,pulo:f?60*sin(cl((t-2.3)/.5)*PI):0});
 if(t>3)A.texto('FIM!',540,390,200*A.quica((t-3)/.6),'#ffd23f')}}];
module.exports={titulo:'O Eco da Caverna Respondeu Errado! 🔊',
descricao:'O Jajá grita na entrada de uma caverna colorida e o eco repete tudo. Mas, de repente, o eco começa a responder coisas diferentes! Brinque de ser o eco e descubra quem está lá dentro.\n#desenhoinfantil #eco #jacare',
capa:{texto:'QUEM FALOU?',t:24.8},musica:{bpm:112,tom:62,melodia:[0,4,7,null,0,4,7,null,9,7,5,null,9,7,5,null,2,5,9,null,2,5,9,null,7,4,2,0,null,null,null,null],baixo:[0,0,5,5,7,7,0,0]},cenas};
