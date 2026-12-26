// A Sementinha do Fubá: ele planta, rega e espera. Só vê folhinhas... porque a cenoura cresceu para baixo da terra!
const L='#3b2a3f',PI=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const mix=(a,b,p)=>{const f=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),x=f(a),y=f(b);return'rgb('+x.map((v,i)=>Math.round(v+(y[i]-v)*p))+')'};
// céu com dia e noite (d em dias: 0 = meio-dia, .5 = meia-noite) e morros ligados ao chão gy
function ceu(A,t,gy,d=0){const c=A.c,n=A.suave((.5-cos(d*2*PI)*.5-.25)/.5),g=c.createLinearGradient(0,0,0,gy);g.addColorStop(0,mix('#8edcff','#2f2a70',n));g.addColorStop(1,mix('#e6fbff','#7a68c4',n));c.fillStyle=g;c.fillRect(0,0,1080,1920);
 for(let i=0;i<26;i++){c.globalAlpha=n*(.65+.3*sin(t*1.5+i));A.circulo((i*233)%1080,(i*149)%900,4+i%4,'#fff6c9',0)}c.globalAlpha=1;
 const a=d*2*PI,P=[540,1150],R=930,ps=[P[0]+sin(a+.37)*R,P[1]-cos(a+.37)*R],pl=[P[0]-sin(a+.37)*R,P[1]+cos(a+.37)*R];
 A.grupo(ps[0],ps[1],1,t*.15,()=>{for(let i=0;i<12;i++){c.rotate(PI/6);A.caixa(-11,125,22,50,11,'#ffc93c',0)}});A.circulo(ps[0],ps[1],105,'#ffd95a',0);
 if(d){A.circulo(pl[0],pl[1],95,'#fff1b8',0);A.circulo(pl[0]-30,pl[1]-20,16,'#f0dc94',0);A.circulo(pl[0]+28,pl[1]+26,22,'#f0dc94',0)}
 for(const[x,y,s]of[[200,330,1],[780,540,.7]])A.grupo((t*14*s+x)%1400-160,y,s,0,()=>{c.fillStyle=mix('#ffffff','#8f86d6',n);c.beginPath();c.arc(-70,10,50,0,7);c.arc(0,-20,70,0,7);c.arc(75,10,52,0,7);c.fill();c.fillRect(-75,5,150,57)});
 for(const[y,h,k,q,f]of[[gy-210,55,'#a5e08a','#4b7f7a',1],[gy-80,34,'#8fd97f','#3d6b5c',3]]){c.beginPath();c.moveTo(0,1920);for(let x=0;x<=1080;x+=30)c.lineTo(x,y+sin(x/250+f)*h);c.lineTo(1080,1920);c.fillStyle=mix(k,q,n);c.fill()}return n}
// terra em corte a partir de gy
function terra(A,gy){const c=A.c;c.fillStyle='#a56b3f';c.fillRect(0,gy,1080,4000);const faixa=(y,k,f)=>{c.beginPath();c.moveTo(0,6000);for(let x=0;x<=1080;x+=30)c.lineTo(x,y+sin(x/170+f)*24);c.lineTo(1080,6000);c.fillStyle=k;c.fill()};faixa(gy+330,'#925a34',1);faixa(gy+760,'#7f4b2b',2.5);
 for(let i=0;i<34;i++){const x=(i*211+60)%1080,y=gy+110+(i*173)%1450;if(abs(x-540)<190)continue;A.elipse(x,y,16+i%4*7,11+i%3*5,['#c98f60','#b57a4c','#d9ab7e'][i%3],0,i*.6)}
 c.beginPath();c.moveTo(-20,gy-14);c.lineTo(1100,gy-14);c.lineTo(1100,gy+38);for(let x=1100;x>-60;x-=72)c.quadraticCurveTo(x-36,gy+92,x-72,gy+38);c.closePath();c.fillStyle='#6cc65f';c.fill();c.strokeStyle=L;c.lineWidth=9;c.stroke()}
