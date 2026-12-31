// でたらめ遊び: 本物の画面を出したまま、押せるボタンを適当に押して遠征を何回も回る。止まる・エラー・undefined を探す
// node tools/sim/soak.js 対象 秒 種
const {chromium}=require('playwright'),path=require('path');(async()=>{const [F,SEC,SEED]=process.argv.slice(2);const b=await chromium.launch();const err=[],cov={};
const W=async n=>{const c=await b.newContext({viewport:{width:[844,667,740][n%3],height:[390,375,360][n%3]},isMobile:true,hasTouch:true}),p=await c.newPage();p.on('pageerror',e=>err.push('頁エラー '+e.message.slice(0,200)+' '+(e.stack||'').split('\n').slice(1,4).join(' < ').slice(0,300)));await p.route(u=>u.protocol!='file:',r=>r.abort());await p.goto('file://'+path.resolve(F));await p.waitForTimeout(300);
 const r=await p.evaluate(async([SEC,seed])=>{const out={err:[],runs:0,steps:0,ev:{},en:{},nr:{},cd:{},scr:{},L:0,stuck:0};let s=seed>>>0;const R=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296},pk=a=>a[R()*a.length|0];
  FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;const t0=performance.now(),sl=ms=>new Promise(r=>setTimeout(r,ms));window.confirm=()=>true;window.alert=()=>{};
  const vis=e=>{const r=e.getBoundingClientRect();return r.width>4&&r.height>4&&getComputedStyle(e).visibility!='hidden'};
  const start=()=>{const al=SPECIES.map((q,i)=>i).filter(i=>i<4||SPECIES[i].ini);const w=[];for(let i=0;i<4;i++)w.push(al.splice(R()*al.length|0,1)[0]);if(R()<.25)w.length=1+(R()*3|0);PARTY=w;expStart(1);out.runs++;CRS.coin=150;w.forEach(o=>{const ids=Object.keys(T).filter(id=>!isSp(T[id])&&T[id].ops&&appear(id,o));for(let i=0;i<4;i++){const id=pk(ids);CRS.deck.push(mk(R()<.3&&T[id].up?T[id].up:id,o))}});   // いろいろなカードを使うように、出せるカード(ときどき強化版)を4枚ずつ足す
   if(R()<.3){CRS.ex.L=1+(R()*3|0);const M=genMapEs(CRS.ex.L);CRS.ex.M=M;CRS.ex.f=-1;CRS.ex.i=-1;CRS.ex.path=[];for(const k of ['b0','f0','g0','gate'])delete CRS.ex[k];mapUI()}};
  start();let same=0,last='';
  while(performance.now()-t0<SEC*1000){out.steps++;if(out.steps%25==0)await sl(0);
   try{for(let i=0;i<300&&busy&&!TP&&!document.querySelector('#ch button');i++)await sl(4);
    const h=document.getElementById('app').innerHTML;const m=h.replace(/data-[a-z]+="[^"]*"/g,'').match(/.{40}(undefined|NaN|\[object).{40}/);if(m){out.err.push('文字 '+m[0]);if(out.err.length>8)break}
    const key=(G?G.turn+'/'+G.en+'/'+(G.es||[]).map(e=>e.hp).join()+'/'+Z.disc.length+'/'+Z.hand.length+'/'+G.over:'')+h.length+SCR;if(key==last){same++}else same=0;last=key;if(same>120){out.stuck++;out.err.push('進まない: 画面'+SCR+' 層'+(CRS&&CRS.ex&&CRS.ex.L)+' '+(G?G.over+' busy'+busy+' TP'+!!TP:'')+' '+[...document.querySelectorAll('button')].filter(vis).map(b=>b.textContent.slice(0,8)+(b.disabled?'x':'')).join('|').slice(0,300));start();same=0;continue}
    const ch=[...document.querySelectorAll('#ch button:not([disabled])')].filter(vis);if(ch.length){pk(ch).click();await sl(0);continue}
    if(TP){const n=TP.mode=='card'?TP.cards.length:(alive()||[]).length;if(TP.mode=='card'){if(R()<.06){tpEnd(null)}else{const k=R()*n|0;if(TP.pk){const o=document.querySelector('#app [data-uid="'+TP.cards[k].uid+'"]');const ok=[...document.querySelectorAll('button:not([disabled])')].filter(vis).filter(b=>/決定|選ぶ|OK|これで/.test(b.textContent));if(ok.length&&R()<.5)pk(ok).click();else if(o){o.dispatchEvent(new MouseEvent('click',{bubbles:true}));if(TP&&TP.pk&&!TP.pk.includes(k)&&R()<.3)TP.pk.push(k)}else TP.pk.push(k)}else tpEnd(k)}}else tpEnd(R()<.05?null:pk(alive()));await sl(0);continue}
    if(G&&!G.over&&SCR!='map'&&CRS&&G.es&&G.es.length&&!CRS.tut){G.es.forEach(e=>{out.en[e.id]=1;if(e.hp>40&&R()<.08)e.hp=Math.ceil(e.hp*.5)});if(P.hp<120&&R()<.95)P.hp=maxHp();
     const q=R();if(q<.12)A('e');else if(q<.2)A('t',R()*Z.lane.length|0,'h');else if(q<.28&&Z.hand.length)A('h',0);else if(q<.32)A('x');else if(q<.4){const o=PARTY.filter(o=>o!=null&&(typeof askOf=='function'?askOf(o):ASK[o]));if(o.length){const k=pk(o);if(R()<.3)askAdd(k,99);useAsk(k)}}else{const i=R()*Z.lane.length|0,c=LVL()[i][0];if(c)out.cd[c.id]=1;A('t',i)}continue}
    out.scr[SCR]=1;if(CRS&&CRS.ex)out.L=Math.max(out.L,CRS.ex.L);if(CRS&&CRS.ev)out.ev[CRS.ev.id]=1;if(CRS)(CRS.nr||[]).forEach(i=>out.nr[i]=1);
    let bs=[...document.querySelectorAll('button:not([disabled])')].filter(vis).filter(b=>!/ホームへ|ホームに戻る|状況|設定|リタイア|データ|開発/.test(b.textContent+(b.getAttribute('aria-label')||'')));
    const top=bs.filter(b=>b.closest('#ov,#sheet,.ovl,.sheet,.win,.ov'));if(top.length)bs=top;
    if(!CRS||SCR=='home'||SCR=='title'||(G&&G.over&&!G.rew&&!G.rew2&&!G.scv&&SCR=='battle'&&/敗北|帰還|クリア|踏破/.test(G.over))){out.end=out.end||{};const k=(G&&G.over||SCR).slice(0,6);out.end[k]=(out.end[k]||0)+1;start();continue}
    if(SCR=='map'&&CRS.ex&&CRS.ex.gate){exSel(-1,0);await sl(0);const b=document.querySelector('.mpS>.b.y');if(b)b.click();await sl(0);continue}
    if(SCR=='map'&&CRS.ex){const e=CRS.ex,nx=mpNext(e);if(nx.length){const i=pk(nx);exSel(e.f+1,i);await sl(0);const go=[...document.querySelectorAll('button:not([disabled])')].filter(vis).filter(b=>/進む|入る|行く|挑む/.test(b.textContent));if(go.length)pk(go).click();else exEnter(i);await sl(0);continue}}
    if(!bs.length){await sl(6);continue}
    pk(bs).click();await sl(0)
   }catch(e){out.err.push('例外 '+e.message+' '+(e.stack||'').split('\n').slice(1,4).join(' < ').slice(0,300));if(out.err.length>8)break;start()}}
  return out},[+SEC,(+SEED||1)*7919+n*104729]);await c.close();return r};
const rs=await Promise.all([0,1,2].map(W));const U=k=>[...new Set(rs.flatMap(r=>Object.keys(r[k])))];
console.log('遠征',rs.map(r=>r.runs).join('+'),'操作',rs.map(r=>r.steps).join('+'),'層',rs.map(r=>r.L).join(),'止まった',rs.map(r=>r.stuck).join(),'終わり方',JSON.stringify(rs.map(r=>r.end)));console.log('イベント',U('ev').length,U('ev').join(' '));console.log('敵',U('en').length,U('en').join(' '));console.log('ナチュリファクト',U('nr').length,'使ったカード',U('cd').length,'画面',U('scr').join(' '));
const E=[...err,...rs.flatMap(r=>r.err)];console.log('エラー',E.length);[...new Set(E)].slice(0,12).forEach(x=>console.log(' -',x));await b.close();process.exit(0)})()
