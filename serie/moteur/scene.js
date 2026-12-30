// Scène commune à tous les épisodes : décor, acteurs, caméra, sous-titres.
import * as THREE from 'three';
import {CAST,mesh,mat,rbox,cyl,sph} from '/moteur/persos.js';
import {makeVille,makeGerard} from '/moteur/ville.js';
export const W=1080,H=1920,K=+(new URLSearchParams(location.search).get('k')||1);
await Promise.all([document.fonts.load('80px Lilita'),document.fonts.load('80px Main')]);
const r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W*K,H*K,false);
r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.toneMapping=THREE.ACESFilmicToneMapping;
export const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(42,W/H,.1,120);
const out=document.createElement('canvas');out.width=W*K;out.height=H*K;export const X=out.getContext('2d');document.body.append(out);
export const hemi=new THREE.HemisphereLight('#cfe6ff','#d8b48a',1.5),sun=new THREE.DirectionalLight('#fff0cf',3.4);
sun.position.set(-14,16,10);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:1,far:60});sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;S.add(hemi,sun,sun.target);
export const ville=makeVille(),ger=makeGerard();ger.position.set(-3.6,0,-1);ville.add(ger);S.add(ville);
export const C={};for(const k in CAST){C[k]=CAST[k]();S.add(C[k])}C.double=CAST.leo();S.add(C.double);
export const {leo,maire,boul,facteur,mamie,v1,v2,v3,double}=C;
export const maireSkin=maire.skin.color.clone(),blanc=new THREE.Color('#f7f9ff');
// croissant
export const cro=new THREE.Group();for(let i=-3;i<=3;i++){const a=i*.42,m=mesh(sph(.13-.022*Math.abs(i)),'#e09a3e',[Math.sin(a)*.26,.09,Math.cos(a)*.26]);m.scale.y=.85;cro.add(m)}ville.add(cro);
// papier et carnet
function papier(lines,bg,w=640,h=760){
  const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,w,h);
  x.strokeStyle='#9fc3e0';x.lineWidth=3;for(let y=130;y<h;y+=105){x.beginPath();x.moveTo(0,y);x.lineTo(w,y);x.stroke()}
  x.fillStyle='#24305e';x.font='104px Main';x.textAlign='center';
  lines.forEach((l,i)=>{x.save();x.translate(w/2,122+i*105);x.rotate(-.015+(i%2)*.02);x.fillText(l,0,0);x.restore()});
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return new THREE.MeshStandardMaterial({map:t,roughness:.9})}
const mMot=papier(['','Demain,','ne dis','surtout PAS','bonjour.'],'#fffbe8'),mCar=papier(['Journal','de Léo','','Jour 1 :','la ville est','bizarre.'],'#ffffff');
export const feuille=m=>{const f=mesh(new THREE.PlaneGeometry(.64,.76),m);f.add(mesh(new THREE.PlaneGeometry(.64,.76),'#f3ecd2',[0,0,-.004],[0,Math.PI,0]));return f};
// chambre
export const ch=new THREE.Group();S.add(ch);const mur='#5a5f94',basic=c=>new THREE.MeshBasicMaterial({color:c});
ch.add(mesh(rbox(9,.2,7,.02),'#9b6a4a',[0,-.1,0]),mesh(rbox(1,5,.2,.02),mur,[-3,2.5,-3]),mesh(rbox(2,5,.2,.02),mur,[-1.5,2.5,-3]),
  mesh(rbox(2.4,1.3,.2,.02),mur,[.7,.65,-3]),mesh(rbox(2.4,1.9,.2,.02),mur,[.7,4.05,-3]),mesh(rbox(3,5,.2,.02),mur,[3.2,2.5,-3]),
  mesh(rbox(.2,5,7,.02),'#4d5286',[-3.4,2.5,0]),mesh(rbox(.2,5,7,.02),'#4d5286',[3.6,2.5,0]));
