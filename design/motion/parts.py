# 噛みつき用に、1枚の絵を 上あご+体(u)・下あご(l)・前のひれ(f)・のど(t) に分ける。隠れていた所(歯ぐき・牙・舌・のど)は描き足す
#   使い方: python3 design/motion/parts.py   (img/kecharaga.webp → img/bite_*.webp と img.js)
from PIL import Image,ImageDraw,ImageFilter,ImageChops
import numpy as np,os,base64
D=os.path.dirname(os.path.abspath(__file__));I=D+'/img/';im=Image.open(I+'kecharaga.webp').convert('RGBA');W,H=im.size;K=4
U=[(12,282),(30,287),(50,278),(75,270),(100,261),(125,250),(150,243),(175,238),(200,232),(225,226),(250,221),(275,214),(300,210),(325,207),(350,206),(375,208),(410,212)]   # 上くちびるの線
L=[(36,308),(50,301),(62,297),(75,292),(100,281),(125,267),(150,262),(170,258),(200,251),(230,244),(255,240),(290,234),(310,229),(330,226),(350,221),(380,216),(410,212)]   # 下くちびるの線
at=lambda C,x:float(np.interp(x,[p[0] for p in C],[p[1] for p in C]))
a=np.array(im).astype(float);yy,xx=np.mgrid[0:H,0:W];Uy=np.interp(xx[0],*zip(*U));Ly=np.interp(xx[0],*zip(*L))
def mask(f):m=Image.new('L',(W*K,H*K));f(ImageDraw.Draw(m));return m.resize((W,H),Image.LANCZOS)
sc=lambda P:[(x*K,y*K) for x,y in P]
def heal(src,bad,ok):                                     # bad の所を、まわりの色(ok)でうめる
    o=src.copy();o[bad]=0;w=(ok&~bad).astype(float);c=o[...,:3]*w[...,None];n=w.copy()
    for r in range(250):
        todo=bad&(n==0)
        if not todo.any():break
        s=sum(np.roll(c,(i,j),(0,1)) for i in(-1,0,1) for j in(-1,0,1));k=sum(np.roll(n,(i,j),(0,1)) for i in(-1,0,1) for j in(-1,0,1));g=todo&(k>0);c[g]=s[g]/k[g][:,None];n[g]=1
    for r in range(40):
        s=(np.roll(c,1,0)+np.roll(c,-1,0)+np.roll(c,1,1)+np.roll(c,-1,1));k=(np.roll(n,1,0)+np.roll(n,-1,0)+np.roll(n,1,1)+np.roll(n,-1,1));g=bad&(k>0);c[g]=s[g]/k[g][:,None]
    o[bad,:3]=c[bad];o[bad,3]=255;return o
r,g,b=a[...,0],a[...,1],a[...,2];lum=r+g+b
odd=(lum<190)|((r>110)&(g<75)&(b<75))|((g>r*.9))         # 黒い線・赤い牙・緑
grow=lambda m,n:np.array(Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.MaxFilter(n)))>0
skin=(a[...,3]>250)&~grow(odd,5)
def line(C,w):                                           # 手描きふうの、太さのゆれる線
    m=Image.new('L',(W*K,H*K));d=ImageDraw.Draw(m)
    for i in range(0,1200):
        x=C[0][0]+(C[-1][0]-C[0][0])*i/1199;y=at(C,x);q=K*w*(1+.28*np.sin(x*.11)+.15*np.sin(x*.37))*min(1,(C[-1][0]-x)/60+.45);d.ellipse((x*K-q,y*K-q,x*K+q,y*K+q),fill=255)
    return m.resize((W,H),Image.LANCZOS)
