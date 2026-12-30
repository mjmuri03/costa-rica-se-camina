// Templo de San Isidro Labrador, Vázquez de Coronado. Exterior medido sobre las fotos de Jimena Murillo (2026) y Julián Monge (2020); planta según OpenStreetMap; interior según fotos de Alonso Jiménez (2011) y de 2014.
import {T,taller,DIB,K,azar,mix,tela,mancha} from './taller.js';
const H=1.7,GR=0xa2a39f,GC=0xc0c1bc,OSC=0x57534c,CR=0xf1e6cd,CR2=0xe2d3b2,VINO=0x71303c,AZ=0x4c7cba,ORO=0xd6a94a,EST=0xd3cfc2,PI=Math.PI;
const N=4.6,A=10.9,F0=8.9,F1=17.6,ZC=-54;
export function construye(){
const terreno=(x,z)=>{const u=Math.abs(x);if(u<31&&z<5&&z>-74)return H;if(z>5)return 0;return Math.min(1.25,Math.max(0,(5-z)/70*1.25))};
const cemento=(b,l,s,k)=>[7,7,()=>tela(1024,1024,(g,W,Q)=>{const R=azar(k);g.fillStyle=b;g.fillRect(0,0,W,Q);for(let i=0;i<9;i++){g.fillStyle=l;mancha(g,90+R()*(W-180),80+R()*(Q-160),40+R()*60,R)}for(let i=0;i<46;i++){const x=R()*W,y=R()*Q*.6,h=80+R()*330,w=5+R()*16;const q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(0,s);q.addColorStop(1,'rgba(90,86,80,0)');g.fillStyle=q;g.fillRect(x,y,w,h)}})];
const vidrio=(C,k)=>[1.9,4.6,()=>tela(380,920,(g,W,Q)=>{const R=azar(k);for(let j=0;j<12;j++)for(let i=0;i<5;i++){g.fillStyle=i===0||i===4||j===0?C[0]:C[1+Math.floor(R()*(C.length-1))];g.fillRect(i*76,j*77,76,77)}g.strokeStyle='#ece9df';g.lineWidth=7;for(let i=0;i<=5;i++){g.beginPath();g.moveTo(i*76,0);g.lineTo(i*76,Q);g.stroke()}for(let j=0;j<=12;j++){g.beginPath();g.moveTo(0,j*77);g.lineTo(W,j*77);g.stroke()}})];
const t=taller({terreno,dib:{cem:cemento('#a6a7a3','rgba(190,191,186,.38)','rgba(92,92,90,.36)',17),cla:cemento('#c4c5c1','rgba(224,224,219,.45)','rgba(116,117,114,.32)',29),int:DIB.repello('#f0e4ca',['rgba(224,208,174,.4)','rgba(252,246,232,.5)'],8),roj:DIB.zinc('#bb4640','#973530'),
 vm:vidrio(['#8d7bb0','#dfe3e6','#cfd6df','#e7e4ea','#b9c8d6'],5),vv:vidrio(['#c99a3d','#4f8a72','#dfe6df','#7aa892','#3e7360','#e9e2c4'],8),va:vidrio(['#4f8fae','#e2d6a0','#8fb9a0','#dce5e6','#c9a24f'],12),
 vg:[1.4,4,()=>tela(350,1000,g=>{const R=azar(44),C=['#a23a3c','#2f5f9a','#d9a13b','#3f7f6d','#7c4b88','#e8d9a8'];g.fillStyle='#2f2a2a';g.fillRect(0,0,350,1000);for(let j=0;j<20;j++)for(let i=0;i<7;i++){g.fillStyle=C[Math.floor(R()*6)];g.fillRect(i*50+4,j*50+4,42,42)}for(let k=0;k<2;k++){const y=250+k*430;g.fillStyle='#f3e6c0';g.beginPath();g.ellipse(175,y,88,150,0,0,7);g.fill();g.strokeStyle='#2f2a2a';g.lineWidth=8;g.stroke();g.fillStyle=k?'#2f5f9a':'#a23a3c';g.beginPath();g.moveTo(175,y-70);g.lineTo(235,y+120);g.lineTo(115,y+120);g.fill();g.fillStyle='#e0b48c';g.beginPath();g.arc(175,y-72,30,0,7);g.fill()}})],
 bal:[.7,.8,()=>tela(224,256,g=>{g.fillStyle='#5d5952';g.fillRect(0,0,224,256);g.strokeStyle='#b4b1a7';g.lineWidth=20;g.strokeRect(0,0,224,256);g.lineWidth=16;g.beginPath();g.arc(112,128,80,0,7);g.stroke();g.lineWidth=15;for(let i=0;i<4;i++){const a=i*PI/2;g.beginPath();g.moveTo(112,128);g.lineTo(112+Math.cos(a)*78,128+Math.sin(a)*78);g.stroke()}g.fillStyle='#b4b1a7';g.beginPath();g.arc(112,128,20,0,7);g.fill()})],
 agu:[1.8,1.6,()=>tela(288,256,g=>{g.fillStyle='#a9a498';g.fillRect(0,0,288,256);g.fillStyle='#47433d';const tr=(x,y,r)=>{for(let i=0;i<3;i++){const a=-PI/2+i*2.094;g.beginPath();g.arc(x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62,r*.56,0,7);g.fill()}};tr(144,82,54);tr(76,196,34);tr(212,196,34);g.fillRect(24,150,240,8)})],
 mos:[2.4,2.4,()=>tela(768,768,g=>{for(let i=0;i<4;i++)for(let k=0;k<4;k++){const x=k*192,y=i*192;g.fillStyle=(i+k)%2?'#d8cdb4':'#c5b697';g.fillRect(x,y,192,192);g.strokeStyle='#7c6a55';g.lineWidth=5;g.strokeRect(x,y,192,192);g.strokeStyle=(i+k)%2?'#8e5648':'#5b6b62';g.lineWidth=12;g.beginPath();g.arc(x+96,y+96,58,0,7);g.stroke();for(let q=0;q<4;q++){g.beginPath();g.arc(x+(q%2)*192,y+(q>>1)*192,40,0,7);g.stroke()}}})],
 esc:DIB.mampuesto(['#a39c8e','#8f897c','#b3ac9d','#7f7a6f'],'#bdb5a4')}});
const{en,box,caja,cil,esf,torno,palo,viga,roca,muro,faldon,gradas,piso,rampa,ext,hueco,forma,cho,red,put,pone,at}=t;
const mueveF=(s,x,y,Cl)=>new Cl(s.getPoints(7).map(p=>new T.Vector2(p.x+x,p.y+y)));
/* ---------- piezas góticas ---------- */
const pin=(x,y,z,h=2.2,w=.34,c=GR)=>en(x,y,z,0,()=>{box(0,0,0,w,h*.4,w,c);box(0,h*.38,0,w*1.4,.08,w*1.4,c,0);en(0,0,0,PI/4,()=>cil(0,h*.4,0,w*.74,h*.5,c,.04,4));esf(0,h*.93,0,w*.27,c,[1,1.2,1],7)});
const rac=(x,y,z,h=3,w=.4,c=GR,n=4)=>{pin(x,y,z,h,w,c);for(let i=0;i<n;i++){const a=PI/4+i*PI*2/n;pin(x+Math.cos(a)*w*1.12,y,z+Math.sin(a)*w*1.12,h*.62,w*.6,c)}};
const punta=(w,h,d,y,z,c)=>ext(forma([[-w/2,0],[w/2,0],[0,h]]),d,0,y,z-d/2,c);
const palmeta=(x,y,z,s=1,c=GR)=>{for(let i=-2;i<3;i++)viga([x,y,z],[x+i*.17*s,y+(.44-.07*i*i)*s,z],.07*s,.1*s,c,0);esf(x,y,z,.1*s,c,[1,.8,1],6)};
const figura=(x,y,z,h,al=0,c=EST)=>{torno([[.2,0],[.17,.1],[.13,.45],[.15,.62],[.09,.74],[.05,.78],[0,.8]].map(q=>[q[0]*h,q[1]*h]),x,y,z,c,10);esf(x,y+.87*h,z,.085*h,c,[1,1.2,1],8);for(const s of[-1,1]){palo([x+s*.13*h,y+.7*h,z],[x+s*.05*h,y+.5*h,z+.14*h],.04*h,c,.035*h,5);if(al){const g=new T.CircleGeometry(1,8);g.scale(.1*h,.36*h,1);g.rotateZ(-s*.22);put(at(g,x+s*.17*h,y+.78*h,z-.07*h),c)}}};
const balau=(a,b,y,z=0,d=.16)=>{box((a+b)/2,y,z,b-a,.8,d,'bal');box((a+b)/2,y+.8,z,b-a+.05,.12,d+.16,GR);box((a+b)/2,y-.08,z,b-a+.05,.1,d+.12,GR,0)};
const corn=(a,b,y,z,d=.4,c=GR)=>{box((a+b)/2,y,z,b-a,.16,d,c);box((a+b)/2,y+.16,z,b-a+.1,.14,d+.24,c)};
// ventana ojival con arquivoltas hacia afuera
const marco=(x,y,w,h,z,n=2,c=GR,p=.16)=>{for(let i=0;i<n;i++){const s=mueveF(hueco('ojiva',w,h,p*(i+1)),x,y,T.Shape);s.holes.push(mueveF(hueco('ojiva',w,h,p*i),x,y,T.Path));ext(s,.1+.1*i,0,0,z,c)}};
const vit=(x,y,w,h,z,tx)=>{const s=hueco('ojiva',w,h),g=new T.ShapeGeometry(s,12),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,(p.getX(i)+w/2)/w,p.getY(i)/h);pone(at(g,x,y,z),tx)};
const lado=(s,X,z0,z1,f)=>{const c=(z0+z1)/2;en(s*X,0,c,s*PI/2,()=>f(Math.abs(z1-z0)/2,z=>-s*(z-c)))};
// nicho con santo: ménsula o pedestal, figura y dosel
const dosel=(x,y,z,w=1.15,d=.95)=>{const s=forma([[-w/2,0],[-w/2+.2,0],[-w/2+.2,.25],[0,1],[w/2-.2,.25],[w/2-.2,0],[w/2,0],[w/2,.3],[0,1.5],[-w/2,.3]]);ext(s,d,x,y,z-d/2,GR);for(const q of[-1,1])cil(x+q*(w/2-.1),y-.3,z+d/2-.12,.03,.3,GR,.09,6,0);palmeta(x,y+1.5,z+d/2-.15,.8)};
const cuad=(x,y,z,r,c=GR)=>{for(let i=0;i<4;i++){const g=new T.TorusGeometry(r*.42,r*.13,4,10);put(at(g,x+Math.cos(i*PI/2)*r*.45,y+Math.sin(i*PI/2)*r*.45,z),c,0)}};
const P=x=>x;
/* ---------- atrio, gradas y jardín ---------- */
gradas(10,-31,31,5,8.6,0,H,'z','esc',-.2);for(let i=0;i<10;i++)box(0,H*(10-i)/11-.02,5+(i+1)*.36-.05,62,.07,.13,0xb9b2a2,0);rampa(-31,31,5,8.6,H,.02);
for(const s of[-1,1]){caja(s>0?30.6:-31,-.3,-74,s>0?31:-30.6,H+.12,5,0xb3ab9b);cho(s*30.6,s*31,-74,5)}caja(-31,-.3,-74.2,31,H+.12,-73.8,0xb3ab9b);cho(-31,31,-74.4,-73.6);
/* piso del templo */
{const s=new T.Shape();s.moveTo(-A,0);s.lineTo(A,0);s.lineTo(A,ZC*-1);s.absarc(0,-ZC,A,0,PI,false);s.closePath();const g=new T.ShapeGeometry(s,24);g.rotateX(PI/2);const u=g.attributes.uv,p=g.attributes.position;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/2.4,p.getZ(i)/2.4);const m=at(g,0,H+.04,0);const q=g.attributes.position;for(let i=0;i<q.count;i++)q.setZ(i,-Math.abs(q.getZ(i)));g.computeVertexNormals();pone(g,'mos',0)}
caja(-15.2,H,-38,15.2,H+.035,-25.9,'mos',0);
/* ---------- fachada ---------- */
const V=(x)=>({x,y:H,w:2.1,h:4.9,k:'ojiva',m:0,pasa:1}),y=v=>H+v;
muro(-A,A,H-.1,y(11.2),.8,'cem',[V(0),V(-7.75),V(7.75),{x:0,y:y(6.9),w:1.05,h:1.05,k:'ojo',m:.12,cm:GR,f:'n'},{x:-7.75,y:y(7.1),w:1,h:1,k:'ojo',m:.12,cm:GR,f:'n'},{x:7.75,y:y(7.1),w:1,h:1,k:'ojo',m:.12,cm:GR,f:'n'}],{perfil:[[A,y(11.2)],[4.4,y(13.4)],[-4.4,y(13.4)],[-A,y(11.2)]]});
// alfa, cruz y omega de los óculos
{const f=(x,yy)=>{const g=new T.TorusGeometry(.26,.045,4,14,PI*1.45);g.rotateZ(-PI*.225);put(at(g,x,yy+.05,.44),EST,0);for(const s of[-1,1])box(x+s*.24,yy-.3,.44,.2,.07,.08,EST,0)};f(7.75,y(7.6));viga([-7.98,y(7.3),.44],[-7.75,y(7.95),.44],.07,.07,EST,0);viga([-7.52,y(7.3),.44],[-7.75,y(7.95),.44],.07,.07,EST,0);box(-7.75,y(7.5),.44,.24,.06,.07,EST,0);box(0,y(7.05),.44,.07,.75,.07,EST,0);box(0,y(7.5),.44,.5,.07,.07,EST,0)}
const portada=(z0,w=2.1,h=4.9,esc)=>{for(let i=0;i<3;i++){const o=.24*(i+1),s=mueveF(hueco('ojiva',w,h,o+.02),0,H,T.Shape);s.holes.push(mueveF(hueco('ojiva',w,h,o-.24),0,H,T.Path));ext(s,.42+.36*i,0,0,z0,i%2?GC:GR);
  // cadena de caritas de ángel
  if(i)for(let k=0;k<=12;k++){const a=k/12*2-1,W=w/2+o-.1,yy=h-w*.95,u=Math.abs(a),v=1-u;const X=Math.sign(a)*(W*(v*v)*0+2*v*u*W*.95+u*u*W),Y=(2*v*u+0)*0+ (1-u*u)*(h+o*.5-yy)*.96+yy;esf(X,H+Y,z0+.44+.36*i,.075,EST,[1,1.1,.7],5)}}
 box(0,H+2.95,z0-.2,w,.2,.3,GR);
 // tímpano de vidrio verde y blanco
 {const sh=new T.Shape();sh.moveTo(-w/2,3.15);sh.lineTo(w/2,3.15);sh.quadraticCurveTo(w*.47,h-w*.95+w*.62,0,h);sh.quadraticCurveTo(-w*.47,h-w*.95+w*.62,-w/2,3.15);if(esc){ext(sh,.1,0,H,z0-.35,0xb8b2a2);esc()}else{ext(sh,.05,0,H,z0-.3,0x3f7360,0);for(let i=-2;i<3;i++)box(i*.36,H+3.15,z0-.22,.05,1.62-.24*i*i,.05,EST,0);for(const q of[.5,1])box(0,H+3.15+q,z0-.22,w*(1-q*.3),.05,.05,EST,0)}}
 // frontón
 ext((()=>{const s=forma([[-w/2-1,4.1],[w/2+1,4.1],[0,7.2]]);s.holes.push(mueveF(hueco('ojiva',w,h,.72),0,0,T.Path));return forma([[0,0],[0,0],[0,0]])&&s})(),.5,0,H,z0+.05,'cem');
 for(const s of[-1,1]){viga([s*(w/2+1.05),H+4.1,z0+.55],[0,H+7.3,z0+.55],.34,.24,GR);for(let k=1;k<6;k++)roca(mix(s*(w/2+1.05),0,k/6),H+mix(4.1,7.3,k/6)+.2,z0+.6,.13,.16,.12,GR,k,0)}palmeta(0,H+7.35,z0+.55,1.15);
 // tres ángeles en cada jamba
 for(const s of[-1,1])for(let k=0;k<3;k++)en(s*(w/2+.24+k*.27),H,z0+.42+k*.36,-s*.55,()=>{cil(0,0,0,.16,1.15,GR,.14,8);figura(0,1.15,.02,1.65,1)})};
