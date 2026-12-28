# Exdustry の Godot 版（準備中）

ゲームの本体は、まだ `../index3.html`（Web版）。ここにあるのは、移す時のための骨組みと、仮の戦闘画面。くわしくは [`../docs/GODOT.md`](../docs/GODOT.md)。

## パソコンで開く
1. Godot 4.6 以上を入れる（無料。インストール不要の1ファイル）。
2. Godot を開いて「インポート」→ この `godot` フォルダの `project.godot` を選ぶ。
3. 右上の ▶ を押すと、仮の戦闘画面が動く。
   - 1段目のカードを押すと選ぶ。もう一度押すと使う。敵を押すと、その敵へ使う。ストックの枠を押すと、取っておく。

## 中身
| 場所 | 役目 |
|---|---|
| `core/` | ルール（画面には触らない） |
| `screen/` | 仮の戦闘画面 |
| `data/tables.json` | カードや敵の表。`node tools/export_data.js` が作る（手で直さない） |
| `test/` | Web版と同じ結果になるかの確かめ（`node tools/godot/check.js`） |
