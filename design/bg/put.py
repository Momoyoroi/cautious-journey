# 画面の背景の絵を index3.html に入れる: python3 design/bg/put.py     このフォルダの「画面の名前.webp」が、その画面の背景になる(home=ホーム)
# 元の絵から作る: python3 design/bg/put.py 画面の名前 元の絵     絵は変えず、入れ物だけ webp にする
import sys,os,glob,base64
D=os.path.dirname(os.path.abspath(__file__));H=os.path.join(D,'../../index3.html')
if len(sys.argv)>2:
    from PIL import Image
    Image.open(sys.argv[2]).convert('RGB').save(os.path.join(D,sys.argv[1]+'.webp'),'webp',quality=82,method=6)
s=open(H,encoding='utf8').read();a,b='/*BG*/','/*BG-END*/';i,j=s.index(a)+len(a),s.index(b)
s=s[:i]+'\n'+''.join("ART['bg:%s']='data:image/webp;base64,%s';\n"%(os.path.basename(f)[:-5],base64.b64encode(open(f,'rb').read()).decode()) for f in sorted(glob.glob(D+'/*.webp')))+s[j:]
open(H,'w',encoding='utf8').write(s);print([os.path.basename(f) for f in glob.glob(D+'/*.webp')])
