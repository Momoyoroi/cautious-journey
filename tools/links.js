// 資料(.md)のリンク切れを探す。使い方: node tools/links.js   (check.js からも呼ばれる)
const fs=require('fs'),path=require('path'),R=path.resolve(__dirname,'..'),L=[],bad=[];
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).forEach(e=>{if(/^(\.|node_modules|shots)/.test(e.name))return;const p=path.join(d,e.name);e.isDirectory()?walk(p):/\.md$/.test(e.name)&&L.push(p)});walk(R);
let n=0;for(const f of L){const s=fs.readFileSync(f,'utf8').replace(/```[\s\S]*?```/g,'').replace(/`[^`\n]*`/g,q=>/\]\(/.test(q)?'':q);
 for(const m of s.matchAll(/\]\(([^)#\s]+)(#[^)]*)?\)/g)){if(/^(https?:|mailto:)/.test(m[1]))continue;n++;if(!fs.existsSync(path.resolve(path.dirname(f),decodeURI(m[1]))))bad.push(path.relative(R,f)+' → '+m[1])}}
bad.forEach(b=>console.log('NG リンク先が無い: '+b));console.log('資料 '+L.length+'個・リンク '+n+'本・切れている物 '+bad.length);process.exitCode=bad.length?1:0;
