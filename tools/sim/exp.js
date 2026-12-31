// 遠征を、最初から最後まで自動で遊ぶ(道・戦闘・報酬・店・安全区域・イベント・オートゲネスを、全部自分で選ぶ)。記録をファイルに足していき、最後にまとめを出す
// 使い方: node tools/sim/exp.js 秒 [始めの種] [lv=レベル] [w=先読みの幅] [pt=0,1,2,3|mix|ally] [o=記録のファイル] [file=index4.html]
//   heal=50 を付けると「層ボスのあと、減っているHPの50%を回復したら」を試せる(ゲームは変えない)
//   js="ENEMY.TR.hp=1000" のように書くと、始める前にその式を動かす(「この数字を変えたら、どうなる?」を、ゲームを変えずに試せる)
//         node tools/sim/exp.js -r 記録のファイル[,ファイル…] [lv=…] [-f]     記録をまとめるだけ(,でいくつかを合わせる。-f=カードとナチュリファクトごとの細かい表も)
//   lv=味方のレベル(1〜30。特化ptは攻撃力と防御力へ半分ずつ) / pt=mix 味方12体から4体ずつでたらめ(何も書かなければこれ)・ally 新しい味方8体から・番号 その4体
//   js="MDN='solo'" で、編成の決まった遠征(表 MDS)を遊ぶ
//   w=1手ごとに残す道の数(ai2.js。何も書かなければ4。0なら、1手先だけ見る前の頭 ai.js)。どちらも人より弱い。
//   カードは「1枚の見積もり」が高い物を取る。ナチュリファクトとオートゲネスは、でたらめに選ぶ(どれも同じくらい試すため)
const fs=require('fs'),path=require('path'),A=process.argv.slice(2),kv=Object.fromEntries(A.filter(a=>/^\w+=/.test(a)).map(a=>[a.slice(0,a.indexOf('=')),a.slice(a.indexOf('=')+1)])),nu=A.filter(a=>/^\d+$/.test(a)).map(Number),RD=A[0]=='-r';
const OUT=RD?A[1]:kv.o||'',FILE=path.resolve(__dirname,'../..',kv.file||'index3.html');
/* ページの中: 1回の遠征 */
const play=async([seed,LV,PT,WD,HL])=>{const t0=performance.now();RNG.seed(seed*7919+17);const pick=a=>a[rand()*a.length|0],pc=n=>Math.round(n*1000)/10;
 const al=PT=='ally'?[7,8,9,10,11,12,13,14]:PT=='mix'?[0,1,2,3,7,8,9,10,11,12,13,14]:PT.split(',').map(Number);if(PT=='mix'||PT=='ally'){const w=[];for(let i=0;i<4;i++)w.push(al.splice(rand()*al.length|0,1)[0]);PARTY=w}else PARTY=al;window.MDN&&(PARTY=[...MDS[MDN].party]);
 PARTY.forEach(o=>{const g=grOf(o);g.lv=LV-1;g.ns={hp:0,atk:Math.ceil((LV-1)/2),def:Math.floor((LV-1)/2)};grApply(o)});
 CRS=null;expStart(1,0,window.MDN);const D={s:seed,pt:[...PARTY],lv:LV,mh:maxHp(),tn:{},b:[],pk:[],shop:[],ev:[],gate:[],fl:[],nx:[],rest:[],nrF:{},nrB:{},used:{},cb:{},nrGet:[]};window.NRC=D.nrF;STAT={};
 /* 1ターンの使い方: 層ごとに [ターン,使った枚数,ストックに置いた,ストックから使った,スキル,余ったスタミナ,触ったレーン,同じレーンを2枚以上取ったターン,3枚以上] */
 let tl=[0,0,0,0,0],tc=[0,0,0,0];window.ALOG=a=>{const q=D.tn[CRS.ex.L]=D.tn[CRS.ex.L]||[0,0,0,0,0,0,0,0,0];if(a){if(a.k=='t'||a.k=='s')tl[a.i%10]++;tc['tsha'.indexOf(a.k)<0?3:'tsha'.indexOf(a.k)]++;return}const m=Math.max(...tl);q[0]++;q[1]+=tc[0]+tc[2];q[2]+=tc[1];q[3]+=tc[2];q[4]+=tc[3];q[5]+=G.en;q[6]+=tl.filter(n=>n).length;q[7]+=m>1?1:0;q[8]+=m>2?1:0;tl=[0,0,0,0,0];tc=[0,0,0,0]};
 const x=()=>CRS.ex,win=()=>{for(const id of ['ovUp','ovUn','ovUnK','ovRm','ovSel','ovOwn']){const o=document.getElementById(id);if(o){const b=[...o.querySelectorAll('button')];if(b.length){(b[1]||b[0]).click();return 1}}}return 0},wins=()=>{for(let i=0;i<6&&win();i++);},
 R=id=>RATE[id]==null?0:RATE[id],up1=()=>{const L=upCards().map((q,i)=>({i,v:(R(T[q.c.id].up)-R(q.c.id))*Math.min(q.k,q.x.k)+.05}));return L.sort((a,b)=>b.v-a.v)[0]},worst=()=>{const L=dkKinds().map((q,i)=>({i,q,v:isLab(T[q.c.id],'妨害')?-9:R(q.c.id)}));return L.sort((a,b)=>a.v-b.v)[0]},
 hpR=()=>CRS.hp/maxHp(),fl0=()=>D.fl.push({L:x().L,hp:pc(hpR()),mh:maxHp(),coin:CRS.coin,deck:CRS.deck.length,nr:(CRS.nr||[]).length,rare:CRS.deck.filter(c=>isLab(T[c.id],'レア')).length,xp:CRS.xp||0,cnt:mpCnt(x().M,-1,0),q:Math.round(CRS.deck.reduce((a,c)=>a+R(c.id),0)/CRS.deck.length*100)/100});
 fl0();let spent=0,got=0;
 /* 道: 先のスポットの値打ちを足していき、いちばん良い道へ(HPと養貨で変わる) */
 const way=()=>{const e=x(),h=hpR(),w={b:1,ev:1.4,shop:CRS.coin>=70?2.2:.8,sw:h>.65?2.3:h>.45?.4:-2.5,rest:.4+(1-h)*4.5,boss:0},m={},v=(f,i)=>{const k=f+','+i;if(m[k]!=null)return m[k];const n=e.M[f][i];return m[k]=w[n.t]+(n.nx&&n.nx.length?Math.max(...n.nx.map(j=>v(f+1,j))):0)};
  const o=e.f<0?e.M[0].map((_,i)=>i):e.M[e.f][e.i].nx;D.nx.push([o.length,new Set(o.map(i=>{const n=e.M[e.f+1][i];return n.t+(n.es||[]).join()})).size]);return o.map(i=>[i,v(e.f+1,i)+rand()*.6]).sort((a,b)=>b[1]-a[1])[0][0]};
 const evDo=gate=>{const e=CRS.ev,op=evRow(e).op,ok=op.map((o,i)=>i).filter(i=>{const o=op[i],f=EVFX[o.fx];return gate?!f||!f.can||f.can(e,o):f&&(!f.can||f.can(e,o))}),h=hpR();let k;
  if(gate)k=pick(ok);else{const good=ok.filter(i=>{const o=op[i];if(o.fx=='yeast'||o.fx=='unen'&&o.pay=='hp')return h>.6;if(['elite','ambush','steal','hpMh'].includes(o.fx))return h>.7;if(['rmHp','nrHp'].includes(o.fx))return h>.4;if(['healTire','mhHeal'].includes(o.fx))return h<.6;if(o.fx=='donate')return CRS.coin<200;if(o.fx=='heal')return h<.85;if(o.fx=='unen')return CRS.coin>220;return 1});k=good.length?pick(good):-1}
  D[gate?'gate':'ev'].push(gate?[x().L,e.gt,k<0?'':e.gt[k],ok.length]:[x().L,e.id,k,ok.length]);if(k<0)return 1;const o=op[k],c0=CRS.coin;evGo(k);if(G&&!G.over)return 2;
  for(let g=0;g<12&&CRS.ev&&CRS.ev.pick;g++){const p=CRS.ev.pick;let i=rand()*p.list.length|0;if(o.fx=='up'&&p.list[i].x)i=(up1()||{i:0}).i;if(o.fx=='rm')i=worst().i;p.on(i);wins()}
  if(CRS.coin>c0)got+=CRS.coin-c0;else spent+=c0-CRS.coin;return 1};
 let guard=0,why='';
 while(guard++<400){const e=x();
  if(G&&G.over&&e.scr!='map'){   // 戦闘が終わった後: 報酬 → もう1つ → 次へ
   if(P.hp<=0){why='負け';break}
   if(G.rew){const L=G.rew.map((r,i)=>({i,r,v:R(r.id)})).sort((a,b)=>b.v-a.v),b=L[0],y=b.v>.12;D.pk.push([e.L,G.rew.map(r=>r.id),y?b.r.id:'',b.r.n,G.kind,G.rew.some(r=>r.rare)?1:0]);pickRew(y?b.i:-1);continue}
   if(G.rew2){const i=rand()*G.rew2.length|0,r=G.rew2[i];if(r.t=='nr')D.nrGet.push(r.id);pickRew2(i);wins();continue}
   if(G.scv){if(G.scv.t=='go'){if(HL)CRS.hp=Math.min(maxHp(),Math.round(CRS.hp+(maxHp()-CRS.hp)*HL/100));exNext();fl0();continue}const bs=G.boss,last=bs&&e.L>=EXP.layers;scDone();if(last){why='クリア';break}continue}
   why='終わり方が分からない';break}
  if(e.scr=='map'){if(e.gate){exGate();if(e.gift)giftGo();evDo(1);if(CRS.ev&&!e.gate)evOut();continue}exGo(way());continue}
  if(e.t=='b'||e.t=='sw'||e.t=='boss'||e.t=='ev'&&G&&!G.over){if(G.meIdle)A('i');while(busy)await new Promise(r=>setTimeout(r,0));const h0=P.hp,m0=maxHp(),c0=CRS.coin,T0=SWN(),u0=Object.values(STAT).reduce((a,b)=>a+b,0),es=G.es.map(q=>q.id).join('+'),k=G.kind,eh=G.es.reduce((a,q)=>a+q.hp,0),mb=G.es.flatMap(q=>(q.members||[]).map(m=>m.id)).sort().join('+'),dk=[...CRS.deck.map(c=>c.id+'/'+c.o)].sort().concat(CRS.nr||[]).join().split('').reduce((h,c)=>(Math.imul(h,31)+c.charCodeAt(0))|0,7);window.CNT={d:0,b:0,h:0};CRS.deck.forEach(c=>D.cb[c.id]=(D.cb[c.id]||0)+1);(CRS.nr||[]).forEach(i=>D.nrB[i]=(D.nrB[i]||0)+1);
   if(WD)await AI.fight2(45,WD);else await AI.fight(45);if(tc.some(n=>n))ALOG();const dm=G.dum,tm=!dm&&P.hp>0&&(foes().length||G.conv);if(tm)P.hp=0;const tn=G.turn,h1=P.hp,dmN=dm?G.es[0].mhp-G.es[0].hp:0;A('z');for(let i=0;i<4000&&busy;i++)await new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=()=>r();c.port2.postMessage(0)});if(busy)throw Error('戦闘が止まった '+es);if(dm){D.dum=(D.dum||[]).concat([[e.L,Math.round(dmN)]]);continue}   // 案山子: 与えた合計だけ記録する
   const u=Object.values(STAT).reduce((a,b)=>a+b,0)-u0;D.b.push([e.L,e.f+1,k,es,pc(h0/m0),pc(Math.max(0,h1)/maxHp()),tn,u,h1>0?1:0,CRS.coin-c0,G.rt==null?1:Math.round(G.rt*100)/100,tm?1:0,eh,Math.round(CNT.d),Math.round(CNT.b),Math.round(CNT.h),mb||'',dk]);got+=CRS.coin-c0;continue}
  if(e.t=='shop'){const S=CRS.shop,c0=CRS.coin,buy=[],off=S.map(q=>[q.t+(q.pl?':'+q.pl:''),q.price]);for(let g=0;g<12;g++){const L=S.map((q,i)=>({i,q,p:q.price,v:q.sold?0:q.t=='nr'?2.6:q.t=='fr'?(q.k=='xp'?.3:1.3):q.t=='up'?(R(T[q.id].up)-R(q.id))*q.k*.6:Math.max(0,R(q.id)-.1)*(q.n>3?q.n*.24:q.n*.34)})).filter(a=>a.p<=CRS.coin&&a.v>.12);
    if(CRS.coin>=rmCost()&&CRS.deck.length>12&&(typeof rmLeft=='undefined'||rmLeft()>0)){const w=worst();if(w.v<.25)L.push({rm:w.i,p:Math.max(1,rmCost()),v:w.v<-1?1.6:.55})}if(!L.length)break;const b=L.sort((a,b)=>b.v/Math.sqrt(b.p)-a.v/Math.sqrt(a.p))[0];
    if(b.rm!=null){rmPick(b.rm);wins();buy.push('rm')}else{const y=b.q.t=='up'?{...b.q,o:(CRS.deck.find(c=>c.id==b.q.id)||{}).o}:null;buyShop(b.i,y);if(b.q.t=='nr')D.nrGet.push(b.q.id);buy.push(b.q.t+(b.q.pl?':'+b.q.pl:''))}}
   D.shop.push([e.L,c0,CRS.coin,buy,off]);spent+=c0-CRS.coin;CRS.shop=null;CRS.freeRm=0;adv();continue}
  if(e.t=='rest'){const u=upCards().length?up1():null;if(hpR()<.7||!u){D.rest.push([e.L,'heal',pc(hpR())]);doRest()}else{D.rest.push([e.L,'up',pc(hpR())]);restPick(u.i);wins()}if(e.scr!='map'&&CRS.rsd)restGo();continue}
  if(e.t=='ev'){if(!CRS.ev){adv();continue}if(CRS.ev.done){evOut();continue}if(CRS.ev.pick){let q=CRS.ev.pick;q.skip?q.skip():q.on(0);wins();continue}const r=evDo(0);if(r==2)continue;evOut();continue}
  why='知らないスポット '+e.t;break}
 const e=x();D.end=why||'長すぎ';D.at=[e.L,e.f+1,e.t];D.last={hp:pc(hpR()),coin:CRS.coin,deck:CRS.deck.length,nr:(CRS.nr||[]).length,rare:CRS.deck.filter(c=>isLab(T[c.id],'レア')).length,xp:CRS.xp||0};D.got=got;D.spent=spent;D.used={...STAT};D.dk={};CRS.deck.forEach(c=>D.dk[c.id]=(D.dk[c.id]||0)+1);D.nrs=[...(CRS.nr||[])];D.ms=Math.round(performance.now()-t0);runEnd();return D};
