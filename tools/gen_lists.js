// カード・敵の一覧(LISTS.md)を本体の index3.html から作る。使い方: node tools/gen_lists.js  (playwright が必要)
// おまかせ版は node tools/gen_lists.js index4.html → LISTS4.md
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const FILE=process.argv.slice(2).find(a=>a.endsWith('.html'))||'index3.html',OUT=FILE=='index3.html'?'LISTS.md':FILE.replace(/^index(.*)\.html$/,'LISTS$1.md');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+path.resolve(__dirname,'..',FILE));await p.waitForTimeout(400);
const d=await p.evaluate(()=>{
 const strip=h=>h.replace(/<br\s*\/?>/g,' / ').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
 const cards=Object.keys(T).map(id=>{const t=T[id];let fxs='';try{fxs=strip(withP(()=>fx(mk(id,0))))}catch(e){fxs='?'}
  const who=[0,1,2,3,...SPECIES.flatMap((s,i)=>s.ini?[i]:[])].filter(o=>appear(id,o)).map(o=>CH[o].n);   // ini=はじめから編成で選べる仲間
  return {id,n:t.n,co:val(V(t.co))+(t.allE?'(ALL)':''),cat:t.cat,lab:(t.lab||[]).filter(l=>!['コモン','アンコモン','レア','試作'].includes(l)),rar:['レア','アンコモン'].find(r=>(t.lab||[]).includes(r))||'コモン',fx:fxs,who,note:[t.tut?'チュートリアル':'',t.upOf?'強化版':t.noRew?'報酬に出ない':'',t.ask?'アクティブスキル':'',(t.lab||[]).includes('試作')?'':'試作ラベルなし'].filter(Boolean).join('・')}});
 const where={};const add=(id,w)=>(where[id]=where[id]||[]).push(w);
 Object.entries(EXP.enc).forEach(([l,o])=>{['w','f','b'].forEach(h=>(o[h]||[]).forEach(g=>[...new Set(g)].forEach(id=>add(id,l+'層'+({w:'最初',f:'前半',b:'後半'})[h]))))});
 Object.entries(EXP.pick).forEach(([l,o])=>(o.areas||[o.pool]).forEach((a,i)=>a.forEach(id=>add(id,l+'層'+(o.areas?(o.areas.length==2?['前半','後半']:['前半','中盤','後半'])[i]:'')))));
 Object.entries(EXP.elite||{}).forEach(([l,a])=>setEs(a).forEach(id=>add(id,l+'層 中ボス')));
 Object.entries(EXP.boss||{}).forEach(([l,a])=>setEs([].concat(a)).forEach(id=>add(id,l+'層 層ボス')));   // 1つの層に複数書ける(どれか1体が出る)
 add('boss','1層 層ボス');Object.values(ENEMY).forEach(e=>(e.conv||[]).forEach(id=>add(id,e.n+'が倒れた後')));
 const opTxt=q=>{if(!EOT[q[0]])throw new Error('EOT に文が無い部品: '+q[0]);return EOT[q[0]][1](q)};   // 文はゲーム本体の表 EOT
 const actT=a=>a.n+(a.pw?'('+a.pw+'%)':'')+(a.ops&&a.ops.length?'['+a.ops.filter(q=>q[0]!='tgt').map(opTxt).join('・')+']':'');
 const actL=e=>{const m=Object.values(e.modes||{}).filter(m=>m.acts);return m.length?m.map(x=>'【'+x.n+'】'+x.acts.map(actT).join(' / ')):e.acts.map(actT)};   // モードごとに行動が違う敵は、モードごとに出す
 const enemies=Object.keys(ENEMY).filter(k=>k!='party').map(id=>{const e=ENEMY[id];return {id,n:e.n,hp:e.hp,atk:e.atk,def:e.def,pt:(typeof e.pt=='object'?val(e.pt):e.pt),acts:actL(e),tr:(e.tr||[]).map(q=>(ETR[q[0]]?ETR[q[0]].n:q[0])),where:[...new Set(where[id]||[])],note:[e.elite?'中ボス':'',e.gim?'ギミック':'',e.modes?'モード: '+Object.values(e.modes).map(m=>m.n+'('+m.txt+')').join(' / '):'',e.noScout?'スカウト不可':'',e.tut?'チュートリアル':''].filter(Boolean).join('・')}});
 const TR=typeof CTR=='undefined'?{}:CTR;const chars=SPECIES.map((s,i)=>({n:s.n,st:['hp','atk','def'].map(k=>val(CH[i][k])).join(' / '),tr:(TR[s.trt]||{}).n||'—',big:s.big.join('・'),plus:s.plus.map(id=>T[id].n).join('・'),minus:s.minus.map(id=>T[id].n).join('・'),deck:s.cards.map(([id,n])=>T[id].n+'×'+val(n)).join('・')}));
 const trs=SPECIES.flatMap((s,i)=>TR[s.trt]?[{who:s.n,n:TR[s.trt].n,fx:trTx(i),v:val(TR[s.trt].v)+(/\{数\}/.test(TR[s.trt].d)?'(技威力%)':'')}]:[]);
 const nrs=NR.filter(r=>!r.tut).map(r=>({n:r.n,id:r.id,fx:strip(nrT(r)),k:r.arch?'アーキ(ガチャだけ)':'通常',c:[r.lim?'オートゲネスだけ':'',r.cond?'条件あり':''].filter(Boolean).join('・')}));
 expStart();CRS.hp=1;   // 回復などの数は、最初の4体での値
 const evs=[...Object.entries(EVT),...(typeof GATE=='undefined'?[]:Object.entries(GATE.who).map(([k,w])=>['—',{n:GATE.n+' '+w.n+'('+(w.L?w.L+'層':'2層から')+'。'+w.sets.map(([n,l])=>l.length+'つから'+n+'つ').join('、')+')',tx:w.tx,op:w.sets.flatMap(q=>q[1]).map(i=>GATE.op[i])}]))].map(([id,e])=>({id,n:e.n,tx:strip(e.tx),op:e.op.map(o=>{const f=EVFX[o.fx]||{};let t={};try{t=f.txt?f.txt({id,es:['B']},o):{}}catch(x){}const [a,...b]=tf(o.n,t).split('\n');return strip(a+(b.length?'('+b.join(' / ')+')':''))})}));
 const asks=Object.entries(ASK).map(([o,a])=>({who:CH[o].n,n:a.n,need:val(a.need),own:!!a.own,by:((TR[SPECIES[o].trt]||{}).on||[]).some(s=>(s.fx||[]).some(f=>f[0]=='charge'))?'特性「'+TR[SPECIES[o].trt].n+'」で貯める':'',fx:strip(withP(()=>fx(mk(a.card,+o))))}));
 return {cards,enemies,chars,trs,nrs,evs,asks,STAGE:STAGE_N}});
