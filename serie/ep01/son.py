# Musique et bruitages 100 % synthétisés (aucun droit d'auteur). Usage : python3 ep01/son.py sortie.wav
import numpy as np,sys,wave
R=44100;D=72.4;N=int(R*D);mus=np.zeros(N);fx=np.zeros(N);rng=np.random.default_rng(3)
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
groove(0,20.5);groove(28.9,34.4,True,1.05);groove(49.4,51.4,False)
def nappe(a,z,ns,g=.05):
    t=T(z-a);x=sum(np.sin(2*np.pi*f(n)*t*(1+d))for n in ns for d in(0,.004))
    put(mus,a,x*np.minimum(1,t/.7)*np.minimum(1,(z-a-t)/.5),g/len(ns)*2)
nappe(20.5,24.6,[33,45,48,51],.09);nappe(38.2,47.4,[33,40],.09);nappe(51.4,56.3,[33,45,46,52],.09);nappe(60.2,69.6,[33,45,52],.06)
for t,m in[(24.7,69),(25.2,64),(26.4,60),(27.15,57)]:put(mus,t,bell(m),.2)
for i,m in enumerate([81,76,72,76,80,76,71,None]*2):
    if m:put(mus,60.4+i*.56,bell(m),.11)
# bruitages
for t in np.arange(.35,3,.33):put(fx,t,boing(.28,150+rng.integers(0,130)),.10)
put(fx,3.05,whoosh(),.5);put(fx,4.02,thud(),.8);put(fx,4.15,sweep(900,1500,.12),.25)
put(fx,5.95,sweep(500,1000,.1),.25);put(fx,8.45,whoosh(),.4)
for t in np.arange(8.7,11.2,.21):put(fx,t,boing(.28,140+rng.integers(0,160)),.13)
for t,a in((11.45,230),(12.0,240),(12.75,170),(13.35,180),(14.15,300),(14.95,310)):put(fx,t,boing(.34,a),.3)
put(fx,15.7,sweep(280,1500,1.0),.2);put(fx,16.75,sweep(1500,350,.65),.16);put(fx,17.4,whoosh(),.3)
put(fx,24.5,whoosh(.5),.4);put(fx,27.14,thud(),.5)
for a,z in((30.05,30.72),(30.95,31.42),(31.62,32.3)):put(fx,a,boing(.4,210),.4);put(fx,z,thud(),.3)
put(fx,34.42,sweep(1700,300,1.1,.7),.3);put(fx,34.45,clac(),.4);put(fx,35.88,thud(),1.3);put(fx,35.88,clac(),.5)
t=T(2.1);bz=np.sign(np.sin(2*np.pi*100*t))*.5+.3*noise(2.1,.6);e=np.zeros_like(t);on=[0,.13,.3,.42,.8,.95,1.15,1.5,1.62,1.8]
for i in range(0,10,2):e[(t>on[i])&(t<on[i+1])]=1
put(fx,40.2,bz*e,.10)
for x in on:put(fx,40.2+x,tic(2600),.2)
for t0 in np.arange(42.6,47.5,.5):put(fx,t0,tic(1500),.22)
for t0,p in((43.72,60),(44.92,62),(46.13,64)):put(fx,t0,thud(),.9);put(fx,t0,pluck(p,.6),.25)
put(fx,48.5,sweep(700,1300,.12),.3);put(fx,48.68,sweep(900,1700,.1),.2)
put(fx,51.9,sweep(1200,300,1.0),.10);put(fx,55.05,thud(),.8)
put(fx,56.8,whoosh(1.3),.7)
for t0 in np.arange(56.9,58.6,.075):put(fx,t0,clac(),.10)
for i in range(16):put(fx,58.68+i*.055,clac(),.45*rng.uniform(.6,1))
put(fx,59.65,thud(),.7);put(fx,61.2,noise(.75,.5)*np.sin(np.pi*T(.75)/.75)**2,.05)
put(fx,63.0,whoosh(.3),.3);put(fx,66.9,whoosh(.3),.3)
put(fx,69.7,thud(),1.2);t=T(2.6)
put(fx,69.75,sum(np.sin(2*np.pi*f(n)*t)for n in(45,51,57,63))*np.exp(-t*1.3)*np.minimum(1,t*60),.13)
put(fx,70.3,bell(75),.2);put(fx,70.55,bell(81),.2)
def w(p,x):
    o=wave.open(p,'wb');o.setnchannels(1);o.setsampwidth(2);o.setframerate(R);o.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes());o.close()
w(sys.argv[1],np.tanh(mus*.8+fx*.75))
