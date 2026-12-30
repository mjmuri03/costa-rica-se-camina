// Teatro Nacional de Costa Rica, San José. Largo y ancho de OpenStreetMap (72,7 × 32,2 m); alturas y adornos calculados sobre fotos libres de Wikimedia Commons.
// La fachada mira a +z (oeste). El reparto de adentro es una interpretación a partir de las fotos. Metros.
import {T,taller,DIB,K,azar,mix,tela} from './taller.js';
const P=.6,L1=5.7,F2=6.1,HC=12.2,ORO=0xc99a3a,OR2=0xe0bd68,MB=0xe9e4d8,HI=0x2b2b2a,PI=0xb79b6b,P2=0x9c8156,GR=0x857b6c,EST=0xe4ded0,CRE=0xd9ccb0,NEG=0x2f2a26,RO=0x7c2b2b;
// Pintura de la sala: versión ilustrada de «Alegoría a las artes», firmada por R. Fontana en 1897 (dominio público).
const CIELO=await new T.ImageLoader().loadAsync('./teatronacional-cielo.jpg').catch(()=>null);
export function construye(){
const marmol=(b,v)=>()=>tela(512,512,(g,W,H)=>{const R=azar(21);g.fillStyle=b;g.fillRect(0,0,W,H);for(let i=0;i<34;i++){g.strokeStyle=v;g.globalAlpha=.16+R()*.4;g.lineWidth=1+R()*7;let x=R()*W,y=R()*H;g.beginPath();g.moveTo(x,y);for(let k=0;k<5;k++){x+=(R()-.35)*70;y+=30+R()*50;g.lineTo(x,y)}g.stroke()}g.globalAlpha=1});
const t=taller({terreno:()=>0,dib:{
 sil:DIB.sillar(['#8b8172','#7f7567','#978d7d','#766c5f','#8f8474'],'#5a5146',6,3.6,.45,.9,1.6,.3),
 are:DIB.sillar(['#bfa474','#b39768','#c9b081','#a88d5f','#bca06e'],'#8c7450',6,4.2,.6,.9,1.7,.3),
 rep:DIB.repello('#c2b08a',['rgba(150,130,92,.35)','rgba(225,212,180,.5)'],10),
 pom:DIB.repello('#c67a58',['rgba(165,85,60,.35)','rgba(226,160,130,.45)'],12,5,3),
 gri:DIB.repello('#a9b0b6',['rgba(140,150,160,.3)','rgba(215,220,224,.45)'],7),
 oli:DIB.repello('#6d7050',['rgba(90,95,62,.4)','rgba(150,150,105,.3)'],8),
 roj:DIB.repello('#7a2a2c',['rgba(95,28,30,.5)','rgba(150,60,58,.3)'],8),
 cre:DIB.repello('#d8cbb0',['rgba(200,186,154,.4)','rgba(240,232,212,.5)'],8),
 mar:[2,2,marmol('#e2dfd8','#7d7f86')],
 oct:[2.4,2.4,()=>tela(768,768,(g,W)=>{const n=4,q=W/n,R=azar(4);for(let i=0;i<n;i++)for(let k=0;k<n;k++){g.fillStyle=['#e6e2d8','#dedacf','#ece8df'][Math.floor(R()*3)];g.fillRect(k*q,i*q,q,q);g.strokeStyle='#b9b3a5';g.lineWidth=2;g.strokeRect(k*q,i*q,q,q)}g.fillStyle='#34302c';for(let i=0;i<=n;i++)for(let k=0;k<=n;k++){g.beginPath();for(const[a,b]of[[0,-1],[1,0],[0,1],[-1,0]])g.lineTo(k*q+a*q*.17,i*q+b*q*.17);g.fill()}})],
 dam:[1.2,1.2,()=>tela(384,384,(g,W)=>{const q=W/6;for(let i=0;i<6;i++)for(let k=0;k<6;k++){g.fillStyle=(i+k)%2?'#e6e2d8':((i+k)%4?'#33302d':'#8d3a34');g.fillRect(k*q,i*q,q,q)}})],
 chev:[2,2,()=>tela(512,512,(g,W)=>{g.fillStyle='#e9e4d8';g.fillRect(0,0,W,W);g.fillStyle='#4a4743';for(let i=0;i<4;i++)for(let k=0;k<4;k++){const x=k*128,y=i*128;g.beginPath();g.moveTo(x,y);g.lineTo(x+64,y+40);g.lineTo(x+64,y+104);g.lineTo(x,y+64);g.fill();g.beginPath();g.moveTo(x+128,y);g.lineTo(x+64,y+40);g.lineTo(x+64,y+104);g.lineTo(x+128,y+64);g.fill()}})],
 duela:DIB.tablas(['#8a4a30','#7d4129','#965638','#84452c'],1,4,2,16,'#4f2517'),
 tablon:DIB.tablas(['#6a5642','#5f4c3a','#74604a'],0,4,2,12,'#3a2c20'),
 parq:DIB.tablas(['#a5713f','#96642f','#b07d49'],0,3,1.5,10,'#6d4522'),
 zin:DIB.zinc('#8f3d38','#74302c')}});
const{en,mueve,box,caja,cil,esf,torno,palo,viga,roca,muro,faldon,gradas,piso,rampa,pisof,ext,hueco,mueveF,forma,cho,red,nivel,put,at,letrero}=t;
const pl=(id,x,y,z,w,h,ry=0)=>{const g=new T.PlaneGeometry(w,h);g.rotateY(ry);t.pone(at(g,x,y+h/2,z),id,0)};
const hoja=(x,y,l,a,c=OR2,z=.07)=>{const g=new T.CircleGeometry(1,7);g.scale(l*.26,l/2,1);g.translate(0,l/2,0);g.rotateZ(a);put(at(g,x,y,z),c,0)};
const ramo=(x,y,r=.3,c=OR2,z=.07)=>{for(let i=0;i<7;i++)hoja(x,y,r,(i-3)*.42,i%2?ORO:c,z);esf(x,y,z,r*.22,c,[1,1,.6],7)};
/* figura de mármol con túnica. o: b brazo derecho e izquierdo como puntos, alas, objeto */
const fig=(x,y,z,h=1.75,o={})=>{const s=h/1.75,c=o.c??EST,f=(a)=>[x+a[0]*s,y+a[1]*s,z+a[2]*s];torno([[.27,0],[.25,.12],[.22,.45],[.17,.85],[.15,1.0],[.2,1.18],[.22,1.36],[.1,1.46],[.06,1.52],[0,1.52]].map(q=>q.map(v=>v*s)),x,y,z,c,14);
 for(let i=0;i<6;i++){const a=i*1.05+.3;palo(f([Math.cos(a)*.23,.05,Math.sin(a)*.23]),f([Math.cos(a+.25)*.14,.98,Math.sin(a+.25)*.14]),.035*s,c,.02*s,5)}
 viga(f([-.2,1.32,.1]),f([.16,.9,.17]),.1*s,.05*s,c,0);esf(x,y+1.62*s,z+.01,.115*s,c,[.88,1.15,1],12);esf(x,y+1.67*s,z-.05*s,.125*s,o.pe??c,[1,1,1],10);
 for(const[k,b]of(o.b??[[[.3,1.05,.12],[.18,.92,.3]],[[-.32,1.08,.05],[-.3,.8,.1]]]).entries()){const h0=[k?-.2:.2,1.36,0];palo(f(h0),f(b[0]),.065*s,c,.05*s,7);palo(f(b[0]),f(b[1]),.05*s,c,.035*s,7);esf(...f(b[1]),.05*s,c,[1,1,1],7)}
 if(o.alas)for(const q of[-1,1]){const w=new T.Shape();w.moveTo(0,0);w.quadraticCurveTo(.25,.75,.95,1.25);w.quadraticCurveTo(.95,.75,.75,.45);w.quadraticCurveTo(.7,.05,.45,-.25);w.quadraticCurveTo(.2,-.45,0,-.35);w.closePath();const g=new T.ExtrudeGeometry(w,{depth:.05,bevelEnabled:false,curveSegments:8});g.scale(s*.95,s*.95,s);if(q<0)g.scale(-1,1,1);g.rotateY(q*.35);put(at(g,x+q*.08*s,y+1.2*s,z-.16*s),c,1);for(let i=0;i<4;i++)palo(f([q*(.2+i*.1),1.05+i*.05,-.13]),f([q*(.5+i*.14),1.35+i*.3,-.22]),.012*s,0xb9b2a2,.008,4)}};
const urna=(x,y,z,c=NEG,s=1)=>torno([[.16,0],[.18,.06],[.06,.16],[.08,.24],[.26,.42],[.3,.62],[.34,.7],[.26,.72],[0,.68]].map(q=>q.map(v=>v*s)),x,y,z,c,14);
const balaus=(a,b,y,z,c=PI,h=.75,p=.27)=>{const n=Math.max(2,Math.round((b-a)/p));for(let i=0;i<n;i++)torno([[.05,0],[.05,.05],[.09,.2],[.05,.42],[.07,.52],[.06,.55]].map(q=>[q[0],q[1]*(h-.18)/.55]),mix(a,b,(i+.5)/n),y,z,c,7);box((a+b)/2,y+h-.18,z,b-a,.18,.26,c)};
/* barandilla en cualquier dirección, para las escaleras: base negra, balaustres de mármol y pasamanos amarillo */
const bar=(a,b,o={})=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),n=Math.max(2,Math.round(A.distanceTo(B)/.3));viga([A.x,A.y+.09,A.z],[B.x,B.y+.09,B.z],.3,.2,NEG);for(let i=0;i<n;i++){const v=A.clone().lerp(B,(i+.5)/n);torno([[.05,0],[.1,.2],[.045,.44],[.07,.58]],v.x,v.y+.16,v.z,0xb8bab6,7)}viga([A.x,A.y+.82,A.z],[B.x,B.y+.82,B.z],.3,.14,0xc99a4f)};
const cand=(x,y,z)=>{torno([[.3,0],[.32,.1],[.2,.3],[.26,.5],[.1,.7],[.07,1.5],[.12,1.7],[.05,1.85]],x,y,z,ORO,12);for(let i=0;i<5;i++){const a=i*1.257;palo([x,y+1.65,z],[x+Math.cos(a)*.38,y+1.85,z+Math.sin(a)*.38],.025,ORO,.02,5);esf(x+Math.cos(a)*.38,y+1.72,z+Math.sin(a)*.38,.1,0xfff3cf,[1,1.4,1],8)}esf(x,y+2.05,z,.15,0xfff3cf,[1,1,1],10)};
const arana=(x,y,z,r=.7,c=ORO)=>{palo([x,y+1.4,z],[x,y,z],.03,c);torno([[0,-.25],[.14,-.1],[.08,.15],[.16,.3],[.05,.5]],x,y,z,c,10);for(let i=0;i<9;i++){const a=i*.698;palo([x,y-.05,z],[x+Math.cos(a)*r,y+.02,z+Math.sin(a)*r],.022,c,.02,5);esf(x+Math.cos(a)*r,y-.06,z+Math.sin(a)*r,.11,0xfff3cf,[1,1.25,1],8)}};
/* muro con dos caras distintas: la de afuera (+z local) y la de adentro */
const doble=(a,b,y0,y1,e,tx,ti,v,o={})=>{muro(a,b,y0,y1,e,tx,v,o);en(0,0,-e/2-.03,0,()=>muro(a,b,y0,y1,.05,ti,v.map(q=>({...q,f:undefined})),{sin:1,m:0}))};
const bajo=f=>nivel(-1,4.6,f),alta=f=>nivel(4.6,30,f);
/* ================= FACHADA ================= */
const zc=.6;// el cuerpo central sale un poco
const col=(x,y0,y1,z,w=.62,c=PI)=>{// media columna con capitel de volutas
 box(x,y0,z+.12,w+.2,.5,.5,c);cil(x,y0+.5,z+.12,w*.44,y1-y0-1.0,'are',w*.39,14,0);box(x,y1-.5,z+.12,w*.9,.1,.44,c);for(const s of[-1,1]){const g=new T.CylinderGeometry(.15,.15,.5,12);g.rotateX(Math.PI/2);put(at(g,x+s*w*.44,y1-.27,z+.12),c)}box(x,y1-.36,z+.14,w,.18,.5,c);box(x,y1-.14,z+.12,w+.25,.14,.56,c)};
