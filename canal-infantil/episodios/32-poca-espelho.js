// A poça espelho: o Fubá faz amizade com "outro Fubá". O reflexo é o próprio boneco desenhado de cabeça para baixo, com os mesmos gestos no mesmo instante.
const {createCanvas}=require('../motor/node_modules/@napi-rs/canvas'),{api}=require('../motor/desenho');
const L='#3b2a3f',PI=Math.PI,S=Math.sin,C=Math.cos,abs=Math.abs;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mod=(v,n)=>((v%n)+n)%n,lp=(a,b,p)=>a+(b-a)*p,su=p=>{p=cl(p);return p*p*(3-2*p)};
const Y0=1112,TOPO=1060,AL=680,FR=.88; // Y0 = beira da poça, onde a turma pisa
const c2v=createCanvas(1080,AL),c2=c2v.getContext('2d'),B=api(c2);
const pp=[];for(let i=0;i<72;i++){const a=i*PI/36,n=2/2.9,f=q=>Math.sign(q)*Math.pow(abs(q),n);pp.push([540+492*f(C(a))+S(a*3+.6)*20+S(a*5)*9,1392+300*f(S(a))+S(a*3+1)*7+(S(a)>.1?S(a*6)*13*S(a):0)])}
const poca=(c,k=1,dy=0)=>{const q=pp.map(([x,y])=>[540+(x-540)*k,1392+(y-1392)*k+dy]);c.beginPath();q.forEach((a,i)=>{const b=q[(i+1)%72],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];i?c.quadraticCurveTo(a[0],a[1],...m):c.moveTo(...m)});c.quadraticCurveTo(q[0][0],q[0][1],(q[0][0]+q[1][0])/2,(q[0][1]+q[1][1])/2);c.closePath()};
const nuvem=(A,x,y,s,q='#fff')=>A.grupo(x,y,s,0,()=>{const c=A.c;c.fillStyle=q;c.beginPath();c.arc(-70,10,50,0,7);c.arc(0,-20,70,0,7);c.arc(75,10,52,0,7);c.fill();c.fillRect(-75,5,150,57)});
const gt=(A,x,y,s)=>A.grupo(x,y,s,0,()=>{const c=A.c;c.beginPath();c.moveTo(0,-26);c.quadraticCurveTo(22,2,14,14);c.quadraticCurveTo(0,28,-14,14);c.quadraticCurveTo(-22,2,0,-26);c.closePath();c.fillStyle='#8edcff';c.fill();c.strokeStyle=L;c.lineWidth=6;c.lineJoin='round';c.stroke()});
// parque depois da chuva
function parque(A,t){const c=A.c,g=c.createLinearGradient(0,0,0,1000);g.addColorStop(0,'#86d6fb');g.addColorStop(1,'#eafaff');c.fillStyle=g;c.fillRect(-300,-300,1700,2600);
 A.grupo(890,270,1,t*.15,()=>{for(let i=0;i<12;i++){c.rotate(PI/6);A.caixa(-11,125,22,50,11,'#ffc93c',0)}});A.circulo(890,270,105,'#ffd95a',0);nuvem(A,mod(t*14+230,1400)-160,330,.95);nuvem(A,mod(t*9+640,1400)-160,560,.65);
 const mo=(y,h,k,f)=>{c.beginPath();c.moveTo(-300,2300);for(let x=-300;x<=1400;x+=30)c.lineTo(x,y+S(x/230+f)*h);c.lineTo(1400,2300);c.fillStyle=k;c.fill()};mo(890,40,'#a9e291',1);
 for(const[x,s]of[[70,1],[330,.72],[790,.78],[1020,1.05]])A.grupo(x,960,s,0,()=>{A.caixa(-17,-120,34,130,10,'#a06a42',0);A.circulo(0,-190,92,'#5db85a',0);A.circulo(-62,-140,62,'#5db85a',0);A.circulo(62,-140,62,'#5db85a',0);A.circulo(-22,-215,36,'#79cb6d',0)});
 mo(960,14,'#7fd270',3);
 for(let i=0;i<20;i++){const x=(i*271)%1160-40,y=1010+(i*197)%880,w=.8+(y-1000)/1500;if(y>1660||y<1060||x<30||x>1050){for(const k of[-1,0,1])A.linha([[x+k*10*w,y],[x+k*22*w+S(t*1.6+i)*3,y-34*w]],'#4fae58',8*w)}}
 for(let i=0;i<9;i++){const x=(i*241+60)%1080,y=1770+(i*71)%130;for(let k=0;k<5;k++)A.circulo(x+C(k*2*PI/5)*14,y+S(k*2*PI/5)*14,10,['#fff','#ffb3c7','#ffe27a'][i%3],0);A.circulo(x,y,9,'#ffb020',0)}
 // pingos que ainda caem das árvores
 for(let i=0;i<4;i++){const q=mod(t*.7+i*.29,1);if(q<.8)gt(A,[40,118,985,1052][i],880+q*q*180,.5)}
 for(const[x,y,q,k]of[[30,1650,30,'#b9b0c4'],[1035,1165,24,'#cfc8d8'],[985,1690,34,'#b9b0c4'],[95,1712,20,'#cfc8d8']])A.elipse(x,y,q*1.3,q*.8,k,7);
 poca(c,1.07,4);c.fillStyle='#b98a5c';c.fill();poca(c,1.035,2);c.fillStyle='#9a6f47';c.fill()}
