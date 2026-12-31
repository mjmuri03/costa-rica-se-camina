// Teatro Nacional de Costa Rica, San José. Largo y ancho de OpenStreetMap (72,7 × 32,2 m); alturas y adornos calculados sobre fotos libres de Wikimedia Commons.
// La fachada mira a +z (oeste). El reparto de adentro es una interpretación a partir de las fotos. Metros.
import {T,taller,DIB,K,azar,mix,tela} from './taller.js';
const P=.6,L1=5.7,F2=6.1,HC=12.2,ORO=0xc99a3a,OR2=0xe0bd68,MB=0xe9e4d8,HI=0x2b2b2a,PI=0xb79b6b,P2=0x9c8156,GR=0x857b6c,EST=0xe4ded0,CRE=0xd9ccb0,NEG=0x2f2a26,RO=0x7c2b2b;
const CAFE=await new T.ImageLoader().loadAsync('./teatronacional-cafe.jpg').catch(()=>null);// versión ilustrada de la «Alegoría del café y el banano», Aleardo Villa, 1897 (dominio público)
// Pintura de la sala: versión ilustrada de «Alegoría a las artes», firmada por R. Fontana en 1897 (dominio público).
const CIELO=await new T.ImageLoader().loadAsync('./teatronacional-cielo.jpg').catch(()=>null);
// Versiones ilustradas de las pinturas del Teatro. Ver README: unas parten de fotos libres y otras son dibujos propios.
const OBRAS=Object.fromEntries(await Promise.all(['ferrario-pintura', 'ferrario-arquitectura', 'ferrario-historia', 'ferrario-musas1', 'ferrario-musas2', 'ferrario-incendio', 'ferrario-parque', 'serra-salon', 'serra-motivo', 'villa-cogedora', 'villa-cargador', 'povedano-comercio', 'povedano-arte', 'povedano-industria', 'bignami-aurora', 'bignami-mediodia', 'bignami-noche', 'fontana-justicia', 'indoni-pastor'].map(async n=>[n,await new T.ImageLoader().loadAsync(`./teatronacional-${n}.jpg`).catch(()=>null)])));
export function construye(){
const marmol=(b,v)=>()=>tela(512,512,(g,W,H)=>{const R=azar(21);g.fillStyle=b;g.fillRect(0,0,W,H);for(let i=0;i<34;i++){g.strokeStyle=v;g.globalAlpha=.16+R()*.4;g.lineWidth=1+R()*7;let x=R()*W,y=R()*H;g.beginPath();g.moveTo(x,y);for(let k=0;k<5;k++){x+=(R()-.35)*70;y+=30+R()*50;g.lineTo(x,y)}g.stroke()}g.globalAlpha=1});
const YS=-3.3,CZ=-30.4;// piso del sótano y centro de la herradura
const hondo=(x,z)=>z>-41.6&&z<-20&&(z>CZ?Math.hypot(x,z-CZ):Math.abs(x))<9.6||x>7.8&&x<14.3&&z>-34.6&&z<-22.8;
const t=taller({terreno:(x,z)=>hondo(x,z)?YS-.25:0,dib:{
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
 tabla:DIB.tablas(['#b98249','#ab7640','#c48f55','#b27c44'],0,4,2,12,'#7a4f28'),
 parq:DIB.tablas(['#a5713f','#96642f','#b07d49'],0,3,1.5,10,'#6d4522'),
  hex:[1.767,1.53,()=>tela(1024,887,(g,W,H)=>{const a=H/9,R=azar(12);g.fillStyle='#b9b4aa';g.fillRect(0,0,W,H);for(let r=-1;r<8;r++)for(let q=-6;q<9;q++){const x=W/6*(q+r/2),y=1.5*a*r;g.fillStyle=(((q-r)%3)+3)%3===0?['#4a4844','#403e3b','#55524d'][Math.floor(((q+r+30)%3))]:['#eae6dd','#e2ddd2','#f0ece3'][Math.floor(((q*2+r+30)%3))];g.beginPath();for(let i=0;i<6;i++){const u=Math.PI/6+i*Math.PI/3;g.lineTo(x+Math.cos(u)*a*.96,y+Math.sin(u)*a*.96)}g.fill()}})],
 fum:DIB.repello('#d9a27e',['rgba(196,132,98,.35)','rgba(236,194,164,.45)'],8),
 caf:DIB.repello('#b9ad68',['rgba(160,148,82,.35)','rgba(214,202,140,.4)'],8),
 per:DIB.repello('#cdc6b6',['rgba(176,168,152,.35)','rgba(232,226,212,.45)'],9),
 ver:DIB.tablas(['#93a077','#9aa77e','#8b9870'],1,3,3,14,'#77855e'),
 ama:DIB.repello('#e6dabb',['rgba(214,196,154,.4)','rgba(246,240,222,.5)'],8),
 ocr:DIB.repello('#c39a5c',['rgba(170,128,70,.35)','rgba(222,186,128,.4)'],9),
 lad:[3.2,2.13,DIB.ladrillo(['#bd8a5e','#b38053','#c99a6d','#a97548','#d0a87c'],'#8c6a4a',0)[2]],
 mad:DIB.tablas(['#8a4d27','#7b4220','#99582e','#733c1c'],0,4,3,15,'#33190c'),
 zin:DIB.zinc('#8f3d38','#74302c')}});
const{en,mueve,box,caja,cil,esf,torno,palo,viga,roca,muro,faldon,gradas,piso,rampa,pisof,ext,hueco,mueveF,forma,cho,red,nivel,put,at,letrero}=t;
const TF0=11.35,texO={},matO=n=>texO[n]??=new T.MeshBasicMaterial({map:OBRAS[n]?tela(OBRAS[n].width,OBRAS[n].height,(c,w,h)=>c.drawImage(OBRAS[n],0,0,w,h),0):nube(3,256,256),color:0xf6f3ec,side:T.DoubleSide});
// pintura en un cielo raso; hacia: lado al que apunta la parte de arriba del cuadro
const techoC=(n,x,y,z,w,h,hacia='+z')=>{const g=new T.PlaneGeometry(w,h);g.rotateX(Math.PI/2);g.rotateY({'+z':0,'+x':Math.PI/2,'-z':Math.PI,'-x':-Math.PI/2}[hacia]);t.G.add(new T.Mesh(at(g,x,y,z),matO(n)))};
const cuadroP=(n,x,y,z,w,h,ry=0,circ)=>{const g=circ?new T.CircleGeometry(w/2,48):new T.PlaneGeometry(w,h);g.rotateY(ry);t.G.add(new T.Mesh(at(g,x,circ?y:y+h/2,z),matO(n)))};
const guia2=(x,y,z,w,h)=>{for(const q of[-1,1]){box(x+q*w/2,y,z,.03,.02,h,OR2,0);box(x,y,z+q*h/2,w,.02,.03,OR2,0)}};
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
const bar2=(a,b,o={})=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),n=Math.max(2,Math.round(A.distanceTo(B)/(o.p??.34)));viga([A.x,A.y+.1,A.z],[B.x,B.y+.1,B.z],.3,.2,NEG);for(let i=0;i<n;i++){const v=A.clone().lerp(B,(i+.5)/n);torno([[.1,0],[.1,.05],[.05,.08],[.05,.12],[.115,.24],[.1,.34],[.045,.5],[.05,.54],[.09,.57],[.09,.62]],v.x,v.y+.2,v.z,i%2?0xdedbd2:0xe9e6dd,9);for(let k=0;k<4;k++){const q=k*1.57+.4;palo([v.x+Math.cos(q)*.1,v.y+.36,v.z+Math.sin(q)*.1],[v.x+Math.cos(q+.9)*.06,v.y+.66,v.z+Math.sin(q+.9)*.06],.012,0xa8a59c,.01,3)}}viga([A.x,A.y+.88,A.z],[B.x,B.y+.88,B.z],.32,.12,0xc99a4f)};
const plinto=(x,y,z,w=.46)=>{box(x,y,z,w,.2,w,NEG);box(x,y+.2,z,w-.04,.62,w-.04,0xe9e4d8);for(const[a,b]of[[w/2-.01,0],[-w/2+.01,0],[0,w/2-.01],[0,-w/2+.01]])box(x+a,y+.28,z+b,a?.03:w-.18,.46,b?.03:w-.18,0xc8704a,0);box(x,y+.82,z,w+.06,.12,w+.06,0xc99a4f)};
const concha=(x,y,z,r,ry,c=0xd9d3c4)=>en(x,y,z,ry,()=>{for(let i=0;i<7;i++){const a=(i-3)*.4;palo([0,-r*.45,.02],[Math.sin(a)*r,Math.cos(a)*r*.75,.1],.03,c,r*.17,6)}esf(0,-r*.45,.05,r*.22,c,[1,1,.8],8)});
const sillon=(x,y,z,ry,c,alto=0)=>en(x,y,z,ry,()=>{const k=alto?1.12:1;for(const a of[-.27,.27])for(const b of[-.24,.24])palo([a,.4,b],[a*1.05,0,b*1.08],.035,ORO,.025,6);box(0,.36,0,.68,.06,.62,ORO);box(0,.42,.01,.62,.1,.56,c);box(0,.52,-.27,.6,.72*k,.08,ORO);box(0,.58,-.235,.48,.58*k,.05,c,0);esf(0,.52+.74*k,-.27,.1,OR2,[1.3,1,.6],8);for(const q of[-1,1]){palo([q*.32,.72,-.24],[q*.33,.7,.2],.03,ORO,.03,6);palo([q*.33,.7,.2],[q*.31,.44,.22],.03,ORO,.03,6);esf(q*.33,.71,.2,.05,OR2)}red(0,0,.3)});
const guia=(x,y,z,w,h,c=ORO,e=.05,d=.05)=>{for(const q of[-1,1]){box(x+q*w/2,y,z,e,h,d,c,0);box(x,y+(q>0?h-e:0),z,w,e,d,c,0)}};
const BR=0x4b3b28,BR2=0x7d6439;
const cand=(x,y,z)=>{torno([[.23,0],[.24,.05],[.17,.09],[.12,.16],[.17,.28],[.2,.4],[.17,.52],[.09,.6],[.13,.66],[.1,.72],[.055,.8],[.05,1.25],[.1,1.32],[.12,1.42],[.05,1.52],[.045,1.78],[.09,1.84],[.03,1.95]],x,y,z,BR,18);for(let i=0;i<6;i++){const a=i*1.047;palo([x+Math.cos(a)*.13,y+.18,z+Math.sin(a)*.13],[x+Math.cos(a)*.2,y+.42,z+Math.sin(a)*.2],.018,BR2,.024,4)}
 for(const[a,h]of[[.5,.86],[3.6,1.02]]){const q=Math.cos(a),w=Math.sin(a),f=(r,u,k=0)=>[x+q*r-w*k,y+h+u,z+w*r+q*k];palo(f(.07,.02),f(.13,.22),.055,BR2,.05,6);esf(...f(.15,.32),.06,BR2,[1,1,1],8);palo(f(.12,.2),f(.05,.38,.09),.022,BR2,.02,4);palo(f(.12,.2),f(.2,.34,-.1),.022,BR2,.02,4);palo(f(.08,.03),f(.15,-.12,.05),.03,BR2,.022,5);palo(f(.08,.03),f(.12,-.14,-.06),.03,BR2,.022,5)}
 for(let i=0;i<8;i++){const a=i*.785,c=Math.cos(a),w=Math.sin(a),r=i%2?.44:.36,h=i%2?1.72:1.6;let p=[x,y+1.45,z];for(let k=1;k<=4;k++){const u=k/4,v=[x+c*r*u,y+1.45+(h-1.45+.12)*Math.sin(u*2.2),z+w*r*u];palo(p,v,.018,i%2?BR2:BR,.016,4);p=v}hoja(0,0,0.001,0,BR2,0);torno([[.0,-.2],[.055,-.15],[.075,-.05],[.05,.03]],p[0],p[1]-.03,p[2],0xfdf6de,9)}
 esf(x,y+2.07,z,.15,0xfffaea,[1,1,1],12);torno([[.07,0],[.09,.04],[.06,.07]],x,y+1.9,z,BR2,9)};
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
caja(-14.2,P-.1,-9.4,14.2,P,-.6,'oct',0);piso(-14,14,-9.4,-.5,P);caja(-13.4,P-.1,-18,13.4,P,-9.4,'hex',0);caja(-1.6,P-.1,-19.3,1.6,P,-18,'hex',0);piso(-13.4,13.4,-18.2,-9.4,P);piso(-1.6,1.6,-19.4,-18,P);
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
 for(const[x,z]of[[-6.6,-1.2],[8.4,-2.6]]){urna(x,P,z,NEG,1.3);red(x,z,.4);roca(x,P+1.35,z,.55,.7,.55,K.vo,x>0?2:5,2)}
 // paredes laterales con puerta de frontón dorado
 for(const s of[-1,1]){en(s*9,0,-4.9,-s*Math.PI/2,()=>{muro(-4.3,4.3,P,TB+.2,.4,'pom',[{x:0,y:P,w:1.7,h:3.0,k:'rect',m:0,pasa:1}],{m:0});for(const q of[-1,1]){box(q*1.05,P,.22,.36,3.2,.14,0xb8a487);box(q*1.05,P,.3,.1,3.1,.05,ORO,0)}box(0,P+3.15,.24,2.6,.3,.2,0xb8a487);for(const q of[-1,1])viga([q*1.35,P+3.5,.28],[q*.32,P+4.0,.28],.3,.16,0xc9b797);ramo(0,P+3.5,.62,OR2,.4);if(s>0)for(const q of[-1,1])en(q*.84,P,-.2,q*1.5,()=>{box(-q*.4,0,0,.8,3,.07,0xa8926f);box(-q*.4,1.2,.03,.5,1.55,.05,0x4b473e)});})}});
/* zócalo de mármol gris, pilastras de capitel oscuro, frontones con cartela, tercera figura y cordones (según el video) */
bajo(()=>{const zo=(a,b)=>{box((a+b)/2,P,.05,b-a,.16,.1,NEG);box((a+b)/2,P+.16,.03,b-a,1.05,.06,'mar',0);box((a+b)/2,P+1.21,.06,b-a,.1,.12,0x5b5348)},pi=x=>{box(x,P,.1,.5,.2,.18,NEG);box(x,P+.2,.08,.42,3.75,.14,'mar');box(x,P+3.95,.1,.56,.1,.2,0x3a2c22);box(x,P+4.05,.12,.44,.3,.22,0x3a2c22);for(const q of[-1,1]){const g=new T.CylinderGeometry(.1,.1,.2,10);g.rotateX(Math.PI/2);put(at(g,x+q*.22,P+4.22,.16),0x3a2c22)}box(x,P+4.35,.12,.62,.1,.26,0x3a2c22)};
 en(0,0,zb+.2,0,()=>{for(const[a,b]of[[-8.95,-6.15],[-3.05,-1.55],[1.55,3.05],[6.15,8.95]])zo(a,b);for(const x of[-6.75,-2.3,2.3,6.75])pi(x)});
 for(const s of[-1,1])en(s*8.79,0,-4.9,-s*Math.PI/2,()=>{zo(-4.25,-1.3);zo(1.3,4.25);for(const x of[-2.6,2.6])pi(x);
  // frontón: volutas, mascarón y gotas doradas
  for(const q of[-1,1]){const g=new T.TorusGeometry(.13,.05,6,16);put(at(g,q*.3,P+4.02,.36),0xc9b797);esf(q*.3,P+4.02,.4,.07,OR2,[1,1,.6],7);hoja(q*1.05,P+3.05,.7,Math.PI,OR2,.33);hoja(q*1.05,P+2.85,.5,Math.PI,ORO,.35);esf(q*1.05,P+3.0,.36,.1,OR2,[1,1,.6],8);for(let i=0;i<12;i++)box(q*(1.38-i*.09),P+3.42+i*.042,.4,.05,.05,.04,ORO,0)}
  box(0,P+3.45,.36,.34,.75,.14,0xc9b797);esf(0,P+3.95,.45,.15,OR2,[.9,1.1,.7],10);for(let i=0;i<7;i++)hoja(0,P+3.95,.3,(i-3)*.5,i%2?ORO:OR2,.42);hoja(0,P+3.8,.5,Math.PI,ORO,.45);for(let i=0;i<14;i++)box(-.91+i*.14,P+3.24,.35,.07,.09,.04,OR2,0)});
 // figura con el brazo en alto, junto a la puerta de la izquierda
 {const x=-8.05,z=-7.75;box(x,P,z,.95,.3,.95,NEG);box(x,P+.3,z,.82,.6,.82,MB);box(x,P+.9,z,.92,.1,.92,0xb9b2a4);en(x,P+1.0,z,.9,()=>fig(0,0,0,2.05,{b:[[[.34,1.52,.05],[.12,1.74,.1]],[[-.3,1.12,.14],[-.2,1.3,.34]]]}));cho(x-.48,x+.48,z-.48,z+.48)}
 const po=(a,b)=>{for(const[x,z]of[a,b]){torno([[.17,0],[.17,.04],[.05,.09],[.03,.14],[.03,.9],[.06,.95],[.07,1.02],[0,1.08]],x,P,z,ORO,12);red(x,z,.12)}let p=[a[0],P+.92,a[1]];for(let i=1;i<=10;i++){const u=i/10,v=[mix(a[0],b[0],u),P+.92-.32*Math.sin(u*3.14),mix(a[1],b[1],u)];palo(p,v,.028,0x7c2328,.028,6);p=v}cho(Math.min(a[0],b[0])-.04,Math.max(a[0],b[0])+.04,Math.min(a[1],b[1]),Math.max(a[1],b[1]))};po([-7.2,-8.3],[-7.2,-7.0]);po([7.1,-8.4],[7.1,-6.9]);
 // monograma y roleos blancos en el vidrio sobre cada puerta
 for(const[i,x]of[-4.6,0,4.6].entries())letrero('roleo',x,P+3.78,zb+.075,2.1,.54,(g,W,H)=>{g.fillStyle='#33332f';g.fillRect(0,0,W,H);g.strokeStyle='#ece7da';g.fillStyle='#ece7da';g.lineCap='round';for(const s of[-1,1])for(let k=0;k<4;k++){const X=W/2+s*(W*.12+k*W*.095),r=H*(.27-k*.035),d=k%2?1:-1;g.lineWidth=9;g.beginPath();for(let a=0;a<5.2;a+=.2){const q=r*(1-a/6.5);g.lineTo(X+Math.cos(a*s*d+1.57*d)*q,H*.5+Math.sin(a*s*d+1.57*d)*q)}g.stroke();for(let j=0;j<5;j++){g.save();g.translate(X+s*W*.04,H*(.5+d*.22));g.rotate(j*1.25+k);g.beginPath();g.ellipse(H*.08,0,H*.09,H*.035,0,0,7);g.fill();g.restore()}}g.font=`700 ${H*.62}px Georgia`;g.textAlign='center';g.textBaseline='middle';g.lineWidth=10;g.beginPath();g.arc(W/2,H/2,H*.42,0,7);g.stroke();g.fillText('T',W/2-H*.06,H*.52);g.fillText('N',W/2+H*.08,H*.54)})});
