// O bocejo que pega: um bocejinho voa de boca em boca na praia, passa pela nuvem, pelo sol e chega na lua.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,p)=>a+(b-a)*p,sv=p=>{p=cl(p);return p*p*(3-2*p)};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,p)=>{const x=hex(a),y=hex(b);return'rgb('+x.map((v,i)=>Math.round(lp(v,y[i],cl(p))))+')'};
const traco=(c,cor,lw=9)=>{if(cor){c.fillStyle=cor;c.fill()}c.strokeStyle=L;c.lineWidth=lw;c.lineCap=c.lineJoin='round';c.stroke()};
// curva do bocejo: abre devagar, segura e fecha
const boc=(t,a,d)=>sv((t-a)/(d*.35))*(1-sv((t-a-d*.74)/(d*.26)));
// boca de bocejo com língua
const bocao=(A,x,y,rx,ry,b)=>{if(b<.06)return;const c=A.c;c.save();c.beginPath();c.ellipse(x,y,rx*(.45+.55*b),ry*b,0,0,2*PI);c.fillStyle='#8f2a44';c.fill();c.clip();A.elipse(x,y+ry*b*.72,rx*.7,ry*b*.5,'#ff8296',0);c.restore();c.beginPath();c.ellipse(x,y,rx*(.45+.55*b),ry*b,0,0,2*PI);traco(c,null,Math.min(9,rx*.18))};
// rosto simples para nuvem, sol, lua e siri. o: b bocejo, ox/oy olhar, dorme
function rosto(A,x,y,s,o={}){A.grupo(x,y,s,0,()=>{const c=A.c,b=o.b||0,f=o.dorme||b>.3||(o.t||0)%3.7<.13;for(const d of[-1,1]){if(f){c.beginPath();c.arc(d*48,-22,20,.1,PI-.1);c.strokeStyle=L;c.lineWidth=8;c.lineCap='round';c.stroke()}else{A.circulo(d*48,-22,24,'#fff',6);A.circulo(d*48+(o.ox||0)*9,-22+(o.oy||0)*9,14,L,0);A.circulo(d*48+(o.ox||0)*9-5,-28+(o.oy||0)*9,5,'#fff',0)}A.elipse(d*84,14,18,11,'#ff9d9d',0)}
 if(b>.06)bocao(A,0,34+b*14,42,52,b);else{c.beginPath();c.arc(0,10,20,.25,PI-.25);c.strokeStyle=L;c.lineWidth=8;c.lineCap='round';c.stroke()}
 if(b>.5)for(const d of[-1,1])A.elipse(d*80,-26,7,10,'#8fe0ff',4)})}
