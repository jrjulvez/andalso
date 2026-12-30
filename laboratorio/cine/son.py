import numpy as np,soundfile as sf,pyloudnorm as pl
from scipy.signal import lfilter,butter,sosfilt
S=48000;D=30.;N=int(D*S);r=np.random.default_rng(8);t=np.arange(N)/S;x=np.zeros((N,2));C=19.5
bp=lambda y,a,b:sosfilt(butter(2,[a,b],'bp',fs=S,output='sos'),y);lo=lambda y,a:sosfilt(butter(2,a,'lp',fs=S,output='sos'),y)
def env(p):return np.interp(t,[a for a,_ in p],[b for _,b in p])
def eco(y,d=2.6,m=.35):
    n=int(d*S);from scipy.signal import fftconvolve;o=[]
    for c in(0,1):
        h=lo(r.standard_normal(n),2600)*np.exp(-np.arange(n)/S/(d/5));h/=np.sqrt((h**2).sum());o.append(fftconvolve(y[:,c],h)[:N])
    return y+m*np.array(o).T
st=lambda y,p=0:np.stack([y*min(1,1-p),y*min(1,1+p)],1)
# fuego: soplido grave y chasquidos
f=lo(r.standard_normal(N),420)*(.7+.3*lo(r.standard_normal(N),5)/.02).clip(.2,1.6);ef=env([(0,0),(.5,.05),(.8,1.3),(2,1),(13,1),(18.5,.15),(19.5,0),(30,0)]);x+=st(f*ef*.5,-.25)
for _ in range(260):
    a=r.uniform(.6,18.3);n=int(r.uniform(.002,.012)*S);y=r.standard_normal(n)*np.exp(-np.arange(n)/n*5)*r.uniform(.1,.8)*np.interp(a,[.6,13,18.3],[1,1,.2]);i=int(a*S);p=r.uniform(-.7,.2);x[i:i+n]+=st(y,p)*.5
def golpe(a,f,d,g):
    n=int(d*S);q=np.arange(n)/S;y=np.sin(2*np.pi*(f*q+30*(1-np.exp(-q*18))/18))*np.exp(-q/(d/3.5))+lo(r.standard_normal(n),600)*np.exp(-q/.05)*.8;i=int(a*S);m=min(n,N-i);x[i:i+m]+=st(y[:m]*g)
golpe(.58,46,2.2,.9);golpe(8.9,40,2,.45);golpe(C+.05,38,2.4,.9);golpe(C+5.2,44,1.6,.5)
# notas largas: cueva en menor, luz en mayor, frío
def nota(fs,p,g,vib=.3):
    y=sum((np.sin(2*np.pi*f*t+vib*np.sin(2*np.pi*.23*t+k)+k)+.35*np.sin(4*np.pi*f*t+k*2)+.12*np.sin(6*np.pi*f*t))for k,f in enumerate(fs))/len(fs);return st(y*env(p)*g)
x+=nota([55,82.4,110.3],[(0,0),(2,.8),(11.5,1),(14.5,.2),(16,0),(30,0)],.3)
x+=nota([130.8,155.6,196],[(0,0),(8.7,0),(10,.6),(12.5,.6),(14.5,0),(30,0)],.13)
x+=nota([130.8,196,261.6,329.6,392,523.3],[(0,0),(12.4,0),(15,.35),(18.3,1.2),(19.35,1.35),(19.5,0),(30,0)],.34)
x+=nota([49,73.4,98.4],[(0,0),(C,0),(C+1.5,.9),(29,1),(29.9,0),(30,0)],.32);x+=nota([293.7,311.1],[(0,0),(C+4.8,0),(C+7,.5),(29,.5),(29.9,0),(30,0)],.05)
su=bp(r.standard_normal(N),900,7000)*env([(0,0),(16,0),(19.4,.5),(19.5,0),(30,0)]);x+=st(su*.35)
# viento y motores que mueren
v=bp(r.standard_normal(N),260,1300)*(1+.6*np.sin(2*np.pi*.21*t)+.35*np.sin(2*np.pi*.53*t+1));ev=env([(0,0),(C,0),(C+.6,.8),(C+7,1.3),(29.2,1.2),(30,0)]);x+=st(v*ev*.33,.2);x+=st(np.roll(v,9000)*ev*.25,-.4)
fm=env([(0,34),(C+5,34),(C+7.6,9),(30,5)]);ph=np.cumsum(fm)/S;m=((ph%1)<.22)*1.-.2;m=lo(m+.4*((ph*1.5%1)<.2),420)*(1+.4*(r.random(N)>.9995));em=env([(0,0),(C,0),(C+.5,.9),(C+5,.9),(C+7.4,.5),(C+7.9,0),(30,0)]);x+=st(m*em*.75,.1)
x=eco(x);x[-int(.3*S):]*=np.linspace(1,0,int(.3*S))[:,None];M=pl.Meter(S);x*=10**((-16-M.integrated_loudness(x))/20);x=np.tanh(x*.95)/.95*.9;x=np.clip(x,-.97,.97);print(M.integrated_loudness(x),abs(x).max());sf.write('s.wav',x,S)