// gramado sem corte, com um montinho de terra
function gramado(A,gy,mx,n=0){const c=A.c;c.fillStyle=mix('#79cf6b','#3b7560',n);c.fillRect(0,gy-20,1080,2000);for(let i=0;i<9;i++){const x=(i*389+120)%1080,y=gy+150+(i*97)%330;for(let k=0;k<5;k++)A.circulo(x+cos(k*1.257)*14,y+sin(k*1.257)*14,10,mix(['#ffffff','#ffb3c7','#ffe27a'][i%3],'#7a78b8',n*.7),0);A.circulo(x,y,9,'#ffb020',0)}monte(A,mx,gy,1.1)}
function monte(A,x,y,s=1){A.grupo(x,y,s,0,()=>{const c=A.c;c.beginPath();c.moveTo(-125,14);c.quadraticCurveTo(-90,-58,0,-60);c.quadraticCurveTo(90,-58,125,14);c.quadraticCurveTo(0,34,-125,14);c.closePath();c.fillStyle='#a56b3f';c.fill();c.strokeStyle=L;c.lineWidth=9;c.lineJoin='round';c.stroke();for(const[a,b]of[[-50,-14],[10,-34],[52,-8]])A.elipse(a,b,12,7,'#c98f60',0)})}
function semente(A,x,y,s,rot=0,o={}){A.grupo(x,y,s,rot,()=>{const c=A.c;c.beginPath();c.moveTo(0,-88);c.bezierCurveTo(78,-40,74,72,0,78);c.bezierCurveTo(-74,72,-78,-40,0,-88);c.closePath();c.fillStyle='#e2a95c';c.fill();c.strokeStyle=L;c.lineWidth=10;c.lineJoin='round';c.stroke();A.linha([[-34,-26],[-30,-44]],'#f8d9a0',9);
 for(const q of[-23,23]){if(o.rindo||o.t%3<.13){c.beginPath();c.arc(q,6,12,PI,2*PI);c.strokeStyle=L;c.lineWidth=7;c.lineCap='round';c.stroke()}else{A.circulo(q,0,12,L,0);A.circulo(q-4,-4,4,'#fff',0)}}A.elipse(-40,22,10,7,'#ff9d9d',0);A.elipse(40,22,10,7,'#ff9d9d',0);c.beginPath();c.arc(0,18,13,.3,PI-.3);c.strokeStyle=L;c.lineWidth=7;c.lineCap='round';c.stroke()})}
// folha de cenoura: talo curvo com folhinhas
function rama(A,h,ang,cor){const c=A.c;A.grupo(0,0,1,ang,()=>{A.linha([[0,0],[0,-h]],L,22);for(let i=0;i<5;i++){const y=-h*(.38+i*.14),r=h*.2*(1-i*.13);for(const q of[-1,1])A.elipse(q*r*.8,y-r*.35,r*.85,r*.42,cor,7,-q*.6)}A.elipse(0,-h-h*.06,h*.1,h*.17,cor,7);A.linha([[0,0],[0,-h]],cor,10)})}
const folhas=(A,x,y,s,t,n=5,vento=.05)=>A.grupo(x,y,s,sin(t*2)*vento,()=>{const v=[[-.75,170],[.75,170],[-.38,225],[.38,225],[0,265]];(n===2?[[-.45,150],[.45,150]]:v).forEach(([a,h],i)=>rama(A,h,a+sin(t*2.4+i)*vento*.8,i%2?'#4fb257':'#62c65f'))});
// cenoura: topo em y=0, ponta em y=h
function cenoura(A,x,y,h,w,rot=0,o={}){A.grupo(x,y,1,rot,()=>{const c=A.c;c.beginPath();c.moveTo(0,-6);c.bezierCurveTo(w*.34,-26,w*.56,h*.03,w*.5,h*.16);c.bezierCurveTo(w*.42,h*.5,w*.2,h*.88,0,h);c.bezierCurveTo(-w*.2,h*.88,-w*.42,h*.5,-w*.5,h*.16);c.bezierCurveTo(-w*.56,h*.03,-w*.34,-26,0,-6);c.closePath();c.fillStyle='#ff8d2f';c.fill();c.save();c.clip();
 A.elipse(-w*.27,h*.24,w*.07,h*.13,'#ffb469',0,.05);for(const[k,q,l]of[[.14,1,.3],[.27,-1,.26],[.38,1,.34],[.5,-1,.3],[.62,1,.3],[.74,-1,.25],[.84,1,.3]]){const m=w*.52*(1-k*.86);A.linha([[q*m*1.1,h*k],[q*m*(1.1-l*3.2),h*k+w*.03]],'#dd6a17',Math.max(6,w*.035))}c.restore();
 c.beginPath();c.moveTo(0,-6);c.bezierCurveTo(w*.34,-26,w*.56,h*.03,w*.5,h*.16);c.bezierCurveTo(w*.42,h*.5,w*.2,h*.88,0,h);c.bezierCurveTo(-w*.2,h*.88,-w*.42,h*.5,-w*.5,h*.16);c.bezierCurveTo(-w*.56,h*.03,-w*.34,-26,0,-6);c.closePath();c.strokeStyle=L;c.lineWidth=11;c.lineJoin='round';c.stroke()})}
