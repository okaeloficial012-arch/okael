// O balde furado: o Jajá leva água para a florzinha da restinga, mas ela foge por três furinhos. No fim, o balde vira regador.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mod=(v,n)=>((v%n)+n)%n,lp=(a,b,p)=>a+(b-a)*p,su=p=>{p=cl(p);return p*p*(3-2*p)};
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,p)=>{const x=hx(a),y=hx(b);return'rgb('+x.map((v,i)=>Math.round(v+(y[i]-v)*cl(p)))+')'};
// praia com restinga ao fundo; rola = deslocamento para a direita em px
function praia(A,t,rola=0){const c=A.c,g=c.createLinearGradient(0,0,0,1050);g.addColorStop(0,'#7fd8ff');g.addColorStop(1,'#e2f8ff');c.fillStyle=g;c.fillRect(0,0,1080,1920);
 A.grupo(880,270,1,t*.15,()=>{for(let i=0;i<12;i++){c.rotate(PI/6);A.caixa(-11,125,22,50,11,'#ffc93c',0)}});A.circulo(880,270,105,'#ffd95a',0);
 for(const[x,y,s,v]of[[200,340,.95,14],[760,560,.65,9]])A.grupo(mod(t*v+x-rola*.05,1400)-160,y,s,0,()=>{c.fillStyle='#fff';c.beginPath();c.arc(-70,10,50,0,7);c.arc(0,-20,70,0,7);c.arc(75,10,52,0,7);c.fill();c.fillRect(-75,5,150,57)});
 c.fillStyle='#37bde2';c.fillRect(0,930,1080,300);for(let k=0;k<3;k++){c.beginPath();for(let x=0;x<=1080;x+=20)c.lineTo(x,965+k*50+S((x+rola*.2)/70+t*1.5+k)*7);c.strokeStyle='#bdf0ff';c.lineWidth=7;c.stroke()}
 const faixa=(y,h,k,f,p)=>{c.beginPath();c.moveTo(0,1920);for(let x=0;x<=1080;x+=20)c.lineTo(x,y+S((x+rola*p)/210+f)*h);c.lineTo(1080,1920);c.fillStyle=k;c.fill()};
 c.save();c.translate(0,S(t*1.1)*6);faixa(1098,10,'#ffffff',1,.45);c.restore();faixa(1118,10,'#f3cf85',1,.45);
 // moitas baixas da restinga
 for(let i=0;i<5;i++){const x=mod(i*330+70-rola*.45,1650)-280,y=1150+(i%2)*14;for(let k=-3;k<=3;k++)A.grupo(x+k*22,y,1,k*.2+S(t*1.6+i+k)*.04,()=>A.elipse(0,-34,13,44-abs(k)*5,['#63b56a','#7fc873'][abs(k)%2],0))}
 faixa(1190,14,'#ffe3a1',2.4,1);
 for(let i=0;i<26;i++){const x=mod(i*211-rola,1300)-110,y=1260+(i*137)%600;A.elipse(x,y,9+i%3*3,5,i%2?'#f0c976':'#fff1c9',0)}}
// ---- balde de plástico transparente. x,y = centro; alça chega em y-130*s. n = nível 0..1; furos: mostra os 3 furinhos
const FX=[-48,0,48],FY=48;
function balde(A,x,y,s,rot=0,o={}){const c=A.c,K=o.cor||'#ff5d73';A.grupo(x,y,[s*(o.gira??1),s],rot,()=>{
 if(!o.semAlca)for(const[w,q]of[[24,L],[11,K]]){c.beginPath();c.moveTo(-88,-66);c.bezierCurveTo(-80,-152,80,-152,88,-66);c.strokeStyle=q;c.lineWidth=w;c.lineCap='round';c.stroke()}
 const f=()=>{c.beginPath();c.moveTo(-90,-66);c.lineTo(-68,84);c.quadraticCurveTo(0,96,68,84);c.lineTo(90,-66);c.closePath()};
 f();c.fillStyle='#f4fbff';c.fill();c.save();f();c.clip();if(o.n>0){const y0=lp(82,-50,o.n),w=o.on||0;c.beginPath();c.moveTo(-100,120);for(let q=-100;q<=100;q+=10)c.lineTo(q,y0+S(q/22+(o.t||0)*7)*(3+w));c.lineTo(100,120);c.closePath();c.fillStyle='#5cc8f2';c.fill();c.strokeStyle='#c8f1ff';c.lineWidth=7;c.stroke()}
 A.caixa(-100,72,200,40,0,K,0);c.restore();f();c.strokeStyle=L;c.lineWidth=9;c.lineJoin='round';c.stroke();A.caixa(-101,-84,202,32,15,K,9);A.linha([[-66,-34],[-56,34]],'#fff',9);
 if(o.furos)for(const q of FX)A.circulo(q,FY,11,L,0);else A.estrela(0,14,36,'#ffd23f')})}
