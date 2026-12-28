/* ===== 見本帳のページの動き(選ぶ・見る・覚える・送る文を作る) ===== */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],ABC='ABCD',esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
Object.assign(IC,{re:`<path d='M12 4a8 8 0 107.600 10.500h-3.200A5 5 0 1112 7v4l7-5.500L12 0z'/>`,slow:`<path d='M12 2a10 10 0 100 20 10 10 0 000-20zm1.500 4v5.400l4 2.400-1.500 2.500-5.300-3.200V6z'/>`,se:`<path d='M3 9v6h4l6 5V4L7 9zM15.500 7.500v9c1.800-.8 3-2.500 3-4.500s-1.200-3.700-3-4.500zM15.500 3.500v2.300c2.900.9 5 3.300 5 6.200s-2.100 5.300-5 6.200v2.300c4.200-1 7-4.400 7-8.500s-2.800-7.500-7-8.500z'/>`,big:`<path d='M3 3h7v3H6v4H3zM14 3h7v7h-3V6h-4zM3 14h3v4h4v3H3zM18 14h3v7h-7v-3h4z'/>`});
/* 見た目 */
const LOOKS=[['今の形をみがく','夜の水そう。丸い文字、黄色い決定ボタン。今の画面にいちばん近い'],['廃工場に草','鉄の板とボルト。黄色と黒のしま。少しかたい文字'],['標本の台紙','明るい紙に細い線。手書きの説明。図鑑のような静かさ'],['闇に光る菌糸','真っ暗な中で、光る線だけが見える。少しこわくて、きれい'],['版画・ポスター','太い線と、少ない色。元気でおもちゃのよう'],['すっきり','白いガラスの器。飾りが少なく、数字が読みやすい']];
const LF0=['','','Zen+Kaku+Gothic+New:wght@500;700;900&family=Saira+Condensed:wght@600;800','Klee+One:wght@400;600&family=Shippori+Mincho:wght@600;800','Zen+Maru+Gothic:wght@500;700;900','Dela+Gothic+One&family=Zen+Kaku+Gothic+New:wght@500;700;900','Zen+Kaku+Gothic+New:wght@500;700;900'],LFD={};
const font=l=>{if(LFD[l]||!LF0[l])return;LFD[l]=1;const k=document.createElement('link');k.rel='stylesheet';k.href='https://fonts.googleapis.com/css2?family='+LF0[l]+'&display=swap';document.head.append(k)};
/* 全部の見本を、同じ形にそろえる。 t: s=画面 m=移動 f=演出 e=音 l=見た目 */
const KIND={s:'画面',m:'移動',f:'演出',e:'音',l:'見た目'};
const DB0={s:SCREENS.map(x=>({n:x[0],t:x[1],v:x[2].map(v=>({k:v[0],nm:v[1],ds:v[2],mk:v[3]}))})),m:MOVES.map(x=>({n:x[0],t:x[1],x,v:x[4].map(v=>({nm:v[1],ds:v[2]}))})),f:FXS.map(x=>({n:x[0],t:x[1],x,v:x[3].map(v=>({nm:v[0],ds:v[1]}))})),e:SES.flatMap(g=>g[1].map(s=>({n:s[0],t:s[1],k:s[2],g:g[0],v:SEN.map(q=>({nm:q.slice(2),ds:''}))}))),l:LOOKS.map((q,i)=>({n:i+1,t:q[0],v:[{nm:q[0],ds:q[1]}]}))};
const IT=(t,n)=>DB0[t].find(x=>x.n==n);
/* 選んだもの。 pick['m6']=1(=B)、pick.l=2(見た目2)、pick.e='A'(音の全体) */
let S={pick:{},memo:{},all:''},cur={t:'s',n:1,i:1},tab='s',look=1,DBC=null,busy=0;
const KEY='exdustry-mihon-1';
try{const j=JSON.parse(localStorage.getItem(KEY)||'null');if(j&&j.pick)S={pick:j.pick,memo:j.memo||{},all:j.all||''}}catch(e){}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const send=k=>{keep();if(!DBC)return;const id=k||'all';const v=k=='all'?null:S.pick[k];const o={v:v==null?'':String(v),memo:(k=='all'?S.all:S.memo[k])||'',at:Date.now()};DBC.doc('picks/'+id).set(o).catch(()=>{})};
const sync=()=>{for(const x of DB0.s){const i=S.pick['s'+x.n];if(i==null)delete PICKS[x.n];else PICKS[x.n]=x.v[i].k}for(const x of DB0.e){const i=S.pick['e'+x.n];if(i==null)delete SEPK[x.k];else SEPK[x.k]=ABC[i]}if(S.pick.e)SEF=S.pick.e};
let tt=0;const toast=m=>{const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),1900)};
/* 音は、押した時に始める */
const audio=()=>{try{if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return false;seInit(new C())}if(AC.state!='running')AC.resume();return true}catch(e){return false}};
/* 舞台の大きさ */
const fit=()=>{const f=!$('#full').hidden,b=f?$('#fbox'):$('#box'),w=b.clientWidth,h=b.clientHeight,s=$('#stage'),r=f&&h>w*1.1;ROT=r?1:0;const W=r?h:w,H=r?w:h,z=f?Math.min(W/844,(H-(r?0:0))/390):w/844,x=(W-844*z)/2,y=(H-390*z)/2;s.style.transform=r?`translate(${w-y}px,${x}px) rotate(90deg) scale(${z})`:`translate(${f?x:0}px,${f?y:0}px) scale(${z})`;$$('.th>.st').forEach(e=>{const q=e.parentNode.clientWidth;if(q)e.style.transform=`scale(${q/844})`});const B=$('#fbar');if(f)B.style.cssText=r?`right:auto;left:0;top:50%;transform:translate(calc(-50% + 34px),-50%) rotate(90deg)`:`left:50%;bottom:10px;transform:translateX(-50%)`};
const cap=()=>{const x=IT(cur.t,cur.n),v=x.v[cur.i];$('#cno').textContent=cur.t=='l'?`見た目${cur.n}`:`${KIND[cur.t]}${cur.n}の${ABC[cur.i]}　${x.t}`;$('#cnm').textContent=v.nm;$('#cds').textContent=v.ds+(v.mk&&cur.i?`　作る時：${v.mk}`:'');const on=isPick(cur);for(const b of [$('#bpick'),$('#fpick')])b.classList.toggle('on',on);$('#bpick span').textContent=on?'選び中':'これがいい';$('#fpick').textContent=on?'選び中':'これがいい'};
const isPick=c=>c.t=='l'?S.pick.l==c.n:S.pick[c.t+c.n]===c.i;
const mark=()=>{$$('.v').forEach(e=>{const c={t:e.dataset.t,n:+e.dataset.n,i:+e.dataset.i};e.classList.toggle('now',c.t==cur.t&&c.n==cur.n&&c.i==cur.i);const p=isPick(c);e.classList.toggle('pk',p);e.setAttribute('aria-pressed',p)})};
const spd=()=>$('#bslow').getAttribute('aria-pressed')=='true'?.3:window.FAST||1;
const play=async()=>{const {t,n,i}=cur,x=IT(t,n);SPD=spd();$('#bre').style.visibility=t=='s'||t=='l'?'hidden':'';try{if(t=='s')show(x.v[i].k);else if(t=='l')show(scr(1)=='b0'?'b1':scr(1));else if(t=='m')await playMove(x.x,i);else if(t=='f')await playFx(x.x,i);else if(audio())setTimeout(()=>seRaw(x.k,ABC[i]),AC.state=='running'?0:160)}catch(e){if(e!==STOP&&window.console)console.warn(e)}};
const go=(t,n,i)=>{busy++;cur={t,n,i};if(t=='l')setLook(n);cap();mark();play()};
const setLook=l=>{look=l;font(l);ST.dataset.l=l;$$('.th>.st').forEach(e=>{if(!e.dataset.fix)e.dataset.l=l})};
/* 選ぶ・やめる */
const pick=()=>{const c=cur,k=c.t=='l'?'l':c.t+c.n,on=isPick(c);if(on)delete S.pick[k];else S.pick[k]=c.t=='l'?c.n:c.i;sync();send(k);cap();mark();count();toast(on?'選ぶのをやめました':`${c.t=='l'?'見た目'+c.n:KIND[c.t]+c.n+'の'+ABC[c.i]} を選びました`)};
const count=()=>{const n=Object.keys(S.pick).filter(k=>k!='e').length,e=$('#tabs [data-t="p"]');if(e)e.textContent='選んだ物'+(n?` ${n}`:'')};
/* 一覧 */
const HK=`<i class="hk">${`<svg viewBox="0 0 24 24" aria-hidden="true">${IC.hp}</svg>`}</i>`;
const vb=(t,x,i,in_)=>`<button type="button" class="v" data-t="${t}" data-n="${x.n}" data-i="${i}">${in_}${HK}</button>`;
const memo=k=>`<div class="mm" data-k="${k}">${S.memo[k]?`<textarea aria-label="メモ">${esc(S.memo[k])}</textarea>`:'<button type="button">メモを書く</button>'}</div>`;
const TAB={
 s:()=>`<p class="lead">画面の並べ方の案です。押すと、上に出ます。影絵と背景は、場所を見るための仮の絵です。</p>`+DB0.s.map(x=>`<section class="it"><h2><span class="no">画面${x.n}</span>${x.t}</h2><div class="vs pic">${x.v.map((v,i)=>vb('s',x,i,`<div class="th" data-k="${v.k}"></div><b>${ABC[i]||'E'}</b><span>${v.nm}</span>`)).join('')}</div>${memo('s'+x.n)}</section>`).join(''),
 m:()=>`<p class="lead">画面から画面へ移る時の動きです。画面を選んであると、その画面でつながります。</p><div class="act"><button type="button" class="pri" id="tour">選んだ物を、つないで見る</button></div>`+DB0.m.map(x=>`<section class="it"><h2><span class="no">移動${x.n}</span>${x.t}</h2><div class="vs">${x.v.map((v,i)=>vb('m',x,i,`<b>${ABC[i]}</b><span>${v.nm}<small>${v.ds}</small></span>`)).join('')}</div>${memo('m'+x.n)}</section>`).join(''),
 f:()=>`<p class="lead">戦闘・報酬・マップなどの、小さな動きです。「ゆっくり」を押すと、細かい所が見えます。</p>`+DB0.f.map(x=>`<section class="it"><h2><span class="no">演出${x.n}</span>${x.t}</h2><div class="vs">${x.v.map((v,i)=>vb('f',x,i,`<b>${ABC[i]}</b><span>${v.nm}<small>${v.ds}</small></span>`)).join('')}</div>${memo('f'+x.n)}</section>`).join(''),
 e:()=>{let g='';return `<p class="lead">その場で作っている、仮の音です。iPhoneは、横のスイッチが消音だと鳴りません。気に入った系統を「全体」にすると、移動と演出も、その音で鳴ります。</p><section class="it"><h2>全体の系統</h2><div class="vs">${SEN.map((q,i)=>`<button type="button" class="v fam${SEF==ABC[i]&&S.pick.e?' pk':''}" data-f="${ABC[i]}"><b>${ABC[i]}</b><span>${q.slice(2)}<small>${['カン、ガシャン、プシュー。工場の世界に合う','コツ、パサッ。カードをさわる音に近い。耳が疲れにくい','ピコ、ブーン。昔のゲームのよう','ポコ、ぷくぷく。やわらかくて、ふしぎ'][i]}</small></span>${HK}</button>`).join('')}</div></section>`+DB0.e.map(x=>(x.g!=g?(g=x.g,`<p class="gh">${g}</p>`):'')+`<section class="it"><h2><span class="no">音${x.n}</span>${x.t}</h2><div class="vs snd">${x.v.map((v,i)=>vb('e',x,i,`<b>${ABC[i]}</b><small>${['工場','木と紙','電子','水と菌'][i]}</small>`)).join('')}</div></section>`).join('')},
 l:()=>`<p class="lead">全体の色・線・文字の感じです。選ぶと、ほかの見本も全部この見た目になります。</p>`+`<div class="vs pic" id="lks">${DB0.l.map((x,i)=>vb('l',x,0,`<div class="th" data-k="b1" data-look="${x.n}"></div><b>${x.n}</b><span>${x.t}<small>${x.v[0].ds}</small></span>`)).join('')}</div>${memo('l')}`,
 p:()=>{const L=[];if(S.pick.l)L.push(['l',`見た目${S.pick.l}`,LOOKS[S.pick.l-1][0]]);if(S.pick.e)L.push(['e',`音の全体 ${S.pick.e}`,SEN[ABC.indexOf(S.pick.e)].slice(2)]);for(const t of 'smfe')for(const x of DB0[t]){const i=S.pick[t+x.n];if(i!=null)L.push([t+x.n,`${KIND[t]}${x.n}の${ABC[i]||'E'}`,`${x.t}：${x.v[i].nm}`])}
  return `<p class="lead">${L.length?'選んだ物です。下の文を、そのままClaudeに送れます。':'まだ何も選んでいません。見本を押して、「これがいい」を押すと、ここに集まります。'}</p><div class="act"><button type="button" class="pri" id="copy">Claudeに送る文をコピー</button><button type="button" id="tour">つないで見る</button></div><textarea id="out" readonly aria-label="Claudeに送る文">${esc(text())}</textarea><p class="gh">全体へのひとこと</p><textarea id="all" aria-label="全体へのひとこと" placeholder="例：もっと暗いほうがいい、など">${esc(S.all)}</textarea><p class="gh">選んだ物</p><ul class="pkl">${L.map(q=>`<li><span>${q[1]}<small>${q[2]}</small></span><button type="button" data-del="${q[0]}">外す</button></li>`).join('')||'<li><span><small>なし</small></span></li>'}</ul>${L.length?'<div class="act"><button type="button" id="clr">全部外す</button></div>':''}`}};