en(0,0,.4,0,()=>portada(0));for(const s of[-1,1])en(s*7.75,0,.4,0,()=>portada(0));
/* pilares con los seis santos */
for(const s of[-1,1])for(const x of[3,5.25,10.35]){en(s*x,H,1.35,0,()=>{box(0,-.1,-.45,1.35,.7,1.5,'cem');box(0,.6,-.45,1.15,2.75,1.3,'cem');for(const d of[-.26,.26]){ext(mueveF(hueco('ojiva',.34,2.2),d,.9,T.Shape),.03,0,0,.2,OSC,0)}corn(-.65,.65,3.35,-.45,1.35);box(0,3.65,-.45,1.1,1.0,1.2,'cem');box(0,3.8,.16,.72,.72,.03,OSC,0);cuad(0,4.16,.19,.3);corn(-.62,.62,4.62,-.45,1.3);figura(0,4.92,-.35,1.85);dosel(0,7.1,-.35);box(0,4.9,-1.05,.95,4,.3,'cem')});red(s*x,1.1,.8)}
/* contrafuertes de la fachada */
const CF=(x,z,w,d,yy,c='cem',h=2.6)=>{box(x,H,z,w,yy,d,c);en(x,H+yy,z,0,()=>{box(0,-.12,0,w+.24,.22,d+.24,GR);punta(w+.1,w*.5,d,.1,0,c)});rac(x,H+yy+.35,z+d*.12,h,w*.3,GR)};
for(const s of[-1,1]){// grandes, a los lados de la torre
 box(s*3.05,H,.45,1.5,12.4,1.7,'cem');en(s*3.05,H+12.4,.45,0,()=>{const q=new T.Shape();q.moveTo(0,0);ext(forma([[-.85,0],[.85,0],[0,1.9]]),0.01,0,0,0,GR,0);viga([0,0,.85],[0,1.1,.1],1.5,.3,GC)});box(s*3.05,H+12.4,.1,1.4,5,1.1,'cla');en(s*3.05,H+17.4,.1,0,()=>{box(0,-.1,0,1.6,.2,1.3,GR);punta(1.5,.8,1.1,.1,0,'cla')});rac(s*3.05,H+17.7,.25,2.5,.36,GC,2);
 // medianos, con la cruz
 box(s*5.25,H,.2,1.2,13.2,1.2,'cem');en(s*5.25,H+13.2,.2,0,()=>{box(0,-.1,0,1.4,.2,1.4,GR);punta(1.3,.7,1.2,.1,0,'cem')});rac(s*5.25,H+13.5,.2,2.9,.36,GC,2);
 en(s*4.15,H+11.2,.42,0,()=>{ext(forma([[-.55,0],[.55,0],[0,2.2]]),.12,0,0,0,GC);box(0,2.1,.06,.09,.7,.09,GC,0);box(0,2.4,.06,.42,.1,.09,GC,0)});
 for(const yy of[5.6,9.7]){ext(mueveF(hueco('medio',.5,1.35,.1),s*4.15,y(yy),T.Shape),.06,0,0,.4,GR);ext(mueveF(hueco('medio',.5,1.35),s*4.15,y(yy),T.Shape),.08,0,0,.4,OSC,0)}
 // pilar de esquina
 box(s*10.35,H,.05,1.5,12.1,1.5,'cem');en(s*10.35,H+12.1,.05,0,()=>{box(0,-.1,0,1.75,.22,1.75,GR);punta(1.6,.8,1.5,.1,0,'cem')});rac(s*10.35,H+12.5,.05,3.5,.46,GR);
 // baranda en diagonal
 const a=[s*9.6,y(11.55),.1],b=[s*5.9,y(13),.1];const g=new T.BoxGeometry(Math.hypot(3.7,1.45),.8,.18);const u=g.attributes.uv,p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/.7,p.getY(i)/.8+.5);g.rotateZ(-s*Math.atan2(1.45,3.7));pone(at(g,s*7.75,y(12.65),.1),'bal');viga([s*9.7,y(12.4),.1],[s*5.8,y(13.93),.1],.36,.14,GR);viga([s*9.7,y(11.35),.2],[s*5.8,y(12.88),.2],.7,.26,GR);
 corn(s>0?5.8:-9.6,s>0?9.6:-5.8,y(9),.42,.3);corn(s>0?3.7:-4.7,s>0?4.7:-3.7,y(9),.42,.3);corn(s>0?3.7:-4.7,s>0?4.7:-3.7,y(11.6),.42,.3);
 viga([s*9.6,y(9.6),.42],[s*5.8,y(11.1),.42],.12,.12,GR,0)}
