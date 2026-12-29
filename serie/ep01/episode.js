// Épisode 1 – Les ombres
import * as THREE from 'three';
import {E,S,W,hemi,sun,ville,ger,C,leo,maire,boul,facteur,mamie,v1,v2,v3,double,maireSkin,blanc,cro,ch,mot,table,cl,ss,mix,vue,vues,cligne,parle,foule,fige,surMaire,piece,texte,pop,lancer} from '/moteur/scene.js';
// plans : [début, (t local, T global, durée)]
const P=[
[0,(t,T,d)=>{foule(T);const k=t/d;leo.at(.4,mix(2.4,3.4,k),0).walk(T*8);leo.face.set('smile',{lookX:Math.sin(T*3)});vues([[1.5,1.2,8.6],[0,1.7,0],48],[[.9,1.35,7.4],[.2,1.7,0],46],k)}],
[3.02,t=>{maire.at(0,0,.5);maire.face.set('flat',{eye:1.1,lookX:.8});
  const pas=ss(.5,1,t),c=ss(1.1,1.3,t);leo.at(mix(3.5,surMaire[0],pas),mix(-2.6,surMaire[1],pas),mix(-.95,-.1,ss(1.2,1.5,t)));if(t<1)leo.walk(pas*Math.PI*1.5);
  leo.face.set(c>.5?'o':'smile',{eye:1+.35*c,lookY:-c,browY:.1*c});if(c)leo.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(.2+1.1*c));
  E.shake=t>1&&t<1.25?.05:0;vues([[2.3,5.8,6.2],[1.05,.75,-.8],46],[[2.5,3.8,4.1],[1.6,1.1,-1.2],42],ss(.9,1.8,t))}],
[5.85,(t,T)=>{leo.at(0,1.5).b.position.y=.25*Math.abs(Math.sin(cl(t/.4)*Math.PI));leo.arms[1].rotation.z=2.5+Math.sin(T*14)*.35*(t<1.6);leo.face.set(t<.9||(t>1.3&&t<2.2)?parle(T):'smile',{blink:cligne(T+.6)});
  vues([[0,1.7,6.2],[0,1.55,1.5],40],[[.2,1.75,5],[0,1.6,1.5],38],ss(0,2.6,t))}],
[8.45,(t,T,d)=>{foule(T);leo.at(.2,4.2,Math.PI);leo.head.rotation.y=Math.sin(T*3)*.6;vues([[0,3,11],[0,1.6,0],46],[[0,6.2,9.5],[0,.6,-1.5],46],ss(0,d,t))}],
[11.3,t=>{boul.at(0,0,-.1).hop(t/.62+.1,1.1);boul.face.set('smile',{eye:1.1});vue([-.5,.9,4.8],[0,1.9,0],44)}],
[12.58,t=>{facteur.at(0,0,.15).hop(t/.6+.1,1.2);facteur.face.set('o',{eye:1.15,browY:.05});vue([.7,.8,4.8],[0,1.95,0],44)}],
[14,t=>{if(t<1.7){mamie.at(0,0).hop(t/.8+.12,1);mamie.face.set('smile');vue([-.8,1,5.4],[0,1.7,0],44)}
  else{const q=cl((t-1.7)/1.75),y=Math.sin(Math.min(1,q*1.05)*Math.PI);mamie.at(0,0);mamie.b.position.y=3.4*y;mamie.b.rotation.y=q*Math.PI*2;mamie.legs[0].rotation.x=-1.1*y;mamie.legs[1].rotation.x=y;mamie.face.set('smile',{eye:1.2});vue([0,.5,6.4],[0,1.6+2.6*y,0],48)}}],
[17.4,(t,T)=>{leo.at(-.95,0,1.05);mamie.at(1,0,-1).hop(t<1?t/.75+.1:.01,.7);leo.face.set(t<2.7?parle(T):'flat',{lookX:.5,browY:.06});leo.arms[1].rotation.x=-.9-.2*Math.sin(T*6);mamie.face.set('flat',{lookX:-.6,blink:cligne(T)});
  vues([[0,1.9,7.4],[0,1.35,0],42],[[0,1.9,6.8],[0,1.4,0],42],ss(0,3,t))}],
[20.5,(t,T)=>{const k=ss(.2,2.4,t);mamie.at(0,0);mamie.head.rotation.x=.12*k;mamie.head.rotation.z=.08*k;mamie.face.set(t>2.15&&t<3.6?parle(T):'flat',{eye:1+.12*k,brow:-.35*k,blink:t>.9&&t<1.02?1:0});
  hemi.intensity=mix(.95,.5,k);sun.intensity=mix(4,1.5,k);S.background.lerp(new THREE.Color('#4c4378'),k);vues([[0,1.7,4.6],[0,1.6,0],40],[[.15,1.5,2.7],[0,1.62,0],38],k)}],
