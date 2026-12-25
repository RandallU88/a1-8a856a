import sys
from PIL import Image
fs=sys.argv[2:]; out=sys.argv[1]
ims=[Image.open(f) for f in fs]; w=1400
ims=[i.resize((w,int(i.height*w/i.width))) for i in ims]
o=Image.new('RGB',(w,sum(i.height for i in ims)+10*len(ims)),(0,0,0)); y=0
for i in ims: o.paste(i,(0,y)); y+=i.height+10
o.save(out,quality=80)
