// Recorrido en primera persona, común para todos los lugares. Cada página pasa sus textos y pistas.
const $=s=>document.querySelector(s);
const LIC=[['CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/deed.es'],['CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/deed.es'],['CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/deed.es'],['CC BY 3.0','https://creativecommons.org/licenses/by/3.0/deed.es'],['CC BY 2.0','https://creativecommons.org/licenses/by/2.0/deed.es']];
export async function recorrido(CFG){
const PISTAS=CFG.pistas;
document.body.className='antes';
document.body.innerHTML=`<div id="vista" tabindex="0" aria-label="Escena 3D: ${CFG.nombre}. Usá las flechas para caminar y girar."></div>
<section id="entrada"><div><h1>${CFG.pregunta}</h1><p>${CFG.intro}</p><button id="entrar" disabled>Dibujando el lugar</button><small>${CFG.nota}</small></div></section>
<div id="arriba"><div id="pistas" aria-live="polite"><span></span><em style="font-style:normal"></em></div><div class="fila"><a class="b" href="index.html#${CFG.provincia}">Mapa</a><button class="b" id="guia">Recorrido guiado</button><button class="b" id="ayuda" aria-label="Cómo moverse">?</button></div></div>
<div id="palanca" aria-hidden="true"><i></i></div>
<aside id="ficha" aria-live="polite"><img alt=""><p class="cred"></p><div class="t" style="padding-top:12px"><h2></h2><p class="txt"></p><p class="preg"></p><p class="fte"></p><div class="fila"><button class="b" id="cerrar">Seguir caminando</button><button class="b" id="sig" style="background:var(--azul);color:#fff">Siguiente pista</button></div></div></aside>
<div id="aviso" role="status"></div>`;
const vistas=new Set();
function pistasUI(){$('#pistas span').innerHTML=PISTAS.map(p=>`<i class="${vistas.has(p.id)?'si':''}"></i>`).join('');$('#pistas em').textContent=`${vistas.size} de ${PISTAS.length}`}
pistasUI();
let tAv;function avisa(t,ms=4200){const a=$('#aviso');a.textContent=t;a.classList.add('ve');clearTimeout(tAv);tAv=setTimeout(()=>a.classList.remove('ve'),ms)}
const dedo=matchMedia('(pointer:coarse)').matches,quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const comoMover=()=>avisa(dedo?'Palanca: caminar. Arrastrá la imagen: mirar.':'Flechas o W A S D: caminar. Arrastrá la imagen: mirar.',6500);

let THREE,ED;
try{[THREE,ED]=await Promise.all([import('three'),import(CFG.modelo)])}catch(e){console.error(e);$('#entrar').textContent='No se pudo cargar el visor. Recargá la página.';return}
const cont=$('#vista');let R;
try{R=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'})}catch(e){$('#entrar').textContent='Este navegador no muestra 3D';return}
cont.appendChild(R.domElement);
const E=new THREE.Scene(),C=new THREE.PerspectiveCamera(62,1,.1,900);C.rotation.order='YXZ';E.background=new THREE.Color(0x9fcfe2);
let q=Math.min(devicePixelRatio||1,dedo?1.6:2),sucio=true;
const mide=()=>{const w=innerWidth,h=innerHeight;R.setPixelRatio(q);R.setSize(w,h);C.aspect=w/h;C.fov=w<h?76:62;C.updateProjectionMatrix();sucio=true};mide();addEventListener('resize',mide);
const bt=$('#entrar');await new Promise(f=>setTimeout(f,60));
try{
 const MOD=ED.construye();E.add(MOD);ED=MOD.userData;const[sx,sz,sr]=CFG.sombra;
 E.add(new THREE.HemisphereLight(0xffffff,0xf0d6a8,1.5));const s=new THREE.DirectionalLight(0xfff0d0,2.3);{const[lx,ly,lz]=CFG.luz??[-26,38,38];s.position.set(sx+lx,ly,sz+lz)}s.target.position.set(sx,0,sz);E.add(s.target);s.castShadow=true;s.shadow.mapSize.setScalar(dedo?2048:4096);Object.assign(s.shadow.camera,{left:-sr,right:sr,top:sr*.8,bottom:-sr*.8,near:-90,far:220});s.shadow.bias=-.0006;s.shadow.normalBias=.06;E.add(s);
 R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;R.shadowMap.autoUpdate=false;R.shadowMap.needsUpdate=true;
}catch(e){console.error(e);bt.textContent='No se pudo dibujar la escena. Recargá la página.';return}
bt.disabled=false;bt.textContent=CFG.entrar;

// posición: x,z en metros; yaw y pitch en radianes
const{suelo,CAJAS,REDONDOS}=ED;
const[LX0,LX1,LZ0,LZ1]=CFG.limites;
const libre=(x,z)=>{if(x<LX0||x>LX1||z<LZ0||z>LZ1)return false;for(const[a,b,c,d,j]of CAJAS){const m=j?.2:.27;if(x>a-m&&x<b+m&&z>c-m&&z<d+m)return false}for(const[a,b,q]of REDONDOS)if((x-a)**2+(z-b)**2<(q+.18)**2)return false;return true};
const pasa=(x,z,X,Z)=>libre(X,Z)&&Math.abs(suelo(X,Z)-suelo(x,z))<.12+1.1*Math.hypot(X-x,Z-z);
// ruta a pie: cuadrícula y búsqueda en anchura con costo, luego se enderezan los tramos
const RP=.35,RX=LX0,RZ=LZ0,RW=Math.ceil((LX1-LX0)/RP),RH=Math.ceil((LZ1-LZ0)/RP);let RL=null,RS;
function cuadricula(){RL=new Uint8Array(RW*RH);RS=new Float32Array(RW*RH);for(let j=0;j<RH;j++)for(let i=0;i<RW;i++){RL[j*RW+i]=1;RS[j*RW+i]=suelo(RX+i*RP,RZ+j*RP)}
 const tapa=(a,b,c,d,f)=>{for(let j=Math.max(0,Math.floor((c-RZ)/RP));j<=Math.min(RH-1,Math.ceil((d-RZ)/RP));j++)for(let i=Math.max(0,Math.floor((a-RX)/RP));i<=Math.min(RW-1,Math.ceil((b-RX)/RP));i++)if(f(RX+i*RP,RZ+j*RP))RL[j*RW+i]=0};
 for(const[a,b,c,d,j]of CAJAS){const m=j?.2:.27;tapa(a-m,b+m,c-m,d+m,(x,z)=>x>a-m&&x<b+m&&z>c-m&&z<d+m)}for(const[a,b,q]of REDONDOS){const r=q+.18;tapa(a-r,a+r,b-r,b+r,(x,z)=>(x-a)**2+(z-b)**2<r*r)}}
const recto=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(l/.15);let p=a;for(let i=1;i<=n;i++){const q=[a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n];if(!pasa(p[0],p[1],q[0],q[1]))return false;p=q}return true};
function ruta(a,b){if(recto(a,b))return[a,b];if(!RL)cuadricula();
 const cel=p=>{const i=Math.round((p[0]-RX)/RP),j=Math.round((p[1]-RZ)/RP);let m=-1,md=99;for(let v=-3;v<4;v++)for(let u=-3;u<4;u++){const k=(j+v)*RW+i+u;if(RL[k]&&u*u+v*v<md&&Math.abs(RS[k]-suelo(...p))<.5){md=u*u+v*v;m=k}}return m},A=cel(a),B=cel(b);if(A<0||B<0)return[a,b];
 const D=new Float32Array(RW*RH).fill(1e9),O=new Int32Array(RW*RH).fill(-1),Q=[];D[A]=0;Q[0]=[A];// cubetas por distancia
 for(let c=0;c<Q.length;c++)for(const k of Q[c]||[]){if(Math.floor(D[k])<c)continue;if(k===B){c=1e9;break}const i=k%RW,j=(k-i)/RW;for(let v=-1;v<2;v++)for(let u=-1;u<2;u++){if(!u&&!v||i+u<0||i+u>=RW||j+v<0||j+v>=RH)continue;const e=k+v*RW+u;if(!RL[e]||u&&v&&!(RL[k+u]&&RL[k+v*RW])||Math.abs(RS[e]-RS[k])>.3)continue;const d=D[k]+(u&&v?1.414:1);if(d<D[e]-1e-3){D[e]=d;O[e]=k;(Q[Math.floor(d)]??=[]).push(e)}}}
 if(O[B]<0)return[a,b];const P=[b];for(let k=B;k>=0;k=O[k])P.push([RX+k%RW*RP,RZ+Math.floor(k/RW)*RP]);P.push(a);P.reverse();
 const S=[P[0]];let i=0;while(i<P.length-1){let k=i+1;for(let s=Math.min(P.length-1,i+160);s>i+1;s-=s-i>30?6:1)if(recto(P[i],P[s])){k=s;break}S.push(P[k]);i=k}return S}
const Y={x:CFG.inicio[0],z:CFG.inicio[1],yaw:CFG.inicio[2],pitch:CFG.inicio[3]};let viaje=null,activa=null,vel=[0,0];
const mirar=(x,z,p)=>{const dx=p[0]-x,dz=p[2]-z,dy=p[1]-(suelo(x,z)+1.68);return[Math.atan2(-dx,-dz),Math.atan2(dy,Math.hypot(dx,dz))]};
const pts=PISTAS.map(p=>{const b=document.createElement('button');b.className='punto';b.innerHTML='<b></b>';b.firstChild.textContent=p.n;b.setAttribute('aria-label',p.n);b.onclick=()=>ir(p);cont.appendChild(b);return{p,b,v:new THREE.Vector3(...p.p)}});
function ir(p,luego){cierra(false);let[yw,pi]=mirar(p.v[0],p.v[1],p.p);yw=Y.yaw+((yw-Y.yaw+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;const d=Math.hypot(p.v[0]-Y.x,p.v[1]-Y.z);
 const R=ruta([Y.x,Y.z],p.v),L=[0];for(let i=1;i<R.length;i++)L.push(L[i-1]+Math.hypot(R[i][0]-R[i-1][0],R[i][1]-R[i-1][1]));const l=L.at(-1);
 viaje={R,L,l,b:{x:p.v[0],z:p.v[1],yaw:yw,pitch:pi},t:0,d:quieto?.01:Math.min(15,1.2+l/6),fin:()=>{abre(p);luego?.()}}}
const enRuta=(V,s)=>{s=Math.max(0,Math.min(V.l,s));let i=1;while(i<V.R.length-1&&V.L[i]<s)i++;const k=(s-V.L[i-1])/Math.max(1e-6,V.L[i]-V.L[i-1]),a=V.R[i-1],b=V.R[i];return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]};
const giro=(a,b)=>((b-a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;
function abre(p){activa=p;const f=$('#ficha'),im=f.querySelector('img');im.hidden=!p.u;f.querySelector('.cred').hidden=!p.u;if(p.u){im.src=`${CFG.id}-foto-${p.i||p.id}.jpg`;im.alt=p.n}f.style.setProperty('--oy',p.oy||'50%');f.querySelector('h2').textContent=p.n;f.querySelector('.txt').textContent=p.t;f.querySelector('.preg').textContent=p.q;f.querySelector('.fte').textContent='Fuente: '+p.f;if(p.u)f.querySelector('.cred').innerHTML=`Foto: <a href="${p.u}" target="_blank" rel="noopener">${p.c}</a>, <a href="${LIC[p.l??0][1]}" target="_blank" rel="noopener">${LIC[p.l??0][0]}</a>. Recortada.`;f.scrollTop=0;f.classList.add('abre');$('#aviso').classList.remove('ve');vistas.add(p.id);pistasUI();pts.find(o=>o.p===p).b.classList.add('si');
 const falta=PISTAS.some(o=>!vistas.has(o.id));$('#sig').textContent=falta?'Siguiente pista':'Terminar'}
function cierra(foco=true){$('#ficha').classList.remove('abre');activa=null;if(foco)cont.focus({preventScroll:true})}
const sigue=()=>{const i=activa?PISTAS.indexOf(activa):-1,o=[...PISTAS.slice(i+1),...PISTAS.slice(0,i+1)].find(p=>!vistas.has(p.id));if(o)ir(o);else{cierra();avisa(CFG.final,12000)}};
$('#cerrar').onclick=()=>cierra();$('#sig').onclick=sigue;$('#guia').onclick=()=>{if(vistas.size===PISTAS.length){vistas.clear();pts.forEach(o=>o.b.classList.remove('si'));pistasUI()}sigue()};$('#ayuda').onclick=comoMover;
bt.onclick=()=>{document.body.classList.remove('antes');$('#entrada').classList.add('fuera');cont.focus({preventScroll:true});comoMover()};

// mirar arrastrando
let ar=null;cont.addEventListener('pointerdown',e=>{if(e.target.closest('.punto'))return;ar=[e.pointerId,e.clientX,e.clientY];cont.setPointerCapture(e.pointerId);cont.classList.add('gira');viaje=null});
cont.addEventListener('pointermove',e=>{if(!ar||ar[0]!==e.pointerId)return;const k=(dedo?.0052:.0036);Y.yaw+=(e.clientX-ar[1])*k;Y.pitch=Math.max(-.7,Math.min(1.15,Y.pitch+(e.clientY-ar[2])*k));ar[1]=e.clientX;ar[2]=e.clientY});
for(const n of['pointerup','pointercancel'])cont.addEventListener(n,e=>{if(ar&&ar[0]===e.pointerId){ar=null;cont.classList.remove('gira')}});
// teclado
const T={};addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==='Escape')return cierra();if(!$('#entrada').classList.contains('fuera')||/^(BUTTON|A)$/.test(e.target.tagName)&&/^(Enter| )$/.test(e.key))return;T[e.code]=1;if(/^Arrow|^Key[WASD]$/.test(e.code)){viaje=null;e.preventDefault()}});addEventListener('keyup',e=>{T[e.code]=0});addEventListener('blur',()=>{for(const k in T)T[k]=0});
// palanca
const J=$('#palanca'),Jp=J.firstElementChild;let j=null,jv=[0,0];const jm=e=>{const r=J.getBoundingClientRect();let x=(e.clientX-r.left)/r.width*2-1,y=(e.clientY-r.top)/r.height*2-1;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}jv=[x,y];Jp.style.transform=`translate(${x*34}px,${y*34}px)`};
J.addEventListener('pointerdown',e=>{j=e.pointerId;J.setPointerCapture(j);viaje=null;jm(e)});J.addEventListener('pointermove',e=>{if(e.pointerId===j)jm(e)});for(const n of['pointerup','pointercancel'])J.addEventListener(n,()=>{j=null;jv=[0,0];Jp.style.transform=''});

