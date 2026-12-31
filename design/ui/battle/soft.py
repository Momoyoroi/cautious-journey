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
O['gN']=paint(60,60,G,'#3b4046',seed=3);O['gY']=paint(60,60,G,'#8a1d23',lite='#c23b34',seed=4);O['gD']=paint(60,60,G,'#282b2f',fr=FR*.5,seed=3,glow=.25)
O['pN']=paint(60,60,P,'#30343a',seed=5,fw=2.2,fr=FR*.86);O['pP']=paint(60,60,P,'#4a2c78',lite='#6f48a8',seed=6,fw=2.2,fr=FR*.86);O['pR']=paint(60,60,P,'#8a1f1f',lite='#bb3d30',seed=7,fw=2.2,fr=FR*.86)
O['te']=paint(116,52,[(3,3),(90,3),(112,26),(90,49),(3,49)],'#861a21',lite='#c43c33',fw=3,seed=11,rim=.68,glow=.55)
O['sf']=paint(74,74,(3,3,71,71),'#3b4147',fw=3,seed=12,glow=.5,lite='#626b73');O['sfO']=paint(74,74,(3,3,71,71),'#96202a',fw=3,seed=12,glow=.75,lite='#e8573f')
sh=[(20,2),(37,7.5)]+[(37-t*17*t*.0-(1-np.cos(a))*17,20+np.sin(a)*19.5) for a in np.linspace(0,np.pi/2,14) for t in[1]]+[(3+(1-np.cos(a))*17,20+np.sin(a)*19.5) for a in np.linspace(np.pi/2,0,14)]+[(3,7.5)]
sw=[(18.5,1.5),(27.5,1.5),(27.5,6),(43,4.5),(43,13),(37,13),(37,27),(23,43),(9,27),(9,13),(3,13),(3,4.5),(18.5,6)]
for k,b,l,f in(('shd','#55339a','#8560cf',FR),('shd0','#2c3035',None,FR*.6)):O[k]=paint(40,42,sh,b,lite=l,fw=2.8,fr=f,seed=13,glow=.6)
for k,b,l,f in(('atk','#a8241f','#de5540',FR),('atk0','#2c3035',None,FR*.6)):O[k]=paint(46,45,sw,b,lite=l,fw=2.4,fr=f,seed=14,glow=.6,rim=.5)
# スタミナ: 光っている所だけに重ねる塗り(st1)と、空の所(st0)。枠は JS が角の数に合わせて描く
for k,b,l,g in(('st1','#cc6204','#ff9f1e',.7),('st0','#15181b','#2b3036',.4)):O[k]=paint(60,60,(-1,-1,61,61),b,lite=l,fw=0,seed=15,glow=g,rim=.72,mot=.13)
o=[];n=0
for k,im in O.items():
    b=io.BytesIO();im.save(b,'webp',quality=88,method=6);n+=len(b.getvalue());o.append('--%s:url(data:image/webp;base64,%s)'%(k if k[0] in 'gp' else 's_'+k,base64.b64encode(b.getvalue()).decode()))
if len(sys.argv)>1:[im.save(sys.argv[1]+'/'+k+'.png') for k,im in O.items()]
H=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../index3.html');s=open(H,encoding='utf8').read()
if '/*SOFT*/' in s:i,j=s.index('/*SOFT*/')+8,s.index('/*SOFT-END*/');s=s[:i]+'\n:root{'+';\n'.join(o)+'}\n'+s[j:];open(H,'w',encoding='utf8').write(s)
print(n//1024,'KB')
