// Teatro Variedades, San José. Fachada medida sobre fotos de Jimena Murillo Murillo (2025), Rodtico21 (2013) y Guanlong D. (2012). Por dentro no se dibujó.
import {T,taller,DIB,K,azar,mix,tela} from './taller.js';
const VE=0xa3bd8f,V2=0x8fae7f,VO=0x3f6b4a,CR=0xe9dcc0,C2=0xd8c8a8,MO=0xe3cfb4,BU=0x6d2f35,HI=0x33352f;
export function construye(){
const t=taller({terreno:()=>0,dib:{ver:DIB.repello('#a3bd8f',['rgba(130,160,115,.35)','rgba(200,220,185,.45)'],12,6,3),osc:DIB.repello('#41694b',['rgba(30,55,40,.35)','rgba(110,140,105,.25)'],12,6,3),zin:DIB.zinc('#b9bab2','#999b93'),
 pue:[1.7,3,()=>tela(512,904,(g,W,H)=>{g.fillStyle='#e6d6ba';g.fillRect(0,0,W,H);for(let i=0;i<4;i++){const x=i*W/4,w=W/4;g.fillStyle='#4a4a44';g.fillRect(x+w*.2,H*.06,w*.6,H*.5);g.strokeStyle='#d8c8a8';g.lineWidth=7;for(let k=1;k<4;k++){g.beginPath();g.moveTo(x+w*.2,H*(.06+k*.125));g.lineTo(x+w*.8,H*(.06+k*.125));g.stroke()}g.strokeStyle='#bda98a';g.lineWidth=5;g.strokeRect(x+w*.18,H*.05,w*.64,H*.52);g.strokeRect(x+w*.18,H*.62,w*.64,H*.31);g.strokeStyle='#a08c6e';g.lineWidth=4;g.strokeRect(x,0,w,H)}},0)],
 cel:[.7,1.6,()=>tela(200,460,(g,W,H)=>{g.fillStyle='#8fb58a';g.fillRect(0,0,W,H);for(let i=0;i<20;i++){g.fillStyle=i%2?'#6f9670':'#a9c99f';g.fillRect(18,16+i*21.5,W-36,14)}g.strokeStyle='#5f8562';g.lineWidth=7;g.strokeRect(3,3,W-6,H-6)},0)]}});
const{en,box,caja,cil,esf,torno,palo,viga,roca,muro,faldon,ext,hueco,mueveF,forma,cho,put,at,letrero}=t;
const pl=(id,x,y,w,h,z)=>t.pone(at(new T.PlaneGeometry(w,h),x,y+h/2,z),id,0);
/* ---------- relieves ---------- */
const hoja=(x,y,l,a,c=CR,e=.07)=>{const g=new T.CircleGeometry(1,8);g.scale(l*.24,l/2,1);g.translate(0,l/2,0);g.rotateZ(a);put(at(g,x,y,e),c,0)};
const guir=(x0,x1,y,c,z=.08)=>{const n=11;for(let i=0;i<=n;i++){const k=i/n;esf(mix(x0,x1,k),y-c*4*k*(1-k),z,.075+.03*Math.sin(k*Math.PI),i%3?MO:CR,[1,1,.7],7)}for(const x of[x0,x1])for(let i=0;i<3;i++)hoja(x,y,.24,(i-1)*.6,CR,z)};
const masc=(x,y,r,z=.1)=>{esf(x,y,z,r,CR,[.85,1.1,.55],12);for(const s of[-1,1])esf(x+s*r*.32,y+r*.15,z+r*.5,r*.11,0xa8936f,[1,.7,.5],6);esf(x,y-r*.45,z+r*.45,r*.2,0xa8936f,[1.2,.7,.4],8);for(let i=0;i<7;i++){const a=-1.3+i*.43;esf(x+Math.sin(a)*r*.95,y+r*.45+Math.cos(a)*r*.65,z,r*.27,MO,[1,1,.7],7)}};
const mens=(x,y,h=.95,z=0)=>{const q=[];for(let i=0;i<=9;i++){const k=i/9;q.push([y+h*k,.16+.62*k*k])}for(let i=0;i<9;i++)viga([x,q[i][0],z+q[i][1]*.5],[x,q[i+1][0],z+q[i+1][1]*.5],.34,q[i][1]+.12,CR,0);for(const[yy,zz,r]of[[y+h*.92,.62,.19],[y+.08,.2,.13]]){const g=new T.CylinderGeometry(r,r,.4,12);g.rotateZ(Math.PI/2);put(at(g,x,yy,z+zz),MO)}for(let i=0;i<3;i++)hoja(x,y+.25+i*.2,.3,(i-1)*.25,MO,z+.28+i*.13)};
const pil=(x,y0,y1,w=.5,z=0)=>{box(x,y0,z+.1,w,y1-y0,.2,VE);for(let i=0;i<4;i++)box(x+(i-1.5)*w*.22,y0+.4,z+.21,w*.11,y1-y0-1.05,.03,CR,0);box(x,y0,z+.13,w+.14,.3,.28,CR);box(x,y1-.14,z+.15,w+.3,.16,.4,CR);masc(x,y1-.42,.2,z+.24);for(const s of[-1,1])hoja(x+s*w*.45,y1-.62,.42,-s*.35,MO,z+.24)};
/* ---------- cuerpo ---------- */
const A=8.1,HC=8.75;
caja(-A,0,-30,A,HC+.4,-.3,'ver');cho(-A,A,-30,.05);
en(0,0,0,0,()=>{
 caja(-A,4,-.3,A,HC,0,'ver');caja(-A,0,-.3,A,4,0,'osc');caja(-A,0,-.05,A,.28,.12,BU);
 // planta baja: puertas plegables, vitrinas y pilastras con remate crema
 const pb=x=>{box(x,.28,.12,.62,3.6,.26,'osc');box(x,.28,.16,.74,.5,.34,'osc');box(x,1.62,.16,.86,.2,.36,CR);ext(forma([[-.43,0],[.43,0],[.25,-.36],[.12,-.5],[-.12,-.5],[-.25,-.36]]),.32,x,1.62,.0,CR);box(x,.85,.26,.34,.36,.03,CR);for(let i=0;i<3;i++)box(x+(i-1)*.15,2,.255,.06,1.7,.03,0x6f9172,0)};
 for(const s of[-1,1]){for(const x of[2.95,4.85,7.85])pb(s*x);const m=s*3.9;box(m,.45,.05,1.15,.9,.1,'osc');for(const[w,h]of[[.95,.62]])for(const[a,b,c,d]of[[0,.0,w,.05],[0,h,w,.05],[-w/2,0,.05,h],[w/2,0,.05,h]])box(m+a,.55+b,.12,c,d,.05,CR,0);box(m,1.85,.06,.95,1.75,.1,0x5a4a35);box(m,1.93,.12,.8,1.58,.03,0x2e3d36);
  box(s*6.35,.28,-.02,2.15,.1,.3,BU);pl('pue',s*6.35,.38,2.05,3.35,.03);box(s*6.35,3.72,.05,2.3,.14,.18,CR);for(const q of[-1,1])box(s*6.35+q*1.1,.38,.05,.12,3.4,.16,CR);
  box(s*1.32,.0,.25,1.95,.16,.85,BU);box(s*1.32,.16,.05,1.95,.14,.5,BU);pl('pue',s*1.32,.38,1.85,3.35,.03);box(s*1.32,3.72,.05,2.1,.14,.18,CR);for(const q of[-1,1])box(s*1.32+q*1,.38,.05,.12,3.4,.16,CR)}
 box(0,.45,.05,.5,3.4,.12,'osc');box(0,1.85,.12,.42,1.5,.03,0x5a4a35);
 // marquesina de lata sobre ménsulas de hierro
 caja(-A-.05,4.0,0,A+.05,4.12,2.1,V2);caja(-A-.05,4.12,1.95,A+.05,4.42,2.12,VE);caja(-A-.05,4.42,1.9,A+.05,4.5,2.18,CR);faldon([[-A,4.45,2.05],[A,4.45,2.05],[A,4.75,.02],[-A,4.75,.02]],'zin',{liso:1});
 for(const x of[-7.85,-4.85,-2.95,0,2.95,4.85,7.85]){const g=new T.TorusGeometry(1.3,.03,5,14,Math.PI/2);g.rotateY(-Math.PI/2);g.translate(0,2.7,.2);put(at(g,x,0,0),HI,0);palo([x,2.75,.2],[x,4,.2],.03,HI);palo([x,3.95,.2],[x,3.95,1.9],.03,HI);for(const[y,z,r]of[[3.55,.55,.22],[3.75,1.0,.12]]){const c=new T.TorusGeometry(r,.02,5,14);c.rotateY(Math.PI/2);put(at(c,x,y,z),HI,0)}}
 // piso alto: pilastras pareadas, dragones, ventanas de arco y balcones
 for(const s of[-1,1]){for(const x of[3.05,4.75])pil(s*x,4.75,HC-.35);const m=s*3.9;
  for(const[a,b,c,d]of[[0,0,.95,.07],[0,1.2,.95,.07],[-.45,0,.07,1.27],[.45,0,.07,1.27]])box(m+a,6.75+b,.05,c,d,.09,CR,0);ext(forma([[-.45,.0],[.45,0],[0,-.28]]),.06,m,6.75,0,CR);esf(m,6.42,.1,.1,CR,[1,1,.6],8);
  // dragón de hierro
  {const p=[[0,7.15,.1],[0,7.35,.35],[0,7.62,.45],[0,7.75,.72],[0,7.62,.98],[0,7.7,1.25]];for(let i=0;i<5;i++)palo(p[i].map((v,k)=>k?v:m),p[i+1].map((v,k)=>k?v:m),.085-.008*i,HI,.075-.008*i);viga([m,7.72,1.2],[m,7.6,1.52],.1,.1,HI);viga([m,7.66,1.2],[m,7.46,1.42],.08,.05,HI);for(const q of[-1,1]){const w=new T.Shape();w.moveTo(0,0);w.lineTo(.5,.42);w.lineTo(.42,.12);w.lineTo(.55,-.02);w.lineTo(.3,-.08);w.lineTo(.25,-.26);w.closePath();const g=new T.ShapeGeometry(w);if(q<0)g.scale(-1,1,1);g.rotateY(q*.5);put(at(g,m,7.55,.5),HI,0);palo([m+q*.03,7.75,1.18],[m+q*.08,7.95,1.05],.02,HI,.004)}}
  guir(m-.42,m+.42,8.05,.13);masc(m,8.06,.13,.08);
  // máscaras y guirnaldas bajo el paño
  box(m,5.95,.05,1.2,.1,.12,CR,0);masc(m,5.72,.18);guir(m-.55,m-.15,5.78,.1);guir(m+.15,m+.55,5.78,.1);guir(m-.45,m+.45,5.3,.2);
  // ventana lateral con balconcito
  const v=s*6.4;ext(mueveF(hueco('medio',1.75,2.75,.14),v,5.95,T.Shape),.06,0,0,0,CR);ext(mueveF(hueco('medio',1.75,2.75),v,5.95,T.Shape),.08,0,0,0,V2);for(let i=0;i<5;i++){const a=Math.PI*(i+.5)/5;viga([v,7.85,.1],[v+Math.cos(a)*.82,7.85+Math.sin(a)*.82,.1],.04,.03,0x7da07a,0)}box(v,7.78,.08,1.75,.1,.1,CR);for(const q of[-1,1])pl('cel',v+q*.44,5.98,.84,1.78,.095);
  for(const q of[-1,1])for(let i=0;i<3;i++)hoja(v+q*.98,8.05,.36,-q*(.2+i*.5),CR);
  box(v,5.72,.4,2.25,.14,.85,CR);box(v,5.1,.38,2.1,.62,.76,VE);box(v,5.0,.4,2.3,.12,.88,CR);for(const[a,b,c,d]of[[0,.1,1.8,.05],[0,.47,1.8,.05],[-.88,.1,.05,.42],[.88,.1,.05,.42]])box(v+a,5.1+b,.77,c,d,.04,CR,0);for(const q of[-1,1])mens(v+q*.85,4.5,.5,.05);
  // centro: dos ventanas de arco
  const c=s*1.32;ext(mueveF(hueco('medio',1.55,2.7,.13),c,5.95,T.Shape),.06,0,0,0,CR);ext(mueveF(hueco('medio',1.55,2.7),c,5.95,T.Shape),.08,0,0,0,V2);for(let i=0;i<5;i++){const a=Math.PI*(i+.5)/5;viga([c,7.9,.1],[c+Math.cos(a)*.72,7.9+Math.sin(a)*.72,.1],.04,.03,0x7da07a,0)}box(c,7.83,.08,1.55,.09,.1,CR);for(const q of[-1,1])pl('cel',c+q*.39,5.98,.74,1.83,.095);mens(s*2.35,4.5,.5,.05);mens(s*.28,4.5,.5,.05);guir(s*1.32-.5,s*1.32+.5,4.98,.12)}
 // antorcha con corona al centro
 torno([[.03,0],[.07,.15],[.05,.3],[.1,1.2],[.06,1.3],[.14,1.42],[.12,1.55],[0,1.5]],0,6.1,.1,CR,10);for(let i=0;i<5;i++)hoja(0,7.55,.4,(i-2)*.28,CR,.12);{const g=new T.TorusGeometry(.24,.06,7,18);put(at(g,0,7.1,.14),MO,0)}for(let i=0;i<10;i++){const a=i*.628;esf(Math.sin(a)*.24,7.1+Math.cos(a)*.24,.2,.05,CR,[1,1,.6],6)}for(const s of[-1,1])guir(s*.05,s*.42,8.15,.1);
 // balcón corrido con tres rejillas
 box(0,5.72,.45,5.1,.14,.95,CR);box(0,5.1,.43,4.95,.62,.86,VE);box(0,5.0,.45,5.2,.12,.98,CR);for(const x of[-1.6,0,1.6]){box(x,5.18,.87,1.4,.42,.03,0x73936f);for(let i=0;i<4;i++)box(x,5.22+i*.1,.89,1.3,.04,.03,CR,0)}
 // entablamento con dentículos
 box(0,HC-.35,.12,2*A+.1,.16,.36,CR);box(0,HC-.19,.08,2*A,.3,.24,VE);const n=54;for(let i=0;i<n;i++)box(mix(-A+.1,A-.1,i/(n-1)),HC+.1,.28,.16,.14,.34,CR,0);box(0,HC+.24,.35,2*A+.4,.16,.95,CR);box(0,HC+.4,.42,2*A+.6,.13,1.1,C2);
 // ático y frontón
 caja(-A,HC+.5,-.35,A,HC+1.15,-.05,'ver');box(0,HC+1.1,-.18,2*A+.1,.12,.45,CR);
 const Y=HC+.5,F=[[-5.3,0],[5.3,0],[5.3,1.35],[3.1,2.35],[1.1,3.15],[0,3.4],[-1.1,3.15],[-3.1,2.35],[-5.3,1.35]];ext(forma(F),.5,0,Y,-.4,'ver');const c=F.slice(2);for(let i=0;i<c.length-1;i++){const[a,b]=[c[i],c[i+1]];viga([a[0]*1.04,Y+a[1]+.12,.12],[b[0]*1.04,Y+b[1]+.12,.12],.75,.18,CR);viga([a[0]*1.05,Y+a[1]+.27,.16],[b[0]*1.05,Y+b[1]+.27,.16],.9,.1,C2);const l=Math.hypot(b[0]-a[0],b[1]-a[1]),m=Math.round(l/.3);for(let k=0;k<m;k++){const u=(k+.5)/m;box(mix(a[0],b[0],u),Y+mix(a[1],b[1],u)-.1,.18,.15,.13,.18,CR,0)}}
 // tímpano: arcos, figuras en cuarto de círculo, lira y ramas
 const arcp=(R0,r,a,b,z=.1,col=CR,x=0,y=.35)=>{const s=new T.Shape();s.absarc(0,0,R0,a,b);s.absarc(0,0,r,b,a,true);s.closePath();ext(s,.07,x,Y+y,z,col,0,24)};arcp(2.35,2.2,0,Math.PI);arcp(2.0,1.93,0,Math.PI);arcp(.55,.45,0,Math.PI);arcp(.3,.22,0,Math.PI);
 for(const s of[-1,1]){const m=new T.Shape();const p=[];for(let i=0;i<=8;i++){const a=.2+i*(1.05)/8;p.push([Math.cos(a)*1.82,Math.sin(a)*1.82])}p.push([.62,.55]);p.push([.75,.35]);ext(forma(p.map(q=>[q[0]*s,q[1]])),.05,0,Y+.35,.09,0xb7cda3);for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];viga([a[0]*s,Y+.35+a[1],.17],[b[0]*s,Y+.35+b[1],.17],.05,.05,CR,0)}
  // figura sentada
  const X=s*1.12,y=Y+.75;esf(X,y+.72,.24,.12,CR,[1,1.15,.8],10);torno([[.12,0],[.17,.2],[.12,.42],[0,.5]],X,y+.16,.2,CR,10);palo([X,y+.2,.24],[X+s*.36,y+.16,.28],.1,MO,.08);palo([X+s*.36,y+.16,.28],[X+s*.34,y-.14,.26],.08,MO,.06);palo([X-s*.08,y+.52,.26],[X-s*.32,y+.36,.28],.05,CR);palo([X+s*.1,y+.52,.26],[X+s*.36,y+.42,.28],.05,CR);
  for(let i=0;i<6;i++)hoja(s*(2.65+i*.16),Y+.95-i*.05,.42,-s*(.2+i*.3)+(i%2?.6:0)*s,i%2?MO:CR,.12);esf(s*2.7,Y+.95,.14,.09,CR,[1,1,.6],8);
  viga([s*2.75,Y+.35,.13],[s*4.7,Y+.35,.13],.06,.06,CR,0);viga([s*4.7,Y+.35,.13],[s*4.7,Y+1.15,.13],.06,.06,CR,0);viga([s*4.7,Y+1.15,.13],[s*2.65,Y+2.05,.13],.06,.06,CR,0);
  {const g=new T.CylinderGeometry(.38,.38,.6,18);g.rotateX(Math.PI/2);put(at(g,s*4.3,Y+.42,.2),VE);const h=new T.TorusGeometry(.24,.04,6,18);put(at(h,s*4.3,Y+.42,.51),CR,0);esf(s*4.3,Y+.42,.52,.1,CR,[1,1,.5],8)}}
 {const y=Y+1.45,z=.28;box(0,y,z,.42,.09,.1,CR);for(const s of[-1,1]){let q=null;for(let i=0;i<=10;i++){const k=i/10,v=[s*(.17+.18*Math.sin(k*3.1)-.02*k+.1*Math.max(0,k-.8)*5),y+.08+k*.82,z];if(q)palo(q,v,.05,CR);q=v}esf(s*.3,y+.95,z,.07,CR)}box(0,y+.78,z,.5,.05,.06,CR);for(let i=0;i<4;i++)palo([-.12+i*.08,y+.1,z],[-.12+i*.08,y+.78,z],.009,C2,.009,4);masc(0,y+1.1,.12,z-.05);for(const s of[-1,1])for(let i=0;i<6;i++){const a=.3+i*.36;hoja(s*Math.sin(a)*.5,y+.42-Math.cos(a)*.5,.2,s*(-a-1.2),i%2?MO:CR,z-.05)}}
 palo([0,Y+3.5,.45],[0,Y+3.2,.9],.03,HI);palo([0,Y+3.55,.3],[0,Y+3.9,.3],.03,HI)});
