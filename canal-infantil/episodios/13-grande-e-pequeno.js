// Grande e Pequeno: as camisetas da festa foram trocadas. A graça é sempre a roupa, nunca o corpo de ninguém.
const L='#3b2a3f',PI=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs;
const COR={G:['#9b6bf2','#7b4bd6'],M:['#3ec1f3','#1f97cb'],P:['#ff5d73','#d93c55']};
const ESC={jaja:1.12,fuba:.8,pipa:.56}; // tamanho dos três quando estão juntos
// medida de cada camiseta em cada corpo (unidades do corpo): ny gola, W meia largura, h altura, om ombro, ml manga, mw largura da manga
const FIT={jajaG:{ny:-335,W:156,h:245,nk:70,om:[108,95],ml:88,mw:74},fubaM:{ny:-335,W:180,h:255,nk:70,om:[122,100],ml:88,mw:76},pipaP:{ny:-335,W:164,h:238,nk:66,om:[110,85],ml:74,mw:76},
 fubaP:{ny:-335,W:172,h:128,nk:70,om:[126,88],ml:40,mw:62,em:.72},pipaG:{ny:-322,W:262,h:316,nk:128,om:[165,85],ml:270,mw:124,em:1.35}};
function emblema(A,tp,s){const c=A.c;if(tp==='G')A.estrela(0,0,58*s,'#ffd23f');
 else if(tp==='M'){A.circulo(0,4,40*s,'#ff9f2e',8);A.elipse(24*s,-40*s,26*s,12*s,'#58b84b',6,-.5)}
 else{c.beginPath();c.moveTo(0,46*s);c.bezierCurveTo(-84*s,-8*s,-44*s,-66*s,0,-24*s);c.bezierCurveTo(44*s,-66*s,84*s,-8*s,0,46*s);c.closePath();c.fillStyle='#fff';c.fill();c.strokeStyle=L;c.lineWidth=8;c.lineJoin='round';c.stroke()}}
// manga: tubo do ombro até a ponta; a = ângulo do braço (positivo desce), cai = quanto a ponta despenca, k = encurtamento
function manga(A,tp,l,f,a,cai=0,k=1){const c=A.c,[x0,y0]=f.om,dx=cos(a)*f.ml*k,dy=sin(a)*f.ml,P=q=>[l*(x0-12+dx*q),y0+dy*q+cai*q*q];
 const pts=(a,b)=>{const r=[];for(let i=0;i<=10;i++)r.push(P(a+(b-a)*i/10));return r};
 const tr=(p,cor,w)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.strokeStyle=cor;c.lineWidth=w;c.lineCap='butt';c.lineJoin='round';c.stroke()};
 const n=9/Math.max(60,Math.hypot(dx,dy+2*cai));tr(pts(0,1+n),L,f.mw+18);tr(pts(0,1),COR[tp][0],f.mw);tr(pts(1-16/f.ml,1),'#fff',f.mw)}
