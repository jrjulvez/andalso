# sonido propio de «La caverna», anclado a la voz. Uso: python3 son.py [voz.mp3]  →  s.wav
import numpy as np,soundfile as sf,json,sys,subprocess,pyloudnorm as pl
from scipy.signal import butter,sosfilt,fftconvolve
J=json.load(open('tiempos.json'));A=np.array(J['mapa']);X=lambda T:float(np.interp(T,A[:,1],A[:,0]))
S=48000;D=J['dur'];N=int(D*S);r=np.random.default_rng(8);t=np.arange(N)/S;x=np.zeros((N,2));T=np.interp(t,A[:,0],A[:,1])
bp=lambda y,a,b:sosfilt(butter(2,[a,b],'bp',fs=S,output='sos'),y);lo=lambda y,a:sosfilt(butter(2,a,'lp',fs=S,output='sos'),y);hi=lambda y,a:sosfilt(butter(2,a,'hp',fs=S,output='sos'),y)
env=lambda p:np.interp(T,[a for a,_ in p],[b for _,b in p]);st=lambda y,p=0:np.stack([y*min(1,1-p),y*min(1,1+p)],1);R=lambda n:r.standard_normal(n)
def pon(a,y,g=1,p=0):
    i=int(a*S);y=y[:max(0,N-i)]
    if len(y):x[i:i+len(y)]+=st(y,p)*g
def golpe(a,f=46,d=2.,g=.8):
    n=int(d*S);q=np.arange(n)/S;pon(a,np.sin(2*np.pi*(f*q+34*(1-np.exp(-q*18))/18))*np.exp(-q/(d/3.6))+lo(R(n),500)*np.exp(-q/.05)*.7,g)
def cadena(a,k=9,g=.35,p=0):
    for _ in range(k):
        n=int(.22*S);q=np.arange(n)/S;y=sum(np.sin(2*np.pi*f*q+r.uniform(0,6))*np.exp(-q/r.uniform(.015,.06))for f in r.uniform(1400,6200,5))/5;pon(a+r.exponential(.09),y,g*r.uniform(.3,1),p+r.uniform(-.2,.2))
def soplo(a,d,g=.4,p=0):
    n=int(d*S);q=np.linspace(0,1,n);y=bp(R(n),300,3800)*np.sin(np.pi*q)**2;pon(a-d/2,y,g,p)
def gota(a,g=.25,p=0):
    n=int(.35*S);q=np.arange(n)/S;f=r.uniform(900,1700);pon(a,np.sin(2*np.pi*(f*q+f*.9*q**2))*np.exp(-q/.035),g,p)
def alas(a,d,g=.3,p=0):
    k=a
    while k<a+d:n=int(.09*S);q=np.linspace(0,1,n);pon(k,lo(R(n),1500)*np.sin(np.pi*q)**2,g,p);k+=.115+r.uniform(-.01,.01)
cueva=[(0,.4),(.6,1.2),(2,1),(10.8,.8),(11.6,1),(12.5,2.6),(15,2.2),(17.2,2.0),(18.6,1.),(20.6,1.),(21.4,2.8),(23.6,3.4),(24.2,.8),(26.4,.0),(32.2,0),(33.2,.9),(41.4,1.1),(41.55,0),(42.6,0),(43.1,.9),(44.6,0),(51.6,0)]
f=lo(R(N),420)*(.7+.3*lo(R(N),5)/.02).clip(.2,1.6);x+=st(f*env(cueva)*.32,.15)
xs=[a for a,_ in cueva];ys=[b for _,b in cueva]
for _ in range(620):
    a=r.uniform(0,D);v=np.interp(np.interp(a,A[:,0],A[:,1]),xs,ys)
    if v<.05:continue
    n=int(r.uniform(.002,.012)*S);pon(a,R(n)*np.exp(-np.arange(n)/n*5),r.uniform(.05,.4)*min(1.6,v)*.6,r.uniform(-.5,.6))
# gotas de cueva
for _ in range(26):
    a=r.uniform(.2,X(42.5));q=np.interp(a,A[:,0],A[:,1])
    if q<20.5 or 32<q<41.4:gota(a,r.uniform(.05,.16),r.uniform(-.7,.7))
# notas: menor y grave en la cueva, mayor fuera, frío hoy
def nota(fs,p,g,vib=.3,br=0):
    y=0
    for k,h in enumerate(fs):
        ph=2*np.pi*h*t+vib*np.sin(2*np.pi*.23*t+k)+k;y=y+np.sin(ph)+.4*np.sin(2*ph+k)+.18*np.sin(3*ph)+br*(.12*np.sin(5*ph)+.1*np.sin(4*ph))
    return st(y/len(fs)*env(p)*g*(1+.12*np.sin(2*np.pi*.31*t)))
