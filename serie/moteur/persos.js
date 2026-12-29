// Personnages « jouets » : grosse tête cubique arrondie, petites jambes.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export const mat=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.62,...o});
export function mesh(g,m,p=[0,0,0],r=[0,0,0]){const o=new THREE.Mesh(g,typeof m==='object'?m:mat(m));o.position.set(...p);o.rotation.set(...r);o.castShadow=o.receiveShadow=true;return o}
export const rbox=(w,h,d,r=.1)=>new RoundedBoxGeometry(w,h,d,4,Math.min(r,w/2.01,h/2.01,d/2.01));
export const cyl=(a,b,h,n=24)=>new THREE.CylinderGeometry(a,b,h,n);
export const sph=(r,n=20)=>new THREE.SphereGeometry(r,n,n);
const G=()=>new THREE.Group();

export function makeFace(z,s=1,moustache){
  const f=G(); f.position.z=z; f.scale.setScalar(s); f.eyes=[];f.pupils=[];f.brows=[];
  for(const x of[-.19,.19]){
    const e=G();e.position.set(x,.04,0);
    const w=mesh(sph(.13),mat('#fff',{roughness:.3}));w.scale.set(1,1.15,.35);w.castShadow=false;e.add(w);
    const p=mesh(sph(.066),mat('#1b1626',{roughness:.2}),[0,0,.042]);p.scale.z=.35;p.castShadow=false;e.add(p);
    const h=mesh(sph(.02),new THREE.MeshBasicMaterial({color:'#fff'}),[.022,.028,.066]);h.castShadow=false;p.add(h);h.position.set(.025,.03,.06);
    f.add(e);f.eyes.push(e);f.pupils.push(p);
    const b=mesh(rbox(.2,.05,.05,.025),'#3a2620',[x,.25,.03]);b.castShadow=false;f.add(b);f.brows.push(b);
  }
  const mm=mat('#5a1f2b');f.mouths={
    smile:mesh(new THREE.TorusGeometry(.1,.022,8,20,Math.PI),mm,[0,-.17,.02],[0,0,Math.PI]),
    frown:mesh(new THREE.TorusGeometry(.09,.022,8,20,Math.PI),mm,[0,-.27,.02]),
    flat:mesh(rbox(.17,.04,.04,.02),mm,[0,-.22,.02]),
    o:mesh(sph(.09),mm,[0,-.23,0])};
  f.mouths.o.scale.z=.3;Object.values(f.mouths).forEach(m=>{m.castShadow=false;f.add(m)});
  if(moustache){const g=G();for(const s of[-1,1]){const m=mesh(sph(.13),moustache,[s*.1,-.12,.05],[0,0,-s*.35]);m.scale.set(1.25,.5,.45);g.add(m)}f.add(g)}
  f.set=(mouth='smile',{eye=1,blink=0,lookX=0,lookY=0,brow=0,browY=0}={})=>{
    for(const k in f.mouths)f.mouths[k].visible=k===mouth;f.mouths.o.scale.y=1;
    f.eyes.forEach((e,i)=>e.scale.set(eye,eye*(1-.92*blink),1));
    f.pupils.forEach(p=>p.position.set(lookX*.055,lookY*.06,.042));
    f.brows.forEach((b,i)=>{b.rotation.z=(i?-1:1)*brow;b.position.y=.25+browY+(eye-1)*.13})};
  f.set();return f}

export function makeChar({skin='#f2c19a',coat='#ffca28',pants='#3d4f7c',shoe='#2c2433',hair='#5b3423',fat=1,moustache,extra}={}){
  const c=G(),b=c.b=G();c.add(b);
  c.skin=mat(skin);const cm=mat(coat);
  c.legs=[-1,1].map(s=>{const p=G();p.position.set(s*.17*fat,.5,0);p.add(mesh(rbox(.24,.42,.26,.08),pants,[0,-.2,0]),mesh(rbox(.28,.17,.4,.08),shoe,[0,-.42,.05]));b.add(p);return p});
  c.torso=mesh(rbox(.74*fat,.76,.5*fat,.17),cm,[0,.84,0]);b.add(c.torso);
  c.arms=[-1,1].map(s=>{const p=G();p.position.set(s*(.4*fat),1.1,0);p.add(mesh(rbox(.2,.52,.22,.09),cm,[s*.05,-.22,0]),mesh(sph(.12),c.skin,[s*.05,-.52,0]));b.add(p);return p});
  const h=c.head=G();h.position.y=1.2;h.add(mesh(rbox(.98,.86,.82,.24),c.skin,[0,.44,0]));b.add(h);
  for(const s of[-1,1])h.add(mesh(sph(.1),c.skin,[s*.5,.4,0]));
  c.face=makeFace(.41,1.05,moustache);c.face.position.y=.44;h.add(c.face);
  if(hair)h.add(mesh(rbox(1.03,.32,.88,.15),hair,[0,.78,-.03]),mesh(rbox(1.02,.6,.3,.13),hair,[0,.55,-.3]));
  extra&&extra(c,h,b);
  c.reset=()=>{c.visible=false;c.position.set(0,0,0);c.rotation.set(0,0,0);c.scale.set(1,1,1);b.position.set(0,0,0);b.rotation.set(0,0,0);b.scale.set(1,1,1);h.rotation.set(0,0,0);c.legs.forEach(l=>l.rotation.set(0,0,0));c.arms.forEach((a,i)=>{a.rotation.set(0,0,i?.12:-.12);a.position.z=0});c.face.set()};
  c.at=(x,z,ry=0)=>{c.visible=true;c.position.set(x,0,z);c.rotation.y=ry;return c};
  // saut cartoon : p=0..1 (0/1 = au sol)
  c.hop=(p,H=.9)=>{p=((p%1)+1)%1;const g=.22;if(p<g){const q=Math.sin(p/g*Math.PI);b.scale.set(1+.13*q,1-.2*q,1+.13*q)}else{const q=(p-g)/(1-g),y=4*q*(1-q);b.position.y=H*y;b.scale.set(1-.06*y,1+.1*y,1-.06*y);c.legs[0].rotation.x=-.9*y;c.legs[1].rotation.x=.7*y;c.arms[0].rotation.z=-.12-2.1*y;c.arms[1].rotation.z=.12+2.1*y}return c};
  c.walk=(ph,a=.7)=>{const s=Math.sin(ph);c.legs[0].rotation.x=s*a;c.legs[1].rotation.x=-s*a;c.arms[0].rotation.x=-s*a;c.arms[1].rotation.x=s*a;b.position.y=Math.abs(Math.cos(ph))*.07;b.rotation.z=s*.04;return c};
  c.reset();return c}

