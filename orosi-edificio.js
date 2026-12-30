// Iglesia de San José de Orosi, Paraíso de Cartago. Planta de Henryficar (Wikimedia Commons, 2018); alzados e interior medidos sobre fotos de Jimena Murillo Murillo (2023) y Bernard Gagnon (2023).
import {T,taller,DIB,K,azar,mix,tela} from './taller.js';
const P0=.15,PZ=.45,CU=7.6,PE=.6,BL=0xf4eee0,MO=0xe6dcc6,GO=0xd9a53c,RJ=0x8f323a,VD=0x3f5a46,MA=0x5a3a26,GR=0x9d978a;
const te=x=>CU-PE*Math.abs(x);
export function construye(){
const t=taller({terreno:()=>0,dib:{cal:DIB.repello('#f6f1e6',['rgba(214,205,186,.45)','rgba(255,255,255,.6)','rgba(170,164,150,.22)'],14,6,3),tor:DIB.repello('#f1ecdf',['rgba(120,118,110,.28)','rgba(255,255,255,.6)','rgba(150,146,136,.3)'],26,5,3),pie:DIB.repello('#a7a094',['rgba(80,78,72,.4)','rgba(205,200,186,.4)'],20,3,2),
 teja:DIB.teja(['#7f4a3a','#6d4034','#8f5640','#5f3a31','#77473a','#a06a4c','#694237']),tec:DIB.tablas(['#5e3d2a','#54361f','#674531','#5a3a27'],1,4,2,9,'#33211a'),ced:DIB.tablas(['#9c6239','#8d5631','#a86c41'],1,2.4,4,6,'#5e3820'),pue:DIB.tablas(['#6b472f','#5d3d29','#745038'],1,2,2,8,'#35231a'),lad:DIB.losa(['#a8604a','#99543f','#b56c52'],'#74402f',.6,4),
 esp:[1.6,1.6,()=>tela(640,640,g=>{const R=azar(5),C=['#a55f47','#96543e','#b06a50','#8c4d3a'];g.fillStyle='#6d3d2e';g.fillRect(0,0,640,640);const L=160,A=40;for(let j=-6;j<22;j++)for(let i=-6;i<10;i++){const x=i*L+(j%4)*A,y=j*A;g.fillStyle=C[Math.floor(R()*4)];g.save();g.beginPath();g.rect(0,0,640,640);g.clip();if((i+j)&1){g.fillRect(x+2,y+2,L-4,A-4)}else{g.fillRect(x+2,y+2,A*2-4,A-4);g.fillRect(x+A*2+2,y+2,A*2-4,A-4)}g.restore()}})]}});
const{en,box,caja,cil,esf,torno,palo,viga,roca,muro,faldon,cumbre,piso,rampa,ext,hueco,mueveF,forma,cho,put,at,letrero}=t,R=azar(9);
/* ---------- pisos ---------- */
caja(-5.4,-.2,-26,5.4,P0,-.1,'esp',0);piso(-5.4,5.4,-26,.3,P0);caja(-1.6,-.2,-.4,1.6,P0,1.0,0xb9b1a0);piso(-1.6,1.6,-.4,1,P0);
caja(-10,-.2,-4.6,-5.3,P0+.012,-.5,'esp',0);piso(-10,-5.3,-4.6,-.5,P0);caja(-10.8,-.2,-24.4,-5.3,P0+.012,-18.2,'esp',0);caja(5.3,-.2,-7.85,6.4,P0+.012,-6.05,'esp',0);piso(-10.8,-5.3,-24.4,-18.2,P0);
caja(-2.7,-.2,-32.1,2.7,PZ,-26.2,'esp',0);for(let i=0;i<2;i++)caja(-2.6,-.2,-26.5,2.6,P0+.15*(i+1),-25.4+(-i)*.4,0x8d5442);piso(-2.6,2.6,-32,-25.8,PZ);piso(-2.6,2.6,-25.8,-25.4,P0+.15);piso(5.2,7.3,-8,-5.9,P0);
/* ---------- fachada ---------- */
muro(-10.4,5.4,-.1,4,.9,'cal',[{x:0,y:P0,w:2.1,h:3.3,k:'medio',m:0,pasa:1},{x:.0,y:4.35,w:.75,h:1.5,k:'bajo',m:0,f:'n'}].map((v,i)=>i?{...v,x:.15}:v),{perfil:[[5.4,te(5.4)-.12],[0,CU-.14],[-6.6,te(6.6)-.14],[-10.4,2.34]]});
{const f=.46;for(const s of[-1,1]){box(s*1.42,P0,f,.5,1.95,.16,BL);box(s*1.45,P0+1.95,f+.02,.86,.14,.26,MO);box(s*1.45,P0+2.09,f+.05,1,.12,.34,BL);box(s*1.42,P0,f+.03,.62,.32,.22,BL)}
 {const q=mueveF(hueco('medio',2.1,3.3,.34),0,P0,T.Shape);q.holes.push(mueveF(hueco('medio',2.1,3.3,.02),0,P0,T.Path));ext(q,.14,0,0,f-.04,BL)}{const q=mueveF(hueco('medio',2.1,3.3,.44),0,P0,T.Shape);q.holes.push(mueveF(hueco('medio',2.1,3.3,.34),0,P0,T.Path));ext(q,.2,0,0,f-.04,MO)}
 for(const s of[-1,1])for(const y of[4.1,4.35])box(s*2.1+.1,y,f+.02,2.4-.4*(y>4.2),.07,.1,MO);
 for(let i=0;i<4;i++)box(-.12+i*.18,4.4,.05,.05,1.4,.05,MA,0);box(.15,4.32,f,1.1,.12,.14,MO);
 box(-2.5,-.1,f-.02,15.8-.0,.42,.12,BL,0);
 // puertas abiertas
 for(const s of[-1,1])en(s*1.0,P0,-.5,s*.12,()=>{box(0,0,-.55,.09,3.0,1.0,'pue');for(let i=0;i<4;i++)box(-s*.06,.3+i*.7,-.55,.03,.1,.9,MA,0)});
 box(-8.1,1.1,f-.02,.9,1,.06,K.ne);for(let i=0;i<4;i++)box(-8.4+i*.2,1.1,f+.03,.04,1,.04,MA,0)}
/* ---------- costados ---------- */
en(5.85,0,0,Math.PI/2,()=>muro(4.6,26.4,-.1,te(6.35)-.1,.95,'cal',[{x:6.95,y:P0,w:1.9,h:2.7,k:'rect',m:0,pasa:1},{x:15,y:1.7,w:.9,h:1.1,k:'rect',m:0,f:'v',cv:MA},{x:21.5,y:1.7,w:.9,h:1.1,k:'rect',m:0,f:'v',cv:MA}]));
en(-5.85,0,0,-Math.PI/2,()=>muro(-26.4,-.4,-.1,te(6.35)-.1,.95,'cal',[{x:-21.7,y:P0,w:3,h:2.75,k:'bajo',m:0,pasa:1},{x:-10.9,y:P0,w:1.8,h:2.6,k:'rect',m:0,f:'pue'},{x:-14.6,y:1.7,w:.9,h:1.1,k:'rect',m:0,f:'v',cv:MA},{x:-2.7,y:P0,w:1.3,h:2.3,k:'rect',m:0,pasa:1}]));
box(6.33,P0+2.7,-6.95,.12,.22,2.4,MA);for(const s of[-1,1])box(6.33,P0,-6.95+s*1.05,.12,2.7,.18,MA);en(6.3,P0,-7.95,-.35,()=>{box(.5,0,0,1,2.65,.08,'pue')});en(6.3,P0,-5.95,.25,()=>{box(.5,0,0,1,2.65,.08,'pue')});
for(const s of[-1,1])box(s*5.5,te(6.35)-.12,-13.3,.24,.62,25.8,'cal',0);
// testero a los lados del presbiterio, presbiterio y capillas
for(const s of[-1,1]){en(0,0,-26.1,0,()=>muro(s>0?2.6:-5.5,s>0?5.5:-2.6,-.1,5,.8,'cal',[],{perfil:s>0?[[5.5,te(5.5)-.1],[2.6,te(2.6)-.1]]:[[-2.6,te(2.6)-.1],[-5.5,te(5.5)-.1]]}));caja(s>0?2.6:-3.4,-.1,-32.6,s>0?3.4:-2.6,te(3)-.1,-26.1,'cal');cho(s>0?2.6:-3.4,s>0?3.4:-2.6,-32.6,-26)}
en(0,0,-32.5,0,()=>muro(-3.4,3.4,-.1,5,.8,'cal',[],{perfil:[[3.4,te(3.4)-.1],[0,CU-.12],[-3.4,te(3.4)-.1]]}));box(2.58,2.4,-29.4,.06,1.3,1.1,0xfdf8e6);box(-2.58,2.4,-29.4,.06,1.3,1.1,0xfdf8e6);
const bajo=(x0,x1,z0,z1,h0,h1)=>{en(x0,0,0,-Math.PI/2,()=>muro(z0,z1,-.1,h1,.8,'cal',[]));for(const z of[z0,z1])if(z<-.6)en(0,0,z,0,()=>muro(x0-.4,x1,-.1,h1,.8,'cal',[],{perfil:[[x1,h0],[x0-.4,h1]]}))};
bajo(-10.1,-6.2,-4.9,-.4,3.25,2.28);bajo(-11,-6.2,-24.7,-17.9,3.25,2.12);
/* ---------- techos de teja ---------- */
const A={abajo:'tec',canto:MA};
for(const s of[-1,1]){const L=[[s*7.05,te(7.05),.95],[s*7.05,te(7.05),-26.6],[0,CU,-26.6],[0,CU,.95]],L2=[[s*3.75,te(3.75),-26.6],[s*3.75,te(3.75),-33.3],[0,CU,-33.3],[0,CU,-26.6]];faldon(s>0?L:[L[1],L[0],L[3],L[2]],'teja',A);faldon(s>0?L2:[L2[1],L2[0],L2[3],L2[2]],'teja',A)}
cumbre([0,CU+.06,.95],[0,CU+.06,-33.3]);
faldon([[-10.95,2.32,-5.5],[-10.95,2.32,.95],[-6.9,te(6.9)+.02,.95],[-6.9,te(6.9)+.02,-5.5]],'teja',A);faldon([[-11.85,2.2,-25.3],[-11.85,2.2,-17.3],[-6.9,te(6.9)+.02,-17.3],[-6.9,te(6.9)+.02,-25.3]],'teja',A);
for(const s of[-1,1]){viga([0,CU-.12,.72],[s*7,te(7)-.12,.72],.16,.24,MA);for(const x of[2.7,5.6])box(s*x,te(x)-.42,.5,.22,.24,.95,MA)}box(0,CU-.42,.5,.24,.26,.95,MA);viga([-6.9,te(6.9)-.1,.72],[-10.9,2.22,.72],.14,.2,MA);
/* ---------- torre ---------- */
en(7.75,0,-2.3,0,()=>{const cua=(w,y,h,c,w1=w)=>{const g=new T.CylinderGeometry(w1/Math.SQRT2,w/Math.SQRT2,h,4);g.rotateY(Math.PI/4);const u=g.attributes.uv;if(typeof c==='string'){for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*4*w/5,u.getY(i)*h/3)}put(at(g,0,y+h/2,0),c)};
 cua(5.7,-.1,.55,'tor');cua(5.55,.45,.2,'pie',5.2);cua(5.35,.65,.28,'tor',5.35);cua(5.2,.93,.18,'pie',4.9);cho(-2.85,2.85,-2.85,2.85);
 cua(4.75,1.1,6.2,'tor',4.5);
 const cor=(y,w,o=[0,.16,.32,.5],h=.16)=>{o.forEach((q,i)=>cua(w+q*2*.62,y+i*h,h,i===o.length-1?'pie':'tor',w+q*2*.62+.06))};
 cor(7.3,4.55,[.05,.12,.3,.5,.62],.15);
 for(let i=0;i<4;i++)en(0,0,0,i*Math.PI/2,()=>{// pilastra con canales, resalte de cornisa y franja ondulada
  box(0,1.1,2.32,1.5,6.2,.16,'tor');for(const s of[-.17,.17]){box(s*1.5,1.7,2.39,.13,5.1,.05,0xbdb6a6,0)}for(let k=0;k<5;k++)box(0,7.3+k*.15,2.3+[.05,.12,.3,.5,.62][k]*.62+.05,1.7,.15,.2,k===4?'pie':BL);
  for(let k=0;k<17;k++){const x=(k-8)*.245;for(let m=0;m<4;m++)box(x+(m%2?.03:-.03),8.25+m*.2,2.2,.1,.2,.1,m%2?0xcfc8b8:BL,0)}
  en(0,0,2.02,0,()=>{muro(-2.18,2.18,9.5,12.3,.32,'tor',[{x:0,y:9.55,w:1.25,h:2.05,k:'medio',m:0}],{sin:1});for(const s of[-1,1]){box(s*1.0,10.6,.12,.75,.1,.3,MO);box(s*1.0,10.7,.14,.85,.12,.38,BL)}});
  for(let k=0;k<4;k++){const x=(k-1.5)*.78;ext(forma([[-.26,0],[.26,0],[.2,.3],[0,.5],[-.2,.3]]),.2,x,13,2.0,'pie')}
  en(2.13,0,2.13,0,()=>{box(0,13,0,.72,.62,.72,'tor');box(0,13.6,0,.86,.1,.86,'pie');const g=new T.CylinderGeometry(.02,.5,.85,4);g.rotateY(Math.PI/4);put(at(g,0,14.12,0),'pie')})});
 cua(4.3,8.1,1.02,'tor');cor(9.1,4.35,[.04,.16,.26],.13);cor(12.3,4.36,[.04,.12,.28,.46,.56],.14);
 {const g=new T.CylinderGeometry(.36,1.95,2.15,8,1);g.rotateY(Math.PI/8);put(at(g,0,14.05,0),'pie');cil(0,15.1,0,.42,.16,'pie',.4,10)}
 const FE=0x4a3a30;palo([0,15.2,0],[0,17.1,0],.035,FE);palo([-.42,16.35,0],[.42,16.35,0],.03,FE);for(let i=0;i<8;i++){const a=i*Math.PI/4+.39;palo([0,16.35,0],[Math.cos(a)*.24,16.35+Math.sin(a)*.24,0],.014,FE)}for(const s of[-1,1])esf(s*.44,16.35,0,.05,FE);ext(forma([[0,0],[.42,0],[.3,.1],[.42,.2],[0,.2]]),.02,.02,16.8,0,FE);
 for(let i=0;i<4;i++){const a=i*Math.PI/2,x=Math.sin(a)*1.35,z=Math.cos(a)*1.35;torno([[0,.62],[.12,.62],[.2,.5],[.23,.25],[.36,0],[.33,0],[.2,.25]],x,10.15,z,0x5d6b5a,16);palo([x,10.75,z],[x,11.15,z],.03,FE);palo([x,10.2,z],[x,9.98,z],.035,FE)}for(const y of[11.15]){box(0,y,0,3.6,.12,.12,MA);box(0,y,0,.12,.12,3.6,MA)}});
