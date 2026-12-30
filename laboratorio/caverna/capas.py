# de cada imagen: fondo sin figuras (LaMa), capas recortadas, sombras como «cuánto oscurecen», profundidad y ampliación x3
import cv2,numpy as np,torch,json,os,sys
from torch import nn
from pymatting import estimate_foreground_ml,estimate_alpha_cf
torch.set_num_threads(2);C='/home/claude/cine/';O=C+'capas/';os.makedirs(O,exist_ok=True);M=dict(np.load('mascaras.npz'));K=np.ones((3,3),'uint8');E=3
class SR(nn.Module):
    def __init__(s):
        super().__init__();b=[nn.Conv2d(3,64,3,1,1),nn.PReLU(64)]
        for _ in range(32):b+=[nn.Conv2d(64,64,3,1,1),nn.PReLU(64)]
        s.body=nn.ModuleList(b+[nn.Conv2d(64,48,3,1,1)]);s.up=nn.PixelShuffle(4)
    def forward(s,x):
        y=x
        for l in s.body:y=l(y)
        return s.up(y)+nn.functional.interpolate(x,scale_factor=4,mode='nearest')
sr=SR();w=torch.load('realesr.pth',weights_only=True,map_location='cpu');sr.load_state_dict(w['params']);sr.eval()
la=torch.jit.load('big-lama.pt',map_location='cpu').eval()
def amplia(im):
    x=torch.tensor(im[:,:,::-1].copy()/255.).permute(2,0,1)[None].float();o=np.zeros((1280*4,720*4,3),'float32')
    with torch.no_grad():
        for y in range(0,1280,320):
            a,b=max(0,y-16),min(1280,y+336);z=sr(x[:,:,a:b])[0].permute(1,2,0).numpy();o[y*4:(y+320)*4]=z[(y-a)*4:(y-a+320)*4]
    o=cv2.resize(o.clip(0,1)[:,:,::-1]*255,(720*E,1280*E),interpolation=cv2.INTER_AREA);b=cv2.resize(im.astype('float32'),(720*E,1280*E),interpolation=cv2.INTER_CUBIC);return (o*.8+b*.2).clip(0,255)
def rellena(im,m):
    x=torch.tensor(im[:,:,::-1].copy()/255.).permute(2,0,1)[None].float();q=torch.tensor((m>0).astype('float32'))[None,None]
    with torch.no_grad():o=la(x,q)[0].permute(1,2,0).numpy()
    o=(o.clip(0,1)[:,:,::-1]*255);s=cv2.GaussianBlur((m>0).astype('float32'),(0,0),1.5)[...,None];s=np.maximum(s*0,(m>0)[...,None]*1.);return im*(1-s)+o*s
def poli(*P):
    m=np.zeros((1280,720),'uint8')
    for p in P:cv2.fillPoly(m,[np.array(p,int)],1)
    return m