const furo=(x,y,s,i,g=1)=>[x+FX[i]*s*g,y+FY*s];
// jato curvo de água: sai de (x,y), cai até o chão e anda vx px
function jato(A,x,y,ch,vx,t,f=1,w=11){if(f<=0)return;const c=A.c,h=ch-y,tr=()=>{c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+vx*.75,y+h*.05,x+vx,y+h)};c.save();c.globalAlpha*=cl(f);c.lineCap='round';tr();c.strokeStyle=L;c.lineWidth=w+9;c.stroke();tr();c.strokeStyle='#4fc0f2';c.lineWidth=w;c.stroke();tr();c.strokeStyle='#d5f5ff';c.lineWidth=w*.4;c.setLineDash([20,34]);c.lineDashOffset=-t*420;c.stroke();c.setLineDash([]);
 for(let i=0;i<4;i++){const q=mod(t*2.3+i/4,1),d=(i%2?1:-1)*(14+i*7);A.circulo(x+vx+d*q*1.6,ch-S(q*PI)*30,6,'#7fd8ff',4)}c.restore()}
const poca=(A,x,y,r)=>r>0&&A.elipse(x,y,r,r*.2,'#e0b565',0);
const gota=(A,x,y,s=1)=>A.grupo(x,y,s,0,()=>{const c=A.c;c.beginPath();c.moveTo(0,-26);c.quadraticCurveTo(22,2,14,14);c.quadraticCurveTo(0,28,-14,14);c.quadraticCurveTo(-22,2,0,-26);c.closePath();c.fillStyle='#5cc8f2';c.fill();c.strokeStyle=L;c.lineWidth=6;c.lineJoin='round';c.stroke();A.circulo(-5,8,4,'#fff',0)});
// flor da restinga (ipomeia-da-praia). v = vigor 0 murcha .. 1 feliz; d = lado para onde tomba
function flor(A,x,y,s,v,t,o={}){const c=A.c,d=o.d||-1,K=o.cor||'#b57af0';poca(A,x,y+2,70*s*(o.molha||0));A.grupo(x,y,s,S(t*2.2)*.03*(.4+v),()=>{const X=lp(d*118,0,v)+S(t*2.4)*8*v,Y=lp(-108,-262,v),vd=mix('#a9b06a','#4fb257',v);
 const cx=lp(d*10,0,v),cy=lp(-250,-150,v);for(const[w,q]of[[26,L],[13,vd]]){c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(cx,cy,X,Y);c.strokeStyle=q;c.lineWidth=w;c.lineCap='round';c.stroke()}
 for(const q of[-1,1])A.grupo(0,-14,1,q*lp(1.75,1.05,v),()=>{A.elipse(0,-62,30,54,vd,8);A.linha([[0,-22],[0,-88]],mix('#878d4c','#358a43',v),5)});
 A.grupo(X,Y,lp(.82,1,v),lp(d*.55,0,v),()=>{for(let i=0;i<5;i++){const a=i*2*PI/5-PI/2;A.elipse(C(a)*50,S(a)*50,43,36,mix('#b9a5c4',K,v),8,a)}A.circulo(0,0,46,mix('#efe2c4','#fff0b8',v),8);
  for(const q of[-17,17]){if(v>.8){c.beginPath();c.arc(q,-3,9,PI,2*PI);c.strokeStyle=L;c.lineWidth=6;c.stroke()}else if((t+x)%3<.13)A.linha([[q-8,-6],[q+8,-6]],L,6);else{A.circulo(q,-6,8,L,0);A.circulo(q-3,-9,3,'#fff',0)}}
  A.elipse(-28,9,8,5,'#ff9d9d',0);A.elipse(28,9,8,5,'#ff9d9d',0);c.beginPath();v>.5?c.arc(0,6,13,.2,PI-.2):c.arc(0,24,11,PI*1.15,PI*1.85);c.strokeStyle=L;c.lineWidth=6;c.stroke()})})}
