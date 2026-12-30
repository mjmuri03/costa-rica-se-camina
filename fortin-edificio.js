// El Fortín de Heredia. Dibujado con las medidas de la planta y el corte publicados por Axxis10 en Wikimedia Commons (2010).
import {T,taller,DIB,K,azar,mix} from './taller.js';
const BL=0xf6f0e2,GR=0x9a9283,B=3.32;
export function construye(){
const AX=0,AZ=17;// anfiteatro
const terreno=(x,z)=>{const d=Math.hypot(x-AX,z-AZ);if(d<10.6&&z<AZ+3)return -1.9+Math.max(0,Math.ceil((d-5.2)/1.08))*.38-(d<5.2?0:0);return 0};
const t=taller({terreno:(x,z)=>Math.hypot(x-AX,z-AZ)<10.9&&z<AZ+3?-2.3:0,dib:{lad:DIB.ladrillo(['#c08464','#b27555','#cb9474','#a86a4d','#d0a283'],'#e0cfae',.06),pie:DIB.mampuesto(['#6f6a62','#827b70','#5f5a53','#938b7e'],'#cdbd9d'),zin:DIB.zinc('#b2473d','#93382f'),lad2:DIB.ladrillo(['#b8613f','#a95636','#c56f4b'],'#c9a988'),cem:DIB.repello('#b9b1a2',['rgba(150,143,130,.4)','rgba(208,201,187,.45)'],14)}});
const{en,box,caja,cil,esf,torno,palo,viga,roca,muro,faldon,ext,hueco,mueveF,forma,cho,red,put,at}=t;
const oval=(w,h,x=0,y=0,Cl=T.Shape)=>{const s=new T.Shape();const r=w/2,k=h/2-r;s.moveTo(-r,-k);s.absarc(0,-k,r,Math.PI,Math.PI*2);s.lineTo(r,k);s.absarc(0,k,r,0,Math.PI);s.closePath();return mueveF(s,x,y,Cl)};
// tronera: boca ancha hacia afuera, blanca, con la abertura chica al fondo
const tron=(x,y,z,w=.42,h=.62,q=.05)=>{ext(oval(w,h,x,y),.05,0,0,z-.02,BL);ext(oval(w*.78,h*.82,x,y),.05,0,0,z+.012,0xe3dac6,0);ext(oval(w*.26,h*.4,x+w*.12,y),.05,0,0,z+.03,K.ne,0)};
/* base cuadrada de piedra con hombros curvos */
caja(-B-.25,0,-B-.25,B+.25,.45,B+.25,GR);
for(let i=0;i<4;i++)en(0,0,0,i*Math.PI/2,()=>{const s=new T.Shape();s.moveTo(-B,.4);s.lineTo(B,.4);s.lineTo(B,3.6);s.quadraticCurveTo(B-.12,4.75,B-.95,5.25);s.lineTo(B-1.1,5.75);s.lineTo(-B+1.1,5.75);s.lineTo(-B+.95,5.25);s.quadraticCurveTo(-B+.12,4.75,-B,3.6);s.closePath();if(i===0||i===1)s.holes.push(mueveF(hueco('bajo',1.05,2.1),-1.55*(i?-0:1)+(i?0:0),.45,T.Path));ext(s,.6,0,0,B-.6,'pie');
 const c=[[B,3.6],[B-.06,4.2],[B-.3,4.75],[B-.95,5.25],[B-1.1,5.78]];for(const d of[-1,1])for(let k=0;k<4;k++)viga([d*c[k][0],c[k][1],B-.3],[d*c[k+1][0],c[k+1][1],B-.3],.78,.2,GR);viga([-B+1.1,5.8,B-.3],[B-1.1,5.8,B-.3],.85,.2,GR);
 // racimos de troneras
 for(const d of[-1,1]){for(let k=0;k<4;k++)tron(d*(1.0+k*.52),3.85-(k===0||k===3?.0:-.05),B,.44,.72);for(let k=0;k<3;k++)tron(d*(1.26+k*.52),3.12,B,.44,.72)}
 // ménsula con voluta
 box(0,4.15,B+.14,.62,1.55,.3,GR);box(0,5.7,B+.2,.85,.16,.5,GR);{const g=new T.CylinderGeometry(.2,.2,.7,14);g.rotateZ(Math.PI/2);put(at(g,0,5.72,B+.42),GR);const h=new T.TorusGeometry(.1,.035,5,12);h.rotateY(Math.PI/2);for(const d of[-1,1])put(at(h.clone(),d*.36,5.72,B+.42),BL,0)}
 if(i<2){const x=i?0:-1.55;ext(mueveF(hueco('bajo',1.4,2.3),x,.45,T.Shape),.05,0,0,B-.02,BL);ext(mueveF(hueco('bajo',1.05,2.05),x,.45,T.Shape),.08,0,0,B-.0,0x3b322b);for(let k=0;k<4;k++)box(x+(k-1.5)*.24,.45,B+.09,.03,1.8,.03,K.hi,0)}else tron(0,2.1,B,.6,.9)});
cho(-B-.25,B+.25,-B-.25,B+.25);
/* torrecilla de esquina */
{const x=-B+.05,z=-B+.05;cil(x,0,z,1.5,4.6,'pie',1.4,18);cil(x,4.6,z,1.62,.18,GR,1.62,18);for(let i=0;i<9;i++){const a=i*Math.PI*2/9;box(x+Math.sin(a)*1.4,4.78,z+Math.cos(a)*1.4,.42,.4,.42,'pie')}red(x,z,1.6)}
/* cuerpo cilíndrico de ladrillo */
const R=2.99;cil(0,5.7,0,R+.12,.3,GR,R+.05,36);cil(0,5.9,0,R,5.05,'lad',R,40);for(const[y,r]of[[10.95,.12],[11.12,.26],[11.27,.16]])cil(0,y,0,R+r,.15,GR,R+r,36);
const alr=(a,y,f)=>en(Math.sin(a)*(R-.02),y,Math.cos(a)*(R-.02),a,f);
for(let i=0;i<16;i++){const a=i*Math.PI/8+Math.PI/16;for(const y of[6.75,9.05])if(!(Math.abs(Math.sin(a*2))<.2&&y<7))alr(a,y,()=>tron(0,0,0,.36,.52));for(const y of[7.45,9.95])if(!(Math.abs(Math.sin((a+Math.PI/16)*2))<.2&&y<8))alr(a+Math.PI/16,y,()=>tron(0,0,0,.36,.52))}
for(let i=0;i<4;i++)alr(i*Math.PI/2,7,()=>{ext(oval(.95,1.55),.1,0,0,0,BL);ext(oval(.55,1.1),.12,0,0,0,K.ne,0);// medialuna blanca bajo el óvalo
 const s=new T.Shape();s.absarc(0,-.55,1.22,Math.PI*1.0,Math.PI*2,false);s.absarc(0,-.45,.92,Math.PI*2,Math.PI*1.0,true);s.closePath();ext(s,.16,0,0,.05,BL)});
/* remate de ocho lados con ventanas de ocho lóbulos y baranda */
cil(0,11.4,0,2.86,1.85,'lad',2.86,8);{const q=2.86*Math.cos(Math.PI/8);for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8;en(Math.sin(a)*q,12.32,Math.cos(a)*q,a,()=>{for(const[r,z,c]of[[.27,.0,BL],[.19,.06,0x57504a]]){for(let k=0;k<4;k++){const b=k*Math.PI/2;const g=new T.CylinderGeometry(r,r,.1,14);g.rotateX(Math.PI/2);put(at(g,Math.cos(b)*.24,Math.sin(b)*.24,z),c,0)}box(0,-.2,z,.4,.4,.1,c,0)}})}}
cil(0,13.24,0,2.98,.14,GR,2.98,8);for(let i=0;i<8;i++){const p=k=>[Math.sin(k*Math.PI/4)*2.7,Math.cos(k*Math.PI/4)*2.7],a=p(i),b=p(i+1);palo([a[0],13.3,a[1]],[a[0],14.45,a[1]],.035,K.hi);for(const y of[13.6,13.85,14.1,14.42])palo([a[0],y,a[1]],[b[0],y,b[1]],.02,K.hi)}
torno([[.9,0],[.8,.12],[.3,.3],[0,.36]],0,13.38,0,0x8a8578,16);
/* zacate con verja y anfiteatro */
{const n=26;for(let i=0;i<n;i++){const a=-Math.PI*.5+ (i+.5)/n*Math.PI,q=11.4,x=AX+Math.sin(a)*q,z=AZ-Math.cos(a)*q;en(x,0,z,-a,()=>{box(0,0,0,1.45,.32,.35,'cem');for(let k=0;k<6;k++)box((k-2.5)*.23,.32,0,.03,1.05,.03,K.hi,0);for(const y of[.5,1.25])box(0,y,0,1.45,.05,.05,K.hi,0);cho(-.75,.75,-.2,.2,1)})}
 for(const a of[-1.45,-.75,0,.75,1.45]){const x=AX+Math.sin(a)*11.4,z=AZ-Math.cos(a)*11.4;box(x,0,z,.55,2.15,.55,'lad2');box(x,2.15,z,.7,.12,.7,GR);cil(x,2.27,z,.05,.35,K.hi,.05,8);esf(x,2.9,z,.3,0xfdf8e8);red(x,z,.4)}
 for(let r=0;r<5;r++){const d=5.2+r*1.08,y=-1.9+(r+1)*.38;const s=new T.Shape();s.absarc(0,0,d+1.1,0,Math.PI);s.absarc(0,0,d,Math.PI,0,true);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:.42,bevelEnabled:false,curveSegments:40});g.rotateX(-Math.PI/2);put(at(g,AX,y-.42,AZ),0xc0b8a8);for(const q of[-1,1])caja(Math.min(q*d,q*(d+1.1)),y-.42,AZ,Math.max(q*d,q*(d+1.1)),y,AZ+3,0xc0b8a8)}caja(-5.3,-2.12,AZ,5.3,-1.88,AZ+3,0xbd6f52);caja(-11,-2.2,AZ+3,11,.45,AZ+3.35,'cem');cho(-11,11,AZ+2.95,AZ+3.4,1);{const s=new T.Shape();s.absarc(0,0,11.7,0,Math.PI);s.absarc(0,0,10.55,Math.PI,0,true);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:.3,bevelEnabled:false,curveSegments:48});g.rotateX(-Math.PI/2);put(at(g,AX,-.28,AZ),0xcfc7b6)}
 cil(AX,-2.1,AZ,5.3,.22,0xbd6f52,5.3,40);for(let i=0;i<=26;i++){const a=-1.45+i/26*2.9,x=AX+Math.sin(a)*4.7,z=AZ-Math.cos(a)*4.7;palo([x,-1.9,z],[x,-1,z],.022,K.hi);if(i<26){const b=-1.45+(i+1)/26*2.9;for(const y of[-1.05,-1.6])palo([x,y,z],[AX+Math.sin(b)*4.7,y,AZ-Math.cos(b)*4.7],.02,K.hi)}if(i%2===0&&Math.abs(a)>.35)red(x,z,.28)}}
