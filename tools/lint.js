// 本体の中の「使っていない物」「二重の物」を探す。直すかどうかは人が決める(消す前に必ず中身を見る)
// 使い方: node tools/lint.js [index4.html]
//   関数・定数・CSSの名前・言葉の表(UTX/UTZ)のうち、どこからも使われていない物と、同じ名前が2回ある物を出す
const fs=require('fs'),path=require('path');
const FILE=process.argv.slice(2).find(a=>a.endsWith('.html'))||'index3.html',S=fs.readFileSync(path.resolve(__dirname,'..',FILE),'utf8');
const css=(S.match(/<style>([\s\S]*?)<\/style>/)||[])[1]||'',js=[...S.matchAll(/<script id="\w+">([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n'),html=S.replace(/<style>[\s\S]*?<\/style>/,'').replace(/<script[\s\S]*?<\/script>/g,'');
const TOOLS=['test.js','ui3.js','parity.js','gen_lists.js','export_data.js','sim/ai.js','sim/run.js','sim/en.js','sim/val.js','sim/soak.js'].map(f=>{try{return fs.readFileSync(path.resolve(__dirname,f),'utf8')}catch(e){return ''}}).join('\n');
/* コメントと正規表現を大まかに外した本文(名前が「使われているか」を数えるため。文字列は、onclick="..." の中で呼ぶので残す) */
const code=js.replace(/\/\*[\s\S]*?\*\//g,' ').replace(/(^|[^:'"\\])\/\/[^\n]*/g,'$1');
const esc=s=>s.replace(/[$]/g,'\\$&'),cnt=(n,t)=>(t.match(new RegExp('(?<![\\w$])'+esc(n)+'(?![\\w$])','g'))||[]).length;
const lineOf=re=>{const i=S.search(re);return i<0?0:S.slice(0,i).split('\n').length};
/* 1) 一番外側の関数・定数: 行の頭が const/let/function のもの(1行に , で並べた物も) */
const top=new Map();
const splitTop=l=>{const o=[];let d=0,q='',b='';for(let i=0;i<l.length;i++){const c=l[i];if(q){b+=c;if(c=='\\'){b+=l[++i]||'';continue}if(c==q)q='';continue}if(c=='"'||c=="'"||c=='`'){q=c;b+=c;continue}if('([{'.includes(c))d++;if(')]}'.includes(c))d--;if(d<0)break;if(!d&&c==','){o.push(b);b='';continue}if(!d&&c==';'){o.push(b);return o}b+=c}o.push(b);return o};
code.split('\n').forEach(l=>{let m;if((m=l.match(/^(?:async )?function\s*\*?\s*([\w$]+)/)))top.set(m[1],(top.get(m[1])||0)+1);else if((m=l.match(/^(?:const|let|var)\s+(.*)$/)))splitTop(m[1]).forEach(p=>{const k=p.match(/^\s*([\w$]+)\s*(=|$)/);if(k)top.set(k[1],(top.get(k[1])||0)+1)})});
const un=[...top.keys()].filter(n=>cnt(n,code+html)<=1),unT=un.filter(n=>cnt(n,TOOLS)>0);
console.log('■ '+FILE+'  '+S.split('\n').length+'行 '+Math.round(S.length/1024)+'K文字  外側の名前 '+top.size+'個');
console.log('\n■ どこからも使われていない関数・定数 '+(un.length-unT.length)+'個');un.filter(n=>!unT.includes(n)).forEach(n=>console.log('  '+n+'  (行 '+lineOf(new RegExp('(?<![\\w$])'+esc(n)+'\\s*[=(]'))+')'));
if(unT.length)console.log('  テスト・道具だけが使う: '+unT.join(' '));
const dup=[...top].filter(([,n])=>n>1).map(([n])=>n);console.log('\n■ 同じ名前が2回以上ある '+dup.length+'個'+(dup.length?'\n  '+dup.join(' '):''));
/* 2) CSS のクラス・動き(keyframes)・変数 */
const cc=css.replace(/\/\*[\s\S]*?\*\//g,' '),cls=new Set([...cc.replace(/\{[^{}]*\}/g,'{}').matchAll(/\.(-?[A-Za-z_][\w-]*)/g)].map(m=>m[1])),body=code+html;
const has=n=>new RegExp('(?<![\\w-])'+n.replace(/-/g,'\\-')+'(?![\\w-])').test(body);
const pre=new Set([...code.matchAll(/['"\s.]([A-Za-z][\w-]*?)'\s*\+/g)].map(m=>m[1]));   // 'r'+i のように組み立てる名前の頭
const uc=[...cls].filter(n=>!has(n)&&![...pre].some(p=>n.startsWith(p)&&n!=p));
console.log('\n■ 使われていないCSSのクラス '+uc.length+'個'+(uc.length?'\n  '+uc.join(' '):''));
const kf=[...cc.matchAll(/@keyframes\s+([\w-]+)/g)].map(m=>m[1]),uk=kf.filter(k=>(cc.match(new RegExp('(?<![\\w-])'+k+'(?![\\w-])','g'))||[]).length<2&&!has(k));console.log('\n■ 使われていない動き(keyframes) '+uk.length+'個'+(uk.length?'\n  '+uk.join(' '):''));
const vr=new Set([...cc.matchAll(/(--[\w-]+)\s*:/g)].map(m=>m[1])),uv=[...vr].filter(v=>!new RegExp('var\\('+v+'(?![\\w-])').test(css+js)&&!js.includes("'"+v+"'"));console.log('\n■ 使われていないCSSの変数 '+uv.length+'個'+(uv.length?'\n  '+uv.join(' '):''));
module.exports={S,code,css,top};
