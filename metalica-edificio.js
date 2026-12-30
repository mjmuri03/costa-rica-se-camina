// Edificio Metálico (Escuelas Graduadas), San José. Planta de Henryficar (Wikimedia Commons, 2018); alzados medidos sobre fotos de Jimena Murillo Murillo (2025), Javier Losa (2010), Adam Jones (2013) y Alejandro Álvarez Taborda (2017).
import {T,taller,DIB,K,azar,mix,tela} from './taller.js';
const P=.9,CR=0xd6d0c1,C2=0xc3bcab,MV=0x9f8389,VI=0x7b5560,ZO=0x7a4242,PU=0x74403d,VT=0x4f6570;
export function construye(){
const lam=(b,cl,os,ln)=>tela(512,364,(g,W,H)=>{g.fillStyle=b;g.fillRect(0,0,W,H);const q=(x,y,w,h)=>{const m=14,X=x+w/2,Y=y+h/2,a=[[x+m,y+m],[x+w-m,y+m],[x+w-m,y+h-m],[x+m,y+h-m]],d=h*.26,i=[[X-w/2+m+d*1.6,Y],[X+w/2-m-d*1.6,Y]];const f=(P,c)=>{g.fillStyle=c;g.beginPath();P.forEach((p,k)=>g[k?'lineTo':'moveTo'](...p));g.closePath();g.fill()};f([a[0],a[1],i[1],i[0]],cl);f([a[3],a[2],i[1],i[0]],os);f([a[0],a[3],i[0]],'rgba(255,240,235,.12)');f([a[1],a[2],i[1]],'rgba(60,30,35,.14)');g.strokeStyle=ln;g.lineWidth=5;g.strokeRect(x+3,y+3,w-6,h-6);g.lineWidth=2;g.strokeRect(x+m,y+m,w-2*m,h-2*m)};q(0,0,W,H)});
const vidrio=(c,r,f='#d9d2c2',b='#50697a')=>tela(256,Math.round(256*r/c*.92),(g,W,H)=>{g.fillStyle=b;g.fillRect(0,0,W,H);g.fillStyle='rgba(225,238,240,.22)';g.beginPath();g.moveTo(0,H*.55);g.lineTo(W,H*.2);g.lineTo(W,H*.45);g.lineTo(0,H*.8);g.fill();g.fillStyle='rgba(240,232,214,.35)';g.fillRect(0,H*.55,W,H*.45);g.strokeStyle=f;g.lineWidth=9;for(let i=1;i<c;i++){g.beginPath();g.moveTo(W*i/c,0);g.lineTo(W*i/c,H);g.stroke()}for(let i=1;i<r;i++){g.beginPath();g.moveTo(0,H*i/r);g.lineTo(W,H*i/r);g.stroke()}g.lineWidth=16;g.strokeRect(0,0,W,H);g.fillStyle=f;g.fillRect(0,H*.52,W,12)},0);
const t=taller({terreno:()=>0,dib:{pan:[1.1,.78,()=>lam('#a48a91','#ae959b','#998088','#836a72')],ban:[1.1,.9,()=>lam('#8d5a55','#a26e67','#7a4b48','#613a38')],fri:[1.1,.9,()=>lam('#7d5a63','#8a666f','#6e4d56','#573b43')],
 zin:DIB.zinc('#c9cbc6','#a9aca7'),lad:DIB.losa(['#b98a6e','#ad7f63','#c4977b'],'#805a45',.35,6),tab:DIB.tablas(['#9b7a58','#8e6e4e','#a78563'],1,4,2,14,'#5a4330'),cie:DIB.tablas(['#e2dac8','#dcd3c0'],1,4,2,12,'#b3a990'),int:[1.1,.78,()=>lam('#d8cfbd','#dfd7c6','#d0c7b4','#b9ae99')]}});
const{en,box,caja,cil,esf,torno,palo,viga,roca,muro,faldon,gradas,piso,rampa,ext,hueco,mueveF,forma,cho,put,at,letrero}=t;
const tx=(id,mk)=>{t.D[id]??=[1,1,mk]};tx('v3',()=>vidrio(3,6));tx('v4',()=>vidrio(4,6));tx('v2',()=>vidrio(2,6));tx('pta',()=>tela(256,420,(g,W,H)=>{g.fillStyle='#74403d';g.fillRect(0,0,W,H);for(let i=0;i<4;i++){const x=i*W/4;g.fillStyle='#2f2f33';g.fillRect(x+14,30,W/4-28,H*.42);g.strokeStyle='#8f5a54';g.lineWidth=5;for(let k=1;k<5;k++){g.beginPath();g.moveTo(x+14,30+k*H*.084);g.lineTo(x+W/4-14,30+k*H*.084);g.stroke()}g.strokeRect(x+12,H*.55,W/4-24,H*.18);g.strokeRect(x+12,H*.77,W/4-24,H*.17);g.strokeStyle='#4f2827';g.lineWidth=4;g.strokeRect(x,0,W/4,H)}},0));
const pl=(id,x,y,w,h,z=0)=>t.pone(at(new T.PlaneGeometry(w,h),x,y+h/2,z),id,0);
/* ---------- piezas de la fachada, en el plano z=0 local ---------- */
const pil=(x,y0,y1,z=0,w=.26)=>{box(x,y0,z+.09,w,y1-y0,.18,CR);box(x,y0+.5,z+.19,w*.42,y1-y0-1,.03,VI,0);box(x,y0,z+.12,w+.14,.4,.26,CR);box(x,y1-.34,z+.13,w+.16,.12,.3,CR);box(x,y1-.22,z+.15,w+.24,.22,.36,C2)};
const cons=(x,y,h=.85,z=0)=>{box(x,y,z+.12,.2,h,.2,CR);box(x,y+h*.55,z+.24,.22,h*.45,.2,C2);cilx(x,y+h*.55,z+.3,.11)};const cilx=(x,y,z,r)=>{const g=new T.CylinderGeometry(r,r,.23,10);g.rotateZ(Math.PI/2);put(at(g,x,y,z),CR,0)};
const venta=(x,y,w,h,z=0,id='v3')=>{box(x,y-.08,z+.03,w+.18,h+.16,.08,CR);pl(id,x,y,w,h,z+.085)};
const fr=(k,x,y,w,z=0)=>{// remate: tri, arc o lin
 box(x,y,z+.16,w,.13,.4,CR);if(k==='lin'){box(x,y+.13,z+.2,w+.14,.1,.5,CR);return}
 if(k==='tri'){ext(forma([[-w/2,0],[w/2,0],[0,w*.24]]),.14,x,y+.13,z,VI);for(const s of[-1,1])viga([x+s*(w/2+.06),y+.17,z+.18],[x,y+.17+w*.25,z+.18],.42,.12,CR)}
 else{const a=w*.34,sh=(q)=>{const s=new T.Shape();s.absellipse(0,0,w/2+q,a+q,0,Math.PI);return s};const s=sh(0);s.closePath();ext(s,.14,x,y+.13,z,VI);const o=sh(.1);o.absellipse(0,0,w/2-.05,a-.05,Math.PI,0,true);o.closePath();ext(o,.42,x,y+.13,z,CR)}};
const Y1=5.7,Y2=6.75,YF=10,YC=10.9;
const vano=(x,w,g,u,o={})=>{const z=o.z??0,d=w>1.7;// ventana abajo y arriba entre dos pilastras
 for(const s of[-1,1]){pil(x+s*(w/2+.02),P,Y1-.55,z,.2);cons(x+s*(w/2+.02),Y1-1.3,.75,z)}
 const par=(y,h)=>{if(d){for(const s of[-1,1])venta(x+s*w*.24,y,w*.42,h,z,'v3')}else venta(x,y,w*.78,h,z,'v3')};
 if(o.p){pl('pta',x,P,w*.82,2.9,z+.06);box(x,P+2.9,z+.05,w*.86,.12,.14,CR);pl('v4',x,P+3.05,w*.82,.75,z+.06);box(x,Y1-1.15,z+.03,w,.55,.1,VI,0);box(x,Y1-.5,z+.2,w+.5,.16,.5,CR);box(x,Y1-.34,z+.1,w+.1,1.0,.24,MV);letrero(o.p,x,Y1-.02,z+.232,w*.62,.36,(c,W,H)=>{c.fillStyle='#a48890';c.fillRect(0,0,W,H);c.strokeStyle='#d6d0c1';c.lineWidth=H*.06;c.strokeRect(H*.08,H*.08,W-H*.16,H*.84);c.fillStyle='#e6e0d2';c.font=`700 ${H*.55}px Georgia`;c.textAlign='center';c.textBaseline='middle';c.fillText('ESCUELA',W/2,H*.54)});box(x,Y1+.66,z+.16,w+.4,.13,.42,CR)}
 else{par(1.95,2.75);box(x,Y1-.95,z+.02,w-.1,.35,.08,VI,0);fr(g,x,Y1-.5,w+.42,z)}
 for(const s of[-1,1]){pil(x+s*(w/2+.02),o.p?Y1+.8:Y1+.25,YF-.45,z,.2)}par(Y2+.05,2.55);fr(u,x,YF-.5,w+.4,z)};
const cornisa=(a,b,y=YC,z=0,o={})=>{box((a+b)/2,y,z+.28,b-a+.1,.16,.75,CR);box((a+b)/2,y+.16,z+.34,b-a+.3,.14,.9,CR);box((a+b)/2,y+.3,z+.38,b-a+.42,.12,1.0,C2);if(!o.sin){const n=Math.max(1,Math.round((b-a)/2.4));for(let i=0;i<n;i++){const x=mix(a,b,(i+.5)/n),s=new T.Shape();s.absarc(0,0,.3,0,Math.PI);s.closePath();ext(s,.16,x,y+.42,z+.5,VI)}}};
const urna=(x,y,z)=>{box(x,y,z,.36,.5,.36,CR);torno([[.1,0],[.16,.1],[.3,.25],[.3,.34],[.1,.42],[0,.44]],x,y+.5,z,CR,12)};
const lienzo=(a,b,vs,pas=[])=>{muro(a,b,P,YC,.35,'pan',pas,{m:0});caja(a,0,-.2,b,P,.32,ZO);box((a+b)/2,P-.06,.2,b-a,.1,.34,0x8d5250);caja(a,Y1-.02,.0,b,Y1+.14,.36,CR);caja(a,Y1+.14,.15,b,Y2-.05,.23,'ban',0);caja(a,YF-.1,.15,b,YF,.34,CR);caja(a,YF,.15,b,YC,.24,'fri',0)};
/* ---------- frente ---------- */
en(0,0,-.2,0,()=>{lienzo(-25.35,25.35,0,[{x:0,y:P,w:2.2,h:3.7,k:'rect',m:0,pasa:1}]);
 en(0,0,.2,0,()=>{for(const s of[-1,1]){vano(s*8.6,2.6,'tri','lin');vano(s*11.9,2.1,'','arc',{p:s>0?'e1':'e2'});vano(s*15.2,2.6,'tri','lin');
  for(const x of[6.75,17.35]){pil(s*x,P,Y1,0);pil(s*x,Y1+.15,YF,0)}for(const x of[6.9,9.9+.25,13.65,16.75])cons(s*x,YF+.02,.85);
  // pabellón de la esquina, un poco salido
  caja(s>0?17.6:-25.45,P,-.1,s>0?25.45:-17.6,YC,.3,'pan');caja(s>0?17.55:-25.5,0,0,s>0?25.5:-17.55,P,.42,ZO);en(0,0,.3,0,()=>{const a=s>0?17.6:-25.45,b=s>0?25.45:-17.6;caja(a,Y1-.02,-.1,b,Y1+.14,.2,CR);caja(a,Y1+.14,-.1,b,Y2-.05,.05,'ban',0);caja(a,YF-.1,-.1,b,YF,.16,CR);caja(a,YF,-.1,b,YC,.06,'fri',0);vano(s*21.5,2.7,'arc','lin');for(const x of[17.8,19.6,23.4,25.25]){pil(s*x,P,Y1);pil(s*x,Y1+.15,YF);cons(s*x,YF+.02,.85)}cornisa(a,b,YC,0);
   {const w=2.9;ext(forma([[-w/2,0],[w/2,0],[0,.85]]),.2,s*21.5,YC+.42,.35,VI);for(const q of[-1,1])viga([s*21.5+q*(w/2+.1),YC+.46,.5],[s*21.5,YC+1.36,.5],.5,.13,CR)}for(const x of[18,25])urna(s*x,YC+.42,.35)})}
  cornisa(-17.6,-6.4);cornisa(6.4,17.6)})});
/* cuerpo central */
const HC=13.5;
en(0,0,.35,0,()=>{muro(-6.4,6.4,P,HC,.7,'pan',[{x:0,y:P,w:2.2,h:3.7,k:'rect',m:0,pasa:1}],{m:0});for(const s of[-1,1])caja(s>0?1.6:-6.5,0,-.4,s>0?6.5:-1.6,P,.45,ZO);
 en(0,0,.35,0,()=>{caja(-6.4,Y1-.02,-.05,6.4,Y1+.14,.18,CR);for(const s of[-1,1])caja(s>0?1.9:-6.4,Y1+.14,-.05,s>0?6.4:-1.9,Y2-.05,.05,'ban',0);caja(-6.4,10.15,-.05,6.4,10.3,.17,CR);caja(-6.4,12.5,-.05,6.4,12.62,.17,CR);caja(-6.4,12.62,-.05,6.4,HC,.06,'fri',0);
  for(const s of[-1,1]){for(const x of[2.35,6.2]){pil(s*x,P,Y1);pil(s*x,Y1+.15,10.15);pil(s*x,10.3,12.5);cons(s*x,12.62,.86)}
   const x=s*4.3;for(const q of[-1,1]){pil(x+q*.95,P,Y1-.55,0,.2);pil(x+q*.95,Y1+.25,9.7,0,.2)}venta(x,1.95,1.4,2.75);fr('tri',x,Y1-.5,2.3);venta(x,Y2+.05,1.4,2.7);fr('lin',x,9.7,2.3);
   ext(mueveF(hueco('medio',1.3,1.35,.14),x,10.65,T.Shape),.1,0,0,0,CR);ext(mueveF(hueco('medio',1.3,1.35),x,10.65,T.Shape),.13,0,0,0,VT);box(x,10.65,.14,.06,1.3,.04,CR,0)}
  // portada, balcón, puertas altas y arcos con el escudo
  for(const s of[-1,1]){box(s*1.35,P,.06,.34,4.2,.2,CR);box(s*1.7,P,.12,.3,4.1,.26,CR);const g=[[1.7,5.05],[1.15,5.05]];for(const[x]of g){box(s*x,4.35,.4,.24,.7,.7,CR);cilx(s*x,4.45,.72,.17);cilx(s*x,4.95,1.05,.13)}}
  box(0,P+3.7,.04,2.5,.5,.16,CR);pl('v4',0,P+3.72,2.1,.5,.13);caja(-2.3,5.1,-.05,2.3,5.3,1.35,CR);caja(-2.2,5.0,-.05,2.2,5.1,1.2,C2);
  const re=(x0,z0,x1,z1)=>{const n=Math.round(Math.hypot(x1-x0,z1-z0)/.16);viga([x0,6.25,z0],[x1,6.25,z1],.06,.06,CR);viga([x0,5.38,z0],[x1,5.38,z1],.05,.05,CR,0);for(let i=0;i<=n;i++){const k=i/n;box(mix(x0,x1,k),5.38,mix(z0,z1,k),.03,.86,.03,CR,0)}for(let i=0;i<n;i+=4){const k=(i+2)/n,g=new T.TorusGeometry(.2,.025,5,14);g.rotateY(-Math.atan2(z1-z0,x1-x0));put(at(g,mix(x0,x1,k),5.85,mix(z0,z1,k)),CR,0)}};re(-2.2,1.28,2.2,1.28);re(-2.2,.1,-2.2,1.28);re(2.2,.1,2.2,1.28);
  for(const s of[-1,1]){venta(s*.72,5.4,1.1,3.6,0,'v2');pil(s*1.62,5.35,9.4,0,.22)}box(0,9.05,.04,3,.4,.1,VI,0);fr('lin',0,9.55,3.9);
  box(0,9.85,.05,3.1,2.2,.12,0xd9cba9);for(const s of[-1,1]){ext(mueveF(hueco('medio',1.15,1.75),s*.72,10.0,T.Shape),.05,0,0,.1,0x3f5566);box(s*.72,10,.17,.06,1.7,.03,0xd9cba9,0);pil(s*1.62,9.8,12,0,.22)}
  box(0,12,.2,3.9,.14,.5,CR);{const o=(a,b)=>{const s=new T.Shape();s.absellipse(0,0,1.95,.95,a,b);s.absellipse(0,0,1.7,.76,b,a,true);s.closePath();ext(s,.46,0,12.14,0,CR)};o(0,1.05);o(Math.PI-1.05,Math.PI);const f=new T.Shape();f.absellipse(0,0,1.7,.8,0,Math.PI);f.closePath();ext(f,.12,0,12.14,0,VI)}
  letrero('esc',0,12.16,.2,1.15,.95,(g,W,H)=>{g.fillStyle='#7b5560';g.fillRect(0,0,W,H);const e=(c,x,y,a,b,r=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x*W,y*H,a*W,b*H,r,0,7);g.fill()};e('#5b7748',.5,.55,.46,.44);e('#48603a',.5,.6,.4,.38);for(let i=0;i<5;i++)for(const s of[-1,1]){g.save();g.translate(W*.5,H*.5);g.rotate(s*(.6+i*.2));g.fillStyle=['#b0843c','#a03c35','#e7dcc2'][i%3];g.fillRect(-W*.025,-H*.5,W*.05,H*.5);g.restore()}g.fillStyle='#b88a3a';g.beginPath();g.moveTo(W*.26,H*.2);g.lineTo(W*.74,H*.2);g.quadraticCurveTo(W*.76,H*.75,W*.5,H*.9);g.quadraticCurveTo(W*.24,H*.75,W*.26,H*.2);g.fill();g.fillStyle='#7fa9bd';g.beginPath();g.moveTo(W*.3,H*.25);g.lineTo(W*.7,H*.25);g.quadraticCurveTo(W*.71,H*.7,W*.5,H*.83);g.quadraticCurveTo(W*.29,H*.7,W*.3,H*.25);g.fill();g.fillStyle='#4d6b46';g.beginPath();g.moveTo(W*.3,H*.58);for(const[a,b]of[[.38,.4],[.44,.53],[.5,.38],[.56,.53],[.62,.4],[.7,.58]])g.lineTo(a*W,b*H);g.closePath();g.fill();for(let i=0;i<7;i++)e('#c8a04a',.26+i*.08,.93,.035,.04)});
  cornisa(-6.4,6.4,HC,0);
  // ático, frontón y busto
  box(0,HC+.42,-.05,5.8,1.95,.5,CR);for(const s of[-1,1]){for(const x of[1.75,2.75])box(s*x,HC+.42,.25,.22,1.8,.16,CR);box(s*2.25,HC+1.2,.23,.5,.6,.06,MV)}
  letrero('gra',0,HC+.98,.22,3.1,1.25,(g,W,H)=>{g.fillStyle='#7d5a5f';g.fillRect(0,0,W,H);g.fillStyle='#e6e0d2';g.font=`700 ${H*.26}px Georgia`;g.textAlign='center';g.textBaseline='middle';g.letterSpacing=`${H*.03}px`;g.fillText('ESCUELAS',W*.51,H*.3);g.fillText('GRADUADAS',W*.51,H*.7);for(const x of[.06,.94])for(const y of[.3,.7]){g.beginPath();g.arc(W*x,H*y,H*.07,0,7);g.fill()}});
  box(0,HC+2.3,.05,6.2,.18,.8,CR);ext(forma([[-2.9,0],[2.9,0],[0,1.25]]),.3,0,HC+2.48,-.1,0x7d5a5f);for(const s of[-1,1]){viga([s*3.25,HC+2.52,.1],[0,HC+3.9,.1],.85,.2,CR);const v=new T.Shape();v.moveTo(0,0);v.lineTo(1.1,0);v.quadraticCurveTo(.25,.25,.15,1.3);v.lineTo(0,1.3);v.closePath();en(s*2.95,HC+.42,.1,s>0?0:Math.PI,()=>ext(v,.2,0,0,-.1,CR))}
  letrero('mil',0,HC+2.6,.215,1.5,.55,(g,W,H)=>{g.fillStyle='#7d5a5f';g.fillRect(0,0,W,H);g.fillStyle='#efe9db';g.font=`700 ${H*.9}px Georgia`;g.textAlign='center';g.textBaseline='middle';g.fillText('1890',W/2,H*.52)});
  for(const s of[-1,1]){urna(s*4.4,HC+.42,.3);urna(s*6,HC+.42,.3)}
  {const y=HC+3.85,BZ=0x46443f;box(0,y,0,1.5,.16,.7,0xf0ece2);ext(forma([[-.72,0],[.72,0],[.4,.32],[.3,.6],[-.3,.6],[-.4,.32]]),.5,0,y+.16,-.25,0xf0ece2);box(0,y+.76,0,.72,.1,.6,0xf0ece2);torno([[.12,0],[.16,.08],[.12,.14]],0,y+.86,0,BZ,10);torno([[.12,0],[.4,.12],[.42,.3],[.3,.46],[.12,.52],[.1,.68],[0,.7]],0,y+.96,0,BZ,14);esf(0,y+1.82,.02,.2,BZ,[.9,1.2,1],14);esf(0,y+1.86,-.08,.22,0x3b3a36,[1,1.1,1],12);for(let i=0;i<9;i++){const a=-1.4+i*.35;palo([Math.sin(a)*.2,y+1.95,Math.cos(a)*.18],[Math.sin(a)*.27,y+2.14,Math.cos(a)*.2],.03,BZ,.006,4)}palo([-.1,y+.9,-.5],[-.45,y+5.2,-.5],.03,0x6b7a78,.015)}
 })});
