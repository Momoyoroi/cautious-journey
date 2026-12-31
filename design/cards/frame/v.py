import sys,r,numpy as np
from r import *
r.GEM=False;CX=485
IV=[(0,'#2a1c0c'),(.25,'#8a7248'),(.5,'#d8c79c'),(.7,'#f6ecd0'),(.85,'#ffffff'),(1,'#ffffff')]
def box(m,p=16):
    ys,xs=np.where(m>.02);p*=S;return slice(max(0,ys.min()-p),min(m.shape[0],ys.max()+p)),slice(max(0,xs.min()-p),min(m.shape[1],xs.max()+p))
class Sub:   # 画板の一部だけに描く(速い)
    def __init__(s,cv,b):s.o=C(1,1);s.o.c,s.o.a=cv.c[b],cv.a[b];s.cv,s.b=cv,b
    def __enter__(s):return s.o
    def __exit__(s,*a):s.cv.c[s.b],s.cv.a[s.b]=s.o.c,s.o.a
def relief(cv,m,st=GOLD,cap=5,k=.95,ink=2.0,shadow=.6,seed=61,clip=None):   # 浮き彫り
    b=box(m);q=m[b];d=sdf(q);h=np.sqrt(np.clip(cap**2-(cap-np.clip(d,0,cap))**2,0,None))*k;n=normal(gf(h,.55*S/2))
    c=1 if clip is None else clip[b]
    with Sub(cv,b) as o:
        o.put([0,0,0],gf(np.roll(aa(d,-1.5),int(4*S),0),3*S)*shadow*c);o.put([.05,.028,.01],aa(d,-ink)*c);o.put(metal(n,st,noise(d.shape,14*S,seed)*1.1,.05),q*c)
def gem(cv,m,col,w=5,facet=None):   # 金の輪に入った宝石
    q_=COL[col];b=box(m);q=m[b];d=sdf(q);yy,xx=YY[b],XX[b];ys,xs=np.where(q>.5);y0,y1=yy[ys,xs].min(),yy[ys,xs].max();x0,x1=xx[ys,xs].min(),xx[ys,xs].max();u,v=(xx-x0)/(x1-x0),(yy-y0)/(y1-y0)
    with Sub(cv,b) as o:
        o.put([0,0,0],gf(np.roll(aa(d,-1),5*S,0),3*S)*.65);t=.16+.62*v
        if facet=='cut':t=t+np.where(np.abs(u-.5)*1.0+np.abs(v-.5)<.28,.20,0)+np.where((u-.5)*(v-.5)>0,.07,-.05)
        o.put(ramp(t,[(0,q_[0]),(.35,q_[1]),(.6,q_[2]),(.82,q_[4]),(1,q_[5])]),aa(d,w-1.5))
        if facet=='eye':o.put([.01,.02,.01],np.clip((1-np.abs(u-.5)/.045/np.clip(1-(np.abs(v-.5)/.42)**2,.01,1))*3,0,1)*aa(d,w))
        o.put([1,1,1],np.clip(1-((u-.36)/.13)**2-((v-.31)/.10)**2,0,1)**.5*.9*aa(d,w+1));ring(o,d,w,GOLD,seed=51,ink=2)
def curl(g,k,x,y,a,L,k0,k1,w0,w1,ball=0,p=2.2,sx=1):   # だんだん巻いていく線。sx=-1で左右反対
    n=int(L*2)
    for i in range(n+1):
        t=i/n;w=(w0+(w1-w0)*t)*(.35+.65*min(1,t*9))
        X=CX+sx*(x-CX);g.ellipse(((X-w/2)*k,(y-w/2)*k,(X+w/2)*k,(y+w/2)*k),fill=255);a+=(k0+(k1-k0)*t**p)*.5;x+=np.cos(a)*.5;y+=np.sin(a)*.5
    if ball:X=CX+sx*(x-CX);g.ellipse(((X-ball)*k,(y-ball)*k,(X+ball)*k,(y+ball)*k),fill=255)
def drop(g,k,x,y,r_,a,sx=1,long=2.3):   # しずく。aは先の向き(度・0が右)
    a=np.radians(a);P=[(np.cos(t)*r_,np.sin(t)*r_) for t in np.linspace(np.pi*.32,np.pi*1.68,30)]+[(r_*long,0)];g.polygon([((CX+sx*(x+px*np.cos(a)-py*np.sin(a)-CX))*k,(y+px*np.sin(a)+py*np.cos(a))*k) for px,py in P],fill=255)
