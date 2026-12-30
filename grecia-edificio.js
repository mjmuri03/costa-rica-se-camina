// Iglesia de Nuestra Señora de las Mercedes, Grecia. Fachada medida sobre fotos de The LEAF Project (2012); largo según OpenStreetMap. El interior es una interpretación a partir de la foto del altar de J. y R. Klotz.
import {T,taller,DIB,K,azar,mix,tela} from './taller.js';
const P0=2.1,RO=0xa8453c,BL=0xf6f1e6,L=58;
export function construye(){
const t=taller({terreno:()=>0,dib:{hie:[4.8,3.6,()=>tela(1024,768,(g,W,H)=>{const R=azar(21);g.fillStyle='#a5443b';g.fillRect(0,0,W,H);for(let i=0;i<4;i++)for(let k=0;k<4;k++){g.fillStyle=['#a8463d','#a1423a','#ad4a41','#9d4038'][(i*3+k*2)%4];g.fillRect(k*256,i*192,256,192);g.strokeStyle='#7c3029';g.lineWidth=5;g.strokeRect(k*256,i*192,256,192);g.fillStyle='#8a372f';for(let q=0;q<12;q++){for(const y of[10,182])g.fillRect(k*256+10+q*21,i*192+y-3,6,6)}for(let q=0;q<8;q++)for(const x of[10,246])g.fillRect(k*256+x-3,i*192+12+q*23,6,6)}})],
 zin:DIB.zinc('#8d3b34','#74302a'),pis:DIB.losa(['#c8a27a','#b58c64','#8f4a3b','#d6b48d'],'#7a5a43',.5,4),gr:DIB.repello('#a8a296',['rgba(140,134,122,.4)','rgba(196,190,176,.4)'],12),blan:DIB.tablas(['#ece6d8','#e6dfd0','#efeadd'],0,4,2,10,'#c9c0ae'),
 vit:[1.6,4,()=>tela(320,800,g=>{const R=azar(33),C=['#d9a13b','#b8402f','#3f7f6d','#2f5f9a','#e6c46a','#8a4a8c','#6aa05a'];g.fillStyle='#e9ddb8';g.fillRect(0,0,320,800);for(let i=0;i<20;i++)for(let k=0;k<8;k++){g.fillStyle=C[Math.floor(R()*7)];g.globalAlpha=.85;g.fillRect(k*40+3,i*40+3,34,34)}g.globalAlpha=1;g.strokeStyle='#3b332b';g.lineWidth=4;for(let i=0;i<=20;i++){g.beginPath();g.moveTo(0,i*40);g.lineTo(320,i*40);g.stroke()}for(let i=0;i<=8;i++){g.beginPath();g.moveTo(i*40,0);g.lineTo(i*40,800);g.stroke()}g.fillStyle='#fbe9a8';g.beginPath();g.arc(160,240,60,0,7);g.fill();g.stroke()})]}});
const{en,box,caja,cil,esf,torno,palo,viga,muro,faldon,gradas,piso,rampa,ext,hueco,mueveF,forma,cho,red,put,at}=t;
const punta=(a,b,y,z,h=.42,p=.55)=>{const n=Math.max(1,Math.round((b-a)/p)),w=(b-a)/n;box((a+b)/2,y,z,b-a,.3,.16,BL);const s=[[a,y+.02]];for(let i=0;i<n;i++)s.push([a+(i+.5)*w,y-h],[a+(i+1)*w,y+.02]);ext(forma(s),.08,0,0,z-.02,BL)};
// ventana ojival con tracería blanca
const vent=(x,y,w,h,z,vid=K.vid)=>{ext(mueveF(hueco('ojiva',w,h,.2),x,y,T.Shape),.12,0,0,z-.03,BL);ext(mueveF(hueco('ojiva',w,h,-.02),x,y,T.Shape),.14,0,0,z-.03,vid,0);const hy=h-w*.95;for(const d of w>1.6?[-w/4,0,w/4]:[0])box(x+d,y,z+.13,.07,hy+(d?w*.35:w*.2),.05,BL,0);for(let i=1;i<Math.max(2,Math.round(h/.8));i++)box(x,y+i*hy/Math.max(2,Math.round(h/.8)),z+.13,w*.96,.05,.05,BL,0);const g=new T.TorusGeometry(w*.17,.045,5,14);put(at(g,x,y+hy+w*.38,z+.14),BL,0)};
/* base y gradas */
caja(-13.4,-.2,-L,13.4,P0,.4,'gr');gradas(11,-13,13,.4,5.2,0,P0,'z','gr',-.2);rampa(-13,13,.4,5.2,P0,.02);piso(-13,13,-.6,.45,P0);for(const s of[-1,1])caja(s*13.2-.4,-.2,.4,s*13.2+.4,1.2,5.2,'gr');for(const s of[-1,1])cho(s*12.9,s*13.6,.4,5.2,1);
caja(-12.8,P0-.02,-L+.4,12.8,P0+.03,-.3,'pis',0);piso(-13,13,-L+1,-.3,P0+.03);
/* fachada */
muro(-6.3,6.3,P0,18,.5,'hie',[{x:0,y:P0,w:2.9,h:5.4,k:'ojiva',m:.0,pasa:1}],{perfil:[[6.3,16],[0,20.6],[-6.3,16]]});
ext((()=>{const s=mueveF(hueco('ojiva',2.9,5.4,.55),0,P0,T.Shape);s.holes.push(mueveF(hueco('ojiva',2.9,5.4,.0),0,P0,T.Path));return s})(),.4,0,0,.15,BL);for(const s of[-1,1])box(s*1.72,P0,.5,.5,3.2,.4,BL);
for(const s of[-1,1]){vent(s*4.1,P0+2.3,1.9,3.3,.25);vent(s*3.35,11.8,2,4.1,.25);
 // faldón calado del techo
 const n=11;for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,p=q=>[s*mix(0,6.35,q),mix(20.75,16.1,q)],A=p(a),B=p(b),Mx=p((a+b)/2);viga([A[0],A[1],.35],[B[0],B[1],.35],.3,.34,BL);ext(forma([[A[0],A[1]-.12],[Mx[0],Mx[1]-.62],[B[0],B[1]-.12]]),.08,0,0,.28,BL)}}
