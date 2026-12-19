/* ===== チュートリアル(ホームの「チュートリアル」)。戦闘ごとの設定は src/data/4_system/50_tutorial.js の TUTD =====
   流れ: tutStart → tutBattle(戦闘) → 勝ち: 固定報酬(reward)をデッキに足す / カード3択(pick)→ナチュリファクト3択(nrPick)を選ぶ → 次の戦闘(tutNext) / 最後の戦闘に勝ったらスカウト(scout)→「ホームへ」。
   負け: tutBattle をもう一度呼んで、同じ戦闘を最初からやり直す(山札・HPは戦闘前のまま)。
   本編の編成・列数・スタミナ・シャッフル上限は、tutStart で保存し、home() から呼ぶ tutOff で元に戻す。アクティブスキルは出さない(askBar・askAdd・状態画面)。
   CRS(コースの状態)を借りて戦闘を動かす(山札=CRS.deck、ナチュリファクト=CRS.nr)。CRS.tut=今の戦闘の番号。 */
Object.entries(TUTD.enemies).forEach(([id,e])=>{ENEMY[id]={...e,noScout:1,tut:1,pt:V(e.pt)}});   // チュートリアル専用の敵を敵表に登録(スカウト・図鑑には出さない)
let TUTP=null;   // チュートリアル3戦のあとの流れ: null=なし / {b=編成に入れさせる個体の番号, gr=育成を開いたか, set=編成をAだけにしたか}。遠征(コース)を終えるとnull(全部開放)
const tutPh=()=>!TUTP?null:PARTY.includes(TUTP.b)?'exp':'team';   // team=Bを編成に入れるまで(出撃は押せない) / exp=出撃→遠征→コースへ
const tutGr=()=>{if(TUTP)TUTP.gr=1};
let TUT=null;   // null=チュートリアル中ではない / 中は、始める前の本編の値 {party,cols,en,shufN}
const tutSet=s=>{PARTY=[...s.party];CFG.cols.b=val(s.cols);CFG.en.b=val(s.en);CFG.hand.b=val(s.hand);CFG.shufN.b=val(s.shufN)};
const tutOff=()=>{if(!TUT)return;PARTY=TUT.party;CFG.cols.b=TUT.cols;CFG.en.b=TUT.en;CFG.hand.b=TUT.hand;CFG.shufN.b=TUT.shufN;TUT=null;runEnd();
 if(TUTP&&!TUTP.set){TUTP.set=1;PARTY=[0,1]}};   // 3戦のあとホームに戻る時: 編成をレイヨーとコーデンスにして、スカウトした仲間を入れさせる
const tutStart=()=>{TUTP=null;tutOff();runEnd();TUT={party:[...PARTY],cols:CFG.cols.b,en:CFG.en.b,hand:CFG.hand.b,shufN:CFG.shufN.b};
 CRS={seed0:RNG.s,st:0,hp:0,coin:0,miss:0,deck:[],nr:[],tut:0};tutBattle()};
const tutBattle=()=>{const s=TUTD.stages[CRS.tut];tutSet(s);
 if(s.deck)CRS.deck=s.deck.flatMap(([id,o,n])=>Array.from({length:n},()=>mk(id,o)));   // deck=nullなら、前の戦闘の山札をそのまま使う
 (s.nr||[]).forEach(id=>{if(!CRS.nr.includes(id))CRS.nr.push(id)});
 CRS.hp=maxHp();fight(s.es)};
const tutEnd=()=>{if(P.hp<=0){tutBattle();return}   // 負け: 同じ戦闘をやり直す
 if(G.over!='勝利!'||G.trd)return;G.trd=1;   // 報酬は1回だけ
 const s=TUTD.stages[CRS.tut];
 if(CRS.tut+1>=TUTD.stages.length){   // 最後の戦闘: スカウト(あれば)だけ。次はなし(勝利!とホームへ)
  if(s.scout)G.ts={d:rollInd(s.scout),xp:s.xp||0};return}
 if(s.pick&&s.pick.length){G.tp=s.pick.map(l=>l.map(([id,o,n])=>({c:mk(id,o),id,o,n})));return}   // カード3択(1つ選ぶ)
 G.tr=s.reward.map(([id,o,n])=>{for(let j=0;j<n;j++)CRS.deck.push(mk(id,o));return {c:mk(id,o),n}})};
const tutNext=()=>{CRS.tut++;tutBattle()};
const tutPick=i=>{if(!G.tp)return;G.tp[i].forEach(r=>{for(let j=0;j<r.n;j++)CRS.deck.push(mk(r.id,r.o))});G.tp=null;
 const s=TUTD.stages[CRS.tut];if(s.nrPick&&s.nrPick.length){G.tq=s.nrPick;render();return}tutNext()};
const tutPickNr=i=>{if(!G.tq)return;CRS.nr.push(G.tq[i]);G.tq=null;tutNext()};
const tutScout=()=>{if(!G.ts)return;const t=G.ts;G.ts=null;
 const si=SPECIES.findIndex(x=>x.src==t.d.id);let bi=si<0?-1:UNITS.findIndex((u,i)=>u.sp==si&&i>=SP_N0);   // スカウト済みの個体(最初からいる個体は数えない)
 if(bi<0){bi=gainInd(t.d);G.got=[bi];GR.xp+=t.xp}   // すでにスカウト済みなら、仲間もXPも増やさない(やり直しで増え続けないように)
 TUTP={b:bi};   // このあと、ホームで 育成 → 編成(仲間を入れる) → 遠征 の順に青枠で案内する
 render()};
const tutBtn='style="width:80%;margin:3px 0;padding:10px"';
const tutRewUI=()=>{
 if(G.tp)return '<div style="margin:8px 0;font-weight:700">カードを1つ選ぶ</div>'+G.tp.map((l,i)=>'<button class="c '+l[0].c.k+'" '+tutBtn+' onclick="tutPick('+i+')">'+l.map(r=>cl(r.c)+' ×'+r.n).join('<br>')+'</button>').join('');
 if(G.tq)return '<div style="margin:8px 0;font-weight:700">ナチュリファクトを1つ選ぶ</div>'+G.tq.map((id,i)=>{const r=NR.find(x=>x.id==id);return '<button class="c sm" '+tutBtn+' onclick="tutPickNr('+i+')"><b>'+r.n+'</b><br>'+r.d+'</button>'}).join('');
 if(G.ts)return '<div style="margin:8px 0;font-weight:700">スカウト</div><div class="lg">'+indDet(G.ts.d)+'</div>'+(G.ts.xp?'<div class="lg">XP +'+G.ts.xp+'</div>':'')+'<button class="p" style="margin:3px 0" onclick="tutScout()">スカウトする</button>';
 return (G.tr||[]).map(r=>'<div class="c '+r.c.k+'" style="width:80%;margin:3px 0;padding:10px">'+cl(r.c)+' ×'+r.n+'</div>').join('')+'<button class="p" style="margin:3px 0" onclick="tutNext()">決定</button>'};
