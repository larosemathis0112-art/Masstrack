import {lire} from '/moteur/accessoires.js';
// MINUTAGE PROVISOIRE : à recaler sur les pauses de voix.mp3 (./moteur/pauses.sh ep05/voix.mp3)
export const {c,ST}=lire(`
a1 0 Dans ma ville,
a2 .95 les lampadaires ne *parlent* pas.
a3 3 Sauf *Gérard*.
a4 4.2 Et sauf le *mercredi*.
b1 6 Il est *minuit*.
b2 7.2 Toute la ville est figée.
b3 9 Et *le maire* me cherche.
c1 10.7 Je me cache derrière *Gérard*.
c2 12.6 Et là, j'entends :
c3 14 « *Psst…* petit. »
d1 15.8 Gérard *parle* !
d2 17 Il me dit :
d3 17.9 « Avant, j'étais comme *toi*.
d4 19.6 Je trouvais la ville *bizarre*.
d5 21.4 Alors le maire m'a changé
d6 22.6 en *lampadaire*. »
e1 24.2 Je lui demande :
e2 25.1 « Et les *autres Léo* ? »
e3 26.8 Il éclaire la rue.
f1 28.2 Un *arbre*.
f2 29.2 Un *banc*.
f3 30.2 Une *poubelle*.
f4 31.4 Et ils ouvrent tous les *yeux*.
g1 33.6 Gérard me dit :
g2 34.5 « Il y a une *sortie*,
g3 35.5 au bout de la rue.
g4 36.9 *Cours !* »
h1 37.9 Je cours.
h2 38.8 Le maire me *poursuit*.
h3 40.3 Il va *m'attraper* !
i1 41.7 Mais la *poubelle*
i2 42.6 lui fait un *croche-pied*.
i3 44.2 Merci, *Léo*.
j1 45.6 Au bout de la rue,
j2 46.6 il n'y a *plus* de rue.
j3 48.3 Il y a un *mur*,
j4 49.3 peint en *bleu ciel*.
j5 50.7 Avec une petite *porte*.
j6 52.3 *J'ouvre.*
k1 53.4 Derrière,
k2 54.1 il y a une *chambre*.
k3 55.5 Une chambre *géante*.
l1 57 Et un enfant *géant*
l2 58 me regarde.
m1 59.2 Il ouvre la bouche,
m2 60.2 et il dit :
m3 61.2 « *Maman…*
m4 62.5 mon jouet a *bougé*. »
fin 64.2
`);
