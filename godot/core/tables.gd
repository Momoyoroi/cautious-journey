extends RefCounted
## ゲームの表を読む。中身は res://data/tables.json(node tools/export_data.js が、Web版の表から作る。手で直さない)。
## 使い方: var T := Tables.load_all(); T["ENEMY"]["koro"]["hp"]
## JSON の数字は全部 float になるので、数として使う所では int(...) に直す。

const PATH := "res://data/tables.json"


static func load_all(path: String = PATH) -> Dictionary:
	var f := FileAccess.open(path, FileAccess.READ)
	if f == null:
		push_error("表が読めません: " + path)
		return {}
	var d = JSON.parse_string(f.get_as_text())
	if typeof(d) != TYPE_DICTIONARY:
		push_error("表の形がちがいます: " + path)
		return {}
	return d
