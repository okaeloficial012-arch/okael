// Arco-íris de giz: sete cores na ordem certa, de fora para dentro. Depois o de verdade aparece no céu, do lado oposto ao sol.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mod=(v,n)=>((v%n)+n)%n,lp=(a,b,p)=>a+(b-a)*p,su=p=>{p=cl(p);return p*p*(3-2*p)};
const COR=['#f23d3d','#ff9226','#ffe135','#45c25a','#42b4f7','#3440ad','#a550dc'],NOME=['VERMELHO','LARANJA','AMARELO','VERDE','AZUL','ANIL','VIOLETA'];
const risca=(c,q,w)=>{c.strokeStyle=q;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke()};
const nuvem=(A,x,y,s,q)=>A.grupo(x,y,s,0,()=>{const c=A.c;c.fillStyle=q;c.beginPath();c.arc(-70,10,50,0,7);c.arc(0,-20,70,0,7);c.arc(75,10,52,0,7);c.fill();c.fillRect(-75,5,150,57)});
// ---- pátio. cx = para onde a câmera olha: 0 lado do arco-íris, -1 lado do sol. claro: 0 nublado .. 1 céu aberto; arco: 0..1
const HZ=905;
function sol(A,x,y,t){A.grupo(x,y,1,t*.15,()=>{for(let i=0;i<12;i++){A.c.rotate(PI/6);A.caixa(-12,140,24,56,12,'#ffc93c',0)}});A.circulo(x,y,120,'#ffd95a',0)}
function arcoCeu(A,x,k,t){if(k<=0)return;const c=A.c;c.save();c.globalAlpha=.88*k;for(let i=0;i<7;i++){c.beginPath();c.arc(x,HZ+20,505-i*31,PI,2*PI);c.strokeStyle=COR[i];c.lineWidth=32;c.lineCap='butt';c.stroke()}c.restore()}
function patio(A,t,o={}){const c=A.c,q=o.claro||0,cx=(o.cam||0)*1500,g=c.createLinearGradient(0,0,0,HZ);const m=(a,b)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),x=h(a),y=h(b);return'rgb('+x.map((v,i)=>Math.round(lp(v,y[i],q)))+')'};
 g.addColorStop(0,m('#8fb3cf','#6fc7f5'));g.addColorStop(1,m('#dbe8ee','#e2f7ff'));c.fillStyle=g;c.fillRect(0,0,1080,1920);
 for(const[x,y,s,v]of[[180,300,1.15,12],[760,250,.95,9],[1250,560,.8,10],[480,600,.7,8]])nuvem(A,mod(t*v+x-cx*.9,1500)-200,y-(q*60),s,m('#f3f7fa','#ffffff'));
 if(cx<-300)sol(A,540-1500-cx,520,t);arcoCeu(A,540-cx,o.arco||0,t);
 c.beginPath();c.moveTo(0,1000);for(let x=0;x<=1080;x+=30)c.lineTo(x,HZ-20+S((x+cx)/190+1)*38);c.lineTo(1080,1000);c.fillStyle=m('#93cf8c','#a0e08c');c.fill();
 for(let i=0;i<9;i++){const x=mod(i*170-cx,1530)-170;for(const[a,b,k]of[[-55,0,58],[0,-26,72],[55,0,58]])A.circulo(x+a,HZ+8+b,k,m('#58ab66','#5dbf69'),0);for(let j=0;j<4;j++)A.circulo(x-54+j*36,HZ-32+(j%2)*26,7,'#d9f6ff',0)}
 c.fillStyle='#b9b3cb';c.fillRect(0,HZ+35,1080,1100);A.caixa(-20,HZ+22,1120,34,6,'#d9d4e4',8);
 for(let i=0;i<34;i++){const x=(i*317)%1080,y=HZ+80+(i*173)%900;A.elipse(x,y,7+i%4*2,4,i%2?'#a9a2bd':'#c9c4d8',0)}
 for(const[x,y,r]of o.semPoca?[]:[[70,1690,120],[930,1740,140]]){A.elipse(x,y,r,r*.26,'#a49dba',0);A.elipse(x,y+3,r*.93,r*.22,'#8fd3f2',0);A.elipse(x-r*.3,y-r*.03,r*.3,r*.05,'#dff7ff',0)}}
