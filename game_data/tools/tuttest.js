// チュートリアルの通しテスト(画面なし)。使い方: python3 build.py のあとに node tools/tuttest.js
const fs=require('fs');
const head=fs.readFileSync('smoke.js','utf8').split('\n').slice(0,7).join('\n');
const ctx=new Function('require','process',head+';return ctx')(require,process);
const out=[];let ng=0;
ctx.__ck=(ok,msg)=>{out.push((ok?'OK  ':'NG  ')+msg);if(!ok)ng++};
require('vm').runInContext(`(async()=>{try{
FX.speed='off';const ck=__ck;
const sum=a=>a.reduce((x,y)=>x+y,0),cnt=id=>CRS.deck.filter(c=>c.id==id).length;
const base={party:[...PARTY],cols:val(CFG.cols),en:val(CFG.en),shufN:val(CFG.shufN)};
// --- 1戦目
tutStart();
ck(JSON.stringify(PARTY)=='[0]','1戦目: パーティはAだけ');
ck(val(CFG.cols)==3&&val(CFG.en)==5&&val(CFG.shufN)==3,'1戦目: 列3・スタミナ5・シャッフル3枚以下');
ck(CRS.deck.length==20&&cnt('poke')==10&&cnt('dfS')==7&&cnt('flameEdge')==3,'1戦目: 山札20枚(通常攻撃10・防御7・炎の刃角3)');
ck(G.es.length==1&&G.es[0].id=='tutXY'&&G.en==5&&Z.lane.length==3,'1戦目: 敵XY1体・E5・列3');
{const e=G.es[0];ck(e.n=='XY'&&e.mhp==200&&val(e.atk)==30&&val(e.def)==30,'1戦目: XYのHP200・攻撃力30・防御力30');
 const seq=[];for(let i=0;i<4;i++){seq.push(e.act.id+':'+val(e.act.pw));e.nx=e.act.nx;roll1(e)}
 ck(seq.join(',')=='t1:100,t2:150,t1:100,t2:150','1戦目: XYの行動は ①威力100→②威力150→①→② の順('+seq.join(',')+')');
 e.nx=null;e.bag=[];e.fired=0;e.act=e.acts[0];
 ck(!DEX.enemy.tutXY&&!DEX.enemy.tutB,'チュートリアル専用の敵は図鑑に記録しない')}
ck(Z.deck.length+Z.lane.flat().length==20,'1戦目: 山札+フィールド=20枚');
// --- 炎の刃角の威力(払う前のスタミナn → 500/n)
const pw=async(en,pc)=>{G.en=en;G.pc=pc;const c=mk('flameEdge',0);await run([['staPw',500]],{c});G.pc=0;return val(c.pw[0])};
ck(await pw(3,2)==100,'威力: 払う前5 → 100');
ck(await pw(0,2)==250,'威力: 払う前2 → 250(最大)');
ck(await pw(1,0)==500&&await pw(0,0)==500,'威力: ひらめきで0コスト・残り1以下 → 500');
ck(await pw(3,0)==167,'威力: ひらめきで0コスト・残り3 → 167');
{G.en=5;G.pc=0;const c=mk('flameEdge',0),f=fx(c);ck(val(c.pw[0])==100&&f==amt(c)+'ダメージを与える','カード面: 炎の刃角はスタミナ5で現在ダメージ(威力100%ぶん)だけ・説明文なし('+f+')');
 G.en=2;const f2=fx(c);ck(val(c.pw[0])==250&&f2==amt(c)+'ダメージを与える','カード面: スタミナ2に変わると、現在ダメージも250%ぶんに変わる('+f2+')');
 ck(cdBuild(mk('flameEdge',0)).sp.length==0,'カード詳細: 炎の刃角に追加の1文は出ない');G.en=5}
// --- takeで実際に使う(払う前のスタミナで威力が決まる)
{const c=mk('flameEdge',0);Z.lane[0][0]=c;G.en=5;const h0=G.es[0].hp;await take(0);
 const d=h0-G.es[0].hp;ck(G.en==3&&G.pc==0&&d>0,'take: コスト2を払って攻撃(E5→3, G.pc戻る, ダメージ'+d+')');
 const exp=rd(val(CH[0].atk)*1.0);ck(d==exp||d==Math.round(statv(0,'atk')*1.0),'take: 威力100%のダメージ('+d+')')}
// --- 負け → やり直し
P.hp=0;G.over='敗北…';courseEnd();
ck(CRS.tut==0&&G.turn==1&&P.hp==maxHp()&&G.es[0].hp==G.es[0].mhp&&CRS.deck.length==20,'負け: 1戦目を最初からやり直す(山札20枚・HP全回復)');
// --- 勝ち → 固定報酬
G.es.forEach(e=>{e.hp=0;e.dead=1});G.over='勝利!';courseEnd();
ck(G.tr&&G.tr.length==2&&G.tr[0].n==2&&G.tr[1].n==2,'勝ち: 固定報酬(防御大2・ひらめき2)');
ck(CRS.deck.length==24&&cnt('dfL')==2&&cnt('inspire')==2,'勝ち: 山札が24枚になる');
courseEnd();ck(CRS.deck.length==24,'勝ち: 報酬は1回だけ');
render();ck(true,'勝ち: 画面の描画でエラーなし');
// --- 2戦目
tutNext();
ck(JSON.stringify(PARTY)=='[0,1]'&&val(CFG.cols)==3&&val(CFG.en)==5&&G.en==5&&Z.lane.length==3,'2戦目: パーティ2体・列3・E5');
ck(CRS.deck.length==24&&CRS.nr.includes('tutDummy')&&hasNR('tutDummy'),'2戦目: 山札を引き継ぐ(24枚)・ダミーのナチュリファクト');
ck(G.es.length==1&&G.es[0].id=='tutB'&&G.es[0].n=='ケチャラガー'&&G.es[0].mhp==120,'2戦目: 敵ケチャラガー1体');
ck(uiNR().includes('ダミー'),'2戦目: ナチュリファクト欄にダミー');
await endTurn();ck(G.turn==2,'2戦目: ターン終了が動く');
G.es.forEach(e=>{e.hp=0;e.dead=1});G.over='勝利!';courseEnd();
ck(!G.tr&&G.trd==1,'2戦目に勝つ: 報酬なし・ホームへだけ');render();
// --- ホームに戻ると元に戻る
home();
ck(TUT==null&&CRS==null&&JSON.stringify(PARTY)==JSON.stringify(base.party)&&val(CFG.cols)==base.cols&&val(CFG.en)==base.en&&val(CFG.shufN)==base.shufN,'ホーム: 編成・列・スタミナ・シャッフル上限が元に戻る');
// --- 本編に混ざらない
ck(CH.every((_,o)=>!appear('flameEdge',o)),'炎の刃角は報酬・ショップに出ない');
CRS={deck:[],nr:[],miss:0,st:0};let bad=0;for(let i=0;i<300;i++){if(mkRew2().some(x=>x.t=='nr'&&x.id=='tutDummy'))bad++}
ck(bad==0,'ダミーは別の3択に出ない');
ck(!mkShop().some(x=>x.t=='nr'&&x.id=='tutDummy'),'ダミーはショップに出ない');
// --- 本編のコースは今まで通り
CRS=null;courseStart();
ck(PARTY.length==4&&val(CFG.cols)==5&&G.en==8&&CRS.deck.length>0&&!CRS.deck.some(c=>c.id=='flameEdge'),'本編のコース: 4人・列5・E8・山札に炎の刃角なし');
}catch(e){__ck(false,'例外 '+e.stack.split('\\n').slice(0,5).join(' / '))}})()`,ctx);
setTimeout(()=>{console.log(out.join('\n'));console.log(ng?ng+' 件NG':'全部OK');process.exit(ng?1:0)},1500);
