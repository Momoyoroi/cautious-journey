// 本体 index3.html の「直す前」と「今」を同じ種で自動で遊ばせ、1手ごとの状態が完全に同じかを比べる(画面だけを直した時に、数値・ルール・乱数に触っていない証明)。数値やルールを変えた時は、違って当たり前
// 使い方: node tools/parity.js [比べる元] [始めの種] [種の数]   比べる元=Gitの版(何も書かなければ HEAD=最後に保存した版)か、ファイル(index.html など)。   違いが1つでもあれば終了コード1。何も書かなければ 1 から 12 個
const {chromium}=require('playwright');const path=require('path'),fs=require('fs'),os=require('os'),cp=require('child_process');
const AG=process.argv.slice(2),isN=a=>/^\d{1,6}$/.test(a),F2='index3.html',BASE=AG.find(a=>!isN(a))||'HEAD',[S0,N]=(q=>[+q[0]||1,+q[1]||12])(AG.filter(isN)),W=4,D=path.resolve(__dirname,'..');
let TMP='';const F1=BASE.endsWith('.html')?path.resolve(D,BASE):(TMP=fs.mkdtempSync(path.join(os.tmpdir(),'parity-')),fs.writeFileSync(path.join(TMP,'base.html'),cp.execFileSync('git',['show',BASE+':'+F2],{cwd:D,maxBuffer:1<<26})),path.join(TMP,'base.html'));   // 比べる元
const play=async([s0,N])=>{FX.speed='off';document.body.style.display='none';const out=[];   // 描く手間を省く(中身のHTMLは作られる)
 const mkR=s=>()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};   // 手を選ぶための乱数(ゲームの乱数 rand() とは別)
 const ids=l=>(l||[]).map(c=>c&&c.id+(c.en||[]).join());
 const st=()=>JSON.stringify([RNG.s,P&&[P.hp,P.bl,P.st],G&&[G.en,G.turn,G.over,(G.es||[]).map(e=>[e.id,e.hp,e.bl,e.st,e.act&&e.act.n]),G.rew&&G.rew.map(r=>[r.id,r.n]),G.rew2],Z&&[Z.deck,Z.hand,Z.disc,Z.gone,...Z.lane].map(ids),CRS&&[CRS.hp,CRS.coin,CRS.xp,CRS.fr,CRS.deck.map(c=>c.id),CRS.nr,CRS.box,CRS.shop&&CRS.shop.map(x=>[x.t,x.id,x.price,x.sold]),CRS.ev&&CRS.ev.id,CRS.ex&&[CRS.ex.L,CRS.ex.f,CRS.ex.i,CRS.ex.t]],GR.xp,UNITS.length],(k,v)=>k=='uid'?undefined:v);   // uid=ただの通し番号(画面が表示用に作る仮のカードの数で変わる)
 const hs=s=>{let a=5381;for(let i=0;i<s.length;i++)a=(a*33^s.charCodeAt(i))>>>0;return a};
 const rest=()=>new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=()=>r();c.port2.postMessage(0)});
 let se=0;const ui=f=>{try{f()}catch(e){se++}};   // 店の描き直しの失敗を数える(元の版には、1枚だけのカードの強化を買うと描き直せない不具合がある)
 for(let s=s0;s<s0+N;s++){const R=mkR(s*7919),pk=n=>Math.floor(R()*n),log=[],txt=[];RNG.seed(s);runEnd();const seen={};let n=0,why='上限まで',fights=0;
  window.tpCard=async(m,a)=>a.length?0:null;window.tpMulti=async(m,a,n)=>a.slice(0,n).map((_,i)=>i);window.tpEnemy=async()=>alive()[0];window.choose=async(m,o)=>o[0]&&o[0].v;window.pair2=async()=>'x';window.upCf=async()=>1;   // 途中の選択は決まった答えにする(選ぶ画面の作りが版で違うため)
  expStart(1);
  const win=()=>{for(const id of ['ovUp','ovUnK','ovUn','ovRm','ovSel','ovEnd','ovGot','ovQuit']){const o=document.getElementById(id);if(o&&getComputedStyle(o).display!='none'){const b=[...o.querySelectorAll('button')];if(b.length){(b[1]||b[0]).click();return id}}}return ''};
  const step=async()=>{const w=win();if(w)return w;if(!CRS)return null;const x=CRS.ex;
   if(G&&!G.over&&x.scr!='map'&&(x.t=='b'||x.t=='sw'||x.t=='boss'||x.t=='ev'&&!CRS.ev)){let a;P.hp=Math.max(P.hp,Math.round(maxHp()*.6));   // 途中で負けると先を比べられないので、HPは6割より減らさない
    if(G.turn>4)G.es.forEach(e=>{if(!e.dead&&e.hp>40)e.hp=Math.max(40,Math.round(e.hp*.7))});   // 長引く戦闘は早める(両方の版で同じ)
    const L=Z.lane.map((l,i)=>l[0]&&cost('take',l[0])<=G.en?i:-1).filter(i=>i>=0),r=R();
    if(!L.length||r<.08){A('e');a='終'}else if(r<.2){A('t',L[pk(L.length)],'h');a='ス'}else if(r<.3&&Z.hand.length){A('h',pk(Z.hand.length));a='出'}else if(r<.36){A('x');a='全'}else if(r<.42){A('p',PARTY[pk(PARTY.length)]);a='技'}else{A('t',L[pk(L.length)],'u');a='使'}
    for(let i=0;i<6000&&busy;i++)await rest();if(busy)throw Error('戦闘が止まった '+(G.es||[]).map(e=>e.id));if(G&&G.msg)G.msg='';return a}
   if(G&&G.over){if(G.rew){pickRew(pk(G.rew.length+1)-1);return '報'}if(G.rew2){pickRew2(pk(G.rew2.length+1)-1);return '追'}
    if(G.scv){if(G.scv.t=='go'){if(R()<.85)exNext();else courseFin();return '層'}const b=(CRS.box||[]).length;if(G.sct&&G.sct.length&&b<val(SCOUT.box)&&R()<.4){scAdd(pk(G.sct.length));scDone();return '仲'}scDone();return '仲0'}
    return null}
   if(x.scr=='map'){fights++;if(x.gate){exGate();const n=CRS.ev.gt.map((k,i)=>i).filter(i=>{const o=GATE.op[CRS.ev.gt[i]],f=EVFX[o.fx];return !f||!f.can||f.can(CRS.ev,o)});evGo(n[pk(n.length)]);return '始'}const o=x.f<0?x.M[0].map((_,i)=>i):x.M[x.f][x.i].nx;exGo(o[pk(o.length)]);return '図'}
   if(x.t=='shop'){for(let i=0;i<3;i++)ui(()=>buyShop(pk(CRS.shop.length)));if(CRS.coin>=rmCost()&&R()<.5){CRS.shop.rmv=1;ui(shopUI);rmPick(pk(dkKinds().length));ui(win);CRS.shop.rmv=0;ui(shopUI)}log.push(hs(st()));CRS.shop=null;CRS.freeRm=0;adv();return '店'}
   if(x.t=='rest'){if(R()<.5||!upCards().length)doRest();else{restUI(1);restPick(pk(upCards().length));win()}return '休'}
   if(x.t=='ev'){const e=CRS.ev;if(!e||e.done){evOut();return '出'}if(e.pick){if(e.pick.list.length)e.pick.on(pk(e.pick.list.length));else evOut();return '選'}evGo(pk(EVT[e.id].op.length));return '件'}
   return null};
  try{for(;n<3000;n++){const a=await step();log.push(hs(st()));txt.push(a);if(document.getElementById('app').innerHTML.match(/undefined|NaN/)&&!seen.bad)seen.bad=n;if(a==null){why=G&&G.over?String(G.over).replace(/<[^>]*>/g,' ').slice(0,14):'終わり';break}}}catch(e){why='エラー '+e.message}
  out.push({s,n,why,bad:seen.bad,log,txt,fights,se});se=0}
 return out};