box(0,YC,-3.2,12.6,HC-YC,6.6,'pan');faldon([[-6.6,HC+.35,.6],[-6.6,HC+.35,-6.8],[0,HC+2,-6.8],[0,HC+2,.6]],'zin',{liso:1});faldon([[6.6,HC+.35,-6.8],[6.6,HC+.35,.6],[0,HC+2,.6],[0,HC+2,-6.8]],'zin',{liso:1});ext(forma([[-6.5,0],[6.5,0],[0,1.65]]),.1,0,HC+.35,-6.7,MV);
/* ---------- costados ---------- */
const FD=-38.6;
for(const s of[-1,1])en(s*25.2,0,-19.3,s*Math.PI/2,()=>{lienzo(-19.35,19.35);en(0,0,.18,0,()=>{for(const c of[-14.5,-5.7,5.7,14.5]){vano(c,1.5,c<0?'arc':'arc','tri');for(const q of[-1,1])vano(c+q*1.75,1.4,'lin','lin')}vano(0,2,'','lin',{p:s>0?'e3':'e4'});for(const x of[-18.9,-17.9,-10.8,-9.4,-1.7,1.7,9.4,10.8,17.9,18.9]){pil(x,P,Y1);pil(x,Y1+.15,YF);cons(x,YF+.02,.85)}cornisa(-19.35,19.35);{const w=2.6;box(0,YC+.42,.2,2.2,1,.4,CR);ext(forma([[-w/2,0],[w/2,0],[0,.8]]),.2,0,YC+1.42,.2,VI);for(const q of[-1,1])viga([q*(w/2+.1),YC+1.46,.3],[0,YC+2.3,.3],.5,.13,CR)}for(const x of[-19,-9,9,19])urna(x,YC+.42,.3)})});
/* ---------- patio: galerías de dos pisos ---------- */
const PG=P,PT=.3,HG=5.45,U=6.1,HU=10.2,XR=18,XG=15.4,ZR=-5,ZG=-7.6;
caja(-25,-.1,ZG,25,PG,-.3,'lad',0);piso(-25,25,ZG,.7,PG);for(const s of[-1,1]){caja(s>0?XG:-25,-.1,-38,s>0?25:-XG,PG,ZG,'lad',0);piso(s>0?XG:-XR,s>0?XR:-XG,-38,ZG+.1,PG)}
caja(-XG,-.05,-38,XG,PT,ZG,'lad',0);piso(-XG,XG,-38,ZG,PT);
const muroI=(a,b,vs,f)=>{muro(a,b,PG,HU,.3,'int',vs.map(v=>({y:PG,h:2.6,k:'rect',m:.12,cm:C2,...v})),{});};
const sala=(a,b,n)=>{const v=[];for(let i=0;i<n;i++){const c=mix(a,b,(i+.5)/n),w=(b-a)/n;for(const y of[PG,U]){v.push({x:c,y,w:1.25,h:2.7,f:PU});for(const q of[-1,1])if(w>4.5)v.push({x:c+q*w*.3,y:y+.95,w:1.5,h:1.8,f:'v'})}}return v};
for(const s of[-1,1]){en(0,0,ZR,Math.PI,()=>{const a=s>0?-XR:1.35,b=s>0?-1.35:XR;const v=sala(a+.3,b-.3,3);muroI(a,b,v)});en(s*XR,0,0,-s*Math.PI/2,()=>{const a=s>0?-38:5,b=s>0?-5:38;muroI(a,b,sala(a+.3,b-.3,4).filter(v=>1))});
 en(s*1.45,0,-2.6,-s*Math.PI/2,()=>muro(-2.5,2.5,PG,HG,.2,'int',[{x:0,y:PG,w:1.1,h:2.6,k:'rect',m:.1,cm:C2,f:PU}],{}))}
