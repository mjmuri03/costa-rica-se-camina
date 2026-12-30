// La Casona de Santa Rosa, Guanacaste. Modelo ilustrado según la planta de OpenStreetMap y fotos de 1999. El lado del patio se corrigió con fotos de Jimena Murillo Murillo (2025).
// x: a lo largo de la fachada (izquierda = noroeste). z: hacia quien mira la fachada. Metros.
import * as T from 'three';
import {mergeGeometries as une} from 'three/addons/utils/BufferGeometryUtils.js';

const ss=(a,b,v)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t;
const azar=s=>()=>{s=(s*16807)%2147483647;return s/2147483647};
const PISO=3.3;
/* ---------- terreno ---------- */
export const terreno=(x,z)=>{
 const cae=-2.6*ss(-44,-80,x),fr=1.9*ss(-10,14,x)+cae,
 at=mix(1.5+.7*ss(-12,6,x),0,ss(-35,-46,x))+cae,w=.35+5*ss(-32,-42,x),
 y=mix(at,fr,ss(-2.6-w,-2.6+w,z));
 return y+9*ss(-37,-80,z)*(1-.6*ss(-40,-80,x))+3.5*ss(17,50,x)};
/* suelo por donde se camina: terreno, pisos y gradas */
export const suelo=(x,z)=>{
 if(x>=-9&&x<=12.8&&z>=-15.2&&z<=0)return PISO+.02;
 if(z>0&&z<=1.75){if(x>=-2.7&&x<=0)return PISO;if(x>0&&x<=4.7)return Math.max(terreno(x,z),PISO-(PISO-terreno(4.7,1))*x/4.7)}
 if(x>=-1.5&&x<=.7&&z<-15.2&&z>=-17.6)return mix(PISO,terreno(-.4,-17.6),(-15.2-z)/2.4);
 return terreno(x,z)};
// Obstáculos: [x mín, x máx, z mín, z máx, bajo]. "bajo" no tapa la vista
export const CAJAS=[],REDONDOS=[];
const cho=(a,b,c,d,bajo=0)=>CAJAS.push([Math.min(a,b),Math.max(a,b),Math.min(c,d),Math.max(c,d),bajo]);

/* ---------- dibujos ---------- */
const TINTA='#4a3423';
const tela=(w,h,f,rep=1)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;return t};
const mancha=(g,x,y,r,R,n=11)=>{g.beginPath();for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,q=r*(.7+R()*.5);g[i?'lineTo':'moveTo'](x+Math.cos(a)*q*1.35,y+Math.sin(a)*q)}g.closePath();g.fill()};
// tamaño en metros de cada dibujo: [ancho, alto]
const TM={teja:[2.24,1.6],tabla:[4,2],tablav:[2,3],cal:[6,3],plinto:[7.27,3.6],piedra:[3,1.5],canto:[2.4,2.4],baldosa:[1.6,1.6],regla:[1,.5],barro:[3,1.5]};
const TX={
 teja:()=>tela(512,366,(g,w,h)=>{const R=azar(7),C=['#8b4c39','#784034','#9a5a42','#683a30','#83483a','#a86c4c','#723f35'];for(let f=0;f<4;f++)for(let i=0;i<8;i++){const x=i*64,y=f*h/4;g.fillStyle=C[Math.floor(R()*C.length)];g.fillRect(x,y,64,h/4+1);g.fillStyle='rgba(255,220,180,.2)';g.fillRect(x+14,y,15,h/4);g.fillStyle='rgba(50,20,15,.5)';g.fillRect(x+50,y,14,h/4);g.strokeStyle='#4e2a20';g.lineWidth=4;g.beginPath();g.moveTo(x,y+h/4-13);g.quadraticCurveTo(x+25,y+h/4+8,x+50,y+h/4-13);g.stroke()}}),
 tabla:()=>tela(1024,512,(g,w,h)=>{const R=azar(11),C=['#7d5a44','#73513d','#86634b','#6a4a39'];for(let i=0;i<8;i++){const y=i*64;g.fillStyle=C[i%4];g.fillRect(0,y,w,64);g.strokeStyle='rgba(50,30,20,.35)';g.lineWidth=2;for(let k=0;k<4;k++){const q=y+10+R()*46,a=R()*w;g.beginPath();g.moveTo(a,q);g.bezierCurveTo(a+90,q-5,a+170,q+5,a+160+R()*170,q);g.stroke()}g.fillStyle='#3f2a1f';g.fillRect(0,y+60,w,4);g.fillRect((R()*w)|0,y,4,62)}}),
 tablav:()=>tela(512,768,(g,w,h)=>{const R=azar(5),C=['#74513d','#6a4938','#7e5a45','#624334'];for(let i=0;i<8;i++){const x=i*64;g.fillStyle=C[i%4];g.fillRect(x,0,64,h);g.strokeStyle='rgba(45,28,18,.35)';g.lineWidth=2;for(let k=0;k<4;k++){const q=x+8+R()*46,a=R()*h;g.beginPath();g.moveTo(q,a);g.lineTo(q+4,a+90+R()*150);g.stroke()}g.fillStyle='#3a271d';g.fillRect(x+60,0,4,h)}}),
 cal:()=>tela(1024,512,(g,w,h)=>{const R=azar(3);g.fillStyle='#fbf5e9';g.fillRect(0,0,w,h);for(let i=0;i<9;i++){g.fillStyle=i%2?'rgba(222,204,170,.5)':'rgba(255,255,255,.55)';mancha(g,60+R()*(w-120),h*.4+R()*h*.5,14+R()*30,R)}}),
 plinto:()=>tela(1536,760,(g,w,h)=>{const R=azar(23);g.fillStyle='#fdf8ee';g.fillRect(0,0,w,h);for(let i=0;i<46;i++){const y=h*(.34+R()*.62);g.fillStyle=['#e3cda4','#d3b385','#ecdcba','#f3ead6'][i%4];mancha(g,80+R()*(w-160),y,14+R()*56*(y/h),R)}for(let i=0;i<4;i++){const x=150+R()*(w-300),y=h*(.35+R()*.3);g.fillStyle='#c79a6b';mancha(g,x,y,52,R,14);g.strokeStyle='#8c5b3c';g.lineWidth=3;for(let r=-3;r<4;r++)for(let k=-3;k<3;k++)if(R()>.3)g.strokeRect(x+k*24+(r&1)*12,y+r*12,22,10)}g.strokeStyle='rgba(110,80,50,.45)';g.lineWidth=3;for(let i=0;i<9;i++){let x=R()*w,y=R()*h*.5;g.beginPath();g.moveTo(x,y);for(let k=0;k<5;k++)g.lineTo(x+=R()*26-13,y+=14+R()*18);g.stroke()}}),
 ladri:()=>tela(256,256,(g,w)=>{const R=azar(8),C=['#c98a5e','#bd7a52','#d39a6c','#b26d49'];g.fillStyle='#ead6b0';g.fillRect(0,0,w,w);for(let i=0;i<8;i++)for(let k=-1;k<4;k++){g.fillStyle=C[Math.floor(R()*4)];g.fillRect(k*64+(i&1)*32+3,i*32+3,58,26)}}),
 piedra:()=>tela(1024,512,(g,w,h)=>{const R=azar(31),C=['#9a8d7c','#867a6b','#a99c88','#776c60','#8f8a72','#b0a28c'];g.fillStyle='#54483d';g.fillRect(0,0,w,h);let y=0;while(y<h-10){const al=Math.min(h-y,62+R()*38);let x=0;while(x<w-4){let an=70+R()*110;if(w-x-an<70)an=w-x;g.fillStyle=C[Math.floor(R()*6)];g.beginPath();g.roundRect(x+4,y+4,an-8,al-8,[20+R()*16,16+R()*18,22+R()*14,18]);g.fill();g.fillStyle='rgba(255,245,220,.2)';g.beginPath();g.ellipse(x+an*.42,y+al*.3,an*.28,al*.12,-.1,0,7);g.fill();if(R()>.65){g.fillStyle='rgba(120,140,80,.55)';mancha(g,x+an*.6,y+al*.62,9,R)}x+=an}y+=al}}),
 canto:()=>tela(768,768,(g,w,h)=>{const R=azar(41);g.fillStyle='#a58c69';g.fillRect(0,0,w,h);for(let i=0;i<8;i++)for(let k=0;k<8;k++){const x=k*96+48+(R()-.5)*22,y=i*96+48+(R()-.5)*22,a=R()*3;g.fillStyle=['#b9b2a2','#9c968a','#cbbfa4','#a8a08c'][Math.floor(R()*4)];g.strokeStyle='#5d4c38';g.lineWidth=4;g.beginPath();g.ellipse(x,y,28+R()*9,19+R()*7,a,0,7);g.fill();g.stroke()}}),
 baldosa:()=>tela(512,512,(g,w)=>{const R=azar(9),C=['#c0775a','#b56c51','#c98465','#ab644b'];for(let i=0;i<4;i++)for(let k=0;k<4;k++){g.fillStyle=C[Math.floor(R()*4)];g.fillRect(k*128,i*128,128,128);g.strokeStyle='#8a4d39';g.lineWidth=4;g.strokeRect(k*128,i*128,128,128)}}),
 regla:()=>tela(256,128,(g,w,h)=>{g.fillStyle='#2e1f17';g.fillRect(0,0,w,h);for(let i=0;i<8;i++){g.fillStyle=i%2?'#7d5b46':'#6d4e3b';g.fillRect(i*32+4,0,18,h)}}),
 barro:()=>tela(512,256,(g,w,h)=>{const R=azar(17);g.fillStyle='#c9ae86';g.fillRect(0,0,w,h);for(let i=0;i<16;i++){g.fillStyle=i%2?'rgba(150,118,80,.2)':'rgba(236,218,184,.3)';mancha(g,40+R()*(w-80),30+R()*(h-60),8+R()*18,R)}}),
 bandera:()=>tela(300,180,(g)=>{for(const[y,a,c]of[[0,30,'#1d3a7a'],[30,30,'#fbf6ea'],[60,60,'#c8252f'],[120,30,'#fbf6ea'],[150,30,'#1d3a7a']]){g.fillStyle=c;g.fillRect(0,y,300,a)}},0)
};
const K={po:0x5b4030,vi:0x6f503c,os:0x33231a,ne:0x2a2521,roca:0x82746a,roc2:0x6b5f57,grada:0xa99b86,teja:0x8b4c39,tej2:0xa86c4c,tej3:0x6f3d32,ve:0x86a558,vo:0x638647,vl:0xa9bd6b,tr:0x7a624c,hi:0x4c4a45,ba:0xc9ae86,cl:0xd9c39a,am:0xe6d2a6,me:0x8a8578};