// minhoca simpática; sai do chão por y (use recorte por fora)
function minhoca(A,x,y,h,o={}){const c=A.c,t=o.t||0,k=o.curva||0,tx=x+k*90,ty=y-h;const tr=()=>{c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x-28*sin(t*5),y-h*.4,x+28*sin(t*5),y-h*.7,tx,ty)};c.lineCap='round';tr();c.strokeStyle=L;c.lineWidth=74;c.stroke();tr();c.strokeStyle='#ff9db4';c.lineWidth=56;c.stroke();
 A.circulo(tx,ty-8,47,'#ff9db4',9);c.beginPath();c.ellipse(tx,ty+30,30,26,0,0,7);c.fillStyle='#ff9db4';c.fill();const oy=o.olharY||0,ox=o.olharX||0;
 for(const q of[-19,19]){if(o.rindo){c.beginPath();c.arc(tx+q,ty-12,12,PI,2*PI);c.strokeStyle=L;c.lineWidth=7;c.stroke()}else{A.circulo(tx+q,ty-16,17,'#fff',6);A.circulo(tx+q+ox*6,ty-16+oy*7,9,L,0)}}c.beginPath();c.arc(tx,ty+6,14,.25,PI-.25);c.strokeStyle=L;c.lineWidth=7;c.stroke()}
