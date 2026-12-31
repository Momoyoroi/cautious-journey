import numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
from scipy.ndimage import distance_transform_edt as edt,gaussian_filter as gf,map_coordinates
import os
S=int(os.environ.get('S',2));W,H=960,1290   # もとの絵と同じ座標。2倍で描いて縮める
rng=np.random.default_rng(3)
def mask(draw,w=W,h=H,ss=2):
    k=S*ss;im=Image.new('L',(w*k,h*k),0);draw(ImageDraw.Draw(im),k);return np.asarray(im.resize((w*S,h*S),Image.BOX),np.float32)/255
def sdf(m):   # 中が正
    b=m>.5;return ((edt(b)-edt(~b))/S).astype(np.float32)
def noise(sh,sg,seed=0):
    r=np.random.default_rng(seed).normal(size=sh).astype(np.float32);g=gf(r,sg);return g/g.std()
def ramp(t,st):
    t=np.clip(t,0,1);x=[a for a,_ in st];c=np.array([[int(h[i:i+2],16)/255 for i in (1,3,5)] for _,h in st]);return np.stack([np.interp(t,x,c[:,i]) for i in range(3)],-1).astype(np.float32)
def normal(h,k=1):
    gy,gx=np.gradient(h*S*k);n=np.stack([-gx,-gy,np.ones_like(h)],-1);return n/np.linalg.norm(n,axis=-1,keepdims=True)
L=np.array([-.5,-.72,.5]);L=L/np.linalg.norm(L)
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
class C:   # 重ねる画板
    def __init__(s,w=W,h=H):s.c=np.zeros((h*S,w*S,3),np.float32);s.a=np.zeros((h*S,w*S),np.float32)
    def put(s,col,a):
        a=np.clip(a,0,1);col=np.asarray(col,np.float32);col=col if col.ndim==3 else np.broadcast_to(col,s.c.shape);na=a+s.a*(1-a);s.c=np.where(na[...,None]>1e-5,(col*a[...,None]+s.c*(s.a*(1-a))[...,None])/np.maximum(na,1e-5)[...,None],0);s.a=na
    def img(s):return Image.fromarray((np.dstack([np.clip(s.c,0,1),np.clip(s.a,0,1)])*255+.5).astype(np.uint8),'RGBA')
aa=lambda d,o=0:np.clip((d-o)*S+.5,0,1)
GOLD=[(0,'#2c1503'),(.18,'#6d3d0e'),(.36,'#b87a2c'),(.52,'#e2b160'),(.66,'#f8e3a6'),(.76,'#fffdf0'),(.86,'#ecc67c'),(1,'#fff6d2')]
STEEL=[(0,'#0c0f14'),(.25,'#4a5561'),(.5,'#98a4b0'),(.7,'#e8eef3'),(.78,'#ffffff'),(.9,'#b9c4ce'),(1,'#ffffff')]
def metal(n,st,ns,amp=.035):   # 映り込みの帯がある金属
    d=n@L.astype(np.float32);t=.42+.5*(d-.5)/.5;t=t+.10*np.sin(n[...,0]*5.2+n[...,1]*3.4)+ns*amp;return ramp(t,st)
def torus(d,w):return w*.42*np.sqrt(np.clip(1-(2*d/w-1)**2,0,1))
def ring(cv,d,w,st,seed=1,ink=2.2):   # d=形の中の深さ。ふちに太さwの丸い金属の輪
    n=normal(gf(torus(np.clip(d,0,w),w),.8));yy,xx=np.mgrid[:d.shape[0],:d.shape[1]].astype(np.float32);th=np.arctan2(yy-d.shape[0]/2,xx-d.shape[1]/2);ns=1.5*np.sin(th*3+seed)+1.1*np.sin(th*7+seed*2)*np.sin(d*1.1)+.8*np.sin(th*13+1)+noise(d.shape,(3*S,3*S),seed)*.5
    cv.put([.05,.03,.01],aa(d,-ink)*(1-aa(d,1)));cv.put(metal(n,st,ns),aa(d)*(1-aa(d,w)))
    cv.put([.04,.02,.01],aa(d,w-.6)*(1-aa(d,w+1.4))*.85)