def put(base,col,m):l=Image.new('RGBA',(W,H),col+(0,));l.putalpha(m);base.alpha_composite(l)
GUM=(86,140,18);GUM2=(48,84,8);INK=(6,4,3)
def band(base,C,dy):                                     # 歯ぐき
    P=C[1:] if dy>0 else C;f=lambda e:P+[(x,y+(dy+e)*min(1,(415-x)/150)) for x,y in P[::-1]]
    s=np.sign(dy);put(base,INK,mask(lambda d:d.polygon(sc(f(4*s)),fill=255)));put(base,GUM2,mask(lambda d:d.polygon(sc(f(0)),fill=255)));put(base,GUM,mask(lambda d:d.polygon(sc(f(-dy*.45)),fill=255)))
def tooth(base,C,x,ln,w,s,lean=0,dark=0):                # 牙。s=1 下向き -1 上向き
    ln*=1.25;w*=1.3;y=at(C,x)-3*s;sl=(at(C,x+4)-at(C,x-4))/8;R=lambda dx,dy:(x+dx+lean*dy/ln,y+sl*dx*(1-dy/ln)+dy*s)
    side=lambda q,e:[R(q*(w/2+e)*(1-t)**.8,t*(ln+e*2.2)) for t in np.linspace(0,1,12)]
    put(base,INK,mask(lambda d:d.polygon(sc(side(-1,3.4)+side(1,3.4)[::-1]),fill=255)))
    m=side(-1,0)+side(1,0)[::-1];put(base,(150,20,14) if dark else (196,24,14),mask(lambda d:d.polygon(sc(m),fill=255)))
    mid=[R(w*.12*(1-t),t*ln) for t in np.linspace(0,1,12)];put(base,(208,34,20) if dark else (252,26,10),mask(lambda d:d.polygon(sc(side(-1,0)+mid[::-1]),fill=255)))
    put(base,(255,196,176),mask(lambda d:d.line(sc([R(-w*.27*(1-t),t*ln) for t in np.linspace(.12,.55,6)]),fill=230,width=int(2.2*K),joint='curve')))
