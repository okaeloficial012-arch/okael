// A Pipa da Pipa: a pipa de brinquedo não sobe porque falta vento. Todos sopram e o vento chega.
const L='#3b2a3f',PI=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,p)=>a+(b-a)*p,sv=p=>{p=cl(p);return p*p*(3-2*p)};
const via=(t,ps)=>{if(t<=ps[0][0])return ps[0].slice(1);for(let i=1;i<ps.length;i++)if(t<ps[i][0]){const a=ps[i-1],b=ps[i],q=sv((t-a[0])/(b[0]-a[0]));return a.slice(1).map((v,k)=>lp(v,b[k+1],q))}return ps.at(-1).slice(1)};
const CH=1600;
// pipa de brinquedo: losango de papel com rosto. Origem no meio; ponta de baixo em y=175. cauda: [dx,dy] direção da rabiola
function brinquedo(A,x,y,s,rot,o={}){const c=A.c,t=o.t||0,emo=o.emo||'feliz',[dx,dy]=o.cauda||[0,1],on=o.onda??14;
 const px=x-sin(rot)*170*s,py=y+cos(rot)*170*s,n=o.lacos||4,comp=(o.comp||330)*s,pt=k=>{const w=sin(k*9-t*6)*on*Math.min(1,k*3)*s;return[px+dx*comp*k-dy*w,py+dy*comp*k+dx*w]};
 const ls=[];for(let i=0;i<=24;i++)ls.push(pt(i/24));A.linha(ls,L,9);
 for(let i=1;i<=n;i++){const k=i/n,[a,b]=pt(k),an=Math.atan2(dy,dx)+PI/2+sin(t*5+i)*.12*(on>4?1:.2),cor=['#ff5d73','#3ec1f3','#ffd23f','#6bd66b'][i%4];A.grupo(a,b,s,an,()=>{A.poli([[0,0],[-44,-24],[-44,24]],cor,8);A.poli([[0,0],[44,-24],[44,24]],cor,8);A.circulo(0,0,10,cor,6)})}
 A.grupo(x,y,s,rot,()=>{const T=[0,-175],R=[140,-25],B=[0,175],E=[-140,-25],M=[0,-25];
  A.poli([T,R,B,E],'#ff5d73',22);A.poli([T,R,M],'#ffd23f',0);A.poli([T,E,M],'#ff7d8f',0);A.poli([E,B,M],'#3ec1f3',0);A.poli([R,B,M],'#7ddc6f',0);
  A.linha([T,B],'rgba(59,42,63,.3)',6);A.linha([E,R],'rgba(59,42,63,.3)',6);A.poli([T,R,B,E],null,10);
  A.elipse(0,5,84,70,'#fff6e0',8);const ox=(o.olharX||0)*8,oy=(o.olharY||0)*8;
  for(const q of[-32,32]){if(emo==='rindo'||emo==='sono'||t%3.7<.13){c.beginPath();emo==='rindo'?c.arc(q,2,16,PI,2*PI):c.arc(q,-10,16,0,PI);c.strokeStyle=L;c.lineWidth=8;c.lineCap='round';c.stroke()}else{A.circulo(q,-8,21,'#fff',6);A.circulo(q+ox,-8+oy,12,L,0);A.circulo(q+ox-4,-13+oy,4.5,'#fff',0)}}
  A.elipse(-58,20,13,9,'#ff9fb4',0);A.elipse(58,20,13,9,'#ff9fb4',0);
  c.beginPath();if(emo==='rindo'){c.moveTo(-20,24);c.quadraticCurveTo(0,30,20,24);c.quadraticCurveTo(18,54,0,54);c.quadraticCurveTo(-18,54,-20,24);c.fillStyle='#a3324a';c.fill()}else if(emo==='sono')c.ellipse(0,36,9,11,0,0,2*PI);else c.arc(0,20,17,PI*.12,PI*.88);c.strokeStyle=L;c.lineWidth=7;c.stroke()})}