// figs: [{y, f(A,refl)}]; w: tremor 0..1; an: anéis [x,y,início]
function agua(A,t,figs,w=0,an=[],fx=540){const c=A.c;c2.clearRect(0,0,1080,AL);for(const q of figs){c2.save();c2.translate(0,(q.y??Y0)-TOPO);c2.scale(1,-FR);c2.translate(0,-(q.y??Y0));q.f(B,true);c2.restore()}
 c.save();poca(c);c.clip();const g=c.createLinearGradient(0,1090,0,1690);g.addColorStop(0,'#dcf5ff');g.addColorStop(1,'#a3def5');c.fillStyle=g;c.fillRect(0,1060,1080,700);
 // poça rasinha: beirada de terra e pedrinhas do fundo aparecem na água
 for(const[w,a]of[[150,.16],[95,.2],[45,.26]]){poca(c);c.strokeStyle=`rgba(190,145,95,${a})`;c.lineWidth=w;c.stroke()}c.save();c.globalAlpha=.4;for(let i=0;i<16;i++)A.elipse(100+(i*317)%880,1440+(i*89)%225,16+i%3*6,8+i%3*3,['#a89a8c','#c9b79c','#8f95a5'][i%3],0);c.restore();nuvem(A,mod(t*14+330,1400)-160,1575,.8,'#c3e8fb');
 for(let y=0;y<AL;y+=3){const k=cl((y-40)/130),dx=((3+w*34)*S(y*.034+t*(3+w*5))+w*15*S(y*.083-t*10))*k,sx=1+w*.2*S(y*.021+t*5.3)*k;c.drawImage(c2v,0,y,1080,3.4,fx+(0-fx)*sx+dx,TOPO+y,1080*sx,3.4)}
 c.fillStyle='rgba(90,185,235,.09)';c.fillRect(0,1060,1080,700);
 for(let i=0;i<7;i++){const x=90+(i*173)%880,y=1180+(i*83)%470;A.linha([[x+S(t+i)*12,y],[x+70+S(t+i)*12,y]],'rgba(255,255,255,.5)',7)}
 for(const[x,y,a,m=1]of an)for(let i=0;i<3;i++){const q=(t-a-i*.22)/1.5;if(q>0&&q<1){c.globalAlpha=(1-q)*.9;c.beginPath();c.ellipse(x,y,q*300*m+10,q*75*m+3,0,0,7);c.strokeStyle='#fff';c.lineWidth=9;c.stroke();c.globalAlpha=1}}
 c.restore();poca(c);c.strokeStyle=L;c.lineWidth=8;c.stroke()}
