extends RefCounted
## 戦闘1回分の状態とルール。画面(Node)には一切さわらない。
## Web版(index3.html の【ルール】)と同じ順番で動かすので、同じ種・同じ操作なら、1手ごとに同じ状態になる(test/compare.gd で確かめる)。
##
## 使い方:
##   var b := Battle.new(Tables.load_all(), 種)
##   b.ask = Callable(画面, "ask")      # カードや敵を選ばせる時に呼ばれる(下の「選んでもらう」)
##   b.start({"hp":400,"units":{0:{"atk":132,"def":132}},"deck":[["poke",0],…]}, ["koro"])
##   await b.take(レーン, "use") / await b.use_stock(番号) / await b.end_turn() / b.shuffle_button()
##   b.events に「何が起きたか」が順にたまる。画面は、それを順に見せてから消す。

const Rng := preload("res://core/rng.gd")
const Ops := preload("res://core/ops.gd")


## カード1枚
class Card:
	var id := ""
	var o := -1            ## 持ち主(キャラ番号)。-1 = いない
	var uid := 0           ## 固定の番号(画面が「同じカード」と分かるため)
	var t := {}            ## 表の行
	var co := 0            ## コスト
	var pw: Array = []     ## 技威力%
	var pw_add := 0.0      ## 次に使うまでの上乗せ
	var en: Array = []     ## 付いている付与
	var lab: Array = []    ## ラベル
	var ops: Array = []    ## 部品の並び
	var z := ""            ## いる場所: deck / lane / up / hand / disc / gone
	var col := -1          ## レーン
	var stay := 0          ## 1段目に残ったターン数
	var playing := false   ## 使っている途中
	var reserved := false  ## 先に選ばれて、処理を待っている


## 自パーティ1つ、または敵1体
class Unit:
	var id := ""
	var n := ""
	var uid := 0
	var hp := 0
	var mhp := 0
	var bl := 0            ## バリア
	var pb: Array = []     ## 持続バリア [{n,t}]
	var atk := 0.0
	var def := 0.0
	var st := {}           ## 状態 {disc:2, sho:10, …}
	var lv := {}           ## 増強など {up:[{L,t,f}], …}
	var dead := false
	var acts: Array = []   ## 行動の一覧(表の行)
	var act = null         ## 次の行動
	var last = null        ## 直前の行動
	var bag: Array = []    ## 行動の袋(1周ぶん)
	var bag_no := 0
	var first_done := false
	var nx = null          ## 次に必ず行う行動の番号
	var xa := 0.0          ## 上がった攻撃力(ハイ・ヴォルテージ)
	var rit = null


var T := {}                  ## 表
var OPS := {}                ## 部品
var rng: Rng
var ask := Callable()        ## 選んでもらう時に呼ぶ関数
var units := {}              ## 仲間 {キャラ番号:{atk,def,ask(スキルに要るチャージ)}}
var me: Unit
var es: Array = []           ## 敵(倒れた敵も残る)
var lane: Array = []         ## 5レーン。[0]が1段目
var up: Array = []           ## レーンの上の隠れ列
var deck: Array = []         ## 山札。最後が1番上
var hand: Array = []         ## ストック
var disc: Array = []
var gone: Array = []
var turn := 0
var en := 0
var ri := 0                  ## 理力
var charge := {}             ## アクティブスキルのチャージ
var over := ""               ## "" / "win" / "lose"
var seal := {}
var later: Array = []
var used_n := {}             ## 名前ごとの使った回数
var turn_cat := {}           ## このターンに使った分類の枚数
var msg := ""
var events: Array = []
var _uid := 0
var _paid := 0               ## いま払ったコスト
var _enemy_phase := false
var _auto_shuffle := false
var _hooks := {}
var _base := {}              ## 強化版 → 元の番号


func _init(tables: Dictionary, seed_value: int) -> void:
	T = tables
	OPS = Ops.table()
	rng = Rng.new(seed_value)
	for id in T["T"]:
		if T["T"][id].has("up"):
			_base[T["T"][id]["up"]] = id
	_connect_rules()


