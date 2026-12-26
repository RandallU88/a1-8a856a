import sys, os
from build import *
import chars
grp=sys.argv[1]; keys=sys.argv[2].split(',') if len(sys.argv)>2 else None
G=getattr(chars,grp)
for k,c in G.items():
    if keys and k not in keys: continue
    out=os.path.join(ROOT,k); os.makedirs(out,exist_ok=True)
    if grp=='VEHICLES':
        save(labeled_sheet(c,'Orthographic Views',c['f'],c['labels']),os.path.join(out,'orthographic.jpg')); continue
    save(turnaround(c),os.path.join(out,'turnaround.jpg'))
    for kind,fn in (('expr','expressions'),('poses','poses'),('behavior','behavior')):
        if kind in c: save(grid_sheet(c,kind),os.path.join(out,fn+'.jpg'))