const pil=(x,y0,y1,z,w=.5,c=PI)=>{box(x,y0,z+.06,w+.16,.45,.26,c);box(x,y0+.45,z+.05,w,y1-y0-.8,.2,c);box(x,y1-.35,z+.08,w+.2,.35,.28,c);for(const s of[-1,1])esf(x+s*w*.42,y1-.2,z+.2,.11,c,[1,1,.6],8)};
const V2=['c','c','c'];
// planta baja
bajo(()=>{
 for(const s of[-1,1]){const a=s>0?6.5:-14.5,b=s>0?14.5:-6.5,vs=[8.25,12.6].map(x=>({x:s*x,y:1.75,w:1.45,h:2.75,k:'rect',f:'v',m:.2,cm:GR,cv:0xe0d6bf,nx:2,ny:3}));
  en(0,0,-.3,0,()=>doble(a,b,0,L1,.6,'sil','cre',vs));
  // nicho con estatua: Beethoven y Calderón de la Barca
  const n=s*10.42;ext(mueveF(hueco('medio',1.35,3.05,.18),n,1.35,T.Shape),.08,0,0,0,0x9a8f7e);ext(mueveF(hueco('medio',1.35,3.05),n,1.35,T.Shape),.12,0,0,0,0x4d463d,0);box(n,0,.5,1.5,1.35,1.05,0x7a7063);box(n,1.3,.5,1.65,.12,1.2,GR);fig(n,1.42,.5,2.2,{b:s<0?[[[.28,1.1,.12],[.05,1.05,.26]],[[-.3,1.08,.02],[-.24,.8,.12]]]:[[[.3,1.05,.1],[.2,.85,.25]],[[-.28,1.12,.12],[-.08,1.2,.24]]],pe:0xd6cfbf});
  for(const x of vs)box(x.x,4.6,.05,1.9,.28,.3,GR)}
 en(0,0,zc-.3,0,()=>doble(-6.5,6.5,0,L1,.6,'sil','pom',[-3.9,0,3.9].map(x=>({x,y:P,w:2.1,h:3.75,k:'rect',m:.22,cm:GR,pasa:1}))));
 for(const s of[-1,1]){caja(s>0?6.2:-6.8,0,-.6,s>0?6.8:-6.2,L1,zc,'sil');caja(s>0?6.14:-6.86,P,-.66,s>0?6.86:-6.14,L1,-.02,'pom');cho(s*6.2,s*6.8,-.9,zc)}
 for(const x of[-3.9,0,3.9]){for(const s of[-1,1])en(x+s*1.05,P,zc-.6,s*(Math.PI/2+.08)*-1,()=>{const w=1.0;box(-s*w/2,0,0,w,3.0,.07,0x8a4f2c);for(const[y,h]of[[.25,.8],[1.25,1.5]])box(-s*w/2,y,0,w*.7,h,.1,0x74401f)});box(x,P+3.05,zc-.3,2.1,.12,.2,0x74401f);box(x,P+3.17,zc-.3,2.05,.56,.05,K.vid,0)}});
// zócalos y cornisa del primer cuerpo
for(const s of[-1,1]){caja(s>0?6.8:-14.6,0,-.1,s>0?14.6:-6.8,.8,.16,GR);caja(s>0?6.4:-14.7,L1-.12,-.4,s>0?14.7:-6.4,L1+.12,.3,GR);caja(s>0?6.4:-14.8,L1+.12,-.4,s>0?14.8:-6.4,L1+.34,.42,GR)}
caja(-6.8,L1-.12,0,6.8,L1+.12,zc+.3,GR);caja(-6.9,L1+.12,0,6.9,L1+.34,zc+.42,GR);
// segundo cuerpo
alta(()=>{
 for(const s of[-1,1]){const a=s>0?6.5:-14.5,b=s>0?14.5:-6.5,vs=[8.0,10.5,13.0].map(x=>({x:s*x,y:6.95,w:1.25,h:3.15,k:'medio',f:'v',m:.2,cm:PI,cv:0xf1ead8,nx:2,ny:2}));en(0,0,-.3,0,()=>doble(a,b,L1,HC,.6,'are','gri',vs));
  for(const x of vs){balaus(x.x-.62,x.x+.62,6.08,.02,PI,.8);box(x.x,6.88,.06,1.75,.12,.34,PI);esf(x.x,10.3,.14,.17,PI,[.9,1.4,.7],8)}
  for(const x of[6.98,9.25,11.75,14.2])pil(s*x,6.05,HC-1.5,0)}
 en(0,0,zc-.3,0,()=>doble(-6.5,6.5,L1,HC,.6,'are','gri',[-3.75,0,3.75].map(x=>({x,y:6.35,w:2.15,h:4.05,k:'medio',f:'v',m:.24,cm:PI,cv:0xf1ead8,nx:2,ny:2}))));
 for(const s of[-1,1]){caja(s>0?6.2:-6.8,L1,-.6,s>0?6.8:-6.2,HC,zc,'are');caja(s>0?6.14:-6.86,F2,-.66,s>0?6.86:-6.14,HC-.7,-.02,'gri');cho(s*6.2,s*6.8,-.9,zc)}});
for(const x of[-3.75,0,3.75]){{const s=new T.Shape();s.absarc(0,0,1.02,0,Math.PI);s.closePath();ext(s,.06,x,9.32,zc-.22,0x8f9a9c,0)}for(let i=0;i<7;i++)ramo(x+Math.cos(.35+i*.4)*.68,9.4+Math.sin(.35+i*.4)*.6,.26,0xf1ead8,zc-.12);box(x,9.24,zc-.18,2.15,.12,.14,0xf1ead8);esf(x,10.55,zc+.14,.2,PI,[.9,1.4,.7],8)}
for(const s of[-1,1]){col(s*6.05,6.05,HC-1.5,zc,.75);col(s*5.2,6.05,HC-1.5,zc,.6);col(s*1.88,6.05,HC-1.5,zc,.6)}
// entablamento, letrero, cornisa y frontón
const cor=(a,b,z)=>{box((a+b)/2,HC-1.5,z+.1,b-a+.1,.16,.42,PI);box((a+b)/2,HC-1.34,z+.02,b-a,.86,.2,'are');box((a+b)/2,HC-.48,z+.14,b-a+.2,.14,.5,PI);const n=Math.round((b-a)/.42);for(let i=0;i<n;i++)box(mix(a,b,(i+.5)/n),HC-.34,z+.28,.2,.16,.4,P2,0);box((a+b)/2,HC-.18,z+.3,b-a+.5,.18,.9,PI);box((a+b)/2,HC,z+.36,b-a+.62,.12,1.02,P2)};
cor(-14.5,-6.8,0);cor(6.8,14.5,0);cor(-6.8,6.8,zc);
letrero('rot',0,HC-1.22,zc+.135,6.2,.62,(g,W,H)=>{g.fillStyle='#b79b6b';g.fillRect(0,0,W,H);g.fillStyle='#2f2820';g.font=`700 ${H*.82}px Georgia`;g.textAlign='center';g.textBaseline='middle';g.letterSpacing=`${H*.12}px`;g.fillText('TEATRO NACIONAL',W/2,H*.54)});
{const Y=HC+.12,w=7.1,h=2.55;ext(forma([[-w+.4,0],[w-.4,0],[0,h-.15]]),.3,0,Y,zc-.25,'rep');for(const s of[-1,1]){viga([s*(w+.1),Y+.14,zc+.2],[0,Y+h+.14,zc+.2],1.15,.24,PI);viga([s*(w+.2),Y+.34,zc+.24],[0,Y+h+.36,zc+.24],1.3,.14,P2);for(let i=1;i<15;i++){const k=i/15;box(s*mix(w,0,k),Y+mix(0,h,k)-.12,zc+.4,.2,.14,.35,P2,0)}
  // relieve del tímpano: escudo entre ramas
  for(let i=0;i<9;i++)hoja(s*(.45+i*.32),Y+.72-i*.04,.55-.03*i,-s*(.5+i*.12)+(i%2?.8*s:0),i%2?EST:0xd3c9b0,zc+.1)}
 ext(mueveF(hueco('medio',.8,1.15),0,Y+.45,T.Shape),.16,0,0,zc+.02,EST);ramo(0,Y+1.55,.34,EST,zc+.16);
 // techo del cuerpo central
 faldon([[-w,Y+.1,zc-.3],[0,Y+h+.2,zc-.3],[0,Y+h+.2,-13],[-w,Y+.1,-13]],'zin',{liso:1});faldon([[w,Y+.1,-13],[0,Y+h+.2,-13],[0,Y+h+.2,zc-.3],[w,Y+.1,zc-.3]],'zin',{liso:1});
 // La Fama en lo alto, la Música y la Danza a los lados
 box(0,Y+h+.3,zc+.1,1.1,.5,1.1,PI);esf(0,Y+h+1.2,zc+.1,.52,EST);fig(0,Y+h+1.6,zc+.1,2.5,{alas:1,b:[[[.32,1.62,.1],[.42,1.98,.12]],[[-.34,1.1,.05],[-.36,.72,.12]]]});{const g=new T.TorusGeometry(.2,.05,6,14);put(at(g,.68,Y+h+4.5,zc+.27),0xcfc8b6)}
 for(const s of[-1,1]){box(s*(w-.35),Y+.2,zc+.1,1.0,1.25,1.0,PI);box(s*(w-.35),Y+1.45,zc+.1,1.15,.12,1.15,P2);fig(s*(w-.35),Y+1.57,zc+.1,2.2,s<0?{b:[[[.24,1.1,.22],[-.02,1.05,.3]],[[-.26,1.05,.18],[-.05,.9,.32]]]}:{b:[[[.34,1.5,.05],[.16,1.8,.08]],[[-.34,1.46,.05],[-.14,1.78,.1]]]})}
 {const s=new T.Shape();s.absellipse(-6.77,Y+3.05,.16,.26,0,7);ext(s,.05,0,0,zc+.42,0xcfc8b6)}}
