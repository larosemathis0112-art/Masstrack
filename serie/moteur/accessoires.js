// Accessoires partagés à partir de l'épisode 3.
import * as THREE from 'three';
import {S,hemi,sun,ville,table,C} from './scene.js';
import {mesh,mat,rbox,cyl,sph} from './persos.js';
// répliques : une ligne = « clé début texte »
export const lire=s=>{const L=s.trim().split('\n').map(l=>l.match(/^(\S+) (\S+) ?(.*)$/).slice(1));return{c:Object.fromEntries(L.map(l=>[l[0],+l[1]])),ST:L.map(l=>[+l[1],l[2]])}};
export function toile(w,h,dessin,o={}){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.textAlign='center';x.textBaseline='middle';dessin(x,w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return o.brut?t:new THREE.MeshStandardMaterial({map:t,roughness:.9,...o})}
export const panneau=(w,h,m)=>mesh(new THREE.PlaneGeometry(w,h),m);
// étiquette de prénom qui flotte au-dessus d'une tête
export function etiquette(txt,fond='#ffd42e'){const m=new THREE.SpriteMaterial({map:toile(512,200,(x,w,h)=>{x.fillStyle='#1b1430';x.beginPath();x.roundRect(6,6,w-12,h-12,70);x.fill();x.fillStyle=fond;x.beginPath();x.roundRect(22,22,w-44,h-44,56);x.fill();x.fillStyle='#1b1430';x.font=(txt.length>4?104:124)+'px Lilita';x.fillText(txt,w/2,h/2+8)},{brut:true}),toneMapped:false,depthTest:false,transparent:true});const s=new THREE.Sprite(m);s.renderOrder=9;S.add(s);s.visible=false;
  s.sur=(p,k=1,dy=2.72)=>{if(k<=0)return;const q=Math.min(1,k/.16),z=q<1?.6+.5*q:1+.1*Math.max(0,1-(k-.16)/.1);s.visible=true;s.position.set(p.position.x,dy+p.b.position.y,p.position.z);s.scale.set(1.15*z,.45*z,1)};return s}
export const noms=Array.from({length:8},()=>etiquette('LÉO'));
const poufs=[0,1,2].map(()=>{const g=new THREE.Group();for(let i=0;i<14;i++){const m=mesh(sph(.42,14),mat('#fff',{emissive:'#e9e2ff',emissiveIntensity:.35}));m.receiveShadow=false;const a=i*2.4;m.d=[Math.cos(a)*(.5+.4*(i%3)/2),.3+(i%5)/4*1.9,Math.sin(a)*.6];g.add(m)}S.add(g);return g});
export const pouf=(n,t,x,y,z,s=1)=>{const g=poufs[n];if(t<0||t>.75)return;g.visible=true;g.position.set(x,y,z);g.scale.setScalar(s);const q=t/.75,k=1-(1-q)**3,r=1.25*Math.sin(Math.PI*Math.min(1,q*.9+.1))+.01;g.children.forEach(m=>{m.position.set(m.d[0]*(.4+1.1*k),m.d[1]+.4*k,m.d[2]*(.4+1.1*k));m.scale.setScalar(r)})};
export const lueur=new THREE.PointLight('#ffe9a0',0,14,1.4);S.add(lueur);
export const cone=mesh(new THREE.ConeGeometry(1,1,40,1,true),new THREE.MeshBasicMaterial({color:'#ffe9a0',transparent:true,opacity:.25,depthWrite:false,side:THREE.DoubleSide}));cone.castShadow=cone.receiveShadow=false;S.add(cone);
export const faisceau=(a,b,r,o=.25)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b);cone.visible=true;cone.material.opacity=o;cone.position.copy(A).lerp(B,.5);cone.scale.set(r,A.distanceTo(B),r);cone.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),A.sub(B).normalize())};
export const nuit=(f=1)=>{hemi.intensity=.55*f;hemi.color.set('#9fb0ff');sun.intensity=1.5*f;sun.color.set('#b9c6ff');S.background.set('#262a5e')};
const surTable=table.children.slice(1,4);
export const base=()=>{surTable.forEach(o=>o.visible=false);noms.forEach(n=>n.visible=false);poufs.forEach(p=>p.visible=false);cone.visible=false;lueur.intensity=0;lueur.color.set('#ffe9a0');hemi.color.set('#cfe6ff');sun.color.set('#fff0cf');ville.mairie.visible=true;ville.mairie.scale.y=1};
export const surLaTable=T=>{ville.visible=false;table.visible=true;hemi.intensity=.5;sun.intensity=0;S.background.set('#1b1a35')};
export const montre=(o,...v)=>{o.visible=true;if(v.length)o.position.set(...v);return o};
export const ajoute=(...o)=>{o.forEach(x=>{S.add(x);x.visible=false});return o[0]};