/* cafetería: paredes amarillo oliva, cortina recogida, cuadritos y busto junto a la ventana (según el video) */
for(const s of[-1,1])en(s*13.86,0,-6.8,s*Math.PI/2,()=>muro(-6.15,6.15,P,TB+.2,.05,s<0?'caf':'cre',[-3.6,0,3.6].map(x=>({x,y:1.75,w:1.35,h:2.7,k:'rect',m:0})),{sin:1,m:0}));
bajo(()=>{const X=-13.8;caja(-13.9,P,-9.05,-9.2,TB+.2,-8.97,'caf',0);caja(-9.28,P,-9.1,-9.22,TB+.2,-5.95,'caf',0);caja(-9.28,P,-3.85,-9.22,TB+.2,-.6,'caf',0);caja(-9.28,P+3.1,-5.95,-9.22,TB+.2,-3.85,'caf',0);
 for(const z of[-3.2,-6.8]){for(const q of[-1,1])box(X+.05,1.55,z+q*.78,.12,3.1,.2,0xf0ead8);box(X+.05,4.45,z,.14,.2,1.9,0xf0ead8);for(const q of[-1,1]){const g=new T.CircleGeometry(.62,16,q>0?0:Math.PI/2,Math.PI/2);g.rotateY(Math.PI/2);put(at(g,X+.2,4.5,z),0x2f3d33,0);viga([X+.2,4.5,z+q*.62],[X+.2,3.1,z+q*.74],.06,.22,0x2f3d33,0)}}
 box(-13.45,P,-3.2,.42,1.05,.42,MB);torno([[.2,0],[.12,.08],[.2,.2],[.26,.4],[.2,.52],[.07,.58],[.07,.66],[0,.66]],-13.45,P+1.05,-3.2,EST,14);esf(-13.45,P+1.84,-3.2,.13,EST,[.9,1.15,1],12);esf(-13.5,P+1.9,-3.2,.14,EST,[1,.9,1.05],10);cho(-13.7,-13.2,-3.45,-2.95);
 for(const[x,c]of[[-12.6,0x8a5a3c],[-11.4,0x5f7a4c],[-10.3,0x7a4a4c]]){box(x,2.6,-8.95,.62,.46,.05,NEG);box(x,2.67,-8.92,.46,.32,.03,c,0)}});
// umbrales de mármol en las puertas
for(const x of[-4.6,0,4.6])box(x,P,zb,2.2,.014,.56,'mar',0);for(const s of[-1,1])box(s*9,P,-4.9,.5,.014,1.7,'mar',0);for(const x of[-3.9,0,3.9])box(x,P,zc-.3,2.1,.014,.64,'mar',0);
// cielo con vigas y molduras
caja(-9,TB+.2,-9.4,9,TB+.3,-.3,'oli',0);caja(-14.2,TB+.2,-9.4,-9,TB+.3,-.6,'cre',0);caja(9,TB+.2,-9.4,14.2,TB+.3,-.6,'cre',0);for(const x of[-8.7,-6.6,-2.3,2.3,6.6,8.7])caja(x-.22,TB-.18,-9,x+.22,TB+.2,-.3,0x6d6646);for(const z of[-8.8,-4.9,-.75])caja(-8.9,TB-.18,z-.22,8.9,TB+.2,z+.22,0x6d6646);
for(const[a,b]of[[-6.38,-2.52],[-2.08,2.08],[2.52,6.38]])for(const[c,d]of[[-8.58,-5.12],[-4.68,-.97]]){for(const z of[c,d])box((a+b)/2,TB+.02,z,b-a,.12,.12,EST,0);for(const x of[a,b])box(x,TB+.02,(c+d)/2,.12,.12,d-c,EST,0);caja(a+.6,TB+.17,c+.55,b-.6,TB+.21,d-.55,0x8d8f6d,0);const x=(a+b)/2,z=(c+d)/2;palo([x,TB+.2,z],[x,TB-.25,z],.04,ORO);for(let i=0;i<3;i++)esf(x+Math.cos(i*2.1)*.24,TB-.3,z+Math.sin(i*2.1)*.24,.12,0xfff3cf)}
/* cafetería, a la izquierda */
bajo(()=>{box(-12.9,P,-8.0,2.2,1.1,.7,0x5b3524);box(-12.9,P+1.1,-8.0,2.4,.08,.85,MB);cho(-14,-11.7,-8.5,-7.6);for(const[x,z]of[[-12.6,-2.4],[-12.6,-4.6],[-10.4,-2.4]]){cil(x,P,z,.28,.05,NEG);cil(x,P,z,.04,.74,NEG,.04,8,0);cil(x,P+.74,z,.42,.05,MB,.42,18);red(x,z,.5);for(const s of[-1,1])en(x+s*.75,P,z,s*-Math.PI/2,()=>{box(0,.44,0,.42,.05,.42,0x5b3524);for(const a of[-.18,.18])for(const b of[-.18,.18])box(a,0,b,.04,.44,.04,NEG,0);box(0,.5,-.2,.42,.5,.04,0x5b3524)})}for(let i=0;i<3;i++)esf(-13.6+i*.5,P+1.35,-8.0,.14,[0xc8553a,0xe0b24f,0x8a5a3c][i],[1,.7,1],8)});
/* ---- vestíbulo de la escalinata: hueco abierto al centro, galerías a los lados. Según el tour 360° de Pablo Méndez (2019) ---- */
const YL=3.3,ZF=-18,X0=6.4,X1=10.4,XW=3.5,MA=0xe9e3d3,VO=0x4a5a3c;// descanso, fondo, arranque y fin de los tramos, borde del hueco
bajo(()=>{for(const s of[-1,1]){en(s*13.3,0,-14.3,-s*Math.PI/2,()=>muro(-5,5,P,YL-.02,.3,'ama',[],{m:0}));
 nivel(-1,2.2,()=>{caja(s>0?X1:-13.2,P,-17.85,s>0?13.2:-X1,YL-.25,-9.5,'ama');cho(s*X1+s*.1,s*13.2,-17.85,-9.4);cho(s*(X0+.9),s*X1,-13.15,-13.05);cho(s*(X0+.9),s*X1,-10.05,-9.95);cho(s*X0-.15,s*X0+.15,-17.9,-13.0)});
 en(0,0,ZF,0,()=>muro(s>0?1.3:-13.4,s>0?13.4:-1.3,P,F2-.3,.3,'ama',[{x:s*4.75,y:P,w:1.5,h:2.75,k:'rect',m:0,...(s>0?{pasa:1}:{f:0xb39a72})}],{m:0}))}
 caja(-1.3,P+3.2,ZF-.15,1.3,F2-.3,ZF+.15,'ama');
 // portal de mármol con dintel celeste y adornos dorados
 for(const s of[-1,1]){box(s*1.55,P,ZF+.27,.5,3.25,.26,0xf1eee6);box(s*1.55,P,ZF+.3,.58,.3,.34,0xd9b98a);box(s*1.36,P,ZF+.42,.06,3.2,.04,0xc9c4b8,0);for(let i=0;i<4;i++)ramo(s*1.2,P+2.05+i*.26,.2,i%2?ORO:OR2,ZF+.24)}
 {const f=new T.Shape();f.moveTo(-1.85,0);f.lineTo(-1.3,0);f.quadraticCurveTo(-1.2,.95,0,1.0);f.quadraticCurveTo(1.2,.95,1.3,0);f.lineTo(1.85,0);f.lineTo(1.85,.55);f.quadraticCurveTo(1.4,.65,1.25,1.15);f.quadraticCurveTo(.6,1.42,0,1.42);f.quadraticCurveTo(-.6,1.42,-1.25,1.15);f.quadraticCurveTo(-1.4,.65,-1.85,.55);f.closePath();ext(f,.28,0,P+3.2,ZF+.14,0xf1eee6)}
 box(0,P+3.12,ZF+.2,2.6,.42,.16,0xbccad0);for(const s of[-1,0,1])ramo(s*.8,P+3.24,.22,s?ORO:OR2,ZF+.3);ramo(0,P+3.7,.42,OR2,ZF+.24);for(const s of[-1,1]){ramo(s*.45,P+3.68,.3,ORO,ZF+.24)}
 // cortinas vino recogidas
 for(const s of[-1,1]){const g=new T.PlaneGeometry(.75,3.1,14,8),p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i)/3.1+.5,k=1-.55*Math.exp(-((y-.42)**2)/.05);p.setZ(i,Math.sin(p.getX(i)*28)*.05);p.setX(i,s*(1.45-(.375+p.getX(i))*k))}g.computeVertexNormals();put(at(g,0,P+1.55,ZF-.45),0x7c2328,0)}box(0,P+3.0,ZF-.45,3,.16,.1,ORO,0);
 // puertas de los lados, con guardamalletas bordadas
 for(const s of[-1,1]){const x=s*4.75;for(const q of[-1,1])box(x+q*.86,P,ZF+.2,.2,2.95,.14,0xf4f0e4);box(x,P+2.75,ZF+.2,1.92,.22,.16,0xf4f0e4);box(x,P+2.45,ZF+.17,1.5,.3,.05,0x8a6238);for(const q of[-1,1])box(x+q*.63,P+2.0,ZF+.17,.24,.5,.05,0x8a6238);for(let i=0;i<5;i++)ramo(x+(i-2)*.27,P+2.5,.15,0xefe2bd,ZF+.21);for(const q of[-1,1])ramo(x+q*.63,P+2.08,.14,0xefe2bd,ZF+.21)}
 letrero('sotano',3.62,P+1.75,ZF+.17,.5,.3,(g,W,H)=>{g.fillStyle='#3a3029';g.fillRect(0,0,W,H);g.strokeStyle='#d6aa55';g.lineWidth=16;g.strokeRect(22,22,W-44,H-44);g.fillStyle='#f3e6c4';g.font=`600 ${H*.34}px Georgia`;g.textAlign='center';g.textBaseline='middle';g.fillText('Sótano →',W/2,H*.52)});
 // figuras con antorcha a los lados del portal y al pie de los tramos
 const luz=(x,z,s,y=P+.35)=>{fig(x,y,z,1.95,{c:MA,b:[[[s*.34,1.2,.12],[s*.42,1.34,.2]],[[-s*.3,1.05,.08],[-s*.1,.95,.22]]]});palo([x+s*.42,y+.5,z+.24],[x+s*.5,y+2.05,z+.24],.03,0x4a3a2c,.035);torno([[.03,0],[.1,.1],[.12,.14]],x+s*.5,y+2.02,z+.24,ORO,9);esf(x+s*.5,y+2.27,z+.24,.13,0xfff6d6)};
 for(const s of[-1,1]){box(s*2.62,P,ZF+.62,.75,.35,.75,MB);luz(s*2.62,ZF+.62,-s);cho(s*2.25,s*3.0,ZF+.2,ZF+1.0);
  // jarrones con plantas junto a la entrada
  const x=s*2.35,z=-10.0;box(x,P,z,.78,.22,.78,NEG);box(x,P+.22,z,.64,.85,.64,MB);box(x,P+1.07,z,.76,.1,.76,NEG);torno([[.2,0],[.12,.08],[.1,.22],[.3,.36],[.42,.6],[.4,.66],[.3,.62]],x,P+1.17,z,0xb99b68,16);for(let k=0;k<9;k++){const a=k*.7,q=.35+(k%3)*.14;palo([x,P+1.75,z],[x+Math.cos(a)*q,P+2.05+(k%2)*.22,z+Math.sin(a)*q],.05,k%2?K.vo:0x4f7a45,.012,4)}cho(x-.4,x+.4,z-.4,z+.4);
  // jardinera bajo el segundo tramo
  bar2([s*X0,P,-13.25],[s*X0,P,-17.8]);plinto(s*X0,P,-13.3,.6);luz(s*X0,-13.3,s,P+.94);for(let k=0;k<5;k++)roca(s*(X0+1.1+(k%2)*.9),P+.35,-13.9-k*.8,.42,.5,.42,k%2?K.vo:0x4f7a45,k+3,1)}
 // puerta principal por dentro: portal de mármol y concha
 for(const s of[-1,1]){box(s*1.42,P,zb-.3,.42,3.9,.2,0xf1eee6);box(s*1.42,P,zb-.33,.5,.3,.26,0xd9b98a)}box(0,P+3.75,zb-.3,3.3,.5,.22,0xf1eee6);concha(0,P+4.5,zb-.3,.5,Math.PI);ramo(0,P+4.0,.3,OR2,zb-.43)});
for(const s of[-1,1]){const x0=s*X0,x1=s*X1,A=Math.min(x0,x1),B=Math.max(x0,x1),w=X1-X0;
 // primer tramo, sube hacia afuera, con alfombra vino
 gradas(17,x0,x1,-13.0,-10.1,YL,P,'x',MB,P);pisof(A,B,-13.0,-10.1,x=>mix(P,YL,(x-x0)/(x1-x0)));
 for(let i=0;i<17;i++){const k=(i+.5)/17,y=P+(YL-P)*(i+1)/18;box(mix(x0,x1,k),y,-11.55,w/17,.02,1.5,RO,0);for(const z of[-12.88,-10.22])box(mix(x0,x1,k),y,z,w/17,.03,.24,NEG,0)}
 // descanso
 caja(s>0?X1:-13.62,YL-.25,-17.95,s>0?13.62:-X1,YL,-9.4,'hex');piso(Math.min(s*X1,s*13.6),Math.max(s*X1,s*13.6),-17.9,-9.4,YL);box(s*(X1+.75),YL,-14.3,1.5,.015,6.6,RO,0);
 // segundo tramo, vuelve hacia la galería, con cielo verde por debajo
 for(let i=0;i<17;i++){const k=(i+.5)/17,y=YL+(F2-YL)*(i+1)/18;box(mix(x1,x0,k),y-.3,-16.55,w/17+.02,.3,2.4,MB);box(mix(x1,x0,k),y,-16.55,w/17,.02,1.4,RO,0)}pisof(A,B,-17.75,-15.35,x=>mix(YL,F2,(x-x1)/(x0-x1)));
 {const a=[x1,YL-.42,-16.55],b=[x0,F2-.42,-16.55],n=b.map((v,i)=>v-a[i]),L=Math.hypot(...n),q=(u,z,d=0)=>[a[0]+n[0]*u,a[1]+n[1]*u-d,z];viga(a,b,2.5,.08,VO);viga(q(.05,-16.55,.06),q(.95,-16.55,.06),2.0,.03,0x93a077,0);for(const z of[-17.55,-15.55])viga(q(.05,z,.09),q(.95,z,.09),.07,.05,OR2,0);for(const u of[.05,.95])viga(q(u,-17.55,.09),q(u,-15.55,.09),.07,.05,OR2,0)}
 // barandas y candelabros
 bar2([x0,P+.12,-13.1],[x1,YL,-13.1]);bar2([x0,P+.12,-10.0],[x1,YL,-10.0]);bar2([x1,YL,-15.25],[x0,F2,-15.25]);bar2([x1,YL,-13.2],[x1,YL,-15.2]);bar2([x0,F2,-9.6],[x0,F2,-15.2]);
 nivel(P-.4,YL+.6,()=>{cho(A,B,-13.2,-13.05);cho(A,B,-10.05,-9.85)});nivel(YL-.6,F2+.9,()=>cho(A,B,-15.35,-15.15));nivel(YL-.3,YL+.4,()=>cho(x1-.12,x1+.12,-15.25,-13.1));nivel(F2-.3,30,()=>cho(x0-.12,x0+.12,-15.2,-9.4));
 plinto(x1,YL,-13.1);plinto(x1,YL,-15.25);plinto(x0,F2,-15.25);cand(x1,YL+.94,-13.1);cand(x0,F2+.94,-15.25);
 /* galería y borde del hueco */
 const g0=Math.min(s*XW,x0),g1=Math.max(s*XW,x0);caja(g0,F2-.3,ZF,g1,F2,-9.4,'dam');piso(g0,g1,ZF-.1,-9.1,F2);
 box(s*(XW+.13),F2-.72,-13.7,.3,.72,8.5,MA);box(s*(XW-.05),F2-.78,-13.7,.16,.12,8.5,0xf4f0e6);box(s*(XW-.06),F2-.1,-13.7,.2,.14,8.5,0xf4f0e6);
 for(let i=0;i<14;i++){const z=-9.85-i*.592;if(Math.abs(z+13.7)<.34)continue;const c=new T.CylinderGeometry(.17,.17,.06,16);c.rotateZ(Math.PI/2);put(at(c,s*(XW-.04),F2-.4,z),0xd3c9b4);esf(s*(XW-.08),F2-.4,z,.09,0xc4b79c,[.5,1,1],8)}
 concha(s*(XW-.1),F2-.36,-13.7,.42,-s*Math.PI/2);
 bar2([s*(XW+.12),F2,-9.45],[s*(XW+.12),F2,-13.45]);bar2([s*(XW+.12),F2,-13.95],[s*(XW+.12),F2,-17.8]);plinto(s*(XW+.12),F2,-13.7,.5);cand(s*(XW+.12),F2+.94,-13.7);nivel(F2-.3,30,()=>cho(s*(XW-.1),s*(XW+.3),ZF,-9.2));
 // cielo verde de tablillas con moldura dorada, rosetón y bombillo
 {const x=(s*(XW+.28)+x0)/2,W=X0-XW-.28,y=F2-.34;box(x,y,-13.7,W,.04,8.5,VO,0);box(x,y-.03,-13.7,W-.5,.03,7.9,'ver',0);for(const q of[-1,1]){box(x+q*(W/2-.27),y-.08,-13.7,.09,.08,7.9,OR2,0);box(x,y-.08,-13.7+q*3.95,W-.5,.08,.09,OR2,0)}
  for(const z of[-11.6,-15.8])mueve(new T.Matrix4().makeRotationX(Math.PI/2).setPosition(x,y-.05,z),()=>{for(let i=0;i<10;i++)hoja(0,0,.42,i*.628,i%2?ORO:OR2,.03);for(const q of[-1,1])for(let k=0;k<3;k++)hoja(0,q*(.5+k*.26),.32,(k%2?.4:-.4)+(q<0?Math.PI:0),k%2?OR2:ORO,.03)});for(const z of[-11.6,-15.8])esf(x,y-.2,z,.14,0xfff8e0)}
 caja(s>0?X0:-13.4,TB-.1,-9.47,s>0?13.4:-X0,F2+.12,-9.4,'ama',0)}
