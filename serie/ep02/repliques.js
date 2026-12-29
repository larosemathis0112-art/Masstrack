// [début en s, texte affiché]. Calé sur les silences de voix.mp3.
export const R=Object.entries({
a1:[0,'Dans ma ville,'],a2:[0.82,'si tu dis *bonjour*'],a3:[1.65,"à quelqu'un,"],a4:[2.47,'il *disparaît*.'],
b1:[3.72,'Et moi,'],b2:[4.3,"je suis quelqu'un de très *poli*."],
c1:[6.4,'Ce matin,'],c2:[6.95,'je sors de chez moi.'],d1:[8.3,'Je croise le *facteur*.'],d2:[9.59,'Je lui dis :'],d3:[10.46,'« *Bonjour !* »'],
e1:[11.45,'*Pouf.*'],e2:[12.24,'Plus de facteur.'],e3:[13.2,'Juste sa *casquette*.'],
f1:[14.79,'Je panique.'],f2:[15.63,'Je cours à la *boulangerie*.'],g1:[17.02,'La boulangère me *sourit*.'],g2:[18.31,'Et moi,'],g3:[18.8,'par réflexe…'],g4:[20.01,'« *Bonjour.* »'],
h1:[21,'*Pouf.*'],h2:[21.75,'Plus de boulangère.'],h3:[22.76,'Juste une *baguette*.'],
i1:[24.26,'Et là,'],i2:[24.78,'la *mamie* arrive.'],i3:[25.94,'Vite,'],i4:[26.4,'je me bouche la *bouche*.'],j1:[27.75,'Elle me regarde,'],j2:[28.77,'et elle me dit :'],j3:[29.82,'« Alors mon petit,'],j4:[31.09,'on ne dit pas *bonjour* ? »'],
k1:[32.84,"Elle l'a *dit*."],k2:[33.96,'À *moi*.'],k3:[35.05,'Et…'],k4:[35.94,'je suis toujours *là*.'],l1:[37.39,'Par contre,'],l2:[37.9,'derrière moi,'],l3:[38.55,"il n'y a plus de *mairie*."],
m1:[40.06,'Alors je vais voir *Gérard*,'],m2:[41.25,'le lampadaire.'],m3:[42.31,'Je lui chuchote :'],m4:[43.48,'« Gérard, ils sont *où* ? »'],n1:[45.83,'Il clignote.'],n2:[46.96,'*Une* fois.'],n3:[47.87,'*Deux* fois.'],o1:[48.85,'Et il éclaire…'],o2:[49.91,'le *sol*.'],
p1:[51.04,'Je colle mon oreille.'],p2:[52.43,'Sous la rue,'],p3:[53.15,'il y a des *voix*.'],q1:[54.23,'Et elles répètent'],q2:[54.86,'toutes le même mot :'],q3:[56.09,'« *Bonsoir.* »'],
r1:[57.41,'Alors moi aussi, je dis :'],r2:[58.85,'« *Bonsoir !* »'],s1:[59.91,'Et *pouf*,'],s2:[60.77,'tout le monde *revient* !'],s3:[61.86,'Le facteur,'],s4:[62.45,'la boulangère,'],s5:[63.3,'même la *mairie*.'],
t1:[64.7,'Sauf que…'],t2:[65.79,"il y a quelqu'un *en plus*."],u1:[67.52,'Il a *mon* ciré.'],u2:[68.74,'Il a *ma* tête.'],u3:[69.86,'Et il me dit :'],u4:[70.95,'« Bonjour, *Léo*. »'],
fin:[72.3,'']});
export const c=Object.fromEntries(R.map(([k,v])=>[k,v[0]]));
export const ST=R.map(([k,v])=>v);
