// A corrida de gotinhas: dia de chuva, a turma torce por três gotinhas coloridas que descem o vidro. Duas se juntam e as duas ganham.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mod=(v,n)=>((v%n)+n)%n,lp=(a,b,p)=>a+(b-a)*p,su=p=>{p=cl(p);return p*p*(3-2*p)};
const VX=140,VY=430,VW=800,VH=810,VB=VY+VH; // vidro
const COR=[['#ff5468','#ff9aa6','#ffd0d6'],['#ffd02e','#ffe88a','#fff3bf'],['#a767f0','#cda6fa','#e6d3ff'],['#ff962b','#ffc27a','#ffe0b8']];
const R=60;
// ---- percurso de cada gota. s = etapa da corrida (1 a 9); fora do vidro nunca
const seg=(p,l)=>{for(let i=1;i<l.length;i++)if(p<=l[i][0]){const a=l[i-1],b=l[i],q=su((p-a[0])/(b[0]-a[0]));return[lp(a[1],b[1],q),lp(a[2],b[2],q)]}return l.at(-1).slice(1)};
const JX=442,JY=1000,JP=.2;
function pos(i,s){const e=Math.max(0,Math.floor(s)),p=s-e;
 if(i===0){if(e<1)return[250,580];if(e===1)return seg(p,[[0,250,580],[.1,250,580],[.55,250,830],[1,250,830]]);if(e<5)return[250,830];if(e===5)return seg(p,[[0,250,830],[.1,250,830],[.95,350,950],[1,350,950]]);return seg(e>6?1:p,[[0,350,950],[JP,JX,JY],[1,JX,JY]])}
 if(i===1){if(e<1)return[540,580];if(e===1)return seg(p,[[0,540,580],[.3,540,580],[1,540,610]]);if(e===2){const q=cl((p-.06)/.84);return[540-65*q+S(q*PI*5)*92*Math.min(1,(1-q)*5),lp(610,880,q)]}if(e<5)return[475,880];if(e===5)return seg(p,[[0,475,880],[.1,475,880],[.95,512,950],[1,512,950]]);return seg(e>6?1:p,[[0,512,950],[JP,JX,JY],[1,JX,JY]])}
 if(e<1)return[830,580];if(e===1)return seg(p,[[0,830,580],[.4,830,580],[1,830,605]]);if(e===2)return[830,605];
 if(e===3)return seg(p,[[0,830,605],[.12,830,605],[.32,838,648],[.68,690,738],[.8,676,760],[.95,676,880],[1,676,880]]);
 if(e===4)return[676,880];if(e===5)return seg(p,[[0,676,880],[.1,676,880],[.95,712,945],[1,712,945]]);if(e<8)return[712,945];return seg(e>8?1:p,[[0,712,945],[.12,712,945],[.42,755,1165],[1,755,1165]])}