// la pared de la entrada, vista desde la escalinata, va en crema
en(0,0,zb-.235,0,()=>{muro(-13.3,13.3,P,F2-.02,.05,'ama',[-4.6,0,4.6].map(x=>({x,y:P,w:2.2,h:3.7,k:'rect',m:0})),{sin:1,m:0});muro(-13.3,13.3,F2-.02,11.35,.05,'ama',[-4.95,0,4.95].map(x=>({x,y:F2,w:1.9,h:3.6,k:'medio',m:0})),{sin:1,m:0})});
for(const x of[-4.6,4.6]){for(const q of[-1,1])box(x+q*1.3,P,zb-.3,.4,4.1,.1,0xf1eee6);box(x,P+3.75,zb-.3,3.0,.4,.12,0xf1eee6);ramo(x,P+3.82,.3,OR2,zb-.38)}
/* ---- nichos curvos de los descansos: tres paños, media cúpula y óvalos con flores y frutas (según video de Jonathan Soto, 2025) ---- */
{const XA=10.6,A=2.95,B=4.2,ZA=-13.7,Y0=YL,Y1=YL+5.2,HD=2.62,CB=0xe8dcb8,GP='per',N0=(th)=>{const v=new T.Vector3(-Math.cos(th)/A,0,-Math.sin(th)/B);return v.normalize()};
 const bode=(id,k)=>{t.D[id]??=[1,1,()=>tela(420,520,(g,W,H)=>{const R=azar(k*37+5),el=(x,y,a,b,c,r=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x*W,y*H,a*W,b*H,r,0,7);g.fill()},ho=(x,y,l,a,c)=>{g.save();g.translate(x*W,y*H);g.rotate(a);g.fillStyle=c;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*W*.3,-l*W*.5,0,-l*W);g.quadraticCurveTo(-l*W*.3,-l*W*.5,0,0);g.fill();g.restore()};const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#5d6656');q.addColorStop(1,'#3c4237');g.fillStyle=q;g.fillRect(0,0,W,H);
  // 0 y 2 y 3 y 5: flores; 1: frutas con rama de café; 4: bodegón. Dibujos nuevos sobre los temas de Paolo Serra
  if(k===1){for(let i=0;i<9;i++)ho(.62,.46,.42,(i-4)*.38,['#5f7f4a','#4c6b3d','#76945a'][i%3]);for(let i=0;i<14;i++)el(.5+(i%5)*.07-.02*(i%2),.3+Math.floor(i/5)*.07,.02,.018,i%3?'#b5382f':'#8f2a26');g.fillStyle='#8a7456';g.fillRect(0,.78*H,W,H*.22);el(.36,.64,.2,.12,'#d9a441',-.3);el(.38,.63,.155,.085,'#e8823a',-.3);el(.39,.63,.09,.035,'#3f2f28',-.3);for(const[x,y]of[[.62,.7],[.74,.72],[.5,.75],[.84,.75]])el(x,y,.075,.06,['#e0a03a','#d98c2e','#e6b04c'][Math.floor(x*9)%3]);el(.2,.77,.1,.05,'#b5543a')}
  else if(k===4){for(let i=0;i<11;i++)ho(.46,.44,.4,(i-5)*.27,['#5f7f4a','#4c6b3d','#76945a'][i%3]);g.fillStyle='#7a5a42';g.fillRect(0,.76*H,W,H*.24);for(const[x,y,r]of[[.4,.56,-.1],[.62,.6,.9]]){el(x,y,.12,.16,'#c98f3a',r);for(let i=0;i<16;i++)el(x+(i%4-1.5)*.045,y+(Math.floor(i/4)-1.5)*.065,.014,.012,'#8a5a24');for(let i=0;i<5;i++)ho(x+(r>.5?.1:0),y-(r>.5?.08:.15),.14,(i-2)*.4+r,'#6f8f55')}for(const[x,y,c]of[[.24,.7,'#d9a03a'],[.34,.76,'#c9822e'],[.5,.77,'#dcae52'],[.66,.77,'#b9662e'],[.78,.72,'#d99a3a'],[.86,.77,'#a8783a']])el(x,y,.085,.055,c,.2)}
  else{const F={0:['#d8584a','#f0e4d0','#c23f45','#f6f1e2'],2:['#f1ead8','#ece4f0','#dcd2e4','#f6f1e2'],3:['#f4f0e0','#dfe6c8','#f6f1e2','#c9d6a8'],5:['#f0d886','#f6f1e2','#e6c050','#f4e6b8']}[k],n={0:26,2:22,3:34,5:26}[k],m={0:12,2:15,3:7,5:15}[k];for(let i=0;i<n;i++)ho(.5+(R()-.5)*.26,.52+(R()-.5)*.28,(k===3?.34:.26)+R()*.14,k===3?(R()-.5)*3.4:R()*6.28,['#6f8f55','#54753f','#8aa268'][i%3]);for(let i=0;i<m;i++){const x=.5+(R()-.5)*.52,y=.46+(R()-.5)*.46,r=(k===2?.03:.045)+R()*.04,c=F[i%4];if(k===3||k===2)for(let j=0;j<7;j++){g.save();g.translate(x*W,y*H);g.rotate(j*.9);g.fillStyle=c;g.beginPath();g.ellipse(0,-r*W*1.1,r*W*.34,r*W*1.1,0,0,7);g.fill();g.restore()}else for(let j=0;j<6;j++)el(x+Math.cos(j*1.05)*r*.8,y+Math.sin(j*1.05)*r*.7,r*.62,r*.5,c);el(x,y,r*.35,r*.3,'#d9a63f')}}
 },0)]};
 for(let k=0;k<6;k++)bode('bod'+k,k);
 for(const s of[-1,1]){
  const p=(th,ph=0,o=0)=>{const c=Math.cos(ph),n=N0(th);return[s*(XA+A*Math.cos(th)*c+n.x*o*c),0,ZA+B*Math.sin(th)*c+n.z*o*c]};
  const mal=(f,u,v,id)=>{const q=[],w=[],ix=[];for(let j=0;j<=v;j++)for(let i=0;i<=u;i++){q.push(...f(i/u,j/v));w.push(i/u*3,j/v*1.5)}for(let j=0;j<v;j++)for(let i=0;i<u;i++){const a=j*(u+1)+i;ix.push(a,a+1,a+u+1,a+1,a+u+2,a+u+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(q,3));g.setAttribute('uv',new T.Float32BufferAttribute(w,2));g.setIndex(ix);g.computeVertexNormals();typeof id==='string'?t.pone(g,id,0):put(g,id,0)};
  const TH=(u)=>mix(-Math.PI/2,Math.PI/2,u);
  mal((u,v)=>{const q=p(TH(u));q[1]=mix(Y0,Y1,v);return q},48,1,GP);
  mal((u,v)=>{const f=v*Math.PI/2,q=p(TH(u),f);q[1]=Y1+HD*Math.sin(f);return q},48,14,GP);
  // cinta horizontal o vertical pegada a la curva
  const cinta=(y,h,e,c,a=-Math.PI/2,b=Math.PI/2,n=30)=>{for(let i=0;i<n;i++){const q=p(mix(a,b,i/n),0,e/2),r=p(mix(a,b,(i+1)/n),0,e/2);q[1]=r[1]=y+h/2;viga(q,r,e,h,c,0)}};
  cinta(Y0,.2,.1,NEG);cinta(Y0+.2,.75,.05,'mar'===0?0:0xe3ddd0);cinta(Y0+.95,.09,.14,0xc99a4f);
  cinta(Y1-.16,.12,.12,ORO);cinta(Y1-.04,.2,.22,CB);cinta(Y1+.16,.07,.3,CB);{const n=46;for(let i=0;i<n;i++){const q=p(mix(-1.5,1.5,i/(n-1)),0,.24);esf(q[0],Y1+.05,q[2],.045,OR2,[1,1,1],5)}}
  // marco local: z mira hacia el centro del descanso
  const enP=(th,u,y,f,o=.04)=>{const L=Math.hypot(A*Math.sin(th),B*Math.cos(th)),T1=th+u*s*-1/L,q=p(T1,0,o),n=N0(T1);en(q[0],y,q[2],Math.atan2(s*n.x,n.z),f)};
  // pilastras entre los paños
  for(const th of[-1.42,-.56,.56,1.42])enP(th,0,Y0,()=>{box(0,1.04,.03,.44,3.95,.09,CB);for(const q of[-1,1])box(q*.16,1.2,.09,.03,3.0,.03,ORO,0);const g=new T.CylinderGeometry(.13,.13,.04,14);g.rotateX(Math.PI/2);put(at(g,0,2.45,.1),OR2,0);esf(0,2.45,.13,.06,ORO,[1,1,.6],7);box(0,4.2,.05,.52,.12,.14,CB);ramo(0,4.4,.42,OR2,.12);ramo(0,1.22,.3,ORO,.1)});
  for(const[k,th,w]of (s>0?[[3,-.99,1.62],[4,0,2.9],[5,.99,1.62]]:[[2,-.99,1.62],[1,0,2.9],[0,.99,1.62]])){
   for(const q of[-1,1])enP(th,q*w/2,Y0,()=>{box(0,1.2,.02,.05,3.65,.05,OR2,0)},.02);
   {const L=Math.hypot(A*Math.sin(th),B*Math.cos(th)),d=w/2/L;cinta(Y0+1.18,.05,.05,OR2,th-d,th+d,6);cinta(Y0+4.82,.05,.05,OR2,th-d,th+d,6)}
   // florero con follaje dorado, abajo
   enP(th,0,Y0,()=>{torno([[.05,0],[.07,.1],[.04,.2],[.11,.38],[.17,.55],[.12,.57]],0,1.62,.1,OR2,10);for(let i=0;i<7;i++)esf((i-3)*.06,2.25+.05*((i*3)%4),.1,.06,i%2?0xe6dcc4:0xd2c4a6,[1,1,.7],6);
    for(const q of[-1,1]){let a=[0,1.62,.05];for(let i=1;i<=6;i++){const u=i/6,b=[q*(.62*u),1.62-.2*Math.sin(u*3.1)+.42*u*u,.05];palo(a,b,.02,ORO,.018,4);a=b}for(let i=0;i<4;i++)hoja(q*(.2+i*.14),1.55+.1*i,.24,-q*(.5+.25*i),i%2?ORO:OR2,.07);hoja(q*.6,1.82,.3,-q*.2,OR2,.07);hoja(q*.18,1.42,.34,q*2.0+(q<0?0:0),ORO,.07);hoja(q*.18,1.42,.3,-q*1.7,OR2,.08)}
    // trofeo de instrumentos con lazos
    esf(0,2.98,.08,.15,0x7a4a30,[.8,1.15,.5],9);esf(0,3.14,.08,.1,0x8a583a,[.85,1,.5],8);palo([0,3.1,.14],[.05,3.5,.14],.018,0x4a2e20);const g=new T.TorusGeometry(.15,.022,5,16);put(at(g,-.16,3.05,.06),ORO,0);palo([-.24,2.78,.1],[.24,3.36,.1],.02,OR2);palo([.24,2.78,.1],[-.24,3.36,.1],.02,ORO);for(const q of[-1,1]){hoja(q*.06,2.76,.26,-q*1.9,OR2,.08);hoja(q*.05,3.42,.24,-q*1.3,OR2,.08)}});
   // guirnaldas de flores claras
   for(const q of[-1,1])for(let i=0;i<9;i++){const u=i/8;enP(th,q*(.22+u*(w/2-.42)),Y0+2.72-.34*Math.sin(u*3.0)+.5*u,()=>esf(0,0,.05,.055+.02*((i*2)%3),i%3?0xdcd0b4:0xc9b48e,[1,1,.6],6))}
   for(const q of[-1,1])enP(th,q*(w/2-.17),Y0+2.6,()=>{hoja(0,0,.42,0,OR2,.05);hoja(0,.05,.3,q*.8,ORO,.06);hoja(0,.05,.3,-q*.8,ORO,.06)});
   // óvalo pintado, con lazo, copa de flores y conchas
   enP(th,0,Y0+3.98,()=>mueve(new T.Matrix4().makeScale(1.16,1.16,1),()=>{const g=new T.CircleGeometry(1,32),u=g.attributes.uv,pp=g.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,pp.getX(i)/2+.5,pp.getY(i)/2+.5);g.scale(.42,.5,1);t.pone(at(g,0,0,.07),'bod'+k,0);for(const[r,e,c,z]of[[.47,.055,CB,.07],[.425,.02,ORO,.1],[.525,.022,ORO,.07]]){const o=new T.TorusGeometry(r,e,6,32);o.scale(1,1.18,1);put(at(o,0,0,z),c,0)}for(let i=0;i<20;i++){const a=i*.314;esf(Math.cos(a)*.47,Math.sin(a)*.555,.13,.026,OR2,[1,1,.7],5)}
    for(const q of[-1,1]){hoja(q*.44,-.28,.42,q*2.75,OR2,.09);hoja(q*.3,-.46,.34,q*2.2,ORO,.1);for(let i=0;i<5;i++)esf(q*.6,.05-i*.14,.05,.026,0xd9cfb6,[1,1.3,1],5)}hoja(0,.52,.22,0,OR2,.1);hoja(0,.52,.2,.9,ORO,.1);hoja(0,.52,.2,-.9,ORO,.1)}),.06);
   enP(th,0,Y0+4.7,()=>{torno([[.04,0],[.05,.05],[.14,.13],[.15,.16]],0,-.06,.08,CB,9);for(let i=0;i<6;i++)esf((i-2.5)*.055,.13+.03*(i%2),.08,.045,i%2?0xe9dfc8:0xd9b98a,[1,1,.7],6)});
   for(const q of[-1,1])enP(th,q*(w/2-.26),Y0+4.62,()=>{concha(0,0,.02,.17,0,OR2);for(let i=0;i<4;i++)esf(q*-.02,-.2-i*.14,.04,.045-.006*i,i%2?0xd9b98a:0xdcd0b4,[1,1,.6],5)});
  }
  // media cúpula: nervios crema con filo dorado, conchas y varas doradas
  const D=(th,ph,o=.03)=>{const q=p(th,ph,0);const v=new T.Vector3(q[0],Y1+HD*Math.sin(ph),q[2]);const n=new T.Vector3(-Math.cos(th)*Math.cos(ph)/A*s,-Math.sin(ph)/HD,-Math.sin(th)*Math.cos(ph)/B).normalize();return[v.addScaledVector(n,o),n]};
  for(const th of[-.56,.56])for(let i=0;i<14;i++){const f0=i/14*1.5,f1=(i+1)/14*1.5,w=.42*(1-.5*i/14);const[a]=D(th,f0),[b]=D(th,f1);const g=new T.BoxGeometry(w,.07,a.distanceTo(b)+.02);const[,n]=D(th,(f0+f1)/2);const m=new T.Matrix4().lookAt(a,b,n);g.applyMatrix4(m);const c=a.clone().add(b).multiplyScalar(.5);put(at(g,c.x,c.y,c.z),CB,0);for(const q of[-1,1]){const g2=new T.BoxGeometry(.04,.06,a.distanceTo(b)+.02);g2.translate(q*w/2,.05,0);g2.applyMatrix4(m);put(at(g2,c.x,c.y,c.z),OR2,0)}}
  for(const th of[-1.05,0,1.05]){const[v,n]=D(th,.2,.05),[v2]=D(th,.3,.05),up=v2.clone().sub(v).normalize(),rt=new T.Vector3().crossVectors(up,n).normalize(),m=new T.Matrix4().makeBasis(rt,up,n).setPosition(v);mueve(m,()=>{concha(0,.05,0,.3,0,OR2);for(const q of[-1,1]){hoja(q*.1,-.05,.42,-q*1.45,ORO,.05);hoja(q*.3,-.05,.32,-q*1.1,OR2,.06);const g=new T.TorusGeometry(.14,.025,5,14,4.6);g.rotateZ(q>0?-.6:.6+Math.PI*.4);put(at(g,q*.32,.42,.06),ORO,0);hoja(q*.06,.5,.42,-q*.55,OR2,.06);hoja(q*.03,.72,.34,-q*.35,ORO,.07)}palo([0,.25,.05],[0,1.05,.05+.0],.02,ORO,.015,4);hoja(0,.95,.44,0,OR2,.07)})}
  // arco de boca, enjutas y remate
  {const n=28,arc=(r,e,d,c,x)=>{for(let i=0;i<n;i++){const f=u=>[s*x,Y1+(HD+r)*Math.sin(u),ZA+(B+r)*Math.cos(u)],a=f(Math.PI*i/n),b=f(Math.PI*(i+1)/n);viga(a,b,d,e,c,0)}};arc(-.02,.2,.18,CB,XA-.02);arc(.1,.06,.24,ORO,XA-.04);arc(-.14,.05,.22,OR2,XA-.04);
   const q=new T.Shape();q.moveTo(-4.35,0);q.lineTo(-B,0);for(let i=1;i<=n;i++){const u=Math.PI*(1-i/n);q.lineTo(Math.cos(u)*B,HD*Math.sin(u))}q.lineTo(4.35,0);q.lineTo(4.35,11.42-Y1);q.lineTo(-4.35,11.42-Y1);q.closePath();en(s*(XA+.02),Y1,ZA,s*Math.PI/2,()=>ext(q,.06,0,0,-.03,'ama',0));
   for(const z of[-1,1]){caja(s>0?XA-.06:-XA-.34,Y0,z<0?ZA-B-.12:ZA+B-.14,s>0?XA+.34:-XA+.06,Y1,z<0?ZA-B+.14:ZA+B+.12,CB);en(s*(XA-.09),Y1-.55,ZA+z*(B-.02),-s*Math.PI/2,()=>ramo(0,0,.5,OR2,.03));en(s*(XA-.02),Y1+1.75,ZA+z*3.5,-s*Math.PI/2,()=>{for(let i=0;i<8;i++)hoja(0,0,.42,i*.785,i%2?ORO:OR2,.03)})}
   en(s*(XA-.14),Y1+HD-.12,ZA,-s*Math.PI/2,()=>{for(let i=0;i<12;i++)hoja(0,0,.62,i*.5236,i%2?ORO:OR2,.03);concha(0,.02,.08,.3,0,CB);for(const q of[-1,1])hoja(q*.4,-.05,.5,-q*1.6,OR2,.08)})}
  // paños lisos a los lados del nicho
  for(const[z,d]of[[-9.47,-1],[ZF+.16,1]])en(s*8.45,0,z,d<0?Math.PI:0,()=>{for(const[y,h]of[[YL+3.75,3.6]]){guia(0,y,.05,3.2,h,OR2,.07);guia(0,y+.22,.05,2.76,h-.44,ORO,.03)}});
  // candelabro de bronce al pie del nicho
  {const x=s*12.55;cil(x,YL,ZA,.55,.1,MB,.5,18);cand(x,YL+.1,ZA);nivel(YL-.4,YL+.6,()=>red(x,ZA,.42))}
  nivel(2.2,F2-.4,()=>{for(let i=0;i<=34;i++){const q=p(mix(-1.571,1.571,i/34),0,-.12);red(q[0],q[2],.2)}});
 }}
