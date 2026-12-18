/* ===== 【カード系 1/3】カード(技)表 T =====
   調整: co=コスト, pw=[技威力%](Lvごと), base/mul/need=必殺技のLv表, ops=効果の部品(14_ops.jsのOPSの名前), lab=ラベル。説明文は手書きせず、opsから自動で作る(js/36b_card_text.js)。
   追加: 行を1つ足す。報酬・商人に出すには、ラベル(lab)がキャラの大ラベルに紐付くか all:1(全員共通)。レアは 23_reward_pool.js の RPOOL にも足す。持たせるキャラは 1_chara/11_species.js の cards。
   新しい効果の部品が要る時は 14_ops.js の OPS に1つ足す。 */
/* 技表: o=持ち主, co=コスト, t=種別(s単体/a全体/b バリア), pw=Lvごとの技威力, need=必要ポイント。flame/waveは案2の必殺技(下のSP表で接続)。thunder/healはSP表で接続。axeはEの自動必殺技。revは未使用(効果未定義)で、後のリメイク用に残す */
const T={
 flame:{n:'ほのおの一撃',k:'big',o:0,co:0,t:'s',pw:[],base:400,mul:[1,2.25,3.75,5.5],need:[8,9,10,11],ops:[['tgt'],['hit']]},   // base=Lv1の技威力%, mul=各Lvの倍率(威力=base×mul)
 wave:{n:'みずの波',k:'big',o:1,co:0,t:'a',pw:[],base:140,mul:[1,2.5,4.5,7],need:[6,8,10,12],ops:[['hit','敵全体']]},
 thunder:{n:'かみなり',k:'big',o:2,co:0,t:'s',pw:[],base:380,mul:[1,7],need:[3,15],ops:[['tgt'],['hit']]},
 heal:{n:'いやしの光',k:'big',o:3,co:0,t:'b',pw:[],base:300,mul:[1,2.4],need:[5,7],heal:8,ops:[['block'],['heal']]},   // base=バリアのLv1バリア出力%, heal=最大HPに対する回復%の基準(同じmulを掛ける)
 poke:{n:'通常攻撃',k:'sm',lab:['コモン','通常攻撃'],co:1,t:'s',pw:[100],up:'pokeP',ops:[['tgt'],['hit']]},   // up=強化後のカードID(強化後は別カード。同じラベルを付ける)
 pokeP:{n:'通常攻撃＋',k:'sm',lab:['コモン','通常攻撃'],co:1,t:'s',pw:[130],ops:[['tgt'],['hit']]},   // 威力130は仮
 tackle:{n:'タックル',k:'sm',lab:['コモン','試作','体術'],lv:{'体術':2},co:1,t:'s',pw:[],blm:.4,ops:[['tgt'],['hit']]},   // 今のバリア値×blmで単体攻撃(バリアは減らない)
 crash:{n:'クラッシュ',k:'sm',lab:['コモン','試作','重攻撃術'],lv:{'重攻撃術':1},co:1,t:'s',pw:[160],ops:[['tgt'],['hit'],['add','junk']]},   // 単体攻撃+捨て札にデブリ1枚
 taunt:{n:'挑発',k:'sm',lab:['レア','試作','トリック'],co:2,pw:[],req:'first',en:['keep'],ops:[['tgt'],['repeat']]},   // 敵の直前行動をもう一度(最初のターンは不可、維持付き)
 thunderUp:{n:'電荷分離',k:'sm',lab:['コモン'],co:1,pw:[],ops:[['spPt',2,1]]},   // かみなり(C)のptを1増やすだけ
 junk:{n:'デブリ',k:'jk',co:1,pw:[],ops:[],lab:['妨害'],en:['vanish']},   // 妨害カード: 効果なし・コスト1・消滅付き(k:'jk'は色だけで、ルールには使わない)
 brace:{n:'身構え',k:'sm',lab:['コモン','試作','体術'],lv:{'体術':1},co:1,t:'b',pw:[30],ops:[['mv'],['block']]},
 inspire:{n:'ひらめき',k:'sm',lab:['コモン','試作','理能五科'],co:0,pw:[],req:'ins1',ops:[['st','disc',2]]},   // 1ターン1回(全キャラ合計)
 dfS:{n:'防御',k:'df',lab:['コモン','通常防御'],co:1,t:'b',pw:[100],ops:[['block']]},
 /* 新カード(all:1=全員共通で報酬・商人の候補に出る) */
 dam:{n:'止水壁',k:'df',lab:['コモン','試作','止水'],lv:{'止水':1},co:4,t:'b',pw:[400],ops:[['blockKeep',0]]},
 pulp:{n:'パルプフォビア',k:'sm',lab:['コモン','試作','微小面積'],co:2,t:'s',pw:[500],ops:[['tgt'],['hit'],['lv','ddown',2,2,'パーティ']]},
 chain:{n:'チェーンライトニング',k:'sm',lab:['コモン','試作','ライトニング'],co:3,pas:1,pw:[],en:['vanish'],ops:[['pass','chain',10]]},
 wing:{n:'寧起性錬金の翼',k:'df',lab:['コモン','試作','元素金属'],co:1,t:'b',pw:[500],ops:[['block'],['enNext',4]]},
 discard:{n:'自己連続性の破棄',k:'sm',lab:['レア','試作'],co:1,pw:[],en:['vanish'],ops:[['shuf']]},
 dfL:{n:'防御大',k:'df',lab:['コモン','通常防御'],co:2,t:'b',pw:[240],ops:[['block']]},
 flameEdge:{n:'炎の刃角',k:'sm',lab:['コモン'],tut:1,co:2,t:'s',pw:[250],ops:[['tgt'],['staPw',500],['hit']]},   // チュートリアル専用(tut:1は報酬・ショップに出ない)。技威力%=500÷払う前のスタミナ(最低1)。pw[0]=250は初期値で、カード面を描くたびに、今のスタミナでの値に更新される
 axe:{n:'呻る大斧',k:'big',o:4,co:0,t:'r',pw:[],base:900,mul:[1],need:[3],auto:1,ops:[['hit','敵ランダム']]},   // E専用の必殺技: Lv0/1、3ptで自動発動。t:'r'=単体ランダム(敵を選べない)
 rev:{n:'逆罰',k:'big',lab:['コモン'],co:3,t:'s',pw:[200,220,280],need:[1,2],rev:40},   // rev=防御を使った枚数nごとの攻撃力加算
 focus:{n:'盟約',k:'sm',lab:['コモン','試作','星団祈祷'],lv:{'星団祈祷':1},co:1,pw:[],ops:[['nx','focus',1]]},   // 盟約: 次の攻撃1回に+50%(NEXT表のfocus)
 flip:{n:'スルースキル',k:'sm',lab:['コモン','試作','慧眼'],lv:{'慧眼':1},co:0,pw:[],ops:[['mv']]},   // スルースキル: 選んだ列の一番下を捨てる
  upT:{n:'増強Lv1(試)',k:'sm',co:0,pw:[],lab:['コモン'],ops:[['lv','up',1,3]]},
 upT2:{n:'増強Lv2(試)',k:'sm',co:0,pw:[],lab:['コモン'],ops:[['lv','up',2,2]]},
 downT:{n:'弱化Lv1(試)',k:'sm',co:0,pw:[],lab:['コモン'],ops:[['tgt'],['lv','down',1,3,'敵']]},
 thornTail:{n:'風棘の尾',k:'sm',co:1,pw:[],lab:['コモン','試作','棘'],ops:[['put','thorn',5,2]]},
 thorn:{n:'飛来棘',k:'sm',co:0,t:'s',pw:[25],lab:['コモン','棘'],noRew:1,ops:[['tgt'],['hit']]},
 antis:{n:'アンチセプト',k:'sm',co:1,pw:[],lab:['コモン','試作','CHON'],ops:[['ench','keepT','全']]},
 lbolt:{n:'ライトニングボルト',k:'sm',co:2,t:'a',pw:[60],lab:['コモン','試作','ライトニング'],ops:[['hit','敵全体'],['lv','down',2,1,'敵全体']]},
 h2:{n:'水素爆鳴',k:'sm',co:3,t:'s',pw:[495],lab:['コモン','試作','CHON','燃焼'],ops:[['tgt'],['halve'],['hit']]},
 meteor:{n:'常温メテオ',k:'sm',co:8,t:'a',pw:[2300],lab:['レア'],en:['exhaust'],ops:[['hit','敵全体']]},
 rocket:{n:'ロケットパンチ',k:'sm',co:2,t:'s',pw:[320],lab:['コモン','試作','物的ふるまい'],ops:[['tgt'],['hit'],['ench','exhaust',1]]},
 moon:{n:'月月火月水木月',k:'sm',co:0,pw:[],lab:['コモン','試作','生命力'],ops:[['hpCost',6],['gainEn',2]]},
 /* 以下は開発専用画面で足して試す技(すべてコモン) */
 jab:{n:'ジャブ',k:'sm',co:0,t:'s',pw:[60],lab:['コモン','試作','時空'],lv:{'時空':1},ops:[['tgt'],['hit']]},
 hardCrash:{n:'ハードクラッシュ',k:'sm',co:2,t:'s',pw:[400],lab:['コモン','試作','重攻撃術'],lv:{'重攻撃術':2},ops:[['tgt'],['hit'],['add','junk',3]]},
 tail:{n:'テールストライク',k:'sm',co:1,t:'s',pw:[80],lab:['コモン','試作','尾力'],ops:[['tgt'],['hit'],['block']]},
 rend:{n:'引き裂き',k:'sm',co:1,t:'s',pw:[70],lab:['コモン','試作','ソード'],ops:[['tgt'],['hit','敵',2]]},
  bilaster:{n:'ビラスター',k:'sm',noRew:1,lab:['コモン','インパルスショット'],co:2,t:'a',pw:[80],en:['bomb'],ops:[['hit','敵ランダム',2]]},   // 初期カード(キャラDが2枚)。試作ラベルなし=報酬に出ない
  boomgun:{n:'ブームガン',k:'sm',lab:['コモン','試作','インパルスショット'],co:1,t:'a',pw:[120],ops:[['mv'],['hit','敵全体']]},
  oneMag:{n:'ワン・マガジン',k:'sm',lab:['コモン','試作','インパルスショット'],allE:1,co:0,t:'s',pw:[],ops:[['tgt'],['staMul',180],['hit']]},   // allE=コストALL(スタミナを全部払う)。技威力=180%×払う前のスタミナ
  aqua:{n:'王水',k:'sm',lab:['コモン','試作','止水'],lv:{'止水':2},co:4,t:'a',pw:[],ops:[['lv','ddown',1,1,'敵全体'],['lv','ddown',2,1,'敵全体'],['lv','ddown',3,1,'敵全体'],['lv','ddown',4,1,'敵全体']]},
  nitro:{n:'硝炎',k:'sm',lab:['コモン','試作','CHON','燃焼'],co:3,t:'s',pw:[100],ops:[['tgt'],['dot',5]]},   // dot=プレイ時と、以降の敵ターン開始時に1回ずつ(計5回)の非アタック性ダメージ
  eruption:{n:'イラプション',k:'sm',lab:['コモン','試作','ヒート'],lv:{'ヒート':2},co:5,t:'a',pw:[250],ops:[['hit','敵全体'],['block'],['lv','bup',1,3]]},
  hook:{n:'星座の鉤',k:'sm',lab:['コモン','試作','時空'],lv:{'時空':1},co:1,t:'s',pw:[120],ops:[['tgt'],['hitD']]},   // hitD=非アタック性・バリア無視
  jump:{n:'ジャンプ‼︎',k:'df',lab:['コモン','試作','アクロバット'],co:1,t:'b',pw:[100],ops:[['block'],['later']]},   // later=次の自ターン開始時にも同じバリア
  river:{n:'川の流れのように',k:'df',lab:['コモン','試作','流水'],lv:{'流水':2},co:2,t:'b',pw:[200],en:['bomb'],ops:[['block']]},
  worm:{n:'虫食い',k:'sm',lab:['コモン','試作','多勢'],co:2,pw:[],ops:[['purge','妨害']]},
  wit:{n:'機転',k:'sm',lab:['コモン','試作','賢者'],co:3,pw:[],en:['bomb'],ops:[['gainEn',1]]},
  escape:{n:'世紀の逃避行',k:'df',lab:['コモン','試作','アクロバット'],co:0,t:'b',pw:[],en:['vanish'],ops:[['blockPlayed',200]]},   // このターンにプレイしたコスト3以上のカード数×200
  flock:{n:'未の群れ',k:'sm',lab:['コモン','試作','物的ふるまい'],co:3,pw:[],en:['bomb'],ops:[['pick','*',2,'sel',0,['discOne']]]},
  raid:{n:'カチコミ',k:'sm',lab:['コモン','試作','多勢'],co:4,t:'a',pw:[],ops:[['tgt'],['playAll','通常攻撃']]},
  force:{n:'実力行使',k:'sm',lab:['レア','試作','エンド'],lv:{'エンド':1},co:7,pw:[],ops:[['playRow1']]},
  fade:{n:'フェイダウェイ',k:'df',lab:['コモン','試作','アクロバット'],co:3,pas:1,pw:[],en:['vanish'],ops:[['pass','fade',20]]},
  polish:{n:'恒久研磨',k:'sm',lab:['レア','試作','ソード'],co:7,pas:1,pw:[],en:['vanish'],ops:[['pass','polish',1.5]]},
  centi:{n:'ムカデ足',k:'sm',lab:['レア','試作','応用動作術'],co:4,pas:1,pw:[],en:['vanish'],ops:[['pass','centi',1]]},
  strings:{n:'吊り糸',k:'sm',lab:['コモン','試作','トリック'],co:3,pas:1,pw:[],en:['vanish'],ops:[['pass','strings',1]]},
  momo:{n:'桃鎧ビーム',k:'sm',lab:['コモン'],co:0,t:'a',pw:[10000],ops:[['hit','敵全体']]},   // 開発専用(試作ラベルなし=報酬・ショップ・遠征に出ない)
 beam:{n:'万事解決ビーム',k:'sm',co:3,t:'s',pw:[200],lab:['コモン','試作','アルティメット'],ops:[['tgt'],['ifTurn',20,['pwRate1',400]],['hit']]},
 uturn:{n:'回れ右',k:'sm',co:1,pw:[],lab:['コモン','試作','応用動作術'],ops:[['pick','コモン',1,'sel',1,['toDeck'],'捨て札']]},
 fall:{n:'墜落',k:'sm',co:2,t:'s',pw:[375],lab:['コモン','試作','スマッシュ'],ops:[['tgt'],['hit'],['endSt','バフ']]}};
T.biri={...T.junk,n:'ビリビリ'};   // 妨害カード: 名前以外はデブリと同じ
T.sticky={...T.junk,n:'ねばねば'};   // 妨害カード: 名前以外はデブリと同じ(サイボート系が山札に混ぜる)
