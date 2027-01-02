# カードの枠の金を、ボタンや札の縁と同じくすんだ金にそろえる: python3 gold.py   (put.py の後に1回。2回かけても変わらない)
#   金の場所は、青いカード(コストは緑の印)で見分けて、同じ形のほかの色にも使う(オレンジのカードは、地の色が金に近いため)
import re,io,base64,os,numpy as np
from PIL import Image
H=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../index3.html')
UI=[(0,'#0d0b07'),(.10,'#2b2518'),(.24,'#5e543e'),(.40,'#796e54'),(.58,'#a69a7b'),(.78,'#d7cba8'),(1,'#fff6d8')]
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def ramp(t):
    x=[a for a,_ in UI];c=np.array([[int(h[i:i+2],16)/255 for i in (1,3,5)] for _,h in UI]);return np.stack([np.interp(t,x,c[:,i]) for i in range(3)],-1)
rd=lambda d:np.asarray(Image.open(io.BytesIO(base64.b64decode(d))).convert('RGBA'),float)/255
def enc(a,q):
    b=io.BytesIO();Image.fromarray((np.clip(a,0,1)*255+.5).astype('uint8')).save(b,'webp',quality=q,alpha_quality=90,method=6);return base64.b64encode(b.getvalue()).decode()
s=open(H,encoding='utf8').read();P=r'(%s:url\(data:image/webp;base64,)([^)]*)(\))'
def go(pre,keys,ref,names,q):
    global s
    for k in keys:
        a=rd(re.search((re.escape(pre%ref)+r'[^}]*?' if '%s' in pre and pre!='%s' else '')+P%('--'+k if pre!='%s' else '--'+ref),s,re.S).group(2));w=ss(.05,.17,a[...,0]-a[...,2])
        for c in names:
            rx=re.compile(('('+re.escape(pre%c)+r'[^}]*?)' if pre!='%s' else '()')+P%('--'+k if pre!='%s' else '--'+c),re.S);m=rx.search(s);b=rd(m.group(3));W=w if b.shape==a.shape else None;assert W is not None,(c,k,a.shape,b.shape)
            L=b[...,:3]@np.array([.35,.5,.15]);b[...,:3]=b[...,:3]*(1-W[...,None])+ramp(L)*W[...,None];s=s[:m.start()]+m.group(1)+m.group(2)+enc(b,q)+m.group(4)+s[m.end():]
go('.%s{',['qw','qh','qs','qr','qp','qv','qf'],'cOff',['cDef','cPas','cAbi','cJam','cOff'],86)
go('%s',[0],'co-green',['co-orange','co-red','co-gray','co-green'],86)
open(H,'w',encoding='utf8').write(s);print('ok',len(s))
