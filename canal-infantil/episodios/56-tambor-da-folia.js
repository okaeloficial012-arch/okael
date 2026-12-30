// O tambor da folia: batida forte (TUM, bolona vermelha) e fraca (tim, bolinha azul). No fim o tambor para, mas a batida continua: é o coração do Fubá.
// Toda cena dura um número inteiro de tempos (min = n*B), então som, bolinha e palavra caem juntos no tempo da música. Ritmos próprios: TUM tim TUM tim e TUM tim tim TUM.
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,p)=>a+(b-a)*p,su=p=>{p=cl(p);return p*p*(3-2*p)},mod=(v,n)=>((v%n)+n)%n;
const tr=(c,cor,w)=>{c.strokeStyle=cor;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke()};
const BPM=110,B=60/BPM,VM='#ff5468',AZ='#4fb6f2';
// batidas: [tempo, 1 forte | 0 fraca]
const seq=(ini,s)=>[...s].map((k,i)=>[ini+i,k==='T'?1:0,k]).filter(h=>h[2]!=='-');
const sons=hs=>hs.flatMap(([b,f])=>f?Array.from({length:5},()=>['tum',b*B]):[['pop',b*B]]);
const ult=(t,hs)=>{let r=null;for(const h of hs)if(t>=h[0]*B)r=h;return r}; // última batida que já soou
const eco=(t,hs,f,k=6)=>{let v=0;for(const h of hs)if(h[1]===f&&t>=h[0]*B)v=Math.max(v,Math.exp(-(t-h[0]*B)*k));return v};
const gesto=(t,hs,f)=>{let v=0;for(const h of hs)if(f==null||h[1]===f){const d=t-h[0]*B;if(d>=0)v=Math.max(v,Math.exp(-d*8));else if(d>-.2)v=Math.max(v,su(1+d/.2))}return v}; // chega em 1 na batida
const salto=(t,hs,h=150)=>{const u=ult(t,hs);if(!u||!u[1])return 0;const d=(t-u[0]*B)/(B*.92);return d<1?S(d*PI)*h:0};
const cosq=(t,hs)=>eco(t,hs,0,4)*S(t*48)*.045;
// ---- praça no fim da tarde
function casa(A,x,y,w,h,k,k2,i){A.caixa(x,y-h,w,h,8,k,8);A.poli([[x-16,y-h+6],[x+w/2,y-h-86],[x+w+16,y-h+6]],k2,8);A.caixa(x+w/2-34,y-128,68,128,[34,34,0,0],k2,7);A.circulo(x+w/2+16,y-60,6,'#ffd23f',0);for(const l of[0,1]){const X=x+(l?w-66:20);A.caixa(X,y-h+42,46,58,8,'#fff3c4',7);A.linha([[X+23,y-h+44],[X+23,y-h+98]],L,5)}A.circulo(x+w/2,y-h-26,17,'#fff3c4',6)}
function praca(A,t,hs=[]){const c=A.c,g=c.createLinearGradient(0,0,0,1200);g.addColorStop(0,'#8f7be0');g.addColorStop(.55,'#ffb39a');g.addColorStop(1,'#ffe6b0');c.fillStyle=g;c.fillRect(0,0,1080,1920);const p=salto(t,hs,16);
 A.circulo(200,760,120,'#fff0c2',0);for(const[x,y,s,v]of[[760,270,.9,8],[180,330,.7,11]])A.grupo(mod(t*v+x+180,1440)-180,y,s,0,()=>{c.fillStyle='#ffe1d8';c.beginPath();c.arc(-70,10,50,0,7);c.arc(0,-20,70,0,7);c.arc(75,10,52,0,7);c.fill();c.fillRect(-75,5,150,57)});
 for(const[x,r]of[[30,130],[330,110],[560,140],[830,120],[1060,150]])A.circulo(x,1130,r,'#7fb98a',0);
 [[-40,215,215,'#ffcf5a','#e2653f'],[195,205,265,'#7fd3d6','#3b7fb0'],[420,240,205,'#ff9fb4','#b0487e'],[680,200,275,'#b8e08a','#4f9a5c'],[900,220,225,'#c6a8f2','#7450b8']].forEach(([x,w,h,k,k2],i)=>casa(A,x,1215-p*(i%2?1:.6),w,h,k,k2,i));
 c.fillStyle='#efc391';c.fillRect(0,1205,1080,720);A.linha([[0,1207],[1080,1207]],L,8);for(let j=0;j<8;j++){const y=1250+j*j*7+j*50;A.linha([[0,y],[1080,y]],'#dca873',6);for(let i=0;i<7;i++){const x=540+(i-3+(j%2)*.5)*(170+j*16);A.linha([[x,y],[540+(i-3+(j%2)*.5)*(186+j*16),y+58+j*13]],'#dca873',6)}}
 // fitas penduradas no alto da praça
 const cor=[VM,'#ffd23f','#4fb6f2','#6fd07a','#ff9f2e','#b98af5'];c.beginPath();c.moveTo(-10,96);c.quadraticCurveTo(540,210,1090,96);tr(c,L,8);for(let i=0;i<19;i++){const x=18+i*58,u=x/1080,y=96+4*u*(1-u)*57,w=S(t*2.4+i*.7)*12+eco(t,hs,1,5)*S(t*30+i)*14,h=92+(i%3)*22;c.beginPath();c.moveTo(x-12,y);c.quadraticCurveTo(x-12+w*.4,y+h*.5,x-12+w,y+h);c.lineTo(x+w,y+h-16);c.lineTo(x+12+w,y+h);c.quadraticCurveTo(x+12+w*.4,y+h*.5,x+12,y);c.closePath();c.fillStyle=cor[i%6];c.fill();tr(c,L,5)}}