/* ページの準備: 頭・記録の印・カードの見積もり */
const prep=async()=>{FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;
 const sh=c=>({...c,deck:[...c.deck],nr:c.nr&&[...c.nr],box:c.box&&[...c.box],nrc:c.nrc&&{...c.nrc},nrs:c.nrs&&Object.fromEntries(Object.entries(c.nrs).map(([k,v])=>[k,[...v]])),plays:c.plays&&{...c.plays},fr:c.fr&&{...c.fr},pr:c.pr&&{...c.pr},ex:c.ex&&{...c.ex}});
 window.AIX={save:()=>CRS&&{c:sh(CRS)},load:k=>{const c=sh(k.c);Object.keys(CRS).forEach(i=>{if(!(i in c))delete CRS[i]});Object.assign(CRS,c)}};
 window.NRC={};Object.keys(NRFX).forEach(k=>{const f=NRFX[k];NRFX[k]=(x,r,...a)=>{if(!window.TRYING&&r&&r.id)NRC[r.id]=(NRC[r.id]||0)+1;return f(x,r,...a)}});
 window.CNT={d:0,b:0,h:0};on('hurt',q=>{if(window.TRYING||!G)return;if(q.o===P)CNT.h+=q.d>0?q.d:0;else CNT.d+=q.d>0?q.d:0});on('gotBlock',q=>{if(!window.TRYING&&q&&q.o===P)CNT.b+=q.n||0});
 const ids=Object.keys(T).filter(i=>!isSp(T[i])&&T[i].ops),own=i=>{const o=PARTY.find(o=>appear(i,o));return o==null?PARTY[0]:o},sum={},n={};
 for(const [k,es] of [['merry','neko'],['BR','rokuro'],['volta','volta','volta'],['mole','moth'],['SU']].entries()){RNG.seed(k*31+5);PARTY=[[0,1,2,3],[7,8,1,2],[9,10,3,0],[11,12,13,14],[0,7,9,12]][k];expStart();CRS.ex.L=2;CRS.ex.t='b';CRS.hp=Math.round(maxHp()*.7);FIGHT.t={n:'t',es:setEs(es)};init('t');await AI.step();await AI.step();await endTurn();if(P.hp<=0)continue;const r=await AI.rate(ids,own);for(const i in r){if(r[i]<=-99)continue;sum[i]=(sum[i]||0)+r[i];n[i]=(n[i]||0)+1}}
 const u=(sum.poke||1)/(n.poke||1);window.RATE_U=u;window.RATE={};ids.forEach(i=>{if(n[i])RATE[i]=Math.round((sum[i]/n[i]/u-(T[i].allE?3:val(V(typeof T[i].co=='object'?val(T[i].co):T[i].co))))*100)/100});runEnd();CRS=null;return {u:Math.round(u*10)/10,rate:RATE,n:Object.fromEntries(ids.map(i=>[i,T[i].n])),nr:Object.fromEntries(NR.map(r=>[r.id,r.n])),en:Object.fromEntries(Object.keys(ENEMY).map(i=>[i,ENEMY[i].n])),sp:SPECIES.map(s=>s.n),ev:Object.fromEntries(Object.keys(EVT).map(i=>[i,[EVT[i].n,EVT[i].op.map(o=>o.n.split('\n').pop())]])),gt:Object.fromEntries(Object.keys(GATE.op).map(i=>[i,GATE.op[i].n.split('\n')[0]])),co:Object.fromEntries(ids.map(i=>[i,[catOf(i,T[i]),T[i].co,isLab(T[i],'レア')?1:0]])),lv:GR.lvCost,lab:Object.fromEntries(ids.map(i=>[i,(T[i].lab||[]).join('・')]))}};
