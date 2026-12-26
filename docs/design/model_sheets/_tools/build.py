import sys, os, json, numpy as np
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0,'/workspace/area1-story/model_sheets/_tools')
from common import norm, fmask
ROOT='/workspace/area1-story/model_sheets'
INK=(43,49,56); BG=(228,231,234); PANEL=(244,246,248); LINE=(200,206,212); MUTE=(96,104,112)
ACC=(200,88,42); AMB=(242,179,94); PALE=(241,244,246); SUB=(183,195,207)
OSW='/usr/share/fonts/truetype/sand-box/google/Oswald/Oswald-VariableFont_wght.ttf'
INT='/usr/share/fonts/truetype/sand-box/google/Inter/Inter-VariableFont_opsz,wght.ttf'
_fc={}
def F(kind,size):
    k=(kind,size)
    if k in _fc: return _fc[k]
    fam,wt={'T':(OSW,b'Bold'),'TM':(OSW,b'Medium'),'B':(INT,b'Bold'),'S':(INT,b'SemiBold'),'R':(INT,b'Regular')}[kind]
    f=ImageFont.truetype(fam,size); f.set_variation_by_name(wt); _fc[k]=f; return f
W=2400
def hexc(c): return '#%02X%02X%02X'%tuple(int(v) for v in c)
def h2rgb(h): h=h.lstrip('#'); return tuple(int(h[i:i+2],16) for i in (0,2,4))

def title(d, c, sheet):
    d.rectangle([0,0,W,150], fill=INK)
    d.text((60,22), c['name'].upper(), font=F('T',84), fill=PALE)
    nw=d.textlength(c['name'].upper(), font=F('T',84))
    d.text((60+nw+36,62), c['role'], font=F('R',34), fill=SUB)
    t=sheet.upper(); tw=d.textlength(t,font=F('T',44))
    d.text((W-60-tw,26), t, font=F('T',44), fill=PALE)
    s='AREA 1: BEYOND THE WALLS  |  GAME MODEL SHEET'; sw=d.textlength(s,font=F('S',22))
    d.text((W-60-sw,96), s, font=F('S',22), fill=SUB)
    if c.get('proposed'):
        pt='PROPOSED'; pw=d.textlength(pt,font=F('B',24))
        x=W-60-max(tw,sw)-40-pw-32
        d.rounded_rectangle([x,48,x+pw+32,92],radius=22,fill=AMB)
        d.text((x+16,55),pt,font=F('B',24),fill=INK)
    d.rectangle([0,150,W,158], fill=ACC)

def footer(d, H, c):
    d.line([60,H-62,W-60,H-62], fill=LINE, width=2)
    txt=c.get('footer') or ('Proposed design for review. Pending approval before production.' if c.get('proposed') else 'Fictional character. Silhouette, costume and colors are LOCKED in every view.')
    d.text((60,H-48), txt, font=F('R',24), fill=MUTE)
    r='Hex values sampled from the art unless marked spec'; rw=d.textlength(r,font=F('R',22))
    d.text((W-60-rw,H-46), r, font=F('R',22), fill=MUTE)

def centered(d, cx, y, t, font, fill=INK):
    w=d.textlength(t,font=font); d.text((cx-w/2,y),t,font=font,fill=fill)

def cuts(m, n):
    proj=m.sum(0).astype(float)
    xs=np.nonzero(proj>2)[0]; L,Rr=xs.min(), xs.max()
    span=Rr-L; cs=[L]
    for k in range(1,n):
        b=int(L+span*k/n); lo,hi=max(L,b-int(span/n*0.45)),min(Rr,b+int(span/n*0.45))
        cs.append(lo+int(np.argmin(proj[lo:hi])))
    cs.append(Rr+1)
    cent=[]
    for a,b in zip(cs[:-1],cs[1:]):
        seg=np.nonzero(proj[a:b]>2)[0]
        cent.append(a+(seg.min()+seg.max())/2 if len(seg) else (a+b)/2)
    return cs, cent

