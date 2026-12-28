// O sapo cantor: o som dele é diferente de todos. Ele tenta imitar o passarinho e o grilo, até a turma achar o lugar certo do cróc na música.
// A melodia tem sempre o 4º tempo vazio: é ali que entra o cróc. Todas as cenas duram um número inteiro de tempos.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs,B=.6; // B = 1 tempo (100 bpm); compasso = 4B
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mod=(v,n)=>((v%n)+n)%n,mix=(a,b,p)=>a+(b-a)*p,su=p=>{p=cl(p);return p*p*(3-2*p)};
const tr=(c,cor,w)=>{c.strokeStyle=cor;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke()};
// ---- sons: cada bicho tem o seu, montado com os sons do motor
const croc=t=>[['tum',t],['boing',t],['pop',t],['pop',t+.055],['pop',t+.11],['pop',t+.165],['pop',t+.22]];
const fiu=t=>[['vup',t],['vup',t+.24]],cri=t=>[['plim',t],['plim',t+.15],['plim',t+.3]];
const comp=(t0,com)=>[...fiu(t0),...cri(t0+B),['tum',t0+2*B],...(com?croc(t0+3*B):[])];
// ---- cenário
const flor=(A,x,y,s,t)=>A.grupo(x,y,s,S(t*2)*.05,()=>{for(const[a,k]of[[-1.1,'#ff9fc4'],[1.1,'#ff9fc4'],[-.55,'#ffb8d4'],[.55,'#ffb8d4'],[0,'#ffd3e4']])A.grupo(0,0,1,a,()=>A.elipse(0,-34,17,36,k,7));A.elipse(0,-4,24,12,'#ffd23f',6)});
const folha=(A,x,y,r,rot=0,k='#3fae78')=>{const c=A.c;c.save();c.globalAlpha=.22;A.elipse(x,y+14,r*1.04,r*.3,'#0b5c74',0);c.restore();const f=(d,q)=>{c.beginPath();c.moveTo(x+C(rot)*r*.12,y+d+S(rot)*r*.03);c.ellipse(x,y+d,r,r*.29,0,rot+.16,rot+2*PI-.16);c.closePath();c.fillStyle=q;c.fill();tr(c,L,9)};f(r*.07,'#2b8459');f(0,k);
 for(let i=1;i<7;i++){const a=rot+i*2*PI/7;A.linha([[x+C(a)*r*.18,y+S(a)*r*.05],[x+C(a)*r*.78,y+S(a)*r*.22]],'#64c795',5)}};