# ---------- できごと(Web版の on / emit)----------

## f をできごとにつなぐ。layer は表 TIMING の層(省略すると最後)
func on(ev: String, f: Callable, layer: String = "") -> void:
	if not _hooks.has(ev):
		_hooks[ev] = []
	_hooks[ev].append({"f": f, "layer": layer})


func emit_ev(ev: String, x = null) -> void:
	events.append({"k": ev, "x": x})
	if not _hooks.has(ev):
		return
	var layers: Array = T["TIMING"].get(ev, [])
	for i in layers.size() + 1:
		for h in _hooks[ev]:
			var r := layers.find(h["layer"])
			if (layers.size() if r < 0 else r) == i:
				h["f"].call(x)


func _connect_rules() -> void:
	for id in T["ST"]:
		for ev in T["ST"][id].get("end", []):
			on(ev, func(_x): _st_clear(id))
	on("used", func(c): c.pw_add = 0.0)
	on("used", func(c): used_n[base_id(c.id)] = int(used_n.get(base_id(c.id), 0)) + 1)
	on("used", func(c):
		if not c.t.has("ask"):
			turn_cat[c.t["cat"]] = int(turn_cat.get(c.t["cat"], 0)) + 1)
	on("turnStart", func(_x): turn_cat = {}, "準備")
	on("enemyAfter", func(e):
		e.last = e.act
		_voltage(e)
		_turn_block(e))
	on("battleStart", func(_x):
		for e in es:
			_turn_block(e), "敵の付与")


## 使い終わったら呼ぶ(つないだ関数が残って、メモリが片づかなくなるのを防ぐ)
func close() -> void:
	_hooks.clear()
	ask = Callable()


func _st_clear(id: String) -> void:
	me.st.erase(id)
	for e in es:
		e.st.erase(id)


# ---------- 計算 ----------

## 四捨五入(Web版の Math.round と同じ。0.5 は上へ)
func rd(v: float) -> int:
	return int(floor(v + 0.5))


func cfg(k: String) -> int:
	return int(T["CFG"][k])


func base_id(id: String) -> String:
	return _base.get(id, id)


## 攻撃力(表記は元の値の10倍)×技威力%×倍率
func pow_of(stat: float, pw: float, mul: float = 1.0, add: float = 0.0) -> int:
	return rd(((stat + add) / 10.0) * pw / 100.0 * mul)


## 同じ種類の増強などは合計する。上限は表 LVCAP(1つだけで超える物は、そのまま効く)
func lv_top(o: Unit, k: String) -> float:
	var top := 0.0
	var sum := 0.0
	for q in o.lv.get(k, []):
		top = maxf(top, q["L"])
		sum += q["L"]
	return maxf(top, minf(float(T["LVCAP"][k]), sum)) if T["LVCAP"].has(k) else top


func _lvt(o: Unit, k: String) -> float:
	return float(T["LVT"][k][int(lv_top(o, k))])


## 与えるダメージの箱
func mul_box(o: Unit) -> float:
	return maxf(0.0, 1.0 + float(o.st.get("mult", 0)) + (_lvt(o, "up") - _lvt(o, "down")))


## 受けるダメージの箱
func taken_box(o: Unit) -> float:
	return maxf(0.0, 1.0 + float(o.st.get("vul", 0)) + _lvt(o, "ddown") - _lvt(o, "dred"))


## バリアを得る量の箱
func bar_box(o: Unit) -> float:
	return maxf(0.0, 1.0 + _lvt(o, "bup") - _lvt(o, "bdown"))


## カードのダメージ(block=false)かバリア(block=true)の量。pw を渡すと、カードの技威力の代わりにそれで計算する
func amount(c: Card, block: bool, pw := -1.0) -> int:
	var v: int
	if c.t.has("blm"):
		v = rd((me.bl + _pb_sum()) * float(c.t["blm"]) * mul_box(me))
	else:
		var u: Dictionary = units[c.o]
		v = pow_of(float(u["def" if block else "atk"]), (c.pw[0] if pw < 0 else pw) + c.pw_add, bar_box(me) if block else mul_box(me))
	if block:
		return v
	var dd := 0.0
	for k in c.en:
		dd += float(T["ENCH"][k].get("dd", 0))
	return rd(v * maxf(0.0, 1.0 - 0.1 * dd))