// ---- braços compridos (mesmo ombro do motor)
const OMB={fuba:[130,235,'#c98a55'],jaja:[112,240,'#5fcb62'],pipa:[120,250,'#4d568c']};
const ang=(n,x,y,s,l,tx,ty)=>{const[a,b]=OMB[n];return Math.atan2(ty-(y-b*s),(tx-(x+l*a*s))*l)};
const alcance=(A,n,x,y,s,l,tx,ty)=>{const[a,b,k]=OMB[n],p=[x+l*a*s,y-b*s],w=50*s,g=Math.atan2(ty-p[1],tx-p[0]);A.linha([p,[tx,ty]],L,w+17);A.circulo(tx,ty,w*.62,k,8);A.linha([p,[tx-C(g)*w*.2,ty-S(g)*w*.2]],k,w);};
// Jajá com o balde pendurado na mão direita da tela. a = ângulo do braço
function leva(A,x,y,s,a,b={},j={}){const pu=j.pulo||0,h=[x+(112+122*C(a))*s,y-pu+(-240+122*S(a))*s];A.personagem('jaja',x,y,s,{vira:true,olharX:-.6,...j,braco:[a,j.outro??.7]});const bs=b.s||s,X=h[0],Y=h[1]+122*bs+(b.dy||0);balde(A,X,Y,bs,b.rot||0,b);A.circulo(h[0],h[1],25*s,'#5fcb62',8);return[X,Y,bs]}
function bica(A,x,y,t,ab){A.elipse(x,y+8,150,34,'#c9c2cf',9);A.elipse(x-10,y,105,18,'#dfdae4',0);A.caixa(x-38,y-520,76,520,18,'#b9794a',10);for(const q of[-430,-270,-120])A.linha([[x-14,y+q],[x-10,y+q+70]],'#96592f',6);A.caixa(x-52,y-545,104,40,16,'#ff9f2e',9);
 A.caixa(x-135,y-420,110,40,14,'#aeb9cc',9);A.caixa(x-150,y-420,42,78,12,'#aeb9cc',9);A.grupo(x-86,y-430,1,ab*PI/2,()=>{A.caixa(-44,-22,88,24,12,'#3aa7dd',8)});A.circulo(x-86,y-430,9,L,0)}