const taboa=(A,x,y,h,t,i=0)=>A.grupo(x,y,1,S(t*1.3+i)*.035,()=>{const c=A.c;for(const d of[-1,1]){c.beginPath();c.moveTo(d*4,0);c.quadraticCurveTo(d*30,-h*.45,d*62,-h*.72);c.quadraticCurveTo(d*12,-h*.4,d*-8,0);c.closePath();c.fillStyle='#5aa84e';c.fill();tr(c,L,6)}A.linha([[0,0],[0,-h]],L,16);A.linha([[0,0],[0,-h]],'#6cba58',8);A.linha([[0,-h],[0,-h-34]],L,9);A.caixa(-19,-h-10,38,120,19,'#9a6238',8)});
const rings=(A,x,y,t0,t,n=3)=>{const c=A.c;for(let i=0;i<n;i++){const q=(t-t0-i*.14)/.9;if(q>0&&q<1){c.save();c.globalAlpha=1-q;c.beginPath();c.ellipse(x,y,150+q*420,(150+q*420)*.26,0,0,2*PI);tr(c,'#e6fbff',11);c.restore()}}};
function lagoa(A,t,o={}){const c=A.c,g=c.createLinearGradient(0,0,0,1000);g.addColorStop(0,'#86d9ee');g.addColorStop(.6,'#d6f3dc');g.addColorStop(1,'#fff2bd');c.fillStyle=g;c.fillRect(0,0,1080,1920);
 A.circulo(190,330,150,'rgba(255,255,255,.25)',0);A.circulo(190,330,96,'#ffd95a',0);
 for(const[x,y,s,v]of[[620,300,.9,13],[80,600,.6,8]])A.grupo(mod(t*v+x,1400)-160,y,s,0,()=>{c.fillStyle='#fff';c.beginPath();c.arc(-70,10,50,0,7);c.arc(0,-20,70,0,7);c.arc(75,10,52,0,7);c.fill();c.fillRect(-75,5,150,57)});
 const m=(y,h,k,f,w)=>{c.beginPath();c.moveTo(0,1300);for(let x=0;x<=1080;x+=20)c.lineTo(x,y+S(x/w+f)*h);c.lineTo(1080,1300);c.fillStyle=k;c.fill()};
 m(850,46,'#b3dfa0',1,230);for(let i=0;i<7;i++){const x=40+i*170,y=905+S(i*2.1)*22;A.caixa(x-9,y,18,70,6,'#94724e',0);A.circulo(x,y-20,56,'#7cc387',0);A.circulo(x-36,y+10,38,'#7cc387',0);A.circulo(x+36,y+10,38,'#7cc387',0)}
 m(970,22,'#86cf6e',3,300);
 const w=c.createLinearGradient(0,1130,0,1920);w.addColorStop(0,'#4fc3d6');w.addColorStop(1,'#2391b4');c.beginPath();c.moveTo(0,1920);for(let x=0;x<=1080;x+=20)c.lineTo(x,1140+S(x/150+2)*10);c.lineTo(1080,1920);c.fillStyle=w;c.fill();c.beginPath();for(let x=0;x<=1080;x+=20)c.lineTo(x,1140+S(x/150+2)*10);tr(c,'#e2c98c',16);
 for(let i=0;i<14;i++){const x=mod(i*283+t*12,1300)-110,y=1200+(i*127)%680;A.linha([[x-45,y],[x+45,y]],'#8fe0ea',7)}
 if(!o.limpo){const j=o.pula||0;folha(A,120,1290-j*.5,105,.6);flor(A,150,1270-j,1.05,t);folha(A,960,1330-j*.4,120,2.4);folha(A,905,1800-j*.6,150,3.6);flor(A,950,1775-j,1.5,t+1);folha(A,90,1790-j*.5,130,5.4)}
 if(!o.semTaboa){taboa(A,46,1175,330,t,1);taboa(A,1030,1185,370,t,2);taboa(A,968,1165,270,t,4)}}
