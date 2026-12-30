import {lire} from '/moteur/accessoires.js';
// MINUTAGE PROVISOIRE : à recaler sur ep06/voix.mp3
export const {c,ST}=lire(`
a1 0 Dans ma ville,
a2 .95 il est interdit de *rire*.
a3 2.5 Interdit de *courir*.
a4 4.0 Et interdit de dire *bonjour* aux lampadaires.
b1 6.7 Moi, j'en ai *marre*.
b2 8.2 Alors je vais voir le *maire*,
b3 9.6 et je lui dis :
b4 10.5 « Je veux être maire à ta *place* ! »
c1 12.8 Il sourit.
c2 13.9 « D'accord.
c3 14.8 Tu as *trente jours*.
c4 16.5 Mais si tu perds…
c5 17.9 tu deviens un *lampadaire*. »
d1 20 Le problème ?
d2 21 Ma cagnotte est *vide*.
d3 22.8 Alors, *un abonné*,
d4 24 égal *une pièce*.
e1 25.8 Et c'est *vous* qui décidez de tout.
e2 27.9 Première *promesse*.
f1 29.4 
f2 32.2 
g1 34.8 Écris *A* ou *B* en commentaire.
g2 37.2 Le choix qui gagne, je le *fais*.
h1 39.4 Et là, Gérard *clignote*.
h2 41.2 Il me dit tout bas :
h3 42.8 « Surtout…
h4 43.9 *pas B.* »
fin 45
`);