// pared del fondo, arriba: tres vanos. Los de los lados llevan al palco alto; el del centro es un balcón sobre el portal
alta(()=>{en(0,0,ZF,0,()=>{muro(-13.4,13.4,F2-.3,11.4,.3,'ama',[-4.95,0,4.95].map(x=>({x,y:F2,w:x?1.9:2.3,h:2.55,k:'rect',m:0,...(x?{pasa:1}:{})})),{m:0})});cho(-1.4,1.4,ZF-.15,ZF+.15);cho(-1.4,1.4,zb-.2,zb+.2)});
bar2([-1.15,F2,ZF+.05],[1.15,F2,ZF+.05],{p:.3});bar2([-.95,F2,zb],[.95,F2,zb],{p:.3});
for(const s of[-1,1])fig(s*.62,F2-.12,ZF+.42,.98,{c:0xddd6c8,b:[[[-s*.3,1.1,.12],[-s*.42,1.0,.2]],[[s*.3,1.2,.05],[s*.36,1.5,.08]]]});{const f=new T.Shape();f.absellipse(0,0,.34,.46,0,7);ext(f,.16,0,F2+.36,ZF+.32,0xe4ddcf);const h=new T.Shape();h.absellipse(0,0,.2,.29,0,7);ext(h,.06,0,F2+.38,ZF+.48,0xcfc6b4)}concha(0,F2-.32,ZF+.35,.34,0);for(const s of[-1,1])esf(s*.3,F2-.12,ZF+.42,.15,0xddd6c8,[1.2,.9,.8]);
// pilastras blancas con filetes, cornisa y conchas en las dos cabeceras
for(const[z,d]of[[ZF+.15,1],[zb-.2,-1]])en(0,0,z,d>0?0:Math.PI,()=>{
 for(const x of[-2.55,2.55]){box(x,F2,.06,2.5,1.0,.14,'mar');box(x,F2+.98,.1,2.6,.12,.22,0xc99a4f);box(x,F2+1.1,.05,2.0,2.55,.12,0xf7f3ea);guia(x,F2+1.22,.13,1.7,2.3,ORO,.035,.03);box(x,F2+3.65,.07,2.2,.16,.2,OR2)}
 for(const x of[-6.4,6.4]){box(x,F2+1.1,.05,.8,2.55,.12,0xf7f3ea);guia(x,F2+1.22,.13,.5,2.3,ORO,.035,.03);box(x,F2+3.65,.07,1,.16,.2,OR2)}
 for(const x of[-4.95,0,4.95]){if(d>0){// luneto pintado con guirnalda
   const y=F2+3.62;cuadroP(x<0?'povedano-comercio':x?'povedano-industria':'povedano-arte',x,y,.17+ZF+.15,1.78,1.78,0,1);for(const[r0,e,c,zz]of[[1.2,.1,0xf4f0e4,.12],[1.08,.07,0xe6dfcc,.13],[.93,.055,ORO,.17]]){const o=new T.TorusGeometry(r0,e,7,40,r0>1?Math.PI:Math.PI*2);put(at(o,x,y,zz),c,0)}for(let i=0;i<30;i++){const a=i*.2094;esf(x+Math.cos(a)*.93,y+Math.sin(a)*.93,.22,.035,OR2,[1,1,.7],5)}for(let i=0;i<11;i++){const a=-2.75+i*.24;if(Math.abs(a+1.55)<.3)continue;ramo(x+Math.cos(a)*.9,y+Math.sin(a)*.9-.08,.2,i%2?ORO:OR2,.24)}concha(x,y-.82,.24,.24,0,0xf4f0e4);esf(x,y-1.04,.26,.1,OR2,[.9,1.1,.7],9);box(x,F2+2.55,.12,2.5,.12,.2,0xf4f0e4);if(x)guia(x,F2,.16,2.0,2.52,CRE,.12,.1)}
  if(d<0){concha(x,F2+4.32,.2,.3,0,OR2);for(const q of[-1,1])ramo(x+q*.62,F2+4.18,.26,ORO,.16)}else for(const q of[-1,1])for(let i=0;i<3;i++)hoja(x+q*(1.0+i*.12),F2+4.3-i*.1,.2,-q*(.6+i*.4),i%2?ORO:OR2,.15)}
 for(const x of[-2.5,2.5]){for(let i=0;i<5;i++)ramo(x+(i-2)*.36,F2+4.1+.1*(i%2),.26,i%2?ORO:OR2,.14)}
 box(0,F2+4.6,.12,26,.16,.3,OR2);box(0,F2+4.78,.2,26,.1,.46,0xf4f0e4);for(let i=0;i<54;i++)box(-6.6+i*.25,F2+4.9,.2,.11,.12,.3,i%2?ORO:OR2,0)});
// corredor del palco alto: pared ocre con friso
caja(-6.6,F2-.28,-19.36,6.6,F2,ZF,'dam');piso(-6.7,6.7,-19.3,ZF+.2,F2);caja(-2.6,F2,-19.36,2.6,F2+3.4,-19.3,'ocr',0);for(const s of[-1,1]){caja(s>0?4.4:-6.6,F2,-19.36,s>0?6.6:-4.4,F2+3.4,-19.3,'ocr',0);box(s*3.5,F2+2.5,-19.33,1.8,.9,.06,'ocr');for(const q of[-1,1])box(s*3.5+q*.9,F2,-19.28,.12,2.55,.12,CRE)}
alta(()=>{for(const s of[-1,1]){cho(s*4.4,s*6.6,-19.5,-19.3);}});caja(-6.6,F2+3.4,-19.4,6.6,F2+3.5,ZF-.1,'ocr',0);box(0,F2+2.95,-19.28,5.1,.34,.03,0x2f3138,0);for(let i=0;i<13;i++)esf(-2.4+i*.4,F2+3.12,-19.26,.07,0x9fb0b8,[1,1,.3],8);
/* cielo: la «Alegoría del café y el banano» en marco dorado de tres molduras */
caja(-13.4,11.4,-18.1,13.4,11.5,-9.2,'oli',0);{const Y=11.36,z=-13.65,W=7.52,H=3.40,m=(w,h,e,d,c)=>{for(const q of[-1,1]){box(q*w/2,Y-d,z,e,d,h+e,c);box(0,Y-d,z+q*h/2,w+e,d,e,c)}};
 const g=new T.PlaneGeometry(W,H);g.rotateX(Math.PI/2);g.translate(0,Y-.03,z);t.G.add(new T.Mesh(g,new T.MeshBasicMaterial({map:CAFE?tela(2048,956,(c,w,h)=>c.drawImage(CAFE,0,(CAFE.height-CAFE.width*3.4/7.52)/2,CAFE.width,CAFE.width*3.4/7.52,0,0,w,h),0):nube(5,1024,478),color:0xf6f3ec,side:T.DoubleSide})));
 m(W+.16,H+.16,.2,.14,OR2);m(W+.4,H+.4,.06,.18,ORO);m(W+1.1,H+1.1,.26,.2,OR2);m(W+1.44,H+1.44,.08,.24,ORO);
 for(const[w,h,p]of[[W+.16,H+.16,.24],[W+1.1,H+1.1,.3]]){const n=Math.round(w/p),k=Math.round(h/p);for(const q of[-1,1]){for(let i=0;i<=n;i++)esf(-w/2+w*i/n,Y-.17,z+q*h/2,.085,i%2?ORO:0xf0cf7a,[1,.6,1],6);for(let i=1;i<k;i++)esf(q*w/2,Y-.17,z-h/2+h*i/k,.085,i%2?ORO:0xf0cf7a,[1,.6,1],6)}}
 for(const s of[-1,1]){const x=s*8.3;for(const[w,h,e,c]of[[3.9,6.6,.2,OR2],[3.2,5.8,.07,ORO]])for(const q of[-1,1]){box(x+q*w/2,Y-.14,z,e,.14,h+e,c);box(x,Y-.14,z+q*h/2,w+e,.14,e,c)}techoC(s<0?'villa-cogedora':'villa-cargador',x,Y-.03,z,1.87,3.81,'+z');for(const[k,e,d,c]of[[.07,.14,.1,0xf4f0e4],[.16,.07,.13,OR2]])for(const q of[-1,1]){box(x+q*(.935+k),Y-d,z,e,d,3.81+2*k+e,c);box(x,Y-d,z+q*(1.905+k),1.87+2*k+e,d,e,c)}for(const a of[-1,1])for(const b of[-1,1])mueve(new T.Matrix4().makeRotationX(Math.PI/2).setPosition(x+a*1.02,Y-.12,z+b*1.99),()=>{for(let i=0;i<8;i++)hoja(0,0,.2,i*.785,i%2?ORO:OR2,.04)});}}
/* pintura de cielo con nubes y manchas de tela: no copia las obras originales */
function nube(sd,W=1024,H=768){return tela(W,H,g=>{const R=azar(sd*17+3);const q=g.createLinearGradient(0,0,W,H);q.addColorStop(0,'#d9c08e');q.addColorStop(.45,'#9db9c0');q.addColorStop(1,'#dcc08a');g.fillStyle=q;g.fillRect(0,0,W,H);const el=(x,y,a,b,r=0)=>{g.beginPath();g.ellipse(x,y,a,b,r,0,7);g.fill()};
 for(let i=0;i<26;i++){const x=R()*W,y=R()*H,s=.7+R()*1.1;for(const[a,b,k,c]of[[0,14,70,'rgba(178,160,128,.55)'],[-46,6,44,'rgba(238,224,192,.85)'],[0,-10,58,'rgba(246,236,210,.9)'],[50,4,46,'rgba(234,218,184,.85)']]){g.fillStyle=c;el(x+a*s,y+b*s,k*s,k*.5*s)}}
 for(let i=0;i<14;i++){const x=(.1+R()*.8)*W,y=(.1+R()*.8)*H,s=.8+R()*.8;g.fillStyle=['rgba(181,96,80,.55)','rgba(110,140,155,.55)','rgba(150,130,170,.45)','rgba(200,150,70,.5)'][i%4];g.beginPath();g.moveTo(x-90*s,y);g.bezierCurveTo(x-40*s,y-46*s,x+20*s,y+34*s,x+95*s,y-16*s);g.bezierCurveTo(x+40*s,y+58*s,x-30*s,y-4*s,x-90*s,y);g.fill()}for(let i=0;i<10;i++){const x=R()*W,y=R()*H,s=.5+R()*.7;g.fillStyle='rgba(250,240,214,.8)';el(x,y,60*s,24*s);el(x+34*s,y+8*s,40*s,18*s)}},0)}
/* ---- foyer ---- */
caja(-14.2,TB+.3,-9.4,14.2,F2,-.6,'parq',0);piso(-14,14,-9.5,-.2,F2);
{const TF=11.35;
 alta(()=>{en(0,0,zb,0,()=>{muro(-14.2,14.2,F2,TF,.4,'gri',[{x:-4.95,y:F2,w:1.9,h:3.6,k:'medio',m:.2,cm:CRE,pasa:1},{x:0,y:F2,w:1.9,h:3.6,k:'medio',m:.2,cm:CRE},{x:4.95,y:F2,w:1.9,h:3.6,k:'medio',m:.2,cm:CRE,pasa:1}],{m:.2})});
  for(const x of[-4.95,0,4.95]){for(let i=0;i<13;i++){const a=Math.PI*i/12;esf(x+Math.cos(a)*1.02,F2+2.65+Math.sin(a)*1.02,zb+.28,.055,OR2,[1,1,1],6)}ramo(x,F2+3.75,.55,OR2,zb+.3);
   for(const s of[-1,1]){const g=new T.PlaneGeometry(.62,2.9,6,1),p=g.attributes.position;for(let i=0;i<p.count;i++){p.setZ(i,Math.sin(i*1.9)*.05);if(p.getY(i)<0)p.setX(i,p.getX(i)*.62+s*.12)}g.computeVertexNormals();put(at(g,x+s*.72,F2+1.5,zb-.12),0x6f7350,1)}}
  for(const x of[-2.5,2.5]){ramo(x,F2+.9,.7,OR2,zb+.25);palo([x,F2+2.5,zb+.2],[x,F2+2.7,zb+.45],.03,ORO);for(const s of[-1,0,1])esf(x+s*.2,F2+2.75-Math.abs(s)*.08,zb+.45,.1,0xfff3cf);ramo(x,F2+2.9,.5,OR2,zb+.25)}
  for(const s of[-1,1]){// columnas pareadas entre el salón grande y los pequeños
   for(const z of[-8.2,-7.2,-2.0,-1.0]){box(s*6.9,F2,z,.75,1.1,.75,'mar');box(s*6.9,F2+1.1,z,.82,.1,.82,0xb9803a);cil(s*6.9,F2+1.2,z,.27,2.9,'mar',.24,16,0);torno([[.25,0],[.3,.15],[.36,.32],[.4,.42]],s*6.9,F2+4.1,z,MB,14);box(s*6.9,F2+4.5,z,.8,.12,.8,MB);cho(s*6.9-.4,s*6.9+.4,z-.4,z+.4)}caja(s>0?6.5:-7.3,F2+4.62,-9,s>0?7.3:-6.5,TF,-.6,'gri');for(const y of[4.7,5.05])box(s*6.45,F2+y,-4.8,.08,.1,8.3,OR2,0);
   // espejo con marco dorado y consola en la pared del fondo de cada salón
   en(s*13.9,0,-4.8,-s*Math.PI/2,()=>{muro(-4.2,4.2,F2,TF,.12,'gri',[],{m:0});box(0,F2+1,.12,1.9,2.7,.06,0xb9c6cc);for(const q of[-1,1]){box(q*1,F2+.95,.14,.12,2.8,.12,ORO);box(q*1.35,F2+.95,.12,.5,2.2,.05,0xb9c6cc,0)}ramo(0,F2+3.7,.8,OR2,.2);box(0,F2+3.7,.14,2.2,.14,.14,ORO);box(0,F2+.85,.45,2.6,.1,.75,MB);for(const q of[-1,1])torno([[.1,0],[.06,.3],[.14,.7],[.12,.85]],q*1,F2,.6,ORO,8);cho(-1.35,1.35,.1,.85)});
   arana(s*10.6,TF-1.75,-4.9,.75)}
  });
 caja(-14.2,TF,-9.4,14.2,TF+.1,.0,'gri',0);}
