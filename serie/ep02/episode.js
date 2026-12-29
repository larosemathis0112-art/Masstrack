// Épisode 2 – Ne dis pas bonjour
import * as THREE from 'three';
import {E,S,hemi,sun,ville,ger,C,leo,boul,facteur,mamie,maire,v1,v2,v3,double,cl,ss,mix,vue,vues,cligne,parle,lancer} from '/moteur/scene.js';
import {mesh,mat,rbox,cyl,sph,makeFace} from '/moteur/persos.js';
import {c,ST} from './repliques.js';
const FIN=75.2;
// ---- accessoires
const casq=new THREE.Group();casq.add(mesh(rbox(1.06,.26,.92,.12),'#1f4f94',[0,.13,0]),mesh(rbox(.8,.06,.36,.03),'#1f4f94',[0,.04,.55]),mesh(rbox(.2,.14,.04,.02),'#ffd95e',[0,.15,.47]));S.add(casq);
const pain=(g,p,r=[0,0,0])=>{const b=new THREE.Group();b.add(mesh(new THREE.CapsuleGeometry(.11,1,8,16),'#d9943f',[0,0,0],[0,0,Math.PI/2]));for(let i=-2;i<=2;i++)b.add(mesh(rbox(.05,.03,.17,.01),'#f6d9a0',[i*.22,.105,0],[0,.5,0]));b.position.set(...p);b.rotation.set(...r);g.add(b);return b};
const etal=new THREE.Group();S.add(etal);
etal.add(mesh(rbox(3.6,.95,.9,.1),'#c98a5e',[0,.47,0]),mesh(rbox(3.8,.12,1.05,.05),'#fff3dc',[0,.98,0]));
for(const s of[-1,1])etal.add(mesh(cyl(.06,.06,3.1),'#fff3dc',[s*1.8,1.55,-.3]));
for(let i=0;i<7;i++)etal.add(mesh(rbox(.55,.1,1.5,.04),i%2?'#fff':'#f28ba8',[-1.65+i*.55,3.12,.12],[.3,0,0]));
for(let i=0;i<4;i++)etal.add(mesh(sph(.2),'#e0a050',[-1.5+(i%2)*.36,1.16+(i>1)*.2,-.05+(i>1)*.1]));
pain(etal,[1.25,1.13,.1],[0,.5,0]);const baguette=pain(etal,[0,1.15,.25],[0,.15,0]);
const plaque=new THREE.Group();plaque.add(mesh(cyl(.95,.95,.06,40),'#5b6470',[0,.02,0]),mesh(cyl(.8,.8,.07,40),'#727d8a',[0,.03,0]));for(let i=-2;i<=2;i++)plaque.add(mesh(rbox(1.1-Math.abs(i)*.18,.05,.09,.02),'#4b535e',[0,.06,i*.24]));plaque.position.set(-1.2,0,.8);S.add(plaque);
const trans=(col,o)=>new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:o,depthWrite:false,side:THREE.DoubleSide});
const cone=mesh(new THREE.ConeGeometry(1.15,4.2,40,1,true),trans('#ffe9a0',.28));cone.castShadow=cone.receiveShadow=false;S.add(cone);
{const a=new THREE.Vector3(-3.3,3.9,-.6),b=new THREE.Vector3(-1.2,.05,.8);cone.position.copy(a).lerp(b,.5);cone.scale.y=a.distanceTo(b)/4.2;cone.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),a.clone().sub(b).normalize())}
// fumée « pouf » : 14 boules qui gonflent puis rétrécissent
const poufs=[0,1,2].map(()=>{const g=new THREE.Group();for(let i=0;i<14;i++){const m=mesh(sph(.42,14),mat('#fff',{emissive:'#e9e2ff',emissiveIntensity:.35}));m.receiveShadow=false;const a=i*2.4,h=(i%5)/4;m.d=[Math.cos(a)*(.5+.4*(i%3)/2),.3+h*1.9,Math.sin(a)*.6];g.add(m)}S.add(g);return g});
const pouf=(n,t,x,y,z,s=1)=>{const g=poufs[n];if(t<0||t>.75)return;g.visible=true;g.position.set(x,y,z);g.scale.setScalar(s);const q=t/.75,k=1-(1-q)**3,r=1.25*Math.sin(Math.PI*Math.min(1,q*.9+.1))+.01;g.children.forEach(m=>{m.position.set(m.d[0]*(.4+1.1*k),m.d[1]+.4*k,m.d[2]*(.4+1.1*k));m.scale.setScalar(r)})};
// sous la rue : la mairie a un visage, évidemment
const mini=ville.mairie.clone();mini.scale.setScalar(.24);mini.position.set(1.1,0,-1.2);const mf=makeFace(2.2,3.6);mf.position.y=4.2;mini.add(mf);S.add(mini);
const torche=new THREE.PointLight('#a9b8ff',0,12,1.4);torche.position.set(0,3.6,2.6);S.add(torche);
const bouche=(a=1)=>leo.arms.forEach((m,i)=>{m.position.z=.2*a;m.rotation.x=-2.3*a;m.rotation.z=(i?-1:1)*.62*a});
const regarde=(o,y=0)=>{o.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(.15+y))};
const nuitNoire=()=>{ville.visible=false;hemi.intensity=.12;sun.intensity=0;S.background.set('#0d0b1c')};