const text=()=>{const o=['Exdustry 見本帳で選んだ物'],m=k=>S.memo[k]?`\n　メモ：${S.memo[k]}`:'';if(S.pick.l||S.memo.l)o.push((S.pick.l?`見た目${S.pick.l} ${LOOKS[S.pick.l-1][0]}`:'見た目：まだ')+m('l'));if(S.pick.e)o.push(`音の全体：${SEN[ABC.indexOf(S.pick.e)]}`);for(const t of 'smfe')for(const x of DB0[t]){const k=t+x.n,i=S.pick[k];if(i!=null)o.push(`${KIND[t]}${x.n}の${ABC[i]||'E'}（${x.t}：${x.v[i].nm}）`+m(k));else if(S.memo[k])o.push(`${KIND[t]}${x.n}（${x.t}）：まだ`+m(k))}if(S.all)o.push('ひとこと：'+S.all);return o.length>1?o.join('\n'):'（まだ何も選んでいません）'};
/* 小さい絵は、見える所に来てから作る */
const IO='IntersectionObserver' in window?new IntersectionObserver(L=>L.forEach(q=>{if(q.isIntersecting){IO.unobserve(q.target);thumb(q.target)}}),{rootMargin:'300px'}):null;
const thumb=e=>{const l=+e.dataset.look||0;e.innerHTML=`<div class="st" data-l="${l||look}"${l?' data-fix="1"':''}><div class="sc">${SC[e.dataset.k]()}</div></div>`;if(l)font(l);e.firstChild.style.transform=`scale(${e.clientWidth/844})`};
const open=t=>{tab=t;$$('#tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t==t));$('#list').innerHTML=TAB[t]();$$('#list .th').forEach(e=>IO?IO.observe(e):thumb(e));mark()};
const NEXTL=d=>{const L=DB0[cur.t].flatMap(x=>x.v.map((v,i)=>[x.n,i])),k=L.findIndex(q=>q[0]==cur.n&&q[1]==cur.i),q=L[(k+d+L.length)%L.length];go(cur.t,q[0],q[1])};
/* つないで見る: 題名の画面から層ボスまで、選んだ物で通す */
const tour=async()=>{const me=++busy,sl=ms=>new Promise(r=>setTimeout(r,ms/SPD)),pk=k=>S.pick[k]||0,ok=()=>me==busy,M=async(n,w=900)=>{if(!ok())throw STOP;const x=IT('m',n),i=pk('m'+n);cur={t:'m',n,i};cap();mark();await playMove(x.x,i,{wait:260,keep:first?0:1});first=0;await sl(w)},F=async n=>{if(!ok())throw STOP;const x=IT('f',n),i=pk('f'+n),b=scr(1);cur={t:'f',n,i};cap();mark();await playFx(x.x,i,{wait:200,on:x.x[2]=='b1'?(b=='b0'?'b1':b):null});await sl(260)};let first=1;SPD=spd();$('#bre').style.visibility='hidden';toast('つないで見ます。舞台を押すと止まります');try{for(const s of [['m',1],['m',2],['m',4],['m',5],['m',6],['f',2],['f',10],['f',20],['f',12],['f',26],['m',8],['m',9],['m',10],['back'],['m',11],['back'],['m',12],['back'],['m',7],['f',25],['m',15]]){if(s[0]=='m')await M(s[1]);else if(s[0]=='f')await F(s[1]);else{show(scr(3));await sl(300)}}toast('おわり')}catch(e){if(e!==STOP&&window.console)console.warn(e)}};
/* 押した時 */
$$('#bar i').forEach(e=>e.outerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${IC[e.dataset.i]}</svg>`);
$('#tabs').innerHTML=[['s','画面'],['m','移動'],['f','演出'],['e','音'],['l','見た目'],['p','選んだ物']].map(q=>`<button type="button" role="tab" data-t="${q[0]}">${q[1]}</button>`).join('');
$('#tabs').onclick=e=>{const b=e.target.closest('button');if(b){open(b.dataset.t);if(window.innerWidth<700)window.scrollTo(0,0);else $('#right').scrollIntoView({block:'start'})}};
$('#list').onclick=e=>{const v=e.target.closest('button');if(!v)return;
 if(v.classList.contains('fam')){audio();const f=v.dataset.f,on=S.pick.e==f;if(on)delete S.pick.e;else S.pick.e=f;SEF=f;send('e');$$('.fam').forEach(b=>b.classList.toggle('pk',S.pick.e==b.dataset.f));setTimeout(()=>{['use','hitL','coin'].forEach((k,i)=>setTimeout(()=>seRaw(k,f),i*340))},120);return}
 if(v.classList.contains('v'))return go(v.dataset.t,+v.dataset.n,+v.dataset.i);
 if(v.id=='tour')return tour();
 if(v.id=='copy'){const t=text(),o=$('#out');const ng=()=>{o.focus();o.select();toast('文を選びました。長押しでコピーしてください')};try{navigator.clipboard.writeText(t).then(()=>toast('コピーしました。Claudeに貼り付けてください'),ng)}catch(x){ng()}return}
 if(v.id=='clr'){if(v.dataset.ok){const L=Object.keys(S.pick);S.pick={};SEF='A';sync();L.forEach(send);open('p');count();cap()}else{v.dataset.ok=1;v.textContent='もう一度押すと、全部外します'}return}
 if(v.dataset.del){delete S.pick[v.dataset.del];sync();send(v.dataset.del);open('p');count();cap();return}
 if(v.parentNode.classList.contains('mm')){const k=v.parentNode.dataset.k;v.outerHTML='<textarea aria-label="メモ" placeholder="ここをこうしたい、など"></textarea>';$(`.mm[data-k="${k}"] textarea`).focus()}};
let wt={};$('#list').oninput=e=>{const m=e.target.closest('.mm'),k=m?m.dataset.k:e.target.id=='all'?'all':'';if(!k)return;if(k=='all')S.all=e.target.value;else if(e.target.value)S.memo[k]=e.target.value;else delete S.memo[k];keep();clearTimeout(wt[k]);wt[k]=setTimeout(()=>send(k),700);const o=$('#out');if(o)o.value=text()};
const tog=(b,f)=>{const v=b.getAttribute('aria-pressed')!='true';b.setAttribute('aria-pressed',v);f&&f(v)};
$('#bpick').onclick=$('#fpick').onclick=pick;$('#bre').onclick=$('#fre').onclick=()=>{busy++;play()};$('#bslow').onclick=()=>{tog($('#bslow'));busy++;play()};
$('#bse').onclick=()=>tog($('#bse'),v=>{SEON=v&&audio();$('#bse span').textContent=v?'音あり':'音なし';if(v)setTimeout(()=>SEP('ok'),150)});
$('#stage').onclick=()=>{busy++;if(!$('#full').hidden){const b=$('#fbar');b.hidden=!b.hidden;return}if(cur.t=='s'||cur.t=='l')return;play()};
$('#bbig').onclick=()=>{$('#full').hidden=false;$('#fbox').append($('#stage'));document.body.style.overflow='hidden';$('#fbar').hidden=false;fit();toast('絵を押すと、ボタンが消えます')};
$('#fx').onclick=()=>{$('#full').hidden=true;$('#box').append($('#stage'));document.body.style.overflow='';fit()};
$('#fprev').onclick=()=>NEXTL(-1);$('#fnext').onclick=()=>NEXTL(1);
addEventListener('keydown',e=>{if(e.target.tagName=='TEXTAREA')return;if(e.key=='Escape'&&!$('#full').hidden)$('#fx').click();if(e.key=='ArrowRight')NEXTL(1);if(e.key=='ArrowLeft')NEXTL(-1)});
addEventListener('resize',fit);
sync();stage($('#stage'),S.pick.l||1);setLook(S.pick.l||1);if(S.pick.e)SEF=S.pick.e;open('s');count();cap();mark();fit();play();setTimeout(fit,300);
/* 選んだものを、Claudeも読める所に置く(使えない時は、この端末だけ) */
(async()=>{try{if(!window.claude||!claude.use)return;const db=await claude.use('db');if(!db)return;DBC=db;const L=await db.collection('picks').get();let ch=0;(L.docs||[]).forEach(d=>{const x=d.data()||{},k=d.id;if(k=='all'){if(x.memo&&!S.all){S.all=x.memo;ch=1}return}if(x.memo&&!S.memo[k]){S.memo[k]=x.memo;ch=1}if(x.v!==''&&x.v!=null&&S.pick[k]==null){S.pick[k]=k=='e'?x.v:+x.v;ch=1}});if(ch){keep();sync();if(S.pick.l)setLook(S.pick.l);count();cap();mark();if(tab=='p')open('p')}for(const k of Object.keys(S.pick))if(!(L.docs||[]).some(d=>d.id==k&&String((d.data()||{}).v)==String(S.pick[k])))send(k)}catch(e){DBC=null}})();
