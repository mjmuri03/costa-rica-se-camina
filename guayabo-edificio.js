// Monumento Nacional Guayabo, Turrialba. Planta calcada de la planimetría de Fonseca (1979), publicada en el informe de Alarcón (UCR, 2015).
// Alzados a partir de las fotos de Jimena Murillo (2023). Metros; 0,0 es el centro del montículo 1; -z mira hacia la calzada Caragra (sureste).
import {T,taller,K,azar,ss,mix,tela,mancha} from './taller.js';
const PI=Math.PI,hyp=Math.hypot;
const dentro=(P,x,z)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[d,e]=P[j];if((b>z)!==(e>z)&&x<(d-a)*(z-b)/(e-b)+a)c=!c}return c};
const dseg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v)));return hyp(x-a[0]-u*t,z-a[1]-v*t)};
const dlin=(P,x,z)=>{let d=1e9;for(let i=1;i<P.length;i++)d=Math.min(d,dseg(x,z,P[i-1],P[i]));return d};
const inter=(L,v)=>{if(v<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(v<=L[i][0])return mix(L[i-1][1],L[i][1],(v-L[i-1][0])/(L[i][0]-L[i-1][0]));return L.at(-1)[1]};
/* montículos: x, z, radio, alto, abombado (número del plano) */
const M=[[-27,-33.4,15,1.05,.7,28],[-32.6,-10.5,4.4,.5,.12,2],[-46.5,-10.5,5.4,.55,.15,3],[-36.4,2,4.6,.6,.15,4],[-25.8,2.8,4.4,.6,.15,5],[-41.4,12.6,4.1,.5,.12,6],[-34,26.5,12.4,.75,.35,7],[-6,28.7,8.6,.85,.3,8],[-33.6,61,9.4,.7,.35,9],[-38.2,76.6,5.2,.6,.15,10],[-19.4,78.6,4.6,.65,.15,15],[-12.2,86.6,4.2,.5,.12,16],[-3.1,76.9,5.6,.6,.2,20],[1.9,64.9,4.5,.5,.15,21],[23.7,76.6,5.8,.65,.2,22],[17.5,61,5.8,.7,.2,23],[14.6,49.4,5.4,.6,.2,24],[27.1,43.7,3.9,.5,.12,25],[37.6,50.4,4.8,.5,.15,26],[-52.7,116.7,4.7,.6,.15,12],[-19.2,-78.4,4.3,.95,.15,31],[-21.2,-88.6,4.3,.95,.15,32],[-4,-83.9,4.5,.95,.15,33],[-8.4,-95.4,4.3,.95,.15,34]];
const R1=14;// montículo 1: 28 m de diámetro y 2,76 m de alto (Garnier y Troyo, 2002)
const m1=d=>d>R1?0:d>R1-1.1?1.15:2.05+.71*(1-Math.min(1,d/(R1-1.6))**2);
/* calzada Caragra y portal */
const CA=[-19.2,-107.5],CB=[-41.5,-212],CU=(()=>{const l=hyp(CB[0]-CA[0],CB[1]-CA[1]);return[(CB[0]-CA[0])/l,(CB[1]-CA[1])/l,l]})();
const eje=(x,z)=>{const u=x-CA[0],v=z-CA[1];return[u*CU[0]+v*CU[1],-u*CU[1]+v*CU[0]]};// avance, costado
const deEje=(a,b)=>[CA[0]+CU[0]*a-CU[1]*b,CA[1]+CU[1]*a+CU[0]*b];
const PORT=[[-9.6,6.4,1.35],[9.6,6.4,1.35]];// costado del centro, medio ancho
const POZA=[[-34.8,97.2],[-30,94.6],[-26.2,101.4],[-27.2,105.4],[-31.4,105.8]],SED=[[2.4,105.6],[9.2,105],[10,113],[3.4,114]];
const cen=P=>[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length];
const s2=(x,z)=>z*.72+x*.69;
const base=(x,z)=>{const[a]=eje(x,z);let y=1.1*ss(35,105,z)+17*ss(84,128,s2(x,z))+.12*Math.sin(x*.13)*Math.cos(z*.11);y-=2.6*ss(0,104,a)+1.5*ss(107.2,110.6,a);
 y+=4*ss(-78,-112,x)*ss(-120,-60,z)+3*ss(46,80,x)*ss(-110,-60,z);
 y-=.55*(1-ss(5.4,6.7,hyp(x+61.3,z-102.6)));return y};
const llano=(x,z)=>{let h=0;const d=hyp(x,z);if(d<R1)h=m1(d);for(const[a,b,r,k,c]of M){const q=hyp(x-a,z-b);if(q<r)h=Math.max(h,k+c*(1-(q/r)**2))}
 const[a,b]=eje(x,z);if(a>-3&&a<107.5&&Math.abs(b)<3.25)h=.15;for(const[c,w,k]of PORT)if(a>101&&a<116&&Math.abs(b-c)<w)h=k+(a>107?1.5*ss(107.2,110.6,a):0);return h};
const terreno=(x,z)=>base(x,z)+llano(x,z);
/* bordes del claro según z */
const IZQ=[[-256,-37],[-246,-44],[-236,-54],[-212,-56],[-190,-45],[-120,-30],[-104,-32],[-90,-46],[-80,-66],[-50,-66],[-30,-54],[0,-56],[20,-58],[45,-62],[70,-62],[92,-78],[120,-76],[128,-40],[138,12],[146,26],[190,30]],DER=[[-256,-38],[-246,-31],[-236,-24],[-212,-24],[-190,-28],[-120,-11],[-104,-6],[-90,10],[-70,22],[-45,24],[-36,22],[-10,23],[10,24],[30,33],[45,46],[60,46],[85,34],[100,38],[118,52],[140,57],[150,50],[190,40]];
const MON=[53,-27],claro=(x,z)=>{let d=Math.min(x-inter(IZQ,z),inter(DER,z)-x);d=Math.max(d,9.5-hyp(x-MON[0],z-MON[1]),2-dseg(x,z,[18,-12],MON));return d};
export const MIRA=[42,136];
export function construye(){
const movil=matchMedia('(pointer:coarse)').matches;
const pinturaPiedra=(W,H,n,J,C,q)=>g=>{const R=azar(n);g.fillStyle=J;g.fillRect(0,0,W,H);
 for(let i=0;i<260;i++){g.fillStyle=['rgba(122,140,74,.55)','rgba(98,84,64,.4)','rgba(150,160,92,.4)'][i%3];const x=R()*W,y=R()*H,r=8+R()*22;for(const a of[-W,0,W])for(const b of[-H,0,H])if(x+a>-60&&x+a<W+60&&y+b>-60&&y+b<H+60)mancha(g,x+a,y+b,r,azar(i+5))}
 const F=Math.round(H/q),P=[];for(let j=0;j<F;j++){const m=Math.round(W/(q*1.18));for(let i=0;i<m;i++)P.push([(i+(j&1)*.5+(R()-.5)*.28)*W/m,(j+.5+(R()-.5)*.24)*H/F,R(),R()])}
 for(const[x,y,a,b]of P){if(a<.05)continue;const k=8,V=[],r0=q*(.44+.14*b),el=1.12+.3*a,an=(b-.5)*.9;for(let i=0;i<k;i++){const t=i/k*2*PI,r=r0*(.86+.22*Math.abs(Math.sin(i*2.7+a*9)));const u=Math.cos(t)*r*el,v=Math.sin(t)*r*.86;V.push([u*Math.cos(an)-v*Math.sin(an),u*Math.sin(an)+v*Math.cos(an)])}
  for(const ox of[-W,0,W])for(const oy of[-H,0,H]){const X=x+ox,Y=y+oy;if(X<-q*1.2||X>W+q*1.2||Y<-q*1.2||Y>H+q*1.2)continue;const tr=(d,e,s=1)=>{g.beginPath();for(let i=0;i<=k;i++){const p=V[i%k],n=V[(i+1)%k],mx=(p[0]+n[0])/2*s,my=(p[1]+n[1])/2*s;i?g.quadraticCurveTo(X+p[0]*s+d,Y+p[1]*s+e,X+mx+d,Y+my+e):g.moveTo(X+mx+d,Y+my+e)}g.closePath()};
   g.fillStyle='rgba(46,38,32,.55)';tr(3,5);g.fill();g.fillStyle=C[Math.floor(b*97)%C.length];tr(0,0);g.fill();g.lineWidth=3.2;g.strokeStyle='rgba(54,42,34,.8)';g.stroke();g.fillStyle='rgba(255,252,238,.2)';tr(-q*.06,-q*.08,.62);g.fill();if(a>.55){g.fillStyle=a>.8?'rgba(214,220,196,.55)':'rgba(120,134,84,.4)';mancha(g,X+(b-.5)*q*.4,Y+(a-.7)*q*.6,q*.13,azar(Math.floor(a*999)+2),8)}}}};
const GR=['#9d9a90','#8b8780','#aeaba0','#7c7570','#a39a90','#8f837b','#b9b7aa'];
const t=taller({terreno,dib:{cob:[5,5,()=>tela(1024,1024,pinturaPiedra(1024,1024,21,'#8d8a62',GR,118))],pared:[3,1.5,()=>tela(1024,512,pinturaPiedra(1024,512,9,'#4d443c',GR,92))]}});
const{en,box,caja,cil,palo,viga,roca,put,pone,at,cho,red,pisof,G,letrero}=t,R=azar(77);
/* ---------- zacate: dibujo que se repite, con tonos por zonas ---------- */
const pasto=tela(1024,1024,g=>{const Q=azar(4);g.fillStyle='#fbfbf2';g.fillRect(0,0,1024,1024);for(let i=0;i<70;i++){g.fillStyle=i%2?'rgba(226,232,196,.5)':'rgba(255,255,244,.6)';const x=Q()*1024,y=Q()*1024;for(const a of[-1024,0,1024])for(const b of[-1024,0,1024])mancha(g,x+a,y+b,40+i%7*9,azar(i+3))}g.lineCap='round';for(let i=0;i<1500;i++){const x=Q()*1024,y=Q()*1024,h=7+Q()*11;g.strokeStyle=['rgba(96,120,58,.34)','rgba(255,255,232,.7)','rgba(120,144,76,.3)'][i%3];g.lineWidth=2.2;for(const d of[-.4,.05,.45]){g.beginPath();g.moveTo(x+d*h*.4,y);g.quadraticCurveTo(x+d*h*.6,y-h*.6,x+d*h*1.3,y-h);g.stroke()}}});
const VER=[0x9db35a,0xa8ba62,0x93aa54,0xb3c06c].map(c=>new T.Color(c)),BOS=new T.Color(0x74803f),TIE=new T.Color(0xc3a57c);
const SENDA=[MIRA,[36,127],[28,119],[20,112],[14.5,103],[5,100.6],[-4,102.6],[-14,101]],SENDA2=[[17,-14],[24,-17],[34,-22],[47,-26]];
const tono=(x,z,o)=>{const k=.5+.5*Math.sin(x*.21+1.7*Math.sin(z*.13))*Math.cos(z*.17+.8*Math.sin(x*.09)),i=Math.min(2.999,k*3),c=o.copy(VER[Math.floor(i)]).lerp(VER[Math.floor(i)+1],Math.round((i%1)*2)/2);const d=claro(x,z);c.lerp(BOS,1-ss(-5,1.2,d));const q=Math.min(dlin(SENDA,x,z),dlin(SENDA2,x,z));if(q<1.5)c.lerp(TIE,1-ss(.8,1.5,q));return c};
const matP=t.toon({map:pasto,vertexColors:true,side:T.DoubleSide});
const mallaP=(xs,zs,f)=>{const p=[],u=[],c=[],ix=[],o=new T.Color(),n=xs.length;for(const z of zs)for(const x of xs){p.push(x,f(x,z),z);u.push(x/5,z/5);tono(x,z,o);c.push(o.r,o.g,o.b)}for(let j=0;j<zs.length-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i;ix.push(a,a+n,a+1,a+1,a+n,a+n+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(ix);g.computeVertexNormals();const m=new T.Mesh(g,matP);m.receiveShadow=true;m.userData.suelo=1;G.add(m);return m};
const lin=(a,b,p,F=[])=>{const l=[];let v=a;while(v<b){l.push(v);let q=p;for(const[c,d,e]of F)if(v>=c-p&&v<d)q=Math.min(q,e);v+=q}l.push(b);return l};
mallaP(lin(-150,130,3,[[-92,70,2.4],[-69,-54,1],[-38,-24,1.2]]),lin(-330,240,3.4,[[-226,190,2.5],[-222,-208,1],[94,111,1]]),(x,z)=>base(x,z)-(dentro(POZA,x,z)?.5:0));
/* tapas de zacate de los montículos */
const tapa=(cx,cz,rs,ys)=>{const n=Math.max(18,Math.round(rs.at(-1)*3)),p=[],u=[],c=[],ix=[],o=new T.Color();rs.forEach((r,k)=>{for(let i=0;i<=n;i++){const a=i/n*2*PI,x=cx+Math.cos(a)*r,z=cz+Math.sin(a)*r;p.push(x,base(x,z)+ys[k],z);u.push(x/5,z/5);tono(x,z,o);c.push(o.r,o.g,o.b)}});for(let k=0;k<rs.length-1;k++)for(let i=0;i<n;i++){const a=k*(n+1)+i,b=a+n+1;ix.push(a,a+1,b,b,a+1,b+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(ix);g.computeVertexNormals();const m=new T.Mesh(g,matP);m.castShadow=m.receiveShadow=true;m.userData.tapa=1;G.add(m)};
for(const[x,z,r,h,c]of M)tapa(x,z,[.01,r*.5,r*.8,r-.12],[h+c,h+c*.75,h+c*.36,h].map(v=>v+.02));
tapa(0,0,[.01,4,7.5,10.5,R1-1.5],[0,4,7.5,10.5,R1-1.6].map(d=>m1(d)+.03));tapa(0,0,[R1-1.6,R1-.12],[1.17,1.15]);
for(const[a,h]of[[R1-.45,1.14],[R1-1.62,2.04]]){const g=new T.CylinderGeometry(a,a+.1,h,56,1,true);put(at(g,0,base(0,0)+h/2,0),0x8f8a58,0)}
/* ---------- piedras en copias ---------- */
const PIE=[[],[],[]],TON=[0x9a978d,0x87837b,0xaeaba0,0x77706a,0x9c9288,0xbdbbae,0x8c7f77].map(c=>new T.Color(c));
const pie=(x,y,z,l,h,f,a=0,inc=0)=>PIE[PIE[0].length>PIE[1].length?1:PIE[1].length>PIE[2].length?2:0].push([x,y,z,l/2,h/2,f/2,a,inc]);
/* hilera(s) de piedra a lo largo de un camino; alt puede variar */
const muroP=(P,alt,o={})=>{const{e=.62,l=.95,h=.33,meter=0,f=base,hueco=()=>0}=o;let L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+hyp(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const tot=L.at(-1),en2=s=>{let i=1;while(i<P.length-1&&L[i]<s)i++;const k=(s-L[i-1])/(L[i]-L[i-1]||1);return[mix(P[i-1][0],P[i][0],k),mix(P[i-1][1],P[i][1],k),Math.atan2(-(P[i][1]-P[i-1][1]),P[i][0]-P[i-1][0])]};const A=typeof alt==='function'?alt:()=>alt;
 for(let c=0;c<14;c++){let s=(c&1)*l*.4;let hay=0;while(s<tot){const w=l*(.7+R()*.62),[x,z,a]=en2(Math.min(tot,s+w/2)),H=A(s+w/2,x,z);if(c*h<H-.1&&!hueco(x,z)){hay=1;const k=c*h,q=meter*c;pie(x+Math.sin(a)*q+(R()-.5)*.07,f(x,z)+k+h*.5,z+Math.cos(a)*q+(R()-.5)*.07,w*1.1,h*(1.12+R()*.3),e*(.9+R()*.3),a+(R()-.5)*.16,(R()-.5)*.12)}s+=w}if(!hay)break}};
const aro=(cx,cz,r,a0=0,a1=2*PI)=>{const n=Math.max(8,Math.round((a1-a0)*r/1.1)),P=[];for(let i=0;i<=n;i++){const a=mix(a0,a1,i/n);P.push([cx+Math.cos(a)*r,cz+Math.sin(a)*r])}return P};
/* gradas de piedra: x,z = pie de la escalinata, a = rumbo de subida, ancho abajo y arriba */
const HU=[];const grada=(x,z,a,w0,w1,l,h,n,y0=null)=>{const s=Math.sin(a),c=Math.cos(a),Y=y0??base(x,z);for(let i=0;i<n;i++){const k=(i+.5)/n,w=mix(w0,w1,k),y=Y+h*(i+1)/n,q=l*k,m=Math.max(2,Math.round(w/1.15));for(let j=0;j<m;j++){const b=((j+.5)/m-.5)*w;pie(x+s*q+c*b,y-.1,z+c*q-s*b,w/m*1.08,.3,l/n*1.5,a+(R()-.5)*.1,(R()-.5)*.05)}for(const e of[-1,1])for(let v=0;v<Math.ceil((y-Y)/.3);v++)pie(x+s*q+c*e*(w/2+.12),Y+.12+v*.3,z+c*q-s*e*(w/2+.12),l/n*1.35,.34,.6,a+PI/2,(R()-.5)*.1)}
 const g=new T.BoxGeometry(Math.min(w0,w1)*.96,h,l*.98);g.translate(0,-h/2,0);const p=g.attributes.position;for(let i=0;i<p.count;i++)if(p.getZ(i)<0)p.setY(i,Math.min(p.getY(i),-h));g.computeVertexNormals();g.rotateY(a);put(at(g,x+s*l/2,Y+h-.16,z+c*l/2),0x6b6259,0);
 HU.push((X,Z)=>{const u=(X-x)*s+(Z-z)*c,b=(X-x)*c-(Z-z)*s;return u>-.4&&u<l+.6&&Math.abs(b)<mix(w0,w1,Math.max(0,Math.min(1,u/l)))/2+.1});
 const m=l+Math.max(w0,w1);pisof(x-m,x+m,z-m,z+m,(X,Z)=>{const u=(X-x)*s+(Z-z)*c,b=(X-x)*c-(Z-z)*s;return u<0||u>l+1||Math.abs(b)>mix(w0,w1,Math.min(1,u/l))/2-.05?null:Y+h*Math.min(1,u/l)})};
/* montículo 1: escalinata menor hacia la Caragra y mayor hacia el oeste */
{const L=4.2;grada(-1.2,-(R1-1.6)-L,0,8.6,7,L,2.12,8);const a=PI*1.25,u=R1-1.6+5;grada(Math.SQRT1_2*u,Math.SQRT1_2*u,a,12.4,9.6,5,2.12,9);
 const roto=(x,z)=>{const b=Math.atan2(z,x);return b>-1.32&&b<-.1},hu=(x,z)=>HU.some(f=>f(x,z));
 muroP(aro(0,0,R1),(s,x,z)=>roto(x,z)?.35+.5*Math.abs(Math.sin(s*.7)):1.18,{hueco:hu,meter:.02,e:.8});muroP(aro(0,0,R1-1.25),(s,x,z)=>roto(x,z)?.55:.98,{hueco:hu,f:(x,z)=>base(x,z)+1.1,e:.75});
 for(let i=0;i<34;i++){const b=mix(-1.25,-.15,R()),r=R1+.3+R()*1.9;pie(Math.cos(b)*r,base(0,0)+.1,Math.sin(b)*r,.5+R()*.5,.3+R()*.2,.4+R()*.3,R()*3,(R()-.5)*.4)}}
grada(-19.6,-17.6,PI+.44,4.6,3.8,2.5,1.12,4);grada(-11,19.8,.513,3,2.6,1.7,.9,3);
for(const[x,z,r,h,c,n]of M){const g=r>8?.5:.42;muroP(aro(x,z,r),(s)=>h+.06-(n===3||n===26?.3*(Math.sin(s*.4)>.2):0),{hueco:(X,Z)=>HU.some(f=>f(X,Z)),e:.6+g*.2,l:r>8?1.05:.92})}
/* ---------- empedrados ---------- */
const empedrado=(P,dy=.05,paso=.55,f=base,ig)=>{const xs=P.map(p=>p[0]),zs=P.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),z0=Math.min(...zs),z1=Math.max(...zs),nx=Math.ceil((x1-x0)/paso),nz=Math.ceil((z1-z0)/paso),id={},p=[],u=[],ix=[];const v=(i,j)=>{const k=i+','+j;if(id[k]==null){id[k]=p.length/3;const x=x0+i*paso,z=z0+j*paso;p.push(x,f(x,z)+dy,z);u.push(x/5,z/5)}return id[k]};
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const x=x0+(i+.5)*paso,z=z0+(j+.5)*paso;if(!dentro(P,x,z)||!ig&&llano(x,z)>.2||dentro(POZA,x,z))continue;const a=v(i,j),b=v(i+1,j),c=v(i,j+1),d=v(i+1,j+1);ix.push(a,c,b,b,c,d)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();const m=new T.Mesh(g,mc);m.receiveShadow=true;m.userData.emp=1;G.add(m)};
const mc=t.toon({map:t.D.cob[2](),side:T.DoubleSide});
const Z1=l=>l.map(([a,b])=>[(a-583)/6.41,(b-732)/6.41]),Z2=l=>l.map(([a,b])=>[(a-583)/6.41,(b+108)/6.41]);
const E1=Z1([[470,600],[500,608],[545,590],[590,578],[640,592],[672,630],[690,680],[702,720],[697,790],[640,850],[610,862],[560,850],[520,815],[455,810],[420,815],[410,780],[447,760],[455,700],[468,660],[430,655],[430,612]]);
const E2=Z1([[450,808],[520,812],[515,850],[499,885],[499,1000],[455,1000],[452,885]]);
const E3=Z2([[415,160],[470,160],[470,235],[437,262],[440,330],[432,380],[425,420],[440,440],[445,480],[480,545],[448,580],[430,575],[400,560],[385,500],[352,470],[340,455],[372,400],[395,335],[430,300],[428,262],[405,235]]);
const E4=Z2([[222,520],[325,470],[352,468],[362,515],[300,535],[232,560]]);
const E5=[...Z2([[448,556],[606,582],[606,600],[440,582]]),];
const E6=[[9,105],[13,97],[15.5,92],[19,93],[14.5,100],[11.5,107]];
const PAL=[[-67,99.6],[-80,102.6],[-90,104],[-90,108.4],[-80,107],[-67.4,104.2]];
[E1,E2,E3,E4,E5,E6,PAL].forEach((e,i)=>empedrado(e,.05+i*.004));
const orilla=(P,h=.34,o={})=>muroP([...P,P[0]],h,{l:.86,e:.54,h:.34,hueco:(x,z)=>{let n=0;for(const[u,v]of[[.7,0],[-.7,0],[0,.7],[0,-.7]])if([E1,E2,E3,E4,E5,PAL].filter(q=>q!==P).some(q=>dentro(q,x+u,z+v)))n++;return n>1||llano(x,z)>.2||HU.some(f=>f(x,z))||P.no?.(x,z)},...o});
for(const e of[E1,E2,E3,E4,E5,E6,PAL])orilla(e,.3);
/* Caragra: bordes y piso levantado */
{const P=[deEje(-3,-3.25),deEje(107.6,-3.25),deEje(107.6,3.25),deEje(-3,3.25)];empedrado(P,.17,.6,base,1);for(const b of[-3.3,3.3]){const l=[];for(let i=0;i<=40;i++)l.push(deEje(mix(-3,107,i/40),b));muroP(l,.3,{l:.95,e:.62,h:.34})}
 // entrada entre los montículos en 8 y calzada corta de la plaza
 const Q=[deEje(-2,-3),[-15.2,-97],[-11.2,-88],[-11.4,-80],[-8,-68],[17,-72.4],[17.6,-69.2],[-7.2,-64.4],[-10.6,-66],[-14.4,-79],[-14.6,-89],[-17.4,-96],deEje(-2,3)];empedrado(Q,.06,.5);muroP(Q.slice(1,6),.3,{l:.75,e:.5});muroP(Q.slice(6,12),.3,{l:.75,e:.5});
 // portal: dos estructuras rectangulares y escalinata que baja
 for(const[c,w,h]of PORT){const q=[[101,c-w],[116,c-w],[116,c+w],[101,c+w],[101,c-w]],l=[];for(let i=0;i<4;i++)for(let k=0;k<8;k++)l.push(deEje(mix(q[i][0],q[i+1][0],k/8),mix(q[i][1],q[i+1][1],k/8)));l.push(l[0]);const alto=(x,z)=>terTop(x,z);function terTop(x,z){const[a]=eje(x,z);return h+(a>107?1.5*ss(107.2,110.6,a):0)}muroP(l,(s,x,z)=>alto(x,z)+.05,{l:.85,e:.7,h:.31});
  const g=new T.BufferGeometry(),n=8,p=[],u=[],cc=[],ix=[],o=new T.Color();for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const[x,z]=deEje(mix(101.1,115.9,j/n),mix(c-w+.1,c+w-.1,i/n));p.push(x,base(x,z)+terTop(x,z)+.04,z);u.push(x/5,z/5);tono(x,z,o);cc.push(o.r,o.g,o.b)}for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;ix.push(a,a+1,a+n+1,a+1,a+n+2,a+n+1)}g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setAttribute('color',new T.Float32BufferAttribute(cc,3));g.setIndex(ix);g.computeVertexNormals();const m=new T.Mesh(g,matP);m.castShadow=m.receiveShadow=true;m.userData.tapa=1;G.add(m)}
 const[px,pz]=deEje(112,0),a=Math.atan2(-CU[0],-CU[1]);grada(px,pz,a,6.2,6.2,4.3,1.62,7);
 empedrado([deEje(111.5,-1.2),deEje(136,-1.2),deEje(136,1.2),deEje(111.5,1.2)],.05,.5);for(const b of[-1.25,1.25])muroP([deEje(112.4,b),deEje(124,b),deEje(136,b)],.24,{l:.7,e:.42,h:.3})}
/* plaza principal (30), encierro (29) y restos bajos */
{const h=(P,a,o)=>muroP(P,a,{l:.8,e:.55,...o});h([[-23.8,-74.6],[-25.4,-71.6],[-22.6,-60.4]],.55);h([[-21.2,-58.8],[-10.6,-43.2],[11.2,-53.4]],.26);h([[11.4,-55.2],[9.6,-60],[6.4,-66.6]],.5);h([[5.4,-70.6],[2.2,-80.6],[-.6,-80.8]],.7);
 h([[-48.8,-51],[-62.9,-70.2],[-39,-81.4],[-27,-60.4]],.72,{e:.7});h([[-48.8,-51],[-44,-52.8]],.5);h(aro(-32,-10,6.4,2.2,3.6),.3);h([[-50,1.6],[-46.6,5.6]],.3);
 h([[14.4,29],[13.6,23.6],[20.6,21.6]],.32);h([[18.6,67.4],[27,69]],.3);h(aro(10,88,5.2,1.6,3.8),.3);h(aro(38.4,43,5.4,-2.4,-.4),.4);h(aro(-41,111,5.4,-1.5,.7),.42);h([[-71,96],[-66,92.4]],.4);h([[-70.6,109.6],[-62,113.6]],.4)}
/* plaza hundida (11) */
{const c=[-61.3,102.6];muroP(aro(...c,6.5),.62,{l:.8,e:.62,f:(x,z)=>base(x,z)-.1,hueco:(x,z)=>{const a=Math.atan2(z-c[1],x-c[0]);return Math.abs(a)<.42&&x>c[0]||Math.abs(Math.abs(a)-PI)<.3}});for(const[a,s]of[[-.12,1],[PI,1]])for(let i=0;i<3;i++)for(let j=-2;j<3;j++){const r=5.2+i*.5,b=a+j*.14;pie(c[0]+Math.cos(b)*r,base(c[0]+Math.cos(b)*r,c[1]+Math.sin(b)*r)+.05,c[1]+Math.sin(b)*r,.5,.24,.85,-b)}}
/* ---------- agua ---------- */
const agua=(P,y,c=0x4f8a8c)=>{const s=new T.Shape(P.map(([x,z])=>new T.Vector2(x,-z))),g=new T.ShapeGeometry(s);g.rotateX(-PI/2);put(at(g,0,y,0),c,0)};
{const c=cen(POZA),y=base(...c);agua(POZA,y-.2);for(let i=0;i<3;i++){const P=POZA.map(([x,z])=>[mix(c[0],x,1.02-i*.13),mix(c[1],z,1.02-i*.13)]);muroP([...P,P[0]],.28,{l:.8,e:.62,f:()=>y-.02-i*.17})}for(const[u,v]of[[0,0],[-1.6,-1.4],[1.2,1.8],[-1.2,2.4],[1.4,-1.8]])t.red(c[0]+u,c[1]+v,2);
 // puente de lajas grandes
 const L=Z2([[325,475],[360,445],[396,493],[360,517]]);for(let i=0;i<4;i++)for(let j=0;j<4;j++){const u=(i+.5)/4,v=(j+.5)/4,x=mix(mix(L[0][0],L[1][0],u),mix(L[3][0],L[2][0],u),v),z=mix(mix(L[0][1],L[1][1],u),mix(L[3][1],L[2][1],u),v);en(x,base(x,z)+.02,z,.78+(R()-.5)*.06,()=>box(0,0,0,1.62,.14,2.02,[0x9d9a90,0x8b8780,0xaeaba0,0x8f837b][(i*3+j)%4]))}}
{const c=cen(SED),y=base(...c);const q=k=>SED.map(([x,z])=>[mix(c[0],x,k),mix(c[1],z,k)]);empedrado(SED,.05,.45);muroP([...SED,SED[0]],.3,{l:.8,e:.6});muroP([...q(.42),q(.42)[0]],.34,{l:.62,e:.42});agua(q(.4),y+.14);t.red(...c,1.3)}
/* acueducto abierto: canal de la Chanchera, hoy cubierto de zacate */
{const C1=[[-60,37.6],[-52,40.4],[-44,41.6],[-32,41.4],[-22.4,41]],C2=[[-13,41.2],[-6,42],[2,42.8],[12,44.2]];for(const[C0,h]of[[C1,.52],[C2,.5]])for(const s of[-1,1]){const P=C0.map(([x,z],i)=>[x,z+s*(1.25+(C0===C2?.25*(i%2):0))]);muroP(P,(u)=>h-.12*Math.abs(Math.sin(u*.8)),{l:.95,e:.85})}
 for(const s of[-1,1])muroP([[-22.8,41+s*1.6],[-12.8,41.2+s*1.6]],.24,{l:.8});empedrado([[-22.8,39.2],[-12.6,39.4],[-12.6,43],[-22.8,42.8]],.1,.5);for(let i=0;i<7;i++)en(-21.6+i*1.32,base(-17,41)+.06,41.1,(R()-.5)*.08,()=>box(0,0,0,1.24,.16,2.5,[0x9d9a90,0x8f837b,0xaeaba0][i%3]));
 en(3.4,0,42.8,.1,()=>{});agua([[2.2,42.2],[5,42.4],[5,43.6],[2.2,43.4]],base(3,43)+.05,0x55504a)}
/* ---------- tumbas de cajón ---------- */
const laja=(x,z,l,h,e,a,inc=0,c=0x9b978c)=>en(x,base(x,z)+llano(x,z),z,a,()=>{const g=new T.BoxGeometry(l,h,e,3,1,1),p=g.attributes.position,Q=azar(Math.round(Math.abs(x*50+z*9))+3);for(let i=0;i<p.count;i++)if(p.getY(i)>0)p.setY(i,p.getY(i)-Q()*.12*h);g.rotateX(inc);g.computeVertexNormals();put(at(g,0,h*.34,0),c)});
const cajon=(x,z,l,w,a)=>{const s=Math.sin(a),c=Math.cos(a),q=(u,v)=>[x+c*u+s*v,z-s*u+c*v];for(const v of[-w/2,w/2])for(let i=0;i<Math.round(l/.8);i++){if(R()<.16)continue;const[X,Z]=q((i+.5)*.8-l/2,v);laja(X,Z,.74,.42+R()*.22,.1,a,(R()-.5)*.35,[0x9b978c,0xaeaba0,0x857f78][i%3])}for(const u of[-l/2,l/2]){const[X,Z]=q(u,0);laja(X,Z,w*.9,.5,.1,a+PI/2,(R()-.5)*.3)}const g=new T.BoxGeometry(l*.96,.05,w*.9);g.rotateY(a);put(at(g,x,base(x,z)+llano(x,z)+.035,z),0xa58d78,0)};
for(const[x,z,l,w,a]of[[6.6,-31.6,2.6,1.1,.2],[11.8,-34.2,2.4,1,.5],[2.4,-35.6,2.8,1.1,-.1],[14.2,-40.4,2.3,1,.9],[8.6,-40.8,2.6,1.1,.3],[-1.6,-41,2.2,1,.15],[17.6,-34,2.4,1,1.3]])cajon(x,z,l,w,a);
laja(5.8,-28.6,4.4,.62,.26,.06,-.35,0xb4b1a5);{const g=new T.BoxGeometry(4.2,.1,1.2);g.rotateY(.06);put(at(g,5.9,base(6,-28)+.06,-27.8),0xa9826c)}
for(const[x,z,a]of[[-42.8,60,1],[-41.2,63.6,1.1],[-39.6,66.8,1.2]])cajon(x+2.6,z-1.6,2,.9,a);
for(let i=0;i<46;i++){const x=mix(-4,20,R()),z=mix(-45,-27,R());if(hyp(x-3,z+31)<2)continue;pie(x,base(x,z)+.06,z,.3+R()*.5,.2+R()*.24,.25+R()*.3,R()*3,(R()-.5)*.6)}
/* piedra grande junto a la escalinata y piedras sueltas del plano */
roca(8.6,base(9,-19)+.3,-21.4,1.9,.9,1.15,0x8f8a80,4,3);red(8.6,-21.4,1.6);for(const[x,z]of[[6.4,-21],[7,-22.6],[10.8,-21.4],[5.6,-20.6]])pie(x,base(x,z)+.14,z,.9,.45,.7,R()*3);
/* ---------- monolito del jaguar y el lagarto: el grabado está simplificado ---------- */
en(MON[0],base(...MON),MON[1],-PI/2+.25,()=>{const g=new T.IcosahedronGeometry(1,3),p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const s=v=>Math.sign(v)*Math.abs(v)**.72;p.setXYZ(i,s(x)*1.75*(1-.1*y),s(y)*.82+.05*Math.sin(x*5),s(z)*.72)}g.computeVertexNormals();put(at(g,0,.68,0),0xb9bea2,0);
 const zc=(x,y)=>{const u=Math.min(.98,Math.abs(x/1.75)),v=Math.min(.98,Math.abs((y-.68)/.82));return .72*Math.max(0,1-(u**2.8+v**2.8))**.36+.015},tr=(P,r=.027)=>{for(let i=1;i<P.length;i++)palo([...P[i-1],zc(...P[i-1])],[...P[i],zc(...P[i])],r,0x7b8068,r,5)},es=(x,y,r0,v,s=1,a0=0)=>{const P=[];for(let i=0;i<=26;i++){const k=i/26,a=a0+s*k*v*2*PI,r=r0*(1-k*.8);P.push([x+Math.cos(a)*r,y+Math.sin(a)*r])}return P};
 tr(es(-1.05,.98,.27,1.4,-1,-2));tr([[-1.2,.74],[-.9,.6],[-.6,.72],[-.3,.62]]);tr(es(-.25,.84,.36,1,1));tr(es(-.33,.86,.12,1,1),.022);tr(es(.02,.9,.1,1,1),.022);tr([[-.1,.5],[.2,.42],[.5,.5],[.62,.74],[.55,1.02],[.3,1.18]]);tr([[.75,.42],[.86,.8],[.8,1.12]]);tr([[1,.45],[1.12,.8],[1.05,1.05]]);cho(-1.6,1.6,-.7,.7)});
/* ---------- rótulos de madera y barandas ---------- */
const MAD=0x35302c,rot=(id,x,z,a,L,w=1.1,h=.62)=>en(x,base(x,z)+(llano(x,z)>.2?0:llano(x,z)),z,a,()=>{for(const s of[-1,1])box(s*(w/2+.05),0,0,.09,1.75,.09,MAD);box(0,.95,0,w,h,.05,MAD);box(0,.32,0,w,.07,.06,MAD,0);en(0,1.76,0,0,()=>{const g=new T.BoxGeometry(w+.42,.06,.4);g.rotateX(.12);put(g,0x4a423b)});letrero(id,0,.97,.032,w-.06,h-.05,(g,W,H)=>{g.fillStyle='#2f2b29';g.fillRect(0,0,W,H);g.fillStyle='#f0a12c';g.textAlign='center';g.textBaseline='middle';let q=H/(L.length+.7);g.font=`700 ${q*.8}px "Josefin Sans",sans-serif`;while(Math.max(...L.map(s=>g.measureText(s).width))>W*.9){q*=.94;g.font=`700 ${q*.8}px "Josefin Sans",sans-serif`}L.forEach((s,i)=>g.fillText(s,W/2,H*(i+1)/(L.length+1)+q*.06))});cho(-w/2-.1,w/2+.1,-.1,.1,1)});
rot('r1',5.4,-26.2,0,['TUMBAS','TOMBS']);rot('r2',13.2,-12.4,PI*.75,['MONTÍCULO','CENTRAL'],.9,.7);rot('r3',-57,92.6,-.9,['CALZADA PALOMO','PALOMO ROAD'],1.3,.6);rot('r4',-23.2,98.4,1.2,['ACUEDUCTO INDÍGENA','TANQUE CAPTACIÓN'],1.2,.62);rot('r5',11.6,102.8,2.6,['ACUEDUCTO INDÍGENA','SEDIMENTADOR'],1.2,.62);rot('r6',8.4,-51.6,0,['PLAZA'],.9,.4);rot('r7',MON[0]-1.4,MON[1]-3.2,-1.25,['MONOLITO DEL','JAGUAR Y LAGARTO'],1.3,.62);
const baranda=P=>{for(let i=1;i<P.length;i++){const[a,b]=P[i-1],[c,d]=P[i],n=Math.max(1,Math.round(hyp(c-a,d-b)/2.6));for(let k=0;k<n;k++){const x=mix(a,c,k/n),z=mix(b,d,k/n),X=mix(a,c,(k+1)/n),Z=mix(b,d,(k+1)/n);palo([x,base(x,z)-.1,z],[x,base(x,z)+1,z],.07,0x5a4a3e,.06,7);palo([x,base(x,z)+1,z],[X,base(X,Z)+1,Z],.065,0x6a5748,.065,7);palo([x,base(x,z)+.5,z],[X,base(X,Z)+.5,Z],.05,0x5a4a3e,.05,6)}for(const k of[1])palo([c,base(c,d)-.1,d],[c,base(c,d)+1,d],.07,0x5a4a3e,.06,7);const g=Math.atan2(-(d-b),c-a),l=hyp(c-a,d-b);en((a+c)/2,0,(b+d)/2,g,()=>cho(-l/2,l/2,-.1,.1,1))}};
baranda([[MIRA[0]-1.5,MIRA[1]-7.2],[MIRA[0]+3,MIRA[1]-8.4],[MIRA[0]+8,MIRA[1]-6.4]]);baranda([[11.4,116.4],[3,116.6],[-5,113]]);baranda([[52,-22],[56.6,-24],[56.8,-30]]);
/* ---------- agrega las piedras, por zonas ---------- */
const CZ=[-105,-20,55],parte=(L,i)=>{const o=[[],[],[],[]];for(const p of L)o[CZ.filter(c=>p[i]>c).length].push(p);return o.filter(l=>l.length)};
{const tri=[];PIE.forEach((L0,k)=>{const r=azar(40+k*7),N=movil?6:7,F=[];const an=[],rr=[];for(let i=0;i<N;i++){const t=(i+.5+(r()-.5)*.45)/N*2*PI;an.push(t);rr.push(.96+r()*.14)}const pt=(i,s,y)=>{i%=N;const c=Math.cos(an[i]),q=Math.sin(an[i]),f=1/Math.max(Math.abs(c),Math.abs(q))**.62*rr[i]*s;return[c*f,y+(r()-.5)*.02,q*f]};
 const A=[],C=[],D=[];for(let i=0;i<N;i++){A.push(pt(i,.8,-1));C.push(pt(i,1.02,-.05+(r()-.5)*.35));D.push(pt(i,.7,.84+(r()-.5)*.2))}const to=[0,1.04,0];for(let i=0;i<N;i++){const j=(i+1)%N;F.push(A[i],C[i],C[j],A[i],C[j],A[j],C[i],D[i],D[j],C[i],D[j],C[j],D[i],to,D[j])}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(F.flat(),3));g.computeVertexNormals();
 const m=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler(),c=new T.Color();tri.push(L0.length);
 for(const L of parte(L0,2)){const I=new T.InstancedMesh(g,t.toon({color:0xffffff}),L.length),J=movil?null:new T.InstancedMesh(g,new T.MeshBasicMaterial({color:0x3f3027,side:T.BackSide}),L.length);
 L.forEach(([x,y,z,a,b,d,w,inc],i)=>{q.setFromEuler(e.set(inc,w+(i&1?PI:0),inc*.6,'YXZ'));m.compose(new T.Vector3(x,y,z),q,new T.Vector3(a,b,d));I.setMatrixAt(i,m);I.setColorAt(i,c.copy(TON[(i*5+k*3+(i>>3))%TON.length]).multiplyScalar(.93+.12*((i*7)%5)/5));if(J){m.compose(new T.Vector3(x,y,z),q,new T.Vector3(a+.022,b+.022,d+.022));J.setMatrixAt(i,m)}});I.castShadow=I.receiveShadow=true;I.userData.fig=1;I.computeBoundingSphere();G.add(I);if(J){J.userData.fig=1;J.computeBoundingSphere();G.add(J)}}});globalThis.__pie=tri}
/* ---------- bosque ---------- */
{const AR=[[],[],[],[]],MT=[[],[]],Q=azar(311);const pm=(x,z)=>hyp(x-MIRA[0],z-MIRA[1]);
 for(let z=-262;z<228;z+=6.2)for(let x=-146;x<126;x+=6.2){const X=x+(Q()-.5)*4.4,Z=z+(Q()-.5)*4.4,d=claro(X,Z),r=Q(),r2=Q();if(d>-1.2||d<-46)continue;const vista=X>8&&X<64&&Z>92&&Z<150;if(vista&&d>-3)continue;const cerro=Z>118&&Z<172&&X>-84&&X<24;if(d<-36&&!cerro||d<-20&&r<(cerro?.25:.4))continue;const e=(1.45+r*.95)*(d>-7?.92:1.12);AR[d<-11&&r2>=.16?3:r2<.16?1:r2<.6?0:2].push([X,Z,e,r2]);if(d>-9&&!vista)t.REDONDOS.push([X,Z,.5])}
 for(let i=0;i<1500;i++){const x=mix(-100,80,Q()),z=mix(-236,186,Q()),d=claro(x,z);if(d>-.5||d<-7||dlin(SENDA,x,z)<2.4||dlin(SENDA2,x,z)<2.2)continue;MT[i%3?0:1].push([x,z,.75+Q()*.8,Q()])}
 // ladera del mirador: solo matas bajas para que se vea el sitio
 for(let i=0;i<420;i++){const x=mix(6,58,Q()),z=mix(88,134,Q()),s=s2(x,z);if(s<89||s>121||dlin(SENDA,x,z)<2.2||pm(x,z)<6||claro(x,z)<0||llano(x,z)>.1)continue;if(Q()<.72)MT[i%4?0:1].push([x,z,(.45+Q()*.45)*(s<108?1:.7),Q()])}
 const junta=l=>{const p=[],n=[],c=[];for(let[g,col]of l){g=g.index?g.toNonIndexed():g;const a=new T.Color(col);for(let i=0;i<g.attributes.position.count;i++){p.push(g.attributes.position.getX(i),g.attributes.position.getY(i),g.attributes.position.getZ(i));n.push(g.attributes.normal.getX(i),g.attributes.normal.getY(i),g.attributes.normal.getZ(i));c.push(a.r,a.g,a.b)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));return g};
 const tr=(a,b,r,q)=>{const A=new T.Vector3(...a),E=new T.Vector3(...b),v=E.clone().sub(A),g=new T.CylinderGeometry(q,r,v.length(),5,1,true);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.clone().normalize()));return at(g,(A.x+E.x)/2,(A.y+E.y)/2,(A.z+E.z)/2)},co=(x,y,z,a,b,s)=>{const g=new T.IcosahedronGeometry(1,1),p=g.attributes.position,r=azar(s),F={};for(let i=0;i<p.count;i++){const k=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>v.toFixed(2)).join(),f=F[k]??=.84+r()*.3;const n=g.attributes.normal,X=p.getX(i)/a,Y=p.getY(i)/b,Z=p.getZ(i)/a,l=hyp(X,Y,Z);n.setXYZ(i,X/l,Y/l,Z/l);p.setXYZ(i,p.getX(i)*f*a,p.getY(i)*f*b,p.getZ(i)*f*a)}return at(g,x,y,z)};
 const B='#fff',S='#d3dac2',O='#b4bfa0',T1='#a08b72',T2='#d9cfbc';
 const tipos=[junta([[tr([0,-.4,0],[.2,4.6,0],.24,.15),T1],[co(0,6.4,0,2.3,1.7,3),B],[co(1.5,5.2,.5,1.7,1.3,5),S],[co(-1.4,5,-.5,1.8,1.4,8),O],[co(.2,4.1,1.1,1.5,1.1,9),O]]),
  junta([[tr([0,-.4,0],[.5,8.4,.2],.2,.1),T2],[tr([.4,7,.2],[1.7,9.2,.6],.08,.04),T2],[tr([.4,6.8,.2],[-.9,9,-.3],.08,.04),T2],[co(.6,9.5,.2,1.9,.72,4),B],[co(1.9,9.2,.7,1.2,.5,6),S],[co(-1,9.1,-.3,1.3,.55,7),S]]),
  junta([[tr([0,-.4,0],[-.1,3.8,.1],.22,.15),T1],[co(0,5,0,1.9,2.3,13),B],[co(.7,3.5,.7,1.6,1.6,15),S],[co(-.8,2.9,-.4,1.6,1.5,17),O],[co(0,2,.9,1.3,1.2,19),O]]),junta([[tr([0,-.4,0],[0,3.6,0],.24,.18),T1],[co(0,5.6,0,2.4,1.9,33),B],[co(.6,3.9,.4,1.9,1.5,35),O]])];
 const hoja=(a,l,w,y)=>{const c=Math.cos(a),s=Math.sin(a),g=new T.BufferGeometry(),P=(u,v,h)=>[c*u-s*v,h,s*u+c*v],A=P(.05,0,.05),B1=P(l*.45,w,y*.8),B2=P(l*.45,-w,y*.8),C=P(l,0,y*.72),D=P(l*.45,0,y*.92);g.setAttribute('position',new T.Float32BufferAttribute([...A,...D,...B1,...A,...B2,...D,...D,...C,...B1,...D,...B2,...C],3));g.computeVertexNormals();return g};
 const matas=[junta([[co(0,.7,0,1.35,1.05,23),B],[co(.9,.45,.5,.9,.75,25),S],[co(-.8,.4,-.4,.95,.7,27),O]]),junta([0,1,2,3,4,5,6].map(i=>[hoja(i*.9+.2,1.1+.3*(i%3),.24,1.5+.35*(i%2)),i%2?B:S]))];
 const VA=[0x86a558,0x6f944c,0x9ab25c,0x5f8646,0xb0b35c,0x7c9b4e,0x93994d,0x688f55],m=new T.Matrix4(),q=new T.Quaternion(),U=new T.Vector3(0,1,0),c=new T.Color();
 const pon=(g,L0,V,e=.96,do2=0)=>{for(const L of parte(L0,1)){const I=new T.InstancedMesh(g,t.toon({color:0xffffff,vertexColors:true,side:do2?T.DoubleSide:T.FrontSide}),L.length);L.forEach(([x,z,s,k],i)=>{q.setFromAxisAngle(U,k*40);m.compose(new T.Vector3(x,terreno(x,z)-.1,z),q,new T.Vector3(s,s*(.88+k*.3),s));I.setMatrixAt(i,m);I.setColorAt(i,c.set(V[Math.floor(k*991)%V.length]).multiplyScalar(e))});I.castShadow=I.receiveShadow=true;I.computeBoundingSphere();G.add(I)}};
 if(movil)AR[3]=AR[3].filter((_,i)=>i%5>1);
 tipos.forEach((g,i)=>pon(g,AR[i],VA));pon(matas[0],MT[0],[0x6f944c,0x86a558,0x5f8646,0x9ab25c]);pon(matas[1],MT[1],[0x7fae52,0x5f9148,0x97b95e],1,1);
 globalThis.__arb=AR.map(l=>l.length).concat(MT.map(l=>l.length));
 // bambú junto a la Palomo
 for(let i=0;i<15;i++){const a=i*2.4,b=[-56+Math.cos(a)*1.3,87.4+Math.sin(a)*1.1],l=5.5+Q()*3,o=2+Q()*2.4,y=base(...b);palo([b[0],y,b[1]],[b[0]+Math.cos(a)*o*.35,y+l*.7,b[1]+Math.sin(a)*o*.35],.07,0xb39a4c,.05,5);roca(b[0]+Math.cos(a)*o*.8,y+l*.86,b[1]+Math.sin(a)*o*.8,1.3,1,1.3,i%2?0xb3bd5e:0xa3b254,i,1)}red(-56,87.4,1.9);
 // árboles que enmarcan el mirador
 const fronda=(x,y,z,a,b,n,sd,C)=>{const q=azar(sd);for(let i=0;i<n;i++){const u=q()*6.283,v=Math.acos(2*q()-1),k=.55+.45*q(),X=x+Math.cos(u)*Math.sin(v)*a*k,Y=y+Math.cos(v)*b*k,Z2=z+Math.sin(u)*Math.sin(v)*a*k,r0=.55+q()*.5,g=new T.IcosahedronGeometry(r0,2);g.scale(1.25,.72,1.25);put(at(g,X,Y,Z2),C[i%C.length],0);if(i%2)for(let h=0;h<3;h++){const w=q()*6.28,L=new T.ConeGeometry(.1,.62,4);L.scale(1,1,.35);L.rotateZ(PI/2-.5+q());L.rotateY(w);put(at(L,X+Math.cos(w)*r0*1.25,Y+(q()-.3)*.5,Z2+Math.sin(w)*r0*1.25),C[(i+1)%C.length],0)}}};
 {const y=base(...MIRA),C1=[0x86a558,0x9ab25c,0x7c9b4e,0xb3bd5e],C2=[0x5f8646,0x6f944c,0x4f763c,0x86a558];
 palo([MIRA[0]-9.4,y-4,MIRA[1]-5],[MIRA[0]-8.4,y+1.6,MIRA[1]-5.6],.2,0x7a624c,.12,7);palo([MIRA[0]-8.6,y+.6,MIRA[1]-5.4],[MIRA[0]-5.2,y+2.2,MIRA[1]-7],.08,0x7a624c,.04,5);fronda(MIRA[0]-9,y+1.9,MIRA[1]-6,2.3,1.7,24,51,C1);fronda(MIRA[0]-5.4,y+2.4,MIRA[1]-7.4,1,.6,7,53,C1);
 palo([MIRA[0]+9.6,y-1,MIRA[1]-3],[MIRA[0]+9,y+5.4,MIRA[1]-4],.34,0x6f5a47,.2,8);palo([MIRA[0]+9,y+4,MIRA[1]-4],[MIRA[0]+4.8,y+5.6,MIRA[1]-6.4],.13,0x6f5a47,.05,6);fronda(MIRA[0]+9.4,y+4.6,MIRA[1]-4.6,3.4,3.6,46,57,C2);fronda(MIRA[0]+5.4,y+5.8,MIRA[1]-6.6,1.7,.9,12,59,C2);red(MIRA[0]+9.6,MIRA[1]-3,.6)}
 for(const[x,z]of[[-5.6,-5.2],[-4.4,-6.2],[-1,-8.4],[1.4,-8.9],[4.4,-9],[6.4,-8.2]]){const X=MIRA[0]+x,Z=MIRA[1]+z,y=base(X,Z);for(let i=0;i<5;i++){const a=i*1.3,h=.7+.25*(i%3);palo([X,y,Z],[X+Math.cos(a)*.25,y+h,Z+Math.sin(a)*.25],.018,0x6f944c,.012,4);t.esf(X+Math.cos(a)*.25,y+h,Z+Math.sin(a)*.25,.07,0xa95bb0,[1,1.5,1],5)}}}
t.zacate(movil?2600:5200,-66,46,-104,118,(x,z)=>claro(x,z)>.5&&llano(x,z)<.05&&![E1,E2,E3,E4,E5,E6,PAL,POZA,SED].some(e=>dentro(e,x,z)),[0x8fae4c,0xa9c25c,0x7f9f46]);
t.cerros(-10,[[640,26,74,0x9ec3cc,1],[540,8,56,0x8fb3ab,1.4],[430,4,34,0x86a86e,2.1]]);
return t.arma()}