function nuvem(A,x,y,s,h=0,o){A.grupo(x,y,s,0,()=>{const c=A.c,f=()=>{c.beginPath();c.moveTo(-150,70);c.bezierCurveTo(-235,70,-235,-40,-150,-42);c.bezierCurveTo(-140,-130,-30,-150,10,-92);c.bezierCurveTo(60,-140,150,-110,146,-38);c.bezierCurveTo(230,-38,230,70,150,70);c.closePath()};f();if(o)traco(c,mix('#fff3ee','#a79be0',h),9);else{c.fillStyle=mix('#ffdccf','#6d62b5',h);c.fill()}if(o)rosto(A,0,-8,.85,o)})}
function sol(A,x,y,s,t,o={}){A.grupo(x,y,s,0,()=>{const c=A.c;A.grupo(0,0,1,t*.15,()=>{for(let i=0;i<12;i++){c.rotate(PI/6);A.caixa(-13,160,26,54+S(t*3+i)*6,13,'#ffb62e',0)}});A.circulo(0,0,140,'#ffd34d',9);rosto(A,0,-4,1,{t,...o})})}
function lua(A,x,y,s,t,o={}){A.grupo(x,y,s,S(t*1.3)*.03,()=>{A.circulo(0,0,215,'rgba(255,241,184,.13)',0);A.circulo(0,0,140,'#fff1b8',9);A.circulo(-88,-74,17,'#f0dc94',0);A.circulo(78,-88,12,'#f0dc94',0);A.circulo(66,92,20,'#f0dc94',0);rosto(A,0,0,1,{t,...o})})}
// coqueiro, vento inclina a copa
function coqueiro(A,x,y,s,t,v=0){A.grupo(x,y,s,0,()=>{const c=A.c,k=S(t*1.6)*12+v*170,tr=()=>{c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-30,-320,55+k,-600)};tr();c.lineCap='round';c.strokeStyle=L;c.lineWidth=62;c.stroke();tr();c.strokeStyle='#a8744a';c.lineWidth=45;c.stroke();for(let i=1;i<8;i++){const p=i/8,q=1-p,X=2*q*p*-30+p*p*(55+k),Y=2*q*p*-320+p*p*-600;A.linha([[X-17,Y],[X+17,Y-7]],'#855633',7)}
 A.grupo(55+k,-600,1,v*.5,()=>{for(const[a,l]of[[-2.75,250],[-.35,250],[-2.2,270],[-.95,270],[-1.57,230]]){const u=a+S(t*1.8+a)*.05+v*.35,ex=C(u)*l,ey=S(u)*l+95;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(C(u)*l*.6,S(u)*l*.6-75,ex,ey);c.quadraticCurveTo(C(u)*l*.5,S(u)*l*.5+20,0,0);c.closePath();traco(c,'#4fae5a',8)}A.circulo(-22,16,27,'#7d5336',7);A.circulo(24,22,27,'#7d5336',7)})})}
// praia: h 0 fim de tarde, 1 noite. sy altura do sol (nulo esconde)
function praia(A,t,h=0,o={}){const c=A.c,g=c.createLinearGradient(0,0,0,1120);g.addColorStop(0,mix('#8d86e0','#211d55',h));g.addColorStop(.55,mix('#ffb0a0','#463d94',h));g.addColorStop(1,mix('#ffd98f','#6d5cb5',h));c.fillStyle=g;c.fillRect(0,0,1080,1920);
 if(h>0){for(let i=0;i<44;i++){c.globalAlpha=h*(.6+.35*S(t*1.6+i));A.circulo((i*667.4)%1080,(i*i*37+i*211)%1010,4+i%4,'#fff6c9',0)}c.globalAlpha=1}
 for(const[x,y,s]of[[180,330,.5],[620,250,.36]])nuvem(A,(x+t*9+200)%1500-200,y,s,h);
 o.ceu&&o.ceu();
 c.fillStyle=mix('#3f9fc4','#2b3f86',h);c.fillRect(0,1110,1080,400);const lx=o.lx??800;for(let k=0;k<6;k++)A.caixa(lx-(95-k*9)+S(t*2+k)*14,1128+k*36,190-k*18,12,6,mix('#ffd98f','#d9d2f0',h),0);
 for(let k=0;k<3;k++){c.beginPath();for(let x=0;x<=1080;x+=20)c.lineTo(x,1160+k*70+S(x/70+t*1.5+k)*9);c.strokeStyle=mix('#9fdcea','#5a70b8',h);c.lineWidth=7;c.stroke()}
 const mar=S(t*.9)*16;for(const[d,k]of[[0,mix('#fff4e2','#8f95cf',h)],[18,mix('#dba878','#66589a',h)],[62,mix('#f3cd92','#7d6ca8',h)]]){c.beginPath();c.moveTo(0,1920);for(let x=0;x<=1080;x+=30)c.lineTo(x,1350+d+(d<60?mar:0)+S(x/210+1)*18);c.lineTo(1080,1920);c.fillStyle=k;c.fill()}
 for(let i=0;i<22;i++)A.elipse((i*283+70)%1080,1470+(i*137)%420,9,5,mix('#d9ad70','#6a5b96',h),0);
 A.grupo(120,1835,.7,-.3,()=>A.estrela(0,0,50,mix('#ff8d6b','#b0689a',h)));A.grupo(955,1850,.8,.2,()=>{c.beginPath();c.moveTo(0,30);c.lineTo(-46,-14);c.quadraticCurveTo(0,-66,46,-14);c.closePath();traco(c,mix('#ffd9e4','#b9a0d6',h),7);for(const q of[-20,0,20])A.linha([[0,22],[q,-30]],mix('#f2a3bb','#8f6fb5',h),5)})}
