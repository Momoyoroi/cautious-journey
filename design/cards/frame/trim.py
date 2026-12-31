# 描いた枠を直す(2026-12-31、ユーザーの注文): put.py が使う
#  ①名札(名前の板)は変えずに、その上にはみ出していた土台を CUT だけ詰める。余った分は説明の板をのばし、縦横の比率は見本のまま
#  ②絵と説明の境目を、横の枠と同じ断面のまっすぐな線にする(前は、弓なりの太い線だった)
#    境目の高さは BY(2027-01-01、絵を縦に広げるため 690→768。変えたら put.py の切り出す場所と、index3.html の CDA も合わせる)
#  ③説明の板を、黒から暗い灰色にする
#  ④名札が右に沿って下りている帯を、説明の半ばまで(ARM だけ)のばす(2027-01-01)
import numpy as np
from PIL import Image,ImageDraw
CUT=51;X0,X1,Y0=105,966,72;L,R,W,BY=157,912,36,768;GR=(50,53,58);ARM=250
def ed(a):
    a=a.copy();top=[a[Y0+d,520:540].mean(0) for d in range(9)]          # top=外の線の断面
    pl=a[930:1010,L:L+W].mean(0);pr=a[930:1010,R-W+1:R+1].mean(0)[::-1]  # 横の枠の断面(外→内)
    a[641:BY,150:905]=a[640,150:905]                                    # 前の弓なりの線を消して、絵の窓にする
    for y in range(BY,BY+60):
        t=y-BY
        for x in range(L,905):
            e=min(x-L,R-x)
            if t<W:a[y,x]=(pl if x<534 else pr)[min(e,W-1)] if e<t else pl[t]
            elif e<W:a[y,x]=(pl if x<534 else pr)[e]
            else:a[y,x]=a[BY+100,x]
    m=Image.new('L',(1060,1350));ImageDraw.Draw(m).polygon([(L+W,BY+W),(R-W,BY+W),(R-W,1161),(533,1255),(L+W,1161)],fill=255);m=np.asarray(m,float)/255
    lum=a[...,:3].mean(-1);w=(m*np.clip((78-lum)/36,0,1))[...,None];det=(lum-lum[800:1050,300:750].mean())*.5
    a[...,:3]=a[...,:3]*(1-w)+(np.array(GR)+det[...,None])*w
    s=a[850:1100];n=np.asarray(Image.fromarray(np.clip(s,0,255).astype('uint8')).resize((1060,250+CUT),Image.BICUBIC)).astype(float)
    b=np.concatenate([a[:Y0]*0,a[Y0+CUT:850],n,a[1100:]],0);assert b.shape==a.shape
    for y in range(Y0,Y0+34):                                           # 詰めた後の、上の左右の角
        for x in list(range(X0,146))+list(range(X1-34,X1)):
            r=30 if x<500 else 20;u=x-X0 if x<500 else X1-1-x;v=y-Y0
            d=r-np.hypot(r-u-.5,r-v-.5) if u<r and v<r else min(u,v)
            if d<0:b[y,x,3]=0
            elif d<8 and (v<8 or u<r and v<r):b[y,x]=top[int(d)]
            if 0<=d<1:b[y,x,3]*=d
    c=b[639:714,904:966].copy();b[639:639+ARM,904:966]=b[600,904:966];b[639+ARM:714+ARM,904:966]=c
    return b
