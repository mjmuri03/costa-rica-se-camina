// Costa Rica se camina. Los recorridos se agregan en modelos.json; aquí no hay que tocar nada.
(async()=>{
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const plano=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),clave=s=>plano(s).trim().replace(/\s+/g,'-');
const COLOR={'san-jose':'#eeb56a',alajuela:'#bfd488',cartago:'#e5a48c',heredia:'#8fc08a',guanacaste:'#f3d47d',puntarenas:'#dfe09a',limon:'#7cc3aa'};
const TINTA='#2b2118',quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const baja=async u=>{const r=await fetch(u);if(!r.ok)throw new Error(u+' '+r.status);return r.json()};
let M,P,V;
try{[M,P,V]=await Promise.all([baja('modelos.json'),baja('mapa/provincias.json'),baja('mapa/vecinos.json')])}
catch(e){console.error(e);$('#vacio').hidden=false;$('#vacio').textContent='No se pudo leer la lista de recorridos. Revisá que modelos.json esté bien escrito y recargá la página.';return}
const provs=P.features.map(f=>f.properties);
const mods=M.modelos.map(m=>({...m,prov:clave(m.provincia),texto:plano([m.titulo,m.lugar,m.canton,m.provincia,m.epoca,m.tipo,m.resumen,...(m.temas||[])].join(' '))}));
for(const m of mods)if(!provs.some(p=>p.id===m.prov))console.warn(`Revisá la provincia de «${m.titulo}»: ${m.provincia}`);
const E={prov:null,q:''};let ubicando=false;
// dónde va escrito el nombre de cada provincia
const ROT={'san-jose':[9.7,-84.2],alajuela:[10.6,-84.52],cartago:[9.79,-83.66],heredia:[10.45,-84.02],guanacaste:[10.5,-85.38],puntarenas:[8.93,-83.2],limon:[9.72,-83.08]};
const cuantos=n=>n===1?'1 recorrido':`${n} recorridos`;
const pasa=(m,sinProv)=>(sinProv||!E.prov||m.prov===E.prov)&&plano(E.q).split(/\s+/).every(t=>m.texto.includes(t));

/* ---- mapa ---- */
const mapa=L.map('mapa',{zoomControl:false,scrollWheelZoom:false,minZoom:6,maxZoom:18,zoomSnap:.25,maxBounds:[[3,-92],[15.5,-76]],maxBoundsViscosity:.8,zoomAnimation:!quieto,fadeAnimation:!quieto});
mapa.attributionControl.setPrefix(false);
L.control.zoom({position:innerWidth>1000?'bottomright':'bottomleft',zoomInTitle:'Acercar',zoomOutTitle:'Alejar'}).addTo(mapa);
const PAIS=L.latLngBounds([8.03,-85.95],[11.22,-82.55]);
const ancho=()=>innerWidth>1000;
const margen=()=>ancho()?{paddingTopLeft:[$('#panel').getBoundingClientRect().right+18,24],paddingBottomRight:[24,40]}:{padding:[8,14]};
const encuadra=(b,z)=>mapa[quieto?'fitBounds':'flyToBounds'](b,{...margen(),maxZoom:z||17,duration:.8});
mapa.fitBounds(PAIS,margen());
for(const[n,z]of[['vecinos',200],['canto',210],['tierra',220],['rotulos',500]]){mapa.createPane(n).style.zIndex=z}
L.geoJSON(V,{pane:'vecinos',renderer:L.svg({pane:'vecinos',padding:.5}),interactive:false,style:{fillColor:'#c3dfe6',fillOpacity:1,color:'#8db9c9',weight:1}}).addTo(mapa);
const canto=L.geoJSON(P,{pane:'canto',renderer:L.svg({pane:'canto',padding:.5}),interactive:false,style:{fillColor:'#8a6236',fillOpacity:1,color:TINTA,weight:2.5,lineJoin:'round'}}).addTo(mapa);
const capas={};
const tierra=L.geoJSON(P,{pane:'tierra',renderer:L.svg({pane:'tierra',padding:.5}),style:f=>({className:'prov',fillColor:COLOR[f.properties.id],fillOpacity:1,color:TINTA,weight:1.6,lineJoin:'round'}),
 onEachFeature:(f,c)=>{const p=f.properties;capas[p.id]=c;
  c.on({click:e=>{if(ubicando)return;L.DomEvent.stop(e);elige(p.id,true)},mouseover:()=>{if(E.prov!==p.id)c.setStyle({fillColor:'#fff'})},mouseout:()=>pinta()});
  L.tooltip({pane:'rotulos',permanent:true,direction:'center',className:'rotulo',interactive:false}).setLatLng(ROT[p.id]||p.rotulo).setContent(esc(p.nombre)).addTo(mapa)}});
const calles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{minZoom:12,maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'});
tierra.addTo(mapa);calles.addTo(mapa);
function pinta(){const z=mapa.getZoom(),op=z>=13?0:1;for(const p of provs){const s=E.prov===p.id;capas[p.id].setStyle({fillColor:COLOR[p.id],fillOpacity:op,opacity:1,color:op?TINTA:'#1d4763',weight:s?4:op?1.6:3});if(s)capas[p.id].bringToFront()}
 canto.setStyle({fillOpacity:op,opacity:op});$('#mapa').classList.toggle('cerca',z>=11.5);$('#mapa').classList.toggle('lejos',z<7.6);$('#todo').hidden=!E.prov&&mapa.getBounds().contains(PAIS.pad(-.12))}
// los recorridos muy juntos se agrupan; al acercar el mapa se separan
let pines=[];
function pines_(){pines.forEach(p=>p.remove());pines=[];const g=[];
 for(const m of mods.filter(m=>pasa(m))){const p=mapa.latLngToLayerPoint([m.lat,m.lng]),h=g.find(h=>h.p.distanceTo(p)<56);h?h.m.push(m):g.push({p,m:[m]})}
 for(const{m}of g){const a=m[0],t=m.length>1?`${m.length} recorridos juntos`:a.titulo;
  const k=L.marker([a.lat,a.lng],{title:t,alt:t,keyboard:true,riseOnHover:true,icon:L.divIcon({className:'fig',iconSize:[78,79],iconAnchor:[39,77],popupAnchor:[0,-74],html:`<img src="${esc(a.figura)}" alt="">${m.length>1?`<b>${m.length}</b>`:''}`})}).addTo(mapa);
  if(m.length>1&&mapa.getZoom()<17.5)k.on('click',()=>encuadra(L.latLngBounds(m.map(q=>[q.lat,q.lng])).pad(.4)));
  else k.bindPopup(m.map(q=>`<img src="${esc(q.imagen)}" alt=""><div><h3>${esc(q.titulo)}</h3><p>${esc(q.lugar)}, ${esc(q.canton)}</p><a class="ir" href="${esc(q.enlace)}">Entrar al recorrido</a></div>`).join(''),{maxWidth:290,autoPanPadding:[20,20]});
  pines.push(k)}}
mapa.on('zoomend',()=>{pinta();if(!mapa._popup?.isOpen())pines_()});mapa.on('moveend',pinta);
mapa.on('focus click',()=>mapa.scrollWheelZoom.enable());mapa.on('mouseout',()=>mapa.scrollWheelZoom.disable());

/* ---- galería ---- */
// silueta de cada provincia, sacada del mismo mapa
const silueta=fs=>{let ps=fs.flatMap(f=>f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates).filter(p=>p[0][0][1]>7.5);const xs=ps.flatMap(p=>p[0].map(c=>c[0]*.985)),ys=ps.flatMap(p=>p[0].map(c=>-c[1]));const x0=Math.min(...xs),y0=Math.min(...ys),w=Math.max(...xs)-x0,h=Math.max(...ys)-y0,k=68/Math.max(w,h),dx=(74-w*k)/2,dy=(72-h*k)/2;
 return`<svg viewBox="0 0 74 72" aria-hidden="true">${ps.map(p=>`<path d="M${p[0].map(c=>((c[0]*.985-x0)*k+dx).toFixed(1)+' '+((-c[1]-y0)*k+dy).toFixed(1)).join('L')}Z"/>`).join('')}</svg>`};
$('#provs').innerHTML=[{id:'',nombre:'Todo el país'},...provs].map(p=>`<button data-p="${p.id}" style="--c:${COLOR[p.id]||'#d9973f'}">${silueta(p.id?P.features.filter(f=>f.properties.id===p.id):P.features)}<span>${esc(p.nombre)}</span><small></small></button>`).join('');
$('#provs').onclick=e=>{const b=e.target.closest('button');if(b)elige(b.dataset.p||null)};
function galeria(){const v=mods.filter(m=>pasa(m)),n=provs.find(p=>p.id===E.prov)?.nombre;
 $('#tit').textContent=(n?`Recorridos en ${n}`:'Todos los recorridos')+(E.q.trim()?` con «${E.q.trim()}»`:'');
 for(const b of $('#provs').children){const id=b.dataset.p,c=mods.filter(m=>pasa(m,true)&&(!id||m.prov===id)).length;b.setAttribute('aria-pressed',(E.prov||'')===id);b.querySelector('small').textContent=c?cuantos(c):'Sin recorridos'}
 $('#lista').className=v.length===1?'uno':'';
 $('#lista').innerHTML=v.map(m=>`<a href="${esc(m.enlace)}"><img src="${esc(m.imagen)}" alt="Ilustración 3D: ${esc(m.titulo)}" loading="lazy" width="1600" height="1000"><div><h3>${esc(m.titulo)}</h3><p class="d">${esc(m.lugar)}, ${esc(m.canton)}. ${esc(m.epoca)}</p><p>${esc(m.resumen)}</p><span class="ir">Entrar al recorrido</span></div></a>`).join('');
 const x=$('#vacio');x.hidden=!!v.length;if(!v.length){x.innerHTML='<span></span><button></button>';x.firstChild.textContent=E.q.trim()?`No hay recorridos con «${E.q.trim()}»${n?` en ${n}`:''}. Probá con un lugar, una época o un tipo de edificio.`:`Todavía no hay recorridos en ${n}.`;x.lastChild.textContent='Ver todos los recorridos';x.lastChild.onclick=()=>{$('#q').value=E.q='';sugiere();elige(null)}}}
function elige(id,baja){E.prov=id;galeria();pines_();mapa.closePopup();pinta();
 if(id)encuadra(id==='puntarenas'?[[8.03,-85.2],[10.35,-82.75]]:capas[id].getBounds(),10);else encuadra(PAIS);
 try{history.replaceState(null,'',id?'#'+id:location.pathname+location.search)}catch(e){}
 if(baja)setTimeout(()=>$('#galeria').scrollIntoView({behavior:quieto?'auto':'smooth'}),quieto?0:650)}
$('#todo').onclick=()=>elige(null);

/* ---- buscador ---- */
function sugiere(){const q=plano(E.q).trim(),u=$('#sale');if(!q){u.innerHTML='';return}
 const a=mods.filter(m=>pasa(m,true)).slice(0,5).map(m=>({m,b:m.titulo,s:`${m.canton}, ${m.epoca}`})),b=provs.filter(p=>plano(p.nombre).startsWith(q)).map(p=>({p,b:p.nombre,s:`Provincia, ${cuantos(mods.filter(m=>m.prov===p.id).length)}`}));
 const t=[...b,...a];u.innerHTML=t.length?t.map((r,i)=>`<li><button type="button" data-i="${i}"><b>${esc(r.b)}</b>${esc(r.s)}</button></li>`).join(''):'<li><p>Nada con ese nombre todavía.</p></li>';
 u.onclick=e=>{const k=e.target.closest('button');if(!k)return;const r=t[k.dataset.i];u.innerHTML='';if(r.p){$('#q').value=E.q='';elige(r.p.id,true)}else{E.prov=null;galeria();mapa.setView([r.m.lat,r.m.lng],mapa.getZoom(),{animate:false});encuadra(L.latLng(r.m.lat,r.m.lng).toBounds(500),16.5);mapa.once('moveend',()=>{pines_();pines.find(p=>p.getLatLng().equals([r.m.lat,r.m.lng]))?.openPopup()})}}}
$('#q').oninput=e=>{E.q=e.target.value;sugiere();galeria();pines_()};
$('#busca').onsubmit=e=>{e.preventDefault();$('#sale').innerHTML='';$('#q').blur();$('#galeria').scrollIntoView({behavior:quieto?'auto':'smooth'})};
$('#q').onkeydown=e=>{if(e.key==='Escape')$('#sale').innerHTML='';if(e.key==='ArrowDown'){$('#sale button')?.focus();e.preventDefault()}};
$('#sale').onkeydown=e=>{const b=[...$('#sale').querySelectorAll('button')],i=b.indexOf(document.activeElement);if(e.key==='ArrowDown')b[i+1]?.focus();else if(e.key==='ArrowUp')(b[i-1]||$('#q')).focus();else return;e.preventDefault()};
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#busca'))$('#sale').innerHTML=''});

/* ---- ubicar un modelo nuevo: agregar #ubicar al final de la dirección ---- */
const dentro=([y,x],f)=>(f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates).some(p=>{let d=false;const r=p[0];for(let i=0,j=r.length-1;i<r.length;j=i++)if((r[i][1]>y)!==(r[j][1]>y)&&x<(r[j][0]-r[i][0])*(y-r[i][1])/(r[j][1]-r[i][1])+r[i][0])d=!d;return d});
let marca;mapa.on('click',e=>{if(!ubicando)return;const{lat,lng}=e.latlng,f=P.features.find(f=>dentro([lat,lng],f));marca?.remove();marca=L.circleMarker(e.latlng,{radius:9,color:TINTA,weight:3,fillColor:'#fff',fillOpacity:1}).addTo(mapa);
 $('#ubicar pre').textContent=`"provincia": "${f?f.properties.nombre:'fuera del mapa'}",\n"lat": ${lat.toFixed(5)},\n"lng": ${lng.toFixed(5)},`});
$('#ubicar button').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText($('#ubicar pre').textContent);b.textContent='Copiado'}catch(x){getSelection().selectAllChildren($('#ubicar pre'));b.textContent='Seleccionado, copialo'}setTimeout(()=>b.textContent='Copiar',1800)};
const ruta=()=>{const h=location.hash.slice(1);ubicando=h==='ubicar';$('#ubicar').hidden=!ubicando;if(ubicando)$('#ubicar pre').textContent='Tocá un punto en el mapa.';return provs.some(p=>p.id===h)?h:null};
addEventListener('hashchange',()=>{const p=ruta();if(p!==E.prov)elige(p)});
const p0=ruta();E.prov=p0;galeria();pines_();pinta();if(p0)elige(p0);
let an=innerWidth;addEventListener('resize',()=>{if(innerWidth!==an){an=innerWidth;mapa.invalidateSize();if(!E.prov)mapa.fitBounds(PAIS,margen())}});
window.__s={mapa,E,elige,mods,galeria,pines_};
})();