function cena(A,t,o){const c=A.c,z=o.z||1;c.save();if(z!==1){c.translate(540,o.sy??960);c.scale(z,z);c.translate(-(o.cx??540),-(o.cy??960))}parque(A,t+(o.dt||0));agua(A,t,o.figs,o.w||0,o.an,o.fx);o.festa&&A.confete(t,30);[...o.figs].sort((a,b)=>(a.y??Y0)-(b.y??Y0)).forEach(q=>q.f(A,false));o.frente&&o.frente();c.restore()}
// careta: olhos trocados e língua de fora, por cima do rosto. k = tamanho 0..1
const ROS={fuba:[88,-468,50,36,0,-350,46],jaja:[76,-565,55,40,0,-368,70],pipa:[60,-462,48,38,72,-338,0]};
function boneco(A,n,x,y,s,o,cr=0){A.personagem(n,x,y,s,{...o,pisca:cr>0?false:undefined});if(cr<=0)return;const[ex,ey,r1,r2,mx,my,mw]=ROS[n],q=.6+.4*cr;A.grupo(x,y-(o.pulo||0),[s*(o.vira?-1:1),s],o.giro||0,()=>{for(const[d,r]of[[-1,r1],[1,r2]]){A.circulo(d*ex,ey,r*q,'#fff',8);A.circulo(d*ex-d*r*.42,ey+r*.1,r*.42,L,0);A.circulo(d*ex-d*r*.42-r*.12,ey-r*.06,r*.13,'#fff',0)}
 if(mw)A.elipse(mx,my,mw*q,32*q,'#a3324a',8);const w=S((o.t||0)*14)*.1;A.grupo(mx,my,1,w,()=>{A.caixa(-25,-4,50,88*q,25,'#ff8fa8',8);A.linha([[0,10],[0,48*q]],'#e0637f',5)})})}