const P=[
// démonstration de la règle
[0,(t,T)=>{const g=c.a4-t;v2.at(-1.0,0,.95);v2.arms[0].rotation.z=-2.5-Math.sin(T*13)*.35;v2.face.set(t>c.a2&&t<c.a4?parle(T):t>c.a4+.2?'o':'smile',{lookX:.6,eye:t>c.a4+.2?1.35:1});
  if(g>-.12){v3.at(1.0,0,-.95);v3.face.set('smile',{lookX:-.6});v3.arms[1].rotation.z=.2+Math.max(0,Math.sin(T*6))*.3}pouf(0,t-c.a4,1,0,0);
  leo.at(.2,-3.6,0).walk(T*8,.4);vues([[0,1.9,7.2],[0,1.5,0],42],[[0,1.8,6.2],[0,1.5,0],42],ss(0,3.6,t))}],
[c.b1-.1,(t,T)=>{const k=ss(.6,1.1,t)*(1-ss(1.7,2.1,t));leo.at(0,0);leo.b.rotation.x=.45*k;leo.arms[1].rotation.x=-1.1*k;leo.arms[1].rotation.z=.12-.7*k;leo.face.set(t<.6?parle(T):'smile',{blink:k>.6?1:0});vue([0,1.7,4.7],[0,1.45,0],42)}],
// le facteur
[c.c1-.1,(t,T,d)=>{leo.at(5.3,mix(-1.6,2.2,t/d),-.25).walk(T*8);leo.face.set('smile',{lookX:-.5});vues([[3,1.7,7.6],[5.2,1.7,0],46],[[2.6,1.7,8.2],[4.8,1.6,1],46],t/d)}],
[c.d1-.1,(t,T)=>{const q=ss(0,1.1,t);leo.at(mix(-2.6,-.95,q),0,1.2).walk(q*9,.5*(q<1));facteur.at(mix(2.7,1,q),0,-1.2).walk(q*9,.5*(q<1));leo.face.set('smile',{lookX:.5});facteur.face.set('smile',{lookX:-.5,blink:cligne(T)});vue([0,1.9,7.1],[0,1.45,0],42)}],
[c.d3-.12,(t,T)=>{leo.at(0,0,.25);leo.arms[1].rotation.z=2.6+Math.sin(T*15)*.35;leo.face.set(t<.75?'o':'smile',{eye:1.15,browY:.06});vues([[.3,1.7,3.9],[0,1.65,0],40],[[.3,1.7,3.3],[0,1.65,0],40],ss(0,.2,t))}],
[c.e1-.12,(t,T)=>{const u=t-.12;leo.at(-.95,0,1.2);leo.arms[1].rotation.z=2.6*(1-ss(.5,1,u));if(u<.12){facteur.at(1,0,-1.2);facteur.face.set('smile')}
  casq.visible=u>.1;const f=cl((u-.45)/.45);casq.position.set(1,mix(2.25,0,f*f)+(f>=1?.18*Math.abs(Math.sin(cl((u-.9)/.35)*Math.PI)):0),0);casq.rotation.set(0,-.9+u*.4*(f<1),(f<1)*Math.sin(u*9)*.12);
  leo.face.set(u<.3?'smile':'o',{eye:u<.3?1:1.35,lookX:.6,lookY:-.7*f,browY:.05});pouf(0,u,1,0,0);vue([0,1.9,7.1],[0,1.45,0],42)}],
[c.e3-.1,(t,T)=>{casq.visible=true;casq.position.set(.5,0,1.1);casq.rotation.y=-.3;leo.at(-.3,-.5,.25);leo.b.rotation.x=.3;leo.face.set('frown',{eye:1.3,lookX:.3,lookY:-.9,brow:.35});vues([[1.0,.8,4.6],[.3,.85,0],42],[[.9,.7,3.9],[.3,.85,0],42],ss(0,1.6,t))}],
// la boulangerie
[c.f1-.1,(t,T)=>{const r=c.f2-c.f1+.1;leo.at(0,t<r?0:mix(-3,3,(t-r)/1.9));if(t>r)leo.walk(T*24,1.1);leo.arms.forEach((a,i)=>{a.rotation.x=0;a.rotation.z=(i?1:-1)*(2.6+Math.sin(T*24+i*2)*.35)});leo.b.position.x=t<r?Math.sin(T*50)*.03:0;leo.head.rotation.y=t<r?Math.sin(T*11)*.4:0;leo.face.set('o',{eye:1.35,browY:.1});
  t<r?vue([0,1.7,4.3],[0,1.6,0],42):vue([.6,1.1,8.6],[0,1.7,2],46)}],
[c.g1-.1,(t,T)=>{etal.visible=true;torche.color.set('#fff0d8');torche.position.set(-.6,2.3,1.6);torche.intensity=11;boul.at(0,-1.15);boul.head.rotation.z=.08*Math.sin(T*3);boul.face.set('smile',{eye:1.05,blink:cligne(T+1.5)});vues([[-.5,1.9,5.0],[0,1.65,-1],44],[[-.2,1.9,3.9],[0,1.75,-1],42],ss(0,1.6,t))}],
[c.g2-.1,(t,T)=>{const g=c.g4-c.g2+.1,k=ss(g-.12,g,t);leo.at(0,1.4,Math.PI*0);const pre=ss(.6,1.5,t)*(1-k);leo.face.set(k>.5?'o':pre>.4?'frown':'flat',{eye:1.1+.25*pre,lookX:Math.sin(t*7)*pre,brow:.3*pre,browY:.05});leo.head.rotation.z=Math.sin(T*40)*.03*pre;leo.arms[1].rotation.z=.12+2.5*k;if(!k)leo.arms[0].rotation.x=-.4*pre;vues([[0,1.7,5.2],[0,1.65,1.4],40],[[0,1.7,4.2],[0,1.68,1.4],38],ss(0,g,t))}],
[c.h1-.12,(t,T)=>{const u=t-.12;etal.visible=true;baguette.visible=u>.5;baguette.position.y=1.15+Math.max(0,1.6-6*Math.max(0,u-.5)**2*3)*(u>.5)*(u<.85?1:0);if(u<.12){boul.at(0,-1.15);boul.face.set('smile')}pouf(0,u,0,0,-1.1,1.1);
  leo.at(-1.5,1.5,2.5);leo.face.set('o',{eye:1.3});leo.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(.2+1.3*ss(.3,.6,u)));vues([[.3,2.3,7.2],[0,1.5,-.5],44],[[.3,2.2,6.6],[0,1.45,-.5],44],ss(0,2,t))}],
