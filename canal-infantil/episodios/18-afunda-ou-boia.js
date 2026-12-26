// Afunda ou boia? Pedra e colher de metal afundam; folha e maçã boiam. O patinho volta sempre.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const CX=540,NA=1160,FU=1352; // centro da bacia, nível da água, fundo
const onda=(x,t,f=1)=>NA+S(x/62+t*2.6)*5*f;
// ---- objetos (origem no centro)
const pedra=(A,s=1)=>A.grupo(0,0,s,0,()=>{A.poli([[-92,40],[-80,-18],[-38,-56],[24,-60],[74,-28],[94,28],[70,56],[-66,58]],'#9a97ab',18);A.poli([[-92,40],[-80,-18],[-38,-56],[24,-60],[74,-28],[94,28],[70,56],[-66,58]],'#9a97ab',0);A.poli([[-60,-14],[-30,-40],[18,-44],[34,-24],[-14,-10]],'#c3c0d0',0);A.circulo(40,14,8,'#7b788e',0);A.circulo(-30,26,10,'#7b788e',0);A.circulo(8,34,6,'#7b788e',0)});
const folha=(A,s=1)=>A.grupo(0,0,s,0,()=>{const c=A.c;c.beginPath();c.moveTo(-118,8);c.bezierCurveTo(-70,-66,50,-66,118,0);c.bezierCurveTo(50,56,-70,56,-118,8);c.closePath();c.fillStyle='#58b84b';c.fill();c.strokeStyle=L;c.lineWidth=9;c.lineJoin='round';c.stroke();A.linha([[-160,16],[-118,8],[80,-1]],'#2f7d38',9);for(const x of[-60,-10,40]){A.linha([[x,4],[x+28,-26]],'#2f7d38',6);A.linha([[x,4],[x+28,28]],'#2f7d38',6)}});
const maca=(A,s=1)=>A.grupo(0,0,s,0,()=>{const c=A.c;A.linha([[2,-62],[12,-104]],L,18);A.linha([[2,-62],[12,-104]],'#8a5a3a',8);A.elipse(48,-92,36,17,'#58b84b',7,-.4);c.beginPath();c.moveTo(0,-60);c.bezierCurveTo(40,-92,100,-72,98,-4);c.bezierCurveTo(96,56,48,92,0,78);c.bezierCurveTo(-48,92,-96,56,-98,-4);c.bezierCurveTo(-100,-72,-40,-92,0,-60);c.closePath();c.fillStyle='#f0485a';c.fill();c.strokeStyle=L;c.lineWidth=10;c.lineJoin='round';c.stroke();A.elipse(-56,-24,13,26,'rgba(255,255,255,.65)',0,.35)});
const colher=(A,s=1)=>A.grupo(0,0,s,0,()=>{A.caixa(-30,-11,165,22,11,'#cfd6e2',8);A.elipse(-78,0,62,38,'#cfd6e2',9);A.elipse(-78,3,42,22,'#a7b1c4',0);A.elipse(-92,-8,14,7,'#fff',0,-.3);A.linha([[10,-3],[105,-3]],'#fff',5)});
const OBJ={pedra,folha,maca,colher};
// patinho: origem na linha d'água
const pato=(A,x,y,s,rot=0,o={})=>A.grupo(x,y,[o.vira?-s:s,s],rot,()=>{const c=A.c;c.beginPath();c.moveTo(-108,-52);c.quadraticCurveTo(-70,-24,-20,-34);c.lineTo(78,-20);c.quadraticCurveTo(98,58,10,62);c.quadraticCurveTo(-96,62,-108,-52);c.closePath();c.fillStyle='#ffd83d';c.fill();c.strokeStyle=L;c.lineWidth=10;c.lineJoin='round';c.stroke();
 A.elipse(-22,12,46,26,'#ffc21f',8,.15);A.circulo(44,-84,66,'#ffd83d',10);A.elipse(48,-24,56,16,'#ff5d73',8);A.poli([[98,-96],[150,-84],[142,-62],[96,-60]],'#ff8a2b',8);A.linha([[104,-77],[138,-73]],L,6);
 if(o.pisca){c.beginPath();c.arc(62,-94,13,PI,PI*2);c.strokeStyle=L;c.lineWidth=9;c.lineCap='round';c.stroke()}else{A.circulo(62,-98,15,L,0);A.circulo(57,-103,5,'#fff',0)}A.elipse(32,-66,13,8,'#ff9d9d',0)});
