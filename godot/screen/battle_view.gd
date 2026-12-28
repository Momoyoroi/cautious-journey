extends Control
## 仮の戦闘画面。見た目は本番用ではなく、「ルール(core/battle.gd)と画面を、どうつなぐか」の見本。
##
## 1. 画面は b の中身を読んで並べるだけ。計算は全部 b にまかせる
## 2. 操作すると await b.take(…) などを呼ぶ → 起きたことが b.events にたまる → _play_events() が順に見せる → _draw_all() で並べ直す
## 3. 効果の途中でカードや敵を選ばせる時は、b から _ask() が呼ばれる。候補が光り、押した番号を返す

const Battle := preload("res://core/battle.gd")
const Tables := preload("res://core/tables.gd")

const FIGHTS := [["hari"], ["koro", "nume"], ["B", "B"], ["LJ", "hosan"], ["KR", "MN"]]   ## 勝つと次の組へ
const COL := {"オフェンス": Color("2d6bd1"), "ディフェンス": Color("7a4fcf"), "アビリティ": Color("2f9a6a"), "パッシブスキル": Color("c98a1c"), "妨害": Color("6b6f7a")}
const CHARA := [Color("e8704f"), Color("d9b23c"), Color("49a0e6"), Color("a779e0")]
const YEL := Color("ffd94a")

signal picked(i: int)

var T := {}
var b
var fight := 0
var sel := {}                ## 選んでいるカード {k:"lane"|"hand", i:番号}
var pre := -1                ## 先に選んだ敵(対象を聞かれた時に、すぐ答える)
var busy := false
var asking := {}             ## 選んでもらっている時 {kind, list}
var speed := 1.0             ## 演出の速さ(0=待たない)
var font := SystemFont.new()
var layer: Control           ## 並べ直すたびに作り直す部分
var fx: Control              ## 数字などが飛ぶ部分(作り直さない)
var place := {}              ## 物の番号 → 画面の場所(演出の出る所)


func _ready() -> void:
	font.font_names = PackedStringArray(["Hiragino Sans", "Yu Gothic UI", "Meiryo", "Noto Sans CJK JP", "Noto Sans JP"])
	font.font_weight = 700
	T = Tables.load_all()
	layer = _full(Control.new())
	fx = _full(Control.new())
	new_fight(int(Time.get_unix_time_from_system()))


func _full(c: Control) -> Control:
	c.set_anchors_preset(Control.PRESET_FULL_RECT)
	c.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(c)
	return c


## はじめの4体と、はじめのデッキで戦う(Web版と同じ計算)
func new_fight(seed_value: int) -> void:
	if b != null:
		b.close()
	b = Battle.new(T, seed_value)
	b.ask = _ask
	var units := {}
	var deck: Array = []
	var hp := 0
	for o in 4:
		var u: Dictionary = T["UNITS"][o]
		var s: Dictionary = T["SPECIES"][int(u["sp"])]
		units[o] = {"atk": roundi(s["atk"] * u["mul"]["atk"]), "def": roundi(s["def"] * u["mul"]["def"]), "sp": int(u["sp"])}
		if T["ASK"].has(str(int(u["sp"]))):
			units[o]["ask"] = T["ASK"][str(int(u["sp"]))]["need"]
		hp += roundi(s["hp"] * u["mul"]["hp"])
		for c in s["cards"]:
			for i in int(c[1]):
				deck.append([c[0], o])
	b.start({"hp": hp, "units": units, "deck": deck}, FIGHTS[fight % FIGHTS.size()])
	b.events.clear()
	sel = {}
	_draw_all()


# ---------- 操作 ----------

func _do(f: Callable) -> void:
	if busy:
		return
	busy = true
	await f.call()
	sel = {}
	pre = -1
	await _play_events()
	busy = false
	_draw_all()


func tap_card(k: String, i: int) -> void:
	if not asking.is_empty():
		return
	if sel == {"k": k, "i": i}:
		use_selected(-1)
	else:
		sel = {"k": k, "i": i}
		_draw_all()


func tap_enemy(i: int) -> void:
	if asking.get("kind") == "enemy":
		picked.emit(asking["list"].find(b.es[i]))
	elif asking.is_empty() and not sel.is_empty():
		use_selected(i)


func use_selected(enemy: int) -> void:
	if sel.is_empty() or b.over != "":
		return
	var s := sel
	pre = enemy
	_do(func():
		if s["k"] == "lane":
			await b.take(s["i"], "use")
		else:
			await b.use_stock(s["i"]))


