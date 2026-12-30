// Museo Nacional de Costa Rica, antiguo Cuartel Bellavista. Alzados medidos sobre fotos de M. R. Durán Ortiz (2019), Antonio Solera (2010) y John Wolf (2009). El patio y las alas son aproximados.
import {T,taller,DIB,K,azar,ss,mix,tela,mancha} from './taller.js';
const N1=3.2,N2=6.7,AM=0xe3b04e,BL=0xf4eee0;
export function construye(){
const calle=(x)=>3.4;
const terreno=(x,z)=>{const u=Math.abs(x);if(z>=13.7)return 0;const at=z<-54.6?3.4:0;if(u<=(z>0?37.6:36.5)){if(z>=0)return z<8.1&&z>0?N1:(z<=0?N2:(z<13.2&&u>5?N1:0));return z>-54.6?N2:3.4}return mix(0,3.4,ss(10,-52,z))};
const t=taller({terreno,dib:{am:DIB.repello('#e3b04e',['rgba(212,154,56,.4)','rgba(244,206,122,.5)'],12),con:[6,5,()=>tela(1024,853,(g,W,H)=>{const R=azar(61);g.fillStyle='#bdb7aa';g.fillRect(0,0,W,H);for(let i=0;i<26;i++){g.fillStyle=['rgba(214,208,194,.6)','rgba(150,144,132,.45)','rgba(205,172,104,.4)','rgba(120,114,104,.3)'][i%4];mancha(g,70+R()*(W-140),60+R()*(H-120),20+R()*46,R)}g.fillStyle='rgba(110,104,96,.25)';for(let i=0;i<14;i++)g.fillRect(R()*W,0,5+R()*12,H*(.3+R()*.5))})],
 tor:[21,8,()=>tela(2048,780,(g,W,H)=>{const R=azar(19);g.fillStyle='#c6c0b2';g.fillRect(0,0,W,H);for(let i=0;i<50;i++){g.fillStyle=['rgba(226,220,205,.6)','rgba(158,151,138,.4)','rgba(214,170,84,.45)'][i%3];mancha(g,60+R()*(W-120),50+R()*(H-100),16+R()*50,R)}for(let i=0;i<330;i++){const x=R()*W,y=H*(.02+R()*.72),r=3+R()*6;g.fillStyle='rgba(240,232,212,.75)';g.beginPath();g.arc(x-1,y-1,r*1.7,0,7);g.fill();g.fillStyle='#4c443b';g.beginPath();g.ellipse(x,y,r,r*(.7+R()*.4),R()*3,0,7);g.fill()}})],
 teja:DIB.teja(),mur:DIB.repello('#b3ada1',['rgba(150,143,130,.4)','rgba(205,199,186,.45)'],14),pis:DIB.losa(['#c9b79c','#bba88c','#d4c4aa'],'#8b7a62',.5,6)}});
const{en,box,caja,cil,esf,torno,palo,viga,roca,muro,faldon,cumbre,gradas,piso,rampa,ext,hueco,mueveF,forma,cho,red,put,at}=t,R=azar(3);
const banda=(x,y,z,w,d=.3,h=.2,c=BL)=>box(x,y,z,w,h,d,c);
const saetera=(x,y,z,s=1)=>{box(x,y-.22*s,z,.07*s,.5*s,.06,0x3a2f24,0);box(x,y-.03*s,z,.36*s,.07*s,.06,0x3a2f24,0)};
const almena=(a,b,y,z,p=1.05,w=.62,h=.62,c='am',tope=BL)=>{const n=Math.round((b-a)/p);for(let i=0;i<n;i++){const x=a+(i+.5)*(b-a)/n;box(x,y,z,w,h,.4,c);if(tope)box(x,y+h,z,w+.1,.1,.5,tope)}};
/* ---------- bloque principal ---------- */
const ven=(x,y,w,h)=>({x,y,w,h,k:'rect',m:.07,cm:0xd99f34,f:'v',cv:0xf0ead9,nx:3,ny:4});
const F=[];for(const s of[-1,1])for(const x of[14.5,18.8,20.6,25,29.5,33.6]){F.push(ven(s*x,8.1,1.35,1.9));F.push(ven(s*x,4.1,1.2,.85))}
const ab=(q,a,b)=>q.filter(v=>v.x>a&&v.x<b);
for(const s of[-1,1]){const a=s>0?8.2:-37,b=s>0?37:-8.2;en(0,0,0,0,()=>muro(a,b,2.6,12.4,.8,'am',ab(F,a,b)));for(const[y,h]of[[7.05,.2],[11.5,.24],[12.35,.26]])banda((a+b)/2,y,.12,b-a,1.05,h);}
// entrepaño entre torres y puerta alta
muro(-5,5,2.6,12.6,.8,'am',[{x:0,y:N2,w:2.3,h:2.7,k:'rect',m:.12,cm:0xc98f2e,pasa:1},{x:-2.9,y:7.7,w:.75,h:1.7,k:'rect',m:.06,cm:0xd99f34,f:'v'},{x:2.9,y:7.7,w:.75,h:1.7,k:'rect',m:.06,cm:0xd99f34,f:'v'}]);
banda(0,11.5,.12,7,1.05,.22);banda(0,12.6,.05,7,.9,.12);almena(-3.6,3.6,12.7,.05,1.2,.7,.5);
box(0,10.2,1.1,3.7,.16,2.2,0x5e3d28);box(0,10.36,1.1,4.1,.14,2.5,AM);box(0,10.5,1.1,4.2,.1,2.6,BL);for(let i=0;i<5;i++)box((i-2)*.8,10.08,1.1,.12,.14,2.2,0x4a2f1f);
for(const s of[-1,1])en(s*1.05,N2,-.5,s*1.15,()=>{box(-s*0,0,-.55,.09,2.6,1.05,K.vi);box(s*-.05,.3,-.55,.05,.9,.8,K.po);box(s*-.05,1.4,-.55,.05,.9,.8,K.po)});
/* torres redondas de la fachada */
for(const s of[-1,1])en(s*6.6,0,.4,0,()=>{cil(0,2.6,0,2.55,11,'am',2.55,28);for(const[y,h,r]of[[7.05,.2,2.68],[11.5,.24,2.72],[13.4,.22,2.75]])cil(0,y,0,r,h,BL,r,28);cil(0,13.55,0,2.6,.35,'am',2.6,28);for(let i=0;i<14;i++){const a=i*Math.PI/7;en(Math.sin(a)*2.4,13.9,Math.cos(a)*2.4,a,()=>{box(0,0,0,.66,.62,.36,'am');box(0,.62,0,.76,.1,.46,BL)})}for(const a of[-.75,0,.75])en(Math.sin(a)*2.53,7.7,Math.cos(a)*2.53,a,()=>{box(0,-.06,.0,.75,2.05,.08,0xd99f34);box(0,0,.04,.55,1.9,.08,K.vid);box(0,.9,.08,.55,.06,.04,BL,0)});red(0,0,2.6)});
/* escalinata doble con parapeto */
for(const s of[-1,1]){const x0=s*12.4,x1=s*2.6;const P=forma(s>0?[[2.6,N1-.4],[12.8,N1-.4],[12.8,N1+.75],[2.6,N2+.95]]:[[-12.8,N1-.4],[-2.6,N1-.4],[-2.6,N2+.95],[-12.8,N1+.75]]);ext(P,.35,0,0,3.4,'am');viga([s*12.9,N1+.82,3.57],[x1,N2+1.02,3.57],.5,.16,BL);viga([s*12.6,N1-.35+.35,3.8],[x1,N2-.55,3.8],.1,.14,BL);
 for(let i=0;i<7;i++){const k=(i+.5)/7,x=mix(s*11.8,s*3,k),y=mix(N1+.3,N2+.35,k);saetera(x,y+.1,3.78,.8)}
 const n=18;for(let i=0;i<n;i++){const a=i/n,x=mix(x1,x0,a+.5/n);box(x,N1-.3,2,9.8/n+.02,(N2-N1)*(1-(i+1)/(n+1))+.3,2.8,0xc9bfac)}
 rampa(Math.min(x0,x1),Math.max(x0,x1),.5,3.45,s>0?N2:N1+.0,s>0?N1:N2,'x');cho(Math.min(s*2.6,s*12.8),Math.max(s*2.6,s*12.8),3.4,3.8,1);cho(s*8,s*12,.2,.5,1)}
caja(-2.7,N2-.35,-.4,2.7,N2,3.5,'pis');caja(-2.7,N1-.3,3.35,2.7,N2+.9,3.75,'am');box(0,N2+.9,3.57,5.8,.16,.6,BL);cho(-2.8,2.8,3.4,3.8,1);piso(-2.7,2.7,-.5,3.45,N2);ext(mueveF(hueco('rect',.95,.42),0,N2+.25,T.Shape),.05,0,0,3.75,0x3a332b);
// puerta baja con balconcito curvo almenado
{const y=N1;const medio=(r,h,yy,c,z=3.75)=>{const s=new T.Shape();s.absarc(0,0,r,0,Math.PI);const g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:18});g.rotateX(Math.PI/2);put(at(g,0,yy+h,z),c)};medio(2.5,.5,5.35,AM);medio(2.65,.16,5.85,BL);for(let i=0;i<9;i++){const a=(i+.5)*Math.PI/9;en(Math.cos(a)*2.4,6,3.75+Math.sin(a)*2.4,Math.PI/2-a,()=>{box(0,0,0,.5,.34,.24,AM);box(0,.34,0,.58,.07,.32,BL)})}for(const s of[-1,1])cil(s*1.35,y,5.2,.2,2.2,AM,.2,12);red(-1.35,5.2,.2);red(1.35,5.2,.2);box(0,y,3.78,1.5,2.05,.06,0x3b4650);for(let i=0;i<5;i++)box((i-2)*.28,y,3.83,.03,2,.03,BL,0);for(const s of[-1,1])for(let i=0;i<3;i++)box(s*(2.9+i*.75),y+.5,3.78,.1,.7,.05,0x3a2f24,0);medio(2.6,.4,y,0xd6cbb4)}
/* terraza, muro de la calle y gradas de entrada */
for(const s of[-1,1]){const a=s>0?5.2:-37.6,b=s>0?37.6:-5.2;en(0,0,13.5,0,()=>{caja(a,-.3,-.35,b,N1+.35,.35,'am')});cho(a,b,13.1,13.9);banda((a+b)/2,N1+.35,13.5,b-a,.85,.12,0xd59c33);const n=6;for(let i=0;i<=n;i++){const x=mix(s*5.7,s*37.2,i/n);box(x,-.3,13.5,1.1,6.3,.9,'am');box(x,6,13.5,1.35,.22,1.1,0xd59c33);cil(x,6.22,13.5,.05,.75,K.hi,.05,6);cil(x,6.95,13.5,.16,.42,0xf7efd9,.24,6);cil(x,7.37,13.5,.28,.2,K.hi,.04,6);if(i<n){const x2=mix(s*5.7,s*37.2,(i+1)/n),m=Math.min(x,x2)+.55,l=Math.abs(x2-x)-1.1,q=Math.round(l/.24);for(let k=0;k<=q;k++)box(m+k*l/q,N1+.47,13.5,.035,1.75,.035,K.hi,0);box(m+l/2,N1+.7,13.5,l,.05,.05,K.hi);box(m+l/2,N1+1.95,13.5,l,.05,.05,K.hi)}}
 caja(s>0?3.4:-5.2,-.3,8,s>0?5.2:-3.4,N1+.9,13.4,'am');cho(s*3.4,s*5.2,8,13.4);viga([s*3.5,N1+1,8],[s*3.5,1.2,13.4],.4,.14,BL);
 t.seto(s*8,15.4,s*22,15.4,.95,1);en(s*15,0,14.6,0,()=>{for(let i=0;i<9;i++)roca((i-4)*.9,.75+.25*Math.sin(i*2),0,.75,.7,.5,i%2?0x4f7a42:0x3f6a38,i,2)})}
