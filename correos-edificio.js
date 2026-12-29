// Edificio de Correos y Telégrafos, San José. Modelo ilustrado.
// Medidas en metros aproximados, tomadas de fotos rectificadas. x: a lo largo de la fachada, z: hacia la plaza.
import * as T from 'three';import{mergeGeometries as une}from'three/addons/utils/BufferGeometryUtils.js';
export const K={oc:0xc1914a,oc2:0xb5843f,cr:0xf4e4bb,os:0x94682f,vi:0x2f6590,ne:0x33302e,he:0x5b4a36,pi:0xc9a68c,pi2:0xb98f76,ve:0x5f8f4a,vo:0x3f6f45,pa:0x86ad55,gr:0xc3bcae,gr2:0xaaa294,br:0x4f7a6c,br2:0x3f6659,te:0xc4574a,te2:0xa8443a,bl:0xf6efe4,ma:0x7a5433,ac:0xd9cdb8,as:0x8d8a88,hi:0x2e4a50};
const TINTA='#5a3a17',CREMA='#f4e4bb',OCRE='#b98946',SOMBRA='#d3b67c';

/* ---------- relieves dibujados ---------- */
const lienzo=(w,h,f,fondo=OCRE)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');if(fondo){g.fillStyle=fondo;g.fillRect(0,0,w,h)}g.lineCap=g.lineJoin='round';f(g,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
const trazo=(g,ps,w)=>{for(const[c,e]of[[TINTA,w+7],[CREMA,w]]){g.strokeStyle=c;g.lineWidth=e;g.beginPath();ps(g);g.stroke()}};
const espiral=(g,x,y,r,a0,v,s)=>{for(let i=0;i<=26;i++){const t=i/26,a=a0+s*t*v*Math.PI*2,q=r*(1-.82*t);g[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q)}};
const hoja=(g,x,y,l,w,a,c=CREMA)=>{g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*.5,-w,l,0);g.quadraticCurveTo(l*.5,w,0,0);g.fillStyle=c;g.strokeStyle=TINTA;g.lineWidth=3;g.fill();g.stroke();g.beginPath();g.moveTo(l*.12,0);g.lineTo(l*.8,0);g.lineWidth=1.6;g.stroke();g.restore()};
const bola=(g,x,y,r,c=CREMA)=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=c;g.fill();g.strokeStyle=TINTA;g.lineWidth=3;g.stroke()};
const abanico=(g,x,y,r,n=7,ab=2.5)=>{for(let i=0;i<n;i++)hoja(g,x,y,r*(1-.1*Math.abs(i-(n-1)/2)),r*.17,-Math.PI/2+(i-(n-1)/2)*ab/(n-1));bola(g,x,y,r*.16)};
const borde=(g,w,h,k=9)=>{g.strokeStyle=CREMA;g.lineWidth=k*2;g.strokeRect(0,0,w,h);g.strokeStyle=TINTA;g.lineWidth=3;g.strokeRect(k,k,w-2*k,h-2*k)};
const flor=(g,x,y,r,n=6)=>{for(let i=0;i<n;i++){const a=i*Math.PI*2/n;bola(g,x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62,r*.4)}bola(g,x,y,r*.3,SOMBRA)};
const TX={
 palmeta:()=>lienzo(256,128,(g,w,h)=>{for(const s of[-1,1]){trazo(g,g=>espiral(g,w/2+s*82,64,34,s>0?Math.PI:0,1.35,s),9);trazo(g,g=>{g.moveTo(w/2+s*14,104);g.quadraticCurveTo(w/2+s*48,112,w/2+s*58,84)},8);hoja(g,w/2+s*108,98,24,8,s>0?-.5:Math.PI+.5)}abanico(g,w/2,104,76,7,2.3);borde(g,w,h)}),
 roleo:()=>lienzo(224,288,(g,w,h)=>{for(const s of[-1,1])for(const u of[-1,1]){trazo(g,g=>espiral(g,w/2+s*60,h/2+u*82,38,u>0?-Math.PI/2:Math.PI/2,1.3,s*u),9);hoja(g,w/2+s*18,h/2+u*52,44,10,Math.atan2(u*1.2,s));hoja(g,w/2,h/2+u*60,52,11,u*Math.PI/2)}trazo(g,g=>g.arc(w/2,h/2,52,0,7),8);flor(g,w/2,h/2,42);borde(g,w,h,11)}),
 vid:()=>{const t=lienzo(512,64,(g,w,h)=>{trazo(g,g=>{for(let i=0;i<=64;i++)g[i?'lineTo':'moveTo'](i*8,32+Math.sin(i/64*Math.PI*8)*15)},6);for(let i=0;i<8;i++){const x=32+i*64,s=i%2?1:-1;hoja(g,x,32+s*14,30,8,-s*.9);hoja(g,x,32+s*14,30,8,Math.PI+s*.9);bola(g,x,32-s*10,7)}});t.wrapS=T.RepeatWrapping;return t},
 calado:()=>{const t=lienzo(256,128,(g,w,h)=>{for(const x of[0,128,256]){trazo(g,g=>g.arc(x,64,40,0,7),9);flor(g,x,64,24,4)}for(const x of[64,192]){trazo(g,g=>{g.moveTo(x,14);g.lineTo(x+26,64);g.lineTo(x,114);g.lineTo(x-26,64);g.closePath()},8);bola(g,x,64,9)}g.fillStyle=CREMA;g.fillRect(0,0,w,10);g.fillRect(0,h-10,w,10)},'#8f6530');t.wrapS=T.RepeatWrapping;return t},
 antep:()=>{const t=lienzo(256,96,(g,w,h)=>{for(let i=0;i<5;i++){trazo(g,g=>g.ellipse(i*64,48,20,24,0,0,7),9);if(i<4)bola(g,i*64+32,48,7)}},'#8f6530');t.wrapS=T.RepeatWrapping;return t},
 voluta:()=>lienzo(128,320,(g,w,h)=>{trazo(g,g=>espiral(g,62,58,44,Math.PI/2,1.4,1),12);trazo(g,g=>{g.moveTo(62,102);g.bezierCurveTo(118,150,16,186,58,232)},12);trazo(g,g=>espiral(g,66,268,38,-Math.PI/2,1.3,-1),11);hoja(g,70,140,46,12,.5);hoja(g,52,190,40,11,2.6);hoja(g,64,28,44,11,-.6)},null),
 festonv:()=>lienzo(96,256,(g,w,h)=>{for(let i=0;i<6;i++){hoja(g,48,20+i*36,40,11,Math.PI/2+.7);hoja(g,48,20+i*36,40,11,Math.PI/2-.7);bola(g,48,26+i*36,8)}hoja(g,48,220,32,9,Math.PI/2)},null),
 semi:()=>lienzo(512,256,(g,w,h)=>{g.beginPath();g.arc(256,256,250,Math.PI,0);g.fillStyle=OCRE;g.fill();for(let i=0;i<9;i++){const a=Math.PI+(i+.5)*Math.PI/9;const x=256+Math.cos(a)*196,y=256+Math.sin(a)*196;for(const s of[-1,1])hoja(g,x,y,44,12,a+s*.75);hoja(g,x,y,48,13,a);bola(g,x,y,9)}trazo(g,g=>g.arc(256,256,150,Math.PI,0),12);for(const s of[-1,1])trazo(g,g=>espiral(g,256+s*72,196,40,s>0?Math.PI:0,1.3,s),10);abanico(g,256,250,128,7,1.9);trazo(g,g=>g.arc(256,256,244,Math.PI,0),8)},null),
 roseta:()=>lienzo(256,256,(g)=>{bola(g,128,128,124,OCRE);for(let i=0;i<16;i++)hoja(g,128,128,112,15,i*Math.PI/8);trazo(g,g=>g.arc(128,128,118,0,7),8);flor(g,128,128,40,8)},null),
 perfil:()=>lienzo(384,384,(g)=>{for(let i=0;i<18;i++){const a=i*Math.PI/9;hoja(g,192+Math.cos(a)*138,192+Math.sin(a)*138,52,19,a);bola(g,192+Math.cos(a+.17)*166,192+Math.sin(a+.17)*166,9)}bola(g,192,192,142);bola(g,192,192,124,OCRE);
  // busto de perfil con casco alado
  g.beginPath();g.moveTo(120,282);g.quadraticCurveTo(140,248,172,244);g.lineTo(176,222);g.quadraticCurveTo(150,226,150,208);g.lineTo(144,196);g.lineTo(150,190);g.lineTo(144,184);g.lineTo(130,176);g.quadraticCurveTo(146,156,146,138);g.quadraticCurveTo(152,104,196,98);g.quadraticCurveTo(248,100,254,150);g.quadraticCurveTo(258,196,228,220);g.lineTo(230,240);g.quadraticCurveTo(262,250,272,284);g.quadraticCurveTo(196,318,120,282);g.fillStyle=CREMA;g.strokeStyle=TINTA;g.lineWidth=5;g.fill();g.stroke();
  g.lineWidth=4;g.beginPath();g.moveTo(143,148);g.quadraticCurveTo(196,126,252,156);g.stroke();g.beginPath();g.moveTo(160,170);g.lineTo(176,168);g.stroke();for(let i=0;i<5;i++){g.beginPath();g.arc(212+(i%2)*18,176+i*11,11,0,5);g.stroke()}
  for(let i=0;i<4;i++)hoja(g,206,140-i*2,92-i*14,12,-.55-i*.3);trazo(g,g=>{g.moveTo(134,284);g.quadraticCurveTo(196,250,262,284)},5)},null),
 globo:()=>lienzo(384,256,(g)=>{bola(g,192,128,118);bola(g,192,128,100,OCRE);for(const s of[-1,1])for(let i=0;i<5;i++)hoja(g,192+s*20,128+i*5,78-i*9,12,s>0?-.55+i*.24:Math.PI+.55-i*.24);bola(g,192,132,38);g.lineWidth=2.5;for(const r of[14,28]){g.beginPath();g.ellipse(192,132,r,38,0,0,7);g.stroke()}g.beginPath();g.moveTo(154,132);g.lineTo(230,132);g.moveTo(160,114);g.lineTo(224,114);g.moveTo(160,150);g.lineTo(224,150);g.stroke();for(const s of[-1,1]){hoja(g,192+s*122,206,46,12,s>0?-.7:Math.PI+.7);trazo(g,g=>espiral(g,192+s*150,214,24,s>0?Math.PI:0,1.2,s),8)}},null),
 escudo:()=>lienzo(384,384,(g)=>{g.beginPath();g.ellipse(192,192,186,176,0,0,7);g.fillStyle=OCRE;g.fill();g.strokeStyle=TINTA;g.lineWidth=5;g.stroke();
  const f=()=>{g.beginPath();g.moveTo(66,108);g.quadraticCurveTo(128,92,192,62);g.quadraticCurveTo(256,92,318,108);g.quadraticCurveTo(330,240,192,334);g.quadraticCurveTo(54,240,66,108)};f();g.fillStyle=CREMA;g.fill();g.lineWidth=6;g.stroke();g.save();f();g.clip();
  g.lineWidth=4;for(let i=0;i<4;i++){g.beginPath();for(let x=40;x<=344;x+=8)g.lineTo(x,(i<2?118+i*16:246+(i-2)*18)+Math.sin(x*.11+i)*4);g.stroke()}
  g.fillStyle=SOMBRA;for(const[x,h]of[[118,64],[192,82],[266,64]]){g.beginPath();g.moveTo(x-52,232);g.lineTo(x-8,232-h);g.lineTo(x+8,232-h);g.lineTo(x+52,232);g.closePath();g.fill();g.stroke()}
  for(const[x,y]of[[110,140],[226,272]]){g.fillStyle=CREMA;g.beginPath();g.moveTo(x,y);g.lineTo(x+46,y);g.lineTo(x+36,y+14);g.lineTo(x+10,y+14);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(x+22,y);g.lineTo(x+22,y-30);g.lineTo(x+40,y-6);g.stroke()}g.restore();for(let i=0;i<5;i++)bola(g,144+i*24,98-Math.abs(2-i)*-4,5,TINTA)},null),
 rotulo:()=>lienzo(2048,200,(g,w,h)=>{g.fillStyle=CREMA;g.fillRect(0,0,w,h);g.strokeStyle=TINTA;g.lineWidth=5;g.strokeRect(6,8,w-12,h-16);g.strokeRect(20,24,w-40,h-48);g.font='900 118px "Arial Black",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';const pon=(t,a,b)=>{const m=[...t];m.forEach((c,i)=>{const x=a+(b-a)*(i+.5)/m.length;g.save();g.translate(x,h/2+6);g.scale(.8,1);g.lineWidth=0;g.fillStyle='#6d4a1f';g.fillText(c,0,0);g.restore()})};pon('CORREOS Y',60,690);pon('TELEGRAFOS',1290,1990);
  for(let i=0;i<5;i++){for(const s of[-1,1]){hoja(g,740+i*26,100,46,12,s*.8);hoja(g,1230-i*26,100,46,12,Math.PI+s*.8)}bola(g,1226-i*26,100,7)}}),
 cinta:()=>lienzo(512,96,(g,w,h)=>{g.fillStyle=CREMA;g.fillRect(0,0,w,h);g.fillStyle='#6d4a1f';g.font='800 40px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('REPUBLICA DE COSTA RICA',w/2,h/2,w-30)}),
 plaza:()=>lienzo(320,220,(g,w,h)=>{g.fillStyle='#fbf3df';g.fillRect(0,0,w,h);g.strokeStyle='#8d3a2a';g.lineWidth=8;g.strokeRect(10,10,w-20,h-20);g.fillStyle='#8d3a2a';g.textAlign='center';g.font='800 42px Arial,sans-serif';g.fillText('PLAZA',w/2,66);g.font='700 26px Arial,sans-serif';g.fillText('DE',w/2,98);g.font='800 38px Arial,sans-serif';g.fillText('JUAN RAFAEL',w/2,142,w-40);g.fillText('MORA',w/2,186)}),
 placa:()=>lienzo(320,440,(g,w,h)=>{g.fillStyle='#e9e3d6';g.fillRect(0,0,w,h);g.strokeStyle='#6b6255';g.lineWidth=8;g.strokeRect(12,12,w-24,h-24);g.fillStyle='#5b5245';g.textAlign='center';g.font='700 26px Georgia,serif';['ACADEMIA','COSTARRICENSE','DE LA HISTORIA','','A JUAN RAFAEL','MORA'].forEach((t,i)=>g.fillText(t,w/2,70+i*36,w-50));g.font='700 40px Georgia,serif';g.fillText('1856–1956',w/2,330);g.lineWidth=3;for(let i=0;i<7;i++){g.beginPath();g.moveTo(50+i*32,404);g.lineTo(76+i*32,356);g.stroke()}}),
 azul:()=>lienzo(200,240,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);const f=()=>{g.beginPath();g.moveTo(24,20);g.lineTo(176,20);g.lineTo(176,130);g.lineTo(100,222);g.lineTo(24,130);g.closePath()};g.save();f();g.clip();g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#1f4f9f';g.beginPath();g.moveTo(24,20);g.lineTo(100,92);g.lineTo(176,20);g.closePath();g.fill();g.beginPath();g.moveTo(100,92);g.lineTo(176,164);g.lineTo(100,236);g.lineTo(24,164);g.closePath();g.fill();g.restore();f();g.strokeStyle='#1f4f9f';g.lineWidth=6;g.stroke()}),
 mora:()=>lienzo(256,384,(g,w,h)=>{g.fillStyle='#5f8776';g.fillRect(0,0,w,h);g.strokeStyle='#dfe9dc';g.lineWidth=5;g.strokeRect(12,12,w-24,h-24);g.fillStyle='#eef3e6';g.textAlign='center';g.font='700 32px Georgia,serif';['A','JUAN RAFAEL','','LA','PATRIA','AGRADECIDA'].forEach((t,i)=>g.fillText(t,w/2,64+i*56,w-40));g.font='800 54px Georgia,serif';g.fillText('MORA',w/2,180)}),
 fuste:()=>{const t=lienzo(256,32,(g,w,h)=>{g.fillStyle=CREMA;g.fillRect(0,0,w,h);for(let i=0;i<14;i++){g.fillStyle='#dcc592';g.fillRect(i*w/14+4,0,7,h);g.fillStyle='#a8884e';g.fillRect(i*w/14+3,0,2,h)}});t.wrapS=t.wrapT=T.RepeatWrapping;return t}
};

/* ---------- taller de piezas ---------- */
export function construye(R){
const G=new T.Group(),B={},X={},L=[];let M=null;
const mueve=(m,f)=>{const a=M;M=a?a.clone().multiply(m):m;f();M=a};
const en=(x,y,z,ry,f)=>mueve(new T.Matrix4().makeRotationY(ry).setPosition(x,y,z),f);
const put=(g,c,ln=1)=>{g=g.index?g.toNonIndexed():g;for(const k of Object.keys(g.attributes))if(k!=='position'&&k!=='normal')g.deleteAttribute(k);if(M)g.applyMatrix4(M);(B[c]??=[]).push(g);if(ln)L.push(new T.EdgesGeometry(g,28))};
const pone=(g,t)=>{g=g.index?g.toNonIndexed():g;if(M)g.applyMatrix4(M);(X[t]??=[]).push(g)};
const at=(g,x,y,z,s)=>{if(s)g.scale(...s);g.translate(x,y,z);return g};
const box=(x,y,z,w,h,d,c,ln)=>put(at(new T.BoxGeometry(w,h,d),x,y+h/2,z),c,ln);
const cyl=(x,y,z,r,h,c,r2=r,n=14,ln)=>put(at(new T.CylinderGeometry(r2,r,h,n),x,y+h/2,z),c,ln);
const sph=(x,y,z,r,c,s,n=12)=>put(at(new T.SphereGeometry(r,n,Math.round(n*.7)),x,y,z,s),c,0);
const palo=(a,b,r,c,r2=r)=>{const A=new T.Vector3(...a),D=new T.Vector3(...b),v=D.clone().sub(A),l=v.length(),g=new T.CylinderGeometry(r2,r,l,8);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()));g.translate((A.x+D.x)/2,(A.y+D.y)/2,(A.z+D.z)/2);put(g,c,0);sph(...b,r2*1.02,c,0,8)};
const ext=(sh,d,x,y,z,c,ln=1,cs=16)=>put(at(new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:false,curveSegments:cs}),x,y,z),c,ln);
const forma=(...p)=>{const s=new T.Shape();p.forEach((q,i)=>i?s.lineTo(...q):s.moveTo(...q));s.closePath();return s};
const arco=(w,h)=>{const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(w/2,h-w/2);s.absarc(0,h-w/2,w/2,0,Math.PI);s.closePath();return s};
const marco=(w,h,g)=>{const s=arco(w+g*2,h+g);s.holes.push(arco(w,h));return s};
const media=(r0,r1)=>{const s=new T.Shape();s.absarc(0,0,r1,0,Math.PI);s.absarc(0,0,r0,Math.PI,0,true);s.closePath();return s};
const disco=(x,y,z,r,d,c,n=28)=>{const g=new T.CylinderGeometry(r,r,d,n);g.rotateX(Math.PI/2);put(at(g,x,y,z+d/2),c)};
// relieve plano: textura t, abajo-centro (x,y), rep = repeticiones horizontales
const rel=(t,x,y,z,w,h,rep=1,esp=1)=>{const g=new T.PlaneGeometry(w,h),u=g.attributes.uv;for(let i=0;i<4;i++)u.setX(i,(esp<0?1-u.getX(i):u.getX(i))*rep);pone(at(g,x,y+h/2,z),t)};
const panel=(t,x,y,z,w,h,rep)=>{box(x,y,z,w,h,.06,K.cr);rel(t,x,y+.02,z+.034,w-.04,h-.04,rep)};

