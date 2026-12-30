// Ruinas de Santiago Apóstol, Cartago. Planta de OpenStreetMap, alzados medidos sobre fotos de Daniel Vargas (2010) y Jimena Murillo Murillo (2023).
import {T,taller,DIB,K,azar,ss,mix,mancha,tela} from './taller.js';
const H=1.8,A=15,FZ=-60;
const dentro=(x,z)=>{const u=Math.abs(x);if(z<=-.4&&z>=FZ&&u<=A)return 1;if(u<=24.6&&z<=-2&&z>=-11)return 1;if(u<=23&&z<=-32&&z>=-43)return 1;if(z<FZ&&x*x+(z-FZ)**2<A*A)return 1;if((u-18.4)**2+(z+66)**2<25)return 1;return 0};
// sillares grises con chorreados negros de humedad
const piedra=()=>{const d=DIB.sillar(['#978f86','#867f79','#a39a8f','#8c8081','#7b7571','#aaa195','#928885'],'#55504b',9,6,.6,.8,1.5,.35);return[9,6,()=>{const t=d[2](),c=t.image,g=c.getContext('2d'),R=azar(19);for(let i=0;i<34;i++){const x=R()*c.width,y=R()*c.height*.6,a=6+R()*20,l=70+R()*230,q=g.createLinearGradient(0,y,0,y+l);q.addColorStop(0,'rgba(48,43,42,.42)');q.addColorStop(1,'rgba(48,43,42,0)');g.fillStyle=q;g.beginPath();g.moveTo(x-a,y);g.lineTo(x+a,y);g.lineTo(x+a*.3,y+l);g.lineTo(x-a*.2,y+l*.9);g.fill()}t.needsUpdate=true;return t}]};
export function construye(){
const terreno=(x,z)=>dentro(x,z)?H:0;
const t=taller({terreno,dib:{sil:piedra(),base:DIB.mampuesto(['#8d8170','#7c7162','#998c79','#6f6557'],'#a3947b'),laja:DIB.sillar(['#a7a096','#989187','#b5aea2'],'#7a7266',4,4,.8,.7,1.5,.1)}});
const{en,box,caja,cil,esf,torno,palo,viga,roca,muro,gradas,rampa,piso,ext,hueco,mueveF,forma,cho,put,at}=t,S='sil',R=azar(12),M1=0xa69d90;
/* borde roto, de derecha a izquierda */
const roto=(b,a,y,am=.5,p=1.1)=>{const P=[[b,y]];let x=b,h=y;while(x-p>a+.3){x-=p*(.6+R()*.7);if(x<a+.3)break;const n=y-R()*am;P.push([x,h],[x,n]);h=n}P.push([a,h]);return P};
const pil=(x,y1,w=1.25,d=.75,z=.65)=>{box(x,H,z+d/2-.1,w,y1-H,d,S);box(x,H,z+d/2,w+.24,1.15,d+.22,S);box(x,H+1.15,z+d/2,w+.3,.2,d+.3,M1);box(x,H+1.38,z+d/2,w+.16,.14,d+.16,M1)};
const zoc=(a,b,z=.65)=>{box((a+b)/2,H,z+.08,b-a,1.05,.2,S);box((a+b)/2,H+1.05,z+.1,b-a,.12,.26,M1)};
const mata=(x,y,z,n=3)=>{for(let i=0;i<n;i++)roca(x+(R()-.5)*1.2,y+.08,z+(R()-.5)*.6,.3+R()*.25,.16+R()*.15,.25,i%2?K.ve:0xa9a35a,i+n,0)};
/* base de piedra irregular y gradas */
const bas=(x0,z0,x1,z1)=>caja(x0,-.3,z0,x1,H+.02,z1,'base');
bas(-17.4,-1.4,-13.2,1.6);bas(-7.6,-1.4,-3.1,1.6);bas(3.1,-1.4,7.6,1.6);bas(13.2,-1.4,17.4,1.6);piso(-17.4,17.4,-1,.35,H);for(const[a,b]of[[-17.4,-13.2],[-7.6,-3.1],[3.1,7.6],[13.2,17.4]])piso(a,b,.3,1.6,H);
for(const x of[-10.4,0,10.4]){const w=x?2.8:3.1;caja(x-w,-.3,-1.4,x+w,H,.35,'base');gradas(8,x-w,x+w,.35,3.9,0,H,'z','laja',-.2);piso(x-w,x+w,-1,.36,H);rampa(x-w,x+w,.35,3.9,H,.05)}
for(const s of[-1,1]){caja(Math.min(s*16,s*25.4),-.3,-11.6,Math.max(s*16,s*25.4),H-.06,-.9,'base');caja(Math.min(s*14,s*16.2),-.3,FZ,Math.max(s*14,s*16.2),H,-11,'base');caja(Math.min(s*15,s*23.9),-.3,-43.8,Math.max(s*15,s*23.9),H-.06,-31.2,'base')}
/* fachada: tres portales */
const arq=(x,w,h)=>({x,y:H,w,h,k:'medio',m:.32,cm:M1,pasa:1});
muro(-16.6,16.6,H,11,1.3,S,[arq(-10.4,3.3,6.6),arq(0,3.7,7),arq(10.4,3.3,6.6)],{perfil:roto(16.6,-16.6,11.3,.9)});
for(const x of[-15.7,-13.6,-7,-3.7,3.7,7,13.6,15.7])pil(x,12+R()*.5);
zoc(-16.4,-12.3);zoc(-8.3,-2.2);zoc(2.2,8.3);zoc(12.3,16.4);
for(const x of[-10.4,0,10.4]){const w=x?1.65:1.85,y=H+(x?4.95:5.15);for(const s of[-1,1]){box(x+s*(w+.42),y-.55,.2,.9,.34,1.7,M1);box(x+s*(w+.42),y-.2,.25,1.15,.22,1.95,M1)}box(x,10.4,.75,4.6,.24,.5,M1);for(const s of[-1,1])box(x+s*1.4,10,.72,.36,.36,.2,M1)}
// bustos de ángel con alas bajo cornisa, y la placa a la izquierda del arco del centro
for(const x of[-5.35,5.35]){box(x,10.62,.86,2.1,.24,.62,M1);box(x,10.42,.8,1.9,.2,.46,M1);for(const s of[-1,1])box(x+s*.72,10.12,.8,.22,.3,.36,M1);box(x,9.05,.66,1.75,1.36,.1,0x8d857a);en(x,9.62,.76,0,()=>{esf(0,.28,.08,.2,0xc4baa9,[.95,1.15,.8]);esf(0,-.12,.04,.3,0xc4baa9,[1.05,.85,.6]);for(const s of[-1,1])for(let i=0;i<5;i++)viga([s*.2,-.02-.05*i,.03],[s*(.82-.09*i),.34-.19*i,.03],.09,.13,0xbab0a0)})}
box(-5.35,H+2.3,.72,1.25,.98,.09,0x2f4a4c);for(let i=0;i<10;i++)box(-5.35+(i<7?(i%2?.02:-.02):0),H+2.4+i*.082,.775,i<3?1:.96,.026,.02,0x7f9893,0);
mata(-10.4,11.1,.2,5);mata(9.8,11,.3,4);mata(1.8,11,.2,3);mata(-14.6,12,.8,2);mata(6.9,12.1,.8,2);
// varilla delgada y mata en lo alto; viga y campana
palo([1.6,11,0],[1.95,13.6,.1],.03,0x55504a,.015);palo([-.6,11,.1],[-.7,12.3,.2],.03,0x7a6a4c,.01);for(let i=0;i<9;i++)roca(-.7+Math.sin(i*2.1)*.35,11.7+i*.11,.2+Math.cos(i*1.7)*.25,.16,.1,.14,i%2?K.vl:K.ve,i,0);
box(0,H+5.05,0,3.7,.2,.18,0x7a4a30);torno([[0,.95],[.18,.95],[.27,.8],[.3,.45],[.36,.2],[.5,0],[.46,.02],[.3,.25],[.24,.7],[0,.8]],0,H+3.75,0,0x5f6b57,22);for(const s of[-1,0,1])palo([s*.6,H+5.05,0],[s*.15,H+4.7,0],.025,K.hi);
// rejas: aro con pétalos arriba, barras abajo. Las de los lados están cerradas; la del centro, abierta
const FE=0x3d3936,aro=(y,r)=>{for(const q of[r,r*.93]){const g=new T.TorusGeometry(q,.022,5,34);put(at(g,0,y,0),FE,0)}for(let k=0;k<8;k++){const a=k*Math.PI/4,g=new T.TorusGeometry(r*.95,.016,4,14,Math.PI*.66);g.rotateZ(Math.PI*.17);g.translate(0,-r,0);g.rotateZ(a);g.translate(0,0,0);put(at(g,0,y,0),FE,0)}};
for(const x of[-10.4,0,10.4]){const w=x?3.3:3.7,h=x?6.6:7,yc=H+h-w/2,b=yc-w/2-.05;en(x,0,-.25,0,()=>{if(x)aro(yc,w/2-.06);if(x){box(0,b,0,w,.05,.05,FE,0);for(let i=0;i<=12;i++)box(-w/2+w*i/12,H,0,.035,b-H,.035,FE,0);for(let k=1;k<8;k++)box(0,H+(b-H)*k/8,0,w,.03,.03,FE,0);cho(-w/2,w/2,-.12,.12,1)}});
 if(!x)for(const s of[-1,1])en(s*1.78,H,-.55,0,()=>{for(let i=0;i<8;i++)box(0,.05,-.05-i*.22,.03,3,.03,FE,0);for(let k=0;k<5;k++)box(0,.15+k*.7,-.8,.04,.04,1.6,FE,0)})}
/* torres laterales con ventana */
const vent=(x,w=2.3,h=5,y=H+2.2,f)=>({x,y,w,h,k:'medio',m:.26,cm:M1,f});
for(const s of[-1,1]){
 en(0,0,-1.65,0,()=>{const a=Math.min(s*16,s*25),b=Math.max(s*16,s*25);muro(a,b,H,12,1.2,S,[vent(s*20.2,2.6,5.2,H+2,'')]);const p=x=>{pil(x,12.6,1.15,.5,.55)};p(s*24.3);p(s*22.8);p(s*17.2);zoc(a,b,.55);box((a+b)/2,12,.1,9.4,.28,1.9,M1);box((a+b)/2,12.28,.1,9.7,.22,2.1,M1);for(let i=-3;i<4;i++)box(s*20.2+i*.36,H+2,0,.04,4.6,.04,K.hi,0);for(let i=0;i<6;i++)box(s*20.2,H+2.6+i*.75,0,2.6,.04,.04,K.hi,0)});
 en(s*24.9,0,-6.3,s*Math.PI/2,()=>{muro(-5.2,5.2,H,12,1.1,S,[]);pil(-4.6,12.6,1.1,.5,.5);pil(4.6,12.6,1.1,.5,.5);{const y=H+4.6;muro(-1.9,1.9,y-.4,y+4.6,.12,S,[],{sin:1});en(0,0,.5,0,()=>{ext(mueveF(hueco('medio',1.9,3.7),0,y,T.Shape),.04,0,0,.1,0x5f5954,0);const q=mueveF(hueco('medio',1.9,3.7,.3),0,y,T.Shape);q.holes.push(mueveF(hueco('medio',1.9,3.7),0,y,T.Path));ext(q,.22,0,0,.08,M1);for(let i=0;i<7;i++){const a=Math.PI*(i+.5)/7;palo([0,y+2.75,.17],[Math.cos(a)*.86,y+2.75+Math.sin(a)*.86,.17],.05,0x9b9286,.09,5)}box(0,y-.22,.3,3,.2,.62,M1);box(0,y-.4,.26,2.6,.18,.5,M1);for(let i=0;i<7;i++){const u=(i-3)/3;palo([u*1.02,y-.4,.3],[u*.22,y-1.45+.12*Math.abs(u),.18],.13,M1,.06,6)}esf(0,y-1.56,.2,.13,M1)})}zoc(-5,5,.5);box(0,12,.1,10.6,.28,1.8,M1);box(0,12.28,.1,10.9,.22,2,M1)});
 en(s*20.2,0,-11,Math.PI,()=>{muro(-5,5,H,11,1.1,S,[],{perfil:roto(5,-5,11.2,1.2)})});
 /* costados con ventanas de arco */
 en(s*A,0,0,s*Math.PI/2,()=>{// eje local x: s>0 → -z ; s<0 → +z
  const q=z=>-s*z*1;const tramo=(z0,z1,vs,h)=>{const a=Math.min(q(z0),q(z1)),b=Math.max(q(z0),q(z1));muro(a,b,H,h,1.2,S,vs.map(v=>({...v,x:q(v.x)})),{perfil:roto(b,a,h,.55)})};
  tramo(-.6,-11,[{x:-6.3,y:H,w:2.7,h:6.2,k:'medio',m:.3,cm:M1,pasa:1}],10.6);
  tramo(-11,-32,[vent(-15.5),vent(-21.5),vent(-27.5)],10);tramo(-43,-60,[vent(-47.5),vent(-54)],9.7);
  tramo(-32,-43,[{x:-37.5,y:H,w:4.6,h:7.4,k:'medio',m:.34,cm:M1,pasa:1}],10.4);
  for(const z of[-12.6,-18.5,-24.5,-30.5,-44.5,-50.8,-57.5]){for(const l of[1,-1]){box(q(z),H,l*.75,1.1,8.2,.5,S);box(q(z),H,l*.82,1.4,1,.66,S);box(q(z),H+7.9,l*.8,1.4,.24,.7,M1);box(q(z),H+8.15,l*.82,1.6,.2,.86,M1)}}});
 /* brazos del crucero */
 en(s*23.3,0,-37.5,s*Math.PI/2,()=>{muro(-5.6,5.6,H,10.4,1.2,S,[vent(0,2.5,5.4)],{perfil:roto(5.6,-5.6,10.6,.9)});pil(-4.9,10.9,1.1,.5,.55);pil(4.9,10.9,1.1,.5,.55);zoc(-5.4,5.4,.55)});
 for(const z of[-32,-43])en(s*19.2,0,z,0,()=>muro(-4.2,4.2,H,10,1.1,S,[],{perfil:roto(4.2,-4.2,10,.9)}));
 /* torreones del fondo, de ocho lados */
 en(s*18.4,0,-66,0,()=>{cil(0,-.3,0,5.6,H+.3,'base',5.4,8);for(let i=0;i<8;i++){const a=i*Math.PI/4;if(Math.cos(a+ (s>0?Math.PI*.75:Math.PI*.25))>.85&&0)continue;const hacia=Math.abs(((a-(s>0?-Math.PI/4+Math.PI/2*0:0))))<0;en(Math.sin(a)*4.4,0,Math.cos(a)*4.4,a,()=>{const abre=(s>0&&i===7)||(s<0&&i===1);muro(-1.95,1.95,H,10.4,.9,S,[abre?{x:0,y:H,w:1.7,h:4.2,k:'medio',m:.2,cm:M1,pasa:1}:i%2?vent(0,1.5,4,H+2.6):vent(0,1.5,4,H+2.6,'')]);box(0,10.4,.05,4.1,.24,1.4,M1);box(0,10.64,.05,4.3,.2,1.6,M1);box(1.85,H,.3,.7,8.6,.7,S)})}});
}
/* ábside curvo */
{const n=11;for(let i=0;i<n;i++){const a=Math.PI/2+(i+.5)*Math.PI/n,x=Math.sin(a)*A,z=FZ+Math.cos(a)*A,w=2*A*Math.tan(Math.PI/n/2);if(Math.abs(Math.abs(x)-14.6)<.35&&0)continue;en(x,0,z,a,()=>{caja(-w/2-.2,-.3,-1,w/2+.2,H,1,'base');const lat=i===0||i===n-1;muro(-w/2-.05,w/2+.05,H,9.6,1.1,S,lat?[{x:0,y:H,w:1.7,h:4.2,k:'medio',m:.2,cm:M1,pasa:1}]:i%2?[vent(0,2,4.8)]:[],{perfil:roto(w/2+.05,-w/2-.05,9.7,.5)});for(const l of[1,-1]){box(w/2,H,l*.7,.95,7.9,.45,S);box(w/2,H+7.7,l*.74,1.25,.24,.62,M1);box(w/2,H+7.95,l*.76,1.45,.2,.78,M1)}});if(i%3===1)mata(x,9.5,z,4)}}
/* escalera inconclusa dentro de la torre izquierda */
en(-20.6,H,-6.4,Math.PI/2,()=>{for(let i=0;i<9;i++)box(-3.1,0,3.2-i*.42,1.7,.3+i*.32,.45,'laja');for(let i=0;i<10;i++)box(-1.9+i*.4,0,-1.2,.42,3.1+i*.3,1.6,'laja');en(.4,0,-.4,0,()=>muro(-1.9,1.9,0,2.62,.5,S,[{x:0,y:0,w:2.1,h:2.4,k:'medio',m:.24,cm:M1,f:'n'}],{sin:1}));cho(-3.9,2.2,-2.1,3.5,1)});
/* jardín: estanque, senderos y plantas */
const EX=1.5,EZ=-13.5;
{const e=(a,b,y,c)=>{const g=new T.CircleGeometry(1,40);g.scale(a,b,1);g.rotateX(-Math.PI/2);put(at(g,EX,y,EZ),c,0)};e(5.6,3.5,H+.02,0x4d7f86);for(let i=0;i<30;i++){const a=i/30*Math.PI*2;const g=new T.CylinderGeometry(.55+R()*.25,.6,.14,7);g.scale(1.1,1,.8);put(at(g,EX+Math.cos(a)*6,H+.06,EZ+Math.sin(a)*3.9),i%3?0xaaa296:0x8f887c)}
 for(let i=0;i<46;i++){const a=2.3+R()*1.9,r=.35+R()*.6;const g=new T.CircleGeometry(.24+R()*.12,7);g.rotateX(-Math.PI/2);put(at(g,EX+Math.cos(a)*5.1*r,H+.05+i*.0006,EZ+Math.sin(a)*3.1*r),i%2?0xa9bd45:0x8fa83c,0)}
 for(const y of[0,.55])box(EX,H+y,EZ,1,.5,.75,0x9a9184);cil(EX,H+1.08,EZ,.95,.14,0xb9b0a2,.95,20);cho(EX-5.8,EX+5.8,EZ-3.2,EZ+3.2,1);cho(EX-3.8,EX+3.8,EZ-4,EZ+4,1)}
const G=(x,z,o)=>t.gran(x,z,o);
G(-7.5,-31,{h:9,r:.42,s:3,n:2});G(8.5,-47,{h:10,r:.45,s:8,n:2,c:[K.vo,K.ve]});G(-6,-55,{h:8,r:.35,s:11,n:2,c:[K.vl,K.ve]});
// planta de abanico junto al muro
en(9.8,H,-24,0,()=>{for(let k=0;k<3;k++){const x=(k-1)*.7;palo([x,0,k*.3],[x*1.5,2.6+k*.3,k*.3],.17,0x7a4b33,.14);for(let i=0;i<8;i++){const a=(i-3.5)*.42,l=2.6;const g=new T.CircleGeometry(1,9);g.scale(.42,l/2,1);g.translate(0,l/2+.7,0);g.rotateZ(-a);g.rotateY(k*.9);put(at(g,x*1.5,2.4+k*.3,k*.3),i%2?K.ve:0x79a84b,0);palo([x*1.5,2.4+k*.3,k*.3],[x*1.5+Math.sin(a)*.9*Math.cos(k*.9),2.4+k*.3+Math.cos(a)*.9,k*.3-Math.sin(a)*.9*Math.sin(k*.9)],.04,K.vl)}}});t.red(9.8,-24,1);
en(12.3,H,-16,0,()=>{box(0,0,0,.75,.12,.75,0x6b3d2c);box(0,.1,0,.4,3.6,.34,0x7d4632);for(let i=0;i<4;i++)box(.02,1.3+i*.42,.18,.2,.26,.12,0x4e2a20)});t.red(12.3,-16,.45);
en(-10,H,-20.5,.1,()=>{box(0,0,0,.2,3,.14,0x6b4630);box(0,2.1,0,1.4,.2,.14,0x6b4630)});t.red(-10,-20.5,.3);
for(const[x,z,r]of[[-8,-10,1.57],[9.5,-9.5,-1.57],[6.4,-29,-.6],[-9.5,-42,1.4]])t.banca(x,z,r,0xb0a797);
t.seto(-12.6,-25,-12.6,-31,.8);t.seto(3.5,-36,8.5,-37,.8);for(const[x,z]of[[-10,-20.5],[10,-29],[-3.5,-24],[5.5,-41],[-9,-48],[1,-60],[11.8,-19]])t.flores(x,z+1,1.4,9);
/* jardín del costado izquierdo, según las fotos de 2023 */
{const A1=0xb7be3f,A2=0x9caf3c,sb=(x0,z0,x1,z1,h=.8,g=.9)=>{const l=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(l/.8));for(let i=0;i<n;i++){const k=(i+.5)/n,x=mix(x0,x1,k),z=mix(z0,z1,k);roca(x,h*.48,z,.6,h*.62,g*.68,i%3===1?A2:A1,i+3,2)}const a=Math.abs(x1-x0)>Math.abs(z1-z0);cho(Math.min(x0,x1)-(a?0:g/2),Math.max(x0,x1)+(a?0:g/2),Math.min(z0,z1)-(a?g/2:0),Math.max(z0,z1)+(a?g/2:0),1)};
 sb(-35.6,-9,-35.6,-15,1.3);sb(-35,-15.5,-29.5,-15.5,1);sb(-33.5,-18,-28,-18,.75);sb(-28.6,-6,-28.6,-11.5,.7);sb(-31.8,-23.5,-28.4,-23.5,.7);sb(-35.4,-26,-32.4,-26,.8);
 for(const[x,z,c]of[[-31.5,-6,A1],[-26.6,-21.5,K.ve]]){cil(x,0,z,.1,1.1,K.tr,.08,7,0);const g=new T.IcosahedronGeometry(1.1,2);g.scale(1,.72,1);put(at(g,x,1.9,z),c,0);t.red(x,z,.3)}
 {const g=new T.ConeGeometry(1.1,1.9,12);put(at(g,-30.5,1.35,-12.4),A2,0);cil(-30.5,0,-12.4,.12,.6,K.tr);t.red(-30.5,-12.4,.9)}
 for(let i=0;i<8;i++)roca(-33.8+Math.sin(i*2.2)*1.1,1.2+(i%3)*.55,-31+Math.cos(i*2.2)*1.1,.9,.8,.9,i%2?0x9c2b38:0xb23a3f,i,1);t.red(-33.8,-31,1.6);
 // planta de rayas y pastos
 for(let k=0;k<11;k++){const x=-27.6-k*.62,z=-3.2+.2*Math.sin(k);for(let i=0;i<6;i++){const a=i*1.05+k;palo([x,0,z],[x+Math.cos(a)*.34,.34+.1*(i%2),z+Math.sin(a)*.34],.03,i%2?0xdfe3b4:0x7f9f52,.006,4)}}
 // celestina y lantana
 for(let i=0;i<12;i++){const a=i*2.4,q=.25*Math.sqrt(i),x=-34.6+Math.cos(a)*q*1.4,z=-1.6+Math.sin(a)*q*1.4;roca(x,.5+(i%4)*.38,z,.55,.45,.55,i%2?K.vo:K.ve,i,1);for(let k=0;k<2;k++)esf(x+Math.cos(a+k)*.5,.75+(i%4)*.4,z+Math.sin(a+k)*.5,.13,0x9fc0e6,[1,.8,1],6)}t.red(-34.6,-1.6,1.2);
 for(let i=0;i<14;i++){const a=i*2.4,q=.24*Math.sqrt(i),x=-24.6+Math.cos(a)*q*1.3,z=3.6+Math.sin(a)*q*1.3;roca(x,.3+.12*(i%2),z,.42,.32,.42,K.vo,i,0);esf(x,.68+.1*(i%2),z,.13,i%4?0xe8b530:0xe08a2c,[1,.8,1],6)}t.red(-24.6,3.6,1.1);
 // mojón blanco con la concha
 for(const[r,h,c]of[[2.5,.12,0xa39b90],[2.3,.22,0x8b857c]])cil(-20.2,0,-15.6,r,h,c,r*.96,28);en(-20.2,.22,-15.6,-Math.PI/2,()=>{box(0,0,0,.72,.14,.72,0xc9c3b6);ext(forma([[-.27,0],[.27,0],[.2,1.35],[-.2,1.35]]),.42,0,.14,-.21,0xe4dfd2);t.letrero('concha',0,1.12,.216,.26,.26,(g,w,h)=>{g.fillStyle='#27477e';g.fillRect(0,0,w,h);g.strokeStyle='#e8c23f';g.lineWidth=w*.05;for(let i=0;i<7;i++){const a=-.95+i*.317;g.beginPath();g.moveTo(w*.2,h*.5);g.lineTo(w*(.2+.62*Math.cos(a)),h*(.5+.42*Math.sin(a)));g.stroke()}})});t.red(-20.2,-15.6,1.2);
 // piedras labradas sueltas
 for(let i=0;i<7;i++)en(-17.8-i*1.05,0,2.1+.25*Math.sin(i*3),i*.5,()=>box(0,0,0,.7,.32+.12*(i%3),.5,i%2?0x8d857c:0x9c9489));cho(-24.6,-17.4,1.7,2.6,1)}
