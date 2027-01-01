# Répliques de l'épisode 7. Sans voix : minutage estimé. Avec ep07/voix-brute.mp3 + ep07/debuts.json
# ({clé: début en s} dans la prise brute), pose la voix dans l'ordre et écrit le minutage exact.
import json,os,re,subprocess
R="""a1 Dans ma ville,
a2 vous avez voté *A*.
b1 Alors, à minuit,
b2 le *mercredi* revient !
c1 Tout le monde *danse*.
c2 Même le *croissant*.
d1 Mais le lendemain…
d2 c'est *encore* mercredi.
d3 Et le jour d'après ?
d4 *Mercredi.*
e1 La mamie fête son *anniversaire*
e2 pour la *neuvième* fois.
e3 Moi, j'ai mangé neuf *gâteaux*.
e4 J'ai mal au *ventre*.
f1 Je demande *pourquoi* à Gérard.
f2 Il me dit : « *Oups.* »
g1 Le maire, lui, il *rigole*.
g2 « Toujours mercredi ?
g3 Alors, *jamais* d'élection ! »
h1 Pour l'arrêter, je dois être *candidat*.
h2 Il me manque *vingt-sept* pièces.
h3 Un abonné, égal *une pièce*.
i1 Et la ville cherche le *coupable*.
i2 Le coupable…
i3 c'est *moi*.
j1 C'est *vous* qui décidez.
j2 A : j'avoue *tout*.
j3 B : j'accuse le *maire*.
j4 Écris *A* ou *B*.
j5 Vous avez *quarante-huit* heures.
k1 Le soir, sous mon oreiller,
k2 je trouve la *page* du mercredi.
k3 Derrière, c'est écrit :
k4 « *Merci, Léo.* »
k5 Signé :
k6 numéro *quarante-neuf*.
l1 Et là, Gérard me dit tout bas :
l2 « Petit…
l3 il est *derrière toi*. »"""
R=[l.split(' ',1) for l in R.split('\n')]
PAUSE={'b1':.2,'c1':.5,'d1':.5,'e1':.35,'e3':.3,'f1':.35,'i2':.2,'g1':.4,'h1':.3,'i1':.35,'j1':.4,'k1':.6,'l1':.5,'l3':.3}  # silence ajouté AVANT la réplique
L=[];D='ep07/debuts.json'
if os.path.exists(D):
    d=json.load(open(D));fin=d.pop('fin');g=[];pos=0;cur=0;f=[]
    ks=[k for k,_ in R];cuts=[0]+[max(0,d[k]-.06) for k in ks if k in PAUSE]+[fin]
    pk=[None]+[k for k in ks if k in PAUSE]
    for i,(a,b) in enumerate(zip(cuts,cuts[1:])):
        p=PAUSE.get(pk[i],0);pos+=p
        f.append(f"[0:a]aresample=44100,aformat=channel_layouts=mono,atrim={a}:{b},asetpts=N/SR/TB,afade=t=in:d=0.012,afade=t=out:st={b-a-.02}:d=0.02,adelay={round(pos*1000)}[s{i}]")
        L+=[(k,max(0,pos+d[k]-a-.02),x) for k,x in R if a<=d[k]<b];pos+=b-a
    n=len(f);subprocess.run(['ffmpeg','-y','-loglevel','error','-i','ep07/voix-brute.mp3','-filter_complex',';'.join(f)+';'+''.join(f'[s{i}]'for i in range(n))+f'amix=inputs={n}:normalize=0:duration=longest[o]','-map','[o]','-b:a','192k','ep07/voix.mp3'],check=True)
    assert len(L)==len(R)
else:
    pos=0
    for k,x in R:pos+=PAUSE.get(k,0);L.append((k,pos,x));pos+=.24+.058*len(re.sub(r'[*«» ]','',x))
L.append(('fin',pos+.3,''))
open('ep07/repliques.js','w').write("import {lire} from '/moteur/accessoires.js';\n// écrit par montage.py\nexport const {c,ST}=lire(`\n"+'\n'.join(f'{k} {t:.2f} {x}' for k,t,x in L)+'\n`);\n')
FIN=max(61,round(pos+2.6,1));s=open('ep07/episode.js').read();open('ep07/episode.js','w').write(re.sub(r'const FIN=[\d.]+',f'const FIN={FIN}',s,count=1))
print('fin voix',round(pos,2),'FIN',FIN)
