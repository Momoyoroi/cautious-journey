extends RefCounted
## 乱数。Web版(index3.html の RNG)と、同じ種なら同じ数が同じ順で出る。
## 画面の揺れなど、見た目だけの乱れには使わないこと(使うと、同じ種でも戦闘の結果が変わる)。

var s: int = 0


func _init(seed_value: int = 0) -> void:
	s = seed_value & 0xFFFFFFFF


## JavaScript の Math.imul と同じ(下の32ビットだけ残す掛け算)
static func _imul(a: int, b: int) -> int:
	return (a * (b & 0xFFFF) + (((a * (b >> 16)) & 0xFFFF) << 16)) & 0xFFFFFFFF


## 0以上1未満
func next() -> float:
	s = (s + 0x6D2B79F5) & 0xFFFFFFFF
	var t := s
	t = _imul(t ^ (t >> 15), t | 1)
	t = (t ^ (t + _imul(t ^ (t >> 7), t | 61))) & 0xFFFFFFFF
	return float(t ^ (t >> 14)) / 4294967296.0


## 0〜n-1 の整数
func below(n: int) -> int:
	return int(next() * n)


## 並びを混ぜる(元の並びを書きかえる)
func shuffle(a: Array) -> Array:
	for i in range(a.size() - 1, 0, -1):
		var j := below(i + 1)
		var v = a[i]
		a[i] = a[j]
		a[j] = v
	return a