// camiseta com origem no meio da gola
function camisa(A,tp,f,o={}){const c=A.c,W=f.W,h=o.h??f.h,b=o.br||[.7,.7],ck=o.cai||[0,0],kk=o.kk||[1,1];
 [-1,1].forEach((l,i)=>manga(A,tp,l,f,b[i],ck[i],kk[i]));
 c.beginPath();c.moveTo(-f.nk,0);c.quadraticCurveTo(-W*.8,h*.06,-W*.9,h*.3);c.quadraticCurveTo(-W*1.03,h*.6,-W*.98,h);c.quadraticCurveTo(0,h+34,W*.98,h);c.quadraticCurveTo(W*1.03,h*.6,W*.9,h*.3);c.quadraticCurveTo(W*.8,h*.06,f.nk,0);c.quadraticCurveTo(0,f.nk*.5,-f.nk,0);c.closePath();c.fillStyle=COR[tp][0];c.fill();c.save();c.clip();
 c.beginPath();c.moveTo(-W*1.1,h-24);c.quadraticCurveTo(0,h+10,W*1.1,h-24);c.strokeStyle='#fff';c.lineWidth=12;c.stroke();
 if(f.W>200)for(const q of[-.62,-.3,.34,.66]){c.beginPath();c.moveTo(q*W*.8,h*.62);c.quadraticCurveTo(q*W,h*.8,q*W*1.05,h);c.strokeStyle=COR[tp][1];c.lineWidth=9;c.lineCap='round';c.stroke()}
 c.restore();c.beginPath();c.moveTo(-f.nk,0);c.quadraticCurveTo(-W*.8,h*.06,-W*.9,h*.3);c.quadraticCurveTo(-W*1.03,h*.6,-W*.98,h);c.quadraticCurveTo(0,h+34,W*.98,h);c.quadraticCurveTo(W*1.03,h*.6,W*.9,h*.3);c.quadraticCurveTo(W*.8,h*.06,f.nk,0);c.strokeStyle=L;c.lineWidth=9;c.lineJoin='round';c.stroke();
 A.elipse(0,0,f.nk,f.nk*.3,COR[tp][1],9);
 const es=f.em||1,ey=f.em?h*.6:h*.56;A.grupo(0,ey,[es*(o.estica||1),es],0,()=>emblema(A,tp,1))}
// caminho da cabeça, para redesenhar a cabeça por cima da gola
const CAB={fuba:c=>{c.rect(-200,-760,400,300);c.roundRect(-177,-585,354,295,128)},jaja:c=>{c.rect(-200,-700,400,250);c.roundRect(-183,-467,366,152,74)},
 pipa:c=>{c.rect(-70,-640,140,120);c.moveTo(141,-440);c.arc(0,-440,141,0,2*PI);c.moveTo(-74,-440);c.lineTo(80,-456);c.lineTo(185,-445);c.lineTo(238,-385);c.lineTo(237,-294);c.lineTo(228,-296);c.lineTo(190,-332);c.lineTo(110,-339);c.lineTo(80,-270);c.lineTo(-60,-270);c.closePath()}};
function veste(A,nome,x,y,s,o,tp,co={}){const c=A.c,f=co.f||FIT[nome+tp],t=o.t||0;o={...o};const b=Array.isArray(o.braco)?o.braco:[o.braco??.7,o.braco??.7];
 if(nome+tp==='pipaG')o.braco=1.1;A.personagem(nome,x,y,s,o);const resp=1+sin(t*3)*.012,gi=o.giro||0,ex=s*(o.vira?-1:1)/resp,ey=s*resp,py=y-(o.pulo||0);
 A.grupo(x,py,[ex,ey],gi,()=>A.grupo(0,co.ny??f.ny,1,0,()=>camisa(A,tp,f,{br:b,...co})));
 c.save();c.translate(x,py);c.rotate(gi);c.scale(ex,ey);if(co.ny!=null){c.beginPath();c.rect(-500,-900,1000,900+co.ny);c.clip()}c.beginPath();CAB[nome](c);c.clip();c.scale(1/ex,1/ey);c.rotate(-gi);c.translate(-x,-py);A.personagem(nome,x,y,s,o);c.restore()}