en(0,0,ZR,Math.PI,()=>muro(-1.4,1.4,HG-.6,HU,.3,'int',[],{sin:1}));caja(-1.4,HG-.3,-5,1.4,HG,0,'cie',0);
// piso alto, barandas y columnas de hierro
const colu=(x,z)=>{for(const[y,h]of[[PG,HG-PG],[U,HU-U]]){box(x,y,z,.3,.3,.3,CR);cil(x,y+.3,z,.1,h-.6,CR,.08,10,0);torno([[.08,0],[.2,.16],[.24,.3]],x,y+h-.32,z,CR,10)}t.red(x,z,.17)};
const bar=(x0,z0,x1,z1)=>{const l=Math.hypot(x1-x0,z1-z0),n=Math.round(l/.24);viga([x0,U+.95,z0],[x1,U+.95,z1],.08,.07,PU);viga([x0,U+.12,z0],[x1,U+.12,z1],.04,.05,C2,0);for(let i=1;i<n;i++)box(mix(x0,x1,i/n),U+.12,mix(z0,z1,i/n),.028,.84,.028,C2,0)};
caja(-XR,HG,ZG,XR,U,ZR,'tab');box(0,HG-.05,ZG+.06,2*XG,.7,.14,CR);for(const s of[-1,1]){caja(s>0?XG:-XR,HG,-38,s>0?XR:-XG,U,ZG,'tab');box(s*(XG+.06),HG-.05,(ZG-38)/2,.14,.7,38+ZG,CR);bar(s*XG+s*.08,ZG,s*XG+s*.08,-38);const n=10;for(let i=0;i<=n;i++)colu(s*(XG+.14),mix(ZG+.1,-37.8,i/n))}
for(const s of[-1,1]){bar(s*XG,ZG+.08,s*8.6,ZG+.08);for(const x of[12.2,8.8,5.6,2.4])colu(s*x,ZG+.14)}
box(0,HU,ZG+.05,2*XG,.4,.2,CR);for(const s of[-1,1])box(s*(XG+.05),HU,(ZG-38)/2,.2,.4,38+ZG,CR);
// gradas al patio
gradas(3,-1.5,1.5,ZG,ZG-1,PG,PT,'z',0xb9b1a0,0);for(const s of[-1,1]){en(s*XG,0,-19.7,-s*Math.PI/2,()=>{for(let i=0;i<3;i++)box(0,PT-.1,.2+i*.33,2.6,.1+(3-i)*.15,.34,0xb9b1a0)});piso(s>0?XG-1:-XG,s>0?XG:-XG+1,-21,-18.4,PT);t.pisof(s>0?XG-1:-XG,s>0?XG:-XG+1,-21,-18.4,(x)=>mix(PG,PT,(XG-Math.abs(x))));
 // escaleras al segundo piso
 const x0=s*10.2,x1=s*15.3;for(let i=0;i<20;i++){const k=(i+.5)/20;box(mix(x0,x1,k),mix(PT,U,k),-9.2,.24,.05,1.7,0x9b7a58)}for(const z of[-10.05,-8.35]){viga([x0,PT+.1,z],[x1,U,z],.07,.28,C2);viga([x0,PT+1.1,z],[x1,U+.95,z],.06,.06,PU);for(let i=0;i<14;i++){const k=(i+.5)/14;box(mix(x0,x1,k),mix(PT,U,k),z,.028,1,.028,C2,0)}}cho(Math.min(x0,x1),Math.max(x0,x1),-10.15,-8.25,1)}
