extends SceneTree
## 仮の戦闘画面を画像にする。使い方: bash tools/godot/shot.sh 出力.png [種] [進める手数]
## 決まった順に少し操作してから撮る(操作の入り口が動くかの確かめも兼ねる)

func _init() -> void:
	_main()


func _main() -> void:
	var a := OS.get_cmdline_user_args()
	var v = load("res://screen/main.tscn").instantiate()
	root.add_child(v)
	await process_frame
	v.speed = 0.0
	v.fight = int(a[3]) if a.size() > 3 else 1
	v.new_fight(int(a[1]) if a.size() > 1 else 7)
	await process_frame
	for i in (int(a[2]) if a.size() > 2 else 3):
		if v.b.over != "":
			break
		var j := -1
		for k in 5:
			if not v.b.lane[k].is_empty() and v.b.cost(v.b.lane[k][0]) <= v.b.en and v.b.can_use(v.b.lane[k][0]):
				j = k
				break
		if j < 0:
			await v._do(func(): await v.b.end_turn())
		else:
			v.tap_card("lane", j)
			var foe: int = v.b.es.find(v.b.foes()[0])
			v.use_selected(foe)
			for n in 30:   # 途中で選ぶカードは、いつも1番目を選ぶ
				if not v.busy:
					break
				await process_frame
				if not v.asking.is_empty():
					v.picked.emit(0)
		await process_frame
	if a.size() > 4:
		v.tap_card("lane", int(a[4]))
	for i in 3:
		await process_frame
	root.get_texture().get_image().save_png(a[0])
	print("撮った: ", a[0], " ターン", v.b.turn, " HP", v.b.me.hp, " 敵", v.b.es.map(func(e): return e.hp))
	v.b.close()
	quit()
