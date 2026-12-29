// [début en s, texte affiché]. MINUTAGE PROVISOIRE : à recaler sur les silences de voix.mp3.
export const R=Object.entries({
a1:[0,'Dans ma ville,'],a2:[.9,'si tu dis *bonjour*'],a3:[1.9,"à quelqu'un,"],a4:[2.7,'il *disparaît*.'],
b1:[4.0,'Et moi, je suis'],b2:[4.8,"quelqu'un de très *poli*."],
c1:[6.6,'Ce matin,'],c2:[7.2,'je sors de chez moi.'],d1:[8.7,'Je croise le *facteur*.'],d2:[10.3,'Je lui dis :'],d3:[11.2,'« *Bonjour !* »'],
e1:[12.2,'*Pouf.*'],e2:[13.0,'Plus de facteur.'],e3:[14.4,'Juste sa *casquette*.'],
f1:[16.1,'Je panique.'],f2:[17.2,'Je cours à la *boulangerie*.'],g1:[19.1,'La boulangère me *sourit*.'],g2:[20.8,'Et moi,'],g3:[21.4,'par réflexe…'],g4:[22.8,'« *Bonjour.* »'],
h1:[23.8,'*Pouf.*'],h2:[24.6,'Plus de boulangère.'],h3:[26.0,'Juste une *baguette*.'],
i1:[27.7,'Et là,'],i2:[28.4,'la *mamie* arrive.'],i3:[29.9,'Vite,'],i4:[30.4,'je me bouche la *bouche*.'],j1:[32.2,'Elle me regarde,'],j2:[33.3,'et elle me dit :'],j3:[34.4,'« Alors mon petit,'],j4:[35.6,'on ne dit pas *bonjour* ? »'],
k1:[37.5,"Elle l'a *dit*."],k2:[38.7,'À *moi*.'],k3:[39.8,'Et…'],k4:[40.5,'je suis toujours *là*.'],l1:[42.2,'Par contre,'],l2:[43.0,'derrière moi,'],l3:[44.0,"il n'y a plus de *mairie*."],
m1:[46.0,'Alors je vais voir *Gérard*,'],m2:[47.5,'le lampadaire.'],m3:[48.7,'Je lui chuchote :'],m4:[49.8,'« Gérard, ils sont *où* ? »'],n1:[51.7,'Il clignote.'],n2:[52.9,'*Une* fois.'],n3:[53.9,'*Deux* fois.'],o1:[55.0,'Et il éclaire…'],o2:[56.4,'le *sol*.'],
p1:[57.6,'Je colle mon oreille.'],p2:[59.1,'Sous la rue,'],p3:[60.0,'il y a des *voix*.'],q1:[61.4,'Et elles répètent toutes'],q2:[62.6,'le même mot :'],q3:[63.7,'« *Bonsoir.* »'],
r1:[65.0,'Alors moi aussi, je dis :'],r2:[66.5,'« *Bonsoir !* »'],s1:[67.6,'Et *pouf*,'],s2:[68.3,'tout le monde *revient* !'],s3:[69.7,'Le facteur,'],s4:[70.4,'la boulangère,'],s5:[71.2,'même la *mairie*.'],
t1:[72.7,'Sauf que…'],t2:[74.0,"il y a quelqu'un *en plus*."],u1:[75.7,'Il a *mon* ciré.'],u2:[77.0,'Il a *ma* tête.'],u3:[78.2,'Et il me dit :'],u4:[79.4,'« Bonjour, *Léo*. »'],
fin:[80.7,'']});
export const c=Object.fromEntries(R.map(([k,v])=>[k,v[0]]));
export const ST=R.map(([k,v])=>v);