export function construye(){
/* ---------- taller de piezas ---------- */
const G=new T.Group(),B={},X={},L=[];let M=null;
const mueve=(m,f)=>{const a=M;M=a?a.clone().multiply(m):m;f();M=a};
const en=(x,y,z,ry,f)=>mueve(new T.Matrix4().makeRotationY(ry).setPosition(x,y,z),f);
const limpia=(g,uv)=>{g=g.index?g.toNonIndexed():g;for(const k of Object.keys(g.attributes))if(k!=='position'&&k!=='normal'&&!(uv&&k==='uv'))g.deleteAttribute(k);if(M)g.applyMatrix4(M);return g};
const put=(g,c,ln=1)=>{g=limpia(g);(B[c]??=[]).push(g);if(ln)L.push(new T.EdgesGeometry(g,28))};
const pone=(g,t,ln)=>{g=limpia(g,1);(X[t]??=[]).push(g);if(ln)L.push(new T.EdgesGeometry(g,28))};
const at=(g,x,y,z)=>{g.translate(x,y,z);return g};
const box=(x,y,z,w,h,d,c,ln)=>put(at(new T.BoxGeometry(w,h,d),x,y+h/2,z),c,ln);
const cyl=(x,y,z,r,h,c,r2=r,n=14,ln)=>put(at(new T.CylinderGeometry(r2,r,h,n),x,y+h/2,z),c,ln);
const palo=(a,b,r,c,r2=r,n=7,ln=0)=>{const A=new T.Vector3(...a),D=new T.Vector3(...b),v=D.clone().sub(A),l=v.length(),g=new T.CylinderGeometry(r2,r,l,n);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()));put(at(g,(A.x+D.x)/2,(A.y+D.y)/2,(A.z+D.z)/2),c,ln)};
const viga=(a,b,w,h,c,ln=1)=>{const A=new T.Vector3(...a),D=new T.Vector3(...b),g=new T.BoxGeometry(w,h,A.distanceTo(D)),m=new T.Matrix4().lookAt(A,D,new T.Vector3(0,1,0));g.applyMatrix4(m);put(at(g,(A.x+D.x)/2,(A.y+D.y)/2,(A.z+D.z)/2),c,ln)};
const roca=(x,y,z,a,b,c,col,s=1,n=1)=>{const R=azar(Math.round(Math.abs(x*131+z*71+s*17))+3),g=new T.IcosahedronGeometry(1,n),p=g.attributes.position,q={};for(let i=0;i<p.count;i++){const k=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>v.toFixed(2)).join();const f=q[k]??=.8+R()*.36;p.setXYZ(i,p.getX(i)*f*a,p.getY(i)*f*b,p.getZ(i)*f*c)}g.computeVertexNormals();put(at(g,x,y,z),col,n<2?1:0)};
// caja con dibujo en medidas reales
const cajat=(x0,y0,z0,x1,y1,z1,t,ln=1)=>{const w=x1-x0,h=y1-y0,d=z1-z0,g=new T.BoxGeometry(w,h,d),p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,[a,b]=TM[t];at(g,(x0+x1)/2,(y0+y1)/2,(z0+z1)/2);for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i);if(Math.abs(n.getY(i))>.5)u.setXY(i,X/a,Z/b);else u.setXY(i,(Math.abs(n.getX(i))>.5?Z:X)/a,Y/b)}pone(g,t,ln)};
const plano=(x0,z0,x1,z1,y,t)=>{const g=new T.PlaneGeometry(x1-x0,z1-z0),u=g.attributes.uv,[a,b]=TM[t];for(let i=0;i<4;i++)u.setXY(i,u.getX(i)*(x1-x0)/a,u.getY(i)*(z1-z0)/b);g.rotateX(-Math.PI/2);pone(at(g,(x0+x1)/2,y,(z0+z1)/2),t)};
// muro recto en x o en z con vanos [desde, hasta, y0, y1, tipo]; tipo: '' libre, 'n' negro, 'r' reja, 'p' puerta de tabla
const muro=(eje,f,a,b,y0,y1,e,t,vanos=[],o={})=>{
 const C=(p,q,r,s,ln)=>{if(q-p<.02||s-r<.02)return;eje==='x'?cajat(p,r,f-e/2,q,s,f+e/2,t,ln):cajat(f-e/2,r,p,f+e/2,s,q,t,ln)};
 const P=(c,y,w,h,d,col,s=0)=>eje==='x'?box(c,y,f+s,w,h,d,col):box(f+s,y,c,d,h,w,col);
 let c=a;for(const v of[...vanos].sort((p,q)=>p[0]-q[0])){C(c,v[0],y0,y1,0);C(v[0],v[1],v[3],y1,0);C(v[0],v[1],y0,v[2],0);c=v[1];
  const m=(v[0]+v[1])/2,w=v[1]-v[0],h=v[3]-v[2],g=o.marco??.1,k=o.cm??K.po;
  P(v[0]-g/2,v[2],g,h+g,e+.06,k);P(v[1]+g/2,v[2],g,h+g,e+.06,k);P(m,v[3],w+g*2,g,e+.08,k);if(v[2]>y0+.05)P(m,v[2]-g*.8,w+g*2,g*.8,e+.1,k);
  if(v[4]==='n')P(m,v[2],w,h,.04,K.ne);if(v[4]==='p'){P(m,v[2],w,h,.07,K.vi);for(const q of[-.17,.17])P(m+q*w*1.1,v[2],.02,h,.1,K.os)}
  if(v[4]==='r'){P(m,v[2],w,h,.02,K.ne);for(let i=1;i<7;i++)P(v[0]+w*i/7,v[2],.035,h,e*.5,K.os,0);P(m,v[2]+h*.36,w,.05,e*.55,K.vi);P(m,v[2]+h*.7,w,.05,e*.55,K.vi)}
  if(!o.sin&&v[4])eje==='x'?cho(v[0],v[1],f-e/2,f+e/2):cho(f-e/2,f+e/2,v[0],v[1])}
 C(c,b,y0,y1,0);
 const g=eje==='x'?at(new T.BoxGeometry(b-a,y1-y0,e),(a+b)/2,(y0+y1)/2,f):at(new T.BoxGeometry(e,y1-y0,b-a),f,(y0+y1)/2,(a+b)/2);L.push(new T.EdgesGeometry(limpia(g),28));
 if(!o.sin){let d=a;for(const v of[...vanos.filter(v=>!v[4]||v[4]==='')].sort((p,q)=>p[0]-q[0])){eje==='x'?cho(d,v[0],f-e/2,f+e/2):cho(f-e/2,f+e/2,d,v[0]);d=v[1]}eje==='x'?cho(d,b,f-e/2,f+e/2):cho(f-e/2,f+e/2,d,b)}};
