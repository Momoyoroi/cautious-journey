// カード・敵の一覧(LISTS.md)を index.html から作る。使い方: node tools/gen_lists.js  (playwright が必要)
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForTimeout(400);
const d=await p.evaluate(()=>{
 const strip=h=>h.replace(/<br\s*\/?>/g,' / ').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
 const cards=Object.keys(T).map(id=>{const t=T[id];let fxs='';try{fxs=strip(withP(()=>fx(mk(id,0))))}catch(e){fxs='?'}
  const who=[0,1,2,3].filter(o=>appear(id,o)).map(o=>CH[o].n);
  return {id,n:t.n,co:val(V(t.co))+(t.allE?'(ALL)':''),cat:t.cat,lab:(t.lab||[]).filter(l=>!['コモン','レア','試作'].includes(l)),rar:(t.lab||[]).includes('レア')?'レア':'コモン',fx:fxs,who,note:[t.tut?'チュートリアル':'',t.noRew?'報酬に出ない':'',t.ask?'アクティブスキル':'',(t.lab||[]).includes('試作')?'':'試作ラベルなし'].filter(Boolean).join('・')}});
 const where={};const add=(id,w)=>(where[id]=where[id]||[]).push(w);
 Object.entries(EXP.enc).forEach(([l,o])=>{['f','b'].forEach(h=>(o[h]||[]).forEach(g=>[...new Set(g)].forEach(id=>add(id,l+'層'+(h=='f'?'前半':'後半')))))});
 Object.entries(EXP.pick).forEach(([l,o])=>(o.areas||[o.pool]).forEach((a,i)=>a.forEach(id=>add(id,l+'層'+(o.areas?(o.areas.length==2?['前半','後半']:['前半','中盤','後半'])[i]:'')))));
 Object.entries(EXP.elite||{}).forEach(([l,a])=>setEs(a).forEach(id=>add(id,l+'層 中ボス')));
 Object.entries(EXP.boss||{}).forEach(([l,id])=>add(id,l+'層 層ボス'));add('boss','1層 層ボス');Object.values(ENEMY).forEach(e=>(e.conv||[]).forEach(id=>add(id,e.n+'が倒れた後')));
 const opTxt=q=>{const n=q[0];return n=='hit'?'攻撃'+(q[2]>1?'×'+q[2]:''):n=='block'?'バリア':n=='blockT'?'バリア('+(q[3]==null?'壊れるまで':q[3]+'ターン')+'残る)':n=='ench'?'付与('+(ENCH[q[1]]?ENCH[q[1]].n:q[1])+' '+(q[2]=='全'?'':q[2]+'枚/')+(q[3]||'全')+')':n=='recoil'?'付与(反動'+q[1]+' '+(q[2]=='全'?'':q[2]+'枚/')+(q[3]||'全')+')':n=='smash'?'カード破壊('+q[1]+'枚/'+(q[2]||'全')+')':n=='seal'?'レーン封印('+(q[1]||2)+'T)':n=='lv'?(LVN[q[1]]||q[1])+'Lv'+q[2]+'('+q[3]+'T/'+(q[4]||'パーティ')+')':n=='add'?'捨て札に'+(T[q[1]]?T[q[1]].n:q[1])+(q[2]||1):n=='addFld'?'1段目に'+T[q[1]].n+q[2]:n=='stockFill'?'ストックを'+T[q[1]].n+'で埋める':n=='die'?'自分も倒れる':n=='addBtm'?'山札の1番奥に'+T[q[1]].n+q[2]:n=='addDeck'?'山札に'+(T[q[1]]?T[q[1]].n:q[1]):n=='summon'||n=='summonOwn'?'召喚('+(ENEMY[q[1]]?ENEMY[q[1]].n:q[1])+')':n=='eheal'?'回復':n=='st'?'状態('+q[1]+')':n=='skip'?'行動不能':n}; 
 const enemies=Object.keys(ENEMY).filter(k=>k!='party').map(id=>{const e=ENEMY[id];return {id,n:e.n,hp:e.hp,atk:e.atk,def:e.def,pt:(typeof e.pt=='object'?val(e.pt):e.pt),acts:e.acts.map(a=>a.n+(a.pw?'('+a.pw+'%)':'')+(a.ops&&a.ops.length?'['+a.ops.filter(q=>q[0]!='tgt').map(opTxt).join('・')+']':'')),tr:(e.tr||[]).map(q=>(ETR[q[0]]?ETR[q[0]].n:q[0])),where:[...new Set(where[id]||[])],note:[e.elite?'中ボス':'',e.gim?'ギミック':'',e.modes?'モード: '+Object.values(e.modes).map(m=>m.n+'('+m.txt+')').join(' / '):'',e.noScout?'スカウト不可':'',e.tut?'チュートリアル':''].filter(Boolean).join('・')}});
 const chars=SPECIES.map((s,i)=>({n:s.n,big:s.big.join('・'),plus:s.plus.map(id=>T[id].n).join('・'),minus:s.minus.map(id=>T[id].n).join('・'),deck:s.cards.map(([id,n])=>T[id].n+'×'+val(n)).join('・')}));
 return {cards,enemies,chars,STAGE:STAGE_N}});
const L=[];const t=new Date().toISOString().slice(0,10);
L.push('# カード・敵 一覧','','自動生成(node tools/gen_lists.js)。index.html の内容から作っています。手で直さないでください。','','生成日: '+t,'');
L.push('## キャラ(技適正と例外)','','| キャラ | 技適正 | +(必ず出る) | -(出ない) | 初期デッキ |','|---|---|---|---|---|');
d.chars.forEach(c=>L.push(`| ${c.n} | ${c.big} | ${c.plus||'—'} | ${c.minus||'—'} | ${c.deck} |`));
L.push('',`## カード(${d.cards.length}枚)`,'','| 名前 | ID | コスト | 分類 | レア度 | 技適正・ラベル | 効果 | 出るキャラ | 備考 |','|---|---|---|---|---|---|---|---|---|');
d.cards.forEach(c=>L.push(`| ${c.n} | ${c.id} | ${c.co} | ${c.cat} | ${c.rar} | ${c.lab.join('・')||'—'} | ${c.fx.replace(/\|/g,'/')} | ${c.who.join('・')||'—'} | ${c.note} |`));
L.push('',`## 敵(${d.enemies.length}種)`,'','| 名前 | ID | HP | 攻撃 | 防御 | 強さ点 | 行動 | 特性 | 出る場所 | 備考 |','|---|---|---|---|---|---|---|---|---|---|');
d.enemies.forEach(e=>L.push(`| ${e.n} | ${e.id} | ${e.hp} | ${e.atk} | ${e.def} | ${e.pt} | ${e.acts.join(' / ')} | ${e.tr.join('・')||'—'} | ${e.where.join('・')||'—'} | ${e.note} |`));
fs.writeFileSync(path.resolve(__dirname,'../LISTS.md'),L.join('\n')+'\n');await b.close();console.log('LISTS.md 作成: カード'+d.cards.length+' 敵'+d.enemies.length)})();