const col=(x,y,z,h,r=.17,fes=1)=>{box(x,y,z,r*2.9,.12,r*2.9,K.cr);cyl(x,y+.12,z,r*1.3,.09,K.cr,r*1.15,14,0);
 const g=new T.CylinderGeometry(r*.84,r,h-.56,14,1,true);pone(at(g,x,y+.21+(h-.56)/2,z),'fuste');
 if(fes){cyl(x,y+.21,z,r*1.12,h*.26,K.cr,r*1.1,14);cyl(x,y+.21+h*.26,z,r*1.24,.07,K.cr);for(let i=-1;i<2;i++)sph(x+i*r*.62,y+.21+h*.2-(i?0:.09),z+r*(i?.92:1.12),r*.3,K.cr,[1,1.5,.7],8);sph(x,y+.21+h*.07,z+r*1.1,r*.25,K.cr,[.7,2,.6],8)}
 cyl(x,y+h-.35,z,r*.98,.06,K.cr,r*1.02,14,0);for(const s of[-1,1]){const v=new T.CylinderGeometry(r*.46,r*.46,r*2.1,10);v.rotateX(Math.PI/2);put(at(v,x+s*r*.98,y+h-.2,z),K.cr)}box(x,y+h-.12,z,r*2.9,.12,r*2.7,K.cr)};