/* techo: polígono plano; los dos primeros puntos son el alero */
const cumbre=(a,b)=>{const A=new T.Vector3(...a),D=new T.Vector3(...b),n=Math.max(1,Math.round(A.distanceTo(D)/.42));for(let i=0;i<n;i++){const p=A.clone().lerp(D,i/n),q=A.clone().lerp(D,(i+1.12)/n);palo([p.x,p.y+.03,p.z],[q.x,q.y+.03,q.z],.13,[K.tej2,K.am,K.teja,K.cl][(i*7+(i>>2))%4],.115,6)}};
const faldon=(ps,o={})=>{const V=ps.map(p=>new T.Vector3(...p)),e=V[1].clone().sub(V[0]).normalize(),n=new T.Vector3();for(let i=2;i<V.length&&n.lengthSq()<.01;i++)n.crossVectors(e,V[i].clone().sub(V[0]));n.normalize();if(n.y<0)n.negate();
 const s=new T.Vector3().crossVectors(n,e).normalize();if(s.y<0)s.negate();const uv=V.map(v=>{const d=v.clone().sub(V[0]);return[d.dot(e),d.dot(s)]});
 const cara=(k,t)=>{const p=[],u=[],N=[];for(let i=1;i<V.length-1;i++)for(const j of[0,i,i+1]){const v=V[j].clone().addScaledVector(n,k);p.push(v.x,v.y,v.z);u.push(uv[j][0]/TM[t][0],uv[j][1]/TM[t][1]);N.push(n.x*(k<0?-1:1),n.y*(k<0?-1:1),n.z*(k<0?-1:1))}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));pone(g,t)};
 cara(.06,'teja');cara(-.03,'tablav');
 const largo=V[0].distanceTo(V[1]),P=(a,b,k=0)=>{const v=V[0].clone().addScaledVector(e,a).addScaledVector(s,b).addScaledVector(n,k);return[v.x,v.y,v.z]};
 const alto=a=>{let m=0;for(let i=0;i<uv.length;i++){const[p,q]=[uv[i],uv[(i+1)%uv.length]];if((p[0]-a)*(q[0]-a)<=0&&Math.abs(p[0]-q[0])>1e-4)m=Math.max(m,p[1]+(q[1]-p[1])*(a-p[0])/(q[0]-p[0]))}return m};
 if(!o.sinalero){for(let a=.14,i=0;a<largo;a+=.28,i++)palo(P(a,-.07,.03),P(a,.3,.05),.115,[K.teja,K.tej3,K.teja,K.tej2,K.tej3][(i*i+3*i)%5],.105,6);
  viga(P(0,.06,-.09),P(largo,.06,-.09),.06,.13,K.vi);
  for(let a=.35;a<largo;a+=.75){const h=Math.min(alto(a)-.1,o.par??3.4);if(h>.5)viga(P(a,.08,-.1),P(a,h,-.1),.07,.1,K.po,0)}}
 L.push((()=>{const q=[];V.forEach((v,i)=>{const w=V[(i+1)%V.length];q.push(v.x,v.y+.08,v.z,w.x,w.y+.08,w.z)});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(q,3));return g})())};
/* baranda de balaustres planos */
const baranda=(x0,z0,x1,z1,y,h=.86,c=1)=>{const l=Math.hypot(x1-x0,z1-z0);en(x0,y,z0,-Math.atan2(z1-z0,x1-x0),()=>{box(l/2,.1,0,l,.07,.07,K.vi);box(l/2,h-.05,0,l,.08,.1,K.vi);const n=Math.round(l/.17);for(let i=0;i<n;i++)box((i+.5)*l/n,.17,0,.075,h-.22,.03,K.vi,1)});if(c)cho(Math.min(x0,x1)-.04,Math.max(x0,x1)+.04,Math.min(z0,z1)-.04,Math.max(z0,z1)+.04,1)};
/* horcón con zapata; eje de la viga: 'x' o 'z' */
const horcon=(x,z,y,h,eje='x',g=.18)=>{put(at(new T.CylinderGeometry(.13,.2,.14,4).rotateY(Math.PI/4),x,y+.07,z),K.grada);box(x,y+.14,z,g,h-.14,g,K.po);const f=(w,yy,al)=>eje==='x'?box(x,yy,z,w,al,g*.95,K.po):box(x,yy,z,g*.95,al,w,K.po);f(1.35,y+h-.13,.13);f(.9,y+h-.25,.12);REDONDOS.push([x,z,.12])};
const gradas=(n,x0,x1,z0,z1,y0,y1,eje,c,base)=>{for(let i=0;i<n;i++){const y=y1+(y0-y1)*(i+1)/n+(y1-y0)/n*.0,a=i/n,b=(i+1)/n;eje==='x'?box(mix(x0,x1,(a+b)/2),base,(z0+z1)/2,Math.abs(x1-x0)/n+.03,y-base,Math.abs(z1-z0),c):box((x0+x1)/2,base,mix(z0,z1,(a+b)/2),Math.abs(x1-x0),y-base,Math.abs(z1-z0)/n+.03,c)}};

/* ---------- casa blanca: basamento ---------- */
const H0=-9,H1=12.8,HF=-15.2,PI0=5.45,CU=8.1;
cajat(H0,-.6,HF,H1,PISO,0,'plinto');plano(H0+.05,HF+.05,H1-.05,-.05,PISO+.012,'baldosa');
box((H0+H1)/2,PISO-.1,.03,H1-H0+.1,.12,.12,0xe4d6ba);box(H0-.03,PISO-.1,HF/2,.12,.12,-HF,0xe4d6ba);
{const g=new T.ShapeGeometry(new T.Shape([[-.9,-.7],[.1,-.85],[.9,-.6],[1.05,.1],[.6,.75],[-.3,.9],[-.95,.4]].map(p=>new T.Vector2(...p)))),u=g.attributes.uv,p=g.attributes.position;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/1.2,p.getY(i)/1.2);pone(at(g,-6.6,2.15,.012),'ladri')}
cajat(H0-.28,-.4,-1.1,H0+.95,2.15,.26,'plinto');
{const R=azar(77);for(let i=0;i<30;i++){const x=-7.6+i*.7,k=1-ss(-6,10,x),y=terreno(x,.4);if(x>-2.9&&x<.2){roca(x,y+.35,1.75+R()*.2,.75,.75,.5,i%2?K.roca:K.roc2,i);continue}if(x>.2&&x<4.8){if(i%2)roca(x,y+.12,1.8,.6,.3,.35,K.roca,i);continue}roca(x,y+.2+.35*k,.1+R()*.2,.7+R()*.35,.35+.75*k*(.7+R()*.5),.45+.5*k,i%3?K.roca:K.roc2,i)}
 for(let i=0;i<9;i++)roca(H0-.15,terreno(-10,-i-1.5)*.5+.3,-1.6-i*.75,.45,.5+R()*.4,.6,i%2?K.roca:K.roc2,i)}
/* gradas de piedra: descanso y nueve escalones paralelos al muro */
box(-1.35,-.4,.875,2.7,PISO+.4,1.75,0xb8ab95);plano(-2.66,.02,-.02,1.72,PISO+.006,'piedra');
{const y1=PISO,y0=terreno(4.7,1),n=10,w=3.55/n,b=y1-(y1-y0)*3.55/4.7;gradas(n,0,3.55,.05,1.7,b,y1,'x',K.grada,-.2);for(let i=0;i<3;i++)box(3.72+i*.38,-.2,.95+i*.04,.4,mix(b,y0,(i+.6)/3)+.2,1.55,0x998b78)}
cho(-2.78,4.6,1.74,1.8,1);cho(-2.78,-2.72,0,1.8,1);
/* corredores y barandas */
const PX=[-8.75,-5.25,-3.1,.5,4,7.2,9.9,12.55];for(const x of PX)horcon(x,-.22,PISO,2.12);
for(const x of[-1.9,-.8])box(x,PISO,-.22,.1,2.5,.1,K.po);
for(let i=0;i<PX.length-1;i++){const a=PX[i]+.1,b=PX[i+1]-.1;if(i===2){baranda(a,-.22,-1.95,-.22,PISO);baranda(-.75,-.22,b,-.22,PISO)}else baranda(a,-.22,b,-.22,PISO)}
en(-1.9,PISO,-.24,2.0,()=>{box(.5,.1,0,1,.06,.06,K.vi);box(.5,.76,0,1,.07,.07,K.vi);for(let i=0;i<6;i++)box(.1+i*.16,.14,0,.07,.62,.03,K.vi)});
box((H0+H1)/2,PISO+2.12,-.22,H1-H0-.2,.17,.17,K.po);
for(const[x,zs]of[[-8.75,[-3.6,-7.2,-10.8,-14.95]],[12.55,[-3.6,-7.2,-10.8,-14.95]]]){for(const z of zs)horcon(x,z,PISO,2.12,'z');box(x,PISO+2.12,-7.6,.17,.17,14.8,K.po);let a=-.3;for(const z of zs){baranda(x,a-.05,x,z+.1,PISO);a=z}}
for(const x of[-5.6,-2,1.6,5.2])horcon(x,-14.95,PISO,2.12);box(1.9,PISO+2.12,-14.95,21.2,.17,.17,K.po);
baranda(-5.5,-14.95,-2.1,-14.95,PISO);baranda(-1.9,-14.95,-1.55,-14.95,PISO);baranda(.75,-14.95,1.5,-14.95,PISO);baranda(1.7,-14.95,5.1,-14.95,PISO);baranda(5.3,-14.95,6.3,-14.95,PISO);baranda(-8.65,-14.95,-5.7,-14.95,PISO);baranda(10.2,-14.95,12.45,-14.95,PISO);
/* cuartos encalados */
{const y=PISO,t=6.36,A=-6.2,Z=10.4,F=-3.2,D=-12.2,m={marco:.11};
 muro('x',F-.2,A,Z,y,t,.4,'cal',[[-4.75,-3.45,y+.75,y+2,'r'],[-1.95,-1,y+.35,y+2.1,'r'],[2.75,3.95,y,y+2.15,''],[7.1,8.2,y+.7,y+1.95,'r']],m);
 muro('x',D+.2,A,Z,y,t,.4,'cal',[[-4.6,-3.6,y,y+2.1,'p'],[1.2,2.4,y,y+2.15,''],[8.2,9.1,y,y+2.1,'p']],m);
 muro('z',A+.2,D+.4,F-.4,y,t,.4,'cal',[[-5.3,-4.3,y,y+2.1,'p'],[-6.9,-5.8,y+.75,y+2,'r']],m);muro('z',Z-.2,D+.4,F-.4,y,t,.4,'cal',[[-8.4,-7.3,y+.75,y+2,'r']],m);
 for(const x of[-.8,4.8])muro('z',x,D+.4,F-.4,y,t-.3,.3,'cal',[[-8.4,-7.4,y,y+2.1,'p']],m);
 box(2.1,t-.06,-7.7,5.6,.06,8.6,K.vi,0);for(let i=0;i<7;i++)box(2.1,t-.24,-11.4+i*1.25,5.5,.18,.14,K.po);
 // sala: mesa, bancas y paneles del museo
 en(2.9,y,-8.6,0,()=>{box(0,.72,0,.9,.07,2,K.vi);for(const a of[-.36,.36])for(const b of[-.85,.85])box(a,0,b,.09,.72,.09,K.po)});cho(2.3,3.5,-9.7,-7.5,1);
 for(const z of[-9.6,-6.1])en(4.4,y,z,0,()=>{box(0,.42,0,.36,.06,1.6,K.vi);for(const b of[-.65,.65])box(0,0,b,.3,.42,.07,K.po)});
 for(const z of[-5.3,-9.9]){box(-.6,y+.9,z,.05,1.3,.95,K.am);box(-.57,y+1.9,z,.03,.12,.6,K.po,0);for(let i=0;i<5;i++)box(-.57,y+1.1+i*.14,z,.02,.045,.72,0xa58f6c,0)}}
