// カード説明文(面=fx・詳細=cdBuild)・バフ6種・新カードの仕組みの検証(画面なし)。使い方: python3 build.py のあとに node tools/texttest.js
const fs=require('fs');
const head=fs.readFileSync('smoke.js','utf8').split('\n').slice(0,7).join('\n');
const ctx=new Function('require','process',head+';return ctx')(require,process);
const out=[];let ng=0;
ctx.__ck=(ok,msg)=>{out.push((ok?'OK  ':'NG  ')+msg);if(!ok)ng++};
require('vm').runInContext(`(async()=>{try{
FX.speed='off';const ck=__ck;
tutStart();
const F=id=>fx(mk(id,0)),D=id=>cdBuild(mk(id,0)),re=(r,s)=>r.test(s),eq=(id,s)=>ck(F(id)==s,id+': '+F(id));
ck(Object.keys(T).every(id=>T[id].show===undefined),'カード表に手書きの show が無い');
const bad=[];Object.keys(T).forEach(id=>{if(!T[id].ops)return;const f=F(id),d=D(id),all=[f,...d.basic.map(b=>b.m),...d.sp].join(' / ');
 if(/undefined|NaN|object|Infinity/.test(all)||/付ける|防御DOWN|防御ダウン|防御力アップ/.test(all)||d.sp.some(s=>/^[A-Za-z]+ [(]/.test(s)))bad.push(id+': '+all)});
ck(bad.length==0,'全カードの面・詳細に、壊れた表記・禁止語(付ける・防御DOWN)が無い '+bad.join(' | '));
{const ng2=[];Object.keys(T).forEach(id=>{if(!T[id].ops)return;const c=mk(id,0);[fx(c),fxHome(c)].forEach(f=>{if(/[　÷×]|技威力|攻撃力の|防御力の|[一二三四五六七八九十]枚/.test(f))ng2.push(id+': '+f)})});
 ck(ng2.length==0,'全カードの面(フィールド・ホーム)に、計算式・技威力・全角空白・漢数字が無い '+ng2.join(' | '))}
{const ng3=[];Object.keys(T).forEach(id=>{if(!T[id].ops)return;const c=mk(id,0),f=fx(c),d=cdBuild(c);if(d.basic.length&&!f.startsWith(d.basic[0].m.split('、')[0].replace(/[ぁ-ん]+$/,'')))ng3.push(id)});
 ck(ng3.length==0,'詳細の基本効果の1行目は、面の文と同じ始まり '+ng3.join(','))}
ck(/^[0-9]+ダメージを与える$/.test(F('poke')),'単体: '+F('poke'));
ck(/^[0-9]+ダメージを2回与える$/.test(F('rend')),'複数回: '+F('rend'));
ck(/^ランダムな敵に[0-9]+ダメージを2回与える$/.test(F('bilaster')),'ビラスター: '+F('bilaster'));
ck(/^敵全体に[0-9]+ダメージを与え、Lv2弱化を1ターン分付与する$/.test(F('lbolt')),'ライトニングボルト: '+F('lbolt'));
ck(/^[0-9]+ダメージを与え、自パーティにLv2被ダメージ増加を2ターン分付与する$/.test(F('pulp')),'パルプフォビア: '+F('pulp'));
ck(/^敵にLv1弱化を3ターン分付与する$/.test(F('downT')),'弱化: '+F('downT'));
ck(F('upT')=='Lv1増強を3ターン分得る','増強: '+F('upT'));
ck(/^バリア[0-9]+を得る$/.test(F('dfS')),'バリア: '+F('dfS'));
ck(/^ターンをまたいで持続するバリア[0-9]+を得る$/.test(F('dam')),'止水壁: '+F('dam'));
ck(/^[0-9]+ダメージを与え、バリア[0-9]+を得る$/.test(F('tail')),'ダメージ→バリアの順: '+F('tail'));
ck(/^バリア[0-9]+を得て、フィールド1段目のカード1枚を捨てる$/.test(F('brace')),'身構え: '+F('brace'));
ck(F('flip')=='フィールド1段目のカード1枚を捨てる','スルースキル: '+F('flip'));
ck(/^敵全体に[0-9]+ダメージを与え、フィールド1段目のカード1枚を捨てる$/.test(F('boomgun')),'ブームガン: '+F('boomgun'));
ck(/^[0-9]+ダメージを与え、捨て札にデブリを1枚加える$/.test(F('crash')),'クラッシュ: '+F('crash'));
eq('aqua','敵全体にLv1・2・3・4被ダメージ増加をそれぞれ1ターン分付与する');
ck(/^敵全体に[0-9]+ダメージを与え、バリア[0-9]+を得て、Lv1バリア強化を3ターン分得る$/.test(F('eruption')),'イラプション: '+F('eruption'));
eq('antis','フィールドの全カードに維持を1ターン付与する');
ck(/^[0-9]+ダメージを与え、フィールドのランダムなカード1枚に使い捨てを付与する$/.test(F('rocket')),'ロケットパンチ: '+F('rocket'));
eq('thornTail','フィールド2段目に飛来棘5枚を加える');
eq('uturn','捨て札のカード1枚を選んで山札に戻す');ck(D('uturn').sp.includes('レアカードは対象外'),'回れ右の補足');
eq('inspire','次のカードの取得コストを2下げる');
ck(F('taunt')=='敵の直前行動を再現する','挑発: '+F('taunt'));
ck(/^最大HPの6%[(][0-9]+[)]を失い、スタミナ2を得る$/.test(F('moon')),'月月火月水木月: '+F('moon'));
ck(/^[0-9]+ダメージを与え、ターン20以降に使うと、ダメージが元の5倍になる$/.test(F('beam')),'ビーム: '+F('beam'));
ck(/^[0-9]+ダメージを与える$/.test(F('hook'))&&D('hook').sp.some(s=>/非アタック性/.test(s)),'星座の鉤: '+F('hook'));
ck(/^[0-9]+ダメージを5ターンに渡って1回ずつ与える$/.test(F('nitro')),'硝炎: '+F('nitro'));
ck(/^バリア[0-9]+を得て、次の自ターン開始時にバリア[0-9]+を得る$/.test(F('jump')),'ジャンプ: '+F('jump'));
eq('worm','フィールド全体の妨害カードをすべて消滅させる');eq('wit','スタミナ1を得る');
eq('flock','フィールド全体からカード2枚を選んで捨てる');
eq('raid','フィールドの全ての通常攻撃をプレイする');eq('force','フィールド1段目の全てのカードを左からプレイする');
ck(/^カードをプレイするたび、バリア[0-9]+を得る$/.test(F('fade')),'フェイダウェイ: '+F('fade'));
eq('polish','毎ターン最初にプレイするカードのダメージとバリアを1.5倍にする');eq('centi','通常攻撃ラベルのカードをすべて全体攻撃にする');
eq('strings','自ターン終了時、フィールド1段目のカード1枚までに維持を1ターン付与できる');
ck(/^バリア[0-9]+を得る$/.test(F('river'))&&T.river.en.includes('bomb'),'川の流れのように');
ck(F('chain').startsWith('カードをプレイするたび、敵全体に')&&F('chain').endsWith('ダメージを与える'),'チェーンライトニング: '+F('chain'));
ck(D('flameEdge').basic[0].m==F('flameEdge'),'炎の刃角: 面と詳細が同じ現在ダメージ');
// ---- 6種のバフ・デバフ: Lv n = 10n% ----
{const o={st:{}};lvAdd(o,'up',3,1);ck(Math.abs(mulBox(o,null)-1.3)<1e-9,'増強Lv3=+30%');
 const q={st:{}};lvAdd(q,'down',2,1);ck(Math.abs(mulBox(q,null)-.8)<1e-9,'弱化Lv2=-20%');
 const r={st:{}};lvAdd(r,'ddown',4,1);ck(Math.abs(takenBox(r)-1.4)<1e-9,'被ダメージ増加Lv4=+40%');
 const s={st:{}};lvAdd(s,'dred',3,1);ck(Math.abs(takenBox(s)-.7)<1e-9,'被ダメージ減少Lv3=-30%');
 const u={st:{}};lvAdd(u,'bup',2,1);ck(Math.abs(barBox(u)-1.2)<1e-9,'バリア強化Lv2=+20%');
 const w={st:{}};lvAdd(w,'bdown',5,1);ck(Math.abs(barBox(w)-.5)<1e-9,'バリア脆化Lv5=-50%');
 const z={st:{}};lvAdd(z,'up',12,1);ck(Math.abs(mulBox(z,null)-2.2)<1e-9,'Lvの上限なし(Lv12=+120%)')}
// ---- 新カードの仕組み ----
{const e0=G.es[0];G.en=5;G.pc=0;
 const c=mk('dam',0);P.pb=[];await useCard(c);ck(P.pb.length==1&&P.pb[0].t===Infinity,'止水壁: ターン制限なし(破壊されるまで)');P.pb=[];
 {const k=mk('wit',0);move(k,'disc');const e=G.en;await bomb(k);ck(G.en==e+1&&k.z=='disc','誘爆: 捨てられると無料でプレイされ、捨て札へ');
  const k2=mk('wit',0);k2.en.push('vanish');move(k2,'disc');await bomb(k2);ck(k2.z=='gone','誘爆: 消滅付きは消滅')}
 {const k=mk('poke',0);move(k,'disc');const e=G.en;await bomb(k);ck(G.en==e&&k.z=='disc','誘爆なしのカードは何も起きない')}
 {e0.bl=50;e0.hp=e0.mhp;const k=mk('hook',0);await useCard(k);ck(e0.bl==50&&e0.hp<e0.mhp,'星座の鉤: バリアを無視してHPに直接ダメージ');e0.bl=0}
 {e0.hp=e0.mhp;e0.bl=0;G.dots=[];const k=mk('nitro',0);await useCard(k);const h1=e0.hp;ck(h1<e0.mhp&&G.dots.length==1,'硝炎: プレイした瞬間に1回');
  await dotsTick();ck(e0.hp==h1,'硝炎: プレイしたターンの敵ターン開始時は当たらない');
  for(let i=0;i<4;i++)await dotsTick();const per=e0.mhp-h1;ck(e0.mhp-e0.hp==per*5&&G.dots.length==0,'硝炎: 合計5回で終わる')}
 {G.en=5;G.pc=0;const k=mk('oneMag',0);G.en=4;ck(cost('take',k)==4,'ワン・マガジン: コストALL=持っているスタミナ全部');ck(fx(k)==amt(k)+'ダメージを与え、使ったスタミナが多いほど威力が上がる'&&val(k.pw[0])==720,'ワン・マガジン: 技威力180%×スタミナ4=720%')}
 {G.pas=[];const k=mk('centi',0);await useCard(k);const p=mk('poke',0);ck(/^敵全体に/.test(fx(p)),'ムカデ足: 通常攻撃が全体攻撃になる('+fx(p)+')');G.pas=[]}
 {G.pas=[];G.polDone=0;await useCard(mk('polish',0));const a=mk('poke',0);const base=amt(a)/1.5;G.polDone=1;ck(Math.abs(amt(a)-base)<=1,'恒久研磨: 最初のカードを使うと消費される');G.polDone=0;G.pas=[]}
 {G.pas=[];G.p3=0;const a=mk('wit',0);await useCard(a);ck(G.p3==1,'世紀の逃避行: コスト3以上のカードを数える');ck(blkPlayed(mk('escape',0),200)>0,'世紀の逃避行: バリア出力200×枚数');G.p3=0}
 {G.pas=[];G.en=9;const bef=P.bl;await useCard(mk('fade',0));const b0=P.bl;await useCard(mk('dfS',0));ck(P.bl>b0+0,'フェイダウェイ: カードをプレイするたびバリアを得る');G.pas=[]}
 {const f=mk('jump',0);G.later=[];P.bl=0;await useCard(f);ck(G.later.length==1&&P.bl>0,'ジャンプ: 即時と次の自ターン開始時にバリア');G.later=[]}
 ck(T.bilaster.en.includes('bomb')&&SPECIES[3].cards.some(r=>r[0]=='bilaster'&&val(r[1])==2),'ビラスター: 初期カード(キャラD・2枚)・誘爆付き');
 ck(!T.meteor.lab.includes('試作')&&!RPOOL.some(s=>s.id=='meteor'),'常温メテオ: 試作ラベルなし・レアプールから除外');
 ck(['upT','upT2','downT'].every(id=>!T[id].lab.includes('試作')),'増強Lv1・Lv2・弱化Lv1: 試作ラベルなし');
 ck(PARTY.every(o=>!appear('momo',o))&&PARTY.every(o=>!appear('bilaster',o))&&PARTY.every(o=>!appear('meteor',o)),'桃鎧ビーム・ビラスター・常温メテオは報酬・ショップ・遠征に出ない');
 ck(['force','polish','centi'].every(id=>RPOOL.some(s=>s.id==id)),'新しいレア3枚はレアプールにある')}
// ---- 開発画面: カード面(拡大)↔詳細の切り替え ----
{const app={innerHTML:''};document.getElementById=()=>app;const ids=devIds();let miss=[];
 ids.forEach(id=>{const o=T[id].ops;devCard(id);const a=app.innerHTML;devCard(id,'detail');const d=app.innerHTML;
  if(!a.includes('>カード面<')||!a.includes('>詳細<')||(o&&!a.includes(fxHome(mk(id,0))))||!d.includes('基本効果')&&o)miss.push(id)});
 ck(ids.length==Object.keys(T).filter(id=>!T[id].ask).length&&ids.length>=59&&miss.length==0,'カード一覧→各カード: まずカード面(拡大)、切り替えで詳細('+ids.length+'枚) '+miss.join(','))}
// --- カード面: ラベル・所持キャラを書かない / 式で決まる威力は「〇〇ダメージ+短い式」
{G.en=5;G.pc=0;P.bl=50;const tk=mk('tackle',0),h=cl(tk);
 ck(fx(tk)==amt(tk)+'ダメージを与え、現在のバリア値の40%分が威力になる','カード面: タックル=「〇〇ダメージを与え、(式の一言)」('+fx(tk)+')');
 ck(!h.includes('体術')&&!h.includes('試作')&&!h.includes('('+CH[0].n+')')&&h.includes('タックル'),'カード面(cl): ラベルも所持キャラも書かない('+h+')');
 ck(!/倍/.test(fx(tk)),'カード面: 「〇倍(今は〇)」のような威力表記は出ない');
 ck(Object.keys(T).filter(id=>T[id].ops&&T[id].k!='big').every(id=>{const c=mk(id,0),h=cl(c);return !labShow(c).some(l=>h.includes(l))||c.n.includes(labShow(c).find(l=>h.includes(l)))}),'全カード: 面にラベル名が出ない')}
// --- ホームカード面(式で決まる現在ダメージ・バリアの数字を出さない) / フィールドカード面(今まで通り)
{G.en=5;G.pc=0;P.bl=77;const H=id=>fxHome(mk(id,0)),F=id=>fx(mk(id,0));
 ck(H('tackle')=='ダメージを与え、現在のバリア値の40%分が威力になる','ホームカード面: タックル('+H('tackle')+')');
 ck(H('flameEdge')=='ダメージを与え、スタミナ残量が少ないほど威力が上がる','ホームカード面: 炎の刃角は数字なし('+H('flameEdge')+')');
 ck(/^[0-9]+ダメージを与え、使ったスタミナが多いほど威力が上がる$/.test(F('oneMag')),'フィールドカード面: ワン・マガジン('+F('oneMag')+')');
 ck(Object.keys(T).filter(id=>T[id].ops&&T[id].k!='big').every(id=>{const a=fx(mk(id,0))+'|'+fxHome(mk(id,0));return !/技威力|威力[0-9]|バリア出力|付ける|%÷|%×/.test(a)}),'全カード: 面に意味の分かりにくい威力表記・「付ける」・式(%÷・%×)が出ない');
 ck(!/[０-９]/.test(Object.keys(T).filter(id=>T[id].ops&&T[id].k!='big').map(id=>fx(mk(id,0))).join('')),'全カード: 数字は算用数字');
 ck(fx(mk('beam',0)).includes('ダメージが元の5倍に')&&fx(mk('polish',0)).includes('ダメージとバリアを1.5倍に'),'万事解決ビーム・恒久研磨: 威力でなくダメージ・バリアで書く')
 ck(H('oneMag')=='ダメージを与え、使ったスタミナが多いほど威力が上がる','ホームカード面・フィールドカード面: ワン・マガジン('+H('oneMag')+')');
 ck(H('escape')=='バリアを得て、このターンにプレイしたコスト3以上のカードが多いほどバリアが増える'&&/^バリア[0-9]+を得て、このターンにプレイした/.test(F('escape')),'ホームカード面: 世紀の逃避行('+H('escape')+')');
 ck(!/[0-9]+ダメージ/.test(H('tackle'))&&!/[0-9]+ダメージ/.test(H('flameEdge'))&&!/[0-9]+ダメージ/.test(H('oneMag')),'ホームカード面: 現在ダメージの数字が出ない');
 P.bl=0;const f0=F('tackle');P.bl=200;const f1=F('tackle');ck(f0!=f1&&/^[0-9]+ダメージを与え、現在のバリア値の40%分が威力になる$/.test(f1),'フィールドカード面: タックルは今のバリア値で現在ダメージが変わる('+f0+' → '+f1+')');
 P.bl=300;const r1=cl(mk('tackle',0));P.bl=0;const r2=cl(mk('tackle',0));ck(r1==r2&&!/[0-9]+ダメージ/.test(r1),'報酬・ショップのカード面(cl)は、戦闘終わりのバリア値に左右されない');
 ck(['poke','dfS','jab','crash'].every(id=>H(id)==F(id)),'式のないカードは、ホームカード面もフィールドカード面も同じ')}
}catch(e){__ck(false,'例外 '+e.stack.split('\\n').slice(0,5).join(' / '))}})()`,ctx);
setTimeout(()=>{console.log(out.join('\n'));console.log(ng?ng+' 件NG':'全部OK');process.exit(ng?1:0)},2500);
