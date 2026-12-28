// Godot版の答え合わせを1回でやる: 表を書き出す → Web版の答えを作る → Godot に同じ操作をさせる → くらべる(→ 移した部品の一覧 docs/GODOT_PARTS.md も作り直す)
// 使い方: node tools/godot/check.js            いつもの24回(答えは godot/test/golden.json に残る)
//         node tools/godot/check.js 300 [種]   回数をふやして、別の種で(答えは一時の場所)
//         node tools/godot/check.js full       ちがった時に、どこがちがうかまで出す(回数・種と一緒に書ける)
const {spawnSync}=require('child_process'),path=require('path'),os=require('os'),R=f=>path.resolve(__dirname,'../..',f);
const A=process.argv.slice(2),out=A.length?path.join(os.tmpdir(),'exd_golden.json'):R('godot/test/golden.json');
const run=(c,a,o={})=>{const r=spawnSync(c,a,{cwd:R('.'),encoding:'utf8',timeout:300000,...o});return {ok:r.status===0,t:((r.stdout||'')+(r.stderr||'')).split('\n').filter(l=>l.trim()&&!/^Godot Engine/.test(l)).join('\n')}};
const step=(n,r)=>{console.log(r.t);if(!r.ok){console.log('NG: '+n);process.exit(1)}};
step('表の書き出し',run('node',[R('tools/export_data.js')]));
step('答えを作る',run('node',[R('tools/godot/golden.js'),...A,'o='+out]));
step('答え合わせ',run('bash',[R('tools/godot/godot.sh'),'--headless','--path',R('godot'),'--script','res://test/compare.gd','--',out]));
if(!A.length)step('移した部品の一覧',run('node',[R('tools/godot/parts.js')]));
