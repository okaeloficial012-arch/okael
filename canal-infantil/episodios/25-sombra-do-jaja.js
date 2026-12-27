// A sombra do Jajá: ele tenta fugir da própria sombra. A sombra é o próprio boneco projetado no chão, sempre do lado oposto ao sol.
const {createCanvas}=require('../motor/node_modules/@napi-rs/canvas'),{api}=require('../motor/desenho');
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mod=(v,n)=>((v%n)+n)%n,mix=(a,b,p)=>a+(b-a)*p,sv=p=>{p=cl(p);return p*p*(3-2*p)};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
// h: 0 dia, 1 entardecer, 2 sol se pondo
const cor=(l,h)=>{h=cl(h,0,1.999);const i=h|0,f=h-i,a=hex(l[i]),b=hex(l[i+1]);return'rgb('+a.map((v,k)=>Math.round(v+(b[k]-v)*f)).join(',')+')'};
const int=(l,h)=>{h=cl(h,0,1.999);const i=h|0;return mix(l[i],l[i+1],h-i)};
// sol e direção da sombra: sol à direita e no fundo, sombra para a esquerda e para a frente; quanto mais baixo o sol, mais comprida
const luz=h=>({sx:int([890,930,930],h),sy:int([270,740,1090],h),kx:int([.3,.6,.62],h),ky:int([.72,1.3,1.32],h),f:int([1,.95,0],h)});
const cv2=createCanvas(1080,1920),c2=cv2.getContext('2d'),B=api(c2);
// todas as sombras vão para uma camada só: onde duas se encontram, viram uma sombra única
function sombras(A,h,lista,extra){const l=luz(h);c2.clearRect(0,0,1080,1920);extra&&extra(l);
 for(const[n,x,y,s,o]of lista){c2.save();c2.transform(1,0,l.kx,-l.ky,x,y);B.personagem(n,0,0,s,o);c2.restore()}
 c2.save();c2.globalCompositeOperation='source-in';c2.fillStyle='#43356f';c2.fillRect(0,0,1080,1920);c2.restore();
 A.c.save();A.c.globalAlpha=.5*l.f;A.c.drawImage(cv2,0,0);A.c.restore()}
const turma=(A,h,lista,extra,meio)=>{sombras(A,h,lista,extra);meio&&meio();lista.forEach(q=>A.personagem(...q))};
const nuvem=(A,x,y,s,q)=>A.grupo(x,y,s,0,()=>{const c=A.c;c.fillStyle=q;c.beginPath();c.arc(-70,10,50,0,7);c.arc(0,-20,70,0,7);c.arc(75,10,52,0,7);c.fill();c.fillRect(-75,5,150,57)});
function praca(A,t,h=0,rola=0){const c=A.c,l=luz(h),g=c.createLinearGradient(0,0,0,1000);g.addColorStop(0,cor(['#8edcff','#ff9f86','#5a4a9c'],h));g.addColorStop(1,cor(['#e6fbff','#ffe3a6','#ffae9a'],h));c.fillStyle=g;c.fillRect(0,0,1080,1920);
 A.grupo(l.sx,l.sy,1,t*.15,()=>{for(let i=0;i<12;i++){c.rotate(PI/6);A.caixa(-11,125,22,50,11,'#ffc93c',0)}});A.circulo(l.sx,l.sy,105,cor(['#ffd95a','#ffc04a','#ff9d4a'],h),0);
 const nc=cor(['#ffffff','#ffe0d2','#c990b8'],h);nuvem(A,(t*14+200)%1400-160,330,.9,nc);nuvem(A,(t*9+520)%1400-160,540,.6,nc);
 c.beginPath();c.moveTo(0,1100);for(let x=0;x<=1080;x+=30)c.lineTo(x,900+S((x+rola*.1)/210+1)*45);c.lineTo(1080,1100);c.fillStyle=cor(['#a5e08a','#c3b56c','#6d6a86'],h);c.fill();
 // casinhas e árvores
 for(let i=0;i<4;i++){const x=mod(i*420+60-rola*.3,1680)-300,p=i%2;const pa=cor([['#ffb3c7','#e99a9a','#8d6a94'],['#ffe08a','#f0c070','#8a7090'],['#9adcf7','#b9b4c8','#66679c'],['#c9b3ff','#c09ad0','#6d5a9c']][i],h),te=cor([['#e4574c','#c94f4c','#6a3f6c'],['#3aa7dd','#6a86b8','#48508a']][p],h);
  A.caixa(x,820,190,185,8,pa,8);A.poli([[x-22,828],[x+95,715],[x+212,828]],te,8);A.caixa(x+28,905,54,100,8,cor(['#8a5a3a','#7a4a3a','#4a3558'],h),7);A.caixa(x+112,868,52,52,8,cor(['#dff6ff','#ffe9a0','#ffe27a'],h),7);
  const ax=x+300,f=cor(['#5db85a','#8a9a50','#3f5a5c'],h);A.caixa(ax-14,900,28,105,8,cor(['#a06a42','#8a5a48','#4a3d55'],h),0);A.circulo(ax,855,68,f,0);A.circulo(ax-45,895,46,f,0);A.circulo(ax+45,895,46,f,0)}
 c.fillStyle=cor(['#79cf6b','#a3a055','#50607a'],h);c.fillRect(0,1000,1080,60);c.fillStyle=cor(['#ffeccb','#ffd7a8','#b78fa8'],h);c.fillRect(0,1050,1080,900);A.linha([[-20,1050],[1100,1050]],cor(['#e2c597','#d9a878','#8a6890'],h),10);
 for(let i=0;i<20;i++){const y=1105+(i*131)%790,q=.6+(y-1050)/900,x=mod(i*277-rola,1400)-160;A.elipse(x,y,52*q,17*q,cor(['#f8ddb2','#f5c593','#a67f9e'],h),0)}}
