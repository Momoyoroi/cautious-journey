# 枠を1色ぶん描く: python3 render.py 色 出す場所 [thick]   thick=場の小さいカード用(金の線を太く)
#   色=blue purple orange green gray / badge
# r.py・v.py=見本「大いなる災禍」の枠を描いたコード(ユーザーがOKを出した物)。rail.py=説明の金の囲み
import sys,os;a,out=sys.argv[1:3];TH='thick' in sys.argv;sys.argv=['x'];os.chdir(os.path.dirname(os.path.abspath(__file__)))
if TH:   # 線の太さだけを変えて読み込む
    import types
    def ld(n,P):
        t=open(n+'.py',encoding='utf8').read()
        for x,y in P:assert t.count(x)==1,(n,x);t=t.replace(x,y)
        m=types.ModuleType(n);m.__file__=n+'.py';sys.modules[n]=m;exec(compile(t,n+'.py','exec'),m.__dict__)
    ld('r',[("d=DO;w=5.0;","d=DO;w=10.0;"),("w=6.0;d=a;","w=9.0;d=a;")])
    ld('v',[("ring(cv,d,6,GOLD,seed=21);cv.put(metal(normal(gf(torus(np.clip(d-13,0,2.6),2.6),.6)),GOLD,noise(d.shape,14*S,5),.05),aa(d,13)*(1-aa(d,15.4))*.92)","ring(cv,d,9.5,GOLD,seed=21)")])
import r,numpy as np,subprocess
from PIL import Image
r.ARC[:]=[7,11];r.GEM=False;r.silver=lambda *a,**k:None;r.text=lambda s,f,z,x,y,an,w,h,t=0:np.zeros((h*r.S,w*r.S),np.float32)
class F:   # 字は描かないので、書体は要らない
    def getlength(s,t):return 560*len(t)
r.ImageFont.truetype=lambda *a,**k:F()
if a=='badge':
    for k in('orange','red','green','gray'):r.badge('0',k)[0].save(out+'/co_%s.png'%k)
    for k in('red','blue'):r.badge('00',k,R=71,tip='r')[0].save(out+'/nu_%s.png'%k)
else:
    import v;v.r.ARC[:]=[7,11]
    cv=r.frame(a,'b');v.V['8'][0](cv,a);im=cv.img();p=30*r.S;f=Image.new('RGBA',(im.width+2*p,im.height+2*p));f.paste(im,(p,p));f=f.resize((f.width//r.S,f.height//r.S),Image.LANCZOS)
    g=Image.new('RGBA',(1060,1350));g.paste(f,(DX:=20,0));g.save(out+'/a_%s.png'%a);b=Image.new('RGBA',g.size,(17,49,60,255));b.alpha_composite(g);b.convert('RGB').save(out+'/b_%s.png'%a)
    subprocess.check_call([sys.executable,'rail.py',out+'/b_%s.png'%a,out+'/c_%s.png'%a])
