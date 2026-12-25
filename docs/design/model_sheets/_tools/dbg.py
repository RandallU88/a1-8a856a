import sys
from build import *
import chars
from PIL import ImageDraw
def dbg(cs, out):
    tiles=[]
    for c in cs:
        for ri,r in enumerate(c['turn']):
            raw=load(c['key'],r['f']); a=np.asarray(raw).astype(int); y0,y1=r.get('yr',(0,raw.height))
            m=fmask(a)[y0:y1]; cs_,_=cuts(m,len(r['labels'])); fx0,fx1=cs_[0],cs_[1]
            ft,fb=vext(m,fx0,fx1); ft+=y0; fb+=y0
            xs=np.nonzero(fmask(a)[ft:fb,fx0:fx1].sum(0)>2)[0]; box=(fx0+xs.min(),ft,fx0+xs.max(),fb)
            im=raw.crop((box[0]-20,box[1]-10,box[2]+20,box[3]+10)).copy(); d=ImageDraw.Draw(im)
            for i,it in enumerate(c['swatches']):
                sp=it[1]
                if isinstance(sp,str) or sp[0]=='abs': continue
                if sp[0]=='r':
                    if sp[1]!=ri: continue
                    fx,fy=sp[2],sp[3]
                else:
                    if ri!=0: continue
                    fx,fy=sp
                x=(box[2]-box[0])*fx+20; y=(box[3]-box[1])*fy+10
                d.rectangle([x-10,y-10,x+10,y+10],outline=(255,0,0),width=2); d.text((x+12,y-6),str(i),fill=(255,0,0))
            im=im.resize((int(im.width*600/im.height),600)); tiles.append(im)
    W_=sum(t.width for t in tiles)+10*len(tiles); o=Image.new('RGB',(W_,600),(255,255,255)); x=0
    for t in tiles: o.paste(t,(x,0)); x+=t.width+10
    o.save(out,quality=85)
if __name__=='__main__':
    grp=getattr(chars,sys.argv[1]); args=[x for x in sys.argv[2:] if not x.endswith('.jpg')]; keys=args[0].split(',') if args else list(grp)
    dbg([grp[k] for k in keys],sys.argv[-1] if sys.argv[-1].endswith('.jpg') else '/tmp/dbg.jpg')