[c.h3-.1,t=>{etal.visible=true;vues([[.6,2.6,4.6],[0,1.2,.2],42],[[.3,2.2,3.4],[0,1.15,.25],40],ss(0,1.6,t))}],
// la mamie
[c.i1-.1,(t,T)=>{const q=cl(t/1.6);mamie.at(.2,mix(-6,-1.2,q)).walk(T*9,.35);mamie.face.set('smile',{eye:1.1});leo.at(-.9,2.3,Math.PI*.9);leo.head.rotation.y=.25;vues([[.8,1.9,7.2],[0,1.5,-1],46],[[.7,1.8,6.6],[0,1.5,-1],44],q)}],
[c.i3-.1,(t,T)=>{leo.at(0,0);const k=ss(.05,.25,t);bouche(k);leo.face.set('flat',{eye:1.3+.08*Math.sin(T*9),lookX:.5*Math.sin(t*5),brow:.3,browY:.08});vues([[0,1.7,4.6],[0,1.6,0],40],[[0,1.7,3.4],[0,1.65,0],40],ss(0,.3,t))}],
[c.j1-.1,(t,T)=>{const p=c.j3-c.j1+.1,k=ss(p,p+2.4,t);mamie.at(0,0);mamie.head.rotation.z=.14*ss(p,p+.4,t);mamie.face.set(t>p&&t<p+3?parle(T):'smile',{eye:1+.1*k,blink:t>.5&&t<.64?1:0,browY:.05*k});vues([[.2,1.75,4.6],[0,1.6,0],42],[[.1,1.7,2.8],[0,1.65,0],40],k)}],
[c.k1-.1,(t,T)=>{const a=c.k3-c.k1,b=c.k4-c.k1+.1;leo.at(0,0);bouche(1-ss(b,b+.25,t));leo.b.position.x=t<a?Math.sin(T*55)*.02:0;if(t>b){const w=t-b;leo.arms.forEach((m,i)=>{if(w>.25){m.position.z=0;m.rotation.x=-.3;m.rotation.z=(i?1:-1)*(.2+.8*ss(.25,.5,w))}})}
  leo.face.set(t>b+.2?(t<b+1.4?parle(T):'smile'):'frown',{eye:t<a?1.4:1.1,blink:t>c.k2-c.k1&&t<b?1:0,brow:t<b?.35:0,browY:.06});vues([[0,1.7,3.7],[0,1.6,0],40],[[0,1.7,4.6],[0,1.5,0],42],ss(b,b+.3,t))}],