// personagem que boceja (b 0..1), com queixo que desce
function gente(A,n,x,y,s,t,b=0,o={}){const br=o.braco??.7,q=Array.isArray(br)?br:[br,br],p={t,...o,braco:q.map(v=>lp(v,-1.15,b)),giro:(o.giro||0)-.05*b};if(b>.25)p.pisca=true;if(b>.02)p.boca=n==='pipa'?b*1.5:0;A.personagem(n,x,y,s,p);if(n==='pipa'){if(b>.6)cima(A,x,y,s,t,p,()=>{for(const d of[-1,1])A.elipse(d*60+d*42,-440,8,12,'#8fe0ff',5)});return}if(b<.05)return;
 cima(A,x,y,s,t,p,()=>{if(n==='fuba'){A.caixa(-86,-442,172,122+62*b,58,'#a86c40',8);A.elipse(-28,-414,11,8,L,0);A.elipse(28,-414,11,8,L,0);bocao(A,0,-352+34*b,54,62,b)}
  else{A.caixa(-178,-462,356,142+66*b,70,'#7bdc75',9);A.elipse(-38,-438,10,8,L,0);A.elipse(38,-438,10,8,L,0);A.elipse(-138,-405,28,18,'#ff9d9d',0);A.elipse(138,-405,28,18,'#ff9d9d',0);bocao(A,0,-385+40*b,98,64,b);for(const d of[-1,1])A.poli([[d*50-13,-402+4*b],[d*50+13,-402+4*b],[d*50,-374+4*b]],'#fff',5)}
  if(b>.6)for(const d of[-1,1])A.elipse(d*(n==='fuba'?132:126),n==='fuba'?-455:-540,8,12,'#8fe0ff',5)})}
const cima=(A,x,y,s,t,o,fn)=>{const r=1+S(t*3)*.012;A.grupo(x,y-(o.pulo||0),[s*(o.vira?-1:1)/r,s*r],o.giro||0,fn)};
// o bocejinho: um sopro lilás com carinha de sono
function sopro(A,x,y,s,t,o={}){A.grupo(x,y,s,S(t*5)*.12,()=>{const c=A.c;c.beginPath();c.moveTo(-62,34);c.bezierCurveTo(-118,30,-104,-46,-52,-38);c.bezierCurveTo(-44,-94,44,-96,54,-40);c.bezierCurveTo(108,-44,112,34,58,36);c.bezierCurveTo(40,66,-40,66,-62,34);c.closePath();traco(c,'#e9dcff',8);
 for(const d of[-1,1]){c.beginPath();c.arc(d*28,-16,12,.1,PI-.1);c.strokeStyle=L;c.lineWidth=6;c.lineCap='round';c.stroke();A.elipse(d*50,8,11,7,'#ffb0c8',0)}const b=o.b??.45;if(o.dorme){c.beginPath();c.arc(0,6,10,.2,PI-.2);c.stroke()}else bocao(A,0,18,17,24,b)})}