/* ---------- torre ---------- */
const TZ=-3.5;corn(-2.3,2.3,y(8.9),.5,.5);
for(let i=-1;i<2;i++){ext(mueveF(hueco('ojiva',1.15,2.3),i*1.4,y(9.5),T.Shape),.05,0,0,.4,OSC,0);marco(i*1.4,y(9.5),1.15,2.3,.4,1,GR,.14)}for(const x of[-.7,.7])cil(x,y(9.5),.52,.1,1.3,GC,.1,8,0);
corn(-2.3,2.3,y(12.3),.5,.5);balau(-2.3,2.3,y(12.7),.75);
caja(-3.65,y(11),-7.15,3.65,y(24),-.05,'cla');
for(let k=0;k<4;k++)en(Math.sin(k*PI/2)*3.6,0,TZ+Math.cos(k*PI/2)*3.55,k*PI/2,()=>{// gran ventanal con tracería y arcada alta
 if(k!==2){const w=3.3,h=5.3,Y=y(14.1);ext(mueveF(hueco('ojiva',w,h),0,Y,T.Shape),.05,0,0,0,OSC,0);marco(0,Y,w,h,.02,3,GC,.2);for(let i=0;i<5;i++)cil((i-2)*w*.235,Y,.13,.085,2.7,GC,.085,7,0);for(let i=0;i<4;i++){const g=new T.TorusGeometry(w*.11,.07,4,10,PI);put(at(g,(i-1.5)*w*.235,Y+2.65,.13),GC,0)}for(const s of[-1,1]){const g=new T.TorusGeometry(w*.225,.08,4,12,PI*.9);put(at(g,s*w*.235,Y+2.7,.13),GC,0)}{const g=new T.TorusGeometry(.74,.1,5,20);put(at(g,0,Y+3.95,.13),GC,0);for(let i=0;i<8;i++){const a=i*PI/4;const q=new T.TorusGeometry(.17,.05,4,8);put(at(q,Math.cos(a)*.45,Y+3.95+Math.sin(a)*.45,.13),GC,0)}}}
 corn(-3.7,3.7,y(20.2),.1,.5,GC);
 for(let i=0;i<4;i++){const x=(i-1.5)*1.02;ext(mueveF(hueco('ojiva',.78,2.35),x,y(20.9),T.Shape),.05,0,0,.0,K.ne,0);marco(x,y(20.9),.78,2.35,.02,1,GC,.12);box(x,y(20.9),.1,.78,.5,.08,'bal')}
 corn(-3.75,3.75,y(23.6),.15,.7,GC);balau(-2.7,2.7,y(24),.2);
 for(const s of[-1,1])box(s*3.05,y(12.5),.12,1.15,11.2,.5,'cla')});
for(const a of[-1,1])for(const b of[-1,1]){box(a*3.4,y(23.9),TZ+b*3.35,1.1,1.1,1.1,'cla');rac(a*3.4,y(25),TZ+b*3.35,3,.4,GC);}
for(const s of[-1,1]){box(s*4.9,y(9),-7.3,1.6,12.2,1.5,'cla');en(s*4.9,y(21.2),-7.3,0,()=>{box(0,-.1,0,1.85,.22,1.75,GR);punta(1.7,.8,1.5,.1,0,'cla')});rac(s*4.9,y(21.6),-7.3,3.3,.42,GC);
 // contrafuertes y pináculos en los costados de la torre
 box(s*4.3,y(8.8),-3.6,1.4,5.2,6.9,'cla');box(s*4.35,y(13.85),-3.6,1.6,.2,6.9,GR);
 for(const z of[-1,-6]){box(s*4.35,y(12),z,1.1,4.6,1.1,'cla');en(s*4.35,y(16.6),z,PI/2,()=>punta(1.2,.7,1.2,0,0,GC));rac(s*4.35,y(16.9),z,2.4,.34,GC,2)}}
// cuerpo del reloj, de ocho lados
en(0,y(24),TZ,PI/8,()=>cil(0,0,0,2.45,8.9,'cla',2.35,8));
for(let k=0;k<4;k++)en(Math.sin(k*PI/2)*2.28,0,TZ+Math.cos(k*PI/2)*2.28,k*PI/2,()=>{ext(mueveF(hueco('ojiva',1.05,4.6),0,y(24.7),T.Shape),.05,0,0,0,K.ne,0);marco(0,y(24.7),1.05,4.6,.02,2,GC,.13);if(k===0||k===1){torno([[.42,0],[.36,.1],[.24,.45],[.12,.6],[0,.62]],0,y(26.6),.1,0x5a5648,10)}
 const g=new T.CylinderGeometry(.68,.68,.12,28);g.rotateX(PI/2);put(at(g,0,y(30.4),.12),0xfaf7ee);for(let i=0;i<12;i++){const a=i*PI/6;box(Math.sin(a)*.54,y(30.35)+Math.cos(a)*.54,.2,.06,.12,.03,K.ne,0)}viga([0,y(30.4),.21],[.4,y(30.4),.21],.03,.07,K.ne,0);viga([0,y(30.4),.21],[.12,y(29.98),.21],.03,.08,K.ne,0);{const r=new T.TorusGeometry(.72,.07,5,22);put(at(r,0,y(30.4),.15),GR,0)}
 for(const s of[-1,1])viga([s*.95,y(30.6),.14],[0,y(32.2),.14],.16,.14,GC);palmeta(0,y(32.2),.14,.7,GC)});
