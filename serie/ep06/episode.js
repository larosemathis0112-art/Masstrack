// Épisode 6 – Saison 2 : Léo candidat. Premier vote A/B.
import * as THREE from 'three';
import {E,S,hemi,sun,ger,leo,maire,boul,facteur,mamie,v1,v2,cro,cl,ss,mix,vue,vues,cligne,parle,lancer} from '/moteur/scene.js';
import {mesh,mat,rbox,cyl,sph} from '/moteur/persos.js';
import {toile,panneau,pouf,lueur,nuit,base,montre,ajoute} from '/moteur/accessoires.js';
import {bandeau,cartes} from '/moteur/vote.js';
import {c,ST} from './repliques.js';
const FIN=48.6,CAMPAGNE={jours:30,pieces:0,but:1000},A=['Le mercredi','revient'],B=['Croissants','gratuits'];
// panneaux d'interdiction
const interdit=dessin=>{const g=new THREE.Group();g.add(mesh(cyl(.07,.07,2.2),'#c9ccd6',[0,1.1,0]),mesh(cyl(.72,.72,.1,48),'#fff',[0,2.5,0],[Math.PI/2,0,0]));const p=panneau(1.4,1.4,toile(600,600,(x,w)=>{x.strokeStyle='#e2483d';x.lineWidth=62;x.beginPath();x.arc(300,300,262,0,7);x.stroke();x.beginPath();x.moveTo(118,118);x.lineTo(482,482);x.stroke();dessin(x,w)},{transparent:true}));p.position.set(0,2.5,.07);g.add(p);return ajoute(g)};
const gros=s=>x=>{x.font='132px Lilita';x.lineJoin='round';x.lineWidth=30;x.strokeStyle='#fff';x.strokeText(s,300,310);x.fillStyle='#1b1430';x.fillText(s,300,310)};
const pRire=interdit(gros('HA HA')),pCourt=interdit(x=>{x.strokeStyle='#1b1430';x.lineWidth=40;x.lineCap='round';x.fillStyle='#1b1430';x.beginPath();x.arc(340,165,44,0,7);x.fill();for(const l of[[[315,225],[270,350]],[[270,350],[345,410],[330,495]],[[270,350],[215,420],[140,415]],[[310,245],[385,300],[440,265]],[[310,245],[225,255],[195,325]]]){x.beginPath();x.moveTo(...l[0]);l.slice(1).forEach(q=>x.lineTo(...q));x.stroke()}}),pBonj=interdit(gros('SALUT'));
// bocal de la cagnotte
const bocal=ajoute(new THREE.Group());const verre=mesh(cyl(.75,.75,1.5,40),new THREE.MeshStandardMaterial({color:'#dff3ff',transparent:true,opacity:.3,roughness:.1}),[0,.8,0]);verre.castShadow=false;
bocal.add(mesh(cyl(.78,.78,.08,40),'#bfe0f2',[0,.04,0]),verre,mesh(new THREE.TorusGeometry(.75,.06,12,48),'#17a398',[0,1.55,0],[Math.PI/2,0,0]));
const eti=panneau(1.05,.5,toile(630,300,(x,w,h)=>{x.fillStyle='#fff8e2';x.beginPath();x.roundRect(0,0,w,h,50);x.fill();x.fillStyle='#1b1430';x.font='112px Lilita';x.fillText('CAGNOTTE',w/2,h/2+8)},{transparent:true}));eti.position.set(0,1.12,.8);bocal.add(eti);
const pieces=Array.from({length:26},()=>ajoute(mesh(cyl(.2,.2,.06,24),mat('#ffcf3a',{metalness:.35,roughness:.35,emissive:'#7a5200',emissiveIntensity:.3}))));
const araignee=ajoute(new THREE.Group());araignee.add(mesh(sph(.1),'#1b1430'),mesh(cyl(.008,.008,1.2),'#fff',[0,.65,0]));for(const s of[-1,1])araignee.add(mesh(sph(.035),'#fff',[s*.04,.02,.08]));
// affiche électorale
const aff=ajoute(new THREE.Group());aff.add(mesh(rbox(2.5,1.1,.1,.05),'#fff8e2'),panneau(2.4,1.0,toile(1200,500,(x,w,h)=>{x.fillStyle='#ffd42e';x.fillRect(0,0,w,h);x.fillStyle='#1b1430';x.font='250px Lilita';x.fillText('VOTEZ LÉO',w/2,h/2+16)})));aff.children[1].position.z=.06;
const cros=Array.from({length:14},()=>{const k=cro.clone();k.visible=false;S.add(k);return k});
const mer=ajoute(panneau(.95,1.25,toile(600,800,(x,w,h)=>{x.fillStyle='#fffaf0';x.fillRect(0,0,w,h);x.fillStyle='#2f7de1';x.fillRect(0,0,w,190);x.fillStyle='#1b1430';x.font='230px Lilita';x.fillText('MER',w/2,500)},{side:THREE.DoubleSide})));
const lampLeo=ajoute(new THREE.Group());lampLeo.add(mesh(cyl(.4,.5,.3),'#243b40',[0,.15,0]),mesh(cyl(.1,.12,3.1),'#243b40',[0,1.7,0]),mesh(new THREE.ConeGeometry(.75,.45,4),'#243b40',[0,4.45,0],[0,Math.PI/4,0]));
const P=[
[0,(t,T)=>{montre(pRire,.95,0,-.5);const k=ss(c.a2,c.a2+.3,t);leo.at(-.75,.3,.2);leo.face.set(k<.5?'smile':'flat',{blink:k<.5&&t>.3?1:0,lookX:k*.7,eye:1+.2*k});leo.b.position.y=k<.5?.12*Math.abs(Math.sin(t*12)):0;vues([[0,2.1,7.6],[.05,1.75,0],44],[[0,2.0,6.6],[.05,1.75,0],44],ss(0,2.2,t))}],
[c.a3-.1,(t,T)=>{montre(pCourt,.95,0,-.5);const k=cl(t/.55);leo.at(mix(-2.6,-.75,k),.3,mix(1.3,.2,ss(.5,.7,t)));if(k<1)leo.walk(T*22,1.1);else{leo.legs[0].rotation.x=-.8;leo.arms[1].rotation.x=-.9}leo.face.set(k<1?'smile':'o',{eye:1.2,lookX:.7});vue([0,2,6.7],[.05,1.75,0],44)}],
[c.a4-.1,(t,T)=>{montre(pBonj,-1.35,0,-1.4);ger.face.set('frown',{lookX:.6,lookY:-.6,brow:.3});leo.at(-2.1,1.0,-.5);const w=t<1.5;leo.arms[1].rotation.z=w?2.5+.3*Math.sin(T*13):.2;leo.face.set(w?'smile':'flat',{lookX:w?-.6:.8,lookY:w?.8:0});vues([[-1.6,2.2,7.8],[-2.35,2.35,0],46],[[-1.7,2.2,7.0],[-2.35,2.35,0],46],t/2.6)}],
[c.b1-.1,(t,T)=>{leo.at(0,0);leo.arms.forEach((m,i)=>{m.position.z=.12;m.rotation.x=-1.5;m.rotation.z=(i?-1:1)*.75});leo.b.position.y=.1*Math.abs(Math.sin(t*10));leo.face.set('frown',{brow:-.4,eye:1.1});vues([[0,1.7,4.6],[0,1.6,0],42],[[0,1.7,3.6],[0,1.65,0],42],ss(0,1.2,t))}],
[c.b2-.1,(t,T)=>{const q=ss(0,1.2,t),a=c.b4-c.b2,s=ss(a-.1,a+.15,t);leo.at(mix(-3,-.95,q),.2,mix(1.4,.95,q));if(q<1)leo.walk(T*13,.8);leo.arms[1].rotation.x=-1.7*s;leo.b.position.y=.18*Math.abs(Math.sin((t-a)*9))*s;leo.face.set(t>a?parle(T):'flat',{lookX:.5,brow:-.35,eye:1.15});maire.at(1.0,0,-.7);maire.face.set('flat',{lookX:-.5,eye:1+.3*s,browY:.08*s});vues([[0,2.1,7.4],[0,1.75,0],44],[[0,2.0,6.5],[0,1.8,0],44],ss(a-.2,a+.4,t))}],
[c.c1-.1,(t,T)=>{const a=c.c2-c.c1+.1,b=c.c4-c.c1,k=ss(b-.1,b+1,t);maire.at(0,0);maire.head.rotation.z=.1*ss(.3,.7,t);maire.face.set(t<a?'smile':t<b+.9?parle(T):'smile',{brow:-.4*ss(.3,.7,t),eye:1.1});maire.arms.forEach((m,i)=>{m.position.z=.2;m.rotation.x=-1.0;m.rotation.z=(i?-1:1)*(.6+.06*Math.sin(T*8))});hemi.intensity=mix(.95,.5,k);sun.intensity=mix(4,1.8,k);vues([[0,1.8,5],[0,1.95,0],44],[[0,1.6,3.2],[0,1.85,0],42],ss(.2,b+1,t))}],
[c.c5-.1,(t,T)=>{nuit(1.15);const b=.75;if(t<b+.1){leo.at(0,0);leo.face.set('o',{eye:1.45,browY:.1});leo.b.position.x=Math.sin(T*50)*.02}else{montre(lampLeo);leo.at(0,0);leo.position.y=2.45;leo.legs.forEach(l=>l.visible=false);leo.scale.setScalar(.8);leo.face.set('frown',{eye:1.3,brow:.35});lueur.position.set(0,3.4,2.2);lueur.intensity=14}pouf(0,t-b,0,0,.2,1.2);pouf(1,t-b-.03,0,2,.2,1.1);vues([[0,1.9,6.4],[0,1.5,0],44],[[0,2.4,8.6],[0,2.5,0],46],ss(b-.1,b+.25,t))}],
[c.d1-.1,(t,T)=>{const a=c.d3-c.d1,b=c.d4-c.d1;montre(bocal,.35,0,.6);leo.at(-1.0,.1,.6);if(t<a){montre(araignee,.35,1.35+.15*Math.sin(t*2.5),.6);leo.face.set('frown',{lookX:.6,lookY:-.4,brow:.3});leo.head.rotation.x=.12}else{leo.face.set(t>b?'smile':'flat',{lookX:.6,lookY:-.2,eye:1.2,browY:.06});if(t>b)leo.b.position.y=.2*Math.abs(Math.sin((t-b)*7))}
  pieces.forEach((p,i)=>{const s=i?b+.25+i*.055:b-.1,q=t-s;if(q<0)return;const yf=.12+Math.floor(i/6)*.09,y=Math.max(yf,3.6-7*q*q),r=i?.42:0;montre(p,.35+Math.cos(i*2.4)*r,y,.6+Math.sin(i*2.4)*r);p.rotation.set(y>yf?q*9:.12*Math.sin(i),i,0)});
  vues([[0,2.0,7.4],[-.1,1.15,.3],44],[[.05,1.95,6.6],[-.1,1.1,.4],44],ss(a-.3,b,t))}],
[c.e1-.1,(t,T)=>{const a=c.e2-c.e1;leo.at(0,.4);const s=ss(.6,.8,t)*(1-ss(a-.2,a,t));leo.arms[1].rotation.x=-1.55*s;leo.arms[1].rotation.z=-.15*s;leo.face.set('smile',{eye:1.15});montre(aff,0,mix(5.5,3.35,ss(a-.1,a+.2,t)),-.3);if(t>a){leo.arms.forEach((m,i)=>m.rotation.z=(i?1:-1)*2.7);[[boul,-1.9,-2],[facteur,1.9,-2.2]].forEach(([p,x,z],i)=>{p.at(x,z).hop(T/.7+i*.4,1);p.face.set('o')})}vues([[0,1.8,4.4],[0,1.65,.2],42],[[0,2.2,8],[0,2.05,0],46],ss(a-.25,a+.2,t))}],
[c.f1-.1,(t,T)=>{const b=c.f2-c.f1,g=c.g1-c.f1,h=c.g2-c.g1+g;leo.at(0,0);const q=t<b?-1:t<g?1:Math.sin(t*4);leo.face.set(t>g&&t<h?parle(T):'smile',{lookX:t<g?q*.4:0,lookY:-.3,eye:1.15});leo.arms.forEach((m,i)=>m.rotation.z=(i?1:-1)*((t<b?!i:t<g?i:true)?1.9+.15*Math.sin(T*9):.2));
  if(t<b){mer.scale.setScalar(.62);montre(mer,-.95,1.78+.06*Math.sin(t*5),.2);mer.rotation.set(0,Math.sin(t*3)*.4,.08)}else if(t<g)cros.forEach((k,i)=>{k.visible=true;k.scale.setScalar(1.7);k.position.set(-1.9+(i*1.37)%3.8,4.6-((t-b)*2.6+i*.43)%5,-.6-(i%3)*.5);k.rotation.set(t*3+i,i,t*2)});
  hemi.intensity=1.05;vue([0,1.05,6.4],[0,.95,0],46)}],
[c.h1-.1,(t,T)=>{nuit(1.2);const f=Math.sin(t*17)>-.2&&(t<1.6||t>1.75);ger.verre.emissiveIntensity=f?.95:.1;ger.light.intensity=f?16:0;const a=c.h2-c.h1;leo.at(-2.0,.9,-.5);leo.head.rotation.x=-.14;leo.face.set('flat',{lookX:-.6,lookY:.9,eye:1.2,browY:.06});ger.face.set(t>a?parle(T):'flat',{lookX:.5,lookY:-.8});vues([[-1.7,2.2,7.2],[-2.55,2.4,0],46],[[-2.2,3.0,4.4],[-3.1,3.1,-.5],46],ss(a-.1,a+1,t))}],
[c.h3-.1,(t,T)=>{nuit(1.1);ger.verre.emissiveIntensity=.8;ger.light.intensity=14;const p=c.h4-c.h3;ger.head.rotation.y=t>p?.25*Math.sin(t*9):0;ger.face.set(t<p+.7?parle(T):'flat',{eye:1.3,brow:-.3});vues([[-3.1,3.6,2.0],[-3.6,3.85,-1],44],[[-3.35,3.7,1.0],[-3.6,3.9,-1],44],ss(0,p+.3,t))}],
[c.fin-.05,(t,T)=>{leo.at(0,0);leo.face.set('flat',{lookX:Math.sin(t*3)*.9,brow:.2,eye:1.2});leo.arms.forEach((m,i)=>m.rotation.z=(i?1:-1)*(1.2+.5*Math.sin(t*3+i*Math.PI)));vue([0,1.05,6.4],[0,.95,0],46)}],
];
const tout=[pRire,pCourt,pBonj,bocal,araignee,aff,mer,lampLeo,...pieces,...cros];
lancer({P,ST,FIN,num:6,finST:c.fin,suite:[c.fin+.2,'A ou B ?','*Tu votes quoi ?*'],avant(){base();tout.forEach(o=>o.visible=false);leo.scale.setScalar(1);leo.legs.forEach(l=>l.visible=true)},dessus(T){
  if(T>c.d1&&T<c.e1-.1)bandeau(T-c.d1,{...CAMPAGNE,pieces:0});
  if(T>c.f1-.1&&T<c.h1-.1){bandeau(T-c.f1+.1,CAMPAGNE);if(T<c.g1-.1||1)cartes(T-c.f1,T-c.f2,A,B)}
  if(T>c.fin)cartes(T-c.fin-.1,T-c.fin-.25,A,B)}});