def vext(m, x0, x1, minpx=3):
    ys=np.nonzero(m[:,x0:x1].sum(1)>=minpx)[0]
    return ys.min(), ys.max()

def label_pill(d, X, y, l, size=28):
    f=F('B',size); tw=d.textlength(l,font=f)
    d.rounded_rectangle([X-tw/2-16,y,X+tw/2+16,y+size+18],radius=10,fill=INK)
    d.text((X-tw/2,y+6),l,font=f,fill=PALE)

def wrap(d, txt, font, width):
    words=txt.split(); line=''; out=[]
    for w_ in words:
        t=(line+' '+w_).strip()
        if d.textlength(t,font=font)>width and line: out.append(line); line=w_
        else: line=t
    out.append(line); return out

def load(key, f):
    return Image.open(f"{ROOT}/{key}/_raw/{f}.jpg").convert('RGB')

def sample(c, spec, rowinfo):
    if isinstance(spec,str): return h2rgb(spec), 'spec'
    if spec[0]=='abs':
        a=np.asarray(load(c['key'],spec[1])).astype(int); x,y=spec[2],spec[3]
    else:
        ri,fx,fy=(spec[1],spec[2],spec[3]) if spec[0]=='r' else (0,spec[0],spec[1])
        a,(bx0,by0,bx1,by1)=rowinfo[ri]
        x=int(bx0+(bx1-bx0)*fx); y=int(by0+(by1-by0)*fy)
    p=a[max(0,y-6):y+7,max(0,x-6):x+7].reshape(-1,3); lum=p.mean(1); k=lum>=np.percentile(lum,55)
    return np.median(p[k],axis=0), None

def panel(d, PX, y0, H, c, sw):
    d.rounded_rectangle([PX,y0,W-40,H-90],radius=18,fill=PANEL,outline=LINE,width=2)
    d.text((PX+30,y0+22),'COLOR CALLOUTS',font=F('T',36),fill=INK)
    yy=y0+84; rh=68
    for lab,col,desc,src in sw:
        col=tuple(int(v) for v in col)
        d.rounded_rectangle([PX+30,yy,PX+100,yy+54],radius=10,fill=col,outline=INK,width=2)
        d.text((PX+120,yy),lab,font=F('B',24),fill=INK)
        st=hexc(col)+(' spec' if src=='spec' else '')+(('  |  '+desc) if desc else ''); fs=21
        while fs>15 and d.textlength(st,font=F('R',fs))>W-60-(PX+120)-14: fs-=1
        d.text((PX+120,yy+30),st,font=F('R',fs),fill=MUTE)
        yy+=rh
    yy+=10
    if c.get('weak'):
        d.text((PX+30,yy),'WEAK POINT',font=F('T',36),fill=ACC); yy+=54
        for ln in wrap(d,c['weak'],F('R',24),W-40-PX-60): d.text((PX+30,yy),ln,font=F('R',24),fill=INK); yy+=32
        yy+=18
    d.text((PX+30,yy),'ALWAYS / NEVER',font=F('T',36),fill=INK); yy+=56
    for kind,txt in c['notes']:
        colr=(46,125,70) if kind=='ALWAYS' else ACC
        d.rounded_rectangle([PX+30,yy,PX+30+d.textlength(kind,font=F('B',20))+20,yy+30],radius=6,fill=colr)
        d.text((PX+40,yy+3),kind,font=F('B',20),fill=(255,255,255))
        yy+=38
        for ln in wrap(d,txt,F('R',24),W-40-PX-60): d.text((PX+30,yy),ln,font=F('R',24),fill=INK); yy+=32
        yy+=14
    return yy

def panel_need(c, n):
    d=ImageDraw.Draw(Image.new('RGB',(10,10)))
    need=84+n*68+10
    if c.get('weak'): need+=54+32*len(wrap(d,c['weak'],F('R',24),W-40-1810-60))+18
    need+=56+sum(38+32*len(wrap(d,t,F('R',24),W-40-1810-60))+14 for _,t in c['notes'])+30
    return need