const recorte=(A,gy,fn)=>{A.c.save();A.c.beginPath();A.c.rect(-200,-600,1500,gy+600);A.c.clip();fn();A.c.restore()};
function regador(A,x,y,s,rot){A.grupo(x,y,s,rot,()=>{const c=A.c;c.beginPath();c.ellipse(115,0,62,72,0,0,7);c.strokeStyle=L;c.lineWidth=36;c.stroke();c.strokeStyle='#3aa7dd';c.lineWidth=18;c.stroke();A.poli([[-60,45],[-190,-60],[-170,-86],[-60,-10]],'#3aa7dd',10);A.grupo(-186,-78,1,-.85,()=>A.caixa(-52,-22,104,30,12,'#ffd23f',9));A.caixa(-90,-85,190,175,30,'#4fc0f2',10);A.caixa(-104,-100,218,34,15,'#3aa7dd',9);A.estrela(5,12,38,'#ffd23f')})}
function lupa(A,x,y,s,rot){A.grupo(x,y,s,rot,()=>{A.caixa(-13,70,26,120,12,'#e4574c',9);A.circulo(0,0,78,'rgba(214,243,255,.55)',24);A.circulo(0,0,78,null,9);A.c.beginPath();A.c.arc(0,0,78,0,7);A.c.strokeStyle='#ffd23f';A.c.lineWidth=13;A.c.stroke();A.linha([[-34,-26],[-14,-44]],'#fff',11)})}
const pul=(t,saltos)=>{for(const[a,d,h]of saltos)if(t>=a&&t<a+d)return h*4*((t-a)/d)*(1-(t-a)/d);return 0};
const cenas=[
// 1. gancho: a sementinha quica na laranja, no focinho e fica nas mãos
{quem:'fuba',fala:'Olha só que sementinha pequena!',min:3.6,pausa:.9,sons:[['vup',0],['boing',.55],['boing',1.25],['pop',1.85],['plim',2.1]],desenha(A,t,e){ceu(A,t,1480);gramado(A,1480,2000);const s=1.5,X=540,Y=1690,p=[[1000,-120],[545,Y-655*s],[540,Y-428*s],[540,Y-205*s]],T=[0,.55,1.25,1.85];let x=p[3][0],y=p[3][1];for(let i=0;i<3;i++)if(t<T[i+1]&&t>=T[i]){const k=(t-T[i])/(T[i+1]-T[i]);x=A.lerp(p[i][0],p[i+1][0],k);y=A.lerp(p[i][1],p[i+1][1],i?k:k*k)-(i?sin(k*PI)*170:0)}
 const ok=t>1.85,b1=t>.55&&t<.8;A.personagem('fuba',X,Y,s*(b1?.985:1),{t:t+.4,boca:ok?e.boca:e.boca*.6,braco:ok?[.45,.45]:[.1,.1],olharX:cl((x-X)/300,-1,1),olharY:ok?.9:cl((y-(Y-470*s))/300,-1,1),emocao:t<1.85?'surpreso':'feliz'});
 semente(A,x,y+(ok?sin(t*4)*6:0),.72,ok?sin(t*4)*.1:t*7,{t,rindo:ok});if(ok)for(let i=0;i<4;i++)A.estrela(x+cos(t*1.5+i*1.57)*130,y+sin(t*1.5+i*1.57)*110,20+6*sin(t*6+i),'#ffd23f',t)}},
// 2. planta: a terra aparece em corte
{quem:'fuba',fala:'Vou plantar a sementinha aqui!',min:3.7,pausa:1,sons:[['vup',1],['pop',1.6],['tum',2.3],['tum',2.75],['tum',3.2]],desenha(A,t,e){const gy=1100,c=A.c;ceu(A,t,gy);terra(A,gy);const f=cl((t-2)/.5);
 c.beginPath();c.moveTo(455,gy-20);c.bezierCurveTo(470,gy+150,480,gy+265,540,gy+268);c.bezierCurveTo(600,gy+265,610,gy+150,625,gy-20);c.closePath();c.fillStyle='#6b3f25';c.fill();c.save();c.clip();c.fillStyle='#b67a4b';c.fillRect(400,gy+290-f*330,300,500);c.restore();if(f<1){c.beginPath();c.moveTo(455,gy-16);c.bezierCurveTo(470,gy+150,480,gy+265,540,gy+268);c.bezierCurveTo(600,gy+265,610,gy+150,625,gy-16);c.strokeStyle=L;c.lineWidth=9;c.stroke()}
 const k=cl((t-1)/.6),mx=A.lerp(395,540,k),my=A.lerp(gy-230,gy+195,k*k)-sin(k*PI)*130;if(f>0)monte(A,540,gy-10,A.quica(f)*.95+.01);
 const pt=t>2.2?abs(sin((t-2.3)*PI/.45)):0;A.personagem('fuba',300,gy+8,.95,{t,boca:e.boca,olharX:.6,olharY:.8,braco:[.6,t<1?-.1:t>2.2?.1+pt*.5:.2],giro:t>2.2?.1*pt:0});semente(A,mx,my,.5,k*2*PI*(k<1?1:0)+(k<1?0:sin(t*3)*.06),{t,rindo:t>2.2})}},
// 3. rega: a água desce pela terra até a semente
{quem:'fuba',fala:'Agora, um pouco de água!',min:3.6,pausa:1.1,sons:[['vup',.2],['pop',1.1],['pop',1.6],['pop',2.1],['plim',2.6]],desenha(A,t,e){const gy=1100,c=A.c;ceu(A,t,gy);terra(A,gy);const m=A.suave((t-.8)/1.6);c.save();c.globalAlpha=m*.55;A.elipse(540,gy+190,170,170,'#6b3f25',0);c.restore();monte(A,540,gy-10,.95);const inc=-.42*A.suave((t-.3)/.5),px=775,py=gy-205;
 if(t>.75&&t<3.7)for(let i=0;i<12;i++){const q=(t*1.5+i/12)%1;const x=A.lerp(596,540+((i*37)%90-45),q),y=A.lerp(py-20,gy-55,q*q);A.elipse(x,y,9,15,'#4fc0f2',5)}
 if(t>1.2)for(let i=0;i<8;i++){const q=(t*.8+i/8)%1;c.globalAlpha=sin(q*PI);A.elipse(540+((i*53)%150-75)*(1-q*.7),gy+20+q*140,10,16,'#7fd8ff',4);c.globalAlpha=1}
 const g=t>2.4?1+.12*sin(cl((t-2.4)/.6)*PI):1;semente(A,540,gy+195,.5*g*(1+.12*cl((t-2.4)/.6)),sin(t*5)*.1,{t,rindo:t>1.6});
 A.personagem('fuba',915,gy+8,.9,{t,boca:e.boca,vira:true,olharX:.7,olharY:.5,braco:[1.25,-.15]});regador(A,px,py,.8,inc);if(t>1.1)A.texto('ÁGUA!',420,440,180*A.quica((t-1.1)/.6),'#7fd8ff')}},
// 4. espera: dias e noites
{quem:'narrador',fala:'O Fubá esperou, esperou, esperou.',min:4.8,pausa:.8,sons:[['pop',.2]],desenha(A,t,e){const gy=1480,d=2*A.suave(t/4.6),n=ceu(A,t,gy,d);gramado(A,gy,770,n);const so=n>.5;A.personagem('fuba',340,gy+60,1.05,{t:t*.8,emocao:so?'dormindo':'feliz',olharX:.8,olharY:.4,braco:.7,giro:so?-.07+sin(t*2)*.03:sin(t*2)*.03});
 if(so)for(let i=0;i<3;i++){const q=(t*.7+i/3)%1;A.c.globalAlpha=sin(q*PI);A.texto('z',500+q*90,820-q*230,70+q*60,'#d9d2ff');A.c.globalAlpha=1}}},
// 5. nasceram duas folhinhas
{quem:'fuba',fala:'Olha! Nasceram duas folhinhas!',min:3.5,pausa:.45,sons:[['pop',.2],['plim',.4],['boing',1.2]],desenha(A,t,e){const gy=1480;ceu(A,t,gy);gramado(A,gy,740);const k=A.quica((t-.15)/.7);recorte(A,gy-40,()=>folhas(A,740,gy-50,.01+1.15*k,t,2));A.personagem('fuba',330,gy+60,1.1,{t,boca:e.boca,emocao:t<.8?'surpreso':'feliz',olharX:.8,olharY:.6,braco:-.9+sin(t*8)*.2,pulo:abs(sin(t*4.5))*55})}},
// 6. só folhinha
{quem:'fuba',fala:'Mas só tem folhinha aqui!',min:3.8,pausa:1.4,sons:[['vup',.1],['pop',1.6],['boing',2.9]],desenha(A,t,e){const gy=1480;ceu(A,t,gy);const lado=t<1.9?0:A.suave((t-1.9)/.7),fx=A.lerp(190,895,lado),an=t>1.9&&t<2.6;gramado(A,gy,540);A.personagem('fuba',fx,gy-30,1,{t,boca:e.boca,andar:an,vira:lado>.5,olharX:.8,olharY:.6,emocao:t>3?'triste':'feliz',braco:[1.2,.05]});folhas(A,540,gy-50,A.lerp(1.1,1.2,A.quica(t/.6)),t,5,.05);const v=lado>.5?-1:1;lupa(A,fx+v*195,gy-265,.8,v*-.25+sin(t*4)*.08)}},
// 7. a minhoca aponta para baixo
{quem:'narrador',fala:'A minhoca sabe de um segredo!',min:3.9,pausa:1.4,sons:[['pop',.3],['boing',1.6],['boing',2.4],['boing',3.2]],desenha(A,t,e){const gy=1480;ceu(A,t,gy);gramado(A,gy,560);A.personagem('fuba',235,gy-20,.98,{t,emocao:t>.4&&t<1.3?'surpreso':'feliz',olharX:1,olharY:.6,braco:[.6,t>1.6?-.5:.4],giro:t>1.6?-.05:0});folhas(A,560,gy-50,1.25,t,5);
 const s=A.quica((t-.25)/.6),dz=t>1.5&&t<3.9?abs(sin((t-1.5)*PI/.8)):0,mx=880,my=gy+70;recorte(A,my,()=>minhoca(A,mx,my+50,s*(320-dz*120)+.1,{t,olharY:dz>.2?1:0,olharX:-.4,curva:0}));A.elipse(mx,my,95,24,'#a56b3f',9);A.elipse(mx,my-3,60,10,'#6b3f25',0);recorte(A,my-1,()=>minhoca(A,mx,my+50,s*(320-dz*120)+.1,{t,olharY:dz>.2?1:0,olharX:-.4,curva:0}));
 if(t>1.5)for(const x of[770,990])A.grupo(x,gy-150+dz*60,1,0,()=>A.poli([[-22,-80],[22,-80],[22,-10],[52,-10],[0,55],[-52,-10],[-22,-10]],'#ffd23f',9))}},
// 8. pergunta com a terra escondendo a resposta
{quem:'narrador',fala:'O que será que cresceu embaixo da terra?',pausa:3.2,sons:[['pop',.2]],desenha(A,t,e){misterio(A,t);if(!e.falando&&t>1)A.texto('O QUE É?',540,400,170*(1+sin(t*5)*.03),'#ffd23f')}},
// 9. dica
{quem:'narrador',fala:'É comprida, laranja e crocante!',pausa:2.6,sons:[['plim',.1]],desenha(A,t,e){misterio(A,t+9,1);if(!e.falando&&t>1)A.texto('JÁ SABE?',540,400,170*(1+sin(t*5)*.03),'#ffd23f')}},
// 10. a câmera desce: é uma cenoura
{quem:'narrador',fala:'É uma cenoura! Uma cenoura enorme!',min:4.2,pausa:.7,sons:[['vup',.1],['plim',.9],['boing',2.5]],desenha(A,t,e){const gy=A.lerp(1130,640,A.suave(t/1.7));ceu(A,t,gy);terra(A,gy);A.personagem('fuba',215,gy+8,.55,{t,emocao:'surpreso',olharX:.6,olharY:1,braco:-.7});folhas(A,540,gy-4,.95,t,5);cenoura(A,540,gy+4,1010,390);
 if(t>1.2){const s=A.quica((t-1.2)/.6);A.grupo(870,gy+640,s,0,()=>{A.elipse(0,0,140,170,'#6b3f25',9);minhoca(A,0,115,175,{t,rindo:true})})}}},
// 11. todos puxam
{quem:'fuba',fala:'Vamos puxar! Um, dois, três!',min:5.6,pausa:2.1,sons:[['pop',.2],['vup',3.2],['vup',4],['vup',4.8]],desenha(A,t,e){const gy=900,z=t<3?0:abs(sin((t-3)*PI/.8)),sobe=t<3?0:cl((t-3)/2.6)*70+z*22;ceu(A,t,gy);terra(A,gy);cenoura(A,250,gy+4-sobe,860,330,z*.02);folhas(A,250,gy-4-sobe,.72,t,5,.03);A.c.fillStyle='#6cc65f';
 const g=.05+z*.13;[['pipa',905,.62],['jaja',690,.62],['fuba',465,.68]].forEach(([n,x,s],i)=>A.personagem(n,x+z*20,gy+14,s,{t:t+i*.3,boca:n==='fuba'?e.boca:0,vira:true,giro:g,olharX:n==='fuba'&&t<3?-.2:.8,braco:[.5,.02],emocao:t<3?'feliz':z>.4&&n!=='fuba'?'rindo':'feliz'}));
 if(t>3)A.texto('PUXA!',540,400,180*(1+z*.1),'#ffd23f')}},
// 12. sai da terra: é maior que todo mundo
{quem:'pipa',fala:'Nossa! Ela é maior que a gente!',min:3.9,pausa:.6,sons:[['boing',0],['vup',.15],['tum',.95],['plim',1.2]],desenha(A,t,e){const gy=1480;ceu(A,t,gy);gramado(A,gy,2000);if(t>1)A.confete(t,30);const k=cl(t/.95),q=t-.95,w=q>0?sin(q*14)*.05*Math.exp(-q*2.4):0;const y=gy+60+500*(1-k)-sin(k*PI)*560;
 recorte(A,gy+62,()=>A.grupo(540,y,1,w,()=>{folhas(A,0,-838,.7,t,5);cenoura(A,0,-840,900,350)}));monte(A,540,gy+72,.95);
 [['fuba',165,.72],['pipa',905,.72]].forEach(([n,x,s],i)=>A.personagem(n,x,gy+70,s,{t:t+i,boca:n==='pipa'?e.boca:0,vira:n==='pipa',olharX:n==='pipa'?.5:.7,olharY:-1,emocao:n==='fuba'?'surpreso':'feliz',braco:-.7+sin(t*7+i)*.15,pulo:q>0&&q<.4?70*sin(q/.4*PI):0}));A.personagem('jaja',385,gy+285,.72,{t,olharX:.4,olharY:-1,emocao:t>2.6?'rindo':'surpreso',braco:-.6,pulo:q>0&&q<.4?70*sin(q/.4*PI):0})}},
// 13. fecho
{quem:'fuba',fala:'Ela cresceu escondida embaixo da terra!',min:5,pausa:2,sons:[['pop',.3],['pop',1.2],['boing',3.1],['plim',3.4]],desenha(A,t,e){const gy=1480;ceu(A,t,gy);gramado(A,gy,2000);const f=t>3;if(f)A.confete(t,34);const n=(t>.9)+(t>1.8)+(t>2.7);
 [['jaja',195,.82,0],['pipa',885,.82,0],['fuba',540,1,70]].forEach(([nm,x,s,d],i)=>{const m=[.9,1.8,2.7].some(q=>t>q&&t<q+.22);A.personagem(nm,x,gy+30+d,s,{t:t+i,vira:nm==='pipa',boca:nm==='fuba'?e.boca:m?.7:0,emocao:nm==='fuba'&&!f?'feliz':t>1?'rindo':'feliz',braco:[.3,.3],pulo:f?abs(sin(t*6+i))*30:0});rodela(A,x,gy+30+d-180*s-(f?abs(sin(t*6+i))*30:0),95*s,n)});
 const s=A.quica((t-3)/.6),mx=720,my=gy+290;if(s>0){recorte(A,my,()=>{minhoca(A,mx,my+50,s*230+.1,{t,rindo:true});A.grupo(mx,my+50-s*230-52,1,sin(t*4)*.1,()=>{A.elipse(0,0,62,20,'#ff8d2f',8);A.elipse(0,-3,34,9,'#ffb469',0)})});A.elipse(mx,my,95,22,'#a56b3f',9)}
 if(f)A.texto('FIM!',540,420,200*A.quica((t-3.1)/.6),'#ffd23f')}}];