const dono={G:'jaja',M:'fuba',P:'pipa'};
const plana=(A,tp,x,y,rot=0,k=1,br=[.95,.95])=>A.grupo(x,y,ESC[dono[tp]]*k,rot,()=>camisa(A,tp,FIT[dono[tp]+tp],{br}));
// camiseta M virada chapéu de coelho na cabeça do Jajá
function chapeu(A,x,y,s,o){const c=A.c,t=o.t||0;A.grupo(x,y-(o.pulo||0)-4*s,s,o.giro||0,()=>{const w=sin(t*5)*10;
 for(const l of[-1,1])for(const[cor,lw]of[[L,88],['#3ec1f3',70]]){c.beginPath();c.moveTo(l*52,-665);l<0?c.quadraticCurveTo(-85,-800,-80+w,-880-(cor===L?9:0)):c.bezierCurveTo(70,-800,120,-880,190,-835+w),l>0&&c.lineTo(212+(cor===L?6:0),-796+w+(cor===L?9:0));c.strokeStyle=cor;c.lineWidth=lw;c.lineCap='butt';c.lineJoin='round';c.stroke()}
 c.beginPath();c.moveTo(-140,-618);c.bezierCurveTo(-150,-760,150,-760,140,-618);c.quadraticCurveTo(0,-585,-140,-618);c.closePath();c.fillStyle='#3ec1f3';c.fill();c.strokeStyle=L;c.lineWidth=9;c.lineJoin='round';c.stroke();
 c.beginPath();c.moveTo(-128,-636);c.quadraticCurveTo(0,-606,128,-636);c.strokeStyle='#fff';c.lineWidth=11;c.stroke();A.grupo(0,-672,.62,0,()=>emblema(A,'M',1))})}
function bandeiras(A,t,y0=60){const p=x=>y0+sin(x/1080*PI)*80+sin(t*1.5)*4,q=[];for(let x=0;x<=1080;x+=40)q.push([x,p(x)]);A.linha(q,L,7);for(let i=0;i<9;i++){const x=60+i*120;A.grupo(x,p(x),1,sin(t*2+i)*.08,()=>A.poli([[-36,0],[36,0],[0,76]],['#ff5d73','#ffd23f','#3ec1f3','#6bd66b','#b07cf7'][i%5],7))}}
function balao(A,x,y,cor,t,f){const dy=sin(t*1.4+f)*14;A.linha([[x,y+100+dy],[x+12,y+190+dy],[x-6,y+290+dy]],L,5);A.poli([[x-15,y+118+dy],[x+15,y+118+dy],[x,y+94+dy]],cor,7);A.elipse(x,y+dy,82,102,cor,9);A.elipse(x-30,y-40+dy,13,25,'rgba(255,255,255,.6)',0,.4)}
function sala(A,t){A.fundo('quarto',t);A.caixa(50,640,330,775,20,'#d99b62',9);A.caixa(74,668,136,700,12,'#eab67e',8);A.caixa(220,668,136,700,12,'#eab67e',8);A.circulo(192,1020,11,'#ffd23f',6);A.circulo(238,1020,11,'#ffd23f',6);bandeiras(A,t)}
const opcoes=(A,t,g='GRANDE',p='ou pequena?')=>{A.texto(g,540,380,205*A.quica(t/.5),'#ffd23f',860);if(t>.5)A.texto(p,540,540,100*A.quica((t-.5)/.5),'#a8f07a',700)};
const CH=1620;
// varal com as camisetas e a turma embaixo
const VX={G:285,M:640,P:900},VY=590,PX={pipa:150,fuba:415,jaja:760};
function varal(A,t,tem,bal){A.linha([[0,560],[540,592],[1080,560]],'#fff3dd',17);A.linha([[0,560],[540,592],[1080,560]],'#c9a27a',7);
 for(const tp of tem){const r=sin(t*2.2+VX[tp])*.025+(bal===tp?sin(t*6)*.09:0);A.grupo(VX[tp],VY,1,r,()=>{plana(A,tp,0,12);for(const l of[-1,1])A.caixa(l*FIT[dono[tp]+tp].nk*ESC[dono[tp]]*.95-9,-34,18,58,6,'#ffd23f',6)})}}
