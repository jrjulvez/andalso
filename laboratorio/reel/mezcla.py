# Efectos hechos por nosotros + voz y música si están (voz.*, musica.*). Uso: python3 mezcla.py salida.wav
import numpy as np, soundfile as sf, sys, glob, subprocess
import pyloudnorm as pl
from scipy.signal import lfilter, butter, sosfilt
S=48000;D=54.5;N=int(D*S);r=np.random.default_rng(3);fx=np.zeros((N,2))
def lee(p,ch):
    f=[x for x in glob.glob(p+'.*') if x.split('.')[-1] in('mp3','wav','m4a','ogg','opus')]
    if not f:return None
    subprocess.run(['ffmpeg','-v','error','-y','-i',f[0],'-ar',str(S),'-ac',str(ch),f'/tmp/reel/{p}.wav'],check=True);return sf.read(f'/tmp/reel/{p}.wav')[0]
def lp(x,f):
    f=np.asarray(f,float)
    if f.ndim==0:a=np.exp(-2*np.pi*f/S);return lfilter([1-a],[1,-a],x)
    a=np.exp(-2*np.pi*f/S);y=np.empty_like(x);z=0.
    for i in range(len(x)):z=a[i]*z+(1-a[i])*x[i];y[i]=z
    return y
def put(t,x,g=1,p=0):
    i=int(t*S)
    if i<0:x=x[-i:];i=0
    x=x[:max(0,N-i)];fx[i:i+len(x),0]+=x*g*min(1,1-p);fx[i:i+len(x),1]+=x*g*min(1,1+p)
def whoosh(d=.5):
    n=int(d*S);q=np.linspace(0,1,n);return lp(r.standard_normal(n),300+4200*np.sin(np.pi*q)**2)*np.sin(np.pi*q)**2*1.7
def golpe(f=62,d=.5):
    n=int(d*S);t=np.arange(n)/S;return np.sin(2*np.pi*(f*t+38*(1-np.exp(-t*26))/26))*np.exp(-t/(.14*d/.5))+lp(r.standard_normal(n),900)*np.exp(-t/.02)*.6
def tic(f=2100):n=int(.05*S);t=np.arange(n)/S;return np.sin(2*np.pi*f*t)*np.exp(-t/.006)
def sube(d):
    n=int(d*S);q=np.linspace(0,1,n);return (np.sin(2*np.pi*np.cumsum(110+420*q**2)/S)*.35+lp(r.standard_normal(n),200+3000*q)*.5)*q**1.6
def motor(d,f=74):
    n=int(d*S);t=np.arange(n)/S;x=sum(np.sin(2*np.pi*f*k*t+k)/k for k in(1,2,3,5));return lp(x*(.8+.2*np.sin(2*np.pi*13*t)),650)*np.minimum(1,np.minimum(t/.4,(d-t)/.5))*.3
def viento(d):n=int(d*S);q=np.linspace(0,1,n);return lp(r.standard_normal(n),500+260*np.sin(q*9))*np.sin(np.pi*q)*1.1
for c in (5.23,10.31,18.35,23.07,26.19,29.71,33.19,38.11,42.11,46.75,50.43):put(c-.24,whoosh(.48),.34)
put(0,golpe(48,.9),.55);put(3.76,golpe(52,.9),.6)
for f in (.35,1.55,1.75,1.9,2.6,2.75,2.9):put(f,golpe(95,.2),.25)
for i in range(18):put(5.32+i*.07,golpe(120,.14),.16,(-.5 if i<9 else .5))
put(12.1,motor(5.9),.36);put(15.0,golpe(55,.7),.5)
for a,n in((18.45,16),(18.73,18),(19.0,6)):
    for k in range(n):put(a+.7*k/n,tic(),.10)
put(20.7,golpe(70),.4);put(23.1,motor(3.1,68),.36);put(26.2,viento(3.5),.4);put(28.88,golpe(50,.9),.6)
put(29.9,sube(2.05),.3)
for k in range(64):put(29.95+1.9*(k/64)**.7,tic(1700+k*14),.08)
put(32.0,golpe(44,1.2),.8);put(33.4,sube(3.25),.16);put(36.7,golpe(46,1),.7)
for k in range(8):put(38.3+k*.47,golpe(150,.12),.24,.3 if k%2 else -.3)
put(42.1,motor(4.6,92),.3)
for k in range(4):put(44.55+k*.32,whoosh(.42),.25,-.5 if k%2==0 else .5)
put(45.84,golpe(60),.5)
for t in(47.76,48.56,49.4):put(t,golpe(56,.7),.55)
put(53.24,golpe(40,1.3),.9)
M=pl.Meter(S);v=lee('voz',1);m=lee('musica',2);aj=lambda x:(np.pad(x,((0,max(0,N-len(x))),)+((0,0),)*(x.ndim-1)))[:N];x=fx*.55
if v is not None:
    v=aj(v);v=sosfilt(butter(2,75,'hp',fs=S,output='sos'),v);v*=10**((-16-M.integrated_loudness(v))/20);x=x+v[:,None]
if m is not None:
    m=aj(m);m=m*10**((-26-M.integrated_loudness(m))/20)
    if v is not None:
        e=np.sqrt(np.convolve(v**2,np.ones(4800)/4800,'same'));d=np.convolve(1-.42*np.clip(e/.06,0,1),np.ones(9600)/9600,'same');m=m*d[:,None]
    x=x+m
k=int(.45*S);x[-k:]*=np.linspace(1,0,k)[:,None];ob=-14 if v is not None else -20;x*=10**((ob-M.integrated_loudness(x))/20);p=.89;x=np.where(abs(x)>.6,np.sign(x)*(.6+(p-.6)*np.tanh((abs(x)-.6)/(p-.6))),x)
print('voz',v is not None,'música',m is not None,'LUFS',round(M.integrated_loudness(x),1),'pico',round(float(abs(x).max()),2));sf.write(sys.argv[1],x,S)