const mods=(a,b,y,z,p=.44)=>{const n=Math.max(1,Math.round((b-a)/p));for(let i=0;i<n;i++){const x=a+(b-a)*(i+.5)/n;box(x,y,z+.16,.15,.17,.36,K.cr,0);box(x,y-.07,z+.08,.12,.09,.18,K.cr,0)}};
const vArco=(x,y,z,w,h,reja)=>{ext(arco(w,h),.02,x,y,z-.02,reja===2?K.ne:K.vi);ext(marco(w,h,.13),.16,x,y,z-.02,K.cr);box(x,y+h+.02,z+.08,.22,.3,.26,K.cr);sph(x,y+h+.16,z+.23,.09,K.cr,[1,1.3,.7],8);const c=reja?(reja===2?0xa98c5a:K.he):K.cr,n=reja?6:2,top=y+h-w/2;
 for(let i=1;i<n;i++)box(x-w/2+w*i/n,y,z+.03,.04,h-w/2,.04,c,0);box(x,top-.04,z+.03,w,.07,.05,c,0);if(!reja)box(x,y+(h-w/2)*.45,z+.03,w,.05,.05,c,0);
 const k=reja?5:3;for(let i=1;i<k+1;i++){const g=new T.BoxGeometry(.04,w/2,.04);g.translate(0,w/4,0);g.rotateZ((i-(k+1)/2)*Math.PI/(k+1));put(at(g,x,top,z+.03),c,0)}
 if(reja===2){for(const r of[.28,.6,.95]){const t=new T.TorusGeometry(w/2*r,.022,5,18,Math.PI);put(at(t,x,top,z+.05),c,0)}for(const s of[-1,1]){for(const[q,u]of[[.42,.75],[.42,1.75],[.2,1.25]]){const t=new T.TorusGeometry(.17,.02,5,16);put(at(t,x+s*q,y+u,z+.05),c,0)}}box(x,y+2.15,z+.04,w,.06,.05,c,0);for(const s of[-1,1])box(x+s*w*.17,y,z+.04,.06,h-w/2,.06,c,0)}
 else if(reja){for(let j=1;j<5;j++)box(x,y+(h-w/2)*j/5,z+.03,w,.03,.04,c,0)}};
const vRec=(x,y,z,w,h,fr=1)=>{box(x,y,z,w,h,.05,K.vi);for(const q of[-1,1])box(x+q*(w/2+.06),y,z+.05,.12,h,.14,K.cr);box(x,y+h*.52,z+.05,w,.07,.06,K.cr,0);box(x,y+h*.76,z+.04,w,.04,.05,K.cr,0);box(x,y,z+.07,w+.24,.1,.2,K.cr);if(fr){box(x,y+h,z+.08,w+.3,.15,.22,K.cr);ext(forma([-w/2-.24,0],[w/2+.24,0],[0,.34]),.2,x,y+h+.15,z-.02,K.cr);for(const q of[-1,1])box(x+q*(w/2+.12),y+h-.32,z+.1,.13,.32,.16,K.cr,0)}};
const urna=(x,y,z)=>{box(x,y,z,.34,.1,.34,K.cr);cyl(x,y+.1,z,.1,.12,K.cr,.14,10,0);sph(x,y+.42,z,.25,K.cr,[1,.8,1]);cyl(x,y+.58,z,.15,.12,K.cr,.21,12);for(const s of[-1,1]){const t=new T.TorusGeometry(.15,.035,6,12,Math.PI*1.2);t.rotateZ(s>0?-Math.PI*.6:Math.PI*.4);put(at(t,x+s*.28,y+.5,z),K.cr,0)}};
const bolon=(x,y,z,r=.17)=>{box(x,y,z,.26,.1,.26,K.cr);cyl(x,y+.1,z,.06,.08,K.cr,.06,8,0);sph(x,y+.18+r,z,r,K.cr)};
const cresta=(x,y,z,w,h)=>{for(let i=-3;i<4;i++){const g=new T.SphereGeometry(1,10,7),l=h*(1-.13*Math.abs(i));g.scale(w*.085,l*.5,.07);g.translate(0,l*.5,0);g.rotateZ(-i*.36);put(at(g,x,y,z),K.cr)}sph(x,y+.08,z+.05,h*.15,K.cr);for(const s of[-1,1]){const t=new T.TorusGeometry(h*.16,.05,6,14);put(at(t,x+s*w*.38,y+h*.17,z),K.cr,0)}};