gradas(15,-3.4,3.4,8,13.2,0,N1,'z',0x7d776e,-.3);rampa(-3.4,3.4,8,13.2,N1,.02);piso(-37.6,37.6,.4,8.05,N1);
for(const s of[-1,1])en(s*3.2,0,13.5,s*1.2,()=>{for(let i=0;i<12;i++)box(-s*(.1+i*.24),0,0,.035,2.6,.035,K.hi,0);for(const y of[.15,1.3,2.3])box(-s*1.45,y,0,2.8,.06,.05,K.hi)});cho(3.05,3.4,13,16.2,1);cho(-3.4,-3.05,13,16.2,1);
// Escudo Azul y sello junto al portón
en(-6.9,1.9,13.96,0,()=>{box(0,0,0,.62,.8,.04,BL);const g=(P,c)=>ext(forma(P),.03,0,0,.02,c,0);g([[-.24,.7],[.24,.7],[.24,.34],[0,.08],[-.24,.34]],0x1f4f8f);g([[-.24,.7],[0,.5],[-.24,.34]].map(p=>[p[0],p[1]]),BL);g([[.24,.7],[0,.5],[.24,.34]],BL)});
for(const[x,z]of[[-9,5.5],[8.5,6],[-16,6],[17,5.6],[25,6.5],[-27,6]])t.flores(x,z,1.5,8,[0xb0304a,0xd7486a]);
/* techos y paso hacia el patio */
faldon([[-37.2,12.4,-.3],[37.2,12.4,-.3],[37.2,12.8,-5.8],[-37.2,12.8,-5.8]],0x9a948a,{liso:1});faldon([[37.2,12.3,-11.4],[-37.2,12.3,-11.4],[-37.2,12.8,-5.8],[37.2,12.8,-5.8]],0x9a948a,{liso:1});
for(const s of[-1,1])en(s*1.6,0,-5.7,Math.PI/2,()=>muro(-5.4,5.4,N2,9.9,.3,'am',[]));caja(-1.6,9.7,-11,1.6,9.9,-.4,0x6f503c);caja(-1.6,N2-.1,-11.2,1.6,N2+.02,-.4,'pis');
/* cara al patio, almenada; en la almena rota se recuerda el mazazo */
en(0,0,-11.3,Math.PI,()=>{const v=[{x:0,y:N2,w:2.4,h:2.8,k:'medio',m:.16,cm:BL,pasa:1}];for(const s of[-1,1])for(const x of[5,9.5,14,18.5,23,27.5])v.push({x:s*x,y:7.8,w:1.3,h:1.7,k:'rect',m:.07,cm:0xd99f34,f:'v',cv:BL});muro(-30.4,30.4,N2-.4,12.3,.6,'am',v);banda(0,11.4,.1,60.8,.8,.2)});
const mur=(a,b,z,y1,c)=>{caja(a,N2-.6,z-.3,b,y1,z+.3,c)};
/* muro almenado frente al patio, bajo, del lado oeste */
{const z=-13.8;for(const[a,b]of[[-16,-4.2],[4.2,16]]){mur(a,b,z,N2+1.1,'am');cho(a,b,z-.3,z+.3,1);const n=9;for(let i=0;i<n;i++){const x=a+(i+.5)*(b-a)/n;if(a<0&&i===6){ext(forma([[-.38,0],[.38,0],[.3,.16],[.08,.1],[-.12,.3],[-.38,.22]]),.5,x,N2+1.1,z-.25,'am');for(let k=0;k<7;k++)roca(x-.5+R()*1.4,N2+.1,z-.75-R()*.9,.13+R()*.14,.1+R()*.08,.14,k%2?0xe0a63c:0xcfc4ac,k,0)}else{box(x,N2+1.1,z,.76,.72,.5,'am');box(x,N2+1.82,z,.88,.12,.62,BL)}}}
 // el mazo, sobre su pedestal
 en(-6.2,N2,-15.6,0,()=>{box(0,0,0,.6,.95,.6,0x7a4a2c);box(0,.95,0,.7,.07,.7,0x5d3820);palo([-.28,1.02,0],[.2,2.0,0],.05,0x2d332f,.045,8);en(.24,2.05,0,0,()=>{const g=new T.BoxGeometry(.72,.24,.24);g.rotateZ(-.45);put(g,0x2d332f)})});red(-6.2,-15.6,.45)}