// techos de las alas
for(const s of[-1,1])faldon(s>0?[[7,HC+.12,.2],[14.6,HC+.12,.2],[14.6,HC+1.1,-12.8],[7,HC+1.1,-12.8]]:[[-14.6,HC+.12,.2],[-7,HC+.12,.2],[-7,HC+1.1,-12.8],[-14.6,HC+1.1,-12.8]],'zin',{liso:1});
/* pórtico de hierro */
{const z0=zc,z1=4.6;box(0,4.75,(z0+z1)/2,14.2,.1,z1-z0,0x3a3a38);box(0,4.6,z1,14.3,.42,.14,HI);for(const s of[-1,1])box(s*7.1,4.6,(z0+z1)/2,.14,.42,z1-z0,HI);box(0,5.02,z1,14.5,.1,.3,HI);for(let i=0;i<49;i++){const x=mix(-7.05,7.05,i/48);palo([x,5.1,z1],[x,5.62,z1],.018,HI,.018,4);if(i%3===1){const g=new T.TorusGeometry(.13,.015,4,10);put(at(g,x,5.38,z1),HI,0)}}viga([-7.1,5.62,z1],[7.1,5.62,z1],.05,.05,HI,0);
 for(const x of[-6.8,-2.3,2.3,6.8]){torno([[.24,0],[.24,.35],[.15,.45],[.12,.8],[.09,2.6],[.14,3.3],[.2,3.45],[.12,3.6]],x,P,z1-.25,HI,12);red(x,z1-.25,.2);for(const s of[-1,1]){if(Math.abs(x)>6&&s*x>0)continue;for(const[r,a]of[[.75,0],[.4,0]]){const g=new T.TorusGeometry(r,.028,5,12,Math.PI/2);g.rotateZ(s>0?Math.PI/2:0);put(at(g,x+s*(r+.06),4.62-r,z1-.25),HI,0)}for(let i=0;i<3;i++)palo([x+s*.1,3.95+i*.18,z1-.25],[x+s*(.32+i*.18),4.6,z1-.25],.016,HI,.016,4)}}
 for(const x of[-4.3,4.3]){palo([x,4.7,2.6],[x,3.95,2.6],.025,HI);esf(x,3.8,2.6,.17,0xf9f1dc)}}
caja(-7.4,0,zc-.6,7.4,P,4.75,'mar');for(let i=0;i<3;i++)box(0,0,4.75+.18+i*.36,14.8+i*.3,P-.15*(i+1),.38,MB);piso(-7.4,7.4,-.7,4.75,P);rampa(-7.5,7.5,4.75,5.85,P,0);
for(const s of[-1,1]){urna(s*7.0,P,4.0,0xd8d2c4,1.2);roca(s*7.0,P+1.15,4.0,.4,.45,.4,K.vo,3,2);red(s*7,4,.35)}
// alfombra de lona hasta el portón
{const r=1.75,g=new T.CylinderGeometry(r,r,8.6,18,1,true,-Math.PI/2,Math.PI);g.rotateX(-Math.PI/2);put(at(g,0,2.75,8.95),0x2d2c2b,1);for(const z of[4.75,6.9,9.0,11.1,13.2])for(const s of[-1,1]){palo([s*r,0,z],[s*r,2.8,z],.035,0x8b8d8a);red(s*r,z,.06)}{const s=new T.Shape();s.absarc(0,0,r,0,Math.PI);s.closePath();ext(s,.03,0,2.75,13.24,0x2d2c2b)}letrero('lona',0,3.05,13.285,2.3,.62,(g,W,H)=>{g.fillStyle='#2d2c2b';g.fillRect(0,0,W,H);g.fillStyle='#efe7d3';g.font=`600 ${H*.36}px Georgia`;g.textAlign='center';g.textBaseline='middle';g.fillText('Teatro Nacional',W/2,H*.5)});for(const s of[-1,1])box(s*r,2.5,8.95,.04,.28,8.6,0x2d2c2b,0)}
/* ================= COSTADOS Y ATRÁS ================= */
caja(-14.5,0,-13,-14.45,HC,-.6,'are',0);
const LARGO=72.7;
for(const s of[-1,1]){
 // costado del cuerpo delantero
 en(s*14.2,0,-6.8,s*Math.PI/2,()=>{const vs=[-3.6,0,3.6].map(x=>({x,y:7.0,w:1.25,h:3.0,k:'medio',f:'v',m:.2,cm:PI,cv:0xf1ead8,nx:2,ny:2})),vb=[-3.6,0,3.6].map(x=>({x,y:1.75,w:1.35,h:2.7,k:'rect',f:'v',m:.2,cm:GR,cv:0xe0d6bf,nx:2,ny:3}));bajo(()=>muro(-6.2,6.2,0,L1,.6,'sil',vb));alta(()=>muro(-6.2,6.2,L1,HC,.6,'are',vs));caja(-6.2,L1-.12,.2,6.2,L1+.34,.62,GR);for(const x of[-5.6,-1.8,1.8,5.6])pil(x,6.05,HC-1.5,.3);en(0,0,.3,0,()=>cor(-6.1,6.1,0))});
 // cuerpo largo
 en(s*15.8,0,0,s*Math.PI/2,()=>{const q=z=>-s*-z*-1*s;/* x local = -z del mundo con signo */const X=z=>s*-z;const vb=[],va=[],zz=[];for(let z=-16.4;z>-70;z-=4.05)zz.push(z);
  const medio=z=>z<-38&&z>-51;for(const z of zz){if(medio(z)){vb.push({x:X(z),y:1.2,w:1.9,h:3.4,k:'medio',f:'v',m:.22,cm:GR,cv:0xe9dfc9});va.push({x:X(z),y:6.75,w:2.15,h:3.7,k:'medio',f:'v',m:.24,cm:PI,cv:0xf1ead8})}else{vb.push({x:X(z),y:1.5,w:1.2,h:2.9,k:'medio',f:'r',m:.24,cm:0xb3a27e});va.push({x:X(z),y:6.9,w:1.2,h:2.7,k:'rect',f:'v',m:.18,cm:PI,cv:0xf1ead8,nx:2,ny:3})}}
  const A=Math.min(X(-13),X(-LARGO)),B=Math.max(X(-13),X(-LARGO));muro(A,B,0,L1,.6,'rep',vb);muro(A,B,L1,HC-.4,.6,'rep',va,{sin:1});
  caja(A,0,.2,B,.85,.45,GR);caja(A,L1-.1,.2,B,L1+.3,.58,PI);caja(A,HC-.75,.2,B,HC-.5,.6,PI);caja(A,HC-.5,.2,B,HC-.3,.85,P2);
  for(const v of va){if(v.k==='rect'){box(v.x,v.y+v.h+.2,.42,1.9,.14,.45,PI);ext(forma([[-.95,0],[.95,0],[0,.5]]),.25,v.x,v.y+v.h+.34,.3,PI);box(v.x,6.1,.34,1.5,.5,.12,P2)}else{balaus(v.x-1,v.x+1,5.98,.4,PI,.72);for(const q of[-1,1])pil(v.x+q*1.62,6.05,HC-.8,.3,.4)}}
  for(const v of vb)for(const q of[-.45,.45])box(v.x+q*v.w,v.y-.45,.42,.22,.4,.24,PI)});
 for(const z of[-13.3])caja(s>0?14.2:-16.1,0,z-.3,s>0?16.1:-14.2,HC-.4,z+.3,'rep');cho(s*14,s*16.1,-13.6,-13)}
