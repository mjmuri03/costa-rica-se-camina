// Recorrido en primera persona, común para todos los lugares. Cada página pasa sus textos.
// Las obras de arte también: si trae obras:[…], aparece la lista por salas y una ficha para cada una.
// Las rutas también son opcionales: agrupan pistas y se eligen en un panel.
// Las pistas son opcionales: si la página trae pistas:[…], vuelven solas el contador, el recorrido guiado y las fichas.
const $=s=>document.querySelector(s);
const LIC=[['CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/deed.es'],['CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/deed.es'],['CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/deed.es'],['CC BY 3.0','https://creativecommons.org/licenses/by/3.0/deed.es'],['CC BY 2.0','https://creativecommons.org/licenses/by/2.0/deed.es'],['CC0 1.0','https://creativecommons.org/publicdomain/zero/1.0/deed.es']];
export async function recorrido(CFG){
const PISTAS=CFG.pistas??[],HAY=PISTAS.length>0,OBRAS=CFG.obras??[],ARTE=OBRAS.length>0,RUTAS=CFG.rutas??[],CRED=CFG.creditos,FIN=CFG.cierre??['#2f5d3f','#e4f0e4'];let sel=null;const lote=()=>sel?sel.ids.map(i=>PISTAS.find(p=>p.id===i)):PISTAS;
document.body.className='antes';
document.body.innerHTML=`<div id="arriba"><a class="b" id="inicio" href="index.html"><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M2.5 9.5 10 3l7.5 6.5M4.5 8.5V17h4v-5h3v5h4V8.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg><span>Volver al inicio</span></a><div class="fila">${HAY?'<div id="pistas" aria-live="polite"><span></span><em style="font-style:normal"></em></div><button class="b" id="guia">'+(RUTAS.length?'Rutas y pistas':'Recorrido guiado')+'</button>':''}${ARTE?`<button class="b" id="verobras" aria-expanded="false" aria-controls="lista">Obras de arte (${OBRAS.length})</button>`:''}<button class="b" id="ayuda">${HAY?'<span aria-hidden="true">?</span><span class="oculto">Cómo moverse</span>':'Cómo moverse'}</button></div></div>
<main id="escena"><div id="vista" tabindex="0" role="application" aria-label="Escena 3D: ${CFG.nombre}. Usá las flechas para caminar y girar. Con la tecla Tab llegás a los botones."></div>
<section id="entrada"><div><h1>${CFG.pregunta}</h1><p>${CFG.intro}</p><button id="entrar" disabled>Dibujando el lugar</button>${RUTAS.length?'<button id="entraruta" hidden>Hacer una ruta con pistas</button>':''}<small>${CFG.nota}</small></div></section></main>
<div id="palanca" aria-hidden="true"><i></i></div>
${HAY?`<aside id="ficha" aria-live="polite"><img alt=""><p class="cred"></p><div class="t" style="padding-top:12px"><h2></h2><p class="txt"></p><div class="cuerpo"></div><p class="preg"></p><p class="fte"></p><div class="fila"><button class="b" id="cerrar">Seguir caminando</button><button class="b" id="sig" style="background:var(--azul);color:#fff">Siguiente pista</button></div></div></aside>`:''}
${RUTAS.length?`<aside class="pl" id="rutas" aria-label="Rutas" inert><div class="cab"><h2 tabindex="-1">Elegí una ruta</h2><button class="b" data-x>Cerrar</button></div><p>Cada ruta tiene cuatro paradas y un cierre. En cada una hay algo que buscar, una ficha y preguntas para conversar.</p>${RUTAS.map((x,i)=>`<button class="ruta" data-r="${i}" style="--c:${x.c};--f:${x.f}"><b>${x.n}</b><span>${x.q}</span><em></em></button>`).join('')}<button class="ruta" data-r="-1" style="--c:${FIN[0]};--f:${FIN[1]}"><b>Las ${PISTAS.length} pistas</b><span>Todo el recorrido, en orden.</span><em></em></button>${CRED?'<button class="lk" id="vercred">Créditos y bibliografía</button>':''}</aside>`:''}
${CRED?`<aside class="pl" id="cred" aria-label="Créditos y bibliografía" inert><div class="cab"><h2 tabindex="-1">Créditos</h2><button class="b" data-x>Cerrar</button></div><p>Textos y pistas: Jimena Murillo Murillo.</p>${CRED.dibujo?`<h3>De dónde sale el dibujo</h3><p>${CRED.dibujo}</p>`:''}${[[CRED.titulo??'Estudios sobre el teatro',CRED.estudios],['Documentos de época',CRED.epoca],['De apoyo',CRED.apoyo]].map(([h,L])=>`<h3>${h}</h3><ul>${L.map(([t,u])=>`<li>${t}${u?` <a href="${u}" target="_blank" rel="noopener">Abrir</a>`:''}</li>`).join('')}</ul>`).join('')}<h3>De dónde sale cada pista</h3><ul>${CRED.donde.map(([a,b])=>`<li><b>${a}</b><br>${b}</li>`).join('')}</ul></aside>`:''}
${ARTE?`<button id="cartela" hidden><b></b><span></span><em>Ver ficha</em></button>
<aside id="lista" aria-label="Obras de arte" inert><div class="cab"><h2 tabindex="-1">Obras de arte</h2><button class="b" id="cierralista">Cerrar</button></div><p>Elegí una obra para caminar hasta ella y leer su ficha.</p>${[...new Set(OBRAS.map(o=>o.s))].map(s=>`<h3>${s}</h3><ul>${OBRAS.map((o,i)=>o.s===s?`<li><button data-i="${i}"><b>${o.t}</b><span>${o.a}, ${o.f}</span></button></li>`:'').join('')}</ul>`).join('')}<p class="fte">${CFG.obrasFuente??''}</p></aside>
<aside id="obra" aria-label="Ficha de la obra" inert><h2 tabindex="-1"></h2><dl></dl><p class="nota"></p><p class="como"></p><p class="fte"></p><div class="fila"><button class="b" id="cierraobra">Seguir caminando</button><button class="b" id="irobra">Verla de frente</button></div></aside>`:''}
<div id="aviso" role="status"></div>`;
let vistas=new Set();const VS={todo:vistas};// cada ruta lleva su propia cuenta
function pistasUI(){if(!HAY)return;const L=lote(),n=L.filter(p=>vistas.has(p.id)).length;$('#pistas').hidden=RUTAS.length>0&&!sel&&!n;$('#pistas span').innerHTML=L.map(p=>`<i class="${vistas.has(p.id)?'si':''}"></i>`).join('');$('#pistas em').textContent=`${n} de ${L.length}`;$('#pistas').style.setProperty('--ocre',sel?.c??'#a8793a');
 if(RUTAS.length)document.querySelectorAll('#rutas .ruta').forEach(b=>{const x=RUTAS[b.dataset.r],q=x?x.ids:PISTAS.map(p=>p.id),k=q.filter(i=>VS[x?.id??'todo']?.has(i)).length;b.querySelector('em').textContent=k?`Vas ${k} de ${q.length}`:''})}
pistasUI();
let tAv;function avisa(t,ms=4200){const a=$('#aviso');a.textContent=t;a.classList.add('ve');clearTimeout(tAv);tAv=setTimeout(()=>a.classList.remove('ve'),ms)}
const dedo=matchMedia('(pointer:coarse)').matches,quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const comoMover=()=>avisa(dedo?'Palanca: caminar. Arrastrá la imagen: mirar.':'Flechas o W A S D: caminar. Arrastrá la imagen: mirar. Escape: ir a Volver al inicio.',6500);

let THREE,ED;
try{[THREE,ED]=await Promise.all([import('three'),import(CFG.modelo)])}catch(e){console.error(e);$('#entrar').textContent='No se pudo cargar el visor. Recargá la página.';return}
const cont=$('#vista');let R;
try{R=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'})}catch(e){$('#entrar').textContent='Este navegador no muestra 3D';return}
cont.appendChild(R.domElement);
const E=new THREE.Scene(),C=new THREE.PerspectiveCamera(62,1,.1,900);C.rotation.order='YXZ';E.background=new THREE.Color(0x9fcfe2);
let q=Math.min(devicePixelRatio||1,dedo?1.6:2),sucio=true;
const mide=()=>{const w=innerWidth,h=innerHeight;R.setPixelRatio(q);R.setSize(w,h);C.aspect=w/h;C.fov=w<h?76:62;C.updateProjectionMatrix();sucio=true};mide();addEventListener('resize',mide);
let HEMI;const bt=$('#entrar');await new Promise(f=>setTimeout(f,60));
try{
 const MOD=ED.construye();E.add(MOD);ED=MOD.userData.suelo?MOD.userData:{suelo:ED.suelo??CFG.suelo,CAJAS:ED.CAJAS??CFG.cajas,REDONDOS:ED.REDONDOS??CFG.redondos};const[sx,sz,sr]=CFG.sombra;
 HEMI=new THREE.HemisphereLight(0xffffff,0xf0d6a8,1.5);E.add(HEMI);const s=new THREE.DirectionalLight(0xfff0d0,2.3);{const[lx,ly,lz]=CFG.luz??[-26,38,38];s.position.set(sx+lx,ly,sz+lz)}s.target.position.set(sx,0,sz);E.add(s.target);s.castShadow=true;s.shadow.mapSize.setScalar(dedo?2048:4096);Object.assign(s.shadow.camera,{left:-sr,right:sr,top:sr*.8,bottom:-sr*.8,near:-90,far:220});s.shadow.bias=-.0006;s.shadow.normalBias=.06;E.add(s);
 R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;R.shadowMap.autoUpdate=false;R.shadowMap.needsUpdate=true;
}catch(e){console.error(e);bt.textContent='No se pudo dibujar la escena. Recargá la página.';return}
bt.disabled=false;bt.textContent=CFG.entrar;if(RUTAS.length)$('#entraruta').hidden=false;

// posición: x,z en metros; yaw y pitch en radianes
const{suelo,CAJAS,REDONDOS}=ED;
const[LX0,LX1,LZ0,LZ1]=CFG.limites;
const NIV=!!CFG.niveles,alto=(x,z,y)=>NIV?suelo(x,z,y??LY):suelo(x,z);let LY=CFG.inicio[4]??0;// con niveles, el piso depende de la altura a la que se viene
const fuera=(q,i,y)=>q[i]!==undefined&&(y<q[i]||y>=q[i+1]);
const libre=(x,z,y=LY)=>{if(x<LX0||x>LX1||z<LZ0||z>LZ1||CFG.tapado?.(x,z))return false;for(const k of CAJAS){const[a,b,c,d,j]=k,m=j?.2:.27;if(x>a-m&&x<b+m&&z>c-m&&z<d+m&&!(NIV&&fuera(k,5,y)))return false}for(const k of REDONDOS){const[a,b,q]=k;if((x-a)**2+(z-b)**2<(q+.18)**2&&!(NIV&&fuera(k,3,y)))return false}if(NIV){const b=alto(x,z,y);if(alto(x,z,b+1.3-.55)>b+.02)return false}return true};
const pasa=(x,z,X,Z,y=LY)=>{const h=alto(x,z,y);return libre(X,Z,h)&&Math.abs(alto(X,Z,h)-h)<.12+1.1*Math.hypot(X-x,Z-z)};
// ruta a pie: cuadrícula y búsqueda en anchura con costo, luego se enderezan los tramos
const RP=.35,RX=LX0,RZ=LZ0,RW=Math.ceil((LX1-LX0)/RP),RH=Math.ceil((LZ1-LZ0)/RP);let RL=null,RS;
function cuadricula(){RL=new Uint8Array(RW*RH);RS=new Float32Array(RW*RH);for(let j=0;j<RH;j++)for(let i=0;i<RW;i++){RL[j*RW+i]=1;RS[j*RW+i]=suelo(RX+i*RP,RZ+j*RP)}
 const tapa=(a,b,c,d,f)=>{for(let j=Math.max(0,Math.floor((c-RZ)/RP));j<=Math.min(RH-1,Math.ceil((d-RZ)/RP));j++)for(let i=Math.max(0,Math.floor((a-RX)/RP));i<=Math.min(RW-1,Math.ceil((b-RX)/RP));i++)if(f(RX+i*RP,RZ+j*RP))RL[j*RW+i]=0};
 for(const[a,b,c,d,j]of CAJAS){const m=j?.2:.27;tapa(a-m,b+m,c-m,d+m,(x,z)=>x>a-m&&x<b+m&&z>c-m&&z<d+m)}for(const[a,b,q]of REDONDOS){const r=q+.18;tapa(a-r,a+r,b-r,b+r,(x,z)=>(x-a)**2+(z-b)**2<r*r)}if(CFG.tapado)tapa(LX0,LX1,LZ0,LZ1,CFG.tapado)}
let llega=0;const recto=(a,b,y=a[2]??LY)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(l/.15);let p=a;for(let i=1;i<=n;i++){const q=[a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n];if(!pasa(p[0],p[1],q[0],q[1],y))return false;y=alto(q[0],q[1],alto(p[0],p[1],y));p=q}llega=y;return true};
// ruta con varios niveles: cada celda se guarda junto con la altura a la que se llega
function rutaN(a,b,y0=LY){const by=b[2]??alto(b[0],b[1],0),N=new Map(),Q=[],cel=(p,y)=>{let m=null,md=99;for(let v=-2;v<3;v++)for(let u=-2;u<3;u++){const i=Math.round((p[0]-RX)/RP)+u,j=Math.round((p[1]-RZ)/RP)+v,x=RX+i*RP,z=RZ+j*RP,h=alto(x,z,y);if(Math.abs(h-y)<.6&&libre(x,z,h)&&u*u+v*v<md){md=u*u+v*v;m=[i,j,h]}}return m},key=(i,j,h)=>(j*RW+i)*64+Math.round(h*2),A=cel(a,alto(a[0],a[1],y0)),B=cel(b,by);if(!A||!B)return[a,b];const kb=key(...B),L=new Map(),li=(i,j,h)=>{const k=key(i,j,h);let v=L.get(k);if(v===undefined)L.set(k,v=libre(RX+i*RP,RZ+j*RP,h));return v};
 const est=(i,j)=>{const p=Math.abs(i-B[0]),q=Math.abs(j-B[1]);return(Math.max(p,q)+.414*Math.min(p,q))*.999};
 N.set(key(...A),{d:0,o:null,p:A});Q[Math.floor(est(...A))]=[key(...A)];let hay=null;
 for(let c=0;c<Q.length&&!hay;c++)for(const k of Q[c]||[]){const n=N.get(k);if(Math.floor(n.d+est(...n.p))<c)continue;if(k===kb){hay=n;break}const[i,j,h]=n.p;for(let v=-1;v<2;v++)for(let u=-1;u<2;u++){if(!u&&!v||i+u<0||i+u>=RW||j+v<0||j+v>=RH)continue;const H=alto(RX+(i+u)*RP,RZ+(j+v)*RP,h);if(Math.abs(H-h)>.32||!li(i+u,j+v,H)||u&&v&&!(li(i+u,j,h)&&li(i,j+v,h)))continue;const K=key(i+u,j+v,H),d=n.d+(u&&v?1.414:1),w=N.get(K);if(!w||d<w.d-1e-3){N.set(K,{d,o:n,p:[i+u,j+v,H]});(Q[Math.max(c,Math.floor(d+est(i+u,j+v)))]??=[]).push(K)}}}
 if(!hay)return[a,b];const P=[[b[0],b[1],by]];for(let n=hay;n;n=n.o)P.push([RX+n.p[0]*RP,RZ+n.p[1]*RP,n.p[2]]);P.push([a[0],a[1],alto(a[0],a[1],y0)]);P.reverse();const S=[P[0]];let i=0;while(i<P.length-1){let k=i+1;for(let s=Math.min(P.length-1,i+90);s>i+1;s-=s-i>30?6:1)if(recto(P[i],P[s])&&Math.abs(llega-P[s][2])<.1){k=s;break}S.push(P[k]);i=k}return S}
function ruta(a,b){if(NIV)return rutaN(a,b);if(recto(a,b))return[a,b];if(!RL)cuadricula();
 const cel=p=>{const i=Math.round((p[0]-RX)/RP),j=Math.round((p[1]-RZ)/RP);let m=-1,md=99;for(let v=-3;v<4;v++)for(let u=-3;u<4;u++){const k=(j+v)*RW+i+u;if(RL[k]&&u*u+v*v<md&&Math.abs(RS[k]-suelo(...p))<.5){md=u*u+v*v;m=k}}return m},A=cel(a),B=cel(b);if(A<0||B<0)return[a,b];
 const D=new Float32Array(RW*RH).fill(1e9),O=new Int32Array(RW*RH).fill(-1),Q=[];D[A]=0;Q[0]=[A];// cubetas por distancia
 for(let c=0;c<Q.length;c++)for(const k of Q[c]||[]){if(Math.floor(D[k])<c)continue;if(k===B){c=1e9;break}const i=k%RW,j=(k-i)/RW;for(let v=-1;v<2;v++)for(let u=-1;u<2;u++){if(!u&&!v||i+u<0||i+u>=RW||j+v<0||j+v>=RH)continue;const e=k+v*RW+u;if(!RL[e]||u&&v&&!(RL[k+u]&&RL[k+v*RW])||Math.abs(RS[e]-RS[k])>.3)continue;const d=D[k]+(u&&v?1.414:1);if(d<D[e]-1e-3){D[e]=d;O[e]=k;(Q[Math.floor(d)]??=[]).push(e)}}}
 if(O[B]<0)return[a,b];const P=[b];for(let k=B;k>=0;k=O[k])P.push([RX+k%RW*RP,RZ+Math.floor(k/RW)*RP]);P.push(a);P.reverse();
 const S=[P[0]];let i=0;while(i<P.length-1){let k=i+1;for(let s=Math.min(P.length-1,i+160);s>i+1;s-=s-i>30?6:1)if(recto(P[i],P[s])){k=s;break}S.push(P[k]);i=k}return S}
const Y={x:CFG.inicio[0],z:CFG.inicio[1],yaw:CFG.inicio[2],pitch:CFG.inicio[3]};let viaje=null,activa=null,vel=[0,0];
const mirar=(x,z,p,yy=alto(x,z))=>{const dx=p[0]-x,dz=p[2]-z,dy=p[1]-(yy+1.68);return[Math.atan2(-dx,-dz),Math.atan2(dy,Math.hypot(dx,dz))]};
const pts=PISTAS.map(p=>{const b=document.createElement('button');b.className='punto';b.innerHTML='<b></b>';b.firstChild.textContent=p.num?`${p.num}. ${p.n}`:p.n;b.setAttribute('aria-label',p.n);b.onclick=()=>ir(p);cont.appendChild(b);return{p,b,v:new THREE.Vector3(...p.p)}});
function ir(p,luego,al=abre){cierra(false);let[yw,pi]=mirar(p.v[0],p.v[1],p.p,alto(p.v[0],p.v[1],p.v[2]));yw=Y.yaw+((yw-Y.yaw+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;const d=Math.hypot(p.v[0]-Y.x,p.v[1]-Y.z);
 const R=ruta([Y.x,Y.z],p.v),L=[0];for(let i=1;i<R.length;i++)L.push(L[i-1]+Math.hypot(R[i][0]-R[i-1][0],R[i][1]-R[i-1][1]));const l=L.at(-1);
 viaje={R,L,l,b:{x:p.v[0],z:p.v[1],yaw:yw,pitch:pi},t:0,d:quieto?.01:Math.min(15,1.2+l/6),fin:()=>{al(p);luego?.()}}}
const enRuta=(V,s)=>{s=Math.max(0,Math.min(V.l,s));let i=1;while(i<V.R.length-1&&V.L[i]<s)i++;const k=(s-V.L[i-1])/Math.max(1e-6,V.L[i]-V.L[i-1]),a=V.R[i-1],b=V.R[i];return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]};
const giro=(a,b)=>((b-a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;
const neg=s=>s.replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>');
function abre(p){activa=p;const f=$('#ficha'),im=f.querySelector('img');if(p.ficha){const x=sel??RUTAS.find(r=>r.ids.includes(p.id)&&p.id!=='cierre')??{},fin=p.id==='cierre';f.style.setProperty('--c',fin?FIN[0]:x.c);f.style.setProperty('--f',fin?FIN[1]:x.f)}
 f.classList.toggle('nueva',!!p.ficha);f.querySelector('.cuerpo').innerHTML=p.ficha?`${p.cit.map(([a,b])=>`<blockquote>${Array.isArray(b)?b.map(l=>`<p>${neg(l)}</p>`).join(''):`<p>${b}</p>`}${a?`<cite>${a}.</cite>`:''}</blockquote>`).join('')}${(p.img??[]).map(([a,t,c])=>`<figure><a href="./${a}" target="_blank" rel="noopener"><img src="./${a}" alt="${t.replace(/"/g,'&quot;')}"></a><figcaption>${c}</figcaption></figure>`).join('')}${p.doc.length?`<p class="docs">${p.doc.map(([a,u])=>`<a href="${u}" target="_blank" rel="noopener">${a}</a>`).join('')}</p>`:''}<details><summary>Ficha ${p.num}<span>Saber más</span></summary><div>${p.ficha.map(s=>`<p>${s}</p>`).join('')}</div></details><p><b class="tc">${p.qt}</b> ${p.q}</p>${p.ver?`<ul>${p.ver.map(s=>`<li class="vr">${s}</li>`).join('')}</ul><p>${p.q2}</p>`:''}<h3>Para conversar</h3><ul>${p.preg.map(s=>`<li>${s}</li>`).join('')}</ul><p class="pal"><b>${p.pal[0]}:</b> ${p.pal[1]}</p>`:'';const hay=p.u||p.mia;im.hidden=!hay;f.querySelector('.cred').hidden=!hay;if(hay){im.src=`${CFG.id}-foto-${p.i||p.id}.jpg`;im.alt=p.n}f.style.setProperty('--oy',p.oy||'50%');f.querySelector('h2').textContent=p.n;if(p.ficha)f.querySelector('.txt').innerHTML='<b class="tc">Buscá.</b> '+p.t;else f.querySelector('.txt').textContent=p.t;f.querySelector('.preg').textContent=p.ficha?'':p.q;f.querySelector('.fte').textContent=p.ficha?'':'Fuente: '+p.f;if(p.mia)f.querySelector('.cred').textContent=`Foto: ${p.mia}. Recortada.`;else if(p.u)f.querySelector('.cred').innerHTML=`Foto: <a href="${p.u}" target="_blank" rel="noopener">${p.c}</a>, <a href="${LIC[p.l??0][1]}" target="_blank" rel="noopener">${LIC[p.l??0][0]}</a>. Recortada.`;f.scrollTop=0;f.classList.add('abre');$('#aviso').classList.remove('ve');vistas.add(p.id);pistasUI();pts.find(o=>o.p===p).b.classList.add('si');
 const falta=lote().some(o=>!vistas.has(o.id));$('#sig').textContent=falta?'Siguiente pista':'Terminar'}
function cierra(foco=true){$('#ficha')?.classList.remove('abre');cierraPl();if(ARTE){panel('#obra',false);lista(false)}activa=null;if(foco)cont.focus({preventScroll:true})}
// obras de arte: lista por salas, cartela de la que se tiene enfrente y ficha
const panel=(id,v)=>{const e=$(id);e.classList.toggle('abre',v);e.inert=!v};
function lista(v){panel('#lista',v);$('#verobras').setAttribute('aria-expanded',v)}
let cerca=null;
function abreObra(o){lista(false);activa=o;const e=$('#obra');e.querySelector('h2').textContent=o.t;
 e.querySelector('dl').innerHTML=[['Artista',o.a],['Fecha aproximada',o.f],['Técnica',o.te],['Medidas',o.m],['Ubicación oficial',o.l],['Serie',o.r]].filter(d=>d[1]).map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('');
 const n=e.querySelector('.nota');n.textContent=o.n??'';n.hidden=!o.n;e.querySelector('.como').innerHTML=`<b>En este recorrido:</b> ${o.c}`;e.querySelector('.fte').innerHTML=`Fuente: <a href="${o.u}" target="_blank" rel="noopener">ficha del inventario oficial</a>`;
 e.scrollTop=0;panel('#obra',true);$('#cartela').hidden=true;$('#aviso').classList.remove('ve');e.querySelector('h2').focus({preventScroll:true})}
const visita=o=>ir(o,null,abreObra);
function cartela(){let m=null,ma=.24;if(!activa&&!viaje&&!document.querySelector('.pl.abre')&&!$('#lista').classList.contains('abre')&&!$('#aviso').classList.contains('ve')&&$('#entrada').classList.contains('fuera')){C.getWorldDirection(V);for(const o of OBRAS){if(!o.h&&Math.abs(alto(o.v[0],o.v[1],o.v[2])-LY)>1)continue;const x=o.p[0]-C.position.x,y=o.p[1]-C.position.y,z=o.p[2]-C.position.z,d=Math.hypot(x,y,z);if(d>17)continue;const a=Math.acos(Math.min(1,(x*V.x+y*V.y+z*V.z)/d))+d*.003;if(a<ma&&(o.q&&d<11||!pared(o))){ma=a;m=o}}}
 if(m===cerca&&$('#cartela').hidden===!m)return;cerca=m;const k=$('#cartela');k.hidden=!m;if(m){k.children[0].textContent=m.t;k.children[1].textContent=`${m.a}, ${m.f}`}}
// paredes del mismo piso entre la persona y la obra; los muebles y pedestales no cuentan
const pared=o=>{for(const k of CAJAS){if(k[4]||k[1]-k[0]<2.2&&k[3]-k[2]<2.2&&Math.min(k[1]-k[0],k[3]-k[2])>.35||NIV&&fuera(k,5,LY))continue;if(corta(k,Y.x,Y.z,o.p[0],o.p[2],.9))return true}return false};
const cierraPl=()=>document.querySelectorAll('.pl.abre').forEach(e=>{e.classList.remove('abre');e.inert=true});
const abrePl=id=>{cierra(false);viaje=null;pistasUI();const e=$(id);e.classList.add('abre');e.inert=false;e.scrollTop=0;$('#aviso').classList.remove('ve');e.querySelector('h2').focus({preventScroll:true})};
const sigue=()=>{const L=lote(),i=activa?L.indexOf(activa):-1,o=[...L.slice(i+1),...L.slice(0,i+1)].find(p=>!vistas.has(p.id));if(o)ir(o);else{cierra();avisa(sel?.fin??CFG.final,12000)}};
function toma(x){sel=x;vistas=VS[x?.id??'todo']??=new Set();if(lote().every(p=>vistas.has(p.id)))vistas.clear();pts.forEach(o=>{o.b.style.setProperty('--azul',sel?.c??'');o.b.classList.toggle('si',vistas.has(o.p.id))});activa=null;pistasUI();cont.focus({preventScroll:true});sigue()}
if(ARTE){$('#verobras').onclick=()=>{if($('#lista').classList.contains('abre'))return cierra();cierra(false);viaje=null;lista(true);$('#lista h2').focus({preventScroll:true})};$('#cierralista').onclick=()=>{cierra(false);$('#verobras').focus()};$('#lista').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b){cont.focus({preventScroll:true});visita(OBRAS[b.dataset.i])}});$('#cartela').onclick=()=>cerca&&abreObra(cerca);$('#cierraobra').onclick=()=>cierra();$('#irobra').onclick=()=>visita(activa)}
$('#ayuda').onclick=comoMover;if(HAY){$('#cerrar').onclick=()=>cierra();$('#sig').onclick=sigue;$('#guia').onclick=()=>{if(RUTAS.length)return $('#rutas').classList.contains('abre')?cierra():abrePl('#rutas');if(vistas.size===PISTAS.length){vistas.clear();pts.forEach(o=>o.b.classList.remove('si'));pistasUI()}sigue()}}
document.querySelectorAll('.pl [data-x]').forEach(b=>b.onclick=()=>{cierra(false);$('#guia').focus()});if(RUTAS.length){$('#rutas').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(b){cierraPl();toma(RUTAS[b.dataset.r]??null)}});if(CRED)$('#vercred').onclick=()=>abrePl('#cred');$('#entraruta').onclick=()=>{bt.onclick();abrePl('#rutas')}}
bt.onclick=()=>{document.body.classList.remove('antes');$('#entrada').classList.add('fuera');$('#entrada').inert=true;cont.focus({preventScroll:true});comoMover()};