let ofx=0,ofy=0;const encuadra=dt=>{const w=innerWidth,h=innerHeight,an=w>620,tx=activa&&an?Math.min(205,w*.2):0,ty=activa&&!an?h*.27:0,e=quieto?1:1-Math.exp(-dt*6);ofx+=(tx-ofx)*e;ofy+=(ty-ofy)*e;if(Math.abs(ofx)+Math.abs(ofy)>.5)C.setViewOffset(w,h,ofx,ofy,w,h);else if(C.view)C.clearViewOffset()};
let ult=performance.now(),lim=0,cu=0,ct=0;const V=new THREE.Vector3();
function paso(dt){
 if(viaje){viaje.t+=dt/viaje.d;const k=Math.min(1,viaje.t),V=viaje;const u=V.l*k*k*(3-2*k)*.35+V.l*k*.65,[x,z]=enRuta(V,u),q=V.l-u,ll=q<2.6||V.l<3;Y.x=x;Y.z=z;let ty=V.b.yaw,tp=V.b.pitch;if(!ll){const a=enRuta(V,u+2.2);ty=Math.atan2(x-a[0],z-a[1]);tp=0}const e=quieto?1:1-Math.exp(-dt*(ll?4.5:3.2)),g=giro(Y.yaw,ty);Y.yaw+=g*e;Y.pitch+=(tp-Y.pitch)*e;
  if(k>=1&&(Math.abs(g)<.012||V.t>1+1.4/V.d)){Y.x=V.b.x;Y.z=V.b.z;const f=V.fin;viaje=null;f?.()}}
 else{Y.yaw+=((T.ArrowLeft?1:0)-(T.ArrowRight?1:0))*1.5*dt;
  let ad=(T.ArrowUp||T.KeyW?1:0)-(T.ArrowDown||T.KeyS?1:0)-jv[1],la=(T.KeyD?1:0)-(T.KeyA?1:0)+jv[0];const l=Math.hypot(ad,la);if(l>1){ad/=l;la/=l}
  const v=(T.ShiftLeft||T.ShiftRight?6:3.2),e=1-Math.exp(-dt*9);vel[0]+=(ad*v-vel[0])*e;vel[1]+=(la*v-vel[1])*e;
  if(Math.hypot(...vel)>.02){const s=Math.sin(Y.yaw),c=Math.cos(Y.yaw),dx=(-s*vel[0]+c*vel[1])*dt,dz=(-c*vel[0]-s*vel[1])*dt;
   let va=false;for(const g of[0,.6,-.6,1.15,-1.15]){const k=Math.cos(g),m=Math.sin(g),f=g?Math.max(.45,k):1,ex=(dx*k-dz*m)*f,ez=(dx*m+dz*k)*f;if(pasa(Y.x,Y.z,Y.x+ex,Y.z+ez)&&(!g||libre(Y.x+ex*3,Y.z+ez*3))){Y.x+=ex;Y.z+=ez;va=true;break}}if(!va&&l>.5&&(Y.x<LX0+1||Y.x>LX1-1||Y.z<LZ0+1||Y.z>LZ1-1)&&performance.now()-lim>9000){lim=performance.now();avisa('Hasta aquí llega el dibujo.')}
   if(activa&&l>.3)cierra(false)}}
 encuadra(dt);C.position.set(Y.x,suelo(Y.x,Y.z)+1.68,Y.z);C.rotation.set(Y.pitch,Y.yaw,0);C.updateMatrixWorld()}