for(let k=0;k<4;k++){const a=PI/4+k*PI/2,c=Math.cos(a),s=Math.sin(a);en(c*2.75,0,TZ+s*2.75,-a+PI/2,()=>{box(0,y(24),0,.95,7.2,.9,'cla');en(0,y(31.2),0,0,()=>{box(0,-.08,0,1.12,.18,1.05,GR);punta(1.05,.6,.9,.08,0,GC)});rac(0,y(31.5),0,2.9,.36,GC,2);for(const q of[-.3,.3])pin(q,y(24.2),.62,3.4,.3,GC)})}
// aguja calada
en(0,0,TZ,PI/8,()=>{const y0=y(32.7),h=7.2,r=2.05;cil(0,y0-.25,0,2.35,.3,GR,2.35,8);const g=new T.CylinderGeometry(.26,r,h,8,1,true),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*8,u.getY(i)*4.5);pone(at(g,0,y0+h/2,0),'agu');for(let i=0;i<8;i++){const a=i*PI/4,p=q=>[Math.sin(a)*mix(r,.28,q),y0+h*q,Math.cos(a)*mix(r,.28,q)];palo(p(0),p(1),.1,0x99948a,.07,5);for(let k=1;k<12;k++){const v=p(k/12.4);roca(v[0]*1.07,v[1],v[2]*1.07,.12,.12,.12,0x99948a,i+k,0)}}for(let k=1;k<5;k++)cil(0,y0+h*k/5,0,mix(r,.28,k/5)+.05,.13,0x99948a,mix(r,.28,k/5)+.03,8,0);
 torno([[.3,0],[.5,.14],[.28,.32],[.42,.55],[.4,.75],[.2,.95],[.12,1.1],[0,1.12]],0,y0+h,0,0x8c867b,14)});
{const Y=y(41);box(0,Y-.1,TZ,.14,1.5,.14,0x77716a);box(0,Y+.72,TZ,.95,.14,.14,0x77716a);for(const[a,b]of[[-.55,.79],[.55,.79],[0,1.45]])for(const[c,d]of[[-.13,0],[.13,0],[0,.13],[0,-.13]]){esf(a+c,Y+b+d,TZ,.1,0x77716a,[1,1,.7],6)}}
/* ---------- naves ---------- */
const zF=[-7,-11.7,-16.4,-21.1,-25.8],zE=[-38.1,-42.1,-46.1,-50.1,-54],col=['vm','vv','va','vm','vv','va','vm','vv'];
const tramo=(s,Z,k0)=>{const n=Z.length-1,z0=Z[0],z1=Z[n];
 lado(s,N+.2,z0,z1,(m,f)=>{const ar=[],ve=[];for(let i=0;i<n;i++){const c=f((Z[i]+Z[i+1])/2),b=Math.abs(Z[i]-Z[i+1]);ar.push({x:c,y:H,w:b-1.15,h:6.9,k:'ojiva',m:0,pasa:1});ve.push({x:c,y:y(12),w:1.9,h:4.5,k:'ojiva',m:0})}
  muro(-m,m,y(10.4),y(F1),.36,'cem',ve,{sin:1});en(0,0,-.34,0,()=>muro(-m,m,H,y(F1),.3,'int',[...ar,...ve]));
  for(let i=0;i<n;i++){const c=ve[i].x;vit(c,y(12),1.9,4.5,.02,col[(i+k0)%8]);vit(c,y(12),1.9,4.5,-.06,col[(i+k0)%8]);marco(c,y(12),1.9,4.5,.18,2,GR,.17);// interior: arquivolta, triforio
   en(c,0,-.5,PI,()=>{marco(0,H,ar[i].w,6.9,.0,2,CR2,.14);marco(0,y(12),1.9,4.5,0,1,CR2,.14);const W=(ar[i].w+.5)/3;box(0,y(8.0),.1,ar[i].w+.95,.22,.34,CR2);for(let q=-1;q<2;q++){ext(mueveF(hueco('ojiva',W-.24,2.15),q*W,y(8.25),T.Shape),.03,0,0,0,0x9b7b58,0);marco(q*W,y(8.25),W-.24,2.15,.02,1,CR,.12)}for(const q of[-1.5,-.5,.5,1.5])cil(q*W,y(8.25),.16,.08,1.1,CR,.08,7,0);box(0,y(11.1),.1,ar[i].w+.95,.18,.28,CR2)})}
  corn(-m,m,y(F1-.3),.25,.3);balau(-m,m,y(F1+.2),.2)});
 for(let i=0;i<=n;i++){const z=Z[i];if(i>0&&i<n){box(s*(N+.62),y(10.8),z,.55,F1-10.6,.85,'cem');en(s*(N+.75),y(F1-.2),z,s*PI/2,()=>{box(0,0,0,.95,1.2,.75,'cem');punta(1.05,.5,.8,1.2,0,GR);figura(0,1.55,0,1.7,1)});en(s*(N+1.05),0,z,s*PI/2,()=>{cil(0,y(12.7),.05,.05,.5,GR,.34,8);figura(0,y(13.2),.1,1.7,1);dosel(0,y(15.2),.05,.95,.7)})}
  // haz de columnas y capiteles
  haz(s*(N-.55),z,12.1);haz(s*(N+1.0),z,6)}};
const haz=(x,z,h)=>{for(const[a,b]of[[0,0],[-.2,.2],[-.2,-.2],[.2,.2],[.2,-.2]])cil(x+a,H+.9,z+b,.17,h-1.3,CR,.17,8,0);cil(x,H,z,.58,.9,VINO,.52,8);cil(x,y(h-.45),z,.36,.55,ORO,.58,8);cil(x,y(h+.1),z,.62,.14,CR,.62,8)};
for(const s of[-1,1]){tramo(s,zF,0);tramo(s,zE,4)}
/* paredes de las naves laterales */
const bajo=(s,z0,z1,V,B)=>lado(s,A,z0,z1,(m,f)=>{muro(-m,m,H-.1,y(F0),.5,'cem',V.map(v=>({...v,x:f(v.z)})));en(0,0,-.3,0,()=>muro(-m,m,H,y(F0),.1,'int',V.map(v=>({...v,x:f(v.z),f:undefined,m:0})),{sin:1}));{const h=V.find(v=>v.pasa),c=h?f(h.z):0,q=h?h.w/2+.1:0;for(const[a,b]of h?[[-m,c-q],[c+q,m]]:[[-m,m]]){box((a+b)/2,H,-.38,b-a,1.1,.06,VINO,0);box((a+b)/2,H-.1,.05,b-a,1.25,.7,GR)}}for(const v of V)if(!v.pasa){vit(f(v.z),v.y,v.w,v.h,.0,v.tx);vit(f(v.z),v.y,v.w,v.h,-.08,v.tx);marco(f(v.z),v.y,v.w,v.h,.25,2,GR,.16)}corn(-m,m,y(F0-.35),.28,.3);balau(-m,m,y(F0+.1),.2);
 for(const z of B){const x=f(z);box(x,H,.75,1.05,F0+.3,1.1,'cem');en(x,y(F0+.3),.75,0,()=>{box(0,-.1,0,1.3,.2,1.3,GR);punta(1.2,.6,1.1,.1,0,'cem')});rac(x,y(F0+.65),.75,3,.36,GR);box(x,H,1.35,1.15,2.1,.5,GR);box(x,y(2.1),1.4,.9,.9,.5,'cem');cuad(x,y(2.55),1.67,.26);figura(x,y(3.1),1.45,1.75);dosel(x,y(5.15),1.4,.95,.7);cho(x-.6,x+.6,.2,1.7)}});