def text(s,font,size,x,y,anchor,w,h,track=0):
    def dr(g,k):
        f=ImageFont.truetype('f/%s.ttf'%font,int(size*k))
        if not track:return g.text((x*k,y*k),s,font=f,fill=255,anchor=anchor)
        tw=sum(f.getlength(c) for c in s)+track*k*(len(s)-1);cx=x*k-(tw if anchor[0]=='r' else tw/2 if anchor[0]=='m' else 0)
        for c in s:g.text((cx,y*k),c,font=f,fill=255,anchor='l'+anchor[1]);cx+=f.getlength(c)+track*k
    return mask(dr,w,h)
def silver(cv,m,out,ext,bev,lo='#8f949c'):   # 銀の字: 黒い縁・右下への厚み・面取り
    b=m>.5;do=edt(~b)/S;e=aa(-do,-out)
    if ext:
        for i in range(1,int(max(ext)*S)+1):
            t=i/(max(ext)*S);dx,dy=int(ext[0]*t*S),int(ext[1]*t*S);e=np.maximum(e,np.roll(np.roll(aa(-do,-out),dy,0),dx,1))
    cv.put([0,0,0],gf(np.roll(e,int(5*S),0),4*S)*.45);cv.put([.015,.012,.012],e)
    di=edt(b)/S;ys,xs=np.where(b);y0,y1,x0,x1=ys.min(),ys.max(),xs.min(),xs.max();yy,xx=np.mgrid[:m.shape[0],:m.shape[1]].astype(np.float32)
    g=((yy-y0)/(y1-y0)*.75+(xx-x0)/(x1-x0)*.25);base=ramp(g,[(0,'#ffffff'),(.38,'#f4f5f8'),(.62,'#cfd3da'),(1,lo)])
    n=normal(gf(np.minimum(di,bev),.5)*.8);dl=(n@L.astype(np.float32))-L[2];edge=(1-ss(bev*.6,bev*1.15,di))
    col=base+np.where(dl>0,dl*.5,dl*.75)[...,None]*edge[...,None];cv.put(np.clip(col,0,1),m)
# ---- 印(コスト・攻撃力・バリア): しずく形。桁が増えると横に伸びる
EN={'green':[(0,'#042a10'),(.3,'#0f6a35'),(.6,'#22a24c'),(.85,'#5fd884'),(1,'#d0ffdc')],'gray':[(0,'#14191c'),(.3,'#46525a'),(.6,'#76858e'),(.85,'#a9b7be'),(1,'#e6eef2')],'orange':[(0,'#4a1c00'),(.3,'#a85c08'),(.6,'#f08c06'),(.85,'#ffb02e'),(1,'#ffe39a')],'red':[(0,'#3c0004'),(.3,'#8e0a10'),(.6,'#dd1c1c'),(.85,'#ff5a3c'),(1,'#ffc4a0')],'blue':[(0,'#02123e'),(.3,'#0c3f94'),(.6,'#1d7be6'),(.85,'#55b4ff'),(1,'#c8ecff')]}
def badge(txt,kind,R=98,tip='l',maxz=None):
    dg=len(txt);r=R;f=ImageFont.truetype('f/%s.ttf'%os.environ.get('NUM','robslab'),1000);z=R*[0,2.24,1.72,1.58,1.52,1.46][dg]
    tw=f.getlength(txt)/1000*z;ex=max(0,tw-R*(1.5 if dg<3 else 1.34));pw,ph=int(2*r+ex+40),int(2*r+44);ox=oy=14
    def sh(g,k,i=0):
        x0,y0,x1,y1=(ox+i)*k,(oy+i)*k,(ox+2*r+ex-i)*k,(oy+2*r-i)*k;g.rounded_rectangle((x0,y0,x1,y1),radius=(r-i)*k,fill=255)
        c=(r)*k
        if tip=='l':g.rounded_rectangle((x0,y1-c+i*k,x0+c-i*k,y1),radius=5*k,fill=255)
        else:g.rounded_rectangle((x1-c+i*k,y1-c+i*k,x1,y1),radius=5*k,fill=255)
    m=mask(sh,pw,ph);d=sdf(m);cv=C(pw,ph);w=R*.135
    cv.put([0,0,0],gf(np.roll(aa(d,-2),int(7*S),0),6*S)*.6)
    yy,xx=np.mgrid[:ph*S,:pw*S].astype(np.float32)/S;u=(xx-ox)/(2*r+ex);v=(yy-oy)/(2*r)
    dm=np.clip(d-w,0,26);nn=normal(gf(np.sqrt(np.clip(26*26-(26-dm)**2,0,None)),2)*.5);t=.28+.42*v+.12*u+.18*((nn@L.astype(np.float32))-L[2])*-1+noise(d.shape,9,5)*.012
    en=ramp(t,EN[kind]);cv.put(en,aa(d,w-1))
    # 上のつや(ガラスのような半月)と、下のふちの照り返し
    gl=ss(0,.9,np.clip((.46-v)/.36,0,1))*aa(d,w+R*.07)*(1-ss(.0,.10,v-(.40-.10*np.cos((u-.5)*3.1))));cv.put([1,1,1],gl*.30)
    cr=aa(d,w+2.2)*(1-aa(d,w+4.6))*ss(.15,.75,1-(u*.55+v*.75));cv.put([1,1,1],cr*.95)
    cr=aa(d,w+2.5)*(1-aa(d,w+6))*ss(.62,.98,v*.6+u*.5);cv.put(EN_hi(kind),cr*.8)
    ring(cv,d,w,GOLD,seed=11 if kind=='orange' else 12)
    tm=text(txt,os.environ.get('NUM','robslab'),z,ox+r+ex/2-(R*.03 if dg==1 else 0),oy+r+z*.36,'ms',pw,ph);k=R/98;silver(cv,tm,4.6*k,(4.5*k,6*k),4.2*k);return cv.img(),(ox,oy,2*r+ex)