[24.5,(t,T)=>{ger.face.set('flat',{lookX:.2,blink:cligne(T*1.4)});vues([[-3.4,.7,3.4],[-3.6,.6,-1],44],[[-3.2,2.2,4.2],[-3.6,3.2,-1],44],ss(.1,1.3,t))}],
[26.3,t=>{const k=ss(.8,1.1,t);ger.face.set('frown',{lookX:Math.sin(t*2)*.5,lookY:-.6*k,brow:.35,browY:.04,blink:t>1.6&&t<1.72?1:0});ger.head.rotation.z=-.1*k;vues([[-3.45,3.7,1.9],[-3.6,3.75,-1],42],[[-3.5,3.8,1.3],[-3.6,3.8,-1],40],ss(.6,1,t))}],
[29,(t,T)=>{[[boul,-.2,2.2],[facteur,-.2,-.4],[v2,-.2,-3]].forEach(([c,x,z])=>{c.at(x,z,.9);c.face.set('smile',{lookX:.6})});
  let y=0,air=0,zz=mix(5,3,cl(t/.95));
  for(const[a,b,za,zb]of[[1.05,1.72,3,0],[1.95,2.42,0,-2.6],[2.62,3.3,-2.6,-5.2]])if(t>=a){const q=cl((t-a)/(b-a));zz=mix(za,zb,q);if(q<1){y=4*q*(1-q);air=1}}
  leo.at(1.45,zz,Math.PI*.78);if(air){leo.b.position.y=1.25*y;leo.legs[0].rotation.x=-y;leo.legs[1].rotation.x=.8*y;leo.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(.2+2.2*y))}else if(t<.95)leo.walk(T*13);
  leo.face.set(air?'o':'smile',{eye:1.1});vue([6.2,4.2,zz*.8+3.2],[.9,1.0,zz*.85-.3],48)}],
[33.5,(t,T)=>{cro.visible=true;cro.position.set(1.2,0,1);cro.rotation.set(0,.5,0);
  if(t<1){const q=ss(0,.95,t);leo.at(1.2,mix(-.3,.75,q),0).walk(q*Math.PI*1.5+.4,.8);leo.face.set('smile');vue([2.3,.45,3.4],[1.2,.55,.9],40)}
  else{const q=cl((t-1)/1.15);leo.at(1.2,1.1,.5);leo.b.position.y=.2+1.5*Math.sin(q*Math.PI*.8);leo.b.rotation.x=-1.45*q;leo.arms.forEach((a,i)=>{a.rotation.z=(i?1:-1)*(1.6+Math.sin(T*22+i)*.6)});leo.legs[0].rotation.x=-1.2;leo.legs[1].rotation.x=-.5+Math.sin(T*18)*.3;leo.face.set('o',{eye:1.4,browY:.1});
    cro.position.set(1.2+q*1.3,q*2.2,1+q*1.5);cro.rotation.set(q*9,q*4,0);vue([3.1,1.2,5],[1.2,1.5,1],44)}}],
[35.6,t=>{maire.at(0,0,.6);maire.face.set('flat');const q=cl(t/.28);leo.at(surMaire[0]-.55,surMaire[1]-.35,-.5);leo.b.rotation.x=-Math.PI/2;leo.b.position.y=mix(2.4,.3,q*q);leo.b.position.z=1;
  leo.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*1.9);leo.legs.forEach((a,i)=>a.rotation.z=(i?1:-1)*.35);leo.face.set('o',{eye:1.3});if(q>=1)leo.b.scale.z=1-.2*Math.exp(-(t-.28)*7)*Math.cos(t*25);E.shake=t>.28&&t<.6?.12:0;
  vues([[1.1,10,1.6],[1.05,0,-.9],42],[[1.1,8.8,1.4],[1.1,0,-.9],42],ss(.3,2,t))}],
[37.7,(t,T,d)=>{fige([1.4,8]);maire.at(.7,-2.2,.06);maire.face.set('flat',{eye:1.2});vues([[.3,1.5,5],[.1,1.7,-4],44],[[.4,1.5,2.4],[.3,1.8,-4],42],ss(0,d,t))}],
[40.2,(t,T)=>{const f=[0,.13,.3,.42,.8,.95,1.15,1.5,1.62,1.8].filter(a=>t>a).length%2;ger.verre.emissiveIntensity=f?2.2:.05;ger.verre.color.set(f?'#ffe9a8':'#6d6a70');ger.light.intensity=f?30:0;hemi.intensity=.7;sun.intensity=1.3;S.background.set('#5b5590');
  ger.face.set('o',{eye:1.3,lookY:-.7,lookX:.5,browY:.08});ger.head.rotation.z=Math.sin(T*40)*.02;vue([-2.7,3.1,2.6],[-3.6,3.6,-1],42)}],
