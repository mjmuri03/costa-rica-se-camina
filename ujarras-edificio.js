// Ruinas de Ujarrás, Paraíso de Cartago. Proporciones medidas sobre fotos de Mario Roberto Durán Ortiz (2022) y Jimena Murillo Murillo (2023); largo según OpenStreetMap.
import {T,taller,DIB,K,azar,ss,mix} from './taller.js';
const W=6.25,L=31;
export function construye(){
const terreno=(x,z)=>.05*Math.sin(x*.2)*Math.cos(z*.17)+2.2*ss(26,60,Math.abs(x))+1.6*ss(-46,-80,z);
const t=taller({terreno,dib:{lad:DIB.ladrillo(['#b5694a','#a65d43','#c08a68','#96523d','#b99a7c'],'#e4dac6',.3),mam:DIB.mampuesto(),con:DIB.repello('#d3c9b4',['rgba(150,140,118,.35)','rgba(240,232,212,.6)'],16,4,3),rep:DIB.repello('#c9b192',['rgba(160,120,90,.35)','rgba(225,214,190,.6)','rgba(176,98,70,.45)','rgba(110,98,80,.3)'],26,4,3),bar:DIB.repello('#aba08e',['rgba(90,84,70,.35)','rgba(225,212,184,.5)','rgba(120,130,80,.25)'],22,4,3)}});
const{hueco,mueveF,en,box,caja,cil,esf,torno,palo,viga,roca,muro,gradas,piso,rampa,ext,forma,cho,put,at}=t,R=azar(5),M='mam',V=0xa9a08f,RJ=0xc0442f;
const roto=(b,a,f,p=.9)=>{const P=[];let x=b;while(x>a+.2){P.push([x,f(x)+(R()-.5)*.35]);x-=p*(.6+R()*.8)}P.push([a,f(a)]);return P};
/* fachada de ladrillo */
const lado=s=>{const P=[];for(let i=0;i<=9;i++){const k=i/9;P.push([s*mix(2.75,5.35,k),7.5-2.35*(1-(1-k)**2)*1])}return P};
const D=lado(1).reverse(),I=lado(-1);
muro(-W,W,-.3,5,1.1,'lad',[{x:0,y:-.3,w:2.45,h:3.95,k:'medio',m:0,pasa:1},{x:0,y:4.95,w:.78,h:1.6,k:'medio',m:0},{x:-2.95,y:4.85,w:.72,h:.72,k:'ojo',m:.09,cm:0xd9c79f,un:1},{x:2.95,y:4.85,w:.72,h:.72,k:'ojo',m:.09,cm:0xd9c79f,un:1},{x:-4.05,y:1.85,w:.42,h:.46,k:'rect',m:0},{x:4.05,y:1.85,w:.42,h:.46,k:'rect',m:0}],{perfil:[[W,4.9],[5.6,5.1],...D,[2.75,7.6],[-2.75,7.6],...I,[-5.6,5.1],[-W,4.9]]});
for(const s of[-1,1]){// remate curvo gris, pilastras y contrafuerte de esquina
 for(let i=0;i<9;i++){const p=(s>0?lado(1):lado(-1));viga([p[i][0],p[i][1]+.05,0],[p[i+1][0],p[i+1][1]+.05,0],1.25,.16,V)}
 box(s*2.3,-.3,.6,.62,7.7,.22,'lad');box(s*1.5,-.3,.66,.4,2.75,.34,'lad');box(s*1.5,2.4,.68,.62,.2,.44,0xb5694a);
 cil(s*(W+.1),-.3,.15,.72,5.5,'bar',.62,12);cil(s*(W+.1),5.2,.15,.85,.24,V,.8,12);esf(s*(W+.1),5.85,.15,.58,V,[1,.95,1]);cil(s*(W+.1),6.3,.15,.3,.2,V,.22,10);cho(s*(W+.8),s*(W-.6),-.6,.9);
 for(const y of[.55,4.25])box(s*5.25,y,.6,.34,.5,.1,RJ);
 cil(s*(W+.1),6.5,.15,.16,.14,V,.05,8)}
for(const[y,w,h]of[[4.35,5.4,.16],[7.45,5.9,.18]])box(0,y,.66,w,h,.36,0xa65d43);
for(let i=0;i<13;i++){const a=Math.PI*(i+.5)/13;en(Math.cos(a)*1.5,2.42+Math.sin(a)*1.5,.6,0,()=>{const g=new T.BoxGeometry(.3,.5,.14);g.rotateZ(a-Math.PI/2);put(g,i%2?0xc47a56:0xa65d43)})}
/* espadaña de calicanto: dos vanos, almenas y medallón */
{const red=(x,w,y,h)=>[[x+w/2,y],[x+w/2,y+h*.6],[x+w*.3,y+h*.95],[x,y+h],[x-w*.3,y+h*.95],[x-w/2,y+h*.6],[x-w/2,y]];
 const d=[[1.95,9.95],[1.58,9.95],[1.56,9.55],...red(1.27,.38,9.55,.42),...red(.86,.4,9.6,.5).slice(0,-2),[.66,10.02],[.42,10.02],[.42,10.45]],P=[[1.95,7.55],...d,[.1,10.52],[-.42,10.42],...d.slice(0,-1).reverse().map(q=>[-q[0],q[1]-.02])];
 muro(-1.95,1.95,7.55,9.6,.95,'bar',[{x:-.8,y:7.95,w:.64,h:1.3,k:'medio',m:0},{x:.8,y:7.95,w:.64,h:1.3,k:'medio',m:0}],{perfil:P.slice(1),sin:1});
 for(const x of[-1.62,0,1.62])box(x,7.55,.51,x?.44:.62,1.72,.12,'bar');
 for(const x of[-1.72,-1.15,-.42,.42,1.15,1.72])box(x,9.36,.485,.13,.11,.03,K.ne,0);for(const x of[-1.3,-1.05,.95,1.2])box(x,7.72,.485,.12,.14,.03,K.ne,0);
 for(const s of[-1,1]){box(s*2.33,7.55,0,.76,1.12,.95,'bar');cil(s*2.35,8.67,0,.24,.42,V,.24,8);cil(s*2.35,9.09,0,.3,.42,V,.03,8)}
 // medallón: anillo de triángulos y letras gastadas
 en(0,9.92,.49,0,()=>{const g=new T.TorusGeometry(.3,.025,6,30);put(at(g,0,0,.02),0xc9c1b0);for(let i=0;i<24;i++){const a=i/24*Math.PI*2,h=forma([[-.032,.335],[.032,.335],[0,.415]]);const q=new T.ExtrudeGeometry(h,{depth:.03,bevelEnabled:false});q.rotateZ(a);put(q,0xc9c1b0,0)}
  const l=(a,b,c=0xcfc7b6)=>viga([...a,.02],[...b,.02],.022,.022,c,0);l([.1,-.02],[.17,.14]);l([.17,.14],[.23,-.02]);l([.125,.04],[.21,.04]);l([-.2,-.02],[-.19,.13],0xb3aa98);l([-.19,.13],[-.12,.05],0xb3aa98);l([-.12,.05],[-.05,.13],0xb3aa98);l([-.04,.13],[-.03,-.01],0xb3aa98)});
}
/* paños de piedra alrededor de las ventanitas y zócalo irregular */
for(const s of[-1,1]){en(0,0,.55,0,()=>muro(s>0?3.1:-5.25,s>0?5.25:-3.1,.75,3.05,.1,M,[{x:s*4.05,y:1.85,w:.42,h:.46,k:'rect',m:0}],{sin:1,perfil:roto(s>0?5.25:-3.1,s>0?3.1:-5.25,()=>3,.6)}));for(let i=0;i<9;i++)box(s*(2.75+i*.4),-.3,.58,.42,.65+R()*.5,.16,M,0)}
/* dovelas de la ventana, impostas y barra de hierro */
for(let i=0;i<9;i++){const a=Math.PI*(i+.5)/9;en(Math.cos(a)*.62,6.16+Math.sin(a)*.62,.57,0,()=>{const g=new T.BoxGeometry(.17,.46,.08);g.rotateZ(a-Math.PI/2);put(g,i%2?0xc98a68:0xb0674a)})}
for(const s of[-1,1])box(s*.52,6.02,.6,.36,.12,.14,0xcbbd9f);palo([-2.1,7.08,.66],[2.1,7.08,.66],.03,0x4a3a30);
/* cara de atrás: aro y pilastras de concreto, losa y repello */
en(0,0,-.55,Math.PI,()=>{
 muro(-2.25,2.25,-.3,7.35,.08,'rep',[{x:0,y:-.3,w:2.45,h:3.95,k:'medio',m:0,pasa:1},{x:0,y:4.95,w:.78,h:1.6,k:'medio',m:0}],{sin:1});
 const q=mueveF(hueco('medio',2.45,3.95,.55),0,-.3,T.Shape);q.holes.push(mueveF(hueco('medio',2.45,3.95),0,-.3,T.Path));ext(q,.12,0,0,.03,'con');
 for(const s of[-1,1]){box(s*2.4,-.3,.12,.36,7.6,.3,'con');viga([s*2.5,5.95,.35],[s*4.6,5.45,.35],.62,.28,0x6f6a5f);box(s*3.7,4.2,.06,1.9,.24,.1,0xb5694a)}
 box(0,7.3,.2,5.3,.26,.55,0x6f6a5f);box(0,7.22,.12,4.6,.1,.35,'con');for(const[x,y]of[[-1.3,4.75],[1.05,4.55],[1.5,4.5]])box(x,y,.05,.18,.2,.03,K.ne,0)});
/* costados de piedra y cal */
for(const s of[-1,1])en(s*(W-.1),0,0,s*Math.PI/2,()=>{const q=z=>-s*z,tr=(z0,z1,f,v=[])=>{const a=Math.min(q(z0),q(z1)),b=Math.max(q(z0),q(z1));muro(a,b,-.3,4,1.05,M,v,{perfil:roto(b,a,x=>f(-s*x))})};
 const h=z=>4.75-.55*ss(-3,-9,z)+.45*Math.sin(z*.7)-.25*Math.sin(z*1.7);
 if(s<0){tr(-.4,-12,z=>h(z));tr(-12,-13.2,z=>1.5);tr(-16.2,-L,z=>4.1+.5*Math.sin(z)-1.3*ss(-26,-31,z))}else{tr(-.4,-17.5,h);tr(-17.5,-23,z=>3.4+.5*Math.sin(z*1.2));tr(-23,-L,z=>5.2+2.6*ss(-24,-28,z)+.25*Math.sin(z*2))}
});
for(const s of[-1,1])for(const z of s<0?[-6,-20,-27]:[-6.5,-14,-21.5,-29.3]){const al=z===-29.3?5.4:3.1;en(s*(W+.4),-.3,z,s>0?0:Math.PI,()=>{ext(forma([[0,0],[1.55,0],[1.4,al*.35],[.3,al],[0,al]]),1.5,0,0,-.75,M);cho(0,1.55,-.75,.75)})}
/* muro del fondo, arco toral de ladrillo y restos */
en(0,0,-L,0,()=>muro(-W,W,-.3,3,1.1,M,[],{perfil:roto(W,-W,x=>x>3.6?7.6:x>1.5?mix(3,6.6,(x-1.5)/2.1):x<-4.8?3.6:1.7+.4*Math.sin(x*2))}));
en(0,0,-22.5,0,()=>{for(const s of[-1,1]){box(s*4.7,-.3,0,2.1,3.7+(s>0?.5:0),1.1,M);box(s*3.75,2.9,0,.5,.3,1.3,V)}const n=22,r=3.55;for(let i=0;i<n;i++){const a=Math.PI*(i+.5)/n;const g=new T.BoxGeometry(.5,.62,1.05);g.rotateZ(a-Math.PI/2);put(at(g,Math.cos(a)*(r+.28),2.95+Math.sin(a)*(r+.28)*.82,0),i%3?0xa65d43:0xc47a56)}cho(-5.8,-3.65,-.55,.55);cho(3.65,5.8,-.55,.55)});
for(const[x,z,w]of[[-3.4,-28.6,1.6],[2.2,-29,1.1],[-4.7,-14.2,.9]])for(let i=0;i<5;i++)roca(x+(R()-.5)*w*1.6,.15,z+(R()-.5)*1.1,.35+R()*.3,.25+R()*.15,.35,i%2?K.roca:0x9a8f80,i,0);
caja(-1.8,-.1,-29.2,1.8,.85,-28.1,M);cho(-1.8,1.8,-29.2,-28.1,1);
/* puntal moderno de concreto en la esquina del fondo */
viga([6.6,7,-31.4],[11.6,.2,-34.2],.5,.55,0x5d5a55);viga([11.6,1.1,-34.2],[11.6,-.4,-34.2],.55,.55,0x5d5a55);t.red(11.6,-34.2,.5);box(5.9,5.8,-31.6,.4,1.6,.4,0x7a766f);
/* muro bajo del atrio */
const atr=(x0,z0,x1,z1)=>{const l=Math.hypot(x1-x0,z1-z0),n=Math.round(l/1.3),ex=Math.abs(x1-x0)>Math.abs(z1-z0);for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,xa=mix(x0,x1,a),xb=mix(x0,x1,b),za=mix(z0,z1,a),zb=mix(z0,z1,b),y=terreno(xa,za),h=y+.72+R()*.1;ex?caja(Math.min(xa,xb),y-.4,za-.42,Math.max(xa,xb)+.02,h,za+.42,M,0):caja(xa-.42,y-.4,Math.min(za,zb),xa+.42,h,Math.max(za,zb)+.02,M,0);const g=new T.CylinderGeometry(.46,.46,ex?Math.abs(xb-xa)+.02:Math.abs(zb-za)+.02,9,1,false,0,Math.PI);ex?g.rotateZ(Math.PI/2):g.rotateX(Math.PI/2);if(ex)g.rotateX(-Math.PI/2);g.scale(1,.6,1);put(at(g,(xa+xb)/2,h-.02,(za+zb)/2),i%3?0x8f8778:0x9c9484,0)}ex?cho(Math.min(x0,x1),Math.max(x0,x1),z0-.45,z0+.45,1):cho(x0-.45,x0+.45,Math.min(z0,z1),Math.max(z0,z1),1)};
atr(-15.5,3.2,-9.4,3.2);atr(9.4,3.2,15.5,3.2);atr(-15.5,3.2,-15.5,31);atr(15.5,3.2,15.5,31);atr(-15.5,31,-3.6,31);atr(3.6,31,15.5,31);for(let i=0;i<5;i++)roca(8.7+R(),.5,3.1+R()*.5,.5,.5,.45,K.roca,i,1);
/* pedestal con la placa de azulejos */
en(-6.6,terreno(-6.6,9),9,.5,()=>{box(0,-.2,0,1.05,1.55,.7,M);roca(0,1.42,0,.66,.24,.48,K.roc2,3,2);t.letrero('azulejo',0,.35,.37,.72,.86,(g,w,h)=>{g.fillStyle='#f4efe4';g.fillRect(0,0,w,h);g.fillStyle='#b9c97a';g.fillRect(0,h*.5,w,h*.14);g.fillStyle='#fdfaf2';g.strokeStyle='#5d564c';g.lineWidth=9;g.beginPath();for(const[x,y]of[[.2,.58],[.2,.38],[.34,.28],[.36,.16],[.64,.16],[.66,.28],[.8,.38],[.8,.58]])g.lineTo(x*w,y*h);g.closePath();g.fill();g.stroke();g.fillStyle='#4a5f86';g.beginPath();g.moveTo(w*.44,h*.58);g.lineTo(w*.44,h*.47);g.arc(w*.5,h*.47,w*.06,Math.PI,0);g.lineTo(w*.56,h*.58);g.fill();for(const x of[.42,.54])g.fillRect(x*w,h*.19,w*.04,h*.05);g.fillRect(w*.485,h*.3,w*.03,h*.06);g.strokeStyle='#4b443b';g.lineWidth=7;for(let i=0;i<6;i++){g.beginPath();g.moveTo(w*.08,h*(.7+i*.045));g.lineTo(w*(i===5?.7:.92),h*(.7+i*.045));g.stroke()}g.strokeStyle='#cfc6b4';g.lineWidth=5;for(const q of[1/3,2/3]){g.beginPath();g.moveTo(w*q,0);g.lineTo(w*q,h);g.moveTo(0,h*q);g.lineTo(w,h*q);g.stroke()}});cho(-.55,.55,-.4,.4,1)});
/* árboles con musgo, planta de hoja larga y valle */
t.gran(-17,-4,{h:14,r:.75,s:4,n:3,musgo:1,tr:0x7d7466,c:[0x6f8a4c,0x5f7d44,0x86a05a]});t.gran(-27,3,{h:12,r:.6,s:9,n:3,musgo:1,c:[0x93a85c,0x7f9a52]});t.gran(15,-9,{h:15,r:.65,s:6,n:3,c:[K.ve,K.vo,K.vl]});t.gran(26,1,{h:12,r:.6,s:13,n:3,c:[K.vo,0x6f9150]});t.gran(-9.5,-38,{h:16,r:.7,s:17,n:3,c:[K.ve,K.vl]});t.gran(16,-28,{h:12,r:.5,s:22,n:3,c:[0xd0673f,0x9aad5a,0xc9793f]});t.gran(-20,-20,{h:13,r:.55,s:25,n:3});
for(const[x,z]of[[10.4,-15],[-9,-8],[18.6,16]]){const y=terreno(x,z);for(let i=0;i<15;i++){const a=i*2.4,l=.9+.5*(i%3)/2;const g=new T.CircleGeometry(1,8);g.scale(.11,l/2,1);g.translate(0,l/2,0);g.rotateX(.35+.35*(i%4)/3);g.rotateY(a);put(at(g,x,y+.1+(i%4)*.2,z),i%3?K.ve:0xb9c05a,0)}t.red(x,z,.4)}
for(const x of[-4.2,4.2]){palo([x,0,6],[x,2.3,6],.05,0x7f9a93);box(x,2.3,6,.5,.08,.2,0x7f9a93)}
const camino=(x,z)=>{const u=Math.abs(x);if(z>-.5&&z<46&&u<2.7)return u>2.35?'d':'l';if(z<=-.5&&z>-30.4&&u<5.6)return z<-23?(Math.sin(x*1.3+z)>.2?'t':'z'):'l';if(x<-5&&x>-13&&z<-13&&z>-16.4)return't';if(z>=40&&z<46.5)return'l';if(z>=48&&z<54)return'c';return'z'};
t.tierra([-30,-46,30,50],[-150,-150,150,140],camino);t.zacate(2600,-29,29,-45,46,(x,z)=>camino(x,z)==='z'&&!(Math.abs(x)<7&&z<.8&&z>-32));
const Z=[];const R2=azar(77);let k=0;while(Z.length<190&&k++<5000){const x=-120+R2()*240,z=-120+R2()*210;if(Math.abs(x)<26&&z>-46&&z<56||Math.abs(x)<9&&z>46||z>46&&z<56||Z.some(s=>(s[0]-x)**2+(s[1]-z)**2<20))continue;Z.push([x,z,.95+R2()*.7,R2()*6.3])}t.bosque(Z,undefined,(x,z)=>Math.abs(x)<34&&z>-50&&z<52);
t.casas([[46,62,11,7,3.2,.3],[-48,66,9,7,3,-.4]]);
t.cerros(0,[[330,58,60,0x8fb3a8,.8],[240,34,46,0x86a876,1.2],[185,10,30,0x7fa060,1.9]]);
return t.arma()}
