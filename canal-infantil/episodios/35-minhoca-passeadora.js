// A minhoca passeadora: a cabeça já chegou e o rabinho ainda vem vindo. A turma segue o corpo até a ponta; no fim, cabeça e ponta se apresentam como se fossem duas.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs,ROSA='#ff9db0',ANEL='#e8748f',LUZ='#ffc9d2';
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mod=(v,n)=>((v%n)+n)%n,lp=(a,b,p)=>a+(b-a)*p,su=p=>{p=cl(p);return p*p*(3-2*p)};
const tx=(A,s,x,y,tam,cor)=>A.texto(s,x,y,tam,cor,870);
const chuvinha=(A,x,y,t,i)=>{const q=mod(t*.9+i*.37,1.6);if(q<1)A.elipse(x,lp(y,y+150,q*q),5,9,'#7fd0f2',0)};
// quintal depois da chuva. rola>0: a câmera anda para a direita
function quintal(A,t,rola=0){const c=A.c,g=c.createLinearGradient(0,0,0,1100);g.addColorStop(0,'#8fd3f5');g.addColorStop(1,'#eefbf4');c.fillStyle=g;c.fillRect(0,0,1080,1920);
 A.grupo(890,250,1,t*.15,()=>{for(let i=0;i<12;i++){c.rotate(PI/6);A.caixa(-11,120,22,46,11,'#ffc93c',0)}});A.circulo(890,250,98,'#ffd95a',0);
 c.save();c.globalAlpha=.55;['#ff7d86','#ffb057','#ffe36b','#86d982','#6fc3f5','#b795f2'].forEach((k,i)=>{c.beginPath();c.arc(430,1120,640-i*30,PI,2*PI);c.strokeStyle=k;c.lineWidth=31;c.stroke()});c.restore();
 for(const[x,y,s,v]of[[180,300,.9,14],[700,560,.6,9]])A.grupo(mod(t*v+x-rola*.05,1400)-160,y,s,0,()=>{c.fillStyle='#fff';c.beginPath();c.arc(-70,10,50,0,7);c.arc(0,-20,70,0,7);c.arc(75,10,52,0,7);c.fill();c.fillRect(-75,5,150,57)});
 const faixa=(y,h,k,f,p,d)=>{c.beginPath();c.moveTo(0,1920);for(let x=0;x<=1080;x+=20)c.lineTo(x,y+S((x+rola*p)/d+f)*h);c.lineTo(1080,1920);c.fillStyle=k;c.fill()};
 faixa(930,45,'#b4e39a',1,.15,230);
 for(let i=0;i<5;i++){const x=mod(i*340+120-rola*.35,1700)-300,y=1030+(i%2)*20;A.caixa(x-13,y-90,26,120,8,'#a4714a',0);const k=['#5fb968','#74c56a'][i%2];for(const[a,b,r]of[[0,-160,68],[-50,-112,48],[50,-112,48]])A.circulo(x+a,y+b,r,k,0)}
 faixa(1060,18,'#8fd67a',2,.5,190);
 for(let i=0;i<22;i++){const x=mod(i*233-rola,1300)-110,y=1130+(i*157)%360;if(i%4==1){for(let k=0;k<5;k++)A.circulo(x+C(k*PI*.4)*13,y+S(k*PI*.4)*13,9,['#fff','#ffb3c7','#ffe27a'][i%3],0);A.circulo(x,y,8,'#ffb020',0)}else for(const q of[-1,0,1])A.linha([[x+q*8,y],[x+q*15,y-24+abs(q)*7]],'#69b85c',6)}
 // caminho de terra molhada
 faixa(1520,10,'#74bd62',.6,1,170);faixa(1534,10,'#c79a6c',.6,1,170);faixa(1810,10,'#74bd62',2,1,170);faixa(1822,10,'#8fd67a',2,1,170);
 for(let i=0;i<16;i++){const x=mod(i*271-rola,1300)-110,y=1570+(i*83)%215;A.elipse(x,y,12+i%3*5,6+i%3,i%2?'#ad8056':'#dab184',0)}
 for(let i=0;i<3;i++)poca(A,mod(i*520+230-rola,1560)-240,1755+(i%2)*22,95+i%2*30,t+i)}