ch.add(mesh(rbox(1.4,2.7,.16,.05),'#f3dfbf',[-1.5,1.35,-2.9]),mesh(rbox(1.16,2.46,.2,.05),'#d97b3a',[-1.5,1.27,-2.88]),mesh(sph(.08),'#ffd95e',[-1.08,1.25,-2.74]));
for(const[a,b,x,y]of[[2.4,.12,.7,1.3],[2.4,.12,.7,3.1],[.12,1.8,-.45,2.2],[.12,1.8,1.86,2.2],[.07,1.8,.7,2.2]])ch.add(mesh(rbox(a,b,.28,.04),'#f3dfbf',[x,y,-2.95]));
ch.add(mesh(new THREE.PlaneGeometry(14,10),basic('#1b2457'),[0,3,-7]),mesh(sph(.45),basic('#fff3c4'),[2.3,4.3,-6.5]));
for(let i=0;i<16;i++)ch.add(mesh(sph(.03,6),basic('#fff'),[-2+i*.37%5,2+(i*1.73%3),-6.8]));
ch.add(mesh(rbox(1.5,.5,3,.15),'#17a398',[2.6,.5,-.6]),mesh(rbox(1.2,.25,.7,.1),'#fff',[2.6,.82,-1.7]),mesh(cyl(1.5,1.5,.04,40),'#e2685d',[-.2,.02,-.4]));
export const lampe=new THREE.PointLight('#ffc37a',26,14,1.6);lampe.position.set(-1.6,3.4,1.8);lampe.castShadow=true;lampe.shadow.mapSize.set(1024,1024);lampe.shadow.bias=-.003;ch.add(lampe);
const lune=new THREE.PointLight('#8fb4ff',10,8);lune.position.set(1.4,3.4,-3.6);ch.add(lune);
export const mot=feuille(mMot);S.add(mot);
export const table=new THREE.Group();table.position.set(0,-20,0);S.add(table);
const car=feuille(mCar);car.rotation.set(-Math.PI/2,0,.14);car.position.set(-.33,.01,0);
const mot2=feuille(mMot);mot2.rotation.set(-Math.PI/2,0,-.1);mot2.position.set(.36,.02,.07);
table.add(mesh(rbox(5,.1,5,.02),'#a8744d',[0,-.06,0]),mesh(rbox(.72,.05,.84,.02),'#e2483d',[-.33,-.02,0],[0,.14,0]),car,mot2);
const lTable=new THREE.PointLight('#ffd9a0',6,8);lTable.position.set(-.8,1.8,.8);table.add(lTable);

// outils
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;
export const E={shake:0};
export const vue=(p,l,f=42)=>{cam.position.set(...p);cam.fov=f;cam.lookAt(...l);cam.updateProjectionMatrix()};
export const vues=(a,b,k)=>{const m=(u,v)=>u.map((x,i)=>mix(x,v[i],k));vue(m(a[0],b[0]),m(a[1],b[1]),mix(a[2]||42,b[2]||42,k))};
export const cligne=t=>(t*.37)%1>.95?1:0,parle=t=>Math.sin(t*21)>0?'o':'flat';
export const foule=t=>[[boul,-2,1.2,.3,1.02],[facteur,2.3,.2,-.3,.86],[mamie,.2,-2.6,0,1.15],[v1,-1.9,-5,.4,.92],[v2,2.6,-5.6,-.4,.8],[v3,.6,-8.5,.1,1]].forEach(([c,x,z,ry,p],i)=>{c.at(x,z,ry).hop(t/p+i*.37,1.15);c.face.set('o',{eye:1.1,browY:.05})});
export const fige=q=>[[boul,-2.1,-2.6],[facteur,3.6,-3.6],[mamie,-.6,-4.4],[v1,-3.4,-5.5],[v2,1.6,-5.4],[v3,-1.7,-7]].forEach(([c,x,z])=>{c.at(x,z,Math.atan2(q[0]-x,q[1]-z));c.face.set('flat',{eye:1.15,browY:.03})});
export const surMaire=[2.35,-1.65]; // l'ombre du haut-de-forme
export function piece(){ville.visible=false;ch.visible=true;hemi.intensity=.5;sun.intensity=0;S.background.set('#141736')}

