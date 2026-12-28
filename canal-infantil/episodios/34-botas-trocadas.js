// As botas trocadas: cada bota tem meio coração; ele só fica inteiro quando as duas estão no pé certo.
// Tudo é visto de frente. Tipo 'E' = bota que fica no lado esquerdo da TELA (pé direito do Jajá, que está de frente); 'D' = lado direito da tela.
// A borda de dentro de cada bota é reta e leva o meio desenho; o bico abre para fora. Trocadas, as metades ficam de costas uma para a outra.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,p)=>a+(b-a)*p,su=p=>{p=cl(p);return p*p*(3-2*p)},mod=(v,n)=>((v%n)+n)%n;
function quintal(A,t,r=0){const c=A.c,g=c.createLinearGradient(0,0,0,1150);g.addColorStop(0,'#86d9ff');g.addColorStop(1,'#eafbff');c.fillStyle=g;c.fillRect(0,0,1080,1920);
 A.grupo(880,260,1,t*.15,()=>{for(let i=0;i<12;i++){c.rotate(PI/6);A.caixa(-11,125,22,50,11,'#ffc93c',0)}});A.circulo(880,260,105,'#ffd95a',0);
 for(const[x,y,s,v]of[[200,330,.95,13],[800,560,.65,8]])A.grupo(mod(t*v+x-r*.04,1400)-160,y,s,0,()=>{c.fillStyle='#fff';c.beginPath();for(const[a,b,q]of[[-70,10,50],[0,-20,70],[75,10,52]]){c.moveTo(a+q,b);c.arc(a,b,q,0,7)}c.fill();c.fillRect(-75,5,150,57)});
 c.beginPath();c.moveTo(0,1920);for(let x=0;x<=1080;x+=30)c.lineTo(x,960+S((x+r*.12)/230+1)*45);c.lineTo(1080,1920);c.fillStyle='#a9e08c';c.fill();
 for(let i=0;i<3;i++){const x=mod(i*520+90-r*.25,1560)-240;A.caixa(x-16,930,32,130,8,'#a77a55',0);for(const[a,b,q]of[[0,850,92],[-62,905,62],[62,905,62]])A.circulo(x+a,b,q,'#6cc468',0);for(const[a,b]of[[-40,850],[35,820],[50,900],[-15,905]])A.circulo(x+a,b,13,'#ff8a6b',0)}
 // cerquinha
 for(const y of[1060,1130]){c.fillStyle='#fff6e6';c.fillRect(0,y,1080,26);c.fillStyle='#dcc8ae';c.fillRect(0,y+22,1080,5)}for(let i=0;i<13;i++){const x=mod(i*100-r*.5,1300)-110;A.poli([[x,1200],[x,1030],[x+25,1000],[x+50,1030],[x+50,1200]],'#fffaf0',6)}
 c.fillStyle='#79cf6b';c.fillRect(0,1190,1080,740);c.fillStyle='#ffe3b3';c.fillRect(0,1270,1080,440);A.linha([[-20,1270],[1100,1270]],'#e2c08d',9);A.linha([[-20,1710],[1100,1710]],'#e2c08d',9);
 for(let i=0;i<4;i++){const x=mod(i*430+250-r,1720)-300,y=[1325,1660,1345,1675][i];A.elipse(x,y,105,20,'#8ccbea',0);A.elipse(x-22,y-4,55,8,'#cdeefb',0)}
 for(let i=0;i<10;i++){const x=mod(i*271-r,1300)-100,y=1765+(i*97)%130;for(let k=0;k<5;k++)A.circulo(x+C(k*PI*.4)*13,y+S(k*PI*.4)*13,9,['#fff','#ffb3c7','#ffe27a'][i%3],0);A.circulo(x,y,8,'#ffb020',0)}}