const gotona=s=>s<7?[JX,JY]:s<8?seg(s-7,[[0,JX,JY],[.08,JX,JY],[.42,JX+18,VB-98],[1,JX+18,VB-98]]):[JX+18,VB-98];
// ---- gota com carinha: i 0 vermelha (sobrancelha), 1 amarela (dentinho), 2 roxa (cílios), 3 gotona laranja
function gota(A,x,y,s,i,t,o={}){const c=A.c,K=COR[i],q=1+S(t*4+i*2)*.02,e=o.emo||'feliz';A.grupo(x,y,[s*(o.sx||1)/q,s*(o.sy||1)*q],o.rot||0,()=>{
 const f=()=>{c.beginPath();c.moveTo(0,-112);c.bezierCurveTo(12,-70,62,-44,62,6);c.bezierCurveTo(62,78,-62,78,-62,6);c.bezierCurveTo(-62,-44,-12,-70,0,-112);c.closePath()};f();c.fillStyle=K[0];c.fill();
 c.save();c.clip();A.elipse(0,52,54,34,K[1],0);A.elipse(-36,-22,9,20,'rgba(255,255,255,.75)',0,.5);c.restore();f();c.strokeStyle=L;c.lineWidth=8;c.lineJoin='round';c.stroke();
 const lx=(o.lx||0)*5,ly=(o.ly||0)*5,pis=(t*1+i*.9)%3.1<.12;
 for(const d of[-1,1]){const X=d*23,Y=-8;if(e==='dorme'||e==='ri'||pis){c.beginPath();e==='ri'?c.arc(X,Y+4,11,PI,2*PI):c.arc(X,Y-2,11,0,PI);c.strokeStyle=L;c.lineWidth=6;c.lineCap='round';c.stroke()}
  else{const r=e==='surpresa'?18:15;A.circulo(X,Y,r,'#fff',5);A.circulo(X+lx,Y+ly,8.5,L,0);A.circulo(X+lx-3,Y+ly-3,3,'#fff',0)}
  if(i===0&&e!=='dorme')A.linha([[X-d*11,Y-22+(e==='surpresa'?-6:3)],[X+d*11,Y-27]],L,6);
  if(i===2)for(const k of[0,1])A.linha([[X+d*(10+k*5),Y-11+k*6],[X+d*(18+k*6),Y-20+k*9]],L,4.5);
  A.elipse(d*43,14,9,6,i===0?'#ffb3bd':'#ff9d9d',0)}
 if(e==='surpresa')A.elipse(0,25,9,12,'#8d2940',5);else if(e==='dorme')A.elipse(0,22,6,5,'#8d2940',4);
 else if(e==='ri'||o.fala){c.beginPath();c.moveTo(-16,14);c.quadraticCurveTo(0,18,16,14);c.quadraticCurveTo(12,38,0,38);c.quadraticCurveTo(-12,38,-16,14);c.closePath();c.fillStyle='#8d2940';c.fill();c.strokeStyle=L;c.lineWidth=5;c.stroke()}
 else{c.beginPath();c.arc(0,10,15,.25,PI-.25);c.strokeStyle=L;c.lineWidth=6;c.lineCap='round';c.stroke()}
 if(i===1&&e!=='dorme'&&e!=='surpresa')A.caixa(-6,e==='ri'||o.fala?16:24,12,10,3,'#fff',3)})}