// braço comprido por cima do braço do personagem (mesmo ombro do motor)
const OMB={fuba:[130,235,'#c98a55'],jaja:[112,240,'#5fcb62'],pipa:[120,250,'#4d568c']};
const ombro=(n,x,y,s,l)=>[x+l*OMB[n][0]*s,y-OMB[n][1]*s];
const angulo=(n,x,y,s,l,tx,ty)=>{const[a,b]=ombro(n,x,y,s,l);return Math.atan2(ty-b,(tx-a)*l)};
const alcance=(A,n,x,y,s,l,tx,ty)=>{const[a,b]=ombro(n,x,y,s,l),cor=OMB[n][2];A.linha([[a,b],[tx,ty]],L,54*s+16);A.linha([[a,b],[tx,ty]],cor,54*s-2);A.circulo(tx,ty,31*s,cor,0)};
// ---- cenário: quintal, turma, mesa e bacia de vidro
const LUG={jaja:[190,1130],fuba:[540,1115],pipa:[862,1130]},E=.8;
const gente=(A,t,o={})=>{for(const n of['jaja','pipa','fuba']){const[x,y]=LUG[n];A.personagem(n,x,y,E,{t:t+n.length*.3+(n==='jaja'?.9:0),boca:o.quem===n?o.boca:0,emocao:'feliz',braco:.35,olharX:(540-x)/420,olharY:.75,...(o.todos||{}),...(o[n]||{})})}};
const mesa=(A)=>{const c=A.c;A.caixa(70,1600,56,220,12,'#a86c40',9);A.caixa(954,1600,56,220,12,'#a86c40',9);A.caixa(-30,1062,1140,390,30,'#ffe9c9',10);
 c.beginPath();c.moveTo(-30,1440);for(let i=0;i<8;i++){const x=-30+i*142.5;c.quadraticCurveTo(x+71,1700,x+142.5,1610)}c.lineTo(1110,1440);c.closePath();c.fillStyle='#ff8fa3';c.fill();c.strokeStyle=L;c.lineWidth=10;c.lineJoin='round';c.stroke();
 for(let i=0;i<7;i++)A.circulo(60+i*160,1530+(i%2)*46,22,'#fff',0);A.linha([[-30,1446],[1110,1446]],L,10)};
const forma=(c,m=0)=>{c.beginPath();c.moveTo(CX-410+m,1100);c.quadraticCurveTo(CX-390+m,1385-m,CX-270,1385-m);c.lineTo(CX+270,1385-m);c.quadraticCurveTo(CX+390-m,1385-m,CX+410-m,1100)};
const bacia=(A,t,dentro,f=1)=>{const c=A.c;c.save();c.globalAlpha=.16;A.elipse(CX,1392,350,24,'#000',0);c.restore();
 forma(c);c.closePath();c.fillStyle='rgba(214,246,255,.75)';c.fill();
 const agua=cor=>{c.save();forma(c,6);c.closePath();c.clip();c.beginPath();c.moveTo(0,1400);for(let x=100;x<=980;x+=20)c.lineTo(x,onda(x,t,f));c.lineTo(980,1400);c.closePath();c.fillStyle=cor;c.fill();c.restore()};
 agua('#7fd6f5');dentro&&dentro();agua('rgba(67,176,230,.36)');
 c.save();forma(c,6);c.closePath();c.clip();c.beginPath();for(let x=100;x<=980;x+=20)c.lineTo(x,onda(x,t,f));c.strokeStyle='#e9fbff';c.lineWidth=9;c.stroke();c.restore();
 forma(c);c.strokeStyle=L;c.lineWidth=11;c.lineCap='round';c.stroke();A.linha([[CX-368,1190],[CX-340,1290]],'rgba(255,255,255,.9)',14);
 for(const l of[-1,1])A.caixa(CX+l*410-32,1086,64,24,12,'#bfeaf7',9)};
