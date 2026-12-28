// Web版の「答え」を作る: でたらめな山札・でたらめな操作で戦闘を進め、1手ごとの状態を書き出す。Godot版(godot/test/compare.gd)が同じ操作をして、状態が同じかをくらべる。
// 使い方: node tools/godot/golden.js [戦闘の数=24] [種=1] [o=出力先(godot/test/golden.json)] [full]   full=状態の文を全部残す(ふだんは、短い数に縮めたものだけ。ちがいが出た時に、どこがちがうかを見るため)
// 使うカード・敵は、Godot側に部品がある物だけ(godot/core/ops.gd の表の名前を読んで決める)。部品を足すと、自動でふえる。
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),R=f=>path.resolve(__dirname,'../..',f);
const A=process.argv.slice(2),FULL=A.includes('full'),O=(A.find(a=>a.startsWith('o='))||'o='+R('godot/test/golden.json')).slice(2),N=A.filter(a=>/^\d+$/.test(a)).map(Number);
const HAVE=[...fs.readFileSync(R('godot/core/ops.gd'),'utf8').split('static func arg')[0].matchAll(/"(\w+)": _/g)].map(m=>m[1]);
/* 数える・選ぶ: ページの中で動く */
const page=({HAVE,n,seed,FULL})=>{
 const ALL=new Set(HAVE),OKF=new Set(['n','k','lab','co','t','pw','up','ops','cat','cc','upOf','en','blm','ask','noRew','noUp','noOwn','ri','hl','allE','pas']),OKE=new Set(['n','multi','hp','atk','def','pt','acts','start','ritLate','startBl','turnBlock','noScout','elite','boss','note','pty','face','lab','ptv']),OKA=new Set(['id','n','pw','ops','cnt','times','first','nx','once','even','p','txt']),OKN=new Set(['ex','dv','keep','ns','np','bomb','cd','dd','n','tmp','uq','dur','rc']),OKS=new Set(['disc','mult','vul']);
 const opsOK=x=>!Array.isArray(x)||((typeof x[0]!='string'||!OPS[x[0]]||ALL.has(x[0])&&(x[0]!='st'||OKS.has(x[1])))&&x.every(opsOK));
 const need=x=>{const S=new Set(),w=x=>{if(!Array.isArray(x))return;if(typeof x[0]=='string'&&OPS[x[0]]&&!ALL.has(x[0]))S.add(x[0]);x.forEach(w)};w(x);return [...S]};
 const cardOK=t=>t.ops&&Object.keys(t).every(k=>OKF.has(k))&&opsOK(t.ops)&&(t.en||[]).every(k=>Object.keys(ENCH[k]).every(z=>OKN.has(z)));
 const foeOK=E=>E.acts&&E.acts.length&&E.hp<2000&&Object.keys(E).every(k=>OKE.has(k))&&opsOK(E.start||[])&&E.acts.every(a=>Object.keys(a).every(k=>OKA.has(k))&&opsOK(a.ops))&&!JSON.stringify([E.acts,E.start||0]).match(/"(自身以外|部下|id:)/);
 const cards=Object.keys(T).filter(k=>cardOK(T[k])),foesL=Object.keys(ENEMY).filter(k=>foeOK(ENEMY[k])&&cardsIn(ENEMY[k]).every(c=>cards.includes(c)||T[c].k=='jk'&&Object.keys(T[c]).every(k=>OKF.has(k))&&(T[c].en||[]).every(e=>Object.keys(ENCH[e]).every(z=>OKN.has(z)))));
 function cardsIn(E){const S=new Set(),w=x=>{if(!Array.isArray(x))return;if(['add','addDeck'].includes(x[0]))S.add(x[1]);x.forEach(w)};E.acts.forEach(a=>w(a.ops));return [...S].filter(c=>T[c])}
 const total=Object.keys(T).filter(k=>T[k].ops).length,lack={};Object.values(T).forEach(t=>{const L=t.ops?need(t.ops):[];L.forEach(k=>(lack[k]=lack[k]||[0,0])[L.length==1?0:1]++)});
 /* 状態を1行の文字にする(godot/core/battle.gd の state_line と同じ形) */
 const tm=t=>t===Infinity?'I':t,f=c=>c.id+'@'+(c.o==null?-1:c.o)+(c.en.length?':'+c.en.join('.'):''),fs=a=>a.map(f).join(','),lvs=o=>Object.keys(LVN).flatMap(k=>((o.st.lv||{})[k]||[]).map(q=>k+q.L+'/'+tm(q.t)+(q.f?'f':''))).join('+'),pbs=o=>(o.pb||[]).map(q=>q.n+'/'+tm(q.t)).join('+');
 const st=ov=>[G.turn,G.en,riN(),P.hp,P.bl,pbs(P),lvs(P),P.st.disc||0,Object.keys(RUN.ask).filter(o=>RUN.ask[o]).map(o=>o+'='+RUN.ask[o]).join(','),G.es.map(e=>[e.id,e.hp,e.bl,e.dead?1:0,e.acts.indexOf(e.act),e.st.sho||0,lvs(e),pbs(e)].join(' ')).join(';'),Z.lane.map(fs).join('/'),Z.up.map(fs).join('/'),fs(Z.hand),fs(Z.disc),fs(Z.deck),fs(Z.gone),RNG.s,ov].join('|');
 const hash=s=>{let h=2166136261;for(const b of new TextEncoder().encode(s)){h^=b;h=Math.imul(h,16777619)>>>0}return h};
 let s=seed>>>0;const rnd=k=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return (s>>>8)%k};   // 操作を決める乱数(ゲームの乱数とは別)
 let PK=[];const one=(k,cancel)=>{const i=cancel&&rnd(12)==0?-1:rnd(k);PK.push(i);return i};
 window.tpEnemy=async()=>{const a=alive(),i=one(a.length,1);return i<0?null:a[i]};window.tpCard=async(m,a,c)=>{const i=one(a.length,c);return i<0?null:i};window.choose=async(m,o,c)=>{const i=one(o.length,0);return o[i].v};
 window.tpMulti=async(m,a,k,c)=>{if(c&&rnd(12)==0){PK.push(-1);return null}const L=a.map((_,i)=>i),g=[];for(let i=0;i<k;i++)g.push(L.splice(rnd(L.length),1)[0]);PK.push(g);return g};
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k]);render=()=>{};
 const deal=cards.filter(k=>T[k].k!='jk'&&!T[k].ask),atk=deal.filter(k=>T[k].cat=='オフェンス'),used=new Set();let left=[...deal];
 return (async()=>{const cases=[];for(let g=0;g<n;g++){
  PARTY=[0,1,2,3];const deck=[];for(let i=0;i<14+rnd(10);i++){if(!left.length)left=[...deal];const k=i%5<2?atk[rnd(atk.length)]:i%5<4?left.splice(rnd(left.length),1)[0]:deal[rnd(deal.length)];deck.push([k,T[k].noOwn?-1:rnd(4)])}
  const es=[];for(let i=0,m=1+rnd(3);i<m;i++)es.push(foesL[rnd(foesL.length)]);
  const sd=rnd(1<<24),hist=[],lines=[];buildDeck=()=>deck.map(([k,o])=>mk(k,o<0?null:o));FIGHT.t={n:'t',es};RUN=newRun();RNG.seed(sd);CRS=null;UID=0;init('t');let ov='';
  const rec=a=>{G.q.length=0;ov=P.hp<=0?'lose':!foes().length?'win':'';hist.push([...a,PK]);PK=[];const L=st(ov);lines.push(FULL?L:hash(L))};
  lines.push(FULL?st(''):hash(st('')));
  for(let k=0;k<90&&!ov;k++){const L=[];Z.lane.forEach((l,j)=>{const c=l[0];if(!c)return;const co=cost('take',c);if(c.allE?G.en<1:G.en<co)return;if(canUse(c))L.push(['use',j],['use',j],['use',j]);if(Z.hand.length<2&&!hasE(c,'ns')&&rnd(3)==0)L.push(['stock',j])});
   Z.hand.forEach((c,i)=>{if(canUse(c)&&rnd(2))L.push(['hand',i])});PARTY.forEach(o=>{const a=askOf(o);if(a&&cards.includes(a.card)&&(RUN.ask[o]||0)>=val(a.need))L.push(['skill',o])});if(shufOK()&&rnd(4)==0)L.push(['shuf',0]);
   const a=!L.length||rnd(14)==0?['end',0]:L[rnd(L.length)];G.msg='';
   if(a[0]=='use'){const c=Z.lane[a[1]][0];used.add(c.id);await take(a[1],'u')}else if(a[0]=='stock')await take(a[1],'h');else if(a[0]=='hand')await useHand(a[1]);else if(a[0]=='skill')await useAsk(a[1]);else if(a[0]=='shuf')await shufBtn();else await endTurn();rec(a)}
  cases.push({seed:sd,hp:maxHp(),units:Object.fromEntries(PARTY.map(o=>[o,{atk:statv(o,'atk'),def:statv(o,'def'),sp:UNITS[o].sp,...(askOf(o)?{ask:val(askOf(o).need)}:{})}])),deck,es,acts:hist,h:lines})}
  return {cases,info:{cards:cards.length,total,used:used.size,foes:foesL,lack:Object.entries(lack).sort((a,b)=>b[1][0]-a[1][0]||b[1][1]-a[1][1]).map(([k,v])=>[k,...v])}}})()};