def turnaround(c):
    rows=c['turn']; AX0,AX1=170,1770; PX=1810
    blocks=[]; rowinfo=[]
    for r in rows:
        raw=load(c['key'],r['f']); a=np.asarray(raw).astype(int)
        y0,y1=r.get('yr',(0,raw.height))
        m=fmask(a)[y0:y1]
        cs,cent=cuts(m,len(r['labels']))
        top,bot=vext(m,cs[0],cs[-1]); top+=y0; bot+=y0
        # front box
        fx0,fx1=cs[0],cs[1]; ft,fb=vext(fmask(a)[y0:y1],fx0,fx1); ft+=y0; fb+=y0
        xs=np.nonzero(fmask(a)[ft:fb,fx0:fx1].sum(0)>2)[0]
        rowinfo.append((a,(fx0+xs.min(),ft,fx0+xs.max(),fb)))
        cy0=max(y0,top-30); cy1=min(y1,bot+24)
        crop=norm(raw).crop((0,cy0,raw.width,cy1))
        s=(AX1-AX0)/raw.width
        art=crop.resize((AX1-AX0,int(crop.height*s)),Image.LANCZOS)
        blocks.append(dict(r=r,art=art,s=s,cy0=cy0,top=top,bot=bot,cent=cent,front=rowinfo[-1][1]))
    sw=[]
    for item in c['swatches']:
        col,src=sample(c,item[1],rowinfo); sw.append((item[0],col,item[2] if len(item)>2 else '',src))
    art_h=sum(b['art'].height+(56 if b['r'].get('name') else 0)+70 for b in blocks)
    H=max(200+art_h+110, 200+panel_need(c,len(sw))+90, 1250)
    im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
    title(d,c,'Turnaround')
    y=200
    for b in blocks:
        r=b['r']
        if r.get('name'):
            d.text((AX0,y),r['name'].upper(),font=F('T',34),fill=ACC); y+=56
        im.paste(b['art'],(AX0,y))
        Y=lambda ry: y+(ry-b['cy0'])*b['s']
        ytop,ybot=Y(b['top']),Y(b['bot'])
        if r.get('guides') is not None:
            lasty=-99
            for lab,fr in sorted([('HEAD',0)]+r['guides']+[('GROUND',1)],key=lambda t:t[1]):
                yy=ytop+(ybot-ytop)*fr
                col=(200,88,42) if lab in('HEAD','GROUND') else (150,170,190)
                for x in range(AX0-10,AX1,22): d.line([x,yy,x+12,yy],fill=col,width=2)
                ty=max(yy-13,lasty+24); lasty=ty
                d.text((14,ty),lab,font=F('B',20),fill=MUTE)
            d.line([150,ytop,150,ybot],fill=ACC,width=4)
            for yy in (ytop,ybot): d.line([140,yy,160,yy],fill=ACC,width=4)
            if r.get('height'):
                ht=r['height']; f=F('S',22)
                tmp=Image.new('RGBA',(int(d.textlength(ht,font=f))+10,32),(0,0,0,0)); ImageDraw.Draw(tmp).text((5,2),ht,font=f,fill=ACC)
                tmp=tmp.rotate(90,expand=True); im.paste(tmp,(112,int((ytop+ybot)/2-tmp.height/2)),tmp)
        for cx,lab in zip(b['cent'],r['labels']):
            centered(d,AX0+cx*b['s'],ybot+22,lab,F('T',30))
        if r.get('weak_at') and c.get('weak'):
            fx0,ft,fx1,fb=b['front']; wx=AX0+(fx0+(fx1-fx0)*r['weak_at'][0])*b['s']; wy=Y(ft+(fb-ft)*r['weak_at'][1])
            d.ellipse([wx-30,wy-30,wx+30,wy+30],outline=ACC,width=5)
            d.line([wx+30,wy,wx+70,wy],fill=ACC,width=4)
            d.rounded_rectangle([wx+70,wy-18,wx+70+d.textlength('WEAK POINT',font=F('B',20))+20,wy+18],radius=8,fill=ACC)
            d.text((wx+80,wy-12),'WEAK POINT',font=F('B',20),fill=(255,255,255))
        y+=b['art'].height+70
    panel(d,PX,200,H,c,sw)
    footer(d,H,c)
    return im