// linha comum de algodão, com barriga, do carretel até a pipa
function fio(A,a,b,barriga=60){const c=A.c;for(const[k,w]of[[L,9],['#fff',4]]){c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2+barriga,b[0],b[1]);c.strokeStyle=k;c.lineWidth=w;c.lineCap='round';c.stroke()}}
function carretel(A,x,y,s=1,rot=0){A.grupo(x,y,s,rot,()=>{A.caixa(-46,-13,92,26,12,'#c98b5e',8);A.caixa(-25,-28,50,56,12,'#fff',8);A.linha([[-16,-10],[16,-15]],'#c9c3d6',5);A.linha([[-16,5],[16,0]],'#c9c3d6',5);A.linha([[-16,19],[16,14]],'#c9c3d6',5)})}
// ponta da asa/braço de um personagem (lado 1 direita, -1 esquerda; ang como em braco)
const mao=(n,x,y,s,l,a)=>{const[bx,by]=n==='pipa'?[120,-250]:n==='jaja'?[112,-240]:[130,-235];return[x+l*(bx+112*cos(a))*s,y+(by+112*sin(a))*s]};
// risco de vento com caracol na ponta; k 0..1 anda e some
function vento(A,x,y,comp,k,cor='#fff',lw=13,inc=0){const c=A.c;if(k<=0||k>=1)return;const pts=[];for(let i=0;i<=22;i++){const q=i/22;pts.push([q*comp,sin(q*5)*comp*.05])}const R=comp*.13,x0=comp,y0=pts[22][1]-R;for(let i=1;i<=18;i++){const a=PI/2-i/18*PI*1.6,r=R*(1-i/18*.55);pts.push([x0+cos(a)*r,y0+sin(a)*r])}
 const a=Math.floor(cl(k*1.7-.7)*pts.length),b=Math.ceil(cl(k*1.7)*pts.length),q=pts.slice(a,b);if(q.length>1)A.grupo(x,y,1,inc,()=>{A.linha(q,'rgba(70,140,190,.55)',lw+8);A.linha(q,cor,lw)})}