/* ---------- interior ---------- */
const Z=[-4.6,-8.1,-11.9,-15.6,-19.5,-23.2],hp=te(2.7)-.55;
for(const s of[-1,1]){for(const z of Z){box(s*2.7,P0,z,.42,.28,.42,GR);box(s*2.7,P0+.28,z,.3,hp-P0-.28,.3,0x8a5a36);box(s*2.7,hp-.24,z,.3,.12,1.3,MA);box(s*2.7,hp-.12,z,.3,.12,.9,MA);t.red(s*2.7,z,.24)}box(s*2.7,hp,-12.9,.3,.32,26.2,MA)}
for(const z of Z)for(const d of[-.35,.35])box(0,hp+.3,z+d,5.6,.24,.22,MA);
// varas del cielo
for(const s of[-1,1])for(let i=1;i<9;i++){const x=i*.78;if(Math.abs(x-2.7)<.2||x>5.4)continue;viga([s*x,te(x)-.09,-.5],[s*x,te(x)-.09,-26],.05,.05,0x8a6240,0)}
// coro alto sobre la entrada
box(0,3.55,-2.6,5.2,.16,4.1,'pue');for(let i=0;i<17;i++)cil(-2.4+i*.3,3.7,-4.55,.035,.75,0x7a4a2c,.035,6,0);box(0,4.45,-4.55,5.1,.09,.12,MA);
// bancas de copete ondulado
const ban=(x,z,w)=>{box(x,P0+.42,z,w,.06,.46,0x7d4a2b);box(x,P0+.1,z+.22,w,.62,.05,0x6d3f25);const s=new T.Shape();s.moveTo(-w/2,0);for(let i=0;i<=24;i++){const k=i/24,u=Math.abs((k*2)%1-.5)*2;s.lineTo(-w/2+k*w,.05+.2*Math.max(0,1-u*1.5)**.7)}s.lineTo(w/2,0);s.closePath();ext(s,.05,x,P0+.72,z+.2,0x6d3f25);for(const q of[-1,1]){box(x+q*(w/2-.03),P0,z,.07,.62,.5,0x5a3420);box(x+q*(w/2-.03),P0+.62,z-.05,.08,.06,.5,0x5a3420)}cho(x-w/2,x+w/2,z-.26,z+.3,1)};
for(let i=0;i<11;i++)for(const s of[-1,1])ban(s*1.68,-6.6-i*1.42,1.75);
for(const[x,z,l]of[[-4.95,-13.2,2],[4.95,-12.2,2.2],[4.95,-17.8,1.8]]){box(x,P0+.42,z,.36,.07,l,0x7d4a2b);for(const d of[-.4,.4])box(x,P0,z+d*l,.3,.42,.1,0x5a3420);cho(x-.2,x+.2,z-l/2,z+l/2,1)}
// marcos del vía crucis
const marco=(x,z,ry,n)=>en(x,0,z,ry,()=>{box(0,1.45,.04,1,1.35,.07,RJ);box(0,1.6,.07,.7,1.05,.05,0x33302b);box(-.08,1.75,.1,.2,.6,.02,0x5b4a63,0);esf(-.08,2.43,.1,.07,0xc29a78,[1,1.2,.3],8);viga([-.25,2.35,.1],[.28,1.85,.1],.07,.02,0x7a5236,0);box(.2,1.75,.1,.16,.5,.02,0x7a3f34,0);const s=new T.Shape();s.moveTo(-.48,0);s.quadraticCurveTo(-.45,.22,-.2,.24);s.quadraticCurveTo(0,.46,.2,.24);s.quadraticCurveTo(.45,.22,.48,0);s.closePath();ext(s,.07,0,2.8,.02,0x4c5047);esf(0,2.98,.1,.11,0xd9d2bf,[1.1,1,.3],10);for(const[a,b]of[[-.42,1.53],[.42,1.53],[-.42,2.72],[.42,2.72]])esf(a,b,.09,.09,GO,[1.1,1.1,.4],8);for(let i=0;i<5;i++)for(const s2 of[-1,1])esf(s2*.43,1.75+i*.19,.09,.05,i%2?GO:VD,[1,1.3,.4],6);for(let i=0;i<4;i++)for(const y of[1.52,2.73])esf(-.24+i*.16,y,.09,.05,i%2?GO:VD,[1.3,1,.4],6);palo([0,3.1,.05],[0,3.42,.05],.02,MA);palo([-.09,3.32,.05],[.09,3.32,.05],.02,MA)});
for(const z of[-9.6,-12.6,-16.8,-19,-23.9])marco(5.36,z,-Math.PI/2);for(const z of[-6.6,-8.4,-13.0,-16.2,-18.6])marco(-5.36,z,Math.PI/2);
// lámparas
for(const z of[-6.2,-13.7,-21.3]){palo([0,3.9,z],[0,hp+.4,z],.015,K.hi,.015,4);palo([-.45,3.9,z],[.45,3.9,z],.03,0x8a6240);for(const[x,d]of[[-.45,0],[.45,0],[0,.35]]){cil(x,3.8,z+d,.12,.08,GO,.1,10);esf(x,3.68,z+d,.14,0xfff3cf,[1,.95,1],10)}}
/* retablos */
const colS=(x,y,z,h)=>{cil(x,y,z,.1,h,RJ,.1,10,0);for(let i=0;i<Math.round(h/.13);i++){const a=i*.9;esf(x+Math.cos(a)*.08,y+.08+i*.13,z+Math.abs(Math.sin(a))*.08,.055,GO,[1.2,1,1],6)}box(x,y-.12,z,.3,.14,.3,VD);box(x,y+h,z,.34,.16,.32,GO)};
const santo=(x,y,z,h,c,c2=0xb98a63)=>{torno([[.2,0],[.18,.2],[.12,.55],[.14,.68],[.05,.78],[0,.8]].map(q=>[q[0]*h,q[1]*h]),x,y,z,c,12);esf(x,y+.86*h,z,.075*h,c2,[1,1.15,1],10);for(const s of[-1,1])palo([x+s*.12*h,y+.66*h,z+.02],[x+s*.03*h,y+.5*h,z+.13*h],.035*h,c,.03*h,6)};
const lat=(x)=>en(x,P0,-25.55,0,()=>{box(0,0,0,2.3,.95,.6,0xf0e8d8);box(0,.95,0,2.4,.14,.7,0x7a4a2c);box(0,1.09,-.08,2.2,2.35,.34,RJ);ext(mueveF(hueco('medio',1,1.75),0,1.2,T.Shape),.05,0,0,.09,0x3a4a40);const q=mueveF(hueco('medio',1,1.75,.13),0,1.2,T.Shape);q.holes.push(mueveF(hueco('medio',1,1.75),0,1.2,T.Path));ext(q,.12,0,0,.09,GO);santo(0,1.2,.2,1.35,0x33302c);for(const s of[-1,1]){colS(s*.82,1.25,.18,1.75);for(let i=0;i<9;i++)box(s*1.12,1.2+i*.22,.1,.12,.12,.1,i%2?GO:VD,0)}box(0,3.4,-.02,2.4,.16,.5,VD);box(0,3.54,-.02,2.2,.08,.42,GO);const s=new T.Shape();s.absarc(0,0,.42,0,Math.PI);s.closePath();ext(s,.14,0,3.62,-.05,0xb5564a);for(let i=0;i<7;i++){const a=Math.PI*(i+.5)/7;palo([0,3.64,.1],[Math.cos(a)*.38,3.64+Math.sin(a)*.38,.1],.03,GO,.02,5)}cho(-1.2,1.2,-.4,.4)});
lat(-4.05);lat(4.05);
// tablas de cedro detrás del retablo
{const g=forma([[-2.6,3.6],[2.6,3.6],[2.6,te(2.6)-.12],[0,CU-.16],[-2.6,te(2.6)-.12]]);ext(g,.05,0,0,-32.09,'ced')}
const vol=(x,y,z,k,c,e=.045)=>{let q=null;for(let i=0;i<=16;i++){const a=i*.62,rr=.24*(1-i/19),v=[x+k*Math.cos(a)*rr,y+Math.sin(a)*rr,z];if(q)palo(q,v,e,c,e,5);q=v}};
en(0,PZ,-31.75,0,()=>{box(0,0,.05,5,.85,.7,0xf0e8d8);box(0,.85,.05,5.1,.1,.75,VD);box(0,.95,-.1,5,3.1,.3,RJ);
 // nicho central con San José
 en(0,0,.18,0,()=>{box(0,.95,.05,1.5,.62,.4,0x5a3550);for(let i=0;i<6;i++)box(-.55+i*.22,1,.27,.1,.5,.05,GO,0);ext(mueveF(hueco('medio',1.15,2.05),0,1.62,T.Shape),.05,0,0,0,0x6d3a40);for(let i=0;i<9;i++){const a=Math.PI*(i+.5)/9;palo([0,3.1,.08],[Math.cos(a)*.52,3.1+Math.sin(a)*.52,.08],.03,GO,.045,5)}const q=mueveF(hueco('medio',1.15,2.05,.24),0,1.62,T.Shape);q.holes.push(mueveF(hueco('medio',1.15,2.05),0,1.62,T.Path));ext(q,.2,0,0,0,GO);box(0,3.92,.1,2,.13,.5,GO);box(0,3.84,.1,1.8,.1,.42,VD);
  box(0,1.62,.2,.55,.16,.34,0x4a2436);santo(0,1.78,.2,1.2,0xa4502f,0xb98a63);palo([.12,2.1,.4],[.2,2.75,.36],.018,VD);for(let i=0;i<4;i++)esf(.2+.05*Math.sin(i*2),2.72+.05*i,.36,.045,0xfbf6ea,[1,1,1],6);for(const s of[-1,1]){colS(s*.86,1.65,.16,2.05)}});
 for(const s of[-1,1]){// calles laterales con pinturas
  box(s*1.62,2.05,.08,.95,1.35,.08,GO);box(s*1.62,2.15,.12,.72,1.15,.06,0x64716f);box(s*1.62,2.2,.16,.3,.7,.02,0x4a3f38,0);esf(s*1.62,3.0,.17,.09,0xb98a63,[1,1.2,.3],8);if(s>0)esf(s*1.62+.14,2.8,.17,.06,0xc9a07a,[1,1.2,.3],6);
  box(s*1.62,1.05,.08,.95,.85,.06,0x86332f);for(const q of[-1,1]){for(const[y,k]of[[1.68,.75],[1.25,.6]]){const g=new T.TorusGeometry(.17*k+.03,.022,5,12,4.6);g.rotateZ(q>0?-.8:Math.PI-.6);put(at(g,s*1.62+q*.2,y,.13),GO,0)}esf(s*1.62+q*.2,1.68,.14,.05,GO,[1,1,.5],7);palo([s*1.62,1.12,.13],[s*1.62+q*.38,1.42,.13],.022,GO)}
  colS(s*2.28,1.05,.14,2.5);box(s*1.7,3.78,.04,1.7,.14,.4,VD);box(s*1.7,3.92,.04,1.8,.12,.48,GO);
  // roleos y estípites del remate
  colS(s*1.45,4.18,.05,.95);{vol(s*2.12,4.62,.06,-s,VD,.06);vol(s*2.12,4.62,.12,-s,GO,.022);palo([s*1.88,4.6,.06],[s*2.4,4.05,.08],.05,GO,.07);box(s*2.42,3.95,.05,.14,.75,.1,RJ)}colS(s*.62,4.12,.1,1.05)}
 {const g=new T.TorusGeometry(.64,.1,6,20,Math.PI);put(at(g,0,5.3,.1),GO,0);for(let i=0;i<9;i++){const a=Math.PI*(i+.5)/9;esf(Math.cos(a)*.64,5.3+Math.sin(a)*.64,.19,.07,VD,[1,1,.5],6)}box(0,4.2,.1,.05,1.1,.05,MA);box(0,4.9,.1,.5,.05,.05,MA);palo([0,4.3,.15],[0,4.9,.15],.04,0xc9a07a);palo([-.2,4.93,.15],[.2,4.93,.15],.022,0xc9a07a)}cho(-2.6,2.6,-.4,.55)});