const Y={z1:1.25,v1:2.05,c1:2.0,e1:4.5,p2:5.25,v2:6,e2:8.55,k2:9.05,a:9.4,t:10.1};
const entabl1=(a,b,z=0,fr=1)=>{const x=(a+b)/2,w=b-a;box(x,Y.e1,z+.04,w,.1,.14,K.cr);if(fr)rel('vid',x,Y.e1+.1,z+.012,w,.26,Math.max(1,Math.round(w/2.1)));box(x,Y.e1+.36,z+.05,w,.1,.18,K.cr);box(x,Y.e1+.46,z+.12,w,.13,.42,K.cr);box(x,Y.e1+.59,z+.2,w,.12,.62,K.cr)};
const entabl2=(a,b,z=0,m=1)=>{const x=(a+b)/2,w=b-a;box(x,Y.e2,z+.04,w,.12,.16,K.cr);box(x,Y.e2+.3,z+.05,w,.08,.18,K.cr);if(m)mods(a,b,Y.e2+.42,z);box(x,Y.k2,z+.2,w,.14,.72,K.cr);box(x,Y.k2+.14,z+.26,w,.14,.88,K.cr)};
const zocalo=(a,b,z=0)=>{const x=(a+b)/2,w=b-a;box(x,0,z+.08,w,.5,.26,K.os);box(x,.5,z+.04,w,.66,.16,K.oc2);box(x,Y.z1-.09,z+.08,w,.12,.24,K.cr)};
const pedestal=(x,z=0,w=.56)=>{box(x,0,z+.14,w+.08,.52,.5,K.os);box(x,.52,z+.12,w,Y.c1-.52,.44,K.oc);box(x,Y.c1-.1,z+.12,w+.08,.1,.52,K.cr);box(x,Y.e1,z+.14,w*.86,.46,.42,K.cr);box(x,Y.e1+.46,z+.2,w,.25,.72,K.cr);box(x,Y.p2-.04,z+.12,w*.94,.64,.44,K.oc);box(x,Y.p2+.58,z+.12,w,.09,.5,K.cr);box(x,Y.e2,z+.13,w*.9,.42,.42,K.cr);box(x,Y.k2,z+.24,w,.28,.94,K.cr)};
// un tramo de ventanas entre ejes de columnas
const tramo=(xs,cs,o={})=>{const a=o.a??cs[0],b=o.b??cs[cs.length-1];zocalo(a,b);entabl1(a,b);entabl2(a,b);
 xs.forEach((x,i)=>{if(o.puerta===x){ext(arco(1.15,3.6),.02,x,.75,-.02,0x6e4f2c);ext(marco(1.15,3.6,.13),.18,x,.75,-.02,K.cr);box(x,3.72,.04,1.15,.08,.08,K.cr);for(const q of[-1,1])for(const y of[1,2.35])box(x+q*.28,y,.02,.42,1.15,.05,0x86643a);for(let k=0;k<4;k++)box(x,k*.19,.5+(3-k)*.3,1.7,.19,.8,K.ac)}
  else{vArco(x,Y.v1,.05,1.12,2.28,o.reja);panel('palmeta',x,Y.z1+.08,.1,1.2,.56)}
  vRec(x,Y.v2,.05,.92,1.72);panel('palmeta',x,Y.p2+.06,.1,1.16,.56)});
 cs.forEach((x,i)=>{pedestal(x);col(x,Y.c1,.24,Y.e1-Y.c1,.165);col(x,Y.p2+.67,.24,Y.e2-Y.p2-.67,.15,0);box(x,Y.a,.12,.42,.74,.46,K.oc);box(x,Y.t+.02,.12,.5,.1,.54,K.cr);((i+(o.par||0))%2?bolon:urna)(x,Y.t+.12,.12)});
 for(let i=0;i<cs.length-1;i++){const p=cs[i]+.2,q=cs[i+1]-.2;box((p+q)/2,Y.a,.1,q-p,.7,.16,K.cr);rel('antep',(p+q)/2,Y.a+.1,.19,q-p,.44,Math.max(1,Math.round((q-p)/.75)));box((p+q)/2,Y.t-.08,.1,q-p,.12,.3,K.cr)}};

/* ---------- alas ---------- */
const pabellon=x=>en(x,0,.3,0,()=>{box(0,0,-.35,3.9,Y.a,.7,K.oc);zocalo(-1.95,1.95);entabl1(-1.95,1.95);entabl2(-1.95,1.95);
 for(const q of[-.94,.94]){vArco(q,Y.v1,.05,1.12,2.28);panel('palmeta',q,Y.z1+.08,.1,1.2,.56)}for(const q of[-1.75,0,1.75])col(q,Y.c1,.26,Y.e1-Y.c1,.16);
 vRec(0,Y.p2+.4,.05,.98,2.5,0);for(const q of[-1.03,1.03]){vRec(q,Y.v2+.1,.05,.56,1.45,0);panel('palmeta',q,7.75,.08,.66,.42)}for(const q of[-1.75,-.66,.66,1.75])col(q,Y.p2+.67,.22,Y.e2-Y.p2-.67,.13,0);
 // balcón curvo
 {const g=new T.CylinderGeometry(1.95,1.8,.2,24,1,false,-Math.PI/2,Math.PI);g.scale(1,1,.5);put(at(g,0,Y.p2,.1),K.cr);for(let i=0;i<=18;i++){const a=Math.PI*i/18,bx=Math.cos(a)*1.82,bz=.1+Math.sin(a)*.88;cyl(bx,Y.p2+.1,bz,.055,.24,K.cr,.075,7,0);cyl(bx,Y.p2+.34,bz,.075,.24,K.cr,.045,7,0)}const h=new T.TorusGeometry(1.84,.075,6,26,Math.PI);h.rotateX(Math.PI/2);h.scale(1,1,.485);put(at(h,0,Y.p2+.64,.1),K.cr);for(const q of[-1.2,0,1.2]){box(q,Y.p2-.45,.3+(q?.1:.35),.2,.36,q?.5:.8,K.cr)}}
 // remate con arco y palmeta
 box(0,Y.a,-.1,4.2,1.35,.5,K.oc);box(0,Y.a+1.35,-.06,4.4,.14,.7,K.cr);box(0,Y.a+1.49,-.1,2.1,.62,.44,K.oc);box(0,Y.a+2.11,-.06,2.3,.13,.6,K.cr);cresta(0,Y.a+2.24,-.05,1.35,.85);for(const s of[-1,1]){box(s*1.95,Y.a,.05,.34,1.35,.6,K.oc2);sph(s*1.6,Y.a+1.62,0,.16,K.cr);const t=new T.TorusGeometry(.2,.055,6,14);put(at(t,s*1.3,Y.a+1.66,.05),K.cr,0)}
 ext(media(1.4,1.72),.62,0,Y.k2-.05,-.05,K.cr,1,22);ext(media(0,1.4),.05,0,Y.k2-.05,.16,K.oc,0,22);rel('semi',0,Y.k2-.02,.215,2.72,1.36);mods(-1.3,1.3,Y.e2+.42,.3,.44)});
const ala=s=>{const c=[8.2,10.1,12,13.85,15.7],w=[9.15,11.05,12.93,14.78],c2=[19.5,21.38,23.26,25.14,27.02],w2=[20.44,22.32,24.2,26.08];const e=v=>s>0?v:v.map(q=>-q).reverse();
 box(s*18,0,-4,20.8,Y.a,8,K.oc);tramo(e(w),e(c),{puerta:s*11.05,a:s>0?7.6:-15.7,b:s>0?15.7:-7.6,par:s>0?0:0});tramo(e(w2),e(c2),{a:s>0?19.5:-28.4,b:s>0?28.4:-19.5,par:1});pabellon(s*17.6);
 box(s*27.8,Y.a,.1,1.2,.7,.16,K.cr);rel('antep',s*27.8,Y.a+.1,.19,1.2,.44,2)};
ala(1);ala(-1);

/* ---------- torres ---------- */
const caraTorre=(inf)=>{const w=5.2;zocalo(-w/2,w/2);entabl1(-w/2,w/2);box(0,Y.e2,.04,w,.12,.16,K.cr);
 // piso bajo: ventana doble con reja y globo alado
 for(const s of[-1,1]){box(s*.42,1.95,.04,.72,1.42,.05,K.vi);for(let i=1;i<4;i++)box(s*.42-.36+i*.18,1.95,.09,.03,1.42,.03,K.he,0);for(let j=1;j<4;j++)box(s*.42,1.95+j*.35,.09,.72,.03,.03,K.he,0);box(s*.86,1.95,.09,.16,1.5,.18,K.cr);sph(s*1.02,2.6,.14,.13,K.cr,[.8,1.7,.8],8)}box(0,1.95,.07,.12,1.42,.12,K.cr);box(0,1.86,.1,2.05,.1,.26,K.cr);
 box(0,3.37,.08,2.05,.14,.2,K.cr);box(0,3.51,.04,1.9,.55,.1,K.cr);disco(0,3.86,.02,.55,.14,K.cr);rel('globo',0,3.31,.175,1.62,1.08);
 for(const q of[-.62,.62])panel('palmeta',q,Y.z1+.06,.1,1.05,.52);
 // piso alto: ventana triple y medallón
 vRec(0,Y.v2,.05,.76,1.75,0);for(const s of[-1,1]){vRec(s*.83,Y.v2,.05,.5,1.35,0);panel('palmeta',s*.83,7.42,.08,.56,.42)}panel('palmeta',0,7.84,.09,.86,.34);panel('palmeta',0,Y.p2+.06,.1,.98,.56);for(const s of[-1,1])panel('palmeta',s*.9,Y.p2+.06,.1,.64,.56);
 for(const s of[-1,1]){for(const q of[1.42,1.9]){col(s*q,Y.c1,.3,Y.e1-Y.c1,.175);col(s*q,Y.p2+.67,.28,Y.e2-Y.p2-.67,.155,0)}
  box(s*2.46,0,.14,.66,.56,.72,K.os);box(s*2.44,.56,.12,.6,Y.e1-.5,.5,K.oc);box(s*2.44,Y.e1,.13,.6,.75,.6,K.cr);box(s*2.44,Y.p2,.12,.58,Y.e2-Y.p2,.46,K.oc);box(s*2.44,Y.e2,.13,.6,.42,.54,K.cr);const x=s*1.66;box(x,0,.2,1.16,.55,.6,K.os);box(x,.55,.17,1.02,Y.c1-.55,.56,K.oc);box(x,Y.c1-.1,.2,1.08,.1,.64,K.cr);box(x,Y.e1,.17,1.0,.46,.56,K.cr);box(x+s*.3,Y.e1+.46,.26,1.75,.13,.8,K.cr);box(x+s*.34,Y.e1+.59,.32,1.9,.12,.98,K.cr);box(x,Y.p2-.04,.16,1.02,.64,.54,K.oc);box(x+s*.28,Y.p2+.58,.18,1.6,.09,.6,K.cr);
  box(x,Y.e2,.17,1.0,.42,.54,K.cr);mods(x-.5,x+.5,Y.e2+.42,.4,.4);box(x+s*.36,Y.k2,.34,1.86,.14,1.0,K.cr);box(x+s*.4,Y.k2+.14,.38,2.0,.14,1.14,K.cr);
  box(x+s*.3,Y.a,.2,1.6,.22,.5,K.oc);for(let i=-1;i<2;i++)cresta(x+s*.3+i*.52,Y.a+.2,.42,.5,.5)}
 // arco alto
 box(0,Y.e2,-.1,2.7,1.95,.3,K.oc);ext(media(1.12,1.42),.72,0,Y.k2,-.05,K.cr,1,24);ext(media(1.42,1.52),.86,0,Y.k2,-.05,K.cr,1,24);for(let i=0;i<5;i++){const a=Math.PI*(i+.5)/5,g=new T.BoxGeometry(.18,.2,.4);g.rotateZ(a-Math.PI/2);put(at(g,Math.cos(a)*1.0,Y.k2+Math.sin(a)*1.0,.3),K.cr)}
 disco(0,Y.k2+.02,.05,.62,.1,K.cr);rel('perfil',0,Y.k2-.8,.17,1.64,1.64);
 // frontón escalonado con palmeta
 ext(forma([-2.1,0],[2.1,0],[1.35,.62],[1.35,.95],[.72,1.2],[.72,1.42],[-.72,1.42],[-.72,1.2],[-1.35,.95],[-1.35,.62]),.45,0,Y.t-.25,-.35,K.oc);box(0,Y.t+1.17,-.1,1.6,.12,.6,K.cr);for(const s of[-1,1]){box(s*1.05,Y.t+.68,-.08,.62,.1,.56,K.cr);const t=new T.TorusGeometry(.17,.05,6,14);put(at(t,s*1.06,Y.t+.98,0),K.cr,0);const u=new T.TorusGeometry(.19,.05,6,14);put(at(u,s*1.72,Y.t+.42,.05),K.cr,0)}cresta(0,Y.t+1.29,-.05,1.4,.9)};
