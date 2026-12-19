/* ===== 通知(イベント) ===== */

const H={},on=(e,f)=>(H[e]=H[e]||[]).push(f),emit=(e,x)=>(H[e]||[]).forEach(f=>f(x));
Object.keys(ST).forEach(id=>(ST[id].end||[]).forEach(e=>on(e,()=>[P,...G.es].forEach(o=>delete o.st[id]))));
on('turnEnd',()=>lvTick(P));   // 敵側は、敵の行動が終わった後に進む(endTurn)
on('killed',e=>{G.msg=e.n+'を倒した';e.die.forEach(d=>G.q.push(d))});   // 撃破時の効果は、技の処理が終わってから実行
on('used',c=>{if(c.k=='df')addSt(P,'defUsed');nxUse(c)});   // 防御カードを使った枚数を数える
on('used',c=>{if(c.once){c.once.forEach(({v,m})=>{const i=v.m.indexOf(m);if(i>=0)v.m.splice(i,1)});c.once=null}});   // 一回限りの威力変更を戻す
