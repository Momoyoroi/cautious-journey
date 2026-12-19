/* ===== 【敵系 1/6】敵表 ENEMY(+HIT) =====
   調整: hp・atk・def=ステータス, pt=強さ点(戦闘開始時の合計で報酬の段階が決まる), acts=行動(技は袋方式: 1周のあいだ全行動を同じ回数ずつ使い、1周したらまた最初から。times=1周で出る回数(省略=1、0=袋に入れない)。pw=技威力%。ops の add=捨て札に加える / addDeck=山札のランダムな位置に加える), tr=特性(33_traits.js)。
   追加: 行を1つ足す(pt も書く)。出す場所は 3_enemy/35_expedition.js の EXP.enc(通常) や 36_course.js。スカウト対象にしないなら noScout:1。 */
/* 敵表: 技はここに書く(times=1周で出る回数, pw=技威力, add=捨て札に加えるカードID, elite=1で強敵) */
const HIT=[['hit','パーティ']];   // 敵の攻撃: パーティにダメージ(攻撃力は行動している敵、威力はその行動のpw)
const ENEMY={
 buta:{n:'ブタルカン',multi:1,hp:60,atk:15,def:0,pt:2,acts:[{n:'攻撃',pw:100,ops:HIT}]},   // チュートリアルで最初に出る弱い雑魚
 A:{n:'敵A',multi:1,hp:4500,atk:5,def:0,pt:5,acts:[{n:'攻撃',pw:100,ops:HIT},{n:'混入',ops:[['add','junk']]}]},
 /* 以下はコースで使う敵(出撃画面にも出す)。HP・攻撃力は、サイボートとの比率(HP×0.2, 攻撃力×0.54)で一度変換した値 */
 B:{n:'ケチャラガー',multi:1,hp:120,atk:36,def:0,pt:4,acts:[{n:'攻撃',pw:100,ops:HIT}]},
 cult:{n:'エクストリー',multi:1,hp:300,atk:0,def:0,pt:5,acts:[{n:'ハイ・ヴォルテージ',times:0,first:1,ops:[['st','ritual',16,'敵']]},{n:'攻撃',pw:100,ops:HIT}]},
 slime:{n:'サイボート',multi:1,hp:70,atk:27,def:0,pt:6,acts:[{n:'攻撃',pw:100,ops:HIT},{n:'混入',ops:[['addDeck','sticky']]}],die:[['summon','slimeS',3,'idle']]},
 slimeS:{n:'サイボート・selles',multi:1,noScout:1,hp:50,atk:13,def:0,pt:1,acts:[{n:'攻撃',pw:100,ops:HIT},{n:'混入',ops:[['addDeck','sticky']]}]},   // 読み: サイボート・セル(細胞のセル+仏語の糞)
 sw:{n:'メイシアコウ',hp:360,atk:60,def:0,pt:12,acts:[{n:'攻撃大',pw:100,ops:HIT},{n:'攻撃小',pw:75,ops:HIT}],onDefPlayed:['mult',.1]},
 /* 2層の敵(仮称)。ops: ['block','自身',出力%]=その敵が自分にバリア、['hit','パーティ',回数,威力%]=威力%を省くと行動のpwを使う。id/nx=「この行動の次のターンは必ずnxの行動」(times:0の行動は、nxからだけ出る。first:1の行動は戦闘の1ターン目に出る)。startBl=戦闘開始時に張るバリア出力%。noScout=スカウト対象にならない(種族データがまだないため) */
 niwa:{n:'ニワギョ',hp:350,atk:30,def:30,pt:5,acts:[{id:'n1',n:'攻撃',pw:100,first:1,nx:'n2',ops:HIT},{id:'n2',n:'連撃',pw:70,cnt:2,nx:'n3',ops:[['hit','パーティ',2]]},{id:'n3',n:'防御',nx:'n1',ops:[['block','自身',100]]}]},   // ①技威力100 → ②技威力70×2 → ③バリア出力100 → ①… の順。強さ点ptは仮
 EV:{n:'敵EV(仮)',noScout:1,hp:230,atk:35,def:20,pt:10,acts:[{id:'e1',n:'攻撃',pw:100,ops:HIT},{id:'e2',n:'連撃',pw:60,cnt:2,ops:[['hit','パーティ',2]]},{id:'e3',n:'防御+攻撃',pw:50,ops:[['block','自身',150],['hit','パーティ']]}]},
 LJ:{n:'敵LJ(仮)',noScout:1,hp:40,atk:21,def:10,pt:5,startBl:500,acts:[{id:'l1',n:'防御',ops:[['block','自身',500]]},{id:'l2',n:'防御+攻撃',pw:100,ops:[['block','自身',500],['hit','パーティ']]},{id:'l3',n:'防御+溜め',nx:'l4',ops:[['block','自身',350]]},{id:'l4',n:'溜め攻撃',times:0,pw:500,ops:HIT}]},
 spider:{n:'先端性スパイダラス',hp:220,atk:35,def:35,pt:5,tr:[['autoCounter',20]],acts:[{id:'a1',n:'攻撃',pw:100,ops:HIT},{id:'a2',n:'なにもしない',ops:[]},{id:'a3',n:'回復',ops:[['eheal','自身',25]]},{id:'a4',n:'バフ',ops:[['st','acUp',1,'自身']]}]},
 merry:{n:'メリーバッド',hp:100,atk:10,def:5,pt:5,tr:[['regen',100]],acts:[{id:'m1',n:'攻撃',pw:100,ops:HIT},{id:'m2',n:'なにもしない',times:2,ops:[]}]},
 volta:{n:'電堆貝ボルタ',hp:80,atk:30,def:40,pt:3,tr:[['startDown',1,1],['social']],acts:[{id:'v1',n:'ビリビリ',ops:[['add','biri']]},{id:'v2',n:'攻撃',pw:100,ops:HIT},{id:'v3',n:'防御',ops:[['block','自身',1000],['skip']]}]},
 party:{n:'敵パーティ',noScout:1,hp:1,atk:0,def:0,pt:0,acts:[]},   // 強敵スポット(2層)。中身は mkParty(23_traits)で作る
 boss:{n:'ノースリーバー',hp:400,atk:108,def:0,pt:20,acts:[{n:'攻撃',pw:100,ops:HIT}],turnBlock:22}};