const W=(z,tx,h=4.1)=>({z,y:y(2.6),w:1.65,h,k:'ojiva',m:0,tx});
for(const s of[-1,1]){bajo(s,0,-25.8,[W(-3.4,'vm'),{z:-10.8,y:H,w:5,h:6.1,k:'ojiva',m:.2,cm:GR,pasa:1},W(-18.7,'va'),W(-23.3,'vv')],[-16.4,-21.1]);bajo(s,-38.1,-51.3,[W(-40.2,'vm'),W(-44.2,'vv'),W(-48.3,'va')],[-42.1,-46.1,-50.4]);
 for(const[a,b]of[[-.4,-25.6],[-38.3,-54]]){const e=[[s*(A+.1),y(F0+.05),s>0?a:b],[s*(A+.1),y(F0+.05),s>0?b:a],[s*(N+.3),y(10.9),s>0?b:a],[s*(N+.3),y(10.9),s>0?a:b]];faldon(e,'roj',{liso:1,abajo:0x8a7867})}}
/* ---------- crucero ---------- */
for(const s of[-1,1]){for(const[z,q]of[[-25.8,1],[-38.1,-1]])en(s*10.05,0,z,q>0?0:PI,()=>{const g=q*s,ax=g*-2.3,vx=g*2.75;const vs=[{x:ax,y:H,w:4.2,h:6.9,k:'ojiva',m:0,pasa:1},{x:vx,y:y(10.6),w:2.1,h:5.2,k:'ojiva',m:0}];muro(-5.45,5.45,H,y(F1),.4,'cem',vs);en(0,0,-.35,0,()=>muro(-5.45,5.45,H,y(F1),.3,'int',vs,{sin:1}));vit(vx,y(10.6),2.1,5.2,.0,'va');vit(vx,y(10.6),2.1,5.2,-.1,'va');marco(vx,y(10.6),2.1,5.2,.2,3,GR,.17);en(ax,0,-.5,PI,()=>marco(0,H,4.2,6.9,0,2,CR2,.14));corn(-5.4,5.4,y(F1-.3),.25,.3);balau(-5.4,5.4,y(F1+.2),.2);box(g*2.9,H,-.52,4.9,1.1,.06,VINO,0)});
 en(s*15.5,0,-31.95,s*PI/2,()=>{const D=4.7;muro(-6.15,6.15,H-.1,y(F1),.55,'cem',[{x:0,y:H,w:2.1,h:4.9,k:'ojiva',m:0,pasa:1},{x:0,y:y(10.2),w:D,h:D,k:'ojo',m:0}],{perfil:[[6.15,y(F1)],[0,y(21)],[-6.15,y(F1)]]});en(0,0,-.35,0,()=>muro(-6.15,6.15,H,y(F1),.15,'int',[{x:0,y:H,w:2.1,h:4.9,k:'ojiva',m:0},{x:0,y:y(10.2),w:D,h:D,k:'ojo',m:.3,cm:CR2}],{sin:1}));
  // rosetón
  t.D.ros??=[D,D,()=>tela(900,900,g=>{const C=['#8d7bb0','#dfe3e6','#4f8a72','#c99a3d','#4f8fae','#e9e2c4'];for(let r=0;r<4;r++)for(let i=0;i<16;i++){g.fillStyle=C[(i*(r+2)+r)%6];g.beginPath();g.moveTo(450,450);g.arc(450,450,450-r*108,i*PI/8,(i+1)*PI/8);g.fill()}g.fillStyle='#b8474a';g.beginPath();g.arc(450,450,70,0,7);g.fill();g.strokeStyle='#ece9df';g.lineWidth=9;for(let i=0;i<16;i++){g.beginPath();g.moveTo(450+Math.cos(i*PI/8)*70,450+Math.sin(i*PI/8)*70);g.lineTo(450+Math.cos(i*PI/8)*450,450+Math.sin(i*PI/8)*450);g.stroke()}for(const r of[70,126,234,342,445]){g.beginPath();g.arc(450,450,r,0,7);g.stroke()}},0)];
  for(const z of[.02,-.12]){const g=new T.CircleGeometry(D/2,40);pone(at(g,0,y(10.2)+D/2,z),'ros')}for(let i=0;i<3;i++){const g=new T.TorusGeometry(D/2+.06+i*.2,.12,5,40);put(at(g,0,y(10.2)+D/2,.24+i*.07),GR,0)}
  for(const q of[-1,1]){viga([q*6.5,y(F1),.15],[0,y(21.35),.15],.9,.3,GR);for(let k=1;k<8;k++)roca(mix(q*6.4,0,k/8),y(mix(F1,21.35,k/8)+.3),.2,.16,.2,.16,GR,k,0);
   box(q*5.7,H,.45,1.5,18.6,1.5,'cem');box(q*5.7,H,.9,1.6,8.2,1.4,'cem');en(q*5.7,y(18.6),.45,0,()=>{box(0,-.1,0,1.75,.22,1.75,GR);punta(1.6,.8,1.5,.1,0,'cem')});rac(q*5.7,y(19),.45,3.5,.44,GR);viga([q*5.7,y(8.2),1.5],[q*5.7,y(9.6),1.1],1.6,.25,GR);cho(q*5.7-.8,q*5.7+.8,0,1.7);
   box(q*2.35,H,.75,1.05,8.8,1.1,'cem');en(q*2.35,y(8.8),.75,0,()=>{box(0,-.1,0,1.3,.2,1.3,GR);punta(1.2,.6,1.1,.1,0,'cem')});rac(q*2.35,y(9.15),.75,3,.36,GR);box(q*2.35,H,1.45,1.15,3.4,.6,GR);figura(q*2.35,y(3.4),1.5,1.8);dosel(q*2.35,y(5.5),1.4,.95,.8);cho(q*2.35-.6,q*2.35+.6,.2,1.8)}
  corn(-4.9,4.9,y(F1-.3),.3,.3);corn(-4.9,4.9,y(9.4),.3,.25);box(0,y(21.2),.1,.16,1.4,.16,GR);box(0,y(21.95),.1,.9,.18,.16,GR);
  en(0,0,.28,0,()=>portada(0,2.1,4.9,()=>{const yy=H+3.2;if(s<0){box(0,yy,-.2,.09,1.25,.08,EST,0);box(0,yy+.85,-.2,.7,.09,.08,EST,0);figura(0,yy+.05,-.14,1,0);figura(-.55,yy,-.14,.7);figura(.55,yy,-.14,.7)}else{figura(-.45,yy,-.14,.75);figura(.45,yy,-.14,.8);esf(0,yy+.18,-.1,.16,EST,[1.5,.7,1],8);figura(0,yy+.75,-.16,.5,1)}}))});
 // techo del crucero
 const xe=s*15.4,k=y(F1+.05),r=y(20.7);faldon(s>0?[[0,k,-25.6],[xe,k,-25.6],[xe,r,-31.95],[0,r,-31.95]]:[[xe,k,-25.6],[0,k,-25.6],[0,r,-31.95],[xe,r,-31.95]],'roj',{liso:1});faldon(s>0?[[xe,k,-38.3],[0,k,-38.3],[0,r,-31.95],[xe,r,-31.95]]:[[0,k,-38.3],[xe,k,-38.3],[xe,r,-31.95],[0,r,-31.95]],'roj',{liso:1});
 for(const[a,b]of[[-7,-31.9],[-31.9,-54]]){const q=[[s*(N+.35),k,s>0?a:b],[s*(N+.35),k,s>0?b:a],[0,r,s>0?b:a],[0,r,s>0?a:b]];faldon(q,'roj',{liso:1})}
 for(const z of[-25.8,-38.1]){haz(s*(N-.1),z,12.1);red(s*(N-.1),z,.75)}}
/* ---------- cabecera con girola y cinco capillas ---------- */
const capilla=(x,z,ry,w,l,hh,v=[1,1,1])=>en(x,0,z,ry,()=>{const q=1.7,pts=[[-w/2,-.2],[-w/2,l-q],[-w/2+q,l],[w/2-q,l],[w/2,l-q],[w/2,-.2]];const sh=new T.Shape();pts.forEach((p,i)=>i?sh.lineTo(p[0],-p[1]):sh.moveTo(p[0],-p[1]));for(const[yy,c]of[[H+.045,0xc9bb9d],[y(hh-.35),AZ]]){const g=new T.ShapeGeometry(sh);g.rotateX(-PI/2);put(at(g,0,yy,0),c,0)}
 for(let i=0;i<5;i++){const a=pts[i],b=pts[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),an=Math.atan2(-(a[1]-b[1])*-1,b[0]-a[0]);en((a[0]+b[0])/2,0,(a[1]+b[1])/2,Math.atan2(-(b[1]-a[1]),b[0]-a[0]),()=>{const con=L>2&&(i===2||(i===1||i===3))&&v[1]||(L>2.2&&w>6);const vs=con?[{x:0,y:y(2.4),w:1.25,h:3.3,k:'ojiva',m:0}]:[];muro(-L/2,L/2,H-.1,y(hh),.4,'cem',vs);en(0,0,-.26,0,()=>muro(-L/2,L/2,H,y(hh),.1,'int',vs,{sin:1}));if(con){const tx=w>6?'vv':'vg';vit(0,y(2.4),1.25,3.3,0,tx);vit(0,y(2.4),1.25,3.3,-.08,tx);marco(0,y(2.4),1.25,3.3,.2,2,GR,.14)}box(0,H-.1,.05,L+.1,1.25,.56,GR);corn(-L/2,L/2,y(hh-.3),.2,.3)});if(i)en(a[0],0,a[1],Math.atan2(a[0],a[1]-l*.35),()=>{box(0,H,.1,.6,hh+.5,.7,'cem');en(0,y(hh+.5),.1,0,()=>punta(.75,.4,.75,0,0,GR));rac(0,y(hh+.7),.1,2.1,.26,GR,2)})}
 // techo rojo de varias aguas
 const c=[0,y(hh+1.5),l*.35],e=p=>[p[0]*1.04,y(hh+.05),p[1]<0?p[1]:p[1]*1.03];for(let i=0;i<5;i++)faldon([e(pts[i]),e(pts[i+1]),c],'roj',{liso:1,abajo:0x8a7867})});
