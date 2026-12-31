# 小さいカード用の「名前・コスト・絵だけ」の枠を作り、CSSごと入れる(説明の板を無くし、絵の窓を下のとがった所まで広げる)
#   python3 pic.py 入れるHTML [CSSの場所…]     CSSの場所=ほかの小さいカードにも付ける時に足す(例 '.dkS .cL')
#   元の絵は、HTMLの /*FRAME*/ の --qw。put.py を使った後は、これももう一度使う
import sys,io,re,base64,numpy as np
from PIL import Image
H=sys.argv[1];s=open(H,encoding='utf8').read();n=0;out=[]
RY,CX,XL,XR,SL=372,259.5,72,447,.269   # 絵の窓の下のほうの行 / とがった所の横の真ん中 / とがった線をそのまま使う左右の端 / 線の傾き
def pic(b):
    a=np.asarray(Image.open(io.BytesIO(b)).convert('RGBA')).astype(float);o=a.copy();h=a.shape[0];ys=np.arange(h)
    for x in range(46,474):
        q=min(max(x,XL),XR);dy=SL*abs(x-q);e=679-SL*abs(x-CX)-3          # e=とがった線の上の端
        src=np.clip(ys+dy,0,h-1);i=src.astype(int);f=(src-i)[:,None];col=a[i,q]*(1-f)+a[np.minimum(i+1,h-1),q]*f
        k=np.clip(ys-e+.5,0,1)[:,None] ;up=np.repeat(a[RY:RY+1,x],h,0)
        lo=np.where((ys>e+22)[:,None],a[:,x],col)
        m=lo.copy();ua,la=up[:,3:]/255*(1-k),lo[:,3:]/255*k;A=ua+la;m[:,:3]=(up[:,:3]*ua+lo[:,:3]*la)/np.maximum(A,1e-6);m[:,3:]=A*255
        o[RY:,x]=m[RY:]
    p=o.copy();p[...,:3]*=p[...,3:]/255;W=300;hh=round(h*W/a.shape[1]);im=[np.asarray(Image.fromarray(p[...,k].astype('float32')).resize((W,hh),Image.LANCZOS)) for k in range(4)]
    A=np.clip(im[3],0,255);r=np.dstack([np.clip(im[k]*255/np.maximum(A,1),0,255) for k in range(3)]+[A]);w=io.BytesIO();Image.fromarray((r+.5).astype('uint8')).save(w,'webp',quality=86,alpha_quality=90,method=6);return w.getvalue()
fr=s[s.index('/*FRAME*/'):s.index('/*FRAME-END*/')]
for c,b in re.findall(r'\.(c\w+)\{--qw:url\(data:image/webp;base64,([^)]*)\)',fr):
    d=pic(base64.b64decode(b));n+=len(d);out.append('.%s{--qf:url(data:image/webp;base64,%s)}'%(c,base64.b64encode(d).decode()))
sel=['body:not(.stO) .hand .cF:not(.big)','.ivC .ivM']+sys.argv[2:]
P=':is(%s)'%','.join(sel)
css='\n'.join(out)+'\n'+'''/* 小さいカード: 名前・コスト・絵だけ */
P .cn::before{left:calc(var(--u)*-3.949);top:calc(var(--u)*-3.949);width:calc(var(--u)*107.898);height:calc(var(--u)*148.665);background-image:var(--qf)}
P .cdbx,P .cdar::before,P .cdar::after{display:none}
P .cdar{flex:1;height:auto}P .art{inset:0 4% calc(var(--u)*4.5) 4%;--ms:calc(var(--u)*46);padding-bottom:calc(var(--u)*8)}
body:not(.stO) .hand .cF:not(.big) .art{--ms:calc(var(--u)*40);padding-bottom:calc(var(--u)*40)}   /* ストックは下が「ストック 2/2」の札で隠れるので、絵を上へ */
P .cn{font-weight:600;padding:calc(var(--u)*2) calc(var(--u)*7) calc(var(--u)*1) calc(var(--u)*22);font-size:min(calc(var(--u)*12.5),calc(var(--u)*70/var(--n)))}
P .co{min-width:calc(var(--u)*27);height:calc(var(--u)*27);font-size:calc(var(--u)*18)}P .co.al{font-size:calc(var(--u)*11)}
'''.replace('P ',P+' ').replace('P{',P+'{')
A,B='/*PIC*/','/*PIC-END*/'
if A in s:i,j=s.index(A),s.index(B)+len(B);s=s[:i]+s[j:].lstrip('\n')
k=s.index('</style>',s.index('/*FRAME-END*/'));s=s[:k]+A+'\n'+css+B+'\n'+s[k:]
open(H,'w',encoding='utf8').write(s);print(n//1024,'KB')