vent(0,11.8,2.2,5.4,.25);punta(-6.2,6.2,11,.3);palo([0,20.7,.2],[0,22.3,.2],.07,BL);palo([-.45,21.7,.2],[.45,21.7,.2],.06,BL);
/* torres gemelas */
for(const s of[-1,1])en(s*8.25,0,-1.5,0,()=>{const w=2.05,W=2*w;const C=(f)=>{for(let i=0;i<4;i++)en(Math.sin(i*Math.PI/2)*w,0,Math.cos(i*Math.PI/2)*w,i*Math.PI/2,()=>f(i))};
 caja(-w,P0,-w,w,17.6,w,'hie');cho(-w,w,-w,w);for(const a of[-1,1])for(const b of[-1,1])box(a*w,P0,b*w,.5,15.4,.5,'hie');
 C(i=>{if(i===0||(i===1&&s>0)||(i===3&&s<0)){if(i===0){// puerta lateral
   ext(mueveF(hueco('ojiva',2,5,.3),0,P0,T.Shape),.14,0,0,.0,BL);ext(mueveF(hueco('ojiva',2,5),0,P0,T.Shape),.16,0,0,.02,RO);for(const d of[-.5,.5]){box(d,P0+.1,.2,.75,2.8,.06,0xf0d9a0);box(d,P0+.25,.24,.5,2.5,.05,RO)}box(0,P0+3.05,.2,2,.16,.08,BL);const g=new T.TorusGeometry(.42,.08,6,16);put(at(g,0,P0+3.9,.2),BL,0)}else vent(0,P0+2.3,1.4,3,.02);vent(0,12,1.35,2.9,.02)}punta(-w-.25,w+.25,11,.3);punta(-w-.25,w+.25,17.3,.3)});
 const v=1.8;caja(-v,17.6,-v,v,22.4,v,'hie');for(let i=0;i<4;i++)en(Math.sin(i*Math.PI/2)*v,0,Math.cos(i*Math.PI/2)*v,i*Math.PI/2,()=>{for(const d of[-.62,.62]){ext(mueveF(hueco('ojiva',.95,3.3,.13),d,18.3,T.Shape),.1,0,0,0,BL);ext(mueveF(hueco('ojiva',.95,3.3),d,18.3,T.Shape),.12,0,0,0,0x5a2420);for(let q=0;q<8;q++)box(d,18.45+q*.32,.14,.86,.09,.06,0x7c342d,0)}punta(-v-.3,v+.3,22.3,.32);for(const d of[-1,1])cil(d*(v+.05),22.6,.05,.14,.9,BL,.02,4)});
 // chapitel en dos cuerpos
 const e=(y0,y1,a,b,c)=>cil(0,y0,0,a*Math.SQRT2,y1-y0,c,b*Math.SQRT2,4,1);en(0,0,0,Math.PI/4,()=>{e(22.6,26.2,1.75,1.25,'hie');e(26.2,27,1.35,1.3,BL);e(27,33,1.2,.06,'hie')});for(let i=0;i<4;i++)en(Math.sin(i*Math.PI/2)*1.3,0,Math.cos(i*Math.PI/2)*1.3,i*Math.PI/2,()=>{for(const d of[-.7,0,.7]){const g=new T.CylinderGeometry(.2,.2,.08,10);g.rotateX(Math.PI/2);put(at(g,d,26.6,.04),RO,0)}});
 if(s>0){const g=new T.CylinderGeometry(.85,.85,.12,28);g.rotateX(Math.PI/2);put(at(g,0,24.2,1.62),0xfdfaf0);for(let i=0;i<12;i++){const a=i*Math.PI/6;box(Math.sin(a)*.68,24.15+Math.cos(a)*.68,1.7,.07,.11,.04,K.ne,0)}viga([0,24.2,1.71],[.42,24.35,1.71],.03,.08,K.ne,0);viga([0,24.2,1.71],[-.1,24.75,1.71],.03,.06,K.ne,0)}
 palo([0,33,0],[0,34.4,0],.05,BL);palo([-.35,33.9,0],[.35,33.9,0],.05,BL)});
