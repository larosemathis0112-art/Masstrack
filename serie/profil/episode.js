// Photo de profil : Léo en gros plan (rendu : EP=profil … planche 5,6 0 1, puis recadrage carré)
import * as THREE from 'three';
import {S,ville,hemi,sun,leo,vue,lancer} from '/moteur/scene.js';
import {mesh} from '/moteur/persos.js';
// fond : rayons façon dessin animé
const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');x.fillStyle='#5b3fb8';x.fillRect(0,0,1024,1024);x.fillStyle='#7656dc';
for(let i=0;i<14;i++){const a=i*Math.PI/7;x.beginPath();x.moveTo(512,512);x.arc(512,512,800,a,a+Math.PI/14);x.fill()}
const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
const fond=mesh(new THREE.PlaneGeometry(9,9),new THREE.MeshBasicMaterial({map:t,toneMapped:false}),[0,1.65,-3]);fond.castShadow=fond.receiveShadow=false;S.add(fond);
const pose=(bouche,o)=>()=>{ville.visible=false;hemi.intensity=1.9;sun.intensity=3.8;leo.at(0,0,-.12);leo.head.rotation.z=.07;leo.arms[1].rotation.z=2.5;leo.face.set(bouche,o);vue([.08,1.8,5.2],[.08,1.72,0],36.5)};
lancer({P:[[0,pose('smile',{eye:1.15,browY:.05})],[5.5,pose('o',{eye:1.35,browY:.1})]],ST:[],FIN:7,num:0,finST:0,suite:[99,'']});
