# pisadas en el mismo sitio en que se ven, sobre la mezcla que ya tiene la voz
import numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve
S=48000;x=sf.read('../cine2/s.wav')[0];r=np.random.default_rng(5);y=np.zeros(len(x))
def inv(K,p):return np.interp(p,[b for _,b in K],[a for a,_ in K])
nI=9+11+3;I=[(27,.02),(28.7,3),(30.3,8.2),(33.8,19.2),(34.9,nI-1.02)];nB=3+11+8;i0=nB-8;B=[(37.95,.02),(38.9,2.6),(42.15,i0),(42.55,i0+1),(43.3,i0+1.5),(45.3,nB-1.02)]
T=[(inv(I,k),.55+.45*(k>8)) for k in range(1,nI-1)]+[(inv(B,k),.6) for k in range(1,nB-1)]
for t,g in T:
    n=int(.16*S);q=np.arange(n)/S;s=sosfilt(butter(2,[180,1500],'bp',fs=S,output='sos'),r.standard_normal(n))*np.exp(-q/.02)*1.2+np.sin(2*np.pi*82*q)*np.exp(-q/.03)*.7+sosfilt(butter(2,2500,'hp',fs=S,output='sos'),r.standard_normal(n))*np.exp(-q/.045)*.12;i=int(t*S);y[i:i+n]+=s*g*r.uniform(.8,1.1)
h=r.standard_normal(int(1.2*S))*np.exp(-np.arange(int(1.2*S))/S/.3);h=sosfilt(butter(2,2200,'lp',fs=S,output='sos'),h);h/=np.sqrt((h**2).sum());y=y+.35*fftconvolve(y,h)[:len(y)]
o=(x*.86+y[:,None]*.13)[int(23*S):int(49.2*S)];k=int(.4*S);o[:k]*=np.linspace(0,1,k)[:,None];o[-k:]*=np.linspace(1,0,k)[:,None];print(abs(o).max());sf.write('s.wav',o.clip(-.92,.92),S)