const ventania=(A,t,n=7,y0=350,y1=1350)=>{for(let i=0;i<n;i++)vento(A,-150+((i*347)%900),y0+((i*.618)%1)*(y1-y0),260+(i%3)*70,(t*.75+i*.37)%1)};
function catavento(A,x,y,s,giro){A.grupo(x,y,s,0,()=>{A.linha([[0,0],[0,330]],L,26);A.linha([[0,0],[0,330]],'#ffe9c9',11);A.grupo(0,0,1,giro,()=>{const c=A.c;['#ff5d73','#ffd23f','#3ec1f3','#6bd66b'].forEach(k=>{c.beginPath();c.moveTo(0,0);c.lineTo(0,-128);c.quadraticCurveTo(100,-118,92,-32);c.closePath();c.fillStyle=k;c.fill();c.strokeStyle=L;c.lineWidth=9;c.lineJoin='round';c.stroke();c.rotate(PI/2)})});A.circulo(0,0,19,'#fff',8)})}
// capim: tufos que ficam parados sem vento e deitam com vento
function capim(A,t,v){for(let i=0;i<9;i++){const x=40+i*127,y=1500+((i*83)%5)*62;for(const k of[-1,0,1])A.linha([[x+k*13,y],[x+k*20+v*22+sin(t*8+i)*v*7,y-40-(k?0:14)+v*6]],'#4fb257',10)}}
const sombra=(A,x,y,r=105)=>{A.c.save();A.c.globalAlpha=.18;A.elipse(x,y,r,16,'#000',0);A.c.restore()};
const campo=(A,t,e,v=0)=>{A.fundo('campo',e.T+50);capim(A,t,v)};
const quadrado=(A,x,y,m,fn)=>{if(m>0)A.grupo(x,y,m,0,()=>{A.circulo(0,0,165,'#fff',12);fn()})};
const cenas=[
{quem:'narrador',fala:'A pipa da Pipa não sobe!',min:4.7,sons:[['vup',.25],['tum',1.5],['boing',1.55],['vup',2.5],['tum',3.75],['boing',3.8]],desenha(A,t,e){campo(A,t,e);const sg=t>=2.2,u=sg?t-2.2:t,h=sg?430:330,px=310,s=.95;
 const q=cl((u-.2)/1.3),voa=u>.2&&u<1.5,b=u>=1.5?abs(sin((u-1.5)*11))*40*Math.exp(-(u-1.5)*5):0;
 const chao=CH-175*1.15-6,x0=690,y0=1230,vo=t<1.5||sg?0:sv((t-1.9)/.3);
 let kx=lp(x0,800,q),ky=lp(y0,chao,q*q)-sin(q*PI)*h-b,rot=voa?sin(u*7)*.35:u>=1.5?.12+sin(u*14)*.15*Math.exp(-(u-1.5)*3):0;
 if(vo){kx=lp(800,x0,vo);ky=lp(chao,y0,vo)}
 const an=u<.2?-.2:u<.9?-.45:-.1,m=mao('pipa',px,CH,s,1,an),caiu=u>1.5&&!vo;
 A.c.save();A.c.globalAlpha=.18;A.elipse(kx,CH+6,110,18,'#000',0);A.c.restore();
 fio(A,m,[kx,ky],70);brinquedo(A,kx,ky,1.15,rot,{t,emo:caiu?'sono':'feliz',cauda:caiu||vo?[.98,-.02]:(a=>[sin(a),cos(a)])(lp(.25,1.55,sv((q-.62)/.38))),comp:caiu||vo?190:240,onda:caiu?3:14,lacos:3});
 A.personagem('pipa',px,CH,s,{t,emocao:caiu?'surpreso':'feliz',olharX:.8,olharY:voa&&q<.7?-.7:.5,braco:[.5,an]});carretel(A,m[0],m[1],.9);
 if(caiu&&sg)A.texto('PLOFT!',540,430,180*A.quica((u-1.5)/.5),'#ffd23f')}},
{quem:'fuba',fala:'As duas se chamam Pipa! Qual delas é o brinquedo?',pausa:2.7,sons:[['pop',.3],['pop',.75]],desenha(A,t,e){campo(A,t,e);const dv=e.dur-2.85,vz=sin(t*1.9);
 A.personagem('pipa',190,1540,.8,{t,emocao:'feliz',olharX:.5,braco:[.4,.1+sin(t*5)*.1]});
 sombra(A,870,1562);brinquedo(A,870,1371,1.08,sin(t*2)*.04,{t,emo:'feliz',olharX:-.6,cauda:[.98,.1],comp:130,lacos:2,onda:2});
 A.personagem('fuba',565,CH+80,.68,{t,boca:e.boca,emocao:e.falando?'feliz':'surpreso',olharX:vz,olharY:-.5,braco:[-.2+vz*.25,-.2-vz*.25]});
 A.texto('PIPA',200,960,120*A.quica((t-.3)/.5),'#ffd23f');A.texto('PIPA',870,1100,120*A.quica((t-.75)/.5),'#ffd23f');
 if(t>dv+.2)A.texto('QUAL?',540,430,170*A.quica((t-dv-.2)/.5),'#fff')}},
{quem:'pipa',fala:'Eu sou a tucana! O brinquedo é este aqui!',min:3.6,sons:[['plim',1.7]],desenha(A,t,e){campo(A,t,e);const f=t>1.7,g=A.quica((t-1.6)/.6),m=[.9,-.05];
 if(f)A.grupo(770,1350,1,t*.5,()=>{for(let i=0;i<12;i++){A.c.rotate(PI/6);A.caixa(-14,265,28,80+sin(t*8)*12,14,'#ffd23f',0)}});
 sombra(A,770,CH+6);brinquedo(A,770,CH-175*(1.15+.2*g),1.15+.2*g,f?sin(t*5)*.06:0,{t,emo:f?'rindo':'feliz',olharX:-.6,cauda:[.98,.08],comp:160,onda:2,lacos:2});
 A.personagem('pipa',300,CH,.92,{t,boca:e.boca,emocao:'feliz',olharX:f?.9:0,braco:f?[.4,-.3+sin(t*7)*.08]:[-.2,.6]});
 if(f)for(const[a,b,r]of[[560,1040,34],[990,1050,30],[640,960,26]])A.estrela(a,b,r*g,'#fff',t)}},
{quem:'jaja',fala:'Já sei! Vou fazer cócegas nela!',min:5,sons:[['pop',.9],['pop',1.4],['pop',1.9],['pop',2.4],['pop',2.9],['vup',3.5],['tum',4.1],['boing',4.15]],desenha(A,t,e){campo(A,t,e);const co=t>.9&&t<3.5,ca=cl((t-3.5)/.6),cx=co?sin(t*22):0,jx=250,s=.95,an=co?-.2+sin(t*20)*.16:t>3.5?-.7:.1;
 const kx=lp(690,770,ca),ky=lp(CH-192,CH-120,ca*ca),rot=co?cx*.13:ca*1.5+(ca===1?sin((t-4.1)*13)*.12*Math.exp(-(t-4.1)*3):0);
 A.c.save();A.c.globalAlpha=.18;A.elipse(kx,CH+6,170,18,'#000',0);A.c.restore();
 brinquedo(A,kx+cx*6,ky,1.1,rot,{t,emo:co||ca<1?'rindo':'sono',olharX:-.7,cauda:ca>.5?[-.98,.12]:[.98,.08],comp:170,onda:2,lacos:2});
 A.personagem('pipa',975,1330,.5,{t,vira:true,emocao:t>4.1?'surpreso':'rindo',olharX:.7,olharY:.4});
 A.personagem('jaja',jx,CH,s,{t,boca:e.boca,emocao:t>4.1?'surpreso':co&&!e.falando?'rindo':'feliz',olharX:.8,olharY:t>4.1?.6:-.1,braco:[.4,an]});
 const m=mao('jaja',jx,CH,s,1,an);if(t<3.7)A.grupo(m[0]+10,m[1],1,PI/2-.4+cx*.2,()=>{A.linha([[0,30],[0,-60]],L,13);A.linha([[0,30],[0,-60]],'#58b84b',6);for(let k=0;k<5;k++)A.circulo(cos(k*1.257)*24,-82+sin(k*1.257)*24,18,'#fff',6);A.circulo(0,-82,15,'#ffb020',6)});
 if(co&&t>1.5)A.texto('HI HI HI!',540,430,150*(1+.05*sin(t*14)),'#ffb3c7')}},
{quem:'fuba',fala:'Olha, pipa! Faz igual a mim!',min:4.8,sons:[['pop',.8],['pop',1.3],['pop',1.8],['pop',2.3],['pop',2.8],['boing',3.75]],desenha(A,t,e){campo(A,t,e);const ba=t>.6&&t<3.7,ca=t>=3.7,w=ca?cl((t-3.7)/.25):0,as=ba?sin(t*14):0;
 const x=370,s=.98;A.personagem('fuba',x,CH+w*20,s,{t,boca:e.boca,andar:ba,emocao:ca?'surpreso':'feliz',olharX:ba?.6:0,olharY:ba?0:ca?.4:0,braco:ba?-.05-as*.75:.9,giro:ba?sin(t*7)*.09:ca?.1*sin((t-3.7)*12)*Math.exp(-(t-3.7)*2):0});
 if(ca)for(let i=0;i<3;i++){const a=t*3.4+i*2.1;A.estrela(x+cos(a)*190,CH-660*s+sin(a)*34-20,26,'#ffd23f',a)}
 if(ba)for(const l of[-1,1])for(const k of[0,1]){A.c.save();A.c.globalAlpha=.75;A.c.beginPath();A.c.arc(x+l*150,CH-230,170+k*34,l>0?-.35:PI-.35,l>0?.35:PI+.35);A.c.strokeStyle='#fff';A.c.lineWidth=10;A.c.lineCap='round';A.c.stroke();A.c.restore()}
 brinquedo(A,850,1348,1.12,-.05,{t,emo:t>2.4?'sono':'feliz',olharX:-.8,cauda:[.98,.08],comp:140,lacos:2,onda:2});A.c.save();A.c.globalAlpha=.18;A.elipse(850,1546,110,16,'#000',0);A.c.restore();
 if(t>2.7)for(let i=0;i<3;i++){const k=((t-2.7)*.5+i*.33)%1;A.texto('z',900+k*70+i*8,1130-k*170,50+k*50,'#fff')}}},
{quem:'narrador',fala:'O que está faltando? Falta água ou falta vento?',pausa:3,sons:[['pop',1.75],['pop',2.75]],desenha(A,t,e){campo(A,t,e);const dv=e.dur-3.15,a=A.quica((t-dv*.52)/.5),b=A.quica((t-dv*.8)/.5),m=k=>1+sin(t*4+k)*.03,c=A.c;
 catavento(A,905,1260,.95,.3);brinquedo(A,650,CH-50,.92,1.45,{t,emo:'sono',cauda:[-.98,.1],comp:120,onda:2,lacos:1});
 A.personagem('pipa',250,CH,.88,{t,emocao:'triste',olharX:.7,olharY:t<dv?.3:-.7,braco:[.7,.5]});
 quadrado(A,290,700,a*m(0),()=>{c.beginPath();c.moveTo(0,-105);c.bezierCurveTo(24,-50,72,-10,72,34);c.arc(0,34,72,0,PI);c.bezierCurveTo(-72,-10,-24,-50,0,-105);c.closePath();c.fillStyle='#3fb4f2';c.fill();c.strokeStyle=L;c.lineWidth=11;c.lineJoin='round';c.stroke();A.elipse(-32,38,11,24,'#d6f3ff',0,.3)});
 quadrado(A,790,700,b*m(2),()=>{const f=(pts)=>{A.linha(pts,L,30);A.linha(pts,'#a9e4ff',14)};[[-100,-30,130,-1],[-112,12,165,1],[-85,52,90,1]].forEach(([x,y,w,d],i)=>{const p=[[x,y],[x+w,y]],R=[26,28,20][i];for(let k=1;k<=12;k++){const g=k/12*PI*1.35;p.push([x+w+sin(g)*R,y+d*(R-cos(g)*R)])}f(p)})});
 if(t>dv+.2)A.texto('O QUE FALTA?',540,420,150*A.quica((t-dv-.2)/.5),'#ffd23f',800)}},
{quem:'fuba',fala:'É o vento que falta! Vamos todos soprar!',min:3.6,sons:[['plim',.2],['vup',.4],['vup',2.4]],desenha(A,t,e){const v=sv(t/.5)*.5;campo(A,t,e,v);catavento(A,885,1230,1,.3+t*t*1.3);for(let i=0;i<3;i++)vento(A,640+i*25,1140+i*80,150,(t*.8+i*.33)%1);
 A.personagem('jaja',140,1400,.5,{t,emocao:'rindo',olharX:.6,braco:-.9});
 A.personagem('fuba',475,CH+20,.92,{t,boca:e.boca,emocao:'feliz',olharX:.4,braco:[-.9,-.75+sin(t*6)*.12]});A.texto('VENTO!',540,470,190*A.quica((t-.15)/.6),'#a9e4ff')}},
{quem:'pipa',fala:'Agora sopre bem forte com a gente!',pausa:3.5,sons:[['vup',2.85],['vup',3.2],['vup',4.45],['vup',4.8],['vup',5.15]],desenha(A,t,e){const dv=e.dur-4.25,u=t-dv-.2,so=u>0,f1=so?sv(u/.5)*(1-sv((u-1.1)/.4)):0,f2=so?sv((u-1.6)/.5):0,f=Math.max(f1*.6,f2);campo(A,t,e,f);
 const kx=lp(800,820,f),ky=CH-215-f1*30-f2*50+sin(t*5)*12*f,rot=lp(.1,-.12,f)+sin(t*9)*.08*f;
 const ds=[['jaja',130,1330,.55],['fuba',400,1330,.55],['pipa',265,CH+90,.78]];const mm=mao('pipa',265,CH+90,.78,1,.15);
 A.c.save();A.c.globalAlpha=.18;A.elipse(kx,CH+6,110*(1-f*.4),18,'#000',0);A.c.restore();
 ds.slice(0,2).forEach(([n,x,y,s],i)=>{A.personagem(n,x,y,s,{t:t+i,emocao:f>.15?'surpreso':'feliz',olharX:.8,olharY:-f*.6,braco:f>.15?[-.3,-.1]:.4,giro:f>.15?.07:-.05*sv(u+.6)});});
 fio(A,mm,[kx,ky],80*(1-f));brinquedo(A,kx,ky,1.15,rot,{t,emo:f>.4?'rindo':'feliz',olharX:-.7,cauda:f>.2?[.5,.86]:[.98,.02],comp:f>.2?230:160,onda:4+f*14,lacos:3});
 A.personagem('pipa',265,CH+90,.78,{t,boca:e.falando?e.boca:f>.15?.45:0,emocao:'feliz',olharX:.8,olharY:-f*.6,braco:[.3,.15],giro:f>.15?.06:0});carretel(A,mm[0],mm[1],.85);
 if(f>.1)[[510,1125,170],[475,1445,170],[500,1390,150]].forEach(([x,y,w],i)=>vento(A,x,y,w,((u*1.1+i*.23)%1),'#fff',12,-.12));
 if(so)A.texto('SOPRE!',540,430,190*(A.quica(u/.4)+.05*sin(t*9)),'#a9e4ff')}},
{quem:'narrador',fala:'O vento chegou! A pipa subiu bem alto!',min:5.4,sons:[['vup',.1],['vup',.7],['vup',1.2],['plim',2.7]],desenha(A,t,e){campo(A,t,e,lp(.5,1,sv(t/.6)));ventania(A,t);const q=sv((t-1)/1.9),kx=lp(820,690,q)+sin(t*1.6)*50*q,ky=lp(CH-265,690,q)+sin(t*2.3)*lp(8,25,q),an=lp(.15,-.75,q),m=mao('pipa',265,CH+90,.78,1,an);
 A.c.save();A.c.globalAlpha=.16*(1-q);A.elipse(820,CH+6,75,18,'#000',0);A.c.restore();
 [['jaja',130],['fuba',400]].forEach(([n,x],i)=>A.personagem(n,x,1330,.55,{t:t+i,emocao:q>.6?'rindo':'surpreso',olharX:.8,olharY:-q,braco:q>.3?-1:-.2,pulo:q>.3?abs(sin(t*6+i))*28:0}));
 fio(A,m,[kx,ky],lp(10,60,q));brinquedo(A,kx,ky,lp(1.15,1,q),lp(-.12,0,q)+sin(t*2.1)*.12,{t,emo:'rindo',olharX:-.7,cauda:[.5+sin(t*1.6)*.12*q,.86],comp:lp(230,330,q),onda:18,lacos:q>.5?4:3});
 A.personagem('pipa',265,CH+90,.78,{t,emocao:'feliz',olharX:.7,olharY:-q,braco:[.3,an]});carretel(A,m[0],m[1],.85);
 if(t>2.6)A.texto('SUBIU!',540,390,190*A.quica((t-2.6)/.6),'#ffd23f')}},
{quem:'jaja',fala:'Aqui é bem longe dos fios de luz!',min:3.6,sons:[['pop',.2],['plim',2.5]],desenha(A,t,e){campo(A,t,e,1);ventania(A,t+2,5);const kx=430+sin(t*1.5)*70,ky=640+sin(t*2.6)*25,an=-.8,m=mao('pipa',215,CH-90,.62,1,an);
 fio(A,m,[kx,ky],70);brinquedo(A,kx,ky,1.05,sin(t*2)*.18,{t:t+1,emo:'rindo',cauda:[.5+sin(t*1.5)*.15,.85],comp:300,onda:18});
 A.personagem('pipa',215,CH-90,.62,{t,emocao:'rindo',braco:[.3,an]});carretel(A,m[0],m[1],.7);
 A.personagem('jaja',690,CH+40,.95,{t,boca:e.boca,emocao:'feliz',olharX:sin(t*2)*.8,olharY:-.3,braco:[-.35+sin(t*4)*.12,-.35-sin(t*4)*.12]})}},
{quem:'fuba',fala:'Pipa, vem aqui comigo!',min:5.6,sons:[['pop',.2],['vup',1.7],['plim',2.8],['boing',2.9],['plim',3.7]],desenha(A,t,e){const v=1-.7*sv((t-1.5)/1.5);campo(A,t,e,v);const f=t>3.6;if(f)A.confete(t,30);const q=sv((t-1.6)/1.2),an=t>1.6&&t<2.8,px=lp(-270,172,q),[kx,ky]=via(t,[[1.5,820,560],[2.9,885,1210]]),m=mao('pipa',px,CH,.75,1,-.1);
 fio(A,m,[kx,ky],lp(60,330,q));
 brinquedo(A,kx,ky+(f?sin(t*6)*14:0),1.15,sin(t*2.2)*.14,{t,emo:t>2.8?'rindo':'feliz',olharX:-.8,olharY:.3,cauda:[.2,.97],comp:lp(300,210,q),onda:12,lacos:3});
 A.personagem('pipa',px,CH,.75,{t,andar:an,emocao:f?'rindo':'feliz',olharX:.8,braco:[f?-1:.4,-.1]});if(q>0)carretel(A,m[0],m[1],.8);
 A.personagem('fuba',540,CH+60,.8,{t,boca:e.boca,emocao:e.falando?'feliz':f?'rindo':t>2?'surpreso':'feliz',olharX:t<1.6?0:sin(t*7)*.95,olharY:-.1,braco:t<1.8?[-.95,-.95+sin(t*9)*.2]:f?-.9:.5});
 if(t>2.8&&!f)A.texto('AS DUAS!',540,430,170*A.quica((t-2.8)/.4),'#ffb3c7');if(f)A.texto('FIM!',540,430,200*A.quica((t-3.6)/.5),'#ffd23f')}}];
module.exports={titulo:'A pipa da Pipa não sobe! 🪁',
descricao:'A tucana Pipa tem uma pipa que não sai do chão, nem com cócegas! O que será que falta? Sopre junto e descubra (e, adultos, pipa só em campo aberto, longe dos fios e com linha comum). #desenhoinfantil #pipa #turmadofuba',
capa:{texto:'NÃO SOBE!',t:1.72},musica:{bpm:118,tom:60,melodia:[4,null,7,null,9,7,4,null,5,null,9,null,12,9,7,null,4,7,9,7,5,null,2,null,4,2,0,null,0,null,null,null],baixo:[0,0,5,5,0,7,5,0]},cenas};