/* plaza y ciudad */
for(const x of[-28,-14.5,14.5,28])t.farol(x,8.5);for(const x of[-21,21])for(const z of[7,8.2])t.banca(x,z+(z>7.5?2:0),0,0x8f8678);
for(const[x,z]of[[-9,6.4],[-6.2,7],[7.2,6.2],[21,3.4]])for(let i=0;i<9;i++){const a=i*.7;palo([x,0,z],[x+Math.cos(a)*.5,.75+R()*.35,z+Math.sin(a)*.5],.022,0x7c6a55,.008,4)}
G(-33,-40,{h:19,r:.6,s:21,n:3,c:[0x9aa85a,0x7f9650,0x86a05a],tr:0xa1917c});G(32,-30,{h:12,r:.5,s:5,c:[K.vo,0x55783f]});G(-31,-54,{h:12,r:.5,s:9});G(31,2,{h:9,r:.4,s:14,n:2,c:[0x4f7245,0x5d8250]});
const tipo=(x,z)=>{const u=Math.abs(x);if(dentro(x,z)){const c=Math.hypot((x-EX)/7.4,(z-EZ)/5.2);if(c<1||u<1.3+.3*Math.sin(z*.5)&&z>-58&&z<-17||z>-3.2&&u<13||Math.abs(z+37.5)<1.1)return'a';return'z'}
 if(z>4.6&&z<30)return z<9.4?'a':u<20||z>20?'d':'a';if(z>=30&&z<33)return'b';if(z>=33&&z<41)return'c';if(u>37&&u<40)return'b';if(u>=40&&u<47)return'c';if(z<-80&&z>-83)return'b';if(z<=-83&&z>-90)return'c';return u>=47||z>=41||z<=-90?'l':'z'};
t.tierra([-40,-76,40,32],[-150,-190,150,130],tipo);t.zacate(1500,-37,37,-79,4,(x,z)=>tipo(x,z)==='z');
t.ronda(58,82,0,-25,(x,z)=>Math.abs(x)>54||z<-97||z>48);t.bosque([[-36,24,1],[36,25,1.05],[-36.5,-68,1.1],[36,-66,1],[-52,60,1.2],[50,58,1.1],[-60,-100,1.3],[58,-104,1.2]]);
t.cerros(0,[[330,24,66,0x8fb3bd,.8],[262,14,38,0x86a98a,1.1],[214,2,14,0x86a765,2.1]]);
return t.arma()}