/* oratorio de madera al fondo del corredor */
{const y=PISO;muro('z',6.5,-15.1,-12.25,y,y+2.5,.1,'tablav',[[-14.2,-13.2,y,y+1.95,'p']]);muro('x',-15.1,6.5,10.1,y,y+2.3,.1,'tablav');muro('z',10.1,-15.1,-12.25,y,y+2.5,.1,'tablav')}
/* escalera de madera al balcón */
{const x0=2.45,x1=-.35,z0=-3.05,z1=-2.15,n=11,y1=5.9;box(2.55,PISO,(z0+z1)/2,.55,.22,1.05,K.grada);for(let i=0;i<n;i++){const t=(i+1)/(n+1);box(mix(x0,x1,t),mix(PISO+.2,y1,t),(z0+z1)/2,.27,.05,.86,K.vi)}for(const z of[z0,z1]){viga([x0,PISO+.2,z],[x1,y1,z],.07,.24,K.po)}viga([x0,PISO+1.1,z1],[x1,y1+.8,z1],.05,.07,K.vi);for(let i=1;i<5;i++){const t=i/5;box(mix(x0,x1,t),mix(PISO+.25,y1,t),z1,.04,.86,.04,K.vi)}cho(x1-.1,2.85,-3.2,z1+.05,1)}
/* piso alto con balcón (1919) */
{const y=5.86,a=-5.2,b=.4,al=7.71,p=9.15,zf=-1.8,zb=-13.4;
 box(-2.4,y-.06,(-13.4-1.8)/2,5.6,.1,11.6,K.vi,0);
 for(const[z0,z1]of[[-1.8,.18],[-15.1,-13.4]]){box(-2.45,y-.02,(z0+z1)/2,5.95,.09,z1-z0,K.vi);}
 for(let i=0;i<10;i++)box(-5.2+i*.62,y-.2,-1.5,.1,.17,3.5,K.po);
 box(-2.45,y-.2,.14,5.95,.24,.08,K.po);
 const cara=(z,d)=>{const g=new T.BufferGeometry(),P=[[a,y],[b,y],[b,al],[-2.4,p],[a,al]],v=[],u=[],N=[];for(const[i,j,k]of[[0,1,2],[0,2,4],[2,3,4]])for(const q of[i,j,k]){v.push(P[q][0],P[q][1],z);u.push(P[q][0]/4,P[q][1]/2);N.push(0,0,d)}g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));pone(g,'tabla')};
 cara(zf,1);cara(zb,-1);
 cajat(a-.05,y,zb,a+.05,al,zf,'tabla');cajat(b-.05,y,zb,b+.05,al,zf,'tabla');
 // hacia el patio: cuatro arcos con celosía
 for(let i=0;i<4;i++){const x=-2.4+(i-1.5)*1.12,h=new T.Shape();h.moveTo(-.4,0);h.lineTo(.4,0);h.lineTo(.4,1.05);h.absarc(0,1.05,.4,0,Math.PI);h.closePath();const g=new T.ShapeGeometry(h,10);put(at(g,x,y+.1,zb-.03),0x2a1c15,0);for(let k=0;k<9;k++)box(x,y+.18+k*.12,zb-.05,.74*(k>7?.8:1),.045,.04,0x7a4a33,0);for(const s of[-.45,.45])box(x+s,y+.05,zb-.06,.09,1.15,.08,K.po);const m=new T.TorusGeometry(.45,.045,5,12,Math.PI);put(at(m,x,y+1.15,zb-.06),K.po,0)}
 for(const[z,d]of[[zf,1]]){const arc=new T.Shape();arc.moveTo(-.5,0);arc.lineTo(.5,0);arc.lineTo(.5,1.5);arc.quadraticCurveTo(0,1.78,-.5,1.5);arc.closePath();const g=new T.ShapeGeometry(arc,8);put(at(g,-2.4,y,z+d*.03),K.ne,0);for(const s of[-.55,.55])box(-2.4+s,y,z+d*.04,.1,1.55,.08,K.po);for(const s of[-1.75,1.75]){box(-2.4+s,y+.55,z+d*.03,.85,.8,.03,K.ne,0);box(-2.4+s,y+1.35,z+d*.05,1,.08,.08,K.po);box(-2.4+s,y+.48,z+d*.05,1,.07,.08,K.po)}}
 baranda(-5.35,.1,.45,.1,y+.05,.84,0);baranda(-5.35,-1.8,-5.35,.1,y+.05,.84,0);baranda(.45,-1.8,.45,.1,y+.05,.84,0);baranda(-5.35,-15,.45,-15,y+.05,.84,0);
 for(const x of[-5.35,.45]){box(x,y,.1,.13,1.6,.13,K.po);box(x,y,-15,.13,1.6,.13,K.po)}
 // techo a dos aguas con guardamalleta
 const e=7.2,z1=.75,z0=-16;faldon([[-6.2,e,z0],[-6.2,e,z1],[-2.4,p,z1],[-2.4,p,z0]],{par:4});faldon([[1.4,e,z1],[1.4,e,z0],[-2.4,p,z0],[-2.4,p,z1]],{par:4});cumbre([-2.4,p+.05,z1+.05],[-2.4,p+.05,z0]);
 for(const z of[z1-.02,z0+.02])for(const s of[-1,1]){viga([-2.4,p-.08,z],[-2.4+s*3.85,e-.08,z],.07,.2,K.po);for(let i=0;i<13;i++){const t=(i+.6)/13,g=new T.CircleGeometry(.14,8,Math.PI,Math.PI);put(at(g,-2.4+s*3.8*t,p-.16-(p-e)*t,z-.05*Math.sign(z)),K.po,0)}}
 }
/* techo grande de cuatro aguas */
{const a=-9.45,b=13.25,f=.45,d=-15.65,h=PI0,m=-7.6,c=CU,k=(c-h)/8.05,L0=a+8.05,R0=b-8.05;
 faldon([[a,h,f],[-5.4,h,f],[-5.4,h+k*(-5.4-a),f-(-5.4-a)]]);faldon([[.5,h,f],[b,h,f],[R0,c,m],[.5,c,m]]);
 faldon([[b,h,f],[b,h,d],[R0,c,m]]);faldon([[a,h,d],[a,h,f],[L0,c,m]]);
 faldon([[b,h,d],[a,h,d],[L0,c,m],[R0,c,m]]);
 cumbre([0,c+.04,m],[R0,c+.04,m]);cumbre([b,h+.04,f],[R0,c+.04,m]);cumbre([b,h+.04,d],[R0,c+.04,m]);cumbre([a,h+.04,f],[-5.6,h+.04+k*3.85,f-3.85]);cumbre([a,h+.04,d],[-6,h+.04+k*3.45,d+3.45]);}