// altar con encaje, sillón, baranda, candelabros, lámpara de aceite y banderas
box(0,PZ,-29.7,2.3,.92,.8,0x5d2c2a);for(let i=0;i<6;i++){const x=-.95+i*.38;vol(x,PZ+.33,-29.27,i%2?1:-1,0xa8763a,.02)}box(0,PZ+.92,-29.7,2.6,.05,1.02,0xfdfaf2);
letrero('enc',0,PZ+.6,-29.17,2.6,.36,(g,W,H)=>{g.fillStyle='#c9a98a';g.fillRect(0,0,W,H);g.fillStyle='rgba(255,252,244,.75)';for(let i=0;i<150;i++){const x=(i*97)%W,y=(i*53)%H;g.beginPath();for(let k=0;k<5;k++)g.ellipse(x+Math.cos(k*1.26)*7,y+Math.sin(k*1.26)*7,5,3,k*1.26,0,7);g.fill()}for(let i=0;i<9;i++){const x=(i+.5)*W/9,y=H*.5;g.fillStyle='#fdf9ef';g.beginPath();g.arc(x,y,H*.36,0,7);g.fill();g.strokeStyle='#a98768';g.lineWidth=5;g.beginPath();g.moveTo(x,y-H*.24);g.lineTo(x,y+H*.24);g.arc(x+H*.07,y-H*.16,H*.08,Math.PI,Math.PI*3);g.moveTo(x-H*.15,y-H*.06);g.lineTo(x+H*.15,y+H*.18);g.moveTo(x+H*.15,y-H*.06);g.lineTo(x-H*.15,y+H*.18);g.stroke()}});cho(-1.3,1.3,-30.2,-29.1,1);
en(-1.05,PZ,-28.75,0,()=>{box(0,.42,0,.62,.1,.56,0xe3d6bd);box(0,.55,.26,.6,.85,.07,0xe3d6bd);for(const q of[-1,1]){box(q*.31,0,.26,.07,1.45,.09,0x3a2419);box(q*.31,0,-.24,.07,.66,.07,0x3a2419);box(q*.31,.64,0,.07,.06,.6,0x3a2419)}box(0,1.38,.26,.66,.08,.09,0x3a2419)});cho(-1.45,-.65,-29.05,-28.45,1);
for(const s of[-1,1]){for(let i=0;i<7;i++)cil(s*(1.1+i*.22),P0+.3,-25.95,.035,.7,0x7a4a2c,.035,6,0);box(s*1.75,P0+1,-25.95,1.6,.08,.12,MA);cho(s*.95,s*2.6,-26.05,-25.85,1);
 // candelabro dorado de pared
 box(s*2.4,PZ+1.02,-30.6,.3,.08,1.25,GO);en(s*2.36,PZ+1.1,-30.6,Math.PI/2,()=>{vol(-.3,.2,0,1,GO,.04);vol(.18,.36,0,-1,GO,.045);for(const[x,y]of[[-.5,.32],[-.1,.52],[.4,.72]]){torno([[.03,-.18],[.05,-.1],[.1,0],[.11,.05],[0,.05]],x,y,0,GO,10);cil(x,y+.05,0,.028,.12,0xfbf3dc,.028,7,0)}});
 palo([s*1.3,PZ+.2,-30.75],[s*1.62,PZ+2.75,-30.75],.022,0x9b7146)}
{palo([-1.55,3.3,-28],[-1.55,te(1.55)-.1,-28],.012,0x6b5a48,.012,4);torno([[0,-.42],[.04,-.36],[.03,-.28],[.12,-.2],[.1,-.12],[.3,0],[.34,.06],[.3,.08],[0,.04]],-1.55,3.2,-28,0x7d6a5a,18);cil(-1.55,3.24,-28,.06,.26,0xe9f0ee,.045,10,0);esf(-1.55,3.32,-28,.03,0xf0a33c)}
en(-2.55,2.05,-29.0,.5,()=>{box(.5,0,0,1.0,1.1,.05,0x8b8a80);box(.5,.06,0,.88,.98,.07,0xdfeef0)});
// tela: abanico de franjas que caen desde la punta del asta
{const tela2=(x,k,C)=>{const n=C.length;C.forEach(([c,w],i)=>{const a=C.slice(0,i).reduce((q,v)=>q+v[1],0),b=a+w,f=u=>[x+k*(.02+u*.12),PZ+2.72],h=u=>[x-k*(.42-u*.78),PZ+.98+.5*u*u];ext(forma([f(a),f(b),h(b),h(a)].map(q=>q)),.035,0,0,-30.7+i*.012,c,0)})};
 tela2(-1.62,1,[[0x1d3a7a,.16],[0xfbf6ea,.17],[0xc8252f,.34],[0xfbf6ea,.17],[0x1d3a7a,.16]]);tela2(1.62,-1,[[0xfbf6ea,.5],[0xf0c83a,.5]])}