function turma(A,t,e,quem,vest,o={}){for(const n of['jaja','fuba','pipa']){const v={t:t+n.length*.3+(n==='fuba'?1:0),boca:n===quem?e.boca:0,...(o[n]||{})};vest[n]?veste(A,n,PX[n],CH-(n==='fuba'?0:0),ESC[n],v,vest[n]):A.personagem(n,PX[n],CH,ESC[n],v)}}
// a camiseta voa do varal até o dono
const voa=(quem,tp,fala,antes,depois,tx,cor)=>({quem,fala,min:3,pausa:.6,sons:[['vup',.25],['boing',1.05],['plim',1.2]],desenha(A,t,e){sala(A,t);const q=A.suave((t-.25)/.8),ok=t>1.05,s=ESC[quem],v={};
 for(const k in antes)v[k]=antes[k];if(ok)v[quem]=tp;varal(A,t,ok?depois:[...depois,...(t<.25?[tp]:[])]);const am=ok?Math.exp(-(t-1.05)*5)*sin((t-1.05)*22):0;
 // a camiseta voa por trás da turma, sem cobrir rostos
 if(t>=.25&&!ok)plana(A,tp,A.lerp(VX[tp],PX[quem],q),A.lerp(VY+12,CH+FIT[quem+tp].ny*s,q)-sin(q*PI)*90,q*2*PI);
 if(ok)A.confete(t,24);turma(A,t,e,quem,v,{[quem]:{emocao:ok&&!e.falando?'rindo':'feliz',braco:ok?[-.7+sin(t*7)*.2,-.7-sin(t*7)*.2]:-.2,pulo:ok?abs(sin((t-1.05)*6))*45:0,giro:am*.05,olharY:ok?0:-.7}});
 if(ok)A.texto(tx,540,390,190*A.quica((t-1.05)/.5),cor,860)}});