def poly(P,mir=False):
    P=P+[(2*CX-x,y) for x,y in P[::-1]] if mir else P;return mask(lambda g,k:g.polygon([(x*k,y*k) for x,y in P],fill=255))
both=lambda f:mask(lambda g,k:(f(g,k,1),f(g,k,-1)))
INc=aa(DI,-1)
lens=lambda cy,w,h:[*bez((CX-w,cy),(CX-w*.55,cy-h*.18),(CX-w*.4,cy-h),(CX,cy-h)),*bez((CX,cy-h),(CX+w*.4,cy-h),(CX+w*.55,cy-h*.18),(CX+w,cy)),*bez((CX+w,cy),(CX+w*.55,cy+h*.18),(CX+w*.4,cy+h),(CX,cy+h)),*bez((CX,cy+h),(CX-w*.4,cy+h),(CX-w*.55,cy+h*.18),(CX-w,cy))]
# ---- 1 唐草
def deco1(cv,col):
    y=SEP
    def sc(g,k,s):
        curl(g,k,CX+52,y,-.50,150,.006,.125,7.5,4,6.5,sx=s);curl(g,k,CX+52,y,.50,105,-.006,-.17,7,3.6,5.5,sx=s)
        curl(g,k,CX+150,y+2,.35,112,-.004,-.155,6,3.4,5.5,sx=s);curl(g,k,CX+168,y-1,-.3,80,.004,.19,5.5,3,4.6,sx=s)
        drop(g,k,CX+146,y+14,6.5,70,s);drop(g,k,CX+104,y-27,6.2,-62,s);drop(g,k,CX+262,y,6.5,0,s,3.2);drop(g,k,CX+76,y+22,5,105,s)
        # 帯の下のふち・両はしの角
    relief(cv,both(sc),cap=4,clip=INc);gem(cv,poly(lens(y,66,27)),col,5.5)
    def nb(g,k,s):
        yy=BAND;curl(g,k,CX+364,yy+3,np.pi-.10,128,-.002,-.16,6.5,3.4,5.4,sx=s);curl(g,k,CX+366,yy+6,np.pi/2+.06,86,.003,.165,6,3.2,5,sx=s);drop(g,k,CX+345,yy+23,6.5,135,s,2.6)
        curl(g,k,CX+14,yy,.42,62,-.004,-.21,5,2.8,4.2,sx=s);drop(g,k,CX+78,yy,5,0,s,3)
    relief(cv,both(nb),cap=3.6,clip=INc);m=mask(lambda g,k:drop(g,k,CX,BAND+7,9,90,1,2.4));relief(cv,m,cap=6)
# ---- 2 名札
def plate(x0,x1,y0,y1,c,pt=0):   # 角を丸くえぐった板
    A=lambda cx,cy,a,b:[(cx+c*np.cos(t),cy+c*np.sin(t)) for t in np.linspace(a,b,16)];p=np.pi;ym=(y0+y1)/2
    return A(x0,y0,p/2,0)+A(x1,y0,p,p/2)+([(x1+pt,ym)] if pt else [])+A(x1,y1,-p/2,-p)+A(x0,y1,0,-p/2)+([(x0-pt,ym)] if pt else [])
def slab(cv,P,col,w=6,line=13,dark=.42):
    m=poly(P);b=box(m);q=m[b];d=sdf(q);yy=YY[b];y0,y1=min(y for _,y in P),max(y for _,y in P);v=(yy-y0)/(y1-y0);Q=COL[col]
    with Sub(cv,b) as o:
        o.put([0,0,0],gf(np.roll(aa(d,-1),int(6*S),0),5*S)*.7);c=(hx(Q[1])*dark+np.array([.055,.06,.07]))[None,None]*(1.25-.75*v)[...,None]+noise(d.shape,(.6*S,16*S),7)[...,None]*.014;o.put(np.clip(c,0,1),aa(d))
        o.put([1,1,1],aa(d,w)*(1-ss(.40,.44,v))*.07);o.put([0,0,0],aa(d,w)*(1-ss(w,w+12,d))*.45)
        ring(o,d,w,GOLD,seed=21)
        if line:o.put(metal(normal(gf(torus(np.clip(d-line,0,2.6),2.6),.6)),GOLD,noise(d.shape,14*S,5),.05),aa(d,line)*(1-aa(d,line+2.4))*.92)