func tap_stock() -> void:
	if sel.get("k") == "lane" and asking.is_empty():
		var i: int = sel["i"]
		_do(func(): await b.take(i, "stock"))


## b から呼ばれる: 選んでもらう。答えは番号(やめる=-1)
func _ask(kind: String, text: String, list: Array, n: int, cancel: bool):
	if kind == "enemy" and pre >= 0 and list.has(b.es[pre]):
		return list.find(b.es[pre])
	await _play_events()
	var got: Array = []
	for k in n:
		asking = {"kind": kind, "list": list, "got": got, "text": text, "cancel": cancel}
		_draw_all()
		var i: int = await picked
		asking = {}
		if i < 0:
			return null if kind == "cards" else -1
		got.append(i)
	return got if kind == "cards" else got[0]


# ---------- 起きたことを順に見せる ----------

func _play_events() -> void:
	var list: Array = b.events.duplicate()
	b.events.clear()
	for e in list:
		match e["k"]:
			"hurt":
				if e["x"]["d"] > 0:
					_pop(e["x"]["o"].uid, str(e["x"]["d"]), Color("ff5a4a"))
					await _wait(0.12)
				elif e["x"]["bk"] > 0:
					_pop(e["x"]["o"].uid, "防いだ", Color("9fd4ff"))
					await _wait(0.12)
			"gotBlock":
				_pop(e["x"]["o"].uid, "+" + str(e["x"]["n"]), Color("6db7ff"))
				await _wait(0.1)
			"enemyBefore":
				_pop(e["x"].uid, str(e["x"].act.get("n", "")), Color.WHITE)
				await _wait(0.25)


func _wait(t: float) -> void:
	if speed > 0:
		await get_tree().create_timer(t / speed).timeout


## 数字が上へ飛んで消える
func _pop(uid: int, text: String, c: Color) -> void:
	var l := _text(fx, text, place.get(uid, Vector2(200, 60)) - Vector2(60, 20), Vector2(120, 44), 34, c)
	l.add_theme_constant_override("outline_size", 8)
	l.add_theme_color_override("font_outline_color", Color("101820"))
	var w := create_tween()
	w.tween_property(l, "position:y", l.position.y - 46, 0.5).set_trans(Tween.TRANS_QUAD).set_ease(Tween.EASE_OUT)
	w.parallel().tween_property(l, "modulate:a", 0.0, 0.25).set_delay(0.35)
	w.tween_callback(l.queue_free)


# ---------- 並べる ----------

func _box(c: Color, r := 10, line := Color.TRANSPARENT, w := 0) -> StyleBoxFlat:
	var s := StyleBoxFlat.new()
	s.bg_color = c
	s.set_corner_radius_all(r)
	s.border_color = line
	s.set_border_width_all(w)
	return s


func _panel(p: Control, pos: Vector2, sz: Vector2, s: StyleBox) -> Panel:
	var x := Panel.new()
	x.position = pos
	x.size = sz
	x.mouse_filter = Control.MOUSE_FILTER_IGNORE
	x.add_theme_stylebox_override("panel", s)
	p.add_child(x)
	return x


func _text(p: Control, t: String, pos: Vector2, sz: Vector2, px: int, c := Color.WHITE, al := HORIZONTAL_ALIGNMENT_CENTER) -> Label:
	var l := Label.new()
	l.text = t
	l.clip_text = true
	l.position = pos
	l.size = sz
	l.horizontal_alignment = al
	l.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	l.mouse_filter = Control.MOUSE_FILTER_IGNORE
	l.add_theme_font_override("font", font)
	l.add_theme_font_size_override("font_size", px)
	l.add_theme_color_override("font_color", c)
	p.add_child(l)
	return l


func _button(pos: Vector2, sz: Vector2, s: StyleBox, f: Callable, on := true) -> Button:
	var x := Button.new()
	x.position = pos
	x.size = sz
	for k in ["normal", "hover", "pressed", "disabled", "focus"]:
		x.add_theme_stylebox_override(k, s)
	x.disabled = not on
	x.pressed.connect(f)
	layer.add_child(x)
	return x


func _bar(p: Control, pos: Vector2, sz: Vector2, now: float, top: float, c: Color) -> void:
	_panel(p, pos, sz, _box(Color("0a1116"), 5))
	if now > 0:
		_panel(p, pos + Vector2(2, 2), Vector2(maxf(6, (sz.x - 4) * now / top), sz.y - 4), _box(c, 4))