EN_hi=lambda k:[int(EN[k][3][1][i:i+2],16)/255 for i in (1,3,5)]
# ---- 枠
COL={'green':['#052b02','#128a02','#23bb06','#4fdc22','#8dff5e','#e6ffd6'],'blue':['#03143a','#0a50b4','#1a7cf0','#45a4ff','#8fd0ff','#e6f6ff'],'purple':['#1a0638','#5a22b0','#8a42ec','#ab70ff','#d2adff','#f5eaff'],'orange':['#3a1500','#a84a02','#ea7d12','#ff9f3f','#ffc98a','#fff0dc'],'gray':['#14181b','#4a545a','#7d8a92','#a3b0b7','#cfd8dc','#f4f7f8'],'gold':['#3a1c00','#a86a02','#eaa50c','#ffc93a','#ffe685','#fffbe0']}
hx=lambda h:np.array([int(h[i:i+2],16)/255 for i in (1,3,5)],np.float32)
def bez(a,b,c,d,n=60):
    t=np.linspace(0,1,n)[:,None];a,b,c,d=map(np.array,(a,b,c,d));return ((1-t)**3*a+3*(1-t)**2*t*b+3*(1-t)*t*t*c+t**3*d).tolist()
INN=[(115,1186),(115,150)]+bez((115,150),(115,106),(150,98),(210,93))+bez((210,93),(350,80),(620,80),(760,93))+bez((760,93),(820,98),(855,106),(855,150))+[(855,1186)]
OUTm=mask(lambda g,k:g.rounded_rectangle((55*k,42*k,916*k,1254*k),radius=50*k,fill=255));INm=mask(lambda g,k:g.polygon([(x*k,y*k) for x,y in INN],fill=255))
DO,DI=sdf(OUTm),sdf(INm);YY,XX=np.mgrid[:H*S,:W*S].astype(np.float32)/S
BAND,SEP=227,671
ARC=[0,0]   # 区切りの線: [両はしの上がり, まん中の下がり]
sepy=lambda:SEP-ARC[0]+(ARC[0]+ARC[1])*(1-np.clip(np.abs(XX-485)/370,0,1)**2)
def orn():   # 枠に彫る模様: しずくの葉とつる(コストの印と同じ形)
    def drop(g,k,x,y,r,a):
        pts=[(r*np.cos(t),r*np.sin(t)) for t in np.linspace(np.pi*.75-np.pi*1.5,np.pi*.75-.0001,30)] if 0 else [(np.cos(t)*r,np.sin(t)*r) for t in np.linspace(-np.pi/4,np.pi*1.25,30)]+[(0,-r*2.1)]
        c,s=np.cos(a),np.sin(a);g.polygon([((x+px*c-py*s)*k,(y+px*s+py*c)*k) for px,py in pts],fill=255)
    def dr(g,k):
        for cx,sg in ((79,1),(892,-1)):
            ys=np.arange(250,1130,2);p=[((cx+sg*9*np.sin((y-250)/880*np.pi*8))*k,y*k) for y in ys];g.line(p,fill=255,width=int(4.6*k),joint='curve')
            for i in range(16):
                y=277+i*55;s=1 if i%2 else -1;drop(g,k,cx-sg*s*11.5,y,8.2,s*sg*.75)
        cx=1228-6;xs=np.arange(180,792,2)
        for i in range(-5,6):
            x=485+i*55
            if i:drop(g,k,x,1224+(7 if i%2 else -7),8,-np.sign(i)*(1.25 if i%2 else 1.9))
        [g.line([(x*k,(1224+7*np.sin((x-485)/55*np.pi))*k) for x in np.arange(*e,2)],fill=255,width=int(4.4*k),joint='curve') for e in ((196,462),(508,776))]
        drop(g,k,485,1229,12,0)
    return mask(dr)