// voo do bocejinho: caminho f(p), com rastro
function voo(A,p,f,s,t){if(p<=0||p>=1)return;for(let i=6;i>0;i--){const q=p-i*.05;if(q<=0)continue;const[x,y]=f(q);A.c.save();A.c.globalAlpha=.75-i*.1;A.circulo(x+S(t*6+i)*10,y+C(t*6+i)*10,(24-i*3)*s,'#e9dcff',4);A.c.restore()}const[x,y]=f(p);sopro(A,x,y,s*Math.min(1,p*7+.2),t)}
const arco=(x0,y0,x1,y1,h)=>p=>[lp(x0,x1,p),lp(y0,y1,p)-S(p*PI)*h];
function siri(A,x,y,s,t,o={}){A.grupo(x,y,s,0,()=>{const c=A.c,b=o.b||0;for(const d of[-1,1]){for(let i=0;i<3;i++)A.linha([[d*(70+i*18),-40+i*8],[d*(125+i*14),-34+i*18+S(t*6+i)*3],[d*(130+i*8),2]],L,15);const ax=d*150,ay=-120-b*95+S(t*3+d)*6;A.linha([[d*95,-70],[d*150,-80-b*40],[ax,ay]],L,30);A.linha([[d*95,-70],[d*150,-80-b*40],[ax,ay]],'#ff7a55',15);A.grupo(ax,ay-24,1,d*(.25+b*.2),()=>{c.beginPath();c.moveTo(-10,30);c.bezierCurveTo(-60,10,-52,-62,-14,-64);c.lineTo(0,-20);c.lineTo(20,-64);c.bezierCurveTo(56,-54,56,14,10,30);c.closePath();traco(c,'#ff7a55',8)})}
  for(const d of[-1,1]){A.linha([[d*38,-120],[d*42,-158]],L,12);A.circulo(d*42,-172,26,o.dorme||b>.3?'#ff9a78':'#fff',7);if(o.dorme||b>.3){c.beginPath();c.arc(d*42,-174,14,.1,PI-.1);c.strokeStyle=L;c.lineWidth=7;c.stroke()}else A.circulo(d*42+(o.ox||0)*8,-172+(o.oy||0)*8,13,L,0)}
  A.elipse(0,-72,125,72+b*8,'#ff7a55',9);A.elipse(-76,-62,18,11,'#ffb39c',0);A.elipse(76,-62,18,11,'#ffb39c',0);if(b>.05)bocao(A,0,-62,44,42,b);else{c.beginPath();c.arc(0,-76,24,.25,PI-.25);c.strokeStyle=L;c.lineWidth=8;c.stroke()}
  if(o.dorme){const r=24+S(t*2.4)*11;A.circulo(30+r*.7,-66-r*.5,r,'rgba(190,235,255,.8)',5);A.circulo(24+r*.6,-72-r*.7,r*.2,'#fff',0)}})}