func enemy_attack(e: Unit, pw: float) -> int:
	return pow_of(e.atk, pw, mul_box(e), e.xa) + int(e.st.get("xd", 0))


func _pb_sum() -> int:
	return me.pb.reduce(func(a, q): return a + q["n"], 0)


## 払う前のスタミナ(最低1)
func stamina_before() -> int:
	return maxi(1, en + _paid)


# ---------- ダメージ・バリア・増強など ----------

## o が d ダメージを受ける。通常バリア → 持続バリア → HP の順
func receive(o: Unit, d: float, tag = null, pierce := false, raw := false) -> int:
	var v := rd(d) if raw else rd(d * taken_box(o))
	var all := v
	if not pierce:
		var a := mini(o.bl, v)
		o.bl -= a
		v -= a
		for q in o.pb:
			var z := mini(q["n"], v)
			q["n"] -= z
			v -= z
		o.pb = o.pb.filter(func(q): return q["n"] > 0)
	o.hp = maxi(0, o.hp - v)
	emit_ev("hurt", {"o": o, "d": v, "bk": all - v, "tag": tag})
	if o != me and o.hp <= 0 and not o.dead:
		o.dead = true
		emit_ev("killed", o)
	return v


func gain(o: Unit, n: int) -> void:
	o.bl += n
	emit_ev("gotBlock", {"o": o, "n": n})


## 付いた分ごとに別々に持つ(上限の無い種類=疲労だけは、同じ量ならターンを足す)。
## f=敵の行動中に付いた印。その回の締めでは減らさない
func lv_add(o: Unit, k: String, l: float, turns: float) -> void:
	if not o.lv.has(k):
		o.lv[k] = []
	if not T["LVCAP"].has(k):
		for q in o.lv[k]:
			if q["L"] == l:
				q["t"] += turns
				return
	o.lv[k].append({"L": l, "t": turns, "f": _enemy_phase})
	emit_ev("lvGave", {"o": o, "k": k, "L": l, "t": turns})


func _lv_tick(o: Unit) -> void:
	for k in T["LVN"]:
		if not o.lv.has(k):
			continue
		var a: Array = o.lv[k]
		var live: Array = a.filter(func(q): return not q["f"])
		if not T["LVCAP"].has(k) and live.size() > 1:   # 疲労: 効いている分(一番高いもの)だけ減る
			var top = live[0]
			for q in live:
				if q["L"] > top["L"]:
					top = q
			live = [top]
		for q in a:
			q["f"] = false
		for q in live:
			q["t"] -= 1
			if q["t"] <= 0:
				a.erase(q)
		if a.is_empty():
			o.lv.erase(k)


func st_add(o: Unit, id: String, n: float) -> void:
	match T["ST"][id].get("stack", "none"):
		"add":
			o.st[id] = float(o.st.get(id, 0)) + n
		"set":
			o.st[id] = n
		_:
			o.st[id] = 1.0


func sho_of(c: Card, p: float) -> int:
	return maxi(1, pow_of(float(units[c.o]["atk"]), p))


func sho_give(os: Array, n: int) -> void:
	for e in os:
		if not e.dead and n > 0:
			e.st["sho"] = int(e.st.get("sho", 0)) + n


## 瘴気: 敵ターンの始めに、数と同じダメージ(バリア・増減は関係ない)。数は10%減る(最低1)
func _sho_tick() -> void:
	for e in foes():
		var n := int(e.st.get("sho", 0))
		if n == 0 or e.dead:
			continue
		receive(e, n, "nonAtk", true, true)
		if e.dead:
			continue
		var d := maxi(1, int(n / 10.0))
		if n > d:
			e.st["sho"] = n - d
		else:
			e.st.erase("sho")