/* gradas al patio */
gradas(8,-1.5,.7,-15.2,-17.6,terreno(-.4,-17.6),PISO,'z',0x8d8272,1);
// contrafuerte encalado de dos cuerpos en la esquina del patio
{const y=terreno(H0,HF)-.5,cuerpo=(w0,w1,y0,y1)=>{const g=new T.CylinderGeometry(w1/Math.SQRT2,w0/Math.SQRT2,y1-y0,4);g.rotateY(Math.PI/4);put(at(g,H0+.35,(y0+y1)/2,HF+.3),0xf6efe0)};cuerpo(2.3,1.9,y,y+1.35);cuerpo(1.75,1.35,y+1.35,PISO-.12);cho(H0-.75,H0+1.4,HF-.8,HF+.4,1)}

/* ---------- alas de madera alrededor del patio ---------- */
const Q=1.5,QE=4.12,QC=5.62;
const zoc=(x0,z0,x1,z1,h=.3)=>{const y=Math.max(terreno(x0,z0),terreno(x1,z1));cajat(x0,.2,z0,x1,y+h,z1,'piedra')};
const boards=(eje,f,a,b,v=[],o={})=>{const y=o.y??Q,h=o.h??2.55;muro(eje,f,a,b,y-.1,y+h-.45,.12,'tabla',v,o);eje==='x'?cajat(a,y+h-.45,f-.03,b,y+h,f+.03,'regla',0):cajat(f-.03,y+h-.45,a,f+.03,y+h,b,'regla',0)};
const pie=(x,z,y=Q,h=2.6)=>{box(x,y-.2,z,.22,h+.2,.22,K.po)};
{// ala suroeste: tramo abierto junto a la casa y cuartos de tabla
 zoc(-30.15,-4.95,-9.2,-4.45,.12);zoc(-30.15,-13.2,-9.2,-12.8,.1);plano(-29.9,-12.9,-9.2,-4.7,Q+.09,'barro');
 boards('x',-4.7,-30,-15.6,[[-28.9,-28.3,Q+.7,Q+1.75,'n'],[-21.6,-20.6,Q+.1,Q+2,'p']]);for(const x of[-15.6,-12.4,-9.4])pie(x,-4.7);REDONDOS.push([-12.4,-4.7,.18]);cho(-15.6,-9.2,-4.75,-4.65,1);
 boards('z',-15.6,-13,-4.7,[[-9.5,-8.4,Q-.1,Q+1.95,'p']]);
 boards('x',-13,-30,-9.2,[[-27.6,-26.9,Q+.8,Q+1.6,'n'],[-19.6,-18.6,Q-.1,Q+1.95,'n'],[-16.4,-15.6,Q+.8,Q+1.6,'n']]);boards('z',-9.25,-13,-8.6);
 // tinaja y banca bajo el alero
 cyl(-13.9,Q+.05,-7.6,.3,.7,0xb98a63,.36);cyl(-11.6,Q+.05,-10.6,.24,.55,0xa67852,.3);
 // ala noroeste: zaguán y caballeriza empedrada
 zoc(-30.25,-33.8,-29.75,-20.4,.15);zoc(-30.25,-16.8,-29.75,-4.5,.15);zoc(-24.05,-27.9,-23.6,-20.4,.12);zoc(-24.05,-16.8,-23.6,-12.8,.12);
 boards('z',-30,-33.6,-4.7,[[-20.4,-16.8,Q-.1,Q+2.1,''],[-31.2,-30.2,Q+.1,Q+2,'p'],[-9.6,-8.6,Q+.1,Q+2,'p'],[-25.2,-24.3,Q+.7,Q+1.6,'n'],[-14,-13.3,Q+.8,Q+1.6,'n']]);
 boards('z',-23.8,-27.9,-13,[[-20.4,-16.8,Q-.1,Q+2.1,''],[-15.4,-14.5,Q+.7,Q+1.6,'n'],[-25,-24.2,Q+.8,Q+1.6,'n']]);
 boards('x',-16.6,-30,-23.8);boards('x',-27.5,-30,-23.8);
 plano(-31.2,-27.4,-23.3,-16.7,Q+.03,'canto');
 for(const z of[-9.1,-30.7])en(-30,0,z,-Math.PI/2,()=>{});
 // portón de reglas abierto hacia el patio
 en(-23.6,Q,-20.5,-.5,()=>{for(const x of[0,1.9])box(x,0,0,.1,1.75,.1,K.po);for(let i=0;i<8;i++)viga([.05+i*.24,.12,.04],[Math.min(1.9,.5+i*.24),1.6,.04],.09,.03,0x9a7c62);for(let i=0;i<4;i++)viga([.45+i*.4,.12,-.04],[.05+i*.3,1.6,-.04],.09,.03,0x8b6e56)});cho(-23.6,-21.8,-20.7,-19.5,1);
 // ala noreste
 zoc(-30.15,-33.85,-8.9,-33.35,.12);zoc(-23.9,-28.1,-8.9,-27.7,.1);zoc(-9.2,-33.8,-8.8,-27.8,.1);
 boards('x',-33.6,-30,-9,[[-20,-19.2,Q+.8,Q+1.6,'n']]);boards('x',-27.9,-23.8,-9,[[-21.6,-20.6,Q-.1,Q+1.95,'p'],[-17.6,-16.6,Q+.75,Q+1.6,'n'],[-13.4,-12.4,Q-.1,Q+1.95,'n']]);boards('z',-9,-33.6,-27.9);
 // techos de las tres alas
 const h=QE,c=QC,P={so:[-30.45,h,-4.25],si:[-23.35,h,-13.45],sr:[-26.9,c,-8.85],no:[-30.45,h,-34.05],ni:[-23.35,h,-27.45],nr:[-26.9,c,-30.75]};
 faldon([P.so,[-9.5,h,-4.25],[-12.8,c,-8.85],P.sr]);faldon([[-9.5,h,-4.25],[-9.5,h,-13.45],[-12.8,c,-8.85]]);faldon([[-9.5,h,-13.45],P.si,P.sr,[-12.8,c,-8.85]]);
 faldon([P.no,P.so,P.sr,P.nr]);faldon([P.si,P.ni,P.nr,P.sr]);
 faldon([[-8.6,h,-34.05],P.no,P.nr,[-11.8,c,-30.75]]);faldon([P.ni,[-8.6,h,-27.45],[-11.8,c,-30.75],P.nr]);faldon([[-8.6,h,-27.45],[-8.6,h,-34.05],[-11.8,c,-30.75]]);
 const u=v=>[v[0],v[1]+.05,v[2]];for(const[a,b]of[[P.so,P.sr],[P.sr,[-12.8,c,-8.85]],[[-9.5,h,-4.25],[-12.8,c,-8.85]],[[-9.5,h,-13.45],[-12.8,c,-8.85]],[P.sr,P.nr],[P.no,P.nr],[P.nr,[-11.8,c,-30.75]],[[-8.6,h,-27.45],[-11.8,c,-30.75]],[[-8.6,h,-34.05],[-11.8,c,-30.75]]])cumbre(u(a),u(b))}
{// bloque este y cocina
 const y=2.2,h=4.72,c=6.02,o={y,h:2.45};
 zoc(-7.2,-28.7,13,-28.3,.12);zoc(-7.2,-22.3,6,-21.9,.12);zoc(-7.2,-28.6,-6.8,-22,.12);zoc(12.6,-28.6,13,-15.2,.12);zoc(5.8,-22,6.2,-19.8,.1);zoc(5.8,-18.2,6.2,-15.2,.1);
 boards('x',-28.5,-7,12.8,[[0,.8,y+.8,y+1.6,'n']],o);boards('x',-22.1,-7,6,[[-4.4,-3.4,y-.1,y+1.95,'p'],[-.4,.5,y+.75,y+1.6,'n'],[3,4,y-.1,y+1.95,'n']],o);
 boards('z',-7,-28.5,-22.1,[[-26,-25.2,y+.2,y+1.95,'n']],o);{const g=new T.BufferGeometry(),v=[-7,y+2.4,-28.5,-7,y+2.4,-22.1,-7,c-.1,-25.3];g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('normal',new T.Float32BufferAttribute([-1,0,0,-1,0,0,-1,0,0],3));g.setAttribute('uv',new T.Float32BufferAttribute([0,0,1.6,0,.8,.7],2));pone(g,'tabla')}
 boards('z',12.8,-28.5,-15.2,[[-19.8,-18.6,y+.8,y+1.7,'']],o);cho(12.7,12.9,-20,-18.4);
 boards('z',6,-22.1,-15.2,[[-19.7,-18.3,y-.1,y+1.95,'']],o);boards('x',-22,6,12.8,[],o);boards('x',-15.35,6,12.8,[],{y,h:2.6});
 plano(6,-22,12.8,-15.3,y+.03,'barro');
 // fogón de barro con ollas
 cajat(10.95,y-.1,-20.8,12.5,y+.85,-17.6,'barro');cho(10.9,12.8,-20.9,-17.5,1);
 for(const z of[-20.6,-19.7,-18.8,-18])roca(11.8,y+.98,z,.45,.3,.17,K.ba,3,2);roca(12.1,y+1.0,-17.9,.36,.4,.3,K.ba,4,2);
 const olla=(x,Y,z,r)=>{const p=[[0,0],[.6,.05],[.95,.35],[1,.62],[.86,.95],[.93,1.08],[.82,1.05],[.8,.9],[0,.86]].map(q=>new T.Vector2(q[0]*r,q[1]*r));put(at(new T.LatheGeometry(p,18),x,Y,z),K.hi,0);for(const s of[-1,1])put(at(new T.TorusGeometry(r*.2,r*.05,6,10),x,Y+r*.85,z+s*r*.98),K.hi,0)};
 olla(11.7,y+.9,-20.15,.36);olla(11.7,y+.9,-19.25,.33);olla(11.7,y+.03,-21.45,.45);cyl(12,y,-16.6,.3,.75,0xb98a63,.34);
 en(8.2,y,-16.4,0,()=>{box(0,.76,0,2.2,.07,.75,K.vi);for(const a of[-.95,.95])for(const b of[-.28,.28])box(a,0,b,.09,.76,.09,K.po);cyl(-.5,.83,0,.17,.24,0xb98a63,.2);cyl(.3,.83,.1,.22,.07,0xc79a6b,.26)});cho(7,9.4,-16.8,-16,1);
 const E=[13.25,h,-28.95],I=[5.55,h,-21.65],R=[9.4,c,-25.3],g0=-7.6;
 faldon([[13.25,h,-28.95],[g0,h,-28.95],[g0,c,-25.3],R]);faldon([[g0,h,-21.65],I,R,[g0,c,-25.3]]);faldon([[13.25,h,-13.9],E,R,[9.4,c,-13.9]]);faldon([I,[5.55,h,-14.4],[9.4,c,-13.9],R]);
 cumbre([g0-.05,c+.05,-25.3],[9.4,c+.05,-25.3]);cumbre([9.4,c+.05,-25.3],[9.4,c+.05,-14]);cumbre([13.25,h+.05,-28.95],[9.4,c+.05,-25.3])}