// ---- o sapinho. x,y = chão; papo 0..1; alt/larg = esticar; bracos: 'chao' ou ângulo
const V='#93dd4d',V2='#5fb13a';
function sapo(A,x,y,s,o={}){const c=A.c,t=o.t||0,p=o.papo||0,q=o.boca||0,r=1+S(t*3)*.015,tre=o.treme?S(t*95)*5*o.treme:0;
 A.grupo(x+tre,y-(o.pulo||0),[s*(o.larg||1)/r,s*(o.alt||1)*r],o.giro||0,()=>{
  for(const d of[-1,1]){A.elipse(d*122,-62,62,72,V2,9,d*.35);for(const k of[-1,0,1])A.elipse(d*150+k*30,-10,24,14,V,7);A.elipse(d*135,-20,52,20,V,8)}
  A.elipse(0,-128,128,124,V,9);A.elipse(0,-108,86,96,'#f6f7c0',0);
  if(o.braco==null)for(const d of[-1,1]){A.linha([[d*92,-150],[d*78,-20]],L,48);A.linha([[d*92,-150],[d*78,-20]],V,31);for(const k of[-1,0,1])A.elipse(d*76+k*20,-10,15,11,V,6);A.elipse(d*77,-20,20,14,V,0)}
  // cabeça
  for(const d of[-1,1])A.circulo(d*88,-342,55,V,9);A.elipse(0,-262,172,98,V,9);A.elipse(0,-318,70,24,V,0);for(const d of[-1,1])A.circulo(d*87,-338,48,V,0);
  for(const[a,b,k]of[[-22,-330,11],[18,-338,8],[132,-292,9],[-140,-284,10]])A.circulo(a,b,k,V2,0);
  for(const d of[-1,1]){const X=d*88,Y=-346,e=o.olhos;if(e==='fecha'||e==='ri'||(!e&&(t+.9)%3.3<.13)){c.beginPath();e==='ri'?c.arc(X,Y+10,26,PI,2*PI):c.arc(X,Y-6,26,0,PI);tr(c,L,10)}else{const k=e==='grande'?41:35;A.circulo(X,Y,k,'#fff',7);A.circulo(X+(o.olharX||0)*13,Y+(o.olharY||0)*13,21,L,0);A.circulo(X+(o.olharX||0)*13-7,Y+(o.olharY||0)*13-8,7,'#fff',0)}}
  A.elipse(-22,-282,6,5,L,0);A.elipse(22,-282,6,5,L,0);const co=o.cora||0;for(const d of[-1,1])A.elipse(d*128,-240,26+co*10,16+co*6,co?'#ff8b95':'#ffa79a',0);
  if(p>.03){const R=46+p*98;A.elipse(0,-212+R*.76,R*1.12,R*.76,'#fdf6b2',9);A.elipse(-R*.45,-212+R*.42,R*.2,R*.13,'#fff',0,-.5)}
  if(q>.06){c.beginPath();c.moveTo(-92,-240);c.quadraticCurveTo(0,-262,92,-240);c.quadraticCurveTo(80,-240+q*92,0,-240+q*96);c.quadraticCurveTo(-80,-240+q*92,-92,-240);c.closePath();c.fillStyle='#a3324a';c.fill();tr(c,L,9);if(q>.4)A.elipse(0,-240+q*76,34,q*12,'#ff8fa0',0)}
  else if(o.bico)A.elipse(0,-226,16,18,'#a3324a',8);
  else{c.beginPath();if(o.timido){c.moveTo(-44,-226);c.quadraticCurveTo(-22,-238,0,-226);c.quadraticCurveTo(22,-214,44,-226)}else{c.moveTo(-104,-246);c.quadraticCurveTo(0,-186,104,-246)}tr(c,L,10)}
  if(o.braco!=null){const b=Array.isArray(o.braco)?o.braco:[o.braco,o.braco];[-1,1].forEach((d,i)=>{const h=[d*(104+C(b[i])*96),-170+S(b[i])*96];A.linha([[d*104,-168],h],L,48);A.linha([[d*104,-168],h],V,31);for(const k of[-.6,0,.6])A.circulo(h[0]+d*C(b[i]+k)*24,h[1]+S(b[i]+k)*24,11,V,6);A.circulo(h[0],h[1],19,V,0)})}
 })}