// ---- tambor: x,y = chão; couro no alto (y-350). v = força 0..1 (amassa), tr = tremidinha
const HT=350;
function tambor(A,x,y,s,v=0,tre=0,t=0){const c=A.c;c.save();c.globalAlpha=.18;A.elipse(x,y+6,330*s,40*s,'#000',0);c.restore();A.grupo(x+tre*5,y,[s*(1+v*.05),s*(1-v*.07)],0,()=>{
 c.beginPath();c.moveTo(-290,-HT);c.lineTo(-262,-30);c.quadraticCurveTo(0,42,262,-30);c.lineTo(290,-HT);c.closePath();c.fillStyle='#ff6a4d';c.fill();c.save();c.clip();for(const[a,k]of[[-250,'#ff8b6b'],[190,'#e2523a']])A.caixa(a,-HT,a<0?70:120,420,0,k,0);
 for(let i=-3;i<=3;i++){const a=i*84;A.linha([[a-42,-268],[a,-72],[a+42,-268]],L,20);A.linha([[a-42,-268],[a,-72],[a+42,-268]],'#fff3dd',9)}c.restore();
 c.beginPath();c.moveTo(-290,-HT);c.lineTo(-262,-30);c.quadraticCurveTo(0,42,262,-30);c.lineTo(290,-HT);tr(c,L,11);
 const aro=(y0,r,k)=>{c.beginPath();c.moveTo(-r,y0);c.quadraticCurveTo(0,y0+84,r,y0);tr(c,L,52);c.beginPath();c.moveTo(-r,y0);c.quadraticCurveTo(0,y0+84,r,y0);tr(c,k,34)};aro(-44,264,'#ffd23f');aro(-HT+30,289,'#ffd23f');
 A.elipse(0,-HT,296,72,'#ffd23f',10);A.elipse(0,-HT+v*10,262,56-v*8,'#fff6e2',8);A.elipse(0,-HT+v*14,120,22,'#f3dfb8',0);
 // laço de fitas na frente
 ['#4fb6f2','#6fd07a','#b98af5'].forEach((k,i)=>{const w=S(t*3+i)*8+tre*10;c.beginPath();c.moveTo(-18+i*18,-190);c.quadraticCurveTo(-52+i*52,-130,-70+i*70+w,-50);tr(c,L,28);c.beginPath();c.moveTo(-18+i*18,-190);c.quadraticCurveTo(-52+i*52,-130,-70+i*70+w,-50);tr(c,k,15)});for(const l of[-1,1])A.elipse(l*42,-200,44,25,VM,8,l*.35);A.circulo(0,-196,21,'#ffd23f',8)})}
