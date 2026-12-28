// 新パーツの案の資料を作る: node tools/mock/parts.js  (元は design/parts/data.js。design/PARTS.md は手で直さない)
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'../..');
const D=require(R+'/design/parts/data.js'),{P_CAT,PARTS,P_FOE,P_ALLY,P_OUT,P_STEP,P_MIX,P_NUM,P_LET}=D;
const URL=(fs.existsSync(R+'/design/parts/url.txt')?fs.readFileSync(R+'/design/parts/url.txt','utf8').trim():'');
const no=n=>PARTS.findIndex(p=>p.n==n)+1,cell=t=>String(t).replace(/\|/g,'／'),o=[];
const tb=(h,r)=>{o.push('| '+h.join(' | ')+' |','|'+h.map(()=>'---').join('|')+'|',...r.map(q=>'| '+q.map(cell).join(' | ')+' |'),'')};
const cards=PARTS.reduce((a,p)=>a+p.cards.length,0),nrs=PARTS.reduce((a,p)=>a+p.nr.length,0),xs=PARTS.reduce((a,p)=>a+(p.x?p.x.r.length:0),0);
o.push('# 新しいパーツ（軸）の案','',`**まだ本体に入っていない、相談用の案。** パーツ＝障壁・瘴気・理力・ストック・付与のような、新しいカードやナチュリファクトを足す時の「軸」。全部で${PARTS.length}種（カード${cards}枚・ナチュリファクト${nrs}個・シールや天気などの一覧${xs}個つき）。`,'',
 '- **言い方**：「パーツ2」「パーツ2のc」のように、番号と文字で言えば伝わる。'+(URL?`図つきで、選んだりメモを付けたりできるページは ${URL} 。`:''),
 '- 数字と名前は、全部仮。強化版は書いていない（決まってから、今のカードと同じ考え方で付ける）。',
 '- **一度に入れるのは1つか2つまで**がよい。多いと、覚えることが増えて、カードの絵も増える。',
 '- この資料は `design/parts/data.js` から作る（`node tools/mock/parts.js`）。手で直さない。','',
 '## まず見てほしい8つ','');
tb(['番号','パーツ','ひとこと','5レーンで','作る重さ'],PARTS.map((p,i)=>[p,i+1]).filter(q=>q[0].star).map(([p,i])=>[i,p.n,p.one,p.lane,p.w]));
o.push('5レーンで：◎＝奥の並びを見る面白さが増える、○＝増える時がある、△＝ほとんど関係ない。作る重さ：軽＝今の部品でほぼ作れる、中＝新しい部品が1つか2つ、重＝画面や計算を広く直す。','',
 '## 入れる順番の案','');
P_STEP.forEach((q,i)=>o.push(`${i+1}. **${q[0]}**：${q[1]}`));
o.push('','## 組み合わせの例','');P_MIX.forEach(q=>o.push(`- **${q[0]}**：${q[1]}`));
o.push('','## 数字の決め方（自動で遊ばせて測った、今の5レーン）','','約170戦を自動で遊ばせた平均。自動の遊び方は人より下手なので、目安。','');
tb(['測ったこと','結果'],P_NUM);
o.push('今のカードの基準：コスト1＝15ダメージかバリア15、コスト2＝36くらい、全体攻撃はコスト1＝12・コスト3＝42。条件つきのカードは、条件が外れた時に基準より少し弱く、当たった時に4〜8割くらい強くした。','','## 全部の一覧','');
P_CAT.forEach(c=>{o.push(`### ${c[1]}`,'',c[2]+'。','');tb(['番号','パーツ','ひとこと','5レーンで','作る重さ'],PARTS.filter(p=>p.cat==c[0]).map(p=>[no(p.n),p.n+(p.star?' ★':''),p.one,p.lane,p.w]))});
const T={攻:'オフェンス',守:'ディフェンス',技:'アビリティ',常:'パッシブスキル',妨:'妨害'};
P_CAT.forEach(c=>{o.push(`# ${c[1]}`,'');PARTS.filter(p=>p.cat==c[0]).forEach(p=>{const L=P_LET(p);
 o.push(`## ${no(p.n)}. ${p.n}${p.star?' ★':''}`,'',`**${p.one}**（5レーンで ${p.lane}・作る重さ ${p.w}）`,'','**決まり**','',...p.rule.map(r=>'- '+r),'','**考えたこと**','',`- 何が面白いか：${p.fun}`);
 if(p.num)o.push(`- 数字：${p.num}`+(p.n.startsWith('障壁')?'（障壁 $n$ が防ぐ合計は $\\frac{n(n+1)}{2}$）':''));
 if(p.foe&&p.foe!='—')o.push(`- 敵：${p.foe}`);
 if(p.link)o.push(`- 今あるものとのつながり：${p.link}`);
 o.push(`- 危ない所：${p.risk}`,`- 作り方：${p.make}`,'');
 const C=L.filter(q=>q.t=='c'),N=L.filter(q=>q.t=='n'),X=L.filter(q=>q.t=='x');
 if(C.length)tb(['','カード','コスト','分類','段階','効果','持つ仲間（例）'],C.map(({k,v})=>[k,v[0],v[1],T[v[2]],v[3],v[4],v[5]]));
 if(N.length)tb(['','ナチュリファクト','効果'],N.map(({k,v})=>[k,v[0],v[1]]));
 if(X.length)tb(['',p.x.t,'効果'],X.map(({k,v})=>[k,v[0],v[1]]))})});
o.push('# 敵と味方の案','','## 新しい中ボス（3体だけ）','','「敵を増やしすぎない」決まりなので、足りない2・3層の中ボスの分だけ。名前は仮。','');
tb(['','名前','もと','合うパーツ','動き'],P_FOE.map((q,i)=>['敵'+'ABC'[i],...q]));
o.push('## 今いる敵を仲間にする時の、特性の案','','新しい絵がいらない。','');tb(['','敵','特性','中身','合うパーツ'],P_ALLY.map((q,i)=>['味方'+(i+1),...q]));
o.push('# 考えて、入れなかったもの','','同じことをもう一度考えないための記録。','');tb(['案','入れなかった理由'],P_OUT);
o.push('# 作る時のメモ（Claude用）','','- 番号は、公開ページの保存場所の `picks` にも使う（`p2`＝パーツ2、`p2c`＝パーツ2のc、`fA`＝敵A、`a3`＝味方3、`all`＝ひとこと。`v` は、パーツそのものは 2=好き 1=気になる 0=いらない。中の1つずつ・敵・味方は 1=ほしい。`memo` はひとことの文）。`db_list`（collection `picks`）で読む。**番号と文字の順番を変えない**（足す時は後ろに足す）。','- 作る時は、付与なら `ENCH`、条件なら `CC`、効果なら `OPS`、できごとなら `nrFire` に1行足す形にする（`docs/ARCHITECTURE.md`）。','- 入れたら、`docs/BALANCE_LOG.md` に測った結果を書く。','');
fs.writeFileSync(R+'/design/PARTS.md',o.join('\n'));
console.log('design/PARTS.md',PARTS.length+'種',Math.round(o.join('\n').length/1000)+'千字');