export const CAST={
 leo:()=>makeChar({coat:'#ffc51f',pants:'#2f5d62',shoe:'#e2483d',hair:'#6b3a22',extra:(c,h,b)=>{
   for(const[x,y,r]of[[-.12,1.02,.5],[.06,1.08,.1],[.22,1.0,-.45]])h.add(mesh(new THREE.ConeGeometry(.12,.34,12),'#6b3a22',[x,y,.02],[0,0,r]));
   b.add(mesh(rbox(.56,.62,.26,.12),'#17a398',[0,.88,-.34]));
   for(const y of[.68,.86,1.03])b.add(mesh(sph(.04),'#fff6dc',[0,y,.255]));
   b.add(mesh(rbox(.62,.16,.56,.08),'#ffdf70',[0,1.2,0]))}}),
 maire:()=>makeChar({fat:1.3,coat:'#3b2a5e',pants:'#241a3b',hair:'#e9e6ef',moustache:'#e9e6ef',skin:'#efb08e',extra:(c,h,b)=>{
   h.add(mesh(cyl(.68,.68,.08,32),'#241a3b',[0,.95,0]),mesh(cyl(.46,.42,.85,32),'#241a3b',[0,1.38,0]),mesh(cyl(.435,.43,.16,32),'#e0a526',[0,1.08,0]));
   b.add(mesh(rbox(.16,1.02,.05,.02),'#e0a526',[0,.86,.33],[0,0,.75]),mesh(cyl(.13,.13,.06),'#ffd95e',[.27,.62,.36],[Math.PI/2,0,0]))}}),
 boul:()=>makeChar({coat:'#f28ba8',pants:'#8a4b5e',hair:'#c9682f',skin:'#c98a5e',fat:1.1,extra:(c,h,b)=>{
   b.add(mesh(rbox(.6,.72,.06,.03),'#fffaf0',[0,.76,.28]));h.add(mesh(cyl(.42,.4,.26),'#fffaf0',[0,1.04,0]));for(let i=0;i<6;i++)h.add(mesh(sph(.24),'#fffaf0',[Math.cos(i)*.27,1.26,Math.sin(i)*.27]));
   c.arms[1].add(mesh(new THREE.CapsuleGeometry(.09,.95,6,12),'#d9943f',[.1,-.55,.2],[1.2,0,.2]))}}),
 facteur:()=>makeChar({coat:'#2f7fd6',pants:'#1f3f73',hair:'#231a17',skin:'#8a5a3c',extra:(c,h,b)=>{
   h.add(mesh(rbox(1.06,.26,.92,.12),'#1f4f94',[0,.96,0]),mesh(rbox(.8,.06,.36,.03),'#1f4f94',[0,.86,.55]),mesh(rbox(.2,.14,.04,.02),'#ffd95e',[0,.98,.47]));
   b.add(mesh(rbox(.2,.42,.5,.08),'#a4622e',[.5,.66,.1]),mesh(rbox(.09,.98,.05,.02),'#a4622e',[0,.9,.26],[0,0,.75]));
   c.arms[0].add(mesh(rbox(.34,.24,.03,.01),'#fff',[-.05,-.62,.12]))}}),
 mamie:()=>makeChar({coat:'#9a78c9',pants:'#6d5a8c',hair:'#dcd8e6',skin:'#f3cdb4',shoe:'#c25b7a',extra:(c,h,b)=>{
   h.add(mesh(sph(.28),'#dcd8e6',[0,1.1,-.15]));
   for(const s of[-1,1])c.face.add(mesh(new THREE.TorusGeometry(.17,.02,8,24),'#c0392b',[s*.19,.04,.07]));
   const w=c.walker=G();for(const s of[-1,1]){w.add(mesh(cyl(.03,.03,.95),'#b9c2cc',[s*.42,.48,.5]),mesh(cyl(.03,.03,.95),'#b9c2cc',[s*.42,.48,.85]),mesh(cyl(.035,.035,.4),'#b9c2cc',[s*.42,.95,.67],[Math.PI/2,0,0]),mesh(sph(.075),'#c8f04a',[s*.42,.05,.5]),mesh(sph(.075),'#c8f04a',[s*.42,.05,.85]))}
   w.add(mesh(cyl(.03,.03,.84),'#b9c2cc',[0,.7,.85],[0,0,Math.PI/2]));b.add(w)}}),
 v1:()=>makeChar({coat:'#4fb286',hair:'#1f1a24',skin:'#a86f48'}),
 v2:()=>makeChar({coat:'#ef7b45',hair:'#f0c04f',pants:'#5b4a7d'}),
 v3:()=>makeChar({coat:'#d94f5c',hair:'#3a2620',skin:'#e3a77d',pants:'#444'})};