const poeira=(A,x,y,t,n=5)=>{for(let i=0;i<n;i++){const q=mod(t*2+i/n,1);A.c.save();A.c.globalAlpha=.8*(1-q);A.circulo(x-q*190,y-q*60,16+q*34,'#fffdf4',0);A.c.restore()}};
const corre=t=>[-.9+S(t*15)*.3,-.9-S(t*15)*.3];
// guarda-sol planejado para que a sombra dele cubra a sombra do Jajá (pés em X,Y)
const HG=600,X=460,Y=1330,RG=350;
const sombraGS=l=>{const x=X-l.kx*264,y=Y+l.ky*264;B.linha([[x+l.kx*HG,y-l.ky*HG],[x,y]],L,20);B.elipse(x,y,RG,265,L,0)};
function guardaSol(A){const l=luz(0),c=A.c,px=X-l.kx*264+l.kx*HG,py=Y+l.ky*264-l.ky*HG,cy=py-HG+30;A.elipse(px,py,70,18,'#e2c597',0);A.caixa(px-11,cy-60,22,py-cy+60,10,'#fff',8);
 const seg=['#ff5d73','#fff','#ffd23f','#fff','#ff5d73'],xs=[-1,-.62,-.22,.22,.62,1].map(q=>px+q*RG),topo=[px,cy-215];
 for(let i=0;i<5;i++){c.beginPath();c.moveTo(...topo);const k=j=>[mix(topo[0],xs[j],.95),cy-190+abs(j-2.5)*14];c.quadraticCurveTo(...k(i),xs[i],cy);c.quadraticCurveTo((xs[i]+xs[i+1])/2,cy+46,xs[i+1],cy);c.quadraticCurveTo(...k(i+1),...topo);c.closePath();c.fillStyle=seg[i];c.fill();c.strokeStyle=L;c.lineWidth=9;c.lineJoin='round';c.stroke()}A.circulo(px,cy-222,17,'#3ec1f3',8)}
