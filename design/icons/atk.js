/* 敵の攻撃の印6種(剣・牙・爪・くちばし・体当たり・魔法) → index3.html の svg.i.iP-名前。使い方: node design/icons/atk.js
   形は1色の赤+右下の暗い赤。縁は、盾や総攻撃の牙と同じ(外=黒、内=明るい線)。敵は右にいるので、向きのある物は左を向く */
const fs=require('fs'),F=__dirname+'/../../index3.html';
const R='%23e8362e',L='%23ffc2b8',K='%2305070b';
const P={   // それぞれ 0〜100 の中に描く
 aSw:['M90 10L86 34L49 71L29 51L66 14ZM24 48L52 76L44 82L36 74L22 88L12 78L26 64L18 56Z'],
 aFg:['M6 12Q50 2 94 12V30L80 58L65 33L50 60L35 33L20 58L6 30ZM6 88V76L20 68L35 76L50 70L65 76L80 68L94 76V88Q50 98 6 88Z'],
 aCl:['M34 10Q32 52 8 86Q48 62 48 14ZM62 12Q62 56 36 92Q78 66 76 16ZM88 22Q90 62 68 92Q98 70 96 30Z'],
 aBk:['M98 92V44Q96 10 66 10Q44 10 36 27Q14 34 2 57Q24 49 46 55L18 70Q34 80 52 76L58 92Z','M67 27a7.500 7.500 0 1 0 .1 0Z'],
 aRm:['M55 0L61 30L79 26L72 43L100 55L70 61L74 79L57 72L45 100L39 70L21 74L28 57L0 45L30 39L26 21L43 28Z'],
 aMg:['M42 8Q48 46 82 54Q48 62 42 96Q36 62 6 54Q36 46 42 8ZM80 6Q83 21 97 24Q83 27 80 42Q77 27 63 24Q77 21 80 6Z']};
const svg=(d,e)=>'url("data:image/svg+xml,'+('<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'-8 -8 116 116\'><g stroke-linejoin=\'round\'><path d=\''+d+'\' fill=\''+K+'\' stroke=\''+K+'\' stroke-width=\'19\'/><path d=\''+d+'\' fill=\''+L+'\' stroke=\''+L+'\' stroke-width=\'8\'/><path d=\''+d+'\' fill=\''+R+'\'/>'+(e?'<path d=\''+e+'\' fill=\''+K+'\'/>':'')+'</g></svg>').replace(/</g,'%3C').replace(/>/g,'%3E')+'")';
const A='/* 敵の印(作り方: design/icons/atk.js・foe.py) */',Z='/* 敵の印ここまで */';
const css=A+'\nsvg.i.iP-ebar{background-image:url(data:image/webp;base64,'+fs.readFileSync(__dirname+'/ebar.webp').toString('base64')+')}\n'+Object.entries(P).map(([k,[d,e]])=>'svg.i.iP-'+k+'{background-image:'+svg(d,e)+'}').join('\n')+'\n'+Z+'\n';
let s=fs.readFileSync(F,'utf8');const a=s.indexOf(A),z=s.indexOf(Z);
if(a>=0)s=s.slice(0,a)+css+s.slice(z+Z.length+1);else{const i=s.indexOf('svg.i.iP-bar{'),j=s.indexOf('\n',i)+1;s=s.slice(0,j)+css+s.slice(j)}
fs.writeFileSync(F,s);console.log('OK',css.length);