const L=[];const t=new Date().toISOString().slice(0,10);
L.push('# カード・敵 一覧','','自動生成(node tools/gen_lists.js'+(OUT=='LISTS.md'?'':' '+FILE)+')。'+FILE+' の内容から作っています。手で直さないでください。','','生成日: '+t,'');
L.push('## キャラ(技適正と例外)','','| キャラ | HP / 攻撃力 / 防御力 | 特性 | 技適正 | +(必ず出る) | -(出ない) | 初期デッキ |','|---|---|---|---|---|---|---|');
d.chars.forEach(c=>L.push(`| ${c.n} | ${c.st} | ${c.tr} | ${c.big} | ${c.plus||'—'} | ${c.minus||'—'} | ${c.deck} |`));
L.push('',`## カード(${d.cards.length}枚)`,'','| 名前 | ID | コスト | 分類 | レア度 | 技適正・ラベル | 効果 | 出るキャラ | 備考 |','|---|---|---|---|---|---|---|---|---|');
d.cards.forEach(c=>L.push(`| ${c.n} | ${c.id} | ${c.co} | ${c.cat} | ${c.rar} | ${c.lab.join('・')||'—'} | ${c.fx.replace(/\|/g,'/')} | ${c.who.join('・')||'—'} | ${c.note} |`));
L.push('',`## 敵(${d.enemies.length}種)`,'','| 名前 | ID | HP | 攻撃 | 防御 | 強さ点 | 行動 | 特性 | 出る場所 | 備考 |','|---|---|---|---|---|---|---|---|---|---|');
d.enemies.forEach(e=>L.push(`| ${e.n} | ${e.id} | ${e.hp} | ${e.atk} | ${e.def} | ${e.pt} | ${e.acts.join(' / ')} | ${e.tr.join('・')||'—'} | ${e.where.join('・')||'—'} | ${e.note} |`));
if(d.trs.length)L.push('',`## 特性(${d.trs.length}種)`,'','| キャラ | 特性 | 主な数値 | 効果 |','|---|---|---|---|',...d.trs.map(r=>`| ${r.who} | ${r.n} | ${r.v} | ${r.fx} |`));
L.push('',`## アクティブスキル(${d.asks.length}種)`,'','| キャラ | 名前 | 必要チャージ | 貯め方 | 効果 |','|---|---|---|---|---|');
d.asks.forEach(a=>L.push(`| ${a.who} | ${a.n} | ${a.need} | ${a.by||(a.own?'自分のカードを使うたび1':'専用カードで貯める')} | ${a.fx} |`));
L.push('',`## ナチュリファクト(${d.nrs.length}種)`,'','| 名前 | ID | 種類 | 効果 | 備考 |','|---|---|---|---|---|');
d.nrs.forEach(r=>L.push(`| ${r.n} | ${r.id} | ${r.k} | ${r.fx.replace(/\|/g,'/')} | ${r.c} |`));
L.push('',`## イベント(${d.evs.length}種)`,'','| 名前 | ID | 場面 | 選択肢 |','|---|---|---|---|');
d.evs.forEach(e=>L.push(`| ${e.n} | ${e.id} | ${e.tx} | ${e.op.join(' / ')} |`));
fs.writeFileSync(path.resolve(__dirname,'..',OUT),L.join('\n')+'\n');await b.close();console.log(OUT+' 作成: カード'+d.cards.length+' 敵'+d.enemies.length+' ナチュリファクト'+d.nrs.length+' イベント'+d.evs.length)})();