rampa(-1.5,1.5,ZG-1,ZG,PT,PG);
// muro del fondo con servicios
en(0,0,-38.3,0,()=>muro(-25.2,25.2,0,6,.35,'int',[],{}));caja(-XG,PT,-38.1,-5.2,3.3,-36,'int');caja(5.2,PT,-38.1,XG,3.3,-36,'int');cho(-XG,-5.2,-38.1,-36);cho(5.2,XG,-38.1,-36);for(const s of[-1,1]){for(let i=0;i<8;i++){box(s*(6+i*1.2),PT,-35.97,.8,2,.06,PU)}faldon(s>0?[[5,3.3,-35.6],[XG,3.3,-35.6],[XG,3.9,-38.2],[5,3.9,-38.2]]:[[-XG,3.3,-35.6],[-5,3.3,-35.6],[-5,3.9,-38.2],[-XG,3.9,-38.2]],'zin',{liso:1})}
/* ---------- cuerpo del salón de actos ---------- */
caja(-8.5,PT,-26,8.5,PT+.25,-10.2,'lad',0);piso(-8.5,8.5,-26,-10.2,PT+.25);for(const s of[-1,1]){for(const z of[-10.5,-13.4,-16.4,-19.4,-22.4,-25.7]){cil(s*8.2,PT+.25,z,.15,HG-PT-.25,CR,.12,10);box(s*8.2,HG-.3,z,.5,.3,.5,CR);t.red(s*8.2,z,.2)}}for(const x of[-5.6,0,5.6])for(const z of[-17.6,-20.6,-25.7]){if(x===0&&z>-25)continue;cil(x,PT+.25,z,.14,HG-PT-.25,CR,.12,10);box(x,HG-.3,z,.46,.3,.46,CR);t.red(x,z,.2)}
caja(-6,PT+.25,-15.6,6,HG,-10.4,'int');cho(-6,6,-15.6,-10.4);for(const x of[-3.4,3.4])box(x,PT+.25,-15.64,1.2,2.6,.1,PU);box(0,2.0,-15.64,2,1.4,.08,VT);
caja(-8.6,HG,-26.1,8.6,U,ZG,'tab');caja(-8.6,HG-.06,-26.1,8.6,HG,ZG,'cie',0);
en(0,0,-26,Math.PI,()=>muro(-8.6,8.6,U,HC-.5,.3,'pan',[-6,-3,0,3,6].map(x=>({x,y:U+1,w:1.6,h:4,k:'medio',m:.14,cm:CR,f:'v'})),{sin:1}));for(const s of[-1,1])en(s*8.55,0,0,s*Math.PI/2,()=>{const q=s>0?[8,26]:[-26,-8];muro(q[0],q[1],U,HC-.5,.3,'pan',[0,1,2,3,4].map(i=>({x:mix(q[0],q[1],(i+.5)/5),y:U+1,w:1.6,h:4,k:'medio',m:.14,cm:CR,f:'v'})),{sin:1});box((q[0]+q[1])/2,HC-.6,.1,18.2,.25,.6,CR)});box(0,HC-.6,-26.1,17.6,.25,.6,CR);
faldon([[-9,HC-.35,-6.6],[-9,HC-.35,-26.5],[0,HC+1.7,-26.5],[0,HC+1.7,-6.6]],'zin',{liso:1});faldon([[9,HC-.35,-26.5],[9,HC-.35,-6.6],[0,HC+1.7,-6.6],[0,HC+1.7,-26.5]],'zin',{liso:1});ext(forma([[-8.7,0],[8.7,0],[0,1.95]]),.1,0,HC-.35,-26.3,MV);
// tarima curva y bancas
{const g=new T.CylinderGeometry(4,4.1,.4,28,1,false,Math.PI/2,Math.PI);put(at(g,0,PT+.45,-23.4),0x9b7a58)}
/* ---------- techos ---------- */
const yR=YC+.35;for(const s of[-1,1]){const a=s*25.2,b=s*(XG-.4),m=s*20.3,ord=q=>s>0?q:[q[1],q[0],...q.slice(2).reverse()];faldon(ord([[a,yR,-.2],[a,yR,-38.6],[m,yR+1.9,-38.6],[m,yR+1.9,-4.5]]),'zin',{liso:1});faldon(ord([[b,HU+.35,-38.6],[b,HU+.35,-7.4],[m,yR+1.9,-4.5],[m,yR+1.9,-38.6]]),'zin',{liso:1});
 faldon(s>0?[[6.3,yR,-.2],[a,yR,-.2],[m,yR+1.9,-4.5],[6.3,yR+1.9,-4.5]]:[[a,yR,-.2],[-6.3,yR,-.2],[-6.3,yR+1.9,-4.5],[m,yR+1.9,-4.5]],'zin',{liso:1});faldon(s>0?[[b,HU+.35,-8],[6.3,HU+.35,-8],[6.3,yR+1.9,-4.5],[m,yR+1.9,-4.5]]:[[-6.3,HU+.35,-8],[b,HU+.35,-8],[m,yR+1.9,-4.5],[-6.3,yR+1.9,-4.5]],'zin',{liso:1});
 // linterna de ventilación
 en(m,0,-19.3,0,()=>{box(0,yR+1.2,0,2.3,2,2.3,CR);for(let i=0;i<4;i++)en(Math.sin(i*Math.PI/2)*1.15,0,Math.cos(i*Math.PI/2)*1.15,i*Math.PI/2,()=>{for(const q of[-.5,.5]){box(q,yR+2.2,.02,.75,.8,.06,VI);for(let k=0;k<4;k++)box(q,yR+2.27+k*.19,.06,.7,.05,.05,CR,0)}});box(0,yR+3.2,0,2.8,.16,2.8,CR);const g=new T.CylinderGeometry(.5,1.8,1,4);g.rotateY(Math.PI/4);put(at(g,0,yR+3.85,0),0xcdbf9f);box(0,yR+4.35,0,.5,.3,.5,CR);palo([0,yR+4.6,0],[0,yR+5.2,0],.05,CR,.01)})}