func ask_add(o: int, n: int) -> void:
	if units.has(o) and units[o].has("ask"):
		charge[o] = mini(int(units[o]["ask"]), int(charge.get(o, 0)) + n)


# ---------- 対象 ----------

func foes() -> Array:
	return es.filter(func(e): return not e.dead)


func targets(x: Dictionary, t, d: String) -> Array:
	match t if t != null else d:
		"敵全体":
			return foes()
		"敵ランダム":
			var a := foes()
			return [a[rng.below(a.size())]] if not a.is_empty() else []
		"パーティ":
			return [me]
	return [x["e"]]


# ---------- 選んでもらう(画面か、答え合わせの側が答える)----------
# ask.call("enemy"|"card"|"cards", 文, 候補の並び, 選ぶ枚数, やめられるか)
#   enemy・card → 番号(やめる=-1) / cards → 番号の並び(やめる=null)

func pick_enemy():
	var a := foes()
	if a.size() < 2:
		return a[0] if a.size() == 1 else null
	var i: int = await ask.call("enemy", "対象の敵を選ぶ", a, 1, true)
	return a[i] if i >= 0 else null


func choose_card(text: String, list: Array, cancel: bool) -> int:
	return await ask.call("card", text, list, 1, cancel)


func choose_cards(text: String, list: Array, n: int, cancel: bool):
	return await ask.call("cards", text, list, n, cancel)


# ---------- カードの居場所 ----------

func make(id: String, o: int) -> Card:
	var c := Card.new()
	_uid += 1
	c.uid = _uid
	c.id = id
	c.t = T["T"][id]
	c.o = -1 if c.t.has("noOwn") else o
	c.co = int(c.t.get("co", 0))
	c.pw = c.t.get("pw", []).duplicate()
	c.en = c.t.get("en", []).duplicate()
	c.lab = c.t.get("lab", []).duplicate()
	c.ops = c.t.get("ops", [])
	return c


func _loc(c: Card) -> Array:
	match c.z:
		"lane":
			return lane[c.col]
		"up":
			return up[c.col]
		"deck":
			return deck
		"hand":
			return hand
		"disc":
			return disc
	return gone


## カードを動かす(1か所で管理)。敵の妨害付与(tmp)は、捨てる・消す・山札へ戻すと消える
func move(c: Card, to: String, col := -1) -> void:
	if to == "deck" or ((to == "disc" or to == "gone") and not c.playing):
		_strip(c)
	if c.z != "":
		_loc(c).erase(c)
	c.z = to
	c.col = col
	_loc(c).append(c)
	emit_ev("moved", {"c": c, "to": to})


func _strip(c: Card) -> void:
	c.en = c.en.filter(func(k): return not T["ENCH"][k].has("tmp"))
	c.playing = false
	c.stay = 0


## 付与の効果を持つか(ex=使い捨て dv=消滅 keep=維持 ns=ストック不可 np=プレイ不可 bomb=誘爆)
func has_en(c: Card, f: String) -> bool:
	return c.en.any(func(k): return T["ENCH"][k].has(f))


func sealed(j: int) -> bool:
	return int(seal.get(j, 0)) > 0


func open_lanes() -> Array:
	return range(lane.size()).filter(func(j): return not sealed(j)).map(func(j): return lane[j])


func field() -> Array:
	var a: Array = []
	for l in open_lanes():
		a.append_array(l)
	return a


func tops() -> Array:
	return open_lanes().filter(func(l): return not l.is_empty()).map(func(l): return l[0])


func filter_ok(c: Card, f) -> bool:
	if f == null or f == "全":
		return true
	if T["CAT_CC"].has(f):
		return c.t["cat"] == f
	if f.begins_with("コスト") and f.ends_with("以下"):
		return c.co <= int(f)
	if f.begins_with("コスト") and f.ends_with("以上"):
		return not c.t.has("allE") and not c.lab.has("妨害") and c.co >= int(f)
	return cond_ok(c, f)


