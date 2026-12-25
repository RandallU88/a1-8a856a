import numpy as np
from PIL import Image
TGT=np.array([228,231,234],float)
def bgcol(a):
    border=np.concatenate([a[:10].reshape(-1,3),a[-10:].reshape(-1,3),a[:,:10].reshape(-1,3),a[:,-10:].reshape(-1,3)])
    return np.median(border,axis=0)
def bgfield(a):
    # smooth background estimate: per-row/col median of border-ish pixels via coarse grid of low-detail blocks
    h,w,_=a.shape
    bg=bgcol(a)
    # vertical gradient: median of left/right 12px strips per row, smoothed
    strip=np.concatenate([a[:,:12],a[:,-12:]],axis=1)
    rows=np.median(strip,axis=1)
    k=31; pad=np.pad(rows,((k,k),(0,0)),mode='edge')
    rows=np.array([np.median(pad[i:i+2*k+1],axis=0) for i in range(h)])
    return np.repeat(rows[:,None,:],w,axis=1)
def norm(im, t0=14, ramp=46):
    a=np.asarray(im.convert('RGB')).astype(float)
    bf=bgfield(a)
    d=np.abs(a-bf).sum(2)
    al=np.clip((d-t0)/ramp,0,1)[...,None]
    # keep shadows: darker-than-bg areas mapped as shadow on target
    shade=np.clip((bf.mean(2)-a.mean(2))/bf.mean(2),0,1)[...,None]
    soft=TGT*(1-shade*0.9)
    out=a*al+soft*(1-al)
    return Image.fromarray(np.clip(out,0,255).astype('uint8'))
def fmask(a, thr=40):
    bf=bgfield(a.astype(float)); return np.abs(a.astype(float)-bf).sum(2)>thr
