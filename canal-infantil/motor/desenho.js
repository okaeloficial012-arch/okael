// Biblioteca de desenho da Turma do Fubá. Tudo é forma 2D original.
const path=require('path');const {GlobalFonts}=require('@napi-rs/canvas');
GlobalFonts.registerFromPath(path.join(__dirname,'node_modules/@fontsource/baloo-2/files/baloo-2-latin-800-normal.woff2'),'Baloo');
const W=1080,H=1920,TAU=Math.PI*2;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,p)=>a+(b-a)*p;
const suave=p=>{p=clamp(p);return p*p*(3-2*p)};
const quica=p=>{p=clamp(p);return p===0?0:p===1?1:1+Math.pow(2,-9*p)*Math.sin((p*8-0.75)*TAU/3)};
const L='#3b2a3f';
function api(c){
 const A={c,W,H,clamp,lerp,suave,quica};
 const fs=(cor,lw=9)=>{if(cor){c.fillStyle=cor;c.fill()}if(lw){c.strokeStyle=L;c.lineWidth=lw;c.lineJoin=c.lineCap='round';c.stroke()}};
 A.elipse=(x,y,rx,ry,cor,lw=9,rot=0)=>{c.beginPath();c.ellipse(x,y,Math.max(rx,.1),Math.max(ry,.1),rot,0,TAU);fs(cor,lw)};
 A.circulo=(x,y,r,cor,lw=9)=>A.elipse(x,y,r,r,cor,lw);
 A.caixa=(x,y,w,h,r,cor,lw=9)=>{c.beginPath();c.roundRect(x,y,w,h,r);fs(cor,lw)};
 A.poli=(pts,cor,lw=9)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();fs(cor,lw)};
 A.linha=(pts,cor=L,lw=12)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.strokeStyle=cor;c.lineWidth=lw;c.lineCap=c.lineJoin='round';c.stroke()};
 // grupo(x,y,escala,rotação,fn): desenha fn com origem em x,y
 A.grupo=(x,y,s,rot,fn)=>{c.save();c.translate(x,y);c.rotate(rot);c.scale(Array.isArray(s)?s[0]:s,Array.isArray(s)?s[1]:s);fn();c.restore()};
 A.texto=(s,x,y,tam=110,cor='#fff',max=960)=>{c.font=tam+'px Baloo';const w=c.measureText(s).width;if(w>max){tam*=max/w;c.font=tam+'px Baloo'}
  c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=tam*.2;c.strokeStyle=L;c.strokeText(s,x,y);c.fillStyle=cor;c.fillText(s,x,y)};
 A.estrela=(x,y,r,cor='#ffd23f',rot=0)=>{const p=[];for(let i=0;i<10;i++){const a=rot-Math.PI/2+i*Math.PI/5,q=i%2?r*.5:r;p.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}A.poli(p,cor,7)};
 A.confete=(t,n=40)=>{const cs=['#ff5d73','#ffd23f','#3ec1f3','#6bd66b','#b07cf7'];for(let i=0;i<n;i++){const x=(i*197)%W,y=((i*331)%H+t*(180+i%5*40))%H;A.grupo(x+Math.sin(t*2+i)*30,y,1,t*1.5+i,()=>A.caixa(-13,-8,26,16,4,cs[i%5],0))}};
 const nuvem=(x,y,s)=>A.grupo(x,y,s,0,()=>{c.fillStyle='#fff';c.beginPath();c.arc(-70,10,50,0,TAU);c.arc(0,-20,70,0,TAU);c.arc(75,10,52,0,TAU);c.fill();c.fillRect(-75,5,150,57)});
 // fundos: campo, praia, noite, quarto, rio, fazenda, liso (cor)
 A.fundo=(nome,t,cor='#ffe08a')=>{const g=(a,b)=>{const q=c.createLinearGradient(0,0,0,H);q.addColorStop(0,a);q.addColorStop(1,b);c.fillStyle=q;c.fillRect(0,0,W,H)};
  const morro=(y,h,cor,f)=>{c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=30)c.lineTo(x,y+Math.sin(x/260+f)*h);c.lineTo(W,H);c.fillStyle=cor;c.fill()};
  const sol=()=>{A.grupo(880,260,1,t*.15,()=>{for(let i=0;i<12;i++){c.rotate(TAU/12);A.caixa(-11,125,22,50,11,'#ffc93c',0)}});A.circulo(880,260,105,'#ffd95a',0)};
  const nuvens=()=>{nuvem((t*14+200)%1400-160,330,1);nuvem((t*9+800)%1400-160,520,.7)};
  if(nome==='noite'){g('#26215c','#5a4fae');for(let i=0;i<45;i++){c.globalAlpha=.6+.3*Math.sin(t+i);A.circulo((i*233)%W,(i*149)%1100,4+i%4,'#fff6c9',0)}c.globalAlpha=1;A.circulo(850,270,110,'#fff1b8',0);morro(1360,50,'#3d6b5c',1);morro(1500,30,'#2f5749',3)}
  else if(nome==='praia'){g('#7fd8ff','#d8f5ff');sol();nuvens();c.fillStyle='#2fb5dd';c.fillRect(0,1080,W,400);for(let k=0;k<3;k++){c.beginPath();for(let x=0;x<=W;x+=20)c.lineTo(x,1150+k*80+Math.sin(x/70+t*1.5+k)*9);c.strokeStyle='#bdf0ff';c.lineWidth=8;c.stroke()}morro(1370,20,'#ffe3a1',1)}
  else if(nome==='rio'){g('#a5e6ff','#e2fbe0');sol();nuvens();morro(1080,50,'#8fd97f',1);c.fillStyle='#43bde6';c.fillRect(0,1260,W,H);for(let k=0;k<6;k++){c.beginPath();for(let x=0;x<=W;x+=20)c.lineTo(x,1330+k*95+Math.sin(x/80+t*1.4+k)*10);c.strokeStyle='#9fe4fa';c.lineWidth=7;c.stroke()}}
  else if(nome==='quarto'){g('#ffd9b8','#ffe9d2');for(let i=0;i<12;i++)A.circulo(90+(i%4)*300,200+((i/4)|0)*330,18,'#ffc79a',0);A.caixa(640,240,320,380,24,'#9adcf7');A.linha([[800,240],[800,620]]);A.linha([[640,430],[960,430]]);c.fillStyle='#c98b5e';c.fillRect(0,1400,W,H);A.elipse(540,1610,470,120,'#f58ba0',0)}
  else if(nome==='liso'){c.fillStyle=cor;c.fillRect(0,0,W,H);c.save();c.globalAlpha=.16;c.translate(W/2,H/2);c.rotate(t*.05);for(let i=0;i<12;i++){c.rotate(TAU/12);c.beginPath();c.moveTo(0,0);c.lineTo(-150,-1500);c.lineTo(150,-1500);c.fillStyle='#fff';c.fill()}c.restore()}
  else{g('#8edcff','#e6fbff');sol();nuvens();morro(1130,60,'#a5e08a',1);morro(1330,40,'#79cf6b',3);
   if(nome==='fazenda'){A.caixa(90,890,330,290,10,'#e4574c');A.poli([[60,900],[255,730],[450,900]],'#a83c39');A.caixa(190,1010,130,170,8,'#fff3dd')}
   for(let i=0;i<9;i++){const x=(i*271)%W,y=1480+(i*97)%380;for(let k=0;k<5;k++)A.circulo(x+Math.cos(k*TAU/5)*14,y+Math.sin(k*TAU/5)*14,10,['#fff','#ffb3c7','#ffe27a'][i%3],0);A.circulo(x,y,9,'#ffb020',0)}}};
 const olho=(x,y,r,o)=>{if(o.pisca||o.emocao==='rindo'||o.emocao==='dormindo'){c.beginPath();o.emocao==='rindo'?c.arc(x,y+r*.3,r*.8,Math.PI,TAU):c.arc(x,y-r*.2,r*.8,0,Math.PI);c.strokeStyle=L;c.lineWidth=10;c.lineCap='round';c.stroke();return}
  const e=o.emocao==='surpreso'?1.25:1;A.circulo(x,y,r*e,'#fff',7);A.circulo(x+(o.olharX||0)*r*.35,y+(o.olharY||0)*r*.35,r*.58,L,0);A.circulo(x+(o.olharX||0)*r*.35-r*.2,y+(o.olharY||0)*r*.35-r*.22,r*.2,'#fff',0)};
 const boca=(x,y,w,o)=>{const b=o.boca||0;if(o.emocao==='surpreso'&&b<.2){A.elipse(x,y+8,w*.3,w*.4,'#a3324a',7);return}
  if(b>.08){c.beginPath();c.moveTo(x-w/2,y);c.quadraticCurveTo(x,y+6,x+w/2,y);c.quadraticCurveTo(x+w*.4,y+w*b*1.3,x,y+w*b*1.3);c.quadraticCurveTo(x-w*.4,y+w*b*1.3,x-w/2,y);fs('#a3324a',8)}
  else{c.beginPath();o.emocao==='triste'?c.arc(x,y+w*.5,w*.42,Math.PI*1.2,Math.PI*1.8):c.arc(x,y-w*.25,w*.5,Math.PI*.18,Math.PI*.82);c.strokeStyle=L;c.lineWidth=9;c.stroke()}};
 const braco=(x,y,lado,a,cor)=>A.grupo(x,y,1,lado*a,()=>A.elipse(lado*62,0,68,27,cor));
 const bochecha=(x,y)=>A.elipse(x,y,28,18,'#ff9d9d',0);
 // personagem(nome,x,y,escala,o): x,y = chão entre os pés. Altura ~620 na escala 1.
 // o: t, boca 0..1, emocao (feliz|rindo|surpreso|triste|dormindo), braco (-1.4 pra cima .. 1 pra baixo) ou [esq,dir], pulo px, giro rad, olharX/olharY -1..1, andar bool, vira bool
 A.personagem=(nome,x,y,s=1,o={})=>{const t=o.t||0;o={...o,pisca:o.pisca??((t+nome.length*.7)%3.4<.13)};
  const pulo=o.pulo||0,resp=1+Math.sin(t*3)*.012,b=Array.isArray(o.braco)?o.braco:[o.braco??.7,o.braco??.7],pe=o.andar?Math.sin(t*9)*24:0;
  c.save();c.globalAlpha*=.18;A.elipse(x,y+6,190*s*(1-clamp(pulo/900)),30*s,'#000',0);c.restore();
  A.grupo(x,y-pulo,[s*(o.vira?-1:1)/resp,s*resp],(o.giro||0)+(o.andar?Math.sin(t*9)*.03:0),()=>{
   if(nome==='fuba'){A.elipse(-75,-20-Math.max(0,pe),52,28,'#8a5a3a');A.elipse(75,-20-Math.max(0,-pe),52,28,'#8a5a3a');
    A.elipse(0,-190,168,178,'#c98a55');A.elipse(0,-160,108,122,'#eec596',0);braco(-130,-235,-1,b[0],'#c98a55');braco(130,-235,1,b[1],'#c98a55');
    A.circulo(-128,-560,38,'#a86c40');A.circulo(128,-560,38,'#a86c40');A.caixa(-172,-580,344,285,125,'#c98a55');
    olho(-88,-468,33,o);olho(88,-468,33,o);bochecha(-132,-400);bochecha(132,-400);A.caixa(-86,-442,172,122,58,'#a86c40',8);A.elipse(-28,-412,11,8,L,0);A.elipse(28,-412,11,8,L,0);boca(0,-374,66,o);
    A.circulo(0,-600,36,'#ff9f2e',8);A.elipse(22,-640,24,11,'#58b84b',6,-.5)}
   else if(nome==='jaja'){c.beginPath();c.moveTo(110,-110);c.quadraticCurveTo(310,-60,290,-230+Math.sin(t*4)*18);c.quadraticCurveTo(210,-180,100,-210);fs('#53b956');A.elipse(-70,-18-Math.max(0,pe),52,27,'#3d9a45');A.elipse(70,-18-Math.max(0,-pe),52,27,'#3d9a45');
    A.elipse(0,-185,142,172,'#5fcb62');A.elipse(0,-165,92,125,'#e6f7a8',0);for(let i=0;i<3;i++)A.linha([[-60,-220+i*50],[60,-220+i*50]],'#c5dd80',7);braco(-112,-240,-1,b[0],'#5fcb62');braco(112,-240,1,b[1],'#5fcb62');
    A.circulo(-76,-560,56,'#5fcb62');A.circulo(76,-560,56,'#5fcb62');A.caixa(-150,-560,300,190,85,'#5fcb62');A.caixa(-178,-462,356,142,70,'#7bdc75');
    olho(-76,-565,37,o);olho(76,-565,37,o);A.elipse(-38,-438,10,8,L,0);A.elipse(38,-438,10,8,L,0);bochecha(-138,-405);bochecha(138,-405);boca(0,-392,150,{...o,boca:(o.boca||0)*.55});
    A.poli([[-48,-395],[-24,-395],[-36,-370]],'#fff',5);A.poli([[24,-395],[48,-395],[36,-370]],'#fff',5)}
   else if(nome==='pipa'){A.linha([[-45,-70],[-45,-12]],'#ff9f2e',17);A.linha([[45,-70],[45,-12]],'#ff9f2e',17);A.elipse(-55,-10-Math.max(0,pe),40,15,'#ff9f2e',7);A.elipse(55,-10-Math.max(0,-pe),40,15,'#ff9f2e',7);
    A.elipse(0,-225,150,178,'#39406b');A.elipse(0,-265,102,118,'#fff',0);braco(-120,-250,-1,b[0],'#4d568c');braco(120,-250,1,b[1],'#4d568c');
    for(let i=-1;i<2;i++)A.elipse(i*26,-565,13,40,'#39406b',7,i*.5);A.circulo(0,-440,136,'#39406b');A.elipse(0,-425,104,98,'#fff',0);olho(-60,-462,35,o);olho(60,-462,35,o);bochecha(-92,-398);bochecha(92,-398);
    const q=(o.boca||0)*50;if(q>3)A.elipse(10,-345+q*.6,78,34+q*.4,'#d9541e',8);c.beginPath();c.moveTo(-72,-400);c.quadraticCurveTo(-40,-455,60,-450);c.quadraticCurveTo(235,-440,232,-300);c.quadraticCurveTo(205,-345,90,-345);c.quadraticCurveTo(-60,-340,-72,-400);fs('#ff9f2e',9);c.beginPath();c.moveTo(150,-428);c.quadraticCurveTo(235,-405,232,-300);c.quadraticCurveTo(205,-345,150,-347);c.closePath();fs(L,0);A.linha([[-30,-412],[60,-424],[120,-418]],'#ffcf5c',14)}
   else throw Error('personagem desconhecido: '+nome)})};
 return A}
module.exports={api,W,H,clamp,lerp,suave,quica};
