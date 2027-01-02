# 敵のバリアの盾: bar.png(ユーザーの絵)の形のまま灰色にして、ほかのマークと同じ縁(明るい細い線+外の黒)を付ける → ebar.webp / 使い方: python3 design/icons/foe.py
from PIL import Image, ImageFilter, ImageOps
import os
D=os.path.dirname(os.path.abspath(__file__))
i=Image.open(D+'/bar.png').convert('RGBA');P=64
b=Image.new('RGBA',(i.width+P*2,i.height+P*2));b.paste(i,(P,P));a=b.getchannel('A').point(lambda v:255 if v>110 else 0)
g=ImageOps.grayscale(b.convert('RGB'))
g=g.point(lambda v:int(min(255,88+max(0,v-62)*1.02)))           # 左は暗い灰、右は明るい灰、つやは白っぽく
grow=lambda m,n:m.filter(ImageFilter.GaussianBlur(n/2)).point(lambda v:255 if v>6 else 0).filter(ImageFilter.GaussianBlur(1.5))
o=Image.new('RGBA',b.size)
for m,c in ((grow(a,44),(5,7,11)),(grow(a,24),(224,232,240))):o.paste(Image.new('RGBA',b.size,c+(255,)),(0,0),m)
t=lambda v:(int(v*.95),v,min(255,int(v*1.06)))
r=Image.merge('RGB',(g.point(lambda v:t(v)[0]),g,g.point(lambda v:t(v)[2])))
o.paste(r,(0,0),a);o=o.crop(o.getbbox());o.thumbnail((140,140),Image.LANCZOS);o.save(D+'/ebar.webp',quality=88,method=6);print(o.size,os.path.getsize(D+'/ebar.webp'))
