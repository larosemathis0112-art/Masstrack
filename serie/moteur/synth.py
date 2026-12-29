# Instruments et bruitages synthétisés, communs aux épisodes.
import numpy as np,sys,wave,re,os
R=44100;EP=os.path.dirname(sys.argv[0]) or '.';D=float(re.search(r'const FIN=([\d.]+)',open(EP+'/episode.js').read())[1])
c={m[0]:float(m[1])for m in re.findall(r'^(\w+) ([\d.]+)',open(EP+'/repliques.js').read(),re.M)};
N=int(R*D);mus=np.zeros(N);fx=np.zeros(N);rng=np.random.default_rng(3)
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
def w(p,x):
    o=wave.open(p,'wb');o.setnchannels(1);o.setsampwidth(2);o.setframerate(R);o.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes());o.close()
def pouf(t,g=1):put(fx,t,thud(),.7*g);put(fx,t,whoosh(.45),.8*g);put(fx,t+.05,sweep(500,1300,.16),.25*g)
def pas(a,z,d=.13,g=.13):
    for x in np.arange(a,z,d):put(fx,x,clac(),g)
def coeur(a,z,d=.45,g=.35):
    for x in np.arange(a,z,d):put(fx,x,thud(),g)
def ding(t,m=84,g=.18):put(fx,t,bell(m,.9),g)
def boite(a,z,g=.11,notes=(81,76,72,76,80,76,71,68)):
    i=0
    while a+i*.5<z:put(mus,a+i*.5,bell(notes[i%len(notes)]),g);i+=1
def buzz(t,d=.45,g=.09):q=T(d);put(fx,t,np.sign(np.sin(2*np.pi*100*q))*.5+.3*noise(d,.6),g)
def final(t):
    q=T(2.6);put(fx,t,thud(),1.2);put(fx,t,sum(np.sin(2*np.pi*f(n)*q)for n in(45,51,57,63))*np.exp(-q*1.3)*np.minimum(1,q*60),.13);ding(t+.7,75);ding(t+.95,81)
def fin():w(sys.argv[1],np.tanh(mus*.8+fx*.75))