/* costados bajos y claristorio */
for(const s of[-1,1]){en(s*11.6,0,-1.6,0,()=>{muro(-1.4,1.6*1,P0,9.2,.4,'hie',[],{perfil:s>0?[[1.6,8.6],[-1.4,9.4]]:[[1.6,9.4],[-1.4,8.6]]});vent(.1,P0+2.3,1.4,3.1,.2);viga([-1.5*1,s>0?9.5:8.7,.25],[1.7,s>0?8.7:9.5,.25],.3,.3,BL)});
 const la=(x,z0,z1,y0,y1,n,vy,vw,vh,col)=>en(x,0,(z0+z1)/2,s*Math.PI/2,()=>{const l=Math.abs(z1-z0);const v=[];for(let i=0;i<n;i++)v.push({x:(i+.5)*l/n-l/2,y:vy,w:vw,h:vh,k:'ojiva',m:.2,cm:BL,f:'vit'});muro(-l/2,l/2,y0,y1,.4,'hie',v,col?{}:{sin:1});punta(-l/2,l/2,y1-.1,.3);for(let i=0;i<=n;i++)box(i*l/n-l/2,y0,.3,.6,y1-y0-.2,.45,'hie')});
 la(s*13,-1.8,-L+9,P0-.1,8.6,8,P0+2.2,1.7,3.7,1);la(s*6.4,-3.4,-L+7,11.2,16,8,11.9,1.5,2.9,0);
 faldon([[s*13.6,8.5,s>0?-1.4:-L+8.6],[s*13.6,8.5,s>0?-L+8.6:-1.4],[s*6.3,11.3,s>0?-L+8.6:-1.4],[s*6.3,11.3,s>0?-1.4:-L+8.6]],'zin',{liso:1,abajo:0xe9e2d2});
 faldon([[s*7,15.8,s>0?.1:-L+6],[s*7,15.8,s>0?-L+6:.1],[0,20.7,s>0?-L+6:.1],[0,20.7,s>0?.1:-L+6]],'zin',{liso:1,abajo:'blan'});
 // interior: columnas de hierro, arcos ojivales y nervaduras
 const N=7,pz=(L-15)/N;for(let i=0;i<=N;i++){const z=-5-i*pz;cil(s*6.1,P0,z,.42,.7,0x7d6b58,.34,8);cil(s*6.1,P0+.7,z,.2,6.5,0xe9e0cc,.18,12);for(const a of[0,1,2,3])palo([s*6.1+Math.cos(a*1.57)*.25,P0+.7,z+Math.sin(a*1.57)*.25],[s*6.1+Math.cos(a*1.57)*.23,P0+7.2,z+Math.sin(a*1.57)*.23],.07,0xf3ecdc);cil(s*6.1,P0+7.1,z,.28,.5,0xc9a45a,.55,8);red(s*6.1,z,.42);
  if(i<N){const q=new T.Shape();q.moveTo(-pz/2,0);q.lineTo(-pz/2+.3,0);q.quadraticCurveTo(-pz/2+.45,2.1,0,2.9);q.quadraticCurveTo(pz/2-.45,2.1,pz/2-.3,0);q.lineTo(pz/2,0);q.lineTo(pz/2,3.4);q.lineTo(-pz/2,3.4);q.closePath();en(s*6.15,P0+7.4,z-pz/2,Math.PI/2,()=>ext(q,.3,0,0,-.15,0xe9e2d2))}
  let p=[s*6,11.2,z];for(let k=1;k<=7;k++){const a=k/7,q=[s*6*Math.cos(a*Math.PI/2)**.9,11.2+7.6*Math.sin(a*Math.PI/2),z];if(k===7)q[0]=0;viga(p,q,.16,.22,0x6a4a34,0);p=q}
  p=[s*12.6,P0+4.6,z];for(let k=1;k<=5;k++){const a=k/5,q=[s*mix(12.6,6.3,a),P0+4.6+3.6*Math.sin(a*Math.PI/2),z];viga(p,q,.12,.18,0x6a4a34,0);p=q}}
 caja(s>0?6.35:-12.8,8.5,-L+9,s>0?12.8:-6.35,8.6,-1.9,'blan',0)}