const cenas=[
// 1. a camiseta anda sozinha (só as peninhas aparecem na gola)
{quem:'narrador',fala:'Essa camiseta está andando sozinha!',pausa:.3,min:3.2,sons:[['boing',.25],['boing',.9],['boing',1.55],['boing',2.2]],desenha(A,t,e){sala(A,t);const u=Math.min(t,2.85),k=u/.65,h=abs(sin(k*PI)),x=A.lerp(300,560,A.suave(t/2.85)),g=sin(k*PI*2)*.03;
 veste(A,'pipa',x,CH+20,1.12,{t,pulo:h*110,giro:g,pisca:false},'G',{f:{...FIT.pipaG,om:[150,150]},ny:-582,h:548-h*25,br:[.2+h*.5,.2+h*.5],cai:[120-h*190,120-h*190]})}},
{quem:'pipa',fala:'Sou eu que estou aqui dentro!',pausa:.4,min:2.7,sons:[['pop',.3]],desenha(A,t,e){sala(A,t);const q=A.quica((t-.25)/.6),ny=A.lerp(-582,-322,q),h=A.lerp(548,316,q);
 veste(A,'pipa',560,CH+20,1.12,{t,boca:e.boca,emocao:'feliz'},'G',{f:{...FIT.pipaG,om:[158,A.lerp(150,85,q)]},ny:q>.98&&t>.9?undefined:ny,h,br:[.25,.25+(t>.9?-abs(sin(t*4))*.5:0)],cai:[95,95]})}},
{quem:'narrador',fala:'A camiseta é grande ou pequena?',pausa:2.6,sons:[['plim',.05]],desenha(A,t,e){sala(A,t);const w=sin(t*3);veste(A,'pipa',540,CH+20,1.12,{t,emocao:'feliz',olharX:sin(t*1.6),giro:w*.02},'G',{br:[.1+w*.35,.1-w*.35],cai:[110,110]});opcoes(A,t)}},
// 4. as mangas viram hélice
{quem:'pipa',fala:'Ela é grande e virou hélice!',pausa:.7,min:3.6,sons:[['plim',0],['vup',1],['vup',1.6],['vup',2.2],['vup',2.8]],desenha(A,t,e){sala(A,t);const r=A.suave((t-.6)/.9),f=Math.max(0,t-.6)*13,k=r>0?A.lerp(1,cos(f),r):1,sobe=A.suave((t-1.1)/1.2)*210+(t>1.6?sin(t*4)*14:0);
 if(r>.5)for(const[a,b]of[[-430,-250],[250,430]])for(const d of[0,34])A.linha([[540+a,CH-430-sobe+d],[540+b,CH-430-sobe+d-8]],'rgba(255,255,255,.75)',11);
 veste(A,'pipa',540,CH+20,1.12,{t,boca:e.boca,emocao:e.falando?'feliz':'rindo',pulo:sobe},'G',{br:[A.lerp(.1,0,r)+sin(f)*.12*r,A.lerp(.1,0,r)-sin(f)*.12*r],cai:[110*(1-r),110*(1-r)],kk:[abs(k)<.18?.18:abs(k),abs(k)<.18?.18:abs(k)]});
 A.texto('GRANDE!',540,390,230*A.quica(t/.5),'#ffd23f',860)}},
// 5. Fubá puxa a camiseta e ela volta
{quem:'fuba',fala:'Eu puxo e a minha não desce!',pausa:1,min:3.9,sons:[['boing',1.25],['boing',2.65]],desenha(A,t,e){sala(A,t);const px=a=>A.suave((t-a)/.75)*(t<a+.8?1:0),el=a=>t>a+.8?Math.exp(-(t-a-.8)*5)*cos((t-a-.8)*26)*-28:0,d=px(.45)+px(1.85),h=128+d*78+el(.45)+el(1.85);
 veste(A,'fuba',540,CH+10,1.25,{t,boca:e.boca,emocao:(t>1.25&&t<1.6)||t>2.65&&!e.falando?'surpreso':'feliz',olharY:d>.1?.8:.3,braco:d>.02?.5+d*.45:t>1.25?-.1:.5,pulo:0,giro:d*sin(t*30)*.008},'P',{h})}},
{quem:'narrador',fala:'Essa é grande ou pequena?',pausa:2.6,sons:[['plim',.05]],desenha(A,t,e){sala(A,t);veste(A,'fuba',540,CH+10,1.2,{t,emocao:'feliz',olharX:sin(t*1.6),braco:[.3+sin(t*3)*.25,.3-sin(t*3)*.25],giro:sin(t*3)*.02},'P');opcoes(A,t)}},
{quem:'fuba',fala:'É pequena como um babador!',pausa:.5,min:2.8,sons:[['plim',0],['boing',1.5]],desenha(A,t,e){sala(A,t);veste(A,'fuba',540,CH+10,1.2,{t,boca:e.boca,emocao:e.falando?'feliz':'rindo',braco:[-.5+sin(t*7)*.25,-.5-sin(t*7)*.25],pulo:abs(sin(t*6))*40},'P');A.texto('PEQUENA!',540,400,130*A.quica(t/.5),'#a8f07a',860)}},
// 8. a camiseta do Fubá virou chapéu de coelho
{quem:'jaja',fala:'Vejam o meu chapéu de coelho!',pausa:.6,min:3.4,sons:[['boing',.35],['boing',.85],['plim',1.3]],desenha(A,t,e){sala(A,t);const u=Math.min(t,1.3),x=A.lerp(330,520,A.suave(t/1.3)),pu=t<1.3?abs(sin(u/1.3*2*PI))*110:abs(sin((t-1.3)*5))*22,g=sin(t*5)*.03,o={t,boca:e.boca,emocao:e.falando?'feliz':'rindo',braco:[-.3,-.3+sin(t*6)*.2],pulo:pu,giro:g};A.personagem('jaja',x,CH+20,1.12,o);chapeu(A,x,CH+20,1.12,o)}},
{quem:'pipa',fala:'Jajá, isso é uma camiseta!',pausa:.4,min:3,sons:[['pop',1.9]],desenha(A,t,e){sala(A,t);const ri=t>1.9,b=n=>ri?abs(sin(t*7+n))*30:0;
 const o={t,emocao:ri?'rindo':'surpreso',olharY:-.9,braco:ri?-.5:.3,pulo:b(1)};A.personagem('jaja',790,CH-10,.98,o);chapeu(A,790,CH-10,.98,o);
 veste(A,'fuba',490,CH+20,.8,{t:t+1,emocao:ri?'rindo':'feliz',olharX:1,olharY:-.5,braco:.3,pulo:b(2)},'P');veste(A,'pipa',205,CH+40,.62,{t,boca:e.boca,emocao:ri&&!e.falando?'rindo':'feliz',olharX:1,olharY:-.6,pulo:b(0)},'G',{br:[.9,-.35+sin(t*8)*.12],cai:[60,70],f:{...FIT.pipaG,ml:200}})}},
// 10. destroca com a ajuda da criança
{quem:'narrador',fala:'De quem é a camiseta grande?',pausa:2.7,sons:[['plim',.05]],desenha(A,t,e){sala(A,t);varal(A,t,['G','M','P'],'G');turma(A,t,e,'',{}, {jaja:{olharY:-.8,olharX:-.5},fuba:{olharY:-.8},pipa:{olharY:-.8,olharX:.4}});A.texto('DE QUEM É?',540,390,150*A.quica(t/.5),'#ffd23f',860)}},
voa('jaja','G','A camiseta grande é minha!',{},['M','P'],'GRANDE!','#ffd23f'),
{quem:'narrador',fala:'E a pequena, de quem é?',pausa:2.5,sons:[['plim',.05]],desenha(A,t,e){sala(A,t);varal(A,t,['M','P'],'P');turma(A,t,e,'',{jaja:'G'},{jaja:{olharY:-.8,braco:.5},fuba:{olharY:-.8,olharX:.6},pipa:{olharY:-.8,olharX:.8}});A.texto('DE QUEM É?',540,390,150*A.quica(t/.5),'#a8f07a',860)}},
// 13. a pequena volta para a Pipa e, em seguida, a do meio volta para o Fubá
{quem:'pipa',fala:'A camiseta pequena é minha!',min:3.9,pausa:.6,sons:[['vup',.25],['boing',1.05],['plim',1.2],['vup',1.8],['boing',2.6]],desenha(A,t,e){sala(A,t);const v={jaja:'G'},o={},no=[];if(t>1.05)A.confete(t,24);
 for(const[n,tp,a]of[['pipa','P',.25],['fuba','M',1.8]]){const ok=t>a+.8,u=t-a-.8,am=ok?Math.exp(-u*5)*sin(u*22):0;if(ok)v[n]=tp;if(t<a)no.push(tp);o[n]={emocao:ok&&!(n==='pipa'&&e.falando)?'rindo':'feliz',braco:ok?[-.6+sin(t*7)*.2,-.6-sin(t*7)*.2]:.2,pulo:ok?abs(sin(u*6))*40:0,giro:am*.05,olharY:ok?0:-.7}}
 o.jaja={emocao:t>2.6?'rindo':'feliz',olharX:-.8};varal(A,t,no);
 for(const[n,tp,a]of[['pipa','P',.25],['fuba','M',1.8]])if(t>=a&&t<=a+.8){const q=A.suave((t-a)/.8);plana(A,tp,A.lerp(VX[tp],PX[n],q),A.lerp(VY+12,CH+FIT[n+tp].ny*ESC[n],q)-sin(q*PI)*(n==='fuba'?330:230),q*2*PI)}
 turma(A,t,e,'pipa',v,o);
 if(t>2.6)A.texto('TUDO CERTO!',540,400,150*A.quica((t-2.6)/.4),'#ffd23f',860);else if(t>1.05&&t<1.8)A.texto('PEQUENA!',540,400,130*A.quica((t-1.05)/.4),'#a8f07a',860)}},
// 15. tampa enorme, bolinho minúsculo
{quem:'jaja',fala:'O bolo é bem pequenininho!',pausa:.7,min:3.4,sons:[['vup',1.1],['pop',1.75]],desenha(A,t,e){festa(A,t);const q=A.suave((t-1.05)/.7),ab=t>1.75;
 [['pipa','P',170,.74],['jaja','G',830,.9],['fuba','M',500,.84]].forEach(([n,tp,x,s],i)=>veste(A,n,x,1400,s,{t:t+i,boca:n==='jaja'?e.boca:0,emocao:ab&&n!=='jaja'?'surpreso':'feliz',olharY:.9,olharX:n==='pipa'?.7:n==='jaja'?-.7:0,braco:ab?.1:-.3},tp));
 mesa(A);A.elipse(500,1492,235,38,'#fff',9);if(t>1.05)bolinho(A,500,1492,.72*(ab?1+.12*Math.exp(-(t-1.75)*4)*sin(t*20):1),t);
 A.grupo(A.lerp(500,860,q),1490-sin(q*PI)*110,1,sin(q*PI)*.35,()=>{const c=A.c;c.beginPath();c.moveTo(-200,0);c.bezierCurveTo(-200,-265,200,-265,200,0);c.closePath();c.fillStyle='#cfd9e8';c.fill();c.strokeStyle=L;c.lineWidth=10;c.lineJoin='round';c.stroke();A.elipse(-105,-105,20,58,'rgba(255,255,255,.8)',0,.5);A.caixa(-218,-14,436,30,14,'#aebbd0',9);A.circulo(0,-222,24,'#ffd23f',9)})}},
// 16. para a formiguinha o bolinho é gigante
{quem:'pipa',fala:'Para mim, esse bolo é gigante!',pausa:.9,min:4.3,sons:[['pop',.1],['boing',1.2],['plim',2.6]],desenha(A,t,e){const c=A.c;A.fundo('liso',t,'#ffc9d6');A.confete(t,26);bandeiras(A,t);c.fillStyle='#fff';c.fillRect(0,1400,1080,520);A.linha([[-20,1400],[1100,1400]],L,10);for(let i=0;i<5;i++)for(let j=0;j<3;j++)A.circulo(100+i*220+(j%2)*110,1520+j*140,26,['#8fd8ff','#ffd23f','#a8f07a'][(i+j)%3],0);
 c.save();c.globalAlpha=.15;A.elipse(400,1500,280,34,'#000',0);A.elipse(840,1600,130,20,'#000',0);c.restore();bolinho(A,400,1500,3.6,t);formiga(A,840,1600,1.15,{t,boca:e.boca,pulo:abs(sin(t*6))*55,emocao:e.falando?'feliz':'rindo'});if(t>2.6)A.texto('FIM!',540,400,210*A.quica((t-2.6)/.5),'#ffd23f')}}];