caja(-16.1,0,-LARGO,16.1,HC-.4,-LARGO+.6,'rep');cho(-16.1,16.1,-LARGO,-LARGO+.6);
// techos: sala con cúpula rebajada y caja del escenario
{const y0=HC-.35,y1=HC+3.1,W=16.4;for(const s of[-1,1])faldon(s<0?[[-W,y0,-13],[-W,y0,-LARGO-.3],[-5,y1,-LARGO+4],[-5,y1,-17]]:[[W,y0,-LARGO-.3],[W,y0,-13],[5,y1,-17],[5,y1,-LARGO+4]],'zin',{liso:1});faldon([[-W,y0,-13],[W,y0,-13],[5,y1,-17],[-5,y1,-17]],'zin',{liso:1});faldon([[W,y0,-LARGO-.3],[-W,y0,-LARGO-.3],[-5,y1,-LARGO+4],[5,y1,-LARGO+4]],'zin',{liso:1});caja(-5,y1-.05,-LARGO+4,5,y1+.05,-17,0x7a332f);torno([[7,0],[6.6,.9],[5,1.9],[2.6,2.6],[0,2.85]],0,y1-.9,-30,0x8f3d38,28,1);torno([[.8,0],[.8,.7],[.95,.75],[.3,1.25],[0,1.3]],0,y1+1.8,-30,0xc9bfa8,14,1)}
/* ================= ADENTRO ================= */
const TB=5.45;// cielo del vestíbulo
// pisos
caja(-14.2,P-.1,-9.4,14.2,P,-.6,'oct',0);piso(-14,14,-9.4,-.5,P);caja(-13.4,P-.1,-19.2,13.4,P,-9.4,'dam',0);piso(-13.4,13.4,-19.4,-9.4,P);
/* vestíbulo */
const zb=-9.2;
bajo(()=>{
 en(0,0,zb,0,()=>{muro(-9,9,P,TB+.2,.4,'pom',[-4.6,0,4.6].map(x=>({x,y:P,w:2.2,h:3.7,k:'rect',m:0,pasa:1})),{m:0});for(const s of[-1,1]){muro(s>0?9:-14.2,s>0?14.2:-9,P,TB+.2,.4,'gri',[],{m:0})}});
 for(const x of[-4.6,0,4.6]){// marco beige con cuentas doradas y vidrio con adornos
  for(const l of[1,-1]){const z=zb+l*.24;for(const s of[-1,1]){box(x+s*1.3,P,z,.4,4.35,.1,0xb8a487);for(let i=0;i<20;i++)box(x+s*1.3,P+.1+i*.21,z+l*.06,.11,.11,.05,ORO,0)}box(x,P+3.75,z,2.3,.1,.1,0xb8a487);box(x,P+4.35,z,3.1,.28,.12,0xb8a487);for(let i=0;i<13;i++)box(x-1.25+i*.21,P+4.44,z+l*.07,.11,.11,.05,ORO,0)}
  box(x,P+3.75,zb,2.2,.6,.1,0x3a3a36);for(let i=0;i<5;i++)ramo(x-.8+i*.4,P+3.93,.3,0xeeeae0,zb+.07);
  for(const s of[-1,1])en(x+s*1.08,P,zb-.15,s*-1.62,()=>{const w=1.0;box(-s*w/2,0,0,w,3.65,.07,0xa8926f);box(-s*w/2,1.35,0,w*.62,2.0,.09,0x8fa3a4);box(-s*w/2,.25,0,w*.62,.8,.1,0x947e5c)})}
 // Comedia y Tragedia entre las puertas; grupo de Bonilla a la derecha
 for(const s of[-1,1]){const x=s*2.3;box(x,P,zb+.75,1.0,.35,1.0,NEG);box(x,P+.35,zb+.75,.9,.12,.9,0xb06a35);box(x,P+.47,zb+.75,.8,.75,.8,MB);box(x,P+1.22,zb+.75,.95,.14,.95,0xb06a35);fig(x,P+1.36,zb+.75,2.15,s<0?{b:[[[.26,1.06,.2],[.05,1.0,.34]],[[-.26,1.06,.2],[-.02,.98,.34]]]}:{b:[[[.28,1.12,.12],[.04,1.42,.2]],[[-.3,1.08,.02],[-.28,.78,.06]]]});cho(x-.5,x+.5,zb+.2,zb+1.25);if(s<0)box(x,P+2.6,zb+1.15,.5,.05,.34,0xf3eee2)}
 {const x=8.0,z=-7.6;box(x,P,z,1.25,.35,1.25,NEG);box(x,P+.35,z,1.15,.8,1.15,MB);box(x,P+1.15,z,1.3,.14,1.3,0xb06a35);const y=P+1.29;box(x,y,z,.95,.4,.85,EST);torno([[.36,0],[.38,.2],[.3,.45],[.2,.6],[.2,.95],[.08,1.08],[0,1.08]],x,y+.35,z-.05,EST,12);esf(x-.05,y+1.5,z+.05,.15,EST,[.9,1.15,1]);palo([x-.2,y+1.3,z],[x-.32,y+.95,z+.25],.07,EST,.05);palo([x-.32,y+.95,z+.25],[x+.05,y+.85,z+.35],.05,EST,.04);esf(x+.08,y+.95,z+.32,.13,0xf0ebdf,[1.6,.8,.9]);palo([x-.15,y+.65,z+.1],[x-.2,y+.6,z+.5],.13,EST,.1);palo([x-.2,y+.6,z+.5],[x-.2,y+.05,z+.52],.1,EST,.07);palo([x+.15,y+.65,z+.1],[x+.2,y+.6,z+.5],.13,EST,.1);palo([x+.2,y+.6,z+.5],[x+.18,y+.05,z+.5],.1,EST,.07);cho(x-.62,x+.62,z-.62,z+.62)}
 // columnas de mármol gris con aro de bronce
 for(const[x,z]of[[-6.6,-4.9],[-2.3,-4.9],[2.3,-4.9],[6.6,-4.9]]){box(x,P,z,1.0,.18,1.0,NEG);torno([[.5,0],[.5,.12],[.42,.2],[.46,.32],[.4,.42]],x,P+.18,z,0x4a372a,18);cil(x,P+.6,z,.37,3.5,'mar',.33,20,0);torno([[.4,0],[.42,.05],[.4,.1]],x,P+1.55,z,0x4a372a,18);box(x,P+4.1,z,.7,.12,.7,0x4a372a);for(const s of[-1,1])for(const q of[-1,1]){const g=new T.CylinderGeometry(.17,.17,.16,12);g.rotateX(Math.PI/2);put(at(g,x+s*.37,P+4.27,z+q*.28),0x4a372a)}box(x,P+4.4,z,.95,.14,.95,0x4a372a);red(x,z,.45)}
 for(const[x,z]of[[-8.4,-3],[8.4,-3.2]]){urna(x,P,z,NEG,1.3);red(x,z,.4);roca(x,P+1.35,z,.55,.7,.55,K.vo,x>0?2:5,2)}
 // paredes laterales con puerta de frontón dorado
 for(const s of[-1,1]){en(s*9,0,-4.9,-s*Math.PI/2,()=>{muro(-4.3,4.3,P,TB+.2,.4,'pom',[{x:0,y:P,w:1.7,h:3.0,k:'rect',m:0,...(s<0?{pasa:1}:{})}],{m:0});for(const q of[-1,1]){box(q*1.05,P,.22,.36,3.2,.14,0xb8a487);box(q*1.05,P,.3,.1,3.1,.05,ORO,0)}box(0,P+3.15,.24,2.6,.3,.2,0xb8a487);for(const q of[-1,1])viga([q*1.35,P+3.5,.28],[q*.32,P+4.0,.28],.3,.16,0xc9b797);ramo(0,P+3.5,.62,OR2,.4);if(s>0){box(0,P,0,1.7,3,.1,0xa8926f);for(const q of[-1,1])box(q*.42,P+1.2,.06,.5,1.55,.04,0x4b473e)}})}});
// cielo con vigas y molduras
caja(-9,TB+.2,-9.4,9,TB+.3,-.3,'oli',0);caja(-14.2,TB+.2,-9.4,-9,TB+.3,-.6,'cre',0);caja(9,TB+.2,-9.4,14.2,TB+.3,-.6,'cre',0);for(const x of[-8.7,-6.6,-2.3,2.3,6.6,8.7])caja(x-.22,TB-.18,-9,x+.22,TB+.2,-.3,0x6d6646);for(const z of[-8.8,-4.9,-.75])caja(-8.9,TB-.18,z-.22,8.9,TB+.2,z+.22,0x6d6646);
for(const[a,b]of[[-6.38,-2.52],[-2.08,2.08],[2.52,6.38]])for(const[c,d]of[[-8.58,-5.12],[-4.68,-.97]]){for(const z of[c,d])box((a+b)/2,TB+.02,z,b-a,.12,.12,EST,0);for(const x of[a,b])box(x,TB+.02,(c+d)/2,.12,.12,d-c,EST,0);caja(a+.6,TB+.17,c+.55,b-.6,TB+.21,d-.55,0x8d8f6d,0);const x=(a+b)/2,z=(c+d)/2;palo([x,TB+.2,z],[x,TB-.25,z],.04,ORO);for(let i=0;i<3;i++)esf(x+Math.cos(i*2.1)*.24,TB-.3,z+Math.sin(i*2.1)*.24,.12,0xfff3cf)}
/* cafetería, a la izquierda */
bajo(()=>{box(-12.9,P,-8.0,2.2,1.1,.7,0x5b3524);box(-12.9,P+1.1,-8.0,2.4,.08,.85,MB);cho(-14,-11.7,-8.5,-7.6);for(const[x,z]of[[-12.6,-2.4],[-12.6,-4.6],[-10.4,-2.4]]){cil(x,P,z,.28,.05,NEG);cil(x,P,z,.04,.74,NEG,.04,8,0);cil(x,P+.74,z,.42,.05,MB,.42,18);red(x,z,.5);for(const s of[-1,1])en(x+s*.75,P,z,s*-Math.PI/2,()=>{box(0,.44,0,.42,.05,.42,0x5b3524);for(const a of[-.18,.18])for(const b of[-.18,.18])box(a,0,b,.04,.44,.04,NEG,0);box(0,.5,-.2,.42,.5,.04,0x5b3524)})}for(let i=0;i<3;i++)esf(-13.6+i*.5,P+1.35,-8.0,.14,[0xc8553a,0xe0b24f,0x8a5a3c][i],[1,.7,1],8)});
/* ---- caja de la escalera ---- */
const YL=3.3,ZF=-19.2;// descanso
bajo(()=>{for(const s of[-1,1]){en(s*13.3,0,-14.3,-s*Math.PI/2,()=>muro(-5,5,P,F2+.1,.3,'gri',[],{m:0}));
 // macizo bajo el segundo tramo y el descanso
 nivel(-1,2.2,()=>{caja(s>0?4.3:-9.2,P,-18.9,s>0?9.2:-4.3,YL-.35,-15.3,'gri');cho(s*4.3,s*9.2,-18.9,-15.3);caja(s>0?9.2:-13.2,P,-18.9,s>0?13.2:-9.2,YL-.25,-9.5,'gri');cho(s*9.35,s*13.2,-18.9,-9.4);cho(s*5.6,s*9.35,-13.15,-13.05);cho(s*5.6,s*9.35,-10.05,-9.95)});
 en(0,0,ZF,0,()=>muro(s>0?1.3:-13.4,s>0?13.4:-1.3,P,F2+.1,.3,'gri',[],{m:0}))}
 caja(-1.3,P+3.2,ZF-.15,1.3,F2+.1,ZF+.15,'gri');for(const s of[-1,1])box(s*1.35,P,ZF+.2,.24,3.3,.16,0xb8a487);box(0,P+3.2,ZF+.2,3,.26,.18,0xb8a487);ramo(0,P+3.5,.5,OR2,ZF+.3)});
for(const s of[-1,1]){const x0=s*4.4,x1=s*9.2,A=Math.min(x0,x1),B=Math.max(x0,x1);
 // primer tramo, sube hacia afuera
 gradas(17,x0,x1,-13.0,-10.1,YL,P,'x',MB,P);pisof(A,B,-13.0,-10.1,x=>mix(P,YL,(x-x0)/(x1-x0)));box((A+B)/2+s*.02,0,0,0,0,0,MB,0);
 // alfombra roja
 for(let i=0;i<17;i++){const k=(i+.5)/17,y=P+(YL-P)*(i+1)/18;box(mix(x0,x1,k),y,-11.55,4.8/17,.02,1.5,RO,0)}
 // descanso
 caja(s>0?9.2:-13.2,YL-.25,-18.9,s>0?13.2:-9.2,YL,-9.4,'dam');caja(s>0?9.2:-13.2,YL-.3,-15.2,s>0?13.2:-9.2,YL-.24,-9.4,'cre',0);piso(Math.min(s*9.2,s*13.2),Math.max(s*9.2,s*13.2),-18.9,-9.4,YL);
 // segundo tramo, vuelve hacia el centro
 for(let i=0;i<17;i++){const k=(i+.5)/17,y=YL+(F2-YL)*(i+1)/18;box(mix(x1,x0,k),YL-.35,-17.05,4.8/17+.02,y-YL+.35,3.3,MB);box(mix(x1,x0,k),y,-17.05,4.8/17,.02,1.5,RO,0)}pisof(A,B,-18.8,-15.35,x=>mix(YL,F2,(x-x1)/(x0-x1)));
 // barandas
 bar([x0,P+.1,-13.1],[x1,YL,-13.1]);bar([x0,P+.1,-10.0],[x1,YL,-10.0]);bar([x1,YL,-15.25],[x0,F2,-15.25]);bar([x1,YL,-13.1],[x1,YL,-15.25]);bar([x0,F2,-9.6],[x0,F2,-15.25]);
 nivel(P-.4,YL+.6,()=>{cho(A,B,-13.2,-13.05);cho(A,B,-10.05,-9.85)});nivel(YL-.6,F2+.9,()=>cho(A,B,-15.35,-15.15));nivel(YL-.3,YL+.4,()=>cho(x1-.12,x1+.12,-15.25,-13.1));nivel(F2-.3,30,()=>cho(x0-.12,x0+.12,-15.2,-9.4));
 cand(x1,YL+.1,-13.1);cand(x1,YL+.1,-15.25);cand(x0,F2+.1,-15.25);cand(x0,P,-13.35);nivel(-1,2,()=>red(x0,-13.35,.35));
 // paredes altas con óvalos y ramas
 nivel(2.2,30,()=>{en(s*13.3,0,-14.3,-s*Math.PI/2,()=>{muro(-5,5,F2+.1,11.4,.3,'gri',[],{m:0});for(const x of[-3.2,0,3.2]){for(const[a,b,c,d]of[[0,0,2.5,.06],[0,6.4,2.5,.06],[-1.25,0,.06,6.4],[1.25,0,.06,6.4]])box(x+a,YL+.7+b,.18,c,d,.06,OR2,0);const g=new T.TorusGeometry(.55,.07,6,24);g.scale(1,1.3,1);put(at(g,x,YL+4.6,.2),ORO);{const e=new T.CircleGeometry(.52,20);e.scale(1,1.3,1);put(at(e,x,YL+4.6,.19),x?0x55644a:0x6f4a3a,0)}ramo(x,YL+2.6,.6,OR2,.2);ramo(x,YL+5.6,.4,OR2,.2)}});en(0,0,ZF,0,()=>{muro(s>0?1.6:-13.4,s>0?13.4:-1.6,F2+.1,11.4,.3,'gri',[],{m:0});for(const x of[6,9.6])ramo(s*x,8.6,.9,OR2,.2)})})}