export function texte(s,cx,cy,px,sc=1){
  X.save();X.translate(cx,cy);X.scale(sc,sc);X.font=px+'px Lilita';X.textBaseline='middle';X.lineJoin='round';
  const w=s.split(' ').map(m=>({y:m.includes('*'),t:m.replace(/\*/g,'')})),sp=px*.26,L=[[]];let l=0;
  for(const m of w){m.w=X.measureText(m.t).width;if(l+m.w>860&&L.at(-1).length&&!/^[?!»:]$/.test(m.t)){L.push([]);l=0}L.at(-1).push(m);l+=m.w+sp}
  L.forEach((ln,i)=>{let x=-ln.reduce((a,m)=>a+m.w+sp,-sp)/2;const y=(i-(L.length-1)/2)*px*1.08;
    for(const m of ln){X.lineWidth=px*.24;X.strokeStyle='#1b1430';X.strokeText(m.t,x,y+px*.05);X.strokeText(m.t,x,y);X.fillStyle=m.y?'#ffd42e':'#fff';X.fillText(m.t,x,y);x+=m.w+sp}});X.restore()}
export const pop=t=>t<.16?mix(.72,1.08,cl(t/.16)):t<.24?mix(1.08,1,(t-.16)/.08):1;
// lance un épisode : P=[[début,(t local,T global,durée)=>…]], ST=[[début,'texte *jaune*']], suite=[début,'texte de fin']
export function lancer({P,ST,FIN,num,finST,suite,avant,dessus}){
window.FIN=FIN;
window.rendre=T=>{
  const i=P.findLastIndex(p=>T>=p[0]),t=T-P[i][0],d=(P[i+1]?.[0]??FIN)-P[i][0];
  E.shake=0;for(const k in C)C[k].reset();maire.skin.color.copy(maireSkin);cro.visible=mot.visible=ch.visible=table.visible=false;ville.visible=true;
  hemi.intensity=.95;sun.intensity=4;S.background=new THREE.Color('#8fd3f4');ville.fermer(0);
  ger.head.rotation.set(0,0,0);ger.face.set('flat');ger.verre.emissiveIntensity=.35;ger.verre.color.set('#ffe9a8');ger.light.intensity=0;ville.nuages.forEach((n,j)=>n.position.x=-24+j*10+T*.12);
  avant?.(T);P[i][1](t,T,d);
  if(E.shake){cam.position.x+=Math.sin(T*97)*E.shake;cam.position.y+=Math.cos(T*83)*E.shake}
  r.render(S,cam);X.setTransform(1,0,0,1,0,0);X.drawImage(r.domElement,0,0);X.scale(K,K);
  const g=X.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.68);g.addColorStop(0,'rgba(20,10,50,0)');g.addColorStop(1,'rgba(20,10,50,.38)');X.fillStyle=g;X.fillRect(0,0,W,H);
  if(T<3)texte(`ÉPISODE *${num}*`,W/2,250,74);
  dessus?.(T);
  const j=ST.findLastIndex(s=>T>=s[0]);if(j>=0&&T<finST)texte(ST[j][1],W/2,1330,98,pop(T-ST[j][0]));
  if(T>suite[0]){texte(suite[2]||`*Épisode ${num+1} :*`,W/2,300,104,pop(T-suite[0]));if(T>suite[0]+.2)texte(suite[1],W/2,430,88,pop(T-suite[0]-.2))}};
window.jpg=T=>{rendre(T);return out.toDataURL('image/jpeg',.95).slice(23)};
window.PRET=true}
