import numpy as np
from PIL import Image
def mask(im, thr=40):
    a=np.asarray(im.convert('RGB')).astype(int)
    h,w,_=a.shape
    # bg = median of border
    border=np.concatenate([a[:8].reshape(-1,3),a[-8:].reshape(-1,3),a[:,:8].reshape(-1,3),a[:,-8:].reshape(-1,3)])
    bg=np.median(border,axis=0)
    d=np.abs(a-bg).sum(2)
    return d>thr, bg
def runs(proj, minval=2, mingap=12, minlen=30):
    on=proj>=minval; out=[]; s=None
    for i,v in enumerate(on):
        if v and s is None: s=i
        if not v and s is not None: out.append([s,i]); s=None
    if s is not None: out.append([s,len(on)])
    merged=[]
    for r in out:
        if merged and r[0]-merged[-1][1]<mingap: merged[-1][1]=r[1]
        else: merged.append(r)
    return [r for r in merged if r[1]-r[0]>=minlen]
def figures(im, n=None, region=None):
    m,bg=mask(im)
    if region: x0,y0,x1,y1=region; sub=m[y0:y1,x0:x1]
    else: x0=y0=0; sub=m
    cols=runs(sub.sum(0))
    boxes=[]
    for c0,c1 in cols:
        rr=runs(sub[:,c0:c1].sum(1),mingap=40,minlen=10)
        if not rr: continue
        boxes.append((c0+x0, rr[0][0]+y0, c1+x0, rr[-1][1]+y0))
    return boxes, bg
if __name__=='__main__':
    import sys
    for p in sys.argv[1:]:
        im=Image.open(p); b,bg=figures(im); print(p, im.size, len(b), b, bg)