// salón alto de la escalera
caja(-4.4,F2-.3,-18.95,4.4,F2,-9.4,'dam');piso(-4.4,4.4,-19.4,-9.2,F2);for(const s of[-1,1])caja(s>0?4.4:-13.4,TB-.1,-9.47,s>0?13.4:-4.4,F2+.12,-9.4,'gri',0);caja(-4.4,F2-.34,-18.95,4.4,F2-.29,-9.4,'cre',0);caja(-1.6,9.4,ZF-.15,1.6,11.4,ZF+.15,'gri');for(const s of[-1,1])box(s*1.7,F2,ZF+.2,.26,3.35,.18,CRE);box(0,F2+3.3,ZF+.2,3.7,.26,.2,CRE);ramo(0,F2+3.75,.7,OR2,ZF+.25);
caja(-13.4,11.4,-19.3,13.4,11.5,-9.2,'gri',0);{t.D.ciel1=[7,5,()=>nube(5)];caja(-4,11.3,-17,4,11.36,-11.6,ORO);const g=new T.PlaneGeometry(7.4,4.8);g.rotateX(Math.PI/2);t.pone(at(g,0,11.28,-14.3),'ciel1',0)}for(const s of[-1,1])arana(s*8.6,9.6,-14.3,.8);
/* pintura de cielo con nubes y manchas de tela: no copia las obras originales */
function nube(sd,W=1024,H=768){return tela(W,H,g=>{const R=azar(sd*17+3);const q=g.createLinearGradient(0,0,W,H);q.addColorStop(0,'#d9c08e');q.addColorStop(.45,'#9db9c0');q.addColorStop(1,'#dcc08a');g.fillStyle=q;g.fillRect(0,0,W,H);const el=(x,y,a,b,r=0)=>{g.beginPath();g.ellipse(x,y,a,b,r,0,7);g.fill()};
 for(let i=0;i<26;i++){const x=R()*W,y=R()*H,s=.7+R()*1.1;for(const[a,b,k,c]of[[0,14,70,'rgba(178,160,128,.55)'],[-46,6,44,'rgba(238,224,192,.85)'],[0,-10,58,'rgba(246,236,210,.9)'],[50,4,46,'rgba(234,218,184,.85)']]){g.fillStyle=c;el(x+a*s,y+b*s,k*s,k*.5*s)}}
 for(let i=0;i<14;i++){const x=(.1+R()*.8)*W,y=(.1+R()*.8)*H,s=.8+R()*.8;g.fillStyle=['rgba(181,96,80,.55)','rgba(110,140,155,.55)','rgba(150,130,170,.45)','rgba(200,150,70,.5)'][i%4];g.beginPath();g.moveTo(x-90*s,y);g.bezierCurveTo(x-40*s,y-46*s,x+20*s,y+34*s,x+95*s,y-16*s);g.bezierCurveTo(x+40*s,y+58*s,x-30*s,y-4*s,x-90*s,y);g.fill()}for(let i=0;i<10;i++){const x=R()*W,y=R()*H,s=.5+R()*.7;g.fillStyle='rgba(250,240,214,.8)';el(x,y,60*s,24*s);el(x+34*s,y+8*s,40*s,18*s)}},0)}
/* ---- foyer ---- */
caja(-14.2,TB+.3,-9.4,14.2,F2,-.6,'parq',0);piso(-14,14,-9.5,-.2,F2);
{const TF=11.35;caja(-6.2,F2,-8.3,6.2,F2+.02,-1.6,0x9fa9a6,0);
 alta(()=>{en(0,0,zb,0,()=>{muro(-14.2,14.2,F2,TF,.4,'gri',[{x:-3.75,y:F2,w:1.9,h:3.6,k:'medio',m:.2,cm:CRE,pasa:1},{x:0,y:F2,w:1.9,h:3.6,k:'medio',m:.2,cm:CRE,pasa:1},{x:3.75,y:F2,w:1.9,h:3.6,k:'medio',m:.2,cm:CRE,pasa:1}],{m:.2})});
  for(const x of[-3.75,0,3.75]){for(let i=0;i<13;i++){const a=Math.PI*i/12;esf(x+Math.cos(a)*1.02,F2+2.65+Math.sin(a)*1.02,zb+.28,.055,OR2,[1,1,1],6)}ramo(x,F2+3.75,.55,OR2,zb+.3);
   for(const s of[-1,1]){const g=new T.PlaneGeometry(.62,2.9,6,1),p=g.attributes.position;for(let i=0;i<p.count;i++){p.setZ(i,Math.sin(i*1.9)*.05);if(p.getY(i)<0)p.setX(i,p.getX(i)*.62+s*.12)}g.computeVertexNormals();put(at(g,x+s*.72,F2+1.5,zb-.12),0x6f7350,1)}}
  for(const x of[-5.45,-1.88,1.88,5.45]){ramo(x,F2+.9,.7,OR2,zb+.25);palo([x,F2+2.5,zb+.2],[x,F2+2.7,zb+.45],.03,ORO);for(const s of[-1,0,1])esf(x+s*.2,F2+2.75-Math.abs(s)*.08,zb+.45,.1,0xfff3cf);ramo(x,F2+2.9,.5,OR2,zb+.25)}
  for(const s of[-1,1]){// columnas pareadas entre el salón grande y los pequeños
   for(const z of[-8.2,-7.2,-2.0,-1.0]){box(s*6.9,F2,z,.75,1.1,.75,'mar');box(s*6.9,F2+1.1,z,.82,.1,.82,0xb9803a);cil(s*6.9,F2+1.2,z,.27,2.9,'mar',.24,16,0);torno([[.25,0],[.3,.15],[.36,.32],[.4,.42]],s*6.9,F2+4.1,z,MB,14);box(s*6.9,F2+4.5,z,.8,.12,.8,MB);cho(s*6.9-.4,s*6.9+.4,z-.4,z+.4)}caja(s>0?6.5:-7.3,F2+4.62,-9,s>0?7.3:-6.5,TF,-.6,'gri');for(const y of[4.7,5.05])box(s*6.45,F2+y,-4.8,.08,.1,8.3,OR2,0);
   // espejo con marco dorado y consola en la pared del fondo de cada salón
   en(s*13.9,0,-4.8,-s*Math.PI/2,()=>{muro(-4.2,4.2,F2,TF,.12,'gri',[],{m:0});box(0,F2+1,.12,1.9,2.7,.06,0xb9c6cc);for(const q of[-1,1]){box(q*1,F2+.95,.14,.12,2.8,.12,ORO);box(q*1.35,F2+.95,.12,.5,2.2,.05,0xb9c6cc,0)}ramo(0,F2+3.7,.8,OR2,.2);box(0,F2+3.7,.14,2.2,.14,.14,ORO);box(0,F2+.85,.45,2.6,.1,.75,MB);for(const q of[-1,1])torno([[.1,0],[.06,.3],[.14,.7],[.12,.85]],q*1,F2,.6,ORO,8);cho(-1.35,1.35,.1,.85)});
   box(s*10.6,F2,-7.9,2.2,.42,.8,0x70805f);box(s*10.6,F2+.42,-8.25,2.2,.55,.16,0x70805f);box(s*10.6,F2+.95,-8.25,2.4,.1,.2,ORO);cho(s*10.6-1.15,s*10.6+1.15,-8.5,-7.45);t.D['ciel'+(s+3)]=[6,6,()=>nube(s+7)];{const g=new T.PlaneGeometry(5.6,6.6);g.rotateX(Math.PI/2);t.pone(at(g,s*10.6,TF-.09,-4.8),'ciel'+(s+3),0)}arana(s*10.6,TF-1.9,-4.8,.75)}
  // sofá redondo con jarrón dorado, y La Fama original
  torno([[1.35,0],[1.4,.1],[1.42,.42],[.95,.48],[.8,.95],[.72,1.0],[0,1.0]],0,F2,-4.9,0x70805f,24,1);torno([[1.38,0],[1.44,.05],[1.38,.12]],0,F2+.02,-4.9,ORO,24);torno([[.75,0],[.78,.06],[.45,.12],[.4,.5],[.5,.55],[.2,.7],[.34,1.0],[.3,1.25],[.12,1.4],[.26,1.6],[0,1.6]],0,F2+1.0,-4.9,ORO,16);red(0,-4.9,1.4);
  box(4.6,F2,-6.4,1.3,.16,1.3,NEG);esf(4.6,F2+.55,-6.4,.5,EST);fig(4.6,F2+.9,-6.4,2.3,{alas:1,b:[[[.32,1.62,.1],[.42,1.98,.12]],[[-.34,1.1,.05],[-.36,.72,.12]]]});{const g=new T.TorusGeometry(.2,.05,6,14);put(at(g,5.15,F2+3.6,-6.25),0x47614a)}red(4.6,-6.4,.7)});
 caja(-14.2,TF,-9.4,14.2,TF+.1,.0,'gri',0);t.D.ciel0=[12,7,()=>nube(3)];{const g=new T.PlaneGeometry(11.4,6.6);g.rotateX(Math.PI/2);t.pone(at(g,0,TF-.09,-4.8),'ciel0',0)}for(const[a,b,c,d]of[[0,-8.2,11.8,.18],[0,-1.4,11.8,.18],[-5.9,-4.8,.18,7],[5.9,-4.8,.18,7]])box(a,TF-.2,b,c,.16,d,ORO);for(let i=0;i<4;i++)ramo((i%2?1:-1)*5.7,TF-.3,.5,OR2,i<2?-8:-1.6);arana(-3.2,TF-1.9,-4.8,.8);arana(3.2,TF-1.9,-4.8,.8)}
