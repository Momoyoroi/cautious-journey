extends RefCounted
## 効果の部品。カードも敵の行動も、同じ部品の並び(表の ops)で動く。Web版の表 OPS・OPX と同じ名前。
##
## 1つの部品 = func(b, x, a)
##   b = 戦闘(battle.gd) / x = いまの場面 {c:カードか行動, e:選んだ敵(敵の行動なら本人), en:敵の行動か, k:選ばれたカード}
##   a = 表に書いた引数(["hit","敵全体",2] なら ["敵全体",2])
##   0 を返すと「やめた」(カードは元の場所に戻る)。それ以外は、何も返さなくてよい
##
## 足し方: 下の表に1行、関数を1つ書く → node tools/godot/check.js で、Web版と同じ結果になるか答え合わせする。
## 使うカード・敵は、答え合わせの側が自動でふやす(表に名前があるかを見ている)。


static func table() -> Dictionary:
	return {
		# 攻撃・守り
		"tgt": _tgt, "hit": _hit, "hitD": _hit_direct, "block": _block, "blkPw": _block_other, "blockKeep": _block_keep,
		"later": _later, "halve": _halve, "heal": _heal, "hpCost": _hp_cost, "selfDmg": _self_dmg, "fix": _fix,
		# 増強など・状態
		"lv": _lv, "st": _st, "endSt": _end_st, "rit": _rit,
		# スタミナ・理力・瘴気・チャージ
		"gainEn": _gain_en, "enNext": _en_next, "ri": _ri, "riEv": _ri_every, "dry": _nothing, "onSlide": _nothing, "sho": _sho, "askPt": _ask_pt,
		# カードを動かす
		"mv": _mv, "add": _add, "addDeck": _add_deck, "put": _put, "pick": _pick, "discOne": _disc_one, "toDeck": _to_deck,
		"goneTop": _gone_top, "purge": _purge, "shuf": _shuf, "ench": _ench, "enchK": _ench_picked,
		# 威力を変える
		"ifSolo": _if_solo, "pwRate1": _pw_rate_once, "staPw": _sta_pw, "staMul": _sta_mul,
		# 敵の行動を変える
		"repeat": _repeat,
	}


## a の i 番目(なければ d)
static func arg(a: Array, i: int, d = null):
	return a[i] if a.size() > i and a[i] != null else d


static func _nothing(_b, _x, _a):
	pass


# ---------- 攻撃・守り ----------

static func _tgt(b, x, _a):
	x["e"] = await b.pick_enemy()
	if x["e"] == null:
		return 0


## 攻撃(対象,回数,威力(敵だけ),タグ)。カードは持ち主の攻撃力、敵の行動はその敵の攻撃力で計算する。
static func _hit(b, x, a):
	var t = arg(a, 0)
	var n := int(arg(a, 1, 1))
	var p = arg(a, 2)
	var tag = arg(a, 3)
	for i in n:
		var list: Array = b.targets(x, t, "敵").filter(func(o): return o == b.me or not o.dead)
		if list.is_empty():
			if t == "敵ランダム" and i == 0:
				return 0
			continue
		for o in list:
			var d: int
			if x.get("en"):
				d = b.enemy_attack(x["e"], p if p != null else x["c"].get("pw", 0))
			else:
				d = b.amount(x["c"], false)
			b.receive(o, d, tag)


static func _hit_direct(b, x, a):
	for o in b.targets(x, arg(a, 0), "敵").filter(func(o): return not o.dead):
		b.receive(o, b.amount(x["c"], false), "nonAtk", true)


static func _block(b, x, a):
	var p = arg(a, 1)
	for o in b.targets(x, arg(a, 0), "パーティ"):
		if x.get("en"):
			b.gain(o, b.pow_of(x["e"].def, p if p != null else x["c"].get("pw", 0), b.bar_box(x["e"])))
		else:
			b.gain(o, b.amount(x["c"], true))


## このカードの技威力とは別の威力(%)で、バリアを得る
static func _block_other(b, x, a):
	b.gain(b.me, b.amount(x["c"], true, float(a[0])))


