# tools — 確かめる・調べる・保存する道具

全部 `node tools/〇〇.js`（リポジトリの一番上で）。Playwright と Chromium は、クラウドの作業場所に最初から入っている。

## まず使う物
| やりたいこと | コマンド | 時間 |
|---|---|---|
| **全部の確認** | `node tools/check.js`（`quick`=すぐ終わる分だけ／`all`=おまかせ版・前と同じ動きか・画像の見くらべも） | 約2分半（45秒／5分） |
| **保存**（コミットして、作業ブランチと main へ） | `bash tools/save.sh "変えたこと" [ファイル…]` | 数秒 |
| **場所を探す**（1行がとても長いので、読む前にこれ） | `node tools/toc.js` ／ `node tools/toc.js 名前` | すぐ |
| **ちょっと調べる** | `node tools/ev.js "式"` | 1秒 |
| **画像で見る** | `node tools/shot.js 戦闘 マップ`（1枚の表になる。`-l`=名前の一覧、`-j "名前=コード"`=その場で作る） | 数秒 |
| **直す前と今を画像で見くらべる** | `node tools/shot.js -b HEAD`（変わった画面だけ 前・今・違い で並ぶ） | 約50秒 |

## 1つずつ
| 道具 | 何をするか |
|---|---|
| `test.js` | 回帰テスト（`-v`=全部表示、言葉=その章だけ、`index4.html`=おまかせ版） |
| `ui3.js` | 全画面を9つの大きさで開き、はみ出し・重なり・指の操作・地図を調べる。**画面を足したら、上の一覧 `L` に1行足す**（`shot.js` もこの一覧を使う） |
| `parity.js [版]` | 前の版と今の版を同じ種で自動で遊ばせ、1手ごとの状態が同じかを比べる。コードの整理だけをした時に |
| `oldsave.js [版]` | 前の版のセーブを今の版で読んで、中身が同じか |
| `lint.js` | 使っていない関数・CSS・二重の名前を探す |
| `gen_lists.js` | `LISTS.md` を作る（`index4.html` で `LISTS4.md`） |
| `export_data.js` | 表を `data/*.json` に書き出す |

## 見本帳を確かめる（`mock/`）
`all.js`（175通りの動きを通す）・`frames.js`（コマ送り）・`screens.js`（画面を並べる）・`sound.js`（音の大きさと長さ）・`page.js`（ページの通し）。使い方は各ファイルの1行目と [`../design/ui_mock/README.md`](../design/ui_mock/README.md)。

`mock/parts.js`＝新パーツの案の資料 `design/PARTS.md` を、`design/parts/data.js` から作る。`mock/parts_test.js`＝そのページの確かめ（盤32種をでたらめに遊ぶ・全部開く・横のはみ出し。約40秒）。

## 自動で遊ぶ（`sim/`）
| 道具 | 使い方 | 何が分かるか |
|---|---|---|
| `run.js` | `node tools/sim/run.js index3.html 24 A 0,1,2,3,7,8 -`（A=1層 B=2層 C=3層。最後は味方の番号） | 味方ごとの、1戦で減るHPと勝率 |
| `en.js` | `node tools/sim/en.js index3.html 6 2`（回数、層） | 敵の組ごとの、かかるターンと減るHP |
| `val.js` | `node tools/sim/val.js index3.html 20 B` | カードごとの強さ（通常攻撃を1とした比） |
| `soak.js` | `node tools/sim/soak.js index3.html 60 1`（秒、種） | 本物のボタンをでたらめに押して、エラー・止まる所を探す |

- `ai.js` は自動で遊ぶ頭（1手先を全部試す）。人より弱く、先に仕込むカードを低く見積もる。**「前とくらべてどう変わったか」を見るために使う。**
- 重い道具（test・ui3・soak）は同時に走らせない。CPUの取り合いで「時間切れ」のNGが出る。
- 途中で選ぶ画面・確認の窓を増やしたら、自動の答えも足す：`test.js` の上の方、`parity.js` の `win`、`sim/ai.js`、`sim/soak.js`。忘れると、テストが止まる（ゲームの不具合に見える）。