// mirar arrastrando
let ar=null;cont.addEventListener('pointerdown',e=>{if(e.target.closest('.punto'))return;ar=[e.pointerId,e.clientX,e.clientY];cont.setPointerCapture(e.pointerId);cont.classList.add('gira');viaje=null});
cont.addEventListener('pointermove',e=>{if(!ar||ar[0]!==e.pointerId)return;const k=(dedo?.0052:.0036);Y.yaw+=(e.clientX-ar[1])*k;Y.pitch=Math.max(-.7,Math.min(1.15,Y.pitch+(e.clientY-ar[2])*k));ar[1]=e.clientX;ar[2]=e.clientY});
for(const n of['pointerup','pointercancel'])cont.addEventListener(n,e=>{if(ar&&ar[0]===e.pointerId){ar=null;cont.classList.remove('gira')}});
// teclado
const T={};addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==='Escape'){if(document.querySelector('.pl.abre')){cierra(false);return $('#guia').focus()}if(ARTE&&$('#lista').classList.contains('abre')){cierra(false);return $('#verobras').focus()}if(activa)return cierra();viaje=null;return $('#inicio').focus()}if(!$('#entrada').classList.contains('fuera')||/^(BUTTON|A|SUMMARY)$/.test(e.target.tagName)&&/^(Enter| )$/.test(e.key))return;if(ARTE&&e.key==='Enter'&&e.target===cont&&cerca&&!activa){e.preventDefault();return abreObra(cerca)}if(e.target.closest?.('#lista,#obra,#ficha,.pl')&&/^Arrow|^Page|^Home|^End/.test(e.code))return;T[e.code]=1;if(/^Arrow|^Key[WASD]$/.test(e.code)){viaje=null;e.preventDefault()}});addEventListener('keyup',e=>{T[e.code]=0});addEventListener('blur',()=>{for(const k in T)T[k]=0});
// palanca
const J=$('#palanca'),Jp=J.firstElementChild;let j=null,jv=[0,0];const jm=e=>{const r=J.getBoundingClientRect();let x=(e.clientX-r.left)/r.width*2-1,y=(e.clientY-r.top)/r.height*2-1;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}jv=[x,y];Jp.style.transform=`translate(${x*34}px,${y*34}px)`};
J.addEventListener('pointerdown',e=>{j=e.pointerId;J.setPointerCapture(j);viaje=null;jm(e)});J.addEventListener('pointermove',e=>{if(e.pointerId===j)jm(e)});for(const n of['pointerup','pointercancel'])J.addEventListener(n,()=>{j=null;jv=[0,0];Jp.style.transform=''});

