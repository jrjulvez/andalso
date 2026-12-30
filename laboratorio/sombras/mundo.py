# El mundo entero en un solo dibujo: la montaña cortada, con la cueva, la escalera y el campo. Luz calculada para el fuego y para el sol, por separado.
import numpy as np,cv2
W,H,Y0=5200,2600,2700;E=1.25;w,h=int(W*E),int(H*E);r=np.random.default_rng(4)
def ruido(cx,cy,sem):
    g=np.random.default_rng(sem).random((max(3,int(h/cy)+3),max(3,int(w/cx)+3))).astype('float32');a=cv2.resize(g,None,fx=cx,fy=cy,interpolation=cv2.INTER_CUBIC);return a[int(cy):int(cy)+h,int(cx):int(cx)+w]
def fbm(c,n,sem,asp=1.):
    s=0;a=1;t=0
    for i in range(n):s=s+a*ruido(max(2,c*asp/2**i),max(2,c/2**i),sem+i);t+=a;a*=.52
    return s/t
NP,AN,AL=11,100,72;X1,YS=1880,4700
esc=[];x,y=X1,YS
for i in range(NP):esc+=[(x,y),(x,y-AL)];y-=AL;x+=AN
YT=y;XT=x
techo=[(3260,3400),(3120,3440),(2960,3470),(2760,3560),(2560,3690),(2400,3830),(2250,3930),(2050,3960),(1850,3900),(1640,3840),(1400,3790),(1150,3760),(900,3750),(650,3780),(430,3860),(270,4000),(170,4200),(130,4450)]
cav=[(130,YS),(X1,YS)]+esc[1:]+[(XT,YT),(3300,YT)]+techo
colina=[(3260,3400),(3170,3330),(3000,3200),(2750,3080),(2400,2960),(2000,2880),(1500,2830),(1000,2830),(500,2870),(-50,2900)]
sup=[(3300,YT),(3700,YT+6),(4100,YT+2),(4600,YT+10),(5250,YT+4)]
P=lambda L:np.array([((a)*E,(b-Y0)*E) for a,b in L],'float32').round().astype('int32')
yy,xx=np.mgrid[0:h,0:w].astype('float32')
def masc(L):m=np.zeros((h,w),'uint8');cv2.fillPoly(m,[P(L)],255);return m
C=masc(cav);T=masc(colina+[(-50,5500),(5250,5500)]+sup[::-1]);
# bordes de roca: el techo y la colina se deforman con ruido; suelo y peldaños quedan limpios
dx=((fbm(150,5,10)-.5)*150*E).astype('float32');dy=((fbm(150,5,30)-.5)*150*E).astype('float32')
suelo=np.interp(xx[0]/E,[0]+[v for a in range(NP) for v in(X1+a*AN-.5,X1+a*AN)]+[XT,W],[YS]+[v for a in range(NP) for v in(YS-a*AL,YS-(a+1)*AL)]+[YT,YT]);alt=np.clip((suelo[None]-Y0-yy/E)/170,0,1);k=np.clip(alt*1.3-.15,0,1).astype('float32')
f32=lambda a:a.astype('float32')
Cd=cv2.remap(C,f32(xx+dx*k),f32(yy+dy*k),cv2.INTER_LINEAR);xx0=None
Td=cv2.remap(T,f32(xx+dx*k*.7),f32(yy+dy*k*.7),cv2.INTER_LINEAR);Td[:, :int(260*E)]=T[:, :int(260*E)];Cd[(yy/E+Y0>suelo[None])]=0
tierra=((Td>127)&(Cd<128)).astype('uint8');hueco=((Cd>127)).astype('uint8')
del dx,dy,k,alt,C,T,Td
print('mascaras')
def normal(H_,f):gx=cv2.Sobel(H_,cv2.CV_32F,1,0,ksize=3)*f;gy=cv2.Sobel(H_,cv2.CV_32F,0,1,ksize=3)*f;n=np.sqrt(gx*gx+gy*gy+1);return -gx/n,-gy/n,1/n
FU=(1640,4590,150);SO=(3330,3560,120)
def luz(N,L,al,z0=0.):
    lx=L[0]*E-xx;ly=(L[1]-Y0)*E-yy;lz=L[2]*E;d=np.sqrt(lx*lx+ly*ly+lz*lz);return np.clip((N[0]*lx+N[1]*ly+N[2]*lz)/d,0,1),d/E
