// A Nuvem Amiga: a nuvenzinha só chove no Fubá. Ela só queria um amigo.
const L='#3b2a3f',PI=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,p)=>a+(b-a)*p,sv=p=>{p=cl(p);return p*p*(3-2*p)};
// caminho por pontos [[tempo,x,y],...] com aceleração suave entre eles
const via=(t,ps)=>{if(t<=ps[0][0])return ps[0].slice(1);for(let i=1;i<ps.length;i++)if(t<ps[i][0]){const a=ps[i-1],b=ps[i],q=sv((t-a[0])/(b[0]-a[0]));return[lp(a[1],b[1],q),lp(a[2]||0,b[2]||0,q)]}return ps.at(-1).slice(1)};
const CH=1600; // chão do Fubá
const topo=(y,s)=>y-590*s; // alto da cabeça
// nuvenzinha com rosto. Largura ~390 e altura ~230 na escala 1; origem no meio
function nuvem(A,x,y,s,o={}){const c=A.c,t=o.t||0,emo=o.emo||'feliz',bl=[[-125,18,66],[-58,-42,82],[42,-56,96],[124,10,72],[-40,32,60],[45,34,60]],ab=1+sin(t*3.2)*.025;
 A.grupo(x,y+sin(t*2.4)*8,[s*ab,s/ab],(o.giro||0)+sin(t*1.7)*.03,()=>{
  if(o.abraco)for(const l of[-1,1])A.elipse(l*165,45,62,30,'#e4efff',9,l*(o.abraco));
  for(const[a,b,r]of bl)A.circulo(a,b,r+9,L,0);for(const[a,b,r]of bl)A.circulo(a,b,r,'#cfe1fb',0);
  for(const[a,b,r]of bl)A.circulo(a-5,b-10,r-13,'#fff',0);A.caixa(-125,-22,250,72,36,'#fff',0);
  const ox=(o.olharX||0)*11,oy=(o.olharY||0)*11,ps=t%3.3<.13&&emo!=='rindo';
  for(const q of[-50,50]){if(emo==='rindo'||ps){c.beginPath();c.arc(q,-2,23,PI,2*PI);c.strokeStyle=L;c.lineWidth=10;c.lineCap='round';c.stroke()}
   else{A.circulo(q,-10,30,'#fff',7);A.circulo(q+ox,-10+oy,18,L,0);A.circulo(q+ox-6,-17+oy,6.5,'#fff',0)}}
  if(emo==='triste'){A.linha([[-78,-52],[-38,-64]],L,8);A.linha([[78,-52],[38,-64]],L,8)}
  A.elipse(-96,28,21,14,'#ff9fb4',0);A.elipse(96,28,21,14,'#ff9fb4',0);
  c.beginPath();if(emo==='rindo'){c.moveTo(-27,22);c.quadraticCurveTo(0,30,27,22);c.quadraticCurveTo(24,60,0,60);c.quadraticCurveTo(-24,60,-27,22);c.fillStyle='#a3324a';c.fill()}
  else if(emo==='triste')c.arc(0,56,24,PI*1.2,PI*1.8);else c.arc(0,16,24,PI*.15,PI*.85);c.strokeStyle=L;c.lineWidth=8;c.lineCap='round';c.stroke();
  if(o.lagrima){const k=(t*.7)%1;c.globalAlpha=1-k*k;gota(A,-62,30+k*70,.9)}})}