const poeira=(A,x,y,t)=>{for(let i=0;i<5;i++){const q=mod(t*2+i/5,1);A.c.save();A.c.globalAlpha=.8*(1-q);A.circulo(x-q*170,y-q*50,14+q*30,'#fff3cf',0);A.c.restore()}};
const cenas=[
// 1. gancho: ele corre, vira o balde e só cai uma gotinha
{quem:'jaja',fala:'Trouxe água para você, florzinha!',min:4.5,sons:[['vup',0],['boing',1.6],['plim',2.85]],desenha(A,t,e){t+=.5;praia(A,t);const k=su(t/1),x=lp(-300,310,k),y=1600,s=1.1,m=su((t-2)/.5);
 if(t>=1)for(let i=0;i<4;i++)poca(A,40+i*95,1640+(i%2)*26,26);
 flor(A,885,1625,1.05,0,t);if(t<1)poeira(A,x-100,1590,t);
 if(m<=0)leva(A,x,y,s,-.1,{n:0,t,rot:t<1?S(t*18)*.12:0},{t,boca:e.boca,andar:t<1,olharX:-.8,olharY:.3,giro:t<1?.08:0});
 else{const px=x+s*(112+122*C(-.8*m)),py=y+s*(-240+122*S(-.1-.7*m));A.personagem('jaja',x,y,s,{t,vira:true,boca:e.boca,braco:[-.1-.7*m,.7],olharX:-.8,olharY:.35,emocao:t>3.5?'surpreso':'feliz'});const bx=lp(px,px+75,m),by=lp(py+134,py-15,m);balde(A,bx,by,s,2.35*m+(t>2.5&&t<3.2?S(t*28)*.07:0),{n:0,t});A.circulo(px,py,27,'#5fcb62',8)
  const g=cl((t-2.95)/.4);if(t>2.6&&g<1)gota(A,bx+62,lp(by+95,1440,g*g),t<2.95?A.quica((t-2.6)/.35):1);if(t>3.35&&t<3.8)for(const q of[-1,1])gota(A,bx+62+q*(t-3.35)*130,1440-S((t-3.35)/.45*PI)*50,.5)}
 if(t>3.4)A.texto('SÓ UMA?',540,440,170*A.quica((t-3.4)/.5),'#ffd23f')}},
// 2. enche na bica
{quem:'jaja',fala:'Vou encher de novo na bica!',min:3.9,sons:[['pop',.5],['vup',.7],['pop',3.1]],desenha(A,t,e){praia(A,t);const y=1610,ab=t<.5?0:t<3.1?su((t-.5)/.3):1-su((t-3.1)/.3),bx=700,by=1555,n=su((t-.8)/2.4)*.95;bica(A,835,y-10,t,ab);
 const x=330,s=1.12,tx=757,ty=1172;A.personagem('jaja',x,y+20,s,{t,vira:true,boca:e.boca,olharX:-.8,olharY:t>.9?.8:.1,braco:[ang('jaja',x,y+20,s,1,tx,ty),.6],emocao:'feliz'});alcance(A,'jaja',x,y+20,s,1,tx,ty);
 balde(A,bx,by,1.05,0,{n,t,on:ab*4,semAlca:true});if(ab>.1){const c=A.c,fy=lp(1626,by-50,n>.03?.3+n*.7:0)-20;for(const[w,q]of[[30*ab+9,L],[30*ab,'#5cc8f2'],[8*ab,'#d5f5ff']])A.linha([[706,1268],[706,fy]],q,w);
  A.c.save();A.c.beginPath();A.c.rect(500,by-86,400,400);A.c.clip();balde(A,bx,by,1.05,0,{n,t,on:ab*4,semAlca:true});A.c.restore()}
 }},
// 3. pergunta: por onde a água foge?
{quem:'narrador',fala:'Por onde será que a água foge?',pausa:3.2,sons:[['pop',.8],['pop',1.6],['pop',2.4],['pop',3.2],['pop',4]],desenha(A,t,e){const r=t*170;praia(A,t,r);for(let i=-9;i<40;i++){const x=690+i*62-r;if(x<650&&x>-80)poca(A,x,1652+(i%2?16:0),27)}
 const[bx,by,bs]=leva(A,430,1620,1.2,-.15,{n:lp(.95,.42,e.p),t,on:5,rot:S(t*9)*.05},{t,andar:true,olharX:-.8,emocao:'feliz'});for(let i=0;i<5;i++){const q=mod(t*2.2+i/5,1);gota(A,bx-30+i%3*25-q*16,by+112*bs+q*q*66,.55)}
 if(!e.falando&&t>1)A.texto('POR ONDE?',540,440,170*(1+S(t*5)*.03),'#ffd23f')}},
// 4. os três furinhos
{quem:'pipa',fala:'Eu achei! O balde tem três furinhos!',min:4.4,sons:[['vup',.3],['boing',.75],['pop',1.7],['pop',2.2],['pop',2.7]],desenha(A,t,e){praia(A,t);const k=su((t-.3)/.5),g=k<.5?1-k*2:k*2-1,v=k>=.5,bx=540,by=1240+S(t*3)*6,s=1.9;
 for(let i=0;i<3;i++)poca(A,540+(i-1)*150,1716,cl(t)*70);A.personagem('jaja',165,1600,.82,{t,vira:false,olharX:1,olharY:.1,emocao:v&&t<2.2?'surpreso':'feliz',braco:.3});A.personagem('pipa',925,1600,.74,{t,vira:true,boca:e.boca,olharX:1,olharY:.1,braco:[.6,.1]});
 balde(A,bx,by,s,0,{n:lp(.95,.6,e.p),t,furos:v,gira:Math.max(g,.04)});if(v&&g>.6)for(let i=0;i<3;i++){const[a,b]=furo(bx,by,s,i,g);jato(A,a,b,1712,(i-1)*46,t,cl((t-.75)*4),20);const q=A.quica((t-1.7-i*.5)/.4);if(q>0)A.texto(i+1+'',a,b-105,110*q,'#ffd23f')}}},
// 5. correr não adianta
{quem:'jaja',fala:'Então eu vou correr bem rápido!',min:5.1,sons:[['vup',.2],['vup',1.6],['tum',2.9],['plim',4]],desenha(A,t,e){const T=2.9,r=t<T?t*900-0:T*900+ (1-Math.pow(1-cl((t-T)/.5),2))*225,co=t<T+.25;praia(A,t,r);for(let i=0;i<45;i++){const x=640+i*110-r;if(x<560&&x>-80)poca(A,x,1650+(i%2)*18,34)}
 const fx=880+(T*900+225)-r;if(fx<1300)flor(A,fx,1640,1.05,0,t);if(co){poeira(A,240,1610,t);for(let i=0;i<5;i++){const x=mod(i*310-t*1700,1500)-200;A.linha([[x,760+i*95],[x+150,760+i*95]],'rgba(255,255,255,.75)',10)}}
 const n=lp(.95,0,su(t/T)),h=t>3.7?su((t-3.7)/.4):0;const[bx,by,bs]=leva(A,350,1610,1.15,lp(-.2,-.5,h),{n,t,on:9,furos:true,rot:co?.22+S(t*20)*.05:0},{t:t*(co?1.5:1),boca:e.boca,andar:co,pulo:co?abs(S(t*13))*26:0,giro:co?.09:0,olharX:-.7,olharY:h?.6:0,outro:co?-.5+S(t*15)*.3:.7,emocao:t>3.8?'triste':'feliz'});
 if(n>.12)for(let i=0;i<3;i++){const[a,b]=furo(bx,by,bs,i);jato(A,a-8,b,1650,-190-(2-i)*30,t,cl(n*4),12)}if(t>3.7&&t<4.35){const q=cl((t-4)/.35);gota(A,bx,lp(by+118,1640,q*q),.8*A.quica((t-3.7)/.3))}
 if(t>3.8)A.texto('VAZIO!',540,440,180*A.quica((t-3.8)/.5),'#ffd23f')}},
// 6. dedos
{quem:'jaja',fala:'Vou tapar os furinhos com os dedos!',min:4.4,sons:[['pop',.7],['boing',1.7],['boing',2.5],['boing',3.3]],desenha(A,t,e){praia(A,t);const f=t<1.7?2:t<2.5?1:t<3.3?0:2,ant=t<1.7?2:t<2.5?2:t<3.3?1:0,k=su((t-(t<1.7?0:t<2.5?1.7:t<3.3?2.5:3.3))/.22);tapa(A,t,{k0:su((t-.3)/.4),ant,f,k,n:lp(.95,.68,e.p),j:{boca:e.boca,olharY:.8,olharX:(k>.5?f:ant)-1,emocao:!e.falando&&t>2.5?'surpreso':'feliz'}})}},
// 7. a Pipa ajuda com o bico... e ri
{quem:'pipa',fala:'Eu ajudo com o meu bico!',min:5.4,pausa:2.9,sons:[['pop',2.35],['plim',2.6],['boing',3.9]],desenha(A,t,e){praia(A,t);const tp=t>2.35&&t<3.9,ri=t>=3.9,ap=su((t-1.95)/.4),af=su((t-3.9)/.25),px=235-lp(85,0,ap)-af*60;tapa(A,t,{k0:1,ant:0,f:0,k:1,n:lp(.68,.5,e.p),para:tp,j:{olharY:.8,olharX:-.8,emocao:tp&&t>2.8?'rindo':ri?'surpreso':'feliz'}});
 A.personagem('pipa',px+(t<.5?-250*(1-su(t/.5)):0),1772,.9,{t,boca:ri?.5+.4*S(t*16):e.falando?e.boca:0,olharX:.8,olharY:.2,emocao:ri?'rindo':'feliz',braco:ri?[-.5,.4]:[.7,.7],giro:ri?-.06+S(t*12)*.03:0});
 if(tp&&t>2.6)A.texto('PAROU!',540,440,180*A.quica((t-2.6)/.4),'#a8f07a');if(t>4.05)A.texto('OPA!',540,440,200*A.quica((t-4.05)/.4),'#ffd23f')}},
// 8. sem perceber, chove na florzinha
{quem:'jaja',fala:'Que pena, a água fugiu de novo.',min:4.9,sons:[['pop',1.2],['plim',2.8],['boing',3.5]],desenha(A,t,e){praia(A,t);const v=su((t-1.3)/2.4);chuva(A,t,v,{boca:e.boca,emocao:t>3.5?'surpreso':'triste',olharX:t>3.3?-1:.3,olharY:t>3.3?.5:.8},cl((t-.5)*2),lp(.7,.4,e.p))}},
// 9. pergunta
{quem:'fuba',fala:'O balde furado virou o quê?',pausa:3.2,sons:[['pop',.1]],desenha(A,t,e){praia(A,t);A.personagem('fuba',968,1560,.6,{t,boca:e.boca,olharX:e.falando?-.7:0,olharY:.3,braco:[.9,.9]});chuva(A,t+6,1,{emocao:'feliz',olharX:-.8,olharY:.4},1,lp(.9,.6,e.p));if(!e.falando&&t>1)A.texto('VIROU O QUÊ?',540,440,132*(1+S(t*5)*.03),'#ffd23f')}},
// 10. regador
{quem:'jaja',fala:'Virou o melhor regador da praia!',min:4.8,sons:[['plim',.2],['pop',1.1],['pop',2.2],['pop',3.3],['plim',4]],desenha(A,t,e){const r=t*235;praia(A,t,r);const X=400,s=1.15,a=-.75,bx=X+(112+122*C(a))*s,pu=abs(S(t*5))*22,K=['#b57af0','#ff8fb8','#ffb13d','#6fa8ff'];
 const q=leva(A,X,1590,s,a,{n:lp(.95,.5,e.p),t,on:6,furos:true,s:1,rot:S(t*5)*.08},{t,boca:e.boca,andar:true,pulo:pu,emocao:e.falando?'feliz':'rindo',olharX:-.7,olharY:.3});for(let i=0;i<3;i++){const[x,y]=furo(...q,i);jato(A,x,y,1660,(i-1)*34-26,t,1,10)}
 for(let i=0;i<8;i++){const x=300+i*262-r;if(x>-150&&x<1250){const v=su((bx+110-x)/190);flor(A,x,1690+(i%2)*26,.72,v,t+i,{cor:K[i%4],molha:v})}}
 if(t>.5)A.texto('REGADOR!',540,440,180*A.quica((t-.5)/.5),'#a8f07a')}},
// 11. balde novo
{quem:'pipa',fala:'Eu trouxe um balde sem furinhos!',min:3.6,sons:[['vup',0],['plim',2.1]],desenha(A,t,e){fim(A,t,e,'pipa')}},
{quem:'jaja',fala:'Mas esse aí não faz chuvinha!',min:5.4,sons:[['boing',2.4],['plim',3.6]],desenha(A,t,e){fim(A,t+20,e,'jaja',t)}}];
function tapa(A,t,o){const s=1.2,x=540,y=1500,bx=540,by=1400,bs=1.95;A.personagem('jaja',x,y,s,{t,...o.j,braco:[1.1,1.1]});for(const q of[-1,1])A.elipse(540+q*95,1716,120,20,'#e0b565',0);
 A.poli([[330,1690],[345,1590],[420,1555],[660,1555],[735,1590],[752,1690],[700,1712],[380,1712]],'#b7aebf',10);A.linha([[390,1625],[450,1602]],'#d8d1de',9);A.circulo(650,1645,9,'#9a90a4',0);
 balde(A,bx,by,bs,0,{n:o.n,t,on:2,furos:true,semAlca:true});const liv=q=>q===o.f?(o.para?0:o.k):q===o.ant?1-o.k:0;for(let i=0;i<3;i++){const[a,b]=furo(bx,by,bs,i),f=Math.max(liv(i),1-o.k0);jato(A,a,b,1715,(i-1)*80+(i===1?20:0),t,f,18)}
 const par=f=>[0,1,2].filter(q=>q!==f),p0=par(o.ant),p1=par(o.f);[-1,1].forEach((l,i)=>{const a=furo(bx,by,bs,p0[i]),b=furo(bx,by,bs,p1[i]),tx=lp(lp(a[0],b[0],o.k),540+l*250,1-o.k0),ty=lp(a[1],1330,1-o.k0)-S(o.k*PI)*30*(o.ant!==o.f);alcance(A,'jaja',x,y,s,l,tx,ty)})}