// canto do sapo: enche o papo antes de tc e solta em tc
const canta=(t,tc,enche=.8)=>{const d=t-tc,s=d>=0&&d<.55;return{papo:d<0?su((d+enche)/(enche*.9)):1-su(d/.3),boca:s?S(cl(d/.55)*PI)*.95:0,treme:s?1-d/.55:0,larg:d<0?1:1+.16*S(cl(d/.4)*PI),alt:d<0?1:1-.13*S(cl(d/.4)*PI),olhos:d>-enche*.6&&d<.6?'fecha':undefined}};
const vibra=(t,tc,f=9)=>{const d=t-tc;return d>0&&d<1?abs(S(d*f))*(1-d):0};
// ---- passarinho amarelo e grilo. x,y = pés
function ave(A,x,y,s,o={}){const c=A.c,t=o.t||0,q=o.boca||0,p=o.papo||0;A.grupo(x,y-(o.pulo||0),[s*(o.vira?-1:1),s],o.giro||0,()=>{for(const d of[-14,16])A.linha([[d,-30],[d,-4]],'#e8792b',9);
 A.grupo(-62,-72,1,-.35+S(t*5)*.06,()=>{A.elipse(-46,-12,46,15,'#f2a623',8,.25);A.elipse(-46,8,42,14,'#f2a623',8,-.12)});A.elipse(0,-88,80,74,'#ffd23f',9);A.elipse(22,-66,46,44,'#fff3c4',0);if(p>.03)A.circulo(38,-66,20+p*44,'#fff9dc',8);
 for(const k of[-.5,0,.5])A.elipse(-2+k*26,-168,8,20,'#f2a623',7,k);
 const b=q*15;A.poli([[66,-112-b*.4],[118,-104-b*1.5],[74,-94]],'#ff8a2b',8);A.poli([[68,-98],[108,-92+b],[66,-82+b*.4]],'#ff8a2b',8);
 A.elipse(34,-82,13,8,'#ff9d9d',0);if(o.ri||(t+1.4)%3.1<.13){c.beginPath();c.arc(40,-112,13,PI,2*PI);tr(c,L,8)}else{A.circulo(40,-116,17,L,0);A.circulo(45,-122,6,'#fff',0)}
 A.grupo(-22,-88,1,(o.asa||0),()=>{A.elipse(-18,10,42,27,'#f2a623',8,.3)})})}
function grilo(A,x,y,s,o={}){const c=A.c,t=o.t||0,v=o.toca?S(t*42)*.13:0,K='#d9a05b',K2='#b97b3c';A.grupo(x,y-(o.pulo||0),[s*(o.vira?-1:1),s],o.giro||0,()=>{
 for(const[a,b]of[[-20,-8],[24,30]])A.linha([[a,-46],[b,-4]],L,9);
 for(const k of[0,1]){c.beginPath();c.moveTo(48,-150);c.quadraticCurveTo(70+k*26,-236,18+k*92-(o.antena||0),-246+S(t*3+k)*8-(o.vento||0)*0);tr(c,L,7)}
 A.elipse(-34,-66,88,36,K,9,-.1);for(const k of[-84,-56,-28])A.linha([[k,-84],[k-6,-44]],K2,7);
 A.linha([[-24,-62],[-92,-138],[-116,-6],[-92,-4]],L,24);A.linha([[-24,-62],[-92,-138],[-116,-6],[-92,-4]],K2,11);
 A.grupo(28,-94,1,-.06-v,()=>{A.elipse(-70,-8,78,20,'#f7e3b0',8);A.linha([[-130,-8],[-20,-8]],'#d8bd7c',5)});A.grupo(28,-94,1,.16+v,()=>{A.elipse(-66,-6,74,19,'#fff3cf',8);A.linha([[-120,-6],[-18,-6]],'#d8bd7c',5)});
 A.circulo(52,-112,50,K,9);A.circulo(70,-120,19,'#fff',6);A.circulo(74,-119,10,L,0);if(o.ri){A.circulo(70,-120,20,K,0);c.beginPath();c.arc(70,-116,14,PI,2*PI);tr(c,L,8)}A.elipse(46,-94,12,8,'#ff9d9d',0);c.beginPath();c.arc(72,-96,14,.2,PI*.8);tr(c,L,7);
 A.poli([[40,-58],[14,-74],[16,-42]],'#e4574c',6);A.poli([[40,-58],[66,-72],[64,-42]],'#e4574c',6);A.circulo(40,-58,8,'#ffd23f',5)})}