# --- 上あごと体
u=Image.new('RGBA',(W,H));band(u,U,13)
for i,(x,l,w) in enumerate([(34,44,19),(63,56,22),(96,36,17),(130,52,21),(163,34,16),(196,46,19),(229,34,16),(260,40,17),(292,27,14),(320,20,12)]):tooth(u,U,x,l,w,1,-3,i%3==2)
near=(yy<Uy+2)&(yy>Uy-24)&(xx>28)&(xx<425)&(a[...,3]>200);bad=grow(near&odd,5)&(yy<Uy+3)&(xx>30)&(xx<418)
h=heal(a,bad,skin&(yy<Uy));top=Image.fromarray(h.clip(0,255).astype('uint8'))
cut=mask(lambda d:d.polygon(sc([(-5,-5),(W+5,-5),(W+5,H+5),(396,H+5),(396,316),(428,300),(428,213)]+U[::-1]+[(-5,282)]),fill=255))
top.putalpha(ImageChops.multiply(top.getchannel('A'),cut));u.alpha_composite(top);put(u,INK,line(U,3.1))
# --- 下あご。前のひれの後ろにかくれていた底も描く
l=Image.new('RGBA',(W,H));band(l,L,-11)
for i,(x,n,w) in enumerate([(48,46,19),(80,34,17),(113,50,21),(147,32,16),(180,42,18),(213,28,15),(245,34,16),(277,24,13),(305,18,11)]):tooth(l,L,x,n,w,-1,-2,i%3==1)
T=[(96,281),(108,262),(128,250),(155,243),(190,238),(230,229),(275,221),(330,214),(385,213),(385,220),(300,238),(200,256),(110,284)]   # 舌
put(l,INK,mask(lambda d:(d.polygon(sc(T),fill=255),d.line(sc(T+T[:1]),fill=255,width=7*K,joint='curve'))));put(l,(122,26,40),mask(lambda d:d.polygon(sc(T),fill=255)));put(l,(182,52,58),mask(lambda d:d.line(sc([(112,266),(130,255),(157,248),(192,243),(232,234),(277,226)]),fill=255,width=5*K,joint='curve')))
fin=[(227,281),(226,300),(228,318),(236,334),(250,350),(275,362),(310,370),(345,374),(380,378),(389,374),(388,345),(380,322),(368,306),(350,293),(335,281),(312,268),(292,258),(262,252),(238,256)]
fm=mask(lambda d:d.polygon(sc(fin),fill=255));infin=np.array(fm)>8
bot=lambda x:np.where(x<206,H,np.interp(x,[206,226,372,450,470],[311,306,307,292,288]));infin=grow(infin,9)&(xx>214);bad=(infin|((xx>212)&(xx<232)&(yy>274)))&(yy<bot(xx)+1)&(yy>Ly);near=(yy>Ly-2)&(yy<Ly+22)&(xx>40)&(xx<425)
bad|=grow(near&odd,5)&(yy>Ly-3)&(xx>42)&(xx<418)
h=heal(a,bad,skin&(yy>Ly)&~infin)
sh=((yy-262)/44).clip(0,1)*((xx-205)/40).clip(0,1)*bad*infin;h[...,:3]*=(1-.5*sh*(.88+.12*np.sin(yy*.9+xx*.05)))[...,None]   # 底の影
h[yy>=bot(xx)+1,3]=0
low=Image.fromarray(h.clip(0,255).astype('uint8'));fade=np.array(mask(lambda d:d.polygon(sc(L+[(470,213),(470,H),(-5,H),(-5,308)]),fill=255))).astype(float)*((470-xx)/40).clip(0,1)
low.putalpha(ImageChops.multiply(low.getchannel('A'),Image.fromarray(fade.clip(0,255).astype('uint8'))));l.alpha_composite(low);put(l,INK,line([(210,308),(226,306),(300,306),(374,307),(412,299),(440,293)],4));put(l,INK,line(L,2.9))
# --- 前のひれ(上のふちは、体になじませる)
f=im.copy();k=np.array(fm).astype(float)*np.maximum(((yy-252)/22).clip(0,1),0);k=k*np.where((yy<285)&(xx<240),((yy-268)/14).clip(0,1),1);f.putalpha(ImageChops.multiply(im.getchannel('A'),Image.fromarray(k.clip(0,255).astype('uint8'))))
# --- のど(横=口先→奥、縦=上くちびる→下くちびる)
tw,th=512,256;ty,tx=np.mgrid[0:th,0:tw]/np.array([th,tw])[:,None,None];v=np.abs(ty-.5)*2;e=.6-.42*v**2.2;s=((tx-e)/(1-e)).clip(0,1)
wob=.5+.5*np.sin(ty*46+np.sin(tx*9)*1.4);t=np.zeros((th,tw,4));t[...,0]=(150-138*s**.6)*(.8+.2*wob);t[...,1]=(26-22*s**.6)*(.7+.3*wob);t[...,2]=(26-20*s**.6);edge=tx-e<.022;t[edge,:3]=INK;t[...,3]=((tx-e)*tw/2).clip(0,1)*255
t=Image.fromarray(t.clip(0,255).astype('uint8'))
out={'KECHA':'kecharaga'}
for n,q in dict(u=u,l=l,f=f,t=t).items():q.save(I+f'bite_{n}.webp',quality=90,method=6);out['BITE_'+n.upper()]='bite_'+n
open(D+'/img.js','w').write('// img/*.webp を文字にした物(parts.py が作る)。ページの中で絵を曲げるのに要る\n'+''.join(f"const {k}='data:image/webp;base64,{base64.b64encode(open(I+v+'.webp','rb').read()).decode()}';\n" for k,v in out.items()))
print({v:os.path.getsize(I+v+'.webp') for v in out.values()})
if os.environ.get('CHK'):
    q=Image.new('RGBA',(W*2,H*2),(60,140,150,255))
    for i,p in enumerate([u,l,f]):q.alpha_composite(p,((i%2)*W,(i//2)*H))
    q.alpha_composite(t,(W+100,H+60));q.crop((0,0,W*2,H*2)).save(os.environ['CHK'])