// ---- arco de giz no chão
const CX=540,CY=1510,Q=.82,raio=i=>412-i*44;
function traco(A,i,k){if(k<=0)return;const c=A.c,r=raio(i);c.save();c.translate(CX,CY);c.scale(1,Q);c.lineCap='butt';const a=(d,w,q,al,ds,of)=>{c.beginPath();c.arc(0,0,r+d,PI,PI+PI*cl(k));c.globalAlpha=al;c.strokeStyle=q;c.lineWidth=w;c.setLineDash(ds||[]);c.lineDashOffset=of||0;c.stroke()};
 a(0,40,COR[i],.93);for(let j=0;j<4;j++)a(-15+j*10,3,'#fff',.42,[14+j*5,23+j*9,6,31],i*37+j*53);a(19,3,'#b9b3cb',.8,[9,17,20,12],i*29);a(-19,3,'#b9b3cb',.8,[13,22,7,15],i*41);c.setLineDash([]);c.restore()}
function guias(A,k){if(k<=0)return;const c=A.c;c.save();c.translate(CX,CY);c.scale(1,Q);for(let i=0;i<8;i++){c.beginPath();c.arc(0,0,434-i*44,PI,PI+PI*cl(k));c.globalAlpha=.9;c.strokeStyle='#fff';c.lineWidth=5;c.setLineDash([26,5,40,7]);c.stroke()}c.setLineDash([]);c.globalAlpha=.9;for(const d of[-1,1])if(d<0||k>=1){c.beginPath();c.moveTo(d*434,0);c.lineTo(d*126,0);c.stroke()}c.restore()}
const chao=(A,n)=>{guias(A,1);for(let i=0;i<n;i++)traco(A,i,1)};
const giz=(A,x0,y0,x1,y1,q,w=44)=>{A.linha([[x0,y0],[x1,y1]],L,w+16);A.linha([[x0,y0],[x1,y1]],q,w);const dx=x1-x0,dy=y1-y0,d=Math.hypot(dx,dy),nx=-dy/d*w*.22,ny=dx/d*w*.22;A.linha([[x0+dx*.15+nx,y0+dy*.15+ny],[x0+dx*.8+nx,y0+dy*.8+ny]],'rgba(255,255,255,.6)',w*.16)};
const po=(A,x,y,q,t,n=6)=>{for(let i=0;i<n;i++){const p=mod(t*1.8+i/n,1),a=i*2.4;A.c.save();A.c.globalAlpha=.75*(1-p);A.circulo(x+C(a)*p*75,y-abs(S(a))*p*55,9+p*20,i%2?q:'#fff',0);A.c.restore()}};
// ---- personagem sujo de giz: n = quantas cores já pegou; tudo = pintado de verdade (0..1)
const BA={fuba:[-248,25,88],jaja:[-240,25,76],pipa:[-290,22,78]},OM={fuba:[130,235],jaja:[112,240],pipa:[120,250]},BO={fuba:[132,-400],jaja:[138,-405],pipa:[-92,-398]};
function P(A,nome,x,y,s,o){const c=A.c,t=o.t||0,n=o.n||0,T=o.tudo||0,resp=1+S(t*3)*.012;A.personagem(nome,x,y,s,o);if(!n)return;const b=Array.isArray(o.braco)?o.braco:[o.braco??.7,o.braco??.7],pe=o.andar?S(t*9)*24:0;
 A.grupo(x,y-(o.pulo||0),[s*(o.vira?-1:1)/resp,s*resp],(o.giro||0)+(o.andar?S(t*9)*.03:0),()=>{const[y0,py,w]=BA[nome];
  for(let i=0;i<n;i++){const Y=y0+i*py,W=w*Math.sqrt(1-((i-3)/4.6)**2),l=lp(.34,1,T),X=(1-T)*(i%2?1:-1)*W*.45,m=T?7:4;c.beginPath();for(let j=0;j<=m;j++)c.lineTo(X+lp(-W,W,j/m)*l,Y+(j%2?6:-6));risca(c,COR[i],T?17:13)}
  if(T>0){c.save();c.globalAlpha*=T;for(const d of[-1,1])A.grupo(d*OM[nome][0],-OM[nome][1],1,d*b[d<0?0:1],()=>{for(let j=0;j<3;j++){const i=(j*2+(d<0?1:0))%7;c.beginPath();const X=d*(38+j*28);c.moveTo(X-8,-15);c.lineTo(X+7,-4);c.lineTo(X-7,5);c.lineTo(X+8,15);risca(c,COR[i],12)}});
   const[bx,by]=BO[nome],z=(X,Y,i,r=0)=>A.grupo(X,Y,1,r,()=>{c.beginPath();c.moveTo(-20,-10);c.lineTo(14,-8);c.lineTo(-14,4);c.lineTo(20,8);risca(c,COR[i],11)});
   if(nome==='pipa'){z(-92,-398,3);z(92,-512,1,.6);z(-70,-535,4,-.5)}else{z(-bx,by,nome==='fuba'?4:6);z(bx,by,nome==='fuba'?3:0);z(-40,nome==='fuba'?-545:-508,nome==='fuba'?6:4,-.1);z(45,nome==='fuba'?-545:-508,nome==='fuba'?0:1,.2)}
   for(const d of[-1,1])z(d*(nome==='pipa'?55:74),(nome==='pipa'?-11:-24)-Math.max(0,d<0?pe:-pe),d<0?2:5);c.restore()}})}