const F=(x,s,o,cr)=>({f:(A,r)=>boneco(A,'fuba',x,Y0,s,o,cr?cr(r):0)});
const P=(x,s,o,cr)=>({f:(A,r)=>boneco(A,'pipa',x,Y0,s,{vira:true,...o},cr?cr(r):0)});
const J=(x,y,s,o,cr)=>({y,f:(A,r)=>boneco(A,'jaja',x,y,s,o,cr?cr(r):0)});
const bola=(A,x,y,r,rot)=>A.grupo(x,y,r/60,rot,()=>{const c=A.c,K=['#ff5d73','#fff','#3ec1f3','#fff','#ffd23f','#fff'];for(let i=0;i<6;i++){c.beginPath();c.moveTo(0,0);c.arc(0,0,60,i*PI/3,(i+1)*PI/3);c.closePath();c.fillStyle=K[i];c.fill();c.strokeStyle=L;c.lineWidth=5;c.stroke()}A.circulo(0,0,60,null,9);A.circulo(0,0,13,'#fff',6)});
const mao=(x,s,a,l=1,pulo=0)=>[x+l*(130+112*C(a))*s,Y0-pulo+(-235+112*S(a))*s];
const comBola=(x,s,o,a,sobe,rot)=>({f:A=>{const h=mao(x,s,a,1,o.pulo||0);boneco(A,'fuba',x,Y0,s,{...o,braco:[o.outro??.7,a]});bola(A,h[0]+8*s,h[1]-60*s-sobe,62*s,rot);if(sobe<4)A.circulo(h[0],h[1]-8*s,24*s,'#c98a55',8)}});
const pinga=(A,x,y,q,n=10)=>{if(q<=0||q>=1)return;for(let i=0;i<n;i++){const d=i-(n-1)/2;gt(A,x+Math.sign(d)*95+d*q*(26+i%3*7),y-S(q*PI)*(70+(i*37)%70),.75*(1-q*.4))}};
const X=540,E=.8,dan=(t,i=0)=>{const k=S(t*5.4+i);return{braco:[-.35+k*.85,-.35-k*.85],giro:k*.12,pulo:abs(C(t*5.4+i))*36}};
const cenas=[
// 1. gancho: outro Fubá, de cabeça para baixo
{quem:'fuba',fala:'Tem outro Fubá na poça!',min:3.4,sons:[['tum',.25],['tum',.6],['tum',.95],['boing',1.45]],desenha(A,t,e){const q=su(t/1.3),an=t<1.25,p=t>1.4&&t<2?S((t-1.4)/.6*PI)*85:0;cena(A,t,{figs:[F(lp(300,X,q),E,{t:t+.3,boca:e.boca,andar:an,pulo:p,olharX:an?.5:0,olharY:an?.3:1,emocao:t>1.35&&t<2.1?'surpreso':'feliz',braco:t>1.35?(t<2.3?-.6:[.7,.3]):.5})],an:[[X,Y0+25,2]]})}},
// 2. cumprimenta
{quem:'fuba',fala:'Olá! Qual é o seu nome?',pausa:1.3,sons:[['pop',.2],['plim',.9]],desenha(A,t,e){const f=!e.falando&&t>1;cena(A,t,{dt:4,z:1.06,cy:1050,figs:[F(X,E,{t:t+1,boca:e.boca,olharY:.9,olharX:f?S(t*3)*.4:0,giro:f?-.07:0,braco:f?[.6,.6]:[.6,-.85+S(t*10)*.35]})]})}},
// 3. mexe a boca e não responde
{quem:'fuba',fala:'Ele mexe a boca e não responde!',min:3.1,sons:[['boing',.2]],desenha(A,t,e){cena(A,t,{dt:8,z:1.14,cy:1080,sy:1000,figs:[F(X,E,{t:t+2.2,boca:e.boca,olharY:.9,giro:S(t*2.2)*.09,braco:[-.05+S(t*3)*.15,-.05-S(t*3)*.15],emocao:e.falando||t<.5?'feliz':'surpreso'})]})}},
// 4. previsão da criança
{quem:'narrador',fala:'E se o Fubá levantar os braços?',pausa:2.7,sons:[['pop',.1]],desenha(A,t,e){cena(A,t,{dt:12,figs:[F(X,E,{t:t+1,olharX:S(t*1.7)*.5,olharY:e.falando?.2:.7,braco:.85})]});if(!e.falando&&t>1)A.texto('E O AMIGO?',540,420,125*(1+S(t*5)*.03),'#ffd23f')}},
// 5. levantou junto
{quem:'fuba',fala:'Ele levantou os braços também!',min:2.9,sons:[['vup',.1],['plim',.45]],desenha(A,t,e){const k=A.quica(t/.5),u=S(cl((t-.05)/.5)*PI);cena(A,t,{dt:18,figs:[F(X,E,{t:t+2,boca:e.boca,olharY:.9,braco:lp(.85,-.82,k)+(t>.8?S(t*9)*.14:0),pulo:u*50+(t>1.6?abs(S((t-1.6)*6))*26:0),emocao:'feliz'})]})}},
// 6. convida para brincar
{quem:'fuba',fala:'Quer brincar com a minha bola?',min:3.3,pausa:.9,sons:[['pop',.15],['plim',2]],desenha(A,t,e){const k=su((t-.2)/.6);cena(A,t,{dt:22,figs:[comBola(X-60,E,{t:t+1,boca:e.boca,olharX:.3,olharY:1,giro:.05*k,emocao:'feliz'},lp(-.4,.72,k),0,t*.4)]})}},
// 7. a bola igual
{quem:'fuba',fala:'Ele tem uma bola igual!',min:3.25,sons:[['vup',.3],['pop',1.1],['vup',1.3],['pop',2.1],['vup',2.3],['pop',3.1]],desenha(A,t,e){const q=mod(t-.3,1),v=t>.3&&q<.8,h=v?S(q/.8*PI)*250:0;cena(A,t,{dt:26,figs:[comBola(X-60,E,{t:t+2,boca:e.boca,olharX:.8,olharY:v?-.5:.4,emocao:t>2.3?'rindo':'feliz',outro:-.2,pulo:v?0:S(cl((q-.8)/.2)*PI)*-6},v?.1:.2,h,t*3)]})}},
// 8. a Pipa também tem outra
{quem:'pipa',fala:'E quem é essa outra Pipa?',min:3.6,pausa:.8,sons:[['tum',.2],['tum',.5],['tum',.8],['boing',1.2]],desenha(A,t,e){const q=su(t/1),an=t<1,p=t>1.15&&t<1.7?S((t-1.15)/.55*PI)*60:0;cena(A,t,{dt:30,figs:[P(lp(-160,230,q),.7,{t,boca:e.boca,vira:t>=1,andar:an,pulo:p,olharY:an?0:1,emocao:t>1.1&&t<1.9?'surpreso':'feliz',braco:p?-.6:.5}),F(720,.76,{t:t+1,olharX:-.7,olharY:t>1.2?.8:.1,braco:t>1?[-.2,.6]:.6})]})}},
// 9. pergunta
{quem:'narrador',fala:'Quem é esse amigo da poça?',pausa:2.6,sons:[['pop',.1]],desenha(A,t,e){cena(A,t,{dt:34,figs:[P(230,.7,{t,olharY:S(t*2)>0?1:0,olharX:-.3,braco:.6}),F(720,.76,{t:t+1,olharX:S(t*1.6)*.5,olharY:.8,giro:S(t*1.6)*.05,braco:[.5,-.5]})]});if(!e.falando&&t>1)A.texto('QUEM É?',540,420,170*(1+S(t*5)*.03),'#ffd23f')}},
// 10. resposta
{quem:'pipa',fala:'É o seu reflexo! A poça é um espelho!',min:3.7,pausa:.4,sons:[['plim',.6],['boing',2.4]],desenha(A,t,e){cena(A,t,{dt:39,figs:[P(230,.7,{t,boca:e.boca,vira:true,olharY:.3,olharX:-.7,braco:[-.3+S(t*7)*.2,.6]}),F(720,.76,{t:t+1,olharX:0,olharY:t>1?.8:.2,emocao:t>2.4?'rindo':t>1?'surpreso':'feliz',...(t>2.4?{braco:-.9,pulo:abs(S((t-2.4)*6))*30}:{braco:.6})})]});if(t>.7)A.texto('REFLEXO!',540,420,165*A.quica((t-.7)/.5),'#a8f07a')}},
// 11. o Jajá pula na poça rasa
{quem:'jaja',fala:'Eu vou pular na poça rasinha!',min:4.3,pausa:1.2,sons:[['tum',.2],['tum',.5],['vup',2.3],['tum',2.9],['boing',3.1]],desenha(A,t,e){const T=2.3,D=.65,k=cl((t-T)/D),q=su(t/.9),no=t>=T+D,x=lp(lp(1230,905,q),850,su(k)),y=lp(Y0,1235,su(k)),p=S(k*PI)*230,w=no?.75*Math.exp(-(t-T-D)*.35):0,ag=t>1.8&&t<T?.4:0;
 cena(A,t,{dt:43,w,an:[[850,1240,T+D,1.2]],figs:[P(175,.62,{t,olharX:-.8,olharY:no?.7:0,emocao:no?'surpreso':'feliz'}),F(480,.72,{t:t+1,olharX:.8,olharY:no?.7:0,emocao:no?'surpreso':'feliz',braco:no?-.3:.6}),J(x,y,.66,{t,boca:e.boca,vira:false,andar:t<.9,pulo:p-ag*12,olharX:-.6,olharY:.2,emocao:no?'rindo':'feliz',braco:t>T-.3?-.95:ag?.9:.4})],frente(){if(no){A.c.save();A.c.globalAlpha=.75;A.elipse(850,1240,120,20,'#9fdcf8',0);A.c.restore()}pinga(A,850,1225,(t-T-D)/.7)}});if(no)A.texto('TCHIBUM!',540,420,165*A.quica((t-T-D)/.45),'#a5e8ff')}},
// 12. o reflexo treme e vira careta
{quem:'fuba',fala:'A água tremeu e fez uma careta!',min:4.3,pausa:1,sons:[['boing',.1],['boing',1.2],['boing',2.3],['plim',3]],desenha(A,t,e){const w=.27+.09*S(t*2.4)+.35*Math.exp(-t*2.5);cena(A,t,{dt:47,w,an:[[850,1240,-.4,1.3],[850,1240,1.2,1.3]],figs:[P(175,.62,{t,olharY:1,emocao:t>2.6?'rindo':'feliz',braco:.5},r=>r?1:0),F(480,.72,{t:t+1,boca:e.boca,olharY:1,emocao:!e.falando&&t>1?'rindo':'feliz',braco:e.falando?[-.2,.6]:-.6,pulo:!e.falando&&t>1?abs(S(t*7))*20:0},r=>r?1:0),J(850,1235,.66,{t,olharX:-.8,olharY:1,emocao:t>2.6?'rindo':'feliz',braco:.4},r=>r?1:0)]})}},
// 13. a vez da criança
{quem:'narrador',fala:'Faça a sua careta também!',pausa:2.7,sons:[['pop',.1],['boing',2.3],['boing',3.3],['boing',4.3]],desenha(A,t,e){const v=!e.falando&&t>1,k=v?1:0,g=i=>v?S(t*6+i)*.09:0;cena(A,t,{dt:52,w:.12,an:[[850,1240,.2,1]],figs:[P(175,.62,{t,olharX:-.4,giro:g(0),braco:v?-.8:.6},()=>k),F(480,.72,{t:t+1,giro:g(2),braco:v?-.8+S(t*8)*.2:.6},()=>k),J(850,1235,.66,{t:t+2,giro:g(4),braco:v?-.8:.6},()=>k)]});if(v)A.texto('CARETA!',540,420,180*(1+S(t*9)*.04),'#ffd23f')}},
// 14. tchau
{quem:'fuba',fala:'Tchau, amigo! Até a próxima chuva!',min:4.4,pausa:1.3,sons:[['pop',.2],['plim',3.9]],desenha(A,t,e){const f=!e.falando&&t>1.5;cena(A,t,{dt:58,w:f?.05:0,festa:f,figs:[P(175,.62,{t,olharY:f?0:.9,emocao:f?'rindo':'feliz',braco:[-.8-S(t*9)*.3,.6]}),F(480,.72,{t:t+1,boca:e.boca,olharY:f?0:.9,emocao:f?'rindo':'feliz',braco:[.6,-.85+S(t*9)*.35],pulo:f?abs(S(t*6))*24:0}),J(850,1235,.66,{t:t+2,olharY:f?0:.9,emocao:f?'rindo':'feliz',braco:[.6,-.8+S(t*9)*.3]})]});if(f)A.texto('FIM!',540,420,200*A.quica(cl((t-3.8)/.5)),'#ffd23f')}}];
module.exports={titulo:'Tem outro Fubá na poça? 💦',
descricao:'Depois da chuva, o Fubá encontra um amigo que imita tudo o que ele faz. Quem será? Responda às perguntas, faça a sua careta e procure o seu reflexo numa poça bem rasinha, sempre com um adulto por perto.\n#desenhoinfantil #reflexo #turmadofubá',
capa:{texto:'QUEM É?',t:3.1},musica:{bpm:110,tom:65,melodia:[0,null,4,7,null,4,9,null,7,null,5,4,2,null,null,null,-1,null,2,5,null,2,7,null,5,4,2,-1,0,null,null,null],baixo:[0,0,5,0,7,7,5,0]},cenas};
