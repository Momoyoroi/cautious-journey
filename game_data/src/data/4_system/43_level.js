/* ===== 【システム系 3/9】バフ・デバフ6種のLv表 LVT と 表示名 LVN =====
   調整: LVT=Lv0,1,2…ごとの割合(Lv n = n/10 = 10n%。6種共通。Lvの上限は無し)。LVN=画面に出す名前。LVGOOD=良い効果(文では「得る」。それ以外は悪い効果で「付与する」)。
   up=増強(与ダメージ+) / down=弱化(与ダメージ-) / ddown=被ダメージ増加 / dred=被ダメージ減少 / bup=バリア強化(バリアを得る量+) / bdown=バリア脆化(バリアを得る量-) */
const LVT=Object.fromEntries(['up','down','ddown','dred','bup','bdown'].map(k=>[k,Array.from({length:100},(_,n)=>n/10)]));
const LVN={up:'増強',down:'弱化',ddown:'被ダメージ増加',dred:'被ダメージ減少',bup:'バリア強化',bdown:'バリア脆化'};
const LVGOOD={up:1,dred:1,bup:1};