// celosía de la capilla de las Ánimas, confesionario y pila
for(const s of[-1,1])en(-5.4,P0,-21.7+s*1.45,s*.9,()=>{for(let i=0;i<7;i++)cil(.12,.1,-s*(.12+i*.17),.045,2.3,0x6d452c,.045,6,0);for(const y of[.05,.85,1.65,2.35])box(.12,y,-s*.65,.08,.09,1.3,MA)});
box(-10.4,P0,-21.3,.7,1,2,0xe9dfca);box(-10.4,P0+1,-21.3,.8,.1,2.2,0x7a4a2c);santo(-10.4,P0+1.1,-21.3,1.3,0x5b4a63);cho(-11,-9.9,-22.5,-20.2);
torno([[.3,0],[.22,.2],[.16,.6],[.5,.85],[.52,1],[.42,1],[.1,.85]],-8,P0,-2.7,GR,14);t.red(-8,-2.7,.5);
box(4.95,P0,-20.4,.75,2,1.15,0x5a3a28);box(4.55,P0+1.1,-20.4,.06,.7,.7,0x33231a);cho(4.5,5.4,-21,-19.8);
/* ---------- convento, hoy museo ---------- */
const CV=3.1,ven=x=>({x,y:1.1,w:.95,h:1.35,k:'rect',m:.09,cm:0x6b4630,f:'n'}),pue=x=>({x,y:.25,w:1.3,h:2.1,k:'rect',m:.1,cm:0x6b4630,f:'pue'});
caja(3.4,-.1,-35.9,33.2,.25,-26,'lad',0);caja(21.4,-.1,-26,33.2,.25,-9.2,'lad',0);piso(6.4,33.2,-35.9,-23.9,.25);piso(21.4,33.2,-26,-9.2,.25);caja(6.3,-.1,-26.2,21.5,.25,-23.9,'lad',0);
en(0,0,-26.4,0,()=>muro(5.4,23.4,-.1,CV,.7,'cal',[pue(8.1),pue(12),pue(19.6)]));en(0,0,-32.7,Math.PI,()=>muro(-30.6,-3.4,-.1,CV,.7,'cal',[ven(-26),pue(-19.6),ven(-11.6),ven(-7.2)]));
en(23.7,0,0,-Math.PI/2,()=>muro(-33,-9.4,-.1,2.85,.7,'cal',[pue(-24.2),ven(-20),pue(-14),ven(-11.8)]));en(30.3,0,0,Math.PI/2,()=>muro(9.4,33,-.1,2.85,.7,'cal',[pue(25),ven(20),ven(16.4),ven(29.5)]));
en(0,0,-9.7,0,()=>muro(23.3,33.1,-.1,2.74,.7,'cal',[ven(26.2),ven(31.4)]));en(32.75,0,0,Math.PI/2,()=>muro(9.4,14.6,-.1,2.7,.7,'cal',[]));en(0,0,-14.4,Math.PI,()=>muro(-33.1,-30.4,-.1,2.7,.7,'cal',[]));
for(let i=0;i<6;i++){const x=6.9+i*2.95;box(x,.25,-24.3,.2,2.35,.2,MA);t.red(x,-24.3,.16)}box(14,2.6,-24.3,15.6,.2,.2,MA);for(let i=1;i<5;i++){const z=-24.3+i*3.35;box(21.75,.25,z,.2,2.35,.2,MA);t.red(21.75,z,.16)}box(21.75,2.6,-17.5,.2,.2,14,MA);
for(let i=0;i<10;i++){const x=4.6+i*3.1;box(x,.25,-35.5,.2,2.3,.2,MA);t.red(x,-35.5,.16)}box(18.5,2.55,-35.5,29,.2,.2,MA);for(let i=1;i<7;i++){const z=-35.5+i*3.3;box(32.8,.25,z,.2,2.3,.2,MA);t.red(32.8,z,.16)}box(32.8,2.55,-25.5,.2,.2,20,MA);
{const y0=2.7,y1=5.2,zm=-29.7,xm=27.2;faldon([[3.4,y0,-23.8],[21.2,y0,-23.8],[xm,y1,zm],[3.4,y1,zm]],'teja',A);faldon([[33.4,y0,-36.1],[3.4,y0,-36.1],[3.4,y1,zm],[xm,y1,zm]],'teja',A);faldon([[33.4,y0,-9],[33.4,y0,-36.1],[xm,y1,zm],[xm,y1,-13]],'teja',A);faldon([[21.2,y0,-23.8],[21.2,y0,-9],[xm,y1,-13],[xm,y1,zm]],'teja',A);faldon([[21.2,y0,-9],[33.4,y0,-9],[xm,y1,-13]],'teja',A);cumbre([3.6,y1+.05,zm],[xm,y1+.05,zm]);cumbre([xm,y1+.05,zm],[xm,y1+.05,-13]);cumbre([33.4,y0+.05,-36.1],[xm,y1+.05,zm])}
letrero('mus',28.75,2.24,-9.32,4,.32,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#f6f1e6';g.fillRect(0,0,w,h);g.fillStyle='#3a332c';g.font=`700 ${h*.62}px Georgia`;g.textAlign='center';g.textBaseline='middle';g.fillText('ENTRADA  MUSEO Y SOUVENIR',w/2,h*.54,w*.96)});
// patio del convento
{const c=[14.4,-16.9];cil(c[0],0,c[1],1.5,.5,GR,1.45,20);cil(c[0],.5,c[1],1.3,.02,0x7fb0ad,1.3,20,0);cil(c[0],.4,c[1],.2,.8,GR,.14,10);torno([[0,0],[.5,.12],[.6,.25],[.5,.22]],c[0],1.1,c[1],GR,14);t.red(c[0],c[1],1.55);for(const[x,z]of[[10.6,-13],[18.2,-13],[10.6,-21],[18.2,-21]]){t.flores(x,z,1.3,8);roca(x,.45,z,.8,.6,.8,K.vo,x+z,1);t.red(x,z,.8)}}
/* ---------- jardín del frente ---------- */
const poste=(x,z)=>{box(x,0,z,.3,.95,.3,'tor');const g=new T.CylinderGeometry(.02,.23,.2,4);g.rotateY(Math.PI/4);put(at(g,x,1.05,z),'pie');t.red(x,z,.2)},riel=(x0,z0,x1,z1)=>{const n=Math.round(Math.hypot(x1-x0,z1-z0)/2.6);for(let i=0;i<=n;i++)poste(mix(x0,x1,i/n),mix(z0,z1,i/n));palo([x0,.68,z0],[x1,.68,z1],.035,0xcfc8b8);cho(Math.min(x0,x1)-.05,Math.max(x0,x1)+.05,Math.min(z0,z1)-.05,Math.max(z0,z1)+.05,1)};
riel(-12.5,3.6,-2.2,3.6);riel(2.2,3.6,14.6,3.6);riel(14.6,3.6,14.6,-3.4);
const mata=(x,z,s,k)=>{for(let i=0;i<9;i++){const a=i*2.4+s,l=.55+.35*((i*5)%4)/3;const g=new T.CircleGeometry(1,7);g.scale(.1,l*.5,1);g.translate(0,l*.5,0);g.rotateX(.25+.4*(i%3)/2);g.rotateY(a);put(at(g,x,.02,z),i%2?0x5f9148:0x77a653,0)}if(k===1)for(let i=0;i<3;i++){const a=i*2+s,q=[x+Math.cos(a)*.2,.95+.15*i,z+Math.sin(a)*.2];palo([x,.1,z],q,.018,0x5f9148,.014,4);for(let m=0;m<4;m++)esf(q[0],q[1]+m*.07,q[2],.075-.014*m,0xb3202e,[1,1,1],6)}if(k===2)for(let i=0;i<3;i++){const a=i*2.2+s,q=[x+Math.cos(a)*.3,.9+.1*i,z+Math.sin(a)*.3];palo([x,.1,z],q,.014,0x5f9148,.012,4);for(let m=0;m<7;m++)esf(q[0]+Math.cos(m)*.1,q[1]+.05*Math.sin(m*2),q[2]+Math.sin(m)*.1,.045,0x7f7ad0,[1,1,1],5)}};
for(let i=0;i<30;i++){const s=i<11?-1:1,x=s<0?-12+i*.95:2.8+(i-11)*.62;mata(x,4.35+.45*Math.sin(i*2.3),i,i%3===0?1:i%3===1?2:0)}for(let i=0;i<9;i++)roca(15.5,.32,2.6-i*.75,.45,.36,.42,i%2?K.vo:0x567d3d,i,2);cho(15.1,15.9,-3.8,3,1);
for(const[x,z]of[[18.6,4],[-15,7],[24,2.4]]){for(let i=0;i<13;i++){const a=i*2.4,r=.12*Math.sqrt(i);palo([x,0,z],[x+Math.cos(a)*r*1.6,1.3+.09*i,z+Math.sin(a)*r*1.6],.03,0x8f8a55,.02,4);const g=new T.ConeGeometry(.24,.95,6);put(at(g,x+Math.cos(a)*r*1.8,1.6+.09*i,z+Math.sin(a)*r*1.8),i%2?0xc3c847:0x9db94a,0)}t.red(x,z,.5)}
for(const[x,z,r]of[[-6,9,1.4],[7,10,1.5],[-9,17,1.6],[10,18,1.6]])t.flores(x,z,r,10,[0xc8252f,0xfbf6ea,0xd2553f]);
for(const[x,z]of[[-4,13],[4,13],[-4,20],[4,20]])t.banca(x,z,x>0?-Math.PI/2:Math.PI/2,0xb7ada0);
for(const[x,z]of[[-3.4,10],[3.4,16.5]])t.farol(x,z,3.6);
t.palma(-18,12,10);t.palma(21,14,11);t.palma(-15,20,7);t.palma(30,8,8.5);
// arco de bienvenida, a la entrada del pueblo
en(-23,0,24,.35,()=>{for(const s of[-1,1]){box(s*3.4,0,0,.8,3.4,.8,'cal');box(s*3.4,3.4,0,1,.2,1,MO);cho(s*3,s*3.8,-.4,.4)}const s=new T.Shape();s.moveTo(-3.4,0);s.lineTo(3.4,0);s.lineTo(3.4,.7);s.quadraticCurveTo(0,2.1,-3.4,.7);s.closePath();ext(s,.4,0,3.6,-.2,'cal');letrero('arc',0,3.72,.215,5.2,.62,(g,w,h)=>{g.fillStyle='#f6f1e6';g.fillRect(0,0,w,h);g.fillStyle='#39513f';g.font=`700 ${h*.66}px Georgia`;g.textAlign='center';g.textBaseline='middle';g.fillText('BIENVENIDOS A OROSI',w/2,h*.55,w*.96)})});
// iglesia moderna, atrás a la derecha
en(47,0,-22,-.12,()=>{box(0,0,0,15,5.4,22,0xdedcd2);const s=new T.Shape();s.moveTo(-8,0);s.quadraticCurveTo(0,4.6,8,0);s.closePath();ext(s,23,0,5.4,-11.5,0xb9c0bf);for(let i=0;i<5;i++)ext(mueveF(hueco('medio',1.1,2.6),-5.2+i*2.6,1.9,T.Shape),.1,0,0,11,K.vid);for(let i=0;i<6;i++)box(-7.55,2.4,-8.5+i*3.4,.1,1.8,2.2,0x6f97a8);cho(-7.6,7.6,-11.2,11.2)});
t.gran(-20,-10,{h:12,r:.5,s:7,n:3,c:[K.vo,0x5d8a46,K.ve]});t.gran(-22,-32,{h:13,r:.55,s:18,n:3});t.gran(17,-44,{h:12,r:.5,s:29,n:3,c:[0x5d8a46,K.vo]});
const tipo=(x,z)=>{const u=Math.abs(x);if(z>-.6&&z<26&&u<1.7)return'd';if(z>.3&&z<3.2&&x>-12.6&&x<14.4)return'd';if(z>-9&&z<=.3&&x>10.4&&x<14.4)return'd';if(z<-5.4&&z>-9&&x>6&&x<30)return'd';if(x>7&&x<21.4&&z<=-9&&z>-24){const a=x-14.4,b=z+16.9;return Math.abs(Math.abs(a)-Math.abs(b))<.8||a*a+b*b<5?'d':'z'}if(z>=26&&z<28.4)return'b';if(z>=28.4&&z<36)return'c';return'z'};
t.tierra([-40,-50,56,40],[-150,-170,170,140],tipo);t.zacate(2300,-39,40,-49,25.5,(x,z)=>tipo(x,z)==='z'&&!(x>-12&&x<8&&z<.6&&z>-34)&&!(x>3&&x<35&&z<-9)&&!(x>39&&z<-8));
t.casas([[-30,46,9,7,3.2,.1],[-16,48,10,7,3.4,-.1],[2,47,9,7,3.1],[17,49,11,7,3.3,.1],[34,46,9,7,3.2],[-48,20,9,7,3.2,1.5],[60,20,9,8,3.2,1.4]]);
const S=[],R2=azar(31);let k=0;while(S.length<90&&k++<3000){const x=-130+R2()*270,z=-140+R2()*230;if(x>-44&&x<62&&z>-52&&z<56||S.some(s=>(s[0]-x)**2+(s[1]-z)**2<40))continue;S.push([x,z,1+R2()*.7,R2()*6])}t.bosque(S,undefined,()=>false);
t.cerros(0,[[330,70,70,0x8fb3a8,.8],[245,44,56,0x7da06c,1.2],[190,14,30,0x6f9455,1.9]]);
return t.arma()}