en(0,0,-38.45,Math.PI,()=>{for(const s of[-1,1])muro(s>0?XG-.4:-25.2,s>0?25.2:-XG+.4,P,yR,.3,'pan',[],{sin:1})});
/* ---------- calle, plaza y vecinos ---------- */
for(const x of[-11.9,0,11.9]){const w=x?1.9:2.3;gradas(5,x-w,x+w,x?.35:.7,x?1.8:2.15,P,.02,'z',0xaaa294,-.1);if(!x)rampa(-w,w,.7,2.15,P,.02);else{piso(x-w,x+w,.0,.35,P);rampa(x-w,x+w,.35,1.8,P,.02)}}
for(const s of[-1,1])cho(s>0?2.3:-6.5,s>0?6.5:-2.3,.3,.85);
box(-9.75,0,1,1,.35,.6,0xf1ece2);box(-9.75,.35,1,.8,2.9,.36,0xf6f2ea);box(-9.75,.7,1.19,.55,.55,.03,0x3a3f42);ext(forma([[-.45,0],[.45,0],[.45,.3],[.2,.35],[0,.6],[-.2,.35],[-.45,.3]]),.36,-9.75,3.25,.82,0xf6f2ea);for(let i=0;i<3;i++)esf(-9.75,1.75+i*.5,1.2,.14,0xe6e0d2,[1.3,1,.3],8);cho(-10.3,-9.2,.6,1.35);
for(const x of[-20,-6.5,6.5,20])t.farol(x,3.4,4.2);palo([5.4,0,2.8],[5.4,8.6,2.8],.05,0xe9e4d8);t.bandera(5.4,7.6,2.8,2.2,1.4);t.red(5.4,2.8,.2);
// espejo de agua, seto y verja de la plaza
{const z0=11.4,z1=15.6;for(const s of[-1,1]){const a=s>0?3.2:-20,b=s>0?20:-3.2;caja(a,0,z0,b,.32,z1,0xbdb4a3);caja(a+.3,.3,z0+.3,b-.3,.35,z1-.3,0x7fb0b8,0);cho(a,b,z0,z1,1);t.seto(a,z0-.8,b,z0-.8,.75,.8,0x4f7d3c);viga([a,1,z0-1.4],[b,1,z0-1.4],.04,.05,K.ne);viga([a,.35,z0-1.4],[b,.35,z0-1.4],.04,.05,K.ne,0);const n=Math.round((b-a)/.42);for(let i=0;i<=n;i++)box(mix(a,b,i/n),0,z0-1.4,.03,1.15,.03,K.ne,0);cho(a,b,z0-1.5,z0-1.3,1)}}
for(const[x,z,h,q]of[[-24,19,11,2],[23,19,12,5],[-13,21,9,9],[14,22,9.5,12]])t.gran(x,z,{h,r:.45,s:q,n:3,c:[K.vo,0x5d8a46,K.ve]});for(const x of[-9,9])t.banca(x,18.5,Math.PI,0x8f8678);for(const x of[-26.5,26.5])for(const z of[4.4,12])t.farol(x,z,4.2);
const tipo=(x,z)=>{const u=Math.abs(x);if(z>-41&&z<=.6&&u<25.4)return'a';if(z>-42&&z<4.2&&u<29.5)return'a';if(z>=4.2&&z<4.8)return'b';if(z>=4.8&&z<9.2&&u<60)return z>6.85&&z<7.05&&Math.floor(x/1.5)%2===0?'p':'c';if(z>=9.2&&z<9.6)return'b';if(z>=9.6&&z<25&&u<30)return u>21||z>17?(u<3||z<19&&z>16.8?'d':'z'):'d';if(u>=29.5&&u<30.2||z<=-42&&z>-43)return'b';if(u>=30.2&&u<38)return'c';if(z<=-43&&z>-50)return'c';return'l'};
t.tierra([-40,-50,40,32],[-150,-170,150,130],tipo);t.zacate(500,-29,29,16,25,(x,z)=>tipo(x,z)==='z');
const torreV=(x,z,w,d,h,c,v)=>en(x,0,z,0,()=>{box(0,0,0,w,h,d,c);for(let y=2.5;y<h-1.5;y+=3.1){box(0,y,0,w+.12,1.5,d+.12,v,0)}});torreV(-52,-40,17,16,38,0xdfe3e2,0x7fb2c0);torreV(54,-46,16,16,24,0xd9cfbd,0x6d8794);torreV(-56,28,15,13,14,0xd8c6ad,0x6d7f86);torreV(56,24,14,14,17,0xcfc4b2,0x71858c);
t.ronda(58,76,0,-14,(x,z)=>Math.hypot(x+52,z+40)>16&&Math.hypot(x-54,z+46)>16&&Math.hypot(x+56,z-28)>14&&Math.hypot(x-56,z-24)>14&&!(Math.abs(x)<42&&z>-56&&z<44));t.bosque([[-12,30,1.2],[2,32,1.1],[13,31,1.25],[-26,33,1.1],[27,32,1.2],[-20,38,1.3],[8,39,1.2]],undefined,()=>false);
t.cerros(0,[[330,26,70,0x8fb3bd,.8],[262,12,40,0x86a98a,1.1],[214,2,14,0x86a765,2.1]]);
return t.arma()}