[42.5,(t,T)=>{leo.at(0,0);const n=t<1.1?0:t<2.35?1:t<3.55?2:3;leo.head.rotation.z=[0,.05,-.07,.1][n];leo.face.set(['flat','frown','flat','o'][n],{eye:1.15+.1*n,lookX:[0,-.8,.8,0][n],brow:.3,browY:.05,blink:n==3&&t>4.1&&t<4.6?1:0});
  leo.b.position.x=Math.sin(T*45)*.012*n;leo.arms.forEach((a,i)=>{a.rotation.x=-1.3;a.rotation.z=(i?-1:1)*.5});vue([0,1.6,[4.6,3.9,3.3,2.7][n]],[0,1.6,0],40)}],
[47.45,(t,T)=>{leo.at(0,0);if(t<1)leo.face.set('flat',{eye:1.1,lookX:Math.sin(t*9)});else{const k=ss(1,1.25,t);leo.arms.forEach((a,i)=>{a.rotation.z=(i?1:-1)*(.1+k);a.rotation.x=-.35*k});leo.b.position.y=.05*k;leo.head.rotation.z=.16*k;leo.face.set(t>1.9&&t<3.3?parle(T):'smile',{browY:.08})}
  vues([[0,1.6,4.3],[0,1.4,0],42],[[0,1.6,4.7],[0,1.4,0],42],ss(.9,1.3,t))}],
[51.35,(t,T)=>{const k=ss(.5,1.4,t),re=ss(1.75,2.6,t);maire.at(0,-re*1.3).walk(re*9,.5*(re>0&&re<1));maire.skin.color.copy(maireSkin).lerp(blanc,k);maire.face.set(k>.4?'o':'flat',{eye:1+.4*k,browY:.1*k});maire.b.position.x=Math.sin(T*50)*.015*k;
  vues([[-.3,1.6,4.3],[0,1.8,0],44],[[-.2,1.6,3.9],[0,1.85,-.4],44],k)}],
[54,(t,T)=>{maire.skin.color.copy(blanc);maire.at(0,-1.3);maire.arms[1].rotation.x=-1.5*ss(1,1.25,t);maire.face.set(t>1.2&&t<1.8?parle(T):'flat',{eye:1.35,brow:-.2,browY:.06});hemi.intensity=.8;sun.intensity=2;vues([[.1,1.75,2.4],[0,1.95,-1.3],42],[[.05,1.75,1.5],[0,1.85,-1.3],40],ss(0,2,t))}],
[56.35,(t,T)=>{leo.at(0,1.5,Math.PI);leo.head.rotation.y=Math.sin(t*4)*.7*(t<2.7);
  [[boul,-1.5,-2,-7.3,0],[facteur,1.8,-3,7.3,-6],[mamie,.4,-4.6,-7.3,-6],[v1,-2.4,-6,-7.3,-12],[v2,2.6,-7,7.3,-12],[v3,-.4,-9,7.3,-12],[maire,.6,-1,0,-25]].forEach(([c,x,z,X,Z],i)=>{
    const q=cl((t-.55-i*.05)/(c===maire?2.2:1.5));if(q>=1)return;const f=q>0;c.at(mix(x,X,q),mix(z,Z,q),f?Math.atan2(X-x,Z-z):0);if(f)c.walk(T*26,1.1);c.face.set('o',{eye:1.3});if(f)c.arms.forEach((a,j)=>a.rotation.set(-2.8+Math.sin(T*20+j)*.4,0,0))});
  if(t>2.3)ville.fermer(t-2.3);E.shake=t>2.55&&t<3.2?.04:0;vues([[0,2.8,8],[0,1.6,-4],58],[[0,3.6,9.4],[0,1.8,-4],62],ss(0,3.4,t))}],
[60.25,t=>{piece();leo.at(.25,-1.0,-2.2);const k=ss(.95,1.7,t);mot.visible=true;mot.rotation.set(-Math.PI/2,0,mix(.3,-.15,k));mot.position.set(-1.5,.06,mix(-3.3,-1.35,k));leo.face.set(t>1.2?'o':'flat',{eye:1+.2*k,lookX:-.4,lookY:-.7*k});leo.head.rotation.x=.25*k;leo.head.rotation.y=.9*(1-k*.5);
  vues([[-.3,2.3,4.6],[-.55,1.35,-2],50],[[-.5,2.1,3.4],[-.65,1.05,-2],48],ss(.6,2.4,t))}],
