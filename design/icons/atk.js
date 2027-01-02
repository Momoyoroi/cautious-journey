/* 敵の攻撃の印8種(剣・牙・爪・くちばし・体当たり・電撃・炎・ビーム) → index3.html の svg.i.iP-名前。使い方: node design/icons/atk.js
   全部おなじ赤1色(外=黒、ふち=うすい赤、中=赤)でそろえる(2027-01-03、ユーザー「攻撃なら全部同じ赤色で同じ色味で統一」)。
   牙・炎・ビームは左右対称、電撃の1本ずつは点対称。形は計算で作る(手で描いた線をそのまま使わない)。電撃とビームはユーザーの下絵から。敵は右にいるので、向きのある物は左を向く */
const fs=require('fs'),F=process.argv[2]||__dirname+'/../../index3.html';
const R='#e8362e',L='#ffc2b8',K='#05070b';
const P={   // 1つの形。0〜100 の中に描く
 aSw:'M90 10L86 34L49 71L29 51L66 14ZM24 48L52 76L44 82L36 74L22 88L12 78L26 64L18 56Z',
 aCl:'M34 10Q32 52 8 86Q48 62 48 14ZM62 12Q62 56 36 92Q78 66 76 16ZM88 22Q90 62 68 92Q98 70 96 30Z',
 aRm:'M55 0L61 30L79 26L72 43L100 55L70 61L74 79L57 72L45 100L39 70L21 74L28 57L0 45L30 39L26 21L43 28Z'};
const n=v=>+v.toFixed(1),mir=a=>a.map(([c,...p])=>c+p.map((v,i)=>n(i%2?v:100-v)).join(' ')).join('')+'Z',raw=a=>a.map(([c,...p])=>c+p.join(' ')).join('')+'Z',both=a=>raw(a)+mir(a);   // both=左右対称に、2つ描く
/* 牙: 両はしの大きい牙と、まん中の前歯2本 */
P.aFg=both([['M',0,16],['Q',13,2,26,14],['Q',28,56,13,96],['Q',-3,54,0,16]])+both([['M',35,16],['Q',40,10,46,13],['L',46,40],['Q',40,48,35,38]]);
/* くちばし: 上と下 */
P.aBk='M98 10Q54 2 26 28Q2 52 4 88Q18 62 46 57Q72 53 98 56ZM36 72Q64 64 98 69L98 88Q60 94 36 72Z';
/* 電撃: 点対称のいなずまを、右上から左下へ。まん中に大きく1本、両わきに小さく1本ずつ(対角線で対称) */
const bolt=(x,y,s,w=1)=>{const a=Math.PI/4,c=Math.cos(a),d=Math.sin(a);return 'M'+[[-7,-60],[-20*w,10],[-1,6],[7,60],[20*w,-10],[1,-6]].map(([u,v])=>n(x+(u*c-v*d)*s)+' '+n(y+(u*d+v*c)*s)).join('L')+'Z'};
P.aEl=bolt(50,50,1,.95)+bolt(20,20,.46,1.1)+bolt(80,80,.46,1.1);
const lay=(d,k=19,l=8)=>"<path d='"+d+"' fill='"+K+"' stroke='"+K+"' stroke-width='"+k+"'/><path d='"+d+"' fill='"+L+"' stroke='"+L+"' stroke-width='"+l+"'/><path d='"+d+"' fill='"+R+"'/>";
const Q={   // 重ねて描く絵
 /* 炎: 左右対称。中に小さい炎 */
 aFr:()=>{const h=[['M',50,-2],['C',52,22,80,30,76,52],['C',84,48,86,40,85,33],['C',98,50,100,98,50,100]],f=h.map(([c,...p])=>c+p.join(' ')).join('')+'C0 98 2 50 15 33C14 40 16 48 24 52C20 30 48 22 50 -2Z';
  return lay(f)+"<path d='M50 44C52 60 72 66 68 82C66 92 58 95 50 95C42 95 34 92 32 82C28 66 48 60 50 44Z' fill='"+L+"'/>"},
 /* ビーム: 玉・しずくの形の光・2つの輪。軸に対して左右対称に描いてから、35度たおす */
 aBm:()=>{const ring=(y,a,b,s)=>[[K,18],[R,7.5]].map(([c,w])=>"<path d='M"+(50-a)+' '+y+'A'+a+' '+b+' 0 0 '+s+' '+(50+a)+' '+y+"' fill='none' stroke='"+c+"' stroke-width='"+w+"'/>").join(''),body='M46 12L54 12L70 88A20 20 0 1 1 30 88Z',core='M50 44L59 89A9 9 0 1 1 41 89Z',ball="<circle cx='50' cy='-3' r='12' ";
  return "<g transform='rotate(38 50 50) translate(5.5 3) scale(.89)'>"+ring(22,40,14,0)+ring(55,31,12,0)+"<path d='"+body+"' fill='"+K+"' stroke='"+K+"' stroke-width='20'/>"+ball+"fill='"+K+"' stroke='"+K+"' stroke-width='20'/>"+"<path d='"+body+"' fill='"+L+"' stroke='"+R+"' stroke-width='8'/>"+ball+"fill='"+L+"' stroke='"+R+"' stroke-width='8'/><path d='"+core+"' fill='"+R+"'/>"+ring(22,40,14,1)+ring(55,31,12,1)+'</g>'}};
const url=b=>'url("data:image/svg+xml,'+("<svg xmlns='http://www.w3.org/2000/svg' viewBox='-8 -8 116 116'><g stroke-linejoin='round' stroke-linecap='round'>"+b+'</g></svg>').replace(/#/g,'%23').replace(/</g,'%3C').replace(/>/g,'%3E')+'")';
const A='/* 敵の印(作り方: design/icons/atk.js・foe.py) */',Z='/* 敵の印ここまで */';
const css=A+'\nsvg.i.iP-ebar{background-image:url(data:image/webp;base64,'+fs.readFileSync(__dirname+'/ebar.webp').toString('base64')+')}\n'+Object.entries(P).map(([k,d])=>[k,lay(d)]).concat(Object.entries(Q).map(([k,f])=>[k,f()])).map(([k,b])=>'svg.i.iP-'+k+'{background-image:'+url(b)+'}').join('\n')+'\n'+Z+'\n';
let s=fs.readFileSync(F,'utf8');const a=s.indexOf(A),z=s.indexOf(Z);
if(a>=0)s=s.slice(0,a)+css+s.slice(z+Z.length+1);else{const i=s.indexOf('svg.i.iP-bar{'),j=s.indexOf('\n',i)+1;s=s.slice(0,j)+css+s.slice(j)}
fs.writeFileSync(F,s);console.log('OK',css.length);