for(const s of[-1,1])capilla(s*A,-10.8,s*PI/2,8.2,5.2,6.9);
const pt=(a,r)=>[Math.cos(a)*r,ZC-Math.sin(a)*r],ry=a=>Math.atan2(Math.cos(a),-Math.sin(a));
for(let k=0;k<5;k++){const a=k*PI/4,[x,z]=pt(a,10.55);capilla(x,z,ry(a),5.3,6.4,6.6);en(x,0,z,ry(a),()=>{muro(-2.75,2.75,H,y(F0),.4,'cem',[{x:0,y:H,w:4,h:5.9,k:'ojiva',m:0,pasa:1}]);en(0,0,-.25,0,()=>muro(-2.75,2.75,H,y(F0),.1,'int',[{x:0,y:H,w:4,h:5.9,k:'ojiva',m:0}],{sin:1}));balau(-2.7,2.7,y(F0+.1),.1)});
 if(k<4){const b=a+PI/8,[u,v]=pt(b,10.75);en(u,0,v,ry(b),()=>{muro(-1.65,1.65,H-.1,y(F0),.4,'cem',[]);en(0,0,-.25,0,()=>muro(-1.65,1.65,H,y(F0),.1,'int',[],{sin:1}));balau(-1.6,1.6,y(F0+.1),.1);box(0,H,.5,1,F0+.3,.9,'cem');rac(0,y(F0+.4),.5,3,.36,GR)})}}
for(let i=0;i<10;i++){const a=i*PI/10,b=(i+1)*PI/10,p=pt(a,A+.1),q=pt(b,A+.1),c=pt(b,N+.2),d=pt(a,N+.2);faldon([[p[0],y(F0+.05),p[1]],[q[0],y(F0+.05),q[1]],[c[0],y(10.9),c[1]],[d[0],y(10.9),d[1]]],'roj',{liso:1,abajo:0x8a7867})}
for(let i=0;i<6;i++){const a=(i+.5)*PI/6,L=2*(N+.2)*Math.sin(PI/12)+.12,[x,z]=pt(a,(N+.2)*Math.cos(PI/12));en(x,0,z,ry(a),()=>{const ar={x:0,y:H,w:1.55,h:6.9,k:'ojiva',m:0,pasa:1},ve={x:0,y:y(12),w:1.3,h:4.4,k:'ojiva',m:0};muro(-L/2,L/2,y(10.4),y(F1),.36,'cem',[ve],{sin:1});en(0,0,-.34,0,()=>muro(-L/2+.05,L/2-.05,H,y(F1),.3,'int',[ar,ve]));const tx=i>1&&i<4||i===1||i===4?'vg':'vm';vit(0,y(12),1.3,4.4,.02,tx);vit(0,y(12),1.3,4.4,-.06,tx);marco(0,y(12),1.3,4.4,.18,2,GR,.15);balau(-L/2,L/2,y(F1+.2),.2);corn(-L/2,L/2,y(F1-.3),.25,.3);en(0,0,-.5,PI,()=>{marco(0,H,1.55,6.9,0,1,CR2,.14);box(0,y(8),.08,2.1,.2,.26,CR2);for(const q of[-.5,.5]){ext(mueveF(hueco('ojiva',.68,2.1),q,y(8.25),T.Shape),.03,0,0,0,0x9b7b58,0);marco(q,y(8.25),.68,2.1,.02,1,CR,.12)}})});
 if(i){const[u,v]=pt(i*PI/6,N+.45);en(u,0,v,ry(i*PI/6),()=>{box(0,y(10.8),.1,.6,F1-10.6,.6,'cem');box(0,y(F1-.2),.15,.75,1.2,.6,'cem');figura(0,y(F1+1.1),.15,1.7,1)});const[e,f]=pt(i*PI/6,N-.4);haz(e,f,12.1)}
 const p=pt(i*PI/6,N+.35),q=pt((i+1)*PI/6,N+.35);faldon([[p[0],y(F1+.05),p[1]],[q[0],y(F1+.05),q[1]],[0,y(20.7),ZC]],'roj',{liso:1})}
/* ---------- bóvedas de madera, azules ---------- */
const og=v=>{v=Math.min(1,Math.abs(v));return Math.sqrt(Math.max(0,4-(1+v)*(1+v)))/1.7320508};
const bov=(x0,x1,z0,z1,ys,ri,nr=1)=>{const nx=16,nz=14,p=[],ix=[],ht=(u,v)=>H+ys+ri*Math.max(og(u),og(v));for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const u=i/nx*2-1,v=j/nz*2-1;p.push(mix(x0,x1,i/nx),ht(u,v),mix(z0,z1,j/nz))}for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i;ix.push(a,a+1,a+nx+1,a+1,a+nx+2,a+nx+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();put(g,AZ,0);
 const n=8,R=(f,c,r)=>{let a=f(0);for(let k=1;k<=n;k++){const b=f(k/n);palo(a,b,r,c,r,5);a=b}};const q=nr*.1;for(const d of[-1,1])R(k=>{const u=k*2-1,v=d*u;return[mix(x0,x1,k),ht(u,v)-.05,mix(z0,z1,(v+1)/2)]},CR,q);for(const e of[0,1])R(k=>[mix(x0,x1,k),ht(k*2-1,1)-.04,mix(z0,z1,e)],ORO,q*1.15);const m=(x0+x1)/2,w=(z0+z1)/2;esf(m,H+ys+ri-.1,w,.24*nr,ORO,[1,.5,1],10)};