const pinga=(A,x,t0,t,n=9,f=1)=>{const u=t-t0;if(u<0||u>.9)return;for(let i=0;i<n;i++){const v=(i-(n-1)/2)/n,px=x+v*620*u*f,py=NA-(560+((i*37)%5)*70)*f*u+1500*u*u*.9;if(py<NA+10)A.elipse(px,py,10,15,'#7fd6f5',6)}};
const bolhas=(A,x,t0,t)=>{const u=t-t0;if(u<0||u>1.6)return;for(let i=0;i<6;i++){const k=u*1.1-i*.13;if(k>0&&k<1)A.circulo(x+S(i*2.3+k*7)*46,FU-10-k*(FU-NA-24),8+i%3*4,'rgba(255,255,255,.75)',5)}};
// altura de quem boia depois de solto em t0
const boiando=(t,t0,prof=95)=>{const u=t-t0;return u<0?0:prof*Math.exp(-u*2.1)*S(u*7)};
// objetos já testados: [nome, x, escala, rotação, boia, linha]
const POS={pedra:[320,1312,.62,0],colher:[610,1334,.74,0],folha:[330,1158,.66,0],maca:[545,1172,.6,.1]};
const prontos=(A,t,l)=>l.forEach((n,i)=>{const[x,y,s,r]=POS[n],b=n==='folha'||n==='maca';A.grupo(x+(b?S(t*.9+i)*7:0),y+(b?S(t*2.2+i)*5:0),1,r+(b?S(t*1.8+i)*.05:0),()=>OBJ[n](A,s))});
const patoB=(A,t,o={})=>pato(A,(o.x??785)+S(t*.9)*8,NA+10+S(t*2.4)*5+(o.y||0),.62,S(t*2)*.05+(o.r||0),{vira:true,pisca:t%2.7<.13,...o});
const palco=(A,t,dentro,o={})=>{A.fundo('campo',t);if(o.confete)A.confete(t);const z=o.z||1;A.grupo(540,1200,z,0,()=>A.grupo(-540,-1200,1,0,()=>{gente(A,t,o);o.atras&&o.atras();mesa(A);bacia(A,t,dentro,o.f);o.frente&&o.frente()}))};
// cena de pergunta: Fubá segura o objeto acima da água
const segura=(A,t,n,s)=>{const y=1010+S(t*3)*6,w=n==='folha'||n==='colher'?95:68;for(const l of[-1,1])alcance(A,'fuba',...LUG.fuba,E,l,540+l*w*.95,y+14);A.grupo(540,y,1,S(t*2.4)*.06,()=>OBJ[n](A,s));for(const l of[-1,1])A.elipse(540+l*w,y+16,23,19,'#c98a55',8)};
const pergunta=(n,s,ja,txt)=>(A,t,e)=>{const q=!e.falando&&t>1,sr=['fuba',...LUG.fuba,E,1,540+65,1024];palco(A,t,()=>{prontos(A,t,ja);patoB(A,t)},{quem:txt.quem,boca:e.boca,fuba:{braco:angulo(...sr),olharX:q?0:S(t*2)*.4,olharY:q?0:.8},jaja:q?{olharY:-.1,olharX:0,braco:[.4,-.4+S(t*5)*.2]}:{},pipa:q?{olharY:-.1,olharX:0,braco:[-.4+S(t*5)*.2,.4]}:{},frente:()=>segura(A,t,n,s)});
 A.texto('AFUNDA',540,310,150*A.quica((t-txt.a)/.5),'#ffd23f');A.texto('OU BOIA?',540,480,150*A.quica((t-txt.b)/.5),'#8fe6ff')};