rivet=lambda g,k,x,y,r_:g.ellipse(((x-r_)*k,(y-r_)*k,(x+r_)*k,(y+r_)*k),fill=255)
def deco2(cv,col):
    slab(cv,plate(76,894,95,234,17),col);relief(cv,mask(lambda g,k:[rivet(g,k,x,y,5.5) for x,y in ((92,217),(878,217),(878,112))]),cap=5.5)
    y=SEP
    def st_(g,k,s):
        for i,(a,b_,h) in enumerate(((70,250,13),(82,196,25),(94,150,37))):   # 段になった板
            g.polygon([((CX+s*x)*k,yy*k) for x,yy in ((a-20,y-h/2),(b_,y-h/2),(b_+h*.55,y),(b_,y+h/2),(a-20,y+h/2))],fill=255)
    for a,b_,h in ((40,268,11),(40,206,23),(40,150,35)):
        m=both(lambda g,k,s:g.polygon([((CX+s*x)*k,yy*k) for x,yy in ((a,y-h/2),(b_,y-h/2),(b_+h*.6,y),(b_,y+h/2),(a,y+h/2))],fill=255));relief(cv,m,cap=4,shadow=.5)
        if h>20:
            m2=both(lambda g,k,s:g.polygon([((CX+s*x)*k,yy*k) for x,yy in ((a,y-h/2+5),(b_-3,y-h/2+5),(b_+h*.6-8,y),(b_-3,y+h/2-5),(a,y+h/2-5))],fill=255));cv.put(hx(COL[col][1])*.55,m2);cv.put([1,1,1],m2*(YY<y)*.12)
    gem(cv,poly([(CX-62,y),(CX-40,y-31),(CX+40,y-31),(CX+62,y),(CX+40,y+31),(CX-40,y+31)]),col,6,'cut')
    for s in (1,-1):   # 両はしの留め金
        x=CX+s*370;relief(cv,poly([(x-s*34,y),(x-s*14,y-19),(x+s*30,y-19),(x+s*30,y+19),(x-s*14,y+19)]),cap=5);relief(cv,mask(lambda g,k:rivet(g,k,x+s*8,y,6.5)),cap=6)
# ---- 4 名札が右の枠まで折れて続く一枚板
def lplate(end):
    A=lambda cx,cy,c,a,b,n=20:[(cx+c*np.cos(t),cy+c*np.sin(t)) for t in np.linspace(a,b,n)];p=np.pi
    P=A(76,95,17,p/2,0)+[(916,95)]
    if end=='low':P+=A(866,1204,50,0,p/4)+[(855,1186)]            # 右下の角の、ななめの継ぎ目まで
    else:P+=[(916,SEP+26),(900,SEP+42),(871,SEP+42),(855,SEP+26)]   # 絵の下の線まで
    P+=[(855,296)]+bez((855,296),(853,286),(846,284),(841,281),10)+bez((841,281),(822,272),(804,256),(797,243),16)+bez((797,243),(795,237),(791,234),(782,234),10)   # 角のふくらみ
    return P+A(76,234,17,0,-p/2)