const torre=cx=>en(cx,0,-.6,0,()=>{const w=5.2,h=w/2;box(0,0,0,w,Y.t,w,K.oc);for(const r of[0,1,-1,2])if(r!==2)en(Math.sin(r*Math.PI/2)*h,0,Math.cos(r*Math.PI/2)*h,r*Math.PI/2,()=>caraTorre());
 // techo inclinado, mirador y antepecho
 const cuad=(y0,y1,a,b,c)=>{const g=new T.CylinderGeometry(b*Math.SQRT1_2,a*Math.SQRT1_2,y1-y0,4,1,false,Math.PI/4);put(at(g,0,(y0+y1)/2,0),c)};
 cuad(Y.t-.1,11.4,5.2,4.1,K.oc);cuad(11.4,12.75,4.1,3.25,K.oc);
 for(const a of[-1,1])for(const b of[-1,1]){palo([a*2.58,Y.t,b*2.58],[a*2.05,11.4,b*2.05],.13,K.cr);palo([a*2.05,11.4,b*2.05],[a*1.63,12.75,b*1.63],.13,K.cr)}
 box(0,12.72,0,3.5,.14,3.5,K.cr);box(0,12.86,0,2.9,.42,2.9,K.ne);for(const a of[-1,1])for(const b of[-1,1])box(a*1.36,12.86,b*1.36,.42,.42,.42,K.cr);for(const a of[-1,1]){box(a*1.46,12.86,0,.16,.42,.4,K.cr);box(0,12.86,a*1.46,.4,.42,.16,K.cr)}
 box(0,13.28,0,4,.13,4,K.cr);box(0,13.41,0,4.2,.12,4.2,K.cr);box(0,13.53,0,3.2,.78,3.2,K.oc);box(0,14.31,0,3.44,.13,3.44,K.cr);
 for(let r=0;r<4;r++)en(0,0,0,r*Math.PI/2,()=>{for(const q of[-.78,.78])panel('palmeta',q,13.66,1.6,1.3,.54);sph(1.55,14.62,1.55,.2,K.cr,[1,1.1,1]);cresta(0,14.44,1.55,.7,.4)});
 cyl(.6,14.4,.4,.025,2.2,K.ne,.012,5,0)});
const TX0=31;torre(TX0);torre(-TX0);

/* ---------- costados: nueve ventanas hacia la calle ---------- */
for(const s of[-1,1]){const n=9,p=1.92,z0=-3.35;box(s*29.2,0,z0-n*p/2-.2,8.6,Y.a,n*p+.8,K.oc);en(s*(TX0+2.5),0,z0-n*p/2,s*Math.PI/2,()=>{const c=[...Array(n+1)].map((_,i)=>(i-n/2)*p),w=[...Array(n)].map((_,i)=>(i-(n-1)/2)*p);tramo(w,c,{reja:1,a:-n*p/2-.2,b:n*p/2+.2})});
 en(s*(TX0+2.5)-s*2,0,z0-n*p-.6,Math.PI,()=>{box(0,Y.k2,.1,4,.3,.4,K.cr);vRec(.2,Y.v2,.05,1,1.7,0)})}
box(0,Y.a,-4.2,56,.12,7.4,K.os,0);

/* ---------- torreones redondos ---------- */
for(const s of[-1,1])en(s*6.3,0,-.9,0,()=>{const r=1.6,an=(x,y,h,e,c=K.cr,ln=1)=>put(at(new T.CylinderGeometry(r+e,r+e,h,32),0,y+h/2,0),c,ln);cyl(0,0,0,r,Y.t,K.oc,r,32);an(0,0,.5,.14,K.os);an(0,Y.z1-.09,.12,.1);an(0,Y.e1,.1,.08);an(0,Y.e1+.36,.1,.1);an(0,Y.e1+.46,.13,.3);an(0,Y.e1+.59,.12,.42);an(0,Y.p2+.58,.09,.12);an(0,Y.e2,.12,.08);an(0,Y.e2+.3,.08,.1);an(0,Y.k2,.14,.46);an(0,Y.k2+.14,.14,.54);an(0,Y.a+.5,.14,.1);
 for(let i=0;i<14;i++){const a=(i-6.5)*.23;en(Math.sin(a)*r,0,Math.cos(a)*r,a,()=>{box(0,Y.e2+.42,.16,.15,.17,.36,K.cr,0)})}
 for(const a of[-1.12,-.46,.46,1.12])en(Math.sin(a)*r,0,Math.cos(a)*r,a,()=>{box(0,.5,.06,.46,Y.c1-.5,.3,K.oc);box(0,Y.c1-.1,.1,.52,.1,.4,K.cr);col(0,Y.c1,.13,Y.e1-Y.c1,.15);box(0,Y.e1,.1,.44,.46,.34,K.cr);box(0,Y.p2,.08,.44,.58,.3,K.oc);col(0,Y.p2+.67,.13,Y.e2-Y.p2-.67,.14,0);box(0,Y.e2,.1,.42,.42,.34,K.cr)});
 en(0,0,r,0,()=>{vArco(0,Y.v1+.1,.02,.62,1.9);panel('palmeta',0,Y.z1+.1,.08,.78,.5);vRec(0,Y.v2,.02,.6,1.95,0);box(0,Y.v2+1.95,.06,.78,.12,.2,K.cr);panel('palmeta',0,Y.p2+.04,.08,.76,.5);
  // luneta con roseta
  box(0,Y.a,-.12,2.7,.75,.5,K.oc);ext(media(0,1.36),.42,0,Y.t+.02,-.36,K.oc,1,26);ext(media(1.02,1.42),.6,0,Y.t+.02,-.36,K.cr,1,26);box(0,Y.t-.06,-.05,2.95,.13,.66,K.cr);disco(0,Y.t+.42,.02,.66,.12,K.cr);rel('roseta',0,Y.t-.2,.155,1.24,1.24);for(let i=0;i<9;i++){const a=Math.PI*(i+.5)/9;sph(Math.cos(a)*1.22,Y.t+.02+Math.sin(a)*1.22,.27,.1,K.cr,0,8)}cresta(0,Y.t+1.36,-.1,.7,.42)});
 {const d=new T.SphereGeometry(r+.02,32,12,0,Math.PI*2,0,Math.PI/2);d.scale(1,.98,1);put(at(d,0,Y.a+.62,0),K.oc,0)}
 for(let i=0;i<12;i++){const t=new T.TorusGeometry(r+.03,.035,5,14,Math.PI/2);t.scale(1,.98,1);t.rotateY(i*Math.PI/6);put(at(t,0,Y.a+.62,0),K.cr,0)}
 cyl(0,Y.t+.85,0,.22,.2,K.cr,.14);cyl(0,Y.t+1,0,.025,1.7,K.ne,.012,6,0);sph(0,Y.t+1.75,0,.09,K.ne);for(const y of[1.25,1.95])for(let i=0;i<4;i++)en(0,Y.t+y,0,i*Math.PI/2,()=>{const t=new T.TorusGeometry(.13,.016,5,12);put(at(t,.15,0,0),K.ne,0)})});