function poca(A,x,y,r,t){A.elipse(x,y,r+9,r*.24+7,'#a5784f',0);A.elipse(x,y,r,r*.24,'#8fd6f0',0);A.elipse(x-r*.3,y-r*.07,r*.35,r*.05,'#dff7ff',0);const q=mod(t*.7,1);A.c.save();A.c.globalAlpha=1-q;A.c.beginPath();A.c.ellipse(x+r*.25,y+r*.04,r*.5*q+2,r*.12*q+1,0,0,7);A.c.strokeStyle='#fff';A.c.lineWidth=4;A.c.stroke();A.c.restore()}
// ---- minhoca. O corpo é uma curva fn(u), u=0 na cabeça e 1 na ponta
const curva=P=>u=>{const n=P.length-1,k=Math.min(n-1,Math.floor(u*n)),f=u*n-k,p=i=>P[cl(i,0,n)],a=p(k-1),b=p(k),d=p(k+1),e=p(k+2);return[0,1].map(i=>.5*(2*b[i]+(d[i]-a[i])*f+(2*a[i]-5*b[i]+4*d[i]-e[i])*f*f+(3*b[i]-a[i]-3*d[i]+e[i])*f*f*f))};
function pontos(fn){const P=[];let a=fn(0),s=0,alvo=0;for(let i=0;i<=1400;i++){const b=fn(i/1400),d=Math.hypot(b[0]-a[0],b[1]-a[1]);s+=d;a=b;if(s>=alvo){P.push([b[0],b[1],s,i/1400]);alvo+=6}}P.tam=s;return P}
// v = velocidade com que os anéis escorrem para a cabeça
function corpo(A,fn,o){const c=A.c,t=o.t||0,P=pontos(fn),T=P.tam,v=o.v||0;
 const R=p=>{let r=typeof o.r==='function'?o.r(p[3]):o.r;r*=1+.07*S(p[2]/48+t*(4+v/70));if(o.rabo){const d=T-p[2];r*=lp(.42,1,Math.pow(cl(d/190),.7))}return r};const rs=P.map(R),lw=o.lw||6;
 const passe=(k,q,dy=0)=>{c.fillStyle=k;for(let i=0;i<P.length;i++){c.beginPath();c.arc(P[i][0],P[i][1]+dy*rs[i],Math.max(1,q(rs[i])),0,7);c.fill()}};
 passe(L,r=>r+lw);passe(ROSA,r=>r);c.save();c.globalAlpha=.75;passe(LUZ,r=>r*.2,-.5);c.restore();
 const esp=o.esp||52;c.lineCap='round';c.strokeStyle=ANEL;let ult=null;for(let i=1;i<P.length-1;i++){const n=Math.floor((P[i][2]+t*v)/esp);if(ult!==null&&n!==ult&&!(o.rabo&&T-P[i][2]<26)&&P[i][2]>(o.livre||0)){const[x,y]=P[i],a=Math.atan2(P[i+1][1]-P[i-1][1],P[i+1][0]-P[i-1][0]),r=rs[i]*.86,nx=-S(a)*r,ny=C(a)*r,k=rs[i]*.5;c.lineWidth=Math.max(2,rs[i]*.13);c.beginPath();c.moveTo(x+nx,y+ny);c.quadraticCurveTo(x+C(a)*k,y+S(a)*k,x-nx,y-ny);c.stroke()}ult=n}
 if(o.rabo){const i=P.findIndex(p=>p[2]>T-(o.lacoEm||78)),p=P[i],q=P[i+1];laco(A,p[0],p[1],(o.lacoS||1),Math.atan2(q[1]-p[1],q[0]-p[0])+PI/2)}return P}
