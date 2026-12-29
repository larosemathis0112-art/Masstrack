# Musique et bruitages 100 % synthétisés (aucun droit d'auteur). Usage : python3 ep02/son.py sortie.wav
import numpy as np,sys,wave,re
R=44100;D=float(re.search(r'const FIN=([\d.]+)',open('ep02/episode.js').read())[1]);N=int(R*D);mus=np.zeros(N);fx=np.zeros(N);rng=np.random.default_rng(3)
def put(b,t,x,g=1):
    i=int(t*R)
    if i>=N:return
    x=x[:N-i];b[i:i+len(x)]+=g*x
T=lambda d:np.arange(int(R*d))/R
f=lambda m:440*2**((m-69)/12)
def pluck(m,d=.45):t=T(d);return (np.sin(2*np.pi*f(m)*t)+.35*np.sin(4*np.pi*f(m)*t)*np.exp(-t*9)+.15*np.sin(6*np.pi*f(m)*t)*np.exp(-t*16))*np.exp(-t*8)*np.minimum(1,t*400)
def bell(m,d=1.8):t=T(d);return (np.sin(2*np.pi*f(m)*t)+.4*np.sin(2*np.pi*f(m)*2.76*t)*np.exp(-t*6))*np.exp(-t*2.6)*np.minimum(1,t*500)
def sweep(a,b,d,k=1):t=T(d);fr=a*(b/a)**((t/d)**k);return np.sin(2*np.pi*np.cumsum(fr)/R)*np.sin(np.pi*np.clip(t/d,0,1))**.5
def noise(d,lp=.2):
    x=rng.normal(size=int(R*d));w=max(1,int(1/lp));return np.convolve(x,np.ones(w)/w,'same')*w**.5
