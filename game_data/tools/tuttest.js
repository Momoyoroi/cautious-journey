// チュートリアルの通しテスト(画面なし)。使い方: python3 build.py のあとに node tools/tuttest.js
const fs=require('fs');
const head=fs.readFileSync('smoke.js','utf8').split('\n').slice(0,7).join('\n');
const ctx=new Function('require','process',head+';return ctx')(require,process);
const out=[];let ng=0;
ctx.__ck=(ok,msg)=>{out.push((ok?'OK  ':'NG  ')+msg);if(!ok)ng++};
require('vm').runInContext(`(async()=>{try{
FX.speed='off';const ck=__ck;
const sum=a=>a.reduce((x,y)=>x+y,0),cnt=id=>CRS.deck.filter(c=>c.id==id).length;
const base={party:[...PARTY],cols:val(CFG.cols),en:val(CFG.en),hand:val(CFG.hand),shufN:val(CFG.shufN)};
// 画面のHTMLを読めるように、app だけ同じ入れ物を返す
const APPEL=document.getElementById('app'),oldGet=document.getElementById;document.getElementById=id=>id=='app'?APPEL:oldGet(id);
const uiHandHas=()=>{render();return (document.getElementById('app').innerHTML||'').includes('data-slot')};
// --- 1戦目
tutStart();
ck(JSON.stringify(PARTY)=='[0,1]'&&CH[0].n=='レイヨー'&&CH[1].n=='コーデンス','1戦目: パーティはレイヨーとコーデンス');
ck(val(CFG.cols)==3&&val(CFG.en)==5&&val(CFG.shufN)==3,'1戦目: 列3・スタミナ5・シャッフル3枚以下');
ck(val(CFG.hand)==0&&!uiHandHas(),'1戦目: ストックは使えない(枠なし)');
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
{G.en=5;G.pc=0;const c=mk('flameEdge',0),f=fx(c);ck(val(c.pw[0])==100&&f==amt(c)+'ダメージを与え、スタミナ残量が少ないほど威力が上がる','カード面: 炎の刃角はスタミナ5で現在ダメージ(威力100%ぶん)+「スタミナ残量が少ないほど威力が上がる」('+f+')');
 G.en=2;const f2=fx(c);ck(val(c.pw[0])==250&&f2==amt(c)+'ダメージを与え、スタミナ残量が少ないほど威力が上がる','カード面: スタミナ2に変わると、現在ダメージも250%ぶんに変わる('+f2+')');
 {const d=cdBuild(mk('flameEdge',0));ck(d.sp.length==1&&d.sp[0]=='技威力は 500% ÷ 払う前のスタミナ(最低1)'&&d.basic[0].m==fx(mk('flameEdge',0)),'カード詳細: 炎の刃角は、面と同じ文+技威力の式は詳細だけ')}G.en=5}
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
ck(JSON.stringify(PARTY)=='[0,1]'&&val(CFG.cols)==3&&val(CFG.en)==5&&G.en==5&&Z.lane.length==3,'2戦目: パーティはレイヨーとコーデンス・列3・E5');
ck(val(CFG.hand)==2&&uiHandHas(),'2戦目: ストックが使える(2枠)');
ck(CRS.deck.length==24,'2戦目: 山札を引き継ぐ(24枚)');
ck(G.es.length==2&&G.es.every(e=>e.id=='tutB'&&e.n=='ケチャラガー'&&e.mhp==120&&val(e.atk)==18),'2戦目: ケチャラガー2体(攻撃力18)');
await endTurn();ck(G.turn==2,'2戦目: ターン終了が動く');
G.es.forEach(e=>{e.hp=0;e.dead=1});G.over='勝利!';courseEnd();
ck(!G.tr&&G.tp&&G.tp.length==3,'2戦目に勝つ: カード3択');
ck(G.tp[0].length==1&&G.tp[0][0].id=='crash'&&G.tp[0][0].n==1&&G.tp[1][0].id=='brace'&&G.tp[1][0].n==2&&G.tp[2][0].id=='jab'&&G.tp[2][0].n==1,'3択の中身: クラッシュ×1・身構え×2・ジャブ×1');
render();ck(true,'3択の画面の描画でエラーなし');
tutPick(1);
ck(CRS.deck.length==26&&cnt('brace')==2&&cnt('crash')==0&&!G.tp&&G.tq&&G.tq.join()=='shoes,wakizashi,bell','カードを選ぶと山札26枚・ナチュリファクト3択');
render();ck(true,'ナチュリファクト3択の画面の描画でエラーなし');
tutPickNr(0);
// --- 3戦目
ck(CRS.tut==2&&CRS.nr.join()=='shoes'&&hasNR('shoes')&&uiNR().includes('快速シューズ'),'選んだナチュリファクトを持って3戦目へ');
ck(JSON.stringify(PARTY)=='[0,1]'&&G.es.length==1&&G.es[0].id=='niwa'&&G.es[0].n=='ニワギョ'&&G.es[0].mhp==350&&val(G.es[0].atk)==30&&val(G.es[0].def)==30,'3戦目: ニワギョ1体(350/30/30)');
{const e=G.es[0],seq=[];for(let i=0;i<4;i++){seq.push(e.act.id+':'+(e.act.pw?val(e.act.pw):'')+(e.act.cnt?'x'+e.act.cnt:''));e.nx=e.act.nx;roll1(e)}
 ck(seq.join(',')=='n1:100,n2:70x2,n3:,n1:100','3戦目: ニワギョの行動は ①威力100→②威力70×2→③バリア出力100 の順('+seq.join(',')+')');
 ck(JSON.stringify(e.acts[2].ops)==JSON.stringify([['block','自身',100]])&&JSON.stringify(e.acts[1].ops)==JSON.stringify([['hit','パーティ',2]]),'ニワギョの行動の中身(連撃2回・バリア出力100)');e.nx=null;e.bag=[];e.fired=0;e.act=e.acts[0]}
ck(CRS.deck.length==26,'3戦目: 山札を引き継ぐ(26枚)');
const nU=UNITS.length,xp0=GR.xp;
G.es.forEach(e=>{e.hp=0;e.dead=1});G.over='勝利!';courseEnd();
ck(G.ts&&G.ts.xp==100&&G.ts.d.id=='niwa'&&G.ts.d.n=='ニワギョ','3戦目に勝つ: スカウト画面(ニワギョ・XP100)');
render();ck(true,'スカウト画面の描画でエラーなし');
tutScout();
ck(UNITS.length==nU+1&&G.got&&G.got.length==1&&GR.xp==xp0+100&&!G.ts,'スカウトする: 仲間が1体増える・XP+100');
render();ck(true,'スカウト後の画面の描画でエラーなし');
ck(true,'(3戦目の敵はニワギョ)');
// 2回目のチュートリアル: 増えない
{tutStart();CRS.tut=2;tutBattle();G.es.forEach(e=>{e.hp=0;e.dead=1});G.over='勝利!';courseEnd();const n1=UNITS.length,x1=GR.xp;tutScout();
 ck(UNITS.length==n1&&GR.xp==x1,'2回目: 同じ仲間・XPは増えない')}
// --- ホームに戻る: 編成はAだけ・列/スタミナは元に戻る・Bを入れるまで出撃は押せない
home();
ck(TUT==null&&CRS==null&&JSON.stringify(PARTY)=='[0,1]'&&val(CFG.cols)==base.cols&&val(CFG.en)==base.en&&val(CFG.hand)==base.hand&&val(CFG.shufN)==base.shufN,'ホーム: 編成はレイヨーとコーデンス・列・スタミナ・ストック・シャッフルは本編の値に戻る');
const btn=(h,fn)=>h.split('<button').find(x=>x.includes('onclick="'+fn+'"'))||'',BL='#2f8cff',DS=' disabled ';
const hm=()=>{home();return document.getElementById('app').innerHTML};
{let h=hm();ck(tutPh()=='team'&&TUTP.b>=1,'Bを入れるまで: team の段階');
 ck(btn(h,'sortie()').includes(DS)&&h.includes('チーム')&&!h.includes('ガチャ')&&!h.includes('アイテム')&&!h.includes('ミッション')&&!h.includes('開発専用')&&h.includes('チュートリアル'),'ホーム: 出撃は押せない・ガチャ/アイテム/ミッション/開発専用は出ない・チュートリアルは残る');
 ck(btn(h,'teamHub()').includes(BL),'ホーム: チームに青枠');
 teamHub();h=document.getElementById('app').innerHTML;
 ck(btn(h,'tutGr();growHome()').includes(BL)&&!btn(h,'team()').includes(BL),'チーム: 育成に青枠(編成にはまだ付かない)');
 tutGr();teamHub();h=document.getElementById('app').innerHTML;
 ck(btn(h,'team()').includes(BL),'育成を開いたあと: 編成に青枠');
 team();h=document.getElementById('app').innerHTML;ck(h.includes('border:3px solid #2f8cff'),'編成: Bに青枠');
 // Bを編成に入れる(Bをタップ→空き枠をタップ)
 charaTap(TUTP.b);slotTap(2);ck(JSON.stringify(PARTY)=='[0,1,'+TUTP.b+']'&&tutPh()=='exp','Bを編成に入れる → exp の段階');
 h=hm();ck(!h.includes(DS)&&btn(h,'sortie()').includes(BL),'ホーム: 出撃が押せて青枠');
 sortie();h=document.getElementById('app').innerHTML;ck(btn(h,'expeditionList()').includes(BL)&&!h.includes('ステージ')&&!h.includes('アヴェンジ'),'出撃: 遠征に青枠(ステージ・アヴェンジは出ない)');
 expeditionList();h=document.getElementById('app').innerHTML;ck(btn(h,'courseStart()').includes(BL)&&!h.includes('遠征(試作)'),'遠征: コースに青枠(試作は出ない)');
}
// --- 短縮版のコース: 通常2戦 → ボス1戦 → 全開放
courseStart();
ck(JSON.stringify(CRS.map)=='["b","b","boss"]'&&PARTY.length==3&&val(CFG.cols)==base.cols&&G.en==val(CFG.en)&&Z.lane.length==val(CFG.cols),'コース: 3スポット・編成3人・列とスタミナは本編の値');
G.es.forEach(e=>{e.hp=0;e.dead=1});G.over='勝利!';courseEnd();adv();
ck(CRS.st==1&&stT()=='b','コース: 2戦目は通常戦闘');
nextStage();G.es.forEach(e=>{e.hp=0;e.dead=1});G.over='勝利!';courseEnd();adv();
ck(CRS.st==2&&stT()=='boss'&&G.es[0].id=='boss','コース: 3戦目はボス');
G.es.forEach(e=>{e.hp=0;e.dead=1});G.over='勝利!';courseEnd();ck(G.scv&&G.boss==1,'ボスに勝つ: スカウト画面');
scDone();ck(TUTP==null&&tutPh()==null,'コースを終える: チュートリアル終了(全開放)');
{const h=hm();ck(h.includes('ガチャ')&&h.includes('アイテム')&&h.includes('ミッション')&&h.includes('開発専用')&&!h.includes(DS)&&!h.includes(BL),'全開放: ホームにすべて出る・青枠なし')}
// 負けたらホームに戻り、また出撃できる
tutStart();CRS.tut=2;tutBattle();G.es.forEach(e=>{e.hp=0;e.dead=1});G.over='勝利!';courseEnd();tutScout();home();team();charaTap(TUTP.b);slotTap(2);courseStart();P.hp=0;G.over='敗北…';courseEnd();home();
ck(TUTP&&tutPh()=='exp'&&!btn(document.getElementById('app').innerHTML,'sortie()').includes(DS),'コースで負ける: ホームに戻る・また出撃できる');
TUTP=null;PARTY=[...base.party];
// --- 本編に混ざらない
ck(CH.every((_,o)=>!appear('flameEdge',o)),'炎の刃角は報酬・ショップに出ない');
CRS={deck:[],nr:[],miss:0,st:0};let bad=0;for(let i=0;i<300;i++){if(mkRew2().some(x=>x.t=='nr'&&x.id=='tutDummy'))bad++}
ck(bad==0,'ダミーは別の3択に出ない');
ck(true,'(ダミーは使わなくなった)');ck(!mkShop().some(x=>x.t=='nr'&&x.id=='tutDummy'),'ダミーはショップに出ない');
// --- 本編のコースは今まで通り
CRS=null;courseStart();
ck(PARTY.length==4&&val(CFG.cols)==5&&G.en==8&&val(CFG.hand)==2&&CRS.deck.length>0,'本編のコース: 4人・列5・E8・ストック2枠');
}catch(e){__ck(false,'例外 '+e.stack.split('\\n').slice(0,5).join(' / '))}})()`,ctx);
setTimeout(()=>{console.log(out.join('\n'));console.log(ng?ng+' 件NG':'全部OK');process.exit(ng?1:0)},1500);