/* ================= SALA ================= */
const RI=8.3,RE=10.9,ZP=-38.4,T1=3.35,T2=F2,TC=9.6;
const her=(z,x)=>z>CZ?Math.hypot(x,z-CZ):Math.abs(x);// distancia al eje de la herradura
const banda=(r0,r1,y,h,c,ze=ZP,ln=1,gap=0)=>{if(gap){for(const q of[-1,1]){const s=new T.Shape(),z=-(ze-CZ),m=Math.PI/2-Math.asin(gap/r0);s.moveTo(q*r1,z);for(let i=0;i<=24;i++){const a=m*i/24;s.lineTo(q*Math.cos(a)*r1,-Math.sin(a)*r1)}for(let i=24;i>=0;i--){const a=m*i/24;s.lineTo(q*Math.cos(a)*r0,-Math.sin(a)*r0)}s.lineTo(q*r0,z);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false});g.rotateX(-Math.PI/2);if(typeof c==='string'){const u=g.attributes.uv,p=g.attributes.position,[a,b]=t.D[c];for(let i=0;i<u.count;i++)u.setXY(i,(p.getX(i)+p.getZ(i))/a,p.getY(i)/b)}(typeof c==='string'?t.pone:put)(at(g,0,y,CZ),c,ln)}return}const s=new T.Shape(),z=-(ze-CZ);s.moveTo(r1,z);s.lineTo(r1,0);for(let i=1;i<=40;i++){const a=Math.PI*i/40;s.lineTo(Math.cos(a)*r1,-Math.sin(a)*r1)}s.lineTo(-r1,z);s.lineTo(-r0,z);s.lineTo(-r0,0);for(let i=40;i>=0;i--){const a=Math.PI*i/40;s.lineTo(Math.cos(a)*r0,-Math.sin(a)*r0)}s.lineTo(r0,z);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false});g.rotateX(-Math.PI/2);if(typeof c==='string'){const u=g.attributes.uv,p=g.attributes.position,[a,b]=t.D[c];for(let i=0;i<u.count;i++)u.setXY(i,(p.getX(i)+p.getZ(i))/a,(Math.abs(p.getY(i)-h/2)<h/2-.001?0:p.getY(i))/b)}t.mat?0:0;(typeof c==='string'?t.pone:put)(at(g,0,y,CZ),c,ln)};
// recorre la herradura: f(x,z,ángulo hacia el centro)
const pasea=(r,p,f,ze=ZP+.4)=>{const l1=CZ-ze,la=Math.PI*r,L=2*l1+la,n=Math.round(L/p);for(let i=0;i<=n;i++){const d=L*i/n;if(d<l1)f(r,ze+d,-Math.PI/2,i,n);else if(d<l1+la){const a=(d-l1)/r;f(Math.cos(a)*r,CZ+Math.sin(a)*r,-Math.PI/2-a,i,n)}else f(-r,CZ-(d-l1-la),Math.PI/2,i,n)}};
// piso, pasillos y butacas
caja(-RE,P-.1,ZP,RE,P,-19.2,'duela',0);piso(-RE,RE,ZP+.2,-19.2,P);caja(-.75,P,-37,.75,P+.02,-19.2,RO,0);
bajo(()=>{const bu=(x,z)=>{box(x,P+.38,z,.46,.08,.44,0x5a4046,0);box(x,P+.42,z+.22,.46,.55,.07,0x4d383d);for(const s of[-1,1])box(x+s*.25,P,z+.02,.04,.62,.4,0x6d5a48,0)};for(let i=2;i<13;i++){const z=-36.0+i*.98;const lim=Math.min(6.9,z>CZ?Math.sqrt(Math.max(0,7.0**2-(z-CZ)**2)):6.9),n=Math.floor((lim-1.1)/.54);if(n<2)continue;for(const s of[-1,1]){for(let k=0;k<n;k++)bu(s*(1.35+k*.54),z);cho(s*1.05,s*(1.35+(n-1)*.54+.28),z-.2,z+.3)}}
 // baranda de los palcos bajos y columnas
 pasea(RI,.42,(x,z)=>{if(Math.abs(x)<1.5&&z>CZ)return;red(x,z,.2)});
 for(const s of[-1,1]){cho(s*1.5,s*1.65,-22.4,-18.1)}pasea(RE+.12,.4,(x,z)=>{if(Math.abs(x)<1.7&&z>CZ||z<-30)return;red(x,z,.18)})});
banda(RI-.1,RI+.1,P,1.0,'cre',ZP,1,1.5);banda(RI-.16,RI+.16,P+1.0,.12,0x8d2f33,ZP,1,1.5);pasea(RI-.11,.86,(x,z,a)=>{if(Math.abs(x)<1.5&&z>CZ)return;en(x,P,z,a,()=>{for(const[p,q,w,h]of[[0,.25,.66,.04],[0,.8,.66,.04],[-.33,.25,.04,.57],[.33,.25,.04,.57]])box(p,q,.02,w,h,.04,ORO,0);ramo(0,.45,.22,OR2,.05)})});
for(const s of[-1,1]){box(s*1.55,P,-21.4,.22,2.6,.3,ORO)}box(0,P+2.5,-21.9,3.3,.3,.9,ORO);for(const s of[-1,1])caja(s*1.58-.08,P,-22,s*1.58+.08,T1-.28,-18.1,'roj');caja(-1.6,P+3.25,-19.9,1.6,P+3.33,-18.1,'oli',0);
// tabiques rojos con vuelta dorada entre los palcos bajos
pasea(9.6,2.55,(x,z,a)=>{if(Math.abs(x)<2.4&&z>CZ)return;en(x,P,z,a,()=>{box(0,0,0,.07,1.0,2.3,'roj',0);let p=null;for(let i=0;i<=9;i++){const u=i/9,v=[0,1.0+.55*(1-Math.cos(u*1.571)),1.15-u*2.0];if(p)palo(v,p,.04,i%2?ORO:OR2,.04,5);p=v}esf(0,1.05,1.17,.09,OR2,[1,1,1],7)})});
// tapa del paso central en la baranda baja
// (el pasillo atraviesa los palcos)
for(const[y,al]of[[T1,0],[T2,1]]){banda(RI-.05,RE+.2,y-.28,.28,'oli');banda(RI-.55,RI-.05,y-.2,.75,al?0x8f8a60:0x9a9468);banda(RI-.62,RI+.1,y+.5,.1,ORO);banda(RI-.6,RI,y-.28,.1,ORO);banda(RI-.5,RI-.02,y+.6,.1,0x8d2f33);
 /* antepechos: hojas de acanto en el palco alto; medallones, ménsulas y hojas en el de abajo */
 const hj=(x,y,l,a,c,z=.05)=>{const g=new T.CircleGeometry(1,7);g.scale(l*.15,l/2,1);g.translate(0,l/2,0);g.rotateZ(a);put(at(g,x,y,z),c,0)};
 const aca=(h,c)=>{for(const[a,l]of[[-1.15,.6],[1.15,.6],[-.68,.8],[.68,.8],[-.3,.94],[.3,.94],[0,1]])hj(a*.05,0,h*l,a,Math.abs(a)>.5?ORO:c,.05-Math.abs(a)*.015);esf(0,.04,.05,h*.13,OR2,[1.3,.8,.6],6)};
 if(al){pasea(RI-.56,.62,(x,z,a)=>en(x,y-.13,z,a,()=>aca(.5,OR2)));pasea(RI-.56,.62/3,(x,z,a)=>en(x,y+.44,z,a,()=>esf(0,0,.02,.04,OR2,[1.4,.8,.6],5)))}
 else{pasea(RI-.56,1.36,(x,z,a)=>en(x,y-.13,z,a,()=>{const e=new T.Shape();e.absellipse(0,.33,.2,.23,0,7);ext(e,.05,0,0,.02,0xe6d9b4);{const g=new T.TorusGeometry(.2,.04,6,18);g.scale(1,1.15,1);put(at(g,0,.33,.06),ORO,0)}ramo(0,.24,.17,OR2,.09);for(const q of[-1,1]){hj(q*.17,.1,.3,-q*.9,ORO,.05);hj(q*.2,.5,.2,-q*2.1,OR2,.05);en(q*.42,0,0,0,()=>aca(.3,OR2))}
   en(.68,0,0,0,()=>{box(0,0,.05,.13,.62,.1,OR2);esf(0,.58,.1,.1,ORO,[.9,1,1],8);esf(0,.08,.09,.08,ORO,[.9,1,1],8);hj(0,.16,.36,0,ORO,.12)})}));}
 // arabescos en el cielo de cada palco
 pasea((RI+RE)/2,2.1,(x,z,a)=>mueve(new T.Matrix4().makeRotationY(a).multiply(new T.Matrix4().makeRotationX(Math.PI/2)).setPosition(x,y-.29,z),()=>{for(const q of[-1,1])for(let k=0;k<4;k++)hj(q*(.12+k*.2),.03*k,.3,-q*(1.1+.5*(k%2)),0x4d4f34,.012)}));

 pasea(RI-.3,2.6,(x,z)=>{for(const s of[0])esf(x,y+.82,z,.1,ORO,[1,1.3,1],8)})}
// columnas doradas y lámparas de tres globos
pasea(RI-.12,3.55,(x,z,a,i,n)=>{if(Math.abs(x)<1.4&&z>CZ)return;for(const[y0,y1]of[[P+1.1,T1-.28],[T1+.6,T2-.28],[T2+.6,TC]]){cil(x,y0,z,.09,y1-y0-.3,0xe0cc98,.072,10,0);cil(x,y0+.28,z,.098,.5,ORO,.094,10,0);for(const s of[-1,1]){const g=new T.TorusGeometry(.055,.022,5,10);put(at(g,x+s*.13,y1-.1,z),OR2,0)};for(let k=0;k<6;k++){const q=k*1.047;palo([x+Math.cos(q)*.088,y0+.25,z+Math.sin(q)*.088],[x+Math.cos(q)*.072,y1-.34,z+Math.sin(q)*.072],.01,0x9c7430,.01,3)}torno([[.13,0],[.13,.08],[.1,.2],[.12,.24],[.09,.3]],x,y0,z,ORO,10);torno([[.08,0],[.12,.12],[.2,.26],[.22,.3]],x,y1-.3,z,ORO,10)}
 for(const y of[T1,T2])en(x,y+.25,z,a,()=>{for(const[k,h,d]of[[-.24,0,.62],[.24,0,.62],[0,-.12,.8]]){palo([0,.1,.35],[k,h+.12,d],.02,ORO);esf(k,h,d,.105,0xfff3cf,[1,1.35,1],8)}})});
// fondo rojo de los palcos, tabiques bajos y pisos del nivel alto
banda(RE,RE+.25,P,T2-P-.28,'roj',ZP,0,1.5);banda(RE,RE+.25,T2-.28,TC-T2+.28,'roj',ZP,0,4.4);caja(-2.6,T2,-19.42,2.6,TC,-19.36,'roj',0);caja(-4.5,T2+2.5,-19.42,4.5,TC,-19.36,'roj',0);caja(-6.4,TC+.02,-21.6,6.4,TC+.12,-18.2,'oli',0);for(const q of[-1,1])caja(q>0?4.36:-4.5,T2,-20.3,q>0?4.5:-4.36,TC,-19.3,'roj',0);caja(-1.6,P+2.7,-19.75,1.6,T2-.28,-19.45,'roj',0);bajo(()=>{});
pisof(-RE,RE,ZP+.3,-19.2,(x,z)=>{const r=her(z,x);return r>RI&&r<RE?T2:null});
caja(-4.4,T2-.2,-20.4,4.4,T2-.005,-19.3,'oli',0);piso(-4.4,4.4,-20.6,-19.2,T2);
nivel(4.6,30,()=>{pasea(RI-.05,.42,(x,z)=>red(x,z,.2));pasea(RE+.15,.42,(x,z)=>{if(Math.abs(x)<4.5&&z>CZ)return;red(x,z,.2)});cho(-2.6,2.6,-19.5,-19.3);for(const s of[-1,1]){cho(s*4.4,s*4.6,-20.4,-19.2);cho(s*RI,s*RE,ZP-.1,ZP+.35)}});
// sillas del palco alto
pasea(9.7,.95,(x,z,a)=>{if(Math.abs(x)<4.6&&z>CZ)return;nivel(4.6,30,()=>en(x,T2,z,a,()=>{box(0,.4,0,.42,.07,.42,0x7a2a2c,0);box(0,.45,-.2,.42,.5,.05,0x7a2a2c);for(const p of[-.17,.17])for(const q of[-.17,.17])box(p,0,q,.035,.4,.035,ORO,0);red(0,0,.14)}))});
// cielo de la sala: pintura redonda, corona con ménsulas y casetones
{const RP=5.58,RC=6.62,YP=TC+.78,VC=0x76825c,V2=0x65714d,CD=0xcdbf9f;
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
 // paños del cielo sobre el palco alto, con filete rojo y bombillo
 pasea((RI+RE)/2+.1,2.05,(x,z,a)=>mueve(new T.Matrix4().makeRotationY(a).multiply(new T.Matrix4().makeRotationX(Math.PI/2)).setPosition(x,TC,z),()=>{box(0,-.85,.02,1.6,1.7,.03,0xb9a983,0);guia(0,-.72,.05,1.3,1.44,0x9c4636,.045,.02);for(const q of[-1,1])ramo(q*.38,-.42*q-.05,.24,0x8a7a4c,.06);esf(0,0,.14,.11,0xfff8e0)}));
 // cornisa dorada sobre las columnas
 banda(RI-.12,RI+.12,TC-.14,.16,CD,ZP,1);banda(RI-.18,RI-.1,TC-.1,.07,ORO,ZP,0);
}
// lámpara: canasta de hojas doradas con globos de luz
{const z=CZ,y=TC+.6,F=[[1.86,-.28,26],[1.62,-.62,22],[1.24,-.9,16],[.8,-1.08,11],[.38,-1.18,6]];torno([[2.05,.16],[2.1,.05],[1.95,-.02],[1.8,.06],[1.8,.16]],0,y,z,ORO,40);
 for(let i=0;i<12;i++){const a=i/12*6.2832,c=Math.cos(a),q=Math.sin(a);let p=[c*1.95,y,z+q*1.95];for(const[r,h]of[...F,[.05,-1.22]]){const v=[c*r,y+h,z+q*r];palo(p,v,.045,OR2,.04,5);p=v}}
 for(const[r,h,n]of F){const g=new T.TorusGeometry(r,.035,5,40);g.rotateX(Math.PI/2);put(at(g,0,y+h,z),ORO,0);for(let i=0;i<n;i++){const a=(i+.5)/n*6.2832+r,c=Math.cos(a),q=Math.sin(a);esf(c*r,y+h-.09,z+q*r,.1,0xfffbe8,[1,1,1],8);for(const s of[-1,1]){const g=new T.CircleGeometry(1,8);g.scale(.075,.2,1);g.translate(0,.16,0);g.rotateZ(s*.75);g.rotateX(Math.PI/2-.5);g.rotateY(Math.PI/2-a);put(at(g,c*r,y+h-.01,z+q*r),i%2?0xf0e3bd:0xdcc48a,0)}}}
 esf(0,y-1.3,z,.17,0xfffbe8,[1,1,1],10);torno([[0,-1.5],[.09,-1.44],[.04,-1.36]],0,y,z,ORO,8)}
