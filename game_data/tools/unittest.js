// 個別の検証: node tools/unittest.js (事前に python3 build.py)。バランス調整・技の袋方式・スポットの遅延抽選・補充・総攻撃表示などを確かめる。NG があれば終了コード1
const fs=require('fs'),vm=require('vm');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8');
const m=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n');
const mk=()=>new Proxy({style:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},dataset:{},innerHTML:'',textContent:'',appendChild(){},append(){},remove(){},querySelector(){return null},querySelectorAll(){return[]},closest(){return null},addEventListener(){},getBoundingClientRect(){return{}}},{get:(t,k)=>k in t?t[k]:undefined,set:(t,k,v)=>{t[k]=v;return true}});
const ctx={document:{getElementById:()=>mk(),querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},body:mk(),createElement:()=>mk(),elementFromPoint:()=>null},localStorage:{getItem(){return null},setItem(){}},getComputedStyle:()=>({display:'none'}),setTimeout,clearTimeout,console,Date,Math,JSON,Object,Array,Set,Proxy,Promise};
ctx.window=ctx;vm.createContext(ctx);
try{vm.runInContext(m,ctx)}catch(e){console.log('LOADERR',e.stack.split('\n').slice(0,4).join('\n'));process.exit(1)}

const P_=vm.runInContext(`(async()=>{const out=[];const ok=(c,m)=>out.push((c?'OK  ':'NG  ')+m);try{
FX.speed='off';

/* 1 敵の数値 */
ok(ENEMY.B.hp==120&&ENEMY.B.acts.length==1&&ENEMY.B.acts[0].n=='攻撃','ケチャラガー HP120・攻撃のみ');
ok(ENEMY.cult.hp==300&&ENEMY.slime.hp==70&&ENEMY.slimeS.hp==50&&ENEMY.sw.hp==360&&ENEMY.boss.hp==400&&ENEMY.spider.hp==220&&ENEMY.volta.hp==80,'各HP');
ok(JSON.stringify(ENEMY.slime.acts[1].ops)==JSON.stringify([['addDeck','sticky']])&&JSON.stringify(ENEMY.slimeS.acts[1].ops)==JSON.stringify([['addDeck','sticky']]),'サイボート本体・セルの混入=山札へねばねば');
ok(T.sticky.n=='ねばねば'&&T.junk.n=='デブリ'&&JSON.stringify(T.sticky.en)==JSON.stringify(T.junk.en)&&T.sticky.co==T.junk.co,'ねばねば=デブリと同内容');
/* 2 カード */
ok(val(mk('brace',0).pw[0])==30,'身構え30');ok(val(mk('tackle',0).blm)==.4,'タックル0.4');ok(val(mk('h2',0).pw[0])==495,'水素爆鳴495');
ok(JSON.stringify(T.moon.ops)==JSON.stringify([['hpCost',6],['gainEn',2]])&&ef(['gainEn',2],T.moon).p.join('')=='スタミナ2を得る','月月火月水木月 スタミナ2を得る');
ok(['flame','wave','thunder','heal','axe'].every(id=>!T[id])&&typeof SP=='undefined'&&!FR.k.sp,'必殺技(5つ)・必殺技強化の果実は消えている');
ok(REST_RATE==.2,'休憩20%');ok(val(RW.coef)==3,'養貨3倍');ok(!NR.some(r=>r.id=='bottle')&&NR.find(r=>r.id=='cat').d=='戦闘終了時に養貨+2'&&val(NR.find(r=>r.id=='cat').v)==2,'水筒削除・ねこ');
/* 3 敵パーティ */
let bad=0,chk2=0;for(let i=0;i<200;i++){const p=mkParty();p.members.forEach(m=>{chk2++;const E=ENEMY[m.id];const k0=(EPT.l1ids.includes(m.id)?EPT.l1:1)*(EPT.base+Math.max(0,EPT.lowPt-val(E.pt))*EPT.low);const k=1+(k0-1)/2;if(m.hp!=rd(E.hp*k))bad++;if(m.acts.some(a=>a.n=='特殊行動'))bad++;if(m.id=='slime'&&!m.acts.some(a=>a.n=='セル召喚'))bad++;if(m.id=='merry'&&m.rg!=EPT.rg)bad++})}
ok(bad==0,'敵パーティ 強化は中間・特殊行動なし・セル召喚と再生半減は残る('+chk2+'体)');
/* 4 サイボートの混入 */
FIGHT.t1={n:'t',es:['slime']};init('t1');P.hp=99999;{const e=G.es[0];const before=Z.deck.length;const cnt=()=>[...Z.deck,...Z.disc,...Z.lane.flat(),...Z.up.flat(),...Z.hand,...Z.gone].filter(c=>c.id=='sticky').length;
 e.act=e.acts[1];const d0=Z.disc.length;await endTurn();
 ok(cnt()==1&&Z.deck.filter(c=>c.id=='sticky').length==1,'サイボート混入→山札に ねばねば1枚(捨て札でなく): deck内='+Z.deck.filter(c=>c.id=='sticky').length);}
/* 5 補充系(山札0の空き枠) */
FIGHT.t2={n:'t',es:['buta']};init('t2');P.hp=99999;
{const R=val(CFG.rows);[...Z.deck].forEach(c=>move(c,'disc'));
 const cols=Z.lane.length;const lanesFull=()=>Z.lane.filter(L=>L.length<R).length;
 [0,2].forEach(j=>{const c=Z.lane[j][0];move(c,'disc')});
 const v0=Z.lane.reduce((s,L)=>s+(R-L.length),0);
 const a=Z.disc[0],b=Z.disc[1];
 await OPS.toDeck({k:a});const v1=Z.lane.reduce((s,L)=>s+(R-L.length),0);
 ok(v0==2&&v1==1&&Z.deck.length==0,'空き2・山札0→1枚戻すと即1枠だけ補充 (空き '+v0+'→'+v1+')');
 await OPS.toDeck({k:b});const v2=Z.lane.reduce((s,L)=>s+(R-L.length),0);
 ok(v2==0&&G.pend==0,'もう1枚戻すと全部埋まり補充待ち解除 (空き '+v2+')');}
{FIGHT.t3={n:'t',es:['buta']};init('t3');const R=val(CFG.rows);const n0=Z.deck.length;[0,1,2].forEach(j=>move(Z.lane[j][0],'disc'));const c=Z.disc[0];await OPS.toDeck({k:c});
 const v=Z.lane.reduce((s,L)=>s+(R-L.length),0);ok(v==0||Z.deck.length==0,'山札に在庫あり: 空きに自動補充 空き'+v+' 山札'+Z.deck.length);}
/* 6 敵の表記と総攻撃 */
FIGHT.t4={n:'t',es:['B','B']};init('t4');P.hp=99999;
{const e0=G.es[0],e1=G.es[1];const tot=()=>eTotal();ok(tot()==72,'総攻撃 36+36=72 → '+tot());
 P.st.vul=.5;ok(tot()==108&&actTxt(e0,e0.act).includes('ダメージ 54'),'被ダメ+50%を反映 → '+tot()+' / '+actTxt(e0,e0.act));
 P.st.vul=0;lvAdd(e0,'down',1,1);ok(tot()==68&&actTxt(e0,e0.act).includes('ダメージ 32'),'敵の弱化Lv1(−10%)を反映 → '+tot());
 lvAdd(P,'ddown',2,2);ok(tot()==rd(rd(36*.9)*1.2)+rd(36*1.2),'パーティ防御DOWN Lv2(+20%)も反映 → '+tot());
 e1.dead=1;ok(eTotal()==rd(rd(36*.9)*1.2),'倒した敵は数えない → '+eTotal());}
FIGHT.t5={n:'t',es:['party']};init('t5');{const t=eTotal();let h=0;eviews(G.es[0]).forEach(v=>{const a=v.act;(a.ops||[]).forEach(q=>{if(q[0]=='hit'&&q[1]=='パーティ'&&(q[3]!=null||a.pw))h+=eDmg(v,q,a)*(typeof q[2]=='number'?q[2]:1)})});ok(t==h,'敵パーティ4体も合算 '+t);}
FIGHT.t6={n:'t',es:['EV']};init('t6');{const e=G.es[0];e.act=e.acts.find(a=>a.id=='e2');ok(eTotal()==2*rd(35*.6)&&actTxt(e,e.act).includes('×2'),'連撃(2回)は合算 '+eTotal()+' / '+actTxt(e,e.act));}
/* 7 ライトニングボルト */
FIGHT.t7={n:'t',es:['B','B']};init('t7');P.hp=99999;{const c=mk('lbolt',0);await run(c.ops,{c,tl:-1});ok(G.es.every(e=>lvTop(e,'down')==2&&e.st.lv.down[0].t==1),'ライトニングボルト 弱化Lv2・1ターン');}
/* 8 まねきネコ・養貨3倍 */
FIGHT.t8={n:'t',es:['B','B']};
CRS={seed0:1,st:0,hp:200,coin:0,miss:0,deck:buildDeck(),nr:['cat'],ex:{L:1,M:[],f:0,i:0,t:'b'}};init('t8');
G.es.forEach(e=>{e.hp=0;e.dead=1});G.over='勝利!';const pts=G.pts;courseEnd();ok(CRS.coin==pts*3+2&&G.cn==pts*3+2,'戦闘終了: 強さ点'+pts+'×3+2='+CRS.coin);
CRS.nr=[];init('t8');G.es.forEach(e=>{e.hp=0;e.dead=1});G.over='勝利!';CRS.coin=0;courseEnd();ok(CRS.coin==pts*3,'ねこ無し '+CRS.coin);

const cyc=(id,n)=>{FIGHT.tt={n:'t',es:[id]};init('tt');const e=G.es[0];e.bag=[];e.last=null;e.fired=1;e.nx=null;const r=[];for(let k=0;k<n;k++){roll1(e);r.push(e.act.id||e.act.n);e.last=e.act;if(e.act.nx)e.nx=e.act.nx}return r};
/* 技の袋 */
{let bad=0,seq=[];for(let s=1;s<=50;s++){RNG.seed(s);const r=cyc('merry',60);seq.push(r);for(let c=0;c<20;c++){const w=r.slice(c*3,c*3+3);if(w.filter(x=>x=='m1').length!=1||w.filter(x=>x=='m2').length!=2)bad++;if(c>0&&r[c*3]==r[c*3-1]&&r[c*3]=='m1')bad++;if(c>0&&r[c*3-1]=='m2'&&r[c*3]=='m2')bad++}}
 ok(bad==0,'メリーバッド: 3回で攻撃1・なにもしない2、周の変わり目は直前と同じ技を避ける(違反'+bad+')');}
{let bad=0;for(let s=1;s<=50;s++){RNG.seed(s);const r=cyc('spider',80);for(let c=0;c<20;c++){const w=r.slice(c*4,c*4+4);if(new Set(w).size!=4)bad++;if(c>0&&r[c*4]==r[c*4-1])bad++}}
 ok(bad==0,'スパイダラス: 4回で全行動1回ずつ・周の変わり目で連続なし(違反'+bad+')');}
{let bad=0;for(let s=1;s<=50;s++){RNG.seed(s);const r=cyc('volta',60);for(let c=0;c<20;c++){const w=r.slice(c*3,c*3+3);if(new Set(w).size!=3)bad++;if(c>0&&r[c*3]==r[c*3-1])bad++}}
 ok(bad==0,'ボルタ: 3回で全行動1回ずつ(違反'+bad+')');}
{FIGHT.tt={n:'t',es:['cult']};init('tt');const e=G.es[0];ok(e.act.n=='ハイ・ヴォルテージ','エクストリー: 1ターン目は開幕技');const r=[];for(let k=0;k<6;k++){e.last=e.act;roll1(e);r.push(e.act.n)}ok(r.every(x=>x=='攻撃'),'エクストリー: 2ターン目以降は攻撃のみ');}
{let bad=0,bt=0;for(let s=1;s<=50;s++){RNG.seed(s);const r=cyc('LJ',90);r.forEach((x,i)=>{if(x=='l4'&&r[i-1]!='l3')bad++;if(r[i-1]=='l3'&&x!='l4')bad++});for(const id of ['l1','l2','l3']){if(!r.includes(id))bad++}
  const nb=r.filter(x=>x!='l4');for(let c=0;c+3<=nb.length&&c<30;c+=3){if(new Set(nb.slice(c,c+3)).size!=3)bt++}}
 ok(bad==0&&bt==0,'LJ: 溜め攻撃は防御+溜めの次だけ・袋は3つの行動が1回ずつ(違反'+bad+'/'+bt+')');}
{RNG.seed(7);const r=cyc('slime',40);let bad=0;for(let c=0;c<20;c++){const w=r.slice(c*2,c*2+2);if(new Set(w).size!=2)bad++}ok(bad==0,'サイボート: 2回で攻撃・混入が1回ずつ(違反'+bad+')');}
/* 敵パーティ: セル召喚は約12%の確率・他は袋 */
{let tot=0,sp=0;for(let t=0;t<400;t++){const q=mkParty();q.members.forEach(m=>{m.fired=1;if(m.id!='slime')return;for(let k=0;k<50;k++){roll1(m);m.last=m.act;tot++;if(m.act.n=='セル召喚')sp++}})}
 ok(tot>0&&sp/tot>.09&&sp/tot<.15,'敵パーティのセル召喚 約12% → '+(sp/tot*100).toFixed(1)+'% ('+tot+'回)');
 let bad=0;for(let t=0;t<100;t++){const q=mkParty();q.members.forEach(m=>{m.fired=1;const nm=m.acts.filter(a=>a.p==null);const seq=[];for(let k=0;k<nm.length*6;k++){roll1(m);m.last=m.act;if(m.act.p==null)seq.push(m.act)}
   const L=nm.reduce((s,a)=>s+(a.times!=null?a.times:1),0);for(let c=0;c+L<=seq.length&&c<3*L;c+=L){const w=seq.slice(c,c+L);nm.forEach(a=>{if(w.filter(x=>x===a).length!=(a.times!=null?a.times:1))bad++})}})}
 ok(bad==0,'敵パーティのメンバーも袋方式で周回(違反'+bad+')');}
/* 社会派(ボルタ) */
{FIGHT.tt={n:'t',es:['volta','volta','volta']};init('tt');G.es.forEach(e=>{e.bag=[];e.last=null});let bad=0;const lead=[];for(let k=0;k<30;k++){rollAll();const a=G.es.map(e=>e.act.id);if(new Set(a).size!=1)bad++;lead.push(a[0]);G.es.forEach(e=>{e.last=e.act})}
 let b2=0;for(let c=0;c<10;c++){if(new Set(lead.slice(c*3,c*3+3)).size!=3)b2++}ok(bad==0&&b2==0,'ボルタ3体は同じ行動・先頭の袋で3回に1周(不一致'+bad+'/周回違反'+b2+')');}
/* 召喚された敵が行動を持つ */
{FIGHT.tt={n:'t',es:['slime']};init('tt');await OPS.summon({}, 'slimeS',2);const s=G.es.slice(1);ok(s.length==2&&s.every(e=>e.act&&e.act.n),'召喚したセルも行動を持つ');}
/* マップ: 敵の抽選のタイミング */
RNG.seed(99);PARTY=[0,1,2,3];expStart();{const e=CRS.ex,M=e.M;
 ok(M.slice(1).flat().filter(n=>n.t=='b').every(n=>!n.es),'マップ作成直後: 2階以降の戦闘スポットは未抽選');
 ok(M[0].filter(n=>n.t=='b').every(n=>n.es&&n.es.length),'1階は表示時に抽選済み');
 ok(M.flat().filter(n=>n.t=='sw'||n.t=='boss').every(n=>n.es),'強敵・ボスはマップ作成時に決定');
 exEnter(0);const nx=M[e.f][0].nx;mapUI();
 ok(M[1].every((n,i)=>n.t!='b'||(nx.includes(i)?!!n.es:!n.es)),'スポットを終えてマップに戻ると、次に進めるスポットだけ抽選');
 const u=M[2].findIndex(n=>n.t=='b');if(u>=0)ok(spotInfo(e,2,u).lines.join('').includes('敵: ？？？'),'未抽選スポットの詳細は「敵: ？？？」');
 ok(Object.keys(exSeen(e).b).length>0||M[0][0].t!='b','進んだ戦闘スポットの種類が数えられる');}
/* 出現回数による優先 */
{CRS={ex:{L:1,M:[],f:-1,i:-1}};const use=id=>({B:1}[id]||0);const seen={};for(let k=0;k<300;k++){const es=exEnc(()=>'B',1,'f',use);seen[es.join('+')]=1}
 ok(JSON.stringify(Object.keys(seen).sort())==JSON.stringify(['cult','slime+buta+buta']),'1層前半: ケチャラガー1回済み→含まない2パターンだけ');
 const use2=id=>({spider:2,merry:1}[id]||0);let g=true;for(let k=0;k<200;k++){const es=exEnc(()=>'B',2,'f',use2);const s=new Set(es);if(!(s.has('volta')&&s.has('merry')&&s.size==2&&es.filter(x=>x=='volta').length==3))g=false}
 ok(g,'2層: 回数が少ない2種(ボルタ3体+メリーバッド)');}
{let allk=true;for(let k=0;k<100;k++){RNG.seed(k+1);const M=[[{t:'b',nx:[0]},{t:'b',nx:[0]}],[{t:'rest',nx:[]}]];CRS={ex:{L:2,M,f:-1,i:-1}};exDraw();const u=new Set([...M[0][0].es,...M[0][1].es]);if(u.size!=3)allk=false}
 ok(allk,'同時に選べる2スポットは、3種すべてが出る(別の種になりやすい)');}
{const M=[[{t:'sw',nx:[0],es:['party']}],[{t:'b',nx:[]}]];CRS={ex:{L:2,M,f:-1,i:-1}};exEnter(0);const sn=CRS.ex.seen;ok(sn.sw.party==1&&Object.keys(sn.b).length==0,'敵パーティは強敵の袋だけに数える');}
{G={scv:1};RNG.seed(5);CRS={ex:{L:1,M:genMapEs(1),f:-1,i:-1,seen:{b:{B:3},sw:{},boss:{}}}};exNext();ok(!CRS.ex.seen||Object.values(CRS.ex.seen.b).every(v=>v==0),'層が変わると出現回数はリセット');}

// --- カードのラベル(レベルあり・なし・複数持ち・付与とは別)
{const L=(id)=>T[id].lab.filter(l=>l!='コモン'&&l!='レア'&&l!='試作'),lv=(id,l)=>labLv(mk(id,0),l);
 ok(JSON.stringify(L('brace'))=='["体術"]'&&lv('brace','体術')==1&&lv('tackle','体術')==2,'身構え=体術Lv1・タックル=体術Lv2');
 ok(lv('crash','重攻撃術')==1&&lv('hardCrash','重攻撃術')==2&&lv('flip','慧眼')==1&&lv('focus','星団祈祷')==1,'重攻撃術・慧眼・星団祈祷のLv');
 ok(lv('dam','止水')==1&&lv('aqua','止水')==2&&lv('eruption','ヒート')==2&&lv('river','流水')==2&&lv('force','エンド')==1&&lv('jab','時空')==1&&lv('hook','時空')==1,'止水・ヒート・流水・エンド・時空のLv');
 ok(lv('dfS','通常防御')==1&&!T.dfS.lv&&labTxt(mk('dfS',0)).join()=='通常防御','レベル未記載のラベルはLv1扱い・表示は名前だけ');
 ok(labTxt(mk('brace',0)).join()=='試作,体術 Lv1'&&labTxt(mk('aqua',0)).join()=='試作,止水 Lv2','レベルを書いたラベルは「名前 Lvn」と表示');
 ok(labLv(mk('dfS',0),'体術')==0,'持たないラベルは0');
 ok(['dfS','dfL'].every(i=>isLab(mk(i,0),'通常防御'))&&['poke','pokeP'].every(i=>isLab(mk(i,0),'通常攻撃')),'通常防御=防御・防御大 / 通常攻撃=通常攻撃・通常攻撃＋');
 ok(['fade','escape','jump'].every(i=>isLab(mk(i,0),'アクロバット')),'アクロバット3枚');
 ok(['ライトニング:lbolt,chain','CHON:nitro,h2,antis','ソード:polish,rend','インパルスショット:bilaster,boomgun,oneMag','物的ふるまい:flock,rocket','多勢:worm,raid','トリック:strings,taunt','応用動作術:centi,uturn','棘:thornTail,thorn'].every(x=>{const[n,l]=x.split(':');return l.split(',').every(i=>isLab(mk(i,0),n))}),'同じラベルを持つカードの組');
 ok([['fall','スマッシュ'],['inspire','理能五科'],['pulp','微小面積'],['wing','元素金属'],['tail','尾力'],['moon','生命力'],['wit','賢者'],['beam','アルティメット']].every(([i,n])=>isLab(mk(i,0),n)),'1枚ずつのラベル');
 ok(isLab(mk('junk',0),'妨害')&&isLab(mk('biri',0),'妨害')&&isLab(mk('sticky',0),'妨害'),'ねばねば・ビリビリ・デブリは妨害');
 ok(T.flameEdge.lab.join()=='コモン'&&T.momo.lab.join()=='コモン','炎の刃角・桃鎧ビームは新しいラベルなし');
 ok(CH.every((_,o)=>!appear('thorn',o)),'飛来棘は報酬に出ない(棘ラベルがあっても)');
 ok(T.brace.en===undefined||!JSON.stringify(T.brace.en).includes('体術'),'ラベルは付与(en)に入っていない');
 ok(Object.keys(T).filter(i=>T[i].lv).every(i=>Object.keys(T[i].lv).every(l=>T[i].lab.includes(l))),'lv に書いたラベルは必ず lab にもある')}

// --- キャラのラベル(A〜D)
{const nm=i=>CH[i].n,has=(o,id)=>appear(id,o);
 ok(nm(0)=='レイヨー'&&nm(1)=='コーデンス'&&nm(2)=='ニワギョ'&&nm(3)=='タイヤレス','名前: レイヨー・コーデンス・ニワギョ・タイヤレス');
 ok([0,1,2,3].every(o=>['炎熱全般','電気全般','水全般','インパルスショット'].every(b=>CH[o].big.includes(b)&&CH[o].blv[b]==2)),'4人とも 炎熱全般・電気全般・水全般・インパルスショット がLv2');
 ok(JSON.stringify([0,1,2,3].map(o=>[val(CH[o].hp),val(CH[o].atk),val(CH[o].def)]))==JSON.stringify([[100,15,15],[100,15,15],[100,15,15],[100,15,15]]),'HP・攻撃力・防御力は今と同じ');
 ok(CH[0].blv['重攻撃術']==2&&CH[0].blv['時空']==1&&CH[0].blv['体術']==2,'レイヨー: 重攻撃術Lv2・時空Lv1・体術Lv2');
 ok(['電位理術','理能五科','応用動作術'].every(b=>CH[1].big.includes(b)),'コーデンス: 電位理術・理能五科・応用動作術');
 ok(['棘','尾力','生命力','ソード','微小面積','慧眼'].every(b=>CH[2].big.includes(b)),'ニワギョ: 棘・尾力・生命力・ソード・微小面積・慧眼');
 ok(['物的ふるまい','スマッシュ','トリック','賢者'].every(b=>CH[3].big.includes(b)),'タイヤレス: 物的ふるまい・スマッシュ・トリック・賢者');
 ok([0,1,2,3].every(o=>has(o,'eruption')&&has(o,'aqua')&&has(o,'river')&&has(o,'lbolt')&&has(o,'chain')&&has(o,'nitro')&&has(o,'h2')&&has(o,'boomgun')&&has(o,'oneMag')&&has(o,'dam')),'全員に 炎熱全般・電気全般・水全般・インパルスショット のカードが出る');
 ok(isLab(mk('nitro',0),'燃焼')&&isLab(mk('h2',0),'燃焼')&&isLab(mk('nitro',0),'CHON'),'硝炎・水素爆鳴は燃焼とCHONの両方');
 ok(has(0,'hardCrash')&&has(0,'crash')&&has(0,'tackle')&&has(0,'brace')&&has(0,'jab')&&has(0,'hook')&&!has(1,'hardCrash')&&!has(3,'tackle'),'レイヨーだけに 重攻撃術・体術・時空のカード');
 ok(!isLab(T.thunderUp,'電位理術')&&has(1,'thunderUp')&&!has(0,'thunderUp')&&!has(2,'thunderUp')&&!has(3,'thunderUp')&&!has(4,'thunderUp'),'電荷分離は専用カード(電位理術ラベルなし・コーデンスだけ)');
 ok(has(2,'thornTail')&&has(2,'tail')&&has(2,'moon')&&has(2,'polish')&&has(2,'rend')&&has(2,'pulp')&&has(2,'flip')&&!has(2,'thorn')&&!has(0,'thornTail'),'ニワギョのカード(飛来棘は出ない)');
 ok(has(3,'flock')&&has(3,'rocket')&&has(3,'fall')&&has(3,'strings')&&has(3,'taunt')&&has(3,'wit'),'タイヤレスのカード');
 ok(has(1,'inspire')&&has(1,'centi')&&has(1,'uturn'),'コーデンスのカード(理能五科・応用動作術)');
 ok([0,1,2,3].every(o=>!has(o,'bilaster')),'ビラスターは報酬に出ない')}

// --- スカウトで仲間になる敵の味方版
{const W={buta:['ブタルカン',70,10,10],B:['ケチャラガー',90,20,12],cult:['エクストリー',130,10,10],slime:['サイボート',75,15,15],EV:['敵EV(仮)',132,15,15],LJ:['敵LJ(仮)',73,15,21],spider:['先端性スパイダラス',100,15,15],merry:['メリーバッド',50,5,5],volta:['電堆貝ボルタ',80,15,15]};
 const bad=[];Object.entries(W).forEach(([id,[n,h,at,d]])=>{const i=gainInd(rollInd(id)),c=CH[i],s=SPECIES[UNITS[i].sp];
  const m=UNITS[i].mul;if(!(c.n==n&&s.src==id&&val(s.hp)==h&&val(s.atk)==at&&val(s.def)==d&&s.cards.length==0&&s.big.length==0&&UNITS[i].tr.length==0))bad.push(id+':'+c.n+'/'+val(s.hp)+','+val(s.atk)+','+val(s.def))});
 ok(bad.length==0,'スカウトの味方版: 名前は敵表のまま・ステータスは指定どおり・持ちカード/ラベル/持ち味なし '+bad.join(' '));
 ok(ENEMY.slimeS.noScout==1&&!scCand.toString().includes('slimeS'),'サイボート・selles はスカウト対象外')}

// --- アクティブスキル「即着雷」(電荷分離を8回プレイ → ストック下のボタンが明るくなる → 技威力1000%の単体攻撃)
{const dz=SPECIES[1].cards.find(x=>x[0]=='thunderUp');
 ok(dz&&val(dz[1])==1&&!SPECIES[2].cards.some(x=>x[0]=='thunderUp'),'電荷分離の初期枚数はコーデンスに1枚(ニワギョには無い)');
 ok(fx(mk('thunderUp',1))=='即着雷のチャージを1得る'&&T.sokuchaku.pw[0]==1000&&T.sokuchaku.co==0&&T.sokuchaku.ask==1,'電荷分離のカード面・即着雷=技威力1000%・コスト0');
 FIGHT.ta={n:'t',es:['B']};CRS=null;PARTY=[0,1];runEnd();init('ta');P.hp=99999;
 ok(RUN.ask[1]===0&&!askBar().includes('data-sel')&&askBar().includes('0/8')&&askBar().includes('disabled'),'チャージ0: ボタンは押せない(0/8)');
 for(let i=0;i<7;i++){const c=mk('thunderUp',1);await run(c.ops,{c})}
 ok(RUN.ask[1]==7&&askBar().includes('7/8')&&!askBar().includes('data-sel'),'7回プレイ: まだ押せない');
 {const c=mk('thunderUp',1);await run(c.ops,{c});await run(c.ops,{c})}
 ok(RUN.ask[1]==8&&askBar().includes('data-sel="p:1"')&&!askBar().includes('disabled'),'8回プレイ: ボタンが押せる・チャージは8で止まる');
 FIGHT.tb={n:'t',es:['A']};init('tb');P.hp=99999;
 ok(RUN.ask[1]==8,'戦闘が終わっても(次の戦闘でも)チャージは続く');
 {const e=G.es[0],h0=e.hp,exp=amt(mk('sokuchaku',1));PRE=alive()[0];await useAsk(1);
  ok(h0-e.hp==exp&&exp>0&&RUN.ask[1]==0,'即着雷: 技威力1000%の単体攻撃(ダメージ'+(h0-e.hp)+')・使うとチャージ0')}
 {const c=mk('thunderUp',1);await run(c.ops,{c});ok(RUN.ask[1]==1,'もう一度貯め直せる')}
 PARTY=[0,2];askAdd(1,3);ok(RUN.ask[1]==1&&askBar()=='','コーデンスが編成にいない: チャージは貯まらず、ボタンも出ない');
 PARTY=[0,1];runEnd();ok(RUN.ask[1]===0,'コースクリア・敗北(runEnd)でチャージは0に戻る');
 ok(JSON.stringify(Object.keys(ASK))=='["1"]'&&ASK[1].n=='即着雷'&&val(ASK[1].need)==8&&ASK[1].card=='sokuchaku','アクティブスキルの設定表 ASK')}

// --- 炎の刃角・ストック枠・初期カード・キャラ詳細のラベル
{const cs=n=>SPECIES[n].cards.map(([id,k])=>id+':'+val(k)).join(',');
 ok(val(CFG.hand)==2,'ストック枠は2');
 ok(cs(0).includes('flameEdge:2')&&!cs(0).includes('inspire'),'レイヨー: 炎の刃角を2枚・ひらめきは持たない('+cs(0)+')');
 ok(JSON.stringify(T.flameEdge.en)=='["noStock"]'&&ENCH.noStock.n=='ストック不可'&&cl(mk('flameEdge',0)).includes('ストック不可'),'炎の刃角: ストック不可を付与(面にも出る)');
 CRS=null;PARTY=[0,1];FIGHT.tc={n:'t',es:['A']};init('tc');P.hp=99999;G.en=8;
 Z.lane[0][0]=mk('flameEdge',0);Z.lane[1][0]=mk('poke',0);
 await take(0,'h');ok(Z.hand.length==0&&G.msg=='ストックできません'&&G.en==8,'炎の刃角はストックに入れられない(スタミナも減らない)');
 await take(1,'h');ok(Z.hand.length==1&&Z.hand[0].id=='poke','ふつうのカードはストックに入れられる');
 ok(typeof chLab=='function'&&chLab(0)=='炎熱全般 Lv2・電気全般 Lv2・水全般 Lv2・インパルスショット Lv2・重攻撃術 Lv2・時空 Lv1・体術 Lv2','キャラ詳細のラベル: レイヨー('+chLab(0)+')');
 ok(chLab(2).includes('棘')&&!chLab(2).includes('棘 Lv')&&chLab(2).includes('炎熱全般 Lv2'),'キャラ詳細のラベル: ニワギョ(レベルを書いていないものは名前だけ)');
 ok(SPECIES[2].src=='niwa'&&ENEMY.niwa.n=='ニワギョ'&&ENEMY.niwa.hp==350&&ENEMY.niwa.atk==30&&ENEMY.niwa.def==30,'敵版ニワギョ 350/30/30・味方版ニワギョと結びつく');
 const bi=gainInd(rollInd('niwa'));ok(UNITS[bi].sp==2&&CH[bi].n=='ニワギョ'&&CH[bi].big.includes('棘'),'ニワギョをスカウトすると、味方のニワギョ(ラベル付き)')}

}catch(e){out.push('NG  ERR '+e.stack)}return out})()`,ctx);
P_.then(out=>{console.log(out.join('\n'));const ng=out.filter(x=>x.startsWith('NG')).length;console.log(out.length-ng+' 件OK / '+ng+' 件NG');if(ng)process.exitCode=1});