// ---- desenhos simétricos (coração, estrela, flor); r = meia altura
const cora=(c,x,y,r)=>{c.beginPath();c.moveTo(x,y+r);c.bezierCurveTo(x-r*.35,y+r*.55,x-r*1.12,y+r*.2,x-r*1.08,y-r*.38);c.bezierCurveTo(x-r*1.02,y-r*1.05,x-r*.2,y-r*1.1,x,y-r*.45);c.bezierCurveTo(x+r*.2,y-r*1.1,x+r*1.02,y-r*1.05,x+r*1.08,y-r*.38);c.bezierCurveTo(x+r*1.12,y+r*.2,x+r*.35,y+r*.55,x,y+r);c.closePath()};
function des(A,q,x,y,r){const c=A.c;if(q==='cora'){cora(c,x,y,r);c.fillStyle='#f0425c';c.fill();c.strokeStyle=L;c.lineWidth=7;c.stroke()}else if(q==='estrela')A.estrela(x,y,r*1.2,'#2f9be0');else if(q==='estrelaA')A.estrela(x,y,r*1.2,'#ffe04a');else{for(let k=0;k<5;k++){const a=k*PI*.4-PI/2;A.circulo(x+C(a)*r*.62,y+S(a)*r*.62,r*.42,'#a66cf0',6)}A.circulo(x,y,r*.4,'#fff',6)}}
const forma=c=>{c.beginPath();c.moveTo(-56,-190);c.lineTo(62,-190);c.lineTo(62,0);c.lineTo(-88,0);c.quadraticCurveTo(-124,0,-122,-38);c.quadraticCurveTo(-116,-84,-56,-92);c.closePath()};
// bota: x,y = chão, no meio do cano
function bota(A,x,y,s,tipo,q='cora',o={}){const c=A.c,k=o.cor||'#ffc52e',k2=o.cor2||'#ef8f1f';A.grupo(x,y,[s*(tipo==='E'?1:-1),s],(o.rot||0),()=>{forma(c);c.fillStyle=k;c.fill();c.save();c.clip();c.fillStyle=k2;c.fillRect(-140,-24,220,30);A.elipse(-78,-62,26,11,'rgba(255,255,255,.6)',0,-.35);A.linha([[-38,-150],[-38,-110]],'rgba(255,255,255,.6)',11);des(A,q,62,-98,48);c.restore();forma(c);c.strokeStyle=L;c.lineWidth=9;c.lineJoin='round';c.stroke();A.linha([[-112,-24],[58,-24]],L,6);A.caixa(-66,-212,132,34,12,k2,9)})}
const vazia=(A,x,y,s,tipo,t)=>{const c=A.c;A.grupo(x,y,[s*(tipo==='E'?1:-1),s],0,()=>{forma(c);c.fillStyle='rgba(255,255,255,.55)';c.fill();c.setLineDash([22,18]);c.lineDashOffset=-t*20;c.strokeStyle=L;c.lineWidth=7;c.stroke();c.setLineDash([])})};
// ---- Jajá de botas. modo 1 = certas, -1 = trocadas; fase = passo; tira: ['E'|'D'] botas que ele já não usa
const BB=.9,ALT=118;
function calcado(A,x,y,s,o={}){const m=o.modo??1,am=o.am??0,tira=o.tira||[],alt=o.alt??ALT,p=o.pulo||0;A.grupo(x,y,s,o.giro||0,()=>{const{giro,...r}=o;A.personagem('jaja',0,0,1,{...r,andar:false,pulo:alt+p});
 const b=[-1,1].map(l=>{const tp=m>0===l<0?'E':'D',u=Math.max(0,S((o.fase||0)+(l>0?PI:0)));return[l*(m>0?62*BB:100)*(1+(o.abre||0)),-p-u*am,tp,l]});if((o.fase||0)%(2*PI)>PI)b.reverse();for(const[bx,by,tp,l]of b)if(!tira.includes(tp))bota(A,bx,by,BB,tp,'cora',{rot:(o.rotb||0)*l})})}
