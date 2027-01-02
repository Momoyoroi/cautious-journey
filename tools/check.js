// 全部の確認を1回で走らせて、短くまとめる。重い物どうしが重ならないように順番を決めてある(CPUを使いすぎると、時間切れのNGが出るため)
// 使い方: node tools/check.js            ふつうの確認(約2分半): 読み込みエラー・表の食い違い → テスト → 画面 → でたらめ遊び2回・前のセーブ
//         node tools/check.js quick      すぐ終わる分だけ(約45秒): 読み込みエラー・表の食い違い・テスト
//         node tools/check.js all        おまかせ版のテスト・動きが前と同じか・画像の見くらべも(約5分)
//         node tools/check.js all HEAD~1 比べる元の版を変える(何も書かなければ HEAD)
//   長いので、Claudeは「裏で走らせる」にして、終わったら結果を読む。1つでもNGがあれば終了コード1
const cp=require('child_process'),path=require('path'),fs=require('fs'),D=path.resolve(__dirname,'..'),A=process.argv.slice(2),quick=A.includes('quick'),all=A.includes('all'),BASE=A.find(a=>!['quick','all'].includes(a))||'HEAD';
const T0=Date.now(),sec=t=>Math.round((Date.now()-t)/1000)+'秒',R=[];
const run=(name,args,{t=150,ok=(c)=>c==0,pick=o=>o.trim().split('\n').slice(-1)[0],same=0}={})=>new Promise(res=>{const t0=Date.now(),p=cp.spawn('node',args,{cwd:D});let o='';p.stdout.on('data',d=>o+=d);p.stderr.on('data',d=>o+=d);const k=setTimeout(()=>{p.kill('SIGKILL');o+='\n'+t+'秒で終わらない'},t*1000);p.on('close',c=>{clearTimeout(k);const g=ok(c,o);R.push([g,name]);console.log((g?'OK  ':same?'違い':'NG  ')+name+'  '+sec(t0)+'  '+(g?pick(o):'\n'+o.trim().split('\n').filter(l=>/NG|エラー|例外|違|変わった|秒で終わらない|^ - /.test(l)).slice(0,14).map(l=>'      '+l.slice(0,300)).join('\n')).slice(0,3000));res(g)})});
(async()=>{
 // 1) 表の食い違い: 一覧(LISTS)と data/ を作り直しても変わらないか。おまかせ版と old/ に手が入っていないか
 await run('ページを開いてエラーが出ない',['tools/ev.js','typeof home=="function"&&Object.keys(T).length+"枚のカード"'],{t:30,ok:(c,o)=>c==0&&!/エラー|NG/.test(o)});
 {const before=cp.execSync('git status --porcelain LISTS.md data',{cwd:D}).toString();await run('一覧 LISTS.md を作り直す',['tools/gen_lists.js'],{t:40});await run('まとめ docs/EVENTS.md を作り直す',['tools/gen_events.js'],{t:40});await run('表 data/ を書き出す',['tools/export_data.js'],{t:40});const after=cp.execSync('git status --porcelain LISTS.md data',{cwd:D}).toString();if(after!=before)console.log('お知らせ  LISTS.md か data/ が新しくなった(一緒に保存する)')}
 {const d=cp.execSync('git status --porcelain index4.html LISTS4.md old',{cwd:D}).toString().trim();R.push([true,'']);if(d)console.log('お知らせ  おまかせ版か old/ に手が入っている:\n'+d.split('\n').slice(0,6).map(x=>'      '+x).join('\n'))}
 await run('資料のリンク',['tools/links.js'],{t:20});
 // 2) テスト
 await run('テスト(本体)',['tools/test.js']);
 if(!quick){
  await run('画面の点検',['tools/ui3.js'],{t:170});
  await Promise.all([run('でたらめに遊ぶ(1)',['tools/sim/soak.js','index3.html','50',String(T0%9000)],{pick:o=>(o.match(/エラー \d+[\s\S]*/)||["?"])[0].trim(),ok:(c,o)=>/エラー 0/.test(o)}),run('でたらめに遊ぶ(2)',['tools/sim/soak.js','index3.html','50',String(T0%9000+1)],{pick:o=>(o.match(/エラー \d+[\s\S]*/)||["?"])[0].trim(),ok:(c,o)=>/エラー 0/.test(o)}),run('前のセーブを読む',['tools/oldsave.js',BASE],{same:1})]);}
 if(all){await run('テスト(おまかせ版)',['tools/test.js','index4.html']);
  await run('動きが '+BASE+' と同じ',['tools/parity.js',BASE],{same:1,t:200});await run('画面の絵が '+BASE+' と同じ',['tools/shot.js','-b',BASE],{same:1,t:240,ok:(c,o)=>c==0&&!/変わった \d|エラー/.test(o)})}
 const ng=R.filter(r=>!r[0]);console.log((ng.length?'■ 直すか確かめる物 '+ng.length+'件: '+ng.map(r=>r[1]).join(' / '):'■ 全部OK')+'  合計 '+sec(T0));process.exitCode=ng.length?1:0})();