/* ---------- cuerpo central ---------- */
en(0,0,1,0,()=>{const W=4.75;box(0,0,-4,W*2,10.35,8,K.oc);
 // paños que unen con los torreones; ahí va el Escudo Azul
 for(const s of[-1,1]){box(s*5.02,0,-.9,.62,Y.a,1.6,K.oc);box(s*5.02,0,-.06,.66,.5,.2,K.os)}rel('azul',-5.02,2.45,-.08,.4,.48);box(-5.02,2.42,-.1,.46,.54,.03,K.bl);
 box(0,0,.1,W*2+.1,.75,.3,K.os);
 for(const q of[-2.9,0,2.9])vArco(q,.76,.04,1.76,3.42,2);
 for(const q of[-4.35,-1.74,-1.16,1.16,1.74,4.35]){box(q,.75,.2,.5,.5,.44,K.oc2);col(q,1.25,.24,Y.e1-1.25,.16)}
 for(let i=0;i<5;i++)box(0,i*.15,.5+(4-i)*.36,9.6,.15,1.1,K.ac);
 // baranda de la rampa
 for(let i=0;i<8;i++)cyl(-5.6-i*.72,0,2.5,.03,1.05,K.gr2,.03,6,0);box(-8.1,1.03,2.5,5.3,.05,.05,K.gr2,0);box(-8.1,.55,2.5,5.3,.04,.04,K.gr2,0);
 entabl1(-W,W,0,0);box(0,Y.e1+.71,.4,9.3,.12,.95,K.cr);mods(-4.6,4.6,Y.e1+.3,.12,.5);
 // balcón calado
 box(0,Y.p2+.05,.72,9.2,.74,.14,K.cr);rel('calado',0,Y.p2+.1,.795,9.16,.62,8);box(0,Y.p2+.79,.72,9.4,.13,.3,K.cr);for(const s of[-1,1])box(s*4.6,Y.p2+.05,.4,.24,.86,.8,K.cr);
 // ventanal: cinco paños
 const A=x=>4.35+Math.sqrt(6.25*6.25-x*x),y0=6.1;
 for(let i=-2;i<3;i++){const x=i*1.25,k=Math.abs(i),tv=[9,8.62,8.1][k],w=.98,hs=[1.2,1.16,1.06][k];box(x,y0,.04,w,tv-y0,.05,i%2?K.vi:K.cr);if(!(i%2)){for(const q of[-.24,.24]){box(x+q,y0+.1,.075,.36,.62,.04,K.oc);box(x+q,y0+.82,.075,.36,.5,.04,K.oc)}box(x,y0+1.45,.05,w,tv-y0-1.45,.06,K.vi)}box(x,y0+1.42,.09,w,.08,.08,K.cr,0);box(x,tv-.06,.09,w,.1,.14,K.cr);panel('roleo',x,tv+.06,.06,w,hs);
  ext(forma([-.49,0],[.49,0],[.49,A(x+.49)-tv-hs-.1],[-.49,A(x-.49)-tv-hs-.1]),.04,x,tv+hs+.08,.02,K.oc2)}
 for(let i=0;i<6;i++){const x=(i-2.5)*1.25;ext(forma([-.135,0],[.135,0],[.135,A(x+.135)-y0+.05],[-.135,A(x-.135)-y0+.05]),.2,x,y0,.02,K.cr);sph(x,y0+2,.24,.09,K.cr,[1,1.8,.7],8)}
 for(const s of[-1,1]){rel('voluta',s*3.85,y0+.02,.05,1.05,2.55,1,s)}
 // arco con el rótulo
 {const s=new T.Shape(),a=.7;s.absarc(0,0,7.2,Math.PI/2-a,Math.PI/2+a);s.absarc(0,0,6.25,Math.PI/2+a,Math.PI/2-a,true);s.closePath();ext(s,.4,0,4.35,-.02,K.cr,1,40);const n=48,p=[],u=[],id=[];for(let i=0;i<=n;i++){const t=i/n,q=Math.PI/2+a*.985-2*a*.985*t;for(const[r,v]of[[6.29,0],[7.16,1]]){p.push(Math.cos(q)*r,4.35+Math.sin(q)*r,.39);u.push(t,v)}if(i<n){const k=i*2;id.push(k,k+2,k+1,k+1,k+2,k+3)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(id);g.computeVertexNormals();pone(g,'rotulo');
  const o=new T.Shape();o.absarc(0,0,7.42,Math.PI/2-a,Math.PI/2+a);o.absarc(0,0,7.2,Math.PI/2+a,Math.PI/2-a,true);o.closePath();ext(o,.62,0,4.35,-.02,K.cr,1,40)}
 // escudo con las dos figuras aladas
 {const s=new T.Shape();s.moveTo(0,-.55);s.quadraticCurveTo(-.5,-.42,-.78,.1);s.bezierCurveTo(-1.35,.7,-1.05,1.6,-.98,2.0);s.quadraticCurveTo(-.5,2.55,0,2.55);s.quadraticCurveTo(.5,2.55,.98,2.0);s.bezierCurveTo(1.05,1.6,1.35,.7,.78,.1);s.quadraticCurveTo(.5,-.42,0,-.55);ext(s,.5,0,10.45,.18,K.cr,1,12);{const g=new T.CylinderGeometry(.86,.86,.12,32);g.rotateX(Math.PI/2);g.scale(1,.94,1);put(at(g,0,11.45,.72),K.cr)}rel('escudo',0,10.72,.79,1.5,1.46);
  for(let i=-3;i<4;i++){const g=new T.SphereGeometry(1,8,6);g.scale(.14,.36,.1);g.translate(0,.36,0);g.rotateZ(-i*.34);put(at(g,0,12.25,.62),K.cr)}
  {const n=16,p=[],u=[],id=[];for(let i=0;i<=n;i++){const t=i/n,q=Math.PI*(.72-.44*t);for(const[r,v]of[[1.9,0],[2.24,1]]){p.push(Math.cos(q)*r,11.02+Math.sin(q)*r,.86);u.push(t,v)}if(i<n){const k=i*2;id.push(k,k+2,k+1,k+1,k+2,k+3)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(id);g.computeVertexNormals();pone(g,'cinta');const s=new T.Shape();s.absarc(0,0,2.27,Math.PI*.27,Math.PI*.73);s.absarc(0,0,1.87,Math.PI*.73,Math.PI*.27,true);s.closePath();ext(s,.2,0,11.02,.64,K.cr)}
  for(const d of[-1,1]){const x=d*1.42,z=.72,c=K.cr;sph(x,12.05,z-.05,.3,c,[1.05,.8,.9]);sph(x,12.42,z,.25,c,[.95,1.35,.8]);sph(x-d*.03,12.93,z+.05,.19,c,[1,1.1,1]);for(let i=0;i<7;i++){const a=i*.62-.4;sph(x-d*.03+Math.cos(a)*.16,12.99+Math.abs(Math.sin(a))*.13,z-.02+Math.sin(a)*.07,.085,c,0,7)}
   palo([x+d*.1,12,z+.12],[x-d*.12,11.72,z+.42],.115,c,.1);palo([x-d*.12,11.72,z+.42],[x-d*.06,11.25,z+.34],.09,c,.07);palo([x-d*.12,12,z+.1],[x-d*.38,11.86,z+.34],.115,c,.1);palo([x-d*.38,11.86,z+.34],[x-d*.42,11.42,z+.28],.09,c,.07);palo([x-d*.2,12.62,z+.06],[x-d*.42,12.32,z+.26],.075,c,.06);palo([x-d*.42,12.32,z+.26],[x-d*.18,12.18,z+.38],.06,c,.055);palo([x+d*.2,12.62,z+.06],[x+d*.34,12.25,z+.18],.075,c,.06);
   for(let k=0;k<2;k++)for(let i=0;i<5;i++){const g=new T.SphereGeometry(1,9,6),l=(.44-.045*i)*(k?.62:1);g.scale(l,.085,.05);g.translate(l*.95,0,0);g.rotateZ(1.25-i*.27);if(d<0)g.rotateY(Math.PI);put(at(g,x+d*.14,12.5-i*.03,z-.16+k*.05),c)}
   const t=new T.TorusGeometry(.2,.07,7,16);put(at(t,d*2.0,11.72,.6),c,0)}
  for(const d of[-1,1])ext(forma([0,0],[1.5*d,-.42],[1.5*d,-.62],[0,-.22]),.3,d*1.5,12,.3,K.cr)}
 // techo, molduras y mirador
 {const s=forma([-4.75,0],[4.75,0],[3.5,3.5],[-3.5,3.5]);ext(s,5.4,0,10.3,-5.8,K.oc)}for(const s of[-1,1]){box(s*3.35,11.35,-.28,1.7,.34,.3,K.cr);rel('vid',s*3.35,11.38,-.12,1.6,.28,1);box(s*2.95,12.1,-.28,1.2,.34,.3,K.cr);rel('vid',s*2.95,12.13,-.12,1.1,.28,1)}
 box(0,13.72,-3.1,7.6,.16,6,K.cr);box(0,13.88,-3.1,7.9,.14,6.3,K.cr);box(0,14.02,-3.1,6.7,.85,5.2,K.oc);box(0,14.87,-3.1,6.95,.14,5.5,K.cr);for(const q of[-2.45,-.82,.82,2.45])panel('palmeta',q,14.14,-.48,1.36,.58);for(const q of[-3.2,-1.63,0,1.63,3.2]){box(q,14.02,-.48,.24,.85,.14,K.cr);sph(q,15.14,-.55,.17,K.cr,[1,1.1,1],10)}
 for(const s of[-1,1]){box(s*4.6,10.35,-.1,.5,.35,.6,K.cr);bolon(s*4.6,10.7,-.1,.2)}
 cyl(-2.7,15,-2,.03,2.6,K.ne,.015,5,0);cyl(.8,15,-2,.03,3.1,K.ne,.015,5,0)});

/* ---------- placas de la esquina izquierda ---------- */
rel('plaza',-33.44,3.72,2.39,.6,.42);rel('placa',-33.44,2.15,2.39,.54,.76);
/* ---------- monumento a Mora, en el eje de la entrada ---------- */
const MZ=17;en(0,0,MZ,0,()=>{const g=K.gr,b=K.br;box(0,.1,0,4.8,.22,4.8,g);{const c=(y0,y1,a,d)=>put(at(new T.CylinderGeometry(d*Math.SQRT1_2,a*Math.SQRT1_2,y1-y0,4,1,false,Math.PI/4),0,(y0+y1)/2,0),g);c(.32,.7,4.5,3.5);c(.7,1.8,3.4,3.2)}
 for(const r of[0,1,2,3])en(0,0,0,r*Math.PI/2,()=>{box(0,.3,1.5,.7,1.5,.6,K.gr2);box(0,1.8,.95,.5,.6,.5,g);for(const s of[-1,1]){cyl(s*.62,3.7,.62,.1,1.02,g,.1,10)}});
 box(0,1.8,0,1.62,1.95,1.62,g);box(0,3.75,0,1.36,1,1.36,g);box(0,4.72,0,1.62,.14,1.62,g);box(0,4.86,0,1.2,.16,1.2,b);
 for(const[x,z]of[[-.5,.5],[.5,.5],[.5,-.5],[-.5,-.5],[0,.55],[0,-.55]])sph(x,4.98,z,.14,b,[1.2,.8,1],8);
 // Mora mira hacia Correos (−z)
 en(0,5,0,Math.PI,()=>{for(const s of[-1,1]){palo([s*.15,1.42,0],[s*.17,.72,s*.05],.15,b,.12);palo([s*.17,.72,s*.05],[s*.18,.12,s*.08],.115,b,.09);sph(s*.18,.07,s*.08+.08,.12,b,[.8,.6,1.6],8)}
  put(at(new T.CylinderGeometry(.27,.47,1.45,12,1),0,1.35,-.04,[1,1,.72]),K.br2);sph(0,2.12,0,.33,b,[1.05,.75,.72]);cyl(0,2.28,.02,.1,.2,b,.1);sph(0,2.62,.02,.2,b,[.88,1.18,1]);sph(0,2.72,-.03,.2,K.br2,[.95,.8,1]);palo([.32,2.12,0],[.62,1.72,.18],.1,b,.09);palo([.62,1.72,.18],[1.02,1.6,.44],.085,b,.065);sph(1.1,1.58,.49,.085,b,[1.4,.6,1],8);palo([-.32,2.12,0],[-.42,1.66,.02],.1,b,.09);palo([-.42,1.66,.02],[-.34,1.24,.16],.085,b,.07);for(const s of[-1,1])ext(forma([0,0],[s*.16,.5],[s*.02,.62]),.05,s*.02,1.62,.24,K.br2)});
 const persona=(x,z,h,pos={})=>en(x,1.8,z,pos.ry||0,()=>{const k=h/1.8;mueve(new T.Matrix4().makeScale(k,k,k),()=>{if(pos.tunica){put(at(new T.CylinderGeometry(.2,.42,1.15,12),0,.58,0),b);for(let i=0;i<7;i++)palo([(i-3)*.06,1.1,.18],[(i-3)*.12,.04,.4],.03,K.br2)}else for(const s of[-1,1]){palo([s*.11,.95,0],[s*.14,.5,s*.09],.105,b,.085);palo([s*.14,.5,s*.09],[s*.15,.05,s*.03],.08,b,.055);sph(s*.15,.04,s*.03+.07,.07,b,[.8,.6,1.7],8)}
   sph(0,1.25,0,.23,b,[.95,1.35,.68]);sph(0,.98,0,.18,b,[1,.8,.8]);cyl(0,1.48,0,.06,.12,b);sph(0,1.7,.01,.13,b,[.88,1.12,1]);sph(0,1.76,-.02,.13,K.br2,[1,.8,1]);for(const[s,e,m]of pos.br||[]){palo([s*.22,1.42,0],e,.065,b,.055);palo(e,m,.055,b,.042)}pos.mas?.(palo,b)})});
 // frente: joven alado con antorcha
 persona(0,-1.35,2.1,{ry:Math.PI,br:[[1,[.36,1.68,.06],[.08,1.98,.14]],[-1,[-.36,1.66,.06],[.0,1.94,.14]]],mas:()=>{palo([.04,1.85,.15],[.04,2.3,.12],.035,b);sph(.04,2.4,.12,.09,b,[.8,1.5,.8],8);for(const d of[-1,1])for(let i=0;i<6;i++){const g=new T.SphereGeometry(1,10,6),l=.3+.045*i;g.scale(l,.1,.05);g.translate(l*.85,0,0);g.rotateZ(.75-i*.36);if(d<0)g.rotateY(Math.PI);put(at(g,d*(.1+.03*(5-i)),1.52-i*.05,-.16),K.br2)}}});
 en(0,0,0,Math.PI,()=>{box(0,3.72,.72,.86,1,.08,b);rel('mora',0,3.75,.768,.72,.94)});
 // atrás: mujer, alegoría de la ciencia
 persona(0,1.3,1.95,{tunica:1,br:[[1,[.36,1.2,.1],[.1,1.5,.2]],[-1,[-.34,1.15,.08],[-.24,.86,.24]]]});
 // un costado: labrador con bueyes
 en(1.2,1.8,-.42,Math.PI,()=>mueve(new T.Matrix4().makeScale(.88,.88,.88),()=>{const buey=(x,z)=>{sph(x,.72,z-.15,.36,b,[.8,.85,1.5]);sph(x,.86,z+.28,.3,b,[.85,.95,1]);palo([x,.86,z+.35],[x,.92,z+.66],.2,b,.15);sph(x,.9,z+.76,.16,b,[.95,1.05,1]);palo([x,.86,z+.78],[x,.62,z+.98],.125,b,.095);sph(x,.6,z+1.0,.095,K.br2,[1.1,.8,.8],8);for(const s of[-1,1]){palo([x+s*.1,1.02,z+.72],[x+s*.3,1.08,z+.74],.04,b,.03);palo([x+s*.3,1.08,z+.74],[x+s*.36,1.28,z+.78],.03,b,.008);sph(x+s*.2,.92,z+.7,.06,b,[1.7,.7,.5],7);for(const q of[-.5,.32])palo([x+s*.17,.55,z+q],[x+s*.17,.02,z+q+.03],.085,b,.055)}};buey(.2,-.12);buey(-.27,.02);box(-.03,1.08,.5,.95,.08,.1,K.br2);palo([0,.95,.45],[0,.42,-1.5],.045,K.br2);palo([0,.42,-1.5],[0,.05,-1.25],.06,K.br2,.02);palo([0,.42,-1.5],[.05,.98,-1.95],.045,K.br2)}));persona(1.2,1.42,1.5,{ry:Math.PI,br:[[1,[.32,1.12,.1],[.1,.9,.34]],[-1,[-.32,1.12,.1],[-.06,.9,.36]]]});
 // otro costado: Mora con sus tropas
 for(const[z,h,q]of[[-.62,1.45,0],[0,1.65,1],[.62,1.45,0],[.3,1.35,0]])persona(-1.25-(z===.3?.3:0),z,h,{ry:-Math.PI/2,br:q?[[1,[.4,1.5,.16],[.62,1.72,.3]],[-1,[-.3,1.1,.06],[-.26,.85,.2]]]:[[1,[.3,1.12,.1],[.12,1.12,.28]],[-1,[-.3,1.12,.1],[.02,.96,.28]]],mas:()=>{if(!q)palo([.2,.55,.3],[-.02,1.95,.2],.025,K.br2)}})});

/* ---------- plaza ---------- */
{const g=new T.CircleGeometry(150,48);g.rotateX(-Math.PI/2);put(g,K.pi,0);const li=[],s=1.05;for(let i=-40;i<41;i++)for(let j=0;j<33;j++){const x=i*s*.9,z=3.6+j*s*1.02+(i&1?s*.5:0);for(let k=0;k<3;k++){const q=k*Math.PI/3;li.push(x+Math.cos(q)*.6,.012,z+Math.sin(q)*.6,x+Math.cos(q+Math.PI/3)*.6,.012,z+Math.sin(q+Math.PI/3)*.6)}}const h=new T.BufferGeometry();h.setAttribute('position',new T.Float32BufferAttribute(li,3));G.add(new T.LineSegments(h,new T.LineBasicMaterial({color:K.pi2,transparent:true,opacity:.8})))}
// calles y aceras a los lados
for(const s of[-1,1]){box(s*36.6,0,-15,5.4,.1,46,K.ac);box(s*44,-.02,-2,8.6,.05,120,K.as,0);for(let i=0;i<14;i++)box(s*44,.031,-50+i*7,.16,.004,3,K.bl,0)}
const cesped=(ps,h=.3)=>{const s=new T.Shape(ps.map(p=>new T.Vector2(p[0],-p[1])));const g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false});g.rotateX(-Math.PI/2);put(g,K.ac);const c=ps.reduce((a,p)=>[a[0]+p[0]/ps.length,a[1]+p[1]/ps.length],[0,0]),q=ps.map(p=>{const d=Math.hypot(p[0]-c[0],p[1]-c[1]);return new T.Vector2(c[0]+(p[0]-c[0])*(1-.24/d),-(c[1]+(p[1]-c[1])*(1-.24/d)))}),e=new T.ExtrudeGeometry(new T.Shape(q),{depth:h+.05,bevelEnabled:false});e.rotateX(-Math.PI/2);put(e,K.pa,0)};
const ovalo=(x,z,a,b,n=34)=>[...Array(n)].map((_,i)=>{const t=i/n*Math.PI*2;return[x+Math.cos(t)*a,z+Math.sin(t)*b]});
const seto=(a,b)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(d/1.05));en(a[0],0,a[1],-Math.atan2(b[1]-a[1],b[0]-a[0]),()=>{box(d/2,.25,0,d,.5,.6,K.ve);for(let i=0;i<n;i++)sph((i+.5)*d/n,.74,0,.36,i%2?K.ve:K.vo,[1.45,.62,1],9)})};
for(const s of[-1,1]){const p=(a,z0=1.1,z1=4.4)=>cesped(a.map(q=>[s*q[0],q[1]]));p([[5.9,1.2],[9.8,1.2],[9.4,4.3],[6.9,4.6]]);p([[12.3,1.2],[27,1.2],[27,4.2],[12.8,4.4]]);const S=(a,b)=>seto([s*a[0],a[1]],[s*b[0],b[1]]);S([7.1,4.25],[9.2,4.0]);S([13,4.05],[26.6,3.85]);S([12.7,1.7],[13,4]);S([26.6,1.6],[26.6,3.9]);for(let i=0;i<8;i++){const x=s*(28.6+(i%4)*1.55),z=i<4?4.9:6.6;if(i<4){cyl(x,0,z,.17,.72,K.ac,.14);sph(x,.8,z,.17,K.ac)}}}
cesped(ovalo(0,MZ,4.6,3.7),.26);for(let i=0;i<12;i++){const a=i*.53+.2;sph(Math.cos(a)*3.9,.45,MZ+Math.sin(a)*3.05,.32,i%2?K.ve:K.vo,[1.2,.7,1],9)}
for(const s of[-1,1]){cesped([[s*10,12.5],[s*24,11.5],[s*26,15],[s*24,22],[s*13,23.5],[s*9.5,18]],.26);seto([s*14,22.6],[s*23.4,21.4])}
// árboles de la plaza (como en las fotos), lejos de la fachada
const arbol=(x,z,h=5.6,r=2.3)=>{palo([x,0,z],[x+.2,h*.55,z],.2,K.ma,.14);for(const[a,b,c]of[[1.1,.3,.4],[-.9,.45,-.5],[.1,.5,.9]])palo([x+.2,h*.52,z],[x+a,h*.52+b*r*1.5,z+c],.1,K.ma,.05);for(const[a,b,c,q,k]of[[0,.2,0,1,0],[.75,-.05,.2,.7,1],[-.75,0,-.2,.72,1],[.15,.62,-.3,.72,0],[-.2,.1,.7,.66,1],[.3,.1,-.75,.62,0]]){const g=new T.IcosahedronGeometry(r*q,3);g.scale(1.1,.82,1.1);put(at(g,x+a*r,h+b*r,z+c*r),k?K.ve:K.vo)}};
arbol(22,18.5,5.8,2.5);arbol(-22,18,5.4,2.3);arbol(39.5,13,6.6,2.9);arbol(16,33,6,2.6);arbol(-15,33.5,6.2,2.6);arbol(29,31,6,2.7);arbol(-29,31,6,2.7);
// faroles de tres luces
const faro=(x,z)=>{cyl(x,0,z,.2,.18,K.hi,.17);cyl(x,.18,z,.13,.7,K.hi,.08);cyl(x,.88,z,.06,2.9,K.hi,.05,8,0);sph(x,1.2,z,.1,K.hi,0,8);box(x,3.35,z,1.36,.06,.06,K.hi);for(const d of[-.62,0,.62]){const y=d?3.42:3.95;cyl(x+d,3.4,z,.035,y-3.4+.02,K.hi,.035,6,0);cyl(x+d,y,z,.1,.42,0xfff3cf,.19,6);cyl(x+d,y+.42,z,.23,.2,K.hi,.05,6)}};
faro(-7.6,8.4);faro(7.6,8.4);faro(-18.5,8);faro(18.5,8);faro(25.4,8.6);faro(-25.4,8.6);faro(-9,26);faro(9,26);
// bancas
for(const s of[-1,1])for(const x of[12.5,16]){box(s*x,.42,10.9,1.7,.08,.5,K.ma);box(s*x,.0,10.9,1.4,.42,.12,K.hi);box(s*x,.62,11.13,1.7,.36,.06,K.ma)}