/* boca del escenario: arco verde entre molduras crema, laureles dorados y cartelas en las esquinas */
const ES=P+1.1,ZE=ZP-.5,BW=11,BH=6.4,arcoB=(t,o)=>{const W=BW/2+o,H=ES+BH+o,f=BW*.2,k=1-t;return[W*(1-2*t),k*k*(H-f)+2*t*k*(H+f*.9)+t*t*(H-f)]};
en(0,0,ZP-.25,0,()=>{muro(-11.2,11.2,P,TC+1.3,.5,0x7d8258,[{x:0,y:ES,w:BW,h:BH,k:'bajo',m:0,pasa:1}],{m:0,sin:1});
 for(const[a,b,d,c]of[[0,.16,.12,0xdccfae],[.16,.24,.09,ORO],[.92,1.04,.12,0xdccfae],[1.04,1.1,.09,ORO]]){const q=mueveF(hueco('bajo',BW,BH,b),0,ES,T.Shape);q.holes.push(mueveF(hueco('bajo',BW,BH,a),0,ES,T.Path));ext(q,d,0,0,.24,c)}
 for(const s of[-1,1]){cho(s*5.55,s*11.2,-.25,.25);
  for(let i=0;i<5;i++){const y=ES+.45+i*.72;hoja(s*6.08,y,.4,.35,OR2,.3);hoja(s*6.08,y,.4,-.35,ORO,.31);esf(s*6.08,y,.33,.06,0xf0cf7a,[1,1,1],7)}// guirnalda de los pilares
  // cartela dorada de la esquina
  {const[x,y]=arcoB(s>0?.035:.965,.55);for(let i=0;i<14;i++)hoja(x,y,.62+.12*(i%2),i*.449,i%2?ORO:OR2,.3+.012*(i%3));const e=new T.Shape();e.absellipse(x,y,.24,.33,0,7);ext(e,.1,0,0,.36,0xe6d9b4);const g=new T.TorusGeometry(.27,.06,6,18);g.scale(1,1.3,1);put(at(g,x,y,.42),ORO,0)}
  // laureles a lo largo del arco
  for(const t0 of[.17,.33]){for(let i=0;i<6;i++){const t=t0+(i-2.5)*.018,[x,y]=arcoB(s>0?t:1-t,.56);for(const q of[-1,1])hoja(x,y,.28,s*(1.35+q*.55),q>0?OR2:ORO,.3);if(i%2)esf(x,y,.32,.045,0xf0cf7a,[1,1,1],6)}}
  // palcos de proscenio
  for(const[y,h]of[[P+.9,2.3],[T1+.9,2.3]]){ext(mueveF(hueco('medio',1.2,h,.16),s*7.45,y,T.Shape),.08,0,0,.24,ORO);ext(mueveF(hueco('medio',1.2,h),s*7.45,y,T.Shape),.1,0,0,.24,0x2b2326,0);for(let i=1;i<7;i++)box(s*7.45-.6+i*.171,y,.36,.03,h-.5,.03,0x4a3a34,0);box(s*7.45,y-.1,.45,1.6,.12,.4,ORO);ramo(s*7.45,y+h+.12,.42,OR2,.36)}ramo(s*7.45,T2+1.6,.8,OR2,.3)}
 // rosetón de cuatro hojas al centro, placa del año y escudo
 {const[,y]=arcoB(.5,.56);for(let i=0;i<4;i++){const a=i*1.571;esf(Math.cos(a)*.2,y+Math.sin(a)*.2,.34,.17,OR2,[1,1,.5],10)}esf(0,y,.4,.12,ORO,[1,1,.7],9);for(const s of[-1,1])for(let i=0;i<4;i++)for(const q of[-1,1])hoja(s*(.5+i*.2),y-.004*i*i,.28,-s*(1.35+q*.5),q>0?OR2:ORO,.3)}
 letrero('ano',0,ES+BH+.94,.375,.5,.14,(g,W,H)=>{g.fillStyle='#d8cbb0';g.fillRect(0,0,W,H);g.fillStyle='#2f2820';g.font=`700 ${H*.86}px Georgia`;g.textAlign='center';g.textBaseline='middle';g.fillText('1897',W/2,H*.54)});
 for(let i=0;i<10;i++)hoja(0,TC-.2,.42,i*.628,i%2?ORO:OR2,.42);esf(0,TC-.2,.46,.24,0x5b6b58,[.85,1,.5],12);{const g=new T.TorusGeometry(.24,.05,6,18);put(at(g,0,TC-.2,.5),OR2,0)}});
// tablado, telón y decorado
caja(-9.6,P,-52,9.6,ES,ZP+.9,'tabla');caja(-8.2,ES-.02,ZP-.1,8.2,ES,ZP+.92,'tabla',0);{const s=new T.Shape();s.moveTo(-6.4,0);s.quadraticCurveTo(0,-1.7,6.4,0);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:ES-P,bevelEnabled:false});g.rotateX(-Math.PI/2);put(at(g,0,P,ZP+.9),0x5f4c3a)}
piso(-9.4,9.4,-51.6,ZP+.9,ES);pisof(-6.4,6.4,ZP+.9,ZP+1.75,(x,z)=>z-(ZP+.9)<.85*(1-(x/6.4)**2)?ES:null);
for(const s of[-1,1]){gradas(5,s*5.2,s*6.6,ZP+2.7,ZP+1.0,ES,P,'z',0x5f4c3a,P);rampa(Math.min(s*5.2,s*6.6),Math.max(s*5.2,s*6.6),ZP+.9,ZP+2.7,ES,P)}
nivel(-1,1.3,()=>{for(let x=-5.0;x<=5;x+=.5)red(x,ZP+.95+.8*(1-(x/6.4)**2),.2);for(const s of[-1,1])cho(s*6.75,s*RI,ZP+.6,ZP+.95)});
const tel=(x0,x1,y0,y1,z,c,p=.5,d=.14)=>{const n=Math.round((x1-x0)/p*4),g=new T.PlaneGeometry(x1-x0,y1-y0,n,1),q=g.attributes.position;for(let i=0;i<q.count;i++)q.setZ(i,Math.sin(q.getX(i)/p*6.283)*d);g.computeVertexNormals();put(at(g,(x0+x1)/2,(y0+y1)/2,z),c,0)};
for(const s of[-1,1]){tel(s>0?4.5:-6.0,s>0?6.0:-4.5,ES,ES+7,ZP-.8,0x7c2328,.5);for(let i=0;i<5;i++)tel(s>0?5.0:-9,s>0?9:-5.0,ES,ES+8,ZP-1.7-i*2.3,0x231f22,.6,.09)}
for(let i=0;i<4;i++)tel(-9,9,ES+5.0,ES+8,ZP-1.5-i*2.8,0x231f22,.7,.1);
// bambalina vino con guirnalda y el monograma del teatro
{const yb=x=>{const u=Math.abs(x)/5.7,w=Math.max(0,Math.min(1,(u-.74)/.1));return ES+5.12-.78*Math.exp(-((u/.17)**2))-.95*w*w*(3-2*w)},z=ZP-.5,s=new T.Shape(),n=60;s.moveTo(-5.75,ES+7);for(let i=0;i<=n;i++){const x=mix(-5.75,5.75,i/n);s.lineTo(x,yb(x))}s.lineTo(5.75,ES+7);s.closePath();put(at(new T.ExtrudeGeometry(s,{depth:.06,bevelEnabled:false}),0,0,z),0x6b1b2a,0);
 for(let i=0;i<n;i++){const a=mix(-5.75,5.75,i/n),b=mix(-5.75,5.75,(i+1)/n);viga([a,yb(a)+.05,z+.07],[b,yb(b)+.05,z+.07],.05,.14,0xb98a45,0)}
 for(let i=0;i<78;i++){const x=mix(-5.4,5.4,(i+.5)/78),y=yb(x)+.42,d=Math.atan2(yb(x+.05)-yb(x-.05),.1);if(Math.abs(x)<.12)continue;for(const q of[-1,1]){const g=new T.CircleGeometry(1,5);g.scale(.03,.085,1);g.translate(0,.08,0);g.rotateZ(d+(x<0?-1.571:1.571)+q*.6);put(at(g,x,y,z+.075),0xd9bd84,0)}}
 letrero('mono',0,ES+4.98,z+.085,.86,1.06,(g,W,H)=>{g.fillStyle='#6b1b2a';g.fillRect(0,0,W,H);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineCap='round';const tr=(P,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();P.forEach((q,i)=>i?g.lineTo(q[0]*W,q[1]*H):g.moveTo(q[0]*W,q[1]*H));g.stroke()};const N=[[.17,.84],[.17,.3],[.83,.84],[.83,.3]],T1=[[.5,.12],[.5,.94]],T2=[[.24,.12],[.76,.12]];tr(N,W*.1,'#e0c58c');tr(T1,W*.17,'#6b1b2a');for(const q of[T1,T2])tr(q,W*.09,'#f0dcab');tr([[.4,.94],[.6,.94]],W*.05,'#f0dcab');for(const x of[.17,.83])for(const y of[.3,.84])tr([[x-.07,y],[x+.07,y]],W*.045,'#e0c58c');for(const x of[.24,.76])tr([[x,.12],[x,.2]],W*.06,'#f0dcab')})}