def grid_sheet(c, kind):
    spec=c[kind]; raw=load(c['key'],spec['f']); a=np.asarray(raw).astype(int); m=fmask(a)
    if kind=='expr':
        labels=spec.get('labels',[['NEUTRAL','DETERMINED','SMILE','ANGRY'],['SAD','SURPRISED','AFRAID','TALKING']])
        rp=m.sum(1); h=raw.height; lo,hi=int(h*0.4),int(h*0.6); split=lo+int(np.argmin(rp[lo:hi]))
        rows=[(0,split),(split,h)]
    else:
        labels=[spec['labels']]; rows=[(0,raw.height)]
    s=(W-120)/raw.width; parts=[]; n0=norm(raw)
    for (r0,r1),labs in zip(rows,labels):
        sub=m[r0:r1]; ys=np.nonzero(sub.sum(1)>2)[0]
        a0=max(r0,r0+ys.min()-24); a1=min(r1,r0+ys.max()+24)
        cent=spec.get('cx') or cuts(m[a0:a1],len(labs))[1]
        parts.append((n0.crop((0,a0,raw.width,a1)),cent,labs))
    d0=ImageDraw.Draw(Image.new('RGB',(10,10)))
    info=spec.get('info',[]); info_h=0
    if info:
        info_h=40+sum(max(1,len(wrap(d0,t,F('R',24),W-120-260)))*32+14 for _,t in info)+20
    H=190+sum(int(p[0].height*s)+86 for p in parts)+info_h+100
    im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
    title(d,c,{'expr':'Expressions','poses':'Gameplay Poses','behavior':'Behavior States'}[kind])
    y=190
    for crop,cent,labs in parts:
        art=crop.resize((W-120,int(crop.height*s)),Image.LANCZOS); im.paste(art,(60,y)); y+=art.height+10
        for cx,l in zip(cent,labs): label_pill(d,60+cx*s,y,l)
        y+=76
    if info:
        y+=10; d.rounded_rectangle([60,y,W-60,y+info_h-20],radius=16,fill=PANEL,outline=LINE,width=2); yy=y+24
        for head,t in info:
            colr=ACC if head=='WEAK POINT' else INK
            d.text((90,yy),head,font=F('T',28),fill=colr)
            for ln in wrap(d,t,F('R',24),W-120-260): d.text((320,yy+4),ln,font=F('R',24),fill=INK); yy+=32
            yy+=14
    footer(d,H,dict(c,footer=spec.get('footer',c.get('footer'))))
    return im

def labeled_sheet(c, sheet, f, labels, side_panel=True):
    raw=load(c['key'],f); n0=norm(raw)
    AW=1700 if side_panel else W-120; s=AW/raw.width
    art=n0.resize((AW,int(raw.height*s)),Image.LANCZOS)
    sw=[(it[0],h2rgb(it[1]),it[2] if len(it)>2 else '','spec') for it in c.get('swatches',[])]
    H=max(200+art.height+60+90, 200+panel_need(c,len(sw))+90) if side_panel else 200+art.height+150
    im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
    title(d,c,sheet); im.paste(art,(60,200))
    for lab,x,y in labels:
        X=60+x*s; Yv=200+y*s
        f_=F('B',24); tw=d.textlength(lab,font=f_)
        d.rounded_rectangle([X-tw/2-14,Yv,X+tw/2+14,Yv+38],radius=9,fill=INK)
        d.text((X-tw/2,Yv+5),lab,font=f_,fill=PALE)
    if side_panel: panel(d,60+AW+40,200,H,c,sw)
    footer(d,H,c)
    return im

def save(im,path,limit=990_000):
    q=88
    while True:
        im.save(path,quality=q,optimize=True,progressive=True)
        if os.path.getsize(path)<limit or q<=56: break
        q-=4
    print(os.path.relpath(path,ROOT), im.size, os.path.getsize(path)//1000,'KB q',q)
