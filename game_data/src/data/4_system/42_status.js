/* ===== 【システム系 2/9】状態表 ST と 付与表 ENCH =====
   調整: ST=状態の重ね方(stack)と消えるタイミング(end)。ENCH=カードへの付与(コスト減少・消滅・維持など)。
   新しい状態・付与を使うには、効果を起こすコード(08_status.js・12_field.js など)も要る。 */
/* 状態表: stack=重ね方(add加算/set上書き/none重ねない), end=消えるタイミング(通知名) */
const ST={mult:{stack:'add'},vul:{stack:'add'},ritual:{stack:'set'},taunt:{stack:'none',end:['enemyAfter']},disc:{stack:'set',end:['took','turnEnd'],tag:['バフ']},
 stun:{stack:'none'},acUp:{stack:'none',end:['turnEnd'],tag:['バフ']},   // スタン: 設定のみ(持続は未定)
 idle:{stack:'none',end:['turnStart']},   // 行動不能: 次のプレイヤーターン開始で消える
 defUsed:{stack:'add',end:['turnEnd']},   // そのターンに使った防御の枚数(逆罰用)
 nx:{stack:'none',end:['turnEnd']}};   // 次のn回のプレイに効果(NEXT表)。{効果ID:残り回数}を持つ。ターン終了で消える
/* 付与表: 付与(c.en)として、コスト関数・使用後の行き先・スライドに接続済み */
const ENCH={costDown3:{n:'コスト減少Lv3',cd:3},exhaust:{n:'使い捨て',ex:1},keep:{n:'維持',keep:1},vanish:{n:'消滅',ex:1,dv:1},keepT:{n:'維持',keep:1,dur:1},bomb:{n:'誘爆',bomb:1},noStock:{n:'ストック不可',ns:1}};   // dur=文に書くターン数 / bomb=誘爆(カードの効果で捨てられると、スタミナ無しでプレイされる)   // keepT=ターン終了のスライド後に外れる維持   // ex=使った後に消滅, dv=捨てた時も消滅(消滅は両方)
