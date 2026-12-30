// Ruinas de Ujarrás, Paraíso de Cartago. Proporciones medidas sobre fotos de Mario Roberto Durán Ortiz (2022); largo según OpenStreetMap.
import {T,taller,DIB,K,azar,ss,mix} from './taller.js';
const W=6.25,L=31;
export function construye(){
const terreno=(x,z)=>.05*Math.sin(x*.2)*Math.cos(z*.17)+2.2*ss(26,60,Math.abs(x))+1.6*ss(-46,-80,z);
const t=taller({terreno,dib:{lad:DIB.ladrillo(['#b5694a','#a65d43','#c08a68','#96523d','#b99a7c'],'#d8c8a8',.3),mam:DIB.mampuesto(),bar:DIB.repello('#b9ab95',['rgba(90,84,70,.35)','rgba(225,212,184,.5)','rgba(120,130,80,.25)'],22,4,3)}});
const{en,box,caja,cil,esf,torno,palo,viga,roca,muro,gradas,piso,rampa,ext,forma,cho,put,at}=t,R=azar(5),M='mam',V=0xa9a08f,RJ=0xc0442f;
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
 // almenas inclinadas y pináculo
 box(s*2.75,7.6,0,.75,.95,1,'bar');cil(s*2.75,8.55,0,.3,.55,V,.06,6)}
for(const[y,w,h]of[[4.35,5.4,.16],[7.45,5.9,.18]])box(0,y,.66,w,h,.36,0xa65d43);
for(let i=0;i<13;i++){const a=Math.PI*(i+.5)/13;en(Math.cos(a)*1.5,2.42+Math.sin(a)*1.5,.6,0,()=>{const g=new T.BoxGeometry(.3,.5,.14);g.rotateZ(a-Math.PI/2);put(g,i%2?0xc47a56:0xa65d43)})}
/* espadaña de calicanto con dos vanos y remates escalonados */
{const P=[[2.2,7.6]];const E=[[2.2,9.7],[1.75,9.7],[1.75,9.4],[1.35,9.4],[1.35,9.85],[.95,9.85],[.95,9.65],[.5,9.65],[.5,10.25],[-.5,10.25],[-.5,9.65],[-.95,9.65],[-.95,9.85],[-1.35,9.85],[-1.35,9.4],[-1.75,9.4],[-1.75,9.7],[-2.2,9.7]];muro(-2.2,2.2,7.55,9.6,.95,'bar',[{x:-.88,y:7.95,w:.66,h:1.35,k:'medio',m:0},{x:.88,y:7.95,w:.66,h:1.35,k:'medio',m:0}],{perfil:E,sin:1});for(const x of[-1.85,0,1.85]){box(x,7.55,.5,.36,1.75,.24,'bar');cil(x,9.3,.5,.2,.35,V,.04,4)}}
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
/* árboles con musgo, planta de hoja larga y valle */
t.gran(-13,-1.5,{h:17,r:.8,s:4,n:4,seco:1,musgo:1,tr:0x7d7466});t.gran(-22,8,{h:13,r:.6,s:9,n:3,musgo:1,c:[0x93a85c,0x7f9a52]});t.gran(15,-9,{h:15,r:.65,s:6,n:3,c:[K.ve,K.vo,K.vl]});t.gran(20,5,{h:14,r:.6,s:13,n:3,c:[K.vo,0x6f9150]});t.gran(-9.5,-38,{h:16,r:.7,s:17,n:3,c:[K.ve,K.vl]});t.gran(16,-28,{h:12,r:.5,s:22,n:3,c:[0xd0673f,0x9aad5a,0xc9793f]});t.gran(-20,-20,{h:13,r:.55,s:25,n:3});
for(const[x,z]of[[10.4,-15],[-9,-8],[18.6,16]]){const y=terreno(x,z);for(let i=0;i<15;i++){const a=i*2.4,l=.9+.5*(i%3)/2;const g=new T.CircleGeometry(1,8);g.scale(.11,l/2,1);g.translate(0,l/2,0);g.rotateX(.35+.35*(i%4)/3);g.rotateY(a);put(at(g,x,y+.1+(i%4)*.2,z),i%3?K.ve:0xb9c05a,0)}t.red(x,z,.4)}
for(const x of[-4.2,4.2]){palo([x,0,6],[x,2.3,6],.05,0x7f9a93);box(x,2.3,6,.5,.08,.2,0x7f9a93)}
const camino=(x,z)=>{const u=Math.abs(x);if(z>-.5&&z<46&&u<2.7)return u>2.35?'d':'l';if(z<=-.5&&z>-30.4&&u<5.6)return z<-23?(Math.sin(x*1.3+z)>.2?'t':'z'):'l';if(x<-5&&x>-13&&z<-13&&z>-16.4)return't';if(z>=40&&z<46.5)return'l';if(z>=48&&z<54)return'c';return'z'};
t.tierra([-30,-46,30,50],[-150,-150,150,140],camino);t.zacate(2600,-29,29,-45,46,(x,z)=>camino(x,z)==='z'&&!(Math.abs(x)<7&&z<.8&&z>-32));
const Z=[];const R2=azar(77);let k=0;while(Z.length<190&&k++<5000){const x=-120+R2()*240,z=-120+R2()*210;if(Math.abs(x)<26&&z>-46&&z<56||Math.abs(x)<9&&z>46||z>46&&z<56||Z.some(s=>(s[0]-x)**2+(s[1]-z)**2<20))continue;Z.push([x,z,.95+R2()*.7,R2()*6.3])}t.bosque(Z,undefined,(x,z)=>Math.abs(x)<34&&z>-50&&z<52);
t.casas([[46,62,11,7,3.2,.3],[-48,66,9,7,3,-.4]]);
t.cerros(0,[[330,58,60,0x8fb3a8,.8],[240,34,46,0x86a876,1.2],[185,10,30,0x7fa060,1.9]]);
return t.arma()}