def deco4(cv,col,end='low',w=17,jewel=0):
    Q=COL[col];y=sepy()   # 区切り: 太い一本の弧
    d=(w/2-np.abs(YY-y));c=INc;cv.put([0,0,0],np.clip(1-np.abs(YY-y-w*.65)/w,0,1)*c*.75)
    h=gf(7*(w/17)**.8*np.sqrt(np.clip(1-(1-np.clip(d,0,w/2)/(w/2))**2,0,1)),.5*S);nn=normal(h);cv.put([.05,.028,.01],aa(d,-2.4)*c);cv.put(metal(nn,GOLD,noise(d.shape,(2*S,34*S),4)*1.1,.05),aa(d)*c)
    if w>28:   # 太いふち: 上下に細い溝を彫る
        for o in (-1,1):
            e=np.abs(YY-y-o*(w/2-7.5));cv.put([.10,.05,.01],np.clip((1.5-e)*S+.5,0,1)*c*.8);e=np.abs(YY-y-o*(w/2-7.5)-2.2);cv.put([1,.93,.72],np.clip((.8-e)*S+.5,0,1)*c*.6)
    if jewel:   # まん中の宝石と、段の板(弧に沿わせる)
        ay=lambda x:SEP-ARC[0]+(ARC[0]+ARC[1])*(1-min(1,abs(x)/370)**2)
        def bar_(a,b_,h,i=0):
            tip=b_+h*.55;X=list(np.linspace(a,b_-i*.6,14));return [(x,ay(x)-h/2+i) for x in X]+[(tip-i*1.5,ay(tip))]+[(x,ay(x)+h/2-i) for x in X[::-1]]
        both2=lambda P:both(lambda g,k,s:g.polygon([((CX+s*x)*k,yy*k) for x,yy in P],fill=255))
        for a,b_,h in ((40,214,38),(40,150,54)):
            relief(cv,both2(bar_(a,b_,h)),cap=5,shadow=.55);e=both2(bar_(a,b_,h,6.5));de=sdf(e);cv.put(ramp(np.clip((YY-SEP+h/2-8)/h,0,1)*.42+.10,[(0,Q[0]),(.35,Q[1]),(.62,Q[2]),(1,Q[3])]),e);cv.put([0,0,0],e*(1-ss(0,5,de))*.45);cv.put([1,1,1],e*(YY<y-1)*.10)
        yc=SEP+ARC[1];gem(cv,poly([(CX-74,yc),(CX-46,yc-39),(CX+46,yc-39),(CX+74,yc),(CX+46,yc+39),(CX-46,yc+39)]),col,7.5,'cut')
    m=poly(lplate(end));d=sdf(m);v=np.clip((YY-95)/139,0,1);sd=ss(-26,26,(XX-826)-(234-YY)*.55*(YY<260))*ss(150,250,YY)   # sd=1が縦の部分
    cv.put([0,0,0],gf(np.roll(aa(d,-1),int(6*S),0),5*S)*.72*aa(DO,-1))
    ns=noise(d.shape,(.6*S,16*S),7)*(1-sd)+noise(d.shape,(16*S,.6*S),8)*sd;g=(1.25-.75*v)*(1-sd)+(.80+.28*np.clip(1-np.abs(XX-879)/26,0,1)-.22*np.clip((YY-300)/900,0,1))*sd
    c=(hx(Q[1])*.42+np.array([.055,.06,.07]))[None,None]*g[...,None]+ns[...,None]*.014;cv.put(np.clip(c,0,1),aa(d))
    cv.put([1,1,1],aa(d,6)*(1-ss(.40,.44,v))*.07);cv.put([0,0,0],aa(d,6)*(1-ss(6,16,d))*.42)
    ring(cv,d,6,GOLD,seed=21);cv.put(metal(normal(gf(torus(np.clip(d-13,0,2.6),2.6),.6)),GOLD,noise(d.shape,14*S,5),.05),aa(d,13)*(1-aa(d,15.4))*.92)
    R=[(92,217)];R+=[] if end=='low' else [(885.5,SEP+20)]
    relief(cv,mask(lambda g,k:[rivet(g,k,x,y_,5.5) for x,y_ in R]),cap=5.5)
# ---- 3 牙
def deco3(cv,col):
    def fang(g,k,x,y,w,h,s,bend=.35,up=1):
        P=bez((x-w/2,y),(x-w*.45,y-up*h*.5),(x+s*w*bend*.2-w*.1,y-up*h*.85),(x+s*w*bend,y-up*h),16)+bez((x+s*w*bend,y-up*h),(x+s*w*bend*.6+w*.1,y-up*h*.7),(x+w*.48,y-up*h*.45),(x+w/2,y),16);g.polygon([(a*k,b_*k) for a,b_ in P],fill=255)
    def jaw(y,up,R):
        def f(g,k,s):
            for dx,w,h in R:fang(g,k,CX+s*dx,y,w,h,-s,.3,up)
        relief(cv,both(f),IV,cap=8,k=.8,clip=INc)
    def bone(y,h,seed):   # 牙の生えるふち
        P=[(CX,y-h*.32)]+[(CX+x,y-h*(.32+.68*(x/372)**2)) for x in range(20,373,8)]+[(CX+372,y+h*.5)]+[(CX+x,y+h*(.30+.2*(x/372)**2)) for x in range(368,0,-8)]
        relief(cv,poly(P[::-1],True),cap=7,k=.85,clip=INc,seed=seed)
    jaw(SEP-5,1,[(100,20,24),(133,17,18),(168,24,32),(205,18,21),(242,27,38),(281,19,24),(318,30,46),(352,20,28)]);bone(SEP,17,71)
    jaw(BAND+4,-1,[(352,20,24),(318,28,38),(281,18,20),(243,24,30),(206,17,17),(172,20,23)]);bone(BAND,13,72)
    eye=[*bez((CX-78,SEP+4),(CX-40,SEP-16),(CX-24,SEP-33),(CX+4,SEP-33)),*bez((CX+4,SEP-33),(CX+34,SEP-33),(CX+48,SEP-10),(CX+78,SEP-4)),*bez((CX+78,SEP-4),(CX+40,SEP+16),(CX+24,SEP+31),(CX-4,SEP+31)),*bez((CX-4,SEP+31),(CX-34,SEP+31),(CX-48,SEP+10),(CX-78,SEP+4))];gem(cv,poly(eye),col,6.5,'eye')
    def claw(g,k):   # 名前の帯の角をつかむ爪
        for x,y,a,L_,q in ((846,218,np.pi*1.06,150,.016),(850,200,-np.pi*.60,70,.02)):
            n=int(L_*2)
            for i in range(n):
                t=i/n;w=13*(1-t)**.8+.6;g.ellipse(((x-w/2)*k,(y-w/2)*k,(x+w/2)*k,(y+w/2)*k),fill=255);a+=q*.5*(1 if L_>100 else -1)*(.2+t);x+=np.cos(a)*.5;y+=np.sin(a)*.5