function baqueta(A,x,y,rot,s,grossa){A.grupo(x,y,s,rot,()=>{A.caixa(-26,-10,grossa?150:140,20,10,'#c98b5e',7);A.circulo(grossa?140:122,0,grossa?36:17,grossa?VM:AZ,8)})}
// Fubá atrás do tambor. hs = batidas; o.para = baquetas guardadas
function fubaTambor(A,x,y,s,t,hs,o={}){const f=gesto(t,hs,1),w=gesto(t,hs,0),aE=lp(-.95,.12,Math.max(f,0)),aD=lp(-.45,.12,Math.max(f,w));const ef=eco(t,hs,1),ew=eco(t,hs,0,5);
 A.personagem('fuba',x,y-150*s,1.02*s,{t,braco:[aE,aD],olharY:.3,...o,boca:o.boca||0});tambor(A,x,y,s,ef,ew*S(t*50),t);
 const k=1.02*s,Y=y-150*s;for(const l of[-1,1]){const a=l<0?aE:aD,hx=x+l*(130+122*C(a))*k,hy=Y+(-235+122*S(a))*k,v=l<0?f:Math.max(f,w),g=l<0||f>w||!hs.some(h=>!h[1]);
  A.grupo(hx,hy,[-l,1],0,()=>baqueta(A,0,0,lp(-1.8,.42,v),s*1.02,g));A.elipse(hx,hy,30*k,25*k,'#c98a55',8)}
 raios(A,x,y-HT*s-10,ef*1.05,VM,330*s,1);raios(A,x+90*s,y-HT*s-10,ew,AZ,170*s,.5)}