function festa(A,t){A.fundo('liso',t,'#ffd9a0');bandeiras(A,t);balao(A,150,480,'#ff5d73',t,0);balao(A,320,360,'#6bd66b',t,2);balao(A,760,370,'#3ec1f3',t,1);balao(A,930,490,'#b07cf7',t,3)}
function mesa(A){const c=A.c;A.caixa(-30,1430,1140,520,0,'#fff6e6',10);c.beginPath();c.moveTo(-20,1560);for(let i=0;i<9;i++)c.quadraticCurveTo(-20+i*125+62,1650,-20+(i+1)*125,1560);c.lineTo(1110,1436);c.lineTo(-20,1436);c.closePath();c.fillStyle='#ff8fa3';c.fill();c.strokeStyle=L;c.lineWidth=9;c.stroke();for(let i=0;i<8;i++)A.circulo(43+i*125,1720+(i%2)*70,22,['#ffd23f','#8fd8ff'][i%2],0)}
// bolinho de festa com cobertura e cereja (altura ~140 na escala 1)
function bolinho(A,x,y,s){A.grupo(x,y,s,0,()=>{const c=A.c,k=Math.max(3.2,9/Math.max(1,s)*1);A.poli([[-46,-62],[46,-62],[34,0],[-34,0]],'#3ec1f3',k);for(const q of[-20,0,20])A.linha([[q*1.15,-56],[q*.85,-6]],'#1f97cb',3);
 c.beginPath();c.moveTo(-54,-60);c.bezierCurveTo(-72,-92,-40,-100,-38,-98);c.bezierCurveTo(-34,-128,34,-128,38,-98);c.bezierCurveTo(40,-100,72,-92,54,-60);c.bezierCurveTo(40,-46,28,-62,18,-56);c.bezierCurveTo(6,-46,-6,-46,-18,-56);c.bezierCurveTo(-28,-62,-40,-46,-54,-60);c.closePath();c.fillStyle='#fff1c9';c.fill();c.strokeStyle=L;c.lineWidth=k;c.lineJoin='round';c.stroke();
 [[-34,-78,'#ff5d73',.4],[-12,-98,'#6bd66b',1.2],[14,-76,'#b07cf7',-.5],[34,-86,'#ff9f2e',.9],[-8,-70,'#3ec1f3',0]].forEach(([a,b,cor,r])=>A.grupo(a,b,1,r,()=>A.caixa(-6,-2.5,12,5,2.5,cor,0)));A.circulo(0,-126,14,'#ff3f58',k);A.circulo(-4,-131,3.5,'#fff',0)})}