# ---- 名前の字: つやを付けず、版画のような平たい字
def namer(font,zm=1,dx=0,dy=0,col='#f6f0e0'):
    def f(cv,s):
        z=min(104,(572-dx*0)/len(s))*zm;m=text(s,font,z,812+dx,163+dy+z*.38,'rs',W,H);b=box(m);q=m[b];d=sdf(q)
        with Sub(cv,b) as o:
            o.put([0,0,0],gf(np.roll(aa(d,-4),int(4*S),0),3*S)*.55);e=np.maximum(aa(d,-4.4),np.roll(aa(d,-4.2),int(4*S),0));o.put([.03,.024,.02],e);v=np.clip((YY[b]-163-dy)/z+.5,0,1);o.put(hx(col)[None,None]*(1.02-.10*v)[...,None],q)
    return f
V={'8':(lambda c,l:deco4(c,l,'mid',34),namer('../j/noto9',.93,-6,-3)),'1':(deco1,namer('../j/tokumin',.98,0,-5)),'2':(deco2,namer('../j/zenant',1.0,-6,2)),'4':(deco4,namer('../j/zenant',1.0,-6,2)),'5':(lambda c,l:deco4(c,l,'mid',26,1),namer('../j/zenant',1.0,-6,2)),'7':(lambda c,l:deco4(c,l,'mid',34),namer('../j/zenant',1.0,-6,2)),'6':(lambda c,l:deco4(c,l,'mid',26,1),namer('../j/tokumin',1.0,-6,0)),'3':(deco3,namer('../j/reggae',1.0,0,-3))}
if __name__=='__main__':
    if sys.argv[1][0] in '45678' or sys.argv[2:3] in (['4'],['5'],['6'],['7'],['8']):r.ARC[:]=[7,11]
    X={'green':('大いなる災禍',4,24,None,D1),'blue':('ロケットパンチ',3,1240,None,[['敵1体に'],[('n','1240'),'ダメージ。'],['次のターン'],['スタミナ-',('n','1'),'。']]),'purple':('防御大',2,None,36,[[('n','36'),'バリアを得る。']]),'gold':('害悪の坩堝',2,None,None,[[('k','瘴気'),'を',('n','40'),'与える。'],[('k','使い捨て')]])}
    if sys.argv[1]=='F':
        for f in sys.argv[2:]:
            im=card('green','b','大いなる災禍',4,24,None,None,deco=deco2,nm=namer('../j/'+f,1,-6,2));im.crop((0,0,1020,300)).save('F_%s.png'%f)
        sys.exit()
    if sys.argv[1]=='B':
        import b_n;k=sys.argv[2]
        for i in map(int,sys.argv[3]):
            n,c,co,p,q=b_n.N[i];card(c,'b',n,co,p,q,deco=V[k][0],nm=V[k][1]).save('w%s_%d.png'%(k,i))
        sys.exit()
    for a in sys.argv[1:]:
        k,c=a.split(':');x=X[c];card(c,'b',*x[:5],deco=V[k][0],nm=V[k][1]).save('v%s_%s.png'%(k,c))