faldon([[-A,HC+1.0,-.4],[-A,HC+1.0,-30],[0,HC+3.2,-30],[0,HC+3.2,-.4]],'zin',{liso:1});faldon([[A,HC+1.0,-30],[A,HC+1.0,-.4],[0,HC+3.2,-.4],[0,HC+3.2,-30]],'zin',{liso:1});ext(forma([[-A,0],[A,0],[0,2.2]]),.2,0,HC+1.0,-30,VE);
/* anexo de la izquierda, de tablero */
caja(-11.4,0,-18,-A,8.1,-.35,'ver');cho(-11.4,-A,-18,.0);for(let i=0;i<6;i++)box(-9.75,4.9+i*.52,-.32,3.2,.06,.1,CR,0);box(-9.75,8.0,-.2,3.4,.2,.5,CR);caja(-11.4,0,-.36,-A,4,-.2,'osc');box(-9.75,.1,-.18,2.6,3.2,.05,0x2c332e);for(let i=0;i<13;i++)box(-11+i*.21,.1,-.12,.04,3.2,.04,HI,0);box(-9.75,3.05,.0,2.7,.7,.12,0x33443b);for(const y of[3.12,3.42])box(-9.75,y,.08,2.4,.24,.03,0xe9e4d6);caja(-11.4,4,-.3,-A,4.12,1.9,V2);caja(-11.4,4.12,1.78,-A,4.42,1.94,VE);palo([-8.25,4.6,-.15],[-8.25,8,-.15],.05,V2);
/* ---------- vecinos ---------- */
const edif=(x0,x1,z0,z1,h,c,v,o={})=>{caja(x0,0,z0,x1,h,z1,c);cho(x0,x1,z0,z1);const n=Math.max(1,Math.floor((h-3.8)/3)),w=x1-x0,f=o.f??1,zf=f>0?z1:z0;for(let i=0;i<n;i++){const y=4.4+i*3;if(o.bal){box((x0+x1)/2,y-.55,zf+f*.55,w-.4,.75,1.1,o.bal);for(let k=0;k<4;k++)box(mix(x0,x1,(k+.5)/4),y+.3,zf+f*.05,w*.17,1.7,.06,v)}else if(o.banda){box((x0+x1)/2,y-.5,zf+f*.3,w+.2,1,.7,o.banda);box((x0+x1)/2,y+.5,zf+f*.03,w-.3,1.75,.06,v)}else{const m=Math.round(w/1.9);for(let k=0;k<m;k++)box(mix(x0,x1,(k+.5)/m),y,zf+f*.03,1.05,1.6,.08,v)}}
 // locales de la planta baja
 const m=Math.max(1,Math.round(w/3.4));for(let k=0;k<m;k++){const x=mix(x0,x1,(k+.5)/m),lw=w/m-.5;box(x,.1,zf+f*.03,lw,2.6,.08,k%2?0x3d4a50:0x9a968a);if(k%2===0)for(let i=0;i<8;i++)box(x,.3+i*.3,zf+f*.08,lw,.03,.03,0x7d796e,0)}box((x0+x1)/2,3.0,zf+f*.6,w,.14,1.3,o.al??0xb7ada0);box((x0+x1)/2,3.0,zf+f*1.22,w,.5,.08,o.al??0xb7ada0)};