// passos de dança
const danca=(t,i=0)=>{const k=S(t*5.2);return{t:t+i,braco:[-.35+k*.85,-.35-k*.85],giro:k*.13,pulo:abs(C(t*5.2))*46,emocao:'rindo',olharX:0}};
const cenas=[
// 1. gancho: a sombra entra na frente; ele leva um susto engraçado com ela
{quem:'jaja',fala:'Quem é esse grudado no meu pé?',min:3.7,pausa:.7,sons:[['tum',.3],['tum',.65],['tum',1],['boing',1.45]],desenha(A,t,e){praca(A,t);const q=sv(t/1.35),v=t>1.4,p=t>1.4&&t<1.95?S((t-1.4)/.55*PI)*110:0,lev=t>2.7?S((t-2.7)*4)*.5:0;
 turma(A,0,[['jaja',mix(960,640,q),1240,1.02,{t:t+.4,boca:e.boca,andar:!v,vira:true,olharX:v?.6:.3,olharY:v?1:0,emocao:v&&t<2.6?'surpreso':'feliz',pulo:p,braco:v?(t<2.5?-.7:[.6,-.2+lev]):.6,giro:t>2.6?-.05:0}]])}},
// 2. o Fubá explica
{quem:'fuba',fala:'É a sua sombra, Jajá!',min:3.1,pausa:.7,sons:[['pop',.1],['plim',1.6]],desenha(A,t,e){praca(A,t+4);const a=S(t*7)*.25;
 turma(A,0,[['fuba',330,1230,.88,{t,boca:e.boca,olharX:.7,olharY:.5,braco:[.7,.25+a*.5]}],['jaja',800,1230,.88,{t:t+1,olharX:-.7,olharY:t>1?1:0,emocao:t>1.5?'surpreso':'feliz',braco:t>1.5?-.5:.6}]]);if(t>1.5)A.texto('SOMBRA!',540,430,180*A.quica((t-1.5)/.5),'#ffd23f')}},
// 3. corre
{quem:'jaja',fala:'Então eu vou fugir correndo!',min:3.4,pausa:1.2,sons:[['vup',.2],['tum',.8],['tum',1.2],['tum',1.6],['tum',2],['tum',2.4],['vup',2.9]],desenha(A,t,e){praca(A,t,0,t*900);for(let i=0;i<4;i++){const x=mod(i*340-t*1700,1500)-200;A.linha([[x,640+i*120],[x+150,640+i*120]],'rgba(255,255,255,.75)',10)}poeira(A,480,1240,t);
 turma(A,0,[['jaja',620+S(t*3)*40,1250,1,{t:t*1.5,boca:e.boca,andar:true,braco:corre(t),pulo:abs(S(t*13))*34,giro:.09,olharX:t%1.6<.8?-1:1,olharY:.4}]])}},
// 4. pergunta: a câmera fica no rosto, a sombra não aparece
{quem:'narrador',fala:'Será que a sombra ficou para trás?',pausa:2.6,sons:[['tum',.1]],desenha(A,t,e){A.c.save();A.c.translate(0,-120);A.c.translate(540,700);A.c.scale(1.5,1.5);A.c.translate(-660,-700);praca(A,t);A.c.restore();
 A.personagem('jaja',540,2230,2.05,{t,olharX:S(t*1.9),olharY:e.falando?0:.35,braco:.6,giro:S(t*1.9)*.04,emocao:'feliz'});if(!e.falando&&t>1)A.texto('FICOU?',540,440,180*(1+S(t*5)*.03),'#ffd23f')}},
// 5. resposta: ela veio junto; então ele tenta a ponta dos pés
{quem:'jaja',fala:'Ela veio! Vou na ponta dos pés!',min:4.4,pausa:1.3,sons:[['plim',.1],['boing',.35],['pop',1.9],['pop',2.65],['pop',3.4],['pop',4.15]],desenha(A,t,e){const u=Math.max(0,t-1.5),k=u*PI/.75,w=S(k),v=t<1.4;praca(A,t,0,300+u*70);const p=t>.3&&t<.85?S((t-.3)/.55*PI)*90:0;
 turma(A,0,[['jaja',620,1240,1.02,{t:t*.5,boca:e.boca,pulo:v?p:12*cl(u*4)+abs(w)*30,giro:w*.1,braco:v?-.8:[-.55+w*.15,-.55-w*.15],olharX:v?-.5:.7,olharY:v||t>3?.9:0,emocao:v?'surpreso':'feliz'}]]);if(t>1.9)A.texto('BEM QUIETINHO...',540,430,140*A.quica((t-1.9)/.5),'#a5e8ff',880)}},
// 7. guarda-sol: a sombra dele some dentro da outra
{quem:'jaja',fala:'Oba! A minha sombra sumiu!',min:3.4,pausa:.6,sons:[['vup',.1],['plim',1.1],['boing',2.2]],desenha(A,t,e){praca(A,t);const q=sv(t/1);
 turma(A,0,[['jaja',mix(900,X,q),Y,.85,{t,boca:e.boca,andar:t<1,vira:t<1,olharX:t<1?.8:S(t*3)*.6,olharY:t>1?.8:.2,braco:t<1?-.4:-.7+S(t*6)*.25,emocao:t>2.2?'rindo':'feliz',pulo:t>2.1?abs(S((t-2.1)*6))*26:0}]],sombraGS,()=>guardaSol(A))}},
// 8. pergunta
{quem:'narrador',fala:'Onde a sombra do Jajá se escondeu?',pausa:2.6,sons:[['pop',.1]],desenha(A,t,e){praca(A,t+4);turma(A,0,[['jaja',X,Y,.85,{t,olharX:S(t*1.7),olharY:.9,braco:[.5,.5],giro:S(t*1.7)*.05}]],sombraGS,()=>guardaSol(A));if(!e.falando&&t>1)A.texto('ONDE?',775,690,134*(1+S(t*5)*.03),'#ffd23f')}},
// 9. ele sai e ela reaparece
{quem:'pipa',fala:'Na sombra do guarda-sol! Olhe só!',min:4.1,pausa:.95,sons:[['pop',.1],['vup',1.9],['boing',2.8]],desenha(A,t,e){praca(A,t+9);const q=sv((t-1.7)/1.1),an=t>1.7&&t<2.8,p=t>2.85&&t<3.4?S((t-2.85)/.55*PI)*90:0;
 turma(A,0,[['pipa',190,1250,.47,{t,boca:e.boca,olharX:.8,olharY:.5,braco:[.7,-.1+S(t*6)*.2]}],['jaja',mix(X+20,860,q),Y,.85,{t:t+2,andar:an,pulo:p,olharX:t<1.7?-.7:-.5,olharY:t>2.8?1:.2,emocao:t>2.8?'surpreso':'feliz',braco:t>2.8?-.6:.5}]],sombraGS,()=>guardaSol(A))}},
// 10. ela copia tudo: brincadeira com a criança
{quem:'jaja',fala:'Ela copia tudo! Copie também!',pausa:2.5,sons:[['pop',.2],['boing',2.3],['boing',3.1],['boing',3.9],['boing',4.7],['boing',5.5]],desenha(A,t,e){praca(A,t);const m=t<2.2?0:1+(((t-2.2)/.8)|0)%4,u=A.quica(((t-2.2)%.8)/.4),b=[[.4,-.4+S(t*7)*.3],[-.75,-.75],[-.75,.75],[.75,-.75],[0,0]][m];
 turma(A,0,[['jaja',640,1240,1.02,{t,boca:e.boca,braco:b,giro:[0,0,.12,-.12,0][m],pulo:m?S(cl(((t-2.2)%.8)/.35)*PI)*45:0,emocao:m?'rindo':'feliz',olharY:m?0:.3}]]);if(m)A.texto('COPIE!',540,430,180*(1+.05*(1-cl(u))),'#a8f07a')}},
// 11. entardece: a sombra estica
{quem:'narrador',fala:'O sol foi baixando, e a sombra esticou!',min:4.1,pausa:.7,sons:[['vup',.6],['vup',1.6],['vup',2.6],['plim',3.5]],desenha(A,t,e){const h=sv(t/3.6);praca(A,t,h);turma(A,h,[['jaja',780,1200,.88,{t,olharX:-.8,olharY:.8,emocao:h>.45?'surpreso':'feliz',braco:h>.45?-.4:.6}]])}},
// 12. ele se acha comprido
{quem:'jaja',fala:'Nossa! Como eu fiquei comprido!',min:3.4,pausa:.6,sons:[['pop',.2],['boing',1.9]],desenha(A,t,e){praca(A,t+4,1);const k=A.quica((t-1.8)/.6);turma(A,1,[['jaja',780,1200,.88,{t,boca:e.boca,olharX:-.7,olharY:t<1.8?.8:0,braco:[mix(.4,-.85,k),mix(.4,-.85,k)],giro:t>2?S(t*5)*.05:0,emocao:'feliz'}]])}},
// 13. dança com todo mundo
{quem:'narrador',fala:'Agora, dance com a sua sombra!',pausa:2.85,sons:[['plim',.1],['tum',2.1],['pop',2.4],['tum',2.7],['pop',3],['tum',3.3],['pop',3.6],['tum',3.9],['pop',4.2],['tum',4.5],['pop',4.8]],desenha(A,t,e){praca(A,t+8,1);turma(A,1,[['pipa',320,1180,.56,danca(t,1)],['jaja',620,1230,.68,danca(t)],['fuba',905,1180,.56,danca(t,2)]]);if(!e.falando&&t>1)A.texto('DANCE!',480,430,190*(1+S(t*10.4)*.04),'#ff9fc4')}},
// 14. tchau: o sol se põe e a sombra vai embora com ele
{quem:'jaja',fala:'Tchau, sombra! Até amanhã!',min:4.6,pausa:1.4,sons:[['pop',.2],['plim',3.2]],desenha(A,t,e){const h=1+sv((t-1)/3.2)*.95;praca(A,t+12,h);const f=t>3.2;
 turma(A,h,[['jaja',700,1200,.85,{t,boca:e.boca,olharX:-.5,olharY:.7,braco:[-.85+S(t*8)*.35,.6],emocao:f?'rindo':'feliz'}]]);if(f)A.texto('FIM!',480,430,210*A.quica((t-3.2)/.6),'#ffd23f')}}];
module.exports={titulo:'A sombra do Jajá 🐊',
descricao:'O Jajá descobriu a própria sombra e tentou fugir dela! Correu, andou na ponta dos pés e foi para o guarda-sol, mas ela copia tudo. Chame um adulto, procure a sua sombra no chão e dance com ela.\n#desenhoinfantil #sombra #turmadofubá',
capa:{texto:'QUE SOMBRA!',t:1.72},musica:{bpm:116,tom:62,melodia:[0,null,3,null,7,null,3,null,5,7,8,7,5,null,2,null,0,null,3,null,7,null,10,null,8,7,5,2,0,null,null,null],baixo:[0,0,5,7,0,8,5,7]},cenas};
