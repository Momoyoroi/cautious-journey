// ユーザーが送ってくれた「遊んだ記録」(開発者モード → 遊んだ記録 → コピー)を数える
// 使い方: node tools/playlog.js 記録.txt      または   node tools/playlog.js < 記録.txt      (貼られた文を、作業場所のファイルに書いてから渡す)
//   出る物: 遠征の結果・長い戦いと重い戦い・敵の組ごとの平均・よく使ったカード・見たけど取らなかったカード
//   行の形(index3.html の plTxt が作る): R=遠征 B=戦い P=カード報酬(出た物>取った物) D=デッキ U=使った回数 N=ナチュリファクト
const fs=require('fs'),path=require('path'),J=n=>JSON.parse(fs.readFileSync(path.join(__dirname,'../data',n+'.json'),'utf8')),EN=J('ENEMY'),T=J('T'),NR=J('NR');
const txt=fs.readFileSync(process.argv[2]||0,'utf8'),R=[];if(!/#EXLOG1/.test(txt)){console.log('「#EXLOG1」で始まる記録が見つかりません');process.exit(1)}
for(const l of txt.slice(txt.indexOf('#EXLOG1')).split('\n').slice(1)){const q=l.trim().split('|'),r=R[R.length-1],kv=s=>Object.fromEntries((s||'').split(' ').filter(Boolean).map(x=>[x.split('*')[0],+x.split('*')[1]]));
 if(q[0]=='R')R.push({t:q[1],e:q[2],p:q[3],c:q[4],m:q[5],b:[],k:[],d:{},u:{},n:[]});else if(!r)continue;
 else if(q[0]=='B'){const h=q[3].split('>').map(Number),n=(q[4].match(/\d+/g)||[]).map(Number);r.b.push({at:q[1],es:q[2],h0:h[0],h1:h[1],t:n[0],c:n[1],s:n[2],w:q[5]=='勝'})}
 else if(q[0]=='P')r.k=(q[1]||'').split(' ').filter(Boolean).map(x=>{const [a,b]=x.split('>');return {of:a.split(','),g:b||''}});else if(q[0]=='D')r.d=kv(q[1]);else if(q[0]=='U')r.u=kv(q[1]);else if(q[0]=='N')r.n=(q[1]||'').split(' ').filter(Boolean)}
const nmE=s=>{const c={};s.split('+').forEach(i=>c[i]=(c[i]||0)+1);return Object.keys(c).map(i=>(EN[i]?EN[i].n:i)+(c[i]>1?'×'+c[i]:'')).join('・')},nmC=i=>T[i]?T[i].n:i,av=(a,f)=>a.length?a.reduce((x,y)=>x+f(y),0)/a.length:0,B=R.flatMap(r=>r.b.map(b=>({...b,r}))).filter(b=>b.t),one=b=>b.at+' '+nmE(b.es)+': HP '+b.h0+'→'+b.h1+'%・'+b.t+'ターン・'+b.c+'枚・'+b.s+'秒'+(b.w?'':'・負け');
console.log('■ 遠征 '+R.length+'回');R.forEach(r=>console.log('  '+r.t+' '+r.e+(r.b.length?' '+r.b[r.b.length-1].at:'')+'  '+r.p+'  '+r.b.length+'戦・'+r.b.reduce((a,b)=>a+b.t,0)+'ターン・'+r.m+'・デッキ'+Object.values(r.d).reduce((a,b)=>a+b,0)+'枚・ナチュリファクト'+r.n.length+'・'+r.c));
if(!B.length)process.exit(0);
console.log('\n■ 長かった戦い(時間)');[...B].sort((a,b)=>b.s-a.s).slice(0,6).forEach(b=>console.log('  '+one(b)));
console.log('\n■ HPが減った戦い');[...B].sort((a,b)=>(b.h0-b.h1)-(a.h0-a.h1)).slice(0,6).forEach(b=>console.log('  '+one(b)));
const g={};B.forEach(b=>{const k=b.at.split('-')[0]+'層 '+b.es.split('+').sort().join('+');(g[k]=g[k]||[]).push(b)});
console.log('\n■ 敵の組ごと(2回以上。減るHP・ターン・時間・勝ち)');Object.entries(g).filter(([,q])=>q.length>1).sort((a,b)=>av(b[1],x=>x.h0-x.h1)-av(a[1],x=>x.h0-x.h1)).forEach(([k,q])=>console.log('  '+k.split(' ')[0]+' '+nmE(k.split(' ')[1])+' −'+av(q,x=>x.h0-x.h1).toFixed(0)+'%・'+av(q,x=>x.t).toFixed(1)+'ターン・'+av(q,x=>x.s).toFixed(0)+'秒・'+q.filter(x=>x.w).length+'/'+q.length));
const u={},of={},tk={};R.forEach(r=>{for(const i in r.u)u[i]=(u[i]||0)+r.u[i];r.k.forEach(k=>{k.of.forEach(i=>of[i]=(of[i]||0)+1);if(k.g)tk[k.g]=(tk[k.g]||0)+1})});
console.log('\n■ よく使ったカード: '+Object.entries(u).sort((a,b)=>b[1]-a[1]).slice(0,20).map(([i,n])=>nmC(i)+n).join(' '));
console.log('\n■ 取ったカード: '+(Object.entries(tk).sort((a,b)=>b[1]-a[1]).map(([i,n])=>nmC(i)+' '+n+'/'+of[i]).join('  ')||'なし')+'\n■ 2回以上見て、1回も取らなかったカード: '+(Object.keys(of).filter(i=>of[i]>1&&!tk[i]).map(i=>nmC(i)+' '+of[i]).join('  ')||'なし'));
console.log('\n1ターンに使った枚数 '+(B.reduce((a,b)=>a+b.c,0)/B.reduce((a,b)=>a+b.t,0)).toFixed(1)+'・1ターンの時間 '+(B.reduce((a,b)=>a+b.s,0)/B.reduce((a,b)=>a+b.t,0)).toFixed(0)+'秒・持っていたナチュリファクト: '+[...new Set(R.flatMap(r=>r.n))].map(i=>(NR.find(x=>x.id==i)||{n:i}).n).join('・'));