/* ================= SALA ================= */
const CZ=-30.4,RI=8.3,RE=10.9,ZP=-38.4,T1=3.35,T2=F2,TC=9.6;
const her=(z,x)=>z>CZ?Math.hypot(x,z-CZ):Math.abs(x);// distancia al eje de la herradura
const banda=(r0,r1,y,h,c,ze=ZP,ln=1,gap=0)=>{if(gap){for(const q of[-1,1]){const s=new T.Shape(),z=-(ze-CZ),m=Math.PI/2-Math.asin(gap/r0);s.moveTo(q*r1,z);for(let i=0;i<=24;i++){const a=m*i/24;s.lineTo(q*Math.cos(a)*r1,-Math.sin(a)*r1)}for(let i=24;i>=0;i--){const a=m*i/24;s.lineTo(q*Math.cos(a)*r0,-Math.sin(a)*r0)}s.lineTo(q*r0,z);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false});g.rotateX(-Math.PI/2);if(typeof c==='string'){const u=g.attributes.uv,p=g.attributes.position,[a,b]=t.D[c];for(let i=0;i<u.count;i++)u.setXY(i,(p.getX(i)+p.getZ(i))/a,p.getY(i)/b)}(typeof c==='string'?t.pone:put)(at(g,0,y,CZ),c,ln)}return}const s=new T.Shape(),z=-(ze-CZ);s.moveTo(r1,z);s.lineTo(r1,0);for(let i=1;i<=40;i++){const a=Math.PI*i/40;s.lineTo(Math.cos(a)*r1,-Math.sin(a)*r1)}s.lineTo(-r1,z);s.lineTo(-r0,z);s.lineTo(-r0,0);for(let i=40;i>=0;i--){const a=Math.PI*i/40;s.lineTo(Math.cos(a)*r0,-Math.sin(a)*r0)}s.lineTo(r0,z);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false});g.rotateX(-Math.PI/2);if(typeof c==='string'){const u=g.attributes.uv,p=g.attributes.position,[a,b]=t.D[c];for(let i=0;i<u.count;i++)u.setXY(i,(p.getX(i)+p.getZ(i))/a,(Math.abs(p.getY(i)-h/2)<h/2-.001?0:p.getY(i))/b)}t.mat?0:0;(typeof c==='string'?t.pone:put)(at(g,0,y,CZ),c,ln)};
// recorre la herradura: f(x,z,ángulo hacia el centro)
const pasea=(r,p,f,ze=ZP+.4)=>{const l1=CZ-ze,la=Math.PI*r,L=2*l1+la,n=Math.round(L/p);for(let i=0;i<=n;i++){const d=L*i/n;if(d<l1)f(r,ze+d,-Math.PI/2,i,n);else if(d<l1+la){const a=(d-l1)/r;f(Math.cos(a)*r,CZ+Math.sin(a)*r,-Math.PI/2-a,i,n)}else f(-r,CZ-(d-l1-la),Math.PI/2,i,n)}};
// piso, pasillos y butacas
caja(-RE,P-.1,ZP,RE,P,-19.2,'duela',0);piso(-RE,RE,ZP+.2,-19.2,P);caja(-.75,P,-37,.75,P+.02,-19.2,RO,0);
bajo(()=>{const bu=(x,z)=>{box(x,P+.38,z,.46,.08,.44,0x5a4046,0);box(x,P+.42,z+.22,.46,.55,.07,0x4d383d);for(const s of[-1,1])box(x+s*.25,P,z+.02,.04,.62,.4,0x6d5a48,0)};for(let i=2;i<13;i++){const z=-36.0+i*.98;const lim=Math.min(6.9,z>CZ?Math.sqrt(Math.max(0,7.0**2-(z-CZ)**2)):6.9),n=Math.floor((lim-1.1)/.54);if(n<2)continue;for(const s of[-1,1]){for(let k=0;k<n;k++)bu(s*(1.35+k*.54),z);cho(s*1.05,s*(1.35+(n-1)*.54+.28),z-.2,z+.3)}}
 // baranda de los palcos bajos y columnas
 pasea(RI,.42,(x,z)=>{if(Math.abs(x)<1.5&&z>CZ)return;red(x,z,.2)});
 for(const s of[-1,1]){cho(s*1.5,s*1.65,-22.4,-19.3)}});
banda(RI-.1,RI+.1,P,1.0,'cre',ZP,1,1.5);banda(RI-.16,RI+.16,P+1.0,.12,0x8d2f33,ZP,1,1.5);pasea(RI-.11,.86,(x,z,a)=>{if(Math.abs(x)<1.5&&z>CZ)return;en(x,P,z,a,()=>{for(const[p,q,w,h]of[[0,.25,.66,.04],[0,.8,.66,.04],[-.33,.25,.04,.57],[.33,.25,.04,.57]])box(p,q,.02,w,h,.04,ORO,0);ramo(0,.45,.22,OR2,.05)})});
for(const s of[-1,1]){box(s*1.55,P,-21.4,.22,2.6,.3,ORO)}box(0,P+2.5,-21.9,3.3,.3,.9,ORO);for(const s of[-1,1])caja(s*1.58-.08,P,-22,s*1.58+.08,T1-.28,-19.3,'roj');
// tapa del paso central en la baranda baja
// (el pasillo atraviesa los palcos)
for(const[y,al]of[[T1,0],[T2,1]]){banda(RI-.05,RE+.2,y-.28,.28,'oli');banda(RI-.55,RI-.05,y-.2,.75,'oli');banda(RI-.62,RI+.1,y+.5,.1,ORO);banda(RI-.6,RI,y-.28,.1,ORO);banda(RI-.5,RI-.02,y+.6,.1,0x8d2f33);
 pasea(RI-.56,.4,(x,z,a,i)=>en(x,y-.12,z,a,()=>{for(let k=-1;k<2;k++)hoja(k*.05,0,.5,k*.38,i%2?OR2:ORO,.03-.0*k)}));
 pasea(RI-.3,2.6,(x,z)=>{for(const s of[0])esf(x,y+.82,z,.1,ORO,[1,1.3,1],8)})}
// columnas doradas y lámparas de tres globos
pasea(RI-.12,3.55,(x,z,a,i,n)=>{if(Math.abs(x)<1.4&&z>CZ)return;for(const[y0,y1]of[[P+1.1,T1-.28],[T1+.6,T2-.28],[T2+.6,TC]]){cil(x,y0,z,.085,y1-y0-.3,CRE,.07,10,0);torno([[.08,0],[.12,.12],[.2,.26],[.22,.3]],x,y1-.3,z,ORO,10)}
 for(const y of[T1,T2])en(x,y+.25,z,a,()=>{for(const[k,h,d]of[[-.24,0,.62],[.24,0,.62],[0,-.12,.8]]){palo([0,.1,.35],[k,h+.12,d],.02,ORO);esf(k,h,d,.105,0xfff3cf,[1,1.35,1],8)}})});