/* ábside y altar de mármol */
{const z=-L+8.6;en(0,0,z,Math.PI,()=>{});en(0,0,z,0,()=>{muro(-13,13,P0-.1,8.6,.4,'hie',[{x:-9.6,y:P0+2.2,w:1.6,h:3.6,k:'ojiva',m:.18,cm:BL,f:'vit'},{x:9.6,y:P0+2.2,w:1.6,h:3.6,k:'ojiva',m:.18,cm:BL,f:'vit'}],{perfil:[[13,8.5],[6.3,11.4],[6.3,8.62],[-6.3,8.62],[-6.3,11.4],[-13,8.5]]});muro(-6.4,6.4,8.5,16,.4,'blan',[{x:0,y:11,w:2.1,h:5.6,k:'ojiva',m:.18,cm:0x6a4a34,f:'vit'},{x:-3.5,y:11,w:1.7,h:4.2,k:'ojiva',m:.18,cm:0x6a4a34,f:'vit'},{x:3.5,y:11,w:1.7,h:4.2,k:'ojiva',m:.18,cm:0x6a4a34,f:'vit'}],{perfil:[[6.4,15.9],[0,20.4],[-6.4,15.9]],sin:1});
  box(0,P0,.28,12.4,7.6,.14,0x7a2320,0);const n=16;const s=[[-6.2,9.75]];for(let i=0;i<n;i++)s.push([-6.2+(i+.0)*12.4/n+.02,9],[-6.2+(i+.5)*12.4/n,9.5],[-6.2+(i+1)*12.4/n-.02,9]);s.push([6.2,9.75]);ext(forma(s),.1,0,0,.34,0xa8302b)});
 for(let i=0;i<3;i++)caja(-6+i*.6,P0,z+.4,6-i*.6,P0+.2*(i+1),z+7-i*.6,0xe6e0d2);piso(-6,6,z+.4,z+6.6,P0+.35);const y=P0+.6,M=0xf0ece2,MR=0x8a4436;
 en(0,y,z+1.5,0,()=>{box(0,0,0,5.6,1,1.5,M);for(let i=0;i<5;i++){box((i-2)*1.05,.12,.77,.6,.72,.05,i%2?0x3f6b62:0xc08a3a);for(const s of[-1,1])cil((i-2)*1.05+s*.42,.08,.8,.05,.8,MR,.05,8)}box(0,1,0,5.9,.12,1.7,M);box(0,1.12,-.25,5,.5,.9,M);box(0,1.62,-.3,5.2,.08,1,M);for(const s of[-1,1]){box(s*2.35,1.7,-.3,1.1,1.5,.8,M);ext(mueveF(hueco('ojiva',.7,1.1),s*2.35,1.85,T.Shape),.05,0,0,.1,0x4f7a86);ext(forma([[-.62,0],[.62,0],[0,.6]]),.8,s*2.35,3.2,-.7,M)}
  box(0,1.7,-.3,3,1.7,.9,M);for(const s of[-1,1]){box(s*1.25,1.7,-.2,.45,5.2,.7,M);cil(s*1.25,6.9,-.2,.3,1.5,M,.02,4);cil(s*1.25,3.4,.2,.12,1.7,MR,.12,10);cil(s*1.75,3.2,-.2,.14,3.2,M,.02,6)}box(0,1.75,.17,1,1.4,.06,0xc7a04a);const a=mueveF(hueco('ojiva',2.05,3.6,.35),0,3.3,T.Shape);a.holes.push(mueveF(hueco('ojiva',2.05,3.6),0,3.3,T.Path));ext(a,.8,0,0,-.6,M);ext(mueveF(hueco('ojiva',2.05,3.6),0,3.3,T.Shape),.05,0,0,-.6,0xc9d3da);cil(0,6.9,-.2,.42,2.2,M,.02,4);for(let i=0;i<5;i++)cil((i-2)*.5,6.6-Math.abs(i-2)*.25,.05,.1,.8,M,.01,4);
  // imagen
  torno([[.42,0],[.36,.4],[.22,1],[.26,1.15],[.1,1.35],[0,1.36]],0,3.45,-.15,0xf2e6c8,14);esf(0,4.95,-.15,.15,0xd9b08c);cil(0,5.05,-.15,.12,.14,0xd3a044,.17,8);torno([[.13,0],[.09,.25],[0,.36]],.22,4.35,.05,0xf6f1e6,10);for(const s of[-1,1]){torno([[.2,0],[.17,.5],[.08,.62],[0,.63]],s*.7,3.45,.05,s>0?0xb5423a:0x3b4452,10);esf(s*.7,4.18,.05,.1,0xc99a78)}
  for(const s of[-1,1]){torno([[.28,0],[.2,.7],[.1,1],[0,1]],s*2.1,3.95,.1,M,10);esf(s*2.1,5.05,.1,.12,M);for(const q of[-1,1]){const g=new T.CircleGeometry(1,8);g.scale(.16,.5,1);g.rotateZ(-q*.4);put(at(g,s*2.1+q*.26,4.95,0),M,0)}}});cho(-3,3,z+.4,z+2.7);
 box(0,y,z+4.4,2.4,.95,1,M);box(0,y+.95,z+4.4,2.8,.1,1.2,0xffffff);cho(-1.4,1.4,z+3.8,z+5,1);en(-4.6,P0,z+8.4,0,()=>{cil(0,0,0,.35,.9,M,.2,8);cil(0,.9,0,.6,.3,M,.68,8);cil(0,1.2,0,.6,.12,0xc99a3c,.55,8)});red(-4.6,z+8.4,.7);
 // cabecera exterior
 for(let i=0;i<5;i++){const a=Math.PI/2+(i+.5)*Math.PI/5,r=6.4;en(Math.sin(a)*r,0,z-1+Math.cos(a)*r,a,()=>{muro(-2.1,2.1,P0-.1,13,.4,'hie',[]);vent(0,P0+4,1.5,4,.2);punta(-2.1,2.1,12.9,.3)})}torno([[7.3,0],[6.6,.6],[.3,4.4],[0,4.5]],0,12.9,z-1,0x7f362f,10,1);caja(-6.6,-.2,z-7.4,6.6,P0,z,'gr')}