static func _block_keep(b, x, a):
	var n := float(arg(a, 0, 0))
	b.me.pb.append({"n": b.amount(x["c"], true), "t": n if n > 0 else INF})


static func _later(b, x, a):
	b.later.append({"v": b.amount(x["c"], true), "t": int(arg(a, 0, 1))})


static func _halve(b, _x, _a):
	b.me.bl = b.rd(b.me.bl / 2.0)


static func _heal(b, x, _a):
	b.me.hp = mini(b.me.mhp, b.me.hp + b.rd(b.me.mhp * float(x["c"].t["hl"]) / 100))


## 遠征開始時の最大HPの n% を失う
static func _hp_cost(b, _x, a):
	b.me.hp -= b.rd(b.me.mhp * float(a[0]) / 100)


static func _self_dmg(b, _x, a):
	b.receive(b.me, a[0], "self")


static func _fix(b, x, a):
	for e in b.targets(x, null, "敵"):
		b.receive(e, a[0], "nonAtk", false, true)


# ---------- 増強など・状態 ----------

static func _lv(b, x, a):
	var turns: float = INF if typeof(a[2]) == TYPE_STRING else float(a[2])
	for o in b.targets(x, arg(a, 3), "パーティ"):
		b.lv_add(o, a[0], float(a[1]), turns)


static func _st(b, x, a):
	for o in b.targets(x, arg(a, 2), "パーティ"):
		b.st_add(o, a[0], float(arg(a, 1, 1)))


## タグ(例:'バフ')が付いた状態を終わらせる
static func _end_st(b, x, a):
	for o in b.targets(x, arg(a, 1), "パーティ"):
		for id in o.st.keys():
			if b.T["ST"].has(id) and b.T["ST"][id].get("tag", []).has(a[0]):
				o.st.erase(id)


static func _rit(_b, x, a):
	x["e"].rit = {"n": float(a[0]), "t": int(a[1])}


# ---------- スタミナ・理力・瘴気・チャージ ----------

static func _gain_en(b, _x, a):
	b.en += int(a[0])


static func _en_next(b, _x, a):
	b.me.st["enNx"] = int(b.me.st.get("enNx", 0)) + int(a[0])


static func _ri(b, _x, a):
	b.ri += int(a[0])


## 同じ名前のカードを n 回使うごとに、理力1
static func _ri_every(b, x, a):
	if (int(b.used_n.get(b.base_id(x["c"].id), 0)) + 1) % int(a[0]) == 0:
		b.ri += 1


static func _sho(b, x, a):
	b.sho_give(b.targets(x, arg(a, 1), "敵"), b.sho_of(x["c"], float(a[0])))


static func _ask_pt(b, _x, a):
	b.ask_add(int(a[0]), int(a[1]))


# ---------- カードを動かす ----------

## 1段目のカード1枚を捨てる(場にほかのカードが無い時は、捨てずに残りの効果だけ使える)
static func _mv(b, x, _a):
	var tops: Array = b.tops()
	var c = null
	if not tops.is_empty():
		var i: int = await b.choose_card("捨て札へ移すカードを選ぶ", tops, true)
		if i < 0:
			return 0
		c = tops[i]
		await b.disc_by_effect(c, x)
	if c == null and x["c"].t["ops"].size() < 2:
		return 0


static func _add(b, x, a):
	var id: String = a[0]
	for i in int(arg(a, 1, 1)):
		var o: int = -1 if x.get("en") or b.T["T"][id].get("k") == "jk" else x["c"].o
		var c = b.make(id, o)
		if arg(a, 2) != null:
			c.ops = [["onSlide", [["selfDmg", a[2]]]]]
		b.move(c, "disc")


static func _add_deck(b, _x, a):
	for i in int(arg(a, 1, 1)):
		b.deck_mix(b.make(a[0], -1))
	b.fill_vacant()


## 配置(カード,枚数,段): 左のレーンから、指定の段に割り込ませる。使い捨てが付く
static func _put(b, x, a):
	for j in mini(int(a[1]), b.lane.size()):
		if b.sealed(j):
			continue
		var c = b.make(a[0], x["c"].o)
		c.en.append("exhaust")
		b.lane_insert(c, j, maxi(0, int(arg(a, 2, 1)) - 1))