const pegada=(A,x,y,r,s=1)=>A.grupo(x,y,s,r,()=>{A.elipse(0,-10,15,20,'#d9b27a',0);A.elipse(0,20,11,11,'#d9b27a',0)});
const brilho=(A,x,y,r,t)=>{for(let i=0;i<8;i++){const a=i*PI/4+t*.6,q=r*(1+.12*S(t*6+i));A.linha([[x+C(a)*q,y+S(a)*q],[x+C(a)*(q+36),y+S(a)*(q+36)]],'#fff3a8',13)}};
const zoom=(A,fx,fy,tx,ty,z,fn)=>{const c=A.c;c.save();c.translate(tx,ty);c.scale(z,z);c.translate(-fx,-fy);fn();c.restore()};
const pisca=t=>1+S(t*5)*.03;
// três botas para escolher: só uma tem a outra metade do coração
const OP=[[205,'estrela'],[505,'flor'],[805,'cora']];
const cenas=[
// 1. gancho: ele sai andando todo torto
{quem:'jaja',fala:'Coloquei as botas sozinho! Vou passear!',min:3.5,sons:[['boing',.25],['boing',.75],['boing',1.25],['boing',1.75],['boing',2.25],['boing',2.75]],desenha(A,t,e){const k=t+.35;quintal(A,k);const x=lp(320,740,cl(t/Math.max(3.6,e.dur))),y=1530+S(k*2.2)*60,f=k*2*PI;for(let i=0;i<14;i++){const q=i*.25,u=k-.35;if(q<u){const X=lp(320,740,q/Math.max(3.6,e.dur));pegada(A,X+(i%2?28:-28),1550+S((q+.35)*2.2)*60,PI/2+(i%2?.7:-.7))}}
 calcado(A,x,y,1.08,{t:k,boca:e.boca,modo:-1,fase:f,am:46,giro:S(f)*.13,vira:true,olharX:-.7,braco:[-.3+S(f)*.5,-.3-S(f)*.5]})}},
// 2. anda em círculos em volta da moita
{quem:'jaja',fala:'Por que eu só ando em círculos?',min:4.4,sons:[['vup',.2],['boing',.9],['vup',1.7],['boing',2.4],['vup',3.2],['boing',3.7]],desenha(A,t,e){quintal(A,t+4);const w=2.1,a=-t*w+.4,cx=540,cy=1470,R=315,Q=120,k=i=>[cx+C(i)*R,cy+S(i)*Q];
 for(let i=0;i<34;i++){const q=.4-i*2*PI/34;if(q>a||t*w>2*PI){const[X,Y]=k(q),T=Math.atan2(-C(q)*Q,S(q)*R);pegada(A,X,Y+(i%2?12:-12),T+PI/2,.8+.2*S(q))}}
 const moita=()=>{A.elipse(cx,cy+4,150,24,'rgba(0,0,0,.12)',0);for(const pass of[0,1])for(const[b,d,r]of[[-85,-50,58],[85,-50,58],[-32,-92,66],[42,-88,64],[0,-45,64]])A.circulo(cx+b,cy+d,r,pass?'#58b85a':null,pass?0:18);for(const[b,d]of[[-80,-60],[-20,-110],[55,-95],[15,-45],[85,-45]])A.circulo(cx+b,cy+d,12,'#ff8fb0',5)};
 const[x,y]=k(a),s=.86+.16*S(a),f=t*2.2*PI,jj=()=>calcado(A,x,y,s,{t,boca:e.boca,modo:-1,fase:f,am:46,giro:S(f)*.12,vira:S(a)>0,olharX:-.8,emocao:t>1&&!e.falando?'surpreso':'feliz',braco:[-.2+S(f)*.5,-.2-S(f)*.5]});if(S(a)<0){jj();moita()}else{moita();jj()}}},
// 3. pergunta 1: de perto, as metades estão de costas uma para a outra
{quem:'narrador',fala:'O coração das botas está inteiro?',pausa:2.8,sons:[['vup',.2],['pop',1]],desenha(A,t,e){const k=su((t-.15)/.8);zoom(A,540,1530,540,lp(1530,1690,k),lp(1,1.5,k),()=>{quintal(A,t+9);calcado(A,540,1530,1.05,{t,modo:-1,olharY:1,braco:.5,giro:S(t*2)*.012})});if(!e.falando&&t>1)A.texto('INTEIRO?',540,370,165*pisca(t),'#ffd23f')}},
// 4. o Fubá explica
{quem:'fuba',fala:'Não! As metades estão separadas!',min:3.5,sons:[['boing',.3],['pop',1.2],['pop',1.8]],desenha(A,t,e){quintal(A,t+12);A.personagem('fuba',235,1500,.88,{t,boca:e.boca,olharX:.9,olharY:.7,braco:[.8,-.05+S(t*7)*.12]});calcado(A,745,1560,1.05,{t:t+1,modo:-1,olharX:-.1,olharY:1,emocao:t>1?'surpreso':'feliz',braco:t>1?-.5:.5,abre:t>1?.09*abs(S(t*5)):0})}},
// 5. tira as botas: elas pulam para o tapete, junto das outras
{quem:'jaja',fala:'Vou tirar as botas e tentar de novo!',min:3.8,sons:[['pop',1],['tum',1.65],['pop',1.9],['tum',2.55],['boing',2.7]],desenha(A,t,e){quintal(A,t+16);tapete(A,785,1600,260,95);bota(A,675,1545,.74,'D','estrela');bota(A,890,1545,.74,'D','flor');
 const a=cl((t-1)/.65),b=cl((t-1.9)/.65),x=325,y=1530,tr=[a>0&&'D',b>0&&'E'].filter(Boolean),alt=t<1.9?ALT:lp(ALT,0,A.quica((t-1.9)/.6)),luta=t>.3&&t<1.9;calcado(A,x,y,1.02,{t,boca:e.boca,modo:-1,tira:tr,alt,vira:true,olharX:-.4,olharY:.8,giro:luta?S(t*16)*.045:0,braco:luta?[.95,.95]:.4,emocao:t>2.8&&!e.falando?'rindo':'feliz'});
 const voa=(p,x0,x1,y1,tp)=>p>0&&bota(A,lp(x0,x1,p),lp(y,y1,p)-S(p*PI)*150,lp(.92,.74,p),tp,'cora',{rot:p*2*PI});voa(a,x-100,850,1665,'D');voa(b,x+100,690,1665,'E')}},
// 6. pergunta 2: achar o par
{quem:'narrador',fala:'Qual bota completa o coração?',pausa:2.7,sons:[['pop',.2],['pop',.5],['pop',.8],['pop',1.1]],desenha(A,t,e){quintal(A,t+20);tapete(A,540,1500,500,140);const q=A.quica((t-.05)/.5);bota(A,424,960,1.9*q,'E','cora');if(q>.9)vazia(A,424+124*1.9,960,1.9,'D',t);A.texto('?',690,790,150*pisca(t)*q,'#fff');
 OP.forEach(([x,k],i)=>{const u=A.quica((t-.4-i*.3)/.45),v=mod(t*1.1-i*.33,1);if(u>0)bota(A,x,1520-(t>1.6&&v<.3?S(v/.3*PI)*26:0),1.38*u,'D',k)});if(!e.falando&&t>1.3)A.texto('QUAL?',540,400,180*pisca(t),'#ffd23f')}},
// 7. o par
{quem:'fuba',fala:'Esta aqui! As duas formam um par!',min:3.6,sons:[['vup',.2],['plim',.95],['boing',1.2]],desenha(A,t,e){quintal(A,t+26);tapete(A,540,1500,500,140);const k=su((t-.2)/.75),j=k>=1,pu=j?1+.05*Math.exp(-(t-.95)*4)*C((t-.95)*18):1;if(j)brilho(A,542,770,300,t);OP.slice(0,2).forEach(([x,q],i)=>bota(A,x,1520,1.38*(1-su(t/.45))+.001,'D',q));
 bota(A,424,960,1.9*pu,'E','cora');if(!j)vazia(A,660,960,1.9,'D',t);bota(A,lp(805,424+124*1.9*pu,k),lp(1520,960,k)-S(k*PI)*60,lp(1.38,1.9*pu,k),'D','cora');
 A.personagem('fuba',540,1690+(1-su((t-.1)/.55))*760,.95,{t,boca:e.boca,olharY:-1,braco:j?[-1,-1]:[-.4,-.4],emocao:t>2.6&&!e.falando?'rindo':'feliz'});if(j)A.texto('É O PAR!',540,390,170*A.quica((t-.95)/.5),'#a8f07a')}},
// 8. pergunta 3: em qual pé?
{quem:'narrador',fala:'Esta bota fica em qual pé?',pausa:2.7,sons:[['pop',.2],['boing',.8]],desenha(A,t,e){banco(A,t+30,{olharY:1,olharX:S(t*1.6)*.7,boca:0},{olharX:.7,olharY:.6});const v=S(t*1.6)*.06;bota(A,540,1800+S(t*3)*8,1.2,'E','cora',{rot:v});for(const l of[-1,1])A.texto('?',540+l*140,1385,110*(1+S(t*5+l)*.08),'#fff');if(!e.falando&&t>1)A.texto('QUAL PÉ?',540,345,165*pisca(t),'#ffd23f')}},
// 9. resposta: o meio coração fica para dentro e fecha com o outro
{quem:'fuba',fala:'Neste aqui! O coração ficou inteiro!',min:4,sons:[['vup',.1],['pop',.75],['vup',.9],['plim',1.6]],desenha(A,t,e){const a=su((t-.1)/.65),b=su((t-.9)/.65),j=b>=1,s=1.2;banco(A,t+36,{olharY:j&&t>2.6?0:1,emocao:t>2?'rindo':'feliz',braco:j?-.6:.6},{boca:e.boca,olharX:.8,olharY:.6},j,t);
 bota(A,lp(540,540-62*s,a),lp(1800,1450,a),s,'E','cora');if(t>.5)bota(A,lp(1000,540+62*s,b),lp(1810,1450,b)-S(b*PI)*40,s,'D','cora');if(j)A.texto('INTEIRO!',540,345,175*A.quica((t-1.6)/.5),'#a8f07a')}},
// 10. anda reto
{quem:'jaja',fala:'Agora eu consigo andar bem retinho!',min:3.9,sons:[['tum',.25],['tum',.75],['tum',1.25],['tum',1.75],['tum',2.25],['tum',2.75],['tum',3.25]],desenha(A,t,e){const v=300,r=t*v;quintal(A,t+42,r);const f=t*2*PI;for(let i=-6;i<12;i++){const x=440+i*75-r;if(i*75<=r&&x>-60)pegada(A,x,1535+(i%2?17:-17),PI/2)}for(let i=0;i<9;i++){const x=mod(i*150-r,1350)-100;if(x>620)A.caixa(x,1528,70,12,6,'#fff6df',0)}
 calcado(A,440,1540,1.12,{t,boca:e.boca,fase:f,am:44,vira:true,olharX:-.8,giro:S(f)*.025,braco:[S(f)*.55,-S(f)*.55],emocao:'feliz'});if(t>.8)A.texto('RETINHO!',540,420,170*A.quica((t-.8)/.5),'#a8f07a')}},
// 11. a criança marcha junto
{quem:'narrador',fala:'Agora, marche junto com o Jajá!',pausa:2.7,sons:[1.8,2.3,2.8,3.3,3.8,4.3,4.8].map(x=>['tum',x]),desenha(A,t,e){quintal(A,t+46);const f=t*2*PI;A.personagem('fuba',245,1480,.8,{t:t*.7,andar:true,braco:[S(f)*.6,-S(f)*.6],olharX:e.falando?.6:0});calcado(A,690,1560,1.12,{t,fase:f,am:58,braco:[-.2+S(f)*.7,-.2-S(f)*.7],giro:S(f)*.03,emocao:e.falando?'feliz':'rindo'});if(!e.falando&&t>1)A.texto('MARCHE!',540,420,175*(1+.05*abs(S(f))),'#ffd23f')}},
// 12. a Pipa atrás da moita
{quem:'pipa',fala:'Eu também coloquei as minhas botas!',min:3.2,sons:[['pop',.2],['pop',1.6]],desenha(A,t,e){fim(A,t+50,-1,e)}},
{quem:'pipa',fala:'Elas ficam lindas nas minhas asas!',min:4.8,sons:[['vup',.15],['boing',.75],['boing',2.6],['plim',3.4]],desenha(A,t,e){fim(A,t+54,t,e)}}];
function tapete(A,x,y,rx,ry){A.elipse(x,y+10,rx,ry,'#e2b98a',0);A.elipse(x,y,rx,ry,'#7fd0d8',9);A.elipse(x,y,rx*.86,ry*.82,'#a9e6e6',0)}
// Jajá sentado no banquinho, com o contorno do coração esperando entre os pés
function banco(A,t,j,f,ok,u=0){quintal(A,t);const x=540,y=1450,s=1.32,c=A.c;A.personagem('fuba',135,1420,.56,{t:t+1,...f,braco:[.8,0]});A.elipse(x,y+6,300,34,'rgba(0,0,0,.14)',0);for(const l of[-1,1])A.caixa(x+l*225-22,y-170,44,172,10,'#a86a3c',9);A.caixa(x-275,y-208,550,48,18,'#c98a55',9);A.linha([[x-245,y-186],[x+245,y-186]],'#dfa873',7);
 A.grupo(x,y,s,0,()=>{A.personagem('jaja',0,0,1,{t,pulo:122,...j})});A.c.save();
 if(ok)brilho(A,x,y-98*1.2,245,t);else if(u<=.01){cora(c,x,y-98*1.2,58);c.fillStyle='rgba(255,255,255,.6)';c.fill();c.setLineDash([16,13]);c.strokeStyle=L;c.lineWidth=7;c.stroke()}c.restore()}