/* bancas y puertas */
for(let i=0;i<13;i++)for(const s of[-1,1]){const z=-8-i*2.05,x=s*3.2;box(x,P0+.45,z,3.8,.07,.5,0x8f4f2d);box(x,P0+.55,z+.28,3.8,.5,.07,0x7b4124);for(const d of[-1.9,1.9])box(x+d,P0,z+.06,.09,1.05,.62,0x6a371e);cho(x-1.9,x+1.9,z-.28,z+.35,1)}
for(const s of[-1,1])en(s*1.45,P0,-.3,s*1.25,()=>{box(-s*.7,0,0,1.38,4.2,.12,RO);for(let i=0;i<3;i++)box(-s*.7,.25+i*1.3,.08,1,1,.05,0xf0d9a0)});
for(const z of[-10,-20,-30,-40]){palo([0,18.5,z],[0,9.6,z],.02,K.hi,.02,4);cil(0,9,z,.5,.12,0xc9a45a,.5,12);for(let i=0;i<8;i++){const a=i*Math.PI/4;cil(Math.cos(a)*.5,9.1,z+Math.sin(a)*.5,.05,.3,0xfff4cf,.05,6,0)}}
/* parque con fuente */
cil(0,0,24,7.4,.75,'gr',7.4,40);cil(0,.7,24,6.9,.08,0x57c3c0,6.9,40,0);for(const[x,z]of[[0,24],[3,25.5],[-3,25.5],[2.6,22],[-2.6,22]]){torno([[.5,0],[.4,.6],[.22,1.3],[0,1.7]],x,.78,z,0xeef7f5,10)}red(0,24,7.8);
for(let i=0;i<40;i++){const a=i/40*Math.PI*2;if(Math.abs(Math.sin(a))<.12)continue;const x=Math.cos(a)*9.6,z=24+Math.sin(a)*9.6;if(i%5)t.roca(x,.45,z,.75,.55,.7,0x8aa33e,i,2)}
for(const s of[-1,1]){t.farol(s*13.5,12.5,4.2);t.farol(s*17,30,4.2);t.banca(s*14.5,20,-s*Math.PI/2);t.banca(s*14.5,27,-s*Math.PI/2);t.palma(s*20,16,11);t.palma(s*22,33,12);t.gran(s*30,24,{h:13,r:.5,s:4+s,n:3,c:[K.vo,0x5d8250,K.ve]});t.gran(s*27,-14,{h:9,r:.35,s:9+s,n:2});t.gran(s*28,-42,{h:10,r:.4,s:14+s,n:2,c:[K.vl,K.ve]});t.flores(s*18,7,1.8,12);t.seto(s*16,-2,s*16,-30,.8)}
const tipo=(x,z)=>{const u=Math.abs(x);if(z>5&&z<11)return'a';if(z>=11&&z<11.6||z>=17.2&&z<17.8&&0)return'b';if(z>=11.6&&z<45&&u<40){const d=Math.hypot(x,z-24);return d<12.5||Math.abs(u-15.6)<2.2||Math.abs(z-24)<1.6||Math.abs(u-Math.abs(z-24))<1.1?'a':'z'}if(z>=45&&z<46)return'b';if(z>=46&&z<54)return'c';if(u<19&&z>-66)return u>13.4&&u<15?'a':'z';if(u<36&&z>-68)return'z';if(u<37&&z>-69)return'b';if(u<45&&z>-77)return'c';return'l'};
t.tierra([-38,-70,38,46],[-160,-190,160,150],tipo);t.zacate(1100,-36,36,-67,44,(x,z)=>tipo(x,z)==='z');
t.ronda(56,82,0,-14,(x,z)=>Math.abs(x)>50||z<-84||z>60,8);t.bosque([[-50,36,1.2],[50,34,1.1],[-52,-60,1.3],[54,-52,1.2],[-26,60,1],[26,62,1.1]]);
t.cerros(0,[[330,34,80,0x8fb3bd,.7],[262,16,44,0x86a98a,1.1],[214,2,14,0x86a765,2.1]]);
return t.arma()}