const galho=(A,t)=>{const c=A.c;for(const[k,w]of[[L,54],['#9a6b45',36]]){c.beginPath();c.moveTo(1120,1010);c.quadraticCurveTo(840,960,520,1000);tr(c,k,w)}A.linha([[940,968],[820,970]],'#b98a60',7);for(const[x,y,r]of[[520,1000,-.5],[560,965,.9],[950,940,-.6],[1010,1010,2.5]])A.grupo(x,y,1,r+S(t*2+x)*.06,()=>A.elipse(-42,0,46,21,'#5fbf62',8))};
// a turma na margem, olhando com carinho
const turma=(A,t,o={})=>{for(const[n,x]of[['jaja',215],['fuba',540],['pipa',850]])A.personagem(n,x,1135,.66,{t:t+x,braco:.55,olharX:(540-x)/420,olharY:.8,...o,...(o[n]||{})})};
const palavra=(A,s,t,t0,k,y=430,tam=190)=>{if(t>t0)A.texto(s,540,y,tam*A.quica((t-t0)/.35),k)};
// ---- a música nas quatro folhas: passarinho, grilo, Jajá batendo o pé e o lugar do sapinho
const PX=[242,410,655,860],PYS=[1415,1700,1415,1700],NOME=['FIU!','CRI!','TUM!','CRÓC!'],CR=['#ffe45e','#ffc58a','#8fe8ff','#b8f76a'];
function musica(A,t,o){const b0=(t-(o.ini||0))/B,ativo=b0>=0&&(o.fim==null||b0<o.fim),k=ativo?Math.floor(b0)%4:-1,u=(b0%1)*B,com=o.sapo,pu=i=>k===i?S(cl(u/.42)*PI)*46:0;
 lagoa(A,t,{limpo:1,semTaboa:1});if(o.festa)A.confete(t+4,34);turma2(A,t,o,k,u);
 for(let i=0;i<4;i++)if(k===i&&(i<3||com)){rings(A,PX[i],PYS[i]+40,0,u,1)}
 for(let i=0;i<4;i++)folha(A,PX[i],PYS[i]-pu(i)*.15,165,[2.2,.8,2.4,.9][i],k===i&&(i<3||com)?'#6ddb8f':'#3fae78');
 if(!com){const c=A.c;c.save();c.setLineDash([26,22]);c.lineDashOffset=-t*30;c.beginPath();c.ellipse(PX[3],PYS[3]-175,125*(1+S(t*5)*.04),155*(1+S(t*5)*.04),0,0,2*PI);c.fillStyle='rgba(255,255,255,.45)';c.fill();tr(c,L,9);c.restore();A.texto('?',PX[3],PYS[3]-165,210*(k===3?1.15:1),'#ffd23f')}
 ave(A,PX[0]+8,PYS[0]+4,1.48,{t,boca:k===0?abs(S(u*12)):0,pulo:pu(0),asa:k===0?-S(u*20)*.5:0,giro:k===0?-.12:0});
 grilo(A,PX[1]-12,PYS[1]+4,1.4,{t,antena:45,toca:k===1,pulo:pu(1)});
 A.personagem('jaja',PX[2],PYS[2]+6,.64,{t,boca:o.quem==='jaja'?o.boca:0,braco:k===2?-.7:.6,pulo:k===2?S(cl((u+.0)/.3)*PI)*22:k===1&&u>B*.55?S(cl((u-B*.55)/(B*.45))*PI/2)*24:0,olharX:com?0:.7,emocao:o.festa?'rindo':'feliz'});
 if(com){const a=canta(k===3?u:k===2?u-B:-9,0,.6),z=com===1?1:com;sapo(A,mix(PX[3]+420,PX[3],z),PYS[3]+4,.86,{t,...a,braco:k===3?-.6:null,pulo:pu(3)*.6+(z<1?S(z*PI)*260:0),olhos:a.olhos||(o.festa?'ri':undefined)})}
 if(k>=0&&!o.mudo){if(k<3||com)A.texto(NOME[k],540,430,200*A.quica(u/.25),CR[k]);else A.texto('?',540,430,230,'#fff')}}