function laco(A,x,y,s,rot){A.grupo(x,y,s,rot,()=>{const c=A.c;for(const l of[-1,1]){c.beginPath();c.moveTo(0,0);c.bezierCurveTo(l*20,-38,l*66,-46,l*62,0);c.bezierCurveTo(l*66,46,l*20,38,0,0);c.fillStyle='#4a9cf0';c.fill();c.strokeStyle=L;c.lineWidth=7;c.lineJoin='round';c.stroke();A.circulo(l*42,0,7,'#d8ecff',0)}A.circulo(0,0,15,'#2f7fd6',7)})}
// cabeça com chapéu de chuva. o: boca, ol [x,y], emo feliz|rindo|surpresa
function cabeca(A,x,y,R,o={}){const c=A.c,t=o.t||0,ol=o.ol||[0,0],emo=o.emo||'feliz',b=o.boca||0;A.grupo(x,y,R/100,o.giro||0,()=>{A.circulo(0,0,100,ROSA,9);A.elipse(-58,34,21,14,'#ff7f97',0);A.elipse(58,34,21,14,'#ff7f97',0);
 for(const l of[-1,1]){if(emo==='rindo'||(t+.4)%3.1<.13){c.beginPath();c.arc(l*37,2,20,PI*1.05,PI*1.95);c.strokeStyle=L;c.lineWidth=10;c.lineCap='round';c.stroke()}else{const g=emo==='surpresa'?1.2:1;A.circulo(l*37,-8,28*g,'#fff',7);A.circulo(l*37+ol[0]*11,-8+ol[1]*11,16,L,0);A.circulo(l*37+ol[0]*11-5,-14+ol[1]*11,6,'#fff',0)}}
 if(b>.08||emo==='surpresa'){A.elipse(0,50,emo==='surpresa'&&b<.1?14:26,8+Math.max(b,.35)*26,'#a3324a',7)}else{c.beginPath();c.arc(0,34,26,.35,PI-.35);c.strokeStyle=L;c.lineWidth=9;c.stroke()}
 c.beginPath();c.moveTo(-84,-54);c.bezierCurveTo(-80,-165,80,-165,84,-54);c.closePath();c.fillStyle='#ffd23f';c.fill();c.strokeStyle=L;c.lineWidth=9;c.lineJoin='round';c.stroke();A.linha([[0,-128],[0,-62]],'#e6ac1f',7);A.elipse(0,-54,122,23,'#ffd23f',9);A.elipse(-30,-58,52,6,'#fff0a8',0)})}
const chao=x=>1665+S(x/105)*24;
// corpo no chão com a cabeça erguida em hx
const erguida=(hx,alt=165,larg=230)=>u=>{const x=lp(hx,-160,Math.pow(u,1.05)),d=(hx-x)/larg;return[x,chao(x)-alt*su(1-d)]};
const coracao=(A,x,y,s,k='#ff5d73')=>A.grupo(x,y,s,0,()=>{const c=A.c;c.beginPath();c.moveTo(0,34);c.bezierCurveTo(-70,-12,-36,-56,0,-22);c.bezierCurveTo(36,-56,70,-12,0,34);c.closePath();c.fillStyle=k;c.fill();c.strokeStyle=L;c.lineWidth=7;c.lineJoin='round';c.stroke()});
// ---- árvore
const TX=540,HR=86+22,PASSO=200,Y0=1560;const helice=(X,a,b)=>u=>{const q=lp(a,b,u)*2*PI;return[X+HR*C(q),Y0-PASSO*q/(2*PI)-(1-abs(C(q)))*-14]};
function copa(A,X,t,bal=0){const K=['#4fae5a','#5fbd63','#73cb6d'],c=A.c,m=S(t*1.4)*5+S(t*24)*9*bal,B=[[0,560,235],[-210,680,165],[215,680,165],[-130,430,170],[140,430,170],[0,330,150],[0,740,170]];for(const[a,b,r]of B)A.circulo(X+a+m,b,r+7,L,0);for(const[a,b,r]of B)A.circulo(X+a+m,b,r,K[0],0);for(const[a,b,r]of B)A.circulo(X+a+m-18,b-22,r*.76,K[1],0);for(const[a,b,r]of B)A.circulo(X+a+m-34,b-44,r*.4,K[2],0);
 for(let i=0;i<5;i++)chuvinha(A,X-270+i*135,835+(i%2)*30,t,i)}