function gota(A,x,y,s=1){const c=A.c;c.beginPath();c.moveTo(x,y-26*s);c.bezierCurveTo(x+6*s,y-10*s,x+13*s,y-2*s,x+13*s,y+7*s);c.arc(x,y+7*s,13*s,0,PI);c.bezierCurveTo(x-13*s,y-2*s,x-6*s,y-10*s,x,y-26*s);c.closePath();c.fillStyle='#3fb4f2';c.fill();c.strokeStyle='#2272b8';c.lineWidth=4;c.stroke()}
// chuva que cai de (x,y) e para no que estiver embaixo; fim(px) diz a altura onde a gota bate
function chuva(A,x,y,larg,t,fim,n=16){const c=A.c;if(t<=0)return;for(let i=0;i<n;i++){const px=x-larg/2+larg*((i*.618+.09)%1),y1=typeof fim==='function'?fim(px):fim,per=(y1-y)/950,k0=t/per-abs(sin(i*12.99+1)*437.58)%1;if(k0<0)continue;const k=k0%1,q=k/.86;
 if(q<1)gota(A,px,lp(y,y1-14,q),.95);else{const u=(k-.86)/.14;c.save();c.globalAlpha=1-u*.8;for(const d of[-1,0,1])A.circulo(px+d*(12+u*26),y1-10-sin(u*PI)*(d?24:36),7,'#3fb4f2',0);c.restore()}}}