module.exports={play,prep};
if(require.main===module)(async()=>{let NM=null,recs=[];
 if(!RD){const {chromium}=require('playwright'),b=await chromium.launch(),end=Date.now()+(nu[0]||60)*1000,er=[];let s=nu[1]||1;const LV=+(kv.lv||1),PT=kv.pt||'mix',WD=kv.w==null?4:+kv.w,ai=fs.readFileSync(__dirname+'/ai.js','utf8')+';\n'+fs.readFileSync(__dirname+'/ai2.js','utf8');
  const W=async()=>{const p=await b.newPage();p.on('pageerror',e=>er.push('頁 '+e.message.slice(0,200)));await p.route(u=>u.protocol!='file:',r=>r.abort());await p.goto('file://'+FILE);await p.waitForTimeout(150);await p.evaluate(ai);if(kv.js)await p.evaluate(kv.js);const m=await p.evaluate(prep);NM=NM||m;while(Date.now()<end){const k=s++;try{const r=await p.evaluate(play,[k,LV,PT,WD,+(kv.heal||0)]);recs.push(r);if(OUT)fs.appendFileSync(OUT,JSON.stringify(r)+'\n')}catch(e){er.push('種'+k+' '+e.message.split('\n').slice(0,3).join(' | ').slice(0,400));if(er.length>12)break;await p.evaluate(()=>{busy=false;CRS=null})}}};
  await Promise.all([W(),W(),W()]);await b.close();if(OUT)fs.writeFileSync(OUT+'.nm',JSON.stringify(NM));if(er.length)console.log('エラー',er.length,[...new Set(er)].slice(0,6).join('\n'))}
 else{const L=OUT.split(',');recs=L.flatMap(f=>fs.readFileSync(f,'utf8').trim().split('\n').map(l=>JSON.parse(l)));NM=JSON.parse(fs.readFileSync(L[0]+'.nm','utf8'))}
 if(RD&&kv.lv)recs=recs.filter(r=>r.lv==+kv.lv);require('./exp_sum.js')(recs,NM,{full:A.includes('-f')})})();