// fondo rojo de los palcos, tabiques bajos y pisos del nivel alto
banda(RE,RE+.25,P,T2-P-.28,'roj',ZP,0,1.5);banda(RE,RE+.25,T2-.28,TC-T2+.28,'roj',ZP,0,1.5);caja(-1.6,P+2.7,-19.75,1.6,T2-.28,-19.45,'roj',0);caja(-1.6,T2+3.2,-19.75,1.6,TC,-19.45,'roj',0);bajo(()=>{});
pisof(-RE,RE,ZP+.3,-19.2,(x,z)=>{const r=her(z,x);return r>RI&&r<RE?T2:null});
caja(-1.6,T2-.28,-20.2,1.6,T2,-19.0,'dam');piso(-1.6,1.6,-20.4,-18.9,T2);
nivel(4.6,30,()=>{pasea(RI-.05,.42,(x,z)=>red(x,z,.2));pasea(RE+.15,.42,(x,z)=>{if(Math.abs(x)<1.3&&z>CZ)return;red(x,z,.2)});for(const s of[-1,1]){cho(s*1.3,s*2.4,-20,-19);cho(s*RI,s*RE,ZP-.1,ZP+.35)}});
for(const s of[-1,1]){caja(s>0?1.35:-2.6,T2,-20.0,s>0?2.6:-1.35,TC,-19.3,'gri')}
// sillas del palco alto
pasea(9.7,.95,(x,z,a)=>{if(Math.abs(x)<2.2&&z>CZ)return;nivel(4.6,30,()=>en(x,T2,z,a,()=>{box(0,.4,0,.42,.07,.42,0x7a2a2c,0);box(0,.45,-.2,.42,.5,.05,0x7a2a2c);for(const p of[-.17,.17])for(const q of[-.17,.17])box(p,0,q,.035,.4,.035,ORO,0);red(0,0,.14)}))});
// cielo de la sala: pintura redonda, corona con ménsulas y casetones
{const RP=5.35,RC=6.62,YP=TC+.78,VC=0x76825c,V2=0x65714d,CD=0xcdbf9f;
 const techo=(x,z,a,f)=>mueve(new T.Matrix4().makeRotationY(a).multiply(new T.Matrix4().makeRotationX(Math.PI/2)).setPosition(x,TC,z),f);// dentro: y hacia afuera, z hacia abajo
 // plano con el hueco redondo
 {const o=new T.Shape(),q=RE+.3,z=-(ZP-CZ);o.moveTo(q,z);o.lineTo(q,0);for(let i=1;i<=40;i++){const a=Math.PI*i/40;o.lineTo(Math.cos(a)*q,-Math.sin(a)*q)}o.lineTo(-q,z);o.closePath();const h=new T.Path();h.absarc(0,0,RC,0,Math.PI*2);o.holes.push(h);const g=new T.ExtrudeGeometry(o,{depth:.2,bevelEnabled:false,curveSegments:64});g.rotateX(-Math.PI/2);put(at(g,0,TC,CZ),VC,0)}
 caja(-RE-.3,TC+1.25,ZP,RE+.3,TC+1.35,-19.2,'oli',0);
 // la pintura, con sus propios colores
 {const g=new T.CircleGeometry(RP+.05,72);g.rotateX(Math.PI/2);g.translate(0,YP,CZ);const m=new T.Mesh(g,new T.MeshBasicMaterial({map:CIELO?tela(2048,2048,(c,W,H)=>c.drawImage(CIELO,0,0,W,H),0):nube(11,1024,1024),color:0xf4f1ea,side:T.DoubleSide}));t.G.add(m)}
 const aro=(P,c,ln=0)=>torno(P,0,TC,CZ,c,72,ln);
 aro([[RC,0],[RC-.18,.12],[6.0,.5],[RP+.18,.76]],V2);// corona verde inclinada
 aro([[RP+.2,.8],[RP+.2,.66],[RP+.1,.62],[RP-.02,.66],[RP-.04,.8]],CD);aro([[RP+.02,.65],[RP-.05,.69],[RP-.06,.79]],0xf0cf7a);
 aro([[6.12,.46],[6.12,.36],[6.0,.36],[5.94,.44],[5.94,.54]],CD);aro([[6.02,.35],[5.98,.34],[5.96,.42]],ORO);
 aro([[RC+.28,.02],[RC+.28,-.1],[RC+.18,-.16],[RC,-.14],[RC-.1,-.04],[RC-.1,.1]],CD);aro([[RC+.3,-.02],[RC+.34,-.07],[RC+.3,-.12]],ORO);aro([[RC+.1,-.15],[RC+.06,-.19],[RC,-.15]],ORO);
 for(let i=0;i<112;i++){const a=i/112*6.2832;esf(Math.cos(a)*(RP+.13),TC+.63,CZ+Math.sin(a)*(RP+.13),.045,OR2,[1,.6,1],5)}
 for(let i=0;i<28;i++){const a=(i+.5)/28*6.2832,c=Math.cos(a),q=Math.sin(a),p=(r,y)=>[c*r,TC+y,CZ+q*r];// ménsulas estriadas
  viga(p(RC-.02,-.07),p(RP+.02,.6),.36,.16,CD);for(const s of[-.1,0,.1])viga([c*(RC-.05)-q*s,TC-.16,CZ+q*(RC-.05)+c*s],[c*(RP+.1)-q*s,TC+.5,CZ+q*(RP+.1)+c*s],.035,.03,ORO,0);
  const g=new T.CylinderGeometry(.21,.21,.12,14);put(at(g,...p(RP-.04,.6)),CD);{const h=new T.TorusGeometry(.13,.03,5,14);h.rotateX(Math.PI/2);put(at(h,...p(RP-.04,.53)),ORO,0)}esf(...p(RP-.04,.53),.07,OR2,[1,.6,1],7);esf(...p(RC+.1,-.2),.12,ORO,[1,.8,1],8)}
 // casetón: marco crema, fondo verde y rosetón dorado con hojas
 const caso=(w0,w1,h)=>{const m=(k)=>[[-w0/2+k,-h/2+k],[w0/2-k,-h/2+k],[w1/2-k,h/2-k],[-w1/2+k,h/2-k]];const f=forma(m(.05));f.holes.push(new T.Path(m(.13).map(q=>new T.Vector2(...q))));ext(f,.05,0,0,0,CD);ext(forma(m(.13)),.012,0,0,0,V2,0);
  ramo(0,.02,.34,OR2,.07);for(let i=0;i<5;i++)hoja(0,-.03,.26,Math.PI+(i-2)*.5,ORO,.06);esf(0,0,.08,.12,OR2,[1,1,.6],9);for(const s of[-1,1])for(const q of[-1,1]){const x=s*((q<0?w0:w1)/2-.27),y=q*(h/2-.27);hoja(x,y,.2,-s*(q>0?.8:2.3),ORO,.05);hoja(x,y,.2,-s*(q>0?1.7:1.5),OR2,.05)}};
 const sep=(l)=>{box(0,-l/2,.06,.2,l,.12,CD);for(let i=0;i<6;i++)esf(0,-l/2+(i+.5)*l/6,.13,.05,OR2,[1,1,.6],6)};
 const r0=RC+.36,r1=RI-.12,rm=(r0+r1)/2,h=r1-r0,n=15;for(let i=0;i<n;i++){const a=Math.PI*(i+.5)/n,w=Math.PI/n;techo(Math.cos(a)*rm,CZ+Math.sin(a)*rm,Math.PI/2-a,()=>caso(r0*w-.2,r1*w-.2,h))}
 for(let i=0;i<=n;i++){const a=Math.PI*i/n;techo(Math.cos(a)*rm,CZ+Math.sin(a)*rm,Math.PI/2-a,()=>sep(h))}
 for(const s of[-1,1]){const L=CZ-ZP-.25,k=5,w=L/k;for(let i=0;i<k;i++){const z=CZ-(i+.5)*w;techo(s*rm,z,s*Math.PI/2,()=>caso(w-.2,w-.2,h));techo(s*rm,z-w/2,s*Math.PI/2,()=>sep(h))}
  // enjutas de las esquinas, junto a la boca del escenario
  const c=[[6.72,-L],[6.72,-2.3]],R0=7.12;for(let i=0;i<=10;i++){const a=mix(.33,1.23,i/10);c.push([Math.cos(a)*R0,-Math.sin(a)*R0])}c.push([2.38,-L]);const P=c.map(q=>[q[0]*s,q[1]]),cx=5.6*s,cy=-L+1.1,D=P.map(q=>[mix(q[0],cx,.09),mix(q[1],cy,.09)]);techo(0,CZ,0,()=>{const f=forma(P);f.holes.push(new T.Path(D.map(q=>new T.Vector2(...q))));ext(f,.07,0,0,0,CD);ext(forma(D),.015,0,0,0,V2,0);ramo(cx,cy-.1,.62,OR2,.08);for(let i=0;i<5;i++)hoja(cx,cy-.1,.42,Math.PI+(i-2)*.5,ORO,.06)})}
 // cornisa dorada sobre las columnas
 banda(RI-.12,RI+.12,TC-.14,.16,CD,ZP,1);banda(RI-.18,RI-.1,TC-.1,.07,ORO,ZP,0);
}
// lámpara: canasta de hojas doradas con globos de luz
{const z=CZ,y=TC+.6,F=[[1.86,-.28,26],[1.62,-.62,22],[1.24,-.9,16],[.8,-1.08,11],[.38,-1.18,6]];torno([[2.05,.16],[2.1,.05],[1.95,-.02],[1.8,.06],[1.8,.16]],0,y,z,ORO,40);
 for(let i=0;i<12;i++){const a=i/12*6.2832,c=Math.cos(a),q=Math.sin(a);let p=[c*1.95,y,z+q*1.95];for(const[r,h]of[...F,[.05,-1.22]]){const v=[c*r,y+h,z+q*r];palo(p,v,.045,OR2,.04,5);p=v}}
 for(const[r,h,n]of F){const g=new T.TorusGeometry(r,.035,5,40);g.rotateX(Math.PI/2);put(at(g,0,y+h,z),ORO,0);for(let i=0;i<n;i++){const a=(i+.5)/n*6.2832+r,c=Math.cos(a),q=Math.sin(a);esf(c*r,y+h-.09,z+q*r,.1,0xfffbe8,[1,1,1],8);for(const s of[-1,1]){const g=new T.CircleGeometry(1,8);g.scale(.075,.2,1);g.translate(0,.16,0);g.rotateZ(s*.75);g.rotateX(Math.PI/2-.5);g.rotateY(Math.PI/2-a);put(at(g,c*r,y+h-.01,z+q*r),i%2?0xf0e3bd:0xdcc48a,0)}}}
 esf(0,y-1.3,z,.17,0xfffbe8,[1,1,1],10);torno([[0,-1.5],[.09,-1.44],[.04,-1.36]],0,y,z,ORO,8)}