const zz=(A,x,y,t,s=1)=>{for(let i=0;i<3;i++){const q=((t*.4+i/3)%1+1)%1;A.c.save();A.c.globalAlpha=S(q*PI);A.texto('Z',x+q*70*s+S(q*6)*12,y-q*170*s,(40+q*40)*s,'#cfe0ff');A.c.restore()}};
const SOL=[800,790];
// Jajá tapa a boca com as mãos; Fubá enche as bochechas e sobe feito balão
function jajaSegura(A,t,tr,on){const j={t,braco:on?-1.95:.7,olharX:on?0:.8,pisca:false};A.personagem('jaja',180+tr,1590,.86,j);if(on)cima(A,180+tr,1590,.86,t,j,()=>{for(const d of[-1,1])A.elipse(d*46,-372,56,38,'#5fcb62',9,d*-.35)})}
function fubaSegura(A,t,tr,on,k,boca){const o={t,boca:on?0:boca,braco:on?[-.1+S(t*30)*.12,-.1-S(t*30)*.12]:[-.6,-.6],pulo:on?k*150+S(t*5)*10*(1-k):0,pisca:false,olharY:on?.7:0};A.personagem('fuba',525+tr,1790,.92,o);if(on)cima(A,525+tr,1790,.92,t,o,()=>{A.caixa(-86,-442,172,122,58,'#a86c40',8);A.elipse(-28,-416,11,8,L,0);A.elipse(28,-416,11,8,L,0);const r=34+k*50;for(const d of[-1,1]){A.circulo(d*(78+k*40),-372,r,mix('#d8935f','#ff9a90',k),8);A.elipse(d*(66+k*36),-372-r*.45,r*.3,r*.16,'rgba(255,255,255,.55)',0)}A.linha([[-24,-362],[-12,-370],[0,-362],[12,-370],[24,-362]],L,9)})}
const cenas=[
// 1. gancho: bocejo gigante do Fubá
{quem:'narrador',fala:'O Fubá deu um bocejo bem grande!',min:3.9,sons:[['vup',.35],['pop',2.35],['vup',2.5]],desenha(A,t){praia(A,t,0,{ceu:()=>sol(A,840,640,.8,t,{ox:-.6,oy:.4})});const b=boc(t,.15,2.7),s=lp(1.5,1.72,sv(t/1.2));gente(A,'fuba',500,1760,s,t+.4,b,{olharX:t>2.8?1:0,olharY:t>2.8?-.5:0,braco:.6});voo(A,(t-2.3)/1.6,arco(600,1290,1260,1250,-70),1.5,t)}},
// 2. o Jajá pega
{quem:'jaja',fala:'Eu não estou com sono nenhum!',pausa:2.35,sons:[['pop',.1],['plim',2.35],['vup',2.7]],desenha(A,t,e){praia(A,t+5,0,{ceu:()=>sol(A,840,680,.8,t,{ox:-.6,oy:.4})});const f=t-(e.dur-2.35),b=boc(f,.3,1.65);if(f<.3)voo(A,cl((t+.2)/(e.dur-2.05)),p=>[lp(-120,215,p*p),lp(700,1000,p)+S(p*12)*70],1.05,t);
 gente(A,'jaja',520,1740,1.45,t,b,{boca:e.boca,emocao:f>.05&&f<.45?'surpreso':'feliz',olharX:-.9,olharY:f<.4?-.3:0,braco:e.falando?[.2+S(t*7)*.15,-.7]:.7});voo(A,(f-1.55)/.8,arco(560,1240,1250,1280,-60),1.2,t)}},
// 3. a Pipa também
{quem:'pipa',fala:'Em mim, esse bocejo não pega!',pausa:2.35,sons:[['pop',.1],['plim',2.4],['vup',2.7]],desenha(A,t,e){praia(A,t+10,0,{ceu:()=>sol(A,840,720,.8,t,{ox:-.6,oy:.4})});const f=t-(e.dur-2.35),b=boc(f,.3,1.65);if(f<.3)voo(A,cl((t+.2)/(e.dur-2.05)),p=>[lp(-120,235,p*p),lp(650,980,p)+C(p*13)*80],1.05,t);
 gente(A,'pipa',500,1740,1.45,t,b,{boca:e.boca,emocao:f>.05&&f<.45?'surpreso':'feliz',olharX:-.7,olharY:f<.4?-.4:0,braco:e.falando?[.9,.9]:.7,giro:e.falando?S(t*8)*.05:0});voo(A,(f-1.55)/.8,arco(560,1340,1250,1680,0),1.1,t)}},
// 4. o siri
{quem:'narrador',fala:'Até o siri pegou o bocejo!',min:3.9,sons:[['pop',.1],['boing',.9],['vup',1.3],['pop',3.2]],desenha(A,t){praia(A,t+15,0,{ceu:()=>sol(A,840,750,.8,t,{ox:-.6,oy:.4})});const b=boc(t,.85,2.1),dz=t>3;
 [['jaja',210],['pipa',840],['fuba',520]].forEach(([n,x],i)=>gente(A,n,x,i>1?1500:1470,.72,t+i,0,{olharY:1,olharX:[.6,-.5,0][i],emocao:t>3.1?'rindo':'surpreso',braco:.3}));
 voo(A,cl(.15+t*.9),arco(-140,1640,330,1660,110),.95,t);siri(A,540,1790-abs(S(t*5))*12*(t<.8),1.45,t,{b,dorme:dz,oy:-.8,ox:-.3});if(dz)zz(A,760,1590,t);voo(A,(t-2.6)/1.3,arco(620,1700,1230,1540,30),1,t)}},
// 5. quem agora?
{quem:'narrador',fala:'Quem vai bocejar agora?',pausa:2.6,sons:[['pop',.15],['vup',2.2],['vup',3.6]],desenha(A,t,e){praia(A,t+20,0,{ceu:()=>{nuvem(A,300,800,1.05,0,{t,ox:S(t*1.7),oy:-.5});sol(A,815,850,.92,t+1,{ox:S(t*1.7),oy:-.5})}});
 [['jaja',200],['pipa',830],['fuba',520]].forEach(([n,x],i)=>gente(A,n,x,i>1?1660:1610,.8,t+i,0,{olharY:-1,olharX:S(t*1.7)*.9,braco:.5}));siri(A,730,1850,.7,t,{dorme:true});
 const x=555+S(t*1.7)*290,y=600+S(t*3.4)*45;for(let i=4;i>0;i--){const q=t-i*.09;A.circulo(555+S(q*1.7)*290,600+S(q*3.4)*45+i*4,24-i*4,'#e9dcff',4)}sopro(A,x,y,1.05,t);if(!e.falando&&t>1)A.texto('QUEM AGORA?',540,390,140*A.quica((t-1)/.6)*(1+S(t*5)*.02),'#ffd23f')}},
// 6. a nuvem sopra
{quem:'narrador',fala:'Foi a nuvem! O bocejo dela virou vento!',min:4,sons:[['plim',.1],['vup',1],['vup',1.6],['vup',2.2]],desenha(A,t){const b=boc(t,.3,2.9),v=b;praia(A,t+25,0,{lx:870,ceu:()=>{sol(A,870,930,.72,t+1,{ox:-1,oy:-.4});}});coqueiro(A,95,1500,1.05,t,v*.8);
 nuvem(A,380,600,1.65+b*.12,0,{t,b,ox:.4,oy:.8});const c=A.c;if(v>.1)for(let i=0;i<7;i++){const q=(t*1.1+i/7)%1,X=440+q*760,Y=760+i*95+q*110;c.save();c.globalAlpha=S(q*PI)*v;c.beginPath();c.moveTo(X,Y);c.bezierCurveTo(X+90,Y-40,X+140,Y+45,X+230,Y);c.strokeStyle='#fff';c.lineWidth=13;c.lineCap='round';c.stroke();c.restore()}
 [['jaja',300],['fuba',560],['pipa',810]].forEach(([n,x],i)=>gente(A,n,x+v*(18+S(t*24+i)*4),1660+(i===1)*55,.76,t+i,0,{giro:v*.2,braco:[lp(.6,-.9,v),lp(.6,-.1,v)],emocao:v>.3?'surpreso':'rindo',olharX:-.7,olharY:-.8}))}},
// 7. o sol se põe
{quem:'narrador',fala:'O sol bocejou e foi dormir.',min:4.35,sons:[['vup',.5],['plim',3.6]],desenha(A,t){const b=boc(t,.25,2.3),d=sv((t-2.2)/1.9),h=sv((t-2.2)/2.1);praia(A,t+30,h,{lx:540,ceu:()=>sol(A,540,lp(760,1560,d),1.5+b*.1,t,{b,dorme:t>2.3})});
 [['jaja',190],['pipa',880],['fuba',540]].forEach(([n,x],i)=>gente(A,n,x,i>1?1770:1720,.72,t+i,0,{olharY:-.6,olharX:[.7,-.7,0][i],braco:t>2.6?[.6,-.9+S(t*8+i)*.25]:.6}))}},
// 8. a turma tenta segurar
{quem:'fuba',fala:'Vamos segurar! Boca bem fechada!',pausa:3,sons:[['pop',.1],['boing',3.2],['boing',4.2],['boing',5.2]],desenha(A,t,e){const f=t-(e.dur-3),k=sv(f/2.8),on=f>0,tr=on?S(t*42)*(2+k*5):0;praia(A,t+35,1,{ceu:()=>lua(A,810,600,.62,t,{ox:-.6,oy:.8})});
 jajaSegura(A,t,tr,on);A.personagem('pipa',875,1590,.78,{t,pisca:false,braco:on?[-.5+S(t*14)*.5,-.5-S(t*14)*.5]:.7,pulo:on?abs(S(t*7))*70:0,giro:on?S(t*7)*.12:0,olharX:on?S(t*9):-.8,olharY:on?-.8:0});fubaSegura(A,t,tr,on,k,e.boca);
 if(on)A.texto('SEGURA!',540+tr*.6,390,170*A.quica(f/.5)*(1+k*.12),'#ffd23f')}},
// 9. não deu: os bocejos escapam e a criança boceja junto
{quem:'pipa',fala:'Não aguento! Vamos bocejar bem grande!',pausa:3.2,sons:[['boing',.1],['pop',3.6],['pop',3.9],['vup',4.1],['pop',4.5],['plim',6.1]],desenha(A,t,e){const f=t-(e.dur-3.2),b=boc(f,.05,2.8);praia(A,t+42,1,{ceu:()=>lua(A,810,600,.62,t,{ox:-.6,oy:.8})});
 for(let i=0;i<9;i++){const q=(f-.5-i*.17)/1.9,x0=[185,540,850][i%3],a=-PI/2+(i-4)*.2;voo(A,q,p=>[x0+C(a)*p*560+S(p*9+i)*35,[1230,1400,1270][i%3]-p*1500],.62+i%3*.14,t+i)}
 const tr=S(t*46)*7,seg=f<0,r=f>2.7;if(seg)jajaSegura(A,t,tr,true);else gente(A,'jaja',180,1590,.86,t,b,{emocao:r?'rindo':'feliz'});
 gente(A,'pipa',875,1590,.78,t,b,{boca:e.boca,braco:seg?[-.4,.5]:.7,emocao:r?'rindo':'feliz'});if(seg)fubaSegura(A,t,tr,true,1,0);else gente(A,'fuba',525,1790,.92,t,b,{pulo:150*(1-sv(f/.45)),emocao:r?'rindo':'feliz'});
 if(b>.05)A.texto('UAAAH!',540,390,120+b*85,'#d9c6ff')}},
// 10. e a lua?
{quem:'narrador',fala:'Será que a lua também pega?',pausa:2.6,sons:[['pop',.1],['vup',2.4],['vup',3.8]],desenha(A,t,e){const P=u=>{const a=PI/2+S(u*1.9)*1.75;return[540+C(a)*335,730+S(a)*275]},[x,y]=P(t);praia(A,t+52,1,{lx:540,ceu:()=>{lua(A,540,730,1.3,t,{ox:cl((x-540)/220,-1,1),oy:cl((y-730)/200,-1,1)})}});
 [['jaja',200],['pipa',850],['fuba',530]].forEach(([n,xx],i)=>gente(A,n,xx,i>1?1770:1720,.74,t+i,0,{olharY:-1,olharX:[.6,-.6,0][i],emocao:'feliz',braco:.4}));for(let i=5;i>0;i--){const q=P(t-i*.09);A.circulo(q[0],q[1],26-i*4,'#e9dcff',4)}sopro(A,x,y,1.05,t);
 if(!e.falando&&t>1)A.texto('SERÁ?',540,400,175*A.quica((t-1.8)/.6),'#ffd23f')}},
// 11. a lua boceja
{quem:'narrador',fala:'Pegou sim! A lua bocejou também!',min:3.7,sons:[['plim',.1],['vup',.8],['boing',3]],desenha(A,t){const b=boc(t,.25,2.8);praia(A,t+58,1,{lx:540,ceu:()=>{lua(A,540,730,1.55+b*.15,t,{b,dorme:t>2.8});for(let i=0;i<4;i++){const[x,y]=[[140,420],[930,430],[120,960],[950,980]][i],bb=boc(t,.7+i*.25,2);A.estrela(x,y,72+bb*12,'#ffe27a',S(t*2+i)*.1);rosto(A,x,y+8,.4,{t:t+i,b:bb,dorme:t>2.9})}}});
 [['jaja',200],['pipa',850],['fuba',530]].forEach(([n,x],i)=>gente(A,n,x,i>1?1770:1720,.74,t+i,0,{olharY:-1,emocao:t>.5?'rindo':'surpreso',braco:-.7+S(t*7+i)*.2,pulo:abs(S(t*5+i))*24}))}},
// 12. todos dormem, até o bocejinho; e você?
{quem:'narrador',fala:'E você, já pegou o bocejo?',pausa:2.9,sons:[['pop',.1],['plim',3.2]],desenha(A,t,e){const c=A.c,f=t-(e.dur-2.9);praia(A,t+62,1,{lx:760,ceu:()=>lua(A,760,640,.8,t,{dorme:true})});coqueiro(A,110,1500,.95,t);const r=S(t*2)*.025;
 A.personagem('jaja',225,1690,.86,{t,emocao:'dormindo',giro:.06+r,braco:.9});A.personagem('pipa',845,1690,.86,{t,emocao:'dormindo',giro:-.06-r,braco:.9});A.personagem('fuba',535,1700,.92,{t,emocao:'dormindo',braco:.9});
 const o=S(t*2)*8,pano=()=>{c.beginPath();c.moveTo(65,1515+o);c.quadraticCurveTo(300,1478-o,540,1500+o);c.quadraticCurveTo(790,1478-o,1015,1515+o);c.lineTo(1030,1735);c.quadraticCurveTo(540,1772,50,1735);c.closePath()};pano();c.fillStyle='#4fb6c9';c.fill();c.save();c.clip();for(let i=0;i<9;i++)A.poli([[60+i*130,1400],[120+i*130,1400],[110+i*130,1800],[50+i*130,1800]],'#fff3dd',0);c.restore();pano();traco(c,null,10);siri(A,745,1865,.62,t,{dorme:true});
 const p=sv(t/1.6),x=lp(250,535,p),y=lp(700,1010,p)-S(p*PI)*60,b=boc(t,1.5,1.6);if(f<1.4)sopro(A,x,y,1.05,t,{b:Math.max(.2,b)});else sopro(A,x,y,1.05,t*.4,{dorme:true});zz(A,280,1080,t);zz(A,900,1040,t+1.2);
 if(f>1.7)A.texto('BOA NOITE!',540,400,160*A.quica((f-1.7)/.6),'#ffd23f')}}];
module.exports={titulo:'O bocejo que pega 🥱',
descricao:'O Fubá bocejou na praia e o bocejo saiu voando! Ele passa pelo Jajá, pela Pipa, pelo siri e vai subindo até o céu. Tente segurar o seu e depois boceje bem grande, com um adulto pertinho, na hora de descansar.\n#desenhoinfantil #bocejo #turmadofubá',
capa:{texto:'UAAAH!',t:1.4},musica:{bpm:84,tom:60,melodia:[7,null,4,null,9,null,7,null,5,null,4,null,2,null,null,null,4,null,2,null,7,null,5,null,4,2,0,null,0,null,null,null],baixo:[0,9,5,7,0,5,7,0]},cenas};