const nele=(x,y,s)=>px=>abs(px-x)<185*s?topo(y,s)+10:y+20;
const poca=(A,x,y,r)=>{if(r>1){A.elipse(x,y,r,r*.17,'#7fd3f5',0);A.elipse(x-r*.25,y-r*.03,r*.35,r*.045,'#c9f0ff',0)}};
function folhas(A,x,y,s,cor='#4fb257'){const b=[[-215,40,95],[-120,-50,115],[0,-85,125],[120,-50,115],[215,40,95],[-90,60,110],[90,60,110]];A.grupo(x,y,s,0,()=>{for(const[a,d,r]of b)A.circulo(a,d,r+9,L,0);for(const[a,d,r]of b)A.circulo(a,d,r,cor,0);for(const[a,d]of[[-190,10],[-105,-85],[20,-120],[130,-70],[205,20],[-40,20],[75,30]])A.linha([[a-20,d],[a,d-14],[a+20,d]],'#7bd16f',9)})}
function ramo(A,x,y,rot){A.grupo(x,y,1,rot,()=>{A.linha([[0,40],[0,-70]],L,20);A.linha([[0,40],[0,-70]],'#8a5a3a',9);for(const[a,b,r]of[[-34,-40,-.7],[34,-55,.7],[-30,-90,-.4],[28,-105,.4],[0,-125,0]])A.elipse(a,b,17,34,'#5cc463',7,r)})}
function arvore(A,x,y){A.poli([[x-42,y],[x-28,y-500],[x+28,y-500],[x+42,y]],'#a56b42');A.linha([[x-8,y-60],[x-6,y-190]],'#7f4f2e',8);folhas(A,x,y-560,.92,'#58b84b')}
function feno(A,x,y){for(const[a,b]of[[-115,0],[115,0],[0,-112]]){A.caixa(x+a-112,y+b-112,224,112,18,'#ffd35c');for(const k of[-50,30])A.linha([[x+a+k,y+b-100],[x+a+k,y+b-14]],'#d79a2b',8)}}
function arco(A,cx,cy,R,p,w=34){const c=A.c;c.save();['#ff5d5d','#ff9f3d','#ffdf4a','#66cf66','#43b6f0','#4c6fe0','#a06be8'].forEach((k,i)=>{c.beginPath();c.arc(cx,cy,R-i*w,PI,PI+PI*cl(p)+.001);c.strokeStyle=k;c.lineWidth=w+1.5;c.lineCap='butt';const r=R-i*w;c.stroke();const pe=x=>{c.beginPath();c.moveTo(x,cy-1);c.lineTo(x,1345);c.stroke()};if(p>0)pe(cx-r);if(p>=1)pe(cx+r)});c.beginPath();c.moveTo(0,1420);for(let x=0;x<=1080;x+=30)c.lineTo(x,1330+sin(x/260+3)*40);c.lineTo(1080,1420);c.fillStyle='#79cf6b';c.fill();c.restore()}
const coracao=(A,x,y,s,cor='#ff5d73')=>A.grupo(x,y,s,0,()=>{const c=A.c;c.beginPath();c.moveTo(0,38);c.bezierCurveTo(-70,-8,-42,-58,0,-24);c.bezierCurveTo(42,-58,70,-8,0,38);c.closePath();c.fillStyle=cor;c.fill();c.strokeStyle=L;c.lineWidth=8;c.lineJoin='round';c.stroke()});
const casa=(A,e)=>A.fundo('campo',e.T+50);
// lugar do Fubá na cena da corrida; a nuvem usa o mesmo com atraso
const corre=t=>via(t,[[.1,300],[1.5,800],[2.4,800],[3.9,270]])[0];
const VX=850; // árvore
function esconde(A,e){A.fundo('fazenda',e.T+50)}
const cenas=[
{quem:'narrador',fala:'Está chovendo só no Fubá!',min:4.8,sons:[['plim',.1],['vup',2.7],['boing',3.4]],desenha(A,t,e){casa(A,e);
 const x=via(t,[[2.6,430],[3.3,615]])[0],nx=via(t,[[2.9,430],[3.7,615]])[0],ny=lp(330,650,A.quica((t+.35)/.7));
 A.personagem('jaja',165,1420,.6,{t,olharX:.8,olharY:-.2,emocao:'feliz'});A.personagem('pipa',920,1420,.6,{t:t+1,vira:true,olharX:.8,olharY:-.2});
 poca(A,430,CH+22,170*sv(t/1.5));poca(A,615,CH+22,150*sv((t-3.6)/1));
 A.personagem('fuba',x,CH,.92,{t,emocao:t>.6?'surpreso':'feliz',olharY:-1,olharX:(nx-x)/200,andar:t>2.6&&t<3.3,braco:t>2.6&&t<3.3?.5:-.15+sin(t*6)*.1});
 chuva(A,nx,ny+75,300,t+.55,nele(x,CH,.92));nuvem(A,nx,ny,1.08,{t,olharY:.9,olharX:(x-nx)/150})}},
{quem:'fuba',fala:'Essa nuvem está me seguindo!',min:4.9,sons:[['vup',.1],['boing',1.6],['vup',2.4],['boing',4]],desenha(A,t,e){casa(A,e);const x=corre(t),nx=corre(t-.45)+(t>1.9&&t<2.4?sin((t-1.9)*20)*8:0),an=(t>.1&&t<1.5)||(t>2.4&&t<3.9),esq=t>2.4;
 A.personagem('fuba',x,CH,.92,{t,boca:e.boca,andar:an,vira:esq,emocao:an?'feliz':'surpreso',olharX:an?1:0,olharY:an?-.2:-1,braco:an?[.2+sin(t*13)*.5,.2-sin(t*13)*.5]:-.3});
 chuva(A,nx,740,280,t+3,nele(x,CH,.92));nuvem(A,nx,650,1,{t:t+.3,emo:'feliz',olharX:cl((x-nx)/120,-1,1),olharY:.7,giro:(x-nx)/1800})}},
{quem:'fuba',fala:'Vou fingir que sou uma moita!',min:6.4,sons:[['pop',.2],['vup',1.2],['plim',4.1],['boing',4.5]],desenha(A,t,e){casa(A,e);const ach=t>4.2,[nx,ny]=via(t,[[1.1,-260,620],[2.2,430,620],[2.6,430,620],[3.3,850,620],[3.7,850,620],[4.2,540,640]]);
 const est=t>1.6&&t<4.2;A.personagem('fuba',540,CH+30,1,{t,boca:e.boca,emocao:ach?'surpreso':'feliz',olharX:ach?0:cl((nx-540)/330,-1,1),olharY:t>1.2?-.9:0,braco:[-.95,-.95],giro:est?0:sin(t*5)*.02});
 for(const l of[-1,1])ramo(A,540+l*212,CH+30-368,l*.25+(est?0:sin(t*7)*.12));
 folhas(A,540,CH-30,1.25);
 if(ach)chuva(A,nx,ny+75,300,t-4.2,px=>abs(px-540)<150?topo(CH+30,1)+10:CH-330);
 nuvem(A,nx,ny,1.05,{t,emo:ach?'rindo':'feliz',olharX:t<2.2?.5:t<2.6?sin(t*16)*.9:t<3.3?1:-1,olharY:t<3.4?.2:.8});
 if(ach)A.texto('ACHOU!',540,380,180*A.quica((t-4.2)/.6),'#ffd23f')}},
{quem:'fuba',fala:'Agora eu tenho um guarda-chuva!',min:6.6,sons:[['pop',.15],['vup',2.9],['boing',4.1],['plim',4.5]],desenha(A,t,e){casa(A,e);const s=.9,x=390,px=572,yc=790,ab=A.quica((t-.05)/.6),den=t>4.05,c=A.c;
 const[nx,ny]=via(t,[[2.6,572,400],[3.3,170,600],[4.05,385,885]]),ns=via(t,[[2.9,1],[4.05,.66]])[0];
 if(t>1&&t<2.7)chuva(A,572,490,300,t-1,p=>yc-sin(Math.acos(cl((p-px)/350,-1,1)))*215,14);
 A.linha([[px,yc-200],[px,CH-230]],L,30);A.linha([[px,yc-200],[px,CH-230]],'#ffcf5c',14);
 // copa
 A.grupo(px,yc,[ab*1.05,ab],0,()=>{const arcos=()=>{c.beginPath();c.moveTo(-340,0);c.bezierCurveTo(-330,-290,330,-290,340,0);for(let i=3;i>=0;i--){const a=-340+i*170;c.quadraticCurveTo(a+85,-48,a,0)}c.closePath()};arcos();c.fillStyle='#ff5d73';c.fill();c.save();c.clip();c.beginPath();c.moveTo(0,-230);c.quadraticCurveTo(-150,-130,-170,10);c.lineTo(0,10);c.closePath();c.fillStyle='#ffd23f';c.fill();c.beginPath();c.moveTo(0,-230);c.quadraticCurveTo(300,-150,340,10);c.lineTo(170,10);c.quadraticCurveTo(150,-130,0,-230);c.fill();c.restore();arcos();c.strokeStyle=L;c.lineWidth=11;c.lineJoin='round';c.stroke();A.circulo(0,-226,17,'#ffcf5c',8)});
 A.personagem('fuba',x,CH,s,{t,boca:e.boca,emocao:den?'surpreso':t>2.2&&t<3.1?'rindo':'feliz',olharX:den?0:t>3.1?-.7:.2,olharY:t>3.1||t<1?-1:-.3,braco:[den?-.1:.6,-.9]});
 A.elipse(px,CH-336*s,30,26,'#c98a55',8);
 if(den)chuva(A,nx,ny+48,190,t-4.05,nele(x,CH,s),12);
 nuvem(A,nx,ny,ns,{t,emo:den?'rindo':'feliz',olharX:t<2.6?-.4:.6,olharY:.9})}},
{quem:'narrador',fala:'Onde está a nuvem? Aponte para ela!',pausa:3.4,sons:[['pop',.1]],desenha(A,t,e){esconde(A,e);const k=sin(t*2.1);
 const nx=VX-112-Math.max(0,k)*34;chuva(A,VX-150,1010,150,t+3,1490,7);poca(A,VX-160,1500,95);nuvem(A,nx,905,.9,{t,olharX:-1});
 arvore(A,VX,1500);feno(A,530,1400);
 const o=via(t,[[.4,-1],[1.2,-1],[1.6,1],[2.4,.2],[3,-1],[4,-1],[4.4,.3]])[0];A.personagem('fuba',215,CH+50,.86,{t,emocao:'feliz',olharX:o,olharY:-.4,braco:[-.5+sin(t*4)*.15,.5],giro:o*.03});
 A.texto('CADÊ?',400,420,170*(1+.04*sin(t*5)),'#ffd23f')}},
{quem:'fuba',fala:'Ela está atrás da árvore!',min:3.7,sons:[['plim',.2],['pop',.3],['boing',2.2]],desenha(A,t,e){esconde(A,e);const[nx,ny]=via(t,[[.1,VX-112,905],[.9,560,700]]),fr=t>.35;poca(A,VX-160,1500,95);if(!fr)nuvem(A,nx,ny,.9,{t,olharX:-1});arvore(A,VX,1500);feno(A,530,1400);
 const tr=t>2.1;A.personagem('fuba',215,CH+50,.86,{t,boca:e.boca,emocao:'surpreso',olharX:.6,olharY:-1,braco:[.6,-.95]});
 if(fr)nuvem(A,nx,ny,.95,{t,emo:tr?'triste':'feliz',olharX:-.7,olharY:.8,lagrima:tr});
 A.texto('AQUI!',560,440,170*A.quica((t-.4)/.6),'#a8f07a')}},
{quem:'narrador',fala:'Ela quer um sorvete, um chapéu ou um amigo?',pausa:3.3,sons:[['pop',.75],['pop',1.45],['pop',2.3]],desenha(A,t,e){casa(A,e);const c=A.c,dv=e.dur-3.45,ts=[.22,.5,.8].map(q=>q*dv);
 nuvem(A,540,520,1.15,{t,emo:'triste',olharY:.8,lagrima:true});
 [218,540,862].forEach((x,i)=>{const m=A.quica((t-ts[i])/.5);if(m<=0)return;A.grupo(x,900,m*.89*(1+.025*sin(t*4+i*2)),0,()=>{A.circulo(0,0,150,'#fff',11);
  if(i===0){A.poli([[-52,5],[52,5],[0,112]],'#e9a94f');A.linha([[-22,30],[18,66]],'#b97b32',6);A.linha([[22,30],[-18,66]],'#b97b32',6);A.circulo(0,-30,58,'#ff9fc0');A.circulo(-20,-48,9,'#fff',0);A.circulo(4,-92,17,'#ff5d73',8)}
  else if(i===1){A.elipse(0,42,112,26,'#8d6bf0');c.beginPath();c.moveTo(-66,40);c.lineTo(-58,-62);c.quadraticCurveTo(0,-84,58,-62);c.lineTo(66,40);c.quadraticCurveTo(0,58,-66,40);c.closePath();c.fillStyle='#8d6bf0';c.fill();c.strokeStyle=L;c.lineWidth=9;c.lineJoin='round';c.stroke();A.poli([[-64,10],[64,10],[66,38],[-66,38]],'#ffd23f',7)}
  else{A.personagem('fuba',-52,92,.24,{t,emocao:'rindo',braco:[.5,-.3]});A.personagem('jaja',52,92,.24,{t,emocao:'rindo',braco:[-.3,.5]});coracao(A,0,-98,.55)}})});
 A.personagem('fuba',540,CH+70,.86,{t,emocao:'feliz',olharY:-1,olharX:sin(t*1.8)*.8,braco:[.6,-1.05+sin(t*5)*.08]})}},
{quem:'fuba',fala:'Ela só queria um amigo!',min:4.4,sons:[['plim',.1],['vup',.5],['boing',1.4],['plim',1.9]],desenha(A,t,e){casa(A,e);const q=sv((t-.4)/1),ab=t>1.35,w=ab?sin(t*4)*.05:0;
 for(let i=0;i<8&&ab;i++){const k0=(t-1.35)*.4-(i*.29)%1;if(k0<0)continue;const k=k0%1;A.c.save();A.c.globalAlpha=Math.min(1,(1-k)*4);coracao(A,120+(i*271)%860,1250-k*620,.7+.25*(i%3),i%2?'#ff5d73':'#ff9fc0');A.c.restore()}
 A.personagem('fuba',620,CH+30,1.05,{t,boca:e.boca,emocao:ab&&!e.falando?'rindo':'feliz',olharX:-.8,olharY:ab?0:-.6,braco:ab?[.12,.4]:[-.9,-.9],giro:w});
 nuvem(A,lp(300,268,q)+w*160,lp(640,1240,q),lp(1,1.02,q),{t,emo:ab?'rindo':'feliz',olharX:.9,olharY:.5,abraco:ab?-.35:0,giro:w*1.4+q*.08});
 if(ab)A.texto('AMIGOS!',540,440,180*A.quica((t-1.4)/.6),'#ff9fc0')}},
{quem:'narrador',fala:'A chuva com o sol faz um arco-íris!',min:5,sons:[['plim',.6],['vup',1.2],['plim',2.4],['boing',3.1]],desenha(A,t,e){casa(A,e);arco(A,540,1150,490,sv((t-.9)/1.5));const f=t>2.4;
 ['jaja','fuba','pipa'].forEach((n,i)=>{const pu=f?abs(sin(t*5.5+i))*45:0;A.personagem(n,[190,540,890][i],CH+(i===1?40:-20),[.72,.82,.72][i],{t:t+i,emocao:f?'rindo':'surpreso',olharY:-1,olharX:[.5,0,0][i],braco:f?-1:-.2,pulo:pu,vira:n==='pipa'})});
 chuva(A,250,660,230,t+2,px=>px<325?topo(CH-20,.72)-40:1440,12);nuvem(A,250,590,.92,{t,emo:'rindo'});
 if(f)A.texto('ARCO-ÍRIS!',540,390,170*A.quica((t-2.4)/.6),'#ffd23f',760)}},
{quem:'jaja',fala:'Agora eu também tenho uma nuvem!',min:5.4,sons:[['pop',.2],['boing',1.2],['plim',3.3]],desenha(A,t,e){casa(A,e);arco(A,540,1150,490,1);const f=t>3.2;if(f)A.confete(t,26);const ny=lp(200,800,A.quica((t+.1)/.9)),jx=830,fx=235;
 poca(A,jx,CH+22,170*sv((t-1)/1.5));poca(A,fx,CH+22,160);
 A.personagem('pipa',520,1440,.55,{t:t+1,emocao:f?'rindo':'feliz',olharX:.6,olharY:-.4,braco:f?-1:.5,pulo:f?abs(sin(t*6))*30:0});
 A.personagem('fuba',fx,CH,.82,{t,emocao:'rindo',braco:f?-.9:.3,pulo:f?abs(sin(t*5.5))*40:0});
 A.personagem('jaja',jx,CH,.82,{t:t+.5,boca:e.boca,emocao:f&&!e.falando?'rindo':t<1.2?'surpreso':'feliz',olharY:-1,braco:f?-.9:-.3,pulo:f?abs(sin(t*5.5+1))*40:0});
 chuva(A,fx,890,240,t+3,nele(fx,CH-(f?40:0),.82),12);nuvem(A,fx,820,.86,{t,emo:'rindo'});
 chuva(A,jx,ny+45,180,t-.9,nele(jx,CH-(f?40:0),.82),10);nuvem(A,jx,ny,.62,{t:t+1,emo:t>1.2?'rindo':'feliz',olharY:.8});
 if(f)A.texto('FIM!',540,420,200*A.quica((t-3.2)/.6),'#ffd23f')}}];
module.exports={titulo:'A nuvem que só chove no Fubá 🌧️',
descricao:'Uma nuvenzinha segue o Fubá para todo lado e só chove nele! Ele se esconde, vira moita, abre o guarda-chuva... Será que a criança acha a nuvem e adivinha o que ela quer? #desenhoinfantil #amizade #turmadofuba',
capa:{texto:'SÓ NELE?',t:2},musica:{bpm:112,tom:62,melodia:[0,null,4,7,null,9,7,null,5,null,4,2,null,4,null,null,0,null,4,7,null,12,9,null,7,5,4,2,0,null,null,null],baixo:[0,5,0,7,0,5,7,0]},cenas};
