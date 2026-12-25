import os, re, glob, img2pdf
from build import *
import chars
def front(c, ri):
    r=c['turn'][ri]; raw=load(c['key'],r['f']); a=np.asarray(raw).astype(int); y0,y1=r.get('yr',(0,raw.height))
    M=fmask(a); m=M[y0:y1]; cs_,_=cuts(m,len(r['labels'])); fx0,fx1=cs_[0],cs_[1]
    ft,fb=vext(m,fx0,fx1); ft+=y0; fb+=y0
    colsum=M[ft:fb,fx0:fx1].sum(0); colsum[colsum>0.85*(fb-ft)]=0; xs=np.nonzero(colsum>2)[0]; box=(fx0+xs.min(),ft,fx0+xs.max()+1,fb)
    return norm(raw).crop(box)
def inches(h):
    m=re.search(r'(\d+) FT(?: (\d+) IN)?',h); return int(m.group(1))*12+int(m.group(2) or 0)
ROW1=[('PEOPLE','traveler',0,'Traveler'),('PEOPLE','toby',0,'Toby'),('PEOPLE','ma_dell',0,'Ma Dell'),('PEOPLE','june',0,'June'),('PEOPLE','voss',0,'Capt. Voss'),
      ('FACTIONS','warden_trooper',0,'Warden'),('FACTIONS','pilgrim',0,'Pilgrim'),('FACTIONS','blackout_member',0,'Blackout'),('FACTIONS','stadium_survivors',0,'Survivor A'),('FACTIONS','stadium_survivors',1,'Survivor B')]
ROW2=[('INFECTED','drifter',0,'Drifter'),('INFECTED','runner',0,'Runner'),('INFECTED','screamer',0,'Screamer'),('INFECTED','frostback',0,'Frostback'),
      ('UNITS','greeter',0,'Greeter'),('UNITS','peacekeeper',0,'Peacekeeper'),('UNITS','heavy',0,'Heavy')]
PX_PER_IN=4.4
def row(items):
    out=[]
    for g,k,ri,lab in items:
        c=getattr(chars,g)[k]; h=inches(c['turn'][ri]['height']); im=front(c,ri)
        th=int(h*PX_PER_IN); im=im.resize((max(1,int(im.width*th/im.height)),th),Image.LANCZOS)
        out.append((im,lab,c['turn'][ri]['height'].replace(' (PROPOSED)','')))
    return out
r1=row(ROW1); r2=row(ROW2)
def rowh(r): return max(i.height for i,_,_ in r)
H=190+80+rowh(r1)+110+60+rowh(r2)+110+100
im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
c0=dict(name='Full Cast Lineup',role='Every person and humanoid, to scale',footer='Heights are proposed and shown to one shared scale. Grid lines every 1 foot.')
title(d,c0,'Lineup')
y=190
for r,cap in ((r1,'PEOPLE AND FACTIONS'),(r2,'INFECTED AND M.A.I.O.R. UNITS')):
    d.text((60,y+20),cap,font=F('T',30),fill=ACC); y+=80
    base=y+rowh(r)
    ft=0
    while ft*12*PX_PER_IN<=rowh(r)+2:
        yy=base-ft*12*PX_PER_IN; d.line([(60,yy),(W-60,yy)],fill=LINE,width=1)
        d.text((62,yy-24),f'{ft} FT',font=F('R',18),fill=(120,128,136)); ft+=1
    gap=(W-200-sum(i.width for i,_,_ in r))/(len(r)-1) if len(r)>1 else 0
    x=140
    for i,lab,h in r:
        ai=np.asarray(i).astype(int); mk=(np.abs(ai-np.array([228,231,234])).max(2)>5).astype(np.uint8)*255
        from PIL import ImageFilter
        mk=Image.fromarray(mk).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(1.5))
        im.paste(i,(int(x),int(base-i.height)),mk); cx=x+i.width/2
        centered(d,cx,base+14,lab.upper(),F('B',24)); centered(d,cx,base+46,h,F('R',20),fill=(110,118,126))
        x+=i.width+gap
    y=base+110
