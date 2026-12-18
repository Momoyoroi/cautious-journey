/* ===== 【システム系 10/10】チュートリアル TUTD =====
   このファイルだけで、チュートリアルの敵(ステータス・行動)・列数(レーン数)・スタミナ・カード枚数を全部変えられる。数値はすべて仮。
   enemies=チュートリアル専用の敵(起動時に敵表へ登録される。スカウト・図鑑には出ない)。hp・atk・def=ステータス / pt=強さ点 / acts=行動(first=1でそのターン目に必ず出す・nx=次のターンは必ずこの行動。①→②→①…の固定順はこれで作る。nx も first も無い行動は袋方式で出る)
   stages=戦闘の順番(上から順に進む。最後の戦闘に勝つとホームに戻る)
     party=出すキャラの番号(種族表の上から0始まり。0=A) / cols=フィールドの列数(レーン数) / en=1ターンのスタミナ / shufN=全シャッフルが押せるフィールド枚数の上限
     es=出る敵のID(enemies のID) / deck=その戦闘の山札 [[カードID, 持ち主のキャラ番号, 枚数], ...](nullなら前の戦闘の山札を、報酬ごと引き継ぐ)
     reward=勝った後に必ずもらうカード [[カードID, 持ち主のキャラ番号, 枚数], ...](空なら報酬なし) / pick=勝った後に1つ選ぶカード3択(選択肢ごとに [[カードID, 持ち主, 枚数], ...]) / nrPick=pick のあとに1つ選ぶナチュリファクトのID一覧 / nr=その戦闘の前に渡すナチュリファクトのID
     scout=最後の戦闘に勝った後のスカウト(敵表のID。その敵が1体だけ出る) / xp=そのとき一緒にもらうXP(最初の1回だけ)
   追加: enemies に敵を足し、stages に行を足す。負けたら、その戦闘を最初からやり直す。必殺技は出ない。 */
const TUTD={
 enemies:{
  tutXY:{n:'XY',hp:200,atk:30,def:30,pt:0,acts:[{id:'t1',n:'攻撃',pw:100,first:1,nx:'t2',ops:HIT},{id:'t2',n:'攻撃',pw:150,nx:'t1',ops:HIT}]},   // 1戦目の敵(仮称XY)。①技威力100 → ②技威力150 → ①… の順
  tutB:{n:'ケチャラガー',hp:120,atk:18,def:0,pt:4,acts:[{n:'攻撃',pw:100,ops:HIT}]},   // 2戦目の敵(2体)。敵表のケチャラガー(B)の攻撃力36を半分にした仮の値
  tutCult:{n:'エクストリー',hp:300,atk:0,def:0,pt:5,acts:[{n:'ハイ・ヴォルテージ',times:0,first:1,ops:[['st','ritual',16,'敵']]},{n:'攻撃',pw:100,ops:HIT}]}   // 3戦目の敵。敵表のエクストリーと同じ値(Bの敵版が無いので代わり)
 },
 stages:[
  {party:[0],cols:V(3),en:V(5),shufN:V(3),es:['tutXY'],deck:[['poke',0,10],['dfS',0,7],['flameEdge',0,3]],reward:[['dfL',0,2],['inspire',0,2]],nr:[]},
  {party:[0],cols:V(3),en:V(5),shufN:V(3),es:['tutB','tutB'],deck:null,reward:[],pick:[[['crash',0,1]],[['brace',0,2]],[['jab',0,1]]],nrPick:['shoes','wakizashi','bell'],nr:[]},
  {party:[0],cols:V(3),en:V(5),shufN:V(3),es:['tutCult'],deck:null,reward:[],scout:'B',xp:100,nr:[]}
 ]};