[c.l1-.1,(t,T)=>{const b=c.l3-c.l1+.1;leo.at(-.75,2.2,mix(0,Math.PI,ss(b-1.0,b-.6,t)));leo.face.set('flat',{lookX:.5});mamie.at(1.35,-.5,-.3);mamie.face.set('smile',{blink:cligne(T)});ville.mairie.visible=t<b+.1;pouf(0,t-b,0,0,-24,4.6);pouf(1,t-b-.08,0,6,-24,4);if(t>b+.3){leo.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(.2+1.2*ss(b+.3,b+.5,t)))}
  vues([[0,2.2,7.6],[0,2.0,0],46],[[0,2.6,7.0],[0,2.9,-4],48],ss(b-.8,b+.4,t))}],
// Gérard
[c.m1-.1,(t,T)=>{plaque.visible=true;ville.mairie.visible=false;const q=ss(0,1.6,t);leo.at(mix(.6,-2.5,q),mix(4,.7,q),mix(-2.4,-2.5,q)).walk(q*12,.6*(q<1));leo.head.rotation.x=-.3*q;ger.face.set('flat',{lookX:.5*q,lookY:-.8*q,blink:cligne(T)});vues([[-1.6,2.6,7.4],[-2.7,2.3,0],46],[[-1.2,2.4,6.4],[-2.9,2.5,0],46],q)}],
[c.m3-.1,(t,T)=>{ville.mairie.visible=false;leo.at(-2.6,.75,-.35);leo.head.rotation.x=-.16;leo.arms[0].position.z=.15;leo.arms[0].rotation.x=-2.2;leo.arms[0].rotation.z=-.05;leo.face.set(t>1&&t<2.7?parle(T):'flat',{lookX:-.6,lookY:.9,browY:.05});ger.face.set('flat',{lookX:.5,lookY:-1});vues([[-2.0,1.5,5.2],[-2.7,1.8,.6],44],[[-2.1,1.5,4.2],[-2.65,1.75,.6],42],ss(0,2.6,t))}],
[c.n1-.1,(t,T)=>{ville.mairie.visible=false;hemi.intensity=.6;sun.intensity=1.3;S.background.set('#5b5590');const a=c.n2-c.n1+.1,b=c.n3-c.n1+.1,f=(t>a&&t<a+.45)||(t>b&&t<b+.45)||(t>.25&&t<.35);ger.verre.emissiveIntensity=f?2:.05;ger.verre.color.set(f?'#ffe9a8':'#6d6a70');ger.light.intensity=f?30:0;ger.face.set('flat',{eye:1.15,lookX:.6,lookY:-.6,blink:f&&t>.4?1:0});vue([-2.8,3.4,2.8],[-3.6,3.75,-1],42)}],
[c.o1-.1,(t,T)=>{const k=ss(.1,.5,t);plaque.visible=true;ville.mairie.visible=false;hemi.intensity=.5;sun.intensity=1;S.background.set('#4c4682');cone.visible=true;cone.material.opacity=.3*k;ger.head.rotation.set(.35*k,.5*k,0);ger.verre.emissiveIntensity=1.4;ger.face.set('flat',{lookX:.5,lookY:-1});torche.intensity=22*k;torche.position.set(-1.2,2.4,1.2);torche.color.set('#ffe9a0');
  leo.at(.5,-.2,-1.0);leo.head.rotation.x=.2*k;leo.face.set(k>.5?'o':'flat',{eye:1.2,lookY:-.8});vues([[-.7,3.0,8.4],[-1.5,2.1,0],46],[[-.7,2.8,5.0],[-1.0,.7,.6],44],ss(c.o2-c.o1-.4,c.o2-c.o1+.4,t))}],