func _draw_all() -> void:
	for c in layer.get_children():
		c.queue_free()
	var w := size.x
	var h := size.y
	_panel(layer, Vector2.ZERO, size, _box(Color("14303a"), 0))
	_panel(layer, Vector2.ZERO, Vector2(w, 60), _box(Color("0c1b22"), 0))
	# 上の行: HP・バリア・受けるダメージ・ターン
	_bar(layer, Vector2(60, 10), Vector2(270, 20), b.me.hp, b.me.mhp, Color("5ac26a"))
	_text(layer, "HP %d/%d" % [b.me.hp, b.me.mhp], Vector2(60, 30), Vector2(270, 26), 19, Color.WHITE, HORIZONTAL_ALIGNMENT_LEFT)
	_text(layer, "バリア %d" % b.me.bl, Vector2(350, 12), Vector2(130, 34), 22, Color("8cc8ff"))
	_text(layer, "敵の攻撃 %d" % _incoming(), Vector2(490, 12), Vector2(170, 34), 22, Color("ff8a7a"))
	_text(layer, "ターン %d" % b.turn, Vector2(w - 170, 12), Vector2(140, 34), 22)
	var tip: String = asking.get("text", "") if not asking.is_empty() else (b.msg if b.msg != "" else ("" if sel.is_empty() else "もう一度押すと使う・敵を押すとその敵へ・ストックを押すと取っておく"))
	_text(layer, tip, Vector2(240, 64), Vector2(w - 480, 30), 18, YEL)
	place[b.me.uid] = Vector2(200, 180)
	for i in 4:
		_panel(layer, Vector2(60 + i * 66, 140 + (i % 2) * 26), Vector2(58, 110), _box(CHARA[i], 28))
		_text(layer, str(T["UNITS"][i]["n"]).left(1), Vector2(60 + i * 66, 140 + (i % 2) * 26), Vector2(58, 110), 30)
	_draw_enemies(w)
	_draw_lanes(w, h)
	# 左下: スタミナ・ストック
	_panel(layer, Vector2(150, h - 262), Vector2(76, 76), _box(Color("101d24"), 38, Color("ffae1a"), 6))
	_text(layer, str(b.en), Vector2(150, h - 262), Vector2(76, 76), 36)
	for i in 2:
		var p := Vector2(20 + i * 118, h - 170)
		if i < b.hand.size():
			_card(b.hand[i], p, Vector2(110, 150), true, sel == {"k": "hand", "i": i}, tap_card.bind("hand", i))
		else:
			_button(p, Vector2(110, 150), _box(Color("0e222a"), 10, Color("3f6673"), 2), tap_stock)
			_text(layer, "ストック", p, Vector2(110, 150), 18, Color("7fa3ae"))
	# 右下: 山札・捨て札・シャッフル・ターン終了
	_text(layer, "山札 %d" % b.deck.size(), Vector2(w - 230, h - 170), Vector2(96, 34), 19)
	_text(layer, "捨て札 %d" % b.disc.size(), Vector2(w - 230, h - 134), Vector2(96, 34), 19)
	var sh: bool = b.can_shuffle() and not busy
	_button(Vector2(w - 230, h - 90), Vector2(96, 64), _box(Color("275566") if sh else Color("1a2c34"), 12), func(): _do(func(): b.shuffle_button()), sh)
	_text(layer, "シャッフル", Vector2(w - 230, h - 90), Vector2(96, 64), 17, Color.WHITE if sh else Color("6d8089"))
	_button(Vector2(w - 124, h - 134), Vector2(104, 108), _box(Color("22343c"), 52, Color("9fb6be"), 3), func(): _do(func(): await b.end_turn()), not busy and asking.is_empty())
	_text(layer, "ターン\n終了", Vector2(w - 124, h - 134), Vector2(104, 108), 21)
	if asking.get("cancel", false):
		_button(Vector2(w / 2 - 70, 100), Vector2(140, 44), _box(Color("5a2d2d"), 12), func(): picked.emit(-1))
		_text(layer, "やめる", Vector2(w / 2 - 70, 100), Vector2(140, 44), 19)
	if b.over != "":
		_panel(layer, Vector2.ZERO, size, _box(Color(0, 0, 0, 0.6), 0))
		_text(layer, "勝利！" if b.over == "win" else "敗北…", Vector2(0, h / 2 - 90), Vector2(w, 70), 54, YEL)
		_button(Vector2(w / 2 - 110, h / 2), Vector2(220, 60), _box(Color("2d6bd1"), 14), _next)
		_text(layer, "次の戦闘へ" if b.over == "win" else "もう一度", Vector2(w / 2 - 110, h / 2), Vector2(220, 60), 24)