for(const s of[-1,1])caja(Math.min(s*10.55,s*11.7),-2,AZ,Math.max(s*10.55,s*11.7),.02,AZ+3,0xcfc7b6);
t.seto(-9.5,-4.4,-4.6,-4.4,1.3,1.1,0x7f9a52);t.flores(-4.9,4.2,1,7,[0x8f6fb5,0xc85a8a]);t.flores(5,4.4,1.1,8,[0x8f6fb5,0xd9a03b]);for(const x of[-7.5,7.8])t.seto(x,2,x,-3,.8);
/* edificios de ladrillo con techo rojo, a un lado y atrás */
const casa=(x0,z0,x1,z1,h)=>{const w=x1-x0,d=z1-z0,mx=(x0+x1)/2,mz=(z0+z1)/2;for(const[a,l,cx,cz]of[[0,w,mx,z1],[Math.PI,w,mx,z0],[Math.PI/2,d,x1,mz],[-Math.PI/2,d,x0,mz]])en(cx,0,cz,a,()=>{const n=Math.round(l/3.4),v=[];for(let i=0;i<n;i++)v.push({x:(i+.5)*l/n-l/2,y:i===Math.floor(n/2)?0:1.1,w:1.15,h:i===Math.floor(n/2)?2.7:1.7,k:'bajo',m:.13,cm:BL,f:i===Math.floor(n/2)?'p':'v'});muro(-l/2,l/2,0,h,.4,'lad2',v)});const o=.9,r=h+Math.min(w,d)*.2;if(w>d){faldon([[x0-o,h,z1+o],[x1+o,h,z1+o],[x1-d/2,r,mz],[x0+d/2,r,mz]],'zin',{liso:1});faldon([[x1+o,h,z0-o],[x0-o,h,z0-o],[x0+d/2,r,mz],[x1-d/2,r,mz]],'zin',{liso:1});faldon([[x1+o,h,z1+o],[x1+o,h,z0-o],[x1-d/2,r,mz]],'zin',{liso:1});faldon([[x0-o,h,z0-o],[x0-o,h,z1+o],[x0+d/2,r,mz]],'zin',{liso:1})}else{faldon([[x1+o,h,z1+o],[x1+o,h,z0-o],[mx,r,z0+w/2],[mx,r,z1-w/2]],'zin',{liso:1});faldon([[x0-o,h,z0-o],[x0-o,h,z1+o],[mx,r,z1-w/2],[mx,r,z0+w/2]],'zin',{liso:1});faldon([[x0-o,h,z1+o],[x1+o,h,z1+o],[mx,r,z1-w/2]],'zin',{liso:1});faldon([[x1+o,h,z0-o],[x0-o,h,z0-o],[mx,r,z0+w/2]],'zin',{liso:1})}};
casa(-34,-16,-11,-6,4.4);casa(-34,-6,-25,18,4.2);
/* parque */
for(const[x,z,h,s]of[[13,-3,10,3],[21,8,12,5],[-17,9,11,8],[17,22,12,11],[-19,26,11,14],[12,-14,12,17],[26,-8,11,19],[-3,-14,12,23]])t.gran(x,z,{h,r:.45,s,n:3,c:s%2?[K.ve,K.vo,K.vl]:[K.vo,0x5d8250,K.ve]});t.palma(-9.5,-1.5,8);t.palma(24,17,9);
for(const[x,z,r]of[[14.5,14,-1.4],[-14.5,16,1.4],[9,28,Math.PI],[-9,28,Math.PI]])t.banca(x,z,r);t.farol(6,29);t.farol(-6,29);t.farol(16,1);
const tipo=(x,z)=>{const d=Math.hypot(x-AX,z-AZ);if(d<12.8&&z<AZ+3.2)return d<11?'a':'a';if(Math.abs(x)<5.2&&Math.abs(z)<5||d<12.8)return'l';if(z>20&&z<31)return'a';if(z>=31&&z<31.7||z<=-18&&z>-18.7)return'b';if(z>=31.7&&z<39||z<=-18.7&&z>-26)return'c';if(Math.abs(x-14.5)<1.4&&z<21&&z>-18||Math.abs(x+13.5-Math.sin(z*.2))<1.3&&z>-5&&z<21||Math.abs(z+7.5)<1.1&&x>-9&&x<15)return'a';if(x>31&&x<31.7)return'b';if(x>=31.7&&x<39)return'c';return x>39||x<-38||z>39||z<-26?'l':'z'};
t.tierra([-38,-28,40,42],[-160,-170,170,160],tipo,.5);t.zacate(1400,-24,31,-18,30,(x,z)=>tipo(x,z)==='z');
// parroquia al fondo
en(6,0,-52,0,()=>{box(0,0,0,20,9,30,0xd8cfbd);faldon([[10.6,9,15.4],[10.6,9,-15.4],[0,13,-15.4],[0,13,15.4]],0x9b4a3c,{liso:1});faldon([[-10.6,9,-15.4],[-10.6,9,15.4],[0,13,15.4],[0,13,-15.4]],0x9b4a3c,{liso:1});for(const s of[-1,1]){box(s*8,0,15,5,12.5,5,0xd8cfbd);cil(s*8,12.5,15,1.9,2.6,0xcfc5b1,1.9,8);torno([[2,0],[1.7,1],[.8,1.8],[0,2.1]],s*8,15.1,15,0x9b4a3c,8,1)}});
t.ronda(50,62,0,0,(x,z)=>(Math.abs(x)>44||z>46||z<-32)&&!(Math.abs(x-6)<20&&z<-30));t.bosque([[-44,30,1.2],[46,30,1.1],[-50,-26,1.3],[48,-24,1.2],[30,48,1],[-24,50,1.1]]);
t.cerros(0,[[330,40,86,0x8fb3bd,.7],[262,18,46,0x86a98a,1.1],[214,2,14,0x86a765,2.1]]);
const Gm=t.arma(),s0=Gm.userData.suelo;Gm.userData.suelo=(x,z)=>Math.hypot(x-AX,z-AZ)<10.7&&z<AZ+3?terreno(x,z):s0(x,z);return Gm}