function chuva(A,t,v,j,f,n){const x=330,y=1610,s=1.15,bx=770,by=1190+S(t*2)*6;flor(A,bx,1665,.88,v,t,{molha:v});A.personagem('jaja',x,y,s,{t,vira:true,...j,olharX:(j.olharX||0),braco:[ang('jaja',x,y,s,1,bx,by-122),.7]});
 for(let i=0;i<3;i++)for(let k=0;k<5;k++){const q=mod(t*1.15+k/5+i*.13,1),X=bx+(i-1)*(48+q*62),hx=lp(-104,0,v),topo=1665+lp(-95,-230,v)-60,fim=abs(X-bx-hx)<62?topo+20:1655,Y=by+62+q*q*470;if(f>.2&&Y<fim)gota(A,X,Y,.55*f)}
 balde(A,bx,by,1,S(t*2.6)*.04,{n,t,on:3,furos:true});alcance(A,'jaja',x,y,s,1,bx,by-122)}
function fim(A,t,e,q,u=-1){praia(A,t);const f=u>3.6;if(f)A.confete(t,34);const en=q==='pipa'?su(t/.7):1,px=lp(1350,850,en),y=1500,s=.92,a=-.55;const ri=u>2.4;A.personagem('fuba',545,1380,.74,{t,emocao:ri?'rindo':'feliz',olharX:u<0?1:.2,olharY:.2,braco:ri?-.8:.5,pulo:f?abs(S(t*6))*25:0});
 // Jajá com o balde furado
 const jb=leva(A,200,y,s,a,{n:.85,t,on:3,furos:true,s:.8,rot:S(t*2.5)*.05},{t,boca:q==='jaja'?e.boca:0,emocao:ri&&!e.falando?'rindo':'feliz',olharX:-.8,olharY:u>=0?.1:0,pulo:0});for(let i=0;i<3;i++){const[b,c]=furo(...jb,i);jato(A,b,c,1690,(i-1)*32+su((u-2.6)/.4)*235,t,1,9)}
 const h=[px-(120+122*C(a))*.84,y-(250-122*S(a))*.84];A.personagem('pipa',px,y,.84,{t,vira:false,boca:q==='pipa'?e.boca:0,andar:en<1,braco:[a,.6],olharX:-.8,olharY:u>=0&&u<2.6?.8:.1,emocao:ri?'rindo':'feliz'});balde(A,h[0],h[1]+98,.8,u>=0&&u<2.4?S(t*16)*.12*(u>.6):S(t*2)*.04,{n:.85,t,on:2,cor:'#3aa7dd'});A.circulo(h[0],h[1],21,'#4d568c',8);
 [[130,1720,'#ff8fb8'],[jb[0],1735,'#b57af0'],[h[0],1735,'#ffb13d'],[930,1720,'#6fa8ff']].forEach(([x,Y,k],i)=>flor(A,x,Y,.62,i===2?.1+.9*su((u-3)/.9):1,t+i,{cor:k,d:-1,molha:i===1?1:0}));if(f)A.texto('FIM!',540,440,210*A.quica((u-3.6)/.6),'#ffd23f')}
module.exports={titulo:'O balde furado do Jajá 🪣',
descricao:'O Jajá quer levar água para a florzinha da restinga, mas o balde sempre chega vazio. Ajude a descobrir por onde a água foge e veja no que o balde furado se transforma! Na praia e perto da água, brinque sempre com um adulto por perto.\n#desenhoinfantil #praia #turmadofubá',
capa:{texto:'CADÊ A ÁGUA?',t:9.6},musica:{bpm:114,tom:62,melodia:[0,null,4,null,7,9,7,null,5,null,9,null,7,4,null,null,2,null,5,null,7,5,4,null,2,4,2,-1,0,null,null,null],baixo:[0,0,5,0,7,7,0,0]},cenas};