[c.p1-.1,(t,T)=>{plaque.visible=true;ville.mairie.visible=false;hemi.intensity=.6;sun.intensity=1.2;S.background.set('#4c4682');cone.visible=true;cone.material.opacity=.16;torche.intensity=16;torche.position.set(-1.2,2.4,1.6);torche.color.set('#ffe9a0');
  const k=ss(.1,.6,t);leo.at(-1.2,mix(-1.2,-1.35,k),0);leo.b.rotation.z=0;leo.b.rotation.x=1.35*k;leo.b.position.y=.25*k;leo.head.rotation.x=-.5*k;leo.head.rotation.z=.55*k;leo.arms.forEach((a,i)=>{a.rotation.x=-1.6*k;a.rotation.z=(i?1:-1)*.4});leo.face.set(t>1.5?'o':'flat',{eye:1.15,lookX:Math.sin(t*4),browY:.05,blink:t>.7&&t<1.4?1:0});vues([[.4,1.7,5.6],[-1.1,.7,.2],44],[[.1,1.2,4.6],[-1.15,.6,.4],42],ss(0,2.6,t))}],
[c.q1-.1,(t,T)=>{nuitNoire();const b=c.q3-c.q1+.1,h=ss(.2,1.2,t);torche.color.set('#a9b8ff');torche.position.set(0,3.4,3);torche.intensity=26*h;facteur.at(-1.25,0,.25);facteur.head.children.at(-1).visible=true;boul.at(0,.5);mini.visible=true;const dit=t>b&&t<b+.8;
  [facteur.face,boul.face,mf].forEach((f,i)=>f.set(dit?'o':(Math.sin(T*9+i*2)>0?'o':'flat'),{eye:1.2,lookY:.9*(1-ss(b-.3,b,t)),blink:cligne(T+i*.7)}));mf.position.x=0;[facteur,boul].forEach(p=>p.b.position.y=dit?.12:0);vues([[0,1.7,8.2],[0,1.45,0],42],[[0,1.7,7.0],[0,1.45,0],44],ss(b-.4,b+.1,t))}],