## フィールドのカードから、条件に合う n 枚を選んで、それぞれに出力の部品を出す
static func _pick(b, x, a):
	var zone = arg(a, 5)
	var list: Array = (b.disc if zone == "捨て札" else b.field()).filter(func(c): return b.cond_ok(c, a[0]) and not c.reserved)
	var n := mini(int(a[1]), list.size())
	var got: Array = []
	if a[2] == "rnd":
		for i in n:
			got.append(list.pop_at(b.rng.below(list.size())))
	elif zone == "捨て札":
		for i in n:
			var k: int = await b.choose_card("カードを選ぶ", list, bool(arg(a, 3, 0)))
			if k < 0:
				return 0
			got.append(list.pop_at(k))
	elif n > 0:
		var g = await b.choose_cards("カードを選ぶ", list, n, bool(arg(a, 3, 0)))
		if g == null:
			return 0
		for i in g:
			got.append(list[i])
	for c in got:
		c.reserved = zone != "捨て札"
	for c in got:
		c.reserved = false
		if zone != "捨て札" and c.z != "lane":
			continue
		x["k"] = c
		await b.run([a[4]], x, true)


static func _disc_one(b, x, _a):
	await b.disc_by_effect(x["k"], x)


static func _to_deck(b, x, _a):
	b.deck_mix(x["k"])
	b.fill_vacant()


## 上から n 段までのカード1枚を、この戦闘から取り除く('rnd'=ランダム / 'sel'=選ぶ)
static func _gone_top(b, x, a):
	var list: Array = []
	for l in b.open_lanes():
		list.append_array(l.slice(0, int(a[1])))
	if list.is_empty():
		return null if x["c"].t["ops"].size() > 1 else 0
	var i: int = b.rng.below(list.size())   # 選ぶ方式でも、1回引く(Web版と乱数の順番を合わせる)
	if a[0] == "sel":
		i = await b.choose_card("取り除くカードを選ぶ", list, true)
		if i < 0:
			return 0
	var j: int = list[i].col
	b.move(list[i], "gone")
	b.refill(j)


## フィールド全体の、ラベル k のカードを全部消す
static func _purge(b, _x, a):
	for j in b.lane.size():
		if b.sealed(j):
			continue
		var hit: Array = b.lane[j].filter(func(c): return c.lab.has(a[0]))
		for c in hit:
			b.move(c, "gone")
		for c in hit:
			b.refill(j)


static func _shuf(b, _x, _a):
	b.shuffle_all()


## フィールドのカードに付与(付与,'全'か枚数,絞り込み)
static func _ench(b, _x, a):
	var f = arg(a, 2)
	var list: Array = (b.tops() if f == "1段目" else b.field()).filter(func(c): return not c.en.has(a[0]) and (f == "1段目" or b.filter_ok(c, f)))
	if typeof(a[1]) != TYPE_STRING:
		list = b.rng.shuffle(list).slice(0, int(a[1]))
	for c in list:
		c.en.append(a[0])


static func _ench_picked(_b, x, a):
	x["k"].en.append(a[0])


# ---------- 威力を変える ----------

## 生きている敵が1体だけなら、このカードに出力の部品を出す(通り雨)
static func _if_solo(b, x, a):
	if b.foes().size() == 1:
		x["k"] = x["c"]
		await b.run([a[0]], x, true)


## 次に使うまで、威力を元の n% ぶん足す
static func _pw_rate_once(_b, x, a):
	var c = x["k"]
	if not c.pw.is_empty():
		c.pw_add += float(c.t["pw"][0]) * float(a[0]) / 100


## 技威力% = k ÷ n(n=払う前のスタミナ)
static func _sta_pw(b, x, a):
	x["c"].pw = [float(b.rd(float(a[0]) / b.stamina_before()))]


## 技威力% = k × n
static func _sta_mul(b, x, a):
	x["c"].pw = [float(b.rd(float(a[0]) * b.stamina_before()))]


# ---------- 敵の行動を変える ----------

## その敵の次の行動を、直前の行動と同じにする
static func _repeat(_b, x, _a):
	if x["e"].last == null:
		return 0
	x["e"].act = x["e"].last