/* ---------- ciudad baja y cerros del Valle Central ---------- */
{const rnd=(i)=>{const v=Math.sin(i*91.7)*43758.5;return v-Math.floor(v)};const anillo=(r,base,amp,c,n=160,f=1)=>{const p=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,b=(i+1)/n*Math.PI*2,h=q=>base+amp*(.5+.28*Math.sin(q*5*f+1)+.16*Math.sin(q*11*f+.4)+.1*Math.sin(q*23*f)),x=q=>Math.cos(q)*r,z=q=>Math.sin(q)*r;p.push(x(a),-2,z(a),x(b),-2,z(b),x(b),h(b),z(b),x(a),-2,z(a),x(b),h(b),z(b),x(a),h(a),z(a))}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));const m=new T.Mesh(g,new T.MeshBasicMaterial({color:c,side:T.DoubleSide}));G.add(m)};anillo(260,20,34,0x8db4c4);anillo(200,8,22,0x74a08f,160,1.3);
 const pal=[0xd9c3a0,0xcfae8c,0xe0d0b4,0xb7a48c,0xcbb8a0];for(let i=0;i<64;i++){const a=i/64*Math.PI*2+.03,r=92+rnd(i)*26,x=Math.cos(a)*r,z=Math.sin(a)*r-4,w=8+rnd(i+9)*7,h=4+rnd(i+31)*6.5;if(Math.abs(x)<50&&z<0&&z>-60)continue;en(x,0,z,-a+Math.PI/2,()=>{box(0,0,0,w,h,8,pal[i%5]);ext(forma([-w/2-.4,0],[w/2+.4,0],[0,2.2]),8.6,0,h,-4.3,i%3?0xa9614c:0x8f8578);})}}