/* ---------- objetos ---------- */
const pilon=(x,y,z,mano)=>{const p=[[.24,0],[.36,.02],[.36,.2],[.2,.24],[.24,.5],[.34,.9],[.27,.9],[.22,.65],[0,.6]].map(q=>new T.Vector2(...q));put(at(new T.LatheGeometry(p,14),x,y,z),0xb79a78);if(mano){palo([x-.05,y+.7,z],[x-.42,y+1.75,z-.18],.05,0x9c7a56,.05);palo([x-.3,y+1.4,z-.12],[x-.48,y+1.9,z-.2],.085,0xa9855e,.075)}else{palo([x-.75,y+.96,z+.05],[x+.75,y+1,z-.05],.04,0x9c7a56);for(const s of[-1,1])palo([x+s*.55,y+.98,z-.03*s],[x+s*.88,y+.99,z-.05*s],.1,0xa9855e,.09)}REDONDOS.push([x,z,.42])};
pilon(-3.05,PISO+.02,-2.65,1);pilon(-28.6,Q+.03,-17.5,0);
// sillas del corredor
const silla=(x,z,r)=>en(x,PISO+.02,z,r,()=>{box(0,.4,0,.52,.05,.5,K.vi);viga([0,.38,-.22],[0,1.08,-.42],.5,.05,K.vi);for(const a of[-.24,.24]){box(a,0,.2,.06,.42,.06,K.po);box(a,0,-.2,.06,.42,.06,K.po);box(a,.62,.02,.08,.04,.55,K.po)}});
silla(8.6,-2.5,.3);silla(10.2,-2.4,-.4);box(9.4,PISO,-2.2,.45,.42,.45,K.vi);cho(8.2,10.6,-2.95,-1.9,1);
// carreta
en(-26.7,Q+.03,-24.4,0,()=>{const w=.74;for(const s of[-1,1]){const g=new T.CylinderGeometry(w,w,.1,26).rotateZ(Math.PI/2);put(at(g,s*.82,w,0),0x9a6b45);put(at(new T.TorusGeometry(w,.045,6,28).rotateY(Math.PI/2),s*.82,w,0),K.hi,0);put(at(new T.CylinderGeometry(.13,.13,.24,12).rotateZ(Math.PI/2),s*.86,w,0),K.po);for(let i=0;i<8;i++){const a=i*Math.PI/4;viga([s*.885,w+Math.cos(a)*.14,Math.sin(a)*.14],[s*.885,w+Math.cos(a)*.62,Math.sin(a)*.62],.02,.07,K.po,0)}}
 box(0,w-.05,0,1.7,.1,.12,K.po);box(0,w+.06,-.1,1.25,.09,2.3,K.vi);for(const s of[-.6,.6])for(let i=0;i<5;i++)box(s,w+.12,-1.15+i*.5,.05,.75,.05,K.po);for(const s of[-.6,.6])box(s,w+.82,-.15,.06,.06,2.2,K.vi);viga([0,w+.02,1],[0,.42,3.1],.12,.13,K.po)});cho(-27.8,-25.6,-26,-21.3,1);
palo([-29.4,Q+.3,-26.6],[-29.3,Q+.3,-22.4],.28,0x8d6d4f,.24,10,1);cho(-29.8,-29,-26.7,-22.3,1);
viga([-29.85,Q+1.7,-23.6],[-29.85,Q+1.7,-22.2],.12,.16,0x9a7c62);
// máquina de siembra oxidada en el patio
en(-13.5,terreno(-13.5,-21),-21,.5,()=>{const c=0x80503a;for(const s of[-1,1]){put(at(new T.TorusGeometry(.52,.05,6,22).rotateY(Math.PI/2),s*.85,.52,0),c);for(let i=0;i<8;i++){const a=i*Math.PI/4;palo([s*.85,.52,0],[s*.85,.52+Math.cos(a)*.5,Math.sin(a)*.5],.018,c,.018,5)}}box(0,.47,0,1.75,.09,.09,c);viga([0,.52,0],[0,.32,1.7],.08,.08,c);viga([0,.5,0],[0,1.15,-.5],.05,.05,c);put(at(new T.SphereGeometry(.25,12,5,0,7,1.7,1.4).scale(1,.5,1),0,1.35,-.52),c);for(let i=0;i<5;i++)viga([-.6+i*.3,.5,0],[-.6+i*.3,.05,-.35],.05,.05,c)});REDONDOS.push([-13.5,-21,1.05]);
cajat(-15.9,1.5,-24.2,-15.1,terreno(-15.5,-24)+.35,-23.4,'piedra');cho(-15.9,-15.1,-24.2,-23.4,1);
// asta y bandera
{const x=-6.6,z=3.1,y=terreno(x,z);cyl(x,y,z,.16,.4,K.grada,.13,4);palo([x,y,z],[x,y+6.6,z],.045,K.me,.035,8);palo([x,y+6.6,z],[x+.16,y+6.85,z],.035,K.me);palo([x+.16,y+6.85,z],[x+.36,y+6.8,z],.035,K.me);palo([x+.36,y+6.8,z],[x+.44,y+6.55,z],.03,K.me);
 const g=new T.PlaneGeometry(2.5,1.5,18,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const t=(p.getX(i)+1.25)/2.5;p.setZ(i,Math.sin(t*7)*.16*t);p.setY(i,p.getY(i)-t*t*.42)}g.computeVertexNormals();pone(at(g,x+1.3,y+5.3,z),'bandera');REDONDOS.push([x,z,.25])}
/* papayos frente al ala */
for(const[x,z,h]of[[-10.6,-3.4,3.9],[-24.5,-3.5,3.1]]){const y=terreno(x,z);palo([x,y,z],[x+.15,y+h,z],.11,0xa39a7c,.07,8);for(let i=0;i<11;i++){const a=i*2.4,e=.35+.5*((i*7)%5)/5,r=.9,X0=x+.15,Y0=y+h-.1-(i%3)*.22,q=[X0+Math.cos(a)*r,Y0+e*.75,z+Math.sin(a)*r];palo([X0,Y0,z],q,.018,K.vl,.014,5);for(let k=0;k<5;k++){const b=a+(k-2)*.6,g=new T.CircleGeometry(.3,5).scale(1,.36,1);g.rotateX(-Math.PI/2+.25);g.rotateY(-b);put(at(g,q[0]+Math.cos(b)*.25,q[1]-.04,q[2]+Math.sin(b)*.25),k%2?K.ve:K.vo,0)}}REDONDOS.push([x,z,.25])}

