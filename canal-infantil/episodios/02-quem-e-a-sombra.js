// Adivinhação: sombras atrás do lençol. O Fubá sumiu e cada sombra pode ser ele.
const path=require('path'),M=path.join(__dirname,'../motor');const {createCanvas}=require(M+'/node_modules/@napi-rs/canvas'),{api,W,H}=require(M+'/desenho');
const L='#3b2a3f',X0=110,X1=970,Y0=530,Y1=1210,CX=540,CH=1170;// lençol e "chão" do bicho
const cam=createCanvas(W,H),cc=cam.getContext('2d'),AC=api(cc);
const pinta=(A,cor,lw=9)=>{const c=A.c;if(cor){c.fillStyle=cor;c.fill()}if(lw){c.strokeStyle=L;c.lineWidth=lw;c.lineJoin=c.lineCap='round';c.stroke()}};
const via=(A,cor,lw,d)=>{const c=A.c;c.beginPath();d(c);pinta(A,cor,lw)};
const olho=(A,x,y,r,rindo)=>{if(rindo){via(A,null,10,c=>c.arc(x,y+r*.3,r*.8,Math.PI,Math.PI*2));return}A.circulo(x,y,r,'#fff',7);A.circulo(x+r*.12,y,r*.6,L,0);A.circulo(x-r*.1,y-r*.24,r*.22,'#fff',0)};
const riso=(A,x,y,w,b)=>b>.08?via(A,'#a3324a',7,c=>{c.moveTo(x-w/2,y);c.quadraticCurveTo(x,y+8,x+w/2,y);c.quadraticCurveTo(x+w*.35,y+w*b,x,y+w*b);c.quadraticCurveTo(x-w*.35,y+w*b,x-w/2,y);c.closePath()}):via(A,null,9,c=>c.arc(x,y-w*.3,w*.55,Math.PI*.2,Math.PI*.8));
// bichos: origem no chão, centro
const tartaruga=(A,t,o={})=>{const k=o.corre?Math.sin(t*28)*26:Math.sin(t*3)*5,v='#8fd06a';
  via(A,v,9,c=>{c.moveTo(-205,-120);c.quadraticCurveTo(-275,-105,-300,-60);c.quadraticCurveTo(-240,-62,-190,-80);c.closePath()});
  A.grupo(-125,-100,1,k/60,()=>A.caixa(-45,0,90,100,34,v));A.grupo(105,-100,1,-k/60,()=>A.caixa(-45,0,90,100,34,v));
  const y=Math.sin(t*2)*6;via(A,v,9,c=>{c.moveTo(150,-90);c.quadraticCurveTo(230,-110,225,-230+y);c.lineTo(310,-215+y);c.quadraticCurveTo(320,-70,160,-55);c.closePath()});A.elipse(290,-285+y,92,80,v);A.elipse(285,-240+y,40,30,v,0);
  via(A,'#b9793f',9,c=>{c.moveTo(-225,-105);c.bezierCurveTo(-225,-420,205,-420,205,-105);c.closePath()});
  A.poli([[-60,-295],[40,-295],[80,-215],[40,-140],[-60,-140],[-100,-215]],'#dba35c',7);A.linha([[-60,-295],[-85,-328]],L,7);A.linha([[40,-295],[65,-328]],L,7);A.linha([[-100,-215],[-205,-215]],L,7);A.linha([[80,-215],[186,-215]],L,7);
  A.caixa(-245,-135,470,52,26,'#e8bd78');
  olho(A,315,-305+y,27,o.rindo);A.elipse(262,-262+y,20,13,'#ff9d9d',0);riso(A,325,-252+y,54,o.boca||0)};
const sapo=(A,t,o={})=>{const v='#58c26a',papo=o.papo||0;
  for(const l of[-1,1]){A.elipse(l*165,-95,88,78,v,9,l*.35);via(A,v,9,c=>{c.moveTo(l*90,-30);c.quadraticCurveTo(l*200,-62,l*275,-22);c.quadraticCurveTo(l*285,0,l*250,0);c.lineTo(l*110,0);c.closePath()})}
  A.elipse(0,-150,165,148,v);A.elipse(0,-125,108,108,'#e9f7b0',0);
  for(const l of[-1,1]){A.linha([[l*78,-120],[l*62,-22]],L,52);A.linha([[l*78,-120],[l*62,-22]],v,36);for(const d of[-24,0,24])A.circulo(l*62+d,-10,14,v,6)}
  A.circulo(-98,-390,64,v);A.circulo(98,-390,64,v);A.elipse(0,-300,205,118,v);A.elipse(0,-352,120,50,v,0);A.circulo(-98,-385,52,v,0);A.circulo(98,-385,52,v,0);
  olho(A,-98,-392,42,o.rindo);olho(A,98,-392,42,o.rindo);A.elipse(-14,-325,6,5,L,0);A.elipse(14,-325,6,5,L,0);A.elipse(-150,-285,26,17,'#ff9d9d',0);A.elipse(150,-285,26,17,'#ff9d9d',0);
  if(papo>.05){A.circulo(0,-215+papo*70,150*papo,'#ffc2d4');A.elipse(-55*papo,-260+papo*70,30*papo,18*papo,'#fff',0,-.6);via(A,null,10,c=>{c.moveTo(-105,-290);c.quadraticCurveTo(0,-262,105,-290)})}
  else riso(A,0,-275,150,(o.boca||0)*.6)};