func _next() -> void:
	if b.over == "win":
		fight += 1
	new_fight(b.rng.s)


## 敵の次の行動で受けるダメージの合計(バリアで防ぐ前)
func _incoming() -> int:
	var n := 0
	for e in b.foes():
		n += _act_damage(e) * _act_times(e)
	return n


func _act_damage(e) -> int:
	for q in e.act.get("ops", []):
		if q[0] == "hit":
			return b.rd(b.enemy_attack(e, q[3] if q.size() > 3 and q[3] != null else e.act.get("pw", 0)) * b.taken_box(b.me))
	return 0


func _act_times(e) -> int:
	for q in e.act.get("ops", []):
		if q[0] == "hit":
			return int(q[2]) if q.size() > 2 and q[2] != null else 1
	return 0


func _draw_enemies(w: float) -> void:
	var n: int = b.es.size()
	for i in n:
		var e = b.es[i]
		var p := Vector2(w - 60 - (n - i) * 190, 110)
		place[e.uid] = p + Vector2(80, 100)
		if e.dead:
			continue
		var ok: bool = asking.get("kind") == "enemy" and asking["list"].has(e)
		_button(p + Vector2(0, 62), Vector2(160, 150), _box(Color("37505a"), 60, YEL if ok or (asking.is_empty() and not sel.is_empty()) else Color("1a2c34"), 4), tap_enemy.bind(i))
		var d := _act_damage(e)
		_text(layer, ("%d×%d" % [d, _act_times(e)] if _act_times(e) > 1 else str(d)) if d > 0 else str(e.act.get("n", "")), p + Vector2(0, 0), Vector2(160, 32), 24, Color("ff8a7a") if d > 0 else Color("ffe39a"))
		_bar(layer, p + Vector2(8, 34), Vector2(144, 14), e.hp, e.mhp, Color("e0483c"))
		_text(layer, "%d/%d" % [e.hp, e.mhp] + ("  盾%d" % e.bl if e.bl > 0 else ""), p + Vector2(0, 46), Vector2(160, 24), 16)
		_text(layer, e.n, p + Vector2(0, 62), Vector2(160, 150), 20)


func _draw_lanes(w: float, h: float) -> void:
	var cw := minf(150, (w - 270 - 250) / 5.0)
	var x0 := 270.0
	for j in b.lane.size():
		for r in b.lane[j].size():
			var c = b.lane[j][r]
			var p := Vector2(x0 + j * cw, [h - 262, h - 142, h - 78][r])
			place[c.uid] = p
			var ok: bool = asking.has("list") and asking["kind"] != "enemy" and asking["list"].has(c) and not asking["got"].has(asking["list"].find(c))
			var f: Callable = (func(): picked.emit(asking["list"].find(c))) if ok else tap_card.bind("lane", j)
			_card(c, p, Vector2(cw - 8, [114, 58, 58][r]), r == 0 or ok, ok or (r == 0 and asking.is_empty() and sel == {"k": "lane", "i": j}), f)


func _card(c, p: Vector2, sz: Vector2, on: bool, mark: bool, f: Callable) -> void:
	var col: Color = COL.get(c.t["cat"], Color("55606a"))
	var x := _button(p, sz, _box(col if on else col.darkened(0.45), 9, YEL if mark else col.lightened(0.25), 4 if mark else 1), f, on and not (busy and asking.is_empty()))
	_text(x, str(c.t["n"]), Vector2(30, 2), Vector2(sz.x - 34, 28), 17)
	_panel(x, Vector2(-4, -4), Vector2(32, 32), _box(Color("ffae1a"), 8))
	_text(x, "全" if c.t.has("allE") else str(b.cost(c)), Vector2(-4, -4), Vector2(32, 32), 20, Color("1a1205"))
	if sz.y > 90:
		_text(x, _card_value(c), Vector2(4, 34), Vector2(sz.x - 8, sz.y - 40), 26)


## カードの面の数字(攻撃・バリア)。それ以外は分類の名前
func _card_value(c) -> String:
	for q in c.ops:
		if q[0] == "hit" and (not c.pw.is_empty() or c.t.has("blm")):
			var n := int(q[2]) if q.size() > 2 and q[2] != null else 1
			return "攻 %d" % b.amount(c, false) + ("×%d" % n if n > 1 else "")
		if q[0] in ["block", "blockKeep"] and not c.pw.is_empty():
			return "守 %d" % b.amount(c, true)
	return str(c.t["cat"])