/* ---------- muro de la terraza y corrales de piedra ---------- */
const R0=azar(99);
const cerca=(x0,z0,x1,z1,h=1.3,e=.75,riel=1)=>{const l=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(l/2.6)),ex=Math.abs(x1-x0)>Math.abs(z1-z0);for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,xa=mix(x0,x1,a),xb=mix(x0,x1,b),za=mix(z0,z1,a),zb=mix(z0,z1,b),y=terreno((xa+xb)/2,(za+zb)/2),t=y+h+(R0()-.5)*.08;ex?cajat(Math.min(xa,xb)-.02,y-.6,za-e/2,Math.max(xa,xb)+.02,t,za+e/2,'piedra',0):cajat(xa-e/2,y-.6,Math.min(za,zb)-.02,xa+e/2,t,Math.max(za,zb)+.02,'piedra',0);
  for(let k=0;k<4;k++){const q=a+(b-a)*(k+.5)/4;roca(mix(x0,x1,q)+(R0()-.5)*.12,t+.04,mix(z0,z1,q)+(R0()-.5)*.12,ex?.4:.32,.17+R0()*.08,ex?.32:.4,[K.roca,0x9a8d7c,K.roc2][k%3],i*4+k,0)}
  if(riel){const yb=terreno(xb,zb)+h;box(xa,y+h-.25,za,.17,.85,.17,K.vi);viga([xa,y+h+.42,za],[xb,yb+.42,zb],.07,.22,K.vi)}}
 const m=e/2;ex?cho(Math.min(x0,x1),Math.max(x0,x1),z0-m,z0+m,1):cho(x0-m,x0+m,Math.min(z0,z1),Math.max(z0,z1),1)};
{const n=11;for(let i=0;i<n;i++){const a=-33+i*24/n*.985,b=-33+(i+1)*24/n*.985;cajat(a,-.4,-2.95,b+.02,1.52,-2.35,'piedra',0);for(let k=0;k<3;k++)roca(a+(k+.5)*.72,1.52,-2.62,.42,.15,.33,k%2?K.roca:0x9a8d7c,i*3+k,0)}}
{const x0=-125,x1=-82,a=-20,b=23,c=66,g=1.9;
 cerca(x1,a,x1,1.5-g);cerca(x1,1.5+g,x1,b);cerca(x1,b,x1,c);cerca(x0,a,x1,a);cerca(x0,c,x1,c);cerca(x0,a,x0,c);cerca(x0,b,(x0+x1)/2-g,b);cerca((x0+x1)/2+g,b,x1,b);
 const tranq=(x,z,eje)=>{const y=terreno(x,z);for(const s of[-g,g]){const X0=eje==='x'?x+s:x,Z0=eje==='x'?z:z+s;box(X0,y-.3,Z0,.24,2.2,.24,K.po);REDONDOS.push([X0,Z0,.2])}};
 tranq(x1,1.5,'z');tranq((x0+x1)/2,b,'x');
 // trancas corridas a un lado
 for(let i=0;i<4;i++){const y=terreno(-81.4,5.5)+.35+i*.36;palo([-81.45,y,3.2],[-81.4,y+.03,7],.055,0x9a7c62,.05,7);const w=terreno(-101,b)+.35+i*.36;palo([-101.4,w,b-.55],[-97.5,w,b-.55],.055,0x9a7c62,.05,7)}
 // bramadero
 const bx=-103,bz=2,y=terreno(bx,bz);palo([bx,y-.2,bz],[bx+.06,y+2,bz],.24,K.tr,.2,10,1);palo([bx+.05,y+1.7,bz],[bx+.55,y+2.35,bz+.1],.11,K.tr,.08);palo([bx+.05,y+1.7,bz],[bx-.4,y+2.3,bz-.1],.11,K.tr,.08);put(at(new T.TorusGeometry(.25,.035,6,16).rotateX(Math.PI/2),bx+.03,y+1.15,bz),K.cl,0);REDONDOS.push([bx,bz,.35])}

cho(-33,-9,-3,-2.3,1);
/* ---------- el gran árbol de Guanacaste ---------- */
{const x=-37,z=-.5,y=terreno(x,z),c=0x86694f;const pal=(a,b,r,q)=>palo([x+a[0],y+a[1],z+a[2]],[x+b[0],y+b[1],z+b[2]],r,c,q,10);
 cyl(x,y-.4,z,1.35,1.2,c,1.02,11,0);pal([0,.7,0],[.25,4,.1],1.03,.78);for(let i=0;i<6;i++){const a=i*1.05;pal([Math.cos(a)*1.6,-.2,Math.sin(a)*1.6],[Math.cos(a)*.5,1.5,Math.sin(a)*.5],.4,.2)}
 pal([.1,1.6,0],[-2.6,3.6,.6],.62,.5);pal([-2.6,3.6,.6],[-3.1,4.2,.7],.52,.42);
 const R=[[[.25,3.8,.1],[-1.3,7.4,.4],.62,.42],[[.25,3.8,.1],[3.8,7,-1],.6,.38],[[-1.3,7.4,.4],[-4.8,10.2,1.8],.4,.16],[[-1.3,7.4,.4],[-.8,11.4,-2],.36,.14],[[3.8,7,-1],[8.2,8.8,.6],.36,.14],[[3.8,7,-1],[4.6,10.8,-3.8],.32,.12],[[.3,4,0],[1,8,4.4],.42,.16],[[8.2,8.8,.6],[11,9.4,1.6],.14,.06],[[-4.8,10.2,1.8],[-7.6,10.9,.6],.15,.06],[[1,8,4.4],[2.6,10,7.4],.16,.07]];for(const r of R)pal(...r);
 for(const[a,b,d,r,k]of[[-5.4,11,2,3.5,0],[-1,12.4,-2.2,3.7,1],[4.4,11.7,-4,3.3,0],[8.8,10,.8,3.3,1],[2.2,11,6,3.4,0],[-8,11.4,-.6,2.3,1],[1.8,13.4,.8,3.4,2],[-3.4,12.7,5.2,2.6,2],[6.2,12.2,3.2,2.6,2],[-4.2,12.6,-5,2.4,0]]){const g=new T.IcosahedronGeometry(r,3);g.scale(1.15,.4,1.15);const p=g.attributes.position;for(let i=0;i<p.count;i++){const q=1+.07*Math.sin(p.getX(i)*3.1+p.getZ(i)*2.3)+.05*Math.sin(p.getZ(i)*5);p.setXYZ(i,p.getX(i)*q,p.getY(i)*q,p.getZ(i)*q)}g.computeVertexNormals();put(at(g,x+a,y+b,z+d),[K.ve,K.vo,K.vl][k],0)}
 REDONDOS.push([x,z,1.7]);palo([x-4.6,y+.2,z+3.4],[x-3.1,y+.25,z+4],.34,0x5a4a3f,.3,9,1);REDONDOS.push([x-3.8,z+3.7,.8])}

/* ---------- bosque seco (copias livianas) ---------- */
const gr=new T.DataTexture(new Uint8Array([150,205,255]),3,1,T.RedFormat);gr.needsUpdate=true;gr.minFilter=gr.magFilter=T.NearestFilter;
const toon=o=>new T.MeshToonMaterial({gradientMap:gr,...o});
{const tr=[],c1=[],c2=[];const pon=(l,g)=>{g=g.index?g.toNonIndexed():g;g.deleteAttribute('uv');l.push(g)};
 const tb=(a,b,r,q)=>{const A=new T.Vector3(...a),D=new T.Vector3(...b),v=D.clone().sub(A),g=new T.CylinderGeometry(q,r,v.length(),6);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.clone().normalize()));pon(tr,at(g,(A.x+D.x)/2,(A.y+D.y)/2,(A.z+D.z)/2))};
 tb([0,-.5,0],[.15,3,0],.2,.14);tb([.12,2.4,0],[1.5,5,.4],.12,.05);tb([.12,2.2,0],[-1.3,4.9,-.5],.12,.05);tb([.15,2.9,0],[.2,5.6,.9],.1,.05);
 for(const[a,b,c,r,k]of[[0,6.1,0,2.1,1],[1.7,5.4,.4,1.5,1],[-1.6,5.3,-.5,1.55,0],[.2,5.7,1.6,1.45,0],[.4,5.5,-1.6,1.4,1],[-.2,7.2,-.2,1.4,0]]){const g=new T.IcosahedronGeometry(r,2);g.scale(1.12,.72,1.12);pon(k?c1:c2,at(g,a,b,c))}
 const R=azar(4242),S=[];const lejos=(x,z)=>!(x>-34&&x<16.5&&z>-38&&z<24)&&!(x>-128&&x<-79&&z>-23&&z<69)&&!(x>-82&&x<-30&&z>-26&&z<19)&&!((x+37)**2+(z+.5)**2<150);
 let i=0;while(S.length<210&&i++<6000){const x=-160+R()*225,z=-88+R()*180;if(!lejos(x,z)||S.some(s=>(s[0]-x)**2+(s[1]-z)**2<16))continue;S.push([x,z,.8+R()*.75,R()*6.3])}
 for(const p of[[-118,-14,1,1],[-90,16,.9,2],[-112,56,1.1,3],[-92,40,1,4],[15.5,8,1,.6],[18,-3,1.2,2]])S.push(p);
 const m=new T.Matrix4(),q=new T.Quaternion(),U=new T.Vector3(0,1,0),col=new T.Color();
 for(const[l,c,j]of[[tr,K.tr,0],[c1,0xffffff,1],[c2,0xffffff,2]]){const I=new T.InstancedMesh(une(l),toon({color:c}),S.length);S.forEach(([x,z,s,a],n)=>{q.setFromAxisAngle(U,a);m.compose(new T.Vector3(x,terreno(x,z)-.1,z),q,new T.Vector3(s*1.05,s*(.9+.25*((n*7)%5)/5),s*1.05));I.setMatrixAt(n,m);if(j){const v=(n*13)%7;I.setColorAt(n,col.set([0x86a558,0x7a9c50,0x95ae5e,0x6d9150,0xa7b566,0x829f55,0xb7b06a][v]).multiplyScalar(j===2?.82:1))}});I.castShadow=I.receiveShadow=true;I.frustumCulled=false;G.add(I)}
 for(const[x,z,s]of S)if(x>-128&&x<28&&z>-36&&z<74)REDONDOS.push([x,z,.35*s])}
