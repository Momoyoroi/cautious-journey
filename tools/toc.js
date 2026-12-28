// 本体の目次と、名前の場所を出す(1行が長いファイルなので、まずこれで行を調べてから読む)
// 使い方: node tools/toc.js            章の一覧と行の番号
//         node tools/toc.js mpLit       その名前を決めている所と、使っている所(前後だけ短く出す)
//         node tools/toc.js "養貨が"     言葉でも探せる
const fs=require('fs'),path=require('path'),A=process.argv.slice(2),FILE=A.find(a=>a.endsWith('.html'))||'index3.html',Q=A.find(a=>a!=FILE),L=fs.readFileSync(path.resolve(__dirname,'..',FILE),'utf8').split('\n');
if(!Q){L.forEach((l,i)=>{const m=l.match(/^\/\* =+ (.*?)(?: =+)? ?(?:\*\/|$)/)||l.match(/^(\/\* --- .*?)(?:---|\*\/|$)/);if(m)console.log(String(i+1).padStart(5)+'  '+(l.startsWith('/* ---')?'  ・'+m[1].slice(7):'■ '+m[1]).slice(0,100));else if(/^<(style|script)/.test(l)||/^<\/style>/.test(l))console.log(String(i+1).padStart(5)+'  '+l.slice(0,60))});process.exit()}
const word=/^[\w$]+$/.test(Q),re=new RegExp((word?'(?<![\\w$])':'')+Q.replace(/[$.*+?()[\]{}|\\^]/g,'\\$&')+(word?'(?![\\w$])':''),'g'),def=new RegExp('(?:^|[;,\\s{])(?:(?:const|let|var|function|async function)\\s+)?'+Q.replace(/[$]/g,'\\$&')+'\\s*(?:=(?!=)|\\(.*\\)\\s*\\{|:)');
let n=0;L.forEach((l,i)=>{for(const m of l.matchAll(re)){n++;if(n>80)return;const a=Math.max(0,m.index-50),s=l.slice(a,m.index+(word&&new RegExp('(?:const|let|function|,)\\s*'+Q.replace(/[$]/g,'\\$&')+'\\s*[=(]').test(l.slice(Math.max(0,m.index-10),m.index+Q.length+2))?420:110));console.log((s.length>200?'★':'  ')+String(i+1).padStart(5)+':'+m.index+'  '+s)}});console.log(n+'か所'+(n>80?'(80か所まで)':''));