/* alas laterales con corredor */
for(const s of[-1,1]){en(s*30.2,0,-33,-s*Math.PI/2,()=>{const v=[];for(let i=0;i<8;i++)v.push(i%3===1?{x:-17.5+i*5,y:N2,w:1.2,h:2.3,k:'rect',m:.1,cm:BL,f:'p'}:{x:-17.5+i*5,y:7.7,w:1.3,h:1.4,k:'rect',m:.08,cm:BL,f:'v',cv:BL});muro(-21.4,21.4,N2-.4,10.6,.4,'am',v)});
 caja(s>0?30.4:-37,2.6,-54.4,s>0?37:-30.4,10.4,-11.4,'am');for(let i=0;i<9;i++){const z=-13.5-i*4.9;box(s*27.2,N2,z,.26,3,.26,K.po);red(s*27.2,z,.18);box(s*27.2,N2+2.9,z,.3,.16,1.2,K.po)}caja(s>0?27:-30.2,N2-.2,-53.6,s>0?30.2:-27,N2+.04,-11.6,'pis',0);
 const e=[[s*26.6,9.65,-11.7],[s*26.6,9.65,-54.6],[s*33.6,12.6,-54.6],[s*33.6,12.6,-11.7]];faldon(e,'teja');faldon([[s*37.5,10.6,-54.6],[s*37.5,10.6,-11.7],[s*33.6,12.6,-11.7],[s*33.6,12.6,-54.6]],'teja');cumbre([s*33.6,12.65,-11.7],[s*33.6,12.65,-54.6]);
 /* torreones del este, con las marcas de bala */
 en(s*35,0,-55.6,0,()=>{cil(0,1.2,0,3.45,.8,0xa49d8f,3.45,30);cil(0,2,0,3.3,8.6,'tor',3.3,34);cil(0,10.6,0,3.45,.2,BL,3.45,30);cil(0,10.8,0,3.1,.95,0x3a352f,3.1,30);for(let i=0;i<12;i++){const a=i*Math.PI/6;en(Math.sin(a)*3.1,10.8,Math.cos(a)*3.1,a,()=>box(0,0,.02,.8,.95,.5,0xc9b98d))}cil(0,11.75,0,3.4,.3,0xd3a23f,3.55,30);for(let i=0;i<20;i++){const a=i*Math.PI/10;en(Math.sin(a)*3.65,0,Math.cos(a)*3.65,a,()=>{box(0,12.0,-.1,.42,.3,.5,0xb8a46f);box(0,12.3,0,.42,.35,.75,0xc4bdad)})}cil(0,12.6,0,4.05,1.5,'tor',4.05,34);cil(0,13.3,0,4.15,.16,0xd8d2c4,4.15,30);for(let i=0;i<20;i++){const a=i*Math.PI/10+.1;en(Math.sin(a)*3.95,14.1,Math.cos(a)*3.95,a,()=>box(0,0,0,.72,.85,.5,'con'))}for(let i=0;i<14;i++){const a=i*Math.PI/7;en(Math.sin(a)*3.31,5.4,Math.cos(a)*3.31,a,()=>saetera(0,0,0,1.1))}red(0,0,3.6)})}