const YS=11.9,RI=5.4;for(const Z of[zF,zE])for(let i=0;i<4;i++){bov(-N+.1,N-.1,Z[i],Z[i+1],YS,RI);for(const s of[-1,1])if(!(Z===zE&&i===3))bov(s>0?N+.3:-A+.3,s>0?A-.3:-N-.3,Z[i],Z[i+1],5.8,2.9,.7)}
bov(-N+.1,N-.1,-25.8,-38.1,YS,RI,1.2);for(const s of[-1,1])bov(s>0?N:-15.2,s>0?15.2:-N,-25.9,-38,YS,RI,1.2);
for(const s of[-1,1])bov(s>0?N+.3:-A+.3,s>0?A-.3:-N-.3,-.5,-7,5.8,2.9,.7);
{// ábside y girola
 const fan=(r0,r1,f,c)=>{const nr=10,na=24,p=[],ix=[];for(let j=0;j<=na;j++)for(let i=0;i<=nr;i++){const r=mix(r0,r1,i/nr),[x,z]=pt(j/na*PI,r);p.push(x,f(r,j/na),z)}for(let j=0;j<na;j++)for(let i=0;i<nr;i++){const a=j*(nr+1)+i;ix.push(a,a+1,a+nr+1,a+1,a+nr+2,a+nr+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();put(g,c,0)};
 const fa=(r,t)=>H+YS+RI*Math.max(og(r/(N-.1)),og((t*6%1)*2-1)*Math.min(1,r/N));fan(.01,N-.1,fa,AZ);for(let i=0;i<=6;i++){let a=null;for(let k=0;k<=8;k++){const r=mix(N-.1,.05,k/8),[x,z]=pt(i*PI/6,r),b=[x,fa(r,i/6)-.05,z];if(a)palo(a,b,.1,CR,.1,5);a=b}}esf(0,y(YS+RI-.1),ZC,.3,ORO,[1,.5,1]);
 fan(N+.3,A-.4,r=>H+5.8+2.7*og((r-(N+A)/2)/3.05),AZ);for(let i=0;i<=8;i++){let a=null;for(let k=0;k<=8;k++){const r=mix(N+.3,A-.4,k/8),[x,z]=pt(i*PI/8,r),b=[x,H+5.75+2.7*og((r-(N+A)/2)/3.05),z];if(a)palo(a,b,.08,CR,.08,5);a=b}}}
/* ---------- interior ---------- */
// coro sobre la entrada, con el órgano
for(const s of[-1,1]){box(s*4.35,H,-6.6,1.6,11,1.5,'int');box(s*4.35,H,-6.6,1.7,1,1.6,VINO);cho(s*3.55,s*5.15,-7.4,-5.8);muro2(s)}
function muro2(s){lado(s,N,-.4,-5.9,(m)=>{muro(-m,m,H,y(11),.3,'int',[{x:0,y:H,w:3.4,h:6.1,k:'ojiva',m:.16,cm:CR2,pasa:1}])})}
caja(-4.5,y(7.2),-7.2,4.5,y(7.55),-.4,CR2);box(0,y(7.55),-7.15,7.2,1,.16,0x7a4a2c);for(let i=0;i<9;i++)box((i-4)*.8,y(7.65),-7.26,.5,.8,.04,0x92603a,0);box(0,y(7.55),-1.6,5.4,2.2,1.4,0x7a4a2c);for(let i=0;i<21;i++){const x=(i-10)*.25,h=1.7+1.5*Math.abs(Math.cos(i*.45));cil(x,y(9.7),-2.1,.09,h,0xd8d3c4,.09,8,0)}for(const x of[-2.75,0,2.75])box(x,y(9.7),-2.1,.22,3.4,.4,0x6a3d22);caja(-4.5,y(10.9),-8,4.5,y(11),-.4,AZ,0);{const q=[[-4.45,y(10.9)],[4.45,y(10.9)]];for(let i=16;i>=0;i--){const u=i/8-1;q.push([u*4.45,y(YS)+RI*og(u)])}ext(forma(q),.06,0,0,-8.14,'int',0)}
muro(-4.4,4.4,y(9),y(11),.1,'int',[],{sin:1});
en(0,0,-.5,0,()=>muro(-A+.2,A-.2,H,y(8.9),.1,'int',[-7.75,0,7.75].map(x=>({x,y:H,w:2.5,h:5,k:'ojiva',m:0})),{sin:1}));
// hojas de las puertas, abiertas
for(const x of[-7.75,0,7.75])for(const s of[-1,1])en(x+s*1.05,H,-.45,s*1.35,()=>{box(-s*.52,0,0,1.02,3,.1,0x5b3823);for(let i=0;i<3;i++)box(-s*.52,.25+i*.92,.07,.72,.7,.04,0x75492e)});
for(const s of[-1,1])for(const d of[-1,1])en(s*15,H,-31.95+d*1.05,s*PI/2,()=>{});
// bancas
for(let i=0;i<17;i++){const z=-9.4-i*1.5;if(z<-25&&z>-26.6)continue;for(const s of[-1,1]){const x=s*2.2;box(x,H+.44,z,2.7,.07,.44,0x7d4a2b);box(x,H+.52,z+.24,2.7,.52,.07,0x6d3e23);for(const d of[-1.38,1.38]){box(x+d,H,z+.05,.09,1.1,.62,0x5a321c);cil(x+d,H+1.05,z+.22,.1,.18,0x5a321c,.03,6,0)}cho(x-1.42,x+1.42,z-.26,z+.36,1)}}
// arañas de cristal
for(const[z,h]of[[-18.8,8.4],[-31.95,9],[-44,9.4]]){palo([0,y(17),z],[0,y(h+1.9),z],.025,K.hi,.025,4);torno([[.32,1.9],[.24,1.75],[.3,1.3],[.52,.6],[.95,.25],[1,.12],[.7,-.15],[.3,-.32],[0,-.4]],0,y(h),z,0xe9eef0,18);for(let i=0;i<12;i++){const a=i*PI/6;cil(Math.cos(a)*1.1,y(h+.2),z+Math.sin(a)*1.1,.04,.3,0xfff3cf,.04,5,0)}const g=new T.TorusGeometry(1.05,.04,5,22);g.rotateX(PI/2);put(at(g,0,y(h+.15),z),ORO,0)}
// presbiterio y altar
for(let i=0;i<3;i++)caja(-N+.9,H,-54.6+i*.0,N-.9,H+.17*(i+1),-43.2-i*.42,i%2?0xd9d0bc:0xe6dfcf);rampa(-N+.9,N-.9,-44.5,-43.1,H+.51,H);piso(-N+.9,N-.9,-54.6,-44.4,H+.51);
en(0,H+.51,-50.2,0,()=>{const M=0xf3efe4;box(0,0,0,4.2,.95,1.1,M);box(0,.95,0,4.4,.1,1.25,M);for(let i=0;i<5;i++)cil((i-2)*.85,.08,.62,.06,.8,0xc9a45a,.06,8,0);box(0,1.05,-.35,3.2,.28,.6,M);box(0,1.33,-.35,1.1,1.25,.6,M);ext(mueveF(hueco('ojiva',.6,.95),0,1.45,T.Shape),.04,0,0,-.04,ORO);punta(1.3,.75,.6,2.58,-.35,M);for(const s of[-1,1]){pin(s*.62,2.4,-.35,1,.18,M);for(const q of[.95,1.35])cil(s*q,1.33,-.35,.05,.55,0xfff6d8,.05,6,0)}box(0,3.25,-.35,.07,.55,.07,ORO,0);box(0,3.5,-.35,.34,.07,.07,ORO,0)});cho(-2.2,2.2,-50.9,-49.5,1);
en(0,H+.51,-46.4,0,()=>{box(0,0,0,2.4,.95,1,0xe9e1cf);box(0,.95,0,2.7,.1,1.2,0xffffff);box(0,.2,.52,1.2,.6,.03,ORO,0)});cho(-1.4,1.4,-47,-45.8,1);
// San Isidro con los bueyes, en el arco derecho del presbiterio
en(3.4,H,-41.6,-.5,()=>{box(0,0,0,1.5,1,1,0x7a4a2c);box(0,1,0,1.6,.1,1.1,ORO);torno([[.27,0],[.22,.3],[.2,.85],[.23,1.1],[.1,1.3],[0,1.32]],-.2,1.1,0,0x6b4630,12);esf(-.2,2.55,0,.14,0xd0a07c);cil(-.2,2.62,0,.25,.05,0xd9c48c,.25,12);palo([.05,1.1,.1],[.1,2.7,.1],.025,0xc9a45a);for(const q of[0,.35]){esf(.45,1.38,-.1+q-.15,.2,q?0xe9dfca:0xa8714a,[1.5,.8,.7],8);esf(.8,1.5,-.1+q-.15,.12,q?0xe9dfca:0xa8714a,[1,1,.8],7)}});red(3.4,-41.6,.9);
// pila bautismal en la capilla del norte
en(-14.2,H,-10.8,0,()=>{cil(0,0,0,.5,.2,0xb9b2a2,.5,8);cil(0,.2,0,.2,.7,0xc9c3b5,.22,8);cil(0,.9,0,.35,.3,0xd9d3c5,.62,12);cil(0,1.2,0,.56,.04,0x8fb9c4,.56,12,0)});red(-14.2,-10.8,.75);
en(14.4,H,-10.8,-PI/2,()=>{box(0,0,0,2.6,.9,1,0x8b8377);box(0,.9,0,.14,2.6,.14,K.vi);box(0,2.7,0,1.5,.14,.14,K.vi);figura(0,1.3,.12,1.7,0,0xd8b795);figura(-.95,.9,.1,1.4,0,0x4f6f9a);figura(.95,.9,.1,1.4,0,0x9a4640)});cho(13.8,15,-12.2,-9.4,1);
/* ---------- verja, jardín y asta ---------- */
const verja=(x0,z0,x1,z1)=>{const l=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(l/2.4)),p=l/n,yy=H;en((x0+x1)/2,yy,(z0+z1)/2,Math.atan2(-(z1-z0),x1-x0),()=>{for(let i=0;i<=n;i++){const x=i*p-l/2;box(x,0,0,.11,2.75,.11,K.hi);cil(x,2.75,0,.07,.4,K.hi,.005,4,0);if(i<n){for(let k=1;k<6;k++)box(x+k*p/6,0,0,.03,2.2+(k%2)*.35,.03,K.hi,0);for(let k=0;k<3;k++){const g=new T.TorusGeometry(.21,.028,3,8);put(at(g,x+(k+.5)*p/3,1.95,0),K.hi,0)}}}for(const h of[.25,1.65,2.25])box(0,h,0,l,.045,.045,K.hi,0);cho(-l/2,l/2,-.12,.12,1)})};
for(const s of[-1,1]){verja(s*13.2,2.6,s*30.2,2.6);verja(s*30.2,2.6,s*30.2,-73);verja(s*11.6,2.6,s*11.6,1.1)}verja(-30.2,-73,30.2,-73);
en(12,H,2.6,1.1,()=>{box(-.0,0,0,.09,2.6,.09,K.hi);for(let i=1;i<6;i++)box(i*.24,0,0,.03,2.4,.03,K.hi,0);for(const h of[.25,1.65,2.3])box(.65,h,0,1.25,.045,.045,K.hi,0)});
const topi=(x,z)=>{roca(x,H+.5,z,.95,.62,.75,K.vo,1,2);cil(x,H+.8,z,.07,.7,K.tr,.06,6,0);esf(x,H+2,z,.75,K.ve,[1,.82,1],14);red(x,z,.95)};
for(const s of[-1,1])for(const x of[17,20.8,24.6,28])topi(s*x,-1.6);for(const s of[-1,1])for(const z of[-19,-24,-42,-48,-62])topi(s*22.5,z);
for(const s of[-1,1]){t.flores(s*15.5,-1.9,1,6);t.flores(s*19,-31,1.8,10);t.flores(s*21,-37,1.6,9,[0xc85a8a,0xe9a23b])}
{const x=13.6,z=-2.2;palo([x,H,z],[x,H+8.6,z],.07,0xeae6dc,.05,8);t.D.vat=[2.2,1.4,()=>tela(220,140,g=>{g.fillStyle='#eebb2e';g.fillRect(0,0,110,140);g.fillStyle='#fbf8ef';g.fillRect(110,0,110,140)},0)];const g=new T.PlaneGeometry(2.2,1.4,14,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const q=(p.getX(i)+1.1)/2.2;p.setZ(i,Math.sin(q*6)*.16*q);p.setY(i,p.getY(i)-q*q*.35)}g.computeVertexNormals();pone(at(g,x+1.15,H+7.8,z),'vat');red(x,z,.3);box(x,H,z+.7,1.3,1.1,.12,0xece8dd)}
/* ---------- parque Amadeo Chinchilla ---------- */
{const L={C:[[[0,0,-.42,.5,2.35,5.75]]],O:1,R:1,N:1,A:1,D:1};const az=0x2c5fae;const xs='CORONADO';const Z=25,X0=-17.5;box(X0+7.6,0,Z,17.4,.9,1.1,0xb9b2a4);cho(X0-1.1,X0+16.3,Z-.6,Z+.6,1);
 const w=1.5,h=1.8,g=.42;const mk=ch=>{const S=[];const aro=(x,y0,rx,ry,a,b)=>{const s=new T.Shape();const n=18;for(let i=0;i<=n;i++){const q=mix(a,b,i/n);s[i?'lineTo':'moveTo'](x+Math.cos(q)*rx,y0+Math.sin(q)*ry)}for(let i=n;i>=0;i--){const q=mix(a,b,i/n);s.lineTo(x+Math.cos(q)*(rx-g),y0+Math.sin(q)*(ry-g))}return s};
  if(ch==='O')S.push(aro(0,h/2,w/2+.05,h/2,0,PI*2-.001));if(ch==='C')S.push(aro(.05,h/2,w/2+.05,h/2,.85,PI*2-.85));if(ch==='D'){S.push(forma([[-w/2,0],[-w/2+g,0],[-w/2+g,h],[-w/2,h]]));S.push(aro(-w/2+.3,h/2,w-.35,h/2,-PI/2,PI/2))}
  if(ch==='R'){S.push(forma([[-w/2,0],[-w/2+g,0],[-w/2+g,h],[-w/2,h]]));S.push(aro(-w/2+.45,h*.7,.85,h*.3,-PI/2,PI/2));S.push(forma([[-.25,.75],[.2,.75],[w/2,0],[w/2-.5,0]]))}
  if(ch==='N'){S.push(forma([[-w/2,0],[-w/2+g,0],[-w/2+g,h],[-w/2,h]]));S.push(forma([[w/2-g,0],[w/2,0],[w/2,h],[w/2-g,h]]));S.push(forma([[-w/2,h],[-w/2+g,h],[w/2,0],[w/2-g,0]]))}
  if(ch==='A'){S.push(forma([[-w/2-.05,0],[-w/2+g,0],[.2,h],[-.2,h]]));S.push(forma([[w/2-g,0],[w/2+.05,0],[.2,h],[-.2,h]]));S.push(forma([[-.42,.45],[.42,.45],[.32,.8],[-.32,.8]]))}return S};
 [...xs].forEach((c,i)=>mk(c).forEach(s=>ext(s,.55,X0+i*2.16,.9,Z-.25,az,1,8)))}
for(const[x,z,h,s,c]of[[-20,33,11,3],[16,31,12,5],[-6,45,13,8],[23,47,11,11],[-25,50,11,14],[8,36,9,21,1]])t.gran(x,z,{h,r:h*.04,s,n:h>11?3:2,c:c?[0xb9a24a,0xa7b566,K.ve]:[K.vo,K.ve,0x5d8250]});
t.gran(17.5,9.7,{h:7,r:.24,s:33,n:2,c:[K.vo,0x6f9150],tr:0xb3a996});t.gran(-17.5,9.7,{h:7,r:.24,s:37,n:2,c:[K.vo,0x6f9150],tr:0xb3a996});t.palma(-27,24,7);t.palma(27,23,6);
for(const[x,z]of[[-21.5,22.6],[9,22.6],[-14,36],[14,36],[0,52]])t.farol(x,z,3.8,0x2c2f30);for(const[x,z,r]of[[4.6,30,-1.2],[-4.6,30,1.2],[4.6,42,-1.2],[-9.5,37,1]])t.banca(x,z,r,0x5d7fa0);t.seto(-26,21.9,-19,21.9,.7);t.seto(12,21.9,26,21.9,.7);t.flores(-12,28.5,2,14);t.flores(11,27.5,1.8,12);
t.farol(-24,9.6,4.6,0x2c2f30);t.farol(24,9.6,4.6,0x2c2f30);
const tipo=(x,z)=>{const u=Math.abs(x);if(z>5){if(z<10.4)return'a';if(z<10.9)return'b';if(z<18.8)return Math.abs(z-14.8)<.09&&((x%3)+3)%3<1.6?'p':'c';if(z<19.3)return'm';if(z<21.4)return'a';if(u<31&&z<56){const q=Math.abs(z-38.7);return u<1.7||q<1.5||Math.abs(u-q*1.45)<1.35||Math.hypot(x,z-38.7)<5?'a':'z'}return z<56.6?'b':z<65?'c':'l'}
 if(u<31&&z>-74){if(z>1)return'a';if(u<12&&z>-1)return'a';if(Math.abs(z+31.95)<1.7&&u>15)return'a';if(u>24.6&&u<26.6)return'a';if(z>-3.4&&z<-.0&&u>25)return'a';if(z<-1&&u>16.8&&u<18&&z>-29)return'z';if(z<-71&&0)return'a';return'z'}
 if(u<33||z>-76&&u<33)return'a';if(u<33.5)return'b';if(u<41)return'c';if(z<-76&&z>-84&&u<41)return'c';return'l'};
t.tierra([-42,-84,42,66],[-190,-220,190,190],tipo);t.zacate(1700,-30,30,-72,56,(x,z)=>tipo(x,z)==='z'&&!(Math.abs(x)<17.5&&z<1&&z>-74));
t.ronda(74,96,0,-10,(x,z)=>Math.abs(x)>46||z<-92||z>70,7);t.casas([[-51,-6,14,10,4.2,PI/2],[-51,-26,16,10,6.5,PI/2],[-51,-48,14,10,4,PI/2],[51,-8,15,10,6.8,-PI/2],[51,-28,14,10,4.2,-PI/2],[51,-50,16,10,4.6,-PI/2],[-46,30,16,10,6.4,PI/2],[-46,50,14,10,4.4,PI/2],[46,32,16,10,4.4,-PI/2],[46,52,14,10,6.2,-PI/2],[-18,-91,16,10,4.2,0],[4,-91,15,10,5,0],[24,-91,15,10,4.2,0]]);
t.bosque([[-60,-72,1.4],[62,-70,1.4],[-44,-96,1.5],[46,-98,1.4],[-62,14,1.2],[62,12,1.2],[-30,72,1.1],[30,74,1.2],[8,76,1]]);
t.cerros(0,[[330,58,96,0x86a9b8,.7],[262,26,54,0x7ea08a,1.1],[214,2,16,0x86a765,2.1]]);
return t.arma()}