(async()=>{const b=await chromium.launch(),T0=Date.now();
 const go=async(F,s,n)=>{const p=await b.newPage({viewport:{width:390,height:844}}),er=[];p.on('pageerror',e=>er.push(e.message));await p.route(/^https?:/,r=>r.abort());await p.goto('file://'+(F=='元'?F1:path.join(D,F2)));const r=await p.evaluate(play,[s,n]);await p.close();return {r,er}};
 const q=Math.max(1,Math.ceil(N/(W/2))),jobs=[];for(let s=S0;s<S0+N;s+=q)for(const F of ['元',F2])jobs.push(go(F,s,Math.min(q,S0+N-s)).then(x=>({F,...x})));
 const R=await Promise.all(jobs),A=R.filter(x=>x.F=='元').flatMap(x=>x.r),B=R.filter(x=>x.F!='元').flatMap(x=>x.r);let ng=0,tot=0;
 A.forEach((a,i)=>{const c=B[i],d=a.log.findIndex((h,k)=>h!=c.log[k]),same=d<0&&a.log.length==c.log.length;tot+=a.log.length;if(!same||c.bad!=null||c.se||/エラー/.test(a.why+c.why)){ng++;console.log('NG 種'+a.s,same?'同じ':'違う: '+d+'手目 '+a.txt.slice(Math.max(0,d-3),d+1)+' / '+c.txt.slice(Math.max(0,d-3),d+1),'|',a.n,a.why,'|',c.n,c.why,c.bad!=null?'おかしな文字 '+c.bad+'手目':'',c.se?'店の描き直しの失敗 '+c.se:'')}});
 const er=R.flatMap(x=>x.er.map(e=>x.F+': '+e));if(er.length){ng++;console.log('NG ページのエラー',[...new Set(er)].slice(0,5))}
 console.log(ng?'NG '+ng+'件':'全部OK: '+N+'個の種・'+tot+'手・'+A.reduce((n,a)=>n+a.fights,0)+'スポットで、'+BASE+' と今の '+F2+' は、1手ごとの状態が完全に同じ',Math.round((Date.now()-T0)/1000)+'秒');await b.close();if(TMP)fs.rmSync(TMP,{recursive:true});process.exitCode=ng?1:0})();