let ofx=0,ofy=0;const encuadra=dt=>{const w=innerWidth,h=innerHeight,an=w>620,tx=activa&&an?Math.min(205,w*.2):0,ty=activa&&!an?h*.27:0,e=quieto?1:1-Math.exp(-dt*6);ofx+=(tx-ofx)*e;ofy+=(ty-ofy)*e;if(Math.abs(ofx)+Math.abs(ofy)>.5)C.setViewOffset(w,h,ofx,ofy,w,h);else if(C.view)C.clearViewOffset()};
let ult=performance.now(),lim=0,cu=0,ct=0;const V=new THREE.Vector3();
function paso(dt){
 if(viaje){viaje.t+=dt/viaje.d;const k=Math.min(1,viaje.t),V=viaje;const u=V.l*k*k*(3-2*k)*.35+V.l*k*.65,[x,z]=enRuta(V,u),q=V.l-u,ll=q<2.6||V.l<3;if(NIV)for(let e=V.s??0;e<u;e+=.08)LY=alto(...enRuta(V,e),LY);V.s=u;Y.x=x;Y.z=z;let ty=V.b.yaw,tp=V.b.pitch;if(!ll){const a=enRuta(V,u+2.2);ty=Math.atan2(x-a[0],z-a[1]);tp=0}const e=quieto?1:1-Math.exp(-dt*(ll?4.5:3.2)),g=giro(Y.yaw,ty);Y.yaw+=g*e;Y.pitch+=(tp-Y.pitch)*e;
  if(k>=1&&(Math.abs(g)<.012||V.t>1+1.4/V.d)){Y.x=V.b.x;Y.z=V.b.z;const f=V.fin;viaje=null;f?.()}}
 else{Y.yaw+=((T.ArrowLeft?1:0)-(T.ArrowRight?1:0))*1.5*dt;
  let ad=(T.ArrowUp||T.KeyW?1:0)-(T.ArrowDown||T.KeyS?1:0)-jv[1],la=(T.KeyD?1:0)-(T.KeyA?1:0)+jv[0];const l=Math.hypot(ad,la);if(l>1){ad/=l;la/=l}
  const v=(T.ShiftLeft||T.ShiftRight?6:3.2),e=1-Math.exp(-dt*9);vel[0]+=(ad*v-vel[0])*e;vel[1]+=(la*v-vel[1])*e;
  if(Math.hypot(...vel)>.02){const s=Math.sin(Y.yaw),c=Math.cos(Y.yaw),dx=(-s*vel[0]+c*vel[1])*dt,dz=(-c*vel[0]-s*vel[1])*dt;
   let va=false;for(const g of[0,.6,-.6,1.15,-1.15]){const k=Math.cos(g),m=Math.sin(g),f=g?Math.max(.45,k):1,ex=(dx*k-dz*m)*f,ez=(dx*m+dz*k)*f;if(pasa(Y.x,Y.z,Y.x+ex,Y.z+ez)&&(!g||libre(Y.x+ex*3,Y.z+ez*3))){Y.x+=ex;Y.z+=ez;va=true;break}}if(!va&&l>.5&&(Y.x<LX0+1||Y.x>LX1-1||Y.z<LZ0+1||Y.z>LZ1-1)&&performance.now()-lim>9000){lim=performance.now();avisa('Hasta aquí llega el dibujo.')}
   if(activa&&l>.3)cierra(false)}}
 LY=alto(Y.x,Y.z);encuadra(dt);if(CFG.dentro){const d=CFG.dentro(Y.x,Y.z,LY),q=typeof d==='number'?d:d?CFG.luzDentro??2.6:1.5;if(Math.abs(q-HEMI.intensity)>.01){HEMI.intensity+=(q-HEMI.intensity)*(quieto?1:1-Math.exp(-dt*3));sucio=true}}C.position.set(Y.x,LY+1.68,Y.z);C.rotation.set(Y.pitch,Y.yaw,0);C.updateMatrixWorld()}