const tapado=(a,b,c,d)=>{for(const q of CAJAS){if(q[4])continue;let t0=0,t1=.97,x=c-a,z=d-b,s=1;for(const[o,v,m,n]of[[a,x,q[0],q[1]],[b,z,q[2],q[3]]]){if(Math.abs(v)<1e-6){if(o<m||o>n){s=0;break}}else{let p=(m-o)/v,r=(n-o)/v;if(p>r)[p,r]=[r,p];t0=Math.max(t0,p);t1=Math.min(t1,r);if(t0>t1){s=0;break}}}if(s)return true}return false};
function puntos(){const w=innerWidth,h=innerHeight;for(const o of pts){V.copy(o.v).project(C);const d=C.position.distanceTo(o.v),ve=V.z<1&&Math.abs(V.x)<1.05&&Math.abs(V.y)<1.05&&d<62&&!activa&&!tapado(Y.x,Y.z,o.v.x,o.v.z);o.b.style.visibility=ve?'visible':'hidden';if(ve){o.b.style.transform=`translate(${(V.x+1)*w/2}px,${(1-V.y)*h/2}px)`;o.b.classList.toggle('cerca',d<13&&!activa)}}}
let antes='';function cuadro(t){const dt=Math.min(.1,(t-ult)/1000);ult=t;paso(dt);
 const k=[Y.x,Y.z,Y.yaw,Y.pitch,ofx,ofy].map(n=>n.toFixed(4)).join()+!!activa;if(k===antes&&!sucio){cu=ct=0;return}antes=k;sucio=false;R.render(E,C);puntos();
 cu++;ct+=dt;if(ct>2.5){const f=cu/ct;if(f<24&&q>.7){q=Math.max(.7,q*.8);mide()}cu=ct=0}}
R.setAnimationLoop(cuadro);
window.__t={Y,ir,PISTAS,abre,cierra,paso,R,E,C,puntos,para:()=>R.setAnimationLoop(null),dib:()=>{paso(0);R.render(E,C);puntos()},libre,ruta,recto,pasa,suelo,estado:()=>!!viaje};
}
