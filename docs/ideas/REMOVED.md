# 消した物の控え

本体から消したカードなどの表の行を、そのまま残す（戻す時は `index3.html` の同じ表に貼る）。おまかせ版 `index4.html` には、もともと無い。

## 2026-12-30（ユーザーの指示）
締めの一撃・出ばな・山分け・全放出・総出・尾を引く・手ぶら。部品（`pwBy` の `en0`・`full`・`ri`・`rowDef`・`hand0`・`deck3`、`split`・`riPay`・`echo`、使用条件 `riAny`）は本体に残してある。前のセーブでは、代わりのカード（先手・先手・なぎ払い・ラジオビーム・立て直し・追い打ち・立て直し）になる。
「最後の一枚」は消さずに「大団円」へ作り直した（ID は `saigo` のまま）。

```js
shime:{n:'締めの一撃',k:'sm',lab:['コモン'],co:2,t:'s',pw:[200],ops:[['tgt'],['pwBy','en0',200,120],['hit']]},
UPC shime:{pw:[300],ops:[['tgt'],['pwBy','en0',300,180],['hit']]}
debana:{n:'出ばな',k:'sm',lab:['コモン'],co:2,t:'s',pw:[200],ops:[['tgt'],['pwBy','full',200,175],['hit']]},
UPC debana:{pw:[300],ops:[['tgt'],['pwBy','full',300,260],['hit']]}
yamawake:{n:'山分け',k:'sm',lab:['コモン'],co:2,t:'a',pw:[320],ops:[['split',320],['hit','敵全体']]},
UPC yamawake:{pw:[480],ops:[['split',480],['hit','敵全体']]}
zenhou:{n:'全放出',k:'sm',lab:['アンコモン','理術'],co:0,t:'a',pw:[0],req:'riAny',ops:[['pwBy','ri',0,165],['riPay'],['hit','敵全体']]},
UPC zenhou:{ops:[['pwBy','ri',0,250],['riPay'],['hit','敵全体']]}
soude:{n:'総出',k:'df',lab:['コモン'],co:2,t:'b',pw:[85],ops:[['pwBy','rowDef',85,85],['block']]},
UPC soude:{pw:[135],ops:[['pwBy','rowDef',135,135],['block']]}
ohiki:{n:'尾を引く',k:'sm',lab:['コモン'],co:1,t:'s',pw:[70],ops:[['tgt'],['hit'],['echo']]},
tebura:{n:'手ぶら',k:'df',lab:['コモン'],co:1,t:'b',pw:[95],ops:[['pwBy','hand0',95,65],['block']]},
UPC tebura:{pw:[140],ops:[['pwBy','hand0',140,100],['block']]}
// 作り直す前の「最後の一枚」
saigo:{n:'最後の一枚',k:'sm',lab:['レア'],co:2,t:'s',pw:[200],ops:[['tgt'],['pwBy','deck3',200,400],['hit']]},
UPC saigo:{pw:[300],ops:[['tgt'],['pwBy','deck3',300,600],['hit']]}
```

## 2026-12-29（ユーザーの指示）
消した所：表 `T`・`UPC`（強化版）・`RSET`（枚数）・`SPECIES` の `plus`（出るキャラ）・`NBR`（名前の切れ目）・表 `NR`。
部品（`pwBy` の `col`・`dn`、`retop`、`NRWN.alt`）は、本体に残してある。前のセーブのカードは、表 `OLDC` で代わりのカード（縦読み→手負い狙い、どさくさ→お焚き上げ、出直し→タックル）になる。

```js
 {id:'kougo',n:'交互信号',d:'直前に使ったカードと違う種類のカードの威力を10%上げる',v:V(1.1),pwMul:{when:'alt'}},
 tateyomi:{n:'縦読み',k:'sm',lab:['アンコモン'],co:1,t:'s',pw:[65],ops:[['tgt'],['pwBy','col',65,55],['hit']]},
 denaoshi:{n:'出直し',k:'sm',lab:['コモン'],co:1,t:'s',pw:[105],ops:[['tgt'],['hit'],['retop']]},
 dosakusa:{n:'どさくさ',k:'sm',lab:['アンコモン'],co:1,t:'s',pw:[60],ops:[['tgt'],['pwBy','dn',60,20],['hit']]},
/* UPC */
 tateyomi:{pw:[100],ops:[['tgt'],['pwBy','col',100,80],['hit']]},dosakusa:{pw:[90],ops:[['tgt'],['pwBy','dn',90,25],['hit']]},   // 出直しは、きまり(威力×1.5)のまま
/* RSET */
 tateyomi:V(2),dosakusa:V(2)   // 出直しは3枚
/* 出るキャラ */
 // 縦読み: ケチャラガー・ドクガヨウ / どさくさ: ケチャラガー・ドクガヨウ / 出直し: タイヤレス・ジャックメイト
```

## 2026-12-29 オートゲネスの仮の12種と「道の目的」
ユーザーの案5体に置き換えた。安全・道の目的・代償から1つずつ、3つを出していた。

