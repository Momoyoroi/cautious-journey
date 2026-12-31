# 説明の左右と、下がとがった形に、絵の下と同じ金のふちを付ける。色は全部、元の絵から取る
# 使い方: python3 rail.py clean0.webp clean.png → clean.webp に変えて make.js へ(clean0.webp=ふちを付ける前)
import sys,numpy as np
from PIL import Image
from scipy.ndimage import map_coordinates as mc,gaussian_filter as gf
I=np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(float);H,Wd,_=I.shape
HW=17;C=534;XL,XR=175,893;YC,YT=1172,1269;Y0=676          # ふちの半分の太さ・中心の線
S=3;yy,xx=np.mgrid[660*S:H*S,130*S:940*S];yy=(yy+.5)/S-.5;xx=(xx+.5)/S-.5
smp=lambda y,x:np.stack([mc(I[...,k],[y,x],order=1,mode='nearest') for k in range(3)],-1)
top=lambda x:693-17*((x-C)/362)**2                        # 元のふちの上の線
P=[(XL,Y0-40),(XL,YC),(C,YT),(XR,YC),(XR,Y0-40)]
# 内側が正の距離。凸な形なので、辺ごとの距離の最小でよい(角は斜めに合わさる)
D=None;A=None;s0=0
for (x0,y0),(x1,y1) in zip(P,P[1:]):
    L=np.hypot(x1-x0,y1-y0);ux,uy=(x1-x0)/L,(y1-y0)/L
    d=(xx-x0)*uy-(yy-y0)*ux;a=s0+(xx-x0)*ux+(yy-y0)*uy;s0+=L
    if D is None:D,A=d,a
    else:m=d<D;D=np.where(m,d,D);A=np.where(m,a,A)
base=smp(yy,xx)
# 下の地: 内側は黒い板を、外側は緑の枠を、のばす
r=np.mod(np.abs(yy-1244),40);r=np.where(r>20,40-r,r)
green=smp(np.where(yy<1244,1244+r,yy),np.clip(xx,175,890))
prof=np.stack([np.interp(-D-HW,np.arange(0,21),I[1221:1242,380:680].mean(1)[:,k]) for k in range(3)],-1)-I[1242:1250,380:680].mean((0,1))
gn=green+prof*np.clip((1278-yy)/6,0,1)[...,None]
panel=smp(np.where(yy>1208,2416-yy,yy),np.clip(xx,172,896))
o=base.copy();z=(yy>YC-6)&(xx>156.5)&(xx<911.5)
fl=z&(D<0)&(yy<1279)&(xx>157)&(xx<911);o[fl]=gn[fl]
pa=(D>=0)&(yy>700);keep=(yy<1206)&(xx>168)&(xx<900);o[pa&~keep]=panel[pa&~keep]
# ふちの影
R=((np.abs(D)<=HW)&(yy>Y0)).astype(float);sh=gf(np.roll(R,5*S,0),4*S)*.42*(1-R);o*=(1-sh*np.clip((yy-690)/60,0,1)*((yy>top(xx)+36)|(xx<163)|(xx>906)))[...,None]
# ふち本体: 元のふちをまっすぐにのばして、線に沿って貼る。明るい側は内側
t=np.mod(A-s0/2,1400);t=np.where(t>700,1400-t,t);sx=184+t
rail=smp(top(sx)+(HW-D)*(33/(2*HW)),sx)
m=np.abs(D)<=HW
vis=m&(yy>top(np.clip(xx,163,906))+4)&~((xx>=163)&(xx<=906)&(yy<top(xx)+36))
o[vis]=rail[vis]
# 絵の下のふちが落とす影を、左右のふちの上の端にも
k=np.clip(1-(yy-top(xx)-36)/16,0,1)*.6;o[vis]*=(1-k[vis])[:,None]
tab=(xx>903.5)&(yy<748)&(yy<731+(xx-904)*1.0);o[tab]=base[tab]
h,w=o.shape[:2];o=o.reshape(h//S,S,w//S,S,3).mean((1,3));u=I.copy();same=np.zeros(1)
u[660:H,130:940]=o;q=(np.indices((H,Wd))[0]<676);u[q]=I[q]
Image.fromarray(np.clip(u+.5,0,255).astype('uint8')).save(sys.argv[2])
