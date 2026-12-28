// 自動プレイ(exp.js)の1回をもう一度走らせて、選んだ戦いを1ターンずつ書き出す。「なぜ長い・なぜ負けた」を読む時に使う
// 使い方: node tools/sim/replay.js 種 [lv=レベル] [en=TR(出てくる敵のID)] [pt=…] [w=…] [n=最大の行] [js=…]
//   種は、exp.js の記録(o= のファイル)の "s"。lv・pt・w・js は、その記録を取った時と同じにする。en を書かなければ、全部の戦い
//   行の読み方: ターン・HP・自分のバリア(消えない分も入る)・余ったスタミナ・敵のHP+バリア〔壊れるまで残るバリア〕・次に来るダメージ | 使ったカード([置]=ストックに置いた [出]=ストックから使った)
const fs=require('fs'),path=require('path'),R=path.resolve(__dirname,'../..'),{play,prep}=require('./exp.js'),{chromium}=require('playwright');
const A=process.argv.slice(2),kv=Object.fromEntries(A.filter(a=>/^\w+=/.test(a)).map(a=>[a.slice(0,a.indexOf('=')),a.slice(a.indexOf('=')+1)])),seed=+A.find(a=>/^\d+$/.test(a));
if(!seed){console.log('使い方: node tools/sim/replay.js 種 [lv=1] [en=TR]');process.exit(1)}
/* ページの中: ターンの終わりと、カードを使う所に印を付ける */
const hook=en=>{window.RPL=[];let cur=[],last='';const nm=c=>c.n||T[c.id].n,et=endTurn,tk=take,uh=useHand,on1=()=>!window.TRYING&&G&&G.es&&(!en||G.es.some(e=>e.id==en));
 endTurn=async()=>{if(on1()){const k=CRS.ex.L+'層 '+(CRS.ex.f+1)+'つ目: '+(G.es0||G.es).map(e=>ENEMY[e.id].n).join('・');if(G.turn==1)RPL.push('■'+k);RPL.push(`T${G.turn} HP${P.hp}/${maxHp()} 盾${Math.round(P.bl+pbSum())} 余${G.en} 敵${G.es.filter(e=>!e.dead).map(e=>e.id+' '+e.hp+(e.bl?'+'+Math.round(e.bl):'')+((e.pb||[]).length?'〔'+e.pb.map(q=>Math.round(q.n)).join()+'〕':'')).join(',')} 次${Math.round(eTotal())} | ${cur.join(' ')}`)}cur=[];return et()};
 take=async(i,m)=>{const l=Z.lane[i%10],c=l&&l[i/10|0];if(!window.TRYING&&c)cur.push((m=='h'?'[置]':'')+nm(c));return tk(i,m)};
 useHand=async i=>{if(!window.TRYING&&Z.hand[i])cur.push('[出]'+nm(Z.hand[i]));return uh(i)}};
(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('エラー',e.message));await p.route(u=>u.protocol!='file:',r=>r.abort());await p.goto('file://'+path.resolve(R,kv.file||'index3.html'));await p.waitForTimeout(150);
 await p.evaluate(fs.readFileSync(__dirname+'/ai.js','utf8')+';\n'+fs.readFileSync(__dirname+'/ai2.js','utf8'));if(kv.js)await p.evaluate(kv.js);await p.evaluate(prep);await p.evaluate(hook,kv.en||'');
 const r=await p.evaluate(play,[seed,+(kv.lv||1),kv.pt||'mix',kv.w==null?4:+kv.w,+(kv.heal||0)]),[L,N]=await p.evaluate(([pt,dk])=>[RPL,{pt:pt.map(i=>SPECIES[i].n).join('・'),dk:Object.entries(dk).sort((a,b)=>b[1]-a[1]).map(([i,n])=>T[i].n+n).join(' ')}],[r.pt,r.dk]);await b.close();
 console.log(`種${seed} 味方 ${N.pt} → ${r.end}(${r.at[0]}層 ${r.at[1]}つ目)`);L.slice(0,+(kv.n||400)).forEach(l=>console.log(l));console.log('最後のデッキ: '+N.dk)})();
