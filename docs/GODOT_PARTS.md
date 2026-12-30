# Godot へ移す部品の一覧
`node tools/godot/parts.js` が作る（手で直さない）。読み方と移す順番は [`GODOT.md`](GODOT.md)。カードの数は、強化版をのぞいた種類の数。

## まとめ
| 何 | 全部 | 移した |
|---|---|---|
| カード・敵の行動の部品（`OPS`・`OPX`） | 116 | 40 |
| 威力が変わる数え方（`PWN`。部品 `pwBy` の中身） | 29 | 0 |
| パッシブ（部品 `pass` の中身） | 26 | 0 |
| 敵の特性（表 `ENEMY` の `tr`） | 14 | 0 |
| 敵のモード（`modes`）を持つ敵 | 1 | 0 |
| ナチュリファクト（効果の部品 `NRFX` 41・条件 `NRIF` 19） | 118 | 0 |
| 味方の特性（表 `CTR`。書き方はナチュリファクトと同じ） | 8 | 0 |
| イベント（効果 `EVFX` 41）・オートゲネスの選択肢 | 24・39 | 0 |

## まだの部品（使う数の多い順）
| 部品 | カード | 敵 | 例 |
|---|---|---|---|
| `pass` | 24 |  | チェーンライトニング・フェイダウェイ |
| `pwBy` | 21 |  | ウエイトショット・鉄砲水 |
| `smash` |  | 2 | 敵 ジャックメイト・敵 敵DS(仮) |
| `blockT` |  | 2 | 敵 イルニュール・敵 オオヨイヤミガエリ |
| `recoil` |  | 2 | 敵 遺棄された二曹砲塔・敵 オオヨイヤミガエリ |
| `blockPlayed` | 1 |  | 世紀の逃避行 |
| `dot` | 1 |  | 硝炎 |
| `drain` |  | 1 | 敵 先端性スパイダラス |
| `seal` |  | 1 | 敵 敵LK(仮) |
| `playAll` | 1 |  | カチコミ |
| `playRow1` | 1 |  | 実力行使 |
| `lvUp` | 1 |  | 余韻 |
| `lvDup` | 1 |  | 底力 |
| `ifUp` | 1 |  | 勢い |
| `cutAll` | 1 |  | 大盤振る舞い |
| `blDup` | 1 |  | 二枚重ね |
| `cure` | 1 |  | 深呼吸 |
| `spread` | 1 |  | 連帯責任 |
| `mvPw` | 1 |  | 粉骨ハンマー |
| `addFld` |  | 1 | 敵 ヘヴィ・ブリンカー |
| `stockFill` |  | 1 | 敵 ヘヴィ・ブリンカー |
| `die` |  | 1 | 敵 ロクロリア |
| `addBtm` |  | 1 | 敵 エルドラドーク |
| `tell` |  | 1 | 敵 敵SU(仮) |
| `flick` | 1 |  | 明滅 |
| `xd` | 1 |  | 盟約 |
| `upTop` | 1 |  | 先鋭化 |
| `lvRnd` | 1 |  | ランサムウェア |
| `restOpen` | 1 |  | 謎のカプセル |
| `spill` | 1 |  | 玉突き |
| `sealOwn` | 1 |  | 沈没 |
| `copyTop` | 1 |  | 水増し |
| `onDisc` | 1 |  | 捨て台詞 |
| `back` | 1 |  | 後方宙返り |
| `rowHit` | 1 |  | 乱れ撃ち |
| `carry` | 1 |  | 宵越し |
| `enUp` | 1 |  | 予備電源 |
| `laneCut` | 1 |  | 狩りの執念 |
| `lockTg` | 1 |  | 噛みつき |
| `coBy` | 1 |  | 雷風 |
| `summonOwn` |  | 1 | 敵 敵SU(仮) |
| `summon` |  | 1 | 敵 サイボート |
| `ifTurn` | 1 |  | 万事解決ビーム |
| `fort` | 1 |  | 土の砦 |
| `enL` | 1 |  | 亜空活力炉 |
| `grd` | 1 |  | 光子シールド |
| `reach` | 1 |  | 空間掌握 |
| `shoRnd` | 1 |  | 誘導瘴蜂 |
| `shoIf` | 1 |  | ぶり返し |
| `shoMul` | 1 |  | 悪化 |
| `shoEat` | 1 |  | 外科手術 |
| `shoBlk` | 1 |  | 煙に巻く |
| `noOff` | 1 |  | 大振り |
| `crack` | 1 |  | かち割り |
| `yoko` | 1 |  | 横取り |
| `keepB` | 1 |  | 根を張る |
| `calm` | 1 |  | 様子見 |
| `swap` | 1 |  | 席替え |
| `sortL` | 1 |  | 並べかえ |
| `pty` | 1 |  | 大団円 |
| `anyRow` | 1 |  | 奥の手 |
| `disc3` | 1 |  | 底ざらい |
| `sweep` | 1 |  | 総ざらい |
| `nextCut` | 1 |  | 下ごしらえ |
| `coLeft` | 1 |  | 大仕事 |
| `wide` | 1 |  | エコーストライク |
| `lvDn` | 1 |  | 長引かせる |
| `strip` | 1 |  | 乖離 |
| `killCoin` | 1 |  | ゴールドラッシュ |
| `xchg` | 1 |  | 両替 |
| `ripe` | 1 |  | 大器晩成 |
| `blast` | 1 |  | ドミノ倒し |
| `shoVent` | 1 |  | 換気 |
| `eheal` |  | 1 | 敵 弟茸 |
| `slow` |  | 1 | 敵 ベアトラテール |
| `skip` |  | 1 | 敵 電堆貝ボルタ |