// resultado: cai em .35 s
const cai=(t,y0,y1)=>y0+(y1-y0)*Math.min(1,(t/.35)**2);
const afunda=(n,s,ja,quem,txt)=>(A,t,e)=>{const[x,yf,sf,r]=POS[n],k=A.suave(t/1.7),u=A.clamp((t-.3)/1.1),y=t<.3?A.lerp(1010,NA,(t/.3)**2):A.lerp(NA,yf,A.suave(u)),xx=A.lerp(540,x,A.suave(t/1.4));
 palco(A,t,()=>{prontos(A,t,ja);bolhas(A,x,.7,t);A.grupo(xx,y,1,r+S(u*PI*2)*.25*(1-u),()=>OBJ[n](A,A.lerp(s,sf,k)));patoB(A,t,{y:boiando(t,.3,-22)})},{quem,boca:e.boca,z:1+.04*A.suave((t-.2)/.8),f:1+3*Math.exp(-abs(t-.4)*2),todos:{olharY:.9,emocao:t>.4&&t<1.3?'surpreso':'feliz'},[quem]:{emocao:'feliz',braco:-.7},frente:()=>pinga(A,540,.3,t)});if(t>txt)A.texto('AFUNDA!',540,400,185*A.quica((t-txt)/.5),'#ffd23f')};
const boia=(n,s,ja,quem,txt,prof)=>(A,t,e)=>{const[x,yf,sf,r]=POS[n],leve=n==='folha',td=leve?1.1:.3,q=t<td,y=q?(leve?A.lerp(1010,yf,t/td):A.lerp(1010,NA,(t/td)**2)):yf+boiando(t,td,prof)+S(t*2.2)*5*A.clamp(t-td),xx=A.lerp(540,x,A.suave(t/(leve?1.1:1.6)))+(leve&&q?S(t*7)*45*(1-t/td):0);
 palco(A,t,()=>{prontos(A,t,ja);if(!leve)bolhas(A,x,.4,t);A.grupo(xx,y,1,r+(leve&&q?C(t*7)*.3*(1-t/td):S(t*2)*.05),()=>OBJ[n](A,A.lerp(s,sf,A.suave(t/1.5))));patoB(A,t)},{quem,boca:e.boca,z:1+.04*A.suave((t-.2)/.8),f:leve?1:1+3*Math.exp(-abs(t-.4)*2),todos:{olharY:.9,emocao:!leve&&t>.3&&t<1?'surpreso':'feliz'},[quem]:{emocao:'feliz',braco:-.7},frente:()=>{if(!leve)pinga(A,540,.3,t)}});if(t>txt)A.texto('BOIA!',540,400,200*A.quica((t-txt)/.5),'#8fe6ff')};