const turma2=(A,t,o,k,u)=>{const p=o.danca?abs(S(t/B*PI/2))*20:0;A.personagem('fuba',400,1125,.6,{t,boca:o.quem==='fuba'?o.boca:0,braco:o.danca?-.5+S(t/B*PI)*.3:.5,pulo:p,emocao:o.festa&&o.quem!=='fuba'?'rindo':'feliz',olharX:.3,olharY:.6});A.personagem('pipa',885,1125,.6,{t,boca:o.quem==='pipa'?o.boca:0,braco:o.danca?-.5-S(t/B*PI)*.3:.5,pulo:p,emocao:o.festa&&o.quem!=='pipa'?'rindo':'feliz',olharX:.3,olharY:.7})};
// sapinho espiando atrás da folha em pé
const escondido=(A,x,y,s,o)=>{sapo(A,x,y,s,{timido:1,cora:1,...o});const c=A.c;A.grupo(x,y-105*s+(o.desce||0),[s,s],S((o.t||0)*2)*.03,()=>{c.beginPath();c.moveTo(0,20);c.ellipse(0,0,196,170,0,PI/2+.16,2.5*PI-.16);c.closePath();c.fillStyle='#3fae78';c.fill();tr(c,L,9);for(let i=1;i<8;i++){const a=PI/2+i*PI/4;A.linha([[C(a)*30,S(a)*26],[C(a)*150,S(a)*128]],'#64c795',7)}if(!o.desce)for(const d of[-1,1])for(const k of[-1,0,1])A.elipse(d*150+k*22,-118+abs(k)*6-k*d*-10,14,19,V,7)})};
const pq=(n)=>({pausa:0,min:n*B});
const cenas=[
// 1. gancho: o papo cresce, cresce... e sai um som que balança a lagoa
{quem:'narrador',fala:'Olhe só como este sapo canta!',...pq(6),sons:[['boing',.05],...croc(2.35),['pop',3]],desenha(A,t,e){const tc=2.35,v=vibra(t,tc);lagoa(A,t,{pula:v*70});rings(A,540,1690,tc,t,4);folha(A,540,1660,370,1.9);const a=canta(t,tc,2.2);sapo(A,540,1665,1.95,{t,...a,papo:a.papo*1.12,pulo:v*26,olhos:t>tc+.6?'ri':a.olhos});palavra(A,'CRÓC!',t,tc,'#b8f76a',430,230)}},
// 2. todos olham com curiosidade e ele fica tímido
{quem:'narrador',fala:'Todos olharam, e ele ficou tímido.',...pq(6),sons:[['pop',.15],['vup',1.5],['pop',1.8]],desenha(A,t,e){lagoa(A,t);turma(A,t,{emocao:t<1.1?'surpreso':'feliz',fuba:{braco:[.6,t>1.2?-.5+S(t*8)*.25:.6]}});folha(A,540,1700,300,1.9);const k=su((t-1.4)/.45);if(k<=0)sapo(A,540,1705,1.5,{t,olhos:'grande',olharX:S(t*5),olharY:-.8,cora:t>.7?1:0,timido:t>.7});else escondido(A,540,1705,1.5,{t,olharX:S(t*2.5)*.8,olharY:-.7,desce:k<1?(1-k)*420:0})}},
// 3. o passarinho
{quem:'narrador',fala:'O passarinho canta bem fininho.',...pq(6),sons:[...fiu(4*B),...fiu(5*B)],desenha(A,t,e){lagoa(A,t,{limpo:1,semTaboa:1});const u=t>=4*B&&t<6*B,q=u?abs(S((t-4*B)*13)):0;galho(A,t);ave(A,715,985,2.2,{t,vira:1,boca:q,pulo:u?abs(S((t-4*B)/B*PI))*30:0,asa:u?S(t*20)*.4:0,giro:u?.1:S(t*2)*.03});folha(A,300,1660,250,1.7);sapo(A,300,1665,1.18,{t,olharX:.8,olharY:-1,boca:0});if(u)palavra(A,'FIU FIU!',t,4*B,'#ffe45e',400)}},
// 4. ele tenta: estica, faz biquinho...
{quem:'narrador',fala:'O sapinho tentou cantar igual.',...pq(8),sons:[['vup',.5],['vup',1.3],...croc(3.05),['pop',3.9]],desenha(A,t,e){const tc=3.05,v=vibra(t,tc);lagoa(A,t,{limpo:1,semTaboa:1});galho(A,t);ave(A,765,985,1.8,{t,vira:1,pulo:v*70,asa:v?S(t*40)*.5:0});rings(A,430,1700,tc,t,4);folha(A,430,1680,330,1.7);const es=su((t-.4)/.5)*.5+su((t-1.2)/.5)*.5,a=canta(t,tc,.5),so=t<tc;
 sapo(A,430,1685,1.42,{t,...a,papo:so?a.papo*.6:a.papo,larg:so?1-es*.17:a.larg,alt:so?1+es*.3:a.alt,bico:so&&t>1.2,olhos:so?(t>1.6?'fecha':undefined):t>tc+.55?'grande':'fecha',olharX:.6,olharY:-.9,pulo:v*40,cora:t>tc+.5?1:0,timido:t>tc+.55,braco:so&&t>.6?[-.5,-.5].map(q=>q+S(t*9)*.12):null});palavra(A,'CRÓC!',t,tc,'#b8f76a')}},
// 5. o grilo
{quem:'narrador',fala:'Agora é o grilo que canta.',...pq(6),sons:[...cri(4*B),...cri(5*B)],desenha(A,t,e){lagoa(A,t+9,{limpo:1});const u=t>=4*B;folha(A,680,1450,330,2.2,'#4dbb84');grilo(A,700,1455,2.5,{t,vira:1,toca:u,pulo:u?abs(S((t-4*B)/B*2*PI))*16:0});folha(A,250,1740,215,1.7);sapo(A,250,1745,1.02,{t,olharX:.9,olharY:-.7});if(u)palavra(A,'CRI CRI CRI!',t,4*B,'#ffc58a',430,160)}},
// 6. pergunta: que som vai sair?
{quem:'narrador',fala:'Que som vai sair agora?',...pq(10),sons:[['pop',2.2],['pop',2.8],['pop',3.4],['pop',4],...croc(4.75)],desenha(A,t,e){const tc=4.75,v=vibra(t,tc),es=t>.8&&t<tc;lagoa(A,t+9,{limpo:1});folha(A,850,1420,200,2.2,'#4dbb84');grilo(A,860,1425,1.45,{t,vira:1,pulo:v*110,giro:v*.12});rings(A,430,1710,tc,t,4);folha(A,430,1690,330,1.7);const a=canta(t,tc,2.4),r=S(t*16)*.35;
 sapo(A,430,1695,1.45,{t,...a,giro:es?S(t*8)*.035:0,braco:es?[.1+r,.1-r]:null,olhos:t>tc+.6?'grande':a.olhos,olharX:.7,olharY:-.3,cora:t>tc+.5?1:0,timido:t>tc+.5,pulo:v*36});if(!e.falando&&t>1&&t<tc-.05)A.texto('QUE SOM?',540,430,170*(1+S(t*5)*.03),'#ffd23f');palavra(A,'CRÓC!',t,tc,'#b8f76a')}},
// 7. o Jajá adora
{quem:'jaja',fala:'Eu adorei esse som, sapinho!',...pq(6),sons:[['pop',.1],['plim',2.3],['pop',2.6]],desenha(A,t,e){lagoa(A,t+3,{limpo:1});A.personagem('fuba',250,1128,.66,{t,olharX:.2,olharY:.8,braco:.4});folha(A,715,1445,290,2.2,'#4dbb84');A.personagem('jaja',715,1450,1.12,{t,vira:true,boca:e.boca,olharX:.8,olharY:.6,braco:[-.2+S(t*7)*.15,.1+S(t*7)*.15]});folha(A,280,1745,265,1.7);const k=su((t-2)/.4);if(k<1)escondido(A,280,1750,1.22,{t,olharX:.7,olharY:-.9,desce:k*430});else sapo(A,280,1750,1.22,{t,olhos:'ri',cora:1,pulo:abs(S((t-2.4)*7))*26,braco:-.5})}},
// 8. a música tem um lugar vazio
{quem:'pipa',fala:'Na nossa música falta um som!',...pq(8),sons:comp(4*B),desenha(A,t,e){musica(A,t,{ini:4*B,quem:'pipa',boca:e.boca})}},
// 9. pergunta
{quem:'narrador',fala:'Que som falta aqui?',...pq(8),sons:[['pop',.1]],desenha(A,t,e){musica(A,t,{ini:99});if(!e.falando&&t>1)A.texto('QUE SOM?',540,430,170*(1+S(t*5)*.03),'#ffd23f')}},
// 10. é o cróc!
{quem:'fuba',fala:'É o som do nosso sapinho!',...pq(8),sons:[['vup',1.3],['plim',1.85],...comp(4*B,1)],desenha(A,t,e){const z=t<1.25?0:su((t-1.25)/.6);musica(A,t,{ini:4*B,quem:'fuba',boca:e.boca,sapo:z,danca:t>4*B})}},
// 11. coral com a criança
{quem:'narrador',fala:'Agora, cante com o sapinho!',...pq(16),sons:[['plim',.1],...comp(4*B,1),...comp(8*B,1),...comp(12*B,1)],desenha(A,t,e){musica(A,t,{ini:4*B,sapo:1,danca:1,festa:t>4*B})}},
// 12. agora é o passarinho que quer imitar
{quem:'narrador',fala:'E o passarinho quis cantar igual!',...pq(8),sons:[['vup',1.4],...croc(2.7),['plim',3.7]],desenha(A,t,e){const tc=2.7,v=vibra(t,tc),f=t>3.7;lagoa(A,t,{semTaboa:1,limpo:1});if(f)A.confete(t,30);const ri=t>tc+.5;turma(A,t,{emocao:ri?'rindo':t>tc?'surpreso':'feliz',pulo:f?abs(S(t*6))*18:0,braco:f?-.6:.5});
 folha(A,275,1700,250,1.7);folha(A,790,1690,215,2.2);sapo(A,275,1705,1.15,{t,olharX:.9,olharY:-.2,olhos:ri?'ri':undefined,cora:ri?1:0,braco:ri?-.5:null,pulo:ri?abs(S(t*6))*26:0});const p=t<tc?su((t-1.3)/1.2):1-su((t-tc)/.3);rings(A,790,1700,tc,t,3);
 ave(A,780,1695,1.75,{t,vira:1,papo:p*1.1,boca:t>tc&&t<tc+.55?1:0,pulo:v*80,giro:t>1.5&&t<tc?.1:0,asa:v?S(t*40)*.5:0,ri:t>tc+.6});if(!f)palavra(A,'CRÓC!',t,tc,'#ffe45e');else palavra(A,'FIM!',t,3.7,'#ffd23f',430,210)}}];
const ME=[0,null,4,7,9,7,null,null, 5,null,9,7,5,4,null,null, 2,null,5,9,7,5,null,null, 4,null,2,4,0,-3,null,null];
module.exports={titulo:'O sapinho que canta diferente 🐸',
descricao:'O sapinho canta de um jeito só dele e ficou com vergonha. Ele tentou cantar igual ao passarinho e ao grilo, até a turma descobrir que faltava justamente o som dele na música! Cante junto no lugar vazio. Perto de rio ou lagoa, fique sempre com um adulto.\n#desenhoinfantil #música #turmadofubá',
capa:{texto:'CRÓC!',t:2.2},musica:{bpm:100,tom:60,melodia:ME,baixo:[0,0,5,0,2,7,7,0]},cenas};
