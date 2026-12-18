/* ===== 【システム系 7/9】ボタマーチャ(商人)SHOP =====
   調整: slots=枠の数 / spread=値段のばらつき / rareP・uncP=レア・アンコモンの出る確率 / uncN=アンコモンの1セットの枚数 / price=値段 / rm=カード除去の値段。 */
/* ボタマーチャ(商人): 設定はすべて可変値。item=アイテム枠(未実装)。値段は基準±spreadの一様乱数。カード除去は、基本+加算×これまでの除去回数(遠征全体) */
const SHOP={slots:{card:V(5),up:V(2),nr:V(2),item:V(2)},spread:V(.1),rareP:V(.3),uncP:V(.4),uncN:V(2),price:{common:V(15),uncommon:V(30),rare:V(60),up:V(40),nr:V(80),fr:V(50)},rm:{base:V(20),add:V(10)}};
