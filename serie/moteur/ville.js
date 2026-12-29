import * as THREE from 'three';
import {mesh,mat,rbox,cyl,sph,makeFace} from './persos.js';
export function makeVille(){
  const v=new THREE.Group();v.volets=[];
  const sol=mesh(new THREE.PlaneGeometry(120,120),'#8fd07a',[0,-.02,0],[-Math.PI/2,0,0]);sol.castShadow=false;v.add(sol);
  // place pavée
  const cv=document.createElement('canvas');cv.width=cv.height=512;const x=cv.getContext('2d');x.fillStyle='#e3c9a0';x.fillRect(0,0,512,512);
  let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let j=0;j<8;j++)for(let i=-1;i<8;i++){x.fillStyle=`hsl(${34+R()*8},${56+R()*10}%,${79+R()*6}%)`;x.beginPath();x.roundRect(i*64+(j%2)*32+3,j*64+3,58,58,14);x.fill()}
  const tx=new THREE.CanvasTexture(cv);tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(3.5,14);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;
  const rue=mesh(new THREE.PlaneGeometry(15,60),new THREE.MeshStandardMaterial({map:tx,roughness:.9}),[0,0,-6],[-Math.PI/2,0,0]);rue.castShadow=false;v.add(rue);
  const cols=['#ff9f80','#7cc6e8','#ffd36e','#b7a2ea','#8fdcb8','#f7a1c0'],toits=['#c94f4f','#4b6fa8','#d97b3a','#6f569e','#3f8f73','#b0486e'];
  const maison=(x,z,ry,i,h,ombre)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;
    const c=cols[i%6];g.add(mesh(rbox(5,h,4,.25),c,[0,h/2,0]));
    const t=mesh(cyl(.01,3.75,2.1,4),toits[i%6],[0,h+1,0],[0,Math.PI/4,0]);t.scale.z=.86;g.add(t);
    g.add(mesh(rbox(.6,1.4,.6,.08),'#a8624a',[1.3,h+1.1,-.4]));
    g.add(mesh(rbox(1.35,2.45,.2,.1),'#fff3dc',[0,1.2,1.97]),mesh(rbox(1.1,2.2,.2,.1),toits[(i+2)%6],[0,1.1,2.03]),mesh(sph(.08),'#ffd95e',[.38,1.1,2.17]));
    for(const[wx,wy]of[[-1.65,1.75],[1.65,1.75],[-1.4,h-1.15],[1.4,h-1.15]]){
      if(wy<3&&wy!==1.75)continue;
      g.add(mesh(rbox(1.05,1.15,.14,.07),'#fff3dc',[wx,wy,1.98]),mesh(rbox(.85,.95,.14,.05),mat('#5f8fb5',{roughness:.15}),[wx,wy,2.03]),mesh(rbox(.06,.95,.05,.02),'#fff3dc',[wx,wy,2.1]));
      for(const s of[-1,1]){const p=new THREE.Group();p.position.set(wx+s*.5,wy,2.1);p.add(mesh(rbox(.5,1.05,.08,.03),toits[i%6],[-s*.25,0,.03]));p.s=s;v.volets.push(p);g.add(p)}}
    if(!ombre)g.traverse(o=>o.castShadow=false);v.add(g)};
  for(let i=0;i<5;i++){maison(-9.6,6-i*6,Math.PI/2,i,4.6+(i*7%3)*.6,false);maison(9.6,6-i*6,-Math.PI/2,i+3,4.4+(i*5%3)*.7,true)}
  maison(-4.6,-27,0,1,5,true);maison(4.6,-27,0,4,5.4,true);
  // mairie au fond
  const m=v.mairie=new THREE.Group();m.position.set(0,0,-29);m.add(mesh(rbox(5,9,4,.2),'#fff0d2',[0,4.5,0]),mesh(cyl(.01,3.7,3.4,4),'#4b6fa8',[0,10.6,0],[0,Math.PI/4,0]),mesh(cyl(1.15,1.15,.2,32),'#fff',[0,7.2,2.05],[Math.PI/2,0,0]),mesh(rbox(.1,.8,.1,.04),'#222',[0,7.5,2.2]),mesh(rbox(.6,.1,.1,.04),'#222',[.25,7.2,2.2]));m.add(mesh(rbox(1.9,3.1,.2,.1),'#4b6fa8',[0,1.55,1.97]),mesh(rbox(1.6,2.85,.2,.1),'#8a4b2e',[0,1.42,2.05]),mesh(sph(.1),'#ffd95e',[.55,1.4,2.2]));v.add(m);
  for(const[x,z,r]of[[-6.4,3.2,.9],[-6.4,-9,1.1],[6.5,-3,1],[6.5,-15,1.1],[-6.4,-21,1],[6.4,9,1]]){v.add(mesh(cyl(.16,.22,1.6),'#8a5a3c',[x,.8,z]),mesh(sph(r),'#4fae5f',[x,2.2,z]),mesh(sph(r*.7),'#66c274',[x+.35,2.9,z+.2]))}
  v.nuages=[];for(let i=0;i<6;i++){const g=new THREE.Group();for(const[a,b,r]of[[0,0,1.5],[1.6,-.2,1.1],[-1.6,-.2,1.2],[.6,.7,1.1]])g.add(mesh(sph(r),mat('#fff',{emissive:'#fff',emissiveIntensity:.35}),[a,b,0]));g.traverse(o=>{o.castShadow=o.receiveShadow=false});g.position.set(-24+i*10,14+(i*3%5),-42);v.add(g);v.nuages.push(g)}
  v.fermer=k=>v.volets.forEach((p,i)=>{const q=Math.min(1,Math.max(0,k*1.6-(i%7)*.09));p.rotation.y=p.s*(1-q)*2.9});
  v.fermer(0);return v}

export function makeGerard(){ // le lampadaire (ex-monsieur)
  const g=new THREE.Group(),f='#2e4a4f';g.add(mesh(cyl(.34,.42,.3),f,[0,.15,0]),mesh(cyl(.09,.13,3.3),f,[0,1.8,0]),mesh(cyl(.2,.2,.12),f,[0,3.35,0]));
  g.verre=mat('#ffe9a8',{emissive:'#ffc94a',emissiveIntensity:.5});
  const h=g.head=new THREE.Group();h.position.y=3.42;h.add(mesh(rbox(.98,1.0,.86,.2),g.verre,[0,.5,0]),mesh(cyl(.2,.78,.36,4),f,[0,1.13,0],[0,Math.PI/4,0]),mesh(sph(.1),f,[0,1.36,0]));
  g.face=makeFace(.43,1.1,'#4a2f22');g.face.position.y=.52;h.add(g.face);g.add(h);
  g.add(mesh(new THREE.ConeGeometry(.13,.2,4),'#d94f5c',[0,3.13,.14],[Math.PI,0,0]),mesh(rbox(.19,.7,.06,.03),'#d94f5c',[0,2.72,.16]));
  g.light=new THREE.PointLight('#ffd27a',0,9);g.light.position.set(0,3.9,1);g.add(g.light);return g}
