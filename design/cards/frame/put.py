# 枠の部品を切り出して、index3.html の /*FRAME*/〜/*FRAME-END*/ に入れる: python3 put.py 描いた場所 太い線で描いた場所(thick)
#   w=つなぎ目の無い1枚の絵(場・ストック用。傾けてもふちがなめらかなように、まわりに透明な余白 M がある)
#   h=名前の板(上) s=絵の横(のばす) r=絵の下のふち p=説明の板(のばす) v=下のとがった所 / co=コスト nu=右上の数字
import sys,io,base64,os,numpy as np;from trim import ed
from PIL import Image,ImageDraw
D=sys.argv[1]+'/';H=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../index3.html')
X0,X1,Y0=105,966,72;w=X1-X0;U=620
m=Image.new('L',(1060*4,1350*4));ImageDraw.Draw(m).rounded_rectangle((X0*4,Y0*4,X1*4,1284*4),radius=200,fill=255);m=np.asarray(m.resize((1060,1350),Image.BOX),float)/255
m[1262:1287,515:554]=1;n=0
def enc(a,W,h,q=86):
    global n
    a=a.astype(float);al=a[...,3:]/255;p=np.dstack([a[...,:3]*al,a[...,3]]);im=[np.asarray(Image.fromarray(p[...,k].astype('float32')).resize((W,h),Image.LANCZOS)) for k in range(4)];A=np.clip(im[3],0,255);o=np.dstack([np.clip(im[k]*255/np.maximum(A,1),0,255) for k in range(3)]+[A])
    b=io.BytesIO();Image.fromarray((o+.5).astype('uint8')).save(b,'webp',quality=q,alpha_quality=90,method=6);n+=len(b.getvalue());return 'url(data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()+')'
def rd(D,c):   # 枠の外の影を消した、1枚の絵
    a=np.asarray(Image.open(D+'a_%s.png'%c)).astype(float).copy();b=np.asarray(Image.open(D+'c_%s.png'%c)).astype(float);q=a[...,3]>253;a[q,:3]=b[q]
    a[1262:1287,515:554,:3]=b[1262:1287,515:554];a[...,3]*=m;a[1262:1287,515:554,3]=np.where(np.abs(b[1262:1287,515:554]-[17,49,60]).max(-1)>40,255,a[1262:1287,515:554,3]);return ed(a)
M=34;out=[]
for cls,c in(('cOff','blue'),('cDef','purple'),('cPas','orange'),('cAbi','green'),('cJam','gray')):
    a=rd(D,c);g=rd(sys.argv[2]+'/',c)[Y0-M:1284+M,X0-M:X1+M]
    f=lambda y0,y1:a[y0:y1,X0:X1];k=U/w
    s=np.repeat(f(400,520).mean(0,keepdims=True),8,0)
    out.append('.%s{--qw:%s;--qh:%s;--qs:%s;--qr:%s;--qp:%s;--qv:%s}'%(cls,enc(g,round(g.shape[1]*.56),round(g.shape[0]*.56),84),enc(f(72,335),U,round(263*k)),enc(s,U,8,92),enc(f(691,779),U,round(88*k)),enc(f(818,1150),U,round(332*k),74),enc(f(1150,1287),U,round(137*k))))
def bd(k):
    a=np.asarray(Image.open(D+k+'.png'));R=98 if k[:2]=='co' else 71;o=11*2;h=2*(2*R+6);wd=a.shape[1]-40*2+6;return a[o:o+h,o:o+wd]
B={}
for k in('co_orange','co_red','co_green','co_gray','nu_red','nu_blue'):a=np.pad(bd(k),((9,9),(9,9),(0,0)));h=124;B[k]=enc(a,round(a.shape[1]*h/a.shape[0]),h)
out.append(':root{'+';'.join('--%s:%s'%(k.replace('_','-'),v) for k,v in B.items())+'}')
s=open(H,encoding='utf8').read();i,j=s.index('/*FRAME*/')+9,s.index('/*FRAME-END*/');s=s[:i]+'\n'+'\n'.join(out)+'\n'+s[j:];open(H,'w',encoding='utf8').write(s);print(n//1024,'KB')
