// Ruinas de Santiago Apóstol, Cartago. Planta de OpenStreetMap, alzados medidos sobre fotos de Daniel Vargas (2010).
import {T,taller,DIB,K,azar,ss,mix,mancha,tela} from './taller.js';
const H=1.8,A=15,FZ=-60;
const dentro=(x,z)=>{const u=Math.abs(x);if(z<=-.4&&z>=FZ&&u<=A)return 1;if(u<=24.6&&z<=-2&&z>=-11)return 1;if(u<=23&&z<=-32&&z>=-43)return 1;if(z<FZ&&x*x+(z-FZ)**2<A*A)return 1;if((u-18.4)**2+(z+66)**2<25)return 1;return 0};
export function construye(){
const terreno=(x,z)=>dentro(x,z)?H:0;
const t=taller({terreno,dib:{sil:DIB.sillar(),base:DIB.mampuesto(['#8d8170','#7c7162','#998c79','#6f6557'],'#a3947b'),laja:DIB.sillar(['#a7a096','#989187','#b5aea2'],'#7a7266',4,4,.8,.7,1.5,.1)}});
const{en,box,caja,cil,esf,torno,palo,viga,roca,muro,gradas,rampa,piso,ext,hueco,mueveF,forma,cho,put,at}=t,S='sil',R=azar(12),M1=0xb7ab98;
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
// ángeles con escudo y placas
for(const x of[-5.35,5.35]){box(x,10.2,.85,1.9,.2,.5,M1);en(x,9.35,.72,0,()=>{esf(0,.42,.06,.2,M1,[1,1.1,.7]);ext(forma([[-.3,.25],[.3,.25],[.3,-.25],[0,-.6],[-.3,-.25]]),.14,0,0,0,0xcfc3ad);for(const s of[-1,1])for(let i=0;i<4;i++)viga([s*.25,.2,.03],[s*(.75-.05*i),.62-.27*i,.03],.1,.14,M1)});box(x,H+2.6,.72,1.15,.95,.08,0x4a4640)}
mata(-10.4,11.1,.2,5);mata(9.8,11,.3,4);mata(1.8,11,.2,3);mata(-14.6,12,.8,2);mata(6.9,12.1,.8,2);
// cruz de hierro, viga y campana
palo([0,11,0],[0,15.6,0],.07,0x7a5236,.05);palo([-.95,14.2,0],[.95,14.2,0],.055,0x7a5236);
box(0,H+5.05,0,3.7,.2,.18,0x7a4a30);torno([[0,.95],[.18,.95],[.27,.8],[.3,.45],[.36,.2],[.5,0],[.46,.02],[.3,.25],[.24,.7],[0,.8]],0,H+3.75,0,0x5f6b57,22);for(const s of[-1,0,1])palo([s*.6,H+5.05,0],[s*.15,H+4.7,0],.025,K.hi);
// rejas abiertas hacia adentro
for(const x of[-10.4,0,10.4])for(const s of[-1,1])en(x+s*1.6,H,-.6,s*1.25+Math.PI/2*(1-1),()=>{for(let i=0;i<7;i++)box(0,.05,-.1-i*.22,.03,2.4+.5*Math.sin(i/6*1.5),.03,K.hi,0);box(0,.3,-.8,.04,.05,1.5,K.hi,0);box(0,2.1,-.8,.04,.05,1.5,K.hi,0)});
/* torres laterales con ventana */
const vent=(x,w=2.3,h=5,y=H+2.2,f)=>({x,y,w,h,k:'medio',m:.26,cm:M1,f});
for(const s of[-1,1]){
 en(0,0,-1.65,0,()=>{const a=Math.min(s*16,s*25),b=Math.max(s*16,s*25);muro(a,b,H,12,1.2,S,[vent(s*20.2,2.6,5.2,H+2,'')]);const p=x=>{pil(x,12.6,1.15,.5,.55)};p(s*24.3);p(s*22.8);p(s*17.2);zoc(a,b,.55);box((a+b)/2,12,.1,9.4,.28,1.9,M1);box((a+b)/2,12.28,.1,9.7,.22,2.1,M1);for(let i=-3;i<4;i++)box(s*20.2+i*.36,H+2,0,.04,4.6,.04,K.hi,0);for(let i=0;i<6;i++)box(s*20.2,H+2.6+i*.75,0,2.6,.04,.04,K.hi,0)});
 en(s*24.9,0,-6.3,s*Math.PI/2,()=>{muro(-5.2,5.2,H,12,1.1,S,[]);pil(-4.6,12.6,1.1,.5,.5);pil(4.6,12.6,1.1,.5,.5);pil(0,12.6,1.1,.5,.5);zoc(-5,5,.5);box(0,12,.1,10.6,.28,1.8,M1);box(0,12.28,.1,10.9,.22,2,M1)});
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
/* plaza y ciudad */
for(const x of[-28,-14.5,14.5,28])t.farol(x,8.5);for(const x of[-21,21])for(const z of[7,8.2])t.banca(x,z+(z>7.5?2:0),0,0x8f8678);
for(const[x,z]of[[-9,6.4],[-6.2,7],[7.2,6.2],[21,3.4],[-22,3.6]])for(let i=0;i<9;i++){const a=i*.7;palo([x,0,z],[x+Math.cos(a)*.5,.75+R()*.35,z+Math.sin(a)*.5],.022,0x7c6a55,.008,4)}
G(-33,-14,{h:13,r:.5,s:21,n:3,c:[0x8ba67a,0x79956b],tr:0xa1917c});G(32,-30,{h:12,r:.5,s:5,c:[K.vo,0x55783f]});G(-31,-52,{h:12,r:.5,s:9});G(31,2,{h:9,r:.4,s:14,n:2,c:[0x4f7245,0x5d8250]});
const tipo=(x,z)=>{const u=Math.abs(x);if(dentro(x,z)){const c=Math.hypot((x-EX)/7.4,(z-EZ)/5.2);if(c<1||u<1.3+.3*Math.sin(z*.5)&&z>-58&&z<-17||z>-3.2&&u<13||Math.abs(z+37.5)<1.1)return'a';return'z'}
 if(z>4.6&&z<30)return z<9.4?'a':u<20||z>20?'d':'a';if(z>=30&&z<33)return'b';if(z>=33&&z<41)return'c';if(u>37&&u<40)return'b';if(u>=40&&u<47)return'c';if(z<-80&&z>-83)return'b';if(z<=-83&&z>-90)return'c';return u>=47||z>=41||z<=-90?'l':'z'};
t.tierra([-40,-76,40,32],[-150,-190,150,130],tipo);t.zacate(1500,-37,37,-79,4,(x,z)=>tipo(x,z)==='z');
t.ronda(58,82,0,-25,(x,z)=>Math.abs(x)>54||z<-97||z>48);t.bosque([[-36,24,1],[36,25,1.05],[-36.5,-68,1.1],[36,-66,1],[-52,60,1.2],[50,58,1.1],[-60,-100,1.3],[58,-104,1.2]]);
t.cerros(0,[[330,24,66,0x8fb3bd,.8],[262,14,38,0x86a98a,1.1],[214,2,14,0x86a765,2.1]]);
return t.arma()}