/* matas de zacate */
{const g0=[];for(let i=0;i<6;i++){const a=i*1.05,g=new T.BufferGeometry(),c=Math.cos(a),s=Math.sin(a),h=.13+.06*(i%3);g.setAttribute('position',new T.Float32BufferAttribute([c*.02-s*.022,0,s*.02+c*.022,c*.02+s*.022,0,s*.02-c*.022,c*.12,h,s*.12],3));g.setAttribute('normal',new T.Float32BufferAttribute([0,1,0,0,1,0,0,1,0],3));g0.push(g)}
 const R=azar(808),P=[];let i=0;while(P.length<3600&&i++<40000){const x=-80+R()*108,z=-34+R()*62;const tie=Math.min(1,barro(x,z));if(R()<tie+.05)continue;if(x>-31&&x<-8.6&&z>-13.5&&z<-4)continue;if(x>H0-.8&&x<13.6&&z>-15.6&&z<.7)continue;if(x>-30.8&&x<-23&&z<-4)continue;if(z<-27.4&&x>-31&&x<13.4||x>-7.6&&x<13.4&&z<-21.6||x>5.5&&x<13.4&&z<-14)continue;P.push([x,z,.7+R()*.9,R()*6])}
 const I=new T.InstancedMesh(une(g0),toon({color:0xffffff,side:T.DoubleSide}),P.length),m=new T.Matrix4(),q=new T.Quaternion(),U=new T.Vector3(0,1,0),c=new T.Color();P.forEach(([x,z,s,a],n)=>{m.compose(new T.Vector3(x,terreno(x,z),z),q.setFromAxisAngle(U,a),new T.Vector3(s,s,s));I.setMatrixAt(n,m);I.setColorAt(n,c.set([0x93a552,0xb3b05c,0x7f984a][n%3]))});I.frustumCulled=false;I.receiveShadow=true;G.add(I)}
/* ---------- suelo pintado ---------- */
const pinta=(x0,z0,x1,z1,W,f,q=4)=>{const E=W/(x1-x0),Hh=Math.round((z1-z0)*E);return tela(W,Hh,g=>{const R=azar(f);for(let j=0;j<Hh;j+=q)for(let i=0;i<W;i+=q){const x=x0+(i+q/2)/E,z=z0+(j+q/2)/E,b=barro(x,z);const s=.5+.5*Math.sin(x*.33+Math.sin(z*.21)*2)*Math.cos(z*.29);g.fillStyle=b>.55?(s>.6?'#dcc194':'#d6b98a'):b>.3?'#cdb87e':s>.62?'#b6bb6c':s>.3?'#a9b161':'#9ba858';g.fillRect(i,j,q,q)}
 g.lineWidth=Math.max(1.4,E*.035);for(let n=0;n<W*2.2;n++){const i=R()*W,j=R()*Hh,x=x0+i/E,z=z0+j/E,b=barro(x,z);if(b>.5){if(R()>.4){g.fillStyle=R()>.5?'rgba(120,90,58,.5)':'rgba(245,228,196,.7)';g.beginPath();g.ellipse(i,j,E*(.03+R()*.08),E*(.02+R()*.04),R()*3,0,7);g.fill()}else{g.strokeStyle='rgba(150,115,74,.45)';g.beginPath();g.moveTo(i,j);g.lineTo(i+E*(.4+R()*.7),j+E*(R()*.16-.08));g.stroke()}}else{g.strokeStyle=R()>.5?'rgba(88,112,50,.6)':'rgba(214,206,128,.7)';const h=E*(.12+R()*.14);for(const d of[-.4,0,.4]){g.beginPath();g.moveTo(i+d*h*.4,j);g.lineTo(i+d*h,j-h);g.stroke()}}}},0)};
const malla=(x0,z0,x1,z1,p,dy,sin,map)=>{const nx=Math.round((x1-x0)/p),nz=Math.round((z1-z0)/p),v=[],u=[],ix=[];for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const x=x0+(x1-x0)*i/nx,z=z0+(z1-z0)*j/nz;v.push(x,terreno(x,z)+dy,z);u.push(i/nx,1-j/nz)}for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const x=x0+(i+.5)*p,z=z0+(j+.5)*p;if(sin&&x>sin[0]&&x<sin[1]&&z>sin[2]&&z<sin[3])continue;const a=j*(nx+1)+i;ix.push(a,a+nx+1,a+1,a+1,a+nx+1,a+nx+2)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();const m=new T.Mesh(g,toon({map}));m.receiveShadow=true;G.add(m)};
malla(-45,-37,30,26,.75,0,null,pinta(-45,-37,30,26,2048,5));
malla(-210,-120,90,132,3,-.03,[-43,28,-35,24],pinta(-210,-120,90,132,2048,6));
/* cerros y nubes */
const anillo=(r,base,amp,c,f=1,n=160)=>{const p=[],h=q=>base+amp*(.5+.28*Math.sin(q*5*f+1)+.16*Math.sin(q*11*f+.4)+.1*Math.sin(q*23*f));for(let i=0;i<n;i++){const a=i/n*Math.PI*2,b=(i+1)/n*Math.PI*2,x=q=>Math.cos(q)*r-30,z=q=>Math.sin(q)*r;p.push(x(a),-9,z(a),x(b),-9,z(b),x(b),h(b),z(b),x(a),-9,z(a),x(b),h(b),z(b),x(a),h(a),z(a))}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));G.add(new T.Mesh(g,new T.MeshBasicMaterial({color:c,side:T.DoubleSide})))};
anillo(330,14,34,0x9ec3cc);anillo(265,6,24,0x9ab98c,1.3);anillo(215,1,15,0x86a765,2.1);
for(const[a,e,r]of[[-2.2,.42,24],[-1.75,.36,18],[-1.25,.46,26],[-.6,.38,18],[.4,.4,22],[1.4,.44,24],[2.4,.38,20],[3.1,.5,22]])for(const[d,q]of[[0,1],[.075,.72],[-.08,.66]]){const m=new T.Mesh(new T.CircleGeometry(r*q,30),new T.MeshBasicMaterial({color:0xfbf3df}));m.scale.y=.4;const D=310;m.position.set(Math.cos(a+d)*D-30,e*D,Math.sin(a+d)*D);m.lookAt(-30,20,0);G.add(m)}

/* ---------- armar ---------- */
let tri=0;
for(const c in B){const g=une(B[c]);tri+=g.attributes.position.count/3;const m=new T.Mesh(g,toon({color:+c,side:T.DoubleSide}));m.castShadow=m.receiveShadow=true;G.add(m)}
for(const t in X){const m=new T.Mesh(une(X[t]),toon({map:TX[t](),side:T.DoubleSide}));m.castShadow=m.receiveShadow=true;tri+=m.geometry.attributes.position.count/3;G.add(m)}
const li=une(L.map(g=>{for(const k of Object.keys(g.attributes))if(k!=='position')g.deleteAttribute(k);return g}));G.add(new T.LineSegments(li,new T.LineBasicMaterial({color:0x40291a,transparent:true,opacity:.7})));
G.userData={tri,lin:li.attributes.position.count/2};return G}

/* cuánto de tierra pelada hay en cada punto: 0 zacate, 1 tierra */
function barro(x,z){const r=.12*Math.sin(x*.8+z*.3)+.1*Math.sin(z*1.1-x*.35),d=(a,b,c,e)=>{const vx=c-a,vz=e-b,t=Math.max(0,Math.min(1,((x-a)*vx+(z-b)*vz)/(vx*vx+vz*vz)));return Math.hypot(x-a-vx*t,z-b-vz*t)};
 let m=ss(1.6,3.4,z+r*3)*(1-ss(13,17,z+r*6))*ss(-42,-36,x)*(1-ss(19,25,x+r*6));
 const c=(q,w)=>{m=Math.max(m,1-ss(w-.5,w+.9,q+r*3))};
 c(d(-38,9,-62,6),2.6);c(d(-62,6,-100,2),2.2);c(d(-30,-18.6,-43,-12),1.5);c(d(-43,-12,-48,7),1.6);c(d(-24,-18.6,-8,-18.5),.8);c(Math.hypot(x+103,z-2),6);c(d(20,9,60,22),3);
 if(x>-23&&x<5&&z>-27&&z<-13)m=Math.max(m,.32+r+.2*Math.sin(x*.9)*Math.cos(z*.8));return m}