tel(-8.2,8.2,ES,ES+8,ZP-9.2,0x3f6468,.62,.13);for(const q of[-1,1])tel(q>0?4.4:-6.4,q>0?6.4:-4.4,ES,ES+8,ZP-8.4,0x37585c,.5,.12);
cho(-9.6,9.6,-52,ZP-8.1);for(const s of[-1,1])cho(s*9.3,s*9.8,-52,ZP-.4);caja(-9.8,ES+8,-52,9.8,ES+8.1,ZP-.5,0x2a2426,0);for(const s of[-1,1])caja(s*9.7-.05,P,-52,s*9.7+.05,ES+8,ZP-.5,0x2a2426,0);
for(const s of[-1,1])nivel(-1,4.6,()=>cho(s*RI,s*(RE+.3),ZP,-23.6));
/* ================= SÓTANO: MECANISMO QUE SUBE LA PLATEA ================= */
// Según el tour 360° de Pablo Méndez (2019). La escalera para bajar es una interpretación.
{const HI2=0x2e2a28,AC=0x4a423a,YC=P-.2,ma=0xb06a34;
// corredor detrás del vestíbulo y escalera
bajo(()=>{caja(3.5,P-.1,-21.3,12.95,P+.015,-18.1,'hex',0);piso(3.4,12.95,-24,-18.2,P);caja(11.5,P-.1,-24,12.95,P+.015,-21.3,'hex',0);
 caja(3.4,P,-19.85,3.5,P+3.2,-18.1,'ama',0);cho(3.3,3.5,-20.6,-18.1);caja(6.2,P,-21.4,11.5,P+3.2,-21.25,'ama');cho(6.2,11.4,-21.45,-21.25)});
caja(3.4,P+3.2,-21.4,13.1,P+3.3,-18.1,'ama',0);caja(11.3,P+3.2,-25.2,13.1,P+3.3,-21.3,'ama',0);
caja(12.95,YS,-33.6,13.12,P+3.2,-18.1,'ama',0);cho(12.95,13.15,-33.6,-18);caja(11.33,YS,-31.8,11.5,P+3.2,-21.3,'ama',0);cho(11.3,11.5,-31.8,-21.2);
caja(11.33,YS+2.3,-33.6,11.5,P+3.2,-31.8,'lad',0);caja(8.7,YS,-33.6,13.12,YS+3.4,-33.4,'lad',0);cho(8.3,13.15,-33.6,-33.4,0);
caja(8.7,YS,-31.8,11.5,YS+2.3,-31.65,'lad',0);nivel(-9,-1.2,()=>cho(8.3,11.5,-31.8,-31.6));caja(8.7,YS+2.3,-33.5,11.5,YS+2.4,-31.7,ma);
viga([12.22,P+3.24,-25.1],[12.22,YS+2.45,-31.6],1.62,.08,CRE,0);caja(11.4,YS+2.35,-33.6,13.1,YS+2.45,-31.4,CRE,0);
gradas(21,11.5,12.95,-31,-24,P,YS,'z',0xa89880,YS-.1);rampa(11.5,12.95,-31,-24,YS,P);viga([12.88,P+.95,-23.9],[12.88,YS+.95,-31],.06,.07,0x5b3524,0);for(const z of[-24,-26.3,-28.6,-31])palo([12.88,mix(YS,P,(z+31)/7)+.05,z],[12.88,mix(YS,P,(z+31)/7)+.95,z],.02,HI2);
caja(8.3,YS-.12,-33.5,12.95,YS,-31,0x8f7a62,0);piso(8,12.95,-33.5,-30.9,YS);
for(const[x,y,z]of[[8,P+2.9,-19.9],[12.2,P+2.9,-23],[12.2,YS+2.2,-32.4]]){palo([x,y+.35,z],[x,y,z],.02,HI2);esf(x,y-.05,z,.12,0xfff3cf)}
// piso de losas, con la luz de los bombillos pintada
t.D.losas=[18,18,()=>tela(1536,1536,(g,W)=>{const R=azar(77),E=W/18;g.fillStyle='#5d4430';g.fillRect(0,0,W,W);for(let j=0;j<30;j++){let x=-R()*1.2;while(x<18){const a=.7+R()*.75;g.fillStyle=['#a27a55','#94704e','#b0875f','#8a6646','#9c7a5a'][Math.floor(R()*5)];g.fillRect(x*E+2,j*.6*E+2,a*E-4,.6*E-4);if(R()<.35){g.fillStyle='rgba(66,44,28,.35)';mancha2(g,(x+a*.5)*E,(j*.6+.3)*E,E*(.12+R()*.2),R)}x+=a}}for(const[x,z,r]of[[9,4.2,3.6],[13.4,12.5,3.2],[4.4,10,3]]){const q=g.createRadialGradient(x*E,z*E,0,x*E,z*E,r*E);q.addColorStop(0,'rgba(255,226,160,.62)');q.addColorStop(.5,'rgba(255,206,130,.28)');q.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=q;g.fillRect(0,0,W,W)}},0)];
function mancha2(g,x,y,r,R){g.beginPath();for(let i=0;i<9;i++){const a=i*.698,q=r*(.7+R()*.5);g.lineTo(x+Math.cos(a)*q*1.4,y+Math.sin(a)*q)}g.fill()}
{const g=new T.PlaneGeometry(18,18);g.rotateX(-Math.PI/2);t.pone(at(g,0,YS,-30.2),'losas',0)}piso(-8.5,8.5,-38.5,-21.9,YS);
// paredes de ladrillo: la curva sigue la herradura de la sala
const hw=YC-YS;caja(-8.7,YS,-38.4,-8.3,YC,CZ,'lad');caja(8.3,YS,-38.4,8.7,YC,-33.4,'lad');caja(8.3,YS,-31.8,8.7,YC,CZ,'lad');caja(8.3,YS+2.2,-33.4,8.7,YC,-31.8,'lad');
for(let i=0,n=30;i<n;i++){const a=Math.PI*(i+.5)/n,w=Math.PI*8.3/n,d=w*i;en(Math.cos(a)*8.5,0,CZ+Math.sin(a)*8.5,-Math.PI/2-a,()=>mueve(new T.Matrix4().makeTranslation(-d,0,0),()=>box(d,YS,0,w+.05,hw,.4,i>11&&i<18?'ama':'lad',0)))}
en(0,0,-38.6,0,()=>muro(-8.7,8.7,YS,YC,.4,'lad',[{x:0,y:YS,w:1.05,h:2.05,k:'medio',m:0}],{sin:1,m:0}));caja(-.8,YS,-39.3,.8,YS+2.2,-39.2,0x7a4a2e);caja(-.8,YS-.1,-39.3,.8,YS+.01,-38.3,0x8f7a62,0);for(const s of[-1,1])caja(s*.53-.05,YS,-39.2,s*.53+.05,YS+2,-38.7,0x9a6740,0);
for(const s of[-1,1])for(const[z,y]of[[-37.2,1.5]])caja(s>0?1.2:-3.9,YS,-38.38,s>0?3.9:-1.2,YS+2.9,-38.33,0xcfae7c,0);
nivel(-9,-1.2,()=>{cho(-8.7,8.7,-38.8,-38.4);cho(-8.7,-8.3,-38.4,CZ);cho(8.3,8.7,-31.8,CZ);cho(8.3,8.7,-38.4,-33.4);for(let i=0;i<=66;i++){const a=Math.PI*i/66;red(Math.cos(a)*8.5,CZ+Math.sin(a)*8.5,.2)}});
// pilares de ladrillo encalado
for(const[x,z]of[[0,-24.2],[-7.1,-31.6],[7.1,-28.6],[-7.1,-36.6],[7.1,-36.6]]){box(x,YS,z,.85,2.25,.85,'lad');box(x,YS+.9,z,.89,1.2,.89,0xe6d2ae);nivel(-9,-1.2,()=>cho(x-.43,x+.43,z-.43,z+.43));box(x,YS+2.25,z,1,.12,1,0x8a5a34)}
// cielo: el entablado de la platea y sus viguetas
caja(-8.6,YC,-38.4,8.6,YC+.06,-22,'mad',0);for(let i=0;i<22;i++){const x=-8.1+i*.77,z1=CZ+Math.sqrt(Math.max(0,8.35**2-x*x));caja(x-.08,YC-.26,-38.35,x+.08,YC,z1,i%3?ma:0x9a5a2a)}
// tirantes y celosías de hierro
for(const z of[-37.4,-32.6,-28.6,-24.6]){const w=z>CZ?Math.sqrt(8.3**2-(z-CZ)**2):8.3;box(0,YC-.42,z,w*2,.16,.12,HI2);box(0,YC-.3,z,w*2,.05,.26,0x5a4c3e,0)}
for(const s of[-1,1]){viga([s*6.6,YC-.55,-34.9],[s*1.2,YC-.5,-27.2],.12,.12,HI2);viga([s*6.6,YC-.6,-27.2],[s*1.2,YC-.55,-34.9],.12,.12,HI2);viga([s*5.6,YC-.5,-37.9],[s*7.6,YC-.5,-35.8],.1,.1,HI2,0)}
/* las dos vigas remachadas que cargan el piso */
const V=[-35.4,-26.7],y0=-.95,y1=.12;
for(const z of V){box(0,y0,z,15.2,y1-y0,.16,AC);for(const y of[y0-.05,y1-.05])box(0,y,z,15.3,.09,.52,HI2);
 for(let i=0;i<=11;i++)for(const q of[-1,1])box(-7.5+i*1.364,y0,z+q*.13,.13,y1-y0,.12,HI2);
 for(const q of[-1,1]){for(let i=0;i<62;i++){const x=-7.4+i*.243;for(const y of[y0+.09,y1-.1])esf(x,y,z+q*.1,.028,0x6a5e50,[1,1,.8],5);if(i%2)esf(x,y0-.02,z+q*.27,.024,0x6a5e50,[1,1,.8],5)}
  // pintura gastada en los paños
  for(let i=0;i<11;i++){const x=-6.82+i*1.364,g=new T.CircleGeometry(1,14);g.scale(.42,.3,1);if(q<0)g.rotateY(Math.PI);put(at(g,x,(y0+y1)/2+.03*(i%3-1),z+q*.084),i%2?0x574b3b:0x51473a,0)}}
 // franjas amarillas de aviso
 for(let i=0;i<16;i++)for(const q of[-1,1])box(-1.5+i*.2,y0-.045,z+q*.265,.2,.08,.012,i%2?0x24211f:0xe2ab35,0)}
const placa=(id,x,y,z,w,h,ry,f)=>{t.D[id]??=[w,h,()=>tela(768,Math.round(768*h/w),f,0)];const g=new T.PlaneGeometry(w,h);g.rotateY(ry);t.pone(at(g,x,y,z),id,0)};
const pinta=(g,W,H,l,o={})=>{g.fillStyle=o.f??'#4a423a';g.fillRect(0,0,W,H);g.fillStyle=o.c??'#efe3c6';g.textAlign='center';g.textBaseline='middle';l.forEach(([s,y,k])=>{g.font=`700 ${H*k}px Karla, Arial`;g.fillText(s,W/2,H*y,W*.92)})};
for(const[k,z,ry]of[[0,V[1]-.1,Math.PI],[1,V[0]+.1,0]]){placa('taller'+k,ry?-1.366:1.366,-.33,z+(ry?-.0:.0),1.0,.36,ry,(g,W,H)=>{pinta(g,W,H,[['LARINI NATHAN & C.',.33,.27],['MILANO – SPEZIA',.68,.25]]);g.strokeStyle='#efe3c6';g.lineWidth=9;g.beginPath();g.roundRect(14,12,W-28,H-24,60);g.stroke()});placa('sube'+k,ry?-1.366:1.366,-.68,z,1.1,.21,ry,(g,W,H)=>pinta(g,W,H,[['↙ SUBIR – BAJAR ↘',.52,.62]]))}
/* columnas de hierro con tornillo */
for(const z of V)for(const s of[-1,1]){const x=s*5.6;torno([[.52,0],[.52,.06],[.4,.1],[.36,.16],[.21,1.55],[.22,1.6],[.42,1.74],[.5,1.8],[.5,1.88],[.3,1.9]],x,YS,z,HI2,18);nivel(-9,-1.2,()=>red(x,z,.45));
 for(const q of[-1,1])box(x,YS+.45,z+q*.27,.16,.85,.1,0x191615,0);for(let i=0;i<9;i++)for(const q of[-1,1])box(x,YS+.5+i*.09,z+q*.315,.13,.035,.03,0x8c6a3c,0);// el tornillo se ve por la ranura
 cil(x,YS+1.88,z,.13,.5,0x6e5a40,.13,12,0);for(let i=0;i<6;i++){const g=new T.TorusGeometry(.145,.024,5,14);g.rotateX(Math.PI/2);put(at(g,x,YS+1.93+i*.075,z),0x3a3230,0)}
 for(let i=0;i<14;i++){const a=i*.449;box(x+Math.cos(a)*.36,YS+1.88,z+Math.sin(a)*.36,.07,.13,.07,0x4a423a,0)}{const g=new T.TorusGeometry(.33,.05,6,18);g.rotateX(Math.PI/2);put(at(g,x,YS+1.92,z),0x1f1b19,0)}
 for(const q of[-1,1])box(x+q*.5,YS+1.78,z,.13,.42,.2,HI2);{const g=new T.TorusGeometry(.2,.045,6,16);g.rotateY(Math.PI/2);put(at(g,x-s*.36,YS+2.08,z),0x1f1b19,0)}}
// ejes que llevan el giro hasta los tornillos
for(const z of V){palo([-7.6,YS+2.08,z+.36],[7.6,YS+2.08,z+.36],.045,0x8d7a62);for(const x of[-3.4,3.4,0]){const g=new T.CylinderGeometry(.11,.11,.2,10);g.rotateZ(Math.PI/2);put(at(g,x,YS+2.08,z+.36),HI2)}}
palo([0,YS+2.08,V[0]+.36],[0,YS+2.08,V[1]+.36],.05,0x8d7a62);
/* cabrestante: basa de ladrillo, engranaje y palancas que empujaba la gente */
{const z=-31;box(0,YS,z,1.6,.95,1.6,'lad');box(0,YS+.95,z,1.68,.07,1.68,0xcfae7c);torno([[.46,0],[.46,.12],[.34,.16],[.34,.3],[.5,.34],[.5,.44],[.34,.5],[.3,.72],[.18,.78],[0,.78]],0,YS+1.02,z,0x1f1b19,18);for(let i=0;i<18;i++){const a=i*.349;box(Math.cos(a)*.42,YS+1.5,z+Math.sin(a)*.42,.08,.16,.08,0x4a423a,0)}
 for(const s of[-1,1]){viga([s*.35,YS+1.25,z],[s*3.3,YS+1.25,z],.16,.13,0x7a5a3c);box(s*2.2,YS+1.18,z,.3,.15,.18,HI2,0)}viga([0,YS+1.25,z-.35],[0,YS+1.25,z-1.7],.16,.13,0x7a5a3c);viga([0,YS+1.25,z+.35],[0,YS+1.25,z+1.7],.16,.13,0x7a5a3c);
 placa('pal1',2.0,YS+1.25,z+.09,.9,.11,0,(g,W,H)=>pinta(g,W,H,[['← SUBIR      BAJAR →',.52,.8]],{f:'#7a5a3c'}));placa('pal2',-2.0,YS+1.25,z+.09,.9,.11,0,(g,W,H)=>pinta(g,W,H,[['← SUBIR      BAJAR →',.52,.8]],{f:'#7a5a3c'}));
 {const g=new T.TorusGeometry(.78,.07,7,30);put(at(g,.0,YS+2.08,z+.55),0x1f1b19);for(let i=0;i<30;i++){const a=i*.2094;box(Math.cos(a)*.87,YS+2.05+Math.sin(a)*.87,z+.55,.07,.07,.15,0x3a3230,0)}for(let i=0;i<3;i++){const a=i*1.047+.3;palo([Math.cos(a)*.76,YS+2.08+Math.sin(a)*.76,z+.55],[-Math.cos(a)*.76,YS+2.08-Math.sin(a)*.76,z+.55],.045,0x2a2523)}}
 nivel(-9,-1.2,()=>{cho(-.84,.84,z-.84,z+.84);cho(-3.3,3.3,z-.1,z+.1);cho(-.1,.1,z-1.7,z+1.7)})}
// letreros pintados en la pared
for(const[s,tx]of[[-1,'« SUBIR'],[1,'BAJAR »']]){const a=s*.62,x=Math.sin(a)*8.24,z=CZ+Math.cos(a)*8.24;placa('muro'+s,x,YS+1.75,z,1.5,.42,a+Math.PI,(g,W,H)=>pinta(g,W,H,[[tx,.53,.72]],{f:'#dcc296',c:'#40322a'}))}
// lo que hay guardado: estantes, escalera, marcos de escenografía y piedras
for(const s of[-1,1]){for(let i=0;i<4;i++)box(s*2.75,YS+.45+i*.55,-38.05,2.5,.05,.5,0x8a5a34);for(const q of[-1.2,0,1.2])box(s*2.75+q,YS,-38.05,.06,2.5,.06,HI2,0);nivel(-9,-1.2,()=>cho(s*1.45,s*4.05,-38.4,-37.8))}
{const x=-4.3,z=-25.6;for(const q of[-.26,.26])viga([x+q,YS,z],[x+q*.85,YS+2.75,z-.75],.05,.09,0xb5793f);for(let i=1;i<8;i++){const k=i/8;viga([x-.27,YS+2.75*k,z-.75*k],[x+.27,YS+2.75*k,z-.75*k],.05,.05,0xb5793f,0)}nivel(-9,-1.2,()=>cho(x-.35,x+.35,z-.8,z+.1))}
for(const[a,h]of[[-.2,1.0],[.22,1.0]])en(Math.sin(a)*7.9,YS,CZ+Math.cos(a)*7.9,a+Math.PI,()=>{guia(0,0,0,2.3,h,0xb06a34,.1,.06);viga([-1.1,.05,0],[1.1,h-.08,0],.05,.09,0xb06a34,0);viga([-1.1,h-.08,0],[1.1,.05,0],.05,.09,0xb06a34,0)});
en(-1.0,YS,CZ+7.55,Math.PI-.13,()=>{for(let i=0;i<5;i++)box(-.5+i*.25,0,0,.24,2.35,.05,i%2?0x5a3324:0x66392a)});
nivel(-9,-1.2,()=>cho(-2.9,2.9,-23.3,-22));
for(let i=0;i<8;i++)viga([-7.9+i*.17,YS,-34.2],[-7.95+i*.17,YS+1.2,-35.0],.04,1.0,i%2?0xcabda6:0xb8a98f,0);nivel(-9,-1.2,()=>cho(-8.3,-6.6,-35.2,-34));
for(const[x,z,r]of[[7.6,-25.7,.4],[7.1,-25.1,.34],[7.75,-24.9,.3]])roca(x,YS+r*.6,z,r,r*.7,r,0xc4a888,2,0);nivel(-9,-1.2,()=>red(7.4,-25.3,.6));
// bombillos con rejilla
for(const[x,z]of[[0,-33.6],[4.4,-25.6],[-4.6,-29.2],[0,-28.3]]){palo([x,YC-.3,z],[x,YC-.62,z],.02,HI2);esf(x,YC-.72,z,.13,0xfff6d0);for(let i=0;i<5;i++){const a=i*1.257;palo([x+Math.cos(a)*.05,YC-.55,z+Math.sin(a)*.05],[x+Math.cos(a)*.17,YC-.86,z+Math.sin(a)*.17],.008,HI2,.008,3)}}
}