for(const[a,e,r]of[[-2.2,.42,24],[-1.75,.36,18],[-1.25,.46,26],[-.6,.38,18],[.4,.4,22],[1.4,.44,24],[2.4,.38,20]]){for(const[d,q]of[[0,1],[.075,.72],[-.08,.66]]){const m=new T.Mesh(new T.CircleGeometry(r*q,30),new T.MeshBasicMaterial({color:0xfbf3df}));m.scale.y=.4;const D=300;m.position.set(Math.cos(a+d)*D,e*D,Math.sin(a+d)*D);m.lookAt(0,20,0);G.add(m)}}

/* ---------- armar ---------- */
const gr=new T.DataTexture(new Uint8Array([150,205,255]),3,1,T.RedFormat);gr.needsUpdate=true;gr.minFilter=gr.magFilter=T.NearestFilter;let tri=0;
for(const c in B){const g=une(B[c]);tri+=g.attributes.position.count/3;const m=new T.Mesh(g,new T.MeshToonMaterial({color:+c,gradientMap:gr,side:T.DoubleSide}));m.castShadow=+c!==K.pi;m.receiveShadow=true;G.add(m)}
for(const t in X){const ts=X[t].map(g=>{for(const k of Object.keys(g.attributes))if(!['position','normal','uv'].includes(k))g.deleteAttribute(k);return g}),map=TX[t](),tr=/voluta|festonv|semi|roseta|perfil|globo|escudo/.test(t),m=new T.Mesh(une(ts),new T.MeshToonMaterial({map,gradientMap:gr,alphaTest:tr?.5:0,side:T.DoubleSide,polygonOffset:t!=='fuste',polygonOffsetFactor:-1,polygonOffsetUnits:-1}));m.receiveShadow=true;m.castShadow=t==='fuste';tri+=m.geometry.attributes.position.count/3;G.add(m)}
const li=une(L);G.add(new T.LineSegments(li,new T.LineBasicMaterial({color:0x4a3018,transparent:true,opacity:.72})));
G.userData={tri,lin:li.attributes.position.count/2,MZ};
return G}