// risquinhos saindo do couro (forte: grandes; fraca: pequenos)
function raios(A,x,y,v,k,R,e){if(v<.08)return;const d=1-v;for(let i=0;i<7;i++){const a=PI+(i+.5)*PI/7,r=R*(.95+d*.35),q=(70*v+16)*e;if(abs(C(a))<.6)continue;const p=[[x+C(a)*r,y+S(a)*r*.62],[x+C(a)*(r+q),y+S(a)*(r+q)*.62]];A.linha(p,L,(22*v+8)*(e*.4+.6));A.linha(p,k,(12*v+3)*(e*.4+.6))}}
// palavra da última batida
function palavra(A,t,hs,y=400,dura=B*.96){const u=ult(t,hs);if(!u)return;const d=t-u[0]*B;if(d<dura)u[1]?A.texto('TUM!',540,y,270*A.quica(cl((d+.07)/.32)),'#ff7383'):A.texto('tim',540,y+10,120*A.quica(cl((d+.07)/.32)),'#8fdcff')}
// partitura: bolona = forte, bolinha = fraca; acende na batida
function bolas(A,t,hs,y){const X=[225,435,645,855];A.caixa(105,y-88,870,176,88,'rgba(255,255,255,.93)',9);hs.forEach(([b,f],i)=>{const d=t-b*B,on=d>=0,r=(f?58:29)*(1+(on?.25*Math.exp(-d*7):0));A.circulo(X[i],y,r,on?(f?VM:AZ):(f?'#f6cfd4':'#cfe6f5'),9);if(on)A.circulo(X[i]-r*.3,y-r*.35,r*.2,'#fff',0)})}
// mãos batendo palma (grandes na forte, pequenas na fraca)
function palmas(A,t,hs,x,y){const c=A.c,v=gesto(t,hs),pr=hs.find(h=>t<h[0]*B+.25)||hs.at(-1),z=pr[1]?1.12:.74,d=lp(88,35,v),ef=eco(t,hs,1,7),ew=eco(t,hs,0,7);A.grupo(x,y,z,0,()=>{for(const l of[-1,1])A.grupo(l*d,0,[l,1],lp(.34,.06,v),()=>{for(let i=0;i<3;i++)A.grupo(8+i*4,-54+i*3,1,-.12+i*.12,()=>A.caixa(-16+i*13,-78+abs(i-1)*12,32,100,16,'#ffd9a8',8));c.beginPath();c.roundRect(-26,-55,84,112,34);c.fillStyle='#ffd9a8';c.fill();tr(c,L,8);A.caixa(-20,-52,70,60,20,'#ffd9a8',0);A.caixa(-22,48,74,46,14,'#6fd07a',8)})});for(const[v2,k,R]of[[ef,VM,165],[ew,AZ,105]])if(v2>.08)for(let i=0;i<8;i++){const a=i*PI/4+PI/8,r=R*(1+(1-v2)*.4),q=20+R*.3*v2;A.linha([[x+C(a)*r,y-20+S(a)*r],[x+C(a)*(r+q),y-20+S(a)*(r+q)]],L,18*v2+6);A.linha([[x+C(a)*r,y-20+S(a)*r],[x+C(a)*(r+q),y-20+S(a)*(r+q)]],k,9*v2+2)}}
// os dois amigos ao lado do tambor
function lados(A,t,hs,o={}){const p=salto(t,hs,o.h||150),g=cosq(t,hs),em=o.emo||(p>8?'rindo':eco(t,hs,0,2.2)>.2?'rindo':'feliz');A.personagem('jaja',165,o.y||1325,.66,{t,pulo:p,giro:-g*1.4,emocao:em,olharX:.7,olharY:.2,braco:p>8?-.9:.5,...o.j});A.personagem('pipa',900,o.y||1325,.66,{t:t+1,pulo:p*.9,giro:g*1.4,emocao:em,olharX:-.7,olharY:.2,braco:p>8?-.8:.5,...o.p})}
const coracao=(A,x,y,s,rot=0)=>A.grupo(x,y,s,rot,()=>{const c=A.c;c.beginPath();c.moveTo(0,74);c.bezierCurveTo(-104,4,-92,-76,-42,-76);c.bezierCurveTo(-14,-76,0,-54,0,-38);c.bezierCurveTo(0,-54,14,-76,42,-76);c.bezierCurveTo(92,-76,104,4,0,74);c.closePath();c.fillStyle='#ff4f6d';c.fill();tr(c,L,10);A.elipse(-44,-42,13,20,'#ffc2cc',0,.5)});
const nT=(n)=>({pausa:0,min:n*B});
// vez da criança: fala, o tambor mostra (tempos 5 a 8), ela repete (tempos 10 a 13)
const vez=(quem,fala,r,modo)=>{const de=seq(5,r),cr=seq(10,r),hs=[...de,...cr];return{quem,fala,...nT(14),sons:[...sons(hs),['plim',9*B]],desenha(A,t,e){const minha=t>=9*B,k=minha?cr:de;praca(A,e.T,[]);const pernas=modo==='pernas';
 A.grupo(0,0,1,0,()=>fubaTambor(A,540,1405,.6,t,de,{emocao:minha?'rindo':'feliz',giro:minha?S(t/B*PI)*.03:0}));
 const g=gesto(t,k),ef=eco(t,k,1),ew=eco(t,k,0),fz=(nx,x,o)=>{const nf=(k.find(h=>t<h[0]*B+.25)||k[0])[1];const a=pernas?lp(nf?.5:.8,1.28,g):lp(nf?2:2.4,2.78,g);A.personagem(nx,x,1760,.88,{t:t+x,braco:t>4.6*B?[a,a]:.6,pulo:salto(t,k,34),emocao:minha?'rindo':'feliz',...o});if(pernas)for(const l of[x<540?1:-1]){const X=x+l*168,Y=1650;for(const[v,c2,z]of[[ef,VM,1],[ew,AZ,.55]])if(v>.08)for(let i=-1;i<2;i++){const an=(l>0?0:PI)+i*.55*l,R=30+50*(1-v);A.linha([[X+C(an)*R,Y+S(an)*R],[X+C(an)*(R+60*z),Y+S(an)*(R+60*z)]],L,18*z+4);A.linha([[X+C(an)*R,Y+S(an)*R],[X+C(an)*(R+60*z),Y+S(an)*(R+60*z)]],c2,10*z)}}};
 fz('jaja',205,{boca:quem==='jaja'?e.boca:0});fz('pipa',852,{boca:quem==='pipa'?e.boca:0});
 bolas(A,t,k,600);if(!pernas&&(t>4.4*B))palmas(A,t,k,540,1530);
 if(minha&&t<10*B-.05)A.texto('SUA VEZ!',540,395,185*A.quica((t-9*B)/.35),'#c8ff8a');else palavra(A,t,hs)}}};
