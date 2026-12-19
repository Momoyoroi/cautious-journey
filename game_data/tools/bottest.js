// ボットの総当たりテスト: node tools/bottest.js [回数=30] [種=1]  (事前に python3 build.py)
// 戦闘はランダムに「場のカードを使う/ストックする・ストックを使う・アクティブスキル・全シャッフル・ターン終了」を選び、
// 戦闘の外(報酬・スカウト・商人・休憩・イベント・マップ・ホーム・チュートリアル)は、画面のボタン(onclick)をランダムに押す。
// 毎手、例外・数値の異常(HPやスタミナが負など)・カードの重複・画面に undefined / NaN が出ていないかを調べる。NGがあれば終了コード1。
const fs=require('fs'),vm=require('vm'),path=require('path');
const N=+(process.argv[2]||30),SEED=+(process.argv[3]||1);
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const m=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n');
const els={};
const mk=()=>new Proxy({style:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},dataset:{},innerHTML:'',textContent:'',value:'',appendChild(){},append(){},remove(){},querySelector(){return null},querySelectorAll(){return[]},closest(){return null},addEventListener(){},getBoundingClientRect(){return{}}},{get:(t,k)=>k in t?t[k]:undefined,set:(t,k,v)=>{t[k]=v;return true}});
const gid=id=>els[id]||(els[id]=mk());
const ctx={document:{getElementById:gid,querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},body:mk(),createElement:()=>mk(),elementFromPoint:()=>null},localStorage:{getItem(){return null},setItem(){}},getComputedStyle:()=>({display:'none'}),setTimeout,clearTimeout,console,Date,Math,JSON,Object,Array,Set,Proxy,Promise};
ctx.window=ctx;vm.createContext(ctx);
try{vm.runInContext(m,ctx)}catch(e){console.log('LOADERR',e.stack.split('\n').slice(0,4).join('\n'));process.exit(1)}
const errs=[];let LAST='';
process.on('unhandledRejection',e=>{errs.push('例外(非同期) '+LAST+' / '+String(e&&e.stack||e).split('\n').slice(0,4).join(' / '))});
ctx.__app=()=>gid('app').innerHTML;ctx.__ng=s=>{if(errs.length<60)errs.push(s)};ctx.__last=s=>{LAST=s};
vm.runInContext(`(async()=>{
FX.speed='off';
let S=${SEED}*7919+13;const rnd=()=>{S=(S*1103515245+12345)%2147483648;return S/2147483648},pick=a=>a[rnd()*a.length|0];
tpCard=(msg,cards,cancel)=>Promise.resolve(cards&&cards.length&&rnd()<.9?rnd()*cards.length|0:null);   // 選んだカードの番号(取り消しはnull)
tpEnemy=()=>Promise.resolve(alive().length?pick(alive()):null);
choose=(msg,opts,nc)=>Promise.resolve(opts&&opts.length&&(nc||rnd()<.9)?pick(opts).v:null);   // 一覧から選ぶ(取り消しはnull)
pair2=(c,h,okX,okY)=>Promise.resolve(okX&&okY?(rnd()<.5?'u':'x'):okX?'u':okY?'x':null);
const wait=async()=>{for(let k=0;k<5000&&busy;k++)await new Promise(r=>setTimeout(r,0));if(busy){__ng('入力待ちのまま止まった '+LAST_A);busy=false}};let LAST_A='';
const AA=async(...a)=>{__last(JSON.stringify(a));LAST_A=JSON.stringify(a);A(...a);await wait()};
const zones=()=>[...Z.deck,...Z.disc,...Z.lane.flat(),...Z.up.flat(),...Z.hand,...(Z.gone||[])];
const bad=s=>/undefined|NaN|\\[object Object\\]/.test(s);
let steps=0;
const check=where=>{steps++;
 if(G&&Z)try{render()}catch(e){__ng('描画の例外 '+where+' '+e.stack.split('\\n').slice(0,3).join(' / '));return}
 const h=__app();if(bad(h)){const i=h.search(/undefined|NaN|\\[object Object\\]/);__ng('画面に異常な文字 '+where+' …'+h.slice(Math.max(0,i-80),i+40).replace(/<[^>]*>/g,' ')+'…')}
 if(!G||!Z)return;
 const z=zones(),u=new Set();z.forEach(c=>{if(!c||c.uid==null)__ng('壊れたカード '+where);else if(u.has(c.uid))__ng('同じカードが2か所にある '+c.n+' '+where);else u.add(c.uid)});
 if(G.en<0)__ng('スタミナが負 '+G.en+' '+where);
 if(!(P.hp<=maxHp())||P.bl<0||!isFinite(P.hp)||!isFinite(P.bl))__ng('HP/バリアの異常 hp'+P.hp+'/'+maxHp()+' bl'+P.bl+' '+where);
 G.es.forEach(e=>{if(!isFinite(e.hp)||e.hp>e.mhp||e.bl<0||!isFinite(e.bl))__ng('敵の数値の異常 '+e.n+' hp'+e.hp+'/'+e.mhp+' bl'+e.bl+' '+where)});
 if(Z.lane.some(L=>L.length>val(CFG.rows)))__ng('列の段数が多すぎる '+where);
 if(Z.hand.length>val(CFG.hand))__ng('ストックが枠より多い '+where);
 z.concat(Object.keys(ASK).map(o=>mk(ASK[o].card,+o))).forEach(c=>{try{const t=fx(c)+'|'+fxHome(c)+'|'+cdHtml(c,true);if(bad(t))__ng('説明文に異常な文字 '+c.n+': '+t.replace(/<[^>]*>/g,' ').slice(0,160))}catch(e){__ng('説明文の例外 '+c.n+' '+e.message)}})};
const battle=async(where)=>{let g=0;
 while(G&&!G.over&&g++<300){const o=[];
  Z.lane.forEach((L,l)=>{const c=L[0];if(!c)return;o.push(['t',l,'u'],['t',l,'u']);if(val(CFG.hand)>0)o.push(['t',l,Z.hand.length<val(CFG.hand)?'h':['q',rnd()*Z.hand.length|0]])});
  Z.hand.forEach((c,i)=>o.push(['h',i]));
  Object.keys(ASK).forEach(k=>{if(PARTY.includes(+k)&&(RUN.ask[k]||0)>=val(ASK[k].need))o.push(['p',+k])});
  if(shufOK())o.push(['x']);o.push(['e']);
  const a=pick(o);PRE=alive().length?pick(alive()):null;try{await AA(...a)}catch(e){__ng('例外 '+where+' '+JSON.stringify(a)+' '+e.stack.split('\\n').slice(0,3).join(' / '))}
  check(where+' '+JSON.stringify(a))}
 if(G&&!G.over){G.es.forEach(e=>{e.hp=0;e.dead=1});A('e');await wait()}};
const clicks=()=>{const h=__app();return [...h.matchAll(/onclick="([^"]*)"/g)].map(x=>x[1].replace(/&quot;/g,'"').replace(/&#39;/g,"'"))};
const wander=async(where,max,avoid)=>{for(let s=0;s<max;s++){
  if(G&&!G.over&&Z){await battle(where);continue}
  let cs=clicks().filter(f=>!avoid.some(r=>r.test(f)));if(!cs.length)return;
  const f=pick(cs);__last(where+' '+f);try{vm_eval(f)}catch(e){__ng('ボタンの例外 '+where+' '+f+' '+e.stack.split('\\n').slice(0,3).join(' / '))}
  await new Promise(r=>setTimeout(r,0));await wait();check(where+' '+f)}};
const vm_eval=f=>(0,eval)(f);
const R0=[/^dev\\(|devCards|devChars|devGr|gachaStart|itemsUI|missionUI|nmOpen|nmSave|grSetXp|resetAdj|resetSt|setSpv|natu/];
for(let n=0;n<${N};n++){
 RNG.seed(${SEED}*1000+n);
 // コース(旧版の流れ)と遠征(試作)を交互に。編成は毎回ランダムに1〜4人
 const pool=[...CH.keys()];PARTY=[];const k=1+(rnd()*4|0);while(PARTY.length<k){const i=pick(pool);if(!PARTY.includes(i))PARTY.push(i)}
 if(n%3==0)courseStart();else if(n%3==1)expStart();else{tutStart()}
 await wander('ラン'+n+(n%3==0?'(コース)':n%3==1?'(遠征)':'(チュートリアル)'),400,[...R0,/^home\\(/]);
 home();check('ホーム');
 if(n%3==2)await wander('チュートリアル後'+n,60,[...R0,/tutStart/]);
 TUTP=null;home()}
console.log('手数 '+steps)})().catch(e=>__ng('全体の例外 '+e.stack.split('\\n').slice(0,4).join(' / ')))`,ctx);
setTimeout(()=>{errs.push('時間切れ(10分) '+LAST);fin()},600000).unref();
let finished=false;
function fin(){if(finished)return;finished=true;const u=[...new Set(errs)];console.log(u.length?u.map(x=>'NG  '+x).join('\n'):'NGなし');console.log(u.length?u.length+' 件NG':'全部OK');process.exit(u.length?1:0)}
process.on('beforeExit',fin);
