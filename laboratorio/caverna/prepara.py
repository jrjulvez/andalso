# imágenes a 720x1280, profundidad (MiDaS) y embeddings listos
import sys,cv2,numpy as np,torch
sys.path[:0]=['ext/MiDaS']
torch.set_num_threads(2)
C='/home/claude/cine/';B='/tmp/claude-tool-results/846a5e57-7417-5643-9ef0-72cf20fd318e/mcp-ElevenLabs-blob-'
src={'e1':B+'1798659376792-ja2cws-06df97f2.jpg','e2':C+'c2.png','e4':B+'1798659376773-ada8oc-46881302.jpg','e5':B+'1798659376742-o07kin-22788005.jpg','e6':B+'1798659376784-0myt3r-34e9e559.jpg'}
for k,f in src.items():
    im=cv2.imread(f);cv2.imwrite(C+k+'.png',cv2.resize(im,(720,1280),interpolation=cv2.INTER_LANCZOS4) if im.shape[0]!=1280 else im)
from midas.dpt_depth import DPTDepthModel
m=DPTDepthModel(path='dpt_large.pt',backbone='vitb_rn50_384',non_negative=True).eval()
for k in src:
    im=cv2.cvtColor(cv2.imread(C+k+'.png'),cv2.COLOR_BGR2RGB)/255.
    x=cv2.resize(im,(384,672),interpolation=cv2.INTER_AREA);x=torch.tensor((x-.5)/.5).permute(2,0,1)[None].float()
    with torch.no_grad():
        d=(m(x)+m(x.flip(3)).flip(2))[0].numpy()/2
    d=(d-d.min())/(d.max()-d.min());d=cv2.resize(d,(720,1280),interpolation=cv2.INTER_CUBIC);cv2.imwrite(C+k+'_p.png',(d.clip(0,1)*255).astype('uint8'))
cv2.imwrite(C+'z.jpg',np.vstack([np.hstack([cv2.resize(cv2.imread(C+k+s),(360,640)) for k in src]) for s in('.png','_p.png')]))
