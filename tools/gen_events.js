// イベントとオートゲネスのまとめ(docs/EVENTS.md)を本体の index3.html から作る。使い方: node tools/gen_events.js
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),D=path.resolve(__dirname,'..');
(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.goto('file://'+path.join(D,'index3.html'));await p.waitForTimeout(400);
const d=await p.evaluate(()=>{RNG.seed(5);PARTY=[0,1,2,3];expStart();CRS.coin=999;CRS.deck.push(mk('hone',0));
 const pv=o=>o.v&&!Array.isArray(o.v)?val(o.v):'',hp=(t,o)=>t.replace(/(HPを|最大HPが|最大HPを)\{数\}/g,'$1{数}(最大HPの'+pv(o)+'%)').replace('最大HPが{得}','最大HPが{得}('+pv(o)+'%)'),
 op=(o,e)=>{const f=EVFX[o.fx]||{};let x={};try{x=f.txt?f.txt(e,o):{}}catch(_){}if(x['敵'])x['敵']=o.fx=='elite'?'その層の中ボス':'その層の敵';if(x['味方'])x['味方']='味方'+(o.k+1);if(x['相手'])x['相手']='もう1体';if(o.fx=='trade')x['カード']='デッキのカード(ランダムに決まる)';if(o.fx=='heal'||o.fx=='healTire')x['数']=evPct(o);if(o.pay=='coin')x['数']='約'+val(o.v);const L=tf(hp(o.n,o),x).split('\n').map(t=>t.trim()).filter(Boolean);return {a:L[0],b:L.slice(1).join('。'),ng:o.ng||''}},
 need={unen:'付与の付いたカード(使い捨てなど。「唯一」は数えない)がデッキにある時だけ出る',two:'味方が2種類以上いる時だけ出る'};
 const ev=Object.entries(EVT).map(([id,r])=>{const e={id};r.op.forEach(o=>{const f=EVFX[o.fx];if(f&&f.init)f.init(e,o)});CRS.ev=e;return {id,n:r.n,tx:r.tx.split('\n'),need:need[r.need]||'',op:r.op.map(o=>op(o,e))}});
 const gt=Object.values(GATE.who).map(w=>({n:w.n,L:w.L,tx:w.tx,sets:w.sets.map(([n,l])=>({n,l:l.map(k=>op(GATE.op[k],{}))}))}));
 return {ev,gt,hp:maxHp(),rate:Math.round(EXP.evRate*100)}});
await b.close();
const L=['# イベントとオートゲネスのまとめ','','自動で作ったファイル（`node tools/gen_events.js`）。HPの数は、最初の4体・Lv1（最大HP '+d.hp+'）の時の値。','','## 出かた','','- イベントスポットは、マップのスポットの約'+d.rate+'%。','- 同じイベントは、全部を1回ずつ見終わるまで出ない。出る層の決まりは無い（どのイベントも1〜3層で出る）。','- 選べない選択肢は、灰色になって理由が出る。','',
 '## イベント '+d.ev.length+'種',''];
d.ev.forEach((e,i)=>{L.push('### '+(i+1)+'. '+e.n,'',...e.tx.map(t=>'> '+t+'  '),'');if(e.need)L.push('条件：'+e.need,'');e.op.forEach(o=>L.push('- **'+o.a+'**'+(o.b?'：'+o.b:'')+(o.ng?'（選べない時：'+o.ng+'）':'')));L.push('')});
L.push('## オートゲネス '+d.gt.length+'体','','どの層も、最初に1体と会う。','');
d.gt.forEach(g=>{L.push('### '+g.n+'（'+(g.L?g.L+'層':'2層から')+'）','','> '+g.tx,'');g.sets.forEach(s=>{L.push(s.l.length==s.n?'いつも出る：':'この'+s.l.length+'つから'+s.n+'つ：','');s.l.forEach(o=>L.push('- **'+o.a+'**'+(o.b?'：'+o.b:'')));L.push('')})});
const t=L.join('\n');if(/undefined|NaN|\{/.test(t))throw new Error('抜けがある: '+(/.*(undefined|NaN|\{).*/.exec(t)||[])[0]);
fs.writeFileSync(path.join(D,'docs/EVENTS.md'),t);console.log('docs/EVENTS.md '+d.ev.length+'種・'+d.gt.length+'体')})().catch(e=>{console.log('NG '+e.message);process.exit(1)});