## 条件: '*'=全部 / ラベル / 部品の名前 / 攻撃・単体攻撃・全体攻撃・ランダム攻撃・複数回攻撃 / '-付与'=その付与が無い。| で並べられる
func cond_ok(c: Card, k: String) -> bool:
	for z in k.split("|"):
		if z == "*" or c.lab.has(z) or (z.begins_with("-") and not c.en.has(z.substr(1))):
			return true
		for q in c.ops:
			if q[0] == z or _tags(q).has(z):
				return true
	return false


func _tags(q: Array) -> Array:
	var pos := {"hit": 1, "block": 1, "st": 3}
	var t = Ops.arg(q, pos.get(q[0], 99))
	var a: Array = [] if t == null else [t]
	if q[0] == "hit":
		a.append_array(["攻撃", "全体攻撃" if t == "敵全体" else ("ランダム攻撃" if t == "敵ランダム" else "単体攻撃")])
		if int(Ops.arg(q, 2, 1)) > 1:
			a.append("複数回攻撃")
	return a


func _deck_top():
	return deck.back() if not deck.is_empty() else null


func deck_mix(c: Card) -> void:
	move(c, "deck")
	deck.erase(c)
	deck.insert(rng.below(deck.size() + 1), c)


## レーン j の空いた所に1枚おとす(隠れ列が先、なければ山札)
func refill(j: int) -> void:
	if sealed(j):
		return
	if not up[j].is_empty():
		move(up[j][0], "lane", j)
	elif _deck_top() != null:
		move(_deck_top(), "lane", j)


func _fill_lane(j: int) -> void:
	while not sealed(j) and lane[j].size() < cfg("rows") and (not up[j].is_empty() or _deck_top() != null):
		refill(j)


## 空き枠のあるレーンへ、ランダムに1枚ずつ
func fill_vacant() -> void:
	while true:
		var a: Array = range(lane.size()).filter(func(j): return not sealed(j) and lane[j].size() < cfg("rows") and (not up[j].is_empty() or _deck_top() != null))
		if a.is_empty():
			return
		refill(a[rng.below(a.size())])


## レーン j の段 r に割り込ませる。はみ出したカードは隠れ列へ
func lane_insert(c: Card, j: int, r: int) -> void:
	c.z = "lane"
	c.col = j
	lane[j].insert(mini(r, lane[j].size()), c)
	if lane[j].size() > cfg("rows"):
		var t: Card = lane[j].pop_back()
		t.z = "up"
		up[j].push_front(t)
	emit_ev("moved", {"c": c, "to": "lane"})


## カードの効果で捨てる(誘爆付きは、スタミナを使わずに使われる)
func disc_by_effect(c: Card, _x: Dictionary) -> void:
	var j := c.col
	_to_disc(c)
	emit_ev("effDisc", c)
	refill(j)
	if has_en(c, "bomb") and not has_en(c, "np"):
		var paid := _paid
		_paid = 0
		if await _use(c):
			_to_used(c)
		_paid = paid


func _to_disc(c: Card) -> void:
	move(c, "gone" if has_en(c, "dv") else "disc")


func _to_used(c: Card) -> void:
	c.playing = true
	move(c, "gone" if has_en(c, "ex") else "disc")


# ---------- シャッフル ----------

func can_shuffle() -> bool:
	return over == "" and field().size() <= cfg("shufN") and deck.size() + disc.size() + field().filter(func(c): return not has_en(c, "keep")).size() > 0


func shuffle_button() -> void:
	if can_shuffle():
		shuffle_all()


## 捨て札とフィールド(維持は残る)を山札に戻して混ぜ、並べ直す
func shuffle_all() -> void:
	for c in disc.duplicate():
		move(c, "deck")
	for l in open_lanes():
		for c in l.duplicate():
			if not has_en(c, "keep"):
				move(c, "deck")
	for j in up.size():
		if not sealed(j):
			for c in up[j].duplicate():
				move(c, "deck")
	rng.shuffle(deck)
	emit_ev("shuffle")
	for j in lane.size():
		_fill_lane(j)


# ---------- カードを使う ----------

