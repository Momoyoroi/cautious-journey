# 小さいカード用の「名前・コスト・絵だけ」の枠を作り、CSSごと入れる。絵の窓は、ふつうのカードと同じ大きさ・同じ形のまま。説明の板の分だけ短くなるので、正方形に近い
#   python3 pic.py 入れるHTML [CSSの場所…]     CSSの場所=ほかの小さいカードにも付ける時に足す(例 '.dgS .cL' '.gcr .cL')
#   元の絵は、HTMLの /*FRAME*/ の --qw。put.py を使った後は、これももう一度使う
import sys,io,re,base64,numpy as np
from PIL import Image
H=sys.argv[1];s=open(H,encoding='utf8').read();n=0;out=[]
WB,BT,BB=381,662,717   # 絵の窓の下の端 / 元の絵で、下の角を切り出す上と下の端(BBは余白まで)
UP=165                 # 名札の帯の先の飾りを、上へずらす量
BH=34                  # 窓の下の端から、カードの下の端まで
def pic(b):
    a=np.asarray(Image.open(io.BytesIO(b)).convert('RGBA')).astype(float)
    lo=a[BT:BB].copy();mid=np.repeat(a[BT:BB,54:60].mean(1,keepdims=True),520,1);lo[:,52:468]=mid[:,52:468]      # 下のふち: とがった線を消して、左右の角だけ残す
    top=WB+BH-(697-BT);o=np.concatenate([a[:top],lo],0);h=o.shape[0]
    side=a[530:540].mean(0)                                                                                       # 帯が終わった後の、右の枠の断面
    o[480-UP:524-UP,472:]=a[480:524,472:];o[524-UP:top,472:]=side[472:];o[480-UP:top,464:472]=a[370,464:472]
    rim=a[300:310,44:54].mean(0)                                                                                  # 窓の左のふちの断面(外→内)。これを下の辺にも使う
    for i in range(10):
        y=WB+5-i;x0,x1=44+i,475-i;o[y,x0:x1]=rim[i]
    p=o.copy();p[...,:3]*=p[...,3:]/255;W=300;hh=round(h*W/520);im=[np.asarray(Image.fromarray(p[...,k].astype('float32')).resize((W,hh),Image.LANCZOS)) for k in range(4)]
    A=np.clip(im[3],0,255);r=np.dstack([np.clip(im[k]*255/np.maximum(A,1),0,255) for k in range(3)]+[A]);w=io.BytesIO();Image.fromarray((r+.5).astype('uint8')).save(w,'webp',quality=86,alpha_quality=90,method=6);return w.getvalue(),h
fr=s[s.index('/*FRAME*/'):s.index('/*FRAME-END*/')]
for c,b in re.findall(r'\.(c\w+)\{--qw:url\(data:image/webp;base64,([^)]*)\)',fr):
    d,h=pic(base64.b64decode(b));n+=len(d);out.append('.%s{--qf:url(data:image/webp;base64,%s)}'%(c,base64.b64encode(d).decode()))
K=107.898/520;CH=round((WB+BH)*K-3.949,2)   # CH=カードの高さ(幅の%)
P=':is(%s)'%','.join(['body:not(.stO) .hand .cF:not(.big)','.ivC .ivM']+sys.argv[2:])
css='\n'.join(out)+'\n'+('''/* 小さいカード: 名前・コスト・絵だけ。絵の大きさは、ふつうのカードと同じ(幅の66%) */
P{aspect-ratio:100/CH}body:not(.stO) .btl .hand .cF:not(.big){--cx:76px;--cy:calc(76px*CH/100)}.ivA .c.cL.ivM{width:min(100%,68px);height:auto;aspect-ratio:100/CH}
P .cn::before{left:calc(var(--u)*-3.949);top:calc(var(--u)*-3.949);width:calc(var(--u)*107.898);height:calc(var(--u)*QH);background-image:var(--qf)}
P .cdbx,P .cdar::before,P .cdar::after{display:none}P .cdar{height:calc(var(--u)*66)}
P .cn{font-weight:600;padding:calc(var(--u)*2) calc(var(--u)*7) calc(var(--u)*1) calc(var(--u)*22);font-size:min(calc(var(--u)*12.5),calc(var(--u)*70/var(--n)))}
P .co{min-width:calc(var(--u)*27);height:calc(var(--u)*27);font-size:calc(var(--u)*18)}P .co.al{font-size:calc(var(--u)*11)}
''').replace('QH',str(round(h*K,3))).replace('CH',str(CH)).replace('P ',P+' ').replace('P{',P+'{')
A,B='/*PIC*/','/*PIC-END*/'
if A in s:i,j=s.index(A),s.index(B)+len(B);s=s[:i]+s[j:].lstrip('\n')
k=s.index('</style>',s.index('/*FRAME-END*/'));s=s[:k]+A+'\n'+css+B+'\n'+s[k:]
open(H,'w',encoding='utf8').write(s);print(n//1024,'KB',CH)