const arara=(A,t,o={})=>{const r='#e8433f';
  via(A,'#2f7fd6',9,c=>{c.moveTo(-60,-150);c.lineTo(-215,120);c.lineTo(-165,128);c.lineTo(-145,95);c.lineTo(-118,135);c.lineTo(20,-90);c.closePath()});A.linha([[-40,-60],[-148,95]],L,6);
  A.linha([[-330,0],[330,0]],L,50);A.linha([[-330,0],[330,0]],'#a8714a',34);A.elipse(285,-42,44,19,'#6bc45c',7,-.6);
  via(A,r,9,c=>{c.moveTo(-70,-420);c.bezierCurveTo(-190,-300,-150,-40,-20,-22);c.bezierCurveTo(110,-20,130,-230,95,-400);c.closePath()});
  A.circulo(20,-440,118,r);via(A,r,0,c=>{c.moveTo(-74,-405);c.lineTo(115,-405);c.lineTo(100,-330);c.lineTo(-95,-330);c.closePath()});
  A.elipse(68,-440,66,62,'#fff',0);for(const y of[-408,-394])A.linha([[36,y],[84,y+4]],r,4);
  const b=(o.boca||0)*26;via(A,'#4a3a4f',8,c=>{c.moveTo(100,-412+b);c.quadraticCurveTo(150,-395+b,150,-372+b);c.quadraticCurveTo(110,-362+b,92,-390+b);c.closePath()});
  via(A,'#fff1d6',9,c=>{c.moveTo(98,-492);c.bezierCurveTo(205,-500,225,-400,178,-345);c.bezierCurveTo(170,-395,140,-412,96,-410);c.closePath()});
  olho(A,58,-455,28,o.rindo);
  const f=o.asa||0;A.grupo(-60,-330,1,f,()=>{via(A,'#2f7fd6',9,c=>{c.moveTo(-20,-10);c.bezierCurveTo(-120,60,-120,200,-60,270);c.bezierCurveTo(20,220,60,90,45,0);c.closePath()});via(A,'#ffd23f',8,c=>{c.moveTo(-22,-12);c.bezierCurveTo(-85,40,-95,85,-88,130);c.quadraticCurveTo(-10,150,40,95);c.quadraticCurveTo(52,40,45,0);c.closePath()});via(A,r,8,c=>{c.moveTo(-24,-14);c.quadraticCurveTo(-65,20,-75,60);c.quadraticCurveTo(-10,80,46,40);c.lineTo(45,-5);c.closePath()})});
  for(const x of[-20,45])for(const d of[-14,6])A.elipse(x+d,-6,11,22,'#6d5a66',6)};
const fubaB=(A,t,o={})=>A.personagem('fuba',0,0,1,{t,...o});
const B={tartaruga:[tartaruga,1.12,-30],sapo:[sapo,1.15,0],arara:[arara,.87,0,-95],fuba:[fubaB,.86,0,10]};
const bicho=(A,n,t,o={})=>{const [f,s,dx,dy=0]=B[n];A.grupo(CX+dx+(o.dx||0),CH+dy-(o.dy||0),s*(o.s||1),o.rot||0,()=>f(A,t,o))};
// varal + lençol; sobe = 0 fechado .. 1 recolhido
const palco=(A,t)=>{const c=A.c;A.fundo('quarto',t);const g=c.createLinearGradient(0,0,0,1400);g.addColorStop(0,'#a994e6');g.addColorStop(1,'#d9ccf7');c.fillStyle=g;c.fillRect(0,0,W,1400);for(let i=0;i<20;i++)A.circulo(70+(i%5)*235+((i/5|0)%2)*110,120+(i/5|0)*340,14,'#c4b3f2',0);A.caixa(X0,Y0,X1-X0,Y1-Y0,10,'#ffcf8f',0);A.caixa(-30,Y1-14,W+60,36,8,'#a86c40')};
const recorta=(A,fn)=>{const c=A.c;c.save();c.beginPath();c.rect(X0,Y0,X1-X0,Y1-Y0-12);c.clip();fn();c.restore()};
const lencol=(A,t,sobe)=>{const c=A.c,yb=A.lerp(Y1-6,Y0+30,sobe),n=8,w=(X1-X0)/n;c.beginPath();c.moveTo(X0,Y0);c.lineTo(X1,Y0);c.lineTo(X1,yb);for(let i=n;i>0;i--)c.quadraticCurveTo(X0+(i-.5)*w,yb+22+Math.sin(t*2+i)*6,X0+(i-1)*w,yb);c.closePath();c.fillStyle='#fff8e6';c.fill();
  if(sobe<.02){c.save();c.clip();const g=c.createRadialGradient(CX,880,60,CX,880,520);g.addColorStop(0,'#fff3a8');g.addColorStop(.7,'#ffe58f');g.addColorStop(1,'#fff8e6');c.fillStyle=g;c.fillRect(X0,Y0,X1-X0,Y1-Y0+40);c.restore()}};