func cost(c: Card) -> int:
	if c.t.has("allE"):
		return en
	var down := 0
	for k in c.en:
		down += int(T["ENCH"][k].get("cd", 0))
	return maxi(0, c.co - down - int(me.st.get("disc", 0)))


func can_use(c: Card) -> bool:
	return c.t.has("ops") and not has_en(c, "np") and (int(c.t.get("ri", 0)) <= ri or _dry(c))


## 理力が足りないので、使うと捨てるだけになるカード
func _dry(c: Card) -> bool:
	return int(c.t.get("ri", 0)) > ri and c.ops.any(func(q): return q[0] == "dry")


## 部品を順に動かす。0=やめた
func run(ops: Array, x: Dictionary, nested := false) -> int:
	if not nested:
		x["r"] = 1
	for q in ops:
		if not OPS.has(q[0]):
			push_error("まだ移していない部品です: " + str(q[0]))
			continue
		var r = await OPS[q[0]].call(self, x, q.slice(1))
		if not nested and typeof(r) == TYPE_INT and r == 0:
			return 0
	return 1


func _use(c: Card) -> bool:
	var need := int(c.t.get("ri", 0))
	if _dry(c):
		c.playing = false
		return true
	if need > ri:
		return false
	ri -= need
	var ok := await run(c.ops, {"c": c}) != 0
	if ok:
		emit_ev("used", c)
		var recoil := 0
		for k in c.en:
			recoil += int(T["ENCH"][k].get("rc", 0))
		if recoil > 0:
			receive(me, recoil, "recoil")
		_strip(c)
	else:
		ri += need
		c.playing = false
	return ok


## レーン j の1段目のカードを取る。mode: "use"=使う / "stock"=ストックへ
func take(j: int, mode: String) -> void:
	msg = ""
	if over != "" or sealed(j) or lane[j].is_empty():
		return
	var c: Card = lane[j][0]
	var co := cost(c)
	var d = me.st.get("disc")
	if en < co or (c.t.has("allE") and en < 1):
		msg = "コスト不足"
		return
	if mode == "stock" and has_en(c, "ns"):
		msg = "ストックできません"
		return
	if mode == "stock" and hand.size() >= cfg("hand"):
		msg = "ストックが満杯です"
		return
	if mode == "use" and not can_use(c):
		msg = "使えません"
		return
	emit_ev("took", c)
	if mode == "stock":
		en -= co
		move(c, "hand")
		refill(j)
		emit_ev("stocked", c)
		return
	var back := _snap()
	en -= co
	_to_used(c)
	refill(j)
	_paid = co
	var ok := await _use(c)
	_paid = 0
	if not ok:
		_restore(back)
		en += co
		if d != null:
			me.st["disc"] = d
	_judge()


func use_stock(i: int) -> void:
	msg = ""
	if over != "" or i >= hand.size() or not can_use(hand[i]):
		return
	var c: Card = hand[i]
	if await _use(c):
		_to_used(c)
	_judge()


## アクティブスキル
func use_skill(o: int) -> void:
	if over != "" or not units[o].has("ask") or int(charge.get(o, 0)) < int(units[o]["ask"]):
		return
	if await _use(make(T["ASK"][str(units[o]["sp"])]["card"], o)):
		charge[o] = 0
	_judge()


func _snap() -> Dictionary:
	return {"lane": lane.map(func(l): return l.duplicate()), "up": up.map(func(l): return l.duplicate()),
		"deck": deck.duplicate(), "hand": hand.duplicate(), "disc": disc.duplicate(), "gone": gone.duplicate()}


func _restore(s: Dictionary) -> void:
	lane = s["lane"]
	up = s["up"]
	deck = s["deck"]
	hand = s["hand"]
	disc = s["disc"]
	gone = s["gone"]
	for j in lane.size():
		for c in lane[j]:
			c.z = "lane"
			c.col = j
		for c in up[j]:
			c.z = "up"
			c.col = j
	for k in ["deck", "hand", "disc", "gone"]:
		for c in s[k]:
			c.z = k


