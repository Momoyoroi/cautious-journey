// ページの中で式を動かして結果を出す(ちょっと調べる時に)
// 使い方: node tools/ev.js "式" ["式"…] [index4.html]     式の代わりに @ファイル名 も書ける
//   例: node tools/ev.js "Object.keys(T).length"  /  node tools/ev.js "expStart();CRS.deck.map(c=>T[c.id].n)"
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
(async()=>{const A=process.argv.slice(2),F=A.find(a=>/^[^\s"'()]+\.html$/.test(a))||'index3.html',X=A.filter(a=>a!=F),b=await chromium.launch(),p=await b.newPage({viewport:{width:844,height:390}});
 p.on('pageerror',e=>console.log('エラー',e.stack.split('\n').slice(0,4).join(' | ').slice(0,600)));p.on('console',m=>{if(!/Failed to load/.test(m.text()))console.log('LOG',m.text().slice(0,3000))});
 await p.route(/^https?:/,r=>r.abort());await p.goto('file://'+path.resolve(__dirname,'..',F));await p.waitForTimeout(250);
 for(const x of X){try{const r=await p.evaluate(x[0]=='@'?fs.readFileSync(x.slice(1),'utf8'):x);console.log(typeof r=='string'?r:JSON.stringify(r))}catch(e){console.log('NG',e.message.split('\n').slice(0,5).join(' | ').slice(0,900));process.exitCode=1}}await b.close()})();
