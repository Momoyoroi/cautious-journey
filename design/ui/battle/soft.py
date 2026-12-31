# 戦闘のボタン・板・盾・剣・スタミナの中身を塗って、index3.html の /*SOFT*/〜/*SOFT-END*/ に入れる: python3 soft.py [見本を出す場所]
#   決まり(ユーザーの指定): 形は5秒で描き写せるくらい単純に。飾りは足さない。安く見える原因は「ベタ塗り」と「線のかたさ」なので、
#   ①枠は1色だけ。辺の向きで明るさを変える ②中は、ふちを暗く・まん中をぼんやり明るく(乗算)＋大きくやわらかい色ムラ ③境目と外の黒は少しぼかす
import numpy as np,io,base64,os,sys
from PIL import Image,ImageDraw
from scipy.ndimage import distance_transform_edt as edt,gaussian_filter as gf
K=3;Q=3;F=K*Q   # K=画面の何倍で出すか / Q=描く時の細かさ
hx=lambda h:np.array([int(h[i:i+2],16) for i in(1,3,5)],float)/255
FR=hx('#a8906a');L=np.array([-.55,-.83])
def noise(sh,sy,sx,seed):n=gf(np.random.default_rng(seed).normal(size=sh),(sy*F,sx*F),mode='wrap');return n/n.std()
def paint(w,h,pts,base,fw=2.6,fr=FR,rim=.62,glow=.5,lite=None,seed=1,mot=.10,pad=0,op=1,cy=.5):
    W,H=int(w*F),int(h*F);im=Image.new('L',(W,H));g=ImageDraw.Draw(im)
    g.ellipse([v*F for v in pts],fill=255) if len(pts)==4 and not hasattr(pts[0],'__len__') else g.polygon([(x*F,y*F) for x,y in pts],fill=255)
    m=np.asarray(im)>127;d=edt(np.pad(m,1))[1:-1,1:-1]/F;y,x=np.mgrid[:H,:W]/F;c=hx(base);R=d.max()-fw
    gy,gx=np.gradient(gf(d,.35*F));n=np.stack([gx,gy],-1);n/=np.maximum(np.linalg.norm(n,axis=-1,keepdims=True),1e-6);t=-(n@L)   # 外向きの面が光を向くほど明るい
    t=-t;fc=fr*(.80+.42*(-t))[...,None]*(1+.05*noise((H,W),1.4,5,seed+9))[...,None]
    e=np.clip((d-fw)/max(R,1),0,1);mul=1-rim*np.exp(-e*4.2);a=.35;br=noise((H,W),1.6+R*.05,6+R*.35,seed)*np.cos(a)*.7+noise((H,W),R*.22,R*.30,seed+1)*.7
    xs=np.where(m.any(0))[0];ys=np.where(m.any(1))[0];cx,cY=(xs[0]+xs[-1])/2/F,(ys[0]+(ys[-1]-ys[0])*cy)/F;bw,bh=(xs[-1]-xs[0])/F/2,(ys[-1]-ys[0])/F/2
    gl=np.exp(-((x-cx)/bw/.62)**2-((y-cY)/bh/.62)**2);lt=hx(lite) if lite else np.clip(c*1.5+.05,0,1)
    ic=c+(lt-c)*(gl*glow)[...,None];ic=ic*(mul*(1+mot*br))[...,None];ic=np.clip(ic,0,1)
    f=np.clip((d-fw)*1.1+.5,0,1)[...,None];col=fc*(1-f)+ic*f;col*=(1-.55*np.exp(-((d-fw-.2)/.75)**2))[...,None]   # 枠と中の境目: やわらかい影
    col*=(1-.35*np.exp(-(d/.7)**2))[...,None];A=gf(m.astype(float),.22*F);A=np.where(d>fw,A*op,A)
    sh=np.clip(gf(np.roll(m.astype(float),int(.5*F),0),.9*F)*1.25,0,1)*.72;out=A+sh*(1-A);rgb=np.where(m[...,None],col,0);k=np.zeros_like(col)
    ii=edt(~m,return_distances=False,return_indices=True);rgb=np.where(m[...,None],col,col[ii[0],ii[1]]);rgb=rgb*(A/np.maximum(out,1e-5))[...,None]
    p=np.dstack([np.clip(rgb,0,1)*out[...,None],out]);p=np.stack([np.asarray(Image.fromarray(p[...,i].astype('float32')).resize((int(w*K),int(h*K)),Image.BOX)) for i in range(4)],-1);al=np.maximum(p[...,3:],1e-5)
    return Image.fromarray((np.clip(np.dstack([p[...,:3]/al,p[...,3]]),0,1)*255+.5).astype('uint8'),'RGBA')