const tronco=(A,X)=>{const c=A.c;c.beginPath();c.moveTo(X-80,700);c.quadraticCurveTo(X-72,1300,X-90,1530);c.quadraticCurveTo(X-105,1590,X-165,1612);c.lineTo(X+165,1612);c.quadraticCurveTo(X+105,1590,X+90,1530);c.quadraticCurveTo(X+72,1300,X+80,700);c.closePath();c.fillStyle='#b07a4e';c.fill();c.strokeStyle=L;c.lineWidth=10;c.lineJoin='round';c.stroke();for(const[a,b]of[[-35,900],[30,1010],[-20,1120],[38,1230],[-40,1330],[12,1470]])A.linha([[X+a,b],[X+a-4,b+62]],'#8d5c38',8)};
// meio() desenha quem está atrás da árvore; frente() quem está na frente
function arvore(A,t,X,o={}){const v=o.v??110,op={r:40,t,v};corpo(A,helice(X,0,3.35),op);if(o.desce)corpo(A,curva(o.desce),{...op,t:t+3});o.tras&&o.tras();tronco(A,X);for(let k=0;k<3;k++)corpo(A,helice(X,k+.02,k+.48),{...op,t:t});copa(A,X,t,o.bal);corpo(A,curva([[X+660,1690],[X+460,1650],[X+290,1680],[X+165,1650],[X+HR+8,1590],[X+HR,Y0-20]]),{...op,t:t+1});o.frente&&o.frente()}
const tonto=(A,x,y,t)=>{for(let i=0;i<4;i++){const a=t*4+i*PI/2;A.estrela(x+C(a)*140,y+S(a)*30,24,'#ffd23f',t*2)}};
// ---- pedras: amarela, roxa, azul
function pedra(A,x,y,w,h,K,K2){const c=A.c;c.beginPath();c.moveTo(x-w*.47,y);c.quadraticCurveTo(x-w*.56,y-h*.3,x-w*.42,y-h*.6);c.quadraticCurveTo(x-w*.34,y-h*.97,x-w*.04,y-h);c.quadraticCurveTo(x+w*.24,y-h*1.02,x+w*.34,y-h*.74);c.quadraticCurveTo(x+w*.56,y-h*.5,x+w*.48,y);c.quadraticCurveTo(x,y+24,x-w*.47,y);c.closePath();c.fillStyle=K;c.fill();c.strokeStyle=L;c.lineWidth=10;c.lineJoin='round';c.stroke();A.elipse(x-w*.18,y-h*.72,w*.15,h*.09,K2,0,-.35);A.circulo(x+w*.22,y-h*.35,11,K2,0);A.circulo(x+w*.06,y-h*.22,7,K2,0);A.linha([[x+w*.26,y-h*.7],[x+w*.18,y-h*.56],[x+w*.24,y-h*.44]],L,5)}
function pedras(A,t,ac){// ac 0..1: a ponta aparece
 const o={r:40,t,v:0};corpo(A,curva([[1220,1650],[1090,1600],[950,1560],[900,1500],[815,1330],[680,1205],[540,1165],[400,1205],[265,1330],[175,1500]]),o);corpo(A,curva([[190,1600],[300,1625],[420,1625],[540,1600]]),o);
 if(ac>0){const y=lp(1560,1335,ac),w=S(t*9)*34*ac;corpo(A,curva([[540,1660],[536,(y+1660)/2],[540+w*.4,y+60],[548+w,y]]),{r:38,t,rabo:1,lacoEm:86,lacoS:.8})}
 pedra(A,170,1690,250,290,'#ffd564','#fff0b5');pedra(A,540,1705,280,225,'#a987ea','#d6c4ff');pedra(A,905,1690,255,260,'#6db7f0','#c8e6ff')}
// anel em volta da turma: cabeça e ponta se encontram na frente
function anel(A,t,x1,x2,o={}){const P=[[x1,1475+(o.y1||0)],[x1-35,1610],[250,1690],[105,1590],[78,1440],[190,1290],[540,1225],[890,1290],[1002,1440],[975,1590],[830,1690],[x2+35,1620],[x2+8,1540],[x2-(o.inc||0),1455+(o.y2||0)]];corpo(A,curva(P),{r:43,t,v:o.v||0,rabo:1,lacoEm:92,lacoS:.95})}
// encontro de perto
function encontro(A,t,o){quintal(A,t+3,-900);A.personagem('jaja',190,1290,.6,{t,olharX:.6,olharY:.7,emocao:o.emo||'feliz',vira:false});A.personagem('fuba',540,1250,.6,{t:t+1,olharX:0,olharY:.8,emocao:o.emo||'feliz'});A.personagem('pipa',890,1290,.6,{t:t+2,vira:true,olharX:.5,olharY:.7,emocao:o.emo||'feliz'});
 const hx=o.hx,ay=o.ay||0,ty=o.ty||0,X=725-(o.tx||0);corpo(A,curva([[1230,1700],[1080,1680],[930,1715],[800,1690],[745,1590],[735,1480],[X,1370+ty]]),{r:56,t,rabo:1,lacoEm:112,lacoS:1.25,v:0});
 corpo(A,curva([[hx,1420+ay],[hx-20,1560],[hx-90,1680],[hx-240,1705],[hx-420,1670],[hx-640,1700]]),{r:60,t,v:o.v||0,livre:120});cabeca(A,hx,1410+ay,108,{t,...o.cab})}