const corta=(q,a,b,c,d,fin=.97)=>{let t0=0,t1=fin,x=c-a,z=d-b,s=1;for(const[o,v,m,n]of[[a,x,q[0],q[1]],[b,z,q[2],q[3]]]){if(Math.abs(v)<1e-6){if(o<m||o>n){s=0;break}}else{let p=(m-o)/v,r=(n-o)/v;if(p>r)[p,r]=[r,p];t0=Math.max(t0,p);t1=Math.min(t1,r);if(t0>t1){s=0;break}}}return !!s};
const tapado=(a,b,c,d)=>CAJAS.some(q=>!q[4]&&corta(q,a,b,c,d));
function puntos(){const w=innerWidth,h=innerHeight;for(const o of pts){V.copy(o.v).project(C);const d=C.position.distanceTo(o.v),ve=V.z<1&&Math.abs(V.x)<1.05&&Math.abs(V.y)<1.05&&d<(o.p.ficha?34:62)&&!activa&&(!sel||sel.ids.includes(o.p.id))&&(NIV&&o.p.ficha?(CFG.abierto||Math.abs(alto(o.p.v[0],o.p.v[1],o.p.v[2])-LY)<1.2)&&!pared(o.p):!tapado(Y.x,Y.z,o.v.x,o.v.z));o.b.style.visibility=ve?'visible':'hidden';if(ve){o.b.style.transform=`translate(${(V.x+1)*w/2}px,${(1-V.y)*h/2}px)`;o.b.classList.toggle('cerca',d<13&&!activa)}}}
let antes='',tc=0;function cuadro(t){const dt=Math.min(.1,(t-ult)/1000);ult=t;{const n=NIV?Math.ceil(dt/.034)||1:1;for(let i=0;i<n;i++)paso(dt/n)}if(ARTE&&t-tc>150){tc=t;cartela()}
 const k=[Y.x,Y.z,Y.yaw,Y.pitch,ofx,ofy].map(n=>n.toFixed(4)).join()+!!activa;if(k===antes&&!sucio){cu=ct=0;return}antes=k;sucio=false;R.render(E,C);puntos();
 cu++;ct+=dt;if(ct>2.5){const f=cu/ct;if(f<24&&q>.7){q=Math.max(.7,q*.8);mide()}cu=ct=0}}
R.setAnimationLoop(cuadro);
window.__t={luz:v=>HEMI.intensity=v,get LY(){return LY},set LY(v){LY=v},rutaN,alto,Y,ir,PISTAS,abre,cierra,paso,R,E,C,puntos,para:()=>R.setAnimationLoop(null),dib:()=>{paso(0);R.render(E,C);puntos()},libre,ruta,recto,pasa,suelo,estado:()=>!!viaje,OBRAS,visita,abreObra,cartela,RUTAS,toma,get activa(){return activa}};
}
