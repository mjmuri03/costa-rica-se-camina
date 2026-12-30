// Antigua Fábrica Nacional de Licores (CENAC), San José. Portadas medidas sobre fotos de Guanlong D. (2012), M. R. Durán Ortiz (2023) y Pequeño mar (2024). El conjunto interior es una interpretación.
import {T,taller,DIB,K,azar,mix,tela,mancha} from './taller.js';
const M1=0xb8ab93,CF=0x6e5236;
export function construye(){
const t=taller({terreno:()=>0,dib:{pav:DIB.sillar(['#b3a58c','#a5967e','#bfb199','#a08c78','#b09a88'],'#7b6d59',5,4,.42,.6,1.1,.35),gri:DIB.sillar(['#8f8a82','#837d75','#9b968d','#77716a'],'#5c5750',5,4,.38,.5,1.0,.3),caf:DIB.repello('#77593b',['rgba(100,74,48,.4)','rgba(142,110,78,.35)'],10),cal:DIB.repello('#e6dcc4',['rgba(208,192,160,.5)','rgba(250,245,232,.6)'],12),teja:DIB.teja(['#8d5a45','#7b4c3b','#9d6750','#6e4436','#a8745a']),zin:DIB.zinc('#b2473d','#93382f'),cc:DIB.mampuesto(['#a99b86','#958773','#b8aa93','#85786a'],'#d0bd99'),lad:DIB.ladrillo()}});
const{en,box,caja,cil,esf,torno,palo,viga,roca,muro,faldon,cumbre,gradas,ext,hueco,mueveF,forma,cho,red,put,at,letrero}=t,R=azar(9);
const X=40,Z=-92;
/* ---------- portada del reloj, al oeste ---------- */
const almoh=(x,w,h,z=.45)=>{box(x,0,z+.06,w+.3,1,.95,M1);const n=Math.round((h-1)/.5);for(let i=0;i<n;i++)box(x,1+i*(h-1)/n,z,w,(h-1)/n-.05,.75,M1);box(x,1,z-.06,w-.06,h-1,.7,0x8a7f6d,0);box(x,h,z+.05,w+.26,.22,.95,M1)};
muro(-5.3,5.3,0,4.3,.7,'gri',[{x:0,y:0,w:3.5,h:3.85,k:'rect',m:0,pasa:1}]);
for(const s of[-1,1]){almoh(s*5,.9,3.9);almoh(s*2.15,.8,3.9);ext(mueveF(hueco('rect',.9,1.7),s*3.55,1.5,T.Shape),.05,0,0,.36,0x6a655d);ext(mueveF(hueco('rect',.36,1.35),s*3.55,1.7,T.Shape),.06,0,0,.38,K.ne)}
box(0,4.15,.25,11.3,.3,1.1,M1);box(0,4.45,.3,11.6,.16,1.3,M1);box(0,3.7,.35,4,.45,.8,0x8f867a);
ext(forma([[-5,4.6],[5,4.6],[5,4.9],[1.95,6.05],[1.95,6.15],[0,6.95],[-1.95,6.15],[-1.95,6.05],[-5,4.9]]),.7,0,0,-.35,'gri');
for(const s of[-1,1]){viga([s*5,4.95,.15],[s*2.1,6.05,.15],1.1,.24,M1);viga([s*2.1,6.15,.2],[0,7.02,.2],1.2,.26,M1);for(const[x,h]of[[5,1.5],[2.15,2.25]]){cil(s*x,4.6,.4,.42,.22,M1,.4,4);cil(s*x,4.8,.4,.31,h,M1,.28,14);cil(s*x,4.8+h,.4,.38,.14,M1,.38,14);cil(s*x,4.94+h,.4,.32,.22,M1,.1,14)}}
{const y=5.65;ext(mueveF(hueco('ojo',1.12,1.12),0,y-.56,T.Shape),.12,0,0,.3,K.ne);t.D.rel=[.98,.98,()=>tela(256,256,g=>{g.fillStyle='#fbf8ee';g.beginPath();g.arc(128,128,128,0,7);g.fill();g.fillStyle='#2a2521';g.font='700 34px Georgia';g.textAlign='center';for(let i=1;i<=12;i++){const a=i*Math.PI/6;g.fillText(i,128+Math.sin(a)*96,140-Math.cos(a)*96)}g.strokeStyle='#2a2521';g.lineCap='round';g.lineWidth=10;g.beginPath();g.moveTo(128,128);g.lineTo(150,74);g.stroke();g.lineWidth=6;g.beginPath();g.moveTo(128,128);g.lineTo(116,214);g.stroke()},0)];t.pone(at(new T.CircleGeometry(.49,32),0,y,.44),'rel')}
box(0,6.6,-.1,1.7,.7,1.3,0x7a6248);for(const a of[-.62,.62])for(const b of[-.55,.35])cil(a,7.3,b,.11,.95,M1,.11,10);torno([[1.25,0],[1.15,.12],[.55,.55],[.2,1.15],[.05,1.5],[0,1.55]],0,8.25,-.1,0x7d6a58,4,1);torno([[0,.5],[.12,.48],[.18,.2],[.28,0],[.2,.02]],0,7.55,-.1,0x5f6b57,14);
for(const s of[-1,1])en(s*2.15,2.7,.95,0,()=>{palo([0,-.3,0],[0,.1,.35],.03,K.hi);cil(0,.1,.35,.1,.42,0xf5ecd2,.17,6);cil(0,.52,.35,.2,.16,K.hi,.05,6)});
for(const s of[-1,1])en(s*1.7,0,-.4,s*1.35,()=>{for(let i=0;i<8;i++)box(-s*(.1+i*.2),.05,0,.035,3.2,.035,K.hi,0);for(const y of[.2,1.6,3])box(-s*.8,y,0,1.6,.05,.05,K.hi,0)});
/* pabellón oeste con techo de teja */
for(const s of[-1,1]){const a=s>0?5.4:-X,b=s>0?X:-5.4;muro(a,b,0,3.9,.6,'caf',[]);box((a+b)/2,0,.32,b-a,.55,.1,0x5a432c);en(0,0,-8.6,Math.PI,()=>{const v=[];for(let i=0;i<7;i++){const x=mix(8,36,i/6);v.push(i%3===1?{x:-s*x,y:0,w:1.4,h:2.6,k:'bajo',m:.12,cm:0x5b4030,f:'p'}:{x:-s*x,y:1,w:1.2,h:1.6,k:'bajo',m:.12,cm:0x5b4030,f:'v'})}const A=Math.min(-a,-b),B=Math.max(-a,-b);muro(A,B,0,3.9,.4,'cal',v)});
 faldon([[a-(s<0?.4:0),3.95,.75],[b+(s>0?.4:0),3.95,.75],[b-(s>0?4.4:0),5.9,-4.3],[a+(s<0?4.4:0),5.9,-4.3]]);faldon([[b+(s>0?.4:0),3.95,-9.3],[a-(s<0?.4:0),3.95,-9.3],[a+(s<0?4.4:0),5.9,-4.3],[b-(s>0?4.4:0),5.9,-4.3]]);faldon([[s*(X+.4),3.95,.75],[s*(X+.4),3.95,-9.3],[s*(X-4.4),5.9,-4.3]]);cumbre([s*5.4,5.95,-4.3],[s*(X-4.4),5.95,-4.3]);
 en(s*5.4,0,-4.3,Math.PI/2,()=>muro(-4.1,4.1,0,5.6,.3,'cal',[]));for(let i=0;i<4;i++)palo([s*(12+i*7),0,2.2],[s*(12+i*7),4.4,2.2],.04,K.me);
 /* muro perimetral */
 en(s*X,0,(Z+-8)/2,s*Math.PI/2,()=>{const l=(-Z-8)/2;const q=s>0?[-l+0,l-13.6]:[-l,l];muro(q[0],q[1],0,3.5,.6,'caf',[]);box((q[0]+q[1])/2,3.5,0,q[1]-q[0],.18,.85,0xcfc6b2)})}
caja(-5.3,4.3,-8.6,5.3,4.5,-.4,0x6f503c);faldon([[5.6,4.5,-.4],[5.6,4.5,-8.8],[0,6.4,-8.8],[0,6.4,-.4]]);faldon([[-5.6,4.5,-8.8],[-5.6,4.5,-.4],[0,6.4,-.4],[0,6.4,-8.8]]);
en(0,0,Z,Math.PI,()=>{muro(-X+13.6,X,0,3.5,.6,'caf',[]);box(6.8,3.5,0,2*X-13.6,.18,.85,0xcfc6b2)});
/* ---------- portalón neocolonial, en la esquina sureste ---------- */
en(X-6.4,0,Z+6.4,Math.PI*.75,()=>{
 const P=(x,y,w,h,z,d)=>box(x,y,z,w,h,d,'pav');
 // arco poligonal
 {const s=forma([[-3.6,0],[3.6,0],[3.6,5.7],[-3.6,5.7]]);s.holes.push(new T.Path([[-1.85,0],[1.85,0],[1.85,3.7],[.85,4.75],[-.85,4.75],[-1.85,3.7]].map(p=>new T.Vector2(...p))));ext(s,1.1,0,0,-.55,'pav')}
 cho(-3.6,-1.85,-.6,.6);cho(1.85,3.6,-.6,.6);
 for(const s of[-1,1]){P(s*2.95,0,1.35,5.7,.62,.35);box(s*2.95,0,.75,1.7,1,.7,M1);box(s*2.95,1,.72,1.5,.14,.6,M1);en(s*3.05,3.35,.95,0,()=>{viga([0,0,0],[-s*.0,.25,.55],.05,.05,K.hi);const g=new T.TorusGeometry(.2,.025,5,12);g.rotateY(Math.PI/2);put(at(g,0,-.1,.3),K.hi,0);cil(0,.3,.55,.13,.5,0xf5ecd2,.22,6);cil(0,.8,.55,.26,.22,K.hi,.05,6)})}
 box(0,5.7,.12,7.7,.24,1.6,M1);box(0,5.94,.14,8.1,.2,1.8,M1);box(0,6.14,.12,7.8,.14,1.5,M1);
 // peto con el escudo y aletas curvas
 const al=s=>{const p=new T.Shape();p.moveTo(s*1.15,6.28);p.lineTo(s*2.6,6.28);p.lineTo(s*2.6,7.55);p.quadraticCurveTo(s*1.75,7.55,s*1.15,8.35);p.closePath();ext(p,.75,0,0,-.3,'pav');const q=new T.QuadraticBezierCurve(new T.Vector2(s*2.6,7.6),new T.Vector2(s*1.75,7.6),new T.Vector2(s*1.15,8.4)).getPoints(6);for(let i=0;i<6;i++)viga([q[i].x,q[i].y,.07],[q[i+1].x,q[i+1].y,.07],.95,.16,M1)};al(1);al(-1);
 P(0,6.28,2.5,2.5,.1,.95);for(const s of[-1,1])box(s*1.12,6.28,.5,.34,2.4,.3,M1);box(0,8.7,.2,2.9,.22,1.3,M1);{const a=new T.Shape();a.absarc(0,8.9,1.3,.12,Math.PI-.12);a.closePath();ext(a,.8,0,0,-.2,'pav');const g=new T.TorusGeometry(1.25,.13,6,20,Math.PI-.24);g.rotateZ(.12);put(at(g,0,8.9,.62),M1,0);for(let i=0;i<7;i++){const q=.45+i*(Math.PI-.9)/6;viga([Math.cos(q)*.25,9.08+Math.sin(q)*.2,.62],[Math.cos(q)*.85,9.0+Math.sin(q)*.85,.62],.1,.08,M1)}}
 torno([[.3,0],[.34,.12],[.2,.28],[.26,.42],[.05,.72],[0,.75]],0,10.15,.1,M1,12);palo([0,10.8,.1],[0,13.2,.1],.04,K.me);t.bandera(0,12.4,.1,1.9,1.2);
 for(const s of[-1,1]){box(s*3.05,6.28,.12,1.15,.75,1.15,M1);cil(s*3.05,7.03,.12,.42,1.75,'pav',.4,8);cil(s*3.05,8.78,.12,.52,.16,M1,.52,8);torno([[.46,0],[.4,.22],[.12,.42],[0,.44]],s*3.05,8.94,.12,M1,8)}
 // escudo labrado
 en(0,7.5,.6,0,()=>{const g=new T.TorusGeometry(.66,.1,6,24);g.scale(.9,1.1,1);put(at(g,0,0,0),0xa98a78,0);ext(forma([[-.48,.5],[.48,.5],[.5,-.15],[0,-.7],[-.5,-.15]]),.08,0,0,0,0xb79684);for(const x of[-.26,0,.26])ext(forma([[x-.17,-.08],[x+.17,-.08],[x,.26]]),.06,0,0,.08,0x93705f);for(let i=0;i<3;i++)box(0,-.2-i*.13,.12,.7-.14*i,.04,.04,0x93705f,0);for(let i=0;i<5;i++)esf((i-2)*.16,.38,.12,.035,0x93705f,[1,1,1],6);for(const s of[-1,1])for(let i=0;i<4;i++)esf(s*(.62+.08*Math.sin(i)),.45-i*.32,.05,.13,0xa98a78,[1,1.3,.6],8)});
 // hojas de hierro abiertas
 for(const s of[-1,1])en(s*1.8,0,-.3,s*1.15,()=>{for(let i=0;i<8;i++)box(-s*(.08+i*.22),.05,0,.04,3.1+.35*Math.sin(i/7*3),.04,K.hi,0);for(const y of[.25,1.35,2.9])box(-s*.85,y,0,1.7,.07,.05,K.hi);for(let i=0;i<3;i++){const g=new T.TorusGeometry(.2,.025,5,12);put(at(g,-s*(.3+i*.52),2.1,0),K.hi,0)}});
 // muros curvos a los lados
 caja(-9.6,0,-.45,-3.6,4.1,.25,'caf');cho(-9.6,-3.6,-.5,.3);box(-6.6,4.1,-.1,6.1,.22,.9,0xcfc6b2);
 caja(3.6,0,-.45,9.9,4.9,.25,'caf');cho(3.6,9.9,-.5,.3);box(6.7,4.9,-.1,6.4,.22,.9,0xcfc6b2);ext(forma([[9.4,0],[11.2,0],[10.2,5.2],[9.4,5.2]]),.9,0,0,-.55,'cc');cho(9.4,11.2,-.55,.4);
 caja(4.4,4.9,-4.6,9.6,6,-.1,'caf');
 // reloj de sol
 en(7.3,0,.26,0,()=>{const g=mueveF(hueco('bajo',2.1,3.45),0,1.25,T.Shape);ext(g,.16,0,0,0,'pav');t.D.sol=[1.6,2.7,()=>tela(512,864,g=>{const R=azar(4);g.fillStyle='#a39a8b';g.fillRect(0,0,512,864);for(let i=0;i<12;i++){g.fillStyle=i%2?'rgba(190,182,166,.4)':'rgba(130,122,108,.35)';mancha(g,60+R()*390,60+R()*740,20+R()*40,R)}g.strokeStyle='#5b5044';g.lineWidth=7;for(let i=0;i<11;i++){const a=(i+1)*Math.PI/12;g.beginPath();g.moveTo(256+Math.cos(a)*60,250+Math.sin(a)*60);const l=i%2?430:500;g.lineTo(256+Math.cos(a)*Math.min(l,220/Math.max(.05,Math.abs(Math.cos(a)))),250+Math.sin(a)*Math.min(l,220/Math.max(.05,Math.abs(Math.cos(a)))));g.stroke()}g.fillStyle='#b98b3d';g.beginPath();g.arc(256,250,58,0,Math.PI);g.fill();g.fillStyle='#4e4439';g.font='700 50px Georgia';g.textAlign='center';g.fillText('TEMPVS',150,120);g.fillText('FVGIT',372,120);g.beginPath();g.moveTo(236,62);g.lineTo(276,62);g.lineTo(258,96);g.lineTo(276,130);g.lineTo(236,130);g.lineTo(254,96);g.fill();g.font='700 38px Georgia';['VI','VIII','X','XII','II'].forEach((q,i)=>g.fillText(q,90+i*84,800-Math.abs(i-2)*-0-40*(2-Math.abs(i-2))))},0)];t.pone(at(new T.PlaneGeometry(1.6,2.7),0,3,.18),'sol');palo([0,3.45,.18],[.05,3.1,.75],.025,DOR);box(0,.55,.05,1.3,.6,.06,0xf0ece2)});
 for(const[x,c]of[[-8.2,0xc23b6b],[-6.6,0x26304c],[-5,0xd9482f]]){box(x,1.2,.3,1.05,2.6,.04,c);for(let i=0;i<4;i++)box(x,1.6+i*.35,.33,.7-.12*i,.09,.01,0xf4ecd8,0)}
});
/* ---------- torres de destilación ---------- */
const torre=(x,z,w,h)=>en(x,0,z,0,()=>{caja(-w/2-.25,0,-w/2-.25,w/2+.25,1,w/2+.25,'pav');const lado=(a,v)=>en(Math.sin(a)*(w/2-.4),0,Math.cos(a)*(w/2-.4),a,()=>muro(-w/2,w/2,0,h,.8,'cc',v));for(let i=0;i<4;i++)lado(i*Math.PI/2,i===0?[{x:0,y:0,w:1.5,h:2.7,k:'medio',m:.18,cm:M1,f:'p'},{x:0,y:h*.5,w:.9,h:1.8,k:'medio',m:.16,cm:M1,f:'n'},{x:0,y:h*.78,w:.9,h:1.5,k:'medio',m:.16,cm:M1,f:'n'}]:[{x:0,y:h*.3,w:.8,h:1.7,k:'medio',m:.16,cm:M1,f:'n'},{x:0,y:h*.68,w:.8,h:1.7,k:'medio',m:.16,cm:M1,f:'n'}]);for(const s of[-1,1])for(const d of[-1,1])for(let i=0;i<Math.floor(h/.55);i++)box(s*(w/2-.02),i*.55+.02,d*(w/2-.02),(i&1?.75:.5),.5,(i&1?.5:.75),'pav',1);box(0,h,0,w+.5,.24,w+.5,M1);box(0,h+.24,0,w+.8,.18,w+.8,M1);const e=w/2+.7;for(let i=0;i<4;i++)en(0,0,0,i*Math.PI/2,()=>faldon([[-e,h+.4,e],[e,h+.4,e],[0,h+2.1,0]]))});
torre(-6.5,-43,6,14);torre(4.5,-44,4.6,10.5);
/* naves de trabajo y casona */
const nave=(x0,z0,x1,z1,h,c,te,v,eje='z')=>{const mx=(x0+x1)/2,mz=(z0+z1)/2,w=x1-x0,d=z1-z0;for(const[a,l,cx,cz]of[[0,w,mx,z1],[Math.PI,w,mx,z0],[Math.PI/2,d,x1,mz],[-Math.PI/2,d,x0,mz]])en(cx,0,cz,a,()=>{const n=Math.max(1,Math.round(l/5.2)),q=[];for(let i=0;i<n;i++){const x=(i+.5)*l/n-l/2;q.push(v(i,n,x,a))}const g=eje==='z'?(a===0||a===Math.PI):(a!==0&&a!==Math.PI);muro(-l/2,l/2,0,h,.4,c,q.filter(Boolean),g?{perfil:[[l/2,h],[0,h+l*.17],[-l/2,h]]}:{})});const o=.6;if(eje==='z'){const r=h+w*.17;faldon([[x1+o,h-.1,z1+o],[x1+o,h-.1,z0-o],[mx,r,z0-o],[mx,r,z1+o]],te,te==='teja'?{}:{liso:1});faldon([[x0-o,h-.1,z0-o],[x0-o,h-.1,z1+o],[mx,r,z1+o],[mx,r,z0-o]],te,te==='teja'?{}:{liso:1})}else{const r=h+d*.17;faldon([[x0-o,h-.1,z1+o],[x1+o,h-.1,z1+o],[x1+o,r,mz],[x0-o,r,mz]],te,te==='teja'?{}:{liso:1});faldon([[x1+o,h-.1,z0-o],[x0-o,h-.1,z0-o],[x0-o,r,mz],[x1+o,r,mz]],te,te==='teja'?{}:{liso:1})}};
const vA=(i,n,x)=>i===Math.floor(n/2)?{x,y:0,w:2.2,h:3.2,k:'medio',m:.16,cm:M1,f:'p'}:{x,y:1.2,w:1.3,h:2,k:'medio',m:.14,cm:M1,f:'v'};
nave(-33,-82,-15,-24,5.6,'cal','zin',vA);nave(16,-70,34,-36,6.2,'cal','zin',(i,n,x,a)=>vA(i,n,x));nave(-9.5,-83,9.5,-64,5.4,'lad','teja',vA,'x');
en(23,0,-23.5,0,()=>{// casona de los administradores
 caja(-9,0,-4.5,9,.5,4.5,'cc');for(const[a,l,d]of[[0,15,2.4],[Math.PI,15,4.2]])en(0,0,Math.cos(a)*d,a,()=>{const v=[];for(let i=0;i<5;i++)v.push({x:(i-2)*2.9,y:i===2?.5:1.2,w:1.2,h:i===2?2.4:1.7,k:'rect',m:.12,cm:0x4f6f5a,f:i===2?'p':'v'});muro(-7.5,7.5,.5,3.9,.3,'cal',v)});for(const s of[-1,1])en(s*7.5,0,-.9,s*Math.PI/2,()=>muro(-3.3,3.3,.5,3.9,.3,'cal',[{x:0,y:1.2,w:1.2,h:1.7,k:'rect',m:.12,cm:0x4f6f5a,f:'v'}]));for(let i=0;i<7;i++){box((i-3)*2.9,.5,4.2,.18,3,.18,K.po)}for(let i=0;i<6;i++)if(i!==2&&i!==3)for(let k=0;k<9;k++)box((i-2.5)*2.9-1.2+k*.3,.5,4.2,.05,.8,.05,0x4f6f5a,0);faldon([[-9.4,3.5,4.9],[9.4,3.5,4.9],[5.4,5.9,-.4],[-5.4,5.9,-.4]]);faldon([[9.4,3.5,-5],[-9.4,3.5,-5],[-5.4,5.9,-.4],[5.4,5.9,-.4]]);faldon([[9.4,3.5,4.9],[9.4,3.5,-5],[5.4,5.9,-.4]]);faldon([[-9.4,3.5,-5],[-9.4,3.5,4.9],[-5.4,5.9,-.4]]);cho(-9,9,-4.6,4.6)});
/* barriles, trapiche de carga y jardín */
const barril=(x,y,z,r=.42,a=0)=>{const g=new T.LatheGeometry([[0,0],[.34,0],[.4,.25],[.43,.5],[.4,.75],[.34,1],[0,1]].map(q=>new T.Vector2(q[0]*r/.42,q[1]*r/.42)),14);if(a){g.translate(0,-r/.84,0);g.rotateZ(Math.PI/2)}put(at(g,x,a?y+r:y,z),0x8a5f3c,1);for(const h of[.16,.84]){const q=new T.TorusGeometry(.385*r/.42,.022,5,18);if(a){q.rotateY(Math.PI/2);put(at(q,x+(h-.5)*r/.42*-1,y+r,z),K.hi,0)}else{q.rotateX(Math.PI/2);put(at(q,x,y+h*r/.42,z),K.hi,0)}}};
for(let i=0;i<4;i++)barril(10.8+i*1.05,0,-62.5);for(let i=0;i<3;i++)barril(11.3+i*1.05,1,-62.5);cho(10.2,14.6,-63.1,-61.9,1);for(let i=0;i<3;i++)barril(-12,0,-30-i*1,.42,1);cho(-12.7,-11.3,-32.6,-29.4,1);
for(const[x0,z0,x1,z1]of[[-10,-14,-3,-14],[3,-14,10,-14],[-10,-14,-10,-26],[10,-14,10,-27]])t.seto(x0,z0,x1,z1,.7);
cil(0,0,-21,2.4,.5,M1,2.4,24);cil(0,.5,-21,2.15,.06,0x7fb2b8,2.15,24,0);cil(0,.5,-21,.3,1.1,M1,.22,12);cil(0,1.6,-21,.85,.16,M1,.95,18);red(0,-21,2.5);
t.gran(-7,-20,{h:8,r:.3,s:3,n:2});t.gran(7,-22,{h:8,r:.32,s:7,n:2,c:[0xcf6d4a,0xd98a55,K.ve]});t.gran(37,-14,{h:7,r:.3,s:12,n:2});t.gran(-37,-88,{h:9,r:.35,s:15,n:2});t.gran(12,-88,{h:9,r:.35,s:19,n:2,c:[K.vo,K.ve]});
for(const[x,z,r]of[[-4.5,-17,.3],[4.5,-17,-.3],[-11.5,-48,1.57],[11.5,-50,-1.57]])t.banca(x,z,r);t.flores(-6,-28,1.6,10);t.flores(6.5,-29,1.6,10);
/* parque España al oeste y calles */
for(const[x,z,h]of[[-20,20,15],[-8,27,17],[12,21,16],[25,28,15],[33,19,13],[-33,27,14]])t.gran(x,z,{h,r:.6,s:Math.abs(x*3+z),n:3,c:[K.vo,0x5d8250,K.ve]});for(const x of[-14,0,17])t.farol(x,17,4);for(const x of[-6,6])t.banca(x,18.6,Math.PI,K.vi);t.farol(-12,3.4,4.4);t.farol(12,3.4,4.4);
for(const[x,z]of[[45,-84],[34,-98]])t.farol(x,z,4.2);t.gran(27,-99,{h:7,r:.25,s:41,n:2,c:[K.vl,K.ve]});
const tipo=(x,z)=>{const u=Math.abs(x);if(z>.4){if(z<4)return'a';if(z<4.6)return'b';if(z<12)return'c';if(z<13)return'b';return Math.abs(Math.sin(x*.12)*4+24-z)<1.3||u<1.6||z<16?'a':'z'}
 if(x>40.4||z<-92.4){if(x+(-z)>126&&x<49&&z>-101)return'd';if(x>40.4&&x<45.5&&z>-97||z<-92.4&&z>-97.5&&x<45.5&&x>-46)return'a';if(x>=45.5&&x<46.1&&z>-98.1||z<=-97.5&&z>-98.1&&x<46.1)return'b';if(x>=46.1&&x<54||z<=-98.1&&z>-107)return'c';return'l'}if(u>40.4)return'l';
 if(z>-9)return'a';if(z>-28&&u<12)return u<2||Math.hypot(x,z+21)<4.5||z>-12?'a':'z';return'd'};
t.tierra([-46,-104,54,32],[-170,-220,180,150],tipo);t.zacate(500,-40,40,-28,31,(x,z)=>tipo(x,z)==='z');
t.ronda(58,98,0,-46,(x,z)=>x>62||z<-116||x<-60||z>56,6);t.casas([[-56,-20,14,16,8],[-56,-50,14,18,10],[-57,-80,14,16,7],[62,-30,12,16,9],[63,-60,12,18,7]]);
t.cerros(0,[[330,26,60,0x8fb3bd,.8],[262,14,34,0x86a98a,1.1],[214,2,14,0x9aa787,2.1]]);
return t.arma()}
const DOR=0xd3a044;
