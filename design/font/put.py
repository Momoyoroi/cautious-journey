# ボタンの字の書体(Noto Serif JP 700。自由に使える OFL)を、使う字だけにしぼって index3.html に埋め込む
# 新しいボタンの言葉で、tools/ui3.js が「ボタンの書体に無い文字」と言ったら: btn.txt にその字を足して、これを走らせる
#   npm pack @expo-google-fonts/noto-serif-jp で書体をもらい、pip install fonttools brotli のあと
#   python3 design/font/put.py 書体のファイル(NotoSerifJP_700Bold.ttf)
import re,sys,io,base64,os
from fontTools import subset
from fontTools.ttLib import TTFont
D=os.path.dirname(os.path.abspath(__file__));H=os.path.join(D,'../../index3.html');T=os.path.join(D,'btn.txt')
f=TTFont(sys.argv[1]);cm=f.getBestCmap();ch=''.join(sorted(c for c in set(open(T,encoding='utf8').read()) if ord(c) in cm))
o=subset.Options();o.flavor='woff2';o.layout_features=[];o.hinting=False
z=subset.Subsetter(o);z.populate(unicodes=[ord(c) for c in ch]);z.subset(f);b=io.BytesIO();f.flavor='woff2';f.save(b)
s=open(H,encoding='utf8').read()
s,n=re.subn(r'(@font-face\{font-family:btF;[^}]*?base64,)[^)]*',lambda m:m.group(1)+base64.b64encode(b.getvalue()).decode(),s)
assert n==1,'btF の場所が見つからない'
open(H,'w',encoding='utf8').write(s);open(T,'w',encoding='utf8').write(ch);print(len(ch),'字',len(b.getvalue())//1024,'KB')