q=lambda *a:[(x*1.25,y*1.25) for x,y in a]
SO={'e1':{'sc':q((15,165),(110,165),(170,300),(262,335),(285,470),(262,560),(62,540),(20,480),(25,300)),'sj':q((270,355),(385,355),(405,470),(385,590),(292,598),(272,500)),'sp':q((395,350),(575,360),(565,575),(505,600),(462,600),(415,520))},
'e2':{'sc':[(5,340),(75,345),(95,480),(140,500),(140,722),(85,712),(18,665),(15,480)],'sj':[(132,540),(188,540),(190,640),(182,735),(142,730),(134,640)],'sp':[(186,600),(275,610),(272,765),(212,775),(192,720)]},
'e5':{'sc':q((3,250),(60,252),(75,350),(122,360),(120,520),(60,506),(5,480)),'sj':q((118,385),(172,385),(170,480),(158,540),(126,530)),'sp':q((172,445),(240,445),(238,540),(186,568),(172,510))},
'e6':{'sc':q((14,290),(65,290),(85,380),(125,385),(125,560),(85,556),(18,518)),'sj':q((118,410),(164,410),(166,500),(156,572),(126,565)),'sp':q((164,450),(232,460),(228,575),(176,582))}}
# lo que se mueve en cada escena, de atrás adelante
CA={'e1':['iz','de','ce','c1','c2','cn'],'e2':['sube','t1','t2','t3','mc','mj','mp','muro','p1','p2','p3','p4'],'e4':['ca','a1','a2','a3','a4','a5','ma','ho'],'e5':['p4','p3','p2','p1','ho'],'e6':['p4','p3','p2','p1']}
AV=[(400,198,434,228),(428,168,460,197),(418,213,452,250),(376,244,408,276),(358,266,386,292)]
J={}
for e in(sys.argv[1:] or CA):
    im=cv2.imread(C+e+'.png').astype('float32');D=cv2.imread(C+e+'_p.png',0).astype('float32')/255
    if e=='e4':
        d=((D>.27)&(M['e4ho']<.05)).astype('uint8');n,l,st,_=cv2.connectedComponentsWithStats(d);d=(l==1+st[1:,4].argmax()).astype('uint8');d=cv2.morphologyEx(d,cv2.MORPH_CLOSE,K,iterations=4)
        tri=np.where(cv2.erode(d,K,iterations=5)>0,1.,np.where(cv2.dilate(d,K,iterations=5)>0,.5,0.));s=.5
        a=estimate_alpha_cf(cv2.resize(im,None,fx=s,fy=s,interpolation=3)[:,:,::-1].astype(float)/255,np.round(cv2.resize(tri,None,fx=s,fy=s,interpolation=0)*2)/2);M['e4ma']=cv2.resize(a.astype('float32'),(720,1280))
        for i,b in enumerate(AV):
            x0,y0,x1,y1=[int(v*1.25) for v in b];g=cv2.GaussianBlur(im,(0,0),1.)[y0:y1,x0:x1].mean(2);f=np.median(np.r_[g[0],g[-1],g[:,0],g[:,-1]]);a=np.zeros((1280,720),'float32');a[y0:y1,x0:x1]=np.clip((f-g-18)/40,0,1);M[f'e4a{i+1}']=a
    if e=='e2': # el palo va con su figura
        for k,(x,y0,y1) in {'mc':(406,742,792),'mj':(495,745,790),'mp':(537,712,850)}.items():
            a=M['e2'+k].copy();cv2.line(a,(x,y0),(x,y1),1.,4);M['e2'+k]=a
            for u in('t1','t2','t3'):pass
    U=np.zeros((1280,720),'uint8')
    for k in CA[e]:
        if k=='muro':continue
        U|=cv2.dilate((M[e+k]>.05).astype('uint8'),K,iterations=7 if k!='ma' else 5)
    if e=='e2':U|=cv2.dilate(poli([(120,930),(200,955),(290,960),(380,960),(440,1000),(455,1050),(430,1055),(120,980)]),K,iterations=2)
    S=np.zeros_like(U)
    for p in SO.get(e,{}).values():S|=poli(p)
    lim=rellena(im,U);fon=rellena(lim,S) if S.any() else lim
    if e=='e2':fon=np.where((M['e2muro']>.5)[...,None]&(U==0)[...,None],im,fon)
    F3=amplia(fon.clip(0,255).astype('uint8'));cv2.imwrite(O+e+'_f.jpg',F3,[1,94]);I3=amplia(im.astype('uint8'))
    hol=cv2.dilate(U,K,iterations=2);hol=hol*(1 if e!='e2' else 1);df=cv2.inpaint((D*255).astype('uint8'),hol,5,cv2.INPAINT_TELEA) if e!='e4' else None
    if e=='e4':
        z=D.copy();z[hol>0]=np.nan;yy=np.arange(1280)/1280;fila=np.array([np.nanmedian(r) if np.isfinite(r).sum()>15 else np.nan for r in z]);ok=np.isfinite(fila);fila=np.interp(np.arange(1280),np.where(ok)[0],fila[ok]);df=np.where(np.isfinite(z),z,fila[:,None]);df=(cv2.GaussianBlur(df.astype('float32'),(0,0),3)*255)
    cv2.imwrite(O+e+'_fp.png',cv2.GaussianBlur(df.astype('float32'),(0,0),2).astype('uint8'));J[e]={}
    for k in CA[e]:
        a=M[e+k];ys,xs=np.where(a>.03);p=14;b=[max(0,xs.min()-p),max(0,ys.min()-p),min(720,xs.max()+p),min(1280,ys.max()+p)];b=[int(v) for v in b];sl=np.s_[b[1]*E:b[3]*E,b[0]*E:b[2]*E];a3=cv2.resize(a,(720*E,1280*E),interpolation=cv2.INTER_CUBIC).clip(0,1)[sl]
        fg=estimate_foreground_ml(I3[sl][:,:,::-1].astype('float32')/255,a3.astype('float32'),return_background=False)[:,:,::-1].clip(0,1)*255;cv2.imwrite(O+f'{e}_{k}.png',np.dstack([fg,a3*255]).astype('uint8'))
        m=a>.6;dd=np.where(m,D,0).astype('float32');ww=m.astype('float32')
        for _ in range(4):dd=cv2.GaussianBlur(dd,(0,0),5);ww=cv2.GaussianBlur(ww,(0,0),5);r=dd/np.maximum(ww,1e-5);dd=np.where(m,D,r).astype('float32');ww=np.where((ww>1e-4)|m,1.,0).astype('float32')
        cv2.imwrite(O+f'{e}_{k}_p.png',(dd.clip(0,1)*255)[b[1]:b[3],b[0]:b[2]].astype('uint8'));J[e][k]=b
    for k,p in SO.get(e,{}).items():
        m=poli(p);m=cv2.GaussianBlur(cv2.erode(m,K,iterations=4).astype('float32'),(0,0),4)[...,None];r=(cv2.GaussianBlur(lim.astype('float32'),(0,0),1.2)+4)/(cv2.GaussianBlur(fon.astype('float32'),(0,0),1.2)+4)
        r=np.minimum(r,1.);g=r.mean(2,keepdims=True);r=r*.6+g*.4;r=1-m*(1-r);b=[max(0,int(min(x for x,_ in p))-12),max(0,int(min(y for _,y in p))-12),min(720,int(max(x for x,_ in p))+12),min(1280,int(max(y for _,y in p))+12)]
        cv2.imwrite(O+f'{e}_{k}.png',cv2.resize((r*255)[b[1]:b[3],b[0]:b[2]].clip(0,255).astype('uint8'),None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC));J[e][k]=b
    print(e,'ok',flush=True);json.dump(J[e],open(O+e+'.json','w'))
cv2.imwrite(C+'z.jpg',np.hstack([cv2.resize(cv2.imread(O+e+'_f.jpg'),(400,711),interpolation=3) for e in CA if os.path.exists(O+e+'_f.jpg')]))
