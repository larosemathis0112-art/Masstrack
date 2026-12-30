// Habillage de la campagne (saison 2) : compte à rebours, cagnotte, cartes A/B, résultats.
import {X,W,texte,pop,ss,cl} from './scene.js';
const boite=(x,y,w,h,r,c)=>{X.fillStyle='#1b1430';X.beginPath();X.roundRect(x-9,y-9,w+18,h+18,r+9);X.fill();X.fillStyle=c;X.beginPath();X.roundRect(x,y,w,h,r);X.fill()};
const mots=(s,x,y,px,c='#1b1430',al='center')=>{X.font=px+'px Lilita';X.textAlign=al;X.textBaseline='middle';X.fillStyle=c;X.fillText(s,x,y);X.textAlign='left'};
const zoom=(x,y,k,f)=>{X.save();X.translate(x,y);X.scale(k,k);X.translate(-x,-y);f();X.restore()};
// bandeau du haut : { jours restants, pièces dans la cagnotte (= abonnés), objectif }
export function bandeau(t,{jours,pieces,but}){if(t<0)return;zoom(W/2,400,pop(t),()=>{
  boite(110,340,240,120,40,'#e2483d');mots('J-'+jours,230,404,84,'#fff');
  boite(400,340,570,120,40,'#fff8e2');X.fillStyle='#ffd42e';X.beginPath();X.roundRect(400,340,Math.max(80,570*cl(pieces/but)),120,40);X.fill();
  X.fillStyle='#c98a12';X.beginPath();X.arc(462,400,42,0,7);X.fill();X.fillStyle='#ffe98a';X.beginPath();X.arc(462,400,32,0,7);X.fill();mots('L',462,404,44,'#c98a12');
  mots(pieces.toLocaleString('fr-FR')+' / '+but.toLocaleString('fr-FR'),735,404,62)})}
// les deux choix. tA/tB : temps depuis l'apparition de chaque carte ; res={a:62} affiche les résultats en %
export function cartes(tA,tB,A,B,res){const c=(t,x,l,col,L,p)=>{if(t<0)return;zoom(x+215,1010,pop(t),()=>{
  boite(x,800,430,420,56,col);mots(l,x+215,920,210,'#fff');X.fillStyle='rgba(255,255,255,.94)';X.beginPath();X.roundRect(x+20,1035,390,165,36);X.fill();
  L.forEach((s,i)=>mots(s,x+215,1118+(i-(L.length-1)/2)*62,s.length>11?52:60));
  if(p!=null){const k=ss(.2,1.4,t);boite(x,1250,430,70,30,'#fff8e2');X.fillStyle=col;X.beginPath();X.roundRect(x,1250,Math.max(60,430*p/100*k),70,30);X.fill();mots(Math.round(p*k)+' %',x+215,1288,54)}})};
  c(tA,80,'A','#2f7de1',A,res?.a);c(tB,570,'B','#e2483d',B,res&&100-res.a)}
// compte à rebours 5, 4, 3, 2, 1 puis « VOTE ! »
export function minuteur(t,de=5){if(t<0)return;const n=de-Math.floor(t),k=pop(t%1);texte(n>0?'*'+n+'*':'*VOTE !*',W/2,1400,n>0?230:150,n>0?k:1)}
