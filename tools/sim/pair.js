// 数字を変える前と後の記録を、「同じ種・同じ始まりの戦い」だけでくらべる(平均どうしをくらべるより、揺れがずっと小さい)
// 使い方: 1) node tools/sim/exp.js 65 501 lv=5 o=前.jsonl      2) node tools/sim/exp.js 65 501 lv=5 "js=ENEMY.TR.hp=1000" o=後.jsonl   (始めの種・レベル・味方の決め方は同じにする)
//         3) node tools/sim/pair.js 前.jsonl 後.jsonl [en=敵のID]      en= を付けると、その敵がいる戦いだけ
//   1回の遠征の中で、結果が変わった戦いまでをくらべる(そこから先は、HPもデッキも別の道になるので使わない)。デッキとナチュリファクトも同じ時だけ(記録の18番目が、その印)
//   注意: exp.js はカードの値打ちを、いくつかの敵(ヨロイモグラなど)との試し戦いで見積もる。その敵の数字を変えると、取るカードも少し変わる
const fs=require('fs'),[A,B]=process.argv.slice(2),en=(process.argv.find(a=>/^en=/.test(a))||'').slice(3),rd=f=>fs.readFileSync(f,'utf8').trim().split('\n').map(x=>JSON.parse(x)),av=a=>a.reduce((x,y)=>x+y,0)/(a.length||1),N=fs.existsSync(A+'.nm')?JSON.parse(fs.readFileSync(A+'.nm','utf8')).en:{};
const K={normal:'敵',elite:'中ボス',boss:'層ボス'},a=rd(A),b=rd(B),P=[],st=z=>z.slice(0,5).join('|')+'|'+(z[17]||''),re=z=>z.slice(5,9).join('|');let seeds=0;
for(const x of a){const y=b.find(q=>q.s==x.s&&q.lv==x.lv&&q.pt.join()==x.pt.join());if(!y)continue;seeds++;for(let i=0;i<x.b.length&&i<y.b.length&&st(x.b[i])==st(y.b[i]);i++){P.push([x.b[i],y.b[i]]);if(re(x.b[i])!=re(y.b[i]))break}}
const row=(t,q)=>{const w=i=>q.filter(z=>z[i][8]).length,v=(i,f)=>av(q.map(z=>f(z[i])));return t+'  '+q.length+'戦  減るHP −'+v(0,z=>z[4]-z[5]).toFixed(1)+' → −'+v(1,z=>z[4]-z[5]).toFixed(1)+'%  勝ち '+w(0)+' → '+w(1)+'  ターン '+v(0,z=>z[6]).toFixed(1)+' → '+v(1,z=>z[6]).toFixed(1)+'  手 '+v(0,z=>z[7]).toFixed(0)+' → '+v(1,z=>z[7]).toFixed(0)},name=k=>{const c={};k.split('+').forEach(i=>c[i]=(c[i]||0)+1);return Object.keys(c).map(i=>(N[i]||i)+(c[i]>1?'×'+c[i]:'')).join('＋')},grp=f=>P.reduce((g,z)=>{const k=f(z[0]);if(k)(g[k]=g[k]||[]).push(z);return g},{});
console.log('同じ種の遠征 '+seeds+'回・同じ始まりの戦い '+P.length+'・結果が変わった戦い '+P.filter(z=>re(z[0])!=re(z[1])).length);
if(en){const q=P.filter(z=>z[0][3].split('+').includes(en));console.log(q.length?row(N[en]||en,q):'その敵の戦いがありません: '+en)}
else{Object.entries(grp(z=>z[0]+'層 '+(K[z[2]]||z[2]))).sort().forEach(([k,q])=>console.log(row(k,q)));const g=Object.entries(grp(z=>z[0]+'層 '+z[3].split('+').sort().join('+'))).map(([k,q])=>[k,q.filter(z=>re(z[0])!=re(z[1])),q]).filter(([,d])=>d.length>1).sort((x,y)=>y[1].length-x[1].length);if(g.length)console.log('\n結果が変わった敵の組(2戦以上)');g.slice(0,12).forEach(([k,,q])=>console.log(row(k.split(' ')[0]+' '+name(k.split(' ')[1]),q)))}