/* muro del este hacia la calle, con salida */
for(const[a,b]of[[-31.6,-13.4],[-8.6,31.6]]){caja(a,1,-54.9,b,N2+1.5,-54.2,'mur');cho(a,b,-55,-54.1);const n=Math.round((b-a)/2.6);for(let i=0;i<n;i++)box(a+(i+.5)*(b-a)/n,N2+1.5,-54.55,1.5,.35,.8,'mur')}
for(const x of[-13.2,-8.8]){box(x,3,-54.5,.8,7,.9,'mur');box(x,10,-54.5,1,.2,1.1,BL)}
gradas(14,-13,-9,-54.6,-59.6,3.4,N2,'z',0xb0a999,2.8);rampa(-13,-9,-59.6,-54.4,3.42,N2);for(const x of[-13.2,-8.8]){caja(x-.2,3,-59.6,x+.2,N2+.3,-54.9,'mur');cho(x-.2,x+.2,-59.6,-54.9,1)}
/* patio: zacate, senderos, esferas y árboles */
const esfe=(x,z,r)=>{const g=new T.IcosahedronGeometry(r,4);put(at(g,x,N2+r*.86,z),0x8d8a7d,0);const h=new T.TorusGeometry(r*.8,.06,6,24);h.rotateX(Math.PI/2);put(at(h,x,N2+.05,z),0xb7ab92,0);red(x,z,r)};
esfe(9.5,-26,1.05);esfe(13.2,-24,.7);esfe(12.6,-28.4,.55);esfe(-10,-41,.85);esfe(7.5,-30.2,.38);
t.gran(-16,-29,{h:12,r:.5,s:3,n:3});t.gran(18,-42,{h:13,r:.55,s:8,n:3,c:[K.vo,0x6f9150,K.ve]});t.gran(-4,-47,{h:7,r:.28,s:12,n:2,c:[0xb45a9a,0xc573ad]});t.palma(21,-20,8);t.palma(-22,-46,9);t.palma(-19.5,-18.5,7);
for(const[x,z,r]of[[4.5,-22,-.5],[-4.5,-24,.6],[3.6,-39,-1.57],[-20,-37,1.57]])t.banca(x,z,r);t.seto(-24,-22,-24,-30,.7);t.seto(24,-28,24,-38,.7);t.flores(0,-33,2.4,18);for(let i=0;i<14;i++){const a=i*.449;roca(Math.cos(a)*3,N2+.1,-33+Math.sin(a)*3,.4,.22,.35,K.roca,i,0)}t.red(0,-33,3.1);
palo([0,N2,-36.4],[0,N2+9,-36.4],.06,K.me);t.bandera(0,N2+8.1,-36.4,2.6,1.6);
/* casa de los comandantes */
en(-49,0,-58.5,Math.PI/2*0,()=>{const y=3,W=8.4,L=7;caja(-W,2.6,-L,W,6,L,0xb5583d);caja(-W,6,-L,W,10,L,0xb5583d);cho(-W,W,-L,L);caja(-W-.6,5.7,-L-.6,W+.6,6,L+.6,0xd8d2c6);const bal=(l,f)=>{const n=Math.round(l/.62);for(let i=0;i<n;i++){const x=(i+.5)*l/n-l/2;f(x,()=>{box(0,6,0,.12,.75,.12,0xd8d2c6);const g=new T.TorusGeometry(.19,.05,5,12);put(at(g,.31,6.4,0),0xd8d2c6,0)})}};bal(2*W+1.2,(x,q)=>{en(x,0,L+.5,0,q);en(x,0,-L-.5,0,q)});bal(2*L+1.2,(x,q)=>{en(W+.5,0,x,Math.PI/2,q);en(-W-.5,0,x,Math.PI/2,q)});for(const s of[-1,1]){box(0,6.75,s*(L+.5),2*W+1.4,.14,.3,0xe6e0d3);box(s*(W+.5),6.75,0,.3,.14,2*L+1.4,0xe6e0d3)}
 const v=(l,n)=>{for(let i=0;i<n;i++){const x=(i-(n-1)/2)*l/n;ext(mueveF(hueco('bajo',1.6,2.7),x,6.35,T.Shape),.12,0,0,0,0xe9e0c4);for(let k=0;k<5;k++)for(const s of[-1,1])box(x+s*.82,6.4+k*.55,.06,.26,.26,.14,0xe9e0c4);ext(mueveF(hueco('bajo',1.05,2.3),x,6.4,T.Shape),.16,0,0,0,K.vid);for(let k=-1;k<2;k++)box(x+k*.27,6.4,.18,.04,2.1,.04,BL,0)}};en(0,0,-L,Math.PI,()=>v(2*W,5));en(W,0,0,Math.PI/2,()=>v(2*L,4));en(0,0,L,0,()=>v(2*W,5));
 faldon([[-W-1,10,L+1],[W+1,10,L+1],[W-5,12.4,0],[-W+5,12.4,0]],0x8c3f3a);faldon([[W+1,10,-L-1],[-W-1,10,-L-1],[-W+5,12.4,0],[W-5,12.4,0]],0x8c3f3a);faldon([[W+1,10,L+1],[W+1,10,-L-1],[W-5,12.4,0]],0x8c3f3a);faldon([[-W-1,10,-L-1],[-W-1,10,L+1],[-W+5,12.4,0]],0x8c3f3a);box(0,9.8,0,2*W+2,.2,2*L+2,0xe6dcc0)});