def frame(col,kind):
    q=COL[col];cv=C();fr=np.minimum(DO,-DI);m=aa(fr)
    cv.put([0,0,0],gf(np.roll(aa(DO,-3)*(1-aa(DI,0)),int(10*S),0),7*S)*.5)
    # --- 内側の板: 名前の帯と説明
    dk,md,c=hx(q[0]),hx(q[1]),hx(q[2]);inn=aa(DI,-1)
    tn=(YY-SEP)/(1186-SEP);desc=inn*np.clip((YY-sepy())*S+.5,0,1);br=noise(DI.shape,(.6*S,14*S),7)*.010+noise(DI.shape,1,8)*.006
    pc=(np.array([.075,.08,.095])*.62+dk*.38)[None,None]*(1.25-.55*np.clip(tn,0,1))[...,None]*(1-.35*np.clip(np.abs(XX-485)/370,0,1)[...,None]**3)+br[...,None];cv.put(np.clip(pc,0,1),desc)
    band=inn*np.clip((BAND-YY)*S+.5,0,1);tb=np.clip((YY-83)/(BAND-83),0,1)
    bc=(np.array([.17,.18,.20])*.6+md*.42)[None,None]*(1.05-.62*tb)[...,None]+br[...,None]*1.6;cv.put(np.clip(bc,0,1),band*.93)
    cv.put([1,1,1],band*(1-ss(0,1,(YY-150+18*np.cos((XX-485)/235))/4+.5))*(.12*(1-tb)+.03))
    # 枠が落とす影(絵の上にも)
    sh=np.clip(1-DI/15,0,1)**2*aa(DI)*.62;sh=np.maximum(sh,np.clip(1-(DI)/30,0,1)**2*aa(DI)*.8*ss(300,90,YY) if 0 else sh);cv.put([0,0,0],sh)
    # --- 区切りの線
    def rail(y,w,st,x0=116,x1=854,seed=3):
        d=np.minimum(w/2-np.abs(YY-y),np.minimum(XX-x0+9,x1+9-XX));cv.put([0,0,0],aa(gf(d,0),-7)*np.clip((YY-y)/6,0,1)*.0+np.clip(1-np.abs(YY-y-w*.7)/(w*.9+4),0,1)*inn*.55)
        n=normal(gf(torus(np.clip(w/2-np.abs(YY-y),0,w/2),w),.5)*1.0);cv.put([.03,.02,.01],np.clip((w/2+2-np.abs(YY-y))*S+.5,0,1)*inn);cv.put(metal(n,st,noise(DI.shape,(1,9*S),seed)*.7,.05),np.clip((w/2-np.abs(YY-y))*S+.5,0,1)*inn)
    gold=kind!='a';st=GOLD if gold else STEEL
    rail(BAND,5 if gold else 4,st);ARC[1] or rail(SEP,8 if gold else 5,st,seed=4)
    # --- 枠の立体: 外の丸み・ゆるい面・内側の斜面
    lip=13.0;a=-DI;hgt=gf(6.5*np.sqrt(np.clip(1-(1-np.clip(DO/16,0,1))**2,0,1)),.8)
    body=np.clip(a-lip,0,None);dome=5*np.sqrt(np.clip(1-(1-np.clip(body/12,0,1))**2,0,1))
    h=hgt+np.where(a<lip,(a-lip)*.9,dome*.5);h=gf(h,.7)
    if kind=='c':
        om=ORN;dd=edt(om>.5)/S;h=h-gf(np.minimum(dd,3.2)*1.1,.45)
    n=normal(h);dl=(n@L.astype(np.float32))
    v=.50+.95*(dl-L[2])+noise(DI.shape,(40*S,12*S),21)*.010+noise(DI.shape,5*S,22)*.004-.07*(YY-650)/600-.05*(XX-485)/430
    # つや: 上の面と左の面に細い光、下のふちに暗み
    rf=np.clip(n@np.array([-.42,-.60,.68],np.float32),0,1)**60;v=v+rf*.30
    v=np.where(a<lip,.62+.30*ss(-.5,.75,n[...,0]*-.35+n[...,1]*-.9+.25)+noise(DI.shape,9*S,23)*.012,v)
    colr=ramp(v,[(0,q[0]),(.30,q[1]),(.52,q[2]),(.68,q[3]),(.86,q[4]),(1.05,q[5])]);cv.put(colr,m)
    if kind=='c':   # 彫りの底に金を流す
        cv.put(metal(normal(gf(np.minimum(edt(ORN>.5)/S,3)*.9,.4)),GOLD,noise(DI.shape,1.5,31)*.6,.05),gf(ORN,.4)*m)
        cv.put([0,0,0],np.clip(gf(ORN,1.6)-ORN,0,1)*.55*m)
    # 角のつなぎ目(もとの絵の、ななめの光)
    for sx in (-1,1):
        x0=115 if sx<0 else 855;t=((XX-x0)*sx*.72+(YY-1186)*.69);s_=((XX-x0)*sx*.69-(YY-1186)*.72);ln=np.clip(1-np.abs(s_)/(3.2+t*.05),0,1)*ss(4,16,t)*m;cv.put(hx(q[4]),ln*.85);cv.put(hx(q[0]),np.clip(1-np.abs(s_-5.5)/2.5,0,1)*ss(4,16,t)*m*.35)
    cv.put(hx(q[0])*.35,(aa(fr,-.4)*(1-aa(fr,2.0))))   # 黒い線
    if gold:   # 金の縁
        w=6.0;d=a;nn=normal(gf(torus(np.clip(gf(d,1.2),0,w),w),1.0));ns=noise(DI.shape,(26*S,26*S),41)*1.3;cv.put([.05,.03,.01],aa(d,-1.6)*(1-aa(d,w+1.8)));cv.put(metal(nn,GOLD,ns,.05),aa(d)*(1-aa(d,w)))
        d=DO;w=5.0;nn=normal(gf(torus(np.clip(gf(d,1.2),0,w),w),1.0));cv.put(metal(nn,GOLD,ns,.05),aa(d,.8)*(1-aa(d,w))*m);cv.put([.05,.03,.01],aa(d,w)*(1-aa(d,w+1.6))*m*.8)
    if kind=='b' and GEM:   # 区切りのまん中の宝石(しずく形を寝かせた印)
        cx,cy=485,SEP;g=mask(lambda g_,k:g_.polygon([(x*k,y*k) for x,y in bez((cx-62,cy),(cx-34,cy-4),(cx-24,cy-21),(cx,cy-21))+bez((cx,cy-21),(cx+24,cy-21),(cx+34,cy-4),(cx+62,cy))+bez((cx+62,cy),(cx+34,cy+4),(cx+24,cy+21),(cx,cy+21))+bez((cx,cy+21),(cx-24,cy+21),(cx-34,cy+4),(cx-62,cy))],fill=255));d=sdf(g)
        cv.put([0,0,0],gf(np.roll(aa(d,-1),5*S,0),3*S)*.6);u=np.clip((YY-cy+20)/40,0,1);cv.put(ramp(.25+.62*u-.0*XX,[(0,q[0]),(.35,q[1]),(.62,q[2]),(.85,q[4]),(1,q[5])]),aa(d,3));cv.put([1,1,1],np.clip(1-((XX-cx+6)/15)**2-((YY-cy+8)/4.2)**2,0,1)**.6*.85*aa(d,5));ring(cv,d,5.2,GOLD,seed=51,ink=1.8)
    return cv