// empurra o patinho: afunda de ab a so, solta e ele pula
const mergulho=(A,t,x,a,b)=>{const q=A.suave((t-a)/.45),u=t-b;return t<b?q*125+(t>a+.45?S(t*30)*3:0):125*Math.exp(-u*2.6)*C(u*8.5)*(u<.18?1:1.15)};
module.exports={titulo:'Afunda ou boia? O patinho volta! 🦆',
descricao:'A Turma do Fubá testa uma pedra, uma folha, uma maçã e uma colher de metal. Responda antes da turma: afunda ou boia? E o patinho de brinquedo sempre volta! Para brincar em casa, chame um adulto e use pouca água.\n#desenhoinfantil #cienciaparacriancas #afundaouboia',
capa:{texto:'AFUNDA?',t:1.75},musica:{bpm:110,tom:65,melodia:[0,null,2,4,null,2,0,null,-3,null,0,2,4,null,2,null,5,null,4,2,null,0,2,null,4,2,0,-3,0,null,null,null],baixo:[0,5,0,7,5,0,7,0]},cenas:[
// 1. gancho: empurra o patinho
{quem:'fuba',fala:'Vou afundar esse patinho!',min:4,sons:[['vup',.55],['pop',1],['boing',2.3],['pop',2.75],['plim',3.1]],desenha(A,t,e){const y=mergulho(A,t,540,.6,2.3),pr=t>.2&&t<2.3,hx=540-32,hy=1138+y,v=A.suave(t/.35),tx=A.lerp(400,hx,v),ty=A.lerp(960,hy,v);
 palco(A,t,()=>{pato(A,540,NA+10+y+S(t*2.4)*4,.72,t<2.3?S(t*3)*.04:S((t-2.3)*9)*.16*Math.exp(-(t-2.3)*1.5),{pisca:t>1&&t<2.1});if(t>1&&t<2.3)bolhas(A,690,1,t);if(pr)alcance(A,'fuba',...LUG.fuba,E,-1,tx,ty)},{f:t>2.3?1+4*Math.exp(-(t-2.3)*2):1.4,quem:'fuba',boca:e.boca,todos:{emocao:t>2.35?'surpreso':'feliz',olharY:.9},jaja:t>2.8?{emocao:'rindo'}:{},pipa:t>2.8?{emocao:'rindo'}:{},fuba:{olharY:.9,emocao:t>2.35?'surpreso':'feliz',braco:pr?[angulo('fuba',...LUG.fuba,E,-1,tx,ty),.35]:t>2.3?-.7:.35},frente:()=>{pinga(A,540,2.32,t,11,1.05)}})}},
{quem:'narrador',min:3.2,fala:'Com um adulto perto, vamos testar na água!',sons:[['pop',.3],['pop',.65],['pop',1],['pop',1.35]],desenha(A,t,e){palco(A,t,()=>patoB(A,t,{x:A.lerp(540,785,A.suave(t/1.2)),vira:t>.6}),{todos:{braco:-.6+S(t*6)*.2},frente:()=>['pedra','folha','maca','colher'].forEach((n,i)=>A.grupo(165+i*250,1545+S(t*4+i)*8,A.quica((t-.25-i*.35)/.5),0,()=>{A.circulo(0,0,108,'#fff',10);OBJ[n](A,[.82,.66,.74,.66][i])}))})}},
{quem:'narrador',fala:'A pedra afunda ou boia?',pausa:2.8,sons:[['pop',.1]],desenha:pergunta('pedra',.9,[],{a:.7,b:1.3})},
{quem:'jaja',fala:'A pedra foi para o fundo!',pausa:.6,min:2.9,sons:[['tum',.3],['tum',1.35]],desenha:afunda('pedra',.9,[],'jaja',1.4)},
{quem:'narrador',fala:'E a folha, afunda ou boia?',pausa:2.6,sons:[['pop',.1]],desenha:pergunta('folha',.8,['pedra'],{a:.7,b:1.3})},
{quem:'pipa',fala:'A folha é leve e boia!',pausa:.6,min:3,sons:[['vup',.2],['plim',1.15]],desenha:boia('folha',.8,['pedra'],'pipa',1.3,14)},
// 7. a piada do patinho, segunda vez
{quem:'jaja',fala:'Agora o patinho vai afundar!',min:4,pausa:1,sons:[['vup',.5],['pop',1],['boing',2.3],['tum',2.75],['plim',3.1]],desenha(A,t,e){const x=545,y=mergulho(A,t,x,.55,2.25),pr=t>.15&&t<2.25,v=A.suave((t-.1)/.4),tx=A.lerp(330,x-32,v),ty=A.lerp(990,1138+y,v),mol=t>2.6;
 palco(A,t,()=>{prontos(A,t,['pedra','folha']);if(t>1&&t<2.25)bolhas(A,x+30,1,t);pato(A,x+S(t)*4,NA+10+y,.68,t<2.25?S(t*3)*.04:S((t-2.25)*9)*.16*Math.exp(-(t-2.25)*1.5),{pisca:t>1&&t<2.1});if(pr)alcance(A,'jaja',...LUG.jaja,E,1,tx,ty)},{f:t>2.25?1+4*Math.exp(-(t-2.25)*2):1.4,quem:'jaja',boca:e.boca,todos:{emocao:t>2.6?'rindo':'feliz',olharX:-.6},pipa:{olharX:-.9,emocao:t>2.6?'rindo':'feliz'},jaja:{olharX:.7,emocao:mol?'surpreso':'feliz',braco:pr?[.35,angulo('jaja',...LUG.jaja,E,1,tx,ty)]:t>2.25?-.5:.35},
 frente:()=>{pinga(A,x,2.28,t,11,1.05);if(mol)for(const[a,b,d]of[[95,640,0],[290,665,.3],[70,800,.5],[310,800,.15]]){const k=((t-2.6)*.7+d)%1;A.c.save();A.c.globalAlpha=1-k*.7;A.elipse(a,b+k*130,10,15,'#7fd6f5',6);A.c.restore()}}})}},
{quem:'fuba',fala:'E essa maçã, afunda ou boia?',pausa:2.8,sons:[['pop',.1]],desenha:pergunta('maca',.82,['pedra','folha'],{quem:'fuba',a:.8,b:1.4})},
{quem:'jaja',fala:'Olha só! A maçã boia!',pausa:.9,min:3.4,sons:[['tum',.3],['boing',.75],['plim',1.6]],desenha:boia('maca',.82,['pedra','folha'],'jaja',1.6,120)},
// 10. por quê: a maçã tem ar por dentro
{quem:'pipa',fala:'A maçã tem ar por dentro!',pausa:.7,min:3,sons:[['pop',.8],['pop',1.1],['pop',1.4],['pop',1.7]],desenha(A,t,e){A.fundo('liso',t,'#8fdcf5');const k=A.quica(t/.6);A.personagem('pipa',235,1600,.95,{t,boca:e.boca,olharX:.8,olharY:-.3,braco:[.6,-.6+S(t*5)*.12]});A.grupo(690,900,k*2.5,S(t*2)*.05,()=>{maca(A,1);const c=A.c;c.beginPath();c.moveTo(0,-38);c.bezierCurveTo(34,-62,76,-46,75,0);c.bezierCurveTo(72,42,36,66,0,56);c.bezierCurveTo(-36,66,-72,42,-75,0);c.bezierCurveTo(-76,-46,-34,-62,0,-38);c.closePath();c.fillStyle='#fff4cf';c.fill();c.strokeStyle='#d6354a';c.lineWidth=4;c.stroke();for(const l of[-1,1])A.elipse(l*11,8,6,11,'#7a4a2a',3,l*.3);
 [[-46,-14,11],[42,-22,9],[-30,34,8],[46,22,12],[-52,14,7],[22,-34,7],[-20,-28,8],[24,38,8]].forEach(([x,y,r],i)=>{const q=A.quica((t-.7-i*.13)/.4);if(q>0)A.circulo(x+S(t*3+i)*2,y+C(t*2.6+i)*2,r*q,'#bfefff',3)})});if(t>1)A.texto('AR',690,560,190*A.quica((t-1)/.5),'#fff')}},
{quem:'narrador',fala:'E a colher de metal, afunda ou boia?',pausa:2.7,sons:[['pop',.1]],desenha:pergunta('colher',.78,['pedra','folha','maca'],{a:1.3,b:1.9})},
{quem:'pipa',fala:'A colher de metal afunda!',pausa:.7,min:2.9,sons:[['tum',.3],['plim',1.35]],desenha:afunda('colher',.78,['pedra','folha','maca'],'pipa',1.4)},
// 13. todos juntos: voa e pousa no Fubá
{quem:'fuba',fala:'Vamos segurar o patinho juntos!',min:5,sons:[['vup',.4],['pop',.9],['boing',2.4],['vup',2.45],['tum',3.55],['plim',3.8]],desenha(A,t,e){const b=2.4,x0=700,y=t<b?A.suave((t-.45)/.45)*120+(t>.9?S(t*30)*4:0):0,pr=t>.1&&t<b,u=A.clamp((t-b)/1.15),v=A.suave((t-.1)/.4),topo=LUG.fuba[1]-668*E,px=A.lerp(x0,540,A.suave(u*u)),py=A.lerp(NA+10,topo,u)-S(u*PI)*560,voa=t>=b,po=t>b+1.15,w=po?S((t-b-1.15)*10)*.14*Math.exp(-(t-b-1.15)*1.6):0;
 const m=(n,l,tx,h)=>{const X=A.lerp(ombro(n,...LUG[n],E,l)[0],tx,v),Y=A.lerp(980,h+y,v);return{X,Y,a:angulo(n,...LUG[n],E,l,X,Y)}},f=m('fuba',1,x0-35,1138),p=m('pipa',-1,x0+32,1066),dep=po?-.9:t>b?-.6:.35;
 palco(A,t,()=>{prontos(A,t,['pedra','folha','colher']);A.grupo(-60,0,1,0,()=>prontos(A,t,['maca']));if(t>.9&&!voa)bolhas(A,x0,.9,t);if(!voa)pato(A,x0,NA+10+y,.68,S(t*3)*.03,{pisca:t>.9});if(pr){alcance(A,'fuba',...LUG.fuba,E,1,f.X,f.Y);alcance(A,'pipa',...LUG.pipa,E,-1,p.X,p.Y)}},{confete:po,f:voa?1+4*Math.exp(-(t-b)*2):1.4,quem:'fuba',boca:e.boca,todos:{emocao:po?'rindo':voa?'surpreso':'feliz',olharY:voa?-.8:.9,braco:dep,pulo:0},fuba:{emocao:po?'feliz':voa?'surpreso':'feliz',olharY:voa?-1:.9,braco:pr?[.35,f.a]:dep},pipa:{emocao:po?'rindo':voa?'surpreso':'feliz',olharY:voa?-.8:.9,braco:pr?[p.a,.35]:dep},jaja:{olharX:.8,olharY:voa?-.8:.9,emocao:po?'rindo':voa?'surpreso':'feliz',braco:t<b?-.8:dep},
 atras:()=>{},frente:()=>{pinga(A,x0,b,t,13,1.2);if(voa)pato(A,px,py,.62,po?w:u*PI*2,{pisca:false})}})}},
{quem:'jaja',fala:'Esse patinho sempre volta!',min:3.4,sons:[['plim',.1],['boing',1.6]],desenha(A,t,e){const topo=LUG.fuba[1]-668*E;palco(A,t,()=>{prontos(A,t,['pedra','folha','colher']);A.grupo(-60,0,1,0,()=>prontos(A,t,['maca']))},{confete:true,quem:'jaja',boca:e.boca,todos:{emocao:'rindo',braco:-.8+S(t*7)*.2,olharY:-.6},jaja:{olharX:.5,olharY:-.6,emocao:'feliz',braco:[-.8+S(t*7)*.2,-.5]},fuba:{olharX:0,olharY:-1,emocao:'feliz',braco:-.6+S(t*7)*.2},frente:()=>pato(A,540,topo-abs(S(t*4))*(t>1.5?22:0),.62,S(t*4)*.07,{pisca:t%1.5<.15})});if(t>1.6)A.texto('FIM!',540,320,170*A.quica((t-1.6)/.6),'#ffd23f')}}]};