const folha=(A,x,y,s,r)=>A.grupo(x,y,s,r,()=>{const c=A.c;c.beginPath();c.moveTo(-125,0);c.bezierCurveTo(-70,-62,60,-58,118,0);c.bezierCurveTo(60,50,-70,52,-125,0);c.closePath();c.fillStyle='#5cc05a';c.fill();c.strokeStyle=L;c.lineWidth=8/Math.max(s,.6);c.lineJoin='round';c.stroke();A.linha([[-160,8],[-125,0],[95,0]],'#2f8a45',7);for(const k of[-70,-20,30])for(const d of[-1,1])A.linha([[k,0],[k+26,d*24]],'#2f8a45',5)});
const FOL=[752,778,-.5];
// ---- a sala com a janela grande
function sala(A,t,st){const c=A.c;c.fillStyle='#ffdca8';c.fillRect(-600,-400,2300,2800);
 for(let i=0;i<40;i++){const x=(i%8)*150+((i/8|0)%2)*75-10,y=80+(i/8|0)*330;A.circulo(x,y,17,'#ffcf8f',0)}
 c.fillStyle='#c98b5e';c.fillRect(-600,1600,2300,900);c.fillStyle='#fff3dd';c.fillRect(-600,1560,2300,44);A.linha([[-600,1606],[1700,1606]],'#a8704a',7);A.elipse(540,1790,560,95,'#8fc9e8',0);A.elipse(540,1790,480,72,'#b5def2',0);
 // lá fora
 c.save();c.beginPath();c.roundRect(VX,VY,VW,VH,26);c.clip();const g=c.createLinearGradient(0,VY,0,VB);g.addColorStop(0,'#8fb0cc');g.addColorStop(1,'#cfe2ec');c.fillStyle=g;c.fillRect(VX,VY,VW,VH);
 for(const[x,y,s,v]of[[300,520,1.15,8],[760,500,1.35,6],[560,610,.8,11]])A.grupo(VX-150+mod(x+t*v,1100),y,s,0,()=>{c.fillStyle='#b4c9da';c.beginPath();c.arc(-70,10,50,0,7);c.arc(0,-20,70,0,7);c.arc(75,10,52,0,7);c.fill();c.fillRect(-75,5,150,57)});
 const mo=(y,h,k,f)=>{c.beginPath();c.moveTo(VX,VB);for(let x=VX;x<=VX+VW;x+=20)c.lineTo(x,y+S(x/170+f)*h);c.lineTo(VX+VW,VB);c.fillStyle=k;c.fill()};mo(1010,34,'#9cc4a4',1);
 for(const[x,y]of[[215,1050],[880,1040]]){A.caixa(x-11,y,22,90,8,'#94796a',0);A.circulo(x,y-30,58,'#7fb189',0);A.circulo(x-38,y+4,38,'#7fb189',0);A.circulo(x+38,y+4,38,'#7fb189',0)}mo(1130,16,'#86b98a',3);
 for(let i=0;i<46;i++){const x=VX+(i*167)%VW,y=VY+mod(i*233+t*(780+i%4*90),VH+100)-60;A.linha([[x,y],[x-8,y+38]],'rgba(255,255,255,.5)',5)}
 c.fillStyle='rgba(236,247,252,.22)';c.fillRect(VX,VY,VW,VH);
 // gotículas comuns no vidro
 for(let i=0;i<34;i++){const x=VX+30+(i*271)%(VW-60),y=VY+20+(i*197)%(VH-50);c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.ellipse(x,y+(i%5?0:mod(t*22,120)),6+i%4*2,8+i%4*2.4,0,0,7);c.fill()}
 c.restore();
 // rastro + moldura
 if(st>1){c.save();c.beginPath();c.roundRect(VX,VY,VW,VH,26);c.clip();for(let i=0;i<3;i++){const pt=[];for(let s=1;s<=st+.001;s+=.02)pt.push(pos(i,s));for(const[w,k]of[[62,'rgba(255,255,255,.42)'],[20,['rgba(255,110,128,.35)','rgba(255,214,70,.45)','rgba(178,122,245,.35)'][i]]]){c.beginPath();pt.forEach((q,j)=>j?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.strokeStyle=k;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke()}}
  if(st>=7){const pt=[];for(let s=7;s<=Math.min(st,8);s+=.02)pt.push(gotona(s));c.beginPath();pt.forEach((q,j)=>j?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.strokeStyle='rgba(255,190,110,.55)';c.lineWidth=90;c.lineCap='round';c.stroke()}c.restore()}
 c.beginPath();c.moveTo(VX+70,VY+20);c.lineTo(VX+150,VY+20);c.lineTo(VX+40,VY+240);c.lineTo(VX+20,VY+240);c.lineTo(VX+20,VY+130);c.closePath();c.fillStyle='rgba(255,255,255,.2)';c.fill();
 const mold=()=>{c.beginPath();c.roundRect(VX-20,VY-20,VW+40,VH+40,40)};mold();c.strokeStyle=L;c.lineWidth=58;c.stroke();mold();c.strokeStyle='#fff';c.lineWidth=40;c.stroke();
 // chegada quadriculada
 c.save();c.beginPath();c.rect(VX-10,VB-4,VW+20,46);c.clip();for(let k=0;k<36;k++)for(let j=0;j<2;j++){c.fillStyle=(k+j)%2?L:'#fff';c.fillRect(VX-10+k*23,VB-4+j*23,23,23)}c.restore();A.linha([[VX-10,VB-4],[VX+VW+10,VB-4]],L,7);
 A.caixa(VX-75,VB+42,VW+150,46,18,'#e8b27c',9);
 // cortinas
 A.caixa(-60,VY-92,1200,24,12,'#c07a4a',8);for(const d of[-1,1]){const bx=d<0?-30:1110;c.beginPath();c.moveTo(bx,VY-80);c.lineTo(bx-d*150,VY-80);c.quadraticCurveTo(bx-d*(150+S(t)*4),VY+330,bx-d*70,VY+560);c.lineTo(bx-d*(125+S(t+1)*8),VB+90);c.lineTo(bx,VB+90);c.closePath();c.fillStyle='#ff8f8f';c.fill();c.strokeStyle=L;c.lineWidth=9;c.stroke();for(const k of[50,95])A.linha([[bx-d*k,VY-60],[bx-d*k*.9,VY+300],[bx-d*k*.6,VY+520]],'#e8707a',7);A.caixa(d<0?-40:1022,VY+540,98,36,16,'#ffd23f',8)}}
const cam=(A,z,cx,cy,sy,fn)=>{const c=A.c;c.save();c.translate(540,sy);c.scale(z,z);c.translate(-cx,-cy);fn();c.restore()};
const ZZ=(A,x,y,t)=>{for(let i=0;i<3;i++){const q=mod(t*.55+i/3,1);A.c.save();A.c.globalAlpha=S(q*PI);A.texto('z',x+35+q*60+S(q*7)*10,y-70-q*95,46+q*34,'#fff');A.c.restore()}};
// gotas da etapa: emo por gota
function gotas(A,t,st,o={}){for(const i of[2,1,0]){if(st>=6+JP&&i<2)continue;const[x,y]=pos(i,st),b=pos(i,Math.max(0,st-.02)),vx=x-b[0],vy=y-b[1],k=o[i]||{},v=cl(Math.hypot(vx,vy)/9);
  const mexe=st<1||k.para?0:v;gota(A,x+(k.dx||0),y+(k.dy||0),(k.s??1)*1.15,i,t,{emo:'feliz',ly:.6,...k,sx:(k.sx||1)*(1-mexe*.1),sy:(k.sy||1)*(1+mexe*.14),rot:(k.rot||0)+cl(-vx*.03,-.35,.35)});if(k.emo==='dorme')ZZ(A,x,y,t)}
 if(st>=6+JP){const[x,y]=gotona(st),k=o[3]||{},p=st<7?A.quica(cl((st-6-JP)/.16)):1;gota(A,x,y+(k.dy||0),1.6*lp(.75,1,p),3,t,{emo:'ri',...k,sx:(k.sx||1)*lp(1.35,1,p),sy:(k.sy||1)*lp(.75,1,p)})}}
const torce=(t,f=0)=>({braco:[-.75+S(t*9+f)*.3,-.75-S(t*9+f)*.3],pulo:abs(S(t*6+f))*34});
const PX={jaja:205,fuba:545,pipa:868},ES={jaja:.68,fuba:.69,pipa:.7},GO={jaja:0,fuba:1,pipa:2};
const turma=(A,t,o={})=>{for(const n of['jaja','pipa','fuba'])A.personagem(n,PX[n],1800,ES[n],{t:t+GO[n],olharY:-1,olharX:0,vira:n==='jaja',braco:.6,...(o.todos||{}),...(o[n]||{})})};
const plano=(A,t,st,g,p,extra)=>{sala(A,t,st);folha(A,...(st<8?[FOL[0],FOL[1],.86,FOL[2]]:folhaFim(st-8)));gotas(A,t,st,g);extra&&extra();turma(A,t,p)};
function folhaFim(p){const a=[FOL[0],FOL[1],FOL[2],.86],g=gotona(9);if(p<.12)return[a[0],a[1],.86,a[2]];if(p<.42){const q=su((p-.12)/.3),k=pos(2,8+p);return[lp(a[0],k[0],su(q*2)),lp(a[1],k[1]+58,su(q*1.6)),.86,lp(a[2],0,q)]}const q=su((p-.5)/.16);return[lp(755,g[0]+34,q),lp(1230,g[1]-172,q)-S(q*PI)*150,lp(.86,.52,q),lp(0,-.42,q)]}
const perto=(A,t,st,cx,cy,g,n,o,z=1.3)=>{cam(A,z,540,800,860,()=>{sala(A,t,st);folha(A,FOL[0],FOL[1],.86,FOL[2]);gotas(A,t,st,g)});const s=1.08;A.personagem(n,n==='pipa'?620:460,1985,s,{t,olharY:-1,vira:n==='jaja',...o})};
const chega=(t,a)=>{const q=A=>cl((t-a)/.28);return{s:t<a?0:lp(2.3,1,su(q())),sx:t<a+.28?1:1+S((t-a-.28)*22)*.22*Math.exp(-(t-a-.28)*6),sy:t<a+.28?1:1-S((t-a-.28)*22)*.22*Math.exp(-(t-a-.28)*6)}};
const pula=(t,a,d=.7)=>t>a&&t<a+d?-S((t-a)/d*PI)*58:0;
const cenas=[
// 1. gancho: três gotinhas grudam no vidro
{quem:'fuba',fala:'Olhem as gotinhas na janela!',min:3,sons:[['pop',.3],['pop',.85],['pop',1.4],['plim',2.4]],desenha(A,t,e){const u=t>1.7;plano(A,t,0,[{...chega(t,.05),emo:t<.9?'surpresa':'feliz'},{...chega(t,.6),emo:t<1.5?'surpresa':'feliz'},{...chega(t,1.15),emo:t<2?'surpresa':'feliz'}],{todos:{emocao:t<1.4?'surpreso':'feliz',pulo:u?abs(S((t-1.7)*6))*30:0,braco:u?-.6:.2},fuba:{emocao:'feliz',boca:e.boca,braco:-.7,pulo:abs(S(t*5))*22}})}},
// 2. apresentação
{quem:'narrador',fala:'Tem a vermelha, a amarela e a roxa.',pausa:.25,min:3.4,sons:[['pop',.75],['pop',1.55],['pop',2.6]],desenha(A,t,e){const a=[.6,1.4,2.45];cam(A,1.22,540,640,790,()=>{sala(A,t,0);folha(A,FOL[0],FOL[1],.86,FOL[2]);gotas(A,t,0,a.map(k=>({dy:pula(t,k),s:1+.3*S(cl((t-k)/.75)*PI),emo:t>k&&t<k+.8?'ri':'feliz',ly:.2})))});A.personagem('jaja',190,1840,.74,{t,vira:true,olharY:-1,olharX:t<1.4?.2:-.7});A.personagem('fuba',580,1840,.74,{t,olharY:-1,olharX:t<1.4?-.7:t<2.45?0:.7});A.personagem('pipa',890,1840,.74,{t,olharY:-1,olharX:t<2.45?-.7:0})}},
// 3. a criança escolhe
{quem:'narrador',fala:'Agora escolha: qual é a sua gotinha?',pausa:2.5,sons:[['pop',.1]],desenha(A,t,e){const k=i=>({dy:-abs(S(t*3.2+i*1.05))*22,ly:.9,fala:!e.falando&&t>1});plano(A,t,0,[k(0),k(1),k(2)],{todos:{olharX:S(t*1.6)*.8}});if(!e.falando&&t>1)A.texto('QUAL É A SUA?',540,275,128*(1+S(t*5)*.03),'#ffd23f')}},
// 4. cada um torce por uma
...[['fuba','Eu vou torcer pela amarela!'],['jaja','Eu vou torcer pela vermelha!'],['pipa','E eu vou torcer pela roxa!']].map(([n,f],j)=>({quem:n,fala:f,min:2.2,pausa:.1,sons:[['boing',.3]],desenha(A,t,e){const g=GO[n];plano(A,t+j*3,0,[0,1,2].map(i=>i===g?{dy:-abs(S(t*5))*42,s:1.22,emo:'ri'}:{}),{[n]:{boca:e.boca,...torce(t),emocao:'feliz'}})}})),
// 5. largada
{quem:'narrador',fala:'Três, dois, um, desce!',pausa:.2,min:3,sons:[['tum',.15],['tum',.8],['tum',1.42],['vup',2.05]],desenha(A,t,e){const tr=t<2.1?S(t*40)*3:0;plano(A,t,0,[0,1,2].map(i=>({dx:tr*(i%2?1:-1),sy:t<2.1?.92:1,ly:1,emo:'feliz'})),{todos:{olharY:-1,braco:-.4,emocao:'feliz'}});const k=[[.15,'3'],[.8,'2'],[1.42,'1'],[2.05,'DESCE!']].filter(q=>t>=q[0]).at(-1);if(k)A.texto(k[1],540,275,(k[1].length>1?170:200)*A.quica((t-k[0])/.4),'#ffd23f')}},
// 6. a vermelha dispara e dorme
{quem:'jaja',fala:'A vermelha saiu na frente!',min:3.4,pausa:.9,sons:[['vup',.4],['pop',1.85],['boing',2.15]],desenha(A,t,e){const d=t>e.dur*.62;perto(A,t,1+e.p,500,770,[{emo:d?'dorme':'ri',rot:d?.12:0},{},{}],'jaja',{boca:e.boca,...(d?{emocao:'surpreso',braco:.2}:{braco:[-.7+S(t*9)*.2,-.7-S(t*9)*.2]}),olharX:.6});if(d)A.texto('DORMIU?',540,320,140*A.quica((t-e.dur*.62)/.4),'#ffb3bd')}},
// 7. zigue-zague
{quem:'fuba',fala:'A amarela desce fazendo curvas!',min:3.5,pausa:1,sons:[['vup',.4],['vup',1],['vup',1.6],['vup',2.2],['vup',2.8]],desenha(A,t,e){const x=pos(1,2+e.p)[0];perto(A,t,2+e.p,520,790,[{emo:'dorme',rot:.12},{emo:'ri'},{}],'fuba',{boca:e.boca,giro:(x-520)/1100,olharX:cl((x-520)/90,-1,1),braco:[.1+(x-520)/250,.1-(x-520)/250]})}},
// 8. a folha vira escorregador
{quem:'pipa',fala:'A roxa vai escorregar na folhinha!',min:3.5,pausa:.9,sons:[['pop',1.05],['vup',1.4],['boing',2.8]],desenha(A,t,e){const p=e.p;perto(A,t,3+p,600,780,[{emo:'dorme',rot:.12},{olharX:1},{emo:p>.3&&p<.8?'ri':'feliz',rot:p>.3&&p<.72?-.3:0}],'pipa',{boca:e.boca,olharX:-(pos(2,3+p)[0]-760)/100*.8,braco:p>.3?-.7:.4,emocao:p>.8?'rindo':'feliz'})}},
// 9. torcida
{quem:'narrador',fala:'Chame a gotinha bem alto: desce!',pausa:2.8,sons:[['tum',.2]],desenha(A,t,e){const g=!e.falando&&t>1,f=g?S(t*30)*4:0;plano(A,t,4,[{emo:g?'feliz':'dorme',rot:g?0:.12,dx:f,ly:g?1:0},{dx:-f,lx:-.6,ly:g?1:0},{dx:f,ly:g?1:0}],{todos:g?{...torce(t),boca:.35+.35*S(t*9)}:{}});if(g)A.texto('DESCE, GOTINHA!',540,275,122*(1+S(t*9)*.04),'#ffd23f')}},
// 10. pergunta final
{quem:'narrador',fala:'Quem você acha que vai ganhar?',pausa:2.6,sons:[['vup',.4]],desenha(A,t,e){const p=e.p;cam(A,1.25,540,900,880,()=>{sala(A,t,5+p);folha(A,FOL[0],FOL[1],.86,FOL[2]);gotas(A,t,5+p,[{emo:'feliz',lx:p>.5?1:0},{lx:p>.5?-1:0},{lx:p>.6?-1:0}])});[['jaja',190,.74],['pipa',890,.74],['fuba',580,.74]].forEach(([n,x,s],i)=>A.personagem(n,x,1890,s,{t:t+i,vira:n==='jaja',olharY:-1,braco:.3+S(t*8+i)*.2,pulo:abs(S(t*4+i))*12}));if(!e.falando&&t>1)A.texto('QUEM GANHA?',540,315,130*(1+S(t*5)*.03),'#ffd23f')}},
// 11. juntas!
{quem:'fuba',fala:'As duas viraram uma gotona laranja!',min:3.7,pausa:.8,sons:[['vup',.3],['boing',.74],['plim',1.3]],desenha(A,t,e){const p=e.p,j=p>=JP;perto(A,t,6+p,500,930,[{emo:'surpresa',lx:1},{emo:'surpresa',lx:-1},{emo:j?'surpresa':'feliz',lx:-1},{emo:p<.45?'surpresa':'ri'}],'fuba',{boca:e.boca,emocao:p<JP+.05?'surpreso':'feliz',braco:j?-.75:.2,pulo:j?abs(S((t-1)*5))*24:0,olharX:-.3});if(j)A.texto('GOTONA!',540,320,170*A.quica((p-JP)*e.dur/.5),'#ffb347')}},
// 12. chegada
{quem:'jaja',fala:'Então as duas ganharam juntinhas!',min:3.2,pausa:.5,sons:[['vup',.4],['boing',1.35],['plim',1.6]],desenha(A,t,e){const p=e.p,f=p>.42,q=(t-.42*e.dur);sala(A,t,7+p);folha(A,FOL[0],FOL[1],.86,FOL[2]);if(f)A.confete(t,44);gotas(A,t,7+p,[{},{},{emo:'ri',lx:-1},{emo:'ri',sx:f?1+S(q*20)*.2*Math.exp(-q*5):1,sy:f?1-S(q*20)*.2*Math.exp(-q*5):1}]);turma(A,t,{todos:f?{...torce(t),emocao:'rindo'}:{braco:-.2},jaja:{boca:e.boca,...(f?torce(t):{}),emocao:'feliz'}})}},
// 13. a roxa desce na folha e dá a folhinha de presente
{quem:'pipa',fala:'A roxa trouxe uma folhinha!',min:3.6,sons:[['vup',.5],['plim',1.5],['vup',1.8],['boing',2.4]],desenha(A,t,e){const p=Math.min(e.p,.999),d=e.dur,fo=folhaFim(p),q=t-.66*d;sala(A,t,8+p);if(p<.5)folha(A,...fo);gotas(A,t,8+p,[{},{},{emo:'ri',lx:-1,rot:p>.12&&p<.42?S(t*9)*.12:0},{emo:p>.62&&p<.8?'surpresa':'ri',ly:-1,sy:q>0?1+S(q*16)*.1*Math.exp(-q*4):1}]);if(p>=.5)folha(A,...fo);turma(A,t,{todos:{olharX:.2},pipa:{boca:e.boca,braco:[.5,-.5+S(t*7)*.2]}})}},
// 14. gotona de cabinho verde: igual à laranja do Fubá
{quem:'fuba',fala:'Agora parece a minha laranja!',min:3.7,pausa:1.2,sons:[['plim',.2],['plim',2.45]],desenha(A,t,e){const f=t>2.4;sala(A,t,8.999);if(f)A.confete(t,40);gotas(A,t,8.999,[{},{},{emo:'ri',lx:-1,dy:f?-abs(S(t*6))*26:0},{emo:'ri'}]);folha(A,...folhaFim(.999));turma(A,t,{todos:f?{...torce(t),emocao:'rindo'}:{olharX:.1,braco:.3},fuba:{boca:e.boca,emocao:!e.falando&&f?'rindo':'feliz',braco:f?-.8:[.5,-1.1+S(t*8)*.12],pulo:f?abs(S(t*6))*26:0}});if(f)A.texto('FIM!',540,275,190*A.quica((t-2.4)/.5),'#ffd23f')}}];
module.exports={titulo:'A corrida de gotinhas 🌧️',
descricao:'Num dia de chuva, a turma olha a janela e torce por três gotinhas: a vermelha, a amarela e a roxa. Escolha a sua e chame bem alto para ela descer! No fim, a corrida tem uma surpresa. Em dia de chuva, olhe a janela fechada com um adulto por perto.\n#desenhoinfantil #chuva #turmadofubá',
capa:{texto:'QUAL GANHA?',t:40.2},musica:{bpm:122,tom:60,melodia:[7,null,4,7,9,null,7,null,5,4,2,null,4,null,null,null,7,null,4,7,11,null,9,null,7,5,2,4,0,null,null,null],baixo:[0,5,7,0,0,9,7,0]},cenas};