def boing(d=.32,a=170):t=T(d);return np.sin(2*np.pi*np.cumsum(a+260*(t/d)+35*np.sin(2*np.pi*17*t))/R)*np.exp(-t*7)
def thud():t=T(.5);return np.sin(2*np.pi*np.cumsum(120*np.exp(-t*9)+38)/R)*np.exp(-t*8)+.25*noise(.5,.1)*np.exp(-t*30)
def clac():t=T(.12);return noise(.12,.5)*np.exp(-t*45)+.6*np.sin(2*np.pi*210*t)*np.exp(-t*35)
def tic(p=1900):t=T(.07);return np.sin(2*np.pi*p*t)*np.exp(-t*80)
def whoosh(d=.35):t=T(d);return noise(d,.12)*np.sin(np.pi*t/d)**2*.5
c={m[0]:float(m[1])for m in re.findall(r"(\w+):\[([\d.]+),",open('ep02/repliques.js').read())}
b=60/112/2 # croche
CH=[[45,57,60,64],[41,57,60,65],[38,57,62,65],[40,56,59,64]];ARP=[1,2,3,2,1,3,2,3]
MEL=[76,None,72,None,74,76,None,71,69,None,72,None,74,None,71,None]
def groove(a,z,mel=True,g=1):
    i=0
    while a+i*b<z:
        t=a+i*b;c=CH[(i//8)%4];put(mus,t,pluck(c[ARP[i%8]]+12),.16*g)
        if i%4==0:put(mus,t,pluck(c[0],.6),.42*g)
        if i%4==2:put(mus,t,tic(5200),.10*g);put(mus,t,noise(.05,.8)*np.exp(-T(.05)*70),.05*g)
        m=MEL[i%16]
        if mel and m and (i//16)%2:put(mus,t,pluck(m,.5),.15*g)
        i+=1
def nappe(a,z,ns,g=.05):
    t=T(z-a);x=sum(np.sin(2*np.pi*f(n)*t*(1+d))for n in ns for d in(0,.004))
    put(mus,a,x*np.minimum(1,t/.7)*np.minimum(1,(z-a-t)/.5),g/len(ns)*2)
def pouf(t,g=1):put(fx,t,thud(),.7*g);put(fx,t,whoosh(.45),.8*g);put(fx,t+.05,sweep(500,1300,.16),.25*g)
def saut(t):put(fx,t,boing(.3,180),.28)
groove(0,c['f1']-.1);groove(c['f2']-.05,c['g2']-.2,True,1.1);groove(c['m1'],c['n1']-.2,False,.8);groove(c['s1'],c['t1']-.15,True,1.1)
nappe(c['g2']-.1,c['g4'],[45,51,57],.08);nappe(c['i1']-.2,c['k4'],[33,45,48,51],.08);nappe(c['l1'],c['l3'],[33,45,46],.08);nappe(c['n1'],c['r1'],[33,40,45],.08);nappe(c['t1'],c['fin']+.5,[33,45,46,52],.09)
for i,n in enumerate([69,68,64,63,69,68,64,60]):put(mus,c['t1']+.3+i*.8,bell(n),.12)
for k in('d1','i1','m1','u1'):put(fx,c[k]-.1,whoosh(.3),.3)
for k in('a4','e1','h1'):pouf(c[k])
put(fx,c['b1']+.6,sweep(900,1400,.12),.2);put(fx,c['d3'],bell(84,.8),.15);put(fx,c['d3']+.12,bell(88,.8),.15)
put(fx,c['e1']+.45,sweep(1500,400,.42),.2);put(fx,c['e1']+.9,clac(),.6);put(fx,c['e1']+1.25,clac(),.3)
for x in np.arange(c['f1'],c['g1']-.2,.13):put(fx,x,clac(),.13)
put(fx,c['h1']+.8,clac(),.6);put(fx,c['h1']+.8,boing(.25,240),.2)
for x in np.arange(c['i1'],c['i3']-.2,.35):put(fx,x,tic(1200),.2);put(fx,x+.03,clac(),.15)
put(fx,c['i3']+.08,clac(),.8);put(fx,c['k1'],thud(),.8);put(fx,c['k4']+.3,sweep(700,1300,.12),.25)
for x in np.arange(c['k1']+.5,c['k4'],.42):put(fx,x,thud(),.35)
pouf(c['l3']+.02,1.3);put(fx,c['l3']+.9,sweep(700,180,.7),.2)
tz=T(.45);bz=(np.sign(np.sin(2*np.pi*100*tz))*.5+.3*noise(.45,.6))
for k in('n2','n3'):put(fx,c[k],bz,.09);put(fx,c[k],tic(2600),.25);put(fx,c[k]+.45,tic(2200),.2)
put(fx,c['o1'],thud(),.6);put(fx,c['o1'],bell(76),.2);put(fx,c['o2'],bell(64),.25)
for i,x in enumerate(np.arange(c['p2'],c['q3']-.1,.11)): # murmures sous la rue
    d=.16;q=T(d);put(fx,x,(np.sin(2*np.pi*(110+37*(i*7%5))*q)+.4*np.sin(2*np.pi*(330+60*(i%3))*q))*np.sin(np.pi*q/d)**2,.05)
q=T(.7);[put(fx,c['q3'],np.sin(2*np.pi*f(n)*q)*np.sin(np.pi*q/.7),.07)for n in(45,52,57)]
put(fx,c['r2'],bell(84,.8),.15);pouf(c['s1']+.15,1.4);pouf(c['s1']+.22,.8)
for k in('s3','s4','s5'):saut(c[k]);put(fx,c[k],bell({'s3':72,'s4':76,'s5':81}[k]),.2)
put(fx,c['t2'],sweep(300,700,.9),.12);put(fx,c['u2'],thud(),1.0)
for x in np.arange(c['u3'],c['fin'],.45):put(fx,x,thud(),.35)
pouf(c['fin']+.6,1.3);put(fx,c['fin']+1.1,bell(75),.2);put(fx,c['fin']+1.35,bell(81),.2)
def w(p,x):
    o=wave.open(p,'wb');o.setnchannels(1);o.setsampwidth(2);o.setframerate(R);o.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes());o.close()
w(sys.argv[1],np.tanh(mus*.8+fx*.75))