// final: ela pula de trás da moita com as botas nas asas
function fim(A,t,u,e){quintal(A,t);const x=540,s=.86,rev=u>=.2,k=cl((u-.2)/.6),ri=u>2.6,y=lp(1440,1590,k),p=S(k*PI)*230+(u>3.4?abs(S(u*6))*26:0);if(u>3.4)A.confete(t,34);
 const viu=u>.7;A.personagem('fuba',150,1400,.56,{t,olharX:.8,emocao:ri?'rindo':viu?'surpreso':'feliz',braco:ri?-.8:.7,pulo:ri?abs(S(u*7))*20:0});calcado(A,930,1420,.55,{t,vira:true,olharX:.8,emocao:ri?'rindo':viu?'surpreso':'feliz',braco:ri?-.8:.6,pulo:ri?abs(S(u*7+1))*30:0});
 const moita=()=>{const B=[[-250,-70,95],[250,-70,95],[-135,-130,100],[135,-130,100],[0,-120,112],[-120,-40,90],[120,-40,90],[0,-45,90]];A.elipse(x,1476,350,28,'rgba(0,0,0,.12)',0);for(const q of[0,1])for(const[a,b,r]of B)A.circulo(x+a,1470+b,r,q?'#58b85a':null,q?0:18);for(const[a,b]of[[-240,-90],[-130,-150],[-20,-90],[90,-160],[210,-80],[-170,-40],[130,-50],[20,-180]])A.circulo(x+a,1470+b,14,'#ff8fb0',5)};
 const a=rev?.18+S(u*7)*.16:.9,pipa=()=>{A.personagem('pipa',x,y,s,{t,boca:e.boca,braco:a,pulo:p,emocao:u>3?'rindo':'feliz',olharX:u<0?S(t*2)*.4:0});if(rev)A.grupo(x,y-p,s,0,()=>{for(const l of[-1,1])A.grupo(0,0,[l,1],0,()=>bota(A,120+C(a)*222,-250+S(a)*222,.76,'E','estrelaA',{rot:a-PI/2,cor:'#5b9df0',cor2:'#3f6fd0'}))})};
 if(k<.5){pipa();moita()}else{moita();pipa()}
 if(u>3.4)A.texto('FIM!',540,420,210*A.quica((u-3.4)/.6),'#ffd23f')}
module.exports={titulo:'As botas trocadas do Jajá 🥾',
descricao:'O Jajá calçou as botas nos pés trocados e só anda torto, em círculos! Ajude a achar o par e o lado certo: o coração só fica inteiro quando cada bota está no pé dela. E a Pipa? Ela inventou outro jeito de usar botas.\n#desenhoinfantil #aprenderbrincando #turmadofubá',
capa:{texto:'TROCOU!',t:1.35},musica:{bpm:120,tom:62,melodia:[0,null,4,null,7,4,null,2,5,null,9,null,7,null,4,null,2,null,5,null,9,7,null,5,4,2,-1,2,0,null,null,null],baixo:[0,7,5,7,2,7,0,0]},cenas};