function formiga(A,x,y,s,o){const c=A.c,t=o.t;A.grupo(x,y-o.pulo,s,sin(t*6)*.04,()=>{const K='#b5493a';for(const l of[-1,1]){A.linha([[l*18,-70],[l*50,-40],[l*46,0]],L,13);A.linha([[l*20,-95],[l*72,-72],[l*84,-10]],L,13);A.linha([[l*22,-120],[l*78,-150],[l*98,-205-sin(t*8)*14]],L,13)}
 A.elipse(0,-60,52,50,K,9);A.elipse(0,-118,36,32,K,9);for(const l of[-1,1]){c.beginPath();c.moveTo(l*42,-262);c.quadraticCurveTo(l*62,-320,l*(98+sin(t*7)*6),-318);c.strokeStyle=L;c.lineWidth=10;c.lineCap='round';c.stroke();A.circulo(l*(100+sin(t*7)*6),-318,11,K,7)}
 A.elipse(0,-205,92,76,K,9);A.poli([[-38,-268],[38,-268],[0,-362]],'#ffd23f',9);A.circulo(0,-364,15,'#ff5d73',7);
 for(const l of[-1,1]){if(o.emocao==='rindo'){c.beginPath();c.arc(l*36,-212,20,PI,2*PI);c.strokeStyle=L;c.lineWidth=9;c.stroke()}else{A.circulo(l*36,-220,27,'#fff',6);A.circulo(l*36-6,-222,15,L,0);A.circulo(l*36-11,-228,5,'#fff',0)}A.elipse(l*66,-184,14,9,'#ff9d9d',0)}
 const b=o.boca;b>.08?A.elipse(0,-172+b*8,22,6+b*20,'#5e1a26',6):(c.beginPath(),c.arc(0,-190,24,PI*.18,PI*.82),c.strokeStyle=L,c.lineWidth=8,c.stroke())})}
module.exports={titulo:'Grande ou pequeno? 👕 A roupa trocada',
descricao:'As camisetas da festa foram trocadas: a do Jajá ficou enorme na Pipa e a da Pipa ficou pequenina no Fubá! Responda "grande ou pequena?" e ajude a turma a destrocar. No fim, até o bolo faz surpresa.\n#TurmaDoFubá #GrandeEPequeno #DesenhoInfantil',
capa:{texto:'',t:13.5},musica:{bpm:112,tom:60,melodia:[0,null,4,2,7,null,5,null,4,5,null,2,4,null,null,null,9,null,7,9,5,null,4,null,2,null,7,2,0,null,null,null],baixo:[0,5,0,7,5,0,7,0]},cenas};
