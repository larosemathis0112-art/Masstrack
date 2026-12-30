# Assemble les deux prises de voix et écrit repliques.js avec le minutage exact.
import subprocess
# (prise, début, fin, silence ajouté après)
SEG=[('a',0,6.2,.1),('a',6.2,10.5,.1),('a',10.5,16.85,.25),('b',0,4.17,.1),('b',4.17,5.6,.15),('b',5.6,10.03,.15),('a',16.85,21.13,4.3),('a',21.13,26.75,.4),('b',10.03,15.6,.45),('a',26.75,29.75,3.75),('a',29.75,33.76,0)]
R=[('a1','a',0,"Dans ma ville,"),('a2','a',.88,"il est interdit de *rire*."),('a3','a',2.54,"Interdit de *courir*."),('a4','a',3.92,"Et interdit de dire *bonjour* aux lampadaires."),
('b1','a',6.42,"Moi, j'en ai *marre*."),('b2','a',7.94,"Alors je dis au *maire* :"),('b3','a',9.16,"« Je veux ta *place* ! »"),
('c1','a',10.77,"Il sourit."),('c2','a',11.73,"« D'accord."),('c3','a',12.56,"Tu as *trente jours*."),('c4','a',13.76,"Mais si tu perds…"),('c5','a',15.3,"tu deviens un *lampadaire*. »"),
('i1','b',0,"Dix minutes plus tard,"),('i2','b',1.28,"son *affiche* est partout."),('i3','b',2.84,"Même sur mon *front*."),('j2','b',4.2,"Le *croissant* hésite."),
('p1','b',5.66,"Pour être *candidat*,"),('p2','b',6.86,"il faut *cent pièces*."),('p3','b',8.22,"Sinon, je suis *éliminé*."),
('d1','a',17.18,"Ma cagnotte est presque *vide*."),('d3','a',19.12,"*Un abonné*,"),('d4','a',19.9,"égal *une pièce*."),
('v1','a',21.12,""),('e1','a',21.28,"Et c'est *vous* qui décidez."),('f1','a',22.86,""),('f2','a',24.86,""),('g1','a',26.79,"Écris *A* ou *B*."),('g2','a',28.16,"Le choix qui gagne, je le *fais*."),
('k1','b',10.14,"Mais dans l'*urne*…"),('k2','b',11.55,"il y a *déjà* un vote."),('k3','b',13.2,"Signé :"),('k4','b',13.84,"*Léo,*"),('k5','b',14.46,"numéro *quarante-neuf*."),
('g3','a',29.74,""),('h1','a',29.95,"Et là, Gérard me dit tout bas :"),('h3','a',32.14,"« Surtout…"),('h4','a',33.14,"*pas B.* »")]
f=[];pos=0;L=[]
for i,(p,a,b,g) in enumerate(SEG):
    n='ab'.index(p);f.append(f"[{n}:a]aresample=44100,aformat=channel_layouts=mono,atrim={a}:{b},asetpts=N/SR/TB,afade=t=in:d=0.015,afade=t=out:st={b-a-.02}:d=0.02,apad=pad_dur={g}[s{i}]")
    L+=[(k,pos+t-a,x)for k,q,t,x in R if q==p and a<=t<b];pos+=b-a+g
L.append(('fin',pos+.15,''));assert len(L)==len(R)+1
# phrases de Hugo déjà enregistrées dans les épisodes 2 à 5 : (clé, épisode, début, fin, repère, décalage, gain, texte)
R2=[('s1',4,43.77,44.15,'v1',.3,1,'Et là,'),('s2',5,48.39,48.95,'v1',.85,1.45,"*J'ouvre.*"),('s3',3,50.62,51.13,'v1',1.6,1,'Dedans…'),('s4',4,42.62,43.32,'v1',3.35,1.5,'Comme des *jouets*.'),('s5',2,25.91,26.17,'g3',.35,1,''),('s6',2,14.76,15.42,'g3',1.35,1,'')]
T0={k:t for k,t,_ in L};ins=[];g=[]
for i,(k,e,a,b,r,d,v,x) in enumerate(R2):
    t=T0[r]+d;L.append((k,t,x));ins+=['-i',f'ep0{e}/voix.mp3']
    g.append(f"[{i+2}:a]aresample=44100,aformat=channel_layouts=mono,atrim={a}:{b},asetpts=N/SR/TB,volume={v},afade=t=in:d=0.012,afade=t=out:st={b-a-.04}:d=0.04,adelay={round(t*1000)}[r{i}]")
L.sort(key=lambda l:l[1])
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','ep06/voix-a.mp3','-i','ep06/voix-b.mp3',*ins,'-filter_complex',';'.join(f+g)+';'+''.join(f'[s{i}]'for i in range(len(SEG)))+f'concat=n={len(SEG)}:v=0:a=1[m];[m]'+''.join(f'[r{i}]'for i in range(len(R2)))+f'amix=inputs={len(R2)+1}:normalize=0:duration=first,alimiter=limit=0.9:level=0[o]','-map','[o]','-b:a','192k','ep06/voix.mp3'],check=True)
open('ep06/repliques.js','w').write("import {lire} from '/moteur/accessoires.js';\n// écrit par montage.py\nexport const {c,ST}=lire(`\n"+'\n'.join(f'{k} {t:.2f} {x}'for k,t,x in L)+'\n`);\n');print('fin',round(pos,2))