const H1=seq(0,'T----T'),H2=seq(5,'TT'),H3=seq(6,'tt'),H4=seq(5,'T'),H5=seq(0,'T'),HD=[...seq(0,'TttT'),...seq(4,'TttT')],CO=n=>seq(0,'Tt'.repeat(n));
const cenas=[
// 1. gancho: um TUM e a praça inteira pula
{quem:'narrador',fala:'Chegou um tambor enorme na praça!',...nT(6),sons:sons(H1),desenha(A,t,e){praca(A,e.T,H1);lados(A,t,H1,{h:210,j:{emocao:t<B?'surpreso':'feliz'}});fubaTambor(A,540,1740,1,t,H1,{emocao:t>4.6*B?'rindo':'feliz'});palavra(A,t,H1,400,B*1.7)}},
// 2. forte
{quem:'fuba',fala:'Esta batida forte faz tudo pular!',...nT(7),sons:sons(H2),desenha(A,t,e){praca(A,e.T,H2);lados(A,t,H2,{h:230});fubaTambor(A,540,1740,1,t,H2,{boca:e.boca});palavra(A,t,H2)}},
// 3. fraca
{quem:'fuba',fala:'E esta batida fraca faz cosquinha!',...nT(8),sons:sons(H3),desenha(A,t,e){praca(A,e.T,H3);lados(A,t,H3);fubaTambor(A,540,1740,1,t,H3,{boca:e.boca});palavra(A,t,H3)}},
// 4. pergunta: ouvir e olhar quem pulou
{quem:'narrador',fala:'Esta batida é forte ou fraca?',...nT(10),sons:sons(H4),desenha(A,t,e){praca(A,e.T,H4);lados(A,t,H4,{h:230});fubaTambor(A,540,1740,1,t,H4,{olharY:0});if(t>5.7*B)A.texto('FORTE OU FRACA?',540,400,128*(1+S(t*5)*.03),'#fff')}},
// 5. resposta
{quem:'jaja',fala:'É forte! Eu pulei bem alto!',...nT(7),sons:[...sons(H5),['boing',3*B],['plim',.35]],desenha(A,t,e){praca(A,e.T,H5);A.confete(t,24);const p=Math.max(salto(t,H5,260),t>3*B?S(cl((t-3*B)/(B*1.6))*PI)*300:0);A.personagem('fuba',190,1440,.7,{t,olharX:.7,olharY:-.4,emocao:'rindo'});A.personagem('pipa',865,1440,.68,{t:t+1,olharX:-.6,olharY:-.4,emocao:'rindo'});A.personagem('jaja',520,1720,1.1,{t,boca:e.boca,pulo:p,braco:p>20?-1:-.4});A.texto('FORTE!',540,400,220*A.quica(t/.35),'#ff7383')}},
// 6 e 7. vez da criança: palmas e depois pernas
vez('narrador','Bata palmas igual ao tambor!','TtTt','palmas'),
vez('pipa','Agora bata nas suas pernas!','TttT','pernas'),
// 8. a folia
{quem:'fuba',fala:'Todo mundo dançando a folia!',...nT(8),sons:sons(HD),desenha(A,t,e){praca(A,e.T,HD);A.confete(t,40);const g=S(t/B*PI/2);const d=(n,x,y,s,f,o)=>A.personagem(n,x+S(t/B*PI/2+f)*24,y,s,{t:t+f,pulo:Math.max(salto(t,HD,95),abs(S(t/B*PI))*16),giro:S(t/B*PI/2+f)*.11,braco:[-.5+g*.6,-.5-g*.6],emocao:'rindo',...o});d('jaja',215,1560,.74,0,{});d('pipa',842,1560,.74,1,{});d('fuba',535,1590,.88,.5,{boca:e.boca,emocao:e.falando?'feliz':'rindo'});tambor(A,535,1820,.68,eco(t,HD,1),eco(t,HD,0)*S(t*50),t);raios(A,535,1575,eco(t,HD,1),VM,230,.8);raios(A,535,1575,eco(t,HD,0,5),AZ,200,.5);palavra(A,t,HD)}},
// 9. o tambor parou... e a batida continua
{quem:'pipa',fala:'O tambor parou! Quem está batendo?',...nT(12),sons:sons(CO(6)),desenha(A,t,e){const hs=CO(6);praca(A,e.T,[]);const o=S(t*1.7),v=eco(t,hs,1,7)+eco(t,hs,0,9)*.4;
 A.personagem('jaja',165,1325,.66,{t,emocao:t<1.4?'surpreso':'feliz',olharX:o,olharY:-.3,braco:[.6,-.7]});A.personagem('pipa',900,1325,.66,{t:t+1,boca:e.boca,olharX:o,olharY:-.2,braco:.5});A.personagem('fuba',540,1590,1.02*(1+v*.045),{t,olharX:-o*.8,olharY:t>3?.7:0,emocao:t<4?'surpreso':'feliz',braco:-.3});tambor(A,540,1740,1,0,0,1);baqueta(A,370,1386,.1,1,1);baqueta(A,590,1396,-.12,1,1);
 if(e.falando||t<1)palavra(A,t,hs);else A.texto('QUEM É?',540,400,190*(1+v*.14),'#fff')}},
// 10. o coração
{quem:'fuba',fala:'É o meu coração que dançou!',...nT(9),sons:[...sons(CO(5)).filter(s=>s[1]<9*B),['plim',.2],['boing',4*B+.03],['boing',6*B+.03]],desenha(A,t,e){const hs=CO(5).filter(h=>h[0]<9);praca(A,e.T,[]);const v=eco(t,hs,1,6),w=eco(t,hs,0,8);A.personagem('pipa',903,1580,.67,{t,olharX:-.8,olharY:.2,emocao:t<.8?'surpreso':'rindo',braco:.6});
 // o Jajá encosta para escutar e leva um empurrãozinho a cada TUM
 const u=t/B,em=[4,6,8].find(b=>u>=b&&u<b+1.9),q=em!=null?cl((u-em)/1.5):1,enc=su((u-1.6)/1.6),x=lp(240,272,enc)-(em!=null?S(q*PI)*4:0);A.personagem('fuba',608,1780,1.2*(1+v*.035),{t,boca:e.boca,braco:[-.35,-.35],emocao:t>5*B&&!e.falando?'rindo':'feliz',olharX:-.4,olharY:.4});coracao(A,608,1545,1.12*A.quica(t/.4)*(1+v*.32+w*.13));A.personagem('jaja',x,1800,.8,{t,vira:true,giro:(em!=null&&q<1?-.22*S(q*PI):.1*enc),pulo:em!=null?S(q*PI)*90:0,emocao:em!=null&&q<1?'surpreso':u>4?'rindo':'feliz',olharX:-.9,olharY:-.3,braco:em!=null&&q<1?-.8:.4});palavra(A,t,hs)}},
// 11. a criança sente o próprio coração
{quem:'narrador',fala:'Coloque a mão no peito e sinta!',...nT(12),sons:[...sons(CO(6)),['plim',10*B]],desenha(A,t,e){const hs=CO(6);praca(A,e.T,[]);const f=t>=10*B;if(f)A.confete(t,40);const v=eco(t,hs,1,6),w=eco(t,hs,0,8),m=lp(.7,2.72,su((t-.5)/.7)),pz=f?abs(S((t-10*B)*6))*34:0;const b=[.6,f?-.7:m];
 [['jaja',200,1660,.88,b],['pipa',850,1660,.88,b],['fuba',537,1790,1.02,b]].forEach(([n,x,y,s,br],i)=>{const z=s*(1+v*.03);A.personagem(n,x,y,z,{t:t+i,braco:f?-.7:br,pulo:pz,emocao:f?'rindo':t>1.4&&!f&&!e.falando?'dormindo':'feliz',olharY:.4});if(t>1.1)coracao(A,x-62*s,y-(n==='pipa'?262:238)*s-pz,.42*s*A.quica((t-1.1)/.4)*(1+v*.4+w*.16))});
 if(f)A.texto('FIM!',540,400,240*A.quica((t-10*B)/.4),'#ffd23f');else palavra(A,t,hs)}}];
module.exports={titulo:'O tambor da folia: forte ou fraco? 🥁',
descricao:'TUM é forte, tim é fraquinho! Um tambor enorme chegou na praça e a turma aprende dois ritmos. Bata palmas, bata nas pernas e descubra quem continua batendo quando o tambor para. Chame um adulto da família para batucar junto!\n#desenhoinfantil #ritmo #turmadofubá',
capa:{texto:'',t:.3},musica:{bpm:BPM,tom:62,melodia:[0,null,4,4,7,null,4,null,9,null,7,4,5,null,null,null,2,null,5,5,9,null,5,null,7,4,2,null,0,null,null,null],baixo:[0,0,5,5,7,7,7,0]},cenas};