footer(d,H,c0)
save(im,os.path.join(ROOT,'lineup.jpg'))
tc=chars.PEOPLE['traveler']; graw=np.asarray(load('traveler','gear')).astype(int)
def gs(x,y):
    p=graw[y-6:y+7,x-6:x+7].reshape(-1,3); return hexc(np.median(p,0))
gc=dict(tc, swatches=[('Bandana','#C8582A','signature warm accent'),('Pack',gs(190,380),'olive framed pack'),('Bedroll',gs(150,110),'tan wool'),
  ('Hammer handle',gs(545,520),'worn hickory'),('Holster',gs(1150,300),'brown leather'),('Gloves',gs(800,520),'dark leather'),('Wrap',gs(1080,450),'off-white, under the sleeve')],
  notes=[('ALWAYS','Pack and bedroll on his back whenever he travels.'),('ALWAYS','Rust bandana #C8582A at the neck in every outdoor scene.'),('NEVER','Brand names, logos or markings on any gear or weapon.'),('NEVER','The bite-scar wrap visible in public scenes.')],
  footer='Gear callout. Generic, unbranded props. Proportions match the turnaround.')
save(labeled_sheet(gc,'Gear Callout','gear',[('PACK AND BEDROLL',270,610),('BANDANA',620,345),('RADIO',860,325),('SIDEARM AND HOLSTER',1080,385),('CLAW HAMMER (MELEE)',580,655),('GLOVES',820,625),('BITE-SCAR WRAP',1085,540),('GLASSES',1065,648)]),os.path.join(ROOT,'traveler','gear.jpg'))
ORDER=['traveler','toby','ma_dell','june','voss','warden_trooper','pilgrim','blackout_member','stadium_survivors','drifter','runner','frostback','screamer','infected_animals','greeter','peacekeeper','heavy','patrol_vehicle','snow_plow','armored_carrier','scout_drone','floodlight_drone']
SH=['turnaround','gear','expressions','poses','behavior','orthographic']
sheets=[]
for k in ORDER:
    for s in SH:
        p=os.path.join(ROOT,k,s+'.jpg')
        if os.path.exists(p): sheets.append(p)
sheets.append(os.path.join(ROOT,'lineup.jpg'))
print(len(sheets),'sheets')
# contact board
cols=6; tw=380; th=260; pad=16
rows=(len(sheets)+cols-1)//cols
cb=Image.new('RGB',(cols*(tw+pad)+pad,150+rows*(th+pad+30)+pad),BG); d=ImageDraw.Draw(cb)
d.rectangle([0,0,cb.width,110],fill=(36,41,48)); d.text((30,26),'AREA 1: BEYOND THE WALLS  |  MODEL SHEETS',font=F('T',44),fill=(255,255,255))
for n,p in enumerate(sheets):
    t=Image.open(p); t.thumbnail((tw,th),Image.LANCZOS); X=pad+(n%cols)*(tw+pad); Y=150+(n//cols)*(th+pad+30)
    cb.paste(t,(X+(tw-t.width)//2,Y+(th-t.height)//2))
    lab=os.path.relpath(p,ROOT).replace('.jpg',''); d.text((X,Y+th+4),lab,font=F('R',18),fill=INK)
save(cb,os.path.join(ROOT,'_contact_board.jpg'),limit=950_000)
pdf=os.path.join(ROOT,'area1_model_sheets.pdf')
lay=img2pdf.get_fixed_dpi_layout_fun((200,200))
with open(pdf,'wb') as f: f.write(img2pdf.convert(sheets,layout_fun=lay))
print('pdf',os.path.getsize(pdf)//1000,'KB')
open(os.path.join(ROOT,'_sheets.txt'),'w').write('\n'.join(sheets))