/* boca del escenario */
const ES=P+1.1,ZE=ZP-.5;
en(0,0,ZP-.25,0,()=>{muro(-11.2,11.2,P,TC+1.3,.5,'oli',[{x:0,y:ES,w:11.4,h:7.3,k:'bajo',m:0,pasa:1}],{m:0,sin:1});for(const s of[-1,1]){cho(s*5.75,s*11.2,-.25,.25);box(s*6.0,ES,.3,.5,6.2,.16,ORO);box(s*6.0,ES,.4,.24,6.1,.06,CRE,0);for(let i=0;i<7;i++)ramo(s*6,ES+.5+i*.85,.36,OR2,.45);
  // palcos de proscenio
  for(const[y,h]of[[P+.9,2.3],[T1+.9,2.3]]){ext(mueveF(hueco('medio',1.25,h,.16),s*7.4,y,T.Shape),.08,0,0,.24,ORO);ext(mueveF(hueco('medio',1.25,h),s*7.4,y,T.Shape),.1,0,0,.24,0x2b2326,0);box(s*7.4,y-.1,.45,1.6,.12,.4,ORO);ramo(s*7.4,y+h+.15,.45,OR2,.36)}ramo(s*7.4,T2+1.6,.9,OR2,.3)}});
{const y=ES+7.3-2.28,q=[];for(let i=0;i<=16;i++){const x=mix(-5.7,5.7,i/16),u=x/5.7;q.push([x,y+1.35+(1-u*u)*1.03])}for(let i=0;i<16;i++)viga([...q[i],ZP+.06],[...q[i+1],ZP+.06],.3,.42,ORO,0);box(0,ES+7.45,ZP+.15,1.5,1.0,.2,ORO);esf(0,ES+7.95,ZP+.2,.55,0x5b6b58,[.8,1,.4]);ramo(0,ES+8.3,.6,OR2,ZP+.3);letrero('ano',0,ES+7.2,ZP+.27,.8,.24,(g,W,H)=>{g.fillStyle='#d8cbb0';g.fillRect(0,0,W,H);g.fillStyle='#2f2820';g.font=`700 ${H*.8}px Georgia`;g.textAlign='center';g.textBaseline='middle';g.fillText('1897',W/2,H*.54)});for(const s of[-1,1])for(let i=0;i<4;i++)ramo(s*(1.6+i*1.1),ES+7.35-i*.2,.42,OR2,ZP+.25)}
// tablado, telón y decorado
caja(-9.6,P,-52,9.6,ES,ZP+.9,'tablon');caja(-8.2,ES-.02,ZP-.1,8.2,ES,ZP+.92,'tablon',0);{const s=new T.Shape();s.moveTo(-6.4,0);s.quadraticCurveTo(0,-1.7,6.4,0);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:ES-P,bevelEnabled:false});g.rotateX(-Math.PI/2);put(at(g,0,P,ZP+.9),0x5f4c3a)}
piso(-9.4,9.4,-51.6,ZP+.9,ES);pisof(-6.4,6.4,ZP+.9,ZP+1.75,(x,z)=>z-(ZP+.9)<.85*(1-(x/6.4)**2)?ES:null);
for(const s of[-1,1]){gradas(5,s*5.2,s*6.6,ZP+2.7,ZP+1.0,ES,P,'z',0x5f4c3a,P);rampa(Math.min(s*5.2,s*6.6),Math.max(s*5.2,s*6.6),ZP+.9,ZP+2.7,ES,P)}
nivel(-1,1.3,()=>{for(let x=-5.0;x<=5;x+=.5)red(x,ZP+.95+.8*(1-(x/6.4)**2),.2);for(const s of[-1,1])cho(s*6.75,s*RI,ZP+.6,ZP+.95)});
const tel=(x0,x1,y0,y1,z,c,p=.5,d=.14)=>{const n=Math.round((x1-x0)/p*4),g=new T.PlaneGeometry(x1-x0,y1-y0,n,1),q=g.attributes.position;for(let i=0;i<q.count;i++)q.setZ(i,Math.sin(q.getX(i)/p*6.283)*d);g.computeVertexNormals();put(at(g,(x0+x1)/2,(y0+y1)/2,z),c,0)};
for(const s of[-1,1]){tel(s>0?4.0:-6.2,s>0?6.2:-4.0,ES,ES+7.4,ZP-.75,0x7c2328,.55);for(let i=1;i<4;i++)tel(s>0?5.4:-8.6,s>0?8.6:-5.4,ES,ES+8,ZP-1.4-i*2.7,0x3a2a30,.7,.1)}tel(-6.2,6.2,ES+5.3,ES+7.6,ZP-.6,0x7c2328,.5);box(0,ES+5.2,ZP-.55,12.2,.14,.12,ORO,0);
t.D.fondo=[14,8,()=>tela(1024,585,(g,W,H)=>{const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#8fb8c4');q.addColorStop(1,'#efdcb4');g.fillStyle=q;g.fillRect(0,0,W,H);const ce=(y,a,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(0,H);for(let i=0;i<=40;i++)g.lineTo(W*i/40,y+Math.sin(i*.42+a)*a*9+Math.sin(i*.9)*8);g.lineTo(W,H);g.fill()};ce(H*.45,3,'#8fae9f');ce(H*.58,4,'#6f9468');ce(H*.74,2,'#4f7a4b');const R=azar(5);for(let i=0;i<70;i++){g.fillStyle=['#3f6a40','#5b8a4c','#7aa35a'][i%3];g.beginPath();g.ellipse(R()*W,H*(.8+R()*.2),18+R()*26,12+R()*14,0,0,7);g.fill()}for(const x of[.08,.92]){g.fillStyle='#4a3526';g.fillRect(W*x-10,H*.25,20,H*.7);g.fillStyle='#3f6a40';for(let i=0;i<9;i++){g.beginPath();g.ellipse(W*x+(R()-.5)*120,H*(.12+R()*.25),50,34,0,0,7);g.fill()}}},0)];
pl('fondo',0,ES,-51.2,16,8.4);cho(-9.6,9.6,-52,-51.2);for(const s of[-1,1])cho(s*9.3,s*9.8,-52,ZP-.4);caja(-9.8,ES+8,-52,9.8,ES+8.1,ZP-.5,0x2a2426,0);for(const s of[-1,1])caja(s*9.7-.05,P,-52,s*9.7+.05,ES+8,ZP-.5,0x2a2426,0);
for(const s of[-1,1])nivel(-1,4.6,()=>cho(s*RI,s*(RE+.3),ZP,-19.3));
/* ================= JARDÍN, VERJA Y PLAZA ================= */
const ZV=17;
const reja=(x0,z0,x1,z1,h=2.0,y=.75)=>{const L=Math.hypot(x1-x0,z1-z0),n=Math.round(L/.17);for(const k of[.25,h-.35])viga([x0,y+k,z0],[x1,y+k,z1],.05,.05,HI,0);for(let i=0;i<=n;i++){const x=mix(x0,x1,i/n),z=mix(z0,z1,i/n);palo([x,y,z],[x,y+h+(i%2?0:.12),z],.013,HI,.008,4)}};
const verja=(x0,z0,x1,z1)=>{const a=x0===x1;box((x0+x1)/2,0,(z0+z1)/2,a?.55:Math.abs(x1-x0),.65,a?Math.abs(z1-z0):.55,0x6d655a);box((x0+x1)/2,.65,(z0+z1)/2,a?.7:Math.abs(x1-x0),.1,a?Math.abs(z1-z0):.7,GR);reja(x0,z0,x1,z1);cho(Math.min(x0,x1)-(a?.3:0),Math.max(x0,x1)+(a?.3:0),Math.min(z0,z1)-(a?0:.3),Math.max(z0,z1)+(a?0:.3))};
for(const s of[-1,1]){verja(s*5.4,ZV,s*21,ZV);verja(s*21,ZV,s*21,-LARGO);
 // pilares de piedra con globo y pilares de hierro del portón
 for(const x of[4.95,21]){box(s*x,0,ZV,.95,2.9,.95,'sil');box(s*x,2.9,ZV,1.15,.2,1.15,GR);cho(s*x-.5,s*x+.5,ZV-.5,ZV+.5);esf(s*x,4.1,ZV,.3,0xfbf4e2);for(const q of[-1,1]){let p=[s*x+q*.1,3.1,ZV];for(let i=1;i<=8;i++){const k=i/8,v=[s*x+q*(.1+.42*Math.sin(k*3.14)),3.1+k*1.75,ZV];palo(p,v,.025,HI,.025,5);p=v}}palo([s*x,4.85,ZV],[s*x,5.2,ZV],.03,HI,.005);cil(s*x,3.1,ZV,.09,.7,HI,.12,8)}
 {const x=s*1.95;box(x,0,ZV,.62,.3,.62,HI);for(const a of[-.26,.26])for(const b of[-.26,.26])box(x+a,.3,ZV+b,.08,2.9,.08,HI);for(let i=0;i<5;i++)for(const q of[-1,1]){const g=new T.TorusGeometry(.17,.02,4,12);put(at(g,x,.62+i*.55,ZV+q*.27),HI,0)}box(x,3.2,ZV,.8,.25,.8,HI);urna(x,3.45,ZV,HI,1.1);cho(x-.32,x+.32,ZV-.32,ZV+.32)}
 // hojas abiertas
 for(const[hx,d]of[[s*2.3,s],[s*1.62,-s]])en(hx,.05,ZV-.1,0,()=>{for(let i=0;i<=8;i++)palo([0,.05,-i*.15],[0,2.4+.5*Math.sin(i/8*1.57),-i*.15],.014,HI,.01,4);for(const y of[.2,1.2,2.2])viga([0,y,0],[0,y,-1.2],.04,.04,HI,0);cho(-.05,.05,-1.2,0,1)});
 // jardín
 t.seto(s*3.0,6.6,s*3.0,15.6,.55,.5,0xa3483e);t.seto(s*3.6,15.8,s*20,15.8,.8,.8);for(const[x,z]of[[5,8],[5,13.6],[10.4,8.2],[10.4,13.4],[16,8.6],[16,13]]){roca(s*x,.62,z,.62,.68,.62,x===5?K.vo:0x6f9a4a,x,2);red(s*x,z,.55)}t.flores(s*7.8,10.8,1.9,34);t.flores(s*13.3,11,1.7,28,[0xd2553f,0xf0ead8,0xe9a23b]);t.seto(s*8,2.0,s*14,2.0,.7,.7);
 t.farol(s*18.6,5,3.6,HI);for(const[z,h,q]of[[-20,8,4],[-44,9,9]])t.gran(s*18.6,z,{h,r:.28,n:2,s:q})}
t.piso(-1.9,1.9,5.8,ZV,.02);caja(-1.9,-.02,5.8,1.9,.02,ZV+.3,'chev',0);
// plaza Juan Mora Fernández
const lam=(x,z)=>{torno([[.28,0],[.28,.3],[.14,.5],[.1,1],[.06,3.2],[.1,3.3]],x,0,z,0x3f5a4c,10);for(let i=0;i<4;i++){const a=i*1.571+.4;palo([x,3.15,z],[x+Math.cos(a)*.42,3.3,z+Math.sin(a)*.42],.025,0x3f5a4c);torno([[.1,0],[.17,.4],[.2,.44],[.05,.62],[0,.64]],x+Math.cos(a)*.42,3.3,z+Math.sin(a)*.42,0xf3ead0,6)}red(x,z,.3)};
for(const s of[-1,1]){lam(s*7.5,22);lam(s*18,22);lam(s*12,38);for(const[x,z,r]of[[12.5,29,4.6]]){cil(s*x,-.05,z,r,.22,0xb9ad98,r,34);cil(s*x,.1,z,r-.22,.1,0xa9b85f,r-.22,34);cho(s*x-r*.7,s*x+r*.7,z-r*.7,z+r*.7,1);for(const[a,b,c,d]of[[r*.35,-r*.95,r*.95,r*.35]])for(const q of[-1,1]){cho(s*x+q*a-r*.35,s*x+q*a+r*.35,z-r*.93,z+r*.93,1);cho(s*x-r*.93,s*x+r*.93,z+q*a-r*.35,z+q*a+r*.35,1)}for(let i=0;i<26;i++){const a=i*.6,q=1.2+(i*7%10)/10*2.9;for(let k=0;k<4;k++)palo([s*x+Math.cos(a)*q,.2,z+Math.sin(a)*q],[s*x+Math.cos(a)*q+Math.cos(k*1.6+i)*.3,.75,z+Math.sin(a)*q+Math.sin(k*1.6+i)*.3],.03,k%2?K.vl:K.ve,.005,4)}}t.gran(s*12.5,29,{h:8.5,r:.3,n:2,s:s>0?6:13});for(const z of[23.6,34.6])t.banca(s*12.5,z,z>30?0:Math.PI)}
// monumento sencillo al centro de la plaza
{const z=31;box(0,0,z,2.6,.3,2.6,GR);box(0,.3,z,1.7,1.9,1.7,0xb9ad98);box(0,2.2,z,1.95,.18,1.95,GR);fig(0,2.38,z,2.1,{c:0x4f5a50});cho(-1.4,1.4,z-1.4,z+1.4)}
t.bandera(-18.9,9.4,20,3,1.9);palo([-18.95,0,20],[-18.95,10.6,20],.07,0xd9d6cc,.05);red(-18.95,20,.2);
/* edificios alrededor, simplificados */
const edif=(x0,x1,z0,z1,h,c,o={})=>{caja(x0,0,z0,x1,h,z1,c);cho(x0,x1,z0,z1);const f=o.f??-1,n=Math.max(1,Math.floor((h-4)/3.2));const lado=(a,b,fn)=>{const m=Math.max(2,Math.round((b-a)/2.9));for(let i=0;i<n;i++)for(let k=0;k<m;k++)fn(mix(a,b,(k+.5)/m),4.5+i*3.2)};lado(x0,x1,(x,y)=>{const z=f<0?z0:z1;box(x,y,z+f*.03,1.2,1.75,.08,0x5d7078);if(o.b)box(x,y-.2,z+f*.2,1.6,.14,.4,o.b)});if(o.l)lado(z0,z1,(z,y)=>box(o.l>0?x1+.03:x0-.03,y,z,.08,1.75,1.2,0x5d7078));const z=f<0?z0:z1,m=Math.max(2,Math.round((x1-x0)/3.6));for(let k=0;k<m;k++){const x=mix(x0,x1,(k+.5)/m);box(x,.1,z+f*.03,(x1-x0)/m-.7,3,.08,k%2?0x3f4a4e:0x8c7f6c)}box((x0+x1)/2,3.3,z+f*.6,x1-x0,.16,1.3,o.a??0x6d4a3a);box((x0+x1)/2,h,(z0+z1)/2,x1-x0+.6,.35,z1-z0+.6,0xd9cdb6)};
edif(-26,16,50,68,20,0xe3d3b0,{b:0xf3ead6,a:0x8f3d38});edif(-60,-30,50,66,11,0xcdb796);edif(44,62,30,52,13,0xd9c3a0,{l:-1});edif(44,64,-6,26,9,0xc7b7a0,{l:-1});edif(44,66,-40,-9,17,0xb9c0bd,{l:-1});edif(44,64,-76,-43,8,0xcfae8c,{l:-1});
edif(-74,-52,-70,-30,14,0xd3c4a6,{l:1});edif(-74,-54,-26,14,9,0xc9b79a,{l:1});edif(-20,20,-104,-86,12,0xcbb8a0,{f:1});
for(const[x,z,s]of[[-34,-14,3],[-40,-34,8],[-33,-54,12],[-44,8,5],[-34,30,17]])t.gran(x,z,{h:9,r:.32,n:2,s});for(const[x,z]of[[-28,-4],[-28,-26],[-44,-20],[-28,34]])lam(x,z);for(const[x,z,r]of[[-30,-10,0],[-38,-24,1.57],[-30,-40,0],[-40,0,0]])t.banca(x,z,r);
const tipo=(x,z)=>{if(x>27&&x<40)return Math.abs(x-33.5)<.1&&Math.floor(z/2)%2===0?'p':'c';if(z<-76&&z>-84)return'c';if(z>42.5&&z<49)return'd';if(Math.abs(x)<20.8&&z<ZV)return'z';if(z>=ZV&&z<21&&Math.abs(x)<24)return'd';return'a'};
t.tierra([-46,-30,44,44],[-160,-150,150,160],tipo);
t.ronda(60,86,0,-10,(x,z)=>Math.abs(x)>72||z<-108||z>74);t.cerros(0,[[330,26,64,0x8fb3bd,.8],[262,12,38,0x86a98a,1.1],[214,2,14,0x86a765,2.1]]);
return t.arma()}
