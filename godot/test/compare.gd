extends SceneTree
## 答え合わせ: Web版が作った「答え」(golden.json)と同じ操作をして、1手ごとの状態が同じかを見る。
## 使い方: node tools/godot/check.js(答えを作る → Godot を動かす → くらべる、を1回でやる)
##   Godot だけで動かす時: godot --headless --path godot --script res://test/compare.gd [-- 答えのファイル]

const Battle := preload("res://core/battle.gd")
const Tables := preload("res://core/tables.gd")

const NAMES := ["ターン", "スタミナ", "理力", "HP", "バリア", "持続バリア", "増強など", "コスト減", "チャージ", "敵", "場", "隠れ列", "ストック", "捨て札", "山札", "取り除いた", "乱数", "勝敗"]

var _picks: Array = []


func _init() -> void:
	_main()


func _main() -> void:
	var args := OS.get_cmdline_user_args()
	var path: String = args[0] if not args.is_empty() else "res://test/golden.json"
	var g: Dictionary = Tables.load_all(path)
	var tables := Tables.load_all()
	var ng := 0
	var steps := 0
	var t0 := Time.get_ticks_msec()
	for i in g["cases"].size():
		var b := Battle.new(tables, int(g["cases"][i]["seed"]))
		var r := await _play(b, g["cases"][i])
		b.close()
		steps += r["steps"]
		if r["ng"] != "":
			ng += 1
			if ng <= 3:
				print("ちがう: 戦闘", i, " ", r["ng"])
	var ms := Time.get_ticks_msec() - t0
	print("答え合わせ: 戦闘 %d回・%d手 → %s (%.1f秒)" % [g["cases"].size(), steps, "全部同じ" if ng == 0 else "%d回ちがう" % ng, ms / 1000.0])
	quit(0 if ng == 0 and steps > 0 else 1)


## 選んでもらう時: 答えに書いてある番号を、順に返す
func _ask(_kind: String, _text: String, _list: Array, _n: int, _cancel: bool):
	if _picks.is_empty():
		return -1
	var v = _picks.pop_front()
	if typeof(v) == TYPE_ARRAY:
		return v.map(func(q): return int(q))
	return (null if _kind == "cards" else -1) if int(v) < 0 else int(v)


func _play(b, c: Dictionary) -> Dictionary:
	b.ask = _ask
	var units := {}
	for k in c["units"]:
		units[int(k)] = c["units"][k]
	b.start({"hp": c["hp"], "units": units, "deck": c["deck"]}, c["es"])
	var bad := _diff(b.state_line(), c["h"][0])
	if bad != "":
		return {"steps": 0, "ng": "始めの状態 " + bad}
	for i in c["acts"].size():
		var a: Array = c["acts"][i]
		_picks = a[2].duplicate()
		var what := ""
		match a[0]:
			"use", "stock":
				what = b.lane[int(a[1])][0].id
				await b.take(int(a[1]), a[0])
			"hand":
				what = b.hand[int(a[1])].id
				await b.use_stock(int(a[1]))
			"skill":
				await b.use_skill(int(a[1]))
			"shuf":
				b.shuffle_button()
			"end":
				what = " ".join(b.foes().map(func(e): return e.id + "=" + str(e.act.get("n", ""))))
				await b.end_turn()
		b.events.clear()
		bad = _diff(b.state_line(), c["h"][i + 1])
		if bad != "":
			return {"steps": i, "ng": "%d手目 %s %s %s" % [i + 1, a[0], what, bad]}
	return {"steps": c["acts"].size(), "ng": ""}


func _hash(s: String) -> int:
	var h := 2166136261
	for v in s.to_utf8_buffer():
		h = ((h ^ v) * 16777619) & 0xFFFFFFFF
	return h


## 同じなら空。答えが文(full)なら、どこがちがうかを出す
func _diff(mine: String, want) -> String:
	if typeof(want) != TYPE_STRING:
		return "" if _hash(mine) == int(want) else "(どこがちがうかは node tools/godot/check.js full で出る)"
	if mine == want:
		return ""
	var a := mine.split("|")
	var w: PackedStringArray = want.split("|")
	var r: Array = []
	for i in maxi(a.size(), w.size()):
		var x := a[i] if i < a.size() else ""
		var y := w[i] if i < w.size() else ""
		if x != y:
			r.append("\n   %s  Godot[%s]\n   %s  Web  [%s]" % [NAMES[i], x, "　".repeat(NAMES[i].length()), y])
	return "".join(r)