```js
const GATE={n:'オートゲネス',tx:['3つの中から、1つを選んで受け取る。'],op:{   // tx=情景の文(層の順。足りなければ最初に戻る)
 mhp:{g:'safe',n:'最大HPを{数}上げる',fx:'maxHp',v:V(8)},
 up:{g:'safe',n:'カードを1種選んで強化する',fx:'up',ng:'強化できるカードがない'},
 rm:{g:'safe',n:'カードを1枚選んで除去する',fx:'rm',ng:'カードがない'},
 coin:{g:'safe',n:'養貨{数}を得る',fx:'coin',v:V(45)},
 gElite:{g:'goal',n:'次に中ボスを倒した時、カード報酬が全部レアになる\nこの層の間だけ',s:'中ボスを倒す→カード報酬がレア',fx:'goal',t:'sw',need:V(1)},
 gShop:{g:'goal',n:'次のボタマーチャの品物が、全部半額になる\nこの層の間だけ(除去の値段はそのまま)',s:'ボタマーチャに行く→半額',fx:'goal',t:'shop',need:V(1),v:V(50)},
 gEv:{g:'goal',n:'イベントスポットを{数}つ回ると、ナチュリファクトを1つ得る\nこの層の間だけ',s:'イベントを回る→ナチュリファクト',fx:'goal',t:'ev',need:V(2)},
 gWin:{g:'goal',n:'敵スポットで{数}回勝つと、ナチュリファクトを1つ得る\nこの層の間だけ',s:'敵スポットで勝つ→ナチュリファクト',fx:'goal',t:'b',need:V(5)},
 kNr:{g:'risk',n:'ナチュリファクトを1つ得る\nデッキに{カード}を{数}枚加える',fx:'nrDust',v:V(2),card:'junk',ng:'得られるナチュリファクトがない'},
 kRare:{g:'risk',n:'レアカードを1つ選んで得る\n最大HPが{数}減る',fx:'rareHp',v:V(8),v2:V(3),ng:'得られるレアカードがない'},
 kCoin:{g:'risk',n:'養貨{養貨}を得る\nHPを{数}失う',fx:'coinHp',v:V(25),v2:V(110),ng:'HPが足りない'},
 kUp:{g:'risk',n:'ランダムなカード{数}種を強化する\nこの層の中ボスと層ボスのHPが{割合}%増える',fx:'upHard',v:V(3),v2:V(10),ng:'強化できるカードがない'}}};
function gateNew(e){const m=mpCnt(e.M,-1,0),ok=k=>{const o=GATE.op[k],f=EVFX[o.fx];return o.g=='goal'?m[o.t][1]>=val(o.need):!f.can||f.can({},o)},out=[];
 ['safe','goal','risk'].forEach(g=>{const f=x=>Object.keys(GATE.op).filter(k=>GATE.op[k].g==x&&ok(k)&&!out.includes(k)),a=f(g).length?f(g):f('safe');if(a.length)out.push(a[rand()*a.length|0])});e.gate=out;e.g0=1}
/* 道の目的: CRS.ex.goal={id,n=回った数}。できごと(中ボスに勝った 'sw'・敵スポットで勝った 'b'・イベントに入った 'ev'・店の品がそろった 'shop')のたびに呼ぶ。達成した時だけ、その目的の行を返す */
function goalHit(t){const x=CRS&&CRS.ex,g=x&&x.goal,o=g&&GATE.op[g.id];if(!o||o.t!=t)return null;if(++g.n<val(o.need))return null;delete x.goal;return o}
const goalNr=()=>{const a=nrPool();if(!a.length)return;const r=a[rand()*a.length|0];nrGet(r.id,'イベント');nrShow(r)};
const goalTx=()=>{const g=CRS.ex.goal,o=g&&GATE.op[g.id];return o?o.s+(val(o.need)>1?' '+g.n+'/'+val(o.need):''):''};
/* EVFX */
 goal:{txt:(e,o)=>({数:val(o.need)}),go:(e,o)=>{CRS.ex.goal={id:Object.keys(GATE.op).find(k=>GATE.op[k]===o),n:0};evEnd(tf(UTX.イベント.目的,{文:o.s}))}},   // 道の目的を1つ持つ(goalHit)
 rareHp:{can:()=>rewSets(true).length>0,txt:(e,o)=>({数:evPct(o)}),go:(e,o)=>rarePick(o.v2,r=>{const d=evPct(o);CRS.mh=(CRS.mh||0)-d;CRS.hp=Math.min(CRS.hp,maxHp());evEnd(tf(UTX.イベント.得た,{名前:T[r.id].n+'×'+r.n}),tf(UTX.イベント.最大HP減,{数:d}))})},   // 選んだ時に最大HPが減る(戻れば減らない)
 coinHp:{can:(e,o)=>CRS.hp>evLs(o),txt:(e,o)=>({数:evLs(o),養貨:val(o.v2)}),go:(e,o)=>{const d=evLs(o);CRS.hp-=d;CRS.coin+=val(o.v2);evEnd(tf(UTX.イベント.得た,{名前:'養貨'+val(o.v2)}),tf(UTX.イベント.失った,{数:d}))}},
 upHard:{can:()=>upIds().length>0,txt:(e,o)=>({数:val(o.v),割合:val(o.v2)}),go:(e,o)=>{const t=[];for(let i=0;i<val(o.v);i++){const L=upList().filter(x=>!t.some(q=>q.id==x.id));if(!L.length)break;const x=L[rand()*L.length|0];applyOpt(x,'イベント');t.push(x)}CRS.ex.eHp=val(o.v2);evEnd(tf(UTX.イベント.強化した,{名前:t.map(x=>T[x.id].n+'×'+x.k).join('、')}),tf(UTX.イベント.手ごわい,{数:val(o.v2)}))}}};
```