x+=nota([36.7,73.4,110.1],[(0,0),(1.5,.8),(10,1),(12.5,1.3),(20,1.1),(23.8,1.3),(25,.3),(26.4,0),(31.5,0),(33,1),(41.4,1.3),(41.6,.15),(42.6,.3),(44,.9),(50.5,1),(51.6,0)],.34)
x+=nota([146.8,174.6,220.4],[(0,0),(5,0),(6.5,.35),(10.6,.6),(12.4,.9),(15.4,.7),(18.6,.5),(20.4,.3),(23.6,1.1),(24.4,0),(33,0),(35,.35),(38.4,.7),(41.35,1.1),(41.6,0),(51.6,0)],.13,.4,1)
x+=nota([146.8,155.9],[(0,0),(21.4,0),(23.7,.9),(24.1,0),(35.2,0),(38.3,.6),(41.4,1),(41.55,0),(46,0),(47.3,.5),(50.6,.7),(51.6,0)],.07,.6,1)
x+=nota([146.8,220,293.7,370,440,587.3],[(0,0),(23.9,0),(25.6,.5),(26.8,1.15),(27.8,.55),(28.9,1.25),(30.6,.9),(31.8,0),(51.6,0)],.3)
x+=st(bp(R(N),1200,7500)*env([(0,0),(24.6,0),(26.75,.5),(27.1,.05),(28,0),(51.6,0)])*.3)
# fuera: brisa y pájaros
x+=st(bp(R(N),300,1400)*env([(0,0),(27.6,0),(28.8,.5),(30.8,.4),(31.9,0),(51.6,0)])*(1+.5*np.sin(2*np.pi*.4*t))*.22,.2)
for _ in range(16):
    a=r.uniform(X(28.7),X(31.0));n=int(r.uniform(.06,.14)*S);q=np.linspace(0,1,n);f0=r.uniform(2600,4400);pon(a,np.sin(2*np.pi*np.cumsum(f0+r.uniform(-900,900)*np.sin(q*7))/S)*np.sin(np.pi*q)**2,.09,r.uniform(-.6,.6))
alas(X(28.9),1.6,.16,.3)
# golpes atados a la palabra
golpe(.12,40,2.6,.8);cadena(X(2.42),12,.4);cadena(X(2.95),7,.3,-.2);golpe(X(2.45),58,.8,.35)
for q in(5.2,6.24,7.28):golpe(X(q)-.02,50,1.4,.6)
alas(X(7.35),.9,.2,.3);soplo(X(10.84),.55,.5,.2);golpe(X(12.46),38,3,.9);soplo(X(17.35),.8,.45,-.3);golpe(X(17.84),44,1.8,.45)
cadena(X(19.4),6,.3);golpe(X(19.88),52,1.3,.6);[cadena(X(19.88)+k*.09,9,.5) for k in range(5)];cadena(X(20.4),14,.5)
soplo(X(20.75),.5,.5);golpe(X(21.86),40,2.4,.6);golpe(X(28.28),41,3.2,.6);soplo(X(31.9),1.0,.4)
for k in range(3):golpe(X(32.5)+k*.42,95,.2,.2)
golpe(X(33.6),64,.7,.85);cadena(X(33.65),4,.14)
for q in(35.2,36.8,37.62):golpe(X(q),54,.9,.35)
golpe(X(38.52),42,1.6,.4);golpe(X(41.52),33,3.6,1.15)
n=int(1.3*S);pon(X(41.5),hi(R(n),2500)*np.exp(-np.arange(n)/S/.35),.22)
for k in range(int((X(45)-X(43.6))*9)):n=int(.03*S);q=np.arange(n)/S;pon(X(43.6)+k/9,np.sin(2*np.pi*1900*q)*np.exp(-q/.004),.13,.4 if k%2 else -.4)
hu=sum(np.sin(2*np.pi*50*k*t)/k for k in(2,4,6));x+=st(hu*env([(0,0),(44,0),(45,.7),(47,.8),(50.8,.5),(51.6,0)])*.03)
for q in(45.9,46.5):
    n=int(.35*S);z=np.arange(n)/S;pon(X(q),lo(np.sign(np.sin(2*np.pi*165*z)),700)*(np.sin(np.pi*np.arange(n)/n)),.06,-.3)
golpe(X(47.36),44,1.4,.5);golpe(X(47.92),32,3.4,1.)
n=int(3*S);h=[lo(R(n),2400)*np.exp(-np.arange(n)/S/.62) for _ in(0,1)];h=[k/np.sqrt((k**2).sum()) for k in h];eco=np.array([fftconvolve(x[:,c],h[c])[:N] for c in(0,1)]).T;x=x+.36*eco
M=pl.Meter(S);voz=len(sys.argv)>1
if voz:
    subprocess.run(['ffmpeg','-v','error','-y','-i',sys.argv[1],'-ar',str(S),'-ac','1','voz.wav'],check=True);v=sf.read('voz.wav')[0];o=[np.zeros(int(J['ini']*S))];p=0
    for a,d in J['cortes']:i=int(a*S);o+=[v[p:i],np.zeros(int(d*S))];p=i
    v=np.concatenate(o+[v[p:]]);v=np.pad(v,(0,max(0,N-len(v))))[:N];v=hi(v,60);v*=10**((-16-M.integrated_loudness(v))/20)
    e=np.sqrt(np.convolve(v**2,np.ones(4800)/4800,'same'));duck=np.convolve(1-.45*np.clip(e/.06,0,1),np.ones(9600)/9600,'same')
    x*=10**((-23-M.integrated_loudness(x))/20);re=np.array([fftconvolve(v,k)[:N] for k in h]).T*(.05*env([(0,1),(26.5,1),(27.5,.25),(31.5,.25),(32.5,1.2),(41.6,1.6),(44,1),(45.5,.3),(51.6,.4)]))[:,None]
    x=x*duck[:,None]+v[:,None]+re
k=int(.4*S);x[-k:]*=np.linspace(1,0,k)[:,None];x*=10**(((-14 if voz else -18)-M.integrated_loudness(x))/20);x=np.where(abs(x)>.6,np.sign(x)*(.6+.29*np.tanh((abs(x)-.6)/.29)),x);print('voz',voz,'LUFS',round(M.integrated_loudness(x),1),'pico',round(abs(x).max(),2),'dur',D);sf.write('s.wav',x,S)