# pared del fondo
rg=lambda c,s:1-np.abs(fbm(c,5,s,1.2)*2-1)
Hw=fbm(230,6,50)*1.4+rg(150,70)*.9+fbm(26,4,90)*.16;N=normal(cv2.GaussianBlur(Hw,(0,0),5.),15.)
gr=(fbm(9,3,120)*.5+.75)*(.75+.5*fbm(300,3,130));dist=cv2.distanceTransform(hueco,cv2.DIST_L2,5)/E;ao=np.clip(dist/150,0,1)**.7*.85+.15
l,d=luz(N,FU,0);f=(l*.27+.64)*np.exp(-(d/980)**1.25)*1.5*(gr*.35+.65)*ao;l2,d2=luz(N,SO,0);s=(l2*.3+.58)*np.exp(-d2/520)*1.5*(gr*.35+.65)*ao
col=lambda a,c:np.clip(np.dstack([a**.95*c[2],a*c[1],a**.9*c[0]])*255,0,255).astype('uint8')
fw=np.dstack([np.clip(f**2.2*.20,0,1),np.clip(f**1.5*.50,0,1),np.clip(f*1.0,0,1)]);sw=np.dstack([np.clip(s*1.0,0,1),np.clip(s*.9,0,1),np.clip(s*.78,0,1)])
cv2.imwrite('pared_f.png',np.dstack([(fw*255).astype('uint8'),cv2.GaussianBlur(cv2.dilate(hueco,np.ones((5,5),'uint8'))*255,(0,0),1)]),[16,3]);cv2.imwrite('pared_s.jpg',(sw*255*hueco[...,None]).astype('uint8'),[1,93]);del fw,sw,f,s,l,l2,d,d2,ao,gr,Hw,N,dist
import gc;gc.collect();print('pared')
# tierra: negra, con vetas y el canto encendido por la luz que le toca
dt=cv2.distanceTransform(tierra,cv2.DIST_L2,5)/E;g=cv2.GaussianBlur(dt,(0,0),3);nx=-cv2.Sobel(g,cv2.CV_32F,1,0);ny=-cv2.Sobel(g,cv2.CV_32F,0,1);nn=np.sqrt(nx*nx+ny*ny)+1e-3;nx/=nn;ny/=nn
Ht=fbm(70,5,200,2.2)*1.3+rg(60,210)*.7;Nt=normal(cv2.GaussianBlur(Ht,(0,0),1.),22);del Ht,g,nn;bo=np.exp(-dt/26);N2=(nx*bo*1.3+Nt[0]*.9,ny*bo*1.3+Nt[1]*.9,Nt[2]*.45)
def canto(L,al,an):
    l,d=luz(N2,(L[0],L[1],60),0);return l*np.exp(-d/al)*(np.exp(-dt/an)*1.5+np.exp(-dt/(an*4.5))*.35)
cf=canto(FU,620,13)*1.7;cs=canto(SO,420,13)*1.8
gc.collect()
# sol sobre la superficie
arr=np.exp(-dt/12)*np.clip(-ny*.8+nx*.35,0,1)*(yy/E+Y0<np.interp(xx[0]/E,[a for a,_ in(colina[::-1]+sup[1:])],[b for _,b in(colina[::-1]+sup[1:])])[None]+110)*(hueco==0)
vet=(fbm(60,4,240,6.)*.5+.5)*.055
ny_=ny
del N2,Nt,bo
out=np.dstack([vet*.55+cf**1.8*.12,vet*.62+cf**1.3*.45,vet*.85+cf]).astype('float32');del cf;gc.collect()
su=np.dstack([cs*.95+arr*.42,cs*.9+arr*.72,cs*.8+arr*.72])
al=cv2.GaussianBlur((tierra*255).astype('float32'),(0,0),.9)
cv2.imwrite('tierra_f.png',np.dstack([np.clip(out*255,0,255),al]).astype('uint8'),[16,3]);cv2.imwrite('tierra_s.jpg',(np.clip(su,0,1)*255*(al[...,None]/255)).astype('uint8'),[1,93])
import json;json.dump({'W':W,'H':H,'Y0':Y0,'E':E,'X1':X1,'YS':YS,'NP':NP,'AN':AN,'AL':AL,'XT':XT,'YT':YT},open('mundo.json','w'))
del out,su,al;gc.collect()
q=lambda f,u=1:cv2.resize(cv2.imread(f,u),(1900,int(1900*h/w)),interpolation=3).astype(float)
t=q('tierra_f.png',-1);a=t[...,3:]/255;v=(q('pared_f.png')+q('pared_s.jpg'))*(1-a)+t[...,:3]*a+q('tierra_s.jpg');hh=cv2.resize(hueco,(1900,v.shape[0]),interpolation=0);v[(hh==0)&(a[...,0]<.5)]=(200,170,130);cv2.imwrite('z.jpg',v.clip(0,255).astype('uint8'))