// quem pinta vai na frente e arrasta um giz gigante; a ponta fica no fim do traço
function pinta(A,t,nome,i,k,o={}){const a=PI+PI*cl(k),r=i<0?412:raio(i),q=i<0?'#ffffff':COR[i],px=CX+C(a)*r,py=CY+S(a)*r*Q,tx=-S(a),ty=C(a)*Q,s=.56,an=k<1,x=cl(px+tx*150,150,935),y=py+ty*70+6-(tx<.2&&k<.5?20:0);
 if(an)po(A,px,py,q,t);const d=x>px+4||k<.5?-1:(k>.85?-1:-1),h=[x+d*112*s,y-175*s];P(A,nome,x,y,s,{t,andar:an,olharX:C(a)<0?.5:.6,olharY:lp(-.6,.8,k),n:o.n||0,boca:o.boca,emocao:o.emocao||'feliz',braco:[.9,-.5]});giz(A,px,py-8,h[0]+(h[0]-px)*.35,h[1]+(h[1]-py)*.35,q);A.circulo(h[0],h[1],21*s+6,{fuba:'#c98a55',jaja:'#5fcb62',pipa:'#4d568c'}[nome],7)}
// selo com número e nome da cor
function selo(A,i,t,t0){if(t<t0)return;const k=A.quica((t-t0)/.5);A.grupo(540,390,k,0,()=>{A.circulo(0,0,100,COR[i],11);A.elipse(-38,-46,20,11,'rgba(255,255,255,.7)',0,-.6)});A.texto(i+1+'',540,398,140*k,'#fff');A.texto(NOME[i],540,560,118*k,'#fff')}
const estrelas=(A,x,y,r,t,n=6,o=0)=>{for(let i=0;i<n;i++){const a=o?-PI+(i+.5)*PI/n:i*2*PI/n+t*.6;A.estrela(x+C(a)*r,y+S(a)*r,20+9*S(t*6+i*2),i%2?'#fff':'#ffe45e',t)}};
const quecor=(A,t,e)=>{if(!e.falando&&t>1)A.texto('QUE COR?',540,440,185*(1+S(t*5)*.03),'#ffd23f')};
const olha=(A,t,l,n)=>l.forEach(([nome,x,v],j)=>P(A,nome,x,1035,.45,{t:t+j,vira:v,olharX:.3,olharY:.6,n,pulo:abs(S(t*4+j))*14,braco:.4}));
function uva(A,x,y,s,t){A.grupo(x,y,s,S(t*2)*.06,()=>{A.linha([[0,-120],[6,-175]],'#8a5a3a',18);A.elipse(48,-140,58,32,'#57b65c',8,-.35);[[-66,-85],[0,-95],[66,-85],[-36,-32],[36,-32],[-68,-22],[68,-22],[0,18],[-38,48],[38,48],[0,92]].forEach(([a,b])=>{A.circulo(a,b,40,COR[6],8);A.circulo(a-12,b-13,9,'#e3c2f7',0)})})}
const cenas=[
// 1. gancho: o risco das sete faixas
{quem:'jaja',fala:'Vamos pintar um arco-íris no chão!',min:3.4,sons:[['vup',0],['vup',.9],['vup',1.8],['plim',2.9]],desenha(A,t,e){patio(A,t);const k=.12+cl(t/2.5)*.88;guias(A,k);olha(A,t,[['fuba',128,false],['pipa',952,true]],0);pinta(A,t,'jaja',-1,k,{boca:e.boca,emocao:k>=1?'rindo':'feliz'})}},
// 2. vermelho
{quem:'fuba',fala:'Um, vermelho, bem por fora!',min:3.5,sons:[['pop',.2],['vup',.5],['vup',1.6],['plim',2.9]],desenha(A,t,e){patio(A,t+3);chao(A,0);const k=su((t-.2)/2.7);traco(A,0,k);olha(A,t,[['jaja',128,false],['pipa',952,true]],0);pinta(A,t,'fuba',0,k,{boca:e.boca});selo(A,0,t,.15)}},
// 3. pergunta laranja
{quem:'fuba',fala:'Agora é a cor da minha fruta!',pausa:2.6,sons:[['pop',.3],['boing',1.4]],desenha(A,t,e){patio(A,t+7);chao(A,1);const s=1.12,x=540,y=1560,bx=x+S(t*2.4)*6;P(A,'fuba',x,y,s,{t,boca:e.boca,olharY:-1,olharX:0,n:1,braco:[-1.15,-1.15],giro:S(t*2.4)*.02});estrelas(A,bx,y-612*s,115,t,5,1);quecor(A,t,e)}},
// 4. laranja e amarelo
{quem:'narrador',fala:'Dois, laranja! Três, amarelo!',min:4,sons:[['plim',.15],['vup',.3],['pop',2.3],['vup',2.45],['plim',4]],desenha(A,t,e){patio(A,t+12);chao(A,1);const m=e.dur*.51,f=t<m,k=f?su(t/(m-.1)):su((t-m)/(e.dur*.42));traco(A,1,f?k:1);if(!f)traco(A,2,k);olha(A,t,[['jaja',128,false],[f?'pipa':'fuba',952,true]],f?1:2);pinta(A,t,f?'fuba':'pipa',f?1:2,k,{n:f?1:2});f?selo(A,1,t,.1):selo(A,2,t,m+.02)}},
// 5. pergunta verde
{quem:'jaja',fala:'Agora vem a cor do meu corpo!',pausa:2.6,sons:[['pop',.3],['boing',1.4]],desenha(A,t,e){patio(A,t+16);chao(A,3);const s=1.12,p=S(cl((t-1.4)/.5)*PI)*70;P(A,'jaja',500,1560,s,{t,boca:e.boca,n:3,olharY:t<1.6?.8:0,olharX:S(t*2)*.4,braco:[.75+S(t*7)*.25,.75-S(t*7)*.25],pulo:p,giro:S(t*3)*.05});estrelas(A,500,1200,390,t,8);quecor(A,t,e)}},
// 6. verde e azul
{quem:'narrador',fala:'Quatro, verde! Cinco, azul!',min:4,sons:[['plim',.15],['vup',.3],['pop',2.3],['vup',2.45],['plim',4]],desenha(A,t,e){patio(A,t+21);chao(A,3);const m=e.dur*.51,f=t<m,k=f?su(t/(m-.1)):su((t-m)/(e.dur*.42));traco(A,3,f?k:1);if(!f)traco(A,4,k);olha(A,t,[[f?'fuba':'jaja',128,false],['pipa',952,true]],f?3:4);pinta(A,t,f?'jaja':'fuba',f?3:4,k,{n:f?3:4});f?selo(A,3,t,.1):selo(A,4,t,m+.02)}},
// 7. anil
{quem:'pipa',fala:'Seis, anil, um azul escuro!',min:3.4,sons:[['plim',.15],['vup',.4],['plim',2.9]],desenha(A,t,e){patio(A,t+25);chao(A,5);const k=su((t-.2)/2.5);traco(A,5,k);olha(A,t,[['jaja',128,false],['fuba',952,true]],5);pinta(A,t,'pipa',5,k,{n:5,boca:e.boca});selo(A,5,t,.15)}},
// 8. pergunta violeta
{quem:'pipa',fala:'A última cor é a cor da uva!',pausa:2.6,sons:[['pop',.3],['boing',1.2]],desenha(A,t,e){patio(A,t+29);chao(A,6);const h=[790,985+S(t*3)*8],k=A.quica(t/.5);P(A,'pipa',390,1560,1.08,{t,vira:true,boca:e.boca,n:6,olharX:-.8,olharY:0,braco:[-.8,.6]});const z=[390+120*1.08,1560-250*1.08];A.linha([z,h],L,71);A.linha([z,h],'#4d568c',54);uva(A,h[0],h[1]+165,Math.max(.05,k),t);A.circulo(h[0],h[1],33,'#4d568c',8);estrelas(A,h[0],h[1]+165,190,t);quecor(A,t,e)}},
// 9. violeta e pronto
{quem:'jaja',fala:'Sete, violeta! Acabou!',min:3.3,sons:[['plim',.15],['vup',.3],['plim',2.5]],desenha(A,t,e){patio(A,t+34);chao(A,6);const k=su((t-.1)/2.2);traco(A,6,k);olha(A,t,[['fuba',128,false],['pipa',952,true]],6);pinta(A,t,'jaja',6,k,{n:6,boca:e.boca,emocao:k>=1&&!e.falando?'rindo':'feliz'});selo(A,6,t,.15)}},
// 10. contar tudo com a criança
{quem:'narrador',fala:'Conte as sete cores com a turma!',pausa:3.5,sons:[0,1,2,3,4,5,6].map(i=>['pop',2.45+i*.44]).concat([['plim',5.6]]),desenha(A,t,e){patio(A,t+38);chao(A,7);const n=Math.floor((t-2.45)/.44);[['fuba',215,false],['jaja',540,false],['pipa',865,true]].forEach(([q,x,v],j)=>P(A,q,x,1085,.62,{t:t+j,vira:v,n:7,olharY:.7,emocao:n>6?'rindo':'feliz',braco:n>=0?-.4:.5,pulo:n>=0?abs(S((t-2.45)/.44*PI))*32:0}));
 for(let i=0;i<=Math.min(n,6);i++){const r=raio(i),X=-390+i*70,k=A.quica((t-2.45-i*.44)/.4);A.texto(i+1+'',CX+X,CY-Math.sqrt(r*r-X*X)*Q,96*k,'#fff')}if(n>=0)A.texto(Math.min(n,6)+1+'',540,400,230*(1+.12*(1-cl((t-2.45-Math.min(n,6)*.44)/.25))),'#ffd23f')}},
// 11. a câmera gira: sol de um lado, arco-íris do outro
{quem:'narrador',fala:'De um lado, o sol. Do outro, um arco-íris!',min:5,sons:[['plim',.2],['vup',2],['plim',3]],desenha(A,t,e){const k=su((t-2)/1.1);patio(A,t+45,{claro:1,cam:k-1,arco:su((t-2.3)/.9),semPoca:1});if(k>0){A.c.save();A.c.translate((1-k)*1500,0);chao(A,7);A.c.restore()}
 const an=lp(PI/2,-PI/2,k),c=A.c,tr=[['fuba',200,1270],['jaja',540,1330],['pipa',880,1270]];for(const[,x,y]of tr){c.save();c.globalAlpha=.22;c.translate(x,y-8);c.scale(1,.55);c.rotate(an);A.elipse(150,0,210,62,'#2b2050',0);c.restore()}
 tr.forEach(([n,x,y],j)=>P(A,n,x,y,.68,{t:t+j,n:7,vira:n==='pipa',olharX:(k<.5?-.1:0)*(1),olharY:-.9,emocao:t>2.9&&t<3.9?'surpreso':t>=3.9?'rindo':'feliz',braco:t>2.9?-.7:.5,pulo:t>3.1?abs(S(t*6+j))*28:0}))}},
// 12. mesma ordem
{quem:'pipa',fala:'As cores estão na mesma ordem!',min:3.8,sons:[['pop',.2],['plim',1.2]],desenha(A,t,e){patio(A,t+52,{claro:1,arco:1});chao(A,7);const s=1+.12*S(cl((t-.8)/2.4)*PI);[['fuba',215,false],['jaja',540,false],['pipa',865,true]].forEach(([q,x,v],j)=>P(A,q,x,1085,.56,{t:t+j,vira:v,n:7,boca:q==='pipa'?e.boca:0,olharY:S(t*2.6)>0?-.9:.9,braco:.3}));
 const i=Math.floor((t-.5)/.42);if(i>=0)for(let j=0;j<=Math.min(6,i);j++){const a=-PI*.76,r=505-j*31;A.circulo(540+C(a)*r,HZ+20+S(a)*r,13,'#fff',5);const b=PI*1.5,q=raio(j);A.circulo(CX+C(b)*q,CY+S(b)*q*Q,13,'#fff',5)}}},
// 13. piada: a turma toda colorida
{quem:'jaja',fala:'Nós também viramos arco-íris!',min:4.6,sons:[['boing',.3],['boing',.7],['boing',1.1],['plim',2.9]],desenha(A,t,e){patio(A,t+56,{claro:1,arco:1});const f=t>2.8;if(f)A.confete(t,34);[['fuba',190,1470,.76,false],['pipa',895,1470,.74,true],['jaja',540,1590,.92,false]].forEach(([q,x,y,s,v],j)=>{const t0=.3+[0,1,2][j]*.4;P(A,q,x,y,s,{t:t+j,vira:v,n:7,tudo:cl((t-t0)*4),boca:q==='jaja'?e.boca:0,olharX:t<1.8?(q==='jaja'?S(t*4)*.9:.8):0,olharY:t<1.8?.3:0,emocao:t<2&&t>t0&&q!=='jaja'?'surpreso':t>=2&&!(q==='jaja'&&e.falando)?'rindo':'feliz',braco:f?[-.7+S(t*8+j)*.2,-.7-S(t*8+j)*.2]:.35,pulo:f?abs(S(t*6+j))*34:S(cl((t-t0)/.35)*PI)*30})});if(f)A.texto('FIM!',540,300,200*A.quica((t-2.8)/.6),'#ffd23f')}}];
module.exports={titulo:'O arco-íris de giz da turma 🌈',
descricao:'Depois da chuva, a turma pinta um arco-íris de giz no chão, uma cor por vez, de 1 a 7. Ajude a dizer a próxima cor e descubra o que aparece no céu, do lado oposto ao sol! Para brincar de giz em casa, chame um adulto e escolha um lugar longe dos carros.\n#desenhoinfantil #cores #turmadofubá',
capa:{texto:'SETE CORES!',t:49.95},musica:{bpm:112,tom:62,melodia:[0,null,2,4,null,7,4,null,5,null,9,7,null,5,4,null,2,null,4,5,null,9,7,null,12,11,9,7,4,null,0,null],baixo:[0,7,5,0,2,5,7,0]},cenas};
