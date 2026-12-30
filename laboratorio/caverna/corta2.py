import sys,cv2,numpy as np,torch
sys.path[:0]=['ext/MobileSAM'];torch.set_num_threads(2)
from mobile_sam import sam_model_registry,SamPredictor
from pymatting import estimate_alpha_cf
s=sam_model_registry['vit_t'](checkpoint=None);s.load_state_dict(torch.load('mobile_sam.pt',weights_only=True));s.eval();P=SamPredictor(s)
C='/home/claude/cine/';M=dict(np.load('mascaras.npz'))
Z={'e1':{'c1':[(135,960,292,1048),[(200,1030)],[(200,980),(330,1100),(60,1050)]],'c2':[(470,955,650,1055),[(545,1035)],[(545,985),(355,1100),(650,1080)]],'cn':[(262,962,460,1050),[(355,985),(290,995),(425,995)],[(355,900),(355,1100)]]},
'e4':{'ma':[(0,0,720,1280),[(60,300),(40,800),(640,1220),(700,60),(200,1230)],[(250,300),(400,860),(650,400),(500,1000),(245,960),(455,600)]]}}
O=[]
for e,L in Z.items():
    im=cv2.cvtColor(cv2.imread(C+e+'.png'),cv2.COLOR_BGR2RGB);P.set_image(im);v=im[:,:,::-1]*.4
    for k,(b,si,no) in L.items():
        ms,sc,_=P.predict(point_coords=np.array(si+no,float),point_labels=np.array([1]*len(si)+[0]*len(no)),box=np.array(b,float) if k!='ma' else None,multimask_output=k!='ma')
        print(k,sc.round(2),ms.sum((1,2)));m=ms[sc.argmax()].astype('uint8')
        if k=='ma':
            D=cv2.imread(C+'e4_p.png',0)/255.;print('prof',[round(D[y,x],2) for y,x in((300,60),(800,40),(1220,640),(60,700),(1000,240),(1130,300),(1050,600))])
            m2=((D>.27)&(M['e4ho']<.05)).astype('uint8');n,l,st,_=cv2.connectedComponentsWithStats(m2);print(st[:,4])
        M[e+k]=m.astype('float32');v=v*(1-m[...,None]*.7)+np.array([80,255,160])*m[...,None]*.7
    O.append(v)
np.savez_compressed('mascaras.npz',**M)
D=cv2.imread(C+'e4_p.png',0);O.append(cv2.cvtColor(((D>69)*200).astype('uint8'),cv2.COLOR_GRAY2BGR))
cv2.imwrite(C+'z.jpg',np.hstack(O))