GEM=True
ORN=orn()
def card(col,kind,name,cost,atk=None,bar=None,desc=None,art=True,frame_only=False,deco=None,nm=None):
    cv=frame(col,kind);deco and deco(cv,col);z=min(108,582/len(name));full=C()
    if not frame_only:
        if nm:nm(cv,name)
        else:tm=text(name,'jp900',z,814,166+z*.37,'rs',W,H);silver(cv,tm,3.6,(-2.5,4.5),1.8,'#c3c6d2')
        if desc:
            y=SEP+(1186-SEP)/2-(len(desc)-1)*39+20
            for i,r in enumerate(desc):
                x=150
                for p in r:
                    n=isinstance(p,tuple);s=p[1] if n else p;kn=p[0] if n else '';f=os.environ.get('NUM','robslab') if kn=='n' else 'jp700';zz=66 if kn=='n' else 54;m=text(s,f,zz,x,y+i*80,'ls',W,H)
                    cv.put([0,0,0],gf(np.roll(m,2*S,0),1.6*S)*.8);cv.put(hx('#ffd45a') if kn=='n' else hx(COL[col][4]) if kn=='k' else [.95,.95,.97],m);x+=ImageFont.truetype('f/%s.ttf'%f,int(zz*4)).getlength(s)/4+(3 if kn=='n' else 0)
    pad=30;im=Image.new('RGBA',((W+pad*2)*S,(H+pad*2)*S));
    if art:
        a=Image.open('/home/user/cautious-journey/design/cards/art.webp').convert('RGBA');AH=SEP+ARC[1]+4;bg=np.zeros((AH*S,W*S,4),np.uint8);y=np.clip((np.arange(AH*S)/S-BAND)/(SEP-BAND),0,1)[:,None,None];bg[...,:3]=(np.where(y<.72,np.array([126,196,206])*(1-y/.72)+np.array([222,236,214])*y/.72,np.array([118,164,130])*(1-(y-.72)/.28)+np.array([70,116,92])*(y-.72)/.28));bg[...,3]=(aa(DI,-1)[:AH*S]*255);bi=Image.fromarray(bg,'RGBA')
        aw=int(700*S);ai=a.resize((aw,int(aw*a.height/a.width)),Image.LANCZOS);lay=Image.new('RGBA',bi.size);lay.paste(ai,(int(135*S),int(292*S)),ai);bi=Image.alpha_composite(bi,lay);im.alpha_composite(bi,(pad*S,pad*S))
    im.alpha_composite(cv.img(),(pad*S,pad*S))
    if not frame_only:
        b,(ox,oy,_)=badge(str(cost),'orange');im.alpha_composite(b,(int((2-ox+pad)*S),int((9-oy+pad)*S)))
        y=0 if atk is None or len(str(atk))<3 else -10
        for v,k in ((atk,'red'),(bar,'blue')):
            if v is None:continue
            b,(ox,oy,bw)=badge(str(v),k,R=71 if len(str(v))<3 else 64,tip='r');im.alpha_composite(b,(int((960+(0 if len(str(v))<3 else 14)-bw-ox+pad)*S),int((y-oy+pad)*S)));y+=150
    return im.resize((im.width//S,im.height//S),Image.LANCZOS)
D1=[['敵全体に',('n','24'),'ダメージ。'],[('k','瘴気'),'を',('n','3'),'与え、'],[('k','弱化'),'を',('n','2'),'ターン付ける。'],[('k','使い捨て')]]
if __name__=='__main__':
    import sys
    for a in sys.argv[1:]:
        k,c=a.split(':');X={'green':('大いなる災禍',4,24,None,D1),'blue':('ロケットパンチ',3,1240,None,[['敵1体に'],[('n','1240'),'ダメージ。'],['次のターン'],['スタミナ-',('n','1'),'。']]),'purple':('防御大',2,None,36,[[('n','36'),'バリアを得る。']]),'gold':('害悪の坩堝',2,None,None,[[('k','瘴気'),'を',('n','40'),'与える。'],[('k','使い捨て')]])}[c]
        card(c,k,X[0],X[1],X[2],X[3],X[4]).save('c_%s_%s.png'%(k,c))