func _judge() -> void:
	if me.hp <= 0:
		over = "lose"
	elif foes().is_empty():
		over = "win"


# ---------- 戦闘の始まり・ターン ----------

## party = {hp, units:{キャラ番号:{atk,def,sp,ask}}, deck:[[カード,持ち主],…]} / enemies = 敵の番号の並び
func start(party: Dictionary, enemies: Array) -> void:
	units = party["units"]
	me = Unit.new()
	me.hp = int(party["hp"])
	me.mhp = me.hp
	for j in cfg("cols"):
		lane.append([])
		up.append([])
	for q in party["deck"]:
		move(make(q[0], int(q[1])), "deck")
	rng.shuffle(deck)
	for r in cfg("rows"):
		for j in lane.size():
			if _deck_top() != null:
				move(_deck_top(), "lane", j)
	for id in enemies:
		es.append(_make_enemy(id))
	emit_ev("battleStart")
	_enemy_start()
	_roll()
	_turn_start()


func _make_enemy(id: String) -> Unit:
	var row: Dictionary = T["ENEMY"][id]
	var e := Unit.new()
	_uid += 1
	e.uid = _uid
	e.id = id
	e.n = row["n"]
	e.hp = int(row["hp"])
	e.mhp = e.hp
	e.atk = float(row["atk"])
	e.def = float(row["def"])
	if row.has("startBl"):
		e.bl = pow_of(e.def, float(row["startBl"]))
	e.acts = row["acts"].duplicate()
	return e


## 敵の戦闘開始時の効果(表 ENEMY の start)
func _enemy_start() -> void:
	for e in es:
		var row: Dictionary = T["ENEMY"][e.id]
		if row.has("start"):
			run(row["start"], {"c": {}, "e": e, "en": true})
			if not row.has("ritLate"):
				_voltage(e)


## ハイ・ヴォルテージ: 行動のたびに攻撃力が上がる(回数まで)
func _voltage(e: Unit) -> void:
	if e.rit != null and e.rit["t"] > 0:
		e.xa += e.rit["n"]
		e.rit["t"] -= 1


func _turn_block(e: Unit) -> void:
	if T["ENEMY"][e.id].has("turnBlock"):
		e.bl = rd(float(T["ENEMY"][e.id]["turnBlock"]) * bar_box(e))


## 敵ぜんぶの次の行動を決める(倒れた敵の分も引く。Web版と乱数の順番を合わせるため)
func _roll() -> void:
	for e in es:
		_roll_one(e)


## 袋方式: 1周ぶんの行動を袋に入れて、ランダムに1つずつ引く
func _roll_one(e: Unit) -> void:
	if e.nx != null:
		for a in e.acts:
			if a.get("id") == e.nx:
				e.act = a
				break
		e.nx = null
		return
	if not e.first_done:
		e.first_done = true
		for a in e.acts:
			if a.has("first"):
				e.act = a
				return
	for a in e.acts:
		if a.has("p") and rng.next() < float(a["p"]):
			e.act = a
			return
	var fresh := false
	if e.bag.is_empty():
		e.bag_no += 1
		for a in e.acts:
			if not a.has("even") or e.bag_no % 2 == 0:
				for i in int(a.get("times", 1)):
					e.bag.append(a)
		fresh = true
	var c := e.bag
	if fresh and e.last != null:   # 周の変わり目は、直前と同じ技を避ける
		var o := c.filter(func(a): return not is_same(a, e.last))
		if not o.is_empty():
			c = o
	e.act = c[rng.below(c.size())] if not c.is_empty() else e.acts[0]
	for i in e.bag.size():
		if is_same(e.bag[i], e.act):
			e.bag.remove_at(i)
			break


func _turn_start() -> void:
	if turn > 0:
		me.bl = 0
	turn += 1
	for q in later:
		gain(me, q["v"])
		q["t"] -= 1
	later = later.filter(func(q): return q["t"] > 0)
	_pb_tick(me)
	en = maxi(0, cfg("en") - int(me.st.get("enNx", 0)) - int(lv_top(me, "fatigue")))
	me.st.erase("enNx")
	emit_ev("turnStart")
	if _auto_shuffle:
		_auto_shuffle = false
		shuffle_all()