// rodela de cenoura com n mordidas
function rodela(A,x,y,r,n){const c=A.c;c.save();for(const a of[-.5,-1.6,-2.7].slice(0,n)){c.beginPath();c.rect(x-300,y-300,600,600);c.moveTo(x+cos(a)*r+r*.42,y+sin(a)*r);c.arc(x+cos(a)*r,y+sin(a)*r,r*.42,0,7);c.clip('evenodd')}A.circulo(x,y,r,'#ff8d2f',9);A.circulo(x,y,r*.55,'#ffb469',0);for(let i=0;i<8;i++){const a=i*PI/4;A.linha([[x+cos(a)*r*.6,y+sin(a)*r*.6],[x+cos(a)*r*.8,y+sin(a)*r*.8]],'#dd6a17',6)}c.restore()}
// folhas em cima, terra em corte com um ? no lugar da resposta
function misterio(A,t,dica){const gy=1130;ceu(A,t,gy);terra(A,gy);A.personagem('fuba',215,gy+8,.75,{t,olharX:.5,olharY:.9,braco:[.6,-.4+sin(t*3)*.15],emocao:'feliz'});folhas(A,540,gy-4,.95,t,5);const p=1+sin(t*3)*.05;A.c.save();A.c.globalAlpha=.92;A.elipse(540,gy+370,185*p,235*p,'#5a341f',10);A.c.restore();A.texto('?',540,gy+385,300*p,'#ffd23f');
 A.grupo(870,gy+440,1,0,()=>{A.elipse(0,0,125,150,'#6b3f25',9);minhoca(A,0,105,155,{t,olharX:-1,rindo:!!dica})})}
module.exports={titulo:'A Sementinha do Fubá: O Que Cresceu? 🌱',
descricao:'O Fubá plantou, regou e esperou, mas só apareceram folhinhas. Cadê o resto da planta? A minhoca sabe o segredo! Tente adivinhar o que cresceu escondido embaixo da terra.\n#desenhoinfantil #plantinha #natureza',
capa:{texto:'O QUE É?',t:29.4},musica:{bpm:108,tom:65,melodia:[0,null,4,7,9,null,7,null,5,null,4,2,4,null,null,null,2,null,5,9,7,null,5,null,4,null,2,-1,0,null,null,null],baixo:[0,0,5,0,7,7,0,0]},cenas};