edif(-26,-11.5,-17,-.3,24,0xe4e1d8,0x5d7680,{bal:0x4f93ad});edif(8.25,25,-22,-.6,34,0xb4b2ab,0x55636a,{banda:0xc9c6be});edif(-46,-26.1,-15,-.2,9.6,0xd9c3a0,0x5d6f74);edif(25.1,44,-15,-.2,8.6,0xcfae8c,0x5d6f74,{al:0x8f5a4a});
// celosía metálica del edificio de la derecha
for(let i=0;i<9;i++)palo([8.35+i*.32,4.2,.15],[8.35+i*.32,13,.15],.02,0x5a605e,.02,4);for(let i=0;i<8;i++)viga([8.3,4.6+i*1.15,.15],[11,4.6+i*1.15,.15],.03,.03,0x5a605e,0);
const ZO=12.2;const op=(x0,x1,h,c,v,o={})=>edif(x0,x1,ZO,ZO+14,h,c,v,{...o,f:-1});op(-46,-25,10.5,0xcbb8a0,0x5d6f74);op(-24.9,-9,13.2,0xb9c4b8,0x5d6f74,{al:0x4f6b5a});op(-8.9,6,7.4,0xe0d0b4,0x5d6f74,{al:0x8f3d3d});op(6.1,22,16.4,0xd3cdc0,0x55636a,{banda:0xdedad0});op(22.1,46,9.8,0xcfae8c,0x5d6f74);
/* ---------- calle 5 ---------- */
caja(-46,-.1,-.2,46,.14,2.35,0xcfc5b2,0);t.piso(-46,46,-.2,2.35,.14);t.rampa(-46,46,2.35,2.6,.14,0);caja(-46,-.1,2.35,46,.15,2.52,0xd9b23f,0);caja(-46,-.1,9.75,46,.14,ZO,0xcfc5b2,0);t.piso(-46,46,9.75,ZO,.14);t.rampa(-46,46,9.5,9.75,0,.14);caja(-46,-.1,9.6,46,.15,9.75,0xd9b23f,0);for(let i=0;i<61;i++){box(-45+i*1.5,.141,1.1,.025,.004,2.4,0xa89c86,0);box(-45+i*1.5,.141,11,.025,.004,2.4,0xa89c86,0)}
const cuel=(x,z,s)=>{cil(x,.1,z,.19,.7,0x33433c,.12,10);cil(x,.8,z,.07,4.9,0x33433c,.05,8,0);const g=new T.TorusGeometry(.7,.045,6,16,Math.PI);g.rotateY(Math.PI/2);put(at(g,x,5.7,z+s*.7),0x33433c,0);cil(x,5.35,z+s*1.4,.24,.3,0x33433c,.08,10);esf(x,5.28,z+s*1.4,.2,0xf7efd9);t.red(x,z,.2)};
for(const x of[-22,-12.6,10.3,24])cuel(x,2.05,1);for(const x of[-19,-9.6,16])cuel(x,10.1,-1);
for(const x of[-14.5,14.5])en(x,.14,10.9,0,()=>{box(0,.42,0,1.7,.07,.46,0x8f8678);for(const s of[-.65,.65])box(s,0,0,.09,.42,.42,K.hi);cho(-.9,.9,-.3,.3,1)});
for(const x of[-6,13,-19]){cil(x,.14,2.0,.26,.75,0x4b5a50,.29,12);t.red(x,2.0,.3)}
for(const[x,s]of[[-30,31],[33,37]])t.gran(x,1.3,{h:7,r:.22,s,n:2,c:[K.vo,0x6f9150]});
const tipo=(x,z)=>{if(z>2.35&&z<9.75)return Math.abs(z-6)<.08&&Math.floor(x/1.6)%2===0?'p':Math.abs(x)>41&&Math.abs(x)<44&&Math.floor(z/.6)%2?'p':'c';if(Math.abs(x)>46&&Math.abs(x)<54)return'c';return'a'};
t.tierra([-40,-10,40,20],[-150,-140,150,140],tipo);
t.ronda(64,72,0,-6,(x,z)=>Math.abs(x)>58||z<-48||z>44);t.cerros(0,[[330,26,70,0x8fb3bd,.8],[262,12,40,0x86a98a,1.1],[214,2,14,0x86a765,2.1]]);
return t.arma()}