O={}
G=[(2,2),(44,2),(58,16),(58,44),(44,58),(2,58)];P=[(11,2),(49,2),(58,11),(58,49),(49,58),(11,58),(2,49),(2,11)]
T=hx('#a8967a')   # 枠: 細い1本。くすんだ真ちゅう色(2026-12-31、ユーザーが送った見本の1枚目に合わせて細く・落ち着かせた)
o1=dict(fw=1.7,rim=.34,glow=.35,mot=.07)
O['gN']=paint(60,60,G,'#2e3134',fr=T,seed=3,**o1);O['gY']=paint(60,60,G,'#8e2a2c',lite='#a93a37',fr=T,seed=4,**o1);O['gD']=paint(60,60,G,'#26282a',fr=T*.5,seed=3,**o1)
O['pN']=paint(60,60,P,'#282b2d',fr=T,seed=5,**o1);O['pP']=paint(60,60,P,'#4a3570',lite='#5d4689',fr=T,seed=6,**o1);O['pR']=paint(60,60,P,'#8a2c2a',lite='#a53c36',fr=T,seed=7,**o1)
# ターン終了(見本の2枚目): 丸みのある赤いボタン。枠なし、ごく弱い明暗だけ / シャッフル(2枚目): 暗い丸に、細い灰色のふち
def rr(x0,y0,x1,y1,r):return [(cx+r*np.cos(a),cy+r*np.sin(a)) for cx,cy,s0 in((x1-r,y0+r,-90),(x1-r,y1-r,0),(x0+r,y1-r,90),(x0+r,y0+r,180)) for a in np.radians(np.linspace(s0,s0+90,16))]
O['te']=paint(116,52,rr(3,3,113,49,19),'#a12c30',lite='#b63a3a',fr=hx('#7d2023'),fw=1.2,seed=11,rim=.22,glow=.5,mot=.05)
c1=dict(fw=1.5,rim=.25,glow=.3,mot=.06,seed=12)
O['sf']=paint(74,74,(3,3,71,71),'#2b2e31',fr=hx('#6b6d6e'),**c1);O['sfO']=paint(74,74,(3,3,71,71),'#a12c30',lite='#bb403c',fr=hx('#8a4a44'),**c1)
sh=[(20,2),(37,7.5)]+[(20+17*np.cos(a),20+19.5*np.sin(a)) for a in np.linspace(0,np.pi,28)]+[(3,7.5)]
sw=[(22.5,1.5),(31.5,1.5),(31.5,5.5),(52,5.5),(52,12.5),(44,12.5),(44,26),(27,43.5),(10,26),(10,12.5),(2,12.5),(2,5.5),(22.5,5.5)]
m1=dict(fw=1.6,rim=.25,glow=.3,mot=.05)
for k,b,f in(('shd','#5b4694',T),('shd0','#34383b',T*.55)):O[k]=paint(40,42,sh,b,fr=f,seed=13,**m1)
for k,b,f in(('atk','#ab3a33',T),('atk0','#34383b',T*.55)):O[k]=paint(54,45,sw,b,fr=f,seed=14,**m1)
# スタミナ: 光っている所だけに重ねる塗り(st1)と、空の所(st0)。枠は JS が角の数に合わせて描く
for k,b,l,g in(('st1','#cc6204','#ff9f1e',.7),('st0','#15181b','#2b3036',.4)):O[k]=paint(60,60,(-1,-1,61,61),b,lite=l,fw=0,seed=15,glow=g,rim=.72,mot=.13)
o=[];n=0
for k,im in O.items():
    b=io.BytesIO();im.save(b,'webp',quality=88,method=6);n+=len(b.getvalue());o.append('--%s:url(data:image/webp;base64,%s)'%(k if k[0] in 'gp' else 's_'+k,base64.b64encode(b.getvalue()).decode()))
if len(sys.argv)>1:[im.save(sys.argv[1]+'/'+k+'.png') for k,im in O.items()]
H=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../index3.html');s=open(H,encoding='utf8').read()
if '/*SOFT*/' in s:i,j=s.index('/*SOFT*/')+8,s.index('/*SOFT-END*/');s=s[:i]+'\n:root{'+';\n'.join(o)+'}\n'+s[j:];open(H,'w',encoding='utf8').write(s)
print(n//1024,'KB')