const contorno=(A,t,sobe)=>{const c=A.c,yb=A.lerp(Y1-6,Y0+30,sobe),n=8,w=(X1-X0)/n;c.beginPath();c.moveTo(X0,Y0);c.lineTo(X1,Y0);c.lineTo(X1,yb);for(let i=n;i>0;i--)c.quadraticCurveTo(X0+(i-.5)*w,yb+22+Math.sin(t*2+i)*6,X0+(i-1)*w,yb);c.closePath();c.strokeStyle=L;c.lineWidth=9;c.lineJoin='round';c.stroke();
  A.linha([[0,Y0-18],[X0,Y0],[X1,Y0],[W,Y0-18]],L,9);for(let i=0;i<5;i++)A.caixa(X0+40+i*190-10,Y0-28,24,56,8,['#ff5d73','#3ec1f3','#6bd66b','#b07cf7','#ffd23f'][i],6)};
const silhueta=(A,n,t,o)=>{cc.clearRect(0,0,W,H);cc.globalCompositeOperation='source-over';bicho(AC,n,t,o);cc.globalCompositeOperation='source-in';cc.fillStyle='#4b3a63';cc.fillRect(0,0,W,H);cc.globalCompositeOperation='source-over';A.c.drawImage(cam,0,0)};
const dupla=(A,t,j={},p={})=>{A.personagem('jaja',225,1740,.74,{t,...j});A.personagem('pipa',850,1740,.74,{t,...p})};
const OLHA=[{olharX:.7,olharY:-.9},{olharX:-.7,olharY:-.9}];
// pergunta: bicho em sombra; revela: lençol sobe em 0,45 s
const pergunta=(n,quem,mexe=()=>({}))=>(A,t,e)=>{palco(A,t);lencol(A,t,0);recorta(A,()=>silhueta(A,n,t,mexe(t)));contorno(A,t,0);const f={boca:e.boca};dupla(A,t,{...OLHA[0],...(quem==='jaja'?f:{}),braco:[.7,-.5]},{...OLHA[1],...(quem==='pipa'?f:{}),braco:[-.5,.7]});A.texto('QUEM É?',540,380,165+(e.falando?0:Math.sin(t*6)*9),'#ffd23f')};
const revela=(n,rotulo,cor,mexe,j,p,extra)=>(A,t,e)=>{palco(A,t);if(extra)extra(A,t,e);const s=A.suave(t/.45),b=()=>bicho(A,n,t,mexe(t,e,A));if(s<1)b();lencol(A,t,Math.max(s,.021));contorno(A,t,s);if(s===1)b();dupla(A,t,{...OLHA[0],...j(t,e)},{...OLHA[1],...p(t,e)});if(rotulo)A.texto(rotulo,540,380,145*A.quica((t-.1)/.6),cor)};
const papo=t=>t<1.1?0:t<2?(t-1.1)/.9:t<3?1:0,voa=t=>t<1.5?0:t<3?Math.sin((t-1.5)/1.5*Math.PI/2)*105:t<3.3?105*(1-((t-3)/.3)**2):0;
const passa=t=>{const u=t-1.6;if(u<0)return{};if(u<.5)return{dx:u*u*4*1100,corre:1};if(u<1.1)return{dx:-1500,corre:1};if(u<1.8)return{dx:-1100*(1-(u-1.1)/.7),corre:1};return{rindo:1}};
module.exports={titulo:'Quem é a Sombra? | Adivinhe os bichos com a Turma do Fubá',descricao:'O Fubá sumiu! Será que ele está atrás do lençol? Olhe a sombra e adivinhe qual é o bicho.',capa:{texto:'',t:6},musica:{bpm:100,tom:62,melodia:[0,null,3,null,7,null,3,5,7,null,5,3,2,null,0,null],baixo:[0,0,5,7]},cenas:[
{quem:'jaja',fala:'Cadê o Fubá? Olha só, uma sombra!',pausa:.3,sons:[['vup',0],['pop',1.6]],desenha(A,t,e){palco(A,t);lencol(A,t,0);recorta(A,()=>silhueta(A,'tartaruga',t,{dx:A.lerp(-900,0,A.suave(t/1.5))}));contorno(A,t,0);dupla(A,t,{...OLHA[0],boca:e.boca,braco:[.7,-.9],emocao:t<1?'surpreso':'feliz'},{...OLHA[1],emocao:'surpreso',braco:-.6})}},
{quem:'pipa',fala:'Ela tem casco e anda devagar. Você sabe quem é?',pausa:3,sons:[['boing',.1]],desenha:pergunta('tartaruga','pipa',t=>({rot:Math.sin(t*3)*.025}))},
{quem:'narrador',fala:'É a tartaruga! Quem disse que eu sou devagar?',min:4.1,pausa:.8,sons:[['plim',.1],['vup',1.6],['vup',2.7],['boing',3.4]],desenha:revela('tartaruga','TARTARUGA','#a8f07a',(t,e)=>({boca:e.boca,...passa(t)}),t=>({emocao:t>1.6?'surpreso':'rindo',giro:t>1.7&&t<3.2?Math.sin(t*14)*.08:0,braco:-.4}),t=>({emocao:t>1.6?'surpreso':'rindo',giro:t>1.8&&t<3.2?Math.sin(t*14+1)*.08:0,braco:-.4}),(A,t)=>{const u=t-1.6;if(u>0&&u<.9)for(let i=0;i<6;i++){A.c.save();A.c.globalAlpha*=1-u/.9;A.circulo(330+i*75,1150-(i%3)*28-u*50,34+u*30,'#fff',6);A.c.restore()}})},
{quem:'jaja',fala:'Outra sombra! Ela pula e tem olhos grandes. Você sabe quem é?',pausa:3,sons:[['boing',.4],['boing',2]],desenha:pergunta('sapo','jaja',t=>{const h=Math.abs(Math.sin(t*2.6));return{dy:h*85,s:.98}})},
{quem:'narrador',fala:'É o sapo! Olha o tamanho do meu papo!',min:4.1,pausa:.8,sons:[['plim',.1],['vup',1.3],['pop',3],['boing',3.3]],desenha:revela('sapo','SAPO','#a8f07a',(t,e)=>({boca:e.boca,papo:papo(t),dy:voa(t),rot:t>1.5&&t<3?Math.sin(t*5)*.07:0,rindo:t>3.3}),t=>({emocao:t<1.3||t>3.2?'rindo':'surpreso'}),t=>({emocao:t<1.3||t>3.2?'rindo':'surpreso'}))},
{quem:'pipa',fala:'Essa tem asas e um bico torto. Você sabe quem é?',pausa:3,sons:[['pop',.2]],desenha:pergunta('arara','pipa',t=>({asa:.25+Math.sin(t*7)*.25,rot:Math.sin(t*2)*.03}))},
{quem:'narrador',fala:'É a dona arara! Eu repito tudo!',min:2.2,sons:[['plim',.1]],desenha:revela('arara','ARARA','#ff8a7a',(t,e)=>({boca:e.boca,asa:.2+Math.sin(t*8)*.2}),()=>({emocao:'rindo'}),()=>({emocao:'rindo'}))},
{quem:'pipa',fala:'Cadê o Fubá?',pausa:.1,desenha(A,t,e){revela('arara','','#fff',()=>({}),()=>({}),(t,e)=>({boca:e.boca,braco:[-.6,.7]}))(A,t+1,e)}},
{quem:'narrador',fala:'Cadê o Fubá?',pausa:.3,desenha(A,t,e){revela('arara','','#fff',(t,e)=>({boca:e.boca,asa:.9+Math.sin(t*9)*.2,rot:-.06}),()=>({emocao:'rindo'}),()=>({emocao:'surpreso'}))(A,t+1,e)}},
{quem:'jaja',fala:'Essa tem uma laranja na cabeça! Você sabe quem é?',pausa:3,sons:[['boing',.2]],desenha:pergunta('fuba','jaja',t=>({braco:-.6+Math.sin(t*5)*.3,giro:Math.sin(t*3)*.05}))},
{quem:'fuba',fala:'Sou eu! Eu estava procurando vocês!',pausa:1.4,sons:[['plim',.1],['pop',.5]],desenha:revela('fuba','FUBÁ','#ffd23f',(t,e)=>({boca:e.boca,braco:-1+Math.sin(t*8)*.25}),t=>({emocao:'rindo',braco:-.9,pulo:Math.abs(Math.sin(t*6))*45}),t=>({emocao:'rindo',braco:-.9,pulo:Math.abs(Math.cos(t*6))*45}),(A,t)=>A.confete(t))}]};