// retour
[c.r1-.1,(t,T)=>{const b=c.r2-c.r1+.1;plaque.visible=true;ville.mairie.visible=false;leo.at(0,0);const k=ss(b-.1,b+.05,t);leo.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(.12+2.4*k));leo.b.position.y=.3*Math.sin(cl((t-b)/.4)*Math.PI);leo.face.set(k>.5?'o':t<b-.2?parle(T):'flat',{eye:1.1+.2*k,browY:.08});vues([[0,1.7,4.6],[0,1.55,0],42],[[0,1.7,4.0],[0,1.7,0],42],k)}],
[c.s1-.1,(t,T)=>{const f=c.s3-c.s1+.1,g=c.s4-c.s1+.1,h=c.s5-c.s1+.1,b=.25;leo.at(0,1.6,Math.PI);leo.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*2.5);
  const saut=(p,x,z,t0,r)=>{if(t<b+.1)return;p.at(x,z,r).hop(t>t0?(t-t0)/.6:0,.8*(t>t0&&t<t0+1.2));p.face.set('smile',{eye:1.15})};saut(facteur,-2.0,-1.2,f,.3);saut(boul,1.9,-1.2,g,-.3);saut(v3,-.9,-4.2,.5,.1);saut(mamie,1.0,-4.4,.8,-.1);
  ville.mairie.visible=t>b+.15;ville.mairie.scale.y=t>h?1+.12*Math.sin(cl((t-h)/.6)*Math.PI*3)*(1-cl((t-h)/.6)):1;pouf(0,t-b,-2,0,-1.2,1.2);pouf(1,t-b-.05,1.9,0,-1.2,1.2);pouf(2,t-b-.1,0,1,-23,5.5);E.shake=t>b&&t<b+.3?.05:0;vues([[0,2.7,8.8],[0,1.9,-2],50],[[0,3.1,8.4],[0,2.4,-4],50],ss(0,3.5,t))}],
[c.t1-.1,(t,T)=>{const b=c.t2-c.t1+.1;leo.at(-.95,2.6,Math.PI*.96);const g=[[facteur,-2.3,-1.2],[boul,-.9,-1.6],[mamie,.35,-1.3],[v3,-1.7,-3.8]];g.forEach(([p,x,z])=>{p.at(x,z,.05);p.face.set('smile',{blink:cligne(T+x)})});double.at(1.7,-1.9,Math.PI);sun.intensity=mix(4,2.2,ss(b,b+.8,t));hemi.intensity=mix(.95,.6,ss(b,b+.8,t));
  vues([[0,2.2,7.8],[-.1,1.6,-1],46],[[1.1,1.9,3.6],[1.4,1.65,-1.9],44],ss(b,b+1.1,t))}],
[c.u1-.1,(t,T)=>{const b=c.u2-c.u1+.1;hemi.intensity=.55;sun.intensity=2;S.background.set('#6a78b8');double.at(0,0,Math.PI);const k=ss(b,b+.55,t);double.head.rotation.y=Math.PI*0+k*Math.PI*.0;double.rotation.y=Math.PI*(1-k);double.face.set('smile',{eye:1});vues([[0,1.5,4.4],[0,1.25,0],42],[[0,1.7,3.6],[0,1.6,0],42],ss(b-.2,b+.5,t))}],
[c.u3-.1,(t,T)=>{const b=c.u4-c.u3+.1,z=ss(b-.1,b+1,t);hemi.intensity=.5;sun.intensity=1.8;S.background.set('#5b5590');
  if(t<b-.15){leo.at(0,0);bouche(0);leo.face.set('o',{eye:1.4,browY:.1});leo.b.position.x=Math.sin(T*50)*.012;vue([0,1.7,3.4],[0,1.6,0],40)}
  else{double.at(0,0);double.head.rotation.z=.16*z;double.face.set(t<b+1?parle(T):'smile',{eye:1.15,brow:-.2*z});vues([[0,1.7,3.4],[0,1.62,0],40],[[0,1.66,2.3],[0,1.64,0],38],z)}}],
// Léo disparaît à son tour
[c.fin,(t,T)=>{hemi.intensity=.6;sun.intensity=2.2;S.background.set('#5b5590');double.at(1.0,0,-1.1);double.arms[0].rotation.z=-2.5-Math.sin(T*9)*.3*(t<.6);if(t<.72){leo.at(-1,0,1.1);leo.face.set('o',{eye:1.4,lookX:t>.35?0:.6,browY:.1})}pouf(0,t-.6,-1,0,0,1.1);const k=ss(1.2,1.6,t);double.rotation.y=mix(-1.1,-.1,k);double.face.set('smile',{lookX:-.5*(1-k)});vue([0,1.9,7.1],[0,1.45,0],42)}],
];
lancer({P,ST,FIN,num:2,finST:c.fin,suite:[c.fin+1.1,"tout le monde s'appelle Léo"],
  avant(){casq.visible=etal.visible=plaque.visible=cone.visible=mini.visible=false;baguette.visible=true;baguette.position.y=1.15;poufs.forEach(p=>p.visible=false);torche.intensity=0;ville.mairie.visible=true;ville.mairie.scale.y=1}});