for(const x of[-27,-17,0,14,23])t.farol(x,-62.2,5);
/* plaza de la Democracia y ciudad */
for(const[x,z]of[[-12,24],[12,24],[-24,34],[24,34]])t.farol(x,z,4);for(const[x,z,r]of[[-8,30,0],[8,30,0],[-18,22,.6],[18,22,-.6]])t.banca(x,z,r,0xb7b0a2);t.flores(-9,19.5,2.2,16);t.flores(10,19.8,2.4,16);t.gran(-28,26,{h:9,r:.35,s:31,n:2});t.gran(30,27,{h:9,r:.35,s:33,n:2,c:[K.vo,K.ve]});
const tipo=(x,z)=>{const u=Math.abs(x);if(z>13&&z<46&&u<44){if(z<20.4&&u>6&&u<25&&z<17.6)return'z';if((u>13&&u<38&&z>21&&z<42&&(x+z)%9>1.5))return z>24&&u>20?'z':'a';return'a'}if(z>=46&&z<49)return'b';if(z>=49&&z<57)return'c';if(u<37.6&&z>-54.6){if(z>0)return'z';if(u<1.6||u<2.2&&z>-20||Math.abs(z+33)<1.4||Math.hypot(x,z+33)<4.6||Math.abs(x+11)<1.5&&z<-33)return'a';return'z'}if(z<-54.6&&z>-62.8)return z<-60.4||u<14&&z<-59?'a':'z';if(z<=-62.8&&z>-63.4)return'b';if(z<=-63.4&&z>-73)return'c';return u>44||z<-73?'l':'z'};
t.tierra([-46,-76,46,46],[-170,-190,170,150],tipo);t.zacate(1700,-44,44,-61,-14,(x,z)=>tipo(x,z)==='z');
t.ronda(60,96,0,-10,(x,z)=>z>62||z<-80||Math.abs(x)>66,9);t.bosque([[-50,-20,1.3],[51,-24,1.4],[52,6,1.1],[-52,14,1.2],[50,-50,1.3],[-30,62,1],[28,64,1],[-64,-34,1.2]]);
t.cerros(0,[[330,26,60,0x8fb3bd,.8],[262,14,34,0x86a98a,1.1],[214,2,14,0x9aa787,2.1]]);
return t.arma()}
