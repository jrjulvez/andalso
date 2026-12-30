import sys,cv2,numpy as np,torch
sys.path[:0]=['ext/MobileSAM'];torch.set_num_threads(2)
from mobile_sam import sam_model_registry,SamPredictor
s=sam_model_registry['vit_t'](checkpoint=None);s.load_state_dict(torch.load('mobile_sam.pt',weights_only=True));s.eval();P=SamPredictor(s)
C='/home/claude/cine/'
# caja, puntos dentro, puntos fuera
Z={'e1':{'iz':[(0,815,190,1280),[(60,870),(50,1050)],[(250,1000)]],'ce':[(95,825,530,1280),[(355,890),(355,1100)],[(60,900),(650,950)]],'de':[(510,845,720,1280),[(650,900),(640,1080)],[(480,1000)]]},
'e2':{'p1':[(35,878,158,1058),[(110,905),(115,990)],[]],'p2':[(150,895,252,1058),[(208,918),(215,1000)],[]],'p3':[(240,904,340,1064),[(298,928),(305,1000)],[]],'p4':[(335,908,440,1066),[(388,930),(400,1000)],[]],
 't1':[(398,757,498,850),[(462,780),(455,825)],[]],'t2':[(490,780,540,850),[(518,825)],[]],'t3':[(526,742,632,870),[(585,765),(590,830)],[]],
 'mc':[(380,648,466,790),[(425,700),(400,665)],[]],'mj':[(474,680,512,780),[(493,715)],[]],'mp':[(522,676,562,760),[(543,697)],[]],'sube':[(578,180,645,322),[(608,215),(605,250)],[]],'muro':[(280,810,672,1100),[(450,900),(600,1000)],[(585,800),(400,1000)]]},
'e4':{'ca':[(365,510,545,682),[(455,590),(382,550)],[]],'ho':[(190,850,315,1110),[(245,930),(250,985)],[]],'ar':[(410,140,720,610),[(620,300),(690,520)],[(450,590)]]},
'e5':{'p1':[(0,760,135,965),[(50,800),(40,880)],[]],'p2':[(105,775,250,970),[(165,810),(170,890)],[]],'p3':[(205,785,330,970),[(235,820),(250,890)],[]],'p4':[(290,780,405,970),[(325,810),(340,880)],[]],'ho':[(332,555,615,1012),[(450,640),(530,700),(540,800)],[]]},
'e6':{'p1':[(60,728,198,925),[(130,765),(135,850)],[]],'p2':[(205,745,330,925),[(285,780),(280,850)],[]],'p3':[(335,725,480,925),[(405,765),(415,850)],[]],'p4':[(480,732,618,925),[(550,775),(555,850)],[]]}}
from pymatting import estimate_alpha_cf
M={}
for e,L in Z.items():
    im=cv2.cvtColor(cv2.imread(C+e+'.png'),cv2.COLOR_BGR2RGB);P.set_image(im)
    for k,(b,si,no) in L.items():
        pts=np.array(si+no,float);lb=np.array([1]*len(si)+[0]*len(no))
        ms,sc,lg=P.predict(point_coords=pts,point_labels=lb,box=np.array(b,float),multimask_output=False)
        m=ms[0].astype('uint8');n,l,st,_=cv2.connectedComponentsWithStats(m);
        if n>2:m=(l==1+st[1:,4].argmax()).astype('uint8') if k!='mc' else m
        # borde fino con matting en un recorte
        w=max(3,int((b[2]-b[0])*.02));K=np.ones((3,3),'uint8');d=cv2.dilate(m,K,iterations=w);er=cv2.erode(m,K,iterations=w)
        x0,y0,x1,y1=max(0,b[0]-20),max(0,b[1]-20),min(720,b[2]+20),min(1280,b[3]+20)
        tri=np.where(er>0,1.,np.where(d>0,.5,0.))[y0:y1,x0:x1]
        a=m.astype(float)
        try:a[y0:y1,x0:x1]=estimate_alpha_cf(im[y0:y1,x0:x1]/255.,tri)
        except Exception as x:print(e,k,'sin matting',x)
        M[e+k]=a.astype('float32');print(e,k,round(float(sc[0]),2),int(m.sum()))
np.savez_compressed('mascaras.npz',**M)
H=[]
for e,L in Z.items():
    im=cv2.imread(C+e+'.png').astype(float)*.35;R=np.random.default_rng(3)
    for k in L:
        c=R.uniform(60,255,3);a=M[e+k][...,None];im=im*(1-a*.8)+c*a*.8
    H.append(im)
cv2.imwrite(C+'z.jpg',np.hstack(H)[::1,::1])
