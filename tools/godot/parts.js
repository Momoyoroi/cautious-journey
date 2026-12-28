// Godot へ移す部品の一覧 docs/GODOT_PARTS.md を作る(移した物に印)。使い方: node tools/godot/parts.js(node tools/godot/check.js からも呼ばれる)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),R=f=>path.resolve(__dirname,'../..',f);
const HAVE=[...fs.readFileSync(R('godot/core/ops.gd'),'utf8').split('static func arg')[0].matchAll(/"(\w+)": _/g)].map(m=>m[1]);
(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.route(/^https?:/,r=>r.abort());await p.goto('file://'+R('index3.html'));await p.waitForTimeout(250);
 const d=await p.evaluate(()=>{const C={},E={},ex={},sub={},w=(x,f)=>{if(!Array.isArray(x))return;if(typeof x[0]=='string'&&OPS[x[0]])f(x[0],x[1]);x.forEach(y=>w(y,f))},add=(o,k,i)=>(o[k]=o[k]||new Set()).add(i);
  for(const i in T){const t=T[i];if(!t.ops||t.upOf)continue;w(t.ops,(k,a)=>{add(C,k,i);if(k=='pwBy'||k=='pass')add(sub,k+':'+a,i)})}
  for(const i in ENEMY){const e=ENEMY[i];[...(e.acts||[]).map(a=>a.ops),e.start,e.die].forEach(x=>w(x,k=>add(E,k,i)))}
  const nm=k=>[...(C[k]||[])].slice(0,2).map(i=>T[i].n).join('・')||[...(E[k]||[])].slice(0,2).map(i=>'敵 '+ENEMY[i].n).join('・');
  const tr={};Object.values(ENEMY).forEach(e=>(e.tr||[]).forEach(q=>tr[q[0]]=(tr[q[0]]||0)+1));
  return {ops:Object.keys(OPS).map(k=>[k,(C[k]||new Set()).size,(E[k]||new Set()).size,nm(k)]),pw:Object.keys(PWN).map(k=>[k,(sub['pwBy:'+k]||new Set()).size,[...(sub['pwBy:'+k]||[])].slice(0,2).map(i=>T[i].n).join('・')]),ps:[...new Set([...Object.keys(PASV),...Object.keys(sub).filter(k=>k.startsWith('pass:')).map(k=>k.slice(5))])].map(k=>[k,[...(sub['pass:'+k]||[])].map(i=>T[i].n).join('・')]),
   nr:NR.length,nrfx:Object.keys(NRFX).length,nrif:Object.keys(NRIF).length,ctr:Object.keys(CTR).length,ev:Object.keys(EVT).length,evfx:Object.keys(EVFX).length,gate:Object.keys(GATE.op).length,tr:Object.entries(tr).sort((a,b)=>b[1]-a[1]),md:Object.keys(ENEMY).filter(k=>ENEMY[k].modes).length,en:Object.keys(ENEMY).length}});await b.close();
 const S=[...d.ops].sort((a,b)=>(HAVE.includes(b[0])-HAVE.includes(a[0]))||b[1]+b[2]-a[1]-a[2]),un=S.filter(q=>!HAVE.includes(q[0])),used=S.filter(q=>q[1]+q[2]);
 const row=q=>`| \`${q[0]}\` | ${q[1]||''} | ${q[2]||''} | ${q[3]} |`,H='| 部品 | カード | 敵 | 例 |\n|---|---|---|---|\n';
 fs.writeFileSync(R('docs/GODOT_PARTS.md'),`# Godot へ移す部品の一覧
\`node tools/godot/parts.js\` が作る（手で直さない）。読み方と移す順番は [\`GODOT.md\`](GODOT.md)。カードの数は、強化版をのぞいた種類の数。

## まとめ
| 何 | 全部 | 移した |
|---|---|---|
| カード・敵の行動の部品（\`OPS\`・\`OPX\`） | ${used.length} | ${used.filter(q=>HAVE.includes(q[0])).length} |
| 威力が変わる数え方（\`PWN\`。部品 \`pwBy\` の中身） | ${d.pw.length} | ${HAVE.includes('pwBy')?'あり':0} |
| パッシブ（部品 \`pass\` の中身） | ${d.ps.length} | ${HAVE.includes('pass')?'あり':0} |
| 敵の特性（表 \`ENEMY\` の \`tr\`） | ${d.tr.length} | 0 |
| 敵のモード（\`modes\`）を持つ敵 | ${d.md} | 0 |
| ナチュリファクト（効果の部品 \`NRFX\` ${d.nrfx}・条件 \`NRIF\` ${d.nrif}） | ${d.nr} | 0 |
| 味方の特性（表 \`CTR\`。書き方はナチュリファクトと同じ） | ${d.ctr} | 0 |
| イベント（効果 \`EVFX\` ${d.evfx}）・オートゲネスの選択肢 | ${d.ev}・${d.gate} | 0 |

## まだの部品（使う数の多い順）
${H}${un.filter(q=>q[1]+q[2]).map(row).join('\n')}

### 威力が変わる数え方（\`pwBy\`）
${d.pw.map(q=>`\`${q[0]}\`${q[2]?' '+q[2]:''}`).join(' ／ ')}

### パッシブ（\`pass\`）
${d.ps.map(q=>`\`${q[0]}\`${q[1]?' '+q[1]:''}`).join(' ／ ')}

### 敵の特性（\`tr\`。数字は持っている敵の数）
${d.tr.map(q=>`\`${q[0]}\` ${q[1]}`).join(' ／ ')}

## 移した部品（答え合わせずみ）
${H}${S.filter(q=>HAVE.includes(q[0])).map(row).join('\n')}

使っているカードも敵も無い部品: ${un.filter(q=>!(q[1]+q[2])).map(q=>'`'+q[0]+'`').join(' ')||'なし'}
`);console.log('docs/GODOT_PARTS.md: 部品 '+used.filter(q=>HAVE.includes(q[0])).length+'/'+used.length+' 移した')})();