[63,(t,T)=>{piece();mot.visible=true;mot.position.set(0,1.6,1);mot.rotation.set(-.05,Math.sin(T*1.3)*.05,.03+Math.sin(T*2)*.012);vues([[0,1.62,2.75],[0,1.6,1],40],[[0,1.6,2.35],[0,1.57,1],38],ss(0,3.8,t))}],
[66.9,t=>{ville.visible=false;table.visible=true;hemi.intensity=.35;sun.intensity=0;S.background.set('#1b1a35');vues([[0,-16.1,.9],[0,-20,.12],40],[[0,-16.5,.8],[0,-20,.12],40],ss(0,1.2,t))}],
[68.05,(t,T)=>{piece();leo.at(-.5,-.2,.12);mot.visible=true;mot.position.set(-.42,.88,.42);mot.rotation.set(-.35,Math.PI+.1,0);leo.arms.forEach((a,i)=>{a.rotation.x=-1.15;a.rotation.z=(i?-1:1)*.25});
  leo.face.set(t<1.4?'flat':'o',{eye:1.15+.15*ss(1.3,1.6,t),lookY:t<1.2?-.8:0,brow:.3,browY:.06});
  if(t>1.7){const d=ss(1.75,2.25,t);double.at(mix(2.6,1.05,d),-4.1,-.25);double.position.y=.55;double.face.set('smile',{eye:1.1,lookX:-.4});double.arms[1].rotation.z=2.5+Math.sin(T*9)*.3*(t>2.6)}
  vues([[-.35,1.7,4.2],[-.35,1.45,-1],42],[[.1,1.85,4.3],[.1,1.6,-1],44],ss(0,3.6,t))}],
];
const FIN=72.4;
// sous-titres calés sur les silences de la voix ; *mot* = jaune
const ST=`0 Dans ma ville,|.85 il est *interdit*|1.75 de marcher sur une *ombre*.|3.14 Et moi,|3.7 je viens de marcher|4.6 sur celle du *maire*.|6.01 Je m'appelle *Léo*.|7.13 Je suis arrivé hier.|8.64 Et ce matin,|9.58 tout le monde *sautait*|10.4 dans la rue.|11.44 La *boulangère* sautait.|12.71 Le *facteur* sautait.|14.19 Même la *mamie* d'en face|15.1 sautait,|15.77 avec son *déambulateur* !|17.59 Je lui demande :|18.61 « Madame, pourquoi|19.35 vous *sautez* ? »|20.63 Elle me regarde,|21.69 et elle me dit :|22.71 « Tu veux finir|23.3 comme *Gérard* ? »|24.68 *Gérard*, c'est le lampadaire.|26.47 Enfin…|27.14 *maintenant*,|27.85 c'est le lampadaire.|29.13 Alors moi aussi, j'ai sauté.|30.73 *Une* ombre.|31.52 *Deux* ombres.|32.45 *Trois* ombres.|33.6 Et là…|34.55 je *glisse*.|35.64 En plein sur|36.35 l'ombre du *maire*.|37.77 Plus un bruit.|38.93 Tout le monde me *fixe*.|40.31 Même *Gérard*|40.95 s'est mis à *clignoter*.|42.63 J'attends.|43.72 *Une* seconde.|44.92 *Deux* secondes.|46.13 *Trois* secondes.|47.62 Et…|48.56 *rien*.|49.45 Il ne m'arrive *rien* du tout.|51.48 Le maire devient|52.15 tout *blanc*.|53.18 Il recule,|54.08 et il murmure :|55.22 « C'est *lui*. »|56.42 Et d'un coup,|57.34 toute la ville rentre chez elle|58.86 et ferme ses *volets*.|60.44 Le soir,|61.22 je trouve un *mot*|61.95 sous ma porte.|63.12 Il dit :|64.04 « Demain,|64.73 ne dis surtout|65.45 pas *bonjour*. »|67.04 Le problème…|68.12 c'est que c'était|68.75 *mon* écriture.`.split('|').map(s=>{const i=s.indexOf(' ');return[+s.slice(0,i),s.slice(i+1)]});
lancer({P,ST,FIN,num:1,finST:70,suite:[70.3,'ne dis pas bonjour'],
  dessus:T=>{for(const[n,a,b]of[[1,43.72,44.8],[2,44.92,46],[3,46.13,47.4]])if(T>=a&&T<b)texte('*'+n+'*',W/2,360,330,pop(T-a))}});
