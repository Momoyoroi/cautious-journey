/* ===== 【キャラ系 5/5】スカウトの個体値 SCOUT =====
   調整: box=ボックスの数。star=ステータスの星0〜3ごとの出やすさ(w)と上振れ%(c=中心, r=幅)。
   SCSP=スカウトで仲間になる敵の、味方版のステータス(キーは敵表のID。hp・atk・def)。載っていない敵は SPECIES_DEF の値(HP100・攻撃15・防御15)。名前は敵表の名前そのまま。持ちカード・ラベル・持ち味・必殺技は、今は無し。 */
const SCOUT={box:V(3),star:[{w:V(80),c:V(0),r:V(5)},{w:V(15),c:V(8),r:V(3)},{w:V(4),c:V(14),r:V(3)},{w:V(1),c:V(20),r:V(3)}]};   // box=ボックスの数量。star=各ステータスの星0〜3: w=出る重み, c=上振れ%の中心, r=幅(中心±r%の一様分布)。HP・攻撃力・防御力それぞれで独立に抽選する

const SCSP={buta:{hp:70,atk:10,def:10},B:{hp:90,atk:20,def:12},cult:{hp:130,atk:10,def:10},slime:{hp:75,atk:15,def:15},EV:{hp:132,atk:15,def:15},LJ:{hp:73,atk:15,def:21},spider:{hp:100,atk:15,def:15},merry:{hp:50,atk:5,def:5},volta:{hp:80,atk:15,def:15}};   // 味方版の性能は敵版とは別に決める