const TT=0;
/* ================= OBRAS: pinturas, esculturas y muebles del inventario oficial del Teatro ================= */
{const Y1=TF0,sal=0xd9a07c;
// marco dorado con filete de perlas, para un cielo raso
const marcoT=(x,y,z,w,h,o={})=>{for(const[k,e,d,c]of[[.1,.18,.12,OR2],[.24,.06,.15,ORO]])for(const q of[-1,1]){box(x+q*(w/2+k),y-d,z,e,d,h+2*k+e,c);box(x,y-d,z+q*(h/2+k),w+2*k+e,d,e,c)}const n=Math.round(w/.34),m=Math.round(h/.34);for(const q of[-1,1]){for(let i=0;i<=n;i++)esf(x-w/2+w*i/n,y-.14,z+q*(h/2+.1),.06,0xf0cf7a,[1,.6,1],5);for(let i=1;i<m;i++)esf(x+q*(w/2+.1),y-.14,z-h/2+h*i/m,.06,0xf0cf7a,[1,.6,1],5)}if(o.r)for(const a of[-1,1])for(const b of[-1,1])mueve(new T.Matrix4().makeRotationX(Math.PI/2).setPosition(x+a*(w/2+.12),y-.12,z+b*(h/2+.12)),()=>{for(let i=0;i<8;i++)hoja(0,0,o.r,i*.785,i%2?ORO:OR2,.05)})};
/* ---- foyer: los tres cielos de Vespaciano Bignami ---- */
techoC('bignami-mediodia',0,Y1-.09,-4.8,6.5,6.99,'-z');marcoT(0,Y1,-4.8,6.5,6.99,{r:.5});
techoC('bignami-aurora',-10.6,Y1-.09,-4.8,7.5,3.91,'+x');marcoT(-10.6,Y1,-4.8,3.91,7.5);
techoC('bignami-noche',10.6,Y1-.09,-4.8,7.5,3.91,'-x');marcoT(10.6,Y1,-4.8,3.91,7.5);
for(const s of[-1,1])for(const q of[-1,1]){const x=s*10.6+q*2.55;box(x,Y1-.05,-4.8,.8,.05,7.6,0x9fb0c0,0);guia2(x,Y1-.06,-4.8,.6,7.2);mueve(new T.Matrix4().makeRotationX(Math.PI/2).setPosition(x,Y1-.08,-4.8),()=>{for(let i=0;i<8;i++)hoja(0,0,.26,i*.785,i%2?ORO:OR2,.03);for(const e of[-1,1])for(let k=0;k<4;k++)hoja(0,e*(.25+k*.24),.26,(k%2?.35:-.35)+(e<0?Math.PI:0),k%2?OR2:ORO,.03)})}
alta(()=>{
 // confidentes norte y sur: 353 cm de diámetro y 300 de alto
 for(const s of[-1,1]){const x=s*10.6,z=-4.9;torno([[1.5,.16],[1.72,.2],[1.76,.42],[1.7,.52],[1.02,.56],[.95,1.12],[.78,1.2],[0,1.2]],x,F2,z,0x667a5c,30,1);torno([[1.62,.1],[1.74,.12],[1.76,.2],[1.66,.24]],x,F2,z,ORO,30);torno([[.98,1.1],[1.02,1.16],[1.0,1.32],[.9,1.34]],x,F2,z,OR2,28);for(let i=0;i<14;i++){const a=i*.449;esf(x+Math.cos(a)*.95,F2+1.42,z+Math.sin(a)*.95,.11,i%2?ORO:OR2,[1,1.3,1],7);palo([x+Math.cos(a)*1.0,F2+.56,z+Math.sin(a)*1.0],[x+Math.cos(a)*.93,F2+1.1,z+Math.sin(a)*.93],.012,0x4d5f45,.012,3)}for(let i=0;i<8;i++){const a=i*.785;torno([[.05,0],[.09,.04],[.04,.1],[.07,.16]],x+Math.cos(a)*1.6,F2,z+Math.sin(a)*1.6,ORO,7)}
  torno([[.5,1.2],[.52,1.3],[.46,1.34],[.44,1.72],[.5,1.78],[.42,1.84],[.2,1.92],[.17,2.05],[.3,2.24],[.32,2.4],[.2,2.52],[.12,2.6],[.13,2.78],[.24,2.98],[.2,3.0],[0,2.96]],x,F2,z,ORO,18);for(let i=0;i<12;i++){const a=i*.5236;palo([x+Math.cos(a)*.45,F2+1.36,z+Math.sin(a)*.45],[x+Math.cos(a)*.44,F2+1.7,z+Math.sin(a)*.44],.018,OR2,.018,4)}for(let i=0;i<4;i++){const a=i*1.571+.4;esf(x+Math.cos(a)*.3,F2+2.52,z+Math.sin(a)*.3,.09,OR2,[1,1.1,1],8);palo([x+Math.cos(a)*.3,F2+2.44,z+Math.sin(a)*.3],[x+Math.cos(a)*.26,F2+2.1,z+Math.sin(a)*.26],.05,OR2,.03,5)}red(x,z,1.75);
  for(const q of[-1,1])sillon(s*10.6+q*1.9,F2,-8.2,0,0x667a5c)}
 // La Fama original, frente al arco del centro, con la corona de laurel
 {const x=0,z=-7.7;box(x,F2,z,1.5,.14,1.4,NEG);box(x,F2+.14,z,1.15,.1,1.1,MB);esf(x,F2+.62,z,.52,EST,[1.05,.8,1]);fig(x,F2+.95,z,2.3,{alas:1,b:[[[.32,1.62,.1],[.42,1.98,.12]],[[-.34,1.1,.05],[-.36,.72,.12]]]});{const g=new T.TorusGeometry(.2,.05,6,14);put(at(g,.55,F2+3.66,z+.15),0x47614a);for(let i=0;i<10;i++)esf(.55+Math.cos(i*.628)*.2,F2+3.66+Math.sin(i*.628)*.2,z+.17,.05,0x5d7a55,[1,1,.7],5)}red(x,z,.75)}
 // clavicémbalo de Martin Fait: 255 x 100 x 94 cm
 {const x=-4.6,z=-2.6;en(x,F2,z,.5,()=>{const f=forma([[-.5,0],[.5,0],[.5,.9],[.28,1.5],[.02,1.95],[-.1,2.5],[-.5,2.55]]),g=new T.ExtrudeGeometry(f,{depth:.24,bevelEnabled:false});g.rotateX(-Math.PI/2);put(at(g,0,.66,0),0x2f4a40);const g2=new T.ExtrudeGeometry(forma([[-.44,.32],[.44,.32],[.44,.9],[.24,1.46],[-.02,1.9],[-.14,2.42],[-.44,2.46]]),{depth:.01,bevelEnabled:false});g2.rotateX(-Math.PI/2);put(at(g2,0,.905,0),0x8a4a3a,0);box(0,.82,-.12,.86,.06,.2,0xb03a30,0);for(let i=0;i<22;i++)box(-.4+i*.038,.885,-.1,.03,.02,.16,i%5===1||i%5===3?0xf0ead8:0x26201c,0);for(const[a,b]of[[-.42,-.1],[.42,-.1],[-.3,-1.6],[-.3,-2.3]])torno([[.03,0],[.05,.05],[.03,.2],[.05,.55],[.06,.66]],a,0,b,ORO,7);const c=new T.CircleGeometry(.09,14);c.rotateX(-Math.PI/2);put(at(c,.05,.92,-.75),0xe0c080,0);box(0,0,.55,.7,.42,.32,0x5b3524);box(0,.42,.55,.74,.08,.36,0x7a2a2c);cho(-.55,.55,-2.6,.05);cho(-.38,.38,.36,.74)})}
 // retratos: solo se dibuja el lugar que ocupan
 const retrato=(x,y,z,ry,w,h,c)=>en(x,y,z,ry,()=>{box(0,0,0,w+.24,h+.24,.06,ORO);box(0,.06,.02,w+.12,h+.12,.06,OR2);box(0,.12,.035,w,h,.06,0x3c3229,0);const s1=new T.CircleGeometry(.15,18);s1.scale(.86,1.1,1);put(at(s1,0,h*.68,.075),c,0);const s2=new T.CircleGeometry(.36,20,0,Math.PI);put(at(s2,0,.14,.074),c,0)});
 retrato(-8.0,F2+1.35,zb+.24,0,.95,1.3,0x6a5a48);retrato(8.0,F2+1.35,zb+.24,0,.955,1.3,0x5e5348);retrato(13.1,F2+1.35,zb+.24,0,1.0,1.26,0x67564a)});
/* ---- fumadores, a los lados del corredor alto ---- */
for(const s of[-1,1]){const xa=6.62,xb=13.2,za=-21.45,zc2=ZF-.17,Y=F2+3.55,c=(a,b)=>[Math.min(s*a,s*b),Math.max(s*a,s*b)],[u,v]=c(xa,xb);
 caja(u,F2-.2,za,v,F2+.006,ZF,'parq',0);piso(u,v,za,ZF+.1,F2);caja(u,Y,za,v,Y+.08,ZF,'fum',0);
 caja(u,F2,za-.1,v,Y,za,'fum',0);caja(u,F2,zc2-.03,v,Y,zc2,'fum',0);{const[a,b]=c(xb-.05,xb+.05);caja(a,F2,za,b,Y,ZF,'fum',0)}{const[a,b]=c(xa-.06,xa+.06);caja(a,F2,za,b,Y,-19.32,'fum',0);caja(a,F2+2.6,-19.32,b,Y,ZF,'fum',0)}
 for(const z of[za+.03,zc2-.05]){box((u+v)/2,F2,z,v-u,.16,.05,0x4d463f,0);box((u+v)/2,F2+1.15,z,v-u,.07,.06,0xb98a5c,0)}box(s*(xb-.08),F2+1.15,(za+zc2)/2,.06,.07,zc2-za,0xb98a5c,0);
 alta(()=>{cho(u,v,za-.1,za+.02);cho(s*(xb-.3),s*(xb+.1),za,ZF);cho(s*(xa-.08),s*(xa+.08),za,-19.32);for(const q of[-1,1])box(s*xa,F2,-18.72+q*.62,.24,2.6,.1,CRE);box(s*xa,F2+2.6,-18.72,.26,.14,1.36,ORO);box(s*xa,F2+2.2,-18.72,.1,.4,1.14,0x6b1b2a,0);
  // consola dorada con espejo y sillas
  const xc=s*(xb-.34),zc3=(za+zc2)/2;box(xc,F2+.92,zc3,.46,.07,1.3,MB);box(xc,F2+.76,zc3,.42,.16,1.2,ORO);for(const q of[-1,1])torno([[.05,0],[.09,.05],[.05,.2],[.07,.5],[.12,.76]],xc-s*.08,F2,zc3+q*.5,ORO,8);box(s*(xb-.1),F2+1.0,zc3,.06,2.1,1.1,ORO);box(s*(xb-.14),F2+1.1,zc3,.03,1.85,.9,0xb9c6cc,0);en(s*(xb-.16),F2+3.12,zc3,-s*Math.PI/2,()=>ramo(0,-.1,.42,OR2,.05));cho(xc-.28,xc+.28,zc3-.68,zc3+.68);
  for(const[x,z,r]of[[8.2,-18.7,Math.PI],[10.6,-18.7,Math.PI],[9.2,-20.95,0],[11.4,-20.95,0]])if(!(s<0&&z<-20))sillon(s*x,F2,z,r,0x7a3a5c);else sillon(s*(x+1.0),F2,z,r,0x7a3a5c)});
 techoC(s>0?'ferrario-incendio':'ferrario-parque',s*9.9,Y-.05,(za+zc2)/2,3.0,2.47,s>0?'-x':'+x');marcoT(s*9.9,Y,(za+zc2)/2,2.47,3.0)}
cuadroP('indoni-pastor',-8.1,F2+1.32,-21.4,1.147,1.685,0);for(const[k,c]of[[.2,ORO],[.1,OR2]])box(-8.1,F2+1.32-k/2,-21.44,1.147+k,1.685+k,k>.15?.04:.06,c);
/* ---- palco presidencial, al centro del palco alto ---- */
alta(()=>{const y=T2+3.02,z=-20.72;box(0,y,z,3.5,.1,2.75,0x6b1b2a);techoC('fontana-justicia',0,y-.02,z,2.78,2.17,'+z');marcoT(0,y,z,2.78,2.17);
 for(const q of[-1,1])for(const e of[-1,1]){cil(q*1.78,T2,z+e*1.26,.05,3.05,ORO,.045,10,0);esf(q*1.78,T2+3.2,z+e*1.26,.1,OR2);red(q*1.78,z+e*1.26,.08);for(let i=0;i<4;i++)palo([q*(1.76-i*.09),T2+3.0,z+e*1.26],[q*(1.8-i*.03),T2+1.3,z+e*1.26],.07,i%2?0x7c2338:0x8f2a42,.045,6);palo([q*1.78,T2+1.3,z+e*1.26],[q*1.8,T2+.1,z+e*1.26],.05,0x7c2338,.1,7)}
 for(let i=0;i<9;i++){const x=-1.6+i*.4;const g=new T.CircleGeometry(.24,12,Math.PI,Math.PI);put(at(g,x,y,z-1.38),0x7c2338,0);esf(x+.2,y-.03,z-1.38,.04,OR2)}
 sillon(0,T2,-20.7,Math.PI,0x7a2a5c,1);for(const q of[-1,1])sillon(q*1.0,T2,-20.9,Math.PI,0x7a2a2c)});
// puerta del palco en el corredor, con el escudo dorado entre esfinges
{const z=-19.27;box(0,F2,z,1.9,2.35,.05,0x4a1a16);for(const q of[-1,1]){box(q*.45,F2+.05,z+.03,.82,2.2,.05,0x6b2820);for(const[y,h]of[[.15,.7],[1.0,1.05]])box(q*.45,F2+y,z+.06,.56,h,.03,0x54201a);esf(q*.1,F2+1.05,z+.1,.05,ORO)}box(0,F2+2.35,z+.03,2.05,.1,.14,0x54201a);
 const y=F2+2.72;{const g=new T.TorusGeometry(.2,.04,7,22);put(at(g,0,y,z+.07),ORO,0)}for(let i=0;i<10;i++)hoja(0,y,.16,i*.628,OR2,z+.06);esf(0,y,z+.09,.09,ORO,[.85,1,.5],8);for(const q of[-1,1]){esf(q*.42,y-.08,z+.08,.11,ORO,[1.3,.8,.6],8);esf(q*.36,y+.08,z+.1,.06,OR2);hoja(q*.45,y-.02,.24,-q*.5,OR2,z+.08);for(let i=0;i<4;i++)hoja(q*(.6+i*.14),y-.14,.2,-q*(1.2+.3*(i%2)),i%2?ORO:OR2,z+.07)}}
/* ---- cafetería: las tres alegorías de Carlo Ferrario y el motivo de Paolo Serra ---- */
{const Y=TB+.18;for(const[n,z]of[['ferrario-pintura',-1.85],['ferrario-arquitectura',-4.25],['ferrario-historia',-6.65]]){techoC(n,-11.55,Y,z,2.05,2.76,'+x');marcoT(-11.55,Y+.04,z,2.76,2.05)}techoC('serra-motivo',-11.55,Y,-8.32,1.05,1.05,'+x')}
/* ---- salón anexo, al otro lado del vestíbulo ---- */
{const Y=TB+.18,X=11.55;techoC('ferrario-musas1',X,Y,-2.1,2.0,2.86,'-x');marcoT(X,Y+.04,-2.1,2.86,2.0);techoC('serra-salon',X,Y,-4.85,1.98,2.83,'-x');marcoT(X,Y+.04,-4.85,2.83,1.98);techoC('ferrario-musas2',X,Y,-7.6,2.0,2.86,'-x');marcoT(X,Y+.04,-7.6,2.86,2.0);
 caja(9.22,P,-9.1,9.28,TB+.2,-5.95,'ver',0);caja(9.22,P,-3.85,9.28,TB+.2,-.6,'ver',0);caja(9.22,P+3.1,-5.95,9.28,TB+.2,-3.85,'ver',0);caja(9.25,P,-9.02,13.9,TB+.2,-8.97,'ver',0);
 bajo(()=>{for(const z of[-3.2,-6.6]){box(12.0,P+.4,z,.6,.09,1.7,0x5b3524);for(const q of[-1,1])box(12.0,P,z+q*.7,.5,.4,.1,0x4a2a1c);cho(11.68,12.32,z-.88,z+.88)}
  // arquillas de caoba
  const ar=(x,z,r)=>en(x,P,z,r,()=>{box(0,0,0,.72,.1,.38,0x54201a);box(0,.1,0,.6,.38,.29,0x6b2820);box(0,.48,0,.7,.07,.36,0x54201a);box(0,.55,0,.6,.2,.28,0x6b2820);box(0,.75,0,.68,.07,.35,0x54201a);for(const q of[-1,0,1])box(q*.18,.6,.145,.11,.11,.02,0x4a1a16,0);cho(-.36,.36,-.19,.19)});ar(0,-8.72,0);ar(9.75,-7.4,Math.PI/2)})}
/* ---- vestíbulo: La Música con su lira, La Comedia con la máscara, La Tragedia con el rollo ---- */
bajo(()=>{const x=-8.05,z=-2.05;box(x,P,z,.95,.3,.95,NEG);box(x,P+.3,z,.82,.6,.82,MB);box(x,P+.9,z,.92,.1,.92,0xb9b2a4);en(x,P+1.0,z,2.2,()=>{fig(0,0,0,2.05,{b:[[[.34,1.08,.12],[.16,1.0,.36]],[[-.32,1.12,.1],[-.26,1.25,.34]]]});for(const q of[-1,1]){palo([-.1+q*.1,1.1,.46],[-.1+q*.2,1.38,.46],.03,EST,.03,6);palo([-.1+q*.2,1.38,.46],[-.1+q*.14,1.66,.46],.03,EST,.03,6);esf(-.1+q*.14,1.68,.46,.045,EST)}box(-.1,1.0,.46,.3,.1,.08,EST);palo([-.28,1.6,.46],[.08,1.6,.46],.022,EST);for(let i=0;i<4;i++)palo([-.17+i*.05,1.1,.46],[-.17+i*.05,1.6,.46],.006,0xa8a294,.006,3)});cho(x-.48,x+.48,z-.48,z+.48);
 for(const[q,f]of[[-1,()=>{esf(-2.0,P+1.48,zb+1.0,.16,EST,[.85,1.1,.6],10);for(const e of[-1,1])esf(-2.0+e*.05,P+1.52,zb+1.1,.025,0x8a8478)}],[1,()=>{palo([2.5,P+1.42,zb+1.05],[2.72,P+1.42,zb+.95],.06,EST,.06,9);palo([2.1,P+2.4,zb+1.0],[2.0,P+2.0,zb+1.05],.02,0xb9b2a4,.012,5)}]])f()});
/* ---- los dos angelitos con el escudo, sobre la puerta de la sala ---- */
{const z=-17.5,y=F2-.62;torno([[.02,0],[.2,.18],[.34,.5],[.3,.8],[.38,1.0],[.2,1.16],[0,1.2]],0,y,z,EST,16);esf(0,y+.62,z+.27,.2,0xe9e2d2,[.95,1.25,.45],12);for(let i=0;i<5;i++)palo([0,y+.42,z+.36],[(i-2)*.07,y+.8-Math.abs(i-2)*.05,z+.35],.014,0xb9b2a4,.01,4);esf(0,y+1.2,z,.1,EST,[1.3,.8,1]);
 for(const q of[-1,1]){const x=q*.62;esf(x,y+.72,z+.02,.15,EST,[.95,1.15,.9],10);esf(x-q*.03,y+.98,z+.06,.115,EST,[.95,1.05,1],12);for(let i=0;i<7;i++)esf(x-q*.02+Math.cos(i*.9)*.09,y+1.05+Math.sin(i*.9)*.04,z+.01,.05,0xe4dccb,[1,1,1],6);palo([x-q*.1,y+.8,z+.05],[q*.33,y+1.0,z+.08],.042,EST,.034);palo([x+q*.1,y+.78,z+.05],[x+q*.02,y+.6,z+.2],.042,EST,.034);palo([x,y+.6,z+.08],[x-q*.14,y+.5,z+.28],.07,EST,.055);palo([x-q*.14,y+.5,z+.28],[x+q*.12,y+.42,z+.3],.05,EST,.035);palo([x+q*.02,y+.58,z+.06],[x+q*.36,y+.45,z+.14],.07,EST,.05);palo([x+q*.36,y+.45,z+.14],[x+q*.56,y+.42,z+.16],.045,EST,.03);for(let i=0;i<4;i++)hoja(x+q*.1,y+.78,.34-i*.03,-q*(.5+i*.32),i%2?EST:0xddd4c2,z-.06)}}
/* ---- jardín: el Flautista y el Paseo de los Artistas. Figuras simplificadas: no copian las esculturas ---- */
{const BZ=0x5a4636,B2=0x7a604a;{const x=-4.7,z=10.8;box(x,0,z,1.1,.4,1.1,0xe4dfd2);torno([[.3,0],[.26,.2],[.21,.7],[.24,1.2],[.29,1.55],[.27,1.8],[.12,1.95],[.09,2.03]],x,.4,z,BZ,14);esf(x,2.6,z,.16,BZ,[.9,1.1,1],12);palo([x+.26,2.12,z],[x+.38,2.3,z+.2],.07,BZ,.05);palo([x+.38,2.3,z+.2],[x+.14,2.52,z+.22],.05,BZ,.04);palo([x-.26,2.12,z],[x-.3,2.34,z+.2],.07,BZ,.05);palo([x-.3,2.34,z+.2],[x-.12,2.5,z+.22],.05,BZ,.04);palo([x-.42,2.5,z+.24],[x+.26,2.56,z+.2],.022,B2,.022,7);cho(x-.56,x+.56,z-.56,z+.56)}
 for(let i=0;i<7;i++){const x=-18.9,z=-4-i*4.2;box(x,0,z,.62,.12,.62,0x8d8676);box(x,.12,z,.46,1.05,.46,0xcfc6b2);box(x,1.17,z,.56,.08,.56,0x8d8676);en(x,1.25,z,Math.PI/2,()=>{torno([[.13,0],[.1,.06],[.15,.14],[.19,.26],[.16,.36],[.06,.41],[.055,.48]],0,0,0,BZ,12);esf(0,.6,.01,.115,BZ,[.88,1.15,1],12);esf(0,.65,-.03,.12,i%2?B2:0x4a392c,[1,.95,1],10);box(0,-.75,.235,.3,.16,.02,B2,0)});cho(x-.3,x+.3,z-.3,z+.3)}
 for(let i=0;i<9;i++)box(-17.2,.0,-2-i*3.6,1.5,.03,3.4,i%2?0xc9bda6:0xd3c8b2,0)}
}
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
t.tierra([-46,-54,44,44],[-160,-150,150,160],tipo);
t.ronda(60,86,0,-10,(x,z)=>Math.abs(x)>72||z<-108||z>74);t.cerros(0,[[330,26,64,0x8fb3bd,.8],[262,12,38,0x86a98a,1.1],[214,2,14,0x86a765,2.1]]);
return t.arma()}