const cenas=[
// 1. gancho: a cabeça chega
{quem:'minhoca',fala:'Olá, turma! A chuva passou e eu vim passear!',min:4.4,sons:[['vup',0],['boing',1.9]],desenha(A,t,e){quintal(A,t);const q=su((t+.45)/2.3),hx=lp(-60,800,q);const olha=cl((hx-540)/300,-1,1);
 A.personagem('jaja',190,1450,.72,{t,olharX:olha>0?.8:-.4,olharY:.8,emocao:t>1.9?'surpreso':'feliz',braco:.5});A.personagem('fuba',525,1400,.78,{t:t+1,olharX:olha*.8,olharY:.8,emocao:'feliz',braco:t>1.9?-.5+S(t*8)*.2:.6});A.personagem('pipa',885,1450,.7,{t:t+2,vira:true,olharX:-olha*.7,olharY:.8});
 corpo(A,erguida(hx),{r:47,t,v:q<1?380:120,livre:90});cabeca(A,hx+4,chao(hx)-190+abs(S(t*6))*-10,86,{t,boca:e.boca,ol:[-.2,-.7],giro:S(t*3)*.07})}},
// 2. o corpo não acaba
{quem:'fuba',fala:'Que minhoca comprida! Cadê o rabinho dela?',pausa:.6,sons:[['pop',.1],['boing',2.4]],desenha(A,t,e){quintal(A,t+4);const o=S(t*2.6);
 A.personagem('pipa',200,1440,.7,{t:t+2,olharX:o*.8,olharY:.8});A.personagem('jaja',885,1440,.72,{t,olharX:o*.8,olharY:.8,emocao:'surpreso'});A.personagem('fuba',540,1430,.95,{t,boca:e.boca,olharX:o*.9,olharY:.7,braco:t>2.2?-.3:.5,giro:o*.04});
 corpo(A,u=>{const x=lp(1160,-100,u);return[x,chao(x)-10-60*Math.pow(cl(S(x/170+t*1.5)),2)]},{r:50,t,v:430});if(t>2.3)tx(A,'CADÊ O RABINHO?',540,440,125*A.quica((t-2.3)/.5),'#ffd23f')}},
// 3. o corpo vem lá do morro
{quem:'minhoca',fala:'O meu rabinho ainda está vindo!',min:3.6,sons:[['pop',.1],['plim',2]],desenha(A,t,e){quintal(A,t+8);const y=1330+S(t*2)*8;
 corpo(A,curva([[700,y+30],[735,1560],[640,1690],[420,1700],[170,1640],[120,1500],[300,1420],[480,1350],[420,1260],[220,1210],[110,1140],[220,1075],[400,1060],[450,1025],[340,1005],[160,1000],[-80,1010]]),{r:u=>lp(76,9,Math.pow(u,.62)),t,v:210,lw:5,livre:150});
 cabeca(A,700,y,165,{t,boca:e.boca,ol:t<1.9?[-.2,-.1]:[-.9,-.5],giro:t<1.9?0:-.12*su((t-1.9)/.4)});if(t>2)tx(A,'ESTÁ VINDO!',540,440,165*A.quica((t-2)/.5),'#ffc0cc')}},
// 4. a turma segue o corpo, para a esquerda
{quem:'pipa',fala:'Vamos procurar a ponta dela!',min:3.3,sons:[['pop',.1],['tum',.8],['tum',1.3],['tum',1.8],['tum',2.3],['tum',2.8]],desenha(A,t,e){const r=-t*250;quintal(A,t+12,r);const k=i=>abs(S(t*9+i))*14;
 A.personagem('jaja',850,1450,.8,{t:t+.5,andar:true,olharX:-.8,olharY:.5,pulo:k(1)});A.personagem('fuba',545,1440,.82,{t:t+.2,andar:true,olharX:-.8,olharY:.5,pulo:k(2)});A.personagem('pipa',225,1450,.8,{t,boca:e.boca,vira:true,andar:true,olharX:.8,olharY:.3,braco:[.6,-.3],pulo:k(0)});
 corpo(A,u=>{const x=lp(1160,-100,u),w=x+r;return[x,1690+S(w/105)*18-75*Math.pow(cl(S(w/150)),2)]},{r:48,t,v:120})}},
// 5. pergunta: árvore
{quem:'narrador',fala:'Será que a ponta está na árvore?',pausa:2.7,sons:[['pop',.1]],desenha(A,t,e){quintal(A,t+16,-1100);A.personagem('jaja',165,1590,.72,{t,olharX:.7,olharY:-.8});A.personagem('fuba',905,1560,.74,{t:t+1,olharX:-.7,olharY:-.8,braco:[.6,.6]});arvore(A,t,TX);if(!e.falando&&t>1)tx(A,'NA ÁRVORE?',540,440,165*(1+S(t*5)*.03),'#ffd23f')}},
// 6. Jajá dá três voltas
{quem:'jaja',fala:'Eu dei três voltas! Fiquei tonto!',min:4.3,sons:[['vup',.1],['vup',.85],['vup',1.6],['boing',2.4]],desenha(A,t,e){quintal(A,t+20,-1100);const F=2.35,q=cl(t/F),a=PI*.72-q*PI*6-su((t-F)/.3)*0,z=S(a),x=TX+330*C(a),y=1650+z*65,s=.8+z*.07,f=t>=F,d=()=>{A.personagem('jaja',x,y,s,{t:t*(f?1:1.6),boca:e.boca,andar:!f,vira:z>0,braco:f?[.2+S(t*5)*.3,.2-S(t*5)*.3]:-.4,giro:f?S(t*4.5)*.13:0,emocao:f?'surpreso':'feliz',olharX:f?C(t*7):.5,olharY:f?S(t*7):0});if(f)tonto(A,x+S(t*4.5)*60,y-545,t)};
 arvore(A,t,TX,{tras:z<0?d:0,frente:z>=0?d:0,v:40});if(t>.1&&!f){const n=Math.min(3,1+Math.floor(q*3));tx(A,n+'',540,440,230*A.quica((q*3-(n-1))*F/3/.4),'#ffd23f')}else if(f)tx(A,'TONTO!',540,440,175*A.quica((t-F)/.5),'#a8f07a')}},
// 7. subiu e desceu
{quem:'fuba',fala:'Aqui não! O corpo subiu e desceu!',pausa:.5,sons:[['pop',.1],['vup',1.2],['boing',1.9]],desenha(A,t,e){quintal(A,t+24,-1250);const X=720;A.personagem('fuba',215,1600,.86,{t,boca:e.boca,olharX:.8,olharY:lp(-.7,.7,su((t-1.6)/.5)),braco:[.7,-.35+S(t*5)*.12]});
 arvore(A,t,X,{v:260,bal:t>1&&t<1.5?1:0,desce:[[X-215,720],[X-235,900],[X-250,1150],[X-235,1400],[X-255,1590],[X-380,1700],[230,1690],[60,1720],[-120,1690]]})}},
// 8. pergunta: pedras
{quem:'narrador',fala:'Atrás de qual pedra ela termina?',pausa:2.8,sons:[['pop',.1]],desenha(A,t,e){quintal(A,t+28,-1900);trio(A,t,{olharY:.8,olharX:S(t*1.6)*.6});pedras(A,t,0);if(!e.falando&&t>1)tx(A,'QUAL PEDRA?',540,440,155*(1+S(t*5)*.03),'#ffd23f')}},
// 9. achou
{quem:'fuba',fala:'Na pedra roxa! Achamos a pontinha!',pausa:.6,sons:[['boing',.35],['plim',1.6]],desenha(A,t,e){quintal(A,t+32,-1900);if(t>1.6)A.confete(t,30);trio(A,t,{olharY:.9,emocao:t>1.6?'rindo':'surpreso',pulo:t>1.6?abs(S(t*7))*30:0,braco:t>1.6?-.6:.6},e.boca);pedras(A,t,A.quica((t-.35)/.7));if(t>1.6)tx(A,'ACHAMOS!',540,440,175*A.quica((t-1.6)/.5),'#a8f07a')}},
// 10. a cabeça chega pelo outro lado e não se reconhece
{quem:'minhoca',fala:'Olá! Que lacinho bonito você tem!',min:4.2,pausa:.9,sons:[['vup',0],['boing',1.1],['pop',2.6]],desenha(A,t,e){const q=su((t+.3)/1.3);encontro(A,t,{hx:lp(-40,350,q),v:q<1?300:0,ty:t>1.1&&t<1.6?-S((t-1.1)/.5*PI)*50:0,tx:S(t*4)*(t>2.6?26:8),emo:t>2.4?'surpreso':'feliz',cab:{boca:e.boca,ol:[.9,-.1],giro:.06+S(t*3)*.04}})}},
// 11. muito prazer
{quem:'minhoca',fala:'Muito prazer! Quer ser minha amiga?',min:5.2,sons:[['pop',.3],['pop',3.5],['pop',4.1],['pop',4.7],['plim',3.6]],desenha(A,t,e){const r=t<1.1?S(cl((t-.1)/1)*PI):0,n=t>3.4?abs(S((t-3.4)*PI/.6)):0;encontro(A,t+6,{hx:350+r*45,ay:r*70,tx:r*45+n*50,ty:r*75+n*70,emo:t>3.5?'rindo':'feliz',cab:{boca:e.boca,ol:[.9,0],giro:.05+r*.3,emo:t>3.6?'rindo':'feliz'}});if(t>3.5)tx(A,'SIM, SIM!',540,440,180*A.quica((t-3.5)/.5),'#a8f07a')}},
// 12. é a mesma!
{quem:'fuba',fala:'Mas vocês duas são a mesma minhoca!',min:4,sons:[['pop',.1],['boing',2.5]],desenha(A,t,e){roda(A,t,e,{fuba:e.boca,emo:t>2.5?'rindo':'feliz',cab:{emo:t>2.5?'surpresa':'feliz',ol:t<2.5?[.8,0]:[S((t-2.5)*4),-.6]},v:t>1?160:0})}},
// 13. fim
{quem:'minhoca',fala:'Então eu sou a minha melhor amiga!',min:4.7,sons:[['plim',.2],['plim',2.45],['boing',3]],desenha(A,t,e){const f=su((t-2)/.5);roda(A,t+6,e,{conf:t>2.4,emo:'rindo',junta:f,pulo:t>2.4?abs(S(t*6))*26:0,cab:{boca:e.boca,ol:[.7,-.2],emo:t>2.3?'rindo':'feliz'}});if(t>2.1)for(let i=0;i<3;i++){const q=mod(t*.55+i/3,1);A.c.save();A.c.globalAlpha=cl((1-q)*3);coracao(A,560+(i-1)*70+S(t*3+i)*14,1400-q*150,.65*cl(q*5));A.c.restore()}if(t>2.7)tx(A,'FIM!',540,440,210*A.quica((t-2.7)/.6),'#ffd23f')}}];
function trio(A,t,o,b=0){A.personagem('jaja',190,1150,.62,{...o,t});A.personagem('pipa',890,1150,.62,{...o,t:t+2,vira:true,olharX:-(o.olharX||0)});A.personagem('fuba',540,1110,.66,{...o,t:t+1,boca:b})}
function roda(A,t,e,o){quintal(A,t+40,-1900);if(o.conf)A.confete(t,34);const j=o.junta||0,x1=lp(395,452,j),x2=lp(700,640,j),bal=S(t*5)*10*(1+j);anel(A,t,x1,x2,{v:o.v||0,inc:j*18+bal,y2:-10});
 A.personagem('jaja',285,1440,.6,{t,emocao:o.emo,olharX:.5,olharY:.8,pulo:o.pulo||0});A.personagem('pipa',800,1440,.6,{t:t+2,vira:true,emocao:o.emo,olharX:.5,olharY:.8,pulo:o.pulo||0});A.personagem('fuba',540,1405,.68,{t:t+1,boca:o.fuba||0,emocao:o.emo,olharY:.8,pulo:o.pulo||0,braco:o.conf?-.6:.5});
 cabeca(A,x1,1555,84,{t,...o.cab,giro:.08*j+S(t*4)*.05})}
module.exports={titulo:'A minhoca passeadora 🌈',
descricao:'Depois da chuva, chegou uma minhoca tão comprida que o rabinho ainda está vindo! Siga o corpo dela pela árvore e pelas pedras e ajude a turma a achar a ponta. No jardim de verdade, olhe as minhocas com carinho, sem puxar, e com um adulto por perto.\n#desenhoinfantil #natureza #turmadofubá',
capa:{texto:'É LONGA!',t:10.55},musica:{bpm:108,tom:60,melodia:[0,null,2,4,7,null,4,null,5,null,4,2,4,null,null,null,0,null,2,4,9,null,7,null,5,4,2,-1,0,null,null,null],baixo:[0,0,5,0,0,9,7,0]},cenas};