### 威力が変わる数え方（`pwBy`）
`own` ウエイトショット ／ `off` アウトレンジ ／ `lost` 逆上 ／ `stay` 焼け石 ／ `stock` 鉄砲水 ／ `same` デビルバイト ／ `kill` 使命の刃 ／ `up` 全力 ／ `bad` 追い打ち ／ `sho` カランビット ／ `buf` 便乗 ／ `uses` 黒曜爪 ／ `first` 先手 ／ `en0` ／ `full` ／ `half` 容赦無し ／ `atkd` 回転斬り ／ `low` 立て直し ／ `miss` 尺骨剣 ／ `row3` 奥の手 ／ `col` ／ `rowDef` ／ `hand0` ／ `dn` ／ `deck3` ／ `bad1` 乖離 ／ `jam` がらくた投げ ／ `win` 場数 ／ `ri`

### パッシブ（`pass`）
`dannetsu` 断熱圧縮 ／ `shiodamari` 潮だまり ／ `nokori` 残り物には福がある ／ `oyahole` 親特異ホール ／ `erutorio` エルトリオ ／ `jime` 害悪の坩堝 ／ `okimi` 置き土産 ／ `shimi` しみ込む ／ `moya` もやがかり ／ `mawari` 回りが早い ／ `tana` つり棚 ／ `chiritsumo` ちりつも ／ `juuyaku` 重役出勤 ／ `shinki` 心機一転 ／ `katami` 形見 ／ `otaki` お焚き上げ ／ `yoi` ／ `antis` ／ `kichomen` 几帳面 ／ `chain` チェーンライトニング ／ `fade` フェイダウェイ ／ `polish` 恒久研磨 ／ `centi` 百式 ／ `strings` 冷凍保存 ／ `eternal` 永遠なるもの ／ `nori` 調子に乗る

### 敵の特性（`tr`。数字は持っている敵の数）
`minion` 3 ／ `chained` 1 ／ `slower` 1 ／ `mirror` 1 ／ `aide` 1 ／ `noAoe` 1 ／ `leader` 1 ／ `autoCounter` 1 ／ `regen` 1 ／ `startDown` 1 ／ `social` 1 ／ `lonely` 1 ／ `junkOnHit` 1 ／ `minionGuard` 1

## 移した部品（答え合わせずみ）
| 部品 | カード | 敵 | 例 |
|---|---|---|---|
| `hit` | 69 | 50 | 通常攻撃・タックル |
| `tgt` | 64 |  | 通常攻撃・タックル |
| `block` | 28 | 13 | 身構え・防御 |
| `lv` | 18 | 11 | パルプフォビア・増強10%(試) |
| `add` | 4 | 5 | クラッシュ・ハードクラッシュ |
| `ench` | 2 | 4 | 生け簀・ロケットパンチ |
| `gainEn` | 6 |  | 月月火月水木月・機転 |
| `hpCost` | 4 |  | 月月火月水木月・ビーストバースト |
| `onSlide` | 4 |  | 自然放電・置き傘 |
| `ri` | 4 |  | 理力増幅・理論数学 |
| `sho` | 4 |  | 毒づく・瘴気の剣 |
| `mv` | 3 |  | 身構え・スルースキル |
| `enNext` | 2 |  | 寧起性錬金の翼・緊張心 |
| `put` | 2 |  | 風棘の尾・レイピアロ |
| `addDeck` |  | 2 | 敵 サイボート・敵 サイボート・selles |
| `st` | 1 | 1 | ひらめき |
| `pick` | 2 |  | 未の群れ・回れ右 |
| `pwRate1` | 2 |  | 通り雨・万事解決ビーム |
| `riEv` | 2 |  | アルカナの肩・叡智の風 |
| `dry` | 2 |  | ハロウ・見えざる壁 |
| `goneTop` | 2 |  | 身代わり・身辺整理 |
| `staMul` | 1 |  | ワン・マガジン |
| `hitD` | 1 |  | 星座の鉤 |
| `later` | 1 |  | ジャンプ‼︎ |
| `purge` | 1 |  | 虫食い |
| `discOne` | 1 |  | 未の群れ |
| `heal` | 1 |  | 応急手当 |
| `askPt` | 1 |  | 電荷分離 |
| `halve` | 1 |  | 水素爆鳴 |
| `blockKeep` | 1 |  | 止水壁 |
| `shuf` | 1 |  | 自己連続性の破棄 |
| `selfDmg` | 1 |  | ビリビリ |
| `repeat` | 1 |  | 挑発 |
| `rit` |  | 1 | 敵 エクストリー |
| `blkPw` | 1 |  | 置き傘 |
| `toDeck` | 1 |  | 回れ右 |
| `ifSolo` | 1 |  | 通り雨 |
| `endSt` | 1 |  | 墜落 |
| `staPw` | 1 |  | 炎の刃角 |
| `fix` | 1 |  | ピリゼラの援護 |
| `enchK` |  |  |  |

使っているカードも敵も無い部品: `echo` `pw` `pw1` `pwRate` `split` `retop` `riPay` `mdGim` `mdHp` `wall`