func _pb_tick(o: Unit) -> void:
	for q in o.pb:
		q["t"] -= 1
	o.pb = o.pb.filter(func(q): return q["t"] > 0)


## ターンを終える: 1段目を捨てる(スライド)→ 補充 → 瘴気 → 敵の行動 → 増強などの残りを減らす → 次のターン
func end_turn() -> void:
	msg = ""
	if over != "":
		return
	await _end_turn()
	_judge()


func _end_turn() -> void:
	_enemy_phase = true
	emit_ev("turnEnd")
	var slide: Array = []
	for j in lane.size():
		if sealed(j) or lane[j].is_empty():
			continue
		var c: Card = lane[j][0]
		if has_en(c, "keep"):
			c.stay += 1
			continue
		emit_ev("slide", c)
		if c.ops.any(func(q): return q[0] == "onSlide"):
			c.playing = true
			slide.append(c)
		_to_disc(c)
	for l in lane:   # 1ターンだけの維持は、ここで外れる
		for c in l:
			c.en.erase("keepT")
	for c in slide:
		for q in c.ops:
			if q[0] == "onSlide":
				await run(q[1] if q.size() > 1 else c.ops, {"c": c})
		_strip(c)
		if me.hp <= 0 or foes().is_empty():
			return
	for j in lane.size():
		_fill_lane(j)
	_sho_tick()
	if foes().is_empty():
		return
	for e in foes():
		e.bl = 0
		_pb_tick(e)
	for e in foes():
		if e.dead:
			continue
		emit_ev("enemyBefore", e)
		var a: Dictionary = e.act
		await run(a["ops"], {"c": a, "e": e, "en": true})
		if a.has("nx"):
			e.nx = a["nx"]
		if a.has("once"):
			e.acts = e.acts.filter(func(q): return not is_same(q, a))
			e.bag = e.bag.filter(func(q): return not is_same(q, a))
		emit_ev("enemyAfter", e)
		if me.hp <= 0:
			return
	_lv_tick(me)
	for e in es:
		_lv_tick(e)
	_enemy_phase = false
	if field().is_empty() and _deck_top() == null and not disc.is_empty():
		_auto_shuffle = true
	_roll()
	_turn_start()


# ---------- 答え合わせ用: 今の状態を1行の文字にする(Web版の tools/godot/golden.js の st と同じ形)----------

func state_line() -> String:
	var f := func(c): return c.id + "@" + str(c.o) + (":" + ".".join(c.en) if not c.en.is_empty() else "")
	var fs := func(a): return ",".join(a.map(f))
	var lvs := func(o):
		var r: Array = []
		for k in T["LVN"]:
			for q in o.lv.get(k, []):
				r.append(k + str(int(q["L"])) + "/" + ("I" if q["t"] == INF else str(int(q["t"]))) + ("f" if q["f"] else ""))
		return "+".join(r)
	var pbs := func(o): return "+".join(o.pb.map(func(q): return str(q["n"]) + "/" + ("I" if q["t"] == INF else str(int(q["t"])))))
	var foe := func(e):
		var i := -1
		for k in e.acts.size():
			if is_same(e.acts[k], e.act):
				i = k
		return "%s %d %d %d %d %d %s %s" % [e.id, e.hp, e.bl, 1 if e.dead else 0, i, int(e.st.get("sho", 0)), lvs.call(e), pbs.call(e)]
	var ch: Array = charge.keys()
	ch.sort()
	return "|".join([str(turn), str(en), str(ri), str(me.hp), str(me.bl), pbs.call(me), lvs.call(me), str(int(me.st.get("disc", 0))),
		",".join(ch.map(func(o): return "%d=%d" % [o, charge[o]])), ";".join(es.map(foe)), "/".join(lane.map(fs)), "/".join(up.map(fs)),
		fs.call(hand), fs.call(disc), fs.call(deck), fs.call(gone), str(rng.s), over])