(async()=>{const b=await chromium.launch(),p=await b.newPage();let bad=0;p.on('pageerror',e=>{bad=1;console.log('エラー',e.message)});await p.route(/^https?:/,r=>r.abort());await p.goto('file://'+R('index3.html'));await p.waitForTimeout(250);
 const d=await p.evaluate(page,{HAVE,n:N[0]||24,seed:N[1]||1,FULL});await b.close();
 fs.writeFileSync(O,'{"note":"node tools/godot/golden.js が作る。手で直さない","cards":'+d.info.cards+',"total":'+d.info.total+',"cases":[\n'+d.cases.map(c=>JSON.stringify(c)).join(',\n')+'\n]}\n');
 console.log('答えを作った: 戦闘 '+d.cases.length+'回・'+d.cases.reduce((a,c)=>a+c.acts.length,0)+'手 → '+path.relative(R('.'),O)+' ('+Math.round(fs.statSync(O).size/1024)+'KB)');
 console.log('Godot側で動くカード '+d.info.cards+'/'+d.info.total+'種(この中で使った '+d.info.used+'種)・敵 '+d.info.foes.length+'種('+d.info.foes.join(' ')+')・部品 '+HAVE.length+'個');
 console.log('次に足すと良い部品(それだけで動くようになるカードの数/ほかの部品も要るカードの数): '+d.info.lack.slice(0,14).map(x=>x[0]+' '+x[1]+'/'+x[2]).join('、'));if(bad)process.exit(1)})();
